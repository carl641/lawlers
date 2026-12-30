// Catering menu, transcribed from the current /catering/ page. The page, the estimator
// and the FAQ schema all read from this file.
const MIN = 20, STEP = 10; // "20 person minimum (increments of 10 afterwards)"

const packages = [
  {
    id: 'southern-smoker', name: 'Southern Smoker', perPerson: 7.99, photo: 'pulled-pork-cutout', photoAlt: 'pulled pork',
    blurb: 'Our Southern Smoker is the perfect option for those looking to feed a large group without breaking the bank! It features your choice of any 1 of our tender and juicy pulled meats served with any 2 side items, your choice of either dinner rolls or sandwich buns, and your choice of sauce. (Choice of pork, ham, chicken, or turkey.)',
    picks: ['Choose ONE Meat', 'Choose Any TWO Sides', 'Choose Your Sauce AND Select Your Bread'],
  },
  {
    id: 'pitmaster-special', name: 'Pitmaster Special', perPerson: 14.99, photo: 'pulled-meats-cutout', photoAlt: 'pulled bbq meats',
    blurb: 'Looking for a little more variety? Our Pitmaster Special is perfect for those looking to satisfy even the heartiest of appetites! It features your choice of any 2 of our tender and juicy meats served with any 3 side items, your choice of either dinner rolls or sandwich buns, and your choice of sauce.',
    picks: ['Choose TWO Meats', 'Choose Any THREE Sides', 'Choose Your Sauce AND Select Your Bread'],
  },
  {
    id: 'sandwich-tray', name: 'Sandwich Tray', perPerson: 5.99, photo: 'sandwich-tray', photoAlt: 'bbq sandwich',
    blurb: 'Our Sandwich Tray is perfect for office parties, large family gatherings, or anytime you’ve got to feed a large group in a hurry! Each sandwich tray includes your choice of any of our tender and juicy BBQ meats, mayonnaise, coleslaw, pickles, and your choice of sauce. (Choice of pork, ham, chicken, or turkey.)',
    picks: [],
  },
  {
    id: 'potato-bar', name: 'Potato Bar', perPerson: 11.49, photo: 'stuffie-taters-board', photoAlt: 'bbq potato',
    blurb: 'Named “100 Dishes to Eat in Alabama Before You Die”, our Stuffie Taters are as legendary as they are huge! Each potato bar is served with butter, sour cream, cheese, bacon, and your choice of any of our tender and juicy BBQ meats. (Choice of pork, ham, chicken, or turkey.)',
    picks: [],
  },
];

const alaCarte = [
  { name: 'Pulled Meat by the Pound (Feeds 4)', lines: ['Pork, Chicken, Ham, or Turkey'], sizes: [['Per pound', '$14.99']] },
  { name: 'St. Louis Style Ribs (Feeds 2-4)', sizes: [['Full Slab (12 bones)', '$21.49']] },
  { name: 'Southern Sides', lines: ['BBQ Beans, Potato Salad, Cole Slaw, Green Beans, Tasty Mac'], sizes: [['Quart (feeds 5-6)', '$11.99'], ['Half Gallon (feeds 10-12)', '$18.99'], ['Gallon (feeds 20-24)', '$32.99']] },
  { name: 'Sliced Dill Pickles', sizes: [['Pint', '$5.99']] },
  { name: 'Stuffie Taters', lines: ['Served with butter, sour cream, and cheese'], sizes: [['5 Stuffie Taters', '$34.95']] },
  { name: 'Catering Salad', lines: ['Mixed salad greens, cucumbers, tomatoes, cheese, croutons, and cranberries with choice of dressing: ranch, 1000 island, or fat free Italian'], sizes: [['Half Pan (feeds 10-12)', '$49.99'], ['Full Pan (feeds 20-24)', '$79.99']] },
  { name: 'Bread', sizes: [['12 Sandwich Buns', '$4'], ['12 Dinner Rolls', '$6']] },
  { name: 'Sauce', lines: ['Sweet Red, Tangy White, Mild Vinegar, Hot'], sizes: [['Bottle', '$5.99']] },
];

const desserts = [
  { name: 'Dozen Chocolate Chip Cookies', sizes: [['', '$9.99']] },
  { name: 'Whole Pecan Pie', sizes: [['', '$19.99']] },
  { name: 'Banana Pudding (serves 16-20)', sizes: [['', '$37.99']] },
];

const drinks = [
  { name: 'Gallon Tasty Tea', lines: ['sweet or unsweet (Serves 10)'], sizes: [['', '$4.99']] },
  { name: 'Gallon Lemonade', lines: ['(Serves 10)'], sizes: [['', '$7.99']] },
  { name: 'Bag of Ice', lines: ['(Nugget)'], sizes: [['', '$2']] },
];

const tableware = { perPerson: 0.5, text: 'Includes a plate and cutlery kit $0.50 per person' };

// Delivery fee, from the FAQ: "$30 for orders under $300 and 10% for orders over $300.
// (Our Athens and Hughes Rd locations offer a flat delivery fee of $45.)"
const delivery = { minOrder: 75, flatUnder: 300, flatFee: 30, pctOver: 0.10, flat45: ['athens-al', 'hughes-rd-madison-al'] };

const faq = [
  { q: 'How can I receive my catering order?', a: ['Pick Up – You can pick up your catering order at any one of our locations in AL or TN.', 'Delivery – We offer delivery through a third-party delivery service or from a LawLers team member for a fee. Order minimum for delivery is $75, and all delivery orders require payment through a credit card.', 'Full Service – We offer full-service catering for events serving 150 guests or more. LawLers team members will remain on site to maintain the self-serve buffet line for the scheduled meal service. A full-service catering fee applies for these catered events.'] },
  { q: 'When should I place my catering order?', a: ['Pick Up orders can be scheduled up to 3 months in advance with a 24 hour minimum notice. Delivery orders can be scheduled up to 3 months in advance with a 3 hour minimum notice. Full-Service catering can be scheduled up to 6 months in advance with a 2 week minimum notice.'] },
  { q: 'How do I place my catering order?', a: ['Pick Up orders can be placed in store or on our website and mobile app.', 'Delivery orders can be placed either on our website or directly with our Catering Manager. Full-Service catering orders must be scheduled through our Catering Manager.'] },
  { q: 'How far does LawLers deliver?', a: ['We deliver within 20 miles of any one of our locations.'] },
  { q: 'How much is the delivery fee?', a: ['Our delivery fee is $30 for orders under $300 and 10% for orders over $300. (Our Athens and Hughes Rd locations offer a flat delivery fee of $45.)'] },
  { q: 'How much is the full service catering fee?', a: ['Our Full-Service catering fee varies according to the requirements needed to execute the event as determined by our Catering Manager.'] },
  { q: 'What if my organization is exempt from paying sales tax?', a: ['A sales and use tax exemption certificate qualifies any organization for tax-free status.'] },
  { q: 'How much food should I order?', a: ['We typically suggest ordering 4 ounces of barbecue meat and 8 ounces of any side item per person.'] },
  { q: 'How are items packaged?', a: ['All of our meat and side items are packaged in disposable aluminum serving pans.'] },
  { q: 'Are tableware and serving utensils included?', a: ['All of our catering packages include serving utensils. Tableware is available to purchase separately.'] },
  { q: 'Does LawLers cater on Sundays?', a: ['We do not. All of our restaurants and catering operations are closed on Sunday.'] },
];

module.exports = { MIN, STEP, packages, alaCarte, desserts, drinks, tableware, delivery, faq };
