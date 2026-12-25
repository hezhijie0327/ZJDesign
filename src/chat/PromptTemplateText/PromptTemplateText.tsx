import { Fragment } from "react";

export interface PromptTemplateSegment {
  type: "text" | "slot";
  value: string;
}

/** Split a prompt template on [[slot]] placeholders into text and slot
 *  segments (empty text segments omitted, surrounding text whitespace kept). */
export function parsePromptTemplate(template: string): PromptTemplateSegment[] {
  const segments: PromptTemplateSegment[] = [];
  const re = /\[\[([^\n[\]]+)\]\]/g;
  let lastIndex = 0;
  let match = re.exec(template);
  while (match !== null) {
    if (match.index > lastIndex) {
      segments.push({ type: "text", value: template.slice(lastIndex, match.index) });
    }
    const value = (match[1] ?? "").trim();
    if (value) segments.push({ type: "slot", value });
    lastIndex = re.lastIndex;
    match = re.exec(template);
  }
  if (lastIndex < template.length) {
    segments.push({ type: "text", value: template.slice(lastIndex) });
  }
  return segments;
}

/** Inline renderer for prompt templates: [[slot]] brackets drop away and
 *  render as solid accent-soft highlight pills; plain text passes through. */
export function PromptTemplateText({ template, className }: { template: string; className?: string }) {
  const segments = parsePromptTemplate(template);
  return (
    <span className={className}>
      {segments.map((segment, index) =>
        segment.type === "slot" ? (
          <span className="rounded-field bg-accent-soft px-1 text-accent" key={`${segment.value}-${index}`}>
            {segment.value}
          </span>
        ) : (
          <Fragment key={`${segment.value}-${index}`}>{segment.value}</Fragment>
        ),
      )}
    </span>
  );
}
