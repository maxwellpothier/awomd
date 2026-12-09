# SEO

Where search stands for awomd.com, what has shipped, and what is still open.
Written December 2026 as a handoff from the SEO project. Update it when an item
below changes.

## Goal

Rank awomd.com for **"music newsletter"**, and for the searches next to it:
music recommendations, album recommendations, new album picks, new music.
Copy and metadata changes should aim at that whole set, not one phrase.

## What shipped

All merged to `main` in December 2026.

- **Canonical tags and structured data** (PR #5, PR #7). Every indexable page
  names its clean path as canonical through `alternatesFor()` in
  `src/content/seo.tsx`, so `?ref=ig`, `?ref=story`, `?ref=rss` and signup
  params don't make duplicates. Never set a canonical in the root layout: every
  page would inherit it. The site-wide JSON-LD graph (WebSite, newsletter,
  organization, Max as author) is in the root layout; issue pages add their own.
  Max is credited as "Max".
- **"music newsletter" in the copy** (PR #6). Home title, site description,
  homepage lede, and the About page all say it. The JSON-LD description in
  `src/content/seo.tsx` carries the adjacent terms without changing visible copy.
- **Issue pages searchable by artist** (PR #5, PR #8). Issue titles lead with
  the featured artist and album. Section titles are `h2` and album cards are
  `h3` in `src/components/blocks/email.tsx`. The inbox's "Inbox" label is an
  `h2`, so the issue subject is the page's only `h1`.
- **`/llms.txt`** (PR #9). A plain summary of the newsletter and every issue,
  built from the issue registry at `src/app/llms.txt`, so it updates itself.
- **www redirect** (PR #11). `www.awomd.com` used to serve the same pages with
  a 200, so Google indexed both hosts and marked the apex homepage a duplicate.
  `next.config.ts` now 308-redirects every www path to `https://awomd.com`.
- **Google Search Console.** Domain property `sc-domain:awomd.com`, verified
  2026-12-06 with a `google-site-verification` TXT record at `@` in Namecheap
  DNS. Keep that record. The sitemap (`/sitemap.xml`, 13 URLs) was read as
  Success on 2026-12-07.

Already in place before the project: `sitemap.xml`, `robots.txt` (allows every
crawler, AI bots included), Open Graph images, and the RSS feed.

## Audit findings (2026-12-05)

The read-only audit found these gaps. All are fixed by the work above.

- No "music newsletter" wording in the title, description, or `h1`.
- No canonical tags, so `?ref=` links created duplicate pages.
- No JSON-LD.
- Section and album names in issue bodies rendered as styled text, not headings.
- Issue pages had two `h1`s ("Inbox" and the issue title).
- A web search for the site's name didn't find it (it wasn't indexed yet).

## Expected Search Console noise

These show up in the Pages report and need no fix:

- **Excluded by noindex:** `/issues/*/share` pages, which only exist for picking
  story images. `/admin` and `/unsubscribe` are noindex too.
- **Page with redirect:** `http://` addresses forwarding to `https://`, and
  `www` addresses after PR #11.
- **Crawled, not indexed:** `?ref=` variants and `/issues/*/story/*` images. The
  canonical tags point Google at the clean pages.

## Still open

- **Search Console check around 2026-12-20.** Google began showing the site on
  2026-12-06. Two weeks on, open Performance > Search results and see whether
  "music newsletter" (or an adjacent query) is among the top queries, and at
  what position. If it isn't, the next lever is more pages that target the
  phrase and links from other sites, not more metadata.
- **Duplicate-canonical validation.** "Validate fix" on "Duplicate without
  user-selected canonical" was started 2026-12-07. Google emails when it
  finishes; confirm it passed.
- **Bing Webmaster Tools.** Not set up. It's the top step for getting
  recommended by AI assistants, since ChatGPT search relies on Bing. Import the
  site straight from Search Console (about five minutes). The rest of the plan
  for getting mentioned is in the
  [mentions doc](https://claude.ai/artifact/MEcaCHB1oVzjzNyFRtBgS3).
- **Vercel AI-bot blocking.** Not verified. In Vercel, under Firewall, check
  that AI-bot blocking is off. It's off unless someone turned it on.
- **Dead branches on GitHub.** 17 branches were fully merged into `main` as of
  2026-12-07 and can be deleted from a terminal:

  ```
  git push origin --delete claude/brave-cray-iyhrun cursor/seo-metadata-improvements-f035 growth-plan instagram-post issue-001 issue-002 issue-003 issue-004 issue-005 issue-006 issue-007 issue-008 issue-009 issue-009-date issue-010 issue-011 seo-llms-txt
  ```

  `seo-www-redirect` is merged too and can go with them. `cursor/email-ref-d681`
  has a commit that isn't on `main` (as of 2026-12-09), so check it first. Turn on
  **Settings > Pull Requests > Automatically delete head branches** so they
  stop piling up.

## When adding pages or issues

- Give every new indexable page `alternates: alternatesFor("/its/path")`.
- Mark utility pages `robots: { index: false }`.
- New issues need nothing extra: the sitemap, feed, `llms.txt`, and issue
  JSON-LD all read from `src/content/issues.ts`. Leading the issue title with
  the featured artist and album helps people searching for that record.
