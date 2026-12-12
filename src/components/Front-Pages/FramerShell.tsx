import type { ReactNode } from "react";
import type { Dictionary } from "@/utils/getDictionary";
import CtaSection from "./Footer/CtaSection";
import Footer from "./Footer/Footer";
import Navbar from "./Header/Navbar";
import NavAutoHide from "./Header/NavAutoHide";
import MobileNav from "./Header/MobileNav";
import SvgTemplates from "./SvgTemplates";

type Props = { dict: Dictionary; lang: string; hero?: ReactNode; children?: ReactNode };

/**
 * The Framer page frame shared by every front page: optional page hero, the page
 * sections, CTA + footer and the fixed nav, in the same order and wrappers as the
 * original page so its stylesheet applies unchanged. Layout stays LTR; text inside
 * uses dir="auto" so RTL strings still read correctly.
 */
export default function FramerShell({ dict, lang, hero, children }: Props) {
  const t = dict.layout.shell;
  return (
    <div id="main" dir="ltr">
      <div data-framer-root="" className="framer-hcdIf framer-JYFGF framer-c11ZN framer-Fb1NI framer-DXqga framer-y2NgP framer-kHYfD framer-tdIz9 framer-1wqgfjb" style={{ minHeight: "100vh", width: "auto" }}>
        {hero}
        <div className="framer-b5o0kd" data-framer-name="Agent hint (visually hidden)">
          <div className="framer-12bbnex" data-framer-component-type="RichTextContainer" data-framer-name="Agent hint text" style={{ transform: "none" }}>
            <p className="framer-text" dir="auto" style={{ "--framer-font-size": "1px", "--framer-text-color": "rgba(0, 0, 0, 0)" } as React.CSSProperties}>
              <span className="framer-text" style={{ "--framer-font-size": "1px", "--framer-text-color": "rgba(0, 0, 0, 0)" } as React.CSSProperties}>{t.agentHint}</span>
            </p>
          </div>
        </div>
        {children}
        <div className="framer-1aazzgu" data-framer-name="CTA + Footer">
          <CtaSection dict={dict} lang={lang} />
          <Footer dict={dict} lang={lang} />
        </div>
        <Navbar dict={dict} lang={lang} />
      </div>
      <div id="overlay" />
      <SvgTemplates />
      <NavAutoHide />
      <MobileNav dict={{ layout: { mobileMenu: dict.layout.mobileMenu, shell: { language: dict.layout.shell.language } } }} lang={lang} />
    </div>
  );
}
