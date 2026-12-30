/* Menu page: search, filter chips, section scroll-spy and the "how many are you feeding?" helper. */
(function () {
  'use strict';
  var LL = window.LL || {}, doc = document;
  function $(s, c) { return (c || doc).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); }
  var link = (window.LLSite && window.LLSite.link) || function (p) { return p; };

  /* ---------- search + filters */
  var search = $('[data-menu-search]'), chips = $$('[data-filter]'), items = $$('[data-item]'), sections = $$('[data-section]');
  var count = $('[data-menu-count]'), empty = $('[data-menu-empty]'), active = 'all';
  function apply() {
    var q = search ? search.value.toLowerCase().trim() : '', shown = 0;
    var words = q.split(/\s+/).filter(Boolean);
    items.forEach(function (li) {
      var tags = ' ' + (li.getAttribute('data-tags') || '') + ' ', text = li.getAttribute('data-text') || '';
      var ok = (active === 'all' || tags.indexOf(' ' + active + ' ') > -1) && words.every(function (w) { return text.indexOf(w) > -1; });
      li.hidden = !ok; if (ok) shown++;
    });
    sections.forEach(function (sec) { sec.hidden = !$$('[data-item]', sec).some(function (li) { return !li.hidden; }); });
    var filtering = active !== 'all' || words.length;
    if (count) count.textContent = filtering ? shown + (shown === 1 ? ' item' : ' items') + ' match' + (shown === 1 ? 'es' : '') : '';
    if (empty) empty.hidden = shown > 0;
  }
  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      active = c.getAttribute('data-filter');
      chips.forEach(function (o) { o.setAttribute('aria-pressed', o === c ? 'true' : 'false'); });
      apply();
      if (window.LLSite) window.LLSite.track('menu_filter', { filter: active });
    });
  });
  if (search) search.addEventListener('input', apply);
  $$('[data-menu-reset]').forEach(function (b) {
    b.addEventListener('click', function () { if (search) search.value = ''; active = 'all'; chips.forEach(function (o) { o.setAttribute('aria-pressed', o.getAttribute('data-filter') === 'all' ? 'true' : 'false'); }); apply(); });
  });

  /* ---------- section nav follows the scroll */
  var navLinks = $$('[data-catnav] a');
  if (navLinks.length) {
    var byId = {}, current = null, ticking = false;
    navLinks.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
    var spy = function () {
      ticking = false;
      var line = window.innerHeight * 0.38, id = null;
      sections.forEach(function (s) { if (!s.hidden && s.id && s.getBoundingClientRect().top <= line) id = s.id; });
      if (id === current) return;
      current = id;
      navLinks.forEach(function (a) { a.classList.remove('is-active'); a.removeAttribute('aria-current'); });
      var a = byId[id]; if (!a) return;
      a.classList.add('is-active'); a.setAttribute('aria-current', 'true');
      var nav = a.closest('[data-catnav]');
      if (nav) nav.scrollTo({ left: a.offsetLeft - nav.clientWidth / 2 + a.clientWidth / 2, behavior: 'smooth' });
    };
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(spy); } }, { passive: true });
    spy();
  }

  /* ---------- how many are you feeding? */
  $$('[data-crew]').forEach(function (box) {
    var input = $('[data-crew-n]', box), range = $('[data-crew-range]', box), out = $('[data-crew-out]', box), rows = LL.crew || [];
    if (!input || !out || !rows.length) return;
    function paint(n) {
      n = Math.max(1, Math.min(500, Math.round(n) || 1));
      input.value = n; if (range) range.value = Math.min(n, +range.max);
      var fits = rows.filter(function (r) { return n >= r.min && n <= r.max; });
      var main = fits.filter(function (r) { return !r.alt; })[0] || fits[0], alt = fits.filter(function (r) { return r !== main; })[0];
      if (!main) return;
      out.innerHTML = '<span class="pill pill--red">Feeding ' + n + (n === 1 ? ' person' : ' people') + '</span>' +
        '<p class="crewbox__pick">' + main.pick + '</p><p class="crewbox__why">' + main.why + '</p>' +
        (alt ? '<p class="crewbox__alt">Also a good fit: <strong>' + alt.pick + '</strong>. ' + alt.why + '</p>' : '') +
        '<p style="margin:auto 0 0"><a class="link-arrow" href="' + link(main.href) + '">' + (/catering/.test(main.href) ? 'See catering' : 'Show me on the menu') + ' →</a></p>';
    }
    input.addEventListener('input', function () { paint(+input.value); });
    if (range) range.addEventListener('input', function () { paint(+range.value); });
    $$('[data-step]', box).forEach(function (b) { b.addEventListener('click', function () { paint((+input.value || 1) + +b.getAttribute('data-step')); }); });
    paint(+input.value || 4);
  });

  apply();
})();
