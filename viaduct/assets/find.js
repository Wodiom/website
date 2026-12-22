/* The extension list's search (viaduct/extensions/): hides the rows that don't
   match as you type, and the categories left with none. A category's name
   matches all of its rows, so "youtube" finds SponsorBlock. ?q= fills it in. */
(function () {
  'use strict';

  var input = document.getElementById('find');
  var none = document.getElementById('find-none');
  var count = document.getElementById('find-count');
  if (!input) return;

  // Lower case, no accents, and nothing but letters and digits, so "ad block",
  // "ad-block" and "AdBlock" are the same search.
  function plain(s) {
    return s.normalize('NFD').toLowerCase().replace(/[^a-z0-9]+/g, '');
  }

  var sections = Array.prototype.map.call(document.querySelectorAll('.row'), function (el) {
    var category = plain(el.querySelector('h2').textContent);
    return {
      el: el,
      rows: Array.prototype.map.call(el.querySelectorAll('.compat tbody tr'), function (tr) {
        return { el: tr, text: plain(tr.querySelector('.ext').textContent), category: category };
      })
    };
  });

  function filter() {
    var typed = input.value.trim();
    var q = plain(typed);
    var found = 0;
    sections.forEach(function (s) {
      var shown = 0;
      s.rows.forEach(function (r) {
        var hit = r.text.indexOf(q) !== -1 || r.category.indexOf(q) !== -1;
        r.el.hidden = !hit;
        if (hit) shown++;
      });
      found += shown;
      // The guides and the closing note aren't extensions: a search hides them.
      s.el.hidden = q ? !shown : false;
    });
    none.hidden = !q || found > 0;
    none.querySelector('b').textContent = typed;
    count.textContent = !q ? '' : found === 1 ? '1 extension' : found + ' extensions';
  }

  input.addEventListener('input', filter);
  var start = new URLSearchParams(location.search).get('q');
  if (start) input.value = start;
  if (input.value) filter();
})();
