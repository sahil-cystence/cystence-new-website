"use client";
import { useEffect } from "react";

/**
 * Hides the fixed nav while scrolling down and brings it back on scroll up
 * (Framer "hide on scroll" override: 24px threshold, 140ms delay, 200ms ease).
 * Stays visible while a nav menu is open.
 */
export default function NavAutoHide() {
  useEffect(() => {
    const nav = document.querySelector<HTMLElement>(".framer-yixjca");
    if (!nav) return;
    const THRESHOLD = 24, DELAY = 140, HIDDEN_Y = 100, STEP = Math.max(2, Math.round(THRESHOLD * 0.12));
    nav.style.transition = "transform 200ms cubic-bezier(.44,0,.56,1), opacity 200ms cubic-bezier(.44,0,.56,1)";
    let last = window.scrollY, travel = 0, dir: "up" | "down" | null = null, hidden = false, timer = 0, raf = 0;
    const set = (h: boolean) => {
      if (hidden === h) return;
      hidden = h;
      nav.style.transform = h ? `translateY(-${HIDDEN_Y}px)` : "none";
      nav.style.opacity = h ? "0" : "1";
    };
    const menuOpen = () => !!document.querySelector(".framer-yixjca [data-open]");
    const tick = () => {
      raf = 0;
      const y = window.scrollY, d = y - last;
      last = y;
      if (menuOpen() || y <= THRESHOLD) { clearTimeout(timer); timer = 0; travel = 0; dir = null; set(false); return; }
      if (Math.abs(d) < STEP) return;
      const nd = d > 0 ? "down" : "up";
      if (dir !== nd) { travel = 0; dir = nd; if (nd === "up") { clearTimeout(timer); timer = 0; set(false); } }
      travel += Math.abs(d);
      if (nd === "down") {
        if (hidden || travel < THRESHOLD || timer) return;
        timer = window.setTimeout(() => { timer = 0; if (!menuOpen() && window.scrollY > THRESHOLD) set(true); }, DELAY);
      } else if (travel >= STEP) set(false);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick); };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); clearTimeout(timer); };
  }, []);
  return null;
}
