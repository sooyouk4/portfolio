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
      <BleedHero tint={project.tint} title="StudySignal" tagline="Studying together shouldn’t mean doing less.">
        <Film
          src={`${ASSETS}/reveal.mp4`}
          poster={`${ASSETS}/reveal-poster.webp`}
          still={`${ASSETS}/dark-green.webp`}
          alt="The device sits dark on a black ground, then its ring lights up green and the screen shows Focus, 25:00."
          frame="h-full w-full"
          className="bleed-hero-low !rounded-none"
        />
      </BleedHero>
      <BleedOpen facts={facts} summary={project.summary} brief={project.brief} />
      <p className="meta mx-auto mt-10 max-w-[42rem] px-6 text-center">
        The device images and films on this page are AI-generated concept
        visuals. StudySignal has not been manufactured, and this final
        design has not been tested with users.
      </p>

      <Research />
      <Product />

      {/* Reflection */}
      <Section
        paper
        eyebrow="What we still don’t know"
        title="Three interviews and a paper prototype."
        lead="That is the evidence behind this design, and it is not much. Real-world use has not been tested. These are the questions we would take into the next round."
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
