// Shared helpers and components used by every template.
const site = require('../data/site');
const { locations, hubs } = require('../data/locations');
const images = require('../data/images.json');

const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const attr = esc;
const json = (o) => JSON.stringify(o).replace(/</g, '\\u003c');
const byslug = Object.fromEntries(locations.map((l) => [l.slug, l]));
const tel = (digits) => 'tel:+1' + String(digits).replace(/\D/g, '');

// ---------------------------------------------------------------- icons
const paths = {
  pin: '<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>',
  phone: '<path d="M5 4h3.200l1.600 4.200-2 1.500a12 12 0 0 0 6.500 6.500l1.500-2 4.200 1.600V19a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2Z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.500 2"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  car: '<path d="M4 16v-3.500l2-5.500h12l2 5.500V16M4 16h16M4 16v2.500M20 16v2.500"/><circle cx="7.500" cy="13.500" r="1"/><circle cx="16.500" cy="13.500" r="1"/>',
  bag: '<path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6.500a3 3 0 0 1 6 0V8"/>',
  search: '<circle cx="11" cy="11" r="6.500"/><path d="m16 16 4.500 4.500"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  star: '<path d="m12 3.500 2.600 5.400 5.900.800-4.300 4.100 1 5.800-5.200-2.800-5.200 2.800 1-5.800-4.300-4.100 5.900-.800L12 3.500Z" fill="currentColor"/>',
  check: '<path d="m5 12.500 4.500 4.500L19 7.500"/>',
  target: '<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.500"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
  truck: '<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.500" r="1.800"/><circle cx="17" cy="17.500" r="1.800"/>',
  gift: '<path d="M4 11h16v9H4zM3 7.500h18V11H3zM12 7.500V20"/><path d="M12 7.500c-1.500-4-6-3.500-5-1 .600 1.300 3 1 5 1Zm0 0c1.500-4 6-3.500 5-1-.600 1.300-3 1-5 1Z"/>',
  fork: '<path d="M7 3v8M4.500 3v5a2.500 2.500 0 0 0 5 0V3M7 11v10M17 3c-2 1.500-3 4-3 7h3m0-7v18"/>',
  users: '<circle cx="9" cy="8.500" r="3"/><path d="M3 19.500c.500-3.500 3-5 6-5s5.500 1.500 6 5"/><circle cx="17" cy="9.500" r="2.300"/><path d="M16.500 14.600c2.400.200 4 1.700 4.500 4.400"/>',
  box: '<path d="M3.500 8 12 4l8.500 4v8.500L12 20.500 3.500 16.500V8Z"/><path d="M3.500 8 12 12l8.500-4M12 12v8.500"/>',
  heart: '<path d="M12 20s-7.500-4.600-7.500-10A4.300 4.300 0 0 1 12 7.500 4.300 4.300 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10Z"/>',
  chev: '<path d="m6 9 6 6 6-6"/>',
  ext: '<path d="M14 5h5v5M19 5l-8 8M11 6H6v12h12v-5"/>',
  facebook: '<path d="M14 8.500V7c0-.800.400-1.200 1.300-1.200H17V3h-2.500C11.800 3 10.500 4.600 10.500 7v1.500H8V11.500h2.500V21H14v-9.500h2.600l.400-3H14Z" fill="currentColor" stroke="none"/>',
  instagram: '<rect x="4" y="4" width="16" height="16" rx="4.500"/><circle cx="12" cy="12" r="3.600"/><circle cx="16.800" cy="7.200" r=".900" fill="currentColor"/>',
  tiktok: '<path d="M14 3v11.500a3.500 3.500 0 1 1-3.500-3.500M14 3c.300 2.600 2 4.300 4.500 4.500"/>',
  download: '<path d="M12 4v11M7.500 11 12 15.500 16.500 11M5 19.500h14"/>',
  mail: '<rect x="3.500" y="5.500" width="17" height="13" rx="2"/><path d="m4 7 8 6 8-6"/>',
};
const icon = (name, cls = '') => `<svg class="ico ${cls}" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || ''}</svg>`;
const stars = (n = 5) => `<span class="stars" aria-hidden="true">${icon('star').repeat(n)}</span>`;

// ---------------------------------------------------------------- images
// Responsive <img> from the manifest written by tools/images.py.
function img(ctx, slug, { alt = '', sizes = '100vw', cls = '', lazy = true, max } = {}) {
  const m = images[slug];
  if (!m) { ctx.warn(`missing image "${slug}"`); return ''; }
  const widths = max ? m.widths.filter((w) => w <= max) : m.widths;
  const use = widths.length ? widths : [m.widths[0]];
  const src = (w) => ctx.url(`/assets/img/${slug}-${w}.webp`);
  const mid = use[Math.min(1, use.length - 1)];
  const srcset = use.map((w) => `${src(w)} ${w}w`).join(', ');
  return `<img${cls ? ` class="${cls}"` : ''} src="${src(mid)}" srcset="${srcset}" sizes="${attr(sizes)}" width="${m.w}" height="${m.h}" alt="${attr(alt)}"${lazy ? ' loading="lazy"' : ' fetchpriority="high"'} decoding="async">`;
}
const ogImage = (slug) => (images[slug] ? `${site.origin}/assets/og/${slug}.jpg` : `${site.origin}/assets/og/catering-spread.jpg`);

// ---------------------------------------------------------------- small components
const btn = (ctx, href, label, { kind = 'primary', ico = '', attrs = '', size = '' } = {}) =>
  `<a class="btn btn--${kind}${size ? ' btn--' + size : ''}" href="${attr(ctx.url(href))}"${attrs ? ' ' + attrs : ''}>${ico ? icon(ico) : ''}<span>${label}</span></a>`;

// "Order" links open the store picker when JS is available and fall back to /order-online/.
const orderBtn = (ctx, label = 'Order Online', opts = {}) => btn(ctx, '/order-online/', label, { ico: 'bag', attrs: 'data-order', ...opts });

const kicker = (text, cls = '') => `<p class="kicker ${cls}">${text}</p>`;

function sectionHead({ kick, title, lead, level = 2, align = '', cls = '' }) {
  return `<header class="shead ${align ? 'shead--' + align : ''}">
    ${kick ? kicker(kick) : ''}
    <h${level} class="shead__title${cls ? ' ' + cls : ''}">${title}</h${level}>
    ${lead ? `<p class="shead__lead">${lead}</p>` : ''}
  </header>`;
}

// Open/closed pill. Server renders the hours; site.js swaps in live status.
const statusPill = (slug) => `<span class="status" data-status="${attr(slug || '')}"><span class="status__dot"></span><span class="status__text">${site.hoursLabel}</span></span>`;

function storeCard(ctx, l, { mode = 'visit', n } = {}) {
  const primary = mode === 'catering'
    ? (l.cateringOrder ? `<a class="btn btn--primary btn--sm" href="${attr(l.cateringOrder)}" rel="noopener" data-pick="${l.slug}">${icon('bag')}<span>Order catering pickup</span></a>` : `<a class="btn btn--ghost btn--sm" href="${tel(site.catering.phone)}">${icon('phone')}<span>Call catering</span></a>`)
    : `<a class="btn btn--primary btn--sm" href="${attr(l.order)}" rel="noopener" data-pick="${l.slug}">${icon('bag')}<span>Order online</span></a>`;
  return `<li class="store" data-store="${l.slug}" data-lat="${l.lat}" data-lng="${l.lng}" data-search="${attr([l.name, l.navName, l.city, l.state, l.zip, l.street].join(' ').toLowerCase())}">
    <div class="store__top">
      ${n ? `<span class="store__n" aria-hidden="true">${n}</span>` : ''}
      <div class="store__id">
        <h3 class="store__name"><a href="${ctx.url(l.url)}">${esc(l.name)}</a></h3>
        <p class="store__area">${esc(l.area)}</p>
      </div>
      <span class="store__dist" data-dist hidden></span>
    </div>
    <p class="store__addr">${esc(l.street)}<br>${esc(l.city)}, ${l.state} ${l.zip}</p>
    ${statusPill(l.slug)}
    <div class="store__actions">
      ${primary}
      <a class="btn btn--ghost btn--sm" href="${attr(l.directions)}" rel="noopener" target="_blank">${icon('car')}<span>Directions</span></a>
      <a class="btn btn--ghost btn--sm" href="${tel(l.phone)}" aria-label="Call LawLers ${attr(l.name)} at ${l.phoneDisplay}">${icon('phone')}<span>${l.phoneDisplay}</span></a>
    </div>
  </li>`;
}

// The store finder: geolocation + city/ZIP search over a server-rendered list of every restaurant.
function finder(ctx, { mode = 'visit', id = 'finder', title = 'Find your LawLers', compact = false, list = true, limit = 0 } = {}) {
  return `<div class="finder${compact ? ' finder--compact' : ''}" data-finder data-mode="${mode}" id="${id}">
    <form class="finder__bar" role="search" data-finder-form>
      <label class="finder__label" for="${id}-q">${esc(title)}</label>
      <div class="finder__row">
        <div class="finder__input">
          ${icon('search')}
          <input id="${id}-q" name="q" type="search" inputmode="search" autocomplete="postal-code" placeholder="City or ZIP code" data-finder-q list="${id}-towns">
          <datalist id="${id}-towns" data-finder-towns></datalist>
        </div>
        <button class="btn btn--mustard" type="button" data-finder-geo>${icon('target')}<span>Use my location</span></button>
      </div>
      <p class="finder__msg" data-finder-msg role="status" aria-live="polite"></p>
    </form>
    ${compact ? `<div class="finder__result" data-finder-result hidden></div>` : ''}
    ${list ? `<ol class="stores" data-finder-list${limit ? ` data-limit="${limit}"` : ''}>${locations.map((l, i) => storeCard(ctx, l, { mode, n: i + 1 })).join('')}</ol>` : ''}
    ${list && limit ? `<p class="finder__more"><button type="button" class="btn btn--ghost" data-finder-more aria-expanded="false">Show all ${locations.length} locations</button></p>` : ''}
  </div>`;
}

function faqList(items, { open = 0 } = {}) {
  return `<div class="faq">${items.map((f, i) => `<details class="acc"${i === open ? ' open' : ''}>
    <summary><span>${esc(f.q)}</span>${icon('chev')}</summary>
    <div class="acc__body">${f.a.map((p) => `<p>${p}</p>`).join('')}</div>
  </details>`).join('')}</div>`;
}

function breadcrumbs(ctx, trail) {
  return `<nav class="crumbs" aria-label="Breadcrumb"><ol>${trail.map((t, i) => (i < trail.length - 1
    ? `<li><a href="${ctx.url(t.href)}">${esc(t.name)}</a></li>`
    : `<li aria-current="page">${esc(t.name)}</li>`)).join('')}</ol></nav>`;
}

// Inner-page hero.
function pageHero(ctx, { title, kick, lead, image, imageAlt = '', trail, actions = '', cls = '' }) {
  return `<section class="phero ${cls}${image ? ' phero--img' : ''}">
    ${image ? `<div class="phero__media">${img(ctx, image, { alt: imageAlt, sizes: '100vw', lazy: false })}</div>` : ''}
    <div class="wrap phero__in">
      ${trail ? breadcrumbs(ctx, trail) : ''}
      ${kick ? kicker(kick, 'kicker--light') : ''}
      <h1 class="phero__title">${title}</h1>
      ${lead ? `<p class="phero__lead">${lead}</p>` : ''}
      ${actions ? `<div class="cta-row">${actions}</div>` : ''}
    </div>
  </section>`;
}

// Closing call-to-action band used on most pages.
function ctaBand(ctx, { title = 'Hungry yet?', text = 'Order ahead for pickup or delivery from any LawLers location.', extra = '', primary = '' } = {}) {
  return `<section class="band">
    <div class="wrap band__in">
      <div>
        <h2 class="band__title">${title}</h2>
        <p class="band__text">${text}</p>
      </div>
      <div class="cta-row">
        ${primary || orderBtn(ctx, 'Order Online', { kind: 'mustard' })}
        ${extra || btn(ctx, '/location/', 'Find a Location', { kind: 'ghost-light', ico: 'pin' })}
      </div>
    </div>
  </section>`;
}

const gingham = '<div class="gingham" aria-hidden="true"></div>';

// ---------------------------------------------------------------- schema.org
const orgId = `${site.origin}/#organization`;
const siteId = `${site.origin}/#website`;

function baseGraph(page) {
  const url = site.origin + page.path;
  const graph = [
    {
      '@type': 'WebPage', '@id': url, url, name: page.title,
      isPartOf: { '@id': siteId }, about: { '@id': orgId },
      ...(page.desc ? { description: page.desc } : {}),
      ...(page.published ? { datePublished: page.published } : {}),
      ...(page.modified ? { dateModified: page.modified } : {}),
      breadcrumb: { '@id': url + '#breadcrumb' }, inLanguage: 'en-US',
    },
    {
      '@type': 'BreadcrumbList', '@id': url + '#breadcrumb',
      itemListElement: (page.trail || [{ name: 'Home', href: '/' }]).map((t, i, a) => ({
        '@type': 'ListItem', position: i + 1, name: t.name, ...(i < a.length - 1 ? { item: site.origin + t.href } : {}),
      })),
    },
    { '@type': 'WebSite', '@id': siteId, url: site.origin + '/', name: site.name, description: site.tagline, publisher: { '@id': orgId }, inLanguage: 'en-US' },
    {
      '@type': 'Organization', '@id': orgId, name: site.name, url: site.origin + '/',
      logo: { '@type': 'ImageObject', url: `${site.origin}/assets/img/logo-572.webp`, width: 572, height: 321 },
      foundingDate: String(site.founded), sameAs: Object.values(site.social),
    },
  ];
  return graph;
}

const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
function openingHours(l) {
  const h = l.hours || site.hours;
  const groups = {};
  for (let d = 0; d < 7; d++) if (h[d]) (groups[h[d].join('-')] = groups[h[d].join('-')] || []).push(dayNames[d]);
  return Object.entries(groups).map(([k, days]) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: days, opens: k.split('-')[0], closes: k.split('-')[1] }));
}

function restaurantNode(l) {
  const url = site.origin + l.url;
  return {
    '@type': 'Restaurant', '@id': url + '#restaurant', name: `${site.name} – ${l.name}`, url,
    image: ogImage(l.photo), telephone: '+1' + l.phone, priceRange: '$$', servesCuisine: ['Barbecue', 'Southern'],
    address: { '@type': 'PostalAddress', streetAddress: l.street, addressLocality: l.city, addressRegion: l.state, postalCode: l.zip, addressCountry: 'US' },
    geo: { '@type': 'GeoCoordinates', latitude: l.lat, longitude: l.lng },
    openingHoursSpecification: openingHours(l),
    hasMenu: site.origin + '/menu/', acceptsReservations: false,
    parentOrganization: { '@id': orgId },
    potentialAction: { '@type': 'OrderAction', target: l.order, deliveryMethod: ['http://purl.org/goodrelations/v1#DeliveryModePickUp', 'http://purl.org/goodrelations/v1#DeliveryModeOwnFleet'] },
  };
}

const faqNode = (url, items) => ({
  '@type': 'FAQPage', '@id': url + '#faq',
  mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a.join(' ').replace(/<[^>]+>/g, '') } })),
});


// ---------------------------------------------------------------- SEO carried over from the previous site
// Titles, descriptions and dates are copied from the live pages (src/data/live-seo.json) so search listings do not change.
const live = require('../data/live-seo.json');
function seo(key, fallback = {}) {
  const s = live[key] || {};
  return {
    title: s.title || fallback.title,
    desc: s.desc || fallback.desc,
    published: s.published || fallback.published,
    modified: s.modified || fallback.modified,
  };
}

// ---------------------------------------------------------------- hours, embeds, deals
const dayLong = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const t12 = (hhmm) => { const [h, m] = hhmm.split(':').map(Number); return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`; };
function hoursTable(l) {
  const h = (l && l.hours) || site.hours;
  return `<table class="hours"><caption class="sr">Opening hours</caption><tbody>${[1, 2, 3, 4, 5, 6, 0].map((d) => `<tr data-dow="${d}"><th scope="row">${dayLong[d]}</th><td>${h[d] ? `${t12(h[d][0])} – ${t12(h[d][1])}` : 'Closed'}</td></tr>`).join('')}</tbody></table>`;
}
const embed = (src, title, cls = '') => `<div class="embed ${cls}"><iframe src="${attr(src)}" title="${attr(title)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe></div>`;

function dealTicket(ctx, dow, deal, { cls = '' } = {}) {
  return `<article class="ticket ticket--wide ${cls}" data-deal="${dow}">
    <div class="ticket__main">
      <span class="ticket__when">Every ${dayLong[dow]}</span>
      <h3 class="ticket__title">${esc(deal.title)}</h3>
      <p class="ticket__line">${esc(deal.line)}</p>
      <p class="ticket__detail">${esc(deal.detail)}</p>
    </div>
    <div class="ticket__stub">
      ${orderBtn(ctx, 'Order', { kind: 'primary', size: 'sm' })}
      <a class="link-arrow" href="${ctx.url(deal.href)}">On the menu ${icon('arrow')}</a>
    </div>
  </article>`;
}

// ---------------------------------------------------------------- locations map (drawn at build time, no map library)
const MAP = { lng0: -87.9, lat0: 35.62, kx: 302.3, ky: 368.2, w: 520, h: 650 };
const INSET = { lng0: -86.83, lat0: 34.9, lng1: -86.3115, lat1: 34.558, kx: 540, ky: 657.7, x: 10, y: 412, w: 280, h: 225 };
const LABELS = { // [dx, dy, anchor]
  'athens-al': [-15, 4, 'end'], 'decatur-al': [-15, 4, 'end'], 'cullman-al': [15, 4, 'start'], 'muscle-shoals-al': [0, 25, 'middle'],
  'killen-al': [15, 4, 'start'], 'lewisburg-tn': [15, 4, 'start'],
  'meridianville-al': [14, 4, 'start'], 'harvest-al': [0, -15, 'middle'], 'winchester-rd-hsv-al': [-12, 24, 'start'], 'jeff-rd-monrovia-al': [14, 4, 'start'],
  'county-line-madison-al-bbq': [-10, -15, 'start'], 'hughes-rd-madison-al': [-12, 24, 'start'], 'whitesburg-hsv-al': [14, 4, 'start'],
  'hampton-cove-al': [-5, 24, 'start'], 'south-parkway-hsv-al': [-14, 4, 'end'],
};
const SHORT = { 'south-parkway-hsv-al': 'South Pkwy', 'whitesburg-hsv-al': 'Whitesburg Dr', 'winchester-rd-hsv-al': 'Winchester Rd', 'hughes-rd-madison-al': 'Hughes Rd', 'county-line-madison-al-bbq': 'County Line', 'jeff-rd-monrovia-al': 'Jeff Rd' };
function mapSvg(ctx, { id = 'llmap' } = {}) {
  const P = (lat, lng) => [(lng - MAP.lng0) * MAP.kx, (MAP.lat0 - lat) * MAP.ky];
  const Q = (lat, lng) => [INSET.x + (lng - INSET.lng0) * INSET.kx, INSET.y + (INSET.lat0 - lat) * INSET.ky];
  const f = (n) => n.toFixed(1);
  const line = (pts, proj) => pts.map(([la, ln], i) => `${i ? 'L' : 'M'}${proj(la, ln).map(f).join(' ')}`).join(' ');
  const river = [[34.36, -86.29], [34.47, -86.42], [34.575, -86.56], [34.56, -86.75], [34.62, -86.97], [34.7, -87.15], [34.8, -87.38], [34.78, -87.66], [34.87, -87.92]];
  const i65 = [[33.85, -86.82], [34.17, -86.87], [34.45, -86.9], [34.6, -86.91], [34.8, -86.945], [34.99, -86.87], [35.2, -86.9], [35.45, -86.93], [35.64, -86.9]];
  const inZoom = (l) => l.lat <= INSET.lat0 && l.lat >= INSET.lat1 && l.lng >= INSET.lng0 && l.lng <= INSET.lng1;
  const [zx0, zy0] = P(INSET.lat0, INSET.lng0); const [zx1, zy1] = P(INSET.lat1, INSET.lng1);
  const [, stateY] = P(34.99, 0);
  const towns = [['Fayetteville', 35.152, -86.571, 'middle'], ['Pulaski', 35.2, -87.031, 'middle'], ['Guntersville', 34.358, -86.295, 'end'], ['Arab', 34.318, -86.496, 'middle'], ['Shelbyville', 35.483, -86.46, 'middle'], ['Ardmore', 35.03, -86.847, 'start']];
  const pin = (l, n, [x, y], small) => {
    const [dx, dy, anchor] = LABELS[l.slug] || [14, 4, 'start'];
    return `<a class="pin" data-pin="${l.slug}" href="${ctx.url(l.url)}" aria-label="LawLers ${attr(l.name)}, ${attr(l.area)}">
      <text class="llmap__label${small ? ' llmap__label--sm' : ''}" x="${f(x + dx)}" y="${f(y + dy)}" text-anchor="${anchor}">${esc(SHORT[l.slug] || l.name)}</text>
      <circle cx="${f(x)}" cy="${f(y)}" r="10.5"/><text class="pin__n" x="${f(x)}" y="${f(y + 3.7)}">${n}</text></a>`;
  };
  return `<svg class="llmap" id="${id}" data-map viewBox="0 0 ${MAP.w} ${MAP.h}" role="group" aria-label="Map of all ${locations.length} LawLers Barbecue restaurants in North Alabama and Middle Tennessee"
    data-lng0="${MAP.lng0}" data-lat0="${MAP.lat0}" data-kx="${MAP.kx}" data-ky="${MAP.ky}" data-maph="${MAP.h}">
    <defs><clipPath id="${id}-clip"><rect x="${INSET.x}" y="${INSET.y}" width="${INSET.w}" height="${INSET.h}" rx="10"/></clipPath></defs>
    <g aria-hidden="true">
      <path class="llmap__road" d="${line(i65, P)}"/>
      <path class="llmap__water" d="${line(river, P)}"/>
      <line class="llmap__border" x1="0" x2="${MAP.w}" y1="${f(stateY)}" y2="${f(stateY)}"/>
      <text class="llmap__state" x="18" y="${f(stateY - 12)}">TENNESSEE</text>
      <text class="llmap__state" x="18" y="${f(stateY + 24)}">ALABAMA</text>
      <text class="llmap__town" x="${f(P(34.66, -87.4)[0])}" y="${f(P(34.66, -87.4)[1])}" style="fill:#6c9bb1;font-style:italic" transform="rotate(-11 ${f(P(34.66, -87.4)[0])} ${f(P(34.66, -87.4)[1])})">Tennessee River</text>
      ${towns.map(([n, la, ln, a]) => `<text class="llmap__town" x="${f(P(la, ln)[0])}" y="${f(P(la, ln)[1])}" text-anchor="${a}">${n}</text>`).join('')}
      <text class="llmap__town" x="${f(P(34.3, -86.86)[0] + 8)}" y="${f(P(34.36, -86.86)[1])}">I-65</text>
      <rect class="llmap__zoom" x="${f(zx0)}" y="${f(zy0)}" width="${f(zx1 - zx0)}" height="${f(zy1 - zy0)}" rx="6"/>
      <text class="llmap__town" x="${f((zx0 + zx1) / 2)}" y="${f(zy0 - 7)}" text-anchor="middle" style="font-weight:800;fill:#54463b">Huntsville &amp; Madison</text>
      <line class="llmap__border" x1="${f(zx0)}" y1="${f(zy1)}" x2="${INSET.x + INSET.w}" y2="${INSET.y}"/>
      <rect class="llmap__inset" x="${INSET.x}" y="${INSET.y}" width="${INSET.w}" height="${INSET.h}" rx="10"/>
      <g clip-path="url(#${id}-clip)">
        <path class="llmap__water" d="${line(river, Q)}"/>
        <text class="llmap__state" x="${INSET.x + 12}" y="${INSET.y + INSET.h - 12}" style="font-size:11px;letter-spacing:.16em">CLOSE-UP</text>
      </g>
    </g>
    ${locations.map((l, i) => (inZoom(l) ? `<circle cx="${f(P(l.lat, l.lng)[0])}" cy="${f(P(l.lat, l.lng)[1])}" r="4" fill="#c6161d" stroke="#1b1512" stroke-width="1.2" aria-hidden="true"/>` : pin(l, i + 1, P(l.lat, l.lng)))).join('')}
    ${locations.map((l, i) => (inZoom(l) ? pin(l, i + 1, Q(l.lat, l.lng), true) : '')).join('')}
    <g class="llmap__me" hidden aria-hidden="true"><circle class="llmap__mering" r="16"/><circle r="6"/></g>
  </svg>`;
}

module.exports = {
  seo, hoursTable, embed, dealTicket, mapSvg, t12, dayLong,
  site, locations, hubs, byslug, images, esc, attr, json, tel, icon, stars, img, ogImage, btn, orderBtn, kicker, sectionHead, statusPill,
  storeCard, finder, faqList, breadcrumbs, pageHero, ctaBand, gingham, baseGraph, restaurantNode, faqNode, openingHours, orgId, siteId,
};
