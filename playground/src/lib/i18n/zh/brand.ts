import type { StringKey } from "../en.ts";

// Domain wordbook module: brand. Composed in zh.ts — do not edit generated counts by hand; add keys here.
export const zhBrand = {
  "brand.cliBanner.version": "版本行",
  "brand.cliBanner.name": "名称",
  "brand.cliBanner.tagline": "标语",
  "brand.cliBanner.repo": "仓库地址",
  "brand.cliBanner.copy": "复制横幅",
  "brand.deckTemplate.download": "下载模板 (.potx)",
  "brand.deckTemplate.exporting": "导出中…",
  "brand.deckTemplate.grid": "版式总览",
  "brand.deckTemplate.prev": "上一页",
  "brand.deckTemplate.next": "下一页",
  "brand.deckTemplate.hint": "鼠标移入预览区后，← / → 翻页。",
  "brand.jumpTop": "回到顶部",
  "brand.jumpBottom": "跳到底部",
  "brand.lightbox": "在灯箱中查看照片",
  "brand.jumpNote": "页面滚动后，浮动跳转按钮出现在视口角落（活的按钮组已在右上角）。",
  // actions
  "brand.wordmark": "ZJDesign",
  "brand.ghost": "ZJ",
  // ── 每页一条描述（页标题即组件名）──
  "demo.brand.wordmark": "serif 字标 + 金点，多档字号。",
  "demo.brand.familyMark":
    "由 FamilyMark 按 favicon 原始图元直接渲染的产品标（保留各自描边粗细与实心填充，右下金点锚定）。",
  "demo.brand.themeGlyphs": "CSS 类驱动的三态主题图标。",
  "demo.brand.scrollTo": "浮动跳转对（示意替身 + 活的回顶按钮）。",
  "demo.brand.favicons": "家族 favicon 套件，由包的 favicons/ 提供。",
  "demo.brand.cliBanner": "家族 CLI 启动 banner 生成器 —— ANSI Shadow ASCII art，含右下角锚点句号，本地渲染。",
  "demo.brand.deckTemplate": "家族演示模板：预览 14 版式，下载可编辑的 PPTX。",
  "demo.brand.ogCard": "固定 1200×630 浅色基准暖纸社交分享图画布。",
  "demo.brand.markAria": "ZJBlog 产品标",
  "demo.brand.markNote": "blog——单笔 Z（基准字形）",
  // 新组件组(表单/导航/数据/图表二/场景卡/编辑器)
  "demo.brand.familyMarkSet": "五枚家族印记（FamilyMark product）——与 brand/favicons 的 favicon 文件完全同源",
  "demo.brand.familyMarkVariants": "尺寸与 hideDot 组合",
} satisfies Partial<Record<StringKey, string>>;
