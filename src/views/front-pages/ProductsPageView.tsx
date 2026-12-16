import type { Dictionary } from "@/utils/getDictionary";
import FramerShell from "@/components/Front-Pages/FramerShell";
import PageHero from "@/components/Front-Pages/common/PageHero";
import ProductsSections from "@/components/Front-Pages/Products/ProductsSections";

type Props = { dictionary: Dictionary; lang: string };

/*
 * Products overview: hero, Finards Lite flagship card, module groups
 * (Manage / Stay compliant / Sell & invoice / Connect & Analyze), integrations band, closing CTA.
 * Anchors: #finards-lite, #manage, #comply, #sell, #connect, #integrations.
 */
export default function ProductsPageView({ dictionary, lang }: Props) {
  const h = dictionary.productsPage.hero;
  const hero = (
    <PageHero field eyebrow={h.eyebrow} title1={h.title1} title2={h.title2} sub={h.sub}
      ctas={[{ label: h.primary, href: "#products" }, { label: h.secondary, href: `/${lang}/demo` }]}
      links={dictionary.productsPage.lineup.items.map((g) => ({ label: g.name, href: `#${g.id}` }))} linksLabel={h.jump} />
  );
  return (
    <FramerShell dict={dictionary} lang={lang} hero={hero}>
      <ProductsSections dict={dictionary} lang={lang} />
    </FramerShell>
  );
}
