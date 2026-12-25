// Pure completed-sentence preview extraction for reasoning streams (shared by
// ./chat ThinkBlock and ./ai research thinking headers — zero dependencies).

function cleanReasoningParagraph(paragraph: string): string {
  return paragraph
    .replace(/`/g, "")
    .replace(/\*{1,3}/g, "")
    .replace(/_{2,}/g, "")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/^>\s?/gm, "")
    .replace(/^\s*[-+]\s+/gm, "")
    .replace(/^\s*\d+\.\s+/gm, "")
    .replace(/\s+/g, " ")
    .trim();
}

function completeSentences(paragraph: string): string[] {
  const cleaned = cleanReasoningParagraph(paragraph);
  if (!cleaned) return [];
  const sentences: string[] = [];
  let start = 0;
  const re = /[。！？!?]|\.(?=\s|$)/g;
  let match = re.exec(cleaned);
  while (match !== null) {
    const end = match.index + match[0].length;
    const sentence = cleaned.slice(start, end).trim();
    if (sentence) sentences.push(sentence);
    start = end;
    match = re.exec(cleaned);
  }
  return sentences;
}

/** The newest COMPLETE sentence (never a half-written tail) from reasoning
 *  text: scans paragraphs from last to first, strips light markdown noise,
 *  ignores decimal/domain dots like 3.14 or Node.js, drops snippets shorter
 *  than 6 chars and truncates past 100 chars on a word boundary. */
export function getLatestReasoningLine(text: string): string {
  if (text.trim() === "") return "";
  const paragraphs = text
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
  for (let p = paragraphs.length - 1; p >= 0; p--) {
    const paragraph = paragraphs[p];
    if (!paragraph) continue;
    const sentences = completeSentences(paragraph);
    for (let s = sentences.length - 1; s >= 0; s--) {
      const candidate = sentences[s]?.trim() ?? "";
      if (candidate.length < 6) continue;
      if (candidate.length <= 100) return candidate;
      const slice = candidate.slice(0, 100);
      const lastSpace = slice.lastIndexOf(" ");
      const head = (lastSpace > 0 ? slice.slice(0, lastSpace) : slice).replace(/\s+$/, "");
      return `${head}\u2026`;
    }
  }
  return "";
}
