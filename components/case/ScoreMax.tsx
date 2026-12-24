"use client";

import { useState } from "react";

/**
 * Bidsight's core decision, as something to operate: mark a criterion as
 * unreadable and compare the two ways of grading what is left.
 *
 * The arithmetic is the demo's (lib/scoring.ts): Overall is the rounded mean
 * of the criteria that have evidence, and a criterion without evidence leaves
 * both the total and the maximum. The five scores are an example.
 */

const CRITERIA = [
  { name: "Submission window", score: 4, canMiss: false },
  { name: "Contract value", score: 3, canMiss: true },
  { name: "Dedicated headcount", score: 2, canMiss: false },
  { name: "On-site requirement", score: 4, canMiss: true },
  { name: "Track record", score: 5, canMiss: true },
] as const;

const pct = (total: number, max: number) => (max ? Math.round((total / max) * 100) : 0);

export function ScoreMax() {
  const [missing, setMissing] = useState([false, false, false, true, false]);

  const read: (number | null)[] = CRITERIA.map((c, i) => (missing[i] ? null : c.score));
  const valid = read.filter((s): s is number => s !== null);
  const overall = Math.round(valid.reduce((a, b) => a + b, 0) / valid.length);
  const total = valid.reduce((a, b) => a + b, 0) + overall;
  const max = (valid.length + 1) * 5;

  // The alternative: an unreadable criterion counts as zero.
  const zeroed: number[] = read.map((s) => s ?? 0);
  const zeroOverall = Math.round(zeroed.reduce((a, b) => a + b, 0) / zeroed.length);
  const zeroTotal = zeroed.reduce((a, b) => a + b, 0) + zeroOverall;

  const count = missing.filter(Boolean).length;

  return (
    <figure className="case-wide">
      <div className="mx-auto max-w-[46rem] rounded-2xl bg-void-lift p-5 ring-1 ring-inset ring-white/[0.07] md:rounded-3xl md:p-8">
        <p className="text-[1.0625rem] font-medium text-mist">One tender, six criteria</p>
        <p className="meta mt-1">Switch a criterion off to mark its evidence as unreadable</p>

        <ul className="m-0 mt-5 list-none p-0">
          {CRITERIA.map((c, i) => (
            <li key={c.name} className="flex min-h-[3.25rem] items-center gap-4 border-t border-white/[0.07]">
              <span className={`min-w-0 flex-1 text-[0.9375rem] transition-colors duration-[var(--dur-base)] ease-[var(--ease-out-soft)] ${missing[i] ? "text-mist-faint" : "text-mist"}`}>
                {c.name}
              </span>
              <span className="w-20 text-right text-[0.9375rem] tabular-nums text-mist">
                {missing[i] ? <span className="text-[#a04a00]">Unscored</span> : `${c.score} / 5`}
              </span>
              {c.canMiss ? (
                <label className="relative flex shrink-0 cursor-pointer items-center before:absolute before:-inset-x-2 before:-inset-y-1.5 before:content-['']">
                  <input
                    type="checkbox"
                    role="switch"
                    aria-label={`${c.name}: evidence found`}
                    checked={!missing[i]}
                    onChange={() => setMissing((was) => was.map((v, j) => (j === i ? !v : v)))}
                    className="peer sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className="relative h-[1.9375rem] w-[3.1875rem] rounded-full bg-mist/25 ring-1 ring-inset ring-[var(--mist-faint)] transition-colors duration-[var(--dur-base)] ease-[var(--ease-out-soft)] peer-checked:bg-signal-fill peer-checked:ring-transparent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-signal after:absolute after:left-[2px] after:top-[2px] after:h-[1.6875rem] after:w-[1.6875rem] after:rounded-full after:bg-void after:shadow-[0_1px_3px_rgb(0_0_0/0.25)] after:transition-transform after:duration-[var(--dur-base)] after:ease-[var(--ease-out-soft)] peer-checked:after:translate-x-5 motion-reduce:transition-none motion-reduce:after:transition-none"
                  />
                </label>
              ) : (
                <span aria-hidden="true" className="w-[3.1875rem] shrink-0" />
              )}
            </li>
          ))}
          <li className="flex min-h-[3.25rem] items-center gap-4 border-t border-white/[0.07]">
            <span className="min-w-0 flex-1 text-[0.9375rem] text-mist">
              Overall <span className="hidden text-mist-faint sm:inline">(mean of the scored criteria)</span>
            </span>
            <span className="w-20 text-right text-[0.9375rem] tabular-nums text-mist">{overall} / 5</span>
            <span aria-hidden="true" className="w-[3.1875rem] shrink-0" />
          </li>
        </ul>

        <div className="mt-2 grid gap-5 border-t border-white/[0.07] pt-5 sm:grid-cols-2 sm:gap-8">
          {[
            { label: "Left unscored", note: "What Bidsight does", total, max, strong: true },
            { label: "Counted as zero", note: "The alternative", total: zeroTotal, max: 30, strong: false },
          ].map((way) => (
            <div key={way.label}>
              <p className="meta">{way.note}</p>
              <p className="mt-1 text-[0.9375rem] text-mist">{way.label}</p>
              <p className="mt-2 text-[1.75rem] font-medium leading-none tracking-[-0.02em] tabular-nums text-mist">
                {way.total}
                <span className="text-mist-faint"> / {way.max}</span>
              </p>
              <div aria-hidden="true" className="mt-3 h-1.5 overflow-hidden rounded-full bg-mist/[0.1]">
                <div
                  className={`h-full origin-left rounded-full transition-transform duration-[var(--dur-slow)] ease-[var(--ease-out-soft)] motion-reduce:transition-none ${way.strong ? "bg-mist" : "bg-[#a04a00]"}`}
                  style={{ transform: `scaleX(${way.max ? way.total / way.max : 0})` }}
                />
              </div>
              <p className="meta mt-2 tabular-nums">{pct(way.total, way.max)}% of the maximum</p>
            </div>
          ))}
        </div>

        <p aria-live="polite" className="mt-5 min-h-[calc(5.8em+1.25rem)] border-t border-white/[0.07] pt-5 text-[0.9375rem] leading-[1.45] text-mist-dim sm:min-h-[calc(2.9em+1.25rem)]">
          {count === 0 ? (
            "With evidence for every criterion, both ways give the same grade."
          ) : (
            <>
              With {count} {count === 1 ? "criterion" : "criteria"} unreadable,{" "}
              <span className="text-mist">
                the tender is graded out of {max} and keeps {pct(total, max)}%
              </span>
              . Counting the gap as zero would drop it to {pct(zeroTotal, 30)}% for something nobody could read.
            </>
          )}
        </p>
      </div>

      <figcaption className="meta mx-auto mt-4 max-w-[42rem] leading-[1.45]">
        The five scores are an example. It uses the same scoring logic as the public demo: Overall is the rounded mean of the scored
        criteria, and an unscored criterion leaves both the total and the maximum.
      </figcaption>
    </figure>
  );
}
