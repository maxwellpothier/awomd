import type { MDXComponents } from "mdx/types";
import type { ComponentType } from "react";

/**
 * The issue registry.
 *
 * Issues are MDX files in `content/issues/`, listed here explicitly rather than
 * discovered by globbing — the list has to be statically analysable so routes
 * can be prerendered, and one line per issue is not a workflow that hurts yet.
 */
export interface IssueMeta {
  /** Also the filename and the URL: content/issues/<slug>.mdx → /issues/<slug> */
  slug: string;
  /** Zero-padded, as it appears in the banner. */
  number: string;
  title: string;
  /** ISO date the issue goes out. */
  date: string;
  /** Inbox preview line, and the meta description on the web. */
  preview: string;
  /**
   * Featured artist and album for search and social metadata, e.g. "B.B. King,
   * In London". Does not change the issue's visible title; appears only in the
   * HTML <title> and meta tags to help the issue surface in search.
   */
  featuring?: string;
  /**
   * Three of the issue's covers, fanned out behind its card on the homepage,
   * the first the most visible. Pick for colour: the card has little else.
   * Paths under /public.
   */
  covers?: string[];
  /**
   * This issue's own banner, in place of the usual one. Built with
   * `npm run banner -- --logo <png> --out <path>`; `height` is in the
   * letter's 600px-wide column.
   */
  banner?: IssueBanner;
  /**
   * A ranked issue's feed slides (`/issues/<slug>/slides/…`): the whole list
   * on one sheet, then a slide for each large entry. Its presence turns them
   * on; the words are for the list slide.
   */
  slides?: IssueSlides;
}

export interface IssueSlides {
  /** Under the list slide's title. */
  line: string;
  /** Small, at the foot of the list, for the large entries without a rank. */
  offList?: string;
}

export interface IssueBanner {
  /** Path under /public. */
  src: string;
  height: number;
}

/** Newest first. */
export const issues: IssueMeta[] = [
  {
    slug: "2026-12-13",
    number: "012",
    title: "My Top 22 (23) Albums of 2026",
    date: "2026-12-13",
    preview:
      "I thought I'd have like 5 to shout out, but once I started thinking about it I just kept going. My favorite albums of 2026, and the song I played most from each.",
    featuring: "mary in the junkyard, Role Model Hermit",
    slides: {
      line: "My favorite albums of the year, and the song I played most from each.",
      offList: "Maybe the best album of the year, I just didn’t play it enough.",
    },
    covers: [
      "/covers/mary-in-the-junkyard-role-model-hermit.jpg",
      "/covers/fcukers-o.jpg",
      "/covers/kurt-vile-philadelphias-been-good-to-me.jpg",
    ],
  },
  {
    slug: "2026-12-06",
    number: "011",
    title: "The Seinfeld of Singer-Songwriter",
    date: "2026-12-06",
    preview:
      "Jana Horn's self-titled is an album about nothing, and it's so good. Plus how a flooded studio led to Ghostface's Supreme Clientele, and three random gems.",
    covers: [
      "/covers/ghostface-killah-supreme-clientele.jpg",
      "/covers/jana-horn-jana-horn.jpg",
      "/covers/nilufer-yanya-just-a-western-boy-harsher-remix.jpg",
    ],
  },
  {
    slug: "2026-11-29",
    number: "010",
    title: "Making It Wail Back",
    date: "2026-11-29",
    preview:
      "Been really loving B.B. King's In London. It fell flat critically, and I think the electric blues with 70's English production sounds awesome. Plus a ton of random tracks.",
    featuring: "B.B. King, In London",
    covers: [
      "/covers/bb-king-in-london.jpg",
      "/covers/slow-pulp-at-home.jpg",
      "/covers/spanish-horses-hey-man.jpg",
    ],
  },
  {
    slug: "2026-11-22",
    number: "009",
    title: "Don't Look at Us, Look at Her",
    date: "2026-11-22",
    preview:
      "Norah Jones is the default in our house, and it turns out Danger Mouse produced one of her albums. Little Broken Hearts, ESG's Come Away With ESG, and three November favorites.",
    featuring: "Norah Jones, Little Broken Hearts",
    covers: [
      "/covers/norah-jones-little-broken-hearts.jpg",
      "/covers/hatchie-giving-the-world-away.jpg",
      "/covers/esg-come-away-with-esg.jpg",
    ],
  },
  {
    slug: "2026-11-15",
    number: "008",
    title: "Big Swings",
    date: "2026-11-15",
    preview:
      "Pitchfork dropped their 100 best indie rock albums, and now I have to hear them all. Cat Power's Moon Pix, and three tracks.",
    featuring: "Cat Power, Moon Pix",
    covers: [
      "/covers/cat-power-moon-pix.jpg",
      "/covers/four-tet-live-at-alexandra-palace-2023.jpg",
      "/covers/fiona-apple-extraordinary-machine.jpg",
    ],
  },
  {
    slug: "2026-11-08",
    number: "007",
    title: "Honey Is Not for One Mouth Only",
    date: "2026-11-08",
    preview:
      "This week I wasn't expecting to fall in love with a Malian desert blues album. Ali Farka Touré's Savane, Squarepusher's Ultravisitor, and three tracks.",
    featuring: "Ali Farka Touré, Savane",
    covers: [
      "/covers/ali-farka-toure-savane.jpg",
      "/covers/twisted-teens-stalks.jpg",
      "/covers/depeche-mode-music-for-the-masses.jpg",
    ],
  },
  {
    slug: "2026-11-01",
    number: "006",
    title: "Bleeding Into the Algorithm",
    date: "2026-11-01",
    preview:
      "Geese are a big reason I'm writing this newsletter. Their From The Basement set, Westside Cowboy's It Goes On, and four tracks.",
    featuring: "Geese, From The Basement",
    covers: [
      "/covers/westside-cowboy-it-goes-on.jpg",
      "/covers/lucki-out-my-way.jpg",
      "/covers/lucy-bedroque-i-know-my-influence.jpg",
    ],
  },
  {
    slug: "2026-10-25",
    number: "005",
    title: "One Set of Footprints",
    date: "2026-10-25",
    preview:
      "I never thought I'd be head over heels for a Christian rock album. Lift to Experience, Danger Mouse and Black Thought's Cheat Codes, and four tracks.",
    featuring: "Lift to Experience, The Texas-Jerusalem Crossroads",
    covers: [
      "/covers/lift-to-experience-the-texas-jerusalem-crossroads.jpg",
      "/covers/shes-green-locket.jpg",
      "/covers/danger-mouse-black-thought-cheat-codes.jpg",
    ],
  },
  {
    slug: "2026-10-18",
    number: "004",
    title: "A Quiet Night in California",
    date: "2026-10-18",
    preview:
      "I've got a weird parasocial relationship with Cameron Winter. His Carnegie Hall album, Earl Sweatshirt's Live Laugh Love, a grab bag, and a reader's pick from XTC.",
    featuring: "Cameron Winter, Carnegie Hall",
    covers: [
      "/covers/xtc-complicated-game.jpg",
      "/covers/adult-dvd-do-as-i-please.jpg",
      "/covers/earl-sweatshirt-live-laugh-love.jpg",
    ],
  },
  {
    slug: "2026-10-11",
    number: "003",
    title: "Hear It in My Mind and Make It Real",
    date: "2026-10-11",
    preview:
      "I Love My Computer came out last year, and I can't stop going back to it. Ninajirachi, Saint Etienne's Foxbase Alpha, and the weekly grab bag.",
    featuring: "Ninajirachi, I Love My Computer",
    covers: [
      "/covers/ear-ne-plus-ultra.jpg",
      "/covers/saint-etienne-foxbase-alpha.jpg",
      "/covers/ninajirachi-i-love-my-computer.jpg",
    ],
  },
  {
    slug: "2026-10-04",
    number: "002",
    title: "There Are No Wrong Keys",
    date: "2026-10-04",
    preview:
      "I started training muay thai a few weeks ago, and it sent me back to jazz. Thelonious Monk alone in San Francisco, Yo La Tengo at 20, and a few more songs.",
    featuring: "Thelonious Monk, Thelonious Alone in San Francisco",
    covers: [
      "/covers/yo-la-tengo-i-am-not-afraid-of-you.jpg",
      "/covers/thelonious-monk-thelonious-alone-in-san-francisco.jpg",
      "/covers/natalie-merchant-san-andreas-fault.jpg",
    ],
  },
  {
    slug: "2026-09-27",
    number: "001",
    title: "The Gen Z Kids Are Alright",
    date: "2026-09-27",
    preview:
      "Two years ago I'd have told you Gen Z was in a music drought. Now it's most of what excites me. Lucy Bedroque, mary in the junkyard, and a few tracks.",
    featuring: "Lucy Bedroque, mary in the junkyard",
    covers: [
      "/covers/the-avalanches-far-away.jpg",
      "/covers/lucy-bedroque-unmusique.jpg",
      "/covers/mary-in-the-junkyard-role-model-hermit.jpg",
    ],
  },
];

/** Undefined until the first issue is registered — the inbox shows its empty state. */
export const latestIssue: IssueMeta | undefined = issues.at(0);

export function findIssue(slug: string): IssueMeta | undefined {
  return issues.find((issue) => issue.slug === slug);
}

export function issueDateLabel(date: string): string {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** An MDX module compiled by @next/mdx accepts a components map as a prop. */
type IssueModule = {
  default: ComponentType<{ components?: MDXComponents }>;
};

/**
 * Load an issue's compiled MDX.
 *
 * The caller supplies the component map, which is the whole hinge of the
 * design: the same module renders the web document or the email document
 * depending on what gets passed in.
 */
export async function loadIssue(slug: string): Promise<IssueModule> {
  return (await import(`../../content/issues/${slug}.mdx`)) as IssueModule;
}
