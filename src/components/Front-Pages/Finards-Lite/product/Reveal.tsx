"use client";

import { useEffect } from "react";

/* Adds `in` to each [data-rv] block inside .fp once it scrolls into view (section CSS animates from there),
   and zooms the sections between 1200 and 1440px. */
export default function Reveal() {
  /* Between 1200 and 1440px the sections keep their 1440 layout and zoom down to fit
     (Symmetry does the same on its whole page); below 1200 the fluid layouts take over. */
  useEffect(() => {
    const fp = document.querySelector<HTMLElement>(".fp");
    if (!fp) return;
    const fit = () => {
      const w = window.innerWidth;
      fp.style.zoom = w >= 1200 && w < 1440 ? String(w / 1440) : "";
    };
    fit();
    window.addEventListener("resize", fit);
    return () => {
      window.removeEventListener("resize", fit);
      fp.style.zoom = "";
    };
  }, []);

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
