"use client";

import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { contact, whatsappLink } from "@/lib/data";
import { EASE_LUX } from "./motion";

/** Persistent floating WhatsApp CTA — appears once the hero is behind you. */
export default function WhatsappFab() {
  const [visible, setVisible] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => setVisible(v > 420));

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={whatsappLink(
            "היי, אשמח לבדוק זמינות ומחירים בוילות של Nofesh to Paz",
          )}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, scale: 0.7, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.7, y: 24 }}
          transition={{ duration: 0.8, ease: EASE_LUX }}
          aria-label={`שליחת הודעה בוואטסאפ אל ${contact.whatsappDisplay}`}
          className="group fixed bottom-6 left-6 z-50 flex items-center gap-0 overflow-hidden rounded-full bg-blush px-4 py-4 text-ink shadow-[0_16px_44px_-12px_rgba(228,164,189,0.95)] transition-all duration-1000 ease-lux hover:bg-blush-deep hover:shadow-[0_20px_54px_-10px_rgba(217,138,168,1)] sm:bottom-8 sm:left-8"
        >
          <MessageCircle className="size-6 shrink-0" strokeWidth={2} aria-hidden="true" />
          <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-bold opacity-0 transition-all duration-1000 ease-lux group-hover:ms-2.5 group-hover:max-w-[12rem] group-hover:opacity-100">
            דברו איתנו
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
