# lawlersbarbecue.com

The LawLers Barbecue website: plain HTML and CSS, with a little browser JavaScript for extras.
There is no build step, no Node and nothing to install. The files in this repository are the site.

Every address, page title and search description from the old WordPress site is preserved.

## Working on the site

Edit a file, save, commit. Whatever serves this folder shows the change.

Page links point to folders (`menu/`), which a web server turns into `menu/index.html`. Any static
host, GitHub Pages, or an editor's "Live Server" does that. Opening `index.html` by double-clicking
shows that page, but links to other pages will open a folder listing.

| To change… | Edit |
| --- | --- |
| A page's words, prices, photos, title or description | that page's `index.html` (the menu is `menu/index.html`) |
| Look and feel | `assets/css/site.css` |
| Store finder, live open/closed status, daily deals, catering estimate numbers | `assets/js/data.js` |
| How those features behave | `assets/js/site.js`, `menu.js`, `catering.js` |
| An old address that should forward somewhere | `_redirects`, `.htaccess`, and a small forwarding page at the old address |
| Pages listed for search engines | `sitemap.xml` |

**The same fact can appear in several files.** The header, footer, phone numbers, hours and prices
are written into each page that shows them, and into the structured data (`application/ld+json`) near
the top of the page. Use find-and-replace across the whole folder, and check `assets/js/data.js` too.

**New page:** copy the closest existing page into a new folder, then change its title, description,
canonical address, `og:` tags, structured data and content, and add it to `sitemap.xml`.

All links are relative, so the site also works from a sub-folder such as a GitHub Pages project
address. The one exception is `404.html`, which assumes the site sits at the top of its domain.

## Launch checklist

1. Upload everything except `README.md` and `.gitignore`. On Apache/LiteSpeed the included `.htaccess`
   handles https, the `www` address, redirects, caching and the 404 page. On Netlify or Cloudflare
   Pages, `_redirects` does the redirects. (If the host sits behind a proxy that ends HTTPS itself,
   test that the https rule in `.htaccess` does not loop.)
2. Keep the old `wp-content/uploads` folder on the new host for a few months. Pages no longer use
   those files, but Google Images and other websites still link to them.
3. After DNS points at the new host, spot-check: home page, `/menu/`, a location page,
   `/online-ordering` (should forward to `/order-online/`), `/locations/`, a made-up address (404).
4. In Google Search Console, resubmit `sitemap_index.xml` and inspect the home page and `/menu/`.
5. Confirm the third-party pieces on the live domain: Google Maps embeds on location pages, the
   Google reviews widget on the home page, the Spotify player, the jobs board on `/jobs/`, the
   YouTube video on `/shipping/`, and that GA4 shows real-time visits.
6. Contact form: the WordPress form is gone. `/contact/` routes people to the right phone number,
   email or page instead.

## Things carried over as-is that someone should confirm

These are differences found on the old site. The rebuild keeps the published wording except where noted.

- **Hours.** Location pages said Mon–Sat 10:00 AM – 8:00 PM; `/hours/` said Mon–Thu 10:30–8,
  Fri–Sat 10:30–9 (drive-through until 9); the city pages said "Mon–Fri". The rebuild uses
  Mon–Sat 10–8 everywhere, including the live open/closed status. The hours are in the HTML pages
  and in `assets/js/data.js` (`hours`, or a store's own `hours`).
- Hampton Cove's ZIP code is published as 35767 (the area is normally 35763).
- The Killen blog post's body is a copy of the Madison comfort-food post.
- The gift cards page says "13 locations"; there are 15.
- The home page mentions "hickory-smoked brisket", which is not on the menu.
- The "#4 Special" appears on the ribs page but not on the main menu.
- The Potatoes with Purpose page still describes the August event in the future tense.
- The Decatur page's Google-reviews widget could not be moved; two of its reviews are quoted instead.
