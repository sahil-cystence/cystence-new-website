"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import PhoneMenu from "./mobile/PhoneMenu";
import TabletMenu from "./mobile/TabletMenu";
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
      el.toggleAttribute("data-open", open); // keeps NavAutoHide from hiding the nav
    });
  }, [open, hosts]);

  if (!open) return null;
  return (
    <>
      {hosts.map(({ size, el }) =>
        createPortal(size === "Phone" ? <PhoneMenu dict={dict} lang={lang} /> : <TabletMenu dict={dict} lang={lang} />, el, size),
      )}
    </>
  );
}
