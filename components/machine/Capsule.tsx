import { CAPSULE, OPENING, REST, pct, STAGE } from "@/lib/anim/geometry";
import layout from "@/lib/anim/capsule-layout.json";
import { FILM } from "@/lib/anim/film";
import type { Tint } from "@/lib/tints";
import { tintFilter } from "./Tint";

/**
 * One dispensed capsule, and the window it falls into.
 *
 * The capsules piled in the sphere are part of the machine render. These are
 * the ones that come OUT. They are renders too — cut from two Higgsfield
 * images of the same capsule, closed and opened (scripts/make-capsule-layers)
 * — stacked as layers so the timeline can drop one, carry it and open it:
 *
 *   [data-capsule-window]  a clip the size of the collection opening. The
 *                          capsule starts above it, out of sight, and falls
 *                          into view — which is what makes it read as coming
 *                          from inside the machine. The timeline unclips it
 *                          once the capsule has landed, so it can leave.
 *   [data-capsule]         the whole capsule — drop, bounce, travel, scale
 *   [data-capsule-closed]  the closed render — fades out as it opens
 *   [data-capsule-open]    what replaces it — fades in as it opens
 *   [data-capsule-film]    the opening itself: a Higgsfield clip of this
 *                          capsule opening, drawn frame by frame as the scroll
 *                          advances. Laid out so the closed capsule in the
 *                          clip's first frame lands exactly on this box.
 *   [data-capsule-still]   the same opening from two still layers, lid over
 *                          base. Shown only until the clip's frames are ready
 *                          (or if they never are); `data-film="ready"` on the
 *                          hero swaps the two.
 *   [data-capsule-lid]     the still lid — lifts clear and tips back
 *   [data-capsule-bloom]   the light from inside — opacity only
 *
 * The two shells are seated rim to rim inside the capsule's own square, lid
 * over base, so the swap from the closed render happens in place.
 */

const WINDOW_H = OPENING.floorY - OPENING.y + 2;

const pc = (n: number) => `${n * 100}%`;

export function Capsule({ index, tint }: { index: number; tint?: Tint }) {
  return (
    <div
      data-capsule-window
      className="pointer-events-none absolute overflow-hidden"
      style={{
        left: pct.x(REST.x - CAPSULE.r),
        top: pct.y(OPENING.y),
        width: pct.size(CAPSULE.r * 2),
        height: `${(WINDOW_H / STAGE.height) * 100}%`,
      }}
      aria-hidden="true"
    >
      <div
        data-capsule
        data-index={index}
        className="absolute left-0 w-full"
        style={{
          top: `${((REST.y - CAPSULE.r - OPENING.y) / WINDOW_H) * 100}%`,
          aspectRatio: "1 / 1",
          // Out of sight above the window until the timeline takes over, so a
          // capsule never shows before its turn — including before hydration.
          transform: "translateY(-140%)",
          willChange: "transform",
        }}
      >
        <div
          data-capsule-bloom
          className="absolute left-1/2 top-1/2 h-[230%] w-[230%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0"
          style={{
            background:
              "radial-gradient(circle, rgba(255,252,246,0.55) 0%, rgba(255,250,240,0.2) 32%, rgba(255,248,236,0) 66%)",
          }}
        />

        {/* The shells, closed and open, in the project's colour. The bloom
            above stays outside this: light from inside is not dyed. The
            colour is on each picture and not on this box, because Safari
            clips a filtered box and leaves a moving part inside it undyed. */}
        <div className="absolute inset-0">
        <div data-capsule-open className="absolute inset-0 opacity-0">
          <canvas
            data-capsule-film
            width={FILM.size}
            height={FILM.size}
            className="absolute hidden max-w-none"
            style={{
              width: pc(1 / FILM.capsule.width),
              height: pc(1 / FILM.capsule.width),
              left: pc(-FILM.capsule.left / FILM.capsule.width),
              top: pc(-FILM.capsule.top / FILM.capsule.width),
              filter: tintFilter(tint),
            }}
          />
          <div data-capsule-still className="absolute inset-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/machine/capsule-base.webp"
              alt=""
              draggable={false}
              className="absolute bottom-0 left-1/2 max-w-none -translate-x-1/2"
              style={{ width: pc(layout.base.w), height: pc(layout.base.h), filter: tintFilter(tint) }}
            />
            <div
              data-capsule-lid
              // Placed with `left`, not a translate: the timeline owns this
              // element's transform and would overwrite one.
              className="absolute top-0"
              style={{
                left: pc((1 - layout.lid.w) / 2),
                width: pc(layout.lid.w),
                height: pc(layout.lid.h),
                willChange: "transform",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/machine/capsule-lid.webp"
                alt=""
                draggable={false}
                className="h-full w-full max-w-none"
                style={{ filter: tintFilter(tint) }}
              />
            </div>
          </div>
        </div>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          data-capsule-closed
          src="/machine/capsule-closed.webp"
          alt=""
          draggable={false}
          className="absolute inset-0 h-full w-full max-w-none"
          style={{ filter: tintFilter(tint) }}
        />
        </div>
      </div>
    </div>
  );
}
