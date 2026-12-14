/* Viaduct CLI landing page: the recorded run that builds the arch, and the
   --doctor checks. Runs after scrollcraft.js and mounts it.

   The run has one state: how much of the command is typed, how many output
   lines are printed, and whether the report has come back clean. render()
   draws that state into the terminal and the arch. On desktop the state comes
   from the pinned act's progress, so scrolling back takes the arch apart
   again; on phones it comes from a clock that starts when the terminal is in
   view; under reduced motion nothing is hidden in the first place. */
(function () {
  'use strict';

  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var pinQuery = matchMedia('(min-width: 1024px) and (min-height: 600px) and (hover: hover) and (pointer: fine)');
  var root = document.documentElement;
  var run = document.querySelector('.run');
  // The run stays a pinned act at every size so a window resized across the
  // breakpoint can switch modes; viaduct-cli.css collapses its height while
  // the mode isn't "pin".
  var mode = reduce ? '' : pinQuery.matches ? 'pin' : 'clock';
  if (reduce) run.removeAttribute('data-sc-act');
  if (mode) root.classList.add('run-' + mode);

  var api = window.ScrollCraft.mount(document.body);
  setUpCopy();
  if (mode) { setUpRun(); setUpPrint(); }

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

  /* The other runs print the way a terminal does, once, when they scroll into
     view: the command types, then the output appears line by line. Lines
     wait invisible rather than absent, so the terminal is already its full
     height and nothing below it moves. A "…" line, which stands for output
     that was cut, takes a beat longer. */
  function setUpPrint() {
    document.querySelectorAll('[data-print]').forEach(function (out) {
      var lines = Array.prototype.slice.call(out.querySelectorAll('.ln'));
      // Each step is [time in ms, what to do]. A command line types itself
      // (an `echo $?` after the first run too); output lines just appear.
      var steps = [], t = 250;
      lines.forEach(function (l, i) {
        var typed = l.querySelector('.tm-typed');
        if (typed) {
          // The part not typed yet stays in place, invisible, so a command
          // long enough to wrap takes its two lines from the start.
          var command = typed.textContent;
          var shown = document.createElement('span');
          var rest = document.createElement('span');
          rest.className = 'tm-rest';
          rest.textContent = command;
          typed.textContent = '';
          typed.append(shown, rest);
          if (i) { t += 300; steps.push([t, show(l)]); }
          else typed.classList.add('is-idle');
          for (var c = 1; c <= command.length; c++) steps.push([t += 26, type(typed, shown, rest, command, c)]);
          t += 260;
        } else {
          steps.push([t += l.classList.contains('tm-ell') ? 320 : 55, show(l)]);
        }
        if (i) l.classList.add('is-wait');
      });

      var io = new IntersectionObserver(function (entries) {
        if (!entries[0].isIntersecting) return;
        io.disconnect();
        var start = performance.now(), k = 0;
        var tick = function (now) {
          while (k < steps.length && steps[k][0] <= now - start) steps[k++][1]();
          if (k < steps.length) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }, { threshold: .4 });
      io.observe(out);
    });

    function show(l) {
      return function () { l.classList.remove('is-wait'); l.classList.add('is-new'); };
    }
    function type(el, shown, rest, command, n) {
      return function () {
        shown.textContent = command.slice(0, n);
        rest.textContent = command.slice(n);
        el.classList.remove('is-idle');
        el.classList.toggle('is-typing', n < command.length);
      };
    }
  }

  function setUpRun() {
    var out = document.getElementById('run-out');
    var term = out.closest('.term');
    var lines = Array.prototype.slice.call(out.querySelectorAll('.ln')).slice(1);
    var typed = out.querySelector('.tm-typed');
    var command = typed.textContent;
    var arch = run.querySelector('.arch');
    var rows = Array.prototype.slice.call(arch.querySelectorAll('.row'));
    var mark = function (name) {
      return lines.indexOf(out.querySelector('[data-mark="' + name + '"]'));
    };
    var summary = mark('summary');   // "5 warnings · 8 info …"
    var clean = mark('clean');       // "Convertible: no blocking issues."
    var CROWN = 5;                   // rows 0-5 are the deck and the crown
    var FOOTINGS = 2;                // laid before the run starts
    var COURSES = rows.length - CROWN - 1 - FOOTINGS;
    rows.forEach(function (r, i) { if (i <= CROWN) r.classList.add('crown'); });

    // The heading's lines, in the order the report earns them: the pitch,
    // then "exactly where" from the first finding, "how to fix it" partway
    // through, and "nothing blocks the build" with the verdict.
    var says = Array.prototype.slice.call(run.querySelectorAll('.say'));
    var first = lines.indexOf(out.querySelector('.tm-loc').closest('.ln'));
    var fixes = first + Math.round((summary - first) * .4);
    var stageOf = function (shown) {
      return shown > clean ? 3 : shown > fixes ? 2 : shown > first ? 1 : 0;
    };

    var last = { chars: -1, shown: -1, built: -1, done: null, stage: -1 };
    function render(chars, shown) {
      if (chars !== last.chars) {
        typed.textContent = command.slice(0, chars);
        typed.classList.toggle('is-typing', chars > 0 && chars < command.length);
        typed.classList.toggle('is-idle', chars === 0);
        last.chars = chars;
      }
      if (shown !== last.shown) {
        for (var i = 0; i < lines.length; i++) {
          var on = i < shown;
          lines[i].classList.toggle('is-off', !on);
          lines[i].classList.toggle('is-new', on && i >= last.shown && last.shown >= 0);
        }
        last.shown = shown;
        out.scrollTop = out.scrollHeight;
      }
      // One course of stone per slice of the findings; nothing during the
      // pause before the verdict; the crown with it.
      var built = FOOTINGS + Math.round(COURSES * Math.min(shown / summary, 1));
      var done = shown > clean;
      if (built !== last.built || done !== last.done) {
        rows.forEach(function (r, i) {
          r.classList.toggle('is-set', i > CROWN ? rows.length - i <= built : done);
        });
        arch.classList.toggle('is-clean', done);
        term.classList.toggle('is-done', shown >= lines.length);
        last.built = built; last.done = done;
      }
      var stage = stageOf(shown);
      if (stage !== last.stage) {
        says.forEach(function (s, i) {
          s.classList.toggle('is-on', i === stage);
          if (i === stage) s.removeAttribute('aria-hidden'); else s.setAttribute('aria-hidden', 'true');
        });
        term.setAttribute('data-stage', stage);
        last.stage = stage;
      }
    }

    var span = function (p, a, b) { return p <= a ? 0 : p >= b ? 1 : (p - a) / (b - a); };

    // Desktop: the act's progress is the playhead.
    var act = api.acts.filter(function (a) { return a.el === run; })[0];
    var lastP = -1, raf = 0, inView = false;
    var frame = function () {
      raf = requestAnimationFrame(frame);
      var p = act.p;
      if (p === lastP) return;
      lastP = p;
      // Hidden only once the hero's fade (--hx in the CSS) has finished.
      run.classList.toggle('is-report', p > .09);
      var chars = Math.round(command.length * span(p, .1, .15));
      var shown = 0;
      if (p >= .16) shown = 1 + Math.round((summary - 1) * span(p, .16, .7));   // the findings
      if (p >= .72) shown = summary + 1;                                       // the summary, then quiet
      if (p >= .79) shown = clean + 1;                                         // the verdict: the peak
      if (p >= .82) shown = clean + 1 + Math.round((lines.length - clean - 1) * span(p, .82, .9));
      render(chars, shown);
    };
    var stop = function () { cancelAnimationFrame(raf); raf = 0; };
    new IntersectionObserver(function (entries) {
      inView = entries[0].isIntersecting;
      if (inView && mode === 'pin') { if (!raf) frame(); }
      else stop();
    }).observe(run);

    // Phones and touch: type the command, print the findings, hold, then the
    // verdict, on a clock that starts when the terminal is in view.
    var schedule = [];
    var t = 400;
    for (var c = 1; c <= command.length; c++) schedule.push([t += 34, c, 0]);
    t += 350;
    for (var s = 1; s <= summary; s++) schedule.push([t += 70, command.length, s]);
    schedule.push([t += 500, command.length, summary + 1]);
    schedule.push([t += 900, command.length, clean + 1]);
    t += 700;
    for (var m = clean + 2; m <= lines.length; m++) schedule.push([t += 110, command.length, m]);
    var played = false;
    var io = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting || mode !== 'clock') return;
      io.disconnect();
      played = true;
      var start = performance.now(), k = 0;
      var tick = function (now) {
        if (mode !== 'clock') return;
        while (k < schedule.length && schedule[k][0] <= now - start) k++;
        if (k) render(schedule[k - 1][1], schedule[k - 1][2]);
        if (k < schedule.length) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: .45 });
    io.observe(term);

    render(0, 0);

    // A window resized across the breakpoint changes driver. Going to the
    // clock after the run was scrolled through shows it finished.
    pinQuery.addEventListener('change', function (e) {
      mode = e.matches ? 'pin' : 'clock';
      root.classList.toggle('run-pin', e.matches);
      root.classList.toggle('run-clock', !e.matches);
      run.classList.remove('is-report');
      api.layout();
      if (mode === 'pin') { lastP = -1; if (inView && !raf) frame(); }
      else { stop(); if (played || last.shown > 0) render(command.length, lines.length); }
    });
  }
})();
