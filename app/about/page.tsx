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

const EXPERIENCE: [role: string, where: string, when: string, what: string[]][] = [
  [
    "Founding intern",
    "Wai",
    "Oct to Dec 2026",
    [
      "Designed carousel templates in Figma for the team’s Instagram posts, and produced a Reel that earned 443K views in its first 24 hours.",
      "Analyzed engagement on wellness posts to develop five recurring series on health AI, medical discoveries and nutrition, and verified health claims against primary sources.",
    ],
  ],
  [
    "Software engineering intern",
    "SparkLabs",
    "Jul to Aug 2026",
    [
      "Built three internal tools for mentor matching, AI spending tracking and procurement screening in TypeScript, React, Next.js, Supabase and Vercel, working with staff to define requirements and improve the tools through testing and feedback.",
      "Developed the interface staff used to review mentor matches and schedule meetings across a network of 230+ portfolio companies and 300+ program teams.",
      "Built an AI spending portal that combined billing data from eight vendors across seven departments, and identified a reporting error that overstated monthly spend by 56%.",
      "Implemented a procurement screening pipeline that processed 2,000+ postings a week, and compared four language models to reduce false positives from four to zero across six test cases.",
    ],
  ],
  [
    "Art intern",
    "ISEA2025",
    "Mar to Jul 2025",
    [
      "Coordinated exhibition installation and venue operations with artists and organizers across multiple sites.",
    ],
  ],
  [
    "Website designer and board member",
    "Hwarang Youth Foundation",
    "Jan 2022 to Sep 2025",
    [
      "Redesigned the website’s visuals and navigation to make program information easier to find.",
      "Mentored high school students leading community projects, and coordinated sustainability initiatives including Earth Hour campaigns, beach cleanups and carbon-reduction activities.",
    ],
  ],
];

const PROJECTS: [name: string, kind: string, when: string, href: string, what: string[]][] = [
  [
    "Capsule",
    "Interactive portfolio website",
    "Nov to Dec 2026",
    "/work/portfolio",
    [
      "Built this site in Next.js, React, TypeScript and GSAP. Visitors browse projects by scrolling or by dragging the handle of a capsule machine.",
      "Standardized typography, spacing and animations across the portfolio and wrote scripts to test layouts and navigation at desktop and mobile screen sizes.",
    ],
  ],
  [
    "StudySignal",
    "Product design and user research, UC Berkeley Haas",
    "Aug to Dec 2026",
    "/work/study-signal",
    [
      "Designed a shared study device with four classmates to help students manage study sessions and breaks.",
      "We redesigned the device around separate focus, collaboration and break modes after prototype testing showed that noise level alone could not tell a productive discussion from a distraction.",
      "After the course ended, I designed and modeled the device in Fusion and created the materials, renders and animations in Blender.",
      "Made a SwiftUI prototype of the companion app for session check-in, personal goals and study summaries.",
    ],
  ],
  [
    "Race Story",
    "Formula 1 data visualization website",
    "Dec 2026",
    "/work/race-story",
    [
      "Designed a site that replays all 23 races of the 2026 Formula 1 season from timing data. Four races are told in full, and any race can be replayed while following one driver.",
      "Used FastF1 timing data to visualize overtakes and position changes, and directed the development of the site with Claude Code.",
    ],
  ],
];

const TOOLS: [string, string][] = [
  ["Programming", "TypeScript, JavaScript, Python, SQL, Xojo, R"],
  ["Frameworks and data", "React, Next.js, PostgreSQL, Supabase, Tailwind CSS, GSAP"],
  ["AI and tools", "OpenAI API, Anthropic API, Gemini API, Vercel, Google Cloud, Git, GitHub, Claude Code"],
  ["Design", "Figma, InDesign, Illustrator, Photoshop, SketchUp, Fusion, Blender, Higgsfield"],
  ["Languages", "English (fluent), Korean (native)"],
];

/** The points under one role or project, one line each. */
function Points({ items }: { items: string[] }) {
  return (
    <ul className="mt-2 max-w-[38rem] space-y-2 leading-[1.5] text-mist-dim">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

/**
 * Who made the site. On the home page this used to come out of a capsule;
 * here it has room for the parts a capsule could not hold.
 */
export default function About() {
  return (
    <div className="mx-auto max-w-[64rem] px-6 pb-24 pt-16 md:pb-36 md:pt-24">
      <h1 className="display text-[clamp(2.5rem,7vw,5rem)]">Sooyoung Kim</h1>
      <p className="mt-3 text-[clamp(1.375rem,3vw,2rem)] font-medium tracking-[-0.02em] text-mist-faint">
        Design engineer, Oakland
      </p>

      <div className="mt-10 max-w-[40rem] space-y-5 text-[clamp(1.125rem,1.8vw,1.3125rem)] leading-[1.42] text-mist-dim md:mt-14">
        <p>
          I study Art Practice at UC Berkeley and plan to add Data Science
          as a second major.
        </p>
        <p>
          In summer 2026 I was a software engineering intern at SparkLabs,
          where I built three internal tools. Since then I’ve been designing
          and building interactive websites, usually about things I’m
          interested in, like Formula 1.
        </p>
        <p>
          I’m most interested in design engineering, data visualization and
          product development.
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
            Structures in Data Science, Statistics, Linear Algebra and
            Differential Equations, Innovation and Design Thinking in Business,
            Electro-Crafting and Advanced Digital Media: Computer Graphics
            Studio.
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
                <Points items={what} />
              </li>
            ))}
          </ul>
        </Row>

        <Row label="Projects">
          <ul className="space-y-9">
            {PROJECTS.map(([name, kind, when, href, what]) => (
              <li key={name}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <p className="text-[1.1875rem] leading-[1.35] text-mist md:text-[1.3125rem]">{name}</p>
                  <p className="meta">{when}</p>
                </div>
                <p className="meta mt-1">{kind}</p>
                <Points items={what} />
                <Link href={href} aria-label={`Read the case study: ${name}`} className="link link-bare mt-4 inline-block">
                  Read the case study
                </Link>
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
            I surveyed residents and nonresidents and reviewed planning
            policies to compare how Los Angeles and Seoul use color, signage
            and architecture to shape each city’s identity.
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
