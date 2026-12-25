import React from 'react';
import {
  ArrowRight,
  Award,
  BatteryCharging,
  Check,
  Sun,
  Wrench,
  Zap,
} from 'lucide-react';

const COURSE_PROGRAMS = [
  {
    title: 'Industrial Training Institute (ITI)',
    subtitle:
      'Trade-based industry skills and practical ITI courses in Kolkata for technical job readiness.',
    image: '/images/course-iti.webp',
    alt: 'ITI courses and practical technical training workshop in Kolkata with trainees operating precision tools',
    icon: Wrench,
    emoji: '',
    enquiryValue: 'ITI',
  },
  {
    title: 'Diploma Programs',
    subtitle:
      'Application-oriented Diploma training in Kolkata covering Mechanical, Electrical, and Electronics.',
    image: '/images/course-diploma.webp',
    alt: 'Diploma training in Kolkata with students practicing mechanical, electrical, and electronics diagnostics',
    icon: Award,
    emoji: '',
    enquiryValue: 'Diploma',
  },
];

const SPECIALIZATIONS = [
  {
    title: 'Electric Vehicle (EV) Technology',
    emoji: '⚡',
    icon: Zap,
    image: '/images/spec-ev.webp',
    alt: 'Electric Vehicle (EV) training in Kolkata showing cutaway chassis and high-voltage diagnostics lab',
    enquiryValue: 'EV',
    topics: [
      'EV Service & Maintenance Course',
      'Battery Management System (BMS) Training',
      'EV Components & Diagnostics',
    ],
  },
  {
    title: 'Solar Energy',
    emoji: '☀️',
    icon: Sun,
    image: '/images/spec-solar.webp',
    alt: 'Solar energy training in Kolkata with trainees installing monocrystalline solar PV panels and inverter',
    enquiryValue: 'Solar Energy',
    topics: [
      'Solar PV System Installation Training',
      'Solar Operation & Maintenance',
      'Solar System Design & Safety',
    ],
  },
  {
    title: 'Battery Technology',
    emoji: '🔋',
    icon: BatteryCharging,
    image: '/images/spec-battery.webp',
    alt: 'Battery technology training in Kolkata with lithium-ion cell testing and pack assembly bench',
    enquiryValue: 'Battery Technology',
    topics: [
      'Battery Manufacturing Basics',
      'Battery Testing & Diagnostics',
      'Battery Pack Assembly & Maintenance',
    ],
  },
];

function buildCardSrcSet(basePath) {
  const stem = basePath.replace(/\.webp$/, '');
  return `${stem}-480.webp 480w, ${stem}-640.webp 640w, ${basePath} 800w`;
}

export default function Courses() {
  return (
    <section id="courses" className="bg-[#F7FAFE] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1265B5] ring-1 ring-slate-200/80">
            <span className="h-2 w-2 rounded-full bg-[#F5C518]" aria-hidden="true" />
            Academic &amp; Skill Programs
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-[#0B2A63] sm:text-4xl">
            Courses &amp; Specialization Areas
          </h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[#F5C518]" aria-hidden="true" />
          <p className="mt-4 text-base text-slate-600 sm:text-lg">
            Structured ITI training in Kolkata, Diploma programs, and technical courses in West
            Bengal paired with future-ready green energy specializations.
          </p>
        </div>

        {/* Courses Grid */}
        <div className="mt-12">
          <p className="font-[var(--font-heading)] text-xl font-bold text-[#0B2A63] sm:text-2xl">
            Training Programs
          </p>
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:gap-8">
            {COURSE_PROGRAMS.map((course) => {
              const Icon = course.icon;
              return (
                <article
                  key={course.title}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#1265B5]/40 hover:shadow-md"
                >
                  <div className="relative aspect-video overflow-hidden bg-slate-100">
                    <img
                      src={course.image}
                      srcSet={buildCardSrcSet(course.image)}
                      sizes="(max-width: 767px) calc(100vw - 2rem), (max-width: 1279px) 46vw, 592px"
                      alt={course.alt}
                      width="800"
                      height="450"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0B2A63]/10 text-[#0B2A63]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <h3 className="text-lg font-bold text-[#0B2A63]">
                          {course.title}
                          {course.emoji && (
                            <span className="ml-1.5" aria-hidden="true">
                              {course.emoji}
                            </span>
                          )}
                        </h3>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                        {course.subtitle}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-slate-100 pt-4">
                      <a
                        href="#contact"
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1265B5] transition-colors hover:text-[#0B2A63]"
                      >
                        Enquire for Admission
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Specialization Areas */}
        <div className="mt-16">
          <p className="font-[var(--font-heading)] text-xl font-bold text-[#0B2A63] sm:text-2xl">
            Specialization Areas
          </p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SPECIALIZATIONS.map((spec) => {
              const Icon = spec.icon;
              return (
                <article
                  key={spec.title}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#16803C]/40 hover:shadow-md"
                >
                  <div className="relative aspect-video overflow-hidden bg-slate-100">
                    <img
                      src={spec.image}
                      srcSet={buildCardSrcSet(spec.image)}
                      sizes="(max-width: 639px) calc(100vw - 2rem), (max-width: 1023px) 46vw, 384px"
                      alt={spec.alt}
                      width="800"
                      height="450"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#16803C]/10 text-[#16803C]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <h3 className="text-base font-bold text-[#0B2A63] sm:text-lg">
                          {spec.title}
                          {spec.emoji && (
                            <span className="ml-1.5" aria-hidden="true">
                              {spec.emoji}
                            </span>
                          )}
                        </h3>
                      </div>

                      <ul className="mt-4 space-y-2">
                        {spec.topics.map((topic) => (
                          <li
                            key={topic}
                            className="flex items-start gap-2 text-sm text-[#172B4D]"
                          >
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#16803C]"
                              aria-hidden="true"
                            />
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 border-t border-slate-100 pt-3.5">
                      <a
                        href="#contact"
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-[#16803C] transition-colors hover:text-[#0B2A63]"
                      >
                        Apply for {spec.enquiryValue || 'Details'}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
