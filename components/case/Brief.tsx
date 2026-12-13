import type { Tint } from "@/lib/tints";

/**
 * A case study in three lines, straight under its header: what was wrong,
 * what I did, where it ended up. Most visitors read this and nothing else,
 * so it comes before the long version rather than after it.
 *
 * The problem is the one sentence to take away, so it is set large across
 * the page under its label, in the project's colour; the other two are notes under it, side by side on a wide screen
 * (`.brief` in globals.css). Three equal columns gave all three the same
 * weight and nothing said which to read first.
 */
export function Brief({
  brief,
  className = "",
  style,
}: {
  brief: { problem: string; did: string; result: string; resultLabel?: string };
  /** Kept for callers; the brief no longer draws the capsule. */
  tint?: Tint;
  className?: string;
  style?: React.CSSProperties;
}) {
  const notes = [
    ["What I did", brief.did],
    [brief.resultLabel ?? "Public demo", brief.result],
  ];
  return (
    <div className={`brief ${className}`} style={style}>
      <p className="brief-label">The problem</p>
      <p className="brief-lead">{brief.problem}</p>
      <dl className="brief-notes">
        {notes.map(([term, detail]) => (
          <div key={term}>
            <dt>{term}</dt>
            <dd>{detail}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/**
 * The measured results, large, straight under the brief: the numbers a
 * visitor would otherwise have to scroll to Verification to find. Only
 * projects that measured something have them.
 */
export function Results({
  results,
  className = "",
  style,
}: {
  results: { value: string; label: string }[];
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div className={className} style={style}>
      <dl className="results">
        {results.map((r) => (
          <div key={r.label}>
            {/* The number first on screen; the label still names it. */}
            <dt>{r.label}</dt>
            <dd>{r.value}</dd>
          </div>
        ))}
      </dl>
      <p className="meta mt-4">Figures marked SparkLabs are from the internship. I measured the others in the public demo. See Verification for the test setup.</p>
    </div>
  );
}
