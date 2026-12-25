import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";
import { z } from "zod";
import { TINTS, type Tint } from "./tints";

/**
 * One MDX file in content/projects is one project. Dropping a file in adds a
 * capsule to the machine and a /work/<slug> page — there is no registry to
 * keep in step, which is the whole point.
 *
 * Frontmatter is validated, so a typo fails the build loudly instead of
 * quietly producing a capsule with no tint or a page with no title.
 */

export { TINT_HEX, type Tint } from "./tints";

const Frontmatter = z.object({
  title: z.string().min(1),
  org: z.string().min(1),
  year: z.string().min(1),
  role: z.string().min(1),
  order: z.number().int().positive(),
  tint: z.enum(TINTS),
  summary: z.string().min(1).max(140),
  /** The problem in one line, for the home page's tiles and list. Taken from
      the case study's own words; the summary says what was built instead. */
  hook: z.string().max(90).optional(),
  /** One outcome for the work list's pill. A status, or the scale of the
      project as Sooyoung has stated it (the About page has the same figures). */
  outcome: z.string().max(44).optional(),
  /** A second picture for the work list, beside the cover. Falls back to the
      first picture of `glance`. */
  also: z.string().startsWith("/").optional(),
  cover: z.string().startsWith("/").optional(),
  coverAlt: z.string().min(1).optional(),
  /** A closer picture for the home tile and the work list, where a whole
      dashboard is too small to read. The case study still opens on the cover. */
  card: z.string().startsWith("/").optional(),
  cardAlt: z.string().min(1).optional(),
  /** A shorter name for the home tile, where a long title takes two lines. */
  cardTitle: z.string().min(1).optional(),
  /** Which part of the picture the home tile keeps when it crops (CSS object-position). */
  cardPosition: z.string().min(1).optional(),
  stack: z.array(z.string()).default([]),
  /** The deployed build, if there is one a visitor can open. */
  live: z.url().optional(),
  /** What the button to the deployed build says, and the line above it at the
      foot of the page. The defaults describe a demo that runs on sample data. */
  liveLabel: z.string().min(1).optional(),
  liveNote: z.string().min(1).optional(),
  /** A button in the opening that jumps to a part of the page, such as a game. */
  heroLink: z.object({ label: z.string().min(1), href: z.string().startsWith("#") }).optional(),
  /** The source repository, where it is public. */
  repo: z.url().optional(),
  /** One bold line under the title. `taglineAccent` is its ending, set in
      the project's colour. */
  tagline: z.string().optional(),
  taglineAccent: z.string().optional(),
  /** The same screen in dark mode. The cover opens on it, then turns light. */
  coverDark: z.string().optional(),
  /** The picture behind the full-window opening, when it is not the dark cover. */
  hero: z.string().optional(),
  /** Which part of that picture the opening keeps when it crops (CSS object-position). */
  heroPosition: z.string().optional(),
  /** The case study in pictures, under its brief (components/case/Glance). */
  glance: z
    .array(
      z.object({
        src: z.string(),
        alt: z.string(),
        label: z.string(),
        focus: z.tuple([z.number(), z.number(), z.number()]).optional(),
        poster: z.string().optional(),
        paper: z.boolean().optional(),
      }),
    )
    .optional(),
  /** The case study in three lines, for someone who will read nothing else. */
  brief: z.object({ problem: z.string(), did: z.string(), result: z.string(), resultLabel: z.string().optional() }).optional(),
  /** Up to four figures, shown large under the brief: the scale of the
      internship project first, labelled SparkLabs, then numbers the case
      study's Verification section reports for the public demo. */
  results: z.array(z.object({ value: z.string().max(14), label: z.string().max(70) })).max(4).optional(),
  /** Set while copy or screenshots are still outstanding. */
  /** "bleed": the case study opens on its dark screen across the whole
      window and is set centred under it (app/work/[slug]). */
  layout: z.enum(["bleed"]).optional(),
  draft: z.boolean().default(false),
});

export type Project = z.infer<typeof Frontmatter> & {
  slug: string;
  body: string;
};

const CONTENT_DIR = join(process.cwd(), "content", "projects");

export function getProjects(): Project[] {
  const files = readdirSync(CONTENT_DIR).filter((f) => f.endsWith(".mdx"));

  const projects = files.map((file) => {
    const slug = file.replace(/\.mdx$/, "");
    const raw = readFileSync(join(CONTENT_DIR, file), "utf8");
    const { data, content } = matter(raw);

    const parsed = Frontmatter.safeParse(data);
    if (!parsed.success) {
      throw new Error(
        `content/projects/${file} has invalid frontmatter:\n` +
          parsed.error.issues
            .map((i) => `  ${i.path.join(".") || "(root)"}: ${i.message}`)
            .join("\n"),
      );
    }

    return { slug, body: content, ...parsed.data };
  });

  const seen = new Map<number, string>();
  for (const p of projects) {
    const clash = seen.get(p.order);
    if (clash) {
      throw new Error(
        `content/projects: order ${p.order} is used by both ${clash}.mdx and ${p.slug}.mdx`,
      );
    }
    seen.set(p.order, p.slug);
  }

  return projects.sort((a, b) => a.order - b.order);
}

export function getProject(slug: string): Project | undefined {
  return getProjects().find((p) => p.slug === slug);
}

/** What the machine needs: no MDX body, so it can cross to a client component. */
export type CapsuleProject = Pick<
  Project,
  "slug" | "title" | "org" | "year" | "summary" | "hook" | "role" | "stack" | "tint" | "cover" | "coverAlt" | "outcome" | "also" | "cardTitle" | "cardPosition"
>;

export function getCapsuleProjects(): CapsuleProject[] {
  return getProjects().map(
    ({ slug, title, org, year, summary, hook, role, stack, tint, cover, coverAlt, card, cardAlt, cardTitle, cardPosition, outcome, also, glance }) => ({
      cardTitle,
      cardPosition,
      outcome,
      also: also ?? glance?.find((g) => !g.src.endsWith(".mp4"))?.src,
      slug,
      title,
      org,
      year,
      summary,
      hook,
      role,
      stack,
      tint,
      cover: card ?? cover,
      coverAlt: card ? (cardAlt ?? coverAlt) : coverAlt,
    }),
  );
}
