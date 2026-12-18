import type { Metadata } from "next";
import type { Locale } from "@/config/i18n";
import { getDictionary } from "@/utils/getDictionary";
import { buildAlternates, getPageSeo } from "@/lib/seo";
import StatusPageView from "@/views/front-pages/StatusPageView";

export async function generateMetadata({ params }: PageProps<"/[lang]/status">): Promise<Metadata> {
  const { lang } = await params;
  const seo = await getPageSeo(lang, "status", {
    title: "Status · Cystence",
    description: "Current status of the Cystence website, Finards Lite, NOVA Enterprise and tax authority invoice sync.",
  });
  return { ...seo, alternates: buildAlternates(lang, "/status") };
}

export default async function Page({ params }: PageProps<"/[lang]/status">) {
  const { lang } = await params;
  const dictionary = await getDictionary(lang as Locale);
  return <StatusPageView dictionary={dictionary} lang={lang} />;
}
