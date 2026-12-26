import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { Locale } from "@/config/i18n";
import { getDictionary } from "@/utils/getDictionary";
import { buildAlternates } from "@/lib/seo";
import { BLOG_POSTS } from "@/data/blog/posts";
import { getPosts } from "@/data/blog/localize";
import BlogPostView from "@/views/front-pages/BlogPostView";

/* Locales come from the [lang] layout's generateStaticParams; this adds the slugs. */
export async function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/blog/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const post = (await getPosts(lang)).find((p) => p.slug === slug);
  if (!post) return {};
  const blog = lang === "en" ? "Cystence Blog" : (await getDictionary(lang as Locale)).blogPage.title;
  const title = `${post.title} · ${blog}`;
  return {
    title,
    description: post.excerpt,
    alternates: buildAlternates(lang, `/blog/${post.slug}`),
    openGraph: { type: "article", title, description: post.excerpt, publishedTime: post.date, authors: [post.author] },
  };
}

export default async function Page({ params }: PageProps<"/[lang]/blog/[slug]">) {
  const { lang, slug } = await params;
  const posts = await getPosts(lang);
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();
  const dictionary = await getDictionary(lang as Locale);
  return <BlogPostView dictionary={dictionary} lang={lang} post={post} posts={posts} />;
}
