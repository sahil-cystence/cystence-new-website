"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

export function usePrefersReducedMotion() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const set = () => setReduce(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);
  return reduce;
}

/* True while the element is on screen (animations only advance then). */
export function useInView<T extends Element>(ref: RefObject<T | null>, margin = "0px") {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, margin]);
  return inView;
}

/*
 * Step clock for a looping storyboard. `times` are the start times (ms) of steps 1..n, `loop` is
 * the cycle length; step 0 is the empty frame each cycle starts from. The clock only advances while
 * `active` and keeps its position across pauses. With reduced motion it returns `still` (a
 * representative frame) and never ticks.
 */
export function useTimeline(times: number[], loop: number, active: boolean, reduce: boolean, still: number, resetKey: string = "", onWrap?: () => void) {
  const [step, setStep] = useState(0);
  const elapsed = useRef(0);
  const wrap = useRef(onWrap);
  useEffect(() => {
    wrap.current = onWrap;
  }, [onWrap]);
  useEffect(() => {
    elapsed.current = 0;
  }, [resetKey]);
  useEffect(() => {
    if (reduce || !active) return;
    let last = performance.now();
    const id = window.setInterval(() => {
      const now = performance.now();
      const next = elapsed.current + Math.min(now - last, 250);
      if (next >= loop) wrap.current?.();
      elapsed.current = next % loop;
      last = now;
      const e = elapsed.current;
      let k = 0;
      while (k < times.length && times[k] <= e) k++;
      setStep(k);
    }, 50);
    return () => clearInterval(id);
  }, [active, reduce, loop, times, resetKey]);
  return reduce ? still : step;
}

/* Scale a fixed-size design stage to its container's width. */
export function useFitScale<T extends HTMLElement>(ref: RefObject<T | null>, designW: number, max = 1) {
  const [s, setS] = useState(1);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setS(Math.min(max, e.contentRect.width / designW)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref, designW, max]);
  return s;
}
