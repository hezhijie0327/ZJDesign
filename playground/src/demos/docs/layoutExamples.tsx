// Curated JSX examples for layout.tsx component routes — imported ONLY by the
// lazy layout.tsx demo module. BackToTop and AppShell deliberately have no live
// examples here (avoid stacking fixed FABs or nested app chrome).

import { Footer, PageFrame } from "@hezhijie0327/zjdesign/layout";
import type { DemoDocExample } from "../../workbench/demoDocTypes.ts";

export const footerExamples: readonly DemoDocExample[] = [
  {
    id: "footer-children-override",
    titleKey: "demo.docsC.footerExChildrenTitle",
    rationaleKey: "demo.docsC.footerExChildrenWhy",
    filename: "FooterChildrenOverride.tsx",
    code: [
      'import { Footer } from "@hezhijie0327/zjdesign/layout";',
      "",
      "export function FooterChildrenOverride() {",
      "  return (",
      '    <div className="overflow-hidden rounded-card border border-line/60">',
      "      <Footer>",
      '        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">',
      '          <span className="font-medium text-ink-2">ZJDesign family chassis</span>',
      '          <a className="hover:text-accent" href="#/layout/page-frame">PageFrame</a>',
      '          <a className="hover:text-accent" href="#/layout/chassis">Chassis intents</a>',
      "        </div>",
      "      </Footer>",
      "    </div>",
      "  );",
      "}",
      "",
    ].join("\n"),
    specimen: (
      <div className="overflow-hidden rounded-card border border-line/60">
        <Footer>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <span className="font-medium text-ink-2">ZJDesign family chassis</span>
            <a className="hover:text-accent" href="#/layout/page-frame">
              PageFrame
            </a>
            <a className="hover:text-accent" href="#/layout/chassis">
              Chassis intents
            </a>
          </div>
        </Footer>
      </div>
    ),
  },
  {
    id: "footer-null-copyright-band",
    titleKey: "demo.docsC.footerExNullTitle",
    rationaleKey: "demo.docsC.footerExNullWhy",
    filename: "FooterNullCopyrightBand.tsx",
    code: [
      'import { Footer } from "@hezhijie0327/zjdesign/layout";',
      "",
      "export function FooterNullCopyrightBand() {",
      "  return (",
      '    <div className="overflow-hidden rounded-card border border-line/60">',
      "      <Footer copyright={null} />",
      "    </div>",
      "  );",
      "}",
      "",
    ].join("\n"),
    specimen: (
      <div className="overflow-hidden rounded-card border border-line/60">
        <Footer copyright={null} />
      </div>
    ),
  },
];

export const pageFrameExamples: readonly DemoDocExample[] = [
  {
    id: "page-frame-inner-measure-cap",
    titleKey: "demo.docsC.frameExCapTitle",
    rationaleKey: "demo.docsC.frameExCapWhy",
    filename: "PageFrameMeasureCap.tsx",
    code: [
      'import { PageFrame } from "@hezhijie0327/zjdesign/layout";',
      "",
      "export function PageFrameMeasureCap() {",
      "  return (",
      '    <div className="overflow-hidden rounded-card border border-line bg-bg">',
      '      <PageFrame className="py-6" mainClassName="max-w-[52ch]" width="full">',
      '        <p className="font-mono text-xs text-ink-3">width="full" outer track · mainClassName="max-w-[52ch]" inner cap</p>',
      '        <p className="mt-2 text-sm leading-relaxed text-ink-2">',
      "          The outer MEASURE track still fills to the frame edge while the inner .zj-page-frame-body keeps a readable line length.",
      "        </p>",
      "      </PageFrame>",
      "    </div>",
      "  );",
      "}",
      "",
    ].join("\n"),
    specimen: (
      <div className="overflow-hidden rounded-card border border-line bg-bg">
        <PageFrame className="py-6" mainClassName="max-w-[52ch]" width="full">
          <p className="font-mono text-xs text-ink-3">
            width=&quot;full&quot; outer track · mainClassName=&quot;max-w-[52ch]&quot; inner cap
          </p>
          <p className="mt-2 text-sm leading-relaxed text-ink-2">
            The outer MEASURE track still fills to the frame edge while the inner .zj-page-frame-body keeps a readable
            line length.
          </p>
        </PageFrame>
      </div>
    ),
  },
];
