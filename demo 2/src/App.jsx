import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { SITE_CONFIG } from './config';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Courses from './components/Courses';
import Facilities from './components/Facilities';
import Careers from './components/Careers';
import WhyChooseUs from './components/WhyChooseUs';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import AdmissionModal from './components/AdmissionModal';

export default function App() {
  const [isAdmissionModalOpen, setIsAdmissionModalOpen] = useState(false);

  const openAdmissionModal = () => setIsAdmissionModalOpen(true);
  const closeAdmissionModal = () => setIsAdmissionModalOpen(false);

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'EducationalOrganization',
        '@id': `${SITE_CONFIG.contact.websiteUrl}/#educational-organization`,
        name: SITE_CONFIG.brandName,
        description: SITE_CONFIG.seo.description,
        url: SITE_CONFIG.contact.websiteUrl,
        email: SITE_CONFIG.contact.email,
        telephone: '+91-98765-43210',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Kolkata',
          addressRegion: 'West Bengal',
          addressCountry: 'IN',
        },
      },
      {
        '@type': 'LocalBusiness',
        '@id': `${SITE_CONFIG.contact.websiteUrl}/#local-business`,
        name: SITE_CONFIG.brandName,
        description: SITE_CONFIG.seo.description,
        url: SITE_CONFIG.contact.websiteUrl,
        email: SITE_CONFIG.contact.email,
        telephone: '+91-98765-43210',
        image: SITE_CONFIG.seo.ogImageUrl,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Kolkata',
          addressRegion: 'West Bengal',
          addressCountry: 'IN',
        },
      },
    ],
  };

  return (
    <>
      <Helmet>
        <html lang="en" />
        <title>{SITE_CONFIG.seo.title}</title>
        <meta name="description" content={SITE_CONFIG.seo.description} />
        <link rel="canonical" href={SITE_CONFIG.seo.canonicalUrl} />

        {/* Open Graph Metadata */}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={SITE_CONFIG.brandName} />
        <meta property="og:locale" content="en_IN" />
        <meta property="og:title" content={SITE_CONFIG.seo.title} />
        <meta property="og:description" content={SITE_CONFIG.seo.description} />
        <meta property="og:url" content={SITE_CONFIG.seo.canonicalUrl} />
        <meta property="og:image" content={SITE_CONFIG.seo.ogImageUrl} />

        {/* Twitter Card Metadata */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={SITE_CONFIG.seo.title} />
        <meta name="twitter:description" content={SITE_CONFIG.seo.description} />
        <meta name="twitter:image" content={SITE_CONFIG.seo.ogImageUrl} />

        {/* Structured Data */}
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      </Helmet>

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#0B2A63] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Skip to main content
      </a>

      <div className="flex min-h-screen flex-col bg-white text-[#172B4D]">
        <Header onOpenAdmissionModal={openAdmissionModal} />

        <main id="main-content" className="flex-1">
          <Hero />
          <About />
          <Courses />
          <Facilities />
          <Careers />
          <WhyChooseUs onOpenAdmissionModal={openAdmissionModal} />
          <Contact />
        </main>

        <Footer />
        <WhatsAppButton />
        <AdmissionModal isOpen={isAdmissionModalOpen} onClose={closeAdmissionModal} />
      </div>
    </>
  );
}
