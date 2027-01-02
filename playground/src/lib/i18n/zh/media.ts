import type { StringKey } from "../en.ts";

// Domain wordbook module: media. Composed in zh.ts — do not edit generated counts by hand; add keys here.
export const zhMedia = {
  "demo.media.camera":
    "基于 getUserMedia 的摄像头预览（固定深底舞台），错误经 onError 回调上报，卸载时自动释放采集轨道。",
  "demo.media.monitorFrame":
    "哑光监视器壳体：状态、标签、控制与底座等透明接缝共享同一层纸面光学场，媒体井纯黑无光学层，并设 overlay 与 dock 插槽。",
  "demo.layout.backToTop": "悬浮玻璃回顶圆钮，窗口滚动超过 threshold（默认 400px）后固定在视口角落显示。",
  "demo.layout.footer": "家族页脚横带：顶部细线分隔，在共享 MEASURE 轨道内居中显示弱色版权文字。",
  "demo.layout.frame":
    "PageFrame 与 NavBar、Footer 共用上限 80rem 的 MEASURE 列；width 将主列限制为 48rem（reading）、64rem（wide）或占满轨道，FRAME 则为可选的更宽工具轨道。",
  "demo.print.print": "打印管线：克隆内容、挂载带品牌字标的浅色纸面预览，随后调起浏览器打印对话框。",
  "demo.media.fallbackImage": "加载失败兜底：损坏的图源在原槽位内降级为图标占位块。",
  "demo.media.progressiveImage": "先展示缩略图，全图在后台预加载完成后再替换。",
  "demo.media.imageReveal": "仅在暗色或纯黑外观档悬停时出现的放大按钮，触发图片自身点击以查看未压暗的原图。",
  "demo.media.modelViewer":
    "懒加载 three 的三维轨道舞台，支持 glTF/GLB、STL、OBJ；可选海报门控在点击后才创建 WebGL 上下文，并可放大进入灯箱。",
  "demo.media.modelViewerNote":
    "拖拽旋转、滚轮缩放，右下角玻璃工具栏可重置视角或进入灯箱。左侧开启自动旋转，右侧手动查看；three 保持可选懒加载依赖。",
  "demo.media.mediaTile":
    "方形媒体选择格：懒加载缩略图、失败占位兜底、视频胶片图标角标与选中描边环（同步 aria-pressed）。",
  "demo.print.printButton":
    "PrintButton 默认解析 [data-print-source] 选择器并驱动 printDocument 管线，卸载时自动清理打印状态。",
  "demo.print.exportActions": "悬浮玻璃工具条组合：复制 Markdown 与打印按钮以分隔线相连。",
  "demo.media.audio": "跟随主题的纸面音频播放条（bg-surface 底），配琥珀色播放/暂停按钮。",
  "demo.media.video": "跟随主题的视频播放器：bg-surface 纸面外框、纯黑画面井、内凹进度条与全屏切换。",
  "demo.media.embed": "沙箱化 16:9 iframe 嵌入框，纯黑底衬，默认开启原生懒加载。",
  "layout.backToTop": "回到顶部",
  "layout.frameNote":
    "读数依次为视口宽度、MEASURE 内层轨道与 FRAME 内层轨道，均由真实布局盒子实测。断点胶囊逐档点亮，最后亮起的即当前断点。",
  "layout.measureTrackLabel": "MEASURE — 页眉页脚与页面共用的列（max-w-7xl、px-4）",
  "layout.frameTrackLabel": "FRAME — 工具页可选的宽轨道（--frame-measure）",
  "layout.edgeAligned": "实测边缘对齐（NavBar 左缘 / 末端侧栏右缘对照 Footer）",
  "layout.railLabel": "本页目录",
  "layout.tocItemIntro": "概览",
  "layout.tocItemMeasure": "度量与侧栏",
  "layout.tocItemRhythm": "纵向节奏",
  "layout.intentEditorialTitle": "Editorial：限宽阅读轨道",
  "layout.editorialBody1":
    '长文需要克制的栏宽：PageFrame width="reading" 上限为 48rem，Reader 进一步把正文收窄到 72ch（拉丁文约 65–75 字符、CJK 约 34–40 字一行）。目录侧栏贴合页面末端内容边缘，与正文保持固定的 gap-10 间距。',
  "layout.editorialBody2":
    "详情页侧栏留在 4px 网格上（lg 为 15rem、xl+ 为 18rem），不硬套 61.8/38.2 分割。小于 lg 时侧栏收起、正文占满轨道；嵌套在底盘主列里的 PageFrame 直接复用父级轨道，不再叠加第二层 px-4 留白。",
  "layout.footerTrackLabel": "Footer — 同一条 MEASURE 内层内容轨道",
  "layout.mainTrackLabel": "主内容列",
  "layout.intentEditorialLabel": "意图一 · Editorial（阅读 + 目录）",
  "layout.editorialTitle": "一条阅读列，一个明确的栏宽",
  "layout.intentEditorialDesc":
    '组合方式：AppShell + PageFrame width="reading" asideSide="end"（或带 toc 的 Reader）。正文使用 .prose / Prose 排版样式与表格横向滚动，目录侧栏不使用 GRID_PHI。',
  "layout.intentShowcaseLabel": "意图二 · Showcase（真实的 φ 构图）",
  "layout.showcaseHeroTitle": "让第一屏说出值得读的那句话。",
  "layout.showcaseHeroLead":
    "HERO 是首屏陈述横带，最小高度为 100dvh / φ（61.8dvh），不是塞进小卡片的占位块。这里承载衬线标题、简短导语与两个操作按钮，落在棉纸底上。",
  "layout.showcasePrimaryCta": "进入工作区",
  "layout.showcaseSecondaryCta": "阅读手记",
  "layout.showcaseFeatureCaption":
    "φ 图版 —— 源 viewBox 1618.034:1000 与 aspect-phi 完全一致，整图缩放，零裁切、零拉伸。",
  "layout.showcaseFeatureBody": "61.8% 主列承载主视觉作品与图注，位于页面统一的 MEASURE 轨道上。",
  "layout.showcasePanelTitle": "版本注记",
  "layout.showcaseSpec1": "lg+ 栏比",
  "layout.showcaseSpec2": "媒体比例",
  "layout.showcaseSpec3": "构图方式",
  "layout.intentShowcaseDesc":
    "小于 lg 时 GRID_PHI 收为单列；lg 及以上扣除 --card-gap 间距后，首列占 61.8%、伴随面板占 38.2%。",
  "layout.intentInstrumentLabel": "意图三 · Instrument（视口 / 媒体驱动）",
  "layout.instrumentStageTitle": "全宽工具轨道上的固定 16:9 纯黑媒体井",
  "layout.instrumentOverlayBtn": "三分法参考线",
  "layout.intentInstrumentDesc":
    '工具界面由视口几何与源媒体比例决定尺寸（此处为固定纯黑媒体井、16:9），不使用 HERO 或 GRID_PHI。每条路由统一选用一种度量：PageFrame width="full" 搭配 MEASURE 页眉页脚；沉浸画布用 AppShell fullBleed 加 header={false}；宽工具页选用 FRAME 时，页眉、主体与页脚整条带统一使用 FRAME 以保持边缘对齐。吸顶偏移计入 NavBar 的 3.5rem 高度与安全区。',
  "layout.usageLabel": "用法 —— 三种意图，现有 API",
  "layout.backToTopNote": "窗口滚动距离超过 400px（threshold 默认值）后，悬浮玻璃圆钮出现；向下滚动页面即可看到。",
  // map
  "map.zoomIn": "放大",
  "map.zoomOut": "缩小",
  "map.zoomWorld": "复位全图",
  "map.fly": "重放路线",
  "map.note": "地图支持滚轮、双指缩放与拖拽平移；点击「重放路线」按钮会依次飞行至各站点，最后复位视角。",
  // media
  "media.cameraStart": "开启摄像头",
  "media.cameraNote":
    "通过 getUserMedia 请求摄像头权限，并通过 onStream 将媒体流暴露给调用方；组件卸载时自动停止采集轨道。",
  "media.cameraFailed": "摄像头不可用——被拒绝、无设备或非安全上下文。",
  // print
  "print.close": "关闭",
  "print.hint": "内嵌 webview 中 window.print() 静默无效——请用浏览器打印菜单输出。",
  "print.title": "打印这张纸",
  "print.note": "printDocument 把内容克隆进打印视图（字标、浅色纸面）并打开打印对话框。",
  "print.sheetTitle": "可打印纸面示例",
  "print.sheetBody": "克隆会移除 .zjs-print-hide 元素与按钮，并以浅色主题按打印对话框中选定的纸张尺寸自适应排版。",
  "print.sheetPoint1": "在纸面预览之上自动调起浏览器打印对话框",
  "print.sheetPoint2": "另存为 PDF 可得到文字可选中、使用系统字体的文档",
  // ── demo titles（组件名的中文名）──
  "demo.layout.chassis":
    "家族页面底盘（AppShell + PageFrame）与三种布局意图：Editorial（阅读 + 目录）、Showcase（HERO + GRID_PHI）与 Instrument（视口/媒体驱动），全部由现有原语组合而成。",
  "layout.chassisNote":
    "当前 Playground 页面已运行在 AppShell 中（SiteNav 页眉、页脚、返回顶部与跳至正文链接）。以下用 PageFrame、HERO、GRID_PHI 和 MEASURE 现场组合三种布局意图，无需新增布局 API。",
  "demo.media.failedImage":
    "FailedImage 保留原图槽位尺寸并支持可选图注；delegateImgFallback 为纯 HTML 内容提供同款失败兜底。",
  "demo.layout.siteNav":
    "站点导航框架：组合 NavBar、带激活下划线的桌面胶囊形链接，以及汉堡按钮触发的 MobileMenu 抽屉。",
  "demo.layout.storyBar": "吸顶章节导航条，带胶片齿孔编号与 rAF 滚动追踪高亮。",
  "demo.media.videoLabel": "演示视频",
  "demo.media.embedTitle": "嵌入演示",
  "demo.media.breakCover": "模拟封面加载失败",
  "demo.media.fallbackNote":
    "加载失败后替换为带 fallbackClassName 的失败占位块（默认显示 ImageOff 图标），槽位尺寸不变，布局保持稳定。",
  "demo.media.swapStaged": "缩略图换全图",
  "demo.media.altTwoStage": "双阶段加载示例图片",
  "demo.media.progressiveNote":
    "开关开启时先显示缩略图，经过 delayMs（默认 600 ms）后在 DOM 外预加载全图，加载完成后替换；地址相同时保留缩略图。",
  "demo.media.tileNote": "方形选择格：失败图保持方形占位，视频格带胶片图标，选中项显示主题色描边环。已选 {n} 项",
  "demo.media.revealChip": "显示原图",
  "demo.media.revealNote":
    "切换到暗色或纯黑外观档后悬停图片，右上角会浮现放大按钮；点击它等价于点击图片本身，由灯箱展示未压暗的原图。亮色档下或页面滚动时自动隐藏。",
  // crypto（unlock-submit 演示）
  "demo.print.pbNote1": "PrintButton 解析",
  "demo.print.pbNote2": "选择器，驱动同一条 printDocument 管线，并在卸载时自行清理。",
  "demo.print.pbTitle": "打印按钮演示",
  "demo.print.pbSheetTitle": "一键导出",
  "demo.print.pbSheetBody":
    '上方按钮挂载白色纸面预览并调起打印。paper="a4" 为流式版面，随打印对话框的纸张尺寸重排；.print-hide 元素与按钮会从克隆中移除。',
  "demo.print.pbPoint1": "品牌字标行打印在内容上方",
  "demo.print.pbPoint2": "可选的末尾来源链接通过 sources 选项传入 printDocument",
  "demo.print.exportTitle": "胶带物理，注解版",
  "demo.print.exportDesc":
    "详情页导出组合：复制按钮抓取 markdownUrl（或直接使用 markdown 文本），非 2xx 响应会抛出错误；打印按钮透传 paper 版式选项。",
  "demo.print.exportNote": "纸面正文：上方导出工具条带有 print-hide，打印时不会出现在克隆内容中。",
  "demo.print.exportDemoTitle": "导出操作演示",
  // tokens
  "demo.layout.panelHeaderDesc":
    "不透明的 bg-surface 面板标题栏，适合吸顶放置；支持眉标、尾部操作，传入 onClose 时渲染跟随 i18n 的关闭按钮。",
  "demo.media.lightboxDirect":
    "并列演示三种灯箱用法：受控 Lightbox 弹窗壳、挂载驱动的 LightboxViewer，以及搜索结果域的 ImageLightbox。",
  "demo.media.lightboxDirect.shellLabel": "Lightbox（来自 /media）— 受控 open 弹窗壳与自定义内容",
  "demo.media.lightboxDirect.openShellImage": "打开图片面板（open = true）",
  "demo.media.lightboxDirect.openShellVideo": "打开视频面板（open = true）",
  "demo.media.lightboxDirect.closeShellExternal": "外部关闭（置 open = false）",
  "demo.media.lightboxDirect.shellDialogLabel": "受控自定义灯箱弹窗",
  "demo.media.lightboxDirect.shellNote":
    "Lightbox 提供原生 <dialog> 弹窗壳、--scrim 遮罩、全屏切换按钮与退场淡出。面板内容与关闭按钮由调用方渲染；按 Esc 或点击遮罩会触发 onClose。",
  "demo.media.lightboxDirect.videoCaption": "自定义 Lightbox 内容中的本地短片",
  "demo.media.lightboxDirect.viewerLabel": "LightboxViewer（来自 /media）— 挂载驱动多图查看器与本地化 labels",
  "demo.media.lightboxDirect.openViewerFirst": "从索引 0 打开查看器",
  "demo.media.lightboxDirect.openViewerLast": "从最后一张打开（索引 2）",
  "demo.media.lightboxDirect.viewerMounted": "LightboxViewer 已挂载",
  "demo.media.lightboxDirect.viewerUnmounted": "LightboxViewer 未挂载",
  "demo.media.lightboxDirect.viewerNote":
    "LightboxViewer 没有 open 属性：挂载即在 initialIndex 打开，在 onClose 中清空状态（退场淡出结束后回调一次）。左右方向键切换图片，+/- 缩放、0 重置、Esc 关闭并支持滚轮缩放；按钮标签通过 labels 属性本地化传入。",
  "demo.media.lightboxDirect.labelClose": "关闭",
  "demo.media.lightboxDirect.labelZoomIn": "放大",
  "demo.media.lightboxDirect.labelZoomOut": "缩小",
  "demo.media.lightboxDirect.labelPrev": "上一张",
  "demo.media.lightboxDirect.labelNext": "下一张",
  "demo.media.lightboxDirect.labelZoomReset": "重置缩放为 100%",
  "demo.media.lightboxDirect.labelFullscreen": "进入全屏",
  "demo.media.lightboxDirect.labelExitFullscreen": "退出全屏",
  "demo.media.lightboxDirect.itemAltPaper": "暖色纸张纹理图",
  "demo.media.lightboxDirect.itemAltIconSmall": "ZJ 应用图标 192px",
  "demo.media.lightboxDirect.itemAltIconLarge": "ZJ 应用图标 512px",
  "demo.media.lightboxDirect.resultsLightboxLabel":
    "别名 Lightbox as ResultsLightbox（来自 /results）— 图片检索结果查看器",
  "demo.media.lightboxDirect.openResultsLightbox": "用 imageResults 打开 ResultsLightbox",
  "demo.media.lightboxDirect.resultsNewTabLabel": "ResultsSettingsProvider resultsOnNewTab（链接在新标签页打开）",
  "demo.media.lightboxDirect.resultsLightboxNote":
    "渲染 results/image/ImageLightbox（传入 results、index、onNavigate、onClose）。预先通过 history.pushState 写入 #image-viewer，让 useHashDismiss 接管关闭而不触发 Playground 哈希路由跳转。顶栏以文字项列出分辨率、格式、大小与来源，并附格式链接，支持缩放与拖拽。",
  "demo.layout.panelMatrixLabel": "基础变体",
  "demo.layout.panelHeaderSimpleTitle": "阅读偏好设置",
  "demo.layout.panelHeaderSimpleCap": "仅标题 · 无 onClose 与 actions",
  "demo.layout.panelHeaderBadge": "固定视图",
  "demo.layout.panelHeaderPin": "固定面板",
  "demo.layout.panelHeaderEyebrow": "参数面板",
  "demo.layout.panelHeaderFullTitle": "参数面板详情",
  "demo.layout.panelHeaderCustomClose": "关闭参数面板",
  "demo.layout.panelHeaderBody":
    "组合 eyebrow 眉标、Badge 徽标、IconButton 操作与自定义 closeLabel。点击关闭会卸载整张示例卡片并显示重新打开入口。",
  "demo.layout.panelHeaderClosed": "面板已被 PanelHeader 的 onClose 关闭。",
  "demo.layout.panelHeaderReopen": "重新打开",
  "demo.layout.panelLocaleLabel": "默认 closeLabel 与显式传入对比",
  "demo.layout.panelDefaultCloseTitle": "默认关闭文案",
  "demo.layout.panelCustomCloseTitle": "显式关闭文案",
  "demo.layout.panelLangBtn": "切换界面语言",
  "demo.layout.panelLocaleNote":
    "分别悬停两个标题栏的关闭图标可对比提示文案。省略 closeLabel 时，PanelHeader 使用 useZjT()（LocaleProvider）中的 misc.close，跟随 Playground 语言切换；显式传入的 closeLabel 始终优先。",
  "demo.layout.panelStickyLabel": "滚动容器内吸顶",
  "demo.layout.panelStickyBadge": "10 行",
  "demo.layout.panelStickyTitle": "场次日程",
  "demo.layout.panelRowText": "暖色纸面上的审阅条目",
  "demo.layout.panelStickyHint":
    "在框内滚动：标题栏吸附在 top-0，底部为不透明的 bg-surface 纸面条带，下方滚过的文字不会透出。",
  "demo.layout.panelPopoverLabel": "通过 Popover title 属性组合",
  "demo.layout.panelPopoverBtn": "打开带标题的 Popover",
  "demo.layout.panelPopoverTitle": "快捷筛选",
  "demo.layout.panelPopoverSwitch": "仅看未读条目",
  "demo.layout.panelPopoverBody":
    "传入 title 后，Popover 会自动在顶部渲染吸顶的 PanelHeader，并将其关闭按钮接到 Popover 的 onClose。",
  "demo.layout.panelPopoverHint": "点击外部或按 Esc 关闭 Popover，焦点会自动归还触发按钮。",
} satisfies Partial<Record<StringKey, string>>;
