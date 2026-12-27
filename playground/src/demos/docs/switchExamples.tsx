// JSX scenario examples for Switch documentation — imported ONLY by the lazy
// actions demo chunk. Examples never carry data-switch-state hooks (those stay
// exclusively on SwitchDemo's four-state matrix in Playground).

import { Button, Switch } from "@hezhijie0327/zjdesign";
import { useState } from "react";
import type { DemoDocExample } from "../../workbench/demoDocTypes.ts";

const ROW_CLASS = "flex items-center justify-between gap-4 rounded-field border border-line bg-surface p-3.5";
const ROW_TEXT_CLASS = "text-sm font-medium text-ink";
const ROW_SUB_CLASS = "mt-0.5 text-xs text-ink-3";
const GROUP_CELL_CLASS = "flex flex-col items-start gap-1.5 rounded-field border border-line p-3";

const WIFI_LABEL = "Wi-Fi auto-join";
const WIFI_DESC = "Connect automatically to saved networks";
const LOCK_LABEL = "Auto-lock workspace";
const LOCK_DESC = "Lock after five idle minutes";

function SettingRowsSpecimen() {
  const [wifi, setWifi] = useState(true);
  const [lock, setLock] = useState(false);
  return (
    <div className="space-y-3">
      <div className={ROW_CLASS}>
        <div>
          <p className={ROW_TEXT_CLASS}>{WIFI_LABEL}</p>
          <p className={ROW_SUB_CLASS}>{WIFI_DESC}</p>
        </div>
        <Switch checked={wifi} label={WIFI_LABEL} onChange={setWifi} />
      </div>
      <div className={ROW_CLASS}>
        <div>
          <p className={ROW_TEXT_CLASS}>{LOCK_LABEL}</p>
          <p className={ROW_SUB_CLASS}>{LOCK_DESC}</p>
        </div>
        <Switch checked={lock} label={LOCK_LABEL} onChange={setLock} />
      </div>
    </div>
  );
}

const SETTING_ROW_CODE = `import { Switch } from "@hezhijie0327/zjdesign";
import { useState } from "react";

export function SwitchSettingRow() {
  const [wifi, setWifi] = useState(true);
  const [lock, setLock] = useState(false);
  return (
    <div className="space-y-3">
      <div className="${ROW_CLASS}">
        <div>
          <p className="${ROW_TEXT_CLASS}">${WIFI_LABEL}</p>
          <p className="${ROW_SUB_CLASS}">${WIFI_DESC}</p>
        </div>
        <Switch checked={wifi} label="${WIFI_LABEL}" onChange={setWifi} />
      </div>
      <div className="${ROW_CLASS}">
        <div>
          <p className="${ROW_TEXT_CLASS}">${LOCK_LABEL}</p>
          <p className="${ROW_SUB_CLASS}">${LOCK_DESC}</p>
        </div>
        <Switch checked={lock} label="${LOCK_LABEL}" onChange={setLock} />
      </div>
    </div>
  );
}
`;

const STATE_CAPTIONS = {
  off: "Off (click to toggle)",
  on: "On (click to toggle)",
  disOff: "Disabled off",
  disOn: "Disabled on",
} as const;

function SwitchStatesSpecimen() {
  const [offVal, setOffVal] = useState(false);
  const [onVal, setOnVal] = useState(true);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className={GROUP_CELL_CLASS}>
        <Switch checked={offVal} label="Interactive off setting" onChange={setOffVal} />
        <span className="text-xs text-ink-3">{STATE_CAPTIONS.off}</span>
      </div>
      <div className={GROUP_CELL_CLASS}>
        <Switch checked={onVal} label="Interactive on setting" onChange={setOnVal} />
        <span className="text-xs text-ink-3">{STATE_CAPTIONS.on}</span>
      </div>
      <div className={GROUP_CELL_CLASS}>
        <Switch checked={false} disabled label="Disabled off setting" onChange={setOffVal} />
        <span className="text-xs text-ink-3">{STATE_CAPTIONS.disOff}</span>
      </div>
      <div className={GROUP_CELL_CLASS}>
        <Switch checked={true} disabled label="Disabled on setting" onChange={setOnVal} />
        <span className="text-xs text-ink-3">{STATE_CAPTIONS.disOn}</span>
      </div>
    </div>
  );
}

const SWITCH_STATES_CODE = `import { Switch } from "@hezhijie0327/zjdesign";
import { useState } from "react";

export function SwitchOnOffDisabled() {
  const [offVal, setOffVal] = useState(false);
  const [onVal, setOnVal] = useState(true);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="${GROUP_CELL_CLASS}">
        <Switch checked={offVal} label="Interactive off setting" onChange={setOffVal} />
        <span className="text-xs text-ink-3">${STATE_CAPTIONS.off}</span>
      </div>
      <div className="${GROUP_CELL_CLASS}">
        <Switch checked={onVal} label="Interactive on setting" onChange={setOnVal} />
        <span className="text-xs text-ink-3">${STATE_CAPTIONS.on}</span>
      </div>
      <div className="${GROUP_CELL_CLASS}">
        <Switch checked={false} disabled label="Disabled off setting" onChange={setOffVal} />
        <span className="text-xs text-ink-3">${STATE_CAPTIONS.disOff}</span>
      </div>
      <div className="${GROUP_CELL_CLASS}">
        <Switch checked={true} disabled label="Disabled on setting" onChange={setOnVal} />
        <span className="text-xs text-ink-3">${STATE_CAPTIONS.disOn}</span>
      </div>
    </div>
  );
}
`;

function SwitchApplySpecimen() {
  const [instant, setInstant] = useState(true);
  const [draft, setDraft] = useState(false);
  const [applied, setApplied] = useState(false);
  return (
    <div className="space-y-3">
      <div className={ROW_CLASS}>
        <div>
          <p className={ROW_TEXT_CLASS}>Instant preference</p>
          <p className={ROW_SUB_CLASS}>Saved immediately on toggle</p>
        </div>
        <Switch checked={instant} label="Instant preference" onChange={setInstant} />
      </div>
      <form
        className="space-y-3 rounded-field border border-line p-3"
        onSubmit={(event) => {
          event.preventDefault();
          setApplied(draft);
        }}
      >
        <div className="flex items-center justify-between gap-4">
          <p className={ROW_TEXT_CLASS}>Form draft digest</p>
          <Switch checked={draft} label="Form digest draft" onChange={setDraft} />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs text-ink-3">Applied state: {applied ? "on" : "off"}</span>
          <Button size="sm" type="submit" variant="outline">
            Save changes to digest
          </Button>
        </div>
      </form>
    </div>
  );
}

const SWITCH_APPLY_CODE = `import { Button, Switch } from "@hezhijie0327/zjdesign";
import { useState } from "react";

export function SwitchApplyGuidance() {
  const [instant, setInstant] = useState(true);
  const [draft, setDraft] = useState(false);
  const [applied, setApplied] = useState(false);
  return (
    <div className="space-y-3">
      <div className="${ROW_CLASS}">
        <div>
          <p className="${ROW_TEXT_CLASS}">Instant preference</p>
          <p className="${ROW_SUB_CLASS}">Saved immediately on toggle</p>
        </div>
        <Switch checked={instant} label="Instant preference" onChange={setInstant} />
      </div>
      <form
        className="space-y-3 rounded-field border border-line p-3"
        onSubmit={(event) => {
          event.preventDefault();
          setApplied(draft);
        }}
      >
        <div className="flex items-center justify-between gap-4">
          <p className="${ROW_TEXT_CLASS}">Form draft digest</p>
          <Switch checked={draft} label="Form digest draft" onChange={setDraft} />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs text-ink-3">Applied state: {applied ? "on" : "off"}</span>
          <Button size="sm" type="submit" variant="outline">
            Save changes to digest
          </Button>
        </div>
      </form>
    </div>
  );
}
`;

export const switchExamples: readonly DemoDocExample[] = [
  {
    id: "settings-row",
    filename: "SwitchSettingRow.tsx",
    titleKey: "demo.actions.switchDocExRowTitle",
    rationaleKey: "demo.actions.switchDocExRowWhy",
    code: SETTING_ROW_CODE,
    specimen: <SettingRowsSpecimen />,
  },
  {
    id: "on-off-disabled",
    filename: "SwitchOnOffDisabled.tsx",
    titleKey: "demo.actions.switchDocExStatesTitle",
    rationaleKey: "demo.actions.switchDocExStatesWhy",
    code: SWITCH_STATES_CODE,
    specimen: <SwitchStatesSpecimen />,
  },
  {
    id: "apply-guidance",
    filename: "SwitchApplyGuidance.tsx",
    titleKey: "demo.actions.switchDocExApplyTitle",
    rationaleKey: "demo.actions.switchDocExApplyWhy",
    code: SWITCH_APPLY_CODE,
    specimen: <SwitchApplySpecimen />,
  },
];
