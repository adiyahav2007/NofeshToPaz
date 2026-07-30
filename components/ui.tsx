"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { EASE_LUX, fadeUp, inViewOnce, staggerParent } from "./motion";

/** 10px / 800 / 0.4em tracking eyebrow label. */
export function Label({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={`label-util text-ink-soft ${className}`}>{children}</span>
  );
}

/**
 * Accent button.
 *
 * Contrast note: #e4a4bd against white is 2.03:1 — below WCAG AA. Against the
 * brand ink (#262626) it is 7.45:1. So the accent fill always carries ink text,
 * never white, and deepens to #d98aa8 on hover with a soft blush glow.
 */
export function WhatsappButton({
  message,
  children,
  variant = "solid",
  className = "",
}: {
  message: string;
  children: React.ReactNode;
  variant?: "solid" | "outline";
  className?: string;
}) {
  const base =
    "group/btn inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-bold transition-all duration-1000 ease-lux cursor-pointer";

  const styles =
    variant === "solid"
      ? "bg-blush text-ink hover:bg-blush-deep hover:shadow-[0_0_0_1px_rgba(38,38,38,0.06),0_14px_40px_-8px_rgba(228,164,189,0.85)] hover:-translate-y-0.5"
      : "border border-ink/15 text-ink hover:border-ink/40 hover:bg-blush/25 hover:-translate-y-0.5";

  return (
    <a
      href={`https://wa.me/972527222651?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${styles} ${className}`}
    >
      <MessageCircle
        className="size-4 transition-transform duration-1000 ease-lux group-hover/btn:scale-110"
        strokeWidth={2}
        aria-hidden="true"
      />
      {children}
    </a>
  );
}

/** Section shell: consistent rhythm, heading block, and scroll-triggered reveal. */
export function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
  className = "",
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  intro?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`relative px-5 py-20 sm:px-8 md:py-28 lg:py-32 ${className}`}
    >
      <div className="mx-auto w-full max-w-6xl">
        {(eyebrow || title) && (
          <motion.header
            variants={staggerParent(0.08)}
            {...inViewOnce}
            className="mb-12 max-w-2xl md:mb-16"
          >
            {eyebrow && (
              <motion.div variants={fadeUp} className="mb-5">
                <Label>{eyebrow}</Label>
              </motion.div>
            )}
            {title && (
              <motion.h2
                variants={fadeUp}
                className="h-display text-[clamp(2.2rem,7vw,4.25rem)] text-ink"
              >
                {title}
              </motion.h2>
            )}
            {intro && (
              <motion.p
                variants={fadeUp}
                className="mt-6 text-base leading-relaxed text-ink-soft sm:text-lg"
              >
                {intro}
              </motion.p>
            )}
          </motion.header>
        )}
        {children}
      </div>
    </section>
  );
}

/** Small pill used for guest/bedroom tags. */
export function Tag({
  icon: Icon,
  children,
}: {
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  children: React.ReactNode;
}) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-cream/80 px-3 py-1.5 text-xs font-semibold text-ink-soft">
      <Icon className="size-3.5" strokeWidth={2} />
      {children}
    </span>
  );
}

export { EASE_LUX };
