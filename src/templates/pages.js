// Standalone pages: story, app, rewards, gift cards, shipping, jobs, contact, food truck,
// Potatoes with Purpose, legal pages and the 404. Copy comes from src/content/pages/.
const L = require('./lib');
const tiers = require('../data/rewards');
const { site, locations, esc, attr, icon, img, btn, orderBtn, tel, sectionHead } = L;

const HOME = { name: 'Home', href: '/' };
const dropFirst = (html, re) => html.replace(re, '');
const awards = ['badge-best-of-bama', 'badge-5-star-reviews', 'badge-100-dishes', 'badge-best-bbq-north-al', 'badge-bbq-trail', 'badge-culinary-business', 'badge-tripadvisor'];
const awardAlt = { 'badge-best-of-bama': 'Best of Bama 2026 Award', 'badge-5-star-reviews': '4600 5 star reviews', 'badge-100-dishes': '100 Dishes to Eat in Alabama Before You Die', 'badge-best-bbq-north-al': 'Best BBQ in North Alabama', 'badge-bbq-trail': 'Alabama BBQ Trail', 'badge-culinary-business': 'Culinary business award', 'badge-tripadvisor': 'Tripadvisor award' };

const appBadges = (ctx) => `<div class="storebadges">
  <a href="${site.app.ios}" rel="noopener" aria-label="Download the LawLers app on the Apple App Store">${img(ctx, 'badge-app-store', { alt: 'Download on the App Store', sizes: '170px' })}</a>
  <a href="${site.app.android}" rel="noopener" aria-label="Get the LawLers app on Google Play">${img(ctx, 'badge-google-play', { alt: 'Get it on Google Play', sizes: '170px' })}</a>
</div>`;

function tiersBlock() {
  return `<div data-points>
    <label style="display:block;font-weight:800;margin-bottom:4px" for="pts">How many points do you have? <output data-points-out style="color:var(--red)">150 points</output></label>
    <input id="pts" type="range" min="0" max="300" step="25" value="150">
    <div class="tiers" style="margin-top:14px">
      ${tiers.map((t) => `<div class="tier" data-pts="${t.pts}"><b>${t.pts}<small>points</small></b><p>${t.items.map(esc).join(' · ')}</p></div>`).join('')}
    </div>
  </div>`;
}

// ------------------------------------------------------------------ /story/
function story(ctx) {
  const s = L.seo('story', { desc: 'The LawLers Barbecue story: an open pit smoker and a humble dream in the Tennessee Valley in 1978, and the old-fashioned recipes and tickled pink service that followed.' });
  const trail = [HOME, { name: 'Our Story', href: '/story/' }];
  const copy = dropFirst(ctx.content('pages/story'), /^[\s\S]*?<h2>The LawLers Story<\/h2>/);
  const body = `${L.pageHero(ctx, { title: 'The LawLers <em>Story</em>', kick: 'Since 1978', trail, image: 'pork-butt-flag', imageAlt: 'A smoked pork butt with a LawLers flag', lead: 'Patience, passion and the transformative power of smoke and time.' })}
  <section class="sec">
    <div class="wrap cols">
      <div class="prose" style="font-size:1.1rem">${copy}
        <div class="cta-row">${orderBtn(ctx, 'Who’s ready for some barbecue?')}${btn(ctx, '/location/', 'Find a Location', { kind: 'ghost', ico: 'pin' })}</div>
      </div>
      <aside class="cols__side">
        <ul class="stats" style="grid-template-columns:1fr 1fr">
          <li class="stat reveal"><b>1978</b><span>Our story began in the heart of the Tennessee Valley</span></li>
          <li class="stat reveal" style="--i:1"><b>${locations.length}</b><span>locations across Alabama &amp; Tennessee</span></li>
          <li class="stat reveal" style="--i:2"><b>${site.stats.rating}★</b><span>average rating</span></li>
          <li class="stat reveal" style="--i:3"><b>${site.stats.reviews}</b><span>five-star reviews</span></li>
        </ul>
        <div class="card card--pink"><p class="kicker" style="color:var(--ink)">Tickled pink</p><p style="margin:0;font-weight:600">We exist to bring people together, connect with our communities and treat everyone like family.</p></div>
      </aside>
    </div>
  </section>
  <section class="sec sec--card">
    <div class="wrap">
      ${sectionHead({ kick: 'Along the way', title: 'Award Winning <em>BBQ</em>', align: 'center' })}
      <ul class="badges">${awards.map((a) => `<li>${img(ctx, a, { alt: awardAlt[a], sizes: '150px', max: 480 })}</li>`).join('')}</ul>
    </div>
  </section>
  ${L.ctaBand(ctx, { title: 'Come hungry', text: 'We hope you enjoy our Southern specialties as much as we enjoy preparing them for you!' })}`;
  return { ...s, trail, navCurrent: '/story/', ogImage: L.ogImage('pork-butt-flag'), ogType: 'article', body, schema: [{ '@type': 'AboutPage', '@id': `${site.origin}/story/#about`, url: `${site.origin}/story/`, name: 'The LawLers Story', about: { '@id': L.orgId } }] };
}

// ------------------------------------------------------------------ /app/
function app(ctx) {
  const s = L.seo('app', { desc: 'Download the LawLers Barbecue app to order ahead for takeout or delivery, earn Loyalty Points on every purchase and get a free sandwich just for signing up.' });
  const trail = [HOME, { name: 'App & Rewards', href: '/app/' }];
  const body = `${L.pageHero(ctx, {
    title: 'LawLers <em>App</em>', kick: 'Order ahead. Earn free food.', trail,
    lead: 'Earn a <strong>Free Sandwich</strong> just for signing up, then earn points with every purchase.',
    actions: appBadges(ctx),
  })}
  <section class="sec">
    <div class="wrap cols cols--even" style="align-items:center">
      <div class="prose">
        <p>We’re thrilled to announce the launch of our new LawLers Rewards Program. You will now start earning points with every purchase to be redeemed for your all your favorite menu items. As part of our new program, we’ve created a new online ordering mobile app which makes it even easier for you to order for takeout or delivery. You can also make an account with the website, no download necessary.</p>
        <p>Our new app is quick to set up, and easy to use. It’s as easy as 1-2-3.</p>
      </div>
      <div class="phones">
        ${img(ctx, 'app-screen-home', { alt: 'The LawLers Barbecue app home screen', sizes: '240px', max: 480 })}
        ${img(ctx, 'app-screen-loyalty', { alt: 'Loyalty points in the LawLers Barbecue app', sizes: '240px', max: 480 })}
      </div>
    </div>
    <div class="wrap" style="margin-top:clamp(40px,6vw,72px)">
      <ol class="steps">
        <li class="step reveal"><h3>Step 1</h3><p>Download the LawLers app on either <a href="${site.app.android}" rel="noopener">Google Play</a> or the <a href="${site.app.ios}" rel="noopener">Apple App Store</a></p></li>
        <li class="step reveal" style="--i:1"><h3>Step 2</h3><p>Place orders within the app</p></li>
        <li class="step reveal" style="--i:2"><h3>Step 3</h3><p>Earn and redeem points directly in the app</p></li>
      </ol>
    </div>
  </section>
  <section class="sec sec--card" id="rewards">
    <div class="wrap cols cols--even">
      <div class="prose">
        <p class="kicker">LawLers Rewards</p>
        <h2>How To Earn Points &amp; Get FREE Food</h2>
        <p>Earn a <strong>Free Sandwich</strong> just for signing up! It will show up on your homepage of the app, as well as your messaging inbox.</p>
        <p>Every purchase you make earns <strong>Loyalty Points</strong> that are redeemable for in-store and online purchases.</p>
        <p>The more points you earn, the more rewards you can redeem!</p>
        <p>You can now order <strong>Catering</strong> from any of our locations right inside the app.</p>
        <p><strong>Past Orders</strong> allow you reorder your favorites with just one click!</p>
        ${appBadges(ctx)}
        <p style="margin-top:18px">${img(ctx, 'app-promo', { alt: 'Get the LawLers Barbecue app', sizes: '(min-width: 960px) 420px, 80vw', max: 800 })}</p>
      </div>
      <div>
        <h2 class="shead__title" style="font-size:clamp(1.8rem,4vw,2.6rem);margin-bottom:14px">What your points get you</h2>
        ${tiersBlock()}
        <p style="margin-top:14px"><a class="link-arrow" href="${ctx.url('/rewards/')}">Rewards chart ${icon('arrow')}</a></p>
      </div>
    </div>
  </section>
  ${L.ctaBand(ctx, { title: 'No download necessary', text: 'You can also make an account and order on the website.' })}`;
  return {
    ...s, trail, navCurrent: '/app/', ogImage: L.ogImage('app-promo'), body,
    schema: [{ '@type': 'MobileApplication', name: 'LawLers Barbecue', operatingSystem: 'iOS, Android', applicationCategory: 'FoodApplication', installUrl: site.app.ios, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, publisher: { '@id': L.orgId } }],
  };
}

// ------------------------------------------------------------------ /rewards/
function rewards(ctx) {
  const s = L.seo('rewards', { desc: 'LawLers Rewards: see how many points you need for a free BBQ sandwich, Stuffie Tater, ribs and more, and start earning in the LawLers Barbecue app.' });
  const trail = [HOME, { name: 'App & Rewards', href: '/app/' }, { name: 'Rewards', href: '/rewards/' }];
  const body = `${L.pageHero(ctx, {
    title: 'LawLers <em>Rewards</em>', kick: 'Points for barbecue', trail, cls: 'phero--slim',
    lead: 'Every purchase you make earns Loyalty Points that are redeemable for in-store and online purchases.', actions: appBadges(ctx),
  })}
  <section class="sec">
    <div class="wrap cols">
      <div>
        ${sectionHead({ kick: 'Redeem', title: 'What your points <em>get you</em>', lead: 'Slide to your points balance to see what you can redeem today.' })}
        ${tiersBlock()}
        <p style="margin-top:22px">${img(ctx, 'rewards-points', { alt: 'LawLers Rewards points chart', sizes: '(min-width: 960px) 700px, 92vw' })}</p>
        <p style="font-size:.86rem;color:var(--ink-2)">Rewards are managed in the LawLers app, which always shows your current balance and the rewards available to you.</p>
      </div>
      <aside class="cols__side">
        <div class="card card--mustard">
          <h2 class="card__title">New here?</h2>
          <p>Earn a <strong>Free Sandwich</strong> just for signing up! It will show up on your homepage of the app, as well as your messaging inbox.</p>
          <div class="cta-row">${btn(ctx, '/app/', 'How the app works', { kind: 'primary', size: 'sm' })}</div>
        </div>
      </aside>
    </div>
  </section>
  ${L.ctaBand(ctx)}`;
  return { ...s, trail, navCurrent: '/app/', ogImage: L.ogImage('app-promo'), body };
}

// ------------------------------------------------------------------ /gift-cards/
function giftCards(ctx) {
  const s = L.seo('gift-cards', { desc: 'LawLers Barbecue gift cards. Buy an e-gift card online and send it to anyone, anywhere, anytime, or check the balance on a card you already have.' });
  const trail = [HOME, { name: 'Gift Cards', href: '/gift-cards/' }];
  const body = `${L.pageHero(ctx, { title: 'Gift <em>Cards</em>', kick: 'Give the gift of barbecue', trail, cls: 'phero--slim' })}
  <section class="sec">
    <div class="wrap cols cols--even" style="align-items:center">
      <div class="prose">
        <p style="font-size:1.15rem">Whether you want to brighten someone’s day, say thanks for a job well done or find the perfect gift for that special someone in your life, nothing says it better than a gift card from LawLers.</p>
        <p>E-Gift cards are now available for purchase online and can be sent to anyone, anywhere, anytime! Rather purchase a physical gift card card? Just visit any one of our locations, and a team member will gladly load a new card, check a balance on an existing card, or redeem a card for purchase.</p>
        <h2>I want to…</h2>
        <div class="cta-row">
          <a class="btn btn--primary" href="${site.ordering.giftCardBuy}" rel="noopener">${icon('gift')}<span>Buy a Card</span></a>
          <a class="btn btn--mustard" href="${site.ordering.giftCardBalance}" rel="noopener"><span>Check Balance</span></a>
          ${btn(ctx, '/app/', 'Download App', { kind: 'ghost' })}
        </div>
      </div>
      <div class="reveal" style="max-width:480px;margin-inline:auto;transform:rotate(2deg)">${img(ctx, 'gift-card', { alt: 'gift card', sizes: '(min-width: 960px) 480px, 80vw', max: 1200, lazy: false })}</div>
    </div>
  </section>
  <section class="sec sec--card">
    <div class="wrap">
      ${sectionHead({ kick: 'Buying in person?', title: 'Find a <em>LawLers</em>' })}
      ${L.finder(ctx, { id: 'gift-finder', mode: 'visit', title: 'Find the closest location', limit: 6 })}
    </div>
  </section>`;
  return { ...s, trail, navCurrent: '/gift-cards/', ogImage: L.ogImage('gift-card'), body };
}

// ------------------------------------------------------------------ /shipping/
function shipping(ctx) {
  const s = L.seo('shipping', { desc: 'Too far to visit? LawLers Barbecue ships nationwide on Goldbelly®, so you can get Alabama barbecue delivered anywhere in the United States.' });
  const trail = [HOME, { name: 'Shipping', href: '/shipping/' }];
  const body = `${L.pageHero(ctx, {
    title: 'Shipping With <em>Goldbelly®</em>', kick: 'Ship nationwide', trail, image: 'stuffies-and-ribs', imageAlt: 'bbq potatoes and ribs',
    lead: 'Do you live too far to visit any of our Alabama or Tennessee LawLers Barbecue locations? Don’t worry, we can now ship your BBQ cravings anywhere across the country!',
    actions: `<a class="btn btn--primary" href="${attr(site.ordering.goldbelly)}" rel="noopener">${icon('box')}<span>Ship LawLers to My House</span></a>`,
  })}
  <section class="sec" id="faq">
    <div class="wrap cols cols--even" style="align-items:center">
      <div class="prose">
        <h2>I want to…</h2>
        <div class="cta-row"><a class="btn btn--primary" href="${attr(site.ordering.goldbelly)}" rel="noopener">${icon('box')}<span>Ship LawLers to My House</span></a></div>
        <h3>Ship Nationwide on Goldbelly®</h3>
        <p>Click the button above to order online.</p>
        <p>Local? <a href="${ctx.url('/order-online/')}" data-order>ORDER ONLINE</a> at one of our locations near you.</p>
      </div>
      <div class="reveal" style="max-width:460px;margin-inline:auto">${img(ctx, 'goldbelly-map', { alt: 'Map of the United States: LawLers ships nationwide on Goldbelly', sizes: '(min-width: 960px) 460px, 80vw' })}</div>
    </div>
  </section>
  <section class="sec dark">
    <div class="wrap">
      ${sectionHead({ kick: 'Unboxing', title: 'Watch a happy customer…', lead: 'Watch Tami prep and eat her Goldbelly® delivery of LawLers!' })}
      <div style="max-width:880px">${L.embed('https://www.youtube.com/embed/2R0YzxjHkr4?playsinline=1', 'Tami preps and eats her Goldbelly delivery of LawLers Barbecue')}</div>
    </div>
  </section>
  ${L.ctaBand(ctx, { title: 'Closer than you think?', text: `${locations.length} LawLers locations across North Alabama and Middle Tennessee.` })}`;
  return { ...s, trail, navCurrent: '/shipping/', ogImage: L.ogImage('stuffies-and-ribs'), body, preload: ['/assets/img/stuffies-and-ribs-800.webp'] };
}

// ------------------------------------------------------------------ /jobs/
function jobs(ctx) {
  const s = L.seo('jobs');
  const trail = [HOME, { name: 'Jobs', href: '/jobs/' }];
  const values = [['T', 'Treat Everyone with Respect'], ['A', 'Act with Accountability'], ['S', 'Serve Selflessly'], ['T', 'Teach and Coach Constantly'], ['Y', 'You Will Be Successful']];
  const body = `${L.pageHero(ctx, {
    title: 'Join The LawLers <em>Team</em>', kick: 'I want Sundays off!', trail,
    lead: 'No late nights, no early mornings…and wait for it…no Sundays!',
    actions: `<a class="btn btn--primary" href="${site.jobs.apply}" rel="noopener">${icon('arrow')}<span>Fill Out Initial Application</span></a><a class="btn btn--ghost-light" href="#openings"><span>See open positions</span></a>`,
  })}
  <section class="sec">
    <div class="wrap cols cols--even">
      <div class="prose">
        <h2>WHY SHOULD I WORK AT LAWLERS?</h2>
        <p>At LawLers Barbecue, we believe there’s honor in service. We exist to bring people together, create memories and connect with our communities by nourishing appetites and aspirations alike!</p>
        <p>We are driven by a set of core values that guide our decision-making, provide us with purpose, and serve as a reminder that “<em>whatever we do, we work at it with all our heart…</em>” Col 3:23.</p>
        <p>Our core values are summarized in one simple word: TASTY. <strong><em>We believe </em></strong>that when you:</p>
        <ul class="tasty">${values.map(([l, t], i) => `<li class="reveal" style="--i:${i}"><b>${l}</b>${t}</li>`).join('')}</ul>
        <p>If you enjoy working with great people, embrace the charm of genuine hospitality – and just love great barbecue – then you need to connect with us!</p>
      </div>
      <div class="prose">
        <h2>WHAT CAN LAWLERS OFFER ME?</h2>
        <p>We believe we have the best restaurant team in all of Alabama and Tennessee. Period. We offer some of the best work-life balance you’ll find in the industry: no late nights, no early mornings…and wait for it…no Sundays!</p>
        <p>We’re competitive with our pay, offer paid vacation for team members working 32 hours or more per week, provide quarterly performance bonuses for managers, offer free shift meals, health insurance benefits, and participation in our company-sponsored 401(k) plan*.</p>
        <h2>HOW CAN I APPLY?</h2>
        <p>It’s as easy as 1-2-3.</p>
        <ol><li>Click below to view all of our available opportunities.</li><li>Select a store that’s most convenient for you.</li><li>Submit your application.</li></ol>
        <p>We review applications daily. One of our hiring managers will follow through with you to schedule an interview. Easy.</p>
        <p><small>*for eligible team members</small></p>
        <div class="cta-row"><a class="btn btn--primary" href="${site.jobs.apply}" rel="noopener"><span>Fill Out Initial Application</span></a></div>
      </div>
    </div>
  </section>
  <section class="sec sec--card" id="openings">
    <div class="wrap">
      ${sectionHead({ kick: 'Now hiring', title: 'I want <em>Sundays Off!</em>', lead: 'Browse every open position and apply online.' })}
      ${L.embed(site.jobs.board, 'LawLers Barbecue job openings', 'embed--tall')}
      <p style="margin-top:14px">Trouble seeing the list? <a href="${site.jobs.board}" rel="noopener">Open the LawLers job board in a new page</a>.</p>
    </div>
  </section>`;
  return { ...s, trail, navCurrent: '/jobs/', body };
}

// ------------------------------------------------------------------ /contact/
function contact(ctx) {
  const s = L.seo('contact');
  const trail = [HOME, { name: 'Contact', href: '/contact/' }];
  const cater = site.catering.phone.replace(/\D/g, '');
  const form = site.contactFormEndpoint ? `<section class="sec sec--card" id="message">
    <div class="wrap" style="max-width:820px">
      ${sectionHead({ kick: 'Write to us', title: 'Send a <em>message</em>' })}
      <form class="form" action="${attr(site.contactFormEndpoint)}" method="post">
        <div class="form__row"><label>Name<input name="name" autocomplete="name" required></label><label>Email<input type="email" name="email" autocomplete="email" required></label></div>
        <div class="form__row"><label>Phone<input type="tel" name="phone" autocomplete="tel"></label><label>Location<select name="location"><option value="">Not about one location</option>${locations.map((l) => `<option>${esc(l.navName)}</option>`).join('')}</select></label></div>
        <label>Message<textarea name="message" required></textarea></label>
        <div><button class="btn btn--primary" type="submit">Send message</button></div>
      </form>
    </div>
  </section>` : '';
  const body = `${L.pageHero(ctx, { title: 'Contact <em>Us</em>', kick: 'We’d love to hear from you', trail, cls: 'phero--slim', lead: 'Tell us what you need and we’ll point you to the right people.' })}
  <section class="sec sec--tight">
    <div class="wrap">
      <ul class="ways" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr))">
        <li class="way reveal">${icon('pin')}<h2>A restaurant</h2><p>Questions about an order, hours or today’s menu? Your LawLers can help fastest.</p><a class="btn btn--primary btn--sm" href="#locations">Contact a location</a></li>
        <li class="way reveal" style="--i:1">${icon('users')}<h2>Catering</h2><p>Contact the Catering Manager with any catering questions.</p><div class="cta-row"><a class="btn btn--primary btn--sm" href="tel:+1${cater}">${site.catering.phoneDisplay}</a><a class="btn btn--ghost btn--sm" href="mailto:${site.catering.email}">Email</a></div></li>
        <li class="way reveal" style="--i:2">${icon('truck')}<h2>Food truck</h2><p>Reserve the trailer for a special occasion or event.</p><div class="cta-row"><a class="btn btn--primary btn--sm" href="${tel(site.foodTruck.phone)}">${site.foodTruck.phoneDisplay}</a><a class="btn btn--ghost btn--sm" href="mailto:${site.foodTruck.email}">Email</a></div></li>
        <li class="way reveal" style="--i:3">${icon('gift')}<h2>Gift cards</h2><p>Buy a card online or check the balance on one you already have.</p><div class="cta-row"><a class="btn btn--primary btn--sm" href="${site.ordering.giftCards}" rel="noopener">Order Card Online</a><a class="btn btn--ghost btn--sm" href="${site.ordering.giftCardBalance}" rel="noopener">Check a Card Balance</a></div></li>
        <li class="way reveal" style="--i:4">${icon('heart')}<h2>Jobs</h2><p>Want to work with us? No late nights, no early mornings, no Sundays.</p>${btn(ctx, '/jobs/', 'Join the team', { kind: 'primary', size: 'sm' })}</li>
        <li class="way reveal" style="--i:5">${icon('facebook')}<h2>Say hello</h2><p>Follow along and message us on social media.</p><div class="cta-row"><a class="btn btn--primary btn--sm" href="${site.social.facebook}" rel="noopener">Facebook</a><a class="btn btn--ghost btn--sm" href="${site.social.instagram}" rel="noopener">Instagram</a></div></li>
      </ul>
    </div>
  </section>
  ${form}
  <section class="sec" id="locations">
    <div class="wrap">
      ${sectionHead({ kick: 'Call or visit', title: 'Contact a <em>Location</em>', lead: `${site.hoursLabel}. ${site.closedLabel}.` })}
      <div class="mapwrap">
        <div class="mapwrap__map">${L.mapSvg(ctx)}<p class="mapnote">Get map directions from any restaurant card.</p></div>
        <div>${L.finder(ctx, { id: 'contact-finder', mode: 'visit', title: 'Find your LawLers', limit: 6 })}</div>
      </div>
    </div>
  </section>`;
  return {
    ...s, trail, navCurrent: '/contact/', body,
    schema: [{ '@type': 'ContactPage', '@id': `${site.origin}/contact/#contact`, url: `${site.origin}/contact/`, name: 'Contact LawLers Barbecue', about: { '@id': L.orgId } }],
  };
}

// ------------------------------------------------------------------ /food-truck/
function foodTruck(ctx) {
  const s = L.seo('food-truck');
  const trail = [HOME, { name: 'Food Truck', href: '/food-truck/' }];
  let copy = dropFirst(ctx.content('pages/food-truck'), /^\s*<h2>LawLers Food Truck<\/h2>/);
  // "Q: … / A: …" paragraphs become an accordion (and FAQ markup).
  const faqs = [];
  copy = copy.replace(/<p><strong>Q: (.*?)<\/strong><\/p>\s*<p>A: ([\s\S]*?)<\/p>/g, (m, q, a) => {
    faqs.push({ q: q.replace(/<[^>]+>/g, ''), a: [a.replace(/<[^>]+>/g, '')] });
    return `<details class="acc"><summary><span>${q}</span>${icon('chev')}</summary><div class="acc__body"><p>${a}</p></div></details>`;
  });
  if (faqs.length < 3) ctx.warn('food truck FAQ not found in copy');
  const body = `${L.pageHero(ctx, {
    title: 'LawLers <em>Food Truck</em>', kick: 'Tasty on the move!', trail, image: 'food-truck-trailer', imageAlt: 'The LawLers Barbecue food truck trailer',
    lead: 'Our mobile trailer is available for parties and events of any size.',
    actions: `<a class="btn btn--primary" href="${tel(site.foodTruck.phone)}">${icon('phone')}<span>${site.foodTruck.phoneDisplay}</span></a><a class="btn btn--mustard" href="mailto:${site.foodTruck.email}">${icon('mail')}<span>Email us</span></a>`,
  })}
  <section class="sec">
    <div class="wrap cols">
      <div class="prose">${copy}</div>
      <aside class="cols__side">
        <div class="card card--dark">
          <h2 class="card__title">Reserve the trailer</h2>
          <ul class="infolist">
            <li>${icon('phone')}<span><strong>Call</strong><a href="${tel(site.foodTruck.phone)}">${site.foodTruck.phoneDisplay}</a></span></li>
            <li>${icon('mail')}<span><strong>Email</strong><a href="mailto:${site.foodTruck.email}">${site.foodTruck.email}</a></span></li>
            <li>${icon('facebook')}<span><strong>Where we’ll be</strong><a href="${site.social.facebook}" rel="noopener">Follow us on Facebook</a></span></li>
          </ul>
        </div>
        <div class="card card--mustard"><p style="margin:0;font-weight:600">Please note that <strong>only credit cards will be accepted</strong> while we vend in public areas. We offer more payment flexibility for private events.</p></div>
        <div class="card">
          <h2 class="card__title">Not a truck kind of party?</h2>
          <p>Catering packages start at $5.99 per person for pickup or delivery.</p>
          <div class="cta-row">${btn(ctx, '/catering/', 'Catering', { kind: 'primary', size: 'sm' })}</div>
        </div>
      </aside>
    </div>
  </section>
  ${L.ctaBand(ctx, {
    title: 'Book the LawLers food truck', text: 'Let LawLers Barbecue make your next event a sizzling success.',
    primary: `<a class="btn btn--mustard" href="${tel(site.foodTruck.phone)}">${icon('phone')}<span>${site.foodTruck.phoneDisplay}</span></a>`,
    extra: `<a class="btn btn--ghost-light" href="mailto:${site.foodTruck.email}">${icon('mail')}<span>Email</span></a>`,
  })}`;
  return {
    ...s, trail, navCurrent: '/food-truck/', ogImage: L.ogImage('food-truck-trailer'), body, preload: ['/assets/img/food-truck-trailer-800.webp'],
    schema: [L.faqNode(`${site.origin}/food-truck/`, faqs), { '@type': 'Service', name: 'LawLers Barbecue Food Truck Catering', serviceType: 'Food truck catering', provider: { '@id': L.orgId }, areaServed: 'North Alabama', url: `${site.origin}/food-truck/` }],
  };
}

// ------------------------------------------------------------------ /potatoes-with-purpose/
function pwp(ctx) {
  const s = L.seo('potatoes-with-purpose', { desc: 'Potatoes With Purpose 2026: LawLers Barbecue and the Orion Amphitheater set out to break a world record for loaded potatoes served, raising money for Kids to Love.' });
  const trail = [HOME, { name: 'Potatoes With Purpose', href: '/potatoes-with-purpose/' }];
  const copy = dropFirst(ctx.content('pages/potatoes-with-purpose'), /^\s*<h2>2026 Potatoes With Purpose<\/h2>\s*<figure[\s\S]*?<\/figure>/);
  const body = `${L.pageHero(ctx, { title: '2026 Potatoes With <em>Purpose</em>', kick: 'Come for the potato. Stay for the purpose!', trail, image: 'pwp-celebration', imageAlt: 'The crowd celebrating the new world record at Potatoes with Purpose' })}
  <section class="sec">
    <div class="wrap cols cols--even">
      <div>
        <div class="card card--mustard" style="margin-bottom:26px">
          <p class="kicker" style="color:var(--red-d)">World Record!</p>
          <p style="margin:0;font-weight:600">We did it! With the help of our fans, Kids to Love, and Orion Amphitheater, we broke the world record for most potatoes served in 8 hours. We served <strong>5,099</strong> Potatoes in <strong>4 hours and 49 minutes</strong> and raised <strong>$20,733</strong> for Kids to Love.</p>
        </div>
        <div class="prose">${copy}
          <div class="cta-row"><a class="btn btn--primary" href="https://kidstolove.org/donate/" rel="noopener">${icon('heart')}<span>Donate to Kids to Love</span></a>${btn(ctx, '/pwp-terms/', 'Sweepstakes rules', { kind: 'ghost' })}</div>
        </div>
      </div>
      <div>
        <div class="reveal" style="max-width:440px;margin-inline:auto">${img(ctx, 'potatoes-with-purpose', { alt: '2026 Potatoes with a Purpose', sizes: '(min-width: 960px) 440px, 80vw' })}</div>
        <ul class="stats" style="margin-top:24px">
          <li class="stat"><b data-count="5099">5,099</b><span>potatoes served</span></li>
          <li class="stat"><b data-count="20733" data-prefix="$">$20,733</b><span>raised for Kids to Love</span></li>
        </ul>
      </div>
    </div>
  </section>`;
  return { ...s, trail, ogImage: L.ogImage('pwp-celebration'), body };
}

// ------------------------------------------------------------------ plain copy pages
function plain(slug, h1, { kick = '', desc, name = h1, noCta = false } = {}) {
  return {
    path: `/${slug}/`, priority: 0.3,
    render(ctx) {
      const s = L.seo(slug, { desc });
      const trail = [HOME, { name, href: `/${slug}/` }];
      const body = `${L.pageHero(ctx, { title: h1, kick, trail, cls: 'phero--slim' })}
      <section class="sec"><div class="wrap"><div class="prose">${ctx.content('pages/' + slug)}</div></div></section>
      ${noCta ? '' : L.ctaBand(ctx)}`;
      return { ...s, trail, body };
    },
  };
}

// ------------------------------------------------------------------ 404
function notFound(ctx) {
  const body = `<section class="oops"><div class="wrap">
    <p class="oops__n">404</p>
    <h1 class="shead__title">This plate came back empty</h1>
    <p class="shead__lead" style="margin-inline:auto">We couldn’t find that page. The good stuff is all still here.</p>
    <div class="cta-row">${orderBtn(ctx, 'Order Online')}${btn(ctx, '/menu/', 'Menu', { kind: 'mustard', ico: 'fork' })}${btn(ctx, '/location/', 'Locations', { kind: 'ghost', ico: 'pin' })}${btn(ctx, '/', 'Home', { kind: 'ghost' })}</div>
  </div></section>`;
  return { title: 'Page not found - LawLers Barbecue', noindex: true, trail: [HOME], body, canonical: '/' };
}

module.exports = () => [
  { path: '/story/', priority: 0.6, render: story },
  { path: '/app/', priority: 0.6, render: app },
  { path: '/rewards/', priority: 0.4, render: rewards },
  { path: '/gift-cards/', priority: 0.5, render: giftCards },
  { path: '/shipping/', priority: 0.6, render: shipping },
  { path: '/jobs/', priority: 0.6, render: jobs },
  { path: '/contact/', priority: 0.6, render: contact },
  { path: '/food-truck/', priority: 0.7, render: foodTruck },
  { path: '/potatoes-with-purpose/', priority: 0.5, render: pwp },
  plain('pwp-terms', 'Pose With Purpose Sweepstakes <em>Official Rules</em>', { name: 'PWP Terms', desc: 'Official rules for the LawLers Barbecue “Pose With Purpose” sweepstakes.', noCta: true }),
  plain('privacy', 'Privacy <em>Policy</em>', { name: 'Privacy Policy', desc: 'The LawLers Barbecue website privacy policy: what information we collect and how it is used.', noCta: true }),
  plain('discover', 'Discover', { kick: 'Around North Alabama', desc: 'Discover more around Huntsville and North Alabama: things to do and local businesses recommended by LawLers Barbecue.' }),
  { path: '/404.html', file: '404.html', absolute: true, render: notFound },
];
