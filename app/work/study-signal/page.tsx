import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BleedHero, BleedOpen } from "@/components/case/Bleed";
import { Ground } from "@/components/case/Ground";
import { NextCapsule } from "@/components/case/NextCapsule";
import { ASSETS, OPEN_QUESTIONS, TEAM } from "@/components/study-signal/content";
import { Film } from "@/components/study-signal/Film";
import { Product } from "@/components/study-signal/Product";
import { Research, Section } from "@/components/study-signal/Research";
import { getProjects } from "@/lib/projects";

/**
 * StudySignal has its own page instead of the MDX template the other case
 * studies share: it is told with film and things to press, which a run of
 * prose components cannot carry. content/projects/study-signal.mdx still
 * exists and still supplies the title, summary and place in the order, so the
 * capsule, the work list and the "next" links treat it like any other project.
 *
 * A static segment wins over app/work/[slug], so the address is unchanged.
 */

const SLUG = "study-signal";

export function generateMetadata(): Metadata {
  const project = getProjects().find((p) => p.slug === SLUG);
  return project ? { title: project.title, description: project.summary } : {};
}

const OWNERSHIP: [string, string[]][] = [
  ["Team project, five people", ["User interviews", "Field observation", "Research synthesis", "Paper prototype", "Prototype testing"]],
  ["Independent, after the course", ["Device design", "3D modeling in Fusion", "Materials, renders and animation in Blender", "SwiftUI app prototype"]],
];

export default function StudySignal() {
  const projects = getProjects();
  const index = projects.findIndex((p) => p.slug === SLUG);
  if (index === -1) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  const facts: [string, string][] = [
    // Same order as the other case studies: role, where, year, then the rest.
    ["Role", project.role],
    ["Where", "UGBA 190D, Innovation & Design Thinking in Business, Berkeley Haas"],
    ["Year", project.year],
    ["Team", `Team 2, Student Life: ${TEAM.join(", ")}`],
  ];

  return (
    <article data-ground="mint" data-layout="bleed" className="ss overflow-x-clip">
      {/* Hero: the film of the device across the whole window, the capsule,
          the title and one line over its head. */}
      <BleedHero tint={project.tint} title="StudySignal" tagline="How a study group gets back to work after a break">
        <Film
          src={`${ASSETS}/tent-reveal.mp4`}
          poster={`${ASSETS}/tent-reveal-poster.webp`}
          still={`${ASSETS}/tent-reveal-end.webp`}
          alt="The device sits dark on a black ground, then the light on its top edge turns green and the screen shows Focus, 25:00."
          frame="h-full w-full"
          /* On a phone the 16:9 clip is fitted to the width and enlarged around
             the device, or the device would be wider than the window. */
          fit="origin-[50%_69%] scale-[1.9] object-contain object-[50%_70%] md:scale-100 md:object-cover md:object-center"
          className="!rounded-none"
        />
      </BleedHero>
      <BleedOpen facts={facts} summary={project.summary} brief={project.brief} />

      {/* Who did what, once, so the sections below do not have to repeat it. */}
      <div className="mx-auto mt-16 grid max-w-[64rem] gap-x-10 gap-y-10 px-6 md:mt-24 md:grid-cols-2">
        {OWNERSHIP.map(([label, items]) => (
          <div key={label} className="border-t border-rule pt-5">
            <h2 className="meta">{label}</h2>
            <ul className="mt-3 space-y-1 text-[1.0625rem] leading-[1.45] text-mist">
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* The device and what can be tried come first; how the team got
          there follows. */}
      <Product />
      <Research />

      {/* Reflection */}
      <Section
        paper
        eyebrow="What we still don’t know"
        title="What I’d test next"
        lead="We interviewed seven students and tested the paper prototype with three. We still need to see how a group responds to the light during a real study session."
      >
        <ol className="mt-14 grid gap-4 md:mt-20 md:grid-cols-3 md:gap-5">
          {OPEN_QUESTIONS.map(([name, question]) => (
            <li key={name} className="ss-tile ss-rise p-6 md:p-8">
              <h3 className="text-[1.3125rem] tracking-[-0.02em]">{name}</h3>
              <p className="mt-2 text-mist-dim">{question}</p>
            </li>
          ))}
        </ol>
      </Section>


      {next.slug !== SLUG && <NextCapsule next={next} />}
      <Ground tint="mint" />
    </article>
  );
}
