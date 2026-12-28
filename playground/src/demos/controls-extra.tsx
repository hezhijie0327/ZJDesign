import {
  ActionDock,
  Badge,
  Button,
  CAP_CHIP_CLASS,
  CapChip,
  CapMoreButton,
  Collapse,
  CopyButton,
  Field,
  FormDialog,
  IconButton,
  Input,
  Kbd,
  MonitorFrame,
  PanelHeader,
  Popover,
  Segmented,
  Select,
  Snippet,
  Switch,
  Textarea,
  TimePicker,
  toast,
  useIsMac,
  useZjT,
} from "@hezhijie0327/zjdesign";
import { CARD, CHIP, cn, EYEBROW, META, PAPER_CARD } from "@hezhijie0327/zjdesign/styles";
import {
  Bell,
  Hand,
  Keyboard,
  LayoutGrid,
  List,
  MousePointer2,
  Palette,
  PenLine,
  Pin,
  RotateCcw,
  SlidersHorizontal,
  Terminal,
  ZoomIn,
} from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { useT } from "../lib/i18n.tsx";
import { DemoDoc } from "../workbench/DemoDoc.tsx";
import {
  actionDockDocData,
  chipActionsDocData,
  formDialogDocData,
  panelHeaderDocData,
  timePickerDocData,
} from "./docs/controlsExtraDocData.ts";
import {
  actionDockExamples,
  chipActionsExamples,
  formDialogExamples,
  panelHeaderExamples,
  timePickerExamples,
} from "./docs/controlsExtraExamples.tsx";
import { DemoCard, DemoRow, VariantGrid } from "./shared.tsx";

const useDemoT = () => useT().t as unknown as (key: string) => string;

// Dropdown portals its listbox to document.body at z-90 while Modal scrims sit
// at z-100; lift listboxes only while this dialog's field stack is mounted.
const INSTALL_CMD = "pnpm add @hezhijie0327/zjdesign";

const SCROLL_ROWS = [
  { id: "row-alpha", time: "09:00" },
  { id: "row-beta", time: "09:20" },
  { id: "row-gamma", time: "09:45" },
  { id: "row-delta", time: "10:10" },
  { id: "row-epsilon", time: "10:30" },
  { id: "row-zeta", time: "11:00" },
  { id: "row-eta", time: "11:25" },
  { id: "row-theta", time: "13:15" },
  { id: "row-iota", time: "14:00" },
  { id: "row-kappa", time: "15:30" },
];

const HEAD_TAGS = ["TypeScript", "React 19", "Tailwind v4", "Biome"];
const EXTRA_TAGS = ["WebCrypto", "Canvas 2D", "ProseMirror", "Vitest"];

function TimePickerShowcaseDemoContent() {
  const t = useDemoT();
  const [controlled, setControlled] = useState("09:30");
  const [stepValue, setStepValue] = useState("");
  const [defaultValueReadout, setDefaultValueReadout] = useState("14:45");

  return (
    <DemoCard className="space-y-6">
      <VariantGrid
        cols={2}
        items={[
          {
            caption: t("demo.forms.timeCapControlled"),
            node: (
              <div className="w-full max-w-xs space-y-2 text-left">
                <p className="text-sm font-medium text-ink">{t("demo.forms.timeLabelControlled")}</p>
                <TimePicker
                  label={t("demo.forms.timeLabelControlled")}
                  minuteStep={15}
                  onValueChange={setControlled}
                  value={controlled}
                />
                <div className="flex items-center justify-between gap-2">
                  <p className="font-mono text-xs text-ink-3">HH:MM = {controlled || "—"}</p>
                  <IconButton label={t("demo.forms.timeResetLabel")} onClick={() => setControlled("09:30")} size="sm">
                    <RotateCcw aria-hidden="true" className="size-3.5" />
                  </IconButton>
                </div>
              </div>
            ),
          },
          {
            caption: t("demo.forms.timeCapStep"),
            node: (
              <div className="w-full max-w-xs space-y-2 text-left">
                <p className="text-sm font-medium text-ink">{t("demo.forms.timeLabelStep")}</p>
                <TimePicker label={t("demo.forms.timeLabelStep")} minuteStep={15} onValueChange={setStepValue} />
                <p className="font-mono text-xs text-ink-3">HH:MM = {stepValue || "—"}</p>
              </div>
            ),
          },
          {
            caption: t("demo.forms.timeCapDefault"),
            node: (
              <div className="w-full max-w-xs space-y-2 text-left">
                <p className="text-sm font-medium text-ink">{t("demo.forms.timeLabelDefault")}</p>
                <TimePicker
                  defaultValue="14:45"
                  label={t("demo.forms.timeLabelDefault")}
                  onValueChange={setDefaultValueReadout}
                />
                <p className="font-mono text-xs text-ink-3">defaultValue = {defaultValueReadout}</p>
              </div>
            ),
          },
          {
            caption: t("demo.forms.timeCapDisabled"),
            node: (
              <div className="w-full max-w-xs space-y-2 text-left">
                <p className="text-sm font-medium text-ink">{t("demo.forms.timeLabelDisabled")}</p>
                <TimePicker disabled label={t("demo.forms.timeLabelDisabled")} defaultValue="20:15" />
                <p className="font-mono text-xs text-ink-3">disabled = true</p>
              </div>
            ),
          },
        ]}
      />
      <DemoRow label={t("demo.forms.timeLabelUsageLabel")}>
        <p className="text-sm leading-relaxed text-ink-2">{t("demo.forms.timeLabelNote")}</p>
      </DemoRow>
    </DemoCard>
  );
}

function FormDialogShowcaseDemoContent() {
  const t = useDemoT();
  const nameId = useId();
  const notesId = useId();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [holdBusy, setHoldBusy] = useState(false);
  const [name, setName] = useState("Paper theme audit");
  const [owner, setOwner] = useState("design");
  const [notes, setNotes] = useState("Check tape torque and token contrast before release.");
  const [nameInvalid, setNameInvalid] = useState(false);
  const [lastSubmitted, setLastSubmitted] = useState<{
    name: string;
    owner: string;
    notes: string;
    seq: number;
  } | null>(null);
  const timerRef = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const ownerOptions = [
    { value: "design", label: t("demo.overlay.formOwnerDesign") },
    { value: "platform", label: t("demo.overlay.formOwnerPlatform") },
    { value: "research", label: t("demo.overlay.formOwnerResearch") },
  ];

  const handleCancel = useCallback(() => {
    window.clearTimeout(timerRef.current);
    setBusy(false);
    setOpen(false);
  }, []);

  const handleSubmit = () => {
    if (busy || holdBusy) return;
    if (name.trim() === "") {
      setNameInvalid(true);
      return;
    }
    setNameInvalid(false);
    const snapshot = {
      name: name.trim(),
      owner,
      notes,
      seq: (lastSubmitted?.seq ?? 0) + 1,
    };
    setBusy(true);
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setLastSubmitted(snapshot);
      setBusy(false);
      setOpen(false);
      toast(t("demo.overlay.formToastSaved"), "ok");
    }, 600);
  };

  return (
    <DemoCard className="space-y-6">
      <DemoRow label={t("demo.overlay.formControlsLabel")}>
        <div className="flex flex-wrap items-center gap-4">
          <Button onClick={() => setOpen(true)} variant="primary">
            {t("demo.overlay.formOpen")}
          </Button>
          <div className="flex items-center gap-2.5">
            <Switch checked={holdBusy} label={t("demo.overlay.formHoldBusy")} onChange={setHoldBusy} />
            <span className="text-sm text-ink-2">{t("demo.overlay.formHoldBusy")}</span>
          </div>
        </div>
      </DemoRow>

      <DemoRow label={t("demo.overlay.formLastLabel")}>
        {lastSubmitted ? (
          <div className={cn(PAPER_CARD, "space-y-3 rounded-card border border-line p-4")}>
            <div className="flex items-center justify-between gap-2">
              <span className={EYEBROW}>{t("demo.overlay.formLastBadge")}</span>
              <span className="font-mono text-xs text-ink-3">#{lastSubmitted.seq}</span>
            </div>
            <dl className="grid gap-3 sm:grid-cols-3">
              <div>
                <dt className="text-xs text-ink-3">{t("demo.overlay.formLastName")}</dt>
                <dd className="mt-0.5 text-sm font-medium text-ink">{lastSubmitted.name}</dd>
              </div>
              <div>
                <dt className="text-xs text-ink-3">{t("demo.overlay.formLastOwner")}</dt>
                <dd className="mt-0.5 text-sm font-medium text-ink">
                  {ownerOptions.find((option) => option.value === lastSubmitted.owner)?.label ?? lastSubmitted.owner}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-ink-3">{t("demo.overlay.formLastNotes")}</dt>
                <dd className="mt-0.5 text-sm text-ink-2">{lastSubmitted.notes || "—"}</dd>
              </div>
            </dl>
          </div>
        ) : (
          <p className="text-sm text-ink-3">{t("demo.overlay.formLastEmpty")}</p>
        )}
      </DemoRow>

      <DemoRow label={t("demo.overlay.formBehaviorLabel")}>
        <ul className="space-y-1.5 text-sm leading-relaxed text-ink-2">
          <li>{t("demo.overlay.formEnterHint")}</li>
          <li>{t("demo.overlay.formBusyHint")}</li>
        </ul>
      </DemoRow>

      <FormDialog
        busy={busy || holdBusy}
        cancelLabel={t("demo.overlay.formCancel")}
        description={t("demo.overlay.formDesc")}
        onCancel={handleCancel}
        onSubmit={handleSubmit}
        open={open}
        submitLabel={busy || holdBusy ? t("demo.overlay.formSubmitting") : t("demo.overlay.formSubmit")}
        title={t("demo.overlay.formTitle")}
      >
        <div className="space-y-3">
          <Field
            error={nameInvalid ? t("demo.overlay.formNameError") : undefined}
            hint={t("demo.overlay.formNameHint")}
            htmlFor={nameId}
            label={t("demo.overlay.formNameLabel")}
            required
          >
            <Input
              id={nameId}
              invalid={nameInvalid}
              onChange={(event) => {
                setName(event.target.value);
                if (nameInvalid) setNameInvalid(false);
              }}
              placeholder={t("demo.overlay.formNamePh")}
              value={name}
            />
          </Field>
          <Field hint={t("demo.overlay.formOwnerHint")} label={t("demo.overlay.formOwnerLabel")}>
            <Select
              menuClassName="z-110"
              label={t("demo.overlay.formOwnerLabel")}
              onValueChange={setOwner}
              options={ownerOptions}
              value={owner}
            />
          </Field>
          <Field htmlFor={notesId} label={t("demo.overlay.formNotesLabel")}>
            <Textarea
              id={notesId}
              onChange={(event) => setNotes(event.target.value)}
              placeholder={t("demo.overlay.formNotesPh")}
              rows={3}
              value={notes}
            />
          </Field>
        </div>
      </FormDialog>
    </DemoCard>
  );
}

type PanelKey = "appearance" | "notifications" | "shortcuts";

function ActionDockShowcaseDemoContent() {
  const t = useDemoT();
  const isMac = useIsMac();
  const [toggleKey, setToggleKey] = useState<string | null>("grid");
  const [panelState, setPanelState] = useState<{ open: boolean; key: PanelKey }>({ open: true, key: "appearance" });
  const [density, setDensity] = useState("comfortable");
  const [paperGrain, setPaperGrain] = useState(true);
  const [notifyMention, setNotifyMention] = useState(true);
  const [notifyDigest, setNotifyDigest] = useState(false);
  const [monitorTool, setMonitorTool] = useState("cursor");

  const toggleItems = [
    { key: "grid", label: t("demo.actions.dockGrid"), icon: <LayoutGrid /> },
    { key: "list", label: t("demo.actions.dockList"), icon: <List /> },
    { key: "bell", label: t("demo.actions.dockBell"), icon: <Bell /> },
  ];

  const disclosureItems = [
    {
      key: "appearance",
      label: t("demo.actions.dockAppearance"),
      icon: <Palette />,
      expanded: panelState.open && panelState.key === "appearance",
    },
    {
      key: "notifications",
      label: t("demo.actions.dockNotifications"),
      icon: <Bell />,
      expanded: panelState.open && panelState.key === "notifications",
    },
    {
      key: "shortcuts",
      label: t("demo.actions.dockShortcuts"),
      icon: <Keyboard />,
      expanded: panelState.open && panelState.key === "shortcuts",
    },
  ];

  const monitorItems = [
    { key: "cursor", label: t("demo.actions.monitorCursor"), icon: <MousePointer2 /> },
    { key: "pan", label: t("demo.actions.monitorPan"), icon: <Hand /> },
    { key: "zoom", label: t("demo.actions.monitorZoom"), icon: <ZoomIn /> },
    { key: "annotate", label: t("demo.actions.monitorAnnotate"), icon: <PenLine /> },
  ];

  const activeMonitorLabel = monitorItems.find((item) => item.key === monitorTool)?.label ?? monitorTool;

  return (
    <div className="space-y-8">
      <DemoCard className="space-y-6">
        <DemoRow label={t("demo.actions.dockToggleLabel")}>
          <div className="space-y-3">
            <ActionDock
              activeKey={toggleKey}
              items={toggleItems}
              label={t("demo.actions.dockToggleGroup")}
              onSelect={(key) => setToggleKey((current) => (current === key ? null : key))}
            />
            <div className="flex flex-wrap items-center justify-between gap-2 px-1">
              <p className="font-mono text-xs text-ink-3">activeKey = {toggleKey ?? "null"}</p>
              <Badge tone="accent" variant="soft">
                aria-pressed
              </Badge>
            </div>
            <p className="text-xs leading-relaxed text-ink-3">{t("demo.actions.dockToggleNote")}</p>
          </div>
        </DemoRow>

        <DemoRow label={t("demo.actions.dockDisclosureLabel")}>
          <div className="space-y-3">
            <ActionDock
              activeKey={panelState.open ? panelState.key : null}
              items={disclosureItems}
              label={t("demo.actions.dockDisclosureGroup")}
              onSelect={(key) => {
                const nextKey = key as PanelKey;
                setPanelState((current) =>
                  current.open && current.key === nextKey ? { ...current, open: false } : { open: true, key: nextKey },
                );
              }}
            />
            <Collapse open={panelState.open}>
              <div className={cn(PAPER_CARD, "overflow-hidden rounded-card border border-line")}>
                <PanelHeader
                  eyebrow={t("demo.actions.dockPreviewEyebrow")}
                  onClose={() => setPanelState((current) => ({ ...current, open: false }))}
                  title={
                    panelState.key === "appearance"
                      ? t("demo.actions.dockAppearance")
                      : panelState.key === "notifications"
                        ? t("demo.actions.dockNotifications")
                        : t("demo.actions.dockShortcuts")
                  }
                />
                <div className="space-y-4 p-4">
                  {panelState.key === "appearance" ? (
                    <>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="text-sm text-ink-2">{t("demo.actions.dockDensity")}</span>
                        <Segmented
                          label={t("demo.actions.dockDensity")}
                          onChange={setDensity}
                          options={[
                            { value: "comfortable", label: t("demo.actions.dockComfortable") },
                            { value: "compact", label: t("demo.actions.dockCompact") },
                          ]}
                          size="sm"
                          value={density}
                        />
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-sm text-ink-2">{t("demo.actions.dockGrain")}</span>
                        <Switch checked={paperGrain} label={t("demo.actions.dockGrain")} onChange={setPaperGrain} />
                      </div>
                    </>
                  ) : null}
                  {panelState.key === "notifications" ? (
                    <>
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-sm text-ink-2">{t("demo.actions.dockNotifyMention")}</span>
                        <Switch
                          checked={notifyMention}
                          label={t("demo.actions.dockNotifyMention")}
                          onChange={setNotifyMention}
                        />
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-sm text-ink-2">{t("demo.actions.dockNotifyDigest")}</span>
                        <Switch
                          checked={notifyDigest}
                          label={t("demo.actions.dockNotifyDigest")}
                          onChange={setNotifyDigest}
                        />
                      </div>
                    </>
                  ) : null}
                  {panelState.key === "shortcuts" ? (
                    <ul className="space-y-2.5">
                      <li className="flex items-center justify-between text-sm text-ink-2">
                        <span>{t("demo.actions.dockShortcutPalette")}</span>
                        <span className="flex items-center gap-1">
                          <Kbd>{isMac ? "⌘" : "Ctrl"}</Kbd>
                          <Kbd>K</Kbd>
                        </span>
                      </li>
                      <li className="flex items-center justify-between text-sm text-ink-2">
                        <span>{t("demo.actions.dockShortcutClose")}</span>
                        <Kbd>Esc</Kbd>
                      </li>
                    </ul>
                  ) : null}
                  <p className="font-mono text-xs text-ink-3">aria-expanded = {String(panelState.open)}</p>
                </div>
              </div>
            </Collapse>
            <p className="text-xs leading-relaxed text-ink-3">{t("demo.actions.dockDisclosureNote")}</p>
          </div>
        </DemoRow>
      </DemoCard>

      <section className="space-y-4">
        <p className={EYEBROW}>{t("demo.actions.dockMonitorLabel")}</p>
        <div className="w-full">
          <MonitorFrame
            dock={
              <ActionDock
                activeKey={monitorTool}
                items={monitorItems}
                label={t("demo.actions.monitorDockLabel")}
                onSelect={setMonitorTool}
              />
            }
            status={
              <div className="flex items-center gap-2">
                <Badge tone="ok" variant="soft">
                  {t("demo.actions.monitorLive")}
                </Badge>
                <span className="font-mono text-xs text-ink-3">1080p</span>
              </div>
            }
          >
            <div className="relative h-48 w-full overflow-hidden">
              <img
                alt={t("demo.actions.monitorAlt")}
                className="size-full object-cover"
                src="/media/paper-photo.webp"
              />
              <div className="absolute inset-x-3 bottom-3 flex justify-center">
                <span className="rounded-full bg-paper px-3 py-1 font-mono text-xs font-medium text-ink shadow-card">
                  {activeMonitorLabel}
                </span>
              </div>
            </div>
          </MonitorFrame>
        </div>
      </section>
    </div>
  );
}

function PanelHeaderShowcaseDemoContent() {
  const t = useDemoT();
  const zjT = useZjT();
  const { lang, setPref } = useT();
  const [inlineOpen, setInlineOpen] = useState(true);
  const [pinActive, setPinActive] = useState(false);
  const [scrollOpen, setScrollOpen] = useState(true);
  const [localeCloseCount, setLocaleCloseCount] = useState(0);
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [popoverPref, setPopoverPref] = useState(true);
  const anchorRef = useRef<HTMLButtonElement>(null);

  return (
    <DemoCard className="space-y-6">
      <DemoRow label={t("demo.layout.panelMatrixLabel")}>
        <div className="grid items-start gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <div className={cn(CARD, "overflow-hidden")}>
              <PanelHeader title={t("demo.layout.panelHeaderSimpleTitle")} />
            </div>
            <p className={META}>{t("demo.layout.panelHeaderSimpleCap")}</p>
          </div>

          {inlineOpen ? (
            <div className={cn(CARD, "overflow-hidden")}>
              <PanelHeader
                actions={
                  <>
                    <Badge tone="accent" variant="soft">
                      {t("demo.layout.panelHeaderBadge")}
                    </Badge>
                    <IconButton
                      active={pinActive}
                      label={t("demo.layout.panelHeaderPin")}
                      onClick={() => setPinActive((value) => !value)}
                    >
                      <Pin aria-hidden="true" className="size-4" />
                    </IconButton>
                  </>
                }
                closeLabel={t("demo.layout.panelHeaderCustomClose")}
                eyebrow={t("demo.layout.panelHeaderEyebrow")}
                onClose={() => setInlineOpen(false)}
                title={t("demo.layout.panelHeaderFullTitle")}
              />
              <div className="p-4">
                <p className="text-sm text-ink-2">{t("demo.layout.panelHeaderBody")}</p>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between gap-3 rounded-card border border-dashed border-line p-4">
              <span className="text-sm text-ink-3">{t("demo.layout.panelHeaderClosed")}</span>
              <Button onClick={() => setInlineOpen(true)} variant="outline">
                {t("demo.layout.panelHeaderReopen")}
              </Button>
            </div>
          )}
        </div>
      </DemoRow>

      <DemoRow label={t("demo.layout.panelLocaleLabel")}>
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <Button onClick={() => setPref(lang === "zh" ? "en" : "zh")} variant="outline">
              {t("demo.layout.panelLangBtn")}
              <span className="font-mono text-xs uppercase">{lang}</span>
            </Button>
            <span className="font-mono text-xs text-ink-3">
              misc.close = &quot;{zjT("misc.close")}&quot; · count = {localeCloseCount}
            </span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className={cn(CARD, "overflow-hidden")}>
              <PanelHeader
                onClose={() => setLocaleCloseCount((count) => count + 1)}
                title={t("demo.layout.panelDefaultCloseTitle")}
              />
            </div>
            <div className={cn(CARD, "overflow-hidden")}>
              <PanelHeader
                closeLabel={t("demo.layout.panelHeaderCustomClose")}
                onClose={() => setLocaleCloseCount((count) => count + 1)}
                title={t("demo.layout.panelCustomCloseTitle")}
              />
            </div>
          </div>
          <p className="text-xs leading-relaxed text-ink-3">{t("demo.layout.panelLocaleNote")}</p>
        </div>
      </DemoRow>

      <DemoRow label={t("demo.layout.panelStickyLabel")}>
        <div className="space-y-3">
          {scrollOpen ? (
            <div className="h-60 overflow-y-auto rounded-card border border-line bg-surface">
              <PanelHeader
                actions={
                  <Badge tone="ok" variant="soft">
                    {t("demo.layout.panelStickyBadge")}
                  </Badge>
                }
                className="sticky top-0 z-10"
                eyebrow={t("demo.layout.panelHeaderEyebrow")}
                onClose={() => setScrollOpen(false)}
                title={t("demo.layout.panelStickyTitle")}
              />
              <ul className="divide-y divide-line/70">
                {SCROLL_ROWS.map((row) => (
                  <li className="flex items-center justify-between px-4 py-3 text-sm" key={row.id}>
                    <span className="text-ink-2">{t("demo.layout.panelRowText")}</span>
                    <span className="font-mono text-xs text-ink-3">{row.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="flex items-center justify-between rounded-card border border-dashed border-line p-4">
              <span className="text-sm text-ink-3">{t("demo.layout.panelHeaderClosed")}</span>
              <Button onClick={() => setScrollOpen(true)} variant="outline">
                {t("demo.layout.panelHeaderReopen")}
              </Button>
            </div>
          )}
          <p className="text-xs text-ink-3">{t("demo.layout.panelStickyHint")}</p>
        </div>
      </DemoRow>

      <DemoRow label={t("demo.layout.panelPopoverLabel")}>
        <div className="space-y-3">
          <div>
            <Button
              aria-expanded={popoverOpen}
              onClick={() => setPopoverOpen((value) => !value)}
              ref={anchorRef}
              variant="outline"
            >
              <SlidersHorizontal aria-hidden="true" className="size-4" />
              {t("demo.layout.panelPopoverBtn")}
            </Button>
          </div>
          <Popover
            align="start"
            anchorRef={anchorRef}
            className="w-80"
            onClose={() => setPopoverOpen(false)}
            open={popoverOpen}
            title={t("demo.layout.panelPopoverTitle")}
          >
            <div className="space-y-3 p-4">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm text-ink-2">{t("demo.layout.panelPopoverSwitch")}</span>
                <Switch checked={popoverPref} label={t("demo.layout.panelPopoverSwitch")} onChange={setPopoverPref} />
              </div>
              <p className="text-xs leading-relaxed text-ink-3">{t("demo.layout.panelPopoverBody")}</p>
            </div>
          </Popover>
          <p className="text-xs leading-relaxed text-ink-3">{t("demo.layout.panelPopoverHint")}</p>
        </div>
      </DemoRow>
    </DemoCard>
  );
}

function ChipActionsShowcaseDemoContent() {
  const t = useDemoT();
  const [copyFeedback, setCopyFeedback] = useState<"toast" | "swap">("toast");
  const [capExpanded, setCapExpanded] = useState(false);
  const [zeroHidden, setZeroHidden] = useState(false);
  const [moreExpanded, setMoreExpanded] = useState(false);
  const [customMoreLabels, setCustomMoreLabels] = useState(false);

  const hiddenTags = zeroHidden ? 0 : EXTRA_TAGS.length;
  const moreItems = [
    { id: "more-1", label: t("demo.data.moreItem1") },
    { id: "more-2", label: t("demo.data.moreItem2") },
    { id: "more-3", label: t("demo.data.moreItem3") },
    { id: "more-4", label: t("demo.data.moreItem4") },
    { id: "more-5", label: t("demo.data.moreItem5") },
    { id: "more-6", label: t("demo.data.moreItem6") },
  ];
  const moreCap = 2;
  const moreHiddenCount = moreItems.length - moreCap;

  const asyncPayload = () =>
    Promise.resolve(
      JSON.stringify({ component: "ClickToCopy", copyValue: "async-getter", saltCachedIn: "memory" }, null, 2),
    );

  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <p className={EYEBROW}>CopyButton</p>
        <DemoCard className="space-y-5">
          <div className="flex flex-wrap items-center gap-4">
            <Segmented
              label={t("demo.data.chipFeedbackLabel")}
              onChange={setCopyFeedback}
              options={[
                { value: "toast", label: "toast" },
                { value: "swap", label: "swap" },
              ]}
              size="sm"
              value={copyFeedback}
            />
            <span className="text-xs text-ink-3">{t("demo.data.chipFeedbackHint")}</span>
          </div>

          <div className="grid items-start gap-5 lg:grid-cols-2">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-3 rounded-field border border-line bg-code-bg px-4 py-3 font-mono text-xs text-code-fg">
                <span className="flex min-w-0 items-center gap-2">
                  <Terminal aria-hidden="true" className="size-3.5 shrink-0" />
                  <code className="select-all truncate">{INSTALL_CMD}</code>
                </span>
                <CopyButton
                  feedback={copyFeedback}
                  label={t("demo.data.clickCopyAria")}
                  toastText={t("demo.data.clickToastText")}
                  value={INSTALL_CMD}
                  variant="pill"
                />
              </div>
              <p className="text-xs text-ink-3">{t("demo.data.clickCopyHint")}</p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-3 rounded-card border border-line bg-paper px-4 py-3">
                <div className="min-w-0">
                  <p className="font-mono text-xs text-ink-3">value = async () =&gt; Promise&lt;string&gt;</p>
                  <p className="mt-1 font-serif text-sm font-semibold text-ink">{t("demo.data.clickAsyncTitle")}</p>
                </div>
                <CopyButton
                  feedback={copyFeedback}
                  label={t("demo.data.clickAsyncAria")}
                  toastText={t("demo.data.clickToastText")}
                  value={asyncPayload}
                  variant="pill"
                />
              </div>
              <p className="text-xs text-ink-3">{t("demo.data.clickAsyncHint")}</p>
            </div>
          </div>
        </DemoCard>
      </section>

      <section className="space-y-4">
        <p className={EYEBROW}>CapChip · CapMoreButton</p>
        <DemoCard className="space-y-6">
          <DemoRow label={t("demo.data.capChipLabel")}>
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                {HEAD_TAGS.map((tag) => (
                  <span className={CHIP} key={tag}>
                    {tag}
                  </span>
                ))}
                <CapChip
                  className={CAP_CHIP_CLASS}
                  expanded={capExpanded}
                  hidden={hiddenTags}
                  onToggle={() => setCapExpanded((value) => !value)}
                  title={t("demo.data.capChipTitle")}
                />
                <Collapse className="w-full" open={capExpanded}>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    {EXTRA_TAGS.map((tag) => (
                      <span className={CHIP} key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </Collapse>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="font-mono text-xs text-ink-3">
                  expanded = {String(capExpanded)} · hidden = {hiddenTags}
                </p>
                <div className="flex items-center gap-2.5">
                  <Switch
                    checked={zeroHidden}
                    label={t("demo.data.capZeroLabel")}
                    onChange={(checked) => {
                      setZeroHidden(checked);
                      if (checked) setCapExpanded(false);
                    }}
                  />
                  <span className="text-xs text-ink-2">{t("demo.data.capZeroLabel")}</span>
                </div>
              </div>
            </div>
          </DemoRow>

          <DemoRow label={t("demo.data.moreButtonLabel")}>
            <div className="space-y-3">
              <ul className="space-y-2">
                {moreItems.slice(0, moreCap).map((item) => (
                  <li
                    className="rounded-field border border-line bg-surface px-3 py-2 text-sm text-ink-2"
                    key={item.id}
                  >
                    {item.label}
                  </li>
                ))}
              </ul>
              <Collapse open={moreExpanded}>
                <ul className="space-y-2 pt-2">
                  {moreItems.slice(moreCap).map((item) => (
                    <li
                      className="rounded-field border border-line bg-surface px-3 py-2 text-sm text-ink-2"
                      key={item.id}
                    >
                      {item.label}
                    </li>
                  ))}
                </ul>
              </Collapse>
              <div className="flex flex-wrap items-center gap-3">
                <CapMoreButton
                  expanded={moreExpanded}
                  hidden={moreHiddenCount}
                  labels={
                    customMoreLabels
                      ? { showLess: t("demo.data.moreCustomLess"), showMore: t("demo.data.moreCustomShow") }
                      : undefined
                  }
                  onToggle={() => setMoreExpanded((value) => !value)}
                  title={t("demo.data.moreButtonTitle")}
                />
                <Switch
                  checked={customMoreLabels}
                  label={t("demo.data.moreCustomLabelSwitch")}
                  onChange={setCustomMoreLabels}
                />
                <span className="text-xs text-ink-2">{t("demo.data.moreCustomLabelSwitch")}</span>
              </div>
              <p className="font-mono text-xs text-ink-3">
                visible = {moreExpanded ? moreItems.length : moreCap} / {moreItems.length} · hidden = {moreHiddenCount}
              </p>
            </div>
          </DemoRow>
        </DemoCard>
      </section>

      <section className="space-y-4">
        <p className={EYEBROW}>Snippet</p>
        <DemoCard className="space-y-5">
          <VariantGrid
            cols={2}
            items={[
              {
                caption: t("demo.data.snippetCapDefault"),
                node: (
                  <div className={cn(CARD, "w-full p-4 text-left")}>
                    <Snippet contentHtml={t("demo.data.snippetLongHtml")} />
                  </div>
                ),
              },
              {
                caption: t("demo.data.snippetCapCustom"),
                node: (
                  <div className={cn(CARD, "w-full p-4 text-left")}>
                    <Snippet
                      contentHtml={t("demo.data.snippetLongHtml")}
                      labels={{
                        collapse: t("demo.data.snippetCollapseCustom"),
                        expand: t("demo.data.snippetExpandCustom"),
                      }}
                      previewPx={40}
                      textClass="text-xs leading-5 text-ink-2"
                    />
                  </div>
                ),
              },
              {
                caption: t("demo.data.snippetCapReserve"),
                node: (
                  <div className={cn(CARD, "w-full p-4 text-left")}>
                    <Snippet contentHtml={t("demo.data.snippetShortHtml")} reserveSpace />
                  </div>
                ),
              },
              {
                caption: t("demo.data.snippetCapNoReserve"),
                node: (
                  <div className={cn(CARD, "w-full p-4 text-left")}>
                    <Snippet contentHtml={t("demo.data.snippetShortHtml")} reserveSpace={false} />
                  </div>
                ),
              },
            ]}
          />
          <p className="text-xs leading-relaxed text-ink-3">{t("demo.data.snippetLocaleNote")}</p>
        </DemoCard>
      </section>
    </div>
  );
}

export function TimePickerShowcaseDemo() {
  return (
    <DemoDoc data={timePickerDocData} examples={timePickerExamples} playground={<TimePickerShowcaseDemoContent />} />
  );
}

export function FormDialogShowcaseDemo() {
  return (
    <DemoDoc data={formDialogDocData} examples={formDialogExamples} playground={<FormDialogShowcaseDemoContent />} />
  );
}

export function ActionDockShowcaseDemo() {
  return (
    <DemoDoc data={actionDockDocData} examples={actionDockExamples} playground={<ActionDockShowcaseDemoContent />} />
  );
}

export function PanelHeaderShowcaseDemo() {
  return (
    <DemoDoc data={panelHeaderDocData} examples={panelHeaderExamples} playground={<PanelHeaderShowcaseDemoContent />} />
  );
}

export function ChipActionsShowcaseDemo() {
  return (
    <DemoDoc data={chipActionsDocData} examples={chipActionsExamples} playground={<ChipActionsShowcaseDemoContent />} />
  );
}
