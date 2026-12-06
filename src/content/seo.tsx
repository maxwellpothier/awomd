import type { Metadata } from "next";
import type { IssueMeta } from "@/content/issues";
import { site } from "@/content/site";

/**
 * Search-engine plumbing shared by the pages: canonical links and JSON-LD.
 *
 * Links get handed around with `?ref=ig`, `?ref=story`, `?ref=rss`, and the
 * signup flow adds `?sent=1` and friends. Each of those is the same page, so
 * every indexable page names its clean address as canonical.
 */

/** Kept beside the canonical: a page's own `alternates` replaces the layout's whole block. */
export const feedAlternate = {
  "application/rss+xml": [{ url: "/feed.xml", title: site.name }],
};

/**
 * A page's `alternates`: its clean path as canonical, plus the RSS link.
 * Never set a canonical in the root layout; every page would inherit it and
 * point at the home page.
 */
export function alternatesFor(path: string): Metadata["alternates"] {
  return { canonical: path, types: feedAlternate };
}

/**
 * Said once, on every page (the root layout). Search engines read it;
 * nobody sees it. Keeps "music newsletter" and the adjacent searches in the
 * description without changing the visible copy.
 */
const structuredDescription =
  "A Week on My Desk is a weekly music newsletter from Max: album recommendations, new music picks, and the tracks on repeat, every Sunday evening.";

const ids = {
  website: `${site.url}/#website`,
  newsletter: `${site.url}/#newsletter`,
  organization: `${site.url}/#organization`,
  max: `${site.url}/about#max`,
};

/** The site, the weekly newsletter it publishes, and who makes it. */
export const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": ids.website,
      name: site.name,
      url: site.url,
      description: structuredDescription,
      inLanguage: "en",
      publisher: { "@id": ids.organization },
    },
    {
      "@type": "Periodical",
      "@id": ids.newsletter,
      name: site.name,
      alternateName: "AWOMD",
      url: site.url,
      description: structuredDescription,
      genre: ["Music", "Album recommendations"],
      about: { "@type": "Thing", name: "Music" },
      inLanguage: "en",
      author: { "@id": ids.max },
      publisher: { "@id": ids.organization },
    },
    {
      "@type": "Organization",
      "@id": ids.organization,
      name: site.name,
      url: site.url,
      logo: { "@type": "ImageObject", url: `${site.url}/brand/logo.png` },
    },
    {
      "@type": "Person",
      "@id": ids.max,
      name: "Max",
      url: `${site.url}/about`,
    },
  ],
};

/** One issue: an article by Max, part of the newsletter. */
export function issueJsonLd(issue: IssueMeta) {
  const url = `${site.url}/issues/${issue.slug}`;
  const headline = issue.featuring
    ? `${issue.title}: ${issue.featuring}`
    : issue.title;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline,
    name: `${headline} · Issue ${issue.number}`,
    description: issue.preview,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    datePublished: issue.date,
    inLanguage: "en",
    image: issue.covers?.length
      ? issue.covers.map((cover) => `${site.url}${cover}`)
      : `${site.url}/brand/email-banner.png`,
    author: { "@type": "Person", "@id": ids.max, name: "Max", url: `${site.url}/about` },
    publisher: {
      "@type": "Organization",
      "@id": ids.organization,
      name: site.name,
      url: site.url,
      logo: { "@type": "ImageObject", url: `${site.url}/brand/logo.png` },
    },
    isPartOf: { "@type": "Periodical", "@id": ids.newsletter, name: site.name, url: site.url },
  };
}

/** JSON-LD as a script tag, with `<` escaped so no string can close it early. */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
