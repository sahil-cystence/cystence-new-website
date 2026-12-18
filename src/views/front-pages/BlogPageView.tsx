import type { Dictionary } from "@/utils/getDictionary";
import FramerShell from "@/components/Front-Pages/FramerShell";
import BlogIndex from "@/components/Front-Pages/Blog/BlogIndex";

type Props = { dictionary: Dictionary; lang: string };

/* Blog index: title, featured posts, category tabs + post rows, CTA. Content lives in src/data/blog/posts.ts. */
export default function BlogPageView({ dictionary, lang }: Props) {
  return (
    <FramerShell dict={dictionary} lang={lang}>
      <BlogIndex lang={lang} ui={dictionary.blogPage} />
    </FramerShell>
  );
}
