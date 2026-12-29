"use client";
import { useEffect } from "react";
import { uiLabels } from "@/config/uiLabels";

/*
 * Drives the "Customer stories" carousel. The Framer markup already contains the
 * CSS for every step variant, so a step change swaps the variant classes (root,
 * progress indicator, arrow buttons) and animates the card row from its old
 * position (FLIP), as the Framer runtime did.
 */
type VariantSet = { root: string[]; rootNames: string[]; ind: string[]; indNames: string[] };

/* The Framer markup had 6 cards on desktop/tablet and 5 on phones. A 7th / 6th card (Raja & Company)
   needs one more step than Framer made, so the last step reuses the previous variant plus
   `cy-cs-last`, which site.css moves one card further (an entry may hold several classes). */

const SETS: VariantSet[] = [
  { // desktop / tablet
    root: ["framer-v-f944rz", "framer-v-ycn66x", "framer-v-zx7mei", "framer-v-1ko0wd6", "framer-v-1ko0wd6 cy-cs-last"],
    rootNames: ["Step 1", "Step 2", "Step 3", "Step 4", "Step 5"],
    ind: ["framer-v-18o7jz5", "framer-v-1t7klmf", "framer-v-md93lm", "framer-v-136jee", "framer-v-136jee"],
    indNames: ["1", "2", "3", "4", "5"],
  },
  { // phone
    root: ["framer-v-tocwq", "framer-v-1qujosg", "framer-v-15fivnl", "framer-v-1flw88k", "framer-v-ylkaan", "framer-v-ylkaan cy-cs-last"],
    rootNames: ["Mobile - Step 1", "Mobile - Step 2", "Mobile - Step 3", "Mobile - Step 4", "Mobile - Step 5", "Mobile - Step 6"],
    ind: ["framer-v-1ulekk8", "framer-v-1y2vojx", "framer-v-1ybudas", "framer-v-1vaytx3", "framer-v-1hvc2rt", "framer-v-1hvc2rt"],
    indNames: ["Mobile 1", "Mobile 2", "Mobile 3", "Mobile 4", "Mobile 5", "Mobile 6"],
  },
];
const LEFT = { off: ["framer-v-nll7np", "Left - Inactive"], on: ["framer-v-19de0in", "Left - Active"] };
const RIGHT = { on: ["framer-v-1pe2pnl", "Right - Active"], off: ["framer-v-1na9ewc", "Right - Inactive"] };
const EASE = "transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)";

function swap(el: Element, from: string[], to: string) {
  from.forEach((c) => el.classList.remove(...c.split(" ")));
  el.classList.add(...to.split(" "));
}

function wire(root: HTMLElement) {
  const set = SETS.find((s) => s.root.some((c) => root.classList.contains(c)));
  if (!set) return () => {};
  let step = Math.max(0, set.root.findIndex((c) => root.classList.contains(c)));
  const ind = root.querySelector<HTMLElement>(".framer-yclxT");
  const [left, right] = Array.from(root.querySelectorAll<HTMLElement>(".framer-uP6Bz"));
  const cards = () => Array.from(root.querySelectorAll<HTMLElement>("a.framer-1oziz0a"));

  // the markup carries fixed inline opacities, so light the current dot (one dot per step) and
  // fade the arrow that has nowhere to go from here
  const dots = ind ? (Array.from(ind.children) as HTMLElement[]) : [];
  const paint = () => {
    dots.forEach((d, i) => {
      d.style.display = i < set.root.length ? "" : "none";
      d.style.width = i === step ? "20px" : "10px";
      d.style.height = "4px";
      d.style.opacity = i === step ? "1" : "0.5";
    });
    [[left, step > 0], [right, step < set.root.length - 1]].forEach(([b, on]) => {
      if (!(b instanceof HTMLElement)) return;
      b.style.opacity = on ? "1" : "0.4";
      b.setAttribute("aria-disabled", on ? "false" : "true");
    });
  };

  const go = (next: number) => {
    next = Math.max(0, Math.min(set.root.length - 1, next));
    if (next === step) return;
    const before = cards().map((c) => c.getBoundingClientRect().left);
    swap(root, set.root, set.root[next]);
    root.dataset.framerName = set.rootNames[next];
    if (ind) { swap(ind, set.ind, set.ind[next]); ind.dataset.framerName = set.indNames[next]; }
    if (left) { const v = next === 0 ? LEFT.off : LEFT.on; swap(left, [LEFT.off[0], LEFT.on[0]], v[0]); left.dataset.framerName = v[1]; }
    if (right) { const v = next === set.root.length - 1 ? RIGHT.off : RIGHT.on; swap(right, [RIGHT.off[0], RIGHT.on[0]], v[0]); right.dataset.framerName = v[1]; }
    step = next;
    paint();
    // FLIP: start each card where it was, then let it glide to its new slot
    cards().forEach((c, i) => {
      const dx = (before[i] ?? 0) - c.getBoundingClientRect().left;
      if (!dx) return;
      c.style.transition = "none";
      c.style.transform = `translateX(${dx}px)`;
      void c.offsetWidth;
      c.style.transition = EASE;
      c.style.transform = "translateX(0px)";
    });
  };

  const onLeft = (e: Event) => { e.preventDefault(); go(step - 1); };
  const onRight = (e: Event) => { e.preventDefault(); go(step + 1); };
  const onKey = (e: KeyboardEvent) => { if (e.key === "Enter" || e.key === " ") (e.currentTarget === left ? onLeft : onRight)(e); };
  left?.addEventListener("click", onLeft);
  right?.addEventListener("click", onRight);
  const labels = uiLabels(document.documentElement.lang);
  [left, right].forEach((b) => {
    if (!b) return;
    b.style.cursor = "pointer";
    b.setAttribute("role", "button");
    b.setAttribute("aria-label", b === left ? labels.prev : labels.next);
    b.addEventListener("keydown", onKey);
  });
  paint();
  return () => {
    left?.removeEventListener("click", onLeft);
    right?.removeEventListener("click", onRight);
    [left, right].forEach((b) => b?.removeEventListener("keydown", onKey));
  };
}

export default function CarouselController() {
  useEffect(() => {
    const roots = Array.from(document.querySelectorAll<HTMLElement>(".framer-1g4jc8l .framer-0jzu6"));
    const offs = roots.map(wire);
    return () => offs.forEach((f) => f());
  }, []);
  return null;
}
