import type { StringKey } from "../en.ts";

// Domain wordbook module: docsC — owned exclusively by detail-page agent C
// (Feedback + Paper + Media (feedback-overlays, paper-editorial, media-devices)). Append-only entries: mirror every key appended to en/docsC.ts in
// exact parity; never edit, reorder or duplicate keys owned by another module.
export const zhDocsC = {
  "demo.docsC.aiDocMatFragNote":
    "均来自 /styles：ReportPaper 用 PAPER_CARD（paper-optics 棉纸卡）与 EYEBROW（宽距大写等宽眉题）；DocumentView 用 META_TOGGLE 做思考折叠开关、用 SHIMMER_TEXT（zjs-shimmer-text）点亮正在生成的标签。可直接组合成一致的文档头部。",
  "demo.docsC.aiDocMatPaperCard": "PAPER_CARD 为平直棉纸加静态漫射光层与柔和阴影，减弱动效下光学层依然保留。",
  "demo.docsC.aiDocMatProse":
    "ReportPaper 上的 .zjs-prose 排版类通过 var(--prose-*) 令牌统一标题与正文字号行距——直接使用它而不要再嵌套一层 prose 根。",
  "demo.docsC.aiDocMatSummary":
    "报告与文档阅读区使用不透明的哑光棉纸 PAPER_CARD（bg-paper 加 paper-optics 与 shadow-card）承载长文；幻灯片与画廊磁贴各自使用舞台或卡片底色，流式正文底下不垫玻璃。",
  "demo.docsC.aiDocMatThink":
    "思考折叠使用安静的 META_TOGGLE 文本按钮，仅在思考进行中且允许动效时给标签加 SHIMMER_TEXT 流光；定稿后邮戳带琥珀强调色。",
  "demo.docsC.aiDocVarDeckGallery":
    "DeckView 异步把原始分节文本编译为幻灯片；AnswerGallery 渲染带引用角的图片磁贴并内置查看器。",
  "demo.docsC.aiDocVarDocument": "带大纲锚点、分节独立定稿状态和思考折叠的 ReportPaper 分节报告。",
  "demo.docsC.aiDocVarMarkdown":
    "无外框的流式 Markdown 正文与引用角标；markdown 需先用 citeToLinks 链接化，并显式传 settled 布尔值。",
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
    "三套反馈组件的色调联合各不相同：AlertTone 为 info、ok、warning、danger；StatusTone（StatusChip 与 StatusRow）为 ok、pending、demo、idle、danger；toast() 接受 accent、ok、warning、danger。各按对应 API 传字面量。",
  "demo.docsC.alertExTitleOnlyTitle": "仅标题加末尾动作的 Alert",
  "demo.docsC.alertExTitleOnlyWhy":
    "省略 children 展示紧凑的纯标题排版（标题下无 mb-1 间距），并演示动作区从 sm 起内联停靠。",
  "demo.docsC.alertInherit":
    "AlertProps 不继承 HTMLAttributes 也不收 ref，role 由 tone 固定不可覆盖，仅 className 透传到根节点。",
  "demo.docsC.alertPropActions":
    "末尾动作插槽（如小尺寸 Button），位于不换行收缩的弹性容器内：sm 以下叠在正文下方，sm 起停靠在行末。",
  "demo.docsC.alertPropChildren":
    "可选正文内容，放在宽松行距的 div 中并继承根节点字号。容器是 div 而非 p，行内或块级内容均可放入。",
  "demo.docsC.alertPropClassName": "在根节点基础布局与色调底色类之后合并，适合覆盖内边距或描边样式。",
  "demo.docsC.alertPropTitle": "可选标题，渲染为 font-medium 段落；仅当 children 也非空时才添加下间距。",
  "demo.docsC.alertPropTone": "统一选择图标、底色材质与 ARIA 播报角色：info（琥珀强调色）、ok、warning 或 danger。",
  "demo.docsC.alertVarDanger":
    'ShieldAlert 图标配柔和危险浅底（bg-danger-soft、危险色描边与文字），采用 role="alert" 强制播报，用于需要立即注意的故障。',
  "demo.docsC.alertVarInfo":
    'Info 图标配琥珀强调色浅底（族内 info 为琥珀而非蓝色），role="status" 礼貌播报，适合中性提示与背景说明。',
  "demo.docsC.alertVarOk": 'CircleCheck 图标配柔和成功浅底与 role="status" 播报，适合保存完成或检查通过等结果反馈。',
  "demo.docsC.alertVarWarning":
    'TriangleAlert 图标配柔和警告浅底与 role="status" 播报，适合不阻塞流程但需留意的风险提醒。',
  "demo.docsC.alertWhen":
    "用于在文档流中持续提示某个区域或动作的状态，直到条件改变才消失。短暂通知用 Toast，紧凑状态读数用 StatusChip 或 StatusRow。",
  "demo.docsC.ansBehDirectCardCanonical":
    'DirectAnswerCard 接收内联 { answer, compact = true, trailing?, className? }，自绘带 data-direct-answer 的外壳与标题行（Zap 图标、强调色直答标签、去掉 "plugin:" 前缀的引擎胶囊与 trailing 插槽）。compact 默认为 true，即使是单位换算或天气也会强制为 sm 档；传 compact={false} 才按 kind 决定高度。主体嵌套 AnswerSurface。目录中的规范位置是 ai/tool-views 上的 results:DirectAnswerCard。',
  "demo.docsC.ansBehFramingTruth":
    "外框归属：Answers 与 DirectAnswerCard 始终自绘外壳且无 framed 属性；AnswerSurface 不画外框，只渲染内部内容或 ANSWER_CELL 凹槽；只有 CalculatorAnswer 提供 framed 属性（默认 true）。已自绘外框的组件不应再套带内边距的卡片，以免出现双边框并裁剪固定高度档位的内容。",
  "demo.docsC.ansBehStockLocaleAndPercent":
    "StockAnswer 涨跌写作 {正负号}{change.toFixed(2)} ({正负号}{change_percent.toFixed(2)}%)，其中 change_percent 已是百分点，不再乘 100。趋势图标为 ArrowUpRight/ArrowDownRight；涨跌色随语言变化：中文环境红涨（text-danger）绿跌（text-ok），其他语言相反。非 compact 含周期胶囊（仅保留 K 线数 >1 的周期）、支持键盘十字线的图表（1D 用 SegmentLine 并含 previous_close，其余用 RangeLine）与底部统计；compact 省略胶囊、统计与时间戳。",
  "demo.docsC.ansBehSurfaceDispatch":
    "Answers 按 template 分发：translations.html、weather.html、stock.html 与 legacy.html 在缺少 data 时回退到 LegacyAnswer 或 GeneralAnswer 文本。AnswerSurface 在 answer.data 为空时直接渲染 GeneralAnswer；否则由 normalizeAnswer 按 kind 分发到连通性（tor_check/self）、hash、stats、time、value、unit_conversion、weather、stock 或 translations 叶子，未知 kind 回退 GeneralAnswer。异常字段会转为有限默认值而非抛错。",
  "demo.docsC.ansBehTierSizes":
    "AnswerShell 档位取自 ANSWER_SIZE_SPECS：sm 为 h-44（compact 一律映射到 sm，非 compact 的 time、value、hash、stats、tor_check、self 也用 sm）；md 为 h-56（translations 与 unit_conversion）；lg 为 h-108（weather、stock、calculator）；auto 为自然高度 p-3（通用文本及 GeneralAnswer 回退）。固定高度档带 overflow-hidden，内容需按档位控制高度。",
  "demo.docsC.ansBehTranslations":
    "TranslationsAnswer 在 answer.translations[0] 缺失时返回 null，否则展示第一条并折叠 slice(1) 的其余项。query 会剥离开头的 !bang 指令与语言前缀（缺省回退 first.text）。语言对胶囊从 answer.url 路径或查询参数（source/target、sl/tl、from/to）解析。非 compact 有 definitions 时展示词头、前 4 条释义、至多 2 条例句与 6 个同义词胶囊，其余折进 Collapse；无 definitions 时展示 CopyValueRow 与至多 3 条例句。compact 为固定双段摘要。",
  "demo.docsC.ansBehUnitConverter":
    '属性名为 data 而非 answer。初始单位与输入值仅在挂载时从 data.from_unit、to_unit、from_value 读取一次，目标值经 SI 换算实时重算而不使用 data.to_value。单位按字母序排列；特殊单位仅内置 °C、°F、Bft（其余显示 "–"）。显示最多 6 位小数（compact 4 位），复制值最多 10 位；交换按钮把换算结果带入输入框。十进制原生文本框置于两个 ANSWER_CELL 凹槽面板内。',
  "demo.docsC.ansBehWeatherLeaf":
    "WeatherAnswer 的 sources 为必填（无来源传 []），无外壳，非 compact 为 lg 档、compact 为 sm 档。主读数含四舍五入的 °C 与 °F、本地化天气状况及可选体感、风速、湿度、气压。非 compact 还渲染 24 槽趋势图（≥3 槽才画）、逐日预报卡（≥2 个日期）与最多 3 个来源胶囊（带链接的外链打开，无链接的用 Tag）。compact 仅显示双段主读数与两列元信息。",
  "demo.docsC.ansBehWeatherMerge":
    'Answers 在 answers 为空时返回 null，否则渲染带 aria-label t("answers") 的 section。所有天气条目合并为预报数最多的一份，放在第一个天气条目的位置，并把所有天气来源汇总到 sources 一并署名；其余答案保持原顺序。外壳 data-ai-source 为 answer:<slot>，合并天气的 slot 取最长天气项的原数组下标。',
  "demo.docsC.ansInherit":
    "/results 导出的 CalculatorAnswerProps 只有 calc 与 framed，没有 className。同目录还导出 AnswerData 与 DirectAnswerData 类型用于构造兄弟组件数据。",
  "demo.docsC.ansMatCalcFr":
    "CalculatorAnswer 从 styles 引入 META 与 PRESS 片段用于按键/等宽细节，并用 primary Button 作 = 键；按键底色常量与 ANSWER_CELL 引用为本地定义。",
  "demo.docsC.ansMatCard":
    "局部常量 ANSWER_CARD 组合圆角卡片、35% accent-strong 细边与 bg-surface 底色，再由 answerShellClass(tier) 叠加各档高度、内边距与 overflow-hidden，定义在 answers 模块内而非 fragments.ts。",
  "demo.docsC.ansMatCell":
    'ANSWER_CELL（"rounded-field border border-line/80 bg-bg px-3 py-2"）作为字符串常量从 @hezhijie0327/zjdesign/results 导出，不在 ./styles。专用于单位换算双栏这类成对内凹槽，单一主读数直接放在卡片纸面上即可。',
  "demo.docsC.ansMatFragNote":
    "/styles 的 META 提供 12px 等宽弱色标签，PRESS 提供按压缩放微交互。ANSWER_CELL 从 /results 导出用于内凹槽面板，ANSWER_CARD 则是答案外壳的局部类串。",
  "demo.docsC.ansMatSummary":
    "插件答案用带 35% 琥珀细边（accent-strong/35）的 bg-surface 象牙纸面卡（局部 ANSWER_CARD），只在成对输入输出面板处使用 bg-bg 内凹槽（ANSWER_CELL）。带琥珀描边的暖纸外壳让直答区块区别于中性细边的普通搜索结果行。",
  "demo.docsC.ansPropCalc":
    '挂载时用 calc.expr 初始化输入框一次（之后改 calc.expr 需换 key 重挂载）。显示结果由 tryEvaluateExpression 对当前输入表达式实时求值，而不读取 calc.value。类型可借 CalculatorAnswerProps["calc"] 推导。',
  "demo.docsC.ansPropFramed":
    "默认 true 时把 CalculatorAnswer 主体包进 lg 档外壳（固定高 h-108、p-4、overflow-hidden）并带淡入动画。仅当宿主外层已提供卡片边框与底色时传 framed={false}。",
  "demo.docsC.ansVarAnswers":
    "多答案集合外壳，为每个答案自绘卡片外框，并把多份天气合并成预报最长的一张卡。不收 framed 或 className。",
  "demo.docsC.ansVarCalcFramed": "唯一带 framed 属性的组件：true 画 lg 外壳（h-108），false 返回裸交互主体供宿主编框。",
  "demo.docsC.ansVarDirectCard":
    "自带象牙白琥珀标题栏与外框的直答卡片；compact 默认 true，展示天气或单位换算时请传 compact={false} 放开高度档位。",
  "demo.docsC.ansVarSurface": "无外框叶子分发器，只渲染内部部件或内凹槽面板，不画外框也不提供 framed 属性。",
  "demo.docsC.ansWhen":
    "用于搜索结果顶部的插件与直接答案区块：天气、股票、翻译、单位换算、计算器、哈希、时间与数值。单一算式计算用 CalculatorAnswer；需要把多路引擎返回的异构答案统一分发、合并天气时，用 Answers 组合 AnswerSurface 与各专用叶子组件。",
  "demo.docsC.avExShapesTitle": "AnswerValue 专门支持的三种决策形状",
  "demo.docsC.avExShapesWhy":
    "展示 noul、choice、score 渲染各自进度条/概率行而非 JSON——数值、布尔等其余形状会按设计回退到 DebugPane（见上方说明）。",
  "demo.docsC.bpBehActionMarkGeometry":
    '坐标按 view.w 与 view.h（缺省取配置视口尺寸）缩放，选框与标签百分比限制在 0..100%。光标像素由覆盖层宽高（ResizeObserver 实测）乘比例后经 translate3d 定位，仅在允许动效时过渡。选框与拖拽线用 accent-strong 描边，点光标带圆环且在 pk === "click" 时附加涟漪；横向超过 55% 时标签胶囊向左翻转，置于框上方或点下方以免溢出。',
  "demo.docsC.bpBehActionMarkPk":
    'ActionMark 是 pointer-events-none 的绝对定位覆盖层（父容器需 relative，FrameImage 已满足），无 className 属性。仅当坐标点、合法四元素 box 与计算标签三者都为空时返回 null。识别的 pk 动词为 "click"、"type"、"hover"、"select"、"shot" 与 "drag"，即使没有坐标也会渲染标签胶囊。type 带 name 显示为 verb "name"，其余显示 verb name 或 verb px,py，drag 且有 x2/y2 时显示 "verb px,py → x2,y2"。',
  "demo.docsC.bpBehFrameImageSrc":
    'frameSrc 把空串转为 ""，data: 开头的字符串原样透传，其余一律拼上 "data:image/jpeg;base64," 前缀。因此 view.img 必须是 data URL 或原始 base64 截图；直接传 https:// 图片地址会拼成非法 data URL 而进入失败占位。宽高比取 view.w/view.h，缺省回退 sessionViewport()（可用 configureBrowserViewport 配置），建议显式传非零尺寸。内部渲染带 decoding="async" 的图片与同级 overlay。',
  "demo.docsC.bpBehFrameOverlayFallback":
    'FrameImage 的失败态初始为 !view.img，在 img onError 时置真、view.img 变化时重置。失败或无图时直接渲染 FramePlaceholder 而完全不渲染 overlay，因此只放在 overlay 里的控件在占位画面上也会消失。FramePlaceholder 为 role="img"（aria-label 取 t("ai_browser_frame_live")），含 VideoOff 圆盘、标题或主机名与提示文字；compact（默认 false）把圆盘从 size-11 缩到 size-8。',
  "demo.docsC.bpBehLightboxEscapeAndInput":
    "BrowserLightbox 以 portal 渲染锁定滚动与焦点的模态框，按层级依次退出：已开面板、原生全屏、画面全屏，最后调用 onClose（由宿主翻转 open）。waitLeft 始终读取 lead 会话。桌面端用 MonitorFrame 加 BrowserToolbar，移动端用 ActionDock 加面板，沉浸模式浮出自动隐藏的玻璃工具栏。指针按 view.w/h 换算坐标（拖拽阈值 8px），滚轮 250ms 节流（±600 步进），按键转发跳过输入法组合态、修饰键、内层对话框与可交互控件。",
  "demo.docsC.bpBehLightboxTabIsSession":
    '在 BrowserLightbox 中，tab 是活动会话 ID（如 "lead"、"S1"）而非网页标签页下标，onTab 在 SessionMenu 切换会话时触发。PageTabs 的回调改为发送 switch_tab 与 close_tab 浏览器动作。会话列表取自带 img 或 url 的 sessions 项（缺省回退 lead: view），activeId 依次回退 tab、"lead"、首项。会话数 >1 显示 SessionMenu，页签数 >1 显示 PageTabs；className 合并到内部 dialog 面板。',
  "demo.docsC.bpBehLocationOutbound":
    'LocationLine 仅对 http(s) 链接渲染外链（target="_blank" rel="noopener noreferrer"）与 ExternalLink 图标；相对路径或非 http 链接渲染为普通 div。标题取 page.title 或 pageLabel(page.url)（主机名加解码后的路径与查询串，根路径省略），并在 sm 以上右侧等宽弱色位再显示一份格式化地址。',
  "demo.docsC.bpBehMultiStepsData":
    'MultiSteps 区分三个来源：请求计划 call.args.steps、文本日志 call.feed 与结构化结果 call.steps（含 sections 与字符串下标的 errors）。状态图标优先级：出错或日志尾含 "error:" 显示危险图标，非致命 d.errors 显示警告图标，其余显示成功勾。每行渲染 1 起始编号徽标、动作图标与本地化动词（history/tab 还看 op）。文档读取用 StepReadRow 展示，仅当整批文档总数恰为 1 时自动展开。',
  "demo.docsC.bpBehMultiStepsNull":
    'MultiSteps 在两种情况下返回 null：call.args?.steps 不是非空数组；或 call.status === "ok" 时既无匹配 /^\\d+\\. / 的编号日志行，也没有含 url、text 或 sections 的非错误 call.steps 明细。因此 status 为 "ok" 的静态数据需带上编号 feed 文本或结构化步骤明细；pending 状态可仅凭 args.steps 渲染。',
  "demo.docsC.bpBehOutlineRefsGuard":
    'BrowserOutline 按 "\\n" 切分 snapshot，匹配 /^(?:f\\d+)?e\\d+\\t/ 的行才算交互引用行。若一行都不匹配，即使快照非空或含 Page 上下文行，也只渲染一段空态文字 t("ai_browser_outline_empty")。要显示大纲列表，快照必须包含真实的 ref 行。',
  "demo.docsC.bpBehOutlineRendering":
    'BrowserOutline 始终把不可信页面文本按纯文本渲染："-- frame <id> (<url>)" 行渲染为带 Layers 图标的框架分隔带；制表符分隔行拆为强调色等宽 ref Badge、角色图标（ROLE_ICONS，未知回退 ListTree）、等宽角色名与名称，f<数字>e 开头的引用带缩进线；其余非空行渲染 Globe 上下文行并去掉开头 "Page: "。max-h-64 滚动面板右侧留出空间放常驻的 CopyButton，复制原始快照。',
  "demo.docsC.bpBehPageTabsIndex":
    'PageTabs 回调收到的是线路 tab.index 而非数组下标。外层 tablist 内为 Button role="tab"，采用 roving tabIndex，标签取 tab.title、主机名或 #<n>。方向键与 Home/End 只移动焦点而不触发 onPick。关闭 IconButton 是标签按钮的兄弟节点，活动标签常显，非活动标签在悬停、聚焦或粗指针设备上显示。单独使用渲染全部传入标签；BrowserLightbox 仅在标签数 >1 时挂载。',
  "demo.docsC.bpBehSessionMenu":
    'SessionMenu 是完全受控的会话选择器（open、onOpenChange、entries、activeId、onPick）。内部 Popover 为 role="dialog" 的强玻璃材质；在接管弹窗内传 container={dialogNode}，使 Escape 只关闭菜单。点击任意行依次调用 onPick(id) 与 onOpenChange(false)，即使选中当前会话也会关闭。主标题显示会话身份（主会话文案或智能体短代码），网页标题只放在副标题行，并附标签页数与选中勾。',
  "demo.docsC.bpBehTabStripPassive":
    'TabStripView 是只读的换行胶囊条：活动标签用 tone="accent" variant="soft" Badge 配 Check 图标，非活动用 neutral outline。每项显示等宽 [index] 与截断标题或 url（完整 url 放 title 属性），不带点击回调（需要切换请用 PageTabs）。t 仅用于生成 sr-only 的 t("ai_browser_act_tab") 读屏后缀。',
  "demo.docsC.bpBehToolbarUrlSafety":
    "BrowserToolbar 的后退、前进与刷新按钮直接发送动作且不等待结果。editable=false 时静态地址胶囊只显示主机与路径（省略查询串，完整 URL 在 title 提示中）；editable=true 时用 SearchBox 输入并经 httpNavigationUrl 校验：去首尾空格、拒绝内部空白与非 http(s) 协议，裸主机名自动补 https://。合法输入发送带规范化 href 的 navigate 动作；过期异步响应会被忽略，失焦或外部 url 变化会清空草稿。",
  "demo.docsC.bpBehTranslateAndTransport":
    "接收 t 的组件（BrowserOutline、MultiSteps、TabStripView）需要 AiTranslate 函数（传 asAiTranslate(useZjT())）。PageTabs、BrowserToolbar、ActionMark 与 FramePlaceholder 内部用包内 useZjT，不收 t。浏览器动作经 postBrowserInput 走 configureAiTransport 配置的传输层；未配置或请求抛错时返回 null，使 MirrorSend 解析为 false。",
  "demo.docsC.bpBehTypeExports":
    '/ai 导出类型 MirrorView、MirrorSend、AiTranslate、AiSourceMeta、BrowserInputPayload，并导出 SessionMenu、PageTabs、BrowserToolbar、ActionMark、BrowserLightbox 的 Props 接口。BrowserInputAction 未在 /ai 再导出（可用 BrowserInputPayload 或 MirrorSend 参数推导），BrowserOutline、MultiSteps、LocationLine、TabStripView、FrameImage、FramePlaceholder 为内联参数类型。MirrorView 必填 url、title、img（可为 ""）、w、h。',
  "demo.docsC.bpMatFragNote":
    "均来自 /styles：READ_PANE 是机器输出窗格底（surface-2/50、pre-wrap、右侧留白）；SURFACE_CELL 是带细边的 bg-surface 单元；TOOLBAR 组合轻玻璃 GLASS 与 glass-sheen 成圆角胶囊（BrowserLightbox 另用 ICON_BTN 与 TOOLBAR_DIVIDER）。",
  "demo.docsC.bpMatReadPane":
    "READ_PANE 是 surface-2/50 的机器输出阅读底，支持 pre-wrap 换行，并用 pe-10 右侧留白给角落悬浮的 CopyButton 让位。",
  "demo.docsC.bpMatSummary":
    "材质按层级分配：浏览只读内容放在纸面/表面窗格（READ_PANE、SURFACE_CELL）；实时远端画面放在哑光 MonitorFrame 纸壳内的纯黑 MONITOR_WELL 井中；沉浸接管控件浮在玻璃材质上。玻璃不用于正文阅读层。",
  "demo.docsC.bpMatSurfaceCell":
    "SURFACE_CELL 为不透明 bg-surface 细边字段圆角卡，用于 LocationLine 地址与紧凑元信息。",
  "demo.docsC.bpMatToolbar":
    "沉浸模式的 BrowserLightbox 工具胶囊由 /styles 的 TOOLBAR（轻玻璃加 glass-sheen）配 TOOLBAR_DIVIDER 分隔点与 ICON_BTN 图标按钮组成，浮在画面上方；底部画面井保持纯黑 MONITOR_WELL。",
  "demo.docsC.bpVarChrome":
    "内置包级 i18n 的可交互镜像控件：PageTabs 切网页标签页，BrowserToolbar 管前进后退与地址，SessionMenu 切换会话。",
  "demo.docsC.bpVarMulti":
    "多步浏览调用汇总，结合计划步骤、编号日志与结构化步骤结果渲染状态图标，并支持展开单篇文档读取内容。",
  "demo.docsC.bpVarReadout":
    "工具调用体内的只读展示：LocationLine 显示当前网址，BrowserOutline 展示无障碍快照结构，TabStripView 展示不可点的页面胶囊列表。",
  "demo.docsC.bpVarStage":
    "截图画面层组件：FrameImage 渲染 base64 或 data URL 画面，ActionMark 叠画动作标注，FramePlaceholder 处理加载中或失败占位。",
  "demo.docsC.bpWhen":
    "浏览器检索读数与远程浏览器镜像界面组件：只读读数（LocationLine、BrowserOutline、TabStripView、MultiSteps）适合展示计划与页面结构；可交互镜像控件（PageTabs、BrowserToolbar、FrameImage、ActionMark、FramePlaceholder、SessionMenu）与接管弹窗 BrowserLightbox 适合实时操控场景。各组件参数接口独立，行为契约按层级在下方分组说明。",
  "demo.docsC.bttBehAbsoluteNoBottom":
    'absolute 模式类字符串是 "absolute end-6 z-20"（不含 bottom-6）——传 position="absolute" 却不在 style/className 里给 bottom，会停在静态 auto 垂直位置而不是容器底部。',
  "demo.docsC.bttBehExitPresence":
    "使用 useExitPresence(effectiveVisible)（150ms DUR.fast）：退出期间根节点带 animate-glass-out pointer-events-none，内部按钮带 inert、aria-hidden、tabIndex={-1}；!render 时返回 null。",
  "demo.docsC.bttBehJumpMotion":
    '默认点击执行 animateScroll(window, { top: direction === "top" ? 0 : document.documentElement.scrollHeight })——rAF 补间即时滚动帧，时长 min(600, max(240, distance*0.45)) ms，减弱动效下退化为瞬跳，用户滚轮/触摸/按键会打断。传 onJump 则完全绕过这套逻辑。',
  "demo.docsC.bttBehShellAlreadyMounts":
    "AppShell 在非 fullBleed 页面默认挂载统一的 PageNavDock 胶囊（目录 + 一键到顶/到底），而不再是单独的 BackToTop 圆钮——页面级导航请用 PageNavDock；独立的 BackToTop 保留给 ChatList 等内部滚动容器使用。",
  "demo.docsC.bttBehThreshold":
    "BackToTop 在未受控 visible 时注册 passive 滚动监听。向上按钮在 scrollY > threshold 时出现；向下按钮计算 max = scrollHeight - innerHeight，当 max > threshold 且 scrollY < max - threshold 时出现。传受控 visible 时不注册该监听。",
  "demo.docsC.bttInherit":
    "BackToTop 只渲染一个 ghost IconButton，接收 className 与 style，但不展开其余 ButtonHTMLAttributes，不透传额外 onClick 或 aria-*。",
  "demo.docsC.bttMatFragNote":
    "GLASS（来自 /styles）赋予 BackToTop 浮动圆片 70% bg-glass 光学玻璃、glass-optics 折射与背景模糊。用 cn() 覆盖背景类时会在 optical-paint 组内正确合并，不叠加重复光学层。",
  "demo.docsC.bttMatGlass":
    "按钮以 40px 圆形 ghost IconButton 叠在 GLASS 上（70% bg-glass 光学玻璃加模糊与玻璃阴影），作为浮动页面导航轻盈通透，而非实心墨章。",
  "demo.docsC.bttMatStack":
    'FAB_STACK（src/lib/fabStack.ts）定义 baseBottom "bottom-6"、aboveBottom "bottom-20"（单 BackToTop 上方）与 abovePageNav "bottom-40"（多钮 PageNavDock 上方），避免悬浮按钮互相重叠。',
  "demo.docsC.bttMatSummary":
    "BackToTop 是浮在页面内容上方的小型铬件——属于允许半透明玻璃模糊的悬浮操作位（与阅读表面不同）。",
  "demo.docsC.bttPropClassName": "在定位与尺寸类之后合并到 IconButton 上，可用来微调 end 或 bottom 偏移。",
  "demo.docsC.bttPropDirection": "同时决定箭头图标、出现时的滚动方向判断、默认跳转目标（顶部或底部）与默认无障碍标签。",
  "demo.docsC.bttPropLabel":
    '传给 IconButton 的无障碍标签（aria-label 与 title）；省略时按方向回退到 t("misc.backToTop") 或 t("misc.jumpToBottom")。',
  "demo.docsC.bttPropOnJump":
    "覆盖默认点击动作：传入后只调用 onJump() 而不再对 window 执行平滑滚动，适合接管内部滚动容器的定位。",
  "demo.docsC.bttPropPosition":
    '"fixed" 固定在视口末端底部（z-40）；"absolute" 相对定位祖先放置（z-20）且不写 bottom-*，需通过 style 或 className 自行给 bottom。',
  "demo.docsC.bttPropStyle":
    '合并到 IconButton 上的内联样式。position="absolute" 时因组件不加 bottom-* 类，可在此指定 bottom 等偏移。',
  "demo.docsC.bttPropThreshold":
    "出现的滚动像素阈值。回顶模式要求 scrollY 严格大于 threshold；向下模式还要求距页面底部超过 threshold 像素。",
  "demo.docsC.bttPropVisible":
    "受控显隐覆盖：值不等于 undefined 时跳过 window 滚动监听。无论哪种模式，显隐都经过 150ms 过渡。",
  "demo.docsC.bttVarBottom":
    "ChevronDown 图标，仅当页面可滚高度大于阈值且当前位置距底部仍超过阈值像素时出现，标签默认取 misc.jumpToBottom。",
  "demo.docsC.bttVarControlled":
    "传入 visible（含 false）时完全跳过 window 滚动监听并直接按 visible 显隐，适合搭配内部滚动容器的 onScroll 使用。",
  "demo.docsC.bttVarPosition":
    "fixed 固定到视口末端底部（z-40）；absolute 放进 relative 容器（end-6、z-20）且不带 bottom-*，需用 style 或 className 指定 bottom。",
  "demo.docsC.bttVarTop":
    "ChevronUp 图标，在 window.scrollY 超过阈值时出现，默认平滑回到顶部 0，标签默认取 misc.backToTop。",
  "demo.docsC.bttWhen":
    '独立 BackToTop 适合内部滚动容器（如聊天列表配 position="absolute" 与受控 visible/onJump）。整页的目录与到顶/到底一体化导航请用 PageNavDock（AppShell 已内置）。',
  "demo.docsC.bubBehCornerRule":
    '圆角与对齐随 placement 与色调变化：neutral 气泡在 placement="end" 时只加 ml-auto（"start" 不加），保持左右对称的 rounded-2xl 圆角；accent 与 paper 色调在 "end" 加 BUBBLE_END（ml-auto rounded-br-md），否则加 BUBBLE_START（rounded-bl-md）。右对齐用户气泡需显式传 placement="end"。',
  "demo.docsC.bubBehPureContent":
    "Bubble 只渲染一个带 BUBBLE、色调、圆角与 className 的内容 div，无 role、aria-label，也不设操作、头像或元信息插槽。时间戳、ChatActions 与附件请放在按 placement 对齐的外层容器里。",
  "demo.docsC.bubBehToneStyles":
    'BubbleTone（"accent"、"paper"、默认 "neutral"）与 BubblePlacement（默认 "start"、"end"）均从 /chat 导出。accent 用 bg-accent-soft 配宽松行距，paper 用 border-line 配 bg-bg 与 24px 行距，neutral 用 bg-surface-2。基础气泡类为 max-w-[88%] rounded-2xl px-3 py-2 text-sm，根节点另带 break-words 与 dir="auto"。',
  "demo.docsC.bubbleExCornersTitle": "neutral 边距对齐与 accent/paper 缺角对比",
  "demo.docsC.bubbleExCornersWhy":
    "并排对比两种 placement 下的色调差异：neutral 保持左右对称圆角（只变 ml-auto），paper 与 accent 才在左下或右下角收小圆角。",
  "demo.docsC.cAccBehMaxOneAndMinFill":
    "值域固定 max={1}（不随数据变化）。与漏斗相同，BarRow 给 Meter 传了 minFill={3}——受 Meter 下限公式影响，score 为 0 也会画出 3% 细条。",
  "demo.docsC.cAccBehReadoutFormat":
    '读数文字为 (item.score * 100).toFixed(1)——例如 score 0.912 显示 "91.2"（不带百分号）。文字按原始 score 计算不预夹 0–1，因此 score 1.2 会显示 "120.0" 而柱仍满格。',
  "demo.docsC.cAccBehRolesAndSlots":
    'AccuracyBarChart 外层是带 role="img" 与 aria-label={label} 的 div，内部 role="meter" 语义对读屏被压平，关键数值请写进 label 或周边文字。BarRow 含 w-28 标签、h-5 轨道与 w-12 等宽读数。AccuracyBar（{ name, score, target? }）未从主入口导出，可内联或用 ComponentProps 提取。',
  "demo.docsC.cAccBehTargetLine":
    "标记是否显示只判断 target !== undefined（不做真值判断）：target={0} 确实会渲染 0% 目标标记，只有省略 target（undefined）才不渲染。BarRow 计算 targetPct = 把 (target / safeMax) * 100 夹到 0..100（safeMax = max > 0 时取 max 否则取 1，AccuracyBarChart 中 max 为 1），并在 insetInlineStart: calc(targetPct% - 1px) 处画出 aria-hidden 的 w-0.5 rounded-full bg-ink-2 细线。越界 target 会被夹到 0% 或 100%。",
  "demo.docsC.cAccVarReadout": '数值标签为 (score*100).toFixed(1)，不带 "%" 后缀。',
  "demo.docsC.cAccVarScore": "score 预期 0–1；填充宽度按 Meter max=1 夹取，但有 3% 下限。",
  "demo.docsC.cAccVarTarget": "可选目标细线位于夹取后的 target * 100% 位置。",
  "demo.docsC.cAccWhen":
    "展示带可选目标线的 0–1 基准或 SLO 指标（准确率、覆盖率、延迟 SLO），紧凑标签行配琥珀进度条与目标细线；多类别计数值对比改用 BarChart。",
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
    "封闭的 BarChartProps 接口，不展开 HTMLAttributes 也不透传 ref；数值与标签按每组内的序列下标对齐。",
  "demo.docsC.cBarPropClassName": "合并在外层包装 div 上，内部 svg 保持固定 h-56（224px）高度。",
  "demo.docsC.cBarPropLabel": '<svg role="img" aria-label={label}> 的必填无障碍名称。',
  "demo.docsC.cBarPropLabels": "必填类别标签（每个标签一组柱）。与 LineChart 不同，这里 labels 为必填。",
  "demo.docsC.cBarPropSeries":
    "必填序列数组 { name: string; values: number[] }（BarSeries）。各数值映射为所属标签组内的柱高。",
  "demo.docsC.cBarVarDomain":
    "柱高按 max = max(1, ...数值) 缩放到 100 单位 viewBox 中的 88 高度；正值至少保留 0.6 单位细条，负值画为 0 高度。",
  "demo.docsC.cBarVarLabels": "每个 label 一组柱；组宽分母为 max(labels.length, 1)。",
  "demo.docsC.cBarVarSeries": "各序列平分组内宽度；按 CHART_SERIES 着色；series.length > 1 自动显示 Legend。",
  "demo.docsC.cBarWhen":
    "对离散类别做单组或多组并列比较（套件得分、请求计数），各组在同一标签下并排、比例尺从零开始。连续有序趋势改用 LineChart。",
  "demo.docsC.cBenchColBehLabelA11y":
    "BarChart 的 label 为必填 svg aria-label——传具体指标名称（如基准套件得分），让读屏用户听到的不是一个笼统图形名称。",
  "demo.docsC.cBenchColBehRecipeOnly":
    "BarChart 按 max = Math.max(1, ...全部数值) 缩放柱高至绘图区 88% 高度（正值保留至少 0.6% 细条），序列多于一个时在上方自动渲染 Legend。",
  "demo.docsC.cBenchColBehUsesBarChart":
    '实际渲染的是主入口的 BarChart：0..max（下限 1）上的非负分组柱、负值柱高夹为 0、h-56 svg role="img" 且每柱带原生 <title>、series.length > 1 自动 Legend、底部 HTML 标签。',
  "demo.docsC.cBenchColVarLabels": "作为 BarChart labels 传入的测试套件名（显示为底部 X 标签）。",
  "demo.docsC.cBenchColVarSeries":
    "作为 BarChart series [{ name, values }] 传入的模型得分——两个模型时自动出现 Legend。",
  "demo.docsC.cBenchColWhen":
    "基准对比柱状图请直接使用 BarChart，包内没有独立的 BenchmarkColumnChart 组件。分组柱在零基线比例尺上并排排列，适合对比测试套件或模型得分。",
  "demo.docsC.cBenchRankBehBarListScale":
    "BarList 按最大非负权重（比例尺分母最小为 1）归一化条长并保留调用方数组顺序，不自行排序。默认读数取 valueLabel 或 weight.toLocaleString()。",
  "demo.docsC.cBenchRankBehListA11y":
    'BarList 没有 label 属性——渲染 <ul className="space-y-2"> 加每行 <li>（语义列表而非 role="img"）。内部 BarRow 的 Meter 仅当 item.label 为字符串时设置 aria-label；传 ReactNode 标签时 Meter 无显式 ariaLabel（旁边有可见标签）。槽位宽：label w-32 text-sm，读数 w-12。',
  "demo.docsC.cBenchRankBehRecipeOnly":
    'BenchmarkRankingChart 在 src/ 中不存在——示例从主入口引入 <BarList items={...} />，用带名次前缀的 label 字符串（"1 · ..."）和单位后缀 valueLabel。',
  "demo.docsC.cBenchRankBehZeroAndNegative":
    "与 Funnel（minFill 8）和 AccuracyBar（minFill 3）不同，BarList 不传 minFill（默认 0）——权重为 0 的行精确画 scaleX(0) 并保留读数（有测试锁定）。负权重柱填充夹为 0，而未覆盖的读数文字仍打印原始 weight。",
  "demo.docsC.cBenchRankVarCanonical":
    "按最大非负权重归一化的横向排名条，完整属性见 charts/bar-list。本页示例用 valueLabel 展示自定义格式的分数读数。",
  "demo.docsC.cBenchRankVarValueLabel":
    '可选格式化好的 ReactNode 读数（如 "88.4 pts"），覆盖默认的 weight.toLocaleString()。',
  "demo.docsC.cBenchRankVarWeight": "weight 按 items 中最大非负权重归一化（而非固定对 100）。",
  "demo.docsC.cBenchRankWhen":
    "基准排行榜请直接组合 BarList，包内没有 BenchmarkRankingChart 导出。可通过 valueLabel 传入格式化好的分数字符串，让排名读数清晰易扫读。",
  "demo.docsC.cBenchScatBehRecipeOnly":
    "ScatterChart 按序列下标取 CHART_SERIES 颜色给圆点着色，多序列时在上方渲染 Legend，点详情通过原生悬停 title 展示，并支持 xLabel 与 yLabel 坐标说明。",
  "demo.docsC.cBenchScatBehTooltipIdentity":
    '点的身份靠原生 <title> "<序列> · <点名>: (<x>, <y>)" 呈现——浏览器只在悬停到圆点上时弹出提示，图上没有常驻模型文字，圆点也不能 Tab 聚焦。若需无需悬停即可读到模型名，请在旁边配数据表/列表。',
  "demo.docsC.cBenchScatBehUsesScatter":
    "由于 ScatterChart 按观测 x、y 极值独立缩放（非固定 0–1），很小的成本差异（如 0.35 与 0.42）也会被拉满到整个绘图宽度。图形为等比 meet、圆点 r=1.6 加两条坐标轴线。",
  "demo.docsC.cBenchScatVarAxes":
    "x 值放成本（$ / 1M tokens），y 值放基准得分；xLabel 与 yLabel 在 HTML 中标注坐标含义。",
  "demo.docsC.cBenchScatVarName": "每个点的 name（模型标识）通过原生 <title> 在悬停时显示。",
  "demo.docsC.cBenchScatWhen":
    "成本与质量的基准散点对比请直接用 ScatterChart（包内无 BenchmarkScatterChart 导出）。x、y 两轴各自按观测极值缩放，适合不同量纲指标间的权衡展示。",
  "demo.docsC.cCandleBehBodyBounds":
    "每根蜡烛槽宽 100 / candles.length；实体宽 = max(slot * 0.55, 0.8)，实体高 = max(上下沿距离, 0.6)，让极窄振幅和十字星仍可见。自定义网格刻度位于 [6, 31, 56, 81]，不画底部基线。",
  "demo.docsC.cCandleBehDojiAndGold":
    "up = c.close >= c.open（open === close 的十字星也算上涨金柱，最小高度 0.6）。阳线实心 accent-strong；阴线空心 var(--surface) 纸面加 0.5px ink-3 描边。这里不使用 var(--ok)/var(--danger) 令牌。",
  "demo.docsC.cCandleBehDomain":
    "值域严格取最低 low 到最高 high，span = max - min || 1，映射到 SVG y 92 至 4（y(v) = 4 + (1 - (v-min)/span)*88）——最高最高价上方与最低价下方没有额外留白。",
  "demo.docsC.cCandleBehSvgClassAndTitles":
    'CandlestickChart 渲染 role="img"、带 aria-label 的 svg，基础类 h-56 w-full（className 合并在 svg 上可覆盖高度），viewBox="0 0 100 100"、preserveAspectRatio="none"。每根蜡烛带原生 title，文本为 "<time> · O 开 H 高 L 低 C 收"。',
  "demo.docsC.cCandleVarDown":
    "收盘价低于开盘价时画空心柱体（surface 底色配 ink-3 细描边与影线），用空心与琥珀实心区分涨跌。",
  "demo.docsC.cCandleVarEmpty": "candles 为空数组时直接返回 null 而不画空框，空数据提示由调用方在外部按需渲染。",
  "demo.docsC.cCandleVarUp":
    "收盘价大于等于开盘价（含十字星）时画实心 accent-strong 柱体配 accent 影线，与空心跌柱形成清晰对比。",
  "demo.docsC.cCandleWhen":
    "在有序交易周期上展示紧凑 OHLC 蜡烛线，采用族内琥珀涨、空心纸跌的视觉语言而非红绿配色。不需要开高低收细节的轻量趋势可改用 Sparkline。",
  "demo.docsC.cCompBehBarOrderAndColors":
    '柱先画（位于折线下方），opacity="0.7"、CHART_SERIES[si] 色、组宽 = groupSlot * 0.72、正值柱最小高 0.6，柱 rect 带原生 <title>。负值夹为 0 高度。',
  "demo.docsC.cCompBehLabelsSlots":
    "labels 必填并决定类别槽数（points）。请保持 labels.length 与序列值数对齐——bars 会按 points || s.values.length 截取，lines 遍历自身数值；底部 HTML 标签排布与 BarChart 类似。",
  "demo.docsC.cCompBehLegendSlots":
    "当 bars.length + lines.length > 1 时渲染 Legend，按先 bars 后 lines 排列，颜色槽与实际绘制连续对应。",
  "demo.docsC.cCompBehLineNoTitles":
    "ComposedChart 的折线画在类别中心（xCenter(i) = i*groupSlot + groupSlot/2），描边色取 CHART_SERIES[(si + bars.length) % 12]（接在柱序列色槽之后），线宽 2 非缩放。顶点不带 title 元素，图表也没有悬停提示框。",
  "demo.docsC.cCompBehSharedScale":
    "共享比例尺公式：max = Math.max(1, ...allBarAndLineValues)，yOf(v) = 98 - (Math.max(0, v) / max) * 88。上方 Playground 示例里 token 柱值（约 320–520）远大于 0.72–0.86 的比率，折线因此贴着底部——实际使用请让两者量纲可比（或把比率预先换算到相近数值量级）。",
  "demo.docsC.cCompVarBars": "bars 先画作为底层（不透明度 0.7），每根柱带原生 <title>。",
  "demo.docsC.cCompVarLines": "画在柱子上方类别中心的折线，描边 2px 非缩放；顶点不带原生 title，也没有悬停提示。",
  "demo.docsC.cCompVarSharedScale":
    "柱与线共用按全部数值最大值归一化的 y 轴，因此两组序列需保持量纲可比，或预先把比率换算到相近量级。",
  "demo.docsC.cCompWhen":
    "在相同类别位置把折线叠在柱组上，前提是柱与线量纲和数值范围可比。两者共用一个 y 轴（无右侧副轴），量级悬殊的指标不宜混画。",
  "demo.docsC.cDbBehBarsDomain":
    "Sparkline 的 bars 模式用 max = max(...data, 0.0001)、min = min(0, ...data)，span = max - min || 1。柱高占满 0..100 的 viewBox 高度（不留上下边距），从 y = 100 向上绘制。每根柱分 100 / max(n, 1) 等宽槽，宽度为 max(slot * 0.62, 0.6)，填充 var(--accent-strong)。负值只会拉低 min，柱子仍从基线向上画而不向下画。",
  "demo.docsC.cDbBehLineAreaDomain":
    "Sparkline 的 line 与 area 模式值域固定包含 0 和 1（max = max(...data, 1)，min = min(...data, 0)），y 映射到 5..95 而非顶满上下边。x 步长为 100 / max(data.length - 1, 1)，单个数据点落在 x = 0。",
  "demo.docsC.cDbBehRetiredExports":
    "Sparkline 在单一组件内按 variant 直接实现 line、area 与 bars 三种画法，不委托给 AreaChart 或 DataBars 导出组件。颜色按变体取自族令牌，无 strokeWidth 或 color 属性。",
  "demo.docsC.cDbBehStrokeAndFill":
    "各变体样式：line = polyline 无填充、描边 var(--chart-gold)、宽 3（圆头端点/圆角连接、vectorEffect 非缩放描边）；area = 同款折线宽 2.5，底下衬闭合多边形 fill var(--accent-soft)；bars = 实心 rect fill var(--accent-strong)，单根柱无 <title> 提示。",
  "demo.docsC.cDbBehSvgAndEmpty":
    'Sparkline 三种变体都渲染带 role="img"、aria-label={label}、viewBox="0 0 100 100" 与 preserveAspectRatio="none" 的 svg（外层类 cn("h-12 w-full", className)）。非等比缩放只拉伸横向间距，non-scaling-stroke 保持线宽不变。data 为空数组时仍渲染带标签的空 svg，不返回 null。',
  "demo.docsC.cDbInherit":
    "封闭的 SparklineProps，不透传 HTMLAttributes 或 ref，也没有 strokeWidth 与 color 属性，颜色按变体固定到族令牌。",
  "demo.docsC.cDbPropClassName":
    '在默认 h-12 w-full 之后合并到 svg 上，因此传 className="h-8 w-24" 可直接覆盖为紧凑行内尺寸。',
  "demo.docsC.cDbPropData":
    "映射到 0..100 viewBox 的数值序列（类型标注为可变 number[]）。传空数组仍渲染带无障碍标签的空 svg。",
  "demo.docsC.cDbPropLabel": 'svg（role="img"）的必填无障碍名称。组件不画文字坐标轴或数值，label 应概括趋势含义。',
  "demo.docsC.cDbPropVariant":
    "选择 line（默认）、area 或 bars 形态。SparklineVariant 未从主入口导出，可用 ComponentProps 推导或字面联合类型。",
  "demo.docsC.cDbVarArea": "在包含 0–1 的同一值域上画折线并在下方铺浅琥珀多边形填充，让紧凑趋势更有面积分量感。",
  "demo.docsC.cDbVarBars": "从零基线到序列最大值（含极小正值下限）缩放的微型竖条，适合比较离散分桶大小。",
  "demo.docsC.cDbVarLine": "默认折线形态，值域固定包含 0 和 1，为高峰值上方留出呼吸空间而不会顶满边缘。",
  "demo.docsC.cDbWhen":
    "卡片内嵌迷你趋势图使用 Sparkline 的 line、area 或 bars 变体（包内无 DataBars 导出）。离散分桶计数选 bars，紧凑连续趋势选 line 或 area。",
  "demo.docsC.cFunBehBarRowRoles":
    'FunnelChart 用带 role="img" 和 aria-label={label} 的外层 div 包裹 BarRow 行。按 ARIA 规则 role="img" 的后代对辅助技术表现为装饰性内容，内部 role="meter" 语义会被压平，因此精确数值需通过外层 label 或周边文本、表格传达。BarRow 仅在 label 为字符串时给 Meter 设 aria-label。',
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
    "展示同一初始队列的有序阶段转化（提问、规划、搜索、成文），各条形相对第 0 阶段取值而非上一阶段。彼此独立的类别对比请用 BarChart。",
  "demo.docsC.cGaugeBehDialStroke":
    '半圆表盘 svg viewBox="0 0 100 58"、半径 40、strokeWidth 6：底弧轨道 var(--line)，数值弧段 var(--accent-strong)。纯描边几何——无渐变填充或 ink-stamp。',
  "demo.docsC.cGaugeBehFigureAria":
    'GaugeChart 把 role="img" 与 aria-label={label} 放在居中 figure 上（固定宽 w-56 即 224px，上限 max-w-full），内部 svg 不带独立 role 或标签。下方标题显示 label 加可选的 " · {unit}"，但无障碍名称只含 label；需要读屏念出单位时请把单位写进 label。',
  "demo.docsC.cGaugeBehTicksPlusOne":
    "默认 ticks = 10 会画 ticks + 1 = 11 根刻度线，角度为 π - π*i/ticks（i 取 0..ticks 含两端）。传 ticks={0} 会除以零——务必传正整数。",
  "demo.docsC.cGaugeBehValuePercent":
    "v = clamp(0, 1, value)。中央可见读数为 Math.round(v*100)%，衬线 text-2xl font-bold tabular-nums——小数百分比四舍五入为整数。",
  "demo.docsC.cGaugeVarTicks": "控制圆弧刻度密度，沿弧画出 ticks + 1 条刻度线。保持 ticks >= 1 以免角度计算除以零。",
  "demo.docsC.cGaugeVarUnit": '可选单位/上下文说明，以 "label · unit" 形式追加到标题后。',
  "demo.docsC.cGaugeVarValue": "读数夹到 0..1，居中显示为 Math.round(v*100)% 百分比整数。",
  "demo.docsC.cGaugeWhen":
    "单个有界 0–1 比率（配额占用、磁盘压力、完成率）用径向仪表比纯数字更直观。适合两三个并排或小网格，不适合一次对比几十个指标。",
  "demo.docsC.cHeatBehContinuousMix":
    "色阶由 heatColor(v) 生成：把有限 v 夹到 [0, 1]（非有限值 -> 0），按黄金比例曲线 t^φ（φ≈1.618034）映射后返回 color-mix(in oklab, var(--accent-strong) <Math.round(t^φ×100)>%, var(--surface-2))——低值柔和纸感、高值琥珀浓郁，连续混色而非离散色块。缺失单元格 values[ri]?.[ci] 按 0 处理。",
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
    "单元格强度预期为 0..1：组件只把颜色输入夹在该区间内，不会按数据的最小最大值自动归一化。",
  "demo.docsC.cHeatWhen":
    "已归一化到 0–1 的行 × 列强度矩阵（星期 × 小时活跃度、类别 × 模型得分）。与族内多数 SVG 图表不同，它渲染语义化 HTML 表格。",
  "demo.docsC.cLineBehAutoLegend":
    '当 series.length > 1 时 LineChart 自带 <Legend className="mb-2"> 显示序列名——不要在上方再叠一个相同标签的外置 Legend（下方规范示例特意直接使用内置图例）。',
  "demo.docsC.cLineBehGeometry":
    '内部固定 <svg className="h-56 w-full" viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label={label}>：基线网格 y=98、自定义刻度 [8, 33, 58, 83]，折线描边 CHART_SERIES[si % 12]、strokeWidth=2 并带 vectorEffect="non-scaling-stroke"（拉伸时线宽仍为 2px）。',
  "demo.docsC.cLineBehHoverTooltip":
    "指针移动把准星下标夹在 0..points-1，有效索引处渲染竖直准星线与序列圆点；提示卡片仅在 labels?.[hover] 非空时出现。svg 的 viewBox 高度为 100，折线点的 y 坐标由 yPct 计算。",
  "demo.docsC.cLineBehLegendItems":
    'Legend 的 items 接受字符串或 LegendItem 对象（{ label, value?, hint?, color? }），另有 reversed 与 className。LegendItem 只在 Legend.tsx 文件导出而未进根入口桶，可用 ComponentProps<typeof Legend>["items"][number] 推导类型。',
  "demo.docsC.cLineBehLegendReversed":
    'Legend 优先取 item.color，否则取 CHART_SERIES[i % 12]；reversed 为真时取 CHART_SERIES[items.length - 1 - i]（反向索引无取模，反向列表建议不超过 12 项以免颜色为 undefined）。渲染原生 ul/li 与装饰圆点；value、hint 在 !== undefined 时显示，label 截断。纵向排列传 className="flex-col items-start"。',
  "demo.docsC.cLineBehScalePool":
    "makeChartScale 过滤序列与 domain 附加数中的非有限值，取 min/max（span 为 0 时取 1），yPct 上下各留 8% 余量（峰值约 6.9%、谷值约 93.1%），使峰谷不贴 svg 边缘。",
  "demo.docsC.cLineBehXLabels":
    "svg 下方 HTML X 标签行：标签数 <= 8 时全部显示；超过 8 个时按步长 Math.ceil(labels.length / 8) 加最后一个索引抽样显示，并以空 <span> 占位保持等宽 flex 对齐。",
  "demo.docsC.cLineInherit":
    "LineChartProps 为封闭接口，不展开 HTMLAttributes 或 ref。自定义图例或标题需要配套颜色时，可从主入口导入 CHART_SERIES 与 makeChartScale。",
  "demo.docsC.cLinePropClassName": "合并在外层包装 div 而非 svg 上；内部 svg 高度固定为 h-56（224px）。",
  "demo.docsC.cLinePropDomain":
    "追加进比例尺值域计算的参考数值，只拓宽最小/最大值范围，不会画出参考线。要画目标线请传一条常数序列。",
  "demo.docsC.cLinePropLabel": '写入 svg（role="img"）aria-label 的无障碍名称，不会在画面上作为标题显示。',
  "demo.docsC.cLinePropLabels":
    "可选 X 轴刻度标签，同时驱动悬停提示：有效悬停时准星线与圆点总会出现，但浮动文字框仅在 labels[hover] 非空时显示。",
  "demo.docsC.cLinePropSeries":
    "待绘制的命名序列。X 方向点数基准取 series[0]?.values.length，所有序列都按它映射，请保持长度一致以免折线被压缩或悬出。",
  "demo.docsC.cLineVarDomain": "并入最小/最大值计算的额外数值（用于给目标边界预留余量），只扩值域而不画参考线。",
  "demo.docsC.cLineVarLabels":
    "绘制在图形下方的 X 刻度标签；有效悬停时准星与圆点总会显示，浮动文字提示框仅在 labels[hoverIndex] 非空时出现。",
  "demo.docsC.cLineVarLegend":
    "当 series.length > 1 时在 svg 上方渲染一行 Legend；独立 Legend 也可从主入口导入用于自定义排布。",
  "demo.docsC.cLineVarSeries": "一条或多条 { name, values } 序列，按 CHART_SERIES 顺序着色（12 个色槽取模循环）。",
  "demo.docsC.cLineWhen":
    "有序类别上的连续趋势（时间序列、延迟分位、比率），渲染带无障碍标签的 SVG 折线并在多序列时自动带 Legend。Legend 也可单独导入使用。",
  "demo.docsC.cRadarBehAxisFooter":
    '下方带顶边细线的等宽小字行打印 axes.join(" · ")——长维度列表作为一整行文本排布而非分散标签。className 合并在最外层 flex 容器上。',
  "demo.docsC.cRadarBehClampAndRings":
    "数值围绕中心 (50, 50) 在半径 42 内夹取到 0..1，越界点不会飞出最外多边形；参考环位于 0.25、0.5、0.75 与 1。",
  "demo.docsC.cRadarBehClockwiseOrder":
    "第 i 根辐条角度从 -Math.PI/2 起按 (2π / axes.length) 顺时针递增——所有序列 values 数组必须严格按同一 axes 顺序对齐。",
  "demo.docsC.cRadarBehFillAndTitle":
    '多边形描边 CHART_SERIES[si]（宽 1.5），填充 fillOpacity="0.18" 并带原生 <title>{s.name}</title>（悬停在色块上显示序列名；顶点无数值提示）。',
  "demo.docsC.cRadarBehSquareSvg":
    "雷达 svg 固定正方形 h-56 w-56 max-w-full（224px）并采用默认 aspect meet 等比显示，不把圆环拉成椭圆；旁边配纵向 Legend。",
  "demo.docsC.cRadarVarAxes": "每个名称一根辐条（从正上方 -π/2 起顺时针排列）。",
  "demo.docsC.cRadarVarLegend":
    '图表旁始终渲染纵向 <Legend className="flex-col items-start">（即使只有 1 个序列也显示）。',
  "demo.docsC.cRadarVarSeries": "各序列 values 顺序与 axes 一一对应并由调用方归一化到 0–1（渲染器也会再夹取）。",
  "demo.docsC.cRadarWhen":
    "在 3 个以上归一化到 0–1 的命名维度上对比少量画像，由正方形 SVG 雷达图加常驻纵向 Legend 组成。只有两个维度或类别很多时优先用柱状图。",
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
  "demo.docsC.cRelSparkline": "行内微型趋势图，支持折线、面积与柱状三种形态。",
  "demo.docsC.cRelStockTicker": "带 TrendingUp/Down 图标的紧凑股票代码/价格/涨跌条。",
  "demo.docsC.cRelTracker": "使用同一连续热度色阶、按周列排布的活动追踪格。",
  "demo.docsC.cRelTreemap": "一维横向权重占比条。",
  "demo.docsC.cSankeyBehFixedNodeGaps":
    "纵向流量预算为 100 单位中的 90，每个节点堆叠后游标按数组顺序前进 height + 3，3 单位间隙固定、不按总量缩放。节点过多时（例如 20 个源节点多出 60 单位间隙）会超出 100 高的 viewBox 底边被裁掉。",
  "demo.docsC.cSankeyBehNodeLabels":
    '文字标签为 SVG <text> fontSize 4.5、fill var(--ink)：源标签 textAnchor="end" 放在左节点条左侧，目标标签在右节点条右侧。SVG 文本不自动省略截断——节点名请保持简短。除原生 <title> 外无图例或悬浮提示组件。',
  "demo.docsC.cSankeyBehRibbonsAndOrder":
    '节点高度为关联流量和（源算出向、目标算入向）除以总量乘 90。流带按 flows 顺序在各源和目标上叠放，厚度 (value / total) * 90，用三次贝塞尔带绘制，取 CHART_SERIES 颜色、透明度 0.35，并带 "from → to: value" 原生 title。节点竖条宽 2.5，填 accent-strong。',
  "demo.docsC.cSankeyBehSvgClassAspect":
    'svg 类名为 cn("h-72 w-full", className)（className 可覆盖默认 288px 高度），带 role="img" 并使用默认 aspect meet 等比缩放，宽容器两侧留白而不拉宽流带。',
  "demo.docsC.cSankeyBehTotalIncludesUnknown":
    "total =（所有 flows 的 value 之和）|| 1——在查找端点之前计算。代码遇到未知端点会跳过（if (!l || !r) return null），但其数值已经加大了 total，使所有合法节点与流带都按比例变细。务必保证每个 flow.from 都在 sources 中、flow.to 都在 targets 中。",
  "demo.docsC.cSankeyVarFlows":
    "flows 形如 Array<{ from: string; to: string; value: number }>——流带按 flows 数组顺序叠放绘制。",
  "demo.docsC.cSankeyVarNodes":
    "sources（左侧有序节点）与 targets（右侧有序节点）是两个独立字符串数组；flow 的 from/to 必须与其中字符串完全一致。",
  "demo.docsC.cSankeyVarUnknown":
    "from 或 to 名称不在 sources、targets 中的 flow 在画面上被跳过，但仍计入总流量分母从而压细其他流带，请先校验端点名。",
  "demo.docsC.cSankeyWhen":
    "表达左侧来源到右侧去向的两列流量分配，一个阶段分流到多个去向桶。布局固定为两列，不适合多层级 DAG 流向。",
  "demo.docsC.cScatBehAspectMeet":
    '使用默认 preserveAspectRatio（meet）——不同于 Line/Bar 设置 "none"——因此无论容器宽高比如何圆点都保持正圆，宽容器内 viewBox 两侧会留白。',
  "demo.docsC.cScatBehCaptionsLegend":
    "仅当 series.length > 1 时自动显示 Legend（单序列但需分组图例时请自行放 Legend）。xLabel 或 yLabel 任一非空时，下方说明行左侧显示 yLabel、右侧显示 xLabel。",
  "demo.docsC.cScatBehClassOnSvg":
    'ScatterChart 把 className 作为 svgClassName 合并进 cn("h-56 w-full", svgClassName)，传 className="h-80" 即可改高度；外层包装固定 min-w-0。',
  "demo.docsC.cScatBehDotsAndTitles":
    '标记为 r=1.6、fillOpacity=0.85 的圆点，带 <title> "<序列>[ · <点名>]: (<x>, <y>)"（无 name 时省略括号段）。坐标轴线位于 x=2 与 y=94（var(--line)）——无数字刻度也无悬停十字框。',
  "demo.docsC.cScatBehEqualValuesEdge":
    "退化值域边界：若所有 x 值相等，xSpan 回退为 1 且 x - xMin = 0，所有点都落在 x = 4（最左缘）；所有 y 值相等时全部点落在 y = 94（最下缘）而非垂直居中。需要居中时请在输入层做偏移或补充基准点。",
  "demo.docsC.cScatBehIndependentAxes":
    "ScatterChart 把 x 与 y 跨全部点各自独立映射到 viewBox 的 4..96 与 94..6（跨度兜底为 1），y 越大越靠上，两轴不共用缩放跨度。",
  "demo.docsC.cScatVarAxisLabels":
    "可选绘制在图形下方的 HTML 坐标说明（yLabel 左、xLabel 右）——坐标轴上不绘制数字刻度。",
  "demo.docsC.cScatVarClassName":
    'className 作为 svgClassName 直接合并到 svg 而非外层 div 上，因此传 className="h-80" 即可覆盖默认高度。',
  "demo.docsC.cScatVarPoints":
    "series 形如 { name, points: Array<{ x, y, name? }> }；圆点原生 title 显示序列名、可选 point.name 与原始 (x, y)。",
  "demo.docsC.cScatWhen":
    "两个不同量纲指标间的二维关系（价格对得分、规模对延迟），x、y 按各自观测极值独立缩放。x 轴为类别名称时请改用 BarChart。",
  "demo.docsC.cStockBehColorsFixed":
    '涨跌文字颜色在所有语言下固定为上涨 text-ok、下跌 text-danger——StockTicker 不采用 StockAnswer 的中文红涨规则（redUp = locale.startsWith("zh")）。代码为 font-medium text-ink；整行 font-mono text-xs。',
  "demo.docsC.cStockBehFractionalChange":
    '涨跌幅公式：up = row.change >= 0；文字 = (up ? "+" : "") 加上 (change*100).toFixed(2) 再加 "%"。即 0.0124 -> "+1.24%"，0 -> "+0.00%"，-0.0082 -> "-0.82%"（负号来自 toFixed 本身）。对比 StockAnswer：它使用的 change_percent 已是百分点，不再乘 100。',
  "demo.docsC.cStockBehIconsTrending":
    "源码核实的图标：StockTicker 从 lucide-react 引入 TrendingUp / TrendingDown（size-3、aria-hidden）——不是 ArrowUpRight/ArrowDownRight（AGENTS.md 里关于 Stock 箭头的说明对应的是 StockAnswer，后者确实在 StockAnswer.tsx 用 ArrowUpRight/ArrowDownRight）。若替换图标请注意这一区分。",
  "demo.docsC.cStockBehPriceUnformatted":
    '价格在 tabular-nums text-ink-2 中原样输出 {row.price}——88.0 显示为 "88"（不是 "88.00"），也不加货币前缀。由于 TickerRow 的 price 类型为 number，需要固定小数位时请在上游四舍五入数值。',
  "demo.docsC.cStockBehTableRoleOnly":
    'StockTicker 外层在两种布局下都有 role="table" 与 aria-label={label}，但内部行列只是普通 div/span，没有 role="row" 或 role="cell"，因此不具备完整的表格网格导航。label 应写成概括这组行情的读屏说明。',
  "demo.docsC.cStockBehUniqueSymbols":
    '行 React key 取 row.symbol——rows 中 symbol 重复会触发重复 key 警告。非 stacked 布局为 flex flex-wrap items-center gap-x-5 gap-y-1.5；stacked 布局为 divide-y divide-line/60，每行 flex items-center justify-between py-1.5。className 合并到外层 role="table" div 上。',
  "demo.docsC.cStockVarChange":
    "change 是小数比率（0.0124 显示为 +1.24%），组件内部会乘 100；与 StockAnswer 已乘好 100 的百分点参数不同，不要预先乘 100。",
  "demo.docsC.cStockVarPrice": "price 原样按 {row.price} 输出——不带货币符号、千分位或小数位补零。",
  "demo.docsC.cStockVarStacked": "false（默认）：横向可换行条带；true：纵向 divide-y 分隔行。",
  "demo.docsC.cStockWhen":
    "紧凑展示股票代码、最新价与涨跌幅的小横条或纵列（自选头部、行情摘要栏）。带走势图与周期切换的完整股票卡请用 results 的 StockAnswer。",
  "demo.docsC.cTrackBehContinuousHeat":
    '格子颜色：v > 0 用 heatColor(v)（从 surface-2 到 accent-strong 按 t^φ 黄金曲线混色取整——低密柔和、高密深邃）；v <= 0 用 CHART_HEAT[0] = var(--surface-2)。原生 title 在 v > 0 时为 Math.round(v*100)%（用原始 v），v <= 0 时为 "—"。',
  "demo.docsC.cTrackBehGridFlowCol":
    "布局：grid grid-flow-col grid-rows-7 gap-[3px]——每列 7 行（一列即一周 7 天），列按 grid-flow-col 依时间向后排列。每格 size-3 rounded-xs（12×12px），间距 3px。",
  "demo.docsC.cTrackBehHardcodedWeekdayLetters":
    'Tracker 在副本数组头部用 unshift(0) 补零直到 length % 7 === 0，让末格落在周列底部，但不计算首日的真实星期几。showWeekdays 为 true 时表头是固定字符串 ["M","T","W","T","F","S","S"]，不走本地化目录。',
  "demo.docsC.cTrackBehSingleImgRole":
    '外层容器是 <div aria-label={label} role="img">——每个格子只带原生 title（鼠标悬停用），不带 aria-label 或独立 role，因此读屏只听到由 label 命名的一张图片。请为读屏用户提供文字摘要。',
  "demo.docsC.cTrackVarHeadPad": "在数组开头补 0 直到格子数是 7 的倍数——输入从旧到新排列，组件不做日期计算。",
  "demo.docsC.cTrackVarValues": "按时间从旧到新排列的 0–1 格子；0 表示无活动（显示 surface-2）。",
  "demo.docsC.cTrackVarWeekdays": "7 行网格上方可选的 7 个拉丁字母表头（默认关闭）。",
  "demo.docsC.cTrackWhen":
    "按天排布的活跃度或贡献网格（构建打卡、每日用量），用 0–1 琥珀热度色阶。两个轴都是任意类别而非日期时改用 HeatmapChart。",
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
    "快速展示类别权重占比（预算份额、流量构成）。虽然名字叫 Treemap，它实际是一条横向一维权重带，而非二维 squarify 矩形树图。",
  "demo.docsC.calcExFramedTitle": "宿主卡片内 framed={false} 的 CalculatorAnswer",
  "demo.docsC.calcExFramedWhy":
    "把 framed={false} 的计算器放进宿主自带描边的容器，展示如何避免双圈外框，同时体现读数随表达式输入实时求值。",
  "demo.docsC.chassisBehClassOnMain":
    "className 合并到 main（与 min-w-0 flex-1 一起）而非固定 bg-bg 外层壳。跳转链接平时 sr-only，键盘聚焦后变为左上角的固定琥珀胶囊。",
  "demo.docsC.chassisBehFooterRules":
    "页脚主体优先级：自定义 footer 通过 children 替换 Footer 内版权 <p>；footerCopyright={null} 且 footer 为空时连 <Footer> 元素一起移除。fullBleed 下不渲染 PageNavDock 浮动胶囊。",
  "demo.docsC.chassisBehHeaderFalseMenu":
    "源码边界情况：同时传 header={false} 与 menu 时，两个分支都不会渲染汉堡触发器（内置 NavBar 分支被跳过，自定义头部下方触发条也被 false 跳过），而内部 menuOpen 状态仍存在——这种组合下必须由宿主自定义头部自己提供触发器（或省略 menu）。",
  "demo.docsC.chassisBehNoNestedExamples":
    "AppShell 头部规则：header={false} 不渲染顶栏；传自定义 ReactNode 时直接渲染它，并在同时提供 menu 时于下方加一条移动端菜单按钮条；省略 header 则用 brand、center、actions 挂载内置 NavBar。skipLabel 为 true 或非空字符串时显示跳转正文链接并指向 #mainId（默认 main-content）。fullBleed 下隐藏 PageNavDock。",
  "demo.docsC.chassisBehSheetDismiss":
    "移动端菜单面板锁定 body 滚动，经覆盖层栈接管 Escape（只响应最顶层，不锁焦点），并在 hashchange 导航时自动关闭。SCRIM 遮罩在自身 mousedown 时关闭。内层 nav 用 GLASS_STRONG 材质与 150ms 玻璃进出动画（退出期间 inert），最大高度 calc(100dvh - 3.5rem - safe-area)，内部独立滚动。",
  "demo.docsC.chassisBehThreeIntents":
    '三种布局组合均由现有原语搭建，不设平行布局 API：Editorial 用 PageFrame width="reading" 配末端目录栏与 max-w-[72ch] 正文（4px 网格侧栏）；Showcase 用 HERO 宣言带（min-h 取 var(--band-phi)）配 GRID_PHI 与 aspect-phi 图稿；Instrument 把整幅视口舞台放在 MONITOR_WELL 上配 aspect-video，不用 HERO 或 GRID_PHI。',
  "demo.docsC.chassisInherit":
    "AppShellProps 不继承 HTMLAttributes 也不收 ref，可通过 mainId 与 className 设置外壳，或在子元素上放置 id。",
  "demo.docsC.chassisMatFragNote":
    "均来自 /styles：GLASS_STRONG 提供 92% 强玻璃承载移动导航文字；SCRIM（bg-scrim-modal 加背景模糊）在面板后蒙住页面内容。两者都不用于正文阅读层。",
  "demo.docsC.chassisMatIntents":
    "HERO、GRID_PHI 与 MONITOR_WELL 是来自 /styles 的布局与舞台原语，用在本页展示的三种页面意图组合里，而不是 AppShell 组件自身内部引入。",
  "demo.docsC.chassisMatNav":
    "移动 <nav> 面板组合 GLASS_STRONG（92% glass-optics 强玻璃）与 border-x-0 border-t-0，使其在顶栏下方无缝衔接。",
  "demo.docsC.chassisMatScrim":
    "移动面板遮罩用 SCRIM（随主题变化的暖色 --scrim-modal 薄纱加模糊），在暗色与纯黑外观档下柔和蒙住背景，区别于灯箱下固定的冷黑 --scrim。",
  "demo.docsC.chassisMatSummary":
    "AppShell 只提供中性 bg-bg 页面底色，材质体现在各自区域：玻璃 NavBar、暖色遮罩上的强玻璃移动面板与纸面内容卡，不给整个应用铺一层全局玻璃。",
  "demo.docsC.chassisPropActions":
    "内置 NavBar 的右侧操作插槽；设置 menu 时外壳会在该区域内追加汉堡按钮。header 为自定义节点或 false 时忽略。",
  "demo.docsC.chassisPropBackToTopLabel":
    '内置 PageNavDock 回顶按钮的标签（字符串覆盖默认 t("misc.backToTop")）。在未设置 pageNav 时传 false 可关闭整个浮动导航胶囊。',
  "demo.docsC.chassisPropBrand": "内置 NavBar 左侧品牌区（如 Wordmark）；header 为 false 或自定义节点时忽略。",
  "demo.docsC.chassisPropCenter": "转发给内置 NavBar center 的中间插槽；header 为自定义节点或 false 时忽略。",
  "demo.docsC.chassisPropCenterClass":
    "转发给 NavBar centerClass 的可见性类；省略时由 NavBar 应用默认的 hidden md:block。",
  "demo.docsC.chassisPropChildren":
    "渲染在 main（id 取 mainId、tabIndex 为 -1）内的页面主体，是 AppShell 唯一的必填属性。",
  "demo.docsC.chassisPropClassName":
    "经 cn() 合并到 main 的 min-w-0 flex-1 之后，不作用于外层固定的 flex min-h-dvh 容器。",
  "demo.docsC.chassisPropFooter":
    "内置 Footer 内的自定义主体，会替换版权行。只要 footer 非空，即使 footerCopyright 为 null 也照常渲染 Footer。",
  "demo.docsC.chassisPropFooterCopyright":
    "内置 Footer 的版权方文字。仅当非 fullBleed 且 footer 或 footerCopyright 至少一个非 null 时渲染 Footer；两者都不想显示请传 footerCopyright={null}。",
  "demo.docsC.chassisPropFullBleed":
    "全视口画布模式，隐藏 Footer 与 PageNavDock 浮动胶囊；头部、加载条与跳转正文链接仍正常渲染。",
  "demo.docsC.chassisPropPageNav":
    "集目录与到顶/到底于一体的悬浮玻璃 Dock，在非 fullBleed 外壳上默认开启。传 false 隐藏，或传 PageNavDockProps 对象定制自动隐藏（默认 autoHide=true，闲置 2500ms 后淡出、滚动即唤醒）。桌面目录侧栏可见时 Dock 隐去目录按钮，其余情况点击目录按钮弹出大纲浮层。",
  "demo.docsC.chassisPropHeader":
    "三态头部：undefined 或 null 渲染内置 NavBar；false 完全不渲染头部（即使设了 menu 也不给移动汉堡条）；ReactNode 渲染自定义头部（同时有 menu 时下方补一条汉堡触发条）。",
  "demo.docsC.chassisPropLoading": "为 true 时在页面顶部渲染不定进度条 ProgressBar。",
  "demo.docsC.chassisPropMainId": "main 元素的 id，也是跳转链接的锚点目标。页面已有同名 id 时可自定义避免冲突。",
  "demo.docsC.chassisPropMenu":
    "移动端导航内容。非空时外壳渲染汉堡按钮与覆盖面板并管理开关；面板内链接触发 hashchange 导航会自动收起面板。",
  "demo.docsC.chassisPropMenuLabel":
    '同时作为汉堡按钮 aria-label、面板 nav 的 aria-label 与面板标题文字，默认取 t("nav.mobileNav")。',
  "demo.docsC.chassisPropSkipLabel":
    '跳转正文链接（默认关闭）：true 用 t("misc.skipToContent")，非空字符串用该文案，省略、false 或空串均不渲染。',
  "demo.docsC.chassisVarChromeLabels":
    "标签与开关类属性集合：skipLabel 开启跳转链接（true 或自定义文字），backToTopLabel 设置或禁用 Dock 回顶标签，pageNav 定制 Dock，footerCopyright 控制版权行。",
  "demo.docsC.chassisVarFullBleed":
    "隐藏 Footer 与 PageNavDock 以适配占满视口的工具画布，同时保留头部、加载条与跳转链接；普通文档页无需开启。",
  "demo.docsC.chassisVarHeader":
    "省略则用 brand、center、actions 渲染内置 NavBar；传 false 不渲染头部（也不给汉堡条）；传自定义节点则渲染它（有 menu 时下方附移动触发条）。",
  "demo.docsC.chassisVarMenu":
    "提供 menu 时外壳自管移动菜单开关，渲染 lg 以下的汉堡按钮与 GLASS_STRONG 面板，带滚动锁、Escape 关闭与 hashchange 自动收起。",
  "demo.docsC.chassisWhen":
    "族应用页面的根外壳，每页挂载一次。负责 min-h-dvh 纵向布局、可选跳转正文链接、顶部栏（内置 NavBar、自定义节点或无头部）、移动菜单面板、加载条、main 地标、可选 Footer 与悬浮 PageNavDock。正文区内部再用 PageFrame 组织阅读、展示或仪表盘布局。",
  "demo.docsC.chatAttachBehSummary":
    'ChatAttachments 在 items 为空时返回 null。density="composer" 渲染紧凑换行胶囊（缩略图、内联进度条与错误文案）；默认 density="message" 把图片排前面（1 张单栏、多张两列方形网格），非图片整行排在其后。删除按钮先 stopPropagation 再调 onRemove(item, originalIndex)，即使图片重排也保持原数组下标。条目必填 type 与 name，src、status、progress 等可选。',
  "demo.docsC.chatHeaderBehCanonicalHome":
    "/chat 导出的 ChatHeader 渲染 PANEL_HEADER 栏：左侧优先取 avatar 否则 icon，中间为截断 h2 标题及可选副标题、状态行，右侧仅在 actions 或 trailing 非空时渲染操作组。除 className 外均为可选 ReactNode 属性。其在组件目录的规范位置是 ai/chat-bits 上的 chat:ChatHeader。",
  "demo.docsC.chatPMatBubble":
    "气泡在 BUBBLE 几何上叠平面色调（BUBBLE_NEUTRAL 为 surface-2，BUBBLE_ACCENT 为琥珀浅底，BUBBLE_PAPER 为 bg-bg 细边纸面），非中性色调再配 START/END 缺角类。",
  "demo.docsC.chatPMatFragNote":
    "均来自 /styles：SEND_BTN_STOP 定义圆形墨底停止钮；BUBBLE 系列把几何（BUBBLE、BUBBLE_START、BUBBLE_END）与表面色调（BUBBLE_ACCENT、BUBBLE_NEUTRAL、BUBBLE_PAPER）解耦，组合时取一个色调片段加一个方位圆角片段。",
  "demo.docsC.chatPMatInk":
    "启用态分裂胶囊把 bg-accent-strong 与 text-accent-contrast 搭配 optics.css 中的 CSS 类 ink-stamp（样式表工具类而非 JS 样式片段）。禁用态改为平坦 bg-surface-2 加内描边。",
  "demo.docsC.chatPMatStop":
    'SEND_BTN_STOP 是 36px 圆形深墨实心按钮（bg-ink、text-bg、rounded-full，带悬停抬升阴影与 PRESS 按压缩放），用于 busy 态；stopTone="danger" 换成同尺寸 bg-danger text-on-danger 圆钮。',
  "demo.docsC.chatPMatSummary":
    "会话原语用纸面消息底配墨与琥珀印章：SendButton 启用态分裂胶囊为琥珀墨章，停止按钮默认深墨实心 SEND_BTN_STOP（可选危险红）；Bubble 各色调落在 accent-soft、纸面或 surface-2 上；ComposerShell 外框为简洁的 bg-surface 纸面。",
  "demo.docsC.chatPVarBubble":
    "消息气泡随色调与方位变化：accent 与 paper 在对应下角收小圆角，neutral 仅通过 ml-auto 改变左右对齐而保持圆角对称。",
  "demo.docsC.chatPVarHeader": "会话顶栏：可选头像（优先）或图标配截断 h2 标题、副标题或状态行，右侧放操作按钮。",
  "demo.docsC.chatPVarSend":
    "随状态变形：busy 时是带方块小图标的圆形深墨（或危险红）停止钮，split 为 true 时是发送加下拉箭头分裂胶囊，split 为 false 时是圆形主色发送 IconButton。",
  "demo.docsC.chatPVarShell":
    "带 focus-within 强调色描边的纸面卡片框，组织编辑行与可选工具/状态栏；传 onSubmit 渲染 form，否则渲染 div。",
  "demo.docsC.chatPWhen":
    "用 /chat 的产品无关积木组合会话界面：ComposerShell 为编辑器加工具栏、状态、动作与可选表单提交提供外框；SendButton 覆盖发送、停止与分裂胶囊触发器；Bubble 按色调与方位渲染消息气泡。搭配 ChatHeader 与 ChatAttachments 可组成完整会话行。",
  "demo.docsC.chipBehCapChip":
    'CapChip 在 hidden <= 0 时返回 null，底层 Button variant="bare" 的类名为 className ?? CAP_CHIP_CLASS——传入 className 会整体替换默认胶囊类（需扩展时请引入 CAP_CHIP_CLASS 自行合并）。收起显示 "+{hidden}"，展开显示随 RTL 翻转的箭头与 t("misc.collapse")。可搭配 useCapExpand(total, cap) 管理状态。',
  "demo.docsC.chipBehCapMore":
    "CapMoreButton 在 hidden <= 0 时返回 null，并将 className 合并到描边胶囊按钮上。纯文字标签取 labels.showLess 或 labels.showMore，缺省时各自回退到对应的 ai.decision 目录文案。",
  "demo.docsC.chipBehClickToCopyGone":
    '包内不再导出 ClickToCopy。可复制值请用可选中文字加 CopyButton，胶囊式动作可用 CopyButton variant="pill"。CopyButtonProps 是按 variant 判别的联合类型：icon 分支（variant 可选 "icon"）禁传 icon 与 text，pill 分支必填 variant="pill" 且允许 icon 与 text。',
  "demo.docsC.chipBehCopyContract":
    'CopyButton 的 value 支持字符串或同步/异步取值函数（函数会被 await）。默认值：label 取 t("copy.idle")、toastText 取 t("copy.copied")，另有可选 copiedLabel。复制走 navigator.clipboard.writeText，无 execCommand 兜底，需 HTTPS 或 localhost 等安全上下文。取值或写入异常会被捕获并按失败处理，不向调用方抛出。',
  "demo.docsC.chipBehCopyFeedback":
    'feedback 默认 "swap"、feedbackMs 为 1600：成功时图标从 Copy 切为 Check，仅当设置 copiedLabel 时文字同步替换。feedback="toast" 给 useCopy 传 0ms 并推送成功提示（需挂载 Toaster 才可见）。两种模式下失败都会推送 t("copy.failed") 危险提示且不置 copied。icon 模式固定用默认 ghost IconButton，因为 variant 用于区分 "icon" 与 "pill"。',
  "demo.docsC.chipBehNoSharedApi":
    "className 与属性透传在这几个导出间规则不同：CapChip 替换默认 CAP_CHIP_CLASS，而 CapMoreButton、Snippet、CopyButton 都用 cn 合并 className。CopyButton 的 pill 分支继承其余 ButtonProps（icon 分支继承 IconButtonProps，onClick 除外），Snippet 的 textClass 替换默认文字类串。",
  "demo.docsC.chipBehSnippetClampAndSpace":
    "Snippet 默认 previewPx 46、clampLines 2、reserveSpace=true、chipToggle=false。clampLines 为 2 时用 line-clamp-2 与 min-h-[3.25em]（不取 previewPx）；行数为 1、3、4 时用对应截断类并加内联 minHeight。溢出经 ResizeObserver 测量。reserveSpace 或溢出成立时渲染切换行；reserveSpace=false 仅在溢出时渲染。点击后文案立即翻转，双 rAF 后展开高度过渡。",
  "demo.docsC.chipBehSnippetSecurity":
    'Snippet 在 dir="auto" 的段落上用 dangerouslySetInnerHTML 渲染 contentHtml，内部不做任何消毒。只应传入构建管线上游已消毒的行内 HTML（或先把纯文本转义），否则会产生 XSS 风险。',
  "demo.docsC.chipExCopyTitle": "CopyButton 胶囊的替换反馈与 Toast 反馈",
  "demo.docsC.chipExCopyWhy":
    '对比 feedback="swap" 配 copiedLabel（可见文字在 1600ms 内切换）与 feedback="toast" 配异步取值函数和自定义 toastText 的效果。',
  "demo.docsC.chipMatChipOutline":
    "CapChip（经 CAP_CHIP_CLASS）与 CapMoreButton 都以 CHIP_OUTLINE_SM 几何和 IDLE 配色为基础，但 className 处理不同（替换对合并），覆盖时需按各自规则组合。",
  "demo.docsC.chipMatFragNote":
    "均来自 /styles：OUTLINE_PILL 为 36px 描边动作胶囊；CHIP_OUTLINE_SM 配 IDLE 态构成紧凑 24px 描边胶囊；META_TOGGLE 是弱色文字开关；CHIP_META_OUTLINE 是 20px 元信息胶囊。CAP_CHIP_CLASS 从主入口导出。",
  "demo.docsC.chipMatPill":
    'CopyButton 胶囊态在 OUTLINE_PILL 上用 Button variant="bare" 并覆盖 h-9 px-3 py-0，复制成功期间描边与文字转为 ok 绿，不切换为琥珀印章。',
  "demo.docsC.chipMatSnippetToggle":
    "Snippet 开关默认是弱色文字按钮 META_TOGGLE（最小高 24px，悬停转墨色文字）；chipToggle={true} 换成 20px 高的描边 CHIP_META_OUTLINE，与相邻元信息胶囊同高。",
  "demo.docsC.chipMatSummary":
    "这里可见控件都是纸面表面上的安静描边胶囊与文字开关，靠悬停变色或按压缩放反馈，不用琥珀墨章，保持次于一页主操作的视觉权重。",
  "demo.docsC.chipVarCapChip":
    "行内 +N 计数胶囊，展开后变为箭头加“收起”文字胶囊；自身不渲染折叠面板，需搭配你自己的 Collapse 使用。",
  "demo.docsC.chipVarCapMore":
    "放在截断列表下方的描边胶囊，显示“展开更多/收起”文字而不插数量；className 采用 cn 合并到按钮而非替换。",
  "demo.docsC.chipVarCopy":
    '复制按钮支持纯图标模式（默认，继承 IconButtonProps）或带文字与可选图标的描边胶囊模式（variant="pill"，继承 ButtonProps）。',
  "demo.docsC.chipVarSnippet":
    "把已消毒的行内 HTML 按 CSS 行数截断，带 max-height 展开动画、按溢出测量的开关与可选预留的按钮行。",
  "demo.docsC.chipWhen":
    "按任务选型：剪贴板复制用 CopyButton；行内 +N 展开用 CapChip；列表下方整行的“展开更多/收起”胶囊用 CapMoreButton；HTML 文本截断用 Snippet。四者属性互不通用。",
  "demo.docsC.clampBehCollapseRaf":
    "收起时先退出 capless（在 expanded 仍为 true 时恢复 contentPx 像素上限），再经双 rAF 将 expanded 置 false，给浏览器提供起点帧以平滑收回 previewPx。因此收起时按钮文案与 aria-expanded 在该 rAF 步骤才翻转（与立即翻转文案的 Snippet 不同）。",
  "demo.docsC.clampBehExpandCapless":
    "展开时 maxHeight 从 previewPx 过渡到实测 contentPx，transitionend 后彻底解除像素上限（maxHeight 置 undefined），后续图片或字体加载撑高也不会被裁。减弱动效下直接放开上限。",
  "demo.docsC.clampBehHysteresis":
    "ClampReveal 的截断条件为 active && (contentPx === null || contentPx > previewPx + 24)。未测得高度（null）时首帧即渲染遮罩与按钮避免按钮延迟出现；测得高度后，超出 previewPx 不到 24px 的内容不再截断。",
  "demo.docsC.clampBehMeasure":
    "通过内部内容 div 上的 ResizeObserver 测量（环境无 ResizeObserver 时安全跳过），写入 contentPx = Math.ceil(height) + 1（+1px 防止亚像素末行裁切）。监听在挂载 effect 中建立一次。",
  "demo.docsC.clampExGroundTitle": "页面底色遮罩配色与显式按钮文案",
  "demo.docsC.clampExGroundWhy":
    '将 scrimClassName="from-bg" 与 bg-bg 底色匹配，并演示自定义 labels 与 buttonClassName（因后者整体替换默认值，示例写全了胶囊几何类）。',
  "demo.docsC.clampInherit":
    "ClampRevealProps 只收已声明属性，不透传 HTMLAttributes 或 ref，外层盒子不接收 id、aria-* 与事件透传。",
  "demo.docsC.clampPropActive": "截断总开关。为 false 时不截断内容，容器 maxHeight 放宽为 contentPx 或 undefined。",
  "demo.docsC.clampPropButton":
    '整体替换展开按钮的默认类串（按钮为 variant="bare" 并带 aria-expanded 与 aria-controls）。覆盖时需写全所需尺寸与颜色类。',
  "demo.docsC.clampPropChildren":
    "放在内部 relative flow-root 容器中测量，flow-root 包住子元素外边距，使测得高度包含外边距。",
  "demo.docsC.clampPropClassName":
    "附加到外层 relative overflow-hidden 容器。完全展开后仍保留 overflow-hidden，防止子元素外边距外溢。",
  "demo.docsC.clampPropLabels": "可选局部文案覆盖，expand 与 collapse 各自独立回退到包内 expand 与 collapse 目录文案。",
  "demo.docsC.clampPropPreviewPx":
    "收起态写入外层 style.maxHeight 的目标像素高度，建议取正文约 2 至 4 行高度保证预览有信息量。",
  "demo.docsC.clampPropScrim":
    "合并到底部渐变遮罩上（h-10、to-transparent、pointer-events-none）；展开后遮罩保留挂载但透明度为 0。",
  "demo.docsC.clampVarActive": "内容仍在流式增长时传 active={false}，遮罩与展开按钮保持隐藏，也不施加预览高度上限。",
  "demo.docsC.clampVarButton":
    "用 ?? 整体替换默认按钮类串（不走 cn 合并）。自定义时需写回所需布局类，如 mt-2、inline-flex、h-8、rounded-full 等。",
  "demo.docsC.clampVarPreview": "收起态最大高度像素值。测得内容高度超过 previewPx 加 24px 迟滞余量后才保持截断。",
  "demo.docsC.clampVarScrim":
    "合并到渐隐遮罩上的渐变起始色类，应与卡片底色令牌一致（bg-bg 底上传 from-bg）使过渡自然无痕。",
  "demo.docsC.clampWhen":
    "多段落富文本或自定义内容（列表、图块、笔记）需要按像素高度预览、配渐隐遮罩与展开按钮时使用。纯文本搜索摘要按行截断请优先用 Snippet。",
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
    "演示 unmountAfterHide={true}：每次收起结束后子项移出 DOM，重开时全新挂载。初始打开下 animateOnMount={false} 只跳过挂载动画，后续重开仍正常播放展开。",
  "demo.docsC.collapseInherit":
    "CollapseProps 继承 HTMLAttributes<HTMLDivElement>，并最先在外层 div 展开 rest，透传 onClick、id、data-* 与 aria-*。没有 ref 属性。",
  "demo.docsC.collapseInheritProtected":
    "写在 rest 之后的显式属性会覆盖外部传入值：aria-hidden、inert、data-collapse（open 或 closed）与 style.gridTemplateRows 无法从外部覆盖。",
  "demo.docsC.collapsePropAnimate":
    "只决定初始即为打开态时是否在挂载瞬间播放 0fr→1fr 展开动画。之后的每次 false→true 重新打开无论该值为何都会从 0fr 经双 rAF（兜底定时器 150ms，即 DUR.fast）展开。",
  "demo.docsC.collapsePropChildren":
    "内部 overflow-hidden 网格子容器中的内容（类型因继承 HTMLAttributes 标可选）。收起时内容保留挂载但为 inert 且 aria-hidden。",
  "demo.docsC.collapsePropClassName":
    "合并到外层 grid 折叠容器（带 grid-template-rows 过渡）。间距或外边距加在这里不会与内联 gridTemplateRows 冲突。",
  "demo.docsC.collapsePropOpen": "受控目标展开状态。收起时即使内容留在 DOM 中，也会不可见并带 inert 与 aria-hidden。",
  "demo.docsC.collapsePropUnmount":
    "为 true 时收起动画结束后（DUR.base，约 243ms）才卸载内容；计时中重新打开或动效开关变化会取消定时器。",
  "demo.docsC.collapseVarAnimate":
    "仅当它为 true 时，初始打开的面板才在挂载时从 0fr 播展开；后续每次从关闭切到打开无论 animateOnMount 为何都会播放展开动画。",
  "demo.docsC.collapseVarOpen":
    "受控展开状态，同步驱动网格行高、透明度、aria-hidden 与 inert；data-collapse 属性则立即反映 open 供样式挂钩使用。",
  "demo.docsC.collapseVarUnmount":
    "收起过程中保留子组件挂载，等 DUR.base（243ms）结束后再从 React 树卸载，下次展开时子组件本地状态重新初始化。",
  "demo.docsC.collapseWhen":
    "受控展开/收起附属内容，需要平滑高度动画并保留子组件内部状态时使用。它本身不含触发按钮与 ARIA 关联，请配合带 aria-expanded 和 aria-controls 的 Button。",
  "demo.docsC.composerExModTitle": "Cmd/Ctrl+Enter 发送模式与宿主按键处理",
  "demo.docsC.composerExModWhy":
    '演示 "mod-enter-send" 配合宿主 Textarea 的 onKeyDown 输入法组合态保护，因为 SendButton 只管菜单选中，不监听 Enter。独立的 sendKeyStorageKey 避免演示改动覆盖真实偏好。',
  "demo.docsC.confirmBehButtons":
    '两个按钮都继承 Button 默认 type="button"——都不会隐式提交外层表单。取消为前置 variant="ghost"，确认为第二个 variant={danger ? "danger" : "primary"}。',
  "demo.docsC.confirmBehModalDefaults":
    '基于 <Modal className="max-w-md" label={title} onClose={onCancel} open={open}>：showClose=false（无 X），dismissible=true，遮罩与 Escape 均触发 onCancel。Modal 的遮罩与 paper-optics 面板规则原样生效。',
  "demo.docsC.confirmBehNoForm":
    "内部不包 form，也没有对话框级 Enter 快捷键；因 showClose 关闭，初始焦点落在对话框面板本身。Enter 只在聚焦按钮后触发；无 busy 属性，重复点击需宿主自行防护。",
  "demo.docsC.confirmExDangerTitle": "默认危险确认（柔和朱砂）",
  "demo.docsC.confirmExDangerWhy":
    "省略 danger 展示其真实默认值（true）与柔和朱砂按钮皮肤；Escape 和遮罩只走 onCancel，不触碰 onConfirm。",
  "demo.docsC.confirmExNeutralTitle": "通过 danger={false} 的非破坏确认",
  "demo.docsC.confirmExNeutralWhy":
    "展示非破坏性流程所需的琥珀主按钮皮肤——若不显式传 danger={false}，归档操作也会显示朱砂危险样式。",
  "demo.docsC.confirmInherit":
    "ConfirmDialogProps 为封闭接口，不收 className、children、ref 或 HTML 属性透传。内部 Modal 固定 max-w-md 与固定正文/页脚间距。",
  "demo.docsC.confirmPropCancelLabel": "前置 ghost 取消按钮的可见文字。",
  "demo.docsC.confirmPropConfirmLabel":
    "确认按钮的可见文字，DOM 顺序排在取消之后。建议用明确结果动词（如“删除草稿”）而非笼统的“确定”。",
  "demo.docsC.confirmPropDanger":
    "决定确认按钮材质：true 用 danger（柔和朱砂）适合破坏操作，false 用 primary（琥珀墨章）。",
  "demo.docsC.confirmPropMessage":
    "渲染在单个弱色 text-sm 段落内，只应传纯文本或行内元素；传 div 或嵌套 p 会生成非法 HTML。",
  "demo.docsC.confirmPropOnCancel":
    "由取消按钮、Escape 与点击遮罩触发（Modal 的 dismissible 保持 true）。只放取消逻辑，勿在此执行破坏性动作。",
  "demo.docsC.confirmPropOnConfirm":
    "点击确认按钮时调用，组件不会自行关闭或禁用按钮；异步操作需由宿主关闭 open 并防止重复提交。",
  "demo.docsC.confirmPropOpen":
    "直接转发给 Modal 的受控打开状态。Modal 自带 150ms 退出淡出，关闭过程中保持挂载并传 open={false} 即可。",
  "demo.docsC.confirmPropTitle": "同时作为可见 h3 标题和 Modal 的 aria-label，建议简短明确。",
  "demo.docsC.confirmVarDanger":
    '确认按钮渲染为 Button variant="danger" 的柔和朱砂样式（danger 浅底配半透明描边与 PRESS 动效），而非实心红底。',
  "demo.docsC.confirmVarNeutral":
    '确认按钮变为 Button variant="primary" 琥珀墨章，适合归档、发布或应用修改等非破坏性确认。',
  "demo.docsC.confirmWhen":
    "适合在重要或不可逆操作前询问一个是非确认问题，且不需要自定义表单字段。它是 max-w-md 的 Modal 薄组合，自带 busy、取消与确认接线；需要自定义表单或特殊布局时请直接用 Modal 或 FormDialog。",
  "demo.docsC.cpBehAnswerValueBranches":
    'AnswerValue 接收 { answer: unknown }，只为三种结构定制渲染：noul（record.type === "noul" 或含 "noul" 键，最先判断）画 0..1 夹取的 Meter 与高亮 Yes/No 百分比；choice 与 score 画概率行。数字、布尔、字符串、数组、null 及其他对象统一回退到原始 JSON DebugPane（max-h-40）。',
  "demo.docsC.cpBehAnswerValueProbRow":
    "choice 分支把 record.probabilities 渲染为标签、Meter（max=1，高亮项用强调填充）与等宽百分比行（概率按 0..1 传入）；record.choice 对应项加选中勾与强调色，covered/uncovered 会本地化，可选 confidence 显示在底部。score 分支顶部显示大号强调分值及可选的“/ 最大等级”，每行标签取 legend[level] ?? level，Number(level) === Math.round(score) 的行高亮。内部使用 useZjT。",
  "demo.docsC.cpBehDirectoryTrailingZero":
    'DirectoryGrid 把 entries（必填可变数组，元素含 key、label、可选 title 与 trailing）渲染为 auto-fill minmax(8rem, 1fr) 网格的 SURFACE_CELL 单元，带原生 title 提示与截断标签。trailing 非 undefined、null、"" 时渲染在 mono size="xs" Badge 内，因此数字 0 也会正常显示为徽标。',
  "demo.docsC.cpBehGateFormDialog":
    'ClarifyGate 渲染 open={open && ask !== null} 的 FormDialog，带本地化澄清标题、可选导语与跳过/确认文案。FormDialog 保留 Modal 可 dismiss 特性，故 Escape 与点击遮罩都会调用 skip 并发出 onSubmit?.(null)。取消按钮为 type="button"，不会连带触发表单提交。初始 open=false 或 ask=null 时无 DOM；从打开转为关闭后最多保留 150ms 带 inert 的淡出层。',
  "demo.docsC.cpBehNullOnEmptyConfirm":
    '提交时 ClarifyGate 逐题拼接本地化文本（选项用连接词拼接、未选填 t("ai_clarify_none")、附加非空备注），再调用 onSubmit?.(hasInput ? lines.join("\\n") : null)。未选任何选项且备注为空时点确认同样发出 null，与跳过完全相同，宿主仅凭参数无法区分二者。仅凭备注提交时，未选题目会显示本地化“未选择”文案。',
  "demo.docsC.cpBehResetKey":
    '防重入 ref 锁在一个打开会话内拦截重复提交或跳过，并在 open 变为 true 或 askKey 变化时连同 picked、note 一起重置。askKey 由 intro 与各题的 q、options.join(",") 拼接而成，不含 question.type，因此题干与选项不变、只把题型从 single 改为 multi 时不会重置已选状态。',
  "demo.docsC.cpBehSelectionModes":
    '每个问题组渲染为 role="group"、aria-label={question.q} 的容器，内部选项是带 aria-pressed 与 CHIP_OUTLINE 态的 bare Button。single 模式重点已选项清空为 []，点其他项替换选择；multi 模式切换成员，数组顺序按点击先后排列。补充输入框是单行 SearchBox（format="text"、variant="field"），提交防输入法误触，外壳用 div 避免与 FormDialog 的 form 嵌套。',
  "demo.docsC.cpBehSmallParts":
    'BodyRow 与 CopyValue 均从 /ai 导出。BodyRow 把 children 包进带内边距的 SURFACE_CELL 容器并合并 className。CopyValue 要求 value 与宿主翻译器 t 均必填，渲染完整精度的等宽文本（break-all、dir="auto"）与 feedback="toast" 的 CopyButton（文案取 t("copy")），因此传入的翻译器需让 "copy" 返回本地化“复制”文案。',
  "demo.docsC.cpBehSourceFaviconCollision":
    "/ai 公开导出的 SourceFavicon 定义在 rowBase.tsx，必填 src 与 host 字符串，无 className 或 size 属性。内部委托给 Favicon（iconSize 14），src 为空时按 host 回退图标，加载失败也走 Favicon 回退链。AiSearchSources.tsx 内另有一个不导出的同名局部函数接收 { source }，请勿混淆；使用公开导出时应传 src 与 host。",
  "demo.docsC.cpBehSourcesVsSkeleton":
    'AiSearchSourcesSkeleton 渲染 aria-busy 区块，含头部、3 个筛选胶囊骨架与 4 张卡片骨架。AiSearchSources 接收 sources、cited（Set<number>）、expanded、onToggleExpanded 及可选 locateN、answers、onFilter，sources 为空时返回 null。筛选胶囊默认停在 "cited"，当该筛选结果为空或遮住 locateN 目标时自动放宽到 "all"，点击先调 onFilter 再切换。CapList 默认收起至 4 条；卡片带 data-ai-cited 与 data-ai-n 属性，answer 类来源渲染紧凑 DirectAnswerCard。',
  "demo.docsC.cpInherit":
    "/ai 导出的 ClarifyGateProps 只有 ask、open、onSubmit（不可传 className 或 labels 覆盖）。标题、跳过与确认文案取自包内 i18n 键 ai_clarify_title、ai_clarify_skip、ai_clarify_confirm。",
  "demo.docsC.cpMatChip":
    "CHIP_OUTLINE 配 CHIP_OUTLINE_IDLE / CHIP_OUTLINE_ACTIVE 提供清晰的胶囊选中边框/底色状态并配合 aria-pressed。",
  "demo.docsC.cpMatFragNote":
    "均来自 /styles：CHIP_OUTLINE 几何配 CHIP_OUTLINE_ACTIVE（琥珀边与浅底）或 CHIP_OUTLINE_IDLE（中性细边）构成选项胶囊；SURFACE_CELL 提供带边框的 bg-surface 容器。组合状态片段而非手写胶囊边框。",
  "demo.docsC.cpMatModal":
    "ClarifyGate 继承 FormDialog -> Modal 的 bg-paper MODAL_PANEL（paper-optics）以及补充输入框 SearchBox 的 INPUT field-optics 外壳。",
  "demo.docsC.cpMatSummary":
    "澄清选项用纸面对话框上的 CHIP_OUTLINE 描边胶囊，证据单元格用 SURFACE_CELL（带细边 bg-surface），对话框本体落在 FormDialog 的不透明 MODAL_PANEL 棉纸面上，阅读内容不用玻璃。",
  "demo.docsC.cpMatSurfaceCell":
    'SURFACE_CELL = "rounded-field border border-line bg-surface"——BodyRow、CopyValue 和 DirectoryGrid 共用的表面层卡片单元格。',
  "demo.docsC.cpPropAsk":
    "待澄清负载 { intro, questions }，不等待时传 null（AiAskQuestion 含 q、type 为 single 或 multi、options）。门禁结束后建议把 ask 置为 null 而不只是关掉 open。",
  "demo.docsC.cpPropOnSubmit": "可选回调：非空确认收到格式化答案字符串；跳过、Escape、点遮罩或空确认收到 null。",
  "demo.docsC.cpPropOpen":
    "受控开关，以 open={open && ask !== null} 传给内部 FormDialog。由 false 变 true 的上升沿会重置防重入锁、已选选项与备注。",
  "demo.docsC.cpVarAnswerValue": "专门渲染 noul / choice / score 决策对象——其他类型负载回退为原始 JSON DebugPane。",
  "demo.docsC.cpVarGate":
    "模态澄清步骤，收集单选/多选问题与补充备注，输出一条整理好的文本摘要，跳过时或空确认时返回 null。",
  "demo.docsC.cpVarSmall": "BodyRow、CopyValue、DirectoryGrid（bodyParts.tsx）与公开 SourceFavicon（rowBase.tsx）。",
  "demo.docsC.cpVarSources":
    "初始加载来源时用 AiSearchSourcesSkeleton，拿到数据后切换为 AiSearchSources，让侧栏高度与筛选胶囊位置保持稳定。",
  "demo.docsC.cpWhen":
    "AI 流程需要暂停并以弹窗收集用户的单选/多选答案（可附补充说明）后再继续时使用 ClarifyGate。若需要自定义表单字段而非固定问题组，请直接用 FormDialog。",
  "demo.docsC.csBehAboveOutsideForm":
    'above 在内层 form 之外，适合内部按钮不应触发发送的任务队列托盘；header 在 form 内、编辑行上方，适合附件胶囊与上下文标签（其中按钮建议 type="button"）。',
  "demo.docsC.csBehBottomRowWrap":
    "默认底行用 mt-2 flex flex-wrap items-center justify-between 分成左侧 toolbar（min-w-0 flex-1 basis-56）与右侧 ms-auto shrink-0 集群（先 status 后 actions）——窄屏时右侧集群整体折到对齐的下一行，不会出现图标错落穿插的阶梯换行。",
  "demo.docsC.csBehDisabledScope":
    "disabled 只降低外壳不透明度并拦截外壳自身的表单提交回调，不会克隆到插槽内的编辑器或按钮。actions 里的 SendButton 未传 disabled 时仍会触发 onClick，需自行把 disabled 透传给 SendButton 或在 onSend 内判断。",
  "demo.docsC.csBehFooterOverrideAll":
    'ComposerShell 插槽顺序为：header（非空时）、children 编辑行、error 提示框（非 null/undefined 时，带 role="alert" 即时播报给读屏），最后是 footer 或默认底行。传入 footer 会整体替换默认 toolbar/status/actions 底行，需要保留其中控件时请放进自定义 footer。',
  "demo.docsC.csBehFormVsDiv":
    "ComposerShell 在传入 onSubmit 时渲染 p-3 的 form（disabled 时加 opacity-60，提交时 preventDefault 且仅在非 disabled 时调用 onSubmit()），否则渲染同内边距的 div。单行输入与 submit 按钮触发原生表单提交；多行 Textarea 默认按 Enter 换行，除非在 onKeyDown 中 preventDefault 并做输入法保护后发送。",
  "demo.docsC.csInherit":
    "/chat 的 ComposerShellProps 只含已声明属性，外层不透传 HTMLAttributes 或 ref（卡片无 id 或 aria-label 属性）。请从 /chat 而非主入口导入 ComposerShell。",
  "demo.docsC.csPropAbove":
    "停靠在编辑器上方的托盘内容，位于卡片内但在内层 form/div 之外。里面按钮不会触发编辑器提交也不会嵌套 form，适合任务队列托盘。",
  "demo.docsC.csPropActions":
    "右侧发送/停止插槽（通常放 SendButton），排在右集群末尾；传入 footer（!== undefined）时不渲染。",
  "demo.docsC.csPropChildren":
    '编辑器插槽，渲染在 <div className="flex min-w-0 items-end gap-2"> 中——放置真实的输入引擎，如 Textarea（见示例）、SearchBox 或 TipTapEditor 编辑面，并加 aria-label。下方默认底栏由 ComposerShell 组织两组结构：左侧 toolbar 组（flex-1 basis-56 可换行的工具控件行）与右侧把 status 和 actions（发送/停止印章）组合在一起的集群；传入 footer（!== undefined）会用自定义页脚栏整体替换该 toolbar/status/actions 底行。',
  "demo.docsC.csPropClassName":
    "className 合并在外层卡片 div 的基础纸面、聚焦边框与阴影类之后。外层刻意保持 overflow 可见，避免斜杠或提及菜单被裁掉。",
  "demo.docsC.csPropDisabled":
    "给外层卡片与内层 form/div 同时加 opacity-60（透明度叠加更明显），并拦截外壳自身的 onSubmit 回调。插槽内的编辑器与按钮不会被自动禁用，需要时自行把 disabled 传给 Textarea 和 SendButton。",
  "demo.docsC.csPropError":
    '非 undefined 且非 null 时在编辑行下方渲染 role="alert" 危险色提示框（空字符串 "" 也会渲染容器）。',
  "demo.docsC.csPropFooter":
    "底部整行覆盖，判断条件是 footer !== undefined——传 null 或 false 也会把 toolbar、status、actions 整行一起跳过。保留 undefined 才显示默认底行。",
  "demo.docsC.csPropHeader": '编辑行上方的可选插槽，适合放 density="composer" 的附件条或上下文标签。',
  "demo.docsC.csPropInvalid":
    "把外框边框与聚焦边框切为危险色，纯视觉状态；不会给内部编辑器设 aria-invalid，请在字段上自行接入。",
  "demo.docsC.csPropOnSubmit":
    "零参数回调。传非空函数时渲染 form，提交时 preventDefault 并在非 disabled 时调用；省略时渲染 div，避免嵌进外层 form 造成非法嵌套。",
  "demo.docsC.csPropStatus":
    "紧凑状态/上下文插槽（如 ContextMeter 或模型提示），放在右对齐 ms-auto 集群中、紧邻 actions 之前，而不是排在 toolbar 下方。传入 footer 时不渲染。",
  "demo.docsC.csPropToolbar": "默认底行左侧插槽，位于可伸展、最小宽为 0 且可换行的横向容器中。传入 footer 时不渲染。",
  "demo.docsC.dataBarsExVariantsTitle": "同一组数据对比 line、area、bars",
  "demo.docsC.dataBarsExVariantsWhy":
    "让同一组 0–1 序列跑遍三种 Sparkline 变体，直观对比 line/area 的含 0–1 值域与 bars 拉满高度的差异。",
  "demo.docsC.deckViewBehCitationsAndPrint":
    '屏幕上 .deck-canvas 的点击委托拦截 a[href^="#ref-"]，解析正整数 n 后直接调用 onCite(n)，不按 meta 过滤。打印入口仅在 settled 时挂载：点击后经 flushSync 切到堆叠模式，用 meta 中的 n 建立文档局部引用映射，把克隆 DOM 中的引用重编为连续局部 [1..N] 并调 printDocument（wordmark false、paper "deck" 及引用来源）。屏幕保留全局编号，打印稿使用局部连续编号。',
  "demo.docsC.deckViewBehFallback":
    "Marp 编译失败时，DeckView 回退渲染 MarkdownAnswer（galleries=[]，markdown 为 citeToLinks 处理后的标题与非空分节拼接文本），并传入 meta、onCite、settled，保证读者仍能看到可读正文与可用的全局引用。",
  "demo.docsC.deckViewBehPropsAndCompile":
    'DeckView 接收 outline、必填 sections 字典、meta、必填 onCite、settled 及可选 fileTag 与 brand（outline 类型可借 DeckViewProps["outline"] 推导）。传入带 [n] 的原始 Markdown，内部依次经 deckCompileSource 与 citeToLinks 处理，自动添加封面页，按大纲顺序编译所有非空分节（不看 status），并异步加载 Marp 与 KaTeX 样式。未定稿时 350ms 防抖重编译，定稿立即编译；内置播放器提供翻页、备注、全屏与打印。',
  "demo.docsC.docViewBehPropsAndRawMd":
    "DocumentView 要求 run（含 runNo、非空 outline 及分节、必填 galleries 数组、可选 sections/sectionThink 字典——传 AiSearchRun 前先把 outline 收窄为非空）、meta、onCite（必填）与 settled，stamp 可选（毫秒时间戳）。外层包 ReportPaper，stamp 转本地 YYYY-MM-DD。run.sections 传原始 [n] Markdown，因为 DocumentView 内部会调用 citeToLinks。",
  "demo.docsC.docViewBehSectionStates":
    '分节按大纲顺序渲染，锚点 id 为 zjs-report-<runNo>-<id>。status 为 pending 且无文本时整节返回 null，文本恰为 "*Section generation failed upstream*" 时视为空内容。标题行含两位序号、h2 标题，liveWriting（writing 且未定稿）时显示 Spinner，failed 时显示危险色图标。传给每节 MarkdownAnswer 的 settled 在整篇定稿或该节 done/failed 时为真；仅当 liveWriting 且正文与思考均为空时显示三行骨架屏。',
  "demo.docsC.docViewBehThinkFold":
    '当 run.sectionThink?.[section.id] 有非空白内容时渲染 SectionThink。折叠开关用 META_TOGGLE：仅在正在写本节且无正文（active）且允许动效时显示带 SHIMMER_TEXT 的 t("ai_thinking")，一旦有正文或定稿就切换为 t("chat.thought")。active 时默认展开（用户手动切换后尊重其选择），正文 ThinkPane 经 citeToLinks 转换，思考中的引用同样可跳转。',
  "demo.docsC.dockBehAriaSwitch":
    "ActionDock 设置 aria-expanded={item.expanded}，且仅在 item.expanded 为 undefined 时写 aria-pressed={active}。传 expanded={false} 仍属展开模式（有 aria-expanded=false、无 aria-pressed）；省略 expanded 才得到开关按钮的 aria-pressed 语义。",
  "demo.docsC.dockBehGroupNotToolbar":
    '根节点是 <div role="group" aria-label={label}>——刻意不用 role="toolbar" 或 role="tablist"：没有方向键 roving tabindex、没有 aria-orientation、也没有 aria-current。标准 Tab 在按钮间移动。',
  "demo.docsC.dockBehHostToggle":
    "由于 onSelect 无条件以 key 触发，取消选中逻辑必须由宿主在 onSelect 中实现（例如 setKey(cur => cur === key ? null : key)）——Playground 和下方示例均如此演示。",
  "demo.docsC.dockBehItemChrome":
    'ActionDock 每项是带 ACTION_DOCK_ITEM 与状态色的 Button variant="bare"：图标包在 aria-hidden 容器内，直接 svg 子元素统一 20px；文字在 text-control（13px）下超长截断。',
  "demo.docsC.dockBehVisualToneSplit":
    "视觉色调只由 active = item.key === activeKey 决定，与 item.expanded 无关。若展开项 expanded={true} 但 activeKey 没同步，会出现 aria-expanded=true 却仍是 text-ink-2 空闲色——请在宿主状态中让 activeKey 与 expanded 保持同步。",
  "demo.docsC.dockExMixTitle": "同一 ActionDock 混合切换项与展开项",
  "demo.docsC.dockExMixWhy": "并排展示两种 ARIA 契约，并为展开项同步 activeKey，使其面板打开时高亮色也同步出现。",
  "demo.docsC.dockInherit":
    "ActionDockProps 不继承 HTMLAttributes 也不收 ref，仅接受 items、activeKey、onSelect、label 与 className；项按钮的无障碍名称取自可见 label 文字。",
  "demo.docsC.dockMatFragNote":
    "ACTION_DOCK（来自 /styles）以等距 flex 排布工具项；ACTION_DOCK_ITEM 定义 min-h-12、flex-1 的图标在上文字在下单元格并已内含 PRESS 物理，激活与空闲色由组件层叠加。",
  "demo.docsC.dockMatItem":
    "ACTION_DOCK_ITEM 定义最小高 48px、flex-1 的上下排布单元（图标在上、13px 文字在下），带 rounded-field 圆角并已内含 PRESS 按压缩放，状态色在外层叠加。",
  "demo.docsC.dockMatShell":
    'ACTION_DOCK = "flex items-center gap-1 px-2 py-1.5"——单行横向排列、4px 间距与小垂直留白；子项靠 flex-1 平分可用宽度。',
  "demo.docsC.dockMatSummary":
    "ActionDock 自身不画背景壳，只是一条不涂色的弹性条，底色由单元格自己的激活或悬停填充与按压反馈提供；边框、纸面或玻璃容器由外层宿主工具栏提供。",
  "demo.docsC.dockMatTone":
    "选中项用 bg-accent-soft 配 text-accent；空闲项为 text-ink-2 配悬停 surface-2。纯令牌配对在亮、暗、纯黑三档下都有清晰对比度。",
  "demo.docsC.dockPropActiveKey": "受控高亮键，与 item.key 严格相等匹配；undefined 或 null 表示没有任何项高亮。",
  "demo.docsC.dockPropClassName":
    '在 ACTION_DOCK 轨道类之后合并到根 role="group" div；每项等宽由单元格自身的 flex-1 提供。',
  "demo.docsC.dockPropItems":
    "工具项数组，每项必填 key、label、icon（expanded 可选，决定展开或开关 ARIA 语义）。空数组只渲染空组容器。",
  "demo.docsC.dockPropLabel": '根 role="group" div 上 aria-label 的必填无障碍组标签（如 "Canvas tools"），不可见。',
  "demo.docsC.dockPropOnSelect":
    "每次点击以 item.key 回调。ActionDock 不自改 activeKey，是否再次点击取消高亮（置 null）由宿主决定。",
  "demo.docsC.dockVarActiveKey":
    "item.key 严格等于 activeKey 的项获得 accent-soft 高亮色。把它与展开面板状态同步，使视觉高亮与 aria-expanded 一致。",
  "demo.docsC.dockVarDisclosure":
    "把 expanded 设为任意布尔值（含 false）即切换为面板展开语义：aria-expanded 取该布尔值，省略 aria-pressed。",
  "demo.docsC.dockVarToggle":
    "省略 expanded 时采用开关按钮语义，aria-pressed 等于 activeKey === item.key；是否允许再次点击取消选中由宿主控制。",
  "demo.docsC.dockWhen":
    "图标加短标签的紧凑工具条（查看器工具、编辑器模式、面板切换）。它是按钮组而非标签页导航栏：只发出 onSelect(key)，选中状态由宿主管理。",
  "demo.docsC.drawerBehDualMode":
    "精确双模式契约：presence = useExitPresence(open ?? true)；render = open !== undefined ? presence.render : true；isClosing = Boolean(closing) || (open !== undefined && presence.closing)。同时传 open 与 closing 时退出标记取逻辑或。",
  "demo.docsC.drawerBehFocusLock":
    "激活时 useDialogFocus(active) 通过 data-dialog-close 聚焦头部 X，活动期间锁定 Tab，并条件恢复先前焦点。useScrollLock(active) 在退出阶段释放 body 滚动。",
  "demo.docsC.drawerBehHeaderX":
    "Escape 走共享栈且 escapeEnabled: true，仅当 dismissible 时附带 onEscape（因此非可关闭抽屉会吞掉 Escape）。退出中忽略遮罩点击；头部 X 始终调用 onClose。",
  "demo.docsC.drawerBehInPlace":
    "Drawer 不调用 createPortal——它的包装层在 React 树所在位置渲染 fixed inset-0 z-60。避免放在带 transform/filter 的祖先内（会成为 fixed 包含块），或靠近根节点挂载。",
  "demo.docsC.drawerBehNestedModal":
    "Drawer 面板带 data-zjs-overlay-panel 并提供 OverlayPanelContext，因此内嵌 Modal 会 portal 到抽屉内部，使用 absolute 的 MODAL_SCRIM_PANEL 相对抽屉居中。抽屉内的 Popover 未传 container 时仍 portal 到 body。",
  "demo.docsC.drawerExDisTitle": "禁用 Escape/遮罩但保留头部 X",
  "demo.docsC.drawerExDisWhy":
    "直观演示 dismissible 的真实边界：Escape 和外部遮罩点击无效，而头部 X 与正文显式按钮都能正常关闭。",
  "demo.docsC.drawerExOpenTitle": "传入 open 使用内置退出动画",
  "demo.docsC.drawerExOpenWhy":
    "展示现代的单状态接入方式：只传 open 和 onClose，无需宿主 useExitPresence。Drawer 自己播放 animate-slide-out-inline 后再移出 DOM。",
  "demo.docsC.drawerInherit":
    "DrawerProps 只声明 className、label、closeLabel、title 与 ref（指向面板 div），不继承 HTMLAttributes。id、data-* 与内联样式请放在内部包裹元素上。",
  "demo.docsC.drawerPropChildren":
    "放在固定头部下方的内置滚动正文区（flex-1、overflow-y-auto）内，除非确有需要不要再套一层全高滚动容器。",
  "demo.docsC.drawerPropClassName":
    "在默认面板宽度（max-w-3xl）与 bg-bg 类之后合并到内层面板，适合覆盖宽度（如 max-w-md）；停靠位置固定为末端 inset-y-0。",
  "demo.docsC.drawerPropCloseLabel": "头部关闭 IconButton 的标签；缺省回退到内置 misc.close 文案（关闭）。",
  "demo.docsC.drawerPropClosing":
    "宿主控制的退出标志，与内置 open 存在态的退出标记取或，切换为滑出动画并在退出期间置 inert。",
  "demo.docsC.drawerPropDismissible":
    "只控制 Escape 与点击遮罩关闭，不会隐藏或禁用头部关闭 X；若用于强制流程请在 onClose 中自行拦截。",
  "demo.docsC.drawerPropLabel": '内层 role="dialog" 面板的 aria-label，取值 label ?? title；标题已足够清楚时可省略。',
  "demo.docsC.drawerPropOnClose":
    "由始终可见的头部 X、Escape（dismissible 时）与遮罩点击（dismissible 时）触发，只发通知，开关状态由宿主更新。",
  "demo.docsC.drawerPropOpen":
    "传入该值时启用内置 useExitPresence 退出管理；仅在宿主自行保持挂载并用 closing 控制时才省略。",
  "demo.docsC.drawerPropRef":
    '指向内层 role="dialog" 面板的 ref，通过回调附加并同步内部焦点与覆盖面板上下文，卸载时以 null 清理。',
  "demo.docsC.drawerPropTitle": "以衬线 h2 显示在标题行，并在省略 label 时作为对话框面板的默认 aria-label。",
  "demo.docsC.drawerVarControlled":
    "传入 open 让 Drawer 自管 150ms 退出过渡：宿主把 open 置 false，滑出完成后自行卸载。新代码推荐此模式。",
  "demo.docsC.drawerVarLegacy":
    "省略 open，用宿主的 useExitPresence(open, 260) 条件挂载并传 closing；宿主负责保持挂载直到滑出窗口结束。",
  "demo.docsC.drawerVarNonDismiss":
    "只禁用 Escape 与点击遮罩，头部关闭 X 依然始终渲染并调用 onClose。若中途不能关请在 onClose 里拦截。",
  "demo.docsC.drawerVarWidth":
    "默认面板宽度上限为 max-w-3xl（48rem）。用 className（如 max-w-md）覆盖时经 cn 合并在默认宽度之后。",
  "demo.docsC.drawerWhen":
    "从末端滑入的侧面板（筛选、详情、检查器、购物车），保留背景页面上下文。与 Modal 不同，Drawer 还支持宿主传 closing 属性的传统模式。",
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
  "demo.docsC.footerInherit": "FooterProps 只声明 copyright、children 与 className，不透传 HTMLAttributes、id 或 ref。",
  "demo.docsC.footerMatFragNote":
    "MEASURE（来自 /styles，mx-auto w-full max-w-7xl px-4）把 Footer 内层居中在共享页宽轨道上，使左右边缘与 NavBar、PageFrame 精确对齐。",
  "demo.docsC.footerMatGround":
    "平面 bg-bg 让页脚在视觉层级上退居卡片与纸页之后；pb-[env(safe-area-inset-bottom)] 避开 iOS 底部横条遮挡。",
  "demo.docsC.footerMatMeasure":
    'MEASURE = "mx-auto w-full max-w-7xl px-4"（80rem 上限，16px 两侧留白），与 PageFrame、NavBar 内层轨道完全一致。',
  "demo.docsC.footerMatSummary": "Footer 属于安静的页面底色层而非抬升卡片：细线分隔、平铺底色并与 MEASURE 边缘对齐。",
  "demo.docsC.footerPropChildren":
    "替换版权行的自定义页脚主体，直接放在居中的 MEASURE 容器内，默认继承 text-xs 弱色样式。",
  "demo.docsC.footerPropClassName":
    "合并到外层 footer 标签（顶部分隔线、bg-bg 与底部安全区留白之后），而非内层内容轨道。",
  "demo.docsC.footerPropCopyright":
    "填入 © {year} {copyright} 的主体名称。传 null 只隐藏版权段落；只要传了 children 版权行就会被整体替换。",
  "demo.docsC.footerVarChildren":
    "传 children 用自己的页脚内容（链接、语言切换等）替换版权段落；children 非 null/undefined 时 copyright 不参与渲染。",
  "demo.docsC.footerVarDefault": "不传属性时在细线横带内渲染居中的 © {year} Zhijie Online 版权行。",
  "demo.docsC.footerVarHolder": '传 copyright="Acme" 保留 © {year} 前缀，只替换持有方名称。',
  "demo.docsC.footerVarNull":
    "copyright={null} 且不带 children 仍渲染空细线横带与内边距；若整个横带都不想要，给 AppShell 传 footerCopyright={null}。",
  "demo.docsC.footerWhen":
    "AppShell 或独立页面的标准底部细线横带，内层内容对齐到与 NavBar、PageFrame 一致的 MEASURE 轨道（max-w-7xl px-4）。",
  "demo.docsC.formBehCallbackNoEvent":
    "因为 onSubmit 不接收事件，请直接在回调里从状态读取数据发起异步提交。Input 上的原生 HTML required/pattern 约束只有走原生浏览器校验路径（提交按钮或隐式 Enter）时才会拦截提交。",
  "demo.docsC.formBehDismissDuringBusy":
    "重要行为：内部 Modal 无条件使用默认 dismissible=true 和 onClose={onCancel}。因此 busy=true 时按 Escape、点遮罩仍会触发 onCancel，取消按钮也仍可点。若请求进行中不允许关闭，请在宿主 onCancel 里自行拦截（如 if (busy) return）。",
  "demo.docsC.formBehFieldsEditable":
    "FormDialog 在 busy 时保持输入框可编辑，只锁定提交动作。如果请求发出后用户继续修改的内容不应混入本次请求，请在发起异步前先把当前字段值快照保存。",
  "demo.docsC.formBehInitialFocus":
    "Modal 以 showClose=false 挂载，因此没有 [data-dialog-close]：useDialogFocus 初始聚焦 dialog 面板本身。若子级 Input 设置 autoFocus 会覆盖它，因为 useDialogFocus 会检查 dialog.contains(document.activeElement)。",
  "demo.docsC.formBehNativeForm":
    '通过真实 <form className="p-5" onSubmit={submit}> 和浏览器原生隐式提交完成——没有自定义 Enter keydown 监听。原生 Input 内按 Enter 依浏览器规则提交，而 contenteditable TipTap 编辑器遵循自身按键逻辑，不触发隐式提交。',
  "demo.docsC.formExBusyTitle": "锁定提交但保留取消与 Escape 的 busy 演示",
  "demo.docsC.formExBusyWhy":
    "在对话框内部放一个 busy Switch，便于打开状态下切换 busy 并观察提交按钮被锁定、而字段与取消依然可操作。",
  "demo.docsC.formInherit":
    "FormDialogProps 不透传 HTMLAttributes 也无 ref：onSubmit 是自定义 () => void 回调而非 React 表单事件，name、method、action 均不转发。",
  "demo.docsC.formPropBusy": "只禁用提交按钮并拦截提交回调；输入框、取消按钮、Escape 与遮罩点击仍可操作。",
  "demo.docsC.formPropCancelLabel": '前置 ghost 取消按钮的文字。按钮为 type="button"，点击不会触发表单提交。',
  "demo.docsC.formPropChildren":
    "排在页脚上方纵向间距栈中的表单字段，推荐用 Field 管理标签、提示与错误关联，搭配 Input、Select 或 Textarea。",
  "demo.docsC.formPropClassName":
    '以 cn("max-w-md", className) 传给 Modal，传 max-w-xl 等类可覆盖默认 28rem 宽度上限。',
  "demo.docsC.formPropDescription": "位于字段上方、解释表单用途或约束的可选辅助说明。",
  "demo.docsC.formPropOnCancel":
    "接在取消按钮、Escape 与遮罩关闭上的零参数回调，不受 busy 拦截；若需请求期间禁止关闭请自行判断。",
  "demo.docsC.formPropOnSubmit":
    "在 preventDefault 与 !busy 判断后调用的零参数回调，不接收 FormEvent，请从宿主受控状态或 ref 读取值。",
  "demo.docsC.formPropOpen":
    "传给内部 Modal 的受控 open，关闭时机由宿主决定（异步完成后置 false，或乐观保存时立即置 false）。",
  "demo.docsC.formPropSubmitLabel": '末尾 type="submit" 主按钮的文字，busy 时按钮禁用。',
  "demo.docsC.formPropTitle": "渲染为表单主体内的 h3 标题，同时作为 Modal 的 aria-label。",
  "demo.docsC.formVarBusy":
    "busy 为 true 时提交按钮 disabled 且提交处理函数提前返回，重复点击与程序化 requestSubmit() 都不会触发 onSubmit。",
  "demo.docsC.formVarCallbacks":
    "两个零参数回调：onSubmit 在表单提交（点按钮或输入框按 Enter）时触发；onCancel 在取消按钮、Escape 或遮罩点击时触发。",
  "demo.docsC.formVarDescription":
    "位于标题与字段之间的可选纯文本辅助段落（text-sm 弱色），用于说明命名规则或影响范围等约束。",
  "demo.docsC.formVarFields":
    "子元素放在等间距纵向栈里，外层没有 fieldset disabled 包装，因此 busy 期间受控输入框仍可编辑。",
  "demo.docsC.formWhen":
    "简短的模态表单（重命名、改元数据、小设置），需要原生 Enter 提交与统一确认/取消页脚，由 Modal 加原生 form 组成。冗长多步流程请用独立页面或 Drawer。",
  "demo.docsC.frameBehAlignment":
    '精确对齐逻辑：无 aside 时 -> width === "full" ? "" : "mx-auto"；有 aside 时 -> asideSide === "end" ? "ml-auto" : ""。外层基础类为 flex flex-col gap-10 pb-20 pt-8 lg:flex-row。',
  "demo.docsC.frameBehMeasureNotFrame":
    "PageFrame 用 MEASURE = max-w-7xl px-4（80rem 上限），不是 FRAME。FRAME 片段（max-w-[var(--frame-measure)] px-4）是可选的宽仪表盘/工具框架，其中 --frame-measure = min(240rem, calc(100vw / var(--phi) + 80rem / var(--phi) / var(--phi)))——不要把 MEASURE 顶栏与 FRAME 正文混用并期待 0px 边缘差。",
  "demo.docsC.frameBehNavBarCenter":
    '常与 ./layout 的 NavBar 搭配，后者内层行在 MEASURE 上取 h-14 高，centerClass 默认 "hidden md:block" 且整体替换类列表而不做合并。',
  "demo.docsC.frameBehNestedRule":
    'PageFrame 自带 NESTED_MEASURE 规则 "[.zj-page-frame-body_>&]:px-0 [.zj-page-frame-body_>&]:pt-4 [.zj-page-frame-body_>&]:pb-8"：作为另一个 PageFrame 的 .zj-page-frame-body 的 DOM 直接子元素渲染时，会自动去掉自身 px-4 留白并收紧上下内边距。',
  "demo.docsC.frameBehRailBreakpoints":
    '侧栏外层类：RAIL_ASIDE = "hidden w-72 shrink-0 lg:block" 加 "lg:w-60 xl:w-72"——1024px 以下隐藏，lg–xl 为 15rem（240px），xl 起 18rem（288px）。吸顶 top 为 calc(4.5rem + env(safe-area-inset-top))；内部滚动上限为 calc(100dvh - 6rem - env(safe-area-inset-top))。',
  "demo.docsC.frameExCapTitle": "外层 full 轨道配内层阅读限宽",
  "demo.docsC.frameExCapWhy":
    "演示 mainClassName 独立收窄内部文字列而不改变外层 flex 轨道（同时避免在半宽文档卡片里塞进 240px 侧栏挤压正文）。",
  "demo.docsC.frameInherit": "PageFrameProps 为封闭接口，不透传 HTMLAttributes 或 ref，仅接收已声明的布局属性。",
  "demo.docsC.frameMatFragNote":
    "均来自 /styles：MEASURE 把外轨居中到 max-w-7xl；RAIL_ASIDE 在 lg 以下隐藏侧栏并固定 w-72 宽；RAIL_STICKY 让侧栏吸顶在 4.5rem 顶部偏移加安全区下方。",
  "demo.docsC.frameMatFrame":
    "PageFrame 外轨基于 MEASURE（max-w-7xl）加内层正文宽度上限搭建，而不是使用 FRAME 片段（--frame-measure），使正文与侧栏相邻时宽度可预期。",
  "demo.docsC.frameMatMeasure":
    "MEASURE 让 PageFrame 外侧留白（px-4、max-w-7xl mx-auto）与 NavBar、Footer 对齐，左右内容边缘误差保持 0px。",
  "demo.docsC.frameMatRail":
    'RAIL_ASIDE = "hidden w-72 shrink-0 lg:block"——手机与竖屏平板读者只看到正文列（导航交由 AppShell 的移动抽屉承担）。',
  "demo.docsC.frameMatSticky":
    'RAIL_STICKY = "sticky top-[calc(4.5rem+env(safe-area-inset-top))]"——避开 56px 顶栏并留出额外呼吸间距。',
  "demo.docsC.frameMatSummary":
    "PageFrame 自身不绘制卡片底色——它是 bg-bg 上的纯限宽与侧栏几何骨架，内部卡片、正文与媒体各自选择材质层。",
  "demo.docsC.framePropAside": "可选侧栏节点，为空时完全不渲染侧栏列，非空时渲染侧栏并在 lg 断点以下隐藏。",
  "demo.docsC.framePropAsideSide": '侧栏停靠方向："start" 适合文档导航侧栏，"end" 适合 TableOfContents 或元信息侧栏。',
  "demo.docsC.framePropChildren": "主列正文内容，放在 flex-1 min-w-0 的正文包装内，适合长文排版或 Reader 组合。",
  "demo.docsC.framePropClassName": "合并到外层 MEASURE flex 容器上，用于覆盖 py 或 gap 间距，不影响内层正文宽度上限。",
  "demo.docsC.framePropMainClassName":
    "在宽度上限与对齐类之后合并到内层正文元素，适合传 max-w-[72ch] 阅读行宽或调整水平内边距。",
  "demo.docsC.framePropSticky": "开启后侧栏外层吸顶、内层带受限高度与独立滚动轨道，侧栏子组件无需再自行加 sticky 类。",
  "demo.docsC.framePropWidth":
    "只控制内层正文列宽度（reading 为 max-w-3xl、wide 为 max-w-6xl、full 不限宽），外层 MEASURE 始终为 max-w-7xl。",
  "demo.docsC.frameVarAsideSide":
    '"start" 让侧栏在 DOM 中先于正文、正文左对齐；"end" 让正文在前并加 ml-auto，使限宽正文紧贴末端目录侧栏。',
  "demo.docsC.frameVarMainClass":
    "在内层正文宽度上限类之后合并。用 max-w-[72ch] 收窄阅读行宽时，外层 flex 轨道仍延伸与侧栏对齐。",
  "demo.docsC.frameVarSticky":
    "让侧栏吸顶在顶栏下方并独立限高内部滚动；侧栏较短希望随页面一起滚动时传 sticky={false}。",
  "demo.docsC.frameVarWidth":
    "只限制正文宽度上限：reading 取 max-w-3xl，wide 取 max-w-6xl，full 不加 max-width 以填满 flex 轨道。",
  "demo.docsC.frameWhen":
    "在共享 MEASURE 轨道上放置有界正文（reading、wide 或 full）与可选起止侧栏。NavBar 与 Footer 共用 MEASURE 外缘，整页对齐同一竖向网格。",
  "demo.docsC.galleryBehBuiltInViewer":
    "AnswerGallery 自管预览状态，在组件内内联挂载 LightboxViewer（原生 dialog 顶层显示，不走 portal 也不改 #image-viewer 哈希），items 为全部画廊图片项。打开位置取被点磁贴的数组下标而非 item.n。仅当磁贴内存在加载成功的 img 元素时点击才打开，加载失败的占位磁贴不会打开空查看器。",
  "demo.docsC.galleryBehItemAndCallback":
    'AnswerGallery 接收内联 { gallery: AiSearchGallery[]; onCite? }，每项必含 url、n、title，gallery 为空返回 null。onCite 收到的是 item.n（全局引用编号）而非数组下标。磁贴渲染 Image（referrerPolicy="no-referrer"）与右下角 Citation n={item.n}；未传 onCite 时该 Citation 无链接与预览，显示为只读胶囊。',
  "demo.docsC.gaugeExUnitTitle": "自定义单位说明与刻度密度",
  "demo.docsC.gaugeExUnitWhy":
    "在说明文字中加入单位上下文，并把 ticks 调成 8（9 根线）与 5（6 根线），区别于 Playground 默认的 10。",
  "demo.docsC.imgGridBehCaptions":
    "底部标题浮在图块渐隐遮罩上：细指针悬停与键盘 focus-within 时显现，触屏等粗指针设备上常驻显示。title_text 限制为最多两行。",
  "demo.docsC.imgGridBehContainerGrid":
    '外层包装 div 的 className 原样取自 layout === "strip" ? STRIP_SCROLLER : "@container"——grid 模式下外层 div 的 class 就是唯一的 "@container" 字符串（不走 cn() 合并，ImageResultsGridProps 也没有 className 属性），且 @container 放在这个非网格本体的外层包装上。内层网格类为 grid grid-cols-2 gap-2 加 @[27rem]:grid-cols-3、@[40rem]:grid-cols-4、@[48rem]:grid-cols-5 与 @5xl:grid-cols-6。图块是无边框 Button variant="bare" aspect-[7/5] rounded-xl bg-surface-2 w-full；前 4 张图 loading="eager" fetchPriority="high"，其余 lazy；坏图回退 ImageOff 图标。',
  "demo.docsC.imgGridBehFailedCount":
    'ImageResultsGrid 汇总不重复的失败图块键，失败数达到 3 个及以上时在网格上方显示一行弱色汇总提示 t("images_thumbs_failed", { n: failedCount })，把图床故障一次性说明而不是留下一排无解释的坏图。',
  "demo.docsC.imgGridBehFilterFirst":
    'ImageResultsGrid 先把 results 过滤为 template === "images" 或带 thumbnail_src、img_src 的条目。点击磁贴时 openIndex 取过滤后数组中的位置，传给 ImageLightbox 的也是同一份过滤结果，即使混入无图结果索引也不会错位。缩略图取 thumbnail_src 或 img_src，磁贴按钮带 data-ai-url={result.url}。',
  "demo.docsC.imgGridBehInternalDesk":
    '点击磁贴设置 openIndex；useExitPresence 在 150ms 淡出期间保留 lastIndex，ImageLightbox 经 createPortal 挂到 document.body，传入过滤后结果、viewIndex、closing、onClose 与 onNavigate。ImageLightbox 接收 results、index、onClose、onNavigate 与可选 closing（无 open 与 labels），内部调用 useHashDismiss("image-viewer") 写入 #image-viewer 哈希（hash 路由 SPA 需注意哈希冲突）。外链是否新标签打开遵循 ResultsSettingsProvider 的 resultsOnNewTab（默认 false）。',
  "demo.docsC.imgGridBehStrip":
    "条带布局用 STRIP_SCROLLER（overflow-x-auto pb-2 加 SCROLLBAR_NONE）包裹 STRIP_TRACK（flex w-max flex-nowrap 等），每块图外包 w-44 shrink-0（固定 176px 宽、7/5 比例）。横向滚动限制在条带内部，不影响页面 document.scrollWidth。",
  "demo.docsC.imgGridExStripTitle": 'layout="strip" 横向条带布局',
  "demo.docsC.imgGridExStripWhy":
    '演示 layout="strip" 横向条带与内联精简图片数据，初始保持关闭不改 #image-viewer 哈希，用户点击图块后再打开内置桌面灯箱。',
  "demo.docsC.imgGridInherit":
    "导出的 ImageResultsGridProps 只有 results 与 layout（无 className、onOpen、onClose 或 labels）。灯箱文案来自包内 useZjT()，新标签打开由可选的 ResultsSettingsProvider 决定。",
  "demo.docsC.imgGridMatFragNote":
    "SCROLLBAR_NONE（来自 /styles）通过 scrollbar-width 与 webkit 伪元素规则隐藏滚动条槽，同时保留触控滚动。ImageResultsGrid 把它合进 STRIP_SCROLLER，使横向条带不露出滚动条轨道。",
  "demo.docsC.imgGridMatScrim":
    "标题渐变遮罩使用画面上深色 scrim 加 text-white 白字（合法的画面叠加豁免——在浅色主题亮色图片上同样清晰可读）。",
  "demo.docsC.imgGridMatStrip": "SCROLLBAR_NONE 隐藏条带横向滚动条外观，同时保留原生触摸/触控板滚动能力。",
  "demo.docsC.imgGridMatSummary":
    "图块落在 rounded-xl 的 bg-surface-2 底衬上，图上文字配遮罩衬底保证可读；内置灯箱桌面本身用主题纸面令牌（bg-bg 桌面、bg-surface 横栏）而非强制黑色铬件。",
  "demo.docsC.imgGridMatTile":
    "图块为无边框 bg-surface-2 rounded-xl aspect-[7/5]，缩略图 object-cover，失败显示 ImageOff 占位。",
  "demo.docsC.imgGridPropLayout": "在容器查询网格与横向条带之间切换，纯受控布局参数，组件不提供内置切换按钮。",
  "demo.docsC.imgGridPropResults":
    "可变 ResultItem[] 数组（readonly 数组需先展开复制）。分配下标前先过滤出带图条目，请提供可用的 thumbnail_src 或 img_src。",
  "demo.docsC.imgGridVarGrid": "默认响应式网格，容器查询控制 2 -> 3 -> 4 -> 5 -> 6 列。",
  "demo.docsC.imgGridVarLightbox": "内置 portal 挂载的 ImageLightbox 桌面查看器，带 #image-viewer 哈希关闭机制。",
  "demo.docsC.imgGridVarStrip": "固定 176px（w-44）宽图块的横向滚动条带，隐藏滚动条外观。",
  "demo.docsC.imgGridWhen":
    "把图片垂直类结果排成响应式容器查询网格或横向条带，并内置 results 域 ImageLightbox 大图查看器，无需外部管理 open 或下标状态。",
  "demo.docsC.infoBehClamp288":
    "Infobox 正文（属性 dl、content_html、urls、related_topics）包在 ClampReveal 内，previewPx 为 288（INFOBOX_PREVIEW_PX），展开/收起文案取本地化 collapse 与 expand。默认底部渐变起点是 from-surface 而卡片底色是 bg-paper。标题与头图在 ClampReveal 之外常显。",
  "demo.docsC.infoBehFiguresLightbox":
    'Infobox 图片点击打开单张画廊的 LightboxViewer，不使用 LightboxRoot 或 #image-viewer 哈希。属性图设置 fit="contain" 与 hideOnError，坏图静默消失而标签和数值保留；头图用 aspect-phi 比例，加载失败回退为 ImageOff 图标块。',
  "demo.docsC.infoBehLinksAndSearch":
    'Infobox 的 urls 链接展开 newTabLinkProps(globals.results_on_new_tab)：true 带 target="_blank" rel="noopener noreferrer"，false 保持同页打开并带 rel="noreferrer"。尾部 ExternalLink 图标标识第三方外链。related_topics 渲染分组标题与 SuggestionChip，点击调用 onSearch(suggestion) 不刷新页面。',
  "demo.docsC.infoBehNoExampleReason":
    "Infobox 属性有两种行式：带 image_src 的条目在可选数值上方渲染 InfoboxFigure；纯文本属性渲染 dt/dd 行（dt 宽度上限 max-w-[40%]，完整标签放 title 属性）。content_html 经内联 HTML 渲染并给链接加琥珀下划线；传入 sourceKey 时会写到根节点 data-ai-source。",
  "demo.docsC.infoBehSelfFramed":
    "Infobox 根容器本身就是 PAPER_CARD 带框纸面（bg-paper 配 paper-optics、border-line 与 p-3），顶部为衬线 text-xl 标题。直接放进侧栏即可，不要再套一层带内边距的卡片。",
  "demo.docsC.infoBehWireRequired":
    "InfoboxData 必填字符串：title、content_html、img_src。属性对象要求 { label, value, image_src, image_alt } 全为字符串（可为空串——image_src 为空走纯文本行分支）。content_html 来自受信线路数据，经 dangerouslySetInnerHTML 注入。",
  "demo.docsC.infoInherit":
    "Infobox 使用内联 { infobox, globals, onSearch, sourceKey? } 参数，/results 未导出 InfoboxProps 别名，也不收 className 或 ref。InfoboxImage 与 InfoboxFigure 是文件内部辅助件，不从 /results 桶导出。",
  "demo.docsC.infoMatFragNote":
    "PAPER_CARD（来自 /styles）组合 rounded-card、bg-paper、静态 paper-optics 漫射光与柔和 shadow-card，自身不带描边（Infobox 另加 border-line）。适合知识信息卡，而非交互列表行。",
  "demo.docsC.infoMatPaper":
    'PAPER_CARD = "rounded-card bg-paper paper-optics shadow-card" 来自 styles；Infobox 在其上再加 border border-line p-3 描边。',
  "demo.docsC.infoMatPhi": "头图框使用 aspect-phi 保持族黄金比例不拉伸变形，加载失败回退到 ImageOff 图标。",
  "demo.docsC.infoMatSummary":
    "Infobox 是知识内容卡片，使用哑光棉纸 PAPER_CARD 加 paper-optics 漫射光层而非玻璃，内部图片遵循 aspect-phi 黄金比例。",
  "demo.docsC.infoPropGlobals":
    "完整 GlobalData 对象；Infobox 运行时读取 globals.results_on_new_tab 决定外链 target 与 rel。",
  "demo.docsC.infoPropInfobox":
    '必填 title、content_html、img_src 字符串（无图也传 img_src=""）；可选 attributes 项还必填 image_src 与 image_alt 字符串（可为空串）。',
  "demo.docsC.infoPropOnSearch":
    "点击相关主题建议胶囊时以该查询词回调，应接到宿主搜索提交动作；Infobox 自身不执行跳转。",
  "demo.docsC.infoPropSourceKey": "可选字符串写入根节点 data-ai-source 属性，用于 AI 引用来源定位与高亮。",
  "demo.docsC.infoVarAttrImages":
    "带 attribute.image_src 的属性行渲染图块缩略图（加载失败自动隐藏）；普通属性渲染标签/值文本行。",
  "demo.docsC.infoVarImage":
    "infobox.img_src 非空时渲染 aspect-phi 头图（带 ImageOff 回退），点击打开单图 LightboxViewer。",
  "demo.docsC.infoVarLinksPills":
    "urls 列表用 ExternalLink 图标和 newTabLinkProps；related_topics 组渲染 SuggestionChip 按钮调用 onSearch。",
  "demo.docsC.infoVarSourceKey":
    "根节点上的可选 data-ai-source={sourceKey} 标记，供 AI 引用定位跳转（Sidebar 传入 infobox:<index>）。",
  "demo.docsC.infoWhen":
    "搜索侧栏或知识栏中的实体信息卡（人物、地点、主题）。Infobox 自带 paper-optics 纸面外框、288px ClampReveal 截断与可点击放大的图片。",
  "demo.docsC.lbDirectBehDeskContextAndLinks":
    'ImageLightbox 接收 { results, index, onClose, onNavigate, closing = false }，无 open 与 labels 属性，文案取自包内 i18n。results[index] 不存在时返回 null；翻页通过 onNavigate((index ± 1) % length) 回调而不自存下标；index 变化即复位缩放；支持横向超过 48px 的滑动；Escape 或浏览器返回可关闭。新标签打开由 useResultsSettings() 决定（context 默认 false）；下载链接保持同页 download 并带 rel="noreferrer"。',
  "demo.docsC.lbDirectBehDeskHash":
    'ImageLightbox 调用 useHashDismiss("image-viewer")：挂载时把 #image-viewer 写入 location.hash，哈希离开时关闭，关闭时若哈希仍匹配则调用 history.back()。在 hash 路由（#/...）下需先用 history.pushState(null, "", "#image-viewer") 预压栈，避免改写 hash 顶掉当前路由。背景点击策略为 "none"，可用 Escape、关闭按钮或返回手势关闭。',
  "demo.docsC.lbDirectMatFragNote":
    "GLASS_ICON_BTN（来自 /styles）是 36px 圆形强玻璃图标按钮并带 PRESS，适合需要对比度又不压画面的舞台悬浮控件。MONITOR_WELL 与 TILE_BADGE 属于监视器外壳和结果角标，不是灯箱舞台材质。",
  "demo.docsC.lbDirectMatGlassDisc":
    '左右悬浮翻页按钮使用 IconButton variant="glass"（GLASS_ICON_BTN 叠加 glass-disc-sheen），带强玻璃圆盘、悬停强调色描边与 PRESS 物理，只用于悬浮在画面上的控件。',
  "demo.docsC.lbDirectMatPaper":
    "LightboxViewer 框体用随主题不透明的 bg-surface 纸面（border-line、rounded-card、shadow-pop）；舞台衬底是 rounded-field bg-bg 暖纸垫配浅描边，而非纯黑 MONITOR_WELL。结果桌面变体使用全屏 bg-bg 底与 bg-surface 上下栏。",
  "demo.docsC.lbDirectMatScrim":
    "对话框背景用固定物理黑 --scrim（亮、暗、纯黑三档下均为 rgb(0 0 0 / 0.6)），经 backdrop:bg-scrim 绘制，区别于 Modal 与 Drawer 使用的随主题变暖的 --scrim-modal 薄纱。",
  "demo.docsC.lbDirectMatSummary":
    "灯箱查看器框体与工具栏跟随当前主题使用不透明 bg-surface 纸面，而不是玻璃框或强制纯黑壳；纯黑只留给 MonitorFrame 的 MONITOR_WELL 这类媒体画面井。",
  "demo.docsC.lbDirectVarDesk":
    "results 域全屏桌面查看器，带上下栏、渐进图片、滑动切换与 #image-viewer 哈希关闭，由 index 与 onNavigate 受控。",
  "demo.docsC.lbDirectVarKinds":
    "LightboxItem 涵盖 img（src）、svg（内联标记串）与 model（3D 模型地址）三种，没有 video；视频请放在 Lightbox 的 children 中用 VideoPlayer 渲染。",
  "demo.docsC.lbDirectVarShell":
    "受控 Lightbox 外壳接收 open、label 与自定义 children，透明舞台仅带全屏按钮，面板皮肤与关闭按钮由调用方绘制。",
  "demo.docsC.lbDirectVarViewer":
    "完整画廊查看对话框，内置计数、缩放、下载、拖拽平移、全屏与翻页。省略 open 走挂载驱动关闭，传 open 走受控关闭。",
  "demo.docsC.lbDirectWhen":
    "按所需内置能力选择：LightboxViewer 是带缩放、翻页、下载的完整原生对话框查看器；Lightbox 是只带全屏按钮的受控舞台外壳，适合自定义子内容；results 的 ImageLightbox 用于搜索结果大图浏览。",
  "demo.docsC.lbRootBehExclusions":
    "位于 button 或 [data-model-viewer] 内的点击目标与画廊节点都会被 closest() 跳过，因此把缩略图包进按钮会让它退出画廊。命中时调用 event.preventDefault()，包在 <a> 里的图片会打开查看器而不跳转。",
  "demo.docsC.lbRootBehKeyboard":
    "事件委托只监听 click，不预先给图片加 tabIndex 或键盘处理，因此普通 img 缩略图在打开前不能被 Tab 聚焦（关闭时才被写入 tabIndex=-1 以恢复焦点）。要求键盘可访问的画廊请用真实 Button 作缩略图触发器控制 LightboxViewer 的 initialIndex。",
  "demo.docsC.lbRootBehNested":
    "不要把一个 LightboxRoot 嵌套在另一个内部：事件处理调用 preventDefault 但不停冒泡，一次点击会触发两层根节点同时打开两个模态查看器，外层还会把内层图片收进画廊。打开的 LightboxViewer 内联渲染在根 div 内，依靠原生顶层显示在页面之上。",
  "demo.docsC.lbRootBehRevealChip":
    'LightboxRoot 在 effect 中通过 mountImageReveal 挂载悬浮看图小圆片（文案 t("lightbox.reveal")，卸载异步清理）。仅在暗色或纯黑主题下悬停图片出现；位于 .deck-embed、模型查看器、按钮或坏图状态内会隐藏；点击它走同一画廊委托打开未压暗原图。',
  "demo.docsC.lbRootBehSelector":
    '点击解析先查 target.closest("img")，（仅当不在 img 内时）再查 target.closest("[data-zjs-figure]")。不带 data-zjs-figure 的普通 <figure> 不会被当作图块匹配——只有它内部的 <img> 参与。',
  "demo.docsC.lbRootBehSvgItems":
    '点击时按文档顺序构建画廊。图片节点映射为 { kind: "img", alt, src: currentSrc || src }；非图片的 [data-zjs-figure] 仅当内含 svg 才收录，点击时经 stageSvgMarkup 克隆（保留主题色与 foreignObject，viewBox 最长边缩到 960px，清除内联宽高与 max-width）。点击未入列节点不会打开灯箱（下标为 -1）。',
  "demo.docsC.lbRootBehViewerClose":
    "LightboxRoot 以挂载驱动模式渲染 LightboxViewer（省略 open）：关闭时先播退出淡出，卸载完成后回调一次 onClose。随后 LightboxRoot 把原触发节点的 tabIndex 设为 -1 并以 preventScroll 聚焦，清空预览状态卸载查看器，全程不改 location.hash。",
  "demo.docsC.lbRootExTwoTitle": "独立的双图 LightboxRoot 画廊",
  "demo.docsC.lbRootExTwoWhy":
    "使用独立根节点且仅包含两张非按钮图片，因此画廊只有 1/2 与 2/2，不会与 Playground 根或其他章节的图片串组。",
  "demo.docsC.lbRootInherit":
    "LightboxRootProps 只声明 children、labels、figures 与 className，不转发 ref、id 或 HTMLAttributes。额外属性请放在内部包裹层上。",
  "demo.docsC.lbRootPropChildren":
    "内部图片与 svg 图块会被收进画廊的子树。外层是普通 div，打开时查看器内联渲染在该 div 内，靠原生 dialog 顶层机制显示在最上方。",
  "demo.docsC.lbRootPropClassName":
    "经 cn(className) 加到包装 div 上（该 div 无其他默认类），grid 或 flex gap 等布局类直接写在这里。",
  "demo.docsC.lbRootPropFigures": "为 true 时除 img 外还收录内含 svg 的 [data-zjs-figure]；为 false 时只匹配普通图片。",
  "demo.docsC.lbRootPropLabels":
    "原样转发给 LightboxViewer 的 labels，控制九个按钮文案。LightboxRoot 本身无 label 属性，每张图的 alt 文本会作为对应弹窗的无障碍名称。",
  "demo.docsC.lbRootVarFigures":
    '默认选择器为 "img, [data-zjs-figure]"：位图图片和含 SVG 的图块一起按 DOM 顺序进入同一画廊。',
  "demo.docsC.lbRootVarImgsOnly": '将选择器收窄为 "img"——忽略 [data-zjs-figure] SVG 图块，让它们保留自身点击行为。',
  "demo.docsC.lbRootVarLabels":
    "可选 LightboxLabels 对象，原样转发给内部 LightboxViewer（9 个键均可选，缺省回退到包内 i18n 目录）。",
  "demo.docsC.lbRootWhen":
    "适合把现有静态文章、Markdown 正文或画廊区块直接变成可点击放大的 LightboxViewer 画廊，无需逐张图片绑定状态：包装 div 上的一个 click 委托监听器收集匹配图片与 svg 图块并挂载查看器。若缩略图必须在打开前即可 Tab 聚焦，请改用真实 Button 显式触发 LightboxViewer。",
  "demo.docsC.lbShellBehNoCloseChrome":
    "Lightbox 是受控外壳，只渲染 children 与右上角一个玻璃全屏 IconButton，不带关闭 X。Escape 或点击背景调用去重后的 onClose，不自行修改 open，宿主必须把 open 改为 false。请在 children 内放置自己的关闭按钮方便鼠标用户。",
  "demo.docsC.lbShellBehStageVariant":
    'Lightbox 使用 LightboxDialogShell 的 variant="stage"（max-h-[92dvh]、max-w-[92vw] 透明对话框）与 "self" 背景策略，只有直接点击 dialog 背景才关闭，点击子面板内部不关闭。对话框自身透明，背景色、描边、圆角与阴影由子级面板提供。全屏按钮文案默认取 deck.fullscreen 与 deck.exitFullscreen。',
  "demo.docsC.lbShellExTitle": "自带面板与关闭按钮的 Lightbox 外壳",
  "demo.docsC.lbShellExWhy":
    "演示 Lightbox 透明舞台内嵌 bg-surface 纸面面板、显式关闭按钮（外壳本身无 X）以及 labels 仅支持的全屏两个键。",
  "demo.docsC.lbViewerBehControlledVsMount":
    "两种模式配对各自状态：挂载驱动（省略 open）在退出淡出结束后的 onClose 里清空挂载状态；受控 open 在立即到达的 onClose 里把 open 置 false。每次打开周期的关闭回调已去重。",
  "demo.docsC.lbViewerBehModelItem":
    'kind 为 "model" 时 LightboxViewer 在 bg-surface-2/40 底上渲染 ModelViewer（autoLoad、lightbox={false}），隐藏缩放与下载按钮并忽略缩放快捷键。仅当 items.length > 1 时方向键左右翻页。format（glb、gltf、stl、obj）会转发给 ModelViewer，但可选 poster 字段当前不会转发。',
  "demo.docsC.lbViewerBehNativeShell":
    '两种查看器共用 LightboxDialogShell 与 useNativeDialog：内联渲染原生 <dialog> 并以 showModal() 进入浏览器顶层，具备 aria-modal、初始焦点与焦点恢复、引用计数滚动锁，以及带伪全屏兜底的原生全屏（Escape 先退伪全屏）。未开启减弱动效时退出淡出为 150ms（DUR.fast）。遮罩关闭策略 viewer 为 "outside-rect"，Lightbox 舞台为 "self"。',
  "demo.docsC.lbViewerBehZoomKeys":
    '非 model 条目的键盘规则：items.length > 1 时 ArrowLeft 后退、ArrowRight 前进，否则 ArrowLeft 拦截为无操作、ArrowRight 落到放大；"+"/"=" 放大、"-" 缩小、"0" 复位；退出期间全部忽略。前后切换按长度取模并复位缩放，边缘按钮仅在多图时显示。缩放范围 0.5 至 5，步进 1.15 倍；工具栏含序号计数与百分比复位按钮。',
  "demo.docsC.lbViewerBehZoomPanScope":
    '舞台滚轮每格按 1.15 倍围绕光标缩放，双击复位到 1x。放大超过 1x 时可拖拽平移 img 与 svg 条目，带弹簧阻尼、橡皮筋、惯性与边缘约束；回到 1x 或翻页时偏移归零。下载按钮（仅 img 与 svg）直接下载链接图片、按 alt 加 MIME 扩展名保存解密后的 blob/data 字节，或将 svg 的 item.html 序列化为 .svg 文件。文案默认取 t("download")，可用 labels.download 覆盖。',
  "demo.docsC.lbViewerExTitle": "含 img 与 svg 条目的挂载驱动 LightboxViewer",
  "demo.docsC.lbViewerExWhy":
    "按需挂载 LightboxViewer 并以不同 initialIndex 打开，在退出淡出完成后的 onClose 中清空状态；条目混合 img 链接与内联 svg 标记，全程不改动 location.hash。",
  "demo.docsC.lbViewerInherit":
    'LightboxViewer 与 Lightbox 均不展开 HTMLAttributes 也不收 ref。Lightbox 的 labels 类型仅为 Pick<LightboxLabels, "exitFullscreen" | "fullscreen">，传关闭或翻页键会报类型错误。',
  "demo.docsC.lbViewerPropClassName":
    "在 dialog 壳层变体类之后合并（默认 92dvh/94vw 上限的纸面框，全屏时替换为满屏尺寸类）。",
  "demo.docsC.lbViewerPropInitialIndex":
    "仅在挂载时读入一次初始状态，之后修改不会让已挂载的查看器翻页；要从指定页打开请换 key 重新挂载。",
  "demo.docsC.lbViewerPropItems":
    "有序画廊条目。空数组时舞台没有当前项；跨渲染保持稳定引用可避免内部状态被不必要地重置。",
  "demo.docsC.lbViewerPropLabels":
    '九个控件文案的部分覆盖，未传的键各自回退到包内 i18n 字符串。弹窗 aria-label 取当前图片 alt，缺省回退 t("image_viewer")。',
  "demo.docsC.lbViewerPropOnClose":
    "每个打开周期最多调用一次（ref 防重）。挂载驱动模式下在退出淡出结束后调用；受控 open 模式下在请求关闭时立即调用。",
  "demo.docsC.lbViewerPropOpen":
    "省略时为挂载驱动：挂载即打开，关闭先播淡出卸载后再通知 onClose。传入受控 open 则立即调 onClose，由宿主置 false 后播淡出再卸载。",
  "demo.docsC.lineExDomainTitle": "domain 值域余量池与内置图例",
  "demo.docsC.lineExDomainWhy":
    "展示 domain={[120]} 把纵向比例尺上限拓宽到峰值以上（留出视觉余量而不画参考线），并直接使用双序列自动渲染的内置图例。",
  "demo.docsC.mdAnsBehCiteToLinks":
    "MarkdownAnswer 不会自行调用 citeToLinks，裸写 [1] 会保持普通文字，因此需传 markdown={citeToLinks(markdown)} 或预先链接好的锚点。不带 map 的 citeToLinks(text) 会把代码、转义和已有链接之外的 [n]、[n,m]（含全角逗号）转成 #ref-n 链接，[*] 保持原样，[META-04] 类规则编号转为行内代码。DocumentView 与 DeckView 内部已做引用转换，给它们传原始 [n] 文本即可。",
  "demo.docsC.mdAnsBehGalleriesAndLightbox":
    "galleries（AiSearchGallery[][]）把 {{zjs-gallery:i}} 占位符替换为穿插在 Markdown 片段间的 AnswerGallery，越界索引传空画廊。未传或为空时占位符保留为普通文字。figureLightbox（默认 false）用 LightboxRoot 包裹正文，使图片与图表可在查看器中放大。onCite 存入 ref，宿主传内联回调也不会破坏 memo。",
  "demo.docsC.mdAnsBehMetaResolution":
    "对匹配 ^#ref-(\\d+)$ 的锚点，sourceByAnchor 优先按整数 row.n 匹配 meta，仅当所有行都没有整数 n 或 local 时才按位置取 meta[anchor - 1]。命中来源时渲染带悬停预览的引用角标与 Citation：传了 onCite 则点击调 onCite(source.n ?? globalN)，否则外链到安全的 http(s) source.u。未命中的编号渲染为不可交互文本且不调用 onCite（与对任意数字锚点都调 onCite 的 DeckView 不同）。",
  "demo.docsC.mdAnsBehNoLocalMap":
    "给 MarkdownAnswer 传不带映射表的 citeToLinks(markdown)。带 localCitationMap 时 citeToLinks 生成 #ref-<局部槽位> 锚点，而 MarkdownAnswer 的渲染器解析链接时不带 citationMap，会把局部 1 号当成全局 1 号导致错链。局部重编号只用于 DeckView 打印等自行映射 DOM 链接的打印流程。",
  "demo.docsC.mdAnsBehPropsAndDefaults":
    'MarkdownAnswer 的 markdown、meta（AiSourceMeta[]）与 settled 均必填（settled 无默认值）；onCite、smoothing（默认 "balanced"）与 figureLightbox（默认 false）可选。组件不画外框也不收 className，需自行包一层纸面容器或放进 ReportPaper。AiSourceMeta 必填 favicon、domain、t、u 字符串，建议显式传全局编号 n。',
  "demo.docsC.mdAnsBehSmoothing":
    '流式揭示在 MarkdownAnswer 内部经 useStreamReveal(markdown, settled, smoothing) 完成。SmoothPreset 从 @hezhijie0327/zjdesign/markdown 导出（不在 /ai），取值为 "realtime"、默认的 "balanced" 或 "silky"："realtime" 直接输出原始块，"silky" 自适应摊平突发流量（最大延迟 ≤120ms），settled 或减弱动效下原样输出。请传原始流式文本，静态或已完成内容传 settled={true}。',
  "demo.docsC.mdAnswerExCiteTitle": "带全局引用编号的独立 MarkdownAnswer",
  "demo.docsC.mdAnswerExCiteWhy":
    "用不带 map 的 citeToLinks(markdown) 预链接正文，使不连续的 [1] 与 [7] 按 meta 行的 n 解析而非数组下标。因 MarkdownAnswer 无外框且已定稿，外层套简洁纸面卡。",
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
    "MobileMenuProps 为封闭接口（8 个声明属性），不透传 HTMLAttributes、ref 或 style。data 属性与事件处理器请放在内部子元素上。",
  "demo.docsC.mobileMatFragNote":
    "/styles 的 GLASS_STRONG 组合 glass-optics、细描边、92% bg-glass-strong 与背景模糊饱和，让文字较密的下拉导航在玻璃上依然清晰易读，也是 MENU 与 GLASS_SHEEN 的基底。",
  "demo.docsC.mobileMatGlass":
    "GLASS_STRONG 组合 92% bg-glass-strong、glass-optics 静态折射与背景模糊。开启减弱动效时静态光学层依然保留，进出场的透明度与位移动效则简化降级。",
  "demo.docsC.mobileMatSummary":
    "MobileMenu 是悬在页面内容上方的轻量浮动导航铬件，因此用强光学玻璃（GLASS_STRONG）而非 Modal 或 Drawer 那样的不透明纸面。",
  "demo.docsC.mobileMatZ":
    "固定外层自带 z-40、底部 rounded-b-menu 圆角与 border-x-0 border-t-0，使其顶边在视觉上与上方导航栏连成一体。",
  "demo.docsC.mobilePropChildren": "渲染在带内边距滚动列表中的纵向菜单项栈内，链接或按钮元素由宿主自己提供。",
  "demo.docsC.mobilePropClassName": "在 topClass 之后合并到外层固定 GLASS_STRONG 容器，可用于微调描边或阴影。",
  "demo.docsC.mobilePropId": "设置在内层 nav 元素上以配合触发器 aria-controls；外层包装 div 不带 id。",
  "demo.docsC.mobilePropLabel": 'nav 元素的 aria-label；省略时默认取当前语言的 t("nav.mobileNav")（移动端导航）。',
  "demo.docsC.mobilePropMaxHeightClass":
    "传给内层 overflow-y-auto 列表容器的完整 max-h-* 类。请写完整字面类名以便消费方 Tailwind 扫描到。",
  "demo.docsC.mobilePropOnClose":
    "打开期间按 Escape 时调用，同时也决定 Escape 是否被接管：省略时不拦截 Escape，下层浮层仍可处理。",
  "demo.docsC.mobilePropOpen": "受控可见性，经 150ms useExitPresence 过渡，退出完成后才返回 null。",
  "demo.docsC.mobilePropTopClass":
    "合并到固定外层上的完整 Tailwind top-* 类，用于避开顶部导航高度。传完整字面类名保证 Tailwind 能扫描到。",
  "demo.docsC.mobileVarId": "把 id 放在内层 <nav> 地标上（不是外层固定容器）。在触发器上把同一个值放进 aria-controls。",
  "demo.docsC.mobileVarMaxHeight":
    "限制内部滚动列表最大高度，让长链接列表在内部滚动（overscroll-contain）而不会被屏幕底边裁掉且无法滚动。",
  "demo.docsC.mobileVarTop":
    "将固定面板顶边定位在宿主导航栏下方。默认 top-14 对应族 56px（h-14）导航栏；导航栏更高时可传 top-20 等。",
  "demo.docsC.mobileWhen":
    "窄屏导航栏下方悬挂的轻量固定玻璃下拉菜单。它刻意不做遮罩、滚动锁、焦点陷阱或 portal（有别于 Drawer），焦点与链接行为交给宿主导航栏。",
  "demo.docsC.modalBehDismissMatrix":
    "关闭 X 仅在 showClose、dismissible、onClose 全为真时显示。遮罩关闭监听 mousedown，要求 target === currentTarget 且可 dismiss、有 onClose、非退出中，因此从面板内按下拖到外部松开不会误关。",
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
    "同时设置 dismissible={false} 与 showClose，展示 X 仍被隐藏、由 children 中的显式确认按钮提供退出路径，且 Escape 不会漏给下层浮层。",
  "demo.docsC.modalExCloseTitle": "位于滚动正文之外的关闭 X",
  "demo.docsC.modalExCloseWhy":
    '使用 showClose、自定义 closeLabel 与 className="max-w-xl"。关闭按钮固定在内部滚动容器之外，并在打开时获得初始焦点。',
  "demo.docsC.modalInherit":
    "ModalProps 不转发 ref 或额外 DOM 属性（不透传 id、style、aria-describedby、onKeyDown）。id 与事件处理请挂在 children 内的包裹元素上。",
  "demo.docsC.modalMatFragNote":
    "均来自 /styles：MODAL_PANEL 提供 bg-paper 不透明纸面外壳；MODAL_SCRIM 与 MODAL_SCRIM_PANEL 把 SCRIM 模糊遮罩分别配到 fixed 视口居中与 absolute 面板内居中。MODAL_PANEL 只用于对话框层而非阅读卡片。",
  "demo.docsC.modalMatPanel":
    "paper-optics relative w-full rounded-card bg-paper text-left text-ink shadow-pop——静态漫射光层在减弱动效下也保留绘制。",
  "demo.docsC.modalMatScrim":
    "遮罩基于 SCRIM（暖色 --scrim-modal 薄纱加模糊）：MODAL_SCRIM 用 fixed inset-0 z-100 铺满视口；在 Drawer 内则用 MODAL_SCRIM_PANEL（absolute inset-0）相对抽屉居中。",
  "demo.docsC.modalMatScroll":
    "外层保留 overflow-visible 与 shadow-pop，保证关闭按钮和阴影不被裁切；只有内层以 rounded-[inherit] 滚动。",
  "demo.docsC.modalMatSummary":
    "Modal 把阅读内容放在抬升的不透明棉纸（bg-paper 加 paper-optics 漫射光）上，底下垫暖色模糊遮罩，正文承载面不用玻璃。",
  "demo.docsC.modalPropChildren":
    "放在内层 overflow-y-auto（圆角继承）滚动容器中的正文，需自行添加内边距，并在 showClose 为 true 时给右上角留位。",
  "demo.docsC.modalPropClassName":
    "在 MODAL_PANEL 默认 max-w-lg 与最大高度之后经 cn 合并，因此 max-w-* 覆盖能干净生效。",
  "demo.docsC.modalPropCloseLabel": "关闭 IconButton 的无障碍标签；缺省回退到内置 misc.close 文案（关闭）。",
  "demo.docsC.modalPropDismissible":
    "Escape、遮罩与关闭按钮的总开关。为 false 时 Escape 仍会在覆盖层栈被拦截吞掉，不会误关下层浮层。",
  "demo.docsC.modalPropLabel":
    "写入 role=dialog 面板 aria-label 的名称（面板同时带 aria-modal=true 与 tabIndex={-1}）。",
  "demo.docsC.modalPropOnClose":
    "由 Escape、点击遮罩与可选 X 按钮触发。类型上可选，但要让内置关闭路径通知宿主就必须传入。",
  "demo.docsC.modalPropOpen": "受控显示开关，关闭时保留挂载播放 150ms 淡出再卸载；关闭动效时立即移除。",
  "demo.docsC.modalPropShowClose":
    "可选右上角关闭 X（默认关闭，与 Drawer 不同），仅当 showClose、dismissible、onClose 都为真时渲染，位于滚动区之外。",
  "demo.docsC.modalVarBlock":
    "拦截 Escape、遮罩点击与关闭 X（Escape 仍在覆盖层栈被吞掉）。请在 children 内放一个调用 onClose 的显式按钮，让用户始终有可见退出途径。",
  "demo.docsC.modalVarClose":
    "仅当 dismissible 与 onClose 同时存在时才在右上角挂载 X IconButton，并通过 data-dialog-close 获得初始焦点。",
  "demo.docsC.modalVarDismiss":
    "Escape 与遮罩 mousedown 都会通过 onClose 请求关闭。必须传入 onClose；即使 dismissible=true，省略 onClose 也不会关闭。",
  "demo.docsC.modalVarNested":
    "位于 Drawer 内时，Modal 通过 useOverlayPanel() portal 到抽屉面板内，并使用 absolute 遮罩使对话框相对抽屉居中而非视口。",
  "demo.docsC.modalWhen":
    '在不透明棉纸面上承载居中决策、短表单或专注阅读任务。基于 role="dialog" div（非原生 dialog）实现，关闭时需宿主把 open 置回 false。',
  "demo.docsC.noteRowBehArrowGlyph":
    "尾部图标固定为 ArrowUpRight（弱色，悬停转强调色），遵循族图标约定：ArrowUpRight 表示跳往族内目的地，ExternalLink 留给第三方 URL。",
  "demo.docsC.noteRowBehDateFormat":
    'formatDateISO 通过按 "-" 切分字符串把 YYYY-MM-DD 开头的日期转成 YYYY/MM/DD，分段不符时原样返回。纯字符串处理不构造 Date 对象，避免跨时区日期偏移；时间文字用 META 等宽样式。',
  "demo.docsC.noteRowBehLinkProps":
    "LinkComponent 只收到 href、className、children 三个参数。若 SPA 链接需要 onClick 或 aria-current，请在自定义链接组件内部预先绑定。",
  "demo.docsC.noteRowBehSmallScreen":
    "sm（640px）以下：category 与 dateEnd 隐藏，标题从 sm:text-lg 降为 text-base，日期以 text-xs 保留可见，LIST_ROW 收紧间距与内边距（gap-4 px-5 到 sm:gap-6 sm:px-6）。锁/幻灯片图标和末尾 ArrowUpRight 保持可见。",
  "demo.docsC.noteRowBehSrLabels":
    "locked/deck 通过在标题旁放括号包裹的 sr-only 文本宣告含义（图标均 aria-hidden，也不额外加 title 悬浮提示）。若外围界面语言与包目录语言不同，请通过 labels 覆盖。",
  "demo.docsC.noteRowExMetaTitle": "PaperSheet 内的日期区间、幻灯片与加密索引行",
  "demo.docsC.noteRowExMetaWhy":
    "在 PaperSheet（list）加 NoteRow 的组合上演示 dateEnd 与 category（sm 起显示）以及 deck、locked 读屏标签。",
  "demo.docsC.noteRowInherit":
    "NoteRow 仅从 @hezhijie0327/zjdesign/paper 导出，不转发 id、style、onClick、target、rel 或 ref，内部链接只收到 href、className 与 children。",
  "demo.docsC.noteRowMatCompose":
    "搭配 <PaperSheet list ...> 让 DIVIDE_LIST 分隔行；locked/deck 图标色为 text-accent（琥珀色），保持克制的语义用色。",
  "demo.docsC.noteRowMatFragNote":
    "均来自 /styles：LIST_ROW 提供 group 横向行节奏、内边距与 surface-2 悬停底色；META 提供 12px 等宽弱色日期与元信息字。NoteRow 直接组合二者而不另加卡片外壳。",
  "demo.docsC.noteRowMatListRow":
    "LIST_ROW 自带较宽的水平内边距（px-5，sm 起 px-6）与 surface-2 悬停底色。因此直接组合 NoteRow 时 PaperSheet 纸面只给 p-2、p-3 或不留额外内边距，避免双重内缩。",
  "demo.docsC.noteRowMatMeta":
    'META = "font-mono text-xs text-ink-3" 加在带 shrink-0 sm:text-sm 的 <time> 上，使日期列不被挤压或折行。',
  "demo.docsC.noteRowMatSummary":
    "NoteRow 是以文字为主的纸面列表行：LIST_ROW 提供悬停底色与 group 悬停变色，META 以等宽数字锚定日期。",
  "demo.docsC.noteRowPropCategory": '分类字符串，放在 size="xs" Tag 中，sm 断点以下隐藏。',
  "demo.docsC.noteRowPropClassName":
    "以 cn(LIST_ROW, className) 合并到根 a 标签（或自定义链接根元素）上，自定义链接需转发 className。",
  "demo.docsC.noteRowPropDate":
    "日期字符串原样写入 time 的 dateTime，显示文字经 formatDateISO 格式化，各屏幕宽度下均可见。",
  "demo.docsC.noteRowPropDateEnd": "可选区间结束日期，以连接号接在起始日期后，sm 以下隐藏；未传 date 时不会单独显示。",
  "demo.docsC.noteRowPropDeck": "为 true 时在日期元信息旁渲染 sr-only 幻灯片文字标签与一个装饰性的琥珀色演示文稿图标。",
  "demo.docsC.noteRowPropHref":
    "传给链接组件的目标地址，使用真实路由哈希（#/...）或 URL，保证 BareLink 中键与新标签打开正常。",
  "demo.docsC.noteRowPropLabels":
    'locked 与 deck 标记的读屏文本：labels.locked 与 labels.deck 缺省时各自回退到 t("post.locked")（加密文章）与 t("post.deck")（幻灯片）。',
  "demo.docsC.noteRowPropLinkComponent":
    "自定义链接组件（LinkComponent 类型），经 linkComponent ?? BareLink 回退到 BareLink，只接收 href、className、children。",
  "demo.docsC.noteRowPropLocked":
    "为 true 时渲染 sr-only 括号文字标签和装饰性琥珀色锁图标（不带 tooltip），文案取 labels.locked。",
  "demo.docsC.noteRowPropTitle": "主标题放在 flex-1 min-w-0 的衬线字 span 中，单行超出以省略号截断而不换行。",
  "demo.docsC.noteRowVarCategory":
    '可选 Tag size="xs" 标签，位于尾部图标前；带 hidden sm:inline-flex，在窄屏手机上隐藏。',
  "demo.docsC.noteRowVarDate":
    "date 渲染始终可见的 <time>；dateEnd 仅在同时传了 date 时才追加短横区间，且在 sm 以下隐藏。",
  "demo.docsC.noteRowVarFlags":
    "locked 显示琥珀色 Lock 图标，deck 显示琥珀色 Presentation 图标——各配一段括号包裹的 sr-only 读屏文本。",
  "demo.docsC.noteRowVarLink":
    "linkComponent 用符合 LinkComponent 契约的宿主 SPA 链接组件替换默认 BareLink（接收 href、className、children）。",
  "demo.docsC.noteRowWhen":
    "纸页中的日志或归档索引行。使用 @hezhijie0327/zjdesign/paper 的 PaperSheet（开启 list）组合 NoteRow 子项；旧 NoteSheet 封装已从包中移除。",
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
    "PanelHeaderProps 只收声明属性（不透传 HTMLAttributes、ref、id 或 role）。标题为 h2，同页放多个时注意保持页面标题层级顺序。",
  "demo.docsC.panelMatFragNote":
    "PanelHeader 由 /styles 三件组成：PANEL_HEADER 是底部细线分隔的 bg-surface 横栏（px-4 py-2.5）；CARD_TITLE_SM 是半粗衬线标题；EYEBROW 是 12px 大写宽字距等宽眉题。",
  "demo.docsC.panelMatOpaque":
    'PANEL_HEADER 自身无光学涂层；末尾关闭按钮是 IconButton 默认 variant="ghost"（ICON_BTN + PRESS，36px 圆钮，无玻璃）。',
  "demo.docsC.panelMatShell":
    "PANEL_HEADER 是不透明 bg-surface 弹性横栏，带底部细线与 16px 横向、10px 纵向内边距。只有在滚动容器内需要吸顶时才额外加 sticky 类。",
  "demo.docsC.panelMatSummary": "PanelHeader 在实色表面条上组合扁平字体层级——层次与对齐靠间距与颜色令牌而非材质特效。",
  "demo.docsC.panelMatType":
    "字体层级由 CARD_TITLE_SM（半粗衬线标题，editorial 字距）与 EYEBROW（12px 等宽大写弱色眉题，0.2em 字距）搭配，主次分明。",
  "demo.docsC.panelPropActions":
    "排在关闭按钮之前的末尾动作插槽，与关闭按钮同处一个不收缩的右侧弹性组（如 Badge 或小图标钮）。",
  "demo.docsC.panelPropClassName":
    "以 cn(PANEL_HEADER, className) 合并到根横栏，可用来加 sticky top-0、去掉底线（border-b-0）或微调背景。",
  "demo.docsC.panelPropCloseLabel":
    "关闭 IconButton 的无障碍标签，同时写入 aria-label 与 title；默认取当前语言的 misc.close 文案（关闭）。",
  "demo.docsC.panelPropEyebrow": "标题上方的眉题行，使用 EYEBROW 样式（等宽、大写、0.2em 字距），内容宜短。",
  "demo.docsC.panelPropLeading": "标题文字左侧的可选前置视觉元素（头像、返回按钮或图标块），包在不收缩容器内。",
  "demo.docsC.panelPropOnClose":
    "传入时才渲染头部关闭 IconButton，且仅在点击时调用。Escape 与遮罩关闭仍由外层 Modal 或 Popover 负责。",
  "demo.docsC.panelPropSubtitle": "可选弱色副标题（text-xs），单行超出省略号截断而不折行。",
  "demo.docsC.panelPropTitle": "放在 CARD_TITLE_SM 样式 h2 内的标题节点，建议传字符串或行内元素而非块级元素。",
  "demo.docsC.panelVarClose":
    '传入 onClose 会挂载带 X 与 data-dialog-close 的 ghost IconButton；closeLabel 设置它的 aria-label 和 title（默认 t("misc.close")）。',
  "demo.docsC.panelVarSlots":
    "leading 包在 shrink-0 容器里位于 min-w-0 文字块之前；eyebrow 在标题上方，subtitle 在下方（subtitle 超长省略）。",
  "demo.docsC.panelVarSticky":
    'PanelHeader 默认不吸顶——只带 shrink-0。加 className="sticky top-0 z-10"（或类似类）可将其固定在滚动卡片或弹层顶部。',
  "demo.docsC.panelVarTitleOnly":
    "只传 title 时左簇只有标题，右簇整体不渲染（actions 与 onClose 都为空）——不留空尾槽位。",
  "demo.docsC.panelWhen":
    "卡片、弹出层、面板或参数面板的顶栏，需要衬线标题及可选眉题、副标题、前置图标与动作/关闭按钮时使用。纯展示组件，不管理开关状态或焦点。",
  "demo.docsC.paperBehAsymmetricAngles":
    '三套角度公式：显式 ccw -> "-rotate-[0.35deg]"（-0.35°），显式 cw -> "rotate-[0.35deg]"（+0.35°）；auto -> cardTilt(seed) = seedHash(seed) % 2 === 0 ? "-rotate-[0.35deg]"（-0.35°）: "rotate-[0.45deg]"（+0.45°）。auto 的正角 +0.45° 刻意与 cw 的 +0.35° 不同。',
  "demo.docsC.paperBehAutoRules":
    'tilt="auto" 时，仅当恰好有一张胶带且其 corner 不为 "center" 才应用 cardTilt(firstTapeSeed ?? "paper")。无胶带、单张居中胶带或两张及以上胶带一律保持 0° 水平。',
  "demo.docsC.paperBehNoSheetSeed":
    '0.12 版 PaperSheet 没有 seed 属性——给 PaperSheet 传 seed 会报 TypeScript 错误。seed 属于每个胶带项（tape={{ seed, corner }} 或 tapes=[{ seed }]），tilt="auto" 读取那张胶带的 seed。',
  "demo.docsC.paperBehTapesPrecedence":
    '优先级用空值合并 ?? 而非真值判断：传 tapes={[]} 也会覆盖 tape 并得到 0 张胶带（同时让 tilt="auto" 变水平）。每个 seed 请填互不相同的非空字符串以保证物理姿态稳定且 key 唯一。',
  "demo.docsC.paperBehThreeLayers":
    "DOM 层级：外层 relative 加 tilt 容器（不裁剪，承载旋转）放置兄弟节点 Tape 纸条（默认 w-28）；其内 .paper-contour 用连续 drop-shadow（--paper-shadow-near、--paper-rim、--paper-shadow-far）沿轮廓投影；最内层 div.paper-note 合并 list 与 className，应用 clip-path: var(--torn-note-clip) 与 var(--paper-optical-layers) 背景。",
  "demo.docsC.paperExBlankTitle": "ruled + list 与 blank 屏蔽横线对比",
  "demo.docsC.paperExBlankWhy":
    "一侧展示真实的 28px 横线加 list 分割线，另一侧同时传 ruled 与 blank，验证 blank 生效且保留棉纸光学底。",
  "demo.docsC.paperExTorqueTitle": "auto 扭矩：单角胶带与成对胶带对比",
  "demo.docsC.paperExTorqueWhy":
    '在相同的 tilt="auto" 下对比单张非居中胶带（满足 cardTilt 倾斜条件）与两张胶带（强制水平），各胶带 seed 均不同。',
  "demo.docsC.paperInherit":
    "PaperSheetProps 只收声明属性，不展开 HTMLAttributes 也不收 ref。需要 data-testid 或 aria 钩子时请外包一层定位 div（同时容纳负偏移胶带）。",
  "demo.docsC.paperMatContour":
    ".paper-contour 位于胶带与纸面之间且不做裁剪，使多层 drop-shadow 沿毛边透明轮廓自然投影，既不切掉胶带角，也不会露出矩形 box-shadow 边。",
  "demo.docsC.paperMatFace":
    "纸面（.paper-note）在 CSS 中直接设置 background-color: var(--paper)、background-image: var(--paper-optical-layers) 与 clip-path: var(--torn-note-clip)，引用的是与 paper-optics 工具类同源的光学层变量，而非直接挂工具类名。",
  "demo.docsC.paperMatFragNote":
    "PaperSheet 在 list 模式下用 /styles 的 DIVIDE_LIST 添加 line/70 不透明度的纵向分割线；胶带的 TAPE 样式片段由各 Tape 子组件内部应用，不经 PaperSheet。",
  "demo.docsC.paperMatList":
    'DIVIDE_LIST = "divide-y divide-line/70" 在直接子节点间加分隔细线（注意 Tailwind divide-y 作用于 DOM 直接兄弟节点，复合组件内部分支请留意结构）。',
  "demo.docsC.paperMatSummary":
    "PaperSheet 是内容用纸而非描边卡片：棉纸不透明、漫射受光，轮廓阴影沿毛边投影，纸胶带层不被裁剪。",
  "demo.docsC.paperPropBlank":
    "改用无横线纸面修饰类并屏蔽 ruled。blank 与基础棉纸共用同一底色与光学层，视觉上是干净的无格棉纸。",
  "demo.docsC.paperPropChildren": "渲染在毛边裁剪的纸面内部，按正常文档流自然位于光学底层之上，不覆盖子元素文字颜色。",
  "demo.docsC.paperPropClassName":
    "合并到内层 .paper-note 纸面本身而非外层胶带/倾斜包装，因此内边距与宽度类直接作用于纸面。",
  "demo.docsC.paperPropList": "在纸面直接子元素之间追加 DIVIDE_LIST 细分隔线，只加分隔不加行内边距，子项需自带 px/py。",
  "demo.docsC.paperPropRuled":
    "仅当 ruled 为 true 且 blank 为 false 时应用横线底纹，线距取 calc(var(--prose-size) * var(--prose-leading))（默认令牌下 28px）。",
  "demo.docsC.paperPropTape":
    "单张胶带配置，与默认 w-28、bg-accent-soft/80 样式合并，其 className 排在这些默认值之后。",
  "demo.docsC.paperPropTapes":
    "多张胶带数组，以 seed 作 React key，因此每颗 seed 必须唯一；优先级高于单个 tape（tapes ?? (tape ? [tape] : [])）。",
  "demo.docsC.paperPropTilt":
    "外层旋转预设：ccw 与 cw 为对称 ±0.35°；auto 用 cardTilt(seed)（-0.35° 或 +0.45°）且仅对单张非居中胶带生效。",
  "demo.docsC.paperVarBlank":
    "选择 .paper-note--blank 并屏蔽 ruled（判断条件为 ruled && !blank）。保留基础棉纸与光学层。",
  "demo.docsC.paperVarRuledList": "ruled 加 28px 正文行距横线；list 在直接子行之间加 DIVIDE_LIST 细分割线。",
  "demo.docsC.paperVarTape":
    "单胶带便捷写法与多角数组。只要 tapes 非 null/undefined 就由 tapes 优先——即便传 tapes={[]} 也会屏蔽 tape。",
  "demo.docsC.paperVarTilt":
    "none（0°）、ccw（-0.35°）、cw（+0.35°）或 auto（仅在恰好一张非 center 胶带时按种子加扭矩）。多胶带与 center 胶带在 auto 下保持水平。",
  "demo.docsC.paperWhen":
    '适合带毛边棉纸质感、漫射光、轮廓投影与可选纸胶带的便笺、现场备忘或索引卡。内容默认水平不倾斜（tilt="none"），Tape 作为兄弟节点贴在裁剪面之外。需要利落直角边界时改用普通纸面卡片。',
  "demo.docsC.popBehDismiss":
    "外部监听：pointerdown（捕获）豁免面板、锚点以及仅通过 aria-controls 关联的 listbox；wheel 豁免 ctrlKey 捏合缩放与零增量；touchmove 与 resize 也会关闭。Escape 只关闭最顶层覆盖层；trapFocus=false 且无 body 滚动锁。",
  "demo.docsC.popBehFocusRestore":
    "焦点恢复在 open 或 render 变 false 的 effect 中执行——即 open 刚变 false 时——恢复到首次打开时的活动元素。若父组件在 open 仍为 true 时直接卸载 <Popover>，不会触发该恢复逻辑。",
  "demo.docsC.popBehHost":
    "Portal 优先级为 container ?? useOverlayMenuHost() ?? document.body。Modal 提供 OverlayMenuHost 让内部 Popover 挂进 Modal 面板；而直接在 Drawer（非 Modal）内的 Popover 默认 portal 到 document.body，除非传 container。定位通过 fixedStyleInContainer 适配受限宿主。",
  "demo.docsC.popBehScroll":
    "Popover 监听捕获阶段滚动以平滑重定位，仅当锚点脱离文档、尺寸为 0、超出 8px 视口边距或不再与裁剪祖先矩形相交时关闭。当 bodyRef 下方还有被遮住的正文时显示吸底渐隐提示。",
  "demo.docsC.popBehSizing":
    "默认尺寸：w-76（304px）宽、内联 maxWidth = vw - 16、内联 maxHeight = min(384, max(120, round(room - 8)))，外加 CSS max-h-[min(calc(100dvh-9rem),24rem)]。位于 [data-zj-bar] 内的锚点按整条栏底/顶定位。面板在布局 effect 计算位置前先 visibility:hidden，随后随 rAF 合并的滚动帧重定位。",
  "demo.docsC.popExMenuTitle": "锚定无标题菜单与可切换触发器",
  "demo.docsC.popExMenuWhy":
    "把 ref={anchorRef}、aria-expanded、aria-controls 与切换 onClick 连成一体。外部 pointerdown 忽略锚点点击，因此触发器自身开关状态不会与关闭逻辑打架。",
  "demo.docsC.popExTitleTitle": "带 role 的标题纸面设置弹层",
  "demo.docsC.popExTitleWhy":
    '传入 title 切换为不透明纸面并挂载 PanelHeader 关闭按钮，同时显式传入 role="dialog"（因 Popover 默认省略 ARIA role）。',
  "demo.docsC.popInherit":
    "PopoverProps 显式接收 id、role、style、className、onKeyDown 与 children，不继承 HTMLAttributes 或 ref。aria-labelledby 等其他 aria-* 请放在子元素上。",
  "demo.docsC.popMatFragNote":
    "/styles 的 MENU 在 GLASS_STRONG 上加 rounded-menu 与 p-1，适合文字密集的菜单；GLASS 则是较轻的 70% 玻璃皮肤，供无标题 Popover 使用。不要在 Popover 子内容里再叠一层圆角玻璃壳。",
  "demo.docsC.popMatGlass":
    "GLASS = glass-optics border border-glass-line bg-glass shadow-glass 加 backdrop 模糊/饱和。其 bg-glass 底色来自 --glass-bg（light 70% / dark 68% / black 76%），不是 78%；light/dark 下的 78% 是 --glass-line 细描边（black 下为 95%）。作为对比，GLASS_STRONG / MENU 的 bg-glass-strong 底色在各主题均为 92%。此处只搭配 rounded-menu（无 p-1），内边距由子内容负责。",
  "demo.docsC.popMatMenu":
    'MENU = cn(GLASS_STRONG, "rounded-menu p-1")：92% 强玻璃、glass-optics 静态折射、rounded-menu 圆角与 4px 内边距，适合菜单行。',
  "demo.docsC.popMatSummary":
    "无标题 Popover 作为浮动菜单铬件使用玻璃；传入 title 后切换为不透明纸面承载设置或表单。阅读型对话框应使用 Modal 纸面而非玻璃。",
  "demo.docsC.popMatTitled":
    "带标题面板使用 rounded-menu border border-line bg-surface paper-optics p-0 shadow-pop。吸底滚动渐隐提示从 from-surface 过渡而非 from-glass-strong。",
  "demo.docsC.popPropAlign":
    "未匹配锚点宽度且未宽幅钉住时相对锚点的交叉轴对齐；最终水平位置始终被限制在视口内缩 8px 的区间内。",
  "demo.docsC.popPropAnchorRef":
    "指向触发元素的 ref。外部点击关闭会忽略落在锚点内的按下事件以保证切换正常，定位测量也读取它的矩形。",
  "demo.docsC.popPropChildren":
    '放在 flex-1 overflow-y-auto 滚动层内的正文，内容形式不限；若自设 role="menu" 需自行保证子项符合 menuitem 语义。',
  "demo.docsC.popPropClassName": "合并到 fixed 面板的基础布局与宽度类之后（未匹配宽度且未宽幅钉住时默认宽 w-76）。",
  "demo.docsC.popPropContainer":
    "指定 portal 挂载宿主，优先级高于外层 Modal 的 overlayMenuHost 和 document.body。传原生 dialog 或顶层容器可共享层叠上下文。",
  "demo.docsC.popPropFocusOnOpen":
    "为 true 时若打开后焦点不在面板内，则移到首个可聚焦子元素（没有则聚焦面板本身）；默认 false 让焦点留在触发器上。",
  "demo.docsC.popPropId": "放在浮动面板 div 上的 id，供触发器用 aria-controls 引用并配合 aria-expanded={open}。",
  "demo.docsC.popPropMatchWidth":
    "把面板内联宽度设为锚点宽度的四舍五入值，适合下拉选择触发器；不影响高度上限与方位计算。",
  "demo.docsC.popPropOnClose":
    "在最顶层 Escape、外部指针/滚轮/触摸、窗口缩放或滚动使锚点离开可视区时触发，必须据此更新宿主 open。",
  "demo.docsC.popPropOnKeyDown":
    "挂在面板 div 上的 React keydown 回调，用于自行实现菜单上下方向键焦点移动（Popover 本身不带菜单键盘模型）。",
  "demo.docsC.popPropOpen":
    "受控展开状态，经 150ms useExitPresence 过渡：关闭期间立即置 inert 并禁止指针事件，挂载到动画结束，按材质播放玻璃或纸面进出动画。",
  "demo.docsC.popPropRole":
    '面板显式 ARIA role（如设置表单用 "dialog"），默认不设置——即使传了 title 也没有默认 role，请在触发器上配 aria-haspopup 与 aria-expanded。',
  "demo.docsC.popPropSide":
    '首选弹出方位："auto" 默认向下，下方空间不够且上方更宽裕时翻到上方（宽幅钉住面板有额外空间启发式）。',
  "demo.docsC.popPropStyle":
    "在计算出的 fixed 定位样式之后合并。调用方的 maxHeight 会与实测视口可用高度通过 CSS min() 取较小值，两个上限都保留。",
  "demo.docsC.popPropTitle":
    "吸顶标题内容经 PanelHeader 渲染（含关闭按钮，标签取 misc.close）。浮层材质切换为不透明纸面，进出过渡同步改为纸面进出动画。",
  "demo.docsC.popPropVariant":
    "选择无标题面板的玻璃质感；一旦传入 title 即被忽略，因为带标题的 Popover 固定用不透明纸面。",
  "demo.docsC.popVarGlass":
    '更轻的无标题玻璃：cn("rounded-menu", GLASS) 使用 bg-glass（--glass-bg：light 下为 --surface 的 70%，dark 下为 68%，black 下为 --surface-2 的 76%）并叠加 glass-optics——不带 p-1 内边距。需要 92% bg-glass-strong 强玻璃时请用默认 strong / MENU 变体。',
  "demo.docsC.popVarMatch":
    "将内联 width 设为锚点的整数像素宽度并跳过默认 w-76（304px）宽度类；此模式下忽略 align 偏移。",
  "demo.docsC.popVarStrong":
    "默认无标题表面：MENU 片段（GLASS_STRONG + rounded-menu p-1），92% 强光学玻璃加 glass-optics 折射，自带内边距。",
  "demo.docsC.popVarTitled":
    "从玻璃切换为不透明的 rounded-menu border-line bg-surface paper-optics p-0 shadow-pop，并在顶部渲染带关闭 X 的 PanelHeader。",
  "demo.docsC.popWhen":
    "依附锚点的菜单、筛选条或紧凑设置，需要点击外部关闭、不锁 Tab 也不锁页面滚动。模态决策用 Modal，选项列表用 Dropdown 或 Select。",
  "demo.docsC.rCardsBehPaperChips":
    'PaperCard 底部胶囊固定顺序为：PDF（强调胶囊）、HTML 与 DOI（描边胶囊，DOI 用等宽字）、Altmetric 链接（有 doi 时）以及 Tag size="xs" 话题标签。DOI 基址去掉 globals.doi_resolver 末尾斜杠并在非 http 开头时补 https://。外部链接固定 target="_blank" rel="noreferrer"，不随 results_on_new_tab 变化。',
  "demo.docsC.rCardsBehPaperMeta":
    "PaperCard 元信息行是单行可横滑的 META_ROW_SWIPE 条，依次显示 formatDate 日期、最多前 3 位作者（超出加本地化 et_al，无列表回退 author）、期刊卷期页与 comments。缩略图为 112px 方形（h-28 w-28）并包在 ThumbZoomButton 中。",
  "demo.docsC.rCardsBehProductMeta":
    "ProductCard 在 MetaLine 中按存在与否追加：price（font-semibold text-ink 加标签图标）、shipping（卡车图标）、source_country（地球图标）。缩略图用 h-28 w-28 ThumbZoomButton。结构克制——不内置购物车或历史价格组件。",
  "demo.docsC.rCardsBehSnippetFallbacks":
    '摘要回退因卡而异：DefaultCard 与 VideoCard 在 content_html 为空时回退显示 t("no_description")；PaperCard 与 ProductCard 仅在 content_html 非空时才渲染 Snippet。卡片本身已含外框（TextResultCard 用自然高度的 CARD_FLAT），直接渲染即可，不要再额外套一层卡片。',
  "demo.docsC.rCardsBehVideoIframe":
    "内嵌播放必须有 result.iframe_src 才会挂载 MediaEmbed；只在 result.url 填视频观看页地址时仍按普通链接卡片呈现，不开启预览。",
  "demo.docsC.rCardsBehVideoModes":
    "VideoCard 布局取决于是否有缩略图：无缩略图时用带 aria-pressed 的描边播放胶囊切换内联 MediaEmbed；有缩略图时右侧 w-40 aspect-video 缩略图链接在有 iframe_src 时叠深色播放圆盘。播放后缩略图替换为带独立关闭按钮的 TilePreviewOverlay 加 MediaEmbed。",
  "demo.docsC.rCardsInherit":
    "CardProps 定义在 cardParts.tsx 并以类型形式从 /results 再导出。这些卡片只从 @hezhijie0327/zjdesign/results 导出（不在主入口），CardProps 不含 className 或 ref。",
  "demo.docsC.rCardsMatChips":
    "CHIP_META_ACCENT 突出首选学术动作（PDF），次级链接用 CHIP_META_OUTLINE——轻量元信息芯片而非厚重印章。",
  "demo.docsC.rCardsMatFragNote":
    "均来自 /styles：META_ROW_SWIPE 让单行元信息可横滑且无滚动条；CHIP_META_ACCENT 与 CHIP_META_OUTLINE 同属 20px 高元信息胶囊；TILE_ACTION_DARK 是遮罩底色的媒体操作圆盘。RESULT_CARD 是 cardParts 内扩展 CARD_FLAT 的局部常量。",
  "demo.docsC.rCardsMatPlayDisc":
    "TILE_ACTION_DARK 是固定的画面上叠加深色圆盘（bg-scrim 衬底、白色图标、悬停转强调底色配 PRESS），用于视频缩略图播放钮，在明亮封面上也能看清。",
  "demo.docsC.rCardsMatSummary":
    "类别卡片共用 CARD_FLAT 平面结果壳并覆盖为 p-3、自然内容高度（无最小高度下限），切换类别时节奏一致；用琥珀强调或描边元信息胶囊区分文献外链与媒体播放圆盘。",
  "demo.docsC.rCardsMatSwipe": "META_ROW_SWIPE 让冗长作者/期刊列表单行横向触摸滑动，避免折行撑高元信息区。",
  "demo.docsC.rCardsPropAutoOpenMap":
    "CardProps 中为地图模板卡片预留的字段；PaperCard、VideoCard、ProductCard 与 DefaultCard 都忽略它。",
  "demo.docsC.rCardsPropEager":
    "VideoCard 用它控制缩略图立即加载（DefaultCard 也使用），但 PaperCard 与 ProductCard 不会把 eager 传给缩略图。",
  "demo.docsC.rCardsPropGlobals":
    "类型上要求完整 GlobalData，运行时主要读取 results_on_new_tab（链接打开方式）与 doi_resolver（PaperCard 的 DOI 链接基址）。",
  "demo.docsC.rCardsPropResult":
    "ResultItem 线路数据：PaperCard 读作者与期刊、DOI 字段；VideoCard 读时长、播放量、iframe_src 与缩略图；ProductCard 读价格、运费与来源国。",
  "demo.docsC.rCardsVarCardProps": "DefaultCard、PaperCard、VideoCard、ProductCard 原样共享 CardProps。",
  "demo.docsC.rCardsVarPaper": "PaperCard：作者/期刊元信息行、可选摘要、PDF/HTML/DOI/Altmetric 芯片与 #标签。",
  "demo.docsC.rCardsVarProduct": "ProductCard：元信息行带价格/运费/国家图标及可选摘要与缩略图。",
  "demo.docsC.rCardsVarVideo":
    "仅当 result.iframe_src 非空时 VideoCard 才支持内嵌 MediaEmbed 播放；否则渲染缩略图链接配播放圆盘或描边播放按钮。",
  "demo.docsC.rCardsWhen":
    "专用搜索类别卡片：学术论文用 PaperCard，可内嵌播放的视频用 VideoCard，商品用 ProductCard。三者共享 /results 的 CardProps 接口并自绘外框。",
  "demo.docsC.rFlowBehCardListKeys":
    "CardList 接收 entries、globals、selected、autoOpenMap（默认 false）、spaced（默认 true）与可选 renderItem。selected 比较 entry.index（全局下标）而非数组位置。默认 ResultCard 的 autoOpenMap 在 autoOpenMap 开启且为首个地图条目时为真，前 4 项 eager={true}。spaced={false} 去掉纵向间距。",
  "demo.docsC.rFlowBehEntriesOf":
    "entriesOf(results) 是纯函数，返回 { result, index } 数组；CardListEntry 类型未从 /results 导出，可用 ReturnType<typeof entriesOf> 推导。CardList 的 key 采用内容标识（url 或 title_text 加重复出现次数后缀）而非裸数组下标；renderItem 收到 (result, entry.index)，第二参为页面全局下标。",
  "demo.docsC.rFlowBehMixedCategories":
    "MixedFlow 把 STRIP_CATEGORIES 中的九类结果（images、stock images、videos、music、files、movies、packages、apps、products）折叠为横向条带，插在该类首个结果的位置；其余结果按原顺序渲染为 ResultRow，selected 比对 entry.index，前 4 项 eager={true}。",
  "demo.docsC.rFlowBehMixedSwitch":
    '每条类别条带是带 aria-label 的 section，含翻译标题（cat_<category> 键，缺省回退首字母大写）、结果数与 aria-pressed 按钮（初始 false）。点击在 Collection 的 variant "strip" 与 "grid" 间切换布局模式而非展开收起，条目保持挂载。',
  "demo.docsC.rFlowMatFragNote":
    "OUTLINE_PILL（来自 /styles）是带边框、悬停转强调色的胶囊动作，用于手动加载更多。CHIP_OUTLINE_SM 与 CHIP_OUTLINE_SM_IDLE 构成 MixedFlow 条带的最小 24px 高描边胶囊。",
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
    "按流式布局选型：MixedFlow 把图片视频等类别折成横条并保留普通结果顺序；CardList 渲染带全局下标的统一卡片列表；InfiniteScrollSentinel 放在列表末尾负责自动或手动翻页。",
  "demo.docsC.rRowBehCardProps":
    "接收 CardProps 的卡片会用 eager 控制缩略图立即加载，但 DefaultCard 忽略 autoOpenMap（仅支持地图的 ResultCard 与 CardList 读取它）。",
  "demo.docsC.rRowBehInlineProps":
    'ResultRow 外层类为 cn("rounded-card", selected && "bg-surface ring-1 ring-accent-strong") 并带 data-hotkey-index。不加内边距、未选中无边框，且刻意不做淡入位移，保证键盘切换即时响应。',
  "demo.docsC.rRowBehResultItemWire":
    "ResultItem 必填 9 个字段：template、url、title_html、title_text、content_html、content_text、category、priority（字符串）与 engines（string[]）。卡片按需读取 score、pretty_url、favicon、thumbnail、published_date、doi 及 pdf/html 链接。title_html 与 content_html 经 dangerouslySetInnerHTML 渲染，只应传入上游已消毒的线路 HTML。链接打开方式读取 globals.results_on_new_tab。",
  "demo.docsC.rRowBehTextCardShell":
    'DefaultCard 渲染的 TextResultCard 是 CARD_FLAT 上的自然高度 article（p-3、scroll-mt-32），result.priority === "low" 时换用 bg-surface-2 底色。内部依次为 PrettyUrl（pretty_url 为空时不渲染）、title_html 标题、MetaLine 与两行 Snippet（reserveSpace={false}、chipToggle，content_html 为空回退 t("no_description")）。有缩略图时文字列上限为 max-w-2xl。',
  "demo.docsC.rRowBehThumbAndEmbed":
    '当 result.iframe_src 或 result.audio_src 存在时，DefaultCard 底部渲染带 aria-expanded 的展开胶囊，展开内联 EmbedFrame 或 AudioPlayer。音频出错时切换为 role="alert" 提示，收起即停止播放。缩略图使用 ThumbZoomButton 支持点击放大。',
  "demo.docsC.rRowInherit":
    "ResultRow 参数是内联 { index, selected, children }，/results 未导出 ResultRowProps 别名。它渲染普通 div，无 role、aria-selected 或 ref，活动选中态需宿主另行向读屏播报。",
  "demo.docsC.rRowMatChip":
    "媒体展开芯片用 CHIP_META_OUTLINE（20px 档紧凑圆角描边元信息芯片），让内嵌播放/嵌入开关在视觉上从属于结果标题。",
  "demo.docsC.rRowMatFragNote":
    "CARD_FLAT（来自 /styles）是无阴影的 rounded-card、border-line、bg-surface 平面纸面，被 TextResultCard 的局部 RESULT_CARD 扩展；CHIP_META_OUTLINE 定义 20px 嵌入切换胶囊。",
  "demo.docsC.rRowMatSelected":
    "选中态用 bg-surface 上的 ring-1 ring-accent-strong——琥珀细环清晰且不改变布局、不动画 box-shadow。",
  "demo.docsC.rRowMatShell":
    "结果卡片基于平坦的 CARD_FLAT（带细边 bg-surface、无阴影），由 cardParts 的局部 RESULT_CARD 叠加内边距、悬停描边与 scroll-mt；外层选中环由 ResultRow 负责。",
  "demo.docsC.rRowMatSummary":
    "结果卡用细边 CARD_FLAT 框在平坦 bg-surface 纸面（低优先级为 bg-surface-2）上，不用玻璃；选中高亮是 ResultRow 画在外层包装上的圆环。",
  "demo.docsC.rRowPropChildren": "直接渲染在无框包装内的卡片内容，通常放一个自带外框的 DefaultCard 或专用卡片。",
  "demo.docsC.rRowPropIndex":
    "写入外层 div 的 data-hotkey-index 供快捷键导航定位。在 CardList 内应传页面全局 entry.index 而非局部下标。",
  "demo.docsC.rRowPropSelected":
    "为 true 时给圆角包装加 accent 细环与 bg-surface 底色。纯视觉标记，不自动设置 ARIA selected 属性。",
  "demo.docsC.rRowVarCard":
    "共享 CardProps { result, globals, autoOpenMap?, eager? }（DefaultCard 忽略 autoOpenMap）。",
  "demo.docsC.rRowVarEmbed": "卡片底部芯片以 aria-expanded 切换内嵌 iframe 或 AudioPlayer。",
  "demo.docsC.rRowVarSelected": "立即应用 bg-surface ring-1 ring-accent-strong（无淡入延迟）。",
  "demo.docsC.rRowVarWrapper": "只带 rounded-card、选中 ring 与 data-hotkey-index 的无框 div。",
  "demo.docsC.rRowWhen":
    "套在 DefaultCard 等已带外框卡片外的选中与快捷键定位层。ResultRow 本身不画卡片皮肤、只标选中环，不需要选中态时单独用 DefaultCard 即可。",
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
  "demo.docsC.relToolViews": "ToolCallRow 与 AI 工具调用视图适配器集合，包含 DirectAnswerCard 在画廊中的规范归属位置。",
  "demo.docsC.relToolViewsDirect": "工具调用结果行框架与视图适配器集合，也是组件画廊中 DirectAnswerCard 的规范归属页。",
  "demo.docsC.relUsageFooter": "面向 AI 会话表面的 Token 与运行用量汇总页脚。",
  "demo.docsC.relViewLayouts": "ResultsView 与整体搜索结果页布局切换器。",
  "demo.docsC.reportExStampTitle": "ReportPaper 定稿邮戳与排版根容器",
  "demo.docsC.reportExStampWhy":
    "使用 settled 配合原样输出的 YYYY-MM-DD stampDate 字符串、自定义邮戳文案、页脚按钮，并直接在内置 .zjs-prose 根容器里放纯排版段落。",
  "demo.docsC.rpBehProseRoot":
    "article 将 PAPER_CARD 与排版类（zjs-prose、p-5 sm:p-8）及 className 合并，是 0° 平直棉纸，不带毛边与胶带。封面 header 无条件渲染并带底部分隔细线。",
  "demo.docsC.rpBehStampDateFormats":
    "filingDateOf 的归一化规则：undefined、null 或纯空白字符串返回 null（不盖邮戳）；字符串去首尾空格后原样返回（推荐 YYYY-MM-DD，不解析也不重排格式）；数字按 new Date(stampDate) 取本地时区年月日补零为 YYYY-MM-DD（非 UTC toISOString，非法日期返回 null）。跨时区 SSR 推荐传 YYYY-MM-DD 字符串保证输出一致。",
  "demo.docsC.rpBehStampGate":
    '邮戳仅在 settled && date !== null 时显示，因此流式草稿阶段即使传了 stampDate 也不盖章。渲染 112px 琥珀色 Postmark，文案取 stampLabel ?? t("ai_report_stamp_label")，decorative={false} 供读屏读取，盖章动画受 useMotionAllowed() 控制。',
  "demo.docsC.rpInherit":
    "/ai 导出的 ReportPaperProps 声明 10 个属性，不展开 HTMLAttributes，也不收 ref 或 id；DocumentView 把分节锚点 id 放在内部 section 上。",
  "demo.docsC.rpPropChildren":
    "封面 header 之后渲染的正文内容。article 本身已带 zjs-prose 与 zjs-answer-body，直接传标题、段落与列表即可，不要再额外包一层 prose 卡片。",
  "demo.docsC.rpPropClassName":
    "在 PAPER_CARD 与排版内边距类之后合并到 article 上，可用 Tailwind 内边距类覆盖默认的 p-5 sm:p-8。",
  "demo.docsC.rpPropEyebrow": "文档 H1 上方可选的 EYEBROW 眉题标签（等宽、大写、宽字距）。",
  "demo.docsC.rpPropFooter":
    "底部页脚行左侧的可选操作区，与邮戳分列两端；footer 非空或显示邮戳时底部 footer 元素都会渲染。",
  "demo.docsC.rpPropMetaLine":
    "副标题下方包装在 mt-3 font-mono text-xs text-ink-3 容器里的可选元信息节点（编号、日期、运行信息）。",
  "demo.docsC.rpPropSettled":
    "默认 false。控制归档邮戳是否显示（必须 settled === true 且 stampDate 解析结果非 null 才显示）。",
  "demo.docsC.rpPropStampDate":
    "接受原样返回的 YYYY-MM-DD 字符串（settled 且非空时显示）、按本地时区格式化的毫秒时间戳数字，或返回 null 的 null/空白值（不盖邮戳），详见 filingDateOf 规则。",
  "demo.docsC.rpPropStampLabel": '传给 Postmark 的文字；显示邮戳且省略此项时默认用包内 t("ai_report_stamp_label")。',
  "demo.docsC.rpPropSubtitle": "封面头部 H1 下方的可选副标题，头部底部带分隔细线。",
  "demo.docsC.rpPropTitle": "文章顶部 <header> 内的封面 H1 标题（字号 var(--prose-h1-size)）。",
  "demo.docsC.sbBehBusyBeatsDisabled":
    "busy 先于 disabled 与 split 判断，且 busy 态 Stop 按钮没有接收 disabled 属性。因此 busy={true} 时即使传了 disabled={true} 停止钮仍可点击，保证流式生成可中止；若特定状态必须禁停，请在 onStop 内拦截。",
  "demo.docsC.sbBehChevronEnabledWhenDisabled":
    "非 busy 且 disabled={true} 时，主发送段会禁用并变灰，但箭头段没有接收 disabled 属性，仍能打开发送键菜单并选择选项。写交互测试时请考虑这一点，必要时在菜单回调里自行拦截。",
  "demo.docsC.sbBehNoKeyHandling":
    "SendButton 自身没有用于发送的键盘 onKeyDown 监听：Enter / Shift+Enter / Cmd+Ctrl+Enter 的发送行为由宿主编辑器 onKeyDown（或包内 Composer）实现，正如示例中演示的带 isComposing 输入法保护的判断。SendButton 只处理分段按钮的鼠标点击与菜单选择。",
  "demo.docsC.sbBehSendKeyControlled":
    'SendKeyBehavior 取值为 "enter-send"、"shift-enter-send" 或 "mod-enter-send"。当前选中项取受控 sendKey ?? 内部状态。在菜单中选择一项总会关闭菜单、更新内部状态、写入 localStorage 并调用 onSendKeyChange?.(next)。sendKey 只控制菜单勾选态，不改变 SendButton 点击时的行为。',
  "demo.docsC.sbBehSendKeyStorage":
    '非受控初值在挂载时读取一次 localStorage[sendKeyStorageKey]：使用默认键名时还兼容旧键 "zjs.send-key"，都无效则回退 "enter-send"（存储异常会被捕获）。选择菜单项总会写入 localStorage，受控模式下也会写。默认键名为 "zj.chat.send-key"（常量 SEND_KEY_STORAGE 未从 /chat 导出）。同页多个实例应各传独立键名以免互相覆盖偏好。',
  "demo.docsC.sbBehStampsAndStopTone":
    '启用态分裂胶囊用琥珀墨章样式（bg-accent-strong、text-accent-contrast 与悬停阴影），禁用态用 bg-surface-2 配内描边且无阴影。busy 停止按钮在 stopTone="ink"（默认）时用 SEND_BTN_STOP（深墨实心），stopTone="danger" 时用 bg-danger text-on-danger。非 split 模式渲染 IconButton variant="primary"。',
  "demo.docsC.sbBehThreeBranches":
    "SendButton 按优先级分三支：busy 为真时渲染带实心方块小图标的圆形深墨（或危险红）停止按钮（调 onStop）；split={false} 渲染圆形主色发送 IconButton（调 onSend）；默认 split 渲染 36px 胶囊，含主发送段与打开顶部 ChatMenu 的箭头段（三个单选项）。",
  "demo.docsC.sentBehAutoObserve":
    'InfiniteScrollSentinel 用 useInView({ rootMargin: "320px", once: false }) 观察，当 inView、hasMore 为真且无 loading、error 时在 effect 中触发 onNext。只要哨兵停留在 320px 预加载边距内，loading 从 true 变为 false 就会继续拉下一页，直到滚出边距或 hasMore 为假。空闲态同时保留手动加载按钮。',
  "demo.docsC.sentBehPrecedence":
    '精确状态优先级（先匹配先生效）：1) !hasMore -> 带 <Divider label={t("infinite.end")} /> 的 role="status"——即使 loading 或 error 同时为 true 也优先！；2) error -> role="alert" 错误文字加重试按钮；3) loading -> 带 Spinner 和文案的 role="status"；4) 空闲 -> OUTLINE_PILL 手动加载按钮调用 onNext。',
  "demo.docsC.sentBehWrapperStable":
    "外层容器（aria-busy={loading && hasMore}，mt-4）跨所有状态保持挂载，观察目标不失效。环境缺少 IntersectionObserver（如 SSR）时 useInView 回退为 inView = true。",
  "demo.docsC.sentInherit":
    "InfiniteScrollSentinel 使用内联 { onNext, error, loading, hasMore? }，无导出的 Props 别名、className 或 ref；外层 mt-4 容器在各状态间保持挂载。",
  "demo.docsC.sentPropError":
    '为 true 时渲染带重试描边按钮的 role="alert" 错误行（点击调 onNext）；error 为真期间交叉观察自动加载暂停，直到错误清除。',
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
    '引擎面板经 Collapse animateOnMount 展开为一至两列网格：失败的 unresponsive_engines 元组按原顺序排在最前（警告图标加原因），随后 timings 按耗时降序排列，显示 round1(time) 与 Meter（max 取 data.max_response_time || 1）。点击引擎名调用 open("/stats?engine=" + encodeURIComponent(name), t("engine_stats"))；open 默认是空函数，需宿主接入才会弹出统计。',
  "demo.docsC.sideBehExportClick":
    "结果面板提供复制搜索 URL 按钮（无 searchUrl 时禁用）与导出链接（需 searchUrl 且 globals.search_formats 非空），按 rss、json、csv、xml 优先级再排其余格式，并固定附带 MD 导出胶囊与调用 window.print() 的打印按钮。普通点击拦截默认行为，在客户端执行 downloadResults 并弹 toast；按住修饰键（meta/ctrl/shift/alt）点击则直接跳转服务端导出地址。",
  "demo.docsC.sideBehInitialOpenPanel":
    'DebugPanels 初始 openPanel 状态（"engines" | "results" | null）：仅当 hasEnginesPanel && results.length === 0（hasEnginesPanel = unresponsive_engines.length > 0 || timings.length > 0）时初始为 "engines"，否则为 null——只在挂载时计算一次。同一时间最多打开一个面板；点击当前已打开的开关会把它收回 null。',
  "demo.docsC.sideBehMetaLabels":
    '顶部元信息行横向滚动且隐藏滚动条。results 开关始终存在（带 aria-expanded，计数取 results.length，应传合并后的结果数组）。engines 开关仅在 hasEnginesPanel 为真时渲染：当结果为空或 max_response_time 为假值（含 0）时标签为 t("engines_messages")，否则显示 t("took") 加一位小数耗时。可选 actions 排在开关之后。',
  "demo.docsC.sideBehPostUrlBox":
    'Sidebar 仅在 data.globals.method === "POST" 时渲染 POST 链接框：默认收起的 Box（标题 t("search_url")），内含 CopyValueRow 与显示 shareUrl ?? "" 的 dir="ltr" pre（未传 shareUrl 时为空白，需显式传入）。GET 请求不显示此框，GET 链接复制与导出在 DebugPanels 中。',
  "demo.docsC.sideBehPropContrast":
    "Sidebar 与 DebugPanels 的链接属性名不同：Sidebar 用 shareUrl（onSearch 必填，无 searchUrl），DebugPanels 用 searchUrl（results 必填，无 shareUrl 和 onSearch）。DebugPanels 的 open 是打开覆盖层的回调 (url, title) => void，默认空函数而非布尔值；需要引擎统计弹窗时由宿主传入该回调。",
  "demo.docsC.sideBehSearchPageRequired":
    'SearchPageData 除 pending 外全部必填：globals 为完整 GlobalData，unresponsive_engines 为 ["引擎", "原因"] 元组数组，timings 为 { name, time } 数组，corrections 与 suggestions 为 { q, title } 数组。结果与信息框中的 HTML 字符串视为受信线路 HTML。',
  "demo.docsC.sideBehSidebarBody":
    'Sidebar 渲染 <aside className="flex flex-col gap-3">：当 data.infoboxes.length > 0 时，<section aria-label={t("info")}> 为每个信息框渲染 <Infobox ... sourceKey = infobox:<index> />。每个 Infobox 自带 PAPER_CARD 外壳。',
  "demo.docsC.sideMatCardFlat":
    'CARD_FLAT = "rounded-card border border-line bg-surface" 用于 Sidebar 本地 Box 区块及 DebugPanels 展开面板容器（px-4 py-3）。',
  "demo.docsC.sideMatFragNote":
    "调试与侧栏面板组合 /styles 样式片段：CARD_FLAT 平面卡框、META_TOGGLE 折叠行、ICON_TILE_SOFT 琥珀浅底圆图标底、META 等宽标签、PILL 中性胶囊与 SCROLLBAR_NONE 横向滚动条。",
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
    "Sidebar 用于结果侧栏，渲染 Infobox 信息卡与 POST 链接折叠框；DebugPanels 放在结果上方元信息条，展示引擎耗时诊断、复制链接、格式导出与打印。两者都消费 SearchPageData。",
  "demo.docsC.signBehGateFocus":
    "不传 onClose 时初始焦点在 dialog 面板（无 X）；传入 onClose 时焦点落在带 data-dialog-close 的 X 上。两种模式都锁定 Tab、通过 Modal 锁定 body 滚动，并在关闭时恢复先前焦点。",
  "demo.docsC.signBehPasswordBusy":
    "提交时若 busy 为真直接忽略；否则置 busy=true，执行 Promise.resolve(onSubmit(username, password)).finally(() => setBusy(false))。提交期间只有提交按钮禁用，输入框仍可编辑。onSubmit 不要同步抛错（在 Promise.resolve 之前抛出会让 busy 卡在 true），并应在内部处理 Promise 拒绝以避免未处理的 rejection。",
  "demo.docsC.signBehPasswordFields":
    "字段标签通过 useId 关联，原生 required 在 onSubmit 前校验，密码框按 invalid={Boolean(failedLabel)} 设置 aria-invalid 与危险色边框/焦点环。Enter 触发原生隐式表单提交；宿主根据认证结果设置 failedLabel，并在成功时翻转 open。",
  "demo.docsC.signBehPasswordProps":
    "PasswordSignInDialog 去掉 ctaHref 与 ctaLabel，改为必填 usernameLabel、passwordLabel、submitLabel 与 onSubmit（连同 open、brand、title 共 7 个必填项）。description、failedLabel、requiredLabel、onClose、closeLabel、className 与 SignInDialog 共享。",
  "demo.docsC.signBehPasswordState":
    "username、password 与 busy 保存在 Modal 之上的 useState 中。Modal 关闭只卸载内部 DOM，因此除非宿主条件卸载或换 key，重开后已输入内容仍保留；失败或成功都不会自动清空。",
  "demo.docsC.signExPassTitle": "宿主管理错误提示与异步提交的密码登录",
  "demo.docsC.signExPassWhy":
    "演示返回 Promise 的异步 onSubmit（避免同步抛错使 busy 必在 finally 复位）、failedLabel 驱动密码框 aria-invalid，以及成功后用 setOpen(false) 关闭。",
  "demo.docsC.signInherit":
    '两个登录组件的 Props 均为封闭接口，不展开 HTMLAttributes 也不收 ref。PasswordSignInDialog 的输入框固定为 type="text" autoComplete="username" 与 type="password" autoComplete="current-password"。',
  "demo.docsC.signMatBrand":
    'BRAND_DOT = "ms-[0.14em] inline-block size-[0.25em] rounded-full bg-brand-period"——由品牌色令牌驱动、随字号 em 缩放的金色圆点。',
  "demo.docsC.signMatCta":
    "SignInDialog 主按钮通过局部 SIGN_IN_BUTTON 类串（非 fragments.ts 导出常量）在锚点上应用 BTN_PRIMARY 质感：ink-stamp 高光、bg-accent-strong、text-accent-contrast 与 PRESS。按压反馈纯 CSS 实现，不带 JS 指针高光。",
  "demo.docsC.signMatField":
    "账密输入框采用 INPUT 的 field-optics 凹槽样式并复用统一的聚焦与 invalid 状态样式，使焦点环和错误环与全站表单一致。",
  "demo.docsC.signMatFragNote":
    "BRAND_DOT（em 缩放琥珀句点）与 BTN_PRIMARY（带抬升与按压阻尼的琥珀墨章胶囊）均从 /styles 导出，在 SignInNote 内组合；SIGN_IN_BUTTON 是组件文件内的局部类串，非独立导出项。",
  "demo.docsC.signMatSummary":
    "两种登录框都落在 Modal 带 paper-optics 的不透明 bg-paper MODAL_PANEL 上，顶部配品牌色句点与琥珀墨章主按钮，正文部分保持纸面不用玻璃。",
  "demo.docsC.signPropBrand":
    "半粗衬线 text-xl 的产品字标文字，组件会在其后自动追加 BRAND_DOT 金色句点，因此传入字符串不要自带末尾句号。",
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
    "SignInDialog 渲染全宽琥珀墨章链接胶囊（BareLink 指向 ctaHref，文字取 ctaLabel），点击走宿主 SSO 跳转而非表单提交。",
  "demo.docsC.signWhen":
    "共用居中纸面 SignInNote 外壳的登录门禁：SSO 链接用 SignInDialog，账密表单用 PasswordSignInDialog。open 由宿主认证状态控制，组件本身不发网络请求。",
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
    "StatusRowProps 为封闭的 4 属性接口（label、tone、text、children），不透传 className、ref、id 或 HTMLAttributes。边框、分割线或间距请通过外层容器添加。",
  "demo.docsC.statusMatCompact":
    "STATUS_CHIP = inline-flex h-6 shrink-0 items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 font-mono text-chip text-ink-2——11px 等宽紧凑读数胶囊。",
  "demo.docsC.statusMatFragNote":
    "PANEL_ROW（min-h-11 左标签右控件行）用于设置行；STATUS_CHIP 是 StatusChip 内的 24px 等宽胶囊，PANEL_STATE_CHIP 是其 32px 高的兄弟款。三者均从 /styles 导出。",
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
    "在设置、设备或监控面板中用 StatusRow 排布左侧标签、StatusChip 与可选尾部动作；需要紧凑的行内状态点时单独使用 StatusChip。StatusRow 负责行容器排版，StatusChip 负责状态胶囊本身。",
  "demo.docsC.tapeBehAriaSkin":
    'Tape 始终带 aria-hidden="true"，且 TAPE 含 pointer-events-none，既不拦截下方内容的点击，也不进入无障碍树。',
  "demo.docsC.tapeBehHashBits":
    "seedHash 采用无符号 32 位累加的 djb2 哈希（>>> 0），tapePhysics 使用逻辑右移 >>>，避免负数 int32 哈希符号扩展。纯函数计算，SSR 安全。",
  "demo.docsC.tapeBehPaperSheetSibling":
    "在 PaperSheet 内 Tape 作为兄弟节点挂在毛边裁剪的 .paper-note 面之外，因此裁剪多边形永远不会切掉伸出的胶带两端。",
  "demo.docsC.tapeBehParentClearance":
    "由于 top 为负值（-6..-9px）且 absolute z-10 定位，请放在 relative 父容器内并在上方标题/边框留出约 1rem 净空。避免紧贴胶带外层加 overflow-hidden，否则悬出边缘会被切掉。",
  "demo.docsC.tapeBehPhysicsNumbers":
    "tapePhysics 由哈希 h 推导姿态：top 偏移 -(6 + (h % 4)) 得 -6 至 -9px，旋转角 (h % 2 === 0 ? 1 : -1) * (4 + ((h >>> 4) % 4)) 得 ±4° 至 ±7°（不为 0°），侧边内缩 24 + ((h >>> 2) % 5) * 4 得 24 至 40px（步进 4px）。",
  "demo.docsC.tapeExCornersTitle": "显式 start、center 与 end 角位",
  "demo.docsC.tapeExCornersWhy":
    "用固定种子展示三种定位方式，并在每格顶部留出内边距，让 -6..-9px 的悬出部分不碰到周围卡片。",
  "demo.docsC.tapeExSeedTitle": "省略 corner 时由种子决定方向",
  "demo.docsC.tapeExSeedWhy":
    "用两个不同内容种子展示省略 corner 时的确定性差异——换种子会同时改变所属边奇偶与旋转角度。",
  "demo.docsC.tapeInherit":
    'Tape 固定渲染 span aria-hidden="true"，类名为 cn(TAPE, className) 并带 style，不接收 children、HTMLAttributes 或 ref。',
  "demo.docsC.tapeMatFragNote":
    "Tape 内部已应用 /styles 的 TAPE（paper-tape 纸纤维质感、pointer-events-none、absolute z-10、h-6 与 80% accent-soft 底色）。用 className 调整宽度或偏移即可，不要重复叠加 TAPE。",
  "demo.docsC.tapeMatFragment":
    'TAPE = "paper-tape pointer-events-none absolute z-10 h-6 bg-accent-soft/80"：24px 高、10 层级、鼠标事件穿透、琥珀浅底半透明基色。',
  "demo.docsC.tapeMatLayer":
    "胶带设 pointer-events-none 与 z-10，使点击穿透到下方内容，同时贴在纸面纤维之上、对话框铬件之下。绝对定位相对最近的定位祖先解析。",
  "demo.docsC.tapeMatSkin":
    "paper.css 的 .paper-tape 用 accent 与纸面令牌画 100° 纤维渐变，以 clip-path: var(--tape-end-clip) 裁出锯齿两端，并配柔和接触阴影与 1px 背景模糊。",
  "demo.docsC.tapeMatSummary":
    "实体纤维纸胶带悬于棉纸之上，以半透明琥珀混色与柔和接触阴影呈现——是有质感的光学胶面而非纯色矩形。",
  "demo.docsC.tapePropClassName":
    "经 cn() 合并到 TAPE 上。请始终带上宽度类（如 w-20、w-24），因为 TAPE 只定义 h-6 高度不带宽度（PaperSheet 默认补 w-28）。",
  "demo.docsC.tapePropCorner": '可选位置选择 "start" | "end" | "center"。省略时按种子哈希奇偶确定性选择 start 或 end。',
  "demo.docsC.tapePropSeed":
    "用 djb2 seedHash 哈希成无符号 32 位整数的字符串。在 TapeProps 中类型可选，但实际要让 tapePhysics 定位就必须传；在 PaperTapeProps（PaperSheet）中 seed 为必填。",
  "demo.docsC.tapeVarCenter":
    '顶部居中附近：left = calc(50% + drift)，drift 取自 {-12, -6, 0, 6, 12}px，transform 为 translateX(-50%) rotate(deg)。PaperSheet 上 center 胶带在 tilt="auto" 下保持水平。',
  "demo.docsC.tapeVarNoSeed":
    "不传 seed 时没有兜底物理姿态：inline style 为 undefined，top/inset/rotate 及 corner 均不生效。需自行用 className 定位，或直接传 seed（推荐）。",
  "demo.docsC.tapeVarSeedSide":
    "省略 corner 时边与旋转正负号由哈希奇偶 h % 2 决定（偶哈希配 start 正角，奇哈希配 end 负角）。建议用稳定内容标识而非列表下标作 seed 以保证 SSR 一致。",
  "demo.docsC.tapeVarSide":
    "显式 corner 只固定粘贴边：start 设 insetInlineStart，end 设 insetInlineEnd（边距取 24/28/32/36/40px）。旋转正负号仍只由种子哈希奇偶 h % 2 决定——显式 start 也可能是负角、显式 end 也可能是正角。边与方向的联动（偶哈希配 start 正角、奇哈希配 end 负角）只在省略 corner 时成立。",
  "demo.docsC.tapeWhen":
    "用种子确定物理姿态的半透明琥珀美纹纸胶带，作为固定纸页、相框或档案角的纯装饰细节。不承担交互功能，也不是真实功能卡扣。",
  "demo.docsC.timeBehCommitClose":
    '两列均为 List loop 滚轮。点击小时行同步提交 formatTime(h, parsed ? minute : 0)（已解析出分钟则保留）并保持 Popover 打开；滚轮滚动或方向键步进小时同样只更新数值、不收起面板。分钟列中 detail.source === "click" 提交 formatTime(parsed ? hour : 0, m) 并关闭 Popover，而 "scroll"（滚动吸附落定）与 "keyboard" 来源只提交数值并保持面板打开（iOS 滚轮交互）。',
  "demo.docsC.timeBehFieldTrigger":
    '触发器为 Button variant="field"（type="button"、font-mono、带 aria-expanded 与 aria-haspopup="dialog"），配 INPUT 凹槽质感（h-10）。弹出层为 align="start"、w-56 p-3 的强玻璃 Popover，开启 focusOnOpen。内部 div[role="dialog"]（带 aria-label）内先是一行 grid-cols-2 表头（mb-1 text-xs text-ink-3，显示本地化小时/分钟标签），下方 grid-cols-2 items-start gap-2 网格放两列 List loop card={false} 滚轮。',
  "demo.docsC.timeBehInitialScroll":
    "每次打开 Popover 时两列 List loop 各自重新挂载，并在绘制前的 useLayoutEffect 里直接写 scroller.scrollTop = (N + selectedIdx - padRows) * 40 居中选中项（中间副本槽位；默认 5 可见行时 padRows = 2）。彻底删除 attachPanel ref 回调与 scrollIntoView，因此两列互不抢占滚动也不带动外层页面——09:30 打开时 09 与 30 精确落在同一水平选中带上。",
  "demo.docsC.timeBehKeyboard":
    '每个 loop listbox 使用 roving tabindex（选中项为 0，其余为 -1）；只有中间副本按钮带 role="option"，两侧克隆行是 aria-hidden 的普通 div。ArrowDown/ArrowUp 按项数取模环绕并跳过禁用项，Home/End 跳到首/尾可用项；四键均 preventDefault，以 detail.source === "keyboard" 立即提交新值，用 anime.js 弹簧把 scrollTop 滚到最近匹配槽位，并对该中间副本按钮执行 preventScroll 聚焦。分钟键盘步进不收起面板。Enter/Space 触发原生点击；Escape 原样冒泡给覆盖层栈关闭 Popover。',
  "demo.docsC.timeBehOffStepMinute":
    "分钟列表基础项为小于 60 的 step 倍数。若当前值可解析且分钟不在列表里，会把该精确分钟插入并按数值排序而不取整（ListItem 的 id 为 String(m)，title 为补零 mm）。例如 minuteStep 5、值 09:07 时列表含 07 且选中 Minute 07。",
  "demo.docsC.timeBehParseDisplay":
    '触发器可见文字为原始 current || label——不会把未补零输入重新格式化（"9:05" 原样显示 "9:05"，颜色 text-ink）。两列分别接收来自 parseTime 的 value=String(hour) 与 value=String(minute)（无法解析时回退为 0），由 LoopList 按 ListItem 的 id 匹配选中项。选中标识是一条共享居中色带（rounded-field bg-accent-soft/80、上下 border-accent/20 描边），选中行文字为 text-accent font-semibold——不再使用逐行实色琥珀胶囊。',
  "demo.docsC.timeExOffStepTitle": "非步长分钟保留与非受控默认值",
  "demo.docsC.timeExOffStepWhy":
    '展示 value="09:07" 配 minuteStep={5}（打开可见 07 被追加并选中），旁边并排一个 quarter-hour 步长的非受控 defaultValue。',
  "demo.docsC.timeInherit":
    "TimePickerProps 不透传 HTMLAttributes 或 ref（无 name、form、required、id、onBlur，触发按钮 id 来自内部 useId）。需要原生表单序列化时请同步到隐藏 input。",
  "demo.docsC.timeMatField":
    '触发器用 Button variant="field"，即 INPUT 的 field-optics 凹槽边框与 bg-surface 加焦点环与 h-10 高度，TimePicker 另加 font-mono 让数字对齐。',
  "demo.docsC.timeMatFragNote":
    'SCROLLBAR_NONE（来自 /styles）现在由 List loop（LoopList）应用到时分两列原生滚动容器上，不再由 TimePicker.tsx 直接引入；同来自 /styles 的 INPUT 与 MENU 仍分别经 Button variant="field" 与 Popover variant="strong" 组合生效。',
  "demo.docsC.timeMatMenu":
    '无标题 Popover variant="strong" 组合 MENU（GLASS_STRONG rounded-menu p-1）——glass-optics 强玻璃；TimePicker 再加 w-56 p-3 容纳双列 loop 滚轮主体。',
  "demo.docsC.timeMatScrollbars":
    'SCROLLBAR_NONE = "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden" 隐藏两个 200px（5 行 × 40px）loop listbox 的滚动条外观，同时保留原生滚轮/触摸滚动、overscroll-behavior contain 与 touch-action pan-y。',
  "demo.docsC.timeMatSummary":
    "把内凹 field-optics 字段触发器与浮动强玻璃 Popover 组合，内部是两列干净的纸、墨、琥珀 loop 滚轮，每列一条扁平 accent-soft 居中选择带——绝无金属圆筒拟物或 3D 阴影效果，遵循输入用凹槽纸面、临时浮层用玻璃的规则。",
  "demo.docsC.timePropClassName":
    '合并到外层包装 <span className={cn("relative inline-flex w-full", className)}>——w-40 或 max-w-xs 等宽度类可干净覆盖默认 w-full。',
  "demo.docsC.timePropDefaultValue":
    "非受控初始值仅在挂载时读取一次（默认空串），之后修改被忽略；需要随外部状态响应重置请改用受控 value。",
  "demo.docsC.timePropDisabled":
    "只传给触发 Button 的 disabled 属性（默认 undefined 即可用）。禁用后无法打开；它本身不是原生带表单值的 input。",
  "demo.docsC.timePropLabel":
    '必填无障碍标签，用于触发 Button 的 aria-label、值为空时的可见占位文本以及内部 role=dialog 的 aria-label。两列 listbox 标签与选项 aria-label 前缀（如 "Hour 05"、"Minute 30"）由每列 List loop 的 label 属性传入包内 i18n 文案 t("timepicker.hour") / t("timepicker.minute")。',
  "demo.docsC.timePropMinuteStep":
    "minuteStep 经 floor(raw ?? 1) 归一化，非有限值或小于 1 取 1，上限 60。列表项按 i * step < 60 生成（例如步长 7 得到 0、7 直到 56，步长 60 只生成 00 分）。",
  "demo.docsC.timePropOnValueChange":
    "在小时或分钟每次提交时发出补零后的 HH:MM（formatTime）——包括点击行、滚动吸附落定（90ms 防抖加 anime.js 弹簧完成后，每列滚轮按上次提交去重）以及 ArrowUp/ArrowDown/Home/End 步进。受控与非受控模式都会触发（仅当 value === undefined 时内部状态才同步更新）。",
  "demo.docsC.timePropValue":
    '受控 24 小时字符串。解析器 trim 后按 /^\\d{1,2}:\\d{2}$/ 校验小时 0–23、分钟 0–59（"9:05" 可解析，"09:5" 和 "24:00" 不可）。',
  "demo.docsC.timeVarControlled":
    '当 value !== undefined 时为受控模式：绕过内部 inner 状态，通过 onValueChange(next) 发出新 HH:MM 字符串。传 value="" 表示受控空值。',
  "demo.docsC.timeVarLabelDisabled":
    "label 必填，用于触发器 aria-label（空值时作为浅灰占位文字显示）与内部 role=dialog 的 aria-label；两列 loop 滚轮则由本地化小时/分钟文案作 listbox 标签。disabled 禁用触发按钮。",
  "demo.docsC.timeVarStep":
    "分钟滚轮粒度：默认 1（每分钟）；5/10/15/30 适合整刻间隔。不在步长上的当前分钟会被追加保留，绝不四舍五入。",
  "demo.docsC.timeVarUncontrolled":
    '省略 value 并传 defaultValue：内部状态在挂载时以 defaultValue ?? "" 初始化一次，点击、滚动吸附或键盘步进提交时自行更新并同时发出 onValueChange。',
  "demo.docsC.timeWhen":
    '表单或排期筛选里选 24 小时制 HH:MM，iOS 风格的双列无限循环滚轮（小时与分钟两列 List loop，共享 accent-soft 居中选择带与 anime.js 弹簧吸附）比手输或普通长列表更顺手。用 field Button 加 Popover 而非原生 input type="time"，不会按 name 提交表单值。',
  "demo.docsC.toastBehLifetimes":
    '计时从入队开始："ok" 与 "accent" 为 3000ms，"danger" 与 "warning" 均为 6000ms。到期后标记 leaving（播放玻璃退出动画并置 inert），再过 150ms 移除，总计约 3.15s 或 6.15s。悬停不会暂停计时。',
  "demo.docsC.toastBehQueueCap":
    "队列硬上限为 4 条：每次入队先执行 toasts.slice(-3) 再追加。超出上限会把最旧项直接从数组裁掉，不播退出动画。相同文本不去重——每次调用都会分配新的递增 id。",
  "demo.docsC.toastBehRolesAndText":
    '每张 Toast 卡片都是 role="status"（礼貌播报），包括 danger，刻意区别于 Alert 的 assertive 播报。卡片不可交互、无点击关闭也不恢复指针事件。全局只挂一个 Toaster，多挂会让每条通知在屏幕上重复显示。',
  "demo.docsC.toastBehSignature":
    '精确签名：toast(text: string, tone: "accent" | "ok" | "warning" | "danger" = "ok"): void。只有两个位置参数——无 options 对象、无自定义时长、正文按纯文本渲染（不支持 HTML/JSX）。返回 void（不返回 id 或关闭句柄），也没有导出的手动关闭 API。',
  "demo.docsC.toastBehSsr":
    "纯浏览器总线：toast() 与关闭调度都调用 window.setTimeout。在 SSR（Node 渲染）期间调用 toast() 会因访问 window 抛错——只能在客户端事件处理器或 effect 中触发。",
  "demo.docsC.toastBehToasterShell":
    "Toaster 通过 useSyncExternalStore 订阅模块存储，队列为空返回 null。不用 portal 而是在挂载位置原地渲染 pointer-events-none 的 fixed 底部居中堆叠容器，层级 z-110（高于 Modal 的 z-100 与 Drawer 的 z-60）。",
  "demo.docsC.toastExTonesTitle": "四种 Toast 色调与时长提示",
  "demo.docsC.toastExTonesWhy":
    '利用 Playground 已全局挂载的单个 <Toaster />，分别触发默认 "ok"（省略第二参数）以及显式 "accent"、"warning"（6s）和 "danger"（6s）。',
  "demo.docsC.toastMatDisc":
    "左侧状态图标放在 28px（size-7）不透明浅色圆盘里，浅底色配饱和文字色（ok、accent、warning、danger），在玻璃卡片上提供直观的状态识别。",
  "demo.docsC.toastMatFixed":
    "堆叠容器底部留出 4.25rem 加安全区高度以避开移动端底栏；px-4 外边距配合 max-w-md 卡片与 break-words 换行，保证 320px 窄屏不横向溢出。",
  "demo.docsC.toastMatFragNote":
    'GLASS_STRONG（来自 /styles）为 Toast 提供 92% 强玻璃底与模糊。请通过 toast() 总线触发通知而非手拼 GLASS_STRONG 卡片，以保留统一队列上限、计时器与 role="status" 播报。',
  "demo.docsC.toastMatGlass":
    "Toast 卡片采用 GLASS_STRONG（92% 强玻璃底色、光学折射、模糊与玻璃投影），叠加 rounded-menu 圆角与紧凑内边距，入场从轻微纵向偏移播放 animate-glass-in。",
  "demo.docsC.toastMatSummary":
    "Toast 是短暂浮在页面和覆盖层上方的铬件，因此用强玻璃光学配浅色状态圆盘，区别于不透明纸面对话框和浅实色底的内联 Alert。",
  "demo.docsC.toastVarAccent":
    '"accent"：Info 图标配琥珀 accent-soft 圆盘；与 "ok" 共享 3000ms（OK_MS）时长——适合中性信息提示。',
  "demo.docsC.toastVarDanger":
    '"danger"：CircleAlert（不是 ShieldAlert）配 bg-danger-soft text-danger 圆盘；6000ms + 150ms 退出。仍是 role="status" 而非 role="alert"。',
  "demo.docsC.toastVarOk":
    '省略第二参数时的默认色调：toast("已保存") -> "ok"，CircleCheck 配 bg-ok-soft text-ok 圆盘；展示窗口 3000ms + 150ms 退出。',
  "demo.docsC.toastVarWarning":
    '"warning"：TriangleAlert 配 bg-warning-soft text-warning 圆盘；尽管不是 danger，同样使用 DANGER_MS = 6000ms（+150ms 退出）。',
  "demo.docsC.toastWhen":
    "短暂、非阻塞且会自动消失的确认或后台状态提示。在应用根部挂载唯一一个无属性 Toaster（队列空时返回 null）。需要用户处理才能继续的错误请用内联 Alert。",
} satisfies Partial<Record<StringKey, string>>;
