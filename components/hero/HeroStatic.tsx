import { Machine } from "@/components/machine/Machine";
import { Intro } from "./Intro";
import { ProjectCard } from "./ProjectCard";
import { cardPlace } from "@/lib/cards";
import type { CapsuleProject } from "@/lib/projects";

/**
 * The hero, standing still.
 *
 * This is what renders under `prefers-reduced-motion: reduce`, before the
 * client has told us otherwise, and if JavaScript never arrives. It is not the
 * animated hero with its durations zeroed — it is the same three things the
 * scroll delivers, already delivered: the machine, the introduction that comes
 * out of the first capsule, and the four projects that come out of the rest.
 *
 * Which means the quiet version is the one in the HTML, and the choreography
 * is the upgrade. That ordering is the only one that degrades honestly.
 */
export function HeroStatic({ projects }: { projects: CapsuleProject[] }) {
  return (
    <section className="mx-auto max-w-[82rem] px-6 pb-6 pt-6 md:px-10 md:pt-10">
      <div className="grid items-center gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-16">
        <div className="mx-auto w-[min(70vw,20rem)] md:w-[min(100%,26rem)]">
          <Machine projects={projects} />
        </div>
        <Intro />
      </div>

      <ul className={`cards mt-16 grid auto-rows-fr grid-cols-2 gap-x-4 gap-y-6 md:mt-24 md:gap-x-6 ${projects.length > 4 ? "md:grid-cols-3 lg:grid-cols-6 lg:grid-rows-[25rem_18rem]" : "md:grid-cols-4"}`}>
        {projects.map((project, i) => (
          <li key={project.slug} {...cardPlace(i, projects.length)}>
            <ProjectCard project={project} index={i} />
          </li>
        ))}
      </ul>
    </section>
  );
}
