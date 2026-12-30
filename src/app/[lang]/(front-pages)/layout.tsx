import type { Locale } from "@/config/i18n";
import { getDictionary } from "@/utils/getDictionary";
import LayoutView from "@/views/front-pages/layoutView";

export default async function FrontPagesLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  const dictionary = await getDictionary(lang as Locale);
  return <LayoutView dictionary={dictionary} lang={lang}>{children}</LayoutView>;
}
