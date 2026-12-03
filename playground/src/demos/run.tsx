import {
  DebugPane,
  PhaseStrip,
  type PhaseStripState,
  PingDot,
  RunHeader,
  Segmented,
  Switch,
} from "@hezhijie0327/zjdesign";
import { cn, META } from "@hezhijie0327/zjdesign/styles";
import { ListTodo } from "lucide-react";
import { useState } from "react";
import { DemoCard, DemoRow } from "./shared.tsx";

const PHASES = [
  { key: "plan", label: "Plan" },
  { key: "research", label: "Research" },
  { key: "write", label: "Write" },
];

export function RunHeaderDemo() {
  const [current, setCurrent] = useState("research");
  const [state, setState] = useState<PhaseStripState>("streaming");
  return (
    <DemoCard>
      <div className="space-y-4">
        <DemoRow>
          <div className="space-y-2">
            <RunHeader
              count="3 tools"
              icon={ListTodo}
              title="Research the tape physics spec"
              trailing={<span className={cn(META, "ms-auto uppercase")}>{state}</span>}
            />
            <PhaseStrip current={current} segments={PHASES} state={state} />
          </div>
        </DemoRow>
        <DemoRow label="state / current segment">
          <div className="flex flex-wrap items-center gap-3">
            <Segmented
              label="Run state"
              onChange={(value) => setState(value as PhaseStripState)}
              options={[
                { value: "streaming", label: "Streaming" },
                { value: "awaiting", label: "Awaiting" },
                { value: "done", label: "Done" },
                { value: "stopped", label: "Stopped" },
                { value: "error", label: "Error" },
              ]}
              value={state}
            />
            <Segmented
              label="Current segment"
              onChange={setCurrent}
              options={PHASES.map((phase) => ({ value: phase.key, label: phase.label }))}
              value={current}
            />
          </div>
        </DemoRow>
      </div>
    </DemoCard>
  );
}

export function PingDotDemo() {
  const [live, setLive] = useState(true);
  return (
    <DemoCard>
      <div className="space-y-4">
        <DemoRow>
          <div className="flex flex-wrap items-center gap-6 text-sm text-ink-2">
            <span className="flex items-center gap-2">
              <PingDot live={live} /> active
            </span>
            <span className="flex items-center gap-2">
              <PingDot live={live} state="pending" /> pending
            </span>
          </div>
        </DemoRow>
        <DemoRow label="live">
          <Switch checked={live} label="Run is streaming" onChange={setLive} />
        </DemoRow>
        <p className="text-xs text-ink-3">
          The ping animates only while the run is live — a settled run never leaves a permanent animation on the page.
        </p>
      </div>
    </DemoCard>
  );
}

const DEMO_ARGS = JSON.stringify({ deep: true, limit: 5, query: "tape physics" }, null, 2);

export function DebugPaneDemo() {
  const [failed, setFailed] = useState(false);
  return (
    <DemoCard>
      <div className="space-y-4">
        <DemoRow>
          <DebugPane content={DEMO_ARGS} label="Arguments" />
          <DebugPane
            content={failed ? "upstream socket reset — executor exited 1" : "14 results · 480 ms · cache miss"}
            dir="auto"
            error={failed}
            label="Result"
            maxH="max-h-24"
          >
            <p className={cn(META, "px-1 pt-1")}>web.search · 480 ms</p>
          </DebugPane>
        </DemoRow>
        <DemoRow>
          <Switch checked={failed} label="Result feed failed" onChange={setFailed} />
        </DemoRow>
      </div>
    </DemoCard>
  );
}
