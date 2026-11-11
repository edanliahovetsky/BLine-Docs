/* BLine path replay — a small, dependency-free SVG player for docs pages.
   Draws a BLine path in the editor's visual language and replays real
   preview-simulation samples (see sim-data.js). Colors come from CSS
   custom properties on the mount element, so each page can theme it:
   --br-way --br-trans --br-rot --br-evt --br-hand --br-sim --br-seg
   --br-grid --br-text --br-aim --br-label-bg                              */
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  var reduceMotion = false;
  try { reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}

  function el(tag, attrs, parent) {
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  function html(tag, cls, parent, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    if (parent) parent.appendChild(n);
    return n;
  }
  function lerpAngle(a, b, f) {
    var d = b - a;
    while (d > Math.PI) d -= 2 * Math.PI;
    while (d < -Math.PI) d += 2 * Math.PI;
    return a + d * f;
  }
  var deg = function (r) { return (r * 180) / Math.PI; };

  var css = "" +
    ".br{position:relative;display:block}" +
    ".br svg{display:block;width:100%;height:auto;overflow:visible}" +
    ".br-grid{stroke:var(--br-grid,#2a333b);stroke-width:1;vector-effect:non-scaling-stroke}" +
    ".br-seg{stroke:var(--br-seg,#d7dee5);stroke-width:2.25;vector-effect:non-scaling-stroke;stroke-linecap:round}" +
    ".br-way{fill:none;stroke:var(--br-way,#ff9f43);stroke-width:3;vector-effect:non-scaling-stroke}" +
    ".br-way-dot{fill:var(--br-way,#ff9f43)}" +
    ".br-trans{fill:var(--br-trans,#58a6ff);stroke:var(--br-trans-ring,#0f1316);stroke-width:2;vector-effect:non-scaling-stroke}" +
    ".br-hand{fill:none;stroke:var(--br-hand,#ff5cf4);stroke-width:1.75;stroke-dasharray:6 5;vector-effect:non-scaling-stroke}" +
    ".br-rot{fill:none;stroke:var(--br-rot,#6bdc8b);stroke-width:2.25;vector-effect:non-scaling-stroke}" +
    ".br-rot-dot{fill:var(--br-rot,#6bdc8b)}" +
    ".br-evt{stroke:var(--br-evt,#a78bfa);stroke-width:3.5;vector-effect:non-scaling-stroke;stroke-linecap:round}" +
    ".br-evt.fired{stroke-width:6}" +
    ".br-trail{fill:none;stroke:var(--br-sim,#62c7ff);stroke-width:2.5;stroke-opacity:.55;vector-effect:non-scaling-stroke;stroke-linejoin:round}" +
    ".br-robot{fill:color-mix(in srgb,var(--br-sim,#62c7ff) 22%,transparent);stroke:var(--br-sim,#62c7ff);stroke-width:2;vector-effect:non-scaling-stroke}" +
    ".br-nose{stroke:var(--br-sim,#62c7ff);stroke-width:2.5;vector-effect:non-scaling-stroke;stroke-linecap:round}" +
    ".br-aim{stroke:var(--br-aim,#f2f5fa);stroke-width:1.5;stroke-dasharray:3 4;vector-effect:non-scaling-stroke;opacity:.75}" +
    ".br-ring{fill:none;stroke:var(--br-aim,#f2f5fa);stroke-width:1.5;vector-effect:non-scaling-stroke;opacity:.8}" +
    ".br-lbl{font:600 11px/1 var(--br-font,ui-monospace,SFMono-Regular,Menlo,monospace);fill:var(--br-text,#eef3f7);letter-spacing:.06em}" +
    ".br-lbl-evt{fill:var(--br-evt,#a78bfa)}" +
    ".br [data-part]{transition:opacity .25s}" +
    ".br[data-hl] [data-part]{opacity:.22}" +
    ".br[data-hl~=anchors] [data-part~=anchors],.br[data-hl~=handoff] [data-part~=handoff],.br[data-hl~=rotation] [data-part~=rotation]," +
    ".br[data-hl~=event] [data-part~=event],.br[data-hl~=robot] [data-part~=robot],.br[data-hl~=seg] [data-part~=seg]{opacity:1}" +
    ".br[data-hl~=handoff] .br-hand{stroke-width:2.75}" +
    ".br-toast{position:absolute;transform:translate(-50%,-140%);font:600 11px/1 var(--br-font,ui-monospace,monospace);" +
    "padding:5px 7px;border-radius:5px;background:var(--br-label-bg,#151a1f);color:var(--br-evt,#a78bfa);" +
    "border:1px solid color-mix(in srgb,var(--br-evt,#a78bfa) 45%,transparent);pointer-events:none;opacity:0;transition:opacity .2s;white-space:nowrap}" +
    ".br-toast.on{opacity:1}" +
    ".br-ctl{display:flex;align-items:center;gap:10px;margin-top:10px;font:500 12px/1 var(--br-font,ui-monospace,monospace);color:var(--br-ctl-fg,currentColor)}" +
    ".br-ctl button{flex:none;width:30px;height:30px;border-radius:8px;border:1px solid var(--br-ctl-border,#3a4855);" +
    "background:var(--br-ctl-bg,#1b2228);color:inherit;display:grid;place-items:center;cursor:pointer;padding:0}" +
    ".br-ctl button:focus-visible{outline:2px solid var(--br-focus,#85beff);outline-offset:2px}" +
    ".br-ctl input[type=range]{flex:1;min-width:0;accent-color:var(--br-ctl-accent,#58a6ff)}" +
    ".br-ctl .br-read{font-variant-numeric:tabular-nums;white-space:nowrap;opacity:.85}";

  function injectCss() {
    if (document.getElementById("br-css")) return;
    var s = document.createElement("style");
    s.id = "br-css";
    s.textContent = css;
    document.head.appendChild(s);
  }

  function mount(host, opts) {
    injectCss();
    opts = opts || {};
    var data = (window.BLINE_SIM || {})[opts.data || "fundamentals"];
    if (!data) { host.textContent = "Simulation data not loaded."; return null; }
    var b = opts.bounds || [3.5, 0.8, 16.5, 7.6];
    var x0 = b[0], y0 = b[1], x1 = b[2], y1 = b[3];
    var W = x1 - x0, H = y1 - y0;
    var Y = function (y) { return y0 + y1 - y; };
    var L = data.robot[0], Wd = data.robot[1];

    host.classList.add("br");
    var svg = el("svg", { viewBox: x0 + " " + y0 + " " + W + " " + H, role: "img", "aria-label": opts.ariaLabel || "BLine path preview" }, host);
    var gGrid = el("g", { "data-part": "grid" }, svg);
    if (opts.grid !== false) {
      for (var gx = Math.ceil(x0); gx <= x1; gx++) el("line", { x1: gx, y1: y0, x2: gx, y2: y1, class: "br-grid" }, gGrid);
      for (var gy = Math.ceil(y0); gy <= y1; gy++) el("line", { x1: x0, y1: gy, x2: x1, y2: gy, class: "br-grid" }, gGrid);
    }

    var pts = data.anchors.map(function (i) { return data.elements[i]; });
    // Place rotation targets and events on their segment by t_ratio.
    var markers = [], count = 0;
    data.elements.forEach(function (e) {
      if (e.k === "w" || e.k === "t") { count++; return; }
      var s = count - 1, a = pts[s], c = pts[s + 1];
      if (!a || !c) return;
      markers.push({ k: e.k, key: e.key, h: e.h, tr: e.tr, seg: s,
        x: a.x + (c.x - a.x) * e.tr, y: a.y + (c.y - a.y) * e.tr,
        ang: Math.atan2(c.y - a.y, c.x - a.x), len: Math.hypot(c.x - a.x, c.y - a.y) });
    });

    var gSeg = el("g", { "data-part": "seg anchors" }, svg);
    for (var i = 0; i + 1 < pts.length; i++) {
      el("line", { x1: pts[i].x, y1: Y(pts[i].y), x2: pts[i + 1].x, y2: Y(pts[i + 1].y), class: "br-seg" }, gSeg);
    }
    var gHand = el("g", { "data-part": "handoff" }, svg);
    pts.forEach(function (p, idx) {
      if (idx === 0 || idx === pts.length - 1 || !p.r) return;
      el("circle", { cx: p.x, cy: Y(p.y), r: p.r, class: "br-hand" }, gHand);
    });
    var gTrail = el("g", { "data-part": "robot" }, svg);
    var trail = el("polyline", { points: "", class: "br-trail" }, gTrail);

    var gMark = el("g", {}, svg);
    var evNodes = [];
    markers.forEach(function (m) {
      if (m.k === "r") {
        var g = el("g", { "data-part": "rotation", transform: "translate(" + m.x + " " + Y(m.y) + ") rotate(" + -deg(m.h) + ")" }, gMark);
        el("rect", { x: -L / 2, y: -Wd / 2, width: L, height: Wd, rx: 0.08, class: "br-rot" }, g);
        el("circle", { cx: L / 2, cy: 0, r: 0.06, class: "br-rot-dot" }, g);
        el("circle", { cx: 0, cy: 0, r: 0.05, class: "br-rot-dot" }, g);
      } else if (m.k === "e") {
        var nx = -Math.sin(m.ang) * 0.22, ny = Math.cos(m.ang) * 0.22;
        var ln = el("line", { "data-part": "event", x1: m.x - nx, y1: Y(m.y - ny), x2: m.x + nx, y2: Y(m.y + ny), class: "br-evt" }, gMark);
        evNodes.push({ m: m, node: ln, fired: false });
      }
    });

    var gPts = el("g", { "data-part": "anchors" }, svg);
    pts.forEach(function (p, idx) {
      if (p.k === "w") {
        var g = el("g", { transform: "translate(" + p.x + " " + Y(p.y) + ") rotate(" + -deg(p.h) + ")" }, gPts);
        el("rect", { x: -L / 2, y: -Wd / 2, width: L, height: Wd, rx: 0.06, class: "br-way" }, g);
        el("circle", { cx: L / 2, cy: 0, r: 0.065, class: "br-way-dot" }, g);
        el("circle", { cx: 0, cy: 0, r: 0.05, class: "br-way-dot" }, g);
        if (opts.labels !== false) {
          var t = el("text", { x: p.x, y: Y(p.y) + Wd / 2 + 0.42, "text-anchor": "middle", class: "br-lbl" }, svg);
          t.setAttribute("data-part", "anchors");
          t.textContent = idx === 0 ? "START" : idx === pts.length - 1 ? "END" : "WAYPOINT";
          t.style.fontSize = (opts.labelSize || 0.26) + "px";
        }
      } else {
        el("circle", { cx: p.x, cy: Y(p.y), r: 0.11, class: "br-trans" }, gPts);
      }
    });

    var gAim = el("g", { "data-part": "robot handoff" }, svg);
    var aim = el("line", { x1: 0, y1: 0, x2: 0, y2: 0, class: "br-aim" }, gAim);
    var ring = el("circle", { cx: 0, cy: 0, r: 0.24, class: "br-ring" }, gAim);
    if (opts.showTarget === false) { aim.style.display = "none"; ring.style.display = "none"; }
    var gBot = el("g", { "data-part": "robot" }, svg);
    var bot = el("g", {}, gBot);
    el("rect", { x: -L / 2, y: -Wd / 2, width: L, height: Wd, rx: 0.07, class: "br-robot" }, bot);
    el("line", { x1: 0, y1: 0, x2: L / 2, y2: 0, class: "br-nose" }, bot);

    var toast = html("div", "br-toast", host);
    toast.setAttribute("aria-hidden", "true");

    // Controls
    var ctl = null, btn = null, range = null, readT = null, readV = null;
    if (opts.controls !== false) {
      ctl = html("div", "br-ctl", host);
      btn = html("button", "", ctl);
      btn.type = "button";
      range = html("input", "", ctl);
      range.type = "range"; range.min = 0; range.max = data.duration; range.step = 0.01;
      range.setAttribute("aria-label", "Simulation time");
      if (opts.id) range.id = opts.id + "-time";
      readT = html("span", "br-read", ctl);
      readV = html("span", "br-read", ctl);
    }
    var svgPlay = '<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 1.5v9l8-4.5z" fill="currentColor"/></svg>';
    var svgPause = '<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 1.5h2.5v9H2.5zM7 1.5h2.5v9H7z" fill="currentColor"/></svg>';

    var S = data.samples;
    var state = { t: 0, playing: false, userPaused: false, visible: true, range: null, loop: opts.loop !== false, rate: opts.rate || 1, hold: 0, listeners: [] };

    function sampleAt(t) {
      var lo = 0, hi = S.length - 1;
      if (t <= S[0][0]) return { x: S[0][1], y: S[0][2], th: S[0][3], v: S[0][4], tgt: S[0][5], seg: S[0][6], ss: S[0][7] };
      if (t >= S[hi][0]) { var e = S[hi]; return { x: e[1], y: e[2], th: e[3], v: e[4], tgt: e[5], seg: e[6], ss: e[7] }; }
      while (hi - lo > 1) { var mid = (lo + hi) >> 1; if (S[mid][0] <= t) lo = mid; else hi = mid; }
      var a = S[lo], c = S[hi], f = (t - a[0]) / (c[0] - a[0] || 1);
      return { x: a[1] + (c[1] - a[1]) * f, y: a[2] + (c[2] - a[2]) * f, th: lerpAngle(a[3], c[3], f), v: a[4] + (c[4] - a[4]) * f,
        tgt: a[5], seg: a[6], ss: a[7] + (c[7] - a[7]) * f };
    }

    function render() {
      var s = sampleAt(state.t);
      bot.setAttribute("transform", "translate(" + s.x + " " + Y(s.y) + ") rotate(" + -deg(s.th) + ")");
      var tp = pts[Math.min(pts.length - 1, Math.max(0, s.tgt - 1))];
      aim.setAttribute("x1", s.x); aim.setAttribute("y1", Y(s.y));
      aim.setAttribute("x2", tp.x); aim.setAttribute("y2", Y(tp.y));
      ring.setAttribute("cx", tp.x); ring.setAttribute("cy", Y(tp.y));
      ring.setAttribute("r", (tp.r && s.tgt - 1 < pts.length - 1 ? tp.r : 0.24) + 0.04);
      var done = state.t >= data.duration - 0.001;
      aim.style.opacity = done ? 0 : "";
      // Trail up to t
      var out = [];
      for (var i = 0; i < S.length && S[i][0] <= state.t; i++) out.push(S[i][1].toFixed(3) + "," + Y(S[i][2]).toFixed(3));
      out.push(s.x.toFixed(3) + "," + Y(s.y).toFixed(3));
      trail.setAttribute("points", out.join(" "));
      // Events: fired once the robot passes the marker's fraction of its segment
      var firedNow = null;
      evNodes.forEach(function (ev) {
        var f = s.seg > ev.m.seg || (s.seg === ev.m.seg && s.ss / ev.m.len >= ev.m.tr) || done;
        if (f && !ev.fired && state.playing) firedNow = ev;
        ev.fired = f;
        ev.node.classList.toggle("fired", f);
      });
      if (firedNow) {
        var r = svg.getBoundingClientRect(), hr = host.getBoundingClientRect();
        toast.textContent = "▶ " + firedNow.m.key;
        toast.style.left = ((firedNow.m.x - x0) / W) * r.width + (r.left - hr.left) + "px";
        toast.style.top = ((Y(firedNow.m.y) - y0) / H) * r.height + (r.top - hr.top) + "px";
        toast.classList.add("on");
        clearTimeout(state.toastTimer);
        state.toastTimer = setTimeout(function () { toast.classList.remove("on"); }, 1400);
      }
      if (range) {
        range.value = state.t;
        readT.textContent = state.t.toFixed(2) + " s";
        readV.textContent = s.v.toFixed(2) + " m/s";
        btn.innerHTML = state.playing ? svgPause : svgPlay;
        btn.setAttribute("aria-label", state.playing ? "Pause" : "Play");
      }
      state.listeners.forEach(function (fn) { fn(state.t, s); });
    }

    var last = 0;
    function tick(now) {
      if (!state.playing) return;
      var dt = Math.min(0.05, (now - (last || now)) / 1000) * state.rate;
      last = now;
      var end = state.range ? state.range[1] : data.duration;
      var start = state.range ? state.range[0] : 0;
      if (state.hold > 0) {
        state.hold -= dt;
        if (state.hold <= 0) state.t = start;
      } else {
        state.t += dt;
        if (state.t >= end) {
          state.t = end;
          if (state.loop) state.hold = opts.holdEnd || 1.2;
          else { state.playing = false; }
        }
      }
      render();
      if (state.playing) requestAnimationFrame(tick);
    }
    function play() {
      if (state.playing) return;
      var end = state.range ? state.range[1] : data.duration;
      if (state.t >= end - 0.001) state.t = state.range ? state.range[0] : 0;
      state.playing = true; last = 0; state.hold = 0;
      requestAnimationFrame(tick);
      render();
    }
    function pause() { state.playing = false; render(); }

    if (btn) btn.addEventListener("click", function () {
      if (state.playing) { state.userPaused = true; pause(); } else { state.userPaused = false; play(); }
    });
    if (range) range.addEventListener("input", function () {
      state.t = parseFloat(range.value); state.range = null; state.hold = 0; render();
    });

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          state.visible = en.isIntersecting;
          if (!en.isIntersecting && state.playing) { pause(); state.autoPaused = true; }
          else if (en.isIntersecting && state.autoPaused && !state.userPaused && !reduceMotion) { state.autoPaused = false; play(); }
        });
      }, { threshold: 0.2 }).observe(host);
    }

    state.t = opts.restTime != null ? opts.restTime : 0;
    render();
    if (opts.autoplay !== false && !reduceMotion) play();

    return {
      data: data,
      play: play,
      pause: pause,
      setTime: function (t) { state.t = t; state.hold = 0; render(); },
      playRange: function (t0, t1, loop) {
        state.range = [t0, t1]; state.loop = loop !== false; state.t = t0; state.hold = 0;
        if (reduceMotion) { state.t = t1; render(); return; }
        state.userPaused = false; state.playing = false; play();
      },
      clearRange: function () { state.range = null; state.loop = opts.loop !== false; },
      highlight: function (parts) { if (parts) host.setAttribute("data-hl", parts); else host.removeAttribute("data-hl"); },
      onFrame: function (fn) { state.listeners.push(fn); },
      reducedMotion: reduceMotion
    };
  }

  window.BLineReplay = { mount: mount };
})();
