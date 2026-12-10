import layout from "@/lib/anim/capsule-layout.json";
import { tintFilter } from "@/components/machine/Tint";
import type { Tint } from "@/lib/tints";

const pc = (n: number) => `${n * 100}%`;

/**
 * How a case study begins: the project's capsule arrives in the middle of an
 * empty screen, travels to the top left, opens, and the page's words come out
 * of it.
 *
 * All of it is CSS (`.case-capsule`, `.case-out` in globals.css). The markup
 * here is the finished state — capsule open, words in place — and the
 * animations only describe how to get there, so the page reads correctly with
 * scripts off or motion reduced, and nothing has to be measured.
 */
export function CaseCapsule({ tint, className = "" }: { tint?: Tint; className?: string }) {
  // The colour is put on each picture, not on the capsule as a whole. Safari
  // clips a filtered box to its own edges, which cut the raised lid off, and
  // leaves a part that is animating inside one unfiltered, so the lid stayed
  // white until it came to rest.
  const filter = tintFilter(tint);
  return (
    <span aria-hidden="true" className={`case-capsule relative block ${className}`}>
      <span className="case-capsule-open absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/machine/capsule-base.webp"
          alt=""
          className="absolute bottom-0 left-1/2 max-w-none -translate-x-1/2"
          style={{ width: pc(layout.base.w), height: pc(layout.base.h), filter }}
        />
        <span
          className="case-capsule-lid absolute top-0"
          style={{ left: pc((1 - layout.lid.w) / 2), width: pc(layout.lid.w), height: pc(layout.lid.h) }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/machine/capsule-lid.webp" alt="" className="h-full w-full max-w-none" style={{ filter }} />
        </span>
      </span>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/machine/capsule-closed.webp"
        alt=""
        className="case-capsule-closed absolute inset-0 h-full w-full max-w-none"
        style={{ filter }}
      />
    </span>
  );
}

/**
 * Text that leaves the capsule a word at a time. `from` is this text's place
 * in the page's order, so one run of words follows the last.
 */
export function Words({ text, from = 0 }: { text: string; from?: number }) {
  return (
    <>
      {text.split(" ").map((word, i) => (
        <span key={i} className="case-out inline-block whitespace-pre" style={{ "--i": from + i } as React.CSSProperties}>
          {word}{" "}
        </span>
      ))}
    </>
  );
}

/** For a whole block that comes out as one piece. */
export const out = (i: number) => ({ "--i": i }) as React.CSSProperties;
