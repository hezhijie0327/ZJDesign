# PARITY.md

The LobeHub → ZJDesign migration ledger. Source inventories: `ui.lobehub.com/llms.txt`, `charts.lobehub.com/llms.txt`, `editor.lobehub.com/llms.txt`, `streamdown.lobehub.com/llms.txt` (fetched 2026-12-05). Every LobeHub element lands in exactly one of: **已实现** (implemented in ZJDesign, paper-redrawn), **映射** (already served by an existing ZJDesign component — same job, family API), or **弃收** (deliberately not ported, with the reason).

All implemented components carry the ZJ paper language: tokens (`tokens.css`), fragments (`fragments.ts`), torn edges/tape/postmarks (`paper.css`), zero webfonts.

## 1. ui.lobehub.com — src(106)

| LobeHub              | ZJDesign                                                           | 状态               |
| -------------------- | ------------------------------------------------------------------ | ------------------ |
| Accordion            | `Accordion`                                                        | 已实现             |
| ActionIcon           | `IconButton`                                                       | 映射               |
| ActionIconGroup      | `ActionIconGroup`                                                  | 已实现             |
| Agenda               | `AgendaCard`                                                       | 已实现(纸风日程卡) |
| AgentAvatar          | `AgentAvatar`                                                      | 已实现             |
| Alert                | `Alert`                                                            | 已实现             |
| Anchor               | `Anchor`(滚动监听)                                                 | 已实现             |
| AnimatedNumber       | `AnimatedNumber`                                                   | 已实现             |
| AutoComplete         | `Combobox`（2026-12 合并：`suggestions` 模式吸收，方向键导航补齐） | 映射               |
| Avatar               | `Avatar`                                                           | 映射               |
| Badge                | `Badge`                                                            | 映射               |
| Barcode（家族自有）  | `Barcode`（内置 Code128/Code39/EAN-13/EAN-8/UPC-A 编码器）         | 已实现             |
| Block                | `Block`                                                            | 已实现             |
| Breadcrumb           | `Breadcrumb`                                                       | 已实现             |
| Burger               | `MobileMenu`                                                       | 映射               |
| ScrollTo（家族自有） | `BackToTop`（2026-12 合并：`direction` 双向）                      | 映射               |
| Button               | `Button`                                                           | 映射               |
| ButtonGroup          | `ButtonGroup`                                                      | 已实现             |
| Carousel             | `Carousel`                                                         | 已实现             |
| Checkbox             | `Checkbox`                                                         | 已实现             |
| ChipSelect           | `Segmented` / `ToggleGroup`                                        | 映射               |
| Citation             | `Citation`                                                         | 已实现             |
| CodeDiff             | `CodeDiff` + `DiffStat`                                            | 已实现             |
| CodeEditor           | `CodeEditor`(轻量 mono 面;CodeMirror 属宿主决策,不进包)            | 已实现             |
| Collapsible          | `Collapse`                                                         | 映射               |
| ColorPicker          | `ColorPicker`                                                      | 已实现             |
| ColorSwatches        | `ColorSwatches`                                                    | 已实现             |
| Combobox             | `Combobox`                                                         | 已实现             |
| ComparisonTable      | `ComparisonTable`                                                  | 已实现             |
| ConfigProvider       | `MotionProvider` + `LocaleProvider`(库内无全局 CSS-in-JS 配置面)   | 映射               |
| ContextMenu          | `ContextMenu`                                                      | 已实现             |
| CopyButton           | `CopyButton` / `ClickToCopy`                                       | 映射               |
| DatePicker           | `DatePicker`                                                       | 已实现             |
| Descriptions         | `Descriptions`                                                     | 已实现             |
| DiffStat             | `DiffStat`                                                         | 已实现             |
| Divider              | `Divider`                                                          | 映射               |
| DownloadButton       | `DownloadButton`                                                   | 已实现             |
| DraggablePanel       | `FloatPanel`                                                       | 映射               |
| DraggableSideNav     | `SideNav` + `FloatPanel` 组合                                      | 映射               |
| Drawer               | `Drawer`                                                           | 映射               |
| DropdownMenu         | `Dropdown`                                                         | 映射               |
| EditableText         | `InlineEdit`                                                       | 映射               |
| EditorSlashMenu      | `SlashMenu`(Lexical 插件)                                          | 已实现             |
| ElapsedTime          | `ElapsedTime`                                                      | 已实现             |
| EmojiPicker          | `EmojiPicker`(系统 emoji,零 webfont)                               | 已实现             |
| Empty                | `EmptyState`                                                       | 映射               |
| EntityCard           | `EntityCard`                                                       | 已实现             |
| EventCard            | `EventCard`                                                        | 已实现             |
| Favicon              | `Favicon`                                                          | 已实现             |
| FileTypeIcon         | `FileTypeIcon`(Material 变体同面)                                  | 已实现             |
| Flex / Grid          | Tailwind fragments(`styles.ts`)                                    | 映射               |
| FloatingPanel        | `FloatPanel`                                                       | 映射               |
| FloatingSheet        | `Drawer` / `FloatPanel`                                            | 映射               |
| FluentEmoji          | `EmojiPicker`(弃收贴图 emoji 集:零 webfont 资源策略)               | 弃收               |
| FocusScope           | `FocusScope`                                                       | 已实现             |
| FollowUp             | `FollowUp`                                                         | 已实现             |
| FontLoader           | — 弃收(家族零 webfont 政策)                                        | 弃收               |
| Form                 | `Field` + 受控原语(库不带表单状态机)                               | 已实现             |
| Form (Legacy)        | — 弃收(legacy 面)                                                  | 弃收               |
| Freeze               | `Freeze`                                                           | 已实现             |
| GlideHighlight       | — 弃收(动效光带,反纸面物理)                                        | 弃收               |
| GlobalFocusRing      | peer-focus-visible 约定                                            | 映射               |
| GroupAvatar          | `GroupAvatar`                                                      | 已实现             |
| GuideCard            | `GuideCard`                                                        | 已实现             |
| Header               | `NavBar` / `AppShell`                                              | 映射               |
| Highlighter          | `Highlighter`(shiki 双主题)                                        | 已实现             |
| Hotkey               | `Hotkey`                                                           | 已实现             |
| HotkeyInput          | `HotkeyInput`                                                      | 已实现             |
| HtmlPreview          | `HtmlPreview`                                                      | 已实现             |
| I18n                 | `./i18n`(LocaleProvider/useZjT)                                    | 映射               |
| Icon                 | `Text/Icon` + lucide 直用                                          | 映射               |
| Image / Img          | `Image` + `media/FallbackImage`                                    | 已实现             |
| ImageGallery         | `ImageGallery`                                                     | 已实现             |
| ImageGrid            | `ImageGrid`                                                        | 已实现             |
| ImageSelect          | `ImageSelect`                                                      | 已实现             |
| Input                | `Input`                                                            | 已实现             |
| Layout               | `./layout`                                                         | 映射               |
| List                 | `List`                                                             | 已实现             |
| Markdown             | `./markdown`                                                       | 映射               |
| MaskShadow           | `MaskShadow`                                                       | 已实现             |
| MaterialFileTypeIcon | `FileTypeIcon`(同面)                                               | 映射               |
| MathFormula          | `MathFormula`                                                      | 已实现             |
| Mermaid              | `MermaidBlock`                                                     | 映射               |
| Meta                 | `Meta`                                                             | 已实现             |
| Modal                | `Modal`                                                            | 映射               |
| MotionProvider       | `MotionProvider`                                                   | 已实现             |
| Pagination           | `Pagination`                                                       | 已实现             |
| Popover              | `Popover`                                                          | 映射               |
| ProfileCard          | `ProfileCard`                                                      | 已实现             |
| Progress             | `ProgressBar`                                                      | 映射               |
| ProgressiveBlur      | `ProgressiveBlur`                                                  | 已实现             |
| ProTable             | `ProTable`                                                         | 已实现             |
| QRCode               | `QRCode`(uqr)                                                      | 已实现             |
| Radio                | `Radio` + `RadioGroup`                                             | 已实现             |
| Rate                 | `Rate`                                                             | 已实现             |
| ReceiptCard          | `ReceiptCard`                                                      | 已实现             |
| RecipeCard           | `RecipeCard`                                                       | 已实现             |
| Result               | `Result`                                                           | 已实现             |
| ScrollArea           | `ScrollArea`                                                       | 已实现             |
| ScrollShadow         | `ScrollShadow`                                                     | 已实现             |
| SearchBar            | `SearchBox`                                                        | 映射               |
| Segmented            | `Segmented`                                                        | 映射               |
| Select               | `Select`                                                           | 已实现             |
| SideNav              | `SideNav`                                                          | 已实现             |
| Skeleton             | `Skeleton`                                                         | 映射               |
| Slider               | `Slider`                                                           | 映射               |
| Snippet              | `Snippet`(ClampReveal)                                             | 映射               |
| SortableList         | `SortableList`                                                     | 已实现             |
| Spin                 | `Spinner`                                                          | 映射               |
| Statistic            | `Statistic`                                                        | 已实现             |
| Steps                | `Steps`                                                            | 已实现             |
| Switch               | `Switch`                                                           | 映射               |
| Table                | `Table` + `SortHeader`                                             | 映射               |
| Tabs                 | `Tabs`                                                             | 映射               |
| Tag                  | `Tag` + `TagList`                                                  | 已实现             |
| Text                 | `Typography` / `Icon`                                              | 映射               |
| Toast                | `Toast` 总线                                                       | 映射               |
| Toc                  | `TableOfContents`                                                  | 映射               |
| ToggleGroup          | `ToggleGroup`                                                      | 已实现             |
| Tooltip              | `Tooltip`                                                          | 已实现             |
| Tree                 | `Tree`                                                             | 已实现             |
| Upload               | `Upload`                                                           | 已实现             |
| Video / VideoEmbed   | `media/VideoPlayer` / `MediaEmbed`                                 | 映射               |
| WeatherCard          | `WeatherCard`                                                      | 已实现             |

### ui — awesome(19)

| LobeHub                                      | ZJDesign                                                             | 状态   |
| -------------------------------------------- | -------------------------------------------------------------------- | ------ |
| AgentSkillCard                               | `AgentSkillCard`                                                     | 已实现 |
| AuroraBackground / FluidGradient / Grainient | — 弃收(WebGL/动画光效,反"确定性纸面物理";深度感由纸纹+撕边+胶带承担) | 弃收   |
| BentoGrid                                    | `BentoGrid`                                                          | 已实现 |
| BottomGradientButton / GradientButton        | `CHIP_SOLID` / `PAPER_STRIP`(`STRIP_PRIMARY`)                        | 映射   |
| CodeShowcase                                 | `CodeShowcase`                                                       | 已实现 |
| FeatureGrid / Features                       | `FeatureGrid` / `Features`                                           | 已实现 |
| Giscus                                       | `./comments`                                                         | 映射   |
| GridBackground                               | `GridBackground`(横线纸面)                                           | 已实现 |
| Hero / LandingHero / LandingSection          | `Hero`(+ `GridBackground` 组合)                                      | 已实现 |
| InstallBanner                                | `InstallBanner`                                                      | 已实现 |
| LogoMarquee                                  | `LogoMarquee`                                                        | 已实现 |
| Spotlight / SpotlightCard                    | `SpotlightCard`(accent 光晕跟随,reduce-motion 关闭)                  | 已实现 |
| TypewriterEffect                             | `Typewriter`                                                         | 映射   |

### ui — chat(11)

| LobeHub                               | ZJDesign                                             | 状态   |
| ------------------------------------- | ---------------------------------------------------- | ------ |
| BackBottom                            | `ChatList` 内建 tail-follow + back-to-bottom         | 映射   |
| ChatHeader                            | `ChatHeader`                                         | 已实现 |
| ChatInputArea / MessageInput          | `Composer`                                           | 映射   |
| ChatItem                              | `ChatMessage` / `Bubble`                             | 映射   |
| ChatList                              | `ChatList`                                           | 映射   |
| EditableMessage / EditableMessageList | `InlineEdit` / `TipTapEditor` 组合(编辑态由宿主切换) | 映射   |
| LoadingDots                           | `LoadingDots`                                        | 已实现 |
| MessageModal                          | `Modal` 组合                                         | 映射   |
| TokenTag                              | `UsageFooter` / `formatTokens`                       | 映射   |

### ui — color(2) / dashboard(21) / icons / mdx(6) / mobile(4)

| LobeHub                                                         | ZJDesign                                                             | 状态   |
| --------------------------------------------------------------- | -------------------------------------------------------------------- | ------ |
| ColorScales                                                     | `ColorScales`                                                        | 已实现 |
| CssVar                                                          | `CssVar`                                                             | 已实现 |
| ConsoleNav / ConsoleShell                                       | `ConsoleShell`(SideNav 骨架)                                         | 已实现 |
| StatCard                                                        | `StatCard`                                                           | 映射   |
| AuthLayout / AuthThemeSwitch                                    | `LockScreen` / `ThemeToggle`                                         | 映射   |
| Breadcrumb / PageTabs / PageHeader / PageToolbar                | `Breadcrumb` / `PageTabs` / `PageHeader`                             | 已实现 |
| PageSkeleton                                                    | `PageSkeleton`                                                       | 已实现 |
| Surface / PanelSurface                                          | `Surface`(CARD_FLAT)/ `Block`                                        | 已实现 |
| TableIconActions                                                | `CHIP_BTN` 行                                                        | 映射   |
| RouteProgress                                                   | `RouteProgress`                                                      | 已实现 |
| TitleWithTips                                                   | `TitleWithTips`                                                      | 已实现 |
| FilterSidebar / FilterStrip / MetricStrip / ChartGrid / Section | `SideNav` / `META_ROW` / `StatCard` 行 / `Charts` / `SectionHeading` | 映射   |
| LabelWithKey                                                    | `LabelWithKey`                                                       | 已实现 |
| icons(Auth0…Zitadel)                                            | `ServiceIcon`(simple-icons;上游移除的服务退化方块标)                 | 已实现 |
| mdx Callout / Cards / FileTree / Steps / Tabs                   | `Alert`/callouts / `CARD` / `Tree` / `Steps` / `Tabs`                | 映射   |
| mobile SafeArea                                                 | `SafeArea`                                                           | 已实现 |
| mobile TabBar                                                   | `TabBar`                                                             | 已实现 |
| mobile ChatHeader / ChatInputArea                               | `ChatHeader` / `Composer`                                            | 映射   |
| brand / spline(Logo 系列)                                       | `./brand`(Wordmark/FamilyMark)——Lobe 品牌不搬                        | 弃收   |
| storybook                                                       | — 弃收(我们用 playground)                                            | 弃收   |

## 2. charts.lobehub.com(28)

全部吸取:BarChart✓ AccuracyBarChart✓ LineChart✓ AreaChart✓ BenchmarkRankingChart✓ ComposedChart✓ BenchmarkColumnChart✓ FunnelChart✓ BenchmarkScatterChart✓ ScatterChart✓ RadarChart✓ GaugeChart✓ StockTicker✓ HeatmapChart✓ CandlestickChart✓ TreemapChart✓ SankeyChart✓ ChartFrame✓ BarList✓ DataBars✓ DonutChart✓ Legend✓ Tracker(=Heatmaps)✓ Sparkline(=SparkChart)✓。
MapView / LocationCard / PlaceList / RouteMap → `./results/map`(OpenLayers 域)映射。色梯 `CHART_SERIES`:金 + 雾蓝/青瓷/赭石/紫灰(多序列可分,token 化,随主题交叉淡变)。

## 3. editor.lobehub.com

| LobeHub                                                                                    | ZJDesign                                                                                              | 状态   |
| ------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------- | ------ |
| Editor                                                                                     | `TipTapEditor`(实时 markdown,WYSIWYG;composer 旋钮:maxHeight/editableProps/editableRef/mentionPeople) | 已实现 |
| EditorProvider                                                                             | LexicalComposer 内置(库面自含)                                                                        | 映射   |
| ChatInput / ChatInputActionBar / ChatInputActions / SendButton                             | `./chat` Composer/SendButton/ChatActions + `LexicalEditor` composer 形态                              | 映射   |
| CodeLanguageSelect                                                                         | `CodeLanguageSelect`                                                                                  | 已实现 |
| FloatActions                                                                               | — 弃收(浮选工具条;`EditableText`/`InlineEdit` 覆盖场景)                                               | 弃收   |
| Slash                                                                                      | `SlashMenu`(`/` 唤出块插入盘)                                                                         | 已实现 |
| Mention                                                                                    | `MentionMenu`(`@` 唤出人员联想)                                                                       | 已实现 |
| Footnote / Horizontal Rule / Image / Math / Table / Link / LinkHighlight                   | 工具栏插入组(图/数学/表格/HR/脚注/链接)+ `==mark==`(`mark-highlight`)                                 | 已实现 |
| List / Code / Codeblock / Collapsible / Alert / Chart / Common / Content Blocks / Markdown | markdown 管线(list/code/callout/mermaid/表格 transformer)                                             | 映射   |
| File / Upload / Video                                                                      | `Upload` 原语 + 宿主上传管线(编辑器内直传不进包)                                                      | 映射   |
| LexicalRenderer                                                                            | `Markdown`(渲染走 react-markdown 管线,lexical→HTML 面不重复)                                          | 映射   |
| LexicalDiff                                                                                | — 弃收(差异视图非家族场景)                                                                            | 弃收   |

## 4. streamdown.lobehub.com

| LobeHub                                           | ZJDesign                                                             | 状态   |
| ------------------------------------------------- | -------------------------------------------------------------------- | ------ |
| Streamdown                                        | `Streamdown`(块冻结:remark 分块 + 已完块 memo + 尾部 `holdBackTail`) | 已实现 |
| remend / findOpenFenceLanguage                    | `holdBackTail`(插件内自研等价物:未闭合 fence/link/math 兜底)         | 已实现 |
| latexGuard / preprocessLaTeX                      | `katex.ts` lazy 加载 + math 插件                                     | 映射   |
| useSmoothStreamContent                            | 块级 fade-up 渐显(设计差异:以块为单位落纸,不做逐字平滑)              | 映射   |
| createStreamdownProfiler / Provider / useProfiler | — 弃收(性能剖析属 dev 工具)                                          | 弃收   |

## 5. 冗余清理(吸取后的去重)

- `MarkdownEditor` + 旧 `EditorToolbar`(textarea+延迟预览)**已删除**——`TipTapEditor` 补齐 composer 旋钮后完全替代;ZJSearch 三个 composer 调用点与包内 `AiOverview` 已迁移。
- `AiSearchSources`/`calls/views/*` 等 re-export shim 上一轮已清,ZJSearch 直连包导出。
- `EditorSlot` 类型随旧编辑器删除。
- 旧 demo `markdown/editor`(MarkdownEditor 演示)删除,`TipTapEditor` 演示并组。
- 孤儿 i18n 键(`editor.preview`/`editor.edit`、playground 废弃 section 键)清除。

## 6. 上游刷新(2026-12-12 复核)

Upstream refetched 2026-12-12: `@lobehub/ui` 6.29.8(125 src dirs)、`@lobehub/charts` 6.3.2(29 comps)、`@lobehub/editor` 7.3.3(kernel + 31 plugins)、`@lobehub/streamdown` 1.4.7、`@lobehub/docs-kit` 6.5.0(**CLI 文档构建工具,零组件**,无需对齐面)。New upstream surfaces and their treatment:

| 上游                                                                                       | ZJDesign 处理                                                                                | 状态 |
| ------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------- | ---- |
| `A`(通用锚点,aAs 配置)                                                                     | `BareLink`/`LinkComponent` 约定同职                                                          | 映射 |
| `FormKit` + `./form`(完整表单状态机)                                                       | 家族契约:库不带表单状态机,`Field` + 受控原语承载                                             | 弃收 |
| `./a2ui` namespace(46 组件的 A2UI 皮肤)                                                    | 皮肤层非新组件;A2UI agent 渲染面与纸面语言冲突                                               | 弃收 |
| `AuthTools`/`AuthLocaleSwitch`(dashboard)                                                  | `ThemeToggle`/`LanguageToggle` 已覆盖                                                        | 映射 |
| `Mdx` + `mdxComponents`(运行时 MDX evaluate)                                               | markdown 为编译/remark 管线;运行时 evaluate 属宿主                                           | 弃收 |
| `Heatmaps`(与 `Tracker` 上游已拆分为两个组件)                                              | `Tracker` 承载贡献日历职责;如需 GitHub 式周/月轴变体再拆                                     | 映射 |
| `ChartTooltip`/`ChartTooltipFrame`/`ChartTooltipRow`                                       | 包内 `ChartFrame` + 各图 tooltips 内部承载                                                   | 映射 |
| MapLibre 常量(`CARTO_STYLES`/`setMapLibreWorkerUrl`…)                                      | 地图域走 `./results/map`(OpenLayers);MapLibre 底图常量不搬                                   | 弃收 |
| `useThemeColorRange`                                                                       | `CHART_SERIES`/`makeChartScale` 承载                                                         | 映射 |
| editor kernel/headless/collaboration/codemirror/inode/litexml/virtual-block 插件           | 引擎架构/协作/序列化属宿主决策(CodeMirror 同前例);ghost autocomplete 已由 PM Decoration 自研 | 弃收 |
| editor `block`/`toc`/`toolbar` 插件                                                        | anchor padding 是旋钮;`TableOfContents` 与 `TipTapToolbar` 已实现                            | 映射 |
| editor `auto-complete` 插件                                                                | ghost autocomplete(PM `Decoration.widget` + PluginKey)同职                                   | 映射 |
| streamdown `CachedMarkdown`/`rehypeStreamAnimated`/`useStreamQueue`/latex 助手族           | 块冻结 + 已完块 memo + `holdBackTail` + `katex.ts` 承载;`remend` 上游已转内部不再对齐        | 映射 |
| `SearchResultCards`/`SyntaxHighlighter`/`SyntaxMermaid`/`HtmlPreviewIframe`/`PreviewGroup` | 折入既有 `Markdown`/`Highlighter`/`MermaidBlock`/`HtmlPreview`/`ImageGrid` 映射行            | 映射 |

Verification 2026-12-12: `MentionMenu` 与 `CodeLanguageSelect` 此前台账声称已实现但源码缺失——已按 TipTap 引擎补齐(`TipTapMentionMenu`/`CodeLanguageSelect`,`./editor` 导出);`FocusScope`/`Freeze`/`MotionProvider` 补出 elements barrel;`TipTapSlashMenu` 补出;`ImageGallery` 行修正为映射。
