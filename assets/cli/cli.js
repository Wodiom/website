/* Viaduct CLI and Lavaduct CLI: copy buttons, the terminal's playback on the
   landing page, and the docs' "on this page" highlight. */
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function copy(text, button) {
    var done = function () {
      var label = button.textContent;
      button.textContent = 'Copied';
      button.classList.add('is-done');
      setTimeout(function () { button.textContent = label; button.classList.remove('is-done'); }, 1600);
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, function () {});
    }
  }

  /* ---- The install line in the hero. */
  var install = document.querySelector('.install');
  if (install) {
    install.querySelector('.install__copy').addEventListener('click', function () {
      copy(install.getAttribute('data-copy'), this);
    });
  }

  /* ---- A copy button on every docs code block. */
  if (navigator.clipboard && window.isSecureContext) {
    document.querySelectorAll('.prose .code').forEach(function (block) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'code__copy';
      b.textContent = 'Copy';
      b.setAttribute('aria-label', 'Copy code');
      b.addEventListener('click', function () { copy(block.querySelector('code').textContent, b); });
      block.appendChild(b);
    });
  }

  /* ---- Docs: a code block, table or diagram wider than its column scrolls
     sideways, so it takes keyboard focus, named after the heading above it.
     One that fits stays out of the tab order. */
  if ('ResizeObserver' in window) {
    var headingAbove = function (el) {
      while (el.parentElement && !el.parentElement.classList.contains('prose')) el = el.parentElement;
      while (el && !/^H[1-4]$/.test(el.tagName)) el = el.previousElementSibling;
      return el ? el.textContent.replace(/^#/, '').trim() : '';
    };
    var fit = new ResizeObserver(function (entries) {
      entries.forEach(function (entry) {
        var el = entry.target;
        if (el.scrollWidth <= el.clientWidth) {
          ['tabindex', 'role', 'aria-label'].forEach(function (a) { el.removeAttribute(a); });
          return;
        }
        var kind = el.tagName === 'PRE' ? 'Code' : el.classList.contains('diagram') ? 'Diagram' : 'Table';
        var heading = headingAbove(el);
        el.tabIndex = 0;
        el.setAttribute('role', 'group');
        el.setAttribute('aria-label', heading ? kind + ': ' + heading : kind);
      });
    });
    document.querySelectorAll('.prose .code pre, .prose .table-wrap, .prose .diagram').forEach(function (el) { fit.observe(el); });
  }

  /* ---- The terminal, played back once it scrolls into view: the command
     types itself, then the output prints a few lines at a time. Reduced
     motion, or no IntersectionObserver, shows it whole. */
  var panel = document.querySelector('[data-term] .term__body');
  if (panel && !reduced && 'IntersectionObserver' in window) {
    var play = function () {
      var typed = panel.querySelector('.tm-typed');
      var full = typed.textContent;
      var lines = Array.prototype.slice.call(panel.querySelectorAll('.ln:not(.tm-cmd)'));
      lines.forEach(function (l) { l.classList.add('is-waiting'); });
      typed.textContent = '';
      typed.classList.add('is-typing');
      var i = 0;
      var type = function () {
        typed.textContent = full.slice(0, ++i);
        if (i < full.length) return setTimeout(type, 22 + Math.random() * 30);
        setTimeout(function () {
          typed.classList.remove('is-typing');
          var n = 0;
          var print = function () {
            // A few lines per frame: the real run prints its report at once.
            for (var k = 0; k < 2 && n < lines.length; k++) lines[n++].classList.remove('is-waiting');
            if (n < lines.length) setTimeout(print, 28);
          };
          print();
        }, 380);
      };
      setTimeout(type, 250);
    };
    var io = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) { io.disconnect(); play(); }
    }, { threshold: 0.35 });
    io.observe(panel);
  }

  /* ---- Docs: light the section being read in "On this page". */
  var toc = document.querySelector('.docs-toc ul');
  if (toc && 'IntersectionObserver' in window) {
    var links = {};
    toc.querySelectorAll('a').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
    var heads = Array.prototype.slice.call(document.querySelectorAll('.prose h2[id]'));
    var current = null;
    var light = function (id) {
      if (current) current.classList.remove('is-active');
      current = links[id] || null;
      if (current) current.classList.add('is-active');
    };
    var spy = new IntersectionObserver(function () {
      // The last heading above the top fifth of the screen is the one being read.
      var line = window.innerHeight * 0.2;
      var id = heads.length ? heads[0].id : null;
      heads.forEach(function (h) { if (h.getBoundingClientRect().top < line) id = h.id; });
      light(id);
    }, { rootMargin: '0px 0px -80% 0px' });
    heads.forEach(function (h) { spy.observe(h); });
  }

  /* ---- Docs on a phone: the contents start folded. */
  var menu = document.querySelector('.docs-menu');
  if (menu && window.matchMedia('(max-width: 900px)').matches) menu.open = false;
})();
