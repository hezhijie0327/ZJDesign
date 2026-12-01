import { Camera, Check, Printer, Save, Send, Settings, SunMoon } from "lucide-react";
import "./global.css";
import { useState } from "react";
import { createRoot } from "react-dom/client";

import { Wordmark } from "../../src/brand/index.ts";
import {
  Button,
  Collapse,
  CopyButton,
  Dropdown,
  IconButton,
  Kbd,
  Modal,
  Popover,
  ProgressBar,
  Segmented,
  Slider,
  Switch,
  Toaster,
  toast,
  useTheme,
} from "../../src/index.ts";
import { Tape } from "../../src/paper/index.ts";
import {
  ALERT_DANGER,
  CARD,
  CHIP,
  DIVIDE_LIST,
  EYEBROW,
  LIST_ROW,
  META,
  MONO_CHIP,
  SECTION,
} from "../../src/styles/index.ts";

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className={CARD} style={{ padding: "1.25rem" }}>
      <h2 className="mb-4 text-sm font-semibold text-ink">{title}</h2>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </section>
  );
}

function App() {
  const { style, dark, cycle } = useTheme();
  const [segment, setSegment] = useState<"quick" | "pro">("quick");
  const [switchOn, setSwitchOn] = useState(true);
  const [slider, setSlider] = useState(72);
  const [dropdown, setDropdown] = useState("a");
  const [collapse, setCollapse] = useState(false);
  const [modal, setModal] = useState(false);
  const [popover, setPopover] = useState(false);

  return (
    <div className="flex min-h-dvh flex-col bg-bg text-ink">
      <header className="sticky top-0 z-50 flex h-14 items-center justify-between border-b border-line/80 bg-bg/80 px-4 backdrop-blur-md">
        <Wordmark className="text-xl">ZJDesign</Wordmark>
        <div className="flex items-center gap-1">
          <span className={META}>{style}</span>
          <IconButton label="Cycle theme" onClick={cycle}>
            <SunMoon
              aria-hidden="true"
              className={dark ? "theme-icon theme-icon-dark" : "theme-icon theme-icon-light"}
            />
          </IconButton>
        </div>
      </header>

      <main className={SECTION}>
        <p className={EYEBROW}>PLAYGROUND</p>
        <h1 className="mb-8 font-serif text-3xl font-black">
          Warm paper<span style={{ color: "var(--accent-strong)" }}>.</span>
        </h1>

        <div className="grid gap-6 md:grid-cols-2">
          <Card title="Buttons">
            <Button variant="primary" onClick={() => toast("Saved", "ok")}>
              <Save aria-hidden="true" className="size-4" /> Primary
            </Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger" onClick={() => toast("Failed to connect", "danger")}>
              Danger
            </Button>
          </Card>

          <Card title="Icon buttons + chips">
            <IconButton label="Camera">
              <Camera aria-hidden="true" />
            </IconButton>
            <IconButton label="Settings" active>
              <Settings aria-hidden="true" />
            </IconButton>
            <CopyButton value="hello zjdesign" label="Copy demo text" />
            <span className={CHIP}>chip</span>
            <span className={MONO_CHIP}>
              <Kbd>Ctrl</Kbd>
              <Kbd>K</Kbd>
            </span>
            <span className={META}>2026-12-01</span>
          </Card>

          <Card title="Segmented + Switch + Slider">
            <Segmented
              label="Mode"
              value={segment}
              options={[
                { value: "quick", label: "Quick" },
                { value: "pro", label: "Pro" },
              ]}
              onChange={setSegment}
            />
            <Switch checked={switchOn} onChange={setSwitchOn} label="Demo switch" />
            <div className="w-full">
              <Slider value={slider} min={0} max={100} onChange={setSlider} label="Volume" display={`${slider}%`} />
            </div>
            <div className="w-full">
              <Dropdown
                label="Device"
                value={dropdown}
                options={[
                  { value: "a", label: "MacBook Pro" },
                  { value: "b", label: "Studio Display" },
                ]}
                onChange={setDropdown}
              />
            </div>
          </Card>

          <Card title="Paper language">
            <button
              type="button"
              className="inline-flex h-10 items-center gap-2 px-5 text-sm font-medium text-ink transition-all hover:-translate-y-0.5 hover:rotate-0 -rotate-1 [--strip:var(--accent-strong)] paper-strip"
            >
              Gold strip
            </button>
            <div className="relative mt-4 p-4 paper-note" style={{ transform: "rotate(-0.35deg)" }}>
              <Tape seed="demo-note" corner="center" className="w-20 opacity-80" />
              <p className="font-serif text-lg">Paper note with seeded tape</p>
              <p className={META}>deterministic ±4..7° rotation</p>
            </div>
          </Card>

          <Card title="Popover + Modal + Collapse">
            <button
              type="button"
              onClick={() => setPopover(true)}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line px-3 text-[13px]"
            >
              Popover <Check aria-hidden="true" className="size-3.5" />
            </button>
            <Button variant="outline" onClick={() => setModal(true)}>
              Open modal
            </Button>
            <button type="button" onClick={() => setCollapse((v) => !v)} className={META}>
              {collapse ? "Hide" : "Show"} details
            </button>
            <Collapse open={collapse}>
              <p className="pt-2 text-sm text-ink-2">Collapsed content folds via grid-rows 0fr → 1fr.</p>
            </Collapse>
            <div className="relative">
              <Popover open={popover} onClose={() => setPopover(false)} anchorRef={{ current: null }}>
                <div className={DIVIDE_LIST}>
                  <div className={LIST_ROW}>
                    <span className="text-sm">Popover row</span>
                    <Send aria-hidden="true" className="size-4 text-ink-3" />
                  </div>
                </div>
              </Popover>
            </div>
          </Card>

          <Card title="Alert + progress">
            <div role="alert" className={ALERT_DANGER}>
              Danger alert body (role=alert stays at the call site)
            </div>
            <div className="w-full">
              <ProgressBar />
            </div>
            <Printer aria-hidden="true" className="size-4 text-ink-3" />
          </Card>
        </div>
      </main>

      <Modal open={modal} onClose={() => setModal(false)} label="Demo modal">
        <div className="p-6">
          <h3 className="mb-2 font-serif text-xl font-semibold">Family modal</h3>
          <p className="text-sm text-ink-2">Ink scrim + blur, paper panel floats up, 240 ms exit window.</p>
          <div className="mt-5 flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setModal(false)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                setModal(false);
                toast("Done");
              }}
            >
              Confirm
            </Button>
          </div>
        </div>
      </Modal>
      <Toaster />
    </div>
  );
}

// Popover needs a real anchor ref for outside-click detection; the demo passes
// a stub, so outside clicks close it — good enough for visual verification.

createRoot(document.getElementById("root")!).render(<App />);
