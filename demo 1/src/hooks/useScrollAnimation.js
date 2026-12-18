import { useReducedMotion } from 'motion/react';

export function useScrollAnimation() {
  const prefersReducedMotion = useReducedMotion();

  const heroContainer = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.06,
      },
    },
  };

  const heroItem = {
    hidden: { opacity: 0, y: 14 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0 : 0.4,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const sectionReveal = {
    initial: { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.08 },
    transition: {
      duration: prefersReducedMotion ? 0 : 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  };

  const cardHover = prefersReducedMotion
    ? {}
    : {
        whileHover: { y: -4 },
        transition: { duration: 0.2, ease: 'easeOut' },
      };

  const buttonMotion = prefersReducedMotion
    ? {}
    : {
        whileHover: { scale: 1.015 },
        whileTap: { scale: 0.985 },
        transition: { duration: 0.15, ease: 'easeOut' },
      };

  const bridgeContainer = {
    initial: 'hidden',
    whileInView: 'visible',
    viewport: { once: true, amount: 0.15 },
  };

  const bridgeLineHorizontal = {
    variants: {
      hidden: { scaleX: 0 },
      visible: {
        scaleX: 1,
        transition: {
          duration: prefersReducedMotion ? 0 : 0.85,
          ease: [0.22, 1, 0.36, 1],
        },
      },
    },
  };

  const bridgeLineVertical = {
    variants: {
      hidden: { scaleY: 0 },
      visible: {
        scaleY: 1,
        transition: {
          duration: prefersReducedMotion ? 0 : 0.85,
          ease: [0.22, 1, 0.36, 1],
        },
      },
    },
  };

  const mobileMenu = {
    initial: prefersReducedMotion ? { opacity: 1, height: 'auto' } : { opacity: 0, height: 0 },
    animate: {
      opacity: 1,
      height: 'auto',
      transition: { duration: prefersReducedMotion ? 0 : 0.22, ease: 'easeOut' },
    },
    exit: prefersReducedMotion
      ? { opacity: 0 }
      : {
          opacity: 0,
          height: 0,
          transition: { duration: 0.18, ease: 'easeIn' },
        },
  };

  return {
    prefersReducedMotion,
    heroContainer,
    heroItem,
    sectionReveal,
    cardHover,
    buttonMotion,
    bridgeContainer,
    bridgeLineHorizontal,
    bridgeLineVertical,
    mobileMenu,
  };
}
