import { m } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { SPECIALIZATIONS_CONTENT } from '../data/content.js';
import { useScrollAnimation } from '../hooks/useScrollAnimation.js';
import { SectionHeading } from './SectionHeading.jsx';
import { SmartImage } from './SmartImage.jsx';

export function Specializations() {
  const { sectionReveal, cardHover } = useScrollAnimation();

  return (
    <section id="specializations" className="bg-surface py-16 md:py-20 lg:py-24">
      <m.div
        {...sectionReveal}
        className="motion-reveal max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8"
      >
        <SectionHeading title={SPECIALIZATIONS_CONTENT.heading} />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {SPECIALIZATIONS_CONTENT.items.map((item) => (
            <m.article
              key={item.id}
              {...cardHover}
              className="bg-light rounded-2xl border border-navy/10 overflow-hidden shadow-xs flex flex-col"
            >
              <div className="aspect-[16/9] w-full bg-surface border-b border-navy/10 overflow-hidden">
                <SmartImage
                  assetKey={item.imageKey}
                  eager={false}
                  className="w-full h-full object-cover"
                  placeholderClassName="w-full h-full bg-surface"
                  iconClassName="w-14 h-14 text-navy"
                />
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col">
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-navy">
                  {item.title}
                </h3>

                <ul className="mt-4 space-y-3">
                  {item.topics.map((topic) => (
                    <li key={topic} className="flex items-start gap-3">
                      <CheckCircle2
                        className="w-5 h-5 text-green shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="text-base text-body">{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </m.article>
          ))}
        </div>
      </m.div>
    </section>
  );
}
