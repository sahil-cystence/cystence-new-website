"use client";
/*
 * Nav mega menu: hovering a trigger opens one shared popover under the nav that
 * morphs (width, height, left) between the three panels, sliding the panels
 * sideways. Port of the Framer "Nav dropdown" code component, same timings.
 */
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";

const noop = () => () => {};
const REDUCE_Q = "(prefers-reduced-motion: reduce)";
const onReduceChange = (cb: () => void) => {
  const m = window.matchMedia(REDUCE_Q);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const HL_EASE = "cubic-bezier(0.25, 0.1, 0.25, 1)";
const OPTS = {
  gap: 16, openDelay: 80, closeDelay: 180, duration: 0.24, slide: 32, offsetY: 8, radius: 16,
  fill: "#FFFFFF", borderColor: "rgb(224, 224, 224)", shadow: "0px 5px 20px 0px rgba(0, 0, 0, 0.1)",
  zIndex: 20, viewportPadding: 20, boundsLayer: "Nav wrapper",
};
const HIGHLIGHT: React.CSSProperties = {
  position: "absolute", top: 0, left: 0, width: 0, height: 0, opacity: 0, borderRadius: 10,
  background: "rgba(0, 76, 118, 0.04)", mixBlendMode: "multiply", pointerEvents: "none", zIndex: 2,
  willChange: "transform, width, height, opacity",
};

type Bounds = { left: number; right: number } | null;

function findBounds(el: HTMLElement, layer: string): Bounds {
  let box = el.closest<HTMLElement>(`[data-framer-name="${layer}"]`);
  if (!box) {
    const w = el.getBoundingClientRect().width;
    let p = el.parentElement;
    while (p && p !== document.body) {
      if (p.getBoundingClientRect().width >= Math.max(600, w * 2)) { box = p; break; }
      p = p.parentElement;
    }
  }
  if (!box) return null;
  let l = Infinity, r = -Infinity;
  Array.from(box.children).forEach((c) => {
    const b = c.getBoundingClientRect();
    if (b.width <= 0 || b.height <= 0 || getComputedStyle(c).visibility === "hidden") return;
    l = Math.min(l, b.left); r = Math.max(r, b.right);
  });
  if (!isFinite(l) || r <= l) {
    const b = box.getBoundingClientRect(), cs = getComputedStyle(box);
    l = b.left + parseFloat(cs.paddingLeft || "0"); r = b.right - parseFloat(cs.paddingRight || "0");
  }
  return { left: l, right: r };
}

type Props = { triggers: ReactNode[]; panels: ReactNode[]; labels: string[] };

export default function MegaMenu({ triggers, panels, labels }: Props) {
  const uid = useId().replace(/:/g, "");
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  const [active, setActive] = useState<number | null>(null);
  const [shown, setShown] = useState<number | null>(null);
  const [open, setOpen] = useState(false);
  const [fresh, setFresh] = useState(true);
  const [killed, setKilled] = useState(false);
  const [sizes, setSizes] = useState<{ w: number; h: number }[]>([]);
  const [anchor, setAnchor] = useState({ top: 0, cx: 0 });
  const reduce = useSyncExternalStore(onReduceChange, () => window.matchMedia(REDUCE_Q).matches, () => false);
  const [vw, setVw] = useState(1440);
  const [bounds, setBounds] = useState<Bounds>(null);

  const rootRef = useRef<HTMLDivElement>(null);
  const popRef = useRef<HTMLDivElement>(null);
  const trigRefs = useRef<(HTMLDivElement | null)[]>([]);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const openT = useRef<ReturnType<typeof setTimeout>>(undefined);
  const closeT = useRef<ReturnType<typeof setTimeout>>(undefined);
  const hideT = useRef<ReturnType<typeof setTimeout>>(undefined);
  const scrollAt = useRef(0);
  const isOpen = useRef(false);
  const hl = useRef<HTMLDivElement>(null);
  const hlOn = useRef(false);

  useLayoutEffect(() => {
    if (!mounted) return;
    const measure = () => setSizes(panelRefs.current.map((e) => (e ? { w: e.offsetWidth, h: e.offsetHeight } : { w: 0, h: 0 })));
    measure();
    const ro = new ResizeObserver(measure);
    panelRefs.current.forEach((e) => e && ro.observe(e));
    return () => ro.disconnect();
  }, [mounted, panels.length]);

  const place = useCallback(() => {
    const el = rootRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    let bottom = r.bottom;
    trigRefs.current.forEach((t) => t && (bottom = Math.max(bottom, t.getBoundingClientRect().bottom)));
    setAnchor({ top: bottom, cx: r.left + r.width / 2 });
    setVw(document.documentElement.clientWidth);
    setBounds(findBounds(el, OPTS.boundsLayer));
  }, []);

  const clearAll = () => { clearTimeout(openT.current); clearTimeout(closeT.current); clearTimeout(hideT.current); };

  const show = useCallback((i: number) => {
    clearAll(); place();
    if (!isOpen.current) {
      setFresh(true);
      requestAnimationFrame(() => requestAnimationFrame(() => setFresh(false)));
      scrollAt.current = window.scrollY;
    }
    isOpen.current = true;
    setKilled(false);
    const p = popRef.current;
    if (p) { p.style.removeProperty("transition"); p.style.removeProperty("opacity"); p.style.removeProperty("visibility"); }
    setActive(i); setShown(i); setOpen(true);
  }, [place]);

  const hide = useCallback(() => {
    clearAll(); isOpen.current = false; setOpen(false); setActive(null);
    hideT.current = setTimeout(() => setShown(null), 220);
  }, []);

  const killNow = useCallback(() => {
    clearAll();
    const p = popRef.current;
    if (p) { p.style.transition = "none"; p.style.opacity = "0"; p.style.visibility = "hidden"; }
    isOpen.current = false; setKilled(true); setOpen(false); setActive(null); setShown(null);
  }, []);

  const leave = () => { clearTimeout(openT.current); clearTimeout(closeT.current); closeT.current = setTimeout(hide, OPTS.closeDelay); };
  const enter = (i: number) => {
    clearTimeout(closeT.current);
    if (open) show(i);
    else { clearTimeout(openT.current); openT.current = setTimeout(() => show(i), OPTS.openDelay); }
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { const a = active; hide(); if (a !== null) trigRefs.current[a]?.focus(); } };
    const onScroll = () => (Math.abs(window.scrollY - scrollAt.current) > 48 ? hide() : place());
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", place);
    return () => { document.removeEventListener("keydown", onKey); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", place); };
  }, [open, active, hide, place]);

  useEffect(() => {
    panelRefs.current.forEach((e, i) => { if (e) { if (open && i === active) e.removeAttribute("inert"); else e.setAttribute("inert", ""); } });
  }, [open, active, mounted]);

  useEffect(() => { hlOn.current = false; }, [shown]);

  const focusables = (i: number) => Array.from(panelRefs.current[i]?.querySelectorAll<HTMLElement>("a[href], button, [tabindex]:not([tabindex='-1'])") || []);
  const onTrigKey = (e: React.KeyboardEvent, i: number) => {
    const k = e.key;
    if (k === "Enter" || k === " " || k === "ArrowDown") {
      e.preventDefault();
      if (open && active === i && k !== "ArrowDown") { hide(); return; }
      show(i);
      requestAnimationFrame(() => requestAnimationFrame(() => focusables(i)[0]?.focus()));
    } else if (k === "ArrowRight" || k === "ArrowLeft") {
      e.preventDefault();
      const n = (i + (k === "ArrowRight" ? 1 : -1) + triggers.length) % triggers.length;
      trigRefs.current[n]?.focus();
      if (open) show(n);
    } else if (k === "Tab" && !e.shiftKey && open && active === i) {
      const f = focusables(i);
      if (f.length) { e.preventDefault(); f[0].focus(); }
    }
  };
  const onBlur = (e: React.FocusEvent) => {
    const to = e.relatedTarget as Node | null;
    if (to && !rootRef.current?.contains(to) && !popRef.current?.contains(to)) hide();
  };

  const hlOff = () => { const h = hl.current; hlOn.current = false; if (h) { h.style.transition = "opacity 0.15s ease"; h.style.opacity = "0"; } };
  const hlMove = (panel: HTMLElement, target: EventTarget | null) => {
    const h = hl.current, t = target as HTMLElement | null;
    if (!h || !t || !t.closest) return;
    let item: HTMLElement | null = t;
    while (item && item !== panel && item.parentElement?.getAttribute("data-framer-name") !== "Menu") item = item.parentElement;
    if (!item || item === panel || !(item.matches("a[href]") || item.querySelector("a[href]"))) {
      if (!t.closest('[data-framer-name="Menu"]')) hlOff();
      return;
    }
    const pr = panel.getBoundingClientRect(), ir = item.getBoundingClientRect();
    const s = panel.offsetWidth ? pr.width / panel.offsetWidth : 1;
    const glide = hlOn.current && !reduce;
    h.style.transition = glide ? `transform 0.2s ${HL_EASE}, width 0.2s ${HL_EASE}, height 0.2s ${HL_EASE}, opacity 0.15s ease` : "opacity 0.15s ease";
    h.style.transform = `translate3d(${(ir.left - pr.left) / s}px, ${(ir.top - pr.top) / s}px, 0)`;
    h.style.width = `${ir.width / s}px`;
    h.style.height = `${ir.height / s}px`;
    h.style.opacity = "1";
    hlOn.current = true;
  };

  // geometry
  const cur = shown === null ? undefined : sizes[shown];
  const pad = OPTS.viewportPadding;
  const bl = bounds ? bounds.left : pad, br = bounds ? bounds.right : vw - pad;
  const maxW = Math.max(0, br - bl - 2);
  const w = Math.min(cur?.w || 0, maxW), h = cur?.h || 0, outer = w + 2;
  let left = anchor.cx - outer / 2;
  left = Math.max(pad, Math.min(left, vw - outer - pad));
  left = Math.max(bl, Math.min(left, br - outer));
  const dur = reduce ? 0 : OPTS.duration;
  const fade = `opacity ${reduce ? 0.1 : 0.18}s ease, transform ${reduce ? 0 : 0.18}s ease`;
  const trans = fresh || reduce ? fade : `height ${dur}s ${EASE}, width ${dur}s ${EASE}, left ${dur}s ${EASE}, ${fade}`;

  const pop = mounted
    ? createPortal(
        <div data-nav-dropdown="" style={{ position: "fixed", top: anchor.top, left: 0, width: 0, height: 0, zIndex: OPTS.zIndex }}>
          <div
            ref={popRef}
            style={{
              position: "absolute", top: OPTS.offsetY, left, width: w, height: h,
              transform: `scale(${open || reduce ? 1 : 0.97})`, transformOrigin: "50% 0%", opacity: open ? 1 : 0,
              transition: killed ? "none" : trans, visibility: killed && !open ? "hidden" : undefined,
              background: OPTS.fill, border: `1px solid ${OPTS.borderColor}`, borderRadius: OPTS.radius, boxShadow: OPTS.shadow,
              overflow: "hidden", boxSizing: "content-box", pointerEvents: open ? "auto" : "none",
            }}
            onPointerEnter={() => clearTimeout(closeT.current)}
            onPointerLeave={leave}
            onBlur={onBlur}
          >
            <div aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, top: -OPTS.offsetY - 2, height: OPTS.offsetY + 2 }} />
            {panels.map((p, i) => {
              const on = shown === i;
              const dirn = shown === null ? 0 : i < shown ? -1 : 1;
              const pt = fresh || reduce ? `opacity ${reduce ? 0.1 : 0}s ease` : `opacity ${dur * 0.9}s ease, transform ${dur}s ${EASE}`;
              return (
                <div
                  key={i}
                  id={`${uid}-panel-${i}`}
                  role="region"
                  aria-label={labels[i]}
                  ref={(e) => { panelRefs.current[i] = e; }}
                  style={{
                    position: "absolute", top: 0, left: 0, width: "max-content", opacity: on ? 1 : 0,
                    transform: on || reduce ? "translate3d(0,0,0)" : `translate3d(${dirn * OPTS.slide}px,0,0)`,
                    transition: pt, visibility: on ? "visible" : "hidden", pointerEvents: on && open ? "auto" : "none",
                  }}
                  onClickCapture={(e) => { if ((e.target as HTMLElement).closest("a")) killNow(); }}
                  onPointerOver={on ? (e) => hlMove(e.currentTarget, e.target) : undefined}
                  onPointerLeave={on ? hlOff : undefined}
                  onFocus={on ? (e) => hlMove(e.currentTarget, e.target) : undefined}
                >
                  {p}
                  {on ? <div ref={hl} aria-hidden="true" style={HIGHLIGHT} /> : null}
                </div>
              );
            })}
          </div>
        </div>,
        document.body,
      )
    : null;

  return (
    <div
      ref={rootRef}
      style={{ display: "flex", alignItems: "center", gap: OPTS.gap, position: "relative" }}
      onPointerLeave={() => (open ? leave() : clearTimeout(openT.current))}
      onBlur={onBlur}
    >
      {triggers.map((t, i) => (
        <div
          key={i}
          ref={(e) => { trigRefs.current[i] = e; }}
          role="button"
          tabIndex={0}
          aria-haspopup="true"
          aria-expanded={open && active === i}
          aria-controls={`${uid}-panel-${i}`}
          aria-label={labels[i]}
          data-open={open && active === i ? "" : undefined}
          onPointerEnter={() => enter(i)}
          onKeyDown={(e) => onTrigKey(e, i)}
          onClick={() => (open && active === i ? null : show(i))}
          style={{ outlineOffset: 2, borderRadius: 4, cursor: "default" }}
        >
          {t}
        </div>
      ))}
      {pop}
    </div>
  );
}
