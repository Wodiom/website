/* Motion for the Questions panel (assets/faq.css): rows rise in when the
 * panel scrolls into view, an answer slides open and its paragraphs spring
 * in after it, and a closing answer slides shut. Without this file, or with
 * reduced motion on, the <details> rows open and close as usual. */
(function () {
  var lists = document.querySelectorAll(".qa");
  // A link to one question (#faq-xcode) opens its answer.
  function openTarget() {
    var id = location.hash.slice(1);
    var d = id && document.getElementById(id);
    if (d && d.tagName === "DETAILS") d.open = true;
  }
  openTarget();
  window.addEventListener("hashchange", openTarget);
  if (!lists.length || !("animate" in Element.prototype)) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var SPRING = "cubic-bezier(.34,1.56,.64,1)";
  var EASE = "cubic-bezier(.2,.8,.2,1)";

  var io = "IntersectionObserver" in window && new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var list = e.target;
      io.unobserve(list);
      list.classList.add("qa--in");
      list.classList.remove("qa--wait");
      // Drop the reveal once it has played, so hover and open transitions
      // run without the stagger delay.
      setTimeout(function () { list.classList.remove("qa--in"); }, 900 + list.children.length * 55);
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -6% 0px" });

  Array.prototype.forEach.call(lists, function (list) {
    Array.prototype.forEach.call(list.children, function (d, i) { d.style.setProperty("--qa-i", i); });
    if (io) { list.classList.add("qa--wait"); io.observe(list); }

    list.addEventListener("click", function (e) {
      var summary = e.target.closest("summary");
      if (!summary || summary.parentElement.parentElement !== list) return;
      var d = summary.parentElement;
      var a = d.querySelector(".qa-a");
      if (!a) return;
      e.preventDefault();
      if (d.classList.contains("qa-closing")) return;
      if (d.open) {
        d.classList.add("qa-closing");
        a.animate(
          [{ height: a.offsetHeight + "px", opacity: 1 }, { height: "0px", opacity: 0 }],
          { duration: 280, easing: "cubic-bezier(.4,0,.2,1)" }
        ).onfinish = function () {
          d.open = false;
          d.classList.remove("qa-closing");
        };
      } else {
        d.open = true;
        a.animate([{ height: "0px" }, { height: a.offsetHeight + "px" }], { duration: 440, easing: EASE });
        Array.prototype.forEach.call(a.querySelectorAll("p"), function (p, i) {
          p.animate(
            [{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }],
            { duration: 600, delay: 90 + i * 70, easing: SPRING, fill: "backwards" }
          );
        });
      }
    });
  });
})();
