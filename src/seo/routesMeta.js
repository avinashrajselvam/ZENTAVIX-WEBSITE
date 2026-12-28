export const SITE_URL = 'https://www.zentavixpvtltd.com';
export const DEFAULT_IMAGE = `${SITE_URL}/logo.png`;

export const PUBLIC_ROUTES_META = {
  '/': {
    canonicalPath: '/',
    title: 'Zentavix Private Limited | Software Development & IT Solutions',
    description:
      'Zentavix Private Limited is a software development and IT solutions company in Arakkonam, Tamil Nadu, delivering custom software, web, mobile, AI, and automation.',
    ogTitle: 'Zentavix Private Limited | Software Development & IT Solutions',
    ogDescription:
      'Software development, web & mobile apps, AI solutions, and IT services in Arakkonam, Tamil Nadu.',
  },
  '/about': {
    canonicalPath: '/about',
    title: 'About Zentavix Private Limited | Registered Software Company in Arakkonam',
    description:
      'About Zentavix Private Limited (CIN: U62011TN2026PTC197506), incorporated September 7, 2026 in Arakkonam, Tamil Nadu — software development and IT solutions.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About', path: '/about' },
    ],
  },
  '/services': {
    canonicalPath: '/services',
    title: 'Services | Software Development & IT Solutions in Arakkonam | Zentavix',
    description:
      'Explore custom software development in Tamil Nadu, web & mobile apps, AI solutions, automation, UI/UX, and IT solutions in Arakkonam from Zentavix Private Limited.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
    ],
  },
  '/industries': {
    canonicalPath: '/industries',
    title: 'Industries | Software & Digital Solutions in Tamil Nadu | Zentavix',
    description:
      'Zentavix Private Limited delivers custom software and IT solutions for retail, education, healthcare, manufacturing, finance, logistics, and startups in Tamil Nadu.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Industries', path: '/industries' },
    ],
  },
  '/contact': {
    canonicalPath: '/contact',
    title: 'Contact Zentavix Private Limited | Arakkonam, Tamil Nadu',
    description:
      'Contact Zentavix Private Limited at Stuartpet, Arakkonam, Tamil Nadu for custom software development, web & mobile apps, AI solutions, and IT consulting.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
    ],
  },
  '/privacy': {
    canonicalPath: '/privacy',
    title: 'Privacy Policy | Zentavix Private Limited',
    description:
      'Read the Privacy Policy of Zentavix Private Limited explaining how website enquiries and contact information are collected, used, and protected.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Privacy Policy', path: '/privacy' },
    ],
  },
  '/terms': {
    canonicalPath: '/terms',
    title: 'Terms & Conditions | Zentavix Private Limited',
    description:
      'Read the Terms and Conditions governing use of the Zentavix Private Limited website and service enquiries.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Terms & Conditions', path: '/terms' },
    ],
  },
  '/cookies': {
    canonicalPath: '/cookies',
    title: 'Cookie Policy | Zentavix Private Limited',
    description:
      'Learn how Zentavix Private Limited uses essential browser storage and third-party embeds on our website.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Cookie Policy', path: '/cookies' },
    ],
  },
};
