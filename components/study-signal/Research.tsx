import Image from "next/image";
import type { ReactNode } from "react";
import { ASSETS, FIRST_CONCEPT, HMW_CHOSEN, INTERVIEWS, TESTING, THEMES } from "./content";

/**
 * Part one: how the team got from "students get distracted" to a device on
 * the table. No film here, because none of this was filmed. It is the
 * team's own worksheets, sketches and words, set on the same black ground as
 * the product so the two halves read as one story.
 *
 * This is the short telling: five sections. The full one, with every
 * interview, cluster, pitch note and objection, is kept in
 * archive/study-signal-full, and content.ts still holds all of its words.
 */

export function Section({
  id,
  accent,
  eyebrow,
  title,
  lead,
  paper = false,
  children,
}: {
  id?: string;
  accent?: "focus" | "collab" | "break" | "warn" | "over";
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  /** Set on a light panel (.case-paper in globals.css). */
  paper?: boolean;
  children?: ReactNode;
}) {
  const section = (
    <section id={id} data-accent={accent} className="ss-section">
      <div className="ss-rise">
        <p className="ss-eyebrow">{eyebrow}</p>
        <h2 className="ss-h max-w-[18ch]">{title}</h2>
        {lead && <p className="ss-lead">{lead}</p>}
      </div>
      {children}
    </section>
  );
  return paper ? <div className="case-paper">{section}</div> : section;
}

/** A question the team wrote down, set as large as a headline. */
function Question({ children }: { children: ReactNode }) {
  return (
    <p className="ss-rise max-w-[24ch] text-[clamp(1.75rem,4.4vw,3.25rem)] font-medium leading-[1.1] tracking-[-0.034em] text-mist">
      {children}
    </p>
  );
}

function Paper({
  src,
  width,
  height,
  alt,
  className = "",
}: {
  src: string;
  width: number;
  height: number;
  alt: string;
  className?: string;
}) {
  return (
    <Image
      src={src}
      width={width}
      height={height}
      alt={alt}
      sizes="(max-width: 767px) 90vw, 30rem"
      className={`ss-paper h-auto w-full ${className}`}
    />
  );
}

/** The interviews shown: mine, and the two the rest of the story leans on. */
const SHOWN = INTERVIEWS.filter(({ by, who }) => by === "Sooyoung Kim" || /^(Allison|Carly)/.test(who));

const METHODS: [string, string][] = [
  [
    "Field observation",
    "Each of the five of us sat in Moffitt Library with an observation and empathy map, and wrote down what we saw.",
  ],
  [
    "Card sort",
    "A deck of things that might affect focus. Students sorted them into helps me focus, depends, and hurts my focus, then ranked their top three in each direction.",
  ],
  [
    "Guided tour",
    "Students walked us through where they study and how they set up, thinking out loud.",
  ],
  [
    "Three-day study journal",
    "Students logged each session themselves: where, how long, with whom, what affected their focus.",
  ],
];

export function Research() {
  const key = THEMES.filter((cluster) => cluster.key);
  const rest = THEMES.filter((cluster) => !cluster.key);

  return (
    <>
      {/* 1. Where it started, and how we asked */}
      <Section
        id="research"
        eyebrow="Where it started"
        title="A wider question than the one we ended up answering."
        lead="The brief was student life. We began with focus in general, and went to the library to watch it happen before asking anyone about it."
      >
        <div className="mt-16 md:mt-24">
          <Question>
            How might we help college students maintain focus and minimize
            distractions while studying?
          </Question>
        </div>

        <dl className="mt-14 grid gap-x-10 border-t border-rule md:mt-20 md:grid-cols-2">
          {METHODS.map(([term, detail]) => (
            <div key={term} className="ss-rise border-b border-rule py-5">
              <dt className="text-[1.1875rem] tracking-[-0.02em] text-mist">{term}</dt>
              <dd className="m-0 mt-1 text-[0.9375rem] leading-[1.45] text-mist-dim">
                {detail}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* 2. Interviews */}
      <Section
        paper
        eyebrow="Interviews"
        title="Seven students, seven study spaces."
        lead="Each of us wrote up what we heard as a short story with a moral. Three of the seven: one line from each student, and the moral as written."
      >
        <ul className="mt-14 grid gap-4 md:mt-20 md:grid-cols-2 md:gap-5 lg:grid-cols-4">
          {SHOWN.map((story, i) => (
            <li
              key={story.title}
              className={`ss-tile ss-rise flex flex-col p-6 md:p-7 ${
                i === 0 ? "md:col-span-2" : ""
              }`}
            >
              <p className="meta">{story.who}</p>
              <blockquote
                className={`m-0 mt-4 font-medium leading-[1.16] tracking-[-0.028em] text-mist ${
                  i === 0
                    ? "text-[clamp(1.5rem,2.6vw,2rem)]"
                    : "text-[1.3125rem]"
                }`}
              >
                “{story.quote}”
              </blockquote>

              {story.sketch && (
                <Image
                  src={story.sketch.src}
                  width={story.sketch.width}
                  height={story.sketch.height}
                  alt={story.sketch.alt}
                  sizes="(max-width: 767px) 90vw, 16rem"
                  className="ss-paper mt-6 h-auto w-full"
                />
              )}

              <div className="mt-auto pt-6">
                <p className="text-[0.9375rem] leading-[1.45] text-mist-dim">
                  {story.moral}
                </p>
                <p className="meta mt-4">
                  {story.title}. Interview by {story.by}.
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      {/* 3. Synthesis */}
      <Section
        eyebrow="Synthesis"
        title="Seven clusters. One of them cut both ways."
        lead="We put every note on the wall and grouped them. Friends turned up on both sides: they keep people on track, and they pull them off it."
      >
        <ul className="mt-14 grid gap-4 md:mt-20 md:grid-cols-2 md:gap-5">
          {key.map((cluster) => (
            <li key={cluster.theme} className="ss-tile ss-rise p-6 md:p-8">
              <h3 className="ss-accent text-[1.3125rem] leading-[1.18] tracking-[-0.022em]">
                {cluster.theme}
              </h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {cluster.notes.map((note) => (
                  <li
                    key={note}
                    className="rounded-md bg-mist/[0.07] px-2.5 py-1.5 text-[0.8125rem] leading-[1.25] tracking-[-0.006em] text-mist-dim"
                  >
                    {note}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <ul className="mt-8 border-t border-rule">
          {rest.map((cluster) => (
            <li
              key={cluster.theme}
              className="ss-rise border-b border-rule py-3.5 text-[0.9375rem] text-mist-dim"
            >
              {cluster.theme}
            </li>
          ))}
        </ul>

        <p className="ss-rise mt-12 max-w-[40rem] text-mist-dim md:mt-16">
          <strong className="font-semibold text-mist">
            One of my own insights from this step:
          </strong>{" "}
          phone distractions are not always caused by notifications. Students
          sometimes check their phones when they feel stuck on their work,
          which may explain why putting the phone away or turning off
          notifications does not always prevent it.
        </p>
      </Section>

      {/* 4. The question, and the first answer to it */}
      <Section
        paper
        eyebrow="First concept"
        title="A device that listens for talking."
        lead="Each insight became a question. We took forward the one about studying with friends, and idea number one was a small round device in the middle of the table, with a ring of light that changed with the noise in the room."
      >
        <div className="mt-16 md:mt-24">
          <Question>
            <span className="ss-accent">{HMW_CHOSEN}</span>
          </Question>
        </div>

        <div className="mt-14 grid items-start gap-10 md:mt-20 md:grid-cols-2 md:gap-14">
          <figure className="ss-rise m-0">
            <Paper
              src={`${ASSETS}/concept-sketch.webp`}
              width={1400}
              height={725}
              alt="The first sketch of StudySignal: a round device showing 28:31 with a blue arc for focus mode and a red arc for a noise warning, beside two phone screens for group goals and Study Sesh Wrapped."
            />
            <figcaption className="meta mt-4">
              The first sketch, from the ideation template.
            </figcaption>
          </figure>

          <dl className="border-t border-rule">
            {FIRST_CONCEPT.map(([term, detail]) => (
              <div key={term} className="ss-rise border-b border-rule py-4">
                <dt className="text-mist">{term}</dt>
                <dd className="m-0 mt-1 text-[0.9375rem] leading-[1.45] text-mist-dim">
                  {detail}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      {/* 5. What the pitch and the prototype did to it */}
      <Section
        eyebrow="Pitch and prototype"
        title="The class liked the problem and doubted the device."
        lead="We pitched it and collected the room’s notes. Then a low-fidelity paper prototype: a shared timer, a focus button, noise-based coloured lights. Three students used it."
      >
        <figure className="ss-rise m-0 mt-14 md:mt-20">
          <Image
            src={`${ASSETS}/prototype-1.webp`}
            width={1400}
            height={571}
            alt="Hands holding the first prototype: a small round paper puck with a hand-drawn timer face, on a wooden table."
            sizes="(max-width: 1072px) 100vw, 1024px"
            className="h-auto w-full rounded-2xl md:rounded-3xl"
          />
          <figcaption className="meta mt-4">Prototype one.</figcaption>
        </figure>

        <div className="mt-14 grid gap-4 md:mt-20 md:gap-5">
          {TESTING.map((row) => (
            <article
              key={row.who}
              className="ss-tile ss-rise grid gap-x-8 gap-y-5 p-6 md:grid-cols-[6rem_repeat(3,minmax(0,1fr))] md:p-8"
            >
              <h3 className="text-[1.5rem] tracking-[-0.024em]">{row.who}</h3>
              <div>
                <p className="meta">Feedback</p>
                <p className="mt-1 text-[0.9375rem] leading-[1.45] text-mist-dim">
                  {row.said}
                </p>
              </div>
              <div>
                <p className="meta">What we learned</p>
                <p className="mt-1 text-[0.9375rem] leading-[1.45] text-mist-dim">
                  {row.learned}
                </p>
              </div>
              <div>
                <p className="meta">Proposed change</p>
                <p className="ss-accent mt-1 text-[0.9375rem] leading-[1.45]">
                  {row.change}
                </p>
              </div>
            </article>
          ))}
        </div>

        <p className="ss-rise mt-10 max-w-[40rem] text-mist-dim">
          <strong className="font-semibold text-mist">What stayed the same:</strong>{" "}
          a physical, shared device was seen as valuable across all three
          interviews.
        </p>
      </Section>

      {/* 6. The assumption that flipped, and the problem it left */}
      <Section
        eyebrow="What changed our mind"
        title="Context matters more than volume."
        lead="Our first concept treated conversation noise as the main sign of distraction. Carly challenged that, and Maanya found studying with friends could help her study more productively."
      >
        <div className="mt-14 grid gap-4 md:mt-20 md:grid-cols-2 md:gap-5">
          <div className="ss-tile ss-rise p-6 md:p-9">
            <p className="meta">Our initial assumption</p>
            <p className="mt-3 text-[clamp(1.75rem,3.6vw,2.5rem)] font-medium leading-[1.08] tracking-[-0.034em] text-mist-faint line-through decoration-1">
              More talking = less focus
            </p>
          </div>
          <div className="ss-tile ss-rise p-6 md:p-9">
            <p className="meta">What we learned</p>
            <p className="ss-accent mt-3 text-[clamp(1.75rem,3.6vw,2.5rem)] font-medium leading-[1.08] tracking-[-0.034em]">
              Productivity isn’t just silent studying.
            </p>
          </div>
        </div>

        <p className="ss-rise ss-lead mt-20 md:mt-28">
          Lucy enjoys the motivation of studying with friends, but
          conversations can easily take over. By her own estimate, about this
          much of a typical hour.
        </p>
        <div className="ss-rise mt-10 md:mt-12">
          <p className="flex items-baseline gap-3">
            <span className="text-[clamp(4.5rem,15vw,10rem)] font-medium leading-[0.9] tracking-[-0.05em] text-mist">
              20
              <span className="text-mist-faint">/60</span>
            </span>
            <span className="text-[clamp(1.125rem,2vw,1.5rem)] text-mist-dim">
              minutes
            </span>
          </p>
          <div
            data-accent="over"
            className="mt-8 grid grid-cols-12 gap-1.5 md:gap-2.5"
            role="img"
            aria-label="Twelve blocks of five minutes. Eight are study time, four are talking."
          >
            {Array.from({ length: 12 }, (_, i) => (
              <span
                key={i}
                className="h-9 rounded-md md:h-14 md:rounded-lg"
                style={{
                  background: i < 8 ? "color-mix(in srgb, var(--mist) 12%, transparent)" : "var(--ss-accent)",
                }}
              />
            ))}
          </div>
          <div data-accent="over" className="mt-3 flex justify-between text-[0.9375rem]">
            <span className="text-mist-dim">40 min study time</span>
            <span className="ss-accent">20 min talking</span>
          </div>
          <p className="meta mt-3">
            Source: Lucy’s interview estimate. One person’s estimate, not a
            measurement.
          </p>
        </div>

        <blockquote className="ss-rise m-0 mt-20 max-w-[22ch] text-[clamp(1.75rem,4.4vw,3.25rem)] font-medium leading-[1.1] tracking-[-0.034em] md:mt-28">
          “We usually refocus only when one person decides to lock in again.”
          <footer className="meta mt-4 font-normal">Lucy</footer>
        </blockquote>

        <div className="mt-16 md:mt-24">
          <p className="meta">Design opportunity</p>
          <div className="mt-3">
            <Question>
              How might we help groups recognize when they’re getting off
              track and refocus together, without losing the social benefits
              of studying with friends?
            </Question>
          </div>
        </div>
      </Section>
    </>
  );
}
