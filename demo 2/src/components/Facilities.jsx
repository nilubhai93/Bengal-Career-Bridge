import React from 'react';
import { Award, FlaskConical, Gauge, Leaf, Users, Wrench } from 'lucide-react';

const FACILITIES = [
  {
    title: 'Modern Laboratories',
    description:
      'Dedicated technical labs supporting Mechanical training in Kolkata, Electrical and Electronics training, EV, and battery testing.',
    icon: FlaskConical,
  },
  {
    title: 'Practice-Oriented Training',
    description:
      'Practical technical training centered on real tools, components, and guided workshop sessions.',
    icon: Wrench,
  },
  {
    title: 'Expert & Industry Mentors',
    description: 'Instruction led by experienced trainers connected to technical industry practices.',
    icon: Users,
  },
  {
    title: 'Certification Programs',
    description: 'Skill development pathways structured with certification support for career readiness.',
    icon: Award,
  },
  {
    title: 'Workshop & Testing Facilities',
    description: 'Hands-on testing benches for diagnostics, maintenance, and system verification.',
    icon: Gauge,
  },
  {
    title: 'Focus on Green & Clean Energy',
    description:
      'Renewable energy training in West Bengal aligned with Electric Vehicles, Solar PV, and energy storage systems.',
    icon: Leaf,
  },
];

export default function Facilities() {
  return (
    <section id="facilities" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#F7FAFE] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1265B5] ring-1 ring-slate-200/80">
            <span className="h-2 w-2 rounded-full bg-[#F5C518]" aria-hidden="true" />
            Training Environment
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-[#0B2A63] sm:text-4xl">
            Facilities &amp; Infrastructure
          </h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[#F5C518]" aria-hidden="true" />
          <p className="mt-4 text-base text-slate-600 sm:text-lg">
            Engineering training institute infrastructure in Kolkata designed to build real
            technical confidence.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {FACILITIES.map((facility) => {
            const Icon = facility.icon;
            return (
              <div
                key={facility.title}
                className="group rounded-2xl border border-slate-200/90 bg-[#F7FAFE] p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1265B5]/40 hover:bg-white hover:shadow-md"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#0B2A63] shadow-sm ring-1 ring-slate-200/80 transition-colors duration-300 group-hover:bg-[#0B2A63] group-hover:text-[#F5C518]">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#0B2A63]">{facility.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {facility.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
