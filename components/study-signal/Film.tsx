"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/lib/scroll/useReducedMotion";

/**
 * One clip of the device on black.
 *
 * It plays when it is on screen and stops when it is not. Under reduced
 * motion there is no clip at all, only the still that shows where the clip
 * ends up. Before the client has said which, the clip's own first frame is
 * shown, so nothing jumps when the video takes over.
 *
 * The renders are 16:9 with the device in the middle. On a phone the frame
 * is cropped to a square around it, or the device would be thumbnail-sized.
 */
export function Film({
  src,
  poster,
  still,
  alt,
  loop = false,
  frame = "aspect-[4/3] md:aspect-video",
  fit = "object-cover",
  className = "",
  style,
}: {
  src: string;
  poster: string;
  /** What reduced motion shows instead. */
  still: string;
  alt: string;
  loop?: boolean;
  /** The shape of the stage. The clip fills it, cropped around the device. */
  frame?: string;
  /** How the clip sits in the stage. */
  fit?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const reduced = useReducedMotion();
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = video.current;
    if (reduced !== false || !el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (el.ended) el.currentTime = 0;
          el.play().catch(() => {});
        } else {
          el.pause();
        }
      },
      { threshold: 0.45 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  return (
    <div
      className={`ss-film relative overflow-hidden ${frame} ${className}`}
      style={style}
    >
      {reduced === false ? (
        <video
          ref={video}
          src={src}
          poster={poster}
          muted
          playsInline
          loop={loop}
          preload="metadata"
          aria-label={alt}
          className={`absolute inset-0 h-full w-full ${fit}`}
        />
      ) : (
        <Image
          src={reduced ? still : poster}
          alt={alt}
          fill
          sizes="100vw"
          className={fit}
        />
      )}
    </div>
  );
}
