/* Shared behaviour for the text pages (About, Privacy, Terms): interface text, language, bigger text, last updated date.
   Page body text is English for now. Translations are added in the translation stage. */
(function () {
  "use strict";
  var I = window.MHF_I18N || { en: {} };
  var D = window.MHF_DATA || {};
  var LANGS = ["en", "es", "ar"];
  var lang = "en";
  var m = /(?:^|[#&])lang=([a-z]{2})/.exec(location.hash);
  if (m && LANGS.indexOf(m[1]) >= 0) lang = m[1];

  function t(key) { return (I[lang] && I[lang][key]) || I.en[key] || key; }

  function apply() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-t]").forEach(function (n) { n.textContent = t(n.getAttribute("data-t")); });
    var sel = document.getElementById("lang");
    if (sel) sel.value = lang;
    // Carry the language choice to the other pages.
    document.querySelectorAll("a[data-keep-lang]").forEach(function (a) {
      var base = a.getAttribute("href").split("#")[0];
      var frag = a.getAttribute("data-keep-lang");
      var parts = [];
      if (frag) parts.push(frag);
      if (lang !== "en") parts.push("lang=" + lang);
      a.setAttribute("href", base + (parts.length ? "#" + parts.join("&") : ""));
    });
  }

  function fmtDate(iso) {
    if (!iso) return "";
    var d = new Date(iso + "T00:00:00Z");
    try { return d.toLocaleDateString(lang === "ar" ? "ar" : lang, { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }); }
    catch (e) { return iso; }
  }

  var sel = document.getElementById("lang");
  if (sel) sel.addEventListener("change", function () {
    lang = sel.value;
    history.replaceState(null, "", lang === "en" ? location.pathname : "#lang=" + lang);
    apply();
    var up = document.getElementById("updated");
    if (up) up.textContent = fmtDate(D.updated);
  });

  var big = document.getElementById("text-size");
  if (big) big.addEventListener("click", function () {
    var on = document.documentElement.classList.toggle("big-text");
    big.setAttribute("aria-pressed", String(on));
  });

  apply();
  var up = document.getElementById("updated");
  if (up) up.textContent = fmtDate(D.updated);
})();
