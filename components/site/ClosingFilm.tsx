"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Light passing over the empty sphere, laid exactly over the still.
 *
 * The still is always there, so nothing is missing before the film arrives,
 * under reduced motion, or if it never plays. The film is fetched only when
 * the closing screen is near, plays while it is on screen, and loops: its
 * last frame is its first.
 */
export function ClosingFilm() {
  const video = useRef<HTMLVideoElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const v = video.current;
    if (!v || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.2 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={video}
      src="/machine/sphere-light.mp4"
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      onPlaying={() => setShown(true)}
      style={{ maxWidth: "none", opacity: shown ? 1 : 0 }}
      className="absolute inset-0 h-full w-full object-cover transition-opacity duration-[var(--dur-slow)] ease-[var(--ease-out-soft)]"
    />
  );
}
