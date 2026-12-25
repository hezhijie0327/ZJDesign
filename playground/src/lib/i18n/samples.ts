// Fixed target-language sample fixtures for the i18n demos.
// Unlike UI copy (which follows the active interface language), these strings
// must stay in their target language so a fixed zh-CN catalog or Chinese
// collation list always contains Chinese text.

export const SAMPLE_ZH_CART = {
  "cart.title": "你的纸张购物篮",
  "cart.items": "已为你预留 {count} 件",
} as const;

export const SAMPLE_ZH_OVERRIDES = {
  "copy.idle": "复制引文",
  "theme.dark": "玄墨夜色",
} as const;

export const SAMPLE_NAMES_ZH: readonly string[] = [
  "林知夏",
  "陈默",
  "王芳",
  "赵一鸣",
  "张远",
  "李思",
  "周宁",
  "吴桐",
  "徐青",
  "孙悦",
  "马骁",
  "高翔",
];

export const SAMPLE_NAMES_EN: readonly string[] = [
  "Grace Hopper",
  "Ada Lovelace",
  "Linus Torvalds",
  "Barbara Liskov",
  "Edsger Dijkstra",
  "Margaret Hamilton",
  "Donald Knuth",
  "Katherine Johnson",
  "Alan Turing",
  "Radia Perlman",
  "Guido van Rossum",
  "Frances Allen",
];
