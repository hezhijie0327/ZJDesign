// 简体中文词库：与 en.ts 的 ZjStringKey 一一对应，缺 key / 拼错 key 编译报错。
// ZJ_EN（en.ts）是基准，本文件提供全量中文文案。

import type { ZjStringKey } from "./en.ts";

/** Built-in Simplified Chinese catalog for ZJDesign UI components. */
export const ZJ_ZH_CN: Record<ZjStringKey, string> = {
  // Theme & language
  "theme.auto": "主题：跟随系统",
  "theme.light": "主题：亮色",
  "theme.dark": "主题：暗色",
  "theme.black": "主题：纯黑",
  "nav.language": "切换到 English",
  "nav.installApp": "安装 App",
  "nav.openMenu": "打开菜单",
  "nav.closeMenu": "关闭菜单",
  "nav.mobileNav": "移动端导航",

  // Shell & scroll
  "misc.backToTop": "回到顶部",
  "misc.skipToContent": "跳到正文",
  "toc.label": "本页目录",

  // Copy & print
  "copy.idle": "复制",
  "copy.copied": "已复制",
  "copy.markdown": "复制为 Markdown",
  "editor.bold": "加粗",
  "editor.italic": "斜体",
  "editor.strike": "删除线",
  "editor.code": "行内代码",
  "editor.bulletList": "无序列表",
  "editor.quote": "引用",
  "editor.preview": "预览",
  "editor.edit": "编辑",
  "editor.live": "实时渲染",
  "editor.source": "纯源码",
  "inlineEdit.save": "保存",
  "inlineEdit.cancel": "取消",
  "ai.debug.args": "参数",
  "ai.debug.raw": "原始响应",
  "ai.debug.feed": "结果",
  "ai.debug.error": "错误",
  open_source: "打开来源",
  "copy.copy": "复制",
  "misc.expand": "查看更多",
  "misc.collapse": "收起",
  "run.debug": "调试此调用",
  "run.args": "参数",
  "run.feed": "原始返回",
  "run.settled.interrupted": "已中断",
  "run.settled.duplicate": "重复调用",
  "run.settled.approval": "待批准",
  "run.settled.failed": "失败",

  // Chat
  "chat.thinking": "思考中",
  "chat.thought": "已思考",
  "chat.send": "发送",
  "chat.stop": "停止",
  "chat.more": "更多操作",
  "chat.backToBottom": "回到底部",

  "print.button": "打印 / 存为 PDF",
  "print.close": "关闭预览",
  "print.hint":
    "对话框未弹出？此预览即打印内容——用浏览器菜单的「打印」（⌘P / Ctrl+P）输出，或在系统浏览器中打开后再打印。",

  // Command palette
  "search.title": "站内搜索",
  "search.inputLabel": "搜索关键词",
  "search.placeholder": "搜索…",
  "search.results": "搜索结果",
  "search.loading": "加载索引中…",
  "search.noResults": "没有匹配的结果",
  "search.empty": "暂无可搜索的内容",
  "search.hintSelect": "选择",
  "search.hintOpen": "打开",
  "search.hintClose": "关闭",

  // Sealed letter / lock screen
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
  "keyboard.title": "虚拟键盘",
  "keyboard.close": "关闭",

  // Virtual touchpad
  "touchpad.title": "虚拟触控板",
  "touchpad.left": "左键",
  "touchpad.right": "右键",
};
