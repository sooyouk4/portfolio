/**
 * The hero, as data.
 *
 * Every position is a fraction of the pinned scroll (0 → 1). The component
 * that plays this (components/hero/CapsuleSequence.tsx) contains wiring and no
 * numbers, so retiming the hero means editing this file and nothing else.
 *
 *   1  approach   hard in on the glass sphere, pulling back to the whole machine
 *   2  turn       the crank turns once; one capsule per project, in a run
 *   3  work       they open over their cards; the machine falls back
 *
 * There used to be a turn before this one, which dispensed a capsule holding
 * the introduction. The introduction now has a page of its own (/about), and
 * the scene is a little over half its old length.
 */

export type Win = readonly [start: number, end: number];

export const ACT = {
  approach: [0.0, 0.2] as Win,
  titleOut: [0.04, 0.13] as Win,

  /** The one turn of the handle. */
  turn2: [0.24, 0.52] as Win,
  /** When the first of the project capsules starts to fall. */
  drop4: [0.405, 0.724] as Win,
  recede: [0.495, 0.724] as Win,
  lid4: [0.711, 0.813] as Win,

  cards: [0.787, 0.94] as Win,
} as const;

/**
 * Act 4 runs one capsule after another through the same opening. `each` is one
 * capsule's whole journey as a fraction of the scroll; `fall` and `bounce` are
 * fractions of `each`, and the travel out to its card takes what is left.
 * `stagger` has to exceed the fall-plus-bounce so two are never in the opening
 * at once.
 */
export const RUN = { each: 0.183, stagger: 0.0445, fall: 0.2, bounce: 0.1 } as const;
export const OPEN4_STAGGER = 0.2;
export const CARD_STAGGER = 0.14;

/** Act 1. Scale is about the sphere's centre, so the glass fills the screen. */
export const APPROACH = { scaleFrom: 2.6, scaleTo: 1, yFrom: 13, yTo: 0 } as const;

/** One full turn, a little past it, and back: weight, then settling. */
export const CRANK_TURN = { turn: 360, overshoot: 13, settleAt: 0.76 } as const;

/** `bounce` is in stage units. */
export const DROP = { spin: 34, bounce: 9 } as const;

/**
 * Act 3 needs room beside the machine for the introduction. On wide screens
 * the machine steps aside by this fraction of the viewport width; on narrow
 * ones there is no "beside", so it dims to this opacity instead.
 */
/** While the introduction is up, the machine leaves the stage entirely. */
export const ASIDE = { dim: 0 } as const;

/**
 * Opening. The closed render gives way to the opened one over the first
 * `swap` of the window, while the lid lifts clear (percent of the capsule's
 * own size) and tips back.
 */
export const LID = {
  swap: 0.22,
  lift: -46,
  shift: 40,
  tilt: -9,
  bloomPeak: 0.85,
  bloomSettle: 0.3,
} as const;
export const RECEDE = { opacity: 0.05, scale: 0.94 } as const;
export const CARD = { riseY: 34, scaleFrom: 0.97 } as const;

/** Scroll length under the pin, in viewport heights. */
export const SCENE_VH = { desktop: 3.4, mobile: 3 } as const;
export const MOBILE_MAX = 767;

export const EASE = {
  approach: "power2.inOut",
  crankLeadIn: "power2.in",
  settle: "power2.out",
  fall: "power2.in",
  bounceUp: "power2.out",
  bounceDown: "power2.in",
  travel: "power2.inOut",
  hinge: "power3.out",
  rise: "power2.out",
  fade: "none",
} as const;

/**
 * Extra timeline after the last act, as a fraction of the acts' own length,
 * during which nothing moves. About one screen of scrolling on a desktop.
 * The ACT windows above are fractions of the acts, not of acts plus hold.
 */
export const HOLD = 0.22;
