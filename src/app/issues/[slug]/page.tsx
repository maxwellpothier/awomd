import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Inbox } from "@/components/site/Inbox";
import { findIssue, issues, issueJsonLd } from "@/content/issues";

export function generateStaticParams() {
  return issues.map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const meta = findIssue(slug);
  if (!meta) return {};

  const pageTitle = meta.featuring
    ? `${meta.title}: ${meta.featuring}`
    : meta.title;
  const fullTitle = `${pageTitle} · Issue ${meta.number}`;
  const canonicalUrl = `https://awomd.com/issues/${meta.slug}`;

  return {
    title: fullTitle,
    description: meta.preview,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullTitle,
      description: meta.preview,
      type: "article",
      publishedTime: meta.date,
      url: canonicalUrl,
      siteName: "A Week on My Desk",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: meta.preview,
    },
  };
}

/** The permalink: the inbox with this issue open. */
export default async function IssuePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const meta = findIssue(slug);
  if (!meta) notFound();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(issueJsonLd(meta)) }}
      />
      <Inbox open={meta} view="message" />
    </>
  );
}
