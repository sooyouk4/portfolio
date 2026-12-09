import { HashScroll } from "@/components/site/HashScroll";
import { CapsuleSequence } from "@/components/hero/CapsuleSequence";
import { Opening } from "@/components/hero/Opening";
import { Closing } from "@/components/site/Closing";
import { getCapsuleProjects } from "@/lib/projects";

export default function Home() {
  const projects = getCapsuleProjects();

  return (
    <>
      <Opening />
      <CapsuleSequence projects={projects} />
      <div className="h-24 md:h-36" />
      <HashScroll />
      <Closing />
    </>
  );
}
