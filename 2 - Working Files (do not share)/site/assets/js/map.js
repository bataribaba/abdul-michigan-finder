/* Michigan county map: pan, zoom, click to select.
   Geometry comes from data/map.js (built from US Census cartographic boundary files, public domain).
   No external tiles, libraries or requests. */
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";

  function el(name, attrs) {
    var n = document.createElementNS(NS, name);
    if (attrs) for (var k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  }

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function create(box, geo, opts) {
    opts = opts || {};
    var W = geo.w, H = geo.h;
    var full = { x: 0, y: 0, w: W, h: H };
    var view = { x: full.x, y: full.y, w: full.w, h: full.h };
    var minW = W / 14;

    var svg = el("svg", { viewBox: [view.x, view.y, view.w, view.h].join(" "), role: "img", "aria-label": opts.label || "Map of Michigan counties" });
    var gNeighbors = el("g", { "aria-hidden": "true" });
    var gCounties = el("g");
    var gEdge = el("g", { "aria-hidden": "true" });
    var gCities = el("g", { "aria-hidden": "true" });

    (geo.neighbors || []).forEach(function (d) { gNeighbors.appendChild(el("path", { d: d, class: "neighbor" })); });

    var paths = {};
    geo.counties.forEach(function (c) {
      var p = el("path", { d: c.d, class: "county", "data-county": c.n });
      p.style.fill = "#dfe1e2";
      paths[c.n] = p;
      gCounties.appendChild(p);
    });

    var cityNodes = [];
    (geo.cities || []).forEach(function (c) {
      var g = el("g", { class: "city" });
      var dot = el("circle", { cx: c.x, cy: c.y, r: 3.2 });
      var t = el("text", { x: c.x + 6, y: c.y - 6 });
      t.textContent = c.n;
      g.appendChild(dot); g.appendChild(t);
      g.dataset.rank = c.r || 1;
      gCities.appendChild(g);
      cityNodes.push({ g: g, dot: dot, t: t, rank: c.r || 1 });
    });

    svg.appendChild(gNeighbors);
    svg.appendChild(gCounties);
    svg.appendChild(gEdge);
    svg.appendChild(gCities);
    box.appendChild(svg);

    var tip = document.createElement("div");
    tip.className = "map-tip";
    box.appendChild(tip);

    /* view handling */
    function applyView() {
      svg.setAttribute("viewBox", [view.x, view.y, view.w, view.h].join(" "));
      var k = view.w / W; // 1 = fully zoomed out
      box.classList.toggle("zoomed", k < 0.98);
      cityNodes.forEach(function (c) {
        var show = c.rank === 1 || (c.rank === 2 && k < 0.6) || (c.rank === 3 && k < 0.3);
        c.g.style.display = show ? "" : "none";
        c.dot.setAttribute("r", 3.2 * k);
        c.t.setAttribute("font-size", 15 * k);
        c.t.setAttribute("x", +c.dot.getAttribute("cx") + 6 * k);
        c.t.setAttribute("y", +c.dot.getAttribute("cy") - 6 * k);
      });
    }

    function clampView(v) {
      var w = Math.max(minW, Math.min(full.w, v.w));
      var h = w * (H / W);
      var x = Math.max(full.x, Math.min(full.x + full.w - w, v.x));
      var y = Math.max(full.y, Math.min(full.y + full.h - h, v.y));
      return { x: x, y: y, w: w, h: h };
    }

    var anim = null;
    function animateTo(target, ms) {
      target = clampView(target);
      if (anim) cancelAnimationFrame(anim);
      if (reduceMotion || !ms) { view = target; applyView(); return; }
      var start = { x: view.x, y: view.y, w: view.w, h: view.h };
      var t0 = performance.now();
      function step(now) {
        var t = Math.min(1, (now - t0) / ms);
        var e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        view = {
          x: start.x + (target.x - start.x) * e,
          y: start.y + (target.y - start.y) * e,
          w: start.w + (target.w - start.w) * e,
          h: start.h + (target.h - start.h) * e
        };
        applyView();
        if (t < 1) anim = requestAnimationFrame(step); else anim = null;
      }
      anim = requestAnimationFrame(step);
    }

    function toSvg(clientX, clientY) {
      var r = svg.getBoundingClientRect();
      return { x: view.x + (clientX - r.left) / r.width * view.w, y: view.y + (clientY - r.top) / r.height * view.h };
    }

    function zoomAt(px, py, factor, ms) {
      var w = Math.max(minW, Math.min(full.w, view.w / factor));
      var h = w * (H / W);
      var rx = (px - view.x) / view.w, ry = (py - view.y) / view.h;
      animateTo({ x: px - rx * w, y: py - ry * h, w: w, h: h }, ms);
    }

    function zoomToBox(b, ms) {
      var pad = 1.1;  // keep neighbouring counties in view for context
      var bw = (b[2] - b[0]), bh = (b[3] - b[1]);
      var w = Math.min(full.w, Math.max(W / 2.6, Math.max(bw, bh * (W / H)) * (1 + pad * 2)));
      var h = w * (H / W);
      var cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2;
      animateTo({ x: cx - w / 2, y: cy - h / 2, w: w, h: h }, ms);
    }

    /* pointer: drag to pan, pinch to zoom, tap to select */
    var pointers = {};
    var drag = null;
    var moved = 0;
    var pinch = null;

    svg.addEventListener("pointerdown", function (e) {
      svg.setPointerCapture(e.pointerId);
      pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
      var ids = Object.keys(pointers);
      if (ids.length === 1) {
        drag = { x: e.clientX, y: e.clientY, vx: view.x, vy: view.y };
        moved = 0;
      } else if (ids.length === 2) {
        var a = pointers[ids[0]], b = pointers[ids[1]];
        pinch = { dist: Math.hypot(a.x - b.x, a.y - b.y), w: view.w, mid: toSvg((a.x + b.x) / 2, (a.y + b.y) / 2) };
        drag = null;
      }
    });

    svg.addEventListener("pointermove", function (e) {
      if (pointers[e.pointerId]) pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
      var ids = Object.keys(pointers);
      if (pinch && ids.length === 2) {
        var a = pointers[ids[0]], b = pointers[ids[1]];
        var d = Math.hypot(a.x - b.x, a.y - b.y);
        var w = Math.max(minW, Math.min(full.w, pinch.w * pinch.dist / d));
        var h = w * (H / W);
        var rx = (pinch.mid.x - view.x) / view.w, ry = (pinch.mid.y - view.y) / view.h;
        view = clampView({ x: pinch.mid.x - rx * w, y: pinch.mid.y - ry * h, w: w, h: h });
        applyView();
        moved = 99;
        return;
      }
      if (drag) {
        var r = svg.getBoundingClientRect();
        var dx = (e.clientX - drag.x) / r.width * view.w;
        var dy = (e.clientY - drag.y) / r.height * view.h;
        moved = Math.max(moved, Math.abs(e.clientX - drag.x) + Math.abs(e.clientY - drag.y));
        if (moved > 4 && view.w < full.w * 0.98) {
          svg.classList.add("dragging");
          view = clampView({ x: drag.vx - dx, y: drag.vy - dy, w: view.w, h: view.h });
          applyView();
          hideTip();
        }
      } else if (e.pointerType === "mouse") {
        var t = e.target;
        if (t.classList && t.classList.contains("county")) showTip(t.getAttribute("data-county"), e);
        else hideTip();
      }
    });

    function endPointer(e) {
      var wasTap = drag && moved <= 4 && Object.keys(pointers).length === 1;
      delete pointers[e.pointerId];
      svg.classList.remove("dragging");
      if (Object.keys(pointers).length < 2) pinch = null;
      if (wasTap && e.type === "pointerup") {
        var target = document.elementFromPoint(e.clientX, e.clientY);
        if (target && target.classList && target.classList.contains("county")) {
          var name = target.getAttribute("data-county");
          if (opts.onSelect) opts.onSelect(name);
        }
      }
      if (Object.keys(pointers).length === 0) drag = null;
    }
    svg.addEventListener("pointerup", endPointer);
    svg.addEventListener("pointercancel", endPointer);
    svg.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") hideTip(); });

    svg.addEventListener("wheel", function (e) {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      var p = toSvg(e.clientX, e.clientY);
      zoomAt(p.x, p.y, e.deltaY < 0 ? 1.35 : 1 / 1.35, 160);
    }, { passive: false });

    svg.addEventListener("dblclick", function (e) {
      e.preventDefault();
      var p = toSvg(e.clientX, e.clientY);
      zoomAt(p.x, p.y, 2, 380);
    });

    function showTip(name, e) {
      var r = box.getBoundingClientRect();
      tip.textContent = "";
      var strong = document.createElement("strong");
      strong.textContent = (opts.countyLabel ? opts.countyLabel(name) : name);
      tip.appendChild(strong);
      if (opts.tipLine) {
        var s = document.createElement("span");
        s.textContent = opts.tipLine(name);
        tip.appendChild(s);
      }
      tip.style.left = (e.clientX - r.left) + "px";
      tip.style.top = (e.clientY - r.top) + "px";
      tip.style.display = "block";
    }
    function hideTip() { tip.style.display = "none"; }

    /* public API */
    var byName = {};
    geo.counties.forEach(function (c) { byName[c.n] = c; });

    var api = {
      setFills: function (fillFor, intro) {
        var list = geo.counties.slice();
        if (intro && !reduceMotion) {
          // one-time sweep from south to north when the page loads
          list.sort(function (a, b) { return b.c[1] - a.c[1]; });
          list.forEach(function (c, i) {
            var p = paths[c.n];
            p.style.transitionDelay = (i * 9) + "ms";
            p.style.fill = fillFor(c.n);
          });
          setTimeout(function () { list.forEach(function (c) { paths[c.n].style.transitionDelay = ""; }); }, list.length * 9 + 600);
        } else {
          list.forEach(function (c) { paths[c.n].style.fill = fillFor(c.n); });
        }
      },
      select: function (name, zoom) {
        Object.keys(paths).forEach(function (n) {
          paths[n].classList.toggle("selected", n === name);
          paths[n].classList.toggle("dim", !!name && n !== name);
        });
        if (name && paths[name]) {
          // keep the selected outline on top
          gCounties.appendChild(paths[name]);
          if (zoom !== false) zoomToBox(byName[name].b, 650);
        }
      },
      zoomIn: function () { zoomAt(view.x + view.w / 2, view.y + view.h / 2, 1.6, 260); },
      zoomOut: function () { zoomAt(view.x + view.w / 2, view.y + view.h / 2, 1 / 1.6, 260); },
      reset: function () { animateTo(full, 550); }
    };
    applyView();
    return api;
  }

  window.MHFMap = { create: create };
})();
