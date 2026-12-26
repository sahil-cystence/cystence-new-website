/* eslint-disable */
/* Cystence homepage hero: a racetrack loop of ticks. Coloured signal ticks flow along it and
 * fill the bottom straight up to the active stage (Record, Sync, Analyze, Grow). Each stage has a
 * live product window (charts revealed by a sweep, rows and points streaming, a cursor that clicks).
 * On load the loop draws itself on, the headline rises with a gleam and the panels fly in.
 * Design space is 1440 x 1211, scaled to fit. */
export function initHero(root, t, ui) {
  if (!root) return function () {};
  var disposed = false, introTimers = [];
  var html = document.documentElement;
  var cv = root.querySelector(".h0-track");
  var ctx = cv.getContext("2d");
  var nodes = [].slice.call(root.querySelectorAll(".h0-node"));
  var sets = [].slice.call(root.querySelectorAll(".h0-set"));
  var drop = root.querySelector(".h0-drop");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- track ---------------- */
  var XL = 250, XR = 1194, CY = 324, R = 216, TOP = CY - R, BOT = CY + R;
  var S1 = XR - XL, S2 = S1 + Math.PI * R, S3 = S2 + (XR - XL), L = S3 + Math.PI * R;
  var NX = nodes.map(function (n) { return parseFloat(n.style.left); });
  var NS = NX.map(function (x) { return S2 + (x - XL); });
  var S_START = S1 - 140;

  function at(s, out) {
    s = ((s % L) + L) % L;
    if (s < S1) { out.x = XR - s; out.y = TOP; out.nx = 0; out.ny = 1; }
    else if (s < S2) { var a = (s - S1) / R, f = -Math.PI / 2 - a; out.nx = Math.cos(f); out.ny = Math.sin(f); out.x = XL + R * out.nx; out.y = CY + R * out.ny; }
    else if (s < S3) { out.x = XL + (s - S2); out.y = BOT; out.nx = 0; out.ny = 1; }
    else { var b = (s - S3) / R, g = Math.PI / 2 - b; out.nx = Math.cos(g); out.ny = Math.sin(g); out.x = XR + R * out.nx; out.y = CY + R * out.ny; }
    return out;
  }
  var seed = 1440;
  function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }

  function palette() {
    return html.classList.contains("cy-dark")
      ? { rail: "rgba(214,229,238,0.12)", grey: "#d6e5ee", greyA: 0.32, c: ["#7cc4ea", "#7cc4ea", "#9fd8f2", "#f5b800", "#ffd766", "#ffffff", "#3f8fbf", "#9fe3c2"] }
      : { rail: "rgba(0,34,51,0.10)", grey: "#7d909c", greyA: 0.45, c: ["#004d77", "#004d77", "#1d6d99", "#4fa3d1", "#f5b800", "#f5b800", "#002233", "#2bb39a"] };
  }
  var base = [];
  for (var s0 = 6; s0 < L; s0 += 16 + rnd() * 46) {
    if (!NS.some(function (ns) { return Math.abs(s0 - ns) < 34; })) base.push({ s: s0, len: rnd() < 0.25 ? 9 : 14 });
  }
  var DENSE_LEN = 2000, dense = [];
  for (var d = 0; d < DENSE_LEN;) {
    var burst = 4 + (rnd() * 18) | 0;
    for (var k = 0; k < burst && d < DENSE_LEN; k++) { dense.push({ o: d, len: 9 + rnd() * 8, w: 1 + rnd() * 1.4, ci: (rnd() * 8) | 0, a: 0.55 + rnd() * 0.45 }); d += 2.6 + rnd() * 4.2; }
    d += 6 + rnd() * 22;
  }
  var sparse = [];
  for (var e = 0; e < L; e += 40 + rnd() * 140) sparse.push({ o: e, len: 10 + rnd() * 6, ci: (rnd() * 8) | 0 });

  /* ---------------- stage state ---------------- */
  var active = -1, front = S_START, frontFrom = S_START, frontTo = S_START, frontT0 = 0, FRONT_DUR = 900;
  var auto = true, resumeAt = 0, nextAt = Infinity, STAGE_MS = 6500;
  var introT0 = 0, INTRO_SWEEP = 1700, introDone = reduce;

  function setStage(i, now) {
    var prev = active;
    active = i;
    nodes.forEach(function (n, j) { n.classList.toggle("is-on", j === i); n.setAttribute("aria-selected", j === i ? "true" : "false"); });
    sets.forEach(function (st, j) {
      clearTimeout(st._out);
      st.classList.remove("is-on", "is-out");
      if (j === i) { void st.offsetWidth; st.classList.add("is-on"); }
      else if (j === prev && !reduce) { st.classList.add("is-out"); st._out = setTimeout(function () { st.classList.remove("is-out"); }, 280); }
    });
    drop.style.left = NX[i] + "px";
    frontFrom = front; frontTo = NS[i]; frontT0 = now; FRONT_DUR = frontTo < frontFrom ? 700 : 950;
    nextAt = now + STAGE_MS;
    if (prev !== i) startPanel(i);
  }
  nodes.forEach(function (n, j) {
    n.addEventListener("click", function () { var now = performance.now(); setStage(j, now); auto = false; resumeAt = now + 14000; });
  });

  /* ---------------- scaling ---------------- */
  var scale = 1, dpr = 1, mobile = false;
  function fit() {
    var w = root.clientWidth;
    mobile = window.matchMedia("(max-width: 819px)").matches;
    if (mobile) { root.style.setProperty("--h0-m", Math.min(1, (w - 40) / 856).toFixed(4)); root.style.removeProperty("--h0-s"); root.style.height = ""; return; }
    scale = Math.min(1, w / 1440);
    root.style.setProperty("--h0-s", scale.toFixed(4));
    root.style.height = Math.round(1211 * scale) + "px";
    dpr = Math.min(window.devicePixelRatio || 1, 2) * scale;
    cv.width = Math.round(1440 * dpr); cv.height = Math.round(660 * dpr);
  }

  var P = { x: 0, y: 0, nx: 0, ny: 0 };
  function tick(p, len, w, color, alpha) {
    ctx.globalAlpha = alpha; ctx.strokeStyle = color; ctx.lineWidth = w;
    ctx.beginPath(); ctx.moveTo(p.x - p.nx * len / 2, p.y - p.ny * len / 2); ctx.lineTo(p.x + p.nx * len / 2, p.y + p.ny * len / 2); ctx.stroke();
  }
  var ease = function (t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  var outExpo = function (t) { return t >= 1 ? 1 : 1 - Math.pow(2, -10 * t); };
  function nearNode(s) { for (var i = 0; i < NS.length; i++) if (Math.abs(s - NS[i]) < 32) return true; return false; }

  function draw(now) {
    if (mobile) return;
    var pal = palette(), t = now / 1000;
    var k = Math.min(1, (now - frontT0) / FRONT_DUR);
    front = frontFrom + (frontTo - frontFrom) * ease(k);
    // intro: the loop draws itself on from the top-left, all the way round
    var rev = introDone ? 1 : outExpo(Math.max(0, (now - introT0) / INTRO_SWEEP));
    var revS = rev * L; // distance revealed, measured from S_START going forward
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, 1440, 660);
    ctx.lineCap = "butt";
    ctx.save();
    ctx.globalAlpha = rev; ctx.strokeStyle = pal.rail; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(XR, TOP); ctx.lineTo(XL, TOP); ctx.arc(XL, CY, R, -Math.PI / 2, Math.PI / 2, true); ctx.lineTo(XR, BOT); ctx.arc(XR, CY, R, Math.PI / 2, -Math.PI / 2, true); ctx.stroke();
    ctx.restore();
    for (var i = 0; i < base.length; i++) {
      var b = base[i], rel = ((b.s - S_START) % L + L) % L;
      if (rel > revS) continue;
      var pop = Math.min(1, (revS - rel) / 80);
      tick(at(b.s, P), b.len * (0.4 + 0.6 * pop), 1, pal.grey, pal.greyA * pop);
    }
    // comet head during the intro
    if (!introDone && rev < 1) {
      for (var h = 0; h < 26; h++) {
        var hs = S_START + revS - h * 5;
        if (hs < S_START) break;
        tick(at(hs, P), 18 - h * 0.35, 2.2, h < 6 ? "#f5b800" : pal.c[h % pal.c.length], (1 - h / 26) * 0.95);
      }
    }
    // dense signal region S_START..front
    var span = front - S_START, v = reduce ? 0 : 46;
    for (var j = 0; j < dense.length; j++) {
      var q = dense[j], pos = (q.o + t * v) % DENSE_LEN;
      if (pos > span) continue;
      var s = S_START + pos;
      if (nearNode(s)) continue;
      var fade = Math.min(1, pos / 60, (span - pos) / 30);
      tick(at(s, P), q.len, q.w, pal.c[q.ci], q.a * fade);
    }
    if (rev > 0.6) {
      var sa = Math.min(1, (rev - 0.6) / 0.4);
      for (var m = 0; m < sparse.length; m++) {
        var r = sparse[m], sp = (r.o + t * v * 1.4) % L;
        if ((sp >= S_START && sp <= front) || nearNode(sp)) continue;
        tick(at(sp, P), r.len, 1.6, pal.c[r.ci], 0.85 * sa);
      }
    }
    ctx.globalAlpha = 1;
  }

  /* ---------------- panel motion ----------------
   * Each stage set runs one scripted pass: the window settles, charts are revealed by a left-to-right
   * sweep (alert bands light up as the sweep reaches them), rows and points keep streaming, and a
   * cursor moves to and clicks one thing. Every timer/frame is tied to `gen`, so switching stage
   * cancels the previous pass. */
  var timers = [], gen = 0, uid = 0;
  function later(fn, ms) { var g = gen; timers.push(setTimeout(function () { if (g === gen) fn(); }, reduce ? 0 : ms)); }
  function every(fn, ms) { if (!reduce) timers.push(setInterval(fn, ms)); }
  function clearPanel() { gen++; timers.forEach(function (id) { clearTimeout(id); clearInterval(id); }); timers = []; }
  var easeIO = function (t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  var easeOut = function (t) { return 1 - Math.pow(1 - t, 3); };
  // tween(ms, fn(k)) with k eased 0..1; cancelled by a stage change; instant under reduced motion
  function tween(ms, fn, delay, ez) {
    var g = gen;
    later(function () {
      if (reduce) { fn(1); return; }
      var t0 = performance.now();
      (function step() {
        if (g !== gen) return;
        var k = Math.min(1, (performance.now() - t0) / ms);
        fn((ez || easeIO)(k));
        if (k < 1) requestAnimationFrame(step);
      })();
    }, delay || 0);
  }
  function fmt(n, dec) { return n.toLocaleString("en-US", { minimumFractionDigits: dec || 0, maximumFractionDigits: dec || 0 }); }
  function countUp(el, to, ms, delay) {
    var dec = +(el.dataset.dec || 0), pre = el.dataset.pre || "", suf = el.dataset.suf || "";
    var from = el._v || 0; el._v = to;
    tween(ms, function (k) { el.textContent = pre + fmt(from + (to - from) * k, dec) + suf; }, delay, easeOut);
  }
  function typeText(el, text, delay, speed) {
    el.textContent = ""; el.classList.add("typing");
    if (reduce) { el.textContent = text; el.classList.remove("typing"); return; }
    later(function () {
      var i = 0, g = gen;
      var id = setInterval(function () {
        if (g !== gen) { clearInterval(id); return; }
        i++; el.textContent = text.slice(0, i);
        if (i >= text.length) { clearInterval(id); later(function () { el.classList.remove("typing"); }, 900); }
      }, speed || 55);
      timers.push(id);
    }, delay || 0);
  }

  /* ---- svg helpers ---- */
  var SVGNS = "http://www.w3.org/2000/svg";
  function mk(tag, attrs, parent) { var e = document.createElementNS(SVGNS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; }
  function txt(parent, x, y, s, anchor, cls) { var t = mk("text", { x: x, y: y, "text-anchor": anchor || "middle", class: cls || "ux-ax" }, parent); t.textContent = s; return t; }
  function r1(v) { return Math.round(v * 10) / 10; }
  // axes + gridlines + a clipped plot group; returns scales
  function frame(svg, o) {
    svg.innerHTML = "";
    var W = +svg.getAttribute("width"), H = +svg.getAttribute("height");
    var L = o.l || 28, R = o.r || 4, T = 5, B = o.b == null ? 12 : o.b, pw = W - L - R, ph = H - T - B, id = "h0c" + (++uid);
    var defs = mk("defs", {}, svg);
    var clip = mk("rect", { x: 0, y: -10, width: 0, height: H + 20 }, mk("clipPath", { id: id }, defs));
    var c = { svg: svg, W: W, H: H, L: L, R: R, T: T, pw: pw, ph: ph, defs: defs, clip: clip, id: id, bands: [] };
    c.sy = function (v) { return T + ph - (v - o.y0) / (o.y1 - o.y0) * ph; };
    c.sx = function (f) { return L + f * pw; };
    var g = mk("g", { class: "ux-grid" }, svg);
    (o.yt || []).forEach(function (v, i) {
      var y = Math.round(c.sy(v)) + 0.5;
      mk("line", { x1: L, x2: W - R, y1: y, y2: y, class: i === 0 ? "base" : "" }, g);
      if (o.yf) txt(svg, L - 5, y + 2.6, o.yf(v), "end");
    });
    (o.xt || []).forEach(function (p) { txt(svg, c.sx(p[0]), H - 2, p[1]); });
    c.under = mk("g", {}, svg);
    c.plot = mk("g", { "clip-path": "url(#" + id + ")" }, svg);
    c.over = mk("g", {}, svg);
    return c;
  }
  function pts(c, data, n) { n = n || data.length; return data.map(function (v, i) { return [r1(c.sx(i / (n - 1))), r1(c.sy(v))]; }); }
  function pathOf(p) { return p.map(function (q, i) { return (i ? "L" : "M") + q[0] + " " + q[1]; }).join(" "); }
  function line(c, p, cls, dots) {
    mk("path", { d: pathOf(p), class: "ux-line " + (cls || "") }, c.plot);
    if (dots) p.forEach(function (q) { mk("circle", { cx: q[0], cy: q[1], r: 1.5, class: "ux-pt" }, c.plot); });
  }
  function area(c, p, color) {
    var gid = c.id + "g", lg = mk("linearGradient", { id: gid, x1: 0, x2: 0, y1: 0, y2: 1 }, c.defs);
    mk("stop", { offset: 0, "stop-color": color, "stop-opacity": 0.16 }, lg); mk("stop", { offset: 1, "stop-color": color, "stop-opacity": 0 }, lg);
    var base = r1(c.T + c.ph);
    mk("path", { d: pathOf(p) + " L" + p[p.length - 1][0] + " " + base + " L" + p[0][0] + " " + base + "Z", fill: "url(#" + gid + ")", class: "ux-area" }, c.plot);
  }
  function threshold(c, v, cls) { var y = Math.round(c.sy(v)) + 0.5; mk("line", { x1: c.L, x2: c.W - c.R, y1: y, y2: y, class: "ux-th " + cls }, c.under); }
  // shaded alert band between two x fractions, with a small tag; lights up when the sweep passes x0
  function band(c, f0, f1, label, amber) {
    var x0 = r1(c.sx(f0)), x1 = r1(c.sx(f1)), g = mk("g", { class: "ux-band" + (amber ? " amb" : "") }, c.under);
    mk("rect", { x: x0, y: c.T, width: x1 - x0, height: c.ph }, g);
    mk("line", { x1: Math.round(x0) + 0.5, x2: Math.round(x0) + 0.5, y1: c.T, y2: c.T + c.ph }, g);
    if (label) {
      var tg = mk("g", { class: "ux-tag" }, g), w = label.length * 4.1 + 12;
      mk("rect", { x: x0 + 3, y: c.T + 2, width: w, height: 12, rx: 3 }, tg);
      txt(tg, x0 + 9, c.T + 10.6, label, "start", "");
    }
    c.bands.push({ x: x0, g: g });
    return g;
  }
  // reveal the clipped plot from left to right up to fraction `to`
  function sweep(c, ms, delay, to) {
    var target = c.L + (to == null ? 1 : to) * c.pw + 6, from = +c.clip.getAttribute("width");
    tween(ms, function (k) {
      var w = from + (target - from) * k;
      c.clip.setAttribute("width", w);
      c.bands.forEach(function (b) { if (w >= b.x) b.g.classList.add("on"); });
    }, delay);
  }
  function spark(svg, data) {
    svg.innerHTML = "";
    var W = +svg.getAttribute("width"), H = +svg.getAttribute("height"), mn = Math.min.apply(0, data), mx = Math.max.apply(0, data);
    var p = data.map(function (v, i) { return [r1(1 + i / (data.length - 1) * (W - 2)), r1(H - 2 - (v - mn) / (mx - mn || 1) * (H - 4))]; });
    mk("path", { d: pathOf(p) + " L" + (W - 1) + " " + H + " L1 " + H + "Z", class: "fill" }, svg);
    mk("path", { d: pathOf(p), pathLength: 1 }, svg);
  }
  function qr(box, seedN) {
    if (!box || box.firstChild) return;
    var s = seedN, n = 21, out = "";
    function r() { s = (s * 16807) % 2147483647; return s / 2147483647; }
    function finder(x, y) { return "M" + x + " " + y + "h7v7h-7z M" + (x + 1) + " " + (y + 1) + "v5h5v-5z M" + (x + 2) + " " + (y + 2) + "h3v3h-3z "; }
    for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) {
      if ((x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12)) continue;
      if (r() < 0.48) out += "M" + x + " " + y + "h1v1h-1z";
    }
    box.innerHTML = '<svg viewBox="0 0 21 21" shape-rendering="crispEdges"><path fill-rule="evenodd" fill="#0f2330" d="' + finder(0, 0) + finder(14, 0) + finder(0, 14) + out + '"/></svg>';
  }
  var SPARKS = [
    [8, 9, 8, 11, 10, 12, 13, 12, 15, 14, 17, 19], [3, 4, 4, 6, 5, 7, 8, 8, 9, 11, 10, 12], [5, 5, 6, 6, 6, 7, 7, 7, 8, 8, 8, 9], [20, 21, 20, 22, 21, 22, 23, 22, 23, 22, 23, 23],
    [4, 4, 4, 5, 5, 5, 5, 6, 6, 6, 6, 6], [14, 15, 15, 17, 16, 18, 19, 19, 21, 22, 23, 25], [22, 24, 23, 26, 27, 26, 29, 31, 30, 33, 36, 39], [60, 61, 63, 62, 65, 66, 68, 67, 69, 70, 71, 72],
    [5, 6, 6, 7, 7, 8, 9, 9, 10, 11], [6, 6, 7, 7, 8, 8, 8, 9, 9, 10], [5, 5, 6, 5, 6, 6, 7, 7, 7, 8], [4, 4, 5, 4, 5, 5, 5, 6, 6, 6], [0, 1, 1, 2, 3, 3, 4, 5, 6, 7]
  ];
  function sparks(set) { set.querySelectorAll(".js-spark").forEach(function (s) { spark(s, SPARKS[+s.dataset.k] || SPARKS[0]); }); }

  /* ---- cursor: JS-driven glide (so charts can follow it), click ring, hover states ---- */
  function cursor(set) {
    var el = set.querySelector(".h0-cursor"), x = 0, y = 0;
    function at(node, fx, fy) {
      var r = node.getBoundingClientRect(), sr = set.getBoundingClientRect(), k = sr.width / set.offsetWidth || 1;
      return [(r.left - sr.left) / k + r.width / k * fx, (r.top - sr.top) / k + r.height / k * fy];
    }
    if (reduce || mobile) return { at: at, show: function () {}, glide: function () {}, hide: function () {}, click: function (d, then) { if (then) later(then, d); } };
    function put(nx, ny) { x = nx; y = ny; el.style.transform = "translate3d(" + r1(x) + "px," + r1(y) + "px,0)"; }
    return {
      // position of a point inside `node`, in stage (1440) coordinates
      at: at,
      show: function (p, delay) { later(function () { put(p[0], p[1]); el.classList.add("on"); }, delay); },
      glide: function (p, ms, delay, onStep) {
        var g = gen;
        later(function () {
          var x0 = x, y0 = y, t0 = performance.now();
          (function step() {
            if (g !== gen) return;
            var k = Math.min(1, (performance.now() - t0) / ms), e = easeIO(k);
            // a slight arc reads as a hand, not a robot
            put(x0 + (p[0] - x0) * e, y0 + (p[1] - y0) * e - Math.sin(Math.PI * e) * Math.min(40, Math.abs(p[0] - x0) * 0.08));
            if (onStep) onStep(x, y);
            if (k < 1) requestAnimationFrame(step);
          })();
        }, delay);
      },
      click: function (delay, then) { later(function () { el.classList.remove("click"); void el.offsetWidth; el.classList.add("click"); if (then) then(); }, delay); later(function () { el.classList.remove("click"); }, delay + 520); },
      hide: function (delay) { later(function () { el.classList.remove("on"); }, delay); }
    };
  }
  function resetCursor(set) { var el = set.querySelector(".h0-cursor"); if (el) { el.classList.remove("on", "click"); } }
  function tickSteps(set, delay, gap) {
    var li = [].slice.call(set.querySelectorAll(".js-steps li"));
    li.forEach(function (l) { l.classList.remove("done", "cur"); });
    li.forEach(function (l, i) {
      later(function () { l.classList.add("cur"); }, delay + i * gap - gap * 0.6);
      later(function () { l.classList.remove("cur"); l.classList.add("done"); }, delay + i * gap);
    });
  }

  /* ---- data ---- */
  var CUSTOMERS = ["Ahsan Autos", "Millat Tractors", "Seven Star Agro", "Sanitrol", "Shaheen Energy", "RK Agro", "Mehran Industries", "VTR Gases", "Raja & Company", "Al-Noor Electronics"];
  var BRANCHES = [t.hyderabad, t.karachi, t.lahore, t.sukkur, t.multan];
  var invNo = 2040;
  function rowHTML(no, cust, br, items, amt, synced) {
    return '<span>INV-' + no + '</span><span>' + cust + '</span><span>' + br + '</span><span>' + items + '</span><b>Rs ' + fmt(amt) + '</b>' +
      (synced ? '<span class="ui-st ok">' + ui.synced + '</span>' : '<span class="ui-st wait">' + ui.syncing + '</span>');
  }
  function addRow(rows, no, cust, br, items, amt, hot) {
    var r = document.createElement("div"); r.className = "ui-row in" + (hot ? " is-new" : "");
    r.innerHTML = rowHTML(no, cust, br, items, amt, !hot);
    rows.insertBefore(r, rows.firstChild);
    while (rows.children.length > 12) rows.removeChild(rows.lastChild);
    return r;
  }
  function settleRow(r, delay) {
    later(function () { var st = r.querySelector(".ui-st"); st.className = "ui-st ok"; st.textContent = ui.synced; }, delay);
    later(function () { r.classList.remove("is-new"); }, delay + 700);
  }

  /* ---- charts per stage ---- */
  var CH = {
    sales: function (svg) {
      var d = [6, 9, 14, 12, 18, 22, 19, 26, 24, 29, 27, 33, 31, 35, 30, 34, 37, 33, 36];
      var c = frame(svg, { y0: 0, y1: 40, yt: [0, 10, 20, 30, 40], yf: function (v) { return v ? v + "k" : "0"; }, xt: [[0, "09:00"], [0.25, "11:00"], [0.5, "13:30"], [0.75, "16:00"], [1, "18:00"]] });
      threshold(c, 25, "a");
      var p = pts(c, d); area(c, p, "#004d77"); line(c, p, "", true);
      var now = mk("g", {}, c.over), nl = mk("line", { y1: c.T, y2: c.T + c.ph, class: "ux-now" }, now);
      var ring = mk("circle", { r: 2.5, class: "ux-pulse ring" }, now), dot = mk("circle", { r: 2.5, class: "ux-pulse" }, now);
      now.style.opacity = 0;
      c.live = function (i) { var q = p[i]; nl.setAttribute("x1", q[0] + 0.5); nl.setAttribute("x2", q[0] + 0.5); [ring, dot].forEach(function (e) { e.setAttribute("cx", q[0]); e.setAttribute("cy", q[1]); }); now.style.opacity = 1; };
      c.n = d.length;
      return c;
    },
    latency: function (svg) {
      var d = [0.42, 0.45, 0.4, 0.47, 0.44, 0.5, 0.46, 0.43, 0.48, 0.45, 0.52, 0.47, 0.44, 0.49, 0.46, 0.55, 0.72, 1.18, 1.46, 1.38, 1.12, 0.64, 0.5, 0.46, 0.43, 0.47, 0.42, 0.45, 0.41, 0.44];
      var c = frame(svg, { y0: 0, y1: 2.2, yt: [0, 0.5, 1, 1.5, 2], yf: function (v) { return v ? v + "s" : "0"; }, xt: [[0, "14:00"], [1 / 3, "14:10"], [2 / 3, "14:20"], [1, "14:30"]] });
      band(c, 16 / 29, 21 / 29, t.st.irisSlow, true);
      threshold(c, 1, "a"); threshold(c, 2, "r");
      var p = pts(c, d); area(c, p, "#004d77"); line(c, p, "", true);
      return c;
    },
    margin: function (svg) {
      var d = [31.2, 31.6, 31.4, 32.1, 31.8, 32.6, 32.3, 32.9, 32.7, 33.2, 33.0, 33.4, 32.1, 29.6, 29.1, 29.8, 31.4, 32.6, 33.1, 33.0, 33.5, 33.3, 33.8, 33.6, 34.0, 33.9, 34.3, 34.1, 34.5, 34.4];
      var c = frame(svg, { y0: 26, y1: 36, yt: [26, 28, 30, 32, 34, 36], yf: function (v) { return v + "%"; }, xt: [[0, "1 " + ui.nov], [7 / 29, "8 " + ui.nov], [14 / 29, "15 " + ui.nov], [21 / 29, "22 " + ui.nov], [1, "30 " + ui.nov]] });
      band(c, 11.6 / 29, 16.4 / 29, t.st.marginDip);
      threshold(c, 30, "a");
      var p = pts(c, d); area(c, p, "#004d77"); line(c, p, "", true);
      // pinned crosshair on the low point
      var q = p[14], g = mk("g", { class: "ux-cross" }, c.over);
      mk("line", { x1: q[0] + 0.5, x2: q[0] + 0.5, y1: c.T, y2: c.T + c.ph }, g); mk("circle", { cx: q[0], cy: q[1], r: 3 }, g);
      var tip = mk("g", { class: "ux-tip" }, c.over);
      mk("rect", { x: q[0] + 6, y: q[1] - 6, width: 78, height: 13, rx: 3 }, tip); txt(tip, q[0] + 11, q[1] + 3, "29.1% · 15 " + ui.nov, "start", "");
      c.pin = function () { g.classList.add("on"); tip.classList.add("on"); };
      return c;
    },
    scatter: function (svg) {
      var c = frame(svg, { y0: 0, y1: 50, yt: [0, 10, 20, 30, 40, 50], yf: function (v) { return v ? v + "%" : ""; }, xt: [[0, "1 " + ui.nov], [7 / 29, "8 " + ui.nov], [14 / 29, "15 " + ui.nov], [21 / 29, "22 " + ui.nov], [1, "30 " + ui.nov]] });
      var s = 77, cols = 44;
      function r() { s = (s * 16807) % 2147483647; return s / 2147483647; }
      for (var i = 0; i < cols; i++) {
        var x = r1(c.sx(i / (cols - 1))) - 2, inBand = i / (cols - 1) > 0.4 && i / (cols - 1) < 0.565;
        var n = 3 + ((r() * 5) | 0), used = {};
        for (var k = 0; k < n; k++) {
          var v = inBand && r() < 0.55 ? 3 + r() * 13 : 22 + r() * 22, row = Math.round(v / 3.6);
          if (used[row]) continue; used[row] = 1;
          var low = v < 16, fill = low ? "#d9483b" : (r() < 0.22 ? "#6aa9cf" : "#c3ccd3");
          mk("rect", { x: x, y: r1(c.sy(row * 3.6)) - 2, width: 4.4, height: 4.4, rx: 0.8, fill: fill }, c.plot);
        }
        // dense base row, like counts per day
        mk("rect", { x: x, y: r1(c.sy(0)) - 5, width: 4.4, height: 4.4, rx: 0.8, fill: inBand ? "#e7a39c" : "#9fb0bb" }, c.plot);
      }
      band(c, 0.4, 0.565, "");
      return c;
    },
    cogs: function (svg) {
      var c = frame(svg, { y0: 0, y1: 500, yt: [0, 250, 500], yf: function (v) { return v ? v + "k" : "0"; }, b: 2 });
      var s = 9, n = 30, bw = c.pw / n - 3;
      function r() { s = (s * 16807) % 2147483647; return s / 2147483647; }
      for (var i = 0; i < n; i++) {
        var goods = 210 + r() * 120, fr = (i >= 12 && i <= 15 ? 110 + r() * 60 : 25 + r() * 25), x = r1(c.L + i * (c.pw / n) + 1.5);
        var yg = c.sy(goods), yf = c.sy(goods + fr);
        mk("rect", { x: x, y: r1(yg), width: r1(bw), height: r1(c.sy(0) - yg), fill: "#6aa9cf", rx: 1 }, c.plot);
        mk("rect", { x: x, y: r1(yf), width: r1(bw), height: r1(yg - yf - 1), fill: i >= 12 && i <= 15 ? "#e7a39c" : "#c9d2d8", rx: 1 }, c.plot);
      }
      band(c, 12 / 30, 16 / 30, "");
      return c;
    },
    revenue: function (svg) {
      var cur = [1.05, 1.12, 1.18, 1.31, 1.27, 1.42, 1.5, 1.61, 1.72], fc = [1.72, 1.8, 1.89, 1.96, 2.05], last = [0.98, 1.0, 1.08, 1.06, 1.12, 1.18, 1.21, 1.26, 1.3, 1.34, 1.37, 1.41, 1.45];
      var c = frame(svg, { l: 34, y0: 0.6, y1: 2.4, yt: [0.6, 1.2, 1.8, 2.4], yf: function (v) { return "Rs " + v.toFixed(1) + "M"; }, xt: [[0, "W1"], [0.25, "W4"], [0.5, "W7"], [0.75, "W10"], [1, "W13"]] });
      var pl = pts(c, last, 13), pc = pts(c, cur, 13), pf = fc.map(function (v, i) { return [r1(c.sx((8 + i) / 12)), r1(c.sy(v))]; });
      var up = fc.map(function (v, i) { return [r1(c.sx((8 + i) / 12)), r1(c.sy(v + i * 0.06))]; }), dn = fc.map(function (v, i) { return [r1(c.sx((8 + i) / 12)), r1(c.sy(v - i * 0.07))]; }).reverse();
      mk("path", { d: pathOf(up.concat(dn)) + "Z", class: "ux-cone" }, c.plot);
      line(c, pl, "ghost"); area(c, pc, "#004d77"); line(c, pc, "", true); line(c, pf, "fc");
      c.p = pc; c.pf = pf;
      // crosshair that follows the cursor
      var g = mk("g", { class: "ux-cross" }, c.over), vl = mk("line", { y1: c.T, y2: c.T + c.ph }, g), dot = mk("circle", { r: 3 }, g);
      var tip = mk("g", { class: "ux-tip" }, c.over), tr = mk("rect", { width: 74, height: 13, rx: 3 }, tip), tt = txt(tip, 0, 0, "", "start", "");
      var all = cur.concat(fc.slice(1));
      c.hover = function (fx) {
        fx = Math.max(0, Math.min(1, fx)); var fi = fx * 12, i = Math.floor(Math.min(11.999, fi)), k = fi - i, v = all[i] + (all[i + 1] - all[i]) * k;
        var x = r1(c.sx(fx)), y = r1(c.sy(v));
        vl.setAttribute("x1", x + 0.5); vl.setAttribute("x2", x + 0.5); dot.setAttribute("cx", x); dot.setAttribute("cy", y);
        var tx = x + 7 + 74 > c.W ? x - 81 : x + 7;
        tr.setAttribute("x", tx); tr.setAttribute("y", y - 18); tt.setAttribute("x", tx + 5); tt.setAttribute("y", y - 8.7);
        tt.textContent = "W" + (Math.round(fi) + 1) + " · Rs " + v.toFixed(2) + "M";
        g.classList.add("on"); tip.classList.add("on");
      };
      return c;
    },
    forecast: function (svg) {
      var hist = [5.1, 5.4, 5.2, 5.9, 6.1, 5.8, 6.6, 6.9, 6.7, 7.4, 7.8], fc = [7.8, 8.1, 8.4, 8.6, 8.9, 9.1];
      var c = frame(svg, { l: 30, y0: 4, y1: 10, yt: [4, 6, 8, 10], yf: function (v) { return v + "M"; }, xt: [[0, "1 " + ui.dec], [0.33, "15 " + ui.dec], [0.62, "30 " + ui.dec], [1, "30 " + ui.jan]] });
      var n = hist.length + fc.length - 1, ph = hist.map(function (v, i) { return [r1(c.sx(i / (n - 1))), r1(c.sy(v))]; });
      var pf = fc.map(function (v, i) { return [r1(c.sx((hist.length - 1 + i) / (n - 1))), r1(c.sy(v))]; });
      var up = fc.map(function (v, i) { return [pf[i][0], r1(c.sy(v + i * 0.18))]; }), dn = fc.map(function (v, i) { return [pf[i][0], r1(c.sy(v - i * 0.2))]; }).reverse();
      mk("path", { d: pathOf(up.concat(dn)) + "Z", class: "ux-cone" }, c.plot);
      area(c, ph, "#004d77"); line(c, ph, "", true); line(c, pf, "fc");
      return c;
    }
  };
  // lanes: three branch rows of small squares that keep streaming in from the right
  function lanes(svg) {
    svg.innerHTML = "";
    var W = +svg.getAttribute("width"), H = +svg.getAttribute("height"), L = 64, step = 6, cols = Math.ceil((W - L) / step) + 1;
    var id = "h0c" + (++uid), defs = mk("defs", {}, svg);
    var clip = mk("rect", { x: L - 1, y: 0, width: 0, height: H }, mk("clipPath", { id: id }, defs));
    var names = [t.karachi, t.lahore, t.hyderabad], ys = [8, 26, 44];
    names.forEach(function (n, i) { txt(svg, 0, ys[i] + 3, n, "start"); mk("line", { x1: L, x2: W, y1: ys[i] + 0.5, y2: ys[i] + 0.5, stroke: "#eff2f5" }, svg); });
    var plot = mk("g", { "clip-path": "url(#" + id + ")" }, svg), g = mk("g", { class: "ux-scroll" }, plot);
    var s = 31, data = [];
    function r() { s = (s * 16807) % 2147483647; return s / 2147483647; }
    function col(i) { var spike = i > cols * 0.55 && i < cols * 0.72; return [r() < 0.9, r() < 0.55, r() < 0.5].map(function (on, k) { return on ? (spike && k === 0 && r() < 0.6 ? 2 : 1) : 0; }); }
    for (var i = 0; i < cols + 1; i++) data.push(col(i));
    function draw() {
      g.innerHTML = "";
      data.forEach(function (c, i) {
        c.forEach(function (v, k) { if (v) mk("rect", { x: L + i * step, y: ys[k] - 2.5, width: 4, height: 5, rx: 0.8, fill: v === 2 ? "#f5b800" : (k === 0 ? "#2bb39a" : "#7fcbb9") }, g); });
      });
    }
    draw();
    return {
      clip: clip, W: W, L: L,
      stream: function () {
        var g0 = gen, t0 = performance.now(), P = 520;
        (function f() {
          if (g0 !== gen) return;
          var k = (performance.now() - t0) / P;
          if (k >= 1) { t0 += P; k -= 1; data.shift(); var c2 = [r() < 0.92, r() < 0.55, r() < 0.5].map(function (on) { return on ? 1 : 0; }); data.push(c2); draw(); }
          g.setAttribute("transform", "translate(" + r1(-k * step) + " 0)");
          requestAnimationFrame(f);
        })();
      }
    };
  }

  /* ---- stage scripts ---- */
  var panels = [
    function record(set) {
      var cur = cursor(set);
      set.querySelectorAll(".js-count").forEach(function (el) { el._v = 0; countUp(el, +el.dataset.to, 1300, 300); });
      sparks(set);
      var ch = CH.sales(set.querySelector('[data-ch="sales"]'));
      sweep(ch, 1250, 320, 11 / (ch.n - 1));
      var live = 11;
      later(function () { ch.live(live); }, 1600);
      every(function () { if (live < ch.n - 1) { live++; sweep(ch, 600, 0, live / (ch.n - 1)); later(function () { ch.live(live); }, 620); } }, 2600);
      var rows = set.querySelector(".js-rows"); rows.innerHTML = "";
      var invCount = set.querySelector(".js-inv-count"), salesEl = set.querySelector('.js-count[data-to="284500"]'), sales = 284500, count = 126;
      for (var i = 0; i < 11; i++) {
        var r0 = addRow(rows, invNo - 11 + i, CUSTOMERS[(i * 3) % 10], BRANCHES[i % 5], 1 + (i * 3) % 5, 18000 + ((i * 37919) % 90000), false);
        r0.style.animationDelay = (0.62 - i * 0.03) + "s";
      }
      function bump(amt) { sales += amt; count++; countUp(salesEl, sales, 700); countUp(invCount, count, 500); }
      every(function () {
        invNo++; var amt = 9000 + Math.round(rnd() * 110000);
        settleRow(addRow(rows, invNo, CUSTOMERS[1 + ((rnd() * 9) | 0)], BRANCHES[(rnd() * 5) | 0], 1 + ((rnd() * 6) | 0), amt, true), 900);
        bump(amt);
      }, 2300);
      // the new-invoice card: type the customer, click "Issue & sync", the invoice syncs in the side panel
      var card = set.querySelector('[data-anim="invoice"]'), cust = card.querySelector(".js-type"), btn = card.querySelector(".js-issue");
      var sideNo = set.querySelector(".js-side-no"), sideSt = set.querySelector(".js-side-st"), fbrNo = set.querySelector(".js-fbrno");
      btn.classList.remove("done", "press");
      sideSt.className = "ui-st wait js-side-st"; sideSt.textContent = t.st.newChip;
      set.querySelectorAll(".js-steps li").forEach(function (l) { l.classList.remove("done", "cur"); });
      typeText(cust, cust.dataset.text, 650, 55);
      var pBtn = cur.at(btn, 0.62, 0.62);
      cur.show([pBtn[0] + 70, pBtn[1] + 60], 1350);
      cur.glide(pBtn, 750, 1400);
      cur.click(2250, function () { btn.classList.add("press"); });
      later(function () {
        btn.classList.remove("press"); btn.classList.add("done");
        invNo++; var no = invNo;
        var row = addRow(rows, no, cust.dataset.text, t.hyderabad, 3, 48200, true);
        sideNo.textContent = "INV-" + no; fbrNo.textContent = "1129847ZXQ" + no;
        sideSt.className = "ui-st wait js-side-st"; sideSt.textContent = ui.syncing;
        tickSteps(set, 150, 260);
        later(function () { sideSt.className = "ui-st ok js-side-st"; sideSt.textContent = ui.synced; }, 1000);
        settleRow(row, 1000);
        bump(48200);
      }, 2400);
      // stock alert lands, the cursor travels over to create the purchase order
      var meter = set.querySelector(".js-meter"), stock = set.querySelector(".js-stock"), po = set.querySelector(".um-b1");
      var stockText = stock._t || (stock._t = stock.textContent);
      meter.style.width = "24%"; meter.classList.remove("low"); stock.textContent = stockText.replace(/\d+/, "12"); po.classList.remove("done", "press");
      later(function () { meter.style.width = "16%"; meter.classList.add("low"); stock.textContent = stockText; }, 1300);
      var pPo = cur.at(po, 0.5, 0.6);
      cur.glide(pPo, 1150, 3500);
      cur.click(4750, function () { po.classList.add("press"); });
      later(function () { po.classList.remove("press"); po.classList.add("done"); }, 4880);
      cur.hide(5600);
    },
    function sync(set) {
      var cur = cursor(set);
      set.querySelectorAll(".js-count").forEach(function (el) { el._v = 0; countUp(el, +el.dataset.to, 1300, 300); });
      set.querySelectorAll(".js-lines > span").forEach(function (l, i) { l.style.animationDelay = (0.55 + i * 0.12) + "s"; });
      var ok = set.querySelector(".js-ok"); ok.classList.remove("on"); later(function () { ok.classList.add("on"); }, 1400);
      var ch = CH.latency(set.querySelector('[data-ch="latency"]')); sweep(ch, 1300, 320);
      var ln = lanes(set.querySelector('[data-ch="lanes"]'));
      tween(1300, function (k) { ln.clip.setAttribute("width", (ln.W - ln.L + 2) * k); }, 400);
      later(function () { ln.stream(); }, 1750);
      tickSteps(set, 700, 180);
      var log = set.querySelector(".js-log"); log.innerHTML = "";
      var fbr = set.querySelector(".js-fbr"), n = 1284, sec = 8, inv = 2041, paused = false;
      var AUTH = [t.karachi, t.karachi, t.karachi, t.lahore, t.hyderabad], SRC = [ui.store, ui.web, ui.mobile];
      function addLog(delay) {
        sec = (sec + 1 + ((rnd() * 9) | 0)) % 60; inv++;
        var a = AUTH[(rnd() * AUTH.length) | 0], r = document.createElement("div");
        r.className = "in"; if (delay) r.style.animationDelay = delay + "s";
        r.innerHTML = "<em>14:27:" + (sec < 10 ? "0" : "") + sec + "." + (100 + ((rnd() * 899) | 0)) + "</em><b>" + (rnd() < 0.6 ? "INV-" : "ORD-") + inv + "</b><span>" + SRC[(rnd() * 3) | 0] + "</span><span>" + a + '</span><span class="ui-st ok">' + ui.synced + ' · ' + (200 + ((rnd() * 500) | 0)) + " ms</span>";
        log.insertBefore(r, log.firstChild);
        while (log.children.length > 9) log.removeChild(log.lastChild);
        if (a === t.karachi) { n++; countUp(fbr, n, 400); }
      }
      for (var i = 0; i < 7; i++) addLog(0.75 - i * 0.04);
      every(function () { if (!paused) addLog(); }, 1150);
      // cursor opens the row menu and pulls up the sync record
      var menu = set.querySelector(".js-menu"), mi = menu.querySelector(".js-mi"), sideNo = set.querySelector(".js-side-no"), app = set.querySelector(".ui-app");
      menu.classList.remove("open"); mi.classList.remove("hover", "press");
      var target = null;
      later(function () {
        paused = true;
        target = log.children[2];
        var p = cur.at(target, 0.42, 0.55);
        cur.show([p[0] + 90, p[1] + 70], 0);
        cur.glide(p, 800, 40);
      }, 2300);
      later(function () { if (target) target.classList.add("hl"); }, 3000);
      cur.click(3250, function () {
        if (!target) return;
        var no = target.querySelector("b").textContent, p = cur.at(target, 0.42, 0.55), a0 = cur.at(app, 0, 0);
        menu.querySelector(".js-menu-no").textContent = no;
        var mt = Math.round(p[1] - a0[1] + 6); if (mt + 118 > 470) mt -= 124;
        menu.style.left = Math.round(p[0] - a0[0] + 4) + "px"; menu.style.top = mt + "px"; menu.style.transformOrigin = mt < p[1] - a0[1] ? "0 100%" : "0 0";
        menu.classList.add("open");
      });
      later(function () { cur.glide(cur.at(mi, 0.45, 0.55), 450, 0); }, 3600);
      later(function () { mi.classList.add("hover"); }, 3950);
      cur.click(4400, function () { mi.classList.add("press"); });
      later(function () {
        menu.classList.remove("open"); mi.classList.remove("hover", "press");
        if (target) { sideNo.textContent = target.querySelector("b").textContent; target.classList.remove("hl"); }
        tickSteps(set, 120, 140); paused = false;
      }, 4650);
      cur.hide(5300);
    },
    function analyze(set) {
      var cur = cursor(set);
      set.querySelectorAll(".js-count").forEach(function (el) { el._v = 0; countUp(el, +el.dataset.to, 1300, 300); });
      var m = CH.margin(set.querySelector('[data-ch="margin"]')); sweep(m, 1350, 320);
      var sc = CH.scatter(set.querySelector('[data-ch="scatter"]')); sweep(sc, 1350, 420);
      var cg = CH.cogs(set.querySelector('[data-ch="cogs"]')); sweep(cg, 1350, 520);
      later(function () { m.pin(); }, 1750);
      var q = set.querySelector(".js-q"), dots = set.querySelector(".ui-dots"), ans = set.querySelector(".ui-a .js-type"), after = set.querySelector(".js-after");
      var menu = set.querySelector(".js-menu"), mi = menu.querySelector(".js-mi");
      q.classList.remove("on"); dots.classList.remove("on"); after.classList.remove("on"); ans.textContent = ""; mi.classList.remove("hover", "press");
      var p = cur.at(mi, 0.55, 0.6);
      cur.show([p[0] + 40, p[1] + 110], 1250);
      cur.glide(p, 750, 1300);
      later(function () { mi.classList.add("hover"); }, 1950);
      cur.click(2350, function () { mi.classList.add("press"); });
      later(function () { mi.classList.remove("press"); q.classList.add("on"); }, 2550);
      later(function () { dots.classList.add("on"); }, 2850);
      later(function () { dots.classList.remove("on"); }, 3600);
      typeText(ans, ans.dataset.text, 3600, +ans.dataset.speed);
      later(function () { after.classList.add("on"); }, 3600 + ans.dataset.text.length * (+ans.dataset.speed) + 200);
      cur.hide(3300);
      if (reduce) { q.classList.add("on"); after.classList.add("on"); }
    },
    function grow(set) {
      var cur = cursor(set);
      set.querySelectorAll(".js-count").forEach(function (el) { el._v = 0; countUp(el, +el.dataset.to, 1400, 350); });
      sparks(set);
      var rv = CH.revenue(set.querySelector('[data-ch="revenue"]')); sweep(rv, 1350, 320);
      var fc = CH.forecast(set.querySelector('[data-ch="forecast"]')); sweep(fc, 1300, 600);
      var rows = [].slice.call(set.querySelectorAll(".js-br"));
      rows.forEach(function (r) { r.classList.remove("hl"); });
      var svg = set.querySelector('[data-ch="revenue"]');
      function follow(x) { rv.hover((x - cur.at(svg, 0, 0)[0] - rv.L) / rv.pw); }
      var p1 = cur.at(svg, 0.42, 0.7), p2 = cur.at(svg, 0.66, 0.55), p3 = cur.at(svg, 0.9, 0.5);
      cur.show([p1[0] - 40, p1[1] + 60], 1700);
      cur.glide(p1, 600, 1750, function (x) { follow(x); });
      cur.glide(p2, 900, 2500, function (x) { follow(x); });
      cur.glide(p3, 800, 3550, function (x) { follow(x); });
      var hy = rows[0], p4 = cur.at(hy, 0.3, 0.55);
      cur.glide(p4, 800, 4600);
      later(function () { hy.classList.add("hl"); }, 5350);
      cur.hide(6000);
    }
  ];
  function startPanel(i) {
    clearPanel();
    sets.forEach(function (st) { resetCursor(st); });
    qr(sets[i].querySelector(".ua-qr"), 7 + i);
    if (panels[i]) panels[i](sets[i]);
  }

  /* ---------------- main loop ---------------- */
  var raf = 0, running = false, visible = true;
  function loop(now) {
    if (auto && now >= nextAt) setStage((active + 1) % nodes.length, now);
    if (!auto && now >= resumeAt) { auto = true; nextAt = now + 1500; }
    if (!introDone && now - introT0 > INTRO_SWEEP + 300) introDone = true;
    draw(now);
    if (running) raf = requestAnimationFrame(loop);
  }
  function start() { if (running || !visible || document.hidden) return; running = true; raf = requestAnimationFrame(loop); }
  function stop() { running = false; cancelAnimationFrame(raf); }

  function begin() {
    fit();
    root.classList.remove("h0-pre");
    var now = performance.now();
    introT0 = now;
    if (reduce) { setStage(0, now); front = frontTo; draw(now); return; }
    html.classList.add("cy-h0-intro");
    // signals rush to the first stage once the loop is drawn, then the panels fly in
    introTimers.push(setTimeout(function () { setStage(0, performance.now()); }, 1350));
    introTimers.push(setTimeout(function () { html.classList.remove("cy-h0-intro"); }, 3200));
    start();
  }

  if (document.fonts && document.fonts.ready) {
    var go = false, kick = function () { if (!go && !disposed) { go = true; begin(); } };
    document.fonts.ready.then(kick); introTimers.push(setTimeout(kick, 1200));
  } else begin();

  var io = null;
  if ("IntersectionObserver" in window) { io = new IntersectionObserver(function (en) { visible = en[0].isIntersecting; visible ? start() : stop(); }); io.observe(root); }
  function onVis() { document.hidden ? stop() : start(); }
  function onResize() { fit(); draw(performance.now()); }
  document.addEventListener("visibilitychange", onVis);
  window.addEventListener("resize", onResize);
  return function () {
    disposed = true; stop(); clearPanel();
    introTimers.forEach(clearTimeout);
    if (io) io.disconnect();
    document.removeEventListener("visibilitychange", onVis);
    window.removeEventListener("resize", onResize);
    html.classList.remove("cy-h0-intro");
  };
}
