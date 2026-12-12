import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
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
      { source: "/:lang(en|fr|ar)/sitemap.xml", destination: "/sitemap.xml" },
      { source: "/:lang(en|fr|ar)/robots.txt", destination: "/robots.txt" },
    ],
    afterFiles: [],
    fallback: [],
  }),
};

export default nextConfig;
