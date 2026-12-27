import type { StringKey } from "../en.ts";

// Domain wordbook module: tools. Composed in zh.ts — do not edit generated counts by hand; add keys here.
export const zhTools = {
  "demo.crypto.sealed": "密封内容演示——信封随页面分发，密码在会话内存中开启。",
  "crypto.prompt": "这份文件已被密封。输入密码即可在会话内存中解密。",
  "crypto.passwordLabel": "密码",
  "crypto.passwordPlaceholder": "密码",
  "crypto.unlock": "解锁",
  "crypto.unlocked": "已解锁——仅在会话内存中解密",
  "crypto.relock": "重新密封",
  "crypto.failed": "密码错误——内容无法恢复",
  "crypto.hint": "演示密码：ZJDesign",
  "demo.crypto.unlockSubmit": "createUnlockSubmit 接密封信封 fixture。",
  "demo.tokens.palette": "色彩令牌表，覆盖 light / dark / black 三档。",
  "demo.tokens.spacing": "--card-gap 与 --section-gap——布局节奏令牌。",
  "demo.tokens.motion": "入场动画组；replay 重挂载小方块让动画重播。",
  "demo.crypto.lockScreen": "撕边信纸 + 双胶带 + SEALED 邮戳 + 口令显隐输入框。",
  "crypto.submitWiring": "createUnlockSubmit 接线：密码错误返回 false，密码正确经 unlockCachedEnvelope 解锁。",
  "crypto.submitUnlocked": "信封已解锁——submit 返回 true 并交出 bundle。",
  "crypto.submitLockAgain": "重新上锁",
  "crypto.submitFailed": "密码错误——submit 返回 false。",
  "crypto.submitHint": "演示信封密码：ZJDesign。重新上锁后再解锁是即时的（bundle 缓存）。",
  // charts
  "demo.tokens.spacingNote": "——布局节奏 token（节内卡片间距 / 节间留白）",
  "demo.tokens.phiNote": "字号 base–6xl 自 16px 基准按 φ^(1/3) 递增，micro–sm 为人体工学档位；圆角与时长按 φ 递增。",
  "demo.tokens.specimen": "暖纸墨金",
  "demo.tokens.phi": "人体工学紧凑字号与 φ 派生的展示字号、圆角、时长阶梯并列对照，实时读取计算样式（DESIGN.md §9）。",
  "demo.tokens.motionNote": "每次运行都重挂芯片（key = nonce），让入场动画重播。",
  "demo.tokens.replay": "▶ 重播",
  // virtual input
  "demo.tokens.fragments": "./styles 的全部类名片段：实时标本与一键复制类名。",
} satisfies Partial<Record<StringKey, string>>;
