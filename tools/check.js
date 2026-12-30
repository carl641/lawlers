#!/usr/bin/env node
// Launch check: compares the built site in docs/ with what Google has indexed for the old site
// (src/data/live-seo.json, captured from the live WordPress pages) and looks for broken links.
//   node tools/check.js          → summary, exit code 1 if anything fails
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'docs');
const ORIGIN = 'https://www.lawlersbarbecue.com';
const live = require('../src/data/live-seo.json');
const redirects = require('../src/data/redirects');

const fails = [], notes = [];
const fail = (m) => fails.push(m);
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&#x27;|&#8217;/g, '’').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#8211;/g, '–').replace(/&nbsp;/g, ' ');
const norm = (s) => decode(String(s || '')).replace(/[‘’']/g, '’').replace(/\s+/g, ' ').trim();
const text = (h) => norm(h.replace(/<[^>]+>/g, ' '));
const fileFor = (p) => path.join(OUT, p.replace(/^\//, ''), p.endsWith('/') ? 'index.html' : '');
const read = (p) => { try { return fs.readFileSync(fileFor(p), 'utf8'); } catch (e) { return null; } };
const meta = (html, re) => { const m = html.match(re); return m ? norm(m[1]) : null; };

// ---- every built page
const pages = {};
(function walk(dir) {
  for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, f.name);
    if (f.isDirectory()) { if (!/^(assets|wp-content)$/.test(f.name)) walk(full); } else if (f.name.endsWith('.html')) {
      const rel = '/' + path.relative(OUT, full).replace(/\\/g, '/').replace(/index\.html$/, '');
      pages[rel] = fs.readFileSync(full, 'utf8');
    }
  }
}(OUT));
const isStub = (html) => /http-equiv="refresh"/i.test(html);
const real = Object.keys(pages).filter((p) => !isStub(pages[p]));

// ---- 1. parity with the indexed site
let compared = 0;
for (const [key, s] of Object.entries(live)) {
  if (key === 'this-page-does-not-exist-xyz') continue;
  const p = key === 'index' ? '/' : `/${key.replace(/__/g, '/')}/`;
  const html = pages[p];
  if (!html) { fail(`missing: ${p} was a live URL and has neither a page nor a redirect`); continue; }
  const canon = (s.canonical || '').replace(ORIGIN, '') || p;
  if (isStub(html)) continue; // checked in section 3
  if (canon !== p) continue;
  compared += 1;
  const title = meta(html, /<title>([\s\S]*?)<\/title>/);
  const desc = meta(html, /<meta name="description" content="([^"]*)"/);
  const mine = meta(html, /<link rel="canonical" href="([^"]*)"/);
  if (p === '/category/uncategorized/') { notes.push(`${p}: title intentionally improved → “${title}”`); } else if (title !== norm(s.title)) fail(`title changed on ${p}\n      live: ${norm(s.title)}\n      new:  ${title}`);
  if (s.desc && desc !== norm(s.desc)) fail(`description changed on ${p}\n      live: ${norm(s.desc)}\n      new:  ${desc}`);
  if (!s.desc && desc) notes.push(`${p}: had no meta description, now has one`);
  if (!desc) fail(`no meta description on ${p}`);
  if (mine !== ORIGIN + p) fail(`canonical on ${p} is ${mine}`);
  const liveH1 = norm((Array.isArray(s.h1) ? s.h1[0] : s.h1) || '');
  const h1 = (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1];
  if (liveH1 && h1 && text(h1).toLowerCase() !== liveH1.toLowerCase()) notes.push(`${p}: H1 “${liveH1}” → “${text(h1)}”`);
}

// ---- 2. every real page: one H1, title, description, valid structured data, working links, image alts
const ids = {};
for (const p of real) ids[p] = new Set([...pages[p].matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
let links = 0, ld = 0;
for (const p of real) {
  const html = pages[p];
  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) fail(`${p} has ${h1s} H1 headings`);
  if (!/<title>[^<]{5,}<\/title>/.test(html)) fail(`${p} has no title`);
  if (p !== '/404.html' && !/<meta name="description" content="[^"]{20,}"/.test(html)) fail(`${p} has no meta description`);
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); ld += 1; } catch (e) { fail(`${p}: structured data does not parse (${e.message})`); }
  }
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\salt="/.test(m[0])) fail(`${p}: image without alt attribute: ${m[0].slice(0, 90)}`);
    if (!/\swidth="\d+"/.test(m[0]) && !/data-nosize/.test(m[0])) fail(`${p}: image without dimensions: ${m[0].slice(0, 90)}`);
  }
  const base = p === '/404.html' ? '/' : p;
  for (const m of html.matchAll(/\s(?:href|src|data-src|data-full|poster)="([^"]+)"/g)) {
    let href = decode(m[1]);
    if (/^(https?:|mailto:|tel:|sms:|data:|javascript:)/.test(href) || href.startsWith('//')) continue;
    links += 1;
    const [raw, hash] = href.split('#');
    let target = raw ? new URL(raw.split('?')[0], 'http://x' + base).pathname : p;
    target = decodeURIComponent(target);
    const f = path.join(OUT, target);
    const exists = fs.existsSync(f) && (fs.statSync(f).isFile() || fs.existsSync(path.join(f, 'index.html')));
    if (!exists) { fail(`${p}: broken link ${href}`); continue; }
    const tp = target.endsWith('/') ? target : (fs.statSync(f).isDirectory() ? target + '/' : target);
    if (fs.statSync(f).isDirectory() && !target.endsWith('/')) fail(`${p}: link without trailing slash ${href}`);
    if (hash && pages[tp] && !isStub(pages[tp]) && !ids[tp].has(hash)) fail(`${p}: link to missing anchor ${href}`);
    if (pages[tp] && isStub(pages[tp])) fail(`${p}: links to a redirected address ${href}`);
  }
  for (const m of html.matchAll(/srcset="([^"]+)"/g)) {
    for (const part of m[1].split(',')) {
      const u = part.trim().split(/\s+/)[0]; if (!u || /^https?:/.test(u)) continue;
      const f = path.join(OUT, new URL(u.split('?')[0], 'http://x' + base).pathname);
      if (!fs.existsSync(f)) fail(`${p}: missing image ${u}`);
    }
  }
}

// ---- 3. redirects
for (const [from, to] of redirects.pages) {
  const html = pages[from];
  if (!html || !isStub(html)) { fail(`redirect ${from} has no stub page`); continue; }
  const dest = to.split('#')[0];
  if (!pages[dest] || isStub(pages[dest])) fail(`redirect ${from} → ${to} points at a page that does not exist`);
  if (!html.includes(`<link rel="canonical" href="${ORIGIN}${dest}"`)) fail(`redirect ${from} has the wrong canonical`);
}
for (const pair of (Array.isArray(redirects.files) ? redirects.files : Object.entries(redirects.files || {}))) {
  const [from, to] = Array.isArray(pair) ? pair : [pair.from, pair.to];
  if (!fs.existsSync(path.join(OUT, to))) fail(`file redirect ${from} → ${to}: target missing`);
}

// ---- 4. sitemap
const sm = fs.readFileSync(path.join(OUT, 'sitemap.xml'), 'utf8');
const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(ORIGIN, ''));
for (const l of locs) {
  if (!pages[l]) fail(`sitemap lists ${l}, which was not built`);
  else if (isStub(pages[l]) || /name="robots" content="noindex/.test(pages[l])) fail(`sitemap lists ${l}, which is not indexable`);
}
for (const p of real) if (p !== '/404.html' && !locs.includes(p)) fail(`${p} is missing from the sitemap`);
for (const p of real) if (p !== '/404.html' && /name="robots" content="noindex/.test(pages[p])) fail(`${p} is set to noindex (was the site built with --preview?)`);

console.log(`Pages built: ${real.length} · redirects: ${Object.keys(pages).length - real.length} · sitemap URLs: ${locs.length}`);
console.log(`Compared with the live site: ${compared} pages (title, description, canonical)`);
console.log(`Internal links and assets checked: ${links} · structured data blocks parsed: ${ld}`);
if (notes.length) console.log(`\nNotes (${notes.length}):\n  - ${notes.join('\n  - ')}`);
if (fails.length) { console.log(`\nFAILED (${fails.length}):\n  - ${fails.join('\n  - ')}`); process.exit(1); }
console.log('\nAll checks passed.');
