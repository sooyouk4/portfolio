import Image from "next/image";
import { ASSETS } from "./content";
import { Film } from "./Film";
import { Modes } from "./Modes";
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
      <span className="text-mist">From the research. </span>
      {children}
    </p>
  );
}

const FORM = [
  {
    src: `${ASSETS}/hero.webp`,
    alt: "The device from the front: a rounded pebble in grey knit fabric, with a tilted black glass screen and a green ring of light around it.",
    title: "A pebble",
    body: "A rounded square with no front edge to speak of, small enough to sit between laptops.",
  },
  {
    src: `${ASSETS}/rear.webp`,
    alt: "The device from behind and to the side, showing the knit fabric body and a single USB-C port near the base.",
    title: "Knit, and one port",
    body: "Grey knit fabric all the way round. The only opening is a USB-C port at the back.",
  },
  {
    src: `${ASSETS}/macro.webp`,
    alt: "Close view of the light ring where it meets the knit fabric and the black glass.",
    title: "The ring",
    body: "A band of light between the fabric and the glass. It is the part you read from across the table.",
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
        title="One signal, in the middle of the table."
        screens={3}
        beats={[
          {
            title: "It belongs to the table, not to a person.",
            body: "Across all three prototype interviews, a physical, shared device was the part people valued. So it is one object the whole group looks at.",
            accent: "var(--ss-focus)",
            still: {
              src: `${ASSETS}/dark-green.webp`,
              alt: "The device on a black ground, ring glowing green, 25:00 on the screen.",
            },
          },
          {
            title: "A screen tilted up at everyone.",
            body: "Black glass, leaning back so it reads from any seat. Mode, time left, and one button.",
            accent: "var(--ss-focus)",
          },
          {
            title: "And a ring of light around it.",
            body: "The ring says what the screen says, to people who are not looking at the screen.",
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
            alt="The device on a long wooden library table in the evening, seen from a seat across it, past a laptop. Its green ring is the brightest colour in the room. Two people study on the far side."
            width={1264}
            height={711}
            sizes="(max-width: 1071px) 100vw, 61rem"
            className="h-auto w-full rounded-2xl md:rounded-3xl"
          />
          <figcaption className="meta mt-4 leading-[1.45]">
            From a seat across the table. The ring reads before the screen does.
          </figcaption>
        </figure>
      </div>

      {/* Modes */}
      <Section
        accent="focus"
        eyebrow="Three modes"
        title="Talking is not the problem."
        lead="Three ways of working together, each with its own colour and its own length of time."
      >
        <From>
          Carly pointed out that noise is not an accurate measure of focus:
          productive discussion can be mistaken for distraction. So the device
          does not listen. The group tells it what kind of time this is.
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

        {/* Two behaviours around the modes, each a sentence rather than a
            section of its own. */}
        <dl className="mt-16 grid gap-x-10 border-t border-rule md:mt-24 md:grid-cols-2">
          <div className="ss-rise border-b border-rule py-6">
            <dt className="text-[1.3125rem] tracking-[-0.02em] text-mist">
              Tap in. Then put it down.
            </dt>
            <dd className="m-0 mt-2 text-mist-dim">
              Before the session starts, each person taps their phone on the
              device. It greets them by name, and they are locked in.
            </dd>
          </div>
          <div className="ss-rise border-b border-rule py-6">
            <dt className="text-[1.3125rem] tracking-[-0.02em] text-mist">
              The break starts itself.
            </dt>
            <dd className="m-0 mt-2 text-mist-dim">
              When Focus reaches 00:00, the device moves to Break on its own.
              Nobody has to be the one who calls it.
            </dd>
          </div>
        </dl>
      </Section>

      {/* Break overtime */}
      <ScrubFilm
        src={`${ASSETS}/overtime.mp4`}
        poster={`${ASSETS}/overtime-poster.webp`}
        alt="The Break timer reaches 00:00 and begins counting up. The ring shifts slowly from sky blue to yellow to red."
        eyebrow="Break overtime"
        title="Why it is called Signal."
        screens={2.5}
        beats={[
          {
            title: "The break ends.",
            body: "The timer reaches 00:00. Nothing rings, and nobody is told off.",
            accent: "var(--ss-break)",
            still: {
              src: `${ASSETS}/dark-break-end.webp`,
              alt: "The device in Break with 00:03 left, ring sky blue.",
            },
          },
          {
            title: "If nobody comes back, it counts up.",
            body: "+00:01, +00:02. The ring warms from blue toward yellow.",
            accent: "var(--ss-warn)",
          },
          {
            title: "Then it turns red. Slowly.",
            body: "It does not flash. Lucy told us digital reminders are easy to dismiss; this one is a light the whole table can see, and no one person can swipe it away.",
            accent: "var(--ss-over)",
            still: {
              src: `${ASSETS}/dark-overtime.webp`,
              alt: "The device in overtime: the screen reads plus 00:04 and the ring runs from yellow to red.",
            },
          },
        ]}
      />

      <Refocus />

    </>
  );
}
