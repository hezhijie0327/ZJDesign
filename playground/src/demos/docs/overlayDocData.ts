// Pure serializable documentation data for overlay.tsx routes. Type-only imports
// only — safe to import directly from Node and bundle for agent-docs Markdown.

import type { DemoDocData } from "../../workbench/demoDocTypes.ts";

export const modalDocData = {
  componentName: "Modal",
  routeKey: "feedback/modal",
  sourcePath: "src/elements/Modal/Modal.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsC.modalWhen",
    variantGuide: [
      { label: "dismissible={true}", noteKey: "demo.docsC.modalVarDismiss" },
      { label: "showClose={true}", noteKey: "demo.docsC.modalVarClose" },
      { label: "dismissible={false}", noteKey: "demo.docsC.modalVarBlock" },
      { label: "inside Drawer", noteKey: "demo.docsC.modalVarNested" },
    ],
  },
  api: {
    props: [
      {
        name: "open",
        type: "boolean",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.modalPropOpen",
      },
      {
        name: "onClose",
        type: "() => void",
        defaultValue: "—",
        noteKey: "demo.docsC.modalPropOnClose",
      },
      {
        name: "label",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.modalPropLabel",
      },
      {
        name: "dismissible",
        type: "boolean",
        defaultValue: "true",
        noteKey: "demo.docsC.modalPropDismissible",
      },
      {
        name: "showClose",
        type: "boolean",
        defaultValue: "false",
        noteKey: "demo.docsC.modalPropShowClose",
      },
      {
        name: "closeLabel",
        type: "string",
        defaultValue: "—",
        noteKey: "demo.docsC.modalPropCloseLabel",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "—",
        noteKey: "demo.docsC.modalPropClassName",
      },
      {
        name: "children",
        type: "ReactNode",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.modalPropChildren",
      },
    ],
    inheritanceKeys: ["demo.docsC.modalInherit"],
  },
  behavior: [
    "demo.docsC.modalBehDismissMatrix",
    "demo.docsC.modalBehEscape",
    "demo.docsC.modalBehFocus",
    "demo.docsC.modalBehExitLock",
    "demo.docsC.modalBehPortal",
  ],
  materials: {
    summaryKey: "demo.docsC.modalMatSummary",
    items: [
      { label: "MODAL_PANEL", noteKey: "demo.docsC.modalMatPanel" },
      { label: "MODAL_SCRIM vs MODAL_SCRIM_PANEL", noteKey: "demo.docsC.modalMatScrim" },
      { label: "inner scroll box", noteKey: "demo.docsC.modalMatScroll" },
    ],
    fragments: ["MODAL_PANEL", "MODAL_SCRIM", "MODAL_SCRIM_PANEL"],
    fragmentsNoteKey: "demo.docsC.modalMatFragNote",
  },
  related: [
    { route: "feedback/drawer", label: "Drawer", noteKey: "demo.docsC.relDrawer" },
    { route: "feedback/confirm", label: "Confirm dialog", noteKey: "demo.docsC.relConfirm" },
    { route: "feedback/form-dialog", label: "FormDialog", noteKey: "demo.docsC.relFormDialog" },
    { route: "feedback/popover", label: "Popover", noteKey: "demo.docsC.relPopover" },
  ],
} satisfies DemoDocData;

export const drawerDocData = {
  componentName: "Drawer",
  routeKey: "feedback/drawer",
  sourcePath: "src/elements/Drawer/Drawer.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsC.drawerWhen",
    variantGuide: [
      { label: "open passed", noteKey: "demo.docsC.drawerVarControlled" },
      { label: "open omitted (legacy)", noteKey: "demo.docsC.drawerVarLegacy" },
      { label: "dismissible={false}", noteKey: "demo.docsC.drawerVarNonDismiss" },
      { label: 'className="max-w-md"', noteKey: "demo.docsC.drawerVarWidth" },
    ],
  },
  api: {
    props: [
      {
        name: "title",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.drawerPropTitle",
      },
      {
        name: "onClose",
        type: "() => void",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.drawerPropOnClose",
      },
      {
        name: "open",
        type: "boolean",
        defaultValue: "—",
        noteKey: "demo.docsC.drawerPropOpen",
      },
      {
        name: "closing",
        type: "boolean",
        defaultValue: "false",
        noteKey: "demo.docsC.drawerPropClosing",
      },
      {
        name: "dismissible",
        type: "boolean",
        defaultValue: "true",
        noteKey: "demo.docsC.drawerPropDismissible",
      },
      {
        name: "label",
        type: "string",
        defaultValue: "title",
        noteKey: "demo.docsC.drawerPropLabel",
      },
      {
        name: "closeLabel",
        type: "string",
        defaultValue: "—",
        noteKey: "demo.docsC.drawerPropCloseLabel",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "—",
        noteKey: "demo.docsC.drawerPropClassName",
      },
      {
        name: "ref",
        type: "Ref<HTMLDivElement>",
        defaultValue: "—",
        noteKey: "demo.docsC.drawerPropRef",
      },
      {
        name: "children",
        type: "ReactNode",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.drawerPropChildren",
      },
    ],
    inheritanceKeys: ["demo.docsC.drawerInherit"],
  },
  behavior: [
    "demo.docsC.drawerBehDualMode",
    "demo.docsC.drawerBehInPlace",
    "demo.docsC.drawerBehHeaderX",
    "demo.docsC.drawerBehFocusLock",
    "demo.docsC.drawerBehNestedModal",
  ],
  related: [
    { route: "feedback/modal", label: "Modal", noteKey: "demo.docsC.relModal" },
    { route: "feedback/popover", label: "Popover", noteKey: "demo.docsC.relPopover" },
    { route: "navigation/mobile-menu", label: "Mobile menu", noteKey: "demo.docsC.relMobileMenu" },
  ],
} satisfies DemoDocData;

export const popoverDocData = {
  componentName: "Popover",
  routeKey: "feedback/popover",
  sourcePath: "src/elements/Popover/Popover.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsC.popWhen",
    variantGuide: [
      { label: "title omitted · strong", noteKey: "demo.docsC.popVarStrong" },
      { label: 'variant="glass"', noteKey: "demo.docsC.popVarGlass" },
      { label: "title passed", noteKey: "demo.docsC.popVarTitled" },
      { label: "matchAnchorWidth", noteKey: "demo.docsC.popVarMatch" },
    ],
  },
  api: {
    props: [
      {
        name: "open",
        type: "boolean",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.popPropOpen",
      },
      {
        name: "onClose",
        type: "() => void",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.popPropOnClose",
      },
      {
        name: "anchorRef",
        type: "RefObject<HTMLElement | null>",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.popPropAnchorRef",
      },
      {
        name: "side",
        type: '"auto" | "bottom" | "top"',
        defaultValue: '"auto"',
        noteKey: "demo.docsC.popPropSide",
      },
      {
        name: "align",
        type: '"center" | "start" | "end"',
        defaultValue: '"center"',
        noteKey: "demo.docsC.popPropAlign",
      },
      {
        name: "variant",
        type: '"glass" | "strong"',
        defaultValue: '"strong"',
        noteKey: "demo.docsC.popPropVariant",
      },
      {
        name: "matchAnchorWidth",
        type: "boolean",
        defaultValue: "false",
        noteKey: "demo.docsC.popPropMatchWidth",
      },
      {
        name: "title",
        type: "ReactNode",
        defaultValue: "—",
        noteKey: "demo.docsC.popPropTitle",
      },
      {
        name: "role",
        type: "string",
        defaultValue: "—",
        noteKey: "demo.docsC.popPropRole",
      },
      {
        name: "id",
        type: "string",
        defaultValue: "—",
        noteKey: "demo.docsC.popPropId",
      },
      {
        name: "container",
        type: "HTMLElement | null",
        defaultValue: "—",
        noteKey: "demo.docsC.popPropContainer",
      },
      {
        name: "focusOnOpen",
        type: "boolean",
        defaultValue: "false",
        noteKey: "demo.docsC.popPropFocusOnOpen",
      },
      {
        name: "onKeyDown",
        type: "(event: ReactKeyboardEvent<HTMLDivElement>) => void",
        defaultValue: "—",
        noteKey: "demo.docsC.popPropOnKeyDown",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "—",
        noteKey: "demo.docsC.popPropClassName",
      },
      {
        name: "style",
        type: "CSSProperties",
        defaultValue: "—",
        noteKey: "demo.docsC.popPropStyle",
      },
      {
        name: "children",
        type: "ReactNode",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.popPropChildren",
      },
    ],
    inheritanceKeys: ["demo.docsC.popInherit"],
  },
  behavior: [
    "demo.docsC.popBehHost",
    "demo.docsC.popBehSizing",
    "demo.docsC.popBehDismiss",
    "demo.docsC.popBehScroll",
    "demo.docsC.popBehFocusRestore",
  ],
  materials: {
    summaryKey: "demo.docsC.popMatSummary",
    items: [
      { label: "MENU (strong)", noteKey: "demo.docsC.popMatMenu" },
      { label: 'GLASS (variant="glass")', noteKey: "demo.docsC.popMatGlass" },
      { label: "titled bg-surface paper-optics", noteKey: "demo.docsC.popMatTitled" },
    ],
    fragments: ["MENU", "GLASS"],
    fragmentsNoteKey: "demo.docsC.popMatFragNote",
  },
  related: [
    { route: "feedback/modal", label: "Modal", noteKey: "demo.docsC.relModal" },
    { route: "feedback/drawer", label: "Drawer", noteKey: "demo.docsC.relDrawer" },
    { route: "controls/select", label: "Select", noteKey: "demo.docsC.relSelect" },
    { route: "controls/dropdown", label: "Dropdown", noteKey: "demo.docsC.relDropdown" },
  ],
} satisfies DemoDocData;

export const confirmDocData = {
  componentName: "ConfirmDialog",
  routeKey: "feedback/confirm",
  sourcePath: "src/elements/ConfirmDialog/ConfirmDialog.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsC.confirmWhen",
    variantGuide: [
      { label: "danger={true} (default)", noteKey: "demo.docsC.confirmVarDanger" },
      { label: "danger={false}", noteKey: "demo.docsC.confirmVarNeutral" },
    ],
  },
  api: {
    props: [
      {
        name: "open",
        type: "boolean",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.confirmPropOpen",
      },
      {
        name: "title",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.confirmPropTitle",
      },
      {
        name: "message",
        type: "ReactNode",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.confirmPropMessage",
      },
      {
        name: "confirmLabel",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.confirmPropConfirmLabel",
      },
      {
        name: "cancelLabel",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.confirmPropCancelLabel",
      },
      {
        name: "danger",
        type: "boolean",
        defaultValue: "true",
        noteKey: "demo.docsC.confirmPropDanger",
      },
      {
        name: "onConfirm",
        type: "() => void",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.confirmPropOnConfirm",
      },
      {
        name: "onCancel",
        type: "() => void",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.confirmPropOnCancel",
      },
    ],
    inheritanceKeys: ["demo.docsC.confirmInherit"],
  },
  behavior: ["demo.docsC.confirmBehModalDefaults", "demo.docsC.confirmBehButtons", "demo.docsC.confirmBehNoForm"],
  related: [
    { route: "feedback/modal", label: "Modal", noteKey: "demo.docsC.relModal" },
    { route: "feedback/form-dialog", label: "FormDialog", noteKey: "demo.docsC.relFormDialog" },
    { route: "controls/button", label: "Button", noteKey: "demo.docsC.relButton" },
  ],
} satisfies DemoDocData;

export const signInDocData = {
  componentName: "SignInDialog",
  routeKey: "feedback/signIn",
  sourcePath: "src/elements/SignInDialog/SignInDialog.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsC.signWhen",
    variantGuide: [
      { label: "SignInDialog (SSO link)", noteKey: "demo.docsC.signVarSso" },
      { label: "PasswordSignInDialog", noteKey: "demo.docsC.signVarPassword" },
      { label: "onClose omitted (gate)", noteKey: "demo.docsC.signVarGate" },
      { label: "onClose provided", noteKey: "demo.docsC.signVarClosable" },
    ],
  },
  api: {
    props: [
      {
        name: "open",
        type: "boolean",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.signPropOpen",
      },
      {
        name: "brand",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.signPropBrand",
      },
      {
        name: "title",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.signPropTitle",
      },
      {
        name: "ctaHref",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.signPropCtaHref",
      },
      {
        name: "ctaLabel",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.signPropCtaLabel",
      },
      {
        name: "description",
        type: "string",
        defaultValue: "—",
        noteKey: "demo.docsC.signPropDescription",
      },
      {
        name: "failedLabel",
        type: "string",
        defaultValue: "—",
        noteKey: "demo.docsC.signPropFailedLabel",
      },
      {
        name: "requiredLabel",
        type: "string",
        defaultValue: "—",
        noteKey: "demo.docsC.signPropRequiredLabel",
      },
      {
        name: "onClose",
        type: "() => void",
        defaultValue: "—",
        noteKey: "demo.docsC.signPropOnClose",
      },
      {
        name: "closeLabel",
        type: "string",
        defaultValue: "—",
        noteKey: "demo.docsC.signPropCloseLabel",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "—",
        noteKey: "demo.docsC.signPropClassName",
      },
    ],
    inheritanceKeys: ["demo.docsC.signInherit"],
  },
  behavior: [
    "demo.docsC.signBehPasswordProps",
    "demo.docsC.signBehGateFocus",
    "demo.docsC.signBehPasswordState",
    "demo.docsC.signBehPasswordBusy",
    "demo.docsC.signBehPasswordFields",
  ],
  materials: {
    summaryKey: "demo.docsC.signMatSummary",
    items: [
      { label: "BRAND_DOT + brand row", noteKey: "demo.docsC.signMatBrand" },
      { label: "BTN_PRIMARY / SIGN_IN_BUTTON", noteKey: "demo.docsC.signMatCta" },
      { label: "field-optics (password fields)", noteKey: "demo.docsC.signMatField" },
    ],
    fragments: ["BRAND_DOT", "BTN_PRIMARY"],
    fragmentsNoteKey: "demo.docsC.signMatFragNote",
  },
  related: [
    { route: "feedback/modal", label: "Modal", noteKey: "demo.docsC.relModal" },
    { route: "feedback/form-dialog", label: "FormDialog", noteKey: "demo.docsC.relFormDialog" },
    { route: "controls/input", label: "Input", noteKey: "demo.docsC.relInput" },
  ],
} satisfies DemoDocData;

export const alertDocData = {
  componentName: "Alert",
  routeKey: "feedback/alert",
  sourcePath: "src/elements/Alert/Alert.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsC.alertWhen",
    variantGuide: [
      { label: 'tone="info" (default)', noteKey: "demo.docsC.alertVarInfo" },
      { label: 'tone="ok"', noteKey: "demo.docsC.alertVarOk" },
      { label: 'tone="warning"', noteKey: "demo.docsC.alertVarWarning" },
      { label: 'tone="danger"', noteKey: "demo.docsC.alertVarDanger" },
    ],
  },
  api: {
    props: [
      {
        name: "tone",
        type: "AlertTone",
        typeDetail: '"info" | "ok" | "warning" | "danger"',
        defaultValue: '"info"',
        noteKey: "demo.docsC.alertPropTone",
      },
      {
        name: "title",
        type: "ReactNode",
        defaultValue: "—",
        noteKey: "demo.docsC.alertPropTitle",
      },
      {
        name: "children",
        type: "ReactNode",
        defaultValue: "—",
        noteKey: "demo.docsC.alertPropChildren",
      },
      {
        name: "actions",
        type: "ReactNode",
        defaultValue: "—",
        noteKey: "demo.docsC.alertPropActions",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "—",
        noteKey: "demo.docsC.alertPropClassName",
      },
    ],
    types: [{ name: "AlertTone", definition: '"info" | "ok" | "warning" | "danger"' }],
    inheritanceKeys: ["demo.docsC.alertInherit"],
  },
  behavior: [
    "demo.docsC.alertBehLiveRole",
    "demo.docsC.alertBehToneUnions",
    "demo.docsC.alertBehAnatomy",
    "demo.docsC.alertBehPresentational",
  ],
  related: [
    { route: "feedback/toast", label: "Toaster", noteKey: "demo.docsC.relToast" },
    { route: "feedback/status-row", label: "Status rows", noteKey: "demo.docsC.relStatusRow" },
    { route: "feedback/confirm", label: "Confirm dialog", noteKey: "demo.docsC.relConfirm" },
  ],
} satisfies DemoDocData;

export const toastDocData = {
  componentName: "Toaster",
  routeKey: "feedback/toast",
  sourcePath: "src/elements/Toast/Toaster.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsC.toastWhen",
    variantGuide: [
      { label: 'toast(text) · "ok"', noteKey: "demo.docsC.toastVarOk" },
      { label: '"accent"', noteKey: "demo.docsC.toastVarAccent" },
      { label: '"warning"', noteKey: "demo.docsC.toastVarWarning" },
      { label: '"danger"', noteKey: "demo.docsC.toastVarDanger" },
    ],
  },
  behavior: [
    "demo.docsC.toastBehSignature",
    "demo.docsC.toastBehLifetimes",
    "demo.docsC.toastBehQueueCap",
    "demo.docsC.toastBehToasterShell",
    "demo.docsC.toastBehRolesAndText",
    "demo.docsC.toastBehSsr",
  ],
  materials: {
    summaryKey: "demo.docsC.toastMatSummary",
    items: [
      { label: "GLASS_STRONG", noteKey: "demo.docsC.toastMatGlass" },
      { label: "solid status discs", noteKey: "demo.docsC.toastMatDisc" },
      { label: "fixed wrapper", noteKey: "demo.docsC.toastMatFixed" },
    ],
    fragments: ["GLASS_STRONG"],
    fragmentsNoteKey: "demo.docsC.toastMatFragNote",
  },
  related: [
    { route: "feedback/alert", label: "Alert", noteKey: "demo.docsC.relAlert" },
    { route: "controls/copy-button", label: "CopyButton", noteKey: "demo.docsC.relCopyButton" },
  ],
} satisfies DemoDocData;

export const collapseDocData = {
  componentName: "Collapse",
  routeKey: "feedback/collapse",
  sourcePath: "src/elements/Collapse/Collapse.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsC.collapseWhen",
    variantGuide: [
      { label: "open", noteKey: "demo.docsC.collapseVarOpen" },
      { label: "unmountAfterHide", noteKey: "demo.docsC.collapseVarUnmount" },
      { label: "animateOnMount", noteKey: "demo.docsC.collapseVarAnimate" },
    ],
  },
  api: {
    props: [
      {
        name: "open",
        type: "boolean",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.collapsePropOpen",
      },
      {
        name: "unmountAfterHide",
        type: "boolean",
        defaultValue: "false",
        noteKey: "demo.docsC.collapsePropUnmount",
      },
      {
        name: "animateOnMount",
        type: "boolean",
        defaultValue: "false",
        noteKey: "demo.docsC.collapsePropAnimate",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "—",
        noteKey: "demo.docsC.collapsePropClassName",
      },
      {
        name: "children",
        type: "ReactNode",
        defaultValue: "—",
        noteKey: "demo.docsC.collapsePropChildren",
      },
    ],
    inheritanceKeys: ["demo.docsC.collapseInherit", "demo.docsC.collapseInheritProtected"],
  },
  behavior: [
    "demo.docsC.collapseBehGrid",
    "demo.docsC.collapseBehInert",
    "demo.docsC.collapseBehDataAttr",
    "demo.docsC.collapseBehReducedMotion",
  ],
  related: [
    { route: "data/accordion", label: "Accordion", noteKey: "demo.docsC.relAccordion" },
    { route: "feedback/clamp-reveal", label: "ClampReveal", noteKey: "demo.docsC.relClampReveal" },
  ],
} satisfies DemoDocData;

export const clampRevealDocData = {
  componentName: "ClampReveal",
  routeKey: "feedback/clamp-reveal",
  sourcePath: "src/elements/ClampReveal/ClampReveal.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsC.clampWhen",
    variantGuide: [
      { label: "previewPx", noteKey: "demo.docsC.clampVarPreview" },
      { label: "active", noteKey: "demo.docsC.clampVarActive" },
      { label: "scrimClassName", noteKey: "demo.docsC.clampVarScrim" },
      { label: "buttonClassName", noteKey: "demo.docsC.clampVarButton" },
    ],
  },
  api: {
    props: [
      {
        name: "previewPx",
        type: "number",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.clampPropPreviewPx",
      },
      {
        name: "active",
        type: "boolean",
        defaultValue: "true",
        noteKey: "demo.docsC.clampPropActive",
      },
      {
        name: "scrimClassName",
        type: "string",
        defaultValue: '"from-surface"',
        noteKey: "demo.docsC.clampPropScrim",
      },
      {
        name: "buttonClassName",
        type: "string",
        defaultValue: "—",
        noteKey: "demo.docsC.clampPropButton",
      },
      {
        name: "labels",
        type: "{ expand?: string; collapse?: string }",
        defaultValue: "—",
        noteKey: "demo.docsC.clampPropLabels",
      },
      {
        name: "className",
        type: "string",
        defaultValue: '""',
        noteKey: "demo.docsC.clampPropClassName",
      },
      {
        name: "children",
        type: "ReactNode",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.clampPropChildren",
      },
    ],
    inheritanceKeys: ["demo.docsC.clampInherit"],
  },
  behavior: [
    "demo.docsC.clampBehHysteresis",
    "demo.docsC.clampBehMeasure",
    "demo.docsC.clampBehExpandCapless",
    "demo.docsC.clampBehCollapseRaf",
  ],
  related: [
    { route: "feedback/collapse", label: "Collapse", noteKey: "demo.docsC.relCollapse" },
    { route: "data/accordion", label: "Accordion", noteKey: "demo.docsC.relAccordion" },
  ],
} satisfies DemoDocData;

export const mobileMenuDocData = {
  componentName: "MobileMenu",
  routeKey: "navigation/mobile-menu",
  sourcePath: "src/elements/MobileMenu/MobileMenu.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsC.mobileWhen",
    variantGuide: [
      { label: "topClass", noteKey: "demo.docsC.mobileVarTop" },
      { label: "maxHeightClass", noteKey: "demo.docsC.mobileVarMaxHeight" },
      { label: "id + aria-controls", noteKey: "demo.docsC.mobileVarId" },
    ],
  },
  api: {
    props: [
      {
        name: "open",
        type: "boolean",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.mobilePropOpen",
      },
      {
        name: "children",
        type: "ReactNode",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.mobilePropChildren",
      },
      {
        name: "label",
        type: "string",
        defaultValue: "—",
        noteKey: "demo.docsC.mobilePropLabel",
      },
      {
        name: "onClose",
        type: "() => void",
        defaultValue: "—",
        noteKey: "demo.docsC.mobilePropOnClose",
      },
      {
        name: "id",
        type: "string",
        defaultValue: "—",
        noteKey: "demo.docsC.mobilePropId",
      },
      {
        name: "topClass",
        type: "string",
        defaultValue: '"top-14"',
        noteKey: "demo.docsC.mobilePropTopClass",
      },
      {
        name: "maxHeightClass",
        type: "string",
        defaultValue: '"max-h-[calc(100dvh-3.5rem)]"',
        noteKey: "demo.docsC.mobilePropMaxHeightClass",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "—",
        noteKey: "demo.docsC.mobilePropClassName",
      },
    ],
    inheritanceKeys: ["demo.docsC.mobileInherit"],
  },
  behavior: [
    "demo.docsC.mobileBehInPlace",
    "demo.docsC.mobileBehEscape",
    "demo.docsC.mobileBehNoScrimLock",
    "demo.docsC.mobileBehItemClose",
    "demo.docsC.mobileBehExit",
  ],
  materials: {
    summaryKey: "demo.docsC.mobileMatSummary",
    items: [
      { label: "GLASS_STRONG", noteKey: "demo.docsC.mobileMatGlass" },
      { label: "z-40 stacking", noteKey: "demo.docsC.mobileMatZ" },
    ],
    fragments: ["GLASS_STRONG"],
    fragmentsNoteKey: "demo.docsC.mobileMatFragNote",
  },
  related: [
    { route: "feedback/drawer", label: "Drawer", noteKey: "demo.docsC.relDrawer" },
    { route: "feedback/popover", label: "Popover", noteKey: "demo.docsC.relPopover" },
    { route: "layout/mobile-chrome", label: "SafeArea & TabBar", noteKey: "demo.docsC.relMobileChrome" },
  ],
} satisfies DemoDocData;

export const lightboxRootDocData = {
  componentName: "LightboxRoot",
  routeKey: "feedback/lightbox",
  sourcePath: "src/media/LightboxRoot.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsC.lbRootWhen",
    variantGuide: [
      { label: "figures={true} (default)", noteKey: "demo.docsC.lbRootVarFigures" },
      { label: "figures={false}", noteKey: "demo.docsC.lbRootVarImgsOnly" },
      { label: "labels", noteKey: "demo.docsC.lbRootVarLabels" },
    ],
  },
  api: {
    props: [
      {
        name: "children",
        type: "ReactNode",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.lbRootPropChildren",
      },
      {
        name: "figures",
        type: "boolean",
        defaultValue: "true",
        noteKey: "demo.docsC.lbRootPropFigures",
      },
      {
        name: "labels",
        type: 'LightboxViewerProps["labels"]',
        typeDetail: "LightboxLabels — all 8 keys optional string",
        defaultValue: "—",
        noteKey: "demo.docsC.lbRootPropLabels",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "—",
        noteKey: "demo.docsC.lbRootPropClassName",
      },
    ],
    inheritanceKeys: ["demo.docsC.lbRootInherit"],
  },
  behavior: [
    "demo.docsC.lbRootBehSelector",
    "demo.docsC.lbRootBehSvgItems",
    "demo.docsC.lbRootBehExclusions",
    "demo.docsC.lbRootBehNested",
    "demo.docsC.lbRootBehViewerClose",
    "demo.docsC.lbRootBehRevealChip",
    "demo.docsC.lbRootBehKeyboard",
  ],
  related: [
    { route: "media/lightbox-direct", label: "Lightbox & LightboxViewer", noteKey: "demo.docsC.relLightboxDirect" },
    { route: "atoms/image-atom", label: "Image & ImageGrid", noteKey: "demo.docsC.relImageAtom" },
    { route: "results/image-grid", label: "Image grid", noteKey: "demo.docsC.relResultsImageGrid" },
  ],
} satisfies DemoDocData;

export const statusRowDocData = {
  componentName: "StatusRow",
  routeKey: "feedback/status-row",
  sourcePath: "src/elements/SettingParts/SettingParts.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsC.statusWhen",
    variantGuide: [
      { label: "StatusRow", noteKey: "demo.docsC.statusVarRow" },
      { label: "StatusChip", noteKey: "demo.docsC.statusVarChip" },
      { label: "StatusTone (5 tones)", noteKey: "demo.docsC.statusVarTone" },
    ],
  },
  api: {
    props: [
      {
        name: "label",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.statusPropLabel",
      },
      {
        name: "tone",
        type: "StatusTone",
        typeDetail: '"ok" | "pending" | "demo" | "idle" | "danger"',
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.statusPropTone",
      },
      {
        name: "text",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.statusPropText",
      },
      {
        name: "children",
        type: "ReactNode",
        defaultValue: "—",
        noteKey: "demo.docsC.statusPropChildren",
      },
    ],
    inheritanceKeys: ["demo.docsC.statusInherit"],
  },
  behavior: [
    "demo.docsC.statusBehChipProps",
    "demo.docsC.statusBehDotAria",
    "demo.docsC.statusBehPendingIdle",
    "demo.docsC.statusBehNotAlertTone",
  ],
  materials: {
    summaryKey: "demo.docsC.statusMatSummary",
    items: [
      { label: "PANEL_STATE_CHIP", noteKey: "demo.docsC.statusMatPanelChip" },
      { label: "STATUS_CHIP (compact)", noteKey: "demo.docsC.statusMatCompact" },
      { label: "PANEL_ROW", noteKey: "demo.docsC.statusMatRow" },
    ],
    fragments: ["PANEL_ROW", "PANEL_STATE_CHIP", "STATUS_CHIP"],
    fragmentsNoteKey: "demo.docsC.statusMatFragNote",
  },
  related: [
    { route: "feedback/alert", label: "Alert", noteKey: "demo.docsC.relAlert" },
    { route: "controls/action-dock", label: "ActionDock", noteKey: "demo.docsC.relActionDock" },
  ],
} satisfies DemoDocData;
