import React from 'react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../config';
import WhatsAppIcon from './WhatsAppIcon';

export default function WhatsAppButton() {
  const whatsappUrl = buildWhatsAppUrl(SITE_CONFIG.defaultWhatsAppGreeting);

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Bengal Career Bridge on WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-[#16803C] px-4 py-3.5 text-sm font-bold text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#126A31] hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16803C] focus-visible:ring-offset-2 sm:px-5"
    >
      <WhatsAppIcon className="h-6 w-6 shrink-0" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
