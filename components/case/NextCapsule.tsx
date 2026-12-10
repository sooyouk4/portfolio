"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { tintFilter } from "@/components/machine/Tint";
import { SPIN, loadFrames } from "@/lib/anim/film";
import type { Project } from "@/lib/projects";

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * The end of every case study: keep scrolling and the next capsule comes.
 *
 * It comes in from the left, turning over in the air (lib/anim/film, SPIN), stops in the middle of the screen and grows to
 * exactly the size and place at which the next case study's own entrance
 * begins (.case-capsule in globals.css), so reaching the end of one page and
 * starting the next is a single movement. At the end of the scroll the page
 * changes by itself.
 *
 * It is also an ordinary link, and that is all it is under reduced motion or
 * without scripts: a capsule, a title, no travel and no automatic navigation.
 */
export function NextCapsule({ next }: { next: Project }) {
  const root = useRef<HTMLElement>(null);
  const film = useRef<HTMLCanvasElement>(null);
  const router = useRouter();
  const href = `/work/${next.slug}`;

  useEffect(() => {
    const el = root.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    router.prefetch(href);
    let frame = 0;
    let gone = false;

    // The turning capsule: decoded only once the end of the page is near, and
    // until then (or if it fails) the still capsule rolls in as before.
    const signal = { cancelled: false };
    let frames: ImageBitmap[] = [];
    let drawn = -1;
    const ctx = film.current?.getContext("2d");
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        loadFrames(SPIN, signal)
          .then((loaded) => {
            if (signal.cancelled || !loaded.length) return;
            frames = loaded;
            el.dataset.film = "ready";
            update();
          })
          .catch(() => {});
      },
      { rootMargin: "150% 0px" },
    );
    near.observe(el);

    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const half = innerHeight / 2;
      // 0 when the section's top reaches the middle of the screen, 1 when its
      // bottom reaches the bottom of the screen.
      const p = clamp((half - rect.top) / (rect.height - half));
      const arrived = ease(clamp(p / 0.5));
      el.style.setProperty("--in", String(arrived));
      if (frames.length && ctx) {
        // Evenly over the whole approach, so it is still turning as it stops.
        const n = Math.round(clamp(p / 0.5) * (frames.length - 1));
        if (n !== drawn) {
          ctx.clearRect(0, 0, SPIN.size, SPIN.size);
          ctx.drawImage(frames[n], 0, 0);
          drawn = n;
        }
      }
      el.style.setProperty("--show", String(clamp(p / 0.12)));
      // The words are gone before the capsule starts to grow over them.
      el.style.setProperty("--grow", String(ease(clamp((p - 0.58) / 0.42))));
      el.style.setProperty("--text", String(1 - clamp((p - 0.4) / 0.18)));

      // The room turns the next capsule's colour as that capsule takes over
      // the screen, and back if the visitor scrolls away again (the ground
      // rules in globals.css; html fades between them).
      const own = el.closest<HTMLElement>("article")?.dataset.ground;
      const want = p > 0.6 ? next.tint : own;
      if (want && document.documentElement.dataset.ground !== want)
        document.documentElement.dataset.ground = want;

      if (p >= 0.995 && !gone) {
        gone = true;
        // Tells the next page its capsule is already on screen, so it does
        // not fade in a second time (html[data-handoff] in globals.css).
        // CaseTop clears it once that capsule has arrived.
        document.documentElement.dataset.handoff = "";
        router.push(href);
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      signal.cancelled = true;
      near.disconnect();
      frames.forEach((bitmap) => bitmap.close());
      delete el.dataset.film;
      cancelAnimationFrame(frame);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, [href, router, next.tint]);

  return (
    <nav ref={root} aria-label="Next case study" className="next-capsule mt-24 md:mt-36">
      <Link href={href} className="next-capsule-stage">
        <span aria-hidden="true" className="next-capsule-shell">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/machine/capsule-closed.webp" alt="" className="next-capsule-still h-full w-full max-w-none" style={{ filter: tintFilter(next.tint) }} />
          <canvas
            ref={film}
            width={SPIN.size}
            height={SPIN.size}
            className="next-capsule-film"
            style={{ width: `${100 / SPIN.capsule}%`, height: `${100 / SPIN.capsule}%`, filter: tintFilter(next.tint) }}
          />
        </span>
        <span className="next-capsule-text">
          <span className="meta block">Next capsule</span>
          <span className="display mt-2 block text-[clamp(1.75rem,4.5vw,3.25rem)]">
            {next.title}
          </span>
          <span className="next-capsule-hint meta mt-5 block">Keep scrolling</span>
        </span>
      </Link>
    </nav>
  );
}
