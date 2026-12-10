/* ¡Dale sin miedo! — anonymous usage counts through GoatCounter.

   No cookies, no accounts, nothing that identifies a student: GoatCounter
   only counts page views and the events below. Everything here is OFF until
   GC_CODE holds the site's GoatCounter code (the "xxx" in xxx.goatcounter.com).
   GoatCounter never counts visits from localhost, so local testing is not
   recorded.

   Events (they show in the GoatCounter dashboard like pages):
     course/<course>           a course tab clicked on the home page
     quiz-start/<section>      "Quiz con puntaje" opened
     done/<mode>/<section>     a drill or quiz finished
     score/<section>/<range>   a finished quiz's score, in 10-point ranges
     wrong/<section>/<item>    an item answered wrong (shows where students struggle) */

const GC_CODE = "";

(function () {
  if (!GC_CODE) return;
  const s = document.createElement("script");
  s.async = true;
  s.dataset.goatcounter = `https://${GC_CODE}.goatcounter.com/count`;
  s.src = "https://gc.zgo.at/count.js";
  document.head.appendChild(s);
})();

function pageSlug() {
  const m = location.pathname.match(/([^/]+)\.html$/);
  return m && m[1] !== "index" ? m[1] : "home";
}

function track(path, title) {
  if (!GC_CODE) return;
  const send = () => window.goatcounter.count({ path, title: title || path, event: true });
  if (window.goatcounter && window.goatcounter.count) return send();
  /* count.js loads async: wait for it briefly, then give up quietly. */
  let tries = 0;
  const t = setInterval(() => {
    if (window.goatcounter && window.goatcounter.count) { clearInterval(t); send(); }
    else if (++tries > 40) clearInterval(t);
  }, 250);
}
