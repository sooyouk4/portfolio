"use client";

import Image from "next/image";
import { useState } from "react";
import { ASSETS } from "./content";

/**
 * The one moment a visitor does rather than watches.
 *
 * The research kept arriving at the same sentence: the group refocuses when
 * one person decides to. So there is no film here. The device sits in
 * overtime, red, until whoever is reading drags the green across it. (The
 * overtime render is the graphite body and the focus render the silver one:
 * they are the only pair shot from one camera.) The
 * words follow the divider: past half way, the table is back in.
 *
 * The control is a range input laid over the picture, as in the before/after
 * slider on the written case studies, so mouse, finger and arrow keys all work.
 */
export function Refocus() {
  const [at, setAt] = useState(12);
  const back = at > 50;

  return (
    <section data-accent={back ? "focus" : "over"} className="pb-28 pt-28 md:pb-44 md:pt-44">
      <div className="mx-auto max-w-[64rem] px-6">
        <p className="ss-eyebrow">Refocus</p>
        {/* Both states keep the same height, so dragging moves nothing. */}
        <h2 className="ss-h min-h-[2.08em] max-w-[14ch]">
          {back ? "Back in focus" : "One person can restart the session"}
        </h2>
        <p className="ss-lead min-h-[5.6em] md:min-h-[4.2em]" aria-live="polite">
          {back
            ? "The light turns green on both sides of the table, and the focus timer starts again."
            : "Anyone at the table can press the light key to go back to Focus. In this demo, drag across the device to try it."}
        </p>
      </div>

      <div className="mx-auto mt-8 max-w-[64rem] px-6">
      <div className="ss-film relative aspect-[4/3] md:aspect-video">
        <Image
          src={`${ASSETS}/tent-overtime.webp`}
          alt={back ? "" : "The device in overtime: the light on top is red, and the screen reads plus 02:00 in red."}
          fill
          sizes="100vw"
          className="object-cover"
        />
        {/* Both pictures share a camera and a ground; the upper one is
            simply cut off at the divider. */}
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - at}% 0 0)` }}
        >
          <Image
            src={`${ASSETS}/tent-focus.webp`}
            alt={back ? "The device back in Focus: a green light on top, 17:30 on the screen." : ""}
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-[var(--ss-accent)] transition-colors duration-700"
          style={{ left: `${at}%` }}
        >
          <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--ss-accent)] text-white shadow-[0_1px_8px_rgba(0,0,0,0.5)] transition-colors duration-700">
            <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 6l-4 4 4 4M13 6l4 4-4 4" />
            </svg>
          </span>
        </span>
        <input
          type="range"
          min={0}
          max={100}
          value={at}
          onChange={(e) => setAt(Number(e.target.value))}
          aria-label="Refocus the table"
          aria-valuetext={back ? "Back in focus" : "Break running over"}
          className="peer absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
        <span className="pointer-events-none absolute inset-0 peer-focus-visible:outline-2 peer-focus-visible:-outline-offset-2 peer-focus-visible:outline-[var(--ss-accent)]" />
      </div>
      </div>

      <p className="meta mt-6 px-6 text-center">Drag across the device to refocus.</p>
    </section>
  );
}
