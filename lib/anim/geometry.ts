/**
 * The machine's geometry contract.
 *
 * Every number here was measured off the master render
 * (art/master/machine-master.png) scaled to the stage, so a layer cut from
 * that render and a DOM element positioned from these numbers agree without
 * either knowing about the other. The stage is sized by CSS; everything inside
 * it is a percentage of it, so the machine scales with the viewport and no
 * layer needs to know the viewport exists.
 *
 * If the master is re-rendered, re-measure these and re-run
 * scripts/make-layers.mjs. Nothing else has to change.
 */

/** The master is 3712 x 4608; the stage is that divided by four. */
export const STAGE = { width: 928, height: 1152 } as const;
export const STAGE_ASPECT = `${STAGE.width} / ${STAGE.height}`;

/** The glass sphere. Used for the opening zoom, which is centred on it. */
export const SPHERE = { cx: 465, cy: 385, r: 325 } as const;

/**
 * The crank: the disc inside the boss that carries the S-curve handle. This is
 * the one part of the machine that moves, and the only thing a hand touches.
 */
export const CRANK = { cx: 465, cy: 780, r: 51 } as const;

/**
 * The collection opening. `floorY` is where a capsule comes to rest inside it.
 */
export const OPENING = {
  x: 395,
  y: 859,
  width: 139,
  height: 105,
  floorY: 957,
} as const;

/**
 * A dispensed capsule. Sized to pass the opening, which makes it smaller than
 * the ones piled in the sphere — the opening on the master is narrower than
 * those are.
 */
export const CAPSULE = { r: 44 } as const;

/** Where a dispensed capsule rests: centred in the opening, on its floor. */
export const REST = {
  x: OPENING.x + OPENING.width / 2,
  y: OPENING.floorY - CAPSULE.r,
} as const;

/** Fraction of the stage, for positioning DOM layers over the render. */
export const pct = {
  x: (units: number) => `${(units / STAGE.width) * 100}%`,
  y: (units: number) => `${(units / STAGE.height) * 100}%`,
  /** Widths and square sizes: always relative to stage WIDTH, which is how a
   *  uniformly scaled stage keeps circles circular. */
  size: (units: number) => `${(units / STAGE.width) * 100}%`,
};
