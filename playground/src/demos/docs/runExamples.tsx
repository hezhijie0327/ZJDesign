// JSX scenario examples for run-surface documentation — imported ONLY by the
// lazy run demo module (playground/src/demos/run.tsx).

import { DebugPane, PhaseStrip, PingDot, RunHeader, RunIntentRow, RunProcess } from "@hezhijie0327/zjdesign";
import { ListTodo } from "lucide-react";
import type { DemoDocExample } from "../../workbench/demoDocTypes.ts";

export const runHeaderExamples: readonly DemoDocExample[] = [
  {
    id: "run-header-phase-spine",
    titleKey: "demo.docsB.rhExHeaderTitle",
    rationaleKey: "demo.docsB.rhExHeaderWhy",
    filename: "RunHeaderWithPhaseStrip.tsx",
    code: `import { PhaseStrip, RunHeader } from "@hezhijie0327/zjdesign";
import { ListTodo } from "lucide-react";

export function RunHeaderWithPhaseStrip() {
  return (
    <div className="w-full max-w-full space-y-2">
      <RunHeader
        count="3 tools"
        headingLevel={4}
        icon={ListTodo}
        title="Research the tape physics spec"
        trailing={<span className="ms-auto font-mono text-xs uppercase text-ink-3">streaming</span>}
      />
      <PhaseStrip
        current="research"
        segments={[
          { key: "plan", label: "Plan" },
          { key: "research", label: "Research" },
          { key: "write", label: "Write" },
        ]}
        state="streaming"
      />
    </div>
  );
}
`,
    specimen: (
      <div className="w-full max-w-full space-y-2">
        <RunHeader
          count="3 tools"
          headingLevel={4}
          icon={ListTodo}
          title="Research the tape physics spec"
          trailing={<span className="ms-auto font-mono text-xs uppercase text-ink-3">streaming</span>}
        />
        <PhaseStrip
          current="research"
          segments={[
            { key: "plan", label: "Plan" },
            { key: "research", label: "Research" },
            { key: "write", label: "Write" },
          ]}
          state="streaming"
        />
      </div>
    ),
  },
  {
    id: "phase-strip-halt-done",
    titleKey: "demo.docsB.rhExStatesTitle",
    rationaleKey: "demo.docsB.rhExStatesWhy",
    filename: "PhaseStripHaltStates.tsx",
    code: `import { PhaseStrip } from "@hezhijie0327/zjdesign";

export function PhaseStripHaltStates() {
  const segments = [
    { key: "plan", label: "Plan" },
    { key: "research", label: "Research" },
    { key: "write", label: "Write" },
  ];
  return (
    <div className="w-full max-w-full space-y-3">
      <div className="space-y-1">
        <p className="m-0 px-1 font-mono text-xs text-ink-3">state=&quot;error&quot; · current=&quot;write&quot;</p>
        <PhaseStrip current="write" segments={segments} state="error" />
      </div>
      <div className="space-y-1">
        <p className="m-0 px-1 font-mono text-xs text-ink-3">state=&quot;done&quot;</p>
        <PhaseStrip current="write" segments={segments} state="done" />
      </div>
    </div>
  );
}
`,
    specimen: (
      <div className="w-full max-w-full space-y-3">
        <div className="space-y-1">
          <p className="m-0 px-1 font-mono text-xs text-ink-3">state=&quot;error&quot; · current=&quot;write&quot;</p>
          <PhaseStrip
            current="write"
            segments={[
              { key: "plan", label: "Plan" },
              { key: "research", label: "Research" },
              { key: "write", label: "Write" },
            ]}
            state="error"
          />
        </div>
        <div className="space-y-1">
          <p className="m-0 px-1 font-mono text-xs text-ink-3">state=&quot;done&quot;</p>
          <PhaseStrip
            current="write"
            segments={[
              { key: "plan", label: "Plan" },
              { key: "research", label: "Research" },
              { key: "write", label: "Write" },
            ]}
            state="done"
          />
        </div>
      </div>
    ),
  },
  {
    id: "run-process-intent-rows",
    titleKey: "demo.docsB.rhExProcessTitle",
    rationaleKey: "demo.docsB.rhExProcessWhy",
    filename: "RunProcessIntentRows.tsx",
    code: `import { RunIntentRow, RunProcess } from "@hezhijie0327/zjdesign";

export function RunProcessIntentRows() {
  return (
    <div className="w-full max-w-full">
      <RunProcess callCountLabel="3 tools" defaultOpen label="Example research process">
        <div className="space-y-1">
          <RunIntentRow>Cross-checking primary sources against the token spec.</RunIntentRow>
          <RunIntentRow muted>Superseded: initial token-only scan.</RunIntentRow>
        </div>
      </RunProcess>
    </div>
  );
}
`,
    specimen: (
      <div className="w-full max-w-full">
        <RunProcess callCountLabel="3 tools" defaultOpen label="Example research process">
          <div className="space-y-1">
            <RunIntentRow>Cross-checking primary sources against the token spec.</RunIntentRow>
            <RunIntentRow muted>Superseded: initial token-only scan.</RunIntentRow>
          </div>
        </RunProcess>
      </div>
    ),
  },
];

export const pingDotExamples: readonly DemoDocExample[] = [
  {
    id: "ping-dot-three-states",
    titleKey: "demo.docsB.pdExTitle",
    rationaleKey: "demo.docsB.pdExWhy",
    filename: "PingDotLiveSettledPending.tsx",
    code: `import { PingDot } from "@hezhijie0327/zjdesign";

export function PingDotLiveSettledPending() {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-ink-2">
      <span className="inline-flex items-center gap-2">
        <PingDot live /> Streaming live
      </span>
      <span className="inline-flex items-center gap-2">
        <PingDot live={false} /> Settled static
      </span>
      <span className="inline-flex items-center gap-2">
        <PingDot state="pending" /> Pending hollow
      </span>
    </div>
  );
}
`,
    specimen: (
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-ink-2">
        <span className="inline-flex items-center gap-2">
          <PingDot live /> Streaming live
        </span>
        <span className="inline-flex items-center gap-2">
          <PingDot live={false} /> Settled static
        </span>
        <span className="inline-flex items-center gap-2">
          <PingDot state="pending" /> Pending hollow
        </span>
      </div>
    ),
  },
];

export const debugPaneExamples: readonly DemoDocExample[] = [
  {
    id: "debug-pane-json-args",
    titleKey: "demo.docsB.dpExArgsTitle",
    rationaleKey: "demo.docsB.dpExArgsWhy",
    filename: "DebugPaneJsonArgs.tsx",
    code: `import { DebugPane } from "@hezhijie0327/zjdesign";

export function DebugPaneJsonArgs() {
  const args = JSON.stringify({ deep: true, limit: 5, query: "paper optics" }, null, 2);
  return (
    <div className="w-full max-w-full">
      <DebugPane content={args} label="Request arguments (example)" maxH="max-h-28">
        <p className="px-1 pt-1 font-mono text-xs text-ink-3">web.search · 480 ms</p>
      </DebugPane>
    </div>
  );
}
`,
    specimen: (
      <div className="w-full max-w-full">
        <DebugPane
          content={JSON.stringify({ deep: true, limit: 5, query: "paper optics" }, null, 2)}
          label="Request arguments (example)"
          maxH="max-h-28"
        >
          <p className="px-1 pt-1 font-mono text-xs text-ink-3">web.search · 480 ms</p>
        </DebugPane>
      </div>
    ),
  },
  {
    id: "debug-pane-error-feed",
    titleKey: "demo.docsB.dpExErrorTitle",
    rationaleKey: "demo.docsB.dpExErrorWhy",
    filename: "DebugPaneErrorFeed.tsx",
    code: `import { DebugPane } from "@hezhijie0327/zjdesign";

export function DebugPaneErrorFeed() {
  return (
    <div className="w-full max-w-full">
      <DebugPane
        content="upstream socket reset — executor exited 1"
        dir="auto"
        error
        label="Raw error feed (example)"
        maxH="max-h-24"
      />
    </div>
  );
}
`,
    specimen: (
      <div className="w-full max-w-full">
        <DebugPane
          content="upstream socket reset — executor exited 1"
          dir="auto"
          error
          label="Raw error feed (example)"
          maxH="max-h-24"
        />
      </div>
    ),
  },
];
