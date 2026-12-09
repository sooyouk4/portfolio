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
    body: "Heads down, each on their own task. The ring is green and stays green.",
    image: `${ASSETS}/mode-focus.webp`,
    alt: "The device in Focus mode: a green ring, 25:00 on the screen.",
  },
  {
    key: "collab",
    name: "Collaborate",
    time: "15:00",
    line: "Productive discussion.",
    body: "Talking is the work. This is the mode Carly’s feedback added: a way to tell the device the noise is on purpose.",
    image: `${ASSETS}/mode-collaborate.webp`,
    alt: "The device in Collaborate mode: a purple ring, 15:00 on the screen.",
  },
  {
    key: "break",
    name: "Break",
    time: "05:00",
    line: "Intentional social or break time.",
    body: "A break with an end. Everyone can see how much of it is left.",
    image: `${ASSETS}/mode-break.webp`,
    alt: "The device in Break mode: a sky-blue ring, 05:00 on the screen.",
  },
] as const;

/**
 * The three modes. Choosing one changes the render, and with it the colour
 * of everything in the section that takes the ring's colour.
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
        role="tablist"
        aria-label="Study mode"
        className="inline-flex rounded-full bg-void-lift p-1"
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
            className={`cursor-pointer rounded-full px-4 py-2.5 text-[0.9375rem] tracking-[-0.016em] transition-colors duration-300 md:px-6 md:text-[1.0625rem] ${
              i === index
                ? "bg-[var(--ss-accent)] text-black"
                : "text-mist-dim hover:text-mist"
            }`}
          >
            {m.name}
          </button>
        ))}
      </div>

      <div
        id="ss-mode-panel"
        role="tabpanel"
        aria-labelledby={`ss-mode-${mode.key}`}
        className="mt-8 grid items-center gap-8 md:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] md:gap-12"
      >
        <div className="relative aspect-[3/2] overflow-hidden rounded-3xl bg-[#b9b9bb]">
          {MODES.map((m, i) => (
            <Image
              key={m.key}
              src={m.image}
              alt={i === index ? m.alt : ""}
              aria-hidden={i !== index}
              fill
              sizes="(max-width: 767px) 100vw, 40rem"
              className="object-cover transition-opacity duration-700 ease-[var(--ease-in-out-soft)]"
              style={{ opacity: i === index ? 1 : 0 }}
            />
          ))}
        </div>

        <div aria-live="polite">
          <p className="ss-accent tabular text-[clamp(3rem,7vw,4.5rem)] font-medium leading-none tracking-[-0.04em]">
            {mode.time}
          </p>
          <h3 className="mt-4 text-[1.5rem] tracking-[-0.024em]">{mode.line}</h3>
          <p className="mt-2 text-mist-dim">{mode.body}</p>
        </div>
      </div>
    </div>
  );
}
