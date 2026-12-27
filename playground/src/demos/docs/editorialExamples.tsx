// JSX scenario examples for editorial documentation — imported ONLY by the
// lazy editorial demo module (playground/src/demos/editorial.tsx).

import { AuthorCard, LockScreen, PostList, SiteNav } from "@hezhijie0327/zjdesign";
import { StoryBar } from "@hezhijie0327/zjdesign/layout";
import { FailedImage } from "@hezhijie0327/zjdesign/media";
import { ImageOff, UserRound } from "lucide-react";
import type { DemoDocExample } from "../../workbench/demoDocTypes.ts";

export const postListExamples: readonly DemoDocExample[] = [
  {
    id: "post-list-editorial-rows",
    titleKey: "demo.docsB.plExTitle",
    rationaleKey: "demo.docsB.plExWhy",
    filename: "PostListEditorialRows.tsx",
    code: `import { PostList } from "@hezhijie0327/zjdesign";

export function PostListEditorialRows() {
  return (
    <div
      onClickCapture={(event) => {
        if ((event.target as HTMLElement).closest("a")) event.preventDefault();
      }}
    >
      <PostList
        hrefFor={(item) => "#/feedback/post-list?post=" + item.slug}
        items={[
          {
            slug: "paper-optics-guide",
            title: "Paper optics and matte light",
            date: "2026-12-20",
            meta: "6 min read",
            category: "Design",
            description: "Static diffuse layers over cotton paper without washing out reading text.",
            tags: ["Design", "tokens", "optics"],
          },
          {
            slug: "sealed-envelope-notes",
            title: "Sealed dossiers in the browser",
            date: "2026-12-12",
            meta: "9 min read",
            category: "Security",
            locked: true,
            tags: ["Security", "crypto"],
          },
          {
            slug: "paper-deck-grammar",
            title: "Slides in the paper language",
            date: "2026-12-01",
            meta: "4 min read",
            deck: true,
            tags: ["Slides", "marp"],
          },
        ]}
      />
    </div>
  );
}
`,
    specimen: (
      <div
        onClickCapture={(event) => {
          if ((event.target as HTMLElement).closest("a")) event.preventDefault();
        }}
      >
        <PostList
          hrefFor={(item) => `#/feedback/post-list?post=${item.slug}`}
          items={[
            {
              slug: "paper-optics-guide",
              title: "Paper optics and matte light",
              date: "2026-12-20",
              meta: "6 min read",
              category: "Design",
              description: "Static diffuse layers over cotton paper without washing out reading text.",
              tags: ["Design", "tokens", "optics"],
            },
            {
              slug: "sealed-envelope-notes",
              title: "Sealed dossiers in the browser",
              date: "2026-12-12",
              meta: "9 min read",
              category: "Security",
              locked: true,
              tags: ["Security", "crypto"],
            },
            {
              slug: "paper-deck-grammar",
              title: "Slides in the paper language",
              date: "2026-12-01",
              meta: "4 min read",
              deck: true,
              tags: ["Slides", "marp"],
            },
          ]}
        />
      </div>
    ),
  },
];

export const authorCardExamples: readonly DemoDocExample[] = [
  {
    id: "author-card-cc-signoff",
    titleKey: "demo.docsB.acExTitle",
    rationaleKey: "demo.docsB.acExWhy",
    filename: "AuthorCardSignoff.tsx",
    code: `import { AuthorCard } from "@hezhijie0327/zjdesign";

export function AuthorCardSignoff() {
  return (
    <div className="w-full max-w-full">
      <AuthorCard
        className="mt-0"
        name="Zhijie He"
        postmark={{ top: "CC", bottom: "BY-NC-SA" }}
        seed="zj-author-signoff"
        subtitle="CC BY-NC-SA 4.0 · keep attribution when sharing"
        title="Written by Zhijie He"
      />
    </div>
  );
}
`,
    specimen: (
      <div className="w-full max-w-full">
        <AuthorCard
          className="mt-0"
          name="Zhijie He"
          postmark={{ top: "CC", bottom: "BY-NC-SA" }}
          seed="zj-author-signoff"
          subtitle="CC BY-NC-SA 4.0 · keep attribution when sharing"
          title="Written by Zhijie He"
        />
      </div>
    ),
  },
];

export const lockScreenExamples: readonly DemoDocExample[] = [
  {
    id: "lock-screen-standalone",
    titleKey: "demo.docsB.lsExTitle",
    rationaleKey: "demo.docsB.lsExWhy",
    filename: "LockScreenStandaloneForm.tsx",
    code: `import { LockScreen } from "@hezhijie0327/zjdesign";

export function LockScreenStandaloneForm() {
  return (
    <div className="w-full max-w-full">
      <LockScreen
        labels={{
          hide: "Hide example passphrase",
          show: "Reveal example passphrase",
          submit: "Unlock example note",
          title: "Example sealed letter",
        }}
        onSubmit={async (password) => password === "paper"}
        seed="docsb-lock-example"
      />
    </div>
  );
}
`,
    specimen: (
      <div className="w-full max-w-full">
        <LockScreen
          labels={{
            hide: "Hide example passphrase",
            show: "Reveal example passphrase",
            submit: "Unlock example note",
            title: "Example sealed letter",
          }}
          onSubmit={async (password) => password === "paper"}
          seed="docsb-lock-example"
        />
      </div>
    ),
  },
];

export const siteNavExamples: readonly DemoDocExample[] = [
  {
    id: "site-nav-static-header",
    titleKey: "demo.docsB.sn2ExTitle",
    rationaleKey: "demo.docsB.sn2ExWhy",
    filename: "SiteNavStaticHeader.tsx",
    code: `import { SiteNav } from "@hezhijie0327/zjdesign";

export function SiteNavStaticHeader() {
  const links = [
    { href: "/", label: "Home" },
    { href: "/projects/", label: "Projects" },
    { href: "/blogs/", label: "Writing", active: true },
    { href: "/about/", label: "About" },
  ];
  return (
    <div className="w-full max-w-full overflow-hidden rounded-card border border-line">
      <SiteNav
        brand={<span className="font-serif text-lg font-bold text-ink">ExampleBlog</span>}
        className="static"
        collapseKey="/blogs/"
        items={links}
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
        menuId="docsb-site-nav-example"
      />
    </div>
  );
}
`,
    specimen: <SiteNavStaticSpecimen />,
  },
];

function SiteNavStaticSpecimen() {
  const links = [
    { href: "/", label: "Home" },
    { href: "/projects/", label: "Projects" },
    { href: "/blogs/", label: "Writing", active: true },
    { href: "/about/", label: "About" },
  ];
  return (
    <div className="w-full max-w-full overflow-hidden rounded-card border border-line">
      <SiteNav
        brand={<span className="font-serif text-lg font-bold text-ink">ExampleBlog</span>}
        className="static"
        collapseKey="/blogs/"
        items={links}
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
        menuId="docsb-site-nav-example"
      />
    </div>
  );
}

export const storyBarExamples: readonly DemoDocExample[] = [
  {
    id: "story-bar-chapters",
    titleKey: "demo.docsB.sbExTitle",
    rationaleKey: "demo.docsB.sbExWhy",
    filename: "StoryBarChaptersStrip.tsx",
    code: `import { StoryBar } from "@hezhijie0327/zjdesign/layout";

export function StoryBarChaptersStrip() {
  return (
    <div className="w-full max-w-full overflow-hidden rounded-field border border-line">
      <StoryBar
        className="static block"
        label="EXAMPLE SECTIONS"
        onJump={(event) => {
          event.preventDefault();
        }}
        sections={[
          { id: "docsb-story-projects", no: "01", label: "Projects" },
          { id: "docsb-story-writing", no: "02", label: "Writing" },
          { id: "docsb-story-study", no: "03", label: "Study" },
          { id: "docsb-story-travels", no: "04", label: "Travels" },
        ]}
      />
    </div>
  );
}
`,
    specimen: (
      <div className="w-full max-w-full overflow-hidden rounded-field border border-line">
        <StoryBar
          className="static block"
          label="EXAMPLE SECTIONS"
          onJump={(event) => {
            event.preventDefault();
          }}
          sections={[
            { id: "docsb-story-projects", no: "01", label: "Projects" },
            { id: "docsb-story-writing", no: "02", label: "Writing" },
            { id: "docsb-story-study", no: "03", label: "Study" },
            { id: "docsb-story-travels", no: "04", label: "Travels" },
          ]}
        />
      </div>
    ),
  },
];

export const failedImageExamples: readonly DemoDocExample[] = [
  {
    id: "failed-image-slots",
    titleKey: "demo.docsB.fiExTitle",
    rationaleKey: "demo.docsB.fiExWhy",
    filename: "FailedImageSlotsExample.tsx",
    code: `import { FailedImage } from "@hezhijie0327/zjdesign/media";
import { ImageOff, UserRound } from "lucide-react";

export function FailedImageSlotsExample() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <FailedImage className="size-16 rounded-full ring-1 ring-line">
        <UserRound aria-hidden="true" className="size-6" />
      </FailedImage>
      <FailedImage
        alt="Cover photo unavailable"
        caption
        className="h-32 w-48 rounded-field border border-line"
      >
        <ImageOff aria-hidden="true" className="size-6" />
      </FailedImage>
    </div>
  );
}
`,
    specimen: (
      <div className="flex flex-wrap items-center gap-6">
        <FailedImage className="size-16 rounded-full ring-1 ring-line">
          <UserRound aria-hidden="true" className="size-6" />
        </FailedImage>
        <FailedImage alt="Cover photo unavailable" caption className="h-32 w-48 rounded-field border border-line">
          <ImageOff aria-hidden="true" className="size-6" />
        </FailedImage>
      </div>
    ),
  },
];
