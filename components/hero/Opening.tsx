"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { SPHERE, STAGE } from "@/lib/anim/geometry";

/**
 * The film that plays before the first screen: the sphere comes up out of the
 * dark, and the last frame is the close-up the page opens on.
 *
 * The film is laid over the page and sized so that its sphere sits exactly on
 * the real one, then it fades away. Nothing underneath waits for it, so
 * scrolling, a key or a tap simply ends it early.
 *
 * It plays once per page load (not again when coming back from a case study), never under reduced motion, and never
 * when the page was opened part-way down.
 */

const SRC = "/machine/opening.mp4";

/**
 * Where the sphere is in the film's last frame, as fractions of the frame.
 *
 * The film's sphere is not quite the page's: measured against the page it is
 * 1.2% too wide and 0.7% too short, so the frame is drawn slightly narrower
 * and taller than 16:9 (the two factors below). Fitted by laying the last
 * frame over the page and minimising the difference.
 */
const FIT = { x: 0.988, y: 1.007 } as const;
const FILM = {
  cx: 0.492,
  cy: 0.5175,
  d: 0.559 / FIT.x,
  aspect: ((16 / 9) * FIT.x) / FIT.y,
} as const;

/**
 * Whether the film has played since the page was last loaded. A reload plays
 * it again; coming back to the home page from a case study does not.
 */
let played = false;

/** Runs before first paint, so the film never flashes where it will not play. */
const GATE = `try{if(matchMedia("(prefers-reduced-motion: reduce)").matches||scrollY>4||location.hash)document.documentElement.dataset.opening="skip"}catch(e){}`;

export function Opening() {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [gone, setGone] = useState(false);

  // Arriving from another page of the site: decide before anything is drawn.
  useLayoutEffect(() => {
    try {
      new Function(GATE)();
    } catch {}
    if (played) document.documentElement.dataset.opening = "skip";
    if (document.documentElement.dataset.opening === "skip") setGone(true);
  }, []);

  useEffect(() => {
    const el = box.current;
    const v = video.current;
    if (!el || !v || document.documentElement.dataset.opening === "skip") return;
    let left = false;
    let timer = 0;
    const leave = (ms: number) => {
      if (left) return;
      left = true;
      played = true;
      el.style.transition = `opacity ${ms}ms cubic-bezier(0.4, 0, 0.2, 1)`;
      el.style.opacity = "0";
      el.style.pointerEvents = "none";
      timer = window.setTimeout(() => {
        document.documentElement.dataset.opening = "skip";
        setGone(true);
      }, ms);
    };

    /** Put the film's sphere on the page's sphere. */
    const place = () => {
      const scene = document.querySelector("[data-opening-scene]");
      if (!scene) return;
      const r = scene.getBoundingClientRect();
      const d = ((2 * SPHERE.r) / STAGE.width) * r.width;
      const cx = r.left + (SPHERE.cx / STAGE.width) * r.width;
      const cy = r.top + (SPHERE.cy / STAGE.height) * r.height;
      const w = d / FILM.d;
      const h = w / FILM.aspect;
      v.style.width = `${w}px`;
      v.style.height = `${h}px`;
      v.style.left = `${cx - FILM.cx * w}px`;
      v.style.top = `${cy - FILM.cy * h}px`;
      v.style.translate = "none";
      v.style.maxWidth = "none";
      v.style.objectFit = "fill";
    };

    const skip = () => leave(350);
    const ended = () => leave(900);
    place();
    v.addEventListener("timeupdate", place);
    v.addEventListener("ended", ended);
    window.addEventListener("resize", place);
    window.addEventListener("wheel", skip, { passive: true });
    window.addEventListener("touchmove", skip, { passive: true });
    window.addEventListener("keydown", skip);
    el.addEventListener("click", skip);

    // A film that will not start is not worth a black screen.
    const stall = window.setTimeout(() => {
      if (v.currentTime === 0) leave(400);
    }, 3500);
    v.play().catch(() => leave(400));

    return () => {
      clearTimeout(stall);
      clearTimeout(timer);
      v.removeEventListener("timeupdate", place);
      v.removeEventListener("ended", ended);
      window.removeEventListener("resize", place);
      window.removeEventListener("wheel", skip);
      window.removeEventListener("touchmove", skip);
      window.removeEventListener("keydown", skip);
      el.removeEventListener("click", skip);
    };
  }, []);

  if (gone) return null;

  return (
    <div ref={box} className="opening fixed inset-0 z-50 overflow-hidden bg-black">
      <script dangerouslySetInnerHTML={{ __html: GATE }} />
      <video
        ref={video}
        src={SRC}
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        // Until the page's sphere has been measured: centred, filling the height.
        className="absolute left-1/2 top-1/2 h-full max-w-none -translate-x-1/2 -translate-y-1/2"
      />
      <button
        type="button"
        className="absolute bottom-6 right-6 rounded-full bg-white/10 px-4 py-2 text-[0.875rem] text-white/70 backdrop-blur transition-colors hover:bg-white/20 hover:text-white"
      >
        Skip
      </button>
    </div>
  );
}
