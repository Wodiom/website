/* Lampblack page behaviour on top of the scrollcraft engine. The engine pins
   the hero and reveals the sections. This file owns the nav, the Dock's
   magnification wave and the icon that comes apart. */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  ScrollCraft.mount(document.body);

  function clamp(v, lo, hi) { return v < lo ? lo : v > hi ? hi : v; }
  function ramp(v, from, to) { return clamp((v - from) / (to - from), 0, 1); }
  function ease(t) { return t * t * (3 - 2 * t); }

  /* Runs `frame` on every animation frame while `el` is on screen, or for as
     long as `frame` asks for another, and again when the window changes
     size. Nothing listens to scroll. */
  function whileVisible(el, frame, resized) {
    var raf = 0, on = false;
    function tick() { raf = 0; if (frame() || on) raf = requestAnimationFrame(tick); }
    function kick() { if (!raf) raf = requestAnimationFrame(tick); }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { on = es[0].isIntersecting; if (on) kick(); }).observe(el);
    } else { on = true; }
    addEventListener('resize', function () { if (resized) resized(); kick(); });
    kick();
  }

  /* ---- Nav weight on scroll ------------------------------------------------ */
  var nav = document.getElementById('nav');
  if (nav && 'IntersectionObserver' in window) {
    var top = document.createElement('div');
    top.style.cssText = 'position:absolute;top:0;left:0;width:1px;height:12px;pointer-events:none';
    document.body.prepend(top);
    new IntersectionObserver(function (es) { nav.classList.toggle('scrolled', !es[0].isIntersecting); }).observe(top);
  }

  /* ---- The Dock ---------------------------------------------------------------
     Scroll position stands in for the pointer, and the pointer crosses the
     Dock twice. `w` is where it is along the Dock, in tiles. It starts off the
     left end and runs out past the right: that pass is the Mac switching to
     the Dark icon style, and every icon that has a dark version takes it as
     the crest reaches it. The bright tiles are the apps that ship none, so
     they swell and stay as they are. Then the pointer comes back, slower, and
     that pass is Lampblack: each bright tile turns dark at the crest. A tile
     within `reach` of the pointer swells on a cosine bell, as the real Dock
     does, and slides sideways by the room its neighbours took. A marked tile
     fades to its dark icon on its own clock, so a tile is always whole in one
     state or the other. When the last bright tile has turned, the hero is
     marked `turned` and the headline changes with it. With reduced motion
     nothing swells or slides; the tiles still turn as the page scrolls. */
  (function () {
    var dock = document.getElementById('dock');
    if (!dock) return;
    var act = dock.closest('[data-sc-act]');
    var shelf = dock.querySelector('.dock__shelf');
    var START = 0.03, BACK = 0.38, END = 0.9;   // out, then back, as shares of the pin
    var tiles = [], size = 0, width = 0, reach = 0, gain = 0, first = -1, pass = 0;
    var shown = null, drawn = null;

    function measure() {
      tiles = [];
      first = -1;
      var all = dock.querySelectorAll('.tile');
      for (var i = 0; i < all.length; i++) {
        if (all[i].offsetParent === null) continue;
        tiles.push({ el: all[i], bright: all[i].classList.contains('tile--bright') });
        if (first < 0 && tiles[tiles.length - 1].bright) first = tiles.length - 1;
      }
      size = tiles[0].el.offsetWidth;
      width = dock.offsetWidth;
      var crest = parseFloat(getComputedStyle(act).getPropertyValue('--crest')) || 1.75;
      gain = reduce ? 0 : crest - 1;
      reach = tiles.length > 8 ? 2.6 : 2.1;
      pass = tiles.length - 1 + 2 * reach;
      shown = drawn = null;
    }

    /* How far the pointer has gone, in tiles: one `pass` out, one back. */
    function target() {
      var r = act.getBoundingClientRect();
      var travel = r.height - innerHeight;
      var p = travel > 0 ? clamp(-r.top / travel, 0, 1) : 0;
      return pass * (ramp(p, START, BACK) + ramp(p, BACK, END));
    }

    function draw(gone) {
      var back = gone > pass;
      var w = -reach + (back ? 2 * pass - gone : gone);
      var scales = [], extra = 0, i;
      for (i = 0; i < tiles.length; i++) {
        var u = (i - w) / reach;
        var bell = Math.abs(u) < 1 ? Math.pow(Math.cos(u * Math.PI / 2), 2) : 0;
        scales[i] = 1 + gain * bell;
        extra += gain * bell * size;
      }
      var x = -extra / 2;
      for (i = 0; i < tiles.length; i++) {
        var grown = (scales[i] - 1) * size;
        tiles[i].el.style.transform = 'translate3d(' + (x + grown / 2).toFixed(2) + 'px,0,0) scale(' + scales[i].toFixed(4) + ')';
        x += grown;
        tiles[i].el.classList.toggle('is-dark', tiles[i].bright ? back && w <= i : back || w >= i);
      }
      var turned = back && w <= first - 0.5;
      act.classList.toggle('turned', turned);
      act.classList.toggle('fixing', back && !turned);
      shelf.style.transform = 'scaleX(' + ((width + extra) / width).toFixed(4) + ')';
      // scrollcraft's shoot script flags scroll that changes nothing, and it
      // can't see this motion from the engine's own state, so the stage
      // reports it: how far the pointer has gone, and when it has left.
      dock.setAttribute('data-sc-verify-state', gone.toFixed(2));
      dock.setAttribute('data-sc-verify-hold', gone >= 2 * pass ? 'true' : 'false');
    }

    measure();
    whileVisible(act, function () {
      var goal = target();
      if (shown === null || reduce) shown = goal;
      else shown += (goal - shown) * 0.18;
      var settled = Math.abs(goal - shown) < 0.002;
      if (settled) shown = goal;
      if (shown !== drawn) { draw(shown); drawn = shown; }
      return !settled;
    }, measure);
  })();

  /* ---- The icon comes apart ------------------------------------------------------
     `t` runs from 0 to 1 over the scroll through the tall section, while its
     grid sticks. The rig tips back, the logo lifts off the light icon, the
     light icon slides away, the system's dark plate rises under the logo, and
     the rig turns to face the reader again as the finished dark icon. With
     reduced motion it stays as one still: tipped back, logo in the air, plate
     beneath. */
  (function () {
    var fig = document.getElementById('apart');
    if (!fig) return;
    var rig = fig.querySelector('.apart__rig');
    var light = fig.querySelector('.apart__light');
    var logo = fig.querySelector('.apart__logo');
    var plate = fig.querySelector('.apart__plate');
    var dark = fig.querySelector('.apart__dark');
    var last = -1;

    function draw(t) {
      var tip = ease(ramp(t, 0.04, 0.24)) * (1 - ease(ramp(t, 0.76, 0.96)));
      var lift = ease(ramp(t, 0.12, 0.34)) * (1 - ease(ramp(t, 0.62, 0.84)));
      var gone = ease(ramp(t, 0.30, 0.50));
      var under = ease(ramp(t, 0.36, 0.50));
      var rise = ease(ramp(t, 0.52, 0.80));
      var done = ramp(t, 0.92, 1);
      var side = fig.offsetWidth;

      rig.style.transform = 'rotateX(' + (tip * 56).toFixed(2) + 'deg) rotateZ(' + (tip * -38).toFixed(2) + 'deg)';
      logo.style.opacity = (1 - done).toFixed(3);
      logo.style.transform = 'translate3d(0,0,' + (lift * side * 0.3).toFixed(1) + 'px)';
      light.style.opacity = (1 - ease(ramp(t, 0.30, 0.44))).toFixed(3);
      light.style.transform = 'translate3d(' + (gone * side * 0.6).toFixed(1) + 'px,0,0)';
      plate.style.opacity = (under * (1 - done)).toFixed(3);
      plate.style.transform = 'translate3d(0,0,' + ((1 - rise) * side * -0.26).toFixed(1) + 'px)';
      dark.style.opacity = done.toFixed(3);
    }

    if (reduce) { draw(0.56); return; }
    whileVisible(fig, function () {
      var r = fig.closest('.how').getBoundingClientRect();
      var t = ramp(-r.top, -innerHeight * 0.25, r.height - innerHeight * 1.15);
      if (t !== last) { draw(t); last = t; }
      return false;
    });
  })();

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
