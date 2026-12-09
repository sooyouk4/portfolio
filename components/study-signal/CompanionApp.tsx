"use client";

import { useState } from "react";

const RANGES = {
  Today: { focus: 48, of: 60, name: "Grace", over: 14, goals: [3, 4] },
  Week: { focus: 312, of: 420, name: "Grace", over: 41, goals: [11, 15] },
  All: { focus: 1140, of: 1500, name: "Grace", over: 126, goals: [38, 52] },
} as const;

type Range = keyof typeof RANGES;

/**
 * The companion app, built rather than pictured.
 *
 * The layout follows the screen on the concept poster: three ranges, a group
 * focus ring, and who ran over. The Goals row is the change the pitch
 * feedback asked for. Every number is sample data, and the name is the same
 * made-up Grace the check-in screen greets.
 *
 * It is a light interface on purpose: it is a phone in someone's hand after
 * the session, not part of the dark room the device sits in.
 */
export function CompanionApp() {
  const [range, setRange] = useState<Range>("Today");
  const data = RANGES[range];
  const share = data.focus / data.of;
  const R = 34;
  const C = 2 * Math.PI * R;

  return (
    <div className="mx-auto w-[min(100%,20.5rem)] rounded-[3.25rem] bg-[#1b1b1d] p-2.5 shadow-[0_0_0_1px_rgba(255,255,255,0.14),0_40px_120px_-30px_rgba(184,148,241,0.35)]">
      <div className="relative overflow-hidden rounded-[2.75rem] bg-[#f6f4fb] px-5 pb-8 pt-14 text-[#17161c]">
        <div className="absolute left-1/2 top-3 h-7 w-24 -translate-x-1/2 rounded-full bg-black" />

        <p className="text-[1.375rem] font-semibold tracking-[-0.03em]">StudySignal</p>

        <div
          role="tablist"
          aria-label="Range"
          className="mt-4 grid grid-cols-3 rounded-xl bg-white p-1 shadow-[0_0_0_1px_rgba(23,22,28,0.06)]"
        >
          {(Object.keys(RANGES) as Range[]).map((key) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={key === range}
              onClick={() => setRange(key)}
              className={`cursor-pointer rounded-lg py-2 text-[0.8125rem] font-medium tracking-[-0.01em] transition-colors duration-200 ${
                key === range ? "bg-[#e4d9fb] text-[#3d2a78]" : "text-[#5c5a66]"
              }`}
            >
              {key}
            </button>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between rounded-2xl bg-white p-4 shadow-[0_0_0_1px_rgba(23,22,28,0.06)]">
          <div>
            <p className="text-[0.8125rem] font-medium text-[#5c5a66]">Group Focus</p>
            <p className="tabular mt-1 text-[1.625rem] font-semibold leading-none tracking-[-0.03em]">
              {data.focus.toLocaleString("en-US")} min
            </p>
            <p className="tabular mt-1.5 text-[0.8125rem] text-[#5c5a66]">
              of {data.of.toLocaleString("en-US")} min
            </p>
          </div>
          <div className="relative h-[5.25rem] w-[5.25rem]">
            <svg viewBox="0 0 84 84" className="h-full w-full -rotate-90" aria-hidden>
              <circle cx="42" cy="42" r={R} fill="none" stroke="#ebe8f2" strokeWidth="8" />
              <circle
                cx="42"
                cy="42"
                r={R}
                fill="none"
                stroke="#3fcf7f"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={C}
                strokeDashoffset={C * (1 - share)}
                style={{ transition: "stroke-dashoffset 700ms cubic-bezier(0.22,1,0.36,1)" }}
              />
            </svg>
            <span className="tabular absolute inset-0 flex items-center justify-center text-[0.9375rem] font-semibold">
              {Math.round(share * 100)}%
            </span>
          </div>
        </div>

        <div className="mt-3 rounded-2xl bg-white p-4 shadow-[0_0_0_1px_rgba(23,22,28,0.06)]">
          <p className="text-[0.8125rem] font-medium text-[#5c5a66]">Goals</p>
          <div className="mt-2 flex items-baseline justify-between">
            <p className="tabular text-[1.0625rem] font-semibold tracking-[-0.02em]">
              {data.goals[0]} of {data.goals[1]} completed
            </p>
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#ebe8f2]">
            <div
              className="h-full rounded-full bg-[#8f6ee0] transition-[width] duration-700 ease-[var(--ease-out-soft)]"
              style={{ width: `${(data.goals[0] / data.goals[1]) * 100}%` }}
            />
          </div>
        </div>

        <div className="mt-3 rounded-2xl bg-white p-4 shadow-[0_0_0_1px_rgba(23,22,28,0.06)]">
          <p className="text-[0.8125rem] font-medium text-[#5c5a66]">Most Distracted</p>
          <div className="mt-2 flex items-center justify-between rounded-xl bg-[#ece4fc] px-3 py-2.5">
            <span className="flex items-center gap-2.5 text-[0.9375rem] font-medium">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#8f6ee0] text-[0.6875rem] font-semibold text-white">
                {data.name[0]}
              </span>
              {data.name}
            </span>
            <span className="tabular text-[0.9375rem] font-medium">{data.over} min</span>
          </div>
        </div>
      </div>
    </div>
  );
}
