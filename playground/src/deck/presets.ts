// Content presets for the 14-layout template: copy and data slots only — geometry
// lives once in slides.ts so every preset shares the exact same φ grid and boxes.
// Line breaks inside multi-line slots are explicit (arrays of lines -> DeckRun.break),
// so screen wrapping and PowerPoint line breaking never disagree. Sourced numbers
// cite real files (tsdown.config.ts, tokens.css, AGENTS.md); illustrative numbers
// are always marked 示例数据.

import type { DeckColor, DeckImageAsset } from "./types.ts";

export const LAYOUT_IDS = [
  "COVER",
  "AGENDA",
  "CHAPTER",
  "CONTENT",
  "TWO-COL",
  "CARDS",
  "STATS",
  "CHART",
  "CODE",
  "TIMELINE",
  "COMPARE",
  "QUOTE",
  "CTA",
  "END",
] as const;

export type DeckLayoutId = (typeof LAYOUT_IDS)[number];

export type DeckContentPreset = "brand" | "launch" | "review";
export const DECK_CONTENT_PRESETS = ["brand", "launch", "review"] as const;

export interface CodeLineRun {
  text: string;
  color?: DeckColor;
}

export interface DeckCopy {
  stamp: { top: string; date: string; bottom: string };
  cover: {
    eyebrow: string;
    titleLine1: string;
    titleAccent: string;
    lede: [string, string];
    footnote: string;
    image: DeckImageAsset;
    imageAlt: string;
    imageCaption: string;
    imageTag: string;
    specLines: [string, string, string];
    notes: string;
  };
  agenda: {
    eyebrow: string;
    meta: string;
    title: string;
    lede: [string, string, string];
    cardTitle: string;
    cardBody: [string, string, string];
    items: readonly { title: string; desc: string }[]; // 6 items
    notes: string;
  };
  chapter: {
    number: string;
    eyebrow: string;
    title: string;
    lede: [string, string];
    points: [string, string, string];
    notes: string;
  };
  imageText: {
    eyebrow: string;
    meta: string;
    title: string;
    lede: [string, string, string];
    points: readonly { lead: string; body: [string, string] }[]; // 3 items
    chips: [string, string];
    image: DeckImageAsset;
    imageAlt: string;
    caption: string;
    captionMeta: string;
    notes: string;
  };
  split: {
    eyebrow: string;
    meta: string;
    title: string;
    steps: readonly { title: string; body: [string, string] }[]; // 3 items
    leftFoot: string;
    noteTitle: string;
    noteMeta: string;
    checks: readonly { text: string; done: boolean }[]; // 4 items
    noteFoot: string;
    notes: string;
  };
  gallery: {
    eyebrow: string;
    meta: string;
    title: string;
    cards: readonly {
      title: string;
      body: readonly string[]; // 3–4 short lines, ≤12 Han chars each
      tag: string;
      visual: "image" | "note" | "mark" | "postmark";
      image?: DeckImageAsset;
      imageAlt?: string;
      specimenWord?: string;
    }[]; // 4 cards
    notes: string;
  };
  stats: {
    eyebrow: string;
    meta: string;
    title: string;
    hero: { value: string; unit: string; label: string; body: [string, string]; tag: string };
    secondary: readonly { value: string; unit: string; label: string }[]; // 3 items
    source: string;
    notes: string;
  };
  chart: {
    eyebrow: string;
    meta: string;
    title: string;
    labels: readonly string[]; // 4 labels
    primaryName: string;
    secondaryName: string;
    primary: readonly number[];
    secondary: readonly number[];
    asideEyebrow: string;
    takeaways: readonly { title: string; body: readonly string[] }[]; // 3 items
    source: string;
    notes: string;
  };
  code: {
    eyebrow: string;
    meta: string;
    title: string;
    file: string;
    langTag: string;
    lines: readonly (readonly CodeLineRun[])[];
    caption: string;
    keys: readonly { label: string; keys: readonly string[] }[]; // 2 rows
    cmdTitle: string;
    commands: readonly string[]; // 4 commands
    codeNote: readonly string[]; // 3 short lines
    notes: string;
  };
  timeline: {
    eyebrow: string;
    meta: string;
    title: string;
    items: readonly { gate: string; name: string; body: readonly string[]; cmd: string; meta: string }[]; // 5 items
    footer: string;
    notes: string;
  };
  compare: {
    eyebrow: string;
    meta: string;
    title: string;
    head: [string, string, string];
    rows: readonly { step: string; good: string; bad: string }[]; // 4 rows
    summaryGood: string;
    summaryBad: string;
    notes: string;
  };
  quote: {
    eyebrow: string;
    line1: string;
    line2Before: string;
    highlight: string;
    line2After: string;
    sub: [string, string];
    initial: string;
    author: string;
    source: string;
    provenance: string;
    notes: string;
  };
  cta: {
    eyebrow: string;
    titleLine1: string;
    titleAccent: string;
    titleTail: string;
    lede: [string, string];
    primary: string;
    secondary: string;
    footMeta: string;
    sideTitle: string;
    sideItems: readonly string[]; // 4 items
    notes: string;
  };
  end: {
    eyebrow: string;
    closing: string;
    license: string;
    pkgLine: string;
    familyLabel: string;
    familyLine: string;
    editionLine: string;
    notes: string;
  };
}

const BRAND_COPY: DeckCopy = {
  stamp: { top: "ZJ FAMILY", date: "2026.12", bottom: "四端同源" },
  cover: {
    eyebrow: "GOLDEN MATTER · 品牌演示模板",
    titleLine1: "暖纸、墨色，",
    titleAccent: "琥珀金。",
    lede: ["给 ZJ 四端共用的 Golden Matter 演示语言：", "纸作内容、墨作文字、金只落在关键处。"],
    footnote: "1920 × 1080 · 14 LAYOUTS · TOKEN-DRIVEN · ZERO WEBFONT",
    image: "paper-desk",
    imageAlt: "暖纸桌面上的层叠纸张、墨棒与黄铜镇纸，自然侧光投下柔和阴影",
    imageCaption: "自然光学：一束顶左自然光，照在哑光棉纸上。",
    imageTag: "FIG. 01 · STUDIO KEY LIGHT 135°",
    specLines: ["01 / φ 网格与衬线层级", "02 / 纸 · 墨 · 玻璃的材质分工", "03 / 屏幕、PDF 与 PPTX 同源"],
    notes:
      "开场：封面用碳墨版压住节奏，金色只给标题重点词与句点。右侧静物没有内嵌文字，所有标题、图注与页脚都是原生可选中文字。",
  },
  agenda: {
    eyebrow: "AGENDA · 目录",
    meta: "六章 · 约二十分钟",
    title: "今天讲什么。",
    lede: ["从材质契约出发，", "经过版式与数据表达，", "最后落到工程门禁。"],
    cardTitle: "阅读方式",
    cardBody: ["先看整体节奏，", "再按场景挑选版式；", "装饰永远不抢正文。"],
    items: [
      { title: "设计原则", desc: "暖纸 × 墨 × 琥珀金 — DESIGN.md" },
      { title: "令牌契约", desc: "39 个色彩令牌 — tokens.css" },
      { title: "材质与纸语言", desc: "纸作内容 · 玻璃只做浮层" },
      { title: "版式与网格", desc: "14 种版式 · φ 分栏与轴线和留白" },
      { title: "接入方式", desc: "tokens → styles → components" },
      { title: "治理与发布", desc: "lint · check · test · build" },
    ],
    notes:
      "目录用逆 φ 分栏：左窄栏放导语与黄金分割示意，右主栏放六章清单。只给第一章序号一点琥珀色，其余保持墨色灰阶。",
  },
  chapter: {
    number: "01",
    eyebrow: "CHAPTER 01 · 材质与秩序",
    title: "克制的物理。",
    lede: ["一页只讲一件事：让信息像印在纸上一样清楚，", "让光影只负责提示材质，不负责装饰。"],
    points: ["纸是内容，不是光面", "墨是文字与印章", "金是关键动作"],
    notes:
      "章节页节奏靠留白而不是堆砌：右侧超大 Georgia 章节号用近底色水印，左侧标题落在视觉重心，金色只留一根短规线。",
  },
  imageText: {
    eyebrow: "01 · 自然光学",
    meta: "MATTER · 材质即信息",
    title: "光落在纸上，而不是字上。",
    lede: [
      "纸面是内容本身：温润、不透明、可阅读。",
      "顶左一束环境光给纸面极浅的漫反射，",
      "文字始终保持纯粹的墨色对比。",
    ],
    points: [
      { lead: "哑光漫反射", body: ["纸面光学层只进 background-image，", "从不出现在文字上方。"] },
      { lead: "克制的 elevation", body: ["阴影只用 token --shadow-card，", "打印与导出时自然卸下。"] },
      { lead: "真实的图像资产", body: ["预览与 PPTX 内嵌同一份位图，", "不截图、不依赖外链地址。"] },
    ],
    chips: ["PAPER OPTICS", "MATTE COTTON"],
    image: "paper-desk",
    imageAlt: "自然光下重叠的棉纸、墨棒与琥珀色纸镇",
    caption: "图 1 · 同一束 135° 顶左环境光下的纸、墨与黄铜。",
    captionMeta: "ASSET · EMBEDDED JPEG · NO BAKED TEXT",
    notes:
      "图文版式是逆 φ 双栏：左侧窄栏放导语与三条论据，右侧主栏放 φ 附近的画幅与两行图注。图像资产以 data URI 内嵌进 PPTX，断网也能打开。",
  },
  split: {
    eyebrow: "04 · 接入指引",
    meta: "WORKFLOW · 三步上手",
    title: "把模板用起来。",
    steps: [
      { title: "引入令牌与碎片", body: ["接入 @hezhijie0327/zjdesign/tokens，", "再复用 fragments，不手写长类名。"] },
      { title: "选择内容预设", body: ["在 brand / launch / review 之间切换，", "几何模板不变，只替换文案与数据槽。"] },
      { title: "按 tier 检查对比", body: ["亮色、暗色、纯黑分别核对纸面与墨色，", "印刷与 PDF 始终回到白底浅墨。"] },
    ],
    leftFoot: "SINGLE SOURCE · SLIDE SPEC → DOM + PPTX",
    noteTitle: "发布前自检",
    noteMeta: "NOTE · PHYSICAL PAPER STOCK",
    checks: [
      { text: "令牌值逐字节对齐契约", done: true },
      { text: "14 版式三档色阶零溢出", done: true },
      { text: "PPTX 全部为可选中文字", done: true },
      { text: "真实汇报前替换示例数据", done: false },
    ],
    noteFoot: "TAPE ANGLE · SEEDED BY CONTENT",
    notes:
      "双栏版式左侧是编号步骤，右侧是棉纸便签与种子胶带。胶带角度、插入位置与便签压角全部由 seed 决定，预览和 PPTX 使用同一组角度。",
  },
  gallery: {
    eyebrow: "03 · 材料样本",
    meta: "SPECIMENS · 非截图",
    title: "四种可触摸的纸面语言。",
    cards: [
      {
        title: "黄金比例",
        body: ["φ 不只是装饰数字：", "分栏、画幅与节奏", "都从同一比例生长。"],
        tag: "φ = 1.618034",
        visual: "image",
        image: "fiber-grid",
        imageAlt: "棉纸上的斐波那契方块划分与一方琥珀金色块",
      },
      {
        title: "棉纸便签",
        body: ["纸色比桌面略暖半阶，", "一层漫反射加一道细边，", "胶带角度由 seed 给出。"],
        tag: "COTTON STOCK",
        visual: "note",
      },
      {
        title: "印章与黄铜",
        body: ["暖金只做小面积印章，", "深墨压字，对比充足；", "一枚邮戳就够分量。"],
        tag: "BRASS & STAMP",
        visual: "image",
        image: "amber-seal",
        imageAlt: "暖纸上的金色方箔与同心黄铜印章圆环",
      },
      {
        title: "邮戳与记号",
        body: ["邮戳承载真实日期，", "不是空洞的装饰圆；", "重点词用平涂标记。"],
        tag: "POSTMARK · 2026",
        visual: "postmark",
        specimenWord: "琥珀金",
      },
    ],
    notes:
      "画廊版式用四张等宽卡承载两类内容：两张真实内嵌静物图，两张由原生矢量图形组成的纸语言样本。PPTX 里它们都是可单独选中的图形与图片。",
  },
  stats: {
    eyebrow: "02 · 数字看包",
    meta: "FACTS · 数字来自仓库文件",
    title: "结构清楚，所以数字清楚。",
    hero: {
      value: "23",
      unit: "个",
      label: "JavaScript 构建入口",
      body: ["1 个主入口 + 22 个子路径入口，", "按域拆分，消费者不为无用代码付费。"],
      tag: "SOURCE · tsdown.config.ts ENTRY",
    },
    secondary: [
      { value: "39", unit: "个", label: "<color> 色彩令牌契约" },
      { value: "3", unit: "层", label: "atoms → elements → matter" },
      { value: "4", unit: "端", label: "ZJBlog · ZJKVM · ZJSearch · ZJStudio" },
    ],
    source: "来源：tsdown.config.ts（23 个 JS entry）· tokens.css（39 个 <color>）· AGENTS.md · 2026-12",
    notes:
      "数据版式放弃四等分，改用 φ 主从结构：左侧主栏放一个 120px 主数字与解释，右侧窄栏纵向叠三条支撑数字；每个数字都注明真实文件出处。",
  },
  chart: {
    eyebrow: "DATA · 图表版式",
    meta: "CHART · 原生可编辑图表",
    title: "一张能直接改数据的图。",
    labels: ["Q1", "Q2", "Q3", "Q4"],
    primaryName: "主系列 · 琥珀金",
    secondaryName: "对照 · 石板灰",
    primary: [62, 78, 58, 88],
    secondary: [40, 52, 46, 60],
    asideEyebrow: "READING · 读图要点",
    takeaways: [
      { title: "一条主线就够", body: ["金色只给唯一主系列，", "对照系列用石板灰退后。"] },
      { title: "原生图表对象", body: ["PPTX 内是原生柱状图，", "在 PowerPoint 里改数据即可。"] },
      { title: "刻度同源同尺", body: ["0–100 四等分刻度，", "坐标字号与色阶双端一致。"] },
    ],
    source: "示例数据（demo data）· 仅为版式演示，不代表真实指标 · 坐标 0–100",
    notes:
      "图表版式把原生 chart 直接放在纸底上，不额外套白卡；右栏放图例式要点。数据是示例数据，图上明确标注。PPTX 导出为原生可编辑柱状图。",
  },
  code: {
    eyebrow: "CODE · 工程样张",
    meta: "MONO · 等宽不折行",
    title: "代码也要排得端正。",
    file: "playground/src/deck/tokens.ts",
    langTag: "TS · UTF-8",
    lines: [
      [{ text: "// 同一调色板：预览走 CSS 变量，PPTX 走 tier hex", color: "ink-2" }],
      [
        { text: "export const ", color: "accent" },
        { text: "DECK_HEX", color: "ink" },
        { text: " = DECK_HEX_TIERS.light;", color: "ink-2" },
      ],
      [{ text: " " }],
      [
        { text: "export const ", color: "accent" },
        { text: "DECK_CSS", color: "ink" },
        { text: " = {", color: "ink-2" },
      ],
      [
        { text: '  bg: "var(--bg)", ', color: "ok" },
        { text: " // 纸面底色", color: "ink-2" },
      ],
      [
        { text: '  ink: "var(--ink)", ', color: "ok" },
        { text: " // 墨色正文", color: "ink-2" },
      ],
      [{ text: '  gold: "var(--accent-strong)", ', color: "ok" }],
      [{ text: "};", color: "ink-2" }],
      [{ text: " " }],
      [{ text: "// 显式 <br> 与 breakLine 锁定每一行", color: "ink-2" }],
    ],
    caption: "代码行用显式换行与 nowrap 锁定行数，杜绝预览与 PPTX 折行分叉。",
    keys: [
      { label: "翻页", keys: ["←", "→"] },
      { label: "全屏", keys: ["F"] },
    ],
    cmdTitle: "LOCAL GATES",
    commands: ["pnpm lint", "pnpm check", "pnpm test", "pnpm build"],
    codeNote: ["--code-bg 与 --code-fg 成对翻转，", "语法色只取 AA 达标的墨色、", "accent 与 ok 角色。"],
    notes:
      "代码版式把可读性放在第一位：24px 等宽字号（PPTX 12pt）、40px 行高、每行显式 break 加 nowrap。语法色只用 accent / ok / ink / ink-2 四个在亮暗两档都过 AA 的角色。",
  },
  timeline: {
    eyebrow: "05 · 发布流水线",
    meta: "PIPELINE · release.yml",
    title: "一次发布要走五道门。",
    items: [
      {
        gate: "GATE 01",
        name: "lint",
        body: ["Biome 检查格式", "与静态规则，", "外加 CJK 审计。"],
        cmd: "pnpm lint",
        meta: "biome + audit-cjk",
      },
      {
        gate: "GATE 02",
        name: "check",
        body: ["TypeScript strict", "noUnchecked", "IndexedAccess。"],
        cmd: "pnpm check",
        meta: "tsc --noEmit",
      },
      {
        gate: "GATE 03",
        name: "test",
        body: ["Vitest 在 jsdom", "跑契约与回归", "测试。"],
        cmd: "pnpm test",
        meta: "vitest run",
      },
      {
        gate: "GATE 04",
        name: "build",
        body: ["tsdown 多入口", "构建 JS、dts", "与 CSS 产物。"],
        cmd: "pnpm build",
        meta: "tsdown",
      },
      {
        gate: "GATE 05",
        name: "publish",
        body: ["推送 main 触发", "OIDC 可信发布，", "无需 token。"],
        cmd: "push main",
        meta: "provenance 自动",
      },
    ],
    footer: "门禁全绿才进入 publish · OIDC trusted publishing · 消费端固定精确版本号",
    notes:
      "时间线版式五段等距节点落在同一条水平轨道上，最后一站发布用实心金色圆收尾。文案讲真实流水线：lint、check、test、build、OIDC publish。",
  },
  compare: {
    eyebrow: "02 · 令牌治理",
    meta: "CONTRACT · 改值即改规格",
    title: "改一个令牌的两条路。",
    head: ["环节", "契约之路", "漂移之路"],
    rows: [
      { step: "步骤 01", good: "先改 ZJBlog DESIGN.md 规格说明，写明理由。", bad: "直接在组件里手写一个临时 hex。" },
      { step: "步骤 02", good: "同步 tokens.css，保持 39 个色彩值一致。", bad: "四个仓库各改各的，数值逐渐分叉。" },
      { step: "步骤 03", good: "契约测试逐字节比对，通过后 minor 发版。", bad: "靠肉眼回忆旧值，升级时互相覆盖。" },
      { step: "结果", good: "四端同源，审计零返工。", bad: "视觉漂移，下一轮推倒重来。" },
    ],
    summaryGood: "先规格 → 再令牌 → 后组件，最后发版。",
    summaryBad: "本地硬编码省一步，跨端同步多十步。",
    notes:
      "对比版式是一张原生表格：表头 surface-2 浅底配加重的墨色底线，正文行只留 hairline 横线。语义绿/红只出现在路线标题与结果行。",
  },
  quote: {
    eyebrow: "VOICE · 摘引",
    line1: "令牌是家族的契约，",
    line2Before: "改值就是改",
    highlight: "规格",
    line2After: "。",
    sub: ["先改规格文档，再同步令牌与测试，最后发布版本——", "让四个产品端共享同一套颜色，而不是同一种记忆。"],
    initial: "Z",
    author: "ZJDesign · AGENTS.md 关键约束 #1",
    source: "SOURCE · DESIGN.md §3 / tokens.css BYTE-EXACT CONTRACT",
    provenance: "PRIMARY SOURCE · 39 个 <color> 令牌全部注册为 @property",
    notes:
      "引用版式让引文自己说话：64px 衬线大字落在黄金轴上方，关键词用 highlight 平底标记（预览与 PPTX 同一 token），左下落款对齐到 y=668 的黄金线。",
  },
  cta: {
    eyebrow: "NEXT · 下一步",
    titleLine1: "把暖纸带进",
    titleAccent: "下一场",
    titleTail: "演示。",
    lede: ["替换文案槽与数据，不改几何；", "同一套模板同时交付屏幕放映、PDF 与 PPTX。"],
    primary: "下载 PPTX",
    secondary: "浏览 DESIGN.md",
    footMeta: "pnpm add @hezhijie0327/zjdesign --save-exact",
    sideTitle: "START IN THREE MOVES",
    sideItems: ["选定一个内容预设", "用 seed 固定纸面物理", "切换 tier 核对对比度", "导出后在 PowerPoint 微调"],
    notes:
      "行动页左侧是明确的下一步陈述与两颗动作按钮：每页只有一颗金色印章主按钮（带克制的 ink-stamp 缎面高光），辅按钮用细线轮廓。右侧列四步清单。",
  },
  end: {
    eyebrow: "COLOPHON · 尾声",
    closing: "暖纸为底，墨色为字，琥珀金只点一次。",
    license: "LICENSE · APACHE-2.0 WITH COMMONS-CLAUSE",
    pkgLine: "@hezhijie0327/zjdesign · ZJDesign",
    familyLabel: "FAMILY APPLICATIONS",
    familyLine: "ZJBLOG · ZJKVM · ZJSEARCH · ZJSTUDIO",
    editionLine: "GOLDEN MATTER EDITION · MMXXVI",
    notes:
      "结尾回到碳墨版：超大衬线字标加固定品牌金句点（--brand-period）收束全篇。下方 hairline 落在 1080/φ 的黄金轴线上，许可证与家族四端列在下方。",
  },
};

const LAUNCH_COPY: DeckCopy = {
  ...BRAND_COPY,
  stamp: { top: "ZJ FAMILY", date: "0.12.0", bottom: "版本发布" },
  cover: {
    eyebrow: "RELEASE BRIEF · 产品发布",
    titleLine1: "让组件，",
    titleAccent: "更有质感。",
    lede: ["一次关于纸面光学、输入引擎与演示体验的更新：", "少一点视觉噪音，多一点真实材质。"],
    footnote: "RELEASE 0.12 · GOLDEN MATTER · FOUR APPS ONE PACKAGE",
    image: "amber-seal",
    imageAlt: "暖纸上的金色方箔与同心黄铜印章圆环",
    imageCaption: "发布主题：回到纸、墨与金的本分。",
    imageTag: "RELEASE PLATE · GOLDEN MATTER",
    specLines: ["01 / 自然光学材质层", "02 / 编辑器与播放器统一", "03 / 四端同步精确版本"],
    notes: "产品发布开场示例：同一套封面几何承载发布叙事，标题仍是两行，金标关键词四个字以内。",
  },
  agenda: {
    ...BRAND_COPY.agenda,
    meta: "六章 · 发布说明",
    title: "本次发布讲什么。",
    lede: ["从用户能看到的纸面开始，", "讲到开发者接到的包，", "最后说升级路径。"],
    cardTitle: "发布摘要",
    cardBody: ["一次令牌收敛，", "一次编辑器统一，", "一次模板焕新。"],
    items: [
      { title: "材质焕新", desc: "哑光纸光学 · 静态无热路径负担" },
      { title: "排版与字重", desc: "400–700 规范字重 · CJK 不伪斜体" },
      { title: "组件收敛", desc: "原子 → 元素 → 场景严格分层" },
      { title: "演示体验", desc: "Marpit 编译 + 共享播放器外壳" },
      { title: "升级步骤", desc: "精确版本 pin · 四端逐个验证" },
      { title: "质量门禁", desc: "lint / check / test / build" },
    ],
    notes: "发布版目录示例：几何与默认预设完全一致，只换文案。",
  },
  chapter: {
    number: "02",
    eyebrow: "CHAPTER 02 · 核心变化",
    title: "从皮肤到材质。",
    lede: ["过去的质感靠投影与描边堆出来；", "这一次，纸面自己接住光。"],
    points: ["漫反射取代白热点", "阴影按色阶缩放", "强调色回归克制"],
    notes: "章节页编号、标题、导语与三个要点同步替换，章节号长度保持两位数字。",
  },
  imageText: {
    eyebrow: "02 · 核心变化",
    meta: "OPTICS · 光学材质层",
    title: "纸面接光，玻璃退场。",
    lede: ["内容卡片只留静态纸面漫反射，", "玻璃只留给真正浮在内容上方的", "工具条、菜单与播放器外壳。"],
    points: [
      { lead: "零热路径动画", body: ["光学层只是静态 background-image，", "不触发持续 rAF 或滤镜动画。"] },
      { lead: "暗色档低增益", body: ["--specular-k 在暗色与纯黑自动收敛，", "没有刺眼的白色反光斑。"] },
      { lead: "印刷自动卸下", body: ["print.css 一键清除光学背景，", "纸面回归纯白与浅墨。"] },
    ],
    chips: ["STATIC LAYERS", "NO IDLE LOOPS"],
    image: "ink-stone",
    imageAlt: "暖纸上的碳墨版、金箔方块与黄铜直尺",
    caption: "图 2 · 碳墨吸光、金箔反光，各司其职。",
    captionMeta: "STILL LIFE · INK ABSORBS / GOLD REFLECTS",
    notes: "发布说明的图文页示例：用墨版与金箔静物解释吸光与反光的分工。",
  },
  split: {
    ...BRAND_COPY.split,
    meta: "UPGRADE · 升级步骤",
    title: "怎样升级到新版。",
    steps: [
      { title: "锁定精确版本", body: ["不用 latest 或 ^ 范围符，", "明确写出目标版本号。"] },
      { title: "核对令牌与导入", body: ["移除本地重复色板，", "确认 Tailwind @source 覆盖 dist。"] },
      { title: "跑本端门禁再推送", body: ["四端各自跑完 lint 与测试，", "确认截图与 PDF 无回退。"] },
    ],
    leftFoot: "PIN EXACT · COMMIT LOCKFILE",
    noteTitle: "升级检查单",
    noteMeta: "CHECKLIST · 四端同步",
    checks: [
      { text: "package.json 为精确版本", done: true },
      { text: "lockfile 同步提交", done: true },
      { text: "本地硬编码色值清理", done: true },
      { text: "通知四端维护者回归", done: false },
    ],
    noteFoot: "ROLL OUT ONE APP AT A TIME",
    notes: "行动清单换成升级检查单，未完成项保留虚线空框，不用 emoji 对勾。",
  },
  stats: {
    eyebrow: "RELEASE · 结构数据",
    meta: "FACTS · 来自构建与令牌",
    title: "一次收敛，四端受益。",
    hero: {
      value: "39",
      unit: "个",
      label: "注册色彩令牌保持不变",
      body: ["光学升级不改任何颜色契约值，", "只新增非颜色光学层与标量旋钮。"],
      tag: "SOURCE · tokens.css @property",
    },
    secondary: [
      { value: "23", unit: "个", label: "JS 入口各自独立分包" },
      { value: "3", unit: "档", label: "light / dark / black 色阶" },
      { value: "4", unit: "端", label: "同一 npm 包精确版本分发" },
    ],
    source: "来源：tokens.css @property 注册数量 · tsdown.config.ts · 2026-12",
    notes: "发布数据页把 39 个色彩令牌不动作为主角，强调契约稳定。",
  },
  quote: {
    ...BRAND_COPY.quote,
    eyebrow: "VOICE · 设计手记",
    line1: "好的材质不喧哗，",
    line2Before: "它让内容",
    highlight: "更可信",
    line2After: "。",
    sub: ["把光留给纸面，把颜色留给动作，", "把剩下的注意力还给文字本身。"],
    author: "Golden Matter · 设计原则手记",
    source: "NOTES · ZJDesign DESIGN.md §10 MATERIAL OPTICS",
    provenance: "DESIGN NOTE · 静态纸光学在 reduced motion 下依然保留",
    notes: "发布手记金句示例：行数与默认引用一致，高亮词仍为两个汉字。",
  },
  cta: {
    ...BRAND_COPY.cta,
    eyebrow: "NEXT · 立即升级",
    titleLine1: "给下一个版本",
    titleAccent: "换上",
    titleTail: "暖纸。",
    lede: ["精确锁定版本号，跑一遍四端门禁；", "把这套 Golden Matter 演示带进发布周。"],
    primary: "升级依赖",
    secondary: "阅读变更说明",
    footMeta: "pnpm add @hezhijie0327/zjdesign@<exact> --save-exact",
    sideTitle: "RELEASE ROLLOUT",
    sideItems: [
      "ZJDesign 先发版并通过 CI",
      "ZJBlog 升级并核对 DESIGN.md",
      "ZJSearch / ZJKVM 分批升级",
      "ZJStudio 桌面端最后验证",
    ],
    notes: "发布收尾行动页，按钮文案仍是短词，右栏四步发布顺序。",
  },
};

const REVIEW_COPY: DeckCopy = {
  ...BRAND_COPY,
  stamp: { top: "AUDIT Q4", date: "2026.12", bottom: "技术复盘" },
  cover: {
    eyebrow: "ENGINEERING REVIEW · 技术复盘",
    titleLine1: "把漂移，",
    titleAccent: "收回来。",
    lede: ["一次跨仓库设计令牌审计的复盘汇报：", "问题在哪里、怎样收敛、以后怎么防。"],
    footnote: "AUDIT REVIEW · TOKENS / SHIMS / GATES · 16:9",
    image: "fiber-grid",
    imageAlt: "棉纸上的斐波那契方块划分与一方琥珀金色块",
    imageCaption: "比例与秩序：先定网格，再谈微调。",
    imageTag: "REVIEW PLATE · STRUCTURE FIRST",
    specLines: ["01 / 漂移根因拆解", "02 / 契约测试护栏", "03 / 下一轮行动项"],
    notes: "技术复盘封面示例：碳墨版配斐波那契网格静物，适合工程审计、季度复盘场景。",
  },
  agenda: {
    ...BRAND_COPY.agenda,
    title: "复盘议程。",
    meta: "六节 · 十五分钟",
    lede: ["先说现象与数据，", "再拆根因和契约护栏，", "最后确认责任人。"],
    cardTitle: "复盘原则",
    cardBody: ["对事不对人：", "系统缺少护栏的地方，", "不靠记忆补救。"],
    items: [
      { title: "问题现象", desc: "四端色值分叉与样式覆盖" },
      { title: "量化盘点", desc: "令牌、shim 与入口统计" },
      { title: "根因分析", desc: "本地拷贝与版本漂移" },
      { title: "护栏落地", desc: "字节级契约测试与分层门禁" },
      { title: "方案对照", desc: "契约之路与绕行之路" },
      { title: "后续行动", desc: "版本同步与负责人" },
    ],
    notes: "复盘版目录，议程条目换成审计主题。",
  },
  imageText: {
    eyebrow: "01 · 问题现场",
    meta: "ROOT CAUSE · 三层成因",
    title: "漂移不是一次写错的。",
    lede: ["本地复制一份色板只要一分钟，", "让它在四个仓库里悄悄分叉，", "却只需要三个迭代周期。"],
    points: [
      { lead: "本地拷贝无告警", body: ["应用里的 hex 与包内令牌同时存在，", "视觉走查很难发现差几个色阶。"] },
      { lead: "浮动版本掩盖升级", body: ["latest 标签让 lockfile 与实际解析", "脱节，以为升了其实没升。"] },
      { lead: "缺乏逐字节契约", body: ["没有测试把 CSS 变量值钉在规格上，", "改动只能等人肉发现。"] },
    ],
    chips: ["NO LOCAL HEX", "EXACT VERSION PIN"],
    image: "ink-stone",
    imageAlt: "暖纸上的碳墨版、金箔方块与黄铜直尺",
    caption: "图 1 · 边界不清的地方，误差就会渗入。",
    captionMeta: "AUDIT PLATE · BOUNDARY & CONTRACT",
    notes: "复盘根因页：三条成因各配两行解释，与默认几何完全一致。",
  },
  chart: {
    ...BRAND_COPY.chart,
    eyebrow: "02 · 收敛曲线",
    title: "令牌收敛的四个迭代。",
    primaryName: "已收敛令牌（示例）",
    secondaryName: "遗留本地色值（示例）",
    primary: [38, 56, 79, 96],
    secondary: [42, 31, 18, 6],
    asideEyebrow: "FINDINGS · 读图结论",
    takeaways: [
      { title: "护栏上线见效", body: ["契约测试接入后，", "本地新增硬编码归零。"] },
      { title: "收敛仍需时间", body: ["历史 shim 分批替换，", "不追求一次性大爆炸。"] },
      { title: "数字如实标注", body: ["本图为复盘结构示例，", "汇报前替换真实统计。"] },
    ],
    source: "示例数据（demo data）· 汇报时请替换为脚本真实扫描计数",
    notes: "复盘图表页演示如何标注示例数据与真实替换提示。",
  },
  compare: {
    ...BRAND_COPY.compare,
    title: "绕行与契约的长期账。",
    rows: [
      { step: "步骤 01", good: "问题写进 DESIGN.md，明确设计意图。", bad: "在组件里临时加一个局部色值。" },
      { step: "步骤 02", good: "包内统一改 tokens.css 并发版本。", bad: "在宿主仓库覆盖同名 CSS 变量。" },
      { step: "步骤 03", good: "四端用精确版本逐个升级验证。", bad: "谁升级谁踩坑，版本越来越散。" },
      { step: "结果", good: "一次修复，四端同时受益。", bad: "同样的问题每季度复发一次。" },
    ],
    summaryGood: "契约之路：前期慢一步，后期零返工。",
    summaryBad: "绕行之路：每一步都在借利息。",
    notes: "复盘对照表，沿用五行原生表格几何。",
  },
  timeline: {
    ...BRAND_COPY.timeline,
    eyebrow: "03 · 整改路线",
    title: "五步把令牌收回来。",
    items: [
      {
        gate: "STEP 01",
        name: "盘点",
        body: ["脚本扫描各仓库", "全部硬编码", "颜色字面量。"],
        cmd: "rg '#[0-9a-f]{6}'",
        meta: "静态扫描",
      },
      {
        gate: "STEP 02",
        name: "归位",
        body: ["能用现有令牌的", "直接替换，不再", "新增色阶。"],
        cmd: "map to tokens",
        meta: "39 色契约",
      },
      {
        gate: "STEP 03",
        name: "钉死",
        body: ["为关键色阶写", "字节级契约测试", "防止再漂移。"],
        cmd: "vitest contract",
        meta: "CI 阻断",
      },
      {
        gate: "STEP 04",
        name: "清理",
        body: ["删除宿主侧", "重复 shim 与", "旧局部变量。"],
        cmd: "drop legacy",
        meta: "去重收尾",
      },
      {
        gate: "STEP 05",
        name: "固化",
        body: ["四端精确版本", "升级，约定每季", "审计一次。"],
        cmd: "pin --save-exact",
        meta: "长期机制",
      },
    ],
    footer: "整改原则：先用现有令牌，确有必要再走规格变更流程",
    notes: "复盘整改时间线，五步用短词名称与四行内短说明。",
  },
  quote: {
    ...BRAND_COPY.quote,
    line1: "不要相信记忆里的色值，",
    line2Before: "要让它被",
    highlight: "测试",
    line2After: "钉住。",
    sub: ["人会在截止日期前妥协，测试不会；", "把家族契约交给机器守卫，比靠自觉可靠得多。"],
    author: "季度设计工程复盘 · 共识记录",
    source: "RETRO NOTE · CONTRACT TESTS OVER CONVENTION",
    provenance: "RETRO · 2026 Q4 TOKEN GOVERNANCE REVIEW",
    notes: "复盘引用页：强调测试护栏而非口头约定。",
  },
};

export const DECK_CONTENT: Record<DeckContentPreset, DeckCopy> = {
  brand: BRAND_COPY,
  launch: LAUNCH_COPY,
  review: REVIEW_COPY,
};
