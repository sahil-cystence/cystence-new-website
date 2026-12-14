"use client";

import { useEffect } from "react";

/* Fades [data-nv-rv] blocks up as they enter (only once `nv-js` is set, so no-JS stays visible).
   Reduced motion: everything shows at once. */
export default function NvReveal() {
  useEffect(() => {
    const blocks = [...document.querySelectorAll<HTMLElement>(".nv [data-nv-rv]")];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      blocks.forEach((el) => el.classList.add("in"));
      return;
    }
    document.querySelectorAll(".nv").forEach((r) => r.classList.add("nv-js"));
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
