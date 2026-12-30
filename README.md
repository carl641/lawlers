# lawlersbarbecue.com

The LawLers Barbecue website, rebuilt as a fast static site in plain HTML, CSS and JavaScript.
No WordPress, no page builder, no framework and no npm dependencies: one Node script turns the
content in `src/` into the finished site in `docs/`.

Every address, page title and search description from the WordPress site is preserved, so the
site can be swapped in without giving up its search rankings. `npm run check` proves it.

## Working on the site

You need Node 18 or newer. Nothing to install.

```bash
npm start
```

Builds the site and serves it at http://localhost:4173.

```bash
npm run build
```

Builds the production site into `docs/`.

```bash
npm run check
```

Compares the build with the old site's indexed pages (title, description, canonical address, H1),
and checks every internal link, image, redirect, sitemap entry and structured-data block.
Run it before every deploy.

```bash
npm run preview
```

Builds `docs/` for a staging address: every page is marked "noindex" and analytics are left out.
Never deploy a preview build to the real domain (`npm run check` fails on one, on purpose).

## Where things live

| To change… | Edit |
| --- | --- |
| Hours, holiday closures, phone numbers, social links, ordering links, analytics IDs, navigation | `src/data/site.js` |
| A restaurant's address, phone, map, ordering link, photo | `src/data/locations.js` |
| Menu items, prices, weekly deals, the "how many are you feeding?" suggestions | `src/data/menu.js` |
| Catering packages, à la carte prices, delivery fees, catering FAQ | `src/data/catering.js` |
| Rewards points chart | `src/data/rewards.js` |
| The long-form copy on a location page, blog post or standard page | `src/content/**.html` |
| An old address that should forward somewhere | `src/data/redirects.js` |
| Page layouts | `src/templates/*.js` |
| Look and feel | `src/assets/css/site.css` |
| Store finder, live open/closed status, order sheet | `src/assets/js/site.js` |
| Page titles and descriptions carried over from WordPress | `src/data/live-seo.json` |

`docs/` is generated, with three exceptions that are kept there permanently because they are
large binary files: `docs/assets/img`, `docs/assets/og`, `docs/assets/fonts`, `docs/assets/video`
and the two menu PDFs under `docs/wp-content/uploads` (same addresses as before, because they rank
in search and are linked from other sites).

### Adding things

- **New photo:** put the original in a folder laid out like WordPress uploads
  (`<folder>/wp-content/uploads/2027/01/photo.jpg`), give it a name in the `NAMES` list in
  `tools/images.py`, then run `python3 tools/images.py <folder>` (needs Python 3 with Pillow).
  It writes the responsive WebP sizes and updates `src/data/images.json`.
  `python3 tools/og.py` makes the 1200×630 sharing images.
- **New blog post:** add `src/content/posts/<address>.html` and an entry with the same key in
  `src/data/live-seo.json` (title, desc, published, modified, postTitle, postDate, featured).
- **New location:** add it to `src/data/locations.js` and create `src/content/locations/<slug>.html`.
  It appears in the finder, map, footer, sitemap and structured data automatically. Add its ZIP
  code and nearby towns to the lookup tables at the bottom of the same file.

## What is in the build

- 52 pages at the same addresses as before, plus `404.html`
- `sitemap.xml` (and `sitemap_index.xml`, the address Google already has on file), `robots.txt`
- Redirects for every retired address, written three ways so they work on any host:
  `_redirects` (Netlify, Cloudflare Pages), `.htaccess` (Apache, LiteSpeed) and a small
  forwarding page at each old address (GitHub Pages and everything else)
- Structured data on every page: Restaurant with hours and coordinates for each location,
  Menu, FAQ, Article, Breadcrumbs, Organization

All links are relative, so the build also works from a sub-folder (for example a GitHub Pages
project address) for review. The one exception is `404.html`, which assumes the site sits at the
top of its domain.

## Launch checklist

1. `npm run build`, then `npm run check` must end with "All checks passed".
2. Upload the contents of `docs/` to the host. On Apache/LiteSpeed the included `.htaccess` handles
   https, the `www` address, redirects, caching and the 404 page. On Netlify or Cloudflare Pages,
   `_redirects` does the same job. (If the host sits behind a proxy that ends HTTPS itself, test
   that the https rule in `.htaccess` does not loop.)
3. Keep the old `wp-content/uploads` folder on the new host for a few months. Pages no longer use
   those files, but Google Images and other websites still link to them.
4. After DNS points at the new host, spot-check: home page, `/menu/`, a location page,
   `/online-ordering` (should forward to `/order-online/`), `/locations/`, a made-up address (404).
5. In Google Search Console, resubmit `sitemap_index.xml` and inspect the home page and `/menu/`.
6. Confirm the third-party pieces on the live domain: Google Maps embeds on location pages, the
   Google reviews widget on the home page, the Spotify player, the jobs board on `/jobs/`, the
   YouTube video on `/shipping/`, and that GA4 shows real-time visits.
7. Contact form: the WordPress form is gone. `/contact/` routes people to the right phone number,
   email or page instead. To bring back a message form, put a form-handling address
   (Formspree, Basin, Netlify Forms…) in `contactFormEndpoint` in `src/data/site.js` and rebuild.

## Things carried over as-is that someone should confirm

These are differences found on the old site. The rebuild keeps the published wording except where noted.

- **Hours.** Location pages said Mon–Sat 10:00 AM – 8:00 PM; `/hours/` said Mon–Thu 10:30–8,
  Fri–Sat 10:30–9 (drive-through until 9); the city pages said "Mon–Fri". The rebuild uses
  Mon–Sat 10–8 everywhere, including the live open/closed status. Set the real hours in
  `src/data/site.js` (per-store hours are supported in `src/data/locations.js`).
- Hampton Cove's ZIP code is published as 35767 (the area is normally 35763).
- The Killen blog post's body is a copy of the Madison comfort-food post.
- The gift cards page says "13 locations"; there are 15.
- The home page mentions "hickory-smoked brisket", which is not on the menu.
- The "#4 Special" appears on the ribs page but not on the main menu.
- The Potatoes with Purpose page still describes the August event in the future tense.
- The Decatur page's Google-reviews widget could not be moved; two of its reviews are quoted instead.
