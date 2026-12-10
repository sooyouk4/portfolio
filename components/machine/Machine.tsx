"use client";

import Image from "next/image";
import { forwardRef, useState, type Ref } from "react";
import { Capsule } from "./Capsule";
import { CRANK, STAGE_ASPECT, pct } from "@/lib/anim/geometry";
import type { CapsuleProject } from "@/lib/projects";

/**
 * The machine, assembled from layers cut out of one render.
 *
 *   machine.webp  everything that stands still, on a transparent ground
 *   crank.webp    the disc carrying the handle, laid exactly over its own
 *                 image in the layer below, so it can rotate in place
 *   capsules      DOM, one window each over the collection opening
 *
 * `[data-machine-part]` wraps the two image layers and NOT the capsules: late
 * in the sequence the machine fades back, and the capsules that have left it
 * must not fade with it. That is the only reason the split exists.
 *
 * The stage is deliberately not clipped. Dispensed capsules travel well
 * outside it, to where the introduction and the project cards are.
 */
export const Machine = forwardRef(function Machine(
  {
    projects,
    dispense = false,
    crankRef,
  }: {
    projects: CapsuleProject[];
    /** Render the capsules that drop. Off for the static hero. */
    dispense?: boolean;
    crankRef?: Ref<HTMLDivElement>;
  },
  stageRef: Ref<HTMLDivElement>,
) {
  // The crank is a small file and the machine a large one. Left alone, the
  // crank arrives first and hangs in a black screen by itself, so it waits.
  const [loaded, setLoaded] = useState(false);

  return (
    <div
      ref={stageRef}
      className="relative w-full select-none"
      style={{ aspectRatio: STAGE_ASPECT }}
    >
      <div data-machine-part className="absolute inset-0">
        <Image
          src="/machine/machine-t2.webp"
          alt="A chrome capsule machine: a glass sphere of white capsules above a crank handle and a collection opening."
          width={3712}
          height={4608}
          // Sized for the opening zoom, not the layout box: the stage is
          // shown at 2.6 times its own width there, and a candidate chosen
          // for the box is upscaled into a soft, painted-looking sphere.
          sizes="(max-width: 767px) 200vw, 110vw"
          quality={90}
          preload
          fetchPriority="high"
          draggable={false}
          onLoad={() => setLoaded(true)}
          ref={(img) => {
            // Already in the cache: `load` fired before React was listening.
            if (img?.complete) setLoaded(true);
          }}
          className="absolute inset-0 h-full w-full"
        />
        <div
          ref={crankRef}
          data-crank
          aria-hidden="true"
          className="absolute rounded-full bg-cover transition-opacity duration-[var(--dur-base)]"
          style={{
            opacity: loaded ? 1 : 0,
            left: pct.x(CRANK.cx - CRANK.r),
            top: pct.y(CRANK.cy - CRANK.r),
            width: pct.size(CRANK.r * 2),
            aspectRatio: "1 / 1",
            backgroundImage: "url(/machine/crank-t2.webp)",
            willChange: "transform",
          }}
        />
      </div>

      {dispense && (
        <>
          {/* Index 0 is the introduction; the rest are one per project. */}
          <Capsule index={0} />
          {projects.map((project, i) => (
            <Capsule key={project.slug} index={i + 1} tint={project.tint} />
          ))}
        </>
      )}
    </div>
  );
});
