"use client";

import { useEffect } from "react";

/*
 * Motion for the task-list block (Tasks.tsx). CSS holds every keyframe; this only
 * flips state attributes, like the reference:
 * - heading line rises when half of it is visible            -> section[data-head]
 * - each card plays its entrance at 20% visibility            -> li[data-on]
 * - floats run once the entrance is done and while on screen  -> li[data-live]
 * - planes drift with scroll (+1 entering, -1 leaving)        -> --tl-f
 * - --vw feeds the art zoom below 1200px.
 */
export default function TasksMotion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>("[data-sy-tasks]");
    if (!root) return;
    const heading = root.querySelector<HTMLElement>(".sy-tasks-heading");
    const cards = [...root.querySelectorAll<HTMLElement>(".sy-tasks-card")];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const setVw = () => root.style.setProperty("--vw", String(window.innerWidth));
    setVw();

    if (reduce) {
      root.setAttribute("data-still", "");
      root.setAttribute("data-head", "");
      cards.forEach((c) => c.setAttribute("data-on", ""));
      window.addEventListener("resize", setVw);
      return () => window.removeEventListener("resize", setVw);
    }

    const timers: number[] = [];
    const ready = new WeakSet<Element>();
    const visible = new WeakSet<Element>();

    const ioHead = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          root.setAttribute("data-head", "");
          ioHead.disconnect();
        }),
      { threshold: 0.5 },
    );
    if (heading) ioHead.observe(heading);

    const ioOn = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          const li = e.target as HTMLElement;
          li.setAttribute("data-on", "");
          ioOn.unobserve(li);
          const base = parseFloat(getComputedStyle(li).getPropertyValue("--tl-base")) || 0;
          timers.push(
            window.setTimeout(() => {
              ready.add(li);
              if (visible.has(li)) li.setAttribute("data-live", "");
            }, base + 1800),
          );
        }),
      { threshold: 0.2 },
    );
    const ioLive = new IntersectionObserver((es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          visible.add(e.target);
          if (ready.has(e.target)) e.target.setAttribute("data-live", "");
        } else {
          visible.delete(e.target);
          e.target.removeAttribute("data-live");
        }
      }),
    );
    cards.forEach((c) => {
      ioOn.observe(c);
      ioLive.observe(c);
    });

    let raf = 0;
    const update = () => {
      raf = 0;
      const r = root.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      root.style.setProperty("--tl-f", (1 - 2 * p).toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const onResize = () => {
      setVw();
      onScroll();
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      ioHead.disconnect();
      ioOn.disconnect();
      ioLive.disconnect();
      timers.forEach(clearTimeout);
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);
  return null;
}
