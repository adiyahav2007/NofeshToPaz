"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion, useScroll } from "framer-motion";

/**
 * Fixed background video that is *scrubbed by scroll* — it never plays on its
 * own. Scroll progress (0→1) maps to the video timeline, so the footage only
 * advances while the reader moves, forward or back.
 *
 * Used on the hidden /welcome portal only; the public site keeps its parallax
 * still image.
 *
 * Implementation notes:
 *  - The seek target is eased toward with a lerp inside one rAF loop rather
 *    than assigning currentTime straight from the scroll handler. Direct
 *    assignment fires far more seeks than a decoder can service and looks
 *    stuttery, especially on mobile.
 *  - iOS will not honour programmatic seeking until a muted, playsInline video
 *    has been kicked once, so it gets a silent play/pause on mount.
 *  - Reduced-motion users get a static frame and no rAF loop at all.
 */
export default function ScrollVideoBackground({
  src,
  poster,
}: {
  src: string;
  poster?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const targetTime = useRef(0);
  const shownTime = useRef(0);
  const rafId = useRef<number | null>(null);

  const [duration, setDuration] = useState(0);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  // Read duration once metadata lands, and prime the decoder for iOS.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onMeta = () => {
      if (Number.isFinite(video.duration) && video.duration > 0) {
        setDuration(video.duration);
      }
    };

    if (video.readyState >= 1) onMeta();
    video.addEventListener("loadedmetadata", onMeta);

    // Muted + playsInline means this resolves silently; the pause lands on the
    // next tick so nothing is ever visibly "playing".
    video
      .play()
      .then(() => video.pause())
      .catch(() => {
        /* Autoplay policy blocked the prime — seeking still works on desktop. */
      });

    return () => video.removeEventListener("loadedmetadata", onMeta);
  }, []);

  // Drive currentTime from scroll progress.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !duration || reduceMotion) return;

    const unsubscribe = scrollYProgress.on("change", (p) => {
      // Clamp just inside the end; seeking to exactly duration can blank the
      // frame in some browsers.
      targetTime.current = Math.min(Math.max(p, 0), 0.999) * duration;
    });

    const tick = () => {
      const delta = targetTime.current - shownTime.current;

      if (Math.abs(delta) > 0.004) {
        shownTime.current += delta * 0.12;
        if (video.seeking === false) {
          try {
            video.currentTime = shownTime.current;
          } catch {
            /* Seek raced a reload — the next frame retries. */
          }
        }
      }

      rafId.current = requestAnimationFrame(tick);
    };

    rafId.current = requestAnimationFrame(tick);

    return () => {
      unsubscribe();
      if (rafId.current !== null) cancelAnimationFrame(rafId.current);
    };
  }, [duration, reduceMotion, scrollYProgress]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-cream"
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        tabIndex={-1}
        className="size-full object-cover"
      />

      {/* Light base scrim — enough to key the footage to the brand cream
          without hiding it. */}
      <div className="absolute inset-0 bg-cream/45" />

      {/* Banded veil. Loose text sits at the very top (the display heading and
          intro) and the very bottom (the nav links); everything between is
          inside glass panels that carry their own opacity. So the veil is
          heavy at both ends and nearly clear through the middle, which is
          where the video actually shows. Combined with the base, the ends
          reach ~0.92 while the middle stays around 0.59. */}
      <div className="absolute inset-0 bg-gradient-to-b from-cream/75 via-cream/20 to-cream/75" />
    </div>
  );
}
