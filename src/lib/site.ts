/** Business facts. Every page, the structured data and the chat helper read from here. */
export const site = {
  name: 'Vanchu Hut',
  phone: '+919971135534',
  phoneDisplay: '+91 99711 35534',
  whatsapp: '919971135534',
  email: 'vanchuhut@gmail.com',
  /** Who made the website: shown at the very bottom of every page. */
  creator: { name: 'Harsh Maurya', url: 'https://github.com/Prime351585' },
  street: 'H-70, Sector 12, Santosh Medical Intersection, Pratap Vihar',
  city: 'Ghaziabad',
  region: 'Uttar Pradesh',
  postalCode: '201009',
  geo: { lat: 28.6478815, lng: 77.4104177 },
  /** 24h, used for the "open now" badge, booking slots and structured data. */
  opens: 12,
  closes: 22,
  hoursDisplay: '12 PM – 10 PM, every day',
  closedNote: 'Closed on the 2nd and 4th Tuesday of the month',
  instagram: 'https://www.instagram.com/vanchuhut/',
  facebook: 'https://www.facebook.com/vanchuhutpratapvihar',
  directions:
    'https://www.google.com/maps/dir/?api=1&destination=Vanchu+Hut%2C+Santosh+Medical+Intersection%2C+Block+H%2C+Pratap+Vihar%2C+Ghaziabad+201009',
  mapEmbed:
    'https://www.google.com/maps?q=Vanchu+Hut,+Block+H,+Pratap+Vihar,+Ghaziabad+201009&z=16&output=embed',
  review: 'https://g.page/r/CU-V7RII_Vk9EBM/review',
  analyticsId: 'G-T1L95Q3ZJX',
} as const;

export const nav = [
  { href: '/menu/', label: 'Menu' },
  { href: '/about/', label: 'Our hut' },
  { href: '/blogs/', label: 'Blog' },
  { href: '/reservation/', label: 'Book a table' },
  { href: '/contact/', label: 'Find us' },
];

export const waLink = (text: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
