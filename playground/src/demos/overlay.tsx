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
import { DemoCard, DemoRow } from "./shared.tsx";

export function ModalDemo() {
  const { t } = useT();
  const [open, setOpen] = useState(false);
  return (
    <DemoCard>
      <Button onClick={() => setOpen(true)} variant="outline">
        {t("overlay.openModal")}
      </Button>
      <Modal label={t("modal.title")} onClose={() => setOpen(false)} open={open}>
        <div className="p-6">
          <h3 className="mb-2 font-serif text-xl font-semibold">{t("modal.title")}</h3>
          <p className="text-sm text-ink-2">{t("modal.body")}</p>
          <div className="mt-5 flex justify-end gap-2">
            <Button onClick={() => setOpen(false)} variant="ghost">
              {t("modal.cancel")}
            </Button>
            <Button
              onClick={() => {
                setOpen(false);
                toast(t("toast.done"));
              }}
              variant="primary"
            >
              {t("modal.confirm")}
            </Button>
          </div>
        </div>
      </Modal>
    </DemoCard>
  );
}

export function PopoverDemo() {
  const { t } = useT();
  const [open, setOpen] = useState(false);
  const [openTitled, setOpenTitled] = useState(false);
  const anchorRef = useRef<HTMLButtonElement | null>(null);
  const anchorTitledRef = useRef<HTMLButtonElement | null>(null);
  return (
    <DemoCard>
      <div className="flex flex-wrap items-start gap-4">
        <div className="relative inline-block">
          <button
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line px-3 text-control"
            onClick={() => setOpen(true)}
            ref={anchorRef}
            type="button"
          >
            {t("demo.overlay.popoverTrigger")} <Check aria-hidden="true" className="size-3.5" />
          </button>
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
          <button
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line px-3 text-control"
            onClick={() => setOpenTitled(true)}
            ref={anchorTitledRef}
            type="button"
          >
            {t("overlay.popoverRow")} <ChevronDown aria-hidden="true" className="size-3.5" />
          </button>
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
      </div>
    </DemoCard>
  );
}

export function CollapseDemo() {
  const { t } = useT();
  const [open, setOpen] = useState(true);
  return (
    <DemoCard>
      <div className="space-y-6">
        <div>
          <button className={cn(META, "text-control")} onClick={() => setOpen((v) => !v)} type="button">
            {open ? t("overlay.hide") : t("overlay.show")}
          </button>
          <Collapse open={open}>
            <p className="pt-2 text-sm text-ink-2">{t("overlay.collapsed")}</p>
          </Collapse>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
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

export function MobileMenuDemo() {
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

export function AlertDemo() {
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

export function ToastDemo() {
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

export function LightboxDemo() {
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

export function ClampRevealDemo() {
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

export function DrawerDemo() {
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

export function StatusRowDemo() {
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
              <button
                className="inline-flex h-7 items-center rounded-full border border-line px-2.5 text-control text-ink-2 transition-colors hover:border-accent hover:text-accent"
                onClick={() => {
                  setRestarting(true);
                  window.setTimeout(() => {
                    setRestarting(false);
                  }, 1200);
                }}
                type="button"
              >
                {t("demo.overlay.restart")}
              </button>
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
export function SignInDemo() {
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
        ctaHref="#/overlay/signIn"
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
export function ConfirmDemo() {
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
