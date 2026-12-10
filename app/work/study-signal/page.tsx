import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Glance, type GlanceItem } from "@/components/case/Glance";
import { Brief } from "@/components/case/Brief";
import { CaseCapsule, Words, out } from "@/components/case/CaseIntro";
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

/** The project in pictures, under the brief. */
const GLANCE: GlanceItem[] = [
  {
    src: `${ASSETS}/colors.mp4`,
    poster: `${ASSETS}/colors-poster.webp`,
    alt: "The device's ring changes from green to purple to sky blue.",
    label: "Three modes",
  },
  {
    src: `${ASSETS}/prototype-1.webp`,
    alt: "Hands holding the first paper prototype of the device on a wooden table.",
    label: "Paper prototype",
  },
  {
    src: `${ASSETS}/concept-sketch.webp`,
    alt: "The first sketch of the device, from the ideation template.",
    label: "First sketch",
    paper: true,
  },
  {
    src: `${ASSETS}/dark-overtime.webp`,
    alt: "The device in overtime: the screen reads plus 00:04 and the ring runs from yellow to red.",
    label: "Break overtime",
  },
  {
    src: `${ASSETS}/study-journal.webp`,
    alt: "A filled-in page of the three-day study journal.",
    label: "Three-day study journal",
    paper: true,
  },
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

  const summaryWords = project.summary.split(" ").length;

  return (
    <article data-ground="mint" className="ss pb-28 md:pb-40">
      {/* Hero */}
      {/* Same order as every case study: capsule, title, then the product. */}
      <header data-accent="focus" className="pt-16 md:pt-24">
        {/* The same first screen as the other case studies: words on the
            left, the product beside them. The film is cropped to a square
            around the device instead of running off the edge, because the
            device sits in the middle of it. */}
        <div className="relative z-10 mx-auto max-w-[64rem] px-6 lg:grid lg:grid-cols-[27.5rem_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:gap-x-12">
          <div className="lg:col-start-1 lg:row-start-1">
            <div className="flex items-start gap-3 md:block">
              <CaseCapsule tint={project.tint} className="shrink-0" />
              <h1 className="display text-[2.25rem] md:mt-8 md:text-[clamp(2.5rem,7vw,5rem)] lg:text-[4.5rem]">
                <Words text="StudySignal" from={1} />
              </h1>
            </div>
            <p className="mt-4 text-[clamp(1.375rem,3vw,2rem)] font-medium leading-[1.12] tracking-[-0.03em] text-mist md:max-w-[22ch] lg:max-w-none lg:text-[1.75rem]">
              <Words text="Studying together shouldn’t mean" from={2} />
              <span className="ss-accent">
                <Words text="doing less." from={6} />
              </span>
            </p>
          </div>

          {/* The film, with the note about it directly underneath. */}
          <div className="mt-7 md:mt-12 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-2">
            <Film
              src={`${ASSETS}/reveal.mp4`}
              poster={`${ASSETS}/reveal-poster.webp`}
              still={`${ASSETS}/dark-green.webp`}
              alt="The device sits dark on a black ground, then its ring lights up green and the screen shows Focus, 25:00."
              frame="aspect-[4/3] md:aspect-video lg:aspect-square"
              className="case-fade"
              style={out(summaryWords + 12)}
            />
            <p style={out(summaryWords + 16)} className="case-fade meta mt-3">
              The device images and films on this page are AI-generated concept
              visuals. StudySignal has not been manufactured, and this final
              design has not been tested with users.
            </p>
          </div>

          <p className="mt-8 max-w-[34rem] text-[1.0625rem] leading-[1.38] text-mist-dim md:text-[clamp(1.125rem,1.8vw,1.3125rem)] lg:col-start-1 lg:row-start-2 lg:mt-5 lg:text-[1.1875rem]">
            <Words text={project.summary} from={9} />
          </p>
        </div>

        <dl style={out(summaryWords + 18)} className="case-fade mx-auto mt-12 grid max-w-[64rem] gap-x-8 gap-y-6 px-6 sm:grid-cols-2 md:mt-16 lg:mt-12 lg:grid-cols-[1.4fr_1fr_0.6fr_1.6fr]">
          {facts.map(([term, detail]) => (
            <div key={term} className="border-t border-rule pt-4">
              <dt className="meta">{term}</dt>
              <dd className="m-0 mt-1 text-[0.9375rem] leading-[1.45] text-mist">
                {detail}
              </dd>
            </div>
          ))}
        </dl>

        {project.brief && (
          <div className="mx-auto max-w-[64rem] px-6">
            <Brief brief={project.brief} tint={project.tint} style={out(summaryWords + 20)} className="case-fade mt-12 md:mt-16" />
            <Glance items={GLANCE} className="mt-12 md:mt-16" />
          </div>
        )}
      </header>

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
