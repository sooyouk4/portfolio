import Image from "next/image";
import { ClosingFilm } from "@/components/site/ClosingFilm";
import { CONTACT } from "@/lib/site";

/**
 * The last thing on the home page: how to reach me.
 *
 * The hero ends on four projects and the list repeats them; without this the
 * page simply stops. Behind it is the machine's sphere, now empty, with light passing over it. One main action, and two quieter links beside it.
 */
export function Closing() {
  const more: [string, string][] = [
    ["LinkedIn", CONTACT.linkedin],
    ["GitHub", CONTACT.github],
  ];
  return (
    <section id="contact" className="relative isolate overflow-x-clip">
      <div className="mx-auto flex min-h-[92svh] max-w-[64rem] flex-col items-center justify-center px-6 pt-24 text-center md:pt-32">
      {/* The sphere again, with everything taken out of it. The words sit
          inside the glass. */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 aspect-[1344/752] h-[min(96svh,62rem,118vw)] -translate-x-[51%] -translate-y-[47%] select-none opacity-70">
        <Image
          src="/machine/sphere-empty.webp"
          alt=""
          width={1920}
          height={1074}
          sizes="(max-width: 767px) 190vw, 1400px"
          // The base rule for images (max-width: 100%) outranks a utility.
          style={{ maxWidth: "none" }}
          className="h-full w-full"
        />
        <ClosingFilm />
      </div>
      <h2 className="display mx-auto max-w-[14ch] text-[clamp(2.5rem,7vw,5rem)]">
        That’s the last capsule
      </h2>
      <p className="mx-auto mt-6 max-w-[30rem] text-[1.1875rem] leading-[1.4] text-mist-dim md:text-[1.3125rem]">
        I’m looking for a Summer{"\u00a0"}2027 internship in design engineering or
        business strategy. I’d love to hear from you.
      </p>

      <a href={`mailto:${CONTACT.email}`} className="pill mt-9">
        Email me
      </a>

      <ul className="mt-4 flex flex-wrap justify-center gap-x-7 text-[0.9375rem]">
        {more.map(([label, href]) => (
          <li key={label}>
            <a href={href} target="_blank" rel="noreferrer" className="link link-bare inline-block py-3">
              {label}
            </a>
          </li>
        ))}
      </ul>
      </div>
    </section>
  );
}
