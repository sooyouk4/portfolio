import Image from "next/image";
import { CompanionApp } from "./CompanionApp";
import { ASSETS } from "./content";
import { Modes } from "./Modes";
import { ProductFilm } from "./ProductFilm";
import { Session } from "./Session";
import { Refocus } from "./Refocus";
import { Section } from "./Research";

/**
 * Part two: the device, one behaviour per section.
 *
 * The team's work ends with the paper prototype in part one. Everything in
 * this part is the version I made alone after the class: modeled in Fusion,
 * given materials and rendered in Blender. The copy says "I" for the form and
 * keeps "we" only where it points back at a decision the team made.
 *
 * Each section opens by naming the finding it answers, so the films read as
 * consequences of the research above them rather than as a product page that
 * happens to follow it.
 */

/** The line that ties a section back to part one. */
function From({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-8 max-w-[36rem] border-l border-rule pl-4 text-[0.9375rem] leading-[1.45] text-mist-dim">
      {children}
    </p>
  );
}

const FORM = [
  {
    src: `${ASSETS}/tent-key.webp`,
    alt: "Close view of the top edge of the device: a raised bar of light, glowing purple, above the screen in Collaborate mode.",
    title: "Press the light to switch modes",
    body: "The raised key helps prevent accidental mode changes.",
  },
  {
    src: `${ASSETS}/tent-side.webp`,
    alt: "The device from above: the light key glows green on the top edge, and the screens on the front and the back both read 17:30.",
    title: "The same time on both sides",
    body: "The front and back screens show one countdown.",
  },
  {
    src: `${ASSETS}/tent-speaker.webp`,
    alt: "Close view of the side of the device: a grid of small round speaker ports beside the edge of the screen, which reads Focus, 17:30, and the light glowing green on top.",
    title: "A sound when the mode changes",
    body: "Sixteen speaker ports on the side.",
  },
];

export function Product() {
  return (
    <>
      <Section
        accent="focus"
        eyebrow="The product"
        title="A shared timer for the middle of the table"
        lead="After the course ended, I developed the paper prototype into a tabletop device with a screen on both sides, so everyone at the table can read it."
      >
        <From>
          The three students who tried the paper prototype all valued having
          a physical, shared device, so I kept one object for the whole
          group.
        </From>

        <ProductFilm className="mt-10 md:mt-14" />

        <figure className="ss-rise mt-12 md:mt-16">
          <Image
            src={`${ASSETS}/tent-light-focus.webp`}
            alt="The device on a white ground: a low wedge of silver metal with a black screen that reads Focus, 25:00, a green progress bar under the time and a thin green light along the top edge."
            width={1920}
            height={1080}
            sizes="(max-width: 1071px) 100vw, 61rem"
            className="h-auto w-full rounded-2xl md:rounded-3xl"
          />
          <figcaption className="meta mt-4 leading-[1.45]">
            The screen shows the mode, the time left and a progress bar. The
            light on top shows the mode from across the table.
          </figcaption>
        </figure>

        <ul className="mt-12 grid gap-4 md:mt-16 md:grid-cols-3 md:gap-5">
          {FORM.map((item) => (
            <li key={item.title} className="ss-rise">
              <Image
                src={item.src}
                alt={item.alt}
                width={1920}
                height={1280}
                sizes="(max-width: 767px) 100vw, 21rem"
                className="h-auto w-full rounded-2xl md:rounded-3xl"
              />
              <h3 className="mt-5 text-[1.3125rem] tracking-[-0.02em]">{item.title}</h3>
              <p className="mt-1 text-[0.9375rem] leading-[1.45] text-mist-dim">
                {item.body}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Modes */}
      <Section
        accent="focus"
        eyebrow="Three modes"
        title="Focus, Collaborate and Break"
        lead="Three modes, each with its own color and timer length. Each press of the light key moves to the next one."
      >
        <From>
          Carly, one of the students who tried the paper prototype, pointed out that a loud conversation could be part of the
          work. We dropped the sound sensor and let groups choose Focus,
          Collaborate or Break.
        </From>
        <Modes />
      </Section>

      {/* One session, moment by moment */}
      <Section
        accent="break"
        eyebrow="In use"
        title="A study session"
        lead="Choose a moment to see how the timer changes during a session."
      >
        <Session />
      </Section>

      <Refocus />
      <CompanionApp />
    </>
  );
}
