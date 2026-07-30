"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { heroImage } from "@/lib/data";

/**
 * Fixed "living" backdrop behind all page content.
 *
 * Two scroll-driven behaviours run together:
 *  1. The plate translates upward slowly (parallax depth against the content).
 *  2. A cream scrim ramps from light to near-opaque, so foreground text keeps
 *     full contrast once the reader leaves the hero. This is what guarantees
 *     the AA text contrast the brief asks for.
 */
export default function ParallaxBackground() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  // Drift the image over the full page scroll.
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.08, 1.16]);

  // Scrim: readable over the hero, then effectively solid for body copy.
  const scrimOpacity = useTransform(
    scrollYProgress,
    [0, 0.12, 0.32, 1],
    [0.42, 0.6, 0.94, 0.97],
  );

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-cream"
    >
      <motion.div
        className="absolute inset-0"
        style={reduceMotion ? undefined : { y, scale }}
      >
        <Image
          src={heroImage.src}
          alt=""
          fill
          preload
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>

      {/* Scroll-reactive cream scrim */}
      <motion.div
        className="absolute inset-0 bg-cream"
        style={reduceMotion ? { opacity: 0.94 } : { opacity: scrimOpacity }}
      />

      {/* Static vignette: anchors the hero copy without dimming the whole plate */}
      <div className="absolute inset-0 bg-gradient-to-b from-cream/70 via-transparent to-cream" />
    </div>
  );
}
