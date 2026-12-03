import { Segmented } from "@hezhijie0327/zjdesign";
import { VirtualKeyboard } from "@hezhijie0327/zjdesign/keyboard";
import { cn, MONO_CHIP } from "@hezhijie0327/zjdesign/styles";
import { Touchpad } from "@hezhijie0327/zjdesign/touchpad";
import { useState } from "react";
import { useT } from "../lib/i18n.tsx";
import { DemoCard } from "./shared.tsx";

export function VirtualKeyboardDemo() {
  const { t } = useT();
  const [variant, setVariant] = useState<"full" | "compact" | "numpad">("full");
  const [lastReport, setLastReport] = useState<string>("—");
  return (
    <DemoCard>
      <div className="flex flex-wrap items-center gap-3 pb-4">
        <Segmented
          label={t("demo.virtualInput.variant")}
          value={variant}
          onChange={(v) => setVariant(v as "full" | "compact" | "numpad")}
          options={[
            { value: "full", label: "Full" },
            { value: "compact", label: "Compact" },
            { value: "numpad", label: "Numpad" },
          ]}
        />
        <span aria-hidden="true" className={cn(MONO_CHIP, "border-line/80 text-ink-2")}>
          {lastReport}
        </span>
      </div>
      <VirtualKeyboard
        variant={variant}
        onReport={(report) => setLastReport(report.map((b) => b.toString(16).padStart(2, "0")).join(" "))}
      />
    </DemoCard>
  );
}

export function TouchpadDemo() {
  const [log, setLog] = useState<string[]>([]);
  return (
    <DemoCard>
      <Touchpad
        className="max-w-xl"
        onMouse={(event) => setLog((prev) => [JSON.stringify(event), ...prev].slice(0, 10))}
      />
      <pre className="mt-3 h-28 overflow-y-auto rounded-xl border border-line bg-surface p-3 font-mono text-xs text-ink-2">
        {log.join("\n") || "—"}
      </pre>
    </DemoCard>
  );
}
