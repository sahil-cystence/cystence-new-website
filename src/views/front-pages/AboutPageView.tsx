import type { Dictionary } from "@/utils/getDictionary";
import FramerShell from "@/components/Front-Pages/FramerShell";
import AboutLetter from "@/components/Front-Pages/Company/AboutLetter";

type Props = { dictionary: Dictionary; lang: string };

/* About: headline and letter, our vision with three cards, newsletter sign-up; then the shared footer. */
export default function AboutPageView({ dictionary, lang }: Props) {
  return (
    <FramerShell dict={dictionary} lang={lang} cta={false}>
      <AboutLetter dict={dictionary} lang={lang} />
    </FramerShell>
  );
}
