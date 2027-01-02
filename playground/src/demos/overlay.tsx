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
  SignInDialog,
  StatusChip,
  StatusRow,
  type StatusTone,
  toast,
} from "@hezhijie0327/zjdesign";
import { useExitPresence } from "@hezhijie0327/zjdesign/hooks";
import { cn, DIVIDE_LIST, LIST_ROW, META } from "@hezhijie0327/zjdesign/styles";
import { Check, ChevronDown, Menu, Send, X } from "lucide-react";
import { useRef, useState } from "react";
import { useT } from "../lib/i18n.tsx";
import { createFields, type FieldDef } from "../workbench/controls.tsx";
import { DemoDoc } from "../workbench/DemoDoc.tsx";
import { formatJsxProps, formatJsxTextChild } from "../workbench/jsxCode.ts";
import { Workbench, type WorkbenchRenderContext } from "../workbench/Workbench.tsx";
import {
  alertDocData,
  clampRevealDocData,
  collapseDocData,
  confirmDocData,
  drawerDocData,
  lightboxRootDocData,
  mobileMenuDocData,
  modalDocData,
  popoverDocData,
  signInDocData,
  statusRowDocData,
  toastDocData,
} from "./docs/overlayDocData.ts";
import {
  alertExamples,
  clampRevealExamples,
  collapseExamples,
  confirmExamples,
  drawerExamples,
  lightboxRootExamples,
  mobileMenuExamples,
  modalExamples,
  popoverExamples,
  signInExamples,
  statusRowExamples,
  toastExamples,
} from "./docs/overlayExamples.tsx";
import { DemoCard, DemoRow } from "./shared.tsx";

export interface ModalModel {
  open: boolean;
  dismissible: boolean;
  showClose: boolean;
  label: string;
  title: string;
  body: string;
}

export const MODAL_DEFAULTS: ModalModel = {
  open: true,
  dismissible: true,
  showClose: true,
  label: "Family modal",
  title: "Family modal",
  body: "Opaque paper dialog on a warm blurred scrim.",
};

/** Resolved scalar props shared by Stage and snippet (both read toProps(model)). */
export interface ModalDemoProps {
  open: boolean;
  dismissible: boolean;
  showClose: boolean;
  label: string;
  title: string;
  body: string;
}

export function toModalProps(model: ModalModel): ModalDemoProps {
  return {
    open: model.open,
    dismissible: model.dismissible,
    showClose: model.showClose,
    label: model.label,
    title: model.title,
    body: model.body,
  };
}

export interface ModalSnippetLabels {
  open: string;
  cancel: string;
  confirm: string;
}

const MODAL_SNIPPET_DEFAULT_LABELS: ModalSnippetLabels = {
  open: "Open modal",
  cancel: "Cancel",
  confirm: "Confirm",
};

/** Runnable, closable snippet: owns useState open state and routes trigger, Escape,
 *  scrim, close button and Cancel/Confirm all through onClose -> setOpen(false). */
export function modalSnippet(
  { props }: WorkbenchRenderContext<ModalModel, ModalDemoProps>,
  labels: ModalSnippetLabels = MODAL_SNIPPET_DEFAULT_LABELS,
): string {
  const attrs = formatJsxProps(
    { label: props.label, dismissible: props.dismissible, showClose: props.showClose },
    { defaults: { dismissible: true, showClose: false }, order: ["label", "dismissible", "showClose"] },
  );
  const modalOpenAttrs = attrs ? `\n${attrs}\n  open={open}` : "\n  open={open}";
  return [
    'import { useState } from "react";',
    'import { Button, Modal } from "@hezhijie0327/zjdesign";',
    "",
    "export function ModalExample() {",
    `  const [open, setOpen] = useState(${props.open ? "true" : "false"});`,
    "",
    "  return (",
    "    <>",
    '      <Button variant="outline" onClick={() => setOpen(true)}>',
    `        ${formatJsxTextChild(labels.open)}`,
    "      </Button>",
    `      <Modal${modalOpenAttrs}`,
    "        onClose={() => setOpen(false)}",
    "      >",
    '        <div className="p-6">',
    `          <h3 className="mb-2 font-serif text-xl font-semibold">${formatJsxTextChild(props.title)}</h3>`,
    `          <p className="text-sm text-ink-2">${formatJsxTextChild(props.body)}</p>`,
    '          <div className="mt-5 flex justify-end gap-2">',
    '            <Button variant="ghost" onClick={() => setOpen(false)}>',
    `              ${formatJsxTextChild(labels.cancel)}`,
    "            </Button>",
    '            <Button variant="primary" onClick={() => setOpen(false)}>',
    `              ${formatJsxTextChild(labels.confirm)}`,
    "            </Button>",
    "          </div>",
    "        </div>",
    "      </Modal>",
    "    </>",
    "  );",
    "}",
  ].join("\n");
}

const mF = createFields<ModalModel>();

function buildModalFields(t: ReturnType<typeof useT>["t"]): FieldDef<ModalModel>[] {
  const behaviorGroup = t("demo.overlay.modalGroupBehavior");
  const contentGroup = t("demo.overlay.modalGroupContent");
  return [
    mF.boolean("open", { label: t("demo.overlay.modalOpenField"), group: behaviorGroup }),
    mF.boolean("dismissible", { label: t("demo.overlay.modalDismissibleField"), group: behaviorGroup }),
    mF.boolean("showClose", { label: t("demo.overlay.modalShowCloseField"), group: behaviorGroup }),
    mF.text("label", { label: t("demo.overlay.modalLabelField"), group: contentGroup }),
    mF.text("title", { label: t("demo.overlay.modalTitleField"), group: contentGroup }),
    mF.text("body", {
      label: t("demo.overlay.modalBodyField"),
      group: contentGroup,
      multiline: true,
      rows: 3,
      span: 2,
    }),
  ];
}

function ModalStageSpecimen({
  props,
  onOpen,
  onClose,
}: {
  props: ModalDemoProps;
  onOpen: () => void;
  onClose: () => void;
}) {
  const { t } = useT();
  const [closeCount, setCloseCount] = useState(0);
  const handleClose = () => {
    setCloseCount((n) => n + 1);
    onClose();
  };
  return (
    <div className="flex min-h-56 flex-col items-center justify-center gap-3 rounded-card border border-line bg-surface p-5 text-center">
      <Button disabled={props.open} onClick={onOpen} variant="outline">
        {t("overlay.openModal")}
      </Button>
      <p className="text-xs text-ink-3" data-modal-stage-status="">
        {props.open ? t("demo.overlay.modalStageOpen") : t("demo.overlay.modalStageClosed")} ·{" "}
        {t("demo.overlay.modalStageCloses")}: <span data-modal-stage-close-count="">{closeCount}</span>
      </p>
      <Modal
        dismissible={props.dismissible}
        label={props.label}
        onClose={handleClose}
        open={props.open}
        showClose={props.showClose}
      >
        <div className="p-6">
          <h3 className="mb-2 font-serif text-xl font-semibold">{props.title}</h3>
          <p className="text-sm text-ink-2">{props.body}</p>
          <div className="mt-5 flex justify-end gap-2">
            <Button onClick={handleClose} variant="ghost">
              {t("modal.cancel")}
            </Button>
            <Button onClick={handleClose} variant="primary">
              {t("modal.confirm")}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

function ModalDemoContent() {
  const { t } = useT();
  const fields = buildModalFields(t);
  return (
    <Workbench<ModalModel, ModalDemoProps>
      code={(ctx) =>
        modalSnippet(ctx, {
          open: t("overlay.openModal"),
          cancel: t("modal.cancel"),
          confirm: t("modal.confirm"),
        })
      }
      codeFilename="Modal.tsx"
      codeLang="typescript"
      defaults={MODAL_DEFAULTS}
      fields={fields}
      renderStage={({ props, patch }) => (
        <ModalStageSpecimen onClose={() => patch({ open: false })} onOpen={() => patch({ open: true })} props={props} />
      )}
      toProps={(m) => toModalProps(m)}
    />
  );
}

function PopoverDemoContent() {
  const { t } = useT();
  const [open, setOpen] = useState(false);
  const [openTitled, setOpenTitled] = useState(false);
  const [openGlass, setOpenGlass] = useState(false);
  const anchorRef = useRef<HTMLButtonElement | null>(null);
  const anchorTitledRef = useRef<HTMLButtonElement | null>(null);
  const anchorGlassRef = useRef<HTMLButtonElement | null>(null);
  return (
    <DemoCard>
      <div className="flex flex-wrap items-start gap-4">
        <div className="relative inline-block">
          <Button
            aria-expanded={open}
            aria-haspopup="dialog"
            onClick={() => setOpen(true)}
            ref={anchorRef}
            size="sm"
            variant="outline"
          >
            {t("demo.overlay.popoverTrigger")} <Check aria-hidden="true" className="size-3.5" />
          </Button>
          <Popover anchorRef={anchorRef} onClose={() => setOpen(false)} open={open}>
            <div className={DIVIDE_LIST}>
              <div className={LIST_ROW}>
                <span className="text-sm">{t("overlay.popoverRow")}</span>
                <Send aria-hidden="true" className="size-4 text-ink-3" />
              </div>
            </div>
          </Popover>
        </div>
        <div className="relative inline-block">
          <Button
            aria-expanded={openTitled}
            aria-haspopup="dialog"
            onClick={() => setOpenTitled(true)}
            ref={anchorTitledRef}
            size="sm"
            variant="outline"
          >
            {t("overlay.popoverRow")} <ChevronDown aria-hidden="true" className="size-3.5" />
          </Button>
          <Popover
            anchorRef={anchorTitledRef}
            className="w-80 max-w-[calc(100vw-1.5rem)]"
            onClose={() => setOpenTitled(false)}
            open={openTitled}
            title={t("overlay.popoverRow")}
            variant="strong"
          >
            <div className={DIVIDE_LIST}>
              {["r01", "r02", "r03", "r04", "r05", "r06", "r07", "r08", "r09", "r10"].map((rowId, i) => (
                <div className={LIST_ROW} key={rowId}>
                  <span className="text-sm">
                    {t("overlay.popoverRow")} {i + 1}
                  </span>
                </div>
              ))}
            </div>
          </Popover>
        </div>
        <div className="relative inline-block">
          <Button
            aria-expanded={openGlass}
            onClick={() => setOpenGlass(true)}
            ref={anchorGlassRef}
            size="sm"
            variant="outline"
          >
            {t("demo.overlay.popoverGlassTrigger")}
          </Button>
          <Popover anchorRef={anchorGlassRef} onClose={() => setOpenGlass(false)} open={openGlass} variant="glass">
            <div className={DIVIDE_LIST}>
              <div className={LIST_ROW}>
                <span className="text-sm">{t("overlay.popoverRow")}</span>
                <Send aria-hidden="true" className="size-4 text-ink-3" />
              </div>
            </div>
          </Popover>
        </div>
      </div>
    </DemoCard>
  );
}

function CollapseDemoContent() {
  const { t } = useT();
  const [open, setOpen] = useState(true);
  return (
    <DemoCard>
      <div className="space-y-6">
        <div>
          <Button aria-expanded={open} onClick={() => setOpen((v) => !v)} size="xs" variant="ghost">
            {open ? t("overlay.hide") : t("overlay.show")}
          </Button>
          <Collapse open={open}>
            <p className="pt-2 text-sm text-ink-2">{t("overlay.collapsed")}</p>
          </Collapse>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-line p-4">
            <p className={cn(META, "mb-2")}>{t("demo.display.stateOpen")}</p>
            <Collapse open={true}>
              <p className="text-sm text-ink-2">{t("overlay.collapsed")}</p>
            </Collapse>
          </div>
          <div className="rounded-xl border border-line p-4">
            <p className={cn(META, "mb-2")}>{t("demo.display.stateClosed")}</p>
            <Collapse open={false}>
              <p className="text-sm text-ink-2">{t("overlay.collapsed")}</p>
            </Collapse>
          </div>
        </div>
      </div>
    </DemoCard>
  );
}

function MobileMenuDemoContent() {
  const { t } = useT();
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#/controls/button", key: "controls" },
    { href: "#/charts/line-chart", key: "charts" },
    { href: "#/markdown/markdown", key: "editor" },
  ] as const;
  return (
    <DemoCard>
      <DemoRow label={t("demo.overlay.mobileMenuLabel")}>
        <div className="flex items-center justify-between rounded-field border border-line bg-bg px-4 py-2.5">
          <span className="font-serif text-base font-semibold text-ink">ZJBlog</span>
          <IconButton aria-expanded={open} label={t("overlay.burger")} onClick={() => setOpen((v) => !v)}>
            {open ? <X aria-hidden="true" className="size-4" /> : <Menu aria-hidden="true" className="size-4" />}
          </IconButton>
        </div>
      </DemoRow>
      <MobileMenu
        label={t("overlay.burger")}
        maxHeightClass="max-h-72"
        onClose={() => setOpen(false)}
        open={open}
        topClass="top-14"
      >
        <ul className={DIVIDE_LIST}>
          {links.map((item) => (
            <li key={item.key}>
              <a
                className="block rounded-field px-3 py-2.5 text-sm text-ink transition-colors hover:bg-surface-2 hover:text-accent"
                href={item.href}
                onClick={() => setOpen(false)}
              >
                {t(`demo.overlay.burger_${item.key}`)}
              </a>
            </li>
          ))}
        </ul>
      </MobileMenu>
      <p className="mt-3 text-xs text-ink-3">{t("demo.overlay.mobileMenu")}</p>
    </DemoCard>
  );
}

function AlertDemoContent() {
  const { t } = useT();
  const tones = ["info", "ok", "warning", "danger"] as const;
  return (
    <DemoCard className="space-y-6">
      <div className="space-y-3">
        {tones.map((tone) => (
          <Alert
            actions={tone === "danger" ? <Button variant="danger">{t("alert.retry")}</Button> : undefined}
            key={tone}
            title={t(`demo.overlay.alertTitle.${tone}`)}
            tone={tone}
          >
            {t("alert.body")}
          </Alert>
        ))}
      </div>
      <p className="text-xs text-ink-3">{t("demo.overlay.alertNote")}</p>
    </DemoCard>
  );
}

function ToastDemoContent() {
  const { t } = useT();
  return (
    <DemoCard>
      <div className="flex flex-wrap gap-3">
        <Button onClick={() => toast(t("toast.saved"))} variant="outline">
          {t("toast.saved")}
        </Button>
        <Button onClick={() => toast(t("toast.failed"), "danger")} variant="outline">
          {t("toast.failed")}
        </Button>
        <Button onClick={() => toast(t("toast.done"))} variant="ghost">
          {t("toast.done")}
        </Button>
      </div>
    </DemoCard>
  );
}

function LightboxDemoContent() {
  const { t } = useT();
  return (
    <DemoCard>
      <p className="mb-4 text-xs text-ink-3">{t("demo.overlay.lightboxNote")}</p>
      <LightboxRoot labels={{ close: t("brand.lightbox") }}>
        <figure className="photo-frame w-44">
          <img alt="Demo" className="cursor-zoom-in" height={220} src="/media/paper-photo.webp" width={320} />
          <figcaption className="mt-2 text-center font-serif text-xs text-ink-2">moments · 01</figcaption>
        </figure>
      </LightboxRoot>
    </DemoCard>
  );
}

function ClampRevealDemoContent() {
  const { t } = useT();
  return (
    <DemoCard>
      <ClampReveal
        buttonClassName="inline-flex h-8 items-center rounded-full border border-line px-3 text-xs hover:border-accent hover:text-accent"
        previewPx={96}
      >
        <div className="space-y-2 text-sm leading-relaxed text-ink-2">
          <p>{t("demo.overlay.clampP1")}</p>
          <p>{t("demo.overlay.clampP2")}</p>
          <p>{t("demo.overlay.clampP3")}</p>
        </div>
      </ClampReveal>
    </DemoCard>
  );
}

function DrawerDemoContent() {
  const { t } = useT();
  const [open, setOpen] = useState(false);
  // the drawer stays mounted through its slide-out window (useExitPresence)
  const { render, closing } = useExitPresence(open, 260);
  return (
    <DemoCard>
      <Button onClick={() => setOpen(true)} variant="outline">
        {t("drawer.open")}
      </Button>
      {render ? (
        <Drawer closing={closing} label={t("drawer.title")} onClose={() => setOpen(false)} title={t("drawer.title")}>
          <div className="px-5 pb-8">
            <p className="text-sm text-ink-2">{t("drawer.body")}</p>
          </div>
        </Drawer>
      ) : null}
    </DemoCard>
  );
}

const STATUS_FIXTURES: Array<{ label: string; text: string; tone: StatusTone }> = [
  { label: "VIDEO", text: "live · 1080p60", tone: "ok" },
  { label: "PERMISSIONS", text: "granting", tone: "demo" },
  { label: "SERIAL", text: "reconnecting", tone: "pending" },
  { label: "CLIPBOARD", text: "not shared", tone: "idle" },
];

function StatusRowDemoContent() {
  const { t } = useT();
  const [restarting, setRestarting] = useState(false);
  return (
    <DemoCard>
      <div className="space-y-4">
        <DemoRow label={t("demo.overlay.deviceRows")}>
          <div className={cn(DIVIDE_LIST, "rounded-xl border border-line")}>
            {STATUS_FIXTURES.map((row) => (
              <StatusRow key={row.label} label={row.label} text={row.text} tone={row.tone} />
            ))}
          </div>
        </DemoRow>
        <DemoRow label={t("demo.overlay.actionRow")}>
          <div className={cn(DIVIDE_LIST, "rounded-xl border border-line")}>
            <StatusRow
              label="VIDEO"
              text={restarting ? "restarting…" : "live · 1080p60"}
              tone={restarting ? "pending" : "ok"}
            >
              <Button
                disabled={restarting}
                onClick={() => {
                  setRestarting(true);
                  window.setTimeout(() => {
                    setRestarting(false);
                  }, 1200);
                }}
                size="xs"
                variant="outline"
              >
                {t("demo.overlay.restart")}
              </Button>
            </StatusRow>
          </div>
        </DemoRow>
        <DemoRow label={t("demo.overlay.chipTones")}>
          <div className="flex flex-wrap gap-2">
            {STATUS_FIXTURES.map((row) => (
              <StatusChip key={row.tone} text={row.text} tone={row.tone} />
            ))}
          </div>
        </DemoRow>
      </div>
    </DemoCard>
  );
}

/** The two sign-in faces share one undismissable pinned shell: the SSO
    pill and the credential form.  The demo passes onClose (a gate does
    not) so the playground can dismiss them. */
function SignInDemoContent() {
  const { t } = useT();
  const [open, setOpen] = useState<"sso" | "password" | null>(null);
  return (
    <DemoCard>
      <div className="flex flex-wrap gap-2">
        <Button onClick={() => setOpen("sso")} variant="outline">
          {t("signIn.openSso")}
        </Button>
        <Button onClick={() => setOpen("password")} variant="outline">
          {t("signIn.openPassword")}
        </Button>
      </div>
      <SignInDialog
        brand="ZJDesign"
        ctaHref="#/feedback/signIn"
        ctaLabel={t("signIn.submit")}
        description={t("signIn.ssoDesc")}
        onClose={() => setOpen(null)}
        open={open === "sso"}
        requiredLabel={t("signIn.required")}
        title={t("signIn.title")}
      />
      <PasswordSignInDialog
        brand="ZJDesign"
        description={t("signIn.passwordDesc")}
        onClose={() => setOpen(null)}
        onSubmit={() => {
          toast(t("signIn.submitted"), "ok");
          setOpen(null);
        }}
        open={open === "password"}
        passwordLabel={t("signIn.password")}
        requiredLabel={t("signIn.required")}
        submitLabel={t("signIn.submit")}
        title={t("signIn.title")}
        usernameLabel={t("signIn.username")}
      />
    </DemoCard>
  );
}

/** The one confirm shape: a titled modal asking one question, the cancel /
    danger-action pair. */
function ConfirmDemoContent() {
  const { t } = useT();
  const [open, setOpen] = useState(false);
  return (
    <DemoCard>
      <Button onClick={() => setOpen(true)} variant="outline">
        {t("confirm.open")}
      </Button>
      <ConfirmDialog
        cancelLabel={t("modal.cancel")}
        confirmLabel={t("confirm.action")}
        message={t("confirm.message")}
        onCancel={() => setOpen(false)}
        onConfirm={() => {
          toast(t("confirm.done"), "ok");
          setOpen(false);
        }}
        open={open}
        title={t("confirm.title")}
      />
    </DemoCard>
  );
}

export function ModalDemo() {
  return <DemoDoc data={modalDocData} examples={modalExamples} playground={<ModalDemoContent />} />;
}

export function PopoverDemo() {
  return <DemoDoc data={popoverDocData} examples={popoverExamples} playground={<PopoverDemoContent />} />;
}

export function CollapseDemo() {
  return <DemoDoc data={collapseDocData} examples={collapseExamples} playground={<CollapseDemoContent />} />;
}

export function MobileMenuDemo() {
  return <DemoDoc data={mobileMenuDocData} examples={mobileMenuExamples} playground={<MobileMenuDemoContent />} />;
}

export function AlertDemo() {
  return <DemoDoc data={alertDocData} examples={alertExamples} playground={<AlertDemoContent />} />;
}

export function ToastDemo() {
  return <DemoDoc data={toastDocData} examples={toastExamples} playground={<ToastDemoContent />} />;
}

export function LightboxDemo() {
  return <DemoDoc data={lightboxRootDocData} examples={lightboxRootExamples} playground={<LightboxDemoContent />} />;
}

export function ClampRevealDemo() {
  return <DemoDoc data={clampRevealDocData} examples={clampRevealExamples} playground={<ClampRevealDemoContent />} />;
}

export function DrawerDemo() {
  return <DemoDoc data={drawerDocData} examples={drawerExamples} playground={<DrawerDemoContent />} />;
}

export function StatusRowDemo() {
  return <DemoDoc data={statusRowDocData} examples={statusRowExamples} playground={<StatusRowDemoContent />} />;
}

export function SignInDemo() {
  return <DemoDoc data={signInDocData} examples={signInExamples} playground={<SignInDemoContent />} />;
}

export function ConfirmDemo() {
  return <DemoDoc data={confirmDocData} examples={confirmExamples} playground={<ConfirmDemoContent />} />;
}
