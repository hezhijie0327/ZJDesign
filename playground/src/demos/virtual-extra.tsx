import { Button, Switch } from "@hezhijie0327/zjdesign";
import { type DragPos, useExitPresence } from "@hezhijie0327/zjdesign/hooks";
import { cn, MONO_CHIP } from "@hezhijie0327/zjdesign/styles";
import { FloatingTouchpad, type TouchpadEvent } from "@hezhijie0327/zjdesign/touchpad";
import { MousePointer2, RotateCcw } from "lucide-react";
import { useRef, useState } from "react";
import { useT } from "../lib/i18n.tsx";
import { DemoDoc } from "../workbench/DemoDoc.tsx";
import { floatingTouchpadDocData } from "./docs/floatingTouchpadDocData.ts";
import { DemoCard, DemoRow } from "./shared.tsx";

const useDemoT = () => useT().t as unknown as (key: string) => string;

interface LogEntry {
  id: number;
  text: string;
}

const INITIAL_POS: DragPos = { x: 120, y: 120 };

export function FloatingTouchpadShowcaseDemo() {
  const t = useDemoT();
  const [open, setOpen] = useState(false);
  const [closeOnEscape, setCloseOnEscape] = useState(true);
  const [wheelDirection, setWheelDirection] = useState(1);
  const [pos, setPos] = useState<DragPos>(INITIAL_POS);
  const [cursor, setCursor] = useState({ x: 320, y: 240 });
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const logIdRef = useRef(0);
  const { render, closing } = useExitPresence(open);

  const handleMouse = (event: TouchpadEvent) => {
    let text: string;
    if (event.type === "move") {
      const signX = event.dx >= 0 ? "+" : "";
      const signY = event.dy >= 0 ? "+" : "";
      text = `move    dx=${signX}${event.dx} dy=${signY}${event.dy}`;
      setCursor((prev) => ({ x: Math.round(prev.x + event.dx), y: Math.round(prev.y + event.dy) }));
    } else if (event.type === "button") {
      const buttonName = event.button === 0 ? "left" : event.button === 1 ? "middle" : "right";
      text = `button  ${buttonName} ${event.down ? "down" : "up"}`;
    } else {
      const sign = event.deltaY >= 0 ? "+" : "";
      text = `wheel   deltaY=${sign}${event.deltaY}`;
    }
    logIdRef.current += 1;
    const entryId = logIdRef.current;
    setLogs((prev) => [{ id: entryId, text }, ...prev].slice(0, 12));
  };

  return (
    <DemoDoc
      data={floatingTouchpadDocData}
      playground={
        <DemoCard>
          <div className="space-y-6">
            <DemoRow label={t("demo.virtualInput.floatingControlsLabel")}>
              <div className="flex flex-wrap items-center gap-3">
                <Button onClick={() => setOpen((prev) => !prev)} variant="primary">
                  {open ? t("demo.virtualInput.floatingHide") : t("demo.virtualInput.floatingShow")}
                </Button>
                <Button
                  onClick={() => {
                    setPos({ x: INITIAL_POS.x, y: INITIAL_POS.y });
                    setCursor({ x: 320, y: 240 });
                  }}
                >
                  <RotateCcw aria-hidden="true" className="size-4" />
                  {t("demo.virtualInput.floatingReset")}
                </Button>
                <span className={cn(MONO_CHIP, "border-line/80 text-ink-2")}>
                  pos: {pos.x}, {pos.y}
                </span>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
                <div className="flex items-center gap-2">
                  <Switch
                    checked={closeOnEscape}
                    label={t("demo.virtualInput.floatingEscLabel")}
                    onChange={setCloseOnEscape}
                  />
                  <span className="text-sm text-ink-2">{t("demo.virtualInput.floatingEscLabel")}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Switch
                    checked={wheelDirection === -1}
                    label={t("demo.virtualInput.floatingNaturalLabel")}
                    onChange={(checked) => setWheelDirection(checked ? -1 : 1)}
                  />
                  <span className="text-sm text-ink-2">{t("demo.virtualInput.floatingNaturalLabel")}</span>
                  <span className={cn(MONO_CHIP, "border-line/80 text-ink-2")}>wheelDirection: {wheelDirection}</span>
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-ink-3">{t("demo.virtualInput.floatingHint")}</p>
            </DemoRow>

            <DemoRow label={t("demo.virtualInput.floatingLogLabel")}>
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <MousePointer2 aria-hidden="true" className="size-4 text-accent" />
                <span className="text-xs text-ink-3">{t("demo.virtualInput.floatingCursorLabel")}</span>
                <span className={cn(MONO_CHIP, "border-line/80 text-ink")}>
                  x: {cursor.x}, y: {cursor.y}
                </span>
              </div>
              <div className="min-h-32 overflow-x-auto rounded-card border border-line bg-bg p-3 font-mono text-xs leading-relaxed text-ink-2">
                {logs.length === 0 ? (
                  <p className="m-0 text-ink-3">{t("demo.virtualInput.floatingLogEmpty")}</p>
                ) : (
                  logs.map((entry) => (
                    <p className="m-0 whitespace-pre" key={entry.id}>
                      {entry.text}
                    </p>
                  ))
                )}
              </div>
            </DemoRow>
          </div>

          {render ? (
            <FloatingTouchpad
              closeOnEscape={closeOnEscape}
              closing={closing}
              labels={{ title: t("demo.virtualInput.floatingTitle"), close: t("demo.virtualInput.floatingClose") }}
              onClose={() => setOpen(false)}
              onMouse={handleMouse}
              onPositionChange={setPos}
              position={pos}
              topClearance={80}
              wheelDirection={wheelDirection}
            />
          ) : null}
        </DemoCard>
      }
    />
  );
}
