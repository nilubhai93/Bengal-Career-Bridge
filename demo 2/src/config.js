/**
 * Central configuration for Bengal Career Bridge.
 * Update phone numbers, WhatsApp destination number, email, website,
 * and course enquiry options here without touching component code.
 */
export const SITE_CONFIG = {
  brandName: 'Bengal Career Bridge',
  tagline: 'Connecting Talent to Tomorrow',
  seo: {
    title: 'Bengal Career Bridge | Skill Development & Technical Training',
    description:
      'Bengal Career Bridge provides industry-oriented technical training in EV Technology, Solar Energy, Battery Technology, Mechanical, Electrical and Electronics.',
    canonicalUrl: 'https://www.bengalcareerbridge.in/',
    ogImageUrl: 'https://www.bengalcareerbridge.in/images/hero-institute.webp',
  },
  contact: {
    // International format without '+' or spaces, used for https://wa.me/<number>
    whatsappNumber: '919876543210',
    phoneDisplay: '+91 98765 43210 / 98300 12345',
    primaryPhoneHref: 'tel:+919876543210',
    secondaryPhoneDisplay: '+91 98300 12345',
    secondaryPhoneHref: 'tel:+919830012345',
    email: 'info@bengalcareerbridge.in',
    website: 'www.bengalcareerbridge.in',
    websiteUrl: 'https://www.bengalcareerbridge.in',
    location: 'Kolkata, West Bengal',
  },
  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Courses', href: '#courses' },
    { label: 'Career Opportunities', href: '#careers' },
    { label: 'Contact', href: '#contact' },
  ],
  enquiryCourses: [
    { value: 'HS', label: 'HS (Higher Secondary - Vocational)' },
    { value: 'ITI', label: 'ITI (Industrial Training Institute)' },
    { value: 'Diploma', label: 'Diploma Programs' },
    { value: 'EV', label: 'Electric Vehicle (EV) Technology' },
    { value: 'Solar Energy', label: 'Solar Energy' },
    { value: 'Battery Technology', label: 'Battery Technology' },
  ],
  defaultWhatsAppGreeting:
    'Hello Bengal Career Bridge, I would like to enquire about admission and technical training programs.',
};

/**
 * Generates a properly encoded https://wa.me/ URL for any message text.
 */
export function buildWhatsAppUrl(message) {
  const cleanNumber = SITE_CONFIG.contact.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Formats the admission enquiry form submission into a clear WhatsApp message.
 */
export function formatAdmissionWhatsAppMessage({ fullName, phone, course, message }) {
  const lines = [
    `Hello ${SITE_CONFIG.brandName},`,
    '',
    'I would like to submit an admission enquiry:',
    `• Full Name: ${fullName.trim()}`,
    `• WhatsApp / Mobile: ${phone.trim()}`,
    `• Course Interested In: ${course}`,
  ];

  if (message && message.trim()) {
    lines.push(`• Message: ${message.trim()}`);
  }

  return lines.join('\n');
}
