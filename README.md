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

- **Tokens 层（技术栈无关）**：`@property` 注册的颜色 token + 亮 / 暗 / OLED 黑三档 + 基于 `--ease-color`（`cubic-bezier(1/φ², 0, 1/φ, 1)` 对称 S 曲线，单调零超调）的整页交叉淡化 + 零 webfont 字体栈 + 纸张/排版/地图/打印/行为样式表；**三常数黄金比例系统**（`--phi` φ≈1.618 结构级、`--silver-ratio` √2≈1.414 ISO A 对折不变功能级、`--sqrt-phi` √φ≈1.272 半步过渡级 `√φ×√φ=φ`，DESIGN.md §9）——字号（1rem 锚点 `text-base` 起 φ^(1/3) 阶梯至 `text-6xl` + `text-control`/`text-chip`/`text-micro`/`text-xs` 命名档 + **乐高语义角色预设** `text-caption/label/body/lead/subtitle/title/display` 自带 4px 网格行高与字重，固定 OG 画布 `text-og-*`）、Modulor 方块尺寸 `size-mod-xs…2xl`（24 / 32 / 40 / 48 / 64 / 80px，两档一步即 φ）、浮层宽度预设 `float-w-xs…xl`（14 / 18 / 23 / 29 / 37rem，自带移动端 `max-width` 保护）、白银对折工具 `aspect-silver` / `grid-silver` / `leading-heading`、圆角（`4→44.5px` φ 阶梯 + `rounded-card`/`rounded-panel`/`rounded-menu`/`rounded-field`/`rounded-t-sheet` 语义角色）、动效（`--dur-press/fast/base/slow/elaborate` ≈ 93 / 150 / 243 / 393 / 635ms φ 时长 + `--ease-enter` 签名曲线 / Anime.js 生成的 `--ease-spring` 轻机械回弹）全部出自同一几何，节距对保持 1:φ²，触控高度与间距工具保持 4px 人体工学网格；尺度元数据 `SCALE_CONSTANTS` / `TYPE_ROLES` / `MODULOR_SIZES` / `FLOAT_WIDTHS` 从 `./styles` 导出
- **Tailwind 片段层**：家族统一的类名片段常量（`CARD` / `BTN_PRIMARY` / `CHIP` / `TOOLBAR` / `MODAL_SCRIM` …）+ `cn()`
- **共享 i18n 层**：`LocaleProvider` + `useZjLocale` + `useZjT` + `createTranslator` 及内置中英文组件词典，所有组件 `labels` 均可选并自动跟随当前语言
- **完整 React 组件层**：基础控件（`Button`（含 `size="sm"` 紧凑工具条尺寸） / `IconButton`（含 `shape="square"` 固定框幽灵钮）/ `Modal` / `Drawer` / `Popover`（支持 `title` 吸顶面板头）/ `Dropdown` / `Segmented` / `Tabs` / `Switch` / `Slider` / `Table` / `SortHeader` / `Kbd` / `Toast` / `Collapse` / `CopyButton` / `ProgressBar` / `Meter` / `Charts`）、框架与编辑积木（`AppShell` / `SiteNav` / `NavBar` / `MobileMenu` / `Footer` / `BackToTop` / `StoryBar` / `Reader` / `TableOfContents` / `CommandPalette` / `NotFound` / `EmptyState` / `SectionHeading` / `PostList` / `PostNav` / `ProjectCard` / `TagList` / `BackLink` / `ViewAllLink` / `AuthorCard` / `LockScreen` / `DossierSheetView` / `SealedDossier` / `InstallAppButton` / `ThemeToggle` / `LanguageToggle`）
- **表单 / 导航 / 数据展示 / 场景卡（lobe-ui 对齐层）**：`Checkbox` / `Radio` / `Input` / `Textarea` / `SearchBox`（TipTap 搜索/纯文本输入） / `Select` / `Combobox` / `DatePicker` / `TimePicker`（双列 `List loop` 类 iOS 无限循环时分滚轮） / `ColorPicker` / `ToggleGroup` / `Rate` / `Upload` / `Field` / `Alert` / `Tooltip` / `Breadcrumb` / `Pagination`（含 `variant="arrows"`） / `Steps` / `Anchor` / `SideNav` / `Tree` / `ContextMenu` / `Hotkey` / `Accordion` / `AnimatedNumber` / `Statistic` / `List`（支持 `loop` 无限循环滚轮态） / `Meta` / `Descriptions` / `ComparisonTable` / `ProTable` / `Tag` / `QRCode` / `Barcode` / `Avatar 组` / `Favicon` / `FileTypeIcon` / `EmojiPicker` / `CodeDiff` / `DiffStat` / `MathFormula` / `SortableList` / `Citation` / `FollowUp` / `DownloadButton` / `EmptyState` / `ScrollShadow` / `EventCard` / `ProfileCard`（含 `align="start"` 实体卡形态） / `ReceiptCard` / `PolaroidCard` / `PosterShareSheet`（含 `composePolaroidPoster`） / `RecipeCard` / `WeatherCard` / `AgendaCard` / `GuideCard` / `DossierSheetView`
- **图表库（手绘 SVG，零图表依赖）**：`LineChart` / `BarChart` / `BarList` / `ComposedChart` / `RadarChart` / `ScatterChart` / `HeatmapChart` / `TreemapChart` / `FunnelChart` / `GaugeChart` / `CandlestickChart` / `SankeyChart` / `Sparkline`（`variant="line"|"area"|"bars"` 三合一） / `AccuracyBarChart` / `Legend` / `Tracker` / `StockTicker`——全部骑 `CHART_SERIES` 12 槽矿物颜料序列（金 / 鸢尾紫 / 青绿 / 朱砂 / 青 / 梅紫 / 陶土 / 蓝前缀 OKLab 色差分离，槽 8 `--accent-strong`，灰阶由 `chart-slate` 间隔），热力色 `heatColor` 采用 `t^φ` 黄金响应曲线，悬停读值；语法高亮代码卡统一用 `./markdown` 的 `CodeCard`
- **实时文档编辑器**：`TipTapEditor`（TipTap 3.x / ProseMirror——语法就地转换、工具栏、`@` 提及面板、slash 菜单；每个家族输入框都骑这一个输入引擎）
- **主题层**：`useTheme`（auto / light / dark / black 四态）+ 防闪 `THEME_BOOTSTRAP` + localStorage / cookie 双持久化
- **材质四元：纸 + 墨 + 玻璃 + 液体（DESIGN.md §6/§10）**：纸承载内容（`--paper` 棉纸底、`PaperSheet`/`PAPER_CARD`、兄弟位 `Tape` + 未裁剪外层 `.paper-contour` 轮廓投影，内容默认 0° 平直不歪）、玻璃只做悬浮 chrome（`GLASS` / `GLASS_STRONG` 92% 强玻璃 + `backdrop-blur-glass` + `shadow-glass` 光学内缘——NavBar / 菜单 / Toast / 工具条 / 键盘与触控板壳骑它，内容不骑玻璃）、墨盖下动作（主按钮 `bg-accent-strong text-accent-contrast` 金底墨字印章 + `PRESS` 93ms `dur-press` 压缩与 `ease-spring` 回弹）、**液体负责状态之间的连续传递**（anime.js `spring` 求解器闭式采样，经 anime `waapi.animate` 合成器 `transform` 关键帧或共享液态墨章滑块流动，打断时从精确位置与速度续接；液桥两端前导/拖尾差动拉伸后归位，水滴体积守恒 `scaleY = 1/scaleX`；不用 SVG gooey 模糊滤镜、不新增颜色 token、不牺牲静态材质肌理）；`ThemeToggle` 单击按 `auto → light → dark → black` 循环切换主题
- **品牌语言**：`Wordmark` / `FamilyMark`（`product` 与 `favicons/*.svg` 原图元及材质完全同源：φ 分段（0 / 38.2 / 61.8 / 100%）琥珀绸光渐变 + 暖棕接触阴影滤镜 + 偏光径向渐变液态圆点，透明底自适应深浅标签页；微几何经 φ 校准——放大镜 `r=21` 与描边 `13` 斐波那契比、设计双柱 `42×68 ≈ φ`、KVM 金色切分位 `y=52`；另导出 `FAMILY_MARKS` / `familyMarkSvg`）/ `OgCard`
- **垂直能力子路径**：按需加载的 `./media`、`./markdown`（含 `Prose` / 抗卡顿流式 `StreamingMarkdown` 与 `Streamdown` / `compileDeck` / `createCodeHighlighter`）、`./chat`（完整 ChatBot Kit，静态入口不含 Markdown/TipTap）、`./editor`、`./deck`、`./print`、`./comments`（可选 `@giscus/react`）、`./crypto`、`./crypto/node`、`./keyboard`（虚拟键盘三变体）与 `./touchpad`（手势式虚拟触控板）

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

### QRCode 自定义与 Wi-Fi 二维码

`QRCode` 基于 `uqr` 输出纯矢量 SVG，默认即为家族 token 配色：`color` 默认 `var(--ink)`、`bg` 默认 `var(--paper)`（棉纸色，与分享卡片底纸一致），`margin` 默认 `3`（叠加 uqr 自带 1 模块边框后恰为 **4 模块 ISO 标准静区**）。因为颜色走 token，`light` / `dark` / `black` 三档色板切换时底纸、墨色、码眼色与外层托底会一起平滑过渡（暗色与纯黑下同样保持高对比度）。若场景要求**固定浅底深墨**（如导出海报、印刷品或放进 canvas），可显式传入固定浅纸色与墨色（如 `bg="#fffefb" color="#1e1b16"`），或在外层套 `.theme-light` 局部亮色作用域（注意 canvas 序列化 SVG 时请传具体色值而非 `var()`，`ShareSheet` 内部就是这么做的）。

样式遵循「要精不全」与黄金分割（φ）原则，只保留契合暖纸 / 碳墨 / 琥珀金语言的款式，圆角与模块比例均由 φ 推导（`--phi`），而不是照搬草料全量造型库：

- **`dotStyle` + `dotFusion`（3 个基础点形 × 2 种连接方式）**：`dotStyle` 选基础点形（`"square"` 方正点、`"rounded"` 圆角点、`"circle"` 圆点，可用 `QRCODE_DOT_STYLES` 遍历，默认 `"square"`）；`dotFusion` 只决定相邻点之间**是否加连接桥**（默认 `true` **融合**，传 `false` 为**独立**）。**点本身的大小和轮廓在两种模式下完全相同**（独立模式的路径是融合模式字符串的严格前缀，孤立模块逐字节一致）：

  | 基础点形         | 点本身大小与轮廓（两模式一致）                                                | 融合 `dotFusion=true` 额外加的连接桥                                     |
  | ---------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
  | `square` 方正点  | 边长 `1/√φ ≈ 0.786` 的直角正方形（面积占比恰为 `1/φ ≈ 61.8%`）                | 相邻点中心间补厚度 = 边长的直角矩形桥（与点直边齐平）                    |
  | `rounded` 圆角点 | 边长 `1/√φ ≈ 0.786`、圆角 `d/(2φ) ≈ 0.243`（黄金圆角比 `1/(2φ)`）的圆角正方形 | 同款等厚矩形桥；末端圆角由端点那颗圆角方点自身收尾                       |
  | `circle` 圆点    | 半径 `1/φ² ≈ 0.382`（直径 `0.764`）的正圆                                     | 相切凹圆角液桥（腰宽 `1/φ ≈ 0.618`、圆角 `1/(2φ²)`，全程 G1 相切无尖角） |
  - **点尺寸最佳实践**：点主尺度 `DOT_SCALE = 1/√φ` 让方点面积占格比精确落在黄金分割 `1/φ = 61.8%`（处在 `52%–78%` 高容错甜区），圆点直径 `0.764` 约为方边长的 `97%`（补偿圆形面积感）；数据/桥子路径统一正环绕用 `nonzero` 干净并集；方点/圆角点融合时对所有全暗 `2×2` 块并入内部 `1×1` 中心补块，**外轮廓不变且彻底消除十字窗格针孔**，融合后是一整块实心连续图形。
  - **校正图案（alignment bullseye）**：继承所选 `dotStyle` 的圆角/圆形语言，同时严格保持 **ISO `1:1:1:1:1` 十字线宽比**（环厚 1 模块、白隙 1 模块、中心 1 模块——保证 jsQR / Vision / zxing 在密集码上稳定锚定，位置按标准固定）：`square` 为标准 5×5/3×3/1×1；`rounded` 为圆角方靶（外 `5×5` 圆角 `r=1`、内孔 `3×3` 方孔，环厚处处 1 模块）+ 圆角方芯 `1×1`（圆角与圆角点同为 `d/(2φ) ≈ 0.243`，**是圆角方而非圆点**）；`circle` 为同心圆外 `2.5` / 内孔 `1.5` / 圆芯 `0.5`。统一在 `<g data-alignment fill-rule="evenodd">` 内渲染。
  - 数据、格式信息、计时线统一走 `dotStyle` + `dotFusion`，所有风格组合均输出纯矢量 `<path>`（无 `<rect>` 特殊分支）。纯函数构建器 `dotStylePath(style, grid, offsetX, offsetY, fusion?)` 与 `finderPathD(style)` 已从主入口导出。
- **`eyeStyle`**：码眼（三个定位角）形状，默认 `"square"`，共 3 种与基础点形同名的款式（可用 `QRCODE_EYE_STYLES` 遍历）：
  - `square`（方正）：标准 ISO 7×7 / 5×5 / 3×3 直角方眼。
  - `rounded`（圆角）：共享胶囊圆角半径 `r = 0.5` 模块——外环圆角 `3r`、内孔圆角 `r`（内外弧圆心严格同心），3×3 瞳孔圆角也用同一个 `r`。
  - `circle`（圆形）：同心圆外径 `3.5`、内孔 `2.5`（环厚 1 模块），圆瞳孔半径取 φ 幂次 `φ^(2/3)`。
  - 组件层 `eyeStyle`、`dotStyle`、`dotFusion` 为相互独立的 prop；Playground 工作台按「**先配码眼 → 再配码点形状 → 再配码点是否融合**」动线排列：默认码点自动跟随码眼同名搭配，手动改码点后可用「恢复码点跟随码眼」一键复位。
- **`alignmentColor`**：校正图案独立墨色，**组件默认 `"var(--ok)"` 松绿 token**（与默认琥珀码眼 `var(--accent)`、墨色码点 `var(--ink)`、纸面 `var(--paper)`、默认琥珀图标色 `var(--accent)` 构成统一的默认 token 配色，随亮/暗/OLED 三档主题自动切换），可传任意 CSS 颜色或 token；想回到纯墨单色可显式传 `color` 同色值。工作台「校正图案色」预设 7 枚全部为契约 `<color>` token，也可用色板自定义。
- **`eyeColor`**：码眼独立墨色（**默认 `"var(--accent)"` 琥珀金 token**，随三档主题自动切换）；与任意码点/码眼组合都只输出纯矢量 `<path>`。
- **`version`**：固定码版本 `1–40`（载荷放不下时自动回退到自动版本）。
- **`cornerIcon` 与 `cornerPositions`**：`cornerIcon` 把图标叠加在定位眼的 3×3 内核正中（保留完整定位眼外框，图标统一为 2.3 模块大小）。`cornerPositions` 控制具体放在哪几个定位角，类型为 `QRCodeCornerPosition`（`"topLeft" | "topRight" | "bottomLeft"`，常量 `QRCODE_CORNER_POSITIONS` 可遍历）：**不传默认三个都放，也可传任意 1 个、任意 2 个或空数组 `[]`（不放）**。角标图标较小，线性图标建议加 `strokeWidth={3}` 并选用与内核高对比的 token 色（如琥珀码眼配 `var(--paper)`）。
- **`icon`（中心徽标）**：在码中心放一枚徽标，底托仅保留两种最稳的形态：`iconShape="circle"`（圆形，组件默认）或 `"roundedSquare"`（严格 1:1 圆角正方形，圆角半径为边长的 `1/(2φ)`）。徽标边长取符号宽度的 `1/(2φ²)`（约 19.1%，紧凑徽标比例），图标在徽标内占 `1/√φ`（约 78.6%）清晰饱满。**只要传入 `icon`，组件就会在生成模块渲染时主动为中心预留避让净区**：与「徽标外扩 `1/φ²` 模块呼吸净边」形状相交的码点整颗省略（不留半颗残边，也不是先画满再用底托盖住），空地外接框通常只占码宽约 24%，徽标外圈有一圈干净均匀的细留白；带 `icon` 时自动默认 `ecc="H"`（30% 纠错），覆盖这块净区绰绰有余。中心图标默认继承主题 token 色 **`var(--accent)`**（随亮/暗/OLED 自动切换，图标自身显式传 `color`/`fill` 时优先用图标自己的颜色）；底托色 `iconBadgeBg` 默认跟随 `bg`（与避让净区融为一体，看不到底托边界）；指定其他 token 色（如 `var(--accent-soft)`）即可显出圆形或圆角正方形底托。线性图标配中心徽标推荐 `color="var(--accent)"` + 纸色底托（亮色下琥珀墨对比度 5.9:1）。
- **`ecc`**：纠错等级 `"L" | "M" | "Q" | "H"`；未显式指定时无图标默认 `"M"`、带 `icon` 或非空 `cornerIcon` 自动默认 `"H"`。
- **`wifiQrValue({ ssid, password, encryption?, hidden?, transitionDisable?, saePasswordIdentifier?, saePkPublicKey?, identity?, anonymousIdentity?, eapMethod?, phase2Method?, domain? })`**：生成 Wi-Fi 扫码联网字符串，直接传给 `value`。个人网 / 开放网按 WPA3 规范 §8 `WIFI-qr` ABNF 字段顺序输出（`T → R → S → H → I → P → K`，`;` 分隔、`;;` 结尾），字段值沿用 ZXing 约定转义 `\ ; , : "`（WPA3 §8 规定的是 percent-encoding，两者对特殊字符不兼容，含 `; , : " \` 或非 ASCII 时建议真机实测）。
  - 个人网：`encryption` 支持 `"WPA2/WPA3" | "WPA3" | "WEP" | "nopass"`（缺省按有无密码推断）。密码型网络统一输出 `T:WPA`；`WPA3` 额外输出 `R:1`（Transition Disable：仅 WPA3-Personal / SAE），`WPA2/WPA3` 过渡模式不带 `R`，由路由器协商 SAE。`nopass` 按规范省略 `T:`（`WIFI:S:Guest;;`）；`WEP` 是规范未定义的 ZXing 扩展。
  - 可选 WPA3 字段：`transitionDisable`（`R:` 十六进制位图，按位或附加：1 = 仅 WPA3-Personal、2 = 仅 SAE-PK、4 = WPA3-Enterprise、8 = Wi-Fi Enhanced Open，例如 `WPA3` + `transitionDisable: 2` → `R:3`，`15` → `R:F`）、`saePasswordIdentifier`（`I:`，SAE 密码标识）、`saePkPublicKey`（`K:`，base64 压缩 SubjectPublicKeyInfo，SAE-PK 公钥）。
  - 企业网（RADIUS / 802.1X，WPA3 §8 未定义、属 ZXing 扩展）：`encryption` 支持 `"WPA2-EAP" | "WPA3-EAP"`，并可选传 `identity`（`I:` 用户名）、`anonymousIdentity`（`A:`）、`eapMethod`（`E:`，如 `PEAP` / `TTLS` / `TLS`）、`phase2Method`（`PH2:`，如 `MSCHAPV2`）、`domain`（`D:`）、`password`（`P:`）。`WPA3-EAP` 额外输出 `R:4`（WPA3-Enterprise Transition Disable）。**注意**：系统相机扫码通常不会自动加入企业网，需使用支持解析这些 ZXing 扩展字段的扫码工具；CA/客户端证书与 192-bit 套件约束无法写入二维码载荷。

流式铺满容器时把 `className="size-full"` 传给 `QRCode`（`lightbox` 模式下会作用在外层触发器上，内部 `<svg>` 跟随铺满）。下面的例子全部使用家族 token，并只在上方两个定位角放角标：

```tsx
import { LightboxRoot, QRCode, wifiQrValue } from "@hezhijie0327/zjdesign";
import { Wifi } from "lucide-react";

<LightboxRoot>
  {/* Token 配色自动适配 light / dark / black：圆融码点 + 琥珀圆角码眼 + 上方两个定位眼角标 */}
  <div
    className="aspect-square w-56 rounded-card border border-line p-4 shadow-card"
    style={{ backgroundColor: "var(--paper)" }}
  >
    <QRCode
      bg="var(--paper)"
      className="size-full"
      color="var(--ink)"
      cornerIcon={<Wifi color="var(--paper)" strokeWidth={3} />}
      cornerPositions={["topLeft", "topRight"]}
      dotStyle="rounded"
      eyeColor="var(--accent)"
      eyeStyle="rounded"
      lightbox
      value={wifiQrValue({ ssid: "HomeWiFi", password: "secret-pass", encryption: "WPA2/WPA3" })}
    />
  </div>
</LightboxRoot>;
```

### Barcode 线性条形码

`Barcode` 沿用 `QRCode` 的纸墨语言与纯矢量 SVG 输出（无 `foreignObject`、无额外运行时依赖，内置纯函数编码器 `encodeBarcode`）：默认 `color="var(--ink)"`、`bg="var(--paper)"`、`guardColor="var(--accent)"`，`light` / `dark` / `black` 三档色板自动适配。`format` 支持 `code128`（默认，自动切换 B/C 子码并附加校验符）、`code39`、`ean13`、`ean8`、`upca`，可用 `BARCODE_FORMATS` 遍历。

- **尺寸与静区**：`moduleWidth` 默认 `2`（单个窄模块像素宽），`height` 默认 `64`（条高像素）。`margin` 为四边对称静区（左右为码制 ISO 标准静区，上下留出同样的呼吸空间，不再顶天立地），默认取各码制 ISO 值（Code128 / Code39 `10`、EAN-13 `11`、EAN-8 `7`、UPC-A `9` 模块）。
- **校验位**：EAN-13 / EAN-8 / UPC-A 传 `12 / 7 / 11` 位纯数字时自动补校验位；传完整长度时校验并拒绝错误校验位；非法载荷（含 Code 128 非 ASCII、Code 39 不支持字符）直接抛错。
- **守护条与条端形状**：EAN/UPC 的起始/中间/终止守护条默认 `guardColor="var(--accent)"` 琥珀色，并向条底延伸 5 个窄模块（与二维码琥珀码眼同源）；传 `guardColor={color}` 可回到纯墨单色。`barStyle` 支持 `"square"`（默认，锐利像素）与 `"rounded"`（圆角半径 `moduleWidth/(2φ)`，与二维码圆融点同源），可用 `BARCODE_BAR_STYLES` 遍历。
- **可读文字与灯箱**：`showText` 默认关闭，开启后在条下居中渲染等宽可读文字（`textColor` 默认随 `color`）；`lightbox` 与 `QRCode` 一样把符号挂入 `LightboxRoot` 画廊，可矢量放大。

```tsx
import { Barcode, LightboxRoot } from "@hezhijie0327/zjdesign";

<LightboxRoot>
  <Barcode className="max-w-full" format="ean13" guardColor="var(--ink)" showText value="5901234123457" />
  <Barcode format="code128" value="ZJDesign-2026" />
</LightboxRoot>;
```

子入口一览：

| 入口                                 | 内容                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@hezhijie0327/zjdesign`             | 主入口：全部通用 React 组件、hooks、i18n、`format*` 与浏览器端 crypto 解密                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `@hezhijie0327/zjdesign/styles`      | Tailwind 片段常量 + `cn()`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `@hezhijie0327/zjdesign/hooks`       | 主题控制 / `useTheme` / `useExitPresence`（默认 `DUR.fast` 150ms）/ `useMotionAllowed` / `useReducedMotion` / `useMotionEnabled` / `useScrollLock` / `useDialogFocus` / `useZoomPan` / `animateScroll` 滚动工具                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `@hezhijie0327/zjdesign/i18n`        | `LocaleProvider` / `useZjLocale` / `useZjT` / `createTranslator` + 组件中英文词典                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `@hezhijie0327/zjdesign/paper`       | `PaperSheet`（主入口与 `./paper` 导出同一组件；旧 `NoteSheet` 包装已于 0.12 删除）/ `NoteRow` / `Postmark`（统一双环邮戳，物理在 `matter/Postmark`，仅从 `./paper` 导出）+ `Tape` / `tapePhysics` / `cardTilt`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `@hezhijie0327/zjdesign/brand`       | `Wordmark` / `FamilyMark`（`product` 同源 favicon）/ `OgCard` + favicons                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `@hezhijie0327/zjdesign/tokens`      | 完整 CSS 入口（亦支持 `./tokens/*.css` 按文件单引）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `@hezhijie0327/zjdesign/layout`      | **底盘**：`AppShell`（页眉/页脚/回顶/内置移动抽屉——传 `menu` 即得；默认 `header` 渲染内置 `NavBar`，传 `header={false}` 则不渲染任何页眉，适合 `fullBleed` 沉浸画布）+ `PageFrame`（共享 `MEASURE` 内容骨架 + 4px 网格响应式侧栏，`aside`/`asideSide`/`width` 组合 Editorial / Showcase / Instrument）/ `NavBar` / `Footer` / `StoryBar` / `Reader` / `TableOfContents`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `@hezhijie0327/zjdesign/media`       | `Lightbox` / `LightboxViewer` / `Image`（图片原子，与主入口同一引用）/ `FailedImage`（失败占位图块，公开仅从 `./media` 导出）+ `delegateImgFallback`（非 React HTML 图片失败兜底）/ `MediaTile`（审阅/选择墙单元）/ `ModelViewer`（3D 模型舞台：glTF/GLB/STL/OBJ、海报按需加载、可进灯箱放大；`LightboxItem` 支持 `kind: "model"` 与图片混排翻页，`three` 为懒加载 optional peer）/ `VideoPlayer` / `AudioPlayer` / `CameraPreview` / `MonitorFrame`（哑光棉纸壳监视器框：机壳统一持有 `paper-optics` 静态光学场，透明状态/标签/控制/dock 接缝条共享同一场不叠渐变；固定纯黑 `bg-black` 媒体井无光学层 / 自适应 `aspectRatio` 井尺寸 / `fullscreen` / `immersive` 视觉态 / `density` 紧凑密度）                                                                                                                                                                                                             |
| `@hezhijie0327/zjdesign/markdown`    | `Markdown`（memo 化）/ `StreamingMarkdown` / `Streamdown` / `useStreamReveal` / `createStreamBlockCache` / `openTailView` / `Prose` / `compileDeck`（可选 `brandLine`）/ `createCodeHighlighter` / remark 链                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `@hezhijie0327/zjdesign/chat`        | 完整 ChatBot Kit：`ChatConversation` / `ChatSessionList` / `ChatToolList` / `PromptStarters` / `ComposerShell` + `Bubble` / `ChatMessage` / `ChatList` / `ThinkBlock` / `ChatActions` / `Composer`（静态子入口不含 Markdown/TipTap，默认流式渲染器懒加载 `./markdown`）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `@hezhijie0327/zjdesign/editor`      | `TipTapEditor`（`format="markdown"\|"text"`、`disabled`、`mentionPeople` 内建装配提及）+ `TipTapToolbar`（实色 `bg-surface` 纸栏）/ `TipTapBubbleMenu` / `TipTapSlashMenu` / `TipTapMentionMenu`（自定义 `useEditor` chrome 配 PM 扩展 `MentionMenu`）/ `CodeLanguageSelect`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `@hezhijie0327/zjdesign/deck`        | `DeckViewer` / `useDeckPlayer` / `DECK_NOSCRIPT_CSS`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `@hezhijie0327/zjdesign/print`       | `printDocument` 打印预览管线 + `PrintButton`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `@hezhijie0327/zjdesign/comments`    | `GiscusComments` + `GiscusConfig`（可选 peer `@giscus/react`；默认按当前档位实时切换同源 `/giscus-light.css` / `/giscus-dark.css` / `/giscus-black.css` 三档主题且不重挂载 iframe，样式由包内 `src/comments/giscus-*.css` 统一持有）；兄弟子路径 `./comments/vite` 提供 `giscusThemeAssets()` Vite 插件（仅 Node 构建配置引入，dev 直接带 `ACAO` 伺服包内三份 CSS、build 在客户端 `outDir` 根目录原样产出三份 CSS）。生产若用 Cloudflare Workers Static Assets，在宿主 `public/_headers` 为 `/giscus-light.css`、`/giscus-dark.css`、`/giscus-black.css` 配 `Access-Control-Allow-Origin: *` 即可让 `giscus.app` iframe 跨域加载主题。                                                                                                                                                                                                                                                                      |
| `@hezhijie0327/zjdesign/crypto`      | 浏览器端解密（`unlockEnvelope` / `unlockCachedEnvelope` / `createUnlockSubmit`）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `@hezhijie0327/zjdesign/crypto/node` | Node 构建期加密（`seal` / `sealBytes` / `createEnvPasswordLoader` / `createLockedImageRegistry`）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `@hezhijie0327/zjdesign/keyboard`    | 虚拟键盘：`VirtualKeyboard`（玻璃壳无胶带，full / compact / numpad 变体，窄屏 ≤767px 自动切移动端底部键盘布局，可选 `closing` 配合 `useExitPresence`）、物理唇边 `Keycap`、`useModifierLatch`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `@hezhijie0327/zjdesign/touchpad`    | 虚拟触控板：`Touchpad` 手势面 + 玻璃外框 `FloatingTouchpad`（`closing` / `closeOnEscape` 可选）+ `createTouchpadHandlers` 识别器                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `@hezhijie0327/zjdesign/ai`          | 家族 AI 面：`MarkdownAnswer`（共享抗卡顿流式引擎）、`OverviewCard` / `OverviewTrigger`、状态聚合与阈值表盘 `DecisionsCard`（`onCite` 可点 `#n` 来源定位，极性按真实 `status` 着色，`normalizeDecisionView` / `AiDecisionView`）、带 `Meter` 进度条的 `TaskCard`、`sourceByNumber` 引用解析、`ReportPaper`（统一 `PAPER_CARD` 哑光棉纸报告壳：静态 `paper-optics` 无悬停光斑/位移，打印与屏幕打印预览清成纯白无阴影纸面）/ `DocumentView`、工具行框架（`TOOL_VIEWS` 19 个工具键 / 18 个 `ToolView` 适配器 + `./ai` 共享展开内核 `ToolCallRow`，ZJSearch 宿主 `ToolRow` 即组合它）、基于 `MonitorFrame` 的浏览器实况卡 `BrowserMirrorSection` 与接管台 `BrowserLightbox`（接缝状态条（多会话下拉）/单行页签轨道/紧凑地址栏、手机竖屏 `ActionDock` + `MobileSheet`、「画面全屏」与短横屏 `immersive` 纯黑井 + 自动隐藏 `TOOLBAR` 胶囊；宿主经 `configureAiTransport` 注入传输、`LocaleProvider` 提供中英文案） |
| `@hezhijie0327/zjdesign/results`     | 搜索结果呈现域：结果行/卡片/答案/侧栏家族（`Answers` + 各 `*Answer`、`NoResults`/`Corrections`）、`ImageResultsGrid` / `CodeResultCard` / `ImageLightbox` / `InfiniteScrollSentinel`（0.12 规范命名，主入口另有 `ImageGrid` 元素）与瓦片网格、`./results/map`（OpenLayers 兄弟入口：`MapCard` / `MapResult`，可选 peer `ol` 外置不打包）                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |

页面框架（家族统一）：`NavBar` / `Footer` / `StoryBar` 等外壳与内容度量 `MEASURE`（`max-w-7xl` + `px-4`）及内容外壳 `SECTION*` 共用同一条 80rem 居中列——宽屏下品牌标识、章节条、页面标题、侧栏与正文共享同一条左右边界（不在正文外再套一圈更宽的外框）。自带节奏的页面用 `cn(MEASURE, "py-…")` 并直接铺满内缘轨道；`FRAME`（`--frame-measure` = `min(240rem, 100vw/φ + 80rem/φ²)`）只留给确实需要更宽画布的仪表盘 / 工具页显式选用。带右栏列表与详情共用同轨弹性主栏：`RAIL_LAYOUT_WIDE` 铺满 `MEASURE` 内缘，`RAIL_MAIN`（`min-w-0 flex-1`）与 `18rem` 右栏（`gap-10`）相邻（80rem 封顶时主栏 57.5rem / 920px），`DETAIL_RAIL_GRID`（`minmax(0,1fr)_18rem`）与其逐轨对齐；页内标题直接放在整轨上、不另加 `max-w-*` 居中。断点在 Tailwind 默认值两端各补一档：`xs`（480px）、`3xl`（1920px）、`4xl`（2560px）。

### 抗卡顿流式 Markdown 与 ChatBot Kit

AI 流式回答统一走包内抗卡顿流式引擎（`StreamingMarkdown` / `Streamdown` / `./ai` 的 `MarkdownAnswer`），不要在流式热路径上自行逐字包 `<span>`、调用 `rehypeStreamChars` 或对每个 token 做全文 `remark-parse`：

- **抖动缓冲揭示（`useStreamReveal`）**：把突发到达的字符块摊在自适应窗口释放，硬上限最老未显示字符延迟 ≤120ms（`realtime` 预设立即 verbatim）；网络流 `settled`、替换整段文本、`MotionProvider enabled={false}` 或系统 reduced-motion 时立即显示全文，结束后不会继续拖尾打字。
- **增量块冻结**：`createStreamBlockCache` / `useIncrementalBlocks` 只扫描新增行（O(增量)），只在确认边界冻结块且冻结块文本永不改写；流式块外层不套 `animate-fade-up`，也没有逐字 `<span>`，活动尾端仅一根静态金色 CSS 光标（`.zj-streaming-tail`）。
- **未闭合结构立即可见**：开放代码围栏立即以纯文本 `<pre><code>` 渲染在精确同几何的 `.code-card` 壳内（开放围栏期间不跑 Shiki，闭合瞬间只换 token 颜色、零盒跳变），未闭合 `$$` 先显示安静源码，半链接保留标签文字只藏半截 URL。宿主若自带纯 mono `code`/`pre` 覆写映射，开放代码也走同一映射渲染，闭合零重挂载。
- **宿主状态提交严格保序**：宿主把所有 NDJSON/SSE 线事件按到达顺序同步函数式提交进 React state（`setState(prev => reduce(prev, ev))`；如想降低渲染频率用 `useDeferredValue` 延迟渲染而非延迟入队），**不要**把带 `phase` 守卫或累积器的流式 fold 包进 `startTransition`——React 会先提交 urgent 的 `settle`，再把跳过的 transition updater 放到终态上重放，导致正文 delta 被非终态守卫整批丢弃、或闭合累加器重放出幽灵行（ZJSearch `useAiSearch` 与 ZJStudio 实测踩过并已修正）。抗卡顿视觉节奏由渲染层 `StreamingMarkdown`/`useStreamReveal` 抖动缓冲负责，不要靠打乱状态队列换流畅。

ChatBot Kit（`./chat`）是产品无关的受控组件集合，宿主只接回调与消息数据，不绑定任何后端路由或状态库；默认 Markdown 渲染器经 `React.lazy` 懒加载 `./markdown`，因此静态引入 `./chat` 不会把 Markdown 或 TipTap 拉进首屏包：

```tsx
import { useState } from "react";
import { ChatConversation, type ChatConversationMessage } from "@hezhijie0327/zjdesign/chat";

export function AssistantPanel() {
  const [messages, setMessages] = useState<ChatConversationMessage[]>([]);
  const [streaming, setStreaming] = useState(false);

  return (
    <ChatConversation
      messages={messages}
      streaming={streaming}
      title="助手"
      starters={[{ title: "总结这篇材料", prompt: "请总结这篇材料的核心结论" }]}
      onSend={(text) => {
        // 宿主在这里发起自己的 NDJSON / SSE 流并按到达顺序同步更新 messages（平滑渲染交给 StreamingMarkdown）
        setStreaming(true);
        setMessages((prev) => [...prev, { id: crypto.randomUUID(), role: "user", content: text }]);
      }}
      onStop={() => setStreaming(false)}
      onRegenerate={(messageId) => {
        // 从该条重新生成；部分中断时 message.error 会自动给出软色重试条
      }}
    />
  );
}
```

纸张与浮层组合要点：

- 撕边便签统一用 `PaperSheet`（主入口与 `./paper` 导出同一组件）：`tape`/`tapes` 里的 `Tape` 永远是内层 `.paper-note` 的兄弟节点，投影在未裁剪的 `.paper-contour` 外层。自带 `seed` 的 `Tape` 不要再加 `left-*`/`top-*`/`-translate-x-1/2` 定位类（内联 `transform` 与 `translate` 属性会叠加）。`tilt="auto"` 只对单角胶带按 `cardTilt(seed)` 微倾；无胶带、`corner="center"` 顶中或双角及以上支撑都保持 0° 平直。`PaperSheet` 与小票本身从不悬停抬升。
- 承载真实日期或状态信息的 `Postmark` 传 `decorative={false}`（默认装饰态会 `aria-hidden`），放在文档流末尾而非绝对定位压在表单错误上。
- 拍立得照片卡用 `PolaroidCard`（内建 `useImgFallback` 失败兜底门与同心圆角媒体位，`fit="contain"` 可不裁边展示贴纸插画；`tilt="auto"` 同样只在单角胶带时微倾）。
- 项目卡 `ProjectCard` 封面默认 `mediaAspect="phi"`（`aspect-phi` ≈ 1.618:1），紧凑网格需要横幅时用规范 `mediaAspect="wide"`（`21:9`），替代宿主深层选择器 `[&_.aspect-phi]:aspect-[21/9]` 覆盖（消费方后续迁移即可）。外层 `Link`（或 `linkComponent`）+ 内层 `article` 语义不变，圆角仍同心（外 `rounded-card` 17px − `p-2` 8px = 内 9px）；外层 `group-lift` 与内层 `group-lift-face` 让细指针悬停时纸面抬升 2px 与 `shadow-pop` 同步发生，触屏、内部聚焦、减弱动效与 `data-motion="off"` 下保持静止。密集型结果/AI/列表行（`CARD_FLAT` / `RESULT_CARD` / `SURFACE_CELL`）保持扁平，不统一加纸光学层。悬停抬升作用于整个外层 `group-lift` 装配组（`translate` 与静态 `rotate` 独立合成），胶带、角标、正文与纸面同步移动 2px；`shadow-card → shadow-pop` 只落在纸面 `group-lift-face` 上，外层不产生矩形投影；细指针悬停且非 `focus-within`、非减弱动效时才触发。小票组件 `ReceiptCard` 支持行首 `leading` 缩略图插槽、`tape` 顶部外置胶带（自动放在锯齿遮罩外）与 `stampNote` 票号位。富海报分享弹窗 `PosterShareSheet` 组合海报预览、当面扫码二维码与可选 `summary` 插槽（保存 PNG / 复制链接 / 系统分享 / 发送图片文件，`compose` 回调配合 `composePolaroidPoster` 使用，所有文案经 `labels` 传入），可选 `qrProps` 自定义二维码样式（`dotStyle`/`eyeStyle`/`icon`/`iconShape` 等同步作用于屏幕码与海报隐藏码源，海报码源仍固定棉纸底墨色）。

### 统一 Anime.js 运动内核与 Snappy 图标形变

全库运动参数收敛到同一个物理弹簧注册表 `MOTION_SPRINGS`（`{ stiffness, mass, dampingRatio }`）：

- **CSS 与 JS 同源曲线，交互/液态/打字机/流式严格走 Anime.js**：`--ease-spring` 由 Anime.js `spring` 求解器采样生成 `linear(...)`（仓库脚本 `scripts/sync-motion-spring.mjs` 一键同步、测试钉死零漂移），`src/lib/liquid.ts` 的液桥与冲击曲线直接调用 Anime.js `spring()` 闭式解（`solveAnimeSpring`），纯 CSS 悬停/按压过渡与 JS 驱动弹簧跑的是同一条物理曲线。JS 侧统一走内部 `motionEngine`（`anime` 代理标量/自定义属性弹簧、`waapi.animate` 包装合成器飞行、`createEngineTicker` 以 anime 时间轴增量驱动的空闲即停时钟），并由 `motionGate` 统一向包内动画实时同步 `0.5× / 1× / 2×` 倍速与关停归零——只管理包内创建的动画，绝不暂停或改动宿主自己的 Anime.js 计时器，也不再用 `setInterval`/手搓 rAF 驱动流式、打字机或平滑滚动补间（`animateScroll` 也由 anime 驱动）。边界说明：指针追光、拖拽惯性、缩放手势、轮播吸附等专用物理积分器与纯氛围 CSS 循环（骨架、旋转、`marquee`、`hint-bob` 等受 `data-motion="off"` 门控）保持原有最优实现。
- **一个总开关 + 全局倍速**：`MotionProvider` 的 `enabled` 同时关停 CSS 过渡/动画与包内进行中的弹簧/路径动画并精确落到终态；可选 `speed` 倍率与 Playground 顶栏的 `0.5× / 1× / 2×` 倍速选择器统一控制包内动画播放速率。减弱动效（`prefers-reduced-motion`）下所有形变与过渡立即跳终态。
- **Snappy 图标形态变形（Morph）**：复制按钮（复制↔对勾，`CopyButton`/`MermaidBlock`/`CopyLinkButton`）、音频/视频播放键（播放↔暂停，`AudioPlayer`/`VideoPlayer`）、应用外壳与站点导航菜单钮（菜单↔关闭，`AppShell`/`SiteNav`）、全屏切换钮（最大化↔退出全屏，`LightboxViewer`/`Lightbox`/`VideoPlayer`/`DeckPlayerChrome`/`BrowserLightbox`）以及密码显隐钮（眼睛↔闭眼，`LockScreen`）在状态切换时，**同一个 `<svg>` 内的同一条 `<path>` 路径直接连续形变**（MorphIcons 纯几何 Procrustes 旋转对齐算法 + Anime.js `k=420, c=30` 物理 snappy 弹簧），不是两个图标交叉淡入淡出；首次挂载与 SSR 直接渲染精确路径，打断时从屏幕当前形状继续形变。依赖 `animejs` 与 `morphicons` 已作为本包普通依赖自动安装，业务方无需额外安装。

### 图标选型三边界（lucide-react / MorphIcon / simple-icons）

设计新界面时按「**两类图标来源 × 两种呈现模式**」选——`morphicons` 不是第三套图标库，它只是套在 lucide 字形上的形变模式（静态长相仍是 lucide 描边）：

| 场景                                           | 用什么                                                              | 典型例子与规则                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ---------------------------------------------- | ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 普通界面功能图标（默认，~95% 图标位）          | `lucide-react`（静态 + CSS 过渡）                                   | 动作、导航、状态、输入、分类；方向翻转换图标用同一个图标做 CSS 旋转（`Chevron` 上下翻转）；纯填充/颜色状态（`Star` 收藏、`Heart` 点赞）用 `fill`/`color` 过渡；跨分支替换或点了开新弹层的静态触发图标也保持普通 lucide                                                                                                                                                                                                                                |
| 同一按钮内原地翻转的高频状态反馈               | 内部 `MorphIcon`（组件已内置，业务方直接用对应业务组件即可）        | 已挂载 5 对：`复制↔对勾`、`播放↔暂停`、`菜单↔关闭`、`最大化↔退出全屏`、`眼睛↔闭眼`。新增形变对须先过真实弹簧中间帧审片；`太阳↔月亮`、`+↔×`、实心↔空心同色 `d` 等已验证不合适，禁止硬套                                                                                                                                                                                                                                                                |
| 第三方公司 / 产品 / 支付 / 服务 / 网络品牌标识 | `@icons-pack/react-simple-icons`（`<Si*>`），已有封装原子优先用封装 | 登录服务商行用 `ServiceIcon`（内部已封装），网页站点图标用 `Favicon`；只有「品牌本身就是信息」时才直接用 `<Si*>`（微信支付/支付宝渠道、GitHub 主页链接、Tor 网络类别）。默认 `color="currentColor"` 跟随主题墨色（暗色下 GitHub 等深色品牌标不会隐身），不要随手写死官方深 hex；品牌色只用于品牌识别场景（如支付渠道色），不新增颜色 token；装饰性用法传 `aria-hidden="true" title=""`；品牌图标绝不形变成 lucide、绝不用 `SiGithub` 代表「代码」功能 |

更完整的契约与审片清单见 [DESIGN.md §12](DESIGN.md#12-icon-library--morph-scenario-boundaries)。

### 液体连续性与「步骤条」选型

「纸、墨、玻璃」定义静止时谁承载内容、谁浮在上面、谁盖下动作；「液体」定义状态切换时元素怎样连续地从一个位置/形态流到另一个位置/形态，而不是生硬闪现、换字体或跳宽：

- **`InlineEdit` 展示↔编辑连续与干净单一模型（0.14）**：`InlineEdit` 统一为一套受控/非受控状态逻辑，没有任何双模式分支——非受控用 `defaultOpen`（默认 `true` 直接进编辑器，宿主原有 `{editing && <InlineEdit .../>}` 条件挂载写法升级后照常直接展开），保存或取消组件都会自行关闭会话并回调（`onCancel` 改为可选回调）；受控用标准 `open` + `onOpenChange`。`surface="field"`（默认）保留光学输入框壳用于消息/段落编辑；做标题行内零跳变编辑时传 `defaultOpen={false} surface="line"`：编辑器通过 `.zjs-editor-line` 继承外层文字的字族、字号、字重、行高与字距，与展示触发器共享相同的 `px`/`py` 与常驻 1px 底边线，每次打开都从最新 `value` 初始化全新草稿。

```tsx
import { InlineEdit } from "@hezhijie0327/zjdesign";
import { useState } from "react";

function InlineTitle() {
  const [title, setTitle] = useState("纸面物理札记");
  return (
    <InlineEdit
      defaultOpen={false}
      surface="line"
      value={title}
      label="重命名标题"
      onSave={setTitle}
      className="font-serif text-xl font-semibold leading-8 text-ink"
    />
  );
}
```

- **`Switch` / 菜单开关行**：轨道与滑块片段（`SWITCH_TRACK`/`SWITCH_THUMB`）单一来源；`ChatMenu` 的 `menuitemcheckbox` 行通过共享装饰开关视觉与同一个 `useLiquidSwitchThumb` 驱动液滴拉伸/倾斜形变，不嵌套第二个 `<button>`，也不另画一套开关皮肤。滑块位移仍走 CSS `translate`（保证 RTL、减弱动效与手动类切换契约），液滴形变走 WAAPI `transform` 且从不调度 rAF。
- **变体同源 DNA 与「变体不改家族基因」原则**：所有变体继承母组件的材质角色、选中色族与字重层级，只改变几何/密度/方向，绝不为了做动画把组件换成另一族皮肤（例如把实心琥珀印章 `bg-accent-strong text-accent-contrast` 改成浅琥珀软胶囊，或把纸面对话框改成玻璃框）。因此：
  - `Tabs` `variant="underline"`：文字全程保持纸面上的 `text-accent`（每帧对比度安全），所以一条共享液体墨线（`.liquid-indicator` + `useLiquidIndicator`）可以从旧选项真正滑向新选项；跨行折行时不斜飞，按 `dur-fast` 原地柔和淡入。
  - `Segmented` / `Tabs` `touch`：**一枚共享液态墨章滑块**（内部 `useLiquidStampThumb`）承载实心琥珀印章面在选项间真正流动滑移——Anime.js 可读行进弹簧（50ms 约 26%、100ms 约 64%、~260ms 约 2.4% 弯月面超调后收敛）驱动位移与宽度，水滴沿运动方向拉伸、倾斜并按 `scaleY = 1/scaleX` 体积守恒回弹，停笔精确归位且清空内联 transform。选中按钮文字始终骑在移动的琥珀面上（样式只隐藏按钮自身背景色，不藏字色与阴影），深墨字永远不会滑过深色轨道丢对比度。`Segmented` **永远是单行 `rounded-full` 胶囊**（`flex-nowrap` + 内部横向滚动隐藏滚动条，窄容器自动把选中项滚入视野），**永不换行成 `rounded-field` 方盒多行托盘**；`Tabs` `touch` 卡片托盘多行折行时回退原生印章脸。
  - `Tabs` `pill` / `ToggleGroup`：保留家族实心琥珀墨印章脸，用 `animateChipStamp` 墨章按压回弹（横向微压、纵向微伸后弹簧归位，`ToggleGroup` 多选只弹新选中的芯片）+ `press-motion` 单调色彩过渡表达连续感。
- **其他控件的物理特征动效（各有专属签名，不再只换背景色）**：`Checkbox` 勾选时方章宽压钤印（`scaleX 1.22→1 / scaleY 0.8→1`）、取消勾选弹性释放（`0.84→1`）；`Radio` 墨滴从 `0.25` 涨入圆环同时外圈轻扩一圈；`Rate` 点亮星星以 `stagger(30)` 错峰波浪弹起（`0.68→1`）；`ColorSwatches` 选色从 `0.76` 拣色弹入金环。全部由 anime.js 拉伸窗口弹簧驱动，落定清空内联样式，关闭动效立即精确吸附；`List` `loop` 循环轮（40px 行高、居中共享选中带、90ms 滚动静止后 anime `settle` 弹簧吸附，`onValueChange` 回调 `detail.source` 区分 `click`/`scroll`/`keyboard`）与 `TimePicker` 双列时分滚轮保持扁平纸面材质，无拟物滚筒贴图；`PageNavDock` 页面导航胶囊改用 `size-mod-sm`（32px）槽位与 `p-1`/`gap-0.5` 紧凑排布，外宽收窄到 42px，保留闲置自动隐藏。
- **Apple 式到头/到底缓冲**：`Switch` 滑块在 CSS `translate` 位移之上叠加「出发拉伸 → 飞行 → 终点压扁 → 轻微回弹归位」体积守恒形变（`bakeImpactStrain`）；`Carousel` 翻页不再瞬时硬跳，改用闭式弹簧逐帧滑行（滑行期挂起 CSS snap、落定恢复、滚轮/触摸可打断），在首尾边界按方向键还会触发 `rubberBandDistance` 有界橡皮筋拉动与回弹。
- **流式输出的液体墨流（anime.js 驱动）**：正文流式尾光标（`::after` 读取容器 CSS 变量 `--stream-caret-scale` / `--stream-caret-alpha`）、代码/公式行内光标（`.zjs-inline-caret`）与思考光标（`.zj-think-caret`）统一为 2px 琥珀墨线（`--accent-strong`）的毛细弯月面呼吸，由 anime.js `animate` 循环驱动（以基线为原点 `scaleY` 轻起伏而非数码闪烁），开放尾块每次新块只做一次 `streamFloat` 弹簧浮起，思考/工具状态文字光泽（`SHIMMER_TEXT`）走 anime `backgroundPosition` 循环，旧流式 CSS `@keyframes` 已移除。流结束停掉 anime 循环后经 `useExitPresence` 以 CSS `opacity` + `scaleY(0.35)` 过渡像墨滴回缩一样沉入基线，不使用逐字包裹 `<span>`，不打断抗卡顿流式分块缓存；`useStreamReveal` 抖动缓冲本身也改为 anime 时钟驱动（空闲停止计时，切后台立即冲刷，最大滞后 ≤120ms）。`PhaseStrip` 当前段胶囊改为绝对定位在文字后方的背景层，各态标签盒恒定，切换阶段不再把后面的文字挤来挤去。
- **`Steps` 还是 `PhaseStrip`**：`Steps` 是带序号圆盘、标题与描述的流程步骤条，支持 `orientation="vertical"`（默认）与 `"horizontal"`、`size="md" | "sm"`；`PhaseStrip` 才是 ZJSearch 回答页标题下方那条紧凑横条「✓ 规划 — ✓ 检索 — ✓ 撰写」（`segments={phaseSegmentsOf(stage, t)}`），专用于 AI 运行的宏观阶段状态（`streaming` / `awaiting` / `done` / `stopped` / `error`），没有迷你版 `Steps` 之分。Playground 中分别位于 `navigation/steps` 与 `run/run-header`（`RunHeader` 演示页内的 `PhaseStrip` 展区）。
- **`Collapse` / `Accordion` 双向折叠**：修复了从关闭态首次展开（以及 `unmountAfterHide` 后重新展开）直接以 `1fr` 挂载导致只播收起不播展开的问题；`animateOnMount` 只管初始即开面板是否在挂载时播放展开，之后的每次关闭→打开都在运动允许时完整过渡 `0fr → 1fr`。
- **减弱动效**：所有液体 JS 驱动统一走 `useMotionAllowed()`（`MotionProvider enabled={false}` 或系统 `prefers-reduced-motion: reduce`），关闭时直接落到精确目标态，静态纸/玻璃/液滴曲率肌理保留。

## 页面底盘（一次 import 的车架）

新项目不再设计布局——底盘随包而来：

```tsx
import { AppShell, PageFrame, Reader } from "@hezhijie0327/zjdesign/layout";
import { Wordmark } from "@hezhijie0327/zjdesign/brand";

// 文档 / 产品正文：Editorial 阅读列 + 右侧目录（或直接 Reader toc）
<AppShell
  actions={chrome}
  brand={<Wordmark>我的应用</Wordmark>}
  footerCopyright="我的应用"
  menu={navTree} /* 传导航树即得移动端抽屉 + 汉堡按钮 */
>
  <PageFrame aside={docsRail} width="reading">
    {page}
  </PageFrame>
</AppShell>;

// 文章阅读页：Reader 自带 PageFrame 度量，有无 toc 外层度量都不变
<AppShell brand={<Wordmark>我的博客</Wordmark>}>
  <Reader toc={toc} tocLabel="本页目录">
    {article}
  </Reader>
</AppShell>;
```

底盘契约：

- **`AppShell`** 承载页眉（玻璃 `NavBar` 或自定义 `header`）、页脚、BackToTop、skip-link、加载条与内置移动抽屉；`fullBleed` 隐藏页脚 / 回顶，`header={false}` 不渲染页眉，适合自带 chrome 的沉浸画布。移动抽屉严格对齐 `NavBar` 的 `3.5rem`（56px）高度加安全区（`margin-top: calc(3.5rem + env(safe-area-inset-top))`），不会钻到刘海屏页眉下或超出视口底。
- **`PageFrame`** 与 `NavBar` / `StoryBar` / `Footer` 共用同一条 `MEASURE`（`max-w-7xl` + `px-4`）内外轨道：侧栏贴合 `MEASURE` 内容边缘（`lg` 为 `15rem` / 240px，`xl+` 为 `18rem` / 288px，均在 4px 网格上），小于 `lg` 收起；侧栏列独占一层吸顶与一层内部纵向滚动，`TableOfContents` 不再叠加第二层 `sticky` / 滚动条。`width` 控制主列内容上限：`reading`（`48rem`，默认）/ `wide`（`64rem`）/ `full`（占满轨道）。无侧栏时定宽主列在 `MEASURE` 内居中；末端侧栏（`asideSide="end"`）时正文紧贴侧栏左方 `gap-10`，侧栏右缘与页眉页脚内缘对齐。直接嵌在另一 `PageFrame` 主内容列里的子 `PageFrame` 自动复用父级轨道（不再叠加第二层 `px-4`），而卡片预览盒内的 `PageFrame` 保留自身 `px-4` 与盒内 `NavBar`/`Footer` 对齐。
- **`Reader`** 用 `PageFrame width="reading" asideSide="end"` 组合阅读列，内层正文限宽 `max-w-[72ch]`（约 34–40 个汉字或 65–75 个拉丁字符一行，兼顾 CJK 与拉丁）；`toc` 为空与否只切换侧栏和 `<lg` 目录折叠按钮（`lg:hidden` 配对），不切换外层 `PageFrame`。

三种布局意图（现有原语组合，不新增平行布局 API）：

| 意图           | 适用场景                                    | 组合方式与比例边界                                                                                                                                                                                                                                                                                                                                                |
| -------------- | ------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Editorial**  | 长文、文档、博客正文                        | `Reader`（或 `PageFrame width="reading" asideSide="end"`）+ `.prose` / `Prose`。正文限 `72ch` / `48rem`；侧栏走 4px 网格，不硬套 `GRID_PHI`；字号始终由 `--prose-size` 驱动，不缩字凑宽度。                                                                                                                                                                       |
| **Showcase**   | 首页陈述、特性 / 版本发布、作品展示         | `PageFrame width="full"`（或 `MEASURE` / `SECTION`）+ `HERO` + `GRID_PHI`。`HERO`（`min-height: 100dvh / φ`）是真实首屏陈述带（标题、导语、动作齐备），不是小卡片里的数值占位框；`GRID_PHI` 在 `lg+` 给主列 61.8%、伴随面板 38.2%（扣除 `--card-gap` 后），下方单列；媒体保持源宽高比（如 `aspect-phi` 配合同比 viewBox 或 `h-auto w-full` 原始比例，绝不拉伸）。 |
| **Instrument** | 媒体舞台、Chat 工作台、换算器、控制台、画布 | 普通工具页用 `PageFrame width="full"` 配 `MEASURE` 页眉页脚；沉浸画布用 `AppShell fullBleed header={false}`；选 `FRAME` 宽轨道时必须页眉、主体、页脚整条带一致使用，切勿 `FRAME` 主体配 `MEASURE` 页眉页脚。媒体井用 `aspect-video` 等源比例与 `MONITOR_WELL` 固定深底，工具台不套 `HERO` 或 `GRID_PHI`。                                                         |

窄屏与骨架约定：

- **320px 诚实回收留白**：外层 `MEASURE` 保留 `px-4`（16px）可读外边距与页眉页脚对齐；回收的是重复卡片内边距——`Answers`、`CalculatorAnswer`（`framed`）等自带外框的卡片不再外包一层有内边距的 `DemoCard`，`AnswerSurface` 的外框交给 `Answers` 或 `DirectAnswerCard`。`DemoCard` 在 `<sm` 使用 `p-3`（12px，4px 网格），`sm:` 起仍为 `p-6`。`prose.css` 为 `.prose` 提供层内 `min-width: 0; max-width: 100%`、媒体 `height: auto` 与行内代码 `overflow-wrap: anywhere`，长代码 token 不再撑破横向页面。
- **骨架轨道对齐**：`PageSkeleton` 使用与最终面板相同的 `space-y-4`、56px 标题轨道、60px `StatTile` 结构幽灵格与 `CARD_FLAT h-64` 面板内部轨道（标题 + 40px 动作胶囊 + 三条 30px 进度行），替换加载内容时高度差为 0（320px 下仅有真实标题折行差）；`ResultSkeleton` 在同款 `CARD_FLAT p-3` 自然高度壳内（文本结果卡不再设 `min-h` 下限，随内容收紧）对齐 URL / 标题 / 摘要与底部 20px 引擎胶囊（`pt-1.5`），短文本条统一 `rounded`（4px）而非默认 8px。骨架扫光只在 `aria-busy` 为真且允许动态效果时运行；`aria-busy="false"`、`prefers-reduced-motion: reduce` 或 `<html data-motion="off">` 下停止扫光并隐藏光带，加载完成后骨架直接卸载。详见 `DESIGN.md` §8.1 / §8.2。

## 本地开发

```bash
pnpm install            # 安装依赖
pnpm build              # tsdown 构建 dist/
pnpm check              # tsc --noEmit
pnpm lint               # biome check .
pnpm test               # vitest run（jsdom）
pnpm dev                # playground 视觉验证
pnpm audit:responsive   # 真实浏览器五档响应式 + 材质专项视觉审计（需先 pnpm build 并构建 playground）
```

`pnpm audit:responsive` 使用本机 Chromium 系浏览器（Edge / Chrome，可用 `CHROME_PATH` 指定）在真实渲染下横扫全部演示路由：超窄 320（触屏）、手机 390（触屏）、平板 768（触屏）、桌面 1440、超宽 2560、窄窗口 480（非触屏），并加测手机暗色/纯黑（英文）与桌面暗色（英文）交叉组合；同时执行 7 组专项视觉测量（荧光笔字脚锚定、Hero 悬浮玻璃品牌标碰撞与边缘余量、三档色板局部作用域与 `.theme-light` 计算值、三档象牙开关滑块、追光跟随与正文隔离、三种 Lightbox 与播放器在亮/暗/纯黑下的材质和图片适配、桌面/手机键帽四边留白）。JSON 报告与截图写入已被 gitignore 的 `.lighthouse-archive/visual-audit/<时间戳>/`。

## 2026-12 重构（breaking changes）

本轮大整理（去重统一 × φ 黄金分割 × Playground 重造）包含以下不兼容变更，四仓消费者升级时需跟进：

| 变更                                                                                       | 迁移                                                                                                                         |
| ------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| `Typography` 改名 `Text`；`Icon` 移至 `atoms/Icon`                                         | 更新导入名（props 不变）                                                                                                     |
| `AutoComplete` 并入 `Combobox`                                                             | 改用 `Combobox` 的 `suggestions` / `onPick` / `allowFreeText`                                                                |
| `ScrollTo` 并入 `BackToTop`                                                                | `<BackToTop direction="bottom" />`                                                                                           |
| `SettingsCard` 的 `Card` 别名删除                                                          | 导入 `SettingsCard`                                                                                                          |
| `CompactPager` / `NumberPager`（0.12 均已删除）                                            | 用 `Pagination`（1-based `page`；紧凑前后页用 `variant="arrows"`）替代                                                       |
| `StatusChip` / `StatusTone` 移至 atoms/Badge                                               | barrel 导入不变                                                                                                              |
| `--radius-*` / `--text-*` 覆写为 φ 阶梯                                                    | `rounded-2xl`（16→27.5px）与 `text-base/lg/xl` 视觉变化；如需旧值在消费方 `@theme` 覆写回                                    |
| `animate-pulse` 即软呼吸（2.4s）、`animate-spin` 即家族慢速（1.6s）                        | `animate-pulse-soft` / `animate-spin-slow` 已删除                                                                            |
| 进入/退出动画改骑 φ 时长（`paper-in` 0.393s、`glass-in` 0.243s、出场统一 0.15s）           | `useExitPresence(open)` 默认窗口统一 `DUR.fast`（150ms），不要给退出传 200/240ms；受 `MotionProvider` 与 reduced-motion 联动 |
| 过渡默认时长/缓动改为 `--dur-base`（243ms）+ 签名曲线 `--ease-enter`，按压用 `--dur-press` | 需要旧值可在消费方 `@theme` 覆写；`duration-N` 原始数值类已退役，改用 `dur-*`                                                |

### 0.8.0 材质与流式刷新迁移提示

| 变更                                                                                                                                            | 消费方迁移                                                                                                                                                                                         |
| ----------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 色板与状态软底重调（`--bg` light `#f6f5f2` / dark `#161512` / black `#000000`，新增 `--*-soft` 与 `--on-*`、`--brand-period`、`--scrim-modal`） | 文字/焦点强调用 `text-accent`，填充主色用 `bg-accent-strong text-accent-contrast`；状态软提示用实心 `bg-danger-soft text-danger` 等替代 `/10` 透明叠色；遮罩用 `bg-scrim-modal`（不要叠 `/alpha`） |
| `Modal` 改为 `bg-paper` 棉纸壳 + 外层不裁剪 + 内层单滚动容器（`min-h-0 overflow-y-auto rounded-[inherit]`）                                     | `className` 去掉 `overflow-y-auto` 与纸套纸的 `bg-transparent shadow-none`；需要右上角关闭按钮传 `showClose` 并给标题留右侧间距；退出动画统一 150ms                                                |
| 虚拟键盘 / 悬浮触控板改玻璃壳去胶带，可选 `closing`                                                                                             | 若宿主原先 `{open && ...}` 立即卸载，改用 `useExitPresence(open)` 的 `render` 控制挂载、`closing` 传给组件即可播放退出；ZJKVM 类场景 Esc 事件继续冒泡到目标机，不会被键盘拦截                      |
| 生产流式默认 `StreamingMarkdown` / `MarkdownAnswer`（`rehypeStreamChars` 与 `useSmoothText` 仅作兼容导出保留）                                  | 删除宿主对 `streamChars`/`holdBackTail` 包装旧回答的依赖；线事件按序同步提交 state，平滑交给 `StreamingMarkdown`                                                                                   |

### 0.11.0 材质、品牌与包装治理说明

| 变更                                                                                        | 说明与迁移                                                                                                                                                                                                                                                                                        |
| ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 品牌标同源 `src/brand/familyMarks.ts`                                                       | 推荐 `<FamilyMark product="blog\|search\|kvm\|studio\|design" />`；旧写法 `<FamilyMark glyph={FAMILY_GLYPHS.x}>` 及旧版手抄路径字符串会自动识别并渲染成与 `favicons/*.svg` 完全一致的官方图形（星芒、实心 Bento、正圆放大镜等），调用方无需紧急改代码。自定义描边 `glyph` 仍按 `strokeWidth` 绘制 |
| `Switch` 滑块改为象牙瓷白钮（`bg-switch-thumb` + `shadow-switch-thumb`）                    | 纯视觉规范升级，props 不变；轨道仍表达开（金）/关（暖灰凹槽）                                                                                                                                                                                                                                     |
| `LightboxViewer` / 图片结果 `Lightbox` / `AudioPlayer` / `VideoPlayer` 外壳与控制条跟随色板 | 外壳/工具条在亮色下为纸面与墨色字，暗色/纯黑下自动走暗色令牌；固定暗底只保留画面井、遮罩和压在图片上的圆钮。`<Lightbox>` 壳本身仍是透明容器，自定义子内容请自带 `bg-surface text-ink` 类纸面材质                                                                                                  |
| 荧光笔 `mark-highlight` / `<mark>` / Marp `mark` 改为字脚锚定                               | 色带从 em 框底部计算位置与高度，不再按固定 `top` 切进汉字下半部；props 与类名不变                                                                                                                                                                                                                 |
| 新增字重/字形令牌与 `.theme-light` 局部亮色作用域                                           | `--font-weight-*`（正文/标题用 400/500/600/700）、`--font-style-normal/italic` + `font-style-*` 工具类；`body`/`.zjs-editor` 设 `font-synthesis: weight`，英文用真斜体、中文不再被伪斜体拉斜；嵌套在暗色页里的亮色预览可直接加 `theme-light` 类                                                   |
| `CallResults` / `CallResultStrip` 合一实现                                                  | `CallResults` 支持可选 `head` 前导格；`CallResultStrip` 保留为同一组件引用别名（`CallResultStrip === CallResults`），旧导入无需改                                                                                                                                                                 |
| `PaperSheet` 类型统一（原 `NoteSheet` 兼容包装已在 0.12 删除，见下表）                      | `PaperSheet` 移除了从未生效的死 `seed` 属性（`tilt="auto"` 的倾角来自单张胶带自身的 `tape.seed`）——若 TS 代码显式传了从未生效的 `<PaperSheet seed={...}>`，删掉该属性即可                                                                                                                         |

### 0.12.0 收敛精简与光物材质迁移（breaking changes）

0.12 消灭了同一概念的平行组件/别名分叉：下表左侧组件名或 props **已从包导出中硬删除**（不留兼容别名分叉），四仓源码已同步迁移并全量绿灯。文本/搜索/对话/行内编辑统一走 TipTap 输入引擎；密码与原生表单例外共享 `INPUT` 光学壳。

| 已删除的旧名 / 旧写法                                                                       | 唯一规范替代                                                                                                                                                      |
| ------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NoteSheet`（`./paper` 兼容包装）                                                           | `PaperSheet`（主入口与 `./paper` 同一导出）                                                                                                                       |
| `FallbackImage`（`./media`）                                                                | `Image` 原子（主入口与 `./media` 导出；`fallback` 插槽自定义失败内容，`...rest` 透传原生 `<img>` 属性）；失败占位图块用 `./media` 的 `FailedImage`                |
| `AutoGrowTextarea`                                                                          | `SearchBox variant="field" format="text"`（或 `TipTapEditor format="text"`）；密码仍用 `<Input type="password" />`                                                |
| `CitationChip`（`chat` 与 `ai` 两份）                                                       | 主入口 `Citation`（可选 `href` / `preview` / `onLocate`，`FloatPanel` 预览；`data-citation-marker` 标识行内引用标）                                               |
| `RunUsageFooter`                                                                            | `UsageFooter` + 纯映射 `buildTokenUsageView(input, t)`（主入口导出；`ChatMessageFooter` 已内置）                                                                  |
| `EntityCard`                                                                                | `ProfileCard align="start"`                                                                                                                                       |
| `Result`（空结果） / `ActionIconGroup` / `CompactPager` / `NumberPager`                     | `EmptyState` / `ButtonGroup` / `Pagination`（含 `variant="arrows"`，1-based）                                                                                     |
| `ScrollArea` / `ProgressiveBlur` / `MaskShadow`                                             | `ScrollShadow`（唯一边缘遮影滚动壳）                                                                                                                              |
| `Freeze` / `FocusScope` / `ProgressiveBlur` 动效壳                                          | `Block` + `MotionProvider`（`enabled={false}` 同时设置 `<html data-motion="off">` 门）                                                                            |
| `AreaChart` / `DataBars` / `ChartFrame` / `Benchmark` 三图表                                | `Sparkline variant="area"` / `Sparkline variant="bars"` / `BarChart`、`BarList`、`ScatterChart`（配 `CARD` 片段壳）                                               |
| `Highlighter` 组件（保留 `createCodeHighlighter` 函数）                                     | `./markdown` 的 `CodeCard`（单一 Shiki 引擎、`.code-card` 统一壳）或主入口 `CodeDiff` / `DiffStat`                                                                |
| `Surface` / `CodeShowcase` / `FeatureGrid` / `BentoGrid`（演示布局壳）                      | `CARD`/`PAPER_CARD`/`Features` 片段与组件直接组合（不进包公开 API）                                                                                               |
| `SessionTabs` / `LivePulse`                                                                 | 状态栏 `SessionMenu` + 单行 `PageTabs` / `PingDot live`                                                                                                           |
| `ThinkScroll` / `CallRowShell`                                                              | `ThinkPane`（主入口与 `./ai` 同引用）或 `ThinkBlock`（主入口与 `./chat`）/ `./ai` 的 `ToolCallRow`（ZJSearch `ToolRow` 即薄封装预设）                             |
| `./ai` 的 `PhaseStrip` 线适配器与 `AiOverview` 组件                                         | 主入口 `PhaseStrip`（`current` + `segments`）配 `./ai` 的 `phaseSegmentsOf(stage, t)`；`OverviewCard` + `OverviewTrigger`（均在 `./ai`）                          |
| `./results` 旧名：`Lightbox` / `ImageGrid` / `CodeCard` / `InfiniteScroll` 文件 / `MapView` | `ImageLightbox` / `ImageResultsGrid` / `CodeResultCard` / `InfiniteScrollSentinel` / `./results/map` `MapResult`（主入口 `ImageGrid` 元素保持不变）               |
| `RegenerateMenu` / `ChatComposerEditor`（内部文件）                                         | `ChatMessageFooter` 溢出 `ChatMenu` 重生成项（`regenerateItems` 共享本地化指令）+ `ChatFieldEditor` 自定义指令（`chat` 内部懒加载壳，不在 `./chat` 静态依赖图里） |
| `EnginesLine` 的 `tone="dark"` 属性                                                         | 无需传 `tone`（统一走家族 token 徽章面）；`Descriptions` 多列在任意容器宽度下自适应（容器查询挂在独立外层 `<div>` 上）                                            |

材质与物理升级（全部非色 token，39 个 `<color>` 值字节不变）：`src/tokens/optics.css` 的 `paper-optics` / `glass-optics` / `ink-stamp` / `field-optics` 光层工具类已接入 `CARD`/`PAPER_CARD`/`BTN_PRIMARY`/`INPUT`/`GLASS` 等基础片段；`card-sheen` 升级为高光亮核 + 暖金晕光 + 静态光层叠加，追光改由 `src/lib/spring.ts` 解析解阻尼弹簧驱动（重入吸附、沉降即停 rAF）；`MotionProvider enabled={false}` 与系统 reduced-motion 关闭追光与循环动画但保留静态材质肌理。原生 `<input>` 白名单为 8 个文件（`Input` 本体 + 7 个登记例外：密码、checkbox、radio、range、文件×2、原生 APG 表单 `Combobox`、十进制单位数量 `inputMode="decimal"`），原生 `<textarea>` 白名单为 3 个文件（`Textarea`、`ChatFieldEditor` Suspense 兜底、`CodeEditor`）。

## 文档

- [DESIGN.md](./DESIGN.md)：设计语言规范（tokens / 片段 / 纸张物理 / 动效）
- [AGENTS.md](./AGENTS.md)：代理协作约定与发布流程

## License

Apache-2.0 with Commons Clause — 详见 [LICENSE](./LICENSE)。
