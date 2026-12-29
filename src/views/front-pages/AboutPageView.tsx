import type { Dictionary } from "@/utils/getDictionary";
import FramerShell from "@/components/Front-Pages/FramerShell";
import AboutOrbit from "@/components/Front-Pages/Company/AboutOrbit";

type Props = { dictionary: Dictionary; lang: string };

/* About: a scroll story, then the shared CTA (IoT and Enterprise cards) and footer like every other page. */
export default function AboutPageView({ dictionary, lang }: Props) {
  return (
    <FramerShell dict={dictionary} lang={lang}>
      <AboutOrbit dict={dictionary} lang={lang} />
    </FramerShell>
  );
}
