import Image from "next/image";
import { ASSETS } from "./content";
import { Film } from "./Film";
import { Modes } from "./Modes";
import { Session } from "./Session";
import { Refocus } from "./Refocus";
import { Section } from "./Research";
import { ScrubFilm } from "./ScrubFilm";

/**
 * Part two: the device, one behaviour per section.
 *
 * Each section opens by naming the finding it answers, so the films read as
 * consequences of the research above them rather than as a product page that
 * happens to follow it.
 */

/** The line that ties a section back to part one. */
function From({ children }: { children: React.ReactNode }) {
  return (
    <p className="ss-rise mt-8 max-w-[36rem] border-l border-rule pl-4 text-[0.9375rem] leading-[1.45] text-mist-dim">
      {children}
    </p>
  );
}

const FORM = [
  {
    src: `${ASSETS}/hero.webp`,
    alt: "The device from the front: a rounded pebble in gray knit fabric, with a tilted black glass screen and a green ring of light around it.",
    title: "A rounded body",
    body: "We designed the rounded body to fit between laptops.",
  },
  {
    src: `${ASSETS}/rear.webp`,
    alt: "The device from behind and to the side, showing the knit fabric body and a single USB-C port near the base.",
    title: "Knit fabric and a USB-C port",
    body: "Gray knit fabric covers the body. The only opening is a USB-C port at the back.",
  },
  {
    src: `${ASSETS}/macro.webp`,
    alt: "Close view of the light ring where it meets the knit fabric and the black glass.",
    title: "The ring",
    body: "A band of light between the fabric and the glass.",
  },
];

export function Product() {
  return (
    <>
      <ScrubFilm
        src={`${ASSETS}/orbit.mp4`}
        poster={`${ASSETS}/orbit-poster.webp`}
        alt="The camera moves around the device on a black ground. Its ring glows green."
        eyebrow="The product"
        title="A shared timer for the middle of the table"
        screens={3}
        beats={[
          {
            title: "One timer for the whole group",
            body: "The three students who tried the paper prototype all valued having a physical, shared device, so we kept one object for the whole group.",
            accent: "var(--ss-focus)",
            still: {
              src: `${ASSETS}/dark-green.webp`,
              alt: "The device on a black ground, ring glowing green, 25:00 on the screen.",
            },
          },
          {
            title: "An angled screen",
            body: "We angled the screen so people around the table could see the mode and time left. It has one button.",
            accent: "var(--ss-focus)",
          },
          {
            title: "A ring of light",
            body: "The light shows the current mode from across the table.",
            accent: "var(--ss-focus)",
          },
        ]}
      />

      <div data-accent="focus" className="mx-auto max-w-[64rem] px-6 pb-12">
        <ul className="grid gap-4 md:grid-cols-3 md:gap-5">
          {FORM.map((item) => (
            <li key={item.title} className="ss-rise">
              <Image
                src={item.src}
                alt={item.alt}
                width={1920}
                height={1275}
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

        {/* The one picture of it in use: every other render is the device
            alone on an empty ground. */}
        <figure className="ss-rise mt-12 md:mt-16">
          <Image
            src={`${ASSETS}/in-use.webp`}
            alt="The device on a long wooden library table in the evening, seen from a seat across it, past a laptop. Its green ring is the brightest color in the room. Two people study on the far side."
            width={1264}
            height={711}
            sizes="(max-width: 1071px) 100vw, 61rem"
            className="h-auto w-full rounded-2xl md:rounded-3xl"
          />
          <figcaption className="meta mt-4 leading-[1.45]">
            The light ring seen from across the table.
          </figcaption>
        </figure>
      </div>

      {/* Modes */}
      <Section
        accent="focus"
        eyebrow="Three modes"
        title="Focus, Collaborate and Break"
        lead="Three modes, each with its own color and timer length."
      >
        <From>
          Carly pointed out that a loud conversation could be part of the
          work. We dropped the sound sensor and let groups choose Focus,
          Collaborate or Break.
        </From>
        <Film
          src={`${ASSETS}/colors.mp4`}
          poster={`${ASSETS}/colors-poster.webp`}
          still={`${ASSETS}/dark-blue.webp`}
          alt="The ring changes from green to purple to sky blue."
          loop
          className="mt-10"
        />
        <Modes />

      </Section>

      {/* One session, moment by moment */}
      <Section
        accent="break"
        eyebrow="A session"
        title="One study session"
        lead="Choose a moment to see how the timer changes during a session."
      >
        <Session />
      </Section>

      <Refocus />

    </>
  );
}
