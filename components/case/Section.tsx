import type { ReactNode } from "react";

/**
 * One section of a case study: a short label, a headline that says the point
 * rather than naming the topic, an optional lead, and then the detail.
 *
 * The same shape StudySignal's page uses (it shares the .ss-* styles), so the
 * written case studies and that one read as one site. The label takes the
 * project's own accent colour, set on the article as --ss-accent.
 */
export function Section({
  eyebrow,
  title,
  lead,
  paper = false,
  children,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  /** Set on a light panel, when the page takes its ground from the capsule. */
  paper?: boolean;
  children?: ReactNode;
}) {
  const section = (
    <section className="ss-section">
      <div className="ss-rise">
        <p className="ss-eyebrow">{eyebrow}</p>
        <h2 className="ss-h max-w-[18ch]">{title}</h2>
        {lead && <p className="ss-lead">{lead}</p>}
      </div>
      {children && <div className="case case-flush mt-12 md:mt-16">{children}</div>}
    </section>
  );
  return paper ? <div className="case-paper">{section}</div> : section;
}
