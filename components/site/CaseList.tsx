import Image from "next/image";
import Link from "next/link";
import { CapsuleMark } from "@/components/machine/CapsuleMark";
import type { CapsuleProject } from "@/lib/projects";

/**
 * The work, one project to a row: where it was made on the left, then the
 * problem as the line you read, what was built, one outcome, and two
 * pictures of it on the right.
 *
 * Still not cards. The pictures are flat, with no shadow and no panel behind
 * the row: the only lit object on the site is the machine. Rows are divided
 * by hairlines.
 *
 * No 01 / 02 / 03 either: the projects are not a sequence. The tint on the
 * capsule is what connects a row to its capsule on the home page.
 *
 * The outcome is a status or a number the case study already measures
 * (`outcome` in the project's frontmatter).
 */
export function CaseList({ projects, className = "" }: { projects: CapsuleProject[]; className?: string }) {
  return (
    <section className={className}>
      <ul className="border-t border-rule">
        {projects.map((project, index) => (
          <li key={project.slug} className="border-b border-rule">
            <Link
              href={`/work/${project.slug}`}
              className="group grid cursor-pointer gap-x-10 gap-y-6 py-9 transition-opacity duration-150 active:opacity-60 motion-reduce:transition-none md:py-12 lg:grid-cols-[7rem_minmax(0,1fr)_minmax(0,29rem)] lg:items-start"
            >
              <p className="meta lg:pt-1">
                {project.org}
                <span className="lg:hidden">, </span>
                <span className="lg:block">{project.year}</span>
              </p>

              <div>
                <h2 className="flex items-center gap-2 text-[0.9375rem] font-medium tracking-[-0.012em] text-mist-dim">
                  {/* The project's own capsule, which opens under a pointer. */}
                  <CapsuleMark tint={project.tint} opens className="h-[1.3em] w-[1.3em]" />
                  {project.title}
                </h2>
                {/* The problem is the line you read; what was built follows. */}
                <p className="mt-3 max-w-[24ch] text-[1.5rem] font-medium leading-[1.14] tracking-[-0.028em] text-mist md:text-[1.75rem]">
                  {project.hook ?? project.summary}
                </p>
                {project.hook && (
                  <p className="mt-3 max-w-[32rem] text-[0.9375rem] leading-[1.45] text-mist-dim md:text-[1rem]">
                    {project.summary}
                  </p>
                )}
                {project.outcome && (
                  <p className="mt-5 inline-block rounded-full border border-rule px-3 py-1.5 text-[0.8125rem] leading-none text-mist-dim">
                    {project.outcome}
                  </p>
                )}
                <p className="mt-5">
                  <span className="link link-bare">Read the case study</span>
                </p>
              </div>

              {project.cover && (
                <div className={`grid gap-3 ${project.also ? "grid-cols-[3fr_2fr]" : ""}`}>
                  {[project.cover, project.also].map(
                    (src, i) =>
                      src && (
                        <div key={src} className="relative aspect-[16/10] overflow-hidden rounded-xl bg-void-lift only:aspect-[16/9] [&:nth-child(2)]:aspect-auto">
                          <Image
                            src={src}
                            alt={i === 0 ? (project.coverAlt ?? "") : ""}
                            fill
                            sizes={i === 0 ? "(max-width: 1023px) 60vw, 17rem" : "(max-width: 1023px) 40vw, 11rem"}
                            priority={index === 0}
                            className="object-cover object-left-top transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:scale-[1.025] motion-reduce:transition-none"
                          />
                        </div>
                      ),
                  )}
                </div>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
