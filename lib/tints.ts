/**
 * Capsule tints. Kept apart from lib/projects.ts because that module reads the
 * filesystem and so cannot be bundled for the browser, while client components
 * (the project card, the capsule) still need these values.
 */
export const TINTS = ["plum", "clay", "sage", "ash", "iris", "mint"] as const;
export type Tint = (typeof TINTS)[number];

/** The muted tint per capsule. Mirrors the custom properties in globals.css. */
export const TINT_HEX: Record<Tint, string> = {
  plum: "#c9a6cf", // AI Usage Portal
  clay: "#c4a79b",
  sage: "#a8b4a3",
  ash: "#b1aab8",
  iris: "#a3acd9", // Mentor Matching Console: the demo's own blue, muted
  mint: "#a3cdb0", // StudySignal: the ring's green, muted
};

/**
 * The same colour at full strength, for type on the black page: the labels
 * and the accented line inside a project's case study. A capsule and the page
 * it opens are one colour, which is the point of the capsule.
 */
export const TINT_ACCENT: Record<Tint, string> = {
  plum: "#e3a6ee",
  clay: "#e9b49d",
  sage: "#a9d8a0",
  ash: "#c3b0e6",
  iris: "#8fa2ff",
  mint: "#8af0a8",
};

/**
 * The same colour again, dark enough to be type on the white page of a case
 * study (each is at least 4.5:1 on white).
 */
export const TINT_INK: Record<Tint, string> = {
  plum: "#8a3a9c",
  clay: "#a8502c",
  sage: "#2f7a2b",
  ash: "#6a47c2",
  iris: "#3f51c9",
  mint: "#177a3e",
};

/**
 * For the root layout's HTML: a case study opened directly is white from its
 * first paint, instead of black until React has started and
 * components/case/Ground has marked the root element with the project's tint.
 * Any mark turns the room white; Ground replaces this one with the tint.
 */
export const GROUND_FIRST = `if(/^\\/work\\/./.test(location.pathname))document.documentElement.dataset.ground="page"`;
