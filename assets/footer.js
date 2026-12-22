/* Global site footer.
 *
 * One footer for every page: the studio pages, the product, legal and guide
 * pages, and the docs. Drop this near the end of <body>:
 *   <script src="/assets/footer.js" data-product="Viaduct" data-links="…"></script>
 *
 * Renders link columns over a large Wodiom wordmark that runs off the bottom
 * of the page: the product (its icon, name and one line), the product's own
 * links, Legal, and Wodiom (the studio and the support address). Uses the
 * page's CSS vars (--ink, --body, --mute, --hair, --surface, --elevated) and
 * picks up whichever accent the page defines: --accent, else --brass, else
 * --teal.
 *
 * data-links is a "Label|href" list separated by commas. Privacy, Terms,
 * Security and License go under Legal; a mailto: link is dropped, since the
 * Wodiom column always carries the support address; everything else goes
 * under the product's name. Without data-links-only="1", About and GitHub
 * are added to the Wodiom column. data-contact and data-github point those
 * elsewhere. data-product names the product; its icon and line come from
 * PRODUCTS below. data-title names the column data-links fills when there
 * is no product. Nothing here carries a year.
 *
 * The studio pages (/, /about/, 404) use data-studio="1" instead of
 * data-product: the first
 * column is the studio (its icon and one line), an Apps column lists every
 * app in APPS, and the Wodiom column carries About and the support address.
 *
 * On a product page, add data-more="1" to render a "More from Wodiom"
 * strip above the footer: every app in APPS except the one named by
 * data-product, shown as its shelf cover. A new app is one entry in APPS.
 */
(function () {
  var APPS = [
    {
      name: "Spyglass",
      href: "/spyglass/",
      cover: "/assets/spyglass-cover.webp",
      alt: "The Spyglass cover: See inside any file, with a rendered Markdown file in the lens of a brass spyglass",
      line: "Press Space on a notebook, a zip or a Google Doc and see what's inside."
    },
    {
      name: "Viaduct",
      href: "/viaduct/",
      cover: "/assets/viaduct-cover.webp",
      alt: "The Viaduct cover: Chrome extensions, in every Safari, beside the Add to Safari button and the Install on iPhone or iPad sheet",
      line: "Get Chrome extensions into Safari straight from the Chrome Web Store, or drop one in, without opening a terminal."
    },
    {
      name: "Lavaduct",
      href: "/lavaduct/",
      cover: "/assets/lavaduct-cover.webp",
      alt: "The Lavaduct cover: Chrome extensions, in Firefox, written inside the opening of an orange arch",
      line: "Turn Chrome extensions into Firefox add-ons that stay after Firefox quits, on Windows, Linux and macOS."
    },
    {
      name: "Lector",
      href: "/lector/",
      cover: "/assets/lector-cover.webp",
      alt: "The Lector cover: a page of Japanese text with one line repainted in English by Lector",
      line: "Press a shortcut and the text on your screen is copied, or translated in place, on your Mac."
    },
    {
      name: "Lampblack",
      href: "/lampblack/",
      cover: "/assets/lampblack-cover.webp",
      alt: "The Lampblack cover: Your whole Dock, dark, over a magnified Dock of dark icons with Lampblack’s lamp in the middle",
      line: "Give a dark icon to the apps macOS leaves bright in the Dark icon style."
    },
    {
      name: "Viaduct CLI",
      href: "/viaduct-cli/",
      cover: "/assets/viaduct-cli-cover.webp",
      alt: "The Viaduct CLI cover: viaduct with a teal terminal cursor, Port your Chrome extension to Safari, in one command, and npm i -g @wodiom/viaduct",
      line: "Port your Chrome extension to Safari and build a signed app, from your terminal."
    },
    {
      name: "Lavaduct CLI",
      href: "/lavaduct-cli/",
      cover: "/assets/lavaduct-cli-cover.webp",
      alt: "The Lavaduct CLI cover: a diff on warm paper, .crx struck out on a Chrome line and .xpi added on a Firefox line, over Port your Chrome extension to Firefox and npm i -g @wodiom/lavaduct",
      line: "Port your Chrome extension to Firefox and install it, from your terminal."
    }
  ];

  // What the footer's first column shows for each product.
  var PRODUCTS = {
    "Spyglass": { href: "/spyglass/", icon: "/spyglass/assets/spyglass-appicon-dark-160.webp", tag: "Quick Look for the files Finder can't show." },
    "Viaduct": { href: "/viaduct/", icon: "/viaduct/assets/viaduct-icon-dark-160.webp", tag: "Chrome extensions in Safari." },
    "Viaduct CLI": { href: "/viaduct-cli/", icon: "/viaduct/assets/viaduct-icon-dark-160.webp", tag: "Chrome extensions to Safari in one command." },
    "Lavaduct": { href: "/lavaduct/", icon: "/lavaduct/assets/lavaduct-appicon-dark-160.webp", tag: "Chrome extensions in Firefox." },
    "Lavaduct CLI": { href: "/lavaduct-cli/", icon: "/lavaduct/assets/lavaduct-appicon-dark-160.webp", tag: "Chrome extensions to Firefox in one command." },
    "Lector": { href: "/lector/", icon: "/lector/assets/lector-appicon-dark-160.webp", tag: "Copy or translate any text on your screen." },
    "Lampblack": { href: "/lampblack/", icon: "/lampblack/assets/lampblack-appicon-dark-160.webp", tag: "Dark icons for the apps that don't ship one." }
  };

  // The Wodiom wordmark in Satoshi Bold, outlined, with the W swapped for the
  // folding-rule mark from the icon. One path per letter so each can move.
  var WORDMARK =
    '<svg viewBox="-48.03 0 3759.03 757" aria-hidden="true" focusable="false" fill="currentColor">' +
    '<g class="mel-glyph mel-glyph--mark" style="--i:0"><path transform="translate(-48.03 13) scale(11.32) translate(-21.5 -31.7)" d="M87.9,92.2L104.8,40.3L93.7,36.6L76.7,88.5C75.7,91.7 77.4,95 80.5,96C83.5,97 87,95.2 87.9,92.2ZM69.4,47.4C70.7,44.4 69.3,41 66.2,39.8C63.2,38.5 59.8,39.9 58.6,43L40.2,88.2C39,91.2 40.5,94.6 43.4,95.8C46.5,97.1 49.9,95.6 51.2,92.6L69.4,47.4ZM45.7,71.3L34.3,36.6L23.2,40.3L38.7,88.2L39,87.7L45.7,71.3ZM64.7,62.6L75.2,88.7C75.3,88.5 75.3,88.3 75.4,88.2L81,71.3L71,46.9C70.9,47.2 70.8,47.6 70.7,47.9L64.7,62.6ZM41.3,77.1C40.7,77.3 40,76.9 39.8,76.4L29,43C28.7,42.3 29.1,41.7 29.7,41.5C30.4,41.2 31,41.6 31.2,42.2L42.1,75.6C42.3,76.2 42,76.9 41.3,77.1ZM98.3,41.5C98.9,41.7 99.3,42.3 99,43L88.2,76.4C88,76.9 87.3,77.3 86.7,77.1C86,76.9 85.7,76.2 85.9,75.6L96.8,42.2C97,41.6 97.6,41.2 98.3,41.5ZM52.5,76.7C52.2,77.4 51.6,77.6 50.9,77.4C50.4,77.2 50.1,76.4 50.3,75.9L57.6,57.7C57.9,57.1 58.6,56.8 59.2,57.1C59.8,57.3 60.1,58 59.9,58.6L52.5,76.7ZM70.4,57.7L77.7,75.9C77.9,76.4 77.6,77.2 77.1,77.4C76.4,77.6 75.8,77.4 75.5,76.7L68.1,58.6C67.9,58 68.2,57.3 68.8,57.1C69.4,56.8 70.1,57.1 70.4,57.7ZM21.5,35.4L22.7,39L33.9,35.3L32.8,31.7L21.5,35.4ZM94.1,35.3L105.3,39L106.5,35.4L95.2,31.7L94.1,35.3ZM65.9,45.2C65.9,46.2 65,47.1 64,47.1C63,47.1 62.1,46.2 62.1,45.2C62.1,44.1 63,43.3 64,43.3C65,43.3 65.9,44.1 65.9,45.2ZM45.7,92.3C44.6,92.3 43.8,91.5 43.8,90.4C43.8,89.4 44.6,88.4 45.7,88.4C46.8,88.4 47.6,89.4 47.6,90.4C47.6,91.5 46.8,92.3 45.7,92.3ZM82.3,88.4C83.4,88.4 84.2,89.4 84.2,90.4C84.2,91.5 83.4,92.3 82.3,92.3C81.2,92.3 80.4,91.5 80.4,90.4C80.4,89.4 81.2,88.4 82.3,88.4Z"/></g>' +
    '<path class="mel-glyph" style="--i:1" d="M1032.5 683.5Q958 611 958 496Q958 381 1032.5 308.5Q1107 236 1222 236Q1337 236 1411.5 308.5Q1486 381 1486 496Q1486 611 1411.5 683.5Q1337 756 1222 756Q1107 756 1032.5 683.5ZM1119.5 387Q1080 429 1080 496Q1080 563 1119.5 605Q1159 647 1222 647Q1285 647 1324.5 605Q1364 563 1364 496Q1364 429 1324.5 387Q1285 345 1222 345Q1159 345 1119.5 387Z"/>' +
    '<path class="mel-glyph" style="--i:2" d="M1761 757Q1655 757 1592 686Q1529 615 1529 499Q1529 382 1593.5 308.5Q1658 235 1768 235Q1820 235 1863 255.5Q1906 276 1929 313V0H2050V744H1938L1930 667Q1908 709 1863 733Q1818 757 1761 757ZM1688 603.5Q1725 645 1788 645Q1851 645 1889.5 603.5Q1928 562 1928 495Q1928 428 1889.5 386Q1851 344 1788 344Q1725 344 1688 386Q1651 428 1651 495Q1651 562 1688 603.5Z"/>' +
    '<path class="mel-glyph" style="--i:3" d="M2213 151Q2182 151 2160 129.5Q2138 108 2138 77Q2138 46 2159.5 25Q2181 4 2213 4Q2243 4 2264.5 25Q2286 46 2286 77Q2286 108 2264.5 129.5Q2243 151 2213 151Z"/>' +
    '<path class="mel-glyph" style="--i:4" d="M2152 744V250H2274V744Z"/>' +
    '<path class="mel-glyph" style="--i:5" d="M2420.5 683.5Q2346 611 2346 496Q2346 381 2420.5 308.5Q2495 236 2610 236Q2725 236 2799.5 308.5Q2874 381 2874 496Q2874 611 2799.5 683.5Q2725 756 2610 756Q2495 756 2420.5 683.5ZM2507.5 387Q2468 429 2468 496Q2468 563 2507.5 605Q2547 647 2610 647Q2673 647 2712.5 605Q2752 563 2752 496Q2752 429 2712.5 387Q2673 345 2610 345Q2547 345 2507.5 387Z"/>' +
    '<path class="mel-glyph" style="--i:6" d="M3068 744H2946V250H3058L3068 308Q3113 235 3214 235Q3324 235 3367 329Q3386 286 3428 260.5Q3470 235 3525 235Q3614 235 3662.5 284.5Q3711 334 3711 421V744H3590V453Q3590 401 3564 373Q3538 345 3494 345Q3448 345 3419 375.5Q3390 406 3390 464V744H3268V452Q3268 401 3242.5 373.5Q3217 346 3173 346Q3127 346 3097.5 376.5Q3068 407 3068 464Z"/>' +
    "</svg>";

  var script = document.currentScript;
  var d = script ? script.dataset : {};

  var studioMode = d.studio === "1";
  var product = d.product || "";
  var info = studioMode
    ? { href: "/", icon: "/assets/wodiom-appicon-160.png", tag: "An independent software and technology studio." }
    : PRODUCTS[product];
  var contact = d.contact || "mailto:support@wodiom.com";
  var github = d.github || "https://github.com/Wodiom";

  // Sort data-links ("Label|href, Label|href") into columns.
  var LEGAL = /^(privacy|terms|security|license)$/i;
  var own = [], legal = [];
  if (d.links) {
    d.links.split(",").forEach(function (pair) {
      var parts = pair.split("|");
      var label = (parts[0] || "").trim();
      var href = (parts[1] || "").trim();
      if (!label || !href || /^mailto:/i.test(href)) return;
      (LEGAL.test(label) ? legal : own).push({ label: label, href: href });
    });
  }
  var studio = studioMode ? [{ label: "About", href: "/about/" }] : [{ label: "Studio", href: "/" }];
  if (!studioMode && d.linksOnly !== "1") {
    studio.push({ label: "About", href: "/about/" });
    studio.push({ label: "GitHub", href: github });
  }
  studio.push({ label: contact.replace(/^mailto:/i, ""), href: contact });

  var accent = "var(--accent,var(--brass,var(--teal,currentColor)))";
  var spring = "cubic-bezier(.34,1.56,.64,1)";
  var ease = "cubic-bezier(.2,.8,.2,1)";
  var display = "'Cabinet Grotesk','Inter',sans-serif";
  if (!document.getElementById("mel-footer-style")) {
    var css = document.createElement("style");
    css.id = "mel-footer-style";
    css.textContent = [
      // Footer: columns, then the wordmark bleeding off the bottom edge.
      ".mel-footer{border-top:1px solid var(--hair);margin-top:clamp(32px,6vh,64px);overflow:hidden;font-size:14.5px;color:var(--body,var(--mute))}",
      ".mel-footer .mel-wrap{max-width:1080px;margin:0 auto;padding:0 24px}",
      ".mel-cols{display:grid;grid-template-columns:1.4fr repeat(var(--mel-n),1fr);gap:32px;padding:56px 0 64px}",
      ".mel-brand{display:inline-flex;align-items:center;gap:12px;font:700 19px " + display + ";color:var(--ink);text-decoration:none}",
      ".mel-brand img{width:40px;height:40px;border-radius:10px;transition:rotate .6s " + spring + ",scale .6s " + spring + "}",
      ".mel-tag{margin:14px 0 0;max-width:28ch;font-size:14.5px;line-height:1.55}",
      ".mel-h{margin:0 0 8px;font-size:13px;font-weight:600;color:var(--ink)}",
      // Each link fills its row, so the pointer doesn't have to land on the
      // text: the row lights up, an arrow slides in, the column's other links dim.
      ".mel-col ul{list-style:none;margin:0 -12px;padding:0;display:grid;gap:2px;max-width:252px}",
      ".mel-col a{display:flex;align-items:center;gap:8px;padding:9px 12px;border-radius:12px;color:var(--body,var(--mute));text-decoration:none;overflow-wrap:break-word;transition:color .1s,background-color .1s,scale .2s " + spring + "}",
      ".mel-col a span{transition:translate .22s " + spring + "}",
      ".mel-col a::after{content:'\\2192';margin-left:auto;color:" + accent + ";font-weight:600;opacity:0;translate:-10px 0;transition:opacity .1s,translate .22s " + spring + "}",
      ".mel-col a:active{scale:.97}",
      ".mel-col a:focus-visible{color:var(--ink);outline:2px solid " + accent + ";outline-offset:0}",
      "@media(hover:hover){",
        ".mel-col ul:has(a:hover) a:not(:hover){color:var(--mute)}",
        ".mel-col a:hover{color:var(--ink);background-color:color-mix(in oklab," + accent + " 11%,transparent)}",
        ".mel-col a:hover span{translate:3px 0}",
        ".mel-col a:hover::after{opacity:1;translate:0 0}",
        ".mel-brand:hover img{rotate:-10deg;scale:1.08}",
      "}",
      ".mel-wordmark{display:block;margin-bottom:-2.6%;color:rgba(255,255,255,.06);border-radius:8px}",
      ".mel-wordmark svg{display:block;width:100%;height:auto;overflow:visible}",
      ".mel-wordmark:focus-visible{outline:2px solid " + accent + ";outline-offset:4px}",
      ".mel-glyph{transform-box:fill-box;transform-origin:50% 100%}",
      // More from Wodiom: big cover cards, two to a row.
      ".mel-more{padding:clamp(64px,10vh,112px) 0 clamp(56px,8vh,88px)}",
      ".mel-more .mel-wrap{max-width:1080px;margin:0 auto;padding:0 24px}",
      ".mel-more h2{font-family:" + display + ";font-size:clamp(2rem,4.4vw,3rem);font-weight:800;letter-spacing:-.02em;line-height:1.04;color:var(--ink);margin:0 0 36px;text-align:center}",
      ".mel-more-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}",
      ".mel-app{display:block;padding:10px 10px 26px;border-radius:28px;background:var(--surface);color:inherit;text-decoration:none;transition:background-color .25s,translate .55s " + spring + ",rotate .55s " + spring + ",scale .3s " + spring + "}",
      ".mel-app:focus-visible{outline:2px solid " + accent + ";outline-offset:4px}",
      ".mel-cover{border-radius:20px;overflow:hidden}",
      ".mel-cover img{display:block;width:100%;height:auto;aspect-ratio:1200/630;object-fit:cover;transition:scale .7s " + ease + "}",
      ".mel-app h3{font-family:" + display + ";font-size:24px;font-weight:700;letter-spacing:-.01em;line-height:1.15;color:var(--ink);margin:20px 18px 6px}",
      ".mel-app p{font-size:16px;line-height:1.55;color:var(--body,var(--mute));margin:0 18px;max-width:46ch}",
      ".mel-app:active{scale:.97}",
      "@media(hover:hover){",
        ".mel-app:hover{background-color:var(--elevated,var(--surface));translate:0 -8px;rotate:-.8deg}",
        ".mel-app:nth-child(even):hover{rotate:.8deg}",
        ".mel-app:hover .mel-cover img{scale:1.05}",
      "}",
      // Entrances, set only by the script below when motion is allowed.
      ".mel-rise{opacity:0;transform:translateY(28px) scale(.96)}",
      ".mel-rise.mel-in{opacity:1;transform:none;transition:opacity .5s " + ease + ",transform .8s " + spring + ";transition-delay:calc(var(--mel-i,0) * 65ms)}",
      ".mel-wordmark.mel-wait .mel-glyph{opacity:0}",
      ".mel-wordmark.mel-in .mel-glyph--mark{animation:mel-mark .9s " + spring + " backwards}",
      ".mel-wordmark.mel-in .mel-glyph:not(.mel-glyph--mark){animation:mel-glyph 1s cubic-bezier(.25,1.3,.5,1) backwards;animation-delay:calc(120ms + var(--i) * 75ms)}",
      "@keyframes mel-mark{from{opacity:0;scale:.4;rotate:-25deg}}",
      "@keyframes mel-glyph{from{opacity:0;translate:0 75%;rotate:-8deg}}",
      "@media(max-width:760px){",
        ".mel-cols{grid-template-columns:1fr 1fr;gap:32px 20px}",
        ".mel-cols>:first-child,.mel-cols>:last-child:nth-child(even){grid-column:1/-1}",
        ".mel-more-grid{grid-template-columns:1fr;gap:16px}",
        ".mel-app h3{font-size:21px;margin:16px 12px 4px}",
        ".mel-app p{font-size:15px;margin:0 12px}",
      "}",
      "@media(prefers-reduced-motion:reduce){.mel-footer *,.mel-more *,.mel-app{transition:none!important;animation:none!important}}"
    ].join("");
    document.head.appendChild(css);
  }

  function col(title, links) {
    return '<nav class="mel-col" aria-label="' + title + '"><p class="mel-h">' + title + "</p><ul>" +
      links.map(function (l) {
        return '<li><a href="' + l.href + '"><span>' + l.label + "</span></a></li>";
      }).join("") + "</ul></nav>";
  }

  var columns = [];
  if (studioMode) columns.push(col("Apps", APPS.map(function (app) { return { label: app.name, href: app.href }; })));
  if (own.length) columns.push(col(product || d.title || "Links", own));
  if (legal.length) columns.push(col("Legal", legal));
  columns.push(col("Wodiom", studio));

  var brandName = studioMode ? "Wodiom" : product;
  var brandHtml = brandName
    ? '<a class="mel-brand" href="' + (info ? info.href : "/") + '">' +
        (info ? '<img src="' + info.icon + '" alt="" width="40" height="40" loading="lazy" decoding="async">' : "") +
        brandName + "</a>" +
        (info ? '<p class="mel-tag">' + info.tag + "</p>" : "")
    : "";

  var footer = document.createElement("footer");
  footer.className = "mel-footer";
  footer.innerHTML =
    '<div class="mel-wrap">' +
      '<div class="mel-cols" style="--mel-n:' + columns.length + '">' +
        "<div>" + brandHtml + "</div>" + columns.join("") +
      "</div>" +
      '<a class="mel-wordmark" href="/" aria-label="Wodiom">' + WORDMARK + "</a>" +
    "</div>";

  var nodes = [];
  var more = null;
  if (d.more === "1") {
    var others = APPS.filter(function (app) { return app.name !== product; });
    if (others.length) {
      more = document.createElement("section");
      more.className = "mel-more";
      more.setAttribute("aria-labelledby", "mel-more-title");
      more.innerHTML =
        '<div class="mel-wrap">' +
          '<h2 id="mel-more-title">More from Wodiom</h2>' +
          '<div class="mel-more-grid">' +
            others.map(function (app) {
              return '<a class="mel-app" href="' + app.href + '">' +
                '<div class="mel-cover"><img src="' + app.cover + '" alt="' + app.alt +
                  '" width="1200" height="630" loading="lazy" decoding="async"></div>' +
                "<h3>" + app.name + "</h3>" +
                "<p>" + app.line + "</p>" +
              "</a>";
            }).join("") +
          "</div>" +
        "</div>";
      nodes.push(more);
    }
  }
  nodes.push(footer);

  // Render where an explicit placeholder sits, else at end of body.
  var mount = document.getElementById("site-footer");
  if (mount) mount.replaceWith.apply(mount, nodes);
  else nodes.forEach(function (n) { document.body.appendChild(n); });

  // Entrances: the heading, cards and columns rise in a cascade, and the
  // wordmark builds letter by letter. Skipped with reduced motion.
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target;
      io.unobserve(el);
      el.classList.add("mel-in");
      el.classList.remove("mel-wait");
      // Once landed, drop the entrance so hover transitions run undelayed.
      if (!el.classList.contains("mel-rise")) return;
      var i = +el.style.getPropertyValue("--mel-i") || 0;
      setTimeout(function () { el.classList.remove("mel-rise", "mel-in"); }, 900 + i * 65);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  function rise(list) {
    Array.prototype.forEach.call(list, function (el, i) {
      el.classList.add("mel-rise");
      el.style.setProperty("--mel-i", i);
      io.observe(el);
    });
  }
  if (more) {
    rise(more.querySelectorAll("h2"));
    rise(more.querySelectorAll(".mel-app"));
  }
  rise(footer.querySelectorAll(".mel-cols > *"));
  var wordmark = footer.querySelector(".mel-wordmark");
  wordmark.classList.add("mel-wait");
  io.observe(wordmark);
})();
