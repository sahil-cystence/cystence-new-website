import type { Metadata } from "next";
import type { Locale } from "@/config/i18n";
import { getDictionary } from "@/utils/getDictionary";
import { buildAlternates, getPageSeo } from "@/lib/seo";
import LandingPageView from "@/views/front-pages/LandingPageView";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  const seo = await getPageSeo(lang, "home", {
    title: "Cystence | AI-powered ERP and FBR digital invoicing",
    description: "Cystence builds AI-powered ERP, POS and FBR, PRA and SRB compliant digital invoicing for businesses in Pakistan.",
  });
  return { ...seo, alternates: buildAlternates(lang) };
}

export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  const dictionary = await getDictionary(lang as Locale);
  return <LandingPageView dictionary={dictionary} lang={lang} />;
}
