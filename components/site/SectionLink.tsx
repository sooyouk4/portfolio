"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { useLenis } from "@/lib/scroll/LenisProvider";

/**
 * A header link to a section of the first page. From another page it is an
 * ordinary link (HashScroll finishes the job on arrival). Already on the first
 * page it scrolls there itself, because a link to the address you are already
 * at does nothing.
 */
export function SectionLink({ id, children }: { id: string; children: ReactNode }) {
  const pathname = usePathname();
  const lenis = useLenis();

  return (
    <Link
      href={`/#${id}`}
      className="inline-block py-3 transition-colors hover:text-mist"
      onClick={(event) => {
        const el = document.getElementById(id);
        if (pathname !== "/" || !el) return;
        event.preventDefault();
        history.replaceState(null, "", `/#${id}`);
        const top = el.getBoundingClientRect().top + scrollY - 48;
        if (lenis.current) lenis.current.scrollTo(top, { immediate: true, force: true });
        else scrollTo(0, top);
      }}
    >
      {children}
    </Link>
  );
}
