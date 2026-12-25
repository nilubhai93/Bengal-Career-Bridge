import React from 'react';
import { ArrowRight, BatteryCharging, Cpu, Sun, Zap } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../config';
import WhatsAppIcon from './WhatsAppIcon';

export default function Hero() {
  const whatsappUrl = buildWhatsAppUrl(SITE_CONFIG.defaultWhatsAppGreeting);

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-200/70 bg-[#F7FAFE] pt-6 pb-10 sm:pt-8 sm:pb-12 lg:pt-8 lg:pb-14"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Content */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#16803C]/25 bg-white px-4 py-1.5 text-sm font-semibold text-[#16803C] shadow-xs">
            <span className="h-2.5 w-2.5 rounded-full bg-[#F5C518] ring-2 ring-[#16803C]/30" aria-hidden="true" />
            Admission Open
          </div>

          <h1 className="mt-3.5 text-4xl font-extrabold leading-[1.12] tracking-tight text-[#0B2A63] sm:text-5xl lg:text-[3.25rem]">
            {SITE_CONFIG.tagline}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#172B4D] sm:text-lg">
            <strong>{SITE_CONFIG.brandName}</strong> is a{' '}
            <span className="font-semibold text-[#0B2A63]">
              technical training institute in Kolkata
            </span>{' '}
            equipping students with practical ITI and Diploma skill development in{' '}
            <span className="font-semibold text-[#0B2A63]">
              Mechanical, Electrical, and Electronics
            </span>{' '}
            — focused on EV, Solar Energy, and Battery Technology careers.
          </p>

          {/* Key Focus Highlights */}
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="flex items-center gap-3 rounded-xl border border-slate-200/90 bg-white px-4 py-3 shadow-xs">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0B2A63]/10 text-[#0B2A63]">
                <Cpu className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="text-sm leading-snug">
                <p className="font-bold text-[#0B2A63]">Core Engineering</p>
                <p className="text-slate-600">Mechanical, Electrical &amp; Electronics</p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-slate-200/90 bg-white px-4 py-3 shadow-xs">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#16803C]/10 text-[#16803C]">
                <Zap className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="text-sm leading-snug">
                <p className="font-bold text-[#0B2A63]">Future Specializations</p>
                <p className="text-slate-600">EV, Solar Energy &amp; Battery Tech</p>
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#16803C] px-6 py-3.5 text-base font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#126A31] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16803C] focus-visible:ring-offset-2"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Apply Now on WhatsApp
            </a>

            <a
              href="#courses"
              className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#0B2A63] bg-white px-6 py-3 text-base font-bold text-[#0B2A63] transition-all duration-200 hover:bg-[#0B2A63] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1265B5] focus-visible:ring-offset-2"
            >
              Explore Courses
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right Visual */}
        <div className="lg:col-span-6">
          <div className="relative rounded-2xl border border-slate-200/90 bg-white p-2.5 shadow-lg sm:p-3">
            <div className="overflow-hidden rounded-xl bg-slate-100">
              <img
                src="/images/hero-institute.webp"
                srcSet="/images/hero-institute-640.webp 640w, /images/hero-institute-960.webp 960w, /images/hero-institute.webp 1280w"
                sizes="(max-width: 639px) calc(100vw - 2rem), (max-width: 1023px) calc(100vw - 4rem), 580px"
                alt="Bengal Career Bridge technical training institute in Kolkata featuring electric vehicle charging, rooftop solar PV panels, and hands-on engineering labs"
                width="1280"
                height="720"
                loading="eager"
                fetchPriority="high"
                className="aspect-video w-full object-cover"
              />
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1.5 pb-1 text-xs font-semibold text-[#172B4D] sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <Zap className="h-4 w-4 text-[#16803C]" aria-hidden="true" />
                EV Technology
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sun className="h-4 w-4 text-[#F5C518]" aria-hidden="true" />
                Solar Energy
              </span>
              <span className="inline-flex items-center gap-1.5">
                <BatteryCharging className="h-4 w-4 text-[#1265B5]" aria-hidden="true" />
                Battery Systems
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
