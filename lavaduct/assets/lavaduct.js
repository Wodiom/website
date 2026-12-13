/* Lavaduct page behaviour on top of the scrollcraft engine. The engine owns
   scroll. This file decides the hero's mode before the engine mounts, and
   owns when the clip may load, the nav, the glass nav, the page's heat in
   the restart act, and the lava field behind the hero. */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- The hero's mode ----------------------------------------------------------
     The head script adds html.hero-live unless motion is reduced. Without it
     the hero is a plain stack and must not be pinned, so it stops being an
     act before the engine reads the page. */
  var hero = document.getElementById('top');
  if (hero && !root.classList.contains('hero-live')) {
    hero.removeAttribute('data-sc-act');
    hero.removeAttribute('data-sc-span');
  }

  var sc = ScrollCraft.mount(document.body);

  /* ---- The clip waits for the page ----------------------------------------------
     The engine fetches every clip within three screens, and this one is in
     the hero, so it would download alongside the page. Its sources wait in
     data-src and data-src-mobile, which the engine doesn't read, until the
     page has loaded or the reader scrolls, taps or presses a key. With
     Save-Data on, only the reader starts it; with reduced motion, nothing does. */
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

  /* ---- Heat -------------------------------------------------------------------
     The restart act's progress sets the page's temperature: lit while Firefox
     is open, cooling to basalt as it quits (p .16 to .30), cold while it's
     closed, and heating again as Lavaduct loads the add-ons (p .40 to .68).
     Outside the act the page is always lit. lavaduct.css mixes the canvas,
     the surfaces and the accent with --heat. Reduced motion keeps it: it's a
     change of colour, nothing travels. */
  (function () {
    var act = document.getElementById('how');
    if (!act || !('IntersectionObserver' in window)) return;
    function smooth(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * (3 - 2 * x); }
    function heatAt(p) {
      if (!(p > 0 && p < 1)) return 1;
      if (p < 0.16) return 1;
      if (p < 0.30) return 1 - smooth((p - 0.16) / 0.14);
      if (p < 0.40) return 0;
      return smooth((p - 0.40) / 0.28);
    }
    var last = -1, raf = 0, near = false;
    function set(h) {
      h = Math.round(h * 1000) / 1000;
      if (h === last) return;
      last = h;
      root.style.setProperty('--heat', h);
    }
    function frame() {
      set(heatAt(parseFloat(act.style.getPropertyValue('--sc-p'))));
      raf = near ? requestAnimationFrame(frame) : 0;
    }
    new IntersectionObserver(function (es) {
      near = es[0].isIntersecting;
      if (near && !raf) raf = requestAnimationFrame(frame);
      if (!near) set(1);
    }, { rootMargin: '25% 0px' }).observe(act);
  })();

  /* ---- The store button -------------------------------------------------------
     --sp on .store is how far the store frame has crossed the screen: 0 as
     its top enters at the bottom, 1 as its bottom leaves at the top, 0.5 when
     it's centred. lavaduct.css fills the progress bar from it; data-state
     picks which of the button's states shows. */
  (function () {
    var fig = document.querySelector('.store');
    if (!fig || !('IntersectionObserver' in window)) return;
    var page = fig.querySelector('.store__page');
    var raf = 0, near = false, lastP = -1, lastS = '';
    function frame() {
      var r = page.getBoundingClientRect(), vh = innerHeight;
      var p = (vh - r.top) / (vh + r.height);
      p = Math.round((p < 0 ? 0 : p > 1 ? 1 : p) * 1000) / 1000;
      if (p !== lastP) { lastP = p; fig.style.setProperty('--sp', p); }
      var s = p < 0.38 ? 'add' : p < 0.58 ? 'busy' : 'done';
      if (s !== lastS) { lastS = s; fig.setAttribute('data-state', s); }
      raf = near ? requestAnimationFrame(frame) : 0;
    }
    frame();
    new IntersectionObserver(function (es) {
      near = es[0].isIntersecting;
      if (near && !raf) raf = requestAnimationFrame(frame);
    }, { rootMargin: '10% 0px' }).observe(fig);
  })();

  /* ---- Leader lines --------------------------------------------------------------
     In Your Firefox, a line from each dot on the Settings window to its note:
     across to the middle of the gap, then up or down to the note's title, then
     in. Drawn from layout offsets rather than on-screen boxes, so the window's
     entrance transform doesn't bend them; redrawn when the layout changes. The
     CSS hides the svg under 900px, where the notes stack. */
  (function () {
    var anno = document.querySelector('.anno');
    if (!anno) return;
    var svg = anno.querySelector('.anno__lines');
    var shot = anno.querySelector('.anno__shot');
    var notes = anno.querySelector('.anno__notes');
    var NS = 'http://www.w3.org/2000/svg';
    function draw() {
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      if (getComputedStyle(svg).display === 'none') return;
      svg.setAttribute('viewBox', '0 0 ' + anno.clientWidth + ' ' + anno.clientHeight);
      var mid = (shot.offsetLeft + shot.offsetWidth + notes.offsetLeft) / 2;
      Array.prototype.forEach.call(anno.querySelectorAll('.anno__dot'), function (dot) {
        var note = document.getElementById('note-' + dot.getAttribute('data-note'));
        if (!note) return;
        var title = note.querySelector('h3');
        var x1 = shot.offsetLeft + dot.offsetLeft + dot.offsetWidth / 2;
        var y1 = shot.offsetTop + dot.offsetTop + dot.offsetHeight / 2;
        var x2 = notes.offsetLeft - 14;
        var y2 = notes.offsetTop + note.offsetTop + title.offsetTop + title.offsetHeight / 2;
        var path = document.createElementNS(NS, 'path');
        path.setAttribute('d', 'M' + x1 + ' ' + y1 + 'H' + mid + 'V' + y2 + 'H' + x2);
        svg.appendChild(path);
      });
    }
    draw();
    if (window.ResizeObserver) new ResizeObserver(draw).observe(anno);
    else addEventListener('resize', draw);
  })();

  /* ---- Lava field ----------------------------------------------------------------
     A crust of cooled basalt plates with thin seams of lava between them,
     drifting on its own clock: cellular noise warped by fractal noise, the
     seams glowing only where a slower noise says the crust is hot, and darker
     behind the headline. One fullscreen triangle, one fragment program, at
     0.75 canvas pixels per CSS pixel because the field is soft. It ignores the
     pointer, parks when the hero is off screen or the tab is hidden, and
     isn't drawn at all under reduced motion or on a software renderer, where
     lavaduct-field.webp (a still of it) stays as the hero's ground. */
  var FIELD_FRAG = [
    'precision highp float;',
    'uniform float t;',
    'uniform vec2 res;',
    'float h1(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }',
    'vec2 h2(vec2 p){ return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453); }',
    'float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);',
    '  return mix(mix(h1(i), h1(i + vec2(1.0, 0.0)), f.x), mix(h1(i + vec2(0.0, 1.0)), h1(i + vec2(1.0, 1.0)), f.x), f.y); }',
    'float fbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { s += a * vn(p); p = p * 2.03 + 17.0; a *= 0.5; } return s; }',
    'vec2 cells(vec2 p){ vec2 i = floor(p), f = fract(p); float d1 = 8.0, d2 = 8.0;',
    '  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {',
    '    vec2 g = vec2(float(x), float(y)); vec2 o = h2(i + g);',
    '    o = 0.5 + 0.38 * sin(t * 0.06 + 6.2831 * o);',
    '    vec2 r = g + o - f; float d = dot(r, r);',
    '    if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) { d2 = d; } }',
    '  return vec2(sqrt(d1), sqrt(d2)); }',
    'void main(){',
    '  vec2 uv = gl_FragCoord.xy / res.y;',
    '  vec2 p = uv * 4.4 + vec2(t * 0.010, t * 0.004);',
    '  p += (vec2(fbm(p * 0.8 + t * 0.015), fbm(p * 0.8 + 4.7 - t * 0.015)) - 0.5) * 0.9;',
    '  vec2 c = cells(p);',
    '  float edge = c.y - c.x;',
    '  float hot = smoothstep(0.36, 0.74, fbm(p * 0.38 + vec2(0.0, t * 0.02)));',
    '  float seam = 1.0 - smoothstep(0.0, 0.06, edge);',
    '  float core = 1.0 - smoothstep(0.0, 0.016, edge);',
    '  vec3 crust = vec3(0.060, 0.036, 0.028) * (0.75 + 0.5 * fbm(p * 2.6));',
    '  vec3 col = crust;',
    '  col += mix(vec3(0.34, 0.06, 0.03), vec3(0.92, 0.40, 0.15), seam * seam) * seam * hot * 1.05;',
    '  col += vec3(1.0, 0.72, 0.42) * core * hot * 0.7;',
    '  vec2 q = gl_FragCoord.xy / res - vec2(0.5, 0.56);',
    '  float quiet = smoothstep(0.05, 0.55, length(q * vec2(1.25, 1.7)));',
    '  col = mix(crust * 0.8, col, 0.3 + 0.7 * quiet);',
    '  gl_FragColor = vec4(col, 1.0);',
    '}'
  ].join('\n');

  (function () {
    var cv = document.getElementById('field');
    if (!cv || reduce) return;
    var gl = cv.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power', failIfMajorPerformanceCaveat: true });
    if (!gl) return;
    var renderer = gl.getParameter(gl.RENDERER);
    if (renderer === 'WebKit WebGL') {
      var info = gl.getExtension('WEBGL_debug_renderer_info');
      if (info) renderer = gl.getParameter(info.UNMASKED_RENDERER_WEBGL);
    }
    if (/swiftshader|llvmpipe|softpipe|lavapipe|software|basic render/i.test(renderer)) return;

    function shader(type, src) {
      var s = gl.createShader(type);
      gl.shaderSource(s, src); gl.compileShader(s);
      return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
    }
    var vs = shader(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}');
    var fs = shader(gl.FRAGMENT_SHADER, FIELD_FRAG);
    if (!vs || !fs) return;
    var prog = gl.createProgram();
    gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(prog, 'a');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    var uT = gl.getUniformLocation(prog, 't'), uRes = gl.getUniformLocation(prog, 'res');

    var DPR = 0.75;
    function resize() {
      var w = Math.max(1, cv.clientWidth), h = Math.max(1, cv.clientHeight);
      cv.width = Math.round(w * DPR); cv.height = Math.round(h * DPR);
      gl.viewport(0, 0, cv.width, cv.height);
      gl.uniform2f(uRes, cv.width, cv.height);
    }
    resize();
    if (window.ResizeObserver) new ResizeObserver(resize).observe(cv);
    else addEventListener('resize', resize);

    // Start where the still was rendered, so the canvas fades in over a field
    // that already matches it.
    var T0 = 40, start = performance.now();
    var raf = 0, running = false;
    function frame(now) {
      gl.uniform1f(uT, T0 + (now - start) * 0.001);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = requestAnimationFrame(frame);
    }
    function run() { if (!running) { running = true; raf = requestAnimationFrame(frame); } }
    function park() { if (running) { running = false; cancelAnimationFrame(raf); } }
    var onScreen = true;
    function sync() { (onScreen && !document.hidden) ? run() : park(); }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { onScreen = es[0].isIntersecting; sync(); }).observe(cv);
    }
    document.addEventListener('visibilitychange', sync);
    sync();
    requestAnimationFrame(function () { cv.classList.add('lit'); });
  })();

  /* ---- Download picker -----------------------------------------------------------
     A Download link marked data-dl-open opens #dl instead of the GitHub
     release, with the visitor's OS chosen. The card grows out of the button
     that opened it (a translate plus a clip from the button's size to the
     card's) and shrinks back into it on close; on phones it's a sheet that
     rises from the bottom. Clicking a file link doesn't stop it: the browser
     downloads it, and the pane flips to is-done to show the next step.
     A modified click (new tab, save link) still opens the release page. */
  (function () {
    var dlg = document.getElementById('dl');
    if (!dlg || typeof dlg.showModal !== 'function' || !dlg.animate) return;
    var card = dlg.querySelector('.dl__card');
    var scrim = dlg.querySelector('.dl__scrim');
    var parts = dlg.querySelectorAll('.dl__part');
    var seg = dlg.querySelector('.dl__os');
    var tabs = [].slice.call(seg.querySelectorAll('[data-os]'));
    var body = dlg.querySelector('.dl__body');
    var EASE = 'cubic-bezier(.22, 1, .36, 1)';
    var opener = null, closing = null, os = null, paneAnims = [];

    var sheet = function () { return matchMedia('(max-width: 560px)').matches; };

    // The visitor's OS. iPadOS reports itself as a Mac, so touch gives it away.
    var ua = navigator.userAgent;
    var plat = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || '';
    var phone = /Android|iPhone|iPad|iPod/i.test(ua) || (/Mac/i.test(plat) && navigator.maxTouchPoints > 1);
    var guess = phone ? 'mac' : /Win/i.test(plat) ? 'win' : /Mac/i.test(plat) ? 'mac' : /Linux|X11|CrOS/i.test(plat + ' ' + ua) ? 'linux' : 'mac';
    if (phone) dlg.querySelector('.dl__phone').hidden = false;
    if (/Ubuntu|Debian|Mint/i.test(ua)) setKind('deb');

    function setOS(next, animate) {
      if (next === os) return;
      var from = tabs.findIndex(function (t) { return t.dataset.os === os; });
      var to = tabs.findIndex(function (t) { return t.dataset.os === next; });
      var oldPane = os && body.querySelector('[data-pane="' + os + '"]');
      var newPane = body.querySelector('[data-pane="' + next + '"]');
      os = next;
      seg.style.setProperty('--i', to);
      tabs.forEach(function (t, i) {
        t.setAttribute('aria-checked', String(i === to));
        t.tabIndex = i === to ? 0 : -1;
      });
      paneAnims.forEach(function (a) { a.finish(); });
      paneAnims = [];
      if (!oldPane || !animate || reduce) {
        if (oldPane) oldPane.hidden = true;
        newPane.hidden = false;
        return;
      }
      // The old pane slides out and the new one in, toward the side of the
      // chosen tab, while the body eases to the new pane's height.
      var dir = to > from ? 1 : -1;
      var h0 = body.offsetHeight;
      oldPane.classList.add('is-leaving');
      newPane.hidden = false;
      var h1 = body.offsetHeight;
      body.style.overflow = 'clip';
      var leave = oldPane.animate(
        [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateX(' + (-24 * dir) + 'px)' }],
        { duration: 130, easing: 'ease-in' });
      leave.onfinish = function () { oldPane.hidden = true; oldPane.classList.remove('is-leaving'); };
      var grow = body.animate([{ height: h0 + 'px' }, { height: h1 + 'px' }], { duration: 420, easing: EASE });
      grow.onfinish = function () { body.style.overflow = ''; };
      paneAnims = [leave, grow, newPane.animate(
        [{ opacity: 0, transform: 'translateX(' + (32 * dir) + 'px)' }, { opacity: 1, transform: 'none' }],
        { duration: 460, delay: 90, easing: EASE, fill: 'backwards' })];
    }

    tabs.forEach(function (t) {
      t.addEventListener('click', function () { setOS(t.dataset.os, true); });
    });
    // Arrow keys move along the switch, as in any radio group.
    seg.addEventListener('keydown', function (e) {
      var step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!step) return;
      e.preventDefault();
      var i = (tabs.findIndex(function (t) { return t.dataset.os === os; }) + step + tabs.length) % tabs.length;
      setOS(tabs[i].dataset.os, true);
      tabs[i].focus();
    });

    // Linux: AppImage or .deb picks the file and the command shown after the
    // download.
    function setKind(kind) {
      var pane = body.querySelector('[data-pane="linux"]');
      var go = pane.querySelector('.dl__go');
      pane.querySelector('input[value="' + kind + '"]').checked = true;
      go.href = go.getAttribute('data-' + kind);
      pane.querySelectorAll('[data-kind]').forEach(function (el) { el.hidden = el.dataset.kind !== kind; });
      pane.classList.remove('is-done');
    }
    body.querySelectorAll('input[name="dl-kind"]').forEach(function (r) {
      r.addEventListener('change', function () { setKind(r.value); });
    });

    body.querySelectorAll('.dl__go').forEach(function (go) {
      go.addEventListener('click', function () { go.closest('.dl__pane').classList.add('is-done'); });
    });

    body.querySelectorAll('.dl__copy').forEach(function (btn) {
      var timer;
      btn.addEventListener('click', function () {
        var code = [].find.call(btn.parentNode.querySelectorAll('code'), function (c) { return !c.hidden; });
        if (!navigator.clipboard) return;
        navigator.clipboard.writeText(code.textContent).then(function () {
          btn.textContent = 'Copied';
          btn.classList.add('is-copied');
          clearTimeout(timer);
          timer = setTimeout(function () { btn.textContent = 'Copy'; btn.classList.remove('is-copied'); }, 1600);
        });
      });
    });

    // Where the card starts and ends: over the opener if it's on screen,
    // otherwise just a little smaller in place.
    function collapsed() {
      if (sheet()) return { transform: 'translateY(100%)' };
      var c = card.getBoundingClientRect();
      var r = opener && opener.getBoundingClientRect();
      if (!r || !r.width || r.bottom < 0 || r.top > innerHeight) {
        return { transform: 'scale(.94)', opacity: 0 };
      }
      var dx = r.left + r.width / 2 - (c.left + c.width / 2);
      var dy = r.top + r.height / 2 - (c.top + c.height / 2);
      var ix = Math.max(0, (c.width - r.width) / 2), iy = Math.max(0, (c.height - r.height) / 2);
      return {
        transform: 'translate(' + dx + 'px, ' + dy + 'px)',
        clipPath: 'inset(' + iy + 'px ' + ix + 'px round ' + r.height / 2 + 'px)'
      };
    }
    var OPEN = { transform: 'none', clipPath: 'inset(0 round 22px)', opacity: 1 };
    function shut(from) {
      var k = {}; for (var p in OPEN) if (p in from) k[p] = OPEN[p];
      return k;
    }

    function open(a) {
      if (closing) { closing.cancel(); closing = null; }
      opener = a;
      body.querySelectorAll('.is-done').forEach(function (p) { p.classList.remove('is-done'); });
      dlg.showModal();
      root.classList.add('dl-lock');
      // Focus the card itself, so a mouse open doesn't ring the OS switch;
      // Tab goes on to the controls.
      card.focus({ preventScroll: true });
      if (reduce) {
        dlg.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180 });
        return;
      }
      var from = collapsed();
      card.animate([from, shut(from)], { duration: sheet() ? 520 : 560, easing: EASE });
      scrim.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 360, easing: 'ease-out' });
      if (!sheet() && from.clipPath) a.style.visibility = 'hidden';
      [].forEach.call(parts, function (el, i) {
        el.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }],
          { duration: 420, delay: 140 + i * 45, easing: EASE, fill: 'backwards' });
      });
    }

    function done() {
      closing = null;
      if (dlg.open) dlg.close();
    }
    function close() {
      if (!dlg.open || closing) return;
      if (reduce) {
        closing = dlg.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 140, fill: 'forwards' });
        closing.onfinish = done;
        return;
      }
      // Closed mid-opening: measure the card where it ends up, not mid-flight.
      card.getAnimations().forEach(function (an) { an.finish(); });
      var to = collapsed();
      [].forEach.call(parts, function (el) {
        el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 140, easing: 'ease-in', fill: 'forwards' });
      });
      scrim.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 380, easing: 'ease-in', fill: 'forwards' });
      closing = card.animate([shut(to), to], { duration: sheet() ? 380 : 420, easing: 'cubic-bezier(.55, 0, .25, 1)', fill: 'forwards' });
      closing.onfinish = done;
    }

    // However the dialog closes (Esc pressed twice, close()), leave the page
    // as it was: unlocked, the opener back, no animation still holding.
    dlg.addEventListener('close', function () {
      root.classList.remove('dl-lock');
      [dlg, card, scrim].concat([].slice.call(parts)).forEach(function (el) {
        el.getAnimations().forEach(function (an) { an.cancel(); });
      });
      if (opener) {
        opener.style.visibility = '';
        opener.focus({ preventScroll: true });
      }
    });
    dlg.addEventListener('cancel', function (e) { e.preventDefault(); close(); });
    dlg.querySelectorAll('[data-dl-close]').forEach(function (el) { el.addEventListener('click', close); });

    setOS(guess, false);
    document.querySelectorAll('a[data-dl-open]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        open(a);
      });
    });
  })();
})();
