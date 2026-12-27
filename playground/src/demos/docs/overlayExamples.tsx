// Curated JSX examples for overlay.tsx routes — imported ONLY by the lazy
// overlay.tsx demo module (never by pure DocData modules or the app shell).

import {
  Alert,
  Button,
  ClampReveal,
  Collapse,
  ConfirmDialog,
  Drawer,
  IconButton,
  LightboxRoot,
  MobileMenu,
  Modal,
  PasswordSignInDialog,
  Popover,
  StatusChip,
  StatusRow,
  toast,
} from "@hezhijie0327/zjdesign";
import { Menu } from "lucide-react";
import { useRef, useState } from "react";
import type { DemoDocExample } from "../../workbench/demoDocTypes.ts";

function ModalBlockingSpecimen() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)} variant="primary">
        Review blocking gate
      </Button>
      <Modal dismissible={false} label="Blocking deployment gate" onClose={() => setOpen(false)} open={open} showClose>
        <div className="p-6">
          <h3 className="font-serif text-lg font-semibold text-ink">Deploy window locked</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-2">
            Escape and scrim are swallowed; dismissible=false also hides the header X even though showClose is set.
          </p>
          <div className="mt-5 flex justify-end">
            <Button onClick={() => setOpen(false)} variant="primary">
              Acknowledge and close
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}

function ModalCloseSpecimen() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)} variant="outline">
        Open inspector notes
      </Button>
      <Modal
        className="max-w-xl"
        closeLabel="Close release notes"
        label="Release inspector notes"
        onClose={() => setOpen(false)}
        open={open}
        showClose
      >
        <div className="space-y-3 p-6">
          <h3 className="font-serif text-lg font-semibold text-ink">Inspector notes</h3>
          <p className="text-sm leading-relaxed text-ink-2">
            The close IconButton lives outside the inner overflow-y-auto wrapper, so long body copy scrolls under a
            fixed corner action.
          </p>
          <p className="text-xs text-ink-3">Initial focus lands on this data-dialog-close button.</p>
        </div>
      </Modal>
    </>
  );
}

export const modalExamples: readonly DemoDocExample[] = [
  {
    id: "modal-blocking-explicit-action",
    titleKey: "demo.docsC.modalExBlockTitle",
    rationaleKey: "demo.docsC.modalExBlockWhy",
    filename: "ModalBlockingAction.tsx",
    code: [
      'import { Button, Modal } from "@hezhijie0327/zjdesign";',
      'import { useState } from "react";',
      "",
      "export function ModalBlockingAction() {",
      "  const [open, setOpen] = useState(false);",
      "",
      "  return (",
      "    <>",
      '      <Button onClick={() => setOpen(true)} variant="primary">Review blocking gate</Button>',
      "      <Modal",
      "        dismissible={false}",
      '        label="Blocking deployment gate"',
      "        onClose={() => setOpen(false)}",
      "        open={open}",
      "        showClose",
      "      >",
      '        <div className="p-6">',
      '          <h3 className="font-serif text-lg font-semibold text-ink">Deploy window locked</h3>',
      '          <p className="mt-2 text-sm leading-relaxed text-ink-2">',
      "            Escape and scrim are swallowed; dismissible=false also hides the header X even though showClose is set.",
      "          </p>",
      '          <div className="mt-5 flex justify-end">',
      '            <Button onClick={() => setOpen(false)} variant="primary">Acknowledge and close</Button>',
      "          </div>",
      "        </div>",
      "      </Modal>",
      "    </>",
      "  );",
      "}",
      "",
    ].join("\n"),
    specimen: <ModalBlockingSpecimen />,
  },
  {
    id: "modal-close-outside-scroll",
    titleKey: "demo.docsC.modalExCloseTitle",
    rationaleKey: "demo.docsC.modalExCloseWhy",
    filename: "ModalCloseAffordance.tsx",
    code: [
      'import { Button, Modal } from "@hezhijie0327/zjdesign";',
      'import { useState } from "react";',
      "",
      "export function ModalCloseAffordance() {",
      "  const [open, setOpen] = useState(false);",
      "",
      "  return (",
      "    <>",
      '      <Button onClick={() => setOpen(true)} variant="outline">Open inspector notes</Button>',
      "      <Modal",
      '        className="max-w-xl"',
      '        closeLabel="Close release notes"',
      '        label="Release inspector notes"',
      "        onClose={() => setOpen(false)}",
      "        open={open}",
      "        showClose",
      "      >",
      '        <div className="space-y-3 p-6">',
      '          <h3 className="font-serif text-lg font-semibold text-ink">Inspector notes</h3>',
      '          <p className="text-sm leading-relaxed text-ink-2">',
      "            The close IconButton lives outside the inner overflow-y-auto wrapper, so long body copy scrolls under a fixed corner action.",
      "          </p>",
      '          <p className="text-xs text-ink-3">Initial focus lands on this data-dialog-close button.</p>',
      "        </div>",
      "      </Modal>",
      "    </>",
      "  );",
      "}",
      "",
    ].join("\n"),
    specimen: <ModalCloseSpecimen />,
  },
];

function DrawerPresenceSpecimen() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)} variant="outline">
        Open audit trail drawer
      </Button>
      <Drawer label="Workspace audit trail" onClose={() => setOpen(false)} open={open} title="Audit trail">
        <p className="text-sm leading-relaxed text-ink-2">
          With open passed, Drawer owns useExitPresence(open) and plays slide-out before unmounting itself.
        </p>
        <ul className="mt-4 space-y-2 text-sm text-ink">
          <li className="rounded-field border border-line bg-surface px-3 py-2">09:12 · Tokens synced</li>
          <li className="rounded-field border border-line bg-surface px-3 py-2">09:18 · Review approved</li>
        </ul>
        <Button className="mt-5" onClick={() => setOpen(false)} variant="outline">
          Close audit trail
        </Button>
      </Drawer>
    </>
  );
}

function DrawerNonDismissibleSpecimen() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)} variant="outline">
        Open pinned filter drawer
      </Button>
      <Drawer
        className="max-w-md"
        dismissible={false}
        label="Pinned filter rail"
        onClose={() => setOpen(false)}
        open={open}
        title="Filter rail"
      >
        <p className="text-sm leading-relaxed text-ink-2">
          dismissible=false blocks Escape and scrim clicks, but the header X still renders and calls onClose.
        </p>
        <Button className="mt-5" onClick={() => setOpen(false)} variant="primary">
          Apply and close filters
        </Button>
      </Drawer>
    </>
  );
}

export const drawerExamples: readonly DemoDocExample[] = [
  {
    id: "drawer-controlled-presence",
    titleKey: "demo.docsC.drawerExOpenTitle",
    rationaleKey: "demo.docsC.drawerExOpenWhy",
    filename: "DrawerControlledPresence.tsx",
    code: [
      'import { Button, Drawer } from "@hezhijie0327/zjdesign";',
      'import { useState } from "react";',
      "",
      "export function DrawerControlledPresence() {",
      "  const [open, setOpen] = useState(false);",
      "",
      "  return (",
      "    <>",
      '      <Button onClick={() => setOpen(true)} variant="outline">Open audit trail drawer</Button>',
      '      <Drawer label="Workspace audit trail" onClose={() => setOpen(false)} open={open} title="Audit trail">',
      '        <p className="text-sm leading-relaxed text-ink-2">',
      "          With open passed, Drawer owns useExitPresence(open) and plays slide-out before unmounting itself.",
      "        </p>",
      '        <ul className="mt-4 space-y-2 text-sm text-ink">',
      '          <li className="rounded-field border border-line bg-surface px-3 py-2">09:12 · Tokens synced</li>',
      '          <li className="rounded-field border border-line bg-surface px-3 py-2">09:18 · Review approved</li>',
      "        </ul>",
      '        <Button className="mt-5" onClick={() => setOpen(false)} variant="outline">Close audit trail</Button>',
      "      </Drawer>",
      "    </>",
      "  );",
      "}",
      "",
    ].join("\n"),
    specimen: <DrawerPresenceSpecimen />,
  },
  {
    id: "drawer-non-dismissible-header-x",
    titleKey: "demo.docsC.drawerExDisTitle",
    rationaleKey: "demo.docsC.drawerExDisWhy",
    filename: "DrawerNonDismissibleHeaderClose.tsx",
    code: [
      'import { Button, Drawer } from "@hezhijie0327/zjdesign";',
      'import { useState } from "react";',
      "",
      "export function DrawerNonDismissibleHeaderClose() {",
      "  const [open, setOpen] = useState(false);",
      "",
      "  return (",
      "    <>",
      '      <Button onClick={() => setOpen(true)} variant="outline">Open pinned filter drawer</Button>',
      "      <Drawer",
      '        className="max-w-md"',
      "        dismissible={false}",
      '        label="Pinned filter rail"',
      "        onClose={() => setOpen(false)}",
      "        open={open}",
      '        title="Filter rail"',
      "      >",
      '        <p className="text-sm leading-relaxed text-ink-2">',
      "          dismissible=false blocks Escape and scrim clicks, but the header X still renders and calls onClose.",
      "        </p>",
      '        <Button className="mt-5" onClick={() => setOpen(false)} variant="primary">Apply and close filters</Button>',
      "      </Drawer>",
      "    </>",
      "  );",
      "}",
      "",
    ].join("\n"),
    specimen: <DrawerNonDismissibleSpecimen />,
  },
];

function PopoverMenuSpecimen() {
  const [open, setOpen] = useState(false);
  const anchorRef = useRef<HTMLButtonElement | null>(null);
  return (
    <div className="inline-block">
      <Button
        aria-controls="docs-c-format-menu"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        ref={anchorRef}
        variant="outline"
      >
        Open format menu
      </Button>
      <Popover
        align="start"
        anchorRef={anchorRef}
        id="docs-c-format-menu"
        onClose={() => setOpen(false)}
        open={open}
        side="bottom"
      >
        <div className="flex flex-col">
          {["Plain text", "Markdown", "Rich HTML"].map((item) => (
            <Button
              className="justify-start rounded-field px-2.5 py-1.5 text-control"
              key={item}
              onClick={() => setOpen(false)}
              variant="ghost"
            >
              {item}
            </Button>
          ))}
        </div>
      </Popover>
    </div>
  );
}

function PopoverSettingsSpecimen() {
  const [open, setOpen] = useState(false);
  const anchorRef = useRef<HTMLButtonElement | null>(null);
  return (
    <div className="inline-block">
      <Button
        aria-controls="docs-c-settings-popover"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        ref={anchorRef}
        variant="outline"
      >
        Open display settings
      </Button>
      <Popover
        align="end"
        anchorRef={anchorRef}
        className="w-72"
        id="docs-c-settings-popover"
        onClose={() => setOpen(false)}
        open={open}
        role="dialog"
        title="Display settings"
      >
        <div className="p-4 text-sm text-ink-2">
          <p>Titled popovers use opaque bg-surface paper-optics and mount a PanelHeader with its own close button.</p>
        </div>
      </Popover>
    </div>
  );
}

export const popoverExamples: readonly DemoDocExample[] = [
  {
    id: "popover-anchor-menu",
    titleKey: "demo.docsC.popExMenuTitle",
    rationaleKey: "demo.docsC.popExMenuWhy",
    filename: "PopoverAnchorMenu.tsx",
    code: [
      'import { Button, Popover } from "@hezhijie0327/zjdesign";',
      'import { useRef, useState } from "react";',
      "",
      "export function PopoverAnchorMenu() {",
      "  const [open, setOpen] = useState(false);",
      "  const anchorRef = useRef<HTMLButtonElement | null>(null);",
      "",
      "  return (",
      '    <div className="inline-block">',
      "      <Button",
      '        aria-controls="docs-c-format-menu"',
      "        aria-expanded={open}",
      "        onClick={() => setOpen((value) => !value)}",
      "        ref={anchorRef}",
      '        variant="outline"',
      "      >",
      "        Open format menu",
      "      </Button>",
      "      <Popover",
      '        align="start"',
      "        anchorRef={anchorRef}",
      '        id="docs-c-format-menu"',
      "        onClose={() => setOpen(false)}",
      "        open={open}",
      '        side="bottom"',
      "      >",
      '        <div className="flex flex-col">',
      '          {["Plain text", "Markdown", "Rich HTML"].map((item) => (',
      "            <Button",
      '              className="justify-start rounded-field px-2.5 py-1.5 text-control"',
      "              key={item}",
      "              onClick={() => setOpen(false)}",
      '              variant="ghost"',
      "            >",
      "              {item}",
      "            </Button>",
      "          ))}",
      "        </div>",
      "      </Popover>",
      "    </div>",
      "  );",
      "}",
      "",
    ].join("\n"),
    specimen: <PopoverMenuSpecimen />,
  },
  {
    id: "popover-titled-dialog",
    titleKey: "demo.docsC.popExTitleTitle",
    rationaleKey: "demo.docsC.popExTitleWhy",
    filename: "PopoverTitledSettings.tsx",
    code: [
      'import { Button, Popover } from "@hezhijie0327/zjdesign";',
      'import { useRef, useState } from "react";',
      "",
      "export function PopoverTitledSettings() {",
      "  const [open, setOpen] = useState(false);",
      "  const anchorRef = useRef<HTMLButtonElement | null>(null);",
      "",
      "  return (",
      '    <div className="inline-block">',
      "      <Button",
      '        aria-controls="docs-c-settings-popover"',
      "        aria-expanded={open}",
      "        onClick={() => setOpen((value) => !value)}",
      "        ref={anchorRef}",
      '        variant="outline"',
      "      >",
      "        Open display settings",
      "      </Button>",
      "      <Popover",
      '        align="end"',
      "        anchorRef={anchorRef}",
      '        className="w-72"',
      '        id="docs-c-settings-popover"',
      "        onClose={() => setOpen(false)}",
      "        open={open}",
      '        role="dialog"',
      '        title="Display settings"',
      "      >",
      '        <div className="p-4 text-sm text-ink-2">',
      "          <p>Titled popovers use opaque bg-surface paper-optics and mount a PanelHeader with its own close button.</p>",
      "        </div>",
      "      </Popover>",
      "    </div>",
      "  );",
      "}",
      "",
    ].join("\n"),
    specimen: <PopoverSettingsSpecimen />,
  },
];

function ConfirmNeutralSpecimen() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)} variant="outline">
        Open archive confirmation
      </Button>
      <ConfirmDialog
        cancelLabel="Keep active"
        confirmLabel="Archive project"
        danger={false}
        message="Archive the Q4 paper audit? Members can still read archived snapshots."
        onCancel={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
        open={open}
        title="Archive this project?"
      />
    </>
  );
}

function ConfirmDangerSpecimen() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)} variant="outline">
        Open draft deletion confirmation
      </Button>
      <ConfirmDialog
        cancelLabel="Keep draft"
        confirmLabel="Delete draft"
        message="This permanently removes the unpublished draft and its attachment index."
        onCancel={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
        open={open}
        title="Delete unpublished draft?"
      />
    </>
  );
}

export const confirmExamples: readonly DemoDocExample[] = [
  {
    id: "confirm-danger-false-primary",
    titleKey: "demo.docsC.confirmExNeutralTitle",
    rationaleKey: "demo.docsC.confirmExNeutralWhy",
    filename: "ConfirmDialogNeutralPrimary.tsx",
    code: [
      'import { Button, ConfirmDialog } from "@hezhijie0327/zjdesign";',
      'import { useState } from "react";',
      "",
      "export function ConfirmDialogNeutralPrimary() {",
      "  const [open, setOpen] = useState(false);",
      "",
      "  return (",
      "    <>",
      '      <Button onClick={() => setOpen(true)} variant="outline">Open archive confirmation</Button>',
      "      <ConfirmDialog",
      '        cancelLabel="Keep active"',
      '        confirmLabel="Archive project"',
      "        danger={false}",
      '        message="Archive the Q4 paper audit? Members can still read archived snapshots."',
      "        onCancel={() => setOpen(false)}",
      "        onConfirm={() => setOpen(false)}",
      "        open={open}",
      '        title="Archive this project?"',
      "      />",
      "    </>",
      "  );",
      "}",
      "",
    ].join("\n"),
    specimen: <ConfirmNeutralSpecimen />,
  },
  {
    id: "confirm-danger-default-soft",
    titleKey: "demo.docsC.confirmExDangerTitle",
    rationaleKey: "demo.docsC.confirmExDangerWhy",
    filename: "ConfirmDialogDestructiveSoft.tsx",
    code: [
      'import { Button, ConfirmDialog } from "@hezhijie0327/zjdesign";',
      'import { useState } from "react";',
      "",
      "export function ConfirmDialogDestructiveSoft() {",
      "  const [open, setOpen] = useState(false);",
      "",
      "  return (",
      "    <>",
      '      <Button onClick={() => setOpen(true)} variant="outline">Open draft deletion confirmation</Button>',
      "      <ConfirmDialog",
      '        cancelLabel="Keep draft"',
      '        confirmLabel="Delete draft"',
      '        message="This permanently removes the unpublished draft and its attachment index."',
      "        onCancel={() => setOpen(false)}",
      "        onConfirm={() => setOpen(false)}",
      "        open={open}",
      '        title="Delete unpublished draft?"',
      "      />",
      "    </>",
      "  );",
      "}",
      "",
    ].join("\n"),
    specimen: <ConfirmDangerSpecimen />,
  },
];

function PasswordGateSpecimen() {
  const [open, setOpen] = useState(false);
  const [failed, setFailed] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)} variant="outline">
        Open workspace password sign-in
      </Button>
      <PasswordSignInDialog
        brand="ZJStudio"
        description="Use a workspace password of at least 4 characters for this local demo."
        failedLabel={failed ? "Password needs at least 4 characters." : undefined}
        onClose={() => setOpen(false)}
        onSubmit={async (_username, password) => {
          if (password.length < 4) {
            setFailed(true);
            return;
          }
          setFailed(false);
          setOpen(false);
        }}
        open={open}
        passwordLabel="Workspace password"
        requiredLabel="Credentials stay local to this browser demo."
        submitLabel="Continue to workspace"
        title="Workspace sign-in"
        usernameLabel="Workspace handle"
      />
    </>
  );
}

export const signInExamples: readonly DemoDocExample[] = [
  {
    id: "password-gate-async-submit",
    titleKey: "demo.docsC.signExPassTitle",
    rationaleKey: "demo.docsC.signExPassWhy",
    filename: "PasswordSignInGateSubmit.tsx",
    code: [
      'import { Button, PasswordSignInDialog } from "@hezhijie0327/zjdesign";',
      'import { useState } from "react";',
      "",
      "export function PasswordSignInGateSubmit() {",
      "  const [open, setOpen] = useState(false);",
      "  const [failed, setFailed] = useState(false);",
      "",
      "  return (",
      "    <>",
      '      <Button onClick={() => setOpen(true)} variant="outline">Open workspace password sign-in</Button>',
      "      <PasswordSignInDialog",
      '        brand="ZJStudio"',
      '        description="Use a workspace password of at least 4 characters for this local demo."',
      '        failedLabel={failed ? "Password needs at least 4 characters." : undefined}',
      "        onClose={() => setOpen(false)}",
      "        onSubmit={async (_username, password) => {",
      "          if (password.length < 4) {",
      "            setFailed(true);",
      "            return;",
      "          }",
      "          setFailed(false);",
      "          setOpen(false);",
      "        }}",
      "        open={open}",
      '        passwordLabel="Workspace password"',
      '        requiredLabel="Credentials stay local to this browser demo."',
      '        submitLabel="Continue to workspace"',
      '        title="Workspace sign-in"',
      '        usernameLabel="Workspace handle"',
      "      />",
      "    </>",
      "  );",
      "}",
      "",
    ].join("\n"),
    specimen: <PasswordGateSpecimen />,
  },
];

export const alertExamples: readonly DemoDocExample[] = [
  {
    id: "alert-title-only-actions",
    titleKey: "demo.docsC.alertExTitleOnlyTitle",
    rationaleKey: "demo.docsC.alertExTitleOnlyWhy",
    filename: "AlertTitleOnlyActions.tsx",
    code: [
      'import { Alert, Button } from "@hezhijie0327/zjdesign";',
      "",
      "export function AlertTitleOnlyActions() {",
      "  return (",
      '    <div className="space-y-3">',
      "      <Alert",
      "        actions={",
      '          <Button size="sm" variant="outline">Review limits</Button>',
      "        }",
      '        title="Daily sync quota reaches 92% at 18:00 UTC — adjust the schedule or raise the plan limit."',
      '        tone="warning"',
      "      />",
      "      <Alert",
      "        actions={",
      '          <Button size="sm" variant="ghost">Open run log</Button>',
      "        }",
      '        title="All four workspace indexes finished rebuilding without errors."',
      '        tone="ok"',
      "      />",
      "    </div>",
      "  );",
      "}",
      "",
    ].join("\n"),
    specimen: (
      <div className="space-y-3">
        <Alert
          actions={
            <Button size="sm" variant="outline">
              Review limits
            </Button>
          }
          title="Daily sync quota reaches 92% at 18:00 UTC — adjust the schedule or raise the plan limit."
          tone="warning"
        />
        <Alert
          actions={
            <Button size="sm" variant="ghost">
              Open run log
            </Button>
          }
          title="All four workspace indexes finished rebuilding without errors."
          tone="ok"
        />
      </div>
    ),
  },
];

export const toastExamples: readonly DemoDocExample[] = [
  {
    id: "toast-four-tones",
    titleKey: "demo.docsC.toastExTonesTitle",
    rationaleKey: "demo.docsC.toastExTonesWhy",
    filename: "ToastToneTriggers.tsx",
    code: [
      'import { Button, toast } from "@hezhijie0327/zjdesign";',
      "",
      "// Mount <Toaster /> once at the app root (the playground already mounts it globally).",
      "export function ToastToneTriggers() {",
      "  return (",
      '    <div className="flex flex-wrap gap-2">',
      '      <Button onClick={() => toast("Draft synced to workspace")} variant="outline">Default ok toast</Button>',
      '      <Button onClick={() => toast("Index rebuilt in background", "accent")} variant="outline">Accent tone</Button>',
      '      <Button onClick={() => toast("Quota at 92% of daily limit", "warning")} variant="outline">Warning (6s)</Button>',
      '      <Button onClick={() => toast("Export failed — retry available", "danger")} variant="outline">Danger (6s)</Button>',
      "    </div>",
      "  );",
      "}",
      "",
    ].join("\n"),
    specimen: (
      <div className="flex flex-wrap gap-2">
        <Button onClick={() => toast("Draft synced to workspace")} variant="outline">
          Default ok toast
        </Button>
        <Button onClick={() => toast("Index rebuilt in background", "accent")} variant="outline">
          Accent tone
        </Button>
        <Button onClick={() => toast("Quota at 92% of daily limit", "warning")} variant="outline">
          Warning (6s)
        </Button>
        <Button onClick={() => toast("Export failed — retry available", "danger")} variant="outline">
          Danger (6s)
        </Button>
      </div>
    ),
  },
];

function CollapseUnmountSpecimen() {
  const [open, setOpen] = useState(false);
  return (
    <div className="space-y-3">
      <Button aria-expanded={open} onClick={() => setOpen((value) => !value)} variant="outline">
        Toggle collapsible notes
      </Button>
      <Collapse open={open} unmountAfterHide>
        <div className="space-y-2 rounded-field border border-line bg-surface p-4 text-sm text-ink-2">
          <p>Folded with a 243ms dur-base track; after the fold finishes this subtree unmounts from React.</p>
          <p>
            Re-opening mounts a fresh subtree immediately (the double-rAF reveal only runs when animateOnMount is true).
          </p>
        </div>
      </Collapse>
    </div>
  );
}

export const collapseExamples: readonly DemoDocExample[] = [
  {
    id: "collapse-unmount-after-hide",
    titleKey: "demo.docsC.collapseExUnmountTitle",
    rationaleKey: "demo.docsC.collapseExUnmountWhy",
    filename: "CollapseUnmountAfterHide.tsx",
    code: [
      'import { Button, Collapse } from "@hezhijie0327/zjdesign";',
      'import { useState } from "react";',
      "",
      "export function CollapseUnmountAfterHide() {",
      "  const [open, setOpen] = useState(false);",
      "",
      "  return (",
      '    <div className="space-y-3">',
      '      <Button aria-expanded={open} onClick={() => setOpen((value) => !value)} variant="outline">',
      "        Toggle collapsible notes",
      "      </Button>",
      "      <Collapse open={open} unmountAfterHide>",
      '        <div className="space-y-2 rounded-field border border-line bg-surface p-4 text-sm text-ink-2">',
      "          <p>Folded with a 243ms dur-base track; after the fold finishes this subtree unmounts from React.</p>",
      "          <p>Re-opening mounts a fresh subtree immediately (the double-rAF reveal only runs when animateOnMount is true).</p>",
      "        </div>",
      "      </Collapse>",
      "    </div>",
      "  );",
      "}",
      "",
    ].join("\n"),
    specimen: <CollapseUnmountSpecimen />,
  },
];

export const clampRevealExamples: readonly DemoDocExample[] = [
  {
    id: "clamp-reveal-page-ground",
    titleKey: "demo.docsC.clampExGroundTitle",
    rationaleKey: "demo.docsC.clampExGroundWhy",
    filename: "ClampRevealPageGround.tsx",
    code: [
      'import { ClampReveal } from "@hezhijie0327/zjdesign";',
      "",
      "export function ClampRevealPageGround() {",
      "  return (",
      '    <div className="rounded-card border border-line bg-bg p-4">',
      "      <ClampReveal",
      '        buttonClassName="mt-3 inline-flex h-8 items-center gap-1 rounded-full border border-line bg-surface px-3 text-control text-ink-2 hover:border-accent hover:text-accent"',
      '        labels={{ expand: "Read full entry", collapse: "Fold entry" }}',
      "        previewPx={48}",
      '        scrimClassName="from-bg"',
      "      >",
      '        <div className="space-y-2 text-sm leading-relaxed text-ink-2">',
      "          <p>First paragraph sits directly on a page-ground bg-bg surface, so the fade uses scrimClassName=&quot;from-bg&quot; instead of from-surface.</p>",
      "          <p>Content must exceed previewPx by more than 24px before a measured box stays clamped.</p>",
      "          <p>After expanding finishes its max-height transition, the pixel cap lifts to undefined so late growth never clips.</p>",
      "        </div>",
      "      </ClampReveal>",
      "    </div>",
      "  );",
      "}",
      "",
    ].join("\n"),
    specimen: (
      <div className="rounded-card border border-line bg-bg p-4">
        <ClampReveal
          buttonClassName="mt-3 inline-flex h-8 items-center gap-1 rounded-full border border-line bg-surface px-3 text-control text-ink-2 hover:border-accent hover:text-accent"
          labels={{ expand: "Read full entry", collapse: "Fold entry" }}
          previewPx={48}
          scrimClassName="from-bg"
        >
          <div className="space-y-2 text-sm leading-relaxed text-ink-2">
            <p>
              First paragraph sits directly on a page-ground bg-bg surface, so the fade uses
              scrimClassName=&quot;from-bg&quot; instead of from-surface.
            </p>
            <p>Content must exceed previewPx by more than 24px before a measured box stays clamped.</p>
            <p>
              After expanding finishes its max-height transition, the pixel cap lifts to undefined so late growth never
              clips.
            </p>
          </div>
        </ClampReveal>
      </div>
    ),
  },
];

function MobileMenuExampleSpecimen() {
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#/controls/button", label: "Button reference" },
    { href: "#/feedback/modal", label: "Modal reference" },
    { href: "#/paper/paper-note", label: "Paper notes" },
  ];
  return (
    <div>
      <IconButton
        aria-controls="docs-c-mobile-nav"
        aria-expanded={open}
        label="Toggle docs section menu"
        onClick={() => setOpen((value) => !value)}
      >
        <Menu aria-hidden="true" className="size-4" />
      </IconButton>
      <MobileMenu
        id="docs-c-mobile-nav"
        label="Docs section menu"
        maxHeightClass="max-h-56"
        onClose={() => setOpen(false)}
        open={open}
        topClass="top-20"
      >
        <ul className="divide-y divide-line/70">
          {links.map((item) => (
            <li key={item.href}>
              <a
                className="block rounded-field px-3 py-2.5 text-sm text-ink hover:bg-surface-2"
                href={item.href}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </MobileMenu>
    </div>
  );
}

export const mobileMenuExamples: readonly DemoDocExample[] = [
  {
    id: "mobile-menu-custom-offset",
    titleKey: "demo.docsC.mobileExOffsetTitle",
    rationaleKey: "demo.docsC.mobileExOffsetWhy",
    filename: "MobileMenuCustomOffset.tsx",
    code: [
      'import { IconButton, MobileMenu } from "@hezhijie0327/zjdesign";',
      'import { Menu } from "lucide-react";',
      'import { useState } from "react";',
      "",
      "export function MobileMenuCustomOffset() {",
      "  const [open, setOpen] = useState(false);",
      "  const links = [",
      '    { href: "#/controls/button", label: "Button reference" },',
      '    { href: "#/feedback/modal", label: "Modal reference" },',
      '    { href: "#/paper/paper-note", label: "Paper notes" },',
      "  ];",
      "",
      "  return (",
      "    <div>",
      "      <IconButton",
      '        aria-controls="docs-c-mobile-nav"',
      "        aria-expanded={open}",
      '        label="Toggle docs section menu"',
      "        onClick={() => setOpen((value) => !value)}",
      "      >",
      '        <Menu aria-hidden="true" className="size-4" />',
      "      </IconButton>",
      "      <MobileMenu",
      '        id="docs-c-mobile-nav"',
      '        label="Docs section menu"',
      '        maxHeightClass="max-h-56"',
      "        onClose={() => setOpen(false)}",
      "        open={open}",
      '        topClass="top-20"',
      "      >",
      '        <ul className="divide-y divide-line/70">',
      "          {links.map((item) => (",
      "            <li key={item.href}>",
      "              <a",
      '                className="block rounded-field px-3 py-2.5 text-sm text-ink hover:bg-surface-2"',
      "                href={item.href}",
      "                onClick={() => setOpen(false)}",
      "              >",
      "                {item.label}",
      "              </a>",
      "            </li>",
      "          ))}",
      "        </ul>",
      "      </MobileMenu>",
      "    </div>",
      "  );",
      "}",
      "",
    ].join("\n"),
    specimen: <MobileMenuExampleSpecimen />,
  },
];

export const lightboxRootExamples: readonly DemoDocExample[] = [
  {
    id: "lightbox-root-two-items",
    titleKey: "demo.docsC.lbRootExTwoTitle",
    rationaleKey: "demo.docsC.lbRootExTwoWhy",
    filename: "LightboxRootTwoFigures.tsx",
    code: [
      'import { LightboxRoot } from "@hezhijie0327/zjdesign";',
      "",
      "export function LightboxRootTwoFigures() {",
      "  return (",
      '    <LightboxRoot className="flex flex-wrap gap-4">',
      '      <figure className="w-40">',
      '        <img alt="Cotton paper weave" className="cursor-zoom-in rounded-field border border-line" height={120} src="/media/paper-photo.webp" width={160} />',
      '        <figcaption className="mt-1.5 text-xs text-ink-3">Weave detail (1 / 2)</figcaption>',
      "      </figure>",
      '      <figure className="w-40">',
      '        <img alt="Family icon mark" className="cursor-zoom-in rounded-field border border-line" height={120} src="/icons/icon-192.png" width={160} />',
      '        <figcaption className="mt-1.5 text-xs text-ink-3">Icon plate (2 / 2)</figcaption>',
      "      </figure>",
      "    </LightboxRoot>",
      "  );",
      "}",
      "",
    ].join("\n"),
    specimen: (
      <LightboxRoot className="flex flex-wrap gap-4">
        <figure className="w-40">
          <img
            alt="Cotton paper weave"
            className="cursor-zoom-in rounded-field border border-line"
            height={120}
            src="/media/paper-photo.webp"
            width={160}
          />
          <figcaption className="mt-1.5 text-xs text-ink-3">Weave detail (1 / 2)</figcaption>
        </figure>
        <figure className="w-40">
          <img
            alt="Family icon mark"
            className="cursor-zoom-in rounded-field border border-line"
            height={120}
            src="/icons/icon-192.png"
            width={160}
          />
          <figcaption className="mt-1.5 text-xs text-ink-3">Icon plate (2 / 2)</figcaption>
        </figure>
      </LightboxRoot>
    ),
  },
];

export const statusRowExamples: readonly DemoDocExample[] = [
  {
    id: "status-row-action-and-compact-chip",
    titleKey: "demo.docsC.statusExActionTitle",
    rationaleKey: "demo.docsC.statusExActionWhy",
    filename: "StatusRowActionAndCompactChip.tsx",
    code: [
      'import { Button, StatusChip, StatusRow } from "@hezhijie0327/zjdesign";',
      "",
      "export function StatusRowActionAndCompactChip() {",
      "  return (",
      '    <div className="space-y-4">',
      '      <div className="divide-y divide-line/70 rounded-card border border-line">',
      '        <StatusRow label="VIDEO" text="live · 1080p60" tone="ok">',
      '          <Button size="xs" variant="outline">Restart encoder</Button>',
      "        </StatusRow>",
      '        <StatusRow label="STORAGE" text="disk full" tone="danger" />',
      "      </div>",
      '      <div className="flex flex-wrap items-center gap-2">',
      '        <StatusChip size="compact" text="reconnecting" tone="pending" />',
      '        <StatusChip size="compact" text="preview mode" tone="demo" />',
      "      </div>",
      "    </div>",
      "  );",
      "}",
      "",
    ].join("\n"),
    specimen: (
      <div className="space-y-4">
        <div className="divide-y divide-line/70 rounded-card border border-line">
          <StatusRow label="VIDEO" text="live · 1080p60" tone="ok">
            <Button size="xs" variant="outline">
              Restart encoder
            </Button>
          </StatusRow>
          <StatusRow label="STORAGE" text="disk full" tone="danger" />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <StatusChip size="compact" text="reconnecting" tone="pending" />
          <StatusChip size="compact" text="preview mode" tone="demo" />
        </div>
      </div>
    ),
  },
];
