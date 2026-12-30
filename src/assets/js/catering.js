/* Catering page: live estimate. Prices and rules come from src/data/catering.js via data.js. */
(function () {
  'use strict';
  var LL = window.LL || {}, C = LL.catering, doc = document;
  var form = doc.querySelector('[data-est]');
  if (!form || !C) return;
  function $(s) { return form.querySelector(s); }
  function $$(s) { return Array.prototype.slice.call(form.querySelectorAll(s)); }
  var money = function (n) { return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
  var site = window.LLSite || {};
  var range = $('[data-est-range]'), nOut = $('[data-est-n]'), tableware = $('[data-est-tableware]'), storeSel = $('[data-est-store]');
  var rows = $('[data-est-rows]'), total = $('[data-est-total]'), pp = $('[data-est-pp]'), note = $('[data-est-note]'), plan = $('[data-est-plan]');
  var pickupBtn = $('[data-est-pickup]'), deliveryBtn = $('[data-est-delivery]');
  var guests = C.min;

  function val(name) { var el = form.querySelector('input[name="' + name + '"]:checked'); return el ? el.value : null; }
  function paint() {
    guests = Math.max(C.min, Math.round(guests / C.step) * C.step);
    if (range) range.value = Math.min(guests, +range.max);
    if (nOut) nOut.textContent = guests;
    var pkg = C.packages.filter(function (p) { return p.id === val('pkg'); })[0] || C.packages[0];
    var delivery = val('how') === 'delivery';
    var food = pkg.perPerson * guests, tw = tableware && tableware.checked ? C.tableware * guests : 0, sub = food + tw, fee = 0, feeLabel = '';
    if (storeSel) storeSel.hidden = !delivery;
    if (delivery) {
      var d = C.delivery, flat = storeSel && d.flat45.indexOf(storeSel.value) > -1;
      fee = flat ? 45 : sub < d.flatUnder ? d.flatFee : sub * d.pctOver;
      feeLabel = flat ? 'flat fee at this location' : sub < d.flatUnder ? 'orders under $' + d.flatUnder : Math.round(d.pctOver * 100) + '% of the order';
    }
    var html = '<div><dt>' + pkg.name + ' · ' + guests + ' × ' + money(pkg.perPerson) + '</dt><dd>' + money(food) + '</dd></div>';
    if (tw) html += '<div><dt>Tableware · ' + guests + ' × ' + money(C.tableware) + '</dt><dd>' + money(tw) + '</dd></div>';
    html += delivery ? '<div><dt>Delivery fee (' + feeLabel + ')</dt><dd>' + money(fee) + '</dd></div>' : '<div><dt>Pickup at any LawLers</dt><dd>Free</dd></div>';
    if (rows) rows.innerHTML = html;
    if (total) total.textContent = money(sub + fee);
    if (pp) pp.textContent = 'About ' + money((sub + fee) / guests) + ' per person, before tax.';
    if (plan) {
      var lbs = guests * 4 / 16, gal = guests * 8 / 128;
      plan.textContent = 'Ordering à la carte instead? For ' + guests + ' guests that’s about ' + (Math.round(lbs * 10) / 10) + ' lb of barbecue meat and ' + (Math.round(gal * 10) / 10) + ' gallons of sides.';
    }
    if (note) {
      note.hidden = guests < 150;
      note.textContent = guests >= 150 ? 'For ' + guests + ' guests, ask about full-service catering: LawLers team members stay on site to run the buffet line. Call the Catering Manager to plan it.' : '';
    }
    if (pickupBtn) {
      pickupBtn.hidden = delivery;
      var m = site.mine && site.mine();
      if (m && m.cateringOrder) { pickupBtn.href = m.cateringOrder; pickupBtn.setAttribute('data-pick', m.slug); pickupBtn.querySelector('span').textContent = 'Order pickup at ' + m.name; }
    }
    if (deliveryBtn) deliveryBtn.hidden = !delivery;
  }
  $$('[data-step]').forEach(function (b) { b.addEventListener('click', function () { guests += +b.getAttribute('data-step'); paint(); }); });
  if (range) range.addEventListener('input', function () { guests = +range.value; paint(); });
  form.addEventListener('change', paint);
  form.addEventListener('submit', function (e) { e.preventDefault(); });
  // "Estimate this package" buttons on the package cards
  Array.prototype.forEach.call(doc.querySelectorAll('[data-est-pick]'), function (b) {
    b.addEventListener('click', function () {
      var r = form.querySelector('input[name="pkg"][value="' + b.getAttribute('data-est-pick') + '"]');
      if (r) { r.checked = true; paint(); }
    });
  });
  var m = site.mine && site.mine();
  if (m && storeSel) storeSel.value = m.slug;
  paint();
})();
