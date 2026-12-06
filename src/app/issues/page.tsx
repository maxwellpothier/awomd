import type { Metadata } from "next";
import { Inbox } from "@/components/site/Inbox";
import { issues, latestIssue } from "@/content/issues";
import { alternatesFor } from "@/content/seo";

const archiveDescription = `Browse all ${issues.length} issues of A Week on My Desk: album reviews and song recommendations from every Sunday.`;

export const metadata: Metadata = {
  title: "Archive",
  description: archiveDescription,
  alternates: alternatesFor("/issues"),
  openGraph: {
    title: "Archive · A Week on My Desk",
    description: archiveDescription,
    url: "https://awomd.com/issues",
    siteName: "A Week on My Desk",
  },
  twitter: {
    card: "summary_large_image",
    title: "Archive · A Week on My Desk",
    description: archiveDescription,
  },
};

/**
 * The inbox. On a phone this is the list; on a wide screen the latest issue
 * is open beside it. Until the first issue goes out, both halves say so.
 */
export default function InboxPage() {
  return <Inbox open={latestIssue} view="list" />;
}
