import type { MetadataRoute } from "next";
import { i18n } from "@/config/i18n";
import { SITE_URL } from "@/lib/seo";
import { BLOG_POSTS } from "@/data/blog/posts";

/* Every page that exists, in every locale, with hreflang alternates. next.config.ts also
   rewrites /<lang>/sitemap.xml here. Add new routes to PATHS. */
const PATHS = [
  "",
  "/finards-lite",
  "/products",
  "/enterprise",
  "/about",
  "/careers",
  "/contact",
  "/blog",
  "/security",
  "/status",
  "/legal/terms",
  "/legal/privacy",
  "/legal/cookies",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...PATHS, ...BLOG_POSTS.map((p) => `/blog/${p.slug}`)];
  return paths.flatMap((path) =>
    i18n.locales.map((lang) => ({
      url: `${SITE_URL}/${lang}${path}`,
      alternates: { languages: Object.fromEntries(i18n.locales.map((l) => [l, `${SITE_URL}/${l}${path}`])) },
    })),
  );
}
