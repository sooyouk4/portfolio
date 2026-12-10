"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useIsNarrow, useReducedMotion } from "@/lib/scroll/useReducedMotion";

export type Beat = {
  title: string;
  body: string;
  /** A ring colour token, e.g. "var(--ss-break)". */
  accent?: string;
  /** Shown beside this beat when there is no film. */
  still?: { src: string; alt: string };
};

/**
 * A clip the scroll position plays.
 *
 * The section is taller than the screen and its stage sticks, so scrolling
 * through it moves the clip's playhead instead of the page. The clips were
 * encoded with a keyframe every eight frames for this, which is what makes
 * seeking land quickly in both directions.
 *
 * The playhead eases toward where the scroll says it should be rather than
 * snapping to it: a wheel tick is a jump, and the device should not jump.
 *
 * Three other states, each complete on its own:
 *  - reduced motion, or not yet known: no film, the beats laid out with stills
 *  - a phone: the clip plays through on its own, the beats listed under it
 *  - the clip fails to load: the poster stays, the beats still change
 */
export function ScrubFilm({
  src,
  poster,
  alt,
  beats,
  eyebrow,
  title,
  screens = 3.4,
}: {
  src: string;
  poster: string;
  alt: string;
  beats: Beat[];
  eyebrow: string;
  title: string;
  /** How many screens of scrolling the clip is spread over. */
  screens?: number;
}) {
  const reduced = useReducedMotion();
  const narrow = useIsNarrow(767);
  const pinned = reduced === false && narrow === false;

  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [beat, setBeat] = useState(0);

  // Pinned: scroll drives the playhead.
  useEffect(() => {
    const el = root.current;
    const v = video.current;
    if (!pinned || !el || !v) return;

    let target = 0;
    let shown = 0;
    let frame = 0;
    let near = false;

    const measure = () => {
      const rect = el.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      target = Math.min(1, Math.max(0, -rect.top / Math.max(1, travel)));
      near = rect.top < window.innerHeight * 1.5 && rect.bottom > -window.innerHeight * 0.5;
      // Start pulling the whole clip down once it is nearly on screen.
      if (near && v.preload !== "auto") {
        v.preload = "auto";
        v.load();
      }
    };

    const tick = () => {
      frame = requestAnimationFrame(tick);
      if (!near) return;
      shown += (target - shown) * 0.14;
      if (Math.abs(target - shown) < 0.0005) shown = target;

      // The last beat gets the final stretch of the clip to itself.
      const index = Math.min(beats.length - 1, Math.floor(shown * beats.length * 0.999));
      setBeat((was) => (was === index ? was : index));

      const duration = v.duration;
      if (!duration || v.seeking) return;
      const time = shown * (duration - 0.08);
      if (Math.abs(v.currentTime - time) > 0.03) v.currentTime = time;
    };

    measure();
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [pinned, beats.length]);

  // Phone: the clip plays by itself while it is on screen.
  useEffect(() => {
    const v = video.current;
    if (reduced !== false || narrow !== true || !v) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.45 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [reduced, narrow]);

  const heading = (
    <>
      <p className="ss-eyebrow">{eyebrow}</p>
      <h2 className="ss-h max-w-[16ch]">{title}</h2>
    </>
  );

  // No film: the beats, in order, each with its still.
  if (reduced !== false) {
    return (
      <section className="ss-section">
        {heading}
        <ol className="mt-14 grid gap-12 md:mt-20 md:gap-16">
          {beats.map((b) => (
            <li
              key={b.title}
              style={{ "--ss-accent": b.accent } as React.CSSProperties}
              className="grid items-center gap-6 md:grid-cols-2 md:gap-12"
            >
              {b.still && (
                <div className="ss-film relative aspect-video overflow-hidden">
                  <Image
                    src={b.still.src}
                    alt={b.still.alt}
                    fill
                    sizes="(max-width: 767px) 100vw, 32rem"
                    className="object-cover"
                  />
                </div>
              )}
              <div>
                <h3 className="ss-accent text-[clamp(1.375rem,3vw,2rem)] tracking-[-0.03em]">
                  {b.title}
                </h3>
                <p className="mt-2 max-w-[28rem] text-mist-dim">{b.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    );
  }

  if (!pinned) {
    return (
      <section
        className="py-28"
        style={{ "--ss-accent": beats[beats.length - 1].accent } as React.CSSProperties}
      >
        <div className="px-6">{heading}</div>
        <div className="ss-film relative mt-10 aspect-[4/3] overflow-hidden">
          <video
            ref={video}
            src={src}
            poster={poster}
            muted
            playsInline
            loop
            preload="metadata"
            aria-label={alt}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
        <ol className="mt-10 grid gap-8 px-6">
          {beats.map((b) => (
            <li key={b.title} style={{ "--ss-accent": b.accent } as React.CSSProperties}>
              <h3 className="ss-accent text-[1.5rem] tracking-[-0.02em]">{b.title}</h3>
              <p className="mt-1 text-mist-dim">{b.body}</p>
            </li>
          ))}
        </ol>
      </section>
    );
  }

  return (
    <section
      ref={root}
      className="relative"
      style={
        {
          height: `${screens * 100}svh`,
          "--ss-accent": beats[beat].accent,
        } as React.CSSProperties
      }
    >
      <div className="sticky top-0 flex h-svh flex-col overflow-hidden">
        <div className="mx-auto w-full max-w-[64rem] px-6 pt-20">{heading}</div>

        <div className="relative my-5 min-h-0 flex-1 md:my-7">
          <video
            ref={video}
            src={src}
            poster={poster}
            muted
            playsInline
            preload="metadata"
            aria-label={alt}
            className="ss-film absolute inset-0 mx-auto aspect-video h-full max-w-full object-contain"
          />
        </div>

        <div className="relative mx-auto h-44 w-full max-w-[64rem] px-6" aria-live="polite">
          {beats.map((b, i) => (
            <div
              key={b.title}
              aria-hidden={i !== beat}
              className="absolute inset-x-6 top-0 transition-[opacity,transform] duration-[var(--dur-slow)] ease-[var(--ease-out-soft)]"
              style={{
                opacity: i === beat ? 1 : 0,
                transform: `translateY(${i === beat ? 0 : i < beat ? -10 : 10}px)`,
              }}
            >
              <h3 className="ss-accent text-[clamp(1.375rem,3vw,2rem)] tracking-[-0.03em]">
                {b.title}
              </h3>
              <p className="mt-2 max-w-[32rem] text-mist-dim">{b.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
