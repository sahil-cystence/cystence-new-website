import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  // Prerendering the 80 locale pages takes ~3.5 min on 3 workers; the default 60s limit
  // restarts the worker pool mid-build and fails pages that were rendering fine.
  staticPageGenerationTimeout: 300,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Locale list is hardcoded in these regexes; update when adding a locale.
  redirects: async () => [{ source: "/", destination: "/en", permanent: true }],
  rewrites: async () => ({
    beforeFiles: [
      { source: "/:lang(en|fr|ar|ur)/sitemap.xml", destination: "/sitemap.xml" },
      { source: "/:lang(en|fr|ar|ur)/robots.txt", destination: "/robots.txt" },
    ],
    afterFiles: [],
    fallback: [],
  }),
};

export default nextConfig;
