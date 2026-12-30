// All 15 LawLers restaurants. One entry drives the location page, the store finder,
// the order sheet, the map, schema.org markup and the sitemap.
//
// lat/lng come from the Google Maps embed already used on each live location page.
// `seo` is copied from the live page so titles and descriptions are unchanged.
const ORDER = 'https://order.incentivio.com/c/lawlersbarbecue/locations/';

const locations = [
  {
    slug: 'south-parkway-hsv-al',
    name: 'South Parkway', area: 'Huntsville, AL', navName: 'South Parkway HSV, AL', h1: 'South Parkway HSV BBQ',
    street: '11310 South Parkway SW', city: 'Huntsville', state: 'AL', zip: '35803',
    landmark: 'Corner of Magna Carta and Parkway. Just north of Redstone Road. Inside dining for 25. Patio seats for 4.',
    phone: '2568825404', lat: 34.622415, lng: -86.566357,
    embed: 'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d6566.555948158058!2d-86.56635733596802!3d34.62241506520299!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x25d65f28a14083d!2sLawLers%20Barbecue!5e0!3m2!1sen!2sus!4v1601050301714!5m2!1sen!2sus',
    order: ORDER + 'southpkwyhuntsvilleal', cateringOrder: ORDER + 'cateringsouthpkwyhuntsvilleal',
    photo: 'store-south-parkway', photoAlt: 'LawLers Barbecue on South Parkway in Huntsville, AL', hub: 'huntsville-al',
    seo: { title: 'South Parkway | Huntsville BBQ | Barbecue Restaurant', desc: 'LawLers BBQ is located off South Parkway. Just north of Redstone Road. Try our BBQ Sandwich Today!' },
  },
  {
    slug: 'whitesburg-hsv-al',
    name: 'Whitesburg Dr.', area: 'Huntsville, AL', navName: 'Whitesburg Dr. HSV, AL', h1: 'Whitesburg Dr. HSV BBQ',
    street: '5004A Whitesburg Drive Suite A', city: 'Huntsville', state: 'AL', zip: '35802',
    landmark: 'Corner Airport Road/Whitesburg Drive. Attached to the Shell station. Seats approximately 20 inside.',
    phone: '2568801286', lat: 34.690988, lng: -86.568679,
    embed: 'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d13122.250281591612!2d-86.568679!3d34.690988!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x4edaae344161896b!2sLawLers%20Barbecue!5e0!3m2!1sen!2sus!4v1601051035785!5m2!1sen!2sus',
    order: ORDER + 'whitesburghuntsvilleal', cateringOrder: ORDER + 'cateringwhitesburghuntsvilleal',
    photo: 'store-whitesburg', photoAlt: 'LawLers Barbecue on Whitesburg Drive in Huntsville, AL', hub: 'huntsville-al',
    seo: { title: 'Whitesburg Drive | Huntsville BBQ | Barbecue Restaurant', desc: 'LawLers BBQ located off Whitesburg Drive. Corner of Airport Road/Whitesburg Drive. Come Try Our Super Stuffie BBQ Tater!' },
  },
  {
    slug: 'winchester-rd-hsv-al',
    name: 'Winchester Rd.', area: 'Huntsville, AL', navName: 'Winchester Rd. HSV, AL', h1: 'Winchester Rd. HSV BBQ',
    street: '1894 Winchester Rd NE', city: 'Huntsville', state: 'AL', zip: '35811',
    landmark: '',
    phone: '2569294425', lat: 34.812541, lng: -86.502849,
    embed: 'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d818.9344191561523!2d-86.502849!3d34.81254100000001!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88623f03dac7dfc9%3A0xed33cad625d966ea!2sLawLers%20Barbecue!5e0!3m2!1sen!2sus!4v1601396527085!5m2!1sen!2sus',
    order: ORDER + 'winchesterrdhuntsvilleal', cateringOrder: ORDER + 'cateringwinchesterrdhuntsvilleal',
    photo: 'store-winchester', photoAlt: 'LawLers Barbecue on Winchester Road in Huntsville, AL', hub: 'huntsville-al',
    seo: { title: 'Winchester Road | Huntsville BBQ | Barbecue Restaurant', desc: 'LawLers BBQ located off Winchester Road. Come Try Our Super Stuffie BBQ Tater & BBQ Beans!' },
  },
  {
    slug: 'hughes-rd-madison-al',
    name: 'Hughes Rd.', area: 'Madison, AL', navName: 'Hughes Rd. Madison, AL', h1: 'Hughes Rd. Madison BBQ',
    street: '544 Hughes Road', city: 'Madison', state: 'AL', zip: '35758',
    landmark: 'South of Bob Jones High School, across from Dominoes. Inside dining for 65. Patio seating for 40.',
    phone: '2567720590', lat: 34.711495, lng: -86.742455,
    embed: 'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d13118.99842218223!2d-86.742455!3d34.711495!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x6bfb73cfb51692e3!2sLawLers%20Barbecue!5e0!3m2!1sen!2sus!4v1601050157531!5m2!1sen!2sus',
    order: ORDER + 'hughesroadmadisonal', cateringOrder: ORDER + 'cateringhughesroadmadisonal',
    photo: 'store-hughes-rd', photoAlt: 'bbq madison al', hub: 'madison-al',
    seo: { title: 'Hughes Road | Madison BBQ | Barbecue Restaurant', desc: 'LawLers BBQ is located off Hughes Road in Madison. South of Bob Jones High. Try our BBQ Nachos Today!' },
  },
  {
    slug: 'county-line-madison-al-bbq',
    name: 'County Line Rd.', area: 'Madison, AL', navName: 'County Line Rd. Madison, AL', h1: 'County Line Rd, Madison BBQ',
    street: '12143 County Line Rd', city: 'Madison', state: 'AL', zip: '35758',
    landmark: 'Previously Bruster’s, this location is just north east of the County Line Publix.',
    phone: '2568502590', lat: 34.732995, lng: -86.785772,
    embed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3278.8968197904132!2d-86.7857717!3d34.7329951!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88626681ea4cfbc1%3A0x75e93641a9ebe248!2s12143%20County%20Line%20Rd%2C%20Madison%2C%20AL%2035758!5e0!3m2!1sen!2sus!4v1745434099051!5m2!1sen!2sus',
    order: ORDER + 'countylineal', cateringOrder: '',
    photo: 'store-county-line', photoAlt: 'madison county line bbq drive thru', hub: 'madison-al',
    seo: { title: 'LawLers Barbecue Madison, AL | County Line BBQ Restaurant & Catering', desc: 'Visit LawLers Barbecue on County Line Road in Madison, AL for slow-smoked meats, classic Southern sides, and convenient catering. A local favorite for BBQ lovers near you.' },
  },
  {
    slug: 'jeff-rd-monrovia-al',
    name: 'Jeff Rd.', area: 'Monrovia, AL', navName: 'Jeff Rd. Monrovia, AL', h1: 'Jeff Rd. Monrovia BBQ',
    street: '1047 Jeff Road Suite 10', city: 'Monrovia', state: 'AL', zip: '35806',
    landmark: 'Across from Monrovia Elementary School.',
    phone: '2568308200', lat: 34.785491, lng: -86.713702,
    embed: 'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d13107.250674364148!2d-86.713702!3d34.785491!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x12554f81523bbe26!2sLawLers%20Barbecue!5e0!3m2!1sen!2sus!4v1601049825900!5m2!1sen!2sus',
    order: ORDER + 'jeffrdmonroviaal', cateringOrder: ORDER + 'cateringjeffrdmonrovia',
    photo: 'stuffie-taters', photoAlt: 'LawLers Super Stuffie Taters loaded with pulled pork', hub: '',
    seo: { title: 'Jeff Road | Monrovia/Madison BBQ | Barbecue Restaurant', desc: 'LawLers BBQ is located off Jeff Road in Monrivia. Across from Monrovia Elementry. Try our BBQ Pulled Pork Plate!' },
  },
  {
    slug: 'harvest-al',
    name: 'Harvest', area: 'Harvest, AL', navName: 'Harvest, AL', h1: 'Harvest, AL BBQ',
    street: '5856 AL-53 Suite A', city: 'Harvest', state: 'AL', zip: '35749',
    landmark: '',
    phone: '2568705557', lat: 34.845635, lng: -86.71645,
    embed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6548.842986557472!2d-86.71645005412601!3d34.84563510569779!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x886242edffc9d745%3A0x62dad5f210a7ddf3!2sLaw%20Lers%20Tasty%20Barbecue!5e0!3m2!1sen!2sus!4v1718821561979!5m2!1sen!2sus',
    order: ORDER + 'harvestal', cateringOrder: ORDER + 'cateringharvestal',
    photo: 'store-harvest', photoAlt: 'Harvest BBQ restaurant', hub: '',
    seo: { title: 'Harvest, AL BBQ | LawLers Barbecue Restaurant', desc: 'LawLers BBQ is located off of Highway 53 in Harvest, Alabama. In front of Publix. Try our BBQ Sandwich Today!' },
  },
  {
    slug: 'meridianville-al',
    name: 'Meridianville', area: 'Meridianville, AL', navName: 'Meridianville, AL', h1: 'Meridianville, AL BBQ',
    street: '11818 Hwy 231/431 North, Suite A', city: 'Meridianville', state: 'AL', zip: '35759',
    landmark: '1/2 mile south of McDonalds. Inside dining for 36. Patio seats for 4.',
    phone: '2568286677', lat: 34.856269, lng: -86.570789,
    embed: 'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d13095.993365964003!2d-86.57078900000002!3d34.856269!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x938810697156d69c!2sLawLers%20Barbecue!5e0!3m2!1sen!2sus!4v1600886507226!5m2!1sen!2sus',
    order: ORDER + 'meridianvilleal', cateringOrder: ORDER + 'cateringmeridianvilleal',
    photo: 'catering-spread', photoAlt: 'LawLers barbecue catering spread with Southern sides and rolls', hub: '',
    seo: { title: 'Meridianville, AL | LawLers Barbecue Restaurant', desc: 'LawLers BBQ located in Meridianville, Alabama. Off of Hwy 431. Try our BBQ Sandwich Today!' },
  },
  {
    slug: 'hampton-cove-al',
    name: 'Hampton Cove', area: 'Owens Cross Roads, AL', navName: 'Hampton Cove, AL', h1: 'Hampton Cove BBQ',
    street: '6727 Highway 431 South, Suite N', city: 'Owens Cross Roads', state: 'AL', zip: '35767',
    landmark: 'We are right behind McDonalds and beside Publix at the main intersection on Hwy 431 in the Hampton Center.',
    phone: '2565853247', lat: 34.663465, lng: -86.502281,
    embed: 'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d71107.15147882368!2d-86.5022813740323!3d34.66346520171436!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x7bfb95cb883ee526!2sLawLers%20Barbecue!5e0!3m2!1sen!2sus!4v1601049545908!5m2!1sen!2sus',
    order: ORDER + 'hamptoncoveal', cateringOrder: ORDER + 'cateringhamptoncoveal',
    photo: 'stuffies-and-ribs', photoAlt: 'bbq potatoes and ribs', hub: '',
    seo: { title: 'Hampton Cove | LawLers Barbecue Restaurant', desc: 'LawLers BBQ located Hampton Cove. Off of Hwy 431 in Huntsville. Try our BBQ Loaded Potatoes Today!' },
  },
  {
    slug: 'athens-al',
    name: 'Athens', area: 'Athens, AL', navName: 'Athens, AL', h1: 'Athens, AL BBQ',
    street: '1506 Highway 72 East', city: 'Athens', state: 'AL', zip: '35611',
    landmark: 'Right across from McDonalds and in front of Cracker Barrel. Inside dining for 64, with old boat house look and classic fishing decor. Church pew seating too!',
    phone: '2562331818', lat: 34.781854, lng: -86.937596,
    embed: 'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d13107.828602522955!2d-86.937596!3d34.781854!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x90aab854e078dcf0!2sLawLers%20Barbecue!5e0!3m2!1sen!2sus!4v1600882593327!5m2!1sen!2sus',
    order: ORDER + 'athensal', cateringOrder: ORDER + 'cateringathensal',
    photo: 'ribs-sauce', photoAlt: 'ribs near me', hub: '',
    seo: { title: 'Athens, Alabama | Athens BBQ | Barbecue Restaurant', desc: 'LawLers BBQ is located off Hwy 72 in Athens, Alabama. Across From Cracker Barrel. Try our BBQ Pulled Pork Plates Today!' },
  },
  {
    slug: 'decatur-al',
    name: 'Decatur', area: 'Decatur, AL', navName: 'Decatur, AL', h1: 'Decatur, AL BBQ',
    street: '725 Beltline Rd SW', city: 'Decatur', state: 'AL', zip: '35601',
    landmark: '',
    phone: '2568221006', altPhones: [{ label: 'Secondary', number: '256-822-1007' }, { label: 'Fax', number: '256-822-1008' }],
    lat: 34.559272, lng: -86.997417,
    embed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3285.774195507098!2d-86.9974165847715!3d34.55927218047108!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x886283a2c6ccad47%3A0x46eb5501ff64cc74!2sLawLers%20Barbecue!5e0!3m2!1sen!2sus!4v1600881978468!5m2!1sen!2sus',
    order: ORDER + 'decatural', cateringOrder: ORDER + 'cateringdecatural',
    photo: 'store-decatur', photoAlt: 'LawLers Barbecue on Beltline Road in Decatur, AL', hub: '',
    seo: { title: 'Decatur, AL BBQ | LawLers Barbecue Restaurant', desc: 'LawLers BBQ is located off of Beltline Road in Decatur, Alabama. Near Walmart. Try our BBQ Sandwich Today!' },
  },
  {
    slug: 'cullman-al',
    name: 'Cullman', area: 'Cullman, AL', navName: 'Cullman, AL', h1: 'Cullman, AL BBQ',
    street: '5781 AL-157', city: 'Cullman', state: 'AL', zip: '35058',
    landmark: 'Right in front of Wal-Mart.',
    phone: '2567475157', lat: 34.206104, lng: -86.871044,
    embed: 'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d13198.64917051414!2d-86.871044!3d34.206104!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x53c8fbb7cf4ff2d7!2sLawLers%20Barbecue!5e0!3m2!1sen!2sus!4v1600883526767!5m2!1sen!2sus',
    order: ORDER + 'cullmanal', cateringOrder: ORDER + 'cateringcullmanal',
    photo: 'store-cullman', photoAlt: 'cullman al bbq', hub: '',
    seo: { title: 'Cullman, Alabama | LawLers Barbecue Restaurant', desc: 'LawLers BBQ located in Cullman, Alabama. Right next to Interstate 65. Try our BBQ Sandwich Today!' },
  },
  {
    slug: 'muscle-shoals-al',
    name: 'Muscle Shoals', area: 'Muscle Shoals, AL', navName: 'Muscle Shoals, AL', h1: 'Muscle Shoals, AL BBQ',
    street: '808 Avalon Avenue', city: 'Muscle Shoals', state: 'AL', zip: '35661',
    landmark: '',
    phone: '2563207062', altPhones: [{ label: 'Fax', number: '256-978-5737' }],
    lat: 34.74427, lng: -87.661873,
    embed: 'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d13113.797698264552!2d-87.661873!3d34.74427!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x7c015dcd16ca367b!2sLawLers%20Barbecue!5e0!3m2!1sen!2sus!4v1600882805994!5m2!1sen!2sus',
    order: ORDER + 'muscleshoalsal', cateringOrder: ORDER + 'cateringmuscleshoals',
    photo: 'store-muscle-shoals', photoAlt: 'LawLers Barbecue in Muscle Shoals, AL', hub: '',
    seo: { title: 'Muscle Shoals, Alabama | Barbecue Restaurant', desc: 'LawLers Barbecue located in Muscle Shoals, Alabama. Try our BBQ Sandwich and Tasty Delites for something sweet!' },
  },
  {
    slug: 'killen-al',
    name: 'Killen', area: 'Killen, AL', navName: 'Killen, AL', h1: 'Killen, AL BBQ',
    street: '1333 US-72', city: 'Killen', state: 'AL', zip: '35645',
    landmark: 'Found on 72 as you head towards Florence.',
    phone: '2562725464', lat: 34.857255, lng: -87.546523,
    embed: 'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d13095.836400544868!2d-87.546523!3d34.857255!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x542b654ab7c1ba23!2sLawLers%20Barbecue!5e0!3m2!1sen!2sus!4v1600885928541!5m2!1sen!2sus',
    order: ORDER + 'killenal', cateringOrder: ORDER + 'cateringkillenal',
    photo: 'store-killen', photoAlt: 'bbq killen al', hub: '',
    seo: { title: 'Killen, Alabama | LawLers Barbecue Restaurant', desc: 'LawLers BBQ located in Killen Alabama. Off of Hwy 72 headed towards Florence. Try our BBQ Pulled Pork Plate Today!' },
  },
  {
    slug: 'lewisburg-tn',
    name: 'Lewisburg', area: 'Lewisburg, TN', navName: 'Lewisburg, TN', h1: 'Lewisburg, TN BBQ',
    street: '1303 N Ellington Pkwy', city: 'Lewisburg', state: 'TN', zip: '37091',
    landmark: '',
    phone: '9313595990', lat: 35.443628, lng: -86.822295,
    embed: 'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d84975.40968982878!2d-86.82229503788709!3d35.44362810515726!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0xa1733d3f7f8f7171!2sLawLers%20Barbecue!5e0!3m2!1sen!2sus!4v1601052514444!5m2!1sen!2sus',
    order: ORDER + 'lewisburgtn', cateringOrder: ORDER + 'cateringlewisburgtn',
    photo: 'pork-sandwich', photoAlt: 'bbq sandwich', hub: '',
    seo: { title: 'Lewisburg Tennessee | Lewisburg BBQ | Barbecue Restaurant', desc: 'LawLers BBQ located in Lewisburg Tennessee. Come Try The Best BBQ sandwhich in Lewisburg!' },
  },
];

// Derived fields.
for (const l of locations) {
  l.url = `/${l.slug}/`;
  l.phoneDisplay = l.phone.replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3');
  l.address = `${l.street}, ${l.city}, ${l.state} ${l.zip}`;
  l.directions = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(`LawLers Barbecue, ${l.address}`);
  // Display order used everywhere a full list is shown (matches the current site's order).
}

// City hub pages that group several restaurants.
const hubs = {
  'huntsville-al': { name: 'Huntsville', stores: ['winchester-rd-hsv-al', 'whitesburg-hsv-al', 'south-parkway-hsv-al'] },
  'madison-al': { name: 'Madison', stores: ['county-line-madison-al-bbq', 'hughes-rd-madison-al'] },
};

// Nearby towns people search from that don't have their own restaurant. Used only by the
// store finder so typing "Hazel Green" or "Florence" finds the closest LawLers.
// Coordinates are town centres (approximate) — they only need to be good enough to rank distance.
const towns = [
  ['Huntsville', 34.7304, -86.5861], ['Madison', 34.6993, -86.7483], ['Athens', 34.8029, -86.9717],
  ['Decatur', 34.6059, -86.9833], ['Cullman', 34.1748, -86.8436], ['Muscle Shoals', 34.7448, -87.6675],
  ['Florence', 34.7998, -87.6773], ['Sheffield', 34.7651, -87.6986], ['Tuscumbia', 34.7312, -87.7025],
  ['Killen', 34.8629, -87.5375], ['Rogersville', 34.8257, -87.2947], ['Lewisburg', 35.4492, -86.7889],
  ['Harvest', 34.8556, -86.7508], ['Monrovia', 34.7890, -86.7203], ['Meridianville', 34.8515, -86.5722],
  ['Hazel Green', 34.9323, -86.5719], ['New Market', 34.9101, -86.4278], ['Toney', 34.9001, -86.7150],
  ['Owens Cross Roads', 34.5884, -86.4589], ['Hampton Cove', 34.6590, -86.4860], ['New Hope', 34.5370, -86.3944],
  ['Gurley', 34.7023, -86.3747], ['Ardmore', 34.9920, -86.8467], ['Elkmont', 34.9290, -86.9742],
  ['Tanner', 34.7312, -86.9697], ['Hartselle', 34.4434, -86.9353], ['Priceville', 34.5251, -86.8947],
  ['Trinity', 34.6068, -87.0875], ['Moulton', 34.4812, -87.2934], ['Good Hope', 34.1159, -86.8636],
  ['Hanceville', 34.0607, -86.7675], ['Arab', 34.3181, -86.4958], ['Guntersville', 34.3581, -86.2947],
  ['Fayetteville', 35.1520, -86.5706], ['Pulaski', 35.1998, -87.0308], ['Columbia', 35.6151, -87.0353],
  ['Shelbyville', 35.4834, -86.4603], ['Chapel Hill', 35.6262, -86.6933], ['Cornersville', 35.3615, -86.8394],
  ['Redstone Arsenal', 34.6840, -86.6470],
];


// ZIP codes people are likely to type that have no restaurant of their own, with an approximate centre.
// Only used to sort restaurants by distance in the store finder (results are labelled "approximate").
// ZIPs that do have a restaurant use that restaurant's exact position instead.
const zips = {
  35801: [34.72, -86.56], 35805: [34.71, -86.62], 35806: [34.76, -86.68], 35808: [34.68, -86.65], 35810: [34.8, -86.6], 35816: [34.74, -86.63], 35824: [34.65, -86.75], 35898: [34.68, -86.65],
  35741: [34.72, -86.47], 35748: [34.7, -86.37], 35750: [34.93, -86.57], 35756: [34.65, -86.82], 35757: [34.78, -86.74], 35760: [34.54, -86.39], 35761: [34.91, -86.43], 35763: [34.59, -86.46], 35773: [34.9, -86.72],
  35613: [34.83, -86.89], 35614: [34.86, -87.06], 35620: [34.93, -86.97], 35671: [34.73, -86.97], 35739: [34.99, -86.85],
  35603: [34.53, -86.96], 35640: [34.44, -86.94], 35673: [34.61, -87.09], 35650: [34.48, -87.29],
  35055: [34.17, -86.84], 35057: [34.12, -86.94], 35077: [34.06, -86.77], 35016: [34.32, -86.5], 35976: [34.36, -86.29],
  35630: [34.8, -87.68], 35633: [34.87, -87.75], 35634: [34.92, -87.6], 35660: [34.77, -87.7], 35674: [34.73, -87.7], 35652: [34.83, -87.29],
  37334: [35.15, -86.57], 38478: [35.2, -87.03], 38401: [35.62, -87.04], 37160: [35.48, -86.46], 37034: [35.63, -86.69], 37047: [35.36, -86.84], 38449: [35.0, -86.85],
};

module.exports = { locations, hubs, towns, zips };
