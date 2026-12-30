// Blog posts (kept at their original root-level addresses) and the blog index at /category/uncategorized/.
const fs = require('fs');
const path = require('path');
const L = require('./lib');
const live = require('../data/live-seo.json');
const { site, esc, icon, img, btn, orderBtn } = L;

const HOME = { name: 'Home', href: '/' };
const BLOG = { name: 'Blog', href: '/category/uncategorized/' };
const dir = path.join(__dirname, '../content/posts');
const bySrc = Object.fromEntries(Object.entries(L.images).map(([slug, m]) => [m.src, slug]));
const stripSize = (p) => p.replace(/(?:-\d{2,4}x\d{2,4})+(\.(?:jpe?g|png|webp))$/i, '$1').replace(/-scaled(\.\w+)$/, '$1');
const fmtDate = (iso) => new Date(iso + 'T12:00:00Z').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
const slugify = (s) => s.toLowerCase().replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);

// Posts that never had a search description on the old site.
const FALLBACK_DESC = {
  'the-quest-for-the-best-bbq-ribs': 'What separates great BBQ ribs from the rest? A guide to smoke, tenderness, rubs and sauce, and where to find slow-smoked St. Louis style ribs at LawLers Barbecue.',
};

const posts = fs.readdirSync(dir).filter((f) => f.endsWith('.html')).map((f) => {
  const slug = f.replace(/\.html$/, '');
  const s = live[slug] || {};
  const m = (s.featured || s.ogImage || '').match(/\/wp-content\/uploads\/(.+)$/);
  const photo = (m && bySrc[stripSize(decodeURIComponent(m[1]))]) || 'pulled-pork';
  return {
    slug, url: `/${slug}/`, photo, photoAlt: s.featuredAlt || '',
    h1: s.postTitle || (Array.isArray(s.h1) ? s.h1[0] : s.h1) || s.title,
    title: s.title, desc: s.desc || FALLBACK_DESC[slug] || '', date: s.postDate || (s.published || '').slice(0, 10), published: s.published, modified: s.modified,
  };
}).sort((a, b) => (a.date < b.date ? 1 : -1));

const card = (ctx, p, i = 0) => `<li class="post reveal" style="--i:${i % 3}">
  <div class="post__img">${img(ctx, p.photo, { alt: p.photoAlt, sizes: '(min-width: 1100px) 380px, (min-width: 700px) 46vw, 92vw', max: 800 })}</div>
  <div class="post__body">
    <p class="post__date"><time datetime="${p.date}">${fmtDate(p.date)}</time></p>
    <h2 class="post__title"><a href="${ctx.url(p.url)}">${esc(p.h1)}</a></h2>
    ${p.desc ? `<p class="post__desc">${esc(p.desc)}</p>` : ''}
  </div>
</li>`;

function postPage(p) {
  return {
    path: p.url, priority: 0.4,
    render(ctx) {
      const trail = [HOME, BLOG, { name: p.h1, href: p.url }];
      // give every section heading an anchor so the "in this article" list can link to it
      const toc = [];
      const used = {};
      const copy = ctx.content('posts/' + p.slug).replace(/<h2>([\s\S]*?)<\/h2>/g, (m, inner) => {
        let id = slugify(inner) || 'section';
        if (used[id]) id += '-' + (used[id] += 1); else used[id] = 1;
        toc.push([id, inner.replace(/<[^>]+>/g, '')]);
        return `<h2 id="${id}">${inner}</h2>`;
      });
      const related = posts.filter((o) => o !== p).slice(0, 3);
      const body = `${L.pageHero(ctx, { title: esc(p.h1), kick: 'From the LawLers blog', trail, cls: 'phero--slim', lead: `<span class="article__meta"><time datetime="${p.date}">${fmtDate(p.date)}</time><span>By LawLers Barbecue</span></span>` })}
      <section class="sec sec--tight">
        <div class="wrap cols">
          <article>
            <div class="article__hero">${img(ctx, p.photo, { alt: p.photoAlt, sizes: '(min-width: 960px) 820px, 92vw', max: 1200, lazy: false })}</div>
            <div class="prose">${copy}</div>
          </article>
          <aside class="cols__side">
            ${toc.length > 2 ? `<nav class="card toc" aria-label="In this article"><h2 class="card__title">In this article</h2><ol>${toc.map(([id, t]) => `<li><a href="#${id}">${esc(t)}</a></li>`).join('')}</ol></nav>` : ''}
            <div class="card card--dark">
              <h2 class="card__title">Hungry yet?</h2>
              <p>Order ahead for pickup or delivery from any of our 15 locations.</p>
              <div class="cta-row">${orderBtn(ctx, 'Order Online', { kind: 'mustard', size: 'sm' })}${btn(ctx, '/menu/', 'Menu', { kind: 'ghost-light', size: 'sm' })}</div>
            </div>
          </aside>
        </div>
      </section>
      <section class="sec sec--card">
        <div class="wrap">
          ${L.sectionHead({ kick: 'Keep reading', title: 'More from the <em>blog</em>' })}
          <ul class="posts">${related.map((o, i) => card(ctx, o, i)).join('')}</ul>
          <p style="margin-top:24px"><a class="link-arrow" href="${ctx.url(BLOG.href)}">All articles ${icon('arrow')}</a></p>
        </div>
      </section>
      ${L.ctaBand(ctx)}`;
      const url = site.origin + p.url;
      return {
        title: p.title, desc: p.desc, published: p.published, modified: p.modified, trail, ogType: 'article', ogImage: L.ogImage(p.photo), body,
        schema: [{
          '@type': 'BlogPosting', '@id': url + '#article', headline: p.h1, mainEntityOfPage: { '@id': url }, image: L.ogImage(p.photo),
          datePublished: p.published, dateModified: p.modified || p.published, ...(p.desc ? { description: p.desc } : {}),
          author: { '@id': L.orgId }, publisher: { '@id': L.orgId }, inLanguage: 'en-US',
        }],
      };
    },
  };
}

function index(ctx) {
  const trail = [HOME, BLOG];
  const body = `${L.pageHero(ctx, { title: 'The LawLers <em>Blog</em>', kick: 'Barbecue guides, catering tips & news', trail, cls: 'phero--slim', lead: 'Where to eat, what to order and how to feed a crowd across North Alabama and Middle Tennessee.' })}
  <section class="sec sec--tight"><div class="wrap"><ul class="posts">${posts.map((p, i) => card(ctx, p, i)).join('')}</ul></div></section>
  ${L.ctaBand(ctx)}`;
  return {
    title: 'LawLers Barbecue Blog | BBQ Guides, Catering Tips & News',
    desc: 'Barbecue guides, catering tips and news from LawLers Barbecue: the best BBQ in Huntsville, Madison and Decatur, ribs, Brunswick stew, food truck catering and more.',
    modified: posts[0].modified, trail, body,
    schema: [{ '@type': 'Blog', '@id': `${site.origin}${BLOG.href}#blog`, name: 'The LawLers Barbecue Blog', url: site.origin + BLOG.href, publisher: { '@id': L.orgId }, blogPost: posts.map((p) => ({ '@id': site.origin + p.url + '#article' })) }],
  };
}

module.exports = () => [{ path: BLOG.href, priority: 0.5, render: index }, ...posts.map(postPage)];
