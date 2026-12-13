"use client";

import { useEffect, useRef, useState } from "react";
import { useLenis } from "@/lib/scroll/LenisProvider";
import { useReducedMotion } from "@/lib/scroll/useReducedMotion";
import { ASSETS } from "./content";

const LABEL =
  "StudySignal product film, one minute, no sound. It opens with the question of why a study group cannot focus, then shows the device, its light key and its three modes.";

/**
 * The one-minute product film.
 *
 * The opposite of the hero at the top of the page: scrolling to it grows the
 * film from a frame on the white page until it fills the window. It holds
 * there for a stretch of scrolling and plays by itself, without sound. When
 * it is scrolled away it stops and rewinds, so it always starts from the
 * beginning. Skip, in the corner, goes straight to what
 * follows; the button beside the foot pauses it.
 *
 * Under reduced motion it is the plain film in the column, with the browser's
 * own controls, and nothing plays until asked.
 */
export function ProductFilm({ className = "" }: { className?: string }) {
  const reduced = useReducedMotion();
  const lenis = useLenis();
  const track = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  /** The visitor pressed pause: scrolling must not start it again. */
  const held = useRef(false);
  const [full, setFull] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (reduced !== false) return;
    const el = track.current;
    const video = film.current;
    if (!el || !video) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const box = el.getBoundingClientRect();
      const h = innerHeight;
      // 0 as the film comes up from the foot of the window, 1 once it is pinned.
      const k = Math.min(1, Math.max(0, (h - box.top) / h));
      const small = innerWidth < 768 ? 0.84 : 0.64;
      if (frame.current) frame.current.style.transform = `scale(${(small + (1 - small) * k).toFixed(4)})`;
      const isFull = k >= 0.98 && box.bottom > h * 0.6;
      setFull(isFull);
      if (isFull && !held.current) {
        if (video.paused && !video.ended) video.play().catch(() => {});
      } else if (k < 0.5 || box.bottom <= h * 0.6) {
        // Leaving rewinds it: each visit plays from the beginning, and a
        // pause the visitor pressed does not carry over. Only once it is
        // really away; a small nudge up while it is nearly full is not leaving.
        if (!video.paused) video.pause();
        if (video.currentTime > 0) video.currentTime = 0;
        held.current = false;
      }
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", queue);
      removeEventListener("resize", queue);
    };
  }, [reduced]);

  const skip = () => {
    const el = track.current;
    if (!el) return;
    // Land on what follows the film, just under the header.
    const next = el.nextElementSibling ?? el;
    const land = () => {
      const edge = next === el ? el.getBoundingClientRect().bottom : next.getBoundingClientRect().top;
      const off = edge - 72;
      if (Math.abs(off) < 2) return true;
      const top = edge + scrollY - 72;
      if (lenis.current) lenis.current.scrollTo(top, { immediate: true, force: true });
      else scrollTo(0, top);
      return false;
    };
    land();
    // The page can still be settling (a smooth scroll in flight, a picture
    // arriving): look again for a few frames and correct, so the picture is
    // under the header and none of the film's stretch is left on screen.
    let frames = 0;
    const again = () => {
      land();
      if (++frames < 12) requestAnimationFrame(again);
    };
    requestAnimationFrame(again);
  };

  const toggle = () => {
    const video = film.current;
    if (!video) return;
    if (video.paused) {
      held.current = false;
      if (video.ended) video.currentTime = 0;
      video.play().catch(() => {});
    } else {
      held.current = true;
      video.pause();
    }
  };

  if (reduced !== false) {
    return (
      <figure className={className}>
        <video
          src={`${ASSETS}/tent-film.mp4`}
          poster={`${ASSETS}/tent-film-poster.webp`}
          controls
          playsInline
          preload="none"
          aria-label={LABEL}
          className="block aspect-video w-full bg-black"
        />
        <figcaption className="meta mt-4 leading-[1.45]">
          The StudySignal product film, one minute, no sound.
        </figcaption>
      </figure>
    );
  }

  return (
    <div ref={track} className={`ss-film-track ${className}`}>
      <div className="ss-film-stage">
        <div ref={frame} className="ss-film-frame">
          <video
            ref={film}
            src={`${ASSETS}/tent-film.mp4`}
            poster={`${ASSETS}/tent-film-poster.webp`}
            muted
            playsInline
            preload="metadata"
            aria-label={LABEL}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            // A phone is taller than the film: show all of it there, not a slice.
            className="h-full w-full object-contain md:object-cover"
          />
        </div>
        <div className="ss-film-keys" data-shown={full ? "" : undefined} inert={!full}>
          <button type="button" onClick={toggle} className="ss-film-key">
            {playing ? "Pause" : "Play"}
          </button>
          <button type="button" onClick={skip} className="ss-film-key">
            Skip
          </button>
        </div>
      </div>
    </div>
  );
}
