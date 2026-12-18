import { m } from 'motion/react';
import { Briefcase, CheckCircle2, Compass } from 'lucide-react';
import { CAREER_CONTENT } from '../data/content.js';
import { useScrollAnimation } from '../hooks/useScrollAnimation.js';
import { SectionHeading } from './SectionHeading.jsx';

export function Career() {
  const { sectionReveal, cardHover } = useScrollAnimation();

  return (
    <section id="careers" className="bg-surface py-16 md:py-20 lg:py-24">
      <m.div
        {...sectionReveal}
        className="motion-reveal max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8"
      >
        <SectionHeading
          title={CAREER_CONTENT.heading}
          subtitle={CAREER_CONTENT.description}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CAREER_CONTENT.roles.map((role) => (
              <m.div
                key={role}
                {...cardHover}
                className="bg-light rounded-xl border border-navy/10 p-5 flex items-start gap-3.5 shadow-2xs"
              >
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-surface border border-navy/10 text-navy shrink-0">
                  <Briefcase className="w-5 h-5" aria-hidden="true" />
                </div>
                <span className="font-heading text-base sm:text-lg font-bold text-navy leading-snug">
                  {role}
                </span>
              </m.div>
            ))}
          </div>

          <m.aside
            {...cardHover}
            className="lg:col-span-5 bg-light rounded-2xl border border-navy/10 p-6 sm:p-8 shadow-2xs"
          >
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-navy">
              {CAREER_CONTENT.whyChooseHeading}
            </h3>
            <ul className="mt-5 space-y-3.5">
              {CAREER_CONTENT.whyChooseItems.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-5 h-5 text-green shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="text-base text-body">{item}</span>
                </li>
              ))}
            </ul>
          </m.aside>
        </div>

        <div className="mt-8 bg-light rounded-2xl border border-navy/15 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-navy text-surface shrink-0">
            <Compass className="w-6 h-6" aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-heading text-xl font-bold text-navy">
              {CAREER_CONTENT.placementHeading}
            </h3>
            <p className="mt-1.5 text-base text-body leading-relaxed">
              {CAREER_CONTENT.placementDescription}
            </p>
          </div>
        </div>
      </m.div>
    </section>
  );
}
