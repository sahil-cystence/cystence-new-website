import type { Dictionary } from "@/utils/getDictionary";
import FramerShell from "@/components/Front-Pages/FramerShell";
import ProductsHero from "@/components/Front-Pages/Products/ProductsHero";
import ProductsSections from "@/components/Front-Pages/Products/ProductsSections";

type Props = { dictionary: Dictionary; lang: string };

/*
 * Products overview: hero, Finards Lite flagship card, module groups
 * (Manage / Stay compliant / Sell & invoice / Connect & Analyze), integrations band, closing CTA.
 * Anchors: #finards-lite, #manage, #comply, #sell, #connect, #integrations.
 */
export default function ProductsPageView({ dictionary, lang }: Props) {
  return (
    <FramerShell dict={dictionary} lang={lang} hero={<ProductsHero dict={dictionary} lang={lang} />}>
      <ProductsSections dict={dictionary} lang={lang} />
    </FramerShell>
  );
}
