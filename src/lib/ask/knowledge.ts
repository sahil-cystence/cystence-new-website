import "server-only";
import en from "@/data/dictionaries/en.json";
import { BLOG_POSTS, type BlogBlock } from "@/data/blog/posts";

/*
 * What the Ask assistant knows about Cystence. The model is not trained or fine-tuned: this text is sent with every
 * question, and the assistant is told to answer only from it (see assistant.ts).
 *
 * KEY_FACTS is written by hand and wins over everything else. Keep it in step with the site: the team section of the
 * About page, the footer offices and the product pages. Never add a fact the site does not state (no invented phone
 * numbers, addresses, prices or customers): the assistant repeats whatever is here.
 *
 * The rest is taken from the English site text when the server starts, so page edits reach the assistant without
 * touching this file. Only full sentences are kept: the short strings in these sections are mostly labels inside the
 * product illustrations ("Sale · Rs 12,500", sample customer names), which must not be read as facts.
 */
export const KEY_FACTS = `
- Company: Cystence (Pvt) Ltd, a technology company in Pakistan. It builds AI-powered business software that connects sales, stock, people, accounts and devices in one system. Website: https://www.cystence.com
- Leadership: Cystence Pvt Ltd has three directors.
  - Syed Anas Shah: Director and CEO.
  - Syed Bahawal Shah: Director.
  - Ali Barzam: Director.
- Offices: Islamabad, Pakistan, and Hyderabad, Sindh, Pakistan. Hyderabad office address: Apartment/Suite# 620, 11th Floor, Building All blocks, Dawood Mall & Offices, Street 01, Autobhan road, Latifabad, Hyderabad.
- Sales contact (in the footer): phone +92 304 1991234 or +92 305 1991234, email sales@cystence.com. The contact page also takes messages.
- Products:
  - Finards Lite: AI-powered ERP for shops and growing businesses. Sales, stock, accounts, POS and tax-ready digital invoices in one app. Live today.
  - NOVA Enterprise: ERP for large organisations. HRM and every department (finance, controlling, sales, procurement, warehouse, production, quality, maintenance, projects, HR) on the same data and one ledger.
  - Cystence IoT: a digital lock for fuel stations, being built for PSO under the Asaan Safar scheme. In development.
  - Hotel management software. In development.
- Cystence designs and builds its own products. It does not offer custom software development as a service.
- Prices are not published on the website. For prices, a demo or a trial, people use the contact page.
- Contact: the form on the contact page (topics: sales and demo, support, careers, something else). Demo requests go through the same page.
- Careers: no roles are listed right now. Open roles are posted on the careers page; people can also get in touch through the contact page or on LinkedIn.
- Website pages (put the visitor's language code in front, for example /en/contact):
  - Home: /{lang}
  - Finards Lite: /{lang}/finards-lite
  - All products: /{lang}/products
  - NOVA Enterprise: /{lang}/enterprise
  - About: /{lang}/about
  - Careers: /{lang}/careers
  - Contact and demos: /{lang}/contact
  - Blog: /{lang}/blog
  - Security and compliance: /{lang}/security
  - Privacy statement: /{lang}/legal/privacy
  - Terms of service: /{lang}/legal/terms
  - Cookie policy: /{lang}/legal/cookies
`.trim();

/* Site sections the assistant reads, as [heading, dictionary path]. */
const SECTIONS: [string, string][] = [
  ["Site description", "metadata"],
  ["About page", "companyPages.aboutOrbit"],
  ["Careers page", "companyPages.careers"],
  ["Contact page", "companyPages.contact.options"],
  ["Finards Lite page", "finardsLite"],
  ["Products page", "productsPage"],
  ["NOVA Enterprise page", "enterprisePage"],
  ["Security and compliance page", "legalPages.security"],
];

/* Blog posts left out: this one describes custom software work, which Cystence does not offer (see KEY_FACTS). */
const SKIP_POSTS = new Set(["custom-software-from-cystence"]);

const sentence = (s: string) => s.trim().split(/\s+/).length >= 5 && !s.includes("·");

function strings(node: unknown, out: string[]) {
  if (typeof node === "string") {
    const s = node.replace(/\s+/g, " ").trim();
    if (sentence(s) && !out.includes(s)) out.push(s);
  } else if (Array.isArray(node)) node.forEach((n) => strings(n, out));
  else if (node && typeof node === "object") Object.values(node).forEach((n) => strings(n, out));
}

function pick(path: string): unknown {
  return path.split(".").reduce<unknown>((o, k) => (o && typeof o === "object" ? (o as Record<string, unknown>)[k] : undefined), en);
}

const blockText = (b: BlogBlock) =>
  b.t === "ul" || b.t === "ol" ? b.items.map((i) => `- ${i}`).join("\n") : b.t === "callout" ? `${b.title}: ${b.text}` : b.text;

function build() {
  const parts = [`# Key facts (these come first; they override anything below)\n${KEY_FACTS}`];
  for (const [heading, path] of SECTIONS) {
    const lines: string[] = [];
    strings(pick(path), lines);
    if (lines.length) parts.push(`# ${heading}\n${lines.map((l) => `- ${l}`).join("\n")}`);
  }
  const posts = BLOG_POSTS.filter((p) => !SKIP_POSTS.has(p.slug)).map(
    (p) => `## ${p.title} (/{lang}/blog/${p.slug})\n${p.excerpt}\n${p.body.map(blockText).join("\n").replace(/\*\*/g, "")}`,
  );
  parts.push(`# Blog posts\n${posts.join("\n\n")}`);
  return parts.join("\n\n");
}

let cached: string | undefined;
/** The knowledge text, built once per server start. */
export function knowledge() {
  return (cached ??= build());
}
