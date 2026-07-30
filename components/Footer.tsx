"use client";

import { motion } from "framer-motion";
import { MapPin, Phone } from "lucide-react";
import { contact, navLinks, villas } from "@/lib/data";
import { fadeUp, inViewOnce, staggerParent } from "./motion";
import { Label, WhatsappButton } from "./ui";

export default function Footer() {
  return (
    <footer className="relative border-t border-ink/10 bg-cream/80 px-5 pt-20 pb-28 backdrop-blur-md sm:px-8 md:pb-20">
      <motion.div
        variants={staggerParent(0.09)}
        {...inViewOnce}
        className="mx-auto w-full max-w-6xl"
      >
        {/* Closing CTA */}
        <motion.div variants={fadeUp} className="mb-16 max-w-2xl">
          <Label>מוכנים לחופשה?</Label>
          <h2 className="h-display mt-5 text-[clamp(2rem,6vw,3.5rem)] text-ink">
            בואו נמצא לכם את התאריך.
          </h2>
          <WhatsappButton
            message="היי, אשמח לבדוק זמינות ומחירים בוילות של Nofesh to Paz"
            className="mt-8"
          >
            שליחת הודעה בוואטסאפ
          </WhatsappButton>
        </motion.div>

        {/* Columns */}
        <div className="grid gap-11 border-t border-ink/10 pt-14 sm:grid-cols-2 lg:grid-cols-4">
          <motion.div variants={fadeUp}>
            <span className="h-display text-xl text-ink">Nofesh to Paz</span>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              רשת וילות ופנטהאוזים מוקפדים באילת.
            </p>
          </motion.div>

          <motion.div variants={fadeUp}>
            <Label>ניווט</Label>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-6 items-center py-1 text-sm text-ink-soft transition-colors duration-1000 ease-lux hover:text-blush-text"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={fadeUp}>
            <Label>הנכסים</Label>
            <ul className="mt-5 space-y-3">
              {villas.map((v) => (
                <li
                  key={v.id}
                  className="flex items-start gap-2 text-sm text-ink-soft"
                >
                  {v.location ? (
                    <>
                      <MapPin
                        className="mt-0.5 size-3.5 shrink-0"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span>
                        {v.name} — {v.location}
                      </span>
                    </>
                  ) : (
                    <span>{v.name}</span>
                  )}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={fadeUp}>
            <Label>יצירת קשר</Label>
            <ul className="mt-5 space-y-3 text-sm text-ink-soft">
              <li>
                <a
                  href={contact.phoneHref}
                  className="inline-flex min-h-6 items-center gap-2 py-1 transition-colors duration-1000 ease-lux hover:text-blush-text"
                >
                  <Phone className="size-3.5" strokeWidth={2} aria-hidden="true" />
                  {contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${contact.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-6 items-center py-1 transition-colors duration-1000 ease-lux hover:text-blush-text"
                >
                  וואטסאפ · {contact.whatsappDisplay}
                </a>
              </li>
              <li className="pt-1 text-xs">איש קשר: {contact.hostName}</li>
            </ul>
          </motion.div>
        </div>

        <motion.p
          variants={fadeUp}
          className="mt-14 border-t border-ink/10 pt-8 text-xs text-ink-soft"
        >
          © {new Date().getFullYear()} Nofesh to Paz · כל הזכויות שמורות
        </motion.p>
      </motion.div>
    </footer>
  );
}
