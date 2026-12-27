// Curated JSX examples for media/lightbox-direct — imported ONLY by the lazy
// media-lightbox.tsx demo module. Both examples start closed and keep triggers
// text-only Button stamps so existing thumbnail geometry probes stay unchanged.

import { Button } from "@hezhijie0327/zjdesign";
import { Lightbox, LightboxViewer } from "@hezhijie0327/zjdesign/media";
import { useState } from "react";
import type { DemoDocExample } from "../../workbench/demoDocTypes.ts";

const SVG_PLATE =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><rect width="320" height="180" fill="var(--surface)"/><rect x="20" y="20" width="172" height="140" rx="8" fill="var(--accent-soft)" stroke="var(--accent-strong)" stroke-width="3"/><circle cx="246" cy="90" r="44" fill="none" stroke="var(--accent-strong)" stroke-width="3"/></svg>';

const VIEWER_ITEMS = [
  { kind: "img" as const, src: "/media/paper-photo.webp", alt: "Warm cotton paper under soft light" },
  { kind: "img" as const, src: "/icons/icon-512.png", alt: "Family app icon at 512 pixels" },
  { kind: "svg" as const, alt: "Golden section vector diagram", html: SVG_PLATE },
];

function LightboxShellSpecimen() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)} variant="outline">
        Open custom media sheet
      </Button>
      <Lightbox
        label="Cotton paper detail preview"
        labels={{ fullscreen: "Enter preview fullscreen", exitFullscreen: "Exit preview fullscreen" }}
        onClose={() => setOpen(false)}
        open={open}
      >
        <div className="w-[min(86vw,32rem)] rounded-card border border-line bg-surface p-4 text-ink shadow-pop">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 pe-10">
            <p className="text-sm font-medium">Unframed cotton study · custom close</p>
            <Button onClick={() => setOpen(false)} size="sm" variant="outline">
              Close sheet
            </Button>
          </div>
          <img
            alt="Cotton paper texture detail"
            className="max-h-[58dvh] w-full rounded-field object-contain"
            src="/media/paper-photo.webp"
          />
        </div>
      </Lightbox>
    </>
  );
}

function LightboxViewerSpecimen() {
  const [index, setIndex] = useState<number | null>(null);
  return (
    <>
      <div className="flex flex-wrap gap-2">
        <Button onClick={() => setIndex(0)} variant="outline">
          Preview photo (index 0)
        </Button>
        <Button onClick={() => setIndex(2)} variant="outline">
          Preview vector (index 2)
        </Button>
      </div>
      {index !== null ? (
        <LightboxViewer initialIndex={index} items={VIEWER_ITEMS} onClose={() => setIndex(null)} />
      ) : null}
    </>
  );
}

export const lightboxDirectExamples: readonly DemoDocExample[] = [
  {
    id: "lightbox-shell-custom-panel",
    titleKey: "demo.docsC.lbShellExTitle",
    rationaleKey: "demo.docsC.lbShellExWhy",
    filename: "LightboxShellCustomPanel.tsx",
    code: [
      'import { Button } from "@hezhijie0327/zjdesign";',
      'import { Lightbox } from "@hezhijie0327/zjdesign/media";',
      'import { useState } from "react";',
      "",
      "export function LightboxShellCustomPanel() {",
      "  const [open, setOpen] = useState(false);",
      "",
      "  return (",
      "    <>",
      '      <Button onClick={() => setOpen(true)} variant="outline">Open custom media sheet</Button>',
      "      <Lightbox",
      '        label="Cotton paper detail preview"',
      '        labels={{ fullscreen: "Enter preview fullscreen", exitFullscreen: "Exit preview fullscreen" }}',
      "        onClose={() => setOpen(false)}",
      "        open={open}",
      "      >",
      '        <div className="w-[min(86vw,32rem)] rounded-card border border-line bg-surface p-4 text-ink shadow-pop">',
      '          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 pe-10">',
      '            <p className="text-sm font-medium">Unframed cotton study · custom close</p>',
      '            <Button onClick={() => setOpen(false)} size="sm" variant="outline">Close sheet</Button>',
      "          </div>",
      '          <img alt="Cotton paper texture detail" className="max-h-[58dvh] w-full rounded-field object-contain" src="/media/paper-photo.webp" />',
      "        </div>",
      "      </Lightbox>",
      "    </>",
      "  );",
      "}",
      "",
    ].join("\n"),
    specimen: <LightboxShellSpecimen />,
  },
  {
    id: "lightbox-viewer-mount-items",
    titleKey: "demo.docsC.lbViewerExTitle",
    rationaleKey: "demo.docsC.lbViewerExWhy",
    filename: "LightboxViewerMountGallery.tsx",
    code: [
      'import { Button } from "@hezhijie0327/zjdesign";',
      'import { LightboxViewer } from "@hezhijie0327/zjdesign/media";',
      'import { useState } from "react";',
      "",
      "export function LightboxViewerMountGallery() {",
      "  const [index, setIndex] = useState<number | null>(null);",
      "",
      "  return (",
      "    <>",
      '      <div className="flex flex-wrap gap-2">',
      '        <Button onClick={() => setIndex(0)} variant="outline">Preview photo (index 0)</Button>',
      '        <Button onClick={() => setIndex(2)} variant="outline">Preview vector (index 2)</Button>',
      "      </div>",
      "      {index !== null ? (",
      "        <LightboxViewer",
      "          initialIndex={index}",
      "          items={[",
      '            { kind: "img", src: "/media/paper-photo.webp", alt: "Warm cotton paper under soft light" },',
      '            { kind: "img", src: "/icons/icon-512.png", alt: "Family app icon at 512 pixels" },',
      "            {",
      '              kind: "svg",',
      '              alt: "Golden section vector diagram",',
      `              html: ${JSON.stringify(SVG_PLATE)},`,
      "            },",
      "          ]}",
      "          onClose={() => setIndex(null)}",
      "        />",
      "      ) : null}",
      "    </>",
      "  );",
      "}",
      "",
    ].join("\n"),
    specimen: <LightboxViewerSpecimen />,
  },
];
