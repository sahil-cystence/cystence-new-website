import type { Dictionary } from "@/utils/getDictionary";
import FramerShell from "@/components/Front-Pages/FramerShell";
import PageHero from "@/components/Front-Pages/common/PageHero";
import SecuritySections from "@/components/Front-Pages/Legal/SecuritySections";

type Props = { dictionary: Dictionary; lang: string };

/* Security and compliance: hero, protection pillars (#protect), tax compliance, your part,
   responsible disclosure (#report), closing CTA. */
export default function SecurityPageView({ dictionary, lang }: Props) {
  const h = dictionary.legalPages.security.hero;
  const hero = (
    <PageHero field eyebrow={h.eyebrow} title1={h.title1} title2={h.title2} sub={h.sub}
      ctas={[{ label: h.primary, href: "#protect" }, { label: h.secondary, href: "#report" }]} />
  );
  return (
    <FramerShell dict={dictionary} lang={lang} hero={hero}>
      <SecuritySections dict={dictionary} lang={lang} />
    </FramerShell>
  );
}
