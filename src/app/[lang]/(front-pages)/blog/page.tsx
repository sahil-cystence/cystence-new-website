import type { Metadata } from "next";
import type { Locale } from "@/config/i18n";
import { getDictionary } from "@/utils/getDictionary";
import { buildAlternates, getPageSeo } from "@/lib/seo";
import { BLOG_META } from "@/data/blog/posts";
import { getPosts } from "@/data/blog/localize";
import BlogPageView from "@/views/front-pages/BlogPageView";

export async function generateMetadata({ params }: PageProps<"/[lang]/blog">): Promise<Metadata> {
  const { lang } = await params;
  const seo = await getPageSeo(lang, "blog", BLOG_META);
  return { ...seo, alternates: buildAlternates(lang, "/blog") };
}

export default async function Page({ params }: PageProps<"/[lang]/blog">) {
  const { lang } = await params;
  const dictionary = await getDictionary(lang as Locale);
  return <BlogPageView dictionary={dictionary} lang={lang} posts={await getPosts(lang)} />;
}
