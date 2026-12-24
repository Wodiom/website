/* Spyglass page. The hero's telescope, the Quick Look window the files open
   in, and whether the Google Drive act pins before the page goes to the scroll
   engine. */
(function () {
  'use strict';

  var html = document.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // The Google Drive act pins on any screen tall enough to hold it: the wide
  // layout from 1024px, and an upright one (html.tall) on phones and tablets
  // held portrait. Landscape phones are too short to pin, and under reduced
  // motion the same markup reads as three steps, one under the other.
  var wideMQ = matchMedia('(min-width: 1024px) and (min-height: 620px)');
  var tallMQ = matchMedia('(max-width: 1023px) and (orientation: portrait) and (min-height: 500px)');
  var tall = !reduce && tallMQ.matches;
  var pinned = !reduce && (wideMQ.matches || tall);
  // The mode is set once, so a rotation or a resize that crosses into another
  // one reloads the page rather than leave it in the wrong layout.
  if (!reduce) {
    [wideMQ, tallMQ].forEach(function (mq) {
      var was = mq.matches;
      var check = function () { if (mq.matches !== was) location.reload(); };
      if (mq.addEventListener) mq.addEventListener('change', check); else mq.addListener(check);
    });
  }

  if (pinned) {
    html.classList.add('pin');
    if (tall) html.classList.add('tall');
    // Drive captions move out of the steps into one stack beside the windows.
    var caps = document.querySelector('.dv-caps');
    Array.prototype.forEach.call(document.querySelectorAll('.dv-steps .dv-cap'), function (c) { caps.appendChild(c); });
    caps.removeAttribute('hidden');
    // The pinned markup is authored as data-pin-*; promote it for the engine.
    // The upright layout has its own timing where it needs one, as data-tall-*.
    ['act', 'span', 'cue', 'reveal', 'reveal-at'].forEach(function (k) {
      Array.prototype.forEach.call(document.querySelectorAll('[data-pin-' + k + '], [data-tall-' + k + ']'), function (el) {
        var v = (tall && el.getAttribute('data-tall-' + k)) || el.getAttribute('data-pin-' + k);
        if (v) el.setAttribute('data-sc-' + k, v);
      });
    });
  }

  var sc = window.ScrollCraft ? ScrollCraft.mount(document.body) : null;

  // ── Nav weight ──
  var nav = document.getElementById('nav');
  var navTick = function () { nav.classList.toggle('scrolled', scrollY > 12); };
  navTick();
  addEventListener('scroll', navTick, { passive: true });

  // ── The telescope ──
  // The files the hero's sentence names go into the glass one after another:
  // each waits at the lower right with its name under it, moves up into the
  // glass, and its preview comes into focus there while the ring turns. It
  // goes through them once and stops on the first. Pressing one of the words,
  // or the telescope, opens that file and ends the tour; pointing at the words
  // or tabbing to them holds it. d is how far a file still has to go: 1 is
  // waiting, 0 is in the glass.
  (function () {
    var panel = document.querySelector('.gx-panel');
    if (!panel) return;
    var scope = panel.querySelector('.gx-scope');
    var barrel = panel.querySelector('.gx-barrel');
    var glass = panel.querySelector('.gx-glass');
    var level = panel.querySelector('.gx-level');
    var words = panel.querySelector('.gx-more');
    // z is how wide the preview is drawn, in widths of the glass, x and y the
    // point of it at the middle of the glass, ar its height over its width.
    var FILES = [
      { key: 'markdown', icon: 'md', name: 'README.md', pic: 'readme', w: 1520, z: 1.2, x: 0.336, y: 0.395, ar: 1 },
      { key: 'video', icon: 'mkv', name: 'City lights from orbit.mkv', pic: 'video', w: 1800, z: 1.62, x: 0.5, y: 0.47, ar: 0.6889 },
      { key: 'notebook', icon: 'ipynb', name: 'harbor-buoy-temperature.ipynb', pic: 'notebook', w: 1240, z: 1.08, x: 0.5, y: 0.632, ar: 1.6774 },
      { key: 'design', icon: 'procreate', name: 'Harbor at dusk.procreate', pic: 'design', w: 1240, z: 1.53, x: 0.5, y: 0.371, ar: 1 },
      { key: 'code', icon: 'swift', name: 'Geodesic.swift', pic: 'code', w: 1240, z: 1.28, x: 0.316, y: 0.4, ar: 1 },
      { key: 'archive', icon: 'zip', name: 'sextant-0.9.0.zip', pic: 'archive', w: 1240, z: 1.25, x: 0.318, y: 0.4, ar: 1 },
      { key: 'drive', icon: 'gdoc', name: 'macOS 26 App Icon Research.gdoc', pic: 'drive', w: 1182, z: 1.1, x: 0.335, y: 0.496, ar: 0.7496, ground: '#262422' }
    ];
    var n = FILES.length;
    var queue = document.createElement('div');
    queue.className = 'gx-queue';
    queue.setAttribute('aria-hidden', 'true');
    panel.insertBefore(queue, panel.querySelector('.gx-intro'));

    FILES.forEach(function (f, k) {
      f.word = words.querySelector('[data-lens="' + f.key + '"]');
      f.file = document.createElement('div');
      f.file.className = 'gx-file';
      var icon = new Image();
      icon.alt = '';
      icon.src = './assets/files/' + f.icon + '.webp';
      var name = document.createElement('span');
      name.textContent = f.name;
      f.file.appendChild(icon);
      f.file.appendChild(name);
      queue.appendChild(f.file);
      f.file.addEventListener('click', function () { pick(k); });

      f.pv = document.createElement('div');
      f.pv.className = 'gx-pv';
      f.pv.style.setProperty('--z', f.z);
      f.pv.style.setProperty('--fx', f.x);
      f.pv.style.setProperty('--fy', f.y);
      f.pv.style.setProperty('--ar', f.ar);
      if (f.ground) f.pv.style.setProperty('--ground', f.ground);
      // The picture the page came with is the first file's. The others get
      // theirs when they are next in line (fetch).
      f.img = k ? new Image() : level.querySelector('.gx-still');
      f.img.alt = '';
      f.img.style.opacity = 0;
      f.pv.appendChild(f.img);
      level.appendChild(f.pv);
    });
    // The out-of-focus copy under each preview is blurred in the file itself,
    // so the page only ever fades it.
    function fetch(k) {
      var f = FILES[k];
      if (f.soft) return;
      f.soft = new Image();
      f.soft.alt = '';
      f.soft.src = './assets/lens/' + f.pic + '-soft.webp';
      f.pv.insertBefore(f.soft, f.img);
      function done() { f.ready = true; if (!run || run.k !== k) f.img.style.opacity = 1; }
      if (k) {
        // The glass is .306 of the telescope's width, and z of that is drawn.
        f.img.sizes = matchMedia('(orientation: portrait)').matches ? Math.round(60 * f.z) + 'vw' : 'min(' + Math.round(30 * f.z) + 'vw, ' + Math.round(49 * f.z) + 'vh)';
        if (f.key !== 'drive') f.img.srcset = './assets/lens/' + f.pic + '-1x.webp ' + f.w / 2 + 'w, ./assets/lens/' + f.pic + '.webp ' + f.w + 'w';
        f.img.src = f.key === 'drive' ? './assets/formats/drive.webp' : './assets/lens/' + f.pic + '-1x.webp';
      }
      if (f.img.decode) f.img.decode().then(done, done);
      else if (f.img.complete) done();
      else f.img.onload = done;
    }

    // The focus ring's ribs, drawn over the ones in the barrel's picture in the
    // picture's own units and colours, so they can turn while a preview comes
    // into focus. A rib is a flat patch from the ring's front edge to its back
    // one, as wide as the angle it takes; only the rear half shows.
    var turn = (function () {
      var NS = 'http://www.w3.org/2000/svg';
      function make(tag, attrs, parent) {
        var el = document.createElementNS(NS, tag);
        for (var a in attrs) el.setAttribute(a, attrs[a]);
        return parent.appendChild(el);
      }
      var svg = document.createElementNS(NS, 'svg');
      svg.setAttribute('class', 'gx-ring');
      svg.setAttribute('viewBox', '1690 1220 1250 1240');
      var g = make('g', { transform: 'translate(3300 830) rotate(-45.83)' }, svg);
      var ramps = {
        slot: '0#7F561F 0.013#966C2E 0.05#A9803E 0.105#BA8F4B 0.109#BF995E 0.19#CBA66F 0.28#CAA263 0.284#C4984F 0.45#B48740 0.63#9C6F30 0.634#926529 0.775#7F551E 0.91#6F4717 0.965#7D541E 0.988#8E642B 1#7B511C',
        rib: '0#A87832 0.013#D3A351 0.05#E9BF6C 0.105#F0CA7C 0.109#FBDFA6 0.19#FEE9BF 0.28#FBDEA2 0.284#EFC877 0.45#E6BA64 0.63#CF9D4F 0.634#BB8840 0.775#A87630 0.91#956426 0.965#A4732F 0.988#BF8E48 1#8F5F23',
        lit: '0#C29C61 0.013#E0BA77 0.05#F0CE8A 0.105#F4D595 0.109#FCE4B3 0.19#FEEBC4 0.28#FCE3B0 0.284#F4D492 0.45#EECA84 0.63#DDB676 0.634#CFA76B 0.775#C29B60 0.91#B58E59 0.965#BF985F 0.988#D2AB71 1#B18A57'
      };
      var paths = Object.keys(ramps).map(function (name) {
        var grad = make('linearGradient', { id: 'ring-' + name, gradientUnits: 'userSpaceOnUse', x1: 0, y1: -796, x2: 0, y2: 796 }, g);
        ramps[name].split(' ').forEach(function (s) {
          var at = s.indexOf('#');
          make('stop', { offset: s.slice(0, at), 'stop-color': s.slice(at) }, grad);
        });
        return make('path', { fill: 'url(#ring-' + name + ')' }, g);
      });
      var FRONT = -1326, BACK = -1437, R = 796, K = 0.697, N = 58, RAD = Math.PI / 180, STEP = 180 / N;
      function edge(x, a) {
        a = Math.max(-90, Math.min(90, a)) * RAD;
        return (x - K * R * Math.cos(a)).toFixed(1) + ',' + (R * Math.sin(a)).toFixed(1);
      }
      function patch(a, b) { return 'M' + edge(FRONT, a) + 'L' + edge(FRONT, b) + 'L' + edge(BACK, b + 1.5) + 'L' + edge(BACK, a + 1.5) + 'Z'; }
      paths[0].setAttribute('d', 'M' + FRONT + ',-796A554.8,796 0 0 0 ' + FRONT + ',796L' + BACK + ',796A554.8,796 0 0 1 ' + BACK + ',-796Z');
      barrel.appendChild(svg);
      var last = null;
      return function (ribs) {
        var shift = (ribs % 1 + 1) % 1;
        if (last !== null && Math.abs(shift - last) < 0.01) return;
        last = shift;
        var rib = '', lit = '';
        for (var i = -2; i <= N; i++) {
          var a = -90 + (i + shift) * STEP;
          if (a > 90 || a + STEP < -90) continue;
          rib += patch(a, a + STEP * 0.7);
          lit += patch(a, a + STEP * 0.24);
        }
        paths[1].setAttribute('d', rib);
        paths[2].setAttribute('d', lit);
      };
    })();

    var S, cx, cy, vx, vy;
    var cur = -1;         // the file in the glass
    var next = 0;         // the one waiting
    var run = null;       // the one on its way: { k, from, at, x }
    var queued = -1;      // pressed while another was on its way
    var turned = 0;       // how many have gone in, which is where the ring stands
    var auto = !reduce;
    var held = false, seen = true, timer = 0, top = 0;

    function clamp01(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
    function smooth(x) { x = clamp01(x); return x * x * (3 - 2 * x); }
    function ease(x) { return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }

    function layout() {
      // offset* leaves transforms out, so this holds while the barrel moves.
      var W = panel.clientWidth, H = panel.clientHeight, ic;
      S = scope.offsetWidth;
      cx = scope.offsetLeft + S * 0.80566;
      cy = scope.offsetTop + S * 0.20264;
      if (matchMedia('(max-width: 1200px) and (orientation: portrait)').matches) {
        ic = Math.min(Math.max(W * 0.17, 58), 128);
        vx = W - ic * 0.5 - W * 0.07 - cx;
        vy = H - ic * 0.5 - 44 - cy;
      } else {
        ic = S * 0.092;
        vx = S * 0.147;
        vy = S * 0.262;
      }
      queue.style.setProperty('--ic', ic.toFixed(1) + 'px');
      if (!run) rest();
    }

    // A file at distance d; it gets smaller on its way in and is gone before
    // it reaches the middle of the glass.
    function place(f, d, fade) {
      var a = smooth((d - 0.2) / 0.2) * smooth((1.9 - d) / 0.4) * fade;
      f.file.style.opacity = a.toFixed(3);
      f.file.style.visibility = a > 0.01 ? 'visible' : 'hidden';
      if (a > 0) f.file.style.transform = 'translate3d(' + (cx + vx * d).toFixed(1) + 'px,' + (cy + vy * d).toFixed(1) + 'px,0) scale(' + (0.42 + 0.58 * smooth(d / 0.95)).toFixed(4) + ')';
    }
    // Its preview: out of focus first, over the one before it, then sharp.
    function focus(f, d) {
      var on = smooth((0.5 - d) / 0.2);
      f.pv.style.visibility = on > 0.001 ? 'visible' : 'hidden';
      f.pv.style.opacity = on.toFixed(3);
      f.pv.style.transform = 'translate3d(' + (d * S * 0.012).toFixed(1) + 'px,' + (d * S * 0.019).toFixed(1) + 'px,0) scale(' + (1 + 0.07 * smooth(d / 0.5)).toFixed(4) + ')';
      f.img.style.opacity = f.ready ? smooth((0.33 - d) / 0.33).toFixed(3) : 0;
    }
    function rest() {
      FILES.forEach(function (f, k) {
        place(f, 1, k === next && !reduce ? 1 : 0);
        if (k === cur) { focus(f, 0); f.img.style.transition = f.ready ? '' : 'opacity .35s'; }
        else f.pv.style.visibility = 'hidden';
      });
      turn(turned * 6);
    }
    function light(k) {
      FILES.forEach(function (f, i) { if (f.word) f.word.setAttribute('aria-pressed', String(i === k)); });
    }

    function send(k) {
      clearTimeout(timer);
      fetch(k);
      light(k);
      if (reduce) { cur = k; FILES[k].pv.style.zIndex = ++top; rest(); return; }
      var skipped = k === next ? -1 : next;
      next = (k + 1) % n;
      fetch(next);
      FILES[k].pv.style.zIndex = ++top;
      run = { k: k, skipped: skipped, after: next, from: skipped < 0 ? 1 : 1.6, x: 0, at: 0 };
      requestAnimationFrame(step);
    }
    function step(now) {
      if (!run) return;
      if (run.at) run.x += (now - run.at) / (queued < 0 ? 1200 : 420);
      run.at = now;
      var x = clamp01(run.x), e = ease(x), d = run.from * (1 - e);
      place(FILES[run.k], d, 1);
      focus(FILES[run.k], d);
      if (run.skipped >= 0 && run.skipped !== run.after) place(FILES[run.skipped], 1, 1 - smooth(x / 0.2));
      place(FILES[run.after], 1 + 0.95 * (1 - ease(clamp01((x - 0.3) / 0.7))), 1);
      turn((turned + e) * 6);
      if (x < 1) { requestAnimationFrame(step); return; }
      cur = run.k;
      run = null;
      turned++;
      rest();
      if (queued >= 0) { var q = queued; queued = -1; if (q !== cur) { send(q); return; } }
      if (auto && turned > n) auto = false;
      wait();
    }
    // The next one goes in after a look at this one, while the hero is in view.
    function wait() {
      clearTimeout(timer);
      if (auto && !held && seen && !run && cur >= 0) timer = setTimeout(function () { if (document.hidden) wait(); else send(next); }, 2500);
    }
    function pick(k) {
      auto = false;
      clearTimeout(timer);
      if (run) { if (k !== run.k) { queued = k; light(k); } else queued = -1; } else if (k !== cur) send(k);
    }

    // Links to the same formats further down until this runs, buttons after.
    FILES.forEach(function (f, k) {
      if (!f.word) return;
      f.word.setAttribute('role', 'button');
      f.word.addEventListener('click', function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        pick(k);
      });
      f.word.addEventListener('keydown', function (e) { if (e.key === ' ') { e.preventDefault(); pick(k); } });
    });
    function hold(on) { return function () { held = on; wait(); }; }
    words.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') hold(true)(); });
    words.addEventListener('pointerleave', hold(false));
    words.addEventListener('focusin', hold(true));
    words.addEventListener('focusout', hold(false));
    glass.style.pointerEvents = 'auto';
    glass.style.cursor = 'pointer';
    glass.addEventListener('click', function () { pick(run ? run.after : next); });

    // The telescope is there at once, with the first file in it, for a visitor
    // who came through the poster, reloaded further down or asked for less
    // motion. Otherwise the barrel is pulled out and the file goes in, once the
    // brass and the preview are here, which it doesn't wait for long.
    var begun = false;
    function settled() {
      begun = true;
      scope.classList.add('is-here');
      barrel.classList.add('is-out', 'is-set');
      cur = 0;
      next = 1;
      turned = 1;
      fetch(0);
      if (!reduce) fetch(1);
      light(0);
      rest();
      wait();
    }
    function opening() {
      if (begun) return;
      begun = true;
      scope.classList.add('is-here');
      barrel.classList.add('is-out');
      fetch(0);
      setTimeout(function () { if (cur < 0 && !run) send(0); }, 480);
    }
    layout();
    addEventListener('pagereveal', function (e) { if (e.viewTransition && !begun) settled(); });
    if (reduce || html.classList.contains('from-poster') || scrollY > 40) settled();
    else {
      var pics = [barrel.querySelector('.gx-tube'), scope.querySelector('.gx-tail'), FILES[0].img].map(function (img) {
        return img.decode ? img.decode().catch(function () {}) : null;
      });
      Promise.all(pics).then(opening);
      setTimeout(opening, 1800);
    }
    addEventListener('resize', layout, { passive: true });
    addEventListener('load', layout);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
    document.addEventListener('visibilitychange', wait);
    new IntersectionObserver(function (es) { seen = es[es.length - 1].isIntersecting; wait(); }, { threshold: 0.35 }).observe(panel);
  })();

  // ── Quick Look ──
  // Finder's own gesture: with the pointer on a file, or the file in focus,
  // Space opens its preview, and Space closes it again. The arrows go to the
  // file beside it. A click or a tap opens it too.
  (function () {
    var files = Array.prototype.slice.call(document.querySelectorAll('.file'));
    if (!files.length || !window.HTMLDialogElement) return;
    var key = document.querySelector('.files kbd');
    var box = document.createElement('dialog');
    box.className = 'ql';
    box.setAttribute('aria-label', 'Quick Look');
    var ICON = { close: 'M6 6l12 12M18 6L6 18', prev: 'M15 6l-6 6 6 6', next: 'M9 6l6 6-6 6' };
    function svg(name) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + ICON[name] + '"/></svg>'; }
    box.innerHTML = '<div class="ql__win"><div class="ql__bar"><button type="button" class="ql__close" aria-label="Close">' + svg('close') + '</button><p></p></div>' +
      '<picture class="ql__pic"><source media="(max-width: 640px)"><img alt=""></picture></div>' +
      '<div class="ql__foot"><div class="ql__say" aria-live="polite"></div><div class="ql__step"><button type="button" aria-label="Previous file">' + svg('prev') + '</button><button type="button" aria-label="Next file">' + svg('next') + '</button></div></div>';
    document.body.appendChild(box);
    var win = box.querySelector('.ql__win'), title = box.querySelector('.ql__bar p'), say = box.querySelector('.ql__say');
    win.tabIndex = -1;
    var img = box.querySelector('img'), source = box.querySelector('source'), step = box.querySelectorAll('.ql__step button');
    var phone = matchMedia('(max-width: 640px)');
    var at = 0, over = -1, closing = false;
    // Phones get a square render of the same file, which stays readable there.
    var SQUARE = { video: [1800, 1240], notebook: [1240, 2080] };

    function show(k) {
      at = (k + files.length) % files.length;
      var f = files[at], id = f.getAttribute('data-key'), drive = id === 'drive';
      var small = drive ? [1182, 886] : SQUARE[id] || [1240, 1240], size = drive ? small : [2000, 1250];
      if (phone.matches) size = id === 'notebook' ? [1240, 1500] : small;
      win.style.setProperty('--w', size[0]);
      win.style.setProperty('--h', size[1]);
      box.style.setProperty('--w', size[0]);
      box.style.setProperty('--h', size[1]);
      title.textContent = f.getAttribute('data-name');
      source.srcset = drive ? './assets/formats/drive.webp' : './assets/lens/' + id + '-1x.webp ' + small[0] / 2 + 'w, ./assets/lens/' + id + '.webp ' + small[0] + 'w';
      source.sizes = '94vw';
      img.sizes = 'min(1120px, 94vw)';
      img.srcset = drive ? '' : './assets/formats/' + id + '-1000.webp 1000w, ./assets/formats/' + id + '-2000.webp 2000w';
      img.src = f.href;
      img.alt = f.getAttribute('data-alt');
      say.innerHTML = f.parentElement.querySelector('.file__about').innerHTML;
    }
    // The window grows out of the file's icon and goes back into it.
    function fly(back) {
      if (reduce || !win.animate) return null;
      var a = files[at].querySelector('img').getBoundingClientRect(), b = win.getBoundingClientRect();
      if (!b.width || a.bottom < 0 || a.top > innerHeight) return win.animate([{ opacity: back ? 1 : 0 }, { opacity: back ? 0 : 1 }], { duration: 160, easing: 'ease-out' });
      var from = 'translate(' + (a.left + a.width / 2 - b.left - b.width / 2) + 'px,' + (a.top + a.height / 2 - b.top - b.height / 2) + 'px) scale(' + (a.width * 0.7 / b.width) + ')';
      var frames = [{ transform: from, opacity: 0 }, { opacity: 1, offset: 0.35 }, { transform: 'none', opacity: 1 }];
      return win.animate(frames, { duration: back ? 220 : 320, easing: back ? 'cubic-bezier(.5,0,.7,.4)' : 'cubic-bezier(.2,.85,.25,1)', direction: back ? 'reverse' : 'normal' });
    }
    function open(k) {
      if (box.open) return;
      show(k);
      box.showModal();
      win.focus();
      fly(false);
    }
    function close() {
      if (!box.open || closing) return;
      var a = fly(true);
      if (!a) { box.close(); return; }
      closing = true;
      a.onfinish = a.oncancel = function () { closing = false; box.close(); };
    }

    files.forEach(function (f, k) {
      f.setAttribute('role', 'button');
      f.setAttribute('aria-haspopup', 'dialog');
      f.addEventListener('click', function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        open(k);
      });
      f.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') over = k; });
      f.addEventListener('pointerleave', function () { over = -1; });
    });
    // The file under the pointer goes first, whatever was clicked before it;
    // tabbing hands Space back to what is in focus until the pointer moves.
    addEventListener('keydown', function (e) {
      if (e.key === 'Tab') over = -1;
      if (e.key !== ' ' || e.metaKey || e.ctrlKey || e.altKey || box.open) return;
      var el = document.activeElement, k = over < 0 ? files.indexOf(el) : over;
      if (k < 0 || el && el.matches('input, textarea, select, [contenteditable]')) return;
      e.preventDefault();
      e.stopPropagation();
      if (e.repeat) return;
      if (key) { key.classList.add('is-down'); setTimeout(function () { key.classList.remove('is-down'); }, 180); }
      open(k);
    }, true);
    box.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); show(at + 1); }
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); show(at - 1); }
      else if (e.key === ' ') { e.preventDefault(); if (!e.repeat) close(); }
    });
    box.addEventListener('cancel', function (e) { e.preventDefault(); close(); });
    box.querySelector('.ql__close').addEventListener('click', close);
    step[0].addEventListener('click', function () { show(at - 1); });
    step[1].addEventListener('click', function () { show(at + 1); });
    box.addEventListener('click', function (e) { if (e.target === box || e.target.classList.contains('ql__foot')) close(); else if (e.target.closest('.ql__say a')) box.close(); });
  })();

  // ── Glass nav ──
  // React Bits' GlassSurface on plain SVG: a displacement map built to the
  // pill's size bends the backdrop at its edges. Only Chromium resolves url()
  // inside backdrop-filter, so everyone else keeps the plain blur.
  (function () {
    var pill = document.querySelector('.nav-pill');
    var map = document.getElementById('nav-glass-map');
    if (!pill || !map) return;
    var ua = navigator.userAgent;
    var probe = document.createElement('div');
    probe.style.backdropFilter = 'url(#nav-glass)';
    var ok = probe.style.backdropFilter !== '' && !(/Safari/.test(ua) && !/Chrome/.test(ua)) && !/Firefox/.test(ua);
    if (!ok) return;
    function build() {
      var b = pill.getBoundingClientRect(), w = Math.round(b.width), h = Math.round(b.height);
      if (!w || !h) return;
      var rad = 16, edge = Math.min(w, h) * 0.035;
      var svg = '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg"><defs>' +
        '<linearGradient id="r" x1="100%" y1="0%" x2="0%" y2="0%"><stop offset="0%" stop-color="#0000"/><stop offset="100%" stop-color="red"/></linearGradient>' +
        '<linearGradient id="b" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#0000"/><stop offset="100%" stop-color="blue"/></linearGradient></defs>' +
        '<rect width="' + w + '" height="' + h + '" fill="black"/>' +
        '<rect width="' + w + '" height="' + h + '" rx="' + rad + '" fill="url(#r)"/>' +
        '<rect width="' + w + '" height="' + h + '" rx="' + rad + '" fill="url(#b)" style="mix-blend-mode:difference"/>' +
        '<rect x="' + edge + '" y="' + edge + '" width="' + (w - edge * 2) + '" height="' + (h - edge * 2) + '" rx="' + rad + '" fill="hsl(0 0% 50% / 0.93)" style="filter:blur(11px)"/></svg>';
      map.setAttribute('href', 'data:image/svg+xml,' + encodeURIComponent(svg));
    }
    build();
    html.classList.add('glassy');
    new ResizeObserver(build).observe(pill);
  })();

  // Layout again once images and fonts have settled the page height.
  if (sc) addEventListener('load', function () { sc.layout(); });
})();
