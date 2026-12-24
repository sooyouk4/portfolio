import type { Metadata } from "next";
import { CaseList } from "@/components/site/CaseList";
import { getCapsuleProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Work",
  description: "Six projects: three internal tools built at SparkLabs, a class project at Berkeley, this site and a Formula 1 replay site.",
};

/**
 * The work on one page, one project to a row: the problem, what was built,
 * one outcome and two pictures. The tiles belong to the machine and only
 * appear where the capsules open, on the home page.
 */
export default function Work() {
  const projects = getCapsuleProjects();

  return (
    <div className="mx-auto max-w-[64rem] px-6 pb-24 pt-16 md:pb-36 md:pt-24">
      <h1 className="display text-[clamp(2.5rem,7vw,5rem)]">Work</h1>
      <p className="mt-5 max-w-[34rem] text-[clamp(1.125rem,1.8vw,1.3125rem)] leading-[1.38] text-mist-dim">
        Three internal tools from a summer at SparkLabs, a class project
        at Berkeley, this site and a Formula 1 replay site.
      </p>

      <CaseList projects={projects} className="mt-10 md:mt-16" />
    </div>
  );
}
