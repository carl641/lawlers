// The LawLers menu, transcribed from the current /menu/ page (prices as published there).
// Edit prices and items here; the menu page, the ribs page, the "feed my crew" helper and
// the Menu schema all read from this one file.
//
// item: { id, name, price, lines[], sizes[[label, price]], extras[[label, price]], tags[], photo, feeds }
// tags drive the filter chips on the menu page.
const MEATS4 = ['pork', 'chicken', 'ham', 'turkey'];

const sections = [
  {
    id: 'favorites', name: 'Favorites', kicker: 'Start here',
    items: [
      {
        id: 'bbq-sandwich', name: 'BBQ Sandwich', price: '$5.99', photo: 'pork-sandwich', photoAlt: 'bbq sandwich',
        lines: ['Pork, Chicken, Ham, or Turkey', 'Pork served with mayo, slaw, and pickles', 'Chicken, Ham, Turkey served with mayo, lettuce, and pickles'],
        extras: [['Make it a LARGE sandwich', '$7.99'], ['Make it a COMBO (add a side and drink) – Regular', '$9.49'], ['Make it a COMBO (add a side and drink) – Large', '$11.49']],
        tags: MEATS4, popular: true,
      },
      {
        id: 'bbq-nachos', name: 'BBQ Nachos', price: '$9.99',
        lines: ['Pork, Chicken, Ham, or Turkey', 'Crispy tortilla chips, creamy queso, jalapeños, lettuce, shredded cheddar cheese, sour cream, and choice of sauce'],
        extras: [['Make it LARGE nachos', '$13.99']],
        tags: MEATS4,
      },
      {
        id: 'super-stuffie-tater', name: 'Super Stuffie Tater', price: '$6.99', photo: 'stuffie-taters', photoAlt: 'LawLers Super Stuffie Taters loaded with pulled pork, cheese and chives',
        lines: ['With butter, sour cream, cheese, and chives'],
        extras: [['Pork, Chicken, Ham, Turkey, or Sausage Link', '$9.99']],
        note: 'Alabama Department of Tourism & Year of Alabama Food ‘100 Dishes to Eat in Alabama Before You Die’',
        tags: [...MEATS4, 'sausage'], popular: true,
      },
      {
        id: 'super-salad', name: 'Super Salad', price: '$6.99',
        lines: ['Fresh greens, tomatoes, cucumbers, croutons, shredded cheddar cheese, cranberries, and choice of premium dressing'],
        extras: [['Pork, Chicken, Ham, or Turkey', '$9.99']],
        tags: MEATS4,
      },
    ],
  },
  {
    id: 'plates', name: 'Plates', kicker: 'All plates come with 2 sides, sauce, and a roll',
    items: [
      {
        id: 'pulled-pork-plate', name: 'Pulled Pork Plate', price: '$11.99', photo: 'rib-plate', photoAlt: 'LawLers barbecue plate with sides and a roll',
        lines: ['Pick 1:', 'Pork, Chicken, Ham, Turkey, 1/4 Rib Slab, Sausage Link, or Chicken Leg Quarter'],
        tags: [...MEATS4, 'ribs', 'sausage'], popular: true,
      },
      {
        id: 'combo-plate', name: 'Combo Plate', price: '$14.99',
        lines: ['Pick 2:', 'Pork, Chicken, Ham, Turkey, 1/4 Rib Slab, Sausage Link, or Chicken Leg Quarter'],
        tags: [...MEATS4, 'ribs', 'sausage'],
      },
      {
        id: 'kids-plate', name: 'Kids Plate', price: '$7.99',
        lines: ['Choice of Pork, Chicken, Ham, or Turkey', 'Includes choice of side item, snack, and kids drink'],
        tags: [...MEATS4, 'kids'],
      },
    ],
  },
  {
    id: 'ribs', name: 'Ribs', kicker: 'Rib slabs include sauce and a roll. Rib plates include two sides, sauce, and a roll',
    link: { href: '/bbq-ribs/', label: 'More about our St. Louis style ribs' },
    items: [
      {
        id: 'rib-slab', name: 'Slab', photo: 'ribs-sauce', photoAlt: 'St. Louis style ribs with LawLers sauce',
        sizes: [['Quarter Slab', '$7.99'], ['Half Slab', '$12.99'], ['Full Slab', '$21.99']],
        tags: ['ribs'], popular: true,
      },
      {
        id: 'rib-plate', name: 'Plate',
        sizes: [['Quarter Slab', '$11.99'], ['Half Slab', '$15.99'], ['Full Slab', '$24.99']],
        tags: ['ribs'],
      },
    ],
  },
  {
    id: 'sides', name: 'Sides',
    items: [
      {
        id: 'southern-sides', name: 'BBQ Beans, Potato Salad, Cole Slaw, Green Beans, Tasty Mac N Cheese', photo: 'sides-beans-slaw-mac', photoAlt: 'bbq sides',
        sizes: [['Small', '$2.99'], ['½ Pint', '$3.99'], ['Pint', '$5.99'], ['Quart', '$11.99'], ['½ Gallon', '$18.99'], ['Gallon', '$32.99']],
        tags: ['sides'],
      },
      { id: 'potato-chips', name: 'Potato Chips', sizes: [['Small', '$2.99'], ['Large', '$4.99']], tags: ['sides'] },
    ],
  },
  {
    id: 'bacon', name: 'Bacon for a Buck!', callout: true,
    items: [{ id: 'bacon-for-a-buck', name: 'Add crumbled bacon to any menu item for $1', price: '$1', tags: [] }],
  },
  {
    id: 'twosday', name: 'Twosday Deal', callout: true,
    items: [
      {
        id: 'twosday-deal', name: 'Super Stuffies 2 for $16', price: '2 for $16',
        lines: ['Choice of Pork – Chicken – Ham – Turkey – Sausage Link', 'Alabama Department of Tourism & Year of Alabama Food ‘100 Dishes to Eat in Alabama Before You Die’'],
        tags: [...MEATS4, 'sausage', 'deal'],
      },
    ],
  },
  {
    id: 'by-the-pound', name: 'By the Pound', kicker: 'Slowly smoked and hand-pulled, includes sauce',
    items: [
      {
        id: 'meat-by-the-pound', name: 'Pork, Chicken, Ham, Turkey, or Sausage Rope', price: '$14.99', photo: 'pulled-pork', photoAlt: 'hand-pulled pork with LawLers sauce and pickles',
        lines: ['Available in Heat-Up and Eat-Up Cold Packs'],
        tags: [...MEATS4, 'sausage', 'family'],
      },
    ],
  },
  {
    id: 'family-specials', name: 'Family Specials', kicker: 'All Family Specials come with sauce',
    footer: ['Ask us about substitution options.', 'Need cutlery or plates? Just ask!'],
    items: [
      {
        id: 'family-1', name: '#1 Special', price: '$27.99', feeds: [3, 4],
        lines: ['1lb Meat – 8 Buns – Pint Side – Half Pint Slaw', 'Choice of Pork, Chicken, Ham, or Turkey', '(Feeds 3-4 folks)'],
        tags: [...MEATS4, 'family'],
      },
      {
        id: 'family-2', name: '#2 Special', price: '$54.99', feeds: [6, 8],
        lines: ['2lb Meat – 12 Buns – 2 Quart Sides – Pint Slaw', 'Choice of Pork, Chicken, Ham, or Turkey', '(Feeds 6-8 folks)'],
        tags: [...MEATS4, 'family'],
      },
      {
        id: 'family-3', name: '#3 Rib Special', price: '$54.99', feeds: [4, 5], photo: 'rib-special', photoAlt: 'LawLers #3 Rib Special with sides and rolls',
        lines: ['3 Half Slabs – 3 Pint Sides – 6 Rolls', '(Feeds 4-5 folks)'],
        tags: ['ribs', 'family'],
      },
      {
        id: 'saturday-super-saver', name: 'Saturday Super Saver', price: '$39.99', photo: 'saturday-super-saver', photoAlt: 'Saturday Super Saver family meal deal',
        lines: ['Offer available every Saturday (ONLY)', '1 ½lb of Any BBQ Meat – 1 Qt Side of Choice', '1 Gallon Iced Tea – Large Banana Pudding'],
        tags: [...MEATS4, 'family', 'deal'],
      },
    ],
  },
  {
    id: 'piggy-packs', name: 'Piggy Packs', kicker: 'When Company’s Comin’',
    footer: ['HAVE A PICNIC WITH FRIENDS AND FAMILY!'],
    items: [
      {
        id: 'piggy-pack', name: 'Piggy Pack', photo: 'catering-spread', photoAlt: 'LawLers barbecue catering spread with Southern sides and rolls',
        sizes: [['20 Folks', '$174.99'], ['30 Folks', '$262.49'], ['50 Folks', '$437.49']],
        lines: ['Includes pulled pork, buns, slaw, 2 sides, sauce, plates, cups, ice, Tasty Tea, cutlery, and serving utensils'],
        tags: ['pork', 'family'],
      },
    ],
  },
  {
    id: 'brunswick-stew', name: 'Brunswick Stew', kicker: 'Old southern recipe of smoked meat and vegetables in a tomato base',
    items: [
      {
        id: 'brunswick-stew-item', name: 'Brunswick Stew', photo: 'brunswick-stew', photoAlt: 'LawLers Brunswick stew with crackers',
        lines: ['Seasonal, served HOT between Labor Day and Memorial Day'],
        sizes: [['½ Pint', '$3.99'], ['Pint', '$6.99'], ['Quart', '$11.99'], ['½ Gallon', '$19.99'], ['Gallon', '$35.99']],
        tags: ['seasonal'],
      },
    ],
  },
  {
    id: 'desserts', name: 'Desserts',
    items: [
      { id: 'tasty-delite-cup', name: 'Tasty Delite Cup', price: '$3.49', lines: ['Cherry topped cheesecake with graham cracker crust'], tags: ['dessert'] },
      { id: 'pecan-pie-slice', name: 'Pecan Pie Slice', price: '$3.49', tags: ['dessert'] },
      { id: 'banana-pudding', name: 'Banana Pudding', price: '$3.99', extras: [['Upgrade to large', '$6.99']], tags: ['dessert'] },
      { id: 'seasonal-hand-pie', name: 'Seasonal Hand Pie', price: '$3.49', photo: 'hand-pie', photoAlt: 'LawLers seasonal hand pie', lines: ['A seasonal rotation of fruit and pudding pies.'], tags: ['dessert', 'seasonal'] },
    ],
  },
  {
    id: 'sauces', name: 'Sauces',
    items: [
      { id: 'sauce-bottle', name: 'Bottle', price: '$5.99', photo: 'sauces-and-bun', photoAlt: 'lawlers bbq sauce', lines: ['Sweet Red BBQ – Tangy White – Mild Vinegar – Hot'], tags: [] },
    ],
  },
  {
    id: 'drinks', name: 'Drinks',
    items: [
      { id: 'fountain-drink', name: 'Fountain Drink', sizes: [['20oz', '$1.99'], ['30oz', '$2.99']], tags: ['drink'] },
      { id: 'bottled-water', name: 'Bottled Water', price: '$1.99', tags: ['drink'] },
      { id: 'tea-by-the-gallon', name: 'Tea by the Gallon', price: '$4.99', tags: ['drink', 'family'] },
      { id: 'bag-of-ice', name: 'Bag of Ice', price: '$1.99', tags: ['drink'] },
    ],
  },
];

// Filter chips shown above the menu.
const filters = [
  { id: 'all', label: 'Everything' },
  { id: 'pork', label: 'Pork' },
  { id: 'chicken', label: 'Chicken' },
  { id: 'turkey', label: 'Turkey' },
  { id: 'ham', label: 'Ham' },
  { id: 'ribs', label: 'Ribs' },
  { id: 'sausage', label: 'Sausage' },
  { id: 'family', label: 'Feeds a crowd' },
  { id: 'deal', label: 'Deals' },
];

// Day-of-week deals (0 = Sunday). Shown as "today's deal" site-wide.
const deals = {
  2: { id: 'twosday', title: 'Twosday Deal', line: 'Super Stuffies 2 for $16', detail: 'Choice of Pork – Chicken – Ham – Turkey – Sausage Link', href: '/menu/#twosday' },
  6: { id: 'saturday', title: 'Saturday Super Saver', line: 'Only $39.99', detail: '1 ½lb of Any BBQ Meat – 1 Qt Side of Choice – 1 Gallon Iced Tea – Large Banana Pudding', href: '/menu/#family-specials' },
};

// "How many are you feeding?" helper. Ranges and prices come straight from the menu above
// and the catering page. Per-person catering applies from 20 guests (20 minimum, increments of 10).
const crew = [
  { min: 1, max: 2, pick: 'Plates & sandwiches', why: 'A BBQ Sandwich is $5.99 and a Pulled Pork Plate with 2 sides is $11.99.', href: '/menu/#favorites' },
  { min: 3, max: 4, pick: '#1 Special – $27.99', why: '1lb Meat – 8 Buns – Pint Side – Half Pint Slaw. Feeds 3-4 folks.', href: '/menu/#family-specials' },
  { min: 4, max: 5, pick: '#3 Rib Special – $54.99', why: '3 Half Slabs – 3 Pint Sides – 6 Rolls. Feeds 4-5 folks.', href: '/menu/#family-specials', alt: true },
  { min: 5, max: 8, pick: '#2 Special – $54.99', why: '2lb Meat – 12 Buns – 2 Quart Sides – Pint Slaw. Feeds 6-8 folks.', href: '/menu/#family-specials' },
  { min: 9, max: 19, pick: 'Meat by the pound + sides', why: 'Pulled meat is $14.99 a pound (a pound feeds 4). Sides by the quart, half gallon or gallon.', href: '/menu/#by-the-pound' },
  { min: 20, max: 29, pick: 'Piggy Pack for 20 – $174.99', why: 'Pulled pork, buns, slaw, 2 sides, sauce, plates, cups, ice, Tasty Tea, cutlery, and serving utensils.', href: '/menu/#piggy-packs' },
  { min: 30, max: 49, pick: 'Piggy Pack for 30 – $262.49', why: 'Everything for a picnic, or build a catering order from $5.99 per person.', href: '/menu/#piggy-packs' },
  { min: 50, max: 149, pick: 'Piggy Pack for 50 – $437.49 or catering', why: 'Catering packages start at $5.99 per person with a 20 person minimum.', href: '/catering/' },
  { min: 150, max: 9999, pick: 'Full-service catering', why: 'We offer full-service catering for events serving 150 guests or more.', href: '/catering/' },
];

module.exports = { sections, filters, deals, crew };
