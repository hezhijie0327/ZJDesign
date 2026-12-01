import { Camera, Check, Languages, Printer, Save, Send, Settings, SunMoon } from "lucide-react";
import { useState } from "react";
import { createRoot } from "react-dom/client";

import "./global.css";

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

/** Playground i18n: EN is the baseline dictionary; zh mirrors it. */
const STRINGS = {
  en: {
    langLabel: "中文",
    hero: "Warm paper",
    eyebrow: "PLAYGROUND",
    buttons: "Buttons",
    icons: "Icon buttons + chips",
    controls: "Segmented + Switch + Slider",
    paper: "Paper language",
    overlays: "Popover + Modal + Collapse",
    feedback: "Alert + progress",
    primary: "Primary",
    outline: "Outline",
    ghost: "Ghost",
    danger: "Danger",
    mode: "Mode",
    quick: "Quick",
    pro: "Pro",
    device: "Device",
    macbook: "MacBook Pro",
    display: "Studio Display",
    volume: "Volume",
    goldStrip: "Gold strip",
    paperNote: "Paper note with seeded tape",
    paperNoteMeta: "deterministic ±4..7° rotation",
    openModal: "Open modal",
    showDetails: "Show",
    hideDetails: "Hide",
    collapsed: "Collapsed content folds via grid-rows 0fr → 1fr.",
    popoverRow: "Popover row",
    modalTitle: "Family modal",
    modalBody: "Ink scrim + blur, paper panel floats up, 240 ms exit window.",
    cancel: "Cancel",
    confirm: "Confirm",
    alertBody: "Danger alert body (role=alert stays at the call site)",
    saved: "Saved",
    failed: "Failed to connect",
    done: "Done",
  },
  zh: {
    langLabel: "English",
    hero: "暖纸墨金",
    eyebrow: "组件演示",
    buttons: "按钮",
    icons: "图标按钮 + 徽章",
    controls: "分段控件 + 开关 + 滑杆",
    paper: "纸张语言",
    overlays: "气泡 + 模态 + 折叠",
    feedback: "警示 + 进度",
    primary: "主要",
    outline: "描边",
    ghost: "幽灵",
    danger: "危险",
    mode: "模式",
    quick: "快速",
    pro: "专业",
    device: "设备",
    macbook: "MacBook Pro",
    display: "Studio 显示器",
    volume: "音量",
    goldStrip: "金色纸条",
    paperNote: "种子物理胶带的便签纸",
    paperNoteMeta: "确定性 ±4..7° 微倾角",
    openModal: "打开模态",
    showDetails: "展开",
    hideDetails: "收起",
    collapsed: "折叠内容经 grid-rows 0fr → 1fr 平滑过渡。",
    popoverRow: "气泡行",
    modalTitle: "家族模态",
    modalBody: "墨色遮罩 + 模糊，纸面板浮起，240ms 退场窗口。",
    cancel: "取消",
    confirm: "确认",
    alertBody: "危险警示内容（role=alert 留在调用点）",
    saved: "已保存",
    failed: "连接失败",
    done: "完成",
  },
} as const;

type Lang = keyof typeof STRINGS;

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
  const [lang, setLang] = useState<Lang>("en");
  const t = STRINGS[lang];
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
          <IconButton label={t.langLabel} onClick={() => setLang(lang === "en" ? "zh" : "en")}>
            <Languages aria-hidden="true" />
          </IconButton>
        </div>
      </header>

      <main className={SECTION}>
        <p className={EYEBROW}>{t.eyebrow}</p>
        <h1 className="mb-8 font-serif text-3xl font-black">
          {t.hero}
          <span style={{ color: "var(--accent-strong)" }}>.</span>
        </h1>

        <div className="grid gap-6 md:grid-cols-2">
          <Card title={t.buttons}>
            <Button variant="primary" onClick={() => toast(t.saved)}>
              <Save aria-hidden="true" className="size-4" /> {t.primary}
            </Button>
            <Button variant="outline">{t.outline}</Button>
            <Button variant="ghost">{t.ghost}</Button>
            <Button variant="danger" onClick={() => toast(t.failed, "danger")}>
              {t.danger}
            </Button>
          </Card>

          <Card title={t.icons}>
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

          <Card title={t.controls}>
            <Segmented
              label={t.mode}
              value={segment}
              options={[
                { value: "quick", label: t.quick },
                { value: "pro", label: t.pro },
              ]}
              onChange={setSegment}
            />
            <Switch checked={switchOn} onChange={setSwitchOn} label="Demo switch" />
            <div className="w-full">
              <Slider value={slider} min={0} max={100} onChange={setSlider} label={t.volume} display={slider + "%"} />
            </div>
            <div className="w-full">
              <Dropdown
                label={t.device}
                value={dropdown}
                options={[
                  { value: "a", label: t.macbook },
                  { value: "b", label: t.display },
                ]}
                onChange={setDropdown}
              />
            </div>
          </Card>

          <Card title={t.paper}>
            <button
              type="button"
              className="paper-strip -rotate-1 inline-flex h-10 items-center gap-2 px-5 text-sm font-medium text-ink transition-all hover:-translate-y-0.5 hover:rotate-0 [--strip:var(--accent-strong)]"
            >
              {t.goldStrip}
            </button>
            <div className="paper-note relative mt-4 p-4" style={{ transform: "rotate(-0.35deg)" }}>
              <Tape seed="demo-note" corner="center" className="w-20 opacity-80" />
              <p className="font-serif text-lg">{t.paperNote}</p>
              <p className={META}>{t.paperNoteMeta}</p>
            </div>
          </Card>

          <Card title={t.overlays}>
            <button
              type="button"
              onClick={() => setPopover(true)}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line px-3 text-[13px]"
            >
              Popover <Check aria-hidden="true" className="size-3.5" />
            </button>
            <Button variant="outline" onClick={() => setModal(true)}>
              {t.openModal}
            </Button>
            <button type="button" onClick={() => setCollapse((v) => !v)} className={META}>
              {collapse ? t.hideDetails : t.showDetails}
            </button>
            <Collapse open={collapse}>
              <p className="pt-2 text-sm text-ink-2">{t.collapsed}</p>
            </Collapse>
            <div className="relative">
              <Popover open={popover} onClose={() => setPopover(false)} anchorRef={{ current: null }}>
                <div className={DIVIDE_LIST}>
                  <div className={LIST_ROW}>
                    <span className="text-sm">{t.popoverRow}</span>
                    <Send aria-hidden="true" className="size-4 text-ink-3" />
                  </div>
                </div>
              </Popover>
            </div>
          </Card>

          <Card title={t.feedback}>
            <div role="alert" className={ALERT_DANGER}>
              {t.alertBody}
            </div>
            <div className="w-full">
              <ProgressBar />
            </div>
            <Printer aria-hidden="true" className="size-4 text-ink-3" />
          </Card>
        </div>
      </main>

      <Modal open={modal} onClose={() => setModal(false)} label={t.modalTitle}>
        <div className="p-6">
          <h3 className="mb-2 font-serif text-xl font-semibold">{t.modalTitle}</h3>
          <p className="text-sm text-ink-2">{t.modalBody}</p>
          <div className="mt-5 flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setModal(false)}>
              {t.cancel}
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                setModal(false);
                toast(t.done);
              }}
            >
              {t.confirm}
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
