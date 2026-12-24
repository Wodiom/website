/* A poster opens into its page.
 *
 * Each app's page starts on the live version of the poster that stands for it
 * on the home page and in More from Wodiom. Following one lets the poster grow
 * into that first panel, and going back shrinks the panel into the poster
 * again. The browser does the moving (cross-document view transitions); this
 * only says which two boxes are the same one.
 *
 * Load it in <head> without defer, since the arriving page has to answer
 * before it is first drawn:
 *   <script src="/assets/open.js?v=1"></script>
 * Browsers without the feature, and readers who asked for less motion, get an
 * ordinary page load.
 */
(function () {
  if (!("onpagereveal" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var css = document.createElement("style");
  css.textContent =
    "@view-transition{navigation:auto}" +
    "::view-transition-group(poster){animation-duration:.52s;animation-timing-function:cubic-bezier(.3,.7,.1,1);overflow:clip;border-radius:22px}" +
    "::view-transition-old(poster),::view-transition-new(poster){width:100%;height:100%;object-fit:cover;object-position:50% 40%;animation-duration:.4s}" +
    "::view-transition-old(root),::view-transition-new(root){animation-duration:.3s}" +
    // The bar floats over the panel, so it has to be drawn after it.
    "::view-transition-group(bar){z-index:1}";
  document.head.appendChild(css);

  function path(url) { return new URL(url, location.href).pathname; }
  function seen(el) {
    var r = el.getBoundingClientRect();
    return r.bottom > 0 && r.top < innerHeight;
  }
  // This page's poster of the page at `to`, if it is on screen.
  function posterOf(to) {
    var links = document.querySelectorAll("a.cover, a.mel-app");
    for (var i = 0; i < links.length; i++) {
      var art = path(links[i].href) === to && links[i].querySelector(".art, .mel-cover");
      if (art && seen(art)) return art;
    }
    return null;
  }
  function panel() {
    var hero = document.querySelector("[data-poster]");
    return hero && seen(hero) ? hero : null;
  }
  function pair(event, other) {
    if (!event.viewTransition) return;
    var box = other && posterOf(path(other)) || panel();
    if (!box) return;
    var bar = box.hasAttribute("data-poster") && document.getElementById("nav");
    box.style.viewTransitionName = "poster";
    if (bar) bar.style.viewTransitionName = "bar";
    event.viewTransition.finished.finally(function () {
      box.style.viewTransitionName = "";
      if (bar) bar.style.viewTransitionName = "";
    });
  }

  addEventListener("pageswap", function (e) {
    pair(e, e.activation && e.activation.entry && e.activation.entry.url);
  });
  addEventListener("pagereveal", function (e) {
    // A hero with an opening of its own starts from the poster instead.
    if (e.viewTransition) document.documentElement.classList.add("from-poster");
    var from = window.navigation && navigation.activation && navigation.activation.from;
    pair(e, from ? from.url : document.referrer);
  });
})();
