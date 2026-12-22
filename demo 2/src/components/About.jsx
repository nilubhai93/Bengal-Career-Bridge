import React from 'react';
import { CheckCircle2, Target } from 'lucide-react';

const MISSION_POINTS = [
  'Deliver practical, industry-aligned training.',
  'Enhance employability through skill development and certification.',
  'Build a strong bridge between education and industry.',
  'Promote green and clean energy technologies.',
];

export default function About() {
  return (
    <section id="about" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#F7FAFE] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1265B5] ring-1 ring-slate-200/80">
            <span className="h-2 w-2 rounded-full bg-[#F5C518]" aria-hidden="true" />
            About Us
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-[#0B2A63] sm:text-4xl">
            Bridging Education and Industry
          </h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[#F5C518]" aria-hidden="true" />
          <p className="mt-6 text-base leading-relaxed text-[#172B4D] sm:text-lg">
            Bengal Career Bridge is a skill development and technical career training initiative in
            Kolkata, West Bengal, committed to bridging the gap between education and industry.
          </p>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            We provide industry-relevant, hands-on Mechanical, Electrical, and Electronics training
            in Kolkata and West Bengal, with a special focus on EV training, Solar Energy training,
            and Battery Technology courses.
          </p>
        </div>

        <article className="mx-auto mt-12 max-w-4xl rounded-2xl border border-slate-200/90 bg-[#F7FAFE] p-7 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1265B5]/40 hover:shadow-md sm:p-10">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0B2A63] text-[#F5C518] shadow-sm">
              <Target className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="text-xl font-bold text-[#0B2A63] sm:text-2xl">
              Our Mission &amp; Vision
            </h3>
          </div>

          <p className="mt-5 text-base leading-relaxed text-[#172B4D] sm:text-lg">
            To create a skilled, industry-ready workforce for a sustainable and
            technology-driven future.
          </p>

          <ul className="mt-5 space-y-3">
            {MISSION_POINTS.map((point) => (
              <li key={point} className="flex items-start gap-3 text-base text-[#172B4D]">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#16803C]"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
