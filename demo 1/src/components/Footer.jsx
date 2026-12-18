import { Globe, Mail, MapPin, Phone } from 'lucide-react';
import {
  CONTACT_CONFIG,
  getEmailHref,
  getPhoneHref,
} from '../config/config.js';
import { FOOTER_CONTENT } from '../data/content.js';
import { SmartImage } from './SmartImage.jsx';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy text-surface py-12 md:py-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          <div>
            <div className="flex items-center gap-3">
              <SmartImage
                assetKey="logo"
                eager={false}
                className="w-10 h-10 object-contain rounded-lg bg-surface p-1"
                placeholderClassName="w-10 h-10 rounded-lg bg-surface text-navy shrink-0"
                iconClassName="w-6 h-6 text-navy"
              />
              <div>
                <p className="font-heading text-xl font-bold text-surface">
                  {CONTACT_CONFIG.instituteName}
                </p>
                <p className="text-sm text-surface/80">{CONTACT_CONFIG.tagline}</p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="font-heading text-base font-bold uppercase tracking-wider text-surface">
              {FOOTER_CONTENT.quickLinksTitle}
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
              {FOOTER_CONTENT.quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex items-center min-h-[36px] text-sm text-surface/85 hover:text-surface hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-surface rounded"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-base font-bold uppercase tracking-wider text-surface">
              {FOOTER_CONTENT.contactTitle}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-surface/85">
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 shrink-0 text-surface/75" aria-hidden="true" />
                <a href={getPhoneHref()} className="hover:text-surface hover:underline">
                  {CONTACT_CONFIG.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 shrink-0 text-surface/75" aria-hidden="true" />
                <a
                  href={getEmailHref()}
                  className="hover:text-surface hover:underline break-all"
                >
                  {CONTACT_CONFIG.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe className="w-4 h-4 shrink-0 text-surface/75" aria-hidden="true" />
                <a
                  href={CONTACT_CONFIG.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-surface hover:underline break-all"
                >
                  {CONTACT_CONFIG.website}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-surface/75" aria-hidden="true" />
                <span>{CONTACT_CONFIG.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-surface/15 text-center sm:flex sm:items-center sm:justify-between text-sm text-surface/80">
          <p>
            &copy; <span suppressHydrationWarning>{currentYear}</span>{' '}
            {CONTACT_CONFIG.instituteName}. All rights reserved.
          </p>
          <p className="mt-1 sm:mt-0">{CONTACT_CONFIG.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
