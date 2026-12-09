/**
 * What comes out of the first capsule.
 *
 * The introduction is a capsule like the projects are, which is the argument
 * the whole hero is making: this is one more thing the machine dispenses, not
 * a bio pinned above it.
 *
 * Each `data-intro-part` is a separate beat in the rise, so the name arrives
 * first and the rest follows it rather than the block appearing all at once.
 */
export function Intro({ center = false }: { center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-[34rem] text-center" : "max-w-[32rem]"}>
      <h2
        data-intro-part
        className="display text-[clamp(2.25rem,4.6vw,3.5rem)]"
      >
        Sooyoung Kim
      </h2>

      <p
        data-intro-part
        className="mt-2 text-[clamp(1.125rem,1.7vw,1.5rem)] font-medium tracking-[-0.02em] text-mist-faint"
      >
        Design engineer, Oakland
      </p>

      <p
        data-intro-part
        className="mt-7 text-[clamp(1rem,1.3vw,1.1875rem)] leading-[1.42] text-mist-dim"
      >
        I design in Figma and build in code. I study Art Practice at UC
        Berkeley, and in summer 2026 I built three internal tools as a software
        engineering intern at SparkLabs.
      </p>

      <p
        data-intro-part
        className="mt-4 text-[clamp(1rem,1.3vw,1.1875rem)] leading-[1.42] text-mist-dim"
      >
        Each tool puts a number in front of the staff who act on it. Most of
        the design work went into showing where that number comes from and
        when it should not be trusted.
      </p>
    </div>
  );
}
