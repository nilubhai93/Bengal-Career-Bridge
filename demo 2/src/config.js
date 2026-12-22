/**
 * Central configuration for Bengal Career Bridge.
 * Update phone numbers, WhatsApp destination number, email, website,
 * and course options here without touching component code.
 */
export const SITE_CONFIG = {
  brandName: 'Bengal Career Bridge',
  tagline: 'Connecting Talent to Tomorrow',
  seo: {
    title: 'Bengal Career Bridge | EV, Solar & Battery Technology Training in Kolkata',
    description:
      'Bengal Career Bridge offers ITI, Diploma and industry-oriented technical training in Kolkata. Explore EV technology, solar energy, battery systems, mechanical, electrical and electronics courses. Enquire for admission today.',
    organizationDescription:
      'Bengal Career Bridge is a technical skill development and career training initiative focused on Mechanical, Electrical, Electronics, Electric Vehicle Technology, Solar Energy, and Battery Technology.',
    canonicalUrl: 'https://bengalcareerbridge.in/',
    ogImageUrl: 'https://bengalcareerbridge.in/images/hero-institute.webp',
    ogImageAlt:
      'Bengal Career Bridge technical training institute in Kolkata featuring EV charging, rooftop solar panels, and engineering labs',
    logoUrl: 'https://bengalcareerbridge.in/images/bengal-career-bridge-logo.png',
  },
  contact: {
    // International format without '+' or spaces, used for https://wa.me/<number>
    whatsappNumber: '919123646493',
    phoneDisplay: '+91 9123646493 / 9933150353',
    primaryPhoneDisplay: '+91 9123646493',
    primaryPhoneHref: 'tel:+919123646493',
    secondaryPhoneDisplay: '9933150353',
    secondaryPhoneHref: 'tel:+919933150353',
    telephones: ['+91-9123646493', '+91-9933150353'],
    email: 'info@bengalcareerbridge.in',
    emails: ['info@bengalcareerbridge.in', 'bengalcareerbridge@gmail.com'],
    website: 'www.bengalcareerbridge.in',
    websiteUrl: 'https://bengalcareerbridge.in/',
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
 * Builds valid Schema.org JSON-LD using only verified organisation details.
 */
export function buildStructuredData() {
  const baseUrl = SITE_CONFIG.seo.canonicalUrl;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'EducationalOrganization',
        '@id': `${baseUrl}#organization`,
        name: SITE_CONFIG.brandName,
        slogan: SITE_CONFIG.tagline,
        description: SITE_CONFIG.seo.organizationDescription,
        url: baseUrl,
        logo: {
          '@type': 'ImageObject',
          url: SITE_CONFIG.seo.logoUrl,
          width: 512,
          height: 512,
        },
        image: SITE_CONFIG.seo.ogImageUrl,
        email: SITE_CONFIG.contact.emails,
        telephone: SITE_CONFIG.contact.telephones,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Kolkata',
          addressRegion: 'West Bengal',
          addressCountry: 'IN',
        },
        areaServed: [
          { '@type': 'City', name: 'Kolkata' },
          { '@type': 'State', name: 'West Bengal' },
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${baseUrl}#website`,
        url: baseUrl,
        name: SITE_CONFIG.brandName,
        description: SITE_CONFIG.seo.description,
        inLanguage: 'en-IN',
        publisher: { '@id': `${baseUrl}#organization` },
      },
      {
        '@type': 'WebPage',
        '@id': `${baseUrl}#webpage`,
        url: baseUrl,
        name: SITE_CONFIG.seo.title,
        description: SITE_CONFIG.seo.description,
        inLanguage: 'en-IN',
        isPartOf: { '@id': `${baseUrl}#website` },
        about: { '@id': `${baseUrl}#organization` },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: SITE_CONFIG.seo.ogImageUrl,
          width: 1280,
          height: 720,
        },
      },
    ],
  };
}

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
