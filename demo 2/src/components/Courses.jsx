import React from 'react';
import {
  ArrowRight,
  Award,
  BatteryCharging,
  BookOpen,
  Check,
  Cog,
  Sun,
  Wrench,
  Zap,
} from 'lucide-react';

const COURSE_PROGRAMS = [
  {
    title: 'Higher Secondary (HS)',
    subtitle: 'Vocational stream with technical and skill-based learning.',
    image: '/images/course-hs.webp',
    alt: 'Higher Secondary vocational technical training laboratory with students testing circuits',
    icon: BookOpen,
    emoji: '🎓',
    enquiryValue: 'HS',
  },
  {
    title: 'Industrial Training Institute (ITI)',
    subtitle: 'Trade-based industry skills.',
    image: '/images/course-iti.webp',
    alt: 'Industrial Training Institute workshop with technical trainees operating precision tools',
    icon: Wrench,
    emoji: '',
    enquiryValue: 'ITI',
  },
  {
    title: 'Diploma Programs',
    subtitle: 'Application-oriented technical education.',
    image: '/images/course-diploma.webp',
    alt: 'Diploma engineering students working with power electronics and diagnostic equipment',
    icon: Award,
    emoji: '',
    enquiryValue: 'Diploma',
  },
];

const SPECIALIZATIONS = [
  {
    title: 'Electrical Vehicle (EV)',
    emoji: '⚡',
    icon: Zap,
    image: '/images/spec-ev.webp',
    alt: 'Electric Vehicle cutaway chassis and high-voltage diagnostics training bay',
    enquiryValue: 'EV',
    topics: [
      'EV Service & Maintenance',
      'Battery Management System (BMS)',
      'EV Components & Diagnostics',
    ],
  },
  {
    title: 'Solar Energy',
    emoji: '☀️',
    icon: Sun,
    image: '/images/spec-solar.webp',
    alt: 'Trainees installing and testing monocrystalline solar PV panels and inverter',
    enquiryValue: 'Solar Energy',
    topics: [
      'Solar PV System Installation',
      'Operation & Maintenance',
      'Solar System Design & Safety',
    ],
  },
  {
    title: 'Battery Technology',
    emoji: '🔋',
    icon: BatteryCharging,
    image: '/images/spec-battery.webp',
    alt: 'Lithium-ion battery module assembly and cell diagnostic testing laboratory',
    enquiryValue: 'Battery Technology',
    topics: [
      'Battery Manufacturing Basics',
      'Battery Testing & Diagnostics',
      'Battery Pack Assembly & Maintenance',
    ],
  },
  {
    title: 'Engineering Streams',
    emoji: '',
    icon: Cog,
    image: '/images/spec-engineering.webp',
    alt: 'Mechanical, Electrical, and Electronics engineering training laboratory',
    enquiryValue: '',
    topics: [
      'Mechanical Engineering',
      'Electrical Engineering',
      'Electronics Engineering',
    ],
  },
];

export default function Courses({ onSelectCourse }) {
  const handleEnquireClick = (courseValue) => {
    if (onSelectCourse && courseValue) {
      onSelectCourse(courseValue);
    }
  };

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
            Structured technical programs paired with high-demand green energy and engineering
            specializations.
          </p>
        </div>

        {/* Courses Grid */}
        <div className="mt-12">
          <h3 className="text-xl font-bold text-[#0B2A63] sm:text-2xl">
            Training Programs
          </h3>
          <div className="mt-6 grid gap-6 md:grid-cols-3 lg:gap-8">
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
                      alt={course.alt}
                      width="800"
                      height="450"
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0B2A63]/10 text-[#0B2A63]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <h4 className="text-lg font-bold text-[#0B2A63]">
                          {course.title}
                          {course.emoji && (
                            <span className="ml-1.5" aria-hidden="true">
                              {course.emoji}
                            </span>
                          )}
                        </h4>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                        {course.subtitle}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-slate-100 pt-4">
                      <a
                        href="#contact"
                        onClick={() => handleEnquireClick(course.enquiryValue)}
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
          <h3 className="text-xl font-bold text-[#0B2A63] sm:text-2xl">
            Specialization Areas
          </h3>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
                      alt={spec.alt}
                      width="800"
                      height="450"
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#16803C]/10 text-[#16803C]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <h4 className="text-base font-bold text-[#0B2A63] sm:text-lg">
                          {spec.title}
                          {spec.emoji && (
                            <span className="ml-1.5" aria-hidden="true">
                              {spec.emoji}
                            </span>
                          )}
                        </h4>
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
                        onClick={() => handleEnquireClick(spec.enquiryValue)}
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
