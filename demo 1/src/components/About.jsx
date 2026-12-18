import { m } from 'motion/react';
import { CheckCircle2, Compass, Target } from 'lucide-react';
import { ABOUT_CONTENT } from '../data/content.js';
import { useScrollAnimation } from '../hooks/useScrollAnimation.js';
import { SectionHeading } from './SectionHeading.jsx';

export function About() {
  const { sectionReveal, cardHover } = useScrollAnimation();

  return (
    <section id="about" className="bg-surface py-16 md:py-20 lg:py-24">
      <m.div
        {...sectionReveal}
        className="motion-reveal max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8"
      >
        <SectionHeading
          title={ABOUT_CONTENT.heading}
          subtitle={ABOUT_CONTENT.description}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          <m.article
            {...cardHover}
            className="bg-light rounded-2xl border border-navy/10 p-6 sm:p-8 shadow-2xs flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-navy text-surface mb-5">
                <Compass className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-heading text-2xl font-bold text-navy">
                {ABOUT_CONTENT.vision.title}
              </h3>
              <p className="mt-3 text-base sm:text-lg text-body leading-relaxed">
                {ABOUT_CONTENT.vision.text}
              </p>
            </div>
          </m.article>

          <m.article
            {...cardHover}
            className="bg-light rounded-2xl border border-navy/10 p-6 sm:p-8 shadow-2xs"
          >
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-navy text-surface mb-5">
              <Target className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 className="font-heading text-2xl font-bold text-navy">
              {ABOUT_CONTENT.mission.title}
            </h3>
            <ul className="mt-4 space-y-3">
              {ABOUT_CONTENT.mission.items.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-5 h-5 text-green shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="text-base text-body">{item}</span>
                </li>
              ))}
            </ul>
          </m.article>
        </div>
      </m.div>
    </section>
  );
}
