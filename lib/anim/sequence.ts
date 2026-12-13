/**
 * The hero, as data.
 *
 * Every position is a fraction of the pinned scroll (0 → 1). The component
 * that plays this (components/hero/CapsuleSequence.tsx) contains wiring and no
 * numbers, so retiming the hero means editing this file and nothing else.
 *
 *   1  approach   hard in on the glass sphere, pulling back to the whole machine
 *   2  turn       the crank turns once and one capsule comes out
 *   3  hello      it opens in the middle of the screen over the introduction
 *   4  turn       the crank turns again; one capsule per project, in a run
 *   5  work       they open over their cards; the machine falls back
 *
 * The introduction's turn was taken out for a while, when the introduction
 * moved to /about, and the first screen carried a line of text instead. It is
 * back: the first thing the machine gives is who made the site.
 */

export type Win = readonly [start: number, end: number];

export const ACT = {
  approach: [0.0, 0.12] as Win,
  titleOut: [0.025, 0.08] as Win,

  /** The first turn of the handle, and the capsule it gives. */
  turn1: [0.14, 0.3] as Win,
  /** The machine leaves the stage while the introduction is up. */
  aside: [0.262, 0.33] as Win,
  lid1: [0.33, 0.395] as Win,
  intro: [0.375, 0.455] as Win,
  introOut: [0.525, 0.57] as Win,
  back: [0.545, 0.6] as Win,

  /** The second turn. */
  turn2: [0.6, 0.748] as Win,
  /** When the first of the project capsules starts to fall. */
  drop4: [0.6875, 0.8565] as Win,
  recede: [0.735, 0.8565] as Win,
  lid4: [0.8496, 0.9037] as Win,

  cards: [0.89, 0.971] as Win,
} as const;

/** The introduction's capsule: when it starts to fall, and how long each leg takes. */
export const HELLO = { start: 0.234, fall: 0.02, bounce: 0.011, travel: 0.075 } as const;
export const INTRO = { riseY: 22, stagger: 0.16 } as const;

/**
 * Act 4 runs one capsule after another through the same opening. `each` is one
 * capsule's whole journey as a fraction of the scroll; `fall` and `bounce` are
 * fractions of `each`, and the travel out to its card takes what is left.
 * `stagger` has to exceed the fall-plus-bounce so two are never in the opening
 * at once.
 */
export const RUN = { each: 0.097, stagger: 0.0236, fall: 0.2, bounce: 0.1 } as const;
export const OPEN4_STAGGER = 0.2;
export const CARD_STAGGER = 0.14;

/** Act 1. Scale is about the sphere's centre, so the glass fills the screen. */
export const APPROACH = { scaleFrom: 2.6, scaleTo: 1, yFrom: 13, yTo: 0 } as const;

/** One full turn, a little past it, and back: weight, then settling. */
export const CRANK_TURN = { turn: 360, overshoot: 13, settleAt: 0.76 } as const;

/** `bounce` is in stage units. */
export const DROP = { spin: 34, bounce: 9 } as const;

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
export const SCENE_VH = { desktop: 4.2, mobile: 3.8 } as const;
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
export const HOLD = 0.125;
