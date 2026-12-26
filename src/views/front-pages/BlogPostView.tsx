import type { Dictionary } from "@/utils/getDictionary";
import type { BlogPost as Post } from "@/data/blog/posts";
import FramerShell from "@/components/Front-Pages/FramerShell";
import BlogPost from "@/components/Front-Pages/Blog/BlogPost";

type Props = { dictionary: Dictionary; lang: string; post: Post; posts: Post[] };

/* Single blog post inside the shared Framer frame. */
export default function BlogPostView({ dictionary, lang, post, posts }: Props) {
  return (
    <FramerShell dict={dictionary} lang={lang}>
      <BlogPost post={post} posts={posts} lang={lang} ui={dictionary.blogPage} />
    </FramerShell>
  );
}
