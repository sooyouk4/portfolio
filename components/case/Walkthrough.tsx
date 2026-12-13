"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Step = {
  src: string;
  alt: string;
  title: string;
  body: string;
  /**
   * Where on the screen this step is about: the point to look at, as
   * fractions of the picture's width and height, and how far to go in.
   */
  focus?: [x: number, y: number, zoom: number];
};

const clamp = (n: number, min = 0, max = 1) => Math.min(max, Math.max(min, n));
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

/** The picture's transform, `k` of the way from the whole screen to its focus. */
function camera([x, y, zoom]: [number, number, number], k: number) {
  // Bring the focus to the middle of the frame, but never far enough to
  // show past the picture's own edge.
  const tx = clamp(50 - x * zoom * 100, (1 - zoom) * 100, 0);
  const ty = clamp(50 - y * zoom * 100, (1 - zoom) * 100, 0);
  return `translate(${tx * k}%, ${ty * k}%) scale(${1 + (zoom - 1) * k})`;
}

/**
 * A flow told one screen at a time. On a wide screen the picture stays put
 * while the steps scroll past it, and it changes to the step being read. Each
 * step opens on the whole screen, and as it is read the view moves in on the
 * part of the screen the step is about. On a narrow screen each step simply
 * carries its own picture.
 */
export function Walkthrough({ steps }: { steps: Step[] }) {
  const [active, setActive] = useState(0);
  const items = useRef<(HTMLLIElement | null)[]>([]);
  const shots = useRef<(HTMLDivElement | null)[]>([]);

  // The camera. How far in it is follows the scroll: nothing while a step is
  // arriving, all the way by the time the step is in the middle of the screen.
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const mid = innerHeight / 2;
      items.current.forEach((el, i) => {
        const shot = shots.current[i];
        const focus = steps[i].focus;
        if (!el || !shot || !focus) return;
        const rect = el.getBoundingClientRect();
        const local = (mid - rect.top) / rect.height;
        shot.style.transform = camera(focus, ease(clamp((local - 0.04) / 0.5)));
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, [steps]);

  useEffect(() => {
    // A step is "being read" while it crosses the middle of the screen.
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.step));
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    items.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="case-wide lg:grid lg:grid-cols-[minmax(0,4fr)_minmax(0,10fr)] lg:gap-12">
      <ol className="m-0 list-none p-0">
        {steps.map((step, i) => (
          <li
            key={step.src}
            ref={(el) => { items.current[i] = el; }}
            data-step={i}
            className={`py-8 transition-opacity duration-[var(--dur-base)] lg:flex lg:min-h-[70vh] lg:flex-col lg:justify-center lg:py-0 ${i === active ? "lg:opacity-100" : "lg:opacity-35"}`}
          >
            {/* The wrapper carries lg:hidden: the page's own img reset sets
                display and would win over a utility on the image itself. */}
            <div className="mb-5 lg:hidden">
              <Image
                src={step.src}
                alt={step.alt}
                width={1920}
                height={1200}
                sizes="100vw"
                className="h-auto w-full rounded-2xl ring-1 ring-white/10"
              />
            </div>
            <p className="meta">
              {i + 1} of {steps.length}
            </p>
            <h3 className="mt-2 text-[1.3125rem] font-medium leading-[1.2] tracking-[-0.02em]">
              {step.title}
            </h3>
            <p className="mt-3 text-mist-dim">{step.body}</p>
          </li>
        ))}
      </ol>

      {/* The picture on screen carries its description; the others are hidden
          from assistive technology until their step is the active one. */}
      <div className="hidden lg:block">
        <div className="sticky top-[calc(50vh-13rem)] aspect-[16/10] overflow-hidden rounded-2xl ring-1 ring-white/10">
          {steps.map((step, i) => (
            <div
              key={step.src}
              ref={(el) => { shots.current[i] = el; }}
              aria-hidden={i !== active}
              className={`absolute inset-0 origin-top-left transition-opacity duration-[var(--dur-slow)] will-change-transform motion-reduce:transition-none ${i === active ? "opacity-100" : "opacity-0"}`}
            >
              <Image
                src={step.src}
                alt={i === active ? step.alt : ""}
                width={1920}
                height={1200}
                // Sized for the close view, not the frame.
                sizes="1440px"
                className="h-full w-full"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
