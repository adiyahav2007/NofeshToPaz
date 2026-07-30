"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { BedDouble, Check, MapPin, Users } from "lucide-react";
import { villas } from "@/lib/data";
import { inViewOnce, riseIn, staggerParent } from "./motion";
import { Label, Section, Tag, WhatsappButton } from "./ui";

export default function Properties() {
  return (
    <Section
      id="villas"
      eyebrow="הנכסים שלנו"
      title="פנטהאוזים. אותה רמת גימור."
      intro="כל נכס מוקפד עד הפרט האחרון — בריכה פרטית מחוממת, נוף פתוח לים ולהרי אילת, ומרחב שכולו שלכם בלבד."
    >
      <motion.div
        variants={staggerParent(0.16)}
        {...inViewOnce}
        className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-7 lg:gap-9"
      >
        {villas.map((villa) => (
          <motion.article
            key={villa.id}
            variants={riseIn}
            className="group glass-panel flex flex-col overflow-hidden rounded-[2rem] transition-shadow duration-1000 ease-lux hover:shadow-[0_30px_70px_-30px_rgba(38,38,38,0.42)]"
          >
            {/* Media */}
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={villa.images[0].src}
                alt={villa.images[0].alt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="media-reveal object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" />

              <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 p-6">
                <div>
                  <Label className="text-cream/75">{villa.tagline}</Label>
                  <h3 className="h-display mt-2.5 text-3xl text-cream sm:text-[2.1rem]">
                    {villa.name}
                  </h3>
                </div>
                {villa.floor && (
                  <span className="rounded-full bg-cream/90 px-3 py-1 text-xs font-bold text-ink">
                    {villa.floor}
                  </span>
                )}
              </div>
            </div>

            {/* Body */}
            <div className="flex flex-1 flex-col p-7 sm:p-8">
              <div className="flex flex-wrap gap-2">
                <Tag icon={Users}>עד {villa.guests} אורחים</Tag>
                <Tag icon={BedDouble}>{villa.bedrooms} חדרי שינה</Tag>
                {villa.location && <Tag icon={MapPin}>{villa.location}</Tag>}
              </div>

              <p className="mt-6 text-sm leading-relaxed text-ink-soft sm:text-base">
                {villa.description}
              </p>

              <ul className="mt-7 grid gap-2.5">
                {villa.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-ink"
                  >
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

              <div className="mt-auto pt-7">
                <WhatsappButton
                  message={`היי, אשמח לבדוק זמינות ומחירים ב${villa.name}`}
                  className="w-full"
                >
                  בדיקת זמינות ב{villa.name}
                </WhatsappButton>
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </Section>
  );
}
