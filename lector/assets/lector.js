/* Lector page behaviour on top of the scrollcraft engine. The engine owns
   scroll. This file owns the nav and its glass, the tablet's carving and when
   the first clip may load. The hero is CSS alone. */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  var sc = ScrollCraft.mount(document.body);

  /* ---- The first clip waits for the page -----------------------------------------
     The engine fetches every clip within three screens of the reader, and the
     demo sits right under the hero, so its 2 to 5 MB would download alongside
     the page itself. Its sources wait in data-src and data-src-mobile, which the
     engine doesn't read, until the page has loaded or the reader scrolls, taps
     or presses a key. With Save-Data on, only the reader starts it. */
  (function () {
    var held = document.querySelectorAll('video[data-src]');
    if (!held.length || reduce) return;
    var GESTURES = ['scroll', 'pointerdown', 'keydown'];
    var released = false;
    function release() {
      if (released) return;
      released = true;
      removeEventListener('load', release);
      GESTURES.forEach(function (t) { removeEventListener(t, release); });
      for (var i = 0; i < held.length; i++) {
        var v = held[i];
        v.setAttribute('data-sc-src', v.getAttribute('data-src'));
        var m = v.getAttribute('data-src-mobile');
        if (m) v.setAttribute('data-sc-src-mobile', m);
      }
      sc.read();
    }
    GESTURES.forEach(function (t) { addEventListener(t, release, { passive: true }); });
    if (!(navigator.connection && navigator.connection.saveData)) addEventListener('load', release);
  })();

  /* ---- Nav weight on scroll ------------------------------------------------ */
  var nav = document.getElementById('nav');
  if (nav && 'IntersectionObserver' in window) {
    var top = document.createElement('div');
    top.style.cssText = 'position:absolute;top:0;left:0;width:1px;height:12px;pointer-events:none';
    document.body.prepend(top);
    new IntersectionObserver(function (es) { nav.classList.toggle('scrolled', !es[0].isIntersecting); }).observe(top);
  }

  /* ---- Languages: the tablet is carved as it comes into view ---------------- */
  var slab = document.getElementById('slab');
  if (slab) {
    if (reduce || !('IntersectionObserver' in window)) slab.classList.add('cut');
    else new IntersectionObserver(function (es, io) {
      if (es[0].isIntersecting) { slab.classList.add('cut'); io.disconnect(); }
    }, { threshold: .45 }).observe(slab);
  }

  /* ---- Glass nav --------------------------------------------------------------
     React Bits' GlassSurface, ported the same way as the other product pages.
     Only Chromium resolves url() inside backdrop-filter, so everyone else
     keeps the plain blur. */
  (function () {
    var pill = document.querySelector('.nav-pill');
    var map = document.getElementById('nav-glass-map');
    if (!pill || !map) return;
    var ua = navigator.userAgent;
    var probe = document.createElement('div');
    probe.style.backdropFilter = 'url(#nav-glass)';
    var supported = probe.style.backdropFilter !== '' &&
      !(/Safari/.test(ua) && !/Chrome/.test(ua)) && !/Firefox/.test(ua);
    if (!supported) return;
    function buildMap() {
      var r = pill.getBoundingClientRect();
      var w = Math.round(r.width), h = Math.round(r.height);
      if (!w || !h) return;
      var radius = 16;
      var edge = Math.min(w, h) * 0.035;
      var svg =
        '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' +
          '<defs>' +
            '<linearGradient id="r" x1="100%" y1="0%" x2="0%" y2="0%">' +
              '<stop offset="0%" stop-color="#0000"/><stop offset="100%" stop-color="red"/></linearGradient>' +
            '<linearGradient id="b" x1="0%" y1="0%" x2="0%" y2="100%">' +
              '<stop offset="0%" stop-color="#0000"/><stop offset="100%" stop-color="blue"/></linearGradient>' +
          '</defs>' +
          '<rect width="' + w + '" height="' + h + '" fill="black"/>' +
          '<rect width="' + w + '" height="' + h + '" rx="' + radius + '" fill="url(#r)"/>' +
          '<rect width="' + w + '" height="' + h + '" rx="' + radius + '" fill="url(#b)" style="mix-blend-mode:difference"/>' +
          '<rect x="' + edge + '" y="' + edge + '" width="' + (w - edge * 2) + '" height="' + (h - edge * 2) + '"' +
            ' rx="' + radius + '" fill="hsl(0 0% 50% / 0.93)" style="filter:blur(11px)"/>' +
        '</svg>';
      map.setAttribute('href', 'data:image/svg+xml,' + encodeURIComponent(svg));
    }
    buildMap();
    root.classList.add('glassy');
    if (window.ResizeObserver) new ResizeObserver(buildMap).observe(pill);
    else addEventListener('resize', buildMap);
  })();
})();
