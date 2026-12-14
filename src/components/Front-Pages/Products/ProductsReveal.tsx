"use client";

import { useEffect } from "react";

/* Adds `in` to each .pp [data-rv] block once it scrolls into view. Blocks only start hidden once
   `pp-js` is on the wrappers, so the page stays readable without JS; reduced motion shows all at once. */
export default function ProductsReveal() {
  useEffect(() => {
    const roots = [...document.querySelectorAll<HTMLElement>(".pp")];
    const blocks = [...document.querySelectorAll<HTMLElement>(".pp [data-rv]")];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      blocks.forEach((el) => el.classList.add("in"));
      return;
    }
    roots.forEach((r) => r.classList.add("pp-js"));
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("in");
          io.unobserve(e.target);
        }),
      { rootMargin: "0px 0px -10% 0px" },
    );
    blocks.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
