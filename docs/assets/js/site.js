/* LawLers Barbecue — site behaviour. Plain JavaScript, no dependencies.
   Everything here is an enhancement: every link and list already works without it. */
(function () {
  'use strict';
  var LL = window.LL || {};
  var doc = document, root = doc.documentElement;
  var base = root.getAttribute('data-base') || './';
  var stores = LL.stores || [];
  var bySlug = {};
  stores.forEach(function (s) { bySlug[s.slug] = s; });

  function $(sel, ctx) { return (ctx || doc).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); }
  function link(p) { return p && p.charAt(0) === '/' ? base + p.slice(1) : p; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function track(name, params) { if (typeof window.gtag === 'function') window.gtag('event', name, params || {}); }
  var store = {
    get: function (k, session) { try { return JSON.parse((session ? sessionStorage : localStorage).getItem(k)); } catch (e) { return null; } },
    set: function (k, v, session) { try { (session ? sessionStorage : localStorage).setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } },
  };
  var ICON = {
    bag: '<path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>',
    car: '<path d="M4 16v-3.5l2-5.5h12l2 5.500V16M4 16h16M4 16v2.5M20 16v2.5"/><circle cx="7.5" cy="13.5" r="1"/><circle cx="16.5" cy="13.5" r="1"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
  };
  function ico(n) { return '<svg class="ico" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON[n] + '</svg>'; }

  /* ------------------------------------------------------------ store hours (always in store time) */
  var DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  function nowParts() {
    var o = {};
    try {
      new Intl.DateTimeFormat('en-US', { timeZone: LL.tz || 'America/Chicago', weekday: 'short', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hour12: false })
        .formatToParts(new Date()).forEach(function (p) { o[p.type] = p.value; });
    } catch (e) { return null; }
    return { dow: DAYS.indexOf(o.weekday), y: +o.year, m: +o.month, d: +o.day, mins: (+o.hour % 24) * 60 + +o.minute };
  }
  function utc(y, m, d) { return new Date(Date.UTC(y, m - 1, d)); }
  function nthWeekday(y, m, weekday, n) { // n = -1 for last
    if (n > 0) { var first = utc(y, m, 1).getUTCDay(); return 1 + ((weekday - first + 7) % 7) + (n - 1) * 7; }
    var last = new Date(Date.UTC(y, m, 0)); return last.getUTCDate() - ((last.getUTCDay() - weekday + 7) % 7);
  }
  function holiday(y, m, d) {
    var list = LL.holidays || [], name = null;
    if (m === 1 && d === 1) name = "New Year's Day";
    else if (m === 12 && d === 25) name = 'Christmas';
    else if (m === 5 && d === nthWeekday(y, 5, 1, -1)) name = 'Memorial Day';
    else if (m === 9 && d === nthWeekday(y, 9, 1, 1)) name = 'Labor Day';
    else if (m === 11 && d === nthWeekday(y, 11, 4, 4)) name = 'Thanksgiving';
    return name && list.indexOf(name) > -1 ? name : null;
  }
  function t12(hhmm) { var p = hhmm.split(':'), h = +p[0]; return ((h + 11) % 12 + 1) + ':' + p[1] + (h < 12 ? ' AM' : ' PM'); }
  function toMins(hhmm) { var p = hhmm.split(':'); return +p[0] * 60 + +p[1]; }
  function statusFor(s) {
    var n = nowParts(); if (!n) return null;
    var hours = (s && s.hours) || LL.hours || {};
    var today = hours[n.dow], hol = holiday(n.y, n.m, n.d);
    if (today && !hol) {
      var open = toMins(today[0]), close = toMins(today[1]);
      if (n.mins >= open && n.mins < close) {
        return close - n.mins <= 45
          ? { state: 'closing', text: 'Closing soon · open until ' + t12(today[1]) }
          : { state: 'open', text: 'Open now · until ' + t12(today[1]) };
      }
      if (n.mins < open) return { state: 'closed', text: 'Closed · opens ' + t12(today[0]) + ' today' };
    }
    for (var i = 1; i <= 8; i++) {
      var dt = utc(n.y, n.m, n.d + i), h = hours[dt.getUTCDay()];
      if (h && !holiday(dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate())) {
        return { state: 'closed', text: (hol ? 'Closed for ' + hol : 'Closed') + ' · opens ' + (i === 1 ? 'tomorrow' : DAYS[dt.getUTCDay()]) + ' ' + t12(h[0]) };
      }
    }
    return { state: 'closed', text: 'Closed' };
  }
  function paintStatus() {
    $$('.status[data-status]').forEach(function (el) {
      var st = statusFor(bySlug[el.getAttribute('data-status')]); if (!st) return;
      el.classList.remove('is-open', 'is-closing', 'is-closed'); el.classList.add('is-' + st.state);
      var t = $('.status__text', el); if (t) t.textContent = st.text;
    });
    var n = nowParts();
    if (n) $$('.hours tr[data-dow]').forEach(function (tr) { tr.classList.toggle('is-today', +tr.getAttribute('data-dow') === n.dow); });
  }

  /* ------------------------------------------------------------ "My LawLers" (remembered on this device only) */
  function mine() { var slug = store.get('ll.store'); return slug && bySlug[slug] ? bySlug[slug] : null; }
  function setMine(slug) { if (!bySlug[slug]) return; store.set('ll.store', slug); paintMine(); track('select_store', { store: slug }); }
  function paintMine() {
    var m = mine();
    var label = $('[data-mystore-label]'), stat = $('[data-mystore-status]');
    if (label) label.textContent = m ? 'My LawLers: ' + m.name : 'Find your LawLers';
    if (stat) { var st = m && statusFor(m); stat.textContent = st ? '· ' + st.text : ''; stat.classList.toggle('is-open', !!st && st.state === 'open'); }
    $$('.store[data-store]').forEach(function (li) { li.classList.toggle('is-mine', !!m && li.getAttribute('data-store') === m.slug); });
    $$('[data-call]').forEach(function (a) {
      if (m) { a.href = 'tel:+1' + m.phone; a.setAttribute('aria-label', 'Call LawLers ' + m.name); }
    });
    $$('[data-mine-name]').forEach(function (el) { el.textContent = m ? m.name : el.getAttribute('data-mine-name'); });
    paintSheet();
  }
  // Remember the restaurant whenever someone starts an order or opens a location.
  doc.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a');
    if (!a) return;
    var pick = a.getAttribute('data-pick');
    if (!pick && /order\.incentivio\.com\/c\/lawlersbarbecue\/locations\//.test(a.href)) {
      stores.some(function (s) { if (a.href === s.order || a.href === s.cateringOrder) { pick = s.slug; return true; } return false; });
    }
    if (pick) { setMine(pick); track('order_click', { store: pick, link_url: a.href }); }
    else if (/^tel:/.test(a.getAttribute('href') || '')) track('call_click', { link_url: a.getAttribute('href') });
    else if (/google\.com\/maps\/dir/.test(a.href)) track('directions_click', { link_url: a.href });
  });

  /* ------------------------------------------------------------ distance + search */
  var pos = store.get('ll.pos', true);
  function miles(a, b) {
    var R = 3958.8, rad = Math.PI / 180, dLat = (b.lat - a.lat) * rad, dLng = (b.lng - a.lng) * rad;
    var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.asin(Math.sqrt(h));
  }
  function ranked() {
    var m = mine();
    var list = stores.map(function (s, i) { return { s: s, i: i, d: pos ? miles(pos, s) : null }; });
    list.sort(function (a, b) {
      if (pos) return a.d - b.d;
      if (m) { if (a.s === m) return -1; if (b.s === m) return 1; }
      return a.i - b.i;
    });
    return list;
  }
  // Typed-in places are measured from the middle of that town or ZIP code, so those distances are rounded.
  function fmtDist(d) {
    if (pos && !pos.me) return d < 1 ? 'under 1 mi' : 'about ' + Math.round(d) + ' mi';
    return (d < 10 ? d.toFixed(1) : Math.round(d)) + ' mi';
  }
  function norm(s) { return String(s).toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\b(al|tn|alabama|tennessee)\b/g, ' ').replace(/\s+/g, ' ').trim(); }
  function resolve(q) {
    var raw = q.trim(); if (!raw) return null;
    var zip = raw.match(/\b(\d{5})\b/);
    if (zip) {
      var z = zip[1], hit = null;
      stores.some(function (s) { if (s.zip === z) { hit = { lat: s.lat, lng: s.lng, label: z }; return true; } return false; });
      if (!hit && LL.zips && LL.zips[z]) hit = { lat: LL.zips[z][0], lng: LL.zips[z][1], label: z, approx: true };
      return hit || { error: 'We don’t have ZIP ' + z + ' on file yet. Try a city name, or tap “Use my location”.' };
    }
    var n = norm(raw); if (!n) return null;
    var found = null;
    function scan(test) {
      (LL.towns || []).some(function (t) { if (test(norm(t[0]))) { found = { lat: t[1], lng: t[2], label: t[0] }; return true; } return false; });
      if (!found) stores.some(function (s) { if (test(norm(s.name)) || test(norm(s.city)) || test(norm(s.street))) { found = { lat: s.lat, lng: s.lng, label: s.name }; return true; } return false; });
    }
    scan(function (t) { return t === n; });
    if (!found) scan(function (t) { return t.indexOf(n) === 0; });
    if (!found && n.length > 2) scan(function (t) { return t.indexOf(n) > -1 || n.indexOf(t) > -1; });
    return found || { error: 'We couldn’t find “' + raw + '”. Try a nearby city or a 5-digit ZIP code.' };
  }
  function setPos(p, quiet) {
    pos = p ? { lat: p.lat, lng: p.lng, label: p.label, approx: !!p.approx, me: !!p.me } : null;
    store.set('ll.pos', pos, true);
    paintPos(quiet);
  }
  function nearCard(r, mode) {
    var s = r.s, st = statusFor(s), cater = mode === 'catering';
    return '<div class="near"><p class="near__name"><small>' + (r.d != null ? 'Closest to you · ' + fmtDist(r.d) : 'Your LawLers') + '</small>' + esc(s.name) + '</p>' +
      '<p class="near__meta">' + esc(s.street) + ', ' + esc(s.city) + ', ' + s.state + '<br><span class="status is-' + (st ? st.state : 'closed') + '"><span class="status__dot"></span><span class="status__text">' + (st ? st.text : '') + '</span></span></p>' +
      '<div class="cta-row"><a class="btn btn--primary btn--sm" href="' + esc(cater && s.cateringOrder ? s.cateringOrder : s.order) + '" data-pick="' + s.slug + '">' + ico('bag') + '<span>' + (cater ? 'Order catering' : 'Order from here') + '</span></a>' +
      '<a class="btn btn--ghost btn--sm" href="' + esc(link(s.url)) + '"><span>Details</span></a>' +
      '<a class="btn btn--ghost btn--sm" href="' + esc(s.directions) + '" target="_blank" rel="noopener">' + ico('car') + '<span>Directions</span></a></div></div>';
  }
  function paintPos(quiet) {
    var list = ranked();
    $$('[data-finder]').forEach(function (f) {
      var ol = $('[data-finder-list]', f), msg = $('[data-finder-msg]', f), res = $('[data-finder-result]', f);
      if (ol) {
        list.forEach(function (r, i) {
          var li = $('.store[data-store="' + r.s.slug + '"]', ol); if (!li) return;
          var dist = $('[data-dist]', li);
          if (dist) { dist.hidden = r.d == null; dist.textContent = r.d == null ? '' : fmtDist(r.d); }
          li.classList.toggle('is-nearest', !!pos && i === 0);
          if (pos) ol.appendChild(li);
        });
        if (!pos) stores.forEach(function (s) { var li = $('.store[data-store="' + s.slug + '"]', ol); if (li) { ol.appendChild(li); li.classList.remove('is-nearest'); } });
      }
      if (res) {
        var m = mine();
        if (pos) { res.hidden = false; res.innerHTML = nearCard(list[0], f.getAttribute('data-mode')); }
        else if (m) { res.hidden = false; res.innerHTML = nearCard({ s: m, d: null }, f.getAttribute('data-mode')); }
        else { res.hidden = true; res.innerHTML = ''; }
      }
      if (msg && !quiet) {
        msg.classList.remove('is-error');
        msg.textContent = pos ? 'Closest LawLers to ' + (pos.me ? 'you' : pos.label) + ': ' + list[0].s.name + ' (' + fmtDist(list[0].d) + ').' : '';
      }
    });
    paintMap(list);
    paintSheet();
  }
  function showAll(ol, on) {
    ol.classList.toggle('is-all', on);
    var b = $('[data-finder-more]', ol.parentNode); if (!b) return;
    b.setAttribute('aria-expanded', on ? 'true' : 'false');
    b.textContent = on ? 'Show fewer locations' : 'Show all ' + stores.length + ' locations';
  }
  function wireFinders() {
    $$('[data-finder-more]').forEach(function (b) {
      b.addEventListener('click', function () {
        var ol = $('[data-finder-list]', b.closest('[data-finder]')); if (!ol) return;
        var on = !ol.classList.contains('is-all'); showAll(ol, on);
        if (!on) ol.closest('[data-finder]').scrollIntoView({ block: 'start' });
      });
    });
    var names = (LL.towns || []).map(function (t) { return t[0]; });
    $$('[data-finder-towns]').forEach(function (dl) { dl.innerHTML = names.map(function (n) { return '<option value="' + esc(n) + '">'; }).join(''); });
    $$('[data-finder]').forEach(function (f) {
      var form = $('[data-finder-form]', f), input = $('[data-finder-q]', f), msg = $('[data-finder-msg]', f), geo = $('[data-finder-geo]', f);
      function fail(text) { if (msg) { msg.textContent = text; msg.classList.add('is-error'); } }
      function go() {
        var q = input.value;
        if (!q.trim()) { setPos(null); return; }
        var r = resolve(q);
        if (!r) return;
        if (r.error) { fail(r.error); return; }
        setPos(r); track('find_location', { method: 'search' });
      }
      if (form) form.addEventListener('submit', function (e) { e.preventDefault(); go(); });
      if (input) input.addEventListener('change', go);
      if (geo) {
        if (!navigator.geolocation) { geo.hidden = true; return; }
        geo.addEventListener('click', function () {
          if (msg) { msg.classList.remove('is-error'); msg.textContent = 'Finding you…'; }
          geo.disabled = true;
          navigator.geolocation.getCurrentPosition(function (p) {
            geo.disabled = false;
            if (input) input.value = '';
            // Rounded to about half a mile and kept only for this browser tab. Never sent anywhere.
            setPos({ lat: Math.round(p.coords.latitude * 100) / 100, lng: Math.round(p.coords.longitude * 100) / 100, label: 'you', me: true });
            track('find_location', { method: 'geolocation' });
          }, function () {
            geo.disabled = false;
            fail('We couldn’t get your location. Type a city or ZIP code instead.');
          }, { timeout: 10000, maximumAge: 600000 });
        });
      }
    });
  }

  /* ------------------------------------------------------------ locations map */
  function paintMap(list) {
    $$('svg[data-map]').forEach(function (svg) {
      var near = pos && list && list[0] ? list[0].s.slug : null;
      $$('.pin', svg).forEach(function (p) { p.classList.toggle('is-nearest', p.getAttribute('data-pin') === near); });
      var me = $('.llmap__me', svg); if (!me) return;
      if (!pos) { me.setAttribute('hidden', ''); return; }
      var x = (pos.lng - +svg.getAttribute('data-lng0')) * +svg.getAttribute('data-kx');
      var y = (+svg.getAttribute('data-lat0') - pos.lat) * +svg.getAttribute('data-ky');
      var vb = svg.viewBox.baseVal;
      if (x < 6 || y < 6 || x > vb.width - 6 || y > +svg.getAttribute('data-maph') - 6) { me.setAttribute('hidden', ''); return; }
      me.removeAttribute('hidden'); me.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')');
    });
  }
  function wireMap() {
    $$('svg[data-map] .pin').forEach(function (pin) {
      var slug = pin.getAttribute('data-pin');
      function card() { return $('[data-finder-list] .store[data-store="' + slug + '"]'); }
      function hot(on) { $$('.pin[data-pin="' + slug + '"]').forEach(function (p) { p.classList.toggle('is-hot', on); }); var c = card(); if (c) c.classList.toggle('is-hot', on); }
      pin.addEventListener('mouseenter', function () { hot(true); });
      pin.addEventListener('mouseleave', function () { hot(false); });
      pin.addEventListener('click', function (e) {
        var c = card(); if (!c) return;
        e.preventDefault(); if (c.parentNode.hasAttribute('data-limit')) showAll(c.parentNode, true);
        c.scrollIntoView({ behavior: 'smooth', block: 'center' });
        c.classList.add('is-hot'); setTimeout(function () { c.classList.remove('is-hot'); }, 1800);
      });
    });
    $$('[data-finder-list] .store').forEach(function (li) {
      var slug = li.getAttribute('data-store');
      li.addEventListener('mouseenter', function () { $$('.pin[data-pin="' + slug + '"]').forEach(function (p) { p.classList.add('is-hot'); }); });
      li.addEventListener('mouseleave', function () { $$('.pin[data-pin="' + slug + '"]').forEach(function (p) { p.classList.remove('is-hot'); }); });
    });
  }

  /* ------------------------------------------------------------ order sheet */
  var sheet = $('[data-order-sheet]');
  function paintSheet() {
    if (!sheet) return;
    var ol = $('[data-sheet-list]', sheet), mineBox = $('[data-sheet-mine]', sheet), m = mine();
    if (mineBox) {
      if (m) {
        var st = statusFor(m);
        mineBox.hidden = false;
        mineBox.innerHTML = '<p><small>Your LawLers</small><strong>' + esc(m.name) + '</strong><small>' + esc(m.street) + (st ? ' · ' + st.text : '') + '</small></p>' +
          '<a class="btn btn--mustard" href="' + esc(m.order) + '" data-pick="' + m.slug + '">' + ico('bag') + '<span>Order from ' + esc(m.name) + '</span></a>';
      } else { mineBox.hidden = true; mineBox.innerHTML = ''; }
    }
    if (ol) {
      ol.innerHTML = ranked().map(function (r, i) {
        var s = r.s, st = statusFor(s);
        return '<li class="srow' + (pos && i === 0 ? ' is-nearest' : '') + '"><div><p class="srow__name">' + esc(s.name) + '</p><p class="srow__meta">' +
          (r.d != null ? '<span class="srow__dist">' + fmtDist(r.d) + '</span>' : '') + '<span>' + esc(s.area) + '</span>' +
          (st ? '<span class="status is-' + st.state + '"><span class="status__dot"></span><span class="status__text">' + st.text + '</span></span>' : '') +
          '</p></div><a class="btn btn--primary btn--sm" href="' + esc(s.order) + '" data-pick="' + s.slug + '" aria-label="Order online from LawLers ' + esc(s.name) + '">' + ico('bag') + '<span>Order</span></a></li>';
      }).join('');
    }
  }
  function wireSheet() {
    if (!sheet || typeof sheet.showModal !== 'function') return;
    doc.addEventListener('click', function (e) {
      var t = e.target.closest && e.target.closest('[data-order], [data-order-open]');
      if (!t || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault(); closeDrawer(); paintSheet();
      if (!sheet.open) sheet.showModal();
      track('order_sheet_open');
    });
    sheet.addEventListener('click', function (e) {
      if (e.target === sheet || (e.target.closest && e.target.closest('[data-sheet-close]'))) sheet.close();
    });
  }

  /* ------------------------------------------------------------ header, nav, drawer */
  var drawer = $('[data-drawer]'), burger = $('[data-burger]');
  function closeDrawer() {
    if (!drawer || drawer.hidden) return;
    drawer.hidden = true; doc.body.style.overflow = '';
    if (burger) { burger.setAttribute('aria-expanded', 'false'); burger.focus(); }
  }
  function wireChrome() {
    var header = $('[data-header]');
    if (header) {
      var onScroll = function () { header.classList.toggle('is-stuck', window.scrollY > 48); };
      window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
    }
    var more = $('[data-more]');
    if (more) {
      more.addEventListener('click', function () { more.setAttribute('aria-expanded', more.getAttribute('aria-expanded') === 'true' ? 'false' : 'true'); });
      doc.addEventListener('click', function (e) { if (!e.target.closest('.nav__more')) more.setAttribute('aria-expanded', 'false'); });
    }
    if (burger && drawer) {
      burger.addEventListener('click', function () {
        drawer.hidden = false; doc.body.style.overflow = 'hidden'; burger.setAttribute('aria-expanded', 'true');
        var c = $('[data-drawer-close]', drawer); if (c) c.focus();
      });
      drawer.addEventListener('click', function (e) {
        if (e.target === drawer || e.target.closest('[data-drawer-close]') || e.target.closest('a')) closeDrawer();
      });
    }
    doc.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      closeDrawer(); if (more) more.setAttribute('aria-expanded', 'false');
    });
    $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
  }

  /* ------------------------------------------------------------ today's deal */
  function paintDeals() {
    var n = nowParts(), deals = LL.deals || {}; if (!n) return;
    var line = $('[data-deal-line]');
    var today = deals[n.dow], next = null, when = '';
    if (!today) for (var i = 1; i < 7 && !next; i++) { var d = (n.dow + i) % 7; if (deals[d]) { next = deals[d]; when = i === 1 ? 'Tomorrow' : ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][d]; } }
    var deal = today || next;
    if (line && deal) {
      line.hidden = false;
      line.innerHTML = '<a href="' + esc(link(deal.href)) + '">' + (today ? 'Today: ' : when + ': ') + esc(deal.title) + ' · ' + esc(deal.line) + ' →</a>';
    }
    $$('[data-deal]').forEach(function (el) {
      var isToday = +el.getAttribute('data-deal') === n.dow;
      el.classList.toggle('is-today', isToday);
      var w = $('.ticket__when', el); if (w && isToday) w.textContent = 'Today’s deal';
    });
  }

  /* ------------------------------------------------------------ motion: reveals, counters, hero video */
  function wireMotion() {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var items = $$('.reveal'), counters = $$('[data-count]');
    function count(el) {
      var end = +el.getAttribute('data-count'), pre = el.getAttribute('data-prefix') || '', suf = el.getAttribute('data-suffix') || '';
      if (reduce) { el.textContent = pre + end.toLocaleString('en-US') + suf; return; }
      var t0 = null;
      function step(t) {
        if (!t0) t0 = t;
        var p = Math.min(1, (t - t0) / 1400), e = 1 - Math.pow(1 - p, 3);
        el.textContent = pre + Math.round(end * e).toLocaleString('en-US') + suf;
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
    if (!('IntersectionObserver' in window)) { items.forEach(function (el) { el.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        if (en.target.hasAttribute('data-count')) count(en.target); else en.target.classList.add('in');
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.concat(counters).forEach(function (el) { io.observe(el); });

    var video = $('video[data-src]');
    if (video) {
      var save = navigator.connection && navigator.connection.saveData;
      if (!reduce && !save) {
        var start = function () { video.src = video.getAttribute('data-src'); var p = video.play(); if (p && p.catch) p.catch(function () {}); };
        if (doc.readyState === 'complete') start(); else window.addEventListener('load', start);
      }
    }
  }

  /* ------------------------------------------------------------ photo lightbox */
  function wireLightbox() {
    $$('[data-lightbox]').forEach(function (wrap) {
      var buttons = $$('button[data-full]', wrap); if (!buttons.length) return;
      var dlg = doc.createElement('dialog'); dlg.className = 'lightbox'; dlg.setAttribute('aria-label', 'Photo viewer');
      dlg.innerHTML = '<button type="button" class="lightbox__prev" aria-label="Previous photo">' + ico('arrow') + '</button><img alt=""><button type="button" class="lightbox__next" aria-label="Next photo">' + ico('arrow') + '</button><button type="button" class="lightbox__close" aria-label="Close">' + ico('close') + '</button>';
      doc.body.appendChild(dlg);
      if (typeof dlg.showModal !== 'function') return;
      var img = $('img', dlg), i = 0;
      function show(n) { i = (n + buttons.length) % buttons.length; img.src = buttons[i].getAttribute('data-full'); img.alt = buttons[i].getAttribute('data-alt') || ''; }
      buttons.forEach(function (b, n) { b.addEventListener('click', function () { show(n); dlg.showModal(); }); });
      $('.lightbox__prev', dlg).addEventListener('click', function () { show(i - 1); });
      $('.lightbox__next', dlg).addEventListener('click', function () { show(i + 1); });
      $('.lightbox__close', dlg).addEventListener('click', function () { dlg.close(); });
      dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
      dlg.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') show(i - 1); if (e.key === 'ArrowRight') show(i + 1); });
    });
  }

  /* ------------------------------------------------------------ small page widgets */
  function wireWidgets() {
    $$('[data-quotes-more]').forEach(function (b) {
      b.addEventListener('click', function () { var q = $('.quotes.is-clamped'); if (q) q.classList.remove('is-clamped'); b.hidden = true; });
    });
    // Google reviews widget (Trustindex), loaded only when its section is about to scroll into view.
    $$('[data-ti]').forEach(function (slot) {
      function load() { var s = doc.createElement('script'); s.defer = true; s.async = true; s.src = 'https://cdn.trustindex.io/loader.js?' + slot.getAttribute('data-ti'); slot.appendChild(s); }
      if (!('IntersectionObserver' in window)) { load(); return; }
      var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { io.disconnect(); load(); } }, { rootMargin: '600px' });
      io.observe(slot);
    });
    // Rewards: "what can my points get me?"
    $$('[data-points]').forEach(function (box) {
      var range = $('input[type="range"]', box), out = $('[data-points-out]', box), tiers = $$('.tier[data-pts]', box);
      if (!range) return;
      function paint() {
        var v = +range.value, best = 0;
        tiers.forEach(function (t) { var p = +t.getAttribute('data-pts'); t.classList.toggle('is-on', p <= v && p === nearest(v)); t.classList.toggle('is-off', p > v); if (p <= v) best = Math.max(best, p); });
        function nearest(val) { var b = 0; tiers.forEach(function (t) { var p = +t.getAttribute('data-pts'); if (p <= val) b = Math.max(b, p); }); return b; }
        if (out) out.textContent = v + ' points';
      }
      range.addEventListener('input', paint); paint();
    });
  }

  /* ------------------------------------------------------------ go */
  wireChrome(); wireFinders(); wireSheet(); wireMap(); wireMotion(); wireLightbox(); wireWidgets();
  paintStatus(); paintMine(); paintPos(true); paintDeals();
  setInterval(function () { paintStatus(); paintMine(); }, 60000);
  window.LLSite = { mine: mine, setMine: setMine, statusFor: statusFor, link: link, track: track, stores: stores };
})();
