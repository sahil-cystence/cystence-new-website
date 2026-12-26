import "server-only";
import { BLOG_POSTS, slugify, type BlogBlock, type BlogPost } from "./posts";

/* Translated text of one post: body entries follow the English blocks one to one. */
type Entry = string | string[] | { title: string; text: string };
type Translation = { title: string; excerpt: string; body: Entry[] };
type File = Record<string, Translation>;

const files: Record<string, () => Promise<File>> = {
  fr: () => import("./i18n/fr.json").then((m) => m.default as File),
  ar: () => import("./i18n/ar.json").then((m) => m.default as File),
  ur: () => import("./i18n/ur.json").then((m) => m.default as File),
};
const AUTHORS: Record<string, string> = { fr: "L’équipe Cystence", ar: "فريق Cystence", ur: "Cystence ٹیم" };

function translate(b: BlogBlock, e: Entry): BlogBlock {
  switch (b.t) {
    case "ul":
    case "ol":
      return { ...b, items: e as string[] };
    case "callout":
      return { ...b, ...(e as { title: string; text: string }) };
    case "h2":
      return { ...b, text: e as string, id: slugify(b.text) };
    default:
      return { ...b, text: e as string };
  }
}

/** All posts in the visitor's language. A post without a complete translation stays English. */
export async function getPosts(lang: string): Promise<BlogPost[]> {
  const load = files[lang];
  if (!load) return BLOG_POSTS;
  const tr = await load();
  return BLOG_POSTS.map((p) => {
    const t = tr[p.slug];
    if (!t || t.body.length !== p.body.length) return p;
    return { ...p, title: t.title, excerpt: t.excerpt, author: AUTHORS[lang] ?? p.author, body: p.body.map((b, i) => translate(b, t.body[i])) };
  });
}
