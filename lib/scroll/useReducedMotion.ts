"use client";

import { useEffect, useState } from "react";

/**
 * Reports whether the visitor asked for reduced motion.
 *
 * Starts as `null`, meaning "not known yet" — the server cannot know, and
 * rendering the animated hero for one frame and then yanking it is worse than
 * waiting a tick. Callers render the static branch while this is null, so the
 * quiet version is what ships in the HTML and the animated one is the upgrade.
 */
export function useReducedMotion(): boolean | null {
  const [reduced, setReduced] = useState<boolean | null>(null);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(query.matches);

    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

/** Matches `(max-width: <max>px)`, same "unknown until mounted" contract. */
export function useIsNarrow(max: number): boolean | null {
  const [narrow, setNarrow] = useState<boolean | null>(null);

  useEffect(() => {
    const query = window.matchMedia(`(max-width: ${max}px)`);
    setNarrow(query.matches);

    const onChange = (event: MediaQueryListEvent) => setNarrow(event.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, [max]);

  return narrow;
}
