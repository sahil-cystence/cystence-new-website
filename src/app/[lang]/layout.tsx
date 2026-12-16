import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { i18n, type Locale } from "@/config/i18n";
import { getDictionary } from "@/utils/getDictionary";
import { SITE_URL } from "@/lib/seo";
import { themeBootScript } from "@/components/common/theme/ThemeToggle";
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

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;

  if (!i18n.locales.includes(lang as Locale)) {
    notFound();
  }

  return (
    <html lang={lang} dir={i18n.langDirection[lang as Locale]} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
