import type { Metadata, Viewport } from "next";
import { Header } from "@/components/site/Header";
import { feedAlternate, JsonLd, siteJsonLd } from "@/content/seo";
import { color } from "@/design/tokens";
import "./globals.css";

const siteName = "A Week on My Desk";
const homeTitle = `${siteName}: a weekly music newsletter`;
const description =
  "A weekly music newsletter with album and song recommendations. Every Sunday evening, the records I had on repeat and why they're worth a listen.";

/**
 * Every page opens on navy (the masthead or the slim bar), so the browser's
 * own chrome above the page is tinted to match rather than showing a cream
 * strip over the navy. Chrome reads theme-color; Safari 26 reads the body's
 * background instead (see globals.css).
 */
export const viewport: Viewport = {
  themeColor: color.navy,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://awomd.com"),
  title: {
    default: homeTitle,
    template: `%s · ${siteName}`,
  },
  description,
  // No canonical here: every page would inherit it. Pages set their own
  // with alternatesFor() in src/content/seo.tsx.
  alternates: { types: feedAlternate },
  openGraph: {
    type: "website",
    siteName,
    title: homeTitle,
    description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description,
  },
};

/**
 * No site footer: the letter in the reading pane ends in its own navy footer
 * with reply and unsubscribe, and a second one under it would be two footers.
 */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="flex min-h-full flex-col">
        <JsonLd data={siteJsonLd} />
        <div className="flex flex-1 flex-col bg-cream">
          <Header />
          <main className="flex-1">{children}</main>
        </div>
      </body>
    </html>
  );
}
