// Site-wide settings. Everything a non-developer might need to change lives in src/data/.
module.exports = {
  name: 'LawLers Barbecue',
  shortName: 'LawLers',
  origin: 'https://www.lawlersbarbecue.com',
  tagline: 'Alabama & Tennessee BBQ',
  founded: 1978,
  timezone: 'America/Chicago',
  verse: '"Whatever you do, work at it with all your heart, as working for the Lord, not for men." - Colossians 3:23',

  // Standard hours, as published on every location page. A location can override with its own `hours`.
  // 0 = Sunday … 6 = Saturday. null = closed. Times are 24h, store-local (Central).
  hours: { 0: null, 1: ['10:00', '20:00'], 2: ['10:00', '20:00'], 3: ['10:00', '20:00'], 4: ['10:00', '20:00'], 5: ['10:00', '20:00'], 6: ['10:00', '20:00'] },
  hoursLabel: 'Mon–Sat 10:00 AM – 8:00 PM',
  closedLabel: 'Closed every Sunday',
  // Closed holidays, as published on /hours/.
  holidays: ['Memorial Day', 'Labor Day', 'Thanksgiving', 'Christmas', "New Year's Day"],

  ordering: {
    hub: 'https://order.incentivio.com/c/lawlersbarbecue',
    giftCards: 'https://order.incentivio.com/c/lawlersbarbecue/giftcard/',
    giftCardBuy: 'https://order.incentivio.com/c/lawlersbarbecue/giftcard/purchase',
    giftCardBalance: 'https://order.incentivio.com/c/lawlersbarbecue/giftcard/lookup',
    cateringDelivery: 'https://www.ezcater.com/brand/pvt/lawlers-barbecue',
    goldbelly: 'https://www.goldbelly.com/lawlers-barbecue/?utm_source=partner&utm_medium=website&utm_term=2496',
  },
  app: {
    ios: 'https://apps.apple.com/us/app/lawlers-barbecue/id6448444130',
    android: 'https://play.google.com/store/apps/details?id=com.ce.android.brand.lawlersbbq&pli=1',
  },
  catering: { phone: '256-468-2003', phoneDisplay: '256-468-2003', email: 'catering@lawlersbarbecue.com' },
  foodTruck: { phone: '2569431401', phoneDisplay: '(256) 943-1401', email: 'tastytrailer@lawlersbarbecue.com' },
  jobs: {
    apply: 'https://lp.constantcontactpages.com/su/K9ObiSK',
    board: 'https://www.workstream.us/j/51343699/lawlers-barbecue',
  },
  social: {
    facebook: 'https://www.facebook.com/LawLersBarbecue/',
    instagram: 'https://www.instagram.com/lawlersbarbecue/',
    tiktok: 'https://www.tiktok.com/@lawlers.barbecue',
  },
  menuPdf: '/wp-content/uploads/2026/09/LawLers-BBQ-new-menu-2026.pdf',
  cateringPdf: '/wp-content/uploads/2026/05/LawLers-Catering-Menu-June-2026.pdf',

  stats: { rating: '4.6', reviews: '4,600+', locations: 15 },

  // Analytics and marketing tags carried over from the current site so reporting is continuous.
  // Set any value to '' to switch that tag off.
  tracking: {
    ga4: ['G-4NGWG90H2Y', 'G-P8GVGP9KLE'],
    gtm: 'GTM-59GXSHM',
    facebookPixel: '986034680462143',
    tiktokPixel: 'D7PVAA3C77U4TTGIF0V0',
    constantContact: '1fcba93ce414b035e1b63300718347e0',
    // Google reviews carousel on the home page (Trustindex widget id).
    trustindex: '621358e697a18147c796efb7130',
  },

  // Where the contact form posts. A static site has no form handler of its own, so paste the URL of any
  // service that accepts a standard form POST (Jotform, Formspree, Netlify Forms, Basin…) and the form appears
  // on /contact/. While this is '' the contact page routes people to the right phone number, email or store instead.
  contactFormEndpoint: '',

  agency: { name: 'Zellus Marketing of Huntsville', url: 'https://www.zellusmarketing.com/huntsville-marketing-agency/' },

  nav: [
    { label: 'Menu', href: '/menu/' },
    { label: 'Locations', href: '/location/' },
    { label: 'Catering', href: '/catering/' },
    { label: 'Food Truck', href: '/food-truck/' },
    { label: 'Our Story', href: '/story/' },
  ],
  navMore: [
    { label: 'Mobile App & Rewards', href: '/app/' },
    { label: 'Gift Cards', href: '/gift-cards/' },
    { label: 'Shipping', href: '/shipping/' },
    { label: 'Jobs', href: '/jobs/' },
    { label: 'Contact', href: '/contact/' },
  ],
};
