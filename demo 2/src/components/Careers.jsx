import React from 'react';
import {
  BatteryCharging,
  CarFront,
  Cog,
  Cpu,
  GraduationCap,
  Sun,
} from 'lucide-react';

const CAREER_ROLES = [
  {
    title: 'EV Service & Maintenance Technician',
    tag: 'Electric Mobility',
    icon: CarFront,
    accentClass: 'bg-[#16803C]/10 text-[#16803C]',
  },
  {
    title: 'Solar System Installation & Maintenance Technician',
    tag: 'Clean Energy',
    icon: Sun,
    accentClass: 'bg-[#F5C518]/20 text-[#0B2A63]',
  },
  {
    title: 'Battery Manufacturing, Testing & Maintenance Technician',
    tag: 'Energy Storage',
    icon: BatteryCharging,
    accentClass: 'bg-[#1265B5]/10 text-[#1265B5]',
  },
  {
    title: 'Electrical & Electronics Technician',
    tag: 'Core Engineering',
    icon: Cpu,
    accentClass: 'bg-[#0B2A63]/10 text-[#0B2A63]',
  },
  {
    title: 'Mechanical Maintenance & Production Technician',
    tag: 'Industrial Operations',
    icon: Cog,
    accentClass: 'bg-[#1265B5]/10 text-[#1265B5]',
  },
  {
    title: 'Higher Studies & Advanced Certifications',
    tag: 'Academic Progression',
    icon: GraduationCap,
    accentClass: 'bg-[#16803C]/10 text-[#16803C]',
  },
];

export default function Careers() {
  return (
    <section id="careers" className="bg-[#F7FAFE] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#16803C] ring-1 ring-slate-200/80">
            <span aria-hidden="true">🚀</span>
            Career Opportunities
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-[#0B2A63] sm:text-4xl">
            Build Your Career with Industry-Ready Skills
          </h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[#F5C518]" aria-hidden="true" />
          <p className="mt-4 text-base text-slate-600 sm:text-lg">
            Technical skill training opens pathways across fast-growing green energy and core
            engineering sectors.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {CAREER_ROLES.map((role) => {
            const Icon = role.icon;
            return (
              <article
                key={role.title}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1265B5]/40 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl ${role.accentClass}`}
                    >
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span className="rounded-full bg-[#F7FAFE] px-3 py-1 text-xs font-semibold text-[#1265B5] ring-1 ring-slate-200/70">
                      {role.tag}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold leading-snug text-[#0B2A63]">
                    {role.title}
                  </h3>
                </div>
                <div className="mt-5 h-0.5 w-10 rounded-full bg-[#F5C518] transition-all duration-300 group-hover:w-16" aria-hidden="true" />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
