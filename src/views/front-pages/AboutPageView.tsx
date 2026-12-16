import type { Dictionary } from "@/utils/getDictionary";
import FramerShell from "@/components/Front-Pages/FramerShell";
import PageHero from "@/components/Front-Pages/common/PageHero";
import AboutSections from "@/components/Front-Pages/Company/AboutSections";

type Props = { dictionary: Dictionary; lang: string };

/* About: hero, what we build (#build), how we work (#values), office (#office), closing CTA. */
export default function AboutPageView({ dictionary, lang }: Props) {
  const h = dictionary.companyPages.about.hero;
  const hero = (
    <PageHero field eyebrow={h.eyebrow} title1={h.title1} title2={h.title2} sub={h.sub}
      ctas={[{ label: h.primary, href: "#build" }, { label: h.secondary, href: `/${lang}/demo` }]} />
  );
  return (
    <FramerShell dict={dictionary} lang={lang} hero={hero}>
      <AboutSections dict={dictionary} lang={lang} />
    </FramerShell>
  );
}
