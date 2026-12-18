import type { Metadata } from "next";
import type { Locale } from "@/config/i18n";
import { getDictionary } from "@/utils/getDictionary";
import { buildAlternates, getPageSeo } from "@/lib/seo";
import LegalPageView from "@/views/front-pages/LegalPageView";

export async function generateMetadata({ params }: PageProps<"/[lang]/legal/terms">): Promise<Metadata> {
  const { lang } = await params;
  const seo = await getPageSeo(lang, "terms", {
    title: "Terms of service · Cystence",
    description: "The terms that apply when you use cystence.com and Cystence products, including Finards Lite and NOVA Enterprise.",
  });
  return { ...seo, alternates: buildAlternates(lang, "/legal/terms") };
}

export default async function Page({ params }: PageProps<"/[lang]/legal/terms">) {
  const { lang } = await params;
  const dictionary = await getDictionary(lang as Locale);
  return <LegalPageView dictionary={dictionary} lang={lang} kind="terms" />;
}
