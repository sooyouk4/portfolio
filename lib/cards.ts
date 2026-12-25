/**
 * Where a tile sits in the row of tiles on a wide screen. Five tiles are two
 * wide ones above three, six are two wide ones above four and seven are three
 * above four; `data-left`
 * marks the ones at a right-hand edge, whose panel has to open leftwards
 * (globals.css, .card-more).
 */
export function cardPlace(i: number, count: number) {
  // Seven: three wide tiles above four. On a phone the first takes the full
  // width, so the other six pair up under it.
  if (count === 7) {
    const wide = i < 3;
    return {
      className: `relative ${i === 0 ? "max-md:col-span-2" : ""} ${wide ? "md:col-span-4" : "md:col-span-3"}`,
      "data-wide": wide ? "" : undefined,
      "data-left": i === 2 || i >= 5 ? "" : undefined,
    };
  }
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
  if (count === 7) return `md:grid-cols-12 ${rows}`;
  if (count === 5) return `md:grid-cols-3 lg:grid-cols-6 ${rows}`;
  if (count >= 6) return `md:grid-cols-3 lg:grid-cols-4 ${rows}`;
  return "md:grid-cols-4";
}
