import layout from "@/lib/anim/capsule-layout.json";
import { LID } from "@/lib/anim/sequence";
import type { Tint } from "@/lib/tints";
import { tintFilter } from "./Tint";

const pc = (n: number) => `${n * 100}%`;

/**
 * A project's capsule, away from the machine: the same render, in the
 * project's colour, sized by its parent's font size or an explicit class.
 *
 * With `opens`, it opens when the nearest `.group` is hovered or focused, the
 * way the ones in the hero do when scrolled — lid lifting clear of the base.
 */
export function CapsuleMark({
  tint,
  opens = false,
  className = "h-[1em] w-[1em]",
}: {
  tint?: Tint;
  opens?: boolean;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`relative inline-block shrink-0 ${className}`}
    >
      {opens && (
        <span className="absolute inset-0 opacity-0 transition-opacity duration-[var(--dur-base)] group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/machine/capsule-base.webp"
            alt=""
            className="absolute bottom-0 left-1/2 max-w-none -translate-x-1/2"
            style={{ width: pc(layout.base.w), height: pc(layout.base.h), filter: tintFilter(tint) }}
          />
          <span
            className="capsule-mark-lid absolute top-0 transition-transform duration-[var(--dur-slow)] ease-[var(--ease-out-soft)] motion-reduce:transition-none"
            style={
              {
                left: pc((1 - layout.lid.w) / 2),
                width: pc(layout.lid.w),
                height: pc(layout.lid.h),
                // Lifted as in the hero, but tipped back over itself rather than
                // off to the right, where the title is.
                "--lid-open": `translate(-6%, ${LID.lift}%) rotate(${LID.tilt}deg)`,
              } as React.CSSProperties
            }
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/machine/capsule-lid.webp" alt="" className="h-full w-full max-w-none" style={{ filter: tintFilter(tint) }} />
          </span>
        </span>
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/machine/capsule-closed.webp"
        alt=""
        style={{ filter: tintFilter(tint) }}
        className={`absolute inset-0 h-full w-full max-w-none ${opens ? "transition-opacity duration-[var(--dur-base)] group-hover:opacity-0 group-focus-visible:opacity-0 motion-reduce:transition-none" : ""}`}
      />
    </span>
  );
}
