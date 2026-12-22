/**
 * Central configuration for Bengal Career Bridge.
 * Update phone numbers, WhatsApp destination number, email, website,
 * and course options here without touching component code.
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
    whatsappNumber: '919123646493',
    phoneDisplay: '+91 98765 43210 / 98300 12345',
    primaryPhoneHref: 'tel:+919876543210',
    secondaryPhoneDisplay: '+91 98300 12345',
    secondaryPhoneHref: 'tel:+919830012345',
    email: 'info@bengalcareerbridge.in',
    emails: ['info@bengalcareerbridge.in', 'bengalcareerbridge@gmail.com'],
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
    { value: 'ITI', label: 'ITI (Industrial Training Institute)' },
    { value: 'Diploma', label: 'Diploma Programs' },
    { value: 'EV', label: 'Electric Vehicle (EV) Technology' },
    { value: 'Solar Energy', label: 'Solar Energy' },
    { value: 'Battery Technology', label: 'Battery Technology' },
  ],
  defaultWhatsAppGreeting:
    'Hello Bengal Career Bridge, I would like to enquire about admission and technical training programs.',
  web3forms: {
    endpoint: 'https://api.web3forms.com/submit',
    accessKey: 'd9c6ecf7-f015-4c86-aabc-07efa137fe60',
    recipientEmail: 'bengalcareerbridge@gmail.com',
  },
};

/**
 * Generates a properly encoded https://wa.me/ URL for any message text.
 */
export function buildWhatsAppUrl(message) {
  const cleanNumber = SITE_CONFIG.contact.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Validates common enquiry fields shared by the contact and admission forms.
 */
export function validateEnquiryForm({ fullName, phone, course }, { requireCourse = false } = {}) {
  const errors = {};

  if (!fullName.trim() || fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const phoneDigits = phone.replace(/\D/g, '');
  if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    errors.phone = 'Please enter a valid 10-digit WhatsApp or mobile number.';
  }

  if (requireCourse && !course) {
    errors.course = 'Please select a course.';
  }

  return errors;
}

/**
 * Formats an enquiry form submission into a clear WhatsApp message.
 */
export function formatAdmissionWhatsAppMessage({ fullName, phone, course, message }) {
  const lines = [
    `Hello ${SITE_CONFIG.brandName},`,
    '',
    course
      ? 'I would like to submit an admission enquiry:'
      : 'I would like to submit an enquiry:',
    `• Full Name: ${fullName.trim()}`,
    `• WhatsApp / Mobile: ${phone.trim()}`,
  ];

  if (course && course.trim()) {
    lines.push(`• Course Interested In: ${course.trim()}`);
  }

  if (message && message.trim()) {
    lines.push(`• Message: ${message.trim()}`);
  }

  return lines.join('\n');
}
