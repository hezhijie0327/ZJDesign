// JSX scenario examples for navigation documentation — imported ONLY by the
// lazy navigation demo module (playground/src/demos/navigation.tsx).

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
import { FolderOpen, Home, Settings } from "lucide-react";
import { useState } from "react";
import type { DemoDocExample } from "../../workbench/demoDocTypes.ts";

export const breadcrumbExamples: readonly DemoDocExample[] = [
  {
    id: "breadcrumb-docs-trail",
    titleKey: "demo.docsB.bcExBasicTitle",
    rationaleKey: "demo.docsB.bcExBasicWhy",
    filename: "BreadcrumbDocsTrail.tsx",
    code: `import { Breadcrumb } from "@hezhijie0327/zjdesign";

export function BreadcrumbDocsTrail() {
  return (
    <Breadcrumb
      label="Docs breadcrumb trail"
      items={[
        { label: "Design system", href: "#/tokens/palette" },
        { label: "Navigation", href: "#/navigation/breadcrumb" },
        { label: "Breadcrumb API" },
      ]}
    />
  );
}
`,
    specimen: (
      <Breadcrumb
        label="Docs breadcrumb trail"
        items={[
          { label: "Design system", href: "#/tokens/palette" },
          { label: "Navigation", href: "#/navigation/breadcrumb" },
          { label: "Breadcrumb API" },
        ]}
      />
    ),
  },
  {
    id: "breadcrumb-spa-link",
    titleKey: "demo.docsB.bcExSpaTitle",
    rationaleKey: "demo.docsB.bcExSpaWhy",
    filename: "BreadcrumbSpaTrail.tsx",
    code: `import { Breadcrumb } from "@hezhijie0327/zjdesign";

export function BreadcrumbSpaTrail() {
  return (
    <Breadcrumb
      label="SPA breadcrumb trail"
      linkComponent={({ href, className, children }) => (
        <a
          className={className}
          data-spa="1"
          href={href}
          onClick={(event) => event.preventDefault()}
        >
          {children}
        </a>
      )}
      items={[
        { label: "Workspace", href: "/workspace/" },
        { label: "Projects", href: "/workspace/projects/" },
        { label: "ZJDesign" },
      ]}
    />
  );
}
`,
    specimen: (
      <Breadcrumb
        label="SPA breadcrumb trail"
        linkComponent={({ href, className, children }) => (
          <a className={className} data-spa="1" href={href} onClick={(event) => event.preventDefault()}>
            {children}
          </a>
        )}
        items={[
          { label: "Workspace", href: "/workspace/" },
          { label: "Projects", href: "/workspace/projects/" },
          { label: "ZJDesign" },
        ]}
      />
    ),
  },
];

export const paginationExamples: readonly DemoDocExample[] = [
  {
    id: "pagination-compact-window",
    titleKey: "demo.docsB.pgExCompactTitle",
    rationaleKey: "demo.docsB.pgExCompactWhy",
    filename: "PaginationWindowCompact.tsx",
    code: `import { Pagination } from "@hezhijie0327/zjdesign";
import { useState } from "react";

export function PaginationWindowCompact() {
  const [page, setPage] = useState(7);
  return (
    <Pagination
      label="Compact archive pages"
      onPageChange={setPage}
      page={page}
      pageCount={42}
      siblings={1}
    />
  );
}
`,
    specimen: <PaginationWindowSpecimen />,
  },
  {
    id: "pagination-server-href",
    titleKey: "demo.docsB.pgExServerTitle",
    rationaleKey: "demo.docsB.pgExServerWhy",
    filename: "PaginationServerLinks.tsx",
    code: `import { Pagination } from "@hezhijie0327/zjdesign";
import { useState } from "react";

export function PaginationServerLinks() {
  const [page, setPage] = useState(5);
  return (
    <Pagination
      hasNext
      hrefFor={(p) => "?page=" + p}
      label="Server search pages"
      onPageChange={setPage}
      page={page}
      variant="labeled"
    />
  );
}
`,
    specimen: <PaginationServerSpecimen />,
  },
  {
    id: "pagination-arrows-slice",
    titleKey: "demo.docsB.pgExArrowsTitle",
    rationaleKey: "demo.docsB.pgExArrowsWhy",
    filename: "PaginationArrowsSlice.tsx",
    code: `import { Pagination } from "@hezhijie0327/zjdesign";
import { useState } from "react";

export function PaginationArrowsSlice() {
  const [page, setPage] = useState(2);
  return (
    <Pagination
      label="Client slice pages"
      labels={{ next: "Next slice", prev: "Previous slice" }}
      onPageChange={setPage}
      page={page}
      pageCount={6}
      variant="arrows"
    />
  );
}
`,
    specimen: <PaginationArrowsSpecimen />,
  },
];

function PaginationWindowSpecimen() {
  const [page, setPage] = useState(7);
  return <Pagination label="Compact archive pages" onPageChange={setPage} page={page} pageCount={42} siblings={1} />;
}

function PaginationServerSpecimen() {
  const [page, setPage] = useState(5);
  return (
    <Pagination
      hasNext
      hrefFor={(p) => `?page=${p}`}
      label="Server search pages"
      onPageChange={setPage}
      page={page}
      variant="labeled"
    />
  );
}

function PaginationArrowsSpecimen() {
  const [page, setPage] = useState(2);
  return (
    <Pagination
      label="Client slice pages"
      labels={{ next: "Next slice", prev: "Previous slice" }}
      onPageChange={setPage}
      page={page}
      pageCount={6}
      variant="arrows"
    />
  );
}

export const stepsExamples: readonly DemoDocExample[] = [
  {
    id: "steps-release-flow",
    titleKey: "demo.docsB.stepsExTitle",
    rationaleKey: "demo.docsB.stepsExWhy",
    filename: "StepsReleaseFlow.tsx",
    code: `import { Steps } from "@hezhijie0327/zjdesign";

export function StepsReleaseFlow() {
  return (
    <div className="w-full max-w-full">
      <Steps
        current={2}
        items={[
          { title: "Draft changeset", description: "Tokens and fragments updated" },
          { title: "Contract tests", description: "Token and material suites green" },
          { title: "Visual bench pass", description: "Five device tiers verified" },
          { title: "Publish package", description: "OIDC trusted release to npm" },
        ]}
      />
    </div>
  );
}
`,
    specimen: (
      <div className="w-full max-w-full">
        <Steps
          current={2}
          items={[
            { title: "Draft changeset", description: "Tokens and fragments updated" },
            { title: "Contract tests", description: "Token and material suites green" },
            { title: "Visual bench pass", description: "Five device tiers verified" },
            { title: "Publish package", description: "OIDC trusted release to npm" },
          ]}
        />
      </div>
    ),
  },
];

const ANCHOR_EX_ITEMS = [
  { id: "docsb-anchor-ex-setup", label: "Setup tokens", level: 1 as const },
  { id: "docsb-anchor-ex-theme", label: "Theme tiers", level: 2 as const },
];

export const anchorExamples: readonly DemoDocExample[] = [
  {
    id: "anchor-hash-safe-jump",
    titleKey: "demo.docsB.anchorExTitle",
    rationaleKey: "demo.docsB.anchorExWhy",
    filename: "AnchorHashSafeJump.tsx",
    code: `import { Anchor } from "@hezhijie0327/zjdesign";

export function AnchorHashSafeJump() {
  return (
    <div
      className="w-full max-w-full space-y-3"
      onClickCapture={(event) => {
        const link = (event.target as HTMLElement).closest("a");
        if (!link) return;
        event.preventDefault();
        const id = link.getAttribute("href")?.slice(1);
        if (id) document.getElementById(id)?.scrollIntoView({ block: "start", behavior: "instant" });
      }}
    >
      <div className="w-44 max-w-full">
        <Anchor
          items={[
            { id: "docsb-anchor-ex-setup", label: "Setup tokens", level: 1 },
            { id: "docsb-anchor-ex-theme", label: "Theme tiers", level: 2 },
          ]}
          label="Example on this page"
        />
      </div>
      <div className="space-y-2 text-xs text-ink-2">
        <h3 className="font-semibold text-ink" id="docsb-anchor-ex-setup">
          Setup tokens
        </h3>
        <p>Import the token stylesheet once at the app entry.</p>
        <h3 className="font-semibold text-ink" id="docsb-anchor-ex-theme">
          Theme tiers
        </h3>
        <p>Switch light, dark and black palettes via useTheme.</p>
      </div>
    </div>
  );
}
`,
    specimen: (
      <div
        className="w-full max-w-full space-y-3"
        onClickCapture={(event) => {
          const link = (event.target as HTMLElement).closest("a");
          if (!link) return;
          event.preventDefault();
          const id = link.getAttribute("href")?.slice(1);
          if (id) document.getElementById(id)?.scrollIntoView({ block: "start", behavior: "instant" });
        }}
      >
        <div className="w-44 max-w-full">
          <Anchor items={ANCHOR_EX_ITEMS} label="Example on this page" />
        </div>
        <div className="space-y-2 text-xs text-ink-2">
          <h3 className="font-semibold text-ink" id="docsb-anchor-ex-setup">
            Setup tokens
          </h3>
          <p>Import the token stylesheet once at the app entry.</p>
          <h3 className="font-semibold text-ink" id="docsb-anchor-ex-theme">
            Theme tiers
          </h3>
          <p>Switch light, dark and black palettes via useTheme.</p>
        </div>
      </div>
    ),
  },
];

function SideNavButtonSpecimen() {
  const [active, setActive] = useState("library");
  const items = [
    {
      id: "library",
      label: "Library",
      icon: <Home aria-hidden="true" className="size-4" />,
      trailing: "24",
      onClick: () => setActive("library"),
    },
    {
      id: "collections",
      label: "Collections",
      icon: <FolderOpen aria-hidden="true" className="size-4" />,
      trailing: "8",
      onClick: () => setActive("collections"),
    },
    {
      id: "settings",
      label: "Settings",
      icon: <Settings aria-hidden="true" className="size-4" />,
      onClick: () => setActive("settings"),
    },
  ];
  return (
    <div className="w-full max-w-full">
      <SideNav activeId={active} items={items} label="Example library rail" />
    </div>
  );
}

export const sideNavExamples: readonly DemoDocExample[] = [
  {
    id: "sidenav-button-rail",
    titleKey: "demo.docsB.snExBtnTitle",
    rationaleKey: "demo.docsB.snExBtnWhy",
    filename: "SideNavButtonRail.tsx",
    code: `import { SideNav } from "@hezhijie0327/zjdesign";
import { FolderOpen, Home, Settings } from "lucide-react";
import { useState } from "react";

export function SideNavButtonRail() {
  const [active, setActive] = useState("library");
  const items = [
    { id: "library", label: "Library", icon: <Home aria-hidden="true" className="size-4" />, trailing: "24", onClick: () => setActive("library") },
    { id: "collections", label: "Collections", icon: <FolderOpen aria-hidden="true" className="size-4" />, trailing: "8", onClick: () => setActive("collections") },
    { id: "settings", label: "Settings", icon: <Settings aria-hidden="true" className="size-4" />, onClick: () => setActive("settings") },
  ];
  return (
    <div className="w-full max-w-full">
      <SideNav activeId={active} items={items} label="Example library rail" />
    </div>
  );
}
`,
    specimen: <SideNavButtonSpecimen />,
  },
  {
    id: "sidenav-link-rail",
    titleKey: "demo.docsB.snExLinkTitle",
    rationaleKey: "demo.docsB.snExLinkWhy",
    filename: "SideNavLinkRows.tsx",
    code: `import { SideNav } from "@hezhijie0327/zjdesign";

export function SideNavLinkRows() {
  return (
    <div className="w-full max-w-full">
      <SideNav
        activeId="overview"
        items={[
          { id: "overview", label: "Overview", href: "/docs/overview" },
          { id: "tokens", label: "Tokens", href: "/docs/tokens", trailing: "39" },
          { id: "archive", label: "Archive", href: "/docs/archive", disabled: true },
        ]}
        label="Example docs links"
        linkComponent={({ href, className, children, ariaCurrent, onClick }) => (
          <a
            aria-current={ariaCurrent}
            className={className}
            href={href}
            onClick={(event) => {
              event.preventDefault();
              onClick?.();
            }}
          >
            {children}
          </a>
        )}
      />
    </div>
  );
}
`,
    specimen: (
      <div className="w-full max-w-full">
        <SideNav
          activeId="overview"
          items={[
            { id: "overview", label: "Overview", href: "/docs/overview" },
            { id: "tokens", label: "Tokens", href: "/docs/tokens", trailing: "39" },
            { id: "archive", label: "Archive", href: "/docs/archive", disabled: true },
          ]}
          label="Example docs links"
          linkComponent={({ href, className, children, ariaCurrent, onClick }) => (
            <a
              aria-current={ariaCurrent}
              className={className}
              href={href}
              onClick={(event) => {
                event.preventDefault();
                onClick?.();
              }}
            >
              {children}
            </a>
          )}
        />
      </div>
    ),
  },
];

function TreeSelectionSpecimen() {
  const [selected, setSelected] = useState<string | undefined>("index");
  return (
    <div className="w-full max-w-full">
      <Tree
        defaultExpanded={["src", "lib"]}
        label="Example source tree"
        nodes={[
          {
            id: "src",
            label: "src/",
            children: [
              { id: "index", label: "index.ts" },
              {
                id: "lib",
                label: "lib/",
                children: [
                  { id: "spring", label: "spring.ts" },
                  { id: "color", label: "color.ts" },
                ],
              },
            ],
          },
          { id: "readme", label: "README.md" },
        ]}
        onSelect={setSelected}
        selectedId={selected}
      />
    </div>
  );
}

export const treeExamples: readonly DemoDocExample[] = [
  {
    id: "tree-selection-leaves",
    titleKey: "demo.docsB.treeExSelTitle",
    rationaleKey: "demo.docsB.treeExSelWhy",
    filename: "TreeSelectionLeaves.tsx",
    code: `import { Tree } from "@hezhijie0327/zjdesign";
import { useState } from "react";

export function TreeSelectionLeaves() {
  const [selected, setSelected] = useState<string | undefined>("index");
  return (
    <div className="w-full max-w-full">
      <Tree
        defaultExpanded={["src", "lib"]}
        label="Example source tree"
        nodes={[
          {
            id: "src",
            label: "src/",
            children: [
              { id: "index", label: "index.ts" },
              {
                id: "lib",
                label: "lib/",
                children: [
                  { id: "spring", label: "spring.ts" },
                  { id: "color", label: "color.ts" },
                ],
              },
            ],
          },
          { id: "readme", label: "README.md" },
        ]}
        onSelect={setSelected}
        selectedId={selected}
      />
    </div>
  );
}
`,
    specimen: <TreeSelectionSpecimen />,
  },
  {
    id: "tree-disabled-nodes",
    titleKey: "demo.docsB.treeExDisTitle",
    rationaleKey: "demo.docsB.treeExDisWhy",
    filename: "TreeDisabledNodes.tsx",
    code: `import { Tree } from "@hezhijie0327/zjdesign";

export function TreeDisabledNodes() {
  return (
    <div className="w-full max-w-full">
      <Tree
        defaultExpanded={["root"]}
        label="Example permissions tree"
        nodes={[
          {
            id: "root",
            label: "Project workspace",
            children: [
              { id: "editable", label: "Drafts (editable)" },
              { id: "locked", label: "Release archive (locked)", disabled: true },
            ],
          },
        ]}
      />
    </div>
  );
}
`,
    specimen: (
      <div className="w-full max-w-full">
        <Tree
          defaultExpanded={["root"]}
          label="Example permissions tree"
          nodes={[
            {
              id: "root",
              label: "Project workspace",
              children: [
                { id: "editable", label: "Drafts (editable)" },
                { id: "locked", label: "Release archive (locked)", disabled: true },
              ],
            },
          ]}
        />
      </div>
    ),
  },
];

export const contextMenuExamples: readonly DemoDocExample[] = [
  {
    id: "context-menu-file-surface",
    titleKey: "demo.docsB.ctxExTitle",
    rationaleKey: "demo.docsB.ctxExWhy",
    filename: "ContextMenuFileSurface.tsx",
    code: `import { ContextMenu } from "@hezhijie0327/zjdesign";

export function ContextMenuFileSurface() {
  return (
    <ContextMenu
      items={[
        { id: "open", label: "Open file", onSelect: () => {} },
        { id: "duplicate", label: "Duplicate asset", onSelect: () => {} },
        { id: "rename", label: "Locked name", disabled: true },
        { id: "delete", label: "Delete asset", danger: true, onSelect: () => {} },
      ]}
    >
      <div className="grid h-24 w-full max-w-full cursor-context-menu place-items-center rounded-field border border-dashed border-line bg-surface px-3 text-center text-xs text-ink-2">
        Right-click this surface for actions
      </div>
    </ContextMenu>
  );
}
`,
    specimen: (
      <ContextMenu
        items={[
          { id: "open", label: "Open file", onSelect: () => {} },
          { id: "duplicate", label: "Duplicate asset", onSelect: () => {} },
          { id: "rename", label: "Locked name", disabled: true },
          { id: "delete", label: "Delete asset", danger: true, onSelect: () => {} },
        ]}
      >
        <div className="grid h-24 w-full max-w-full cursor-context-menu place-items-center rounded-field border border-dashed border-line bg-surface px-3 text-center text-xs text-ink-2">
          Right-click this surface for actions
        </div>
      </ContextMenu>
    ),
  },
];

export const hotkeyExamples: readonly DemoDocExample[] = [
  {
    id: "hotkey-prose-hints",
    titleKey: "demo.docsB.hkExTitle",
    rationaleKey: "demo.docsB.hkExWhy",
    filename: "HotkeyProseHints.tsx",
    code: `import { Hotkey } from "@hezhijie0327/zjdesign";

export function HotkeyProseHints() {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-ink-2">
      <span className="inline-flex flex-wrap items-center gap-2">
        Open palette <Hotkey keys={["Ctrl", "K"]} />
      </span>
      <span className="inline-flex flex-wrap items-center gap-2">
        Command search <Hotkey keys={["Ctrl", "Shift", "P"]} />
      </span>
    </div>
  );
}
`,
    specimen: (
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-ink-2">
        <span className="inline-flex flex-wrap items-center gap-2">
          Open palette <Hotkey keys={["Ctrl", "K"]} />
        </span>
        <span className="inline-flex flex-wrap items-center gap-2">
          Command search <Hotkey keys={["Ctrl", "Shift", "P"]} />
        </span>
      </div>
    ),
  },
];

function HotkeyControlledSpecimen() {
  const [keys, setKeys] = useState<readonly string[]>(["Ctrl", "K"]);
  return <HotkeyInput label="Primary command shortcut" onValueChange={setKeys} value={keys} />;
}

export const hotkeyInputExamples: readonly DemoDocExample[] = [
  {
    id: "hotkey-input-controlled",
    titleKey: "demo.docsB.hkiExControlledTitle",
    rationaleKey: "demo.docsB.hkiExControlledWhy",
    filename: "HotkeyInputControlled.tsx",
    code: `import { HotkeyInput } from "@hezhijie0327/zjdesign";
import { useState } from "react";

export function HotkeyInputControlled() {
  const [keys, setKeys] = useState<readonly string[]>(["Ctrl", "K"]);
  return (
    <HotkeyInput label="Primary command shortcut" onValueChange={setKeys} value={keys} />
  );
}
`,
    specimen: <HotkeyControlledSpecimen />,
  },
  {
    id: "hotkey-input-empty-disabled",
    titleKey: "demo.docsB.hkiExStatesTitle",
    rationaleKey: "demo.docsB.hkiExStatesWhy",
    filename: "HotkeyInputStates.tsx",
    code: `import { HotkeyInput } from "@hezhijie0327/zjdesign";

export function HotkeyInputStates() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <HotkeyInput label="Empty shortcut slot" />
      <HotkeyInput defaultValue={["Ctrl", "S"]} disabled label="Locked save shortcut" />
    </div>
  );
}
`,
    specimen: (
      <div className="flex flex-wrap items-center gap-4">
        <HotkeyInput label="Empty shortcut slot" />
        <HotkeyInput defaultValue={["Ctrl", "S"]} disabled label="Locked save shortcut" />
      </div>
    ),
  },
];
