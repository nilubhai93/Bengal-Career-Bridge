import { useRef, useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { CONTACT_CONFIG } from '../config/config.js';
import { HERO_CONTENT, NAV_LINKS } from '../data/content.js';
import { useScrollAnimation } from '../hooks/useScrollAnimation.js';
import { SmartImage } from './SmartImage.jsx';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pendingHrefRef = useRef(null);
  const { buttonMotion, mobileMenu, prefersReducedMotion } = useScrollAnimation();

  const scrollToSection = (href) => {
    if (!href || !href.startsWith('#')) {
      return;
    }
    const target = document.querySelector(href);
    if (!target) {
      return;
    }
    const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 80);
    window.scrollTo({
      top,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
    if (window.history?.replaceState) {
      window.history.replaceState(null, '', href);
    }
  };

  const handleDesktopLinkClick = (event, href) => {
    event.preventDefault();
    setIsOpen(false);
    scrollToSection(href);
  };

  const handleMobileLinkClick = (event, href) => {
    event.preventDefault();
    pendingHrefRef.current = href;
    setIsOpen(false);
  };

  const handleMenuExitComplete = () => {
    if (pendingHrefRef.current) {
      const targetHref = pendingHrefRef.current;
      pendingHrefRef.current = null;
      scrollToSection(targetHref);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-surface/95 backdrop-blur-sm border-b border-navy/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Primary Navigation"
          className="flex items-center justify-between h-18 sm:h-20"
        >
          <a
            href="#hero"
            onClick={(e) => handleDesktopLinkClick(e, '#hero')}
            className="flex items-center gap-3 min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-navy rounded-lg pr-2"
          >
            <SmartImage
              assetKey="logo"
              eager
              className="w-10 h-10 sm:w-11 sm:h-11 object-contain rounded-lg"
              placeholderClassName="w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-navy text-surface shrink-0"
              iconClassName="w-6 h-6 text-surface"
            />
            <div className="flex flex-col">
              <span className="font-heading text-lg sm:text-xl font-bold tracking-tight text-navy leading-tight">
                {CONTACT_CONFIG.instituteName}
              </span>
              <span className="text-xs font-medium text-body hidden sm:block">
                {CONTACT_CONFIG.tagline}
              </span>
            </div>
          </a>

          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleDesktopLinkClick(e, link.href)}
                className="inline-flex items-center px-3.5 min-h-[44px] text-[15px] font-semibold text-navy/85 hover:text-navy rounded-lg hover:bg-light transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-navy"
              >
                {link.label}
              </a>
            ))}
            <m.a
              href={HERO_CONTENT.primaryCta.href}
              onClick={(e) => handleDesktopLinkClick(e, HERO_CONTENT.primaryCta.href)}
              {...buttonMotion}
              className="ml-3 inline-flex items-center justify-center min-h-[44px] px-5 rounded-lg bg-green text-surface font-semibold text-[15px] shadow-xs hover:opacity-95 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2"
            >
              {HERO_CONTENT.primaryCta.label}
            </m.a>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-controls="mobile-nav-menu"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg border border-navy/15 text-navy bg-surface hover:bg-light transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-navy"
          >
            {isOpen ? (
              <X className="w-6 h-6" aria-hidden="true" />
            ) : (
              <Menu className="w-6 h-6" aria-hidden="true" />
            )}
          </button>
        </nav>
      </div>

      <AnimatePresence onExitComplete={handleMenuExitComplete}>
        {isOpen ? (
          <m.div
            id="mobile-nav-menu"
            key="mobile-nav-menu"
            {...mobileMenu}
            className="lg:hidden absolute left-0 right-0 top-full overflow-hidden border-t border-b border-navy/10 bg-surface shadow-md"
          >
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-4 flex flex-col gap-1.5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleMobileLinkClick(e, link.href)}
                  className="flex items-center min-h-[44px] px-3 rounded-lg text-base font-semibold text-navy hover:bg-light transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={HERO_CONTENT.primaryCta.href}
                onClick={(e) => handleMobileLinkClick(e, HERO_CONTENT.primaryCta.href)}
                className="mt-2 inline-flex items-center justify-center min-h-[46px] px-5 rounded-lg bg-green text-surface font-semibold text-base"
              >
                {HERO_CONTENT.primaryCta.label}
              </a>
            </div>
          </m.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
