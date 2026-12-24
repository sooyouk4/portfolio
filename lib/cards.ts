/**
 * Where a tile sits in the row of tiles on a wide screen. Five tiles are two
 * wide ones above three, and six are two wide ones above four; `data-left`
 * marks the ones at a right-hand edge, whose panel has to open leftwards
 * (globals.css, .card-more).
 */
export function cardPlace(i: number, count: number) {
  const five = count === 5;
  const six = count >= 6;
  const wide = (five || six) && i < 2;
  const left = five ? i === 1 || i === 4 : six ? i === 1 || (i >= 2 && (i - 2) % 4 >= 2) : i >= count - 2;
  return {
    className: `relative ${five ? (wide ? "lg:col-span-3" : "lg:col-span-2") : six ? (wide ? "lg:col-span-2" : "") : ""}`,
    "data-wide": wide ? "" : undefined,
    "data-left": left ? "" : undefined,
  };
}

const ROWS = "lg:grid-rows-[min(25rem,calc((100svh-7rem)*0.58))_min(18rem,calc((100svh-7rem)*0.42))]";

/** The grid's own classes for that many tiles. `fit` sizes the two rows to the window (the pinned scene). */
export function cardGrid(count: number, fit: boolean) {
  const rows = fit ? ROWS : "lg:grid-rows-[25rem_18rem]";
  if (count === 5) return `md:grid-cols-3 lg:grid-cols-6 ${rows}`;
  if (count >= 6) return `md:grid-cols-3 lg:grid-cols-4 ${rows}`;
  return "md:grid-cols-4";
}
