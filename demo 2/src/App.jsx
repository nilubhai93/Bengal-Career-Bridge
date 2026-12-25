import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Courses from './components/Courses';
import Facilities from './components/Facilities';
import Careers from './components/Careers';
import WhyChooseUs from './components/WhyChooseUs';
import Contact from './components/Contact';
import SeoOverview from './components/SeoOverview';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import AdmissionModal from './components/AdmissionModal';

export default function App() {
  const [isAdmissionModalOpen, setIsAdmissionModalOpen] = useState(false);

  const openAdmissionModal = () => setIsAdmissionModalOpen(true);
  const closeAdmissionModal = () => setIsAdmissionModalOpen(false);

  return (
    <>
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
          <SeoOverview />
        </main>

        <Footer />
        <WhatsAppButton />
        <AdmissionModal isOpen={isAdmissionModalOpen} onClose={closeAdmissionModal} />
      </div>
    </>
  );
}
