"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import data from "@/content/data/city-guess.json";

/**
 * The case study's question, handed to the reader: here are the five colors
 * of one street photograph, with sky and road removed. Seoul or Los Angeles?
 *
 * Nothing is computed here. Each palette is the notebook's own output for that
 * photograph (city-identity/scripts/export_guess.py writes the file), so the
 * game cannot drift from the analysis. Nothing is stored or sent anywhere.
 */

type City = "seoul" | "la";
type Round = {
  id: string;
  city: City;
  cityName: string;
  place: string;
  palette: [hex: string, weight: number][];
  width: number;
  height: number;
  by: string;
  year: string;
  source: string;
};

const pool = data.rounds as unknown as Round[];
const LENGTH = 10;
const CITIES: [City, string][] = [
  ["seoul", "Seoul"],
  ["la", "Los Angeles"],
];

/** Five from each city, in a random order. Called from a click, never during render. */
function deal(): Round[] {
  const shuffle = <T,>(items: T[]) => {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };
  const half = (city: City) => shuffle(pool.filter((r) => r.city === city)).slice(0, LENGTH / 2);
  return shuffle([...half("seoul"), ...half("la")]);
}

function Palette({ palette, className = "" }: { palette: Round["palette"]; className?: string }) {
  return (
    <div aria-hidden="true" className={`flex overflow-hidden ${className}`}>
      {palette.map(([hex, weight]) => (
        <span key={hex} style={{ background: hex, flexGrow: weight, flexBasis: 0 }} />
      ))}
    </div>
  );
}

export function PaletteGuess() {
  const [rounds, setRounds] = useState<Round[] | null>(null);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<City[]>([]);
  /** After the score: which of the missed rounds is being looked at again. */
  const [review, setReview] = useState<number | null>(null);
  const next = useRef<HTMLButtonElement>(null);

  const start = () => {
    setRounds(deal());
    setIndex(0);
    setAnswers([]);
    setReview(null);
  };

  const finished = rounds !== null && index >= rounds.length;
  const missed = rounds && finished ? rounds.map((r, i) => i).filter((i) => answers[i] !== rounds[i].city) : [];
  const reviewing = finished && review !== null;
  const done = finished && !reviewing;
  // The round on the stage: the one being played, or a missed one shown again.
  const at = reviewing ? missed[review] : index;
  const round = rounds && !done ? rounds[at] : null;
  const answer = round ? answers[at] : undefined;
  const answered = answer !== undefined;
  const score = rounds ? answers.filter((a, i) => a === rounds[i].city).length : 0;
  const right = (city: City) =>
    rounds ? rounds.filter((r, i) => r.city === city && answers[i] === city).length : 0;

  const choose = (city: City) => {
    if (answered) return;
    setAnswers((was) => [...was, city]);
    // Keyboard users land on the button that moves the game on.
    requestAnimationFrame(() => next.current?.focus({ preventScroll: true }));
  };

  return (
    <figure id="quiz" className="case-wide scroll-mt-20">
      <div className="mx-auto max-w-[46rem] rounded-2xl bg-void-lift p-5 ring-1 ring-inset ring-white/[0.07] md:rounded-3xl md:p-8">
        <div className="flex items-baseline justify-between gap-6">
          <p className="m-0 text-[1.0625rem] font-medium text-mist">Seoul or Los Angeles</p>
          <p className="meta m-0">
            {reviewing
              ? `Missed ${review! + 1} of ${missed.length}`
              : round
                ? `${index + 1} of ${rounds!.length}`
                : done
                  ? "Finished"
                  : `${LENGTH} palettes`}
          </p>
        </div>

        {/* One stage for every state, so nothing below it moves. */}
        <div className="relative mt-5 aspect-[4/3] overflow-hidden sm:aspect-[3/2] rounded-2xl bg-void">
          {rounds === null && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 px-6 text-center">
              <p className="m-0 max-w-[26rem] text-[1.0625rem] leading-[1.4] text-mist-dim">
                Each palette is five colors taken from one street photograph, with the sky and the
                road removed. Guess which city it came from.
              </p>
              <button type="button" className="pill" onClick={start}>
                Start
              </button>
            </div>
          )}

          {round && (
            <>
              <Palette key={round.id} palette={round.palette} className="absolute inset-0" />
              <Image
                key={`photo-${round.id}`}
                src={`/projects/city-identity/guess/${round.id}.webp`}
                alt={answered ? `Street photograph taken in ${round.place}, ${round.cityName}.` : ""}
                width={round.width}
                height={round.height}
                sizes="(max-width: 800px) 100vw, 736px"
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[var(--dur-slow)] ease-[var(--ease-out-soft)] motion-reduce:transition-none ${answered ? "opacity-100" : "opacity-0"}`}
              />
              {answered && (
                <Palette
                  palette={round.palette}
                  className="absolute inset-x-3 bottom-3 h-3 rounded-full ring-1 ring-black/10 md:inset-x-4 md:bottom-4"
                />
              )}
            </>
          )}

          {done && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 px-5 text-center sm:gap-2">
              <p className="m-0 text-[clamp(2.25rem,8vw,4rem)] font-medium leading-none tracking-[-0.03em] tabular-nums text-mist">
                {score} of {rounds!.length}
              </p>
              <p className="m-0 mt-1 text-[0.9375rem] leading-[1.45] tabular-nums text-mist sm:mt-2">
                Seoul {right("seoul")} of {LENGTH / 2}, Los Angeles {right("la")} of {LENGTH / 2}
              </p>
              <p className="m-0 max-w-[24rem] text-[0.9375rem] leading-[1.45] text-mist-dim">
                Guessing at random gets 5 on average. Color alone says less about the city than I
                expected.
              </p>
              <ol className="mt-2 flex list-none gap-1.5 p-0 sm:mt-4" aria-label="Your answers in order">
                {rounds!.map((r, i) => (
                  <li key={r.id} className="m-0">
                    <span className="sr-only">
                      {r.place}: {answers[i] === r.city ? "right" : "wrong"}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`block h-2 w-2 rounded-full ${answers[i] === r.city ? "bg-mist" : "ring-1 ring-inset ring-[var(--mist-faint)]"}`}
                    />
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>

        {/* A fixed height: the answer and its credit replace the prompt in place. */}
        <div aria-live="polite" className="mt-4 min-h-[3.25rem]">
          {round && !answered && (
            <p className="m-0 text-[0.9375rem] leading-[1.45] text-mist-dim">
              Wider bands cover more of the photograph.
            </p>
          )}
          {done && missed.length > 0 && (
            <button
              type="button"
              className="text-[0.9375rem] leading-[1.45] text-mist underline decoration-[var(--mist-faint)] underline-offset-4"
              onClick={() => setReview(0)}
            >
              {missed.length === 1 ? "See the one you missed" : `See the ${missed.length} you missed`}
            </button>
          )}
          {round && answered && (
            <>
              <p className="m-0 text-[0.9375rem] leading-[1.45] text-mist">
                {reviewing
                  ? `You chose ${answer === "seoul" ? "Seoul" : "Los Angeles"}.`
                  : answer === round.city
                    ? "Right."
                    : "Not this one."}{" "}
                {round.place}, {round.cityName}.
              </p>
              <p className="meta m-0 mt-1 text-[0.8125rem]">
                Photograph ©{" "}
                <a className="link" href={round.source} target="_blank" rel="noreferrer">
                  {round.by}, {round.year}
                </a>
                , via Mapillary, CC BY-SA
              </p>
            </>
          )}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          {round && !answered &&
            CITIES.map(([city, name]) => (
              <button
                key={city}
                type="button"
                className="pill pill-quiet min-h-[3rem] text-center"
                onClick={() => choose(city)}
              >
                {name}
              </button>
            ))}
          {reviewing && (
            <button
              type="button"
              className="pill col-span-2 min-h-[3rem] text-center"
              onClick={() => setReview(review! + 1 < missed.length ? review! + 1 : null)}
            >
              {review! + 1 < missed.length ? "Next missed palette" : "Back to the score"}
            </button>
          )}
          {round && answered && !reviewing && (
            <button
              ref={next}
              type="button"
              className="pill col-span-2 min-h-[3rem] text-center"
              onClick={() => setIndex((i) => i + 1)}
            >
              {index + 1 === rounds!.length ? "See the score" : "Next palette"}
            </button>
          )}
          {done && (
            <>
              <button type="button" className="pill pill-quiet min-h-[3rem] text-center" onClick={start}>
                Play again
              </button>
              <a href="#results" className="pill flex min-h-[3rem] items-center justify-center text-center">
                See the results
              </a>
            </>
          )}
          {rounds === null && <div aria-hidden="true" className="col-span-2 min-h-[3rem]" />}
        </div>
      </div>

      <figcaption className="meta mx-auto mt-4 max-w-[42rem] leading-[1.45]">
        24 photographs, three from each neighborhood, ten per game. Nothing is saved.
      </figcaption>
    </figure>
  );
}
