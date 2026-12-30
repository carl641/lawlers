// Page shell: <head>, header, footer, order sheet, mobile action bar, analytics.
const L = require('./lib');
const { site, locations, esc, attr, icon, json } = L;

function head(ctx, page) {
  const url = site.origin + (page.canonical || page.path);
  const og = page.ogImage || L.ogImage('catering-spread');
  const graph = [...L.baseGraph(page), ...(page.schema || [])];
  const t = site.tracking;
  return `<!doctype html>
<html lang="en-US" data-base="${ctx.prefix}">
<head>
<meta charset="utf-8">
<script>document.documentElement.className+=' js'</script>
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(page.title)}</title>
${page.desc ? `<meta name="description" content="${attr(page.desc)}">` : ''}
<meta name="robots" content="${page.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'}">
<link rel="canonical" href="${attr(url)}">
<meta name="theme-color" content="#16110e">
<meta property="og:locale" content="en_US">
<meta property="og:type" content="${page.ogType || 'website'}">
<meta property="og:site_name" content="${attr(site.name)}">
<meta property="og:title" content="${attr(page.ogTitle || page.title)}">
${page.ogDesc || page.desc ? `<meta property="og:description" content="${attr(page.ogDesc || page.desc)}">` : ''}
<meta property="og:url" content="${attr(url)}">
<meta property="og:image" content="${attr(og)}">
${page.published ? `<meta property="article:published_time" content="${attr(page.published)}">` : ''}
${page.modified ? `<meta property="article:modified_time" content="${attr(page.modified)}">` : ''}
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${ctx.url('/favicon.ico')}" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="${ctx.url('/favicon-32.png')}">
<link rel="icon" type="image/png" sizes="192x192" href="${ctx.url('/favicon-192.png')}">
<link rel="apple-touch-icon" href="${ctx.url('/apple-touch-icon.png')}">
<link rel="preload" href="${ctx.url('/assets/fonts/rokkitt-var.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${ctx.url('/assets/fonts/librefranklin-var.woff2')}" as="font" type="font/woff2" crossorigin>
<style>${ctx.fontFaces}</style>
<link rel="stylesheet" href="${ctx.asset('css/site.css')}">
${(page.preload || []).map((p) => `<link rel="preload" as="image" href="${attr(ctx.url(p))}" fetchpriority="high">`).join('\n')}
<script type="application/ld+json">${json({ '@context': 'https://schema.org', '@graph': graph })}</script>
${!ctx.preview && t.ga4 && t.ga4.length ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${t.ga4[0]}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());${t.ga4.map((id) => `gtag('config','${id}');`).join('')}</script>` : ''}
</head>`;
}

function header(ctx, page) {
  const cur = (href) => (page.navCurrent === href || page.path === href ? ' aria-current="page"' : '');
  return `<a class="skip" href="#main">Skip to content</a>
<div class="topbar">
  <div class="wrap topbar__in">
    <button class="mystore" type="button" data-mystore data-order-open aria-haspopup="dialog">
      ${icon('pin')}<span data-mystore-label>Find your LawLers</span><span class="mystore__status" data-mystore-status></span>
    </button>
    <p class="topbar__deal" data-deal-line hidden></p>
    <ul class="topbar__links">
      <li><a href="${ctx.url('/gift-cards/')}">Gift Cards</a></li>
      <li><a href="${ctx.url('/app/')}">App &amp; Rewards</a></li>
      <li><a href="${ctx.url('/jobs/')}">Jobs</a></li>
    </ul>
  </div>
</div>
<header class="site-header" data-header>
  <div class="wrap site-header__in">
    <a class="logo" href="${ctx.url('/')}" aria-label="LawLers Barbecue home">
      <img src="${ctx.url('/assets/img/logo-240.webp')}" srcset="${ctx.url('/assets/img/logo-240.webp')} 240w, ${ctx.url('/assets/img/logo-480.webp')} 480w" sizes="140px" width="572" height="321" alt="LawLers Barbecue">
    </a>
    <nav class="nav" aria-label="Main">
      <ul>
        ${site.nav.map((n) => `<li><a href="${ctx.url(n.href)}"${cur(n.href)}>${esc(n.label)}</a></li>`).join('')}
        <li class="nav__more">
          <button type="button" aria-expanded="false" aria-controls="nav-more" data-more>More ${icon('chev')}</button>
          <ul id="nav-more" class="nav__drop">
            ${site.navMore.map((n) => `<li><a href="${ctx.url(n.href)}"${cur(n.href)}>${esc(n.label)}</a></li>`).join('')}
          </ul>
        </li>
      </ul>
    </nav>
    <div class="site-header__cta">
      <a class="btn btn--primary" href="${ctx.url('/order-online/')}" data-order>${icon('bag')}<span>Order Online</span></a>
      <button class="burger" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="drawer" data-burger>${icon('menu')}</button>
    </div>
  </div>
</header>
<div class="drawer" id="drawer" data-drawer hidden>
  <div class="drawer__panel" role="dialog" aria-modal="true" aria-label="Site menu">
    <div class="drawer__head">
      <img src="${ctx.url('/assets/img/logo-240.webp')}" width="572" height="321" alt="" class="drawer__logo">
      <button class="burger" type="button" aria-label="Close menu" data-drawer-close>${icon('close')}</button>
    </div>
    <ul class="drawer__nav">
      ${[...site.nav, ...site.navMore].map((n) => `<li><a href="${ctx.url(n.href)}"${cur(n.href)}>${esc(n.label)}${icon('arrow')}</a></li>`).join('')}
    </ul>
    <a class="btn btn--primary btn--block" href="${ctx.url('/order-online/')}" data-order>${icon('bag')}<span>Order Online</span></a>
    <details class="drawer__locs">
      <summary>All ${locations.length} locations ${icon('chev')}</summary>
      <ul>${locations.map((l) => `<li><a href="${ctx.url(l.url)}">${esc(l.navName)}</a></li>`).join('')}</ul>
    </details>
  </div>
</div>`;
}

function footer(ctx) {
  const col = (title, links) => `<div class="foot__col"><h2 class="foot__h">${title}</h2><ul>${links.map(([label, href, ext]) => `<li><a href="${attr(ext ? href : ctx.url(href))}"${ext ? ' rel="noopener"' : ''}>${label}</a></li>`).join('')}</ul></div>`;
  return `<footer class="foot">
  ${L.gingham}
  <div class="wrap foot__top">
    <div class="foot__brand">
      <a href="${ctx.url('/')}" class="foot__logo"><img src="${ctx.url('/assets/img/logo-480.webp')}" width="572" height="321" alt="LawLers Barbecue" loading="lazy"></a>
      <p class="foot__tag">${esc(site.tagline)} · Slow-smoked since ${site.founded}</p>
      <p class="foot__hours">${icon('clock')} ${site.hoursLabel}<br><strong>${site.closedLabel}</strong></p>
      <ul class="foot__social">
        <li><a href="${site.social.facebook}" rel="noopener" aria-label="LawLers Barbecue on Facebook">${icon('facebook')}<span>Facebook</span></a></li>
        <li><a href="${site.social.instagram}" rel="noopener" aria-label="LawLers Barbecue on Instagram">${icon('instagram')}<span>Instagram</span></a></li>
        <li><a href="${site.social.tiktok}" rel="noopener" aria-label="LawLers Barbecue on TikTok">${icon('tiktok')}<span>TikTok</span></a></li>
      </ul>
    </div>
    <div class="foot__col foot__col--locs">
      <h2 class="foot__h">LawLers Locations</h2>
      <ul class="foot__locs">${locations.map((l) => `<li><a href="${ctx.url(l.url)}">${esc(l.navName)}</a></li>`).join('')}</ul>
    </div>
    ${col('Eat', [['Menu', '/menu/'], ['Order Online', '/order-online/'], ['Barbecue Ribs', '/bbq-ribs/'], ['Catering', '/catering/'], ['Catering Pickup', '/catering-pickup-locations/'], ['Food Truck', '/food-truck/'], ['Shipping', '/shipping/']])}
    ${col('LawLers', [['Our Story', '/story/'], ['All Locations', '/location/'], ['Hours', '/hours/'], ['Mobile App', '/app/'], ['Rewards', '/rewards/'], ['Gift Cards', '/gift-cards/'], ['Potatoes with Purpose', '/potatoes-with-purpose/'], ['Blog', '/category/uncategorized/'], ['Jobs', '/jobs/'], ['Contact', '/contact/']])}
  </div>
  <div class="wrap foot__bottom">
    <p class="foot__verse">${esc(site.verse)}</p>
    <p class="foot__legal">© ${esc(site.name)} <span data-year>${new Date().getFullYear()}</span> · <a href="${ctx.url('/privacy/')}">Privacy Policy</a> · <a href="${ctx.url('/discover/')}">Discover</a> · Designed by <a href="${site.agency.url}">${esc(site.agency.name)}</a></p>
  </div>
</footer>`;
}

function chrome(ctx) {
  return `<nav class="tabbar" aria-label="Quick actions">
  <a href="${ctx.url('/order-online/')}" data-order class="tabbar__main">${icon('bag')}<span>Order</span></a>
  <a href="${ctx.url('/menu/')}">${icon('fork')}<span>Menu</span></a>
  <a href="${ctx.url('/location/')}">${icon('pin')}<span>Locations</span></a>
  <a href="${ctx.url('/location/')}" data-call>${icon('phone')}<span>Call</span></a>
</nav>
<dialog class="sheet" id="order-sheet" data-order-sheet aria-labelledby="order-sheet-title">
  <div class="sheet__head">
    <div>
      <p class="kicker">Pickup &amp; delivery</p>
      <h2 class="sheet__title" id="order-sheet-title">Which LawLers?</h2>
    </div>
    <button class="burger" type="button" aria-label="Close" data-sheet-close>${icon('close')}</button>
  </div>
  <div class="sheet__mine" data-sheet-mine hidden></div>
  ${L.finder(ctx, { mode: 'order', id: 'sheet-finder', title: 'Find the closest one', list: false })}
  <ol class="stores stores--sheet" data-sheet-list></ol>
  <p class="sheet__foot">Ordering opens at our secure ordering site. <a href="${ctx.url('/order-online/')}">See all locations</a></p>
</dialog>`;
}

function tracking() {
  const t = site.tracking;
  const out = [];
  if (t.gtm) out.push(`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f)})(window,document,'script','dataLayer','${t.gtm}');`);
  if (t.facebookPixel) out.push(`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${t.facebookPixel}');fbq('track','PageView');`);
  if (t.tiktokPixel) out.push(`!function(w,d,t){w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"];ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.load=function(e){var n="https://analytics.tiktok.com/i18n/pixel/events.js";ttq._i=ttq._i||{};ttq._i[e]=[];ttq._i[e]._u=n;ttq._t=ttq._t||{};ttq._t[e]=+new Date;var o=d.createElement("script");o.type="text/javascript";o.async=!0;o.src=n+"?sdkid="+e+"&lib="+t;var a=d.getElementsByTagName("script")[0];a.parentNode.insertBefore(o,a)};ttq.load('${t.tiktokPixel}');ttq.page()}(window,document,'ttq');`);
  if (t.constantContact) out.push(`var _ctct_m="${t.constantContact}";(function(d){var s=d.createElement('script');s.id='signupScript';s.async=true;s.defer=true;s.src='https://static.ctctcdn.com/js/signup-form-widget/current/signup-form-widget.min.js';d.body.appendChild(s)})(document);`);
  if (!out.length) return '';
  // Marketing tags wait for the page to settle so they never compete with the first paint.
  return `<script>window.addEventListener('load',function(){setTimeout(function(){${out.join('')}},1500)});</script>`;
}

module.exports = function layout(ctx, page) {
  return `${head(ctx, page)}
<body class="${attr(page.bodyClass || '')}">
${header(ctx, page)}
<main id="main">
${page.body}
</main>
${footer(ctx)}
${chrome(ctx)}
<script src="${ctx.asset('js/data.js')}" defer></script>
<script src="${ctx.asset('js/site.js')}" defer></script>
${(page.scripts || []).map((s) => `<script src="${ctx.asset('js/' + s)}" defer></script>`).join('\n')}
${ctx.preview ? '' : tracking()}
</body>
</html>
`;
};
