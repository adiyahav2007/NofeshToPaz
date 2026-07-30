"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { faq } from "@/lib/data";
import { EASE_LUX, fadeUp, inViewOnce, staggerParent } from "./motion";
import { Section } from "./ui";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Section
      id="faq"
      eyebrow="שאלות נפוצות"
      title="כל מה שרציתם לדעת."
      intro="לא מצאתם תשובה? שלחו הודעה בוואטסאפ ונחזור אליכם."
      className="bg-sand/45"
    >
      <motion.div
        variants={staggerParent(0.07)}
        {...inViewOnce}
        className="mx-auto max-w-3xl"
      >
        {faq.map((item, i) => {
          const isOpen = open === i;
          return (
            <motion.div
              key={item.q}
              variants={fadeUp}
              className="border-b border-ink/10"
            >
              <h3>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  className="group flex w-full cursor-pointer items-center justify-between gap-5 py-6 text-right"
                >
                  <span
                    className={`text-base font-bold transition-colors duration-1000 ease-lux sm:text-lg ${
                      isOpen ? "text-blush-text" : "text-ink group-hover:text-blush-text"
                    }`}
                  >
                    {item.q}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.8, ease: EASE_LUX }}
                    className={`flex size-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-1000 ease-lux ${
                      isOpen
                        ? "border-blush-deep bg-blush text-ink"
                        : "border-ink/15 text-ink group-hover:border-blush-deep group-hover:bg-blush/30"
                    }`}
                  >
                    <Plus className="size-4" strokeWidth={2.5} aria-hidden="true" />
                  </motion.span>
                </button>
              </h3>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`faq-panel-${i}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.7, ease: EASE_LUX }}
                    className="overflow-hidden"
                  >
                    <p className="pb-7 text-sm leading-relaxed text-ink-soft sm:text-base">
                      {item.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </motion.div>
    </Section>
  );
}
