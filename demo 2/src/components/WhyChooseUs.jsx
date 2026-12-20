import React from 'react';
import {
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  CheckCircle2,
  Compass,
  Leaf,
  Users,
} from 'lucide-react';

const REASONS = [
  {
    title: 'Industry-relevant & future-focused curriculum.',
    icon: Compass,
  },
  {
    title: 'Hands-on training with modern facilities.',
    icon: Building2,
  },
  {
    title: 'Experienced and industry-connected faculty.',
    icon: Users,
  },
  {
    title: 'Skill development with certification support.',
    icon: Award,
  },
  {
    title: 'Placement assistance with industry partners.',
    icon: Briefcase,
  },
  {
    title: 'Pathway to careers in green and clean energy.',
    icon: Leaf,
  },
];

export default function WhyChooseUs({ onOpenAdmissionModal }) {
  return (
    <section id="why-choose-us" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#F7FAFE] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1265B5] ring-1 ring-slate-200/80">
            <span className="h-2 w-2 rounded-full bg-[#F5C518]" aria-hidden="true" />
            Our Advantage
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-[#0B2A63] sm:text-4xl">
            Why Choose Bengal Career Bridge?
          </h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[#F5C518]" aria-hidden="true" />
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {REASONS.map((reason) => {
            const Icon = reason.icon;
            return (
              <div
                key={reason.title}
                className="flex items-start gap-4 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#16803C]/40 hover:shadow-md"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F7FAFE] text-[#16803C] ring-1 ring-[#16803C]/20">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="flex items-start gap-2 pt-0.5">
                  <CheckCircle2
                    className="mt-1 h-4 w-4 shrink-0 text-[#1265B5]"
                    aria-hidden="true"
                  />
                  <p className="text-base font-semibold leading-snug text-[#172B4D]">
                    {reason.title}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-2xl border border-[#0B2A63]/10 bg-[#0B2A63] px-6 py-7 text-center text-white shadow-sm sm:flex-row sm:px-10 sm:text-left">
          <div>
            <h3 className="text-xl font-bold text-white sm:text-2xl">
              Take the Next Step Toward a Skilled Career
            </h3>
            <p className="mt-1 text-sm text-slate-200 sm:text-base">
              Connect with our admission team to learn about courses, training schedules, and
              enrollment.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenAdmissionModal}
            className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-lg bg-[#F5C518] px-6 py-3 text-sm font-bold text-[#0B2A63] shadow-sm transition-all duration-200 hover:bg-[#eab90d] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Enquire for Admission
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
