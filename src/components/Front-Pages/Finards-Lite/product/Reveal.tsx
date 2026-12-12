"use client";

import { useEffect } from "react";

/* Adds `in` to each [data-rv] block inside .fp once it scrolls into view; section CSS animates from there. */
export default function Reveal() {
  useEffect(() => {
    const blocks = [...document.querySelectorAll<HTMLElement>(".fp [data-rv]")];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      blocks.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("in");
          io.unobserve(e.target);
        }),
      { rootMargin: "0px 0px -12% 0px" },
    );
    blocks.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
