import type { Metadata } from "next";
import type { Locale } from "@/config/i18n";
import { getDictionary } from "@/utils/getDictionary";
import { buildAlternates, getPageSeo } from "@/lib/seo";
import AboutPageView from "@/views/front-pages/AboutPageView";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  const seo = await getPageSeo(lang, "about", {
    title: "About · Cystence",
    description:
      "Cystence (Pvt) Ltd builds software for businesses in Pakistan: Finards Lite AI-powered ERP and FBR/PRA/SRB digital invoicing, NOVA Enterprise, Cystence IoT and hotel management software.",
  });
  return { ...seo, alternates: buildAlternates(lang, "/about") };
}

export default async function Page({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  const dictionary = await getDictionary(lang as Locale);
  return <AboutPageView dictionary={dictionary} lang={lang} />;
}
