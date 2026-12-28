"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import PhoneMenu from "./mobile/PhoneMenu";
import TabletMenu from "./mobile/TabletMenu";
import { uiLabels } from "@/config/uiLabels";
import type { Dictionary } from "@/utils/getDictionary";

export type MobileMenuDict = { layout: { mobileMenu: Dictionary["layout"]["mobileMenu"]; shell: { language: string } } };

/*
 * Hamburger menu of the phone and tablet nav. Opening swaps the nav to its Framer
 * "menu open" variant and mounts the menu panel inside it, as the Framer runtime did.
 */
const VARIANTS = {
  Phone: { closed: ["framer-v-vybw7x", "Mobile"], open: ["framer-v-sd3rbj", "Mobile - menu open"] },
  Tablet: { closed: ["framer-v-w38sys", "Tablet"], open: ["framer-v-ojn0pp", "Tablet - open"] },
} as const;
type Size = keyof typeof VARIANTS;
type Host = { size: Size; el: HTMLElement };

export default function MobileNav({ dict, lang }: { dict: MobileMenuDict; lang: string }) {
  const [hosts, setHosts] = useState<Host[]>([]);
  const [open, setOpen] = useState(false);
  // close the menu when the route changes (e.g. switching language from inside it); otherwise it stays
  // open on the new page and keeps the floating dark-mode toggle hidden
  const pathname = usePathname();
  const [shownPath, setShownPath] = useState(pathname);
  if (pathname !== shownPath) { setShownPath(pathname); setOpen(false); }

  useEffect(() => {
    const found: Host[] = [];
    (Object.keys(VARIANTS) as Size[]).forEach((size) => {
      const el = document.querySelector<HTMLElement>(`.framer-yixjca .framer-m2sj7.${VARIANTS[size].closed[0]}`);
      if (el) found.push({ size, el });
    });
    const icons = found.map((h) => h.el.querySelector<HTMLElement>(".framer-42p6a")).filter(Boolean) as HTMLElement[];
    const onClick = () => setOpen((o) => !o);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setOpen((o) => !o); } };
    icons.forEach((i) => { i.addEventListener("click", onClick); i.addEventListener("keydown", onKey); i.style.cursor = "pointer"; });
    // the nav is server-rendered markup, so its hosts can only be found after mount
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setHosts(found);
    return () => icons.forEach((i) => { i.removeEventListener("click", onClick); i.removeEventListener("keydown", onKey); });
  }, []);

  useEffect(() => {
    hosts.forEach(({ size, el }) => {
      const v = VARIANTS[size];
      const [from, to] = open ? [v.closed, v.open] : [v.open, v.closed];
      el.classList.remove(from[0]);
      el.classList.add(to[0]);
      el.dataset.framerName = to[1];
      el.style.borderRadius = open ? "8px 8px 16px 16px" : "8px";
      el.toggleAttribute("data-open", open);
      // the bar blurs what is behind it; backdrop-filter would make it the frame for the fixed drawer,
      // so drop it while open (set inline: the !important CSS version of this rule was lost in the CSS build)
      // Safari keeps the -webkit- property separately, so both must change or the drawer is cut to the bar on iPhone
      const blur = open ? "none" : "blur(10px)";
      el.style.setProperty("backdrop-filter", blur);
      el.style.setProperty("-webkit-backdrop-filter", blur);
    });
  }, [open, hosts]);

  // drawer: lock page scroll while open, close on Escape
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => { root.style.overflow = prev; window.removeEventListener("keydown", onKey); };
  }, [open]);

  if (!open) return null;
  const close = () => setOpen(false);
  return (
    <>
      {hosts.map(({ size, el }) =>
        createPortal(
          /* the menu panel is shown as a drawer that slides in from the side (see .cy-drawer in site.css) */
          <>
            <div className="cy-drawer-bg" onClick={close} aria-hidden="true" />
            <div className="cy-drawer" role="dialog" aria-modal="true">
              <button type="button" className="cy-drawer-x" onClick={close} aria-label={uiLabels(lang).closeMenu}>
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
              </button>
              {size === "Phone" ? <PhoneMenu dict={dict} lang={lang} /> : <TabletMenu dict={dict} lang={lang} />}
            </div>
          </>,
          el,
          size,
        ),
      )}
    </>
  );
}
