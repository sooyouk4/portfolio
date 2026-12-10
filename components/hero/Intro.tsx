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
    <div className={center ? "mx-auto max-w-[30rem] text-center text-balance" : "max-w-[32rem]"}>
      <h2
        data-intro-part
        className="display text-[clamp(2rem,4.4vw,3rem)]"
      >
        Sooyoung Kim
      </h2>

      <p
        data-intro-part
        className="mt-2 text-[clamp(1.125rem,1.8vw,1.3125rem)] font-medium tracking-[-0.02em] text-mist-faint"
      >
        Design engineer, Oakland
      </p>

      <p
        data-intro-part
        className="mt-7 text-[clamp(1.125rem,1.8vw,1.3125rem)] leading-[1.42] text-mist-dim"
      >
        I design and build interfaces in code. I study Art Practice at UC
        Berkeley, and in summer 2026 I built three internal tools as a software
        engineering intern at SparkLabs.
      </p>

      {/* The second paragraph is left to /about where the text is centred:
          two centred paragraphs are hard to read. */}
      {!center && (
        <p
          data-intro-part
          className="mt-4 text-[clamp(1.125rem,1.8vw,1.3125rem)] leading-[1.42] text-mist-dim"
        >
          At SparkLabs, I kept coming back to the same question. If someone saw
          a mentor match or a spending total that looked off, how could they
          check it? I designed the tools so staff could see why a mentor ranked
          highly or which payments added up to a total.
        </p>
      )}
    </div>
  );
}
