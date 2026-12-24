import Image from "next/image";
import { ASSETS } from "./content";
import { Section } from "./Research";

/**
 * The companion app: screens from the SwiftUI prototype in
 * Career/study-signal-app, captured in the iOS Simulator.
 *
 * It is shown as what the product is meant to become, a device and an app
 * together, and the copy says what is not real yet: no device exists, the
 * tap on the tag is a button, and the group and the session are sample data.
 */

const STEPS = [
  {
    src: `${ASSETS}/app-join.webp`,
    alt: "App screen titled Join a table. A black panel with a silver edge reads Ready to join, Grace. A white button at the bottom reads Tap the tag.",
    title: "Tap the tag to join",
    body: "A student holds their phone to the NFC tag on the device to join the table. A button stands in for the tap until the device is built.",
  },
  {
    src: `${ASSETS}/app-goals.webp`,
    alt: "App screen titled You joined the table. It says Min, Theo and Ana are here, lists two goals, Problem set 4 and Read chapter 2, and has a white Check in button.",
    title: "Set goals for the session",
    body: "Each student lists what they want to finish before checking in.",
  },
  {
    src: `${ASSETS}/app-checked-in.webp`,
    alt: "App screen titled You’re checked in. A black panel shows Focus and the time the mode ends, with a green bar under it. The two goals are listed below.",
    title: "Put the phone down",
    body: "During a session the app shows the mode and the time it ends. It has no running timer.",
  },
  {
    src: `${ASSETS}/app-summary.webp`,
    alt: "App screen titled Session summary. A black panel shows 82% in Focus or Collaborate with a green bar. Below it, one of two goals is ticked, then Focus 25 min, Break 5 min and Break overtime 36 sec in red.",
    title: "A summary when you leave",
    body: "It shows the share of time in Focus or Collaborate, how long breaks ran over and which goals got done.",
  },
];

export function CompanionApp() {
  return (
    <Section
      accent="collab"
      eyebrow="The app"
      title="A companion app for check-in and summaries"
      lead="I plan to build StudySignal as a device and an app that work together. I made a first version of the app in SwiftUI. It runs in the iOS Simulator."
    >
      <p className="mt-8 max-w-[36rem] border-l border-rule pl-4 text-[0.9375rem] leading-[1.45] text-mist-dim">
        Many of the students we observed checked their phones while
        studying, so I kept the timer on the device. The app is for joining
        a table, setting goals and reading the summary afterward.
      </p>

      <ol className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 md:mt-16 md:grid-cols-4 md:gap-x-5">
        {STEPS.map((step) => (
          <li key={step.title} className="ss-rise">
            <Image
              src={step.src}
              alt={step.alt}
              width={804}
              height={1748}
              sizes="(max-width: 767px) 45vw, 15rem"
              className="h-auto w-full rounded-[1.5rem] shadow-[0_0_0_1px_rgba(255,255,255,0.14)] md:rounded-[2rem]"
            />
            <h3 className="mt-5 text-[1.3125rem] tracking-[-0.02em]">{step.title}</h3>
            <p className="mt-1 text-[0.9375rem] leading-[1.45] text-mist-dim">{step.body}</p>
          </li>
        ))}
      </ol>

      <p className="meta mt-10 max-w-[36rem] leading-[1.45] md:mt-14">
        The app is a prototype. The group members and the session in these
        screens are sample data, and I have not tested it with students.
      </p>
    </Section>
  );
}
