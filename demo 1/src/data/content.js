export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Courses', href: '#courses' },
  { label: 'Specializations', href: '#specializations' },
  { label: 'Careers', href: '#careers' },
  { label: 'Contact', href: '#contact' },
];

export const HERO_CONTENT = {
  badge: 'Admission Open',
  heading: 'Bengal Career Bridge',
  tagline: 'Connecting Talent to Tomorrow',
  eligibility: 'For HS / ITI / Diploma',
  streamsSummary: 'Mechanical | Electrical | Electronics',
  domainsLabel: 'In Emerging & High-Demand Domains:',
  domains: [
    { name: 'Electric Vehicle (EV)', iconKey: 'ev' },
    { name: 'Solar Energy', iconKey: 'solar' },
    { name: 'Battery Technology', iconKey: 'battery' },
  ],
  primaryCta: {
    label: 'Apply Now',
    href: '#admission',
  },
  secondaryCta: {
    label: 'Call Us',
  },
  highlights: [
    'Industry-Relevant Curriculum',
    'Hands-on Practical Training',
    'Skill Development & Certification',
    'Placement Assistance',
    'Careers in Green & Clean Energy',
  ],
};

export const ABOUT_CONTENT = {
  heading: 'About Bengal Career Bridge',
  description:
    'Bengal Career Bridge is a skill development and career training initiative committed to bridging the gap between education and industry. We provide industry-relevant, hands-on training in Mechanical, Electrical, and Electronics, with a special focus on future-ready domains such as Electric Vehicles, Solar Energy, and Battery Technologies.',
  vision: {
    title: 'Our Vision',
    text: 'To create a skilled, industry-ready workforce for a sustainable and technology-driven future.',
  },
  mission: {
    title: 'Our Mission',
    items: [
      'Deliver practical, industry-aligned training.',
      'Enhance employability through skill development and certification.',
      'Build a strong bridge between education and industry.',
      'Promote green and clean energy technologies.',
    ],
  },
};

export const COURSES_CONTENT = {
  heading: 'Our Courses',
  programs: [
    {
      id: 'hs',
      title: 'Higher Secondary (Vocational Stream)',
      description: 'Technical and skill-based learning.',
      iconKey: 'book',
    },
    {
      id: 'iti',
      title: 'Industrial Training Institute (ITI)',
      description: 'Trade-based industry skills.',
      iconKey: 'wrench',
    },
    {
      id: 'diploma',
      title: 'Diploma Programs',
      description: 'Application-oriented technical education.',
      iconKey: 'award',
    },
  ],
  streamsHeading: 'Streams Offered',
  streams: [
    {
      id: 'mechanical',
      name: 'Mechanical Engineering',
      iconKey: 'cog',
    },
    {
      id: 'electrical',
      name: 'Electrical Engineering',
      iconKey: 'zap',
    },
    {
      id: 'electronics',
      name: 'Electronics Engineering',
      iconKey: 'cpu',
    },
  ],
};

export const SPECIALIZATIONS_CONTENT = {
  heading: 'Specializations',
  items: [
    {
      id: 'ev',
      title: 'Electric Vehicle (EV)',
      imageKey: 'ev',
      iconKey: 'ev',
      topics: [
        'EV Service & Maintenance',
        'Battery Management System (BMS)',
        'EV Components & Diagnostics',
      ],
    },
    {
      id: 'solar',
      title: 'Solar Energy',
      imageKey: 'solar',
      iconKey: 'solar',
      topics: [
        'Solar PV System Installation',
        'Operation & Maintenance',
        'Solar System Design & Safety',
      ],
    },
    {
      id: 'battery',
      title: 'Battery Technology',
      imageKey: 'battery',
      iconKey: 'battery',
      topics: [
        'Battery Manufacturing Basics',
        'Battery Testing & Diagnostics',
        'Battery Pack Assembly & Maintenance',
      ],
    },
  ],
};

export const FACILITIES_CONTENT = {
  heading: 'Key Facilities & Infrastructure',
  facilities: [
    { label: 'Modern Laboratories', iconKey: 'flask' },
    { label: 'Practice-Oriented Training', iconKey: 'wrench' },
    { label: 'Expert & Industry Mentors', iconKey: 'users' },
    { label: 'Certification Programs', iconKey: 'badgeCheck' },
    { label: 'Workshop & Testing Facilities', iconKey: 'gauge' },
    { label: 'Focus on Green & Clean Energy', iconKey: 'leaf' },
  ],
  approachHeading: 'Training Approach',
  steps: [
    {
      stepNumber: '01',
      title: 'Theory Sessions',
      iconKey: 'bookOpen',
    },
    {
      stepNumber: '02',
      title: 'Hands-on Lab Practice',
      iconKey: 'wrench',
    },
    {
      stepNumber: '03',
      title: 'Industry Interaction',
      iconKey: 'briefcase',
    },
    {
      stepNumber: '04',
      title: 'Skill Certification',
      iconKey: 'award',
    },
  ],
};

export const CAREER_CONTENT = {
  heading: 'Career Opportunities',
  description:
    'Our training programs prepare learners for a wide range of job roles in high-demand and emerging sectors.',
  roles: [
    'EV Service & Maintenance Technician',
    'Solar System Installation & Maintenance Technician',
    'Battery Manufacturing, Testing & Maintenance Technician',
    'Electrical & Electronics Technician',
    'Mechanical Maintenance & Production Technician',
    'Higher Studies & Advanced Certifications',
  ],
  whyChooseHeading: 'Why Choose Bengal Career Bridge?',
  whyChooseItems: [
    'Industry-relevant & future-focused curriculum',
    'Hands-on training with modern facilities',
    'Experienced and industry-connected faculty',
    'Skill development with certification support',
    'Placement assistance with industry partners',
    'Pathway to careers in green and clean energy',
  ],
  placementHeading: 'Placement Assistance',
  placementDescription:
    'We provide guidance, industry exposure, and placement support through our industry network and recruitment partners.',
};

export const ADMISSION_CONTENT = {
  heading: 'Admission Enquiry',
  subtitle: 'Submit your enquiry details to connect directly on WhatsApp.',
  fields: {
    fullName: {
      label: 'Full Name',
      placeholder: 'Enter your full name',
      required: true,
    },
    mobile: {
      label: 'Mobile',
      placeholder: 'Enter 10-digit mobile number',
      required: true,
    },
    course: {
      label: 'Course',
      placeholder: 'Select Course',
      required: true,
      options: [
        { value: 'HS', label: 'HS — Higher Secondary (Vocational Stream)' },
        { value: 'ITI', label: 'ITI — Industrial Training Institute' },
        { value: 'Diploma', label: 'Diploma — Diploma Programs' },
      ],
    },
    stream: {
      label: 'Stream',
      placeholder: 'Select Stream',
      required: true,
      options: [
        { value: 'Mechanical', label: 'Mechanical' },
        { value: 'Electrical', label: 'Electrical' },
        { value: 'Electronics', label: 'Electronics' },
      ],
    },
    interest: {
      label: 'Interest',
      placeholder: 'Select domain (Optional)',
      required: false,
      options: [
        { value: 'EV', label: 'EV — Electric Vehicle' },
        { value: 'Solar', label: 'Solar — Solar Energy' },
        { value: 'Battery', label: 'Battery — Battery Technology' },
      ],
    },
    message: {
      label: 'Message',
      placeholder: 'Any specific question or preferred timing (Optional)',
      required: false,
    },
  },
  submitLabel: 'Apply on WhatsApp',
  submitNote: 'WhatsApp will open. Tap Send to submit.',
  validation: {
    fullNameRequired: 'Please enter your full name.',
    mobileRequired: 'Please enter your 10-digit mobile number.',
    mobileInvalid: 'Mobile number must be 10 digits starting with 6, 7, 8, or 9.',
    courseRequired: 'Please select a course.',
    streamRequired: 'Please select a stream.',
  },
};

export const CONTACT_CONTENT = {
  heading: 'Contact Information',
  subtitle: 'Reach out to us for admissions, course guidance, or campus visits.',
  labels: {
    phone: 'Phone',
    email: 'Email',
    website: 'Website',
    address: 'Address',
  },
  actions: {
    call: 'Call Now',
    whatsapp: 'WhatsApp Us',
    email: 'Email Us',
  },
};

export const FOOTER_CONTENT = {
  quickLinksTitle: 'Quick Links',
  contactTitle: 'Contact',
  quickLinks: [
    { label: 'About', href: '#about' },
    { label: 'Courses', href: '#courses' },
    { label: 'Specializations', href: '#specializations' },
    { label: 'Facilities', href: '#facilities' },
    { label: 'Careers', href: '#careers' },
    { label: 'Admission Form', href: '#admission' },
    { label: 'Contact', href: '#contact' },
  ],
};
