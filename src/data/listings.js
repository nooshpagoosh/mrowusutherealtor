// SAMPLE listings with placeholder photos (taken from the design inspiration).
// Replace with real listings when ready. To use your own photo, put it in
// /public/images and set image: '/images/your-photo.jpg'.
// price is a plain number (monthly rent for rentals).

const img = (name) => `/images/inspo/${name}.jpg`

export const AREAS = ['Alexandria', 'Arlington', 'Ashburn', 'Fairfax', 'Falls Church', 'McLean']
export const HOME_TYPES = ['Single Family', 'Townhouse', 'Condo', 'Apartment']
export const STATUSES = ['For Sale', 'Coming Soon', 'For Rent', 'Sold']

const L = (id, status, area, street, type, price, beds, baths, sqft, year, photo) => ({
  id: String(id), status, area, street, type, price, beds, baths, sqft, year,
  image: img(photo),
  gallery: [img(photo), img('interior-living'), img('interior-dining')],
})

export const LISTINGS = [
  L(1, 'For Sale', 'McLean', '123 Riverside Drive', 'Single Family', 2950000, 5, 6, 6200, 2018, 'list-1'),
  L(2, 'For Sale', 'Arlington', '45 Sample Street', 'Single Family', 1295000, 3, 3.5, 2450, 2012, 'list-2'),
  L(3, 'For Sale', 'Alexandria', '7 Sample Lane', 'Townhouse', 849000, 2, 2, 1350, 1925, 'list-3'),
  L(4, 'For Sale', 'McLean', '60 Sample Road', 'Single Family', 3950000, 6, 7, 7800, 2020, 'list-4'),
  L(5, 'For Sale', 'Ashburn', '18 Sample Court', 'Single Family', 1250000, 5, 4.5, 4400, 2016, 'list-5'),
  L(6, 'For Sale', 'Alexandria', '210 Sample Avenue', 'Townhouse', 899000, 3, 3, 1900, 1998, 'list-6'),
  L(7, 'For Sale', 'Fairfax', '31 Sample Drive', 'Condo', 525000, 2, 2, 1150, 2009, 'house-modern'),
  L(8, 'Coming Soon', 'Falls Church', '9 Sample Way', 'Single Family', 1595000, 5, 4, 3900, 2010, 'list-7'),
  L(9, 'Coming Soon', 'Fairfax', '5 Sample Circle', 'Single Family', 1120000, 4, 3.5, 3300, 2004, 'list-8'),
  L(10, 'For Rent', 'Arlington', '300 Sample Blvd #12', 'Apartment', 3200, 2, 2, 1050, 2015, 'hood-arlington'),
  L(11, 'For Rent', 'Falls Church', '22 Sample Place #3', 'Condo', 2800, 2, 2, 1100, 2009, 'hood-fallschurch'),
  L(12, 'For Rent', 'Fairfax', '14 Sample Green', 'Townhouse', 3900, 3, 2.5, 1800, 2001, 'hood-fairfax'),
  L(13, 'Sold', 'McLean', '81 Sample Terrace', 'Single Family', 2250000, 5, 5, 5100, 2008, 'list-9'),
  L(14, 'Sold', 'Alexandria', '4 Sample Row', 'Townhouse', 765000, 2, 2.5, 1500, 1950, 'hood-alexandria'),
]

export const formatPrice = (l) =>
  '$' + l.price.toLocaleString() + (l.status === 'For Rent' ? '/mo' : '')
