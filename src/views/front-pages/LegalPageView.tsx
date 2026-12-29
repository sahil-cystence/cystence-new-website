import type { Dictionary } from "@/utils/getDictionary";
import FramerShell from "@/components/Front-Pages/FramerShell";
import PageHero from "@/components/Front-Pages/common/PageHero";
import LegalDoc from "@/components/Front-Pages/Legal/LegalDoc";

type Props = { dictionary: Dictionary; lang: string; kind: "terms" | "privacy" | "cookies" };

/* Terms of service, Privacy statement and Cookie policy: hero, then the document with its table of contents. */
export default function LegalPageView({ dictionary, lang, kind }: Props) {
  const h = dictionary.legalPages[kind].hero;
  const hero = <PageHero eyebrow={h.eyebrow} title1={h.title1} title2={h.title2} sub={h.sub} />;
  return (
    <FramerShell dict={dictionary} lang={lang} hero={hero}>
      <LegalDoc dict={dictionary} lang={lang} kind={kind} />
    </FramerShell>
  );
}
