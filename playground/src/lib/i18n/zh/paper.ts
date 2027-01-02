import type { StringKey } from "../en.ts";

// Domain wordbook module: paper. Composed in zh.ts — do not edit generated counts by hand; add keys here.
export const zhPaper = {
  "paper.goldStrip": "金色纸条",
  "paper.noteTitle": "种子物理胶带的便签纸",
  "paper.noteMeta": "确定性 ±4..7° 微倾角",

  // overlay & feedback
  "demo.paper.noteGroupPaper": "纸面与横线",
  "demo.paper.noteGroupTape": "胶带与种子",
  "demo.paper.noteGroupContent": "便签文案",
  "demo.paper.noteTiltField": "倾角",
  "demo.paper.noteTiltHint":
    "tilt='auto' 时，仅单张非顶中胶带触发 cardTilt(seed) 微倾（-0.35° 或 +0.45°）；顶中单张、双角与无胶带均保持 0° 水平。",
  "demo.paper.noteRuledField": "横线",
  "demo.paper.noteRuledHint": "开启空白纸面（blank）后，横线开关禁用且不显示横线。",
  "demo.paper.noteBlankField": "空白纸面",
  "demo.paper.noteListField": "分隔列表",
  "demo.paper.noteTapeField": "胶带预设",
  "demo.paper.noteTapeNone": "无胶带",
  "demo.paper.noteTapeStart": "起始角",
  "demo.paper.noteTapeCenter": "顶中",
  "demo.paper.noteTapeEnd": "末端角",
  "demo.paper.noteTapePair": "双角",
  "demo.paper.noteSeedField": "种子",
  "demo.paper.noteSeedRequired": "请输入非空种子，以保证胶带位置确定。",
  "demo.paper.noteTitleField": "标题",
  "demo.paper.noteMetaField": "元信息",
  "demo.paper.notePresetAuto": "单角便签",
  "demo.paper.notePresetRuled": "横线清单",
  "demo.paper.notePresetBlank": "顶中空白便签",
  "demo.paper.noteGalleryTitle": "tilt='auto' 的倾角表现",
  "demo.paper.tape": "种子物理胶带——位置偏移与 ±4°–7° 倾角由种子确定，可贴在起始角、末端角或顶中。",
  "demo.paper.strip": "撕边纸条（marker-strip）：不规则多边形 clip-path 裁切，配 -0.5° 手撕微倾。",
  "demo.paper.materials": "三种材质（DESIGN.md §10）：纸面承载内容，玻璃作为悬浮控件浮于上方，墨章用于操作按钮。",
  "paper.materialsNote": "内容放在纸面上，悬浮控件使用玻璃；撕边属于静置的纸面，不属于按压时会移动的控件。",
  "paper.materialPaper": "纸面承载内容",
  "paper.materialGlass": "chrome 浮在上方",
  "paper.materialInk": "按我",
  "demo.paper.note": "撕边 PaperSheet 工作台——调节静态倾角、横线、空白棉纸面与胶带位置。",
  "demo.paper.photoFrame": "棉纸拍立得相框：细线描边、φ 比例照片槽与 1.75rem 加厚底边留白。",
  "demo.paper.ghost": "空心描边水印文字（aria-hidden）。",
  "demo.paper.marker": "马克笔式高亮：撕边色条锚定在字身框底部，不横穿字形笔画。",
  "demo.paper.film": "电影胶片齿孔数字——分镜序号。",
  "demo.paper.postmark": "圆形邮戳——外圈虚线、内圈实线。",
  "demo.paper.noteSheet": "撕边 PaperSheet 便签组合：兄弟节点胶带与 NoteRow 便签行。",
  "demo.paper.tapePhysics": "五个种子下的胶带物理——由 djb2 哈希得出的偏移与角度在每次渲染中保持一致。",
  "demo.paper.markerText": "撕边色条高亮",
  "demo.paper.markerAfter": "——色条位于字身框底部，不遮挡文字笔画。",
  "demo.paper.bareNoteBody":
    "倾角作用在最外层容器；胶带作为兄弟节点渲染在带裁切的纸面内层之外，不会被撕边 clip-path 切断。",
  "demo.paper.tapePhysicsNote":
    "由 seed 的 djb2 哈希决定顶部偏移（-6 至 -9px）与旋转角（±4°–7°）：同种子同位置，跨重渲染与 SSR 稳定，无随机或抖动。",

  // print
} satisfies Partial<Record<StringKey, string>>;
