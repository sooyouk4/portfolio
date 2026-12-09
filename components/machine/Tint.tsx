import { TINTS, TINT_HEX, type Tint } from "@/lib/tints";

/**
 * Colour for the capsule renders.
 *
 * The capsules are photographs of a white object, so a project's colour is
 * laid on as light would lay it: every channel multiplied by the tint. That
 * keeps the render's own shading, seam and highlight, which a flat overlay
 * would bury. One SVG filter per tint, defined once in the layout and used by
 * `tintFilter()` wherever a capsule is drawn.
 */

// Straight multiplication by these hexes is too heavy for a white object;
// this much of the way from white reads as a dyed shell rather than a grey one.
const STRENGTH = 0.8;
const channel = (hex: string, i: number) =>
  1 - STRENGTH * (1 - parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16) / 255);

export const tintFilter = (tint?: Tint) =>
  tint ? `url(#capsule-tint-${tint})` : undefined;

export function TintDefs() {
  return (
    <svg aria-hidden="true" width="0" height="0" className="absolute">
      <defs>
        {TINTS.map((tint) => {
          const [r, g, b] = [0, 1, 2].map((i) => channel(TINT_HEX[tint], i));
          return (
            // The region is wide because an opening capsule's lid and film
            // reach well outside its own box, and a filter clips to its region.
            <filter
              key={tint}
              id={`capsule-tint-${tint}`}
              x="-100%"
              y="-100%"
              width="300%"
              height="300%"
              colorInterpolationFilters="sRGB"
            >
              <feColorMatrix
                type="matrix"
                values={`${r} 0 0 0 0  0 ${g} 0 0 0  0 0 ${b} 0 0  0 0 0 1 0`}
              />
            </filter>
          );
        })}
      </defs>
    </svg>
  );
}
