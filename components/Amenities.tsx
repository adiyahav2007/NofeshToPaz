"use client";

import { motion } from "framer-motion";
import {
  BedDouble,
  ChefHat,
  Sparkles,
  Star,
  Waves,
  type LucideIcon,
} from "lucide-react";
import { amenities, type Amenity } from "@/lib/data";
import { inViewOnce, riseIn, staggerParent } from "./motion";
import { Section } from "./ui";

const ICONS: Record<Amenity["icon"], LucideIcon> = {
  kitchen: ChefHat,
  bed: BedDouble,
  pool: Waves,
  extras: Sparkles,
  shabbat: Star,
};

export default function Amenities() {
  return (
    <Section
      id="amenities"
      eyebrow="מה יש בנכס"
      title="הכול כבר מחכה לכם בפנים."
      intro="מטבח מאובזר קומפלט, חדרי שינה מרווחים, בריכה פרטית מחוממת וכל מה שהופך חופשה לחוויה."
      className="bg-sand/45"
    >
      <motion.div
        variants={staggerParent(0.1)}
        {...inViewOnce}
        className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {amenities.map((group) => {
          const Icon = ICONS[group.icon];
          return (
            <motion.div
              key={group.title}
              variants={riseIn}
              className="group glass-panel rounded-[1.75rem] p-7 transition-all duration-1000 ease-lux hover:-translate-y-1.5 hover:shadow-[0_26px_60px_-28px_rgba(38,38,38,0.4)]"
            >
              <span className="flex size-12 items-center justify-center rounded-2xl bg-blush/35 text-ink transition-colors duration-1000 ease-lux group-hover:bg-blush">
                <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
              </span>

              <h3 className="h-display mt-6 text-2xl text-ink">{group.title}</h3>

              <ul className="mt-5 space-y-2.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-soft"
                  >
                    <span
                      className="mt-[0.55rem] block size-1 shrink-0 rounded-full bg-blush-deep"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </motion.div>
    </Section>
  );
}
