"use client";

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";
import { useLenis } from "@/lib/scroll/LenisProvider";

/**
 * A case study always opens at its top, with its capsule entrance.
 *
 * However it is reached: a tile, the next-capsule link, or the browser's
 * Back and Forward, which would otherwise put the visitor back where they
 * stopped reading, past the entrance and with it already over. The home page
 * is left alone, so going Back from a case study still returns to the place
 * in the work list it was opened from.
 */
/** How long a page reached by scrolling holds still: its capsule's journey
 *  and opening, and the title's first words. */
const HOLD = 1900;

export function CaseTop() {
  const pathname = usePathname();
  const lenis = useLenis();

  useLayoutEffect(() => {
    if (!pathname.startsWith("/work/")) return;

    const top = () => {
      if (lenis.current) lenis.current.scrollTo(0, { immediate: true, force: true });
      scrollTo(0, 0);
    };
    // The entrance is CSS, and a page kept from an earlier visit has already
    // played it. Start it again from the beginning.
    const replay = () => {
      for (const animation of document.getAnimations()) {
        if (!(animation instanceof CSSAnimation)) continue;
        if (!(animation.timeline instanceof DocumentTimeline)) continue;
        if (!animation.animationName.startsWith("case-")) continue;
        animation.cancel();
        animation.play();
      }
    };

    top();
    replay();

    // Arriving by scrolling off the end of the page before (NextCapsule): the
    // wheel is still turning, and a trackpad keeps sending momentum for a
    // second after the fingers lift. Left alone that carries straight on down
    // this page, past its title. So the page holds still while its capsule
    // travels and opens, then lets go.
    if ("handoff" in document.documentElement.dataset) {
      const block = (event: Event) => event.preventDefault();
      const keys = (event: KeyboardEvent) => {
        if ([" ", "PageDown", "End", "ArrowDown"].includes(event.key)) event.preventDefault();
      };
      lenis.current?.stop();
      addEventListener("wheel", block, { passive: false });
      addEventListener("touchmove", block, { passive: false });
      addEventListener("keydown", keys);
      let held = 0;
      const pin = () => {
        if (scrollY !== 0) scrollTo(0, 0);
        held = requestAnimationFrame(pin);
      };
      held = requestAnimationFrame(pin);
      // The mark is done with once the capsule has finished arriving.
      const arrived = (event: AnimationEvent) => {
        if (event.animationName !== "case-capsule-arrive") return;
        delete document.documentElement.dataset.handoff;
        removeEventListener("animationend", arrived);
      };
      addEventListener("animationend", arrived);
      const release = () => {
        cancelAnimationFrame(held);
        removeEventListener("wheel", block);
        removeEventListener("touchmove", block);
        removeEventListener("keydown", keys);
        lenis.current?.start();
        top();
      };
      const timer = window.setTimeout(release, HOLD);
      return () => {
        clearTimeout(timer);
        removeEventListener("animationend", arrived);
        release();
      };
    }
    // The browser restores its remembered position a moment after Back or
    // Forward. Hold the top for a moment so that does not win, and stop
    // as soon as the visitor scrolls themselves.
    const until = performance.now() + 400;
    let frame = 0;
    const hold = () => {
      if (performance.now() > until) return;
      if (scrollY !== 0) top();
      frame = requestAnimationFrame(hold);
    };
    frame = requestAnimationFrame(hold);
    const stop = () => cancelAnimationFrame(frame);
    const events = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
    events.forEach((name) => addEventListener(name, stop, { passive: true, once: true }));

    return () => {
      stop();
      events.forEach((name) => removeEventListener(name, stop));
    };
  }, [pathname, lenis]);

  return null;
}
