import type { Dictionary } from "@/utils/getDictionary";
import FramerShell from "@/components/Front-Pages/FramerShell";
import FinardsHero from "@/components/Front-Pages/Finards-Lite/FinardsHero";
import ProductSections from "@/components/Front-Pages/Finards-Lite/product/ProductSections";

type Props = { dictionary: Dictionary; lang: string };

/*
 * Finards Lite product page: the tubes hero, then the product story
 * (overview, modules, FBR sync, integrations, roles, multi-branch, security).
 * Anchors used by the nav: #modules, #fbr-sync, #multi-branch, #security.
 */
export default function FinardsLitePageView({ dictionary, lang }: Props) {
  return (
    <FramerShell dict={dictionary} lang={lang} hero={<FinardsHero dict={dictionary} lang={lang} />}>
      <ProductSections dict={dictionary} />
    </FramerShell>
  );
}
