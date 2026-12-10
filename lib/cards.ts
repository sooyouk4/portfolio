/**
 * Where a tile sits in the row of tiles on a wide screen. Five tiles are two
 * wide ones above three; `data-left` marks the ones at a right-hand edge,
 * whose panel has to open leftwards (globals.css, .card-more).
 */
export function cardPlace(i: number, count: number) {
  const five = count > 4;
  const wide = five && i < 2;
  const left = five ? i === 1 || i === count - 1 : i >= count - 2;
  return {
    className: `relative ${five ? (wide ? "lg:col-span-3" : "lg:col-span-2") : ""}`,
    "data-wide": wide ? "" : undefined,
    "data-left": left ? "" : undefined,
  };
}
