import type { Metadata } from "next";
import type { Locale } from "@/config/i18n";
import { getDictionary } from "@/utils/getDictionary";
import { buildAlternates, getPageSeo } from "@/lib/seo";
import LegalPageView from "@/views/front-pages/LegalPageView";

export async function generateMetadata({ params }: PageProps<"/[lang]/legal/privacy">): Promise<Metadata> {
  const { lang } = await params;
  const seo = await getPageSeo(lang, "privacy", {
    title: "Privacy statement · Cystence",
    description: "What information Cystence collects, why we collect it, who we share it with and the choices you have.",
  });
  return { ...seo, alternates: buildAlternates(lang, "/legal/privacy") };
}

export default async function Page({ params }: PageProps<"/[lang]/legal/privacy">) {
  const { lang } = await params;
  const dictionary = await getDictionary(lang as Locale);
  return <LegalPageView dictionary={dictionary} lang={lang} kind="privacy" />;
}
