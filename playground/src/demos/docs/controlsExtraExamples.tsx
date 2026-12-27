// Curated JSX examples for controls-extra.tsx routes — imported ONLY by the
// lazy controls-extra.tsx demo module.

import {
  ActionDock,
  Badge,
  Button,
  CopyButton,
  Field,
  FormDialog,
  Input,
  PanelHeader,
  Switch,
  TimePicker,
} from "@hezhijie0327/zjdesign";
import { Bell, Hand, MousePointer2 } from "lucide-react";
import { useState } from "react";
import type { DemoDocExample } from "../../workbench/demoDocTypes.ts";

function TimePickerOffStepSpecimen() {
  const [value, setValue] = useState("09:07");
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <div className="space-y-1.5">
        <TimePicker label="Start time off-step" minuteStep={5} onValueChange={setValue} value={value} />
        <p className="font-mono text-xs text-ink-3">value = {value} (07 stays in minute list)</p>
      </div>
      <div className="space-y-1.5">
        <TimePicker defaultValue="14:45" label="Reminder time uncontrolled" minuteStep={15} />
        <p className="font-mono text-xs text-ink-3">defaultValue = &quot;14:45&quot; · minuteStep = 15</p>
      </div>
    </div>
  );
}

export const timePickerExamples: readonly DemoDocExample[] = [
  {
    id: "time-picker-off-step-controlled",
    titleKey: "demo.docsC.timeExOffStepTitle",
    rationaleKey: "demo.docsC.timeExOffStepWhy",
    filename: "TimePickerOffStepMinute.tsx",
    code: [
      'import { TimePicker } from "@hezhijie0327/zjdesign";',
      'import { useState } from "react";',
      "",
      "export function TimePickerOffStepMinute() {",
      '  const [value, setValue] = useState("09:07");',
      "",
      "  return (",
      '    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">',
      '      <div className="space-y-1.5">',
      '        <TimePicker label="Start time off-step" minuteStep={5} onValueChange={setValue} value={value} />',
      '        <p className="font-mono text-xs text-ink-3">value = {value} (07 stays in minute list)</p>',
      "      </div>",
      '      <div className="space-y-1.5">',
      '        <TimePicker defaultValue="14:45" label="Reminder time uncontrolled" minuteStep={15} />',
      '        <p className="font-mono text-xs text-ink-3">defaultValue = &quot;14:45&quot; · minuteStep = 15</p>',
      "      </div>",
      "    </div>",
      "  );",
      "}",
      "",
    ].join("\n"),
    specimen: <TimePickerOffStepSpecimen />,
  },
];

function ActionDockDisclosureSpecimen() {
  const [activeKey, setActiveKey] = useState<string | null>("cursor");
  const [notesOpen, setNotesOpen] = useState(false);
  return (
    <div className="space-y-3">
      <ActionDock
        activeKey={activeKey}
        items={[
          { key: "cursor", label: "Select", icon: <MousePointer2 /> },
          { key: "pan", label: "Pan", icon: <Hand /> },
          { key: "notes", label: "Notes", icon: <Bell />, expanded: notesOpen },
        ]}
        label="Canvas tool dock example"
        onSelect={(key) => {
          if (key === "notes") {
            setNotesOpen((value) => !value);
            setActiveKey("notes");
            return;
          }
          setNotesOpen(false);
          setActiveKey((current) => (current === key ? null : key));
        }}
      />
      {notesOpen ? (
        <p className="rounded-field border border-line bg-surface p-3 text-xs text-ink-2">
          Disclosure item sets item.expanded (aria-expanded) and omits aria-pressed; activeKey keeps visual tone synced.
        </p>
      ) : null}
    </div>
  );
}

export const actionDockExamples: readonly DemoDocExample[] = [
  {
    id: "action-dock-toggle-plus-disclosure",
    titleKey: "demo.docsC.dockExMixTitle",
    rationaleKey: "demo.docsC.dockExMixWhy",
    filename: "ActionDockToggleAndDisclosure.tsx",
    code: [
      'import { ActionDock } from "@hezhijie0327/zjdesign";',
      'import { Bell, Hand, MousePointer2 } from "lucide-react";',
      'import { useState } from "react";',
      "",
      "export function ActionDockToggleAndDisclosure() {",
      '  const [activeKey, setActiveKey] = useState<string | null>("cursor");',
      "  const [notesOpen, setNotesOpen] = useState(false);",
      "",
      "  return (",
      '    <div className="space-y-3">',
      "      <ActionDock",
      "        activeKey={activeKey}",
      "        items={[",
      '          { key: "cursor", label: "Select", icon: <MousePointer2 /> },',
      '          { key: "pan", label: "Pan", icon: <Hand /> },',
      '          { key: "notes", label: "Notes", icon: <Bell />, expanded: notesOpen },',
      "        ]}",
      '        label="Canvas tool dock example"',
      "        onSelect={(key) => {",
      '          if (key === "notes") {',
      "            setNotesOpen((value) => !value);",
      '            setActiveKey("notes");',
      "            return;",
      "          }",
      "          setNotesOpen(false);",
      "          setActiveKey((current) => (current === key ? null : key));",
      "        }}",
      "      />",
      "      {notesOpen ? (",
      '        <p className="rounded-field border border-line bg-surface p-3 text-xs text-ink-2">',
      "          Disclosure item sets item.expanded (aria-expanded) and omits aria-pressed; activeKey keeps visual tone synced.",
      "        </p>",
      "      ) : null}",
      "    </div>",
      "  );",
      "}",
      "",
    ].join("\n"),
    specimen: <ActionDockDisclosureSpecimen />,
  },
];

function FormDialogBusySpecimen() {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-3">
        <Button onClick={() => setOpen(true)} variant="primary">
          Open release form dialog
        </Button>
        <span className="font-mono text-xs text-ink-3">{submitted ? "onSubmit fired" : "not submitted yet"}</span>
      </div>
      <FormDialog
        busy={busy}
        cancelLabel="Cancel release"
        description="Submit locks while busy; fields, Cancel, Escape and scrim stay live unless the host gates them."
        onCancel={() => setOpen(false)}
        onSubmit={() => {
          setBusy(false);
          setSubmitted(true);
          setOpen(false);
        }}
        open={open}
        submitLabel="Save release"
        title="Edit release metadata"
      >
        <Field label="Release title">
          <Input aria-label="Release title input" defaultValue="Paper optics 0.13" />
        </Field>
        <Switch checked={busy} label="Simulate busy submit" onChange={setBusy} />
      </FormDialog>
    </div>
  );
}

export const formDialogExamples: readonly DemoDocExample[] = [
  {
    id: "form-dialog-busy-scope",
    titleKey: "demo.docsC.formExBusyTitle",
    rationaleKey: "demo.docsC.formExBusyWhy",
    filename: "FormDialogBusyScope.tsx",
    code: [
      'import { Button, Field, FormDialog, Input, Switch } from "@hezhijie0327/zjdesign";',
      'import { useState } from "react";',
      "",
      "export function FormDialogBusyScope() {",
      "  const [open, setOpen] = useState(false);",
      "  const [busy, setBusy] = useState(false);",
      "  const [submitted, setSubmitted] = useState(false);",
      "",
      "  return (",
      '    <div className="space-y-3">',
      '      <div className="flex flex-wrap items-center gap-3">',
      '        <Button onClick={() => setOpen(true)} variant="primary">Open release form dialog</Button>',
      '        <span className="font-mono text-xs text-ink-3">{submitted ? "onSubmit fired" : "not submitted yet"}</span>',
      "      </div>",
      "      <FormDialog",
      "        busy={busy}",
      '        cancelLabel="Cancel release"',
      '        description="Submit locks while busy; fields, Cancel, Escape and scrim stay live unless the host gates them."',
      "        onCancel={() => setOpen(false)}",
      "        onSubmit={() => {",
      "          setBusy(false);",
      "          setSubmitted(true);",
      "          setOpen(false);",
      "        }}",
      "        open={open}",
      '        submitLabel="Save release"',
      '        title="Edit release metadata"',
      "      >",
      '        <Field label="Release title">',
      '          <Input aria-label="Release title input" defaultValue="Paper optics 0.13" />',
      "        </Field>",
      '        <Switch checked={busy} label="Simulate busy submit" onChange={setBusy} />',
      "      </FormDialog>",
      "    </div>",
      "  );",
      "}",
      "",
    ].join("\n"),
    specimen: <FormDialogBusySpecimen />,
  },
];

export const panelHeaderExamples: readonly DemoDocExample[] = [
  {
    id: "panel-header-slots-close",
    titleKey: "demo.docsC.panelExSlotsTitle",
    rationaleKey: "demo.docsC.panelExSlotsWhy",
    filename: "PanelHeaderSlotsAndClose.tsx",
    code: [
      'import { Badge, PanelHeader } from "@hezhijie0327/zjdesign";',
      "",
      "export function PanelHeaderSlotsAndClose() {",
      "  return (",
      '    <div className="overflow-hidden rounded-card border border-line bg-surface">',
      "      <PanelHeader",
      '        actions={<Badge tone="ok" variant="soft">Live</Badge>}',
      '        closeLabel="Dismiss review queue"',
      '        eyebrow="Workspace"',
      '        leading={<Badge tone="accent" variant="soft">12</Badge>}',
      "        onClose={() => {}}",
      '        subtitle="12 items waiting for approval"',
      '        title="Review queue"',
      "      />",
      '      <p className="p-4 text-xs text-ink-3">data-dialog-close lets an enclosing dialog focus this X on open.</p>',
      "    </div>",
      "  );",
      "}",
      "",
    ].join("\n"),
    specimen: (
      <div className="overflow-hidden rounded-card border border-line bg-surface">
        <PanelHeader
          actions={
            <Badge tone="ok" variant="soft">
              Live
            </Badge>
          }
          closeLabel="Dismiss review queue"
          eyebrow="Workspace"
          leading={
            <Badge tone="accent" variant="soft">
              12
            </Badge>
          }
          onClose={() => {}}
          subtitle="12 items waiting for approval"
          title="Review queue"
        />
        <p className="p-4 text-xs text-ink-3">data-dialog-close lets an enclosing dialog focus this X on open.</p>
      </div>
    ),
  },
];

export const chipActionsExamples: readonly DemoDocExample[] = [
  {
    id: "copy-button-pill-feedback-modes",
    titleKey: "demo.docsC.chipExCopyTitle",
    rationaleKey: "demo.docsC.chipExCopyWhy",
    filename: "CopyButtonPillFeedbackModes.tsx",
    code: [
      'import { CopyButton } from "@hezhijie0327/zjdesign";',
      "",
      "export function CopyButtonPillFeedbackModes() {",
      "  return (",
      '    <div className="flex flex-wrap items-center gap-4">',
      "      <CopyButton",
      '        copiedLabel="Install command copied"',
      '        feedback="swap"',
      '        label="Copy install command"',
      '        value="pnpm add @hezhijie0327/zjdesign"',
      '        variant="pill"',
      "      />",
      "      <CopyButton",
      '        feedback="toast"',
      '        label="Copy async token"',
      '        toastText="Async token copied"',
      '        value={() => Promise.resolve("async-token-42")}',
      '        variant="pill"',
      "      />",
      "    </div>",
      "  );",
      "}",
      "",
    ].join("\n"),
    specimen: (
      <div className="flex flex-wrap items-center gap-4">
        <CopyButton
          copiedLabel="Install command copied"
          feedback="swap"
          label="Copy install command"
          value="pnpm add @hezhijie0327/zjdesign"
          variant="pill"
        />
        <CopyButton
          feedback="toast"
          label="Copy async token"
          toastText="Async token copied"
          value={() => Promise.resolve("async-token-42")}
          variant="pill"
        />
      </div>
    ),
  },
];
