// JSX scenario examples for atom documentation — imported ONLY by the lazy
// atoms demo module (playground/src/demos/atoms.tsx). Badge examples render only
// passive spans; Image examples use deterministic failure or data-URI sources.

import { Avatar, Badge, Image, ImageGrid } from "@hezhijie0327/zjdesign";
import { Bot, ImageOff } from "lucide-react";
import type { DemoDocExample } from "../../workbench/demoDocTypes.ts";

export const badgeExamples: readonly DemoDocExample[] = [
  {
    id: "badge-tone-faces",
    titleKey: "demo.docsB.bdgExMatrixTitle",
    rationaleKey: "demo.docsB.bdgExMatrixWhy",
    filename: "BadgeToneFacesSample.tsx",
    code: `import { Badge } from "@hezhijie0327/zjdesign";

export function BadgeToneFacesSample() {
  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex flex-wrap items-center gap-2">
        <Badge tone="neutral">Neutral</Badge>
        <Badge tone="accent">Accent</Badge>
        <Badge tone="ok">Ready</Badge>
        <Badge tone="warning">Pending</Badge>
        <Badge tone="danger">Failed</Badge>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Badge tone="neutral" variant="outline">Neutral</Badge>
        <Badge tone="accent" variant="outline">Accent</Badge>
        <Badge tone="ok" variant="outline">Ready</Badge>
        <Badge tone="warning" variant="outline">Pending</Badge>
        <Badge tone="danger" variant="outline">Failed</Badge>
      </div>
    </div>
  );
}
`,
    specimen: (
      <div className="flex flex-col gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="neutral">Neutral</Badge>
          <Badge tone="accent">Accent</Badge>
          <Badge tone="ok">Ready</Badge>
          <Badge tone="warning">Pending</Badge>
          <Badge tone="danger">Failed</Badge>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="neutral" variant="outline">
            Neutral
          </Badge>
          <Badge tone="accent" variant="outline">
            Accent
          </Badge>
          <Badge tone="ok" variant="outline">
            Ready
          </Badge>
          <Badge tone="warning" variant="outline">
            Pending
          </Badge>
          <Badge tone="danger" variant="outline">
            Failed
          </Badge>
        </div>
      </div>
    ),
  },
  {
    id: "badge-mono-xs",
    titleKey: "demo.docsB.bdgExMonoTitle",
    rationaleKey: "demo.docsB.bdgExMonoWhy",
    filename: "BadgeMonoReadouts.tsx",
    code: `import { Badge } from "@hezhijie0327/zjdesign";

export function BadgeMonoReadouts() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Badge mono size="xs" tone="accent">
        128.4k
      </Badge>
      <Badge mono tone="ok" variant="soft">
        v0.12.0
      </Badge>
      <Badge mono tone="neutral" variant="solid">
        #042
      </Badge>
    </div>
  );
}
`,
    specimen: (
      <div className="flex flex-wrap items-center gap-3">
        <Badge mono size="xs" tone="accent">
          128.4k
        </Badge>
        <Badge mono tone="ok" variant="soft">
          v0.12.0
        </Badge>
        <Badge mono tone="neutral" variant="solid">
          #042
        </Badge>
      </div>
    ),
  },
];

export const avatarExamples: readonly DemoDocExample[] = [
  {
    id: "avatar-grapheme-fallback",
    titleKey: "demo.docsB.avExTitle",
    rationaleKey: "demo.docsB.avExWhy",
    filename: "AvatarGraphemeFallbacks.tsx",
    code: `import { Avatar } from "@hezhijie0327/zjdesign";
import { Bot } from "lucide-react";

export function AvatarGraphemeFallbacks() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Avatar name="🧑‍💻 Ada" size="lg" />
      <Avatar name="Mo Lin" tone="neutral" />
      <Avatar fallback={<Bot aria-hidden="true" className="size-4" />} name="Assistant" size="lg" />
    </div>
  );
}
`,
    specimen: (
      <div className="flex flex-wrap items-center gap-4">
        <Avatar name="🧑‍💻 Ada" size="lg" />
        <Avatar name="Mo Lin" tone="neutral" />
        <Avatar fallback={<Bot aria-hidden="true" className="size-4" />} name="Assistant" size="lg" />
      </div>
    ),
  },
];

export const imageAtomExamples: readonly DemoDocExample[] = [
  {
    id: "image-failure-modes",
    titleKey: "demo.docsB.imgExFailTitle",
    rationaleKey: "demo.docsB.imgExFailWhy",
    filename: "ImageFailureSlotModes.tsx",
    code: `import { Image } from "@hezhijie0327/zjdesign";
import { ImageOff } from "lucide-react";

export function ImageFailureSlotModes() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Image
        alt="Missing cover"
        caption
        className="size-24 rounded-field"
        fallbackClassName="size-24 rounded-field"
        src=""
      />
      <Image
        alt="Offline asset"
        className="size-24 rounded-field"
        fallback={<ImageOff aria-hidden="true" className="size-6" />}
        fallbackClassName="size-24 rounded-field"
        src=""
      />
    </div>
  );
}
`,
    specimen: (
      <div className="flex flex-wrap items-center gap-4">
        <Image
          alt="Missing cover"
          caption
          className="size-24 rounded-field"
          fallbackClassName="size-24 rounded-field"
          src=""
        />
        <Image
          alt="Offline asset"
          className="size-24 rounded-field"
          fallback={<ImageOff aria-hidden="true" className="size-6" />}
          fallbackClassName="size-24 rounded-field"
          src=""
        />
      </div>
    ),
  },
  {
    id: "image-grid-passive",
    titleKey: "demo.docsB.imgExGridTitle",
    rationaleKey: "demo.docsB.imgExGridWhy",
    filename: "ImageGridPassiveWall.tsx",
    code: `import { ImageGrid } from "@hezhijie0327/zjdesign";

export function ImageGridPassiveWall() {
  const tile = (bg: string, label: string) =>
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 160 120'><rect width='160' height='120' fill='" +
        bg +
        "'/><circle cx='80' cy='60' r='30' fill='#c78b2a'/><text x='80' y='106' text-anchor='middle' font-size='12' fill='#3d3528'>" +
        label +
        "</text></svg>",
    );
  const items = [
    { src: tile("#f5efe2", "Alpha"), alt: "Alpha paper swatch" },
    { src: tile("#efe6d5", "Beta"), alt: "Beta paper swatch" },
    { src: tile("#e8dcc5", "Gamma"), alt: "Gamma paper swatch" },
    { src: tile("#f0e9db", "Delta"), alt: "Delta paper swatch" },
  ];
  return (
    <div className="w-full max-w-full">
      <ImageGrid columns={3} items={items} />
    </div>
  );
}
`,
    specimen: <ImageGridSpecimen />,
  },
];

function ImageGridSpecimen() {
  const tile = (bg: string, label: string) =>
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 160 120'><rect width='160' height='120' fill='${bg}'/><circle cx='80' cy='60' r='30' fill='#c78b2a'/><text x='80' y='106' text-anchor='middle' font-size='12' fill='#3d3528'>${label}</text></svg>`,
    );
  const items = [
    { src: tile("#f5efe2", "Alpha"), alt: "Alpha paper swatch" },
    { src: tile("#efe6d5", "Beta"), alt: "Beta paper swatch" },
    { src: tile("#e8dcc5", "Gamma"), alt: "Gamma paper swatch" },
    { src: tile("#f0e9db", "Delta"), alt: "Delta paper swatch" },
  ];
  return (
    <div className="w-full max-w-full">
      <ImageGrid columns={3} items={items} />
    </div>
  );
}
