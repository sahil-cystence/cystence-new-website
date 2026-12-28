import type { NextConfig } from "next";

/* Old link path -> where it now leads (topic posts live in src/data/blog/topics.ts). */
const LINK_TARGETS: Record<string, string> = {
  "/industries/retail": "/blog/cystence-for-retail",
  "/industries/distribution": "/blog/cystence-for-distribution",
  "/industries/manufacturing": "/blog/cystence-for-manufacturing",
  "/industries/automotive": "/blog/cystence-for-automotive",
  "/industries/smes": "/blog/cystence-for-smes",
  "/solutions/invoicing": "/blog/digital-invoicing-with-finards-lite",
  "/solutions/retail-pos": "/blog/retail-pos-with-finards-lite",
  "/solutions/inventory": "/blog/inventory-with-finards-lite",
  "/solutions/purchasing": "/blog/purchasing-with-cystence",
  "/solutions/hr": "/blog/hr-and-payroll-with-cystence",
  "/integrations": "/blog/integrations",
  "/services/custom-software": "/blog/custom-software-from-cystence",
  "/switch": "/blog/switching-to-cystence",
  "/iot": "/blog/from-screens-to-devices-cystence-iot",
  "/insights": "/blog",
  "/insights/fbr-digital-invoicing": "/blog/fbr-digital-invoicing-explained",
  "/customers": "#customer-stories",
  "/changelog": "/blog",
  "/events": "/blog",
  "/videos": "/blog",
  "/demo": "/contact",
  "/free-trial": "/contact",
  "/pricing": "/contact",
};

const nextConfig: NextConfig = {
  // Development only: lets phones and tablets on the local network load the dev scripts. Without this the page shows
  // but nothing on it runs (the mobile menu does not open).
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "*.local"],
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
  // "/" is not redirected here: src/proxy.ts sends it to the visitor's saved or browser language.
  redirects: async () => [
    // Navbar/footer links with no page of their own go to the blog post or page that covers them.
    ...Object.entries(LINK_TARGETS).map(([from, to]) => ({
      source: `/:lang(en|fr|ar|ur)${from}`,
      destination: `/:lang${to}`,
      permanent: false,
    })),
  ],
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
