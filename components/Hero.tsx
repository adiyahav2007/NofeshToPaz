"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { EASE_LUX, fadeUp, staggerParent } from "./motion";
import { Label, WhatsappButton } from "./ui";

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  // Hero copy lifts and dissolves as the reader moves into the page.
  const copyY = useTransform(scrollYProgress, [0, 0.18], [0, -70]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.13], [1, 0]);

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center justify-center px-5 pt-28 pb-24 sm:px-8"
    >
      <motion.div
        style={reduceMotion ? undefined : { y: copyY, opacity: copyOpacity }}
        className="mx-auto w-full max-w-4xl text-center"
      >
        <motion.div
          variants={staggerParent(0.13, 0.3)}
          initial="hidden"
          animate="show"
        >
          <motion.div variants={fadeUp} className="mb-8">
            {/* Scaled up from the 10px utility default at the owner's request.
                Tracking stays 0.4em so it grows proportionally. */}
            <Label className="text-[13px] text-ink/70 sm:text-[15px] lg:text-[17px]">
              רשת וילות יוקרה · אילת
            </Label>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="h-display mx-auto max-w-3xl text-[clamp(2.6rem,9vw,6rem)] text-ink"
          >
            חופשה יוקרתית באילת
            <span className="mt-2 block text-blush-text">
              בדיוק כמו שחלמתם.
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-8 max-w-xl text-base leading-relaxed font-medium text-ink/80 sm:text-lg"
          >
            רשת וילות ופנטהאוזים מוקפדים מבית Nofesh to Paz.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-11 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4"
          >
            <a
              href="#villas"
              className="group inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full bg-ink px-8 py-3.5 text-sm font-bold text-cream transition-all duration-1000 ease-lux hover:-translate-y-0.5 hover:bg-blush hover:text-ink hover:shadow-[0_14px_40px_-8px_rgba(228,164,189,0.9)]"
            >
              לצפייה בנכסים
              <ArrowDown
                className="size-4 transition-transform duration-1000 ease-lux group-hover:translate-y-1"
                strokeWidth={2}
                aria-hidden="true"
              />
            </a>
            <WhatsappButton
              variant="outline"
              message="היי, אשמח לבדוק זמינות ומחירים בוילות של Nofesh to Paz"
            >
              בדיקת זמינות
            </WhatsappButton>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, ease: EASE_LUX, delay: 1.4 }}
        className="absolute inset-x-0 bottom-9 flex justify-center"
        aria-hidden="true"
      >
        <motion.div
          animate={reduceMotion ? undefined : { y: [0, 9, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2.5"
        >
          <span className="label-util text-ink/45">גללו</span>
          <span className="block h-11 w-px bg-gradient-to-b from-ink/35 to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
}
