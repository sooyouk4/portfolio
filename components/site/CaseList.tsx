import Link from "next/link";
import { TINT_HEX } from "@/lib/tints";
import type { CapsuleProject } from "@/lib/projects";

/**
 * The work, as a readings table.
 *
 * Not cards. The hero carries a lit object with real shadows in it; a row of
 * CSS-shadowed rounded cards underneath would make that object look like a
 * sticker. So the list is hairlines and type, with no elevation anywhere on
 * the page except the machine.
 *
 * No 01 / 02 / 03 either — the projects are not a sequence. The only thing
 * that distinguishes them is the tint, which is also the thing that connects
 * each row to its capsule, so that is what carries the index.
 */
export function CaseList({ projects, className = "" }: { projects: CapsuleProject[]; className?: string }) {
  return (
    <section className={className}>
      <ul className="border-t border-rule">
        {projects.map((project) => (
          <li key={project.slug} className="border-b border-rule">
            <Link
              href={`/work/${project.slug}`}
              className="group grid cursor-pointer gap-x-10 gap-y-2 py-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:py-9"
            >
              <div>
                <h3 className="flex items-center gap-3 text-[1.5rem] tracking-[-0.022em] transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:translate-x-1.5 motion-reduce:transition-none md:text-[1.75rem]">
                  <span
                    aria-hidden="true"
                    className="h-[0.42em] w-[0.42em] shrink-0 rounded-full transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:scale-150 motion-reduce:transition-none"
                    style={{ background: TINT_HEX[project.tint] }}
                  />
                  {project.title}
                </h3>
                <p className="meta mt-1">
                  {project.org}, {project.year}
                </p>
              </div>

              <div>
                {/* The problem first, then what was built for it. */}
                {project.hook && (
                  <p className="text-[1.0625rem] leading-[1.42] text-mist md:text-[1.1875rem]">
                    {project.hook}
                  </p>
                )}
                <p className={project.hook ? "mt-1.5 text-[0.9375rem] leading-[1.45] text-mist-dim md:text-[1rem]" : "text-[1.0625rem] leading-[1.42] text-mist-dim md:text-[1.1875rem]"}>
                  {project.summary}
                </p>
                <span className="link link-bare mt-3 inline-block">Read the case study</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
