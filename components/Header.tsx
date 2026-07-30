"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/lib/data";
import { EASE_LUX } from "./motion";
import { WhatsappButton } from "./ui";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 24));

  // Lock body scroll while the mobile sheet is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Escape closes the sheet.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: EASE_LUX, delay: 0.15 }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-1000 ease-lux ${
          scrolled ? "glass shadow-[0_1px_30px_-12px_rgba(38,38,38,0.28)]" : ""
        }`}
      >
        <nav
          aria-label="ניווט ראשי"
          className="mx-auto flex h-20 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8"
        >
          {/* Wordmark */}
          <a
            href="#top"
            className="group flex shrink-0 flex-col leading-none"
            aria-label="Nofesh to Paz — לראש הדף"
          >
            <span className="h-display text-xl text-ink sm:text-[1.4rem]">
              Nofesh to Paz
            </span>
            <span className="label-util mt-1.5 text-ink-soft transition-colors duration-1000 ease-lux group-hover:text-blush-text">
              EILAT · ISRAEL
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-9 lg:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="group relative text-sm font-semibold text-ink transition-colors duration-1000 ease-lux hover:text-blush-text"
                >
                  {link.label}
                  <span className="absolute -bottom-1.5 right-0 block h-px w-0 bg-blush-deep transition-all duration-1000 ease-lux group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <WhatsappButton
              message="היי, אשמח לבדוק זמינות ומחירים בוילות של Nofesh to Paz"
              className="hidden sm:inline-flex"
            >
              דברו איתנו
            </WhatsappButton>

            {/* Mobile toggle */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "סגירת התפריט" : "פתיחת התפריט"}
              className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-ink/10 text-ink transition-colors duration-1000 ease-lux hover:bg-blush/30 lg:hidden"
            >
              {open ? (
                <X className="size-5" strokeWidth={2} />
              ) : (
                <Menu className="size-5" strokeWidth={2} />
              )}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile sheet */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE_LUX }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-ink/25 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ y: -24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -24, opacity: 0 }}
              transition={{ duration: 0.8, ease: EASE_LUX }}
              className="glass-panel absolute inset-x-4 top-24 rounded-3xl p-7"
            >
              <ul className="flex flex-col gap-1">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.8,
                      ease: EASE_LUX,
                      delay: 0.06 * i + 0.1,
                    }}
                  >
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="block border-b border-ink/5 py-4 text-lg font-bold text-ink transition-colors duration-1000 ease-lux hover:text-blush-text"
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <WhatsappButton
                message="היי, אשמח לבדוק זמינות ומחירים בוילות של Nofesh to Paz"
                className="mt-7 w-full"
              >
                דברו איתנו בוואטסאפ
              </WhatsappButton>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
