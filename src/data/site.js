export const SITE = {
  name: 'LuxeHaven Realty',
  tagline: 'Where luxury meets home',
  phone: '+1 (800) 555-0100',
  email: 'info@luxehaven.com',
  address: '1200 Park Avenue, Suite 400, New York, NY 10128',
  hq: { lat: 40.7849, lng: -73.9549 },
  hours: [
    ['Mon – Fri', '9:00 AM – 7:00 PM'],
    ['Saturday', '10:00 AM – 5:00 PM'],
    ['Sunday', 'By appointment'],
  ],
}

export const NAV_LINKS = [
  { to: '/properties?listingType=sale', label: 'Buy', match: 'sale' },
  { to: '/properties?listingType=rent', label: 'Rent', match: 'rent' },
  { to: '/map', label: 'Map Search' },
  { to: '/agents', label: 'Agents' },
  { to: '/services', label: 'Services' },
]

export const MORE_LINKS = [
  { to: '/sell', label: 'Sell With Us' },
  { to: '/locations', label: 'Locations' },
  { to: '/mortgage-calculator', label: 'Mortgage Calculator' },
  { to: '/blog', label: 'Journal' },
  { to: '/about', label: 'About Us' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
]

export const CITIES = [
  { name: 'New York', state: 'NY', lat: 40.7128, lng: -74.006, img: '1496442226666-8d4d0e62e6e9' },
  { name: 'Los Angeles', state: 'CA', lat: 34.0522, lng: -118.2437, img: '1534190760961-74e8c1c5c3da' },
  { name: 'Miami', state: 'FL', lat: 25.7617, lng: -80.1918, img: '1506966953602-c20cc11f75e3' },
  { name: 'San Francisco', state: 'CA', lat: 37.7749, lng: -122.4194, img: '1501594907352-04cda38ebc29' },
  { name: 'Austin', state: 'TX', lat: 30.2672, lng: -97.7431, img: '1531218150217-54595bc2b934' },
  { name: 'Chicago', state: 'IL', lat: 41.8781, lng: -87.6298, img: '1494522855154-9297ac14b55f' },
  { name: 'Seattle', state: 'WA', lat: 47.6062, lng: -122.3321, img: '1502175353174-a7a70e73b362' },
  { name: 'Aspen', state: 'CO', lat: 39.1911, lng: -106.8175, img: '1551524164-687a55dd1126' },
  { name: 'San Diego', state: 'CA', lat: 32.7157, lng: -117.1611, img: '1538964173425-93884d739596' },
  { name: 'Nashville', state: 'TN', lat: 36.1627, lng: -86.7816, img: '1545420333-23a22b7cc7e9' },
  { name: 'Boston', state: 'MA', lat: 42.3601, lng: -71.0589, img: '1501979376754-2ff867a4f659' },
  { name: 'Charleston', state: 'SC', lat: 32.7765, lng: -79.9311, img: '1568515387631-8b650bbcdb90' },
]

export const SERVICES = [
  { icon: 'buy', title: 'Buyer Representation', text: 'Dedicated advisors who search, negotiate and close on your behalf, with access to private and pre-market listings.' },
  { icon: 'sell', title: 'Luxury Selling', text: 'Editorial photography, cinematic video, global exposure and precise pricing strategy to achieve record results.' },
  { icon: 'rent', title: 'Premium Rentals', text: 'Hand-picked furnished and unfurnished residences with flexible lease terms and white-glove onboarding.' },
  { icon: 'invest', title: 'Investment Advisory', text: 'Market analysis, yield modelling and portfolio planning for investors building long-term wealth in real estate.' },
  { icon: 'relocate', title: 'Relocation Concierge', text: 'Moving across the country? We coordinate virtual tours, neighborhood guides, movers, schools and more.' },
  { icon: 'manage', title: 'Property Management', text: 'Tenant screening, maintenance, accounting and reporting so your property performs without the hassle.' },
]

export const STEPS = [
  { n: '01', title: 'Discover', text: 'Tell us what you love. We curate listings that match your lifestyle, budget and timeline.' },
  { n: '02', title: 'Tour', text: 'See homes in person or through immersive virtual tours, scheduled around your calendar.' },
  { n: '03', title: 'Negotiate', text: 'Our advisors negotiate fiercely on your behalf, protecting your interests at every step.' },
  { n: '04', title: 'Move In', text: 'We manage inspections, financing and closing so you can simply turn the key.' },
]

export const FAQS = [
  { cat: 'Buying', q: 'How much do I need for a down payment?', a: 'It varies by loan type. Conventional loans can require as little as 3–5% down, while many luxury and jumbo loans ask for 10–20%. A larger down payment lowers your monthly cost and can remove private mortgage insurance. Use our mortgage calculator to compare scenarios.' },
  { cat: 'Buying', q: 'Should I get pre-approved before touring homes?', a: 'Yes. A pre-approval letter shows sellers you are a serious buyer and tells you exactly what you can borrow, so you can focus on homes in your range.' },
  { cat: 'Buying', q: 'Can international buyers purchase property in the United States?', a: 'Yes. There are generally no citizenship requirements to own U.S. real estate. We work with attorneys and lenders experienced in international transactions to guide financing, taxes and closing.' },
  { cat: 'Selling', q: 'How do you price a luxury home?', a: 'We combine recent comparable sales, current inventory, buyer demand and the unique features of your property to recommend a price that attracts strong offers without leaving value on the table.' },
  { cat: 'Selling', q: 'How long does it take to sell?', a: 'Timelines depend on price, condition, location and season. Well-presented, correctly priced homes often receive offers within weeks, while ultra-luxury properties may take longer to find the right buyer.' },
  { cat: 'Renting', q: 'What do I need to apply for a rental?', a: 'Typically government ID, proof of income, rental history and a credit check. Our team helps you assemble a strong application and move quickly on competitive listings.' },
  { cat: 'Renting', q: 'Are furnished rentals available?', a: 'Many of our rentals are available furnished or unfurnished. Contact the listing agent to confirm options and flexible lease lengths.' },
  { cat: 'General', q: 'Do you charge buyers a fee?', a: 'Our compensation structure is explained in your representation agreement before we begin working together, so there are never any surprises.' },
  { cat: 'General', q: 'How do I schedule a private tour?', a: 'Open any listing and use the "Schedule a Tour" form. Choose in-person or virtual, pick a date and time, and an advisor will confirm shortly.' },
]

export const VALUES = [
  { title: 'Integrity First', text: 'Honest advice, transparent pricing and zero pressure. Your trust is our most valuable asset.' },
  { title: 'Obsessive Detail', text: 'From listing photography to closing paperwork, we sweat the details so you never have to.' },
  { title: 'Local Mastery', text: 'Our advisors live and work in the neighborhoods they sell, with insight no algorithm can match.' },
  { title: 'Discretion Always', text: 'Private sales, confidential negotiations and total respect for your privacy.' },
]
