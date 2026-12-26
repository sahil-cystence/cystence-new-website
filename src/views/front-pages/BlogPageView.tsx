import type { Dictionary } from "@/utils/getDictionary";
import FramerShell from "@/components/Front-Pages/FramerShell";
import type { BlogPost } from "@/data/blog/posts";
import BlogIndex from "@/components/Front-Pages/Blog/BlogIndex";

type Props = { dictionary: Dictionary; lang: string; posts: BlogPost[] };

/* Blog index: title, featured posts, category tabs + post rows, CTA. Content lives in src/data/blog. */
export default function BlogPageView({ dictionary, lang, posts }: Props) {
  return (
    <FramerShell dict={dictionary} lang={lang}>
      <BlogIndex posts={posts} lang={lang} ui={dictionary.blogPage} />
    </FramerShell>
  );
}
