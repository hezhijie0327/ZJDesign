# ZJDesign

[![Version](https://img.shields.io/npm/v/@hezhijie0327/zjdesign?link=https%3A%2F%2Fwww.npmjs.com%2Fpackage%2F%40hezhijie0327%2Fzjdesign)](https://www.npmjs.com/package/@hezhijie0327/zjdesign)
[![License](https://img.shields.io/badge/license-Apache--2.0%20with%20Commons%20Clause-blue)](./LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-blue)](https://www.typescriptlang.org/)
[![Biome](https://img.shields.io/badge/Biome-2.x-green)](https://biomejs.dev/)

ZJ 产品家族的共享设计系统：暖纸底 × 墨色文字 × 琥珀金。将 ZJBlog / ZJKVM / ZJSearch / ZJStudio 四个项目的 tokens、Tailwind 片段、主题与多语言逻辑、纸张语言、Markdown/幻灯片/打印/加密工具与 React 组件收敛为一个可发布的单包多入口 npm 包（参考 lobe-ui 架构）。

- npm 包：`@hezhijie0327/zjdesign`
- 设计规范（英文）：[DESIGN.md](./DESIGN.md)
- 代理开发手册：[AGENTS.md](./AGENTS.md)

## 特性

- **Tokens 层（技术栈无关）**：`@property` 注册的颜色 token + 亮 / 暗 / OLED 黑三档 + 整页交叉淡化 + 零 webfont 字体栈 + 纸张/排版/地图/打印/行为样式表；**φ 黄金分割比例系统**（DESIGN.md §9）——字号（φ^(1/3) 阶梯 + `text-control`/`text-chip`/`text-micro` 命名档）、圆角（4→44.5px 纯 φ 阶梯）、动效（`--dur-fast/base/slow/elaborate` φ 时长 + `--ease-enter/exit/standard` 三缓动）全部出自同一几何，语义间距对保持 1:φ²
- **Tailwind 片段层**：家族统一的类名片段常量（`CARD` / `BTN_PRIMARY` / `CHIP` / `TOOLBAR` / `MODAL_SCRIM` …）+ `cn()`
- **共享 i18n 层**：`LocaleProvider` + `useZjLocale` + `useZjT` + `createTranslator` 及内置中英文组件词典，所有组件 `labels` 均可选并自动跟随当前语言
- **完整 React 组件层**：基础控件（`Button` / `IconButton` / `Modal` / `Drawer` / `Popover` / `Dropdown` / `Segmented` / `Tabs` / `Switch` / `Slider` / `Table` / `SortHeader` / `Kbd` / `Toast` / `Collapse` / `CopyButton` / `ProgressBar` / `Meter` / `Charts`）、框架与编辑积木（`AppShell` / `SiteNav` / `NavBar` / `MobileMenu` / `Footer` / `BackToTop` / `StoryBar` / `Reader` / `TableOfContents` / `CommandPalette` / `NotFound` / `EmptyState` / `SectionHeading` / `PostList` / `PostNav` / `ProjectCard` / `TagList` / `BackLink` / `ViewAllLink` / `AuthorCard` / `LockScreen` / `DossierSheetView` / `SealedDossier` / `InstallAppButton` / `ThemeToggle` / `LanguageToggle`）
- **表单 / 导航 / 数据展示 / 场景卡（lobe-ui 对齐层）**：`Checkbox` / `Radio` / `Input` / `Textarea` / `Select` / `Combobox` / `DatePicker` / `TimePicker` / `ColorPicker` / `ToggleGroup` / `Rate` / `Upload` / `Field` / `Alert` / `Tooltip` / `Breadcrumb` / `Pagination` / `Steps` / `Anchor` / `SideNav` / `Tree` / `ContextMenu` / `Hotkey` / `Accordion` / `AnimatedNumber` / `Statistic` / `List` / `Meta` / `Descriptions` / `ComparisonTable` / `ProTable` / `Tag` / `QRCode` / `Avatar 组` / `Favicon` / `FileTypeIcon` / `EmojiPicker` / `Highlighter` / `CodeDiff` / `MathFormula` / `SortableList` / `Citation` / `FollowUp` / `Result` / `ScrollShadow` 家族 / `EventCard` / `ProfileCard` / `ReceiptCard` / `RecipeCard` / `WeatherCard` / `AgendaCard` / `GuideCard` / `EntityCard`
- **图表库（20 种手绘 SVG，零图表依赖）**：`LineChart` / `BarChart` / `ComposedChart` / `RadarChart` / `ScatterChart` / `HeatmapChart` / `TreemapChart` / `FunnelChart` / `GaugeChart` / `CandlestickChart` / `SankeyChart` / `DataBars` / `AccuracyBarChart` / `Benchmark` 三件套 / `Legend` / `Tracker` / `StockTicker` / `ChartFrame`——全部骑 `CHART_SERIES` 金色梯，悬停读值
- **实时文档编辑器**：`TipTapEditor`（TipTap 3.x / ProseMirror——语法就地转换、工具栏、`@` 提及面板、slash 菜单；每个家族输入框都骑这一个输入引擎）
- **主题层**：`useTheme`（auto / light / dark / black 四态）+ 防闪 `THEME_BOOTSTRAP` + localStorage / cookie 双持久化
- **材质三界（DESIGN.md §10）**：纸承载内容（`--paper` 暖纸底 + 撕纸 / 胶带 / 邮戳）、玻璃悬浮 chrome（`--glass-bg`/`--glass-line` token + `GLASS` 片段——NavBar / 菜单 / Toast / 悬浮按钮 / 底部面板全部骑它）、墨盖下动作（`PRESS` 按压物理 + `--ease-spring` 灵动入场）——控制件绝不骑纸，内容绝不骑玻璃
- **品牌语言**：`Wordmark` / `FamilyMark` / `OgCard`
- **垂直能力子路径**：按需加载的 `./media`、`./markdown`（含 `Prose` / `Streamdown` / `compileDeck` / `createCodeHighlighter`）、`./chat`（AI 会话时间线）、`./editor`、`./deck`、`./print`、`./comments`（可选 `@giscus/react`）、`./crypto`、`./crypto/node`、`./keyboard`（虚拟键盘三变体）与 `./touchpad`（手势式虚拟触控板）

## 快速开始

```bash
pnpm add @hezhijie0327/zjdesign
```

消费方 `global.css`（Tailwind v4）：

```css
@import "tailwindcss";
@import "@hezhijie0327/zjdesign/tokens"; /* tokens + base + paper + prose + map + print + behaviors */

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
import { Button, LocaleProvider, ThemeToggle, toast } from "@hezhijie0327/zjdesign";
import { Wordmark } from "@hezhijie0327/zjdesign/brand";
import { AppShell } from "@hezhijie0327/zjdesign/layout";
import { Tape } from "@hezhijie0327/zjdesign/paper";

<LocaleProvider initialLocale="zh-CN">
  <AppShell actions={<ThemeToggle />} brand={<Wordmark>ZJApp</Wordmark>}>
    <Button variant="primary" onClick={() => toast("Saved")}>
      保存
    </Button>
  </AppShell>
</LocaleProvider>;
```

子入口一览：

| 入口                                 | 内容                                                                                                                                                                                                                      |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@hezhijie0327/zjdesign`             | 主入口：全部通用 React 组件、hooks、i18n、`format*` 与浏览器端 crypto 解密                                                                                                                                                |
| `@hezhijie0327/zjdesign/styles`      | Tailwind 片段常量 + `cn()`                                                                                                                                                                                                |
| `@hezhijie0327/zjdesign/hooks`       | 主题控制 / `useTheme` / `useExitPresence` / `useDialogFocus` / `useZoomPan` / 滚动工具                                                                                                                                    |
| `@hezhijie0327/zjdesign/i18n`        | `LocaleProvider` / `useZjLocale` / `useZjT` / `createTranslator` + 组件中英文词典                                                                                                                                         |
| `@hezhijie0327/zjdesign/paper`       | `NoteSheet` / `NoteRow`（纸条 idiom）+ `Tape`（djb2 种子物理胶带）                                                                                                                                                        |
| `@hezhijie0327/zjdesign/brand`       | `Wordmark` / `FamilyMark` / `OgCard` + favicons                                                                                                                                                                           |
| `@hezhijie0327/zjdesign/tokens`      | 完整 CSS 入口（亦支持 `./tokens/*.css` 按文件单引）                                                                                                                                                                       |
| `@hezhijie0327/zjdesign/layout`      | **底盘**：`AppShell`（页眉/页脚/回顶/内置移动抽屉——传 `menu` 即得）+ `PageFrame`（φ² 侧栏 + 内容度量的车身骨架，`aside`/`width` 一props 出响应式文档页）/ `NavBar` / `Footer` / `StoryBar` / `Reader` / `TableOfContents` |
| `@hezhijie0327/zjdesign/media`       | `Lightbox` / `LightboxViewer` / `FailedImage` / `FallbackImage` / `MediaTile`（审阅/选择墙单元）/ `VideoPlayer` / `AudioPlayer` / `CameraPreview`                                                                         |
| `@hezhijie0327/zjdesign/markdown`    | `Markdown` / `Streamdown` / `Prose` / `compileDeck` / `createCodeHighlighter` / remark 链                                                                                                                                 |
| `@hezhijie0327/zjdesign/chat`        | `Bubble` / `ChatMessage` / `ChatList` / `ThinkBlock` / `ChatActions` / `Composer`（AI 会话时间线，独立子路径）                                                                                                            |
| `@hezhijie0327/zjdesign/editor`      | `TipTapEditor` + `TipTapToolbar` / `TipTapBubbleMenu` / `TipTapSlashMenu` / `MentionMenu` / `CodeLanguageSelect`                                                                                                          |
| `@hezhijie0327/zjdesign/deck`        | `DeckViewer` / `useDeckPlayer` / `DECK_NOSCRIPT_CSS`                                                                                                                                                                      |
| `@hezhijie0327/zjdesign/print`       | `printDocument` 打印预览管线 + `PrintButton`                                                                                                                                                                              |
| `@hezhijie0327/zjdesign/comments`    | `GiscusComments` + `GiscusConfig`（可选 peer `@giscus/react`）                                                                                                                                                            |
| `@hezhijie0327/zjdesign/crypto`      | 浏览器端解密（`unlockEnvelope` / `unlockCachedEnvelope` / `createUnlockSubmit`）                                                                                                                                          |
| `@hezhijie0327/zjdesign/crypto/node` | Node 构建期加密（`seal` / `sealBytes` / `createEnvPasswordLoader` / `createLockedImageRegistry`）                                                                                                                         |
| `@hezhijie0327/zjdesign/keyboard`    | 虚拟键盘：`VirtualKeyboard`（full / compact / numpad 变体）、`Keycap`、键位表与 `useModifierLatch` 锁存状态机，`onReport` 回调解耦传输层                                                                                  |
| `@hezhijie0327/zjdesign/touchpad`    | 虚拟触控板：`Touchpad` 手势面（拖动移指针、点按左键、双指滚动、长按右键）+ `createTouchpadHandlers` 识别器                                                                                                                |
| `@hezhijie0327/zjdesign/ai`          | 家族 AI 面：工具调用行框架 + 19 个工具视图、运行轨道卡片、浏览器镜像、概览/中止助手（宿主自带翻译器）                                                                                                                     |
| `@hezhijie0327/zjdesign/results`     | 搜索结果呈现域：结果行/卡片/答案/侧栏家族、瓦片与网格面、`./results/map`（OpenLayers 兄弟入口）                                                                                                                           |

页面框架（家族统一）：`NavBar` / `Footer` / `StoryBar` 等外壳共用同一个流式度量 `--frame-measure`（`min(240rem, 70vw + 24rem)`）——80rem 以内通栏，之上每多一像素有 70% 进入页框；内容度量 `MEASURE`（`max-w-7xl` + `px-4`）及其上的内容外壳 `SECTION*` 保持 80rem 阅读宽度并在页框内居中（更宽的文本行不等于更多信息）；自带节奏的页面用 `cn(MEASURE, "py-…")`，需要通栏的网格 / 仪表盘页面直接使用 `FRAME`。断点在 Tailwind 默认值两端各补一档：`xs`（480px）、`3xl`（1920px）、`4xl`（2560px）。

## 页面底盘（一次 import 的车架）

新项目不再设计布局——底盘随包而来：

```tsx
import { AppShell, PageFrame } from "@hezhijie0327/zjdesign/layout";
import { Wordmark } from "@hezhijie0327/zjdesign/brand";

<AppShell
  actions={chrome}
  brand={<Wordmark>我的应用</Wordmark>}
  footer
  menu={navTree} /* 传导航树即得移动端抽屉 + 汉堡按钮 */
>
  <PageFrame aside={docsRail} width="reading">
    {page}
  </PageFrame>
</AppShell>;
```

底盘契约：AppShell 承载页眉（玻璃 NavBar 或自定义 header）、页脚、BackToTop、skip-link、加载条与内置移动抽屉；PageFrame 承载内容骨架——φ² 侧栏分割（288px 侧栏 : 48rem 阅读列 ≈ 1:φ²）、粘性定位、lg 断点响应式收起。布局比例与黄金分割对齐：`GRID_PHI`（61.8/38.2 双列）、`HERO`（--band-phi = 61.8dvh 首屏黄金带）、节距 1:φ²。车架固定，项目只换内饰（内容）、外观（品牌与色板）和发动机（应用逻辑）。

## 本地开发

```bash
pnpm install            # 安装依赖
pnpm build              # tsdown 构建 dist/
pnpm check              # tsc --noEmit
pnpm lint               # biome check .
pnpm test               # vitest run（jsdom）
pnpm dev                # playground 视觉验证
```

## 2026-12 重构（breaking changes）

本轮大整理（去重统一 × φ 黄金分割 × Playground 重造）包含以下不兼容变更，四仓消费者升级时需跟进：

| 变更                                                                | 迁移                                                                                      |
| ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `Typography` 改名 `Text`；`Icon` 移至 `atoms/Icon`                  | 更新导入名（props 不变）                                                                  |
| `AutoComplete` 并入 `Combobox`                                      | 改用 `Combobox` 的 `suggestions` / `onPick` / `allowFreeText`                             |
| `ScrollTo` 并入 `BackToTop`                                         | `<BackToTop direction="bottom" />`                                                        |
| `SettingsCard` 的 `Card` 别名删除                                   | 导入 `SettingsCard`                                                                       |
| `CompactPager` / `NumberPager` 移至 Pagination 模块                 | 导入路径不变（barrel 重导出）                                                             |
| `StatusChip` / `StatusTone` 移至 atoms/Badge                        | barrel 导入不变                                                                           |
| `--radius-*` / `--text-*` 覆写为 φ 阶梯                             | `rounded-2xl`（16→27.5px）与 `text-base/lg/xl` 视觉变化；如需旧值在消费方 `@theme` 覆写回 |
| `animate-pulse` 即软呼吸（2.4s）、`animate-spin` 即家族慢速（1.6s） | `animate-pulse-soft` / `animate-spin-slow` 已删除                                         |
| 进入/退出动画改骑 φ 时长（fade-up 0.42s、fade-in 0.26s）            | `useExitPresence` 默认窗口不变（160ms）                                                   |
| 过渡默认时长/缓动改为 `--dur-fast` + 签名曲线                       | 原内置 150ms/默认缓动如需保留可覆写 `--default-transition-*`                              |

## 文档

- [DESIGN.md](./DESIGN.md)：设计语言规范（tokens / 片段 / 纸张物理 / 动效）
- [AGENTS.md](./AGENTS.md)：代理协作约定与发布流程

## License

Apache-2.0 with Commons Clause — 详见 [LICENSE](./LICENSE)。
