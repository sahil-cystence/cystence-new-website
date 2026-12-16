import type { Dictionary } from "@/utils/getDictionary";
import FramerShell from "@/components/Front-Pages/FramerShell";
import PageHero from "@/components/Front-Pages/common/PageHero";
import ContactSections from "@/components/Front-Pages/Company/ContactSections";

type Props = { dictionary: Dictionary; lang: string };

/* Contact: hero, contact options (#options), message form (#message), office + live map (#office). */
export default function ContactPageView({ dictionary, lang }: Props) {
  const c = dictionary.companyPages;
  const h = c.contact.hero;
  const hero = (
    <PageHero field eyebrow={h.eyebrow} title1={h.title1} title2={h.title2} sub={h.sub}
      ctas={[{ label: c.contact.options.sales.cta, href: `/${lang}/demo` }, { label: c.contact.form.eyebrow, href: "#message" }]} />
  );
  return (
    <FramerShell dict={dictionary} lang={lang} hero={hero}>
      <ContactSections dict={dictionary} lang={lang} />
    </FramerShell>
  );
}
