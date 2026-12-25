import type { CSSProperties, ReactNode } from "react";
import { Results } from "./Brief";
import { CaseCapsule, Words, out } from "./CaseIntro";
import { HeroDark } from "./HeroDark";
import type { Tint } from "@/lib/tints";

/**
 * The top of a case study: the project's own screen (or film) across the
 * whole window in the dark, under the site header, with the capsule, the
 * title and one line over its head and the buttons at its foot.
 *
 * `children` is that screen. The styles are `.bleed-hero` in globals.css.
 *
 * The hero holds still for the first stretch of scrolling while it shrinks
 * into a square-cornered frame on black, and only then moves up with the
 * page. The track is the hero plus that stretch.
 */
export function BleedHero({
  tint,
  title,
  tagline,
  live,
  liveLabel,
  repo,
  jump,
  screen = false,
  children,
}: {
  tint: Tint;
  title: string;
  tagline?: string;
  live?: string;
  liveLabel?: string;
  repo?: string;
  /** A link to a part of this page, shown first among the buttons. */
  jump?: { label: string; href: string };
  /** The picture is a product screen: set it under the words, not behind them. */
  screen?: boolean;
  children: ReactNode;
}) {
  const titleWords = title.split(" ").length;
  const after = titleWords + (tagline ?? "").split(" ").filter(Boolean).length + 4;
  return (
    <div className="bleed-hero-track">
    <header className="bleed-hero">
      <HeroDark />
      <div className={`bleed-hero-ui case-fade${screen ? " bleed-hero-ui-screen" : ""}`} style={out(2)}>
        <div className="bleed-hero-pic">{children}</div>
      </div>
      <div aria-hidden="true" className="bleed-hero-veil" />
      <div className="bleed-hero-top">
        <CaseCapsule tint={tint} />
        <h1 className="display">
          <Words text={title} from={1} />
        </h1>
        {tagline && (
          <p>
            <Words text={tagline} from={titleWords + 1} />
          </p>
        )}
      </div>
      {(live || repo || jump) && (
        <div className="bleed-hero-fade">
        <div className="bleed-hero-foot case-out" style={out(after)}>
          {jump && (
            <a href={jump.href} className="pill">
              {jump.label}
            </a>
          )}
          {live && (
            <a href={live} target="_blank" rel="noreferrer" className="pill">
              {liveLabel ?? "Open the live demo"}
            </a>
          )}
          {repo && (
            <a href={repo} target="_blank" rel="noreferrer" className="pill pill-quiet">
              View the code
            </a>
          )}
        </div>
        </div>
      )}
    </header>
    </div>
  );
}

/**
 * Straight under the hero, centred: the facts on one line, the summary, the
 * problem as the one large sentence, the measured numbers where there are
 * any, and the two notes.
 */
export function BleedOpen({
  facts,
  summary,
  brief,
  results,
}: {
  facts: [string, string][];
  summary: string;
  brief?: { problem: string; did: string; result: string; resultLabel?: string };
  results?: { value: string; label: string }[];
}) {
  return (
    <div className="bleed-open mx-auto max-w-[64rem] px-6">
      <dl className="facts-line border-b border-rule py-6">
        {facts.map(([term, detail]) => (
          <div key={term}>
            <dt className="sr-only">{term}: </dt>
            <dd>{detail}</dd>
          </div>
        ))}
      </dl>
      <p className="bleed-summary">{summary}</p>
      {brief && <Reveal text={brief.problem} />}
      {results && <Results results={results} />}
      {brief && (
        <dl className="brief-notes">
          <div>
            <dt>What I did</dt>
            <dd>{brief.did}</dd>
          </div>
          <div>
            <dt>{brief.resultLabel ?? "Public demo"}</dt>
            <dd>{brief.result}</dd>
          </div>
        </dl>
      )}
    </div>
  );
}

/**
 * The problem sentence, one word at a time: each word comes up from grey as
 * the sentence is scrolled into the window (`.reveal` in globals.css). Where
 * scroll-driven animation is missing, or motion is reduced, it is plain text.
 */
function Reveal({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <p className="brief-lead reveal" style={{ "--n": words.length } as CSSProperties}>
      {words.map((word, i) => (
        <span key={i} style={{ "--i": i } as CSSProperties}>
          {i < words.length - 1 ? `${word} ` : word}
        </span>
      ))}
    </p>
  );
}
