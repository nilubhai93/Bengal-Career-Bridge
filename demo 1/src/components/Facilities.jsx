import { m } from 'motion/react';
import {
  Award,
  BadgeCheck,
  BookOpen,
  Briefcase,
  FlaskConical,
  Gauge,
  Leaf,
  Users,
  Wrench,
} from 'lucide-react';
import { FACILITIES_CONTENT } from '../data/content.js';
import { useScrollAnimation } from '../hooks/useScrollAnimation.js';
import { SectionHeading } from './SectionHeading.jsx';

const FACILITY_ICONS = {
  flask: FlaskConical,
  wrench: Wrench,
  users: Users,
  badgeCheck: BadgeCheck,
  gauge: Gauge,
  leaf: Leaf,
};

const STEP_ICONS = {
  bookOpen: BookOpen,
  wrench: Wrench,
  briefcase: Briefcase,
  award: Award,
};

export function Facilities() {
  const {
    sectionReveal,
    cardHover,
    bridgeContainer,
    bridgeLineHorizontal,
    bridgeLineVertical,
  } = useScrollAnimation();

  return (
    <section
      id="facilities"
      className="bg-light border-y border-navy/10 py-16 md:py-20 lg:py-24"
    >
      <m.div
        {...sectionReveal}
        className="motion-reveal max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8"
      >
        <SectionHeading title={FACILITIES_CONTENT.heading} />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {FACILITIES_CONTENT.facilities.map((facility) => {
            const IconComponent = FACILITY_ICONS[facility.iconKey] || FlaskConical;
            return (
              <m.div
                key={facility.label}
                {...cardHover}
                className="bg-surface rounded-xl border border-navy/10 p-5 sm:p-6 shadow-2xs flex items-center gap-4"
              >
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-navy/6 text-navy shrink-0">
                  <IconComponent className="w-5 h-5" aria-hidden="true" />
                </div>
                <span className="font-heading text-lg font-bold text-navy leading-snug">
                  {facility.label}
                </span>
              </m.div>
            );
          })}
        </div>

        <div className="mt-12 md:mt-16 bg-surface rounded-2xl border border-navy/10 p-6 sm:p-8 lg:p-10 shadow-xs">
          <h3 className="font-heading text-2xl sm:text-3xl font-bold text-navy text-center">
            {FACILITIES_CONTENT.approachHeading}
          </h3>

          {/* Desktop horizontal bridge timeline */}
          <m.div {...bridgeContainer} className="hidden lg:block relative mt-10">
            <div
              className="absolute left-[12.5%] right-[12.5%] top-7 h-[3px] bg-navy/10 rounded-full overflow-hidden"
              aria-hidden="true"
            >
              <m.div
                {...bridgeLineHorizontal}
                className="motion-bridge h-full w-full bg-amber origin-left rounded-full"
              />
            </div>

            <ol className="grid grid-cols-4 gap-6 relative z-10">
              {FACILITIES_CONTENT.steps.map((step) => {
                const StepIcon = STEP_ICONS[step.iconKey] || BookOpen;
                return (
                  <li
                    key={step.stepNumber}
                    className="flex flex-col items-center text-center"
                  >
                    <div className="w-14 h-14 rounded-full bg-surface border-2 border-navy text-navy flex items-center justify-center shadow-2xs">
                      <StepIcon className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <span className="mt-4 text-xs font-bold uppercase tracking-wider text-body">
                      Step {step.stepNumber}
                    </span>
                    <h4 className="mt-1 font-heading text-lg font-bold text-navy">
                      {step.title}
                    </h4>
                  </li>
                );
              })}
            </ol>
          </m.div>

          {/* Mobile and tablet vertical bridge timeline */}
          <m.div {...bridgeContainer} className="lg:hidden relative mt-8">
            <div
              className="absolute left-[23px] top-6 bottom-6 w-[3px] bg-navy/10 rounded-full overflow-hidden"
              aria-hidden="true"
            >
              <m.div
                {...bridgeLineVertical}
                className="motion-bridge h-full w-full bg-amber origin-top rounded-full"
              />
            </div>

            <ol className="space-y-6 relative z-10">
              {FACILITIES_CONTENT.steps.map((step) => {
                const StepIcon = STEP_ICONS[step.iconKey] || BookOpen;
                return (
                  <li
                    key={step.stepNumber}
                    className="flex items-center gap-4"
                  >
                    <div className="w-12 h-12 rounded-full bg-surface border-2 border-navy text-navy flex items-center justify-center shrink-0 shadow-2xs">
                      <StepIcon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <span className="block text-xs font-bold uppercase tracking-wider text-body">
                        Step {step.stepNumber}
                      </span>
                      <h4 className="font-heading text-lg font-bold text-navy">
                        {step.title}
                      </h4>
                    </div>
                  </li>
                );
              })}
            </ol>
          </m.div>
        </div>
      </m.div>
    </section>
  );
}
