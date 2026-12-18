import type { Metadata } from "next";
import type { Locale } from "@/config/i18n";
import { getDictionary } from "@/utils/getDictionary";
import { buildAlternates, getPageSeo } from "@/lib/seo";
import SecurityPageView from "@/views/front-pages/SecurityPageView";

export async function generateMetadata({ params }: PageProps<"/[lang]/security">): Promise<Metadata> {
  const { lang } = await params;
  const seo = await getPageSeo(lang, "security", {
    title: "Security and compliance · Cystence",
    description: "How Cystence protects your business data: role-based access, encryption, audit logs, automatic backups and FBR, PRA and SRB digital invoicing.",
  });
  return { ...seo, alternates: buildAlternates(lang, "/security") };
}

export default async function Page({ params }: PageProps<"/[lang]/security">) {
  const { lang } = await params;
  const dictionary = await getDictionary(lang as Locale);
  return <SecurityPageView dictionary={dictionary} lang={lang} />;
}
