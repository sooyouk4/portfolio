"use client";

import { useEffect, useRef } from "react";

/**
 * Marks the root while a dark, full-window hero is under the site header, so
 * the header can drop its own ground and set its words in white over the
 * picture (`:root[data-hero]` in globals.css). An effect for the same reason
 * components/case/Ground is one: the mark has to go when the page does.
 */
export function HeroDark() {
  const probe = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const hero = probe.current?.parentElement;
    if (!hero) return;
    const root = document.documentElement;
    // The header is 3rem tall: the hero counts until its foot passes that line.
    const update = () => {
      if (hero.getBoundingClientRect().bottom > 48) root.dataset.hero = "";
      else delete root.dataset.hero;
    };
    update();
    root.dataset.heroReady = "";
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
      delete root.dataset.hero;
      delete root.dataset.heroReady;
    };
  }, []);
  return <span ref={probe} hidden />;
}
