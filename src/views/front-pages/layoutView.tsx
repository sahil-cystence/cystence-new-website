import type { Dictionary } from "@/utils/getDictionary";
import type { ReactNode } from "react";
import AskButton from "@/components/common/AskButton";
import ThemeToggle from "@/components/common/theme/ThemeToggle";

type Props = { dictionary: Dictionary; lang: string; children: ReactNode };

/** Chrome shared by the marketing pages: theme toggle and the floating Ask button. */
export default function LayoutView({ dictionary, lang, children }: Props) {
  return (
    <>
      {children}
      <ThemeToggle />
      <AskButton label={dictionary.layout.shell.ask} t={dictionary.layout.askAi} lang={lang} />
    </>
  );
}
