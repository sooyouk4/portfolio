"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A small bar at the foot of the window while a case study is being read:
 * the label of the section on screen, and the link to the demo, so the demo
 * is one click away from anywhere in the text and not only from the top and
 * the end of the page.
 *
 * It appears once the hero has gone and leaves when the page's own "Try it
 * yourself" (or the next capsule) arrives, which carries the same link.
 * The styles are `.case-bar` in globals.css.
 */
export function CaseBar({ title, href, action }: { title: string; href: string; action: string }) {
  const bar = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState(title);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const article = bar.current?.closest("article");
    if (!article) return;
    const hero = article.querySelector("header");
    const end = article.querySelector("[data-bar-end], .next-capsule");
    const marks = Array.from(article.querySelectorAll(".ss-eyebrow"));

    let frame = 0;
    const update = () => {
      frame = 0;
      const h = innerHeight;
      const past = hero ? hero.getBoundingClientRect().bottom < h * 0.4 : scrollY > h;
      const ended = end ? end.getBoundingClientRect().top < h * 0.8 : false;
      setShown(past && !ended);
      // The last section label that has come up past the middle of the window.
      let current = title;
      for (const mark of marks) {
        if (mark.getBoundingClientRect().top < h * 0.6) current = mark.textContent || current;
      }
      setLabel(current);
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", queue);
      removeEventListener("resize", queue);
    };
  }, [title]);

  return (
    <div ref={bar} className="case-bar" data-shown={shown ? "" : undefined} inert={!shown}>
      {/* The page's headings already say where the reader is. */}
      <span aria-hidden="true" className="case-bar-label">
        <span key={label}>{label}</span>
      </span>
      <a href={href} target="_blank" rel="noreferrer">
        {action}
      </a>
    </div>
  );
}
