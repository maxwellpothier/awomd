import {
  Column,
  Heading,
  Hr,
  Img,
  Link,
  Row,
  Section as EmailSection,
  Text,
} from "@react-email/components";
import type { MDXComponents } from "mdx/types";
import { Children, Fragment, isValidElement, type ReactNode } from "react";
import { color, displayWeight, font, pillColors, pillTint } from "@/design/tokens";
import {
  blockId,
  kindLabel,
  listenUrl,
  type AsideProps,
  type CardProps,
  type DividerProps,
  type ImageProps,
  type Pills as PillList,
  type PullQuoteProps,
  type SectionProps,
  type TrackProps,
} from "@/content/blocks";
import { withEmailRef } from "@/email/ref";

/**
 * The renderers for every block.
 *
 * There is no web counterpart: the site renders these inline (see
 * `site/Letter.tsx`). The reading pane and the inbox share this tree.
 * `emailLinks` is the one difference, and it only adds `?ref=email` to the
 * message that gets sent. Three rules hold throughout:
 * every style is inline (Outlook ignores custom properties, Gmail strips
 * stylesheets), every layout is a table (no flexbox), and every image is an
 * absolute URL with explicit dimensions.
 *
 * Colours come from `tokens.ts` as literals, which is the whole reason that
 * file exists.
 */

const prose = {
  margin: "0 0 14px",
  fontFamily: font.serif,
  fontSize: "17px",
  lineHeight: "27px",
  color: color.ink,
} as const;

/** Small metadata lines: kind and year, pills, Listen, citations. */
const label = {
  margin: "0",
  fontFamily: font.serif,
  fontSize: "13px",
  lineHeight: "18px",
  color: color.inkMuted,
} as const;

export function createEmailComponents(at: {
  issue: string;
  /** Absolute origin for images — email cannot resolve relative paths. */
  baseUrl: string;
  /**
   * Set only for the message that gets sent. The reading pane leaves it
   * off, so the site's own links stay free of `?ref=email`.
   */
  emailLinks?: boolean;
}): MDXComponents {
  const attribute = (href: string) =>
    at.emailLinks ? withEmailRef(href, at.baseUrl || undefined) : href;

  const stamp = (href: string, block: string) =>
    attribute(at.issue ? listenUrl(href, { issue: at.issue, block }) : href);

  const absolute = (src: string) =>
    /^https?:\/\//.test(src) ? src : `${at.baseUrl.replace(/\/$/, "")}${src}`;

  /**
   * Pills are rounded chips, each tinted by its text (`pillTint`). Inline-block
   * spans rather than a table, so a long row wraps on a phone. Classic Outlook
   * on Windows draws the corners square.
   */
  function Pills({ pills }: { pills?: PillList }) {
    if (!pills?.length) return null;
    let previous = -1;
    return (
      <Text style={{ margin: "8px 0 0", lineHeight: "0" }}>
        {pills.map((pill) => {
          previous = pillTint(pill, previous);
          return (
            <span
              key={pill}
              style={{
                display: "inline-block",
                margin: "0 5px 5px 0",
                padding: "2px 8px",
                borderRadius: "999px",
                backgroundColor: pillColors[previous],
                fontFamily: font.serif,
                fontSize: "12px",
                lineHeight: "16px",
                color: color.ink,
              }}
            >
              {pill}
            </span>
          );
        })}
      </Text>
    );
  }

  function Section({ title, children }: SectionProps) {
    return (
      <EmailSection style={{ marginTop: "40px" }}>
        {/* A real h2, so search engines read the section name as a heading. */}
        <Heading
          as="h2"
          style={{
            margin: "0",
            fontFamily: font.display,
            fontWeight: displayWeight,
            fontSize: "24px",
            lineHeight: "30px",
            color: color.ink,
          }}
        >
          {title}
        </Heading>
        <div
          style={{
            width: "44px",
            height: "3px",
            backgroundColor: color.orange,
            marginTop: "6px",
          }}
        />
        <div style={{ marginTop: "20px" }}>{children}</div>
      </EmailSection>
    );
  }

  function Card({
    artist,
    title,
    year,
    kind = "album",
    cover,
    href,
    pills,
    children,
  }: CardProps) {
    const id = blockId(artist, title);
    const header = (
      <Row>
        {cover ? (
          <Column style={{ width: "112px", verticalAlign: "top" }}>
            <Img
              src={absolute(cover)}
              alt={`${title} by ${artist}`}
              width="96"
              height="96"
              style={{ display: "block", borderRadius: "2px" }}
            />
            {href && kind === "album" ? (
              <Text
                aria-hidden="true"
                style={{
                  ...label,
                  margin: "4px 0 0",
                  width: "96px",
                  textAlign: "right",
                  color: color.orange,
                  fontFamily: "Arial, Helvetica, sans-serif",
                  fontSize: "12px",
                  lineHeight: "14px",
                }}
              >
                ↗
              </Text>
            ) : null}
          </Column>
        ) : null}
        <Column style={{ verticalAlign: "top" }}>
          {/* An album is the default and needs no label; other kinds
              still say what they are. */}
          {kind !== "album" || year ? (
            <Text style={label}>
              {[kind === "album" ? undefined : kindLabel(kind), year]
                .filter(Boolean)
                .join(" · ")}
            </Text>
          ) : null}
          {/* The album's name as an h3, under the section's h2. */}
          <Heading
            as="h3"
            style={{
              margin: "4px 0 0",
              fontFamily: font.display,
              fontWeight: displayWeight,
              fontSize: "24px",
              lineHeight: "28px",
              color: color.ink,
            }}
          >
            {title}
          </Heading>
          <Text
            style={{
              margin: "2px 0 0",
              fontFamily: font.serif,
              fontSize: "15px",
              color: color.inkMuted,
            }}
          >
            {artist}
          </Text>
          <Pills pills={pills} />
          {href && (kind !== "album" || !cover) ? (
            <Text style={{ margin: "10px 0 0" }}>
              <span
                style={{
                  ...label,
                  color: color.orange,
                  textDecoration: "underline",
                }}
              >
                Listen
              </span>
            </Text>
          ) : null}
        </Column>
      </Row>
    );
    return (
      <EmailSection style={{ marginTop: "28px" }}>
        {/* With a link, the whole header (cover, title, artist, pills) is
            one link. The prose underneath stays outside it, since it can
            hold links of its own and email can't nest them. */}
        {href ? (
          <Link
            href={stamp(href, id)}
            style={{ display: "block", textDecoration: "none", color: color.ink }}
          >
            {header}
          </Link>
        ) : (
          header
        )}
        {children ? <div style={{ marginTop: "16px" }}>{children}</div> : null}
      </EmailSection>
    );
  }

  function Track({
    title,
    artist,
    year,
    cover,
    pills,
    href,
    children,
  }: TrackProps) {
    const id = blockId(artist, title);
    return (
      <EmailSection
        style={{
          marginTop: "18px",
          borderLeft: cover ? undefined : `2px solid ${color.creamDeep}`,
          paddingLeft: cover ? undefined : "14px",
        }}
      >
        <Row>
          {cover ? (
            <Column style={{ width: "80px", verticalAlign: "top" }}>
              <Img
                src={absolute(cover)}
                alt={`${title} by ${artist}`}
                width="64"
                height="64"
                style={{ display: "block", borderRadius: "2px" }}
              />
            </Column>
          ) : null}
          <Column style={{ verticalAlign: "top" }}>
            <Text
              style={{
                margin: "0",
                fontFamily: font.display,
                fontWeight: displayWeight,
                fontSize: "16px",
                lineHeight: "21px",
                color: color.ink,
              }}
            >
              {href ? (
                <Link
                  href={stamp(href, id)}
                  style={{ color: color.ink, textDecoration: "underline" }}
                >
                  {title}
                </Link>
              ) : (
                title
              )}
            </Text>
            <Text
              style={{
                margin: "2px 0 0",
                fontFamily: font.serif,
                fontSize: "14px",
                color: color.inkMuted,
              }}
            >
              {[artist, year].filter(Boolean).join(" · ")}
            </Text>
            {href ? (
              <Text style={{ margin: "2px 0 0", lineHeight: label.lineHeight }}>
                <Link
                  href={stamp(href, id)}
                  style={{
                    ...label,
                    color: color.orange,
                    textDecoration: "underline",
                  }}
                >
                  Listen
                </Link>
              </Text>
            ) : null}
            {!cover && children ? (
              <div style={{ marginTop: "6px" }}>{children}</div>
            ) : null}
            <Pills pills={pills} />
          </Column>
        </Row>
        {/* The note arrives as markdown paragraphs, which carry their own
            prose style, links included. */}
        {cover && children ? (
          <div style={{ marginTop: "14px" }}>{children}</div>
        ) : null}
      </EmailSection>
    );
  }

  function PullQuote({ text, cite }: PullQuoteProps) {
    return (
      <EmailSection
        style={{
          margin: "28px 0",
          borderLeft: `2px solid ${color.orange}`,
          paddingLeft: "18px",
        }}
      >
        <Text
          style={{
            margin: "0",
            fontFamily: font.display,
            fontWeight: displayWeight,
            fontSize: "18px",
            lineHeight: "24px",
            color: color.ink,
          }}
        >
          {text}
        </Text>
        {cite ? (
          <Text style={{ ...label, margin: "8px 0 0" }}>— {cite}</Text>
        ) : null}
      </EmailSection>
    );
  }

  function Aside({ text }: AsideProps) {
    return (
      <Text
        style={{
          ...prose,
          margin: "22px 0 0",
          fontSize: "15px",
          lineHeight: "23px",
          fontStyle: "italic",
          color: color.inkMuted,
        }}
      >
        {text}
      </Text>
    );
  }

  function Image({ src, alt, width, height, href, linkLabel }: ImageProps) {
    const target = href ? attribute(href) : undefined;
    const picture = (
      <Img
        src={absolute(src)}
        alt={alt}
        width={String(width)}
        height={String(height)}
        style={{
          display: "block",
          width: "100%",
          maxWidth: `${width}px`,
          height: "auto",
          border: 0,
          borderRadius: "2px",
        }}
      />
    );
    return (
      <EmailSection style={{ margin: "24px 0" }}>
        {target ? <Link href={target}>{picture}</Link> : picture}
        {target && linkLabel ? (
          <Text style={{ margin: "6px 0 0", lineHeight: label.lineHeight }}>
            <Link
              href={target}
              style={{
                ...label,
                color: color.orange,
                textDecoration: "underline",
              }}
            >
              {linkLabel}
            </Link>
          </Text>
        ) : null}
      </EmailSection>
    );
  }

  /**
   * The torn divider is an image (scripts/tear-divider.mts, `npm run
   * divider`): email can't clip to a shape. It runs the letter's full width,
   * so it only sits at the top level of an issue, where `wrapper` lifts it
   * out of the gutters. Transparent around the tear, so the letter's own
   * background shows through; empty alt, so a client with images off leaves
   * a blank gap rather than a label.
   */
  function Divider({ tear }: DividerProps) {
    if (tear) {
      return (
        <EmailSection style={{ padding: "22px 0 6px" }}>
          <Img
            src={absolute("/brand/divider-tear.png")}
            alt=""
            width="600"
            height="26"
            style={{
              display: "block",
              width: "100%",
              maxWidth: "600px",
              height: "auto",
              border: 0,
            }}
          />
        </EmailSection>
      );
    }
    return (
      <Hr
        style={{
          margin: "34px 0",
          border: "none",
          borderTop: `1px solid ${color.creamDeep}`,
        }}
      />
    );
  }

  /**
   * The issue body, and where its gutters live: not on the letter, so a torn
   * Divider can run edge to edge. The body is cut into sheets at each tear,
   * each sheet padded, the tears full width between them.
   *
   * MDX hands the wrapper its content as a single element (its
   * `_createMdxContent`, which carries the `components` prop); calling it
   * gives the top-level blocks to cut. Anything else is taken as the blocks
   * already, which is what the gallery passes.
   */
  function wrapper({ children }: { children?: ReactNode }) {
    let content: ReactNode = children;
    if (
      isValidElement<{ components?: unknown }>(children) &&
      typeof children.type === "function" &&
      "components" in children.props
    ) {
      content = (children.type as (props: object) => ReactNode)(children.props);
    }
    if (isValidElement<{ children?: ReactNode }>(content) && content.type === Fragment) {
      content = content.props.children;
    }

    const sheets: ReactNode[][] = [[]];
    const tears: ReactNode[] = [];
    for (const block of Children.toArray(content)) {
      if (isValidElement<DividerProps>(block) && block.type === Divider && block.props.tear) {
        tears.push(block);
        sheets.push([]);
      } else {
        sheets[sheets.length - 1].push(block);
      }
    }

    return sheets.map((sheet, i) => (
      <Fragment key={i}>
        {i > 0 ? tears[i - 1] : null}
        <EmailSection style={{ padding: "0 24px" }}>{sheet}</EmailSection>
      </Fragment>
    ));
  }

  return {
    wrapper,
    Section,
    Album: Card,
    Media: Card,
    Track,
    PullQuote,
    Aside,
    Image,
    Divider,

    p: (props) => <Text style={prose} {...props} />,
    a: ({ href, ...props }) => (
      <Link
        style={{ color: color.link, textDecoration: "underline" }}
        {...props}
        href={typeof href === "string" ? attribute(href) : href}
      />
    ),
    strong: (props) => <strong style={{ fontWeight: 600 }} {...props} />,
    ul: (props) => (
      <ul
        style={{ ...prose, paddingLeft: "20px", margin: "0 0 14px" }}
        {...props}
      />
    ),
    ol: (props) => (
      <ol
        style={{ ...prose, paddingLeft: "20px", margin: "0 0 14px" }}
        {...props}
      />
    ),
    li: (props) => <li style={{ marginBottom: "6px" }} {...props} />,
    blockquote: (props) => (
      <blockquote
        style={{
          margin: "20px 0",
          borderLeft: `2px solid ${color.creamDeep}`,
          paddingLeft: "18px",
          color: color.inkMuted,
        }}
        {...props}
      />
    ),
    hr: () => <Divider />,
  };
}
