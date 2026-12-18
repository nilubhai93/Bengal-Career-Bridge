import { m } from 'motion/react';
import {
  ArrowRight,
  BatteryCharging,
  CarFront,
  CheckCircle2,
  Phone,
  Sun,
} from 'lucide-react';
import { CONTACT_CONFIG, getPhoneHref } from '../config/config.js';
import { HERO_CONTENT } from '../data/content.js';
import { useScrollAnimation } from '../hooks/useScrollAnimation.js';

const DOMAIN_ICONS = {
  ev: CarFront,
  solar: Sun,
  battery: BatteryCharging,
};

export function Hero() {
  const { heroContainer, heroItem, buttonMotion } = useScrollAnimation();

  return (
    <section
      id="hero"
      className="bg-light border-b border-navy/10 py-12 sm:py-16 lg:py-22"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <m.div
          variants={heroContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
        >
          <div className="lg:col-span-7">
            <m.div variants={heroItem} className="motion-reveal">
              <span className="inline-flex items-center rounded-full bg-amber px-4 py-1.5 text-sm font-bold tracking-wide text-navy">
                {HERO_CONTENT.badge}
              </span>
            </m.div>

            <m.h1
              variants={heroItem}
              className="motion-reveal mt-5 font-heading text-4xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight text-navy"
            >
              {HERO_CONTENT.heading}
            </m.h1>

            <m.p
              variants={heroItem}
              className="motion-reveal mt-2.5 font-heading text-xl sm:text-2xl font-semibold text-navy/85"
            >
              {HERO_CONTENT.tagline}
            </m.p>

            <m.div
              variants={heroItem}
              className="motion-reveal mt-6 flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center rounded-lg bg-surface border border-navy/15 px-3.5 py-2 text-sm sm:text-base font-semibold text-navy">
                {HERO_CONTENT.eligibility}
              </span>
              <span className="inline-flex items-center rounded-lg bg-surface border border-navy/15 px-3.5 py-2 text-sm sm:text-base font-medium text-body">
                {HERO_CONTENT.streamsSummary}
              </span>
            </m.div>

            <m.div variants={heroItem} className="motion-reveal mt-6">
              <p className="text-sm sm:text-base font-semibold text-navy">
                {HERO_CONTENT.domainsLabel}
              </p>
              <ul className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {HERO_CONTENT.domains.map((domain) => {
                  const IconComponent = DOMAIN_ICONS[domain.iconKey] || CarFront;
                  return (
                    <li
                      key={domain.name}
                      className="flex items-center gap-2.5 rounded-xl bg-surface border border-navy/10 px-3.5 py-3 shadow-2xs"
                    >
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-navy/6 text-navy shrink-0">
                        <IconComponent className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <span className="text-sm font-semibold text-navy leading-snug">
                        {domain.name}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </m.div>

            <m.div
              variants={heroItem}
              className="motion-reveal mt-8 flex flex-col sm:flex-row gap-3.5"
            >
              <m.a
                href={HERO_CONTENT.primaryCta.href}
                {...buttonMotion}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 rounded-lg bg-green text-surface font-semibold text-base shadow-xs hover:opacity-95 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2"
              >
                <span>{HERO_CONTENT.primaryCta.label}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </m.a>

              <m.a
                href={getPhoneHref()}
                aria-label={`${HERO_CONTENT.secondaryCta.label} at ${CONTACT_CONFIG.phone}`}
                {...buttonMotion}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 rounded-lg border-2 border-navy bg-surface text-navy font-semibold text-base hover:bg-navy/5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>{HERO_CONTENT.secondaryCta.label}</span>
              </m.a>
            </m.div>
          </div>

          <m.div
            variants={heroItem}
            className="motion-reveal lg:col-span-5"
          >
            <div className="bg-surface rounded-2xl border border-navy/10 p-6 sm:p-8 shadow-sm">
              <div
                className="grid grid-cols-3 gap-3 pb-6 mb-6 border-b border-navy/10"
                role="img"
                aria-label="Electric Vehicle, Solar Energy, and Battery Technology training domains"
              >
                {HERO_CONTENT.domains.map((domain) => {
                  const IconComponent = DOMAIN_ICONS[domain.iconKey] || CarFront;
                  return (
                    <div
                      key={domain.iconKey}
                      className="flex flex-col items-center justify-center rounded-xl bg-light border border-navy/8 py-4 px-2 text-center"
                    >
                      <IconComponent className="w-7 h-7 text-navy" aria-hidden="true" />
                      <span className="mt-2 text-xs font-semibold text-navy leading-tight">
                        {domain.name}
                      </span>
                    </div>
                  );
                })}
              </div>

              <ul className="space-y-3.5">
                {HERO_CONTENT.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-green shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="text-[15px] sm:text-base font-medium text-navy">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </m.div>
        </m.div>
      </div>
    </section>
  );
}
