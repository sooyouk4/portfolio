"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ASSETS } from "./content";

type Step = {
  key: string;
  name: string;
  lead: string;
  body: string;
  /** A film, or a still where there is none. */
  film?: string;
  picture: string;
  alt: string;
};

const STEPS: Step[] = [
  {
    key: "tap",
    name: "Tap in",
    lead: "Tap in. Then put it down.",
    body: "Before the session starts, each person taps their phone on the device. It greets them by name, and they are locked in.",
    film: `${ASSETS}/checkin.mp4`,
    picture: `${ASSETS}/checkin-poster.webp`,
    alt: "The device, dark, lights up green and greets a person by name: Hello, Grace. Checked in.",
  },
  {
    key: "focus",
    name: "Focus ends",
    lead: "The break starts itself.",
    body: "When Focus reaches 00:00, the device moves to Break on its own. Nobody has to be the one who calls it.",
    film: `${ASSETS}/focus-to-break.mp4`,
    picture: `${ASSETS}/focus-to-break-poster.webp`,
    alt: "The Focus timer runs down to 00:00 and the ring changes from green to sky blue as Break begins.",
  },
  {
    key: "break",
    name: "Break ends",
    lead: "The break ends.",
    body: "The timer reaches 00:00. Nothing rings, and nobody is told off.",
    picture: `${ASSETS}/dark-break-end.webp`,
    alt: "The device in Break with 00:03 left, ring sky blue.",
  },
  {
    key: "over",
    name: "Overtime",
    lead: "If nobody comes back, it counts up.",
    body: "+00:01, +00:02. The ring warms from blue toward yellow, then turns red. Slowly. It does not flash. Lucy told us digital reminders are easy to dismiss; this one is a light the whole table can see, and no one person can swipe it away.",
    film: `${ASSETS}/overtime.mp4`,
    picture: `${ASSETS}/overtime-poster.webp`,
    alt: "The Break timer reaches 00:00 and begins counting up. The ring shifts slowly from sky blue to yellow to red.",
  },
];

/**
 * One session in four moments. The moments are a column of buttons over the
 * film; pressing one opens its sentence in place, on the site's ivory, and
 * changes what the film shows. One is always open.
 *
 * The films are shot with the device in the middle of a black frame, so each
 * is set whole in the right-hand part of the black panel, at a size that
 * leaves the device room, and the buttons take the left. On a phone the film is on top and the buttons are under it.
 *
 * A film plays once when its moment is opened and the panel is on screen.
 * Under reduced motion nothing plays and each moment shows its still.
 */
export function Session() {
  const [index, setIndex] = useState(0);
  const panel = useRef<HTMLDivElement>(null);
  const films = useRef<(HTMLVideoElement | null)[]>([]);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = panel.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    films.current.forEach((film, i) => {
      if (!film) return;
      if (i === index && seen && !reduced) {
        film.currentTime = 0;
        film.play().catch(() => {});
      } else {
        film.pause();
      }
    });
  }, [index, seen]);

  const move = (step: number) => setIndex((i) => Math.max(0, Math.min(STEPS.length - 1, i + step)));

  return (
    <div ref={panel} className="ss-rise relative mt-10 overflow-hidden rounded-3xl bg-black text-white md:mt-14 md:aspect-[16/9]">
      {/* The film */}
      <div className="relative aspect-[4/3] md:absolute md:inset-y-0 md:-right-[3%] md:aspect-auto md:w-[78%]">
        {STEPS.map((step, i) => (
          <div
            key={step.key}
            aria-hidden={i !== index}
            className="absolute inset-0 transition-opacity duration-500 ease-[var(--ease-in-out-soft)] motion-reduce:transition-none"
            style={{ opacity: i === index ? 1 : 0 }}
          >
            {step.film ? (
              <video
                ref={(el) => {
                  films.current[i] = el;
                }}
                src={step.film}
                poster={step.picture}
                aria-label={step.alt}
                muted
                playsInline
                preload="none"
                className="h-full w-full object-cover md:object-contain"
              />
            ) : (
              <Image src={step.picture} alt={step.alt} fill sizes="(max-width: 767px) 100vw, 48rem" className="object-cover md:object-contain" />
            )}
          </div>
        ))}
        {/* The film's floor meets the panel's black without an edge. */}
        <div aria-hidden="true" className="absolute inset-y-0 left-0 hidden w-24 bg-gradient-to-r from-black to-transparent md:block" />
      </div>

      {/* The moments */}
      <div className="relative flex gap-3 p-4 md:absolute md:inset-y-0 md:left-0 md:w-[21.5rem] md:items-center md:p-8">
        <div className="hidden flex-col gap-2 md:flex">
          {[-1, 1].map((step) => (
            <button
              key={step}
              type="button"
              aria-label={step < 0 ? "Previous moment" : "Next moment"}
              disabled={step < 0 ? index === 0 : index === STEPS.length - 1}
              onClick={() => move(step)}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.14] transition-[background-color,opacity,scale] duration-150 hover:bg-white/25 active:scale-[0.94] disabled:opacity-30 disabled:hover:bg-white/[0.14]"
            >
              <svg aria-hidden="true" viewBox="0 0 12 12" className={`h-3 w-3 ${step > 0 ? "rotate-180" : ""}`}>
                <path d="M2 8l4-4 4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          ))}
        </div>

        <ul className="m-0 flex min-w-0 flex-1 list-none flex-col items-start gap-2 p-0">
          {STEPS.map((step, i) => {
            const open = i === index;
            return (
              <li
                key={step.key}
                className={`overflow-hidden bg-white/[0.14] backdrop-blur-md transition-[border-radius,background-color] duration-300 ${
                  open ? "w-full rounded-[1.25rem] !bg-[#e9e4d8] !backdrop-blur-none" : "rounded-[1.375rem] hover:bg-white/[0.22]"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`ss-step-${step.key}`}
                  onClick={() => setIndex(i)}
                  className={`flex min-h-11 cursor-pointer items-center gap-2.5 py-2 pl-3 pr-5 text-left text-[0.9375rem] font-medium tracking-[-0.01em] ${open ? "sr-only" : ""}`}
                >
                  <span aria-hidden="true" className="relative block h-5 w-5 rounded-full ring-1 ring-white/60">
                    <span className="absolute left-1/2 top-1/2 h-px w-2.5 -translate-x-1/2 bg-white" />
                    <span className="absolute left-1/2 top-1/2 h-2.5 w-px -translate-y-1/2 bg-white" />
                  </span>
                  {step.name}
                </button>
                <div
                  id={`ss-step-${step.key}`}
                  className="grid transition-[grid-template-rows] duration-300 ease-[var(--ease-out-soft)] motion-reduce:transition-none"
                  style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
                >
                  <div className="min-h-0 overflow-hidden" inert={!open}>
                    <p className="m-0 px-4 py-3.5 text-[0.9375rem] leading-[1.4] tracking-[-0.01em] text-[#1d1d1f]/75">
                      <span className="font-medium text-[#1d1d1f]">{step.lead}</span> {step.body}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
