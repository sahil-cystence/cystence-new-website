"use client";

import { useEffect } from "react";

/* About page motion (AboutStory.tsx):
   - adds `in` to each .ab [data-rv] block once it scrolls into view;
   - lights the mission words one by one as the [data-mission] section scrolls past;
   - fills the four-era bar ([data-steps], via --s) as it scrolls past.
   Blocks only start hidden once `ab-js` is on the wrapper, so the page reads fine without JS.
   Reduced motion: everything is shown at once and nothing is scroll-linked. */
export default function AboutReveal() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".ab");
    if (!root) return;
    const blocks = [...root.querySelectorAll<HTMLElement>("[data-rv]")];
    const words = [...root.querySelectorAll<HTMLElement>(".ab-w")];
    const steps = root.querySelector<HTMLElement>("[data-steps]");
    const mission = root.querySelector<HTMLElement>("[data-mission]");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      blocks.forEach((el) => el.classList.add("in"));
      words.forEach((w) => w.style.setProperty("--o", "1"));
      steps?.style.setProperty("--s", "1");
      return;
    }
    root.classList.add("ab-js");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("in");
          io.unobserve(e.target);
        }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    blocks.forEach((el) => io.observe(el));

    // 0 when the element's top reaches `from` (fraction of vh), 1 once it has travelled to `to`
    const progress = (el: HTMLElement, from: number, to: number) => {
      const r = el.getBoundingClientRect(), vh = window.innerHeight;
      return Math.min(1, Math.max(0, (vh * from - r.top) / (vh * (from - to) + r.height * 0.6)));
    };
    let raf = 0;
    const tick = () => {
      raf = 0;
      if (mission) {
        const p = progress(mission, 0.85, 0.35) * words.length;
        words.forEach((w, i) => w.style.setProperty("--o", String(Math.min(1, Math.max(0, p - i)))));
      }
      if (steps) steps.style.setProperty("--s", progress(steps, 0.8, 0.45).toFixed(3));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick); };
    tick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return null;
}
