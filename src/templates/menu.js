// /menu/ and /bbq-ribs/. Items and prices come from src/data/menu.js.
const L = require('./lib');
const menu = require('../data/menu');
const { site, esc, attr, icon, img, btn, orderBtn } = L;

const priceList = (rows) => `<ul class="prices">${rows.map(([label, price]) => `<li><span>${esc(label)}</span><i></i><b>${esc(price)}</b></li>`).join('')}</ul>`;

function itemCard(ctx, i, sec) {
  const text = [i.name, ...(i.lines || []), ...(i.sizes || []).map((s) => s[0]), ...(i.extras || []).map((e) => e[0]), sec.name, i.note || ''].join(' ').toLowerCase();
  return `<li class="item${sec.callout ? ' is-callout' : ''}" id="${i.id}" data-item data-tags="${attr(i.tags.join(' '))}" data-text="${attr(text)}">
    ${i.photo ? `<div class="item__img">${img(ctx, i.photo, { alt: i.photoAlt || '', sizes: '(min-width: 1100px) 380px, (min-width: 720px) 46vw, 92vw', max: 800 })}</div>` : ''}
    ${i.popular && i.photo ? '<span class="pill pill--red item__pop">Fan favorite</span>' : ''}
    <div class="item__body">
      <div class="item__top"><h3 class="item__name">${esc(i.name)}</h3>${i.price ? `<span class="item__price">${esc(i.price)}</span>` : ''}</div>
      ${i.lines ? `<ul class="item__lines">${i.lines.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>` : ''}
      ${i.sizes ? priceList(i.sizes) : ''}
      ${i.extras ? priceList(i.extras) : ''}
      ${i.note ? `<p class="item__note">${esc(i.note)}</p>` : ''}
    </div>
  </li>`;
}

function section(ctx, sec) {
  return `<section class="msec" id="${sec.id}" data-section aria-labelledby="${sec.id}-h">
    <header class="msec__head">
      <h2 class="msec__title" id="${sec.id}-h">${esc(sec.name)}</h2>
      ${sec.kicker ? `<p class="msec__kicker">${esc(sec.kicker)}</p>` : ''}
      ${sec.link ? `<a class="link-arrow" href="${ctx.url(sec.link.href)}">${esc(sec.link.label)} ${icon('arrow')}</a>` : ''}
    </header>
    <ul class="items">${sec.items.map((i) => itemCard(ctx, i, sec)).join('')}</ul>
    ${sec.footer ? `<p class="msec__foot">${sec.footer.map(esc).join(' ')}</p>` : ''}
  </section>`;
}

const num = (p) => { const m = String(p).match(/\$(\d+(?:\.\d+)?)/); return m ? m[1] : null; };
function menuSchema() {
  const offer = (price, name) => ({ '@type': 'Offer', price, priceCurrency: 'USD', ...(name ? { name } : {}) });
  return {
    '@type': 'Menu', '@id': `${site.origin}/menu/#menu`, name: 'LawLers Barbecue Menu', url: `${site.origin}/menu/`, inLanguage: 'en-US',
    hasMenuSection: menu.sections.map((s) => ({
      '@type': 'MenuSection', name: s.name, ...(s.kicker ? { description: s.kicker } : {}),
      hasMenuItem: s.items.map((i) => {
        const offers = i.sizes ? i.sizes.filter((z) => num(z[1])).map((z) => offer(num(z[1]), z[0])) : num(i.price) ? [offer(num(i.price))] : [];
        return { '@type': 'MenuItem', name: i.name, ...(i.lines ? { description: i.lines.join('. ') } : {}), ...(offers.length ? { offers: offers.length === 1 ? offers[0] : offers } : {}) };
      }),
    })),
  };
}

function renderMenu(ctx) {
  const s = L.seo('menu');
  const trail = [{ name: 'Home', href: '/' }, { name: 'Menu', href: '/menu/' }];
  const crew4 = menu.crew.find((c) => c.min <= 4 && c.max >= 4 && !c.alt);
  const body = `${L.pageHero(ctx, {
    title: 'Barbecue <em>Menu</em>', kick: 'Slowly smoked & hand-pulled', trail, image: 'ribs-pork-board', imageAlt: 'bbq ribs and pork',
    lead: 'Sandwiches, plates, St. Louis style ribs, Super Stuffie Taters and family specials. The same menu at every LawLers location.',
    actions: `${orderBtn(ctx, 'Order Online')}<a class="btn btn--ghost-light" href="${ctx.url(site.menuPdf)}">${icon('download')}<span>Download Menu PDF</span></a>`,
  })}
  <div class="menubar" data-menubar>
    <div class="wrap">
      <div class="menubar__tools">
        <div class="finder__input">${icon('search')}<input type="search" placeholder="Search the menu: ribs, tater, banana pudding…" aria-label="Search the menu" data-menu-search autocomplete="off"></div>
        <ul class="chips" aria-label="Filter the menu">${menu.filters.map((f) => `<li><button class="chip" type="button" data-filter="${f.id}" aria-pressed="${f.id === 'all'}">${esc(f.label)}</button></li>`).join('')}</ul>
      </div>
      <ul class="catnav" data-catnav aria-label="Menu sections">${menu.sections.map((sec) => `<li><a href="#${sec.id}">${esc(sec.name)}</a></li>`).join('')}</ul>
    </div>
  </div>
  <div class="wrap" style="padding-bottom:clamp(48px,7vw,88px)">
    <p class="menu-count" data-menu-count role="status" aria-live="polite"></p>
    ${menu.sections.slice(0, 3).map((sec) => section(ctx, sec)).join('')}
    <section class="msec" aria-label="How many are you feeding?">
      <div class="crewbox" data-crew>
        <div>
          <p class="kicker kicker--light">Feeding a crew?</p>
          <h2 class="crewbox__title">How many are you feeding?</h2>
          <p style="margin:0;color:#d8cbb8">Tell us the headcount and we’ll point you to the right family special, Piggy Pack or catering package.</p>
          <div class="crewbox__ctl">
            <div class="stepper"><button type="button" data-step="-1" aria-label="One fewer person">−</button><input type="number" min="1" max="500" value="4" inputmode="numeric" aria-label="Number of people" data-crew-n><button type="button" data-step="1" aria-label="One more person">+</button></div>
            <span style="font-weight:800;text-transform:uppercase;letter-spacing:.08em;font-size:.82rem">people</span>
          </div>
          <input type="range" min="1" max="100" value="4" aria-label="Number of people" data-crew-range style="margin-top:10px">
        </div>
        <div class="crewbox__out" data-crew-out aria-live="polite">
          <span class="pill pill--red">Feeding 4 people</span>
          <p class="crewbox__pick">${esc(crew4.pick)}</p><p class="crewbox__why">${esc(crew4.why)}</p>
          <p style="margin:auto 0 0"><a class="link-arrow" href="#family-specials">Show me on the menu →</a></p>
        </div>
      </div>
    </section>
    ${menu.sections.slice(3).map((sec) => section(ctx, sec)).join('')}
    <div class="menu-empty" data-menu-empty hidden>
      <h2>Nothing matches that</h2>
      <p>Try a different word, or see everything again.</p>
      <button class="btn btn--mustard" type="button" data-menu-reset>Show the whole menu</button>
    </div>
    <div class="cols cols--even" style="margin-top:clamp(40px,6vw,72px)">
      <div class="card card--dark">
        <h2 class="card__title">When Company’s Comin’</h2>
        <p>Feeding 20 or more? Catering packages start at $5.99 per person, for pickup at any LawLers or delivered to your door.</p>
        <div class="cta-row">${btn(ctx, '/catering/', 'Contact LawLers For Catering', { kind: 'mustard', ico: 'users' })}</div>
      </div>
      <div class="card card--pink">
        <h2 class="card__title">Buy a Gift Card</h2>
        <p>E-Gift cards are available online and can be sent to anyone, anywhere, anytime.</p>
        <div class="cta-row">
          <a class="btn btn--primary" href="${site.ordering.giftCards}" rel="noopener">${icon('gift')}<span>Order Card Online</span></a>
          <a class="btn btn--ghost" href="${site.ordering.giftCardBalance}" rel="noopener"><span>Check a Card Balance</span></a>
        </div>
      </div>
    </div>
    <p style="margin-top:28px;font-size:.86rem;color:var(--ink-2)">Prices shown are the menu prices published by LawLers Barbecue. Availability can vary by location; your restaurant’s online ordering menu always shows what’s on today.</p>
  </div>
  ${L.ctaBand(ctx, { title: 'Ready when you are', text: 'Order ahead and skip the line at any of our 15 locations.' })}`;

  return {
    ...s, trail, navCurrent: '/menu/', ogImage: L.ogImage('ribs-pork-board'), schema: [menuSchema()], scripts: ['menu.js'], body,
    preload: ['/assets/img/ribs-pork-board-800.webp'],
  };
}

// ------------------------------------------------------------------ /bbq-ribs/
const ribGroups = [
  { ico: 'fork', title: 'Ribs by Themselves', note: 'Ribs only — includes sauce and a roll (no sides)', rows: [['¼ Slab', 'Perfect for a light appetite', '$7.99'], ['½ Slab', 'Our most popular size', '$12.99'], ['Full Slab', 'For the serious rib lover', '$21.99']] },
  { ico: 'fork', title: 'Rib Plates', note: 'Full meal — includes two sides, sauce, and a roll', rows: [['¼ Slab Plate', 'Ribs + 2 sides + roll', '$11.99'], ['½ Slab Plate', 'Ribs + 2 sides + roll', '$15.99'], ['Full Slab Plate', 'Ribs + 2 sides + roll', '$24.99']] },
  { ico: 'fork', title: 'Combo &amp; Pulled Meat', note: 'Mix it up — includes two sides, sauce, and a roll', rows: [['Pulled Meat Plate Pick 1', 'Rib option: ¼ slab', '$11.99'], ['Combo Plate Pick 2', 'Rib option: ¼ slab', '$14.99']] },
  { ico: 'users', title: 'Family Specials', note: 'Feed the whole crew — sides, rolls, and sauce included', rows: [['#3 Rib Special Feeds 4–5', ['3 half slabs', '3 pint sides', '6 dinner rolls'], '$54.99'], ['#4 Special Feeds 6–8', ['2 half slabs', '2 chicken leg quarters', '1 sausage rope', '2 pint sides', '6 dinner rolls'], '$57.99']] },
];

function renderRibs(ctx) {
  const s = L.seo('bbq-ribs');
  const trail = [{ name: 'Home', href: '/' }, { name: 'Menu', href: '/menu/' }, { name: 'Barbecue Ribs', href: '/bbq-ribs/' }];
  const body = `${L.pageHero(ctx, {
    title: 'Barbecue <em>Ribs</em>', kick: 'Hungry for ribs?', trail, image: 'ribs-sauce', imageAlt: 'St. Louis style ribs with LawLers sauce',
    lead: 'We have all kinds of options!', actions: `${orderBtn(ctx, 'Order Ribs Online')}${btn(ctx, '/menu/#ribs', 'Full Menu', { kind: 'ghost-light', ico: 'fork' })}`,
  })}
  <section class="sec">
    <div class="wrap">
      <div class="prose" style="margin-bottom:36px">
        <p style="font-size:1.15rem">LawLers Barbecue offers ribs in a variety of ways to fit everything from a quick bite to feeding a whole family. Whether you’re craving a simple slab of slow-smoked ribs, a hearty plate with classic Southern sides, or a generous family-style spread for sharing, we make it easy to enjoy the tender, St. Louis style ribs just the way you want. With flexible portion sizes and meal options, there’s a rib choice for every appetite and occasion.</p>
      </div>
      <ul class="items">
        ${ribGroups.map((g, n) => `<li class="item reveal" style="--i:${n}"><div class="item__body">
          <div class="item__top"><h2 class="item__name" style="font-size:1.9rem">${g.title}</h2>${icon(g.ico)}</div>
          <p class="item__note">${g.note}</p>
          <ul class="prices">${g.rows.map(([name, sub, price]) => `<li><span>${name}<br><small style="font-weight:500;color:var(--ink-2)">${Array.isArray(sub) ? sub.join(' · ') : sub}</small></span><i></i><b>${price}</b></li>`).join('')}</ul>
        </div></li>`).join('')}
      </ul>
      <div class="cta-row" style="margin-top:28px">
        ${orderBtn(ctx, 'Order Online')}
        ${btn(ctx, '/menu/', 'See the whole menu', { kind: 'ghost', ico: 'fork' })}
        <a class="link-arrow" href="${ctx.url('/the-quest-for-the-best-bbq-ribs/')}">Read: The Quest for the Best BBQ Ribs ${icon('arrow')}</a>
      </div>
    </div>
  </section>
  <section class="sec sec--card">
    <div class="wrap">
      ${L.sectionHead({ kick: 'Ribs near you', title: 'Pick your <em>LawLers</em>', lead: 'Every location serves our St. Louis style ribs. Find the closest one and order ahead.' })}
      ${L.finder(ctx, { id: 'ribs-finder', mode: 'order', title: 'Find ribs near me', limit: 6 })}
    </div>
  </section>
  ${L.ctaBand(ctx)}`;
  return { ...s, trail, navCurrent: '/menu/', ogImage: L.ogImage('ribs-sauce'), body, preload: ['/assets/img/ribs-sauce-800.webp'] };
}

module.exports = () => [
  { path: '/menu/', priority: 0.9, render: renderMenu },
  { path: '/bbq-ribs/', priority: 0.6, render: renderRibs },
];
