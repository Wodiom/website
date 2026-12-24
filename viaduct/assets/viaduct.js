/* Viaduct page behaviour on top of the scrollcraft engine. The engine owns
   scroll and publishes each act's progress as --sc-p; the demo's choreography
   is CSS reading that value. This file owns the letter split and word widths
   for the rolling button, and the recordings. The nav is nav.js. */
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

  /* ---- The recordings --------------------------------------------------------------
     One window plays the 21 recordings back to back. Each icon beside it is a
     link to that extension's guide, which is what it stays without this
     script; here it becomes a button that plays its recording and, pressed
     while that one plays, pauses it. A click with a modifier key still opens
     the guide. Nothing is fetched until the window is on screen, and it plays
     muted only while it is and the tab is visible. With reduced motion or
     Save-Data it gets controls and never starts on its own; when a recording
     ends the next one is loaded. */
  (function () {
    var video = document.getElementById('reel-video');
    var icons = document.querySelectorAll('.reel__icon');
    if (!video || !icons.length) return;
    var still = reduce || !!(navigator.connection && navigator.connection.saveData);
    // Phones get each recording at 960px. The guides' -phone cuts won't do
    // here: they crop in on the button and lose the extension's name.
    var small = matchMedia('(max-width: 720px)');
    var index = 0;
    var loaded = false;
    var held = false;
    var onScreen = !window.IntersectionObserver;
    if (still) video.controls = true;
    // Twice the recorded speed: most of each recording is the wait while
    // Viaduct converts. A new src resets playbackRate to the default, so the
    // default is what's set. With controls on, the reader gets it as made.
    else video.defaultPlaybackRate = video.playbackRate = 2;

    function mark() {
      for (var k = 0; k < icons.length; k++) {
        icons[k].classList.toggle('is-on', k === index);
        icons[k].setAttribute('aria-pressed', String(k === index && !held));
      }
    }
    function show(i) {
      icons[index].style.removeProperty('--p');
      index = i;
      loaded = true;
      var slug = icons[i].getAttribute('data-ext');
      video.poster = './assets/install/' + slug + '-poster.webp';
      video.src = './assets/install/' + slug + (small.matches ? '-small' : '') + '.mp4';
      video.setAttribute('aria-label', 'Screen recording in Safari: ' + icons[i].querySelector('img').alt +
        ' goes from the Chrome Web Store into Safari.');
      mark();
    }
    function play() {
      if (still || held || !onScreen || document.hidden) return;
      var p = video.play();
      if (p && p.catch) p.catch(function () {});
    }
    function press(i) {
      if (i === index && loaded && !still) {
        held = !held;
        mark();
        if (held) video.pause();
      } else {
        held = false;
        show(i);
      }
      play();
    }

    video.addEventListener('timeupdate', function () {
      if (video.duration) icons[index].style.setProperty('--p', (video.currentTime / video.duration).toFixed(3));
    });
    video.addEventListener('ended', function () {
      show((index + 1) % icons.length);
      play();
    });
    Array.prototype.forEach.call(icons, function (t, i) {
      t.setAttribute('role', 'button');
      t.addEventListener('click', function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        press(i);
      });
      // A link answers Enter on its own; a button also answers Space.
      t.addEventListener('keydown', function (e) { if (e.key === ' ') e.preventDefault(); });
      t.addEventListener('keyup', function (e) { if (e.key === ' ') press(i); });
    });
    mark();

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) video.pause();
      else play();
    });
    if (!window.IntersectionObserver) return;
    new IntersectionObserver(function (entries) {
      onScreen = entries[entries.length - 1].isIntersecting;
      if (!onScreen) { video.pause(); return; }
      if (!loaded) show(index);
      play();
    }, { threshold: 0.35 }).observe(video);
  })();
})();
