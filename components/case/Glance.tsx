"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export type GlanceItem = {
  src: string;
  alt: string;
  /** A few words under the picture: what it is, nothing more. */
  label: string;
  /** Show a detail rather than the whole picture: the point to look at, as
   *  fractions of its width and height, and how far in. For screens, which
   *  are all 16:10. */
  focus?: [x: number, y: number, zoom: number];
  /** For a film (`src` ends in .mp4): the still shown before it plays. */
  poster?: string;
  /** A scan of white paper: dimmed a little, as elsewhere on the site. */
  paper?: boolean;
};

/** Width over height of the screens a `focus` is used on. */
const RATIO = 1.6;

/**
 * The case study in pictures, straight under its three-line brief, for the
 * visitor who will not read: one large view and two smaller ones beside it,
 * and, where a project gives five, two more below at different sizes. No
 * explanation, only a label each. The written case studies give three, and
 * none of them repeats the cover or a picture from the body.
 *
 * The pictures are simply there: nothing flies in. Each answers the pointer
 * with a slight lift and that is all the motion it has.
 *
 * The order of `items` is the layout: the first is the large one, the next
 * two stack beside it, the fourth is wide and the fifth narrow.
 */
export function Glance({ items, className = "" }: { items: GlanceItem[]; className?: string }) {
  const [lead, a, b, wide, narrow] = items;
  return (
    <div className={`grid gap-3 md:grid-cols-12 md:gap-4 ${className}`}>
      {lead && <Tile item={lead} className="aspect-[16/10] md:col-span-8" sizes="(max-width: 767px) 100vw, 680px" />}
      {(a || b) && (
        <div className="grid grid-cols-2 gap-3 md:col-span-4 md:grid-cols-1 md:grid-rows-2 md:gap-4">
          {a && <Tile item={a} className="aspect-[16/10] md:aspect-auto" sizes="(max-width: 767px) 50vw, 340px" />}
          {b && <Tile item={b} className="aspect-[16/10] md:aspect-auto" sizes="(max-width: 767px) 50vw, 340px" />}
        </div>
      )}
      {narrow && <Tile item={narrow} className="aspect-[16/10] md:col-span-5 md:aspect-auto" sizes="(max-width: 767px) 100vw, 420px" />}
      {wide && <Tile item={wide} className="aspect-[16/10] md:col-span-7" sizes="(max-width: 767px) 100vw, 600px" />}
    </div>
  );
}

function Tile({ item, className, sizes }: { item: GlanceItem; className: string; sizes: string }) {
  const film = item.src.endsWith(".mp4");
  const label = (
    <figcaption className="absolute bottom-2.5 left-2.5 rounded-full bg-black/70 px-3 py-1 text-[0.75rem] tracking-[-0.01em] text-white backdrop-blur">
      {item.label}
    </figcaption>
  );
  const frame = `relative m-0 transition-[scale] duration-500 ease-[var(--ease-out-soft)] hover:scale-[1.015] motion-reduce:transition-none min-h-0 overflow-hidden rounded-2xl bg-void-lift ring-1 ring-white/10 ${className}`;

  if (item.focus) {
    // A detail: the picture laid out larger than the tile and slid so its
    // focus is in the middle, but never so far that an edge shows. Written
    // in the tile's own units (cqw, cqh), so it holds at any tile shape.
    const [x, y, zoom] = item.focus;
    const w = `${zoom * 100}cqw`;
    const h = `${(zoom * 100) / RATIO}cqw`;
    return (
      <figure className={frame} style={{ containerType: "size" }}>
        <div
          className="absolute"
          style={{
            width: w,
            height: h,
            left: `clamp(100cqw - ${w}, 50cqw - ${x} * ${w}, 0px)`,
            top: `clamp(100cqh - ${h}, 50cqh - ${y} * ${h}, 0px)`,
          }}
        >
          <Image
            src={item.src}
            alt={item.alt}
            fill
            sizes={`${Math.round(zoom * 640)}px`}
            className={item.paper ? "brightness-90" : ""}
          />
        </div>
        {label}
      </figure>
    );
  }

  return (
    <figure className={frame}>
      {film ? (
        <Loop src={item.src} poster={item.poster} label={item.alt} />
      ) : (
        <Image
          src={item.src}
          alt={item.alt}
          fill
          sizes={sizes}
          className={`object-cover ${item.paper ? "brightness-90" : ""}`}
        />
      )}
      {label}
    </figure>
  );
}

/** A short silent film that plays while it is on screen, and never under
 *  reduced motion, where its poster stands in. */
function Loop({ src, poster, label }: { src: string; poster?: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);
  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      aria-label={label}
      muted
      loop
      playsInline
      preload="none"
      className="absolute inset-0 h-full w-full object-cover"
    />
  );
}
