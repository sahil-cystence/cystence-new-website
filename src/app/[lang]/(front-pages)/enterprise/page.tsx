import type { Metadata } from "next";
import type { Locale } from "@/config/i18n";
import { getDictionary } from "@/utils/getDictionary";
import { buildAlternates, getPageSeo } from "@/lib/seo";
import EnterprisePageView from "@/views/front-pages/EnterprisePageView";

export async function generateMetadata({ params }: PageProps<"/[lang]/enterprise">): Promise<Metadata> {
  const { lang } = await params;
  const seo = await getPageSeo(lang, "enterprise", {
    title: "NOVA Enterprise ERP · Cystence",
    description:
      "NOVA is Cystence’s complete enterprise ERP: finance, controlling, sales, procurement, warehouse, production, quality, maintenance, projects and HR on one ledger.",
  });
  return { ...seo, alternates: buildAlternates(lang, "/enterprise") };
}

export default async function Page({ params }: PageProps<"/[lang]/enterprise">) {
  const { lang } = await params;
  const dictionary = await getDictionary(lang as Locale);
  return <EnterprisePageView dictionary={dictionary} lang={lang} />;
}
