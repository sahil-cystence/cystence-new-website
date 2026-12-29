import type { Metadata } from "next";
import type { Locale } from "@/config/i18n";
import { getDictionary } from "@/utils/getDictionary";
import { buildAlternates, getPageSeo } from "@/lib/seo";
import LegalPageView from "@/views/front-pages/LegalPageView";

export async function generateMetadata({ params }: PageProps<"/[lang]/legal/cookies">): Promise<Metadata> {
  const { lang } = await params;
  const seo = await getPageSeo(lang, "cookies", {
    title: "Cookie policy · Cystence",
    description: "Which cookies and browser storage cystence.com uses, why we use them and how you can control them.",
  });
  return { ...seo, alternates: buildAlternates(lang, "/legal/cookies") };
}

export default async function Page({ params }: PageProps<"/[lang]/legal/cookies">) {
  const { lang } = await params;
  const dictionary = await getDictionary(lang as Locale);
  return <LegalPageView dictionary={dictionary} lang={lang} kind="cookies" />;
}
