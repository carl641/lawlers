#!/usr/bin/env node
/*
 * LawLers Barbecue — static site generator. No dependencies: `node build.js`.
 *
 *   src/data/       locations, menu, catering, site settings, redirects
 *   src/content/    page copy as HTML fragments (carried over from the previous site)
 *   src/templates/  page templates (plain JS template strings)
 *   src/assets/     css + js (copied to docs/assets)
 *   docs/           the finished site. Images, fonts, video and PDFs live here permanently;
 *                   HTML, CSS, JS, sitemap and redirect files are regenerated on every build.
 *
 *   node build.js            production build
 *   node build.js --preview  same, but noindex + no analytics (for staging links)
 *   node build.js --serve    build, then serve docs/ on http://localhost:4173
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = __dirname;
const SRC = path.join(ROOT, 'src');
const OUT = path.join(ROOT, 'docs');
const args = process.argv.slice(2);
const PREVIEW = args.includes('--preview');

const site = require('./src/data/site');
const images = require('./src/data/images.json');
const { locations, towns, zips } = require('./src/data/locations');
const menu = require('./src/data/menu');
const catering = require('./src/data/catering');
const redirects = require('./src/data/redirects');
const layout = require('./src/templates/layout');

const warnings = [];
const read = (p) => fs.readFileSync(p, 'utf8');
const hash = (s) => crypto.createHash('sha1').update(s).digest('hex').slice(0, 8);
function write(rel, data) {
  const file = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, data);
  generated.add(rel);
}
const generated = new Set();

// ---------------------------------------------------------------- assets
const css = read(path.join(SRC, 'assets/css/site.css'));
const jsFiles = fs.readdirSync(path.join(SRC, 'assets/js')).filter((f) => f.endsWith('.js'));
const dataJs = `window.LL=${JSON.stringify({
  tz: site.timezone,
  hours: site.hours,
  holidays: site.holidays,
  deals: menu.deals,
  crew: menu.crew,
  towns,
  zips,
  catering: { min: catering.MIN, step: catering.STEP, tableware: catering.tableware.perPerson, delivery: catering.delivery, packages: catering.packages.map((p) => ({ id: p.id, name: p.name, perPerson: p.perPerson })) },
  stores: locations.map((l) => ({ slug: l.slug, name: l.name, area: l.area, street: l.street, city: l.city, state: l.state, zip: l.zip, phone: l.phone, phoneDisplay: l.phoneDisplay, lat: l.lat, lng: l.lng, url: l.url, order: l.order, cateringOrder: l.cateringOrder, directions: l.directions, hours: l.hours || null })),
})};`;
const versions = { 'css/site.css': hash(css), 'js/data.js': hash(dataJs) };
write('assets/css/site.css', css);
write('assets/js/data.js', dataJs);
for (const f of jsFiles) {
  const src = read(path.join(SRC, 'assets/js', f));
  versions['js/' + f] = hash(src);
  write('assets/js/' + f, src);
}

const fontFaces = [
  ['Rokkitt', 'rokkitt-var.woff2', 'normal', '100 900'],
  ['Libre Franklin', 'librefranklin-var.woff2', 'normal', '100 900'],
  ['Libre Franklin', 'librefranklin-italic-var.woff2', 'italic', '100 900'],
  ['Yellowtail', 'yellowtail.woff2', 'normal', '400'],
];

// ---------------------------------------------------------------- per-page context
const imgBySrc = {};
for (const [slug, m] of Object.entries(images)) imgBySrc[m.src] = slug;
const stripSize = (p) => p.replace(/(?:-\d{2,4}x\d{2,4})+(\.(?:jpe?g|png|webp)(?:\.webp)?)$/i, '$1').replace(/-scaled(\.\w+)$/, '$1');

function makeCtx(pagePath, { absolute = false } = {}) {
  const depth = pagePath.split('/').filter(Boolean).length;
  const prefix = absolute ? '/' : depth ? '../'.repeat(depth) : './';
  const ctx = {
    path: pagePath,
    prefix,
    preview: PREVIEW,
    warn: (m) => warnings.push(`${pagePath}: ${m}`),
    // Internal links are written root-relative in templates ("/menu/") and emitted relative
    // to the current page, so the built site works at a domain root or in a sub-folder.
    url(p) {
      if (typeof p !== 'string' || !p.startsWith('/') || p.startsWith('//')) return p;
      return prefix + p.slice(1);
    },
    asset: (p) => `${ctx.url('/assets/' + p)}?v=${versions[p] || '1'}`,
    fontFaces: '',
    content: (name) => transformContent(ctx, read(path.join(SRC, 'content', name + '.html'))),
  };
  ctx.fontFaces = fontFaces.map(([fam, file, style, weight]) => `@font-face{font-family:"${fam}";font-style:${style};font-weight:${weight};font-display:swap;src:url(${ctx.url('/assets/fonts/' + file)}) format("woff2")}`).join('');
  return ctx;
}

// Turn a stored copy fragment into page-ready HTML: local responsive images, relative links,
// accordions, button rows. The copy itself is never altered.
function transformContent(ctx, html) {
  const L = require('./src/templates/lib');
  // images -> local responsive images (anything not in the manifest is dropped)
  html = html.replace(/<img src="([^"]+)" alt="([^"]*)"[^>]*>/g, (m, src, alt) => {
    const mm = src.match(/\/wp-content\/uploads\/(.+)$/);
    if (!mm) return '';
    let rel = stripSize(decodeURIComponent(mm[1]));
    const slug = imgBySrc[rel] || imgBySrc[rel.replace(/\.(jpe?g|png)$/, '-scaled.$1')];
    if (!slug) return '';
    return `<figure class="fig">${L.img(ctx, slug, { alt: alt.replace(/&amp;/g, '&').replace(/&quot;/g, '"'), sizes: '(min-width: 900px) 720px, 92vw', max: 1200 })}</figure>`;
  });
  html = html.replace(/<iframe[^>]*><\/iframe>/g, '');
  html = html.replace(/<p>\s*<\/p>/g, '').replace(/<!--FORM[^>]*-->/g, '');
  // a paragraph that is nothing but one link was a button on the old site -> button row
  html = html.replace(/(?:<p>\s*(?:<strong>)?<a href="[^"]*">(?:<strong>)?[^<]*(?:<\/strong>)?<\/a>(?:<\/strong>)?\s*<\/p>\s*)+/g, (block) => {
    const links = [...block.matchAll(/<a href="([^"]*)">(?:<strong>)?([^<]*)/g)].filter(([, href]) => href !== '#');
    if (!links.length) return '';
    return `<p class="cta-row">${links.map(([, href, label], i) => `<a href="${href}" class="btn btn--${i ? 'ghost' : 'primary'} btn--sm">${label}</a>`).join('')}</p>\n`;
  });
  // question-and-answer items from the old accordions -> <details>
  html = html.replace(/<ul><li><h3 data-acc="1">(.*?)<\/h3>([\s\S]*?)<\/li><\/ul>/g, (m, q, a) => `<details class="acc"><summary><span>${q}</span>${L.icon('chev')}</summary><div class="acc__body">${a}</div></details>`);
  // accordion headings (<h3 data-acc>) + the blocks that follow -> <details>
  if (html.includes('data-acc')) {
    const parts = html.split(/(?=<h3 data-acc="1">)/);
    html = parts.map((part) => {
      const m = part.match(/^<h3 data-acc="1">(.*?)<\/h3>\s*([\s\S]*)$/);
      if (!m) return part;
      const cut = m[2].search(/<h[1-6][ >]/);
      const bodyHtml = cut === -1 ? m[2] : m[2].slice(0, cut);
      const rest = cut === -1 ? '' : m[2].slice(cut);
      return `<details class="acc"><summary><span>${m[1]}</span>${L.icon('chev')}</summary><div class="acc__body">${bodyHtml}</div></details>\n${rest}`;
    }).join('');
  }
  // links: internal -> relative, external -> noopener
  html = html.replace(/<a href="([^"]*)"/g, (m, href) => {
    const h = href.replace(/&amp;/g, '&');
    if (h.startsWith('/') && !h.startsWith('//')) return `<a href="${ctx.url(h).replace(/&/g, '&amp;')}"`;
    if (/^https?:/.test(h)) return `<a href="${href}" rel="noopener"`;
    return m;
  });
  return html;
}

// ---------------------------------------------------------------- pages
const defs = [
  ...require('./src/templates/home')(),
  ...require('./src/templates/menu')(),
  ...require('./src/templates/locations')(),
  ...require('./src/templates/catering')(),
  ...require('./src/templates/pages')(),
  ...require('./src/templates/blog')(),
];

const sitemap = [];
for (const def of defs) {
  const ctx = makeCtx(def.path, { absolute: def.absolute });
  const page = { path: def.path, ...def.render(ctx) };
  if (PREVIEW) page.noindex = true;
  const out = def.file || path.posix.join(def.path.replace(/^\//, ''), 'index.html');
  write(out, layout(ctx, page));
  if (!page.noindex && !def.absolute) sitemap.push({ loc: site.origin + def.path, lastmod: (page.modified || '').slice(0, 10), priority: def.priority });
}

// ---------------------------------------------------------------- redirects
// Every retired URL gets (1) a server rule for Apache and for Netlify/Cloudflare Pages and
// (2) a tiny HTML stub at the old address, so it still lands correctly on hosts with no redirect support.
const stub = (from, to) => {
  const ctx = makeCtx(from);
  const [toPath, toHash = ''] = to.split('#');
  const rel = to.startsWith('/') ? ctx.url(toPath) : toPath;
  const abs = to.startsWith('/') ? site.origin + toPath : toPath;
  const hash = toHash ? '#' + toHash : '';
  // keeps ?utm=… and, unless the redirect names its own, the #anchor of the old address
  const go = `location.replace(${JSON.stringify(rel)}+location.search+${hash ? JSON.stringify(hash) : 'location.hash'})`;
  return `<!doctype html><html lang="en-US"><head><meta charset="utf-8"><title>Redirecting…</title><link rel="canonical" href="${abs}"><meta name="robots" content="noindex, follow"><meta http-equiv="refresh" content="0; url=${rel}${hash}"><script>${go}</script></head><body><p><a href="${rel}${hash}">Continue to LawLers Barbecue</a></p></body></html>`;
};
for (const [from, to] of redirects.pages) write(path.posix.join(from.replace(/^\//, ''), 'index.html'), stub(from, to));

const allRedirects = [...redirects.pages, ...redirects.files];
write('_redirects', allRedirects.map(([from, to]) => `${from.replace(/\/$/, '') || '/'} ${to} 301!\n${from.endsWith('/') && from !== '/' ? `${from} ${to} 301!\n` : ''}`).join(''));
const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\ ]/g, '\\$&');
write('.htaccess', `# LawLers Barbecue — generated by build.js. Edit src/data/redirects.js, not this file.
ErrorDocument 404 /404.html
Options -Indexes
<IfModule mod_rewrite.c>
RewriteEngine On
# one canonical host, always https
RewriteCond %{HTTPS} !=on [OR]
RewriteCond %{HTTP_HOST} !^www\\.lawlersbarbecue\\.com$ [NC]
RewriteCond %{HTTP_HOST} lawlersbarbecue\\.com$ [NC]
RewriteRule ^ https://www.lawlersbarbecue.com%{REQUEST_URI} [R=301,L]
# retired URLs
${allRedirects.map(([from, to]) => `RewriteRule ^${reEsc(decodeURI(from).replace(/^\//, '').replace(/\/$/, ''))}/?$ ${to.startsWith('/') ? to : to} [R=301,L,NE]`).join('\n')}
# old WordPress search and feed URLs
RewriteCond %{QUERY_STRING} (^|&)s= [NC]
RewriteRule ^$ /? [R=301,L]
RewriteRule ^(.*/)?feed/?$ / [R=301,L]
# add the trailing slash WordPress used
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_URI} !/$
RewriteCond %{REQUEST_FILENAME}/index.html -f
RewriteRule ^(.*)$ /$1/ [R=301,L]
</IfModule>
<IfModule mod_expires.c>
ExpiresActive On
ExpiresByType text/html "access plus 10 minutes"
ExpiresByType text/css "access plus 1 year"
ExpiresByType application/javascript "access plus 1 year"
ExpiresByType image/webp "access plus 1 year"
ExpiresByType image/jpeg "access plus 1 year"
ExpiresByType image/png "access plus 1 year"
ExpiresByType font/woff2 "access plus 1 year"
ExpiresByType video/mp4 "access plus 1 year"
</IfModule>
<IfModule mod_deflate.c>
AddOutputFilterByType DEFLATE text/html text/css application/javascript application/json image/svg+xml text/xml
</IfModule>
`);

// ---------------------------------------------------------------- sitemap + robots
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemap.map((u) => `  <url><loc>${u.loc.replace(/&/g, '&amp;')}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`);
// The old site published its sitemap at /sitemap_index.xml (that is what Search Console knows), so keep it alive.
write('sitemap_index.xml', `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap><loc>${site.origin}/sitemap.xml</loc></sitemap>
</sitemapindex>
`);
write('robots.txt', PREVIEW ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nDisallow:\n\nSitemap: ${site.origin}/sitemap_index.xml\nSitemap: ${site.origin}/sitemap.xml\n`);
write('.nojekyll', '');

// ---------------------------------------------------------------- clean up stale generated files
const manifestFile = path.join(OUT, '.generated.json');
let previous = [];
try { previous = JSON.parse(read(manifestFile)); } catch (e) { /* first build */ }
for (const rel of previous) {
  if (generated.has(rel)) continue;
  const f = path.join(OUT, rel);
  if (fs.existsSync(f)) fs.unlinkSync(f);
  let dir = path.dirname(f);
  while (dir !== OUT && fs.existsSync(dir) && !fs.readdirSync(dir).length) { fs.rmdirSync(dir); dir = path.dirname(dir); }
}
fs.writeFileSync(manifestFile, JSON.stringify([...generated].sort(), null, 1));

console.log(`Built ${defs.length} pages, ${redirects.pages.length} redirect stubs, ${sitemap.length} sitemap URLs → docs/${PREVIEW ? '  (preview: noindex, no analytics)' : ''}`);
if (warnings.length) console.log('Warnings:\n  ' + [...new Set(warnings)].join('\n  '));

// ---------------------------------------------------------------- dev server
if (args.includes('--serve')) {
  const http = require('http');
  const types = { html: 'text/html; charset=utf-8', css: 'text/css', js: 'application/javascript', json: 'application/json', webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg', ico: 'image/x-icon', svg: 'image/svg+xml', woff2: 'font/woff2', mp4: 'video/mp4', pdf: 'application/pdf', xml: 'application/xml', txt: 'text/plain' };
  const port = Number(process.env.PORT) || 4173;
  http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]);
    let file = path.join(OUT, p);
    if (!file.startsWith(OUT)) { res.writeHead(403); return res.end(); }
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
      if (!p.endsWith('/')) { res.writeHead(301, { Location: p + '/' }); return res.end(); }
      file = path.join(file, 'index.html');
    }
    if (!fs.existsSync(file)) { res.writeHead(404, { 'Content-Type': types.html }); return res.end(read(path.join(OUT, '404.html'))); }
    const ext = path.extname(file).slice(1);
    const stat = fs.statSync(file);
    const range = req.headers.range && /bytes=(\d+)-(\d*)/.exec(req.headers.range);
    if (range) {
      const start = Number(range[1]); const end = range[2] ? Number(range[2]) : stat.size - 1;
      res.writeHead(206, { 'Content-Type': types[ext] || 'application/octet-stream', 'Content-Range': `bytes ${start}-${end}/${stat.size}`, 'Accept-Ranges': 'bytes', 'Content-Length': end - start + 1 });
      return fs.createReadStream(file, { start, end }).pipe(res);
    }
    res.writeHead(200, { 'Content-Type': types[ext] || 'application/octet-stream', 'Content-Length': stat.size, 'Accept-Ranges': 'bytes' });
    fs.createReadStream(file).pipe(res);
  }).listen(port, () => console.log(`Serving docs/ at http://localhost:${port}`));
}
