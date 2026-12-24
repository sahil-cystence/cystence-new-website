import type { Dictionary } from "@/utils/getDictionary";
import FramerShell from "@/components/Front-Pages/FramerShell";
import AboutStory from "@/components/Front-Pages/Company/AboutStory";

type Props = { dictionary: Dictionary; lang: string };

/* About: who we are, mission, problems we solve, how we do it, what we build, values, closing; then the shared CTA and footer. */
export default function AboutPageView({ dictionary, lang }: Props) {
  return (
    <FramerShell dict={dictionary} lang={lang}>
      <AboutStory dict={dictionary} lang={lang} />
    </FramerShell>
  );
}
