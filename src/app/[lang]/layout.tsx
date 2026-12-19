import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { i18n, type Locale } from "@/config/i18n";
import { getDictionary } from "@/utils/getDictionary";
import { SITE_URL } from "@/lib/seo";
import { themeBootScript } from "@/components/common/theme/ThemeToggle";
import ThemeBoot from "@/components/common/theme/ThemeBoot";
import "../globals.css";

export async function generateStaticParams() {
  return i18n.locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!i18n.locales.includes(lang as Locale)) return {};
  const d = await getDictionary(lang as Locale);
  return {
    metadataBase: new URL(SITE_URL),
    title: d.metadata.title,
    description: d.metadata.description,
    applicationName: "Cystence",
    // favicon.ico, icon.svg and apple-icon.png live in src/app (Next file conventions)
    openGraph: { type: "website", siteName: "Cystence", locale: lang, title: d.metadata.title, description: d.metadata.description, images: ["/og.png"] },
    twitter: { card: "summary_large_image", site: "@Cystence", title: d.metadata.title, description: d.metadata.description, images: ["/og.png"] },
  };
}

/* General Sans Variable Bold (Finards Lite hero), General Sans Variable, General Sans 500 (home and page heroes). */
const HERO_FONTS = [
  "/framer/assets/e1k37xkXdS9Q44MSWSRA9disQ.woff2",
  "/framer/third-party-assets/fontshare/wf/LHQJ5KSAL7VGAEIDSTEXCCOIUKFLT2I6/GW57XUEG4ZBVMLZZTQZTGYPROITRRQ5W/JA3IZUEMJ2J6WWT2OQVJOAWDXO3YL4YG.woff2",
  "/framer/third-party-assets/fontshare/wf/3RZHWSNONLLWJK3RLPEKUZOMM56GO4LJ/BPDRY7AHVI3MCDXXVXTQQ76H3UXA63S3/SB2OEB6IKZPRR6JT4GFJ2TFT6HBB6AZN.woff2",
];

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;

  if (!i18n.locales.includes(lang as Locale)) {
    notFound();
  }

  return (
    <html lang={lang} dir={i18n.langDirection[lang as Locale]} suppressHydrationWarning>
      <head>
        {/* ThemeBoot, not a raw <script>: this layout re-renders on the client when the language changes. */}
        <ThemeBoot code={themeBootScript} />
        {/* Hero headline fonts (fonts.css, font-display: swap). Fetched with the HTML so headlines don't
            render in the Arial fallback first and then visibly swap (the Finards Lite hero "glitch"). */}
        {HERO_FONTS.map((href) => (
          <link key={href} rel="preload" href={href} as="font" type="font/woff2" crossOrigin="" />
        ))}
      </head>
      <body>{children}</body>
    </html>
  );
}
