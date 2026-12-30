// Everything about where to eat: the 15 restaurant pages, the two city pages, the locations hub,
// online ordering, catering pickup and hours.
const fs = require('fs');
const path = require('path');
const L = require('./lib');
const { site, locations, hubs, byslug, esc, attr, icon, img, btn, tel, sectionHead } = L;

const HOME = { name: 'Home', href: '/' };
const LOCS = { name: 'Locations', href: '/location/' };

const miles = (a, b) => {
  const R = 3958.8, rad = Math.PI / 180, dLat = (b.lat - a.lat) * rad, dLng = (b.lng - a.lng) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
};
const strip = (s) => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();

// Questions and answers already written on a location page become FAQ rich-result markup too.
function fragmentFaqs(name) {
  const html = fs.readFileSync(path.join(__dirname, '../content', name + '.html'), 'utf8');
  return [...html.matchAll(/<h3 data-acc="1">(.*?)<\/h3>([\s\S]*?)<\/li><\/ul>/g)].map((m) => ({ q: strip(m[1]), a: [strip(m[2])] })).filter((f) => f.q && f.a[0]);
}

function wantTo(ctx, l) {
  const t = (href, ico, label, text, extra = '') => `<li><a class="tile" href="${attr(href)}"${extra}>${icon(ico)}<b>${label}</b><span>${text}</span></a></li>`;
  return `<ul class="tiles" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))">
    ${t(l.order, 'bag', 'Order Online', 'Pickup or delivery', ` rel="noopener" data-pick="${l.slug}"`)}
    ${l.cateringOrder ? t(l.cateringOrder, 'users', 'Order Catering', 'Pickup at this location', ` rel="noopener" data-pick="${l.slug}"`) : t(ctx.url('/catering/'), 'users', 'Catering', 'Packages and pricing')}
    ${t(ctx.url('/menu/'), 'fork', 'See the Menu', 'Plates, ribs and taters')}
    ${t(l.directions, 'car', 'Get Directions', esc(l.street), ' rel="noopener" target="_blank"')}
    ${t(tel(l.phone), 'phone', 'Call Us', l.phoneDisplay)}
  </ul>`;
}

function locationPage(l) {
  return {
    path: l.url, priority: 0.8,
    render(ctx) {
      const live = L.seo(l.slug);
      const trail = [HOME, LOCS, ...(l.hub ? [{ name: `${hubs[l.hub].name}, AL`, href: `/${l.hub}/` }] : []), { name: l.navName, href: l.url }];
      const near = locations.filter((o) => o !== l).map((o) => ({ o, d: miles(l, o) })).sort((a, b) => a.d - b.d).slice(0, 3);
      const faqs = fragmentFaqs('locations/' + l.slug);
      const body = `${L.pageHero(ctx, {
        title: esc(l.h1), kick: 'LawLers Barbecue', trail, image: l.photo, imageAlt: l.photoAlt,
        lead: `${esc(l.street)}, ${esc(l.city)}, ${l.state} ${l.zip}${l.landmark ? `<br><span style="font-size:.92em;opacity:.9">${esc(l.landmark)}</span>` : ''}`,
        actions: `<a class="btn btn--primary" href="${attr(l.order)}" rel="noopener" data-pick="${l.slug}">${icon('bag')}<span>Order Online</span></a>
          <a class="btn btn--mustard" href="${attr(l.directions)}" rel="noopener" target="_blank">${icon('car')}<span>Directions</span></a>
          <a class="btn btn--ghost-light" href="${tel(l.phone)}">${icon('phone')}<span>${l.phoneDisplay}</span></a>
          ${L.statusPill(l.slug)}`,
      })}
      <section class="sec sec--tight" aria-labelledby="want-h">
        <div class="wrap">
          <h2 id="want-h" class="shead__title" style="font-size:clamp(1.8rem,4vw,2.6rem);margin-bottom:18px">I want to…</h2>
          ${wantTo(ctx, l)}
        </div>
      </section>
      <section class="sec sec--tight" style="padding-top:0">
        <div class="wrap cols cols--static cols--visit">
          <div class="prose">${ctx.content('locations/' + l.slug)}</div>
          <aside class="cols__side" aria-label="Visit LawLers ${attr(l.name)}">
            <div class="card card--dark">
              <h2 class="card__title">Visit us</h2>
              <ul class="infolist">
                <li>${icon('pin')}<span><strong>Address</strong><a href="${attr(l.directions)}" rel="noopener" target="_blank">${esc(l.street)}<br>${esc(l.city)}, ${l.state} ${l.zip}</a>${l.landmark ? `<br><small style="opacity:.8">${esc(l.landmark)}</small>` : ''}</span></li>
                <li>${icon('phone')}<span><strong>Phone</strong><a href="${tel(l.phone)}">${l.phoneDisplay}</a>${(l.altPhones || []).map((p) => `<br><small style="opacity:.8">${esc(p.label)}: ${esc(p.number)}</small>`).join('')}</span></li>
                <li>${icon('clock')}<span><strong>Hours</strong>${L.statusPill(l.slug)}</span></li>
              </ul>
              ${L.hoursTable(l)}
              <p style="font-size:.8rem;opacity:.75;margin:10px 0 0">Closed ${site.holidays.slice(0, -1).join(', ')} and ${site.holidays.slice(-1)}.</p>
            </div>
            ${L.embed(l.embed, `Map showing LawLers Barbecue ${l.name}`)}
            <div class="card">
              <h2 class="card__title">Other LawLers nearby</h2>
              <ul class="linkgrid" style="grid-template-columns:1fr">${near.map(({ o, d }) => `<li><a href="${ctx.url(o.url)}"><span>${esc(o.navName)}<br><small style="font-weight:500;color:var(--ink-2)">${d < 10 ? d.toFixed(1) : Math.round(d)} miles away</small></span>${icon('arrow')}</a></li>`).join('')}</ul>
              <p style="margin:14px 0 0"><a class="link-arrow" href="${ctx.url('/location/')}">All ${locations.length} locations ${icon('arrow')}</a></p>
            </div>
          </aside>
        </div>
      </section>
      ${L.ctaBand(ctx, {
        title: `Order from ${esc(l.name)}`, text: `Pickup or delivery from LawLers Barbecue, ${esc(l.street)}, ${esc(l.city)}.`,
        extra: `<a class="btn btn--ghost-light" href="${ctx.url('/catering/')}">${icon('users')}<span>Catering</span></a>`,
      })}`;
      return {
        title: l.seo.title, desc: l.seo.desc, published: live.published, modified: live.modified, trail, navCurrent: '/location/',
        ogImage: L.ogImage(l.photo), ogType: 'article', schema: [L.restaurantNode(l), ...(faqs.length ? [L.faqNode(site.origin + l.url, faqs)] : [])],
        preload: [`/assets/img/${l.photo}-${L.images[l.photo].widths[Math.min(1, L.images[l.photo].widths.length - 1)]}.webp`], body,
      };
    },
  };
}

// ------------------------------------------------------------------ city pages (/huntsville-al/, /madison-al/)
function hubPage(slug) {
  const hub = hubs[slug];
  const stores = hub.stores.map((s) => byslug[s]);
  return {
    path: `/${slug}/`, priority: 0.8,
    render(ctx) {
      const s = L.seo(slug);
      const trail = [HOME, LOCS, { name: `${hub.name}, AL`, href: `/${slug}/` }];
      // The stored copy opens with the old page's heading, location buttons and hours; those are rebuilt below.
      let copy = ctx.content('pages/' + slug);
      copy = copy.replace(/^[\s\S]*?(?=<h2>(?:Huntsville, AL LawLers Location|Two Convenient Madison Locations))/, '');
      const h1 = slug === 'huntsville-al' ? 'Best BBQ in Huntsville AL' : 'Best BBQ in Madison, AL';
      const body = `${L.pageHero(ctx, {
        title: esc(h1), kick: 'LawLers Barbecue', trail, image: slug === 'huntsville-al' ? 'lawlers-sign' : 'store-county-line',
        imageAlt: slug === 'huntsville-al' ? 'Huntsville AL Lawlers' : 'madison county line bbq drive thru',
        lead: `${stores.length === 3 ? 'Three' : 'Two'} LawLers restaurants in ${hub.name}. ${site.hoursLabel}. ${site.closedLabel}.`,
        actions: `${L.orderBtn(ctx, 'Order Online')}${btn(ctx, '/menu/', 'Menu', { kind: 'ghost-light', ico: 'fork' })}`,
      })}
      <section class="sec sec--tight">
        <div class="wrap">
          ${sectionHead({ kick: hub.name, title: 'Choose a <em>Location</em>' })}
          <ol class="stores" data-finder-list>${stores.map((l, i) => L.storeCard(ctx, l, { n: locations.indexOf(l) + 1 })).join('')}</ol>
        </div>
      </section>
      <section class="sec sec--tight" style="padding-top:0">
        <div class="wrap cols cols--static">
          <div class="prose">${copy}</div>
          <aside class="cols__side">
            <div class="card card--dark">
              <h2 class="card__title">Hours</h2>
              ${L.statusPill('')}
              ${L.hoursTable()}
            </div>
            ${stores.map((l) => L.embed(l.embed, `Map showing LawLers Barbecue ${l.name}`)).join('')}
            <div class="card">
              <h2 class="card__title">Feeding a group?</h2>
              <p>Catering packages start at $5.99 per person, and the food truck comes to you.</p>
              <div class="cta-row">${btn(ctx, '/catering/', 'Catering', { kind: 'primary', size: 'sm' })}${btn(ctx, '/food-truck/', 'Food Truck', { kind: 'ghost', size: 'sm' })}</div>
            </div>
          </aside>
        </div>
      </section>
      ${L.ctaBand(ctx)}`;
      return {
        ...s, trail, navCurrent: '/location/', ogImage: L.ogImage(slug === 'huntsville-al' ? 'lawlers-sign' : 'store-county-line'),
        schema: [{ '@type': 'ItemList', name: `LawLers Barbecue in ${hub.name}, AL`, itemListElement: stores.map((l, i) => ({ '@type': 'ListItem', position: i + 1, url: site.origin + l.url, name: `LawLers Barbecue – ${l.navName}` })) }],
        body,
      };
    },
  };
}

// ------------------------------------------------------------------ /location/
function hubIndex(ctx) {
  const s = L.seo('location');
  const trail = [HOME, LOCS];
  const body = `${L.pageHero(ctx, {
    title: 'LawLers <em>Locations</em>', kick: 'Alabama & Tennessee', trail, cls: 'phero--slim',
    lead: `${locations.length} restaurants across North Alabama and Middle Tennessee. ${site.hoursLabel}. ${site.closedLabel}.`,
  })}
  <section class="sec sec--tight">
    <div class="wrap">
      <div class="mapwrap">
        <div class="mapwrap__map">${L.mapSvg(ctx)}<p class="mapnote">Tap a pin to jump to that restaurant. Use “my location” to see how far each one is.</p></div>
        <div>${L.finder(ctx, { id: 'loc-finder', mode: 'visit', title: 'Find the closest LawLers' })}</div>
      </div>
    </div>
  </section>
  <section class="sec sec--card">
    <div class="wrap">
      ${sectionHead({ kick: 'By city', title: 'Huntsville &amp; Madison <em>guides</em>', lead: 'More than one LawLers in town? These pages compare them side by side.' })}
      <ul class="linkgrid">
        <li><a href="${ctx.url('/huntsville-al/')}">Best BBQ in Huntsville, AL · 3 locations${icon('arrow')}</a></li>
        <li><a href="${ctx.url('/madison-al/')}">Best BBQ in Madison, AL · 2 locations${icon('arrow')}</a></li>
        <li><a href="${ctx.url('/hours/')}">Hours &amp; holiday closures${icon('arrow')}</a></li>
        <li><a href="${ctx.url('/food-truck/')}">Food truck: we come to you${icon('arrow')}</a></li>
      </ul>
    </div>
  </section>
  ${L.ctaBand(ctx)}`;
  return {
    ...s, trail, navCurrent: '/location/', ogImage: L.ogImage('lawlers-sign'),
    schema: [{ '@type': 'ItemList', name: 'LawLers Barbecue locations', itemListElement: locations.map((l, i) => ({ '@type': 'ListItem', position: i + 1, url: site.origin + l.url, name: `LawLers Barbecue – ${l.navName}` })) }, ...locations.map(L.restaurantNode)],
    body,
  };
}

// ------------------------------------------------------------------ /order-online/
function orderOnline(ctx) {
  const s = L.seo('order-online');
  const trail = [HOME, { name: 'Order Online', href: '/order-online/' }];
  const body = `${L.pageHero(ctx, {
    title: 'Choose A <em>Location</em>', kick: 'Online ordering', trail, cls: 'phero--slim',
    lead: 'Order for pickup or delivery at every LawLers location. Pick your restaurant and we’ll take you straight to its ordering menu.',
  })}
  <section class="sec sec--tight">
    <div class="wrap">
      ${L.finder(ctx, { id: 'order-finder', mode: 'order', title: 'Which LawLers are you ordering from?' })}
      <p style="margin-top:22px;font-size:.9rem;color:var(--ink-2)">Prefer one place for everything? <a href="${site.ordering.hub}" rel="noopener">Open the LawLers ordering site</a>, or <a href="${ctx.url('/app/')}">order in the LawLers app</a> and earn rewards.</p>
    </div>
  </section>
  <section class="sec sec--card">
    <div class="wrap">
      <ul class="ways">
        <li class="way">${icon('users')}<h2>Catering pickup</h2><p>Feeding 20 or more? Order a catering package for pickup at any LawLers.</p>${btn(ctx, '/catering-pickup-locations/', 'Catering Pickup', { kind: 'primary', size: 'sm' })}</li>
        <li class="way">${icon('gift')}<h2>Buy a Gift Card</h2><p>E-Gift cards can be sent to anyone, anywhere, anytime.</p><div class="cta-row"><a class="btn btn--primary btn--sm" href="${site.ordering.giftCards}" rel="noopener">Order Card Online</a><a class="btn btn--ghost btn--sm" href="${site.ordering.giftCardBalance}" rel="noopener">Check a Card Balance</a></div></li>
        <li class="way">${icon('box')}<h2>Too far to visit?</h2><p>We ship LawLers anywhere in the United States on Goldbelly®.</p>${btn(ctx, '/shipping/', 'Shipping', { kind: 'primary', size: 'sm' })}</li>
      </ul>
    </div>
  </section>`;
  return { ...s, trail, ogImage: L.ogImage('pork-sandwich'), body };
}

// ------------------------------------------------------------------ /catering-pickup-locations/
function cateringPickup(ctx) {
  const s = L.seo('catering-pickup-locations', { desc: 'Order LawLers Barbecue catering for pickup. Choose the LawLers restaurant closest to you in Alabama or Tennessee and place your catering order online.' });
  const trail = [HOME, { name: 'Catering', href: '/catering/' }, { name: 'Catering Pickup Locations', href: '/catering-pickup-locations/' }];
  const body = `${L.pageHero(ctx, {
    title: 'Select a Location for <em>Catering Pickup</em>', kick: 'Catering', trail, cls: 'phero--slim',
    lead: 'Pick Up orders can be scheduled up to 3 months in advance with a 24 hour minimum notice.',
    actions: `${btn(ctx, '/catering/', 'Catering Menu &amp; Prices', { kind: 'mustard', ico: 'fork' })}<a class="btn btn--ghost-light" href="${site.ordering.cateringDelivery}" rel="noopener">${icon('truck')}<span>Order Delivery</span></a>`,
  })}
  <section class="sec sec--tight">
    <div class="wrap">
      ${L.finder(ctx, { id: 'cater-finder', mode: 'catering', title: 'Where would you like to pick up?' })}
    </div>
  </section>
  <section class="sec sec--card">
    <div class="wrap split">
      <div class="split__media">${img(ctx, 'food-truck-trailer-2', { alt: 'barbecue food trucks near me', sizes: '(min-width: 880px) 560px, 92vw', max: 1200 })}</div>
      <div>
        <p class="kicker">Or we come to you</p>
        <h2 class="split__title"><a href="${ctx.url('/food-truck/')}" style="text-decoration:none">BBQ Food Truck</a></h2>
        <p>Our mobile trailer is available for parties and events of any size.</p>
        <div class="cta-row">${btn(ctx, '/food-truck/', 'Book the Food Truck', { kind: 'primary', ico: 'truck' })}</div>
      </div>
    </div>
  </section>`;
  return { ...s, trail, navCurrent: '/catering/', ogImage: L.ogImage('catering-spread'), body };
}

// ------------------------------------------------------------------ /hours/
function hoursPage(ctx) {
  const s = L.seo('hours', { desc: 'LawLers Barbecue hours: open Monday through Saturday, closed every Sunday and on Memorial Day, Labor Day, Thanksgiving, Christmas and New Year’s Day.' });
  const trail = [HOME, { name: 'Hours', href: '/hours/' }];
  const body = `${L.pageHero(ctx, { title: 'Hours', kick: 'When we’re open', trail, cls: 'phero--slim', actions: L.statusPill('') })}
  <section class="sec sec--tight">
    <div class="wrap cols cols--even">
      <div class="card card--dark">
        <h2 class="card__title">Open</h2>
        ${L.hoursTable()}
        <p style="font-size:.86rem;opacity:.8;margin-top:12px">Hours shown are the standard hours published for every LawLers location. For the most up-to-date hours, check your restaurant’s page.</p>
      </div>
      <div class="card">
        <h2 class="card__title">Closed</h2>
        <div class="prose"><ul><li>Every Sunday</li><li>Memorial Day</li><li>Labor Day</li><li>Christmas</li><li>Thanksgiving</li><li>New Years Day</li></ul></div>
      </div>
    </div>
  </section>
  <section class="sec sec--card">
    <div class="wrap">
      ${sectionHead({ kick: 'Open right now?', title: 'Check your <em>LawLers</em>' })}
      ${L.finder(ctx, { id: 'hours-finder', mode: 'visit', title: 'Find your restaurant', limit: 6 })}
    </div>
  </section>`;
  return { ...s, trail, body };
}

module.exports = () => [
  { path: '/location/', priority: 0.9, render: hubIndex },
  ...locations.map(locationPage),
  ...Object.keys(hubs).map(hubPage),
  { path: '/order-online/', priority: 0.9, render: orderOnline },
  { path: '/catering-pickup-locations/', priority: 0.6, render: cateringPickup },
  { path: '/hours/', priority: 0.5, render: hoursPage },
];
