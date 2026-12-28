import {
  AuthorCard,
  BackLink,
  Button,
  CommandPalette,
  Kbd,
  LockScreen,
  NotFound,
  PostList,
  SiteNav,
  TagList,
  toast,
  useIsMac,
  ViewAllLink,
} from "@hezhijie0327/zjdesign";
import { Wordmark } from "@hezhijie0327/zjdesign/brand";
import { GiscusComments, type GiscusConfig } from "@hezhijie0327/zjdesign/comments";
import { StoryBar } from "@hezhijie0327/zjdesign/layout";
import { Prose } from "@hezhijie0327/zjdesign/markdown";
import { FailedImage } from "@hezhijie0327/zjdesign/media";
import { FileText, FolderGit2, ImageOff, Search, UserRound } from "lucide-react";
import { useState } from "react";

import { useT } from "../lib/i18n.tsx";
import { DemoDoc } from "../workbench/DemoDoc.tsx";
import {
  authorCardDocData,
  commandPaletteDocData,
  failedImageDocData,
  giscusCommentsDocData,
  lockScreenDocData,
  notFoundDocData,
  postListDocData,
  proseDocData,
  siteNavDocData,
  storyBarDocData,
} from "./docs/editorialDocData.ts";
import {
  authorCardExamples,
  failedImageExamples,
  lockScreenExamples,
  postListExamples,
  siteNavExamples,
  storyBarExamples,
} from "./docs/editorialExamples.tsx";
import { DemoCard, DemoRow } from "./shared.tsx";

export function PostListDemo() {
  const { t } = useT();
  return (
    <DemoDoc
      data={postListDocData}
      examples={postListExamples}
      playground={
        <DemoCard>
          <div className="space-y-6">
            <DemoRow label="BackLink / TagList / ViewAllLink">
              <div className="space-y-4">
                <BackLink href="#/feedback/post-list" label={t("demo.editorial.backLink")} />
                <TagList
                  hrefFor={(tag) => `#/feedback/post-list?tag=${encodeURIComponent(tag)}`}
                  tags={["design-system", "tailwind", "paper-craft", "react"]}
                />
                <ViewAllLink className="mt-2" href="#/feedback/post-list" label={t("demo.editorial.viewAll")} />
              </div>
            </DemoRow>
            <DemoRow label="PostList">
              <PostList
                hrefFor={(item) => `#/feedback/post-list?post=${item.slug}`}
                items={[
                  {
                    slug: "warm-paper-tokens",
                    title: "Warm Paper, Ink & Amber Gold",
                    date: "2026-12-02",
                    dateLabel: "2026/12/02",
                    meta: "6 min read",
                    category: "Design",
                    description: "Packaging the four-app ZJ family design contract into one multi-entry npm package.",
                    tags: ["Design", "tokens", "css"],
                  },
                  {
                    slug: "sealed-envelopes",
                    title: "Browser-Side Argon2id + AES-GCM Envelopes",
                    date: "2026-11-18",
                    dateLabel: "2026/11/18",
                    meta: "8 min read",
                    category: "Security",
                    description: "Fail-closed build-time sealing with zero plaintext in release artifacts.",
                    tags: ["Security", "crypto"],
                    locked: true,
                  },
                  {
                    slug: "marpit-slides",
                    title: "Slides in the Paper Language",
                    date: "2026-10-29",
                    dateLabel: "2026/10/29",
                    meta: "5 min read",
                    category: "Slides",
                    tags: ["Slides", "marp"],
                    deck: true,
                  },
                ]}
              />
            </DemoRow>
          </div>
        </DemoCard>
      }
    />
  );
}

export function AuthorCardDemo() {
  return (
    <DemoDoc
      data={authorCardDocData}
      examples={authorCardExamples}
      playground={
        <DemoCard>
          <div className="space-y-4">
            <AuthorCard
              className="mt-0"
              name="Zhijie He"
              postmark={{ top: "CC", bottom: "BY-NC-SA" }}
              subtitle={
                <>
                  <a
                    className="transition-colors hover:text-accent"
                    href="https://creativecommons.org/licenses/by-nc-sa/4.0/"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    CC BY-NC-SA 4.0
                  </a>{" "}
                  · keep attribution and link when sharing
                </>
              }
              title="Written by Zhijie He"
            />
          </div>
        </DemoCard>
      }
    />
  );
}

export function NotFoundDemo() {
  const { t } = useT();
  return (
    <DemoDoc
      data={notFoundDocData}
      playground={
        <DemoCard>
          <NotFound
            className="py-10"
            onAction={() => {
              toast(t("demo.editorial.returnedHome"), "ok");
            }}
          />
        </DemoCard>
      }
    />
  );
}

// Reuses ZJBlog's `siteConfig.giscus` (src/config/site.ts). Theme stylesheets
// come from ZJDesign via the giscusThemeAssets() Vite plugin in vite.config.ts.
const BLOG_GISCUS = {
  repo: "hezhijie0327/ZJGiscus",
  repoId: "R_kgDOVj8x_A",
  category: "Announcements",
  categoryId: "DIC_kwDOVj8x_M4DKcp_",
} satisfies GiscusConfig;

export function GiscusCommentsDemo() {
  const { t } = useT();
  return (
    <DemoDoc
      data={giscusCommentsDocData}
      playground={
        <div className="space-y-6">
          <DemoCard>
            <DemoRow label={t("demo.display.giscusUnconfiguredLabel")}>
              <GiscusComments
                category=""
                categoryId=""
                className="mt-0 border-t-0 pt-0"
                repo=""
                repoId=""
                routeKey="demo-empty"
              />
            </DemoRow>
          </DemoCard>
          <DemoCard>
            <DemoRow label={t("demo.display.giscusConfiguredLabel")}>
              <GiscusComments {...BLOG_GISCUS} className="mt-0 border-t-0 pt-0" routeKey={window.location.pathname} />
            </DemoRow>
          </DemoCard>
        </div>
      }
    />
  );
}

const PALETTE_ITEMS = [
  {
    id: "blog-1",
    title: "Warm Paper & Token Cross-Fade",
    description: "Using @property color registrations for smooth 0.3s light/dark transitions.",
    tags: ["css", "tokens", "design"],
    badge: "Blog",
    icon: <FileText aria-hidden="true" className="size-4 shrink-0 text-ink-3" />,
  },
  {
    id: "proj-1",
    title: "ZJSearch",
    description: "AI research & meta-search console built on the ZJ family design system.",
    tags: ["search", "ai", "react"],
    badge: "Project",
    icon: <FolderGit2 aria-hidden="true" className="size-4 shrink-0 text-ink-3" />,
  },
  {
    id: "proj-2",
    title: "ZJKVM",
    description: "Browser USB KVM console using Web Serial and getUserMedia.",
    tags: ["hardware", "serial", "kvm"],
    badge: "Project",
    icon: <FolderGit2 aria-hidden="true" className="size-4 shrink-0 text-ink-3" />,
  },
];

export function CommandPaletteDemo() {
  const { t } = useT();
  const isMac = useIsMac();
  const [open, setOpen] = useState(false);

  return (
    <DemoDoc
      data={commandPaletteDocData}
      playground={
        <DemoCard>
          <div className="flex flex-wrap items-center gap-3">
            <Button onClick={() => setOpen(true)} variant="primary">
              <Search aria-hidden="true" className="size-4" />
              {t("demo.editorial.openPalette")}
            </Button>
            <span className="flex items-center gap-1.5 text-xs text-ink-3">
              <Kbd>{isMac ? "⌘" : "Ctrl"}</Kbd>+<Kbd>K</Kbd>
            </span>
          </div>
          <CommandPalette
            items={PALETTE_ITEMS}
            onOpenChange={setOpen}
            onSelect={(item) => {
              toast(`Selected: ${item.title}`, "ok");
            }}
            open={open}
          />
        </DemoCard>
      }
    />
  );
}

export function LockScreenDemo() {
  const { t } = useT();
  const [unlocked, setUnlocked] = useState(false);

  return (
    <DemoDoc
      data={lockScreenDocData}
      examples={lockScreenExamples}
      playground={
        <DemoCard>
          {unlocked ? (
            <div className="paper-contour mx-auto max-w-lg">
              <div className="paper-note px-7 py-8 text-center">
                <p className="font-serif text-lg font-semibold text-ink">{t("demo.editorial.lockOpened")}</p>
                <p className="mt-2 text-sm text-ink-2">{t("demo.editorial.lockMatched")}</p>
                <div className="mt-5">
                  <Button onClick={() => setUnlocked(false)} variant="outline">
                    {t("demo.editorial.sealAgain")}
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-center font-mono text-xs text-ink-3">{t("demo.editorial.lockHint")}</p>
              <LockScreen
                onSubmit={async (password) => {
                  if (password === "paper") {
                    setUnlocked(true);
                    return true;
                  }
                  return false;
                }}
                seed="playground-lock"
              />
            </div>
          )}
        </DemoCard>
      }
    />
  );
}

export function SiteNavDemo() {
  const { t } = useT();
  const [active, setActive] = useState("/blogs/");
  const links = [
    { href: "/", label: "Home" },
    { href: "/projects/", label: "Projects" },
    { href: "/blogs/", label: "Blog" },
    { href: "/about/", label: "About" },
  ];

  return (
    <DemoDoc
      data={siteNavDocData}
      examples={siteNavExamples}
      playground={
        <DemoCard className="p-0 overflow-hidden">
          <SiteNav
            brand={<Wordmark className="text-xl">ZJBlog</Wordmark>}
            className="static"
            collapseKey={active}
            items={links.map((item) => ({ ...item, active: item.href === active }))}
            linkComponent={({ href, className, ariaCurrent, onClick, children }) => (
              <button
                aria-current={ariaCurrent}
                className={className}
                onClick={() => {
                  onClick?.();
                  setActive(href);
                }}
                type="button"
              >
                {children}
              </button>
            )}
            menuId="demo-site-nav"
          />
          <p className="px-6 py-4 font-mono text-xs text-ink-3">
            {t("demo.editorial.activeRoute").replace("{route}", active)}
          </p>
        </DemoCard>
      }
    />
  );
}

export function StoryBarDemo() {
  return (
    <DemoDoc
      data={storyBarDocData}
      examples={storyBarExamples}
      playground={
        <DemoCard className="p-0 overflow-hidden">
          <StoryBar
            className="static block"
            label="SECTIONS"
            onJump={(e, id) => {
              e.preventDefault();
              toast(`Jump → #${id}`, "ok");
            }}
            sections={[
              { id: "projects", no: "01", label: "Projects" },
              { id: "blogs", no: "02", label: "Writing" },
              { id: "study", no: "03", label: "Study" },
              { id: "travels", no: "04", label: "Travels" },
            ]}
          />
        </DemoCard>
      }
    />
  );
}

const SAMPLE_PROSE_HTML = `
<h2>Build-time HTML Prose</h2>
<p>Rendered HTML carries <mark>highlighted phrases</mark>, keycaps like <kbd>⌘K</kbd>, and cloze blanks like <span class="blank">42</span>.</p>
<div class="callout callout-tip"><p class="callout-title">Delegated copy-code &amp; lightbox</p><p>Click Copy on the code card below — Prose wires clipboard copy and localized button feedback via event delegation.</p></div>
<div class="code-card" data-lang="ts"><div class="code-card-head"><span class="code-lang">ts</span><button class="copy-code" type="button">Copy</button></div><pre><code>export const theme = "warm-paper";</code></pre></div>
`;

export function ProseDemo() {
  return (
    <DemoDoc
      data={proseDocData}
      playground={
        <DemoCard>
          <Prose html={SAMPLE_PROSE_HTML} />
        </DemoCard>
      }
    />
  );
}

export function FailedImageDemo() {
  const { t } = useT();
  return (
    <DemoDoc
      data={failedImageDocData}
      examples={failedImageExamples}
      playground={
        <DemoCard>
          <div className="flex flex-wrap items-center gap-6">
            <FailedImage alt={t("demo.editorial.failedAltAvatar")} className="size-16 rounded-full ring-1 ring-line">
              <UserRound aria-hidden="true" className="size-6" />
            </FailedImage>
            <FailedImage
              alt={t("demo.editorial.failedAltCover")}
              caption
              className="h-32 w-56 rounded-xl border border-line"
            >
              <ImageOff aria-hidden="true" className="size-6" />
            </FailedImage>
          </div>
        </DemoCard>
      }
    />
  );
}
