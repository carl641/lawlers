// Retired URLs → where they go now. build.js turns this list into
//   docs/_redirects   (Netlify / Cloudflare Pages)
//   docs/.htaccess    (Apache / LiteSpeed)
//   a small HTML stub at each old page address (works on any host, including GitHub Pages)
//
// `pages` are old page addresses. `files` are old uploads (PDFs) that still get search clicks;
// files can only be redirected by the server rules, not by a stub.
const menuPdf = '/wp-content/uploads/2026/09/LawLers-BBQ-new-menu-2026.pdf';
const cateringPdf = '/wp-content/uploads/2026/05/LawLers-Catering-Menu-June-2026.pdf';
const blog = '/category/uncategorized/';

module.exports = {
  pages: [
    // already redirected on the old site
    ['/online-ordering/', '/order-online/'],
    ['/locations/', '/location/'],
    ['/piggy-packs/', '/menu/#piggy-packs'],
    // old addresses that were returning "page not found" but still have links or search clicks
    ['/about/', '/story/'],
    ['/mobile-app/', '/app/'],
    ['/menu-3/', '/menu/'],
    ['/catering-3/', '/catering/'],
    ['/christmas-smoked-ham-huntsville/', '/christmas-ham-by-the-pound-huntsville/'],
    ['/hughes-rd-madison-al-bbq/', '/hughes-rd-madison-al/'],
    ['/county-line-madison-al/', '/county-line-madison-al-bbq/'],
    ['/discover-the-best-madison-al-lawlers-barbecue-and-why-its-the-ultimate-madison-al-bbq-spot/', '/discover-the-best-bbq-in-madison-al-lawlers-barbecue-and-why-its-the-ultimate-bbq-spot/'],
    ['/decaturs-hidden-smokehouses-a-locals-guide-to-bbq-joints-you-havent-tried-yet/', '/the-decatur-bbq-guide-local-smokehouses-tradition-and-where-to-eat-on-beltline-rd/'],
    // WordPress leftovers
    ['/category/uncategorized/page/2/', blog],
    ['/author/lawlersbbq/', blog],
    ['/author/mattmelo/', blog],
    ['/blog/', blog],
    ['/sample-page/', '/'],
    ['/tbuilder-layout/location-layout/', '/location/'],
    ['/tbuilder-layout-part/220/', '/order-online/'],
  ],
  files: [
    ['/wp-content/uploads/2025/11/LawLers-Main-Menu-Combined-File_compressed-1.pdf', menuPdf],
    ['/wp-content/uploads/2023/07/July-2023-LawLers-Menu.pdf', menuPdf],
  ],
  menuPdf, cateringPdf,
};
