// JSX scenario examples for virtual-input documentation — imported ONLY by
// the lazy virtual-input demo module (playground/src/demos/virtual-input.tsx).

import { K, Keycap } from "@hezhijie0327/zjdesign/keyboard";
import { Touchpad } from "@hezhijie0327/zjdesign/touchpad";
import { useState } from "react";
import type { DemoDocExample } from "../../workbench/demoDocTypes.ts";

const HELD_SAMPLE_KEYS = [
  K("Tab", "Tab", 1.5),
  K("KeyQ", "q", undefined, "Q"),
  K("KeyW", "w", undefined, "W"),
  K("KeyE", "e", undefined, "E"),
  K("ShiftLeft", "Shift", 2),
  K("Space", "", 5),
];

export const keycapExamples: readonly DemoDocExample[] = [
  {
    id: "keycap-live-pressed",
    titleKey: "demo.docsB.kcExHeldTitle",
    rationaleKey: "demo.docsB.kcExHeldWhy",
    filename: "KeycapLivePressedRow.tsx",
    code: `import { K, Keycap } from "@hezhijie0327/zjdesign/keyboard";
import { useState } from "react";

export function KeycapLivePressedRow() {
  const keys = [
    K("Tab", "Tab", 1.5),
    K("KeyQ", "q", undefined, "Q"),
    K("KeyW", "w", undefined, "W"),
    K("KeyE", "e", undefined, "E"),
    K("ShiftLeft", "Shift", 2),
    K("Space", "", 5),
  ];
  const [pressed, setPressed] = useState(() => new Set(["KeyW"]));
  const board = {
    capsOn: false,
    isMac: false,
    isMobile: false,
    onPress: (key: (typeof keys)[number]) => {
      setPressed((prev) => new Set(prev).add(key.code));
    },
    onRelease: (key: (typeof keys)[number]) => {
      setPressed((prev) => {
        const next = new Set(prev);
        next.delete(key.code);
        return next;
      });
    },
    pressed,
    upperActive: pressed.has("ShiftLeft"),
  };
  return (
    <div className="w-full max-w-full space-y-3">
      <div className="flex flex-wrap items-center gap-1.5">
        {keys.map((key) => (
          <Keycap board={board} k={key} key={key.code} />
        ))}
      </div>
      <p className="m-0 font-mono text-xs text-ink-3">
        pressed: {pressed.size > 0 ? [...pressed].sort().join(", ") : "none"}
      </p>
    </div>
  );
}
`,
    specimen: <KeycapLivePressedSpecimen />,
  },
  {
    id: "keycap-mac-caps",
    titleKey: "demo.docsB.kcExMacTitle",
    rationaleKey: "demo.docsB.kcExMacWhy",
    filename: "KeycapMacCapsSpecimen.tsx",
    code: `import { K, Keycap } from "@hezhijie0327/zjdesign/keyboard";

export function KeycapMacCapsSpecimen() {
  const board = {
    capsOn: true,
    isMac: true,
    isMobile: false,
    onPress: () => {},
    onRelease: () => {},
    pressed: new Set(["KeyA"]),
    upperActive: true,
  };
  const keys = [
    K("MetaLeft", "cmd", 1.4),
    K("AltLeft", "opt", 1.4),
    K("ShiftLeft", "shift", 2),
    K("CapsLock", "caps lock", 1.8),
    K("KeyA", "a", undefined, "A"),
    K("KeyS", "s", undefined, "S"),
  ];
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {keys.map((key) => (
        <Keycap board={board} k={key} key={key.code} />
      ))}
    </div>
  );
}
`,
    specimen: <KeycapMacCapsStaticSpecimen />,
  },
];

function KeycapLivePressedSpecimen() {
  const keys = HELD_SAMPLE_KEYS;
  const [pressed, setPressed] = useState(() => new Set(["KeyW"]));
  const board = {
    capsOn: false,
    isMac: false,
    isMobile: false,
    onPress: (key: (typeof keys)[number]) => {
      setPressed((prev) => new Set(prev).add(key.code));
    },
    onRelease: (key: (typeof keys)[number]) => {
      setPressed((prev) => {
        const next = new Set(prev);
        next.delete(key.code);
        return next;
      });
    },
    pressed,
    upperActive: pressed.has("ShiftLeft"),
  };
  return (
    <div className="w-full max-w-full space-y-3">
      <div className="flex flex-wrap items-center gap-1.5">
        {keys.map((key) => (
          <Keycap board={board} k={key} key={key.code} />
        ))}
      </div>
      <p className="m-0 font-mono text-xs text-ink-3">
        pressed: {pressed.size > 0 ? [...pressed].sort().join(", ") : "none"}
      </p>
    </div>
  );
}

function KeycapMacCapsStaticSpecimen() {
  const board = {
    capsOn: true,
    isMac: true,
    isMobile: false,
    onPress: () => {},
    onRelease: () => {},
    pressed: new Set(["KeyA"]),
    upperActive: true,
  };
  const keys = [
    K("MetaLeft", "cmd", 1.4),
    K("AltLeft", "opt", 1.4),
    K("ShiftLeft", "shift", 2),
    K("CapsLock", "caps lock", 1.8),
    K("KeyA", "a", undefined, "A"),
    K("KeyS", "s", undefined, "S"),
  ];
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {keys.map((key) => (
        <Keycap board={board} k={key} key={key.code} />
      ))}
    </div>
  );
}

export const touchpadExamples: readonly DemoDocExample[] = [
  {
    id: "touchpad-bare-log",
    titleKey: "demo.docsB.tpadExTitle",
    rationaleKey: "demo.docsB.tpadExWhy",
    filename: "VirtualInputTouchpadLog.tsx",
    code: `import { Touchpad } from "@hezhijie0327/zjdesign/touchpad";
import { useState } from "react";

export function VirtualInputTouchpadLog() {
  const [events, setEvents] = useState<string[]>([]);
  return (
    <div className="w-full max-w-md space-y-3">
      <Touchpad
        bare
        labels={{
          leftClick: "Example left click",
          rightClick: "Example right click",
          title: "Example bare touchpad",
        }}
        onMouse={(event) => setEvents((prev) => [JSON.stringify(event), ...prev].slice(0, 5))}
        wheelDirection={-1}
      />
      <pre className="m-0 h-24 overflow-auto rounded-field border border-line bg-surface p-2.5 font-mono text-xs text-ink-2">
        {events.join("\\n") || "Interact with the pad to log TouchpadEvent JSON"}
      </pre>
    </div>
  );
}
`,
    specimen: <TouchpadBareLogSpecimen />,
  },
];

function TouchpadBareLogSpecimen() {
  const [events, setEvents] = useState<string[]>([]);
  return (
    <div className="w-full max-w-md space-y-3">
      <Touchpad
        bare
        labels={{
          leftClick: "Example left click",
          rightClick: "Example right click",
          title: "Example bare touchpad",
        }}
        onMouse={(event) => setEvents((prev) => [JSON.stringify(event), ...prev].slice(0, 5))}
        wheelDirection={-1}
      />
      <pre className="m-0 h-24 overflow-auto rounded-field border border-line bg-surface p-2.5 font-mono text-xs text-ink-2">
        {events.join("\n") || "Interact with the pad to log TouchpadEvent JSON"}
      </pre>
    </div>
  );
}
