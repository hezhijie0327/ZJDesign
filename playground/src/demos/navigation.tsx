import {
  Anchor,
  Breadcrumb,
  ContextMenu,
  Hotkey,
  HotkeyInput,
  Pagination,
  SideNav,
  Steps,
  Tree,
} from "@hezhijie0327/zjdesign";
import { FileText, FolderOpen, Home, Settings, User } from "lucide-react";
import { useState } from "react";
import { useT } from "../lib/i18n.tsx";
import { DemoCard, DemoRow } from "./shared.tsx";

export function BreadcrumbDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <Breadcrumb
        items={[
          { href: "#/", label: t("demo.nav.home") },
          { href: "#/", label: t("demo.nav.blogs") },
          { label: t("demo.nav.current") },
        ]}
      />
    </DemoCard>
  );
}

export function PaginationDemo() {
  const [page, setPage] = useState(5);
  const { t } = useT();
  return (
    <DemoCard>
      <div className="space-y-5">
        <DemoRow>
          <Pagination onPageChange={setPage} page={page} pageCount={20} />
        </DemoRow>
        <DemoRow label={t("demo.nav.paginationShort")}>
          <Pagination onPageChange={setPage} page={Math.min(page, 3)} pageCount={3} />
        </DemoRow>
      </div>
    </DemoCard>
  );
}

export function StepsDemo() {
  const [current, setCurrent] = useState(1);
  const { t } = useT();
  return (
    <DemoCard>
      <div className="space-y-5">
        <Steps
          current={current}
          items={[
            { description: t("demo.nav.step1Desc"), title: t("demo.nav.step1") },
            { description: t("demo.nav.step2Desc"), title: t("demo.nav.step2") },
            { description: t("demo.nav.step3Desc"), title: t("demo.nav.step3") },
          ]}
        />
        <button
          className="text-[13px] text-accent underline"
          onClick={() => setCurrent((c) => (c + 1) % 3)}
          type="button"
        >
          {t("demo.nav.stepAdvance")}
        </button>
      </div>
    </DemoCard>
  );
}

export function AnchorDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <Anchor
        items={[
          { id: "anchor-demo-1", label: t("demo.nav.anchorA"), level: 1 },
          { id: "anchor-demo-2", label: t("demo.nav.anchorB"), level: 2 },
        ]}
      />
      <div className="mt-6 space-y-8">
        <h3 className="font-serif text-lg font-bold text-ink" id="anchor-demo-1">
          {t("demo.nav.anchorA")}
        </h3>
        <h3 className="font-serif text-lg font-bold text-ink" id="anchor-demo-2">
          {t("demo.nav.anchorB")}
        </h3>
      </div>
    </DemoCard>
  );
}

export function SideNavDemo() {
  const [active, setActive] = useState("library");
  const { t } = useT();
  return (
    <DemoCard>
      <div className="max-w-60">
        <SideNav
          activeId={active}
          items={[
            { icon: <Home className="size-4" />, id: "library", label: t("demo.nav.sideLibrary") },
            { icon: <User className="size-4" />, id: "profile", label: t("demo.nav.sideProfile") },
            { icon: <Settings className="size-4" />, id: "settings", label: t("demo.nav.sideSettings") },
          ]}
          label={t("demoTitle.navigation.sideNav")}
        />
      </div>
      <button className="sr-only" onClick={() => setActive("library")} type="button">
        reset
      </button>
    </DemoCard>
  );
}

export function TreeDemo() {
  const [selected, setSelected] = useState<string>();
  const { t } = useT();
  return (
    <DemoCard>
      <div className="max-w-72">
        <Tree
          defaultExpanded={["src"]}
          label={t("demoTitle.navigation.tree")}
          nodes={[
            {
              children: [
                { id: "index", label: "index.ts", onSelect: () => setSelected("index") },
                {
                  children: [{ id: "deep", label: "deep.ts", onSelect: () => setSelected("deep") }],
                  id: "lib",
                  label: t("demo.nav.treeLib"),
                },
              ],
              id: "src",
              label: "src/",
            },
            {
              icon: <FileText className="size-3.5" />,
              id: "readme",
              label: "README.md",
              onSelect: () => setSelected("readme"),
            },
          ]}
          onSelect={setSelected}
          selectedId={selected}
        />
      </div>
    </DemoCard>
  );
}

export function ContextMenuDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <ContextMenu
        items={[
          { id: "open", label: t("demo.nav.ctxOpen"), onSelect: () => {} },
          { id: "rename", label: t("demo.nav.ctxRename"), onSelect: () => {} },
          { id: "delete", danger: true, label: t("demo.nav.ctxDelete"), onSelect: () => {} },
        ]}
      >
        <div className="grid h-32 cursor-context-menu place-items-center rounded-xl border border-dashed border-line bg-surface text-sm text-ink-2">
          {t("demo.nav.ctxHint")}
        </div>
      </ContextMenu>
    </DemoCard>
  );
}

export function HotkeyDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <DemoRow>
        <div className="flex flex-wrap items-center gap-6">
          <span className="flex items-center gap-2 text-sm text-ink-2">
            {t("demo.nav.hotkeyPalette")} <Hotkey keys={["⌘", "K"]} />
          </span>
          <span className="flex items-center gap-2 text-sm text-ink-2">
            {t("demo.nav.hotkeySearch")} <Hotkey keys={["Ctrl", "Shift", "P"]} />
          </span>
        </div>
      </DemoRow>
    </DemoCard>
  );
}

export function HotkeyInputDemo() {
  const [combo, setCombo] = useState<readonly string[]>(["Ctrl", "K"]);
  const { t } = useT();
  return (
    <DemoCard>
      <HotkeyInput label={t("demoTitle.navigation.hotkeyInput")} onValueChange={setCombo} value={combo} />
    </DemoCard>
  );
}

export function FolderIcon() {
  return <FolderOpen className="size-3.5" />;
}
