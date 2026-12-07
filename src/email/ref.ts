import { site } from "@/content/site";

/** The `?ref=` an outgoing issue email adds to links back to this site. */
export const emailRef = "email";

const leaveAlone = new Set(["/api/unsubscribe", "/unsubscribe", "/subscribe/confirm"]);

/**
 * Add `ref=email` to a link that points at this site.
 *
 * External links are returned as written. A link that already has `ref`
 * keeps it: `forward` is how a friend's signup is counted, and the
 * subscriber row stores one source. Unsubscribe and confirm URLs are
 * returned as written; a ref there changes nothing we use.
 */
export const withEmailRef = (href: string, origin?: string): string => {
  if (!href || href.startsWith("#") || /^(?:mailto|tel):/i.test(href)) return href;

  const hashAt = href.indexOf("#");
  const hash = hashAt === -1 ? "" : href.slice(hashAt);
  const bare = hashAt === -1 ? href : href.slice(0, hashAt);
  if (!bare) return href;

  const protocolRelative = bare.startsWith("//");
  const rootRelative = bare.startsWith("/") && !protocolRelative;
  const base = origin || site.url;

  let url: URL;
  try {
    url = rootRelative || protocolRelative ? new URL(bare, base) : new URL(bare);
  } catch {
    return href;
  }

  if (url.protocol !== "http:" && url.protocol !== "https:") return href;
  if (!rootRelative && !ownHosts(origin).has(normalizeHost(url.hostname))) return href;

  const path = url.pathname.replace(/\/$/, "") || "/";
  if (leaveAlone.has(path)) return href;

  for (const key of url.searchParams.keys()) {
    if (key.toLowerCase() === "ref") return href;
  }

  if (!bare.includes("?")) return `${bare}?ref=${emailRef}${hash}`;
  if (bare.endsWith("?") || bare.endsWith("&")) return `${bare}ref=${emailRef}${hash}`;
  return `${bare}&ref=${emailRef}${hash}`;
};

const normalizeHost = (host: string): string => host.toLowerCase().replace(/\.$/, "");

const ownHosts = (origin: string | undefined): Set<string> => {
  const hosts = new Set<string>();
  const add = (value: string | undefined, www: boolean) => {
    if (!value) return;
    let host: string;
    try {
      host = normalizeHost(new URL(value).hostname);
    } catch {
      return;
    }
    if (!host) return;
    hosts.add(host);
    if (!www) return;
    hosts.add(host.startsWith("www.") ? host.slice(4) : `www.${host}`);
  };
  add(site.url, true);
  add(origin, false);
  return hosts;
};
