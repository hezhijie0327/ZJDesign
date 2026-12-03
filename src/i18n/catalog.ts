export type ZjLocale = "zh-CN" | "en";

/** Built-in English catalog for ZJDesign UI components (baseline). */
export const ZJ_EN = {
  // Theme & language
  "theme.auto": "Theme: system",
  "theme.light": "Theme: light",
  "theme.dark": "Theme: dark",
  "theme.black": "Theme: black",
  "nav.language": "Switch to 中文",
  "nav.installApp": "Install app",
  "nav.openMenu": "Open menu",
  "nav.closeMenu": "Close menu",
  "nav.mobileNav": "Mobile navigation",

  // Shell & scroll
  "misc.backToTop": "Back to top",
  "misc.skipToContent": "Skip to main content",
  "toc.label": "On this page",

  // Copy & print
  "copy.idle": "Copy",
  "copy.copied": "Copied",
  "copy.markdown": "Copy as Markdown",
  "editor.bold": "Bold",
  "editor.italic": "Italic",
  "editor.strike": "Strikethrough",
  "editor.code": "Inline code",
  "editor.bulletList": "Bullet list",
  "editor.quote": "Quote",
  "editor.preview": "Preview",
  "editor.edit": "Edit",
  "misc.expand": "Show more",
  "misc.collapse": "Show less",
  "run.debug": "Debug call",
  "run.args": "Arguments",
  "run.feed": "Raw feed",
  "run.settled.interrupted": "interrupted",
  "run.settled.duplicate": "duplicate",
  "run.settled.approval": "awaiting approval",
  "run.settled.failed": "failed",

  // Chat
  "chat.thinking": "Thinking",
  "chat.thought": "Thought",
  "chat.send": "Send",
  "chat.stop": "Stop",
  "chat.more": "More actions",
  "chat.backToBottom": "Back to bottom",

  "print.button": "Print / Save as PDF",
  "print.close": "Close preview",
  "print.hint":
    "Dialog didn't open? This preview is the print view — output it via your browser menu's Print (⌘P / Ctrl+P), or open this site in a system browser to print.",

  // Command palette
  "search.title": "Search",
  "search.inputLabel": "Search keywords",
  "search.placeholder": "Search…",
  "search.results": "Search results",
  "search.loading": "Loading index…",
  "search.noResults": "No matches",
  "search.empty": "Nothing to search yet",
  "search.hintSelect": "select",
  "search.hintOpen": "open",
  "search.hintClose": "close",

  // Sealed letter / lock screen
  "lock.eyebrow": "Sealed Letter",
  "lock.title": "This letter is sealed",
  "lock.description": "Enter the passphrase to open it — decryption happens only in your browser.",
  "lock.label": "Passphrase",
  "lock.placeholder": "Enter passphrase",
  "lock.show": "Show passphrase",
  "lock.hide": "Hide passphrase",
  "lock.submit": "Open",
  "lock.pending": "Opening…",
  "lock.wrong": "Wrong passphrase — please try again.",
  "lock.stamp": "SEALED",

  // Lightbox
  "lightbox.close": "Close",
  "lightbox.prev": "Previous image",
  "lightbox.next": "Next image",
  "lightbox.zoomOut": "Zoom out",
  "lightbox.zoomIn": "Zoom in",
  "lightbox.zoomReset": "Reset zoom",

  // Deck player
  "deck.slide": "Slide",
  "deck.slideN": "Slide {n} of {m}",
  "deck.prev": "Previous slide",
  "deck.next": "Next slide",
  "deck.notes": "Speaker notes",
  "deck.modeStacked": "View all",
  "deck.modePaged": "Present",
  "deck.fullscreen": "Fullscreen",
  "deck.exitFullscreen": "Exit fullscreen",
  "deck.print": "Print deck (one slide per page)",
  "deck.printHint":
    "No print dialog? This preview is the print content — output it from your browser's Print menu (⌘P / Ctrl+P).",

  // Editorial list & navigation
  "post.locked": "Locked",
  "post.deck": "Slides",
  "post.copyMarkdown": "Copy as Markdown",
  "post.prev": "Previous",
  "post.next": "Next",
  "post.nav": "Post navigation",

  // Markdown islands
  "mermaid.figure": "Mermaid diagram",

  // Comments (giscus)
  "comments.title": "Comments",
  "comments.notConfigured": "Comments are on the way",
  "comments.notConfiguredBlurb": "The comment section will appear here once giscus is configured.",

  // 404 / NotFound
  "notFound.description": "This page doesn't exist or has moved.",
  "notFound.action": "Back to home",

  // Dossier units
  "dossier.ageUnit": "years old",
  "dossier.expUnit": "years of experience",
  "dossier.yearUnit": "years",
} as const;

export type ZjStringKey = keyof typeof ZJ_EN;

/** Built-in Simplified Chinese catalog for ZJDesign UI components. */
export const ZJ_ZH_CN: Record<ZjStringKey, string> = {
  "theme.auto": "主题：跟随系统",
  "theme.light": "主题：亮色",
  "theme.dark": "主题：暗色",
  "theme.black": "主题：纯黑",
  "nav.language": "切换到 English",
  "nav.installApp": "安装 App",
  "nav.openMenu": "打开菜单",
  "nav.closeMenu": "关闭菜单",
  "nav.mobileNav": "移动端导航",

  "misc.backToTop": "回到顶部",
  "misc.skipToContent": "跳到正文",
  "toc.label": "本页目录",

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

  "lightbox.close": "关闭",
  "lightbox.prev": "上一张",
  "lightbox.next": "下一张",
  "lightbox.zoomOut": "缩小",
  "lightbox.zoomIn": "放大",
  "lightbox.zoomReset": "重置缩放",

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

  "post.locked": "加密文章",
  "post.deck": "幻灯片",
  "post.copyMarkdown": "复制为 Markdown",
  "post.prev": "上一篇",
  "post.next": "下一篇",
  "post.nav": "文章导航",

  "mermaid.figure": "Mermaid 图示",

  "comments.title": "评论与讨论",
  "comments.notConfigured": "评论区准备中",
  "comments.notConfiguredBlurb": "giscus 评论配置补齐后将在此展示，敬请期待。",

  "notFound.description": "页面不存在或已被移动。",
  "notFound.action": "返回首页",

  "dossier.ageUnit": "岁",
  "dossier.expUnit": "年经验",
  "dossier.yearUnit": "年",
};

export const ZJ_CATALOGS: Record<ZjLocale, Record<ZjStringKey, string>> = {
  en: ZJ_EN,
  "zh-CN": ZJ_ZH_CN,
};
