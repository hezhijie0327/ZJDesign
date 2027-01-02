import type { StringKey } from "../en.ts";

// Domain wordbook module: docsB — owned exclusively by detail-page agent B
// (Navigation/Layout + Data + Charts (navigation-layout, data-display, charts-visualization)). Append-only entries: mirror every key appended to en/docsB.ts in
// exact parity; never edit, reorder or duplicate keys owned by another module.
export const zhDocsB = {
  "demo.docsB.commonClassCn":
    "className 在基础类之后经 cn()（tailwind-merge）合并，冲突的调用方类直接覆盖默认值，无需 !important。",
  "demo.docsB.commonLinkProps":
    "linkComponent 接收 LinkProps（href、className、children、ariaCurrent、ariaLabel、title、onClick），需透传 href/className，把驼峰 aria 字段映射为真实属性并在导航前调 onClick；BareLink 是参考实现。",
  "demo.docsB.bcWhen":
    "Breadcrumb 用在详情页或嵌套页面顶部展示层级路径，让读者知道当前位置并能逐级返回上级。它是被动链接路径，不是流程向导步骤条。",
  "demo.docsB.bcVarLast": '末项始终渲染为带 aria-current="page" 的普通墨色文本，即便传了 href 也不链向当前页自身。',
  "demo.docsB.bcVarNonLast":
    "提供 href 时通过 linkComponent（默认 BareLink）渲染链接；不传 href 时渲染普通暗色文本 span。",
  "demo.docsB.bcVarLabel": "为 <nav> 地标提供无障碍名称；省略时通过 useZjT() 回退到内置目录键 breadcrumb.label。",
  "demo.docsB.bcPropItems":
    "从根级到当前页的完整路径数组。每项为 { label: ReactNode; href?: string }；最后一项始终被视为当前页。",
  "demo.docsB.bcPropLabel":
    'nav 地标的 aria-label；同页多个面包屑时传本地化名称区分，省略时用内置 t("breadcrumb.label")。',
  "demo.docsB.bcPropLink":
    "宿主 SPA 链接组件，遵循 LinkComponent 契约；省略时使用 BareLink（转发 href、className 和 aria-current 的原生 <a>）。",
  "demo.docsB.bcInheritClass":
    "className 落在 META 与布局类之后的外层 nav 上；建议只覆盖布局类，保持等宽元信息字号统一。",
  "demo.docsB.bcBehLast":
    '末项渲染 text-ink 的 span aria-current="page"，前面无 href 的项用普通 span；只有带 href 的非末项经 linkComponent 渲染。',
  "demo.docsB.bcBehWrap": "根节点为带 gap-1 和 mono META 字的 flex-wrap nav，路径很深时自动换行而不撑出窄屏横向滚动。",
  "demo.docsB.bcBehRtl":
    "箭头分隔符（size-3 text-ink-3，aria-hidden）插在非首项之前，在 RTL 语言下通过 rtl:-scale-x-100 水平镜像。",
  "demo.docsB.bcBehLink": "面包屑给 linkComponent 只传 className 与 href；当前页渲染为纯文本，不传 ariaCurrent。",
  "demo.docsB.bcMatSummary":
    "纸面文字导航：mono META 弱墨字、链接悬停琥珀色、当前页墨色与细箭头，不带卡片外框、玻璃或阴影。",
  "demo.docsB.bcMatTrail": "基础字体样式来自 META（font-mono text-xs text-ink-3）：12px 信息字号下限的安静等宽字。",
  "demo.docsB.bcMatLink": "可点击上级面包屑附带 transition-colors hover:text-accent，当前页项则用 text-ink 提高对比。",
  "demo.docsB.bcMatFrag": "Breadcrumb.tsx 直接消费导出的 META 片段，保持家族统一的 mono 墨色元信息排印。",
  "demo.docsB.bcRelPostNav": "放在详情页底部的上一篇/下一篇相邻文章链接，而非层级路径。",
  "demo.docsB.bcRelSideNav": "竖向分区导航栏，用于在同一区域内切换平级视图。",
  "demo.docsB.bcRelAnchor": "带滚动侦测（scroll-spy）的长文档页内标题跳转栏。",
  "demo.docsB.bcRelSiteNav": "顶部站点导航栏，组合品牌标识、桌面胶囊链接与移动端菜单抽屉。",
  "demo.docsB.bcExBasicTitle": "带当前页的层级路径",
  "demo.docsB.bcExBasicWhy":
    '按从根到当前页的顺序传入 items；前面的项生成链接，最后一项自动成为 aria-current="page" 文本。',
  "demo.docsB.bcExSpaTitle": "接入宿主 SPA linkComponent（哈希安全路由）",
  "demo.docsB.bcExSpaWhy": "传入自定义 linkComponent 让点击走客户端导航，并用 data-spa 标记交由宿主委托处理。",
  "demo.docsB.pgWhen":
    "用于搜索结果、表格或归档翻页：数据面板选 compact，服务端 GET 分页选 labeled，客户端切片分页选 arrows。",
  "demo.docsB.pgVarCompact": "默认带左右箭头与省略号的数字窗口 —— 数据面板的标准形态。",
  "demo.docsB.pgVarLabeled": "带描边的上一页/下一页胶囊（sm 起显示文字）配 size-9 描边页码圆，适合服务端分页。",
  "demo.docsB.pgVarArrows": "左右圆形箭头夹等宽 n / m 读数，适合客户端切片；未知 pageCount 时中间显示 ?。",
  "demo.docsB.pgVarServer":
    "省略 pageCount 并传 hasNext：只显示从 max(1, page - 4) 到当前页的已知页，以及 hasNext 为真时的 page + 1。",
  "demo.docsB.pgPropPage":
    "从 1 开始的当前页码。完全受控：宿主必须在 onPageChange 里更新 page，否则点击页码不会改变高亮。",
  "demo.docsB.pgPropPageCount": "总页数；省略时窗口计算切到由 hasNext 驱动的已知邻页模式，arrows 变体的总分母显示 ?。",
  "demo.docsB.pgPropHasNext":
    "是否还有下一页。仅在 pageCount 未定义（总页数未知）时读取；同时决定第 1 页时组件是否渲染。",
  "demo.docsB.pgPropOnChange": "点击非当前页且可用的项时回调，参数为从 1 开始的页码；点击当前页不触发。",
  "demo.docsB.pgPropHrefFor":
    "为每一页生成 href，使分页项渲染为可抓取、可新标签打开的 <a> 链接（通过 BareLink）而非 <button>。",
  "demo.docsB.pgPropSiblings":
    "当前页两侧各显示的数字页数；窗口宽为 2*siblings + 1，pageCount 超过窗口宽 + 4 时才出现省略号。",
  "demo.docsB.pgPropVariant":
    '布局皮肤 "compact" | "labeled" | "arrows"，三者共用页码窗口计算、PagerItem 链接/按钮契约与 aria-current 逻辑。',
  "demo.docsB.pgPropLabels":
    '可选 { prev?: string, next?: string } 覆盖翻页按钮标签，默认取内置 t("previous_page") 与 t("next_page")。',
  "demo.docsB.pgPropLabel":
    '分页 nav 地标的 aria-label（默认 t("pagination.nav")）；同页多个分页器时请传不同名称区分。',
  "demo.docsB.pgInheritClass":
    "className 合并到 <nav> 根节点变体布局类之后（例如调整对齐或间距）；布局类保持在 4px 栅格上。",
  "demo.docsB.pgBehNull":
    "已知 pageCount <= 1 时返回 null；总页数未知且处于第 1 页、hasNext 为假时也返回 null，因为没有可去的其他页。",
  "demo.docsB.pgBehUnknown":
    "未知总页数模式取 start = max(1, page - 4)、end 为 hasNext 时的 page + 1（否则 page）；start <= 2 时补第 1 页，start > 2 时额外加前置省略号。",
  "demo.docsB.pgBehKnown":
    "已知总页数模式固定首尾第 1 页与 pageCount，在 [2, pageCount - 1] 内截取相邻页，跨段处插入 aria-hidden 的省略号。",
  "demo.docsB.pgBehLinks":
    '传 hrefFor 时可用项渲染 BareLink：普通左键拦截默认行为并调 onPageChange，带修饰键或非左键点击交还浏览器；禁用项渲染 aria-disabled="true" 的 span。',
  "demo.docsB.pgBehButtons":
    '不传 hrefFor 时，分页项是 Button variant="bare"（type="button"），首尾边界带原生 disabled，当前页带 aria-current="page"。',
  "demo.docsB.pgBehLabeled":
    "labeled 变体只在 hasPrev/more 为真时渲染上一页/下一页胶囊（到边界隐藏而非禁用），并在 sm 以下隐藏文字只留箭头。",
  "demo.docsB.pgMatSummary": "size-8 圆形裸按钮配按压反馈，当前页为实心琥珀印泥；整体是无卡片外框的平面纸面控件。",
  "demo.docsB.pgMatBtn": "PAGER_BTN 片段：size-8 圆形容器带 PRESS 动效与等宽数字，禁用时禁指针并 40% 透明。",
  "demo.docsB.pgMatOn":
    "当前页圆盘：bg-accent-strong text-accent-contrast font-medium —— 在全部主题档位下都有稳定的实心印泥对比度。",
  "demo.docsB.pgMatOutline": "用于 labeled 变体的上一页/下一页（h-9 bg-surface 胶囊），悬停时描边与文字偏向琥珀色。",
  "demo.docsB.pgMatMeta": "省略号与等宽元信息数字使用 META，让省略文本在视觉上退到可点击页码之后。",
  "demo.docsB.pgMatFrag": "四个片段均来自 src/styles/fragments.ts 并在 Pagination.tsx 内组合，保持页码圆钮样式统一。",
  "demo.docsB.pgRelSortHeader": "表格数据视图中与分页器配套使用的列排序控件。",
  "demo.docsB.pgRelBareLink": "分页链接项底层使用的纯 <a> 实现，也是 LinkComponent 适配器的基础。",
  "demo.docsB.pgRelButton": '渲染非链接分页项及其禁用态的 Button 原子（variant="bare"）。',
  "demo.docsB.pgRelTable": "细线语义数据表格，常与下方分页器组合展示服务端分页结果。",
  "demo.docsB.pgExCompactTitle": "受控紧凑省略号窗口",
  "demo.docsB.pgExCompactWhy": "把 page 放在宿主 state 中；42 页配合 siblings=1 时，远端页码自动折叠为省略号。",
  "demo.docsB.pgExServerTitle": "未知总页数且带可抓取 href 的服务端分页",
  "demo.docsB.pgExServerWhy":
    "省略 pageCount，传 hasNext 和 hrefFor：修饰键点击可新标签打开链接，普通点击则交给 onPageChange 路由。",
  "demo.docsB.pgExArrowsTitle": "带本地化标签的 arrows 切片分页",
  "demo.docsB.pgExArrowsWhy":
    "适合客户端已知的较小分页切片：显示 tabular 数字 n / m 读数与圆形前后箭头，并支持自定义无障碍标签。",
  "demo.docsB.stepsWhen": "展示多步流程（结账、初始化、引导）所在位置：current 前为已完成，当前为进行中，之后为待办。",
  "demo.docsB.stepsVarDone": "current 之前的步骤显示琥珀实心圆盘与对比色对勾，标题用 text-ink-2。",
  "demo.docsB.stepsVarCurrent":
    '索引 i === current 的步骤：bg-surface 底、墨色描边圆环配墨色序号，并带 aria-current="step"。',
  "demo.docsB.stepsVarPending":
    "索引 i > current 的步骤：border-line 细线圆盘与低对比 text-ink-3 标题/说明，表示尚未到达。",
  "demo.docsB.stepsPropItems": "有序步骤描述数组 { title: ReactNode; description?: ReactNode }，组件按数组顺序渲染。",
  "demo.docsB.stepsPropCurrent":
    "当前激活步骤的从 0 开始索引（0 表示第一项进行中，1 表示第一项已完成、第二项进行中），不是 1 起始的展示序号。",
  "demo.docsB.stepsInheritClass":
    'className 合到外层 ol（默认竖向 flex-col，horizontal 为整宽横排，size="sm" 用 24px 圆盘）；变体只改几何，不改 token 配色与圆盘语义。',
  "demo.docsB.stepsBehVertical":
    'Steps 默认竖向排列适合紧凑流程，宽卡片用 orientation="horizontal"，紧凑场景用 size="sm"（24px 圆盘）；AI 宏观阶段带 ping 或警告态时改用 PhaseStrip。',
  "demo.docsB.stepsBehConnector":
    "连接线在 bg-line 轨道上叠加 bg-accent-strong 填充，用 scale-y 或 scale-x 变换（适配 RTL）推进而非改变宽高；数字与对勾在固定圆盘槽内交叉淡化。",
  "demo.docsB.stepsBehPassive":
    "Steps 没有 onSelect 或 onClick，li 行是不可点击的状态展示；请在旁边放宿主的上一页/下一页按钮推进 current。",
  "demo.docsB.stepsBehDesc":
    "只有 item.description 为真值时才渲染说明文本，样式为标题（14px）下方的 text-xs leading-relaxed text-ink-3。",
  "demo.docsB.stepsRelBreadcrumb": "用于非线性页面的层级位置路径，而非顺序推进的阶段。",
  "demo.docsB.stepsRelRunHeader": "面向实时 AI 运行进度的运行标题与 PhaseStrip 阶段脊，而非用户操作流。",
  "demo.docsB.stepsRelPagination": "当步骤本质是分页列表而非流程里程碑时使用的页码导航。",
  "demo.docsB.stepsExTitle": "发布检查清单进行到第三阶段",
  "demo.docsB.stepsExWhy": "前两步（索引 0、1）已完成，current 指向索引 2，最后一步待办 —— 纯静态语义化 <ol> 输出。",
  "demo.docsB.anchorWhen": "紧凑页内目录栏，高亮视口阅读带中的标题，并通过原生锚点链接跳转到对应小节。",
  "demo.docsB.anchorVarL1": "level 为 1 或省略：在竖向 flex 导航栏内使用基础内边距对齐。",
  "demo.docsB.anchorVarL2": "level 2 子小节：额外增加 ps-5（20px）逻辑起始内边距缩进以表达层级。",
  "demo.docsB.anchorVarL3": "level 3 子小节：增加 ps-8（32px）逻辑起始内边距缩进，适合更深层标题。",
  "demo.docsB.anchorPropItems":
    "有序标题数组 { id, label, level? }（1–3 级）。请按文档顺序传入，因为 useScrollSpy 依数组顺序判定当前标题。",
  "demo.docsB.anchorPropLabel": '<nav> 上的无障碍 aria-label；省略时回退到内置目录文案 t("toc.label")。',
  "demo.docsB.anchorInheritClass":
    'className 合并到 <nav className="flex flex-col gap-0.5"> 上（例如设置栏宽或页内吸顶定位）。',
  "demo.docsB.anchorBehSpy":
    "共享 useScrollSpy：阅读带位于视口 30%–45% 处，滚动缩放经 rAF 合并更新；滚到页底有回退逻辑点亮最后一个标题，短尾节也能高亮。",
  "demo.docsB.anchorBehFallback":
    '滚动监听尚未返回激活项时默认高亮 items[0]；激活行带 bg-surface-2、font-medium 墨色、aria-current="location" 与 2px 琥珀竖条。',
  "demo.docsB.anchorBehHash":
    'Anchor 输出原生 href="#id" 链接且不绑点击回调；在 #/group/id 哈希路由下点裸锚点会覆盖路由 hash，使应用退回首页。',
  "demo.docsB.anchorBehHashFix":
    "哈希路由下可用带 onClickCapture 的 div 包住 Anchor，拦截内部链接默认跳转并滚到 getElementById(id)；同时给目标标题加 scroll-mt-* 避开吸顶栏。",
  "demo.docsB.anchorBehLevels": "二级用 ps-5、三级用 ps-8 逻辑内联起始内边距，LTR 与 RTL 下缩进方向都正确。",
  "demo.docsB.anchorRelSideNav": "用于平级视图之间的分区切换，而非同一文档内的标题跳转。",
  "demo.docsB.anchorRelToc": "面向文章/阅读器大纲的 TableOfContents 布局组件，带更完整的大纲层级外观。",
  "demo.docsB.anchorRelStoryBar": "用于长落地页的横向吸顶章节栏（同样基于 useScrollSpy）。",
  "demo.docsB.anchorRelBreadcrumb": "位于页面上方、用于沿站点层级向上返回的面包屑路径。",
  "demo.docsB.anchorExTitle": "哈希路由安全的页内跳转栏",
  "demo.docsB.anchorExWhy": "onClickCapture 外层容器在哈希路由接收前拦截 #id 原生点击，并滚动到示例内对应的小节标题。",
  "demo.docsB.snWhen": "设置面板或侧边栏的竖向导航栏：每行含图标、标签与可选尾部计数，当前激活项落在浅琥珀底色上。",
  "demo.docsB.snVarBtn":
    '不带 href 的项渲染为 Button variant="bare" 行，点击时触发 item.onClick —— 适合面板内的原地状态切换。',
  "demo.docsB.snVarLink": "带 href 的项通过 linkComponent（默认 BareLink）渲染为真实 <a> 链接 —— 适合跨页面路由跳转。",
  "demo.docsB.snVarActive":
    "activeId 只驱动视觉高亮与 aria-current；选中状态由宿主自己持有，并在 item.onClick 中更新。",
  "demo.docsB.snPropItems":
    "行描述数组 { id, label, icon?, trailing?, href?, disabled?, onClick? }，每行以 item.id 作为 React key。",
  "demo.docsB.snPropLabel": "nav 地标 aria-label 的必填名称；SideNav 不提供默认地标文案。",
  "demo.docsB.snPropActiveId": "激活项的 id（与 item.id 用 === 比较）。希望没有项处于选中态时可省略。",
  "demo.docsB.snPropLink": '仅用于带 href 项的 SPA 链接组件。激活行会向它传入 ariaCurrent="page"。',
  "demo.docsB.snInheritClass":
    "className 合到外层 nav（flex flex-col gap-0.5）；建议父容器给有界宽度（如 w-56 max-w-full）让标签正常截断。",
  "demo.docsB.snBehAria":
    'aria-current 按行类型区分：链接行传 ariaCurrent="page" 给 BareLink，按钮行激活时设 aria-current="true"，否则省略。',
  "demo.docsB.snBehDisabled":
    "按钮行的 disabled 用原生 disabled 加透明度 0.4；href 链接行只加 pointer-events-none 并省略 onClick，键盘 Enter 仍能跳转。需彻底禁用请省略 href 或在 linkComponent 拦截。",
  "demo.docsB.snBehTrailing":
    "trailing 非空时显示在末尾 shrink-0 的等宽 META 槽；标签放在可收缩截断容器里，超长先省略而不会挤走计数。",
  "demo.docsB.snBehRows":
    "每行 min-h-9（36px）圆角 text-control：激活态为 surface-2 底、中等字重琥珀字，非激活态悬停转为 surface-2 底与墨色字。",
  "demo.docsB.snMatSummary": "哑光纸面行：激活与悬停铺 surface-2 暖色底，激活文字用琥珀色，尾部计数用 mono META。",
  "demo.docsB.snMatBare":
    '按钮行组合 Button variant="bare"，通过 className 赋予行布局，同时保留统一焦点环与原生禁用行为。',
  "demo.docsB.snMatMeta": "尾部计数与元信息使用 META 片段（font-mono text-xs text-ink-3）并附加 tabular-nums。",
  "demo.docsB.snMatFrag": "META 是 SideNav.tsx 导入的唯一表面片段；行底色由 token 工具类经 cn() 组合。",
  "demo.docsB.snRelTree": "支持展开/折叠的层级树，适合文件或分类树，而扁平分区列表用 SideNav。",
  "demo.docsB.snRelAnchor": "由滚动侦测驱动的页内标题跳转列表，而非受控视图切换。",
  "demo.docsB.snRelSiteNav": "带移动端菜单抽屉的顶部全局品牌导航栏。",
  "demo.docsB.snRelBreadcrumb": "在嵌套层级中与当前分区互补的面包屑路径。",
  "demo.docsB.snExBtnTitle": "带尾部计数的受控按钮导航栏",
  "demo.docsB.snExBtnWhy":
    "不带 href 的项表现为按钮：item.onClick 更新 activeId，使暖色激活行与 aria-current 随选中项移动。",
  "demo.docsB.snExLinkTitle": "使用 SPA linkComponent 的链接行",
  "demo.docsB.snExLinkWhy":
    '带 href 的项通过自定义 linkComponent 跳转（此处拦截默认跳转以隔离演示），激活时带 aria-current="page"。',
  "demo.docsB.treeWhen": "在单个 ARIA tree 中渲染嵌套目录或分类层级，支持缩进、分支展开、叶子选中与方向键漫游焦点。",
  "demo.docsB.treeVarBranch": "children 非空的节点显示箭头、点击切换展开并带 aria-expanded，不触发选中回调。",
  "demo.docsB.treeVarLeaf":
    "无 children 或空数组的叶子节点用固定图标槽对齐，点击时同时触发树的 onSelect(id) 与 node.onSelect()。",
  "demo.docsB.treeVarSelected":
    "id 等于 selectedId 的节点显示浅琥珀底（bg-accent-soft font-medium text-accent），并持有唯一的 tabindex=0 停靠点。",
  "demo.docsB.treeVarDisabled":
    "禁用节点带原生 disabled 与 aria-disabled，不可展开或选中，并会被方向键与 Home/End 跳过。",
  "demo.docsB.treePropNodes":
    "递归 TreeNode 数组（id、label、icon、children、onSelect、disabled）；id 须在整棵树唯一，用作 React 与展开集合的键。",
  "demo.docsB.treePropSelected":
    "受控的选中节点 id。点击叶子节点不会内部修改 selectedId —— 必须在 onSelect 回调里更新它。",
  "demo.docsB.treePropOnSelect": "叶子节点激活时以节点 id 触发的树级回调；点击分支节点只切换展开而不调它。",
  "demo.docsB.treePropDefaultExpanded":
    "仅在初始化内部状态时读一次（Set(defaultExpanded ?? [])）；省略则所有分支初始收起。",
  "demo.docsB.treePropLabel": '根节点 <div role="tree" aria-label={label}> 的必填无障碍标签。',
  "demo.docsB.treeInheritClass":
    'className 合并到根节点 role="tree" 竖向 flex 容器（gap-0.5）上。外层给有界宽度以便文本省略号截断。',
  "demo.docsB.treeBehExpand":
    "展开状态始终是非受控的内部 state：组件没有 expanded / onExpandedChange 属性，挂载后再改 defaultExpanded 不会生效。需要程序化重置时请用 React key 重新挂载。",
  "demo.docsB.treeBehCallbacks":
    "叶子点击依次调用 onSelect?.(id) 和 node.onSelect?.()：树级 onSelect 管选中状态，node.onSelect 放打开文件等节点副作用。",
  "demo.docsB.treeBehDom":
    "ARIA 与 DOM 嵌套一致：tree → treeitem → group。收起的子树根本不渲染（branch && open），隐藏行不可 Tab 聚焦也不会被读屏器播报。",
  "demo.docsB.treeBehKeys":
    "漫游 tabindex 在选中或首个可用行。上下方向键在可见可用行间移动；右箭头展开、左箭头收起当前分支但不转移焦点；Home/End 跳首末；Enter/Space 触发点击。",
  "demo.docsB.treeBehIndent":
    "缩进用内联 paddingInlineStart: depth × 16 + 8 px（逻辑属性兼容 RTL）；叶子有占位图标槽，收起箭头在 RTL 下镜像。",
  "demo.docsB.treeRelSideNav": "没有父子嵌套分支时使用的扁平单级分区导航栏。",
  "demo.docsB.treeRelCollapse": "用于任意面板内容的独立 Collapse 折叠原语，而非层级节点树。",
  "demo.docsB.treeRelAccordion": "面向常见问答/面板区块的 Accordion 手风琴组件，支持单开或多开面板。",
  "demo.docsB.treeRelDataList": "用于无层级、不展开子项数据行的扁平 List 列表。",
  "demo.docsB.treeExSelTitle": "受控选中与叶子打开动作",
  "demo.docsB.treeExSelWhy":
    "defaultExpanded 让 src 目录初始展开；点击叶子通过树级 onSelect 更新 selectedId，并通过 node.onSelect 记录打开的文件。",
  "demo.docsB.treeExDisTitle": "禁用节点与深层嵌套",
  "demo.docsB.treeExDisWhy": "锁定分支与文件带 disabled 和 aria-disabled 并退出漫游键盘焦点，可用节点保持正常可达。",
  "demo.docsB.ctxWhen": "给任意内容面（文件行、卡片、素材块）提供右键菜单；若要从可见按钮点击打开，请改用 Dropdown。",
  "demo.docsB.ctxVarSurface":
    "目标内容节点（建议外层带 cursor-context-menu 提示）；在其内部右键会在指针坐标处打开菜单。",
  "demo.docsB.ctxVarItem": "普通菜单项，可带 icon 与 onSelect；点击执行 onSelect 并关闭菜单。",
  "demo.docsB.ctxVarDanger":
    "danger: true 让行文字呈 text-danger 并在悬停时显示 hover:bg-danger-soft 背景，用于删除、移除等破坏性操作。",
  "demo.docsB.ctxVarDisabled": "disabled 项带原生 disabled 与 opacity-40，并会被 ArrowUp/ArrowDown 键盘导航跳过。",
  "demo.docsB.ctxPropItems":
    '菜单项 { id, label, icon?, danger?, disabled?, onSelect? }。渲染为带 role="menuitem" 的 Button variant="bare" 原子，以 item.id 为 key。',
  "demo.docsB.ctxPropChildren":
    "接收右键点击的目标 React 节点（onContextMenu 的 preventDefault 由外层包裹 div 统一处理）。",
  "demo.docsB.ctxPropContainer":
    "菜单 portal 挂载容器（默认 document.body）。放在原生 dialog 或浮层面板内时请传入对应容器以保证层叠正确。",
  "demo.docsB.ctxInheritClass":
    "className 合在包住 children 的外层 relative 容器 div 上（调触发区布局），不影响经 portal 挂载的菜单面板。",
  "demo.docsB.ctxBehCoords":
    "位置在 layout effect 中按鼠标 clientX/clientY 计算并钳制在视口边距内。菜单宽 176px、层级 z-90；窗口滚动或缩放会立即关闭菜单以免坐标过期。",
  "demo.docsB.ctxBehFocus":
    "打开时焦点移到首个可用菜单项；上下方向键循环可用项、Home/End 跳首尾（均阻止默认行为）；trapFocus 为 false 不锁定焦点。",
  "demo.docsB.ctxBehEscape":
    "Escape 由共享浮层栈处理（useOverlayLayer 且 escapeEnabled: true），只关闭最顶层浮层，不触发下层页面的 Escape 监听。",
  "demo.docsB.ctxBehDismiss":
    "点选菜单项、外部 pointerdown（document 捕获）、窗口滚动（捕获）或缩放时关闭；触发区 onContextMenu 已阻止默认右键菜单。",
  "demo.docsB.ctxBehExit":
    "用 useExitPresence 处理退场：关闭时播放 glass-out 动画并设不可点击与 inert，结束后卸载；打开时按鼠标原点偏移播放 glass-in。",
  "demo.docsB.ctxMatSummary":
    "ContextMenu 是浮在内容上方的浮动控件：强玻璃 MENU 外壳，带玻璃折射、背景模糊与浮起阴影，不用纸面卡片。",
  "demo.docsB.ctxMatMenu":
    "MENU 组合 GLASS_STRONG、rounded-menu 与 p-1，专供浮动菜单等浮动玻璃控件，不用于正文或模态框。",
  "demo.docsB.ctxMatRow": "MENU_ROW 在裸按钮上统一菜单行间距节奏，让玻璃菜单内的图标和文字对齐。",
  "demo.docsB.ctxMatFrag": "MENU 与 MENU_ROW 都从 src/styles/fragments.ts 导出，并由 ContextMenu.tsx 直接引用。",
  "demo.docsB.ctxRelDropdown": "通过按钮点击触发、共享同一玻璃菜单语言的 Dropdown 下拉菜单。",
  "demo.docsB.ctxRelPopover": "适合表单或超出简单菜单项内容的更丰富的 Popover 浮层。",
  "demo.docsB.ctxRelButton": '渲染每个菜单项行的 Button variant="bare" 原子。',
  "demo.docsB.ctxExTitle": "可右键操作的文件表面",
  "demo.docsB.ctxExWhy":
    "在虚线纸面上点击鼠标右键，即可在指针位置弹出挂载到 body 的玻璃菜单。初始关闭状态不会向 DOM 注入任何浮层节点。",
  "demo.docsB.hkWhen":
    "在文字或菜单项旁渲染一排被动 Kbd 键帽；录制组合键请用 HotkeyInput，交互式 HID 键帽请用 ./keyboard 的 Keycap。",
  "demo.docsB.hkVarSeq":
    '按按下顺序传键名（修饰键在前），写规范形式如 ["Ctrl", "K"] 或 ["Ctrl", "Shift", "P"]；每个键名渲染一枚独立 Kbd。',
  "demo.docsB.hkVarPlatform":
    'Hotkey 内部用 useIsMac() 转换修饰键：Apple 上 Ctrl/Control/Mod 显示为 ⌘、Shift 为 ⇧、Alt 为 ⌥（其他平台 Ctrl 保留）；显式传入 "Cmd" 等标签则原样显示。',
  "demo.docsB.hkPropKeys":
    "规范键名数组（修饰键建议写 Ctrl/Shift/Alt）；每项渲染为一枚 Kbd 并用计数生成唯一 React key，数组有重复标签也不会告警。",
  "demo.docsB.hkInheritClass":
    'className 经 cn() 合并到外层 inline-flex span（默认 gap-1.5 items-center）；传 "gap-1 mt-1" 可覆盖间距并加外边距而保留行内弹性布局。',
  "demo.docsB.hkBehPassive":
    "纯展示组件，基于 span 渲染键帽，不渲染 button、不绑键盘监听也不执行命令；实际快捷键在宿主监听或 ShortcutLayer 里绑定。",
  "demo.docsB.hkBehKbd":
    "每枚键渲染为 span Kbd：MONO_CHIP、rounded-field、bg-surface 配 shadow-keycap，呈哑光带底唇键帽，无悬停或按压动效。",
  "demo.docsB.hkBehLayer":
    "Playground 快捷键路由上的 ShortcutLayer 由全局 App 外壳挂载用于打开快捷键说明面板，不由 Hotkey 自身渲染。",
  "demo.docsB.hkRelKbd": 'Hotkey 底层使用的单键键帽原子 Kbd，每个物理按键一枚独立键帽，支持 as="kbd" 参数。',
  "demo.docsB.hkRelHotkeyInput": "交互式快捷键录入器：内部用 Hotkey 展示已录制组合键。",
  "demo.docsB.hkRelCommandPalette": "由 Ctrl/⌘+K 打开、并在顶栏/底栏展示快捷键提示的命令面板。",
  "demo.docsB.hkExTitle": "正文旁的快捷键提示",
  "demo.docsB.hkExWhy": "把 Hotkey 放在说明文字旁并配合 flex-wrap，使较长的组合键在窄屏下也能整齐换行。",
  "demo.docsB.hkiWhen":
    "设置面板里录制快捷键组合的输入控件（修饰键加一个主键），管理组合键数组，不是文本框也不执行快捷键。",
  "demo.docsB.hkiVarIdle":
    "空闲时通过 Hotkey 显示当前组合键（当 current.length === 0 时显示低对比的 label 提示文字）。",
  "demo.docsB.hkiVarRecording":
    '录制态在软琥珀底（border-accent bg-accent-soft）上显示动态等宽 "…" 提示，并设 aria-pressed="true"。',
  "demo.docsB.hkiVarDisabled": "disabled 禁用底层按钮，使锁定状态下无法开始录制快捷键。",
  "demo.docsB.hkiPropLabel": "录制按钮上必填的 aria-label，同时作为当前值为空时显示的可见占位文字。",
  "demo.docsB.hkiPropValue":
    '受控组合键数组（如 ["Ctrl", "K"]）；当 value !== undefined 时组件受控，提交时不改写内部 state。',
  "demo.docsB.hkiPropDefaultValue":
    "非受控模式的初始组合键（仅在 value 为 undefined 时生效）：通过 useState(defaultValue ?? []) 初始化内部 state。",
  "demo.docsB.hkiPropOnChange":
    "录制中按下非修饰主键完成组合时回调，传规范化后的 readonly string[]，并在同一处理里结束录制。",
  "demo.docsB.hkiPropDisabled":
    "原生按钮 disabled（禁指针并降低不透明度）。录制中途把 disabled 置真不会立刻移除已挂的 window 监听，监听保留到停止录制或卸载。",
  "demo.docsB.hkiInheritClass":
    'className 合并到 Button variant="bare" 的外壳类之后（h-9 min-w-28 rounded-field border bg-surface px-3）。',
  "demo.docsB.hkiBehCapture":
    "录制期间在 window 捕获阶段监听 keydown 并同时调用 preventDefault 与 stopPropagation，避免冒泡阶段的全局快捷键（如 ⌘K 命令面板）被录制按键触发。",
  "demo.docsB.hkiBehModifiers":
    "只按修饰键（control/meta/alt/shift）只累积不提交也不结束录制；修饰键固定按 Ctrl、⌘、Alt、Shift 顺序排在主键前。",
  "demo.docsB.hkiBehPretty":
    '主键经 PRETTY 表规范化：ctrl→Ctrl、meta→⌘、escape→"Esc"、enter→Enter、空格→Space；单字母转大写，F5、Tab 等命名键原样保留。',
  "demo.docsB.hkiBehEscape":
    '这里的 Escape 不是取消键：它属于非修饰主键，按下 Escape 会把 ["Esc"]（或同时按住 Ctrl 时的 ["Ctrl", "Esc"]）作为新组合提交并停止录制。想不改变数值而退出录制，请再点击一次该按钮。',
  "demo.docsB.hkiBehStop":
    "点击按钮切换录制状态。虽源码注释提到 blur，实际未绑 onBlur；录制只会在再次点击、提交按键或组件卸载时结束。",
  "demo.docsB.hkiBehControlled":
    "显示值取 value ?? inner，仅当 value 为 undefined 时改内部状态；受控传空数组会停在占位文案，直到 onValueChange 更新它。",
  "demo.docsB.hkiMatSummary":
    "HotkeyInput 是裸按钮做的紧凑胶囊：实色 bg-surface（非 field-optics）、圆角细边框、内部 Kbd 键帽，录制时铺琥珀浅底。",
  "demo.docsB.hkiMatIdle":
    "空闲外壳：h-9 min-w-28 rounded-field border border-line bg-surface px-3，悬停 border-ink-3/50，键盘聚焦 border-accent 加 ring-2 ring-accent/25。",
  "demo.docsB.hkiMatRec": "录制态叠加琥珀边框、琥珀浅底和呼吸动画的等宽省略号字符，状态醒目且不改变布局尺寸。",
  "demo.docsB.hkiMatFrag":
    "INPUT（field-optics 内凹壳）用于 Input 和 SearchBox field；HotkeyInput 刻意用裸按钮圆角胶囊造型，而非文本输入框外壳。",
  "demo.docsB.hkiRelHotkey": "HotkeyInput 内部用来展示已提交组合键的被动 Kbd 键帽行组件。",
  "demo.docsB.hkiRelInput": "基于共享 INPUT field-optics 外壳、用于自由文本输入而非按键录制的 Input 组件。",
  "demo.docsB.hkiRelKbd": "若只需自定义键帽排布而不需要录制行为，可使用更底层的 Kbd 键帽原子。",
  "demo.docsB.hkiRelSearchBox": "基于 TipTap 的搜索/文本输入框，用于查询字符串及多行或纯文本 field 表面。",
  "demo.docsB.hkiExControlledTitle": "受控快捷键绑定",
  "demo.docsB.hkiExControlledWhy":
    "传入 value 与 onValueChange 让宿主 state 持有组合键；点击字段后按下例如 Ctrl+Shift+J 即可提交规范化数组。",
  "demo.docsB.hkiExStatesTitle": "空占位与禁用状态",
  "demo.docsB.hkiExStatesWhy": "在非受控默认值为空时显示 label 占位文字；disabled 状态阻止进入录制模式。",
  "demo.docsB.bcCodeWhen":
    "把线性制式（Code 128、Code 39、EAN-13、EAN-8、UPC-A）的字符串负载画成纯矢量 SVG。负载生成与挂载前校验由宿主负责。",
  "demo.docsB.bcCodeVarRetail":
    "EAN-13、EAN-8 与 UPC-A 的护条比数据条向下延伸 5 个窄模块，默认用琥珀 guardColor（呼应 QRCode 定位眼）。",
  "demo.docsB.bcCodeVarGeneral":
    "Code 128 与 Code 39 没有护条码，guardColor 不绘制，条纹统一用 color；Code 128 会自动切换 A/B/C 子码紧凑编码连续数字。",
  "demo.docsB.bcCodeVarMargin": "ISO 静区按制式默认每边 10/10/11/7/9 个窄模块；传 margin 会整体覆盖四边模块数。",
  "demo.docsB.bcCodeVarBench":
    "Workbench 模型不同于组件默认值：showText 默认改为 true（组件为 false），lightbox 固定为 true，演示专用的 extraMargin 映射为 ISO 静区加 extraMargin。",
  "demo.docsB.bcCodePropValue":
    "负载字符串：Code 128 要求非空 ASCII（<= 127），Code 39 收 Code 39 字符集（自动转大写），EAN/UPC 只收数字。非法值在渲染期抛错，需先校验用户输入。",
  "demo.docsB.bcCodePropFormat":
    "制式选择（code128、code39、ean13、ean8、upca）；切换后按新规则重新编码 value，不符合新规则时会抛错。",
  "demo.docsB.bcCodePropModuleWidth":
    "单窄模块像素宽（viewBox 单位）；总宽 =（模块数 + 2×静区）× moduleWidth，开文字时字号按 max(10, round(moduleWidth×6)) 缩放。",
  "demo.docsB.bcCodePropHeight":
    "数据条像素高度；零售护条高为 height + 5×moduleWidth，viewBox 高度自动加上下静区与可选文字带高度。",
  "demo.docsB.bcCodePropMargin":
    "四边静区宽度（窄模块数，覆盖 symbol.quietZone），默认 Code 128/39 为 10、EAN-13 为 11、EAN-8 为 7、UPC-A 为 9；生产扫码条码建议保持非零。",
  "demo.docsB.bcCodePropColor":
    "条纹填充色（也作默认文字色），默认 var(--ink) 随亮/暗/纯黑主题变化；单色条码可将 guardColor 设为 color。",
  "demo.docsB.bcCodePropGuardColor":
    "仅用于 EAN/UPC 起始/中间/结束护条的填充色（默认琥珀 var(--accent)）；Code 128 与 Code 39 不画护条，忽略此属性。",
  "demo.docsB.bcCodePropBg":
    "条纹与静区背后的背景矩形填充色（默认棉纸 var(--paper)）；为扫码稳定请保持与条纹色的高对比。",
  "demo.docsB.bcCodePropBarStyle":
    '"square"（默认）画 crispEdges 锐利矩形；"rounded" 给每段条设 rx = min(moduleWidth/2, moduleWidth/(2φ)) 并去掉 crispEdges。',
  "demo.docsB.bcCodePropShowText":
    "在条纹下方居中绘制 symbol.text（var(--font-mono)）。EAN/UPC 文本含补齐或校验后的完整数字；Code 128 展示文本剔除不可打印字符。",
  "demo.docsB.bcCodePropTextColor":
    "人眼可读 <text> 的填充色；省略时回退到 color（textColor ?? color）。仅在 showText 为 true 时可见。",
  "demo.docsB.bcCodePropLightbox":
    '把 svg 包进供外层 LightboxRoot 接管的点击目标 span（role="group"、data-zjs-figure、aria-label={value}）；它自身不挂载 LightboxRoot，需宿主在外层提供。',
  "demo.docsB.bcCodeInheritClass":
    "lightbox=false 时 className 合到 svg 上（排在 shrink-0 后）；lightbox=true 时合到外层包裹 span，svg 自身保持 block h-auto w-full。",
  "demo.docsB.bcCodeInheritEncode":
    "纯编码函数 encodeBarcode(format, value) 从主入口导出，不需 React 即可拿到 pattern/guards/text/quietZone，校验与抛错规则相同。",
  "demo.docsB.bcCodeBehThrow":
    "非法输入在渲染期 encodeBarcode 抛错：Code 128 拒绝空串与非 ASCII；Code 39 转大写后只收字母数字与 - . 空格 $ / + %；EAN/UPC 拒绝非数字、错长度或错校验位。",
  "demo.docsB.bcCodeBehRetail":
    "位数便利规则：EAN-13 收 12/13 位，EAN-8 收 7/8 位，UPC-A 收 11/12 位。少一位时自动补 Modulo-10 校验位；传满位数则校验，不符时报错。",
  "demo.docsB.bcCodeBehWorkbench":
    '工作台用 validate 与不抛错的 inspectBarcode 守住舞台：无效内容显示 role="status" 提示并禁用复制与 PNG/SVG 下载；StageBoundary 兜底捕获渲染异常并提供局部重置。',
  "demo.docsB.bcCodeBehA11y":
    'svg 始终带 role="img" 与来自内置 barcode.label 的本地化 aria-label（非 value）。开启 lightbox 时外层 span 增加 role="group"、aria-label={value} 与放大指针。',
  "demo.docsB.bcCodeBehSvg":
    "纯矢量输出：相邻条形按模块索引与静区合并成单个 rect，不用 canvas 或位图，LightboxRoot 克隆后任意缩放依然锐利。",
  "demo.docsB.bcCodeMatGround":
    "符号用颜色 token 填充而非 CSS 光学层：底矩形填 var(--paper)，条纹填 var(--ink)，EAN/UPC 护条填 var(--accent)，内部不叠加 paper-optics。",
  "demo.docsB.bcCodeMatQuiet":
    "静区内建在 SVG 几何中（背景矩形覆盖含静区的完整宽高），因此放大 moduleWidth 放进边框卡片也不会侵占可扫描静区。",
  "demo.docsB.bcCodeRelQr":
    "同为二维码/条码家族的二维 QRCode 组件，具有呼应的琥珀定位眼配色、圆角光学与 LightboxRoot 画廊支持。",
  "demo.docsB.bcCodeRelShareSheet":
    "组合分享链接与二维码、适合移动端交接的 ShareSheet 分享面板（不同于线性商品条码）。",
  "demo.docsB.bcCodeRelColorPicker": "自定义条色、护条色或背景色时使用的 token 安全色板与 ColorPicker 取色器。",
  "demo.docsB.bcCodeRelPosterShare": "组合排版、纸张光学与二维码的海报分享场景 PosterShareSheet。",
  "demo.docsB.bcCodeExFormatsTitle": "三种制式并排对比",
  "demo.docsB.bcCodeExFormatsWhy":
    "并排对比 Code 128（全墨条、静区 10）、EAN-13（琥珀延伸护条、静区 11）与 Code 39（大写字符集、静区 10），均开启文字显示。",
  "demo.docsB.bcCodeExRoundedTitle": "φ 圆角端头与自定义文字墨色",
  "demo.docsB.bcCodeExRoundedWhy":
    'barStyle="rounded" 按黄金比例 moduleWidth/(2φ) 取圆角并去掉 crispEdges，搭配自定义 moduleWidth 与独立 textColor。',
  "demo.docsB.bcCodeExCheckDigitTitle": "由 12 位数字合成校验位的零售码",
  "demo.docsB.bcCodeExCheckDigitWhy":
    'EAN-13 传 12 位会自动补第 13 位校验位并画进条纹与文字；设 guardColor="color" 可得纯单色零售条码。',
  "demo.docsB.tbWhen": "不透明纸壳内的细线语义表格，适合真正的行列数据，复用统一表头与行节奏而无需重型网格引擎。",
  "demo.docsB.tbVarPlain": "默认表格（不传 onRowClick）：bg-surface 上的纯静态展示行，无悬停底色也无指针手型。",
  "demo.docsB.tbVarInteractive":
    "传 onRowClick 后行带悬停底色、手型光标与点击回调；键盘用户需靠单元格内的链接或按钮触发。",
  "demo.docsB.tbVarSticky":
    "stickyHeader 把 th 固定在 top-0 z-10 并垫不透明 bg-surface；用 className 给 Table 设 max-h-* 限制高度，让纵滚发生在外壳内部。",
  "demo.docsB.tbVarRender": "TableColumn.render 自定义单元格节点（徽标、链接、数字排版）；纯字符串或数字字段可省略。",
  "demo.docsB.tbPropColumns":
    "有序列描述数组 { key, label?, title?, render?, className? }。key 标识列，并在省略 render 时作为默认行字段查找键。",
  "demo.docsB.tbPropRows": "泛型 R 的行数组（由 rows/columns 推导）；空数组只渲染空表体，组件不内置空数据占位。",
  "demo.docsB.tbPropRowKey":
    "稳定唯一的行键函数 (row) => string，显式传给 TableBase，使 React 行 key 来自数据而非数组下标。",
  "demo.docsB.tbPropCaption": "无障碍表格标题，渲染为 sr-only 的 caption 供读屏器朗读，不作为可见标题画在表格上方。",
  "demo.docsB.tbPropOnRowClick":
    "行回调 (row) => void，绑在 tr 的 onClick 上并开启悬停样式；不会给行加 tabindex 或键盘处理。",
  "demo.docsB.tbPropSticky":
    "透传给 TableBase（其中默认值为 stickyHeader = false），为表头单元格加上 sticky top-0 z-10 bg-surface。",
  "demo.docsB.tbInheritClass":
    "className 合到外层 TABLE_SHELL 滚动外壳 div 上而非 table；适合传 max-h-* 限高或外边距。",
  "demo.docsB.tbBehHeader":
    '表头取 label ?? title；单元格默认取 render(row) 或 String(row[key] ?? "")，空值变空串，未传 render 的对象字段会显示为 "[object Object]"。',
  "demo.docsB.tbBehColumnClass":
    'TableColumn.className 同时合入表头 th 与单元格 td 的基础类；传入 "text-end tabular-nums" 可让该列头与内容一起右对齐并等宽数字。',
  "demo.docsB.tbBehAria":
    '在 TableBase 内渲染 text-sm 表格，表头为 th scope="col"，行带细分隔线并含 sr-only 的 caption。TableColumn 无 thProps，aria-sort 需经 SortHeader 或自建表格处理。',
  "demo.docsB.tbBehInteractive":
    "interactive 等于 Boolean(onRowClick)，仅交互表格有悬停底色与手型指针。激活靠 tr 的 onClick（指针点击），键盘可达需在单元格内放可聚焦的 a 或 button。",
  "demo.docsB.tbBehShell":
    "TABLE_SHELL 用 overflow-x-auto 让宽表在外壳内横滚。因 overflow-y 随之变为 auto，stickyHeader 吸附外壳滚动口，需用 className（如 max-h-64）限定高度。",
  "demo.docsB.tbBehState": "Table 不持有排序、筛选、分页或选中状态；由宿主持有状态并先排好序、切好页再传入 rows。",
  "demo.docsB.tbMatSummary":
    "Table 是细线框内的哑光纸面数据表：不透明 bg-surface、柔和的 TABLE_TH 表头与 text-ink 单元格，不用玻璃或厚重阴影。",
  "demo.docsB.tbMatShell":
    "TABLE_SHELL（overflow-x-auto 圆角细边框 bg-surface）：裁切圆角的细线外框，同时承载内部横向滚动。",
  "demo.docsB.tbMatHead": "表头行：border-b border-line bg-surface-2/50（柔和浅底带把列名与数据行分开）。",
  "demo.docsB.tbMatTh":
    "表头单元格节奏：px-4 py-2.5 text-xs font-medium text-ink-3 —— 12px 中等字重暗墨标签配 16px 左右内边距。",
  "demo.docsB.tbMatTd":
    "单元格基底是 px-4 py-2 align-middle text-ink-2，Table 随后又合入 text-start text-ink，因此默认文字色最终为 text-ink。",
  "demo.docsB.tbMatFrag":
    "这四个片段与 TableBase / ProTable / ComparisonTable 共享，使家族所有表格保持一致的单元格节奏。",
  "demo.docsB.tbRelSortHeader": "配合 useSortState 三态循环使用的列排序按钮内容 SortHeader。",
  "demo.docsB.tbRelProTable": "需要更丰富工具栏/列能力时使用的更高层 ProTable 数据表组件。",
  "demo.docsB.tbRelComparison": "基于同一个 TableBase 渲染器的并排特性/方案对比表 ComparisonTable。",
  "demo.docsB.tbRelDescriptions": "适合单条记录属性表的键值描述列表 Descriptions（多行同构数据请用 Table）。",
  "demo.docsB.tbExAlignTitle": "自定义单元格渲染与数值右对齐",
  "demo.docsB.tbExAlignWhy":
    '数值列传 className="text-end tabular-nums" 使表头与数据右对齐并等宽数字；render 自定义单元格；只有 title 的列演示 label ?? title 回退。',
  "demo.docsB.tbExStickyTitle": "有界滚动口内的吸顶表头",
  "demo.docsB.tbExStickyWhy":
    'stickyHeader 配 className="max-h-40" 限制表格外壳高度，让不透明表头在 8 行数据内部滚动时吸顶。',
  "demo.docsB.tbExSortTitle": "宿主状态驱动的客户端排序表格",
  "demo.docsB.tbExSortWhy":
    "排序状态由宿主持有（useSortState），rows 在传入 Table 前已由宿主排好序，Table 内部不排序。",
  "demo.docsB.shWhen": "放在 th 内的可点击列名与方向箭头，只管展示与点击派发；排序状态放在 useSortState 或宿主状态里。",
  "demo.docsB.shVarActiveAsc":
    'sort.key === columnKey 且 sort.asc 为真：文字变琥珀 text-accent，显示 ArrowUp 图标，同时你在 <th> 上配 aria-sort="ascending"。',
  "demo.docsB.shVarActiveDesc":
    'sort.key === columnKey 且 sort.asc 为假：琥珀色文字配 ArrowDown 图标（调用方在 <th> 上设置 aria-sort="descending"）。',
  "demo.docsB.shVarIdle": "非当前排序列（含 sort.key 为 null）文字为 text-ink-3、悬停变 text-ink，且不渲染箭头。",
  "demo.docsB.shPropLabel": "按钮内箭头槽之前的可见列名内容（字符串或 ReactNode）。",
  "demo.docsB.shPropColumnKey":
    "列标识 K（推荐字符串字面量联合类型），点击时传给 onCycle，并与 sort.key 比较判断是否激活。",
  "demo.docsB.shPropSort":
    "当前 SortState<K>（{ key, asc }）。给所有列的 SortHeader 传同一对象，保证只有当前列显示琥珀色和箭头。",
  "demo.docsB.shPropOnCycle":
    "按钮点击时以本列 columnKey 调用的回调 (key: K) => void，通常直接接 useSortState 的 cycleSort。",
  "demo.docsB.shBehTriCycle":
    "useSortState 三击循环：新列 → 升序，同列再点 → 降序，第三次点 → { key: null, asc: true } 恢复自然未排序顺序。",
  "demo.docsB.shBehAria":
    "SortHeader 内部按钮不设 aria-sort（该属性只对 columnheader 有效）；请在包裹的 th 上自行写 aria-sort 为 ascending、descending 或 none。",
  "demo.docsB.shBehTableLabel":
    "TableColumn.label 收 ReactNode（可放 SortHeader），但 Table 不透传 thProps 也不设 aria-sort。需要排序语义时请用带 th aria-sort 的原生表格、TableBase 或 ProTable。",
  "demo.docsB.shBehOnlyProps":
    "SortHeader 只有上述四个属性（无 className、size 或 icon），间距与内边距请在父级 th 上设置，或用 label 自定义内容。",
  "demo.docsB.shBehButtonSkin":
    '基于 type="button" 的裸按钮，放在 form 内也不会触发表单提交；样式为 inline-flex、小间距与 text-control 中等字重。',
  "demo.docsB.shRelTable": "语义化 Table 表格壳 —— 需要表头带 aria-sort 时配合自定义 <th> 使用。",
  "demo.docsB.shRelProTable": "当手动表头不够用时，内置排序/列管线的完整 ProTable 表格组件。",
  "demo.docsB.shRelPagination": "用于排序后数据集分页窗口控制的 Pagination 分页组件。",
  "demo.docsB.shRelButton": 'SortHeader 内部表头按钮底层的 Button variant="bare" 原子。',
  "demo.docsB.shExCycleTitle": "带完整 aria-sort 的排序循环",
  "demo.docsB.shExCycleWhy":
    "原生表格在各排序 th 上写 aria-sort，仅当 sort.key 非空时重排数据；连续点三次表头恢复自然顺序。",
  "demo.docsB.shExTwoColTitle": "多列独立切换排序键",
  "demo.docsB.shExTwoColWhy": "初始按名称列升序；点击分类列会直接把 key 切到分类并先升序，再点一次才变降序。",
  "demo.docsB.mtWhen":
    "Meter 是 surface-2 轨道上的比例条，RingProgress 是配套圆形 SVG 进度环，适合紧凑的用量或待办读数；两者都是纯被动的比例展示。",
  "demo.docsB.mtVarProgressbar":
    'role="progressbar"（Meter 默认）表示朝已知目标推进的任务或流；传 ariaLabel 给轨道命名。',
  "demo.docsB.mtVarMeter": 'role="meter"：已知范围内静态标量测量值（配额用量、负载、容量），而非正在推进的任务。',
  "demo.docsB.mtVarMinFill":
    "最小可见填充百分比（默认 0 画真实 0%，不画虚假细线）；仅在图表需要最小圆点样式时传如 minFill={3}。",
  "demo.docsB.mtVarRing":
    "RingProgress 用 pathLength=100 的 SVG 圆弧绘制（dashoffset 直接是百分比），旋转 -90 度从 12 点钟方向起笔。",
  "demo.docsB.mtPropValue":
    "当前数值，计算 aria-valuenow 与填充比例前先钳制到 [0, max]，不会画出小于 0% 或大于 100% 的比例。",
  "demo.docsB.mtPropMax":
    "比例上限分母。当 max <= 0 时 Meter 直接返回 null，连轨道都不渲染（挂载前请自行确保分母有效）。",
  "demo.docsB.mtPropTrack":
    '轨道 span 的 Tailwind 类（默认 "h-1.5 w-24" 固定宽），需含高度与宽度/flex 类；自适应行宽传 "h-1.5 w-full" 或 "h-1.5 flex-1"。',
  "demo.docsB.mtPropFill":
    '内部填充条的背景类（默认 "bg-accent-strong"），字符串按类名合并，请传 bg-accent、bg-ok、bg-danger 等 token 类而非十六进制色值。',
  "demo.docsB.mtPropAria": "轨道角色的 aria-label，仅非空时写入；旁边已有可见文字起命名作用时可省略。",
  "demo.docsB.mtPropMinFill":
    "视觉填充下限百分比（0–100）：ratio = min(1, max(minFill / 100, clamped / max))。只抬高视觉下限，不改真实的 aria-valuenow。",
  "demo.docsB.mtPropRole":
    '轨道角色 "progressbar"（默认）或 "meter"，并始终带 aria-valuemin={0}、aria-valuemax={max} 与钳制后的 aria-valuenow。',
  "demo.docsB.mtInheritTrack":
    "Meter 没有 className 属性；轨道几何与底色用 trackClassName，填充颜色类用 fillClassName。",
  "demo.docsB.mtBehScaleX":
    "Meter 填充通过 transform scaleX(ratio) 缩放，配 dur-base ease-spring 液态弹簧过渡（回弹收敛、纯合成器无重排），并在自身背景色上叠加非颜色弯月面光层。",
  "demo.docsB.mtBehAriaClamp":
    "Meter 的 aria-valuenow 写未四舍五入的钳制值，并在角色 span 上带 aria-valuemin={0}、aria-valuemax={max}；外层为圆角裁切的 bg-surface-2 轨道。",
  "demo.docsB.mtBehRingProps":
    "RingProgress 属性：value（必填）、max=100（小于等于 0 时按 1 计）、size=16（像素属性，可被 className 覆盖）、strokeWidth=2.5（viewBox 单位）、trackClassName、fillClassName、ariaLabel 与 className。",
  "demo.docsB.mtBehRingCap":
    "RingProgress 仅在 pct 大于 0 时用圆头端点，0% 时用平头避免画出小圆点；填充走 stroke-* 类并过渡 stroke-dashoffset。",
  "demo.docsB.mtBehRingA11y":
    '不传 ariaLabel 时只渲染 aria-hidden 的装饰 svg；传入 ariaLabel 时用 role="progressbar" 的 span 包裹，带 aria-valuemin={0}、aria-valuemax={max} 与四舍五入的 aria-valuenow。',
  "demo.docsB.mtRelProgressBar": "固定在视口顶部的 2px 路由/加载细条，而非卡片内嵌比例表。",
  "demo.docsB.mtRelGauge": "带表盘刻度与刻线、面向仪表盘场景的完整图表级 GaugeChart。",
  "demo.docsB.mtRelStatistic": "常与 Meter 或 RingProgress 并排展示的 Statistic 大数字读数（含标签/单位/变化量槽）。",
  "demo.docsB.mtRelSparkline": "当趋势变化比当前比例更重要时使用的 Sparkline 紧凑历史走势线。",
  "demo.docsB.mtExRolesTitle": "静态 meter 与 progressbar 轨道对比",
  "demo.docsB.mtExRolesWhy":
    '同一几何的 Meter 分别演示 role="meter"（配额）与 role="progressbar"（任务），各带独立 ariaLabel，minFill 默认 0。',
  "demo.docsB.mtExRingTitle": "RingProgress 描边色阶与尺寸",
  "demo.docsB.mtExRingWhy":
    "用 stroke-accent-strong/ok/warning/danger 等 stroke-* 类给圆弧上色；独立展示的进度环传 ariaLabel 以获得 progressbar 语义。",
  "demo.docsB.setWhen":
    "SettingsCard、SettingRow、SectionLabel 是设置面板构件：在一张分隔纸卡内排布带图标块的行与右侧/堆叠控件。",
  "demo.docsB.setVarInline": "默认 SettingRow：sm 起左图标/文字、右控件的横向行，sm 以下堆叠为 gap-3 的纵向列。",
  "demo.docsB.setVarStacked":
    "stacked 保持标题行横向，children 放在下方 mt-4 sm:ps-14 区域（sm 起左缩 56px，对齐图标与间距之后的文字）。",
  "demo.docsB.setVarCardLabel":
    "SettingsCard 提供 divide-y 分隔线；SectionLabel 是 bg-surface-2 色带行，直接作为子项放在卡片内与 SettingRow 并列。",
  "demo.docsB.setPropIcon":
    "放在 40px 圆角琥珀浅底 IconTile 内的前置图标，建议传带 aria-hidden 的 size-4 lucide 图标。",
  "demo.docsB.setPropTitle": "主设置名称（ReactNode），以 text-sm font-medium text-ink 渲染。",
  "demo.docsB.setPropDesc": "标题下方的补充说明文字（text-xs leading-relaxed text-ink-3）；仅在为真值时渲染。",
  "demo.docsB.setPropChildren":
    "控件插槽（Switch、Select、Segmented 或读数）：横向行放右侧、堆叠模式放标题下方；只读信息行可省略。",
  "demo.docsB.setPropStacked":
    "为真值时强制把控件放到标签块下方；省略或为假时使用 sm 以下纵向、sm 及以上横向的响应式布局。",
  "demo.docsB.setTypes":
    "配套类型：SettingsCardProps 为 { children, className? }（外层卡片壳）；SectionLabelProps 为 { label, actions? }（带右侧槽的分区行）。",
  "demo.docsB.setInheritClass":
    "SettingRow 不接收 className，宽度与间距请放外层容器或用 SettingsCard 的 className（合在 CARD_FLAT 与 divide-y 之后）。",
  "demo.docsB.setBehShell":
    "SettingsCard 用 CARD_FLAT（圆角细边框、bg-surface、无投影）加 divide-y 与 overflow-hidden；分隔线来自父卡而非每行顶边框，且无入场动画。",
  "demo.docsB.setBehRowPad":
    "横向 SettingRow 用 px-5 py-5（sm:px-6）、悬停浅底与 sm:gap-8；堆叠模式保持相同内边距并用 mt-4 隔开下方内容。",
  "demo.docsB.setBehLabel":
    "SectionLabel 在 bg-surface-2 色带内渲染 text-xs 的 p 文本，不是 h3 标题，自身也不额外画分隔线。",
  "demo.docsB.setMatSummary":
    "平面哑光纸构件：CARD_FLAT 底配细分隔线与 ICON_TILE_SOFT 琥珀浅底图标块，在抽屉与设置面板中保持克制。",
  "demo.docsB.setMatCard":
    "CARD_FLAT = rounded-card border border-line bg-surface —— 适合密集列表和设置分组的免投影平面卡片层。",
  "demo.docsB.setMatTile":
    "ICON_TILE_SOFT 是居中圆形浅琥珀底配琥珀字；IconTile 在其上覆写为 rounded-xl 方角与 size-10 尺寸。",
  "demo.docsB.setMatFrag": "两个片段都来自 src/styles/fragments.ts 并在 SettingParts.tsx 内组合，直接复用即可。",
  "demo.docsB.setRelSwitch": "SettingRow 右侧子节点里最常用的布尔开关控件 Switch。",
  "demo.docsB.setRelSegmented": "适合放在堆叠 SettingRow 子节点里的紧凑选项模式选择器 Segmented。",
  "demo.docsB.setRelSelect": "用于内联或堆叠设置行的下拉选择控件 Select。",
  "demo.docsB.setRelSlider": "适合音量/亮度类数值滑动的 Slider 控件。",
  "demo.docsB.setExMixedTitle": "内联行、SectionLabel 与堆叠行组合",
  "demo.docsB.setExMixedWhy": "一张 SettingsCard 内放一条 SectionLabel 色带和三行 SettingRow（两行内联、一行堆叠）。",
  "demo.docsB.setExSwitchTitle": "SettingRow 内嵌实时 Switch 开关",
  "demo.docsB.setExSwitchWhy":
    "把 SettingRow 的 children 接成受控 Switch，在同一张分隔设置卡里表达即时生效的布尔偏好。",
  "demo.docsB.pbarWhen": "贴在浏览器视口顶部的 2px 琥珀细条，用于路由切换或不确定加载；卡片内比例条请改用 Meter。",
  "demo.docsB.pbarVarIndet":
    '省略 value（不确定态）：带 role="presentation" 与 aria-hidden 的三分之一宽滑块按 progress 关键帧滑动。',
  "demo.docsB.pbarVarDet": '传入 value（0–100）：确定性 role="progressbar"，宽度按百分比钳制并带平滑宽度过渡。',
  "demo.docsB.pbarPropValue":
    "可选 0–100 进度值；只要传入（value !== undefined，包括 0）就从默认的不确定模式切为确定模式。",
  "demo.docsB.pbarInheritClass":
    "className 合到外层固定轨道 div（h-0.5 bg-surface-2）上，可覆盖 h-*；内部填充条没有独立的类名属性。",
  "demo.docsB.pbarBehFixed":
    "两种模式都固定在视口顶部（fixed top-0 inset-x-0，z-70，高 2px）：ProgressBar 属于视口级控件，不占容器布局空间，层级高于 NavBar 与 Drawer。",
  "demo.docsB.pbarBehAria":
    '不确定模式用 role="presentation" 与 aria-hidden="true"（可在宿主区域配 aria-busy）；确定模式暴露 role="progressbar"、0–100 边界与四舍五入后的 aria-valuenow。',
  "demo.docsB.pbarBehMotion":
    "当 useMotionAllowed() 为 false 时，不确定模式改为静态满宽琥珀条，确定模式去掉宽度过渡，加载状态在无动画下依然清晰可见。",
  "demo.docsB.pbarMatTokens":
    "轨道与填充沿用 bg-surface-2 与 bg-accent-strong 令牌底色；确定态填充带圆润弯月面前沿与非颜色光学顶光，不加玻璃模糊。",
  "demo.docsB.pbarRelMeter": "用于卡片与行内比例的 Meter 内嵌比例表（区别于视口固定细条）。",
  "demo.docsB.pbarRelSkeleton": "用于首屏内容形状占位、而非全局顶部进度条的 Skeleton 骨架屏。",
  "demo.docsB.pbarRelPingDot": "紧凑运行/流状态行内使用的 PingDot 在线指示灯。",
  "demo.docsB.skWhen":
    "来自 tokens/skeleton.css 的 .zjs-skeleton 占位条，在异步文本、卡片或列表返回前预留精确布局空间。",
  "demo.docsB.skVarClass":
    '通过 cn() 在默认 block h-4 w-full 上覆盖尺寸与圆角，例如传 "h-5 w-2/3" 或 "size-10 rounded-full"。',
  "demo.docsB.skVarChildren":
    '可选 children 透传到内部 span（横条很少用到），所有内容都处于 aria-hidden="true" 的装饰节点内。',
  "demo.docsB.skInheritClass":
    "SkeletonProps 只有 className 和 children，没有 width、height、radius、variant 或 animated；几何全由 Tailwind 类决定。",
  "demo.docsB.skBehAria":
    'Skeleton 固定渲染带 aria-hidden="true" 的 span。请在父级区域用 aria-busy="true" 表达忙碌，并用骨架外的文本 live region 播报状态。',
  "demo.docsB.skBehCss":
    "皮肤来自 tokens/skeleton.css 的 .zjs-skeleton 及 ::after 扫光动画，并非 fragments.ts 片段；未引入 tokens 样式表时骨架无扫光效果。",
  "demo.docsB.skBehMotion":
    "扫光透明度受 --skeleton-sweep-alpha 控制：减弱动效或 MotionProvider 关闭时停止扫光，但保留静态哑光骨架底面，加载轮廓不消失。",
  "demo.docsB.skBehBench":
    "Playground 初始 loading=true，1800ms 后切到完成内容并卸载本页全部骨架，点击 Replay 重播。宿主应在数据到达后替换骨架，并保持尺寸一致避免布局偏移。",
  "demo.docsB.skRelSpinner":
    "来自 atoms 骨架与加载页的 Spinner 小圆环（行内短等待）与 Skeleton 块（内容形状占位）搭配说明。",
  "demo.docsB.skRelProgressBar": "用于页面级导航等待的视口顶部琥珀加载细条。",
  "demo.docsB.skRelStatistic": "加载完成后呈现的 Statistic 数值读数 —— 骨架占位应对齐它的几何尺寸。",
  "demo.docsB.ufWhen":
    "统一的运行结算尾行：左侧柔和模型胶囊，中间隐藏滚动条的图标指标簇，右侧可选守卫提示与固定结局标记。",
  "demo.docsB.ufVarModel":
    'model={{ name, title?, icon? }} 渲染 max-w-56 的中性柔和徽标，默认 BrainCircuit 图标，名称带 dir="auto" 并单行截断。',
  "demo.docsB.ufVarSegments":
    "segments 以图标加已格式化数值直接排在行内，各项外包一层以 seg.title ?? seg.label 命名的 Tooltip 展示解释。",
  "demo.docsB.ufVarHalt":
    "halt={{ label, detail?, icon? }} 显示警告色守卫提示（默认 Flag 图标），完整 detail 收进 Tooltip 以免撑宽元信息行。",
  "demo.docsB.ufVarOutcome":
    "outcome={{ tone, text, icon? }} 在尾部渲染 shrink-0 结局标记（ok/warn/danger/neutral），使截断或拒答等状态始终可见。",
  "demo.docsB.ufPropModel":
    "模型信息 { name, title?, icon? } 或 null；仅当 model?.name 非空时渲染胶囊，model 为空或省略时不显示。",
  "demo.docsB.ufPropSegments":
    "UsageSegment 数组（key、icon、title、label、value），在同一个横向滚动器中按数组序渲染；value 需预先格式化（如用 formatTokens）。",
  "demo.docsB.ufPropHalt": "对象或 null；仅当 halt.detail 为真值且不等于 halt.label 时才挂载解释用的 Tooltip。",
  "demo.docsB.ufPropOutcome":
    '结局对象 { tone: "ok"|"warn"|"danger"|"neutral", text, icon? } 或 null，固定在指标滚动区之外的最右端。',
  "demo.docsB.ufInheritClass":
    "className 合到外层 zjs-print-hide 行容器上；放在 flex 父容器里请保持 full-width 与 min-w-0 以便内部滚动器收缩。",
  "demo.docsB.ufBehScoller":
    "整行不换行：左侧指标簇横向滚动、隐藏滚动条并保留触屏滑动；右侧 outcome 在滚动区之外固定收缩，不会被滚出视野。",
  "demo.docsB.ufBehTones":
    "outcome.tone 只映射字色（ok/warn/danger/neutral 对应 text-ok/text-warning/text-danger/text-ink-3）；文字标签始终显示，颜色不是唯一信号。",
  "demo.docsB.ufBehFormat":
    'formatTokens 对百万级加 M、千级加 k 并最多保留 1 位小数，其余原样转字符串，如 1,000,000 输出 "1M"、128,400 输出 "128.4k"。',
  "demo.docsB.ufBehAdapter":
    "buildTokenUsageView(input, t) 生成 model、segments 与 outcome：内置 i18n 标签，缓存率取 cacheHitPercent 或由 cached/input 计算，status 映射为色调，支持 formatTokens 与 labels 覆盖。",
  "demo.docsB.ufMatSummary":
    "安静的元信息行：模型用中性柔和徽标，token 用等宽数字，解释放玻璃 Tooltip，警告/危险墨色只留给截停与结局。",
  "demo.docsB.ufMatScroll":
    "SCROLLBAR_NONE 隐藏 Firefox 与 webkit 滚动条，使左侧指标簇保留横滑能力而不露出滚动条外观。",
  "demo.docsB.ufMatBadge":
    '模型名胶囊用 tone="neutral"、variant="soft" 的 Badge（bg-surface-2 text-ink-2），呈低调的弱色元信息。',
  "demo.docsB.ufMatFrag":
    "SCROLLBAR_NONE 由 UsageFooter.tsx 从 fragments.ts 导入；Badge 与 Tooltip 则直接组合对应的标准组件。",
  "demo.docsB.ufRelAiFooter":
    "把 finish/haltReason/AiUsage 协议字段映射到 UsageFooter 上的 AI 域适配组件 AiRunFooter。",
  "demo.docsB.ufRelRunHeader": "位于运行卡片与尾部指标上方的 RunHeader 运行标题行（含计数与尾部槽）。",
  "demo.docsB.ufRelProgressBar": "工作进行中、尾行尚未结算前使用的页面顶部进度条 ProgressBar。",
  "demo.docsB.ufExTokensTitle": "模型胶囊、token 指标段与正常结局",
  "demo.docsB.ufExTokensWhy":
    "在 segments 里传经 formatTokens 格式化的数值并配说明性 Tooltip 标题，右端放正向的 ok 结局印章。",
  "demo.docsB.ufExHaltTitle": "守卫截停提示与警告结局",
  "demo.docsB.ufExHaltWhy":
    "halt.label 保持行内简短，完整守卫说明放在 halt.detail 的 Tooltip 中，并搭配 warn 色调结局。",
  "demo.docsB.txtWhen":
    "用于界面与行内文案的排版原子，基于 token 字轨、字号阶梯与墨色语义，免去手写散乱的尺寸和颜色类名。",
  "demo.docsB.txtVarSerif": 'font="serif" 配 lg 及以上尺寸：适合引言、卡片副标题与展示标题的衬线语态。',
  "demo.docsB.txtVarSans": 'font="sans"（默认）用于界面正文，常配 size="sm"（默认）或 "base" 与 tone="ink" / "ink-2"。',
  "demo.docsB.txtVarMono": 'font="mono" 配 tone="ink-3"、size="xs"：用于日期、计数、token 读数等 12px 机器元信息行。',
  "demo.docsB.txtVarTone":
    "语义色 token：ink/ink-2/ink-3、accent/accent-hover、danger、warning 与 ok，不用十六进制色值。",
  "demo.docsB.txtPropChildren": "文本内容节点（必填 ReactNode），原样渲染在所选标签内部。",
  "demo.docsB.txtPropSize": "TextSize 字号档位。虽然还有 micro/chip 更小档，家族注释把 xs（12px）定为信息文字下限。",
  "demo.docsB.txtPropTone": 'TextTone 语义墨色（默认 "ink"）。accent 色适合强调/纸面链接，不适合大段正文。',
  "demo.docsB.txtPropWeight": "400/500/600/700 字重档（normal、medium、semibold、bold）；省略时继承父级字重。",
  "demo.docsB.txtPropFont": '字体轨道："sans"（UI，默认）、"serif"（编辑部衬线）或 "mono"（元信息与代码）。',
  "demo.docsB.txtPropItalic":
    "斜体开关（默认 false）：拉丁字符用真斜体，同时 CSS font-synthesis: weight 避免中文被伪斜体拉伸。",
  "demo.docsB.txtPropAs":
    '渲染标签："span"（默认行内）、"p"（段落）或 "div"（块级盒）；不输出标题标签，标题请用 SectionHeading。',
  "demo.docsB.txtInheritClass":
    "className 合并到所选标签的尺寸/颜色/字重/字体类之后，便于叠加调用方的布局与间距工具类。",
  "demo.docsB.txtRelIcon": "用于在 Text 标签旁搭配等尺寸图标的 Icon 包装原子。",
  "demo.docsB.txtRelStatistic": "带标签/单位/变化量组合的 Statistic 数值读数（区别于普通文字段落）。",
  "demo.docsB.txtRelSectionHeading": "当文字是章节标题而非正文时使用的语义化 SectionHeading。",
  "demo.docsB.txtRelProse": "用于构建期 HTML 长文阅读的 Prose 完整文章排版表面。",
  "demo.docsB.txtExTitle": "四条家族排版声线示例",
  "demo.docsB.txtExWhy": "在同一组默认语义墨色上展示衬线编辑部声线、无衬线正文、等宽元信息与琥珀强调文字。",
  "demo.docsB.icnWhen":
    "把图标（常为 lucide svg）放进固定正方形盒并明确装饰或带标签语义；图标自身需点击时请改用 IconButton。",
  "demo.docsB.icnVarDecorative":
    '省略 label：外层渲染 aria-hidden="true" 且无 role —— 适合放在已经表达含义的可见文字旁边。',
  "demo.docsB.icnVarLabelled": '传入非空 label：外层渲染 role="img" aria-label={label} 供读屏器识别。',
  "demo.docsB.icnVarSizes":
    "五档数值尺寸阶梯：3（12px）、3.5（14px）、4（16px，默认）、4.5（18px）、5（20px），映射到对应 size-* 类。",
  "demo.docsB.icnPropChildren":
    "图形节点（ReactNode）—— 传一个 lucide 图标元素即可。直接子元素中的 <svg> 会被 [&>svg]:size-full 约束为填满正方形盒。",
  "demo.docsB.icnPropSize":
    "IconSize 数值键（3 | 3.5 | 4 | 4.5 | 5）—— 既不是 Tailwind 字符串类名，也不接受任意像素数字。",
  "demo.docsB.icnPropLabel":
    '无障碍名称；非空 label 会把根节点从 aria-hidden 装饰 span 切换为 role="img" 并带 aria-label。',
  "demo.docsB.icnInheritClass": "className 合在正方形外层容器的 flex 居中、防收缩、[&>svg]:size-full 与尺寸类之后。",
  "demo.docsB.icnBehSquare":
    "外层类带 [&>svg]:size-full 与 shrink-0，使默认 24px 的 lucide svg 填满容器且不会在 flex 行中被挤扁。",
  "demo.docsB.icnBehInnerAria":
    'Icon 不改内部子图标的 props；传 label 时建议保留 lucide 子图标上的 aria-hidden="true"，避免读屏器重复播报。',
  "demo.docsB.icnRelIconButton": "当图形需要触发操作（可点击按钮）时使用的 IconButton。",
  "demo.docsB.icnRelServiceIcon": "展示第三方服务品牌图标而非通用 UI 图形时使用的 ServiceIcon。",
  "demo.docsB.icnRelTypography": "与装饰性 Icon 并排搭配的 Text 文本原子。",
  "demo.docsB.icnExTitle": "带标签与装饰性图标尺寸",
  "demo.docsB.icnExWhy":
    '带 label 的独立图标获得 role="img"；旁边不同尺寸示例省略 label 作纯装饰，含义由相邻文字说明。',
  "demo.docsB.secWhen":
    "本页组合三个区块构件：SectionHeading（rule/plain 标题）、EmptyState（卡片或裸提示）与 Typewriter（逐字显现）。API 表列 SectionHeading，其余两者见 types 与 behavior。",
  "demo.docsB.secVarRule":
    'variant="rule"（默认）：mono 序号、serif 标题（level 2 为 text-xl sm:text-2xl）、细线延伸至边缘及细线后、Heading 外的 META hint；与 plain 共享标题内核。',
  "demo.docsB.secVarPlain":
    'variant="plain"：列表页头部密度，mono 序号、更大 serif 标题（level 2 为 text-2xl sm:text-3xl）、下方描述与右侧 hint/actions；className 落根节点，id 与 scroll-mt-20 在标题上。',
  "demo.docsB.secVarLevels":
    "level 2（默认）是章节标题字号，level 1 是页标题字号（粗体）；as 可独立改 HTML 标签而保留该档视觉样式。",
  "demo.docsB.secPropTitle": "标题节点（必填 ReactNode），始终渲染；需要标题可缺省的场景请用 EmptyState。",
  "demo.docsB.secPropLevel": "视觉与默认语义级别：2（默认 h2）或 1（h1），同时决定两种变体的字号与字重。",
  "demo.docsB.secPropAs":
    '显式标签覆盖 "h1" | "h2" | "h3" | "p"，默认 level=1 用 h1 其余用 h2；as="p" 则输出非标题文本。',
  "demo.docsB.secPropVariant": '"rule"（默认细线通边的展示节奏）或 "plain"（列表页标题块）。决定哪些插槽真正被渲染。',
  "demo.docsB.secPropEyebrow":
    "标题前的琥珀棕 mono 序号/眉标，在 rule 与 plain 中都统一用 font-mono text-sm font-medium text-accent。",
  "demo.docsB.secPropEn": "标题后方的小号英文等宽眉标，使用 EYEBROW 类（传空或省略即不显示）。",
  "demo.docsB.secPropHint":
    "标题旁的弱色辅助信息，用 META 渲染在 Heading 元素之外，不混入标题的无障碍名称；rule 中在细线后，plain 中在 actions 旁。",
  "demo.docsB.secPropDesc":
    '标题下方的暗色说明行（mt-1 max-w-2xl text-sm text-ink-2）—— 仅在 variant="plain" 中渲染；rule 变体会忽略 description。',
  "demo.docsB.secPropActions":
    '尾部按钮/胶囊插槽 —— 仅在 variant="plain" 中与 hint 一起显示在右侧（rule 变体不渲染 actions）。',
  "demo.docsB.secPropId": "放在 Heading 标签上的 DOM id（适合 aria-labelledby 或锚点跳转目标）。",
  "demo.docsB.secInheritClass":
    "两种变体的 className 都合并到外层根容器；锚点 id 与 scroll-mt-20 始终落在内部 Heading 元素上。",
  "demo.docsB.secBehEmptyProps":
    'EmptyState 属性：icon（置于 56px 浅底圆盘）、eyebrow、title（空值不渲染）、line、children、action（单个居中动作位）、hint、heading（默认 "h2"，整页标题用 "h1"）、id、progress、bare 与 className。',
  "demo.docsB.secBehEmptyProgress":
    "EmptyState 默认包在居中卡片壳内，bare=true 时为普通居中段。total > 0 时显示 label 与 Meter，否则显示静态 0 进度条；仅当 cancelLabel 与 onCancel 同时提供时显示取消按钮。",
  "demo.docsB.secBehTypewriter":
    "Typewriter 首帧即挂载全部字符，未显示字符以 visibility: hidden 占位，锁定平衡换行（data-next 标记光标位置）。减弱动效下立即显示全部文字，无光标与定时器。",
  "demo.docsB.secMatSummary":
    "SectionHeading 与 EmptyState 组合哑光纸面卡、bg-line 细线、mono META/EYEBROW 标签与琥珀浅底图标圆盘，不用玻璃。",
  "demo.docsB.secMatEyebrow":
    "EYEBROW（mono、xs、大写、宽字距 text-ink-3）用于 SectionHeading 的 en 标签与 EmptyState 眉标。",
  "demo.docsB.secMatMeta":
    "hint 读数在两个变体中都用 META（mono、text-xs、text-ink-3）；序号统一为琥珀 mono，en 标签统一用 EYEBROW。",
  "demo.docsB.secMatCard":
    "CARD = rounded-card border border-line bg-surface paper-optics shadow-card —— EmptyState 在 bare=false 时的默认卡片外壳。",
  "demo.docsB.secMatTile":
    "ICON_TILE_SOFT = 柔和琥珀圆盘底（bg-accent-soft text-accent），用于 EmptyState 的 56px 图标圆盘。",
  "demo.docsB.secMatFrag":
    "EYEBROW 与 META 供 SectionHeading.tsx 使用，CARD 与 ICON_TILE_SOFT 供 EmptyState.tsx 使用，均为导出片段。",
  "demo.docsB.secRelSectionOutline": "用于文档目录大纲的 Reader & TOC 阅读布局（区别于区块标题外观）。",
  "demo.docsB.secRelNotFound": '在 PAPER_CARD 内使用 bare EmptyState 且 heading="h1" 搭建的 404 页面组合 NotFound。',
  "demo.docsB.secRelDetailHeader": "带封面/操作/元信息/标签插槽与页面 h1 的完整详情页头部 DetailHeader。",
  "demo.docsB.secExPlainTitle": "带眉标、右侧提示与 as 覆盖的 plain 标题",
  "demo.docsB.secExPlainWhy":
    'level={2} 配合 as="h3" 保留 2xl 衬线视觉样式但输出 h3 标签；hint 与 description 在 plain 变体中正常渲染。',
  "demo.docsB.secExRuleTitle": "默认 rule 细线通边标题",
  "demo.docsB.secExRuleWhy":
    '默认 variant="rule" 显示琥珀 mono 序号、h2 与延伸至右侧的细线，细线后放 META hint；description 与 actions 仅在 plain 中渲染。',
  "demo.docsB.pcWhen":
    "精选作品纸卡：单个包裹链接内放平直 PAPER_CARD（0° 倾斜、无胶带），配比例封面、元信息、衬线标题与截断简介。",
  "demo.docsB.pcVarPhi": 'mediaAspect="phi"（默认）：封面用 aspect-phi（var(--aspect-phi)，约 1.618:1）比例盒。',
  "demo.docsB.pcVarWide": 'mediaAspect="wide"：封面用 21:9 横幅比例，替代紧凑网格中深层的 [&_.aspect-phi] 覆盖写法。',
  "demo.docsB.pcVarCompact":
    "compact 收紧正文内边距（px-2 pt-3 pb-2），标题改 text-base、描述 text-xs、首字母 text-4xl（默认 text-sm / text-5xl）。",
  "demo.docsB.pcVarCover":
    "传 image 时渲染带兜底的 Image 原子（cover 裁切，640×396）；省略时渲染带大首字母与 shortName 的品牌纸面封面。",
  "demo.docsB.pcPropTitle":
    '卡片标题字符串（必填）。同时决定封面简称 shortName（" - " 或 " — " 分隔符之前的部分）与品牌封面首字母。',
  "demo.docsB.pcPropLink": "传给外层链接组件（linkComponent，默认 BareLink）的目标 href。",
  "demo.docsB.pcPropIndex":
    "必填从 0 开始的序号，在 mono 元信息行里按 String(index + 1) 补零成两位显示（0 显示为 01）。",
  "demo.docsB.pcPropMediaAspect": '"phi"（默认 aspect-phi 1.618:1）或 "wide"（aspect-[21/9] 21:9 横幅）。',
  "demo.docsB.pcPropHeading": '卡片标题标签："h2"（列表页默认）或 "h3"（放在 h2 区块内时）。',
  "demo.docsB.pcPropCompact": "紧凑皮肤开关（默认 false），收紧封面字号、内边距以及标题/描述字号。",
  "demo.docsB.pcPropShowDate": "是否在描述下方显示日期行，仅当 showDate 与 date 同时成立时渲染（默认 true）。",
  "demo.docsB.pcPropDescription":
    "可选简介用 line-clamp-2 截到两行，外面套 flex-1 容器以避免 flex 布局破坏 webkit 行截断。",
  "demo.docsB.pcPropImage":
    "可选封面地址传给 Image 原子，并配 size-full 的 className 与 fallbackClassName，加载失败也不改封面几何。",
  "demo.docsB.pcPropDomain": "可选域名标签，显示在元信息行竖向 Divider 之后（长域名自动省略号截断）。",
  "demo.docsB.pcPropDate": "可选日期字符串，显示在描述下方（受 showDate 控制）。纯文本原样渲染，组件不做日期格式化。",
  "demo.docsB.pcPropLinkComponent":
    "内部路由的 SPA 链接组件，默认 BareLink。接收 className（group group-lift block h-full rounded-card）与 href。",
  "demo.docsB.pcInheritClass":
    "className 合在外层 Link（a）上而非内部 article，适合网格项对齐；内层 article 保持 PAPER_CARD 纸面壳。",
  "demo.docsB.pcBehIconMap":
    "图标按链接自动分流：匹配 http(s) 开头渲染 ExternalLink（外部资源），其余渲染 ArrowUpRight（家族内部跳转）。",
  "demo.docsB.pcBehLift":
    "外层 Link 带 group-lift、内层卡片带 group-lift-face，只在精细指针悬停时抬起加投影（不在 focus-within、触屏或减弱动效触发）；卡面为 0° 无胶带纸卡。",
  "demo.docsB.pcBehConcentric":
    "同心圆角封面：article 内边距 p-2（8px），封面圆角用 calc(var(--radius-card) - 0.5rem)，内圆角加内缩等于外半径（17 - 8 = 9px）。",
  "demo.docsB.pcBehCoverText":
    "无图封面按空格加连字符或破折号切分标题取 shortName，首字用大号琥珀衬线字显示，下方配宽字距等宽 shortName。",
  "demo.docsB.pcMatSummary":
    "纯纸面内容卡：平直 PAPER_CARD 哑光光学与接触阴影、悬停 shadow-pop，配衬线标题与 mono 元信息。",
  "demo.docsB.pcMatCard": "PAPER_CARD = rounded-card bg-paper paper-optics shadow-card —— 阅读/展示卡片的棉纸纸基。",
  "demo.docsB.pcMatTitle":
    "CARD_TITLE 衬线标题样式（随 compact 调小字号，并带 group-hover:text-accent 链接悬停强调）。",
  "demo.docsB.pcMatMeta": "补零序号 + 域名行以及可选日期行的 META 等宽字体样式。",
  "demo.docsB.pcMatFrag": "这三个片段由 ProjectCard.tsx 直接导入，在内容卡片上保留 paper-optics 纸面材质。",
  "demo.docsB.pcRelProfile": "用于人物与组织身份的 ProfileCard 名片（区别于项目卡片）。",
  "demo.docsB.pcRelScenesProfile": "带更丰富结构化字段的实体资料场景卡。",
  "demo.docsB.pcRelDetailHeader": "点击 ProjectCard 后进入的详情页头部区块 DetailHeader。",
  "demo.docsB.pcRelPostList": "适合以文字为主的条目纵向细线列表 PostList（区别于封面卡片网格）。",
  "demo.docsB.pcExWideCompactTitle": "21:9 宽幅紧凑封面配 h3 标题卡片",
  "demo.docsB.pcExWideCompactWhy":
    'mediaAspect="wide" 加 compact 且不传图时，封面为 21:9 品牌字封面，标题保持 h3 以嵌在 h2 章节下。',
  "demo.docsB.tabsWhen":
    "在同一 APG 标签列表内核上切换平级面板。若只是原地过滤而不对应 tabpanel，请用 Segmented 或 ToggleGroup。",
  "demo.docsB.tabsVarUnderline":
    "underline（默认）：裸 TabButton 行（px-4 py-2 text-control）配琥珀底线指示条，典型的搜索结果标签样式。",
  "demo.docsB.tabsVarPill":
    "pill：圆角描边胶囊，激活项为实心琥珀（bg-accent-strong 配 text-accent-contrast），未激活项为 border-line。",
  "demo.docsB.tabsVarTouch":
    "touch：外层为 TABLIST 壳（rounded-2xl border bg-surface p-2），内部 SEGMENT_TOUCH 单元在窄屏整格换行不重叠。",
  "demo.docsB.tabsVarStandalone":
    '单独使用 TabButton（无 role="tab"）时渲染 aria-pressed 切换按钮，用于过滤胶囊而非标签页。',
  "demo.docsB.tabsPropTabs":
    "标签描述数组 { id, label, icon?, title?, badge?, key?, controls? }，泛型 Id extends string。",
  "demo.docsB.tabsPropSelected":
    "当前选中的标签 id（受控）。若 selected 不匹配任何 tab.id，则首个标签获得漫游 tabIndex=0 兜底。",
  "demo.docsB.tabsPropOnSelect":
    "回调 (id: Id, event: MouseEvent | KeyboardEvent) => void，在鼠标点击以及方向键/Home/End 键盘移动时都会触发（自动激活）。",
  "demo.docsB.tabsPropVariant": '在同一套 APG 行为内核上的皮肤选择："underline" | "pill" | "touch"。',
  "demo.docsB.tabsPropIdPrefix": '把每个标签按钮的 id 设为 idPrefix + "-" + tab.id，供对应面板设置 aria-labelledby。',
  "demo.docsB.tabsPropAriaLabel": 'role="tablist" 容器上的 aria-label；传入它可给标签组一个清晰的无障碍名称。',
  "demo.docsB.tabsInheritClass":
    "className 合到 tablist 外壳：underline 与 pill 为 flex 行（pill 多 gap-2），touch 用 TABLIST；三者默认都不带横向滚动类。",
  "demo.docsB.tabsBehKeyboard":
    "三种变体共用 APG 键位：右/下循环下一项，左/上循环上一项，Home/End 跳首末项；每次移动都 preventDefault、聚焦目标标签并调用 onSelect(nextId, event)。",
  "demo.docsB.tabsBehAria":
    '在 Tabs 内拿到 role="tab" 时设置 aria-selected 与 tabIndex={0|-1} 而不设 aria-pressed；单独使用时省略 aria-selected 并设 aria-pressed={selected}。',
  "demo.docsB.tabsBehIcon":
    'TabIcon = ComponentType<{ className?: string }> | ReactNode。Tabs.tsx 计算 iconClass = variant === "pill" ? "size-4 shrink-0" : "size-3.5 shrink-0"，并传入 iconClassName = variant === "underline" ? undefined : iconClass：pill 图标拿到 "size-4 shrink-0"，touch 图标拿到 "size-3.5 shrink-0"，underline 传 undefined 从而回退到 TabButton 默认参数（"mt-[3px] size-3.5 shrink-0"）。组件型图标直接渲染 <Icon className={iconClassName} />；非组件的 ReactNode 图标渲染在 <span aria-hidden="true" className={cn("inline-flex shrink-0 items-center justify-center", iconClassName)}> 内 —— 外层 span 承担尺寸布局盒，内部自定义图标自身类不被覆盖。',
  "demo.docsB.tabsBehControls":
    'tab.controls 透传为 aria-controls，tab.badge 在所有变体中都跟在文字后。配合 idPrefix 与宿主自绘的 role="tabpanel"（id 取 tab.controls）使用；面板由宿主渲染。',
  "demo.docsB.tabsBehReveal":
    "选中项或数量变化时，Tabs 找到最近的横向滚动容器并用 scrollBy({ left }) 把选中标签滚入视口，不动页面纵向滚动，并按 motionAllowed 选择平滑或即时滚动。",
  "demo.docsB.tabsBehTabButton":
    'TabButton 收 icon、必填 label、selected=false、badge、indicator=true 与 iconClassName（默认 "mt-[3px] size-3.5 shrink-0"），不含 children；底线指示条切换透明度。',
  "demo.docsB.tabsMatSummary":
    "纸面上的三种形态：素纸细琥珀下划线、实心琥珀胶囊印章，以及内凹 TABLIST 底托里的琥珀分段单元。",
  "demo.docsB.tabsMatTablist":
    "TABLIST = flex flex-wrap gap-1.5 rounded-2xl border border-line bg-surface p-2 —— touch 变体的整格换行底托。",
  "demo.docsB.tabsMatTouch": "SEGMENT_TOUCH 单元基础几何（按内容基准伸展的单元格），配合 ACTIVE / IDLE 状态皮肤。",
  "demo.docsB.tabsMatActive":
    "SEGMENT_TOUCH_ACTIVE：bg-accent-strong font-medium text-accent-contrast —— 选中分段上的实心琥珀印泥填充。",
  "demo.docsB.tabsMatIdle":
    "SEGMENT_TOUCH_IDLE：text-ink-2 hover:bg-surface-2 hover:text-ink —— 底托内安静的哑光未选中单元。",
  "demo.docsB.tabsMatFrag":
    "这四个片段由 Tabs.tsx 导入且只用于 touch 变体；underline 和 pill 直接给 TabButton 配类名。",
  "demo.docsB.tabsRelSegmented": "不带 tabpanel ARIA、用于选项/模式切换的 Segmented 分段选择器。",
  "demo.docsB.tabsRelToggleGroup": "用于格式化或单/多筛选控制的 ToggleGroup 按压开关组。",
  "demo.docsB.tabsRelSideNav": "适合设置/侧边栏的竖向 SideNav 分区导航替代方案。",
  "demo.docsB.tabsRelDropdown": "当视图数量多到标签条放不下时使用的 Dropdown 下拉菜单替代方案。",
  "demo.docsB.tabsExPillTitle": "带计数徽章的 pill 标签",
  "demo.docsB.tabsExPillWhy":
    '受控 selected 状态配合 variant="pill" 与每个标签的 badge 节点；方向键可循环移动并自动激活。',
  "demo.docsB.tabsExTouchTitle": "连接真实 tabpanel 的 touch 标签",
  "demo.docsB.tabsExTouchWhy":
    '通过 idPrefix 与 tab.controls 把每个 role="tab" 与宿主渲染的 role="tabpanel" 用 id 和 aria-labelledby 双向关联。',
  "demo.docsB.pnWhen": "详情页底部的上一篇/下一篇相邻文章卡片，方便读者在同一分区内连续阅读。",
  "demo.docsB.pnVarPair": "prev 与 next 同时提供时，sm 起为两列网格（以下为单列），prev 靠起始侧、next 靠结束侧对齐。",
  "demo.docsB.pnVarBoundary":
    "只传一侧时：缺 prev 在第 1 列放空 span，让 next 仍在第 2 列对齐末端；缺 next 则第 2 列留空。",
  "demo.docsB.pnVarHrefs": '传了 hrefFor 时优先用它生成完整 URL，否则回退为 hrefBase + slug + "/"。',
  "demo.docsB.pnPropPrev": "上一篇文章对象 { slug, title }，由宿主的相邻查询算出；PostNav 自身不推断前后关系。",
  "demo.docsB.pnPropNext": "下一篇相邻文章 { slug: string; title: string }，系列末尾可省略。",
  "demo.docsB.pnPropHrefBase":
    '省略 hrefFor 时拼在 slug 前的前缀路径 —— 默认拼接为 hrefBase + slug + "/"，若希望路径分段请确保 hrefBase 以 "/" 结尾。',
  "demo.docsB.pnPropHrefFor":
    "可选链接构造函数 (item) => string，返回完整地址以覆盖 hrefBase + slug 默认拼接，适合哈希路由或查询参数。",
  "demo.docsB.pnPropLink": "宿主 SPA 链接组件（LinkComponent），默认 BareLink；接收 href 与卡片 className。",
  "demo.docsB.pnPropLabels":
    '可选覆盖 { nav?: string; prev?: string; next?: string } —— 默认取内置目录 t("post.nav")、t("post.prev")、t("post.next")。',
  "demo.docsB.pnInheritClass":
    "className 合到外层 nav（默认为 print-hide、mt-12、上下网格与顶部分隔线），间距紧凑时可传 mt-4 等覆盖 mt-12。",
  "demo.docsB.pnBehNull": "prev 与 next 都未传时返回 null，在列表边界不产生空 DOM 或多余空 nav 地标。",
  "demo.docsB.pnBehLabels":
    "上一篇眉行左对齐放 ArrowLeft 与标签，下一篇眉行放标签与 ArrowRight 并加 text-end，使标题与箭头一起右对齐。",
  "demo.docsB.pnBehPrint": "固定带 print-hide、mt-12 顶边框与 pt-8：相邻文章链接属于交互控件，打印时隐藏。",
  "demo.docsB.pnMatSummary":
    "PostNav 链接是带悬停抬起（CARD_HOVER_LIFT）的纸面卡，悬停边框偏琥珀色，眉行用 mono META。",
  "demo.docsB.pnMatLift":
    "CARD_HOVER_LIFT 组合 CARD、纸面抬起与悬停阴影过渡，本组件内再叠加 p-4 与 hover:border-accent。",
  "demo.docsB.pnMatMeta": "META 样式用于每张卡片截断标题上方的 prev/next 方向眉行。",
  "demo.docsB.pnMatFrag": "CARD_HOVER_LIFT 与 META 由 PostNav.tsx 从 fragments.ts 导入。",
  "demo.docsB.pnRelBreadcrumb": "位于文章顶部、向上返回层级结构的面包屑路径（区别于平级相邻文章）。",
  "demo.docsB.pnRelPostList": "计算 PostNav 前后相邻项所依据的完整文章列表 PostList。",
  "demo.docsB.pnRelBareLink": "省略 linkComponent 时 PostNav 链接默认使用的 BareLink 纯锚点组件。",
  "demo.docsB.pnExTitle": "自定义链接的相邻文章对",
  "demo.docsB.pnExWhy": "用 hrefFor 生成哈希安全 URL，并以拦截点击的 linkComponent 保证查看示例时不会跳出页面。",
  "demo.docsB.agWhen":
    '记录 SearchBox variant="field" 且 singleLine={false} 的多行自动增长纯文本框（AutoGrowTextarea 退役后的统一方案），与搜索/聊天共用同一 TipTap 引擎。',
  "demo.docsB.agVarField":
    'variant="field" 在 INPUT field-optics 圆角壳内放通用 TipTap 输入框，不带 role="searchbox"、form search 角色或默认放大镜。',
  "demo.docsB.agVarGrow":
    "field 传 singleLine={false} 时，外壳由 min-h-10 居中切到 min-h-16 顶对齐并随内容长高，到达 maxHeight 后内部滚动。",
  "demo.docsB.agVarPlain":
    'variant="field" 下 format 默认 "text"：字面 *、#、< 保持纯文本，不做 Markdown 转义也不按 HTML 解析。',
  "demo.docsB.agVarVsCapsule":
    "capsule 是 h-12 搜索表单（放大镜、清除与实心提交圆钮）；field 则是无搜索装饰的通用内凹输入壳。",
  "demo.docsB.agPropValue": "受控文本值（必填 string），配合 onChange 更新状态；组件没有 defaultValue 属性。",
  "demo.docsB.agPropOnChange":
    '每次编辑器内容更新时触发的回调 (value: string) => void，回传序列化文本（field format="text" 时为纯文本）。',
  "demo.docsB.agPropVariant":
    '"capsule"（默认 h-12 搜索表单）、"panel"（无 form 的描边过滤框）、"bare"（无壳输入面）或 "field"（通用 INPUT 文本框）。',
  "demo.docsB.agPropFormat":
    '"markdown" 或 "text"：缺省在 field 上为 "text"，其他变体走 TipTap 默认；singleLine=true 时始终输出 getText()。',
  "demo.docsB.agPropSingleLine":
    "按 singleLine ?? !isBareVariant 解析：field 默认 true（单行），bare 默认 false；多行自动增长需显式传 singleLine={false}。",
  "demo.docsB.agPropMaxHeight":
    'CSS max-height 长度值（如 "120px"、"8rem"），不是 Tailwind 类名；透传给 TipTapEditor 作行内最大高度，超出后内部纵向滚动。',
  "demo.docsB.agPropPlaceholder":
    '占位提示文字：field 变体默认为空字符串 ""，其他变体默认 t("search.placeholder")；用 field 时建议显式传入。',
  "demo.docsB.agPropLabel":
    '编辑区域的 aria-label（默认 t("search.inputLabel")），只设无障碍名称，不在输入框上方渲染可见标签。',
  "demo.docsB.agPropInvalid":
    '无效态（默认 false）：外壳焦点环切到 INPUT_INVALID（danger 边框与光环 token），并在编辑器上设 aria-invalid="true"。',
  "demo.docsB.agPropDisabled":
    "禁用态（默认 false）把 TipTap 设为不可编辑而不重建实例，同时外壳加 pointer-events-none opacity-40。",
  "demo.docsB.agPropPrefix":
    '仅 variant="field" 使用的前置插槽（放在 size-4 图标的弱色收缩槽内）；panel 与 capsule 画默认放大镜并忽略它。',
  "demo.docsB.agPropSuffix":
    "尾部插槽（单位文字或图标，ReactNode），位于清除按钮之前，包在 shrink-0 text-ink-3 [&>svg]:size-4 容器内。",
  "demo.docsB.agPropHideSubmit":
    "仅 capsule 变体生效的开关（默认 false），隐藏琥珀提交圆钮；field 变体始终不渲染该圆钮。",
  "demo.docsB.agInheritClass":
    "className 合到 SearchBox 最外层包裹 div（包住输入框壳与联想 Popover），不直接加在内部 INPUT 外壳上。",
  "demo.docsB.agBehSingleDefault":
    "field 变体下默认 singleLine=true、toolbar=false、compact=true（取自非 bare 变体）；只有传 singleLine={false} 才开启多行增长。",
  "demo.docsB.agBehTipTap":
    "底层为 TipTapEditor：多行纯文本 onChange 用 blockSeparator 换行输出，不转义 # 或 *；singleLine=true 通过 transformPastedText 把粘贴换行压成空格。",
  "demo.docsB.agBehClear":
    '非 panel 变体在 value 非空时显示 X 清除按钮。传了 onClear 则只调 onClear()（宿主需自行清空 value），否则调 onChange("") 并打开面板；两条路径后都重新聚焦输入框。',
  "demo.docsB.agBehSubmit":
    "提供 onSubmit、未禁用且非输入法组合态时，单行/panel/capsule 按 Enter 提交，多行 field 需 Ctrl/Cmd+Enter；Shift+Enter 换行。提交时关闭面板并调用 onSubmit(value)。",
  "demo.docsB.agBehFocusOpen":
    "根容器 onFocus 在非 panel 变体且未禁用时打开建议，onBlur 仅在焦点同时离开根容器与浮层时关闭；仅在非 panel 变体、已打开且有建议或 footer 时显示面板。",
  "demo.docsB.agMatSummary":
    "field 变体用内凹纸面：INPUT 的 field-optics 光学层、rounded-field 圆角描边与 surface 底，加 INPUT_FOCUS_WITHIN 焦点环；不用玻璃，也不是胶囊形。",
  "demo.docsB.agMatInput":
    "INPUT 片段：field-optics 内凹材质、rounded-field 圆角、细边框、bg-surface 纸面底、px-3 与 text-sm 墨色字，禁用时禁指针并 40% 透明。",
  "demo.docsB.agMatFocus":
    "INPUT_FOCUS_WITHIN 片段：常态细线边框、悬停边框加深，focus-within 时边框变为琥珀色并带 2px 半透明琥珀外环，围绕整个输入组。",
  "demo.docsB.agMatInvalid": "INPUT_INVALID 外壳：60% 危险色边框，聚焦时改为纯危险色边框并带 2px 淡危险色外环。",
  "demo.docsB.agMatFrag":
    "这三个 INPUT 片段都在 SearchBox.tsx 内导入并组合 —— 请谨慎用 className 覆盖以免破坏光学外壳。",
  "demo.docsB.agRelSearchBox": "完整 SearchBox 演示页，包含 capsule、panel、bare 以及 field 全部变体。",
  "demo.docsB.agRelInput": "同一 INPUT 外壳上的原生单行 <input> 原子 Input，适合简单单行值。",
  "demo.docsB.agRelTextarea": "明确需要非 TipTap 原生 textarea 语义时使用的 <textarea> 原生原语 Textarea。",
  "demo.docsB.agRelInlineEdit":
    '同样基于 INPUT + INPUT_FOCUS_WITHIN 与 TipTap format="text" 构建的行内编辑器 InlineEdit。',
  "demo.docsB.agExGrowTitle": "多行纯文本自动增长字段",
  "demo.docsB.agExGrowWhy":
    'singleLine={false} 配 field 默认纯文本格式与 maxHeight="7rem"：字面 # 与 * 原样保留，长到限高后内部滚动。',
  "demo.docsB.agExSingleTitle": "带前缀与提交回调的单行 field",
  "demo.docsB.agExSingleWhy":
    "field 上 singleLine 默认 true，普通 Enter 即触发 onSubmit（带输入法保护），prefix 展示前置图标。",
  "demo.docsB.capWhen": "显示长列表前 cap 项，把剩余尾部折叠在同一 flex 容器里的一枚计数胶囊或展开按钮之后。",
  "demo.docsB.capVarMore": 'variant="more"（默认）：独立的满宽 mt-2 行按钮（CapMoreButton），显示展开/收起文字。',
  "demo.docsB.capVarCount":
    'variant="count"：内联 +N 胶囊（CapChip）与前排行项同处一行流，展开后变为左箭头加收起文案。',
  "demo.docsB.capVarReverse": "最新在前模式：头部展示末尾 cap 项的倒序结果，尾部放更早的剩余项。",
  "demo.docsB.capPropItems":
    "源数组 T[]（类型为非只读数组，但组件不会改它；reverse 用 [...items].reverse() 拷贝后反转）。",
  "demo.docsB.capPropRenderItem":
    "行渲染函数 (item, index) => ReactNode；index 按算式计算原数组下标（不用 indexOf），开启 reverse 时依然是原索引。",
  "demo.docsB.capPropCap": "折叠前在头部展示的项目数量（组件默认 4 —— 注意上方 Playground 示例覆盖成了 3 和 2）。",
  "demo.docsB.capPropExpanded":
    "受控展开状态 —— 仅当 expanded !== undefined 时列表才受控。传入布尔值并在 onToggle 里更新它。",
  "demo.docsB.capPropOnToggle":
    "胶囊或按钮点击时的回调 (next: boolean) => void。只传它仍走内部状态更新；同时传 expanded 才完全受控。",
  "demo.docsB.capPropReverse": "最新在前开关（默认 false），反转展示顺序同时保留 renderItem 原索引换算。",
  "demo.docsB.capPropListRole":
    '为 true 时给唯一根容器加 role="list"，让头部和尾部里的 li 共享同一个列表父级（默认 false）。',
  "demo.docsB.capInheritClass":
    'headClassName 作用在最外层根容器（无内层 head 包装）：含 "flex" 时原样作为根类名，否则接在 "flex flex-col " 后。tailClassName 作用于尾部 Collapse 内的 div。',
  "demo.docsB.capBehOneRow":
    "头部项、尾部 Collapse 与开关是同一根 flex 容器的直接子节点，因此在 flex-wrap 下展开的尾部会并入同一换行流而不另起整行。",
  "demo.docsB.capBehUnmount":
    "尾部放在设了 unmountAfterHide 的 Collapse 中，收起时从 DOM 卸载而不只是折高，收起项不可聚焦也查不到。",
  "demo.docsB.capBehChip":
    "CapChip 在 hidden 小于等于 0 时返回 null，否则渲染带 aria-expanded 的裸按钮：收起显示 +N，展开显示旋转 ChevronLeft 与收起文案；未传 chipClassName 时用 CAP_CHIP_CLASS。",
  "demo.docsB.capBehMore":
    "CapMoreButton 文案取 labels.showMore/showLess 或内置 ai.decision 对应键。CapList 不传 labels 也不暴露该属性；需自定义文案时请直接用 CapMoreButton。",
  "demo.docsB.capMatSummary":
    "CapList 自身不带可见外壳；样式来自你的 renderItem 节点与匹配家族元信息行的小型描边切换按钮。",
  "demo.docsB.capMatChipOutline":
    "CHIP_OUTLINE_SM 是 12px 描边胶囊基础片段，参与组成 CapChip 的默认 CAP_CHIP_CLASS（idle 为 border-line text-ink-3）。",
  "demo.docsB.capMatFrag": 'CHIP_OUTLINE_SM 位于 fragments.ts，由 variant="count" 使用的 CapChip.tsx 组合。',
  "demo.docsB.capRelClampReveal": "针对单段文字截断与展开而不是列表条目封顶的 ClampReveal。",
  "demo.docsB.capRelCollapse": "CapList 内部用来包裹尾部的高度过渡 Collapse 底层折叠原语（支持 unmountAfterHide）。",
  "demo.docsB.capRelTag": "在 CapList renderItem 中常用于标签云场景的 Tag 原子。",
  "demo.docsB.capExCountTitle": "count 变体内联 +N 计数胶囊",
  "demo.docsB.capExCountWhy":
    "6 个条目配 cap={3} 时 hidden=3，一枚 +3 的 CapChip 与前列项同处 flex-wrap 流并原地展开其余 3 项。",
  "demo.docsB.capExMoreTitle": "受控 reverse 最新在前列表",
  "demo.docsB.capExMoreWhy":
    "展开态归宿主的 expanded/onToggle；reverse={true} 先展示最新 2 条，renderItem 拿到的仍是原数组索引。",
  "demo.docsB.dhWhen":
    "长文或项目详情页的统一头部：衬线 h1 主标题，配左缘对齐的封面、操作、导语、元信息、标签与尾部插槽。",
  "demo.docsB.dhVarActions":
    "actions（常放 ExportActions 或 PrintButton）位于标题右侧的打印隐藏容器内，打印输出时自动不显示。",
  "demo.docsB.dhVarMeta": "meta（日期、统计、标签）显示在导语下方的 META_ROW 等宽行；其下方的 tags 槽通常放 TagList。",
  "demo.docsB.dhVarPrint":
    "配合 printDocument 给正文加 [data-print-source] 标记：DetailHeader 的头部控件留在该打印区域之外。",
  "demo.docsB.dhPropTitle":
    "必填标题字符串，渲染为页面 h1（serif text-3xl sm:text-4xl bold tracking-editorial）；同一页面只用一个页面 h1。",
  "demo.docsB.dhPropCover": "可选封面节点，渲染在 <header> 内、标题行正上方。",
  "demo.docsB.dhPropActions":
    "右侧操作区节点（如 TOOLBAR 玻璃胶囊样式的 ExportActions），由 DetailHeader 包进打印隐藏的弹性收缩容器。",
  "demo.docsB.dhPropDesc":
    "可选导语段落字符串（string 类型，不是 ReactNode），位于标题行下方，样式 max-w-2xl text-base leading-relaxed text-ink-2。",
  "demo.docsB.dhPropMeta": "可选元信息节点包在 META_ROW（flex-wrap、mono、xs、弱墨色、mt-5 与自适应行列间距）里。",
  "demo.docsB.dhPropTags":
    "可选标签行插槽（ReactNode，如 TagList 或胶囊行），紧跟 meta 之后渲染，自身不加额外外边距容器。",
  "demo.docsB.dhPropChildren": "可选头部尾部插槽（如主要 CTA 按钮组），渲染在 tags 之后。",
  "demo.docsB.dhInheritClass":
    'className 合到外层 header（mt-8 mb-10 border-b pb-8）上；嵌在已有页头下时可传 className="mt-0" 去掉顶部外边距。',
  "demo.docsB.dhBehSlots":
    "header 内插槽顺序固定：cover、标题 h1 与 actions、description、meta、tags、children；各插槽按真值独立渲染，空字符串的 description/meta 不渲染。",
  "demo.docsB.dhBehH1":
    "标题固定为 h1（无 level 属性），用 text-3xl sm:text-4xl 衬线编辑字距；header 带底部细线与 mt-8、pb-8、mb-10 节奏。",
  "demo.docsB.dhBehExport":
    "Playground 把 ExportActions（来自 print 子路径）放进 actions，并用 data-print-source 包住正文；交互按钮放在该区域之外以保持打印干净。",
  "demo.docsB.dhMatSummary": "不套外框的纸面头部：衬线大标题、底部细线与 mono 元信息行，让正文直接接在同一张纸面上。",
  "demo.docsB.dhMatMetaRow":
    "META_ROW：可换行的 mono xs 元信息行（mt-5、text-ink-3、行列间距自适应），窄屏下自动换行不横向溢出。",
  "demo.docsB.dhMatFrag": "META_ROW 由 DetailHeader.tsx 从 fragments.ts 导入；其余插槽保留调用方自己的类名。",
  "demo.docsB.dhRelExport": "专为 DetailHeader actions 插槽设计的 ExportActions 导出操作组（来自 ./print）。",
  "demo.docsB.dhRelPrintButton": "只需要单个打印按钮时使用的独立 PrintButton 组件。",
  "demo.docsB.dhRelBreadcrumb": "位于 DetailHeader 上方、用于深层详情路由的面包屑 Breadcrumb。",
  "demo.docsB.ieWhen": "点击后把展示标题原地换成纯文本编辑器而无需弹窗；保存或取消可自行关闭，也兼容宿主条件挂载写法。",
  "demo.docsB.ieVarOneLine":
    "autoGrow=false（默认）：单行模式（TipTap singleLine，Enter 保存），字段右侧并排确认/取消 IconButton。",
  "demo.docsB.ieVarAutoGrow": "autoGrow=true：多行文稿草稿 —— Enter 插入换行，Ctrl/Cmd+Enter 保存。",
  "demo.docsB.ieVarFooter":
    "footer 渲染函数用自定义底部区域替换默认 ✓× 图标行并显示在字段下方，保留自动聚焦全选与键盘行为。",
  "demo.docsB.iePropValue":
    "初始提交值字符串，经 useState(value) 初始化内部草稿；挂载后再改 value 不会重置正在编辑的内容。",
  "demo.docsB.iePropOnSave":
    "确认时以去掉首尾空白的草稿调用，空串或纯空白不会触发；宿主通常在此回调里卸载 InlineEdit。",
  "demo.docsB.iePropOnCancel":
    "Escape 或取消按钮触发的可选回调。InlineEdit 取消时总会自行关闭会话，宿主无需仅为关闭而卸载它。",
  "demo.docsB.iePropLabel": "必填无障碍标签，同时传给 TipTap 的 label 与经 editableProps 设置的编辑器 aria-label。",
  "demo.docsB.iePropPlaceholder": "可选占位提示文字，透传给 TipTapEditor 的 Placeholder 扩展（省略为空）。",
  "demo.docsB.iePropAutoGrow":
    "多行开关（默认 false），联动 singleLine={!autoGrow}、行/列布局以及 Enter 或 Ctrl/Cmd+Enter 提交。",
  "demo.docsB.iePropMaxLength":
    "最大字符数按 Unicode 码点截断（Array.from），仅在非输入法组合输入与 compositionend 时执行，不拆散代理对也不在组合途中改写受控文本。",
  "demo.docsB.iePropFooter":
    "自定义底栏渲染函数 (draft, commit) => ReactNode，显示在输入框下方并替代默认 ✓× 图标；保留空的 w-11 槽位，使文字宽度与展示态一致。",
  "demo.docsB.iePropSurface":
    '"field"（默认）用 INPUT 光学壳并保持展示与编辑几何一致，右侧固定 w-11 槽放铅笔或 ✓×。"line" 为透明底线输入，继承周围字体排印与基线。',
  "demo.docsB.iePropOpen":
    "受控展开态（与 onOpenChange 配对）：传入后 open 为唯一数据源，内部状态不覆盖它；打开与关闭请求只触发 onOpenChange(next)。",
  "demo.docsB.iePropDefaultOpen":
    "open 非受控时的初始展开态（默认 true：直接进入编辑器，保存或取消后自行收回）。传 defaultOpen={false} 则先显示裸按钮触发器，点击后开启新会话。",
  "demo.docsB.iePropOnOpenChange":
    "打开或关闭请求（点触发器、Enter/Ctrl+Enter 保存、Escape 或取消）触发并传下一个布尔值；非受控下作通知，受控下作状态 setter。",
  "demo.docsB.iePropTriggerLabel":
    "展示态裸按钮触发器的 aria-label（默认取 label）；当 label 很长或一页有多个 InlineEdit 时，可传更短或专属的触发器名称。",
  "demo.docsB.ieInheritClass":
    "className 在展示与编辑两种状态合并到同一外层容器；line 表面保持 leading-[inherit] 与相同内边距、底线，让字体或行高类同样作用于触发文字与编辑器。",
  "demo.docsB.ieBehFocus":
    "打开 InlineEdit 时以最新 value 挂载新会话，自动聚焦并用 DOM Range 全选草稿，保存或取消即卸载；宿主按 {editing && <InlineEdit/>} 条件渲染同样直接进入编辑态。",
  "demo.docsB.ieBehTrim":
    "提交先对草稿 trim，空串直接返回不保存，onSave 不会收到首尾空白或纯空白值；草稿 trim 后为空时默认确认按钮同时禁用。",
  "demo.docsB.ieBehKeys":
    "TipTap 的 onKeyDownCapture 对每个按键先 stopPropagation 以免触发宿主快捷键，遇输入法组合态（isComposing 或 keyCode 229）提前返回，组合用 Enter/Escape 不触发保存或取消。",
  "demo.docsB.ieBehKeyRules":
    "Escape 阻止冒泡、调用可选 onCancel 并关闭（不连带关闭外层 Modal）。Enter 在 Ctrl/Cmd 或非 autoGrow 且非 Shift 时经 onSave(next) 保存；Shift+Enter 换行，均先过输入法组合保护。",
  "demo.docsB.ieBehFormat":
    '内部编辑器固定为 format="text"、toolbar={false}、singleLine={!autoGrow}，editableProps 带 dir="auto"，纯文本中的 * 或 # 不会加 Markdown 转义。',
  "demo.docsB.ieMatSummary":
    "field 模式下 ✓× 收在 INPUT 壳右侧 44px 槽内，.zjs-editor-inplace 去掉段落底边距使展示与编辑对齐；line 模式直接在文字底线上编辑，无框体装饰。",
  "demo.docsB.ieMatInput":
    "展示触发器与编辑外壳共用 fieldShellClass（INPUT + INPUT_FOCUS_WITHIN）；编辑器占 flex-1，✓× 放进与铅笔同宽的固定 w-11 右槽。",
  "demo.docsB.ieMatIcons":
    '确认/取消按钮使用 IconButton size="sm" 原子（确认 text-accent、取消默认色），而不是裸文字链接。',
  "demo.docsB.ieMatFrag": "INPUT 与 INPUT_FOCUS_WITHIN 来自 src/styles/fragments.ts，与 SearchBox、Input 共用。",
  "demo.docsB.ieRelInput": "不需要查看/编辑形态切换时使用的常驻原生单行 Input。",
  "demo.docsB.ieRelSearchBox": "用于搜索、数量与常驻提示输入的 SearchBox field 变体。",
  "demo.docsB.ieRelAutoGrow": '基于 SearchBox variant="field" 的常驻多行纯文本自动增长输入框。',
  "demo.docsB.ieRelTipTap": "包含幽灵补全、@提及和 markdown 格式的完整 TipTapEditor 引擎文档。",
  "demo.docsB.grpWhen": "浮动工具栏、虚拟键盘标题或面板把手上的六点抓握标记，只作可拖动视觉提示，自身不处理拖拽逻辑。",
  "demo.docsB.grpVarDots": "固定 10×14 画布与 viewBox，画两列三行共 6 个 r=1.2 圆点（cx 2/8，cy 2/7/12）。",
  "demo.docsB.grpVarColor":
    '颜色只来自 fill="currentColor"，自身没有任何类名 —— 从父级 text-* 文字颜色类继承（如 text-ink-3 或 text-accent）。',
  "demo.docsB.grpBehZeroProps":
    "GripDots 不接收任何参数，也没有 Props 类型，传 className、size 等会报 TS 错误且运行时被忽略。请在外层包一层控制尺寸与样式的 span 或 div。",
  "demo.docsB.grpBehAria": '根 svg 始终 aria-hidden="true" 纯装饰；无障碍名称与键盘移动方式请设在可拖动容器上。',
  "demo.docsB.grpBehDrag":
    "配合 hooks 中的 useDragPosition 挂在父级元素上，并加 touch-none select-none，拖动时更顺滑且不被文字选中打断。",
  "demo.docsB.grpRelSortable": "完整拖拽排序列表组件 SortableList，行拖拽把手常用 GripDots 作标记。",
  "demo.docsB.grpRelKeyboard": "标题栏拖拽把手带 GripDots 与关闭按钮的 VirtualKeyboard 浮动窗口。",
  "demo.docsB.grpRelFloatPanel": "常与 GripDots 拖拽标题栏搭配的浮动浮层 FloatPanel。",
  "demo.docsB.fpWhen":
    "锚定悬停/预览面板，经 portal 挂到 document.body，不被祖先裁剪或 transform 影响；纸面预览底配悬停宽限回调与平滑退场。",
  "demo.docsB.fpVarRoleGroup": 'role="group"（默认）：内部可放链接或按钮的被动预览容器，用 ariaLabel 给分组命名。',
  "demo.docsB.fpVarRoleButton":
    'role="button" 配 onClick 时整块面板作为一个动作（如跳转来源），在根节点按 Enter/Space 同样触发 onClick。',
  "demo.docsB.fpVarPortal":
    "Portal 挂到 container ?? document.body，定位 fixed、层级 z-90，使视口坐标与浮层叠放次序可预期。",
  "demo.docsB.fpPropPanel":
    "FloatPanelState（{ x, y, w }）或 null；属性键必填，关闭请显式传 panel={null} 而非省略该属性。",
  "demo.docsB.fpPropKeep":
    "必填鼠标移入回调 () => void，取消待执行的关闭定时器，使鼠标从触发器移上面板时面板保持打开。",
  "demo.docsB.fpPropCloseSoon":
    "必填鼠标移出回调 () => void，启动宿主的离开宽限计时（useFloatPanel 中为 120ms）而非立即关闭。",
  "demo.docsB.fpPropOnEscape":
    "Escape 处理函数 —— 传入后同时启用 useOverlayLayer 顶层 Escape 栈与本地 Escape 阻止冒泡。",
  "demo.docsB.fpPropOnClick": "面板根节点激活回调：只响应根节点本身的点击或 Enter/Space，不因内部子按钮/链接冒泡触发。",
  "demo.docsB.fpPropAriaLabel": '面板根节点上的 aria-label（role="button" 或 role="group" 时强烈建议传入）。',
  "demo.docsB.fpPropRole": '面板根节点 ARIA role："group"（默认，预览内容）或 "button"（整块作为可点击操作）。',
  "demo.docsB.fpPropTabIndex":
    '根节点 tabIndex（默认 -1，可编程 focus 但不在 Tab 序列；role="button" 需要 Tab 停靠时可传 0）。',
  "demo.docsB.fpPropContainer":
    "Portal 目标元素（默认 document.body）。在顶层原生 dialog/浮层容器内部使用时传入对应容器。",
  "demo.docsB.fpPropChildren": "面板主体内容（ReactNode）—— 预览正文、带手柄头部与关闭控件等。",
  "demo.docsB.fpInheritClass": 'className 合并到 portal 挂载的 fixed 面板 div 的 "fixed z-90"、PANEL 与动画类之后。',
  "demo.docsB.fpBehExit":
    "lastPanelRef 保留最后一个非空 panel，useExitPresence 驱动退场。panel 设为 null 时先播放 paper-out 动画，期间 pointer-events-none 且 inert，结束后卸载。",
  "demo.docsB.fpBehPosition":
    "FloatPanel 直接按 x/y/w 像素值写 left/top/width，不做边界钳制。需要自动避让可配 useFloatPanel()，或自行把坐标限制在视口内（如工作台留 8px 边距）。",
  "demo.docsB.fpBehHook":
    "useFloatPanel() 返回 panel、openPanel、keepPanel、closeSoon 与 close。openPanel 钳制横坐标并在锚点上/下方定位；closeSoon 启动 120ms 关闭定时器，keepPanel 取消它；触发器与面板都应接这两个回调。",
  "demo.docsB.fpBehClickGuard":
    "仅当传入 onClick 且 event.target === event.currentTarget 时，Enter/Space 才触发面板点击，内部按钮与链接不会误触面板。",
  "demo.docsB.fpBehEscape":
    "Escape 同时走共享浮层栈（trapFocus: false）与本地未拦截的 onKeyDown（阻止冒泡并调 onEscape）。不启用焦点陷阱，方便焦点在触发器与面板间移动。",
  "demo.docsB.fpMatSummary":
    "不透明纸面预览卡（PANEL：bg-surface、rounded-panel、shadow-pop），在复杂背景上靠实色纸底保证文字可读而不靠模糊。",
  "demo.docsB.fpMatPanel":
    "PANEL = rounded-panel border border-line bg-surface shadow-pop —— 更紧凑圆角与浮起阴影的纸面浮层。",
  "demo.docsB.fpMatMotion":
    "进场使用 animate-paper-in，退场使用 animate-paper-out —— 纸页落定的淡入微动而非玻璃折射动画。",
  "demo.docsB.fpMatFrag": "PANEL 由 FloatPanel.tsx 从 src/styles/fragments.ts 导入。",
  "demo.docsB.fpRelTooltip": "适合简短非交互提示的 Tooltip 气泡（区别于富内容预览面板）。",
  "demo.docsB.fpRelPopover": "点击锚定、适合常驻交互内容的 Popover 浮层（区别于悬停宽限面板）。",
  "demo.docsB.fpRelContextMenu": "按指针坐标打开的右键 ContextMenu（区别于按锚点矩形定位的悬停预览）。",
  "demo.docsB.blWhen":
    "零默认样式的原生 a 包装器，桥接 LinkProps（驼峰 ariaCurrent/ariaLabel）与原生锚点属性，是家族导航组件默认的 linkComponent 兜底。",
  "demo.docsB.blVarLinkProps":
    'LinkProps 简写属性：ariaCurrent（"page" | "location" | "step" | "true"）与 ariaLabel 映射为 aria-current / aria-label 属性。',
  "demo.docsB.blVarNative":
    "原生锚点属性透传：target、rel、download、style、data-* 与 aria-* 等属性通过 {...rest} 直接转发。",
  "demo.docsB.blVarUnstyled": "零默认样式：文字颜色、下划线、字体、内边距与悬停状态 100% 由调用方通过 className 提供。",
  "demo.docsB.blPropHref": "目标地址字符串（继承自 LinkProps 的必填项）。BareLink 只写原生 href，不做 SPA 路由解析。",
  "demo.docsB.blPropAriaCurrent":
    'aria-current 的驼峰别名，按 rest["aria-current"] ?? ariaCurrent 取值渲染；同传时 rest 里的原生属性优先。',
  "demo.docsB.blPropAriaLabel": 'aria-label 的驼峰别名 —— 以 aria-label={rest["aria-label"] ?? ariaLabel} 渲染。',
  "demo.docsB.blPropOnClick":
    "原生链接点击回调，接收完整 MouseEvent 以便 preventDefault；BareLinkProps 刻意排除 LinkProps 中不带参数的窄签名。",
  "demo.docsB.blInheritClass": "className 原样透传给 a，不经 cn 合并也不加基础类；BareLink 自身不带任何样式类。",
  "demo.docsB.blBehJsx":
    "先展开 {...rest}，再写显式 className、href、onClick、title 与 aria-current/aria-label（rest 中已有值时优先），内容作为 children 输出。",
  "demo.docsB.blBehContract":
    "遵循 LinkComponent 契约，内部取 linkComponent ?? BareLink 并传 LinkProps；BareLink 负责把驼峰 ariaCurrent/ariaLabel 转成真实 DOM 属性。",
  "demo.docsB.blBehSpa":
    "BareLink 不含路由逻辑。需客户端跳转并兼容新标签时，给宿主组件传 linkComponent，渲染路由 Link 或自行判断修饰键与按键的 a。",
  "demo.docsB.blRelButton": "用于非导航类动作（命令、开关等）的按钮组件；纯地址跳转应使用链接而非按钮。",
  "demo.docsB.blRelBreadcrumb": "省略 linkComponent 时 Breadcrumb 链接默认使用的底层组件。",
  "demo.docsB.blRelPostNav": "基于 LinkComponent ?? BareLink 渲染相邻文章链接的 PostNav。",
  "demo.docsB.blRelSideNav": '通过 LinkComponent 传递 ariaCurrent="page" 的 SideNav 链接行。',
  "demo.docsB.blExTitle": "调用方自定义字体的无样式锚点",
  "demo.docsB.blExWhy":
    'BareLink 只给语义链接与 ARIA 别名；琥珀下划线来自调用方 className，当前链接用 ariaCurrent="page" 标记。',
  "demo.docsB.capPropVariant":
    '"more"（默认在下方显示 Show more/Show less 按钮）或 "count"（在换行流内显示 +N 内联计数胶囊）。',
  "demo.docsB.bdgWhen":
    "被动的状态标记，用于色调、计数与短标签而非动作触发。需要点击动作或可交互胶囊时请用 Button 或 CHIP_* 按钮配方。",
  "demo.docsB.bdgVarTone":
    "tone（5 个值）：neutral、accent、ok、danger、warning —— 映射到各色调专属 Badge 片段的语义色族。",
  "demo.docsB.bdgVarVariant":
    "variant（3 个值）：soft（柔和浅色底，默认）、solid（高对比实心印）或 outline（透明底细线描边）。",
  "demo.docsB.bdgVarSize":
    'size："sm"（默认 min-h-6 = 24px 胶囊）或 "xs"（min-h-5 = 20px 紧凑行内读数，内边距与行高更紧）。',
  "demo.docsB.bdgVarBench":
    'Workbench 模型把 tone 默认设为 "accent"（琥珀胶囊），Badge 组件自身默认为 "neutral"；代码片段省略的是组件默认值 neutral / soft / sm / false。',
  "demo.docsB.bdgPropTone": '语义色调族：BadgeTone = "neutral" | "accent" | "ok" | "danger" | "warning"。',
  "demo.docsB.bdgPropVariant": '填充/描边材质变体：BadgeVariant = "soft" | "solid" | "outline"。',
  "demo.docsB.bdgPropSize": '高度/密度档位：BadgeSize = "sm" | "xs"（sm 为 min-h-6，xs 为 min-h-5 leading-4）。',
  "demo.docsB.bdgPropMono":
    "给文字 span 添加 font-mono 等宽字形用于数字/编码，同时保持完全相同的色调底面、内边距和高度。",
  "demo.docsB.bdgPropChildren": "必填胶囊内容（ReactNode）—— 渲染在 <span> 内的文字、数字或小节点。",
  "demo.docsB.bdgInheritClass":
    "className 在 BADGE 基础、尺寸、mono 与 TONES 片段之后最后经 cn() 合并，调用方工具类在冲突时优先。",
  "demo.docsB.bdgBehSpan":
    "Badge 只渲染被动 span，不带 role、tabindex、onClick、disabled 或 dot 属性。需要圆点/图标语义请组合 children 或改用 StatusChip。",
  "demo.docsB.bdgBehMatrix":
    "全部 15 种样式来自 fragments.ts 的静态查表 TONES[variant][tone]（soft/solid/outline 乘 5 种 tone），不拼动态类名或内联任意色值。",
  "demo.docsB.bdgBehXs":
    'size="xs" 在基础 BADGE 之后经 tailwind-merge 合入 min-h-5 与更紧的间距、行高，干净覆盖原尺寸。',
  "demo.docsB.bdgMatSummary":
    "Badge 是纸面哑光色调标记：soft 用浅底 token，solid 用实色填充配对比字色，outline 用细线描边配彩色字；不用玻璃、阴影或扫光。",
  "demo.docsB.bdgMatBase":
    "BADGE = inline-flex min-h-6 items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium —— 共享 12px 胶囊几何。",
  "demo.docsB.bdgMatSoft":
    "BADGE_SOFT_ACCENT = bg-accent-soft text-accent（soft 家族规律：*-soft 底配对应语义文字色）。",
  "demo.docsB.bdgMatSolid":
    "BADGE_SOLID_ACCENT = bg-accent-strong text-accent-contrast —— 琥珀实色面配 accent-contrast 对比墨色。",
  "demo.docsB.bdgMatOutline":
    "BADGE_OUTLINE_ACCENT = border border-accent-strong/40 text-accent —— 透明底配同色调细线描边。",
  "demo.docsB.bdgMatFrag":
    "15 个 BADGE_* 片段都从 src/styles/fragments.ts 导出并由 Badge.tsx 引用；样式 token 的 chips 页也直接展示它们。",
  "demo.docsB.bdgRelButton": "当元素是触发动作而非显示状态时，请使用 Button（胶囊印或描边按钮）。",
  "demo.docsB.bdgRelTag": "用于分类标签与可移除标签的 Tag 原子。",
  "demo.docsB.bdgRelMeta": "不带胶囊底面、用于日期/计数/安静元信息的 Meta 等宽读数原子。",
  "demo.docsB.bdgExMatrixTitle": "soft 与 outline 色调面展示",
  "demo.docsB.bdgExMatrixWhy": "纯被动的 Badge span 按语义色调展示 soft 与 outline 皮肤 —— 零按钮零事件处理器。",
  "demo.docsB.bdgExMonoTitle": "等宽数值读数与 xs 紧凑尺寸",
  "demo.docsB.bdgExMonoWhy": "mono={true} 保持原有色调面不变并把字形切为等宽，此处与 20px 高度的 xs 尺寸胶囊并排展示。",
  "demo.docsB.avWhen":
    "圆形身份头像：src 加载成功显示照片，缺失或失败时回退到自定义 fallback 或 name 的首个字素簇，并保持外框尺寸不塌。",
  "demo.docsB.avVarTone":
    'tone："accent"（默认 —— bg-accent-soft text-accent 暖金首字母）或 "neutral"（bg-surface-2 text-ink-2 柔和墨色首字母）。',
  "demo.docsB.avVarDecorative":
    'decorative={true} 时输出 aria-hidden="true" 且无 role（旁边已有可见名字）；默认 false 输出 role="img" 与 aria-label={name}。',
  "demo.docsB.avVarFallback": "传入 fallback 节点（如 <Bot/>）时优先于名字首字符显示；否则回退到 firstGrapheme(name)。",
  "demo.docsB.avPropName":
    '显示名称（默认 ""）—— 通过 Intl.Segmenter 提供回退字形簇，并在非装饰模式下作为 aria-label。',
  "demo.docsB.avPropSrc":
    "可选图片地址。省略或空 src 直接以回退态渲染（不发起破损 <img> 请求）；加载失败触发 onError → markFailed。",
  "demo.docsB.avPropSize":
    'AvatarSize："xs"（size-5、text-micro）、"sm"（size-6、text-xs）、"md"（默认 size-8、text-sm）或 "lg"（size-10、text-base）。',
  "demo.docsB.avPropTone":
    'AvatarTone："accent"（默认 bg-accent-soft text-accent）或 "neutral"（bg-surface-2 text-ink-2）。',
  "demo.docsB.avPropFallback":
    "自定义回退 ReactNode。判断条件是 fallback !== undefined：传 undefined 显示名字首字，显式传 null 则渲染空圆盘。",
  "demo.docsB.avPropDecorative": "装饰圆盘开关（默认 false）：true 设置 aria-hidden={true} 并省略 role/aria-label。",
  "demo.docsB.avInheritClassStyle":
    "Avatar 在外层 span 上接收 className 与 style（React.CSSProperties）；尺寸或描边覆盖可经 cn() 合并到 className。",
  "demo.docsB.avBehGrapheme":
    "firstGrapheme 用 Intl.Segmenter 按字素簇切分（异常时回退 Array.from），保证 🧑‍💻 等多码点 emoji 作为完整字形保留而不拆断代理对或 ZWJ。",
  "demo.docsB.avBehReset":
    "基于 useImgFallback(src)：failed 初始为 !src，src 变化时自动重置，换成正确 URL 后立即重新加载而不卡在回退态。",
  "demo.docsB.avBehDom":
    '根 span 为圆形裁切并带 role="img" 与 aria-label={name}；内部 img 固定 alt=""，由外层统一提供无障碍名称而不重复朗读。',
  "demo.docsB.avRelGroupAvatar": "用于参与人/成员头像堆叠展示的 GroupAvatar 组件。",
  "demo.docsB.avRelFavicon": "用于站点/域名标识而非人物头像的 Favicon 原子。",
  "demo.docsB.avRelProfileCard": "围绕头像组合身份资料信息的 ProfileCard 场景名片。",
  "demo.docsB.avRelServiceIcon": "用于带品牌底板的第三方集成标识的 ServiceIcon。",
  "demo.docsB.avExTitle": "字形簇首字、中性色调与自定义回退图标",
  "demo.docsB.avExWhy":
    "不传 src 使回退同步显示：ZWJ 组合 emoji 保留完整字素，neutral 切换配色，fallback 图标替代首字母。",
  "demo.docsB.ssWhen":
    "同页配 Spinner（走家族 1.6s 旋转 token 的行内加载环）与 Skeleton（几何占位条）。表格列 Spinner 属性，behavior 说明 Skeleton。",
  "demo.docsB.ssVarLabelled":
    '传入 label：渲染 <span role="status" aria-label={label}> —— 以 polite status 角色向辅助技术播报。',
  "demo.docsB.ssVarDeco": '省略 label：渲染 <span aria-hidden="true"> 装饰圆环 —— 由宿主提供可见文字或状态播报。',
  "demo.docsB.ssVarSizes":
    "SpinnerSize 数值阶梯：3（size-3 border-[1.5px]）、3.5（默认 size-3.5 border-2）、4（size-4 border-2）、5（size-5 border-2）。",
  "demo.docsB.ssPropSize": "SpinnerSize 数值键（3、3.5、4 或 5），同时选定外框尺寸和圆环描边宽度类。",
  "demo.docsB.ssPropLabel": '无障碍标签字符串；非空 label 使 Spinner 切换为带 aria-label 的 role="status"。',
  "demo.docsB.ssInheritClass":
    "className 合在圆环 span 的描边与尺寸类之后，可用 text-accent 等 text-* 工具类给圆环上色（无独立 color 属性）。",
  "demo.docsB.ssBehSpin":
    "圆环用 animate-spin 绑定家族 --animate-spin（1.6s 线性，比 Tailwind 默认 1s 更舒缓）旋转，造型为 border-current 配 border-t-transparent 圆环。",
  "demo.docsB.ssBehSkeleton":
    "Skeleton 渲染 aria-hidden 的 zjs-skeleton span；宽高形状由调用方 className 决定，视觉皮肤来自 tokens/skeleton.css。",
  "demo.docsB.ssBehBusy":
    "aria-busy 应加在外层区域容器而非单个 aria-hidden 的 Skeleton 上。区域 aria-busy 切为 false 会暂停扫光，骨架节点保持挂载不减少。",
  "demo.docsB.ssRelSkeleton": "专门的 Skeleton 路由，含 1800ms 加载到完成态的回放演示。",
  "demo.docsB.ssRelProgressBar": "用于页面切换的视口顶部线性进度细条 ProgressBar。",
  "demo.docsB.ssRelElapsed": "在忙碌指示旁显示已耗时时长的 ElapsedTime 实时计时读数。",
  "demo.docsB.imgWhen":
    "Image 是带加载与失败态管理的图片原子（正常为裸 img，失败切到失败槽），ImageGrid 用它组成容器查询方形宫格，免去宿主手写 onError 切换。",
  "demo.docsB.imgVarFit":
    'fit 取 "cover"（默认 object-cover）或 "contain"（object-contain），与过渡透明度类一起加在 img 上。',
  "demo.docsB.imgVarFade":
    "fade（默认 true）让 img 在 onLoad 前保持透明，加载后淡入到不透明；请在 className 写明确尺寸以提前占位。",
  "demo.docsB.imgVarGridWall":
    "ImageGrid 被动图片墙（省略 onImageClick）渲染普通 <div> 方块；传入 onImageClick 则升级为可点击的 Button 方块。",
  "demo.docsB.imgPropSrc": "可选图片地址字符串；省略或为空时直接进入失败态，不发起图片请求。",
  "demo.docsB.imgPropFit": '"cover"（默认）或 "contain" object-fit 裁切模式。',
  "demo.docsB.imgPropCaption": "为 true 且 alt 非空时，在失败槽图标下方显示 text-xs 的 alt 文字（默认 false）。",
  "demo.docsB.imgPropFallback": '自定义失败图形节点，替换失败槽位内默认的 <ImageOff className="size-4" /> 图标。',
  "demo.docsB.imgPropFallbackClass":
    '失败槽位 span 的类名（默认仅 MEDIA_FAILED，无宽高）；请与 img 的 className 配成相同尺寸（如 "h-28 w-full" 或 "size-full"）避免布局跳动。',
  "demo.docsB.imgPropHideOnError":
    "失败处理策略（默认 false）：为 true 时失败直接返回 null 而不画失败槽，调用方需自行保持外层占位尺寸。",
  "demo.docsB.imgPropGraceMs":
    "可选请求超时毫秒数，缺省不启动超时计时；仅当设置 graceMs 且请求已开始尚未完成时才计时。",
  "demo.docsB.imgPropEager":
    '加载方式快捷开关：loading 取 loading ?? (eager ? "eager" : "lazy")，显式 loading 优先于 eager（默认 false）。',
  "demo.docsB.imgPropLoading": '原生 loading="eager" | "lazy" 属性覆盖（默认 undefined → 懒加载，除非 eager=true）。',
  "demo.docsB.imgPropFade": "淡入透明度过渡开关（默认 true）。传 fade={false} 可获得即时显示、无预加载透明态。",
  "demo.docsB.imgInheritNative":
    "ImageProps 从原生 img 属性中排除 src、onLoad 与 onError：alt（默认空串）、宽高、srcSet 与 data-* 透传给 img，mergedRef 让外部 ref 与内部兜底 ref 同时生效。",
  "demo.docsB.imgInheritClass":
    "className 作用于正常显示的 img（合在 object-fit 与透明度类之后），fallbackClassName 作用于失败槽位 span，互不串用。",
  "demo.docsB.imgBehHandlers":
    "内部逻辑与外部回调链式执行不覆盖：onError 先 markFailed() 再调外部 onError，onLoad 先 markLoaded(true) 再调外部 onLoad。",
  "demo.docsB.imgBehFailureAria":
    '失败图块渲染 MEDIA_FAILED 的 span：alt 非空时带 role="img" 与 aria-label，alt 为空时 aria-hidden；失败后不再渲染内部 img。',
  "demo.docsB.imgBehGrace":
    'useImgFallback 在加载成功后清除宽限定时器（含 ref 上的 load 监听以覆盖缓存图），src 变化时重置失败与加载态，decoding 默认 "async"。',
  "demo.docsB.imgBehGrid":
    "ImageGrid 根节点为默认 2 列容器网格，columns（2、默认 3、4）在 @sm 容器断点起生效。方块按 item.src 作 key（需唯一），传入 onImageClick 才可点击并回传索引，灯箱由宿主打开。",
  "demo.docsB.imgMatSummary":
    "失败槽位统一用 MEDIA_FAILED 的哑光 surface-2 底与弱色图形代替浏览器破图图标；宫格方块底为 bg-surface-2。",
  "demo.docsB.imgMatFailed": "MEDIA_FAILED 片段把弱墨色图形与可选说明居中排在 bg-surface-2 底上（grid 居中布局）。",
  "demo.docsB.imgMatFrag":
    "MEDIA_FAILED 由 Image.tsx 从 fragments.ts 导入并与 FailedImage 共享，保持全家族失败外观一致。",
  "demo.docsB.imgRelFailedImage": "失败槽位本身对应的静态图块原语 FailedImage（适合非 React HTML 兜底）。",
  "demo.docsB.imgRelProgressive": "用于 LQIP/模糊渐进加载模式的 ProgressiveImage。",
  "demo.docsB.imgRelFallbackMedia": "展示图片失败槽位与灯箱上下文用法的 Image failure slot 页面。",
  "demo.docsB.imgRelLightbox": "当图片宫格需要点开可缩放画廊时使用的 LightboxRoot / LightboxViewer 家族。",
  "demo.docsB.imgExFailTitle": "带说明与自定义图形的确定性失败槽位",
  "demo.docsB.imgExFailWhy":
    '空 src="" 让 failed 初始即为 true，不发网络请求，直接渲染带 role="img" aria-label 与自定义或默认图形的失败槽。',
  "demo.docsB.imgExGridTitle": "被动 ImageGrid 图片墙（无按钮方块）",
  "demo.docsB.imgExGridWhy":
    "不传 onImageClick 时方块渲染为不可聚焦的 div；示例用内联 SVG data URI 画 4 图宫格，不发起任何网络请求。",
  "demo.docsB.roWhen":
    "本页是数值、计时、进度与排版原子的组合样张（Statistic、AnimatedNumber、Meter、ElapsedTime、Typewriter、Text）而非单一组件；完整属性请点下方关联链接查看各专页。",
  "demo.docsB.roVarNumbers":
    "数值指标组：Statistic（标签+数值+单位+变化量）、AnimatedNumber（补间数值）与 Meter（比例条）。",
  "demo.docsB.roVarTimeType":
    "计时与文字组：ElapsedTime（实时计时）、Typewriter（逐字显现）与 Text（serif/sans/mono 字轨）。",
  "demo.docsB.roRelStatistic": "完整的 Statistic 属性（value/label/unit/delta/tone）与示例文档。",
  "demo.docsB.roRelAnimated": "AnimatedNumber 补间 duration/decimals/prefix/suffix 属性契约。",
  "demo.docsB.roRelElapsed": "ElapsedTime 的 from/to/running 计时规则。",
  "demo.docsB.roRelText": "Text 字号/色调/字体轨道的完整说明（Meter 比例条说明见 data/meter）。",
  "demo.docsB.rhWhen":
    "同页涵盖 RunHeader（标题/计数行）、PhaseStrip（阶段脊）、RunProcess（时间线外壳）与 RunIntentRow。API 表列 RunHeader 属性，配套契约见 types 与 behavior。",
  "demo.docsB.rhVarHeader": "RunHeader 把组件图标、标题（默认 h3）、可选等宽计数与尾部插槽排在同一基线上。",
  "demo.docsB.rhVarSpine":
    "PhaseStrip 宏观阶段脊：当前项为带实时 PingDot 的胶囊，完成段为绿对勾，截停/出错时前段绿、当前段警告色。",
  "demo.docsB.rhVarProcess":
    "RunProcess 折叠壳：Waypoints 图标、标签、中性调用次数徽标与琥珀轮次徽标，右侧 meta/actions，主体为步骤时间线。",
  "demo.docsB.rhPropIcon":
    '传组件引用（如 icon={ListTodo}）而非 JSX 元素；RunHeader 自行实例化并带上 size-4、收缩 0、弱墨色与 aria-hidden="true"。',
  "demo.docsB.rhPropTitle": "标题内容（必填 ReactNode），以 text-sm font-semibold text-ink 渲染在语义标题标签内。",
  "demo.docsB.rhPropCount":
    "可选计数（string | number），仅在非 undefined 且非空串时用 mono xs 等宽弱墨色显示；传 count={0} 会显示 0。",
  "demo.docsB.rhPropTrailing":
    "行尾额外内容（倒计时、状态或胶囊）紧跟 count 输出且无包裹层；需靠右对齐请在自带节点上加 ms-auto。",
  "demo.docsB.rhPropHeadingLevel":
    "语义标题级别：3（默认 h3）、2（页面 h1 下的顶层卡片 h2）或 4（嵌套小节 h4）；不会输出 h1。",
  "demo.docsB.rhInheritClass":
    "RunHeader 的 className 合到外层弹性行（items-center gap-2 px-1）；RunProcess、PhaseStrip 与 RunIntentRow 各自合到自身根容器。",
  "demo.docsB.rhTypesPs":
    "PhaseStrip 阶段状态：streaming/awaiting 当前段闪动，done 全绿对勾，stopped/error 已到达段保持绿而当前段标警告色。",
  "demo.docsB.rhBehPhaseNull":
    "当 current 为空或 segments 为空数组时返回 null；无阶段事件的运行省略 current 即可，避免下方多出空壳阶段脊。",
  "demo.docsB.rhBehPhaseStates":
    "固定标签盒与 size-3.5 图标槽避免位移。当前段铺 bg-accent-soft 底并带实时 PingDot；完成段显示对勾；截停/出错时前序段记完成，当前段用警告色配停止/警告图标；待办段为空心点。",
  "demo.docsB.rhBehPhaseConnect":
    "连接线为固定 w-5 细槽配 scale-x 填充：至当前段前填 bg-accent-strong，进入失败当前段时用 bg-warning。未知 current 回退到索引 0；省略 current 或空数组时返回 null。",
  "demo.docsB.rhBehPhaseSegmentsOf":
    'phaseSegmentsOf(stage, t)（来自 ./ai）将 "ideate" 映射为单段、"plan"/"research"/"write" 映射为三段，未知或空值返回 []（PhaseStrip 返回 null）。省略 t 时回退为目录键名。',
  "demo.docsB.rhBehProcessState":
    "传入 open 时为受控，两种模式均触发 onOpenChange。非受控初始值取 defaultOpen ?? streaming；开始流式自动展开，结束时仅在 collapseOnSettle（默认 true）且用户未手动切换过时收起。",
  "demo.docsB.rhBehProcessDom":
    "streaming 时根节点带 aria-busy。裸按钮开关（aria-expanded）配图标、标题与计数徽标。Collapse 设 unmountAfterHide={false}，展开过的主体收起后以 inert 保留挂载；emptyText 在子节点后渲染。",
  "demo.docsB.rhBehIntent":
    'RunIntentRow 渲染横向行：默认 Lightbulb 随 muted 变淡（自定义 icon 不变），正文为 13px text-control、leading-relaxed、dir="auto"，普通为 text-ink-2、muted 时为 text-ink-3。',
  "demo.docsB.rhRelPingDot": "嵌在 PhaseStrip 当前段与待办段里的 PingDot 状态指示灯。",
  "demo.docsB.rhRelRunFooter": "阶段完成后总结模型、token 用量、结束原因和守卫截停的 AiRunFooter 结算尾行。",
  "demo.docsB.rhRelCallRow": "填充在运行标题下方时间线里的单条工具调用行 CallRow。",
  "demo.docsB.rhRelSteps": "面向用户操作流程（结账/配置）的竖向 Steps 步骤条，区别于实时流式宏观阶段脊。",
  "demo.docsB.rhExHeaderTitle": "组件图标 RunHeader 配合 PhaseStrip 阶段脊",
  "demo.docsB.rhExHeaderWhy":
    "icon 传 ListTodo 组件引用，headingLevel={4} 嵌在示例卡 h3 之下，trailing 自带 ms-auto 靠右，PhaseStrip 展示 research 进行中。",
  "demo.docsB.rhExStatesTitle": "诚实截停与完整完成阶段脊对比",
  "demo.docsB.rhExStatesWhy": "stopped/error 把当前段标为警告色，之前的段保持已完成；done 把所有段标为完成。",
  "demo.docsB.rhExProcessTitle": "内嵌意图叙述行的 RunProcess 过程壳",
  "demo.docsB.rhExProcessWhy":
    "defaultOpen 让时间线默认展开，配中性次数徽标与两行 RunIntentRow，对比当前想法与已过期弱化笔记。",
  "demo.docsB.pdWhen": "运行状态小圆点：流式时实心琥珀核外扩光圈，稳定后保持静止实心核，未到达的待办显示空心灰圈。",
  "demo.docsB.pdVarActiveLive": 'state="active" + live={true}（默认）：实心琥珀核加扩散光圈（在动效允许时）。',
  "demo.docsB.pdVarSettled":
    'state="active" 且 live={false} 时渲染静止实心琥珀核，DOM 中不含光环节点，也没有残留动画。',
  "demo.docsB.pdVarPending":
    'state="pending"：空心灰边圆点（size-1.5 border border-ink-3 bg-transparent），表示尚未到达的工作。',
  "demo.docsB.pdPropState": '圆点状态："active"（默认琥珀圆点，可带光圈）或 "pending"（空心灰点）。',
  "demo.docsB.pdPropLive": "运行是否正在流式输出（默认 true）。只控制 active 圆点的光圈渲染；对 pending 圆点无效。",
  "demo.docsB.pdInheritClass":
    "pending 时 className 合并在 6px 圆点自身，active 时合并在 12px 外层包裹 span 上。建议只用它调间距，不要用 size-* 覆盖以免破坏内部对齐。",
  "demo.docsB.pdBehAria":
    '所有 PingDot 都带 aria-hidden="true"（内部 span 也一样），纯作装饰；请在旁配可见文字或在父级给无障碍名称。',
  "demo.docsB.pdBehHaloGate":
    "光晕仅在 live 且 useMotionAllowed() 为真时渲染节点；已结算或减弱动效模式下完全不输出光晕 DOM，而不是靠 CSS 隐藏。",
  "demo.docsB.pdBehHaloBox":
    "源码中的几何细节：animate-ping 会把绘制尺寸放大到 2 倍，若光圈层本身 12px 就会溢出盒子 6px，被 overflow-hidden 行或相邻元素裁掉。PingDot 在 12px（size-3）容器内放 6px（size-1.5）光圈，使峰值扩散时刚好落在 12px 容器边界上而绝不裁切。",
  "demo.docsB.pdRelRunHeader": "在活跃与待办阶段内嵌 PingDot 的运行标题与 PhaseStrip 家族。",
  "demo.docsB.pdRelRunFooter": "实时指示灯转为静止后展示结算结局的 AiRunFooter 尾行。",
  "demo.docsB.pdRelProgressBar": "适合页面级加载而非行级存活指示的 ProgressBar 顶部进度条替代方案。",
  "demo.docsB.pdExTitle": "并排展示实时、稳定与待办三种圆点",
  "demo.docsB.pdExWhy":
    "三种带可见文字标签的状态并排展示（文字在 aria-hidden 圆点外）；只有 live 的 active 状态渲染 animate-ping 光圈。",
  "demo.docsB.dpWhen":
    "DebugPane 是展示工具参数与原始回执的机器输出面板：READ_PANE 盒式底面配悬停/聚焦/触屏可见的角落复制按钮，区别于正文排版。",
  "demo.docsB.dpVarDir":
    'dir 取 "ltr"（默认，适合代码/JSON）或 "auto"（适合多语言混排或 RTL 文本，由浏览器双向算法决定对齐）。',
  "demo.docsB.dpVarError": "error={true} 只把文字改为 text-danger，底面保持原来的哑光 surface-2，不加红底或红边框。",
  "demo.docsB.dpPropLabel":
    '面板上方的小号说明文字（如 "Arguments"），渲染为 text-xs 中等字重弱墨色 div 而非标题标签。',
  "demo.docsB.dpPropContent":
    "面板文本字符串（格式化 JSON 或原始输出），按 whitespace-pre-wrap 原样显示，复制按钮也原样复制。",
  "demo.docsB.dpPropDir": '滚动面板上的 dir 文本方向属性："ltr"（默认）或 "auto"。',
  "demo.docsB.dpPropMaxH":
    '经 cn() 合并的 Tailwind max-height 类（默认 "max-h-40"），请传 "max-h-24" 等类名，"120px" 这类 CSS 值不会生效。',
  "demo.docsB.dpPropError":
    "错误样式开关（默认 false），在 READ_PANE 之后追加 text-danger 从而覆盖 READ_PANE 的 text-ink-2。",
  "demo.docsB.dpPropChildren": "渲染在面板与复制按钮下方的附加节点（如等宽耗时行），位于 group/debug 悬停感应区之外。",
  "demo.docsB.dpInheritClass":
    "className 合到包住 label 和 children 的最外层 div（mt-1 加 className）上，不加在内部滚动面板上。",
  "demo.docsB.dpBehPane":
    "面板组合 READ_PANE、maxH、纵向滚动、overscroll-contain 与错误红字。READ_PANE 的右内边距让文字避开角落复制按钮，overscroll-contain 阻止滚轮串联到页面。",
  "demo.docsB.dpBehCopy":
    "角落复制按钮（icon 变体、sm 尺寸、toast 反馈）置于不透明底座上，仅在 group-hover/debug、组内聚焦或 focus-visible 时显现，外层行悬停不会误触发。",
  "demo.docsB.dpBehTouch":
    "复制按钮在 focus-visible 与组内聚焦时对键盘用户显现，并在 pointer: coarse 触屏媒体上常显可点；toast 反馈与复制失败处理由 CopyButton 内部负责。",
  "demo.docsB.dpMatSummary":
    "DebugPane 用内凹的半透明 surface-2 READ_PANE 盒与 12px 等宽字，角落复制按钮底座用不透明 bg-surface 纸面，底下文字不会透出来。",
  "demo.docsB.dpMatReadPane":
    "READ_PANE 片段：圆角、半透明 surface-2 底、右内边距为复制按钮留位、xs 字号 ink-2 墨色与自动换行，与 ThinkPane 共享。",
  "demo.docsB.dpMatFrag":
    "READ_PANE 由 DebugPane.tsx 从 fragments.ts 导入；复制按钮皮肤由 CopyButton 原子属性与局部工具类覆盖组合。",
  "demo.docsB.dpRelCallRow":
    "CallRow 的 debugContent 中常成对放入 DebugArgs/DebugFeed 调试面板与 CallResults 结果单元格。",
  "demo.docsB.dpRelRunHeader": "在运行时间线中框住调试面板的运行标题家族（RunHeader、PhaseStrip、RunProcess）。",
  "demo.docsB.dpRelCopyButton": "提供剪贴板写入、反馈 toast 与图标变体的 CopyButton 原子。",
  "demo.docsB.dpExArgsTitle": "带底部元信息的 LTR JSON 参数面板",
  "demo.docsB.dpExArgsWhy":
    'JSON 参数使用默认 dir="ltr"，配 maxH="max-h-28" 限高，并在 children 中放面板下方的等宽耗时行。',
  "demo.docsB.dpExErrorTitle": "auto 方向的危险色错误回执面板",
  "demo.docsB.dpExErrorWhy":
    'error={true} 把文字切换为 text-danger 但保留相同哑光底面，同时 dir="auto" 适应多语种混排的执行器输出。',
  "demo.docsB.ovWhen":
    "OverviewCard 是哑光纸卡上的 AI 答案卡：流式思考/正文分流、RunProcess 过程折叠、带引用的答案、结算尾行与可选追问框；OverviewTrigger 是它的展开按钮。",
  "demo.docsB.ovVarPhases":
    "OverviewPhase 取值 idle、streaming、done、error：流式期先展思考直至正文到达，done 显示尾行与追问，error（或空内容 done）视为失败。",
  "demo.docsB.ovVarTrigger":
    'hasContent 控制展开语义：为真时渲染箭头、aria-expanded 与 aria-controls="ai-answer-card"；为假时只是普通动作按钮，不带箭头与 aria-expanded。',
  "demo.docsB.ovVarStateShape":
    "由宿主 useOverview 返回的完整受控状态 OverviewState；卡片自身不发起请求，start、toggle、regenerate、reset 回调均由宿主管理。",
  "demo.docsB.ovPropState":
    "必填 OverviewState 对象（phase、query、text、steps、start、toggle 等）。text 含思考标记与尾部 meta 哨兵的协议流文本；steps 驱动 RunProcess 过程折叠。",
  "demo.docsB.ovPropSourceMeta":
    "供答案与思考面板中引用角标/链接使用的来源元数据数组 AiSourceMeta[]（省略时默认 []）。",
  "demo.docsB.ovPropOnCite":
    "引用点击回调 (index: number) => void，接入正文引用标记与来源胶囊，让宿主滚动定位或打开对应来源卡片。",
  "demo.docsB.ovPropQ":
    '原始查询字符串：phase 为 "done" 且 q 非空时显示答案下方的追问区（renderFollowup 插槽或内置 SearchBox 表单）。',
  "demo.docsB.ovPropHost":
    "可选的 followupThread 宿主方法：提交追问时以去空格后的 q 调用 host.followupThread(state.threadId, { q, mode, attachments })；不传 host 时提交为空操作。",
  "demo.docsB.ovPropRenderFollowup":
    "可选渲染函数 (submit) => ReactNode，用宿主输入区替换内置追问表单，并复用卡片自带的 submit 提交函数。",
  "demo.docsB.ovInheritClass":
    "OverviewCard 与 OverviewTrigger 都不接收 className（卡片根固定为 #ai-answer-card 内 PAPER_CARD p-4）；请在外层套容器调整摆放。",
  "demo.docsB.ovBehSplit":
    "extractRunMeta 剥离 meta 哨兵后由 splitAnswerStream 拆出思考与答案。思考折叠在 thinkLive 期间自动展开，结束后收起为纯标签；推理预览仅在流式期被手动收起时出现。",
  "demo.docsB.ovBehProcess":
    "过程折叠默认取 processForced ?? (streaming && !hasAnswer)。有 steps 时渲染 RunProcess，callCountLabel 统计已完成步数，答案产出前的流式期 meta 位显示实时 PingDot。",
  "demo.docsB.ovBehFooterFollow":
    'phase 为 "done"、!failed 且有 meta 时，AiRunFooter 接收 finish/model/tokensPerSecond/usage（不含 haltReason）。q 非空时显示打印隐藏的追问表单（圆角对齐 rounded-field，非 Shift 的 Enter 提交）。',
  "demo.docsB.ovBehIdUnique":
    'OverviewCard 硬编码外层 id="ai-answer-card"，OverviewTrigger 硬编码 aria-controls={hasContent ? "ai-answer-card" : undefined} —— 同一文档只应挂载一个 OverviewCard 以保证 DOM id 唯一和 aria-controls 有效。OverviewTrigger 文字随 phase 切换：streaming 用 t("ai_overview_running")、error 用 t("ai_overview_failed")、其余用 t("ai_overview")。',
  "demo.docsB.ovBehBench":
    "上方 Playground 用定时脚本驱动 OverviewState，并由宿主受控 Collapse 包裹，说明 OverviewCard 只渲染状态而不自持折叠外壳或定时器。",
  "demo.docsB.ovMatSummary":
    "OverviewCard 是暖纸阅读卡：平直 PAPER_CARD 光学纸面配接触阴影、答案正文字体与打印隐藏的控件；用纸面而非玻璃承载正文。",
  "demo.docsB.ovMatPaper":
    'PAPER_CARD = rounded-card bg-paper paper-optics shadow-card —— 用于 OverviewCard 内层卡片盒（cn(PAPER_CARD, "p-4")）。',
  "demo.docsB.ovMatTrigger":
    "OverviewTrigger 在裸按钮上用 META_TOGGLE 片段（紧凑行高、text-control 字号、悬停墨色过渡），呈现安静的元信息行展开开关。",
  "demo.docsB.ovMatFrag":
    "PAPER_CARD 与 META_TOGGLE 均为 src/styles/fragments.ts 导出的真实片段（分别用于 OverviewCard.tsx 与 OverviewTrigger.tsx）。",
  "demo.docsB.ovRelFooter": "当 OverviewCard 结算且携带尾部运行元数据时，内部挂载的 AiRunFooter 结算尾行。",
  "demo.docsB.ovRelSources": "与 Overview 来源编号配套的 Sources 来源栏，支持被引过滤与引用定位展开。",
  "demo.docsB.ovRelDecisions": "运行侧栏中记录校准门禁/评审判断的 DecisionsCard。",
  "demo.docsB.ovRelRunHeader": "OverviewCard 内部组合使用的 RunHeader、PhaseStrip 与 RunProcess 基础构件。",
  "demo.docsB.dcWhen":
    "把校准后的决策/评审结果（循环门禁或 evaluate 输出）按最新在前排列，带阈值仪表、结论徽标与可折叠证据区。",
  "demo.docsB.dcVarCalibrated":
    "校准视图（decision.view.items 加 threshold）：4px ScoreGauge 配墨色阈值刻度与 pass/warn/fail 状态色填充。",
  "demo.docsB.dcVarLegacy":
    "无 view 的旧格式数据（answer / record / record_questions）由 normalizeDecisionView 归一化 noul/choice/score，不虚构分数或阈值。",
  "demo.docsB.dcPropDecisions":
    "按时间正序（最旧在前）的 AiDecision 数组；DecisionsCard 复制后反转成最新在前显示，空数组时返回 null。",
  "demo.docsB.dcPropThreshold":
    "可选兜底门禁阈值（0..1，取自真实配置，默认不补 0.5）；条目/decision/view 自带阈值优先，ratioOf 负责比例归一。",
  "demo.docsB.dcPropLabels": "可选 { showMore, showLess } 文案透传给超过 4 条时的展开按钮，省略时用内置目录文案。",
  "demo.docsB.dcPropOnCite":
    "引用定位回调 (n: number) => void；仅当传入它时 Citation 角标才可点击并回传 n，否则只是被动角标。",
  "demo.docsB.dcInheritClass":
    'className 合到根 section（cn("mb-5", className)，aria-label 取 t("ai_decisions_card")）上，默认带 mb-5 底外边距。',
  "demo.docsB.dcBehHeadCap":
    "RunHeader 显示 Scale 图标、标题与总数；存在受评项时尾部徽标按最高严重度着色并显示通过数/受评数。首屏展示前 4 条，useCapExpand 与 CapMoreButton 控制收起后卸载的尾部。",
  "demo.docsB.dcBehOpenKey":
    "单开手风琴内部 openKey（string | null，初始 null）只记录一行展开，点开新行即收起旧行。行 key 取 decision.id 或 purpose 加原始下标，反转顺序后依然稳定。",
  "demo.docsB.dcBehGauge":
    'ScoreGauge 位于折叠按钮之外，把 score/threshold 钳制到 0..1，两者都缺省时返回 null。有分数时渲染 role="meter"（0–100 ARIA）与状态色填充；仅有阈值时只画刻度。',
  "demo.docsB.dcBehCalibrate":
    "decisionView.ts 对缺失的阈值、极性或分数保留 undefined（不补 0.5 默认值）。结论取显式 verdict 或按 score - threshold 与 0.1 边际判定（against 反向）；阈值优先取条目/decision/record 自带值。",
  "demo.docsB.dcBehBodyImages":
    "展开的 DecisionBody 渲染问题/目标上下文、结构化或旧格式结论行（传 onCite 时带 Citation 角标），并在有 images 时经 DecisionImages 显示证据图。",
  "demo.docsB.dcMatSummary":
    "DecisionsCard 用运行侧栏纸面语言：RunHeader 标题、SURFACE_CELL 行盒与实色 token 仪表条（bg-ok/warning/danger/accent-strong）配 2px 墨色阈值线，不用玻璃。",
  "demo.docsB.dcMatCell":
    "SURFACE_CELL = rounded-field border border-line bg-surface —— DecisionsCard 条目内部使用的实色表面盒。",
  "demo.docsB.dcMatGauge":
    "ScoreGauge 轨道为 4px 圆角 bg-surface-2 细条，填充以 scaleX（起点靠左、RTL 靠右）配 dur-base 变换过渡，纯合成器动画。",
  "demo.docsB.dcMatFrag": "SURFACE_CELL 由 DecisionsCard.tsx 从 fragments.ts 导入；状态色严格映射语义 token。",
  "demo.docsB.dcRelOverview": "其研究循环可能产出门禁判断的 AI Overview 卡片 OverviewCard。",
  "demo.docsB.dcRelCallRow": "表示决策背后单次工具调用的工具调用行 CallRow。",
  "demo.docsB.dcRelRunFooter": "决策与运行结算后总结 token 消耗与结束状态的运行尾行 AiRunFooter。",
  "demo.docsB.dcRelSources": "DecisionsCard 的引用角标通过 onCite 跳转定位的来源栏 AiSearchSources。",
  "demo.docsB.dcExCalibratedTitle": "带真实阈值的校准门禁条目",
  "demo.docsB.dcExCalibratedWhy":
    '两条带 view.items 的分数/阈值/状态的记录渲染带阈值刻度的 role="meter" 条与通过/警告配色（未超 4 条上限）。',
  "demo.docsB.dcExNoThresholdTitle": "省略阈值时不虚构刻度",
  "demo.docsB.dcExNoThresholdWhy":
    "有分数无阈值的条目不渲染 data-threshold-marker（无 0.5 默认值）；threshold 属性只在有真实配置时传。",
  "demo.docsB.arfWhen":
    "把协议运行字段（finish、model、AiUsage、haltReason、tokensPerSecond）适配到 UsageFooter 的 AI 域转换层，映射为本地化标签、图标与结局色调。",
  "demo.docsB.arfVarFinish":
    "finish 色调映射：stop → ok，length → warn，content_filter/refusal → danger，tool_calls → neutral，其余非空非 stop 字符串 → warn 并显示原因。",
  "demo.docsB.arfVarHalt":
    "haltReason（stalled、time_budget、round_budget、loop_detected）会显示为带 Flag 图标的警告提示，详情在 Tooltip；即使 finish 为 stop 也会展示。",
  "demo.docsB.arfPropFinish":
    '协议结束原因字符串（如 "stop"、"length"、"content_filter"、"refusal"、"tool_calls"，或其他非 stop 字符串映射为警告结局）。',
  "demo.docsB.arfPropModel":
    "模型名称字符串，非空时渲染在 UsageFooter 的柔和模型胶囊中（BrainCircuit 图标 + 模型标题提示）。",
  "demo.docsB.arfPropUsage":
    "汇总用量对象 AiUsage（含 input、output、thoughts、cached、cache_write 及 rerank/decision 等可选桶），驱动各指标段。",
  "demo.docsB.arfPropTps": "纯生成吞吐率（每秒输出 token 数），显示为 N tok/s；仅当数值大于 0 时追加，0 或负数不显示。",
  "demo.docsB.arfPropHalt":
    "机器截停原因键（stalled、time_budget、round_budget、loop_detected 系列）配警告色 Flag 图标，行内短标签与 Tooltip 详情分别由 haltLabelText 与 haltReasonText 给出。",
  "demo.docsB.arfTypesUsage":
    "AiUsage：input 与 output 是总 token 数；input 非空时 cached 附命中率百分比（上限 100）；thoughts、cache_write 等仅在非空时显示。",
  "demo.docsB.arfInheritClass":
    "AiRunFooter 只有五个数据属性，没有 className；底层 UsageFooter 外层行固定为全宽 min-w-0 并带打印隐藏类。",
  "demo.docsB.arfBehNull":
    "当 finish、usage、model 与 haltReason 全部为假值时返回 null，即使单独传了 tokensPerSecond 也不显示；需至少提供这四项之一才会展示吞吐。",
  "demo.docsB.arfBehSegments":
    "指标顺序为 input、output、thoughts、cached（input 非空时附占总输入百分比）、cache_write、rerank、decision（附 +output）、embedding，最后追加 tokensPerSecond（大于 0 时）。标签取自内置 i18n。",
  "demo.docsB.arfBehAdapterOnly":
    "AiRunFooter 自身不输出展示标记，只组装 model、segments、halt 与 outcome 后委托给 UsageFooter，横滚、Tooltip 包裹与打印隐藏集中在同一行组件里。",
  "demo.docsB.arfRelUsageFooter": "AiRunFooter 全部渲染所委托给的家族 UsageFooter 行组件。",
  "demo.docsB.arfRelOverview": "当存在尾部元数据且 phase 为 done 时内嵌 AiRunFooter 的 OverviewCard。",
  "demo.docsB.arfRelRunHeader": "位于运行尾行上方的运行卡片标题 RunHeader 家族。",
  "demo.docsB.arfExFinishTitle": "正常 stop 带吞吐对比 length 截断警告",
  "demo.docsB.arfExFinishWhy":
    "完整 AiUsage（含 thoughts/cached/cache_write）生成 token 段，stop 行附 38.4 tok/s 吞吐，length 行显示警告结局。",
  "demo.docsB.arfExHaltTitle": "stop 结束旁的守卫截停说明",
  "demo.docsB.arfExHaltWhy":
    'finish 为 stop 时传 haltReason="time_budget" 仍会显示警告色 Flag 标签（详情在 Tooltip），说明截停提示不会因 stop 而隐藏。',
  "demo.docsB.tpWhen":
    "聊天 ThinkBlock 与 AI ThinkScroll 共用的推理面板：缓冲平滑显现、让位于读者滚动的跟随、实时遮罩/光标与悬停复制按钮。",
  "demo.docsB.tpVarLive":
    "active={true} 时面板带 aria-busy=true、渐隐遮罩 zjs-think-live-mask 与细光标 .zj-think-caret，并在 autoScroll 为真时跟随底部。",
  "demo.docsB.tpVarSettled":
    "active={false} 为结算态：useStreamReveal 把剩余缓冲追平到最终文本，无光标与遮罩并省略 aria-busy。",
  "demo.docsB.tpVarMd":
    "markdown={false}（默认）按纯文本换行渲染；为 true 时用 StreamingBlocks 渲染富文本，复制按钮仍复制原始文本。",
  "demo.docsB.tpPropActive": "推理流是否仍在增长 —— 控制 aria-busy、实时遮罩、光标、平滑显现结算标志和尾跟随。",
  "demo.docsB.tpPropText": "推理文本内部先经 text.trim() 去首尾空白，平滑显现、复制内容与空值判断都基于处理后的文本。",
  "demo.docsB.tpPropMaxH":
    '滚动面板的 Tailwind max-height 类（默认 "max-h-40"，对应 ZJSearch 档位）；请传 max-h-* 类而非像素长度。',
  "demo.docsB.tpPropAutoScroll":
    "尾部跟随开关（默认 true）：仅当 active 与 autoScroll 同时为真时经 useTailFollow 跟随底部，读者向上滚动后自动让位。",
  "demo.docsB.tpPropMarkdown":
    "用 StreamingBlocks 解析 Markdown（默认 false 为纯文本），开启后加 whitespace-normal 覆盖默认的保留换行。",
  "demo.docsB.tpPropMdComp":
    "Markdown 组件覆盖表（与正文同构：引用、链接、表格、代码），透传给 StreamingBlocks 的 components。",
  "demo.docsB.tpPropTransformMd":
    "预渲染转换函数 (text) => string，在 StreamingBlocks 渲染前改写平滑文本（如引用链接）；复制按钮仍复制未转换的原文。",
  "demo.docsB.tpPropRenderText": "平滑文本的自定义渲染函数 (text) => ReactNode，优先级高于 markdown 与默认纯文本渲染。",
  "demo.docsB.tpInheritClass":
    "className 合到外层相对定位容器 div（group/think relative min-w-0），不直接加在内部滚动面板上。",
  "demo.docsB.tpBehReveal":
    '用 useStreamReveal(trimmed, !active, "balanced") 在活跃期平滑释放缓冲、非活跃时立即收敛；settled（非活跃且追平原文）传给 StreamingBlocks 后才冻结增量块。',
  "demo.docsB.tpBehCopy":
    '仅当 trimmed 非空时在右上角渲染 CopyButton（label 取 t("copy")），在 group-hover/think、组内聚焦或 focus-visible 时显现，限定在具名 think 分组内。',
  "demo.docsB.tpBehPaneClasses":
    '面板合并 READ_PANE、纵向滚动与防串联、较浅的 text-ink-3、markdown 时取消强制 pre 换行、maxHeightClassName 与流式遮罩，并带 dir="auto"。',
  "demo.docsB.tpMatSummary":
    "ThinkPane 用共享 READ_PANE 底（bg-surface-2/50、12px 字、为复制留右距）配更浅的 ink-3 字，让推理视觉上退到正文后。",
  "demo.docsB.tpMatRead":
    "READ_PANE 基础盒加 ThinkPane 覆盖（ps-3 text-ink-3、overflow-y-auto overscroll-contain 与 maxHeightClassName）。",
  "demo.docsB.tpMatFrag": "READ_PANE 由 ThinkPane.tsx 从 src/styles/fragments.ts 导入 —— 与 DebugPane 使用同一片段。",
  "demo.docsB.tpRelRunHeader": "用于多步研究的过程折叠壳 RunProcess，ThinkPane 可放在折叠层内显示推理。",
  "demo.docsB.tpRelOverview": "内部将流文本拆分为思考预览/面板与答案主体的 OverviewCard。",
  "demo.docsB.tpRelDebugPane": "同样基于 READ_PANE 底面、默认 ltr 用于原始工具参数/JSON 的 DebugPane。",
  "demo.docsB.tpExTitle": "结算态纯文本推理面板",
  "demo.docsB.tpExWhy":
    "active={false} 的结算文本配更紧的 maxHeightClassName：纯文本保留换行显示，带角落复制按钮且无光标。",
  "demo.docsB.crWhen":
    "共享工具调用行骨架：状态与工具图标、截断标签、右侧等宽指标簇、折叠开关与可选调试按钮；本页配套件补全结果与调试输出。",
  "demo.docsB.crVarExpandable":
    "expandable 为 Boolean(children) && Boolean(onToggle)，两者同时满足才渲染带 aria-expanded 的按钮、箭头与折叠体，否则渲染纯展示 div。",
  "demo.docsB.crVarStatus":
    "status 取值：pending（允许动效时标签流光）、ok、approval、interrupted、duplicate、error（危险色字，未传 metric 时附默认失败尾注）。",
  "demo.docsB.crVarDebug":
    "debuggable 在折叠开关旁边（外部）加一枚调试图标按钮；debugContent 放在独立 Collapse 中，与正文折叠互不耦合。",
  "demo.docsB.crPropStatus":
    'CallRowStatus 联合类型："pending" | "ok" | "approval" | "interrupted" | "duplicate" | "error"。',
  "demo.docsB.crPropIcon":
    "工具图标节点 ReactNode（如 size-3.5 的 Search），放在 CallStatusIcon 后；不同于 RunHeader，这里传节点而非组件类型。",
  "demo.docsB.crPropLabel":
    '工具摘要标签（必填 ReactNode），包在单行截断的 flex-1 span 内并带 dir="auto"；当 pending 且允许动效时外层套 SHIMMER_TEXT 流光。',
  "demo.docsB.crPropMetric":
    '右对齐结果指标字符串（"12 hits"、"128×212"）。显式 metric 会覆盖默认结算状态尾注（metric ?? settledText）。',
  "demo.docsB.crPropMs":
    "调用毫秒耗时经 formatMs 格式化后排在右对齐等宽槽（最小宽 3.75rem），有 rowMetric 时用中点分隔。",
  "demo.docsB.crPropOpen":
    "正文折叠展开标志（默认 false）—— 控制正文 Collapse open、箭头 rotate-180 与行 aria-expanded。",
  "demo.docsB.crPropOnToggle": "正文折叠回调；只有 children 与它同时传入时，行才渲染可展开按钮。",
  "demo.docsB.crPropChildren": "放在正文 Collapse 里的结果体内容（仅在 expandable 即同时传 onToggle 时渲染）。",
  "demo.docsB.crPropDebuggable": "是否显示调试图标按钮（默认 false），只看 debuggable 真值，与正文是否可展开无关。",
  "demo.docsB.crPropDebugOpen":
    "调试面板可见标志（默认 false）—— 控制调试 IconButton 的 active 态与 debugContent 的 Collapse open。",
  "demo.docsB.crPropOnToggleDebug": "调试 IconButton 点击回调（在此更新 debugOpen 开关）。",
  "demo.docsB.crPropDebugContent":
    "渲染在调试 Collapse 中的调试面板，位于标题行之外、正文折叠旁侧，不放在开关按钮内部。",
  "demo.docsB.crPropLabels":
    "可选 CallRowLabels 覆盖：debug、interrupted、duplicate、approval、failed —— 省略字段回退到 useZjT() 的内置 run.* 目录文案。",
  "demo.docsB.crInheritClass": "className 落在 CallRow 最外层根 div 上，包住标题行、调试折叠和正文折叠三部分。",
  "demo.docsB.crBehMetricTail":
    "省略 metric 时结算尾注按 interrupted、duplicate、approval、error 取对应 labels（ok/pending 无尾注）。status 为 error 时右侧指标簇整体变 text-danger，否则为 text-ink-2/ink-3。",
  "demo.docsB.crBehStructure":
    "标题行用 text-xs（error 时 text-danger，否则 text-ink-3）。可展开行用带 aria-expanded 的裸按钮包裹，否则用普通 div 加 size-6 占位块对齐；调试按钮用 size-3 的 Bug 图标。",
  "demo.docsB.crBehCollapses":
    "正文与调试区两个 Collapse 都用默认 unmountAfterHide=false，首次展开后收起仍保留挂载（0fr 折叠、inert）与内部状态；展开时箭头旋转 180 度。",
  "demo.docsB.crBehCompanions":
    "./ai 配套导出：CallResults 把来源映射为结果格（more 不编号、head 前置）；DebugArgs 与 DebugFeed 包装 max-h-40 的 DebugPane；ReadMarkdown 在 READ_PANE 内渲染折叠断链文本的 Markdown。",
  "demo.docsB.crMatSummary":
    "CallRow 在纸面上保持极简：裸按钮、紧凑等宽耗时字、语义状态图标；仅在允许动效时给 pending 标签加 SHIMMER_TEXT 流光。",
  "demo.docsB.crMatShimmer": 'SHIMMER_TEXT = "zjs-shimmer-text" —— 受 motionAllowed 开关控制的家族流式文字流光类。',
  "demo.docsB.crMatFrag":
    "SHIMMER_TEXT 由 CallRow.tsx 从 fragments.ts 导入；行交互皮肤由 Button 与 IconButton 原子负责。",
  "demo.docsB.crRelRunHeader": "组合 CallRow 时间线的运行标题与过程折叠壳（RunHeader 家族）。",
  "demo.docsB.crRelDebugPane": "构成 debugContent 参数/回执面板底层的 DebugPane。",
  "demo.docsB.crRelDecisions": "展示工具调用前后门禁判断的决策卡 DecisionsCard。",
  "demo.docsB.crRelSources": "汇总工具调用全部引用来源的完整来源栏 AiSearchSources。",
  "demo.docsB.crExTitle": "可展开正常行与不可展开 pending 行对比",
  "demo.docsB.crExWhy":
    "第一条 CallRow 同时传 children 与 onToggle，得到带 aria-expanded 的折叠按钮；第二条都省略，保持纯展示行。",
  "demo.docsB.asWhen":
    "运行侧栏被引来源列表：cited/crawled/all 过滤胶囊、容器查询网格上封顶 4 条可展开卡片、引用定位保护与结构化直答展示。",
  "demo.docsB.asVarFilter":
    "过滤胶囊含 cited（初始默认）、crawled 与 all，各显示数量；激活项使用 CHIP_OUTLINE_SM_ACTIVE 片段。",
  "demo.docsB.asVarCitedAttr":
    "被引卡携带 data-ai-cited 与 data-ai-n 属性；虚线被引外框由宿主 CSS 的 [data-ai-cited] 规则绘制。",
  "demo.docsB.asVarAnswer":
    'kind 为 "answer" 的来源直接渲染 DirectAnswerCard 面板本身，不在上方重复原始标题，数据优先取 answers 映射，缺失用文字兜底。',
  "demo.docsB.asPropSources":
    "来源数组 AiSearchSource[]（含 n、runNo、round、callId、title、url 等字段），按传入顺序渲染。宿主一般按 n 升序传入以便角标索引；空数组返回 null。",
  "demo.docsB.asPropCited":
    "被答案引用的 [n] 编号集合（必填 Set<number>）—— 给对应卡片加 data-ai-cited 属性并计算被引过滤胶囊的 citedCount。",
  "demo.docsB.asPropExpanded":
    "受控外层来源列表展开状态（必填 boolean），控制封顶 4 条的 CapList 折叠；宿主在点引用时展开，用户可手动收起。",
  "demo.docsB.asPropOnToggle": "必填回调 (next: boolean) => void，接到 CapList 的 onToggle 上供宿主更新 expanded。",
  "demo.docsB.asPropLocate":
    '待定位引用编号 [n]（默认 null），只用于计算 hidesTarget 使当前过滤回退为 "all" 而不藏住目标卡；SourceCard 不接收它，滚动由宿主执行。',
  "demo.docsB.asPropOnFilter":
    "过滤胶囊点击回调，在内部 setFilter 之前触发，方便宿主在用户手动改过滤时清除 locateN 定位状态。",
  "demo.docsB.asPropAnswers":
    "可选映射表（ReadonlyMap），把来源编号 n 映射到结构化直答数据；缺项时 kind 为 answer 的来源回退到正文或标题，旧记录回退为纯文本行。",
  "demo.docsB.asInheritClass":
    'AiSearchSources 没有 className 属性，根 section 类名固定为 @container mb-5，aria-label 取 t("ai_search_sources")。',
  "demo.docsB.asBehFilterFallback":
    '过滤默认 "cited"（按已引用或已抓取筛选）。当非 all 过滤结果为空或 hidesTarget 为真时自动回退为 all，保证无引用页面不空、定位目标不被滤掉。',
  "demo.docsB.asBehRailCap":
    "外层 CapList 按 RAIL_CAP = 4 封顶来源卡。DefaultCard 内 EnginesLine 只显示首个引擎加 +N 展开胶囊，数值分数渲染 Award 徽标，提供 cacheUrl 时再显示缓存胶囊。",
  "demo.docsB.asBehCardVariants":
    'SourceCard 复用 DefaultCard 映射 ResultItem，配 2 行摘要与 EnginesLine；kind 为 "answer" 时用紧凑 DirectAnswerCard。外层带 data-ai-cited 与 data-ai-n，骨架组件几何与之匹配。',
  "demo.docsB.asMatSummary":
    "运行侧栏纸面语言：随容器宽度自适应的卡布局、CHIP_OUTLINE_SM 过滤胶囊、纸面来源卡与 mono META 行，不用玻璃侧栏。",
  "demo.docsB.asMatChip":
    'CHIP_OUTLINE_SM 片段家族（激活 CHIP_OUTLINE_SM_ACTIVE 对比未激活 CHIP_OUTLINE_SM_IDLE）在 Button variant="bare" 上构成过滤胶囊的选中/默认面。',
  "demo.docsB.asMatFrag":
    "AiSearchSources.tsx 从 fragments.ts 导入 CHIP_OUTLINE_SM 及其 ACTIVE/IDLE 变体，以及 META_ROW_SWIPE 与 CHIP_META_OUTLINE。",
  "demo.docsB.asRelOverview": "与本来源栏共享来源编号与引用跳转的 AI Overview 卡片。",
  "demo.docsB.asRelCallRow": "工具调用的内联 CallResults / CallRow 结果单元格（来源栏按全局 [n] 聚合这些来源）。",
  "demo.docsB.asRelDecisions": "其引用角标可通过 onCite 定位到本侧栏卡片的 DecisionsCard。",
  "demo.docsB.asExTitle": "默认被引过滤与过滤计数展示",
  "demo.docsB.asExWhy": "3 个来源（1 被引、2 已抓取）下默认 cited 只显示 [1]；点击其他过滤胶囊时若结果为空会自动回退。",
  "demo.docsB.tteWhen":
    "TipTapEditor 是家族基于 TipTap 3.x（ProseMirror）的统一富文本与纯文本输入引擎，Markdown 字段、搜索框、聊天输入与 InlineEdit 均基于它；Lexical 已因输入法问题退役。",
  "demo.docsB.tteVarMd":
    'format="markdown"（默认）且非 singleLine 时，输入 #、-、> 等标记即时转换，value 往返输出 Markdown 字符串。',
  "demo.docsB.tteVarText":
    '多行 format="text"（singleLine=false）进入纯文本模式，保留字面 #、*、< 不转义，输出以换行符连接的纯文本。',
  "demo.docsB.tteVarSingle":
    "singleLine=true 时输出 getText() 纯文本，PM 拦截 Enter 不换段，粘贴进来的换行符转为空格。",
  "demo.docsB.tteVarMention":
    "mentionPeople 非 undefined 时挂载 @ MentionMenu 扩展，并经 setMentionMenuPeople 原地更新名单而不重建编辑器。",
  "demo.docsB.tteVarLangSelect":
    "同页的 CodeLanguageSelect 是基于 CODE_LANGS 的独立语言下拉预设；TipTap 代码块不会自动挂载 NodeView 语言选择器。",
  "demo.docsB.ttePropValue":
    '受控字符串：format 为 "markdown" 且非 singleLine 时按 Markdown 解析；format="text" 或 singleLine 时按纯文本逐段插入，# 与 * 不解析。',
  "demo.docsB.ttePropOnChange":
    "更新回调 (value: string) => void，在 onUpdate 时以最新序列化值调用；通过 ref 读取最新回调，避免旧闭包。",
  "demo.docsB.ttePropLabel":
    "必填无障碍标签，作为 aria-label 加到 .zjs-editor（可被 editableProps 里的 aria-label 覆盖），并作为编辑器 label 默认值。",
  "demo.docsB.ttePropFormat":
    '可选 "markdown"（默认）或 "text"：多行纯文本按换行输出并关闭 Markdown 工具栏菜单；singleLine 为 true 时始终输出 getText()。',
  "demo.docsB.ttePropSingleLine":
    "单行模式（默认 false）：强制 plainMode 并用 getText() 输出，吞掉 Enter，粘贴换行经 transformPastedText 变空格并加 zjs-editor-single 类。",
  "demo.docsB.ttePropToolbar":
    "工具栏与菜单总开关（默认 true）：仅在 toolbar 且非 plainMode 时渲染固定工具栏、斜杠与气泡菜单；singleLine 或纯文本模式下全部关闭。",
  "demo.docsB.ttePropPlaceholder":
    "占位文本（默认空串）传给 Placeholder 扩展；它在 useEditor 依赖数组中，修改后会重建编辑器实例。",
  "demo.docsB.ttePropMentionPeople":
    "@ 提及候选目录（readonly string[]）：非 null/undefined（含空数组 []）时挂载 MentionMenu；变更经 setMentionMenuPeople 原地热更新，不重建编辑器。",
  "demo.docsB.ttePropDisabled":
    '原地禁用开关（默认 false）：调用 editor.setEditable(!disabled, false) 且不触发 onChange，同时外层加半透明禁用指针样式、.zjs-editor 加 aria-disabled="true"。',
  "demo.docsB.ttePropAutoFocus":
    "创建编辑器时自动聚焦（默认 false）。后续修改 autoFocus 会重建编辑器实例（在 useEditor 依赖中）。",
  "demo.docsB.ttePropMinHeight":
    'CSS min-height 长度（如 "18rem" 或 "120px"）写入 .zjs-editor 行内样式；是长度值而非 Tailwind 类名。',
  "demo.docsB.ttePropMaxHeight":
    "CSS max-height 长度字符串（非 Tailwind 类），设置后连同 overflow-y:auto 写入 .zjs-editor 内联样式。",
  "demo.docsB.ttePropGhostText":
    "行内补全提示文本（默认 null），以 span.zjs-editor-ghost 挂件显示在光标处，不写入文档或导出文本；任意输入即清空，非空范围选区时隐藏。",
  "demo.docsB.ttePropCompact":
    "紧凑字级（默认 false）：为 true 时用 16px 字号且不带内边距；为 false 时用 p-3 内边距，sm 以下 16px（防 iOS 缩放）、sm 及以上 14px。",
  "demo.docsB.ttePropToolbarClass":
    "透传给 TipTapToolbar 的额外 className（仅对非 plainMode 且 toolbar=true 的 markdown 编辑器生效）。",
  "demo.docsB.ttePropEditableRef":
    "指向活动 contenteditable div 的 ref：可直接调 focus()，全选用 DOM Range 的 selectNodeContents；卸载时回传 null。",
  "demo.docsB.tteInheritClass":
    "className 合并到包裹工具栏、正文与菜单的最外层 div（group relative，禁用时半透明且不响应指针），不直接加在 .zjs-editor 上。",
  "demo.docsB.tteInheritProps":
    "editableProps 排除 className、style 与 ref。combobox 的 role 与 aria-*（连同 aria-label）统一落在外层容器，其余属性放在 .zjs-editor 上；null/undefined 属性值会被剔除。",
  "demo.docsB.tteInheritKeys":
    "onKeyDownCapture 绑在外层容器捕获阶段，先于 ProseMirror handleKeyDown 与宿主处理执行；串联提交时请判断输入法组合态（isComposing 或 keyCode 229）与 defaultPrevented。",
  "demo.docsB.tteBehPlainDoc":
    "plainTextDoc 按换行符把纯文本拆成段落 JSON，不解析 HTML/Markdown 也不转义行首符号。输出时单行用 getText()，多行文本用 blockSeparator 换行，Markdown 用去实体转义的 getMarkdown()。",
  "demo.docsB.tteBehBridge":
    "外部 value 与上次本地导出一致时跳过 setContent，保留光标选区。外部值真正变化时以 emitUpdate: false 更新并把光标移到文末；输入法组合期间延迟到 compositionend 应用。",
  "demo.docsB.tteBehRebuild":
    "改动 plainMode、singleLine、placeholder 或 autoFocus（useEditor 依赖）会用当前 value 重建编辑器；disabled、mentionPeople、ghostText、editableProps 与 onChange 原地更新，不重建。",
  "demo.docsB.tteBehGhostDetail":
    'GhostText（PluginKey "zjsGhostText"）在文档变更时清空状态，经 tr.setMeta 更新提示。仅在提示非空且光标折叠时，在光标处渲染一个 span.zjs-editor-ghost 挂件。',
  "demo.docsB.tteBehI18nIme":
    "Lexical 因输入法回归退役后 TipTap 为唯一输入引擎。宿主 Enter/Escape 快捷键应走 onKeyDownCapture 并判断 isComposing 或 keyCode 229；./chat 内部以带 229 保护的 textarea 懒加载兜底。",
  "demo.docsB.tteBehLangSelect":
    "CodeLanguageSelect（来自 ./editor）包装 Dropdown，选项取 CODE_LANGS 与 LANG_LABELS，必填 value 与 onValueChange，触发器高 h-7。代码块不自动挂载选择器，需宿主在代码外框自行挂载。",
  "demo.docsB.tteMatSummary":
    "编辑主体由 .zjs-editor token 皮肤驱动（透明底、墨色字、舒展行高），外层为 group relative。固定工具栏用不透明 bg-surface 纸面条，BubbleMenu 走浮动玻璃控件材质。",
  "demo.docsB.tteMatInput":
    '外层字段宿主（SearchBox variant="field"、InlineEdit）在 TipTapEditor 外组合 INPUT / INPUT_FOCUS_WITHIN（field-optics 内凹加 focus-within 焦点环），共享同一输入壳。',
  "demo.docsB.tteMatFrag":
    "INPUT 与 INPUT_FOCUS_WITHIN 来自 src/styles/fragments.ts，装饰包裹 TipTapEditor 的字段外壳；编辑器自身用 editor.css 的 .zjs-editor。",
  "demo.docsB.tteRelSearchBox":
    '通过 variant="field" / "capsule" / "bare" / "panel" 预设封装 TipTapEditor 的 SearchBox。',
  "demo.docsB.tteRelInlineEdit": '基于 TipTapEditor format="text" 并带单行/自动增长按键契约的 InlineEdit。',
  "demo.docsB.tteRelEditorChrome": "展示工具栏、气泡菜单与提及面板 UI 表面的编辑器外框与面板画廊。",
  "demo.docsB.tteRelProse": "只读构建期 HTML 排版表面 Prose（渲染侧对应物，不是 TipTap 输入引擎）。",
  "demo.docsB.tteExPlainTitle": "纯文本多行笔记（format=text）",
  "demo.docsB.tteExPlainWhy":
    '多行 format="text" 开启 plainMode（即便 toolbar 默认 true 也关工具栏），保留字面 # 与 * 并按换行导出文本行。',
  "demo.docsB.tteExMentionTitle": "带实时 @ 提及与幽灵提示的 Markdown 编辑器",
  "demo.docsB.tteExMentionWhy":
    "Markdown 模式配工具栏、10rem minHeight、mentionPeople 与 ghostText；输入任意字符即可观察提示随文档变更立即清空。",
  "demo.docsB.plWhen":
    "把文章列表渲染为细线分隔的行内 article（非卡片），带日期水印、衬线 h2、状态图标、元信息与标签；同页演示 BackLink 等配套件。",
  "demo.docsB.plVarHref": '单条链接优先级：item.href 优先，其次 hrefFor(item)，最后回退到 hrefBase + item.slug + "/"。',
  "demo.docsB.plVarStatus":
    "locked 和 deck 标志在标题后追加 Lock / Presentation 图标（text-accent-strong）及供读屏器朗读的括号说明。",
  "demo.docsB.plVarCompanions":
    "配套导出：BackLink（带 ArrowLeft 的打印隐藏返回链接）、ViewAllLink（右对齐带 ArrowRight 的链接）与 TagList（#标签行）。",
  "demo.docsB.plPropItems":
    "PostListItem 对象数组。每项渲染一个 <article key={item.slug}> —— 请保证 slug 在数组内唯一（slug 就是 React key）。",
  "demo.docsB.plPropHrefBase":
    '仅在 item.href 与 hrefFor 都缺失时使用的基础路径（默认 "/blogs/"），回退拼接为 hrefBase + item.slug + "/"。',
  "demo.docsB.plPropHrefFor":
    "可选条目级链接构造函数 (item: PostListItem) => string —— 优先级高于 hrefBase，但低于 item.href。",
  "demo.docsB.plPropLink":
    '宿主 SPA 链接组件（默认 BareLink）。外层文章链接收 className="block" 与 href；内部标签不传 linkComponent，保持纯文本 span。',
  "demo.docsB.plPropLabels":
    '状态图标读屏文案覆盖 { locked?: string; deck?: string } —— 默认取内置目录 t("post.locked") 与 t("post.deck")。',
  "demo.docsB.plInheritClass":
    "PostList 的 className 合并到带 DIVIDE_LIST 默认分隔线的根 div 上。配套组件同样接收 className，分别落在 ViewAllLink 根 div、BackLink 链接和 TagList 外框。",
  "demo.docsB.plBehStructure":
    "每行 article 裁切横向溢出以防水印撑破窄屏。displayDate（dateLabel ?? date）非空时作为 aria-hidden 水印渲染，整块内容由一个 Link 包住 serif h2 标题与尾部 ArrowUpRight。",
  "demo.docsB.plBehMetaTags":
    "日期（time 标签，dateTime 优先取 ISO date）、meta 与 xs Tag 分类任一存在时渲染元信息行。下方 TagList 排除分类且不传 hrefFor，渲染纯 span 避免嵌套链接。",
  "demo.docsB.plBehCompanions":
    "配套组件：BackLink（href、label）渲染带 ArrowLeft 的返回链接；ViewAllLink 配尾部 ArrowRight。TagList 滤除 exclude 后渲染 #标签（传 hrefFor 为链接，否则为 span），为空时返回 null。",
  "demo.docsB.plMatSummary":
    "文字优先的编辑纸面：文章不套卡片盒，只用 divide-y 细线、标题背后的 GHOST_DATE 描边水印与 mono META 行。",
  "demo.docsB.plMatMeta": "META = font-mono text-xs text-ink-3 —— 元信息行字体，也是 BackLink 等宽返回标签的基础样式。",
  "demo.docsB.plMatFrag":
    "META、DIVIDE_LIST 与 GHOST_DATE 均导出自 src/styles/fragments.ts，在 PostList.tsx 中组合（META 也供 BackLink 使用）。",
  "demo.docsB.plRelPostNav": "从列表点击进入文章后，位于文末的上一篇/下一篇相邻导航 PostNav。",
  "demo.docsB.plRelDetailHeader": "从 PostList 打开单篇文章后位于正文上方的详情页头部 DetailHeader。",
  "demo.docsB.plRelTag": "用于分类胶囊与标签块的单个 Tag 原子。",
  "demo.docsB.plRelBareLink": "BackLink、ViewAllLink、PostList 与 TagList 链接默认底层使用的 BareLink 纯锚点。",
  "demo.docsB.plExTitle": "带锁定与演示文稿状态的文章行",
  "demo.docsB.plExWhy": "三条带 href 的文章行（在外层拦截点击以隔离哈希路由），演示标签按分类去重与背景日期水印。",
  "demo.docsB.acWhen":
    "文章末尾署名卡：带角部胶带的 PaperSheet 信笺，配 48px 头像（图标兜底）、署名标题/副标题与可选装饰邮戳。",
  "demo.docsB.acVarTape":
    '胶带与倾角确定可复现：PaperSheet 接收 tape={{ corner: "end", seed: seed ?? name }} 与 tilt="auto"，倾角由 cardTilt(seed) 算出。',
  "demo.docsB.acVarAvatar":
    "头像用 48px 的 Image 原子配 UserRound 兜底图标与同尺寸 fallbackClassName，缺图或加载失败时圆形槽位不塌。",
  "demo.docsB.acPropName": "必填作者/署名姓名 —— 用作头像 alt 文本、默认标题与默认胶带种子。",
  "demo.docsB.acPropTitle": "主署名行 ReactNode —— 省略时默认取 name（title ?? name）。",
  "demo.docsB.acPropSubtitle":
    "可选副行节点 ReactNode（许可协议链接、简介、版权说明），样式 text-xs text-ink-3 —— 支持放链接或纯文本。",
  "demo.docsB.acPropAvatar":
    '可选头像图片 URL，传给 Image 原子（alt={name}、宽高 48、fit="cover"）；省略时直接显示 UserRound 兜底图标。',
  "demo.docsB.acPropPostmark":
    "可选邮戳双行 { top, bottom }：top 映射给 Postmark 的 date，bottom 映射给 label；sm 断点以下隐藏且不响应指针。",
  "demo.docsB.acPropSeed":
    "确定性胶带种子字符串（省略时通过 seed ?? name 默认取 name），驱动 PaperSheet 角部胶带和自动 cardTilt 倾角。",
  "demo.docsB.acInheritClass":
    'className 合到带 "print-hide mt-12" 的外层 div（放进自带间距的卡里可传 className="mt-0"）；根节点在打印时始终隐藏。',
  "demo.docsB.acBehSheet":
    'AuthorCard 在 print-hide、mt-12 的外层 div 内放 PaperSheet（end 角胶带以 seed ?? name 为种子，tilt="auto"，p-5 横向布局）。仅一条非居中胶带时按种子算出固定倾角。',
  "demo.docsB.acBehAvatarText":
    "标题为 text-sm 中等字重墨色，可选副行（真值时渲染）为 xs 弱墨色。文字块用 min-w-0 flex-1 包裹，长文换行不会把邮戳挤出屏幕。",
  "demo.docsB.acRelPaperNote": "AuthorCard 底层使用的 PaperSheet 纸质信笺材料。",
  "demo.docsB.acRelPostmark": "AuthorCard 内部使用的实体邮戳组件，在 sm 及以上屏幕显示。",
  "demo.docsB.acRelAvatar": "只需紧凑身份头像而不需要纸面署名卡时使用的独立 Avatar 原子。",
  "demo.docsB.acExTitle": "带许可链接与邮戳的署名信笺",
  "demo.docsB.acExWhy":
    "不传 avatar 直接展示 UserRound 兜底图标，用 mt-0 适配卡片内嵌，并传显式 seed 使胶带图案独立于姓名。",
  "demo.docsB.nfWhen": "标准 404 / 未找到页组合：居中平直 PAPER_CARD 内放裸 EmptyState，包含页面 h1 与单个琥珀动作。",
  "demo.docsB.nfVarAction":
    "动作形态由 onAction 决定：传入时渲染实心 Button（忽略 href）；省略时渲染带 BTN_PRIMARY 样式的 Link（linkComponent ?? BareLink）。",
  "demo.docsB.nfVarH1": '通过 EmptyState heading="h1" 输出页面 h1；在独立 404 页面上不要再额外渲染同级 h1。',
  "demo.docsB.nfPropTitle": '大号状态标题字符串（默认 "404"）—— 传给 EmptyState 的 title。',
  "demo.docsB.nfPropDescription": '说明文字字符串 —— undefined 时默认取内置目录 t("notFound.description")。',
  "demo.docsB.nfPropActionLabel": '返回首页动作文字字符串 —— 默认取 t("notFound.action")（作为按钮文字或链接文字）。',
  "demo.docsB.nfPropHref":
    '返回目标链接（默认 "/"），传了 onAction 时忽略。哈希路由下单用 "/" 会跳向服务器根路径，需用 linkComponent 拦截。',
  "demo.docsB.nfPropOnAction":
    "可选点击回调 () => void：传入后动作从链接变为主按钮 Button，适合命令式路由跳转或提示反馈。",
  "demo.docsB.nfPropLinkComponent":
    "仅在链接模式使用的宿主 SPA 链接组件（默认 BareLink）；传路由 Link 可走客户端跳转而非整页刷新。",
  "demo.docsB.nfPropIcon": "自定义前导图标节点，默认是 size-7 的 Compass；EmptyState 会把传入的图标元素克隆为 size-7。",
  "demo.docsB.nfInheritClass":
    "className 合并到外层居中容器（默认上下 pt-24/pb-24 内边距与淡入上移动画）；Playground 传 py-10 以收紧卡片内的纵向留白。",
  "demo.docsB.nfBehTree":
    'NotFound 居中放一张 PAPER_CARD，内嵌 bare、heading="h1" 的 EmptyState，带默认 Compass 图标与标题/描述回退。因 EmptyState 不设壳，外层纸卡是唯一材质面。',
  "demo.docsB.nfBehHref":
    '哈希路由下请传 onAction 或映射到路由的 linkComponent；默认链接模式写死 href="/"，会脱离哈希路由直接向服务器请求根路径。',
  "demo.docsB.nfMatSummary":
    "动作卡用纸面法则：平直棉纸 PAPER_CARD（0° 倾斜、不粘胶带）、裸 EmptyState 与实心琥珀墨章按钮，打印干净。",
  "demo.docsB.nfMatPaper": "PAPER_CARD = rounded-card bg-paper paper-optics shadow-card —— 承载空态内容的棉纸纸基。",
  "demo.docsB.nfMatPrimary": "链接模式下把 BTN_PRIMARY 墨章类直接加在 Link 锚点上，使外观与主按钮完全一致。",
  "demo.docsB.nfMatFrag": "PAPER_CARD 与 BTN_PRIMARY 由 NotFound.tsx 从 src/styles/fragments.ts 导入。",
  "demo.docsB.nfRelSectionHeading":
    "构成 NotFound 的底层 EmptyState 原语（在 SectionHeading / EmptyState 页详细记录）。",
  "demo.docsB.nfRelButton": 'NotFound 传入 onAction 时渲染的 Button variant="primary" 主按钮。',
  "demo.docsB.nfRelBreadcrumb": "在自定义未找到页面布局中可选搭配的面包屑 Breadcrumb 导航。",
  "demo.docsB.gcWhen":
    "通过 @giscus/react 以视口懒加载方式嵌入 GitHub Discussions：首屏零请求，未配好显示占位卡，主题切换实时换肤且保留草稿。",
  "demo.docsB.gcVarUnconfigured":
    "repo、repoId、category、categoryId 任一为空时渲染裸 EmptyState 占位卡，完全不请求外部脚本或 iframe。",
  "demo.docsB.gcVarLazy":
    "配置完整且进入视口（useInView once: true）后，在预留的 min-h-32 盒内挂载 Giscus 并持续保持挂载。",
  "demo.docsB.gcVarTheme":
    "light/dark/black 三档经 watchThemeTier 只换 theme URL 不改 React key（草稿保留）；routeKey 变化则重挂载到新讨论。",
  "demo.docsB.gcPropRepo": `GiscusConfig 的 repo，格式为 "owner/name" 或 "" —— 精确 TS 类型为 \${string}/\${string} | ""（含 "/" 的字符串模板字面量与空串未配置哨兵的联合类型）。传空串渲染占位卡。GiscusConfig 四个字段（repo、repoId、category、categoryId）在 TS 类型上均必填 —— 未配置时传 "" 即显示占位卡。`,
  "demo.docsB.gcPropRepoId": "来自 giscus.app 的仓库 GraphQL node ID（string）—— 类型必填键；空串会被视为未配置完整。",
  "demo.docsB.gcPropCategory": 'Discussions 分类名称（如 "Announcements"）—— 类型必填键；空串会被视为未配置完整。',
  "demo.docsB.gcPropCategoryId": "来自 giscus.app 的分类 GraphQL ID —— 类型必填键；空串会被视为未配置完整。",
  "demo.docsB.gcPropRouteKey":
    "路由标识字符串（如 pathname 或文章 slug）—— 必填属性。作为 key={routeKey} 传给 <Giscus>：routeKey 改变会重新挂载组件，使 SPA 路由切换干净地加载对应讨论串。",
  "demo.docsB.gcPropLang":
    '转发给 giscus 的界面语言代码（如 "zh-CN"、"en"）—— 默认取包内 LocaleProvider 当前 locale（lang ?? locale）。',
  "demo.docsB.gcPropMapping":
    '讨论串映射策略："pathname"（默认）、"url"、"title"、"og:title"、"specific" 或 "number"。',
  "demo.docsB.gcPropThemeFor":
    '可选自定义主题样式地址函数 (dark: boolean) => string，参数 dark 为 (tier !== "light")。默认拼出 origin + /giscus-{tier}.css（如 giscus-light.css、giscus-dark.css、giscus-black.css，由 ZJDesign 的 giscusThemeAssets Vite 插件提供与构建产物输出）。',
  "demo.docsB.gcPropLabels":
    "可选 Partial<GiscusCommentsLabels> 覆盖 title（标题文字）、notConfigured 与 notConfiguredBlurb —— 默认取内置 i18n 目录（如 comments.title）。",
  "demo.docsB.gcInheritClass":
    'className 合并到外层 <section className={cn("print-hide mt-14 border-t border-line pt-8", className)}> 上 —— 内嵌进卡片/面板时请传 mt-0 border-t-0 pt-0（如上方 Playground）。打印输出始终隐藏。',
  "demo.docsB.gcBehConfigured":
    "configured = Boolean(repo && repoId && category && categoryId) —— 四个字段都非空才会挂载 Giscus。外层 <section> 和 <h2> 标题（CARD_TITLE 类加 size-4 MessageSquare 图标与 L.title）无论是否配置完整都会渲染，随后要么是占位 div（CARD px-6 py-8 内放 line=notConfiguredBlurb、title=notConfigured 的 EmptyState bare），要么是 min-h-32 容器里的评论组件。",
  "demo.docsB.gcBehInView":
    "通过容器 ref 上的 useInView<HTMLElement>({ once: true }) 实现视口懒挂载：只有 visible 为真时才挂载评论组件子树 —— 读者滚动到评论区之前没有任何 giscus 网络/脚本/iframe 请求，且加载完成后向上滚回也不会卸载。未配置占位分支立即渲染不等交叉观察。",
  "demo.docsB.gcBehThemeSync":
    '不丢草稿的三档主题同步：tier state 初始取 resolveThemeTier()（SSR 下回退 "light"），由 useEffect(() => watchThemeTier(setTier), []) 持续订阅主题档位。传给 <Giscus> 的 theme 是 themeFor ? themeFor(dark) : origin + "/giscus-" + tier + ".css"（SSR 期间为空串）；因为 React key 是 routeKey（不是 theme），主题切换只更新 @giscus/react 的 theme 属性（转发消息给已有 iframe 换 CSS）而不会重建 iframe —— 正在输入的评论草稿在换肤后保留！固定传给 giscus 的参数：emitMetadata="0"、inputPosition="top"、reactionsEnabled="1"、strict="0"。',
  "demo.docsB.gcBehPeer":
    "可选 peer 与样式契约：GiscusComments 从 ./comments 子路径引入 @giscus/react（可选 peer 依赖 —— 使用评论的宿主应用必须自行安装），并依赖 ./comments/*.css 导出的三套镜像样式 giscus-light.css / giscus-dark.css / giscus-black.css。在 Vite 应用中，@hezhijie0327/zjdesign/comments/vite 的 giscusThemeAssets() 插件会在开发时提供三个文件并在客户端构建根目录输出它们（仅限 Node/Vite 使用 —— 切勿从浏览器 comments 桶文件导入该插件）。",
  "demo.docsB.gcMatSummary":
    "GiscusComments 区块外框采用纸面材质：CARD_TITLE 衬线标题配暗色图标、未配置态用 CARD 纸面占位卡，评论 iframe 内使用镜像暖纸/深色/OLED 三档的专属样式表。",
  "demo.docsB.gcMatCard":
    "CARD = rounded-card border border-line bg-surface paper-optics shadow-card —— 未配置占位卡片表面。",
  "demo.docsB.gcMatTitle":
    "CARD_TITLE = font-serif text-lg font-semibold tracking-editorial text-ink text-pretty —— 区块 h2 标题排版样式。",
  "demo.docsB.gcMatFrag": "CARD 与 CARD_TITLE 由 GiscusComments.tsx 从 src/styles/fragments.ts 导入。",
  "demo.docsB.gcRelProse": "博客正文 Prose 表面 —— 评论区通常挂载在一篇文章正文的下方。",
  "demo.docsB.gcRelPostList": "包含文章链接的 PostList 列表页，点入的文章页底部挂载评论区。",
  "demo.docsB.gcRelReader": "在正文之后放置评论区的长文阅读器布局 Reader。",
  "demo.docsB.gcRelFooter": "网站布局中位于评论区下方的 Footer 页脚。",
  "demo.docsB.cpWhen":
    "CommandPalette 是 Ctrl/⌘+K 快速跳转命令面板：顶部对齐遮罩、强玻璃组合框面板、带 listbox aria-activedescendant 的 TipTap SearchBox 输入框、相关性排序与键盘优先选择。",
  "demo.docsB.cpVarStatic":
    "静态列表：直接传 items 数组 —— 数据源取 staticItems ?? loadedItems，非空查询时按 matchRank 相关性排序过滤。",
  "demo.docsB.cpVarLazy":
    "loadItems 懒加载：仅当 items 被省略（staticItems === undefined）时才触发 —— 传 items={[]} 会禁用 loadItems！",
  "demo.docsB.cpVarUncontrolled":
    "非受控模式（省略 open）：面板通过 Ctrl/⌘+K 或 window 自定义事件（openEvent）自行打开。受控模式传 open + onOpenChange。",
  "demo.docsB.cpPropItems":
    "静态条目数组 T extends CommandPaletteItem（必填 id、title；可选 description?、tags?、badge?、icon?）。若省略且提供 loadItems，则首次打开时懒加载。",
  "demo.docsB.cpPropLoadItems":
    "异步加载函数 () => Promise<T[]>，在首次打开且 items 属性为 undefined 时执行一次（每个挂载实例只加载一次）。结果缓存在 loadedItems state 中（同一挂载实例后续再次打开不会重新请求 —— 重新挂载才会再拉取）。",
  "demo.docsB.cpPropOnSelect":
    "必填选中回调 (item: T) => void —— 在 choose(item) 中先执行 setOpen(false) 关闭面板再调用它（关闭与回调在同一次状态批处理中触发）。",
  "demo.docsB.cpPropOpen":
    "受控打开状态：当 open !== undefined 时为受控（显示值取 openProp；只有非受控时 setOpen 才更新内部 state）。",
  "demo.docsB.cpPropOnOpenChange":
    "setOpen 在受控与非受控模式下都会触发的回调 (open: boolean) => void —— 受控模式下必须传它来更新 open。",
  "demo.docsB.cpPropHotkey":
    "是否在 window keydown 上注册全局 Ctrl/⌘+K 切换快捷键（默认 true）。当宿主外壳已有全局命令面板时请传 hotkey={false}，避免两个面板同时响应切换。",
  "demo.docsB.cpPropOpenEvent":
    "可选的 window 自定义事件名称字符串：收到该事件时打开面板（setOpen(true)，只打开不关闭；不使用事件 detail 参数）。",
  "demo.docsB.cpPropLabels":
    "可选 Partial<CommandPaletteLabels> 字段覆盖 —— 每个字段独立回退到内置 search.* 目录文案。",
  "demo.docsB.cpPropEmptyLimit":
    "去除空白后的查询串为空时最多显示的条目数（默认 8）—— 直接 source.slice(0, emptyLimit)，保持原始数组顺序。",
  "demo.docsB.cpPropResultLimit":
    "非空查询时最多显示的排序后结果数（默认 12）—— 在过滤掉 matchRank 为 null 的项并按 rank 升序排序后截取。",
  "demo.docsB.cpInheritClass":
    'className 合并到内部 role="dialog" 面板盒上（位于 MENU、max-w-xl 宽度与动画类之后），而不是外层遮罩 scrim 上。',
  "demo.docsB.cpBehSetOpen":
    "受控/非受控状态：internalOpen 初始 false；open = isControlled ? openProp : internalOpen。setOpen(next) 只在 !isControlled 时更新 internalOpen，并始终调用 onOpenChange?.(next)。Escape 完全交给 useDialogFocus 处理（onEscape → setOpen(false)）—— 面板不加任何 window Escape 监听，因此 Escape 绝不会重复触发或冒泡到页面快捷键。",
  "demo.docsB.cpBehLazyCatch":
    "懒加载细节：effect 守卫为 (!open || staticItems !== undefined || !loadItems || loadedItems !== null) 直接返回 —— 因此只在首次打开、items 未传且有 loadItems 时拉取并缓存；.catch 会 setLoadedItems([])（加载失败降级为空列表提示而不是无限转圈）。当 source === null（懒数据尚未返回且无静态列表）时列表框显示 L.loading；source 就绪但匹配数为 0 时显示 L.noResults（查询非空）或 L.empty（查询为空）。",
  "demo.docsB.cpBehRankHighlight":
    'matchRank 是不区分大小写的子串匹配排序而非模糊匹配：title 包含关键词 → rank 0；否则任一 tag 包含 → rank 1；否则 description 包含 → rank 2；否则 null（被过滤掉）。同 rank 保持原数组相对顺序（稳定排序）。去空白查询为空时直接返回 source.slice(0, emptyLimit)。命中高亮把命中段包成行内 <mark>，类名 "inline bg-transparent p-0 font-semibold text-accent before:hidden" —— 刻意覆盖全局 <mark> 底部色条/内边距，使单字母命中也不破坏字距。',
  "demo.docsB.cpBehKeys":
    '输入框在 SearchBox onKeyDownCapture 中的键盘导航：先对输入法组合态提前 return（isComposing || keyCode === 229），让中文候选 Enter/方向键原样通过。ArrowDown 做夹紧（Math.min(i+1, results.length-1)）、ArrowUp 做夹紧（Math.max(0, i-1)）—— 都不循环首尾！Home 跳到 0，End 在有结果时跳末项。Enter 始终调用 preventDefault()（即使没有匹配项 —— 阻止 TipTap 插入换行和 SearchBox 自身 submit 分支，因为 SearchBox 在捕获钩子后检查 event.defaultPrevented），仅在 results[active] 存在时才 choose。鼠标移入选项（onMouseEnter）也会同步 activeIndex(i)；active 变化时调用 scrollIntoView({ block: "nearest" }) 滚入可视区。',
  "demo.docsB.cpBehFocusExit":
    "生命周期与焦点：useExitPresence(open) 提供 render/closing（portal 在 open 变 true 后晚一拍提交挂载）。Portal 渲染完成后聚焦 TipTap contenteditable（立即 focus() 加 requestAnimationFrame 兜底，清理时取消 rAF）。query 与 activeIndex 只在退出动画结束后重置（!render 的 effect 把 query 设为空、activeIndex 设 0），避免淡出中途文字闪白。useScrollLock(render) 引用计数锁定背景滚动。关闭态带 inert、pointer-events-none 与 animate-glass-out / 遮罩 animate-fade-out。",
  "demo.docsB.cpBehDomA11y":
    'ARIA 与 Portal 结构：通过 createPortal 挂到 document.body（或通过 useOverlayPanel 挂进 overlay 容器）—— 外层遮罩 role="presentation"，用 MODAL_SCRIM（fixed）或 MODAL_SCRIM_PANEL（绝对定位于浮层内）加 "items-start pt-[12vh]" 顶距 12vh；onMouseDown 仅在 !closing 且 event.target === event.currentTarget（点在遮罩本体而非面板）时关闭。内层对话框 role="dialog" aria-modal="true" aria-label={L.title} tabIndex={-1} w-full max-w-xl overflow-hidden + MENU。输入行是 SearchBox variant="bare" compact dense singleLine format="text"，editableProps 带 role="combobox"、aria-autocomplete="list"、aria-expanded: true、aria-controls={listId}、aria-activedescendant（有结果时指向 option 的 id），尾部放 <Kbd>ESC</Kbd>；结果区 role="listbox" id={listId} max-h-80 overflow-y-auto，选项为 Button role="option" tabIndex={-1} aria-selected；激活项为 bg-accent-soft text-accent（右侧 badge 变为 accent soft，未激活为 neutral outline）；底部显示 Kbd 提示（↑↓ 选择、↵ 打开、ESC 关闭对应 labels）。',
  "demo.docsB.cpBehShellHotkey":
    "Playground 外壳快捷键说明：Playground 顶部全局 CommandPalette 传了 hotkey={false}（App.tsx），因此在当前演示页上只有页级 CommandPalette（hotkey 默认 true）响应 Ctrl/⌘+K —— 不会出现两个面板同时开关。演示面板初始关闭（open=false）藏在 Open 按钮后，加载时不会遮挡页面文字。",
  "demo.docsB.cpMatSummary":
    'CommandPalette 是浮在内容上方的导航玻璃控件 —— 遮罩上的强玻璃 MENU 面板，带玻璃折射与浮起阴影 —— 内部输入框用无壳的 SearchBox variant="bare"，使玻璃只出现一层，绝不玻璃叠玻璃。',
  "demo.docsB.cpMatMenu":
    "MENU = GLASS_STRONG + rounded-menu p-1（面板内部各段用自己的 px-4 py-1.5 输入行与 p-2 列表内边距组织）。",
  "demo.docsB.cpMatScrim":
    "MODAL_SCRIM / MODAL_SCRIM_PANEL：共享 --scrim 遮罩色与 blur-scrim 模糊 —— 注册模态遮罩材质，不用裸黑色值。",
  "demo.docsB.cpMatMeta":
    "底部快捷键提示行使用 META 等宽小字（font-mono text-xs text-ink-3）配 Kbd 键帽，上方以 border-t border-line 细线分隔。",
  "demo.docsB.cpMatFrag":
    "MENU、META、MODAL_SCRIM 和 MODAL_SCRIM_PANEL 均由 CommandPalette.tsx 从 src/styles/fragments.ts 导入。",
  "demo.docsB.cpRelSearchBox": '嵌在 CommandPalette 内部承担输入的 SearchBox variant="bare" 组合框。',
  "demo.docsB.cpRelHotkey": "在 CommandPalette 顶部与底部提示区展示的 Kbd 键帽（Hotkey/Kbd 家族）。",
  "demo.docsB.cpRelKbd": "面板内用于 ESC、↑↓ 与 ↵ 提示的单个 Kbd 键帽原子。",
  "demo.docsB.cpRelModal": "当需要纸面上的表单/文档对话框（而非玻璃命令菜单）时使用的 Modal 模态对话框。",
  "demo.docsB.lsWhen":
    "LockScreen 是用于解锁加密文档/内容的封印信笺密码表单：原生密码 Input 输入框（绝不进 contenteditable）、显示/隐藏图标按钮、主提交按钮，以及纸面信笺上的随行邮戳封印。",
  "demo.docsB.lsVarSubmit":
    '提交生命周期：pending 时禁用输入框与主按钮（按钮文字切到 labels.pending）；onSubmit 返回 false 显示内联 role="alert" 错误并保留已输入密码；返回 true 后的解锁视图切换完全由宿主负责。',
  "demo.docsB.lsVarReveal":
    "显示/隐藏开关通过后缀 IconButton（active={reveal}）切换 Input 的 type（password / text），不重新挂载输入框因此已输入内容不丢。",
  "demo.docsB.lsPropSeed":
    "LockScreenProps 中类型必填的字符串，仅为兼容宿主 API 保留 —— 源码真相：LockScreen 函数签名只解构 { onSubmit, labels, className }，运行时完全不读取 seed（平直 PAPER_CARD 无胶带无倾斜，不需要种子）。为满足 TS 类型仍请传入有意义的内容标识。",
  "demo.docsB.lsPropOnSubmit":
    "必填异步解锁函数 (password: string) => Promise<boolean>：密码正确返回 true，密码错误返回 false。重要提示：组件内部用 try/finally 但没有 catch —— 若 onSubmit 抛出 rejected promise，会形成未处理的 Promise 拒绝；宿主务必在 onSubmit 内部自行 catch 解密/网络异常并返回 false。",
  "demo.docsB.lsPropLabels":
    "可选 Partial<LockScreenLabels> 覆盖全部 11 个文案（eyebrow、title、description、label、placeholder、show、hide、submit、pending、wrong、stamp）—— 每项独立回退到内置 lock.* 目录文案。",
  "demo.docsB.lsInheritClass":
    'className 合并到外层 <div className={cn("mx-auto mt-2 w-full max-w-md", className)}> 容器上（包住 PAPER_CARD 纸卡）。',
  "demo.docsB.lsBehSubmitFlow":
    'handleSubmit 精确流程（form onSubmit 首先 event.preventDefault()）：守卫 if (pending || password === "") return;（阻止重复提交且空密码不提交）；setPending(true)；setFailed(false)；try { const ok = await onSubmit(password); if (!ok) setFailed(true); } finally { setPending(false); }。注意：传给 onSubmit 的 password 不会由 LockScreen 去除首尾空格 —— 原样传入用户输入。',
  "demo.docsB.lsBehErrorAria":
    '错误关联：inputId = useId()，errorId 为 inputId 加 -error 后缀；Input 收到 invalid={failed}、aria-describedby（仅 failed 时指向 errorId）与 disabled={pending}；下方错误 <p> 带 id={errorId}、role="alert"、text-xs text-danger 显示 L.wrong。在 Input 中输入会立即清除 failed（onChange 同时 setPassword 与 setFailed(false)）。提交按钮 disabled={pending || password === ""}，pending 时显示 L.pending 否则显示 L.submit。',
  "demo.docsB.lsBehInputQ2":
    '密码绝不进入 contenteditable（Q2 边界）：LockScreen 使用原生 <input> 原子 Input，type 为 reveal ? "text" : "password"，autoComplete="off"，等宽加宽字距样式（[&_input]:font-mono tracking-[0.2em]），后缀 suffix 放显示切换 IconButton（size="xs" variant="bare" active={reveal} label 取 reveal ? L.hide : L.show）。Input 外层类含 h-9 w-full。',
  "demo.docsB.lsBehSuccessHost":
    "LockScreen 自身没有已解锁状态，绝不渲染成功界面：当 onSubmit 返回 true 时它只是正常结束 finally 中的 setPending(false)（failed 保持 false，表单仍显示密码）。宿主必须在拿到 true 后自行切换为已解锁内容或跳转页面 —— 正如 LockScreenDemo 设置 unlocked=true 把 LockScreen 替换为解锁后的纸条与“重新封印”按钮。",
  "demo.docsB.lsMatSummary":
    "封印表单纸面材质法则：0° 平直无格棉纸 PAPER_CARD（表单纸保持平直 —— 密码表单上不用撕裂边、不粘角胶带、不加倾角），标题旁是随行而非绝对覆盖的 pointer-events-none 邮戳（也不是高高的页脚横条），配实心墨色主按钮。",
  "demo.docsB.lsMatPaper": '内层纸卡类为 cn(PAPER_CARD, "p-5 sm:p-6") —— 带接触阴影的棉纸底面。',
  "demo.docsB.lsMatEyebrow":
    "顶部眉行与表单字段标签使用 EYEBROW 等宽眉标（<label htmlFor={inputId}> 与原生 input id 关联）。",
  "demo.docsB.lsMatFrag":
    "PAPER_CARD 与 EYEBROW 由 LockScreen.tsx 从 src/styles/fragments.ts 导入；Postmark 为 ./paper 物理邮戳组件。",
  "demo.docsB.lsRelSealedDossier": "组合解锁流程与文档展示的 SealedDossier 加密档案场景组件。",
  "demo.docsB.lsRelCryptoUnlock": "与 LockScreen 的 onSubmit(password) 契约搭配的 crypto 解锁提交工具函数。",
  "demo.docsB.lsRelInput": "LockScreen 内部承载密码文本的原生 Input 组件。",
  "demo.docsB.lsExTitle": "带演示口令的独立密码表单",
  "demo.docsB.lsExWhy":
    "输入演示口令 paper 返回 true；其他任意非空字符串返回 false 以展示内联错误且不清空已输入文字。自定义 labels 避免与上方演示按钮名称重复。",
  "demo.docsB.sn2When":
    "SiteNav 是家族网站头部组合：NavBar 横条左侧放品牌标识，md 及以上居中放桌面胶囊链接，md 以下由汉堡按钮弹出 MobileMenu 抽屉，自身管理抽屉开合并在导航后自动收起。",
  "demo.docsB.sn2VarDesktop":
    '桌面链接行是 <nav className="hidden items-center gap-1 md:flex"> —— 在 768px（md 断点）以下隐藏。',
  "demo.docsB.sn2VarMobile":
    '汉堡 IconButton 带 className="md:hidden"，移动抽屉里渲染同一组 items，激活项为 rounded-field 浅琥珀底胶囊。',
  "demo.docsB.sn2VarClass":
    'SiteNav 的 className 直接透传给内部 NavBar（默认是吸顶/固定定位导航）—— 在页面区块或卡片内静态嵌入时请传 className="static"。',
  "demo.docsB.sn2PropBrand":
    "左侧品牌区 ReactNode（通常放宿主的 Wordmark 文字标识链接，如 <Wordmark>ZJBlog</Wordmark>）—— 作为 children 传给内部 NavBar。",
  "demo.docsB.sn2PropItems":
    "导航项数组 { href: string; label: string; active?: boolean } —— 同时用于桌面居中导航和移动抽屉（以 item.href 为 key）。",
  "demo.docsB.sn2PropActions":
    "右侧操作簇 ReactNode（搜索、主题、安装按钮等），放在汉堡按钮之前渲染在 NavBar 的 actions 槽 —— 移动抽屉只放页面链接（操作已在顶栏右侧）。",
  "demo.docsB.sn2PropLink":
    "宿主 SPA 链接组件，默认 BareLink。接收 LinkProps（包括驼峰 ariaCurrent 以及移动抽屉项上的 onClick）。",
  "demo.docsB.sn2PropLabels":
    '可选 Partial<SiteNavLabels> { menu?, open?, close? } 覆盖 —— 默认取内置目录 t("nav.mobileNav")、t("nav.openMenu")、t("nav.closeMenu")。',
  "demo.docsB.sn2PropMenuId":
    "移动抽屉的元素 id（传给 MobileMenu id={menuId}），与汉堡按钮的 aria-controls={menuId} 对应 —— 每页传一个稳定唯一的 id。",
  "demo.docsB.sn2PropCollapseKey":
    "收起抽屉的变化监听值（传当前 SPA 路由或 href）：effect 在 collapseKey 变化时执行 setOpen(false)（非 undefined 时首次挂载也会执行一次）。传路由路径可让抽屉在浏览器前进/后退与链接跳转后自动收起。",
  "demo.docsB.sn2InheritClass":
    "className 原样传给 NavBar 的 className 属性（SiteNav 用 Fragment <> 并列返回 <NavBar> 与 <MobileMenu> —— 外层没有额外包裹 div！）。",
  "demo.docsB.sn2BehAria":
    '桌面链接激活样式：ariaCurrent={item.active ? "page" : undefined}（BareLink 渲染为 aria-current="page"）+ relative rounded-full px-3 py-1.5 text-sm font-medium text-accent，并带底部琥珀细线（absolute inset-x-3 bottom-0 h-px rounded-full bg-accent —— 不依赖单一颜色传达激活态）。移动抽屉激活项为 bg-accent-soft font-medium text-accent 的 rounded-field 胶囊，点击时关闭抽屉。',
  "demo.docsB.sn2BehHamburger":
    '汉堡 IconButton 属性：aria-controls={menuId}、expanded={open}（IconButton 将 expanded 映射为 aria-expanded）、className="md:hidden"、label 按开合取 L.close 或 L.open，图标为 Menu / X（size-4 aria-hidden）。桌面居中 <nav> 通过 linkComponent ?? BareLink 渲染链接。',
  "demo.docsB.sn2BehLinkOnClick":
    "自定义 linkComponent 必须调用 props.onClick（并转发 ariaCurrent）才能让移动抽屉自动收起：SiteNav 给移动抽屉 <Link> 传入 onClick={() => setOpen(false)} —— 若自定义 linkComponent 忽略 onClick，抽屉选中后就不会收起（Playground 的 SiteNavDemo 先调用 onClick?.() 再更新 active）。Escape 与遮罩关闭则通过 MobileMenu 的 onClose 收起抽屉。",
  "demo.docsB.sn2MatSummary":
    "SiteNav 复用 NavBar 的浮动导航材质与下方的 MobileMenu 抽屉 —— 桌面链接是干净的胶囊文字配细线激活指示，移动端使用面板抽屉，绝不用笨重色块。",
  "demo.docsB.sn2MatDesktop":
    "桌面链接胶囊类 rounded-full px-3 py-1.5 text-sm transition-colors（激活 text-accent font-medium，默认 text-ink-2 hover:text-ink）。",
  "demo.docsB.sn2MatMobile":
    "移动抽屉项类 rounded-field px-3 py-2 text-sm transition-colors（激活 bg-accent-soft font-medium text-accent）。",
  "demo.docsB.sn2RelMobileMenu": "SiteNav 在 md 以下渲染的 MobileMenu 移动抽屉组件。",
  "demo.docsB.sn2RelLayoutNav": "SiteNav 内部组合的 NavBar 导航条骨架（品牌、居中、actions 三槽位）。",
  "demo.docsB.sn2RelWordmark": "为 SiteNav brand 品牌插槽设计的 Wordmark 文字标志组件。",
  "demo.docsB.sn2ExTitle": "静态内嵌并带 SPA 链接适配的 SiteNav",
  "demo.docsB.sn2ExWhy":
    'className="static" 关闭 NavBar 吸顶定位，使其在卡片内整齐内嵌；自定义 linkComponent 调用 onClick 并在演示中阻止页面跳转。',
  "demo.docsB.sbWhen":
    "StoryBar 是用于长落地页的横向章节吸顶栏（01 项目 · 02 文章 …），带编号章节链接、rAF 滚动侦测以及窄屏横向滚动。",
  "demo.docsB.sbVarSticky":
    '默认材质为吸顶在顶栏下方（top: calc(3.5rem + env(safe-area-inset-top))）的 GLASS 模糊栏，层级 z-40 —— 静态内嵌预览时传 className="static block"。',
  "demo.docsB.sbVarSpy":
    "激活章节由共享 useScrollSpy 追踪：30%–45% 视口阅读带加页面底部回退；激活链接显示 bg-surface-2 text-accent 与琥珀编号。",
  "demo.docsB.sbPropSections":
    '章节描述数组 { id: string; no: string; label: string }[] —— id 是目标元素 id，也用于 href="#" + section.id；no 是等宽胶片编号字符串（如 "01"）；label 是链接文字。请按文档顺序传入。',
  "demo.docsB.sbPropLabel":
    "必填左侧等宽眉行文字，同时作为 <nav aria-label> 无障碍名称（与 size-3.5 Clapperboard 图标一起以 tracking-[0.18em] 等宽小字渲染）。",
  "demo.docsB.sbPropTrailing":
    '可选右侧尾部插槽（例如归档/博客链接）—— 省略时回退为装饰性占位 <span aria-hidden="true" className="hidden lg:block" />。',
  "demo.docsB.sbPropOnJump":
    "自定义锚点点击处理函数 (event, id) => void —— 默认使用 hooks/animateScroll 的 jumpToSection。在哈希路由应用中建议传入自定义处理函数来控制 URL hash 变化。",
  "demo.docsB.sbInheritClass":
    'className 合并到根 <nav aria-label={label}> 的 GLASS 吸顶类之后 —— cn() 会消解 sticky 与 static 冲突（传 static 可取消吸顶，演示使用 "static block"）。',
  "demo.docsB.sbBehSpy":
    '滚动侦测来自共享 useScrollSpy(ids)（ids = useMemo(() => sections.map(s => s.id), [sections])）：到达页面底部（scrollY + innerHeight >= scrollHeight - 2）时高亮最后一个存在的章节；否则在 [30% 视高, 45% 视高] 阅读带内取 lastAbove ?? firstInBand（activeId 初始为 null，因此在首个标题越过阅读带之前没有任何链接高亮 —— StoryBar 不像 Anchor 那样回退到首项）。激活链接带 aria-current="location" 和 bg-surface-2 text-accent（默认 text-ink-3 hover:text-ink）；编号 span 用 film-number font-mono text-micro（激活 text-accent、默认 text-ink-3）。',
  "demo.docsB.sbBehJumpHash":
    '默认 onJump = jumpToSection（src/hooks/animateScroll.ts）：忽略修饰键或非左键点击；目标存在时调用 event.preventDefault()、scrollIntoViewAnimated(target, "start")，然后执行 window.history.replaceState(null, "", "#" + id) 并移动焦点（补 tabIndex=-1 后 focus({ preventScroll: true })）。注意 replaceState 会写入裸 "#id" hash（不触发 hashchange）：在哈希路由 SPA（"#/..."）中建议传自定义 onJump 阻止默认并滚动但不改写路由 hash（Playground 演示用 preventDefault + toast，下方示例用 preventDefault + scrollIntoView）。',
  "demo.docsB.sbBehOverflow":
    "内部横条布局：MEASURE 的 flex h-11 items-center justify-between gap-4 行；左侧标签 span 为 shrink-0；中间章节条是 flex min-w-0 items-center gap-1 overflow-x-auto，每个 <a> 为 shrink-0 whitespace-nowrap rounded-md px-2.5 py-1 text-control —— 窄屏手机下章节在条内横向滚动，绝不丢弃也不换行重叠。滚动侦测切换激活章节时，章节条会把激活链接重新居中到横条水平中线（直接滚动条内元素，经 animateScroll 并夹取到 [0, scrollWidth - clientWidth]；补间在触摸/滚轮时取消，手动拖动不会被反向拉扯）。",
  "demo.docsB.sbMatSummary":
    "StoryBar 是浮在内容上方的浮动玻璃导航条，使用 GLASS（glass-optics 静态折射 + 背景模糊）配底部细线 —— 属于导航控件材质，内部章节链接本身是安静的哑光文字强调。",
  "demo.docsB.sbMatGlass":
    "GLASS 片段组合玻璃底、glass-optics、backdrop-blur-glass 与 shadow-glass —— StoryBar 把左右上边框设为 0 只保留底边框。",
  "demo.docsB.sbMatMeasure":
    "MEASURE = mx-auto w-full max-w-7xl px-4 —— 内层内容版心宽度，使 StoryBar 与页面版心左右边距对齐。",
  "demo.docsB.sbMatFrag": "GLASS 与 MEASURE 由 StoryBar.tsx 从 src/styles/fragments.ts 导入。",
  "demo.docsB.sbRelAnchor": "同样基于 useScrollSpy、适合侧边栏竖向排布的 Anchor 目录替代方案。",
  "demo.docsB.sbRelSiteNav": "长页顶部 StoryBar 上方/下方的 SiteNav 全局导航栏。",
  "demo.docsB.sbRelLayoutPageFrame": "StoryBar 的 MEASURE 与之对齐的 PageFrame 版心与布局骨架。",
  "demo.docsB.sbExTitle": "哈希安全的静态章节横条",
  "demo.docsB.sbExWhy":
    'className="static block" 在卡片内关闭吸顶，自定义 onJump 阻止默认跳转并只本地滚动，不改动路由 hash。',
  "demo.docsB.prWhen":
    "Prose 把预先编译好的文章 HTML（构建期 markdown/演示文稿编译器产物或解密后的明文）注入家族 .prose 阅读表面，并渐进式挂载交互岛（Mermaid、嵌入幻灯片、STL、代码复制、灯箱画廊与失败图片兜底）。Markdown 字符串请传给 Markdown/Streamdown —— Prose 接收的是 HTML。",
  "demo.docsB.prVarHtml":
    'html 字符串通过 dangerouslySetInnerHTML 注入 <div className={cn("prose max-w-none", className)}> —— 仅接收可信的构建期/解密 HTML（Prose 不做 HTML 消毒）。',
  "demo.docsB.prVarKatex":
    "needsKatex + onNeedsKatex：当文章含公式时由宿主按需注入 KaTeX CSS —— Prose 绝不静态打包 KaTeX 样式表。",
  "demo.docsB.prVarIslands":
    "交互岛挂载在追加的子 div 中并包裹 IslandLocale（LocaleProvider syncDocumentLang={false}），切换语言时重挂交互岛而不修改 document lang。",
  "demo.docsB.prPropHtml":
    "必填预编译 HTML 正文（可信构建产物或解密内容 —— 未经消毒的外部 HTML 必须由宿主先消毒）。改变 html 会重新注入 HTML 并重跑交互岛挂载/清理 effect。",
  "demo.docsB.prPropNeedsKatex":
    "告知 Prose 文章含数学公式的布尔标志（位于交互岛 effect 依赖中：改变 needsKatex 会重跑交互岛挂载 effect）。",
  "demo.docsB.prPropOnNeedsKatex":
    "宿主回调 () => void，当 needsKatex 为真时在交互岛 effect 内调用 —— 用于按需懒加载/注入 KaTeX 样式表（如 ensureKatexStyles）。回调存于 ref 中，单独改变回调引用不会重挂交互岛。",
  "demo.docsB.prPropLabels":
    "可选 ProseLabels 覆盖项：代码复制按钮初始/已复制文字、夜间图片查看原图标签、嵌入 DeckViewer 标签和 LightboxViewer 标签。",
  "demo.docsB.prPropDeckPrint":
    '可选打印元数据，作为 print 属性转发给每个嵌入式 DeckViewer 交互岛（类型为 DeckViewerProps["print"]）。',
  "demo.docsB.prInheritClass":
    'className 合并到 .prose 内容 div 上（cn("prose max-w-none", className)）—— Prose 返回一个 Fragment <>，内含该 div 以及仅在预览打开时出现的同级 LightboxViewer（没有额外包裹 section）。',
  "demo.docsB.prBehIslands":
    '交互岛挂载 effect（依赖 [html, locale, needsKatex]）扫描容器内：.mermaid-placeholder → MermaidBlock（chart 取自 data-chart，lightbox 为 true）；.deck-embed → 读取 style[data-deck-css] 的文本作为 css、[data-deck-content] 的 innerHTML 作为 body（找不到源节点或 body 为空则跳过），把 sourceContent.style.display 设为 "none"，并把 <DeckViewer embedded .../> 挂载到追加的同级 mountEl div 中 —— 使原始 CSS/内容源节点在清理与语言切换重挂时存活不被清空；.stl-placeholder → StlBlock（code 取自 data-stl）。每个交互岛都用 createRoot 挂到全新 mountEl <div> 并用 <IslandLocale locale>（LocaleProvider syncDocumentLang={false}）包裹。',
  "demo.docsB.prBehTeardown":
    '交互岛清理遵循 React 19 根卸载安全法则：先同步把每个 mountEl 从 DOM 移除并恢复 deck sourceContent.style.display = ""，再调度 unmountRootAsync(root)（在微任务里执行 root.unmount()，来自 src/lib/unmountRoot.ts）—— 绝不在宿主 commit 阶段同步 root.unmount()（避免 React 警告且绝不在旧 root 卸载前复用容器节点）。html 或 locale 变化刻意重挂交互岛，使内嵌 UI 标签跟随语言切换。',
  "demo.docsB.prBehCopy":
    '委托式 .copy-code 剪贴板门（effect 依赖 [copyLabel, copiedLabel, failedCopyLabel, html]）：effect 执行时把每个 .copy-code <button> 的文字同步为 copyLabel，但跳过已有 dataset.copied 的按钮（语言/标签切换时不覆盖正在显示的“已复制”文字）。点击委托查找 button = target.closest(".copy-code") 与 code = button?.closest(".code-card")?.querySelector("pre code") —— 必须同时是 HTMLButtonElement 且在 .code-card 内找到代码节点。用 copyText（hooks/useCopy）复制 code.textContent 后执行 flash()：成功时显示 labels?.copied ?? t("copy.copied") 并加 data-copied="true"，失败时显示 t("copy.failed") 并删掉 data-copied；经每个按钮独立的定时器在 COPY_RESET_MS = 1600ms 后恢复初始 copyLabel（labels?.copyCode ?? t("copy.idle")），清理函数统一清除所有定时器。',
  "demo.docsB.prBehLightbox":
    '委托式灯箱画廊（挂载一次的容器 click effect）：忽略 .deck-embed 内或任何 button 内的点击；响应最近的 img 或 [data-zjs-figure]（如 Mermaid 渲染出的 SVG 图）。在容器内所有未排除的 img 与 [data-zjs-figure] 上收集 items：HTMLImageElement → { alt, kind: "img", src: currentSrc || src }，SVG 图 → { alt: aria-label, html: svg.outerHTML, kind: "svg" }。调用 event.preventDefault()，记录 lastTriggerRef 并设置 preview 渲染 <LightboxViewer .../>（在 fragment 里作为 .prose div 的同级渲染，不放进 innerHTML 容器内）。closePreview 会把焦点还给触发器（设 tabIndex = -1 后 focus({ preventScroll: true })）并清空预览。',
  "demo.docsB.prBehFallback":
    '夜间查看原图与失败图片兜底门：mountImageReveal(container, labels?.imageReveal ?? t("lightbox.reveal")) 挂载夜间悬浮查看原图按钮（effect 依赖 [labels?.imageReveal, t]）；delegateImgFallback(container)（effect 依赖 [html]）在容器上以捕获阶段监听 error（img error 不冒泡！），对已有图片调用 rearmSettledImage 重新检测，按 offsetWidth/Height（或 width/height 属性配合内联宽度）量出原槽位并保留计算后的上下外边距，把失败 <img> replaceWith 为 display:contents 宿主并新建 createRoot 挂载 FailedImage 图块（实测高度 >= 96px 时显示 caption，否则带 rounded-field 边框）；没有 parentNode 的图片跳过（已被外层门替换），清理时对图块 roots 调 unmountRootAsync。',
  "demo.docsB.prMatSummary":
    "Prose 排版由 tokens/prose.css 里的 .prose 类承载（token 驱动的衬线/无衬线/等宽字轨、墨色层级、mark 底部色条、kbd 键帽与 code-card 壳）—— 不走类片段，也绝不在阅读文字下垫玻璃。",
  "demo.docsB.prRelMarkdown": "用于直接渲染 Markdown 字符串（而非预编译 HTML）的 Markdown 组件。",
  "demo.docsB.prRelStreamdown": "用于 AI 流式 markdown 回答的 Streamdown 预设组件。",
  "demo.docsB.prRelReader": "为长文 Prose 提供版心与目录的 Reader 阅读布局。",
  "demo.docsB.prRelFailedImage": "正文图片加载失败时替换进去的 FailedImage 失败图块。",
  "demo.docsB.fiWhen":
    "FailedImage 是图片失败后留下的静态失败槽位图块 —— MEDIA_FAILED 底面、图形、可选 alt 说明与 data-media-failed 标记。它本身不是加载感知的 <img>（需要按 src 自动检测加载请用 Image 原子）；处理非 React HTML 图片请配 delegateImgFallback。",
  "demo.docsB.fiVarGlyph":
    'children 自定义图形节点 —— 默认是 <ImageOff className="size-6" />（24px 图形；注意 Image 原子内联兜底图形是 size-4，而 FailedImage 默认是 size-6）。',
  "demo.docsB.fiVarAria":
    'alt 非空 → role="img" aria-label={alt}；alt 为空或省略 → aria-hidden={true} 装饰节点（仅当 caption && alt 同时为真时才显示文字说明）。',
  "demo.docsB.fiPropAlt":
    '原图片的 alt 字符串（默认 ""）—— 非空时作为失败图块无障碍名称，为空时使图块成为 aria-hidden 装饰元素。',
  "demo.docsB.fiPropCaption":
    '是否在图标下方显示 alt 文字（默认 false）—— 仅当 caption && alt 同时为真时才渲染 <span className="px-4 text-center text-xs">。',
  "demo.docsB.fiPropChildren":
    "自定义图形内容（ReactNode）—— 省略或为 undefined 时使用默认 size-6 ImageOff 图标（传 null 则格内不画图形）。",
  "demo.docsB.fiInheritClassStyle":
    "FailedImageProps 还接受 className 和 style（CSSProperties）：className 通过 cn(MEDIA_FAILED, className) 合并到根 <span> —— 必须由调用方提供盒子宽高尺寸（如 size-16 rounded-full、h-32 w-56），因为 MEDIA_FAILED 本身不带任何宽高！",
  "demo.docsB.fiBehStatic":
    "纯静态无状态标记：FailedImage 直接渲染单个带 data-media-failed 属性的 <span>，自身绝不挂载 <img> 也不监听 error 事件。已知图片失败时可直接用它；需要自动检测加载失败时请通过 <Image> 原子或 delegateImgFallback 间接使用。",
  "demo.docsB.fiBehDelegate":
    '配套非 React 转换门 delegateImgFallback(container)（来自 ./media 子路径，物理在 src/media/FailedImage.tsx，是函数不是组件）：返回清理函数 () => void。它以捕获阶段监听 error（addEventListener("error", onError, true)，因为 img error 不冒泡）并对已有 img 调用 rearmSettledImage。用 slotOf(img) 测量槽位（offsetWidth/Height 大于 0 优先，否则用 width/height 属性按内联宽度换算高度，再否则为 null）并读取计算后的上下外边距；把 img 替换为 display:contents 的 <span> 宿主并新建 createRoot 挂载 FailedImage（className 为 cn("rounded-field border border-line", !slot && "px-4 py-8")，style 带 aspectRatio/maxWidth/width/margins，caption 在槽高 >= 96 时开启）；已脱离文档（!img.parentNode）的 img 跳过。清理函数移除捕获监听并对所有挂载的 root 调 unmountRootAsync。',
  "demo.docsB.fiMatSummary":
    "失败图块采用内凹哑光 surface-2 的 MEDIA_FAILED 底面与 ink-3 图形和可选 12px 说明 —— 安静沉稳的占位表面，不用红框也不留浏览器默认裂图图标。",
  "demo.docsB.fiMatFailed":
    "MEDIA_FAILED = grid place-items-center content-center gap-2 bg-surface-2 text-ink-3 —— 图标在上说明在下的 8px 间距居中网格，被 Image 与 FailedImage 共享。",
  "demo.docsB.fiMatFrag":
    "MEDIA_FAILED 由 src/atoms/FailedImage/FailedImage.tsx（公开导出桶为 @hezhijie0327/zjdesign/media）从 src/styles/fragments.ts 导入。",
  "demo.docsB.fiRelImageAtom": "加载感知 Image 原子：出错时自动切换到失败面（并支持 hideOnError 与 graceMs）。",
  "demo.docsB.fiRelFallbackMedia": "展示媒体组合中失败图处理用法的 Image failure slot 页面。",
  "demo.docsB.fiRelProgressive": "在失败兜底之前先做渐进加载的 ProgressiveImage 组件。",
  "demo.docsB.fiRelProse": "Prose 内部通过 delegateImgFallback 让构建期 HTML 中的坏图自动替换为 FailedImage 图块。",
  "demo.docsB.fiExTitle": "圆形头像与文章封面失败图块",
  "demo.docsB.fiExWhy":
    '调用方通过 className 在 MEDIA_FAILED 上给尺寸：48px 圆形自定义图标槽（alt 为空即装饰性）与带说明文字、role="img" 的宽幅封面槽。',
  "demo.docsB.vkWhen":
    "VirtualKeyboard 是浮动窗口（桌面）或底部抽屉（移动端/窄屏）屏幕键盘，通过 onReport 发出标准 8 字节 USB HID boot-protocol 键盘报告。它与传输层解耦：串口（如 ZJKVM WebSerial）、WebSocket 或演示回显都由宿主负责。",
  "demo.docsB.vkVarFull": 'variant="full"（默认）：主键区 + 控制/导航键区 + 数字小键盘 —— 完整桌面键盘。',
  "demo.docsB.vkVarCompact":
    'variant="compact"：主键区 + 控制键区，去掉数字小键盘（TKL 无小键盘布局）—— 浮动窗口更窄。',
  "demo.docsB.vkVarNumpad": 'variant="numpad"：只保留数字小键盘区 —— 适合在远端机器上输入 PIN 或数字的紧凑小键盘。',
  "demo.docsB.vkVarMobile":
    "移动端/窄屏自适应：当移动设备（useIsMobile）或视口匹配 (max-width: 767px) 时，从固定玻璃浮窗切换为 SHEET 底部抽屉并启用移动符号层切换。显式传 `mobile={true}` 时则把移动键层 UI 渲染为内联有界预览（`MOBILE_PREVIEW_SHELL`：`relative mx-auto w-full max-w-[24rem] rounded-panel`，绝不固定整宽贴视口底）——供演示与嵌入式预览使用；`mobile={false}` 强制桌面浮窗。",
  "demo.docsB.vkPropOnReport":
    "必填 HID 报告接收函数 (report: number[]) => void | Promise<void>。每次按键/锁定状态变化收到一个 8 字节 boot-protocol 报告数组 —— 可同步也可异步（VirtualKeyboard 内部发送器会 await 它）。",
  "demo.docsB.vkPropVariant":
    '键区选择："full"（默认）、"compact"（无小键盘 TKL）或 "numpad"。切换 variant 会渲染不同键集合并同步重置漫游焦点索引。',
  "demo.docsB.vkPropPosition":
    "桌面浮动位置 { x, y }（像素，DragPos | null）。当 position !== undefined 时为受控（注意：传 position={null} 也算受控！）。只有省略（undefined）时才非受控。移动 SHEET 模式下忽略。",
  "demo.docsB.vkPropOnPosChange":
    "位置持久化回调 (pos: DragPos) => void。受控 position 下实际上必须传：受控模式下 commitPos 只调用 onPositionChange 而绝不更新内部 state。",
  "demo.docsB.vkPropLabels":
    '可选 VirtualKeyboardLabels { title?, close? }：title 作为键盘面板 role="group" 的 aria-label（默认取内置键盘目录标题）；close 作为头部关闭 IconButton 的标签（默认取 t("keyboard.close")）。',
  "demo.docsB.vkPropTopClearance":
    "位置钳制使用的视口顶部净空高度（像素，默认 64）—— 请传吸顶导航栏高度加余量，确保窗口永远不会藏到固定顶栏下面。",
  "demo.docsB.vkPropIsMac":
    "macOS 目标系统标志 —— 切换为 macOS 风格的修饰键图例与排列。省略（undefined）时通过 /Mac|iPhone|iPad/i.test(navigator.userAgent) 自动检测。",
  "demo.docsB.vkPropOnClose":
    "关闭回调 () => void：传入时在头部渲染关闭 IconButton，并同时自动开启 Escape 关闭（传给 useFloatingWindow 的 closeOnEscape 为 Boolean(onClose)）。",
  "demo.docsB.vkPropClosing":
    "退场动画标志（默认 false），由宿主的 useExitPresence 提供：为 true 时播放 animate-glass-out、设置 inert 与 pointer-events-none 并暂停 Escape 关闭。",
  "demo.docsB.vkInheritNote":
    "VirtualKeyboardProps 没有 className 属性（窗口外框固定为桌面 GLASS_STRONG 或移动 SHEET）。调整外框尺寸用 variant，调整位置用 position/topClearance。",
  "demo.docsB.vkTypesDragPos": "与 useDragPosition 和 FloatingTouchpad 共享的位置坐标结构。",
  "demo.docsB.vkBehHid8":
    "HID 报告格式（src/keyboard/keyboardReport.ts 的 KeyboardReport）：8 字节数组 [modifierByte, 0, key1..key6] —— 第 0 字节修饰键位掩码，第 1 字节保留位 0，第 2–7 字节最多 6 个同时按下的非修饰键键码（6 键无冲；超过 6 个的按键被忽略，无键码映射的键跳过）。修饰键位按位累加/清除。",
  "demo.docsB.vkBehRelease":
    "传输铁律 —— 按下与释放报告都必须转发：按下发出包含该键的报告，松开发出移除该键后的报告（松开最后一个键时发出全零 [0,0,0,0,0,0,0,0] 报告）。宿主只转发按下报告会导致远端按键永久卡住！VirtualKeyboard 不会向任何 HTML 输入框打字，只把报告发给传输层。",
  "demo.docsB.vkBehMobileSheet":
    '响应式分流源码细节：isMobile = mobile ?? (deviceMobile || narrow)（narrow 匹配 "(max-width: 767px)"），inlineMobile = mobile === true。根 div 类名为 cn("z-90 select-none", isMobile ? (inlineMobile ? MOBILE_PREVIEW_SHELL : SHEET) : cn(GLASS_STRONG, "fixed flex max-w-[calc(100vw-1rem)] flex-col rounded-panel"), closing ? ... : "animate-glass-in")，带 inert={closing}、role="group"、aria-label={title} 和 style={!isMobile ? windowStyle : undefined}。所有移动形态下 useFloatingWindow enabled=false 不跑浮动定位/拖拽，移动层切换键切换符号层（layer state MobileLayer）而不直接发送 HID；inlineMobile 用内联居中 max-w-[24rem] 外壳取代 SHEET 的 fixed inset-x-0 bottom-0 贴底，嵌入式预览不会拉成整屏宽或钉在页面底部。',
  "demo.docsB.vkBehPlacement":
    "初始定位与钳制公式（useFloatingWindow）：挂载时 useLayoutEffect 提交 clampToViewport(saved ?? fresh)，其中 fresh = { x: Math.round((innerWidth - offsetWidth) / 2), y: Math.max(8, innerHeight - offsetHeight - 48) }（默认底部居中）。clampToViewport 返回 x = max(8, min(innerWidth - width - 8, pos.x))、y = max(topClearance, min(innerHeight - height - 8, pos.y))。启用时 windowStyle = { left: pos?.x ?? -9999, top: pos?.y ?? -9999, opacity: pos ? 1 : 0 } —— 若受控传了 position 却没接好 onPositionChange，初始定位无法写回，窗口会一直停在 -9999 / opacity 0 不可见位置！window 的 resize 事件会重新把当前坐标钳制回视口内。",
  "demo.docsB.vkBehDragInertia":
    "头部拖拽把手（cursor-grab touch-none active:cursor-grabbing，含 GripDots 与 EYEBROW 标题标签）：驱动带 inertia: true 的 useDragPosition（有限度的松手惯性滑行，静止后 rAF 停止）。shouldIgnore 拦截非左键（event.button !== 0）、起点位于任意内部 <button> 上的按下（点关闭按钮绝不会拖动窗口！）、无坐标或非浮窗启用态。移动时提交钳制后的坐标，onEnd 始终补发一次最终 onPositionChange(posRef.current)。",
  "demo.docsB.vkBehEscLatch":
    "Escape 与修饰键概览：VirtualKeyboard 传给 useFloatingWindow 的 closeOnEscape 是 Boolean(onClose) —— 传了 onClose 就自动启用 Escape 关闭（document keydown 监听仅在 closeOnEscape && !closing && onClose 时挂载；忽略 event.defaultPrevented 且自身绝不 preventDefault —— 不吞事件，宿主里已处理过 Escape 的浮层优先）。头部关闭 IconButton（size='sm' className='size-8' label={close} 内放 size-4 的 X 图标）仅在传了 onClose 时渲染。修饰键锁定语义（点按单次锁定、5 秒超时、普通键组合后释放、卸载/失焦发全零复位报告）由 useModifierLatch 实现 —— 详见下一条说明。默认 isMac 在渲染期读取 navigator.userAgent（/Mac|iPhone|iPad/i）—— 请在客户端挂载。",
  "demo.docsB.vkBehLayoutSpace":
    '宿主页面空间预留：桌面键盘是 position:fixed 浮层，不占文档流也不推开周围内容 —— 请预留舞台空白带（Playground 渲染了一个 aria-hidden 的 h-[380px] 占位 div）或放在专用浮层区，避免键盘盖住自己的说明文字。Playground 演示默认 variant 为 "full"、受控位置在顶部 320 附近居中，并在 MONO_CHIP 胶囊里显示最近一次 onReport 的十六进制字节。',
  "demo.docsB.vkMatSummary":
    "VirtualKeyboard 在桌面是浮于内容上方的玻璃控件，在移动端是底部 SHEET 抽屉 —— 不是纸质内容卡，而是作为外设浮层有意存在。内部按键是物理键帽 Keycap 外壳。",
  "demo.docsB.vkMatGlass":
    "桌面浮动窗口使用 GLASS_STRONG 强玻璃壳，提供玻璃折射、背景模糊与浮起阴影，符合外设控制窗定位。",
  "demo.docsB.vkMatSheet":
    "自动检测到的移动端（< 768px 或移动设备）使用 SHEET 片段渲染贴视口底部的底部抽屉外壳；显式 mobile={true} 改用内联 MOBILE_PREVIEW_SHELL 外壳。",
  "demo.docsB.vkMatEyebrow": "键盘头部的 EYEBROW 标签（等宽宽字距标签配 GripDots 拖拽把手提示）。",
  "demo.docsB.vkMatFrag": "GLASS_STRONG、SHEET 和 EYEBROW 均由 VirtualKeyboard.tsx 从 src/styles/fragments.ts 导入。",
  "demo.docsB.vkRelKeycap": "这块键盘上每一枚按键所渲染的物理立体键帽按钮 Keycap。",
  "demo.docsB.vkRelTouchpad": "与 VirtualKeyboard 配套实现远端 KVM 输入的指针手势面板 Touchpad。",
  "demo.docsB.vkRelFloatingTouchpad": "内置 bare Touchpad 的可拖动玻璃浮窗，可与键盘并排实现指针控制。",
  "demo.docsB.vkRelKbd": "被动哑光键帽提示 Kbd —— 只是快捷键文字外观，从不发送 HID 报告。",
  "demo.docsB.kcWhen":
    "Keycap 是 VirtualKeyboard 内部的物理 PBT 质感 HID 键帽原语 —— 带 2px 键程下沉、弹簧回弹和双系统图例的可交互键帽。若只是展示不可点击的快捷键提示，请改用被动的 Kbd。",
  "demo.docsB.kcVarLegends":
    "双系统图例：修饰键印符号加短名上下排布（按 board.isMac / isMobile 分 Mac/Win）；带 shift 字符的键上下排印上档与基础字符；upperActive/capsOn 切换字母大小写。",
  "demo.docsB.kcVarHeld":
    "按下视觉态取决于 board.pressed（以及 CapsLock 且 capsOn）—— 不是 Keycap 内部 state。Keycap 通过 onPress/onRelease 通知宿主，由宿主更新 pressed 集合。",
  "demo.docsB.kcVarMac":
    "board 上的 isMac 与 isMobile 控制修饰键符号顺序与移动端紧凑图例排版（移动端用 font-sans，桌面用 font-mono）。",
  "demo.docsB.kcPropK":
    '按键描述 VKey { code, label, width?, shift?, shifted?, layer?, icon? }：code 是物理键码（如 "KeyQ"、"ShiftLeft"），用于 pressed 集合成员判断与 HID 映射；label 基础字符；width 键单位宽度；shift 上档字符；shifted 移动端点按自动组合 Shift 标志；layer 移动端切层标记（不发送 HID）；icon 可选 Lucide 图标。',
  "demo.docsB.kcPropBoard":
    "共享板级状态与回调 KeycapBoard：{ isMac, isMobile, pressed: Set<string>, capsOn, upperActive, onPress(key), onRelease(key) }。board 对象上所有字段均必填。",
  "demo.docsB.kcPropExtraClass":
    "经 cn() 最后合并到键帽 <button> 上的额外 Tailwind 类 —— KeycapProps 没有 className 属性，自定义皮肤请用 extraClass（例如 KEYCAP_SPECIAL / KEYCAP_ACTION）。",
  "demo.docsB.kcPropFullHeight":
    '为真值时设置内联样式 height: "auto"、minHeight: "100%"，使键帽填满跨行网格区域而不是固定 40px 的 h-10 高度。',
  "demo.docsB.kcPropSkipWidth":
    "为真值时设置内联 minWidth: 0（去掉 key.width * 2rem 最小宽度下限），用于紧凑移动端键盘网格。",
  "demo.docsB.kcPropGrow":
    '为真值时设置内联 flex: "(key.width ?? 1) 1 0%" 与 minWidth: 0，使键帽在 flex 行内按比例分配宽度。',
  "demo.docsB.kcPropTabIndex":
    "传给 <button tabIndex={tabIndex}> 的显式 tabIndex 数值 —— VirtualKeyboard 传入漫游 tabIndex（当前键 0，其余 -1）；省略时保持原生按钮 Tab 停靠。",
  "demo.docsB.kcPropOnFocus": "物理 <button> 的可选聚焦回调 () => void（VirtualKeyboard 用它同步漫游焦点索引）。",
  "demo.docsB.kcInheritRef":
    "根元素就是物理 <button> 本身，无额外包裹（KeycapProps 没有 className 属性 —— 请用 extraClass）。./keyboard 还导出三份可复用键帽皮肤配方字符串：KEYCAP_SHELL（基础物理键帽类）、KEYCAP_SPECIAL（哑光 surface-2 移动端切层键皮肤）与 KEYCAP_ACTION（浅琥珀底动作键皮肤，如回车键）。",
  "demo.docsB.kcBehDom":
    "物理外壳：直接渲染原生 <button type='button' ref={ref}>（Q2 规则中为 HID 键帽登记的裸 button 特例）。基础 KEYCAP_SHELL：h-10（40px 帽高）、min-w-9（36px 最小宽下限）、rounded-md border border-line bg-surface px-1 shadow-keycap，过渡覆盖背景/边框/颜色/位移/阴影并带 dur-base ease-spring 弹簧回弹，select-none touch-none，悬停 border-accent-strong/45 bg-paper，并自带 data-pressed: 变体（data-pressed:translate-y-[2px] dur-press shadow-keycap-held）。字体：桌面与移动端统一 font-sans（无衬线键刻，常规字重统一）；stacked（上下档字符对）加 KEYCAP_STACK（flex-col gap-1）。内联 style（刻意内联，因为非分层 CSS min-width 会压过 min-w-0 工具类）：skipWidth 为真 → minWidth: 0；否则 key.width 为真值（注意 key.width 为 0 时是假值！）→ minWidth 为 key.width * 2 rem（默认根字号下 2rem = 32px/键单位）；否则不设 minWidth。grow 追加 flex: '<key.width ?? 1> 1 0%' 和 minWidth: 0；fullHeight 追加 height: 'auto' 与 minHeight: '100%'。",
  "demo.docsB.kcBehHeld":
    "按下态与键程：held = board.pressed.has(key.code) || (key.code === 'CapsLock' && board.capsOn)。设置 data-pressed={held || undefined}（仅按下时带属性）并在 KEYCAP_SHELL 之上合并私有配方 KEYCAP_HELD（border-accent-strong bg-accent-strong text-accent-contrast hover:border-accent-strong hover:bg-accent-strong hover:text-accent-contrast translate-y-[2px] dur-press shadow-keycap-held —— 自带 hover: 同色锁死琥珀底，防止暗色下 KEYCAP_SHELL 的 hover:bg-paper 盖掉琥珀底后深色 --accent-contrast 文字看不清）—— 键帽物理下沉 2px 呈琥珀实色并收紧按压底唇阴影、文字反白（副图例行也从 text-ink-3 切为 text-accent-contrast）。注意：Keycap 自己不会往 board.pressed 里加键，宿主必须在 onPress 里加 key.code、在 onRelease 里删除。",
  "demo.docsB.kcBehChannel":
    '防重复触发/防卡键通道保护（heldChannelRef："pointer" | "keyboard" | null）：某通道按住键帽时 pressFrom(另一通道) 直接忽略；releaseFrom(通道) 只释放当前持有者 —— 同时触屏并按 Enter 不会重复触发 onPress 或互相提前松开。onBlur 会释放当前活动通道，焦点丢失绝不会让远端机器按键卡死。',
  "demo.docsB.kcBehPointer":
    '指针规则：onPointerDown 先 event.preventDefault()，再以 focus({ preventScroll: true }) 聚焦键帽（点键帽绝不滚动页面）后 pressFrom("pointer")；onPointerUp/onPointerCancel 释放指针通道；onPointerLeave 只释放非修饰键（if (!isModifier(key.code)) releaseFrom("pointer")）—— 手指按住 Shift/Ctrl 滑出键帽不会松开修饰键；onContextMenu 调用 preventDefault。',
  "demo.docsB.kcBehKeyboard":
    "聚焦键帽上的键盘规则：Enter 或空格（' '）keydown 调用 event.preventDefault() + event.stopPropagation() 并忽略 event.repeat（按住 Enter 不会自动连发 onPress）后执行 pressFrom('keyboard')；keyup 同样调用 preventDefault() + stopPropagation() 再执行 releaseFrom('keyboard')。onBlur 会释放当前持有 heldChannelRef 的任意通道（pointer 或 keyboard）—— 焦点丢失绝不会让远端机器按键卡死。",
  "demo.docsB.kcBehLegendsK":
    "图例、aria-label 与 K 辅助函数：K(code, label?, width?, shift?) 返回 { code, label: label ?? code, width, shift }。Keycap 内部 key = macModifierOrder(rawKey, isMac)；aria-label 的 primary = key.label || key.code（因此 K('Space', '', 6) 渲染视觉全空的空格键 —— key.label === '' 渲染 null —— 而 aria-label 回退为 code 字符串 'Space'）。纯 capFace 函数按 board.isMobile / board.isMac / board.upperActive（字母大小写）选择键帽视觉方案，aria-label 始终为纯文本：非移动端且 key.shift 的上下档字符对渲染两行 text-xs 文字（key.shift 在上、key.label 在下，非激活行调暗）；移动端窄键在动作/修饰键上渲染 size-4.5 图标（Mac ControlLeft 为 ChevronUp、Mac 修饰键 Option/Command、Shift 为 ArrowBigUp、Backspace 为 Delete、Enter 为 CornerDownLeft，回退 key.icon），其余字母随 upperActive 翻转大小写。桌面端字母默认居中小写，仅在 Shift 锁定或 CapsLock 开启时（board.upperActive）变为大写（同一 text-sm 的 text 面，切换大小写字号不变；aria-label 仍为小写 primary）；F1–F12 也走同一个 text-sm 的 text 面，功能词 esc/tab/caps lock/shift/backspace（aria-label Backspace）/enter（aria-label Enter）小写且左居中（justify-start + 左内边距 0.5rem，垂直 items-center 居中；NumpadEnter 为居中 'enter'（word-center 的 text-chip），aria-label 仍为 Enter）；修饰键采用 MX Keys 双区版式（左右两区由一条 h-5 细竖线分隔、间距 gap-1，当前平台区排在第一：Mac 区为上方 size-2.5 小图标 Option/Command 叠在下方 text-micro 的 opt/cmd 短词之上，Win 区为 text-micro 的纯文字 start/alt/ctrl；ControlLeft 为纯文字 ctrl —— 紧凑双区图例让窄至 1.35u 的修饰键也保留 ≥2px 的两侧与上下留白），aria-label 保留单平台文字（Win / ⌥ Opt / ⌘ Cmd / Alt 等）。桌面字号按按键角色固定，绝不按字符串长度缩放：字母 A–Z 与 F1–F12 走同一个 `text` 面（F10–F12 也不缩小）和小键盘数字/符号（`label` 面）统一 `text-sm font-normal leading-none`；所有单词图例（`word-left`：esc/tab/caps lock/shift/enter/ctrl；居中 `word-center`：backspace（MX Keys 原图居中）以及 prtsc/scrlk/pause/ins/home/pgup/del/end/pgdn/num/fn 与小键盘 enter）统一 `text-chip font-normal leading-none`（11px token —— 同一字号既能放进 backspace 的 1.6u 键帽也能放进 1u 宽小键盘 enter 且留白充足）；仅双区修饰键内部短词保留 `text-micro` 以在窄键内留出两侧空隙；Space 为空时渲染 null。./keyboard 还导出 ROWS、NUMPAD、CONTROL_KEYS、ARROWS、MODIFIER_LEGENDS、MAC_LABELS_COMPACT、macModifierOrder 和 useModifierLatch。",
  "demo.docsB.kcRelKeyboard": "组合 Keycap 行列、修饰键锁定与 HID 报告的完整 VirtualKeyboard 键盘板。",
  "demo.docsB.kcRelKbd": "用于静态快捷键说明的被动 Kbd 键帽 —— 无指针/按键事件、无 2px 下沉键程。",
  "demo.docsB.kcRelButton": "通用界面动作按钮 Button 原子（Keycap 是专用的物理键盘键帽）。",
  "demo.docsB.kcExHeldTitle": "带实时按下状态的交互键帽组",
  "demo.docsB.kcExHeldWhy":
    "宿主用 useState 持有 pressed 集合并通过 board.onPress/onRelease 更新，点击/点按键帽即可点亮 KEYCAP_HELD 并下沉 2px —— KeyW 初始处于按下态。",
  "demo.docsB.kcExMacTitle": "Mac 修饰键图例与 CapsLock 大写锁定",
  "demo.docsB.kcExMacWhy":
    "board.isMac、board.capsOn 与 upperActive 切换 Mac 修饰键图例与大写字母，同时 CapsLock 键无需进入 pressed 集合也会因 capsOn 显示为按下高亮。",
  "demo.docsB.tpadWhen":
    "Touchpad 是笔记本风格的相对指针手势面板 —— 拖动手势带左键移动光标、轻点左键点击、双指纵向滚动、800ms 长按右键 —— 把类型化 TouchpadEvent 回调交给宿主传输层。",
  "demo.docsB.tpadVarGlass": 'bare={false}（默认）：外层 GLASS 浮动玻璃面板壳并带 role="group" —— 独立触控板部件。',
  "demo.docsB.tpadVarBare":
    'bare={true}：不透明内凹 bg-surface-2 哑光托盘且不带外层 role="group" —— 用于嵌入 FloatingTouchpad 等已有玻璃窗口内部（绝不玻璃叠玻璃）。',
  "demo.docsB.tpadVarClickBar":
    "clickBar={true}（默认）在 176px 触控面板下方画实体左右按键条按钮；clickBar={false} 隐藏该按键条。",
  "demo.docsB.tpadPropOnMouse":
    "必填手势事件回调 (event: TouchpadEvent) => void —— 接收 move {dx,dy}、button {button,down} 与 wheel {deltaY} 事件。宿主负责指针传输。",
  "demo.docsB.tpadPropLabels":
    '可选 TouchpadLabels { title?, leftClick?, rightClick? }：title 标注外层分组（非 bare 时）与内部 role="application" 面板（默认 t("touchpad.title")）；leftClick/rightClick 标注实体左右按键按钮（默认 t("touchpad.left") / t("touchpad.right")）。',
  "demo.docsB.tpadPropWheelInterval":
    "两次双指滚轮报告之间的最小间隔毫秒数（默认 50）—— 间隔小于该值的滚动移动会被跳过。",
  "demo.docsB.tpadPropWheelDirection":
    "滚轮方向乘数（默认 1）：+1 表示手指向下拖动即向下滚；传 -1 开启自然反向滚动。乘以 ±1 方向单位值。",
  "demo.docsB.tpadPropClickBar":
    "是否在面板下方渲染实体左右按键（默认 true）—— 为 true 时两个 ClickBarButton 按钮（中间竖向 Divider 分隔）分别发出按钮 0 和按钮 2 的按下/抬起事件。",
  "demo.docsB.tpadPropBare":
    '内嵌开关（默认 false）：为 true 时去掉外层 GLASS 玻璃与 role="group"，改画 rounded-card border bg-surface-2 p-1.5 shadow-pressed 哑光托盘 —— 内部 role="application" 面板的 aria-label 仍保留。',
  "demo.docsB.tpadInheritClass":
    "className 合并到最外层容器 div（GLASS rounded-panel 玻璃壳或 bare rounded-card 托盘）的壳类名之后。",
  "demo.docsB.tpadBehEvents":
    'TouchpadEvent 联合类型（从 ./touchpad 导出）：{ type: "move"; dx: number; dy: number }（相对上次的单步位移增量，不是从落指起累计总位移）| { type: "button"; button: 0 | 1 | 2; down: boolean }（W3C 按键编号：0 左键、1 中键、2 右键 —— 手势与按键条实际合成 0 和 2）| { type: "wheel"; deltaY: number }。纯识别器 createTouchpadHandlers(state, options) 与 TOUCHPAD_THRESHOLDS 常量也从 ./touchpad 导出供非 React 场景复用。',
  "demo.docsB.tpadBehThresholds":
    "精确 TOUCHPAD_THRESHOLDS 常量：TAP = 8（小于该像素位移可算作轻点）、DRAG = 10（开始拖拽的像素位移）、VELOCITY = 0.3（px/ms 速度阈值 —— 当 distance > 8 且 velocity > 0.3 时提前进入拖拽）、LONG_PRESS = 800（长按右键毫秒数）。组合拖拽触发条件：distance > 10 或（distance > 8 且 velocity > 0.3）。move 位移事件仅在 isDragging 或 isLongPress 期间发出，所以轻点前手指轻微抖动绝不会让远端光标乱跑。",
  "demo.docsB.tpadBehTapDrag":
    "轻点与拖拽的事件序列：干净轻点（!hasMoved && !isLongPress && pressedButton === null）在抬指时发出 button { button: 0, down: true }，并在 50ms 的 setTimeout 后发出 button { button: 0, down: false }（间隔 50ms 的两个独立事件！）。拖拽开始（!isDragging && !isLongPress && pressedButton === null）置 isDragging=true 并先发 button { button: 0, down: true }（按住左键拖动）再连续发 move 步进；抬指通过 releaseHeld() 发出对应按键抬起。",
  "demo.docsB.tpadBehLongPress":
    '长按右键：800ms 定时器置 isLongPress=true、pressedButton=2，调用 navigator.vibrate?.(50)（支持设备上震动 50ms 触感反馈）并发出 { type: "button", button: 2, down: true }；长按期间手指移动继续发相对 move 增量，抬指经 releaseHeld 发出按钮 2 抬起。面板 onContextMenu 调用 preventDefault，浏览器右键菜单绝不会盖在触控板上弹出。',
  "demo.docsB.tpadBehWheel":
    "双指滚轮是方向单位步进而非像素量，面板还支持物理滚轮：(a) 双指滚动 —— 第二根手指落下时 push 进 pointerIds，调用 clearLongPress() 与 releaseHeld()（若正在左键拖拽则先发 button 0 up 干净收尾！），把 scrollPointerId 设为第二指。滚动指的移动仅在 now - lastScrollTime >= wheelInterval（默认 50ms 节流）且 e.clientY !== lastScrollY 时发出 { type: 'wheel', deltaY }，其中 deltaY = (e.clientY - lastScrollY > 0 ? 1 : -1) * wheelDirection —— 量化为 ±1 乘 wheelDirection 的方向步进，绝不是像素距离！滚动指抬起时识别器同时清空 scrollPointerId 和全部 pointerIds 并 resetGesture() —— 剩下的手指需抬起重按才会开始新动作（防止残留手指引起跳变）。(b) 物理鼠标滚轮/触控板在面板上滚动同样控制远端：Touchpad 以非被动方式挂原生监听 pad.addEventListener('wheel', onWheel, { passive: false })（因为 React 的 onWheel 是 passive），回调里 e.preventDefault()（页面自身绝不跟着滚！）并调用 handlers.handleWheel(e.deltaY)，发出 deltaY = (deltaY > 0 ? 1 : -1) * wheelDirection（注意 deltaY 为 0 时会得到 -1 * wheelDirection）。宿主需把 ±1 乘以自己的 HID 滚轮步长。",
  "demo.docsB.tpadBehDomKeys":
    "面板 DOM 与键盘操作：内部触控面是 <Button variant='bare' role='application' aria-label={title} tabIndex={0}>（role 为 application 而非 button！），类含 'relative h-44 w-full touch-none select-none bg-surface-2 cursor-grab outline-none active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent/35'，中央有一颗装饰小圆点（size-1.5 bg-line）。面板聚焦后的键盘控制：方向键 ArrowLeft/Right/Up/Down 发出 { type: 'move', dx, dy }，步长 step = event.shiftKey ? 24 : 8 像素（调用 preventDefault）；Enter 或空格 keydown 发 button { button: 0, down: true }（padKeyRef 与 !event.repeat 防连发），keyup 发 button 0 down: false；onBlur 若按着键盘键则先补发 button 0 up，并调用 handlers.handlePointerCancel()（取消拖拽/长按并释放仍按着的指针按键）。识别器生命周期：handlers 由 useMemo 按 [wheelInterval, wheelDirection] 缓存（onMouse 经 onMouseRef.current 读取）—— 宿主传内联回调绝不会重建识别器或清掉进行中的手势状态；卸载清理调用 handlers.cleanup() 清除未完成的长按定时器。",
  "demo.docsB.tpadMatSummary":
    "Touchpad 材质严格遵守不叠玻璃法则：独立 Touchpad 外层是 GLASS 玻璃壳包住不透明 bg-surface-2 哑光触控盘；bare（bare=true）嵌入模式放弃玻璃改用 bg-surface-2 圆角哑光托盘与 shadow-pressed 内凹质感。",
  "demo.docsB.tpadMatGlass":
    "bare=false 时外层 rounded-panel p-2 容器使用 GLASS 片段（玻璃底色 + glass-optics + backdrop-blur-glass + shadow-glass）。",
  "demo.docsB.tpadMatBare":
    'bare=true 托盘类名："rounded-card border border-line bg-surface-2 p-1.5 select-none shadow-pressed" —— 不透明内凹表面，零背景模糊。',
  "demo.docsB.tpadMatFrag": "GLASS 由 Touchpad.tsx 从 src/styles/fragments.ts 导入。",
  "demo.docsB.tpadRelKeyboard": "与 Touchpad 配套实现远端完整键盘加指针输入的 VirtualKeyboard。",
  "demo.docsB.tpadRelFloating": "内部以 bare={true} 包裹 Touchpad 的可拖动玻璃浮窗 FloatingTouchpad。",
  "demo.docsB.tpadRelKeycap": "用于键盘按键面的物理 HID Keycap 键帽。",
  "demo.docsB.tpadExTitle": "带实时事件日志的 bare 自然滚动触控板",
  "demo.docsB.tpadExWhy":
    "bare={true} 哑光托盘、wheelDirection={-1} 自然滚动，onMouse 把发出的 TouchpadEvent JSON 实时追加到下方滚动日志里（初始日志为空便于阅读结构）。",
  "demo.docsB.kcPropRef":
    "可选 React ref（Ref<HTMLButtonElement>）直接挂到键帽 <button> 元素上 —— VirtualKeyboard 用它收集按钮节点做方向键焦点导航。",
  "demo.docsB.vkBehLatchMachine":
    "精确 useModifierLatch 状态机（VirtualKeyboard 内部使用，也从 ./keyboard 导出）：(1) isModifier(code) = code in ModifierMap（仅左右 Control/Shift/Alt/Meta —— CapsLock 不是修饰键，它的 HID 键码是 0x39）。未锁定的修饰键按下：加入 latchedRef、visualPress 并发送 keyDown(mod)；再次点按已锁定修饰键：移出 latchedRef 并单独发送一次 keyUp(mod)；修饰键的 keyRelease 直接 return（手指抬起后修饰键保持锁定）。(2) 普通键 keyPress：若 key.shifted 先发送 ShiftLeft keyDown（移动端上档符号免锁 Shift），再发送 keyDown(code)（KeyboardReport 内部把修饰键位与键码合进同一个 8 字节报告）；keyRelease：发送 keyUp(code)，随后逐个释放所有已锁定修饰键（各发一次 keyUp(mod)）并解除超时计时器。CapsLock 走的是普通键分支：向目标机发送键码 0x39 的按下/抬起，并在 keyRelease 时翻转本地 capsOn 镜像。(3) 防卡死 5 秒超时：每次锁定修饰键都会重置 5000ms 定时器 —— 若 5 秒内没有普通键完成组合，自动对所有锁定修饰键发 keyUp 并清除高亮。(4) 卸载与窗口失焦保护：仅挂载一次的卸载清理调用 releaseAll({ caps: true })（KeyboardReport.reset() 发出全零报告并清空锁定与 capsOn）；window 'blur' 事件调用 releaseAll({ visuals: true })（发出全零报告并清空锁定/按下高亮，但保留 capsOn）。(5) 移动端非基础层自动回退：当 isMobile && layer !== 'base' 时，keyPress 内部立即发送 keyUp(code)（shifted 键再逆向松开 ShiftLeft）、visualRelease 并调用 toBase() —— 因为切层会卸载该键按钮，之后的 pointerup 落不到原按钮上，不立即松开会卡住远端按键。回调稳定性：onReport 通过 onReportRef 读取，宿主传内联箭头函数绝不会重跑挂载级清理 effect。",
  "demo.docsB.vkBehRovingKeys":
    "键盘级漫游焦点（VirtualKeyboard 根节点 onKeyDown）：每个渲染的 Keycap 拿到 tabIndex={rovingIdx === idx ? 0 : -1}（整块键盘只占一个 Tab 停靠位）和 onFocus 同步 rovingIdx。ArrowRight/ArrowLeft 移动 ±1 并夹紧在 [0, 末索引]（不循环）；ArrowDown/ArrowUp 用 verticalNeighbor 做几何找邻（在相邻行中找中心 X 最接近的键；jsdom 无布局矩形时回退按行步长 4 估算）；Home 跳 0，End 跳末键。被处理的方向/Home/End 键都会 preventDefault() + stopPropagation() 后执行 setRovingIdx(next) 与 els[next]?.focus()。当 shapeKey（isMobile-variant-layer 拼接串）变化时在渲染期同步把 rovingIdx 归零（派生 state 模式）。聚焦键帽上的 Enter/空格按下抬起由 Keycap 自身处理。",
  "demo.docsB.vkBehDesktopTray":
    "桌面统一 MX Keys 单位网格：玻璃壳内 px-3 pt-1.5 pb-3 容器放不透明内凹哑光托盘（overflow-x-auto rounded-card border border-line bg-surface-2 p-2.5 shadow-pressed；窗口比键盘窄时在托盘内部横向滚动，面板始终不超过 max-w-[calc(100vw-1rem)]）。托盘内一个 relative 舞台把每颗桌面 Keycap 放进 absolute flex 容器（内联 left/top/width/height 像素值，Keycap 传 w-full fullHeight skipWidth），全部落在 layouts.ts DESKTOP_LAYOUT 定义的同一套 MX Keys 单位网格上：水平槽距 DESKTOP_U_PITCH = 46px、行距 DESKTOP_ROW_PITCH = 46px、键帽高 DESKTOP_KEY_HEIGHT = 40px、键缝 DESKTOP_KEY_GAP = 6px（因此 1u 键帽是 40×40px 正方形；键帽左 = u*46，宽 = w*46-6）。主键区按 ROWS 宽度前缀和从 u=0 排列：第 0 行 esc 1.75u + F1–F12 各 1u；第 1 行 13 个 1u + backspace 1.6u；第 2 行 tab 1.5u + 12 个 1u + \\\\ 1.1u；第 3 行 caps lock 1.75u + 11 个 1u + enter 1.85u；第 4 行左 shift 2.25u + 10 个 1u + 右 shift 2.35u（backspace/\\\\/enter/右 shift 右缘统一收在 14.6u）；第 5 行 ctrl 1.5u、opt|start（MetaLeft 位）1.35u、cmd|alt（AltLeft 位）1.45u、Space 6.2u（左缘与 C 键左侧 4.3u 对齐），空格右侧为三个键：cmd|alt（AltRight）1.4u、fn（K(\"Fn\", \"fn\", 1.4) —— 还原 MX Keys 底排几何；boot 协议 HID 无 fn 键码，KeyboardReport 对 Fn 不写入键码字节）、opt|ctrl（ControlRight）1.3u（含底排 opt|ctrl 在内的主键区右缘全部齐平在 14.6u，控制区/方向键左缘共用 u = 14.85u 一条竖线）。控制区与方向键共用同一个 3 列网格（DESKTOP_NAV_COL_U = [14.85, 15.82, 16.79]，宽 DESKTOP_NAV_COL_W = 0.97）：第 0 行 prtsc/scrlk/pause（正对 ins/home/pgup 上方；桌面 CONTROL_KEYS 与 NumLock 统一小写图例，与 esc/tab/fn 一致）、第 1 行 ins/home/pgup、第 2 行 del/end/pgdn、↑ 在第 4 行第 2 列正对 ↓ 上方、← ↓ → 在第 5 行第 1–3 列。小键盘占 4 列 DESKTOP_NP_COL_U = [17.9, 18.87, 19.84, 20.81]（宽 DESKTOP_NP_COL_W = 0.97）的第 1–5 行：num 行与数字行平齐、7 行与 tab 行平齐、1 行与 shift 行平齐（与 ↑ 同行）、0 行与底排平齐；+ 与 NumpadEnter 跨 2 行（rowSpan 2、高 86px，tallTop 加 items-start pt-2.5 让图例靠上），Numpad0 跨 2 个小键盘列（w = 2*0.97 = 1.94）。所有键按 (row, u) 行主序排序渲染，漫游 tabIndex 与 ArrowLeft/Right（±1）按此顺序移动，ArrowUp/Down 用 verticalNeighbor 几何找邻，shapeKey 变化重置 rovingIdx。variant：full = 主键 + 控制/方向 + 小键盘，compact = 仅主键 + 控制/方向（不含小键盘），numpad = 仅小键盘（平移到自身 u=0、row=0 起点）。移动端（isMobile）托盘为 rounded-card border bg-surface-2 p-1.5 shadow-pressed：variant 'numpad' 渲染 MOBILE_PAD 3 列网格（h-11 键帽）加全宽关闭 Button（传了 onClose 时，样式 KEYCAP_SHELL + KEYCAP_ACTION）；其余 variant 按当前 layer 渲染 MOBILE_BASE / MOBILE_FN / MOBILE_NUM / MOBILE_SYM 行（带 k.layer 的切层键渲染为 <Button variant='bare'>（KEYCAP_SHELL + KEYCAP_SPECIAL），点击只调 setLayer(k.layer) 绝不发 HID；普通键渲染 Keycap h-11 flex-1 skipWidth），底部切换行包含 123/ABC（num/sym 层时 aria-pressed）、Fn（fn 层时 aria-pressed）、空格 Space（flex-[4.2]，空 label）和琥珀色回车 Enter（KEYCAP_ACTION，flex-[2]）。",
  "demo.docsB.ftWhen":
    "FloatingTouchpad 把一块 bare（去玻璃、内凹哑光）的 Touchpad 包进唯一一个带拖拽把手头部和可选关闭按钮的 GLASS_STRONG 浮动玻璃窗口里 —— 用作悬浮在页面内容上方的远程指针控制面板，且绝不出现玻璃叠玻璃。",
  "demo.docsB.ftVarWindow":
    "始终是固定浮窗：根节点为 fixed z-90 w-80（320px 宽）max-w-[calc(100vw-1rem)] rounded-panel —— 与 VirtualKeyboard 不同，窄屏下它绝不切换为底部 SHEET 抽屉；宽度只是上限收敛到视口宽减 16px，位置按视口钳制。",
  "demo.docsB.ftVarBare":
    "内部 Touchpad 硬编码 bare={true}：外层窗口是唯一一层玻璃（整个组件恰有一个 .backdrop-blur-glass 和一个 role=group），内部触控床是不透明 bg-surface-2 shadow-pressed 哑光托盘。",
  "demo.docsB.ftVarEscape":
    "closeOnEscape 默认 false（主动开启 —— 刻意区别于传了 onClose 就自动启用 Escape 的 VirtualKeyboard），避免与全局快捷键或嵌入宿主冲突；同时必须提供 onClose 才生效。",
  "demo.docsB.ftPropOnMouse":
    "必填手势事件回调 (event: TouchpadEvent) => void，原样转发给内部 Touchpad —— 接收 move {dx,dy}、button {button,down} 与 wheel {deltaY} 事件。宿主负责传输与光标位置累计。",
  "demo.docsB.ftPropPosition":
    "浮动位置 { x, y }（像素，DragPos | null）。position !== undefined 时为受控 —— 传 position={null} 也算受控。省略（undefined）时非受控并自动初始定位到底部居中。",
  "demo.docsB.ftPropOnPositionChange":
    "位置持久化回调 (pos: DragPos) => void —— 受控 position 下实际必传：受控模式下 commitPos 只调用 onPositionChange 而绝不更新内部 state。",
  "demo.docsB.ftPropLabels":
    "可选 FloatingTouchpadLabels { title?, close? }：title 同时作为外层窗口分组 aria-label、头部眉标文字与内部触控盘 aria-label；close 作为头部关闭 IconButton 标签（默认 title = t('touchpad.title')、close = t('keyboard.close')）。传给内部 Touchpad 的 labels 只有 { title } —— 内部左右按键条的标签始终使用 Touchpad 自身目录默认文案。",
  "demo.docsB.ftPropTopClearance":
    "视口顶部钳制净空高度（像素，默认 64）—— 传吸顶导航栏高度加余量，防止窗口被拖进固定顶栏下方（Playground 传 80）。",
  "demo.docsB.ftPropOnClose":
    "关闭回调 () => void：传入时在头部渲染关闭 IconButton（X 图标），也是 closeOnEscape 为真时 Escape 触发的动作。它自身不会卸载 FloatingTouchpad —— 由宿主翻转 open 状态。",
  "demo.docsB.ftPropWheelDirection":
    "转发给内部 Touchpad 的滚轮方向符号（+1 表示向下拖动即向下滚）。该 prop 默认为 undefined，从而触发 Touchpad 自身的默认值 1；传 -1 开启自然反向滚动。",
  "demo.docsB.ftPropWheelInterval":
    "转发给内部 Touchpad 的两次双指滚轮报告最小间隔毫秒数 —— prop 默认 undefined 回退到 Touchpad 默认的 50ms 节流。",
  "demo.docsB.ftPropClosing":
    "来自宿主 useExitPresence 的退场标志（默认 false）：在根节点设置 animate-glass-out、pointer-events-none 和 inert，并在退场动画期间暂停 Escape 关闭。",
  "demo.docsB.ftPropCloseOnEscape":
    "主动开启的 Escape 关闭（默认 false）：仅当 closeOnEscape && !closing && onClose 同时满足时在 document 挂 keydown 监听。遇到 event.defaultPrevented 为真会跳过（已被上层处理的 Escape 不会重复触发），自身也不调用 preventDefault。",
  "demo.docsB.ftInheritNoClass":
    "FloatingTouchpadProps 没有 className 属性（这一点与有 className 的裸 Touchpad 不同）：外层窗口类名由组件固定（w-80 max-w-[calc(100vw-1rem)] GLASS_STRONG rounded-panel）。位置用 position/topClearance 调整，文案用 labels 调整。",
  "demo.docsB.ftBehHostExit":
    "宿主管理的挂载与退场生命周期：FloatingTouchpad 自身没有 open 状态、不用 createPortal、也没有内置卸载定时器 —— 它直接在 React 树所在位置返回 fixed 定位的 div。宿主必须自己持有 open 状态并配合 useExitPresence(open) 条件挂载：const { render, closing } = useExitPresence(open); 当 render 为真时渲染 <FloatingTouchpad closing={closing} onClose={() => setOpen(false)} ... />，否则不渲染。当 open 变 false 时，useExitPresence 会在退出动画期间保持 render=true 且 closing=true，动画结束后才把 render 置 false 完成卸载。由于没有 createPortal，这个 fixed div 位于父级 DOM 子树内（靠 z-90 浮在页面内容上方）。",
  "demo.docsB.ftBehPlacement":
    "位置与钳制（useFloatingWindow 的 enabled 恒为 true —— 移动端也启用，这点不同于 VirtualKeyboard —— 且 inertia: true）：非受控 innerPos 初始为 null，布局前 windowStyle = { left: -9999, top: -9999, opacity: 0 } 先隐藏在屏幕外；useLayoutEffect 随后测量 offsetWidth/Height 并在浏览器绘制前提交 clampToViewport(saved ?? { x: round((innerWidth - width)/2), y: max(8, innerHeight - height - 48) })（落到底部居中并把 opacity 变回 1）。受控 position（含 position={null}）若不接好 onPositionChange，pos 一直为 null 无法提交，窗口会一直停在 left/top -9999、opacity 0 不可见 —— 要么两个一起传，要么都不传。clampToViewport 保持 x 在 [8, innerWidth - width - 8]、y 在 [topClearance, innerHeight - height - 8] 内；window resize 监听会把当前位置重新钳回视口。头部拖拽由带 inertia: true 的 useDragPosition 驱动（松手有限惯性滑行，静止后 rAF 停止）；shouldIgnore 拦截非左键（button !== 0）、起点在任意内部 <button> 内的按下（关闭按钮绝不拖动窗口）和坐标未就绪状态。",
  "demo.docsB.ftBehEscapeClose":
    "关闭入口精确接线：(1) 头部关闭 IconButton 仅在 onClose 为真值时渲染 —— <IconButton label={close} onClick={onClose} className='size-8' size='sm'> 内放 aria-hidden 的 X（size-4）。(2) Escape document keydown effect 守卫：if (!closeOnEscape || closing || !onClose) return —— 因此只传 closeOnEscape=true 却不传 onClose 时不会注册任何监听器。生效时回调忽略非 Escape 键和 event.defaultPrevented 为真的事件，然后调用 onClose()（不调用 preventDefault）。Playground 的 FloatingTouchpadShowcaseDemo 用 Switch 控制 closeOnEscape（演示默认 true）并配合 useExitPresence，使点关闭或按 Escape 都先播放 glass-out 退场再卸载。",
  "demo.docsB.ftBehDomInner":
    "精确 DOM 与转发属性：根节点 <div ref={panelRef} role='group' aria-label={title} inert={closing} style={windowStyle} className 为 fixed z-90 w-80 max-w-[calc(100vw-1rem)] rounded-panel select-none + GLASS_STRONG + (closing ? animate-glass-out pointer-events-none : animate-glass-in)> → 头部 div（'flex cursor-grab touch-none items-center justify-between px-4 pt-2.5 active:cursor-grabbing'，onPointerDown={onHeaderPointerDown}）含 <p> EYEBROW（GripDots 加 title）与可选关闭 IconButton → 内容包裹 div（'px-3 pt-1.5 pb-3'）内放 <Touchpad bare wheelDirection={wheelDirection} wheelInterval={wheelInterval} onMouse={onMouse} labels={{ title }} />。由于没有给内部 Touchpad 传 clickBar，内部 clickBar 取默认 true —— 实体左右按键条（Button 0 和 Button 2 中间夹竖向 Divider）在 FloatingTouchpad 内始终渲染，无法通过 FloatingTouchpad 的 props 关掉。",
  "demo.docsB.ftBehEventsHost":
    "事件与传输契约：内部 Touchpad 发出的每个 TouchpadEvent 原样转发给 onMouse —— move { type: 'move', dx, dy }（拖拽或长按期间的单步相对像素增量，以及键盘方向键 8px / Shift+方向键 24px 步进）、button { type: 'button', button: 0 | 2, down }（轻点左键间隔 50ms 的 down/up、拖拽按住左键、800ms 长按右键并 vibrate(50) 触感、按键条按钮 0 和 2），以及 wheel { type: 'wheel', deltaY }（量化为 +1/-1 乘 wheelDirection）。宿主负责把它们映射成自己的 HID 鼠标报告并自行累计 dx/dy（Playground 的 FloatingTouchpadDemo 把 dx/dy 累加到初始为 320,240 的虚拟光标 x/y 徽标上，并保留最新 12 条可读日志）。",
  "demo.docsB.ftMatSummary":
    "FloatingTouchpad 是浮于内容上方的外设控制玻璃：唯一一层 GLASS_STRONG 强玻璃圆角面板壳（glass-optics 折射 + 背景模糊 + 浮起阴影）包住不透明 bg-surface-2 shadow-pressed 内凹哑光触控托盘 —— 玻璃壳内嵌哑光井是刻意设计，而玻璃叠玻璃被严格禁止。外设玻璃控件绝不用纸基或胶带。",
  "demo.docsB.ftMatGlass":
    "外层固定窗口上的 GLASS_STRONG 提供 bg-glass-strong、glass-optics、backdrop-blur-glass、backdrop-saturate-125 与 shadow-glass —— 全组件只有这一层强玻璃。",
  "demo.docsB.ftMatEyebrow": "EYEBROW 等宽眉标头部标题样式，搭配 text-ink-3 的 GripDots 握把指示。",
  "demo.docsB.ftMatFrag":
    "GLASS_STRONG 与 EYEBROW 由 FloatingTouchpad.tsx 从 src/styles/fragments.ts 导入；内部 Touchpad 走 bare 模式，不使用外层 GLASS。",
  "demo.docsB.ftRelTouchpad": "FloatingTouchpad 内部使用的 Touchpad 手势面板本体、手势阈值与 TouchpadEvent 契约。",
  "demo.docsB.ftRelKeyboard": "共享 useFloatingWindow 定位/拖拽机制的配套屏幕 HID 键盘窗口 VirtualKeyboard。",
  "demo.docsB.ftRelKeycap": "在键盘与触控板浮窗搭配使用时，VirtualKeyboard 内部使用的物理 HID 键帽 Keycap。",
  "demo.docsB.arfBehNarrowOutcome":
    "窄屏横向溢出约束（真实浏览器 320px 实测发现）：UsageFooter 把右侧结果徽章放在左侧指标 overflow-x-auto 滚动区之外 —— outcome 是根节点 'flex w-full min-w-0 flex-nowrap items-center justify-between gap-3' 内的 <span class='inline-flex min-h-6 shrink-0 ...'>。英文 ai_finish_length（约 52 字符）渲染约 347px 宽且 shrink-0 不换行的徽章。AiRunFooterProps 没有 className 属性（不向 UsageFooter 转发 className），因此在约 220px 宽的手机卡片内 finish='length' 默认会把页面撑出横向滚动！宿主解决办法：在外层包一个 <div className='overflow-x-auto'>（或给更宽轨道）—— Playground 的演示与 finish 示例均这样包裹，320px 下点 'truncated' 也不会撑宽 documentElement。",
  "demo.docsB.ufBehOutcomeNowrap":
    "左侧滚动区与右侧结果徽章的不对称布局：左组（model + segments + halt）放在 'flex min-w-0 flex-1 basis-0 flex-nowrap items-center gap-x-3 overflow-x-auto overscroll-contain whitespace-nowrap' 容器里并带 SCROLLBAR_NONE（隐藏滚动条）—— 它在内部横向滚动绝不撑宽页面。右侧 outcome 徽章位于该滚动区外部，带 shrink-0 且无截断。UsageFooter 本身接受 className（合并在根节点 flex-nowrap 之后），因此窄屏长 outcome 文案可传 className='flex-wrap'（cn 合并会用 flex-wrap 替换 flex-nowrap）或外层包 overflow-x-auto。注意 AiRunFooter 不暴露 className —— 请在 AiRunFooter 外部包裹。",
  "demo.docsB.tabsBehNarrowScroll":
    "窄屏外壳换行与滚动差异：Tabs.tsx 的 shellClass 对 'touch' 用 cn(TABLIST, className)，TABLIST = 'flex flex-wrap gap-1.5 ...'（窄屏整格换行）；而 'pill' 是 cn('flex shrink-0 items-center gap-2', className)、'underline' 是 cn('flex shrink-0 items-center', className) —— underline 与 pill 默认既没有 flex-wrap 也没有 overflow-x，多个不收缩的标签文字在 320px 手机上会顶出页面级横向滚动（英文 Results/Images/Knowledge 胶囊行在 262px 卡身内溢出约 6px）。通过 className 解决（经 cn 合并）：传 className='max-w-full overflow-x-auto' —— 同时还能接通 Tabs 内置的选中项滚动跟随（选中变化 effect 从 row 自身向上找 overflowX 为 auto/scroll 的滚动容器并 scrollBy 把选中项滚入视野）—— 或传 className='flex-wrap'。",
} satisfies Partial<Record<StringKey, string>>;
