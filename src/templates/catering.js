// /catering/ — packages, a live estimate, the à la carte list and the FAQ. Data: src/data/catering.js.
const L = require('./lib');
const c = require('../data/catering');
const { site, locations, esc, icon, img, btn } = L;

const money = (n) => `$${n.toFixed(2)}`;
const plist = (items) => `<div class="plist">${items.map((i) => `<div class="plist__item">
  <h3>${esc(i.name)}</h3>
  ${i.lines ? `<p>${i.lines.map(esc).join('<br>')}</p>` : ''}
  <ul class="prices">${i.sizes.map(([label, price]) => `<li><span>${esc(label || 'Each')}</span><i></i><b>${esc(price)}</b></li>`).join('')}</ul>
</div>`).join('')}</div>`;

function render(ctx) {
  const s = L.seo('catering');
  const trail = [{ name: 'Home', href: '/' }, { name: 'Catering', href: '/catering/' }];
  const phone = site.catering.phone.replace(/\D/g, '');
  const first = c.packages[0];

  const estimator = `<form class="est" data-est aria-label="Catering estimate">
    <div class="est__form">
      <fieldset>
        <legend>1. Pick a package</legend>
        <div class="radios">${c.packages.map((p, i) => `<div class="radio"><input type="radio" name="pkg" id="pkg-${p.id}" value="${p.id}"${i ? '' : ' checked'}><label for="pkg-${p.id}">${esc(p.name)}<small>${money(p.perPerson)} per person</small></label></div>`).join('')}</div>
      </fieldset>
      <div>
        <span class="est__label" id="est-guests">2. How many guests?</span>
        <div class="est__guests">
          <div class="stepper" role="group" aria-labelledby="est-guests"><button type="button" data-step="-${c.STEP}" aria-label="${c.STEP} fewer guests">−</button><output data-est-n>${c.MIN}</output><button type="button" data-step="${c.STEP}" aria-label="${c.STEP} more guests">+</button></div>
          <input type="range" min="${c.MIN}" max="300" step="${c.STEP}" value="${c.MIN}" aria-labelledby="est-guests" data-est-range>
        </div>
        <p style="margin:8px 0 0;font-size:.84rem;color:var(--ink-2)">${c.MIN} person minimum (increments of ${c.STEP} afterwards)</p>
      </div>
      <fieldset>
        <legend>3. Tableware</legend>
        <label class="check"><input type="checkbox" data-est-tableware><span>Add tableware: a plate and cutlery kit, $0.50 per person. (Serving utensils are included with every package.)</span></label>
      </fieldset>
      <fieldset>
        <legend>4. Pickup or delivery?</legend>
        <div class="radios">
          <div class="radio"><input type="radio" name="how" id="how-pickup" value="pickup" checked><label for="how-pickup">Pickup<small>At any LawLers in AL or TN</small></label></div>
          <div class="radio"><input type="radio" name="how" id="how-delivery" value="delivery"><label for="how-delivery">Delivery<small>Within 20 miles of a location</small></label></div>
        </div>
        <select data-est-store aria-label="Delivering from which LawLers?" hidden>
          ${locations.map((l) => `<option value="${l.slug}">Delivered from ${esc(l.navName)}</option>`).join('')}
        </select>
      </fieldset>
    </div>
    <div class="est__sum" aria-live="polite">
      <p class="kicker kicker--light" style="margin:0">Your estimate</p>
      <dl class="est__rows" data-est-rows><div><dt>${esc(first.name)} · ${c.MIN} × ${money(first.perPerson)}</dt><dd>${money(first.perPerson * c.MIN)}</dd></div><div><dt>Pickup at any LawLers</dt><dd>Free</dd></div></dl>
      <div class="est__total"><span>Estimated total</span><b data-est-total>${money(first.perPerson * c.MIN)}</b></div>
      <p class="est__pp" data-est-pp>About ${money(first.perPerson)} per person, before tax.</p>
      <p class="est__note" data-est-note hidden></p>
      <p class="est__fine" data-est-plan></p>
      <div class="cta-row">
        <a class="btn btn--mustard" href="${ctx.url('/catering-pickup-locations/')}" data-est-pickup>${icon('bag')}<span>Order for pickup</span></a>
        <a class="btn btn--mustard" href="${site.ordering.cateringDelivery}" rel="noopener" data-est-delivery hidden>${icon('truck')}<span>Order delivery</span></a>
        <a class="btn btn--ghost-light" href="tel:+1${phone}">${icon('phone')}<span>Call ${site.catering.phoneDisplay}</span></a>
      </div>
      <p class="est__fine">An estimate only, using the per-person prices and delivery fees published on this page. Sales tax and any full-service fee are not included; your final total is confirmed when you order.</p>
    </div>
  </form>`;

  const body = `${L.pageHero(ctx, {
    title: 'Catering <em>Menu</em>', kick: 'Need catering?', trail, image: 'catering-spread-2', imageAlt: 'catering bbq near me',
    lead: 'From barbecued meats to savory sweets, we’ve got you covered! Packages from $5.99 per person, for pickup, delivery or full-service events.',
    actions: `${btn(ctx, '/catering-pickup-locations/', 'For Pickup', { kind: 'primary', ico: 'bag' })}
      <a class="btn btn--mustard" href="${site.ordering.cateringDelivery}" rel="noopener">${icon('truck')}<span>For Delivery</span></a>
      <a class="btn btn--ghost-light" href="${ctx.url(site.cateringPdf)}">${icon('download')}<span>Download Catering Menu</span></a>`,
  })}
  <section class="sec sec--tight">
    <div class="wrap">
      <ul class="ways">
        <li class="way reveal">${icon('bag')}<h2>Pick Up</h2><p>You can pick up your catering order at any one of our locations in AL or TN. Schedule up to 3 months in advance with a <strong>24 hour</strong> minimum notice.</p>${btn(ctx, '/catering-pickup-locations/', 'Choose a location', { kind: 'primary', size: 'sm' })}</li>
        <li class="way reveal" style="--i:1">${icon('truck')}<h2>Delivery</h2><p>We deliver within 20 miles of any one of our locations. Order minimum for delivery is $75, with a <strong>3 hour</strong> minimum notice.</p><a class="btn btn--primary btn--sm" href="${site.ordering.cateringDelivery}" rel="noopener">Order delivery</a></li>
        <li class="way reveal" style="--i:2">${icon('users')}<h2>Full Service</h2><p>For events serving 150 guests or more, LawLers team members remain on site to maintain the self-serve buffet line. <strong>2 week</strong> minimum notice.</p><a class="btn btn--primary btn--sm" href="tel:+1${phone}">Call ${site.catering.phoneDisplay}</a></li>
      </ul>
    </div>
  </section>
  <section class="sec dark" id="estimate">
    <div class="wrap">
      ${L.sectionHead({ kick: 'Plan it in a minute', title: 'What will it <em>cost?</em>', lead: 'Pick a package and a headcount. The estimate updates as you go.' })}
      ${estimator}
    </div>
  </section>
  <section class="sec" id="menu">
    <div class="wrap">
      ${L.sectionHead({ kick: 'Per-person packages', title: 'Catering <em>packages</em>', lead: `${c.MIN} person minimum (increments of ${c.STEP} afterwards)` })}
      <ul class="pkgs">
        ${c.packages.map((p, i) => `<li class="pkg reveal" style="--i:${i}" id="${p.id}">
          <div class="pkg__img">${img(ctx, p.photo, { alt: p.photoAlt, sizes: '(min-width: 1100px) 290px, (min-width: 620px) 45vw, 92vw', max: 800 })}</div>
          <div class="pkg__body">
            <h3 class="pkg__name">${esc(p.name)}</h3>
            <p class="pkg__price">${money(p.perPerson)} <small>per person</small></p>
            <p class="pkg__min">${c.MIN} person minimum (increments of ${c.STEP} afterwards)</p>
            <p class="pkg__blurb">${esc(p.blurb)}</p>
            ${p.picks.length ? `<ul class="pkg__picks">${p.picks.map((k) => `<li>${icon('check')}${esc(k)}</li>`).join('')}</ul>` : ''}
            <a class="btn btn--ghost btn--sm" href="#estimate" data-est-pick="${p.id}">Estimate this package</a>
          </div>
        </li>`).join('')}
      </ul>
      <div class="cols cols--even" style="margin-top:clamp(36px,5vw,56px);align-items:start">
        <div>
          <h3 style="font-size:1.6rem;text-transform:uppercase">Choose your sides</h3>
          ${img(ctx, 'sides-beans-slaw-mac', { alt: 'bbq sides', sizes: '(min-width: 960px) 560px, 92vw', max: 1200 })}
          <p style="margin-top:10px;color:var(--ink-2)">BBQ Beans, Potato Salad, Cole Slaw, Green Beans, Tasty Mac</p>
        </div>
        <div>
          <h3 style="font-size:1.6rem;text-transform:uppercase">Choose your sauce and select your bread</h3>
          ${img(ctx, 'sauces-and-bun', { alt: 'lawlers bbq sauce', sizes: '(min-width: 960px) 400px, 80vw', max: 800, cls: 'sauce-img' })}
          <p style="margin-top:10px;color:var(--ink-2)">Sweet Red, Tangy White, Mild Vinegar, Hot. Dinner rolls or sandwich buns.</p>
        </div>
      </div>
    </div>
  </section>
  <section class="sec sec--card" id="a-la-carte">
    <div class="wrap">
      ${L.sectionHead({ kick: 'Build your own', title: 'A la <em>carte</em>' })}
      ${plist(c.alaCarte)}
      <div class="cols cols--even" style="margin-top:36px">
        <div><h2 class="shead__title" style="font-size:2rem;margin-bottom:14px">Desserts</h2>${plist(c.desserts)}</div>
        <div><h2 class="shead__title" style="font-size:2rem;margin-bottom:14px">Drinks</h2>${plist(c.drinks)}
          <h2 class="shead__title" style="font-size:2rem;margin:26px 0 8px">Tableware</h2><p>${esc(c.tableware.text)}</p></div>
      </div>
      <div class="cta-row" style="margin-top:30px">
        <a class="btn btn--ghost" href="${ctx.url(site.cateringPdf)}">${icon('download')}<span>Download Catering Menu</span></a>
        ${btn(ctx, '/catering-pickup-locations/', 'Order for Pickup', { kind: 'primary', ico: 'bag' })}
      </div>
    </div>
  </section>
  <section class="sec">
    <div class="wrap split">
      <div class="split__media reveal">${img(ctx, 'food-truck-trailer-2', { alt: 'barbecue food trucks near me', sizes: '(min-width: 880px) 560px, 92vw', max: 1200 })}</div>
      <div class="reveal" style="--i:1">
        <p class="kicker">Tasty on the move</p>
        <h2 class="split__title"><a href="${ctx.url('/food-truck/')}" style="text-decoration:none">BBQ Food Truck</a></h2>
        <p>Our mobile trailer is available for parties and events of any size. We bring the kitchen to you.</p>
        <div class="cta-row">${btn(ctx, '/food-truck/', 'Book the Food Truck', { kind: 'primary', ico: 'truck' })}</div>
      </div>
    </div>
  </section>
  <section class="sec sec--card" id="faq">
    <div class="wrap cols">
      <div>
        ${L.sectionHead({ kick: 'Good to know', title: 'Catering FAQ’s' })}
        ${L.faqList(c.faq)}
      </div>
      <aside class="cols__side">
        <div class="card card--dark">
          <h2 class="card__title">Want more info?</h2>
          <p><strong>Contact the Catering Manager with any questions not covered here.</strong></p>
          <ul class="infolist">
            <li>${icon('phone')}<span><strong>Call</strong><a href="tel:+1${phone}">${site.catering.phoneDisplay}</a></span></li>
            <li>${icon('mail')}<span><strong>Email</strong><a href="mailto:${site.catering.email}">${site.catering.email}</a></span></li>
          </ul>
        </div>
      </aside>
    </div>
  </section>
  ${L.ctaBand(ctx, {
    title: 'Let LawLers feed your crowd', text: 'Order catering for pickup at any location, or have it delivered.',
    primary: btn(ctx, '/catering-pickup-locations/', 'Order Pickup', { kind: 'mustard', ico: 'bag' }),
    extra: `<a class="btn btn--ghost-light" href="${site.ordering.cateringDelivery}" rel="noopener">${icon('truck')}<span>Order Delivery</span></a>`,
  })}`;

  const schema = [
    L.faqNode(`${site.origin}/catering/`, c.faq),
    {
      '@type': 'Service', '@id': `${site.origin}/catering/#service`, name: 'LawLers Barbecue Catering', serviceType: 'Barbecue catering', provider: { '@id': L.orgId },
      areaServed: ['North Alabama', 'Middle Tennessee'], url: `${site.origin}/catering/`,
      hasOfferCatalog: {
        '@type': 'OfferCatalog', name: 'Catering packages',
        itemListElement: c.packages.map((p) => ({ '@type': 'Offer', name: p.name, description: p.blurb, price: p.perPerson.toFixed(2), priceCurrency: 'USD', eligibleQuantity: { '@type': 'QuantitativeValue', minValue: c.MIN, unitText: 'person' } })),
      },
    },
  ];
  return { ...s, trail, navCurrent: '/catering/', ogImage: L.ogImage('catering-spread-2'), schema, scripts: ['catering.js'], body, preload: ['/assets/img/catering-spread-2-800.webp'] };
}

module.exports = () => [{ path: '/catering/', priority: 0.9, render }];
