/* eslint-disable */
/* Cystence dark mode for the Framer mirror.
   The design ships no dark tokens and most colours are hard-coded, so dark mode
   remaps each element's computed colours with inline !important overrides:
     - neutrals (whites, greys, ink) flip lightness onto a navy-tinted dark scale
     - dark brand colours used as text/icons lighten; as backgrounds lift to #004d77
     - pale tints become dark tints; yellow, green etc. stay exactly as they are
   Art that must keep its colours (tube SVGs, images) is left alone, so the
   navy/yellow brand stays exact. A MutationObserver re-maps what React changes.
   Toggle sits in the nav; switching plays a white flash burst from the button.
   Choice kept in localStorage("cy-theme"). Injected before </body>. */
import { uiLabels } from "@/config/uiLabels";

export function initDarkMode() {
  var KEY = "cy-theme", root = document.documentElement;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  var MOON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 1 1 9.8 3.5a6.8 6.8 0 0 0 10.7 10.7z"/></svg>';
  var SUN = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>';

  var btn = document.createElement("button");
  btn.type = "button"; btn.className = "cy-theme-toggle cy-ui";
  document.body.appendChild(btn);

  function isDark() { return root.classList.contains("cy-dark"); }
  function paint() {
    var d = isDark();
    btn.innerHTML = '<span class="cy-ic">' + (d ? SUN : MOON) + "</span>";
    btn.setAttribute("aria-label", d ? uiLabels(root.lang).toLight : uiLabels(root.lang).toDark);
    btn.setAttribute("aria-pressed", d ? "true" : "false");
    btn.title = btn.getAttribute("aria-label");
  }

  /* ---------- colour mapping ---------- */
  function toHsl(r, g, b) {
    var mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn, h = 0, s = 0;
    if (d) {
      s = d / (1 - Math.abs(2 * l - 1));
      h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
      h = (h * 60 + 360) % 360;
    }
    return [h, s, l, d];
  }
  function hsl(h, s, l, a) {
    s = Math.max(0, Math.min(1, s)); l = Math.max(0, Math.min(1, l));
    var c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs((h / 60) % 2 - 1)), m = l - c / 2, r, g, b;
    if (h < 60) { r = c; g = x; b = 0; } else if (h < 120) { r = x; g = c; b = 0; } else if (h < 180) { r = 0; g = c; b = x; }
    else if (h < 240) { r = 0; g = x; b = c; } else if (h < 300) { r = x; g = 0; b = c; } else { r = c; g = 0; b = x; }
    var v = [r + m, g + m, b + m].map(function (t) { return Math.round(t * 255); });
    return a < 1 ? "rgba(" + v.join(", ") + ", " + a + ")" : "rgb(" + v.join(", ") + ")";
  }
  var RGBA = /rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)/g;
  // kind: "bg" (backgrounds, gradients), "bd" (borders) or "fg" (text, icons, svg paint)
  function mapColor(r, g, b, a, kind) {
    var t = toHsl(r / 255, g / 255, b / 255), h = t[0], s = t[1], l = t[2], chroma = t[3];
    if (chroma < 0.12) { // neutral: flip lightness onto a navy-tinted dark scale
      // dark surfaces (code panels, badges) stay dark and light text on them stays light
      if (kind === "bg" && l < 0.25) return hsl(205, 0.22, Math.max(l, 0.08) + 0.05, a);
      if (kind === "fg" && l > 0.85) return null;
      // white page backgrounds become pure black, the same as the "Bring us your chaos" scene
      if (kind === "bg" && l > 0.985) return hsl(0, 0, 0, a);
      var L = 0.045 + 0.91 * (1 - l);
      return hsl(205, L < 0.5 ? 0.28 : 0.08, L, a);
    }
    if (kind === "fg") return l < 0.45 ? hsl(h, Math.min(s, 0.75), 0.72, a) : null;
    if (l > 0.82) return hsl(h, s * 0.55, 1 - l + 0.04, a);   // pale tint -> dark tint
    if (l < 0.22) return hsl(h, s, 0.24, a);                   // deep navy surface -> #004d77-ish
    return null;                                               // yellow, green, mid blues: unchanged
  }
  function mapValue(v, kind) {
    if (!v || v === "none" || v.indexOf("rgb") < 0) return null;
    var changed = false;
    var out = v.replace(RGBA, function (m, r, g, b, a) {
      var al = a == null ? 1 : a.slice(-1) === "%" ? parseFloat(a) / 100 : parseFloat(a);
      if (al === 0) return m;
      var n = mapColor(+r, +g, +b, al, kind);
      if (n) { changed = true; return n; }
      return m;
    });
    return changed ? out : null;
  }

  var PROPS = [ // [css property, computed key, kind]
    ["color", "color", "fg"], ["background-color", "backgroundColor", "bg"], ["background-image", "backgroundImage", "bg"],
    ["border-top-color", "borderTopColor", "bd"], ["border-right-color", "borderRightColor", "bd"],
    ["border-bottom-color", "borderBottomColor", "bd"], ["border-left-color", "borderLeftColor", "bd"],
    ["outline-color", "outlineColor", "bd"], ["fill", "fill", "fg"], ["stroke", "stroke", "fg"], ["stop-color", "stopColor", "fg"]
  ];
  var touched = new Map(); // el -> {prop: {orig, prio, out}}

  function skip(el) {
    return el.closest && (el.closest(".cy-keep") || el.closest(".cy-ui"));
  }
  var SKIP_TAGS = { IMG: 1, VIDEO: 1, CANVAS: 1, SCRIPT: 1, STYLE: 1, IFRAME: 1 };
  /* Remap a list of elements in three passes (read all, write all, read back) so the browser
     recalculates styles about twice in total instead of once per element; writing and reading
     element by element made a full-page pass take over a second. */
  function processList(list) {
    var jobs = [], i, j;
    for (i = 0; i < list.length; i++) { // pass 1: read
      var el = list[i];
      if (el.nodeType !== 1 || SKIP_TAGS[el.tagName]) continue;
      var cs = getComputedStyle(el), rec = touched.get(el), outs = null;
      for (j = 0; j < PROPS.length; j++) {
        var p = PROPS[j], cur = cs[p[1]], have = rec && rec[p[0]];
        if (have && cur === have.outComputed) continue; // still showing our value
        var out = mapValue(cur, p[2]);
        if (out) (outs || (outs = [])).push(p, out);
      }
      if (outs) jobs.push(el, outs);
    }
    for (i = 0; i < jobs.length; i += 2) { // pass 2: write
      var e = jobs[i], o = jobs[i + 1], r = touched.get(e);
      if (!r) { r = {}; touched.set(e, r); }
      for (j = 0; j < o.length; j += 2) {
        var name = o[j][0];
        if (!r[name]) r[name] = { orig: e.style.getPropertyValue(name), prio: e.style.getPropertyPriority(name) };
        e.style.setProperty(name, o[j + 1], "important");
      }
    }
    for (i = 0; i < jobs.length; i += 2) { // pass 3: remember what the browser now reports
      var c = getComputedStyle(jobs[i]), rr = touched.get(jobs[i]), oo = jobs[i + 1];
      for (j = 0; j < oo.length; j += 2) rr[oo[j][0]].outComputed = c[oo[j][1]];
    }
  }
  function processEl(el) {
    if (el.nodeType === 1 && !skip(el)) processList([el]);
  }
  function collect(node, list, hidden) {
    // walk the subtree, leaving out .cy-keep / .cy-ui branches entirely; breakpoint variants that
    // are hidden at this screen size go to `hidden` (when given) so they can be done after the swap
    var w = document.createTreeWalker(node, NodeFilter.SHOW_ELEMENT, {
      acceptNode: function (n) {
        var cl = n.classList;
        if (!cl) return NodeFilter.FILTER_ACCEPT;
        if (cl.contains("cy-keep") || cl.contains("cy-ui")) return NodeFilter.FILTER_REJECT;
        if (hidden && cl.contains("ssr-variant") && getComputedStyle(n).display === "none") { hidden.push(n); return NodeFilter.FILTER_REJECT; }
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    while (w.nextNode()) list.push(w.currentNode);
  }
  var lazy = 0;
  function processTree(node) {
    if (node.nodeType !== 1 || skip(node)) return;
    var list = [node], hidden = [];
    collect(node, list, hidden);
    processList(list);
    if (!hidden.length) return;
    // the hidden variants only show after a resize; theme them in small chunks once the swap has painted
    var run = ++lazy, i = 0;
    (function next() {
      if (run !== lazy || !isDark()) return;
      var end = performance.now() + 12;
      while (i < hidden.length && performance.now() < end) {
        var sub = [hidden[i]]; collect(hidden[i], sub, null); processList(sub); i++;
      }
      if (i < hidden.length) setTimeout(next, 16);
    })();
  }
  function restoreAll() {
    touched.forEach(function (rec, el) {
      for (var p in rec) {
        if (rec[p].orig) el.style.setProperty(p, rec[p].orig, rec[p].prio); else el.style.removeProperty(p);
      }
    });
    touched.clear();
  }

  var mo = new MutationObserver(function (records) {
    if (!isDark()) return;
    var seen = new Set();
    for (var i = 0; i < records.length; i++) {
      var r = records[i];
      if (r.type === "childList") r.addedNodes.forEach(function (n) { if (n.nodeType === 1 && !seen.has(n)) { seen.add(n); processTree(n); } });
      else if (!seen.has(r.target)) { seen.add(r.target); processEl(r.target); }
    }
    mo.takeRecords(); // drop the records our own writes just made
  });
  function watch(on) {
    if (on) mo.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["style", "class"] });
    else mo.disconnect();
  }

  // art that keeps real colours: tube SVGs (use.tx) and large navy-stroked SVGs
  // art can mount after a remap pass (client-only components): undo what was remapped inside it
  function unmapIn(svg) {
    touched.forEach(function (rec, el) {
      if (!svg.contains(el)) return;
      for (var p in rec) { if (rec[p].orig) el.style.setProperty(p, rec[p].orig, rec[p].prio); else el.style.removeProperty(p); }
      touched.delete(el);
    });
  }
  function keep(svg) {
    if (svg.classList.contains("cy-keep")) return;
    svg.classList.add("cy-keep");
    unmapIn(svg);
  }
  function keepArt() {
    /* homepage "system" diagram: themed by its own dark CSS (darkmode.css), not remapped */
    var ds = document.querySelectorAll(".ds-desk, .ds-mob");
    for (var d = 0; d < ds.length; d++) keep(ds[d]);
    var uses = document.querySelectorAll("svg use.tx");
    for (var i = 0; i < uses.length; i++) {
      var s = uses[i].ownerSVGElement;
      while (s && s.ownerSVGElement) s = s.ownerSVGElement;
      if (s) keep(s);
    }
    var svgs = document.querySelectorAll("svg:not(.cy-keep):not([data-cy-checked])");
    for (var j = 0; j < svgs.length; j++) {
      var sv = svgs[j], r = sv.getBoundingClientRect();
      if (r.width < 380 || r.height < 240) continue;
      if (sv.closest(".cy-keep")) continue; // themed by its own CSS
      sv.setAttribute("data-cy-checked", "");
      var mapped = false; touched.forEach(function (rec, el) { if (sv.contains(el)) mapped = true; });
      if (mapped) unmapIn(sv); // judge the art by its real colours
      var navy = 0, kids = sv.querySelectorAll("path, use, line, circle, ellipse");
      for (var k = 0; k < kids.length && navy < 3; k++) {
        var m = /rgb\((\d+), (\d+), (\d+)\)/.exec(getComputedStyle(kids[k]).stroke || "");
        if (m && +m[1] < 40 && +m[3] > 45 && +m[3] > +m[1] + 30) navy++;
      }
      if (navy >= 3) keep(sv); else if (mapped && isDark()) processTree(sv);
    }
  }

  /* ---------- nav placement ---------- */
  function anchor() {
    var langs = document.querySelectorAll(".cy-lang-nav"); // navbar language pill: sit left of it
    for (var j = 0; j < langs.length; j++) {
      var lr = langs[j].getBoundingClientRect();
      if (lr.width > 0 && lr.top >= 0 && lr.bottom <= 90) return langs[j];
    }
    var links = document.querySelectorAll("a, button"), best = null;
    for (var i = 0; i < links.length; i++) {
      var el = links[i]; if (el === btn) continue;
      var r = el.getBoundingClientRect();
      if (r.top < 0 || r.bottom > 90 || r.width === 0 || r.height === 0) continue;
      var t = (el.textContent || "").trim();
      if (t === "Login") return el;
      /* match the demo link by its href, not its text, so translated navs (ur, ar, fr) still find it */
      var demo = t === "Get a demo" || /\/demo\/?$/.test(el.getAttribute("href") || "");
      if (demo && (!best || r.left < best.getBoundingClientRect().left)) best = el;
    }
    return best;
  }
  function place() {
    var a = anchor();
    if (!a) { btn.style.display = "none"; return; }
    var r = a.getBoundingClientRect();
    btn.style.display = "";
    btn.style.top = Math.round(r.top + r.height / 2 - 17) + "px";
    /* RTL pages mirror the nav: the toggle sits on the pill's right (its "before" side) */
    var rtl = getComputedStyle(a.parentElement || a).direction === "rtl";
    btn.style.left = Math.round(rtl ? r.right + 14 : r.left - 34 - 14) + "px";
  }
  var queued = false;
  function schedule() { if (!queued) { queued = true; requestAnimationFrame(function () { queued = false; place(); }); } }
  addEventListener("resize", schedule); addEventListener("scroll", schedule, { passive: true });
  var tickId = setInterval(function () { place(); keepArt(); }, 800);

  function setTheme(dark) {
    root.classList.toggle("cy-dark", dark);
    try { localStorage.setItem(KEY, dark ? "dark" : "light"); } catch (e) {}
    if (dark) { keepArt(); processTree(document.body); watch(true); root.classList.add("cy-ready"); }
    else { watch(false); restoreAll(); }
    paint();
  }

  /* ---------- white flash ---------- */
  var busy = false;
  btn.addEventListener("click", function () {
    if (busy) return; busy = true;
    var next = !isDark();
    var r = btn.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    var f = document.createElement("div"); f.className = "cy-flash cy-ui";
    f.style.setProperty("--x", x + "px"); f.style.setProperty("--y", y + "px");
    document.body.appendChild(f);
    btn.classList.add("cy-spin");
    var end = function () { f.remove(); btn.classList.remove("cy-spin"); busy = false; };
    if (reduce || !f.animate) {
      setTheme(next);
      if (!f.animate) return end();
      f.animate([{ opacity: 0.9 }, { opacity: 0 }], { duration: 220 }).onfinish = end;
      return;
    }
    f.animate(
      [{ clipPath: "circle(0px at " + x + "px " + y + "px)", opacity: 1 },
       { clipPath: "circle(150vmax at " + x + "px " + y + "px)", opacity: 1 }],
      { duration: 200, easing: "cubic-bezier(.6,.05,.2,1)", fill: "forwards" }
    ).onfinish = function () {
      setTheme(next); // swap happens under full white
      f.animate([{ opacity: 1, filter: "brightness(1.15)" }, { opacity: 0, filter: "brightness(1)" }],
        { duration: 240, easing: "ease-out", fill: "forwards" }).onfinish = end;
    };
  });

  var timers = [];
  paint(); place();
  if (isDark()) { // saved choice: early script already set the class
    var go = function () { keepArt(); processTree(document.body); watch(true); root.classList.add("cy-ready"); };
    timers.push(setTimeout(go, 50));
    timers.push(setTimeout(function () { keepArt(); processTree(document.body); }, 1500)); // after hydration
  }
  /* Switching language re-renders <html lang dir> in the [lang] root layout, and React
     resets its className, dropping cy-dark. Put the saved choice back when that happens. */
  var htmlMo = new MutationObserver(function () {
    var want = false;
    try { want = localStorage.getItem(KEY) === "dark"; } catch (e) {}
    if (!want || isDark()) return;
    root.classList.add("cy-dark", "cy-ready");
    keepArt(); processTree(document.body); watch(true); paint();
    timers.push(setTimeout(function () { if (isDark()) { keepArt(); processTree(document.body); } }, 600));
  });
  htmlMo.observe(root, { attributes: true, attributeFilter: ["class"] });
  return function () {
    // undo everything so a re-init (React dev double effect) starts from the light colours
    timers.forEach(clearTimeout); clearInterval(tickId); htmlMo.disconnect(); watch(false); restoreAll();
    removeEventListener("resize", schedule); removeEventListener("scroll", schedule);
    btn.remove();
  };
}
