// The 14-slide spec: THE single edit point for the deck template's copy and
// layout. SpecStage renders it for the preview; lib/deckPptx.ts exports it to
// a .pptx. Geometry = design px on the 1920×1080 canvas; font sizes = px
// (the exporter halves px to pt); colors = DeckColor token keys.

import type { DeckColor, DeckEl, DeckRun, SlideSpec, TextEl } from "./types.ts";

type TextExtra = Partial<
  Pick<
    import("./types.ts").TextEl,
    "size" | "font" | "color" | "align" | "bold" | "lineHeight" | "charSpacing" | "valign" | "rotate"
  >
>;
type ShapeExtra = Partial<
  Pick<import("./types.ts").RectEl, "fill" | "alpha" | "line" | "radius" | "rotate" | "shadow" | "note" | "mark">
>;

const txt = (x: number, y: number, w: number, h: number, runs: DeckRun[], extra: TextExtra = {}): TextEl => ({
  t: "text",
  x,
  y,
  w,
  h,
  runs,
  ...extra,
});
const rect = (x: number, y: number, w: number, h: number, extra: ShapeExtra = {}): DeckEl => ({
  t: "rect",
  x,
  y,
  w,
  h,
  ...extra,
});
const oval = (x: number, y: number, w: number, h: number, extra: ShapeExtra = {}): DeckEl => ({
  t: "oval",
  x,
  y,
  w,
  h,
  ...extra,
});
const rule = (x: number, y: number, w: number, color: DeckColor, width = 1): DeckEl => ({
  t: "line",
  x,
  y,
  w,
  h: 0,
  color,
  width,
});
const vrule = (x: number, y: number, h: number, color: DeckColor, width = 1): DeckEl => ({
  t: "line",
  x,
  y,
  w: 0,
  h,
  color,
  width,
});

const eyebrow = (label: string, plate = false) =>
  txt(
    132,
    140,
    1036,
    32,
    [
      { text: "§ ", color: plate ? "plate-gold" : "accent" },
      { text: label, color: plate ? "plate-muted" : "ink-3" },
    ],
    { font: "mono", size: 18, charSpacing: 0.2 },
  );

const title = (text: string, plate = false) =>
  txt(132, 180, 1036, 92, [{ text, color: plate ? "plate-ink" : "ink" }], {
    font: "serif",
    size: 62,
    bold: true,
    lineHeight: 74,
  });

const metaRight = (label: string, plate = false) =>
  txt(1288, 232, 500, 32, [{ text: label, color: plate ? "plate-muted" : "ink-3" }], {
    font: "mono",
    size: 17,
    align: "right",
  });

export const SLIDES: SlideSpec[] = [
  // ============ 01 · 封面 ============
  {
    kind: "封面",
    layout: "COVER",
    surface: "plate",
    chrome: "cover",
    notes:
      "开场:这套模板就是设计语言本身——暖纸打底、墨色写字、琥珀金只点一次。封面用墨版压场,邮戳与金色记号笔是仅有的两处装饰。",
    title: txt(
      132,
      348,
      1170,
      260,
      [
        { text: "暖纸、墨色,与", color: "plate-ink", break: true },
        { text: "琥珀金", color: "plate-ink" },
        { text: "。", color: "plate-ink" },
      ],
      { font: "serif", size: 108, bold: true, lineHeight: 125 },
    ),
    els: [
      // 邮戳:虚线外圈 + 实线内圈 + 真实信息
      oval(1446, 122, 266, 266, { line: { color: "plate-muted", width: 2, dash: true }, rotate: 8 }),
      oval(1472, 148, 214, 214, { line: { color: "plate-muted", width: 1 }, rotate: 8 }),
      txt(
        1446,
        122,
        266,
        266,
        [
          { text: "ZJ · FAMILY", color: "plate-muted", size: 17, break: true },
          { text: "2026.12", color: "plate-muted", size: 28, bold: true, font: "serif", break: true },
          { text: "四端共用 · V1.0", color: "plate-muted", size: 15 },
        ],
        { font: "mono", align: "center", valign: "middle", charSpacing: 0.1, rotate: 8 },
      ),
      txt(
        132,
        296,
        900,
        32,
        [
          { text: "§ ", color: "plate-gold" },
          { text: "ZJDESIGN SYSTEM · 演示模板", color: "plate-muted" },
        ],
        { font: "mono", size: 18, charSpacing: 0.2 },
      ),
      // marker strip under 琥珀金 (second title line)
      rect(106, 478, 396, 96, { fill: "soft", alpha: 74, mark: true, rotate: -0.5 }),
      txt(
        132,
        648,
        1090,
        130,
        [
          {
            text: "一份给 ZJBlog / ZJKVM / ZJSearch / ZJStudio 共用的演示模板——14 种版式,纸的语言,家族的契约。",
            color: "plate-muted",
          },
        ],
        { font: "serif", size: 30, lineHeight: 48 },
      ),
      txt(
        132,
        800,
        1000,
        30,
        [{ text: "1920 × 1080 · 14 版式      —      ZERO-WEBFONT · TOKEN-DRIVEN", color: "plate-faint" }],
        { font: "mono", size: 17, charSpacing: 0.06 },
      ),
      txt(1380, 552, 404, 210, [{ text: "ZJ", color: "ghost" }], { font: "mono", size: 200, bold: true }),
    ],
  },

  // ============ 02 · 目录 ============
  {
    kind: "目录",
    layout: "AGENDA",
    surface: "paper",
    chrome: "default",
    notes: "目录版式:胶片数字编号(齿孔边框),金与石板灰交替;每行说明用 mono 小字,讲真实来源。",
    title: title("今天讲什么。"),
    els: [
      eyebrow("AGENDA · 目录"),
      metaRight("六章 · 约二十分钟"),
      ...(
        [
          ["01", "设计原则", "暖纸 × 墨 × 琥珀金 — DESIGN.md §1"],
          ["02", "Token 契约", "三层色阶 · 零 webfont 字体栈 — DESIGN.md §2"],
          ["03", "纸语言", "撕边 · 胶带 · 记号笔 · 邮戳 — paper.css"],
          ["04", "版式清单", "14 种幻灯片版式,即拿即用 — 本模板"],
          ["05", "接入指引", "tokens → fragments → 组件 — README"],
          ["06", "治理与发布", "lint → check → test → build — AGENTS.md"],
        ] as const
      ).flatMap(([n, t, d], i): DeckEl[] => {
        const y = 318 + i * 109;
        const c: DeckColor = i % 2 === 0 ? "accent" : "slate";
        return [
          rect(132, y + 8, 104, 74, { line: { color: c, width: 1, dash: true }, radius: 8 }),
          txt(132, y + 8, 104, 74, [{ text: n, color: c }], {
            font: "mono",
            size: 26,
            bold: true,
            align: "center",
            valign: "middle",
          }),
          txt(274, y, 520, 90, [{ text: t, color: "ink" }], { font: "serif", size: 31, bold: true, valign: "middle" }),
          txt(821, y, 820, 90, [{ text: d, color: "ink-3" }], { font: "mono", size: 18, valign: "middle" }),
          ...(i < 5 ? [rule(147, y + 102, 1606, "line", 0.5)] : []),
        ];
      }),
    ],
  },

  // ============ 03 · 章节 ============
  {
    kind: "章节",
    layout: "CHAPTER",
    surface: "plate",
    chrome: "default",
    notes: "章节版式:镂空描边的巨大章节号做水印,金短规线 + 衬线大标题。每个新章节翻一页,节奏感靠它。",
    title: txt(132, 420, 1000, 116, [{ text: "设计原则", color: "plate-ink" }], {
      font: "serif",
      size: 84,
      bold: true,
    }),
    els: [
      txt(1290, 156, 530, 460, [{ text: "01", color: "ghost" }], { font: "mono", size: 430, bold: true }),
      txt(
        132,
        377,
        700,
        32,
        [
          { text: "§ ", color: "plate-gold" },
          { text: "CHAPTER · 第一章", color: "plate-muted" },
        ],
        { font: "mono", size: 18, charSpacing: 0.2 },
      ),

      rect(132, 590, 112, 5, { fill: "plate-gold", rotate: -1 }),
      txt(
        132,
        641,
        820,
        110,
        [{ text: "一页只讲一件事:暖纸打底,墨色写字,琥珀金只给最重要的那一个词。", color: "plate-muted" }],
        { font: "serif", size: 30, lineHeight: 48 },
      ),
    ],
  },

  // ============ 04 · 内容 ============
  {
    kind: "内容",
    layout: "CONTENT",
    surface: "paper",
    chrome: "default",
    notes:
      "标准内容版式:左侧眉标 + 衬线标题 + 引导句,右侧正文与破折号列表;需要图时画结构图(这里是三层组件体系),不用截图。",
    title: title("三层物理模型。"),
    els: [
      eyebrow("01 · 设计原则"),
      metaRight("AGENTS.md · PROJECT"),
      txt(
        132,
        322,
        627,
        165,
        [{ text: "组件像物质一样分层:上层只依赖下层,永不越级——tokens 与 styles 是最底层的地基。", color: "ink-2" }],
        { font: "serif", size: 30, lineHeight: 48 },
      ),
      ...[
        [
          { text: "– ", color: "accent", bold: true },
          { text: "atoms 不 import ", color: "ink-2" },
          { text: "elements / matter", color: "ink-2", bold: true },
          { text: "——基础原子零子组件依赖。", color: "ink-2" },
        ],
        [
          { text: "– ", color: "accent", bold: true },
          { text: "matter 只从 ", color: "ink-2" },
          { text: "elements + atoms", color: "ink-2", bold: true },
          { text: " 组合,业务场景不手搓控件。", color: "ink-2" },
        ],
        [
          { text: "– ", color: "accent", bold: true },
          { text: "components/index.ts 是兼容桶——", color: "ink-2" },
          { text: "宿主导入路径永不变", color: "ink-2", bold: true },
          { text: "。", color: "ink-2" },
        ],
      ].map(
        (runs, i): DeckEl =>
          txt(132, 505 + i * 86, 640, 80, runs as DeckRun[], { font: "sans", size: 26, lineHeight: 40 }),
      ),
      ...(["零图表依赖", "零状态库", "零 webfont"] as const).flatMap((t, i): DeckEl[] => [
        rect(132 + i * 220, 810, 200, 56, { line: { color: "line", width: 1 }, radius: 999, fill: "bg" }),
        txt(132 + i * 220, 810, 200, 56, [{ text: t, color: "ink-2" }], {
          font: "sans",
          size: 24,
          align: "center",
          valign: "middle",
        }),
      ]),
      ...[
        ["matter", "业务场景 · WeatherCard / Dashboard / CommandPalette", true],
        ["elements", "控件与容器 · Modal / Table / Select / Tabs", false],
        ["atoms", "基础原子 · Text / Button / Badge / Spinner", false],
        ["tokens + styles", "家族契约 · tokens.css / fragments.ts", false],
      ].flatMap(([name, desc, hot], i) => {
        const y = 316 + i * 120;
        const hotb = hot as boolean;
        return [
          rect(842, y, 946, 95, {
            fill: hotb ? "soft" : "surface",
            line: { color: hotb ? "gold" : "line", width: hotb ? 2 : 1 },
            radius: 17,
          }),
          txt(866, y, 300, 95, [{ text: name as string, color: hotb ? "contrast" : "ink" }], {
            font: "mono",
            size: 26,
            bold: true,
            valign: "middle",
          }),
          txt(1180, y, 590, 95, [{ text: desc as string, color: hotb ? "accent" : "ink-3" }], {
            font: "sans",
            size: 23,
            valign: "middle",
            align: "right",
          }),
        ];
      }),
    ],
  },

  // ============ 05 · 双栏 ============
  {
    kind: "双栏",
    layout: "TWO-COL",
    surface: "paper",
    chrome: "default",
    notes: "双栏版式:左边数字步骤(手绘斜接线),右边便签纸压胶带;便签上放行动清单,勾选框是真实语义元素。",
    title: title("把模板用起来。"),
    els: [
      eyebrow("05 · 接入指引"),
      ...(
        [
          ["1", "装主题", "引入 @hezhijie0327/zjdesign/tokens,一次拿到全部色板、字体栈与纸语言样式。"],
          ["2", "用碎片", "EYEBROW / CARD / BTN_PRIMARY 这些家族 fragments 直接复用,不手写长类名。"],
          ["3", "组版式", "本模板的 14 种版式就是示例:改文案、换数据、直接讲;图表全部手绘 SVG。"],
        ] as const
      ).flatMap(([n, t, d], i): DeckEl[] => {
        const y = 330 + i * 204;
        return [
          ...(i > 0
            ? [{ t: "line" as const, x: 177, y: y - 62, w: 20, h: 52, color: "line" as const, width: 1, rotate: -14 }]
            : []),
          oval(132, y, 90, 90, { fill: "surface", line: { color: "gold", width: 3 } }),
          txt(132, y, 90, 90, [{ text: n, color: "accent" }], {
            font: "mono",
            size: 28,
            bold: true,
            align: "center",
            valign: "middle",
          }),
          txt(242, y - 4, 690, 58, [{ text: t, color: "ink" }], { font: "serif", size: 30, bold: true }),
          txt(242, y + 60, 713, 122, [{ text: d, color: "ink-2" }], { font: "sans", size: 22, lineHeight: 36 }),
        ];
      }),
      rect(1073, 331, 713, 570, { note: true }),
      ...[0, 1, 2, 3, 4].map((i) => rule(1109, 492 + i * 60, 640, "line", 0.5)),
      rect(1238, 317, 166, 26, { fill: "soft", alpha: 8, rotate: -4 }),
      rect(1541, 320, 130, 26, { fill: "soft", alpha: 8, rotate: 5 }),
      txt(1130, 380, 605, 60, [{ text: "发布前自检清单", color: "ink" }], { font: "serif", size: 30, bold: true }),
      ...(
        [
          ["lint 通过(biome check)", true],
          ["check 通过(tsc --noEmit)", true],
          ["test 通过(vitest / jsdom)", true],
          ["build 通过,OIDC 直发 npm", false],
        ] as [string, boolean][]
      )
        .flatMap(([t, done], i): DeckEl[] => {
          const y = 574 + i * 82;
          const box = rect(1138, y + 6, 38, 38, {
            radius: 10,
            line: { color: "ink-3", width: done ? 2.5 : 1.5, dash: !done },
          });
          const check = done
            ? [
                txt(1138, y + 4, 38, 42, [{ text: "✓", color: "ok" }], {
                  font: "sans",
                  size: 26,
                  bold: true,
                  align: "center",
                  valign: "middle",
                }),
              ]
            : [];
          return [
            box,
            ...check,
            txt(1209, y, 560, 50, [{ text: t as string, color: "ink-2" }], {
              font: "sans",
              size: 24,
              valign: "middle",
            }),
          ];
        })
        .flat(),
    ],
  },

  // ============ 06 · 卡片网格 ============
  {
    kind: "卡片网格",
    layout: "CARDS",
    surface: "paper",
    chrome: "default",
    notes: "卡片网格版式:每张卡上半是活的演示物(不是截图),下半是名称与 mono 类名。这里顺便把纸语言四要素讲一遍。",
    title: title("纸的四件小事。"),
    els: [
      eyebrow("03 · 纸语言"),
      metaRight("paper.css · 装饰只占空白"),
      ...[
        {
          name: "胶带",
          desc: "半透明纸胶带压住纸边;位置与 ±4..7° 倾角由 seed 物理决定,永不随机。",
          cls: ".tape · tapePhysics(seed)",
        },
        {
          name: "撕边纸",
          desc: "clip-path 撕边 + 横线格;阴影走 drop-shadow,因为 clip 会切掉盒阴影。",
          cls: ".paper-note",
        },
        {
          name: "记号笔",
          desc: "撕边金条扫过关键词,带 −0.5° 手压倾角;2026-12 起是唯一的文字强调。",
          cls: ".mark-highlight",
        },
        { name: "邮戳", desc: "虚线外圈 + 实线内圈;它承载真实日期信息,所以不做 aria-hidden。", cls: ".paper-postmark" },
      ].flatMap((c, i) => {
        const x = 132 + i * 429;
        const art =
          i === 0
            ? [
                rect(x + 70, 380, 259, 137, { fill: "surface", line: { color: "line", width: 1 } }),
                rect(x + 108, 368, 138, 26, { fill: "soft", alpha: 8, rotate: -4 }),
                rect(x + 268, 371, 100, 26, { fill: "soft", alpha: 8, rotate: 6 }),
              ]
            : i === 1
              ? [
                  rect(x + 70, 374, 259, 144, { note: true }),
                  rule(x + 96, 428, 208, "line", 0.5),
                  rule(x + 96, 462, 208, "line", 0.5),
                  rule(x + 96, 496, 208, "line", 0.5),
                ]
              : i === 2
                ? [
                    rect(x + 69, 442, 260, 74, { fill: "soft", mark: true, rotate: -0.5 }),
                    txt(x + 34, 430, 331, 80, [{ text: "琥珀金", color: "ink" }], {
                      font: "serif",
                      size: 44,
                      bold: true,
                      align: "center",
                    }),
                  ]
                : [
                    oval(x + 106, 360, 188, 188, { line: { color: "ink-3", width: 1.5, dash: true }, rotate: -6 }),
                    oval(x + 127, 381, 146, 146, { line: { color: "ink-3", width: 1 }, rotate: -6 }),
                    txt(
                      x + 106,
                      360,
                      188,
                      188,
                      [
                        { text: "SEALED", color: "ink-3", size: 15, break: true },
                        { text: "2026.12", color: "ink-3", size: 15 },
                      ],
                      { font: "mono", align: "center", valign: "middle", charSpacing: 0.1, rotate: -6 },
                    ),
                  ];
        return [
          rect(x, 305, 400, 626, { fill: "surface", line: { color: "line", width: 1 }, radius: 23, shadow: true }),
          ...art,
          rule(x + 34, 602, 331, "line", 0.5),
          txt(x + 34, 622, 331, 56, [{ text: c.name, color: "ink" }], { font: "serif", size: 27, bold: true }),
          txt(x + 34, 688, 334, 150, [{ text: c.desc, color: "ink-2" }], { font: "sans", size: 19, lineHeight: 33 }),
          rect(x + 34, 849, 331, 52, { fill: "soft", radius: 12 }),
          txt(x + 34, 849, 331, 52, [{ text: c.cls, color: "accent" }], {
            font: "mono",
            size: 16,
            align: "center",
            valign: "middle",
          }),
        ];
      }),
    ],
  },

  // ============ 07 · 数据 ============
  {
    kind: "数据",
    layout: "STATS",
    surface: "paper",
    chrome: "default",
    notes:
      "数据版式:上下 hairline 夹住的四格指标,衬线大数字;金色只给单位。数字必须真实或标注示例——这里的数字来自 AGENTS.md,是真的。",
    title: title("按数字看包。"),
    els: [
      eyebrow("README · 数字"),
      rule(132, 338, 1656, "line"),
      ...(
        [
          ["17", " 个", "JS 子路径入口", "组件按域拆分,消费者按需引入,不为用不到的字节付费。"],
          ["1", " 个", "CSS tokens 入口", "色板、纸语言、打印样式随包分发,四端逐字节一致。"],
          ["3", " 层", "组件体系", "atoms → elements → matter,严格分层、只向下依赖。"],
          ["4", " 端", "家族应用", "ZJBlog · ZJKVM · ZJSearch · ZJStudio,全部 pin latest。"],
        ] as const
      ).flatMap(([v, u, l, d], i): DeckEl[] => {
        const x = 132 + i * 417;
        return [
          txt(
            x,
            396,
            380,
            140,
            [
              { text: v, color: "ink", size: 96, font: "latin-serif" },
              { text: u, color: "accent", size: 40 },
            ],
            { font: "serif", bold: true },
          ),
          txt(x, 552, 374, 56, [{ text: l, color: "ink" }], { font: "sans", size: 24, bold: true }),
          txt(x, 618, 362, 146, [{ text: d, color: "ink-2" }], { font: "sans", size: 19, lineHeight: 30 }),
          ...(i > 0 ? [vrule(x - 15, 374, 390, "line")] : []),
        ];
      }),
      rule(132, 772, 1656, "line"),
      txt(132, 800, 950, 30, [{ text: "数据来源:AGENTS.md · 2026-12 · @hezhijie0327/zjdesign", color: "ink-3" }], {
        font: "mono",
        size: 17,
      }),
    ],
  },

  // ============ 08 · 图表 ============
  {
    kind: "图表",
    layout: "CHART",
    surface: "paper",
    chrome: "default",
    notes: "图表版式:金色永远只给主系列,对照系列取 chart 伙伴色阶。示例数据必须在图上标注,不冒充真实指标。",
    title: title("一张手绘图表。"),
    els: [
      eyebrow("CHART · 图表版式"),
      metaRight("数据可替换 · 双端一致"),
      rect(132, 302, 1058, 641, { fill: "surface", line: { color: "line", width: 1 }, radius: 23, shadow: true }),
      {
        t: "chart",
        x: 167,
        y: 338,
        w: 993,
        h: 511,
        max: 100,
        labels: ["Q1", "Q2", "Q3", "Q4"],
        series: [
          { name: "主系列 · 琥珀金", color: "gold", values: [62, 78, 58, 88] },
          { name: "对照系列 · 石板灰", color: "slate", values: [40, 52, 46, 60] },
        ],
      },
      txt(167, 872, 950, 30, [{ text: "示例数据(demo data)· 仅为版式演示,不代表真实指标", color: "ink-3" }], {
        font: "mono",
        size: 17,
      }),
      ...[
        { sw: "gold", dash: false, t: "主系列 · 琥珀金", d: "永远只有一条金色主线;它就是这一页的重点。" },
        { sw: "slate", dash: false, t: "对照系列 · 伙伴色阶", d: "石板灰 / 青瓷 / 陶土 / 紫藤,多系列保持暖纸和谐。" },
        { sw: "surface-2", dash: true, t: "轴与网格 · hairline", d: "虚线网格 + mono 轴标;坐标文字保持可读字号。" },
      ].flatMap((lg, i) => {
        const y = 358 + i * 192;
        return [
          rect(1260, y, 43, 43, {
            fill: lg.sw as DeckColor,
            radius: 12,
            line: lg.dash ? { color: "ink-3", width: 1, dash: true } : undefined,
          }),
          txt(1325, y - 4, 500, 48, [{ text: lg.t, color: "ink" }], { font: "sans", size: 24, bold: true }),
          txt(1325, y + 48, 460, 110, [{ text: lg.d, color: "ink-2" }], { font: "sans", size: 19, lineHeight: 30 }),
        ];
      }),
    ],
  },

  // ============ 09 · 代码 ============
  {
    kind: "代码",
    layout: "CODE",
    surface: "paper",
    chrome: "default",
    notes:
      "代码版式:暖奶油代码底(light)自动翻深暖黑(dark),语法色取 chart 伙伴色阶;右侧放键帽与命令。这里是 fragments.ts 的真实源码。",
    title: title("代码、键帽与命令。"),
    els: [
      eyebrow("CODE · 真实源码"),
      metaRight("fragments.ts · 真实源码"),
      rect(132, 310, 1008, 518, { fill: "code-bg", line: { color: "line", width: 1 }, radius: 20, shadow: true }),
      txt(
        175,
        352,
        930,
        440,
        [
          { text: "// 家族签名:衬线字标 + 金色句点(em 相对,随字号缩放)", color: "ink-2", break: true },
          { text: "export const ", color: "rust" },
          { text: "BRAND_DOT ", color: "ink" },
          { text: "= ", color: "ink-2", break: true },
          { text: '  "ms-[0.14em] inline-block size-[0.25em]', color: "ok", break: true },
          { text: '  rounded-full bg-accent-strong";', color: "ok", break: true },
          { text: " ", break: true },
          { text: "// 眉标:mono 小字 + 0.2em 大写字距(家族特征字距)", color: "ink-2", break: true },
          { text: "export const ", color: "rust" },
          { text: "EYEBROW ", color: "ink" },
          { text: "= ", color: "ink-2", break: true },
          { text: '  "font-mono text-xs uppercase tracking-[0.2em]', color: "ok", break: true },
          { text: '  text-ink-3";', color: "ok" },
        ],
        { font: "mono", size: 21, lineHeight: 35 },
      ),
      txt(1202, 331, 100, 50, [{ text: "播放:", color: "ink-2" }], { font: "sans", size: 24, valign: "middle" }),
      rect(1302, 331, 108, 50, { fill: "surface-2", line: { color: "line", width: 1 }, radius: 10 }),
      txt(1302, 331, 108, 50, [{ text: "Space", color: "ink" }], {
        font: "mono",
        size: 24,
        align: "center",
        valign: "middle",
      }),
      txt(1430, 331, 100, 50, [{ text: "总览:", color: "ink-2" }], { font: "sans", size: 24, valign: "middle" }),
      rect(1530, 331, 86, 50, { fill: "surface-2", line: { color: "line", width: 1 }, radius: 10 }),
      txt(1530, 331, 86, 50, [{ text: "Esc", color: "ink" }], {
        font: "mono",
        size: 24,
        align: "center",
        valign: "middle",
      }),
      txt(1202, 405, 100, 50, [{ text: "翻页:", color: "ink-2" }], { font: "sans", size: 24, valign: "middle" }),
      rect(1302, 405, 86, 50, { fill: "surface-2", line: { color: "line", width: 1 }, radius: 10 }),
      txt(1302, 405, 86, 50, [{ text: "←", color: "ink" }], {
        font: "mono",
        size: 24,
        align: "center",
        valign: "middle",
      }),
      rect(1398, 405, 86, 50, { fill: "surface-2", line: { color: "line", width: 1 }, radius: 10 }),
      txt(1398, 405, 86, 50, [{ text: "→", color: "ink" }], {
        font: "mono",
        size: 24,
        align: "center",
        valign: "middle",
      }),
      ...[
        ["pnpm lint", 0, 0, 195],
        ["pnpm check", 1, 0, 210],
        ["pnpm test", 0, 1, 195],
        ["pnpm build", 1, 1, 210],
      ].flatMap(([t, c, r, w]) => [
        rect(1202 + (c as number) * 260, 510 + (r as number) * 76, w as number, 58, { fill: "soft", radius: 12 }),
        txt(
          1202 + (c as number) * 260,
          510 + (r as number) * 76,
          w as number,
          58,
          [{ text: t as string, color: "accent" }],
          { font: "mono", size: 24, align: "center", valign: "middle" },
        ),
      ]),
      txt(
        1202,
        683,
        590,
        130,
        [
          {
            text: "代码底色 --code-bg 暖奶油,暗色层自动翻深暖黑;语法色取 chart 伙伴色阶,两层底下都保持 AA 对比。",
            color: "ink-2",
          },
        ],
        { font: "sans", size: 22, lineHeight: 36 },
      ),
    ],
  },

  // ============ 10 · 时间线 ============
  {
    kind: "时间线",
    layout: "TIMELINE",
    surface: "paper",
    chrome: "default",
    notes: "时间线版式:一根微倾斜的铁轨,五个金环节点;终点(发布)实心。流程必须真实——这里就是包的发布门禁。",
    title: title("一次发布要走五道门。"),
    els: [
      eyebrow("06 · 治理与发布"),
      metaRight("release.yml · 门禁全绿才 publish"),
      rule(132, 396, 1656, "line"),
      ...(
        [
          ["GATE 01", "lint", "Biome 2.6 全仓检查,2 空格 120 列。", "pnpm lint"],
          ["GATE 02", "check", "strict +\nnoUncheckedIndexedAccess。", "pnpm check"],
          ["GATE 03", "test", "vitest / jsdom 全绿,含回归样张。", "pnpm test"],
          ["GATE 04", "build", "tsdown 产物:JS + dts + CSS 拷贝。", "pnpm build"],
          ["GATE 05", "publish", "OIDC 可信发布,无 NPM_TOKEN,provenance 自动。", "push main"],
        ] as const
      ).flatMap(([g, name, d, cmd], i): DeckEl[] => {
        const x = 132 + i * 337;
        const last = i === 4;
        return [
          oval(x, 374, 43, 43, { fill: last ? "gold" : "bg", line: { color: "gold", width: 3 } }),
          txt(x, 446, 310, 30, [{ text: g, color: "ink-3" }], { font: "mono", size: 17, charSpacing: 0.14 }),
          txt(x, 492, 310, 64, [{ text: name, color: "ink" }], { font: "latin-serif", size: 30, bold: true }),
          txt(x, 572, 326, 170, [{ text: d, color: "ink-2" }], { font: "sans", size: 19, lineHeight: 30 }),
          rect(x, 755, 209, 56, { fill: "soft", radius: 12 }),
          txt(x, 755, 209, 56, [{ text: cmd, color: "accent" }], {
            font: "mono",
            size: 24,
            align: "center",
            valign: "middle",
          }),
        ];
      }),
    ],
  },

  // ============ 11 · 对比 ============
  {
    kind: "对比",
    layout: "COMPARE",
    surface: "paper",
    chrome: "default",
    notes: "对比版式:表头底线加重,语义色只出现在标题与结果行;正确与漂移两条路线逐步对照。适合 do/don't、前后对比。",
    title: title("改一个 token 的两条路。"),
    els: [
      eyebrow("02 · Token 契约"),
      {
        t: "table",
        x: 132,
        y: 330,
        w: 1656,
        colWidths: [216, 742, 698],
        rowHeight: 104,
        cells: [
          [
            { runs: [{ text: "步骤", color: "ink" }], bold: true, size: 24, border: 3 },
            {
              runs: [
                { text: "✓ ", color: "ok", bold: true, size: 24 },
                { text: "契约之路", color: "ok", bold: true, size: 24 },
              ],
              border: 3,
            },
            {
              runs: [
                { text: "✗ ", color: "danger", bold: true, size: 24 },
                { text: "漂移之路", color: "danger", bold: true, size: 24 },
              ],
              border: 3,
            },
          ],
          [
            { runs: [{ text: "第一步", color: "ink-3" }], font: "mono", size: 19, border: 1 },
            {
              runs: [
                { text: "在 DESIGN.md 写明新值与理由——", color: "ink-2" },
                { text: "改值就是改规格", color: "ink", bold: true },
                { text: "。", color: "ink-2" },
              ],
              size: 22,
              border: 1,
            },
            { runs: [{ text: "直接打开组件,手写一个 #hex。", color: "ink-2" }], size: 22, border: 1 },
          ],
          [
            { runs: [{ text: "第二步", color: "ink-3" }], font: "mono", size: 19, border: 1 },
            { runs: [{ text: "同步 tokens.css,与家族契约逐字节一致。", color: "ink-2" }], size: 22, border: 1 },
            { runs: [{ text: "四个应用各改各的,值开始分叉。", color: "ink-2" }], size: 22, border: 1 },
          ],
          [
            { runs: [{ text: "第三步", color: "ink-3" }], font: "mono", size: 19, border: 1 },
            { runs: [{ text: "minor 发版,四端 pin latest 自动跟进。", color: "ink-2" }], size: 22, border: 1 },
            { runs: [{ text: "无版本、无记录,升级即丢失。", color: "ink-2" }], size: 22, border: 1 },
          ],
          [
            { runs: [{ text: "结果", color: "ink-3" }], font: "mono", size: 19, border: 1 },
            { runs: [{ text: "跨仓库逐字节一致,审计零返工。", color: "ok", bold: true }], size: 22, border: 1 },
            { runs: [{ text: "视觉漂移,下一轮审计全部推倒。", color: "danger", bold: true }], size: 22, border: 1 },
          ],
        ],
      },
    ],
  },

  // ============ 12 · 引用 ============
  {
    kind: "引用",
    layout: "QUOTE",
    surface: "paper",
    chrome: "default",
    notes: "引用版式:大衬线引文,金色记号笔只扫最关键的词;署名行带金底圆形首字。引文必须真实可溯源。",
    els: [
      txt(
        132,
        288,
        700,
        32,
        [
          { text: "§ ", color: "accent" },
          { text: "VOICE · 摘引", color: "ink-3" },
        ],
        { font: "mono", size: 18, charSpacing: 0.2 },
      ),
      txt(
        132,
        352,
        1584,
        130,
        [
          { text: "Tokens are the ", color: "ink", font: "latin-serif" },
          { text: "family contract", color: "ink", font: "latin-serif", highlight: "soft" },
          { text: ".", color: "ink", font: "latin-serif" },
        ],
        { font: "latin-serif", size: 64, bold: true },
      ),
      txt(
        132,
        514,
        1510,
        84,
        [{ text: "改值即改规格——先改规格,再动代码,最后才发版;四端逐字节一致。", color: "ink-2" }],
        { font: "serif", size: 30 },
      ),
      oval(132, 662, 90, 90, { fill: "gold" }),
      txt(132, 662, 90, 90, [{ text: "Z", color: "contrast" }], {
        font: "latin-serif",
        size: 28,
        bold: true,
        align: "center",
        valign: "middle",
      }),
      txt(252, 668, 700, 50, [{ text: "AGENTS.md · 关键约束 #1", color: "ink" }], {
        font: "sans",
        size: 24,
        bold: true,
      }),
      txt(252, 724, 800, 40, [{ text: "ZJDesign 仓库 · tokens.css 是家族契约的唯一载体", color: "ink-3" }], {
        font: "sans",
        size: 19,
      }),
    ],
  },

  // ============ 13 · 行动 ============
  {
    kind: "行动",
    layout: "CTA",
    surface: "paper",
    chrome: "default",
    notes: "行动版式:一句大标题 + 一句说明 + 金色主按钮;主按钮每页最多一个。收尾时给出明确的下一步。",
    els: [
      txt(
        132,
        288,
        700,
        32,
        [
          { text: "§ ", color: "accent" },
          { text: "NEXT · 下一步", color: "ink-3" },
        ],
        { font: "mono", size: 18, charSpacing: 0.2 },
      ),
      txt(
        132,
        352,
        1584,
        130,
        [
          { text: "从一份 ", color: "ink" },
          { text: "tokens.css", color: "accent", font: "mono", size: 54 },
          { text: " 开始。", color: "ink" },
        ],
        { font: "serif", size: 84, bold: true },
      ),
      txt(
        132,
        518,
        1330,
        90,
        [
          {
            text: "把暖纸、墨色与琥珀金带进下一次汇报——14 种版式即拿即用:换标题、换数据,其余交给版式。",
            color: "ink-2",
          },
        ],
        { font: "sans", size: 27, lineHeight: 42 },
      ),
      rect(132, 670, 360, 90, { fill: "gold", radius: 999, shadow: true }),
      txt(132, 670, 360, 90, [{ text: "打开 DESIGN.md", color: "contrast" }], {
        font: "sans",
        size: 24,
        bold: true,
        align: "center",
        valign: "middle",
      }),
      rect(526, 670, 346, 90, { line: { color: "line", width: 2 }, radius: 999 }),
      txt(526, 670, 346, 90, [{ text: "pnpm dev 试玩", color: "ink" }], {
        font: "sans",
        size: 24,
        align: "center",
        valign: "middle",
      }),
    ],
  },

  // ============ 14 · 结尾 ============
  {
    kind: "结尾",
    layout: "END",
    surface: "plate",
    chrome: "none",
    notes: "结尾版式:墨板上超大衬线字标,金色句点收束;colophon 一行写真实许可与仓库名。谢谢之后停在这里。",
    els: [
      // corner wordmark rides at default-chrome size (24) so it never jumps
      // against the content pages around it — only COVER runs large
      txt(
        132,
        62,
        400,
        44,
        [
          { text: "ZJDesign", color: "plate-muted" },
          { text: ".", color: "plate-gold" },
        ],
        { font: "latin-serif", size: 24, bold: true },
      ),
      txt(
        132,
        352,
        1584,
        216,
        [
          { text: "ZJDesign", color: "plate-ink" },
          { text: ".", color: "plate-gold" },
        ],
        { font: "latin-serif", size: 168, bold: true },
      ),
      { t: "line", x: 132, y: 641, w: 1656, h: 0, color: "plate-hairline", width: 1 },
      txt(
        132,
        677,
        1080,
        30,
        [{ text: "APACHE-2.0 WITH COMMONS-CLAUSE · @hezhijie0327/zjdesign", color: "plate-muted" }],
        { font: "mono", size: 17, charSpacing: 0.1 },
      ),
      txt(1080, 677, 708, 30, [{ text: "ZJBLOG · ZJKVM · ZJSEARCH · ZJSTUDIO · MMXXVI", color: "plate-muted" }], {
        font: "mono",
        size: 17,
        charSpacing: 0.1,
        align: "right",
      }),
    ],
  },
];

// The specs above are plain data on purpose: the same objects feed the React
// preview (SpecStage) and the pptx exporter (lib/deckPptx.ts).
