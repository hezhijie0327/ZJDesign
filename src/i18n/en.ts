// UI 文案基准词库（English）：ZjStringKey 的来源。
// 新增语言 = 新建 ./<tag>.ts 导出 Record<ZjStringKey, string>（Partial 亦可，
// 缺失键回退 ZJ_EN）+ 在 context.tsx 的 ZJ_CATALOGS 注册。
// {name} 形式的占位符由 t(key, params) 替换。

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
  "editor.live": "Live render",
  "editor.source": "Plain source",
  "inlineEdit.save": "Save",
  "inlineEdit.cancel": "Cancel",
  "ai.debug.args": "Arguments",
  "ai.debug.raw": "Raw response",
  "ai.debug.feed": "Result",
  "ai.debug.error": "Error",
  open_source: "Open source",
  "copy.copy": "Copy",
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
  "lightbox.reveal": "View original",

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
  "geo.figure": "GeoJSON map",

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

  // Virtual keyboard
  "keyboard.title": "Virtual keyboard",
  "keyboard.close": "Close",

  // Virtual touchpad
  "touchpad.title": "Virtual touchpad",
  "touchpad.left": "Left click",
  "touchpad.right": "Right click",
} as const;

export type ZjStringKey = keyof typeof ZJ_EN;
