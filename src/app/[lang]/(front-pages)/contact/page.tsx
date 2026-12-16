import type { Metadata } from "next";
import type { Locale } from "@/config/i18n";
import { getDictionary } from "@/utils/getDictionary";
import { buildAlternates, getPageSeo } from "@/lib/seo";
import ContactPageView from "@/views/front-pages/ContactPageView";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params;
  const seo = await getPageSeo(lang, "contact", {
    title: "Contact · Cystence",
    description:
      "Contact Cystence: book a demo, get help with Finards Lite, ask about careers or visit our office at Dawood Centre, Auto Bahn, Hyderabad, Pakistan.",
  });
  return { ...seo, alternates: buildAlternates(lang, "/contact") };
}

export default async function Page({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  const dictionary = await getDictionary(lang as Locale);
  return <ContactPageView dictionary={dictionary} lang={lang} />;
}
