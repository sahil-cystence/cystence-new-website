"use client";

import { useEffect } from "react";

/* Adds `in` to each .ab [data-rv] block once it scrolls into view. Blocks only start hidden once
   `ab-js` is on the wrapper, so the page reads fine without JS; reduced motion shows all at once. */
export default function AboutReveal() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".ab");
    if (!root) return;
    const blocks = [...root.querySelectorAll<HTMLElement>("[data-rv]")];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      blocks.forEach((el) => el.classList.add("in"));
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
    return () => io.disconnect();
  }, []);
  return null;
}
