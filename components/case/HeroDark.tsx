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
    // It also stops counting once it has shrunk away from the header: the
    // header's words then sit on the white page, at the top and at the sides.
    const measure = () => {
      const box = hero.getBoundingClientRect();
      if (box.bottom > 48 && box.top < 16 && box.left < 16) root.dataset.hero = "";
      else delete root.dataset.hero;
    };
    // The shrink is driven by the scroll position and is applied after the
    // scroll event, so measure on the next frame as well.
    let frame = 0;
    const update = () => {
      measure();
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };
    update();
    root.dataset.heroReady = "";
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
      cancelAnimationFrame(frame);
      delete root.dataset.hero;
      delete root.dataset.heroReady;
    };
  }, []);
  return <span ref={probe} hidden />;
}
