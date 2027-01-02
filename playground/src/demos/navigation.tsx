import {
  Anchor,
  BareLink,
  Breadcrumb,
  Button,
  ContextMenu,
  Hotkey,
  HotkeyInput,
  Pagination,
  SideNav,
  Steps,
  Tree,
} from "@hezhijie0327/zjdesign";
import { ArrowRight, ArrowUpRight, FileText, Home, Settings, User } from "lucide-react";
import { useState } from "react";
import { useT } from "../lib/i18n.tsx";
import { DemoDoc } from "../workbench/DemoDoc.tsx";
import {
  anchorDocData,
  breadcrumbDocData,
  contextMenuDocData,
  hotkeyDocData,
  hotkeyInputDocData,
  paginationDocData,
  sideNavDocData,
  stepsDocData,
  treeDocData,
} from "./docs/navigationDocData.ts";
import {
  anchorExamples,
  breadcrumbExamples,
  contextMenuExamples,
  hotkeyExamples,
  hotkeyInputExamples,
  paginationExamples,
  sideNavExamples,
  stepsExamples,
  treeExamples,
} from "./docs/navigationExamples.tsx";
import { DemoCard, DemoRow } from "./shared.tsx";

export function BreadcrumbDemo() {
  const { t } = useT();
  return (
    <DemoDoc
      data={breadcrumbDocData}
      examples={breadcrumbExamples}
      playground={
        <DemoCard>
          <Breadcrumb
            items={[
              { href: "#/", label: t("demo.nav.home") },
              { href: "#/", label: t("demo.nav.blogs") },
              { label: t("demo.nav.current") },
            ]}
          />
        </DemoCard>
      }
    />
  );
}

export function PaginationDemo() {
  const [page, setPage] = useState(5);
  const { t } = useT();
  return (
    <DemoDoc
      data={paginationDocData}
      examples={paginationExamples}
      playground={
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
      }
    />
  );
}

export function StepsDemo() {
  const [current, setCurrent] = useState(1);
  const [horizontalCurrent, setHorizontalCurrent] = useState(1);
  const [compactCurrent, setCompactCurrent] = useState(1);
  const { t } = useT();
  const items = [
    { description: t("demo.nav.step1Desc"), title: t("demo.nav.step1") },
    { description: t("demo.nav.step2Desc"), title: t("demo.nav.step2") },
    { description: t("demo.nav.step3Desc"), title: t("demo.nav.step3") },
  ];
  return (
    <DemoDoc
      data={stepsDocData}
      examples={stepsExamples}
      playground={
        <DemoCard>
          <div className="space-y-5">
            <DemoRow label={t("demo.nav.stepVerticalLabel")}>
              <div className="space-y-4">
                <Steps current={current} items={items} />
                <div className="flex flex-wrap items-center gap-2">
                  <Button onClick={() => setCurrent((c) => (c + 1) % items.length)} size="sm" variant="outline">
                    {t("demo.nav.stepAdvanceAction")}
                    <ArrowRight aria-hidden="true" className="size-3.5" />
                  </Button>
                  <Button onClick={() => setCurrent(0)} size="sm" variant="ghost">
                    {t("demo.nav.stepReset")}
                  </Button>
                </div>
              </div>
            </DemoRow>
            <DemoRow label={t("demo.nav.stepHorizontalLabel")}>
              <div className="space-y-4">
                <Steps current={horizontalCurrent} items={items} orientation="horizontal" />
                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    onClick={() => setHorizontalCurrent((c) => (c + 1) % items.length)}
                    size="sm"
                    variant="outline"
                  >
                    {t("demo.nav.stepAdvanceAction")}
                    <ArrowRight aria-hidden="true" className="size-3.5" />
                  </Button>
                  <Button onClick={() => setHorizontalCurrent(0)} size="sm" variant="ghost">
                    {t("demo.nav.stepReset")}
                  </Button>
                </div>
              </div>
            </DemoRow>
            <DemoRow label={t("demo.nav.stepCompactLabel")}>
              <div className="space-y-4">
                <Steps current={compactCurrent} items={items} size="sm" />
                <div className="flex flex-wrap items-center gap-2">
                  <Button onClick={() => setCompactCurrent((c) => (c + 1) % items.length)} size="sm" variant="outline">
                    {t("demo.nav.stepAdvanceAction")}
                    <ArrowRight aria-hidden="true" className="size-3.5" />
                  </Button>
                  <Button onClick={() => setCompactCurrent(0)} size="sm" variant="ghost">
                    {t("demo.nav.stepReset")}
                  </Button>
                </div>
              </div>
            </DemoRow>
            <p className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs text-ink-3">
              <span>{t("demo.nav.stepPhaseStripHint")}</span>
              <BareLink
                className="inline-flex items-center gap-0.5 font-medium text-accent underline decoration-line underline-offset-2 transition-colors hover:decoration-accent"
                href="#/ai/run-header"
              >
                {t("demo.nav.stepPhaseStripLink")}
                <ArrowUpRight aria-hidden="true" className="size-3.5" />
              </BareLink>
            </p>
          </div>
        </DemoCard>
      }
    />
  );
}

export function AnchorDemo() {
  const { t } = useT();
  return (
    <DemoDoc
      data={anchorDocData}
      examples={anchorExamples}
      playground={
        <DemoCard>
          <div
            onClickCapture={(event) => {
              const link = (event.target as HTMLElement).closest("a");
              if (!link) return;
              event.preventDefault();
              const id = link.getAttribute("href")?.slice(1);
              if (id) document.getElementById(id)?.scrollIntoView({ block: "start", behavior: "instant" });
            }}
          >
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
          </div>
        </DemoCard>
      }
    />
  );
}

export function SideNavDemo() {
  const [active, setActive] = useState("library");
  const { t } = useT();
  return (
    <DemoDoc
      data={sideNavDocData}
      examples={sideNavExamples}
      playground={
        <DemoCard>
          <div className="max-w-60">
            <SideNav
              activeId={active}
              items={[
                {
                  icon: <Home className="size-4" />,
                  id: "library",
                  label: t("demo.nav.sideLibrary"),
                  onClick: () => setActive("library"),
                },
                {
                  icon: <User className="size-4" />,
                  id: "profile",
                  label: t("demo.nav.sideProfile"),
                  onClick: () => setActive("profile"),
                },
                {
                  icon: <Settings className="size-4" />,
                  id: "settings",
                  label: t("demo.nav.sideSettings"),
                  onClick: () => setActive("settings"),
                },
              ]}
              label={t("demoTitle.navigation.sideNav")}
            />
          </div>
        </DemoCard>
      }
    />
  );
}

export function TreeDemo() {
  const [selected, setSelected] = useState<string>();
  const { t } = useT();
  return (
    <DemoDoc
      data={treeDocData}
      examples={treeExamples}
      playground={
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
      }
    />
  );
}

export function ContextMenuDemo() {
  const { t } = useT();
  return (
    <DemoDoc
      data={contextMenuDocData}
      examples={contextMenuExamples}
      playground={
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
      }
    />
  );
}

export function HotkeyDemo() {
  const { t } = useT();
  return (
    <DemoDoc
      data={hotkeyDocData}
      examples={hotkeyExamples}
      playground={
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
      }
    />
  );
}

export function HotkeyInputDemo() {
  const [combo, setCombo] = useState<readonly string[]>(["Ctrl", "K"]);
  const { t } = useT();
  return (
    <DemoDoc
      data={hotkeyInputDocData}
      examples={hotkeyInputExamples}
      playground={
        <DemoCard>
          <HotkeyInput label={t("demoTitle.navigation.hotkeyInput")} onValueChange={setCombo} value={combo} />
        </DemoCard>
      }
    />
  );
}
