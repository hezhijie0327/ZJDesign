/**
 * Open-tail inline soft-close (pure string transform for the OPEN tail block
 * ONLY — never touches frozen blocks and never mutates source `content`).
 *
 * Without soft-closing, a partially typed `**bold` or `` `code `` renders as
 * literal asterisks / backticks and then flips into `<strong>` / `<code>` the
 * moment the closing mark arrives — collapsing line width in one visible pop.
 * Appending temporary closing delimiters for the parse makes `<strong>` and
 * `<code>` continuous from the very first character; when the real closing
 * delimiter arrives on the wire the suffix becomes empty with zero layout flip.
 */

export function softCloseInlineTail(md: string): string {
  if (!md) return md;
  let bold = 0;
  let strike = 0;
  let codeDelimiter: string | null = null;

  let i = 0;
  while (i < md.length) {
    const ch = md[i];
    if (ch === "\\") {
      i += 2;
      continue;
    }
    if (ch === "`") {
      let run = 1;
      while (i + run < md.length && md[i + run] === "`") run += 1;
      const tick = "`".repeat(run);
      if (codeDelimiter === null) {
        codeDelimiter = tick;
      } else if (codeDelimiter === tick) {
        codeDelimiter = null;
      }
      i += run;
      continue;
    }
    if (codeDelimiter === null) {
      if (ch === "*" && md[i + 1] === "*") {
        bold = (bold + 1) % 2;
        i += 2;
        continue;
      }
      if (ch === "~" && md[i + 1] === "~") {
        strike = (strike + 1) % 2;
        i += 2;
        continue;
      }
    }
    i += 1;
  }

  let suffix = "";
  if (codeDelimiter !== null) {
    // Close an open inline code span (never mix code + emphasis closers inside code)
    return `${md}${codeDelimiter}`;
  }
  if (strike) suffix += "~~";
  if (bold) suffix += "**";
  return suffix ? `${md}${suffix}` : md;
}
