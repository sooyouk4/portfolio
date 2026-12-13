"use client";

import Image from "next/image";
import { useState } from "react";

/**
 * Two versions of one screen under a divider you drag.
 *
 * The control is a real range input laid over the picture, so it works with a
 * mouse, a finger and the arrow keys without any pointer code of its own.
 */
export function Compare({
  before,
  after,
  alt,
  caption,
}: {
  before: string;
  after: string;
  alt: string;
  caption?: string;
}) {
  const [at, setAt] = useState(50);

  return (
    <figure className="case-wide">
      <div className="relative overflow-hidden rounded-2xl ring-1 ring-white/10 md:rounded-2xl">
        <Image src={after} alt={alt} width={1920} height={1200} sizes="(max-width: 1072px) 100vw, 1024px" className="block h-auto w-full" />
        <Image
          src={before}
          alt=""
          width={1920}
          height={1200}
          sizes="(max-width: 1072px) 100vw, 1024px"
          className="absolute inset-0 h-full w-full"
          style={{ clipPath: `inset(0 ${100 - at}% 0 0)` }}
        />
        <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-black/70 px-3 py-1 text-[0.75rem] text-white backdrop-blur">Before</span>
        <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-black/70 px-3 py-1 text-[0.75rem] text-white backdrop-blur">After</span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.25)]"
          style={{ left: `${at}%` }}
        >
          <span className="absolute left-1/2 top-1/2 h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_1px_6px_rgba(0,0,0,0.4)]" />
        </span>
        <input
          type="range"
          min={0}
          max={100}
          value={at}
          onChange={(e) => setAt(Number(e.target.value))}
          aria-label="Reveal the earlier version"
          className="peer absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
        />
        <span className="pointer-events-none absolute inset-0 rounded-2xl peer-focus-visible:outline-2 peer-focus-visible:-outline-offset-2 peer-focus-visible:outline-signal md:rounded-2xl" />
      </div>
      {caption && (
        <figcaption className="meta mx-auto mt-4 max-w-[42rem] leading-[1.45]">{caption}</figcaption>
      )}
    </figure>
  );
}
