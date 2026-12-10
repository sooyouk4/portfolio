import Link from "next/link";
import { SectionLink } from "./SectionLink";

/**
 * A thin bar that stays out of the way: small type, no rule, a little blur so
 * the machine can pass behind it without the labels losing their ground.
 */
export function Header() {
  return (
    <header className="site-header sticky top-0 z-40 bg-void/70 backdrop-blur-xl backdrop-saturate-150">
      <div className="mx-auto flex h-12 max-w-[64rem] items-center justify-between px-6">
        <Link
          href="/"
          className="inline-block py-3 text-[0.875rem] font-semibold tracking-[-0.016em] text-mist"
        >
          Sooyoung Kim
        </Link>

        <nav aria-label="Sections">
          <ul className="flex gap-5 md:gap-7 text-[0.875rem] tracking-[-0.016em] text-mist/80">
            <li>
              <Link href="/work" className="inline-block py-3 transition-colors hover:text-mist">
                Work
              </Link>
            </li>
            <li>
              <Link href="/about" className="inline-block py-3 transition-colors hover:text-mist">
                About
              </Link>
            </li>
            <li>
              <SectionLink id="contact">Contact</SectionLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
