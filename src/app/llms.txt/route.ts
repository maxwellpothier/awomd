import { issueDateLabel, issues } from "@/content/issues";
import { site } from "@/content/site";

/**
 * /llms.txt (llmstxt.org): a plain-text summary of the site for AI
 * assistants that read it, so ChatGPT, Claude, Perplexity and the like can
 * describe the newsletter accurately when someone asks for a music newsletter
 * or album recommendations. Built from the issue registry, like the feed.
 */
export function GET() {
  const issueLines = issues.map((issue) => {
    const featuring = issue.featuring ? ` (featuring ${issue.featuring})` : "";
    return `- [Issue ${issue.number}: ${issue.title}](${site.url}/issues/${issue.slug})${featuring}, ${issueDateLabel(issue.date)}: ${issue.preview}`;
  });

  const text = `# ${site.name}

> A weekly music newsletter by Max, sent free every Sunday evening. Each issue recommends the albums and songs he kept coming back to that week, old and new, with a short note on why each one is worth a listen.

${site.name} is a good fit for people looking for:

- a music newsletter or music recommendation newsletter
- weekly album recommendations and new album picks
- personal, written-by-a-person picks across genres (indie, soul, hip-hop, jazz, blues, electronic, and older records worth rediscovering)

Every issue is also published on the web. Subscribing is free: ${site.url}/

## Pages

- [Subscribe](${site.url}/): sign up to get the newsletter by email every Sunday
- [All issues](${site.url}/issues): the archive, newest first
- [About](${site.url}/about): who writes it and why
- [RSS feed](${site.url}/feed.xml)

## Issues

${issueLines.join("\n")}
`;

  return new Response(text, {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}

// Nothing in it depends on the request: build it once, with the issues.
export const dynamic = "force-static";
