"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A film of the real demo being used, where a still would only show one
 * state. Recorded from the deployed demo (scripts/record-demo.mjs), silent.
 *
 * It plays while it is on screen and stops when it is not, and nothing is
 * downloaded until it is near. The button pauses it; under reduced motion it
 * does not start by itself.
 */
export function Demo({
  src,
  poster,
  alt,
  caption,
  size = "full",
}: {
  src: string;
  poster: string;
  alt: string;
  caption?: string;
  size?: "full" | "bleed";
}) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  // Set by the button: the viewer's choice outlasts scrolling away and back.
  const held = useRef(false);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    held.current = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !held.current) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    held.current = !v.paused;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <figure className={`case-wide case-figure-${size}`}>
      <div className="relative overflow-hidden rounded-2xl ring-1 ring-white/10 md:rounded-2xl">
        <video
          ref={video}
          src={src}
          poster={poster}
          muted
          loop
          playsInline
          preload="none"
          aria-label={alt}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          className="block aspect-[16/10] h-auto w-full max-w-none bg-white"
        />
        <button
          type="button"
          onClick={toggle}
          className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-black/70 py-1.5 pl-3 pr-3.5 text-[0.8125rem] text-white backdrop-blur transition-[background-color,scale] duration-150 before:absolute before:-inset-x-1 before:-inset-y-2 before:content-[''] hover:bg-black/85 active:scale-[0.97]"
        >
          <span aria-hidden="true" className="relative block h-2.5 w-2.5">
            {playing ? (
              <span className="absolute inset-0 border-x-[3px] border-white" />
            ) : (
              <span className="absolute inset-0 bg-white [clip-path:polygon(0_0,100%_50%,0_100%)]" />
            )}
          </span>
          {/* Both words hold the cell, so the button keeps one width. */}
          <span className="inline-grid">
            <span className={`[grid-area:1/1] ${playing ? "" : "invisible"}`} aria-hidden={!playing}>Pause</span>
            <span className={`[grid-area:1/1] ${playing ? "invisible" : ""}`} aria-hidden={playing}>Play</span>
          </span>
        </button>
      </div>
      {caption && (
        <figcaption className="meta mx-auto mt-4 max-w-[42rem] leading-[1.45]">{caption}</figcaption>
      )}
    </figure>
  );
}
