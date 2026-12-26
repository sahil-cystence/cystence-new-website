"use client";

import { useEffect } from "react";

/* Scroll motion for the About page (AboutOrbit.tsx). The pinned hero has its own (HeroWaves.tsx). Sets --g on each
   [data-strand] and --o on each .ao-w word, and adds `in` to [data-rv] blocks. Without JS, or with reduced motion,
   everything is simply visible: the hidden states only apply under `.ao-js`. */
const clamp = (n: number) => Math.min(1, Math.max(0, n));

export default function AboutOrbitMotion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".ao");
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    root.classList.add("ao-js");
    const strands = [...root.querySelectorAll<SVGElement>("[data-strand]")];
    const says = [...root.querySelectorAll<HTMLElement>("[data-say]")].map((el) => ({ el, words: [...el.querySelectorAll<HTMLElement>(".ao-w")] }));
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    root.querySelectorAll("[data-rv]").forEach((el) => io.observe(el));

    let raf = 0;
    const tick = () => {
      raf = 0;
      const vh = window.innerHeight;
      strands.forEach((el) => el.style.setProperty("--g", clamp((vh * 0.92 - el.getBoundingClientRect().top) / (vh * 0.42)).toFixed(3)));
      says.forEach(({ el, words }) => {
        const p = clamp((vh * 0.82 - el.getBoundingClientRect().top) / (vh * 0.42)) * (words.length + 3);
        words.forEach((w, i) => w.style.setProperty("--o", clamp((p - i) / 3).toFixed(2)));
      });
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(tick); };
    tick();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { io.disconnect(); cancelAnimationFrame(raf); window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, []);
  return null;
}
