import type { StringKey } from "../en.ts";

// Domain wordbook module: paper. Composed in zh.ts — do not edit generated counts by hand; add keys here.
export const zhPaper = {
  "paper.goldStrip": "金色纸条",
  "paper.noteTitle": "种子物理胶带的便签纸",
  "paper.noteMeta": "确定性 ±4..7° 微倾角",

  // overlay & feedback
  "demo.paper.tape": "种子物理胶带——同种子确定性旋转，三种角落。",
  "demo.paper.strip": "撕边纸条按钮，纸色经 --strip 变量注入。",
  "demo.paper.materials": "三种材质（DESIGN.md §10）：纸承载内容，玻璃悬浮 chrome，墨盖下动作。",
  "paper.materialsNote": "控制件绝不骑纸，内容绝不骑玻璃；撕边属于留在桌上的东西，不属于按下去会动的东西。",
  "paper.materialPaper": "便签留在桌上",
  "paper.materialGlass": "chrome 浮在上方",
  "paper.materialInk": "按我",
  "demo.paper.note": "撕边便签纸，胶带钉住。",
  "demo.paper.photoFrame": "拍立得相框，底部留白放图注。",
  "demo.paper.ghost": "空心描边水印文字（aria-hidden）。",
  "demo.paper.marker": "标题关键词后面的马克笔高亮。",
  "demo.paper.film": "电影胶片齿孔数字——分镜序号。",
  "demo.paper.postmark": "圆形邮戳——外圈虚线、内圈实线。",
  "demo.paper.noteSheet": "便签纸：撕边纸面、角落胶带与便签行。",
  "demo.paper.tapePhysics": "跨 seed 的胶带物理——djb2 读数证明确定性。",
  "demo.paper.markerText": "马克笔高亮",
  "demo.paper.markerAfter": "，关键词背后的撕边金条。",
  "demo.paper.bareNoteBody": "旋转在外层——撕边 clip-path 裁的是子元素，所以胶带完整。",
  "demo.paper.tapePhysicsNote": "seed 的纯 djb2：同种子同胶带。摆放跨重渲染与 SSR 稳定——从不随机，从不错位。",

  // print
} satisfies Partial<Record<StringKey, string>>;
