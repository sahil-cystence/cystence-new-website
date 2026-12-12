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
    icons: { icon: "/framer/images/93a6peqhbHQaWP67zttmrKDazq4.png", apple: "/framer/images/RixubGcwFjRRIx4k36fKy7kV8Y.png" },
    openGraph: { type: "website", title: d.metadata.title, description: d.metadata.description, images: ["/framer/assets/og.png"] },
    twitter: { card: "summary_large_image", title: d.metadata.title, description: d.metadata.description, images: ["/framer/assets/og.png"] },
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
