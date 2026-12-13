import type { MDXComponents } from "mdx/types";
import { Children, isValidElement, type ReactNode } from "react";
import {
  blockId,
  type CardProps,
  type MentionProps,
  type Pills,
  type RankedProps,
  type RecordKind,
  type TrackProps,
} from "@/content/blocks";
import { loadIssue } from "@/content/issues";

/** One album, track or other card from an issue, as its story image shows it. */
export interface IssueRecord {
  /** `blockId(artist, title)`, the same id its listen links carry. */
  id: string;
  kind: RecordKind | "track";
  artist: string;
  title: string;
  year?: number;
  cover?: string;
  pills?: Pills;
  /** On a ranked list: its place, as the letter gives it. */
  rank?: number | string;
  /** On a ranked list: drawn large, as the top of the list and its standouts are. */
  large?: boolean;
  /** On a ranked list: the drawn numeral, a path under /public. */
  numeral?: string;
}

// Stand-ins for the card blocks. They are never rendered, only found in the
// issue's element tree by identity, so they draw nothing.
function Album() {
  return null;
}
function Media() {
  return null;
}
function Track() {
  return null;
}
function Ranked() {
  return null;
}
function Mention() {
  return null;
}

/**
 * Every card and track in an issue, in the order the issue has them, read
 * from the issue file itself so a story image can't disagree with the letter.
 *
 * The compiled MDX is called with these stand-ins and no wrapper, which hands
 * back the issue's blocks as elements without rendering any of them; the
 * walk then collects the stand-ins' props, nested tracks included.
 */
export async function issueRecords(slug: string): Promise<IssueRecord[]> {
  const { default: Issue } = await loadIssue(slug);
  // `wrapper: undefined` overrides the default one from mdx-components.tsx,
  // so MDX hands back the blocks instead of wrapping them in the letter.
  const components = { Album, Media, Track, Ranked, Mention, wrapper: undefined } as unknown as MDXComponents;
  const tree = (Issue as (props: { components: MDXComponents }) => ReactNode)({ components });

  const records = new Map<string, IssueRecord>();
  const walk = (node: ReactNode) => {
    Children.forEach(node, (child) => {
      if (!isValidElement<{ children?: ReactNode }>(child)) return;
      if (child.type === Album || child.type === Media) {
        const card = child.props as CardProps;
        add({ ...card, kind: card.kind ?? "album" });
      } else if (child.type === Track) {
        add({ ...(child.props as TrackProps), kind: "track" });
      } else if (child.type === Ranked) {
        // A listed record is an album; its song stays in the letter.
        const { artist, title, cover, pills, rank, large, numeral, shareTitle, shareArtist } =
          child.props as RankedProps;
        add({
          artist,
          title,
          shareArtist,
          shareTitle,
          cover,
          pills,
          kind: "album",
          rank,
          large: large ?? (typeof rank === "number" && rank <= 10),
          numeral,
        });
      } else if (child.type === Mention) {
        const { artist, title, cover, pills } = child.props as MentionProps;
        add({ artist, title, cover, pills, kind: "album" });
      }
      walk(child.props.children);
    });
  };
  const add = ({
    artist,
    title,
    shareArtist,
    shareTitle,
    ...rest
  }: Omit<IssueRecord, "id"> & { shareArtist?: string; shareTitle?: string }) => {
    // The listen links' id, unless the real names have no letters to make
    // one from (the Four Tet alias); then the names the images show.
    const id = blockId(artist, title) || blockId(shareArtist, shareTitle);
    if (!id || records.has(id)) return;
    records.set(id, { id, artist: shareArtist ?? artist, title: shareTitle ?? title, ...rest });
  };

  walk(tree);
  return [...records.values()];
}

/**
 * The entries that get a feed slide of their own: the large ones on a ranked
 * list, best first (the letter counts down; a carousel counts up), then the
 * unranked standouts.
 */
export function slideRecords(records: IssueRecord[]): IssueRecord[] {
  const large = records.filter((r) => r.large && r.cover);
  const ranked = large
    .filter((r): r is IssueRecord & { rank: number } => typeof r.rank === "number")
    .sort((a, b) => a.rank - b.rank);
  return [...ranked, ...large.filter((r) => typeof r.rank !== "number")];
}
