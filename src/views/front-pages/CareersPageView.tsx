import type { Dictionary } from "@/utils/getDictionary";
import FramerShell from "@/components/Front-Pages/FramerShell";
import PageHero from "@/components/Front-Pages/common/PageHero";
import CareersSections from "@/components/Front-Pages/Company/CareersSections";

type Props = { dictionary: Dictionary; lang: string };

/* Careers: hero, why work here (#why), areas we build in (#areas), open roles (#roles), closing CTA. */
export default function CareersPageView({ dictionary, lang }: Props) {
  const h = dictionary.companyPages.careers.hero;
  const hero = (
    <PageHero field eyebrow={h.eyebrow} title1={h.title1} title2={h.title2} sub={h.sub}
      ctas={[{ label: h.primary, href: "#roles" }, { label: h.secondary, href: "#areas" }]} />
  );
  return (
    <FramerShell dict={dictionary} lang={lang} hero={hero}>
      <CareersSections dict={dictionary} lang={lang} />
    </FramerShell>
  );
}
