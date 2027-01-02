import {
  DebugPane,
  PhaseStrip,
  type PhaseStripState,
  PingDot,
  RunHeader,
  RunIntentRow,
  RunProcess,
  Segmented,
  Switch,
} from "@hezhijie0327/zjdesign";
import { type AiSearchStage, phaseSegmentsOf } from "@hezhijie0327/zjdesign/ai";
import { useZjT } from "@hezhijie0327/zjdesign/i18n";
import { cn, META } from "@hezhijie0327/zjdesign/styles";
import { ListTodo } from "lucide-react";
import { useState } from "react";
import { useT } from "../lib/i18n.tsx";
import { DemoDoc } from "../workbench/DemoDoc.tsx";
import { debugPaneDocData, pingDotDocData, runHeaderDocData } from "./docs/runDocData.ts";
import { debugPaneExamples, pingDotExamples, runHeaderExamples } from "./docs/runExamples.tsx";
import { DemoCard, DemoRow } from "./shared.tsx";

export function RunHeaderDemo() {
  const { t } = useT();
  const zjT = useZjT();
  const [current, setCurrent] = useState("research");
  const [state, setState] = useState<PhaseStripState>("streaming");
  const [aiStage, setAiStage] = useState<AiSearchStage>("research");
  const phases = [
    { key: "plan", label: t("demo.run.phasePlan") },
    { key: "research", label: t("demo.run.phaseResearch") },
    { key: "write", label: t("demo.run.phaseWrite") },
  ];
  return (
    <DemoDoc
      data={runHeaderDocData}
      examples={runHeaderExamples}
      playground={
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
                <PhaseStrip current={current} segments={phases} state={state} />
              </div>
            </DemoRow>
            <DemoRow label={t("demo.run.rowState")}>
              <div className="flex flex-wrap items-center gap-3">
                <Segmented
                  label={t("demo.run.runState")}
                  onChange={(value) => setState(value as PhaseStripState)}
                  options={[
                    { value: "streaming", label: t("demo.run.stateStreaming") },
                    { value: "awaiting", label: t("demo.run.stateAwaiting") },
                    { value: "done", label: t("demo.run.stateDone") },
                    { value: "stopped", label: t("demo.run.stateStopped") },
                    { value: "error", label: t("demo.run.stateError") },
                  ]}
                  value={state}
                />
                <Segmented
                  label={t("demo.run.currentSegment")}
                  onChange={setCurrent}
                  options={phases.map((phase) => ({ value: phase.key, label: phase.label }))}
                  value={current}
                />
              </div>
            </DemoRow>
            <DemoRow label={t("demo.run.aiStageStripLabel")}>
              <div className="space-y-3">
                <div className="rounded-panel border border-line bg-surface px-4 py-3">
                  <PhaseStrip current={aiStage} segments={phaseSegmentsOf(aiStage, zjT)} state={state} />
                </div>
                <p className="text-xs text-ink-3">{t("demo.run.phaseStripCompareHint")}</p>
                <Segmented
                  label={t("demo.run.aiStageStripLabel")}
                  onChange={(value) => setAiStage(value as AiSearchStage)}
                  options={[
                    { value: "ideate", label: t("demo.run.stageIdeate") },
                    { value: "plan", label: t("demo.run.phasePlan") },
                    { value: "research", label: t("demo.run.phaseResearch") },
                    { value: "write", label: t("demo.run.phaseWrite") },
                  ]}
                  size="sm"
                  value={aiStage}
                />
              </div>
            </DemoRow>
            <DemoRow label={t("demo.run.phaseResearch")}>
              <div className="space-y-2">
                <RunIntentRow>Checking family tokens and paper physics invariants before drafting.</RunIntentRow>
                <RunIntentRow muted>Superseded note: initial token-only scan.</RunIntentRow>
                <RunProcess callCountLabel="3 tools" defaultOpen label="Research process">
                  <RunIntentRow>Cross-checking primary sources against the spec.</RunIntentRow>
                </RunProcess>
              </div>
            </DemoRow>
          </div>
        </DemoCard>
      }
    />
  );
}

export function PingDotDemo() {
  const { t } = useT();
  const [live, setLive] = useState(true);
  return (
    <DemoDoc
      data={pingDotDocData}
      examples={pingDotExamples}
      playground={
        <DemoCard>
          <div className="space-y-4">
            <DemoRow>
              <div className="flex flex-wrap items-center gap-6 text-sm text-ink-2">
                <span className="flex items-center gap-2">
                  <PingDot live={live} /> {t("demo.run.active")}
                </span>
                <span className="flex items-center gap-2">
                  <PingDot live={live} state="pending" /> {t("demo.run.pending")}
                </span>
              </div>
            </DemoRow>
            <DemoRow label={t("demo.run.liveRow")}>
              <Switch checked={live} label={t("demo.run.runIsStreaming")} onChange={setLive} />
            </DemoRow>
            <p className="text-xs text-ink-3">{t("demo.run.pingNote")}</p>
          </div>
        </DemoCard>
      }
    />
  );
}

const DEMO_ARGS = JSON.stringify({ deep: true, limit: 5, query: "tape physics" }, null, 2);

export function DebugPaneDemo() {
  const { t } = useT();
  const [failed, setFailed] = useState(false);
  return (
    <DemoDoc
      data={debugPaneDocData}
      examples={debugPaneExamples}
      playground={
        <DemoCard>
          <div className="space-y-4">
            <DemoRow>
              <DebugPane content={DEMO_ARGS} label={t("demo.ai.arguments")} />
              <DebugPane
                content={failed ? "upstream socket reset — executor exited 1" : "14 results · 480 ms · cache miss"}
                dir="auto"
                error={failed}
                label={t("demo.run.result")}
                maxH="max-h-24"
              >
                <p className={cn(META, "px-1 pt-1")}>web.search · 480 ms</p>
              </DebugPane>
            </DemoRow>
            <DemoRow>
              <Switch checked={failed} label={t("demo.run.feedFailed")} onChange={setFailed} />
            </DemoRow>
          </div>
        </DemoCard>
      }
    />
  );
}
