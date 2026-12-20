import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../config';
import Logo from './Logo';

export default function Header({ onOpenAdmissionModal }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  const handleMobileApplyClick = () => {
    setMobileMenuOpen(false);
    onOpenAdmissionModal?.();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#home"
          className="rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1265B5]"
          aria-label={`${SITE_CONFIG.brandName} Home`}
        >
          <Logo />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary Navigation">
          {SITE_CONFIG.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-[#172B4D] transition-colors duration-200 hover:text-[#1265B5] focus:outline-none focus-visible:text-[#1265B5]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={onOpenAdmissionModal}
            className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-[#0B2A63] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#1265B5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1265B5] focus-visible:ring-offset-2"
          >
            Apply Now
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-[#0B2A63] transition-colors hover:bg-[#F7FAFE] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1265B5] lg:hidden"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 shadow-lg lg:hidden"
        >
          <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
            {SITE_CONFIG.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="rounded-lg px-3 py-3 text-base font-semibold text-[#172B4D] transition-colors hover:bg-[#F7FAFE] hover:text-[#1265B5]"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2">
              <button
                type="button"
                onClick={handleMobileApplyClick}
                className="flex w-full cursor-pointer items-center justify-center rounded-lg bg-[#0B2A63] px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-[#1265B5]"
              >
                Apply Now
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
