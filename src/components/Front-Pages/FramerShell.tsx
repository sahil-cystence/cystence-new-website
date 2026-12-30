import { Suspense, type ReactNode } from "react";
import type { Dictionary } from "@/utils/getDictionary";
import CtaSection from "./Footer/CtaSection";
import Footer from "./Footer/Footer";
import Navbar from "./Header/Navbar";
import MobileNav from "./Header/MobileNav";
import SvgTemplates from "./SvgTemplates";
import { i18n, type Locale } from "@/config/i18n";

type Props = { dict: Dictionary; lang: string; hero?: ReactNode; children?: ReactNode; cta?: boolean; footer?: boolean };

/**
 * The Framer page frame shared by every front page: optional page hero, the page
 * sections, CTA + footer and the fixed nav, in the same order and wrappers as the
 * original page so its stylesheet applies unchanged. `cta={false}` drops the shared CTA for
 * pages that end with their own; `footer={false}` drops the CTA and the footer (used by the 404, which
 * Next.js sends inside every page's payload). Direction follows the locale:
 * Arabic and Urdu mirror the whole layout (flex/grid flip; rtl.css handles the rest).
 *
 * The hero, the page sections and the CTA + footer each sit in their own <Suspense>. Nothing in them waits for
 * data, so the server HTML is the same; the boundaries only let React wire up the nav (and the phone menu button in
 * MobileNav) first and the heavy page body afterwards. Without them the menu button did nothing until the whole page
 * had hydrated, which on a phone running the dev server took 30 seconds or more.
 */
export default function FramerShell({ dict, lang, hero, children, cta = true, footer = true }: Props) {
  const t = dict.layout.shell;
  return (
    <div id="main" dir={i18n.langDirection[lang as Locale] ?? "ltr"}>
      <div data-framer-root="" className="framer-hcdIf framer-JYFGF framer-c11ZN framer-Fb1NI framer-DXqga framer-y2NgP framer-kHYfD framer-tdIz9 framer-1wqgfjb" style={{ minHeight: "100vh", width: "auto" }}>
        <Suspense>{hero}</Suspense>
        <div className="framer-b5o0kd" data-framer-name="Agent hint (visually hidden)">
          <div className="framer-12bbnex" data-framer-component-type="RichTextContainer" data-framer-name="Agent hint text" style={{ transform: "none" }}>
            <p className="framer-text" dir="auto" style={{ "--framer-font-size": "1px", "--framer-text-color": "rgba(0, 0, 0, 0)" } as React.CSSProperties}>
              <span className="framer-text" style={{ "--framer-font-size": "1px", "--framer-text-color": "rgba(0, 0, 0, 0)" } as React.CSSProperties}>{t.agentHint}</span>
            </p>
          </div>
        </div>
        <Suspense>{children}</Suspense>
        {footer ? (
          <Suspense>
            <div className="framer-1aazzgu" data-framer-name="CTA + Footer">
              {cta ? <CtaSection dict={dict} lang={lang} /> : null}
              <Footer dict={dict} lang={lang} />
            </div>
          </Suspense>
        ) : null}
        <Navbar dict={dict} lang={lang} />
      </div>
      <div id="overlay" />
      <SvgTemplates />
      <MobileNav dict={{ layout: { mobileMenu: dict.layout.mobileMenu, shell: { language: dict.layout.shell.language } } }} lang={lang} />
    </div>
  );
}
