import type { ReactNode } from "react";

/*
 * Apart from the other MDX components because components/case/Section looks
 * for these two among its children, and mdx.tsx imports Section.
 */

/** An aside about the material itself, such as where the screens come from. */
export function Note({ children }: { children: ReactNode }) {
  return (
    <aside className="rounded-2xl bg-void-lift px-5 py-4 text-[0.9375rem] leading-[1.5] text-mist-dim [&>p]:m-0">
      {children}
    </aside>
  );
}

/** Named parts of a system, one row each. */
export function Spec({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="border-t border-rule">
      {rows.map(([term, detail]) => (
        <div
          key={term}
          className="grid gap-x-8 gap-y-1 border-b border-rule py-4 md:grid-cols-[9rem_minmax(0,1fr)]"
        >
          <dt className="text-mist">{term}</dt>
          <dd className="m-0 text-mist-dim">{detail}</dd>
        </div>
      ))}
    </dl>
  );
}
