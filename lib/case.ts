/**
 * Marks sections that have a heading and nothing under it.
 *
 * Unwritten sections are left in the MDX as a heading over a TODO comment. A
 * comment renders as nothing, which would leave bare headings stacked on the
 * page as if the layout were broken. Each one gets a <Pending /> instead, so
 * the page says plainly that the copy is still to come.
 */
export function markPending(body: string): string {
  const lines = body.replace(/\{\/\*[\s\S]*?\*\/\}/g, "").split("\n");
  const out: string[] = [];

  for (let i = 0; i < lines.length; i++) {
    out.push(lines[i]);
    if (!/^#{2,3} /.test(lines[i])) continue;

    let next = i + 1;
    while (next < lines.length && lines[next].trim() === "") next++;
    // A subsection directly under a section heading is content, not a gap.
    const empty = next === lines.length || /^## /.test(lines[next]);
    if (empty) out.push("", "<Pending />");
  }

  return out.join("\n");
}
