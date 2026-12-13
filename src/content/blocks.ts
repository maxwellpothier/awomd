/**
 * The block vocabulary an issue is written in.
 *
 * Every block here has one renderer, `components/blocks/email`. The site
 * shows that same render inline in its reading pane, so an issue file names
 * blocks but never a platform or a layout, and the email constraint is the
 * only constraint.
 */
import type { ReactNode } from "react";

/** What a card is describing. One card type, distinguished by kind. */
export type RecordKind =
  | "album"
  | "ep"
  | "single"
  | "documentary"
  | "book"
  | "show";

/**
 * Canonical output of a resolver, cached as JSON beside the issue.
 *
 * Not wired up yet — covers and metadata are hand-entered on cards until the
 * Spotify resolver lands. The shape is fixed now so that swapping in the
 * resolver changes how a card is *populated*, not how it renders.
 */
export interface ResolvedRecord {
  kind: RecordKind;
  artist: string;
  title: string;
  year?: number;
  /** Mirrored onto our domain at resolve time — never a hotlink. */
  coverUrl?: string;
  links: {
    spotify?: string;
    apple?: string;
    bandcamp?: string;
  };
}

/**
 * Freeform descriptors on a card or track ("rage", "acoustic", "twangy").
 * A property, not a block — pills never stand on their own.
 */
export type Pills = readonly string[];

/** What an issue file writes: `<Album artist="..." title="..." />`. */
export interface CardProps {
  artist: string;
  title: string;
  year?: number;
  kind?: RecordKind;
  /** Absolute path under /public, or an absolute URL once mirrored. */
  cover?: string;
  /** Where "listen" points. Stamped with issue and block identity at render. */
  href?: string;
  pills?: Pills;
  /** Prose beneath the card, and optionally nested Tracks. */
  children?: ReactNode;
}

export interface TrackProps {
  title: string;
  artist: string;
  /**
   * The year the linked recording was made, not when that release came out:
   * a 1963 live take reissued in 2005 is 1963. Left off a track nested in an
   * album card, which already shows its year.
   */
  year?: number;
  cover?: string;
  pills?: Pills;
  href?: string;
  /**
   * A line or two beneath the track, written as the element's children so it
   * can hold links. Longer thoughts belong in a card's prose.
   */
  children?: ReactNode;
}

/**
 * The one song from a record that got played the most, shown under the
 * record's name in a list. A year-end list's signature line.
 */
export interface MostPlayedProps {
  /** The song's title, as the reader should see it. */
  song?: string;
  /** Where the song links. Stamped like any listen link. */
  songHref?: string;
  /** A short aside after the title, e.g. "or Shopping… arg". */
  songNote?: string;
  /**
   * Links the first occurrence of `text` inside `songNote`, e.g. the runner-up
   * song it names. Stamped like `songHref`.
   */
  songNoteLink?: { text: string; href: string };
  /**
   * The most played song of the whole year, not just of this record.
   * Changes the line's label; give it to one entry per list.
   */
  topOfYear?: boolean;
  /**
   * This record's artist was the most played artist of the whole year. Adds
   * a line of its own under the record; give it to one entry per list.
   */
  topArtistOfYear?: boolean;
}

/**
 * One record in a ranked list: `<Ranked rank={10} ...>`. Ranks 1 to 10 are
 * drawn large, the rest compact. The children are the writing about it.
 */
export interface RankedProps extends MostPlayedProps {
  /**
   * The place on the list. A string draws as given, for an entry that sits
   * outside the count, like "(23)". Leave it out to draw no number at all.
   */
  rank?: number | string;
  artist: string;
  title: string;
  cover?: string;
  href?: string;
  pills?: Pills;
  /** Draw the entry large, as the top of the list is. Defaults to rank ≤ 10. */
  large?: boolean;
  /**
   * A drawn numeral in place of the typeset rank, on a large entry: a path
   * from `npm run numerals`, e.g. "/brand/numerals/7.png". The rank stays
   * the image's alt text.
   */
  numeral?: string;
  /**
   * How share images and the share page name the record when its real
   * title or artist can't be drawn there: their fonts lack the characters,
   * like the Four Tet alias's strings of symbols. The letter keeps the real
   * ones.
   */
  shareTitle?: string;
  shareArtist?: string;
  children?: ReactNode;
}

/**
 * A record that made the list unranked: an honorable mention. Compact, with
 * no writing beneath it.
 */
export interface MentionProps extends MostPlayedProps {
  artist: string;
  title: string;
  cover?: string;
  href?: string;
  pills?: Pills;
}

export interface SectionProps {
  title: string;
  children?: ReactNode;
}

/**
 * A pull quote is a single line, so it takes `text` rather than children.
 * Children would arrive wrapped in a markdown paragraph, and a paragraph
 * nested inside the quote's own paragraph is invalid HTML — it breaks
 * hydration on the web and is malformed in email.
 */
export interface PullQuoteProps {
  text: string;
  cite?: string;
}

export interface DividerProps {
  /**
   * A torn-paper break instead of the hairline: the letter above is a sheet
   * torn along here and laid over the next. For the big turns in an issue.
   */
  tear?: boolean;
}

/**
 * A quieter line to the side of the writing, such as an ask of the reader.
 * Takes `text` for the same reason PullQuote does.
 */
export interface AsideProps {
  text: string;
}

/**
 * A wide picture in the letter's column, optionally a link out: how a video
 * gets into an issue, since no inbox plays one. Anything drawn on it, a play
 * button included, has to be baked into the file.
 */
export interface ImageProps {
  src: string;
  /** What the picture shows, for a client with images off. */
  alt: string;
  /** Display size at the column's full width of 552. */
  width: number;
  height: number;
  href?: string;
  /** The small orange line under a linked picture, like a card's Listen. */
  linkLabel?: string;
}

/** Where a block sits, so outbound links stay identifiable as ours. */
export interface BlockLocation {
  /** Issue slug, e.g. "2026-09-20". */
  issue: string;
  /** Stable id for the block within the issue. */
  block: string;
}

/**
 * A block's id within its issue, from what it names: "lucy-bedroque-unmusique".
 * Stamped on its listen links, and the address of its story image.
 */
export function blockId(...parts: (string | undefined)[]): string {
  return parts
    .filter(Boolean)
    .join("-")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60);
}

/**
 * Stamp a listen link with issue and block identity.
 *
 * Link identity is ours regardless of relay: the email provider rewrites the
 * href for click tracking, but `i` and `b` ride along inside the destination
 * URL, so we can still tell which block a click came from.
 *
 * Returns the href untouched if it isn't a URL we can parse, so a typo in an
 * issue file degrades to a plain link rather than throwing mid-render.
 */
export function listenUrl(href: string, at: BlockLocation): string {
  try {
    const url = new URL(href);
    url.searchParams.set("i", at.issue);
    url.searchParams.set("b", at.block);
    return url.toString();
  } catch {
    return href;
  }
}

/** A short human label for a card's kind, shown next to the year. */
export function kindLabel(kind: RecordKind = "album"): string {
  return kind === "ep" ? "EP" : kind[0].toUpperCase() + kind.slice(1);
}
