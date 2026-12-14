import type { Dictionary } from "@/utils/getDictionary";
import FramerShell from "@/components/Front-Pages/FramerShell";
import EnterpriseHero from "@/components/Front-Pages/Enterprise/EnterpriseHero";
import EnterpriseSections from "@/components/Front-Pages/Enterprise/EnterpriseSections";

type Props = { dictionary: Dictionary; lang: string };

/*
 * NOVA (enterprise ERP) page: split hero with looping approval storyboard + module strip,
 * product-area tabs, before/after slider, platform hub, integrations, process tabs, closing CTA.
 */
export default function EnterprisePageView({ dictionary, lang }: Props) {
  return (
    <FramerShell dict={dictionary} lang={lang} hero={<EnterpriseHero dict={dictionary} lang={lang} />}>
      <EnterpriseSections dict={dictionary} lang={lang} />
    </FramerShell>
  );
}
