"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { villas, type VillaId } from "@/lib/data";
import { EASE_LUX, inViewOnce, staggerParent } from "./motion";
import { Section } from "./ui";

type Filter = "all" | VillaId;

const TABS: { id: Filter; label: string }[] = [
  { id: "all", label: "הכול" },
  { id: "lumina", label: "לומינה" },
  { id: "aura", label: "אאורה" },
];

type Shot = { src: string; alt: string; villa: VillaId; villaName: string };

const ALL_SHOTS: Shot[] = villas.flatMap((v) =>
  v.images.map((img) => ({
    src: img.src,
    alt: img.alt,
    villa: v.id,
    villaName: v.name,
  })),
);

export default function Gallery() {
  const [filter, setFilter] = useState<Filter>("all");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const shots = useMemo(
    () => (filter === "all" ? ALL_SHOTS : ALL_SHOTS.filter((s) => s.villa === filter)),
    [filter],
  );

  const close = useCallback(() => setLightbox(null), []);
  const step = useCallback(
    (dir: 1 | -1) =>
      setLightbox((i) =>
        i === null ? i : (i + dir + shots.length) % shots.length,
      ),
    [shots.length],
  );

  // Keyboard control for the lightbox. In RTL the arrow keys are mirrored so
  // ArrowLeft advances forward, matching the visual reading direction.
  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") step(1);
      if (e.key === "ArrowRight") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox, close, step]);

  const active = lightbox === null ? null : shots[lightbox];

  return (
    <Section
      id="gallery"
      eyebrow="גלריה"
      title="הצצה פנימה."
      intro="כל התמונות צולמו בנכסים עצמם. לחצו על תמונה לצפייה במסך מלא."
    >
      {/* Filter tabs */}
      <div
        role="tablist"
        aria-label="סינון גלריה לפי נכס"
        className="mb-10 flex flex-wrap gap-2.5"
      >
        {TABS.map((tab) => {
          const selected = filter === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              type="button"
              aria-selected={selected}
              onClick={() => {
                setFilter(tab.id);
                setLightbox(null);
              }}
              className={`relative min-h-11 cursor-pointer rounded-full px-6 py-3 text-sm font-bold transition-colors duration-1000 ease-lux ${
                selected
                  ? "text-ink"
                  : "text-ink-soft hover:text-ink"
              }`}
            >
              {selected && (
                <motion.span
                  layoutId="gallery-tab"
                  transition={{ duration: 0.7, ease: EASE_LUX }}
                  className="absolute inset-0 rounded-full bg-blush"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Masonry-ish grid */}
      <motion.div
        variants={staggerParent(0.06)}
        {...inViewOnce}
        className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {shots.map((shot, i) => (
            <motion.button
              key={shot.src}
              type="button"
              layout
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.7, ease: EASE_LUX }}
              onClick={() => setLightbox(i)}
              aria-label={`הגדלת תמונה: ${shot.alt}`}
              className={`group relative cursor-pointer overflow-hidden rounded-2xl ${
                i % 5 === 0 ? "row-span-2 aspect-[3/4]" : "aspect-[4/3]"
              }`}
            >
              <Image
                src={shot.src}
                alt={shot.alt}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 380px"
                className="media-reveal object-cover"
              />
              <span className="pointer-events-none absolute inset-0 bg-ink/0 transition-colors duration-1000 ease-lux group-hover:bg-ink/10" />
              <span className="label-util pointer-events-none absolute bottom-3 right-3 text-cream opacity-0 transition-opacity duration-1000 ease-lux group-hover:opacity-100">
                {shot.villaName}
              </span>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE_LUX }}
            role="dialog"
            aria-modal="true"
            aria-label={active.alt}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/92 p-4 backdrop-blur-md"
            onClick={close}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.8, ease: EASE_LUX }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[85vh] w-full max-w-5xl"
            >
              <div className="relative aspect-[3/2] w-full overflow-hidden rounded-2xl">
                <Image
                  src={active.src}
                  alt={active.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  className="object-contain"
                />
              </div>
              <p className="mt-4 text-center text-sm text-cream/75">
                {active.alt}
              </p>
            </motion.div>

            {/* Controls */}
            <button
              type="button"
              onClick={close}
              aria-label="סגירת התצוגה"
              className="absolute top-5 left-5 flex size-12 cursor-pointer items-center justify-center rounded-full border border-cream/20 text-cream transition-colors duration-1000 ease-lux hover:bg-cream hover:text-ink"
            >
              <X className="size-5" strokeWidth={2} />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                step(1);
              }}
              aria-label="התמונה הבאה"
              className="absolute left-4 top-1/2 flex size-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-cream/20 text-cream transition-colors duration-1000 ease-lux hover:bg-cream hover:text-ink sm:left-7"
            >
              <ChevronLeft className="size-6" strokeWidth={2} />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                step(-1);
              }}
              aria-label="התמונה הקודמת"
              className="absolute right-4 top-1/2 flex size-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-cream/20 text-cream transition-colors duration-1000 ease-lux hover:bg-cream hover:text-ink sm:right-7"
            >
              <ChevronRight className="size-6" strokeWidth={2} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
