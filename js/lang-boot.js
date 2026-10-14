(function () {
  var lang = "zh";
  try {
    var q = new URLSearchParams(location.search).get("lang");
    if (q === "zh" || q === "en") {
      lang = q;
      localStorage.setItem("gracecareer-lang", lang);
    } else {
      var saved = localStorage.getItem("gracecareer-lang");
      if (saved === "zh" || saved === "en") lang = saved;
    }
  } catch (_) {
    /* keep default */
  }
  document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
  document.documentElement.setAttribute("data-lang", lang);
  if (document.body) document.body.setAttribute("data-lang", lang);
})();
