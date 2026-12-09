import type { Tint } from "@/lib/tints";

/**
 * A case study in three lines, straight under its header: what was wrong,
 * what I did, where it ended up. Most visitors read this and nothing else,
 * so it comes before the long version rather than after it.
 *
 * Three plain columns under one hairline on a wide screen, a list on a
 * narrow one (`.brief` in globals.css). The capsule that opens the page is at
 * its top; the brief itself is only words.
 */
export function Brief({
  brief,
  className = "",
  style,
}: {
  brief: { problem: string; did: string; result: string };
  /** Kept for callers; the brief no longer draws the capsule. */
  tint?: Tint;
  className?: string;
  style?: React.CSSProperties;
}) {
  const rows = [
    ["The problem", brief.problem],
    ["What I did", brief.did],
    ["Where it ended up", brief.result],
  ];
  return (
    <dl className={`brief ${className}`} style={style}>
      {rows.map(([term, detail]) => (
        <div key={term}>
          <dt>{term}</dt>
          <dd>{detail}</dd>
        </div>
      ))}
    </dl>
  );
}
