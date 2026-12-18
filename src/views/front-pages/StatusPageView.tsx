import type { Dictionary } from "@/utils/getDictionary";
import FramerShell from "@/components/Front-Pages/FramerShell";
import PageHero from "@/components/Front-Pages/common/PageHero";
import StatusSections from "@/components/Front-Pages/Legal/StatusSections";

type Props = { dictionary: Dictionary; lang: string };

/* Status: hero, overall banner, per-service states, incident history, help card. */
export default function StatusPageView({ dictionary, lang }: Props) {
  const h = dictionary.legalPages.status.hero;
  const hero = <PageHero eyebrow={h.eyebrow} title1={h.title1} title2={h.title2} sub={h.sub} />;
  return (
    <FramerShell dict={dictionary} lang={lang} hero={hero}>
      <StatusSections dict={dictionary} lang={lang} />
    </FramerShell>
  );
}
