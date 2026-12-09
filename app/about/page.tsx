import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Sooyoung Kim, design engineer in Oakland. Art Practice at UC Berkeley; software engineering intern at SparkLabs in summer 2026.",
};

/** One row of the page: a label on the left, what it labels on the right. */
function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-x-10 gap-y-4 border-t border-rule py-10 md:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] md:py-14">
      <h2 className="meta">{label}</h2>
      <div>{children}</div>
    </section>
  );
}

const EXPERIENCE: [role: string, where: string, when: string, what: string][] = [
  [
    "Founding intern",
    "Wai",
    "Oct 2026 to present",
    "Design the templates for the team's Instagram posts in Figma, plan recurring series from how earlier posts performed, and check health claims against primary sources.",
  ],
  [
    "Software engineering intern",
    "SparkLabs",
    "Jul to Aug 2026",
    "Built three internal tools as the sole developer, for mentor matching, AI spending and tender screening, working with the staff who use them to define what each one had to do.",
  ],
  [
    "Art intern",
    "ISEA2025",
    "Mar to Jul 2025",
    "Coordinated exhibition installation and venue operations with artists and organisers across several sites, and was the on-site contact for scheduling and setup.",
  ],
  [
    "Website designer and board member",
    "Hwarang Youth Foundation",
    "Jan 2022 to Sep 2025",
    "Redesigned the site's visuals and navigation so programme information was easier to find, and mentored high school students leading community projects.",
  ],
];

const TOOLS: [string, string][] = [
  ["Design", "Figma, Illustrator, Photoshop, InDesign, Blender, SketchUp"],
  ["Code", "TypeScript, JavaScript, Python, SQL, R"],
  ["Frameworks and data", "React, Next.js, PostgreSQL, Supabase"],
  ["Languages", "Korean (native), English (fluent)"],
];

/**
 * Who made the site. On the home page this used to come out of a capsule;
 * here it has room for the parts a capsule could not hold.
 */
export default function About() {
  return (
    <div className="mx-auto max-w-[64rem] px-6 pb-24 pt-16 md:pb-36 md:pt-24">
      <h1 className="display text-[clamp(2.5rem,7vw,5rem)]">Sooyoung Kim</h1>
      <p className="mt-3 text-[clamp(1.25rem,2.4vw,1.75rem)] font-medium tracking-[-0.02em] text-mist-faint">
        Design engineer, Oakland
      </p>

      <div className="mt-10 max-w-[40rem] space-y-5 text-[clamp(1.125rem,1.8vw,1.3125rem)] leading-[1.42] text-mist-dim md:mt-14">
        <p>
          I design and build interfaces in code. I study Art Practice at UC
          Berkeley, and in summer 2026 I built three internal tools as a
          software engineering intern at SparkLabs.
        </p>
        <p>
          At SparkLabs, I kept coming back to the same question. If someone
          saw a mentor match or a spending total that looked off, how could
          they check it? I designed the tools so staff could see why a mentor
          ranked highly or which payments added up to a total.
        </p>
      </div>

      <div className="mt-16 md:mt-24">
        <Row label="Education">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <p className="text-[1.1875rem] leading-[1.35] text-mist md:text-[1.3125rem]">
              University of California, Berkeley
            </p>
            <p className="meta">Expected June 2028</p>
          </div>
          <ul className="mt-2 space-y-1 leading-[1.5] text-mist-dim">
            <li>B.A. in Art Practice</li>
            <li>Intended second major in Data Science</li>
            <li>Transferred from UC Irvine</li>
          </ul>
          <p className="mt-4 max-w-[38rem] text-[0.9375rem] leading-[1.5] text-mist-faint">
            Coursework includes Introduction to Data Science, Computational
            Structures in Data Science, Innovation and Design Thinking in
            Business, Electro-Crafting, and Advanced Digital Media: Computer
            Graphics Studio.
          </p>
        </Row>

        <Row label="Experience">
          <ul className="space-y-9">
            {EXPERIENCE.map(([role, where, when, what]) => (
              <li key={where}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <p className="text-[1.1875rem] leading-[1.35] text-mist md:text-[1.3125rem]">
                    {role}, {where}
                  </p>
                  <p className="meta">{when}</p>
                </div>
                <p className="mt-2 max-w-[38rem] leading-[1.5] text-mist-dim">{what}</p>
              </li>
            ))}
          </ul>
        </Row>

        <Row label="Research">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <p className="max-w-[30rem] text-[1.1875rem] leading-[1.35] text-mist md:text-[1.3125rem]">
              Visual Aesthetics and Urban Branding: A Comparative Study of Los
              Angeles and Seoul
            </p>
            <p className="meta">Mar to Nov 2025</p>
          </div>
          <p className="mt-2 max-w-[38rem] leading-[1.5] text-mist-dim">
            A research paper on how colour, signage, architecture and spatial
            design work as tools of urban branding. It sets the decentralised,
            neighbourhood-led planning of Los Angeles against the centralised,
            top-down standards of Seoul, using an original online survey of
            residents and non-residents alongside planning policy.
          </p>
          <a
            href="/papers/visual-aesthetics-urban-branding.pdf"
            target="_blank"
            rel="noreferrer"
            className="link link-bare mt-4 inline-block"
          >
            Read the paper (PDF, 42 pages)
          </a>
        </Row>

        <Row label="Tools">
          <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {TOOLS.map(([term, detail]) => (
              <div key={term}>
                <dt className="meta">{term}</dt>
                <dd className="m-0 mt-1 leading-[1.45] text-mist">{detail}</dd>
              </div>
            ))}
          </dl>
        </Row>

        <Row label="Contact">
          <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
            <a href={`mailto:${CONTACT.email}`} className="pill">
              Email me
            </a>
            <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" className="link link-bare">
              LinkedIn
            </a>
            <a href={CONTACT.github} target="_blank" rel="noreferrer" className="link link-bare">
              GitHub
            </a>
            <Link href="/work" className="link link-bare">
              See the work
            </Link>
          </div>
        </Row>
      </div>
    </div>
  );
}
