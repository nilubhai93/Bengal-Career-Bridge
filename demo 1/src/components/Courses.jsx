import { m } from 'motion/react';
import { Award, BookOpen, Cog, Cpu, Wrench, Zap } from 'lucide-react';
import { COURSES_CONTENT } from '../data/content.js';
import { useScrollAnimation } from '../hooks/useScrollAnimation.js';
import { SectionHeading } from './SectionHeading.jsx';

const PROGRAM_ICONS = {
  book: BookOpen,
  wrench: Wrench,
  award: Award,
};

const STREAM_ICONS = {
  cog: Cog,
  zap: Zap,
  cpu: Cpu,
};

export function Courses() {
  const { sectionReveal, cardHover } = useScrollAnimation();

  return (
    <section
      id="courses"
      className="bg-light border-y border-navy/10 py-16 md:py-20 lg:py-24"
    >
      <m.div
        {...sectionReveal}
        className="motion-reveal max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8"
      >
        <SectionHeading title={COURSES_CONTENT.heading} />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {COURSES_CONTENT.programs.map((program) => {
            const IconComponent = PROGRAM_ICONS[program.iconKey] || BookOpen;
            return (
              <m.article
                key={program.id}
                {...cardHover}
                className="bg-surface rounded-2xl border border-navy/10 p-6 sm:p-8 shadow-xs flex flex-col"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-navy/6 text-navy mb-5">
                  <IconComponent className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-navy">
                  {program.title}
                </h3>
                <p className="mt-3 text-base text-body leading-relaxed">
                  {program.description}
                </p>
              </m.article>
            );
          })}
        </div>

        <div className="mt-12 md:mt-14">
          <h3 className="font-heading text-2xl font-bold text-navy text-center mb-6">
            {COURSES_CONTENT.streamsHeading}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {COURSES_CONTENT.streams.map((stream) => {
              const StreamIcon = STREAM_ICONS[stream.iconKey] || Cog;
              return (
                <m.div
                  key={stream.id}
                  {...cardHover}
                  className="bg-surface rounded-xl border border-navy/10 px-6 py-5 shadow-2xs flex items-center gap-4"
                >
                  <div className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-navy text-surface shrink-0">
                    <StreamIcon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="font-heading text-lg font-bold text-navy">
                    {stream.name}
                  </span>
                </m.div>
              );
            })}
          </div>
        </div>
      </m.div>
    </section>
  );
}
