"use client";
import { useState, type KeyboardEvent, type MouseEvent } from "react";
import type { MobileMenuDict } from "../MobileNav";
import AccordionPhoneClosed from "./AccordionPhoneClosed";
import AccordionPhoneProducts from "./AccordionPhoneProducts";
import AccordionPhoneSolutions from "./AccordionPhoneSolutions";
import AccordionTabletClosed from "./AccordionTabletClosed";
import AccordionTabletProducts from "./AccordionTabletProducts";
import AccordionTabletSolutions from "./AccordionTabletSolutions";

/*
 * Products / Solutions accordion inside the phone and tablet menu (Enterprise, Products and Contact are plain links).
 * Each Framer variant (Closed, Product open, ...) is its own generated markup;
 * tapping a section header opens it, tapping it again closes it.
 */
const STATES = {
  Phone: [AccordionPhoneClosed, AccordionPhoneProducts, AccordionPhoneSolutions],
  Tablet: [AccordionTabletClosed, AccordionTabletProducts, AccordionTabletSolutions],
};
const HEADERS: Record<string, number> = { "Product header": 1, "Solutions header": 2 };

type Props = { dict: MobileMenuDict; lang: string; size: "Phone" | "Tablet" };

export default function NavAccordion({ dict, lang, size }: Props) {
  const [open, setOpen] = useState(0);
  const section = (e: MouseEvent | KeyboardEvent) => {
    let el = e.target as HTMLElement | null;
    while (el && el !== e.currentTarget) {
      const i = HEADERS[el.dataset?.framerName ?? ""];
      if (i) return i;
      el = el.parentElement;
    }
    return 0;
  };
  const toggle = (i: number) => i && setOpen((o) => (o === i ? 0 : i));
  const State = STATES[size][open];
  return (
    <div
      style={{ display: "contents" }}
      onClick={(e) => toggle(section(e))}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { const i = section(e); if (i) { e.preventDefault(); toggle(i); } } }}
    >
      <State dict={dict} lang={lang} />
    </div>
  );
}
