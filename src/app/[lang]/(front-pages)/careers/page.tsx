import type { Metadata } from "next";
import type { Locale } from "@/config/i18n";
import { getDictionary } from "@/utils/getDictionary";
import { buildAlternates, getPageSeo } from "@/lib/seo";
import CareersPageView from "@/views/front-pages/CareersPageView";

export async function generateMetadata({ params }: PageProps<"/[lang]/careers">): Promise<Metadata> {
  const { lang } = await params;
  const seo = await getPageSeo(lang, "careers", {
    title: "Careers · Cystence",
    description:
      "Work on ERP, tax compliance, AI, IoT and hotel software for businesses in Pakistan at Cystence in Hyderabad. Open roles are posted here.",
  });
  return { ...seo, alternates: buildAlternates(lang, "/careers") };
}

export default async function Page({ params }: PageProps<"/[lang]/careers">) {
  const { lang } = await params;
  const dictionary = await getDictionary(lang as Locale);
  return <CareersPageView dictionary={dictionary} lang={lang} />;
}
