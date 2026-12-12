"use client";
import { useEffect, useState, type RefObject } from "react";

/* Symmetry's whileInView: each [data-sy-rv] element gets data-in once 15% of it is visible. */
export function useReveal(scope: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = scope.current?.closest("section");
    if (!root) return;
    const els = Array.from(root.querySelectorAll<HTMLElement>("[data-sy-rv]"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          (e.target as HTMLElement).setAttribute("data-in", "");
          io.unobserve(e.target);
        }
      },
      { threshold: 0.15 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [scope]);
}

/* True once (or while, with once=false) the element crosses the given visible fraction. */
export function useInView(ref: RefObject<Element | null>, { amount = 0, margin = "0px", once = false } = {}) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) setInView(false);
      },
      { threshold: amount, rootMargin: margin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, amount, margin, once]);
  return inView;
}

export function useReducedMotion() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setReduce(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduce;
}

/* Cubic bezier easing, same solver shape as motion's (bisection on x). */
export function bezier(x1: number, y1: number, x2: number, y2: number) {
  const f = (t: number, a: number, b: number) => (((1 - 3 * b + 3 * a) * t + (3 * b - 6 * a)) * t + 3 * a) * t;
  return (x: number) => {
    if (x <= 0 || x >= 1) return x <= 0 ? 0 : 1;
    let lo = 0;
    let hi = 1;
    let t = 0.5;
    for (let i = 0; i < 14; i++) {
      t = (lo + hi) / 2;
      const v = f(t, x1, x2) - x;
      if (Math.abs(v) < 1e-7) break;
      if (v > 0) hi = t;
      else lo = t;
    }
    return f(t, y1, y2);
  };
}

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
