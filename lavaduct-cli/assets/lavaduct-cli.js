/* Lavaduct CLI landing page: the manifest recast across the duct, the runs
   behind tabs, and the --doctor check. Runs after scrollcraft.js and mounts it.

   The stage has one state, a number t: 0 is the two files as Chrome left
   them, 1 to 6 are the five changes (each one lights its key, melts it, runs a
   stream down the duct and pours the new key in), and 6 is the verdict.
   render(t) draws it. On desktop t comes from the pinned act's progress, so
   scrolling back runs the streams back; elsewhere it comes from a clock that
   starts when the files are in view; under reduced motion nothing is hidden
   in the first place. */
(function () {
  'use strict';

  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var pinQuery = matchMedia('(min-width: 1024px) and (min-height: 700px) and (hover: hover) and (pointer: fine)');
  var splitQuery = matchMedia('(min-width: 1024px)');
  var root = document.documentElement;
  var forge = document.querySelector('.forge');
  // The stage stays a pinned act at every size so a window resized across
  // the breakpoint can switch modes; lavaduct-cli.css collapses its height
  // while the mode isn't "pin".
  var mode = reduce ? '' : pinQuery.matches ? 'pin' : 'clock';
  if (reduce) forge.removeAttribute('data-sc-act');
  if (mode) root.classList.add('forge-' + mode);

  var api = window.ScrollCraft.mount(document.body);
  setUpCopy();
  setUpTabs();
  if (mode) {
    printer(document.querySelector('.term--doctor .term__out')).playInView();
    setUpForge();
  }

  /* The install command is a button: pressing it copies the command, the
     icon turns into a check and screen readers hear "Copied". */
  function setUpCopy() {
    var btn = document.querySelector('.copycmd');
    if (!btn) return;
    var said = btn.querySelector('.copycmd__said');
    var text = btn.getAttribute('data-copy');
    var timer = 0;
    var done = function () {
      btn.classList.add('is-done');
      said.textContent = 'Copied';
      clearTimeout(timer);
      timer = setTimeout(function () { btn.classList.remove('is-done'); said.textContent = ''; }, 1800);
    };
    // Without the async clipboard (an http preview), copy from a hidden field.
    var fallback = function () {
      var field = document.createElement('textarea');
      field.value = text;
      field.setAttribute('readonly', '');
      field.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
      document.body.appendChild(field);
      field.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) {}
      field.remove();
      if (ok) done();
    };
    btn.addEventListener('click', function () {
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fallback);
      else fallback();
    });
  }

  /* A terminal that prints the way a real one does: the command types, then
     the output appears line by line. Lines wait invisible rather than absent,
     so the terminal is already its full height and nothing below it moves. A
     "…" line, which stands for output that was cut, takes a beat longer.
     play() starts over, so a tab can print its run every time it's picked. */
  function printer(out) {
    var lines = Array.prototype.slice.call(out.querySelectorAll('.ln'));
    var steps = [], t = 250;
    var resets = [];
    lines.forEach(function (l, i) {
      var typed = l.querySelector('.tm-typed');
      if (typed) {
        // The part not typed yet stays in place, invisible, so a command
        // long enough to wrap takes its two lines from the start.
        var command = typed.textContent;
        var shown = document.createElement('span');
        var rest = document.createElement('span');
        rest.className = 'tm-rest';
        typed.textContent = '';
        typed.append(shown, rest);
        resets.push(type(typed, shown, rest, command, 0));
        if (i) { t += 300; steps.push([t, show(l)]); }
        for (var c = 1; c <= command.length; c++) steps.push([t += 24, type(typed, shown, rest, command, c)]);
        t += 260;
      } else {
        steps.push([t += l.classList.contains('tm-ell') ? 320 : 50, show(l)]);
      }
    });
    var raf = 0;
    function reset() {
      cancelAnimationFrame(raf);
      lines.forEach(function (l, i) { l.classList.remove('is-new'); l.classList.toggle('is-wait', i > 0); });
      resets.forEach(function (r) { r(); });
      out.scrollTop = 0;
    }
    function play() {
      reset();
      var start = performance.now(), k = 0;
      var tick = function (now) {
        while (k < steps.length && steps[k][0] <= now - start) steps[k++][1]();
        if (k < steps.length) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }
    function show(l) {
      return function () {
        l.classList.remove('is-wait');
        l.classList.add('is-new');
        // Keep the newest line in view in a terminal shorter than its run.
        var bottom = l.offsetTop + l.offsetHeight + 16;
        if (bottom > out.scrollTop + out.clientHeight) out.scrollTop = bottom - out.clientHeight;
      };
    }
    function type(el, shown, rest, command, n) {
      return function () {
        shown.textContent = command.slice(0, n);
        rest.textContent = command.slice(n);
        el.classList.toggle('is-idle', n === 0);
        el.classList.toggle('is-typing', n > 0 && n < command.length);
      };
    }
    return {
      play: play,
      reset: reset,
      playInView: function () {
        reset();
        var io = new IntersectionObserver(function (entries) {
          if (!entries[0].isIntersecting) return;
          io.disconnect();
          play();
        }, { threshold: .4 });
        io.observe(out);
      }
    };
  }

  /* The runs become tabs: the list on the left, the picked run's terminal on
     the right. Picking a run prints it again from the top; the first one
     prints when the section scrolls into view. Arrow keys, Home and End move
     between tabs. */
  function setUpTabs() {
    var box = document.querySelector('[data-cmds]');
    if (!box) return;
    var items = Array.prototype.slice.call(box.querySelectorAll('.cmd'));
    var list = document.createElement('div');
    list.className = 'cmds__tabs';
    list.setAttribute('role', 'tablist');
    list.setAttribute('aria-label', 'Runs');
    var tabs = items.map(function (item, i) {
      var tab = document.createElement('button');
      tab.type = 'button';
      tab.className = 'cmds__tab';
      tab.id = 'tab-' + item.id;
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', item.id);
      var flag = document.createElement('code');
      flag.textContent = item.getAttribute('data-flag');
      var name = document.createElement('span');
      name.textContent = item.querySelector('h3').textContent;
      tab.append(flag, name);
      item.setAttribute('role', 'tabpanel');
      item.setAttribute('aria-labelledby', tab.id);
      tab.addEventListener('click', function () { pick(i, false); });
      list.appendChild(tab);
      return tab;
    });
    var printers = mode ? items.map(function (item) { return printer(item.querySelector('.term__out')); }) : [];
    var current = -1, seen = false;
    function pick(i, focus) {
      if (i === current) return;
      current = i;
      items.forEach(function (item, k) { item.hidden = k !== i; });
      tabs.forEach(function (tab, k) {
        tab.setAttribute('aria-selected', String(k === i));
        tab.tabIndex = k === i ? 0 : -1;
      });
      if (focus) tabs[i].focus();
      // On phones the tabs are a sideways row; bring the picked one in.
      if (seen) tabs[i].scrollIntoView({ block: 'nearest', inline: 'nearest' });
      if (printers.length && seen) printers[i].play();
    }
    list.addEventListener('keydown', function (e) {
      var n = tabs.length, to = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') to = (current + 1) % n;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') to = (current - 1 + n) % n;
      else if (e.key === 'Home') to = 0;
      else if (e.key === 'End') to = n - 1;
      if (to === null) return;
      e.preventDefault();
      pick(to, true);
    });
    box.prepend(list);
    box.classList.add('is-tabs');
    printers.forEach(function (p) { p.reset(); });
    pick(0, false);
    if (!printers.length) return;
    var io = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return;
      io.disconnect();
      seen = true;
      printers[current].play();
    }, { threshold: .35 });
    io.observe(box);
  }

  function setUpForge() {
    var stage = forge.querySelector('.forge__stage');
    var hero = forge.querySelector('.forge__hero');
    var head = forge.querySelector('.forge__head');
    var split = forge.querySelector('.split');
    var svg = split.querySelector('.flows');
    var chromeCode = split.querySelector('.pane--chrome .pane__code');
    var firefoxCode = split.querySelector('.pane--firefox .pane__code');
    var duct = split.querySelector('.duct');
    var says = Array.prototype.slice.call(head.querySelectorAll('.say'));
    var STEPS = 5;

    // Every character of a changing key becomes its own span, so it can melt
    // or pour on its own. Melting goes in a scattered order (--j), pouring
    // left to right (--i). Where a phone wraps the line, a word keeps its
    // characters together (.w), unless it's too long to fit a narrow pane.
    var split1 = function (token, ordered) {
      var n = 0;
      var walk = function (node) {
        Array.prototype.slice.call(node.childNodes).forEach(function (child) {
          if (child.nodeType === 1) { walk(child); return; }
          if (child.nodeType !== 3) return;
          var frag = document.createDocumentFragment();
          child.data.split(/( +)/).forEach(function (part) {
            if (!part) return;
            var host = frag;
            if (part[0] !== ' ' && part.length <= 28) {
              host = document.createElement('span');
              host.className = 'w';
              frag.appendChild(host);
            }
            for (var c = 0; c < part.length; c++) {
              var ch = document.createElement('span');
              ch.className = 'ch';
              ch.textContent = part[c];
              ch.style.setProperty(ordered ? '--i' : '--j', ordered ? n : (n * 7) % 11);
              n++;
              host.appendChild(ch);
            }
          });
          child.replaceWith(frag);
        });
      };
      walk(token);
    };
    var byStep = function (sel) {
      var out = [];
      for (var s = 1; s <= STEPS; s++) out[s] = Array.prototype.slice.call(forge.querySelectorAll(sel + '[data-step="' + s + '"]'));
      return out;
    };
    var melts = byStep('.mt');
    var pours = byStep('.pour');
    var lits = byStep('.lit');
    melts.forEach(function (list) { if (list) list.forEach(function (el) { split1(el, false); }); });
    pours.forEach(function (list) { if (list) list.forEach(function (el) { split1(el, true); }); });

    // The streams. A key that moves runs from its row in Chrome's file down
    // the duct to its row in Firefox's; a dropped key drains out the bottom;
    // a key lavaduct adds comes from the spout. Each stream keeps to its own
    // lane in the duct.
    var FLOWS = [
      { step: 1, from: 'c-update', drain: true },
      { step: 2, from: 'c-sw', to: 'f-scripts' },
      { step: 3, from: 'c-font', drain: true },
      { step: 3, from: 'c-opt', to: 'f-ctx' },
      { step: 4, to: 'f-shim1' },
      { step: 4, to: 'f-shim2' },
      { step: 5, from: 'c-min', to: 'f-strict' },
      { step: 5, to: 'f-gecko' }
    ];
    var NS = 'http://www.w3.org/2000/svg';
    FLOWS.forEach(function (f, k) {
      f.lane = (k % 4) - 1.5;
      f.path = document.createElementNS(NS, 'path');
      f.head = document.createElementNS(NS, 'circle');
      f.head.setAttribute('r', '3.2');
      svg.append(f.path, f.head);
      f.len = 0; f.f = -1; f.cool = null;
    });

    var drawn = false;
    function layout() {
      // How far below its place the split waits while the hero is up.
      if (mode === 'pin' && splitQuery.matches) {
        var heroBottom = hero.offsetTop + hero.offsetHeight;
        var drop = Math.max(0, heroBottom + 48 - split.offsetTop);
        stage.style.setProperty('--drop', drop + 'px');
      } else {
        stage.style.removeProperty('--drop');
      }
      drawn = splitQuery.matches;
      if (!drawn) return;
      // Measured with the split's own transform cancelled out: every point is
      // relative to the split, which moves as one piece.
      var box = split.getBoundingClientRect();
      var L = chromeCode.getBoundingClientRect();
      var R = firefoxCode.getBoundingClientRect();
      var D = duct.getBoundingClientRect();
      var cx = D.left + D.width / 2 - box.left;
      var lx = L.right - box.left;
      var rx = R.left - box.left;
      var top = D.top - box.top + 30;
      var bottom = box.height;
      var rowY = function (id) {
        var row = document.getElementById(id).closest('.ln').getBoundingClientRect();
        return row.top + row.height / 2 - box.top;
      };
      svg.setAttribute('viewBox', '0 0 ' + box.width + ' ' + box.height);
      FLOWS.forEach(function (f) {
        var x = cx + f.lane * 4.5, r = 7, d;
        if (f.from) {
          var y1 = rowY(f.from);
          d = 'M' + lx + ' ' + y1 + 'H' + (x - r) + 'Q' + x + ' ' + y1 + ' ' + x + ' ' + (y1 + r);
          if (f.drain) d += 'V' + bottom;
          else {
            var y2 = rowY(f.to), dir = y2 >= y1 ? 1 : -1;
            d += 'V' + (y2 - r * dir) + 'Q' + x + ' ' + y2 + ' ' + (x + r) + ' ' + y2 + 'H' + rx;
          }
        } else {
          var y = rowY(f.to);
          d = 'M' + x + ' ' + top + 'V' + (y - r) + 'Q' + x + ' ' + y + ' ' + (x + r) + ' ' + y + 'H' + rx;
        }
        f.path.setAttribute('d', d);
        f.len = f.path.getTotalLength();
        f.path.style.strokeDasharray = f.len + ' ' + (f.len + 2);
        f.f = -1;
      });
      last.t = -1;
      render(lastT);
    }

    var clamp = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; };
    var last = { t: -1, say: -1, clean: null };
    var state = [];
    var lastT = 0;
    function render(t) {
      lastT = t;
      if (t === last.t) return;
      last.t = t;
      for (var s = 1; s <= STEPS; s++) {
        var u = t - s;   // below 0: not yet; 0..1: happening; above 1: done
        var st = state[s] || (state[s] = {});
        var hot = u > .04, melt = u > .3, poured = u > .74, lit = u > .04 && u < 1.2;
        if (hot !== st.hot || melt !== st.melt) {
          melts[s].forEach(function (el) { el.classList.toggle('is-hot', hot); el.classList.toggle('is-melt', melt); });
          st.hot = hot; st.melt = melt;
        }
        if (poured !== st.poured) {
          pours[s].forEach(function (el) { el.classList.toggle('is-in', poured); });
          st.poured = poured;
        }
        if (lit !== st.lit) {
          lits[s].forEach(function (el) { el.classList.toggle('is-on', lit); });
          st.lit = lit;
        }
      }
      if (drawn) {
        FLOWS.forEach(function (f) {
          var u = t - f.step;
          var fr = clamp((u - .3) / .44);
          if (fr !== f.f) {
            f.path.style.strokeDashoffset = String(f.len * (1 - fr));
            f.path.style.visibility = fr > 0 ? 'visible' : 'hidden';
            var moving = fr > 0 && fr < 1;
            f.head.classList.toggle('is-on', moving);
            if (moving) {
              var pt = f.path.getPointAtLength(f.len * fr);
              f.head.setAttribute('cx', pt.x);
              f.head.setAttribute('cy', pt.y);
            }
            f.f = fr;
          }
          var cool = u > .95;
          if (cool !== f.cool) { f.path.classList.toggle('is-cool', cool); f.cool = cool; }
        });
      }
      var say = t < 1 ? 0 : Math.min(Math.floor(t), 6);
      if (say !== last.say) {
        if (!drawn && mode === 'clock') follow(say);
        says.forEach(function (el, i) {
          el.classList.toggle('is-on', i === say);
          if (i === say) el.removeAttribute('aria-hidden'); else el.setAttribute('aria-hidden', 'true');
        });
        last.say = say;
      }
      var clean = t >= 6;
      if (clean !== last.clean) { forge.classList.toggle('is-clean', clean); last.clean = clean; }
    }

    // Phones: the one file is a window shorter than itself, so it glides to
    // the change the heading names, and back to the top for the verdict.
    function follow(step) {
      var target = step >= 1 && step <= STEPS ? firefoxCode.querySelector('[data-step="' + step + '"]') : null;
      var top = 0;
      if (target) {
        var row = target.closest('.ln');
        top = Math.max(0, row.offsetTop - firefoxCode.clientHeight * .35);
      }
      firefoxCode.scrollTo({ top: top, behavior: 'smooth' });
    }

    var span = function (p, a, b) { return p <= a ? 0 : p >= b ? 1 : (p - a) / (b - a); };

    // Desktop: the act's progress is the playhead. The hero lifts off by
    // p .09; the changes run from .14 to .78; nothing moves until the
    // verdict at .86.
    var act = api.acts.filter(function (a) { return a.el === forge; })[0];
    var lastP = -1, raf = 0, inView = false;
    var frame = function () {
      raf = requestAnimationFrame(frame);
      var p = act.p;
      if (p === lastP) return;
      lastP = p;
      forge.classList.toggle('is-stage', p > .09);
      var t = 0;
      if (p >= .14) t = Math.min(1 + STEPS * span(p, .14, .78), 5.999);
      if (p >= .86) t = 6;
      render(t);
    };
    var stop = function () { cancelAnimationFrame(raf); raf = 0; };
    new IntersectionObserver(function (entries) {
      inView = entries[0].isIntersecting;
      if (inView && mode === 'pin') { if (!raf) frame(); }
      else stop();
    }).observe(forge);

    // Phones, touch and short windows: the same changes on a clock that
    // starts when the files are in view. Each change runs for 1.6 s and
    // holds for 0.5 s; a beat of quiet before the verdict.
    var RUN = 1600, HOLD = 500, FIRST = 1400, QUIET = 900;
    var clockT = function (ms) {
      if (ms < FIRST) return 0;
      ms -= FIRST;
      var per = RUN + HOLD;
      if (ms < STEPS * per) {
        var s = Math.floor(ms / per), into = ms - s * per;
        return 1 + s + Math.min(into / RUN, .999);
      }
      return ms - STEPS * per < QUIET ? 5.999 : 6;
    };
    var END = FIRST + STEPS * (RUN + HOLD) + QUIET;
    var played = false;
    var io = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting || mode !== 'clock') return;
      io.disconnect();
      played = true;
      var start = performance.now();
      var tick = function (now) {
        if (mode !== 'clock') return;
        var ms = now - start;
        render(clockT(ms));
        if (ms < END) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: .35 });
    io.observe(split);

    render(0);
    var queued = 0;
    var relayout = function () {
      if (queued) return;
      queued = requestAnimationFrame(function () { queued = 0; layout(); });
    };
    addEventListener('resize', relayout);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(relayout);
    layout();

    // A window resized across the breakpoint changes driver. Going to the
    // clock after the changes were scrolled through shows them finished.
    pinQuery.addEventListener('change', function (e) {
      mode = e.matches ? 'pin' : 'clock';
      root.classList.toggle('forge-pin', e.matches);
      root.classList.toggle('forge-clock', !e.matches);
      forge.classList.remove('is-stage');
      api.layout();
      layout();
      if (mode === 'pin') { lastP = -1; if (inView && !raf) frame(); }
      else { stop(); if (played || lastT > 0) render(6); }
    });
  }
})();
