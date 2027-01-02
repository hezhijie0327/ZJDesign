import type { ZjStringKey } from "../en.ts";

// Domain wordbook module: core. Composed in zh.ts — do not edit generated counts by hand; add keys here.
export const zhCore = {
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
  "misc.close": "关闭",
  "misc.jumpToBottom": "跳到底部",
  "misc.scrollDown": "向下滚动",
  "misc.skipToContent": "跳到正文",
  "toc.label": "本页目录",
  "toc.hideRail": "收起侧栏目录",
  "toc.showRail": "固定目录到侧栏",

  // Copy & print
  open_source: "打开来源",
  "misc.expand": "查看更多",
  "misc.collapse": "收起",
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
} satisfies Partial<Record<ZjStringKey, string>>;
