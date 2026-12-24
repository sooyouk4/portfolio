"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { CapsuleProject } from "@/lib/projects";

/**
 * The card that rises out of an opened capsule.
 *
 * One real anchor wrapping the whole card: the hero is a scroll animation, but
 * the thing a visitor needs — reach the case study — must be a link in the
 * document, reachable by tab, working with JavaScript broken. The animation
 * moves this; it never *is* this.
 *
 * `data-card-*` attributes are what the timeline staggers. The view-transition
 * names are matched on the case-study page, so the cover becomes that page's
 * cover rather than cross-fading into it.
 */
/**
 * Opening a tile. The tile's own shape grows until it is the whole screen,
 * in the case study's white (which the tile already is under a pointer), the page
 * changes underneath it, and it fades away over a page that is already
 * white. So the change of room is one movement that starts at the thing that
 * was pressed.
 *
 * It is laid over an ordinary link: a modified click, a middle click, reduced
 * motion or no script all get the plain navigation.
 */
function openWith(
  event: React.MouseEvent<HTMLAnchorElement>,
  href: string,
  router: ReturnType<typeof useRouter>,
) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (document.querySelector(".card-veil")) return event.preventDefault();
  event.preventDefault();

  const r = event.currentTarget.getBoundingClientRect();
  const veil = document.createElement("div");
  veil.className = "card-veil";
  veil.setAttribute("aria-hidden", "true");
  document.body.append(veil);
  router.prefetch(href);

  // Under a pointer the tile is already white; a touch starts from the dark tile.
  const face = event.currentTarget.querySelector(".card-face");
  const start = face ? getComputedStyle(face).backgroundColor : "#19191b";
  const from = `inset(${r.top}px ${innerWidth - r.right}px ${innerHeight - r.bottom}px ${r.left}px round ${matchMedia("(min-width: 48rem)").matches ? 24 : 16}px)`;
  const grow = veil.animate(
    [
      { clipPath: from, backgroundColor: start },
      { clipPath: "inset(0px 0px 0px 0px round 0px)", backgroundColor: "#ffffff" },
    ],
    // A script animation takes the curve itself; a CSS variable here throws.
    { duration: 520, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" },
  );

  // Where the click happened. If the visitor has gone somewhere else by the
  // time the sheet has grown (another link, Back), it lets go, not follows.
  const origin = location.pathname;
  let left = false;
  const leave = () => {
    if (left) return;
    left = true;
    removeEventListener("popstate", leave);
    const out = veil.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 240, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" });
    out.finished.then(() => veil.remove(), () => veil.remove());
  };
  addEventListener("popstate", leave);
  grow.finished.then(() => {
    if (left || location.pathname !== origin) return leave();
    router.push(href);
    // Wait for the case study to be there and to have turned the room white,
    // but never hold the screen if something went wrong.
    const giveUp = performance.now() + 5000;
    const wait = () => {
      if (left) return;
      const there = location.pathname === href && document.documentElement.dataset.ground;
      if (there || performance.now() > giveUp) requestAnimationFrame(leave);
      else requestAnimationFrame(wait);
    };
    wait();
  });
}

export function ProjectCard({
  project,
  index,
}: {
  project: CapsuleProject;
  index: number;
}) {
  const router = useRouter();
  const href = `/work/${project.slug}`;
  return (
    <Link
      href={href}
      onClick={(event) => openWith(event, href, router)}
      data-card
      className="card group relative block h-full w-full cursor-pointer"
      style={{ viewTransitionName: `card-${project.slug}` } as React.CSSProperties}
    >
      {/* A tile: a surface a shade above the ground, a hairline of light
          along its edge instead of a border, and the screen set into it like
          a display, running off the bottom. */}
      <article className="card-face flex h-full flex-col overflow-hidden rounded-2xl bg-[#141415] ring-1 ring-inset ring-white/[0.07] transition-[background-color] duration-[var(--dur-base)] ease-[var(--ease-out-soft)] group-hover:bg-[#19191b] md:rounded-3xl">
        {/* The whole tile is the link, so there is no "Case study" label to
            repeat four times. The bottom padding is the least air the text
            keeps above the screen, whichever tile has the most lines. */}
        <div data-card-part className="px-4 pb-4 pt-4 md:px-7 md:pb-8 md:pt-7">
          {/* One line on every tile: the last part of a longer origin
              ("UGBA 190D, Berkeley Haas") is enough here; the case study
              gives it in full. */}
          <p className="meta flex">
            <span className="truncate">{project.org.split(", ").at(-1)}</span>
            <span className="shrink-0">, {project.year}</span>
          </p>

          <h3 className="mt-1.5 text-[1.1875rem] leading-[1.1] tracking-[-0.03em] md:mt-2 md:text-[1.75rem]">
            {project.cardTitle ?? project.title}
          </h3>

          {/* Two rows of tiles have to fit one phone screen, so the summary
              waits for the case list below the hero on narrow screens. */}
          <p className="card-hook mt-3 hidden text-[0.9375rem] leading-[1.4] text-mist-dim md:block lg:min-h-[4.2em] xl:min-h-[2.8em]">
            {project.hook ?? project.summary}
          </p>
        </div>

        {/* The screen. Light interfaces on a black page are glare, so it sits
            a little dimmed until the tile is hovered. */}
        <div
          data-card-part
          className="card-screen relative mx-4 mt-auto aspect-[16/11] max-md:aspect-auto max-md:min-h-0 max-md:flex-1 lg:aspect-auto lg:min-h-0 lg:flex-1 overflow-hidden rounded-t-lg bg-[#1c1c1e] shadow-[0_0_0_1px_rgba(255,255,255,0.06),0_-18px_48px_-18px_rgba(0,0,0,0.9)] md:mx-7 md:rounded-t-2xl"
        >
          {project.cover ? (
            <Image
              src={project.cover}
              alt={project.coverAlt ?? ""}
              width={1920}
              height={1200}
              sizes="(max-width: 767px) 46vw, (max-width: 1023px) 31vw, 40vw"
              preload={index === 0}
              className="h-full w-full object-cover object-left-top brightness-[0.86] transition-[filter] duration-[var(--dur-base)] ease-[var(--ease-out-soft)] group-hover:brightness-100 motion-reduce:transition-none"
              style={
                {
                  viewTransitionName: `cover-${project.slug}`,
                  objectPosition: project.cardPosition,
                } as React.CSSProperties
              }
            />
          ) : (
            // No screenshot yet: an empty plate that says so.
            <div className="flex h-full w-full items-center justify-center">
              <span className="meta">Screens to come</span>
            </div>
          )}
        </div>
      </article>

      {/* What a pointer gets for stopping on the tile: the tile opens
          sideways and says what was built, in what role, with what. It is
          laid over the page, not in it, so nothing else moves (.card-more in
          globals.css). A touch screen never sees it: a tap opens the case
          study, where all of this is. */}
      <div className="card-more" aria-hidden="true">
        <div>
          <p>{project.summary}</p>
          <dl>
            <dt>Role</dt>
            <dd>{project.role}</dd>
            {project.stack.length > 0 && (
              <>
                <dt>Built with</dt>
                <dd>{project.stack.slice(0, 4).map((s) => s.replace(/\s*\(.*\)$/, "").replace(/\s+\d+(\.\d+)*$/, "")).join(", ")}</dd>
              </>
            )}
          </dl>
        </div>
      </div>
    </Link>
  );
}
