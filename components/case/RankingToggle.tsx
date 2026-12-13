"use client";

import { useState } from "react";
import data from "@/content/data/mentor-ranking.json";

/**
 * The case study's central claim, as something to operate: switch the Industry
 * criterion off and watch companies from unrelated markets climb the ranking.
 * The other four criteria are here too, smaller, because the product has five.
 *
 * Nothing here is computed. Every ordering is the live demo's own output for
 * the same applicant, one per combination of criteria
 * (scripts/capture-mentor-ranking.mjs takes them), so the widget cannot drift
 * from what the product does.
 */

type Relation = "same" | "near" | "cross";
type Row = [name: string, score: number, relation: Relation];

const RELATION: Record<Relation, string> = {
  same: "Same industry",
  near: "Nearby industry",
  cross: "Cross-industry",
};

const ROW = 3.25; // rem
const runs = data.runs as unknown as Record<string, Row[]>;
const names = [...new Set(Object.values(runs).flatMap((rows) => rows.map(([name]) => name)))];
const anyRow = (name: string) =>
  Object.values(runs).flatMap((rows) => rows).find(([n]) => n === name)!;

const ordinal = (n: number) =>
  `${n}${["th", "st", "nd", "rd"][n % 10 < 4 && (n < 11 || n > 13) ? n % 10 : 0]}`;

export function RankingToggle() {
  const [on, setOn] = useState([true, true, true, true, true]);
  const industry = on[0];
  const rows = runs[on.map((v) => (v ? 1 : 0)).join("")];
  // As in the product: at least one criterion always stays on.
  const last = on.filter(Boolean).length === 1;
  const toggle = (i: number) =>
    setOn((was) => (was[i] && was.filter(Boolean).length === 1 ? was : was.map((v, j) => (j === i ? !v : v))));

  const outsiders = rows.filter(([, , relation]) => relation === "cross").length;
  const place = rows.findIndex(([name]) => name === data.lookalike);

  return (
    <figure className="case-wide">
      <div className="mx-auto max-w-[46rem] rounded-2xl bg-void-lift p-5 ring-1 ring-inset ring-white/[0.07] md:rounded-3xl md:p-8">
        <div className="flex items-center justify-between gap-6">
          <div>
            <p className="text-[1.0625rem] font-medium text-mist">
              Mentors ranked for Kestrel Studio
            </p>
            <p className="meta mt-1">Marketing video generation, Enterprise Software</p>
          </div>

          <label className="relative flex shrink-0 cursor-pointer items-center gap-3 before:absolute before:inset-x-0 before:-inset-y-1.5 before:content-['']">
            <span className="text-[0.9375rem] text-mist">Industry</span>
            <input
              type="checkbox"
              role="switch"
              checked={industry}
              disabled={industry && last}
              onChange={() => toggle(0)}
              className="peer sr-only"
            />
            <span
              aria-hidden="true"
              className="relative h-[1.9375rem] w-[3.1875rem] rounded-full bg-mist/25 ring-1 ring-inset ring-[var(--mist-faint)] transition-colors duration-[var(--dur-base)] ease-[var(--ease-out-soft)] peer-checked:bg-signal-fill peer-checked:ring-transparent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-signal after:absolute after:left-[2px] after:top-[2px] after:h-[1.6875rem] after:w-[1.6875rem] after:rounded-full after:bg-void after:shadow-[0_1px_3px_rgb(0_0_0/0.25)] after:transition-transform after:duration-[var(--dur-base)] after:ease-[var(--ease-out-soft)] peer-checked:after:translate-x-5 motion-reduce:transition-none motion-reduce:after:transition-none"
            />
          </label>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="meta mr-1">Also weighing</span>
          {data.criteria.slice(1).map((name, k) => {
            const i = k + 1;
            return (
              <label key={name} className="relative cursor-pointer before:absolute before:inset-x-0 before:-inset-y-1 before:content-['']">
                <input
                  type="checkbox"
                  checked={on[i]}
                  disabled={on[i] && last}
                  onChange={() => toggle(i)}
                  className="peer sr-only"
                />
                <span className="block rounded-full px-3 py-1.5 text-[0.8125rem] text-mist-faint ring-1 ring-inset ring-white/10 transition-colors duration-[var(--dur-base)] ease-[var(--ease-out-soft)] peer-checked:bg-mist/[0.1] peer-checked:text-mist peer-checked:ring-transparent peer-disabled:cursor-not-allowed peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-signal">
                  {name}
                </span>
              </label>
            );
          })}
        </div>

        {/* The rows below keep one fixed order in the page so each can slide
            to its new place; this is the same ranking in reading order. */}
        <ol className="sr-only">
          {rows.map(([name, score, relation]) => (
            <li key={name}>
              {name}, {score}, {RELATION[relation]}
            </li>
          ))}
        </ol>

        <ol
          aria-hidden="true"
          className="relative mt-5 list-none p-0"
          style={{ height: `${ROW * 10}rem` }}
        >
          {names.map((name) => {
            const index = rows.findIndex(([n]) => n === name);
            const shown = index !== -1;
            const [, score, relation] = shown
              ? rows[index]
              : anyRow(name);
            const lookalike = name === data.lookalike;

            return (
              <li
                key={name}
                className="absolute inset-x-0 top-0 flex items-center gap-3 border-t border-white/[0.07] transition-[transform,opacity] duration-[var(--dur-slow)] ease-[var(--ease-out-soft)] motion-reduce:transition-none md:gap-4"
                style={{
                  height: `${ROW}rem`,
                  transform: `translateY(${(shown ? index : 10) * ROW}rem)`,
                  opacity: shown ? 1 : 0,
                }}
              >
                <span className="w-5 text-right text-[0.9375rem] tabular-nums text-mist-faint">
                  {shown ? index + 1 : ""}
                </span>
                <span className="min-w-0 flex-1">
                  <span
                    className={`block truncate text-[0.9375rem] ${lookalike ? "font-medium text-[#a04a00]" : "text-mist"}`}
                  >
                    {name}
                  </span>
                  <span className="flex items-center gap-1.5 text-[0.75rem] text-mist-faint">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${relation === "cross" ? "bg-[#a04a00]" : relation === "near" ? "bg-mist-faint" : "bg-[#1f8a3b]"}`}
                    />
                    {RELATION[relation]}
                  </span>
                </span>
                <span className="hidden h-1 w-28 overflow-hidden rounded-full bg-mist/[0.1] sm:block md:w-40">
                  <span
                    className={`block h-full origin-left rounded-full transition-transform duration-[var(--dur-slow)] ease-[var(--ease-out-soft)] motion-reduce:transition-none ${lookalike ? "bg-[#a04a00]" : "bg-mist-dim"}`}
                    style={{ transform: `scaleX(${score / 100})` }}
                  />
                </span>
                <span className="w-7 text-right text-[0.9375rem] tabular-nums text-mist">
                  {score}
                </span>
              </li>
            );
          })}
        </ol>

        <p aria-live="polite" className="mt-5 border-t border-white/[0.07] pt-5 text-[0.9375rem] leading-[1.45] text-mist-dim">
          {industry ? "With Industry on, " : "With Industry off, "}
          <span className="text-mist">
            {outsiders} of the 10 come from a different industry
          </span>
          , and {data.lookalike}, the jewelry company that shares Kestrel's
          vocabulary, is {ordinal(place + 1)} with a score of {rows[place][1]}.
        </p>
      </div>

      <figcaption className="meta mx-auto mt-4 max-w-[42rem] leading-[1.45]">
        {data.source}
      </figcaption>
    </figure>
  );
}
