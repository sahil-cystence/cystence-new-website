"use client";
import { useEffect, useRef, useState } from "react";
import "./source-layers.css";

/* "Connected data" section. Raw business documents (emails, chat orders, sheets, bills, POS
   receipts) drift toward the viewer over one tilted ground plane, dissolve into a glass sheet
   and each leaves a block in the ledger feed on that sheet. Blocks crossing the blue scanner line
   get their highlights wiped on. Plain DOM + CSS 3D, driven by one time-based rAF loop that only
   runs while the section is on screen. */

type Kind = "project" | "erp" | "ai" | "nova" | "pos" | "bi" | "iot" | "hotel";
type Pair = { w: string; c: string };
type T = {
  eyebrow: string;
  title: string;
  body: string;
  types: Record<Kind, Pair>;
  strip: { process: string; flow: string; ref: string; cls: string; clsv: string };
};

type Cfg = {
  W: number; H: number; E: number; tilt: number; oy: number;
  sheetW: number; sheetH: number; guide: number;
  units: number; pad: number; unitW: number; pitch: number; gap: number; speed: number;
  spawn: number; cs: number; lat: [number, number]; frost: number;
  sFar: number; sNear: number; moteR: number; labels: boolean;
};

const DESK: Cfg = {
  W: 1440, H: 520, E: 900, tilt: 58, oy: 445, sheetW: 1220, sheetH: 900, guide: 36,
  units: 12, pad: 62, unitW: 68, pitch: 93.5, gap: 12, speed: 72,
  spawn: 1.7, cs: 1.25, lat: [40, 340], frost: 17, sFar: -362, sNear: 60, moteR: 430, labels: true,
};
const MOB: Cfg = {
  W: 420, H: 480, E: 1306, tilt: 52, oy: 430, sheetW: 400, sheetH: 552, guide: 12,
  units: 6, pad: 20, unitW: 50, pitch: 62, gap: 9, speed: 48,
  spawn: 1.9, cs: 0.7, lat: [10, 100], frost: 12, sFar: -340, sNear: 40, moteR: 180, labels: false,
};

const LIFE = 16;
const MOTE_EVERY = 0.8;
const MOTE_LIFE = 12;
const KINDS: Kind[] = ["project", "erp", "ai", "nova", "pos", "bi", "iot", "hotel"];
const HL = ["#EAE058", "#499DF8", "#13A8FF", "#54702F", "#8C8C8C"];
const TINTS = ["#CBC0D5", "#F7F2F7", "#F5E4D8", "#C2EDC8", "#EDF1F8", "#F4F2D8", "#E3EDF3"];

const rows = (r: string[][], head = true) =>
  `<table class="dk-tb">${r.map((row, i) => `<tr${head && i === 0 ? ' class="dk-th"' : ""}>${row.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;

/* Mock documents for Cystence's own products, sized in plane px. fy = flatten (scaleY) on the
   ground plane; skin picks the document styling in the CSS. */
const DOCS: Record<Kind, { w: number; h: number; fy: number; n: number; tint: string; skin: string; html: string }> = {
  project: {
    w: 720, h: 300, fy: 0.6, n: 3, tint: "#EDF1F8", skin: "email",
    html: `<div class="dk-top dk-blue"><b>Project brief</b><span>projects@cystence</span><span class="dk-r">09:14</span></div>
<div class="dk-pad"><div class="dk-from"><i class="dk-av">AA</i><div><b>Ahsan Autos · Custom software</b><small>Scope: inventory portal + mobile app · 12 weeks</small></div></div>
<p class="dk-txt">Milestones: discovery (wk 2), portal beta (wk 7), Android/iOS app (wk 10), go-live in Karachi and Lahore (wk 12).</p>
<div class="dk-att"><i>SOW</i><span>scope-v3.pdf · 4 milestones</span><b>Rs 4,800,000</b></div></div>`,
  },
  erp: {
    w: 860, h: 300, fy: 0.5, n: 4, tint: "#C2EDC8", skin: "csv",
    html: `<div class="dk-top dk-sheet"><b>Finards Lite · Inventory</b><span>All branches</span><span class="dk-r">Live</span></div>${rows([
      ["SKU", "ITEM", "QTY", "BRANCH", "VALUE"],
      ["BP-220", "Brake pads", "312", "Karachi", "1,404,000"],
      ["OF-118", "Oil filter", "86", "Lahore", "215,000"],
      ["SP-904", "Spark plug", "1,240", "Islamabad", "620,000"],
      ["AF-330", "Air filter", "44", "Multan", "132,000"],
    ])}`,
  },
  ai: {
    w: 440, h: 520, fy: 0.74, n: 2, tint: "#C2EDC8", skin: "chat",
    html: `<div class="dk-top dk-green"><i class="dk-av dk-av-g">AI</i><b>Finards AI</b><span class="dk-r">Ask your data</span></div>
<div class="dk-chat"><p class="out">Why did margin drop in Karachi last week?<small>11:02</small></p>
<p class="in">Supplier cost on BP-220 rose 4.1% while selling price stayed flat. Margin fell from 23.4% to 20.9%.<small>11:02</small></p>
<p class="out">Which suppliers?<small>11:03</small></p>
<p class="in">Gulf Auto Parts, 3 invoices. Draft a price review?<small>11:03</small></p></div>`,
  },
  nova: {
    w: 780, h: 290, fy: 0.56, n: 3, tint: "#E3EDF3", skin: "bank",
    html: `<div class="dk-top dk-bankbar"><b>NOVA Enterprise · General ledger</b><span>Journal</span><span class="dk-r">Nov 2026</span></div>${rows([
      ["DATE", "ACCOUNT", "REF", "DEBIT", "CREDIT"],
      ["02-11", "Inventory · Karachi", "JV-3310", "642,000", ""],
      ["02-11", "Payables · Gulf Auto Parts", "JV-3310", "", "642,000"],
      ["05-11", "Cash · Lahore branch", "JV-3318", "486,300", ""],
    ])}`,
  },
  pos: {
    w: 320, h: 600, fy: 0.8, n: 2, tint: "#F7F2F7", skin: "pos",
    html: `<div class="dk-pos"><b class="dk-c">CYSTENCE POS</b><span class="dk-c">Lahore · Branch 02</span><i class="dk-cut"></i>
<div class="dk-li"><span>BP-220 ×2</span><span>6,900</span></div><div class="dk-li"><span>OF-118 ×1</span><span>1,250</span></div>
<div class="dk-li"><span>SP-904 ×4</span><span>2,000</span></div><div class="dk-li"><span>Coolant 4L</span><span>1,800</span></div>
<i class="dk-cut"></i><div class="dk-li dk-b"><span>TOTAL</span><span>Rs 11,950</span></div>
<span class="dk-c dk-s">Cash · 16:22 · #004817</span><i class="dk-code"></i></div>`,
  },
  bi: {
    w: 900, h: 360, fy: 0.46, n: 4, tint: "#CBC0D5", skin: "dash",
    html: `<div class="dk-top dk-violet"><b>Finards BI</b><span>Branch dashboard</span><span class="dk-r">This week</span></div>
<div class="dk-board"><div class="dk-kpis"><div><small>Revenue</small><b>Rs 8.42M</b></div><div><small>Orders</small><b>1,284</b></div><div><small>Margin</small><b>21.6%</b></div></div>
<div class="dk-bars">${[["Karachi", 86], ["Lahore", 68], ["Islamabad", 47], ["Multan", 33]].map(([n, v]) => `<div><i style="height:${v}%"></i><span>${n}</span></div>`).join("")}</div></div>`,
  },
  iot: {
    w: 540, h: 600, fy: 0.66, n: 2, tint: "#F5E4D8", skin: "pdf",
    html: `<div class="dk-top dk-peach"><b>Cystence IoT · Cold room CR-07</b><span class="dk-r">Multan</span></div>
<div class="dk-pad dk-form"><div class="dk-f"><small>Temperature</small><b>3.8 °C</b></div><div class="dk-f"><small>Humidity</small><b>61 %</b></div>
<div class="dk-f"><small>Door</small><b>Closed</b></div><div class="dk-f"><small>Power</small><b>Mains · 230 V</b></div>
<div class="dk-f"><small>Last sync</small><b>16:24:08</b></div><div class="dk-f"><small>Sensors</small><b>4 / 4 online</b></div>
<div class="dk-f dk-hi"><small>Status</small><b>OK · within 2–6 °C range</b></div></div>`,
  },
  hotel: {
    w: 480, h: 560, fy: 0.7, n: 2, tint: "#F4F2D8", skin: "scan",
    html: `<div class="dk-scan"><div class="dk-h"><b>GUEST FOLIO</b><span>Room 214</span></div>
<div class="dk-kv"><span>Guest</span><b>Shaheen Energy</b><span>Stay</span><b>3 nights</b><span>Hotel</span><b>Islamabad</b></div>
${rows([["Item", "Qty", "Amount"], ["Deluxe room", "3", "54,000"], ["Room service", "4", "9,600"], ["Laundry", "2", "2,400"]])}
<div class="dk-tot"><span>Total</span><b>Rs 66,000</b></div><i class="dk-stamp">SETTLED</i></div>`,
  },
};

/* 14x14 filled glyphs for the callouts (even-odd cut-outs). */
const ICON: Record<Kind, string> = {
  project: "M4.6 2.5L1 7l3.6 4.5 1.2-1L3 7l2.8-3.5zM9.4 2.5l-1.2 1L11 7l-2.8 3.5 1.2 1L13 7z",
  erp: "M1 2h12v10H1zM2 5h4.5v2.5H2zM7.5 5H12v2.5H7.5zM2 8.5h4.5V11H2zM7.5 8.5H12V11H7.5z",
  ai: "M6 1l1.3 3.7L11 6 7.3 7.3 6 11 4.7 7.3 1 6l3.7-1.3zM11 8.5l.6 1.9 1.9.6-1.9.6-.6 1.9-.6-1.9-1.9-.6 1.9-.6z",
  nova: "M2.5 1.5H11a1 1 0 0 1 1 1v10H3.5a1 1 0 0 1-1-1zM5 4v1.2h5V4zM5 6.5v1.2h5V6.5zM3.5 10.5v1h7.3v-1z",
  pos: "M2 1h10v12l-1.7-1-1.6 1L7 12l-1.7 1-1.6-1L2 13zM4 4v1.2h6V4zM4 6.5v1.2h6V6.5zM4 9v1.2h4V9z",
  bi: "M1 12h12v1.2H1zM2 7h2.4v4H2zM5.8 4h2.4v7H5.8zM9.6 1.5H12V11H9.6z",
  iot: "M4 3h6a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM5.5 5.5v3h3v-3zM5 1h1v1.5H5zM8 1h1v1.5H8zM5 11.5h1V13H5zM8 11.5h1V13H8zM1 5h1.5v1H1zM1 8h1.5v1H1zM11.5 5H13v1h-1.5zM11.5 8H13v1h-1.5z",
  hotel: "M1 3h1.5v5h10.5v4h-1.5v-1.5h-9V12H1zM3.5 5h2.5v2.5H3.5zM7 5.5h4.5a1.5 1.5 0 0 1 1.5 1.5v.5H7z",
};

const rnd = (a: number, b: number) => a + Math.random() * (b - a);
const pick = <X,>(a: X[]) => a[Math.floor(Math.random() * a.length)];
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (l: number) => 0.62 * l + 0.38 * Math.pow(l, 1.5);

/* Rows of grey pills; some pills carry a coloured strip that is wiped on at the scanner. */
function pills(nRows: number, col: string, pHl: number, full: boolean) {
  let s = "";
  for (let r = 0; r < nRows; r++) {
    const n = 1 + Math.floor(Math.random() * 3);
    const total = rnd(45, 96);
    const parts = Array.from({ length: n }, () => rnd(0.4, 1));
    const sum = parts.reduce((a, b) => a + b, 0);
    s += '<div class="sl-row">';
    for (const p of parts) {
      const w = Math.max(6, (p / sum) * total - 3);
      let hl = "";
      if (Math.random() < pHl) {
        const c = Math.random() < 0.75 ? col : pick(HL);
        const l = full ? 0 : rnd(0, 40);
        hl = `<b class="sl-hl" style="background:${c};left:${l.toFixed(0)}%;width:${(full ? 100 : rnd(30, 100 - l)).toFixed(0)}%;transition-delay:${rnd(0, 0.25).toFixed(2)}s"></b>`;
      }
      s += `<i class="sl-p" style="width:${w.toFixed(1)}%;background:rgba(0,0,0,${rnd(0.06, 0.12).toFixed(3)})">${hl}</i>`;
    }
    s += "</div>";
  }
  return s;
}

function recHtml(tint: string) {
  let red = "";
  for (let i = 0, n = 2 + Math.floor(Math.random() * 2); i < n; i++)
    red += `<b class="sl-hl sl-red" style="left:${rnd(8, 50).toFixed(0)}%;top:${rnd(18, 80).toFixed(0)}%;width:${rnd(14, 36).toFixed(0)}%;background:${pick(["#133264", "#147DBA", "#54702F", "#3d3d3d"])};transition-delay:${rnd(0.1, 0.35).toFixed(2)}s"></b>`;
  return `<div class="sl-rec"><i class="sl-tint" style="background:${tint}"></i><div class="sl-rec-in">${pills(3 + Math.floor(Math.random() * 3), "#499DF8", 0, false)}</div>${red}</div>`;
}

export default function SourceLayers({ dict, lang }: { dict: { home: { layers: T } }; lang?: string }) {
  const rtl = lang === "ar" || lang === "ur";
  const t = dict.home.layers;
  const tRef = useRef(t);
  tRef.current = t;
  const [mobile, setMobile] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const motesRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const feedRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const on = () => setMobile(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    const wrap = wrapRef.current, stage = stageRef.current, scene = sceneRef.current;
    const motesP = motesRef.current, cardsP = cardsRef.current, feed = feedRef.current, svg = svgRef.current;
    if (!wrap || !stage || !scene || !motesP || !cardsP || !feed || !svg) return;
    const C = mobile ? MOB : DESK;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // projection of the tilted plane (y = 0 is the near line, negative y goes away)
    const rad = (C.tilt * Math.PI) / 180, Mc = Math.cos(rad), Fs = Math.sin(rad), E = C.E;
    const Hf = (y: number) => E / (E - y * Fs);
    const Sf = (y: number) => y * Mc * Hf(y);
    const Lf = (s: number) => (E * s) / (Mc * E + s * Fs);
    const sheetTop = -C.sheetH;
    const dip0 = -Sf(sheetTop), dipLen = dip0 * 0.67;
    // feed lives in a warped coordinate u where 1u ~ the same on-screen height everywhere
    const feedTop = sheetTop + 10, feedH = C.sheetH - 10;
    const Uf = (y: number) => (E * E) / (Fs * (E - y * Fs)) / 0.96;
    const Yi = (u: number) => (E - (E * E) / (Fs * 0.96 * u)) / Fs;
    const U0 = Uf(feedTop), U1 = Uf(0);
    const vU = (C.speed * (U1 - U0)) / feedH;
    const scanLocal = C.sheetH * 0.5883 - 10;
    const span = (n: number) => n * C.unitW + (n - 1) * (C.pitch - C.unitW);

    type Card = { el: HTMLDivElement; k: Kind; age: number; x: number; r: number; ph: number; fy: number; op: number; dip: number; y: number; dropped: boolean; labeled: boolean };
    type Mote = { el: HTMLDivElement; age: number; x: number };
    type Item = { el: HTMLDivElement; u: number; h: number; on: boolean };
    let cards: Card[] = [];
    let motes: Mote[] = [];
    let items: Item[] = [];
    const colTop = new Float64Array(C.units);
    let time = 0, off = 0, cardClock = 0, moteClock = 0, side = 1, kindBag: Kind[] = [], lastKind: Kind | null = null;

    const nextKind = () => {
      if (!kindBag.length) kindBag = [...KINDS].sort(() => Math.random() - 0.5);
      let k = kindBag.pop()!;
      if (k === lastKind && kindBag.length) { kindBag.unshift(k); k = kindBag.pop()!; }
      lastKind = k;
      return k;
    };

    const spawnCard = (age: number) => {
      const k = nextKind(), d = DOCS[k];
      side = -side;
      const el = document.createElement("div");
      el.className = "sl-card";
      el.style.cssText = `width:${d.w}px;height:${d.h}px;left:${-d.w / 2}px;top:${-d.h}px;opacity:0`;
      el.innerHTML = `<div class="sl-doc dk-${d.skin}">${d.html}</div><div class="sl-doc dk-${d.skin} sl-frost">${d.html}</div>`;
      cardsP.appendChild(el);
      cards.push({ el, k, age, x: side * rnd(C.lat[0], C.lat[1]), r: rnd(-1.3, 1.3), ph: rnd(0, 6.28), fy: d.fy + rnd(-0.04, 0.04), op: 0, dip: 0, y: -1e4, dropped: false, labeled: false });
    };

    const spawnMote = (age: number) => {
      const el = document.createElement("div");
      const roll = Math.random();
      let h = "";
      if (roll < 0.5) {
        for (let i = 0, n = 2 + Math.floor(Math.random() * 3); i < n; i++)
          h += `<i style="top:${i * 9}px;left:${rnd(0, 30).toFixed(0)}px;width:${rnd(40, 110).toFixed(0)}px;height:${rnd(2, 3).toFixed(1)}px"></i>`;
        el.className = "sl-mote";
      } else if (roll < 0.8) {
        h = `<i style="width:${rnd(80, 130).toFixed(0)}px;height:${rnd(2, 4).toFixed(1)}px;background:${pick(["#499DF8", "#EAE058"])}"></i>`;
        el.className = "sl-mote";
      } else {
        h = `<i class="sl-weave" style="width:${rnd(100, 300).toFixed(0)}px;height:${rnd(20, 90).toFixed(0)}px"></i>`;
        el.className = "sl-mote sl-flake";
      }
      if (Math.random() < 0.25) el.className += " sl-soft";
      el.innerHTML = h;
      el.style.opacity = "0";
      motesP.appendChild(el);
      motes.push({ el, age, x: rnd(-C.moteR, C.moteR) });
    };

    const place = (c: number, n: number, h: number, html: string | null) => {
      let base = Infinity;
      for (let j = c; j < c + n; j++) base = Math.min(base, colTop[j]);
      const u = base - (html ? C.gap : 0) - h;
      for (let j = c; j < c + n; j++) colTop[j] = u;
      if (html === null) return;
      const el = document.createElement("div");
      el.className = "sl-fi";
      el.style.cssText = `left:${C.pad + c * C.pitch}px;width:${span(n)}px;height:${h}px`;
      el.innerHTML = html;
      feed.appendChild(el);
      items.push({ el, u, h, on: false });
    };

    const addFiller = (c: number) => {
      const roll = Math.random();
      if (roll >= 0.9) return place(c, 1, rnd(10, 40), null);
      let n = pick([1, 2, 2, 3, 3, 4]);
      n = Math.min(n, C.units - c);
      for (let j = 1; j < n; j++) if (colTop[c + j] < colTop[c] - 30) { n = j; break; }
      if (roll < 0.5) {
        const r = 1 + Math.floor(Math.random() * 5);
        place(c, n, r * 10, `<div class="sl-rows">${pills(r, pick(HL), Math.random() < 0.6 ? 0.3 : 0, false)}</div>`);
      } else if (roll < 0.74) {
        const r = 1 + Math.floor(Math.random() * 4);
        place(c, n, r * 10, `<div class="sl-rows">${pills(r, pick(HL), 0.7, true)}</div>`);
      } else if (Math.random() < 0.25) {
        place(c, n, rnd(44, 90), recHtml(pick(TINTS)));
      } else {
        const frame = Math.random() < 0.5 ? " sl-frame" : "";
        place(c, n, rnd(22, 64), `<div class="sl-tex${frame}"><i class="sl-weave"></i>${Math.random() < 0.5 ? `<div class="sl-rows">${pills(2, pick(HL), 0, false)}</div>` : ""}</div>`);
      }
    };

    const fill = () => {
      for (let guard = 0; guard < 400; guard++) {
        let c = -1, best = U0 + 6;
        for (let i = 0; i < C.units; i++) { const v = colTop[i] + off; if (v > best) { best = v; c = i; } }
        if (c < 0) return;
        addFiller(c);
      }
    };

    let dropIdx = 0;
    const drop = (cd: Card) => {
      const d = DOCS[cd.k];
      const rec = [true, false, true, false, false][dropIdx++ % 5];
      const n = Math.min(C.units, mobile ? Math.min(3, d.n) : d.n);
      const cx = cd.x + C.sheetW / 2 - C.pad - span(n) / 2;
      const c = clamp(Math.round(cx / C.pitch), 0, C.units - n);
      if (rec) place(c, n, rnd(36, 64), recHtml(d.tint));
      else { const r = 2 + Math.floor(Math.random() * 4); place(c, n, r * 10, `<div class="sl-rows">${pills(r, pick(HL), 0.3, false)}</div>`); }
    };

    // ---- callout labels (desktop) ----
    type Slot = { g: SVGGElement; lead: SVGPathElement; tag: SVGGElement; ico: SVGPathElement; w: SVGTextElement; c: SVGTextElement; card: Card | null; t0: number; out: boolean; pendingOn: boolean; last: Kind | null };
    const slots: Slot[] = Array.from(svg.querySelectorAll<SVGGElement>(".sl-lab")).map((g) => ({
      g, lead: g.querySelector(".sl-lead")!, tag: g.querySelector(".sl-tag")!, ico: g.querySelector(".sl-ico")!,
      w: g.querySelector(".sl-w")!, c: g.querySelector(".sl-c")!, card: null, t0: 0, out: false, pendingOn: false, last: null,
    }));
    let nextLabel = 1.2, labelSide = 0;
    const anchor = (cd: Card, left: boolean) => {
      const d = DOCS[cd.k];
      const hEff = d.h * C.cs * cd.fy;
      const px = cd.x + (left ? -1 : 1) * d.w * C.cs * 0.42;
      const py = cd.y - hEff * 0.75;
      const H = Hf(py);
      return { x: C.W / 2 + px * H, y: C.oy + py * Mc * H };
    };
    const geo = (cd: Card, left: boolean) => {
      const P = anchor(cd, left);
      const ly = P.y - 50;
      const ex = left ? P.x - 50 : P.x + 50;
      const lx = left ? clamp(ex - 190, 230, 300) : clamp(ex + 190, 1140, 1245);
      return { P, ly, ex, lx, ok: left ? ex - lx > 70 : lx - ex > 70 };
    };
    const freeSlot = (s: Slot) => {
      s.card = null;
      s.g.classList.remove("on");
      s.g.classList.add("out");
      s.g.style.opacity = "0";
    };
    const updateLabels = () => {
      if (!C.labels) return;
      if (time >= nextLabel) {
        nextLabel = time + rnd(1.7, 3.4);
        const s = slots[labelSide];
        const left = labelSide === 0;
        labelSide = 1 - labelSide;
        if (!s.card) {
          const cand = cards
            .filter((cd) => { if (cd.labeled || (left ? cd.x >= 0 : cd.x <= 0) || cd.op <= 0.4 || cd.dip >= 0.05 || cd.k === s.last || cd.k === slots[left ? 1 : 0].card?.k) return false; const g = geo(cd, left); return g.ok && g.P.y > 60; })
            .sort((a, b) => a.age - b.age)[0];
          if (cand) {
            const tt = tRef.current.types[cand.k];
            cand.labeled = true;
            s.card = cand; s.t0 = time; s.out = false; s.pendingOn = true; s.last = cand.k;
            s.w.textContent = tt.w.toUpperCase();
            s.c.textContent = tt.c.toUpperCase();
            s.ico.setAttribute("d", ICON[cand.k]);
            const ww = left ? 0 : s.w.getComputedTextLength();
            s.ico.setAttribute("transform", `translate(${left ? 2 : -ww - 21} -21)`);
          }
        }
      }
      for (let i = 0; i < slots.length; i++) {
        const s = slots[i], cd = s.card;
        if (!cd) continue;
        if (!cards.includes(cd) || time - s.t0 > 3.3) { freeSlot(s); continue; }
        if (s.pendingOn) { s.pendingOn = false; s.g.classList.remove("out"); s.g.classList.add("on"); }
        if (!s.out && time - s.t0 > 2.9) { s.out = true; s.g.classList.add("out"); }
        const left = i === 0;
        const { P, ly, ex, lx } = geo(cd, left);
        s.lead.setAttribute("d", `M${lx.toFixed(1)} ${ly.toFixed(1)}H${ex.toFixed(1)}L${P.x.toFixed(1)} ${P.y.toFixed(1)}`);
        s.tag.setAttribute("transform", `translate(${lx.toFixed(1)} ${ly.toFixed(1)})`);
        s.g.style.opacity = String(Math.min(1, cd.op * 1.6).toFixed(3));
      }
    };

    // ---- simulation ----
    const step = (dt: number) => {
      time += dt;
      cardClock += dt;
      while (cardClock >= C.spawn) { cardClock -= C.spawn; spawnCard(cardClock); }
      moteClock += dt;
      while (moteClock >= MOTE_EVERY) { moteClock -= MOTE_EVERY; spawnMote(moteClock); }

      cards = cards.filter((cd) => {
        cd.age += dt;
        const l = cd.age / LIFE;
        const s = C.sFar + (C.sNear - C.sFar) * ease(Math.min(1, l));
        cd.y = Lf(s);
        cd.dip = clamp((s + dip0) / dipLen);
        const fade = 1 - Math.pow(1 - Math.min(1, l / 0.05), 3);
        cd.op = fade * Math.pow(1 - cd.dip, 1.2);
        if (!cd.dropped && cd.y >= sheetTop) { cd.dropped = true; drop(cd); }
        if (cd.dip >= 1 || l >= 1) { cd.el.remove(); return false; }
        return true;
      });
      motes = motes.filter((m) => {
        m.age += dt;
        if (m.age >= MOTE_LIFE) { m.el.remove(); return false; }
        return true;
      });
      off += vU * dt;
      fill();
      items = items.filter((it) => {
        if (Yi(it.u + off) - feedTop > feedH) { it.el.remove(); return false; }
        return true;
      });
    };

    const render = () => {
      for (const cd of cards) {
        const bob = Math.sin(0.4 * time + cd.ph) * 3;
        cd.el.style.transform = `translate3d(${cd.x.toFixed(1)}px,${(cd.y + bob).toFixed(1)}px,0) rotate(${cd.r}deg) scale(${C.cs},${(C.cs * cd.fy).toFixed(3)})`;
        cd.el.style.opacity = cd.op.toFixed(3);
      }
      for (const m of motes) {
        const l = m.age / MOTE_LIFE;
        const s = C.sFar - 20 + (C.sNear + 80 - C.sFar) * ease(l);
        m.el.style.transform = `translate3d(${m.x.toFixed(1)}px,${Lf(s).toFixed(1)}px,0)`;
        m.el.style.opacity = (0.85 * Math.min(1, l / 0.15) * Math.min(1, (1 - l) / 0.3)).toFixed(3);
      }
      for (const it of items) {
        const yT = Yi(it.u + off) - feedTop;
        const yB = Yi(it.u + it.h + off) - feedTop;
        it.el.style.transform = `translate3d(0,${yT.toFixed(1)}px,0) scaleY(${((yB - yT) / it.h).toFixed(3)})`;
        if (!it.on && yB >= scanLocal) { it.on = true; it.el.classList.add("on"); }
      }
      updateLabels();
    };

    // ---- layout + parallax ----
    let k = 1, px = 0, py = 0, tx = 0, ty = 0;
    const setScene = () => {
      scene.style.transform = `translate(-50%,-50%) scale(${k}) translate(${(px * 7).toFixed(2)}px,${(py * 3.5).toFixed(2)}px) rotateX(${(-py * 0.9).toFixed(3)}deg)`;
    };
    const setVw = () => wrap.style.setProperty("--sl-vw", `${document.documentElement.clientWidth}px`);
    setVw();
    window.addEventListener("resize", setVw);
    const ro = new ResizeObserver(() => { k = stage.clientWidth / C.W; setScene(); });
    ro.observe(stage);
    k = stage.clientWidth / C.W;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const b = stage.getBoundingClientRect();
      tx = clamp((e.clientX - b.left - b.width / 2) / (b.width / 2), -1, 1);
      ty = clamp((e.clientY - b.top - b.height / 2) / (b.height / 2), -1, 1);
    };
    const onLeave = () => { tx = 0; ty = 0; };
    if (C.labels && !reduce) {
      stage.addEventListener("pointermove", onMove, { passive: true });
      stage.addEventListener("pointerleave", onLeave);
    }

    // pre-warm: fill the feed, then run the sim so cards are spread along their path
    colTop.fill(U1 + 10);
    for (let i = 0; i < C.units; i++) colTop[i] += rnd(0, 30);
    fill();
    for (let i = 0; i < Math.round((LIFE * 0.62) / 0.1); i++) step(0.1);
    nextLabel = time + 0.8;
    render();
    setScene();

    let raf = 0, last = 0, visible = false;
    const frame = (now: number) => {
      const dt = last ? Math.min(0.1, (now - last) / 1000) : 0;
      last = now;
      if (C.labels) {
        const a = Math.min(1, 4 * dt);
        px += (tx - px) * a; py += (ty - py) * a;
        setScene();
      }
      step(dt);
      render();
      raf = requestAnimationFrame(frame);
    };
    const sync = () => {
      const run = visible && !document.hidden && !reduce;
      if (run && !raf) { last = 0; raf = requestAnimationFrame(frame); }
      if (!run && raf) { cancelAnimationFrame(raf); raf = 0; }
    };
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; sync(); }, { rootMargin: "80px 0px" });
    io.observe(wrap);
    document.addEventListener("visibilitychange", sync);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", sync);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", setVw);
      motesP.textContent = "";
      cardsP.textContent = "";
      feed.textContent = "";
      slots.forEach(freeSlot);
    };
  }, [mobile]);

  const C = mobile ? MOB : DESK;
  const vars = {
    "--E": `${C.E}px`, "--oy": `${C.oy}px`, "--tilt": `${C.tilt}deg`, "--sw": `${C.sheetW}px`, "--sh": `${C.sheetH}px`,
    "--gi": `${C.guide}px`, "--frost": `${C.frost}px`, width: C.W, height: C.H,
    transform: "translate(-50%,-50%)",
  } as React.CSSProperties;
  const s = t.strip;

  return (
    <section className={`sl${rtl ? " sl-rtl" : ""}`} aria-labelledby="sl-title">
      <div className="sl-head cy-keep">
        <p className="sl-eyebrow" dir="auto">{t.eyebrow}</p>
        <h3 id="sl-title" className="framer-text framer-styles-preset-iim6rc" dir="auto">{t.title}</h3>
        <p className="framer-text framer-styles-preset-1df5nos sl-body" dir="auto">{t.body}</p>
      </div>

      <div className={`sl-wrap cy-keep${mobile ? " sl-m" : ""}`} ref={wrapRef} dir="ltr">
        <div className="sl-grid" aria-hidden="true"><i /><i /><i /><i /></div>
        <div className="sl-stage" ref={stageRef} aria-hidden="true">
          <div className="sl-scene" ref={sceneRef} style={vars}>
            <div className="sl-layers">
              <div className="sl-cam"><div className="sl-plane" ref={motesRef} /></div>
              <div className="sl-cam"><div className="sl-plane" ref={cardsRef} /></div>
              <div className="sl-cam">
                <div className="sl-plane">
                  <div className="sl-sheet">
                    <i className="sl-glass" />
                    <i className="sl-wash" />
                    <div className="sl-feed" ref={feedRef} />
                    <i className="sl-scan" />
                    <i className="sl-veil" />
                    <i className="sl-rim" />
                    <i className="sl-guides" />
                  </div>
                </div>
              </div>
            </div>
            <svg className="sl-call" ref={svgRef} viewBox={`0 0 ${C.W} ${C.H}`} width={C.W} height={C.H}>
              {[0, 1].map((i) => (
                <g key={i} className={`sl-lab ${i ? "sl-lab-r" : "sl-lab-l"}`} style={{ opacity: 0 }}>
                  <g className="sl-lab-in">
                    <path className="sl-lead" pathLength={1} vectorEffect="non-scaling-stroke" d="M0 0" />
                    <g className="sl-tag">
                      <path className="sl-ico" fillRule="evenodd" d="" />
                      <text className="sl-w" x={i ? 0 : 23} y={-9} textAnchor={i ? "end" : "start"} />
                      <text className="sl-c" x={i ? 0 : 2} y={15} textAnchor={i ? "end" : "start"} />
                    </g>
                  </g>
                </g>
              ))}
            </svg>
          </div>
          <div className="sl-pb"><i /><i /><i /><i /><b /></div>
        </div>

        <div className="sl-strip">
          <div className="sl-cell sl-cell-a">
            <span dir="auto">{s.process}</span>
            <span dir="auto">{s.flow}</span>
          </div>
          <div className="sl-cell sl-cell-b"><span className="sl-ref" dir="auto">{s.ref}</span></div>
          <div className="sl-cell sl-cell-c">
            <span dir="auto">{s.cls}</span>
            <span dir="auto">{s.clsv}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
