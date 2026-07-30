import type { Variants } from "framer-motion";

/** Global easing + duration from the brief: cubic-bezier(0.16, 1, 0.3, 1) @ 1s. */
export const EASE_LUX = [0.16, 1, 0.3, 1] as const;
export const DUR = 1;

/** Parent that staggers its children in sequence. */
export const staggerParent = (stagger = 0.09, delayChildren = 0): Variants => ({
  hidden: {},
  show: {
    transition: { staggerChildren: stagger, delayChildren },
  },
});

/** The signature staggered fade-up used across the page. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 34 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: DUR, ease: EASE_LUX },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: DUR, ease: EASE_LUX } },
};

/** Scale-and-fade for cards revealing on scroll. */
export const riseIn: Variants = {
  hidden: { opacity: 0, y: 48, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: DUR, ease: EASE_LUX },
  },
};

/** Shared `whileInView` config — reveal once, slightly before fully on screen. */
export const inViewOnce = {
  initial: "hidden",
  whileInView: "show",
  viewport: { once: true, amount: 0.2 },
} as const;
