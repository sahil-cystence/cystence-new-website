import Link from "next/link";
import { lang as rootLang } from "next/root-params";
import { i18n, type Locale } from "@/config/i18n";
import { getDictionary } from "@/utils/getDictionary";
import FramerShell from "@/components/Front-Pages/FramerShell";
import NotFoundArt from "@/components/Front-Pages/NotFound/NotFoundArt";
import "@/components/Front-Pages/NotFound/notFound.css";

/* 404: drifting 4/0 field + one line of copy with a link home. not-found gets no params, so the language comes from the root param. */
/* Next.js sends this file with every page as the 404 fallback, so it skips the heavy CTA + footer to keep every page light. */
export default async function NotFound() {
  const param = await rootLang();
  const lang = i18n.locales.includes(param as Locale) ? (param as Locale) : i18n.defaultLocale;
  const dict = await getDictionary(lang);
  const t = dict.notFound;
  return (
    <FramerShell
      dict={dict}
      lang={lang}
      footer={false}
      hero={
        <section className="nf cy-keep" aria-labelledby="nf-title">
          <title>{`${t.title} · Cystence`}</title>
          <meta name="robots" content="noindex" />
          <NotFoundArt />
          <p id="nf-title" className="nf-copy">
            <b>{t.code}</b> {t.text}{" "}
            <Link href={`/${lang}`}>{t.link}</Link>
          </p>
        </section>
      }
    />
  );
}
