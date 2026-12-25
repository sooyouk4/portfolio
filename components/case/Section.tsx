import { Children, isValidElement, type ReactNode } from "react";
import { Note, Spec } from "./Spec";

/**
 * One section of a case study: a short label, a headline that says the point
 * rather than naming the topic, an optional lead, and then the detail.
 *
 * The same shape StudySignal's page uses (it shares the .ss-* styles), so the
 * written case studies and that one read as one site. The label takes the
 * project's own accent colour, set on the article as --ss-accent.
 *
 * When the detail opens with prose and then a <Spec>, the two are set side by
 * side from 64rem: the prose and any <Note> after the table on the left, the
 * table on the right (`.case-beside` in globals.css). Narrower than that they
 * stack in the order they were written.
 */
/**
 * Detail a reader can skip: a row with a label and a plus, which opens in
 * place. The browser's own <details>, so it works without script, opens for
 * find-in-page and is reachable by keyboard. Styles are `.fold` in globals.css.
 */
export function Fold({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <details className="fold case-wide">
      <summary>
        <span>{title}</span>
        <span aria-hidden="true" className="fold-mark" />
      </summary>
      <div className="fold-body case case-flush">{children}</div>
    </details>
  );
}

export function Section({
  eyebrow,
  title,
  lead,
  paper = false,
  id,
  fold,
  children,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  /** Keep the detail closed under the headline, behind a row with this label. */
  fold?: string;
  /** Set on a light panel, when the page takes its ground from the capsule. */
  paper?: boolean;
  /** A name for links within the page. */
  id?: string;
  children?: ReactNode;
}) {
  // The opening run: prose, then a Spec, then perhaps a Note.
  const kids = Children.toArray(children).filter((k) => typeof k !== "string" || k.trim() !== "");
  const at = kids.findIndex((k) => isValidElement(k) && k.type === Spec);
  const after = kids[at + 1];
  const noted = at > 0 && isValidElement(after) && after.type === Note;
  const beside =
    at > 0 ? { text: kids.slice(0, at), spec: kids[at], note: noted ? after : null } : null;
  const rest = beside ? kids.slice(at + (noted ? 2 : 1)) : kids;

  const section = (
    <section id={id} className="ss-section scroll-mt-16">
      <div className="ss-rise">
        <p className="ss-eyebrow">{eyebrow}</p>
        <h2 className="ss-h max-w-[24ch]">{title}</h2>
        {lead && <p className="ss-lead">{lead}</p>}
      </div>
      {fold ? (
        <details className="fold fold-section">
          <summary>
            <span>{fold}</span>
            <span aria-hidden="true" className="fold-mark" />
          </summary>
          <div className="fold-body case case-flush">{kids}</div>
        </details>
      ) : (
        <>
          {beside && (
            <div className="case-beside mt-12 md:mt-16">
              <div className="case case-flush">{beside.text}</div>
              <div className="case-beside-spec">{beside.spec}</div>
              {beside.note && <div className="case case-flush case-beside-note">{beside.note}</div>}
            </div>
          )}
          {rest.length > 0 && (
            <div className={`case case-flush ${beside ? "mt-8" : "mt-12 md:mt-16"}`}>{rest}</div>
          )}
        </>
      )}
    </section>
  );
  return paper ? <div className="case-paper">{section}</div> : section;
}
