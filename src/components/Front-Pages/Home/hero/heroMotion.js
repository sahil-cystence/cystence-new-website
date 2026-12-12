/* eslint-disable */
/* Cystence homepage hero: a racetrack loop of ticks. Coloured signal ticks flow along it and
 * fill the bottom straight up to the active stage (Record, Sync, Analyze, Grow). Each stage has a
 * live product panel (rows streaming in, pipeline particles, charts drawing, AI typing, a cursor).
 * On load the loop draws itself on, the headline rises with a gleam and the panels fly in.
 * Design space is 1440 x 1211, scaled to fit. */
export function initHero(root) {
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
      st.classList.remove("is-on");
      if (j === i) { void st.offsetWidth; st.classList.add("is-on"); }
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

  /* ---------------- panel motion ---------------- */
  var timers = [];
  function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
  function every(fn, ms) { timers.push(setInterval(fn, ms)); }
  function clearPanel() { timers.forEach(function (id) { clearTimeout(id); clearInterval(id); }); timers = []; }
  function fmt(n, dec) { return n.toLocaleString("en-US", { minimumFractionDigits: dec || 0, maximumFractionDigits: dec || 0 }); }
  function countUp(el, to, ms, delay) {
    var dec = +(el.dataset.dec || 0), pre = el.dataset.pre || "", suf = el.dataset.suf || "";
    var from = el._v || 0; el._v = to;
    later(function () {
      var t0 = performance.now();
      (function step() {
        var k = Math.min(1, (performance.now() - t0) / ms), v = from + (to - from) * (1 - Math.pow(1 - k, 3));
        el.textContent = pre + fmt(v, dec) + suf;
        if (k < 1 && el.isConnected) requestAnimationFrame(step);
      })();
    }, delay || 0);
  }
  function typeText(el, text, delay, speed) {
    el.textContent = ""; el.classList.add("typing");
    later(function () {
      var i = 0;
      var id = setInterval(function () {
        i++; el.textContent = text.slice(0, i);
        if (i >= text.length) { clearInterval(id); later(function () { el.classList.remove("typing"); }, 900); }
      }, speed || 55);
      timers.push(id);
    }, delay || 0);
  }

  var CUSTOMERS = ["Ahsan Autos", "Millat Tractors", "Seven Star Agro", "Sanitrol", "Shaheen Energy", "RK Agro", "Mehran Industries", "VTR Gases", "Raja & Company", "Al-Noor Electronics"];
  var BRANCHES = ["Hyderabad", "Karachi", "Lahore", "Sukkur", "Multan"];
  var invNo = 2034;
  function rowHTML(no, cust, br, items, amt, synced) {
    return '<span>INV-' + no + '</span><span>' + cust + '</span><span>' + br + '</span><span>' + items + '</span><b>Rs ' + fmt(amt) + '</b>' +
      (synced ? '<span class="ui-st ok">Synced</span>' : '<span class="ui-st wait">Syncing</span>');
  }

  var panels = [
    function record(set) {
      set.querySelectorAll(".js-count").forEach(function (el) { el._v = 0; countUp(el, +el.dataset.to, 1400, 350); });
      var rows = set.querySelector(".js-rows"); rows.innerHTML = "";
      var invCount = set.querySelector(".js-inv-count"), salesEl = set.querySelector(".js-count[data-to='284500']");
      var sales = 284500, count = 126;
      for (var i = 0; i < 6; i++) {
        var r = document.createElement("div"); r.className = "ui-row"; r.style.animationDelay = (0.45 + i * 0.07) + "s";
        r.innerHTML = rowHTML(invNo - i, CUSTOMERS[i], BRANCHES[i % 5], 1 + (i * 3) % 5, 18000 + ((i * 37919) % 90000), true);
        rows.appendChild(r);
      }
      function addRow() {
        invNo++; count++;
        var amt = 9000 + Math.round(rnd() * 110000), cust = CUSTOMERS[(rnd() * CUSTOMERS.length) | 0];
        var r = document.createElement("div"); r.className = "ui-row is-new";
        r.innerHTML = rowHTML(invNo, cust, BRANCHES[(rnd() * 5) | 0], 1 + ((rnd() * 6) | 0), amt, false);
        rows.insertBefore(r, rows.firstChild);
        while (rows.children.length > 8) rows.removeChild(rows.lastChild);
        later(function () { var st = r.querySelector(".ui-st"); st.className = "ui-st ok"; st.textContent = "Synced"; r.classList.remove("is-new"); }, 1100);
        sales += amt; countUp(salesEl, sales, 700); countUp(invCount, count, 500);
      }
      later(function () { addRow(); every(addRow, 1500); }, 1400);
      // new-invoice card: type the customer, cursor clicks "Issue & sync"
      var card = set.querySelector('[data-anim="invoice"]'), cust = card.querySelector(".js-type"), btn = card.querySelector(".js-issue"), cur = card.querySelector(".ui-cursor");
      function issueLoop() {
        btn.classList.remove("done"); cur.style.transition = "none"; cur.style.opacity = "0"; cur.style.transform = "translate(40px, 60px)";
        typeText(cust, cust.dataset.text, 300, 60);
        later(function () { cur.style.transition = "transform 1s cubic-bezier(.65,0,.35,1), opacity .3s"; cur.style.opacity = "1"; cur.style.transform = "translate(-60px, 74px)"; }, 1300);
        later(function () { btn.classList.add("press"); }, 2350);
        later(function () { btn.classList.remove("press"); btn.classList.add("done"); }, 2500);
        later(function () { cur.style.opacity = "0"; }, 3400);
      }
      issueLoop(); every(issueLoop, 5200);
      var meter = set.querySelector(".js-meter"), stock = set.querySelector(".js-stock");
      meter.style.width = "24%"; stock.textContent = "12 left";
      later(function () { meter.style.width = "16%"; stock.textContent = "8 left"; }, 1800);
    },
    function sync(set) {
      set.querySelectorAll(".js-count").forEach(function (el) { el._v = 0; countUp(el, +el.dataset.to, 1400, 350); });
      set.querySelectorAll(".js-lines > span").forEach(function (l, i) { l.style.animationDelay = (0.7 + i * 0.22) + "s"; });
      var log = set.querySelector(".js-log"); log.innerHTML = "";
      var fbr = set.querySelector(".js-fbr"), n = 1284, sec = 8, inv = 2041;
      var AUTH = ["FBR IRIS", "FBR IRIS", "FBR IRIS", "PRA", "SRB"], SRC = ["POS", "Web", "Mobile"];
      function addLog() {
        sec = (sec + 1 + ((rnd() * 9) | 0)) % 60; inv++;
        var a = AUTH[(rnd() * AUTH.length) | 0];
        var r = document.createElement("div");
        r.innerHTML = "<em>14:27:" + (sec < 10 ? "0" : "") + sec + "</em><b>" + (rnd() < 0.5 ? "INV-" : "POS-") + inv + "</b><span>" + SRC[(rnd() * 3) | 0] + "</span><span>" + a + '</span><span class="ui-st ok">Synced · ' + (200 + ((rnd() * 500) | 0)) + " ms</span>";
        log.insertBefore(r, log.firstChild);
        while (log.children.length > 6) log.removeChild(log.lastChild);
        if (a === "FBR IRIS") { n++; countUp(fbr, n, 400); }
      }
      later(function () { for (var i = 0; i < 3; i++) addLog(); every(addLog, 900); }, 900);
      pipe(set.querySelector(".js-pipe"));
    },
    function analyze(set) {
      set.querySelectorAll(".js-count").forEach(function (el) { el._v = 0; countUp(el, +el.dataset.to, 1400, 350); });
      var dots = set.querySelector(".ui-dots"), ans = set.querySelector(".ui-a .js-type");
      dots.classList.remove("gone"); ans.textContent = "";
      later(function () { dots.classList.add("gone"); }, 1650);
      typeText(ans, ans.dataset.text, +ans.dataset.delay, +ans.dataset.speed);
      // crosshair travelling along the margin line
      var chart = set.querySelector(".js-chart"), svg = chart.querySelector("svg"), path = chart.querySelector(".ui-line");
      var dot = chart.querySelector(".js-cross"), tip = chart.querySelector(".js-tip");
      var vals = [30.1, 30.8, 30.5, 31.2, 31.0, 31.9, 31.6, 32.4, 32.2, 33.0, 32.7, 33.4, 33.2, 29.1, 29.6, 32.6, 33.3, 33.6, 34.1, 34.5];
      later(function () {
        dot.style.opacity = tip.style.opacity = "1";
        var t0 = performance.now();
        (function move() {
          if (!set.classList.contains("is-on")) return;
          var k = ((performance.now() - t0) / 5200) % 1, len = path.getTotalLength();
          var p = path.getPointAtLength(k * len), box = svg.getBoundingClientRect(), cb = chart.getBoundingClientRect();
          var sx = box.width / 780, sy = box.height / 210, sc = cb.width / chart.offsetWidth || 1;
          var x = (box.left - cb.left) / sc + p.x * sx / sc, y = (box.top - cb.top) / sc + p.y * sy / sc;
          dot.style.left = tip.style.left = x + "px"; dot.style.top = tip.style.top = y + "px";
          tip.textContent = vals[Math.min(vals.length - 1, Math.round(k * (vals.length - 1)))].toFixed(1) + "% margin";
          requestAnimationFrame(move);
        })();
      }, 2300);
    },
    function grow(set) {
      set.querySelectorAll(".js-count").forEach(function (el) { el._v = 0; countUp(el, +el.dataset.to, 1500, 400); });
    }
  ];
  function startPanel(i) {
    clearPanel(); pipeStop();
    sets.forEach(function (st) { var dots = st.querySelector(".js-cross"), tip = st.querySelector(".js-tip"); if (dots) dots.style.opacity = tip.style.opacity = "0"; });
    if (panels[i]) panels[i](sets[i]);
  }

  /* pipeline particles: three sources merge into Finards, then fan out to FBR IRIS / PRA / SRB */
  var pipeRaf = 0;
  function pipeStop() { cancelAnimationFrame(pipeRaf); pipeRaf = 0; }
  function pipe(c) {
    var g = c.getContext("2d"), W = c.width, H = c.height, ys = [24, 66, 108], mid = W / 2, my = 66;
    var COLS = ["#004d77", "#1d6d99", "#4fa3d1", "#f5b800", "#2bb39a"];
    var parts = [];
    for (var i = 0; i < 170; i++) parts.push({ p: rnd(), sp: 0.12 + rnd() * 0.1, a: (rnd() * 3) | 0, b: (rnd() < 0.7 ? 0 : (rnd() < 0.5 ? 1 : 2)), j: (rnd() - 0.5) * 6, c: COLS[(rnd() * COLS.length) | 0], r: 1.4 + rnd() * 1.3 });
    var last = performance.now();
    function bez(p, y0, y1, x0, x1) { var u = 1 - p, cx = (x0 + x1) / 2; return [u * u * u * x0 + 3 * u * u * p * cx + 3 * u * p * p * cx + p * p * p * x1, u * u * u * y0 + 3 * u * u * p * y0 + 3 * u * p * p * y1 + p * p * p * y1]; }
    (function frame(now) {
      var dt = Math.min(0.05, (now - last) / 1000); last = now;
      g.clearRect(0, 0, W, H);
      // lanes
      g.strokeStyle = "rgba(0,34,51,0.08)"; g.lineWidth = 8; g.lineCap = "round";
      for (var l = 0; l < 3; l++) {
        g.beginPath(); for (var q = 0; q <= 20; q++) { var pt = bez(q / 20, ys[l], my, 60, mid - 40); q ? g.lineTo(pt[0], pt[1]) : g.moveTo(pt[0], pt[1]); } g.stroke();
        g.beginPath(); for (var q2 = 0; q2 <= 20; q2++) { var pt2 = bez(q2 / 20, my, ys[l], mid + 40, W - 70); q2 ? g.lineTo(pt2[0], pt2[1]) : g.moveTo(pt2[0], pt2[1]); } g.stroke();
      }
      for (var i = 0; i < parts.length; i++) {
        var o = parts[i]; o.p += o.sp * dt; if (o.p > 1) { o.p -= 1; o.a = (rnd() * 3) | 0; }
        var x, y;
        if (o.p < 0.47) { var pt3 = bez(o.p / 0.47, ys[o.a], my, 60, mid - 40); x = pt3[0]; y = pt3[1] + o.j * (1 - o.p / 0.47); }
        else if (o.p < 0.53) { x = mid - 40 + (o.p - 0.47) / 0.06 * 80; y = my + o.j * 0.3; }
        else { var pt4 = bez((o.p - 0.53) / 0.47, my, ys[o.b], mid + 40, W - 70); x = pt4[0]; y = pt4[1] + o.j * ((o.p - 0.53) / 0.47); }
        var a = Math.min(1, o.p * 12, (1 - o.p) * 12);
        g.globalAlpha = a; g.fillStyle = o.c; g.beginPath(); g.arc(x, y, o.r, 0, 6.283); g.fill();
      }
      g.globalAlpha = 1;
      pipeRaf = requestAnimationFrame(frame);
    })(last);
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
    disposed = true; stop(); clearPanel(); pipeStop();
    introTimers.forEach(clearTimeout);
    if (io) io.disconnect();
    document.removeEventListener("visibilitychange", onVis);
    window.removeEventListener("resize", onResize);
    html.classList.remove("cy-h0-intro");
  };
}
