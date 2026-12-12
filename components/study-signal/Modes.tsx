"use client";

import Image from "next/image";
import { useState } from "react";
import { ASSETS } from "./content";

const MODES = [
  {
    key: "focus",
    name: "Focus",
    time: "25:00",
    line: "Independent work.",
    body: "Each person works independently while the light stays green.",
    image: `${ASSETS}/tent-mode-focus.webp`,
    alt: "The device part way through Focus: a green light on top, 17:30 left on the screen.",
  },
  {
    key: "collab",
    name: "Collaborate",
    time: "15:00",
    line: "Productive discussion.",
    body: "The group works through material together. We added this mode after Carly’s feedback.",
    image: `${ASSETS}/tent-mode-collaborate.webp`,
    alt: "The device in Collaborate mode: a purple light on top, 15:00 on the screen.",
  },
  {
    key: "break",
    name: "Break",
    time: "05:00",
    line: "Intentional social or break time.",
    body: "Everyone can see how much of the break is left.",
    image: `${ASSETS}/tent-mode-break.webp`,
    alt: "The device in Break mode: a sky-blue light on top, 05:00 on the screen.",
  },
] as const;

/**
 * The three modes: one large picture, the three names under it as tabs, and
 * a sentence about the chosen one. Choosing a mode changes the render, and
 * with it the colour of everything in the section that takes the light's
 * colour.
 *
 * The three renders share a camera, so they are stacked and cross-faded: only
 * the light appears to change, which is what would happen on the table.
 */
export function Modes() {
  const [index, setIndex] = useState(0);
  const mode = MODES[index];

  return (
    <div data-accent={mode.key} className="mt-14 md:mt-20">
      <div
        id="ss-mode-panel"
        role="tabpanel"
        aria-labelledby={`ss-mode-${mode.key}`}
        className="relative aspect-[3/2] overflow-hidden rounded-3xl bg-[#4b4b4d] md:aspect-[16/9]"
      >
        {MODES.map((m, i) => (
          <Image
            key={m.key}
            src={m.image}
            alt={i === index ? m.alt : ""}
            aria-hidden={i !== index}
            fill
            sizes="(max-width: 1071px) 100vw, 61rem"
            className="object-cover transition-opacity duration-[var(--dur-slow)] ease-[var(--ease-in-out-soft)] motion-reduce:transition-none"
            style={{ opacity: i === index ? 1 : 0 }}
          />
        ))}
      </div>
      <p className="ss-accent tabular mt-3 text-right text-[0.9375rem] transition-colors duration-[var(--dur-base)]">
        {mode.time}
      </p>

      <div
        role="tablist"
        aria-label="Study mode"
        className="mx-auto mt-6 flex w-fit border-b border-rule md:mt-8"
        onKeyDown={(event) => {
          const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
          if (!step) return;
          const next = (index + step + MODES.length) % MODES.length;
          setIndex(next);
          (event.currentTarget.children[next] as HTMLElement).focus();
        }}
      >
        {MODES.map((m, i) => (
          <button
            key={m.key}
            type="button"
            role="tab"
            id={`ss-mode-${m.key}`}
            aria-selected={i === index}
            aria-controls="ss-mode-panel"
            tabIndex={i === index ? 0 : -1}
            onClick={() => setIndex(i)}
            className={`relative -mb-px cursor-pointer px-4 pb-3 pt-2 text-[1.0625rem] transition-colors duration-[var(--dur-base)] md:px-6 md:text-[1.1875rem] ${
              i === index ? "text-mist" : "text-mist-dim hover:text-mist"
            }`}
          >
            {m.name}
            <span
              aria-hidden="true"
              className={`absolute inset-x-0 bottom-0 h-0.5 origin-center bg-[var(--ss-accent)] transition-[scale,opacity] duration-[var(--dur-base)] ease-[var(--ease-out-soft)] motion-reduce:transition-none ${
                i === index ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
              }`}
            />
          </button>
        ))}
      </div>

      <p
        key={mode.key}
        aria-live="polite"
        className="ss-mode-text mx-auto mt-8 max-w-[44rem] text-center text-[clamp(1.125rem,1.8vw,1.3125rem)] leading-[1.35] tracking-[-0.02em] text-mist-dim md:mt-10"
      >
        <span className="text-mist">{mode.line}</span> {mode.body}
      </p>
    </div>
  );
}
