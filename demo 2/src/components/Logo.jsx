import React from 'react';
import { SITE_CONFIG } from '../config';

export default function Logo({ variant = 'dark' }) {
  const isLight = variant === 'light';

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <img
        src="/images/bengal-career-bridge-logo.webp"
        alt="Bengal Career Bridge official logo"
        width="48"
        height="48"
        decoding="async"
        className={`h-11 w-11 shrink-0 rounded-xl object-contain sm:h-12 sm:w-12 ${
          isLight ? 'bg-white p-0.5 shadow-xs' : 'bg-white ring-1 ring-slate-200/70'
        }`}
      />
      <span className="flex flex-col leading-tight">
        <span
          className={`font-[var(--font-heading)] text-lg font-bold tracking-tight ${
            isLight ? 'text-white' : 'text-[#0B2A63]'
          }`}
        >
          {SITE_CONFIG.brandName}
        </span>
        <span
          className={`text-[11px] font-medium tracking-wide ${
            isLight ? 'text-slate-300' : 'text-[#1265B5]'
          }`}
        >
          {SITE_CONFIG.tagline}
        </span>
      </span>
    </span>
  );
}
