import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Issues are imported as modules, not routed as pages, so `pageExtensions`
  // stays at its default — an .mdx file never becomes a route by accident.

  // One host for search engines: www.awomd.com served the same pages as
  // awomd.com, so Google split the site across both and flagged duplicates.
  // A permanent (308) redirect folds www into the apex domain that every
  // canonical, the sitemap and `site.url` already name. Path and query are kept.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.awomd.com" }],
        destination: "https://awomd.com/:path*",
        permanent: true,
      },
    ];
  },
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
