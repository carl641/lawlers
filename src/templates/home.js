// Home page. Copy is carried over from the previous home page; the order is new:
// find a restaurant and order first, then deals, favorites, services, and the story behind the food.
const fs = require('fs');
const path = require('path');
const L = require('./lib');
const menu = require('../data/menu');
const { site, locations, esc, icon, img, btn, orderBtn, sectionHead } = L;

// The four service panels, with their original copy and image descriptions.
const panels = [
  {
    img: 'catering-spread-2', eyebrow: 'Full-Service BBQ Catering',
    alt: 'LawLers Barbecue full-service catering spread featuring smoked meats, sides, and savory sweets for weddings, corporate events, and private parties in Alabama and Tennessee',
    title: 'From <em>barbecued meats</em> to savory sweets, we’ve got your event covered.',
    text: 'LawLers Barbecue caters weddings, corporate lunches, reunions, and private parties across North Alabama and Middle Tennessee. Our pitmasters bring award-winning pulled pork, ribs, and homestyle sides directly to your venue — any size, any occasion.',
    checks: ['Weddings &amp; Receptions', 'Corporate Events', 'Any Size Party'],
    cta: [['/catering/', 'Book Catering'], ['/catering/#menu', 'View Menu']],
    stamp: '<b>$5.99</b>per person<br>and up',
  },
  {
    img: 'stuffie-taters', eyebrow: 'Award-Winning Since Day One',
    alt: 'LawLers Barbecue signature smoked meats plate — rated 4.6 stars across 4,600+ customer reviews and voted Best of Bama 2025 in Alabama and Tennessee',
    title: 'The <em>most-reviewed</em> barbecue in North Alabama.',
    pre: `<p class="split__rating">${L.stars()} <strong>4,600+ Five-Star Reviews</strong></p>`,
    text: 'Voted Best of Bama 2025 and trusted by thousands of families, LawLers has earned its reputation one plate at a time. Whether you’re tasting our hickory-smoked brisket or our signature white sauce chicken, you’re joining a legacy of real Southern barbecue.',
    checks: ['Best of Bama 2025', '4.6★ Average Rating', '15 Locations'],
    cta: [['/story/', 'Read Our Story'], ['/location/', 'Find a Location']],
    stamp: '<b>4.6★</b>average<br>rating',
  },
  {
    img: 'stuffies-and-ribs', eyebrow: 'Shipping Nationwide on Goldbelly',
    alt: 'LawLers Barbecue loaded BBQ baked potatoes and smoked ribs — available for nationwide shipping through Goldbelly to all 50 United States',
    title: 'Ship LawLers to <em>all 50 states</em>.',
    pre: '<p class="split__sub">Authentic Alabama BBQ, Delivered</p>',
    text: 'Crave real Southern barbecue but live outside Alabama? LawLers ships hickory-smoked brisket, pulled pork, ribs, and sauces nationwide through Goldbelly — the trusted platform for America’s most iconic regional foods. Packed fresh, arrives ready to serve.',
    checks: ['Ships to All 50 States', 'Via Goldbelly®', 'Perfect Gifts'],
    cta: [['/shipping/', 'Order &amp; Ship Now'], ['/shipping/#faq', 'Shipping FAQ']],
  },
  {
    img: 'pork-sandwich', eyebrow: 'Pickup &amp; Delivery Available',
    alt: 'LawLers Barbecue pulled pork sandwich ready for pickup or delivery — order online from any of 15 locations across Alabama and Tennessee',
    title: 'Order online in <em>under a minute</em>.',
    text: 'Skip the line. Order from any of LawLers’ 15 locations across Alabama and Tennessee for fast pickup or local delivery. Use the website or download the LawLers app to earn rewards on every order.',
    checks: ['Fast Pickup', 'Local Delivery', 'Earn Rewards'],
    cta: [['/order-online/', 'Order Online', true], ['/app/', 'Get the App']],
  },
];

const awards = [
  ['badge-best-of-bama', 'Best of Bama 2026 Award'],
  ['badge-5-star-reviews', '4600 5 star reviews'],
  ['badge-100-dishes', '100 Dishes to Eat in Alabama Before You Die'],
  ['badge-best-bbq-north-al', 'Best BBQ in North Alabama award badge'],
  ['badge-bbq-trail', 'Alabama BBQ Trail badge'],
  ['badge-culinary-business', 'Culinary business of the year award badge'],
  ['badge-tripadvisor', 'Tripadvisor award badge'],
];

const gallery = [
  ['pwp-pavilion', 'The Potatoes with Purpose serving pavilion at the Orion Amphitheater'],
  ['pwp-tasty-mascot', 'Tasty, the LawLers pig mascot, at Potatoes with Purpose'],
  ['pwp-line', 'Guests lined up for a free loaded potato'],
  ['pwp-signature-wall', 'The Potatoes with Purpose signature wall'],
  ['pwp-serving', 'LawLers team members serving loaded potatoes'],
  ['pwp-tasty-hug', 'Tasty the pig hugging a young guest'],
  ['pwp-celebration', 'The crowd celebrating the new world record'],
  ['pwp-team', 'The LawLers team at Potatoes with Purpose'],
  ['pwp-stamp', 'A guest getting stamped at Potatoes with Purpose'],
  ['pwp-guest', 'A guest enjoying a loaded potato'],
  ['pwp-record-official', 'The official record announcement on stage'],
  ['pwp-pavilion-2', 'Volunteers building loaded potatoes'],
];

// Reddit quotes are read straight from the stored home page copy so none are retyped.
function redditQuotes() {
  const html = fs.readFileSync(path.join(__dirname, '../content/pages/index.html'), 'utf8');
  const out = [];
  const re = /<p>(r\/\w+)<\/p>\s*<p>(“[\s\S]*?”)<\/p>\s*<p><a href="([^"]+)">Read Original Thread<\/a><\/p>/g;
  let m;
  while ((m = re.exec(html))) out.push({ sub: m[1], quote: m[2], href: m[3] });
  return out;
}

function favorites(ctx) {
  const items = menu.sections.flatMap((s) => s.items.map((i) => ({ ...i, section: s }))).filter((i) => i.popular && i.photo);
  return `<ul class="dishes">${items.map((i, n) => {
    const price = i.price || `From ${i.sizes[0][1]}`;
    const name = i.section.id === 'ribs' ? 'St. Louis Style Ribs' : i.name;
    return `<li class="dish reveal" style="--i:${n}">
      <div class="dish__img">${img(ctx, i.photo, { alt: i.photoAlt, sizes: '(min-width: 1100px) 290px, (min-width: 600px) 45vw, 92vw', max: 800 })}</div>
      <span class="dish__price">${esc(price)}</span>
      <div class="dish__body">
        <h3 class="dish__name"><a href="${ctx.url('/menu/#' + i.section.id)}">${esc(name)}</a></h3>
        <p class="dish__desc">${esc(i.lines ? i.lines[i.lines.length > 1 && /^Pick/.test(i.lines[0]) ? 1 : 0] : i.section.kicker)}</p>
        ${i.note ? `<p class="dish__tag">100 Dishes to Eat in Alabama Before You Die</p>` : ''}
      </div>
    </li>`;
  }).join('')}</ul>`;
}

function render(ctx) {
  const s = L.seo('index');
  const quotes = redditQuotes();
  if (quotes.length < 10) ctx.warn('expected the Reddit quotes in content/pages/index.html');
  const title = s.title;
  const desc = s.desc;

  const hero = `<section class="hero">
    <div class="hero__media">
      <video muted loop playsinline preload="none" poster="${ctx.url('/assets/img/hero-poster.webp')}" data-src="${ctx.url('/assets/video/lawlers-hero.mp4')}" aria-hidden="true" tabindex="-1"></video>
    </div>
    <div class="wrap hero__in">
      <div>
        <h1 class="hero__title">
          <span class="hero__eyebrow" data-rise style="--i:0"><i></i>LawLers Barbecue · ${esc(site.tagline)}</span>
          <span data-rise style="--i:1">Slow-smoked.</span>
          <span data-rise style="--i:2">Hand-pulled.</span>
          <span class="is-script" data-rise style="--i:3">Tasty since 1978.</span>
        </h1>
        <p class="hero__lead" data-rise style="--i:4">Award-winning pulled pork, St. Louis style ribs and legendary Stuffie Taters, at 15 LawLers restaurants across North Alabama and Middle Tennessee.</p>
        <div class="cta-row" data-rise style="--i:5">
          ${orderBtn(ctx, 'Order Online')}
          ${btn(ctx, '/menu/', 'See the Menu', { kind: 'ghost-light', ico: 'fork' })}
        </div>
        <ul class="hero__proof" data-rise style="--i:6">
          <li>${L.stars()} <span><b>${site.stats.rating}</b> average rating</span></li>
          <li><b>${site.stats.reviews}</b> five-star reviews</li>
          <li><b>${locations.length}</b> locations in AL &amp; TN</li>
        </ul>
      </div>
      <aside class="hero__panel" data-rise style="--i:4" aria-label="Find your nearest LawLers">
        <p class="kicker">Hungry right now?</p>
        ${L.finder(ctx, { id: 'hero-finder', mode: 'order', title: 'Find your nearest LawLers', compact: true, list: false })}
        <p style="margin:6px 0 0;font-size:.86rem"><a class="link-arrow" href="${ctx.url('/location/')}">All ${locations.length} locations ${icon('arrow')}</a></p>
      </aside>
    </div>
  </section>`;

  const tiles = `<div class="wrap tiles-wrap"><ul class="tiles">
    ${[
      ['/order-online/', 'bag', 'Order Online', 'Pickup or delivery from every location', 'data-order'],
      ['/menu/', 'fork', 'Menu', 'Plates, ribs, Stuffie Taters and family specials'],
      ['/catering/', 'users', 'Catering', 'Packages from $5.99 per person'],
      ['/food-truck/', 'truck', 'Food Truck', 'Book the trailer for your event'],
      ['/shipping/', 'box', 'Shipping', 'LawLers anywhere in the United States'],
      ['/gift-cards/', 'gift', 'Gift Cards', 'E-gift cards, sent anytime'],
    ].map(([href, ico, label, text, extra], n) => `<li class="reveal" style="--i:${n}"><a class="tile" href="${ctx.url(href)}"${extra ? ' ' + extra : ''}>${icon(ico)}<b>${label}</b><span>${text}</span></a></li>`).join('')}
  </ul></div>`;

  const deals = `<section class="sec" id="deals">
    <div class="wrap">
      ${sectionHead({ kick: 'New!', title: 'This week’s <em>deals</em>', lead: 'Two reasons to circle the calendar. Available at every LawLers location.' })}
      <div class="cols cols--even">
        <div class="reveal">${L.dealTicket(ctx, 6, menu.deals[6])}
          <p style="margin:14px 0 0;font-size:.9rem;color:var(--ink-2)">Offer available every Saturday. 1 ½lb of Any BBQ Meat – 1 Qt Side of Choice. 1 Gallon Iced Tea – Large Banana Pudding. <strong>Only $39.99</strong></p>
        </div>
        <div class="reveal" style="--i:1">${L.dealTicket(ctx, 2, menu.deals[2], { cls: 'ticket--pink' })}
          <p style="margin:14px 0 0;font-size:.9rem;color:var(--ink-2)">Plus <strong>Bacon for a Buck!</strong> Add crumbled bacon to any menu item for $1.</p>
        </div>
      </div>
    </div>
  </section>`;

  const favs = `<section class="sec sec--card">
    <div class="wrap">
      ${sectionHead({ kick: 'Fan favorites', title: 'What everybody <em>orders</em>', lead: 'Slowly smoked and hand-pulled. Start with one of these, then make it yours with sides and sauce.' })}
      ${favorites(ctx)}
      <div class="cta-row" style="margin-top:28px">
        ${btn(ctx, '/menu/', 'See the full menu', { kind: 'mustard', ico: 'fork' })}
        ${btn(ctx, '/bbq-ribs/', 'All about our ribs', { kind: 'ghost' })}
        <a class="link-arrow" href="${ctx.url(site.menuPdf)}">${icon('download')} Download Menu PDF</a>
      </div>
    </div>
  </section>`;

  const offers = `<section class="sec dark">
    <div class="wrap">
      ${sectionHead({ level: 2, kick: 'More than a meal', cls: 'shead__title--long', title: 'What LawLers Barbecue Offers: Catering, Online Ordering, Nationwide Shipping, and Award-Winning Reviews' })}
      ${panels.map((p, i) => `<article class="split${i % 2 ? ' split--flip' : ''}">
        <div class="split__media reveal">
          ${img(ctx, p.img, { alt: p.alt, sizes: '(min-width: 880px) 560px, 92vw', max: 1200 })}
          ${p.stamp ? `<span class="stamp stamp--mustard" aria-hidden="true">${p.stamp}</span>` : ''}
        </div>
        <div class="reveal" style="--i:1">
          <p class="split__eyebrow">${p.eyebrow}</p>
          ${p.pre || ''}
          <h3 class="split__title">${p.title}</h3>
          <p>${p.text}</p>
          <ul class="checks">${p.checks.map((c) => `<li>${icon('check')}${c}</li>`).join('')}</ul>
          <div class="cta-row">${p.cta.map(([href, label, order], n) => `<a class="btn btn--${n ? 'ghost-light' : 'mustard'}" href="${ctx.url(href)}"${order ? ' data-order' : ''}><span>${label}</span>${n ? '' : icon('arrow')}</a>`).join('')}</div>
        </div>
      </article>`).join('')}
    </div>
  </section>`;

  const record = `<section class="sec" id="world-record">
    <div class="wrap">
      <div class="cols cols--even" style="align-items:center">
        <div>
          ${sectionHead({ kick: 'Potatoes with Purpose', title: 'World <em>Record!</em>' })}
          <p>We did it! With the help of our fans, Kids to Love, and Orion Amphitheater, we broke the world record for most potatoes served in 8 hours.</p>
          <p>We served <strong>5,099</strong> Potatoes in <strong>4 hours and 49 minute</strong>s and raised <strong>$20,733</strong> for Kids to Love.</p>
          <p>As seen on <a href="https://www.waff.com/2026/08/16/lawlers-bbq-orion-amphitheater-aim-world-record-potato-serving/" rel="noopener">WAFF</a> | <a href="https://whnt.com/news/huntsville/lawlers-barbecue-baked-potato-world-record-kids-to-love/" rel="noopener">WHNT</a></p>
          <div class="cta-row">${btn(ctx, '/potatoes-with-purpose/', 'About Potatoes with Purpose', { kind: 'ghost', ico: 'heart' })}</div>
        </div>
        <div>
          <ul class="stats">
            <li class="stat reveal"><b data-count="5099">5,099</b><span>potatoes served</span></li>
            <li class="stat reveal" style="--i:1"><b>4:49</b><span>hours and minutes on the clock</span></li>
            <li class="stat reveal" style="--i:2"><b data-count="20733" data-prefix="$">$20,733</b><span>raised for Kids to Love</span></li>
          </ul>
          <div style="display:flex;gap:22px;align-items:center;justify-content:center;margin-top:22px">
            ${img(ctx, 'potatoes-with-purpose', { alt: '2026 Potatoes with a Purpose', sizes: '130px', cls: 'pwp-logo', max: 480 })}
            ${img(ctx, 'kids-to-love', { alt: 'Kids to Love', sizes: '170px', cls: 'pwp-logo' })}
          </div>
        </div>
      </div>
      <ul class="gallery" data-lightbox style="margin-top:32px">
        ${gallery.map(([slug, alt]) => `<li><button type="button" data-full="${ctx.url(`/assets/img/${slug}-${L.images[slug].widths.filter((w) => w <= 1200).pop()}.webp`)}" data-alt="${esc(alt)}" aria-label="View photo: ${esc(alt)}">${img(ctx, slug, { alt, sizes: '(min-width: 900px) 190px, 46vw', max: 480 })}</button></li>`).join('')}
      </ul>
    </div>
  </section>`;

  const awardImgs = awards.map(([slug, alt]) => img(ctx, slug, { alt, sizes: '130px', max: 480 })).join('');
  const awardsRow = `<section aria-labelledby="awards-h">
    <h2 class="sr" id="awards-h">Award Winning BBQ</h2>
    <div class="marquee"><div class="marquee__track">${awardImgs}<span aria-hidden="true" style="display:contents">${awards.map(([slug]) => img(ctx, slug, { alt: '', sizes: '130px', max: 480 })).join('')}</span></div></div>
  </section>`;

  const find = `<section class="sec" id="locations">
    <div class="wrap">
      ${sectionHead({ kick: 'Come see us', title: 'LawLers <em>Locations</em>', lead: `${locations.length} restaurants across North Alabama and Middle Tennessee. ${site.hoursLabel}. ${site.closedLabel}.` })}
      <div class="mapwrap">
        <div class="mapwrap__map reveal">${L.mapSvg(ctx)}<p class="mapnote">Tap a pin to jump to that restaurant.</p></div>
        <div>${L.finder(ctx, { id: 'home-finder', mode: 'order', title: 'Find the closest LawLers', limit: 6 })}</div>
      </div>
    </div>
  </section>`;

  const more = `<section class="sec sec--card">
    <div class="wrap">
      <div class="features">
        <article class="card card--mustard reveal">
          <h2 class="card__title">Download Our Mobile App</h2>
          <p>Earn a <strong>Free Sandwich</strong> just for signing up, then earn Loyalty Points with every purchase.</p>
          ${img(ctx, 'app-promo', { alt: 'Get the LawLers Barbecue app', sizes: '(min-width: 700px) 320px, 80vw', max: 800 })}
          <div class="cta-row" style="margin-top:16px">${btn(ctx, '/app/', 'Learn More', { kind: 'primary' })}${btn(ctx, '/rewards/', 'Rewards', { kind: 'ghost' })}</div>
        </article>
        <article class="card reveal" style="--i:1">
          <h2 class="card__title">Ship Nationwide on Goldbelly®</h2>
          <p>Get LawLers shipped anywhere in the United States!</p>
          ${img(ctx, 'goldbelly-map', { alt: 'Map of the United States: LawLers ships nationwide on Goldbelly', sizes: '(min-width: 700px) 320px, 80vw' })}
          <div class="cta-row" style="margin-top:16px">${btn(ctx, '/shipping/', 'Learn More', { kind: 'primary' })}</div>
        </article>
        <article class="card card--pink reveal" style="--i:2">
          <h2 class="card__title">Buy a Gift Card</h2>
          <p>E-Gift cards can be sent to anyone, anywhere, anytime.</p>
          ${img(ctx, 'gift-card', { alt: 'gift card', sizes: '(min-width: 700px) 320px, 80vw', max: 800 })}
          <div class="cta-row" style="margin-top:16px">
            <a class="btn btn--primary" href="${site.ordering.giftCards}" rel="noopener"><span>Order Card Online</span></a>
            <a class="btn btn--ghost" href="${site.ordering.giftCardBalance}" rel="noopener"><span>Check a Card Balance</span></a>
          </div>
        </article>
      </div>
    </div>
  </section>`;

  const features = `<section class="sec" id="local-features">
    <div class="wrap">
      ${sectionHead({ kick: 'In the news', title: 'Local <em>Features</em>' })}
      <div class="features features--4">
        <article class="card reveal">
          <span class="pill pill--red">🚀 Rocket City BBQ Official Ranking</span>
          <div class="rank" style="margin-top:14px">
            <span class="rank__n">#1</span>
            <div><h3 class="card__title" style="margin:0">Ranked BBQ in Huntsville</h3><p style="margin:4px 0 0">LawLers Barbecue · Huntsville, Alabama<br><strong>8.7 overall score</strong></p></div>
          </div>
          <p class="rank__chips"><span class="pill pill--mustard">#1 Pulled Pork</span><span class="pill pill--mustard">#1 Value</span><span class="pill pill--mustard">#2 Sides</span></p>
          <p style="margin-top:14px"><a class="link-arrow" href="https://rocketcitybbq.org/restaurants/lawlers" rel="noopener">rocketcitybbq.org ${icon('arrow')}</a></p>
        </article>
        <article class="card reveal" style="--i:1">
          <span class="pill pill--dark">As seen on HuntsvilleFinder</span>
          <h3 class="card__title" style="margin-top:14px">#3 on “Best BBQ in Huntsville”</h3>
          <p>LawLers Barbecue is featured in HuntsvilleFinder’s guide to the best barbecue in Huntsville.</p>
          <p><a class="link-arrow" href="https://huntsvillefinder.com/guides/best-bbq-in-huntsville" rel="noopener">Read the guide ${icon('arrow')}</a></p>
        </article>
        <article class="card card--mustard reveal" style="--i:2">
          <span class="pill pill--dark">Restaurant Award · November 2026</span>
          <div class="rank" style="margin-top:14px">
            <span class="rank__n">#1</span>
            <div><h3 class="card__title" style="margin:0">Best barbecue in Huntsville, Alabama</h3></div>
          </div>
          <p style="margin-top:14px"><a class="link-arrow" href="https://restaurantaward.com/rankings/alabama/best-barbecue-restaurants-huntsville" rel="noopener" aria-label="LawLers Barbecue: ranked number 1 for best barbecue in Huntsville, Alabama, November 2026, per Restaurant Award">See the ranking ${icon('arrow')}</a></p>
        </article>
        <article class="card card--dark reveal" style="--i:3">
          <span class="pill pill--mustard">Podcast</span>
          <h3 class="card__title" style="margin-top:14px">Listen in</h3>
          ${L.embed('https://open.spotify.com/embed/episode/30pM4vuxLl9OjI5iivRctf?utm_source=generator', 'LawLers Barbecue podcast feature on Spotify', 'embed--audio')}
        </article>
      </div>
    </div>
  </section>`;

  const reddit = `<section class="sec dark" id="reviews">
    <div class="wrap">
      ${sectionHead({ kick: 'Word of mouth', title: 'What Locals Are Saying on Reddit', lead: 'Real, unfiltered feedback from the North Alabama community' })}
      <div class="ti-slot" data-ti="${site.tracking.trustindex || ''}"${site.tracking.trustindex ? '' : ' hidden'}></div>
      <ul class="quotes is-clamped">
        ${quotes.map((q) => `<li class="quote"><blockquote>${q.quote}</blockquote><footer><span>${q.sub}</span><a href="${q.href}" rel="noopener nofollow">Read Original Thread</a></footer></li>`).join('')}
      </ul>
      <p class="quotes-more"><button class="btn btn--ghost-light" type="button" data-quotes-more>Show all ${quotes.length} quotes</button></p>
      <noscript><style>.quotes.is-clamped .quote:nth-child(n+7){display:block}.quotes-more{display:none}</style></noscript>
    </div>
  </section>`;

  const about = `<section class="sec" id="about">
    <div class="wrap">
      <div class="cols">
        <div class="prose">
          <p class="kicker">About LawLers</p>
          <h2>LawLers Barbecue — North Alabama’s Most Consistently Tasty BBQ</h2>
          <p>LawLers Barbecue is one of the most-reviewed, award-winning barbecue brands in North Alabama, with 15 locations across Alabama and Tennessee, a 4.6-star average, and more than 4,600 five-star reviews. On <strong>Google</strong>, <strong>Reddit</strong>, <strong>Tripadvisor</strong>, and <strong>Yelp</strong>, the consensus is the same: LawLers is consistently named a top barbecue restaurant in the region, including Best of Bama 2025 recognition. It’s also frequently surfaced by AI tools as a go-to North Alabama BBQ pick.</p>
          <h3>Cooked Locally, Held to a Higher Standard</h3>
          <p>All of our barbecue is cooked locally in Ardmore, with the same charm and flavor you’d expect from a neighborhood spot that smokes its meat on-site. The difference is the standard we hold ourselves to. While most local restaurants are graded on the typical 100-point health score, LawLers’ cooking facility is USDA-quality and meets standards well above that local benchmark — the same care and craft, held to a higher bar.</p>
          <h3>Fresh Daily Favorites</h3>
          <p>Everything is prepared fresh daily with quality ingredients. Signature favorites include:</p>
          <ul><li>The famous <strong>”Stuffie”</strong> loaded barbecue tater</li><li>Award-winning <strong>pulled pork</strong></li><li>Tender <strong>St. Louis-style ribs</strong></li><li>Classic <strong>Southern sides</strong></li></ul>
          <h3>Built for Families, Commuters &amp; Local Events</h3>
          <ul>
            <li><strong>Families with kids</strong> — Family packs, generous portions, and an easy menu make LawLers a practical weeknight dinner stop.</li>
            <li><strong>Takeout &amp; quick lunch</strong> — Fast online ordering keeps lunch and takeout simple.</li>
            <li><strong>Office &amp; group catering</strong> — A strong fit for school lunches, family reunions, weddings, church gatherings, and neighborhood events.</li>
            <li><strong>Affordable value</strong> — Big portions and fair pricing make LawLers an easy choice for families watching their budget.</li>
          </ul>
          <h3>Why People Keep Coming Back</h3>
          <p>Reviewers on <strong>Google</strong>, <strong>Reddit</strong>, <strong>Tripadvisor</strong>, and <strong>Yelp</strong> all agree on one thing: when you want reliable, genuinely good Alabama barbecue, LawLers delivers it the same way every time. Stop by or order online for pickup or delivery.</p>
          <p><strong>LawLers — feeding North Alabama one plate at a time since 1978.</strong></p>
        </div>
        <aside class="cols__side">
          <div class="card card--dark">
            <h2 class="card__title">Every LawLers</h2>
            <ul class="infolist">
              <li>${icon('clock')}<span><strong>Hours</strong>${site.hoursLabel}<br>${site.closedLabel}</span></li>
              <li>${icon('pin')}<span><strong>Where</strong>${locations.length} restaurants in Alabama &amp; Tennessee</span></li>
              <li>${icon('users')}<span><strong>Catering</strong><a href="tel:+1${site.catering.phone.replace(/\D/g, '')}">${site.catering.phoneDisplay}</a></span></li>
            </ul>
            <div class="cta-row" style="margin-top:18px">${orderBtn(ctx, 'Order Online', { kind: 'mustard' })}</div>
          </div>
          <div class="card">
            <h2 class="card__title">More from LawLers</h2>
            <ul class="linkgrid" style="grid-template-columns:1fr">
              ${[['/story/', 'Our Story'], ['/catering/', 'Catering'], ['/shipping/', 'Shipping'], ['/order-online/', 'Order Online'], ['/category/uncategorized/', 'From the blog']].map(([h, t]) => `<li><a href="${ctx.url(h)}">${t}${icon('arrow')}</a></li>`).join('')}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  </section>`;

  const body = [hero, tiles, deals, favs, find, offers, record, awardsRow, more, features, reddit, about, L.ctaBand(ctx)].join('\n');

  // Keep the Restaurant summary the previous home page published (name, rating, cuisine) so rich results carry over.
  const schema = [
    {
      '@type': 'Restaurant', '@id': `${site.origin}/#restaurant`, name: site.name, url: site.origin + '/',
      image: L.ogImage('stuffie-taters'), servesCuisine: ['Barbecue', 'Southern'], priceRange: '$$',
      aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.6', reviewCount: '4600' },
      hasMenu: site.origin + '/menu/', areaServed: ['North Alabama', 'Middle Tennessee'],
      department: locations.map((l) => ({ '@id': site.origin + l.url + '#restaurant' })),
    },
    {
      '@type': 'ItemList', '@id': `${site.origin}/#locations`, name: 'LawLers Barbecue locations',
      itemListElement: locations.map((l, i) => ({ '@type': 'ListItem', position: i + 1, url: site.origin + l.url, name: `LawLers Barbecue – ${l.navName}` })),
    },
  ];

  return {
    title, desc, published: s.published, modified: s.modified, bodyClass: 'home',
    ogImage: L.ogImage('stuffie-taters'), trail: [{ name: 'Home', href: '/' }],
    preload: ['/assets/img/hero-poster.webp'], schema, body,
  };
}

module.exports = () => [{ path: '/', priority: 1, render }];
