import { ImageResponse } from "next/og";
import { issueDateLabel, type IssueMeta, type IssueSlides } from "@/content/issues";
import type { IssueRecord } from "@/content/records";
import {
  color,
  display,
  fonts,
  logo,
  logoAspect,
  paperCore,
  Pills,
  publicImage,
  serif,
  tornEdge,
} from "@/images/kit";

/**
 * Feed slides for a ranked issue: 1080 × 1350, the 4:5 Instagram keeps
 * uncropped in a carousel. The first is the whole list on one torn sheet; the
 * rest are one large entry each. The same desk as the story images: navy,
 * the logo, paper askew.
 */
export const slideSize = { width: 1080, height: 1350 };

/** The whole ranked list, two columns, best first. */
export async function listSlide(meta: IssueMeta, slides: IssueSlides, records: IssueRecord[]) {
  const ranked = records
    .filter((r): r is IssueRecord & { rank: number } => typeof r.rank === "number")
    .sort((a, b) => a.rank - b.rank);
  const offList = records.filter((r) => r.large && r.rank === undefined);
  const half = Math.ceil(ranked.length / 2);
  const [rows, logoSrc] = await Promise.all([Promise.all(ranked.map(ListRow)), logo]);

  const sheetWidth = 960;
  return new ImageResponse(
    (
      <Desk logoSrc={logoSrc} meta={meta} footer="The whole list at awomd.com">
        <div
          style={{
            position: "absolute",
            left: (slideSize.width - sheetWidth) / 2,
            top: 185,
            display: "flex",
            flexDirection: "column",
            width: sheetWidth,
            transform: "rotate(-1.2deg)",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              backgroundColor: paperCore,
              padding: "36px 44px 12px",
            }}
          >
            <div style={{ ...display, display: "flex", fontSize: 64, lineHeight: 1.02, color: color.ink }}>
              {meta.title}
            </div>
            <div style={{ ...serif, display: "flex", marginTop: 10, fontSize: 23, color: color.inkMuted }}>
              {slides.line}
            </div>
            <div
              style={{
                display: "flex",
                gap: 22,
                marginTop: 22,
                paddingTop: 22,
                borderTop: `2px solid ${color.creamDeep}`,
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: 10, flex: 1.14, minWidth: 0 }}>
                {rows.slice(0, half)}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10, flex: 1, minWidth: 0 }}>
                {rows.slice(half)}
              </div>
            </div>
            {offList.length ? (
              <div
                style={{
                  ...serif,
                  display: "flex",
                  flexWrap: "wrap",
                  marginTop: 20,
                  paddingTop: 16,
                  borderTop: `2px solid ${color.creamDeep}`,
                  fontSize: 19,
                  lineHeight: 1.45,
                  fontStyle: "italic",
                  color: color.inkMuted,
                }}
              >
                {/* Satori lays text runs as flex items, so the plain name
                    is its own span between the italic ones. */}
                <span>And one off the list:&nbsp;</span>
                <span style={{ fontStyle: "normal", color: color.ink }}>
                  {offList.map((r) => `${r.artist}, ${r.title}`).join("; ")}.
                </span>
                {slides.offList ? <span style={{ width: "100%" }}>{slides.offList}</span> : null}
              </div>
            ) : null}
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={tornEdge({ width: sheetWidth, height: 40, seed: 2026 })}
            width={sheetWidth}
            height={40}
            alt=""
            style={{ marginTop: -2 }}
          />
        </div>
      </Desk>
    ),
    { ...slideSize, fonts: await fonts() },
  );
}

/** One line of the list: rank, cover, title over artist. */
async function ListRow(record: IssueRecord & { rank: number }) {
  const [cover, numeral] = await Promise.all([publicImage(record.cover), publicImage(record.numeral)]);
  const oneLine = { display: "block", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" } as const;
  return (
    <div key={record.id} style={{ display: "flex", alignItems: "center", height: 54 }}>
      {numeral ? (
        // The numerals share one canvas, the digits at its left (scripts/numerals.mts).
        // eslint-disable-next-line @next/next/no-img-element
        <img src={numeral} width={56} height={32} alt="" style={{ marginRight: 2, objectFit: "contain", objectPosition: "left" }} />
      ) : (
        <div style={{ ...display, display: "flex", width: 58, fontSize: 26, color: color.inkMuted }}>
          {record.rank}
        </div>
      )}
      {cover ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={cover} width={54} height={54} alt="" style={{ objectFit: "cover", marginRight: 14 }} />
      ) : null}
      <div style={{ display: "flex", flexDirection: "column", flex: 1, minWidth: 0 }}>
        <div style={{ ...display, ...oneLine, fontSize: 25, lineHeight: 1.05, color: color.ink }}>
          {record.title}
        </div>
        <div style={{ ...serif, ...oneLine, marginTop: 3, fontSize: 18, color: color.inkMuted }}>
          {record.artist}
        </div>
      </div>
    </div>
  );
}

/** One large entry: its cover filling a sheet, its numeral, what it is. */
export async function recordSlide(meta: IssueMeta, record: IssueRecord) {
  const [logoSrc, cover, numeral] = await Promise.all([
    logo,
    publicImage(record.cover),
    publicImage(record.numeral),
  ]);
  const sheetWidth = 700;
  const padding = 44;
  const coverSize = sheetWidth - padding * 2;
  const titleSize = record.title.length > 30 ? 46 : record.title.length > 18 ? 54 : 62;
  const place =
    record.rank === undefined ? "Unranked" : numeral ? undefined : `No. ${record.rank}`;

  return new ImageResponse(
    (
      <Desk logoSrc={logoSrc} meta={meta} footer="Every Sunday at awomd.com">
        <div
          style={{
            position: "absolute",
            left: (slideSize.width - sheetWidth) / 2,
            top: 170,
            display: "flex",
            flexDirection: "column",
            width: sheetWidth,
            transform: "rotate(-1.5deg)",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              backgroundColor: paperCore,
              padding: `${padding}px ${padding}px 10px`,
            }}
          >
            {cover ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={cover} width={coverSize} height={coverSize} alt="" style={{ objectFit: "cover" }} />
            ) : null}
            <div style={{ display: "flex", alignItems: "flex-start", marginTop: 28 }}>
              {numeral ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={numeral}
                  width={98}
                  height={56}
                  alt=""
                  style={{ marginRight: 14, objectFit: "contain", objectPosition: "left" }}
                />
              ) : null}
              <div style={{ display: "flex", flexDirection: "column", flex: 1, minWidth: 0 }}>
                {place ? (
                  <div style={{ ...serif, display: "flex", fontSize: 24, color: color.inkMuted }}>{place}</div>
                ) : null}
                <div
                  style={{ ...display, display: "flex", fontSize: titleSize, lineHeight: 1.05, color: color.ink }}
                >
                  {record.title}
                </div>
                <div style={{ ...serif, display: "flex", marginTop: 6, fontSize: 30, color: color.inkMuted }}>
                  {record.artist}
                </div>
              </div>
            </div>
            {record.pills?.length ? (
              <div style={{ display: "flex", marginTop: 18 }}>
                <Pills pills={record.pills} size={21} />
              </div>
            ) : null}
            <div
              style={{
                ...serif,
                display: "flex",
                marginTop: 22,
                paddingTop: 16,
                borderTop: `2px solid ${color.creamDeep}`,
                fontSize: 22,
                fontStyle: "italic",
                color: color.inkMuted,
              }}
            >
              From issue {meta.number}, {meta.title}
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={tornEdge({ width: sheetWidth, height: 40, seed: record.id.length * 97 })}
            width={sheetWidth}
            height={40}
            alt=""
            style={{ marginTop: -2 }}
          />
        </div>
      </Desk>
    ),
    { ...slideSize, fonts: await fonts() },
  );
}

/** Navy ground, the logo and dateline across the top, a line at the foot. */
function Desk({
  logoSrc,
  meta,
  footer,
  children,
}: {
  logoSrc: string | undefined;
  meta: IssueMeta;
  footer: string;
  children: React.ReactNode;
}) {
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", backgroundColor: color.navy }}>
      <div
        style={{
          position: "absolute",
          left: 60,
          right: 60,
          top: 40,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {logoSrc ? <img src={logoSrc} width={190} height={190 * logoAspect} alt="" /> : <div />}
        <div style={{ ...serif, display: "flex", fontSize: 30, color: color.cream }}>
          Issue {meta.number} · {issueDateLabel(meta.date)}
        </div>
      </div>
      {children}
      <div
        style={{
          ...serif,
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 44,
          display: "flex",
          justifyContent: "center",
          fontSize: 30,
          color: color.cream,
        }}
      >
        {footer}
      </div>
    </div>
  );
}
