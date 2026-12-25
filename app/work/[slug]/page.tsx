import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { mdxComponents } from "@/components/case/mdx";
import { Brief, Results } from "@/components/case/Brief";
import { CaseCapsule, Words, out } from "@/components/case/CaseIntro";
import { Ground } from "@/components/case/Ground";
import { BleedHero, BleedOpen } from "@/components/case/Bleed";
import { CaseBar } from "@/components/case/CaseBar";
import { NextCapsule } from "@/components/case/NextCapsule";
import { markPending } from "@/lib/case";
import { getProject, getProjects } from "@/lib/projects";
import { TINT_INK } from "@/lib/tints";

type Props = { params: Promise<{ slug: string }> };

// Every part of this page is the project named in the URL, so there is no
// shell that could be shared between case studies. Each one is prerendered
// whole instead (generateStaticParams, below).
export const instant = false;

export function generateStaticParams() {
  // StudySignal has its own page (app/work/study-signal), which wins over
  // this segment, so it is not prerendered here as well.
  return getProjects()
    .filter(({ slug }) => slug !== "study-signal")
    .map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return { title: project.title, description: project.summary };
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const projects = getProjects();
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  const facts: [string, string][] = [
    ["Role", project.role],
    ["Where", project.org],
    ["Year", project.year],
  ];
  if (project.stack.length) facts.push(["Built with", project.stack.join(", ")]);

  const sectioned = project.body.includes("<Section");
  const bleed = project.layout === "bleed";

  // A render of the demo on a monitor, for the projects that have one.
  const monitor = existsSync(join(process.cwd(), "public/projects", slug, "monitor.webp"))
    ? `/projects/${slug}/monitor.webp`
    : null;

  // Order in which the header's pieces leave the capsule.
  const titleWords = project.title.split(" ").length;
  const taglineWords = (project.tagline ?? "").split(" ").filter(Boolean).length;
  const after = titleWords + taglineWords + project.summary.split(" ").length + 5;

  return (
    <article
      className={bleed ? "overflow-x-clip" : "overflow-x-clip pb-28 pt-16 md:pb-40 md:pt-24"}
      data-layout={project.layout}
      data-ground={project.tint}
      style={{ "--ss-accent": TINT_INK[project.tint] } as React.CSSProperties}
    >
      {bleed ? (
        <>
          <BleedHero
            tint={project.tint}
            title={project.title}
            tagline={`${project.tagline ?? ""} ${project.taglineAccent ?? ""}`.trim() || undefined}
            live={project.live}
            liveLabel={project.liveLabel}
            repo={project.repo}
            jump={project.heroLink}
            screen={!project.hero && Boolean(project.coverDark)}
          >
            <Image
              src={project.hero ?? project.coverDark ?? project.cover ?? ""}
              alt={project.coverAlt ?? ""}
              fill
              sizes="100vw"
              preload
              className={`object-cover ${project.hero ? "object-[center_38%]" : project.coverDark ? "object-left-top" : "object-center"}`}
              style={project.heroPosition ? { objectPosition: project.heroPosition } : undefined}
            />
          </BleedHero>
          <BleedOpen facts={facts} summary={project.summary} brief={project.brief} results={project.results} />
        </>
      ) : (
      <header className="mx-auto max-w-[64rem] px-6">
        {/* From 64rem the words keep a column on the left and the screen
            starts beside them, running off the right edge of the window.
            On a phone the screen comes straight after the tagline, enlarged
            and running off the same edge, with the summary and the buttons
            under it. The three parts are in that order in the document and
            the wide layout places them by row and column. */}
        <div className="lg:grid lg:grid-cols-[27.5rem_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:gap-x-12">
          <div className="lg:col-start-1 lg:row-start-1">
            <div className="flex items-start gap-3 md:block">
              <CaseCapsule tint={project.tint} className="shrink-0" />
              <h1
                className={`display max-w-[18ch] text-[2.25rem] md:mt-8 md:text-[clamp(2.5rem,7vw,5rem)] ${
                  project.title.length > 12 ? "lg:text-[3.5rem]" : "lg:text-[4.5rem]"
                }`}
              >
                <Words text={project.title} from={1} />
              </h1>
            </div>
            {project.tagline && (
              <p className="mt-4 text-[clamp(1.375rem,3vw,2rem)] font-medium leading-[1.12] tracking-[-0.03em] text-mist md:max-w-[22ch] lg:max-w-none lg:text-[1.75rem]">
                <Words text={project.tagline} from={titleWords + 1} />
                {project.taglineAccent && (
                  <span className="ss-accent inline-block">
                    <Words text={project.taglineAccent} from={titleWords + 1 + taglineWords} />
                  </span>
                )}
              </p>
            )}
          </div>

          {project.cover && (
            <div
              style={out(after + 3)}
              className="case-out relative mt-7 w-[180%] overflow-hidden rounded-2xl shadow-[0_16px_40px_rgba(0,0,0,0.14)] ring-1 ring-black/10 md:mt-12 md:w-full md:rounded-2xl md:shadow-none lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-2 lg:w-[60rem] lg:self-start lg:shadow-[0_24px_64px_rgba(0,0,0,0.14)]"
            >
              <Image
                src={project.cover}
                alt={project.coverAlt ?? ""}
                width={1920}
                height={1200}
                sizes="(max-width: 767px) 180vw, (max-width: 1023px) 100vw, 960px"
                preload
                className="h-auto w-full"
              />
              {/* The screen arrives in dark mode and switches itself on. */}
              {project.coverDark && (
                <Image
                  src={project.coverDark}
                  alt=""
                  width={1920}
                  height={1200}
                  sizes="(max-width: 767px) 180vw, (max-width: 1023px) 100vw, 960px"
                  preload
                  style={out(after + 3)}
                  className="case-cover-dark absolute inset-0 h-full w-full"
                />
              )}
            </div>
          )}

          <div className="lg:col-start-1 lg:row-start-2">
            <p className="mt-8 max-w-[34rem] text-[1.0625rem] leading-[1.38] text-mist-dim md:text-[clamp(1.125rem,1.8vw,1.3125rem)] lg:mt-5 lg:text-[1.1875rem]">
              <Words text={project.summary} from={titleWords + taglineWords + 4} />
            </p>

            {(project.live || project.repo) && (
              <div className="case-out case-buttons mt-5 flex flex-wrap gap-2 md:mt-8 md:gap-3" style={out(after)}>
                {project.live && (
                  <a href={project.live} target="_blank" rel="noreferrer" className="pill">
                    {project.liveLabel ?? "Open the live demo"}
                  </a>
                )}
                {project.repo && (
                  <a href={project.repo} target="_blank" rel="noreferrer" className="pill pill-quiet">
                    View the code
                  </a>
                )}
              </div>
            )}

            {project.draft && (
              <p className="case-out mt-8 inline-block rounded-full bg-void-lift px-4 py-2 text-[0.9375rem] text-mist-dim" style={out(after)}>
                This case study is not written yet. The sections below are its outline.
              </p>
            )}
          </div>
        </div>

        <dl style={out(after + 6)} className="case-out facts-line mt-10 border-t border-rule pt-6 md:mt-14">
          {facts.map(([term, detail]) => (
            <div key={term}>
              <dt className="sr-only">{term}: </dt>
              <dd>{detail}</dd>
            </div>
          ))}
        </dl>

        {project.brief && (
          <Brief brief={project.brief} tint={project.tint} style={out(after + 7)} className="case-out mt-6 md:mt-8" />
        )}

        {project.results && (
          <Results results={project.results} style={out(after + 8)} className="case-out mt-10 md:mt-14" />
        )}

      </header>
      )}

      {/* A case study written in <Section>s lays itself out; one written
          as plain prose gets the single reading column. */}
      <div
        // In the full-window layout the body is two screens down; a fade
        // timed to the header's words would never be seen.
        className={sectioned ? (bleed ? undefined : "case-fade") : "case case-fade mt-16 px-6 md:mt-24"}
        style={bleed ? undefined : out(after + 8)}
      >
        <MDXRemote
          source={markPending(project.body)}
          components={mdxComponents}
          // The source is this repository's own content. Expressions are
          // needed for props such as <Spec rows={[...]} />.
          options={{ blockJS: false, blockDangerousJS: true }}
        />
      </div>

      {project.live && (
        <div data-bar-end className="ss-rise mx-auto mt-20 max-w-[64rem] px-6 md:mt-28">
          <div className={monitor ? (bleed ? "try-bleed" : "grid items-center gap-8 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] md:gap-12") : undefined}>
            <div>
              <p className="display text-[clamp(1.5rem,3.4vw,2.5rem)]">
                Try it yourself
              </p>
              <p className="mt-3 text-mist-dim">
                {project.liveNote ?? "Try the demo with sample data."}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={project.live} target="_blank" rel="noreferrer" className="pill">
                  {project.liveLabel ?? "Open the live demo"}
                </a>
                {project.repo && (
                  <a href={project.repo} target="_blank" rel="noreferrer" className="pill pill-quiet">
                    View the code
                  </a>
                )}
              </div>
            </div>
            {/* The one place a screen is shown on a device and not as a plain
                screenshot: decoration beside the link, so it has no alt.
                The monitor is drawn in CSS by scripts/make-monitor.mjs. */}
            {monitor && (
              <Image
                src={monitor}
                alt=""
                width={1800}
                height={1350}
                sizes={bleed ? "(max-width: 1071px) 100vw, 61rem" : "(max-width: 767px) 100vw, 34rem"}
                className="h-auto w-full rounded-2xl md:rounded-3xl"
              />
            )}
          </div>
        </div>
      )}

      {(project.live || project.repo) && (
        <CaseBar
          title={project.title}
          href={project.live ?? project.repo ?? ""}
          action={project.live ? (project.liveLabel ?? "Open the live demo") : "View the code"}
        />
      )}

      {next.slug !== project.slug && <NextCapsule next={next} />}
      <Ground tint={project.tint} />
    </article>
  );
}
