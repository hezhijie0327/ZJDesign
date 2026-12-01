# ZJDesign

[![Version](https://img.shields.io/npm/v/@hezhijie0327/zjdesign?link=https%3A%2F%2Fwww.npmjs.com%2Fpackage%2F%40hezhijie0327%2Fzjdesign)](https://www.npmjs.com/package/@hezhijie0327/zjdesign)
[![License](https://img.shields.io/badge/license-Apache--2.0%20with%20Commons%20Clause-blue)](./LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-blue)](https://www.typescriptlang.org/)
[![Biome](https://img.shields.io/badge/Biome-2.x-green)](https://biomejs.dev/)

ZJ 产品家族的共享设计系统：暖纸底 × 墨色文字 × 琥珀金。将 ZJBlog / ZJKVM / ZJSearch / ZJStudio 四个项目的 tokens、Tailwind 片段、主题逻辑与 React 组件收敛为一个可发布的 npm 包（架构参考 lobe-ui 的单包多入口模式）。

- npm 包：`@hezhijie0327/zjdesign`
- 设计规范（英文）：[DESIGN.md](./DESIGN.md)
- 代理开发手册：[AGENTS.md](./AGENTS.md)

## 特性

- **Tokens 层（技术栈无关）**：`@property` 注册的颜色 token + 亮 / 暗 / OLED 黑三档 + 整页 0.3s 交叉淡化 + 零 webfont 字体栈，纯 CSS，任何项目可直接 import
- **Tailwind 片段层**：家族统一的类名片段常量（`CARD` / `BTN_PRIMARY` / `CHIP` …）+ `cn()`（clsx + tailwind-merge）
- **React 组件层**：Button / IconButton / Modal / Popover / Dropdown / Segmented / Switch / Slider / Kbd / Toast / Collapse / CopyButton / ProgressBar
- **主题层**：`useTheme`（auto / light / dark / black 四态）+ 防闪 bootstrap 脚本 + localStorage / cookie 双持久化
- **纸张语言**：撕纸 / 胶带（djb2 种子物理）/ 邮戳 / 荧光笔等 clip-path 装饰 + 确定性微倾角
- **零状态库依赖**：Toast 总线不依赖 jotai；运行时依赖仅 clsx + tailwind-merge

## 快速开始

```bash
pnpm add @hezhijie0327/zjdesign
```

消费方 `global.css`（Tailwind v4）：

```css
@import "tailwindcss";
@import "@hezhijie0327/zjdesign/tokens"; /* tokens + base + paper + behaviors */

@custom-variant dark (&:where(.dark, .dark *));

/* 片段类在包的 JS 产物里，需要让 Tailwind 扫描它 */
@source "../node_modules/@hezhijie0327/zjdesign/dist";
```

防闪脚本（首绘前注入 `<head>`）：

```tsx
import { THEME_BOOTSTRAP } from "@hezhijie0327/zjdesign/hooks";

// <script dangerouslySetInnerHTML={{ __html: THEME_BOOTSTRAP }} />
```

## 用法

```tsx
import { Button, Modal, toast, Toaster, useTheme } from "@hezhijie0327/zjdesign";
import { Tape } from "@hezhijie0327/zjdesign/paper";
import { Wordmark } from "@hezhijie0327/zjdesign/brand";
import { CARD, CHIP } from "@hezhijie0327/zjdesign/styles";

<Button variant="primary" onClick={() => toast("Saved")}>
  保存
</Button>;
```

子入口一览：

| 入口                            | 内容                                        |
| ------------------------------- | ------------------------------------------- |
| `@hezhijie0327/zjdesign`        | React 组件 + hooks（主入口）                |
| `@hezhijie0327/zjdesign/styles` | 片段常量 + `cn()`                           |
| `@hezhijie0327/zjdesign/hooks`  | 主题 / `useExitPresence` / `reducedMotion`  |
| `@hezhijie0327/zjdesign/paper`  | `Tape`（种子物理胶带）                      |
| `@hezhijie0327/zjdesign/brand`  | `Wordmark`（衬线字标 + 金句点）             |
| `@hezhijie0327/zjdesign/tokens` | CSS 入口（`/tokens/base.css` 等可单独引入） |

## 本地开发

```bash
pnpm install
pnpm build   # 构建 dist/
pnpm test    # vitest（jsdom）
pnpm lint    # biome
pnpm dev     # playground 视觉验证
```

## 文档

- [DESIGN.md](./DESIGN.md)：设计语言规范（tokens / 片段 / 纸张物理 / 动效）
- [AGENTS.md](./AGENTS.md)：代理协作约定与发布流程

## License

Apache-2.0 with Commons Clause — 详见 [LICENSE](./LICENSE)。
