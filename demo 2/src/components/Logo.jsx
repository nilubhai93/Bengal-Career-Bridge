import React from 'react';
import { SITE_CONFIG } from '../config';

export default function Logo({ variant = 'dark' }) {
  const isLight = variant === 'light';

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 48 48"
        fill="none"
        className="h-10 w-10 shrink-0"
        aria-hidden="true"
      >
        <rect
          width="48"
          height="48"
          rx="11"
          fill={isLight ? '#FFFFFF' : '#0B2A63'}
        />
        <path
          d="M9 32C14.5 21 21 17.5 24 17.5C27 17.5 33.5 21 39 32"
          stroke={isLight ? '#0B2A63' : '#FFFFFF'}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M8 32H40"
          stroke="#16803C"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M25.5 10L18.5 20.5H24L21.5 28L30 17.5H24.5L25.5 10Z"
          fill="#F5C518"
        />
      </svg>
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
