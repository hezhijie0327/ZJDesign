// Curated JSX examples for ai-extra.tsx rich scenes — imported ONLY by the lazy
// ai-extra.tsx demo module.

import { Button } from "@hezhijie0327/zjdesign";
import {
  AnswerValue,
  BodyRow,
  BrowserOutline,
  ClarifyGate,
  citeToLinks,
  MarkdownAnswer,
  ReportPaper,
} from "@hezhijie0327/zjdesign/ai";
import { useState } from "react";
import type { DemoDocExample } from "../../workbench/demoDocTypes.ts";

const answerValueExamples: readonly DemoDocExample[] = [
  {
    id: "answer-value-three-decision-shapes",
    titleKey: "demo.docsC.avExShapesTitle",
    rationaleKey: "demo.docsC.avExShapesWhy",
    filename: "AnswerValueDecisionShapes.tsx",
    code: [
      'import { AnswerValue, BodyRow } from "@hezhijie0327/zjdesign/ai";',
      "",
      "export function AnswerValueDecisionShapes() {",
      "  return (",
      '    <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">',
      "      <BodyRow>",
      '        <span className="font-mono text-xs text-ink-3">noul</span>',
      '        <AnswerValue answer={{ type: "noul", noul: 0.82 }} />',
      "      </BodyRow>",
      "      <BodyRow>",
      '        <span className="font-mono text-xs text-ink-3">choice</span>',
      '        <AnswerValue answer={{ type: "choice", choice: "cotton", probabilities: { cotton: 0.72, linen: 0.28 }, confidence: 0.9 }} />',
      "      </BodyRow>",
      "      <BodyRow>",
      '        <span className="font-mono text-xs text-ink-3">score</span>',
      '        <AnswerValue answer={{ type: "score", score: 4, probabilities: { "3": 0.2, "4": 0.6, "5": 0.2 }, legend: { "3": "Good", "4": "Great", "5": "Best" } }} />',
      "      </BodyRow>",
      "    </div>",
      "  );",
      "}",
      "",
    ].join("\n"),
    specimen: (
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
        <BodyRow>
          <span className="font-mono text-xs text-ink-3">noul</span>
          <AnswerValue answer={{ type: "noul", noul: 0.82 }} />
        </BodyRow>
        <BodyRow>
          <span className="font-mono text-xs text-ink-3">choice</span>
          <AnswerValue
            answer={{ type: "choice", choice: "cotton", probabilities: { cotton: 0.72, linen: 0.28 }, confidence: 0.9 }}
          />
        </BodyRow>
        <BodyRow>
          <span className="font-mono text-xs text-ink-3">score</span>
          <AnswerValue
            answer={{
              type: "score",
              score: 4,
              probabilities: { "3": 0.2, "4": 0.6, "5": 0.2 },
              legend: { "3": "Good", "4": "Great", "5": "Best" },
            }}
          />
        </BodyRow>
      </div>
    ),
  },
];

function ClarifyGateExampleSpecimen() {
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState<string | null | undefined>(undefined);
  return (
    <div className="space-y-3">
      <Button onClick={() => setOpen(true)} variant="outline">
        Open scope questions
      </Button>
      <ClarifyGate
        ask={{
          intro: "Scope the search before running it.",
          questions: [
            { q: "Which regions?", type: "multi", options: ["EU", "US", "APAC"] },
            { q: "Primary currency?", type: "single", options: ["USD", "EUR"] },
          ],
        }}
        onSubmit={(text) => {
          setResult(text);
          setOpen(false);
        }}
        open={open}
      />
      <p className="rounded-field border border-line bg-bg p-3 font-mono text-xs text-ink-2 break-words">
        {result === undefined
          ? "idle (not answered yet)"
          : result === null
            ? "onSubmit(null): skipped or empty confirm"
            : result}
      </p>
    </div>
  );
}

const clarifyGateExamples: readonly DemoDocExample[] = [
  {
    id: "clarify-gate-skip-vs-confirm-null",
    titleKey: "demo.docsC.clarifyExGateTitle",
    rationaleKey: "demo.docsC.clarifyExGateWhy",
    filename: "ClarifyGateSkipAndEmptyConfirm.tsx",
    code: [
      'import { Button } from "@hezhijie0327/zjdesign";',
      'import { ClarifyGate } from "@hezhijie0327/zjdesign/ai";',
      'import { useState } from "react";',
      "",
      "export function ClarifyGateSkipAndEmptyConfirm() {",
      "  const [open, setOpen] = useState(false);",
      "  const [result, setResult] = useState<string | null | undefined>(undefined);",
      "",
      "  return (",
      '    <div className="space-y-3">',
      '      <Button onClick={() => setOpen(true)} variant="outline">Open scope questions</Button>',
      "      <ClarifyGate",
      "        ask={{",
      '          intro: "Scope the search before running it.",',
      "          questions: [",
      '            { q: "Which regions?", type: "multi", options: ["EU", "US", "APAC"] },',
      '            { q: "Primary currency?", type: "single", options: ["USD", "EUR"] },',
      "          ],",
      "        }}",
      "        onSubmit={(text) => {",
      "          setResult(text);",
      "          setOpen(false);",
      "        }}",
      "        open={open}",
      "      />",
      '      <p className="rounded-field border border-line bg-bg p-3 font-mono text-xs text-ink-2 break-words">',
      '        {result === undefined ? "idle (not answered yet)" : result === null ? "onSubmit(null): skipped or empty confirm" : result}',
      "      </p>",
      "    </div>",
      "  );",
      "}",
      "",
    ].join("\n"),
    specimen: <ClarifyGateExampleSpecimen />,
  },
];

const browserOutlineExamples: readonly DemoDocExample[] = [
  {
    id: "browser-outline-refs-and-frames",
    titleKey: "demo.docsC.outlineExRefsTitle",
    rationaleKey: "demo.docsC.outlineExRefsWhy",
    filename: "BrowserOutlineFrameIndent.tsx",
    code: [
      'import { BrowserOutline } from "@hezhijie0327/zjdesign/ai";',
      "",
      "export function BrowserOutlineFrameIndent() {",
      "  return (",
      "    <BrowserOutline",
      '      snapshot={["Page: Paper tokens (https://design.zj.example/tokens)", "e1\\ttextbox\\tSearch query", "e2\\tbutton\\tSearch", "-- frame f1 (https://design.zj.example/embed)", "f1e3\\tcombobox\\tRegion"].join("\\n")}',
      '      t={(key) => (key === "copy" ? "Copy" : key)}',
      "    />",
      "  );",
      "}",
      "",
    ].join("\n"),
    specimen: (
      <BrowserOutline
        snapshot={[
          "Page: Paper tokens (https://design.zj.example/tokens)",
          "e1\ttextbox\tSearch query",
          "e2\tbutton\tSearch",
          "-- frame f1 (https://design.zj.example/embed)",
          "f1e3\tcombobox\tRegion",
        ].join("\n")}
        t={(key) => (key === "copy" ? "Copy" : key)}
      />
    ),
  },
];

const reportPaperExamples: readonly DemoDocExample[] = [
  {
    id: "report-paper-settled-stamp",
    titleKey: "demo.docsC.reportExStampTitle",
    rationaleKey: "demo.docsC.reportExStampWhy",
    filename: "ReportPaperSettledStamp.tsx",
    code: [
      'import { Button } from "@hezhijie0327/zjdesign";',
      'import { ReportPaper } from "@hezhijie0327/zjdesign/ai";',
      "",
      "export function ReportPaperSettledStamp() {",
      "  return (",
      "    <ReportPaper",
      '      eyebrow="Material note"',
      '      footer={<Button onClick={() => {}} size="sm" variant="outline">Export brief</Button>}',
      '      metaLine="Audit #14 · Design tokens"',
      '      stampDate="2026-12-27"',
      '      stampLabel="Verified"',
      "      settled",
      '      subtitle="Opaque paper versus floating glass"',
      '      title="Surface boundary brief"',
      "    >",
      "      <h2>Decision</h2>",
      "      <p>Reading surfaces stay on cotton paper with diffuse optical layers; only transient floating chrome uses glass above content.</p>",
      "    </ReportPaper>",
      "  );",
      "}",
      "",
    ].join("\n"),
    specimen: (
      <ReportPaper
        eyebrow="Material note"
        footer={
          <Button onClick={() => {}} size="sm" variant="outline">
            Export brief
          </Button>
        }
        metaLine="Audit #14 · Design tokens"
        stampDate="2026-12-27"
        stampLabel="Verified"
        settled
        subtitle="Opaque paper versus floating glass"
        title="Surface boundary brief"
      >
        <h2>Decision</h2>
        <p>
          Reading surfaces stay on cotton paper with diffuse optical layers; only transient floating chrome uses glass
          above content.
        </p>
      </ReportPaper>
    ),
  },
];

const markdownAnswerExamples: readonly DemoDocExample[] = [
  {
    id: "markdown-answer-global-citations",
    titleKey: "demo.docsC.mdAnswerExCiteTitle",
    rationaleKey: "demo.docsC.mdAnswerExCiteWhy",
    filename: "MarkdownAnswerGlobalCitations.tsx",
    code: [
      'import { MarkdownAnswer, citeToLinks } from "@hezhijie0327/zjdesign/ai";',
      "",
      "export function MarkdownAnswerGlobalCitations() {",
      "  return (",
      '    <div className="rounded-card border border-line bg-surface p-4 text-ink">',
      "      <MarkdownAnswer",
      '        markdown={citeToLinks("Opaque cotton paper reduces reading glare [1] while glass is reserved for floating chrome [7].")}',
      "        meta={[",
      '          { n: 1, favicon: "", domain: "design.zj.example", t: "Material tokens", u: "https://design.zj.example/tokens" },',
      '          { n: 7, favicon: "", domain: "spec.w3.org", t: "CSS variables", u: "https://www.w3.org/TR/css-variables-1/" },',
      "        ]}",
      "        onCite={() => {}}",
      "        settled",
      '        smoothing="realtime"',
      "      />",
      "    </div>",
      "  );",
      "}",
      "",
    ].join("\n"),
    specimen: (
      <div className="rounded-card border border-line bg-surface p-4 text-ink">
        <MarkdownAnswer
          markdown={citeToLinks(
            "Opaque cotton paper reduces reading glare [1] while glass is reserved for floating chrome [7].",
          )}
          meta={[
            {
              n: 1,
              favicon: "",
              domain: "design.zj.example",
              t: "Material tokens",
              u: "https://design.zj.example/tokens",
            },
            {
              n: 7,
              favicon: "",
              domain: "spec.w3.org",
              t: "CSS variables",
              u: "https://www.w3.org/TR/css-variables-1/",
            },
          ]}
          onCite={() => {}}
          settled
          smoothing="realtime"
        />
      </div>
    ),
  },
];

export const clarifyPartsExamples: readonly DemoDocExample[] = [...answerValueExamples, ...clarifyGateExamples];
export const browserPartsExamples: readonly DemoDocExample[] = [...browserOutlineExamples];
export const aiDocumentsExamples: readonly DemoDocExample[] = [...reportPaperExamples, ...markdownAnswerExamples];
