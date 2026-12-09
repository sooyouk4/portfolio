"use client";

import { useEffect } from "react";
import type { Tint } from "@/lib/tints";

/**
 * Colours the room for a case study: marks the root element with the
 * project's tint, which globals.css turns into the page background and the
 * site header's colour.
 *
 * An effect, not markup, because the mark has to go when the page does. A
 * page kept in memory after leaving it must not go on colouring the next one.
 */
export function Ground({ tint }: { tint: Tint }) {
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.ground = tint;
    return () => {
      if (root.dataset.ground === tint) delete root.dataset.ground;
    };
  }, [tint]);
  return null;
}
