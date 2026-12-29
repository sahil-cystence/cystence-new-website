"use client";

import { useEffect } from "react";

/* Scroll motion for the About page (AboutOrbit.tsx). The pinned hero has its own (HeroWaves.tsx). Sets --o on each
   .ao-flip word (flips in), and adds `in` to [data-rv] blocks and to the service cards. Without JS, or with reduced motion,
   everything is simply visible: the hidden states only apply under `.ao-js`. */
const clamp = (n: number) => Math.min(1, Math.max(0, n));

export default function AboutOrbitMotion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".ao");
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    root.classList.add("ao-js");
    const stories = [...root.querySelectorAll<HTMLElement>("[data-story]")].map((el) => ({ el, words: [...el.querySelectorAll<HTMLElement>(".ao-flip")] }));
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    root.querySelectorAll("[data-rv]").forEach((el) => io.observe(el));
    // the service cards wait until a good part of each is on screen, so their lines are seen drawing in
    const cards = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); cards.unobserve(e.target); } }), { threshold: 0.35 });
    root.querySelectorAll(".ao-card").forEach((el) => cards.observe(el));

    let raf = 0;
    const tick = () => {
      raf = 0;
      const vh = window.innerHeight;
      // each line flips in as it reaches the lower part of the screen
      stories.forEach(({ el, words }) => {
        const r = el.getBoundingClientRect();
        const p = clamp((vh * 0.74 - r.top) / (r.height * 0.85)) * (words.length + 6);
        words.forEach((w, i) => w.style.setProperty("--o", clamp((p - i) / 6).toFixed(3)));
      });
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(tick); };
    tick();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { io.disconnect(); cards.disconnect(); cancelAnimationFrame(raf); window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, []);
  return null;
}
