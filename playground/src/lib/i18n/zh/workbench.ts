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
} satisfies Partial<Record<StringKey, string>>;
