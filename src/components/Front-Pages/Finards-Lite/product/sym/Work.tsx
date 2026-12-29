"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import type { Dictionary } from "@/utils/getDictionary";
import { Glyph, Mark } from "../icons";
import "./work.css";

type W = Dictionary["finardsLite"]["product"]["work"];
type C = Required<W["cards"][number]>;


const v = (o: Record<string, string | number>) => o as CSSProperties;

/* ---------- small scene parts ---------- */

function pathLen(d: string) {
  const n = d.match(/-?\d+(\.\d+)?/g)!.map(Number);
  let l = 0;
  for (let i = 2; i < n.length; i += 2) l += Math.hypot(n[i] - n[i - 2], n[i + 1] - n[i - 1]);
  return l;
}
const rev = (d: string) => {
  const n = d.match(/-?\d+(\.\d+)?/g)!;
  const pts: string[] = [];
  for (let i = 0; i < n.length; i += 2) pts.unshift(`${n[i]} ${n[i + 1]}`);
  return "M " + pts.join(" L ");
};

type Wire = { d: string; draw: number; yellow?: boolean };
type Pulse = { d: string; at: number; yellow?: boolean };
type Loop = { d: string; at: number; gap: number; every: number; yellow?: boolean };

function Wires({ wires, pulses, loops }: { wires: Wire[]; pulses: Pulse[]; loops: Loop[] }) {
  return (
    <svg className="sy-work-wires" width="1" height="1" aria-hidden="true">
      {wires.map((w, i) => (
        <path key={`w${i}`} className={`${w.yellow ? "sy-work-wirey" : "sy-work-wire"} sy-work-draw`} d={w.d} pathLength={1} style={v({ "--at": `${w.draw}s` })} />
      ))}
      {pulses.map((p, i) => {
        const L = Math.round(pathLen(p.d));
        return <path key={`p${i}`} className={`${p.yellow ? "sy-work-pulsey" : "sy-work-pulse"} sy-work-once`} d={p.d} style={v({ "--dash": 44, "--gap": L + 44, "--to": -L, "--at": `${p.at}s` })} />;
      })}
      {loops.map((p, i) => (
        <path key={`l${i}`} className={`${p.yellow ? "sy-work-pulsey" : "sy-work-pulse"} sy-work-loop`} d={p.d} style={v({ "--dash": 44, "--gap": p.gap, "--to": -p.gap, "--every": `${p.every}s`, "--at": `${p.at}s` })} />
      ))}
    </svg>
  );
}

function Slot({ x, y, w, h, dx, at, children }: { x: number; y: number; w: number; h: number; dx: number; at: number; children: ReactNode }) {
  return (
    <div className="sy-work-sl sy-work-a k-slot" style={v({ left: `${x}px`, top: `${y}px`, width: `${w}px`, height: `${h}px`, "--dx": `${dx}px`, "--at": `${at}s` })}>
      {children}
    </div>
  );
}

/* animated wrapper: k = keyframe kind, at = start, out = optional fade-out time */
function A({ k, at, out, dy, children, className = "", tag = "span" }: { k: string; at: number; out?: number; dy?: number; children?: ReactNode; className?: string; tag?: "span" | "div" | "p" }) {
  const T = tag;
  const st: Record<string, string> = { "--at": `${at}s` };
  if (out !== undefined) st["--out"] = `${out}s`;
  if (dy !== undefined) st["--dy"] = `${dy}px`;
  return (
    <T className={`sy-work-a k-${k}${out !== undefined ? " sy-work-out" : ""} ${className}`} style={v(st)}>
      {children}
    </T>
  );
}

type Kind = "work" | "wait" | "ready" | "done";
function Status({ kind, children }: { kind: Kind; children: ReactNode }) {
  return (
    <span className="sy-work-status" data-kind={kind}>
      {kind === "done" ? <Check size={11} /> : <i />}
      {children}
    </span>
  );
}
/* status that changes over time: first item shows at once, the others pop in at their time */
function Turn({ steps }: { steps: { kind: Kind; text: string; at: number }[] }) {
  return (
    <span className="sy-work-turn">
      {steps.map((s, i) => {
        const out = steps[i + 1]?.at;
        if (i === 0)
          return (
            <span key={i} className="sy-work-first" style={v({ "--out": `${out ?? 999}s` })}>
              <Status kind={s.kind}>{s.text}</Status>
            </span>
          );
        return (
          <A key={i} k="pop" at={s.at} out={out}>
            <Status kind={s.kind}>{s.text}</Status>
          </A>
        );
      })}
    </span>
  );
}

function Check({ size = 10 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16.6667 5L7.5 14.1667L3.33333 10" stroke="currentColor" strokeWidth={1.4} />
    </svg>
  );
}
function Spark() {
  return (
    <svg width="10" height="10" viewBox="0 0 14 14" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 1.6 8.2 5 11.6 6.2 8.2 7.4 7 10.8 5.8 7.4 2.4 6.2 5.8 5 7 1.6Z" stroke="currentColor" strokeWidth={1.2} />
      <path d="M11.4 9.6v2.4M12.6 10.8h-2.4" stroke="currentColor" strokeWidth={1.2} />
    </svg>
  );
}
function Urgency() {
  return (
    <span className="sy-work-urgency">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="6.75" y="13" width="2.5" height="5" rx="1.25" fill="rgba(46,41,38,0.64)" />
        <rect x="10.75" y="10" width="2.5" height="8" rx="1.25" fill="rgba(46,41,38,0.64)" />
        <rect x="14.75" y="7" width="2.5" height="11" rx="1.25" fill="rgba(46,41,38,0.22)" />
      </svg>
    </span>
  );
}
function Tick({ at }: { at: number }) {
  return (
    <span className="sy-work-tick">
      <A k="tick" at={at} className="sy-work-tickon">
        <Check />
      </A>
    </span>
  );
}
function Note({ x, y, w, at, icon, tickAt, children }: { x: number; y: number; w: number; at: number; icon: ReactNode; tickAt?: number; children: ReactNode }) {
  return (
    <Slot x={x} y={y} w={w} h={40} dx={12.572} at={at}>
      <div className="sy-work-panel sy-work-note">
        <span className="sy-work-noteicon">{icon}</span>
        <span className="sy-work-notetext">{children}</span>
        {tickAt !== undefined && (
          <span className="sy-work-end">
            <Tick at={tickAt} />
          </span>
        )}
      </div>
    </Slot>
  );
}
const G = (name: string, color = "#2f95c6", size = 14) => <Glyph name={name} color={color} size={size} />;

/* ---------- scenes (coordinates copied from Symmetry's planes) ---------- */

function SceneFbr({ c }: { c: C }) {
  const P = 330; // panel width
  const nx = P + 38;
  const wN = (y: number) => `M ${P + 42} ${y} L ${P + 19} ${y} L ${P + 19} 161 L ${P - 4} 161`;
  const up = "M 230 -64 L 230 4";
  return (
    <div className="sy-work-plane" style={{ left: 110, top: 350 }}>
      <Wires
        wires={[{ d: up, draw: 1.5 }, { d: wN(42), draw: 2.8 }, { d: wN(96), draw: 2.8 }, { d: wN(150), draw: 2.8 }]}
        pulses={[{ d: up, at: 1.9 }, { d: wN(42), at: 3.0 }, { d: wN(96), at: 3.25 }, { d: wN(150), at: 3.5 }, { d: rev(up), at: 4.6 }]}
        loops={[
          { d: up, at: 6, gap: 852, every: 3.6 },
          { d: wN(42), at: 6.6, gap: 892, every: 3.6 },
          { d: wN(96), at: 6.85, gap: 892, every: 3.6 },
          { d: wN(150), at: 7.1, gap: 764, every: 3.6 },
          { d: rev(up), at: 8, gap: 852, every: 3.6 },
        ]}
      />
      <Slot x={0} y={0} w={P} h={200} dx={35.92} at={0.5}>
        <div className="sy-work-panel">
          <A k="fade" at={0.9} tag="div" className="sy-work-phead">
            <span className="sy-work-tile">
              <Mark color="#004d77" size={16} />
            </span>
            <span className="sy-work-ptext">
              <b>{c.checks}</b>
              <span>{c.rulesMeta}</span>
            </span>
            <Turn
              steps={[
                { kind: "work", text: c.checking, at: 0 },
                { kind: "wait", text: c.needsRef, at: 2.8 },
                { kind: "work", text: c.filing, at: 3.4 },
                { kind: "done", text: c.filed, at: 4.3 },
              ]}
            />
          </A>
          <div className="sy-work-checks">
            <span className="sy-work-scan" style={v({ "--at": "1.95s" })} />
            {c.checkItems.map((it, i) => (
              <A key={it} k="drop" at={1.0 + i * 0.08} tag="div" className="sy-work-check">
                <span className="sy-work-skilldot" />
                <span className="sy-work-checktext">{it}</span>
                <span className="sy-work-checkfrom">{G(["people", "receipt", "box"][i], ["#2f95c6", "#40aa4a", "#e9a91c"][i], 12)}</span>
              </A>
            ))}
            <div className="sy-work-check sy-work-slotrow">
              <A k="fade" at={2.8} out={4.3} tag="div" className="sy-work-slotnone">
                <span className="sy-work-nonedot" />
                <span className="sy-work-checktext">{c.noRef}</span>
              </A>
              <A k="new" at={4.3} tag="div" className="sy-work-slotnew">
                <span className="sy-work-sparkdot">
                  <Spark />
                </span>
                <span className="sy-work-checktext">{c.status}</span>
                <span className="sy-work-badge">{c.badge}</span>
              </A>
            </div>
          </div>
        </div>
      </Slot>
      <Note x={nx} y={22} w={224} at={2.3} icon={G("shield", "#40aa4a")} tickAt={3.45}>
        {c.notes[0]}
      </Note>
      <Note x={nx} y={76} w={224} at={2.45} icon={G("doc", "#2f95c6")} tickAt={3.7}>
        {c.notes[1]}
      </Note>
      <Note x={nx} y={130} w={224} at={2.6} icon={G("mail", "#e9a91c")} tickAt={3.95}>
        {c.notes[2]}
      </Note>
      <Slot x={20} y={-150} w={270} h={90} dx={32.328} at={0}>
        <div className="sy-work-panel sy-work-task">
          <span className="sy-work-tasktitle">{c.invoice}</span>
          <div className="sy-work-chips">
            <A k="chip" at={0.25}>
              <Urgency />
            </A>
            <A k="chip" at={0.35}>
              <span className="sy-work-source">
                <span className="sy-work-sourcetile">{G("receipt", "#2e2926", 12)}</span>
                {c.invoiceMeta}
              </span>
            </A>
            <A k="chip" at={0.45}>
              <Turn
                steps={[
                  { kind: "work", text: c.preparing, at: 0 },
                  { kind: "ready", text: c.ready, at: 5.0 },
                ]}
              />
            </A>
          </div>
        </div>
      </Slot>
    </div>
  );
}

function SceneBranches({ c }: { c: C }) {
  const W = {
    a: "M 60 -88 L 60 4",
    b: "M 215 -88 L 215 4",
    y: "M 370 42 L 316 42",
    c: "M 215 146 L 215 84",
    d: "M 40 140 L 40 84",
    e: "M -69 20 L 4 20",
  };
  const pos: [number, number, number][] = [
    [10, -124, 150],
    [170, -124, 150], // level with the first node, so both top wires are the same length
    [366, 22, 0],
    [170, 142, 150],
    [-50, 136, 150],
    [-205, 0, 140],
  ];
  const dots = ["#2f95c6", "#40aa4a", "#fac344", "#2f95c6", "#40aa4a", "#2e2926"];
  return (
    <div className="sy-work-plane" style={{ left: 219, top: 331 }}>
      <Wires
        wires={[
          { d: W.a, draw: 1.2 },
          { d: W.b, draw: 1.2 },
          { d: W.y, draw: 1.2 },
          { d: W.c, draw: 1.3 },
          { d: W.d, draw: 1.3 },
          { d: W.e, draw: 1.4 },
          { d: W.y, draw: 2.9, yellow: true },
        ]}
        pulses={[
          { d: W.a, at: 1.5 },
          { d: W.b, at: 1.6 },
          { d: W.y, at: 1.7 },
          { d: W.c, at: 1.8 },
          { d: W.d, at: 1.9 },
          { d: W.e, at: 2.0 },
          { d: W.y, at: 3.0, yellow: true },
        ]}
        loops={[
          { d: W.a, at: 5.2, gap: 500, every: 3.4 },
          { d: W.b, at: 5.5, gap: 500, every: 3.4 },
          { d: W.c, at: 6.1, gap: 500, every: 3.4 },
          { d: W.d, at: 6.4, gap: 500, every: 3.4 },
          { d: W.e, at: 6.7, gap: 500, every: 3.4 },
          { d: W.y, at: 7, gap: 330, every: 3.4, yellow: true },
        ]}
      />
      {c.branches.map((name, i) => {
        const [x, y, w] = pos[i];
        if (i === 2)
          return (
            <Slot key={name} x={x} y={y} w={204} h={40} dx={12.572} at={0.4 + i * 0.1}>
              <div className="sy-work-panel sy-work-note">
                <A k="fade" at={2.6} className="sy-work-changed" />
                <span className="sy-work-noteicon">{G("store", "#e9a91c")}</span>
                <span className="sy-work-notetext">
                  <span className="sy-work-turn">
                    <span className="sy-work-first" style={v({ "--out": "2.6s" })}>
                      {name}
                    </span>
                    <A k="pop" at={2.6}>
                      <span className="sy-work-turntext">{c.alert}</span>
                    </A>
                  </span>
                </span>
              </div>
            </Slot>
          );
        return (
          <Note key={name} x={x} y={y} w={w} at={0.4 + i * 0.1} icon={G(i === 5 ? "box" : "store", dots[i])}>
            {name}
          </Note>
        );
      })}
      {/* 320 wide so the source chip and the longest status chip fit side by side;
          the Lahore note and its yellow wire sit 40 further right to keep their gap */}
      <Slot x={0} y={0} w={320} h={88} dx={12.572} at={0}>
        <div className="sy-work-panel sy-work-task">
          <span className="sy-work-tasktitle">{c.center}</span>
          <div className="sy-work-chips">
            <A k="chip" at={0.2}>
              <span className="sy-work-source">
                <span className="sy-work-sourcetile">{G("chart", "#2f95c6", 12)}</span>
                {c.centerMeta}
              </span>
            </A>
            <A k="chip" at={0.3}>
              <Turn
                steps={[
                  { kind: "work", text: c.gathering, at: 0 },
                  { kind: "work", text: c.rolling, at: 2.0 },
                  { kind: "ready", text: c.updated, at: 3.6 },
                ]}
              />
            </A>
          </div>
        </div>
      </Slot>
    </div>
  );
}

function SceneCash({ c }: { c: C }) {
  const up = "M 240 133 L 264 133 L 264 -58";
  const side = "M 240 169 L 294 169";
  return (
    <div className="sy-work-plane" style={{ left: 109, top: 361 }}>
      <Wires
        wires={[
          { d: up, draw: 1.8 },
          { d: side, draw: 3.8 },
        ]}
        pulses={[
          { d: up, at: 2.0 },
          { d: rev(up), at: 2.9 },
          { d: side, at: 4.0 },
          { d: rev(side), at: 5.0 },
        ]}
        loops={[
          { d: up, at: 6.6, gap: 1048, every: 4.2 },
          { d: rev(up), at: 7.55, gap: 1048, every: 4.2 },
          { d: side, at: 8.6, gap: 870.67, every: 4.2 },
          { d: rev(side), at: 9.35, gap: 870.67, every: 4.2 },
        ]}
      />
      <Slot x={0} y={0} w={244} h={196} dx={35.92} at={0.3}>
        <div className="sy-work-panel">
          <A k="fade" at={1.0} tag="div" className="sy-work-phead">
            <span className="sy-work-tile">{G("chart", "#2e2926", 15)}</span>
            <span className="sy-work-ptext">
              <b>{c.listTitle}</b>
              <span>{c.listMeta}</span>
            </span>
          </A>
          <div className="sy-work-checks">
            {c.listItems.map((it, i) => (
              <A key={it} k="drop" at={1.0 + i * 0.08} tag="div" className="sy-work-check">
                {i < 2 ? (
                  <span className="sy-work-tick">
                    <span className="sy-work-tickon">
                      <Check />
                    </span>
                  </span>
                ) : (
                  <Tick at={3.3} />
                )}
                <span className="sy-work-checktext">{it}</span>
                {i === 2 && (
                  <span className="sy-work-checkfrom">
                    <span className="sy-work-avatar">W</span>
                  </span>
                )}
              </A>
            ))}
          </div>
          <A k="fade" at={1.4} tag="div" className="sy-work-foot">
            <Turn
              steps={[
                { kind: "wait", text: c.waiting, at: 0 },
                { kind: "work", text: c.drafting, at: 3.3 },
                { kind: "ready", text: c.needsOk, at: 4.2 },
                { kind: "done", text: c.closedOnTime, at: 5.3 },
              ]}
            />
          </A>
        </div>
      </Slot>
      <Slot x={110} y={-222} w={276} h={168} dx={32.328} at={0.6}>
        <div className="sy-work-panel sy-work-msg">
          <div className="sy-work-msghead">
            <span className="sy-work-symtile">
              <Mark color="#004d77" size={13} />
            </span>
            <b>{c.from}</b>
            <span className="sy-work-mutedt">{c.to}</span>
            <span className="sy-work-time">{c.time}</span>
          </div>
          <A k="fade" at={1.4} tag="p" className="sy-work-msgtext">
            {c.msg}
          </A>
          <A k="drop" at={1.6} dy={-10} tag="p" className="sy-work-msgline">
            <span className="sy-work-followtag">{c.follow}</span>
            {c.askNoon}
          </A>
          <A k="drop" at={2.6} dy={-10} tag="p" className="sy-work-msgline">
            <span className="sy-work-avatar" style={v({ "--tone": "#e2f2f9" })}>
              A
            </span>
            <b>{c.accounts}</b>
            {c.remindersSent}
            <span className="sy-work-attach">
              {G("receipt", "#40aa4a", 11)}
              {c.invoices3}
            </span>
          </A>
        </div>
      </Slot>
      <Slot x={290} y={60} w={266} h={148} dx={32.328} at={3.6}>
        <div className="sy-work-panel sy-work-msg">
          <div className="sy-work-msghead">
            <span className="sy-work-symtile">
              <Mark color="#004d77" size={13} />
            </span>
            <b>{c.from}</b>
            <span className="sy-work-mutedt">{c.toYou}</span>
            <span className="sy-work-time">{c.time2}</span>
          </div>
          <p className="sy-work-msgtext">{c.readyMsg}</p>
          <div className="sy-work-actions">
            <span className="sy-work-turn">
              <span className="sy-work-first" style={v({ "--out": "5.1s" })}>
                <span className="sy-work-buttons">
                  <span className="sy-work-press sy-work-pressit" style={v({ "--at": "4.75s" })}>
                    <span className="sy-work-btndark">{c.approve}</span>
                  </span>
                  <span className="sy-work-btn">{c.edit}</span>
                </span>
              </span>
              <A k="pop" at={5.1}>
                <Status kind="done">{c.posted}</Status>
              </A>
            </span>
          </div>
        </div>
      </Slot>
    </div>
  );
}

/* ---------- section ---------- */

export default function Work({ t }: { t: W }) {
  const [a, b, c] = t.cards as C[];
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const head = el.querySelector<HTMLElement>(".sy-work-head")!;
    const stack = el.querySelector<HTMLElement>(".sy-work-stack")!;
    const heading = el.querySelector<HTMLElement>(".sy-work-heading")!;
    const slots = [...el.querySelectorAll<HTMLElement>(".sy-work-slot")];
    const cards = slots.map((s) => s.querySelector<HTMLElement>(".sy-work-card")!);
    const shades = slots.map((s) => s.querySelector<HTMLElement>(".sy-work-shade")!);
    const stages = [...el.querySelectorAll<HTMLElement>(".sy-work-stage")];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const N = slots.length;

    /* sticky deck: each card shrinks 4% and darkens 3.5% per card that lands on top of it */
    let raf = 0;
    const update = () => {
      raf = 0;
      /* pin line: desktop 272 (CSS), tablet under the 72px bar, phone under the sticky heading */
      const vw = window.innerWidth;
      /* short desktop screens (under ~800px tall, where 104px nav + 136px head + 32px gap + 500px card no longer fit): heading scrolls away, cards pin at 136 */
      const zoom = parseFloat((el.closest(".fp") as HTMLElement | null)?.style.zoom || "") || 1;
      const compact = vw >= 1200 && window.innerHeight / zoom < 800;
      el.toggleAttribute("data-compact", compact);
      const want = compact ? "136px" : vw >= 1200 ? "" : vw >= 768 ? "88px" : `${64 + heading.offsetHeight + 10}px`;
      if (el.style.getPropertyValue("--stack-top") !== want) el.style.setProperty("--stack-top", want);
      const sTop = stack.getBoundingClientRect().top;
      const pin = parseFloat(getComputedStyle(slots[0]).top) || 0;
      /* sticky offsetTop is the stuck position, so rebuild the un-stuck layout from heights */
      const strides = slots.map((s) => s.offsetHeight + (parseFloat(getComputedStyle(s).marginBottom) || 0));
      let natural = sTop;
      for (let k = 0; k < N; k++) {
        if (k) natural += strides[k - 1];
        const stride = strides[k];
        const p = Math.min(Math.max((pin - natural) / stride, 0), N - 1 - k);
        const tr = [k ? `translateY(${16 * k}px)` : "", p > 0 ? `scale(${1 - 0.04 * p})` : ""].filter(Boolean).join(" ");
        cards[k].style.transform = tr || "none";
        shades[k].style.opacity = String(0.035 * p);
      }
      stages.forEach((st) => {
        const w = st.parentElement!.clientWidth;
        st.style.setProperty("--gz", String(w / 760));
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    /* observe the heading: the head box is display:contents on phones */
    const headIo = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && head.setAttribute("data-in", "")), { threshold: 0 });
    headIo.observe(heading);
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          const s = e.target as HTMLElement;
          if (e.isIntersecting) {
            if (!reduce) s.setAttribute("data-on", "");
            s.setAttribute("data-live", "");
          } else s.removeAttribute("data-live");
        }),
      /* start each scene once its card has scrolled up into the upper half of the screen */
      { threshold: 0, rootMargin: "-20% 0px -50% 0px" },
    );
    stages.forEach((s) => io.observe(s));
    /* once a card leaves the screen completely, rewind it so scrolling back replays the scene */
    const resetIo = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) return;
          const s = e.target as HTMLElement;
          s.removeAttribute("data-on");
          s.removeAttribute("data-live");
        }),
      { threshold: 0 },
    );
    stages.forEach((s) => resetIo.observe(s));
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
      io.disconnect();
      resetIo.disconnect();
      headIo.disconnect();
    };
  }, []);

  const items: { c: C; scene: ReactNode }[] = [
    { c: a, scene: <SceneFbr c={a} /> },
    { c: b, scene: <SceneBranches c={b} /> },
    { c: c, scene: <SceneCash c={c} /> },
  ];

  return (
    <section id="fbr-sync" className="fp-sec sy-work" ref={root} aria-labelledby="sy-work-title">
      <div className="sy-work-head">
        <h2 id="sy-work-title" className="sy-work-heading">
          <span className="sy-work-clip">
            <span>{t.title1}</span>
          </span>{" "}
          <span className="sy-work-clip">
            <span style={v({ "--d": "0.08s" })}>{t.title2}</span>
          </span>
        </h2>
      </div>
      <div className="sy-work-stack">
        {items.map(({ c: card, scene }, k) => (
          <div className="sy-work-slot" key={card.title}>
            <article className="sy-work-card" style={{ transform: k ? `translateY(${16 * k}px)` : "none" }}>
              <div className="sy-work-floor" aria-hidden="true">
                <i />
              </div>
              <div className="sy-work-visual" aria-hidden="true">
                <div className="sy-work-stage">{scene}</div>
              </div>
              <div className="sy-work-cardcopy">
                <h3 className="sy-work-title">{card.title}</h3>
                <p className="sy-work-cbody">{card.body}</p>
              </div>
              <div className="sy-work-shade" aria-hidden="true" />
            </article>
          </div>
        ))}
        <div className="sy-work-hold" aria-hidden="true" />
      </div>
    </section>
  );
}
