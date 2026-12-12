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
          alt="The device sits dark on a gray ground, then the light on its top edge turns green and the screen shows Focus, 25:00."
          frame="h-full w-full"
          className="bleed-hero-low !rounded-none"
        />
      </BleedHero>
      <BleedOpen facts={facts} summary={project.summary} brief={project.brief} />
      <p className="meta mx-auto mt-10 max-w-[42rem] px-6 text-center">
        The research, the concept and the paper prototype are team work from
        the class. After the class ended I extended the project on my own: I
        modeled the device in Fusion, then added materials and rendered it in
        Blender. The device images and videos on this page are those renders.
      </p>

      <Research />
      <Product />

      {/* Reflection */}
      <Section
        paper
        eyebrow="What we still don’t know"
        title="Seven interviews and one paper prototype test"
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
