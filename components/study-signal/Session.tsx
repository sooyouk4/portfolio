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
  /** The picture's ground is not the panel's black: fade it out under the buttons. */
  fade?: boolean;
};

const STEPS: Step[] = [
  {
    key: "start",
    name: "Start",
    lead: "Start a session.",
    body: "The screen and the light come on in Focus, with 25:00 on the timer.",
    film: `${ASSETS}/tent-checkin.mp4`,
    picture: `${ASSETS}/tent-checkin-poster.webp`,
    alt: "The device, dark, comes on: the light on top turns green and the screen shows Focus, 25:00.",
  },
  {
    key: "checkin",
    name: "Check in",
    lead: "Check in.",
    body: "Tap a phone on the NFC tag on the side of the device. The mobile app opens and shows your study habits.",
    picture: `${ASSETS}/tent-tag.webp`,
    alt: "The device turned to show its end: a rounded gray NFC tag under a small round button, with a USB-C port below. The light on top is green and the screen reads Focus, 17:30.",
  },
  {
    key: "break",
    name: "Break",
    lead: "Take a break.",
    body: "The light turns blue and both screens count the break down.",
    picture: `${ASSETS}/tent-break.webp`,
    alt: "The device in Break: a sky-blue light on top and 03:30 left on the screen.",
  },
  {
    key: "over",
    name: "Overtime",
    lead: "The break runs over.",
    body: "The timer counts up past the end of the break, and the light and the numbers turn red.",
    film: `${ASSETS}/tent-overtime.mp4`,
    picture: `${ASSETS}/tent-overtime-poster.webp`,
    alt: "The device in overtime: the break timer reaches 00:00, then the light on top turns red and the screen counts up in red.",
  },
];

/**
 * One session in four moments. The moments are a column of buttons over the
 * film; pressing one opens its sentence in place, on the site's ivory, and
 * changes what the film shows. One is always open.
 *
 * The films fill the panel. They were rendered with the device right of
 * centre and the left third empty, which is where the buttons are. On a phone the film is on top and the buttons are under it.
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
    <div ref={panel} className="ss-rise relative mt-10 overflow-hidden rounded-3xl bg-black text-left text-white [--signal:#f5f5f7] md:mt-14 md:aspect-[16/9]">
      {/* The film */}
      <div className="relative isolate aspect-[4/3] md:absolute md:inset-0 md:aspect-auto">
        {STEPS.map((step, i) => (
          <div
            key={step.key}
            aria-hidden={i !== index}
            className="absolute inset-0 transition-opacity ease-[var(--ease-in-out-soft)] motion-reduce:transition-none"
            // The new moment fades in over the old one, which stays whole
            // underneath until it is covered: the panel never dips to black.
            style={{
              opacity: i === index ? 1 : 0,
              zIndex: i === index ? 1 : 0,
              transitionDuration: i === index ? "var(--dur-slow)" : "0s",
              transitionDelay: i === index ? "0s" : "var(--dur-slow)",
            }}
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
                className="h-full w-full object-cover"
              />
            ) : (
              <Image src={step.picture} alt={step.alt} fill sizes="(max-width: 767px) 134vw, 61rem" className="object-cover" />
            )}
            {step.fade && (
              <div aria-hidden="true" className="absolute inset-y-0 left-0 hidden w-[45%] bg-gradient-to-r from-black from-40% to-transparent md:block" />
            )}
          </div>
        ))}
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
                className={`overflow-hidden bg-white/[0.14] backdrop-blur-md transition-[border-radius,background-color] duration-[var(--dur-base)] ease-[var(--ease-out-soft)] has-[button:focus-visible]:outline-2 has-[button:focus-visible]:outline-offset-2 has-[button:focus-visible]:outline-white ${
                  open ? "w-full rounded-2xl !bg-[#e9e4d8] !backdrop-blur-none" : "rounded-[1.375rem] hover:bg-white/[0.22]"
                }`}
              >
                {/* The name closes at the pace the sentence opens, so the row
                    changes height in one move and nothing below jumps. */}
                <div
                  className="grid transition-[grid-template-rows] duration-[var(--dur-base)] ease-[var(--ease-out-soft)] motion-reduce:transition-none"
                  style={{ gridTemplateRows: open ? "0fr" : "1fr" }}
                >
                <div className="min-h-0 overflow-hidden">
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`ss-step-${step.key}`}
                  onClick={() => setIndex(i)}
                  // The row carries the focus ring (the <li> above): the name is
                  // folded away while its row is open, and a ring on it would go too.
                  style={{ outline: "none" }}
                  className="flex min-h-11 cursor-pointer items-center gap-2.5 py-2 pl-3 pr-5 text-left text-[0.9375rem] font-medium transition-[scale] duration-150 active:scale-[0.97] motion-reduce:transition-none"
                >
                  <span aria-hidden="true" className="relative block h-5 w-5 rounded-full ring-1 ring-[rgb(255_255_255/0.6)]">
                    <span className="absolute left-1/2 top-1/2 h-px w-2.5 -translate-x-1/2 bg-white" />
                    <span className="absolute left-1/2 top-1/2 h-2.5 w-px -translate-y-1/2 bg-white" />
                  </span>
                  {step.name}
                </button>
                </div>
                </div>
                <div
                  id={`ss-step-${step.key}`}
                  className="grid transition-[grid-template-rows] duration-[var(--dur-base)] ease-[var(--ease-out-soft)] motion-reduce:transition-none"
                  style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
                >
                  <div className="min-h-0 overflow-hidden" inert={!open}>
                    <p className="m-0 px-4 py-3.5 text-[0.9375rem] leading-[1.4] text-[#1d1d1f]/75">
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
