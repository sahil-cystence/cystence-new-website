import type { Metadata } from "next";
import type { Locale } from "@/config/i18n";
import { getDictionary } from "@/utils/getDictionary";
import { buildAlternates, getPageSeo } from "@/lib/seo";
import FinardsLitePageView from "@/views/front-pages/FinardsLitePageView";

export async function generateMetadata({ params }: PageProps<"/[lang]/finards-lite">): Promise<Metadata> {
  const { lang } = await params;
  const seo = await getPageSeo(lang, "finardsLite", {
    title: "Finards Lite · Cystence",
    description: "Finards Lite is Cystence’s AI-powered finance and digital invoicing app that tracks stock, sales and taxes and syncs with FBR in real time.",
  });
  return { ...seo, alternates: buildAlternates(lang, "/finards-lite") };
}

export default async function Page({ params }: PageProps<"/[lang]/finards-lite">) {
  const { lang } = await params;
  const dictionary = await getDictionary(lang as Locale);
  return <FinardsLitePageView dictionary={dictionary} lang={lang} />;
}
