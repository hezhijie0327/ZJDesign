// 简体中文词库：与 en.ts 的 StringKey 一一对应，缺 key / 拼错 key 编译报错。
// EN（en.ts）是基准，本文件提供全量中文文案。

import type { StringKey } from "./en.ts";

export const ZH: Record<StringKey, string> = {
  // header
  "header.themeAuto": "主题：跟随系统",
  "header.themeLight": "主题：亮色",
  "header.themeDark": "主题：暗色",
  "header.themeBlack": "主题：纯黑（OLED）",
  "header.langSystem": "语言：跟随系统",
  "header.langEn": "语言：English",
  "header.langZh": "语言：中文",
  "header.install": "将组件演示安装为应用",

  // site
  "index.search": '"搜索组件…"',
  "site.title": "ZJDesign 组件演示",

  // hero
  "hero.eyebrow": "组件演示",
  "hero.title": "暖纸墨金",
  "hero.subtitle": "家族全部组件，落在家族的纸面上。",

  // sections
  "section.actions": "操作",
  "section.display": "展示",
  "section.charts": "图表",
  "section.paper": "纸张语言",
  "section.overlay": "浮层与反馈",
  "section.markdown": "Markdown",
  "section.tokens": "设计令牌",
  "section.brand": "品牌",
  "nav.components": "组件",

  // charts
  "charts.sparkline": "请求量，近 12 小时",
  "charts.sparklineNote": "令牌描边，零图表库——仪表盘瓦片（规划：ZJDNS）。",
  "charts.barListNote": "权重条 + 等宽表格数字——排行列表、流量 Top-N。",
  "charts.requests": "次请求",
  "charts.donutLabel": "各产品请求占比",
  "charts.donutNote": "占比环 + 家族金色阶梯——类别构成、存储分布。",
  "charts.pieLabel": "各产品请求占比",
  "charts.pieNote": "环形图的实心版——扇形填充，同一阶梯与图例节奏。",
  "charts.stat.queries": "DNS 查询",
  "charts.stat.blocked": "过滤器拦截",
  "charts.stat.malware": "恶意域名",
  "charts.stat.latency": "平均延迟",
  "charts.statNote": "等宽大数 + 带符号环比 + 底部趋势——一卡一指标（仪表盘首行）。",

  // markdown
  "markdown.toc": '"本页目录"',
  "markdown.demoNote": "家族全量语法活样例（markdown-demo.md）——管线能渲染的语法都在这一篇里。",

  // brand
  "brand.favicons": "家族 favicon",
  "brand.jumpTop": "回到顶部",
  "brand.jumpBottom": "跳到底部",
  "brand.lightbox": "在灯箱中查看照片",
  "brand.jumpNote": "页面滚动后，浮动跳转按钮出现在视口角落（活的按钮组已在右上角）。",

  // actions
  "button.primary": "主要",
  "button.outline": "描边",
  "button.ghost": "幽灵",
  "button.danger": "危险",
  "button.disabled": "禁用",
  "control.mode": "模式",
  "control.quick": "快速",
  "control.pro": "专业",
  "control.device": "设备",
  "device.macbook": "MacBook Pro",
  "device.display": "Studio 显示器",
  "control.volume": "音量",
  "label.keybinds": "快捷键",
  "label.copy": "复制",
  "label.chips": "徽章与元信息",

  // paper
  "paper.goldStrip": "金色纸条",
  "paper.noteTitle": "种子物理胶带的便签纸",
  "paper.noteMeta": "确定性 ±4..7° 微倾角",

  // overlay & feedback
  "overlay.openModal": "打开模态",
  "overlay.show": "展开",
  "overlay.hide": "收起",
  "overlay.collapsed": "折叠内容经 grid-rows 0fr → 1fr 平滑过渡。",
  "overlay.popoverRow": "气泡行",
  "overlay.burger": "汉堡菜单",
  "overlay.burgerNote": "汉堡图标切换下拉面板（ZJBlog 的导航节奏）。",
  "modal.title": "家族模态",
  "modal.body": "墨色遮罩 + 模糊，纸面板浮起，240ms 退场窗口。",
  "modal.cancel": "取消",
  "modal.confirm": "确认",
  "alert.body": "危险警示内容（role=alert 留在调用点）",
  "toast.saved": "已保存",
  "toast.failed": "连接失败",
  "toast.done": "完成",

  // brand
  "brand.wordmark": "ZJDesign",
  "brand.ghost": "ZJ",
};
