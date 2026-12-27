// JSX scenario examples for AI-surface documentation — imported ONLY by the
// lazy ai demo module (playground/src/demos/ai.tsx). No OverviewCard example is
// mounted so the page keeps one unique #ai-answer-card / trigger pair.

import { CallRow } from "@hezhijie0327/zjdesign";
import { AiRunFooter, AiSearchSources, DecisionsCard, ThinkPane } from "@hezhijie0327/zjdesign/ai";
import { Search } from "lucide-react";
import type { DemoDocExample } from "../../workbench/demoDocTypes.ts";

export const decisionsExamples: readonly DemoDocExample[] = [
  {
    id: "decisions-calibrated-gates",
    titleKey: "demo.docsB.dcExCalibratedTitle",
    rationaleKey: "demo.docsB.dcExCalibratedWhy",
    filename: "DecisionsCardCalibratedGates.tsx",
    code: `import { DecisionsCard } from "@hezhijie0327/zjdesign/ai";

export function DecisionsCardCalibratedGates() {
  return (
    <div className="w-full max-w-full">
      <DecisionsCard
        decisions={[
          {
            id: "gate-token-coverage",
            purpose: "coverage",
            target: "Token contract coverage",
            ms: 180,
            threshold: 0.6,
            view: {
              version: 1,
              threshold: 0.6,
              items: [
                {
                  id: "gate-token-coverage-1",
                  key: "task_0",
                  kind: "noul",
                  label: "Token spec cross-checked",
                  score: 0.88,
                  value: 0.88,
                  threshold: 0.6,
                  polarity: "for",
                  status: "pass",
                },
              ],
            },
          },
          {
            id: "gate-contrast-review",
            purpose: "evaluate",
            target: "Contrast review",
            ms: 140,
            threshold: 0.75,
            view: {
              version: 1,
              threshold: 0.75,
              items: [
                {
                  id: "gate-contrast-review-1",
                  key: "task_0",
                  kind: "score",
                  label: "OLED contrast margin",
                  score: 0.52,
                  value: 0.52,
                  threshold: 0.75,
                  status: "warn",
                },
              ],
            },
          },
        ]}
      />
    </div>
  );
}
`,
    specimen: (
      <div className="w-full max-w-full">
        <DecisionsCard
          decisions={[
            {
              id: "gate-token-coverage",
              purpose: "coverage",
              target: "Token contract coverage",
              ms: 180,
              threshold: 0.6,
              view: {
                version: 1,
                threshold: 0.6,
                items: [
                  {
                    id: "gate-token-coverage-1",
                    key: "task_0",
                    kind: "noul",
                    label: "Token spec cross-checked",
                    score: 0.88,
                    value: 0.88,
                    threshold: 0.6,
                    polarity: "for",
                    status: "pass",
                  },
                ],
              },
            },
            {
              id: "gate-contrast-review",
              purpose: "evaluate",
              target: "Contrast review",
              ms: 140,
              threshold: 0.75,
              view: {
                version: 1,
                threshold: 0.75,
                items: [
                  {
                    id: "gate-contrast-review-1",
                    key: "task_0",
                    kind: "score",
                    label: "OLED contrast margin",
                    score: 0.52,
                    value: 0.52,
                    threshold: 0.75,
                    status: "warn",
                  },
                ],
              },
            },
          ]}
        />
      </div>
    ),
  },
  {
    id: "decisions-no-threshold",
    titleKey: "demo.docsB.dcExNoThresholdTitle",
    rationaleKey: "demo.docsB.dcExNoThresholdWhy",
    filename: "DecisionsCardNoThreshold.tsx",
    code: `import { DecisionsCard } from "@hezhijie0327/zjdesign/ai";

export function DecisionsCardNoThreshold() {
  return (
    <div className="w-full max-w-full">
      <DecisionsCard
        decisions={[
          {
            id: "judge-open-question",
            purpose: "depth_probe",
            question: "Is deeper citation evidence needed?",
            threshold: undefined,
            view: {
              items: [
                {
                  id: "judge-open-question-1",
                  key: "q0",
                  kind: "noul",
                  label: "Extra citation evidence recommended",
                  score: 0.64,
                  status: "info",
                },
              ],
            },
          },
        ]}
      />
    </div>
  );
}
`,
    specimen: (
      <div className="w-full max-w-full">
        <DecisionsCard
          decisions={[
            {
              id: "judge-open-question",
              purpose: "depth_probe",
              question: "Is deeper citation evidence needed?",
              threshold: undefined,
              view: {
                items: [
                  {
                    id: "judge-open-question-1",
                    key: "q0",
                    kind: "noul",
                    label: "Extra citation evidence recommended",
                    score: 0.64,
                    status: "info",
                  },
                ],
              },
            },
          ]}
        />
      </div>
    ),
  },
];

export const aiRunFooterExamples: readonly DemoDocExample[] = [
  {
    id: "ai-run-footer-outcomes",
    titleKey: "demo.docsB.arfExFinishTitle",
    rationaleKey: "demo.docsB.arfExFinishWhy",
    filename: "AiRunFooterFinishOutcomes.tsx",
    code: `import { AiRunFooter } from "@hezhijie0327/zjdesign/ai";

export function AiRunFooterFinishOutcomes() {
  return (
    <div className="w-full max-w-full space-y-4 overflow-x-auto">
      <AiRunFooter
        finish="stop"
        model="glm-5.3-flash"
        tokensPerSecond={38.4}
        usage={{ input: 48200, output: 5120, thoughts: 800, cached: 31000, cache_write: 0 }}
      />
      <AiRunFooter
        finish="length"
        model="glm-5.3-air"
        usage={{ input: 96000, output: 8192, thoughts: null, cached: 0, cache_write: 0 }}
      />
    </div>
  );
}
`,
    specimen: (
      <div className="w-full max-w-full space-y-4 overflow-x-auto">
        <AiRunFooter
          finish="stop"
          model="glm-5.3-flash"
          tokensPerSecond={38.4}
          usage={{ input: 48200, output: 5120, thoughts: 800, cached: 31000, cache_write: 0 }}
        />
        <AiRunFooter
          finish="length"
          model="glm-5.3-air"
          usage={{ input: 96000, output: 8192, thoughts: null, cached: 0, cache_write: 0 }}
        />
      </div>
    ),
  },
  {
    id: "ai-run-footer-guard-halt",
    titleKey: "demo.docsB.arfExHaltTitle",
    rationaleKey: "demo.docsB.arfExHaltWhy",
    filename: "AiRunFooterGuardHalt.tsx",
    code: `import { AiRunFooter } from "@hezhijie0327/zjdesign/ai";

export function AiRunFooterGuardHalt() {
  return (
    <div className="w-full max-w-full">
      <AiRunFooter
        finish="stop"
        haltReason="time_budget"
        model="glm-5.3"
        usage={{ input: 128400, output: 2100, thoughts: 0, cached: 64000, cache_write: 0 }}
      />
    </div>
  );
}
`,
    specimen: (
      <div className="w-full max-w-full">
        <AiRunFooter
          finish="stop"
          haltReason="time_budget"
          model="glm-5.3"
          usage={{ input: 128400, output: 2100, thoughts: 0, cached: 64000, cache_write: 0 }}
        />
      </div>
    ),
  },
];

const THINK_EX_TEXT =
  "Check token contrast before writing: warm paper keeps body ink near-black, amber stays for accents and borders.\nThen cross-check the 39 color contract tokens.";

export const thinkScrollExamples: readonly DemoDocExample[] = [
  {
    id: "think-pane-settled-plain",
    titleKey: "demo.docsB.tpExTitle",
    rationaleKey: "demo.docsB.tpExWhy",
    filename: "ThinkPaneSettledPlain.tsx",
    code: `import { ThinkPane } from "@hezhijie0327/zjdesign/ai";

export function ThinkPaneSettledPlain() {
  return (
    <div className="w-full max-w-full">
      <ThinkPane
        active={false}
        maxHeightClassName="max-h-32"
        text={"Check token contrast before writing: warm paper keeps body ink near-black, amber stays for accents and borders.\\nThen cross-check the 39 color contract tokens."}
      />
    </div>
  );
}
`,
    specimen: (
      <div className="w-full max-w-full">
        <ThinkPane active={false} maxHeightClassName="max-h-32" text={THINK_EX_TEXT} />
      </div>
    ),
  },
];

export const aiCallRowExamples: readonly DemoDocExample[] = [
  {
    id: "call-row-states-pair",
    titleKey: "demo.docsB.crExTitle",
    rationaleKey: "demo.docsB.crExWhy",
    filename: "CallRowToolStates.tsx",
    code: `import { CallRow } from "@hezhijie0327/zjdesign";
import { Search } from "lucide-react";

export function CallRowToolStates() {
  return (
    <div className="flex w-full max-w-full flex-col">
      <CallRow
        icon={<Search aria-hidden="true" className="size-3.5 shrink-0" />}
        label="search_web · warm paper tokens"
        metric="12 hits"
        ms={482}
        onToggle={() => {}}
        open
        status="ok"
      >
        <p className="px-1 py-1 text-xs text-ink-3">Expanded result body slot controlled by host open state.</p>
      </CallRow>
      <CallRow
        icon={<Search aria-hidden="true" className="size-3.5 shrink-0" />}
        label="browse · fetching citation source"
        status="pending"
      />
    </div>
  );
}
`,
    specimen: (
      <div className="flex w-full max-w-full flex-col">
        <CallRow
          icon={<Search aria-hidden="true" className="size-3.5 shrink-0" />}
          label="search_web · warm paper tokens"
          metric="12 hits"
          ms={482}
          onToggle={() => {}}
          open
          status="ok"
        >
          <p className="px-1 py-1 text-xs text-ink-3">Expanded result body slot controlled by host open state.</p>
        </CallRow>
        <CallRow
          icon={<Search aria-hidden="true" className="size-3.5 shrink-0" />}
          label="browse · fetching citation source"
          status="pending"
        />
      </div>
    ),
  },
];

export const aiSourcesExamples: readonly DemoDocExample[] = [
  {
    id: "ai-sources-cited-filter",
    titleKey: "demo.docsB.asExTitle",
    rationaleKey: "demo.docsB.asExWhy",
    filename: "AiSearchSourcesCitedFilter.tsx",
    code: `import { AiSearchSources } from "@hezhijie0327/zjdesign/ai";

export function AiSearchSourcesCitedFilter() {
  return (
    <div className="w-full max-w-full">
      <AiSearchSources
        cited={new Set([1])}
        expanded={false}
        onFilter={() => {}}
        onToggleExpanded={() => {}}
        sources={[
          {
            n: 1,
            runNo: 1,
            round: 1,
            callId: 1,
            title: "Tokens are the family contract",
            url: "https://example.com/design-tokens",
            netloc: "example.com",
            favicon: "",
            crawled: true,
            content: "Thirty-nine color tokens form the shared family palette contract.",
          },
          {
            n: 2,
            runNo: 1,
            round: 1,
            callId: 1,
            title: "Fragments and paper materials",
            url: "https://example.com/fragments",
            netloc: "example.com",
            favicon: "",
            crawled: true,
          },
          {
            n: 3,
            runNo: 1,
            round: 1,
            callId: 1,
            title: "Uncrawled search snippet",
            url: "https://example.com/snippets",
            netloc: "example.com",
            favicon: "",
          },
        ]}
      />
    </div>
  );
}
`,
    specimen: (
      <div className="w-full max-w-full">
        <AiSearchSources
          cited={new Set([1])}
          expanded={false}
          onFilter={() => {}}
          onToggleExpanded={() => {}}
          sources={[
            {
              n: 1,
              runNo: 1,
              round: 1,
              callId: 1,
              title: "Tokens are the family contract",
              url: "https://example.com/design-tokens",
              netloc: "example.com",
              favicon: "",
              crawled: true,
              content: "Thirty-nine color tokens form the shared family palette contract.",
            },
            {
              n: 2,
              runNo: 1,
              round: 1,
              callId: 1,
              title: "Fragments and paper materials",
              url: "https://example.com/fragments",
              netloc: "example.com",
              favicon: "",
              crawled: true,
            },
            {
              n: 3,
              runNo: 1,
              round: 1,
              callId: 1,
              title: "Uncrawled search snippet",
              url: "https://example.com/snippets",
              netloc: "example.com",
              favicon: "",
            },
          ]}
        />
      </div>
    ),
  },
];
