import type { Dictionary } from "@/utils/getDictionary";
import FramerShell from "@/components/Front-Pages/FramerShell";
import AboutOrbit from "@/components/Front-Pages/Company/AboutOrbit";

type Props = { dictionary: Dictionary; lang: string };

/* About: a scroll story that ends with its own closing block, so the shared CTA is off; then the shared footer. */
export default function AboutPageView({ dictionary, lang }: Props) {
  return (
    <FramerShell dict={dictionary} lang={lang} cta={false}>
      <AboutOrbit dict={dictionary} lang={lang} />
    </FramerShell>
  );
}
