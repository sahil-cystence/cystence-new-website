import type { Metadata } from "next";
import { i18n, type Locale } from "@/config/i18n";
import { getDictionary } from "@/utils/getDictionary";

export const SITE_URL = "https://www.cystence.com";

/** hreflang + canonical for a path (path without the locale, e.g. "/finards-lite"). */
export function buildAlternates(lang: string, path: string = ""): Metadata["alternates"] {
  return {
    canonical: `/${lang}${path}`,
    languages: {
      ...Object.fromEntries(i18n.locales.map((l) => [l, `/${l}${path}`])),
      "x-default": `/${i18n.defaultLocale}${path}`,
    },
  };
}

/** Per-locale title/description from dictionary.metadata.<key>, English fallback. */
export async function getPageSeo(lang: string, key: string, fallback: { title: string; description: string }) {
  const dictionary = (await getDictionary(lang as Locale)) as {
    metadata?: Record<string, { title?: string; description?: string } | undefined>;
  };
  const entry = dictionary?.metadata?.[key];
  const title = entry?.title || fallback.title;
  const description = entry?.description || fallback.description;
  // page-level OG/Twitter so shared links show this page's title, not the site default
  return {
    title,
    description,
    openGraph: { type: "website" as const, siteName: "Cystence", locale: lang, title, description, images: ["/og.png"] },
    twitter: { card: "summary_large_image" as const, site: "@Cystence", title, description, images: ["/og.png"] },
  };
}
