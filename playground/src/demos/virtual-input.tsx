import { Segmented, Switch } from "@hezhijie0327/zjdesign";
import { useIsMac } from "@hezhijie0327/zjdesign/hooks";
import {
  K,
  Keycap,
  type KeycapBoard,
  MOBILE_BASE,
  MOBILE_FN,
  MOBILE_NUM,
  MOBILE_PAD,
  MOBILE_SYM,
  NUMPAD,
  ROWS,
  useModifierLatch,
  VirtualKeyboard,
  type VKey,
} from "@hezhijie0327/zjdesign/keyboard";
import { cn, MONO_CHIP } from "@hezhijie0327/zjdesign/styles";
import { Touchpad } from "@hezhijie0327/zjdesign/touchpad";
import { useState } from "react";
import { useT } from "../lib/i18n.tsx";
import { DemoDoc } from "../workbench/DemoDoc.tsx";
import { keycapDocData, touchpadDocData, virtualKeyboardDocData } from "./docs/virtualInputDocData.ts";
import { keycapExamples, touchpadExamples } from "./docs/virtualInputExamples.tsx";
import { DemoCard, DemoRow } from "./shared.tsx";

export function VirtualKeyboardDemo() {
  const { t } = useT();
  const [variant, setVariant] = useState<"full" | "compact" | "numpad">("full");
  const [mobilePreview, setMobilePreview] = useState(false);
  const hostIsMac = useIsMac();
  const [osOverride, setOsOverride] = useState<boolean | null>(null);
  const isMac = osOverride ?? hostIsMac;
  const [lastReport, setLastReport] = useState<string>("—");
  // Controlled position MUST own state + onPositionChange so VirtualKeyboard's
  // mount/resize clamping can actually pull the window back into narrow viewports.
  const [position, setPosition] = useState(() => ({
    x:
      typeof window === "undefined"
        ? 16
        : Math.max(8, Math.round((window.innerWidth - Math.min(940, window.innerWidth - 16)) / 2)),
    y: 320,
  }));
  return (
    <DemoDoc
      data={virtualKeyboardDocData}
      playground={
        <DemoCard>
          <div className="flex flex-wrap items-center gap-3 pb-4">
            <Segmented
              label={t("demo.virtualInput.variant")}
              value={variant}
              onChange={(v) => setVariant(v as "full" | "compact" | "numpad")}
              options={[
                { value: "full", label: t("demo.virtualInput.variantFull") },
                { value: "compact", label: t("demo.virtualInput.variantCompact") },
                { value: "numpad", label: t("demo.virtualInput.variantNumpad") },
              ]}
            />
            <Segmented
              label={t("demo.virtualInput.targetOs")}
              value={isMac ? "macos" : "windows"}
              onChange={(v) => setOsOverride(v === "macos")}
              options={[
                { value: "macos", label: "macOS" },
                { value: "windows", label: "Windows" },
              ]}
            />
            <Switch checked={mobilePreview} label={t("demo.virtualInput.mobilePreview")} onChange={setMobilePreview} />
            <span aria-hidden="true" className={cn(MONO_CHIP, "border-line/80 text-ink-2")}>
              {lastReport}
            </span>
          </div>
          {/* the keyboard is floating chrome (fixed) — reserve a stage band so
              the demo never covers its own description */}
          <div aria-hidden="true" className="h-[380px]" />
          <VirtualKeyboard
            isMac={isMac}
            mobile={mobilePreview || undefined}
            onPositionChange={setPosition}
            position={position}
            variant={variant}
            onReport={(report) => setLastReport(report.map((b) => b.toString(16).padStart(2, "0")).join(" "))}
          />
        </DemoCard>
      }
    />
  );
}

export function TouchpadDemo() {
  const [log, setLog] = useState<string[]>([]);
  return (
    <DemoDoc
      data={touchpadDocData}
      examples={touchpadExamples}
      playground={
        <DemoCard>
          <Touchpad
            className="max-w-xl"
            onMouse={(event) => setLog((prev) => [JSON.stringify(event), ...prev].slice(0, 10))}
          />
          <pre className="mt-3 h-28 overflow-y-auto rounded-xl border border-line bg-surface p-3 font-mono text-xs text-ink-2">
            {log.join("\n") || "—"}
          </pre>
        </DemoCard>
      }
    />
  );
}

const DEMO_KEYCAPS: VKey[] = [
  K("Tab", "Tab", 1.5),
  K("KeyQ", "q", undefined, "Q"),
  K("KeyW", "w", undefined, "W"),
  K("KeyE", "e", undefined, "E"),
  K("Space", "Space", 6),
  K("ShiftLeft", "Shift", 2),
  K("ControlLeft", "Ctrl"),
  K("AltLeft", "Alt"),
];

export function KeycapDemo() {
  const { t } = useT();
  const [pressed, setPressed] = useState<Set<string>>(new Set());
  const [capsOn, setCapsOn] = useState(false);
  const [isMac, setIsMac] = useState(false);
  const board: KeycapBoard = {
    capsOn,
    isMac,
    isMobile: false,
    onPress: (key) => {
      setPressed((prev) => new Set(prev).add(key.code));
    },
    onRelease: (key) => {
      setPressed((prev) => {
        const next = new Set(prev);
        next.delete(key.code);
        return next;
      });
    },
    pressed,
    upperActive: capsOn,
  };
  return (
    <DemoDoc
      data={keycapDocData}
      examples={keycapExamples}
      playground={
        <DemoCard>
          <div className="space-y-4">
            <DemoRow>
              <div className="flex flex-wrap gap-1">
                {DEMO_KEYCAPS.map((key) => (
                  <Keycap board={board} k={key} key={key.code} />
                ))}
              </div>
            </DemoRow>
            <DemoRow label={t("demo.virtualInput.boardState")}>
              <div className="flex flex-wrap items-center gap-3">
                <Switch checked={capsOn} label={t("demo.virtualInput.capsOn")} onChange={setCapsOn} />
                <Switch checked={isMac} label={t("demo.virtualInput.macLegends")} onChange={setIsMac} />
                <span aria-hidden="true" className={cn(MONO_CHIP, "border-line/80 text-ink-2")}>
                  data-pressed: {[...pressed].join(" ") || "—"}
                </span>
              </div>
            </DemoRow>
            <p className="text-xs text-ink-3">{t("demo.virtualInput.keycapNote")}</p>
          </div>
        </DemoCard>
      }
    />
  );
}

function LayoutRows({ rows, board, variant }: { rows: VKey[][]; board: KeycapBoard; variant: "desktop" | "mobile" }) {
  return (
    <div className={cn(variant === "desktop" ? "min-w-[42rem]" : "max-w-[24rem]", "space-y-1.5")}>
      {rows.map((row) => {
        let keySeq = 0;
        return (
          <div className="flex w-full gap-1.5" key={row[0]?.code ?? row.length}>
            {row.map((key) => (
              <Keycap board={board} k={key} key={`${key.code}-${keySeq++}`} grow skipWidth tabIndex={-1} />
            ))}
          </div>
        );
      })}
    </div>
  );
}

export function KeyboardLayoutsDemo() {
  const { t } = useT();
  const hostIsMac = useIsMac();
  const [osOverride, setOsOverride] = useState<boolean | null>(null);
  const isMac = osOverride ?? hostIsMac;
  const board: KeycapBoard = {
    isMac,
    isMobile: false,
    pressed: new Set(),
    capsOn: false,
    upperActive: false,
    onPress: () => {},
    onRelease: () => {},
  };
  const mobileBoard: KeycapBoard = { ...board, isMobile: true };
  return (
    <DemoCard className="overflow-x-auto">
      <div className="space-y-4">
        <DemoRow label={t("demo.virtualInput.targetOs")}>
          <Segmented
            label={t("demo.virtualInput.targetOs")}
            value={isMac ? "macos" : "windows"}
            onChange={(v) => setOsOverride(v === "macos")}
            options={[
              { value: "macos", label: "macOS" },
              { value: "windows", label: "Windows" },
            ]}
          />
        </DemoRow>
        <DemoRow label={t("demo.virtualInput.rowsLabel")}>
          <LayoutRows variant="desktop" rows={ROWS} board={board} />
        </DemoRow>
        <DemoRow label="NUMPAD">
          <LayoutRows variant="mobile" rows={NUMPAD} board={board} />
        </DemoRow>
        <DemoRow label="MOBILE_BASE">
          <LayoutRows variant="mobile" rows={MOBILE_BASE} board={mobileBoard} />
        </DemoRow>
        <DemoRow label="MOBILE_NUM + MOBILE_SYM">
          <div className="grid gap-4 sm:grid-cols-2">
            <LayoutRows variant="mobile" rows={MOBILE_NUM} board={mobileBoard} />
            <LayoutRows variant="mobile" rows={MOBILE_SYM} board={mobileBoard} />
          </div>
        </DemoRow>
        <DemoRow label="MOBILE_FN">
          <LayoutRows variant="mobile" rows={MOBILE_FN} board={mobileBoard} />
        </DemoRow>
        <DemoRow label="MOBILE_PAD">
          <LayoutRows variant="mobile" rows={MOBILE_PAD} board={mobileBoard} />
        </DemoRow>
      </div>
    </DemoCard>
  );
}

const LATCH_KEYS: VKey[] = [
  K("ShiftLeft", "Shift", 2),
  K("ControlLeft", "Ctrl"),
  K("AltLeft", "Alt"),
  K("KeyA", "a", undefined, "A"),
  K("KeyS", "s", undefined, "S"),
  K("KeyD", "d", undefined, "D"),
];

export function ModifierLatchDemo() {
  const { t } = useT();
  const [report, setReport] = useState("—");
  const latch = useModifierLatch(
    (bytes) => setReport(bytes.map((byte) => byte.toString(16).padStart(2, "0")).join(" ")),
    { isMobile: false, layer: "base", toBase: () => {} },
  );
  const board: KeycapBoard = {
    capsOn: latch.capsOn,
    isMac: false,
    isMobile: false,
    onPress: (key) => void latch.keyPress(key),
    onRelease: (key) => void latch.keyRelease(key),
    pressed: latch.pressed,
    upperActive: latch.latched.has("ShiftLeft") || latch.capsOn,
  };
  return (
    <DemoCard>
      <div className="space-y-4">
        <DemoRow>
          <div className="flex flex-wrap gap-1">
            {LATCH_KEYS.map((key) => (
              <Keycap board={board} k={key} key={key.code} />
            ))}
          </div>
        </DemoRow>
        <DemoRow label={t("demo.virtualInput.stateRow")}>
          <div className="flex flex-wrap items-center gap-2">
            <span aria-hidden="true" className={cn(MONO_CHIP, "border-line/80 text-ink-2")}>
              latched: {[...latch.latched].join(" ") || "—"}
            </span>
            <span aria-hidden="true" className={cn(MONO_CHIP, "border-line/80 text-ink-2")}>
              report: {report}
            </span>
          </div>
        </DemoRow>
        <p className="text-xs text-ink-3">{t("demo.virtualInput.latchNote")}</p>
      </div>
    </DemoCard>
  );
}
