import { findIssue, issues } from "@/content/issues";
import { issueRecords, slideRecords } from "@/content/records";
import { listSlide, recordSlide } from "@/images/slides";

/**
 * A ranked issue's feed slides: `/issues/<slug>/slides/list` for the whole
 * list, `/issues/<slug>/slides/<block id>` for each large entry. Only issues
 * with `slides` in the registry have them. All made at build time.
 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string; slide: string }> },
) {
  const { slug, slide } = await params;
  const meta = findIssue(slug);
  if (!meta?.slides) return new Response("Unknown issue", { status: 404 });
  const records = await issueRecords(slug);
  if (slide === "list") return listSlide(meta, meta.slides, records);

  const record = slideRecords(records).find((r) => r.id === slide);
  if (!record) return new Response("Unknown slide", { status: 404 });
  return recordSlide(meta, record);
}

export async function generateStaticParams() {
  const all = await Promise.all(
    issues
      .filter((meta) => meta.slides)
      .map(async ({ slug }) => [
        { slug, slide: "list" },
        ...slideRecords(await issueRecords(slug)).map((record) => ({ slug, slide: record.id })),
      ]),
  );
  return all.flat();
}

export const dynamicParams = false;
