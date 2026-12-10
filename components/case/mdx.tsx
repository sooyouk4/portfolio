import Image from "next/image";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { Compare } from "./Compare";
import { Demo } from "./Demo";
import { RankingToggle } from "./RankingToggle";
import { Section } from "./Section";
import { Palette, TypeScale } from "./System";
import { Walkthrough } from "./Walkthrough";

/**
 * What a case study is written in.
 *
 * The page lays these out (see `.case` in globals.css): prose keeps a reading
 * measure, and a <Figure> or <Spec> is allowed to run wider than the text it
 * interrupts. Nothing here sets its own width for that reason.
 */

/** The one-paragraph statement of the project, set large under the title. */
export function Deck({ children }: { children: ReactNode }) {
  return (
    <div className="case-deck text-[clamp(1.25rem,2.2vw,1.625rem)] leading-[1.32] tracking-[-0.02em] text-mist [&>p]:m-0">
      {children}
    </div>
  );
}

/** An aside about the material itself, such as where the screens come from. */
export function Note({ children }: { children: ReactNode }) {
  return (
    <aside className="rounded-2xl bg-void-lift px-5 py-4 text-[0.9375rem] leading-[1.5] text-mist-dim [&>p]:m-0">
      {children}
    </aside>
  );
}

/** A sentence worth stopping on. */
export function Quote({ children }: { children: ReactNode }) {
  return (
    <blockquote className="case-wide py-4 text-[clamp(1.5rem,3.4vw,2.5rem)] font-medium leading-[1.14] tracking-[-0.03em] text-mist [&>p]:m-0">
      {children}
    </blockquote>
  );
}

/**
 * A screenshot. Nearly every one in the library is 1920 by 1200; one that is
 * a part of a screen gives its own height.
 *
 * `size` keeps a page's pictures from all being the same block:
 *   full   the width of the section (the default)
 *   aside  smaller and set to the right, its caption beside it on the left
 *   bleed  larger, running out of the section towards the edge of the window
 * On a narrow screen all three are the full width.
 */
export function Figure({
  src,
  alt,
  caption,
  height = 1200,
  size = "full",
}: {
  src: string;
  alt: string;
  caption?: string;
  height?: number;
  size?: "full" | "aside" | "bleed";
}) {
  return (
    <figure className={`case-wide case-figure-${size}`}>
      <Image
        src={src}
        alt={alt}
        width={1920}
        height={height}
        sizes={size === "bleed" ? "(max-width: 1072px) 100vw, 1400px" : "(max-width: 1072px) 100vw, 1024px"}
        className="h-auto w-full rounded-xl ring-1 ring-white/10 md:rounded-2xl"
      />
      {caption && (
        <figcaption className="meta mx-auto mt-4 max-w-[42rem] leading-[1.45]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/** Named parts of a system, one row each. */
export function Spec({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="border-t border-rule">
      {rows.map(([term, detail]) => (
        <div
          key={term}
          className="grid gap-x-8 gap-y-1 border-b border-rule py-4 md:grid-cols-[9rem_minmax(0,1fr)]"
        >
          <dt className="text-mist">{term}</dt>
          <dd className="m-0 text-mist-dim">{detail}</dd>
        </div>
      ))}
    </dl>
  );
}

/** A small table: the first row is the header. */
export function Table({ rows }: { rows: string[][] }) {
  const [head, ...body] = rows;
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-[0.9375rem]">
        <thead>
          <tr>
            {head.map((cell, i) => (
              <th key={i} scope="col" className="border-b border-rule py-3 pr-6 font-normal text-mist-faint last:pr-0">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {body.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, i) => (
                <td key={i} className={`border-b border-rule py-3 pr-6 align-top tabular-nums last:pr-0 ${i === 0 ? "text-mist" : "text-mist-dim"}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Stands in for a section whose copy has not been supplied yet. */
export function Pending() {
  return <p className="text-mist-faint">To come.</p>;
}

/**
 * Holds the place of a screenshot that has not been taken yet, and says
 * which one. Deliberately not a picture: nobody should mistake it for one.
 */
function Shot({ todo }: { todo: string }) {
  return (
    <div className="case-wide flex aspect-[16/6] items-center justify-center rounded-2xl border border-dashed border-rule px-6 text-center text-[0.9375rem] text-mist-faint">
      Screenshot to come: {todo}
    </div>
  );
}

/**
 * Parallel points as cards, for when a list is really three things side by
 * side. The same tile StudySignal's page uses.
 */
function Cards({ items }: { items: [title: string, body: string][] }) {
  return (
    <ul
      className={`case-wide grid list-none gap-4 p-0 md:gap-5 ${items.length % 2 === 0 ? "md:grid-cols-2" : "md:grid-cols-3"}`}
    >
      {items.map(([title, body]) => (
        <li key={title} className="ss-tile m-0 p-6 md:p-7">
          <h3 className="ss-accent m-0 text-[1.3125rem] leading-[1.18] tracking-[-0.022em]">
            {title}
          </h3>
          <p className="m-0 mt-3 text-[0.9375rem] leading-[1.45] text-mist-dim">{body}</p>
        </li>
      ))}
    </ul>
  );
}

/** One sentence set as large as a headline: the thing to take away. */
function Statement({ children }: { children: React.ReactNode }) {
  return (
    // A div, not a p: MDX wraps the text inside in a paragraph of its own.
    <div className="[&>p]:m-0 [&>p]:text-inherit [&>p]:[font-size:inherit] [&>p]:[line-height:inherit] case-wide max-w-[26ch] text-[clamp(1.75rem,4.4vw,3.25rem)] font-medium leading-[1.1] tracking-[-0.034em] text-mist">
      {children}
    </div>
  );
}

export const mdxComponents = {
  Deck,
  Note,
  Quote,
  Figure,
  Demo,
  Spec,
  Pending,
  Table,
  Compare,
  Cards,
  Shot,
  RankingToggle,
  Section,
  Statement,
  Walkthrough,
  TypeScale,
  Palette,
  h2: (props: ComponentPropsWithoutRef<"h2">) => (
    <h2
      className="display mt-[4.5rem] text-[clamp(1.75rem,3.4vw,2.5rem)] first:mt-0"
      {...props}
    />
  ),
  h3: (props: ComponentPropsWithoutRef<"h3">) => (
    <h3
      className="mt-12 text-[1.3125rem] font-medium leading-[1.2] tracking-[-0.02em]"
      {...props}
    />
  ),
  p: (props: ComponentPropsWithoutRef<"p">) => (
    <p className="text-mist-dim" {...props} />
  ),
  ul: (props: ComponentPropsWithoutRef<"ul">) => (
    <ul className="grid list-disc gap-3 pl-5 text-mist-dim marker:text-mist-faint" {...props} />
  ),
  ol: (props: ComponentPropsWithoutRef<"ol">) => (
    <ol className="grid list-decimal gap-3 pl-5 text-mist-dim marker:text-mist-faint" {...props} />
  ),
  strong: (props: ComponentPropsWithoutRef<"strong">) => (
    <strong className="font-semibold text-mist" {...props} />
  ),
  // Emphasis by tone, not slant: the site sets nothing in italics.
  em: (props: ComponentPropsWithoutRef<"em">) => (
    <em className="not-italic text-mist" {...props} />
  ),
  code: (props: ComponentPropsWithoutRef<"code">) => (
    <code
      className="rounded-md bg-void-lift px-1.5 py-0.5 font-mono text-[0.875em] tracking-normal text-mist"
      {...props}
    />
  ),
};
