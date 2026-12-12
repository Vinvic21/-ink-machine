// Single source of truth for business details. Update here only.
// Source: the business's Google Maps listing and supplied photos.
export const business = {
  name: 'Ink Machine Tattoo & Piercing',
  category: 'Tattoo shop',
  street: '2326 N 48th St',
  city: 'Lincoln',
  region: 'NE',
  postalCode: '68504',
  phoneDisplay: '+1 402-466-5003',
  phoneHref: 'tel:+14024665003',
  hours: [
    { day: 'Monday', time: 'Closed' },
    { day: 'Tuesday', time: '12 – 7:30 pm' },
    { day: 'Wednesday', time: '12 – 7:30 pm' },
    { day: 'Thursday', time: '12 – 7:30 pm' },
    { day: 'Friday', time: '12 – 7:30 pm' },
    { day: 'Saturday', time: '12 – 6:30 pm' },
    { day: 'Sunday', time: 'Closed' }
  ]
}

export const fullAddress = `${business.street}, ${business.city}, ${business.region} ${business.postalCode}`
export const directionsHref =
  'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(`${business.name}, ${fullAddress}`)

// Only photos supplied by the business.
export const gallery = [
  { src: '/images/crosses-psalm.webp', alt: 'Black brush-stroke crosses with the verse Psalm 23:4 on a forearm', w: 1189, h: 591 },
  { src: '/images/panther.webp', alt: 'Traditional-style black panther with red claw marks on an arm', w: 663, h: 764 },
  { src: '/images/rose-hand.webp', alt: 'Red rose tattoo on the back of a hand', w: 663, h: 764 },
  { src: '/images/matching-toast.webp', alt: 'Matching cartoon jam toast tattoos on two hands', w: 668, h: 629 },
  { src: '/images/stencil-in-progress.webp', alt: 'Gloved artist tattooing outline work on an arm, stencil lines visible', w: 670, h: 525 }
]
