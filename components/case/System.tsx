import { getProjects } from "@/lib/projects";
import { TINT_HEX, TINT_INK } from "@/lib/tints";

/**
 * The site's own type and colour, shown in the portfolio's case study.
 *
 * Each type sample is set with the classes the site really uses for that
 * role, so the sheet cannot drift from the pages. The colour values repeat
 * the tokens at the top of globals.css (the black room) and under
 * `:root[data-ground]` (the white page); change them there and here together.
 */

const TYPE: { name: string; spec: string; sample: string; className: string }[] = [
  {
    name: "Title",
    spec: "Medium, 40 to 72px, line height 1.05, tracking −0.035em",
    sample: "This Portfolio",
    className: "text-[clamp(2.5rem,7vw,4.5rem)] font-medium leading-[1.05] tracking-[-0.035em] text-mist",
  },
  {
    name: "Heading",
    spec: "Medium, 32 to 48px, line height 1.06, tracking −0.034em",
    sample: "One object on the home page",
    className: "text-[clamp(2rem,4.4vw,3rem)] font-medium leading-[1.06] tracking-[-0.034em] text-mist",
  },
  {
    name: "Tagline",
    spec: "Medium, 22 to 32px, line height 1.12, tracking −0.03em",
    sample: "and plain pages behind it.",
    className: "text-[clamp(1.375rem,3vw,2rem)] font-medium leading-[1.12] tracking-[-0.03em] text-mist",
  },
  {
    name: "Lead",
    spec: "Regular, 18 to 22px, line height 1.4, tracking −0.02em",
    sample: "Scroll turns the handle, and each project comes out as a capsule.",
    className: "text-[clamp(1.125rem,1.9vw,1.375rem)] leading-[1.4] tracking-[-0.02em] text-mist-dim",
  },
  {
    name: "Body",
    spec: "Regular, 17px, line height 1.47, tracking −0.022em",
    sample: "A case study is a white page of text and screenshots.",
    className: "text-[1.0625rem] leading-[1.47] tracking-[-0.022em] text-mist-dim",
  },
  {
    name: "Note",
    spec: "Regular, 14px, line height 1.43, tracking −0.016em, figures of equal width",
    sample: "Design and build, 2026",
    className: "meta",
  },
];

export function TypeScale() {
  return (
    <dl className="case-wide border-t border-rule">
      {TYPE.map(({ name, spec, sample, className }) => (
        <div
          key={name}
          className="grid items-baseline gap-x-8 gap-y-2 border-b border-rule py-5 md:grid-cols-[16rem_minmax(0,1fr)]"
        >
          <dt>
            <span className="block text-mist">{name}</span>
            <span className="meta block">{spec}</span>
          </dt>
          <dd className={`m-0 ${className}`}>{sample}</dd>
        </div>
      ))}
    </dl>
  );
}

const BLACK: [hex: string, role: string][] = [
  ["#000000", "Page"],
  ["#161617", "Tile"],
  ["#f5f5f7", "Text"],
  ["#a1a1a6", "Secondary text"],
  ["#86868b", "Notes"],
  ["#e9e4d8", "Buttons and links"],
];
const WHITE: [hex: string, role: string][] = [
  ["#ffffff", "Page"],
  ["#f5f5f7", "Tile"],
  ["#1d1d1f", "Text, buttons"],
  ["#515154", "Secondary text"],
  ["#6e6e73", "Notes"],
  ["#d2d2d7", "Hairlines"],
];

function Swatches({ items, edge }: { items: [string, string][]; edge: string }) {
  return (
    <ul className="m-0 mt-5 grid list-none grid-cols-2 gap-x-6 gap-y-4 p-0">
      {items.map(([hex, role]) => (
        <li key={role} className="m-0 flex items-center gap-3">
          <span
            aria-hidden="true"
            className="h-9 w-9 shrink-0 rounded-lg"
            style={{ background: hex, boxShadow: `inset 0 0 0 1px ${edge}` }}
          />
          <span className="text-[0.875rem] leading-[1.3]">
            <span className="block">{role}</span>
            <span className="block tabular-nums opacity-60">{hex}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

export function Palette() {
  const projects = getProjects();
  return (
    <div className="case-wide grid gap-4 md:gap-5">
      <div className="grid gap-4 md:grid-cols-2 md:gap-5">
        <div className="rounded-3xl p-6 md:p-7" style={{ background: "#000000", color: "#f5f5f7" }}>
          <p className="m-0 font-medium">Home</p>
          <Swatches items={BLACK} edge="rgb(255 255 255 / 0.16)" />
        </div>
        <div
          className="rounded-3xl p-6 md:p-7"
          style={{ background: "#ffffff", color: "#1d1d1f", boxShadow: "inset 0 0 0 1px #d2d2d7" }}
        >
          <p className="m-0 font-medium">Case study</p>
          <Swatches items={WHITE} edge="rgb(0 0 0 / 0.12)" />
        </div>
      </div>

      {/* One colour per project: the capsule's, and the same colour as type. */}
      <ul className="m-0 grid list-none gap-x-6 gap-y-4 rounded-3xl bg-void-lift p-6 sm:grid-cols-2 md:p-7 lg:grid-cols-3">
        {projects.map(({ slug, title, tint }) => (
          <li key={slug} className="m-0 flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-9 w-9 shrink-0 rounded-full"
              style={{ background: TINT_HEX[tint] }}
            />
            <span className="text-[0.875rem] leading-[1.3]">
              <span className="block font-medium" style={{ color: TINT_INK[tint] }}>
                {title}
              </span>
              <span className="block tabular-nums text-mist-faint">
                {TINT_HEX[tint]} capsule, {TINT_INK[tint]} text
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
