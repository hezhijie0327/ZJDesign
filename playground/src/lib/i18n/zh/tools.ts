import type { StringKey } from "../en.ts";

// Domain wordbook module: tools. Composed in zh.ts — do not edit generated counts by hand; add keys here.
export const zhTools = {
  "demo.crypto.sealed": "密封内容演示：加密信封随页面下发，输入密码后在会话内存中解密。",
  "crypto.prompt": "文件已密封，输入密码即可在会话内存中解密。",
  "crypto.passwordLabel": "密码",
  "crypto.passwordPlaceholder": "密码",
  "crypto.unlock": "解锁",
  "crypto.unlocked": "已解锁——仅在当前会话内存中解密",
  "crypto.relock": "重新密封",
  "crypto.failed": "密码错误——无法解密内容",
  "crypto.hint": "演示密码：ZJDesign",
  "demo.crypto.unlockSubmit": "createUnlockSubmit 连接密封信封 fixture 的接入示例。",
  "demo.tokens.palette": "按角色分组展示组件实际读取的全部颜色令牌：实时亮暗色值、对照界面场景与光学材质。",
  "demo.tokens.spacing": "纵向节奏、4px 间距网格与 φ 画幅比例——全部实时读取自 CSS 自定义属性。",
  "demo.tokens.motion": "令牌缓动曲线、φ 时长轨道、材质关键帧与 JS 弹簧预设——并排播放直观对比。",
  "demo.crypto.lockScreen": "棉纸卡片上的口令解锁界面，带口令显隐切换与 SEALED 邮戳。",
  "crypto.submitWiring":
    "createUnlockSubmit 接入行为：密码错误时返回 false，密码正确时通过 unlockCachedEnvelope 解锁。",
  "crypto.submitUnlocked": "信封已解锁——submit 返回 true，并传出 bundle 数据。",
  "crypto.submitLockAgain": "重新上锁",
  "crypto.submitFailed": "密码错误——submit 返回 false。",
  "crypto.submitHint": "演示信封密码：ZJDesign。重新上锁后再次解锁可即时完成（命中 bundle 缓存）。",
  // charts
  "demo.tokens.spacingNote": "——布局节奏令牌（节内卡片间距 / 节间留白）",
  "demo.tokens.phiNote": "字号 base–6xl 自 16px 基准按 φ^(1/3) 递增，micro–sm 为人体工学档位；圆角与时长按 φ 递增。",
  "demo.tokens.specimen": "暖纸墨金",
  "demo.tokens.phi":
    "人体工学紧凑字号与 φ 派生的展示字号、圆角、时长阶梯并列，数值实时读取自 CSS 计算样式（DESIGN.md §9）。",
  "demo.tokens.motionNote": "每次运行都更换 key（nonce）重新挂载胶囊，重放入场动画。",
  "demo.tokens.replay": "▶ 重播",
  // virtual input
  "demo.tokens.fragments": "展示 ./styles 的全部样式片段：实时示例与一键复制类名。",
} satisfies Partial<Record<StringKey, string>>;
