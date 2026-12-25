/* Viaduct page behaviour on top of the scrollcraft engine. The engine owns
   scroll and publishes each act's progress as --sc-p; the demo's choreography
   is CSS reading that value. This file owns the letter split and word widths
   for the rolling button, the demo's recording, the extensions at work and the
   outlines of the four pieces under them. The nav is nav.js. */
(function () {
  'use strict';

  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- Rolling words ----------------------------------------------------------
     Each word in a .roll is split into letters that carry their index, so the
     CSS can stagger them. Runs before the engine mounts so its first frame
     already has the letters. Screen readers get the word, not the letters. */
  function splitRoll(scope) {
    var words = scope.querySelectorAll('.roll__from, .roll__to');
    for (var w = 0; w < words.length; w++) {
      var el = words[w];
      if (el.dataset.split) continue;
      var text = el.textContent;
      el.textContent = '';
      el.dataset.split = '1';
      for (var i = 0; i < text.length; i++) {
        var ch = document.createElement('span');
        ch.className = 'ch';
        ch.style.setProperty('--i', i);
        ch.setAttribute('aria-hidden', 'true');
        ch.textContent = text.charAt(i);
        el.appendChild(ch);
      }
      var label = document.createElement('span');
      label.className = 'sr-only';
      label.textContent = text;
      el.appendChild(label);
    }
  }
  splitRoll(document);

  /* Each word's width in em, so the CSS can narrow the cell from one word to
     the other as it rolls and the label stays centred. Words inside hidden
     elements measure 0 and are skipped until they are shown. */
  function measureRolls(scope) {
    var rolls = scope.querySelectorAll('.roll');
    for (var k = 0; k < rolls.length; k++) {
      var r = rolls[k];
      var from = r.querySelector('.roll__from'), to = r.querySelector('.roll__to');
      var fs = parseFloat(getComputedStyle(r).fontSize);
      if (!fs || !from.offsetWidth || !to.offsetWidth) continue;
      r.style.setProperty('--wf', (from.offsetWidth / fs).toFixed(3) + 'em');
      r.style.setProperty('--wt', (to.offsetWidth / fs).toFixed(3) + 'em');
      r.classList.add('is-measured');
    }
  }
  measureRolls(document);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { measureRolls(document); });

  var sc = ScrollCraft.mount(document.body);

  /* ---- The demo's recording ------------------------------------------------------
     It takes over more than two screens into the scroll, so it isn't fetched
     until the reader moves. Its sources wait in data-src and data-src-mobile,
     which the engine doesn't read. With reduced motion it never loads. */
  (function () {
    var clip = document.querySelector('video[data-src]');
    if (!clip || reduce) return;
    var MOVES = ['scroll', 'pointerdown', 'keydown'];
    function release() {
      MOVES.forEach(function (t) { removeEventListener(t, release); });
      clip.setAttribute('data-sc-src', clip.getAttribute('data-src'));
      clip.setAttribute('data-sc-src-mobile', clip.getAttribute('data-src-mobile'));
      sc.read();
    }
    // A reload or an anchor can open the page already scrolled.
    if (scrollY > 0) release();
    else MOVES.forEach(function (t) { addEventListener(t, release, { passive: true }); });
  })();

  /* ---- Extensions at work ----------------------------------------------------------
     One window, four pages. Each name beside it is a link to that extension's
     guide, which is what it stays without this script; here it becomes a button
     that shows its page. They take turns while the window is on screen: the CSS
     fills the name's tint, and the fill ending brings on the next one. It waits
     while the pointer or the keyboard is on the list, and stops for good once a
     name is pressed. With reduced motion each page is simply there, and only a
     press changes it. */
  (function () {
    var work = document.getElementById('extensions');
    var win = work.querySelector('.work__win');
    var rows = work.querySelectorAll('.work__row');
    var shots = work.querySelectorAll('.shot');
    var host = work.querySelector('.work__url b');
    var icon = work.querySelector('.work__ext img');
    var turn = 0;

    // A page is shown once its pictures are in, so it never starts half drawn.
    function ready(shot) {
      return Promise.all(Array.prototype.map.call(shot.querySelectorAll('img'), function (img) {
        img.loading = 'eager';
        return img.decode ? img.decode().catch(function () {}) : null;
      }));
    }
    function show(i) {
      var mine = ++turn;
      for (var k = 0; k < rows.length; k++) {
        rows[k].classList.toggle('is-on', k === i);
        rows[k].setAttribute('aria-pressed', String(k === i));
      }
      ready(shots[i]).then(function () {
        if (mine !== turn) return;
        for (var k = 0; k < shots.length; k++) shots[k].classList.toggle('is-on', k === i);
        host.textContent = shots[i].getAttribute('data-host');
        icon.src = rows[i].querySelector('img').src;
        ready(shots[(i + 1) % shots.length]);
      });
    }
    Array.prototype.forEach.call(rows, function (row, i) {
      row.setAttribute('role', 'button');
      row.setAttribute('aria-pressed', String(i === 0));
      function press() {
        work.classList.add('is-held', 'is-live');
        show(i);
        // On a phone the list is under the window, which may have scrolled off.
        win.scrollIntoView({ block: 'nearest', behavior: reduce ? 'auto' : 'smooth' });
      }
      row.addEventListener('click', function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        press();
      });
      // A link answers Enter on its own; a button also answers Space.
      row.addEventListener('keydown', function (e) { if (e.key === ' ') e.preventDefault(); });
      row.addEventListener('keyup', function (e) { if (e.key === ' ') press(); });
      row.addEventListener('animationend', function (e) {
        if (e.animationName === 'work-turn') show((i + 1) % rows.length);
      });
    });

    var list = work.querySelector('.work__list');
    var over = false, focused = false, away = true;
    function pause() { work.classList.toggle('is-paused', over || focused || away); }
    list.addEventListener('pointerenter', function (e) { over = e.pointerType === 'mouse'; pause(); });
    list.addEventListener('pointerleave', function () { over = false; pause(); });
    list.addEventListener('focusin', function (e) { focused = e.target.matches(':focus-visible'); pause(); });
    list.addEventListener('focusout', function () { focused = false; pause(); });

    // The first page plays when the window comes into view.
    function start() {
      ready(shots[0]).then(function () { work.classList.add('is-live'); });
    }
    if (reduce || !window.IntersectionObserver) { away = false; start(); return; }
    new IntersectionObserver(function (entries) {
      away = !entries[entries.length - 1].isIntersecting;
      pause();
      if (!away) start();
    }, { threshold: 0.45 }).observe(win);
  })();

  /* ---- The four pieces -------------------------------------------------------------
     Each piece's outline is drawn to fit its box: a knob on one piece, and in
     its neighbour a socket the width of the gap larger, so the seam between
     them is even all the way round. The same outline clips the piece's
     content. Redrawn whenever a box changes size. */
  (function () {
    var jig = document.querySelector('.jig');
    var NS = 'http://www.w3.org/2000/svg';
    var pcs = Array.prototype.slice.call(jig.querySelectorAll('.pc'));
    // The knob on the hero's piece: a circle of 78, its centre 54.6 out from
    // the edge, joined to the edge by fillets of 17.2, 87.5 either side.
    var R = 78, C = 54.6, F = 17.2, HALF = 87.5, TALL = C + R;
    var DX = HALF / (R + F), DY = (C - F) / (R + F);   // from its centre to a fillet's

    // One side, walked clockwise: from (x, y) for `len` along (dx, dy), with a
    // knob centred `at` along it. `out` is 1 for a knob, -1 for a socket.
    function side(x, y, dx, dy, len, knob, k, gap) {
      function pt(along, off) { return (x + dx * along + dy * off).toFixed(2) + ',' + (y + dy * along - dx * off).toFixed(2); }
      var d = '';
      if (knob) {
        var out = knob.out, g = out > 0 ? 0 : gap;
        var r = R * k + g, f = F * k - g, w = HALF * k, a = r * DX, h = (C * k - r * DY - g) * out;
        var fs = out > 0 ? 0 : 1;
        d = 'L' + pt(knob.at - w, 0) + 'A' + f + ',' + f + ' 0 0 ' + fs + ' ' + pt(knob.at - a, h) +
          'A' + r + ',' + r + ' 0 1 ' + (1 - fs) + ' ' + pt(knob.at + a, h) +
          'A' + f + ',' + f + ' 0 0 ' + fs + ' ' + pt(knob.at + w, 0);
      }
      return d + 'L' + pt(len, 0);
    }
    function outline(w, h, round, knobs, k, gap) {
      var r = round.map(function (on) { return on ? 26 : 4; });
      function part(x, y, dx, dy, len, r0, r1, knob) {
        var kn = knob && { at: knob.at - r0, out: knob.out };
        return side(x + dx * r0, y + dy * r0, dx, dy, len - r0 - r1, kn, k, gap);
      }
      function turn(rad, x, y) { return 'A' + rad + ',' + rad + ' 0 0 1 ' + x + ',' + y; }
      function flip(knob, len) { return knob && { at: len - knob.at, out: knob.out }; }
      return 'M' + r[0] + ',0' + part(0, 0, 1, 0, w, r[0], r[1], knobs.top) + turn(r[1], w, r[1]) +
        part(w, 0, 0, 1, h, r[1], r[2], knobs.right) + turn(r[2], w - r[2], h) +
        part(w, h, -1, 0, w, r[2], r[3], flip(knobs.bottom, w)) + turn(r[3], 0, h - r[3]) +
        part(0, h, 0, -1, h, r[3], r[0], flip(knobs.left, h)) + turn(r[0], r[0], 0) + 'Z';
    }

    var FACES = [['#47786F', '#386861', '#2A514C'], ['#1F2B29', '#19221F', '#141C1B'], ['#1D2826', '#17201E', '#121918'], ['#2F5C56', '#264E48', '#1D3F3A']];
    pcs.forEach(function (pc, i) {
      var svg = document.createElementNS(NS, 'svg');
      svg.setAttribute('class', 'pc__cut');
      svg.setAttribute('aria-hidden', 'true');
      var stops = FACES[i];
      svg.innerHTML = '<defs><linearGradient id="pc-face-' + i + '" x1="0" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="' + stops[0] + '"/><stop offset=".3" stop-color="' + stops[1] + '"/><stop offset="1" stop-color="' + stops[2] + '"/></linearGradient>' +
        '<linearGradient id="pc-edge-' + i + '" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".42"/><stop offset="1" stop-color="#fff" stop-opacity=".1"/></linearGradient></defs>' +
        '<path fill="url(#pc-face-' + i + ')" stroke="url(#pc-edge-' + i + ')" stroke-width="1.4"/>';
      pc.insertBefore(svg, pc.firstChild);
    });
    Array.prototype.forEach.call(jig.querySelectorAll('.week li'), function (li, i) { li.style.setProperty('--i', i); });

    var one = matchMedia('(max-width: 719px)');
    function cut() {
      var stack = one.matches, W = jig.clientWidth;
      var gap = parseFloat(getComputedStyle(jig).columnGap);
      var s = Math.min(1, W / 1280);
      var k = stack ? .5 : Math.max(.46, .82 * s);
      jig.style.setProperty('--kh', Math.ceil(TALL * k) + 'px');
      var box = pcs.map(function (pc) { return { w: pc.offsetWidth, h: pc.offsetHeight }; });
      var knobs, round;
      if (stack) {
        var at = box[0].w - 24 - R * k;
        knobs = box.map(function (b, i) { return { top: i > 0 && { at: at, out: -1 }, bottom: i < 3 && { at: at, out: 1 } }; });
        round = [[1, 1, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 1, 1]];
      } else {
        var y1 = box[0].h - 185 * s, y2 = box[2].h - 172 * s, xl = box[0].w * .54, xr = box[1].w * .815;
        knobs = [
          { right: { at: y1, out: 1 }, bottom: { at: xl, out: -1 } },
          { left: { at: y1, out: -1 }, bottom: { at: xr, out: 1 } },
          { top: { at: xl, out: 1 }, right: { at: y2, out: -1 } },
          { top: { at: xr, out: -1 }, left: { at: y2, out: 1 } }
        ];
        round = [[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 0, 1], [0, 0, 1, 0]];
      }
      pcs.forEach(function (pc, i) {
        var b = box[i], d = outline(b.w, b.h, round[i], knobs[i], k, gap), svg = pc.firstChild;
        svg.setAttribute('width', b.w);
        svg.setAttribute('height', b.h);
        svg.lastChild.setAttribute('d', d);
        pc.querySelector('.pc__in').style.clipPath = 'path("' + d + '")';
      });
      jig.classList.add('is-cut');
    }
    cut();
    if (window.ResizeObserver) {
      // A cut moves the text's padding, which can change a box again, so it
      // waits for the next frame instead of looping inside this one.
      var ro = new ResizeObserver(function () { requestAnimationFrame(cut); });
      pcs.forEach(function (pc) { ro.observe(pc); });
    }

    if (reduce || !window.IntersectionObserver) return;
    jig.classList.add('is-moving');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        // The ones before it come too: a link to #iphone lands past the first.
        for (var i = pcs.indexOf(e.target); i >= 0; i--) {
          io.unobserve(pcs[i]);
          pcs[i].classList.add('is-in');
        }
      });
    }, { threshold: .35 });
    pcs.forEach(function (pc) { io.observe(pc); });
  })();
})();
