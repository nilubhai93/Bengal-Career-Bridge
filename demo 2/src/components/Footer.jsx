import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../config';
import Logo from './Logo';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0B2A63] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <a
              href="#home"
              aria-label={`${SITE_CONFIG.brandName} - Back to top`}
              className="inline-block rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Logo variant="light" />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              {SITE_CONFIG.tagline} — Industry-oriented technical training in EV Technology, Solar
              Energy, Battery Technology, Mechanical, Electrical, and Electronics.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#F5C518]">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SITE_CONFIG.navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-slate-200 transition-colors hover:text-[#F5C518]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#F5C518]">
              Contact Us
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-200">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C518]" aria-hidden="true" />
                <span>
                  <a href={SITE_CONFIG.contact.primaryPhoneHref} className="hover:text-white">
                    +91 9123646493
                  </a>{' '}
                  /{' '}
                  <a href={SITE_CONFIG.contact.secondaryPhoneHref} className="hover:text-white">
                    9933150353
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C518]" aria-hidden="true" />
                <span className="flex flex-col gap-1">
                  {SITE_CONFIG.contact.emails.map((email) => (
                    <a
                      key={email}
                      href={`mailto:${email}`}
                      className="break-all hover:text-white"
                    >
                      {email}
                    </a>
                  ))}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C518]" aria-hidden="true" />
                <span>{SITE_CONFIG.contact.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-xs text-slate-300 sm:flex-row">
          <p>
            &copy; {currentYear} {SITE_CONFIG.brandName}. All rights reserved.
          </p>
          <p>{SITE_CONFIG.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
