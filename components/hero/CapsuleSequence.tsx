"use client";

import Link from "next/link";

import { useEffect, useRef } from "react";
import { loadFilm } from "@/lib/anim/film";
import { Machine } from "@/components/machine/Machine";
import { ProjectCard } from "./ProjectCard";
import { cardGrid, cardPlace } from "@/lib/cards";
import { HeroStatic } from "./HeroStatic";
import { Intro } from "./Intro";
import { useIsNarrow, useReducedMotion } from "@/lib/scroll/useReducedMotion";
import { useLenis } from "@/lib/scroll/LenisProvider";
import { OPENING, SPHERE, STAGE } from "@/lib/anim/geometry";
import {
  ACT,
  APPROACH,
  CARD,
  CARD_STAGGER,
  CRANK_TURN,
  DROP,
  EASE,
  HELLO,
  INTRO,
  LID,
  MOBILE_MAX,
  OPEN4_STAGGER,
  RECEDE,
  RUN,
  SCENE_VH,
  HOLD,
  type Win,
} from "@/lib/anim/sequence";
import type { CapsuleProject } from "@/lib/projects";

/**
 * The hero.
 *
 * One pinned section, one scrubbed timeline. The reason it is ONE timeline and
 * not five ScrollTriggers: scrubbing backwards has to run the whole thing in
 * reverse exactly, and five triggers firing on their own boundaries drift
 * apart the moment someone flicks the wheel.
 *
 * Positions come from lib/anim/sequence.ts. Geometry comes from
 * lib/anim/geometry.ts. Nothing is hard-coded here except the wiring.
 *
 * Where the capsules end up is MEASURED, not computed: each destination is an
 * empty anchor element that sits in normal layout beside the intro and above
 * each card. So the capsules land wherever the responsive layout actually put
 * things, at any width, with no breakpoint maths in the animation at all.
 */
export function CapsuleSequence({ projects }: { projects: CapsuleProject[] }) {
  const reduced = useReducedMotion();
  const narrow = useIsNarrow(MOBILE_MAX);

  const root = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const crank = useRef<HTMLDivElement>(null);
  const lenis = useLenis();


  useEffect(() => {
    // Unknown (null) or true: the static hero is already rendered, and GSAP
    // never enters the bundle.
    if (reduced !== false || narrow === null || !root.current) return;

    let cleanup: (() => void) | undefined;
    let cancelled = false;

    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled || !root.current) return;
      gsap.registerPlugin(ScrollTrigger);

      /** Frames of the opening clip; empty until decoded. */
      let film: ImageBitmap[] = [];
      let filmReady = () => {};
      /** Takes the handle's listeners off again. */
      let undrag = () => {};

      const ctx = gsap.context(() => {
        const q = gsap.utils.selector(root.current!);
        const capsules = q("[data-capsule]") as HTMLElement[];
        const windows = q("[data-capsule-window]") as HTMLElement[];
        const lids = q("[data-capsule-lid]") as HTMLElement[];
        const closed = q("[data-capsule-closed]") as HTMLElement[];
        const opens = q("[data-capsule-open]") as HTMLElement[];
        const films = q("[data-capsule-film]") as HTMLCanvasElement[];

        /**
         * The opening clip. Each capsule has a playhead (0 → 1) that the
         * timeline scrubs; drawing is just "show the frame under it". Until
         * the frames are decoded this draws nothing and the stills stand in.
         */
        const playheads = films.map(() => ({ at: 0 }));
        const drawFilm = (i: number) => {
          if (!film.length) return;
          const ctx = films[i].getContext("2d");
          if (!ctx) return;
          const n = Math.round(playheads[i].at * (film.length - 1));
          ctx.clearRect(0, 0, films[i].width, films[i].height);
          ctx.drawImage(film[n], 0, 0);
        };
        filmReady = () => {
          root.current?.setAttribute("data-film", "ready");
          films.forEach((_, i) => drawFilm(i));
        };
        const blooms = q("[data-capsule-bloom]") as HTMLElement[];
        const anchors = q("[data-anchor]") as HTMLElement[];
        const cards = q("[data-card-slot]") as HTMLElement[];
        const introParts = q("[data-intro-part]") as HTMLElement[];
        const title = q("[data-opening-line]") as HTMLElement[];
        const machine = q("[data-machine-part]") as HTMLElement[];

        /**
         * Measure where every capsule has to go.
         *
         * Transforms are cleared first so the boxes are the layout boxes, not
         * wherever the timeline last left things. Re-runs on every refresh,
         * which is what makes the whole sequence survive a resize.
         */
        const measure = () => {
          gsap.set([...capsules, ...cards, ...introParts, scene.current], {
            clearProps: "transform",
          });

          const unit = (stage.current?.offsetWidth ?? STAGE.width) / STAGE.width;

          const above = -(OPENING.floorY - OPENING.y + 12) * unit;
          const measured = capsules.map((capsule, i) => {
            const from = capsule.getBoundingClientRect();
            const to = anchors[i]?.getBoundingClientRect();
            return {
              /** Start of the fall: above the opening, clipped out of sight. */
              above,
              /**
               * Resting place → wherever the layout put this capsule's anchor,
               * and at the anchor's size: the introduction's capsule grows to
               * fill the middle of the screen, the projects' stay small.
               */
              anchor: to
                ? {
                    x: to.left + to.width / 2 - (from.left + from.width / 2),
                    y: to.top + to.height / 2 - (from.top + from.height / 2),
                    scale: to.width / from.width,
                  }
                : { x: 0, y: 0, scale: 1 },
              bounce: DROP.bounce * unit,
            };
          });

          // Clearing the transforms left every capsule resting in the opening,
          // in plain view. Put them back above it, where a capsule waits until
          // its own drop — the timeline only owns one from that moment on.
          gsap.set(capsules, { y: above, rotate: -DROP.spin, scale: 1 });
          return measured;
        };

        let targets = measure();

        /** Act windows are fractions; the timeline runs 0 → 1. */
        const at = (w: Win) => w[0];
        const len = (w: Win) => w[1] - w[0];

        const tl = gsap.timeline({
          defaults: { ease: EASE.fade },
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () =>
              `+=${window.innerHeight * (narrow ? SCENE_VH.mobile : SCENE_VH.desktop) * (1 + HOLD)}`,
            pin: true,
            scrub: 0.6,
            onRefresh: () => {
              // A refresh can arrive with the page scrolled anywhere — a
              // resize, or a reload that restores the scroll position. If the
              // timeline re-recorded its start values from whatever was on
              // screen then, "the start" would become a dimmed machine and an
              // opened capsule. So: rewind to the true start, measure there,
              // forget the cached values, and only then come back.
              const p = tl.progress();
              tl.progress(0);
              targets = measure();
              tl.invalidate();
              tl.progress(p);
              // At the very top `p` is 0 and so is the playhead, so the line
              // above changes nothing and draws nothing — and measuring has
              // just cleared the opening zoom. Draw this frame regardless.
              tl.render(tl.time(), true, true);
            },
          },
        });

        // ── Act 1. Hard in on the sphere, pulling back ────────────────────
        tl.fromTo(
          scene.current,
          { scale: APPROACH.scaleFrom, yPercent: APPROACH.yFrom },
          {
            scale: APPROACH.scaleTo,
            yPercent: APPROACH.yTo,
            ease: EASE.approach,
            duration: len(ACT.approach),
          },
          at(ACT.approach),
        );
        tl.to(
          title,
          { opacity: 0, y: -18, duration: len(ACT.titleOut) },
          at(ACT.titleOut),
        );

        // ── The crank. Two full turns, each with weight ───────────────────
        const turn = (w: Win, from: number) => {
          const settle = len(w) * CRANK_TURN.settleAt;
          tl.fromTo(
            crank.current,
            { rotate: from },
            {
              rotate: from + CRANK_TURN.turn + CRANK_TURN.overshoot,
              ease: EASE.crankLeadIn,
              duration: settle,
            },
            at(w),
          ).to(
            crank.current,
            {
              rotate: from + CRANK_TURN.turn,
              ease: EASE.settle,
              duration: len(w) - settle,
            },
            at(w) + settle,
          );
        };
        turn(ACT.turn1, 0);
        turn(ACT.turn2, CRANK_TURN.turn);

        /**
         * One capsule's journey: it falls into the opening from inside the
         * machine, bounces once on the floor, then — unclipped — travels out
         * to its anchor. `start` and the three durations are scroll fractions.
         */
        const release = (
          i: number,
          start: number,
          fall: number,
          bounce: number,
          travel: number,
          travelAt = start + fall + bounce,
        ) => {
          const el = capsules[i];
          const t = () => targets[i];

          tl.fromTo(
            el,
            { x: 0, y: () => t().above, rotate: -DROP.spin, scale: 1 },
            { y: 0, rotate: 0, ease: EASE.fall, duration: fall },
            start,
          )
            .to(
              el,
              { y: () => -t().bounce, ease: EASE.bounceUp, duration: bounce / 2 },
              start + fall,
            )
            .to(
              el,
              { y: 0, ease: EASE.bounceDown, duration: bounce / 2 },
              start + fall + bounce / 2,
            )
            // Landed and fully inside the opening: the clip can go without
            // anything visibly changing, and the capsule is free to leave.
            .set(windows[i], { overflow: "visible" }, travelAt)
            .to(
              el,
              {
                x: () => t().anchor.x,
                y: () => t().anchor.y,
                scale: () => t().anchor.scale,
                ease: EASE.travel,
                duration: travel,
              },
              travelAt,
            );
        };

        /**
         * Opening. The closed capsule gives way to the opened pair, the lid
         * lifts clear and tips back, and the light inside comes up.
         */
        const open = (i: number, w: Win, offset = 0) => {
          const swap = len(w) * LID.swap;
          tl.to(closed[i], { opacity: 0, duration: swap }, at(w) + offset)
            .to(opens[i], { opacity: 1, duration: swap }, at(w) + offset)
            .to(
              lids[i],
              {
                yPercent: LID.lift,
                xPercent: LID.shift,
                rotate: LID.tilt,
                ease: EASE.hinge,
                duration: len(w),
              },
              at(w) + offset,
            );
          tl.fromTo(
            playheads[i],
            { at: 0 },
            {
              at: 1,
              ease: "none",
              duration: len(w),
              onUpdate: () => drawFilm(i),
            },
            at(w) + offset,
          );
          if (narrow) return;
          tl.to(
            blooms[i],
            { opacity: LID.bloomPeak, duration: len(w) * 0.45 },
            at(w) + offset,
          ).to(
            blooms[i],
            { opacity: LID.bloomSettle, duration: len(w) * 0.55 },
            at(w) + offset + len(w) * 0.45,
          );
        };

        // ── Acts 2 and 3. The first capsule holds the introduction ────────
        release(0, HELLO.start, HELLO.fall, HELLO.bounce, HELLO.travel);
        // The machine leaves the stage while the introduction is up.
        tl.to(machine, { opacity: 0, duration: len(ACT.aside) }, at(ACT.aside));
        open(0, ACT.lid1);
        tl.fromTo(
          introParts,
          { autoAlpha: 0, y: INTRO.riseY },
          {
            autoAlpha: 1,
            y: 0,
            ease: EASE.rise,
            stagger: len(ACT.intro) * INTRO.stagger,
            duration: len(ACT.intro) * 0.5,
          },
          at(ACT.intro),
        );
        tl.to(
          [...introParts, capsules[0]],
          { autoAlpha: 0, duration: len(ACT.introOut) },
          at(ACT.introOut),
        );
        tl.to(machine, { opacity: 1, duration: len(ACT.back) }, at(ACT.back));

        // ── Act 4. One per project, in a run ──────────────────────────────
        capsules.slice(1).forEach((_, n) => {
          const fall = RUN.each * RUN.fall;
          const bounce = RUN.each * RUN.bounce;
          release(
            n + 1,
            at(ACT.drop4) + n * RUN.stagger,
            fall,
            bounce,
            RUN.each - fall - bounce,
          );
        });
        tl.to(
          machine,
          {
            opacity: RECEDE.opacity,
            scale: RECEDE.scale,
            transformOrigin: "50% 40%",
            ease: EASE.rise,
            duration: len(ACT.recede),
          },
          at(ACT.recede),
        );
        capsules
          .slice(1)
          .forEach((_, n) =>
            open(n + 1, ACT.lid4, n * len(ACT.lid4) * OPEN4_STAGGER),
          );

        // ── Act 5. The work ───────────────────────────────────────────────
        tl.fromTo(
          cards,
          // autoAlpha, not opacity: a card that is merely transparent is still
          // a link, and tabbing would land on something nobody can see.
          { autoAlpha: 0, y: CARD.riseY, scale: CARD.scaleFrom },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            ease: EASE.rise,
            stagger: len(ACT.cards) * CARD_STAGGER,
            duration: len(ACT.cards) * 0.6,
          },
          at(ACT.cards),
        );
        // The capsules have done their job: each gives way to its tile.
        tl.to(
          capsules.slice(1),
          // Staggered like the tiles, so capsule n fades as tile n rises.
          { opacity: 0, duration: len(ACT.cards) * 0.45, stagger: len(ACT.cards) * CARD_STAGGER },
          at(ACT.cards),
        );
        // Whatever is left of the scroll is a hold on the finished page.
        tl.to({}, { duration: 1 - tl.duration() });
        // And then nothing: the tiles are links, so they stay put for a full
        // screen of scrolling before the page moves on. Without this the
        // section left almost as soon as they arrived, and the only way into
        // a case study was the list further down.
        tl.to({}, { duration: HOLD });

        // ── The handle can be turned by hand ──────────────────────────────
        // Scroll stays the only state: turning the handle moves the scroll to
        // the place in its turn where the handle would be at that angle, so
        // the handle follows the hand and everything else follows the scroll.
        // A completed turn dispenses: the page carries on by itself to where
        // the capsule has opened. Mouse and pen only; a finger that lands on
        // the handle is far more likely to be scrolling.
        const handle = crank.current;
        const st = tl.scrollTrigger;
        if (handle && st) {
          const PEAK = CRANK_TURN.turn + CRANK_TURN.overshoot;
          const S = CRANK_TURN.settleAt;
          // `rest` is where the dispensed capsules have finished opening.
          const TURNS = [
            { w: ACT.turn1, rest: ACT.intro[1] + 0.02 },
            { w: ACT.turn2, rest: 1 },
          ];
          const actsPx = () => (st.end - st.start) / (1 + HOLD);
          const yOf = (a: number) => st.start + a * actsPx();
          const actNow = () => (window.scrollY - st.start) / actsPx();
          const go = (y: number) => {
            const l = lenis.current;
            if (l) l.scrollTo(y, { immediate: true, force: true });
            else window.scrollTo(0, y);
          };
          const angleAt = (e: PointerEvent) => {
            const r = handle.getBoundingClientRect();
            return (
              (Math.atan2(
                e.clientY - (r.top + r.height / 2),
                e.clientX - (r.left + r.width / 2),
              ) *
                180) /
              Math.PI
            );
          };

          let drag: { turn: (typeof TURNS)[number]; from: number; sum: number; last: number } | null = null;
          let carry: { kill: () => void } | null = null;
          const stopCarry = () => {
            carry?.kill();
            carry = null;
          };
          const dispense = (rest: number) => {
            drag = null;
            handle.style.cursor = "grab";
            const proxy = { y: window.scrollY };
            const to = yOf(rest);
            const screens = Math.abs(to - proxy.y) / window.innerHeight;
            carry = gsap.to(proxy, {
              y: to,
              duration: Math.min(3.4, Math.max(1.2, screens * 1.1)),
              ease: "power1.inOut",
              onUpdate: () => go(proxy.y),
              onComplete: () => (carry = null),
            });
          };

          // The scrub trails the scroll for weight; under a hand it must not.
          // Runs after GSAP's own update each frame, so it has the last word.
          const keepUp = () => {
            if (drag) st.getTween()?.progress(1);
          };
          gsap.ticker.add(keepUp);

          const down = (e: PointerEvent) => {
            if (e.pointerType === "touch" || e.button !== 0) return;
            const a = actNow();
            // Not while the machine is away or folded back behind the tiles.
            const turn =
              a < ACT.aside[0] + 0.02
                ? TURNS[0]
                : a > ACT.back[1] - 0.02 && a < ACT.recede[0] + 0.03
                  ? TURNS[1]
                  : null;
            if (!turn) return;
            e.preventDefault();
            stopCarry();
            const f = Math.min(1, Math.max(0, (a - turn.w[0]) / len(turn.w)));
            drag = {
              turn,
              from: f < S ? PEAK * (f / S) ** 2 : CRANK_TURN.turn,
              sum: 0,
              last: angleAt(e),
            };
            try {
              handle.setPointerCapture(e.pointerId);
            } catch {}
            handle.style.cursor = "grabbing";
          };
          const move = (e: PointerEvent) => {
            if (!drag) return;
            const now = angleAt(e);
            let d = now - drag.last;
            if (d > 180) d -= 360;
            if (d < -180) d += 360;
            drag.last = now;
            drag.sum += d;
            const angle = Math.min(PEAK, Math.max(0, drag.from + drag.sum));
            if (angle >= CRANK_TURN.turn - 8) {
              dispense(drag.turn.rest);
              return;
            }
            // The handle's own ease, run backwards: which point of the turn
            // shows this angle.
            go(yOf(drag.turn.w[0] + S * Math.sqrt(angle / PEAK) * len(drag.turn.w)));
          };
          const up = () => {
            if (!drag) return;
            drag = null;
            handle.style.cursor = "grab";
          };

          handle.style.pointerEvents = "auto";
          handle.style.cursor = "grab";
          handle.style.touchAction = "pan-y";
          handle.addEventListener("pointerdown", down);
          handle.addEventListener("pointermove", move);
          handle.addEventListener("pointerup", up);
          handle.addEventListener("pointercancel", up);
          // Any scrolling of the visitor's own takes the page back from the carry.
          window.addEventListener("wheel", stopCarry, { passive: true });
          window.addEventListener("touchstart", stopCarry, { passive: true });
          window.addEventListener("keydown", stopCarry);
          undrag = () => {
            stopCarry();
            gsap.ticker.remove(keepUp);
            handle.removeEventListener("pointerdown", down);
            handle.removeEventListener("pointermove", move);
            handle.removeEventListener("pointerup", up);
            handle.removeEventListener("pointercancel", up);
            window.removeEventListener("wheel", stopCarry);
            window.removeEventListener("touchstart", stopCarry);
            window.removeEventListener("keydown", stopCarry);
            handle.style.pointerEvents = "";
            handle.style.cursor = "";
            handle.style.touchAction = "";
          };
        }
      }, root);

      // The pin's length is read from the viewport when the trigger is made.
      // If that happens in the same frame the viewport is still settling — a
      // breakpoint flip rebuilding this effect, say — the pin can come out
      // zero-length, so measure once more on the next frame.
      const settle = requestAnimationFrame(() => ScrollTrigger.refresh());

      // Decode the opening clip in the background. If it fails, nothing
      // changes: the capsules keep opening from their still layers.
      const filmSignal = { cancelled: false };
      loadFilm(filmSignal)
        .then((frames) => {
          if (filmSignal.cancelled || !frames.length) return;
          film = frames;
          filmReady();
        })
        .catch(() => {});

      cleanup = () => {
        filmSignal.cancelled = true;
        // Empty the list BEFORE the timeline is reverted: reverting fires the
        // playheads' updates one last time, and drawing a closed bitmap throws.
        const frames = film;
        film = [];
        root.current?.removeAttribute("data-film");
        cancelAnimationFrame(settle);
        undrag();
        ctx.revert();
        frames.forEach((frame) => frame.close());
      };
    })();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [reduced, narrow, projects.length]);

  // Reduced motion, or before we know: the quiet composition, in the HTML.
  if (reduced !== false) return <HeroStatic projects={projects} />;

  return (
    // This outer element exists so that React always has a node of its own in
    // the page. Pinning moves the element below into a spacer that GSAP
    // creates; when that element was a direct child of the page, React could
    // no longer find it where it had left it, and navigating to a case study
    // failed with "insertBefore ... is not a child of this node".
    <div>
    {/* The tiles are hidden until the scene has been scrolled, so the Tab key
        would pass them by. This list is the same links, shown only while the
        keyboard is in it. */}
    <nav aria-label="Projects" className="skip-projects">
      <ul>
        {projects.map((project) => (
          <li key={project.slug}>
            <Link href={`/work/${project.slug}`}>{project.cardTitle ?? project.title}</Link>
          </li>
        ))}
      </ul>
    </nav>
    <div ref={root} className="relative h-screen overflow-hidden">
      {/* The machine and its capsules. One scaled group, so the capsules come
          along for the approach without any extra wiring. */}
      <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
        <div
          ref={scene}
          data-opening-scene
          className="w-[min(76vw,50vh)] md:w-[min(40vw,56vh)]"
          style={{
            // The approach scales about the sphere, so the glass is what fills
            // the screen when the page opens.
            transformOrigin: `${(SPHERE.cx / STAGE.width) * 100}% ${(SPHERE.cy / STAGE.height) * 100}%`,
            // Where act 1 starts, so the first paint is already the close-up
            // and nothing jumps when the timeline takes over.
            transform: `translateY(${APPROACH.yFrom}%) scale(${APPROACH.scaleFrom})`,
            willChange: "transform",
          }}
        >
          <Machine ref={stage} projects={projects} dispense crankRef={crank} />
        </div>
      </div>

      {/* The opening line, in the empty glass above the capsules. */}
      <div className="opening-line pointer-events-none absolute inset-x-0 top-[9vh] md:top-[15vh] z-30 flex justify-center px-6">
        <div data-opening-line className="text-center">
          <p className="display text-[clamp(1.5rem,3.4vw,2.5rem)] text-mist">
            Scroll to turn the handle
          </p>
        </div>
      </div>

      {/* Destinations. These are real layout, measured by the timeline — which
          is why the capsules land correctly at every width without the
          animation knowing a single breakpoint. */}
      <div className="pointer-events-none absolute inset-0 z-30 flex items-center [&_a]:pointer-events-auto">
        <div className="mx-auto w-full max-w-[82rem] px-6 md:px-10">
          {/* The first capsule opens here, in the middle of the screen,
              with the introduction under it. Hidden until the timeline
              brings it up. */}
          <div data-anchor aria-hidden="true" className="mx-auto h-20 w-20 md:h-28 md:w-28" />
          <div className="mt-6 md:mt-8 [&_[data-intro-part]]:invisible [&_[data-intro-part]]:opacity-0">
            <Intro center />
          </div>
        </div>

        {/* The work. Each capsule flies to the middle of its own
            tile and opens there; the tile then rises in its place and the
            capsule is gone. Nothing is left floating above the tiles. */}
        <ul
          className={`cards absolute inset-x-0 top-1/2 max-md:top-[calc(50%+1.5rem)] ${projects.length === 7 ? "max-md:grid-rows-[repeat(4,min(12.0625rem,calc((100svh-6.25rem)/4)))]" : "max-md:grid-rows-[repeat(3,min(12.0625rem,calc((100svh-5.5rem)/3)))]"} mx-auto grid -translate-y-1/2 auto-rows-fr grid-cols-2 gap-3 px-4 md:mt-4 md:gap-5 md:px-10 ${cardGrid(projects.length, true)} max-w-[76rem]`}
          data-six={projects.length >= 6 ? "" : undefined}
        >
          {projects.map((project, i) => (
            <li key={project.slug} {...cardPlace(i, projects.length)}>
              <div
                data-anchor
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 h-[clamp(2.5rem,7vw,5rem)] w-[clamp(2.5rem,7vw,5rem)] -translate-x-1/2 -translate-y-1/2"
              />
              <div data-card-slot className="invisible h-full w-full opacity-0">
                <ProjectCard project={project} index={i} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
    </div>
  );
}
