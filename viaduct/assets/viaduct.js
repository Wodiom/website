/* Viaduct page behaviour on top of the scrollcraft engine. The engine owns
   scroll and publishes each act's progress as --sc-p; the demo's choreography
   is CSS reading that value. This file owns the letter split and word widths
   for the rolling button, the demo's recording and the extensions at work.
   The nav is nav.js. */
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
})();
