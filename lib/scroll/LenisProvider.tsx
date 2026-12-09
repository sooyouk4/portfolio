"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type Lenis from "lenis";
import { useReducedMotion } from "./useReducedMotion";

type LenisHandle = Lenis | null;

const LenisContext = createContext<{ current: LenisHandle }>({ current: null });

/**
 * Anything that needs to move the page — the draggable dial, for one — asks
 * for the Lenis instance here rather than touching `window.scrollTo`. That
 * keeps one source of truth for scroll position: the dial and the scrollbar
 * are two controls on the same value, never two competing animations.
 *
 * Returns a ref box, not the instance, so consumers don't re-render when Lenis
 * is created. It is `null` under reduced motion and before mount; callers fall
 * back to native scrolling, which is the correct behaviour in both cases.
 */
export function useLenis() {
  return useContext(LenisContext);
}

export function LenisProvider({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  const handle = useRef<LenisHandle>(null);
  const [, force] = useState(0);

  useEffect(() => {
    // Unknown (null) or true: no smooth scrolling, and no Lenis in the bundle.
    if (reduced !== false) return;

    let lenis: Lenis | null = null;
    let detach: (() => void) | undefined;
    let cancelled = false;

    (async () => {
      const [{ default: LenisCtor }, { gsap }, { ScrollTrigger }] =
        await Promise.all([
          import("lenis"),
          import("gsap"),
          import("gsap/ScrollTrigger"),
        ]);
      if (cancelled) return;

      gsap.registerPlugin(ScrollTrigger);

      lenis = new LenisCtor({
        // Deliberate, with weight. Long enough to feel damped, short enough
        // that the page never feels like it is lagging the wheel.
        duration: 1.05,
        easing: (t) => 1 - Math.pow(1 - t, 3),
        wheelMultiplier: 0.9,
        touchMultiplier: 1.6,
        // Let touch devices scroll natively: Lenis-on-touch reads as mush.
        syncTouch: false,
      });
      handle.current = lenis;

      // Lenis owns the scroll value; ScrollTrigger just reads it.
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis?.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      // Pin heights were measured before Lenis existed; re-measure once.
      ScrollTrigger.refresh();

      detach = () => {
        gsap.ticker.remove(tick);
        lenis?.off("scroll", ScrollTrigger.update);
      };

      force((n) => n + 1);
    })();

    return () => {
      cancelled = true;
      detach?.();
      lenis?.destroy();
      handle.current = null;
    };
  }, [reduced]);

  return <LenisContext.Provider value={handle}>{children}</LenisContext.Provider>;
}
