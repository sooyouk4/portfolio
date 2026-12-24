"use client";

import { useState } from "react";

/**
 * The AI Usage Portal's three totals, as something to operate: choose a
 * figure and see which part of the month's API spend it counted.
 *
 * The three figures are the ones in the case study's table. The two
 * differences are subtractions of those figures and nothing else.
 */

const PROVIDER = 1165.02;
const PORTAL = 830.42;
const TOP_FIVE = 1078.59;

const usd = (n: number) => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const FIGURES = [
  {
    key: "hero",
    where: "Hero",
    value: PORTAL,
    counted: "Charges recorded in the portal",
    missing: "Billed by a provider, not yet recorded",
    text: "The most prominent figure on the dashboard showed only the charges recorded in the portal. Charges the providers had billed but the portal had not recorded yet were not in it.",
  },
  {
    key: "platform",
    where: "API spend by platform",
    value: PROVIDER,
    counted: "Everything the providers billed",
    missing: "",
    text: "This card read the provider consoles, so it had every charge. It was the only one of the three that matched the bill.",
  },
  {
    key: "divisions",
    where: "Top 5 divisions",
    value: TOP_FIVE,
    counted: "The five largest divisions",
    missing: "The sixth division",
    text: "This card also read the provider consoles, but listed only the five largest of six divisions. The sixth accounts for the rest.",
  },
] as const;

export function ThreeTotals() {
  const [index, setIndex] = useState(0);
  const figure = FIGURES[index];
  const gap = PROVIDER - figure.value;
  const share = figure.value / PROVIDER;

  return (
    <figure className="case-wide">
      <div className="mx-auto max-w-[46rem] rounded-2xl bg-void p-5 ring-1 ring-inset ring-white/[0.07] md:rounded-3xl md:p-8">
        <p className="text-[1.0625rem] font-medium text-mist">This month’s API spend, three ways</p>
        <p className="meta mt-1">Choose a figure to see what it counted</p>

        <div role="radiogroup" aria-label="Figure" className="mt-5 grid gap-2 sm:grid-cols-3">
          {FIGURES.map((f, i) => (
            <label key={f.key} className="relative cursor-pointer">
              <input
                type="radio"
                name="three-totals"
                checked={i === index}
                onChange={() => setIndex(i)}
                className="peer sr-only"
              />
              <span className="block rounded-2xl px-4 py-3 ring-1 ring-inset ring-white/10 transition-[background-color,box-shadow] duration-[var(--dur-base)] ease-[var(--ease-out-soft)] peer-checked:bg-void-lift peer-checked:ring-mist/60 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-signal motion-reduce:transition-none">
                <span className="meta block">{f.where}</span>
                <span className="mt-1 block text-[1.3125rem] font-medium tabular-nums text-mist">{usd(f.value)}</span>
              </span>
            </label>
          ))}
        </div>

        {/* The whole bar is what the providers billed; the filled part is
            what the chosen figure counted. */}
        <div className="mt-7">
          <div className="flex items-baseline justify-between gap-4">
            <span className="meta">Billed by the providers</span>
            <span className="text-[0.9375rem] tabular-nums text-mist">{usd(PROVIDER)}</span>
          </div>
          <div aria-hidden="true" className="mt-2 h-3 overflow-hidden rounded-full bg-[#a04a00]/25">
            <div
              className="h-full origin-left rounded-full bg-mist transition-transform duration-[var(--dur-slow)] ease-[var(--ease-out-soft)] motion-reduce:transition-none"
              style={{ transform: `scaleX(${share})` }}
            />
          </div>
          <dl className="mt-3 flex flex-col gap-x-8 gap-y-2 text-[0.9375rem] sm:flex-row">
            <div className="flex items-baseline justify-between gap-3 sm:justify-start">
              <dt className="flex items-center gap-2 text-mist-dim">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-mist" />
                {figure.counted}
              </dt>
              <dd className="m-0 tabular-nums text-mist">{usd(figure.value)}</dd>
            </div>
            {/* The row keeps its place when nothing is missing, so the card does not change height. */}
            <div className={`flex items-baseline justify-between gap-3 sm:justify-start ${gap > 0.005 ? "" : "invisible"}`} aria-hidden={gap <= 0.005}>
              <dt className="flex items-center gap-2 text-mist-dim">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#a04a00]/40" />
                {figure.missing || FIGURES[0].missing}
              </dt>
              <dd className="m-0 tabular-nums text-[#a04a00]">{usd(gap)}</dd>
            </div>
          </dl>
        </div>

        <p aria-live="polite" className="mt-5 min-h-[calc(7.25em+1.25rem)] border-t border-white/[0.07] pt-5 text-[0.9375rem] leading-[1.45] text-mist-dim sm:min-h-[calc(4.35em+1.25rem)]">
          {figure.text}
        </p>
      </div>

      <figcaption className="meta mx-auto mt-4 max-w-[42rem] leading-[1.45]">
        The three figures are from the demo’s dashboard before I added source labels. The two differences are
        subtractions of those figures.
      </figcaption>
    </figure>
  );
}
