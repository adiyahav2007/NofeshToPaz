"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Check,
  Clock,
  KeyRound,
  MapPin,
  TriangleAlert,
  Wifi,
} from "lucide-react";
import {
  contact,
  guestInfo,
  isPlaceholder,
  villasById,
  whatsappLink,
  type VillaId,
} from "@/lib/data";
import { fadeUp, staggerParent } from "./motion";
import { Label, WhatsappButton } from "./ui";

/** One row of the Quick Info Card. Flags values still awaiting real content. */
function InfoRow({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Wifi;
  label: string;
  value: string;
}) {
  const pending = isPlaceholder(value);
  return (
    <div className="flex items-start gap-4 border-b border-ink/8 py-5 last:border-0">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blush/35 text-ink">
        <Icon className="size-4.5" strokeWidth={1.75} aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <Label>{label}</Label>
        <p
          className={`mt-1.5 text-base font-bold break-words ${
            pending ? "text-ink-soft italic" : "text-ink"
          }`}
        >
          {value}
        </p>
      </div>
    </div>
  );
}

export default function WelcomePortal({ villaId }: { villaId: VillaId }) {
  const villa = villasById[villaId];
  const info = guestInfo[villaId];
  const other: VillaId = villaId === "lumina" ? "aura" : "lumina";

  const anyPending = Object.values(info).some(isPlaceholder);

  return (
    <main className="relative min-h-screen px-5 py-14 sm:px-8 sm:py-20">
      {/* Soft brand wash — no parallax here; this page is for reading, not selling */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-b from-sand via-cream to-sand"
      />

      <motion.div
        variants={staggerParent(0.1)}
        initial="hidden"
        animate="show"
        className="mx-auto w-full max-w-3xl"
      >
        {/* Header */}
        <motion.div variants={fadeUp} className="text-center">
          <Label>Nofesh to Paz · פורטל אורחים</Label>
          <h1 className="h-display mt-6 text-[clamp(2.4rem,8vw,4.5rem)] text-ink">
            ברוכים הבאים
            <span className="mt-2 block text-blush-text">{villa.name}</span>
          </h1>
          <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-ink-soft">
            שמחים לארח אתכם. כאן תמצאו את כל הפרטים החשובים לשהות שלכם — ואם
            צריך משהו, אנחנו במרחק הודעה.
          </p>
        </motion.div>

        {/* Hero plate */}
        <motion.div
          variants={fadeUp}
          className="relative mt-12 aspect-[16/9] overflow-hidden rounded-[2rem]"
        >
          <Image
            src={villa.images[0].src}
            alt={villa.images[0].alt}
            fill
            preload
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
          {villa.location && (
            <span className="absolute bottom-5 right-5 inline-flex items-center gap-1.5 rounded-full bg-cream/90 px-3.5 py-1.5 text-xs font-bold text-ink">
              <MapPin className="size-3.5" strokeWidth={2} aria-hidden="true" />
              {villa.location}
            </span>
          )}
        </motion.div>

        {/* Quick info */}
        <motion.section
          variants={fadeUp}
          aria-labelledby="quick-info"
          className="glass-panel mt-8 rounded-[2rem] p-7 sm:p-9"
        >
          <h2 id="quick-info" className="h-display text-2xl text-ink">
            מידע מהיר
          </h2>

          {anyPending && (
            <p className="mt-5 flex items-start gap-2.5 rounded-2xl border border-ink/10 bg-sand/70 p-4 text-xs leading-relaxed text-ink-soft">
              <TriangleAlert
                className="mt-0.5 size-4 shrink-0 text-blush-text"
                strokeWidth={2}
                aria-hidden="true"
              />
              <span>
                חלק מהפרטים עדיין לא הוזנו. ניתן להשלים אותם בקובץ{" "}
                <code className="rounded bg-cream px-1.5 py-0.5 font-mono text-[11px]">
                  lib/data.ts
                </code>{" "}
                תחת <code className="font-mono text-[11px]">guestInfo</code>.
              </span>
            </p>
          )}

          <div className="mt-4">
            <InfoRow icon={Wifi} label="רשת WiFi" value={info.wifiNetwork} />
            <InfoRow
              icon={KeyRound}
              label="סיסמת WiFi"
              value={info.wifiPassword}
            />
            <InfoRow icon={Clock} label="שעת כניסה" value={info.checkIn} />
          </div>
        </motion.section>

        {/* Amenities */}
        <motion.section
          variants={fadeUp}
          aria-labelledby="portal-amenities"
          className="glass-panel mt-6 rounded-[2rem] p-7 sm:p-9"
        >
          <h2 id="portal-amenities" className="h-display text-2xl text-ink">
            מה יש בנכס
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {villa.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-ink">
                <Check
                  className="mt-0.5 size-4 shrink-0 text-blush-text"
                  strokeWidth={2.5}
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          {villa.bathrooms && (
            <p className="mt-6 border-t border-ink/8 pt-5 text-xs text-ink-soft">
              {villa.bathrooms}
            </p>
          )}
        </motion.section>

        {/* Contact */}
        <motion.section
          variants={fadeUp}
          className="mt-6 rounded-[2rem] bg-ink p-8 text-center sm:p-11"
        >
          <Label className="text-cream/55">צריכים משהו?</Label>
          <h2 className="h-display mt-5 text-3xl text-cream sm:text-4xl">
            אנחנו כאן בשבילכם.
          </h2>
          <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-cream/70">
            {contact.hostName} זמין עבורכם לכל שאלה או בקשה במהלך השהות.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <WhatsappButton
              message={`היי ${contact.hostName}, אנחנו מתארחים ב${villa.name} וזקוקים לעזרה`}
            >
              יצירת קשר עם המארח
            </WhatsappButton>
            <a
              href={contact.phoneHref}
              className="inline-flex cursor-pointer items-center justify-center rounded-full border border-cream/25 px-7 py-3.5 text-sm font-bold text-cream transition-all duration-1000 ease-lux hover:-translate-y-0.5 hover:bg-cream hover:text-ink"
            >
              חיוג · {contact.phone}
            </a>
          </div>
        </motion.section>

        {/* Footer nav */}
        <motion.div
          variants={fadeUp}
          className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs text-ink-soft"
        >
          <Link
            href={`/welcome?villa=${other}`}
            className="transition-colors duration-1000 ease-lux hover:text-blush-text"
          >
            מתארחים ב{villasById[other].name}? לחצו כאן
          </Link>
          <Link
            href="/"
            className="transition-colors duration-1000 ease-lux hover:text-blush-text"
          >
            חזרה לאתר
          </Link>
        </motion.div>
      </motion.div>
    </main>
  );
}
