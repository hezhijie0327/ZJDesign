import type { ZjStringKey } from "../en.ts";

// Domain wordbook module: surfaces. Composed in zh.ts — do not edit generated counts by hand; add keys here.
export const zhSurfaces = {
  "taggraph.title": "图谱",
  "taggraph.stats": "{tags} 标签 · {links} 关联",
  "taggraph.hint": "滚轮缩放 · 拖动画布平移 · 点击标签查看关联",
  "taggraph.empty": "还没有标签图谱",
  "taggraph.empty_line": "几次调研后，标签会在这里连成图谱。",
  "taggraph.error": "图谱加载失败——刷新重试。",
  "taggraph.clear": "清空",
  "print.button": "打印 / 存为 PDF",
  "print.close": "关闭预览",
  "print.hint":
    "对话框未弹出？此预览即打印内容——用浏览器菜单的「打印」（⌘P / Ctrl+P）输出，或在系统浏览器中打开后再打印。",

  // Command palette
  "lock.eyebrow": "加密信件",
  "lock.title": "这封信上了锁",
  "lock.description": "输入口令即可拆信阅读——内容只在你的浏览器里解开。",
  "lock.label": "口令",
  "lock.placeholder": "输入口令",
  "lock.show": "显示口令",
  "lock.hide": "隐藏口令",
  "lock.submit": "拆信",
  "lock.pending": "拆信中…",
  "lock.wrong": "口令不对，再想想？",
  "lock.stamp": "SEALED",

  // Lightbox
  "lightbox.close": "关闭",
  "lightbox.prev": "上一张",
  "lightbox.next": "下一张",
  "lightbox.zoomOut": "缩小",
  "lightbox.zoomIn": "放大",
  "lightbox.zoomReset": "重置缩放",
  "lightbox.reveal": "查看原图",

  // Deck player
  "deck.slide": "幻灯片",
  "deck.slideN": "第 {n} 页，共 {m} 页",
  "deck.prev": "上一页",
  "deck.next": "下一页",
  "deck.notes": "演讲者备注",
  "deck.modeStacked": "连续浏览",
  "deck.modePaged": "逐页播放",
  "deck.fullscreen": "全屏放映",
  "deck.exitFullscreen": "退出全屏",
  "deck.print": "打印幻灯片（每页一页）",
  "deck.printHint": "对话框没弹出？这份预览就是打印内容——用浏览器菜单的「打印」（⌘P / Ctrl+P）输出即可。",

  // Editorial list & navigation
  "post.locked": "加密文章",
  "post.deck": "幻灯片",
  "post.copyMarkdown": "复制为 Markdown",
  "post.prev": "上一篇",
  "post.next": "下一篇",
  "post.nav": "文章导航",

  // Markdown islands
  "mermaid.figure": "Mermaid 图示",
  "mermaid.collapse": "折叠图表",
  "mermaid.expand": "展开图表",
  "mermaid.source": "查看源码",
  "mermaid.diagram": "查看图表",
  "mermaid.zoom": "放大查看图表",
  "mermaid.loading": "正在绘制图表",
  "mermaid.error": "图表语法错误",
  "geo.figure": "GeoJSON 地图示意",

  // Comments (giscus)
  "comments.title": "评论与讨论",
  "comments.notConfigured": "评论区准备中",
  "comments.notConfiguredBlurb": "giscus 评论配置补齐后将在此展示，敬请期待。",

  // 404 / NotFound
  "notFound.description": "页面不存在或已被移动。",
  "notFound.action": "返回首页",

  // Dossier units
  "dossier.ageUnit": "岁",
  "dossier.expUnit": "年经验",
  "dossier.yearUnit": "年",

  // Virtual keyboard
  model_viewer_label: "3D 模型",
  model_viewer_load: "加载 3D 预览",
  model_viewer_reset: "重置视角",
  model_viewer_expand: "在灯箱中放大",
  model_viewer_failed: "3D 预览不可用",
  "keyboard.title": "虚拟键盘",
  "keyboard.close": "关闭",

  // Virtual touchpad
  "touchpad.title": "虚拟触控板",
  "touchpad.left": "左键",
  "touchpad.right": "右键",
} satisfies Partial<Record<ZjStringKey, string>>;
