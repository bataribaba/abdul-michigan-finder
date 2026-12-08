/* Michigan Help Finder: directory, filters and map wiring.
   All data is rendered with textContent. Nothing is sent anywhere; no cookies, no analytics. */
(function () {
  "use strict";
  var D = window.MHF_DATA, G = window.MHF_MAP, I = window.MHF_I18N;
  if (!D || !G || !I) return;

  var LANGS = ["en", "es", "ar"];
  var state = { q: "", cat: "all", county: "", lang: "en" };
  var LS_KEY = "mhfLang";

  /* ---------- helpers ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function make(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function t(key, vars) {
    var s = (I[state.lang] && I[state.lang][key]) || I.en[key] || key;
    if (vars) Object.keys(vars).forEach(function (k) { s = s.split("{" + k + "}").join(vars[k]); });
    return s;
  }
  function catLabel(id) {
    if (id === "all") return t("all_help");
    var c = D.categories.filter(function (x) { return x.id === id; })[0];
    return c ? (c.label[state.lang] || c.label.en) : id;
  }
  function countyLabel(name) { return t("county_name", { name: name }); }
  function field(l, key) {
    var tr = l.i18n && l.i18n[state.lang];
    return (tr && tr[key]) || l[key] || "";
  }
  function norm(s) { return (s || "").toString().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
  function telHref(phone) {
    var digits = (phone || "").replace(/[^0-9]/g, "");
    if (/^(211|311|411|511|611|711|811|911|988)$/.test(digits)) return "tel:" + digits;
    if (digits.length === 11 && digits[0] === "1") digits = digits.slice(1);
    if (digits.length === 10) return "tel:+1" + digits;
    if (digits.length >= 5 && digits.length <= 6) return "sms:" + digits;
    return "";
  }
  function fmtDate(iso) {
    if (!iso) return "";
    var p = iso.split("-");
    var d = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2]));
    try { return d.toLocaleDateString(state.lang === "ar" ? "ar" : state.lang, { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }); }
    catch (e) { return iso; }
  }

  /* ---------- precompute ---------- */
  D.listings.forEach(function (l) {
    l._local = {};
    (l.counties || []).forEach(function (c) { l._local[c] = true; });
  });
  function servesCounty(l, county) { return l.statewide || !!l._local[county]; }
  function localCount(county, cat) {
    var n = 0;
    D.listings.forEach(function (l) { if (!l.statewide && l._local[county] && (cat === "all" || l.cat === cat)) n++; });
    return n;
  }

  /* ---------- URL hash state ---------- */
  function readHash() {
    var h = location.hash.replace(/^#/, "");
    h.split("&").forEach(function (kv) {
      var p = kv.split("=");
      var k = decodeURIComponent(p[0] || ""), v = decodeURIComponent(p[1] || "");
      if (k === "county" && D.counties.indexOf(v) >= 0) state.county = v;
      if (k === "cat" && (v === "all" || D.categories.some(function (c) { return c.id === v; }))) state.cat = v;
      if (k === "lang" && LANGS.indexOf(v) >= 0) state.lang = v;
    });
  }
  function writeHash() {
    var parts = [];
    if (state.county) parts.push("county=" + encodeURIComponent(state.county));
    if (state.cat !== "all") parts.push("cat=" + encodeURIComponent(state.cat));
    if (state.lang !== "en") parts.push("lang=" + state.lang);
    var h = parts.length ? "#" + parts.join("&") : " ";
    if (history.replaceState) history.replaceState(null, "", h === " " ? location.pathname + location.search : h);
  }

  /* ---------- static text ---------- */
  function applyStaticText() {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-t]").forEach(function (n) { n.textContent = t(n.getAttribute("data-t")); });
    document.querySelectorAll("[data-t-placeholder]").forEach(function (n) { n.setAttribute("placeholder", t(n.getAttribute("data-t-placeholder"))); });
    document.querySelectorAll("[data-t-aria]").forEach(function (n) { n.setAttribute("aria-label", t(n.getAttribute("data-t-aria"))); });
    var ls = $("#lang"); if (ls) ls.value = state.lang;
  }

  /* ---------- category controls ---------- */
  function buildCatButtons(container, cls) {
    container.textContent = "";
    ["all"].concat(D.categories.map(function (c) { return c.id; })).forEach(function (id) {
      var b = make("button", cls, catLabel(id));
      b.type = "button";
      b.setAttribute("data-cat", id);
      b.setAttribute("aria-pressed", String(state.cat === id));
      b.addEventListener("click", function () { setCat(id); });
      container.appendChild(b);
    });
  }
  function syncCatButtons() {
    document.querySelectorAll("[data-cat]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-cat") === state.cat)); });
  }

  /* ---------- county selects ---------- */
  function buildCountySelects() {
    ["#county-pick", "#county-filter"].forEach(function (sel) {
      var s = $(sel); if (!s) return;
      s.textContent = "";
      var o = make("option", null, t("all_counties")); o.value = ""; s.appendChild(o);
      D.counties.forEach(function (c) { var op = make("option", null, countyLabel(c)); op.value = c; s.appendChild(op); });
      s.value = state.county;
      s.onchange = function () { setCounty(s.value, true); };
    });
  }

  /* ---------- map ---------- */
  var SCALE = ["#233071", "#2539a3", "#1d4dc7", "#406bbf", "#d6f3ff", "#fcf4ed"];
  var BINS = [0, 1, 3, 5, 8, 12]; // lower bounds
  function binColor(n) { var i = 0; for (var k = 0; k < BINS.length; k++) if (n >= BINS[k]) i = k; return SCALE[i]; }
  var map = window.MHFMap.create($("#map"), G, {
    label: "",
    onSelect: function (name) { setCounty(state.county === name ? "" : name, true); },
    countyLabel: countyLabel,
    tipLine: function (name) { var n = localCount(name, state.cat); return t(n === 1 ? "tip_one" : "tip_many", { n: n }); }
  });
  function paintMap(intro) { map.setFills(function (name) { return binColor(localCount(name, state.cat)); }, intro); }
  function buildLegend() {
    var sc = $("#legend-scale"); sc.textContent = "";
    SCALE.forEach(function (c) { var s = make("span"); s.style.background = c; sc.appendChild(s); });
    $("#legend-lo").textContent = "0";
    $("#legend-hi").textContent = BINS[BINS.length - 1] + "+";
  }

  /* ---------- county card ---------- */
  function renderCard() {
    var card = $("#county-card");
    $("#card-title").textContent = state.county ? countyLabel(state.county) : t("michigan");
    $("#card-back").hidden = !state.county;
    var statewide = D.listings.filter(function (l) { return l.statewide; }).length;
    var sub = $("#card-sub");
    if (state.county) {
      var local = localCount(state.county, "all");
      sub.textContent = t("card_sub_county", { local: local, statewide: statewide });
    } else {
      sub.textContent = t("card_sub_state", { total: D.listings.length, counties: D.counties.length });
    }
    var bars = $("#bars"); bars.textContent = "";
    var rows = D.categories.map(function (c) {
      var n = state.county ? localCount(state.county, c.id) : D.listings.filter(function (l) { return l.cat === c.id; }).length;
      return { id: c.id, n: n };
    });
    var max = Math.max.apply(null, rows.map(function (r) { return r.n; }).concat([1]));
    rows.forEach(function (r) {
      var li = make("li");
      var b = make("button"); b.type = "button";
      b.setAttribute("data-cat", r.id);
      b.setAttribute("aria-pressed", String(state.cat === r.id));
      var fill = make("span", "bar-fill"); fill.style.width = "calc((100% - 52px) * " + (r.n / max).toFixed(4) + ")";
      if (r.n === 0) fill.style.borderLeftColor = "transparent";
      b.appendChild(fill);
      b.appendChild(make("span", "bar-label", catLabel(r.id)));
      b.appendChild(make("span", "bar-num ltr", String(r.n)));
      b.setAttribute("aria-label", catLabel(r.id) + ": " + r.n);
      b.addEventListener("click", function () { setCat(r.id); jumpToList(); });
      li.appendChild(b); bars.appendChild(li);
    });
    $("#card-note").textContent = state.county ? t("card_note_county") : t("card_note_state");
    $("#card-cta").textContent = state.county ? t("cta_county", { county: countyLabel(state.county) }) : t("cta_state");
    card.setAttribute("aria-label", $("#card-title").textContent);
  }

  /* ---------- list ---------- */
  function matches(l, words) {
    if (state.cat !== "all" && l.cat !== state.cat) return false;
    if (state.county && !servesCounty(l, state.county)) return false;
    if (!words.length) return true;
    var hay = norm([l.name, l.sub, l.offer, l.eligibility, l.cost, l.languages, catLabel(l.cat), (l.counties || []).join(" "), field(l, "sub"), field(l, "offer"), field(l, "eligibility")].join(" "));
    return words.every(function (w) { return hay.indexOf(w) >= 0; });
  }
  function sortList(list) {
    return list.sort(function (a, b) {
      if (state.county) {
        var al = a.statewide ? 1 : 0, bl = b.statewide ? 1 : 0;
        if (al !== bl) return al - bl;
      }
      if ((a.help || 3) !== (b.help || 3)) return (a.help || 3) - (b.help || 3);
      return a.name.localeCompare(b.name);
    });
  }
  function renderListing(l) {
    var li = make("li", "listing");
    var main = make("div");
    var h = make("h3", null, l.name); h.setAttribute("translate", "no"); h.setAttribute("dir", "ltr");
    if (state.lang === "ar") h.style.textAlign = "right";
    main.appendChild(h);
    main.appendChild(make("p", "kind", catLabel(l.cat) + (field(l, "sub") ? " · " + field(l, "sub") : "")));
    var dl = make("dl");
    function row(label, value, ltr) {
      if (!value) return;
      dl.appendChild(make("dt", null, label));
      var dd = make("dd", ltr ? "ltr" : null, value);
      if (ltr) { dd.setAttribute("dir", "ltr"); dd.setAttribute("translate", "no"); }
      dl.appendChild(dd);
    }
    row(t("f_offer"), field(l, "offer"));
    row(t("f_who"), field(l, "eligibility"));
    row(t("f_cost"), field(l, "cost"));
    row(t("f_hours"), field(l, "hours"));
    row(t("f_languages"), field(l, "languages"));
    row(t("f_where"), l.statewide ? t("statewide") : l.office_only ? t((l.counties || []).length > 1 ? "office_only_many" : "office_only", { county: (l.counties || []).map(countyLabel).join(", ") }) : (l.counties || []).map(countyLabel).join(", "));
    row(t("f_address"), l.address, true);
    main.appendChild(dl);
    var chk = make("p", "check " + (l.level === "confirmed" ? "ok" : "call"),
      l.level === "confirmed" ? t("checked_on", { date: fmtDate(l.verified) }) : t("call_to_check", { date: fmtDate(l.verified) }));
    main.appendChild(chk);

    var act = make("div", "act");
    var href = telHref(l.phone);
    if (href) {
      var a = make("a", "btn-call ltr", (href.indexOf("sms:") === 0 ? t("text_word") + " " : t("call_word") + " ") + l.phone);
      a.href = href; a.setAttribute("dir", "ltr"); a.setAttribute("translate", "no");
      act.appendChild(a);
    }
    if (l.website) {
      var w = make("a", "btn-web", t("website"));
      w.href = l.website; w.target = "_blank"; w.rel = "noopener noreferrer";
      w.setAttribute("aria-label", t("website") + ": " + l.name);
      act.appendChild(w);
    }
    li.appendChild(main); li.appendChild(act);
    return li;
  }
  function renderList() {
    var words = norm(state.q).split(/\s+/).filter(Boolean);
    var list = sortList(D.listings.filter(function (l) { return matches(l, words); }));
    var ul = $("#results"); ul.textContent = "";
    var frag = document.createDocumentFragment();
    list.forEach(function (l) { frag.appendChild(renderListing(l)); });
    ul.appendChild(frag);
    var where = state.county ? t("in_county", { county: countyLabel(state.county) }) : t("in_michigan");
    $("#count").textContent = t(list.length === 1 ? "count_one" : "count_many", { n: list.length, where: where });
    $("#empty").hidden = list.length !== 0;
    $("#clear").hidden = !(state.q || state.cat !== "all" || state.county);
  }

  /* ---------- state changes ---------- */
  function renderAll() { syncCatButtons(); renderCard(); renderList(); writeHash(); }
  function setCat(id) { state.cat = id; paintMap(false); renderAll(); }
  function setCounty(name, fromUser) {
    state.county = name || "";
    ["#county-pick", "#county-filter"].forEach(function (sel) { var s = $(sel); if (s) s.value = state.county; });
    if (state.county) map.select(state.county); else { map.select(""); if (fromUser) map.reset(); }
    renderAll();
  }
  function setLang(lang) {
    state.lang = lang;
    try { localStorage.setItem(LS_KEY, lang); } catch (e) {}
    applyStaticText();
    buildCatButtons($("#cat-tabs"), "cat-tab");
    buildCatButtons($("#chips"), "chip");
    buildCountySelects();
    renderAll();
  }
  function jumpToList() { var d = $("#directory"); if (d) d.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }

  /* ---------- wire up ---------- */
  try { var saved = localStorage.getItem(LS_KEY); if (LANGS.indexOf(saved) >= 0) state.lang = saved; } catch (e) {}
  readHash();
  applyStaticText();
  buildCatButtons($("#cat-tabs"), "cat-tab");
  buildCatButtons($("#chips"), "chip");
  buildCountySelects();
  buildLegend();
  paintMap(true);
  if (state.county) map.select(state.county);

  var timer;
  $("#q").addEventListener("input", function (e) { clearTimeout(timer); var v = e.target.value; timer = setTimeout(function () { state.q = v; renderList(); }, 120); });
  $("#clear").addEventListener("click", function () { state.q = ""; $("#q").value = ""; state.cat = "all"; paintMap(false); setCounty("", true); });
  $("#card-back").addEventListener("click", function () { setCounty("", true); });
  $("#card-cta").addEventListener("click", function (e) { e.preventDefault(); jumpToList(); });
  $("#zoom-in").addEventListener("click", function () { map.zoomIn(); });
  $("#zoom-out").addEventListener("click", function () { map.zoomOut(); });
  $("#zoom-reset").addEventListener("click", function () { map.reset(); });
  $("#lang").addEventListener("change", function (e) { setLang(e.target.value); });
  $("#text-size").addEventListener("click", function () {
    var on = document.documentElement.classList.toggle("big-text");
    this.setAttribute("aria-pressed", String(on));
  });
  $("#updated").textContent = fmtDate(D.updated);
  // Working preview built from unverified research: say so on every view. Never present in a release build.
  if (D.preview) {
    var pv = make("div", "preview-banner");
    pv.setAttribute("role", "note");
    pv.textContent = "PREVIEW DATA. These listings are unchecked research notes used to test the layout. Do not use them.";
    document.body.insertBefore(pv, document.body.firstChild);
  }
  renderAll();
})();
