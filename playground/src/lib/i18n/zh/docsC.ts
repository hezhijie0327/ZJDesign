import type { StringKey } from "../en.ts";

// Domain wordbook module: docsC — owned exclusively by detail-page agent C
// (Feedback + Paper + Media (feedback-overlays, paper-editorial, media-devices)). Append-only entries: mirror every key appended to en/docsC.ts in
// exact parity; never edit, reorder or duplicate keys owned by another module.
export const zhDocsC = {
  "demo.docsC.aiDocMatFragNote":
    "PAPER_CARD、EYEBROW、META_TOGGLE 和 SHIMMER_TEXT 都从 @hezhijie0327/zjdesign/styles 导出（前两者在 ReportPaper.tsx，后两者在 DocumentView.tsx）。CITE_CHIP_PHANTOM 用于内部 markdownComponents.tsx，此处聚焦主要文档外壳故未列入。",
  "demo.docsC.aiDocMatPaperCard": "PAPER_CARD 为平直棉纸加静态漫射光层与柔和阴影，减弱动效下光学层依然保留。",
  "demo.docsC.aiDocMatProse":
    "ReportPaper 上的 .zjs-prose 排版类通过 var(--prose-*) 令牌统一标题与正文字号行距——直接使用它而不要再嵌套一层 prose 根。",
  "demo.docsC.aiDocMatSummary":
    "报告与文档阅读面使用不透明哑光棉纸 PAPER_CARD 承载长文阅读；幻灯片与画廊磁贴各自组合舞台/卡片底色——流式正文下方绝不用玻璃。",
  "demo.docsC.aiDocMatThink":
    "DocumentView 思考折叠在思考进行中用 META_TOGGLE 文本按钮加 SHIMMER_TEXT 文字流光（允许动效时），ReportPaper 邮戳使用琥珀 ink 色系。",
  "demo.docsC.aiDocVarDeckGallery":
    "DeckView 异步把原始分节文本编译为幻灯片；AnswerGallery 渲染带引用角的图片磁贴并内置查看器。",
  "demo.docsC.aiDocVarDocument": "带大纲锚点、分节独立定稿状态和思考折叠的 ReportPaper 分节报告。",
  "demo.docsC.aiDocVarMarkdown":
    "不带外框的流式 Markdown 主体与引用角标——需传 citeToLinks(markdown) 和必填 settled 布尔值。",
  "demo.docsC.aiDocVarReport": "0° 平直棉纸文章容器，带封面头部、settled 后出现的邮戳与可选页脚动作。",
  "demo.docsC.aiDocWhen":
    "本场景展示长文与多形态 AI 产出：ReportPaper（纸面文档壳与归档邮戳）、MarkdownAnswer（流式 Markdown 与引用）、DocumentView（基于 ReportPaper 的分节报告）、DeckView（实时编译的 Marp 幻灯与打印管线）和 AnswerGallery（带引用的图片组及内置查看器）。下方 API 记录 ReportPaper；行为说明给出全部五个组件的引用链接、流式、编译与回调契约。",
  "demo.docsC.alertBehAnatomy":
    "固定结构：shrink-0 size-4 aria-hidden 前置图标（mt-0.5），中间 flex-col min-w-0 文字块通过 sm:flex-row sm:items-center sm:justify-between 与末尾动作区对齐，末尾动作组 shrink-0。",
  "demo.docsC.alertBehLiveRole":
    '根节点设 role={tone === "danger" ? "alert" : "status"}：danger 为 assertive 播报，info/ok/warning 为礼貌 status。不要把高频跳动的瞬时计数器放进 Alert 的 live region。',
  "demo.docsC.alertBehPresentational":
    "纯展示组件：无内部状态、无定时器、无内置关闭按钮。若需可关闭，请在 actions 中放 IconButton 或 Button 由宿主状态卸载。",
  "demo.docsC.alertBehToneUnions":
    '族内存在三套不同的色调联合类型，切勿混用：AlertTone 为 "info"|"ok"|"warning"|"danger"；StatusTone（StatusChip/StatusRow）为 "ok"|"pending"|"demo"|"idle"|"danger"；toast() 为 "accent"|"ok"|"warning"|"danger"。',
  "demo.docsC.alertExTitleOnlyTitle": "仅标题加末尾动作的 Alert",
  "demo.docsC.alertExTitleOnlyWhy":
    "省略 children 展示紧凑的纯标题排版（标题下无 mb-1 间距），并演示动作区从 sm 起内联停靠。",
  "demo.docsC.alertInherit":
    "AlertProps 不继承 HTMLAttributes，也无 ref 属性：role 由 tone 固定，不可通过 role 或 {...rest} 覆盖。根节点只接收 className。",
  "demo.docsC.alertPropActions":
    '末尾动作插槽（如 Button size="sm"），位于 shrink-0 flex-wrap gap-2 容器中：sm 以下叠在正文下方，sm 起停靠在同一行末端。',
  "demo.docsC.alertPropChildren":
    '可选正文，渲染在 <div className="leading-relaxed"> 中（继承根节点 text-sm）。容器是 div 而非 p，可放行内或块级流内容。',
  "demo.docsC.alertPropClassName":
    "通过 cn() 在根 div 的 flex items-start gap-3 rounded-field border p-4 text-sm 及色调底色类之后合并。",
  "demo.docsC.alertPropTitle":
    '可选标题，渲染为 <p className={cn("font-medium", children && "mb-1")}>——仅当 children 也非空时才加 mb-1 间距。',
  "demo.docsC.alertPropTone":
    '视觉与 ARIA 播报色调选择："info"（琥珀强调色）| "ok" | "warning" | "danger"。默认 "info"。',
  "demo.docsC.alertVarDanger":
    'tone="danger"：ShieldAlert 图标配 border-danger/30 bg-danger-soft text-danger——唯一提升为 role="alert"（assertive 播报）的色调。',
  "demo.docsC.alertVarInfo":
    'tone="info"：Info 图标配琥珀强调色浅底（border-accent/30 bg-accent-soft text-accent）——族的 info 色调是琥珀色而非蓝色，role="status"（礼貌播报）。',
  "demo.docsC.alertVarOk": 'tone="ok"：CircleCheck 图标配 border-ok/30 bg-ok-soft text-ok，role="status"。',
  "demo.docsC.alertVarWarning":
    'tone="warning"：TriangleAlert 图标配 border-warning/30 bg-warning-soft text-warning，role="status"。',
  "demo.docsC.alertWhen":
    "当需要在文档流中持续展示某页面区域或动作的状态反馈，直到底层条件改变时使用 Alert。瞬时事件选 Toast，紧凑状态读数选 StatusChip/StatusRow。",
  "demo.docsC.ansBehDirectCardCanonical":
    'DirectAnswerCard 内联属性：{ answer: AnswerSurfaceData; compact?: boolean（默认 true！）；trailing?: ReactNode; className?: string }——始终自绘带 data-direct-answer 的外壳与标题行（Zap 图标加 text-accent 直答标签、去掉前导 "plugin:" 前缀的 engine MONO_CHIP、末尾 ms-auto 的 trailing）。注意：compact 默认 true，省略时即使是单位换算/天气也强制 sm（h-44）；传 compact={false} 才按 kind 取 sm/md/lg/auto。主体嵌套 <AnswerSurface answer={answer} compact={compact} />。虽然 AnswersDemo 底部也渲染了它，但它在 DEMO_COMPONENTS 的规范令牌是 ai/tool-views 上的 results:DirectAnswerCard（见下方链接），不要改动其归属。',
  "demo.docsC.ansBehFramingTruth":
    "已核实的外框归属（纠正常见误解）：(a) Answers 没有 framed 属性，始终自绘外壳；(b) DirectAnswerCard 没有 framed，始终自绘外框；(c) AnswerSurface 从不画外框——其叶子只画内部小部件或 ANSWER_CELL 凹槽；(d) CalculatorAnswer 是唯一带 framed 属性（默认 true）的组件。绝不要把 Answers、DirectAnswerCard 或 framed=true 的 CalculatorAnswer 再包进带内边距的卡片——双重边框和固定高度槽会破坏内部布局。",
  "demo.docsC.ansBehStockLocaleAndPercent":
    'StockAnswer 叶子属性：{ answer: Extract<AnswerData, { template: "answer/stock.html" }>; compact?: boolean（默认 false） }，无外壳。涨跌文字为 {正负号}{change.toFixed(2)} ({正负号}{change_percent.toFixed(2)}%)——change_percent 已是百分点（不再乘 100，与 StockTicker 相反！）。趋势图标用 ArrowUpRight / ArrowDownRight（不同于 StockTicker 的 TrendingUp/Down）。涨跌色随语言变化：redUp = locale.startsWith("zh") -> 中文环境红涨 text-danger、绿跌 text-ok，非中文绿涨红跌（图表牛熊色同步切换）。非 compact 显示固定 ["1D","5D","1M","YTD","1Y","5Y","MAX"] 筛选蜡烛数 > 1 的周期胶囊（aria-pressed）、支持十字线 role="slider" 键盘（方向键/Home/End/Escape）的图表与底部统计 dl；1D 值域纳入 previous_close 参考并用 SegmentLine 分段，其余周期用 RangeLine 面积。compact（sm）省略周期胶囊/统计/时间行。',
  "demo.docsC.ansBehSurfaceDispatch":
    "Answers 按 template 分发：translations.html -> TranslationsAnswer（md）；weather.html -> WeatherAnswer 带来源（lg）；stock.html 有 data -> StockAnswer（lg），无 data -> 运行时回退通用文本；legacy.html 有 data -> AnswerSurface（kind 取 data.kind），无 data -> GeneralAnswer。AnswerSurface 接收 { answer: AnswerSurfaceData; compact? (默认 false) }，AnswerSurfaceData 为 { text: string（必填）；kind?; data?: Record<string, unknown>; engine?; url? }。answer.data 为空时无视 kind 走 GeneralAnswer；否则 normalizeAnswer 按 kind 分发到 Connectivity/Hash/Stats/Time/Value/UnitConverter/Weather（sources 传 []，且 data.current 需有数值 temp_c 或真值 location_name 或 condition，否则回退 GeneralAnswer）/Stock/Translations（空数组返回 null）等叶子，未知 kind 回退 GeneralAnswer。数值经有限值兜底强制转换，畸形 AI 负载不会抛错而是降级。",
  "demo.docsC.ansBehTierSizes":
    '外壳尺寸档位（answerStyles.ts 的 ANSWER_SIZE_SPECS）：sm = h-44（176px）p-3 主读数 text-2xl（compact 一律映射到 sm，非 compact 的 time/value/hash/stats/tor_check/self 也是 sm）；md = h-56（224px）p-4 主读数 text-3xl（仅翻译、单位换算）；lg = h-108（432px）p-4 主读数 text-4xl（天气、股票、计算器）；auto = 自然内容高度 p-3（通用文本及一切回退渲染 GeneralAnswer 的未知 kind——无固定高度，像紧凑结果卡一样贴合内容）。壳类来自本地 ANSWER_CARD = "rounded-card border border-accent-strong/35 bg-surface text-ink" 加 overflow-hidden——固定 sm/md/lg 高度会裁剪超高内容，组件内容需按档位控制密度。',
  "demo.docsC.ansBehTranslations":
    'TranslationsAnswer 叶子属性：{ answer: Extract<AnswerData, { template: "answer/translations.html" }>; query?; compact? (默认 false) }——translations[0] 不存在时返回 null（用第一条，其余 slice(1) 折叠）。query 会剥离开头 !bang 运算符和语言前缀（xx 或 xx-YY），缺省回退 first.text。语言对芯片从 answer.url 路径 /<from>/<to> 或查询参数（source/target、sl/tl、from/to）解析并以 MONO_CHIP dir="ltr" 展示。非 compact 有 definitions 时显示词头/音标、前 4 条编号释义（<ol>）、最多 2 条例句与最多 6 个同义词 CHIP，剩余部分折叠在 META_TOGGLE（aria-expanded + aria-controls）控制的 Collapse 内；无 definitions 时显示 CopyValueRow 译文加最多 3 条例句与其余译文。compact 直接渲染固定双段摘要。',
  "demo.docsC.ansBehUnitConverter":
    'UnitConverterAnswer 属性——注意属性名是 data 不是 answer：{ data: Extract<DirectAnswerData, { kind: "unit_conversion" }>; compact? (默认 false) }。初始单位与输入值在挂载时从 data.from_unit/to_unit/from_value 读取一次；data.to_value 从不使用——目标值经 SI 换算实时重算。单位按 symbol 字母序排序。线性单位乘/除 to_si；special: true 只内置支持 °C、°F、Bft（未知 special 符号 -> NaN -> 显示 "–"）。解析去逗号并要求有限数字。显示小数最多 6 位（compact 4 位），复制值最多 10 位；compact 下隐藏线性汇率备注。交换按钮换单位并把换算值带入输入框。渲染 ANSWER_CELL 内凹槽双栏网格与原生 <input type="text" inputMode="decimal">（包内 7 个特许原生输入框之一）。',
  "demo.docsC.ansBehWeatherLeaf":
    'WeatherAnswer 叶子属性：{ answer: Extract<AnswerData, { template: "answer/weather.html" }>; sources: Array<{ service: string; url: string }>（必填——不需要来源条时传 []，AnswerSurface 就是传 []）；compact?（默认 false） }。无外壳，compact 为 sm 否则 lg。主读数含四舍五入 °C / °F、天气状况（weather_cond_<下划线> i18n 键回退首字母大写）和可选体感/风（风速 km/h）/湿度/气压。非 compact 还渲染 WeatherTrend（前 24 个预报，>= 3 个槽才画，RangeLine 面积图每 3 个标一点并用 datetime_iso.slice(11,16) 标 HH:mm）、WeatherDaily（按 date_iso 分组，>= 2 个不同日期才画，图标取最接近 13 点，四舍五入高低温，首日琥珀高亮，SCROLLBAR_NONE 横向滚动）和来源芯片（InlineCapChips cap={3}，有 url 的外链 target="_blank" rel="noreferrer" 配 CHIP_TOUCH，无 url 用 Tag）。compact 只画双段主读数加两列元信息。',
  "demo.docsC.ansBehWeatherMerge":
    'Answers 参数为 { answers: AnswerData[], query?: string }（memo 组件）。answers 为空返回 null；否则 <section aria-label={t("answers")} className="space-y-2">。天气合并：收集所有 template 为 "answer/weather.html" 的项，按 forecasts.length 降序排序，只在第一个天气条目的位置渲染预报最长的一份，并把所有天气来源的 { service, url } 传进 sources 一并署名。其他答案保持原顺序。外壳带 data-ai-source = answer:<slot>（合并天气的 slot 取 answers.indexOf(longest)）。',
  "demo.docsC.ansInherit":
    "CalculatorAnswerProps 是从 /results 导出的接口，只有 calc 与 framed——没有 className（构建兄弟组件线路数据的 AnswerData/DirectAnswerData 类型确实从 /results 导出）。",
  "demo.docsC.ansMatCalcFr":
    "CalculatorAnswer 从 styles 引入 META 与 PRESS 片段用于按键/等宽细节，并用 primary Button 作 = 键；按键底色常量与 ANSWER_CELL 引用为本地定义。",
  "demo.docsC.ansMatCard":
    'answerShellClass(tier) 由本地 ANSWER_CARD（"rounded-card border border-accent-strong/35 bg-surface text-ink"）加档位高度（sm/md/lg 固定高，auto 自然高）/内边距/overflow-hidden 组成——属于本地常量，不在 fragments.ts（ANSWER_HIGHLIGHT 是旧兼容字符串，当前 Answers 不使用）。',
  "demo.docsC.ansMatCell":
    'ANSWER_CELL = "rounded-field border border-line/80 bg-bg px-3 py-2"——从 @hezhijie0327/zjdesign/results 导出（不从 ./styles），专用于成对内凹面板（如单位换算双栏）。单一主读数直接放在卡片纸面上即可。',
  "demo.docsC.ansMatFragNote":
    "此处只有 META 和 PRESS 位于 src/styles/fragments.ts。ANSWER_CELL 从 /results 导出（非 ./styles），ANSWER_CARD 不从 /results 桶导出——上文用文字条目说明它们而非放进 fragment 标签。",
  "demo.docsC.ansMatSummary":
    "插件答案使用带琥珀细边（accent-strong/35）的象牙白卡片（本地 ANSWER_CARD 字符串），仅成对输入输出面板用 --bg 内凹槽（ANSWER_CELL）——与搜索结果行的中性细边区分开。",
  "demo.docsC.ansPropCalc":
    'calc: { expr: string; value: number }（CalculationAnswer 接口在 src/results/calculator.ts，未从 /results 桶导出——类型请用 CalculatorAnswerProps["calc"]）。组件只在挂载时用 calc.expr 初始化一次 expression 状态；之后改 calc.expr 而不换 key/重挂载不会重置输入框。',
  "demo.docsC.ansPropFramed":
    '默认 true 把主体包在 answerShellClass("lg", "animate-fade-in")（固定高 h-108 = 432px、p-4、overflow-hidden）加 answerBodyClass("lg") 中。仅当外层已有宿主卡片边框/底色时才传 framed={false}（见示例）。',
  "demo.docsC.ansVarAnswers":
    "Answers 始终自绘外框（无 framed/className 属性）；把多个天气答案合并成预报最长的那张卡片。",
  "demo.docsC.ansVarCalcFramed": "唯一带 framed 属性的组件：true 画 lg 外壳（h-108），false 返回裸交互主体供宿主编框。",
  "demo.docsC.ansVarDirectCard":
    "DirectAnswerCard 始终自绘象牙金外框（compact 默认为 TRUE）。规范令牌归属 ai/tool-views。",
  "demo.docsC.ansVarSurface": "AnswerSurface 是不带外框的叶子分发器——从不绘制外层卡片。",
  "demo.docsC.ansWhen":
    "用于搜索结果顶部的插件/直接答案界面（天气、股票、翻译、单位换算、计算器、哈希/时间/数值）。本页是 Answers、AnswerSurface、CalculatorAnswer、StockAnswer、TranslationsAnswer、UnitConverterAnswer、WeatherAnswer 共 7 个令牌的规范归属。下方 API 记录 CalculatorAnswer（唯一有导出 Props 接口且带 framed 开关的组件）；行为说明覆盖全部 7 个组件及 DirectAnswerCard 的外框规则。",
  "demo.docsC.avExShapesTitle": "AnswerValue 专门支持的三种决策形状",
  "demo.docsC.avExShapesWhy":
    "展示 noul、choice、score 渲染各自进度条/概率行而非 JSON——数值、布尔等其余形状会按设计回退到 DebugPane（见上方说明）。",
  "demo.docsC.bpBehActionMarkGeometry":
    '坐标按 view.w/view.h 比例缩放（box 与标签百分比限制在 0..100%）；光标像素位置用 ResizeObserver（window resize 兜底）测得的覆盖层宽高乘比例后经 translate3d 定位；光标位移动画仅在 useMotionAllowed() 为真时启用。视觉元素：选框用 accent-strong 边框（dense 为 1px 否则 2px）；有 x2/y2 时画虚线拖拽线与端点圆；点光标用 MousePointer2 加琥珀环，pk === "click" 时再加涟漪圈；标签胶囊 bg-accent-strong text-accent-contrast 在横向超过 55% 时向左翻转避免溢出右边缘，并智能放在框上方或点下方。',
  "demo.docsC.bpBehActionMarkPk":
    'ActionMark({ view, dense = false })——无 className 属性。根节点为 pointer-events-none absolute inset-0 z-20（父容器必须 relative，FrameImage 包装层满足）。只有既无坐标点（px/py）、又无合法 4 元素 box、且计算标签也为空时才返回 null。识别的 view.pk 动作字符串严格为 "click"、"type"、"hover"、"select"、"shot"、"drag"——截图动词是 "shot" 不是 "screenshot"。命中这些 pk 时即使没有坐标点也会生成纯动作标签并渲染胶囊。标签格式：type 带 name 时类似 type "name"，其他动作带 name 为 verb name，无 name 为 verb px,py，drag 且有 x2/y2 为 "verb px,py → x2,y2"。',
  "demo.docsC.bpBehFrameImageSrc":
    'FrameImage({ view, className = "", imgClassName = "", overlay?, compact = false })——frameSrc 规则：空串返回 ""；以 "data:" 开头的原样使用；其余任何字符串都在前面拼 "data:image/jpeg;base64,"。所以 view.img 必须是 data URL 或原始 base64 截图串——直接传 https:// 图片 URL 会被拼成损坏的 data: 地址而进入失败占位！尺寸比例取 view.w || sessionViewport()（可用 configureBrowserViewport(vw, vh) 配置）计算内联 aspectRatio——建议显式传非零 view.w/h。渲染相对容器内的 <img alt decoding="async" draggable={false} className={imgClassName}> 加后置兄弟节点 overlay。',
  "demo.docsC.bpBehFrameOverlayFallback":
    '占位回退规则：FrameImage 记录失败状态（初始 !view.img，view.img 变化重置，img onError 置真），当 failed || !view.img 时直接返回 <FramePlaceholder ... /> 而完全不渲染 overlay。结果：放在 overlay 里的 ActionMark 或自定义控件在占位画面上会消失——若某些关键按钮在占位时也必须可用，不要只放在 overlay 里。FramePlaceholder 渲染 role="img" 点阵径向渐变底、VideoOff 圆盘图标、标题/主机名和提示文案；compact（默认 false）把圆盘从 size-11 缩到 size-8 并收紧间距。',
  "demo.docsC.bpBehLightboxEscapeAndInput":
    'BrowserLightbox 行为要点：useExitPresence(open) 控制（初始 open=false 无 DOM），portal 到 document.body，锁定滚动与对话框焦点。requestClose 先收起面板/画面全屏/原生全屏再调 onClose——宿主负责改 open。Escape 优先级：已开面板 -> 原生全屏退出（不关灯箱） -> 画面全屏退出 -> onClose()；点遮罩先关已开面板，不会一次点击连关两层。等待状态 waitLeft 归属 lead 会话（即使正在看别的会话也读 lead 的 waitLeft），显示待处理 StatusChip 与 Done 按钮（向 lead 发 done 并在非 false 时关闭）。桌面非沉浸用 MonitorFrame density="compact" 加 BrowserToolbar；移动端用 ActionDock 加面板；沉浸模式浮出玻璃 TOOLBAR（桌面指针空闲 2.5s 且无打开面板时自动隐藏）。输入映射：指针按画面 w/h 换算坐标，位移 >= 8 CSS px 判为拖拽并抑制随后的点击；滚轮 250ms 节流发 ±600；远程按键转发跳过中文输入组合态（isComposing/keyCode 229）、修饰键、内层对话框及按钮/输入框/链接/菜单等可交互目标，避免地址栏输入重复发到远端。',
  "demo.docsC.bpBehLightboxTabIsSession":
    'BrowserLightboxProps（导出接口）：{ onClose; tab; onTab: (id: string) => void; view; sessions?; open?（默认 true）; className? }——tab 属性是活动会话 ID（如 "lead"、"S1"），不是网页标签页索引！onTab 是会话切换回调（由 SessionMenu 触发）。顶部 PageTabs 的 onPick/onClose 通过浏览器输入传输发送 { type: "switch_tab"/"close_tab", index }，不调用 onTab。会话解析顺序：带 img 或 url 的 sessions 项（空则回退 [["lead", view]]）中找 tab，找不到再找 "lead"，再找不到取第一项。仅当会话数 > 1 显示 SessionMenu、页签数 > 1 显示 PageTabs。className 合并到内部 role="dialog" 面板而非外层遮罩。',
  "demo.docsC.bpBehLocationOutbound":
    'LocationLine({ page: { url, title } })——url 与 title 均必填字符串，无 t/className。外链判断 /^https?:\\/\\//i：http(s) 渲染带 target="_blank" rel="noopener noreferrer" 的 <a> 和尾部 ExternalLink 图标；任何非 http(s)（相对路径、空串或 javascript:/data: 等危险协议）都渲染普通 <div> 而非链接（协议安全性好）。标题取 page.title || pageLabel(page.url)，pageLabel = 主机名 + 解码后的 pathname+search（根 "/" 省略，解析失败回退原 url），并额外在 sm 以上右侧 META 等宽显示。卡片为 SURFACE_CELL。',
  "demo.docsC.bpBehMultiStepsData":
    'AiSearchCall 类型必填字段：id、tool、q、category、status。注意区分三个来源：call.args.steps（请求计划步骤）、call.feed（文本日志行）与 call.steps（逐步结构化结果，含 sections 数组和 errors 数组——errors[].index 类型是 string）。状态图标优先级：d?.status === "error" 或日志尾含 "error:" -> 危险色图标与编号徽标；否则 d.errors 非空 -> warning 色图标；否则结构化非错误 -> ok Check。每步显示 1 起始编号 Badge、ACTION_ICONS 动作图标和经 t 本地化的动词（history/tab 还看 step.op）。结构化文档读取渲染 StepReadRow 阅读窗，只有整批文档总数恰好为 1 时才默认展开（autoOpenPane = documentCount === 1）；部分标签页失败的 d.errors 渲染错误行。',
  "demo.docsC.bpBehMultiStepsNull":
    'MultiSteps({ call, t }) 有两个不明显的返回 null 条件：(1) call.args?.steps 必须是非空数组，否则直接返回 null；(2) 当 (!lines.length && !structuredRenderable && call.status === "ok") 时也返回 null——其中 lines 是 call.feed 中匹配 /^\\d+\\. / 的行，structuredRenderable 要求某个非错误的 call.steps[i] 有 url 或 text 或非空 sections。因此只给 args.steps、不给 feed 也不给 call.steps 明细的 status="ok" 数据会故意不渲染——ok 夹具务必带编号 feed 文本或结构化 call.steps（pending 调用可仅凭 args.steps 渲染）。',
  "demo.docsC.bpBehOutlineRefsGuard":
    'BrowserOutline({ snapshot: string; t: AiTranslate })：按 "\\n" 分行，交互引用行必须匹配 /^(?:f\\d+)?e\\d+\\t/（如 "e1\\tbutton\\t..." 或 "f1e2\\ttextbox\\t..."）。关键守卫：若没有任何一行匹配该正则，BrowserOutline 只渲染一段 t("ai_browser_outline_empty") 空态 <p>——即使 snapshot 非空且含有 "Page: ..." 行也一样。要显示列表必须提供含真实 ref 行的快照。',
  "demo.docsC.bpBehOutlineRendering":
    '渲染细节（不可信页面字符串一律按纯文本渲染，绝不走 HTML）："-- frame <id> (<url>)" 渲染带 Layers 图标的框架分隔带；制表符分隔行按 "\\t" 切分后 name 取 parts.slice(2).join(" ")，左侧为强调色等宽 Badge ref、ROLE_ICONS 角色图标（button/checkbox/combobox/link 等，未知回退 ListTree）加等宽角色名和截断名称；f<数字>e 开头的嵌套 ref 带 ms-3 border-s 缩进线。其他非空行显示 Globe 图标上下文行并剥去开头 "Page: "。面板为 READ_PANE 加 max-h-64（256px）滚动与 pe-10 右侧净空，右上角常驻一个 feedback="toast" 的 CopyButton 复制原始快照。',
  "demo.docsC.bpBehPageTabsIndex":
    'PageTabs({ tabs, onPick, onClose, compact = false, className? })：回调收到的是线路 tab.index，不是数组下标！外层 role="tablist"（SCROLLBAR_NONE 横向滚动），内部 Button role="tab" 带 aria-selected 和 roving tabIndex；标签取 tab.title || 主机名 || "#" + (index+1)。方向键左右/Home/End 只移动焦点，不触发 onPick（非自动激活模式）。关闭按钮是兄弟节点 IconButton（不嵌套在 tab 按钮内）调用 onClose(tab.index)，活动标签常显、非活动标签在悬停/聚焦/触屏或 hover:none 设备上显示。单独使用时传入几个渲染几个；BrowserLightbox 内部只在 tabs.length > 1 时渲染它。',
  "demo.docsC.bpBehSessionMenu":
    'SessionMenu 属性：entries（[会话ID, MirrorView] 元组数组）、activeId、onPick、open、onOpenChange 均必填（open/onOpenChange 完全受控，无内部开关状态），container?、className?（作用于触发 Button）可选。触发器为 aria-haspopup="dialog" 的按钮；内部 Popover 带 role="dialog"，Escape 经覆盖层栈只关 Popover 而不关外层 BrowserLightbox；在接管弹窗内使用时传 container={dialogNode} 让 Popover 挂进弹窗内。点击任意行依次调用 onPick(id) 和 onOpenChange(false)——即使选的是当前已激活会话也会关闭。主标题是会话身份标签（lead -> 主会话本地化文案；其他 -> 智能体标签加短代码，如 -S12 -> S12），网页标题只出现在下方副标题行，绝不作为会话身份，并带页签数（>1 时）和选中 Check。',
  "demo.docsC.bpBehTabStripPassive":
    'TabStripView({ tabs, t })：tabs 为 Array<{ index, url, title, active }>，t 必填。纯只读组件：flex flex-wrap 排布 Badge size="xs"（max-w-56），活动标签 tone="accent" variant="soft" 加 Check 图标，非活动为 neutral outline；带等宽 [index]、截断标题（title 属性悬浮完整 url）。没有 onClick 交互（需要可点切换请用 PageTabs）；t 仅用于 sr-only 读屏后缀 t("ai_browser_act_tab")。',
  "demo.docsC.bpBehToolbarUrlSafety":
    'BrowserToolbar({ view, send, editable = false, compact = false, bare = false, actions?, className? })——bare 去掉外层边框/底色/内边距；后退/前进/刷新按钮调用 void send(...) 不等待结果。editable=false 静态地址胶囊用 addressOf 显示主机+路径（界面省略查询串，完整 URL 在 title 提示里）。editable=true 用 SearchBox（inputMode="url"）并做 httpNavigationUrl 安全校验：trim 后拒绝内部空白和非 http 协议（javascript:/data:/file:/ftp: 等），裸主机名自动补 https://（支持 localhost:8080/admin）。非法输入置 error=true 并保留草稿；合法发送 { type: "navigate", url }。序号计数器丢弃过期的异步响应；外部 view.url 改变会重置草稿和错误；失焦清空草稿与错误；send 返回 true 清空草稿，false/异常保留草稿并显示错误态。',
  "demo.docsC.bpBehTranslateAndTransport":
    "翻译器与传输契约：接收 t 的组件（BrowserOutline、MultiSteps、TabStripView）需要 AiTranslate = (key: string, params?: Record<string, string | number>) => string（宿主传 asAiTranslate(useZjT())）。镜像控件（PageTabs、BrowserToolbar、ActionMark）与 FramePlaceholder 内部用包内 useZjT()，不接受 t。BrowserToolbar/BrowserLightbox 的发送走 postBrowserInput -> configureAiTransport({ fetchFavicon, sendBrowserInput }) 配置的宿主端点——包自身不带路由；未配置或抛错时 postBrowserInput 返回 null 使 send 解析为 false。Playground 中 BrowserToolbar 用的是本地返回 Promise<true> 的模拟 send；BrowserLightbox 内部通过 useMirrorFrame 接真实传输。",
  "demo.docsC.bpBehTypeExports":
    '/ai 类型导出边界：MirrorView、MirrorSend、AiTranslate、AiSourceMeta、BrowserInputPayload 都从 /ai 导出；BrowserInputAction 本身未从 /ai 再导出——请用 BrowserInputPayload 或 MirrorSend 参数推导。MirrorView 必填字段为 url、title、img、w、h（img 可为 ""），其余 px/py/pk/box/x2/y2/name/tabs/waitLeft 可选。SessionMenuProps、PageTabsProps、BrowserToolbarProps、ActionMarkProps、BrowserLightboxProps 有导出接口，而 BrowserOutline/MultiSteps/LocationLine/TabStripView/FrameImage/FramePlaceholder 是内联参数类型，没有导出 Props 类型。',
  "demo.docsC.bpMatFragNote":
    "READ_PANE 与 SURFACE_CELL 分别在 browseParts.tsx / bodyParts.tsx 中直接使用；TOOLBAR（以及 BrowserLightbox 中的 ICON_BTN、TOOLBAR_DIVIDER）均从 @hezhijie0327/zjdesign/styles 导出，全部为 fragments.ts 核实常量。",
  "demo.docsC.bpMatReadPane":
    "READ_PANE 是带 pe-10 右侧留白、预格式化换行与浅灰底色的机器快照阅读底，右上角留给复制按钮。",
  "demo.docsC.bpMatSummary":
    "浏览工具只读内容放在纸面/表面窗格（READ_PANE、SURFACE_CELL）上；实时浏览器画面放在哑光 MonitorFrame 纸壳内的纯黑 MONITOR_WELL 井中；沉浸接管控件浮在玻璃铬件上——各层材质与职责一一对应。",
  "demo.docsC.bpMatSurfaceCell":
    "SURFACE_CELL 为不透明 bg-surface 细边字段圆角卡，用于 LocationLine 地址与紧凑元信息。",
  "demo.docsC.bpMatToolbar":
    "BrowserLightbox 沉浸胶囊从 fragments.ts 引入 TOOLBAR、TOOLBAR_DIVIDER、ICON_BTN，形成画面上方浮动玻璃工具条。MonitorFrame 的纯黑 MONITOR_WELL（无光效覆盖）详见 media/monitor-frame 文档。",
  "demo.docsC.bpVarChrome":
    "镜像交互顶栏：PageTabs（role=tablist）、BrowserToolbar（导航与地址输入）、SessionMenu（会话切换）。",
  "demo.docsC.bpVarMulti": "多步浏览调用的逐步结果渲染（结合 call.args.steps、feed 与 call.steps）。",
  "demo.docsC.bpVarReadout": "基于浏览结果数据的只读展示：LocationLine、BrowserOutline（READ_PANE）、TabStripView。",
  "demo.docsC.bpVarStage":
    "画面渲染与全屏接管：FrameImage、ActionMark 标注层、FramePlaceholder、BrowserLightbox 对话框。",
  "demo.docsC.bpWhen":
    "本页是高密度浏览器工具与镜像组件场景，涵盖 11 个规范令牌。这些组件分属不同层级（内联浏览只读件、内部用 useZjT 的镜像控件、受控接管对话框），合并成一张 API 表会产生键名冲突和虚构接口，因此不设统一 API 表——下方行为说明按组给出精确契约，并附一个聚焦的 BrowserOutline 示例。",
  "demo.docsC.bttBehAbsoluteNoBottom":
    'absolute 模式类字符串是 "absolute end-6 z-20"（不含 bottom-6）——传 position="absolute" 却不在 style/className 里给 bottom，会停在静态 auto 垂直位置而不是容器底部。',
  "demo.docsC.bttBehExitPresence":
    "使用 useExitPresence(effectiveVisible)（150ms DUR.fast）：退出期间根节点带 animate-glass-out pointer-events-none，内部按钮带 inert、aria-hidden、tabIndex={-1}；!render 时返回 null。",
  "demo.docsC.bttBehJumpMotion":
    '默认点击执行 animateScroll(window, { top: direction === "top" ? 0 : document.documentElement.scrollHeight })——rAF 补间即时滚动帧，时长 min(600, max(240, distance*0.45)) ms，减弱动效下退化为瞬跳，用户滚轮/触摸/按键会打断。传 onJump 则完全绕过这套逻辑。',
  "demo.docsC.bttBehShellAlreadyMounts":
    "AppShell 在非 fullBleed 页面默认挂载统一的 PageNavDock 胶囊（目录 + 一键到顶/到底），而不再是单独的 BackToTop 圆钮——页面级导航请用 PageNavDock；独立的 BackToTop 保留给 ChatList 等内部滚动容器使用。",
  "demo.docsC.bttBehThreshold":
    "passive window scroll 监听在挂载与滚动时更新内部状态：回顶严格 scrollY > threshold；向下计算 max = scrollHeight - innerHeight 并要求 max > threshold && y < max - threshold。受控 visible 时不注册该监听。",
  "demo.docsC.bttInherit":
    "BackToTop 只渲染一个 IconButton，接收 style/className 但不展开其他 ButtonHTMLAttributes——除已声明属性外不透传 onClick 或任意 aria-*。",
  "demo.docsC.bttMatFragNote":
    "GLASS 从 @hezhijie0327/zjdesign/styles 导出；cn() 的光学组会正确处理 optical-paint 覆盖合并。",
  "demo.docsC.bttMatGlass":
    '在 IconButton variant="ghost" 上叠加 GLASS（glass-optics border-glass-line bg-glass shadow-glass backdrop-blur-glass backdrop-saturate-125）与 size-10 rounded-full——40px 小圆钮，不带 ink-stamp。',
  "demo.docsC.bttMatStack":
    'FAB_STACK（src/lib/fabStack.ts）定义 baseBottom "bottom-6" 与 aboveBottom "bottom-20"，宿主可把第二个悬浮按钮放在回顶上方而避免重叠。',
  "demo.docsC.bttMatSummary":
    "BackToTop 是浮在页面内容上方的小型铬件——属于允许半透明玻璃模糊的悬浮操作位（与阅读表面不同）。",
  "demo.docsC.bttPropClassName": "通过 cn() 在 fixed/absolute 定位与 size-10 rounded-full 类之后合并到 IconButton 上。",
  "demo.docsC.bttPropDirection":
    'ScrollDirection（"top" | "bottom"），默认 "top"。同时决定图标、可见性方向判断、默认跳转目标与默认无障碍标签。',
  "demo.docsC.bttPropLabel":
    '传给 IconButton 的无障碍标签（aria-label/title）。省略时按方向回退到 t("misc.backToTop") 或 t("misc.jumpToBottom")。',
  "demo.docsC.bttPropOnJump":
    "可选点击动作覆盖。传入后点击只调用 onJump() 而不执行 window 的 animateScroll——把自定义滚动容器的滚动逻辑写在这里。",
  "demo.docsC.bttPropPosition":
    '"fixed"（默认）加 fixed end-6 z-40 bottom-6；"absolute" 加 absolute end-6 z-20 且不加 bottom-*——absolute 定位请用 className/style 自行给 bottom。',
  "demo.docsC.bttPropStyle":
    '合并到底层 IconButton 的 CSSProperties——position="absolute" 时在这里传 bottom 等偏移（因 bottom-* 类不会自动加）。',
  "demo.docsC.bttPropThreshold":
    "滚动距离阈值（px），默认 400。回顶模式严格在 scrollY > threshold 时显示；向下模式还要求距底部超过 threshold 像素。",
  "demo.docsC.bttPropVisible":
    "受控可见性覆盖。不等于 undefined 时跳过 window 滚动监听；省略或为 undefined 时使用内部滚动状态。显隐切换经过 150ms useExitPresence。",
  "demo.docsC.bttVarBottom":
    'direction="bottom"：ChevronDown 图标；仅当 max > threshold 且 y < max - threshold 时显示（接近底部时保持隐藏）；标签回退 misc.jumpToBottom。',
  "demo.docsC.bttVarControlled":
    "传入 visible（含 false）会完全跳过 window 滚动监听，使用 effectiveVisible = visible ?? internalVisible——适合内部滚动容器。",
  "demo.docsC.bttVarPosition":
    "fixed 固定在视口 end-6 bottom-6（FAB_STACK.baseBottom）z-40；absolute 在 relative 容器内定位为 end-6 z-20 且不带任何 bottom 类。",
  "demo.docsC.bttVarTop":
    'direction="top"（默认）：ChevronUp 图标，非受控可见性条件为 window.scrollY > threshold，默认跳到顶部 0。',
  "demo.docsC.bttWhen":
    "独立的 BackToTop 适合放在内部滚动容器里（例如聊天列表配 position='absolute' 与 visible/onJump）。整页导航（目录 + 到顶 + 到底）请挂载一个 PageNavDock——AppShell 已经内置了它。",
  "demo.docsC.bubBehCornerRule":
    '精确的 placement/圆角逻辑（容易误解）：neutral 色调的 cornerClass 在 placement="end" 时为 ml-auto，"start" 时为空——不加 BUBBLE_END/START，因此 neutral 气泡保持左右对称的 rounded-2xl 圆角，placement 只改变水平自动外边距。非 neutral（accent 或 paper）时：end 加 BUBBLE_END（ml-auto rounded-br-md），否则加 BUBBLE_START（rounded-bl-md）。只传 tone="accent" 不会把气泡推到右边——用户气泡要显式传 placement="end"。',
  "demo.docsC.bubBehPureContent":
    "Bubble 只渲染一个纯内容的 <div>（cn(BUBBLE, 色调, 圆角/边距, className)）——没有 role、aria-label，也没有操作按钮/头像/元信息插槽。时间戳、操作条（ChatActions）或附件列表请放在 Bubble 外（按 placement 用 flex-col items-end/start 包裹对齐，如 Playground 所示）。",
  "demo.docsC.bubBehToneStyles":
    'BubbleTone = "accent" | "paper" | "neutral"（默认 "neutral"），BubblePlacement = "start" | "end"（默认 "start"）——两个类型别名都从 /chat 导出。色调样式：accent 为 bg-accent-soft 加宽松行距；paper 为 border border-line bg-bg 细边纸面；neutral 为 bg-surface-2 text-ink。基础 BUBBLE = "max-w-[88%] rounded-2xl px-3 py-2 text-sm" 外加根 div 上的 break-words 与 dir="auto"。',
  "demo.docsC.bubbleExCornersTitle": "neutral 边距对齐与 accent/paper 缺角对比",
  "demo.docsC.bubbleExCornersWhy":
    '并排证明 tone="neutral" 在两个 placement 下都保持对称圆角（只变 ml-auto），而 paper/accent 才出现左下/右下缺角。',
  "demo.docsC.cAccBehMaxOneAndMinFill":
    "值域固定 max={1}（不随数据变化）。与漏斗相同，BarRow 给 Meter 传了 minFill={3}——受 Meter 下限公式影响，score 为 0 也会画出 3% 细条。",
  "demo.docsC.cAccBehReadoutFormat":
    '读数文字为 (item.score * 100).toFixed(1)——例如 score 0.912 显示 "91.2"（不带百分号）。文字按原始 score 计算不预夹 0–1，因此 score 1.2 会显示 "120.0" 而柱仍满格。',
  "demo.docsC.cAccBehRolesAndSlots":
    '外层是 <div role="img" aria-label={label} className="space-y-2.5">（非 svg），内部 role="meter" 语义会被读屏压平；BarRow 标签列 w-28 truncate text-xs text-ink-2、轨道 h-5 rounded-md 配 bg-accent-strong、读数列 w-12 font-mono。AccuracyBar 接口（{ name, score, target? }）未从主入口导出——内联该结构或用 ComponentProps 提取。',
  "demo.docsC.cAccBehTargetLine":
    "标记是否显示只判断 target !== undefined（不做真值判断）：target={0} 确实会渲染 0% 目标标记，只有省略 target（undefined）才不渲染。BarRow 计算 targetPct = 把 (target / safeMax) * 100 夹到 0..100（safeMax = max > 0 时取 max 否则取 1，AccuracyBarChart 中 max 为 1），并在 insetInlineStart: calc(targetPct% - 1px) 处画出 aria-hidden 的 w-0.5 rounded-full bg-ink-2 细线。越界 target 会被夹到 0% 或 100%。",
  "demo.docsC.cAccVarReadout": '数值标签为 (score*100).toFixed(1)，不带 "%" 后缀。',
  "demo.docsC.cAccVarScore": "score 预期 0–1；填充宽度按 Meter max=1 夹取，但有 3% 下限。",
  "demo.docsC.cAccVarTarget": "可选目标细线位于夹取后的 target * 100% 位置。",
  "demo.docsC.cAccWhen":
    "当需要展示带可选目标阈值的 0–1 基准或 SLO 指标（准确率、覆盖率、延迟 SLO）时使用 AccuracyBarChart。带标签的紧凑行由琥珀进度条与目标细线组成。",
  "demo.docsC.cBarBehGeometry":
    "柱高上限为 88 个 viewBox 单位，正值柱最小高度 0.6（很小的正值也有细线可见）。组宽 = 100 / max(labels.length, 1)，组间 groupGap = 4，组内各序列平分剩余宽度。网格用 ChartGrid baselineY={98}（刻度 0,25,50,75）。",
  "demo.docsC.cBarBehNegativeClamp":
    "负值柱高为 0（不向基线下方绘制），但原生 <title> 仍显示原始负数值 v——若有负值请换用支持发散柱的图形，或在上游处理。",
  "demo.docsC.cBarBehScale":
    "比例尺从零开始：max = Math.max(1, ...allValues)——即使所有数据值都小于 1 或为负，分母至少为 1。高度计算通过 Math.max(0, v) 夹住负值。",
  "demo.docsC.cBarBehTitlesAndLegend":
    '每个 <rect> 内含原生 <title> "<标签> · <序列名>: <原始值>"。series.length > 1 时渲染 <Legend>。svg 为 h-56 w-full viewBox="0 0 100 100" preserveAspectRatio="none" role="img"。',
  "demo.docsC.cBarBehXLabels":
    "所有标签在下方以等宽 flex 列渲染并带 truncate text-center——长标签省略号截断而不折行或重叠。",
  "demo.docsC.cBarInherit":
    "封闭的 BarChartProps 接口——不展开 HTMLAttributes 也不透传 ref。数值与标签按每组内序列索引对齐。",
  "demo.docsC.cBarPropClassName": "合并到外层包装 div；内部 svg 保持固定 h-56（224px）。",
  "demo.docsC.cBarPropLabel": '<svg role="img" aria-label={label}> 的必填无障碍名称。',
  "demo.docsC.cBarPropLabels": "必填类别标签（每个标签一组柱）。与 LineChart 不同，这里 labels 为必填。",
  "demo.docsC.cBarPropSeries":
    "必填序列数组 { name: string; values: number[] }（BarSeries）。各数值映射为所属标签组内的柱高。",
  "demo.docsC.cBarVarDomain": "柱高按 0..max 且 max 最小为 1 缩放；负值柱高画为 0。",
  "demo.docsC.cBarVarLabels": "每个 label 一组柱；组宽分母为 max(labels.length, 1)。",
  "demo.docsC.cBarVarSeries": "各序列平分组内宽度；按 CHART_SERIES 着色；series.length > 1 自动显示 Legend。",
  "demo.docsC.cBarWhen":
    "当需要对不同类别做单序列或多序列并列比较（测试套件得分、请求计数）时使用 BarChart。每个 label 下各序列并排成组，采用从零起始的比例尺。",
  "demo.docsC.cBenchColBehLabelA11y":
    "BarChart 的 label 为必填 svg aria-label——传具体指标名称（如基准套件得分），让读屏用户听到的不是一个笼统图形名称。",
  "demo.docsC.cBenchColBehRecipeOnly":
    "src/ 中不存在 BenchmarkColumnChartProps——不要 import BenchmarkColumnChart 或虚构包装属性。本页保留为数据集预设演示，刻意不列组件 API 表。",
  "demo.docsC.cBenchColBehUsesBarChart":
    '实际渲染的是主入口的 BarChart：0..max（下限 1）上的非负分组柱、负值柱高夹为 0、h-56 svg role="img" 且每柱带原生 <title>、series.length > 1 自动 Legend、底部 HTML 标签。',
  "demo.docsC.cBenchColVarLabels": "作为 BarChart labels 传入的测试套件名（显示为底部 X 标签）。",
  "demo.docsC.cBenchColVarSeries":
    "作为 BarChart series [{ name, values }] 传入的模型得分——两个模型时自动出现 Legend。",
  "demo.docsC.cBenchColWhen":
    "直接使用 BarChart 的基准对比示例路由——BenchmarkColumnChart 并不是 @hezhijie0327/zjdesign 的导出组件，也不存在对应 Props 接口（DEMO_COMPONENTS 在本页刻意为空）。新代码请直接用 BarChart，规范文档见下方相关链接。",
  "demo.docsC.cBenchRankBehBarListScale":
    "BarList 分母为 Math.max(0, ...items.map(i => Math.max(0, i.weight)))（传 max > 0 ? max : 1）——条形按最大非负权重归一，保留调用方数组顺序（BarList 自身从不排序）。默认读数取 item.valueLabel ?? item.weight.toLocaleString()。",
  "demo.docsC.cBenchRankBehListA11y":
    'BarList 没有 label 属性——渲染 <ul className="space-y-2"> 加每行 <li>（语义列表而非 role="img"）。内部 BarRow 的 Meter 仅当 item.label 为字符串时设置 aria-label；传 ReactNode 标签时 Meter 无显式 ariaLabel（旁边有可见标签）。槽位宽：label w-32 text-sm，读数 w-12。',
  "demo.docsC.cBenchRankBehRecipeOnly":
    'BenchmarkRankingChart 在 src/ 中不存在——示例从主入口引入 <BarList items={...} />，用带名次前缀的 label 字符串（"1 · ..."）和单位后缀 valueLabel。',
  "demo.docsC.cBenchRankBehZeroAndNegative":
    "与 Funnel（minFill 8）和 AccuracyBar（minFill 3）不同，BarList 不传 minFill（默认 0）——权重为 0 的行精确画 scaleX(0) 并保留读数（有测试锁定）。负权重柱填充夹为 0，而未覆盖的读数文字仍打印原始 weight。",
  "demo.docsC.cBenchRankVarCanonical": "BarList 的规范组件令牌与属性归属 charts/bar-list；此处不重复列其 API 表。",
  "demo.docsC.cBenchRankVarValueLabel":
    '可选格式化好的 ReactNode 读数（如 "88.4 pts"），覆盖默认的 weight.toLocaleString()。',
  "demo.docsC.cBenchRankVarWeight": "weight 按 items 中最大非负权重归一化（而非固定对 100）。",
  "demo.docsC.cBenchRankWhen":
    "直接用 BarList 渲染的排行榜示例路由——BenchmarkRankingChart 不是包导出。BarList 本身是主入口公开导出，规范文档位于 charts/bar-list（见下方链接）；本页示例演示它的 valueLabel 自定义读数。",
  "demo.docsC.cBenchScatBehRecipeOnly":
    "src/ 中不存在 BenchmarkScatterChart 组件或 Props 类型——本页直接挂载主入口的 <ScatterChart series xLabel yLabel label>。不虚构该名称的 API 表。",
  "demo.docsC.cBenchScatBehTooltipIdentity":
    '点的身份靠原生 <title> "<序列> · <点名>: (<x>, <y>)" 呈现——浏览器只在悬停到圆点上时弹出提示，图上没有常驻模型文字，圆点也不能 Tab 聚焦。若需无需悬停即可读到模型名，请在旁边配数据表/列表。',
  "demo.docsC.cBenchScatBehUsesScatter":
    "由于 ScatterChart 按观测 x、y 极值独立缩放（非固定 0–1），很小的成本差异（如 0.35 与 0.42）也会被拉满到整个绘图宽度。图形为等比 meet、圆点 r=1.6 加两条坐标轴线。",
  "demo.docsC.cBenchScatVarAxes":
    "x 值放成本（$ / 1M tokens），y 值放基准得分；xLabel 与 yLabel 在 HTML 中标注坐标含义。",
  "demo.docsC.cBenchScatVarName": "每个点的 name（模型标识）通过原生 <title> 在悬停时显示。",
  "demo.docsC.cBenchScatWhen":
    "成本对质量基准散点示例路由，直接渲染 ScatterChart——BenchmarkScatterChart 不是包导出。ScatterChart 规范文档见下方相关链接。",
  "demo.docsC.cCandleBehBodyBounds":
    "每根蜡烛槽宽 100 / candles.length；实体宽 = max(slot * 0.55, 0.8)，实体高 = max(上下沿距离, 0.6)，让极窄振幅和十字星仍可见。自定义网格刻度位于 [6, 31, 56, 81]，不画底部基线。",
  "demo.docsC.cCandleBehDojiAndGold":
    "up = c.close >= c.open（open === close 的十字星也算上涨金柱，最小高度 0.6）。阳线实心 accent-strong；阴线空心 var(--surface) 纸面加 0.5px ink-3 描边。这里不使用 var(--ok)/var(--danger) 令牌。",
  "demo.docsC.cCandleBehDomain":
    "值域严格取最低 low 到最高 high，span = max - min || 1，映射到 SVG y 92 至 4（y(v) = 4 + (1 - (v-min)/span)*88）——最高最高价上方与最低价下方没有额外留白。",
  "demo.docsC.cCandleBehSvgClassAndTitles":
    '渲染 <svg role="img" aria-label={label} className={cn("h-56 w-full", className)} viewBox="0 0 100 100" preserveAspectRatio="none">——className 合并到 SVG 上（可覆盖 h-56）。每根蜡烛带原生 <title> "<time> · O 开 H 高 L 低 C 收"。',
  "demo.docsC.cCandleVarDown":
    "close < open：影线 var(--ink-3)，空心柱体 fill var(--surface) 配 0.5px var(--ink-3) 描边。",
  "demo.docsC.cCandleVarEmpty": "candles 为空数组时返回 null——空态需由外部自行渲染。",
  "demo.docsC.cCandleVarUp": "close >= open（含十字星）：影线描边 var(--accent)，实心柱体 fill var(--accent-strong)。",
  "demo.docsC.cCandleWhen":
    "当需要在有序交易周期上绘制紧凑 OHLC 蜡烛线时使用 CandlestickChart。配色采用族内琥珀金涨、空心纸面跌语言，而非红绿配色。",
  "demo.docsC.cCompBehBarOrderAndColors":
    '柱先画（位于折线下方），opacity="0.7"、CHART_SERIES[si] 色、组宽 = groupSlot * 0.72、正值柱最小高 0.6，柱 rect 带原生 <title>。负值夹为 0 高度。',
  "demo.docsC.cCompBehLabelsSlots":
    "labels 必填并决定类别槽数（points）。请保持 labels.length 与序列值数对齐——bars 会按 points || s.values.length 截取，lines 遍历自身数值；底部 HTML 标签排布与 BarChart 类似。",
  "demo.docsC.cCompBehLegendSlots":
    "当 bars.length + lines.length > 1 时渲染 Legend，按先 bars 后 lines 排列，颜色槽与实际绘制连续对应。",
  "demo.docsC.cCompBehLineNoTitles":
    "折线画在类别中心 xCenter(i) = i*groupSlot + groupSlot/2，描边色取 CHART_SERIES[(si + bars.length) % 12]（颜色槽接在柱序列之后），strokeWidth 2 非缩放。折线顶点没有 <title>，ComposedChart 也没有悬停提示框。",
  "demo.docsC.cCompBehSharedScale":
    "共享比例尺公式：max = Math.max(1, ...allBarAndLineValues)，yOf(v) = 98 - (Math.max(0, v) / max) * 88。上方 Playground 示例里 token 柱值（约 320–520）远大于 0.72–0.86 的比率，折线因此贴着底部——实际使用请让两者量纲可比（或把比率预先换算到相近数值量级）。",
  "demo.docsC.cCompVarBars": "bars 先画作为底层（不透明度 0.7），每根柱带原生 <title>。",
  "demo.docsC.cCompVarLines": "lines 叠在类别中心上方，2px 非缩放描边；数据点无独立 <title> 或悬停提示。",
  "demo.docsC.cCompVarSharedScale": "柱与线都按全部柱值与线值中的最大值归一化——不各自归一化，也没有双轴。",
  "demo.docsC.cCompWhen":
    "当需要在相同类别位置上把折线叠画在柱状之上时使用 ComposedChart——前提是柱与线量纲/数值范围可比，因为两者共用同一个 y 轴比例尺（没有右侧副轴）。",
  "demo.docsC.cDbBehBarsDomain":
    "bars 使用另一套比例：max = Math.max(...data, 0.0001)、min = Math.min(0, ...data)、span = max - min || 1。每根柱比例夹到 0..1，高度 = ratio * 100 占满全部 0..100 高度（无上下 5 单位留白，y = 100 - h）。柱在 100 / max(n, 1) 等分槽内，宽 max(slot * 0.62, 0.6)，fill var(--accent-strong)。负值只会把 min 拉到零以下，柱仍从 y = 100 基线向上画——不画向下负柱。",
  "demo.docsC.cDbBehLineAreaDomain":
    "line 与 area 的值域固定包含 0 和 1：max = Math.max(...data, 1)、min = Math.min(...data, 0)、span = max - min || 1，y 映射到 5..95（100 - ((v-min)/span)*90 - 5）。因此 [0.2, 0.4, 0.3] 序列只占中下部——不会像 min-max 拉伸的 sparkline 那样顶满上下边。x 步长为 100 / max(data.length - 1, 1)（单点落在 x = 0）。",
  "demo.docsC.cDbBehRetiredExports":
    "已核实的导出现状：DataBars 和 AreaChart 都不是包导出的组件（下方 Benchmark*Chart 同理）——Sparkline.tsx 直接实现了 line、area、bars 三种画法而非委托给其他组件。本旧路由的 DEMO_COMPONENTS 为空，Sparkline 规范归属 charts/sparkline。",
  "demo.docsC.cDbBehStrokeAndFill":
    "各变体样式：line = polyline 无填充、描边 var(--chart-gold)、宽 3（圆头端点/圆角连接、vectorEffect 非缩放描边）；area = 同款折线宽 2.5，底下衬闭合多边形 fill var(--accent-soft)；bars = 实心 rect fill var(--accent-strong)，单根柱无 <title> 提示。",
  "demo.docsC.cDbBehSvgAndEmpty":
    '三种变体都渲染 <svg role="img" aria-label={label} className={cn("h-12 w-full", className)} viewBox="0 0 100 100" preserveAspectRatio="none">——preserveAspectRatio="none" 会把 100×100 坐标系拉伸到你给的宽高比（非正方形宽度只拉横向间距，非缩放描边保持线宽不变）。data=[] 空数组也照常渲染空的无障碍 svg（不返回 null）。',
  "demo.docsC.cDbInherit":
    "封闭的 SparklineProps——不透传 HTMLAttributes 或 ref（也没有 strokeWidth/color 属性：颜色按变体固定到族令牌）。",
  "demo.docsC.cDbPropClassName":
    '在 "h-12 w-full" 之后合并到 SVG 上——默认高 48px 占满宽度；传 className="h-8 w-24" 可得紧凑行内尺寸（同 Playground）。',
  "demo.docsC.cDbPropData":
    "可变数组类型 number[]（类型标注为 number[] 而非 readonly）。映射到 0..100 viewBox；空数组仍渲染空的无障碍 svg。",
  "demo.docsC.cDbPropLabel":
    '必填 <svg role="img" aria-label={label}> 名称——因内部没有坐标轴标签或文字数值，label 应说明趋势含义。',
  "demo.docsC.cDbPropVariant":
    '变体预设 line（默认）、area 或 bars。类型别名 SparklineVariant（"line" | "area" | "bars"）未从主入口 "." 重新导出——如需显式标注请用 ComponentProps 推导或字面联合。',
  "demo.docsC.cDbVarArea": "同一含 0–1 值域上的折线加浅琥珀多边形底纹填充。",
  "demo.docsC.cDbVarBars": "从零基线到序列最大值的微型竖条——旧 DataBars 写法的替代。",
  "demo.docsC.cDbVarLine": '默认折线变体（variant 默认 "line"），值域包含 0 和 1。',
  "demo.docsC.cDbWhen":
    '本旧路由渲染的是 Sparkline variant="bars"（DataBars 在 @hezhijie0327/zjdesign 中并不存在导出）。新代码请直接从主包引入 Sparkline 并选择 line、area 或 bars——Sparkline 的规范文档路由见下方相关链接。下方 API 记录真实的 SparklineProps 接口。',
  "demo.docsC.cFunBehBarRowRoles":
    '结构：外层 <div role="img" aria-label={label} className="space-y-1.5"> 内放 BarRow（w-24 标签、h-6 rounded-field 轨道配 bg-accent-strong 填充、w-24 读数）。按 ARIA 规范 role="img" 后代对读屏被视为装饰性呈现，内部 role="meter" 语义实际被压平——若读屏用户需要精确数值，请依赖外层 label 说明或周边文本/表格。（BarRow 仅在 label 为字符串时给 Meter 传 aria-label。）',
  "demo.docsC.cFunBehEightPercentSliver":
    "Meter 内部公式为 ratio = min(1, max(minFill/100, clamped/max))——因此即使 stage.value === 0（或负值），minFill={8} 也会画出 8% 的条。这是源码真实行为；BarList 不传 minFill 才会精确画 0。",
  "demo.docsC.cFunBehEmptyStages":
    'stages 为空数组时不会返回 null——仍渲染一个带标签的空 role="img" 容器。若希望空数据隐藏，请在外部用 stages.length 判断。',
  "demo.docsC.cFunBehShareOfFirst":
    "safeFirst = stages[0]?.value > 0 ? stages[0].value : 1；share = stage.value / safeFirst。传给 Meter 的是 value={stage.value} max={safeFirst}（轨道填充被限制到 max）。这是相对漏斗顶部的占比而非环节转化率。",
  "demo.docsC.cFunBehUnclampedText":
    "右侧文字使用未夹取的 Math.round(share * 100)%——若后面某阶段值大于第 0 阶段，文字会显示 >100%，尽管柱填充已被限制在 100%。漏斗数据请在上游按降序排好。",
  "demo.docsC.cFunVarMinFill": "Meter 传了 minFill={8}——即便某阶段为 0 也会画出 8% 细条以保持视觉连续性。",
  "demo.docsC.cFunVarReadout": "右列打印原始 stage.value 和四舍五入占比（文字不封顶 100%）。",
  "demo.docsC.cFunVarShareFirst": "宽度占比 = stage.value /（首阶段 value > 0 时取首阶段值，否则取 1）——预期逐级递减。",
  "demo.docsC.cFunWhen":
    "当需要展示同一初始流量队列的分阶段转化（提问 -> 规划 -> 搜索 -> 成文）时使用 FunnelChart。条形按各阶段相对第 0 阶段的比值绘制，而非相对上一阶段。",
  "demo.docsC.cGaugeBehDialStroke":
    '半圆表盘 svg viewBox="0 0 100 58"、半径 40、strokeWidth 6：底弧轨道 var(--line)，数值弧段 var(--accent-strong)。纯描边几何——无渐变填充或 ink-stamp。',
  "demo.docsC.cGaugeBehFigureAria":
    '无障碍标注放在 <figure role="img" aria-label={label}> 上（固定宽 w-56 = 224px、max-w-full 居中），内部 svg 不带独立 role/aria-label。下方标题显示 {label} 加可选 " · {unit}"，但 figure 的显式 aria-label 只有 label（需读屏读出单位时请把单位写进 label 字符串）。',
  "demo.docsC.cGaugeBehTicksPlusOne":
    "默认 ticks = 10 会画 ticks + 1 = 11 根刻度线，角度为 π - π*i/ticks（i 取 0..ticks 含两端）。传 ticks={0} 会除以零——务必传正整数。",
  "demo.docsC.cGaugeBehValuePercent":
    "v = clamp(0, 1, value)。中央可见读数为 Math.round(v*100)%，衬线 text-2xl font-bold tabular-nums——小数百分比四舍五入为整数。",
  "demo.docsC.cGaugeVarTicks": "圆弧刻度密度（默认 10，画出 ticks + 1 根刻度线）。请保持 >= 1。",
  "demo.docsC.cGaugeVarUnit": '可选单位/上下文说明，以 "label · unit" 形式追加到标题后。',
  "demo.docsC.cGaugeVarValue": "读数夹到 0..1，居中显示为 Math.round(v*100)% 百分比整数。",
  "demo.docsC.cGaugeWhen":
    "当需要展示单个有界 0–1 比率读数（配额占用、磁盘压力、完成率），且半圆仪表比纯数字更直观时使用 GaugeChart。适合两三个并排或小网格，不适合一次对比几十个指标。",
  "demo.docsC.cHeatBehContinuousMix":
    "色阶由 heatColor(v) 生成：把有限 v 夹到 [0, 1]（非有限值 -> 0），返回 color-mix(in oklab, var(--accent-strong) <四舍五入百分比>%, var(--surface-2))——从 surface-2 到 accent-strong 连续 101 档取整混色，不是 4 档离散色块。缺失单元格 values[ri]?.[ci] 按 0 处理。",
  "demo.docsC.cHeatBehOverflowX":
    "外层 div 带 overflow-x-auto 并在其上合并 className——宽矩阵在卡片内部横向滚动，不会撑宽 document.scrollWidth。",
  "demo.docsC.cHeatBehRawTitle":
    "每个格子是 size-5（20px）rounded-xs，原生 title 文本为 行 × 列: 原始 v*100 四舍五入后的百分数，用原始 v 计算——越界输入颜色虽被夹到 0% 或 100%，提示文字却可能显示 -20% 或 140%。请在上游把数值归一化到 0–1。",
  "demo.docsC.cHeatBehTableSemantics":
    '无障碍结构：<table> 内含 <caption className="sr-only">{label}</caption>、<thead> 列头 <th>、行头 <th scope="row">（右对齐等宽小字）。不要在外面再套 role="img"（会把表格单元格语义对读屏隐藏）。',
  "demo.docsC.cHeatVarMatrix": "rows 标签在 tbody th scope=row，columns 标签在 thead th。",
  "demo.docsC.cHeatVarTable":
    '原生 <table> 加 sr-only <caption>{label}</caption>，不是 role="img"——读屏器可按行列浏览。',
  "demo.docsC.cHeatVarValues":
    "values[rowIndex][colIndex] 预期在 0..1——组件只夹取颜色输入，不会按数据 min/max 自动归一化。",
  "demo.docsC.cHeatWhen":
    "当需要展示已归一化到 0–1 的行 × 列强度矩阵（星期 × 小时活跃度、类别 × 模型得分）时使用 HeatmapChart。与组内多数图形不同，它渲染语义化 HTML 表格。",
  "demo.docsC.cLineBehAutoLegend":
    '当 series.length > 1 时 LineChart 自带 <Legend className="mb-2"> 显示序列名——不要在上方再叠一个相同标签的外置 Legend（下方规范示例特意直接使用内置图例）。',
  "demo.docsC.cLineBehGeometry":
    '内部固定 <svg className="h-56 w-full" viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label={label}>：基线网格 y=98、自定义刻度 [8, 33, 58, 83]，折线描边 CHART_SERIES[si % 12]、strokeWidth=2 并带 vectorEffect="non-scaling-stroke"（拉伸时线宽仍为 2px）。',
  "demo.docsC.cLineBehHoverTooltip":
    "指针移动设置限制在 0..points-1 内的准星索引。有效索引处都会渲染准星竖线与序列圆点；只有 labels?.[hover] 非空时才出现提示卡片。注意 svg viewBox 高为 100，折线 y 坐标来自 yPct。",
  "demo.docsC.cLineBehLegendItems":
    "Legend 属性：{ items: readonly (string | LegendItem)[]; reversed?: boolean; className?: string }。字符串项转成 { label: string }。LegendItem（{ label; value?; hint?; color? }）只在其物理文件导出，不从主入口桶导出——不要从根入口 import type { LegendItem }。",
  "demo.docsC.cLineBehLegendReversed":
    'Legend 取色规则：显式 item.color 优先，否则用 CHART_SERIES[i % 12]；reversed 为 true 时取 CHART_SERIES[items.length - 1 - i]（反向索引没有取模——反向列表请保持 <= 12 项，否则取色可能越界 undefined）。渲染原生 <ul>/<li> 列表、aria-hidden 的 size-2.5 圆点；value（mono text-ink）与 hint（mono text-ink-3）在 !== undefined 时显示，label 截断。纵向列表传 className="flex-col items-start"（同 RadarChart）。',
  "demo.docsC.cLineBehScalePool":
    "makeChartScale(values, extra) 比例尺：过滤 Number.isFinite 数值并并入 extra，取 min/max 且 span = max - min || 1；yPct 上下各留 8% 余量（max -> 约 6.9，min -> 约 93.1），使峰谷不顶到 svg 边缘。",
  "demo.docsC.cLineBehXLabels":
    "svg 下方 HTML X 标签行：标签数 <= 8 时全部显示；超过 8 个时按步长 Math.ceil(labels.length / 8) 加最后一个索引抽样显示，并以空 <span> 占位保持等宽 flex 对齐。",
  "demo.docsC.cLineInherit":
    'LineChartProps（及本组其他图表 Props）都是不展开 HTMLAttributes 的封闭接口，也不透传 ref。若自定义图例/标题需要配套色值，CHART_SERIES 与 makeChartScale 助手确实从主入口 "." 导出。',
  "demo.docsC.cLinePropClassName": "合并到外层包装 <div> 上（不是 svg）——内部 svg 高度固定为 h-56（224px）。",
  "demo.docsC.cLinePropDomain":
    '可选附加数值，加入 makeChartScale(allSeriesValues, domain) 值域池。源码核实：只拓宽 min/max 计算范围——LineChart 并不会画参考线（属性注释里 "reference line" 的说法与实现不符）。若要画预算线请传一条常数序列。',
  "demo.docsC.cLinePropLabel":
    '必填无障碍标签，写入 <svg role="img"> 的 aria-label。不会在视觉上显示（组件不自带标题/说明）。',
  "demo.docsC.cLinePropLabels":
    "可选 X 刻度标签，同时驱动悬停提示：有效悬停时十字准星线与各序列圆点都会显示，但浮动文字框仅在 labels?.[hover] 非空时渲染。",
  "demo.docsC.cLinePropSeries":
    "必填命名序列列表。X 方向点数基准取 series[0]?.values.length（points），每条序列各自按该分母映射 X——请保持各序列长度一致，避免末端被压缩或悬出。",
  "demo.docsC.cLineVarDomain": "加入 min/max 值域计算池的额外数值（用于预留余量）——不会绘制参考线。",
  "demo.docsC.cLineVarLabels": "绘制在图形下方的 X 轴标签；只有 labels[hoverIndex] 非空时悬停才出现文字提示框。",
  "demo.docsC.cLineVarLegend":
    'series.length > 1 时在 svg 上方内置 <Legend className="mb-2">；独立 Legend 也可从主入口 "." 导入。',
  "demo.docsC.cLineVarSeries": "一条或多条 { name, values } 序列，按 CHART_SERIES 顺序着色（12 个色槽取模循环）。",
  "demo.docsC.cLineWhen":
    '当需要展示有序类别（时间序列、延迟分位、比率）上的连续趋势时使用 LineChart。它渲染带无障碍标签的 SVG 折线图，并在多序列时自动渲染 Legend。本页同时是 Legend 的规范归属页（DEMO_COMPONENTS 为 ["Legend", "LineChart"]）。',
  "demo.docsC.cRadarBehAxisFooter":
    '下方带顶边细线的等宽小字行打印 axes.join(" · ")——长维度列表作为一整行文本排布而非分散标签。className 合并在最外层 flex 容器上。',
  "demo.docsC.cRadarBehClampAndRings":
    "数值夹取：每个点以 (50, 50) 为中心、半径 r = 42 并按 Math.max(0, Math.min(1, v)) 计算——越界值不会飞出最外圈多边形。参考网格环位于 0.25、0.5、0.75、1。",
  "demo.docsC.cRadarBehClockwiseOrder":
    "第 i 根辐条角度从 -Math.PI/2 起按 (2π / axes.length) 顺时针递增——所有序列 values 数组必须严格按同一 axes 顺序对齐。",
  "demo.docsC.cRadarBehFillAndTitle":
    '多边形描边 CHART_SERIES[si]（宽 1.5），填充 fillOpacity="0.18" 并带原生 <title>{s.name}</title>（悬停在色块上显示序列名；顶点无数值提示）。',
  "demo.docsC.cRadarBehSquareSvg":
    'SVG 固定为正方形 h-56 w-56 max-w-full shrink-0（224×224px），使用默认 aspect meet（无 preserveAspectRatio="none"）——外环保持正圆/正多边形不被拉成椭圆。外层为横向 flex，Legend 排在旁边。',
  "demo.docsC.cRadarVarAxes": "每个名称一根辐条（从正上方 -π/2 起顺时针排列）。",
  "demo.docsC.cRadarVarLegend":
    '图表旁始终渲染纵向 <Legend className="flex-col items-start">（即使只有 1 个序列也显示）。',
  "demo.docsC.cRadarVarSeries": "各序列 values 顺序与 axes 一一对应并由调用方归一化到 0–1（渲染器也会再夹取）。",
  "demo.docsC.cRadarWhen":
    "当需要在 3 个以上归一化到 0–1 的命名维度上对比少量模型/对象画像时使用 RadarChart。它由正方形 SVG 雷达图加始终显示的纵向 Legend 与维度摘要组成。",
  "demo.docsC.cRelAccuracy": "带目标刻度线与一位小数读数的固定 0–1 轨道指标条。",
  "demo.docsC.cRelBarChart": "0..max 比例尺上的分组柱状图，每根柱带原生 title 读数。",
  "demo.docsC.cRelBarList": "按列表最大权重归一化的水平条形列表，支持自定义 valueLabel。",
  "demo.docsC.cRelCandlestick": "琥珀金色实心对空心纸面的 OHLC 金融蜡烛图。",
  "demo.docsC.cRelComposed": "柱状与折线叠加在同一 y 轴比例尺上的组合图（适合同量纲序列）。",
  "demo.docsC.cRelDonut": "表达局部占整体比例的小型环形图。",
  "demo.docsC.cRelFunnel": "按首阶段占比绘制的分阶段漏斗条形图。",
  "demo.docsC.cRelGauge": "带确定性弧刻度的半圆 0–1 百分比仪表盘。",
  "demo.docsC.cRelHeatmap": "基于原生 table 语义、调用方归一化 0–1 色阶的矩阵热力表。",
  "demo.docsC.cRelLineChart": "带十字准星悬停与多序列自动 Legend 的折线图。",
  "demo.docsC.cRelRadar": "带纵向 Legend 的 0–1 归一化多轴雷达对比图。",
  "demo.docsC.cRelRangeLine": "股票与天气趋势视图内部使用的区间/面积折线原语。",
  "demo.docsC.cRelResultsAnswers": "结果答案层路由，StockAnswer（ArrowUpRight/DownRight 与中文红涨配色）归属此页。",
  "demo.docsC.cRelSankey": "左右两列节点间按共享流量预算绘制的流向图。",
  "demo.docsC.cRelScatter": "x/y 独立极值缩放且保持圆点不被拉伸的散点图。",
  "demo.docsC.cRelSparkline": "涵盖 line、area、bars 三种微型趋势的 Sparkline 规范路由。",
  "demo.docsC.cRelStockTicker": "带 TrendingUp/Down 图标的紧凑股票代码/价格/涨跌条。",
  "demo.docsC.cRelTracker": "使用同一连续热度色阶、按周列排布的活动追踪格。",
  "demo.docsC.cRelTreemap": "一维横向权重占比条。",
  "demo.docsC.cSankeyBehFixedNodeGaps":
    "垂直流量预算为 H - 10 = 90 单位（H = 100）。每个节点堆叠后游标前进 height + 3——3 单位的间隙是固定值，不按总量缩放。节点较多时（例如 20 个源节点，间隙 60 单位加流量 90 单位），堆叠会超出 100 的 viewBox 底边并被默认裁切。",
  "demo.docsC.cSankeyBehNodeLabels":
    '文字标签为 SVG <text> fontSize 4.5、fill var(--ink)：源标签 textAnchor="end" 放在左节点条左侧，目标标签在右节点条右侧。SVG 文本不自动省略截断——节点名请保持简短。除原生 <title> 外无图例或悬浮提示组件。',
  "demo.docsC.cSankeyBehRibbonsAndOrder":
    '节点高度 = 关联流量和（源看出向、目标看入向）/ total * 90。流带厚度 h = (value / total) * 90，按 flows 顺序在每个源/目标上叠放，用三次贝塞尔带绘制，取色 CHART_SERIES[colorIdx++ % 12]、fillOpacity="0.35"，并带 <title> "from → to: value"。节点竖条宽 2.5、fill var(--accent-strong)。',
  "demo.docsC.cSankeyBehSvgClassAspect":
    'svg 类名为 cn("h-72 w-full", className)（默认 h-72 = 288px，className 合并到 SVG 上覆盖），带 role="img" aria-label={label}，使用默认 aspect meet（无 preserveAspectRatio="none"）——宽容器两侧会留白。',
  "demo.docsC.cSankeyBehTotalIncludesUnknown":
    "total =（所有 flows 的 value 之和）|| 1——在查找端点之前计算。代码遇到未知端点会跳过（if (!l || !r) return null），但其数值已经加大了 total，使所有合法节点与流带都按比例变细。务必保证每个 flow.from 都在 sources 中、flow.to 都在 targets 中。",
  "demo.docsC.cSankeyVarFlows":
    "flows 形如 Array<{ from: string; to: string; value: number }>——流带按 flows 数组顺序叠放绘制。",
  "demo.docsC.cSankeyVarNodes":
    "sources（左侧有序节点）与 targets（右侧有序节点）是两个独立字符串数组；flow 的 from/to 必须与其中字符串完全一致。",
  "demo.docsC.cSankeyVarUnknown": "端点名称未知的 flow 在画面上被跳过，但仍计入总流量分母——请先校验端点名称。",
  "demo.docsC.cSankeyWhen":
    "当需要表达简单的两列流量分配（左侧来源到右侧去向）时使用 SankeyChart。它是固定的两列流向图，不是多列分层 DAG 布局。",
  "demo.docsC.cScatBehAspectMeet":
    '使用默认 preserveAspectRatio（meet）——不同于 Line/Bar 设置 "none"——因此无论容器宽高比如何圆点都保持正圆，宽容器内 viewBox 两侧会留白。',
  "demo.docsC.cScatBehCaptionsLegend":
    "仅当 series.length > 1 时自动显示 Legend（单序列但需分组图例时请自行放 Legend）。xLabel 或 yLabel 任一非空时，下方说明行左侧显示 yLabel、右侧显示 xLabel。",
  "demo.docsC.cScatBehClassOnSvg":
    '精确合并：svg 类名为 cn("h-56 w-full", svgClassName)，外层包装固定为 <div className="min-w-0">（ScatterChart 把自身 className 传作 svgClassName）。要改高度直接传 className="h-80"。',
  "demo.docsC.cScatBehDotsAndTitles":
    '标记为 r=1.6、fillOpacity=0.85 的圆点，带 <title> "<序列>[ · <点名>]: (<x>, <y>)"（无 name 时省略括号段）。坐标轴线位于 x=2 与 y=94（var(--line)）——无数字刻度也无悬停十字框。',
  "demo.docsC.cScatBehEqualValuesEdge":
    "退化值域边界：若所有 x 值相等，xSpan 回退为 1 且 x - xMin = 0，所有点都落在 x = 4（最左缘）；所有 y 值相等时全部点落在 y = 94（最下缘）而非垂直居中。需要居中时请在输入层做偏移或补充基准点。",
  "demo.docsC.cScatBehIndependentAxes":
    "跨全部序列点的独立极值缩放：xMin..xMax 映射到 4..96（span = max-min || 1），yMin..yMax 映射到 94..6（越大越靠上）。既不是固定 0..1，x 与 y 也不共用同一 span。",
  "demo.docsC.cScatVarAxisLabels":
    "可选绘制在图形下方的 HTML 坐标说明（yLabel 左、xLabel 右）——坐标轴上不绘制数字刻度。",
  "demo.docsC.cScatVarClassName": "与其他图表不同，className 作为 svgClassName 合并在 SVG 上——可用它覆盖 h-56 高度。",
  "demo.docsC.cScatVarPoints":
    "series 形如 { name, points: Array<{ x, y, name? }> }；圆点原生 title 显示序列名、可选 point.name 与原始 (x, y)。",
  "demo.docsC.cScatWhen":
    "当需要展示两个不同量纲/尺度的二维关系（价格对得分、PCA-1 对 PCA-2、规模对延迟）时使用 ScatterChart。数据点按观测数据各自的 x、y 极值独立缩放。",
  "demo.docsC.cStockBehColorsFixed":
    '涨跌文字颜色在所有语言下固定为上涨 text-ok、下跌 text-danger——StockTicker 不采用 StockAnswer 的中文红涨规则（redUp = locale.startsWith("zh")）。代码为 font-medium text-ink；整行 font-mono text-xs。',
  "demo.docsC.cStockBehFractionalChange":
    '涨跌幅公式：up = row.change >= 0；文字 = (up ? "+" : "") 加上 (change*100).toFixed(2) 再加 "%"。即 0.0124 -> "+1.24%"，0 -> "+0.00%"，-0.0082 -> "-0.82%"（负号来自 toFixed 本身）。对比 StockAnswer：它使用的 change_percent 已是百分点，不再乘 100。',
  "demo.docsC.cStockBehIconsTrending":
    "源码核实的图标：StockTicker 从 lucide-react 引入 TrendingUp / TrendingDown（size-3、aria-hidden）——不是 ArrowUpRight/ArrowDownRight（AGENTS.md 里关于 Stock 箭头的说明对应的是 StockAnswer，后者确实在 StockAnswer.tsx 用 ArrowUpRight/ArrowDownRight）。若替换图标请注意这一区分。",
  "demo.docsC.cStockBehPriceUnformatted":
    '价格在 tabular-nums text-ink-2 中原样输出 {row.price}——88.0 显示为 "88"（不是 "88.00"），也不加货币前缀。由于 TickerRow 的 price 类型为 number，需要固定小数位时请在上游四舍五入数值。',
  "demo.docsC.cStockBehTableRoleOnly":
    '两种布局外层都带 role="table" aria-label={label}，但内部行/列只是普通 span/div，没有 role="row" 或 role="cell"——属于不完整的表格 ARIA。label 请写成概括这组行情的无障碍说明，不要依赖完整表格网格导航。',
  "demo.docsC.cStockBehUniqueSymbols":
    '行 React key 取 row.symbol——rows 中 symbol 重复会触发重复 key 警告。非 stacked 布局为 flex flex-wrap items-center gap-x-5 gap-y-1.5；stacked 布局为 divide-y divide-line/60，每行 flex items-center justify-between py-1.5。className 合并到外层 role="table" div 上。',
  "demo.docsC.cStockVarChange": "change 是小数比率（0.0124 表示 +1.24%）——不是已经乘过 100 的百分点。",
  "demo.docsC.cStockVarPrice": "price 原样按 {row.price} 输出——不带货币符号、千分位或小数位补零。",
  "demo.docsC.cStockVarStacked": "false（默认）：横向可换行条带；true：纵向 divide-y 分隔行。",
  "demo.docsC.cStockWhen":
    "当需要紧凑展示股票代码、最新价与涨跌幅的小条或纵向列表（自选股条、行情摘要栏）时使用 StockTicker。带走势图与周期切换的完整股票卡片请用 StockAnswer（位于 results/answers）。",
  "demo.docsC.cTrackBehContinuousHeat":
    '格子颜色：v > 0 用 heatColor(v)（从 surface-2 到 accent-strong 的连续 oklab 混色按整数百分比取整——最多 101 级而非 4 档离散色）；v <= 0 用 CHART_HEAT[0] = var(--surface-2)。原生 title 在 v > 0 时为 Math.round(v*100)%（用原始 v），v <= 0 时为 "—"。',
  "demo.docsC.cTrackBehGridFlowCol":
    "布局：grid grid-flow-col grid-rows-7 gap-[3px]——每列 7 行（一列即一周 7 天），列按 grid-flow-col 依时间向后排列。每格 size-3 rounded-xs（12×12px），间距 3px。",
  "demo.docsC.cTrackBehHardcodedWeekdayLetters":
    '头部补零细节：在副本数组上用 unshift(0) 从前面补 0 直到 length % 7 === 0，让最后一格落在周列底部——Tracker 从不计算首日真实星期几。showWeekdays 为 true 时表头写死 ["M","T","W","T","F","S","S"] 字符串（不走 i18n 目录，永远是拉丁首字母）。',
  "demo.docsC.cTrackBehSingleImgRole":
    '外层容器是 <div aria-label={label} role="img">——每个格子只带原生 title（鼠标悬停用），不带 aria-label 或独立 role，因此读屏只听到由 label 命名的一张图片。请为读屏用户提供文字摘要。',
  "demo.docsC.cTrackVarHeadPad": "在数组开头补 0 直到格子数是 7 的倍数——输入从旧到新排列，组件不做日期计算。",
  "demo.docsC.cTrackVarValues": "按时间从旧到新排列的 0–1 格子；0 表示无活动（显示 surface-2）。",
  "demo.docsC.cTrackVarWeekdays": "7 行网格上方可选的 7 个拉丁字母表头（默认关闭）。",
  "demo.docsC.cTrackWhen":
    "当需要用 0–1 强度色阶展示按天排布的活跃度/贡献网格（构建活跃、连续打卡、每日用量）时使用 Tracker。与 HeatmapChart 共用连续琥珀热度色阶。",
  "demo.docsC.cTreeBehGapsAndNegatives":
    "权重除以 total 前不做夹取——负值会产生负的 CSS width 百分比（非法被忽略）与负占比文字。请在上游过滤或把权重下限设为 0。",
  "demo.docsC.cTreeBehHeightClass":
    '外层容器类含 h-40（160px）、w-full、overflow-hidden、rounded-card bg-surface-2 p-1 及 role="img" aria-label={label}。className 合并在此外层条上（因此 className="h-48" 可经 cn 覆盖高度）。',
  "demo.docsC.cTreeBehStripWidths":
    "布局是 flex 单行 gap-1 排列、每块内联 style width = (value / total) * 100%，total = sum(value) || 1。由于存在 gap-1 间隙与 flex-shrink 压缩，实际像素宽度会略小于纯百分比——视觉比例正确而非像素级严格切分。",
  "demo.docsC.cTreeBehTileContrast":
    '每块为 bg-surface 纸面，顶部 h-2 色条用 CHART_SERIES[i % 12]，下方是实色 text-ink 标签和等宽占比——刻意避免在任意饱和色块上放白字/反色字，保证 dark/black 主题下文字同样清晰达标。原生 title 为 "name: value"。',
  "demo.docsC.cTreeVarShare": "每个标签下方显示四舍五入的 Math.round((value/total)*100)% 占比。",
  "demo.docsC.cTreeVarStrip": "每个节点在单行 flex 中获得 width = (value / total) * 100%——只有一层，不嵌套矩形。",
  "demo.docsC.cTreeVarSwatch": "颜色只以每块顶部 h-2 色条出现，文字放在实色 bg-surface 纸面上。",
  "demo.docsC.cTreeWhen":
    "当需要快速查看类别权重的一维比例分布（预算占比、流量构成）时使用 TreemapChart。注意：虽然名字叫 Treemap，它实际是单条横向一维权重条，不是二维 squarify 矩形树图布局。",
  "demo.docsC.calcExFramedTitle": "宿主卡片内 framed={false} 的 CalculatorAnswer",
  "demo.docsC.calcExFramedWhy":
    "把不带外壳的计算器主体放进宿主描边内边距容器中，展示 framed={false} 如何避免双圈外框。结果由安全解析器根据 expr 实时计算（不读 calc.value 当结果）。",
  "demo.docsC.chassisBehClassOnMain":
    '精确层级：外层固定为 "flex min-h-dvh flex-col bg-bg text-ink"（永不接收 className），<main> 得到 cn("min-w-0 flex-1", className)。跳转链接平时 sr-only，聚焦后变为 fixed left-3 top-3 z-100 琥珀胶囊。',
  "demo.docsC.chassisBehFooterRules":
    "页脚主体优先级：自定义 footer 通过 children 替换 Footer 内版权 <p>；footerCopyright={null} 且 footer 为空时连 <Footer> 元素一起移除。fullBleed 下不渲染 PageNavDock 浮动胶囊。",
  "demo.docsC.chassisBehHeaderFalseMenu":
    "源码边界情况：同时传 header={false} 与 menu 时，两个分支都不会渲染汉堡触发器（内置 NavBar 分支被跳过，自定义头部下方触发条也被 false 跳过），而内部 menuOpen 状态仍存在——这种组合下必须由宿主自定义头部自己提供触发器（或省略 menu）。",
  "demo.docsC.chassisBehNoNestedExamples":
    "本页刻意不在 Examples 区再挂载额外的 AppShell 示例：外层 Playground 页面本身已经运行在 AppShell 内（带吸顶 SiteNav、地标与 PageNavDock），嵌套挂载 AppShell 会产生重复的 main-content 地标、固定铬件和移动抽屉。上方 API 与行为说明已完整给出全部属性契约。",
  "demo.docsC.chassisBehSheetDismiss":
    "移动面板行为：useScrollLock(menuOpen) 锁 body 滚动；useOverlayLayer 接管 Escape（escapeEnabled=true、trapFocus=false，只关最顶层）；hashchange 监听在导航时自动关闭；遮罩用 SCRIM 片段（暖色 --scrim-modal 薄纱）并在自身 mousedown 时关闭；内层 <nav> 用 GLASS_STRONG 加 animate-glass-in/out（150ms useExitPresence，退出时 inert）与 max-h calc(100dvh - 3.5rem - safe-area)，正文内部 overflow-y-auto。",
  "demo.docsC.chassisBehThreeIntents":
    '本页三种布局意图都由现有原语组合、无平行布局 API：(1) Editorial——PageFrame width="reading" + 末端目录栏 + mainClassName max-w-[72ch]（4px 网格侧栏，不强凑 61.8/38.2）；(2) Showcase——HERO 宣言带（min-h-[var(--band-phi)]）+ GRID_PHI（lg 按 var(--phi-fr) 分两列）配保持比例的 aspect-phi 图稿；(3) Instrument——全轨道视口/媒体舞台放在 MONITOR_WELL 上配 aspect-video，绝不用 HERO 或 GRID_PHI。',
  "demo.docsC.chassisInherit":
    "AppShellProps 不继承 HTMLAttributes，也不接受 ref——请在子元素上或通过 mainId/className 传递标识。",
  "demo.docsC.chassisMatFragNote":
    "GLASS_STRONG 与 SCRIM 从 @hezhijie0327/zjdesign/styles 导出并由 AppShell.tsx 直接引入。",
  "demo.docsC.chassisMatIntents":
    "意图片段 HERO、GRID_PHI、MONITOR_WELL 来自 ./styles，出现在下方 ChassisDemo 场景中而非 AppShell.tsx 引入——AppShell 自身只引入 GLASS_STRONG 和 SCRIM（见上方片段标签）。",
  "demo.docsC.chassisMatNav":
    "移动 <nav> 面板组合 GLASS_STRONG（92% glass-optics 强玻璃）与 border-x-0 border-t-0，使其在顶栏下方无缝衔接。",
  "demo.docsC.chassisMatScrim":
    "移动面板遮罩使用 SCRIM（bg-scrim-modal backdrop-blur-scrim——随 light/dark/black 变化的暖色半透明薄纱，区别于灯箱固定黑 --scrim）。",
  "demo.docsC.chassisMatSummary":
    "AppShell 是中性的页面底色骨架（bg-bg text-ink）——材质选择属于它的头部（NavBar 玻璃）、移动导航面板（强玻璃加暖色薄纱）与内容插槽，而不是给整个应用铺一层全局玻璃。",
  "demo.docsC.chassisPropActions":
    "内置 NavBar 右侧操作插槽（主题/语言切换、用户菜单）。设置 menu 时外壳会在该操作区追加自己的汉堡 IconButton。自定义/无头部时忽略。",
  "demo.docsC.chassisPropBackToTopLabel":
    '设置内置 PageNavDock 的回顶按钮标签：字符串覆盖 t("misc.backToTop")，true 使用默认文案；未设置 pageNav 时传 false 可关闭整个导航 Dock。',
  "demo.docsC.chassisPropBrand": "内置 NavBar 的左侧品牌区（如 <Wordmark />）。当 header 为 false 或自定义节点时忽略。",
  "demo.docsC.chassisPropCenter":
    "传给内置 NavBar center 属性的中间插槽（默认经 centerClass 在 md 以下隐藏）。自定义/无头部时忽略。",
  "demo.docsC.chassisPropCenterClass":
    '转发给 NavBar centerClass 的可见性类（省略时 NavBar 自身默认 "hidden md:block" 生效——AppShell 本身不给 centerClass 默认值）。',
  "demo.docsC.chassisPropChildren":
    "渲染在 <main id={mainId} tabIndex={-1}> 内的页面主体内容。必填——也是 AppShell 唯一的必填属性。",
  "demo.docsC.chassisPropClassName":
    '通过 cn() 合并到 <main>（"min-w-0 flex-1" + className）上——不是外层 flex min-h-dvh 容器（外层类固定且不可定制）。',
  "demo.docsC.chassisPropFooter":
    "族 <Footer> 内部的自定义主体（渲染为 <Footer copyright={footerCopyright ?? undefined}>{footer}</Footer>）。只要 footer 非空，即使 footerCopyright 为 null 也仍会渲染 Footer。",
  "demo.docsC.chassisPropFooterCopyright":
    '精确规则：当且仅当 !fullBleed && (footer != null || footerCopyright !== null) 时渲染 Footer。默认 undefined -> 使用 Footer 默认 "Zhijie Online"；footerCopyright={null} 且不传 footer -> 完全不渲染 <Footer>。',
  "demo.docsC.chassisPropFullBleed":
    "占满视口画布模式：fullBleed={true} 隐藏页脚与 PageNavDock 浮动胶囊；头部、加载条与跳转链接仍照常渲染。",
  "demo.docsC.chassisPropPageNav":
    "统一悬浮导航胶囊（目录 + 一键到顶/到底收进一个玻璃 Dock，分割线上下各 8px 间距）：非 fullBleed 外壳默认开启；传 false 隐藏，或传 PageNavDockProps 对象定制（默认 autoHide=true、idleMs=2500——闲置自动淡出避免遮挡截图，任意滚动立即唤醒，悬停/聚焦/浮层打开时常亮）。桌面端右侧目录轨展开时 Dock 隐去目录按钮、由目录轨标题栏右侧的按钮收起侧栏；侧栏收起后 Dock 目录按钮恢复显示并点击直接还原目录轨；lg 以下或无侧栏页面点目录按钮弹出目录浮层。",
  "demo.docsC.chassisPropHeader":
    "三态属性：undefined/null 渲染内置 NavBar；false 不渲染头部（且即使设置了 menu 也不渲染移动汉堡条）；ReactNode 渲染自定义头部。",
  "demo.docsC.chassisPropLoading": "为 true 时在顶部渲染不定进度 <ProgressBar />（默认 false）。",
  "demo.docsC.chassisPropMainId":
    '<main> 的 id 以及跳转链接 href={"#" + mainId} 的目标，默认 "main-content"。页面内已有同名 id 时可覆盖。',
  "demo.docsC.chassisPropMenu":
    "移动导航树内容。非空时外壳渲染汉堡触发器与面板并管理开关状态；放入点击后会跳转的链接（hashchange 会触发关闭）。",
  "demo.docsC.chassisPropMenuLabel":
    '用于汉堡 aria-label、面板 <nav> aria-label 以及面板标题行文字；默认取 menuLabel ?? t("nav.mobileNav")。',
  "demo.docsC.chassisPropSkipLabel":
    '跳到正文链接开关：true -> t("misc.skipToContent")；非空字符串 -> 该文案；省略/false/"" -> 不渲染跳转链接（默认关闭，需显式开启）。',
  "demo.docsC.chassisVarChromeLabels":
    "skipLabel 接受 true（用包内 i18n 文案）或自定义字符串（省略/false 不渲染）；backToTopLabel 设置或关闭 Dock 的回顶标签；pageNav 控制统一导航 Dock 的开关与配置。footerCopyright 在未传 footer 主体时控制版权横带。",
  "demo.docsC.chassisVarFullBleed":
    "fullBleed=true（默认 false）隐藏 Footer 与 PageNavDock，适合占满视口的工具画布；头部、加载条与跳转链接仍保留。",
  "demo.docsC.chassisVarHeader":
    "header 省略或为 null -> 用 brand/center/centerClass/actions 渲染内置 NavBar；header={false} -> 完全不渲染头部；传自定义节点 -> 渲染它（若同时设置了 menu，还会在其下方渲染一条 lg:hidden 的移动触发条）。",
  "demo.docsC.chassisVarMenu":
    "当 menu 非空时，外壳内部管理 menuOpen 并渲染 lg:hidden 汉堡按钮与玻璃移动导航面板（z-40 低于 NavBar 的 z-50），带滚动锁与 hashchange 自动关闭。",
  "demo.docsC.chassisWhen":
    "在族应用页面根部挂载一次 AppShell。它负责 min-h-dvh flex 纵列、跳转正文链接（需显式开启）、头部（内置 NavBar/自定义/无头部）、由 menu 驱动的移动导航面板、顶部加载条、<main> 地标、Footer 与统一 PageNavDock 导航胶囊。组件页面通常在它内部组合 PageFrame；本页展示三种认可布局意图（Editorial、Showcase、Instrument）。",
  "demo.docsC.chatAttachBehSummary":
    'Playground 中使用的 ChatAttachments 接收 { items; onRemove?; density?: "message" | "composer"（默认 "message"）; className? }（类型从 /chat 导出），items 为空返回 null。composer 密度为紧凑胶囊条；message 密度把图片集中排前面（1 张单栏 aspect-phi、多张两列 aspect-square），非图片随后整行排列。删除按钮先 event.stopPropagation() 再以原数组下标回调 onRemove(item, index)——即使 message 布局把图片重排在前，下标仍是原始位置。ChatAttachment 必填 type（image/video/audio/file）和 name，其余 src/url/thumbnail/meta/onClick/status/progress/error 可选。其规范令牌在 ai/chat-spine 路由，不在本页 DEMO_COMPONENTS。',
  "demo.docsC.chatHeaderBehCanonicalHome":
    "本页 Playground 中的 ChatHeader 来自 /chat（导出 ChatHeaderProps 接口）：属性 { title?, subtitle?, status?, avatar?, icon?, actions?, trailing?, className? } 全可选。渲染 <header>（PANEL_HEADER 改为 bg-bg py-3）：左侧 avatar ?? icon（avatar 优先）；中间 h2 截断标题（非空时）及 subtitle/status 行；右侧仅当 actions 或 trailing 非空时按 {actions}{trailing} 顺序渲染。它在 DEMO_COMPONENTS 的规范令牌为 ai/chat-bits 上的 chat:ChatHeader（与 LoadingDots 同页）——覆盖归属不要改动。",
  "demo.docsC.chatPMatBubble":
    "BUBBLE 基础加 BUBBLE_NEUTRAL/BUBBLE_ACCENT/BUBBLE_PAPER 色调类以及非中性色调上的 START/END 缺角类——纯平面气泡，阅读文字背后不用玻璃。",
  "demo.docsC.chatPMatFragNote":
    "列出的全部片段（SEND_BTN_STOP 与六个 BUBBLE* 常量）均在 src/styles/fragments.ts 核实——分别由本页 SendButton.tsx 与 Bubble.tsx 使用。",
  "demo.docsC.chatPMatInk":
    "启用分裂胶囊使用 CSS 类 ink-stamp 配 bg-accent-strong text-accent-contrast（属于 optics.css 工具类而非 JS fragment 常量，因此不放进 fragment 标签列表）。禁用态用 bg-surface-2 text-ink-2。",
  "demo.docsC.chatPMatStop":
    "SEND_BTN_STOP 为深墨底色、回弹缓动按压缩放的紧凑按钮皮肤，SendButton 的 busy 停止分支直接使用（加 rounded-full 外层覆盖成印章形状）。",
  "demo.docsC.chatPMatSummary":
    "会话原语使用纸面/表面消息皮肤与墨/琥珀动作印章：SendButton 启用分裂胶囊是琥珀 ink-stamp，停止按钮默认深墨实心 SEND_BTN_STOP（或可选危险红）；ComposerShell 外框为 plain bg-surface 纸面。",
  "demo.docsC.chatPVarBubble": "placement start/end 在 accent/paper 上决定缺角侧，但在 neutral 上只决定 ml-auto 边距。",
  "demo.docsC.chatPVarHeader":
    "本页演示的 ChatHeader 其规范 DEMO_COMPONENTS 令牌位于 ai/chat-bits（与 LoadingDots 一起）。",
  "demo.docsC.chatPVarSend":
    "busy 时切换为方形停止印章；split=true 画发送加下拉箭头分裂胶囊；split=false 画圆形发送 IconButton。",
  "demo.docsC.chatPVarShell": "带 focus-within 聚焦环的外层卡片框；是否传 onSubmit 决定渲染 <form> 还是 <div>。",
  "demo.docsC.chatPWhen":
    "用这些 ./chat 构建块组合产品无关的会话界面：ComposerShell 负责编辑器与工具/动作条的外框（可选包成 form），SendButton 负责发送/停止/分裂胶囊按钮，Bubble 负责消息气泡。本页是 Bubble、ComposerShell、SendButton 三个令牌的规范归属。下方 API 记录 ComposerShell；行为说明覆盖 SendButton、Bubble 以及 Playground 中相邻的 ChatHeader/ChatAttachments。",
  "demo.docsC.chipBehCapChip":
    'CapChip({ expanded, hidden, onToggle, title?, className? })：hidden <= 0（0 和负数）时返回 null。底层 <Button variant="bare"> 类名为 className ?? CAP_CHIP_CLASS——传了 className 会整体替换 CAP_CHIP_CLASS（如需修改请从主入口导入 CAP_CHIP_CLASS 后自行 cn 组合）。收起显示字面 "+{hidden}"，展开显示随 RTL 翻转的 ChevronLeft + t("misc.collapse")。无 labels、无 aria-controls；可搭配 useCapExpand(total, cap) -> { expanded, toggle, hidden }。',
  "demo.docsC.chipBehCapMore":
    'CapMoreButton({ expanded, hidden, onToggle, labels?, title?, className? })：同样在 hidden <= 0 返回 null，但 className 经 cn(CHIP_OUTLINE_SM, CHIP_OUTLINE_SM_IDLE, className) 合并——与 CapChip 的 className 规则正好相反！文案纯文字（无图标、不插数量）：展开 -> labels?.showLess ?? t("ai.decision.showLess")，收起 -> labels?.showMore ?? t("ai.decision.showMore")——即使传 labels={{}} 每个键也独立回退。',
  "demo.docsC.chipBehClickToCopyGone":
    'ClickToCopy 已从包中移除（src/ 中不存在该组件、类型或导出；旧的 div[role=button] 封装已废弃）。可复制的值请用可选中文字加 CopyButton，胶囊式复制动作则用 CopyButton variant="pill"。CopyButtonProps 是按 variant 判别的联合类型：icon 分支（variant?: "icon"，禁传 icon/text）与 pill 分支（必填 variant: "pill"，可传 icon?/text?）。',
  "demo.docsC.chipBehCopyContract":
    'CopyButton 共享属性：value: CopyValue = string | (() => string | Promise<string>)（必填，按 typeof value === "function" ? await value() : value 取值），label?（默认 t("copy.idle")）、copiedLabel?、toastText?（默认 t("copy.copied")）。写入走 navigator.clipboard.writeText，无 execCommand 兜底，需安全上下文（HTTPS/localhost）。取值函数或剪贴板异常会被捕获并视为失败（不向调用方抛出）。',
  "demo.docsC.chipBehCopyFeedback":
    'feedback?: "swap" | "toast" 默认 "swap"，feedbackMs = 1600ms：成功时图标 Copy -> Check 持续 feedbackMs，仅当设置 copiedLabel 时文字/无障碍标签才一并替换（否则胶囊文字保持 text ?? label）。feedback="toast" 给 useCopy 传 0ms（图标仅极短闪一下勾），并推 toast(resolvedToast, "ok")——需全局挂载 <Toaster /> 才可见。无论哪种模式失败都会推 toast(t("copy.failed"), "danger") 且不置 copied。icon 分支固定渲染 IconButton 默认 ghost 皮肤（variant 被 CopyButton 自身占用）。',
  "demo.docsC.chipBehNoSharedApi":
    "本页不设统一 API 表的原因：CopyButton 判别联合、CapChip/CapMoreButton 的 5–6 个属性与 Snippet 的 9 个属性几乎不共享同名同义参数（连两个上限控件的 className 都是替换与合并相反行为）。每个组件的精确契约已在上方分条列出，并在下方分别链接到规范路由。",
  "demo.docsC.chipBehSnippetClampAndSpace":
    'Snippet 默认值：previewPx = 46（私有常量 SNIPPET_PREVIEW_PX，不导出）、textClass = "text-sm leading-relaxed text-ink-2"、clampLines = 2、reserveSpace = true、chipToggle = false。空闲态 CSS：clampLines===2 用 "line-clamp-2 min-h-[3.25em]"（此时 previewPx 不作 CSS minHeight）；clampLines!==2 查表 {1,3,4}（不支持值回退 line-clamp-2）并加内联 minHeight = previewPx。通过 scrollHeight > clientHeight + 1 加 ResizeObserver 测量溢出（未判空——环境必须提供 ResizeObserver）。按钮行仅当 reserveSpace || overflow 时渲染：默认预留 min-h-6（24px）即使无溢出也占位（内部按钮仍只在溢出时出现）；reserveSpace={false} 只在溢出时渲染该行（适合紧凑单行列表）。点击时文案立即翻转；展开在双 rAF 后解除 line-clamp 并过渡到 scrollHeight，transitionend 后清除 maxHeight。contentHtml/previewPx/clampLines 任一变化都会在 layoutEffect 重置回收起未展开态。',
  "demo.docsC.chipBehSnippetSecurity":
    '安全边界：Snippet 通过 <p dir="auto" dangerouslySetInnerHTML={{ __html: contentHtml }}> 渲染，内部完全不做消毒或转义。它预期接收构建管线已消毒的行内 HTML（源码有 Biome 豁免注释）。直接传未消毒的用户 HTML 会造成 XSS——请在上游消毒或先把纯文本转义。',
  "demo.docsC.chipExCopyTitle": "CopyButton 胶囊的替换反馈与 Toast 反馈",
  "demo.docsC.chipExCopyWhy":
    '对比 feedback="swap" 配显式 copiedLabel（可见文字在 1600ms 内变化）与 feedback="toast" 配异步取值函数及自定义 toastText。',
  "demo.docsC.chipMatChipOutline":
    'CapChip（经 CAP_CHIP_CLASS = cn(CHIP_OUTLINE_SM, CHIP_OUTLINE_SM_IDLE, "mt-2 ms-1 px-2 hover:text-ink")）与 CapMoreButton 都以 CHIP_OUTLINE_SM + CHIP_OUTLINE_SM_IDLE 为基础。',
  "demo.docsC.chipMatFragNote":
    '以上五个 fragment 都从 @hezhijie0327/zjdesign/styles 导出。CAP_CHIP_CLASS 从主入口 "."（CapChip.tsx）导出，不在 fragments.ts。',
  "demo.docsC.chipMatPill":
    'CopyButton 胶囊形态 = 在 OUTLINE_PILL（rounded-full border-line bg-surface）上叠加 Button variant="bare" 并覆盖 h-9 px-3 py-0，成功时加 border-ok text-ok。绝不带 ink-stamp。',
  "demo.docsC.chipMatSnippetToggle":
    'Snippet 默认开关用 META_TOGGLE（"inline-flex min-h-6 items-center gap-1 text-control transition-colors hover:text-ink"）；chipToggle={true} 切换为 20px 高的紧凑 CHIP_META_OUTLINE。',
  "demo.docsC.chipMatSummary":
    "这里的三类可见控件都是平面纸面描边按钮，靠颜色过渡或按压缩放反馈——刻意做成安静的文本级操作，而非琥珀 ink-stamp 主按钮。",
  "demo.docsC.chipVarCapChip":
    "紧凑 +N 计数胶囊，展开后变成带箭头的“收起”文字胶囊，隐藏内容列表由你自行用 Collapse 或条件渲染配合。",
  "demo.docsC.chipVarCapMore": "放在截断垂直列表下方的描边胶囊，显示 Show more / Show less 文案（不插值隐藏数量）。",
  "demo.docsC.chipVarCopy":
    'CopyButton（规范实现；本页标题仍保留旧 ClickToCopy 字样，但 src/ 中已无 ClickToCopy）。默认渲染 icon 图标变体，或 variant="pill" 描边胶囊。',
  "demo.docsC.chipVarSnippet":
    "把已消毒的行内 HTML 限制在 CSS line-clamp 高度内，支持 max-height 动画展开与可选预留按钮行。",
  "demo.docsC.chipWhen":
    "本场景并排展示四个独立导出组件及其各自属性契约：CopyButton（已移除的 ClickToCopy 的规范替代）、CapChip 与 CapMoreButton（溢出展开控件）以及 Snippet（行内 HTML 行截断）。这里不放统一 API 表，因为拼接它们的属性会虚构一个并不存在的共同接口。",
  "demo.docsC.clampBehCollapseRaf":
    "收起时先退出 capless（在 expanded 仍为 true 时恢复 contentPx 像素上限），再经双 rAF 将 expanded 置 false，给浏览器提供起点帧以平滑收回 previewPx。因此收起时按钮文案与 aria-expanded 在该 rAF 步骤才翻转（与立即翻转文案的 Snippet 不同）。",
  "demo.docsC.clampBehExpandCapless":
    "展开时同步设 expanded=true，maxHeight 从 previewPx 过渡到测量出的 contentPx。展开态 max-height transitionend 后 capless 置 true -> maxHeight: undefined，彻底解除像素上限，后续字体/图片/图表增高也不会被裁。减弱动效下直接取消上限。",
  "demo.docsC.clampBehHysteresis":
    "精确条件：needsClamp = active && (contentPx === null || contentPx > previewPx + 24)。未测量时（null）首帧即渲染遮罩与按钮，避免按钮晚一拍弹出；测量完成后与 previewPx 相差不超过 24px 的内容不再截断。",
  "demo.docsC.clampBehMeasure":
    "通过内部内容 div 上的 ResizeObserver 测量（环境无 ResizeObserver 时安全跳过），写入 contentPx = Math.ceil(height) + 1（+1px 防止亚像素末行裁切）。监听在挂载 effect 中建立一次。",
  "demo.docsC.clampExGroundTitle": "页面底色遮罩配色与显式按钮文案",
  "demo.docsC.clampExGroundWhy":
    '将 scrimClassName="from-bg" 与 bg-bg 底色匹配，并演示自定义 labels 与 buttonClassName（因后者整体替换默认值，示例写全了胶囊几何类）。',
  "demo.docsC.clampInherit":
    "ClampRevealProps 不继承 HTMLAttributes，也没有 ref 属性：仅接受声明的 7 个属性（外层不透传 id、aria-* 或事件）。",
  "demo.docsC.clampPropActive":
    "截断总开关，默认 true。为 false 时 needsClamp=false，容器 maxHeight 放宽为 contentPx ?? undefined。",
  "demo.docsC.clampPropButton":
    '覆盖展开按钮的整套类名（按钮以 <Button variant="bare"> 渲染并带 aria-expanded、aria-controls）。由于默认样式被整体替换，需写全所需几何与颜色类。',
  "demo.docsC.clampPropChildren":
    "被测量的内容放在内部 relative flow-root 容器里（flow-root 包含子元素外边距，因此测量高度涵盖它们）。",
  "demo.docsC.clampPropClassName":
    '外层 relative overflow-hidden 容器的附加类（默认 ""）。注意即使完全展开 overflow-hidden 也保留，以防子元素外边距塌陷。',
  "demo.docsC.clampPropLabels":
    '可选部分文案对象；每个键经 ?? 回退到包内 i18n：expand -> misc.expand（"Show more"），collapse -> misc.collapse（"Show less"）。',
  "demo.docsC.clampPropPreviewPx":
    "收起态写入外层 style.maxHeight 的像素目标高度。建议取正文 2–4 行高度以获得有意义的预览。",
  "demo.docsC.clampPropScrim":
    "合并到绝对定位底部 h-10 bg-gradient-to-t to-transparent 遮罩上（pointer-events-none）。展开后遮罩仍挂载但为 opacity-0。",
  "demo.docsC.clampVarActive": "内容仍在流式增长时传 active={false}：隐藏遮罩与展开按钮，不再强制预览高度上限。",
  "demo.docsC.clampVarButton":
    "替换（而非合并）默认描边胶囊类字符串（?? 回退，不走 cn 合并）。自定义 buttonClassName 必须自带布局/定位类（inline-flex、mt-*、h-8、rounded-full 等）。",
  "demo.docsC.clampVarPreview": "必填的收起态最大高度（px）。内容测量高度超过 previewPx + 24px 才会保持截断。",
  "demo.docsC.clampVarScrim":
    "渐变起始颜色类（from-*），默认 from-surface。在 bg-bg 页面底色上应传 from-bg，让渐变融入真实背景色令牌。",
  "demo.docsC.clampWhen":
    "当需要为多段落富文本或自定义内容（列表、图块、排版笔记）提供像素高度预览、底部渐变遮罩与展开按钮时使用 ClampReveal。若是单行/多行 HTML 搜索摘要并适合 CSS line-clamp，优先用 Snippet（见相关组件）。",
  "demo.docsC.clarifyExGateTitle": "ClarifyGate 开关、跳过与空确认回传",
  "demo.docsC.clarifyExGateWhy":
    "初始关闭（无对话框 DOM）并在触发按钮下方实时显示 onSubmit 实参——可试跳过/Escape，也可什么都不选直接点确认，观察两者都传 null。",
  "demo.docsC.collapseBehDataAttr":
    'data-collapse={open ? "open" : "closed"} 同步反映 open 属性，而 aria-hidden、inert、gridTemplateRows 跟随 expanded（开启 animateOnMount 时滞后一次双 rAF）。断言时请区分这两个阶段信号。',
  "demo.docsC.collapseBehGrid":
    '在 "0fr" 与 "1fr" 的 CSS grid-template-rows 及内层 opacity 0/1 之间以 dur-base（DUR.base = 243ms）ease-standard 过渡，无需测量像素高度即可适配任意内容高度。',
  "demo.docsC.collapseBehInert":
    "收起状态（expanded=false）下容器带 aria-hidden={true} 与布尔 inert——内部链接、按钮和输入框被移出 Tab 顺序并禁止交互，尽管默认仍保留在 React 树中。",
  "demo.docsC.collapseBehReducedMotion":
    '当动效被禁用（prefers-reduced-motion 或 data-motion="off"）时，打开立即设置 present/expanded，unmountAfterHide 也在关闭时立即卸载，不等待 243ms 定时器。',
  "demo.docsC.collapseExUnmountTitle": "unmountAfterHide 卸载生命周期",
  "demo.docsC.collapseExUnmountWhy":
    "演示 unmountAfterHide={true} 在折叠结束后释放 DOM；展开再收起多次可看到每次都是新挂载。animateOnMount 保持 false，因此重新打开立即生效。",
  "demo.docsC.collapseInherit":
    "CollapseProps 继承 HTMLAttributes<HTMLDivElement>，并最先展开 {...rest} 到外层 div——onClick、id、style 自定义属性及其他 aria-*/data-* 均可透传。没有 ref 属性（HTMLAttributes 不含 ref，组件也未转发 ref）。",
  "demo.docsC.collapseInheritProtected":
    "在 {...rest} 之后显式设置的属性会覆盖调用方值：外部传入的 aria-hidden、inert、data-collapse 与 style.gridTemplateRows 都不会生效。",
  "demo.docsC.collapsePropAnimate":
    "开启挂载/展开编排：初始 expanded = open && !animateOnMount，随后由双 requestAnimationFrame（或 120ms 兜底 setTimeout）翻转为 true。",
  "demo.docsC.collapsePropChildren":
    "位于内部 min-h-0 overflow-hidden transition-opacity 容器中的内容（类型来自 HTMLAttributes 所以标可选，实际面板应有内容）。",
  "demo.docsC.collapsePropClassName":
    "合并到外层网格折叠容器（基础类 grid transition-[grid-template-rows] dur-base ease-standard）。间距类可加在这里，不会与内联 gridTemplateRows 冲突。",
  "demo.docsC.collapsePropOpen": "目标打开状态。关闭内容不可见，即使保留挂载也会带上 inert 和 aria-hidden。",
  "demo.docsC.collapsePropUnmount":
    "关闭时延迟到 243ms（DUR.base）定时器结束后才将 present 置 false 卸载；若在计时中重新打开、卸载组件或切换动效开关，定时器会被取消。",
  "demo.docsC.collapseVarAnimate":
    "为 true（且允许动效）时，初始打开的内容也从 0fr 经双 rAF 展开；之后每次 false -> true 重新打开也会播放同样的展开过程。",
  "demo.docsC.collapseVarOpen":
    "必填受控布尔值。立即驱动 data-collapse，并通过内部状态机驱动 expanded（网格行高、透明度、aria-hidden、inert）。",
  "demo.docsC.collapseVarUnmount":
    "为 true 时，折叠动画完成后（243ms DUR.base 定时器）将子组件从 React 树卸载，下次展开会重置子组件本地状态。",
  "demo.docsC.collapseWhen":
    "当需要受控展开/收起附属内容，且希望高度平滑过渡并默认保留子组件状态时使用 Collapse。它本身不渲染触发按钮也不生成 ARIA 关联——请配合带 aria-expanded 和 aria-controls 的 Button 使用。",
  "demo.docsC.composerExModTitle": "Cmd/Ctrl+Enter 发送模式与宿主按键处理",
  "demo.docsC.composerExModWhy":
    '展示较少出现的 "mod-enter-send" 模式，并演示为什么宿主必须自己给 Textarea 接 onKeyDown 和输入法 isComposing 保护：SendButton 只管菜单状态，本身不监听 Enter。同时用独立 sendKeyStorageKey 避免试验菜单时覆盖真实用户偏好。',
  "demo.docsC.confirmBehButtons":
    '两个按钮都继承 Button 默认 type="button"——都不会隐式提交外层表单。取消为前置 variant="ghost"，确认为第二个 variant={danger ? "danger" : "primary"}。',
  "demo.docsC.confirmBehModalDefaults":
    '基于 <Modal className="max-w-md" label={title} onClose={onCancel} open={open}>：showClose=false（无 X），dismissible=true，遮罩与 Escape 均触发 onCancel。Modal 的遮罩与 paper-optics 面板规则原样生效。',
  "demo.docsC.confirmBehNoForm":
    "没有 <form> 包裹，也没有对话框级 Enter 快捷键：初始焦点落在 dialog 面板本身（无 data-dialog-close，也不自动聚焦按钮），因此 Enter 只在用户聚焦按钮后触发。也没有 busy 属性——重复点击需由宿主防护。",
  "demo.docsC.confirmExDangerTitle": "默认危险确认（柔和朱砂）",
  "demo.docsC.confirmExDangerWhy":
    "省略 danger 展示其真实默认值（true）与柔和朱砂按钮皮肤；Escape 和遮罩只走 onCancel，不触碰 onConfirm。",
  "demo.docsC.confirmExNeutralTitle": "通过 danger={false} 的非破坏确认",
  "demo.docsC.confirmExNeutralWhy":
    "展示非破坏性流程所需的琥珀主按钮皮肤——若不显式传 danger={false}，归档操作也会显示朱砂危险样式。",
  "demo.docsC.confirmInherit":
    'ConfirmDialogProps 是封闭的 8 属性接口：不接受 className、children、busy、dismissible、showClose、ref 或 HTML 属性透传。固定渲染 <Modal className="max-w-md"> 与内部布局（p-5 正文、mt-4 页脚）。',
  "demo.docsC.confirmPropCancelLabel": "前置 ghost 取消按钮的可见文字。",
  "demo.docsC.confirmPropConfirmLabel":
    '确认 Button 的可见文字（DOM 顺序位于取消之后）。建议使用明确结果动词，如 "删除草稿" 而非笼统的“确定”。',
  "demo.docsC.confirmPropDanger":
    '选择确认按钮变体：true -> "danger"（柔和朱砂），false -> "primary"（琥珀 ink-stamp）。默认 true，非破坏性操作请显式关闭。',
  "demo.docsC.confirmPropMessage":
    '渲染在单个 <p className="mt-2 break-words text-sm leading-relaxed text-ink-2"> 内。只传纯文本或行内元素——不要传 div 或嵌套 p 等块级元素，以免生成非法 HTML。',
  "demo.docsC.confirmPropOnCancel":
    "由取消按钮、Escape 与遮罩 mousedown 调用（Modal dismissible=true、onClose=onCancel）。不要在 onCancel 中放置破坏性逻辑。",
  "demo.docsC.confirmPropOnConfirm":
    "点击确认按钮时调用。组件不会自行关闭或禁用按钮——异步场景下宿主必须更新 open 并自行防止重复提交。",
  "demo.docsC.confirmPropOpen":
    "直接传给 Modal 的受控打开状态（Modal 负责 150ms 淡出；建议保持挂载并传 open={false}）。",
  "demo.docsC.confirmPropTitle":
    "必填字符串：同时作为 Modal 的 aria-label 和可见 h3 标题（text-base font-semibold text-ink）。",
  "demo.docsC.confirmVarDanger":
    '默认确认按钮是 Button variant="danger" -> BTN_DANGER：柔和朱砂 border-danger/50 bg-danger-soft text-danger 配 PRESS 动效——不是实心红底，也不带 ink-stamp。',
  "demo.docsC.confirmVarNeutral":
    '非破坏性确认（归档、发布、覆盖草稿）请传 danger={false}：确认按钮变为带琥珀 ink-stamp 的 Button variant="primary"。',
  "demo.docsC.confirmWhen":
    "当需要在动作前确认一个非此即彼的问题（尤其不可逆操作），且不需要自定义表单字段或页脚布局时使用 ConfirmDialog。它只是 Modal（max-w-md）之上的薄组合，不是另一套对话框引擎。",
  "demo.docsC.cpBehAnswerValueBranches":
    'AnswerValue 接收内联 { answer: unknown }（没有 AnswerValueProps 接口）。只有三种形状专门渲染：(1) "noul"（条件 record.type === "noul" 或存在 "noul" 键，先判此项；yes = 夹到 0..1 的数值，Meter max=1 h-1.5，yes >= 0.5 时填充 bg-accent-strong 否则 bg-line，下方 Yes/No 百分比中高的一侧高亮）；(2) "choice"（type === "choice"）概率行；(3) "score"（type === "score"）分值概率行。没有专门的 number 或 boolean 分支——数字 0.42、布尔 true、字符串、数组、null 及未识别对象全部落到 <DebugPane content={JSON.stringify(answer, null, 2)} ... /> 原始 JSON 面板。这就是 Playground 中 "number"/"boolean" 用例显示 JSON 面板的原因。',
  "demo.docsC.cpBehAnswerValueProbRow":
    'choice 分支：把 Object.entries(record.probabilities ?? {}) 渲染为 ProbRow（标签 + Meter h-1 w-14 max=1（高亮用 bg-accent-strong 否则 bg-line）+ 固定 w-9 等宽百分比，概率按 0..1 传）；record.choice 对应项加 Check 图标与强调色高亮；optionLabel 会把 "covered"/"uncovered" 本地化，其他原样显示；有 confidence 时底部显示置信度。score 分支：大号琥珀分值加 "/ <最大数值等级>"（probabilities 含数字键时）；每个键一行 ProbRow 标签取 legend[level] ?? level，Number(level) === Math.round(score) 的行高亮；有 confidence 显示在底部。内部用 useZjT()（不收 t 属性）。',
  "demo.docsC.cpBehDirectoryTrailingZero":
    'DirectoryGrid({ entries })（必填可变数组，元素 { key: string; label: string; title?: string; trailing?: ReactNode }）渲染 grid grid-cols-[repeat(auto-fill,minmax(8rem,1fr))] gap-1.5 网格，单元格以 entry.key 为 key、带原生 title、截断标签和包在 mono Badge size="xs" 里的 trailing——判断条件是 !== undefined、!== null、!== ""，因此数字 0 也会正常渲染为徽标。',
  "demo.docsC.cpBehGateFormDialog":
    '内部渲染 <FormDialog open={open && ask !== null} title={t("ai_clarify_title")} description={ask?.intro || undefined} cancelLabel={t("ai_clarify_skip")} submitLabel={t("ai_clarify_confirm")} onCancel={skip} onSubmit={submit}>。由于 FormDialog 保留 Modal dismissible=true，Escape 与遮罩 mousedown 都会走 skip() -> onSubmit?.(null)。取消按钮 type="button" 不会同时触发表单提交。初始 open=false 或 ask=null 时对话框 DOM 为 null（从打开转为关闭后最多保留 150ms 带 inert 的淡出对话框）。',
  "demo.docsC.cpBehNullOnEmptyConfirm":
    '精确提交逻辑：生成按 i18n 拼好的逐题文本行（ai_clarify_answer_line，选项用 t("ai_clarify_options_join") 连接，未选时填 t("ai_clarify_none")，有补充文本再附 ai_clarify_more_line），再算 hasInput = 有任一选项被选中 || note.trim() 非空，最后调用 onSubmit?.(hasInput ? lines.join("\\n") : null)。因此一题不选、补充框为空时点确认同样发出 null（与跳过完全同值）——仅靠参数无法区分主动跳过与空确认。若只靠补充文字提交，未选题目的行里会写本地化“未选择”标签。',
  "demo.docsC.cpBehResetKey":
    'submitted.current 防重入锁在一个打开会话内拦截重复提交/跳过。当 open 从 false 变 true 或 askKey 变化时，effect 重置该锁及 picked/note——askKey 由 intro 加各题 q 与 options.join(",") 组成，不包含 question.type。仅把题型从 single 改成 multi 而题干和选项不变不会重置状态；如需题型变化也重置请换 key 或改 intro。',
  "demo.docsC.cpBehSelectionModes":
    '问题组结构：<div role="group" aria-label={question.q}> 内放 Button variant="bare" 选项芯片，带 aria-pressed 与 CHIP_OUTLINE 选中/空闲片段。single 点已选项取消为 []，点其他项替换为 [该项]；multi 切换成员关系（已选数组顺序为点击先后顺序而非 options 原顺序）。补充输入框为 SearchBox format="text" variant="field" singleLine，支持输入法安全的 onSubmit 调 submit()，外壳是 div 不会与 FormDialog 的 <form> 嵌套。',
  "demo.docsC.cpBehSmallParts":
    'BodyRow、CopyValue、DirectoryGrid 都在 bodyParts.tsx 并从 /ai 导出：BodyRow({ children, className = "" }) 渲染 <div className={cn(SURFACE_CELL, "min-w-0 px-3 py-2.5", className)}>。CopyValue({ value, t })（两个都必填：value 字符串，t 为宿主 AiTranslate 翻译器）渲染 SURFACE_CELL 容器、font-mono text-sm break-all dir="auto" 完整值与 <CopyButton feedback="toast" label={t("copy")} size="sm" value={value} />——传入的 t("copy") 会作为按钮无障碍名，请传本地化翻译器（宿主用 asAiTranslate(useZjT())）。',
  "demo.docsC.cpBehSourceFaviconCollision":
    '重名陷阱：从 @hezhijie0327/zjdesign/ai 导出的公开 SourceFavicon 定义在 src/ai/calls/rowBase.tsx，属性为 { src: string; host: string }——两个字符串均必填，没有 className 或 size 属性。它渲染 <Favicon address={host} src={src || undefined} ... iconSize={14} />，src="" 时交给 Favicon 按 host 回退地球/Tor 图标，坏图地址也走 Favicon 回退。AiSearchSources.tsx 内部另有一个不导出的同名局部函数 SourceFavicon({ source })——千万不要给公开导出传 source= 属性。',
  "demo.docsC.cpBehSourcesVsSkeleton":
    'AiSearchSourcesSkeleton() 不接受参数，渲染 aria-busy="true" 区块（RunHeader 骨架胶囊、3 个筛选骨架片与 4 张自然高度 p-3 DefaultCard 轨道骨架卡，无 min-h 下限），其规范令牌在 ai/clarify-parts。AiSearchSources（规范令牌在 ai/sources）内联属性：{ sources; cited: Set<number>; expanded; onToggleExpanded: (next: boolean) => void; locateN?: number | null（默认 null）; answers?; onFilter? }——注意 cited 类型写的是可变 Set<number>（非 ReadonlySet），且无 className 属性。sources 为空返回 null。筛选片（cited / crawled / all 带计数与 aria-pressed）初始为 "cited"，当筛选结果为空或定位目标 locateN 被当前筛选隐藏时自动放宽到 "all"（绝不隐藏正在定位的引用）；点击芯片先调 onFilter?.() 再切筛选。列表通过 CapList cap={4} 受控展开。卡片带 data-ai-cited 与 data-ai-n={source.n} 属性——包只写 data-ai-cited 属性，不在 CSS 里附带样式（留给宿主自定义样式钩子）。source.kind === "answer" 的卡片渲染 compact DirectAnswerCard。',
  "demo.docsC.cpInherit":
    "/ai 导出的 ClarifyGateProps 只有 ask、open、onSubmit——没有 className、自定义标题或 labels 属性（标题/跳过/确认文案取自包内 i18n 键 ai_clarify_title、ai_clarify_skip、ai_clarify_confirm）。",
  "demo.docsC.cpMatChip":
    "CHIP_OUTLINE 配 CHIP_OUTLINE_IDLE / CHIP_OUTLINE_ACTIVE 提供清晰的胶囊选中边框/底色状态并配合 aria-pressed。",
  "demo.docsC.cpMatFragNote":
    "CHIP_OUTLINE 系列和 SURFACE_CELL 从 @hezhijie0327/zjdesign/styles 导出，分别在 ClarifyGate.tsx 与 bodyParts.tsx 中直接使用。",
  "demo.docsC.cpMatModal":
    "ClarifyGate 继承 FormDialog -> Modal 的 bg-paper MODAL_PANEL（paper-optics）以及补充输入框 SearchBox 的 INPUT field-optics 外壳。",
  "demo.docsC.cpMatSummary":
    "澄清选项与小证据单元格使用不透明 SURFACE_CELL 纸面单元格加细描边，门禁对话框本体位于 FormDialog 的不透明棉纸 MODAL_PANEL 上——内容用纸面/表面材质，对话框正文绝不用玻璃。",
  "demo.docsC.cpMatSurfaceCell":
    'SURFACE_CELL = "rounded-field border border-line bg-surface"——BodyRow、CopyValue 和 DirectoryGrid 共用的表面层卡片单元格。',
  "demo.docsC.cpPropAsk":
    '待澄清负载，不等待时传 null。形状为 { intro: string; questions: AiAskQuestion[] }，其中 AiAskQuestion 是单个接口 { q: string; type: "single" | "multi"; options: string[] }（不是两个接口的联合）。门禁结束后建议把 ask 也置为 null（而不只改 open=false）。',
  "demo.docsC.cpPropOnSubmit":
    "可选回调（类型为 onSubmit?:，非必填），非空确认时收到文本字符串，跳过/Escape/遮罩/空确认时收到 null。默认 undefined（组件内部仅按宿主 open 显示）。",
  "demo.docsC.cpPropOpen":
    "传给内部 FormDialog 的必填受控标志 open={open && ask !== null}。从 false 变 true 的上升沿会重置防重复提交锁、已选选项与补充文本。",
  "demo.docsC.cpVarAnswerValue": "专门渲染 noul / choice / score 决策对象——其他类型负载回退为原始 JSON DebugPane。",
  "demo.docsC.cpVarGate": "ClarifyGate 收集单选/多选结构化问题加补充文字，返回整理好的文本摘要或 null。",
  "demo.docsC.cpVarSmall": "BodyRow、CopyValue、DirectoryGrid（bodyParts.tsx）与公开 SourceFavicon（rowBase.tsx）。",
  "demo.docsC.cpVarSources": "Skeleton 显示 4 张骨架卡；AiSearchSources（规范路由 ai/sources）渲染带筛选的来源卡。",
  "demo.docsC.cpWhen":
    "本组合页汇集 AI 澄清门禁、决策答案读数、轻量证据/图标/单元格原语，以及来源侧栏骨架屏与数据态。下方 API 记录 ClarifyGate（基于 FormDialog 构建）；行为说明覆盖其余原语的精确导出签名与所属文件。",
  "demo.docsC.csBehAboveOutsideForm":
    'above 与 header 的区别：above 在 <form> 外渲染（适合带操作按钮、绝不能误触发送的队列/选择器托盘）；header 在 <form> 内、编辑行上方渲染（适合可移除附件芯片和上下文胶囊，注意按钮用 type="button"）。',
  "demo.docsC.csBehBottomRowWrap":
    "默认底行用 mt-2 flex flex-wrap items-center justify-between 分成左侧 toolbar（min-w-0 flex-1 basis-56）与右侧 ms-auto shrink-0 集群（先 status 后 actions）——窄屏时右侧集群整体折到对齐的下一行，不会出现图标错落穿插的阶梯换行。",
  "demo.docsC.csBehDisabledScope":
    "disabled 的作用边界：外壳只拦截自己的表单提交回调并降低不透明度，不会把 disabled 克隆注入 children——因此若 actions 里的 <SendButton> 没传 disabled，它自身的 onClick 仍会执行。请把 disabled 同时传给子级 SendButton/编辑器（Playground 也是把 disabled 同时传给内层 SendButton 的）。",
  "demo.docsC.csBehFooterOverrideAll":
    '内层 form/div 的插槽顺序：(1) header（非空时）；(2) 编辑行 children；(3) error 提示框（非 null/undefined 时）；(4) footer 覆盖块或默认底行。若还需要 toolbar/actions/status 就不要传 footer——二者互斥是刻意设计。error 框挂载时带 role="alert" 会向读屏器播报校验错误。',
  "demo.docsC.csBehFormVsDiv":
    '精确内层逻辑：onSubmit 非空 -> 渲染带 p-3（disabled 再加 opacity-60）的 <form>，提交时 preventDefault 并在非 disabled 时调用 onSubmit()，否则渲染同类的 <div>。表单内单行输入或 type="submit" 按钮可触发原生隐式提交；多行 Textarea 默认按 Enter 换行，除非你在 onKeyDown 里判断并 preventDefault 后调用发送（下方示例演示了带输入法保护的处理）。',
  "demo.docsC.csInherit":
    "/chat 导出的 ComposerShellProps 接口就是上述 12 个属性——外层不透传 HTMLAttributes 或 ref（无 id/aria-label 属性）。ComposerShell 仅从 @hezhijie0327/zjdesign/chat 导出（不在主入口），其静态模块依赖图保持不含 markdown/TipTap。",
  "demo.docsC.csPropAbove":
    '停靠在编辑器上方的托盘内容，渲染在外层卡片顶部之内、内层 <form>/<div> 之外的 <div className="rounded-t-card"> 中（above != null 时）。因位于 form 外，托盘按钮不会触发输入框表单提交也不会嵌套 form（适合任务队列托盘等）。包装层本身不画分隔线。',
  "demo.docsC.csPropActions":
    "右侧发送/停止插槽（通常放 <SendButton />），在右集群的 gap-1.5 包装中。当 footer !== undefined 时不渲染。",
  "demo.docsC.csPropChildren":
    '编辑器插槽，渲染在 <div className="flex min-w-0 items-end gap-2"> 中——放置真实的输入引擎，如 Textarea（见示例）、SearchBox 或 TipTapEditor 编辑面，并加 aria-label。下方默认底栏由 ComposerShell 组织两组结构：左侧 toolbar 组（flex-1 basis-56 可换行的工具控件行）与右侧把 status 和 actions（发送/停止印章）组合在一起的集群；传入 footer（!== undefined）会用自定义页脚栏整体替换该 toolbar/status/actions 底行。',
  "demo.docsC.csPropClassName":
    "合并到外层卡片 <div>（基础类含 rounded-card border bg-surface shadow-card、聚焦 accent 边框与 shadow-pop）之后——外层刻意保持 overflow 可见，避免斜杠/提及浮层菜单被裁切。",
  "demo.docsC.csPropDisabled":
    "默认 false。同时给外层卡片和内层 form/div 加 opacity-60（视觉上叠加更明显），并拦截外壳的 onSubmit 回调，但不会禁用插槽里编辑器和动作按钮自身的 onClick——如有需要请把 disabled 也传给 Textarea/SendButton。",
  "demo.docsC.csPropError":
    '当 error !== undefined && error !== null 时渲染在编辑行下方的 role="alert" 错误提示框（空字符串 "" 也会渲染提示框容器）。',
  "demo.docsC.csPropFooter":
    "底部整行覆盖开关，判断条件是 footer !== undefined——传 null 或 false 也会触发覆盖并跳过整行默认底栏：toolbar、status 和 actions 会一起被跳过（不只是 toolbar！）。保留 undefined 才会按默认规则渲染底行（且需 toolbar || actions || status 至少一个非空）。",
  "demo.docsC.csPropHeader":
    '位于编辑行上方的可选插槽，非空时包在 mb-2 flex min-w-0 flex-col gap-2 容器中——适合放 density="composer" 的 ChatAttachments 附件条或上下文标签。',
  "demo.docsC.csPropInvalid":
    "默认 false。把外框类从 border-line 切换为 border-danger focus-within:border-danger（聚焦边框变红）。纯视觉边框状态——不会给子编辑器设 aria-invalid（请自行在编辑器上接 aria-invalid）。",
  "demo.docsC.csPropOnSubmit":
    "可选零参数回调。传入非空函数时外壳渲染原生 <form>，提交时先 e.preventDefault() 再 if (!disabled) onSubmit()；省略时渲染普通 <div>——嵌套在外层 <form> 内时必须省略以避免非法 form 嵌套。回调不接收事件参数。",
  "demo.docsC.csPropStatus":
    "右侧集群中位于 actions 之前的紧凑状态/上下文插槽（如上下文用量表）——放在 ms-auto 右对齐容器中，不会穿插到 toolbar 下方。当 footer !== undefined 时不渲染。",
  "demo.docsC.csPropToolbar":
    "默认底行左侧插槽：包装类为 flex min-w-0 flex-1 basis-56 flex-wrap items-center gap-1.5（可伸展并在窄屏换行）。当 footer !== undefined 时不渲染。",
  "demo.docsC.dataBarsExVariantsTitle": "同一组数据对比 line、area、bars",
  "demo.docsC.dataBarsExVariantsWhy":
    "让同一组 0–1 序列跑遍三种 Sparkline 变体，直观对比 line/area 的含 0–1 值域与 bars 拉满高度的差异。",
  "demo.docsC.deckViewBehCitationsAndPrint":
    'DeckView 屏幕引用：.deck-canvas 上的点击委托拦截 a[href^="#ref-"]，解析正整数 n 后 preventDefault 并直接调用 onCite(n)——不像 MarkdownAnswer 那样先用 meta 过滤幽灵编号。打印按钮只在 settled 时挂载（onPrint={settled ? onPrint : undefined}）：点击后先 flushSync 同步切到堆叠模式，再用 meta 中的已知 n 构建文档局部引用映射，克隆 DOM 把引用芯片重编为连续的局部 [1..N] 与本地锚点，并调用 printDocument（wordmark: false、paper: "deck" 及引用来源列表）——屏幕保持全局编号，打印稿用连续局部编号。',
  "demo.docsC.deckViewBehFallback":
    "若 Marp 编译失败（进入 failed 状态），DeckView 回退渲染 <MarkdownAnswer galleries={[]} markdown={citeToLinks(gluedSource)} meta onCite settled />，其中 gluedSource 把标题与各非空分节文本拼接起来——用户仍能看到可读 Markdown 和可用的全局引用，而不是空白幻灯片。",
  "demo.docsC.deckViewBehPropsAndCompile":
    'DeckViewProps（/ai 接口）：{ outline（outline 接口本身未导出，用 DeckViewProps["outline"] 推导）；sections: Record<string, string>（必填 Record，不同于 DocumentView 可选的 run.sections）；meta；onCite（必填）；settled；fileTag?（打印文件名后缀）；brand?（打印用宿主品牌名，不写死） }。传带 [n] 的原始分节 Markdown——DeckView 内部先走 deckCompileSource（开放尾部视图保留未闭合代码/公式/链接尾部可见）再做不带 map 的 citeToLinks。异步动态引入 Marp compileDeck（html: false, math: true, stripPageRule: false）与 KaTeX CSS——首次绘制在编译完成前短暂没有幻灯片。outline 中所有非空 sections[id] 都会编译（不因 section.status 跳过）；封面页自动添加（lead 版式与 UTC 当前日期）。未 settled 的重编译经 350ms 防抖，settled 立即编译；缓存键含章节与完整源串；卸载/重跑通过 cancelled 清理。Mermaid 挂到新建子 div 独立 root 并用 unmountRootAsync 卸载。内部用 useDeckPlayer 和 DeckPlayerChrome 提供翻页/堆叠、备注、全屏、打印与未定稿提示。',
  "demo.docsC.docViewBehPropsAndRawMd":
    "DocumentViewProps（/ai 接口）：{ run, meta, onCite: (n: number) => void（必填——与 MarkdownAnswer 的可选 onCite 不同）, settled, stamp?: number | null }。run 形状要求 runNo、非空 outline（含 title、可选 subtitle、sections 数组 { id, title, status }），且 galleries: AiSearchGallery[][] 在此类型中必填（无画廊时传 []，sections 与 sectionThink 可选）——从完整 AiSearchRun 传入前先把 outline 收窄为非空。外层包在 <ReportPaper settled title subtitle stampDate={stamp}> 内（stamp 毫秒时间戳转本地日期）。run.sections 里传原始 [n] Markdown——DocumentView 自己会调 citeToLinks。",
  "demo.docsC.docViewBehSectionStates":
    '按 outline 顺序渲染每节：锚点 id 为 zjs-report-<runNo>-<section.id>（带 scroll-mt-20）。文本取 run.sections?.[id] ?? ""；status 为 failed 且内容恰好是 "*Section generation failed upstream*" 时视为空缺口。status === "pending" 且无文本时整节返回 null 不渲染。标题行含两位等宽序号（01、02…）加 h2 标题，liveWriting（status === "writing" 且 !settled）时显示 Spinner，failed 时显示警示图标。传给每节 MarkdownAnswer 的 settled 为 settled || status === "done" || status === "failed"——已完成或失败的章节即使整篇报告还在流式中也立即逐字定稿不带光标。正文给 MarkdownAnswer 传 galleries 与 figureLightbox。仅在 liveWriting 且正文和思考都为空时显示 3 行骨架屏。',
  "demo.docsC.docViewBehThinkFold":
    '当 run.sectionThink?.[section.id] 有非空白内容时渲染 SectionThink：折叠按钮用 META_TOGGLE，仅在 active（正在写本节且尚无正文）且允许动效时给 t("ai_thinking") 文案加 SHIMMER_TEXT 闪光；一旦有正文或定稿，即便线路状态仍是 writing 也切换为 t("chat.thought")。active 时默认展开（用户手动切换后尊重用户选择），正文用 ThinkPane 配 transformMarkdown={citeToLinks} 使思考中的引用也可点击。',
  "demo.docsC.dockBehAriaSwitch":
    "源码精确三元逻辑：aria-expanded={item.expanded} 与 aria-pressed={item.expanded === undefined ? active : undefined}。即使写 expanded={false} 也属于展开模式（aria-expanded=false、无 aria-pressed）——只有不写 expanded 才有 aria-pressed。",
  "demo.docsC.dockBehGroupNotToolbar":
    '根节点是 <div role="group" aria-label={label}>——刻意不用 role="toolbar" 或 role="tablist"：没有方向键 roving tabindex、没有 aria-orientation、也没有 aria-current。标准 Tab 在按钮间移动。',
  "demo.docsC.dockBehHostToggle":
    "由于 onSelect 无条件以 key 触发，取消选中逻辑必须由宿主在 onSelect 中实现（例如 setKey(cur => cur === key ? null : key)）——Playground 和下方示例均如此演示。",
  "demo.docsC.dockBehItemChrome":
    '每个项是 <Button variant="bare"> 配 cn(ACTION_DOCK_ITEM, 状态色)：图标包在 <span aria-hidden="true" className="[&>svg]:size-5">（将直接 svg 子元素设为 20px），文字包在 <span className="max-w-full truncate">（13px text-control，超长省略）。',
  "demo.docsC.dockBehVisualToneSplit":
    "视觉色调只由 active = item.key === activeKey 决定，与 item.expanded 无关。若展开项 expanded={true} 但 activeKey 没同步，会出现 aria-expanded=true 却仍是 text-ink-2 空闲色——请在宿主状态中让 activeKey 与 expanded 保持同步。",
  "demo.docsC.dockExMixTitle": "同一 ActionDock 混合切换项与展开项",
  "demo.docsC.dockExMixWhy": "并排展示两种 ARIA 契约，并为展开项同步 activeKey，使其面板打开时高亮色也同步出现。",
  "demo.docsC.dockInherit":
    "ActionDockProps 不继承 HTMLAttributes，也没有 ref——只接收 items、activeKey、onSelect、label、className。单个项按钮不支持按项传 onClick 或自定义 aria-label（无障碍名来自可见 label 文字）。",
  "demo.docsC.dockMatFragNote":
    "ACTION_DOCK 与 ACTION_DOCK_ITEM 从 @hezhijie0327/zjdesign/styles 导出并由 ActionDock.tsx 直接引入（ACTION_DOCK_ITEM 已内含 PRESS）。",
  "demo.docsC.dockMatItem":
    'ACTION_DOCK_ITEM = cn("flex min-h-12 flex-1 flex-col items-center justify-center gap-0.5 rounded-field px-2 text-control font-medium", PRESS)——48px 最小高度、图标在上文字在下、PRESS 按压缩放动效。',
  "demo.docsC.dockMatShell":
    'ACTION_DOCK = "flex items-center gap-1 px-2 py-1.5"——单行横向排列、4px 间距与小垂直留白；子项靠 flex-1 平分可用宽度。',
  "demo.docsC.dockMatSummary":
    "ActionDock 是不自带底色的布局条，承载带按压反馈的按钮：自身不带卡片壳、描边或玻璃，因此能干净嵌入 MonitorFrame 接缝条、浮动胶囊或工具栏中。",
  "demo.docsC.dockMatTone":
    "选中项用 bg-accent-soft text-accent hover:text-accent；空闲项用 text-ink-2 hover:bg-surface-2 hover:text-ink。纯令牌配色在 light、dark、black 下均保持安全对比度。",
  "demo.docsC.dockPropActiveKey":
    "受控高亮项键；undefined（解构无默认值）或 null 表示无高亮项。仅以严格相等 item.key === activeKey 匹配。",
  "demo.docsC.dockPropClassName":
    "在 ACTION_DOCK（flex items-center gap-1 px-2 py-1.5）之后合并到根 div。项等宽拉伸来自 ACTION_DOCK_ITEM 的 flex-1。",
  "demo.docsC.dockPropItems":
    "ActionDockItem { key: string; label: ReactNode; icon: ReactNode; expanded?: boolean } 数组——注意每项的 icon、label、key 三者全部必填。空数组只渲染空组容器。",
  "demo.docsC.dockPropLabel": '根 role="group" div 上 aria-label 的必填无障碍组标签（如 "Canvas tools"），不可见。',
  "demo.docsC.dockPropOnSelect":
    "每次点击按钮以 item.key 调用。ActionDock 自身从不切换 activeKey——宿主决定再次选中同一键是切为 null 还是保持选中。",
  "demo.docsC.dockVarActiveKey":
    "高亮键。只有 item.key === activeKey 才染 accent-soft 高亮色——展开项也一样。请让 activeKey 与当前展开面板键同步，使视觉与 ARIA 状态一致。",
  "demo.docsC.dockVarDisclosure":
    "当 item.expanded 为布尔值（true 或 false）时，按钮带 aria-expanded={item.expanded} 且省略 aria-pressed——面板展开触发器语义。",
  "demo.docsC.dockVarToggle":
    "当 item.expanded 为 undefined 时，按钮带 aria-pressed={item.key === activeKey}——切换动作语义。若宿主愿意，再次点击已选可让 activeKey 回到 null。",
  "demo.docsC.dockWhen":
    "当需要图标加短标签的紧凑工具条（查看器工具、编辑器模式、检查器开关或紧凑面板切换）时使用 ActionDock。它是按钮组而非 TabBar 导航条：只发出 onSelect(key)，选中状态完全交给宿主。",
  "demo.docsC.drawerBehDualMode":
    "精确双模式契约：presence = useExitPresence(open ?? true)；render = open !== undefined ? presence.render : true；isClosing = Boolean(closing) || (open !== undefined && presence.closing)。同时传 open 与 closing 时退出标记取逻辑或。",
  "demo.docsC.drawerBehFocusLock":
    "激活时 useDialogFocus(active) 通过 data-dialog-close 聚焦头部 X，活动期间锁定 Tab，并条件恢复先前焦点。useScrollLock(active) 在退出阶段释放 body 滚动。",
  "demo.docsC.drawerBehHeaderX":
    "Escape 走共享栈且 escapeEnabled: true，仅当 dismissible 时附带 onEscape（因此非可关闭抽屉会吞掉 Escape）。退出中忽略遮罩点击；头部 X 始终调用 onClose。",
  "demo.docsC.drawerBehInPlace":
    "Drawer 不调用 createPortal——它的包装层在 React 树所在位置渲染 fixed inset-0 z-60。避免放在带 transform/filter 的祖先内（会成为 fixed 包含块），或靠近根节点挂载。",
  "demo.docsC.drawerBehNestedModal":
    "面板容器带 data-zjs-overlay-panel 并提供 OverlayPanelContext：内嵌 Modal 会 portal 到抽屉内，用 MODAL_SCRIM_PANEL（absolute）相对抽屉居中。抽屉内未在 Modal 中的 Popover 默认仍 portal 到 body，除非传 container。",
  "demo.docsC.drawerExDisTitle": "禁用 Escape/遮罩但保留头部 X",
  "demo.docsC.drawerExDisWhy":
    "直观演示 dismissible 的真实边界：Escape 和外部遮罩点击无效，而头部 X 与正文显式按钮都能正常关闭。",
  "demo.docsC.drawerExOpenTitle": "传入 open 使用内置退出动画",
  "demo.docsC.drawerExOpenWhy":
    "展示现代的单状态接入方式：只传 open 和 onClose，无需宿主 useExitPresence。Drawer 自己播放 animate-slide-out-inline 后再移出 DOM。",
  "demo.docsC.drawerInherit":
    "DrawerProps 不继承 HTMLAttributes。仅接收 className、label、closeLabel、title 与 ref（指向面板 div）；id、data-* 与内联样式请放在 children 内的子元素上。",
  "demo.docsC.drawerPropChildren":
    "渲染在头部下方自带的可滚动正文区（min-h-0 flex-1 overflow-y-auto px-5 pt-4 pb-5）内——除非确有需要，不要再套一层全高滚动容器。",
  "demo.docsC.drawerPropClassName":
    "在 w-full max-w-3xl flex-col border-s border-line bg-bg shadow-pop 之后合并到内层面板。用于覆盖宽度（如 max-w-md）；定位固定为 inset-y-0 end-0。",
  "demo.docsC.drawerPropCloseLabel": '头部 X IconButton 的标签；缺省回退到包内目录的 t("misc.close")（Close / 关闭）。',
  "demo.docsC.drawerPropClosing":
    "传统宿主驱动的退出标志。与内部状态合并为 isClosing = Boolean(closing) || (open !== undefined && presence.closing)，用于切换到 animate-slide-out-inline 并置 inert。",
  "demo.docsC.drawerPropDismissible":
    "控制 Escape（escapeClose 回调）与遮罩关闭，但不会隐藏或禁用头部关闭 X——若用于强制门禁，请先确认这一源码行为并在 onClose 中拦截。",
  "demo.docsC.drawerPropLabel":
    "内层 role=dialog 面板的 aria-label，取值 label ?? title；标题已足够清晰时可省略 label，仅在需要更具体读屏名称时传入。",
  "demo.docsC.drawerPropOnClose":
    "由始终可见的头部 X、Escape 以及 dismissible 为 true 时的遮罩触发。无论 open/closing 状态如何它只负责发出回调，宿主负责更新状态。",
  "demo.docsC.drawerPropOpen":
    "定义该值时切换到内置退出存在管理：render = useExitPresence(open ?? true).render。仅在宿主自行保持挂载并传入 closing 时才省略（保持 undefined）。",
  "demo.docsC.drawerPropRef":
    "React 19 的 ref 即属性写法，通过回调挂到内层 role=dialog 面板，同时更新 Drawer 内部焦点与覆盖层面板引用；支持函数或 ref 对象并以 null 清理。",
  "demo.docsC.drawerPropTitle":
    "在标题行以 h2 渲染（font-serif text-lg font-semibold tracking-editorial），label 省略时同时作为默认 aria-label。",
  "demo.docsC.drawerVarControlled":
    "传入 open 布尔值让 Drawer 内部运行 useExitPresence(open)：宿主只需将 open 置为 false，Drawer 会在滑出结束后自行卸载。新代码推荐此模式。",
  "demo.docsC.drawerVarLegacy":
    "省略 open，由宿主的 useExitPresence(open, 260) 条件渲染 <Drawer closing={closing}>（上方 Playground 即此模式）。此时 Drawer 假定宿主负责保持挂载并驱动 closing。",
  "demo.docsC.drawerVarNonDismiss":
    "只禁用 Escape 和遮罩点击——即使 dismissible={false}，头部 X IconButton 仍始终渲染并调用 onClose。不要把 Drawer 当作绝对不可关闭的门禁而不拦截 onClose。",
  "demo.docsC.drawerVarWidth":
    "默认面板宽度为 w-full max-w-3xl（48rem）。通过 className（如 max-w-md 或 max-w-xl）覆盖——经 cn() 合并在默认值之后，Tailwind 宽度上限覆盖可靠。",
  "demo.docsC.drawerWhen":
    "当需要末端停靠的侧面板（筛选、检查器、购物车或详情栏）在页面上滑入并保留页面上下文时使用 Drawer。与 Modal 不同，Drawer 还支持宿主挂载 closing 属性的传统模式。",
  "demo.docsC.footerBehGroundTrack":
    "外层横带为平面 bg-bg（页面底色）加上边细线与底部安全区 padding；内层轨道为 MEASURE py-8 text-center text-xs text-ink-3——刻意不加 paper-optics 或玻璃。",
  "demo.docsC.footerBehNullContrast":
    "区分两处 null：单独 <Footer copyright={null} /> 仍渲染空横带（footer 元素加内部 div.py-8）；而 AppShell 在 !fullBleed && footer == null && footerCopyright === null 时会完全不渲染 <Footer>。",
  "demo.docsC.footerBehYearClock":
    "年份来自本地时钟 new Date().getFullYear()，<p> 上带 suppressHydrationWarning——用于避免跨年边界 SSR 与水合文本不一致警告，不改变 DOM 结构。",
  "demo.docsC.footerExChildrenTitle": "通过 children 自定义页脚主体",
  "demo.docsC.footerExChildrenWhy": "用行内导航/元信息行替换版权段，同时保留标准 MEASURE 轨道与居中排版。",
  "demo.docsC.footerExNullTitle": "copyright 为 null 的空细线横带",
  "demo.docsC.footerExNullWhy": "展示单独 Footer copyright={null} 的真实输出（横带与 py-8 容器保留，仅文字行省略）。",
  "demo.docsC.footerInherit": "FooterProps 只声明 copyright、children、className——不透传 HTMLAttributes、id 或 ref。",
  "demo.docsC.footerMatFragNote": "MEASURE 从 @hezhijie0327/zjdesign/styles 导出并由 Footer.tsx 直接引入。",
  "demo.docsC.footerMatGround":
    "平面 bg-bg 让页脚在视觉层级上退居卡片与纸页之后；pb-[env(safe-area-inset-bottom)] 避开 iOS 底部横条遮挡。",
  "demo.docsC.footerMatMeasure":
    'MEASURE = "mx-auto w-full max-w-7xl px-4"（80rem 上限，16px 两侧留白），与 PageFrame、NavBar 内层轨道完全一致。',
  "demo.docsC.footerMatSummary": "Footer 属于安静的页面底色层而非抬升卡片：细线分隔、平铺底色并与 MEASURE 边缘对齐。",
  "demo.docsC.footerPropChildren":
    "替换版权行的自定义页脚内容，直接作为内层 MEASURE div（自带 text-center text-xs text-ink-3）的子节点渲染。",
  "demo.docsC.footerPropClassName":
    "通过 cn() 合并到外层 <footer>（默认类 border-line/80 border-t bg-bg pb-[env(safe-area-inset-bottom)]）——不会合并到内层轨道。",
  "demo.docsC.footerPropCopyright":
    '位于 © {year} {copyright} 中的持有方文字；解构默认值为 "Zhijie Online"。null 只抑制 <p> 行（children 非空时也会被覆盖）。',
  "demo.docsC.footerVarChildren":
    "传 children 用自己的页脚主体（链接、语言切换、徽章）替换整个版权 <p>——只要 children 非 null/undefined，copyright 就不参与渲染。",
  "demo.docsC.footerVarDefault":
    '无属性：在居中横带内渲染 <p>© {year} Zhijie Online</p>（copyright 默认 "Zhijie Online"）。',
  "demo.docsC.footerVarHolder": '传 copyright="Acme" 保留 © {year} 前缀，只替换持有方名称。',
  "demo.docsC.footerVarNull":
    "传 copyright={null}（不传 children）渲染空细线横带——<footer> 与内部 py-8 容器仍然渲染。若要整个横带都不渲染，请给 AppShell 传 footerCopyright={null}。",
  "demo.docsC.footerWhen":
    "使用 Footer 作为 AppShell 或独立页面的标准底部细线横带。其内层内容位于与 NavBar、PageFrame 完全相同的 MEASURE 轨道（max-w-7xl px-4）上。",
  "demo.docsC.formBehCallbackNoEvent":
    "因为 onSubmit 不接收事件，请直接在回调里从状态读取数据发起异步提交。Input 上的原生 HTML required/pattern 约束只有走原生浏览器校验路径（提交按钮或隐式 Enter）时才会拦截提交。",
  "demo.docsC.formBehDismissDuringBusy":
    "重要行为：内部 Modal 无条件使用默认 dismissible=true 和 onClose={onCancel}。因此 busy=true 时按 Escape、点遮罩仍会触发 onCancel，取消按钮也仍可点。若请求进行中不允许关闭，请在宿主 onCancel 里自行拦截（如 if (busy) return）。",
  "demo.docsC.formBehFieldsEditable":
    'busy 设计刻意保持字段可编辑（源码注释："the submit locks (fields stay editable)"），让用户能在请求进行中继续输入——若后续编辑不应混入已发请求，请在发起异步前把当前值快照下来。',
  "demo.docsC.formBehInitialFocus":
    "Modal 以 showClose=false 挂载，因此没有 [data-dialog-close]：useDialogFocus 初始聚焦 dialog 面板本身。若子级 Input 设置 autoFocus 会覆盖它，因为 useDialogFocus 会检查 dialog.contains(document.activeElement)。",
  "demo.docsC.formBehNativeForm":
    '通过真实 <form className="p-5" onSubmit={submit}> 和浏览器原生隐式提交完成——没有自定义 Enter keydown 监听。原生 Input 内按 Enter 依浏览器规则提交，而 contenteditable TipTap 编辑器遵循自身按键逻辑，不触发隐式提交。',
  "demo.docsC.formExBusyTitle": "锁定提交但保留取消与 Escape 的 busy 演示",
  "demo.docsC.formExBusyWhy":
    "在对话框内部放一个 busy Switch，便于打开状态下切换 busy 并观察提交按钮被锁定、而字段与取消依然可操作。",
  "demo.docsC.formInherit":
    "FormDialogProps 不透传 HTMLAttributes，也没有 ref：onSubmit 是自定义 () => void 而非 React 表单事件回调，也不能传 name/method/action（内部 form 固定 onSubmit={submit} 并 preventDefault）。",
  "demo.docsC.formPropBusy":
    "只锁定提交（按钮 disabled + 回调守卫），默认 false。不禁用输入框、取消按钮、Escape 或遮罩。",
  "demo.docsC.formPropCancelLabel":
    '前置取消 <Button variant="ghost">（Button 默认 type="button"，绝不触发表单提交）内的文字。',
  "demo.docsC.formPropChildren":
    "放在 mt-5 页脚上方 mt-4 space-y-3 栈里的表单字段。用 Field 负责标签/提示/错误关联，控件用 Input/Select/Textarea。",
  "demo.docsC.formPropClassName":
    '通过 cn("max-w-md", className) 传给 Modal——默认宽度上限 max-w-md（28rem），可用 className="max-w-xl" 等覆盖。',
  "demo.docsC.formPropDescription": "位于字段上方、解释表单用途或约束的可选辅助说明。",
  "demo.docsC.formPropOnCancel":
    "零参数关闭请求回调，接在取消按钮与 Modal onClose（Escape + 遮罩）上。不受 busy 限制。",
  "demo.docsC.formPropOnSubmit":
    "表单 onSubmit 在 event.preventDefault() 与 !busy 判断后调用的零参数回调。它不接收 FormEvent——请在宿主闭包中读取受控状态（或 ref）里的值。",
  "demo.docsC.formPropOpen":
    "传给内部 <Modal open={open}> 的受控可见性（Modal 负责 150ms 纸面退出）。异步完成后（或乐观保存时立即）由宿主把 open 置 false 关闭。",
  "demo.docsC.formPropSubmitLabel":
    '末尾 <Button variant="primary" type="submit" disabled={busy}>（琥珀 ink-stamp 印章按钮）内的文字。',
  "demo.docsC.formPropTitle":
    "渲染为正文 h3（text-base font-semibold text-ink），同时作为 Modal 的 aria-label（label={title}）。",
  "demo.docsC.formVarBusy":
    "busy=true 期间：提交 Button 带 disabled={busy}，表单提交处理函数也会 if (!busy) 提前返回——重复点击和程序化 requestSubmit() 都不会触发 onSubmit。",
  "demo.docsC.formVarCallbacks":
    "onSubmit 由表单提交（点提交按钮或原生隐式 Enter）触发；onCancel 由取消按钮、Escape 或遮罩 mousedown 触发。两者都不带参数。",
  "demo.docsC.formVarDescription":
    "可选纯字符串说明，渲染在标题与字段之间的浅灰段落（mt-1.5 text-sm leading-relaxed text-ink-2）。",
  "demo.docsC.formVarFields":
    'children 放在 <div className="mt-4 space-y-3"> 中，外面没有 <fieldset disabled>——字段完全由调用方控制，busy 期间仍可编辑。',
  "demo.docsC.formWhen":
    "当需要带原生 Enter 隐式提交和统一提交/取消页脚的简短模态表单（新建/编辑元数据、重命名、小设置）时使用 FormDialog。它组合 Modal 与原生 <form>，字段在 children 中用 Field 搭配 Input/Select/Textarea。长多步流程请用独立页面或 Drawer。",
  "demo.docsC.frameBehAlignment":
    '精确对齐逻辑：无 aside 时 -> width === "full" ? "" : "mx-auto"；有 aside 时 -> asideSide === "end" ? "ml-auto" : ""。外层基础类为 flex flex-col gap-10 pb-20 pt-8 lg:flex-row。',
  "demo.docsC.frameBehMeasureNotFrame":
    "PageFrame 用 MEASURE = max-w-7xl px-4（80rem 上限），不是 FRAME。FRAME 片段（max-w-[var(--frame-measure)] px-4）是可选的宽仪表盘/工具框架，其中 --frame-measure = min(240rem, calc(100vw / var(--phi) + 80rem / var(--phi) / var(--phi)))——不要把 MEASURE 顶栏与 FRAME 正文混用并期待 0px 边缘差。",
  "demo.docsC.frameBehNavBarCenter":
    'PageFrame 常与 ./layout 的 NavBar 搭配：NavBar 内层行用 MEASURE h-14（56px），centerClass 默认 "hidden md:block"（768px 以下隐藏中间区）；注意 centerClass 是整体替换容器类列表而非与默认值合并。',
  "demo.docsC.frameBehNestedRule":
    'PageFrame 自带 NESTED_MEASURE 规则 "[.zj-page-frame-body_>&]:px-0 [.zj-page-frame-body_>&]:pt-4 [.zj-page-frame-body_>&]:pb-8"：作为另一个 PageFrame 的 .zj-page-frame-body 的 DOM 直接子元素渲染时，会自动去掉自身 px-4 留白并收紧上下内边距。',
  "demo.docsC.frameBehRailBreakpoints":
    '侧栏外层类：RAIL_ASIDE = "hidden w-72 shrink-0 lg:block" 加 "lg:w-60 xl:w-72"——1024px 以下隐藏，lg–xl 为 15rem（240px），xl 起 18rem（288px）。吸顶 top 为 calc(4.5rem + env(safe-area-inset-top))；内部滚动上限为 calc(100dvh - 6rem - env(safe-area-inset-top))。',
  "demo.docsC.frameExCapTitle": "外层 full 轨道配内层阅读限宽",
  "demo.docsC.frameExCapWhy":
    "演示 mainClassName 独立收窄内部文字列而不改变外层 flex 轨道（同时避免在半宽文档卡片里塞进 240px 侧栏挤压正文）。",
  "demo.docsC.frameInherit": "PageFrameProps 不透传 HTMLAttributes，也没有 ref——只接收声明的 7 个属性。",
  "demo.docsC.frameMatFragNote":
    "MEASURE、RAIL_ASIDE 与 RAIL_STICKY 从 @hezhijie0327/zjdesign/styles 导出并由 PageFrame.tsx 直接引入。",
  "demo.docsC.frameMatFrame":
    "styles 中另有 FRAME 片段用于宽仪表/展示轨道（--frame-measure），但 PageFrame 刻意不引入它。PageFrame 自身的片段是上方列出的 MEASURE、RAIL_ASIDE 和 RAIL_STICKY。",
  "demo.docsC.frameMatMeasure":
    "MEASURE 让 PageFrame 外侧留白（px-4、max-w-7xl mx-auto）与 NavBar、Footer 对齐，左右内容边缘误差保持 0px。",
  "demo.docsC.frameMatRail":
    'RAIL_ASIDE = "hidden w-72 shrink-0 lg:block"——手机与竖屏平板读者只看到正文列（导航交由 AppShell 的移动抽屉承担）。',
  "demo.docsC.frameMatSticky":
    'RAIL_STICKY = "sticky top-[calc(4.5rem+env(safe-area-inset-top))]"——避开 56px 顶栏并留出额外呼吸间距。',
  "demo.docsC.frameMatSummary":
    "PageFrame 自身不绘制卡片底色——它是 bg-bg 上的纯限宽与侧栏几何骨架，内部卡片、正文与媒体各自选择材质层。",
  "demo.docsC.framePropAside": "可选侧栏节点。为空时完全不渲染侧栏列；非空时渲染侧栏（lg 断点以下隐藏）。",
  "demo.docsC.framePropAsideSide": '侧栏停靠侧，默认 "start"（文档导航侧栏）。TableOfContents / 元信息侧栏用 "end"。',
  "demo.docsC.framePropChildren":
    '渲染在 <div className="min-w-0 flex-1"><div className="zj-page-frame-body ..."> 内的正文内容。长文排版或 Reader 组合可放在这里。',
  "demo.docsC.framePropClassName":
    "合并到外层 MEASURE flex 容器（基础类与 NESTED_MEASURE 规则之后）——用于覆盖 py-* / gap-* 间距（默认 gap-10）。",
  "demo.docsC.framePropMainClassName":
    "在宽度上限与对齐类之后经 cn() 合并到 .zj-page-frame-body w-full min-w-0。适合传 max-w-[72ch] 阅读行宽或内边距覆盖。",
  "demo.docsC.framePropSticky":
    "默认 true：侧栏外层加 RAIL_STICKY，内层轨道加 max-h + overflow-y-auto overscroll-contain pb-4——因此侧栏子组件不需要再各自加 sticky。",
  "demo.docsC.framePropWidth":
    '联合类型 "reading" | "wide" | "full"，默认 "reading"。只控制 .zj-page-frame-body 的 WIDTHS 类（外层 MEASURE 始终是 max-w-7xl 上限）。',
  "demo.docsC.frameVarAsideSide":
    '"start" 让侧栏在 DOM 中先于正文且正文左对齐；"end" 让正文在 DOM 中先于侧栏并加 ml-auto，使限宽正文紧贴末端侧栏。',
  "demo.docsC.frameVarMainClass":
    '在宽度上限类之后合并到内层 .zj-page-frame-body 的附加类——如 mainClassName="max-w-[72ch]" 收窄文字行宽，而外层 flex 轨道仍延伸填满到侧栏。',
  "demo.docsC.frameVarSticky":
    "sticky=true（默认）把侧栏吸顶在顶栏下方并给内部轨道独立限高滚动；传 sticky={false} 则退化为普通静态侧栏。",
  "demo.docsC.frameVarWidth":
    "正文上限类：reading -> max-w-3xl（48rem = 768px），wide -> max-w-6xl（64rem = 1024px），full -> 不加 max-width（填满 flex-1 轨道）。",
  "demo.docsC.frameWhen":
    "当需要在共享族 MEASURE 轨道上放置有界正文（reading/wide/full）加可选起点或末端侧栏时使用 PageFrame。NavBar 与 Footer 共用 MEASURE 外缘，使整页对齐同一套竖向网格。",
  "demo.docsC.galleryBehBuiltInViewer":
    "内置灯箱：AnswerGallery 自己管理 preview 状态并在组件内内联渲染挂载驱动的 <LightboxViewer initialIndex={preview.index} items={全部图片映射} onClose={...} />（原生 <dialog> 顶层显示，无需 portal，也不触碰 #image-viewer 哈希）。灯箱 items 包含全部画廊条目映射成的 img 项，打开位置是点击磁贴的数组下标（不是 item.n 编号！）。仅当磁贴内存在加载成功的 <img> 时才允许点击打开——图片失败占位的磁贴不会打开空查看器。",
  "demo.docsC.galleryBehItemAndCallback":
    'AnswerGallery 内联属性（无导出的 AnswerGalleryProps 接口）：{ gallery: AiSearchGallery[]; onCite?: (index: number) => void }，其中 AiSearchGallery（从 /ai 导出类型）为 { url: string; n: number; title: string }（三个字段全必填）。gallery 为空返回 null。关键回调参数真相：onCite 收到的是 item.n（全局来源引用编号），不是数组下标——尽管内联类型参数名叫 index！磁贴为 flex flex-wrap 中 h-24 w-40（96×160px）圆角卡片，内部 Button variant="bare" 包 Image（referrerPolicy="no-referrer"）和右下角 <Citation n={item.n} />。不传 onCite 时该 Citation 无 href/preview，渲染为只读非按钮芯片。',
  "demo.docsC.gaugeExUnitTitle": "自定义单位说明与刻度密度",
  "demo.docsC.gaugeExUnitWhy":
    "在说明文字中加入单位上下文，并把 ticks 调成 8（9 根线）与 5（6 根线），区别于 Playground 默认的 10。",
  "demo.docsC.imgGridBehCaptions":
    "标题说明覆盖在图片底部渐变遮罩上（画面上白字）——细指针悬停与键盘 focus-within 时显现，并通过 [@media(pointer:coarse)]:opacity-100 在粗指针/触屏上常驻显示，保证触屏用户看得到图名。title_text 限制两行 line-clamp。",
  "demo.docsC.imgGridBehContainerGrid":
    '外层包装 div 的 className 原样取自 layout === "strip" ? STRIP_SCROLLER : "@container"——grid 模式下外层 div 的 class 就是唯一的 "@container" 字符串（不走 cn() 合并，ImageResultsGridProps 也没有 className 属性），且 @container 放在这个非网格本体的外层包装上。内层网格类为 grid grid-cols-2 gap-2 加 @[27rem]:grid-cols-3、@[40rem]:grid-cols-4、@[48rem]:grid-cols-5 与 @5xl:grid-cols-6。图块是无边框 Button variant="bare" aspect-[7/5] rounded-xl bg-surface-2 w-full；前 4 张图 loading="eager" fetchPriority="high"，其余 lazy；坏图回退 ImageOff 图标。',
  "demo.docsC.imgGridBehFailedCount":
    '通过 reportFailed 汇总不重复失败图块键：当失败数达到 >= 3 时，在网格上方显示一行弱化的 t("images_thumbs_failed", { n: failedCount }) 汇总提示，让上游图床故障被一次性说明而不是只留一堆坏图块。',
  "demo.docsC.imgGridBehFilterFirst":
    '先过滤再编号：传入的 results 先按 result.template === "images" || result.thumbnail_src || result.img_src 过滤。点击图块时 openIndex 取过滤后数组的下标，ImageLightbox 收到的也是同一份过滤后的 results——即使原数组混有无图条目索引也不会错位。缩略图地址取 result.thumbnail_src || result.img_src || ""；图块按钮带 data-ai-url={result.url}。',
  "demo.docsC.imgGridBehInternalDesk":
    '点击图块调 setOpenIndex(index)；useExitPresence(openIndex !== null) 在 150ms 淡出期间记住 lastIndex，避免关闭中途画面变成空白。通过 createPortal 把 <ImageLightbox> 挂到 document.body，传 { results: 过滤后数组, index, closing, onClose, onNavigate }。ImageLightbox（/results 单独导出的 ImageLightboxProps）接收 results、index、onClose、onNavigate、closing?（默认 false）——没有 open 或 labels 属性——并调用 useHashDismiss("image-viewer", onClose, !closing) 写 #image-viewer 哈希并通过历史回退关闭（在 hash 路由 SPA 中请注意 media/lightbox-direct 里说明的哈希交互）。灯箱链接的打开方式遵循可选 ResultsSettingsProvider 中的 resultsOnNewTab（context 默认 false，不传 Provider 也有默认值）。',
  "demo.docsC.imgGridBehStrip":
    "条带布局用 STRIP_SCROLLER（overflow-x-auto pb-2 加 SCROLLBAR_NONE）包裹 STRIP_TRACK（flex w-max flex-nowrap 等），每块图外包 w-44 shrink-0（固定 176px 宽、7/5 比例）。横向滚动限制在条带内部，不影响页面 document.scrollWidth。",
  "demo.docsC.imgGridExStripTitle": 'layout="strip" 横向条带布局',
  "demo.docsC.imgGridExStripWhy":
    "演示 Playground 未展示的 strip 横向布局，使用内联最小图片 ResultItem。初次渲染保持关闭不碰 #image-viewer 哈希；浏览器中点击图块可打开内置桌面灯箱。",
  "demo.docsC.imgGridInherit":
    "导出的 ImageResultsGridProps 只有 results 和 layout——没有 className、onOpen、onClose 或 labels 属性。内部灯箱文案来自包内 useZjT()，链接打开方式来自可选的 ResultsSettingsProvider context。",
  "demo.docsC.imgGridMatFragNote":
    "SCROLLBAR_NONE 从 @hezhijie0327/zjdesign/styles 导出，并组合在 ImageResultsGrid 使用的 stripLayout 滚动容器类串中。",
  "demo.docsC.imgGridMatScrim":
    "标题渐变遮罩使用画面上深色 scrim 加 text-white 白字（合法的画面叠加豁免——在浅色主题亮色图片上同样清晰可读）。",
  "demo.docsC.imgGridMatStrip": "SCROLLBAR_NONE 隐藏条带横向滚动条外观，同时保留原生触摸/触控板滚动能力。",
  "demo.docsC.imgGridMatSummary":
    "图块放在 bg-surface-2 底衬与圆角 rounded-xl 中，文字用画面上遮罩白字；桌面灯箱本体遵循主题纸面令牌（bg-bg 桌面、bg-surface 上下栏）而非强制黑色铬件。",
  "demo.docsC.imgGridMatTile":
    "图块为无边框 bg-surface-2 rounded-xl aspect-[7/5]，缩略图 object-cover，失败显示 ImageOff 占位。",
  "demo.docsC.imgGridPropLayout":
    '可选 "grid" | "strip"，默认 "grid"。组件本身不提供布局切换按钮，由宿主通过该属性控制布局。',
  "demo.docsC.imgGridPropResults":
    "图片 ResultItem 数组——注意类型是可变的 ResultItem[]（readonly 数组需先展开复制）。分配索引前会先过滤（见行为说明）。请提供可用的 thumbnail_src（或 img_src）图片地址。",
  "demo.docsC.imgGridVarGrid": "默认响应式网格，容器查询控制 2 -> 3 -> 4 -> 5 -> 6 列。",
  "demo.docsC.imgGridVarLightbox": "内置 portal 挂载的 ImageLightbox 桌面查看器，带 #image-viewer 哈希关闭机制。",
  "demo.docsC.imgGridVarStrip": "固定 176px（w-44）宽图块的横向滚动条带，隐藏滚动条外观。",
  "demo.docsC.imgGridWhen":
    "当需要用响应式容器查询网格或横向条带排布图片结果，并使用集成的 results 域 ImageLightbox 查看大图时使用 ImageResultsGrid。灯箱开关状态内建，无需外部传 open/index。",
  "demo.docsC.infoBehClamp288":
    "正文内容（属性 dl、content_html、urls、related_topics）包在 previewPx = INFOBOX_PREVIEW_PX（288px）的 ClampReveal 中，使用默认 scrimClassName from-surface 与目录展开/收起文案。小细节：默认遮罩起点是 from-surface 而卡片底色是 PAPER_CARD 的 bg-paper（不同纸色令牌）；超长内容在 288px 处截断并给展开按钮。",
  "demo.docsC.infoBehFiguresLightbox":
    '图片点击通过 LightboxViewer 打开（img 类型、单张画廊）——InfoboxImage 和 InfoboxFigure 都不使用 #image-viewer 哈希或 LightboxRoot。属性图用 fit="contain" hideOnError：坏图静默消失而标签和值文字保留（InfoboxFigure 可同时渲染值文本）。头图用 aspect-phi 比例，失败回退到 ImageOff 图标块。',
  "demo.docsC.infoBehLinksAndSearch":
    'urls 链接展开 newTabLinkProps(globals.results_on_new_tab)：true -> { target: "_blank", rel: "noopener noreferrer" }，false -> { rel: "noreferrer" }（同页打开）。尾部 ExternalLink 图标表示第三方外链。related_topics 渲染组名与 SuggestionChip 按钮，点击调用 onSearch(suggestion)（不刷新页面）。',
  "demo.docsC.infoBehNoExampleReason":
    "为何此处不另加示例卡：符合 TypeScript 的 Infobox 调用需要完整非可选 GlobalData 加 InfoboxData，内联示例只会重复约 50 行夹具，而这些属性在上方 Playground 中已可交互体验（点击建议词还会实时显示触发的查询词）。全部属性契约已在 API 与行为中说明。",
  "demo.docsC.infoBehSelfFramed":
    '根容器是 <div className={cn(PAPER_CARD, "border border-line p-3")} data-ai-source={sourceKey}>——本身已是 bg-paper paper-optics 带框卡片。标题为衬线 text-xl。不要再给 Infobox 套一层带内边距的 DemoCard/CARD（会双重描边和内缩）。',
  "demo.docsC.infoBehWireRequired":
    "InfoboxData 必填字符串：title、content_html、img_src。属性对象要求 { label, value, image_src, image_alt } 全为字符串（可为空串——image_src 为空走纯文本行分支）。content_html 来自受信线路数据，经 dangerouslySetInnerHTML 注入。",
  "demo.docsC.infoInherit":
    "Infobox 参数为内联类型（{ infobox, globals, onSearch, sourceKey? }）——/results 没有导出的 InfoboxProps 类型，也不接受 className/ref。辅助组件 InfoboxImage、InfoboxFigure 只在物理文件导出，不在 /results 桶导出。",
  "demo.docsC.infoMatFragNote":
    "PAPER_CARD 由 Infobox.tsx 直接从 src/styles/fragments.ts 引入，并经 @hezhijie0327/zjdesign/styles 导出。",
  "demo.docsC.infoMatPaper":
    'PAPER_CARD = "rounded-card bg-paper paper-optics shadow-card" 来自 styles；Infobox 在其上再加 border border-line p-3 描边。',
  "demo.docsC.infoMatPhi": "头图框使用 aspect-phi 保持族黄金比例不拉伸变形，加载失败回退到 ImageOff 图标。",
  "demo.docsC.infoMatSummary":
    "Infobox 是知识内容卡片，使用哑光棉纸 PAPER_CARD 加 paper-optics 漫射光层而非玻璃，内部图片遵循 aspect-phi 黄金比例。",
  "demo.docsC.infoPropGlobals":
    "TypeScript 要求传完整 GlobalData 对象。运行时 Infobox 读取 globals.results_on_new_tab 决定外链打开方式。",
  "demo.docsC.infoPropInfobox":
    "InfoboxData 对象——必填字段为 title、content_html、img_src（即使为空字符串也必须提供 img_src）。可选 attributes 每项必填四个字符串字段 { label, value, image_src, image_alt }；urls 项为 { title, url }；related_topics 项为 { name, suggestions: string[] }。",
  "demo.docsC.infoPropOnSearch":
    "必填回调：点击相关主题 SuggestionChip 按钮时以该建议查询词调用。接宿主搜索提交逻辑——Infobox 自身不执行搜索跳转。",
  "demo.docsC.infoPropSourceKey": "可选字符串写入根容器 data-ai-source 属性，供 AI 引用来源定位高亮使用。",
  "demo.docsC.infoVarAttrImages":
    "带 attribute.image_src 的属性行渲染图块缩略图（加载失败自动隐藏）；普通属性渲染标签/值文本行。",
  "demo.docsC.infoVarImage":
    "infobox.img_src 非空时渲染 aspect-phi 头图（带 ImageOff 回退），点击打开单图 LightboxViewer。",
  "demo.docsC.infoVarLinksPills":
    "urls 列表用 ExternalLink 图标和 newTabLinkProps；related_topics 组渲染 SuggestionChip 按钮调用 onSearch。",
  "demo.docsC.infoVarSourceKey":
    "根节点上的可选 data-ai-source={sourceKey} 标记，供 AI 引用定位跳转（Sidebar 传入 infobox:<index>）。",
  "demo.docsC.infoWhen":
    "当需要在搜索侧栏或知识栏展示实体信息框（人物、地点、主题）时使用 Infobox。它自带 paper-optics 纸面外壳、内置 288px ClampReveal 和可放大的图片。",
  "demo.docsC.lbDirectBehDeskContextAndLinks":
    'ImageLightbox 属性为 { results, index, onClose, onNavigate, closing = false }——没有 open 和 labels 属性（挂载与文案由宿主/ImageResultsGrid 和 useZjT 负责）。results[index] 不存在时返回 null；通过 onNavigate 取模切换而不自存 index；index 变化即复位缩放；支持横向位移 >48px 触摸滑动；Escape 或浏览器返回可关闭。“新标签打开”来自 useResultsSettings() context：外层包 <ResultsSettingsProvider settings={{ resultsOnNewTab }}>（context 默认是 false 而非 true）；下载链接刻意不套 target，保持 download + rel="noreferrer" 同页下载。',
  "demo.docsC.lbDirectBehDeskHash":
    'results 的 ImageLightbox 调用 useHashDismiss("image-viewer", onClose, !closing)：挂载时若哈希还不是 #image-viewer 就执行 window.location.hash = "#image-viewer"（压入历史并触发 hashchange），监听到哈希离开则关闭，关闭时若哈希匹配走 history.back()。在 hash 路由（#/...）下直接改 hash 会顶掉当前路由——必须像 Playground 的 openResultsViewer 那样先 history.pushState(null, "", "#image-viewer") 预压栈（不触发 hashchange）让钩子接管。桌面变体背景策略为 "none"（点背景不关闭；用 Escape、关闭按钮或返回手势）。',
  "demo.docsC.lbDirectMatFragNote":
    "GLASS_ICON_BTN 从 @hezhijie0327/zjdesign/styles 导出。MONITOR_WELL 和 TILE_BADGE 属于媒体外壳与结果卡片角标，不是 LightboxViewer 的舞台材质。",
  "demo.docsC.lbDirectMatGlassDisc":
    '舞台悬浮翻页按钮用 IconButton variant="glass"，组合 GLASS_ICON_BTN（glass-optics、bg-glass-strong、shadow-glass、backdrop 模糊/饱和、悬停琥珀描边、PRESS）再加 glass-disc-sheen——玻璃只用于画面上方的悬浮控件，绝不用在阅读文字后面。',
  "demo.docsC.lbDirectMatPaper":
    "LightboxViewer 框体 = bg-surface border-line rounded-card shadow-pop（随主题不透明纸面）；舞台衬底 = rounded-field border border-line/80 bg-bg p-2 sm:p-3（暖纸衬垫，不是 MONITOR_WELL）。结果桌面变体用全屏 bg-bg 桌面加 bg-surface 上下栏。",
  "demo.docsC.lbDirectMatScrim":
    "Dialog 背景用物理黑 --scrim（light/dark/black 三个主题下均为 rgb(0 0 0 / 0.6)），经 backdrop:bg-scrim 与 .lightbox::backdrop 绘制；它与 Modal/Drawer 使用的暖色 --scrim-modal 薄纱（SCRIM 片段）不同。",
  "demo.docsC.lbDirectMatSummary":
    "灯箱铬件在不透明纸面上跟随当前主题——对话框框体绝不用玻璃，也不强制纯黑外壳（纯黑只用于 MonitorFrame 的 MONITOR_WELL 等画面井，不是 LightboxViewer 的舞台底）。",
  "demo.docsC.lbDirectVarDesk":
    "results 域全屏搜索桌面查看器（bg-bg 底、bg-surface 上下栏、ProgressiveImage 缩略到原图过渡、触摸滑动切换、#image-viewer 哈希关闭）。受控 index/onNavigate 加 context 设置——属性与 LightboxProps 不同。",
  "demo.docsC.lbDirectVarKinds":
    'LightboxItem 是三选一联合：img（src）、svg（受信内联 html）、model（glTF/GLB/STL/OBJ 的 src）。没有 kind: "video"——视频请放进 Lightbox 的 children 中自定义渲染。',
  "demo.docsC.lbDirectVarShell":
    "受控 open + 调用方提供 children + 必填 label。透明原生 <dialog> 舞台配 --scrim 背景，仅带一个全屏玻璃按钮，不内置关闭 X 或图片工具栏——面板与关闭 UI 由调用方渲染。",
  "demo.docsC.lbDirectVarViewer":
    "自带计数器、缩放、下载（img/svg）、放大后拖拽平移、全屏、上一张/下一张与关闭按钮的画廊对话框。省略 open 为挂载驱动（淡出后回调关闭），传 open 则为受控关闭。",
  "demo.docsC.lbDirectWhen":
    "本页对比三种容易混淆的灯箱界面。下方 API 记录 LightboxViewer；行为说明同时覆盖 Lightbox（受控外壳）与 results 域 ImageLightbox（搜索桌面查看器）。",
  "demo.docsC.lbRootBehExclusions":
    "点击目标与画廊收集节点若位于 button 或 [data-model-viewer] 内都会被 node.closest(...) 跳过。把缩略图包在 <button> 里会让它退出画廊——依赖 LightboxRoot 时请保持图片/图块不在按钮内。命中后会调用 event.preventDefault()，因此包在 <a> 里的图片会打开查看器而非跳转。",
  "demo.docsC.lbRootBehKeyboard":
    "委托只监听 click，不会预先给图片/图块加键盘事件或 tabIndex。纯 <img> 在通过点击打开前原生不可 Tab 聚焦（关闭时才被写入 tabIndex=-1 用于焦点恢复）。若画廊要求键盘可访问，请用真实 <Button> 缩略图控制 <LightboxViewer initialIndex={i}>（参考 media/lightbox-direct）。",
  "demo.docsC.lbRootBehNested":
    "切勿把一个 LightboxRoot 嵌套在另一个 LightboxRoot 内：事件处理调用了 preventDefault 但没有 stopPropagation，一次点击会冒泡到两层根节点并同时打开两个模态查看器，外层 querySelectorAll 也会把内层图片收进画廊。另外查看器内联渲染在根 div 内（原生顶层保证浮在页面上方）。",
  "demo.docsC.lbRootBehRevealChip":
    'effect 中通过 mountImageReveal(container, t("lightbox.reveal")) 挂载暗色/纯黑主题悬浮看图小圆片（卸载用 unmountRootAsync 清理）。仅在 <html> 为 .dark 或 .black 时悬停图片出现；位于 .deck-embed、[data-model-viewer]、button 或图片失败标记内会隐藏；点击它走同一套画廊委托打开未压暗原图。',
  "demo.docsC.lbRootBehSelector":
    '点击解析先查 target.closest("img")，（仅当不在 img 内时）再查 target.closest("[data-zjs-figure]")。不带 data-zjs-figure 的普通 <figure> 不会被当作图块匹配——只有它内部的 <img> 参与。',
  "demo.docsC.lbRootBehSvgItems":
    '点击时按文档顺序构建画廊：HTMLImageElement -> { kind: "img", alt, src: currentSrc || src }（优先已加载的响应式图）。非图片 [data-zjs-figure] 仅当内含 <svg> 才收录——点击时通过 stageSvgMarkup 克隆（保留当前主题色与 foreignObject 标记，viewBox 最长边缩到 960px，清掉内联 width/height/max-width）生成 { kind: "svg", html, alt }。无 svg 的图块会被跳过；若点中的节点未能入列（index === -1）则不打开。',
  "demo.docsC.lbRootBehViewerClose":
    "内部挂载 LightboxViewer 时省略 open（挂载驱动模式）：用户关闭后先播退出淡出，卸载完成才回调一次 onClose。LightboxRoot 的 closePreview 再把原触发节点 tabIndex 设为 -1，执行 trigger.focus({ preventScroll: true }) 并清空状态卸载查看器。LightboxRoot 从不修改 location.hash。",
  "demo.docsC.lbRootExTwoTitle": "独立的双图 LightboxRoot 画廊",
  "demo.docsC.lbRootExTwoWhy":
    "使用独立根节点且仅包含两张非按钮图片，因此画廊只有 1/2 与 2/2，不会与 Playground 根或其他章节的图片串组。",
  "demo.docsC.lbRootInherit":
    "LightboxRootProps 只声明 children、labels、figures 和 className。不转发外部 ref、id 或 HTMLAttributes——相关属性请放在内部子容器上。",
  "demo.docsC.lbRootPropChildren":
    "内部匹配图片/图块会被收进画廊的任意子树。外层只是普通 <div ref={ref} className={cn(className)}>——打开时查看器内联渲染在该 div 内（原生 <dialog> 顶层机制负责层叠）。",
  "demo.docsC.lbRootPropClassName":
    "通过 cn(className) 合并到包装 div（该 div 无其他默认类），因此 grid 或 flex gap 等布局类可直接写在这里。",
  "demo.docsC.lbRootPropFigures": "默认 true。为 true 时 img 和 [data-zjs-figure] 都会参与；为 false 时只匹配 img。",
  "demo.docsC.lbRootPropLabels":
    "直接作为 LightboxViewer 的 labels 属性传入（键含 close、zoomIn、zoomOut、prev、next、zoomReset、download、fullscreen、exitFullscreen）。LightboxRoot 没有 label 属性——每张图的 alt 会成为对应幻灯片 dialog 的 aria-label。",
  "demo.docsC.lbRootVarFigures":
    '默认选择器为 "img, [data-zjs-figure]"：位图图片和含 SVG 的图块一起按 DOM 顺序进入同一画廊。',
  "demo.docsC.lbRootVarImgsOnly": '将选择器收窄为 "img"——忽略 [data-zjs-figure] SVG 图块，让它们保留自身点击行为。',
  "demo.docsC.lbRootVarLabels":
    "可选 LightboxLabels 对象，原样转发给内部 LightboxViewer（9 个键均可选，缺省回退到包内 i18n 目录）。",
  "demo.docsC.lbRootWhen":
    "当需要把现有静态文章、Markdown 正文或画廊区块直接变成可点击放大的 LightboxViewer 画廊，而不想逐张图片绑定按钮和状态时使用 LightboxRoot。它在一个普通包装 div 上挂单个 click 委托监听，从内部匹配的图片/图块收集项目并挂载 LightboxViewer。若缩略图必须优先支持键盘激活，请用真实按钮显式打开 LightboxViewer（见相关组件）。",
  "demo.docsC.lbShellBehNoCloseChrome":
    'Lightbox 只是受控外壳：只渲染 children 加右上角一个浮动全屏 IconButton variant="glass"（absolute end-2 top-2 z-10 size-8，Maximize2/Minimize2），没有关闭 X。Escape 或点击背景调用去重后的 onClose，宿主必须自行把 open 改为 false——Lightbox 从不自行修改 open。务必在 children 里提供自己的关闭按钮以方便鼠标发现。',
  "demo.docsC.lbShellBehStageVariant":
    '使用 LightboxDialogShell 的 variant="stage"：类名为 "lightbox z-100 m-auto max-h-[92dvh] max-w-[92vw] bg-transparent p-0 backdrop:bg-scrim"，背景策略 "self"（只有直接点在 dialog 背景上才关闭，点内部子面板不关闭）。dialog 本身透明——背景色、描边、圆角和阴影由子级面板负责（见示例）。全屏按钮文案默认取 deck.fullscreen / deck.exitFullscreen。',
  "demo.docsC.lbShellExTitle": "自带面板与关闭按钮的 Lightbox 外壳",
  "demo.docsC.lbShellExWhy":
    "演示 Lightbox 透明舞台内嵌 bg-surface 纸面面板、显式关闭按钮（外壳本身无 X）以及 labels 仅支持的全屏两个键。",
  "demo.docsC.lbViewerBehControlledVsMount":
    "两种模式不要混用：挂载驱动在 onClose（退出完成后到达）里执行 setIndex(null)；受控 open 模式在 onClose（立即到达）里执行 setOpen(false)。因每次会话关闭回调去重，同时按 Escape 和点 X 也不会重复触发 onClose。",
  "demo.docsC.lbViewerBehModelItem":
    'kind: "model" 在 bg-surface-2/40 底上渲染 <ModelViewer autoLoad lightbox={false}> 并隐藏缩放与下载按钮、忽略缩放快捷键。仅当 items.length > 1 时 ArrowLeft/ArrowRight 才翻页。format（"glb"|"gltf"|"stl"|"obj"）会转发；当前实现不会把可选 poster 字段转发给 ModelViewer。',
  "demo.docsC.lbViewerBehNativeShell":
    '两者共用 LightboxDialogShell + useNativeDialog：内联渲染（不 portal）的原生 <dialog>，用 showModal() 进入浏览器顶层以脱离 z-index 竞争。包含 aria-modal=true、tabIndex=-1、初始焦点、卸载恢复焦点、引用计数 body 滚动锁、原生 Fullscreen API（带伪全屏兜底，Escape 先退伪全屏）以及减弱动效时跳过的 150ms（DUR.fast）useExitPresence 淡出。viewer 的遮罩策略为 "outside-rect"（点击对话框矩形外关闭，忽略 0,0 坐标），Lightbox 舞台为 "self"。',
  "demo.docsC.lbViewerBehZoomKeys":
    '非 model 键盘规则：ArrowLeft 后退 1（items.length > 1 时，否则 preventDefault 无操作），ArrowRight 前进 1（items.length > 1 时——注意怪癖：只有 1 张时 ArrowRight 会落到放大逻辑！），"+"/"=" 放大，"-" 缩小，"0" 重置；退出期间全部忽略。前后切换按长度取模并复位缩放；items.length > 1 才渲染左右悬浮圆片按钮。缩放范围 ZOOM_MIN=0.5 到 ZOOM_MAX=5，步进 ZOOM_FACTOR=1.15；工具栏含 {index+1} / {items.length} 计数和 {pct}% 重置按钮。',
  "demo.docsC.lbViewerBehZoomPanScope":
    "舞台滚轮非被动监听按 1.15 倍步进缩放并 preventDefault，以光标为缩放锚点（cursorAnchor: true）；双击复位到 1x。放大超过 1x（zoom > 1）时按住拖拽可 1:1 平移 img 与 svg 图片：useZoomPan({ clamp: true, cursorAnchor: true }) 挂接 contentRef，支持指针捕获、边界橡皮筋过冲、松手惯性与舞台边缘约束；缩放回 <= 1x、双击、0 键、百分比重置按钮或翻页都会把偏移复位到 0,0。动效由解析弹簧（SPRING_PRESETS.settle）在单个自停 rAF 循环中只驱动 transform，禁用动效时立即吸附。工具栏下载按钮（仅 img 与 svg 条目显示，model 隐藏）按 URL/alt 推导文件名下载 img 链接；对解密后的 blob:/data: 图片（如已解锁加密文章的图片）直接下载其明文字节，文件名取 alt 加 blob MIME 对应扩展名，且绝不回收页面正在引用的共享 blob URL；对 svg 条目的 item.html（Mermaid 图、二维码、内联图块等，缺省时补上 SVG xmlns 命名空间）序列化为 image/svg+xml Blob 保存为 .svg 文件。按钮文案默认取目录 download 键，可通过 labels.download 覆盖。",
  "demo.docsC.lbViewerExTitle": "含 img 与 svg 条目的挂载驱动 LightboxViewer",
  "demo.docsC.lbViewerExWhy":
    "按需挂载 LightboxViewer 并以不同 initialIndex 打开，在退出完成后的 onClose 中清空状态；items 混合 img URL 与内联 svg html，且完全不改动路由哈希。",
  "demo.docsC.lbViewerInherit":
    'LightboxViewer 与 Lightbox 均不透传 HTMLAttributes 或 ref。Lightbox 接收 { open, onClose, label, children, className?, labels? }，其中 labels 类型仅为 Pick<LightboxLabels, "exitFullscreen" | "fullscreen">——传 close/prev/next 会报类型错误且不会生效。',
  "demo.docsC.lbViewerPropClassName":
    "在壳层变体类之后合并到 dialog。viewer 变体基础类为 fixed inset-0 z-100 m-auto flex h-[min(92dvh,46rem)] w-[min(94vw,60rem)] flex-col overflow-hidden rounded-card border border-line bg-surface p-3 sm:p-4 shadow-pop（全屏时替换为 h-dvh w-screen rounded-none border-0）。",
  "demo.docsC.lbViewerPropInitialIndex":
    "只在挂载时通过 useState(initialIndex) 读取一次——已挂载后修改 initialIndex 不会跳转到新页。需要换起始页时请用 key 重挂载，或按挂载状态管理。",
  "demo.docsC.lbViewerPropItems":
    "按顺序排列的 LightboxItem 数组（必填）。数组为空时舞台无当前项；跨渲染保持稳定引用可避免内部状态不必要地重建。",
  "demo.docsC.lbViewerPropLabels":
    '部分 LightboxLabels 覆盖；未提供的键经 useZjT 回退到包内文案（lightbox.close、lightbox.zoomIn、lightbox.zoomOut、lightbox.prev、lightbox.next、lightbox.zoomReset、download、deck.fullscreen、deck.exitFullscreen）。dialog 的 aria-label 取 item.alt || t("image_viewer")。',
  "demo.docsC.lbViewerPropOnClose":
    "每个打开周期最多调用一次（ref 去重，重新打开时复位），但时机取决于 open：挂载驱动在退出淡出结束后调用；受控 open 在请求关闭时立即调用。",
  "demo.docsC.lbViewerPropOpen":
    "省略即挂载驱动：internalOpen 初始为 true，挂载即打开原生 dialog，关闭时先播 useExitPresence 淡出、卸载后通知 onClose。传入即为受控：关闭时立即调 onClose，由宿主将 open 置 false 播放淡出后再卸载。",
  "demo.docsC.lineExDomainTitle": "domain 值域余量池与内置图例",
  "demo.docsC.lineExDomainWhy":
    "展示 domain={[120]} 把纵向比例尺上限拓宽到峰值以上（留出视觉余量而不画参考线），并直接使用双序列自动渲染的内置图例。",
  "demo.docsC.mdAnsBehCiteToLinks":
    "关键引用规则：MarkdownAnswer 不会自行对输入调用 citeToLinks——裸写 [1] 或 [1,2] 会保持普通文字（normalize 只处理强调标记）。必须传 markdown={citeToLinks(markdown)}（或预先写成 [1](#ref-1)）。不带 map 的 citeToLinks 会把 [n]、[n,m]（含全角逗号）转成指向 #ref-n 的相邻链接，自动跳过代码围栏、行内代码、转义和已有链接/图片；[*] 保持原样，[META-04] 这类规则编号转为行内代码徽标。DocumentView 和 DeckView 内部会自己对分节文本调 citeToLinks——所以只给独立 MarkdownAnswer 预链接，给 DocumentView/DeckView 传原始 [n] 文本即可。",
  "demo.docsC.mdAnsBehGalleriesAndLightbox":
    "galleries 属性（AiSearchGallery[][]，元素 { url, n, title } 全必填，类型从 /ai 导出）驱动 {{zjs-gallery:i}} 占位符切分：每个占位处在 Markdown 片段之间渲染 <AnswerGallery gallery={galleries?.[i] ?? []} ... />（越界索引为空不渲染）。galleries 未传或为空时占位标记保留为普通文字。figureLightbox（默认 false）用 <LightboxRoot> 包裹内容使正文图块/流程图可放大查看。onCite 存入 ref，宿主传内联箭头函数也不会破坏 memo 缓存。",
  "demo.docsC.mdAnsBehMetaResolution":
    "锚点解析（无 map 时）：href 匹配 ^#ref-(\\d+)$ 后经 sourceByAnchor 查找——meta 行有整数 n 时按 row.n 精确匹配（强烈建议给每行传 n），仅当所有行都没有整数 n/local 时才按旧位置取 meta[anchor - 1]。找到来源时渲染带悬停预览的引用角标与 <Citation n={source.n ?? globalN}>：传了 onCite 则点击调 onCite(source.n ?? globalN) 并阻止冒泡；未传 onCite 则经预览中的安全 http(s) source.u 渲染外链。未找到的幽灵编号渲染不可交互的 CITE_CHIP_PHANTOM 样式 <span>[编号]</span>，绝不调用 onCite（与对任意数字锚点都调 onCite 的 DeckView 不同）。",
  "demo.docsC.mdAnsBehNoLocalMap":
    "不要给 MarkdownAnswer 传带 localCitationMap 的 citeToLinks(markdown, map)：带 map 生成的是 #ref-<局部槽位> 锚点，而 MarkdownAnswer 默认的 markdownComponents 在没有 citationMap 的情况下解析链接——会把局部 1 号当成全局 1 号查表导致错链。屏幕渲染 MarkdownAnswer 请用不带 map 的 citeToLinks(markdown)（全局编号）；局部重编号只用于 DeckView 打印等自建 DOM 映射的打印管线。",
  "demo.docsC.mdAnsBehPropsAndDefaults":
    'MarkdownAnswer（memo）使用 /ai 导出的 MarkdownAnswerProps：{ markdown: string（必填）；meta: AiSourceMeta[]（必填）；settled: boolean（必填，无默认）；onCite?: (index: number) => void；smoothing?: SmoothPreset（默认 "balanced"）；galleries?: AiSearchGallery[][]；figureLightbox?: boolean（默认 false） }。没有 className，也不画外框——用你自己的 bg-surface 描边容器包一层（如示例）或放进 ReportPaper。meta 项类型 AiSourceMeta 必填 favicon、domain、t（标题）、u（链接）字符串，建议显式传全局编号 n。',
  "demo.docsC.mdAnsBehSmoothing":
    '流式揭示在组件内部完成：把原始 markdown 传给 useStreamReveal(markdown, settled, smoothing)。smoothing 取值（SmoothPreset = "realtime" | "balanced" | "silky" 从 @hezhijie0327/zjdesign/markdown 导出，不在 /ai）：默认 "balanced"，"silky" 自适应抖动缓冲（最大延迟 <=120ms），"realtime" 直接出块；settled 或减弱动效下逐字原样输出。未完成且未定稿时最后一个块带光标。调用方应传原始流式文本（不要上游先截断重组），静态/已完成内容传 settled={true} 以立即确定渲染。',
  "demo.docsC.mdAnswerExCiteTitle": "带全局引用编号的独立 MarkdownAnswer",
  "demo.docsC.mdAnswerExCiteWhy":
    "传入不带 map 的 citeToLinks(markdown)，使 [1] 和 [7] 按 meta 行的 n 解析为引用组件（特意使用不连续的 1 和 7 证明按 n 查找而非数组下标）；因 MarkdownAnswer 无外框且设了 settled，外层套简洁表面卡立即渲染。",
  "demo.docsC.mobileBehEscape":
    "传入 onClose 时 Escape 有双保险：主路径走 useOverlayLayer（只关最顶层、退出期间停用、trapFocus=false、escapeEnabled=true），另有 window 冒泡阶段 keydown 兜底（跳过 event.defaultPrevented 并检查 isTopLayer()）。省略 onClose 时两条监听都不启用。",
  "demo.docsC.mobileBehExit":
    "退出期间外层带 pointer-events-none、animate-glass-out 和 inert，淡出中的面板不会挡住下方页面控件的点击。",
  "demo.docsC.mobileBehInPlace":
    "原地渲染（不 createPortal），外层为 fixed inset-x-0 z-40 origin-top overflow-hidden rounded-b-menu border-x-0 border-t-0 叠加 GLASS_STRONG。z-40 低于导航栏（z-50）、Popover（z-90）、Modal（z-100）和 Toaster（z-110）。",
  "demo.docsC.mobileBehItemClose":
    "MobileMenu 不在 children 上做点击委托：点击内部链接或按钮不会自动关闭。请在每个菜单项的 onClick 中调用关闭函数（如下方示例）。",
  "demo.docsC.mobileBehNoScrimLock":
    "刻意不带遮罩层、外部点击关闭、useScrollLock 与焦点锁定。点击面板外页面内容不会自动关闭——如需点外关闭请由宿主自行实现。",
  "demo.docsC.mobileExOffsetTitle": "自定义顶栏偏移与链接自行关闭",
  "demo.docsC.mobileExOffsetWhy":
    '演示更高导航栏下的 topClass="top-20"、id 与 aria-controls 配对，以及每条链接在跳转后通过自身 onClick 关闭菜单。',
  "demo.docsC.mobileInherit":
    "MobileMenuProps 不继承 HTMLAttributes，也不接受 ref 或 style——仅接收声明的 8 个属性。data 属性或事件处理器请放在内部子元素上。",
  "demo.docsC.mobileMatFragNote":
    "GLASS_STRONG 从 @hezhijie0327/zjdesign/styles 引入（也是 MENU 与 GLASS_SHEEN 的基础）。",
  "demo.docsC.mobileMatGlass":
    "GLASS_STRONG = glass-optics border border-glass-line bg-glass-strong shadow-glass backdrop-blur-glass backdrop-saturate-125。静态折射在减弱动效下仍保留，进出场透明度/位移动效照常降级。",
  "demo.docsC.mobileMatSummary":
    "MobileMenu 是位于内容上方的浮动导航铬件，因此使用强光学玻璃而非不透明纸张——与承载内容的 Drawer、Modal 纸面刻意区分。",
  "demo.docsC.mobileMatZ":
    "固定外层自带 z-40、底部 rounded-b-menu 圆角与 border-x-0 border-t-0，使其顶边在视觉上与上方导航栏连成一体。",
  "demo.docsC.mobilePropChildren":
    "菜单项渲染在内部 flex flex-col py-1 栈中（外层为 overflow-y-auto p-3 滚动框）。链接或按钮由宿主自行提供。",
  "demo.docsC.mobilePropClassName": "在 topClass 之后合并到外层固定 GLASS_STRONG 容器上的附加类（如覆盖描边或阴影）。",
  "demo.docsC.mobilePropId": "内层 <nav> 的 id（对应触发器 aria-controls）；外层包装 div 没有 id。",
  "demo.docsC.mobilePropLabel":
    '<nav> 元素的 aria-label；省略时通过 useZjT 默认使用 nav.mobileNav（"Mobile navigation" / "移动端导航"）。',
  "demo.docsC.mobilePropMaxHeightClass":
    '合并到 overflow-y-auto overscroll-contain 内层列表容器的完整 max-h-* 类（默认 "max-h-[calc(100dvh-3.5rem)]"）。',
  "demo.docsC.mobilePropOnClose":
    "打开期间按 Escape 时调用。它还决定 Escape 是否被接管——若省略，MobileMenu 不拦截 Escape，事件可能传给下层浮层。",
  "demo.docsC.mobilePropOpen": "受控可见性。触发内部 useExitPresence(open)（150ms），render 变 false 后返回 null。",
  "demo.docsC.mobilePropTopClass":
    '通过 cn() 合并到固定外层的完整 Tailwind top-* 类字符串（默认 "top-14"）。请写完整字面类名以便消费方 Tailwind 扫描。',
  "demo.docsC.mobileVarId": "把 id 放在内层 <nav> 地标上（不是外层固定容器）。在触发器上把同一个值放进 aria-controls。",
  "demo.docsC.mobileVarMaxHeight":
    "限制内部滚动列表最大高度，让长链接列表在内部滚动（overscroll-contain）而不会被屏幕底边裁掉且无法滚动。",
  "demo.docsC.mobileVarTop":
    "将固定面板顶边定位在宿主导航栏下方。默认 top-14 对应族 56px（h-14）导航栏；导航栏更高时可传 top-20 等。",
  "demo.docsC.mobileWhen":
    "当需要在窄屏导航栏下方挂出一层固定玻璃下拉菜单时使用 MobileMenu。它刻意比 Drawer 轻量：无遮罩、不锁 body 滚动、不锁定焦点、不 portal——焦点与菜单项点击仍由宿主导航栏和链接管理。",
  "demo.docsC.modalBehDismissMatrix":
    "X 显示条件是 showClose && dismissible && onClose。遮罩关闭监听 mousedown，且要求 event.target === event.currentTarget、dismissible、onClose 和 !closing 同时成立——在面板内按下再移到遮罩松开不会误关。",
  "demo.docsC.modalBehEscape":
    "Escape 在 window 捕获阶段由共享覆盖层栈统一消费：最顶层先 preventDefault 并阻止传播再执行 onEscape。因此非可关闭 Modal 会为自己及所有下层浮层吞掉 Escape。",
  "demo.docsC.modalBehExitLock":
    "body 滚动锁通过 useScrollLock(render && !closing) 引用计数实现，退出动画一开始即释放；面板在 150ms animate-paper-out 期间带 inert 与 pointer-events-none。",
  "demo.docsC.modalBehFocus":
    "useDialogFocus 优先聚焦 [data-dialog-close]（即 X 按钮），否则聚焦 dialog 面板。Tab 在最顶层锁定层内循环；关闭时仅当焦点不在更新浮层内才恢复到先前元素。",
  "demo.docsC.modalBehPortal":
    "通过 createPortal 挂载到外层 Drawer 面板（data-zjs-overlay-panel）或 document.body。它在 children 外层提供 OverlayMenuHostContext，使内部 Popover portal 进 Modal 面板并共享层叠上下文。",
  "demo.docsC.modalExBlockTitle": "阻断式门禁与显式子级关闭动作",
  "demo.docsC.modalExBlockWhy":
    "同时设置 dismissible={false} 与 showClose，展示 X 依然被隐藏：子级显式确认按钮是唯一主动退出路径，同时 Escape 也不会漏给下层浮层。",
  "demo.docsC.modalExCloseTitle": "位于滚动正文之外的关闭 X",
  "demo.docsC.modalExCloseWhy":
    '使用 showClose、自定义 closeLabel 与 className="max-w-xl"。关闭按钮固定在内部滚动容器之外，并在打开时获得初始焦点。',
  "demo.docsC.modalInherit":
    "ModalProps 不继承 HTMLAttributes，也不转发 ref 或任意 DOM 属性（不透传 id、style、aria-describedby、onKeyDown）。请在 children 内的包裹元素上设置 id 与事件。",
  "demo.docsC.modalMatFragNote":
    "三者均从 @hezhijie0327/zjdesign/styles 导出（不在根入口）。自定义纸面仅在对话框层内组合 MODAL_PANEL，不要用于阅读卡片。",
  "demo.docsC.modalMatPanel":
    "paper-optics relative w-full rounded-card bg-paper text-left text-ink shadow-pop——静态漫射光层在减弱动效下也保留绘制。",
  "demo.docsC.modalMatScrim":
    "使用 SCRIM（bg-scrim-modal backdrop-blur-scrim，暖色 --scrim-modal 薄纱而非固定黑 --scrim）：MODAL_SCRIM 为 fixed inset-0 z-100；在 Drawer 内用 absolute inset-0 的 MODAL_SCRIM_PANEL。",
  "demo.docsC.modalMatScroll":
    "外层保留 overflow-visible 与 shadow-pop，保证关闭按钮和阴影不被裁切；只有内层以 rounded-[inherit] 滚动。",
  "demo.docsC.modalMatSummary":
    "Modal 承载在抬升的棉纸上供阅读，绝不使用半透明玻璃。不透明 bg-paper 加 paper-optics 漫射光层叠在暖色毛玻璃遮罩之上。",
  "demo.docsC.modalPropChildren":
    "渲染在内部 min-h-0 overflow-y-auto rounded-[inherit] 滚动容器中的正文。自行添加内边距（如 p-6），showClose 为 true 时右上角留出空间。",
  "demo.docsC.modalPropClassName":
    "通过 cn() 合并到 MODAL_PANEL 上，位于默认 max-w-lg 与 max-h-[calc(100dvh-3rem)] 之后，因此 max-w-* 覆盖会生效。",
  "demo.docsC.modalPropCloseLabel":
    "X IconButton 的无障碍标签；缺省时通过 useZjT 回退到内置 misc.close 文案（Close / 关闭）。",
  "demo.docsC.modalPropDismissible":
    "Escape、遮罩与 X 关闭的总开关。为 false 时 Modal 仍在覆盖层栈上注册 escapeEnabled: true，因此 Escape 会被吞掉而不会关闭下层浮层。",
  "demo.docsC.modalPropLabel":
    "写入 role=dialog 面板 aria-label 的无障碍名称（该面板同时带 aria-modal=true 与 tabIndex={-1}）。",
  "demo.docsC.modalPropOnClose":
    "关闭回调，由 Escape、遮罩 mousedown 和可选 X 按钮触发。类型上可选，但任何内置关闭路径都需要它才会执行。",
  "demo.docsC.modalPropOpen":
    "受控可见性开关。内部 useExitPresence(open) 让对话框在 150ms（DUR.fast）淡出结束后才卸载；关闭动效时立即移除。",
  "demo.docsC.modalPropShowClose":
    "可选 X 按钮（默认 false，与 Drawer 不同）。仅当 showClose && dismissible && onClose 时渲染，位于滚动内容容器之外。",
  "demo.docsC.modalVarBlock":
    "拦截 Escape、遮罩点击与 X 按钮。必须在 children 内提供调用 onClose 的显式动作（取消/确认知晓），避免用户被困住。",
  "demo.docsC.modalVarClose":
    "仅当 dismissible 与 onClose 同时存在时才在右上角挂载 X IconButton，并通过 data-dialog-close 获得初始焦点。",
  "demo.docsC.modalVarDismiss":
    "Escape 与遮罩 mousedown 都会通过 onClose 请求关闭。必须传入 onClose；即使 dismissible=true，省略 onClose 也不会关闭。",
  "demo.docsC.modalVarNested":
    "位于 Drawer 内时，Modal 通过 useOverlayPanel() portal 到抽屉面板内，并使用 absolute 遮罩使对话框相对抽屉居中而非视口。",
  "demo.docsC.modalWhen":
    "当需要在页面上方弹出居中决策、简短表单或专注阅读任务，并使用不透明棉纸承载时使用 Modal。它是基于 role=dialog div（非原生 <dialog>）的受控 open 对话框，宿主需在关闭回调中将 open 置回 false。",
  "demo.docsC.noteRowBehArrowGlyph":
    "尾部图标固定为 ArrowUpRight（size-4 shrink-0 text-ink-3 group-hover:text-accent）——符合族图标约定中 ArrowUpRight 表示跳往族内目的地（ExternalLink 专留给第三方 URL）。行悬停依赖 LIST_ROW 的 group 类。",
  "demo.docsC.noteRowBehDateFormat":
    'formatDateISO 通过按 "-" 切分字符串把 YYYY-MM-DD... 转成 YYYY/MM/DD（分段不符时原样返回）——纯字符串切片，不构造 Date，因此绝无跨时区日期偏移。<time> 文字用 META 等宽类加 text-xs sm:text-sm。',
  "demo.docsC.noteRowBehLinkProps":
    "LinkComponent 实际只收到 { href, className, children } 三个入参。若你的 SPA 链接需要 onClick 或 aria-current，请用闭包或小型包装组件在外部绑定，不要指望 NoteRow 传入。",
  "demo.docsC.noteRowBehSmallScreen":
    "sm（640px）以下：category 与 dateEnd 隐藏，标题从 sm:text-lg 降为 text-base，日期以 text-xs 保留可见，LIST_ROW 收紧间距与内边距（gap-4 px-5 到 sm:gap-6 sm:px-6）。锁/幻灯片图标和末尾 ArrowUpRight 保持可见。",
  "demo.docsC.noteRowBehSrLabels":
    "locked/deck 通过在标题旁放括号包裹的 sr-only 文本宣告含义（图标均 aria-hidden，也不额外加 title 悬浮提示）。若外围界面语言与包目录语言不同，请通过 labels 覆盖。",
  "demo.docsC.noteRowExMetaTitle": "PaperSheet 内的日期区间、幻灯片与加密索引行",
  "demo.docsC.noteRowExMetaWhy":
    "在 PaperSheet list 组合上演示 sm 断点控制的 dateEnd、category 以及 deck/locked 读屏标签——这正是已删除 NoteSheet 在 0.12 的替代写法。",
  "demo.docsC.noteRowInherit":
    'NoteRow 仅从 @hezhijie0327/zjdesign/paper 导出（不在主入口 "."），且不接收 id、style、onClick、target、rel 或 ref 透传——内部 Link 也只收到 href、className、children 三个参数。',
  "demo.docsC.noteRowMatCompose":
    "搭配 <PaperSheet list ...> 让 DIVIDE_LIST 分隔行；locked/deck 图标色为 text-accent（琥珀色），保持克制的语义用色。",
  "demo.docsC.noteRowMatFragNote":
    "LIST_ROW 和 META 从 @hezhijie0327/zjdesign/styles 导出，NoteRow.tsx 直接引入了这两个常量。",
  "demo.docsC.noteRowMatListRow":
    'LIST_ROW = "group flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-surface-2 sm:gap-6 sm:px-6"。自带 px-5/sm:px-6 内边距较宽——直接包 NoteRow 的 PaperSheet 外层不宜再叠厚重内边距（纸面给 p-2 或 p-3 甚至不补均可）。',
  "demo.docsC.noteRowMatMeta":
    'META = "font-mono text-xs text-ink-3" 加在带 shrink-0 sm:text-sm 的 <time> 上，使日期列不被挤压或折行。',
  "demo.docsC.noteRowMatSummary":
    "NoteRow 是以文字为主的纸面列表行：LIST_ROW 提供悬停底色与 group 悬停变色，META 以等宽数字锚定日期。",
  "demo.docsC.noteRowPropCategory":
    '分类文字渲染在 Tag size="xs" 内，类名为 "hidden shrink-0 sm:inline-flex"（640px 以下隐藏）。',
  "demo.docsC.noteRowPropClassName":
    "通过 cn(LIST_ROW, className) 合并到 <a>（或转发 className 的自定义 Link 根元素）上。",
  "demo.docsC.noteRowPropDate":
    'ISO 日期字符串（如 "2026-11-02"）；原样写入 <time dateTime={date}>，显示文本为 formatDateISO(date)。所有屏幕尺寸均可见。',
  "demo.docsC.noteRowPropDateEnd":
    '可选区间结束日期，渲染在 {date && ...} 块内、以 " – " 接在起始日期后。未传 date 时不显示；内层 span 带 hidden sm:inline。',
  "demo.docsC.noteRowPropDeck":
    "默认 falsy；为真时渲染 sr-only 幻灯片标签加 lucide Presentation 图标（size-3.5 shrink-0 text-accent，aria-hidden）。",
  "demo.docsC.noteRowPropHref":
    "传给 <Link href={href}> 的目标地址。使用真实路由哈希（#/...）或 URL，让 BareLink 的中键/新标签打开正常工作。",
  "demo.docsC.noteRowPropLabels":
    'locked/deck 的读屏文本：labels?.locked ?? t("post.locked")（Locked / 加密文章），labels?.deck ?? t("post.deck")（Slides / 幻灯片）。',
  "demo.docsC.noteRowPropLinkComponent":
    "组件类型：LinkComponent = (props: LinkProps) => ReactNode（来自 BareLink 模块）。通过 linkComponent ?? BareLink 回退到 BareLink。",
  "demo.docsC.noteRowPropLocked":
    '默认 falsy；为真时渲染 <span className="sr-only">(标签)</span> 加 Lock 图标（size-3.5 shrink-0 text-accent，aria-hidden），不是 tooltip。',
  "demo.docsC.noteRowPropTitle":
    '主标题放在 <span className="min-w-0 flex-1 truncate font-serif text-base font-medium text-ink ... sm:text-lg">——超长时省略号截断，不折行。',
  "demo.docsC.noteRowVarCategory":
    '可选 Tag size="xs" 标签，位于尾部图标前；带 hidden sm:inline-flex，在窄屏手机上隐藏。',
  "demo.docsC.noteRowVarDate":
    "date 渲染始终可见的 <time>；dateEnd 仅在同时传了 date 时才追加短横区间，且在 sm 以下隐藏。",
  "demo.docsC.noteRowVarFlags":
    "locked 显示琥珀色 Lock 图标，deck 显示琥珀色 Presentation 图标——各配一段括号包裹的 sr-only 读屏文本。",
  "demo.docsC.noteRowVarLink":
    "linkComponent 用符合 LinkComponent 契约的宿主 SPA 链接组件替换默认 BareLink（接收 href、className、children）。",
  "demo.docsC.noteRowWhen":
    "用于纸页上的日志/归档索引行。旧的 NoteSheet 组件封装已在 0.12 移除且属于禁止重新引入的硬删除名称——请改用 @hezhijie0327/zjdesign/paper 的 PaperSheet list 组合 NoteRow 子项（本路由的规范组件令牌是 NoteRow）。",
  "demo.docsC.outlineExRefsTitle": "带嵌套框架缩进的 BrowserOutline 引用行",
  "demo.docsC.outlineExRefsWhy":
    "包含真实的 e1/e2 与 f1e3 引用行，满足正则守卫从而渲染引用徽标、角色图标、框架缩进行与常驻复制按钮。",
  "demo.docsC.panelBehCloseHook":
    '关闭按钮带 data-dialog-close=""：外层 Modal/Drawer 的 useDialogFocus 激活时会查询 dialog.querySelector("[data-dialog-close]") 并优先聚焦它。在 Modal 内容顶部放带 onClose 的 PanelHeader，既能得到可见 X，又能让初始焦点落在该 X 上。',
  "demo.docsC.panelBehOpaqueSticky":
    "标题栏背景为不透明 bg-surface 加普通 border-b——刻意不用玻璃或 paper-optics，因此吸顶覆盖滚动行时不会出现半透明文字渗透或叠加渐变层。",
  "demo.docsC.panelBehParentOwnsState":
    "onClose 只是普通回调——点击它不会自动卸载 PanelHeader 或改变外层 open 状态，必须由你的回调更新状态。PanelHeader 不注册 Escape 监听也不加入覆盖层栈。",
  "demo.docsC.panelBehRightCluster":
    "仅当 (actions || onClose) 为真时渲染右簇（flex shrink-0 items-center gap-1）：先 actions 后关闭 IconButton。关闭图标为 size-4（16px）的 X，略小于 Modal/Drawer 的 size-4.5（18px）。",
  "demo.docsC.panelBehTextWrappers":
    "插槽外层标签固定：title -> h2，eyebrow -> p，subtitle -> p。不要往 eyebrow/subtitle 传块级 <div>、<p> 或 <section>（p 内非法嵌套），传纯字符串或行内 span/Badge。",
  "demo.docsC.panelExSlotsTitle": "全部插槽就位并自定义 closeLabel",
  "demo.docsC.panelExSlotsWhy":
    "按顺序展示 leading、eyebrow、subtitle、actions 与 onClose 的组合，并用自定义 closeLabel 替代默认 misc.close。",
  "demo.docsC.panelInherit":
    "PanelHeaderProps 只接收声明的 8 个属性（不透传 HTMLAttributes、ref、id 或 role）。标题是 h2——同页多个 PanelHeader 时注意 h2 标题层级不要与页面大纲冲突。",
  "demo.docsC.panelMatFragNote": "三个常量均从 @hezhijie0327/zjdesign/styles 导出并由 PanelHeader.tsx 直接引入。",
  "demo.docsC.panelMatOpaque":
    'PANEL_HEADER 自身无光学涂层；末尾关闭按钮是 IconButton 默认 variant="ghost"（ICON_BTN + PRESS，36px 圆钮，无玻璃）。',
  "demo.docsC.panelMatShell":
    'PANEL_HEADER = "flex shrink-0 items-center justify-between gap-3 border-b border-line bg-surface px-4 py-2.5"——横向 16px、纵向 10px 内边距，底部细线，不透明 bg-surface。',
  "demo.docsC.panelMatSummary": "PanelHeader 在实色表面条上组合扁平字体层级——层次与对齐靠间距与颜色令牌而非材质特效。",
  "demo.docsC.panelMatType":
    "标题用 CARD_TITLE_SM（font-serif text-base font-semibold tracking-editorial text-ink text-pretty）；眉题用 EYEBROW（font-mono text-xs uppercase tracking-[0.2em] text-ink-3）。",
  "demo.docsC.panelPropActions":
    '放在关闭按钮之前的末尾插槽，位于 <div className="flex shrink-0 items-center gap-1"> 内（如 Badge 或图钉 IconButton）。',
  "demo.docsC.panelPropClassName":
    '通过 cn(PANEL_HEADER, className) 合并到根 div——可用于 sticky top-0 z-10、className="border-b-0" 去掉底线，或微调背景。',
  "demo.docsC.panelPropCloseLabel":
    '关闭 IconButton 的无障碍标签，同时写入 aria-label 与 title。默认 closeLabel ?? t("misc.close")（Close / 关闭），随包语言自动切换。',
  "demo.docsC.panelPropEyebrow":
    '可选等宽眉题，渲染为 <p className={cn(EYEBROW, "mb-0.5")}>——EYEBROW 带 uppercase 与 0.2em 字距（适合短英文标签或简短分类）。',
  "demo.docsC.panelPropLeading":
    '可选前置视觉元素（头像、返回 IconButton、图标块），包在 <div className="shrink-0"> 中位于文字块之前。',
  "demo.docsC.panelPropOnClose":
    "头部关闭 IconButton 的点击回调。仅当 onClose 非空时渲染该按钮；PanelHeader 不会自行调用（Escape/遮罩由外层 Modal/Popover 负责）。",
  "demo.docsC.panelPropSubtitle":
    '可选浅灰副标题行，渲染为 <p className="mt-0.5 truncate text-xs text-ink-3">——单行省略号截断，不自动换行。',
  "demo.docsC.panelPropTitle":
    "必填标题节点，放在 <h2 className={CARD_TITLE_SM}>（font-serif text-base font-semibold tracking-editorial text-ink）内。保持行内文本类内容（字符串或行内 span）。",
  "demo.docsC.panelVarClose":
    '传入 onClose 会挂载带 X 与 data-dialog-close 的 ghost IconButton；closeLabel 设置它的 aria-label 和 title（默认 t("misc.close")）。',
  "demo.docsC.panelVarSlots":
    "leading 包在 shrink-0 容器里位于 min-w-0 文字块之前；eyebrow 在标题上方，subtitle 在下方（subtitle 超长省略）。",
  "demo.docsC.panelVarSticky":
    'PanelHeader 默认不吸顶——只带 shrink-0。加 className="sticky top-0 z-10"（或类似类）可将其固定在滚动卡片或弹层顶部。',
  "demo.docsC.panelVarTitleOnly":
    "只传 title 时左簇只有标题，右簇整体不渲染（actions 与 onClose 都为空）——不留空尾槽位。",
  "demo.docsC.panelWhen":
    "当卡片、Popover、抽屉面板或检查面板需要衬线标题加可选眉题、副标题、前置图标及末尾动作/关闭按钮的顶栏时使用 PanelHeader。它是纯展示标题栏（不自带焦点管理或开关状态）。",
  "demo.docsC.paperBehAsymmetricAngles":
    '三套角度公式：显式 ccw -> "-rotate-[0.35deg]"（-0.35°），显式 cw -> "rotate-[0.35deg]"（+0.35°）；auto -> cardTilt(seed) = seedHash(seed) % 2 === 0 ? "-rotate-[0.35deg]"（-0.35°）: "rotate-[0.45deg]"（+0.45°）。auto 的正角 +0.45° 刻意与 cw 的 +0.35° 不同。',
  "demo.docsC.paperBehAutoRules":
    '精确 tilt="auto" 规则：仅当 items.length === 1 && items[0]?.corner !== "center" 时应用 cardTilt(firstTapeSeed ?? "paper")。即 0 张胶带水平；1 张 start/end/省略 corner 倾斜；1 张 center 水平；2 张及以上始终水平（哪怕种子角度一致）。',
  "demo.docsC.paperBehNoSheetSeed":
    '0.12 版 PaperSheet 没有 seed 属性——给 PaperSheet 传 seed 会报 TypeScript 错误。seed 属于每个胶带项（tape={{ seed, corner }} 或 tapes=[{ seed }]），tilt="auto" 读取那张胶带的 seed。',
  "demo.docsC.paperBehTapesPrecedence":
    '优先级用空值合并 ?? 而非真值判断：传 tapes={[]} 也会覆盖 tape 并得到 0 张胶带（同时让 tilt="auto" 变水平）。每个 seed 请填互不相同的非空字符串以保证物理姿态稳定且 key 唯一。',
  "demo.docsC.paperBehThreeLayers":
    "精确 DOM 层级：(1) 外层 relative + tiltClass div（不裁剪，承载旋转）-> 兄弟节点 Tape（默认 w-28 宽）-> (2) 不裁剪的 .paper-contour 包装，连续 drop-shadow(...)（--paper-shadow-near、--paper-rim、--paper-shadow-far）沿下方轮廓投影 -> (3) 内层 div.paper-note（加修饰类、list、className），带 clip-path: var(--torn-note-clip) 与 background-image: var(--paper-optical-layers)。",
  "demo.docsC.paperExBlankTitle": "ruled + list 与 blank 屏蔽横线对比",
  "demo.docsC.paperExBlankWhy":
    "一侧展示真实的 28px 横线加 list 分割线，另一侧同时传 ruled 与 blank，验证 blank 生效且保留棉纸光学底。",
  "demo.docsC.paperExTorqueTitle": "auto 扭矩：单角胶带与成对胶带对比",
  "demo.docsC.paperExTorqueWhy":
    '在相同的 tilt="auto" 下对比单张非居中胶带（满足 cardTilt 倾斜条件）与两张胶带（强制水平），各胶带 seed 均不同。',
  "demo.docsC.paperInherit":
    "PaperSheetProps 不透传 HTMLAttributes，也没有 ref——只接收声明的 8 个属性。如需 data-testid 或 aria 属性，请在 PaperSheet 外包一层自己的 relative 容器（同时给负偏移胶带提供定位基准）。",
  "demo.docsC.paperMatContour":
    ".paper-contour 在胶带与纸面之间保持不裁剪，使多层 drop-shadow 滤镜贴合毛边透明轮廓投影，既不切掉胶带角也不产生矩形 box-shadow 边。",
  "demo.docsC.paperMatFace":
    ".paper-note CSS 直接设置 background-color: var(--paper)、background-image: var(--paper-optical-layers) 与 clip-path: var(--torn-note-clip)。它直接引用光学变量（与 paper-optics 工具类同源），而不是挂 Tailwind 的 paper-optics 类名。",
  "demo.docsC.paperMatFragNote":
    "DIVIDE_LIST 是 PaperSheet.tsx 唯一直接引入的 fragment（来自 @hezhijie0327/zjdesign/styles）。胶带的 TAPE fragment 由内部 Tape 子组件自行应用。",
  "demo.docsC.paperMatList":
    'DIVIDE_LIST = "divide-y divide-line/70" 在直接子节点间加分隔细线（注意 Tailwind divide-y 作用于 DOM 直接兄弟节点，复合组件内部分支请留意结构）。',
  "demo.docsC.paperMatSummary":
    "PaperSheet 是内容用纸而非描边卡片：棉纸不透明、漫射受光，轮廓阴影沿毛边投影，纸胶带层不被裁剪。",
  "demo.docsC.paperPropBlank":
    "屏蔽 ruled 并选择 .paper-note--blank。核实的 CSS 现状：当前 paper.css 中 --blank 重声明了与基础 .paper-note 完全相同的 background-color: var(--paper) 和 background-image: var(--paper-optical-layers)——视觉上是平整无横线棉纸（并没有额外色晕层）。",
  "demo.docsC.paperPropChildren":
    "渲染在毛边裁剪 .paper-note 面内。交互元素自然在文档流中位于光学底层之上；PaperSheet 不会覆盖子元素的文字颜色。",
  "demo.docsC.paperPropClassName":
    "经 cn() 合并到内层 .paper-note 面（与基础类及修饰类一起），因此 p-5 或宽度类直接作用于纸面。外层胶带/倾斜包装没有单独的 class 属性。",
  "demo.docsC.paperPropList":
    '把 DIVIDE_LIST（"divide-y divide-line/70"）追加到 .paper-note 内层面。它只加行间边框不加行内边距——请给子元素自带 px/py。',
  "demo.docsC.paperPropRuled":
    "仅当 ruled && !blank 时加 .paper-note--ruled 修饰类。横线间距为 calc(var(--prose-size) * var(--prose-leading)) 的 repeating-linear-gradient——默认 1rem * 1.75 令牌下为 28px。",
  "demo.docsC.paperPropTape":
    '单张胶带对象 { seed: string; corner?: TapeCorner; className?: string }。其 className 经 cn() 合并在 PaperSheet 默认的 "w-28 bg-accent-soft/80" 之后。',
  "demo.docsC.paperPropTapes":
    "多胶带数组，以 React key={t.seed} 渲染——每一项 seed 必须互不重复，否则会触发 React 重复 key 警告。有效列表计算为 items = tapes ?? (tape ? [tape] : [])。",
  "demo.docsC.paperPropTilt":
    "外层包装旋转预设。ccw/cw 为对称 ±0.35°，auto 则用非对称 cardTilt(seed)（-0.35° 或 +0.45°）且仅限单张非 center 胶带。",
  "demo.docsC.paperVarBlank":
    "选择 .paper-note--blank 并屏蔽 ruled（判断条件为 ruled && !blank）。保留基础棉纸与光学层。",
  "demo.docsC.paperVarRuledList": "ruled 加 28px 正文行距横线；list 在直接子行之间加 DIVIDE_LIST 细分割线。",
  "demo.docsC.paperVarTape":
    "单胶带便捷写法与多角数组。只要 tapes 非 null/undefined 就由 tapes 优先——即便传 tapes={[]} 也会屏蔽 tape。",
  "demo.docsC.paperVarTilt":
    "none（0°）、ccw（-0.35°）、cw（+0.35°）或 auto（仅在恰好一张非 center 胶带时按种子加扭矩）。多胶带与 center 胶带在 auto 下保持水平。",
  "demo.docsC.paperWhen":
    '当需要承载漫射光、轮廓阴影和可选确定性纸胶带的毛边棉纸便笺、备忘或索引卡时使用 PaperSheet。内容默认保持水平（tilt="none"）；纸胶带作为兄弟节点位于毛边裁剪面之外。',
  "demo.docsC.popBehDismiss":
    "外部监听：pointerdown（捕获）豁免面板、锚点以及仅通过 aria-controls 关联的 listbox；wheel 豁免 ctrlKey 捏合缩放与零增量；touchmove 与 resize 也会关闭。Escape 只关闭最顶层覆盖层；trapFocus=false 且无 body 滚动锁。",
  "demo.docsC.popBehFocusRestore":
    "焦点恢复在 open 或 render 变 false 的 effect 中执行——即 open 刚变 false 时——恢复到首次打开时的活动元素。若父组件在 open 仍为 true 时直接卸载 <Popover>，不会触发该恢复逻辑。",
  "demo.docsC.popBehHost":
    "Portal 优先级为 container ?? useOverlayMenuHost() ?? document.body。Modal 提供 OverlayMenuHost 让内部 Popover 挂进 Modal 面板；而直接在 Drawer（非 Modal）内的 Popover 默认 portal 到 document.body，除非传 container。定位通过 fixedStyleInContainer 适配受限宿主。",
  "demo.docsC.popBehScroll":
    "捕获阶段 scroll 在外层滚动时平滑跟随重定位，仅当锚点脱离文档、尺寸为 0x0、超出 8px 视口边距或不再与裁剪祖先矩形相交时关闭。bodyRef 下方仍有隐藏内容时显示吸底滚动渐隐提示。",
  "demo.docsC.popBehSizing":
    "默认尺寸：w-76（304px）宽、内联 maxWidth = vw - 16、内联 maxHeight = min(384, max(120, round(room - 8)))，外加 CSS max-h-[min(calc(100dvh-9rem),24rem)]。位于 [data-zj-bar] 内的锚点按整条栏底/顶定位。面板在布局 effect 计算位置前先 visibility:hidden，随后随 rAF 合并的滚动帧重定位。",
  "demo.docsC.popExMenuTitle": "锚定无标题菜单与可切换触发器",
  "demo.docsC.popExMenuWhy":
    "把 ref={anchorRef}、aria-expanded、aria-controls 与切换 onClick 连成一体。外部 pointerdown 忽略锚点点击，因此触发器自身开关状态不会与关闭逻辑打架。",
  "demo.docsC.popExTitleTitle": "带 role 的标题纸面设置弹层",
  "demo.docsC.popExTitleWhy":
    '传入 title 切换为不透明纸面并挂载 PanelHeader 关闭按钮，同时显式传入 role="dialog"（因 Popover 默认省略 ARIA role）。',
  "demo.docsC.popInherit":
    "PopoverProps 不继承 HTMLAttributes，也没有 ref 属性。只显式接收 id、role、style、className、onKeyDown 与 children——其他 aria-*（如 aria-labelledby）需放在子元素上。",
  "demo.docsC.popMatFragNote":
    "从 @hezhijie0327/zjdesign/styles 引入 MENU 和 GLASS。GLASS_STRONG 是 MENU 的基础；不要在 Popover 子内容里再叠一层圆角玻璃壳。",
  "demo.docsC.popMatGlass":
    "GLASS = glass-optics border border-glass-line bg-glass shadow-glass 加 backdrop 模糊/饱和。其 bg-glass 底色来自 --glass-bg（light 70% / dark 68% / black 76%），不是 78%；light/dark 下的 78% 是 --glass-line 细描边（black 下为 95%）。作为对比，GLASS_STRONG / MENU 的 bg-glass-strong 底色在各主题均为 92%。此处只搭配 rounded-menu（无 p-1），内边距由子内容负责。",
  "demo.docsC.popMatMenu":
    'MENU = cn(GLASS_STRONG, "rounded-menu p-1")：92% 强玻璃、glass-optics 静态折射、rounded-menu 圆角与 4px 内边距，适合菜单行。',
  "demo.docsC.popMatSummary":
    "Popover 对浮动菜单遵循族的玻璃材质规则，承载带标题表单或设置时切换为不透明纸面。阅读对话框从不使用这些玻璃配方。",
  "demo.docsC.popMatTitled":
    "带标题面板使用 rounded-menu border border-line bg-surface paper-optics p-0 shadow-pop。吸底滚动渐隐提示从 from-surface 过渡而非 from-glass-strong。",
  "demo.docsC.popPropAlign":
    "在非 matchAnchorWidth 且未宽幅钉住时设置相对锚点的交叉轴对齐。最终水平位置始终限制在 [8, vw - 8 - width] 内。",
  "demo.docsC.popPropAnchorRef":
    "指向触发元素的 ref。外部点击关闭会忽略落在该锚点内的按下事件（因此触发器可切换开关），定位与滚动可见性也测量它的矩形。",
  "demo.docsC.popPropChildren":
    '面板正文内容，包裹在 min-h-0 flex-1 overflow-y-auto overscroll-contain 滚动层内。内容结构不受限制，但若自设 role="menu" 需自行提供合规的 menuitem 子项。',
  "demo.docsC.popPropClassName":
    "合并到 fixed 面板上（基础类含 flex flex-col overflow-hidden overscroll-contain，非 matchAnchorWidth 或非宽幅钉住时含 w-76）。",
  "demo.docsC.popPropContainer":
    "Portal 宿主覆盖。优先级为显式 container ?? 外层 Modal 的 overlayMenuHost ?? document.body。传入原生 <dialog> 或自定义顶层容器可让 Popover 共享其顶层/层叠上下文。",
  "demo.docsC.popPropFocusOnOpen":
    "为 true 时打开后若焦点尚未在面板内，则移到面板内第一个可聚焦子元素（否则聚焦 tabIndex={-1} 的面板）。默认 false 保持焦点在触发器上。",
  "demo.docsC.popPropId":
    "放在浮动面板 div 上的可选 id——在触发器上通过 aria-controls 引用它并配合 aria-expanded={open}。",
  "demo.docsC.popPropMatchWidth":
    "将面板内联宽度匹配为 anchorRect.width（四舍五入）。适合选择器式触发器；最大/最小高度与定位逻辑保持不变。",
  "demo.docsC.popPropOnClose":
    "在最顶层 Escape、外部 pointerdown/wheel/touchmove、window resize 或滚动导致锚点离开可视范围时调用。必须更新宿主的 open 状态。",
  "demo.docsC.popPropOnKeyDown":
    "挂在面板 div 上的 React keydown 回调——用于自行实现菜单 ArrowUp/ArrowDown 焦点遍历，因为 Popover 本身不实现菜单键盘模型。",
  "demo.docsC.popPropOpen":
    "受控打开状态。Popover 内部执行 useExitPresence(open)（150ms），open=false 时立即播放 animate-glass-out 并置 inert，淡出结束后才卸载。",
  "demo.docsC.popPropRole":
    '浮动包装层上的显式 ARIA role（例如设置/表单传 "dialog"）。默认省略——带标题的 Popover 也不自带 role，请在触发器上配合 aria-haspopup/aria-expanded。',
  "demo.docsC.popPropSide":
    "首选方位：auto 默认放下方，当 roomBelow < panelHeight + 8 且上方空间更大时翻到上方（宽幅钉住面板使用 160px 空间启发式）。",
  "demo.docsC.popPropStyle":
    "内联样式在计算出的 fixed 位置与玻璃自定义属性之后合并——调用方的 maxHeight 等属性会覆盖 Popover 测量出的默认上限。",
  "demo.docsC.popPropTitle":
    "通过 <PanelHeader title={title} onClose={onClose} /> 渲染吸顶标题（不透传 closeLabel，因此 X 使用目录 misc.close）。会将材质切换为纸面。",
  "demo.docsC.popPropVariant": "仅作用于无标题面板的玻璃配方。传入 title 时忽略，因为带标题面板固定使用不透明纸面。",
  "demo.docsC.popVarGlass":
    '更轻的无标题玻璃：cn("rounded-menu", GLASS) 使用 bg-glass（--glass-bg：light 下为 --surface 的 70%，dark 下为 68%，black 下为 --surface-2 的 76%）并叠加 glass-optics——不带 p-1 内边距。需要 92% bg-glass-strong 强玻璃时请用默认 strong / MENU 变体。',
  "demo.docsC.popVarMatch":
    "将内联 width 设为锚点的整数像素宽度并跳过默认 w-76（304px）宽度类；此模式下忽略 align 偏移。",
  "demo.docsC.popVarStrong":
    "默认无标题表面：MENU 片段（GLASS_STRONG + rounded-menu p-1），92% 强光学玻璃加 glass-optics 折射，自带内边距。",
  "demo.docsC.popVarTitled":
    "从玻璃切换为不透明的 rounded-menu border-line bg-surface paper-optics p-0 shadow-pop，并在顶部渲染带关闭 X 的 PanelHeader。",
  "demo.docsC.popWhen":
    "当需要锚点附着的菜单、筛选条或紧凑设置，且在外部交互时关闭、不锁定 Tab 也不锁定页面滚动时使用 Popover。模态决策用 Modal；导航选项列表用 Dropdown/Select。",
  "demo.docsC.rCardsBehPaperChips":
    'PaperCard 固定顺序底部芯片：PDF（CHIP_META_ACCENT，有 pdf_url 时）、HTML（CHIP_META_OUTLINE，有 html_url 时）、DOI（CHIP_META_OUTLINE 加等宽字，有 doi 时）、Altmetric 链接（https://www.altmetric.com/details/doi/<doi>），外加 Tag size="xs" 的 #tag。DOI 链接基址去掉 globals.doi_resolver 末尾斜杠并在非 http 开头时补 "https://"——doi_resolver 保持字符串（无 DOI 时 "" 也可以）。这些外部链接固定 target="_blank" rel="noreferrer"（不随 results_on_new_tab 切换）。',
  "demo.docsC.rCardsBehPaperMeta":
    "PaperCard 元信息行使用 META_ROW_SWIPE（单行可横向滑动条），依次显示 formatDate 格式化日期、作者（authors 前 3 位，超过 3 位加本地化 et_al，无则回退 author）、期刊卷期页信息（journal/vol/no/pages）与 comments。仅当 result.content_html 非空时渲染摘要 Snippet。缩略图为 h-28 w-28（112px）ThumbZoomButton。",
  "demo.docsC.rCardsBehProductMeta":
    "ProductCard 在 MetaLine 中按存在与否追加：price（font-semibold text-ink 加标签图标）、shipping（卡车图标）、source_country（地球图标）。缩略图用 h-28 w-28 ThumbZoomButton。结构克制——不内置购物车或历史价格组件。",
  "demo.docsC.rCardsBehSnippetFallbacks":
    '摘要回退因卡而异：DefaultCard 和 VideoCard 的 Snippet 传 result.content_html || t("no_description")（空摘要时显示无描述文案），而 PaperCard 只在 content_html 非空时渲染 Snippet，ProductCard 也只在 content_html 非空时渲染。不要再把这些卡片包进另一层卡片——TextResultCard 已画好自然高度的 RESULT_CARD（CARD_FLAT p-3）。',
  "demo.docsC.rCardsBehVideoIframe":
    "内嵌播放必须有 result.iframe_src——只把视频播放页地址填到 url 不会开启预览。iframe_src 挂载 MediaEmbed。仅有普通网页链接没有 iframe_src 的视频按普通链接卡片呈现。",
  "demo.docsC.rCardsBehVideoModes":
    "两种缩略图布局：无缩略图时 -> CHIP_META_OUTLINE 播放按钮以 aria-pressed={previewOpen} 切换内联 MediaEmbed lazy={false}；有缩略图时 -> 右侧 w-40 槽位放 aspect-video 缩略图链接（支持 eager），有 iframe_src 时上面叠 TILE_ACTION_DARK 播放圆盘。点击播放后换成带独立关闭按钮的 TilePreviewOverlay + MediaEmbed。",
  "demo.docsC.rCardsInherit":
    "CardProps 声明在 src/results/cardParts.tsx（以类型形式从 /results 导出）。这些卡片仅从 @hezhijie0327/zjdesign/results 导出（不在主入口），且 CardProps 不含 className 或 ref。",
  "demo.docsC.rCardsMatChips":
    "CHIP_META_ACCENT 突出首选学术动作（PDF），次级链接用 CHIP_META_OUTLINE——轻量元信息芯片而非厚重印章。",
  "demo.docsC.rCardsMatFragNote":
    "META_ROW_SWIPE、CHIP_META_ACCENT、CHIP_META_OUTLINE 与 TILE_ACTION_DARK 均在 src/styles/fragments.ts 中核实。共享 RESULT_CARD 派生自 CARD_FLAT，但常量本身位于 cardParts.tsx。",
  "demo.docsC.rCardsMatPlayDisc":
    "TILE_ACTION_DARK 是注册在案的画面上方深色圆盘（bg-scrim text-white，悬停变强调色底），用于视频缩略图上的播放钮——属于被允许的固定深色媒体叠加豁免。",
  "demo.docsC.rCardsMatSummary":
    "垂直卡片复用平面 CARD_FLAT 结果壳（覆盖为 p-3，自然内容高度、无 min-h 下限），切换类别时保持统一紧凑卡片节奏；用强调/描边元信息芯片区分文献动作与媒体播放圆盘。",
  "demo.docsC.rCardsMatSwipe": "META_ROW_SWIPE 让冗长作者/期刊列表单行横向触摸滑动，避免折行撑高元信息区。",
  "demo.docsC.rCardsPropAutoOpenMap":
    "共享 CardProps 中为地图模板 ResultCard 准备的字段；PaperCard、VideoCard、ProductCard 三者都忽略它。",
  "demo.docsC.rCardsPropEager":
    "VideoCard（缩略图加载）与 DefaultCard 会使用 eager，但当前源码中 PaperCard 和 ProductCard 忽略它（它们的 ThumbZoomButton 调用没有传 eager）。",
  "demo.docsC.rCardsPropGlobals":
    "GlobalData 线路配置——用于 results_on_new_tab 链接行为及 PaperCard 的 doi_resolver。虽然每张卡运行时只读少数字段，TypeScript 仍要求传完整 GlobalData 对象。",
  "demo.docsC.rCardsPropResult":
    "ResultItem 线路数据——PaperCard 读取 authors/author、journal、volume、number、pages、comments、tags、doi、pdf_url、html_url、content_html；VideoCard 读取 length_display、author、views、iframe_src、thumbnail、content_html；ProductCard 读取 price、shipping、source_country、content_html、thumbnail。",
  "demo.docsC.rCardsVarCardProps": "DefaultCard、PaperCard、VideoCard、ProductCard 原样共享 CardProps。",
  "demo.docsC.rCardsVarPaper": "PaperCard：作者/期刊元信息行、可选摘要、PDF/HTML/DOI/Altmetric 芯片与 #标签。",
  "demo.docsC.rCardsVarProduct": "ProductCard：元信息行带价格/运费/国家图标及可选摘要与缩略图。",
  "demo.docsC.rCardsVarVideo": "VideoCard：仅当 result.iframe_src 非空才可内嵌播放；缩略图加播放圆盘或描边播放按钮。",
  "demo.docsC.rCardsWhen":
    "按搜索垂直类别选用专用卡片：学术论文用 PaperCard，带可选内嵌播放的视频结果用 VideoCard，商品用 ProductCard。三者共享同一个导出的 CardProps 接口与 TextResultCard 外壳——下方 API 记录这个共享的 CardProps（在 cardParts.tsx 中核实）。",
  "demo.docsC.rFlowBehCardListKeys":
    'CardList 内联属性：{ entries; globals; selected; autoOpenMap? (默认 false); spaced? (默认 true); renderItem? }。selected 与 entry.index（全局索引）比较而非数组位置。默认 ResultCard 传 autoOpenMap={result.template === "map" && index === firstMapIndex}（只有第一个地图条目自动展开！）和 eager={index < 4}。spaced={false} 去掉 space-y-3 列表间距。',
  "demo.docsC.rFlowBehEntriesOf":
    "entriesOf(results) 是纯函数（不是组件），返回 results.map((result, index) => ({ result, index }))——CardListEntry 接口未从 /results 导出（可用 ReturnType<typeof entriesOf> 推导）。CardList 的 React key 用内容标识（url || title_text || String(index) 加 NUL 与出现次数后缀处理重复 URL）而非裸下标。renderItem 回调收到 (result, entry.index)，第二参是全局 entry.index。",
  "demo.docsC.rFlowBehMixedCategories":
    'MixedFlow 把 STRIP_CATEGORIES（源码核实共 9 个字符串："images"、"stock images"、"videos"、"music"、"files"、"movies"、"packages"、"apps"、"products"）折叠成横向条带，插在该类别首个结果的位置；非条带结果保持原始顺序。非条带项包在 ResultRow 中（selected === entry.index）并用 ResultCard eager={entry.index < 4}。',
  "demo.docsC.rFlowBehMixedSwitch":
    '每条类别条带是 <section aria-label={label}>，含翻译标题（cat_<category> 回退首字母大写类别名）、结果数和带 aria-pressed={expanded}（初始 false）的 Button。点击切换 Collection 的 variant 在 "strip" 与 "grid" 之间——属于布局模式开关（aria-pressed），不是展开收起（aria-expanded），条目保持挂载。',
  "demo.docsC.rFlowMatFragNote":
    "OUTLINE_PILL 由 InfiniteScrollSentinel.tsx 直接使用；CHIP_OUTLINE_SM 系列由 MixedFlow.tsx 使用。均从 @hezhijie0327/zjdesign/styles 导出。",
  "demo.docsC.rFlowMatPill":
    'OUTLINE_PILL = inline-flex rounded-full border border-line bg-surface px-4 py-2 text-control——手动加载更多按钮皮肤（错误重试按钮用 Button variant="outline"）。',
  "demo.docsC.rFlowMatStripChip":
    "MixedFlow 条带头部切换按钮使用 CHIP_OUTLINE_SM 加 CHIP_OUTLINE_SM_ACTIVE / CHIP_OUTLINE_SM_IDLE 状态与 PRESS。",
  "demo.docsC.rFlowMatSummary": "分页尾部控件使用页面底色上的安静描边胶囊与分隔线——列表页脚不套厚重卡片壳。",
  "demo.docsC.rFlowVarCardList":
    "CardList 接收 entriesOf(results) 生成的 entries，spaced 默认 true，selected 与 entry.index 比较。",
  "demo.docsC.rFlowVarMixed":
    "MixedFlow 内联属性：{ results, globals, selected, autoOpenMap }——四个全部必填，autoOpenMap 没有默认值。",
  "demo.docsC.rFlowVarSentinel": "融合 IntersectionObserver 自动加载与手动“加载更多”按钮的四态尾部哨兵。",
  "demo.docsC.rFlowWhen":
    "当需要把图片、视频、商品等网格型垂直类别折叠成横向条带同时保留普通结果顺序时用 MixedFlow；需要带全局索引的统一卡片列表用 CardList；列表尾部自动/手动加载下一页用 InfiniteScrollSentinel。",
  "demo.docsC.rRowBehCardProps":
    "DefaultCard（以及 PaperCard/VideoCard/ProductCard）接收导出的 CardProps 接口：{ result: ResultItem; globals: GlobalData; autoOpenMap?: boolean; eager?: boolean }。DefaultCard 用 eager 控制缩略图立即加载，忽略 autoOpenMap（只有 ResultCard/CardList 对地图卡读取它）。",
  "demo.docsC.rRowBehInlineProps":
    '精确外层类：cn("rounded-card", selected && "bg-surface ring-1 ring-accent-strong") 加 data-hotkey-index 属性。不加内边距、未选中不加边框，也刻意不做淡入动画，保证键盘选择即时响应。',
  "demo.docsC.rRowBehResultItemWire":
    "ResultItem 线路类型有 9 个非可选必填字段：template、url、title_html、title_text、content_html、content_text、engines（string[]）、category、priority（除 engines 外均为 string）。卡片按存在与否读取 score、pretty_url、favicon、thumbnail、published_date、doi/pdf_url/html_url 等。title_html 与 content_html 通过 dangerouslySetInnerHTML 渲染——信任的是上游已消毒的 SearXNG 线路 HTML，切勿传入未消毒用户 HTML。链接打开方式读取 globals.results_on_new_tab。",
  "demo.docsC.rRowBehTextCardShell":
    'DefaultCard 渲染 TextResultCard：<article> 使用本地常量 RESULT_CARD = cn(CARD_FLAT, "group relative scroll-mt-32 p-4 transition-colors dur-base hover:border-ink-3/40")（内边距覆盖为 p-3），自然内容高度（无 min-h 下限，与资料行一致），result.priority === "low" 时用 bg-surface-2 底色。内部依次是 PrettyUrl（pretty_url 为空返回 null）、Title（title_html）、MetaLine、2 行 Snippet（默认 clampLines=2 且 reserveSpace={false}，仅溢出时显示查看更多，chipToggle；content_html 为空时回退 t("no_description")）。有缩略图（h-24 w-28 sm:w-40）时文字列上限 max-w-2xl。',
  "demo.docsC.rRowBehThumbAndEmbed":
    '当 result.iframe_src 或 result.audio_src 非空时，DefaultCard 在底部渲染展开芯片（CHIP_META_OUTLINE 带 aria-expanded）：iframe_src 展开内联 EmbedFrame，audio_src 挂载 AudioPlayer；音频出错切换为 role="alert" 提示，收起即停止播放/嵌入。缩略图使用 ThumbZoomButton 支持点击放大。本文档不另加 API 示例卡片，因为诚实的 DefaultCard 示例在 TS 下需要完整 40 多个字段的 GlobalData——上方 Playground 已用完整线路夹具挂载了可交互选择的结果行。',
  "demo.docsC.rRowInherit":
    "ResultRow 参数是内联匿名类型（{ index: number; selected: boolean; children: ReactNode }）——/results 上没有导出的 ResultRowProps 类型。它只渲染普通 div，无 ARIA role、无 aria-selected、不转发 ref；选中态仅在视觉上表达，除非宿主另行向读屏播报活动行。",
  "demo.docsC.rRowMatChip":
    "媒体展开芯片用 CHIP_META_OUTLINE（20px 档紧凑圆角描边元信息芯片），让内嵌播放/嵌入开关在视觉上从属于结果标题。",
  "demo.docsC.rRowMatFragNote":
    "CARD_FLAT 与 CHIP_META_OUTLINE 从 @hezhijie0327/zjdesign/styles 导出。不要把 RESULT_CARD 当作 styles fragment——虽然 /results 也导出了 RESULT_CARD 值，它定义在 cardParts.tsx 而非 fragments.ts。",
  "demo.docsC.rRowMatSelected":
    "选中态用 bg-surface 上的 ring-1 ring-accent-strong——琥珀细环清晰且不改变布局、不动画 box-shadow。",
  "demo.docsC.rRowMatShell":
    'CARD_FLAT = "rounded-card border border-line bg-surface" 来自 styles——本地常量 RESULT_CARD 在其上合并内边距、悬停与 scroll-mt（RESULT_CARD 定义在 cardParts.tsx，不在 fragments.ts）。',
  "demo.docsC.rRowMatSummary":
    "结果卡片放在平整象牙白 surface 纸面（CARD_FLAT）上，不用玻璃或有色底（低优先级 surface-2 与选中 ring 除外）。外层选中环由 ResultRow 负责。",
  "demo.docsC.rRowPropChildren": "直接渲染在无框包装内的结果卡片节点——约定放一个自带外壳的 DefaultCard（或专用卡片）。",
  "demo.docsC.rRowPropIndex":
    "写入外层 div data-hotkey-index={index} 的快捷键/导航索引。与 CardList 配合时应传全局 entry.index（而非局部数组下标）。",
  "demo.docsC.rRowPropSelected":
    '必填布尔值（无默认）。为 true 时在外层 rounded-card 上加 "bg-surface ring-1 ring-accent-strong"。',
  "demo.docsC.rRowVarCard":
    "共享 CardProps { result, globals, autoOpenMap?, eager? }（DefaultCard 忽略 autoOpenMap）。",
  "demo.docsC.rRowVarEmbed": "卡片底部芯片以 aria-expanded 切换内嵌 iframe 或 AudioPlayer。",
  "demo.docsC.rRowVarSelected": "立即应用 bg-surface ring-1 ring-accent-strong（无淡入延迟）。",
  "demo.docsC.rRowVarWrapper": "只带 rounded-card、选中 ring 与 data-hotkey-index 的无框 div。",
  "demo.docsC.rRowWhen":
    "使用 ResultRow 作为 DefaultCard 等结果卡片外的选中态/快捷键包裹层。ResultRow 自身不画卡片外壳；卡片边框与底色由 DefaultCard 提供。本页是 DefaultCard 和 ResultRow 的规范归属路由。",
  "demo.docsC.relAccordion": "基于 disclosure 语义与族动效令牌的分组折叠面板。",
  "demo.docsC.relActionDock": "紧凑的图标加文字动作条，支持切换项或展开项。",
  "demo.docsC.relAlert": "页面内联状态横幅，ARIA live 角色由色调固定决定。",
  "demo.docsC.relAppShell": "完整族应用外壳，负责跳转链接、头部插槽、移动端导航面板、页脚与 BackToTop。",
  "demo.docsC.relBackToTop": "滚动越过阈值后出现在视口角部的悬浮回顶按钮。",
  "demo.docsC.relButton": "基础印章与字段按钮原子，定义 variant、size 与按压动效契约。",
  "demo.docsC.relCapList": "更高层的截断列表组合，将可见行与溢出展开控件配对。",
  "demo.docsC.relCardGallery": "超越通用网页行的专用搜索结果卡片（论文、商品、代码等）。",
  "demo.docsC.relChatBits": "ChatHeader 与 LoadingDots 轻量会话头部原语。",
  "demo.docsC.relChatSpine": "完整的 ChatMessage/ChatList/Composer 会话主链组合。",
  "demo.docsC.relClampReveal": "按像素高度截断并带底部渐变遮罩与展开/收起胶囊按钮的组件。",
  "demo.docsC.relCollapse": "基于 0fr 到 1fr 网格高度的展开收起原语，默认保持子节点挂载。",
  "demo.docsC.relConfirm": "基于 Modal 预置的单问题决策对话框，由取消与危险/主操作确认组成。",
  "demo.docsC.relConfirmDialog": "固定取消/确认按钮配对的单问题 Modal 封装，不包裹 form。",
  "demo.docsC.relCopyButton": "支持字符串或异步取值的剪贴板按钮，提供图标替换或 Toast 反馈。",
  "demo.docsC.relDrawer": "停靠在末端的纸质侧面板，适合次级任务与检查栏。",
  "demo.docsC.relDropdown": "带键盘首字母匹配与菜单项角色的下拉选项列表。",
  "demo.docsC.relEmptyMeta": "搜索空态、拼写纠正与建议胶囊组件。",
  "demo.docsC.relFooter": "共享 MEASURE 轨道上的标准细线页脚带。",
  "demo.docsC.relFormDialog": "基于 Modal 的表单组合，支持原生隐式提交且 busy 只锁定提交按钮。",
  "demo.docsC.relImageAtom": "带说明文字、立即加载、淡入与回退插槽的 Image 原子，用于查看器舞台内部。",
  "demo.docsC.relImageAtomShort": "基础图片原子，提供加载状态、回退插槽与可选说明文字。",
  "demo.docsC.relImageResultsGrid": "搜索结果图片网格，打开 results 域的 ImageLightbox 桌面查看器。",
  "demo.docsC.relInfoboxComp": "带截断属性表、图片与建议胶囊的知识信息框卡片。",
  "demo.docsC.relInput": "带 field-optics 光学质感的基础文本输入框，适合表单对话框。",
  "demo.docsC.relLightboxDirect": "并排对比受控 Lightbox 外壳、挂载驱动的 LightboxViewer 与 results 桌面查看器。",
  "demo.docsC.relLightboxRoot": "通过容器内图片与图块点击委托打开 LightboxViewer 的画廊根容器。",
  "demo.docsC.relMarkdown": "报告与回答表面内部使用的包内 Markdown 渲染器。",
  "demo.docsC.relMeter": "带值域夹取与 scaleX 动画的无障碍 meter 原子。",
  "demo.docsC.relMobileChrome": "共享固定高度预算的移动端安全区与底部标签栏原语。",
  "demo.docsC.relMobileChromeShort": "面向小屏外壳的移动端安全区与底部标签栏配套组件。",
  "demo.docsC.relMobileMenu": "窄屏使用的就地固定玻璃导航面板，不带模态遮罩。",
  "demo.docsC.relModal": "位于暖色毛玻璃遮罩上的居中纸质对话框，接入覆盖层栈焦点与 Escape 管理。",
  "demo.docsC.relMonitorFrame":
    "哑光 paper-optics 监视器外壳，接缝条透明以呈现连续材质，内置纯黑画面井并容纳 ActionDock。",
  "demo.docsC.relNoteRow": "纸质索引行，组合 ISO 日期、标题、可选标记与末尾 ArrowUpRight。",
  "demo.docsC.relPageFrame": "有界正文轨道加可选 4px 网格起点/末端侧栏，与 MEASURE 边缘对齐。",
  "demo.docsC.relPanelHeader": "不透明卡片与面板标题栏，提供可选关闭动作与标题插槽。",
  "demo.docsC.relPaperSheet": "毛边棉纸页，组合确定性纸胶带、扭矩倾斜与可选横线。",
  "demo.docsC.relPopover": "锚点定位的浮动面板，适合菜单与紧凑设置，不启用模态焦点锁定。",
  "demo.docsC.relPostmark": "用于纸质档案与归档印记的实体邮戳组件。",
  "demo.docsC.relReader": "将限宽正文与目录导航配对的长文阅读组合。",
  "demo.docsC.relReportPaper": "./ai 上带邮戳、元信息行与操作页脚的报告级纸张容器。",
  "demo.docsC.relResultCardsScene": "由线路数据驱动的 PaperCard、VideoCard 与 ProductCard 卡片。",
  "demo.docsC.relResultRowsScene": "ResultRow 包裹层与 DefaultCard 选中态及内嵌播放开关。",
  "demo.docsC.relResultsAnswers": "涵盖天气、股票、单位、翻译与计算器的插件答案层。",
  "demo.docsC.relResultsFlow": "混合类别流、CardList 与无限滚动哨兵状态。",
  "demo.docsC.relResultsImageGrid": "results 域图片网格，内置桌面灯箱集成。",
  "demo.docsC.relResultsSidebar": "包含信息框、POST 链接复制的搜索结果侧栏与 DebugPanels。",
  "demo.docsC.relSearchBox": "基于 TipTap 的 SearchBox 输入引擎，支持 field 与 bare 变体。",
  "demo.docsC.relSelect": "具备 listbox 语义与 portal 选项菜单的选择控件。",
  "demo.docsC.relSourcesRail": "带引用/抓取筛选与 CapList 的 AiSearchSources 规范侧栏。",
  "demo.docsC.relStatusRow": "将 StatusChip 圆点读数排成带标签行的组件，并支持末尾动作插槽。",
  "demo.docsC.relStreamingEngine": "StreamingMarkdown 增量冻结与流式揭示引擎。",
  "demo.docsC.relTape": "由种子哈希与可选角位确定位置的半透明纸胶带原子。",
  "demo.docsC.relTileAnatomy": "图块与卡片内部构件（缩略图、角标、覆盖层）解剖。",
  "demo.docsC.relToast": "由零依赖 toast() 总线驱动的短暂浮动玻璃通知。",
  "demo.docsC.relToolViews":
    "ToolCallRow 与 AI 工具调用视图适配器集合（其 12 个令牌之一也是 DirectAnswerCard 的规范归属）。",
  "demo.docsC.relToolViewsDirect": "工具结果视图页面，是 DirectAnswerCard 在 DEMO_COMPONENTS 中的唯一规范归属路由。",
  "demo.docsC.relUsageFooter": "面向 AI 会话表面的 Token 与运行用量汇总页脚。",
  "demo.docsC.relViewLayouts": "ResultsView 与整体搜索结果页布局切换器。",
  "demo.docsC.reportExStampTitle": "ReportPaper 定稿邮戳与排版根容器",
  "demo.docsC.reportExStampWhy":
    "使用 settled 配合原样输出的 YYYY-MM-DD stampDate 字符串、自定义邮戳文案、页脚按钮，并直接在内置 .zjs-prose 根容器里放纯排版段落。",
  "demo.docsC.rpBehProseRoot":
    '精确 article 类名：cn(PAPER_CARD, "zjs-answer-body zjs-prose p-5 text-ink sm:p-8", className)——PAPER_CARD 提供 rounded-card bg-paper paper-optics shadow-card（0° 平直棉纸，不是毛边 PaperSheet 也没有胶带）。封面 <header> 始终无条件渲染并带底边线。',
  "demo.docsC.rpBehStampDateFormats":
    "精确 filingDateOf 规则：(1) undefined、null 或 trim 后为空串 -> null；(2) 字符串 -> trim 后原样返回（推荐 YYYY-MM-DD；组件不重新解析或格式化字符串，Postmark 原样输出文字并加 CSS 大写等宽样式）；(3) 数字 -> new Date(stampDate) 按本地时区 getFullYear/getMonth+1/getDate 补零为 YYYY-MM-DD（不是 UTC toISOString，遵循本地时区），非法日期 -> null。跨时区 SSR 需要确定性输出时优先传 YYYY-MM-DD 字符串。",
  "demo.docsC.rpBehStampGate":
    '邮戳显示条件为 settled && date !== null。满足时渲染 <Postmark ... tone="accent" decorative={false} className="size-28" animate={motionAllowed} />——112px 琥珀邮戳且非 aria-hidden（读屏可读），仅允许动效时做盖章动画。settled=false（草稿流式中）即使传了 stampDate 也不盖章。',
  "demo.docsC.rpInherit":
    "/ai 导出的 ReportPaperProps 接口只有声明的 10 个属性——不透传 HTMLAttributes 或 ref（无 id 属性；DocumentView 把锚点 id 放在内部 section 上）。",
  "demo.docsC.rpPropChildren":
    "封面 header 之后渲染的正文内容——article 本身已经带 .zjs-prose 与 .zjs-answer-body 类。直接传标题（<h2>/<h3>）与段落/列表即可；不要再包一层 .zjs-prose 纸卡或 Markdown 纸框（如 Playground 内部使用 Markdown 组件时其排版也继承这个根容器）。",
  "demo.docsC.rpPropClassName":
    '在 PAPER_CARD 与 "zjs-answer-body zjs-prose p-5 text-ink sm:p-8" 之后经 cn() 合并到 <article>——可用 Tailwind 类覆盖内边距。',
  "demo.docsC.rpPropEyebrow": "H1 上方可选的等宽眉题小标签（使用 EYEBROW 片段）。",
  "demo.docsC.rpPropFooter":
    "可选页脚操作区，与邮戳在底部一行两端排布（mt-10 justify-between）。只要 footer 非空或有邮戳，底部 <footer> 就会渲染。",
  "demo.docsC.rpPropMetaLine":
    "副标题下方包装在 mt-3 font-mono text-xs text-ink-3 容器里的可选元信息节点（编号、日期、运行信息）。",
  "demo.docsC.rpPropSettled":
    "默认 false。控制归档邮戳是否显示（必须 settled === true 且 stampDate 解析结果非 null 才显示）。",
  "demo.docsC.rpPropStampDate":
    '归档日期字符串（"YYYY-MM-DD"——原样使用不重格式化）或客户端毫秒时间戳数字（按本地时区格式化为 YYYY-MM-DD）或 null/undefined/空串（不盖邮戳）。',
  "demo.docsC.rpPropStampLabel": '传给 Postmark 的文字；显示邮戳且省略此项时默认用包内 t("ai_report_stamp_label")。',
  "demo.docsC.rpPropSubtitle": "封面头部 H1 下方的可选副标题，头部底部带分隔细线。",
  "demo.docsC.rpPropTitle": "文章顶部 <header> 内的封面 H1 标题（字号 var(--prose-h1-size)）。",
  "demo.docsC.sbBehBusyBeatsDisabled":
    "源码注意点：busy 最先判断（优先于 disabled 和 split），且 busy 态 Stop 按钮没有传 disabled={disabled}——因此 busy=true 时即便传了 disabled={true}，停止按钮仍然可点。这对可中止的流式生成是有意设计；若某场景确实要禁停，请在 onStop 内部自行拦截。",
  "demo.docsC.sbBehChevronEnabledWhenDisabled":
    "分裂模式注意点：非 busy 且 disabled={true} 时，主发送段带 disabled={true}（变平 bg-surface-2 text-ink-2 不可点），但源码没给箭头段传 disabled——发送键菜单仍可点开和选择。写交互测试或定制 UX 时请把这个行为考虑在内。",
  "demo.docsC.sbBehNoKeyHandling":
    "SendButton 自身没有用于发送的键盘 onKeyDown 监听：Enter / Shift+Enter / Cmd+Ctrl+Enter 的发送行为由宿主编辑器 onKeyDown（或包内 Composer）实现，正如示例中演示的带 isComposing 输入法保护的判断。SendButton 只处理分段按钮的鼠标点击与菜单选择。",
  "demo.docsC.sbBehSendKeyControlled":
    'SendKeyBehavior 类型别名（/chat 导出）= "enter-send" | "shift-enter-send" | "mod-enter-send" 三种模式（Playground 主切换只在前两种之间循环；下方示例包含 mod-enter-send）。当前选中项 = 受控 sendKey ?? 内部 internalKey。在菜单中选择一项总是关闭菜单、更新 internalKey、写入 localStorage 并调用 onSendKeyChange?.(next)。sendKey 只决定菜单里哪一项打勾——SendButton 自身的点击行为不随 sendKey 改变。',
  "demo.docsC.sbBehSendKeyStorage":
    '非受控初始值在挂载时由 readStoredSendKey(sendKeyStorageKey) 读一次：先读 localStorage 中该键的合法值；若没有且用的是默认键名，再兼容读旧键 "zjs.send-key"；都不存在回退 "enter-send"（localStorage 异常被捕获）。在菜单中选择一项总是持久化写入 localStorage——受控模式下也会写入。默认存储键值为 "zj.chat.send-key"（常量 SEND_KEY_STORAGE 定义在物理文件中但未从 /chat 桶导出——用默认就省略该属性，或传字符串字面量）。同页多个 SendButton（如 Playground 矩阵）请各传独立 sendKeyStorageKey，避免改一个就覆盖共享偏好。',
  "demo.docsC.sbBehStampsAndStopTone":
    '视觉样式：分裂胶囊启用态用琥珀 ink-stamp（optics.css 中的 CSS 类，非 JS fragment）；禁用态用 bg-surface-2 text-ink-2 加内环。busy 停止钮在 stopTone="ink"（默认）时用 SEND_BTN_STOP 片段（深墨实心印章），stopTone="danger" 时用本地 bg-danger text-on-danger。非 split 用 IconButton variant="primary"。',
  "demo.docsC.sbBehThreeBranches":
    'SendButton 严格按以下优先级分支：(1) busy 为真 -> 单个方形停止印章 Button，点击调 onStop（绝不调 onSend），内含 Square 实心图标；(2) !split -> 圆形 IconButton variant="primary" 发送图标，onClick={onSend}、disabled={disabled}、标签取 labels?.send ?? t("chat.send")；(3) 默认 split=true -> 36px 高胶囊，主发送段（h-9 w-10，Button variant="bare"，onClick={onSend}、disabled={disabled}）加箭头段（h-9 w-7，打开 side="top" align="end" 的 ChatMenu，列出 3 种发送键选项并以 menuitemradio 语义标选中）。',
  "demo.docsC.sentBehAutoObserve":
    '通过 useInView({ rootMargin: "320px", once: false }) 观察：当 inView && hasMore && !loading && !error 时在 effect 中触发自动 onNext（依赖 [inView, loading, error, hasMore]，回调经 ref 读取）。结果：只要哨兵停留在 320px 预加载边距内，loading 从 true 变回 false 就会再次运行该 effect 并自动加载下一页，直到滚出边距或 hasMore=false。空闲态同时保留手动加载按钮（自动+手动并存）。',
  "demo.docsC.sentBehPrecedence":
    '精确状态优先级（先匹配先生效）：1) !hasMore -> 带 <Divider label={t("infinite.end")} /> 的 role="status"——即使 loading 或 error 同时为 true 也优先！；2) error -> role="alert" 错误文字加重试按钮；3) loading -> 带 Spinner 和文案的 role="status"；4) 空闲 -> OUTLINE_PILL 手动加载按钮调用 onNext。',
  "demo.docsC.sentBehWrapperStable":
    '外层 <div aria-busy={loading && hasMore} className="mt-4" ref={ref}> 在状态切换间从不卸载（ref 挂在常驻容器上避免观察目标失效）。当环境无 IntersectionObserver（SSR 或未打桩的 jsdom）时，useInView 回退把 inView 置为 true。',
  "demo.docsC.sentInherit":
    "内联参数属性（{ onNext, error, loading, hasMore? }）——/results 没有导出的 InfiniteScrollSentinelProps 类型。不透传 className/ref：外层 div 固定带 mt-4 且跨状态保持挂载。",
  "demo.docsC.sentPropError":
    '必填布尔值：显示带手动重试按钮（点击调 onNext）的 role="alert" 错误行。error 为 true 时交叉观察绝不自动触发。',
  "demo.docsC.sentPropHasMore":
    '可选布尔值，默认 true。为 false 时渲染结束分隔条 role="status"，并停用自动与手动加载（aria-busy 也为 false）。',
  "demo.docsC.sentPropLoading":
    "必填布尔值：为 true 时显示加载状态（Spinner + 文案）并抑制自动 onNext。同时驱动外层 aria-busy={loading && hasMore}。",
  "demo.docsC.sentPropOnNext":
    "在交叉触发自动加载、点击手动加载更多或点击重试时调用。存于 onNextRef 中，因此每次渲染传新的内联箭头函数不会单独引起重复触发。",
  "demo.docsC.sentinelExStatesTitle": "错误与结束状态（绝不自动触发加载）",
  "demo.docsC.sentinelExStatesWhy":
    "展示两种适合内联静态陈列而不会触发后台加载的状态：error（只手动重试）与 hasMore=false（结束分隔条优先）。",
  "demo.docsC.sideBehEnginesPanel":
    'engines 展开面板使用 Collapse animateOnMount 加 grid grid-cols-1 sm:grid-cols-2：unresponsive_engines（[引擎名, 原因] 元组）按原顺序排在前面（AlertTriangle + 错误文案），随后 timings 按 time 降序排列，显示 round1(time) 和 Meter max={data.max_response_time || 1}（h-1.5 细轨）。点击引擎名 Button 会调用 open("/stats?engine=" + encodeURIComponent(row.name), t("engine_stats"))——默认 open 是空函数，宿主不接 open 就不会打开任何弹窗。',
  "demo.docsC.sideBehExportClick":
    'results 展开面板（CARD_FLAT px-4 py-3）：带 ICON_TILE_SOFT Link2 徽标和 CopyButton（disabled={!searchUrl}）的链接复制行；导出链接仅当 searchUrl 且 data.globals.search_formats.length > 0 时显示，按 rss, json, csv, xml 优先级排序再排其余格式，并恒加一个 MD 导出芯片与调用 window.print() 的打印按钮。导出链接 href 为 searchUrl 拼接 &format= 与 format：未按修饰键的普通点击会被 preventDefault 并在客户端执行 downloadResults + toast（MD 传 "md"）；按住 cmd/ctrl/shift/alt 的点击不拦截，按服务端 URL 下载。',
  "demo.docsC.sideBehInitialOpenPanel":
    'DebugPanels 初始 openPanel 状态（"engines" | "results" | null）：仅当 hasEnginesPanel && results.length === 0（hasEnginesPanel = unresponsive_engines.length > 0 || timings.length > 0）时初始为 "engines"，否则为 null——只在挂载时计算一次。同一时间最多打开一个面板；点击当前已打开的开关会把它收回 null。',
  "demo.docsC.sideBehMetaLabels":
    '顶部元信息行是 overflow-x-auto whitespace-nowrap 配 SCROLLBAR_NONE：results 开关恒在（META_TOGGLE、aria-expanded、计数为 results.length——传当前已合并的结果数组）。engines 开关仅在 hasEnginesPanel 时渲染：当 results.length === 0 或 !data.max_response_time（注意 0 也是 falsy！）时标签为 t("engines_messages")，否则显示耗时 t("took") <四舍五入一位小数(max_response_time)> 秒。{actions} 可选节点排在开关之后。',
  "demo.docsC.sideBehPostUrlBox":
    'POST 链接框：仅当 data.globals.method === "POST" 时渲染。使用本地 Box（CARD_FLAT 区块，初始 open = false，Button aria-expanded + Collapse），标题 t("search_url")，内部有 CopyValueRow 和显示 shareUrl ?? "" 的 <pre dir="ltr">。若为 POST 却没传 shareUrl，<pre> 会是空白——记得传 shareUrl。GET 请求不显示该框，GET 分享链接复制在 DebugPanels 里。',
  "demo.docsC.sideBehPropContrast":
    "最容易踩的命名陷阱：Sidebar 收 shareUrl（且 onSearch 必填），没有 searchUrl；DebugPanels 收 searchUrl（且 results 必填），没有 shareUrl 也没有 onSearch。DebugPanels 的 open 属性是打开覆盖层的回调 (url, title) => void，默认是空函数 () => {}——传布尔值 open={true} 会报类型错误；不传 open 时点击引擎详情按钮会静默无反应（宿主必须自己接住 open 去打开统计弹窗）。",
  "demo.docsC.sideBehSearchPageRequired":
    "SearchPageData 类型契约：除 pending? 外全部必填。注意嵌套类型：globals 完整 GlobalData，unresponsive_engines 为 Array<[string, string]> 元组数组，timings 为 Array<{ name: string; time: number }>。内部结果/信息框 HTML 为受信线路 HTML。此处不另加示例卡是因为再写一份完整 SearchPageData 约需 50 行夹具，而这些属性在上方可交互的 Playground（已演示 onSearch 与两个面板）中均已覆盖。",
  "demo.docsC.sideBehSidebarBody":
    'Sidebar 渲染 <aside className="flex flex-col gap-3">：当 data.infoboxes.length > 0 时，<section aria-label={t("info")}> 为每个信息框渲染 <Infobox ... sourceKey = infobox:<index> />。每个 Infobox 自带 PAPER_CARD 外壳。',
  "demo.docsC.sideMatCardFlat":
    'CARD_FLAT = "rounded-card border border-line bg-surface" 用于 Sidebar 本地 Box 区块及 DebugPanels 展开面板容器（px-4 py-3）。',
  "demo.docsC.sideMatFragNote":
    "列出的六个常量（CARD_FLAT、META_TOGGLE、ICON_TILE_SOFT、META、PILL、SCROLLBAR_NONE）均在 src/styles/fragments.ts 中核实并由 DebugPanels.tsx 直接引入（Sidebar 引入 CARD_FLAT）。",
  "demo.docsC.sideMatScroll": "顶部元信息条与紧凑列表搭配 SCROLLBAR_NONE / PILL / META 片段，在窄视口保持紧凑密度。",
  "demo.docsC.sideMatSummary":
    "Sidebar 区块与诊断展开面板使用平面 CARD_FLAT 区块以间距分隔——诊断型界面保持干净克制，不用玻璃或厚重印章。",
  "demo.docsC.sideMatToggle": "切换按钮用带 aria-expanded 与图标的 META_TOGGLE；链接徽标底色用 ICON_TILE_SOFT。",
  "demo.docsC.sideVarDebug":
    "内联属性：{ data: SearchPageData; results: ResultItem[]; searchUrl?: string; open?: (url, title) => void; actions?: ReactNode }——属性名是 searchUrl（不是 shareUrl），且 open 是回调函数。",
  "demo.docsC.sideVarSidebar":
    "内联属性：{ data: SearchPageData; shareUrl?: string; onSearch: (q: string) => void }——属性名是 shareUrl（不是 searchUrl），无 className。",
  "demo.docsC.sideVarWire":
    "SearchPageData 除 pending? 外所有字段在类型上必填（含 globals、q、suggestions、infoboxes、unresponsive_engines、timings 等）。",
  "demo.docsC.sideWhen":
    "在搜索结果侧栏使用 Sidebar 渲染信息框面板和 POST 搜索链接折叠框；在结果上方元信息条用 DebugPanels 展示引擎耗时/超时诊断、分享链接复制、格式导出与打印。两者都消费 SearchPageData 线路对象。",
  "demo.docsC.signBehGateFocus":
    "不传 onClose 时初始焦点在 dialog 面板（无 X）；传入 onClose 时焦点落在带 data-dialog-close 的 X 上。两种模式都锁定 Tab、通过 Modal 锁定 body 滚动，并在关闭时恢复先前焦点。",
  "demo.docsC.signBehPasswordBusy":
    "精确提交逻辑：if (busy) return; setBusy(true); Promise.resolve(onSubmit(username, password)).finally(() => setBusy(false))。只有提交 Button 被禁用（输入框仍可编辑，与属性注释不同）。务必使用 async 函数（或确保不抛同步错误并在内部捕获拒绝）——同步 throw 发生在 Promise.resolve 之前会让 busy 卡死在 true；同时应在 onSubmit 内处理失败以免被丢弃的派生 Promise 触发 unhandledrejection。",
  "demo.docsC.signBehPasswordFields":
    "字段使用带 useId htmlFor 的 Field 标签、原生 required 约束校验（先于 onSubmit 执行），密码框 invalid={Boolean(failedLabel)}（在 field-optics 输入壳上设 aria-invalid 与危险边框/焦点环）。原生输入框按 Enter 触发隐式表单提交。宿主根据认证往返结果设置 failedLabel，并在成功时修改 open。",
  "demo.docsC.signBehPasswordProps":
    "PasswordSignInDialog 去掉 ctaHref/ctaLabel，改为必填 usernameLabel、passwordLabel、submitLabel 与 onSubmit（连同 open、brand、title 共 7 个必填项，类型见源码签名）。description、failedLabel、requiredLabel、onClose、closeLabel、className 与 SignInDialog 共享。",
  "demo.docsC.signBehPasswordState":
    "PasswordSignInDialog 把 username、password、busy 保存在 Modal 之上的 useState 中——Modal 关闭只卸载内部 DOM，不会卸载 PasswordSignInDialog，因此除非宿主条件卸载或更换 key，关闭再打开后已输入内容仍在。失败或成功都不会自动清空凭据。",
  "demo.docsC.signExPassTitle": "宿主管理错误提示与异步提交的密码登录",
  "demo.docsC.signExPassWhy":
    "演示 async onSubmit（不会抛同步错误，busy 必在 finally 复位）、由宿主控制的 failedLabel（驱动密码框 aria-invalid），以及成功时通过 setOpen(false) 关闭。",
  "demo.docsC.signInherit":
    '两个封闭 Props 接口均不透传 HTMLAttributes 或 ref。PasswordSignInDialog 也不开放 input 的 autocomplete/type 覆盖——固定为 type="text" autoComplete="username" 与 type="password" autoComplete="current-password"。',
  "demo.docsC.signMatBrand":
    'BRAND_DOT = "ms-[0.14em] inline-block size-[0.25em] rounded-full bg-brand-period"——由品牌色令牌驱动、随字号 em 缩放的金色圆点。',
  "demo.docsC.signMatCta":
    "BTN_PRIMARY 带 ink-stamp 绸光 crest、bg-accent-strong text-accent-contrast 与 PRESS。SignInDialog 通过本地 SIGN_IN_BUTTON（非 fragments.ts 导出常量）作用于锚点；只有 CSS 按压缩放，无 BareLink 上的 JS usePointerSheen。",
  "demo.docsC.signMatField":
    "PasswordSignInDialog 的输入框采用 INPUT（field-optics rounded-field bg-surface）加 INPUT_FOCUS_WITHIN / INPUT_INVALID 令牌状态，聚焦与错误环符合字段光学契约。",
  "demo.docsC.signMatFragNote":
    "BRAND_DOT 与 BTN_PRIMARY 位于 src/styles/fragments.ts（由共享 SignInNote 外壳使用）；SIGN_IN_BUTTON 本身是内部常量，不从包导出。",
  "demo.docsC.signMatSummary":
    "两种登录框都位于带 paper-optics 的不透明 bg-paper MODAL_PANEL 上，顶部是字标金色句点与琥珀 ink-stamp 主操作，面板正文不使用玻璃材质。",
  "demo.docsC.signPropBrand":
    "产品字标文字，以 font-serif text-xl font-semibold 渲染，紧随其后带装饰性金色句点 <span className={BRAND_DOT} aria-hidden>（不要自行再加句点）。",
  "demo.docsC.signPropClassName":
    '经 cn() 在 SignInNote 默认 "max-w-sm p-6 text-center" 之后合并到 Modal 面板——可覆盖默认 24rem（max-w-sm）的宽度。',
  "demo.docsC.signPropCloseLabel":
    "经 SignInNote 转发给 Modal 的 closeLabel；设置 onClose 且省略该项时使用目录 misc.close。",
  "demo.docsC.signPropCtaHref":
    "SSO CTA BareLink（<a>）的目标地址。生产环境传真实 https 或认证路由 URL；组件只渲染普通锚点，不自行调用前端路由跳转。",
  "demo.docsC.signPropCtaLabel": "全宽主色样式 CTA 链接内的可见文字。",
  "demo.docsC.signPropDescription":
    "标题 h2 下方的可选说明段（mt-1.5 text-sm leading-relaxed text-ink-3），解释为何需要登录。",
  "demo.docsC.signPropFailedLabel":
    "可选错误提示行（mt-3 text-xs font-medium text-danger），非空时渲染在操作区上方。在 PasswordSignInDialog 上还会让密码 Input 进入 invalid={true} 状态。",
  "demo.docsC.signPropOnClose":
    "是否传入（而非仅函数身份）决定门禁模式：省略为非可关闭登录门禁；传入更新状态的回调则为可关闭登录框。可配合 closeLabel 本地化 X 标签。",
  "demo.docsC.signPropOpen":
    "由宿主控制的门禁可见性。未认证期间保持 true，认证成功后改为 false；open={false} 播放 Modal 常规的 150ms 退出动画。",
  "demo.docsC.signPropRequiredLabel":
    "渲染在操作区/表单下方的可选弱化脚注（mt-3 text-xs text-ink-3），适合策略或仅限受邀提示。",
  "demo.docsC.signPropTitle":
    "SignInNote 内的 h2 标题（text-base font-semibold text-ink）；Modal 的无障碍标签也由 SignInNote 按标题接线。",
  "demo.docsC.signVarClosable":
    "传入 onClose 后 dismissible=true、showClose=true：显示 X，Escape 与遮罩可关闭，且 X 通过 data-dialog-close 获得初始焦点。",
  "demo.docsC.signVarGate":
    "省略 onClose 时 SignInNote 得出 dismissible=false，并向 Modal 传 open={open}、onClose={undefined}、showClose={false}：无 X、禁遮罩、吞 Escape——真正的登录门禁（宿主把 open 设为 false 仍可关闭）。",
  "demo.docsC.signVarPassword":
    "PasswordSignInDialog 用包含用户名/密码 Input 与主提交 Button 的原生 <form> 替代 CTA 链接，Props 接口不同（见行为说明）。",
  "demo.docsC.signVarSso":
    'SignInDialog 渲染全宽 BareLink（<a href={ctaHref}>），样式为 SIGN_IN_BUTTON = cn(BTN_PRIMARY, "mt-5 w-full justify-center")——琥珀 ink-stamp 链接胶囊，宿主负责 SSO 跳转。',
  "demo.docsC.signWhen":
    "当需要使用统一的居中纸面 SignInNote 外壳构建强制或可选登录门禁时，使用 SignInDialog（SSO 链接）或 PasswordSignInDialog（账密表单）。两者 open 均由宿主认证状态控制，组件自身不发网络请求。下方 API 为 SignInDialog 属性；PasswordSignInDialog 的差异见行为说明。",
  "demo.docsC.statusBehChipProps":
    'StatusChip 属性为 { tone: StatusTone; text: string; size?: "default" | "compact" }，size 默认 "default"（PANEL_STATE_CHIP）。StatusRow 内部固定以默认 size 渲染 StatusChip（不透传 size）。',
  "demo.docsC.statusBehDotAria":
    'StatusChip 根节点是 <span role="img" aria-label={text}>，内含 aria-hidden 的 size-1.5 圆点加可见文字。读屏通过 aria-label 播报一次状态，不重复朗读装饰圆点。',
  "demo.docsC.statusBehNotAlertTone":
    "StatusTone 不能直接赋给 Alert 的 tone：StatusChip 有 pending/demo/idle，而 Alert 是 info/warning。请在宿主边界做显式映射，不要用类型强转。",
  "demo.docsC.statusBehPendingIdle":
    "颜色映射：ok -> border-ok/60 text-ok 配 bg-ok 点；demo -> border-accent/60 text-accent 配 bg-accent-strong 点；danger -> border-danger/60 text-danger 配 bg-danger 点；pending -> text-ink-3 配 bg-warning 琥珀点；idle -> text-ink-3 配 bg-line 灰点。pending 用于过渡进行中，idle 用于未激活/未共享。",
  "demo.docsC.statusExActionTitle": "带动作行的状态行与 compact 芯片读数",
  "demo.docsC.statusExActionWhy":
    '将 StatusRow 的 children（xs 描边按钮）与独立 size="compact" StatusChip 组合展示，同时说明 StatusRow 内部芯片尺寸固定。',
  "demo.docsC.statusInherit":
    "StatusRowProps 是封闭的 4 属性接口（label、tone、text、children）：不透传 className、ref、id 或 HTMLAttributes。如需边框、divide-y 或间距请在外层自行包容器（同上方 Playground）。",
  "demo.docsC.statusMatCompact":
    "STATUS_CHIP = inline-flex h-6 shrink-0 items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 font-mono text-chip text-ink-2——11px 等宽紧凑读数胶囊。",
  "demo.docsC.statusMatFragNote":
    "PANEL_STATE_CHIP、STATUS_CHIP 与 PANEL_ROW 均从 @hezhijie0327/zjdesign/styles 导出（StatusChip.tsx 引入两个胶囊片段，SettingParts.tsx 引入 PANEL_ROW）。",
  "demo.docsC.statusMatPanelChip":
    "默认 StatusChip 及 StatusRow 内部芯片使用 PANEL_STATE_CHIP 加 CHIP_TONE[tone]（纸面胶囊上的色调描边/文字色）。",
  "demo.docsC.statusMatRow":
    'PANEL_ROW = "flex min-h-11 items-center justify-between gap-4 px-4 py-2.5"——44px 最小行高、标签与状态/动作组两端对齐。',
  "demo.docsC.statusMatSummary":
    "状态胶囊使用不透明 bg-surface 纸面底加小型实心状态圆点——扁平读数，不需要光学玻璃或纸面渐变。",
  "demo.docsC.statusPropChildren":
    "可选末尾动作元素，渲染在 StatusChip 之后，与芯片共处右侧 flex items-center gap-1.5 容器（例如小号描边 Button）。",
  "demo.docsC.statusPropLabel": "左侧标签文字，在 PANEL_ROW 内以 ROW_LABEL 字体类渲染在普通 span 中。",
  "demo.docsC.statusPropText":
    '显示在 StatusChip 内的状态文字，同时作为其 role="img" 的 aria-label（因此应是简洁可读的状态短语）。',
  "demo.docsC.statusPropTone":
    "直接传给内部 <StatusChip tone={tone} text={text} /> 的 StatusTone 值——圆点与颜色语义完全一致。",
  "demo.docsC.statusVarChip":
    'StatusChip({ tone, text, size = "default" })：独立 inline-flex 胶囊。传 size="compact" 可从 PANEL_STATE_CHIP 切换为 STATUS_CHIP（11px mono text-chip 字号，h-6），适合密集状态条或卡片页脚。',
  "demo.docsC.statusVarRow":
    "StatusRow({ label, tone, text, children? })：渲染 PANEL_ROW 两端对齐 flex 行，左侧标签，右侧将 <StatusChip tone={tone} text={text} /> 与 children（动作按钮）排在一组。",
  "demo.docsC.statusVarTone":
    "五种 StatusTone：ok、pending、demo、idle、danger——各自映射圆点底色与胶囊边框/文字色，与 Alert 色调体系独立。",
  "demo.docsC.statusWhen":
    "在设置、设备或监控面板中使用 StatusRow 表示左侧标签加 StatusChip 与可选末尾动作；紧凑的行内圆点+文字状态徽章单独使用 StatusChip。本页是 StatusRow 与 StatusChip 的唯一规范路由。",
  "demo.docsC.tapeBehAriaSkin":
    '始终带 aria-hidden="true" 且 TAPE 含 pointer-events-none——胶带绝不遮挡下方文字、链接或控件的点击，读屏器也完全忽略它。',
  "demo.docsC.tapeBehHashBits":
    "seedHash 使用 djb2（h = 5381；h = ((h << 5) + h + charCode) >>> 0），tapePhysics 位移必须使用无符号逻辑右移 >>>（绝不用会符号扩展负 int32 哈希的 >>）。结果纯函数计算，SSR 安全。",
  "demo.docsC.tapeBehPaperSheetSibling":
    "在 PaperSheet 内，Tape 作为兄弟节点渲染在 .paper-contour/.paper-note 之前（位于毛边裁剪面之外），因此 clip-path: var(--torn-note-clip) 永远不会切到胶带两端。",
  "demo.docsC.tapeBehParentClearance":
    "由于 top 为负值（-6..-9px）且 absolute z-10 定位，请放在 relative 父容器内并在上方标题/边框留出约 1rem 净空。避免紧贴胶带外层加 overflow-hidden，否则悬出边缘会被切掉。",
  "demo.docsC.tapeBehPhysicsNumbers":
    "精确 tapePhysics 数值（DESIGN.md §7 规范，禁止改常量）：top = -(6 + (h % 4)) 即 -6px..-9px；rotate = (h % 2 === 0 ? 1 : -1) * (4 + ((h >>> 4) % 4)) 即 ±4°..±7°（绝不为 0°）；侧边 inset = 24 + ((h >>> 2) % 5) * 4 即 24..40px 每档 4px。",
  "demo.docsC.tapeExCornersTitle": "显式 start、center 与 end 角位",
  "demo.docsC.tapeExCornersWhy":
    "用固定种子展示三种定位方式，并在每格顶部留出内边距，让 -6..-9px 的悬出部分不碰到周围卡片。",
  "demo.docsC.tapeExSeedTitle": "省略 corner 时由种子决定方向",
  "demo.docsC.tapeExSeedWhy":
    "用两个不同内容种子展示省略 corner 时的确定性差异——换种子会同时改变所属边奇偶与旋转角度。",
  "demo.docsC.tapeInherit":
    'Tape 固定渲染 <span aria-hidden="true">，仅带 cn(TAPE, className) 和 style——不透传 HTMLAttributes，无 children 属性（类型也不接收）和 ref。',
  "demo.docsC.tapeMatFragNote":
    "TAPE 从 @hezhijie0327/zjdesign/styles 导出；Tape 组件内部已自动应用——通过 className 传宽度与少量覆盖即可，无需重复套 TAPE。",
  "demo.docsC.tapeMatFragment":
    'TAPE = "paper-tape pointer-events-none absolute z-10 h-6 bg-accent-soft/80"：24px 高、10 层级、鼠标事件穿透、琥珀浅底半透明基色。',
  "demo.docsC.tapeMatLayer":
    "z-10 让胶带位于纸面之上（对话框铬件之下），absolute 相对最近的定位祖先解析——确保该定位祖先是纸张包装层。",
  "demo.docsC.tapeMatSkin":
    "paper.css 的 .paper-tape 在 --accent-strong/--accent-soft/--surface 上绘制 100deg 纤维渐变，以 clip-path: var(--tape-end-clip) 裁出锯齿端，配 var(--shadow-tape) 接触阴影和 1px backdrop-filter 模糊。",
  "demo.docsC.tapeMatSummary":
    "实体纤维纸胶带悬于棉纸之上，以半透明琥珀混色与柔和接触阴影呈现——是有质感的光学胶面而非纯色矩形。",
  "demo.docsC.tapePropClassName":
    "通过 cn() 合并到 TAPE 上——务必带宽度工具类（如 w-20 或 w-24），因为 TAPE 只定义了高度 h-6 而没有宽度（PaperSheet 默认给的是 w-28）。",
  "demo.docsC.tapePropCorner": '可选位置选择 "start" | "end" | "center"。省略时按种子哈希奇偶确定性选择 start 或 end。',
  "demo.docsC.tapePropSeed":
    "用 djb2 seedHash 哈希成无符号 32 位整数的字符串。在 TapeProps 中类型可选，但实际要让 tapePhysics 定位就必须传；在 PaperTapeProps（PaperSheet）中 seed 为必填。",
  "demo.docsC.tapeVarCenter":
    '顶部居中附近：left = calc(50% + drift)，drift 取自 {-12, -6, 0, 6, 12}px，transform 为 translateX(-50%) rotate(deg)。PaperSheet 上 center 胶带在 tilt="auto" 下保持水平。',
  "demo.docsC.tapeVarNoSeed":
    "不传 seed 时没有兜底物理姿态：inline style 为 undefined，top/inset/rotate 及 corner 均不生效。需自行用 className 定位，或直接传 seed（推荐）。",
  "demo.docsC.tapeVarSeedSide":
    "省略 corner 时方向由哈希奇偶决定：偶数哈希 -> start 配正角，奇数哈希 -> end 配负角。请用稳定的内容标识作 seed（不要用列表下标），保证 SSR 与客户端一致。",
  "demo.docsC.tapeVarSide":
    "显式 corner 只固定粘贴边：start 设 insetInlineStart，end 设 insetInlineEnd（边距取 24/28/32/36/40px）。旋转正负号仍只由种子哈希奇偶 h % 2 决定——显式 start 也可能是负角、显式 end 也可能是正角。边与方向的联动（偶哈希配 start 正角、奇哈希配 end 负角）只在省略 corner 时成立。",
  "demo.docsC.tapeWhen":
    "当需要用一段由种子确定性生成物理姿态的半透明琥珀纸胶带固定纸页、相框或档案角时使用 Tape。它是纯装饰性的物理细节，不承担功能开关或交互职责。",
  "demo.docsC.timeBehCommitClose":
    "点选小时调用 pickHour(h)：提交 formatTime(h, parsed ? minute : 0)（保留上述 :07 分）并保持 Popover 打开以便继续选分钟；点选分钟提交 formatTime(hour, m) 并关闭 Popover（setOpen(false)）。",
  "demo.docsC.timeBehFieldTrigger":
    '触发器为 <Button variant="field" type="button" aria-expanded={open} aria-haspopup="dialog">，带 font-mono 与 INPUT field-optics 外壳（h-10）。Popover 配置 align="start" variant="strong" className="w-56 p-3"（w-56 = 224px 覆盖默认 w-76，无标题 MENU 玻璃）。Popover 外层无 role；TimePicker 在内部自渲染 <div role="dialog" aria-label={label}> 包裹两个 role="listbox" 列。',
  "demo.docsC.timeBehInitialScroll":
    '面板挂载时（attachPanel ref 回调）查询 DOM 顺序里第一个 \'[aria-selected="true"]\' 并执行 scrollIntoView({ block: "nearest", behavior: "instant" })。由于小时列在分钟列之前，有选中小时时先滚到小时——屏幕外的选中分钟不会在打开时单独滚动。',
  "demo.docsC.timeBehKeyboard":
    "每个 listbox 内采用 roving tabindex：选中项（或无法解析时的第 0 项）tabIndex=0，其余 -1。选项 onKeyDown 只处理 ArrowDown 和 ArrowUp：按选项数取模环绕并移动 .focus()，不提交数值。不支持 ArrowLeft/ArrowRight 跨列切换，也没有 Home/End。聚焦选项上按 Enter/Space 触发原生按钮点击；Escape 通过共享覆盖层栈关闭 Popover。",
  "demo.docsC.timeBehOffStepMinute":
    '精确分钟行为：基础列表为 [0, step, 2*step, ...]（< 60）。若当前值可解析且分钟不在列表里，会把精确分钟 push 进去并按数字排序——绝不取整或丢弃。例如 minuteStep={5} 且 value="09:07" 时列表为 [0, 5, 7, 10, ..., 55] 并选中 07。',
  "demo.docsC.timeBehParseDisplay":
    '触发器可见文字为原始 current || label——不会把未补零输入重新格式化（"9:05" 原样显示 "9:05"，颜色 text-ink）；选中态要求 parseTime 成功（无法解析的字符串不会给任何小时/分钟设 aria-selected）。选中项用实色 bg-accent-strong text-accent-contrast。',
  "demo.docsC.timeExOffStepTitle": "非步长分钟保留与非受控默认值",
  "demo.docsC.timeExOffStepWhy":
    '展示 value="09:07" 配 minuteStep={5}（打开可见 07 被追加并选中），旁边并排一个 quarter-hour 步长的非受控 defaultValue。',
  "demo.docsC.timeInherit":
    "TimePickerProps 不透传 HTMLAttributes，也没有 ref——不支持 name、form、required、id 或 onBlur。触发按钮的 id 由内部 useId 生成；若需原生表单序列化，请在宿主代码中同步到隐藏字段。",
  "demo.docsC.timeMatField":
    'Button variant="field" 渲染 INPUT（field-optics rounded-field border bg-surface text-sm transition-colors）加 INPUT_FOCUS_WITHIN 焦点环与 h-10 尺寸；TimePicker 额外加 font-mono 让数字等宽对齐。',
  "demo.docsC.timeMatFragNote":
    'SCROLLBAR_NONE 由 TimePicker.tsx 直接引入；INPUT 与 MENU 通过组合（Button variant="field" 与 Popover variant="strong"）生效。三者均从 @hezhijie0327/zjdesign/styles 导出。',
  "demo.docsC.timeMatMenu":
    '无标题 Popover variant="strong" 组合 MENU（GLASS_STRONG rounded-menu p-1）——glass-optics 强玻璃；TimePicker 再加 w-56 p-3 容纳双列主体。',
  "demo.docsC.timeMatScrollbars":
    'SCROLLBAR_NONE = "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden" 隐藏两个 max-h-56（224px）listbox 的滚动条外观，但保留滚轮与触摸滚动能力。',
  "demo.docsC.timeMatSummary":
    "TimePicker 将内凹光学纸感字段触发器与浮动强玻璃选择面板组合——收起值用 field-optics，临时浮动选择铬件用玻璃。",
  "demo.docsC.timePropClassName":
    '合并到外层包装 <span className={cn("relative inline-flex w-full", className)}>——w-40 或 max-w-xs 等宽度类可干净覆盖默认 w-full。',
  "demo.docsC.timePropDefaultValue":
    '非受控初始值，仅在挂载时通过 useState(defaultValue ?? "") 读取一次。之后修改 defaultValue 会被忽略——需要响应式重置请改用 value。',
  "demo.docsC.timePropDisabled":
    "只传给触发 Button 的 disabled 属性（默认 undefined 即可用）。禁用后无法打开；它本身不是原生带表单值的 input。",
  "demo.docsC.timePropLabel":
    '必填无障碍标签，同时用于四处：触发 Button 的 aria-label、值为空时的可见占位文本、内部 dialog 的 aria-label，以及选项 aria-label 前缀（如 "Hour 05"）。',
  "demo.docsC.timePropMinuteStep":
    "由 normalizeStep 归一化：Math.floor(raw ?? 1)；非有限值或 < 1 -> 1（因此 0、负数和 Infinity 都变成 1，NaN 也是 1）；否则 Math.min(60, value) 封顶（>60 变 60，只生成 00 分钟）。列表项为 i * step < 60（如步长 7 -> 0,7,...,56）。",
  "demo.docsC.timePropOnValueChange":
    "每次点选小时或分钟时发出，格式为补零后的 HH:MM（formatTime）。受控与非受控模式都会触发（仅当 value === undefined 时内部状态才同步更新）。",
  "demo.docsC.timePropValue":
    '受控 24 小时字符串。解析器 trim 后按 /^\\d{1,2}:\\d{2}$/ 校验小时 0–23、分钟 0–59（"9:05" 可解析，"09:5" 和 "24:00" 不可）。',
  "demo.docsC.timeVarControlled":
    '当 value !== undefined 时为受控模式：绕过内部 inner 状态，通过 onValueChange(next) 发出新 HH:MM 字符串。传 value="" 表示受控空值。',
  "demo.docsC.timeVarLabelDisabled":
    "label 必填，用于触发器 aria-label（空值时作为浅灰占位文字显示）、内部 role=dialog aria-label 以及小时/分钟列标签前缀。disabled 禁用触发按钮。",
  "demo.docsC.timeVarStep":
    "分钟列表粒度：默认 1（每分钟）；5/10/15/30 适合整刻间隔。不在步长上的当前分钟会被追加保留，绝不四舍五入。",
  "demo.docsC.timeVarUncontrolled":
    '省略 value 并传 defaultValue：内部状态在挂载时以 defaultValue ?? "" 初始化一次，选择时自行更新并同时发出 onValueChange。',
  "demo.docsC.timeWhen":
    '当需要在表单或日程筛选中选择 24 小时制 HH:MM，且双列小时/分钟列表比手工输入更清晰时使用 TimePicker。它渲染 field 风格 Button 触发器加 Popover，而不是原生 <input type="time">，因此不会以 name 自动提交表单值。',
  "demo.docsC.toastBehLifetimes":
    '计时从入队开始："ok" 和 "accent" 为 OK_MS = 3000ms；"danger" 和 "warning" 均为 DANGER_MS = 6000ms（源码实际逻辑比注释更广）。到期后 dismiss(id) 标记 leaving: true（播放 animate-glass-out 并置 inert），再过 EXIT_MS = 150ms 移除——总时长约 3.15s 或 6.15s。悬停不会暂停计时。',
  "demo.docsC.toastBehQueueCap":
    "队列硬上限为 4 条：每次入队先执行 toasts.slice(-3) 再追加。超出上限会把最旧项直接从数组裁掉，不播退出动画。相同文本不去重——每次调用都会分配新的递增 id。",
  "demo.docsC.toastBehRolesAndText":
    '每张 Toast 卡片都是 role="status"（礼貌播报），包括 "danger"——与 Alert 的 assertive danger 刻意区分。卡片不可交互（外层 pointer-events-none，卡片不恢复 pointer-events-auto 且无点击关闭）。全局只挂载一次；多挂一个 <Toaster /> 会让每条通知在屏幕上重复出现。',
  "demo.docsC.toastBehSignature":
    '精确签名：toast(text: string, tone: "accent" | "ok" | "warning" | "danger" = "ok"): void。只有两个位置参数——无 options 对象、无自定义时长、正文按纯文本渲染（不支持 HTML/JSX）。返回 void（不返回 id 或关闭句柄），也没有导出的手动关闭 API。',
  "demo.docsC.toastBehSsr":
    "纯浏览器总线：toast() 与关闭调度都调用 window.setTimeout。在 SSR（Node 渲染）期间调用 toast() 会因访问 window 抛错——只能在客户端事件处理器或 effect 中触发。",
  "demo.docsC.toastBehToasterShell":
    "Toaster 通过 useSyncExternalStore(subscribeToasts, getToasts) 订阅模块级存储，队列为空返回 null。它不使用 portal：在挂载位置原地渲染 pointer-events-none fixed inset-x-0 bottom-[calc(4.25rem+env(safe-area-inset-bottom))] z-110 flex-col items-center gap-2 px-4 容器。z-110 高于 Modal（z-100）与 Drawer（z-60）。",
  "demo.docsC.toastExTonesTitle": "四种 Toast 色调与时长提示",
  "demo.docsC.toastExTonesWhy":
    '利用 Playground 已全局挂载的单个 <Toaster />，分别触发默认 "ok"（省略第二参数）以及显式 "accent"、"warning"（6s）和 "danger"（6s）。',
  "demo.docsC.toastMatDisc":
    "状态圆盘为不透明浅色圆形底（size-7 grid place-items-center rounded-full）：ok 用 bg-ok-soft text-ok，accent 用 bg-accent-soft text-accent，warning 用 bg-warning-soft text-warning，danger 用 bg-danger-soft text-danger。",
  "demo.docsC.toastMatFixed":
    "底部居中位于 4.25rem + safe-area-inset-bottom，避开族移动端底栏；px-4 外边距配合 max-w-md 与文字 min-w-0 break-words 保证 320px 视口不溢出。",
  "demo.docsC.toastMatFragNote":
    "GLASS_STRONG 从 @hezhijie0327/zjdesign/styles 导出。不要用它手工拼 Toast 卡片——请走 toast() 总线以保留统一的队列上限、计时与播报角色。",
  "demo.docsC.toastMatGlass":
    "GLASS_STRONG 提供 glass-optics 折射、bg-glass-strong、backdrop-blur-glass backdrop-saturate-125、shadow-glass 与玻璃描边；Toast 卡片叠加 rounded-menu px-3.5 py-2.5 text-sm text-ink，并从 y=0.5rem 播放 animate-glass-in（max-w-md）。",
  "demo.docsC.toastMatSummary":
    "Toast 是短暂浮动于内容与覆盖层之上的 UI 铬件，因此采用强玻璃光学层加纯色状态圆盘——不同于纸面对话框或浅实色底内联 Alert。",
  "demo.docsC.toastVarAccent":
    '"accent"：Info 图标配琥珀 accent-soft 圆盘；与 "ok" 共享 3000ms（OK_MS）时长——适合中性信息提示。',
  "demo.docsC.toastVarDanger":
    '"danger"：CircleAlert（不是 ShieldAlert）配 bg-danger-soft text-danger 圆盘；6000ms + 150ms 退出。仍是 role="status" 而非 role="alert"。',
  "demo.docsC.toastVarOk":
    '省略第二参数时的默认色调：toast("已保存") -> "ok"，CircleCheck 配 bg-ok-soft text-ok 圆盘；展示窗口 3000ms + 150ms 退出。',
  "demo.docsC.toastVarWarning":
    '"warning"：TriangleAlert 配 bg-warning-soft text-warning 圆盘；尽管不是 danger，同样使用 DANGER_MS = 6000ms（+150ms 退出）。',
  "demo.docsC.toastWhen":
    "当需要短暂、非阻塞的确认或后台状态提示并在稍后自动消失时使用 toast()。在应用根部附近挂载唯一一个 <Toaster />（它不接受任何属性，队列为空时返回 null）。需要用户处理才能继续的错误请用内联 Alert，不要用 Toast。",
} satisfies Partial<Record<StringKey, string>>;
