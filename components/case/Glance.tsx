"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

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
 * visitor who will not read. One picture at a time at the full width of the
 * page, the next showing at the right edge, moved through sideways: by
 * swiping, by the dots, or by itself every few seconds until the visitor
 * touches it. No explanation, only a label each.
 *
 * The track is a native scroller with snap points, so a trackpad, a finger
 * and the keyboard all work without any code here; the code only reads where
 * it is and moves it on a timer.
 */
const EVERY = 4500;

export function Glance({ items, className = "" }: { items: GlanceItem[]; className?: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(false);
  const seen = useRef(false);

  const go = (i: number) => {
    const el = track.current;
    const card = el?.children[i] as HTMLElement | undefined;
    const first = el?.children[0] as HTMLElement | undefined;
    if (!el || !card || !first) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: card.offsetLeft - first.offsetLeft, behavior: reduced ? "auto" : "smooth" });
  };

  // Which picture is at the front, read from the scroller.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const read = () => {
      const a = el.children[0] as HTMLElement | undefined;
      const b = el.children[1] as HTMLElement | undefined;
      const step = a && b ? b.offsetLeft - a.offsetLeft : el.clientWidth;
      setActive(Math.max(0, Math.min(items.length - 1, Math.round(el.scrollLeft / step))));
    };
    el.addEventListener("scroll", read, { passive: true });
    return () => el.removeEventListener("scroll", read);
  }, [items.length]);

  // It starts moving by itself the first time it is on screen, and stops
  // for good at the first touch. Never under reduced motion.
  useEffect(() => {
    const el = track.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        seen.current = entry.isIntersecting;
        if (entry.isIntersecting) setAuto((was) => was || !el.dataset.touched);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto) return;
    const id = setInterval(() => {
      if (seen.current && !document.hidden) go((active + 1) % items.length);
    }, EVERY);
    return () => clearInterval(id);
  }, [auto, active, items.length]);

  const touched = () => {
    if (track.current) track.current.dataset.touched = "1";
    setAuto(false);
  };

  return (
    <div className={className}>
      <div
        ref={track}
        tabIndex={0}
        role="group"
        aria-label="Screens from the project"
        onPointerDown={touched}
        onWheel={(e) => Math.abs(e.deltaX) > Math.abs(e.deltaY) && touched()}
        onKeyDown={touched}
        className="glance-track"
      >
        {items.map((item) => (
          <Tile key={item.src} item={item} className="glance-card" sizes="(max-width: 767px) 88vw, 976px" />
        ))}
      </div>

      <div className="mt-5 flex items-center justify-center gap-3 md:mt-6">
        <div className="flex h-11 items-center gap-1 rounded-full bg-void-lift px-3 ring-1 ring-rule">
          {items.map((item, i) => (
            <button
              key={item.src}
              type="button"
              aria-label={`Show ${item.label}`}
              aria-current={i === active}
              onClick={() => {
                touched();
                go(i);
              }}
              className="group flex h-11 items-center px-1.5"
            >
              <span
                className={`block h-2 rounded-full transition-[width,background-color] duration-300 ease-[var(--ease-out-soft)] motion-reduce:transition-none ${
                  i === active ? "w-8 bg-mist" : "w-2 bg-mist-dim/50 group-hover:bg-mist-dim"
                }`}
              />
            </button>
          ))}
        </div>
        <button
          type="button"
          aria-label={auto ? "Stop moving through the screens" : "Move through the screens"}
          onClick={() => {
            if (track.current) track.current.dataset.touched = "1";
            setAuto((was) => !was);
          }}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-void-lift ring-1 ring-rule transition-[scale] duration-150 active:scale-[0.96]"
        >
          <span aria-hidden="true" className="relative block h-3 w-3">
            {auto ? (
              <span className="absolute inset-0 border-x-[4px] border-mist" />
            ) : (
              <span className="absolute inset-0 bg-mist [clip-path:polygon(8%_0,100%_50%,8%_100%)]" />
            )}
          </span>
        </button>
      </div>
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
  const frame = `relative m-0 transition-[scale] duration-300 ease-[var(--ease-out-soft)] hover:scale-[1.015] motion-reduce:transition-none min-h-0 overflow-hidden rounded-2xl bg-void-lift ring-1 ring-white/10 ${className}`;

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
