"use client";

import { useEffect } from "react";

/* Adds `in` to each .bl [data-rv] block as it scrolls into view. Blocks only start hidden once
   `bl-js` is on the wrapper, so the page reads fine without JS; reduced motion shows everything. */
export default function BlogReveal() {
  useEffect(() => {
    const roots = [...document.querySelectorAll<HTMLElement>(".bl")];
    const blocks = [...document.querySelectorAll<HTMLElement>(".bl [data-rv]")];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      blocks.forEach((el) => el.classList.add("in"));
      return;
    }
    roots.forEach((r) => r.classList.add("bl-js"));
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
    return () => io.disconnect();
  }, []);
  return null;
}
