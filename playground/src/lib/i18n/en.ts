// UI copy dictionary (baseline). Every other locale is Record<StringKey, string> —
// a missing or misspelled key is a compile error. Keys are dot-namespaced by area.

export const EN = {
  // header
  "header.themeAuto": "Theme: system",
  "header.themeLight": "Theme: light",
  "header.themeDark": "Theme: dark",
  "header.themeBlack": "Theme: black (OLED)",
  "header.langSystem": "Language: system",
  "header.langEn": "Language: English",
  "header.langZh": "Language: 中文",
  "header.install": "Install the playground as an app",

  // site
  "index.search": '"Search components…"',
  "site.title": "ZJDesign Playground",

  // hero
  "hero.eyebrow": "PLAYGROUND",
  "hero.title": "Warm paper",
  "hero.subtitle": "Every family component, on the family ground.",

  // sections
  "section.actions": "Actions",
  "section.display": "Display",
  "section.charts": "Charts",
  "section.paper": "Paper language",
  "section.overlay": "Overlay & feedback",
  "section.markdown": "Markdown",
  "section.tokens": "Design tokens",
  "section.brand": "Brand",
  "nav.components": "Components",

  // charts
  "charts.sparkline": "Requests, last 12 hours",
  "charts.sparklineNote": "Token stroke, no chart library — dashboard tiles (planned: ZJDNS).",
  "charts.barListNote": "Weight bars with mono tabular figures — ranked lists, traffic top-N.",
  "charts.requests": "requests",
  "charts.donutLabel": "Requests by product",
  "charts.donutNote": "Share-of-total ring with the family gold ladder — category mix, storage split.",
  "charts.pieLabel": "Requests by product",
  "charts.pieNote": "The donut's solid sibling — filled wedges, same ladder and legend rhythm.",
  "charts.stat.queries": "DNS queries",
  "charts.stat.blocked": "Blocked by filters",
  "charts.stat.malware": "Malware domains",
  "charts.stat.latency": "Average latency",
  "charts.statNote": "Mono headline + signed delta + baseline trend — one card per metric (the dashboard first row).",

  // markdown
  "markdown.toc": '"On this page"',
  "markdown.demoNote":
    "The family's full-syntax live sample (markdown-demo.md) — every construct the pipeline renders, one document.",

  // brand
  "brand.favicons": "Family favicons",
  "brand.jumpTop": "Back to top",
  "brand.jumpBottom": "Jump to bottom",
  "brand.lightbox": "Open the photo in the lightbox",
  "brand.jumpNote":
    "Floating jump buttons appear at the viewport corners once the page scrolls (the live pair sits top-right now).",

  // actions
  "button.primary": "Primary",
  "button.outline": "Outline",
  "button.ghost": "Ghost",
  "button.danger": "Danger",
  "button.disabled": "Disabled",
  "control.mode": "Mode",
  "control.quick": "Quick",
  "control.pro": "Pro",
  "control.device": "Device",
  "device.macbook": "MacBook Pro",
  "device.display": "Studio Display",
  "control.volume": "Volume",
  "label.keybinds": "Keybinds",
  "label.copy": "Copy",
  "label.chips": "Chips & meta",

  // paper
  "paper.goldStrip": "Gold strip",
  "paper.noteTitle": "Paper note with seeded tape",
  "paper.noteMeta": "deterministic ±4..7° rotation",

  // overlay & feedback
  "overlay.openModal": "Open modal",
  "overlay.show": "Show",
  "overlay.hide": "Hide",
  "overlay.collapsed": "Collapsed content folds via grid-rows 0fr → 1fr.",
  "overlay.burger": "Mobile menu",
  "overlay.burgerNote": "The hamburger (the ZJBlog navigation rhythm): one icon toggling a dropdown panel.",
  "overlay.popoverRow": "Popover row",
  "modal.title": "Family modal",
  "modal.body": "Ink scrim + blur, paper panel floats up, 240 ms exit window.",
  "modal.cancel": "Cancel",
  "modal.confirm": "Confirm",
  "alert.body": "Danger alert body (role=alert stays at the call site)",
  "toast.saved": "Saved",
  "toast.failed": "Failed to connect",
  "toast.done": "Done",

  // brand
  "brand.wordmark": "ZJDesign",
  "brand.ghost": "ZJ",
} as const;

export type StringKey = keyof typeof EN;
