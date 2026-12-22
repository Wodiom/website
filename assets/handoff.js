/* Download buttons on phones and tablets.
 *
 * None of these apps run on a phone, and a .dmg opened there goes nowhere. So
 * on iOS, iPadOS and Android every Download button becomes "Send to Mac": it
 * opens the system share sheet (AirDrop, Messages, Mail) with the app's page,
 * ready to open on the computer. Without a share sheet it copies the link.
 *
 * Load after attribution.js on every page with a Download button:
 *   <script src="/assets/handoff.js"></script>
 *
 * The link that's sent carries the tags this visit arrived with, so a sale on
 * the Mac is still credited to the post or video that was opened on the phone.
 * Each send is counted in Umami as "Send to Mac" with the product's name; the
 * button no longer points at GitHub, so analytics.js doesn't count a Download.
 */
(function () {
  // iPadOS reports itself as a Mac, so touch gives it away.
  var handheld = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
    (/Mac/i.test(navigator.platform || "") && navigator.maxTouchPoints > 1);
  if (!handheld || !(navigator.share || navigator.clipboard)) return;

  // Keyed by the GitHub repo a Download button points at.
  var APPS = {
    "viaduct-app": { name: "Viaduct", path: "/viaduct/", label: "Send to Mac" },
    "lavaduct-app": { name: "Lavaduct", path: "/lavaduct/", label: "Send to computer" },
    "spyglass": { name: "Spyglass", path: "/spyglass/", label: "Send to Mac" },
    "lector": { name: "Lector", path: "/lector/", label: "Send to Mac" },
    "lampblack": { name: "Lampblack", path: "/lampblack/", label: "Send to Mac" }
  };

  // What attribution.js remembered about this visit.
  var visit = {};
  try { visit = JSON.parse(sessionStorage.getItem("mel-source")) || {}; } catch (e) {}
  function tagged(path) {
    var url = new URL(path, location.origin);
    var q = url.searchParams;
    if (visit.source) {
      q.set("utm_source", visit.source);
      ["utm_medium", "utm_campaign", "utm_term", "utm_content"].forEach(function (k) { if (visit[k]) q.set(k, visit[k]); });
    } else if (visit.referrer) {
      try { q.set("utm_source", new URL(visit.referrer).host); q.set("utm_medium", "referral"); } catch (e) {}
    } else {
      q.set("utm_source", "wodiom.com");
      q.set("utm_medium", "handoff");
    }
    return url.href;
  }

  document.querySelectorAll('a[class*="btn"][href^="https://github.com/"]').forEach(function (a) {
    var m = /^https:\/\/github\.com\/Wodiom\/([^\/]+)\/releases\/latest(\/download\/.+)?$/i.exec(a.href);
    var app = m && APPS[m[1].toLowerCase()];
    if (!app) return;
    a.dataset.handoff = m[1].toLowerCase();
    a.href = tagged(app.path);
    a.setAttribute("role", "button");
    a.textContent = app.label;
  });

  function copy(a, app) {
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText(a.href).then(function () {
      a.textContent = "Link copied";
      setTimeout(function () { a.textContent = app.label; }, 1800);
    }, function () {});
  }

  // Capture, so Lavaduct's download picker, which listens on the link itself,
  // doesn't open as well.
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[data-handoff]");
    if (!a) return;
    e.preventDefault();
    e.stopPropagation();
    var app = APPS[a.dataset.handoff];
    if (window.umami) window.umami.track("Send to Mac", { product: app.name });
    if (!navigator.share) return copy(a, app);
    navigator.share({ title: app.name, url: a.href }).catch(function (err) {
      // AbortError is the visitor closing the sheet.
      if (err.name !== "AbortError") copy(a, app);
    });
  }, true);
})();
