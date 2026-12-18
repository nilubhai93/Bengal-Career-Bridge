import { m } from 'motion/react';
import { Globe, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  CONTACT_CONFIG,
  getEmailHref,
  getPhoneHref,
  getWhatsAppHref,
} from '../config/config.js';
import { CONTACT_CONTENT } from '../data/content.js';
import { useScrollAnimation } from '../hooks/useScrollAnimation.js';

export function Contact() {
  const { buttonMotion } = useScrollAnimation();

  return (
    <aside
      id="contact"
      className="bg-surface rounded-2xl border border-navy/10 p-6 sm:p-8 shadow-xs"
    >
      <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy">
        {CONTACT_CONTENT.heading}
      </h2>
      <p className="mt-2 text-base text-body">{CONTACT_CONTENT.subtitle}</p>

      <dl className="mt-6 space-y-4">
        <div className="flex items-start gap-3.5">
          <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-navy/6 text-navy shrink-0">
            <Phone className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <dt className="text-xs font-bold uppercase tracking-wider text-body">
              {CONTACT_CONTENT.labels.phone}
            </dt>
            <dd className="mt-0.5 text-base font-semibold text-navy">
              <a
                href={getPhoneHref()}
                className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-navy rounded"
              >
                {CONTACT_CONFIG.phone}
              </a>
            </dd>
          </div>
        </div>

        <div className="flex items-start gap-3.5">
          <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-navy/6 text-navy shrink-0">
            <Mail className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <dt className="text-xs font-bold uppercase tracking-wider text-body">
              {CONTACT_CONTENT.labels.email}
            </dt>
            <dd className="mt-0.5 text-base font-semibold text-navy break-all">
              <a
                href={getEmailHref()}
                className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-navy rounded"
              >
                {CONTACT_CONFIG.email}
              </a>
            </dd>
          </div>
        </div>

        <div className="flex items-start gap-3.5">
          <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-navy/6 text-navy shrink-0">
            <Globe className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <dt className="text-xs font-bold uppercase tracking-wider text-body">
              {CONTACT_CONTENT.labels.website}
            </dt>
            <dd className="mt-0.5 text-base font-semibold text-navy break-all">
              <a
                href={CONTACT_CONFIG.website}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-navy rounded"
              >
                {CONTACT_CONFIG.website}
              </a>
            </dd>
          </div>
        </div>

        <div className="flex items-start gap-3.5">
          <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-navy/6 text-navy shrink-0">
            <MapPin className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <dt className="text-xs font-bold uppercase tracking-wider text-body">
              {CONTACT_CONTENT.labels.address}
            </dt>
            <dd className="mt-0.5 text-base font-semibold text-navy">
              {CONTACT_CONFIG.address}
            </dd>
          </div>
        </div>
      </dl>

      <div className="mt-7 pt-6 border-t border-navy/10 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3">
        <m.a
          href={getPhoneHref()}
          {...buttonMotion}
          className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-lg bg-green text-surface font-semibold text-base hover:opacity-95 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2"
        >
          <Phone className="w-4 h-4" aria-hidden="true" />
          <span>{CONTACT_CONTENT.actions.call}</span>
        </m.a>

        <m.a
          href={getWhatsAppHref()}
          target="_blank"
          rel="noopener noreferrer"
          {...buttonMotion}
          className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-lg border-2 border-green bg-surface text-green font-semibold text-base hover:bg-green/5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          <span>{CONTACT_CONTENT.actions.whatsapp}</span>
        </m.a>

        <m.a
          href={getEmailHref()}
          {...buttonMotion}
          className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-lg border-2 border-navy bg-surface text-navy font-semibold text-base hover:bg-navy/5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2"
        >
          <Mail className="w-4 h-4" aria-hidden="true" />
          <span>{CONTACT_CONTENT.actions.email}</span>
        </m.a>
      </div>
    </aside>
  );
}
