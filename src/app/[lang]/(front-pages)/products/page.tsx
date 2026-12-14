import type { Metadata } from "next";
import type { Locale } from "@/config/i18n";
import { getDictionary } from "@/utils/getDictionary";
import { buildAlternates, getPageSeo } from "@/lib/seo";
import ProductsPageView from "@/views/front-pages/ProductsPageView";

export async function generateMetadata({ params }: PageProps<"/[lang]/products">): Promise<Metadata> {
  const { lang } = await params;
  const seo = await getPageSeo(lang, "products", {
    title: "Products · Cystence",
    description:
      "Finards Lite and the Cystence platform: AI-powered ERP, FBR/PRA/SRB digital invoicing, POS, multi-branch, BI dashboards, Cystence AI and APIs.",
  });
  return { ...seo, alternates: buildAlternates(lang, "/products") };
}

export default async function Page({ params }: PageProps<"/[lang]/products">) {
  const { lang } = await params;
  const dictionary = await getDictionary(lang as Locale);
  return <ProductsPageView dictionary={dictionary} lang={lang} />;
}
