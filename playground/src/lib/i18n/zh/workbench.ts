import type { StringKey } from "../en.ts";

// Domain wordbook module: workbench. Composed in zh.ts — keep keys in parity with en/workbench.ts.

export const zhWorkbench = {
  "workbench.stageLabel": "实时舞台",
  "workbench.inspectorLabel": "参数面板",
  "workbench.presetsLabel": "预设",
  "workbench.reset": "重置",
  "workbench.resetToDefaults": "重置为默认值",
  "workbench.modified": "已修改",
  "workbench.defaultsLabel": "默认值",
  "workbench.inheritColor": "使用默认色",
  "workbench.stageInvalidTitle": "参数无效",
  "workbench.stageErrorTitle": "标本渲染错误",
  "workbench.stageErrorHint": "调整参数即可恢复，或重置模型。",
  "workbench.docTocLabel": "本页目录",
  "workbench.docSectionOverview": "概览",
  "workbench.docSectionPlayground": "参数游乐场",
  "workbench.docSectionExamples": "场景示例",
  "workbench.docSectionApi": "API 参考",
  "workbench.docSectionBehavior": "行为与无障碍",
  "workbench.docSectionMaterials": "材质与光学",
  "workbench.docSectionRelated": "相关组件与源码",
  "workbench.docRequired": "必填",
  "workbench.docDefaultLabel": "默认值",
  "workbench.docTypeLabel": "类型",
  "workbench.docTypesTitle": "类型别名",
  "workbench.docInheritanceTitle": "继承与组合",
  "workbench.docFragmentsLabel": "样式片段",
  "workbench.docSourceLabel": "源码路径",
} satisfies Partial<Record<StringKey, string>>;
