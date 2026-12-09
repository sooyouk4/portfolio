"use client";

import { useEffect } from "react";
import { useLenis } from "@/lib/scroll/LenisProvider";

/**
 * Makes "/#work" land on the work list when arriving from another page.
 *
 * The browser jumps to the anchor as soon as the page exists, but the hero
 * above it is not yet its full pinned length, so the jump lands inside the
 * capsule sequence instead. This follows the anchor for a moment while the
 * page settles, and lets go the instant the visitor scrolls themselves.
 */
export function HashScroll() {
  const lenis = useLenis();

  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;

    // The hero is not its full pinned length until its script has run, which
    // on a cold load can take seconds. So this holds on until the pin exists
    // and the page has stopped changing height, not for a fixed time.
    let frame = 0;
    let height = 0;
    let settledAt = performance.now();
    const giveUp = performance.now() + 12000;
    const stop = () => cancelAnimationFrame(frame);
    const follow = () => {
      const now = performance.now();
      const el = document.getElementById(id);
      let there = false;
      if (el) {
        const top = el.getBoundingClientRect().top + scrollY - 48; // under the header
        there = Math.abs(top - scrollY) <= 2;
        if (!there) {
          if (lenis.current) lenis.current.scrollTo(top, { immediate: true, force: true });
          else scrollTo(0, top);
        }
      }
      const h = document.documentElement.scrollHeight;
      if (h !== height || !there) {
        height = h;
        settledAt = now;
      }
      const pinned = document.querySelector(".pin-spacer") !== null;
      if (now < giveUp && !(pinned && now - settledAt > 800)) frame = requestAnimationFrame(follow);
    };
    frame = requestAnimationFrame(follow);

    const events = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
    events.forEach((e) => addEventListener(e, stop, { once: true, passive: true }));
    return () => {
      stop();
      events.forEach((e) => removeEventListener(e, stop));
    };
  }, [lenis]);

  return null;
}
