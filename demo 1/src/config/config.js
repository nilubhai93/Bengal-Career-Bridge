export const CONTACT_CONFIG = {
  instituteName: 'Bengal Career Bridge',
  tagline: 'Connecting Talent to Tomorrow',
  whatsappNumber: '91XXXXXXXXXX',
  phone: '+91 XXXXX XXXXX',
  email: 'info@bengalcareerbridge.in',
  website: 'https://www.bengalcareerbridge.in',
  address: 'Kolkata, West Bengal - XXXXXX',
};

export const SITE_SEO = {
  title: 'Bengal Career Bridge | EV, Solar & Battery Courses, Kolkata',
  description:
    'Admission open for HS, ITI & Diploma in Kolkata. Hands-on Mechanical, Electrical & Electronics training with EV, Solar and Battery Technology focus.',
  canonicalUrl: CONTACT_CONFIG.website,
  locale: 'en_IN',
  themeColor: '#0B2A63',
};

export const IMAGE_ASSETS = {
  logo: {
    key: 'logo',
    src: '/images/logo.webp',
    alt: 'Bengal Career Bridge official emblem',
    width: 44,
    height: 44,
  },
  ev: {
    key: 'ev',
    src: '/images/ev.webp',
    alt: 'Electric Vehicle (EV) servicing, Battery Management System and diagnostics training lab',
    width: 640,
    height: 360,
  },
  solar: {
    key: 'solar',
    src: '/images/solar.webp',
    alt: 'Solar PV system installation, operation and safety training setup',
    width: 640,
    height: 360,
  },
  battery: {
    key: 'battery',
    src: '/images/battery.webp',
    alt: 'Battery technology manufacturing, testing and pack assembly workshop',
    width: 640,
    height: 360,
  },
};

export function getPhoneHref(phone = CONTACT_CONFIG.phone) {
  return `tel:${phone.replace(/\s+/g, '')}`;
}

export function getEmailHref(email = CONTACT_CONFIG.email) {
  return `mailto:${email}`;
}

export function getWhatsAppHref(message = '', number = CONTACT_CONFIG.whatsappNumber) {
  const cleanNumber = String(number).replace(/[\s+\-()]/g, '');
  const baseUrl = `https://wa.me/${cleanNumber}`;
  if (!message) {
    return baseUrl;
  }
  return `${baseUrl}?text=${encodeURIComponent(message)}`;
}
