import type { StringKey } from "../en.ts";

// Domain wordbook module: docsB — owned exclusively by detail-page agent B
// (Navigation/Layout + Data + Charts (navigation-layout, data-display, charts-visualization)). Append-only entries: mirror every key appended to en/docsB.ts in
// exact parity; never edit, reorder or duplicate keys owned by another module.
export const zhDocsB = {
  "demo.docsB.commonClassCn":
    "className 通过 cn() 合并在组件自带类名之后（tailwind-merge），冲突的调用方工具类能干净覆盖默认值，无需 !important。",
  "demo.docsB.commonLinkProps":
    "linkComponent 接收家族 LinkProps（{ href, className, children, ariaCurrent, ariaLabel, title, onClick }）。请透传 href 与 className，把驼峰 ariaCurrent/ariaLabel 映射为真实的 aria-current/aria-label 属性，并在导航前调用 onClick —— BareLink 就是纯 <a> 参考实现。",
  "demo.docsB.bcWhen":
    "Breadcrumb 用在详情页或嵌套页面顶部展示层级路径，让读者知道当前位置并能逐级返回上级。它是被动链接路径，不是流程向导步骤条。",
  "demo.docsB.bcVarLast": '始终渲染为墨色普通文本并带 aria-current="page"，即使该项传了 href 也不会链向自身页面。',
  "demo.docsB.bcVarNonLast":
    "提供 href 时通过 linkComponent（默认 BareLink）渲染链接；不传 href 时渲染普通暗色文本 span。",
  "demo.docsB.bcVarLabel": "为 <nav> 地标提供无障碍名称；省略时通过 useZjT() 回退到内置目录键 breadcrumb.label。",
  "demo.docsB.bcPropItems":
    "从根级到当前页的完整路径数组。每项为 { label: ReactNode; href?: string }；最后一项始终被视为当前页。",
  "demo.docsB.bcPropLabel":
    "<nav> 地标上的无障碍 aria-label。一页有多个面包屑时建议传本地化名称，否则使用内置 breadcrumb.label 文案。",
  "demo.docsB.bcPropLink":
    "宿主 SPA 链接组件，遵循 LinkComponent 契约；省略时使用 BareLink（转发 href、className 和 aria-current 的原生 <a>）。",
  "demo.docsB.bcInheritClass":
    "className 落在最外层 <nav> 上（合并于 META 与布局类之后）。建议只覆盖布局类，保持统一的等宽元信息字号。",
  "demo.docsB.bcBehLast":
    '最后一项渲染 <span aria-current="page" className="text-ink">，中间无 href 的项渲染普通 span；只有带 href 的非末项才会把 label 包进 linkComponent。',
  "demo.docsB.bcBehWrap":
    "根节点是带 gap-1 的 flex flex-wrap <nav>，使用等宽 META 小字，深层路径在 320px 窄屏下会自动换行而不是横向溢出。",
  "demo.docsB.bcBehRtl":
    "分隔符是 ChevronRight 图标（size-3 text-ink-3，aria-hidden），只在索引大于 0 的项前插入，并在 RTL 语言环境下通过 rtl:-scale-x-100 水平镜像。",
  "demo.docsB.bcBehLink":
    "此组件给 linkComponent 只传 className 与 href（面包屑链接本身不传 ariaCurrent —— 当前页状态由纯文本项承载）。",
  "demo.docsB.bcMatSummary":
    "Breadcrumb 是纸面上的文字导航层：等宽 META 暗墨标签、链接悬停琥珀色、当前页墨色以及细线箭头 —— 不带卡片壳、玻璃或阴影。",
  "demo.docsB.bcMatTrail": "基础字体样式来自 META（font-mono text-xs text-ink-3）：12px 信息字号下限的安静等宽字。",
  "demo.docsB.bcMatLink": "可点击上级面包屑附带 transition-colors hover:text-accent，当前页项则用 text-ink 提高对比。",
  "demo.docsB.bcMatFrag": "META 是 Breadcrumb.tsx 实际消费的导出片段；不要用裸 text-xs 或灰色值替代家族墨色 token。",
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
    "Pagination 用于在搜索结果、表格或文章归档的分页之间切换。数据面板用 compact，服务端分页器用 labeled，紧凑的客户端切片分页用 arrows。",
  "demo.docsB.pgVarCompact": "默认带左右箭头与省略号的数字窗口 —— 数据面板的标准形态。",
  "demo.docsB.pgVarLabeled": "带描边的上一页/下一页胶囊（sm 及以上显示文字）加 size-9 描边页码圆 —— 服务端分页器形态。",
  "demo.docsB.pgVarArrows":
    "左右圆形箭头中间夹等宽 tabular-nums 的 n / m 读数 —— 适合已知页数的客户端切片；未知 pageCount 时显示 ?。",
  "demo.docsB.pgVarServer":
    "省略 pageCount 并传 hasNext：只会渲染已知的过去页（最早到 max(1, page - 4)）以及 hasNext 为真时的 page + 1，绝不猜测未来页码。",
  "demo.docsB.pgPropPage":
    "从 1 开始的当前页码。完全受控：宿主必须在 onPageChange 里更新 page，否则点击页码不会改变高亮。",
  "demo.docsB.pgPropPageCount": "总页数。省略时窗口切换为由 hasNext 驱动的已验证邻居模式；arrows 变体总分母显示 ?。",
  "demo.docsB.pgPropHasNext":
    "是否还有下一页。仅在 pageCount 未定义（总页数未知）时读取；同时决定第 1 页时组件是否渲染。",
  "demo.docsB.pgPropOnChange": "用户点击非当前页且未禁用的项时回调，参数为 1 起始目标页码。点击当前页永远不会触发。",
  "demo.docsB.pgPropHrefFor":
    "为每一页生成 href，使分页项渲染为可抓取、可新标签打开的 <a> 链接（通过 BareLink）而非 <button>。",
  "demo.docsB.pgPropSiblings":
    "折叠前当前页两侧各显示的数字页数。内部窗口宽度为 2 * siblings + 1；当 pageCount 超过 窗口宽度 + 4 时才插入省略号。",
  "demo.docsB.pgPropVariant":
    '视觉布局皮肤（"compact" | "labeled" | "arrows"）。三种形态共用同一套页码窗口计算、PagerItem 链接/按钮契约与 aria-current 处理。',
  "demo.docsB.pgPropLabels":
    '可选覆盖 { prev?: string; next?: string } 无障碍标签，默认取内置 i18n 的 t("previous_page") 与 t("next_page")。',
  "demo.docsB.pgPropLabel":
    '<nav aria-label> 的无障碍名称。默认取 t("pagination.nav")；同页有多个分页器时请传不同的 label 加以区分。',
  "demo.docsB.pgInheritClass":
    "className 合并到 <nav> 根节点变体布局类之后（例如调整对齐或间距）；布局类保持在 4px 栅格上。",
  "demo.docsB.pgBehNull":
    "当已知 pageCount <= 1 时直接返回 null 不渲染任何节点；当总页数未知且处于第 1 页、hasNext 为假时也不渲染 —— 第 1 页已装下全部内容时无需分页器。",
  "demo.docsB.pgBehUnknown":
    "未知总页数模式绝不编造未来页码：start = max(1, page - 4)，仅当 hasNext 为真时末尾到 page + 1，否则到 page。start 大于 1 时前置第 1 页（start 大于 2 再加省略号）。",
  "demo.docsB.pgBehKnown":
    '已知总页数模式始终固定第 1 页和末页 pageCount，在 [2, pageCount - 1] 内截取 [page - siblings, page + siblings]，跨段处插入不可点击的 aria-hidden "…" 省略号。',
  "demo.docsB.pgBehLinks":
    '传入 hrefFor 时，可用项渲染带真实 href 的 BareLink 锚点。普通左键点击会 preventDefault 并调用 onPageChange（当前页除外）；Ctrl/⌘/Shift/Alt 或中右键点击完全交给浏览器以便新标签打开。禁用的链接项渲染不带链接的 <span aria-disabled="true">。',
  "demo.docsB.pgBehButtons":
    '不传 hrefFor 时，分页项是 Button variant="bare"（type="button"），首尾边界带原生 disabled，当前页带 aria-current="page"。',
  "demo.docsB.pgBehLabeled":
    "labeled 变体的上一页/下一页胶囊只在 hasPrev/more 为真时条件渲染（到边界直接隐藏而非置灰），并在 sm 以下隐藏文字只留箭头。",
  "demo.docsB.pgMatSummary":
    "分页圆钮是 size-8 圆形裸按钮，带机械按压反馈，当前页是实心琥珀印泥 —— 平面纸面控件，自身不带卡片外框。",
  "demo.docsB.pgMatBtn":
    "size-8 网格圆形容器，rounded-full，带 PRESS 动效和 disabled:pointer-events-none disabled:opacity-40；tabular-nums 保证数字等宽对齐。",
  "demo.docsB.pgMatOn":
    "当前页圆盘：bg-accent-strong text-accent-contrast font-medium —— 在全部主题档位下都有稳定的实心印泥对比度。",
  "demo.docsB.pgMatOutline": "用于 labeled 变体的上一页/下一页（h-9 bg-surface 胶囊），悬停时描边与文字偏向琥珀色。",
  "demo.docsB.pgMatMeta": "省略号与等宽元信息数字使用 META，让省略文本在视觉上退到可点击页码之后。",
  "demo.docsB.pgMatFrag":
    "这四个片段全部来自 src/styles/fragments.ts 并在 Pagination.tsx 内组合 —— 不要另写一套并行的圆钮样式。",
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
  "demo.docsB.stepsWhen":
    "Steps 展示多阶段流程（结账、初始化配置、引导、发布流水线）当前所在位置：current 之前的步骤为已完成，当前为进行中，之后为待办。",
  "demo.docsB.stepsVarDone": "索引 i < current 的步骤：琥珀金实心圆盘配对比色 Check 对勾，标题为暖色 text-ink-2。",
  "demo.docsB.stepsVarCurrent":
    '索引 i === current 的步骤：bg-surface 底、墨色描边圆环配墨色序号，并带 aria-current="step"。',
  "demo.docsB.stepsVarPending":
    "索引 i > current 的步骤：border-line 细线圆盘与低对比 text-ink-3 标题/说明，表示尚未到达。",
  "demo.docsB.stepsPropItems": "有序步骤描述数组 { title: ReactNode; description?: ReactNode }，组件按数组顺序渲染。",
  "demo.docsB.stepsPropCurrent":
    "当前激活步骤的从 0 开始索引（0 表示第一项进行中，1 表示第一项已完成、第二项进行中），不是 1 起始的展示序号。",
  "demo.docsB.stepsInheritClass":
    'className 合并到最外层 <ol className="flex flex-col gap-0"> 上。默认在任意视口下都是竖向堆叠。',
  "demo.docsB.stepsBehVertical":
    "Steps 始终渲染竖向 <ol>（flex-col），圆盘之间用竖向虚线连接 —— 宽屏下也不会自动切换成横向步骤条。",
  "demo.docsB.stepsBehConnector":
    "非末尾的 <li> 底部内边距为 pb-6，圆盘下方是 flex-1 的竖向虚线（该步骤已完成时为 border-accent/50，否则为 border-line），随内容高度拉伸。",
  "demo.docsB.stepsBehPassive":
    "Steps 没有 onSelect 或 onClick 属性：<li> 行是不可点击的状态展示。请在 Steps 旁边自行放置上一步/下一步按钮来推进 current。",
  "demo.docsB.stepsBehDesc":
    "只有 item.description 为真值时才渲染说明文本，样式为标题（14px）下方的 text-xs leading-relaxed text-ink-3。",
  "demo.docsB.stepsRelBreadcrumb": "用于非线性页面的层级位置路径，而非顺序推进的阶段。",
  "demo.docsB.stepsRelRunHeader": "面向实时 AI 运行进度的运行标题与 PhaseStrip 阶段脊，而非用户操作流。",
  "demo.docsB.stepsRelPagination": "当步骤本质是分页列表而非流程里程碑时使用的页码导航。",
  "demo.docsB.stepsExTitle": "发布检查清单进行到第三阶段",
  "demo.docsB.stepsExWhy": "前两步（索引 0、1）已完成，current 指向索引 2，最后一步待办 —— 纯静态语义化 <ol> 输出。",
  "demo.docsB.anchorWhen": "Anchor 是紧凑的页内目录栏，高亮当前视口阅读带内的标题，并通过原生锚点链接跳转到各小节。",
  "demo.docsB.anchorVarL1": "level 为 1 或省略：在竖向 flex 导航栏内使用基础内边距对齐。",
  "demo.docsB.anchorVarL2": "level 2 子小节：额外增加 ps-5（20px）逻辑起始内边距缩进以表达层级。",
  "demo.docsB.anchorVarL3": "level 3 子小节：增加 ps-8（32px）逻辑起始内边距缩进，适合更深层标题。",
  "demo.docsB.anchorPropItems":
    "按文档顺序排列的标题目标 { id: string; label: string; level?: 1 | 2 | 3 }。useScrollSpy 按数组顺序计算当前项，因此务必按文档出现顺序传入。",
  "demo.docsB.anchorPropLabel": '<nav> 上的无障碍 aria-label；省略时回退到内置目录文案 t("toc.label")。',
  "demo.docsB.anchorInheritClass":
    'className 合并到 <nav className="flex flex-col gap-0.5"> 上（例如设置栏宽或页内吸顶定位）。',
  "demo.docsB.anchorBehSpy":
    "共享 useScrollSpy：阅读带位于视口高度的 30%–45% 区间，滚动与缩放通过 rAF 合并计算；底部回退（scrollY + innerHeight >= scrollHeight - 2）始终点亮最后一个存在的标题，保证末尾短小节也能高亮。",
  "demo.docsB.anchorBehFallback":
    '在首个标题进入阅读带之前 useScrollSpy 返回 null，此时 Anchor 高亮 items[0]（currentId = activeId ?? items[0]?.id）。激活行使用 bg-surface-2、font-medium text-ink、aria-current="location"，并点亮 2px 琥珀竖条。',
  "demo.docsB.anchorBehHash":
    'Anchor 输出原生 <a href={"#" + item.id}> 链接，自身没有点击处理函数。在使用 #/<group>/<id> 的哈希路由 SPA 中，点击裸 #heading 链接会覆盖路由 hash，使应用退回首页。',
  "demo.docsB.anchorBehHashFix":
    "在哈希路由宿主中，用带 onClickCapture 的 div 包住 <Anchor>，拦截内部 <a> 点击并 event.preventDefault() 后滚动到 document.getElementById(id)（或改用路径式 history 路由）。同时给目标标题加 scroll-mt-* / scrollMarginTop 以避开吸顶栏。",
  "demo.docsB.anchorBehLevels":
    "level 2 应用 ps-5、level 3 应用 ps-8，均使用逻辑属性，因此在 LTR 与 RTL 下缩进方向都正确。",
  "demo.docsB.anchorRelSideNav": "用于平级视图之间的分区切换，而非同一文档内的标题跳转。",
  "demo.docsB.anchorRelToc": "面向文章/阅读器大纲的 TableOfContents 布局组件，带更完整的大纲层级外观。",
  "demo.docsB.anchorRelStoryBar": "用于长落地页的横向吸顶章节栏（同样基于 useScrollSpy）。",
  "demo.docsB.anchorRelBreadcrumb": "位于页面上方、用于沿站点层级向上返回的面包屑路径。",
  "demo.docsB.anchorExTitle": "哈希路由安全的页内跳转栏",
  "demo.docsB.anchorExWhy":
    "onClickCapture 外层容器在哈希路由接收前拦截原生 #id 点击，并平滑定位到示例内的对应小节标题。",
  "demo.docsB.snWhen":
    "SideNav 是设置面板、控制台或侧边栏里的竖向分区导航栏 —— 由图标、标签与可选尾部计数组成行，激活项落在暖色底面上。",
  "demo.docsB.snVarBtn":
    '不带 href 的项渲染为 Button variant="bare" 行，点击时触发 item.onClick —— 适合面板内的原地状态切换。',
  "demo.docsB.snVarLink": "带 href 的项通过 linkComponent（默认 BareLink）渲染为真实 <a> 链接 —— 适合跨页面路由跳转。",
  "demo.docsB.snVarActive":
    "activeId 只驱动视觉高亮与 aria-current；选中状态由宿主自己持有，并在 item.onClick 中更新。",
  "demo.docsB.snPropItems":
    "行描述数组 { id, label, icon?, trailing?, href?, disabled?, onClick? }，每行以 item.id 作为 React key。",
  "demo.docsB.snPropLabel": "<nav aria-label> 地标的必填无障碍名称 —— SideNav 不会回退到默认地标文案。",
  "demo.docsB.snPropActiveId": "激活项的 id（与 item.id 用 === 比较）。希望没有项处于选中态时可省略。",
  "demo.docsB.snPropLink": '仅用于带 href 项的 SPA 链接组件。激活行会向它传入 ariaCurrent="page"。',
  "demo.docsB.snInheritClass":
    'className 合并到外层 <nav className="flex flex-col gap-0.5">。建议给父容器一个有界宽度（如 w-56 max-w-full）以便标签正常截断。',
  "demo.docsB.snBehAria":
    '两种行的 aria-current 取值不同：链接行传入 ariaCurrent="page"（BareLink 渲染为 aria-current="page"），按钮行则设置 aria-current={on ? "true" : undefined}。',
  "demo.docsB.snBehDisabled":
    "按钮行上的 disabled 会使用原生 disabled 并加 opacity-40；而 href 链接行只加 pointer-events-none opacity-40 并省略 onClick —— 因为没有 aria-disabled 也没有点击拦截，键盘 Enter 仍可打开 href。需要真正禁用的目的地请省略 href（或在 linkComponent 内拦截）。",
  "demo.docsB.snBehTrailing":
    "非空 trailing 渲染在末尾 shrink-0 的 META tabular-nums 文本槽中；标签位于 min-w-0 flex-1 truncate 容器内，长标签会在计数前先省略号截断。",
  "demo.docsB.snBehRows":
    "每行高度 min-h-9（36px），rounded-lg px-3 text-control：激活态为 bg-surface-2 font-medium text-accent，默认态悬停进入 bg-surface-2 text-ink。",
  "demo.docsB.snMatSummary":
    "SideNav 行是安静的哑光纸面行 —— 激活/悬停为 surface-2 暖色底，激活文字为琥珀色，尾部计数用等宽 META。",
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
  "demo.docsB.treeWhen":
    "Tree 渲染带缩进、分支展开、叶子选中与漫游焦点（roving focus）的嵌套文件、目录或分类层级，遵循 ARIA tree 模式。",
  "demo.docsB.treeVarBranch":
    "children 为非空数组的节点显示折叠箭头，点击只切换展开/收起并带 aria-expanded，不触发选中回调。",
  "demo.docsB.treeVarLeaf":
    "无 children（或 children: []）的节点占位对齐并视为叶子，点击同时触发树的 onSelect(id) 与节点的 node.onSelect()。",
  "demo.docsB.treeVarSelected":
    "id 等于 selectedId 的节点获得柔和琥珀底（bg-accent-soft font-medium text-accent），并占据唯一的漫游 tabindex=0 停靠点。",
  "demo.docsB.treeVarDisabled":
    "disabled 节点同时带原生 disabled 与 aria-disabled，不可展开或选中，并会被 ArrowUp/ArrowDown 与 Home/End 键盘导航跳过。",
  "demo.docsB.treePropNodes":
    "由 TreeNode（{ id, label, icon?, children?, onSelect?, disabled? }）组成的递归层级。id 必须在整棵树内唯一（同时用作 React key 与展开集合键）。",
  "demo.docsB.treePropSelected":
    "受控的选中节点 id。点击叶子节点不会内部修改 selectedId —— 必须在 onSelect 回调里更新它。",
  "demo.docsB.treePropOnSelect": "树级选中回调，在激活叶子节点时以节点 id 调用；点击分支节点永远不会调用它。",
  "demo.docsB.treePropDefaultExpanded":
    "仅在首次挂载时用于初始化内部状态的展开节点 id：useState(() => new Set(defaultExpanded ?? []))。省略则默认全部收起。",
  "demo.docsB.treePropLabel": '根节点 <div role="tree" aria-label={label}> 的必填无障碍标签。',
  "demo.docsB.treeInheritClass":
    'className 合并到根节点 role="tree" 竖向 flex 容器（gap-0.5）上。外层给有界宽度以便文本省略号截断。',
  "demo.docsB.treeBehExpand":
    "展开状态始终是非受控的内部 state：组件没有 expanded / onExpandedChange 属性，挂载后再改 defaultExpanded 不会生效。需要程序化重置时请用 React key 重新挂载。",
  "demo.docsB.treeBehCallbacks":
    "点击叶子会连续调用 onSelect?.(id) 和 node.onSelect?.()。建议把宿主选中状态放在树级 onSelect 里更新，把打开文件等节点级副作用放在 node.onSelect 里，避免重复写选中逻辑。",
  "demo.docsB.treeBehDom":
    'ARIA 层级与 DOM 嵌套一致：role="tree" → role="treeitem" 行 → role="group" 容器。收起的子树根本不会渲染到 DOM 中（branch && open 条件），因此隐藏节点既不可 Tab 聚焦也不会被读屏器读出。',
  "demo.docsB.treeBehKeys":
    "漫游 tabindex 落在选中且未禁用的行（或首个可用行）上。ArrowUp/ArrowDown 在可见可用行间移动；ArrowRight 只展开已收起分支、ArrowLeft 只收起已展开分支（焦点不会跳入子节点或退回父节点）；Home/End 跳到首/末可用行；Enter/Space 触发原生按钮点击。",
  "demo.docsB.treeBehIndent":
    "层级缩进通过内联样式 paddingInlineStart: depth * 16 + 8（px）实现（逻辑属性，兼容 RTL）。叶子节点用 size-3.5 占位块保持图标对齐，收起状态的箭头在 RTL 下水平镜像。",
  "demo.docsB.treeRelSideNav": "没有父子嵌套分支时使用的扁平单级分区导航栏。",
  "demo.docsB.treeRelCollapse": "用于任意面板内容的独立 Collapse 折叠原语，而非层级节点树。",
  "demo.docsB.treeRelAccordion": "面向常见问答/面板区块的 Accordion 手风琴组件，支持单开或多开面板。",
  "demo.docsB.treeRelDataList": "用于不会展开子项的非层级数据行的扁平 List 列表。",
  "demo.docsB.treeExSelTitle": "受控选中与叶子打开动作",
  "demo.docsB.treeExSelWhy":
    "defaultExpanded 让 src 目录初始展开；点击叶子通过树级 onSelect 更新 selectedId，并通过 node.onSelect 记录打开的文件。",
  "demo.docsB.treeExDisTitle": "禁用节点与深层嵌套",
  "demo.docsB.treeExDisWhy": "锁定分支与文件带 disabled 和 aria-disabled 并退出漫游键盘焦点，可用节点保持正常可达。",
  "demo.docsB.ctxWhen":
    "ContextMenu 为任意内容表面（文件行、画布卡片、素材块）提供右键菜单。如果需要从可见按钮点击弹出，请改用 Dropdown。",
  "demo.docsB.ctxVarSurface":
    "children 是目标触发表面（外层建议用带 cursor-context-menu 的 div 包裹并给出提示）。在其内部任意位置右键都会在指针坐标处打开菜单。",
  "demo.docsB.ctxVarItem": "普通 menuitem，可带 icon 与 onSelect；选中时先执行 onSelect 再关闭菜单。",
  "demo.docsB.ctxVarDanger":
    "danger: true 让行文字呈 text-danger 并在悬停时显示 hover:bg-danger-soft 背景，用于删除、移除等破坏性操作。",
  "demo.docsB.ctxVarDisabled": "disabled 项带原生 disabled 与 opacity-40，并会被 ArrowUp/ArrowDown 键盘导航跳过。",
  "demo.docsB.ctxPropItems":
    '菜单项 { id, label, icon?, danger?, disabled?, onSelect? }。渲染为带 role="menuitem" 的 Button variant="bare" 原子，以 item.id 为 key。',
  "demo.docsB.ctxPropChildren":
    "接收右键点击的目标 React 节点（onContextMenu 的 preventDefault 由外层包裹 div 统一处理）。",
  "demo.docsB.ctxPropContainer":
    "菜单传送门（portal）挂载容器，默认 document.body。在原生 <dialog> 或浮层面板内部使用时，请把对应容器传入以保证层叠正确。",
  "demo.docsB.ctxInheritClass":
    "className 合并到包裹 children 的外层 relative 容器 div 上（影响触发区域布局，不影响通过 portal 挂载的菜单面板样式）。",
  "demo.docsB.ctxBehCoords":
    "菜单位置在 layout effect 中按 event.clientX/clientY 计算：横向经 clampViewportX 钳制，纵向限制在视口 FLOAT_MARGIN 边距内。面板为 fixed z-90 w-44（176px）；窗口滚动或缩放会立即关闭菜单，避免残留过期坐标。",
  "demo.docsB.ctxBehFocus":
    '打开时焦点自动移到第一个可用的 [role="menuitem"]:not([disabled])。ArrowDown/ArrowUp 在可用项间循环、Home/End 跳首尾（均 preventDefault）；不启用焦点陷阱（trapFocus: false）。',
  "demo.docsB.ctxBehEscape":
    "Escape 交由共享 overlay 栈处理（useOverlayLayer 且 escapeEnabled: true），因此只有最顶层的浮层会关闭，不会误触发下层页面的 Escape 处理函数。",
  "demo.docsB.ctxBehDismiss":
    "以下情况会关闭菜单：点选菜单项、外部 pointerdown（document 捕获阶段）、窗口任意位置滚动（捕获阶段）以及窗口缩放。触发区原生右键菜单被 onContextMenu preventDefault 屏蔽。",
  "demo.docsB.ctxBehExit":
    "基于 useExitPresence 实现：关闭时播放 animate-glass-out，期间面板 pointer-events-none 且 inert，结束后才卸载。打开动画为 animate-glass-in 并带 --glass-in-x/y 原点偏移。",
  "demo.docsB.ctxMatSummary":
    "ContextMenu 是浮在内容上方的浮动玻璃控件：强玻璃 MENU 外壳，带玻璃折射、背景模糊与浮起阴影 —— 不用纸质卡片或哑光底面。",
  "demo.docsB.ctxMatMenu":
    "MENU 由 GLASS_STRONG 加 rounded-menu 和 p-1 组合而成：专用于浮动菜单的玻璃材质，绝不用于正文阅读或模态对话框。",
  "demo.docsB.ctxMatRow":
    'MENU_ROW 在 Button variant="bare" 上提供统一的菜单行间距节奏，使图标与文字在玻璃菜单内整齐对齐。',
  "demo.docsB.ctxMatFrag": "MENU 与 MENU_ROW 均导出自 src/styles/fragments.ts，并由 ContextMenu.tsx 直接引用。",
  "demo.docsB.ctxRelDropdown": "通过按钮点击触发、共享同一玻璃菜单语言的 Dropdown 下拉菜单。",
  "demo.docsB.ctxRelPopover": "适合表单或超出简单菜单项内容的更丰富的 Popover 浮层。",
  "demo.docsB.ctxRelButton": '渲染每个菜单项行的 Button variant="bare" 原子。',
  "demo.docsB.ctxExTitle": "可右键操作的文件表面",
  "demo.docsB.ctxExWhy":
    "在虚线纸面上点击鼠标右键，即可在指针位置弹出挂载到 body 的玻璃菜单。初始关闭状态不会向 DOM 注入任何浮层节点。",
  "demo.docsB.hkWhen":
    "Hotkey 把一组快捷键渲染成一排被动的 Kbd 键帽提示，适合放在说明文字、按钮或菜单项旁边。录制快捷键请用 HotkeyInput；可交互 HID 实体键帽请用 ./keyboard 里的 Keycap。",
  "demo.docsB.hkVarSeq":
    '按按下顺序传入按键数组（修饰键在前，统一写 ["Ctrl", "K"] 或 ["Ctrl", "Shift", "P"]）；每个键名渲染成一枚独立 Kbd 键帽。',
  "demo.docsB.hkVarPlatform":
    "Hotkey 内部通过 useIsMac() 自动转换平台修饰键图例：Ctrl/Control/Mod → Mac 为 ⌘、其他平台为 Ctrl，Shift → Mac 为 ⇧，Alt → Mac 为 ⌥；显式标签（如 Cmd、Option、⌘ 符号）原样保留，宿主无需再写 isMac 三目。",
  "demo.docsB.hkPropKeys":
    "跨平台规范键名的有序字符串数组（建议修饰键用 Ctrl/Shift/Alt 规范名）。映射后的每个标签渲染为一枚 <Kbd>，重复标签按键计数生成唯一 React key（数组含重复键也不会告警）。",
  "demo.docsB.hkInheritClass":
    '外层 <span> 的 className：默认 "inline-flex items-center gap-1.5" 经 cn() 与传入的 className 合并——传入 "gap-1 mt-1" 可干净覆盖间距并追加外边距，inline-flex/items-center 始终保留。',
  "demo.docsB.hkBehPassive":
    "纯展示组件：不渲染 <button>、不注册任何 keydown 监听，也不执行命令。实际快捷键逻辑请在宿主 keydown 监听或 ShortcutLayer 中绑定。",
  "demo.docsB.hkBehKbd":
    '每枚按键通过默认参数 as="span" 的 Kbd 渲染：MONO_CHIP + rounded-field bg-surface px-1.5 shadow-keycap —— 带底部唇边的哑光键帽，没有悬停/按压缩放动效。',
  "demo.docsB.hkBehLayer":
    "在 Playground 的 navigation/hotkey 路由上，规范组件 ShortcutLayer 由全局 App 外壳挂载（用于打开键盘快捷键说明面板），并非由 Hotkey 自身渲染。",
  "demo.docsB.hkRelKbd": 'Hotkey 底层使用的单键键帽原子 Kbd，每个物理按键一枚独立键帽，支持 as="kbd" 参数。',
  "demo.docsB.hkRelHotkeyInput": "交互式快捷键录入器：内部用 Hotkey 展示已录制组合键。",
  "demo.docsB.hkRelCommandPalette": "由 Ctrl/⌘+K 打开、并在顶栏/底栏展示快捷键提示的命令面板。",
  "demo.docsB.hkExTitle": "正文旁的快捷键提示",
  "demo.docsB.hkExWhy": "把 Hotkey 放在说明文字旁并配合 flex-wrap，使较长的组合键在窄屏下也能整齐换行。",
  "demo.docsB.hkiWhen":
    "HotkeyInput 用于在设置面板和快捷键编辑器中录制用户自定义的按键组合（修饰键 + 一个主键）。它是组合键数组的输入控件，不是文本输入框，也不负责执行快捷键。",
  "demo.docsB.hkiVarIdle":
    "空闲时通过 Hotkey 显示当前组合键（当 current.length === 0 时显示低对比的 label 提示文字）。",
  "demo.docsB.hkiVarRecording":
    '点击按钮进入录制态后，软琥珀底色（border-accent bg-accent-soft）上显示动态 "…" 等宽指示，并设置 aria-pressed="true"。',
  "demo.docsB.hkiVarDisabled": "disabled 禁用底层按钮，使锁定状态下无法开始录制快捷键。",
  "demo.docsB.hkiPropLabel": "录制按钮上必填的 aria-label，同时作为当前值为空时显示的可见占位文字。",
  "demo.docsB.hkiPropValue":
    '受控的已录制组合键（如 ["Ctrl", "K"]）。当 value !== undefined 时组件处于受控模式，提交时不会修改内部 state。',
  "demo.docsB.hkiPropDefaultValue":
    "非受控模式的初始组合键（仅在 value 为 undefined 时生效）：通过 useState(defaultValue ?? []) 初始化内部 state。",
  "demo.docsB.hkiPropOnChange":
    "录制中按下非修饰主键完成一次组合时回调，参数为规范化后的 readonly string[]；同一处理函数内随即停止录制。",
  "demo.docsB.hkiPropDisabled":
    "原生按钮 disabled（配合禁用类降低不透明度并禁用指针事件）。若在录制中外部把 disabled 置真，已挂载的 window 监听仍会保留到录制关闭或卸载。",
  "demo.docsB.hkiInheritClass":
    'className 合并到 Button variant="bare" 的外壳类之后（h-9 min-w-28 rounded-field border bg-surface px-3）。',
  "demo.docsB.hkiBehCapture":
    '录制期间在 window 上以捕获阶段监听 keydown（addEventListener("keydown", onKey, true)），同时调用 event.preventDefault() 与 event.stopPropagation()。像 CommandPalette 这样绑定在冒泡阶段的全局 ⌘K 快捷键在录制按键时绝不会被误触发。',
  "demo.docsB.hkiBehModifiers":
    "只按修饰键（event.key 为 control/meta/alt/shift，忽略大小写）时只累积修饰符，不提交也不结束录制。修饰符固定按 Ctrl、⌘（metaKey）、Alt、Shift 顺序排列，最后追加规范化主键名。",
  "demo.docsB.hkiBehPretty":
    '主键规范化规则（PRETTY 映射加单字符大写）：ctrl→Ctrl、alt→Alt、shift→Shift、meta→"⌘"、enter→Enter、escape→"Esc"、空格→Space；单字符转大写（a→A），其余命名键按原名输出（如 F5、Tab、ArrowUp）。',
  "demo.docsB.hkiBehEscape":
    '这里的 Escape 不是取消键：它属于非修饰主键，按下 Escape 会把 ["Esc"]（或同时按住 Ctrl 时的 ["Ctrl", "Esc"]）作为新组合提交并停止录制。想不改变数值而退出录制，请再点击一次该按钮。',
  "demo.docsB.hkiBehStop":
    "点击按钮通过 setRecording(v => !v) 切换录制开关。源码注释虽提到 blur 失焦停止，但代码并未绑定 onBlur —— 录制只会因再次点击、主键提交或组件卸载而停止（effect 清理函数移除 window 监听）。",
  "demo.docsB.hkiBehControlled":
    "当前显示值取 current = value ?? inner，且仅当 value === undefined 时才调用 setInner。传入受控 value={[]} 会把显示锁在占位文字上，直到你在 onValueChange 中更新 value。",
  "demo.docsB.hkiMatSummary":
    'HotkeyInput 是包装成紧凑字段胶囊的 Button variant="bare"：实色 bg-surface（不是 field-optics）、rounded-field 细线边框，内部放等宽 Kbd 键帽，录制态用柔和琥珀底色。',
  "demo.docsB.hkiMatIdle":
    "空闲外壳：h-9 min-w-28 rounded-field border border-line bg-surface px-3，悬停 border-ink-3/50，键盘聚焦 border-accent 加 ring-2 ring-accent/25。",
  "demo.docsB.hkiMatRec":
    '录制态叠加 border-accent bg-accent-soft 和 animate-pulse 等宽 "…" 字符，状态清晰可见且不引起布局跳动。',
  "demo.docsB.hkiMatFrag":
    "INPUT（field-optics 内凹光学外壳）用于 Input 和 SearchBox field；HotkeyInput 刻意使用 Button bare 的圆角字段胶囊而非 INPUT —— 不要误加 field-optics 把它当文本框。",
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
    "Barcode 把线性条码制式（Code 128、Code 39、EAN-13、EAN-8、UPC-A）用字符串负载渲染为纯矢量 SVG 条形。它是被动的符号渲染器 —— 负载生成、挂载前校验和扫码传输都由宿主负责。",
  "demo.docsB.bcCodeVarRetail":
    "EAN-13、EAN-8 与 UPC-A 零售条码带护条，护条比数据条向下延伸 5 个窄模块，并默认使用琥珀色 guardColor（呼应 QRCode 的琥珀定位眼）。",
  "demo.docsB.bcCodeVarGeneral":
    "Code 128 与 Code 39 没有护条码掩码，所有条统一使用 color，guardColor 不会被绘制；Code 128 会自动切换 A/B/C 子码以紧凑打包连续数字。",
  "demo.docsB.bcCodeVarMargin":
    "ISO 静区按制式默认（四边各 10 / 10 / 11 / 7 / 9 个窄模块）；margin 会整体覆盖四边静区模块数。",
  "demo.docsB.bcCodeVarBench":
    "上方 Workbench 是演示模型而非 BarcodeProps：BARCODE_DEFAULTS 把 showText 与 lightbox 设为 true（组件默认为 false），演示专用的 extraMargin 由 toBarcodeProps 映射为真实 margin = ISO 静区 + extraMargin。",
  "demo.docsB.bcCodePropValue":
    "条码负载字符串。Code 128 要求非空 ASCII（charCode <= 127）；Code 39 要求 Code 39 字符集（小写输入会转大写）；EAN/UPC 只接受数字。无效值会在渲染期间直接抛错 —— 切勿把未校验的用户文本直接挂载给 Barcode。",
  "demo.docsB.bcCodePropFormat":
    '制式选择（"code128" | "code39" | "ean13" | "ean8" | "upca"）。切换 format 会按新制式规则重新编码 value，若 value 不符合新制式规则同样会抛错。',
  "demo.docsB.bcCodePropModuleWidth":
    "单个窄模块的像素宽度（viewBox 单位）。SVG 总宽 =（编码模块数 + 2 * 静区）* moduleWidth。开启 showText 时字号也按 max(10, round(moduleWidth * 6)) 缩放。",
  "demo.docsB.bcCodePropHeight":
    "数据条高度（像素）。零售护条绘制高度为 height + 5 * moduleWidth；SVG viewBox 高度会自动加上下静区与可选文字带高度。",
  "demo.docsB.bcCodePropMargin":
    "四边静区宽度（窄模块数，覆盖 symbol.quietZone）。Code 128/Code 39 默认 10、EAN-13 默认 11、EAN-8 默认 7、UPC-A 默认 9 模块。生产可扫描条码切勿把 margin 设为 0。",
  "demo.docsB.bcCodePropColor":
    "非护条的条形填充色（也是文字默认墨色）。默认取 token var(--ink) 随浅/深/OLED 主题自适应；把 guardColor 也设为 color 即可获得单色条码。",
  "demo.docsB.bcCodePropGuardColor":
    "仅用于 EAN/UPC 护条（起始/中间/结束护条）的填充色，默认琥珀 var(--accent)；Code 128 与 Code 39 的护条掩码全为 false，因此忽略该属性。",
  "demo.docsB.bcCodePropBg":
    "条形与静区背后的背景 <rect> 填充色，默认棉纸 var(--paper)；为扫码识别率请始终保持 bg 与 color 的高对比。",
  "demo.docsB.bcCodePropBarStyle":
    '"square"（默认）绘制 shapeRendering="crispEdges" 锐利矩形；"rounded" 给每段条设置 rx = min(moduleWidth / 2, moduleWidth / (2φ)) 圆角并去掉 crispEdges。',
  "demo.docsB.bcCodePropShowText":
    "在条形下方居中绘制 symbol.text（等宽 var(--font-mono) 字体）。EAN/UPC 文本始终包含补齐/校验后的完整校验位数字；Code 128 的展示文本会剔除不可打印字符。",
  "demo.docsB.bcCodePropTextColor":
    "人眼可读 <text> 的填充色；省略时回退到 color（textColor ?? color）。仅在 showText 为 true 时可见。",
  "demo.docsB.bcCodePropLightbox":
    '把 <svg> 包进供周围 LightboxRoot 画廊点击接管的 <span role="group" data-zjs-figure aria-label={value}> 中。仅设 lightbox 并不会自动挂载 LightboxRoot —— 上方 Workbench 通过 wrapStage 只在 Stage 与画廊外提供 LightboxRoot。',
  "demo.docsB.bcCodeInheritClass":
    'className 的落点取决于 lightbox：lightbox=false 时合并到 <svg> 的 "shrink-0" 之后；lightbox=true 时合并到外层包裹 <span> 上，而 <svg> 固定为 "block h-auto w-full"。',
  "demo.docsB.bcCodeInheritEncode":
    "若只需要二进制 pattern/guards/text/quietZone 而不渲染 React，可从主入口导入纯编码器 encodeBarcode(format, value)；它遵循完全相同的抛错校验规则。",
  "demo.docsB.bcCodeBehThrow":
    "无效负载会在渲染期间（useMemo → encodeBarcode）抛出 Error：Code 128 拒绝空串或非 ASCII（>127）字符；Code 39 转大写后拒绝空串或 0-9 A-Z - . 空格 $ / + % 之外的字符；EAN/UPC 拒绝非数字、位数错误或校验位不符。",
  "demo.docsB.bcCodeBehRetail":
    'EAN/UPC 位数便利规则：EAN-13 接受 12 或 13 位数字，EAN-8 接受 7 或 8 位，UPC-A 接受 11 或 12 位。传少一位时自动计算标准 Modulo-10 校验位；传满位数则严格校验，不符时报错 "check digit should be N"。',
  "demo.docsB.bcCodeBehWorkbench":
    '上方 Workbench 用 validate + inspectBarcode（不抛错的编码探针）守住 Stage：无效负载只显示内联 role="status" 校验提示而不调用 renderStage，StageBoundary 再兜底捕获残留渲染异常并提供局部 Reset；无效时禁用文本复制和 PNG/SVG 下载。',
  "demo.docsB.bcCodeBehA11y":
    '<svg> 始终带 role="img" 和来自内置目录 barcode.label 的本地化 aria-label（不是 value 内容）。开启 lightbox 时外层 span 还会以 role="group" 携带 aria-label={value} 和 cursor-zoom-in。',
  "demo.docsB.bcCodeBehSvg":
    "纯矢量输出：pattern 中相邻的条形合并为单段 <rect>，x 与 width 由模块索引和静区计算 —— 不用 canvas 也不用位图，因此 LightboxRoot 克隆后在任意缩放下都保持矢量锐利度。",
  "demo.docsB.bcCodeMatGround":
    "纸与墨的材质配对：底色 <rect> 填 bg（var(--paper)），条形填 color（var(--ink)），EAN/UPC 护条填琥珀 var(--accent)。这些是 SVG fill 颜色 token，不是 CSS background-image 光学层 —— 符号内部绝不叠加 paper-optics 光学涂料。",
  "demo.docsB.bcCodeMatQuiet":
    "静区净空直接内建在 SVG 几何尺寸里（背景 rect 覆盖包含静区的完整 svgWidth × svgHeight），因此把 Barcode 放进带边框的舞台卡片时，边框与内边距不会侵占可扫描静区。",
  "demo.docsB.bcCodeRelQr":
    "同为二维码/条码家族的二维 QRCode 组件，具有呼应的琥珀定位眼配色、圆角光学与 LightboxRoot 画廊支持。",
  "demo.docsB.bcCodeRelShareSheet":
    "组合分享链接与二维码、适合移动端交接的 ShareSheet 分享面板（不同于线性商品条码）。",
  "demo.docsB.bcCodeRelColorPicker": "自定义条色、护条色或背景色时使用的 token 安全色板与 ColorPicker 取色器。",
  "demo.docsB.bcCodeRelPosterShare": "组合排版、纸张光学与二维码的海报分享场景 PosterShareSheet。",
  "demo.docsB.bcCodeExFormatsTitle": "三种制式并排对比",
  "demo.docsB.bcCodeExFormatsWhy":
    "并排展示 Code 128（全墨色条、ISO 静区 10）、EAN-13（琥珀延伸护条、静区 11）与 Code 39（大写字符集、静区 10），开启 showText 且不开启 lightbox。",
  "demo.docsB.bcCodeExRoundedTitle": "φ 圆角端头与自定义文字墨色",
  "demo.docsB.bcCodeExRoundedWhy":
    'barStyle="rounded" 使用黄金比例圆角半径（moduleWidth / (2φ)）并关闭 crispEdges，搭配自定义 moduleWidth 与独立 textColor。',
  "demo.docsB.bcCodeExCheckDigitTitle": "由 12 位数字合成校验位的零售码",
  "demo.docsB.bcCodeExCheckDigitWhy":
    "给 EAN-13 传 12 位数字会自动合成第 13 位校验位并同时绘制到条形和人眼可读文字中 —— 把 guardColor 设为与 color 相同可得到纯单色零售条码。",
  "demo.docsB.tbWhen":
    "Table 是家族在纸质表面壳内渲染的细线语义数据表格。当数据确实是行×列表格且希望复用统一表头/行节奏、不需要重型数据网格引擎时使用。",
  "demo.docsB.tbVarPlain": "默认表格（不传 onRowClick）：bg-surface 上的纯静态展示行，无悬停底色也无指针手型。",
  "demo.docsB.tbVarInteractive":
    "传入 onRowClick 后：行获得 hover:bg-surface-2 底色、cursor-pointer 手型与行点击回调 —— 请同时在单元格内放链接/按钮以支持键盘操作。",
  "demo.docsB.tbVarSticky":
    "stickyHeader 把 <th> 吸顶在 top-0 z-10 并垫不透明 bg-surface（绝不用玻璃覆盖滚动行）—— 请通过 className 给 Table 一个有界 max-h-*，让纵向滚动发生在外壳内部。",
  "demo.docsB.tbVarRender":
    "用 TableColumn.render 自定义单元格节点（状态徽章、标签、链接、等宽数字）；仅字符串或数字字段才省略 render。",
  "demo.docsB.tbPropColumns":
    "有序列描述数组 { key, label?, title?, render?, className? }。key 标识列，并在省略 render 时作为默认行字段查找键。",
  "demo.docsB.tbPropRows":
    "泛型 R 的行记录数组（由 rows/columns 推导 R）。空数组会渲染出没有任何表体行的表格 —— 组件不内置空数据占位。",
  "demo.docsB.tbPropRowKey":
    "稳定唯一的行键提取函数 (row) => string。Table 会显式传给 TableBase，因此 React 行 key 永远不会退化为数组下标。",
  "demo.docsB.tbPropCaption":
    '无障碍表格标题 —— 渲染为 <caption className="sr-only">，仅供读屏器读取而视觉隐藏，不会在表格上方画出可见标题。',
  "demo.docsB.tbPropOnRowClick":
    "行激活回调 (row) => void，挂在 <tr onClick> 上。传入它会开启交互悬停样式，但不会给行添加 tabindex 或 Enter/Space 键处理。",
  "demo.docsB.tbPropSticky":
    "透传给 TableBase（其中默认值为 stickyHeader = false），为表头单元格加上 sticky top-0 z-10 bg-surface。",
  "demo.docsB.tbInheritClass":
    "className 合并到外层 TABLE_SHELL 容器 div（带 overflow-x-auto 和边框的外壳）上，而不是 <table> 上。适合用它传 max-h-* 滚动高度上限或外边距覆盖。",
  "demo.docsB.tbBehHeader":
    '表头内容取 label ?? title（两者都给时 label 优先；title 是 ProColumn 别名）。默认单元格内容取 render(row) 或 String(row[column.key] ?? "") —— 空字段变空串，而未提供 render 的对象字段会显示 "[object Object]"。',
  "demo.docsB.tbBehColumnClass":
    'TableColumn.className 同时合并进 thClassName（cn("text-start", className)）与 tdClassName（cn("text-start text-ink", className)）。传入 "text-end tabular-nums" 会让该列的表头和数据单元格一起右对齐并等宽数字。',
  "demo.docsB.tbBehAria":
    '在 TableBase 内渲染 <table className="w-full border-collapse text-sm">，表头为 <th scope="col">，表体行用 divide-y divide-line 细线分隔并带 <caption className="sr-only">。TableColumn 不暴露 thProps，因此逐列 aria-sort 不会被透传（需要时请用 SortHeader 或自建 <th>）。',
  "demo.docsB.tbBehInteractive":
    "Table 传给 TableBase 的 interactive 等于 Boolean(onRowClick)：只有交互表格才有 hover:bg-surface-2 和 cursor-pointer。由于激活靠 <tr onClick>（鼠标/指针点击行），若键盘用户也需触发操作，请在单元格 render 内放可聚焦的 <a> 或 <button>。",
  "demo.docsB.tbBehShell":
    "TABLE_SHELL 带 overflow-x-auto：窄屏下超宽列在外壳内部横向滚动，不会撑破页面横向宽度。由于 CSS 中 overflow-x 为 auto 会让 overflow-y 也计算为 auto，stickyHeader 吸附的是外壳自身的滚动口 —— 请用 className（如 max-h-64）限定这个滚动口高度，而不要指望它相对整页吸顶。",
  "demo.docsB.tbBehState":
    "Table 自身不持有排序、筛选、分页或选中状态。状态放在宿主（排序用 useSortState + SortHeader，分页用 Pagination），先把 rows 排好序/切好页再传进来。",
  "demo.docsB.tbMatSummary":
    "Table 是细线壳内的哑光纸面数据表面 —— 不透明 bg-surface、柔和的 TABLE_TH 表头层和干净的 text-ink 单元格，绝不用玻璃或厚重阴影。",
  "demo.docsB.tbMatShell":
    "overflow-x-auto rounded-card border border-line bg-surface —— 圆角细线外框，裁切圆角并承载内部横向滚动。",
  "demo.docsB.tbMatHead": "表头行：border-b border-line bg-surface-2/50（柔和浅底带把列名与数据行分开）。",
  "demo.docsB.tbMatTh":
    "表头单元格节奏：px-4 py-2.5 text-xs font-medium text-ink-3 —— 12px 中等字重暗墨标签配 16px 左右内边距。",
  "demo.docsB.tbMatTd":
    '数据单元格基底：px-4 py-2 align-middle text-ink-2 —— 注意 Table 随后合并 cn("text-start text-ink", className)，因此默认正文颜色最终解析为 text-ink。',
  "demo.docsB.tbMatFrag":
    "这四个片段与 TableBase / ProTable / ComparisonTable 共享，使家族所有表格保持一致的单元格节奏。",
  "demo.docsB.tbRelSortHeader": "配合 useSortState 三态循环使用的列排序按钮内容 SortHeader。",
  "demo.docsB.tbRelProTable": "需要更丰富工具栏/列能力时使用的更高层 ProTable 数据表组件。",
  "demo.docsB.tbRelComparison": "基于同一个 TableBase 渲染器的并排特性/方案对比表 ComparisonTable。",
  "demo.docsB.tbRelDescriptions": "适合单条记录属性表的键值描述列表 Descriptions（多行同构数据请用 Table）。",
  "demo.docsB.tbExAlignTitle": "自定义单元格渲染与数值右对齐",
  "demo.docsB.tbExAlignWhy":
    '数值负载列用 className="text-end tabular-nums" 让 th 和 td 一起右对齐；render 自定义单元格节点；仅写 title 的列演示 label ?? title 别名回退。',
  "demo.docsB.tbExStickyTitle": "有界滚动口内的吸顶表头",
  "demo.docsB.tbExStickyWhy":
    'stickyHeader 配合 className="max-h-40" 限定 TABLE_SHELL 纵向高度，使表头在 8 行数据滚动时吸附在不透明 bg-surface 上。',
  "demo.docsB.tbExSortTitle": "宿主状态驱动的客户端排序表格",
  "demo.docsB.tbExSortWhy":
    "宿主持有排序状态（useSortState）并在传给 Table 前自行排序 rows —— Table 自身从不内部排序。",
  "demo.docsB.shWhen":
    "SortHeader 渲染可排序表格 <th> 里的可点击列名与方向箭头。它只负责展示与点击派发；排序状态由 useSortState（或你自己的状态机）持有。",
  "demo.docsB.shVarActiveAsc":
    'sort.key === columnKey 且 sort.asc 为真：文字变琥珀 text-accent，显示 ArrowUp 图标，同时你在 <th> 上配 aria-sort="ascending"。',
  "demo.docsB.shVarActiveDesc":
    'sort.key === columnKey 且 sort.asc 为假：琥珀色文字配 ArrowDown 图标（调用方在 <th> 上设置 aria-sort="descending"）。',
  "demo.docsB.shVarIdle":
    "非当前排序列（sort.key !== columnKey，包括 sort.key 为 null）：text-ink-3 文字、悬停 text-ink，完全不渲染箭头图标。",
  "demo.docsB.shPropLabel": "按钮内箭头槽之前的可见列名内容（字符串或 ReactNode）。",
  "demo.docsB.shPropColumnKey":
    "列标识 K（推荐字符串字面量联合类型），点击时传给 onCycle，并与 sort.key 比较判断是否激活。",
  "demo.docsB.shPropSort":
    "当前 SortState<K>（{ key: K | null; asc: boolean }）。所有列的 SortHeader 传同一个 sort 对象，保证只有一列带琥珀色与箭头。",
  "demo.docsB.shPropOnCycle":
    "按钮点击时以本列 columnKey 调用的回调 (key: K) => void，通常直接接 useSortState 的 cycleSort。",
  "demo.docsB.shBehTriCycle":
    "useSortState 实现可回到自然顺序的三击循环：点击新列得 { key, asc: true }；再点同一升序列得 { key, asc: false }；第三次点击重置为 { key: null, asc: true }（取消排序！）。绝不会强制锁死在排序态。",
  "demo.docsB.shBehAria":
    'SortHeader 内部按钮没有也不该有 aria-sort（aria-sort 只对 <th>/columnheader 有效）。必须由你在包裹的 <th> 上写 aria-sort={sort.key === key ? (sort.asc ? "ascending" : "descending") : "none"}。',
  "demo.docsB.shBehTableLabel":
    "TableColumn.label 类型是 ReactNode，可以把 <SortHeader> 放进 Table 的 label 槽 —— 但 TableColumn 没有 thProps，Table 也不会给 <th> 设置 aria-sort。需要完整 aria-sort 语义时请像 Playground 那样直接用带 aria-sort 的 <th>，或用 TableBase/ProTable。",
  "demo.docsB.shBehOnlyProps":
    "SortHeaderProps 只有上述四个属性 —— 没有 className、size 或 icon 属性。间距与内边距请在父级 <th> 上设置。",
  "demo.docsB.shBehButtonSkin":
    '基于 Button variant="bare"（type="button"）和 inline-flex items-center gap-1 text-control font-medium transition-colors —— 放在 form 内也不会误提交。',
  "demo.docsB.shRelTable": "语义化 Table 表格壳 —— 需要表头带 aria-sort 时配合自定义 <th> 使用。",
  "demo.docsB.shRelProTable": "当手动表头不够用时，内置排序/列管线的完整 ProTable 表格组件。",
  "demo.docsB.shRelPagination": "用于排序后数据集分页窗口控制的 Pagination 分页组件。",
  "demo.docsB.shRelButton": 'SortHeader 内部表头按钮底层的 Button variant="bare" 原子。',
  "demo.docsB.shExCycleTitle": "带完整 aria-sort 的排序循环",
  "demo.docsB.shExCycleWhy":
    "原生 <table> 为每个可排序列设置显式 <th aria-sort>，仅当 sort.key 非空时重排行 —— 连续点击表头三次可回到原始自然顺序。",
  "demo.docsB.shExTwoColTitle": "多列独立切换排序键",
  "demo.docsB.shExTwoColWhy": "初始按名称列升序；点击分类列会直接把 key 切到分类并先升序，再点一次才变降序。",
  "demo.docsB.mtWhen":
    "Meter 是 surface-2 轨道上的比例条（任务进度或静态仪表），RingProgress 是配套的圆形 SVG 进度环，适合紧凑的上下文用量/待办读数。两者都是纯被动比例展示。",
  "demo.docsB.mtVarProgressbar":
    'role="progressbar"（Meter 默认）：朝已知目标推进的任务/流进度。务必传 ariaLabel 给轨道命名。',
  "demo.docsB.mtVarMeter": 'role="meter"：已知范围内静态标量测量值（配额用量、负载、容量），而非正在推进的任务。',
  "demo.docsB.mtVarMinFill":
    "minFill（百分比，默认 0）设定最小可见填充下限 —— 默认 0 画真实的 0%（不画虚假金色细线）；仅在需要最小圆点图样式的图表里传例如 minFill={3}。",
  "demo.docsB.mtVarRing":
    "RingProgress 用 pathLength=100 的 SVG 圆弧绘制（stroke-dashoffset 直接等于百分比偏移），经 rotate(-90) 从 12 点钟方向起笔。",
  "demo.docsB.mtPropValue":
    "当前数值。计算 aria-valuenow 和填充比例前都会被钳制在 [0, max] 内 —— 负值或超出 max 的值绝不会画出小于 0% 或大于 100% 的比例。",
  "demo.docsB.mtPropMax":
    "比例上限分母。当 max <= 0 时 Meter 直接返回 null，连轨道都不渲染（挂载前请自行确保分母有效）。",
  "demo.docsB.mtPropTrack":
    '轨道 <span> 的 Tailwind 类：必须带高度和宽度/flex 类 —— 默认 "h-1.5 w-24"（96px 固定宽）；流体行请传 "h-1.5 w-full" 或 "h-1.5 flex-1"。',
  "demo.docsB.mtPropFill":
    '内部填充 span 的背景 Tailwind 类（默认 "bg-accent-strong"）。请用 bg-accent、bg-ok、bg-warning、bg-danger 等 token 类，而不是裸十六进制色值（字符串按类名合并）。',
  "demo.docsB.mtPropAria":
    "轨道角色的无障碍名称：仅在非空时添加 aria-label。仅在旁边已有文字标签起命名作用时才可省略。",
  "demo.docsB.mtPropMinFill":
    "填充比例下限百分比（除以 100 后参与 ratio = max(minFill / 100, clamped / max) 并封顶 1）。不会改变 aria-valuenow —— ARIA 数值保持真实，只有视觉油漆下限被抬高。",
  "demo.docsB.mtPropRole":
    '"progressbar"（默认，推进中的任务）或 "meter"（静态仪表）。设置在轨道 span 的 role 上，并始终暴露 aria-valuemin={0}、aria-valuemax={max}、aria-valuenow={clamped}。',
  "demo.docsB.mtInheritTrack":
    "MeterProps 没有 className 属性 —— 轨道几何类请通过 trackClassName 传入，填充类通过 fillClassName 传入。",
  "demo.docsB.mtBehScaleX":
    "Meter 填充条在满尺寸 span 上做 transform: scaleX(ratio) 变换，起点 origin-left（RTL 下 rtl:origin-right），过渡 transition-transform dur-base ease-standard —— 纯合成器变换动画，零逐帧布局重排。",
  "demo.docsB.mtBehAriaClamp":
    "Meter 在带角色的 span 上设置 aria-valuenow 为未四舍五入的钳制值，以及 aria-valuemin={0}/aria-valuemax={max}；外层元素是 block overflow-hidden rounded-full bg-surface-2 的 <span>。",
  "demo.docsB.mtBehRingProps":
    'RingProgress 属性：value（必填）、max=100（max<=0 时 safeMax 回退为 1）、size=16（px 宽高属性；className 的 size-* 可覆盖 CSS 尺寸）、strokeWidth=2.5（viewBox 单位；半径 = 11 - strokeWidth/2）、trackClassName="stroke-surface-2"、fillClassName="stroke-accent-strong"、ariaLabel 与 className。',
  "demo.docsB.mtBehRingCap":
    'RingProgress 只在 pct > 0 时使用 strokeLinecap="round"，在精确 0% 时用 "butt"（因此 0% 不会画出一个圆点端头）。填充使用 stroke-* 类（不是 bg-*）并带 transition-[stroke-dashoffset] dur-base。',
  "demo.docsB.mtBehRingA11y":
    'RingProgress 不传 ariaLabel 时只渲染装饰性 <svg aria-hidden="true">；传入 ariaLabel 时用 <span role="progressbar" aria-valuemin={0} aria-valuemax={max} aria-valuenow={Math.round(clamped)} aria-label={ariaLabel}> 包裹（内部 svg 仍 aria-hidden）。RingProgress 的 role 固定为 progressbar（没有 meter 选项）。',
  "demo.docsB.mtRelProgressBar": "固定在视口顶部的 2px 路由/加载细条，而非卡片内嵌比例表。",
  "demo.docsB.mtRelGauge": "带表盘刻度与刻线、面向仪表盘场景的完整图表级 GaugeChart。",
  "demo.docsB.mtRelStatistic": "常与 Meter 或 RingProgress 并排展示的 Statistic 大数字读数（含标签/单位/变化量槽）。",
  "demo.docsB.mtRelSparkline": "当趋势变化比当前比例更重要时使用的 Sparkline 紧凑历史走势线。",
  "demo.docsB.mtExRolesTitle": "静态 meter 与 progressbar 轨道对比",
  "demo.docsB.mtExRolesWhy":
    '同样尺寸的 Meter 分别用于 role="meter"（配额仪表）与 role="progressbar"（同步进度），各自带独立 ariaLabel，minFill 保持默认 0。',
  "demo.docsB.mtExRingTitle": "RingProgress 描边色阶与尺寸",
  "demo.docsB.mtExRingWhy":
    "在 pathLength=100 圆弧上使用 stroke-* 填充类（stroke-accent-strong、stroke-ok、stroke-warning、stroke-danger）—— 独立展示的进度环请传 ariaLabel 获得 progressbar 语义。",
  "demo.docsB.setWhen":
    "SettingParts（SettingsCard、SettingRow、SectionLabel）是偏好设置、知识库和统计面板的共享面板构件 —— 在同一张细线分隔纸卡内排布图标块行与右侧/堆叠控件。",
  "demo.docsB.setVarInline":
    "默认 SettingRow：sm 及以上是左图标/标题说明、右 shrink-0 控件的横向行；sm 以下自动纵向堆叠成 gap-3 的列。",
  "demo.docsB.setVarStacked":
    "stacked：标题行保持横向，children 放到下方 mt-4 sm:ps-14 区块（sm+ 缩进 56px，恰好对齐 40px 图标 + 16px 间距后的标题文字）。",
  "demo.docsB.setVarCardLabel":
    "SettingsCard 负责 divide-y 行分隔线；SectionLabel 是 bg-surface-2 色带行，直接作为 SettingsCard 的子节点与 SettingRow 并列摆放。",
  "demo.docsB.setPropIcon":
    "必填前置图标节点 —— 渲染在 40px 琥珀浅底圆角 IconTile 内（传 size-4 的 lucide 图标并加 aria-hidden）。",
  "demo.docsB.setPropTitle": "主设置名称（ReactNode），以 text-sm font-medium text-ink 渲染。",
  "demo.docsB.setPropDesc": "标题下方的补充说明文字（text-xs leading-relaxed text-ink-3）；仅在为真值时渲染。",
  "demo.docsB.setPropChildren":
    "控件槽（Switch、Select、Segmented 或文本读数）—— 内联行放右侧，堆叠模式放标题下方。只读信息行可省略。",
  "demo.docsB.setPropStacked":
    "为真值时强制把控件放到标签块下方；省略或为假时使用 sm 以下纵向、sm 及以上横向的响应式布局。",
  "demo.docsB.setTypes":
    "同页配套组件的 Props：SettingsCardProps = { children: ReactNode; className?: string }（外层卡片壳）与 SectionLabelProps = { label: string; actions?: ReactNode }（卡内分区色带及右侧槽）。",
  "demo.docsB.setInheritClass":
    "SettingRow 没有 className 属性 —— 宽度与间距请放在外层容器调整，或用 SettingsCard 的 className。SettingsCard 的 className 合并于 CARD_FLAT divide-y 类之后。",
  "demo.docsB.setBehShell":
    "SettingsCard 是 CARD_FLAT（rounded-card border border-line bg-surface，无投影）加 divide-y divide-line overflow-hidden —— 分隔线来自父卡 divide-y 而非每行 border-t，被动容器不带入场动画。",
  "demo.docsB.setBehRowPad":
    "内联 SettingRow 内边距为 px-5 py-5（sm:px-6），带 hover:bg-surface-2/40 悬停过渡和 sm:gap-8 列间距；堆叠变体使用相同的 px/py 节奏并以 mt-4 隔开下方内容。",
  "demo.docsB.setBehLabel":
    "SectionLabel 在 bg-surface-2 色带（px-5 py-2.5 sm:px-6）内渲染 <p> 标签（text-xs font-medium text-ink-3）—— 它是视觉色带 <p> 而非 <h3> 标题，自身不额外画分隔线。",
  "demo.docsB.setMatSummary":
    "SettingParts 是哑光平面纸面构件：CARD_FLAT 底配 divide-line 细线以及暖色 ICON_TILE_SOFT 琥珀浅底图标圆块 —— 在抽屉和设置页里保持安静克制。",
  "demo.docsB.setMatCard":
    "CARD_FLAT = rounded-card border border-line bg-surface —— 适合密集列表和设置分组的免投影平面卡片层。",
  "demo.docsB.setMatTile":
    "ICON_TILE_SOFT = grid shrink-0 place-items-center rounded-full bg-accent-soft text-accent，在 IconTile 中覆写为 rounded-xl 方形圆角与 size-10 尺寸。",
  "demo.docsB.setMatFrag":
    "两个片段均来自 src/styles/fragments.ts 并在 SettingParts.tsx 内组合 —— 直接复用而勿手写设置行皮肤。",
  "demo.docsB.setRelSwitch": "SettingRow 右侧子节点里最常用的布尔开关控件 Switch。",
  "demo.docsB.setRelSegmented": "适合放在堆叠 SettingRow 子节点里的紧凑选项模式选择器 Segmented。",
  "demo.docsB.setRelSelect": "用于内联或堆叠设置行的下拉选择控件 Select。",
  "demo.docsB.setRelSlider": "适合音量/亮度类数值滑动的 Slider 控件。",
  "demo.docsB.setExMixedTitle": "内联行、SectionLabel 与堆叠行组合",
  "demo.docsB.setExMixedWhy":
    "一张 SettingsCard 内含 SectionLabel 色带与三行 SettingRow：两行内联（状态元信息与标签胶囊）加一行堆叠行。",
  "demo.docsB.setExSwitchTitle": "SettingRow 内嵌实时 Switch 开关",
  "demo.docsB.setExSwitchWhy":
    "把 SettingRow 的 children 接成受控 Switch，在同一张分隔设置卡里表达即时生效的布尔偏好。",
  "demo.docsB.pbarWhen":
    "ProgressBar 是视口顶部 2px 琥珀加载细条，用于路由切换、打印/筛选传输和不确定进度过渡 —— 它不是卡片内嵌进度条（卡内比例请用 Meter）。",
  "demo.docsB.pbarVarIndet":
    '省略 value（不确定进度）：role="presentation" aria-hidden，三分之一宽滑块跑 progress 关键帧动画。',
  "demo.docsB.pbarVarDet": '传入 value（0–100）：确定性 role="progressbar"，宽度按百分比钳制并带平滑宽度过渡。',
  "demo.docsB.pbarPropValue":
    "可选 0–100 进度值。以是否传入为准（value !== undefined，包括 value={0}）切换不确定/确定模式。",
  "demo.docsB.pbarInheritClass":
    "className 合并到外层固定轨道 div（h-0.5 bg-surface-2）上 —— 默认高度为 2px，可通过 h-* 覆盖；内部填充 span 没有独立类名属性。",
  "demo.docsB.pbarBehFixed":
    "两种模式都渲染 fixed inset-x-0 top-0 z-70 h-0.5：ProgressBar 是视口级控件而非文档流子元素 —— 它不会在你的卡片/容器里占据任何空间，永远贴在浏览器视口最顶部。层级 z-70 高于 NavBar（z-50）和 Drawer（z-60），低于 popover/菜单（z-90）。",
  "demo.docsB.pbarBehAria":
    '不确定模式对读屏器隐藏（role="presentation"、aria-hidden="true" —— 如有需要请在宿主文案或加载区 aria-busy 上表达忙碌）。确定模式暴露 role="progressbar"，带 aria-valuemin={0}、aria-valuemax={100}、aria-valuenow={Math.round(value)}（整数 ARIA 值，宽度钳制在 0–100%）。',
  "demo.docsB.pbarBehMotion":
    '当 useMotionAllowed() 为 false（prefers-reduced-motion、<html data-motion="off"> 或 MotionProvider 关闭动效）时，不确定模式退化为静态整条实心琥珀条（w-full、无 animate-progress），确定模式去掉 transition-[width] dur-base —— 不动也能看见加载状态。',
  "demo.docsB.pbarMatTokens":
    "轨道与填充分别只用 bg-surface-2 和 bg-accent-strong token 类 —— 这条 2px 功能指示条不用渐变、玻璃模糊或扫光层。",
  "demo.docsB.pbarRelMeter": "用于卡片与行内比例的 Meter 内嵌比例表（区别于视口固定细条）。",
  "demo.docsB.pbarRelSkeleton": "用于首屏内容形状占位、而非全局顶部进度条的 Skeleton 骨架屏。",
  "demo.docsB.pbarRelPingDot": "紧凑运行/流状态行内使用的 PingDot 在线指示灯。",
  "demo.docsB.skWhen":
    "Skeleton 是加载骨架占位条（来自 tokens/skeleton.css 的 .zjs-skeleton CSS 原语），用于在异步文本、卡片或列表到达前占住内容几何尺寸。它的职责就是精确预留布局空间。",
  "demo.docsB.skVarClass":
    "className 设定占位几何 —— 默认 block h-4 w-full（1rem 高满宽横条），cn() 会把你的 h-*/w-*/rounded-* 覆盖合并在后（例如 h-5 w-2/3 或 size-10 rounded-full）。",
  "demo.docsB.skVarChildren":
    'children 透传进内部 <span>（实心占位条通常不需要）—— 内部所有内容都处于 aria-hidden="true" 装饰节点之内。',
  "demo.docsB.skInheritClass":
    "SkeletonProps 只有 className 和 children 两个属性 —— 没有 width、height、radius、variant 或 animated 参数（几何全部用 Tailwind 类表达）。",
  "demo.docsB.skBehAria":
    'Skeleton 始终渲染 <span aria-hidden="true" className={cn("zjs-skeleton block h-4 w-full", className)}>。不要去掉 aria-hidden；请在父级区域用 aria-busy="true" 表达忙碌，并在骨架外用真实文本 live region 播报状态。',
  "demo.docsB.skBehCss":
    "视觉皮肤来自 skeleton.css 里的 .zjs-skeleton（随 @hezhijie0327/zjdesign/tokens 一起引入），包含 ::after zjs-skeleton-sweep 扫光动画 —— 它不是 fragments.ts 里的片段。不引入 tokens 样式表时 .zjs-skeleton 没有扫光绘制。",
  "demo.docsB.skBehMotion":
    "扫光强度与动画遵循家族降级与 MotionProvider 开关（通过 --skeleton-sweep-alpha 控制）：降级档停止扫光但保留静态哑光骨架底面，加载几何绝不消失。",
  "demo.docsB.skBehBench":
    "上方 Playground 初始 loading=true，1800ms 定时器到点后自动切为完成态内容并卸载本页所有 .zjs-skeleton —— 点击 Replay 可重新播放。真实宿主应在数据到达后替换骨架，并让骨架轨道尺寸与最终内容对齐以避免 CLS。",
  "demo.docsB.skRelSpinner":
    "来自 atoms 骨架与加载页的 Spinner 小圆环（行内短等待）与 Skeleton 块（内容形状占位）搭配说明。",
  "demo.docsB.skRelProgressBar": "用于页面级导航等待的视口顶部琥珀加载细条。",
  "demo.docsB.skRelStatistic": "加载完成后呈现的 Statistic 数值读数 —— 骨架占位应对齐它的几何尺寸。",
  "demo.docsB.ufWhen":
    "UsageFooter 是家族统一的结算运行尾行：左侧柔和模型胶囊，中间隐藏滚动条的等宽图标指标簇，外加可选的守卫截停提示与固定在右端的结局印章。",
  "demo.docsB.ufVarModel":
    'model={{ name, title?, icon? }}：渲染 max-w-56 的中性柔和 Badge 胶囊，默认图标为 BrainCircuit，名称带 dir="auto" 与 truncate。',
  "demo.docsB.ufVarSegments":
    "segments：指标簇（图标 + 已格式化数值），各自用 seg.title ?? seg.label 包一层 Tooltip —— 数值直接显示在行内，解释放提示气泡。",
  "demo.docsB.ufVarHalt":
    "halt={{ label, detail?, icon? }}：warning 色的守卫提示（默认 Flag 图标）；完整句子 detail 放进 Tooltip，守卫说明绝不会把元信息行撑宽。",
  "demo.docsB.ufVarOutcome":
    "outcome={{ tone, text, icon? }}：尾部 shrink-0 固定印章（ok/warn/danger/neutral）—— 每种结束状态都有可见结局，截断与拒答绝不会被静默吞掉。",
  "demo.docsB.ufPropModel":
    "模型信息 { name: string; title?: string; icon?: ReactNode } | null。仅当 model?.name 非空时渲染胶囊；model 为 null 或省略则不显示胶囊。",
  "demo.docsB.ufPropSegments":
    "UsageSegment[]（{ key?, icon?, title?, label?, value? }），按数组顺序渲染在同一个横向滚动器内。value 需预先格式化（token 数建议用 formatTokens）。",
  "demo.docsB.ufPropHalt":
    "{ label: string; detail?: string; icon?: ReactNode } | null —— 仅当 halt.detail 为真值且不等于 halt.label（halt.detail !== halt.label）时才挂 Tooltip。",
  "demo.docsB.ufPropOutcome":
    'UsageOutcome { tone: "ok" | "warn" | "danger" | "neutral"; text: string; icon?: ReactNode } | null —— 固定在横向滚动器之外的最右端。',
  "demo.docsB.ufInheritClass":
    "className 合并到外层 zjs-print-hide 行容器 div 上。放在 flex 父容器里时请保持 full-width 与 min-w-0，使内部滚动器能正常收缩。",
  "demo.docsB.ufBehScoller":
    "整体是一条 flex-nowrap 单行：左侧指标簇为 flex min-w-0 flex-1 basis-0 flex-nowrap overflow-x-auto whitespace-nowrap 并带 SCROLLBAR_NONE（隐藏滚动条但保留触屏横滑，320px 窄屏不换行也不溢出），右侧 outcome 在滚动器外 shrink-0 固定，永不被滚走。",
  "demo.docsB.ufBehTones":
    "outcome.tone 只映射文字颜色：ok → text-ok、warn → text-warning、danger → text-danger、neutral → text-ink-3。文字标签始终与可选图标一起显示，颜色从来不是唯一信号。",
  "demo.docsB.ufBehFormat":
    'formatTokens(count)：>= 1,000,000 返回 round1(count / 1e6) + "M"；>= 1,000 返回 round1(count / 1e3) + "k"；其余返回 String(count)。round1 最多保留 1 位小数（Math.round(v*10)/10），所以 1,000,000 格式化为 "1M"，128,400 格式化为 "128.4k"。',
  "demo.docsB.ufBehAdapter":
    'buildTokenUsageView(input, t) 是纯映射函数，返回 Pick<UsageFooterProps, "model" | "segments" | "outcome">：按内置 i18n 标签（传入 useZjT() 或 translateZj(locale)）组装 输入/输出/速度(tok/s)/成本/缓存/推理/extraMetrics 指标段，缓存命中率优先取 cacheHitPercent 否则由 cachedTokens/inputTokens 计算，并把 status done/interrupted/error 映射为结局色调，支持 formatTokens 与 labels 覆盖。',
  "demo.docsB.ufMatSummary":
    "UsageFooter 是运行表面上安静的元信息控件：模型用中性柔和 Badge，token 数字用等宽 tabular 数字，悬停解释用玻璃 Tooltip 气泡，warning/danger 墨色只留给守卫与结局色调。",
  "demo.docsB.ufMatScroll":
    "SCROLLBAR_NONE 为左侧指标簇施加 [scrollbar-width:none] 和 webkit 滚动条隐藏，让单行细条不露出滚动条外观但仍可横向滚动。",
  "demo.docsB.ufMatBadge":
    '模型胶囊使用 Badge tone="neutral" variant="soft"（bg-surface-2 text-ink-2）—— 元信息绝不用醒目的金色印泥。',
  "demo.docsB.ufMatFrag":
    "SCROLLBAR_NONE 由 UsageFooter.tsx 从 fragments.ts 导入；Badge 与 Tooltip 分别组合自规范原子与元素组件。",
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
    "Text 是组件与行内文案的排版原子，基于 token 驱动的字轨、字号阶梯和墨色语义。用来替代手写 font-size/color 类名组合。",
  "demo.docsB.txtVarSerif": 'font="serif" 配合 lg 及以上 size：适合引言、卡片副标题与展示行的编辑部衬线声线。',
  "demo.docsB.txtVarSans":
    'font="sans"（默认）：UI 正文 —— 常用 size="sm"（默认）或 "base" 搭配 tone="ink" / "ink-2"。',
  "demo.docsB.txtVarMono":
    'font="mono" 搭配 tone="ink-3" 与 size="xs"：12px 信息字号下限的机器元信息行（日期、计数、token 读数）。',
  "demo.docsB.txtVarTone":
    "tone 只承载语义墨色（ink/ink-2/ink-3、accent/accent-hover、danger/warning/ok）—— 绝不使用裸十六进制色值。",
  "demo.docsB.txtPropChildren": "文本内容节点（必填 ReactNode），原样渲染在所选标签内部。",
  "demo.docsB.txtPropSize":
    "TextSize 字号阶梯档位。源码注释把 xs（12px）标为家族信息字号下限（尽管阶梯里还有 micro/chip 档）。",
  "demo.docsB.txtPropTone": 'TextTone 语义墨色（默认 "ink"）。accent 色适合强调/纸面链接，不适合大段正文。',
  "demo.docsB.txtPropWeight":
    '400/500/600/700 字重阶梯（"normal" | "medium" | "semibold" | "bold"）。省略（undefined）时继承父级字重。',
  "demo.docsB.txtPropFont": '字体轨道："sans"（UI，默认）、"serif"（编辑部衬线）或 "mono"（元信息与代码）。',
  "demo.docsB.txtPropItalic":
    "斜体强调（默认 false）：拉丁文字使用真斜体字形，同时家族 CSS 的 font-synthesis: weight 避免中文伪斜体倾斜。",
  "demo.docsB.txtPropAs":
    '渲染标签："span"（默认，行内）、"p"（段落块）或 "div"（块级盒）。不会渲染标题标签（标题请用 SectionHeading）。',
  "demo.docsB.txtInheritClass":
    "className 合并到所选标签的尺寸/颜色/字重/字体类之后，便于叠加调用方的布局与间距工具类。",
  "demo.docsB.txtRelIcon": "用于在 Text 标签旁搭配等尺寸图标的 Icon 包装原子。",
  "demo.docsB.txtRelStatistic": "带标签/单位/变化量组合的 Statistic 数值读数（区别于普通文字段落）。",
  "demo.docsB.txtRelSectionHeading": "当文字是章节标题而非正文时使用的语义化 SectionHeading。",
  "demo.docsB.txtRelProse": "用于构建期 HTML 长文阅读的 Prose 完整文章排版表面。",
  "demo.docsB.txtExTitle": "四条家族排版声线示例",
  "demo.docsB.txtExWhy": "在同一组默认语义墨色上展示衬线编辑部声线、无衬线正文、等宽元信息与琥珀强调文字。",
  "demo.docsB.icnWhen":
    "Icon 把一个图形（通常是 lucide <svg>）包进固定正方形尺寸盒，并明确区分装饰性与带标签两种无障碍语义。若图标本身需要可点击，请用 IconButton。",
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
  "demo.docsB.icnInheritClass":
    "className 合并到正方形外层 <span> 的 inline-flex shrink-0 items-center justify-center [&>svg]:size-full 与尺寸类之后。",
  "demo.docsB.icnBehSquare":
    "外层类包含 [&>svg]:size-full 与 shrink-0：lucide 默认 24px 的 <svg> 在 flex 行里绝不会被挤扁成非正方形。",
  "demo.docsB.icnBehInnerAria":
    'Icon 不修改内部子元素的 props —— 传 label 时建议仍给 lucide 子图标加 aria-hidden="true"，避免读屏器重复播报。',
  "demo.docsB.icnRelIconButton": "当图形需要触发操作（可点击按钮）时使用的 IconButton。",
  "demo.docsB.icnRelServiceIcon": "展示第三方服务品牌图标而非通用 UI 图形时使用的 ServiceIcon。",
  "demo.docsB.icnRelTypography": "与装饰性 Icon 并排搭配的 Text 文本原子。",
  "demo.docsB.icnExTitle": "带标签与装饰性图标尺寸",
  "demo.docsB.icnExWhy": '独立状态图标使用 label 获得 role="img"，旁边一排由相邻文字说明的装饰图标使用不同 size 档位。',
  "demo.docsB.secWhen":
    "本页组合三个区块构件：SectionHeading（rule/plain 两种章节标题）、EmptyState（空数据卡片或裸通知）与 Typewriter（逐字显现行）。下方 API 表列出 SectionHeading 属性，其余两者的契约在 types 与 behavior 中说明。",
  "demo.docsB.secVarRule":
    'variant="rule"（默认）：等宽 META 序号 + 粗衬线标题 + 通到右缘的 flex-1 bg-line 细线 + 可选 META 右侧提示。',
  "demo.docsB.secVarPlain":
    'variant="plain"：ZJBlog 列表页标题块 —— 琥珀色等宽 eyebrow、衬线标题、sm 以下隐藏的 en 眉标、description 与右侧 hint/actions。',
  "demo.docsB.secVarLevels":
    "level 2（默认）是章节标题；level 1 用页级标题字号与 700 字重 —— 可用 as 独立覆盖 HTML 标签同时保留 level 的视觉样式。",
  "demo.docsB.secPropTitle":
    "标题内容节点（必填 ReactNode）。SectionHeading 始终渲染它（需要可选不渲染标题时请看 EmptyState）。",
  "demo.docsB.secPropLevel": "视觉与默认语义级别：2（默认 h2）或 1（h1）。同时决定两种变体的字号与字重。",
  "demo.docsB.secPropAs":
    '显式标签覆盖 "h1" | "h2" | "h3" | "p"：默认 level=1 时取 h1，否则 h2（as="p" 可渲染非标题的装饰性文字）。',
  "demo.docsB.secPropVariant": '"rule"（默认细线通边的展示节奏）或 "plain"（列表页标题块）。决定哪些插槽真正被渲染。',
  "demo.docsB.secPropEyebrow":
    "标题前的小等宽序号/眉标 —— rule 变体用 META 样式，plain 变体用 font-mono text-sm font-medium text-accent 琥珀色。",
  "demo.docsB.secPropEn": "标题后方的小号英文等宽眉标，使用 EYEBROW 类且在 sm 以下隐藏（传空或省略即不显示）。",
  "demo.docsB.secPropHint": "右侧暗色 META 元信息节点（计数或读数）—— rule 中位于细线之后，plain 中位于 actions 旁边。",
  "demo.docsB.secPropDesc":
    '标题下方的暗色说明行（mt-1 max-w-2xl text-sm text-ink-2）—— 仅在 variant="plain" 中渲染；rule 变体会忽略 description。',
  "demo.docsB.secPropActions":
    '尾部按钮/胶囊插槽 —— 仅在 variant="plain" 中与 hint 一起显示在右侧（rule 变体不渲染 actions）。',
  "demo.docsB.secPropId": "放在 Heading 标签上的 DOM id（适合 aria-labelledby 或锚点跳转目标）。",
  "demo.docsB.secInheritClass":
    "className 落点随变体不同：rule 变体合并到 <Heading> 本身（自带 mb-5 scroll-mt-20 mt-[var(--section-gap)]），plain 变体则合并到外层包裹 <div>（mb-10 flex flex-wrap items-end justify-between gap-4）。",
  "demo.docsB.secBehEmptyProps":
    'EmptyState 属性：icon?（ReactNode —— 元素/svg 会被克隆为 size-7，放进 56px size-14 ICON_TILE_SOFT 圆盘并 aria-hidden）、eyebrow?、title?（为假值时连标题标签都不渲染，绝不留空标题！）、line?、children?（补充正文，不要放动作按钮）、action?（唯一的居中动作槽）、hint?、heading?（默认 "h2"，整页唯一标题时用 "h1"）、id?、progress?、bare?（默认 false）、className?。',
  "demo.docsB.secBehEmptyProgress":
    "EmptyState 外壳与进度：默认用 CARD mx-auto max-w-lg px-6 py-10 text-center 包裹；bare=true 去掉外壳只留 text-center 普通 div 供已有卡片外框的宿主使用（如 NotFound）。progress 在 total > 0 时渲染 label + Meter（max=total、value=done、h-1 w-full），在 total <= 0 时渲染静态 0 值 progressbar 轨道；取消按钮只有在同时提供 progress.cancelLabel 和 progress.onCancel 时才渲染。",
  "demo.docsB.secBehTypewriter":
    'Typewriter({ text, interval = 60, className })：渲染 <p className={cn("zj-typewriter", className)}>。每个字符从第一帧就挂载进 DOM，未显示字符包在 visibility: hidden 的内层 span 中 —— text-wrap: balance 的换行位置从初始即锁定，打字过程中绝不重排跳动。data-next="" 在 behaviors.css 中标记琥珀光标位置。动效被禁用时立即显示全部字符，无光标也无定时器。',
  "demo.docsB.secMatSummary":
    "SectionHeading 与 EmptyState 组合哑光纸面卡片、bg-line 细线、等宽 META/EYEBROW 眉标和柔和琥珀图标圆盘 —— 典型纸墨章节构件，不用玻璃材质。",
  "demo.docsB.secMatEyebrow":
    "EYEBROW = font-mono text-xs uppercase tracking-[0.2em] text-ink-3 —— SectionHeading 英文眉标与 EmptyState 眉标的宽字距等宽标签。",
  "demo.docsB.secMatMeta":
    "META = font-mono text-xs text-ink-3 —— rule 变体的序号/hint 与 plain 变体 hint 的字体样式。",
  "demo.docsB.secMatCard":
    "CARD = rounded-card border border-line bg-surface paper-optics shadow-card —— EmptyState 在 bare=false 时的默认卡片外壳。",
  "demo.docsB.secMatTile":
    "ICON_TILE_SOFT = 柔和琥珀圆盘底（bg-accent-soft text-accent），用于 EmptyState 的 56px 图标圆盘。",
  "demo.docsB.secMatFrag":
    "EYEBROW 和 META 由 SectionHeading.tsx 使用；CARD 和 ICON_TILE_SOFT 由 EmptyState.tsx 导入 —— 四个均为真实导出片段。",
  "demo.docsB.secRelSectionOutline": "用于文档目录大纲的 Reader & TOC 阅读布局（区别于区块标题外观）。",
  "demo.docsB.secRelNotFound": '在 PAPER_CARD 内使用 bare EmptyState 且 heading="h1" 搭建的 404 页面组合 NotFound。',
  "demo.docsB.secRelDetailHeader": "带封面/操作/元信息/标签插槽与页面 h1 的完整详情页头部 DetailHeader。",
  "demo.docsB.secExPlainTitle": "带眉标、右侧提示与 as 覆盖的 plain 标题",
  "demo.docsB.secExPlainWhy":
    'level={2} 配合 as="h3" 保留 2xl 衬线视觉样式但输出 h3 标签；hint 与 description 在 plain 变体中正常渲染。',
  "demo.docsB.secExRuleTitle": "默认 rule 细线通边标题",
  "demo.docsB.secExRuleWhy":
    '默认 variant="rule" 输出带 META 序号、text-xl 衬线标题与 flex-1 bg-line 细线的 h2 弹性行 —— 在此变体中传 description/actions 会被忽略。',
  "demo.docsB.pcWhen":
    "ProjectCard 是 ZJBlog 精选作品卡片：外层一个完整包裹链接内嵌平直 PAPER_CARD（0° 倾斜、无胶带），组合比例封面、序号/域名元信息、衬线标题与截断描述。",
  "demo.docsB.pcVarPhi":
    'mediaAspect="phi"（默认）：封面盒使用 aspect-phi（var(--aspect-phi) = 1.618:1）—— 标准 φ 比例项目封面。',
  "demo.docsB.pcVarWide":
    'mediaAspect="wide"：封面盒使用 aspect-[21/9] 横幅 —— 在紧凑网格中替代深层 [&_.aspect-phi] 覆盖的规范方式。',
  "demo.docsB.pcVarCompact":
    "compact：更紧凑的内边距（px-2 pt-3 pb-2）、text-base 标题、text-xs 描述和 text-4xl 封面首字母（默认是 text-sm/text-5xl）。",
  "demo.docsB.pcVarCover":
    "传入 image 时渲染带加载兜底的 Image 原子（cover 裁切，640×396）；省略 image 时渲染带大首字母与 shortName 的品牌纸面封面。",
  "demo.docsB.pcPropTitle":
    '卡片标题字符串（必填）。同时决定封面简称 shortName（" - " 或 " — " 分隔符之前的部分）与品牌封面首字母。',
  "demo.docsB.pcPropLink": "传给外层包裹链接（linkComponent ?? BareLink）的跳转 href。",
  "demo.docsB.pcPropIndex":
    '从 0 开始的卡片序号（必填数值）：在等宽元信息行中格式化为 String(index + 1).padStart(2, "0")（index 为 0 显示 "01"）。',
  "demo.docsB.pcPropMediaAspect": '"phi"（默认 aspect-phi 1.618:1）或 "wide"（aspect-[21/9] 21:9 横幅）。',
  "demo.docsB.pcPropHeading": '卡片标题标签："h2"（列表页默认）或 "h3"（放在 h2 区块内时）。',
  "demo.docsB.pcPropCompact": "紧凑皮肤开关（默认 false），收紧封面字号、内边距以及标题/描述字号。",
  "demo.docsB.pcPropShowDate": "是否在描述下方打印日期行 —— 仅当 showDate && date 同时成立时渲染（默认 true）。",
  "demo.docsB.pcPropDescription":
    "可选摘要文本，用 line-clamp-2 截断为最多两行，外层套 flex-1 容器 div 避免 flex 块化使 -webkit-box 截断失效。",
  "demo.docsB.pcPropImage":
    '可选封面图地址，传给 Image 原子并配 size-full/fallbackClassName="size-full"，使加载失败时封面几何尺寸不变。',
  "demo.docsB.pcPropDomain": "可选域名标签，显示在元信息行竖向 Divider 之后（长域名自动省略号截断）。",
  "demo.docsB.pcPropDate": "可选日期字符串，显示在描述下方（受 showDate 控制）。纯文本原样渲染，组件不做日期格式化。",
  "demo.docsB.pcPropLinkComponent":
    "内部路由的 SPA 链接组件，默认 BareLink。接收 className（group group-lift block h-full rounded-card）与 href。",
  "demo.docsB.pcInheritClass":
    "className 合并到外层 Link（<a>）元素上（而不是内部 <article>）—— 适合控制网格项对齐；纸面卡片壳在内层 PAPER_CARD article 上。",
  "demo.docsB.pcBehIconMap":
    "图标边界自动区分：link 匹配 /^https?:\\/\\//i 时渲染 lucide ExternalLink（第三方外部 URL），否则渲染 ArrowUpRight（家族内部跳转）—— 不要手工覆盖成相反方向的图标。",
  "demo.docsB.pcBehLift":
    "外层 Link 带 group group-lift，内层 article 带 group-lift-face：纸面抬起 + shadow-pop 只在精细指针悬停时触发（不会在 focus-within、触屏或减弱动效下卡住），内层卡片是无胶带的 0° PAPER_CARD。",
  "demo.docsB.pcBehConcentric":
    "同心圆角封面：article 内边距为 p-2（8px），封面盒圆角为 rounded-[calc(var(--radius-card)-0.5rem)]，使内圆角 + 内缩等于外卡片圆角（17 - 8 = 9px）。",
  "demo.docsB.pcBehCoverText":
    "无图品牌封面取 shortName = title.split(/\\s+[-—]\\s+/)[0]，上方绘制大号衬线琥珀色 shortName.charAt(0) 首字母，下方配宽字距等宽 shortName 文本。",
  "demo.docsB.pcMatSummary":
    "ProjectCard 是纯纸面内容卡：平直棉纸 PAPER_CARD 哑光光学与接触阴影、悬停抬起 shadow-pop，衬线 CARD_TITLE 标题声线与等宽 META 元信息。",
  "demo.docsB.pcMatCard": "PAPER_CARD = rounded-card bg-paper paper-optics shadow-card —— 阅读/展示卡片的棉纸纸基。",
  "demo.docsB.pcMatTitle":
    "CARD_TITLE 衬线标题样式（随 compact 调小字号，并带 group-hover:text-accent 链接悬停强调）。",
  "demo.docsB.pcMatMeta": "补零序号 + 域名行以及可选日期行的 META 等宽字体样式。",
  "demo.docsB.pcMatFrag": "这三个片段都由 ProjectCard.tsx 直接导入 —— 内容卡片绝不要用玻璃替换 paper-optics。",
  "demo.docsB.pcRelProfile": "用于人物与组织身份的 ProfileCard 名片（区别于项目卡片）。",
  "demo.docsB.pcRelScenesProfile": "带更丰富结构化字段的实体资料场景卡。",
  "demo.docsB.pcRelDetailHeader": "点击 ProjectCard 后进入的详情页头部区块 DetailHeader。",
  "demo.docsB.pcRelPostList": "适合以文字为主的条目纵向细线列表 PostList（区别于封面卡片网格）。",
  "demo.docsB.pcExWideCompactTitle": "21:9 宽幅紧凑封面配 h3 标题卡片",
  "demo.docsB.pcExWideCompactWhy":
    'mediaAspect="wide" + compact 且不传 image 时，封面在 21:9 横幅上绘制品牌首字母，标题在 h2 区块下保持 h3 语义层级。',
  "demo.docsB.tabsWhen":
    "Tabs 在同一表面内切换平级面板或过滤视图。三种皮肤都跑在同一套 APG tablist 实现（经 TabButton）上；若只是原地过滤而不对应 tabpanel 语义，请考虑 Segmented 或 ToggleGroup。",
  "demo.docsB.tabsVarUnderline":
    "underline（默认）：裸 TabButton 行（px-4 py-2 text-control）配琥珀色下划线指示条 —— ZJSearch 结果页标签语言。",
  "demo.docsB.tabsVarPill":
    "pill：rounded-full 描边胶囊 —— 激活项是实心琥珀金（border-accent-strong bg-accent-strong font-medium text-accent-contrast），未激活项为 border-line。",
  "demo.docsB.tabsVarTouch":
    "touch：外层包 TABLIST 壳（rounded-2xl border bg-surface p-2），内部是 SEGMENT_TOUCH 单元，在窄屏下整格换行而不重叠。",
  "demo.docsB.tabsVarStandalone":
    '单独使用 TabButton（不传 role="tab"）时渲染为 aria-pressed 切换按钮（过滤胶囊），而不是 role="tab"。',
  "demo.docsB.tabsPropTabs":
    "标签描述数组 { id: Id; label: ReactNode; icon?: TabIcon; title?: string; badge?: ReactNode; key?: string; controls?: string }（泛型 Id extends string）。",
  "demo.docsB.tabsPropSelected":
    "当前选中的标签 id（受控）。若 selected 不匹配任何 tab.id，则首个标签获得漫游 tabIndex=0 兜底。",
  "demo.docsB.tabsPropOnSelect":
    "回调 (id: Id, event: MouseEvent | KeyboardEvent) => void，在鼠标点击以及方向键/Home/End 键盘移动时都会触发（自动激活）。",
  "demo.docsB.tabsPropVariant": '在同一套 APG 行为内核上的皮肤选择："underline" | "pill" | "touch"。',
  "demo.docsB.tabsPropIdPrefix": '把每个标签按钮的 id 设为 idPrefix + "-" + tab.id，供对应面板设置 aria-labelledby。',
  "demo.docsB.tabsPropAriaLabel":
    '放在 role="tablist" 容器 div 上的 aria-label（Tabs 本身就是 tablist 行）。务必传入 ariaLabel 以便读屏器定位。',
  "demo.docsB.tabsInheritClass":
    "className 合并到 tablist 外壳上：underline 是 flex shrink-0 items-center，pill 是 flex shrink-0 items-center gap-2，touch 是 TABLIST —— 默认都不自带 overflow-x-auto。",
  "demo.docsB.tabsBehKeyboard":
    "三种变体共用一套 APG 键盘处理：ArrowRight/ArrowDown 循环到下一项，ArrowLeft/ArrowUp 循环到上一项，Home 跳首项、End 跳末项 —— 每次移动都会调用 onSelect(nextId, event)、preventDefault() 并聚焦目标标签（自动激活 + 漫游 tabindex）。",
  "demo.docsB.tabsBehAria":
    '在 Tabs 内，TabButton 拿到 role="tab" 因此设置 aria-selected（且不设置 aria-pressed）和 tabIndex={0|-1}；单独使用 TabButton（role 未定义）则不设 aria-selected 而设置 aria-pressed={selected} —— 同一个按钮原语按场景输出正确 ARIA。',
  "demo.docsB.tabsBehIcon":
    'TabIcon = ComponentType<{ className?: string }> | ReactNode。Tabs.tsx 计算 iconClass = variant === "pill" ? "size-4 shrink-0" : "size-3.5 shrink-0"，并传入 iconClassName = variant === "underline" ? undefined : iconClass：pill 图标拿到 "size-4 shrink-0"，touch 图标拿到 "size-3.5 shrink-0"，underline 传 undefined 从而回退到 TabButton 默认参数（"mt-[3px] size-3.5 shrink-0"）。组件型图标直接渲染 <Icon className={iconClassName} />；非组件的 ReactNode 图标渲染在 <span aria-hidden="true" className={cn("inline-flex shrink-0 items-center justify-center", iconClassName)}> 内 —— 外层 span 承担尺寸布局盒，内部自定义图标自身类不被覆盖。',
  "demo.docsB.tabsBehControls":
    'tab.controls 透传为标签按钮的 aria-controls；tab.badge 在所有变体中都渲染在文字后（计数或状态点）。配合 idPrefix 与宿主渲染的 <div role="tabpanel" id={tab.controls} aria-labelledby={idPrefix + "-" + tab.id}> 面板使用 —— Tabs 不负责渲染面板。',
  "demo.docsB.tabsBehReveal":
    "当选中项或 tabs.length 变化时，Tabs 向上查找计算样式 overflowX 为 auto|scroll 且 scrollWidth > clientWidth 的最近祖先（或自身），调用 scroller.scrollBy({ left }) 把选中标签滚入横向可视区 —— 只横向滚动、绝不动纵向页面滚动，并尊重 motionAllowed（smooth 或 instant）。",
  "demo.docsB.tabsBehTabButton":
    'TabButton 除 Tabs 外单独使用的属性：icon、label（必填）、selected=false、badge、indicator=true、iconClassName="mt-[3px] size-3.5 shrink-0"，外加原生 ButtonHTMLAttributes（不含 children，文字请传 label）。指示条是绝对定位 inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-accent-strong，通过 opacity 100/0 切换显隐。',
  "demo.docsB.tabsMatSummary":
    "Tabs 在纸面上有三种材质语域：纸面上的细线琥珀下划线、实心琥珀金胶囊印章，以及 surface 底托 TABLIST 里的金色分段单元。",
  "demo.docsB.tabsMatTablist":
    "TABLIST = flex flex-wrap gap-1.5 rounded-2xl border border-line bg-surface p-2 —— touch 变体的整格换行底托。",
  "demo.docsB.tabsMatTouch": "SEGMENT_TOUCH 单元基础几何（按内容基准伸展的单元格），配合 ACTIVE / IDLE 状态皮肤。",
  "demo.docsB.tabsMatActive":
    "SEGMENT_TOUCH_ACTIVE：bg-accent-strong font-medium text-accent-contrast —— 选中分段上的实心琥珀印泥填充。",
  "demo.docsB.tabsMatIdle":
    "SEGMENT_TOUCH_IDLE：text-ink-2 hover:bg-surface-2 hover:text-ink —— 底托内安静的哑光未选中单元。",
  "demo.docsB.tabsMatFrag":
    "这四个片段均由 Tabs.tsx 导入且只用于 touch 变体；underline 和 pill 通过覆盖 TabButton 类名组合。",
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
  "demo.docsB.pnWhen": "PostNav 在文章详情页底部渲染上一篇/下一篇相邻文章卡片，让读者在一个分区内顺序阅读。",
  "demo.docsB.pnVarPair": "prev 与 next 都提供：sm 及以上为两列网格（sm 以下单列）—— prev 左对齐，next 右对齐。",
  "demo.docsB.pnVarBoundary":
    "只给 prev 或只给 next（首篇/末篇边界）：缺 prev 时第 1 列留一个空 <span />，使 next 仍在第 2 列靠右；缺 next 时第 2 列自然留空。",
  "demo.docsB.pnVarHrefs":
    "hrefFor 覆盖对比默认 前缀 + slug + 尾斜杠：提供 hrefFor 时优先使用完整构建结果，否则默认在 slug 后自动追加尾部斜杠。",
  "demo.docsB.pnPropPrev":
    "上一篇相邻文章 { slug: string; title: string } —— 由宿主查询计算，PostNav 自身不推断相邻关系。",
  "demo.docsB.pnPropNext": "下一篇相邻文章 { slug: string; title: string }，系列末尾可省略。",
  "demo.docsB.pnPropHrefBase":
    '省略 hrefFor 时拼在 slug 前的前缀路径 —— 默认拼接为 hrefBase + slug + "/"，若希望路径分段请确保 hrefBase 以 "/" 结尾。',
  "demo.docsB.pnPropHrefFor":
    "可选完整链接构建函数 (item: PostNavLinkItem) => string —— 覆盖默认前缀拼接，适合哈希路由或带参数 URL。",
  "demo.docsB.pnPropLink": "宿主 SPA 链接组件（LinkComponent），默认 BareLink；接收 href 与卡片 className。",
  "demo.docsB.pnPropLabels":
    '可选覆盖 { nav?: string; prev?: string; next?: string } —— 默认取内置目录 t("post.nav")、t("post.prev")、t("post.next")。',
  "demo.docsB.pnInheritClass":
    'className 合并到外层 <nav> 上（默认类为 "print-hide mt-12 grid grid-cols-1 gap-3 border-t border-line pt-8 sm:grid-cols-2"）—— 间距紧凑时可用 mt-4 等覆盖 mt-12。',
  "demo.docsB.pnBehNull": "当 prev 与 next 都未提供时返回 null —— 边界空态不会输出任何 DOM 或空的导航地标。",
  "demo.docsB.pnBehLabels":
    "prev 卡片眉行是 META 样式的 ArrowLeft + L.prev（左对齐）；next 卡片眉行是 L.next + ArrowRight 并给链接加 text-end 使标题与箭头右对齐。",
  "demo.docsB.pnBehPrint": "始终带 print-hide 以及 mt-12 border-t pt-8 —— 相邻文章导航属于交互控件，打印时自动隐藏。",
  "demo.docsB.pnMatSummary":
    "PostNav 链接是带悬停抬起效果的纸面内容卡（CARD_HOVER_LIFT），悬停描边偏向琥珀色，眉行文字使用等宽 META。",
  "demo.docsB.pnMatLift":
    "CARD_HOVER_LIFT = CARD + transition-shadow dur-base hover:shadow-pop 加 card-lift 纸面抬起行为，本组件内再组合 p-4 hover:border-accent。",
  "demo.docsB.pnMatMeta": "META 样式用于每张卡片截断标题上方的 prev/next 方向眉行。",
  "demo.docsB.pnMatFrag": "CARD_HOVER_LIFT 与 META 由 PostNav.tsx 从 fragments.ts 导入。",
  "demo.docsB.pnRelBreadcrumb": "位于文章顶部、向上返回层级结构的面包屑路径（区别于平级相邻文章）。",
  "demo.docsB.pnRelPostList": "计算 PostNav 前后相邻项所依据的完整文章列表 PostList。",
  "demo.docsB.pnRelBareLink": "省略 linkComponent 时 PostNav 链接默认使用的 BareLink 纯锚点组件。",
  "demo.docsB.pnExTitle": "自定义链接的相邻文章对",
  "demo.docsB.pnExWhy":
    "通过 hrefFor 生成哈希安全地址，并用拦截演示点击的 linkComponent 保证点击示例不会跳出当前页面。",
  "demo.docsB.agWhen":
    '本页记录 SearchBox 的 variant="field" 且 singleLine={false} 形态 —— 自 AutoGrowTextarea 退役后家族统一的多行自动增长纯文本输入方案。所有文本/搜索/聊天/行内编辑都跑在同一套 TipTap 输入引擎上。',
  "demo.docsB.agVarField":
    'variant="field"：基于 INPUT field-optics 圆角字段外壳的通用 TipTap 文本框 —— 不带 role="searchbox"、不带 <form role="search">，也不默认画放大镜图标。',
  "demo.docsB.agVarGrow":
    "field 上传 singleLine={false}：外壳从 min-h-10 items-center 变为 min-h-16 items-start，随内容自动增高到 maxHeight 后内部滚动。",
  "demo.docsB.agVarPlain":
    'variant="field" 上 format 默认为 "text"：字面 *、#、< 保持纯文本，绝不会被 markdown 转义或按 HTML 解析。',
  "demo.docsB.agVarVsCapsule":
    '对比 variant="capsule"（<form role="search"> 内 h-12 搜索胶囊，带放大镜、清除按钮和金色提交圆钮）与 variant="field"（通用输入外壳）。',
  "demo.docsB.agPropValue": "受控文本值（必填 string）。配合 onChange 更新宿主 state —— 没有 defaultValue 属性。",
  "demo.docsB.agPropOnChange":
    '每次编辑器内容更新时触发的回调 (value: string) => void，回传序列化文本（field format="text" 时为纯文本）。',
  "demo.docsB.agPropVariant":
    '"capsule"（默认 h-12 搜索胶囊）、"panel"（描边过滤框，无 form）、"bare"（外层卡片承载的无壳输入面）或 "field"（通用文本字段 INPUT 壳）。',
  "demo.docsB.agPropFormat":
    '"markdown" | "text"。省略时：variant="field" 默认 "text"，其他变体为 undefined（走 TipTap 默认 "markdown"）。注意 singleLine=true 时无论 format 都输出纯 getText()。',
  "demo.docsB.agPropSingleLine":
    '内部解析为 singleLine ?? !isBareVariant —— 因此在 variant="field" 上默认是 TRUE（单行）！多行自动增长必须显式传 singleLine={false}；bare 变体默认 false。',
  "demo.docsB.agPropMaxHeight":
    'CSS max-height 字符串（如 "120px" 或 "8rem"），透传给 TipTapEditor 的 maxHeight —— 内容超过后以行内 max-height + overflow-y: auto 内部滚动（是 CSS 长度值，不是 Tailwind 类名）。',
  "demo.docsB.agPropPlaceholder":
    '占位提示文字。variant="field" 默认是 ""（空字符串！），其他变体默认 t("search.placeholder") —— 用 field 时请显式传 placeholder。',
  "demo.docsB.agPropLabel":
    '可编辑区域上的 aria-label；省略时默认取内置目录 t("search.inputLabel")。它不会在输入框上方画出可见标签。',
  "demo.docsB.agPropInvalid":
    '无效态（默认 false）：外壳焦点环切换为 INPUT_INVALID（border-danger/60 focus-within:ring-danger/20），并在编辑器上设置 aria-invalid="true"。',
  "demo.docsB.agPropDisabled":
    "禁用状态（默认 false）：将 TipTap 设为 editable=false（不重建编辑器实例），并在外壳上加 pointer-events-none opacity-40。",
  "demo.docsB.agPropPrefix":
    'variant="field" 的前置插槽（ReactNode），渲染在 shrink-0 text-ink-3 [&>svg]:size-4 容器里（panel/capsule 变体画默认放大镜而忽略 prefix）。',
  "demo.docsB.agPropSuffix":
    "尾部插槽（单位文字或图标，ReactNode），位于清除按钮之前，包在 shrink-0 text-ink-3 [&>svg]:size-4 容器内。",
  "demo.docsB.agPropHideSubmit":
    "仅 capsule 使用的开关（默认 false），隐藏金色提交圆钮。field 变体无论如何都不渲染提交圆钮。",
  "demo.docsB.agInheritClass":
    'className 合并到 SearchBox 最外层包裹 <div className="w-full relative ...">（包住字段壳与联想 Popover），而不是直接加在内部 INPUT 外壳上。',
  "demo.docsB.agBehSingleDefault":
    "field 默认解析：singleLine = singleLine ?? !isBareVariant = true；toolbar = toolbar ?? (isBareVariant && !singleLineFinal) = false；compact = compact ?? !isBareVariant = true。只有传 singleLine={false} 才开启多行增长。",
  "demo.docsB.agBehTipTap":
    '底层直接跑 TipTapEditor：format="text" 多行时 onChange 发出 current.getText({ blockSeparator: "\\n" })（换行保留为 \\n，绝不转义 # 或 *）。singleLine=true 会通过 transformPastedText 把粘贴换行压成空格并使用 getText()。',
  "demo.docsB.agBehClear":
    '非 panel 变体（含 field）只要 value.length > 0 就显示 X 清除 IconButton。点击执行 clear()：若传了 onClear 属性则只调用 onClear()（你的回调必须自己清空 value！），否则调用 onChange("") 并 setOpen(true)；两条分支结束后都会把焦点还给编辑器。',
  "demo.docsB.agBehSubmit":
    "Enter 提交由 SearchBox 的捕获阶段处理器接管（仅在提供 onSubmit、非 disabled、非输入法组合态（isComposing || keyCode !== 229）且 !event.defaultPrevented 时生效）：单行 / panel / capsule 按普通 Enter 提交，多行 field 只在 Ctrl/Cmd+Enter（metaKey || ctrlKey）时提交。Shift+Enter 永不提交（!event.shiftKey）。提交时执行 preventDefault()、setOpen(false) 并调用 onSubmit(value)。",
  "demo.docsB.agBehFocusOpen":
    "根容器 onFocus 会触发 setOpen(true)（!isPanel 且非 disabled 时），onBlur 只有在焦点离开根容器和建议浮层（panelDomId）两者时才关闭打开态。建议面板仅在 showPanel（!isPanel && isOpen && (suggestions?.length > 0 || footer)）时显示 —— 不传 suggestions 也不传 footer 时，field 永远不会弹出浮层。",
  "demo.docsB.agMatSummary":
    "field 变体落在内凹纸面上：INPUT field-optics 光学内凹层、rounded-field 圆角描边与 surface 纸基，配 INPUT_FOCUS_WITHIN 焦点环 —— 不用玻璃，也不是搜索胶囊轮廓。",
  "demo.docsB.agMatInput":
    "INPUT = field-optics rounded-field border bg-surface px-3 text-sm text-ink transition-colors outline-none placeholder:text-ink-3 disabled:pointer-events-none disabled:opacity-40。",
  "demo.docsB.agMatFocus":
    "常规聚焦外壳：INPUT_FOCUS_WITHIN = border-line hover:border-ink-3/50 focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/25（围绕 contenteditable 的 focus-within 焦点环）。",
  "demo.docsB.agMatInvalid":
    "错误外壳：INPUT_INVALID border-danger/60 加 focus-within:border-danger focus-within:ring-2 focus-within:ring-danger/20 的危险色光晕。",
  "demo.docsB.agMatFrag":
    "这三个 INPUT 片段都在 SearchBox.tsx 内导入并组合 —— 请谨慎用 className 覆盖以免破坏光学外壳。",
  "demo.docsB.agRelSearchBox": "完整 SearchBox 演示页，包含 capsule、panel、bare 以及 field 全部变体。",
  "demo.docsB.agRelInput": "同一 INPUT 外壳上的原生单行 <input> 原子 Input，适合简单单行值。",
  "demo.docsB.agRelTextarea": "明确需要非 TipTap 原生 textarea 语义时使用的 <textarea> 原生原语 Textarea。",
  "demo.docsB.agRelInlineEdit":
    '同样基于 INPUT + INPUT_FOCUS_WITHIN 与 TipTap format="text" 构建的行内编辑器 InlineEdit。',
  "demo.docsB.agExGrowTitle": "多行纯文本自动增长字段",
  "demo.docsB.agExGrowWhy":
    '传 singleLine={false} 并使用 field 默认的 format="text" 与 maxHeight="7rem"：可直接输入字面 # 或 *，增高到 maxHeight 后内部滚动。',
  "demo.docsB.agExSingleTitle": "带前缀与提交回调的单行 field",
  "demo.docsB.agExSingleWhy":
    "field 上 singleLine 默认为 true，因此普通 Enter 即可触发 onSubmit（带输入法组合态保护），prefix 展示前置图标。",
  "demo.docsB.capWhen":
    "CapList（封顶展开列表）只展示长列表前 cap 项，并把剩余尾部折叠在同一个 flex 容器内的一枚计数胶囊或展开/收起按钮后面。",
  "demo.docsB.capVarMore":
    'variant="more"（默认）：独立的 mt-2 满宽行 Show more / Show less 按钮（CapMoreButton），适合竖向列表。',
  "demo.docsB.capVarCount":
    'variant="count"：内联 +N 计数胶囊（CapChip），与前排行项共处同一 flex-wrap 流，展开后变为 ChevronLeft + 收起文字。',
  "demo.docsB.capVarReverse": "reverse：最新在前模式 —— 头部显示数组末尾的 cap 项（倒序），尾部放更早的剩余项。",
  "demo.docsB.capPropItems":
    "源数据数组 T[]（签名上为非只读数组类型 —— CapList 绝不修改它；reverse 时用 [...items].reverse() 生成副本）。",
  "demo.docsB.capPropRenderItem":
    "行渲染函数 (item: T, index: number) => ReactNode。第二个参数始终是按算式算出的原数组索引（绝不用 items.indexOf），即使 reverse 时也一样。",
  "demo.docsB.capPropCap": "折叠前在头部展示的项目数量（组件默认 4 —— 注意上方 Playground 示例覆盖成了 3 和 2）。",
  "demo.docsB.capPropExpanded":
    "受控展开状态 —— 仅当 expanded !== undefined 时列表才受控。传入布尔值并在 onToggle 里更新它。",
  "demo.docsB.capPropOnToggle":
    "切换监听 (next: boolean) => void，点击胶囊/按钮时回调。只传 onToggle 而不传 expanded 并不会把列表冻在关闭态 —— 内部 state 仍会正常更新。",
  "demo.docsB.capPropReverse": "最新在前开关（默认 false），反转展示顺序同时保留 renderItem 原索引换算。",
  "demo.docsB.capPropListRole":
    '为 true 时给唯一的根容器加 role="list"，让首尾两侧的 <li> 子项共享同一个列表父节点（默认 false）。',
  "demo.docsB.capInheritClass":
    'headClassName / tailClassName / chipClassName 用法：特别注意 —— headClassName 直接加在最外层根 flex 容器上（没有单独的内层 head 包裹 div！）。当 headClassName 包含 "flex" 字符串时原样作为根类名，否则根类名为 "flex flex-col " + headClassName。tailClassName 加在尾部 Collapse 内的 div 上。',
  "demo.docsB.capBehOneRow":
    "头部项、尾部 Collapse 和切换按钮都是这同一个根 flex 容器里的直接兄弟节点 —— 因此在 flex-wrap 布局下，展开的尾部与头部项处于同一弹性换行流中，不会另起一整块行。",
  "demo.docsB.capBehUnmount":
    "尾部包在 <Collapse open={open} unmountAfterHide> 里 —— 收起时尾部内容会从 DOM 中卸载（不只是高度折叠），因此收起的项既不可聚焦也无法被 querySelector 查到。",
  "demo.docsB.capBehChip":
    'CapChip 在 hidden <= 0 时返回 null；hidden > 0 时渲染 Button variant="bare"（aria-expanded={open}），收起态显示 "+" + hidden，展开态显示 ChevronLeft（rtl:-scale-x-100）+ t("misc.collapse") 文案；chipClassName 未传时使用默认 CAP_CHIP_CLASS。',
  "demo.docsB.capBehMore":
    'CapMoreButton（variant="more"）的文字取 labels?.showMore/showLess 或内置目录 t("ai.decision.showMore")/t("ai.decision.showLess")。CapList 不传 labels 也没有 labels 属性 —— 若需完全自定义切换文案请直接用 CapMoreButton 或自定义渲染。',
  "demo.docsB.capMatSummary":
    "CapList 自身不带可见外壳 —— 视觉由你的 renderItem 节点和与家族元信息行一致的小型描边切换胶囊/按钮构成。",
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
    "由宿主 expanded 与 onToggle 持有展开状态，reverse={true} 先展示最新 2 条，并让 renderItem 仍拿到原始索引。",
  "demo.docsB.dhWhen":
    "DetailHeader 是长文或项目详情页内容上方的统一头部区块 —— 衬线展示大标题 h1，配封面、操作、导语、元信息、标签与尾部插槽，共享左边缘对齐。",
  "demo.docsB.dhVarActions":
    "actions（通常放 ExportActions 或 PrintButton）位于标题右侧的 print-hide 容器内 —— 打印输出时自动隐藏。",
  "demo.docsB.dhVarMeta":
    "meta（日期、统计、状态）显示在导语下方的 META_ROW 等宽行；tags 插槽位于 meta 之后，通常放 TagList。",
  "demo.docsB.dhVarPrint":
    "打印管线配合：DetailHeader 渲染头部控件，正文区域加 [data-print-source] 标记（见下方 Playground）以便 printDocument 提取可打印正文。",
  "demo.docsB.dhPropTitle":
    "必填标题字符串，渲染为页面 <h1>（font-serif text-3xl sm:text-4xl font-bold tracking-editorial text-ink）。同一页面不要再渲染第二个 h1。",
  "demo.docsB.dhPropCover": "可选封面节点，渲染在 <header> 内、标题行正上方。",
  "demo.docsB.dhPropActions":
    "右侧操作簇节点（ReactNode——推荐传 TOOLBAR 玻璃胶囊如 ExportActions），由 DetailHeader 包进 flex shrink-0 items-center print-hide 容器。",
  "demo.docsB.dhPropDesc":
    "可选导语段落字符串（string 类型，不是 ReactNode），位于标题行下方，样式 max-w-2xl text-base leading-relaxed text-ink-2。",
  "demo.docsB.dhPropMeta":
    "可选元信息行节点（ReactNode），包在 META_ROW（mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-ink-3）中。",
  "demo.docsB.dhPropTags":
    "可选标签行插槽（ReactNode，如 TagList 或胶囊行），紧跟 meta 之后渲染，自身不加额外外边距容器。",
  "demo.docsB.dhPropChildren": "可选头部尾部插槽（如主要 CTA 按钮组），渲染在 tags 之后。",
  "demo.docsB.dhInheritClass":
    'className 合并到外层 <header className="mb-10 mt-8 border-b border-line pb-8"> 上 —— 放在已有页头下方嵌套时可传 className="mt-0" 去掉顶部外边距。',
  "demo.docsB.dhBehSlots":
    "<header> 内固定插槽顺序：{cover} → 行[<h1>{title}</h1>、actions?] → description? → meta? → {tags} → {children}。各插槽按值是否为真值独立渲染（description/meta 做空值判断，空字符串不渲染）。",
  "demo.docsB.dhBehH1":
    "标题元素硬编码为 <h1>（没有 level/heading 属性），样式 text-3xl sm:text-4xl tracking-editorial 衬线。header 带底部细线 border-b border-line pb-8 与 mb-10 mt-8 纵向节奏。",
  "demo.docsB.dhBehExport":
    "上方 Playground 从 @hezhijie0327/zjdesign/print 引入 ExportActions 放进 actions，并用 <div data-print-source> 包住正文 —— 可交互按钮应放在 [data-print-source] 之外，保证打印正文干净。",
  "demo.docsB.dhMatSummary":
    "DetailHeader 是不带卡片外框的编辑部纸面头部：衬线墨色大标题、底部细线与等宽 META_ROW 元信息 —— 让正文自然接在暖纸上。",
  "demo.docsB.dhMatMetaRow":
    "META_ROW = mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-ink-3 —— 自动换行不横向溢出的元信息行。",
  "demo.docsB.dhMatFrag": "META_ROW 由 DetailHeader.tsx 从 fragments.ts 导入；其余插槽保留调用方自己的类名。",
  "demo.docsB.dhRelExport": "专为 DetailHeader actions 插槽设计的 ExportActions 导出操作组（来自 ./print）。",
  "demo.docsB.dhRelPrintButton": "只需要单个打印按钮时使用的独立 PrintButton 组件。",
  "demo.docsB.dhRelBreadcrumb": "位于 DetailHeader 上方、用于深层详情路由的面包屑 Breadcrumb。",
  "demo.docsB.ieWhen":
    "InlineEdit 点击后将展示中的标题/名称原地替换为纯文本编辑器 —— 无需弹窗即可改标题、标签与短说明。它只在编辑期间挂载，保存或取消后由宿主卸载。",
  "demo.docsB.ieVarOneLine":
    "autoGrow=false（默认）：单行模式（TipTap singleLine，Enter 保存），字段右侧并排确认/取消 IconButton。",
  "demo.docsB.ieVarAutoGrow": "autoGrow=true：多行文稿草稿 —— Enter 插入换行，Ctrl/Cmd+Enter 保存。",
  "demo.docsB.ieVarFooter":
    "footer 渲染函数：用你自己的底部操作区替换默认 Check/X 图标行并堆叠在字段下方，同时保留自动聚焦全选与键盘契约。",
  "demo.docsB.iePropValue":
    "初始提交值字符串，通过 useState(value) 初始化内部 draft —— 挂载后再改 value 不会重置正在编辑的草稿。",
  "demo.docsB.iePropOnSave":
    "确认时（按钮或快捷键）以去掉首尾空白后的草稿调用 —— 空串或纯空白草稿永远不会触发。宿主应在此回调里卸载 InlineEdit。",
  "demo.docsB.iePropOnCancel": "按 Escape 或点击取消图标按钮时触发 —— 宿主卸载 InlineEdit 并丢弃草稿。",
  "demo.docsB.iePropLabel": "必填无障碍标签，同时传给 TipTap 的 label 与编辑器表面的 aria-label（经 editableProps）。",
  "demo.docsB.iePropPlaceholder": "可选占位提示文字，透传给 TipTapEditor 的 Placeholder 扩展（省略为空）。",
  "demo.docsB.iePropAutoGrow":
    "多行模式开关（默认 false）。控制 singleLine={!autoGrow}、字段行/列类名以及 Enter 与 Ctrl/Cmd+Enter 提交分支。",
  "demo.docsB.iePropMaxLength":
    "可选最大字符长度，在 handleChange 里用 next.slice(0, maxLength) 截断草稿字符串（而不是原生 input maxlength 属性）。",
  "demo.docsB.iePropFooter":
    "渲染函数 (draft: string, commit: () => void) => ReactNode。接收实时 draft 与绑定好的 commit；渲染在字段下方的 flex flex-col gap-2 容器里，替代默认图标按钮。",
  "demo.docsB.ieInheritClass":
    "className 合并到最外层容器（有 footer 时为 flex w-full flex-col gap-2，否则为 flex w-full items-start gap-1.5）。",
  "demo.docsB.ieBehFocus":
    "可编辑 DOM 节点首次挂载时（由 initializedRef 保证只执行一次），InlineEdit 调用 editorDom.focus() 并用 DOM Range 全选草稿（contenteditable 没有 .select()）。由于挂载会抢占焦点并可能滚动视口，必须只在用户明确触发（点击进入编辑态）后挂载 —— 切勿预挂载隐藏副本。（这也是文档示例不在页面加载时自动挂载 InlineEdit 的原因。）",
  "demo.docsB.ieBehTrim":
    "commit 逻辑为 next = draft.trim(); if (!next) return; onSave(next)。空串或纯空白草稿无法保存，onSave 也收不到首尾空格；默认确认图标按钮同时带 disabled={!draft.trim()}（样式 text-accent）。",
  "demo.docsB.ieBehKeys":
    "TipTap 的 onKeyDownCapture 先对每个按键调用 event.stopPropagation()，保证打字绝不会触发宿主页快捷键；随后对输入法组合态（isComposing || keyCode === 229）提前 return，使组合确认用的 Enter/Escape 绝不提交或取消。",
  "demo.docsB.ieBehKeyRules":
    "精确按键规则（输入法保护之后）：Escape → event.preventDefault() + onCancel()；Enter → 当 (metaKey || ctrlKey || !autoGrow) 且 !shiftKey 时提交（先 preventDefault）—— 即单行 Enter 保存、autoGrow 下 Ctrl/Cmd+Enter 保存，Shift+Enter 永不提交。",
  "demo.docsB.ieBehFormat":
    '内部编辑器固定配置 format="text"、toolbar={false}、singleLine={!autoGrow}，editableProps 带 dir="auto" —— 含 * 或 # 的纯文本笔记绝不会被加上 markdown 转义。',
  "demo.docsB.ieMatSummary":
    "InlineEdit 把 TipTap 编辑面包在与其他家族文本框完全一致的 INPUT + INPUT_FOCUS_WITHIN 光学字段壳里，使原地编辑体验与全局输入框统一。",
  "demo.docsB.ieMatInput":
    '字段外壳类为 cn(INPUT, INPUT_FOCUS_WITHIN, "min-w-0 flex-1 px-2.5 py-1.5", !autoGrow && "flex items-center py-1") —— field-optics 内凹纸面配琥珀焦点环。',
  "demo.docsB.ieMatIcons":
    '确认/取消按钮使用 IconButton size="sm" 原子（确认 text-accent、取消默认色），而不是裸文字链接。',
  "demo.docsB.ieMatFrag": "INPUT 与 INPUT_FOCUS_WITHIN 来自 src/styles/fragments.ts，与 SearchBox、Input 共用。",
  "demo.docsB.ieRelInput": "不需要查看/编辑形态切换时使用的常驻原生单行 Input。",
  "demo.docsB.ieRelSearchBox": "用于搜索、数量与常驻提示输入的 SearchBox field 变体。",
  "demo.docsB.ieRelAutoGrow": '基于 SearchBox variant="field" 的常驻多行纯文本自动增长输入框。',
  "demo.docsB.ieRelTipTap": "包含幽灵补全、@提及和 markdown 格式的完整 TipTapEditor 引擎文档。",
  "demo.docsB.grpWhen":
    "GripDots 是浮动窗口拖拽把手（工具栏胶囊、虚拟键盘标题栏、可拖动面板）上的六点小圆点纹理标记。它只在视觉上提示“此处可拖”，自身并不是拖拽事件处理器。",
  "demo.docsB.grpVarDots":
    '固定几何尺寸：<svg width="10" height="14" viewBox="0 0 10 14">，两列（cx 为 2、8）三行（cy 为 2、7、12）共 6 个 r=1.2 圆点。',
  "demo.docsB.grpVarColor":
    '颜色只来自 fill="currentColor"，自身没有任何类名 —— 从父级 text-* 文字颜色类继承（如 text-ink-3 或 text-accent）。',
  "demo.docsB.grpBehZeroProps":
    "GripDots 声明为 export function GripDots()，没有任何参数，也没有 GripDotsProps 接口：不接受 className、size 或 onPointerDown 等任何属性（传了会报 TS 类型错误且运行时忽略）。请在外层包一个带样式/尺寸的 span 或 div。",
  "demo.docsB.grpBehAria":
    '根 <svg> 始终是 aria-hidden="true"（纯装饰）。可访问名称与键盘移动替代方案请在可拖动表面或把手容器上提供。',
  "demo.docsB.grpBehDrag":
    "请配合 hooks 里的 useDragPosition 挂在父级元素上，并加 touch-none select-none 使指针拖动顺滑且不被文本选中打断（参考上方可拖动胶囊示例）。",
  "demo.docsB.grpRelSortable": "完整拖拽排序列表组件 SortableList，行拖拽把手常用 GripDots 作标记。",
  "demo.docsB.grpRelKeyboard": "标题栏拖拽把手带 GripDots 与关闭按钮的 VirtualKeyboard 浮动窗口。",
  "demo.docsB.grpRelFloatPanel": "常与 GripDots 拖拽标题栏搭配的浮动浮层 FloatPanel。",
  "demo.docsB.fpWhen":
    "FloatPanel 是通过 portal 挂载到 document.body 的锚定悬停/预览浮层，祖先即便 overflow 裁剪或 transform 也不会裁掉它 —— 纸面预览底配 keep/closeSoon 悬停宽限和平滑退场。",
  "demo.docsB.fpVarRoleGroup": 'role="group"（默认）：内部可含链接/按钮的被动预览容器，配 ariaLabel 给分组命名。',
  "demo.docsB.fpVarRoleButton":
    'role="button" 配合 onClick：整块面板作为一个动作激活（如跳转到来源）—— 焦点在根节点自身上按 Enter/Space 触发 onClick。',
  "demo.docsB.fpVarPortal":
    "Portal 挂载到 container ?? document.body，使用 fixed z-90 使视口坐标（x, y）与浮层叠放次序保持可预期。",
  "demo.docsB.fpPropPanel":
    "FloatPanelState（{ x, y, w }）| null —— 属性键必填（关闭时请显式传 panel={null}；省略该属性会报 TS 类型错误）。",
  "demo.docsB.fpPropKeep":
    "必填 () => void 鼠标移入回调（onMouseEnter）—— 取消宿主待执行的关闭计时，使用户从触发器移到面板上时面板保持打开。",
  "demo.docsB.fpPropCloseSoon":
    "必填 () => void 鼠标移出回调（onMouseLeave）—— 启动宿主的离开宽限计时（useFloatPanel 的 closeSoon 为 120ms），而非立即关闭。",
  "demo.docsB.fpPropOnEscape":
    "Escape 处理函数 —— 传入后同时启用 useOverlayLayer 顶层 Escape 栈与本地 Escape 阻止冒泡。",
  "demo.docsB.fpPropOnClick":
    "面板根节点的激活回调 —— 只响应根节点本身或根节点上的 Enter/Space，不会被内部按钮/链接冒泡误触发。",
  "demo.docsB.fpPropAriaLabel": '面板根节点上的 aria-label（role="button" 或 role="group" 时强烈建议传入）。',
  "demo.docsB.fpPropRole": '面板根节点 ARIA role："button"（整体可点击）或 "group"（默认）。组件拒绝裸静态 div 用法。',
  "demo.docsB.fpPropTabIndex":
    '根节点 tabIndex（默认 -1：可通过 focus() 编程聚焦，不在 Tab 序列里；若 role="button" 需要 Tab 停靠点可传 0）。',
  "demo.docsB.fpPropContainer":
    "Portal 目标元素（默认 document.body）。在顶层原生 dialog/浮层容器内部使用时传入对应容器。",
  "demo.docsB.fpPropChildren": "面板主体内容（ReactNode）—— 预览正文、带手柄头部与关闭控件等。",
  "demo.docsB.fpInheritClass": 'className 合并到 portal 挂载的 fixed 面板 div 的 "fixed z-90"、PANEL 与动画类之后。',
  "demo.docsB.fpBehExit":
    "退场动画期间保留几何位置：lastPanelRef 记录最后一个非空 panel，useExitPresence(Boolean(panel)) 驱动 render/closing。把 panel 设为 null 会先播放 animate-paper-out，期间 pointer-events-none 且 inert，结束后才卸载（仅当 !render || !activePanel 时才返回 null）。",
  "demo.docsB.fpBehPosition":
    "FloatPanel 自身不做坐标钳制或计算：直接写 style={{ left: activePanel.x, top: activePanel.y, width: activePanel.w }}（像素数值）。需要锚点自动避让请配 useFloatPanel() 钩子，或像 Playground 拖拽处理函数那样自行把坐标钳制在窗口边界内缩 8px。",
  "demo.docsB.fpBehHook":
    "配套钩子 useFloatPanel()（来自 hooks）返回 { panel, openPanel, keepPanel, closeSoon, close } 与 FloatPanelState { x, y, w }：openPanel(anchorEl, width, height) 用 clampViewportX(..., FLOAT_MARGIN) 钳制 x，并把 y 放在锚点下方（rect.bottom + 8）或空间不够时翻到上方（max(8, rect.top - height - 8)）；closeSoon 设 120ms 定时器关闭，keepPanel 清除定时器，close() 立即关闭。触发器与 FloatPanel 上都要接 keepPanel/closeSoon。",
  "demo.docsB.fpBehClickGuard":
    "键盘激活保护：仅当存在 onClick 且 event.target === event.currentTarget 时，Enter/Space 才调用 onClick —— 面板内部的按钮、链接绝不会冒泡误触发面板自身的 onClick。",
  "demo.docsB.fpBehEscape":
    'Escape 同时走共享浮层栈（useOverlayLayer 仅在 render && panel && !closing && onEscape 时 active，trapFocus 为 false）与本地 onKeyDown（event.key === "Escape" && !event.defaultPrevented 时 stopPropagation 并调用 onEscape）。不启用焦点陷阱，方便焦点在触发器与面板间移动。',
  "demo.docsB.fpMatSummary":
    "FloatPanel 是不透明纸质预览卡（PANEL = bg-surface rounded-panel shadow-pop），不是玻璃：文字预览在复杂背景上保持清晰，不靠背景模糊。",
  "demo.docsB.fpMatPanel":
    "PANEL = rounded-panel border border-line bg-surface shadow-pop —— 更紧凑圆角与浮起阴影的纸面浮层。",
  "demo.docsB.fpMatMotion":
    "进场使用 animate-paper-in，退场使用 animate-paper-out —— 纸页落定的淡入微动而非玻璃折射动画。",
  "demo.docsB.fpMatFrag": "PANEL 由 FloatPanel.tsx 从 src/styles/fragments.ts 导入。",
  "demo.docsB.fpRelTooltip": "适合简短非交互提示的 Tooltip 气泡（区别于富内容预览面板）。",
  "demo.docsB.fpRelPopover": "点击锚定、适合常驻交互内容的 Popover 浮层（区别于悬停宽限面板）。",
  "demo.docsB.fpRelContextMenu": "按指针坐标打开的右键 ContextMenu（区别于按锚点矩形定位的悬停预览）。",
  "demo.docsB.blWhen":
    "BareLink 是家族零默认皮肤的原生 <a> 包装器，打通 LinkProps 契约（驼峰 ariaCurrent/ariaLabel）与完整原生锚点属性。家族导航组件在未传 linkComponent 时默认用它兜底。",
  "demo.docsB.blVarLinkProps":
    'LinkProps 简写属性：ariaCurrent（"page" | "location" | "step" | "true"）与 ariaLabel 映射为 aria-current / aria-label 属性。',
  "demo.docsB.blVarNative":
    "原生锚点属性透传：target、rel、download、style、data-* 与 aria-* 等属性通过 {...rest} 直接转发。",
  "demo.docsB.blVarUnstyled": "零默认样式：文字颜色、下划线、字体、内边距与悬停状态 100% 由调用方通过 className 提供。",
  "demo.docsB.blPropHref":
    "目标地址（通过 LinkProps 交叉类型要求的必填 string）。BareLink 自身不做 SPA 路由解析，只写原生 href。",
  "demo.docsB.blPropAriaCurrent":
    'aria-current 的驼峰别名 —— 以 aria-current={rest["aria-current"] ?? ariaCurrent} 渲染（两者同传时 rest 里的原生属性优先）。',
  "demo.docsB.blPropAriaLabel": 'aria-label 的驼峰别名 —— 以 aria-label={rest["aria-label"] ?? ariaLabel} 渲染。',
  "demo.docsB.blPropOnClick":
    "原生点击处理函数 (event: MouseEvent<HTMLAnchorElement>) => void —— BareLinkProps 刻意 Omit 掉 LinkProps 中较窄的 () => void onClick，让处理器拿到完整 MouseEvent 以便调用 preventDefault()。",
  "demo.docsB.blInheritClass":
    "className 原样透传给 <a>（不经过 cn 合并，也没有基础样式 —— BareLink 不自带任何类名）。",
  "demo.docsB.blBehJsx":
    '精确输出：<a {...rest} className={className} href={href} onClick={onClick} aria-current={rest["aria-current"] ?? ariaCurrent} aria-label={rest["aria-label"] ?? ariaLabel} title={title}>{children}</a> —— 先展开 rest，再写显式属性。',
  "demo.docsB.blBehContract":
    "满足 LinkComponent = (props: LinkProps) => ReactNode 契约：组件内部写 const Link = linkComponent ?? BareLink 并传 LinkProps（href、className、children、ariaCurrent、ariaLabel、title、onClick）—— BareLink 把驼峰字段翻译成真实 DOM aria 属性。",
  "demo.docsB.blBehSpa":
    "需要 SPA 拦截（客户端跳转并兼容新标签）时，请给宿主组件传自定义 linkComponent（渲染路由 Link 或在 <a onClick> 中检查 metaKey/ctrlKey/shiftKey/altKey/button）—— BareLink 本身不含任何路由逻辑。",
  "demo.docsB.blRelButton": "非导航触发动作使用的 Button（能使用纯 href 跳转的地方就不该用按钮模拟导航）。",
  "demo.docsB.blRelBreadcrumb": "省略 linkComponent 时 Breadcrumb 链接默认使用的底层组件。",
  "demo.docsB.blRelPostNav": "基于 LinkComponent ?? BareLink 渲染相邻文章链接的 PostNav。",
  "demo.docsB.blRelSideNav": '通过 LinkComponent 传递 ariaCurrent="page" 的 SideNav 链接行。',
  "demo.docsB.blExTitle": "调用方自定义字体的无样式锚点",
  "demo.docsB.blExWhy":
    'BareLink 只提供语义 <a> 与 ARIA 驼峰别名；外观由调用方 className 提供琥珀下划线，ariaCurrent="page" 标记当前链接。',
  "demo.docsB.capPropVariant":
    '"more"（默认在下方显示 Show more/Show less 按钮）或 "count"（在换行流内显示 +N 内联计数胶囊）。',
  "demo.docsB.bdgWhen":
    "Badge 是只表达状态、不充当动作触发的状态胶囊原子 —— 用于色调标签、计数、标签和状态的被动圆角文本胶囊。可点击动作请用 Button 或 CHIP_* 按钮配方。",
  "demo.docsB.bdgVarTone":
    "tone（5 个值）：neutral、accent、ok、danger、warning —— 映射到各色调专属 Badge 片段的语义色族。",
  "demo.docsB.bdgVarVariant":
    "variant（3 个值）：soft（柔和浅色底，默认）、solid（高对比实心印）或 outline（透明底细线描边）。",
  "demo.docsB.bdgVarSize":
    'size："sm"（默认 min-h-6 = 24px 胶囊）或 "xs"（min-h-5 = 20px 紧凑行内读数，内边距与行高更紧）。',
  "demo.docsB.bdgVarBench":
    'Workbench 模型默认 tone 是 "accent"（BADGE_DEFAULTS），让 Stage 初始展示琥珀胶囊；而 Badge 组件自身的默认 tone 是 "neutral"。badgeSnippet 省略的是组件默认值 neutral / soft / sm / false。',
  "demo.docsB.bdgPropTone": '语义色调族：BadgeTone = "neutral" | "accent" | "ok" | "danger" | "warning"。',
  "demo.docsB.bdgPropVariant": '填充/描边材质变体：BadgeVariant = "soft" | "solid" | "outline"。',
  "demo.docsB.bdgPropSize": '高度/密度档位：BadgeSize = "sm" | "xs"（sm 为 min-h-6，xs 为 min-h-5 leading-4）。',
  "demo.docsB.bdgPropMono":
    "给文字 span 添加 font-mono 等宽字形用于数字/编码，同时保持完全相同的色调底面、内边距和高度。",
  "demo.docsB.bdgPropChildren": "必填胶囊内容（ReactNode）—— 渲染在 <span> 内的文字、数字或小节点。",
  "demo.docsB.bdgInheritClass":
    "className 通过 cn() 最后合并（位于 BADGE 基础类、xs 覆盖、mono 与 TONES[variant][tone] 片段之后）—— 冲突的调用方类名优先生效。",
  "demo.docsB.bdgBehSpan":
    "Badge 只渲染被动的 <span>：没有 role、tabindex 或按钮重置样式，BadgeProps 里也没有 onClick 或 disabled 属性。同样没有 dot 属性 —— 需要圆点/图标语义时请显式组合 children 或使用 StatusChip。",
  "demo.docsB.bdgBehMatrix":
    "全部 15 种视觉面都来自 fragments.ts 上的静态查表 TONES[variant][tone]（soft / solid / outline × 5 色）—— 绝不拼接生成颜色字符串或内联任意色值。",
  "demo.docsB.bdgBehXs":
    'size="xs" 在基础 BADGE（min-h-6 px-2 py-0.5）之后合并 min-h-5 gap-0.5 px-1.5 py-0 leading-4，经 tailwind-merge 干净收紧最小高度、内边距与行高。',
  "demo.docsB.bdgMatSummary":
    "Badge 是平面哑光的色调小印章 —— soft 用 *-soft 浅底 token，solid 用实色填充 token 配对应 on-* 文字色，outline 用细线描边配彩色文字。徽章上不用玻璃、阴影或扫光。",
  "demo.docsB.bdgMatBase":
    "BADGE = inline-flex min-h-6 items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium —— 共享 12px 胶囊几何。",
  "demo.docsB.bdgMatSoft":
    "BADGE_SOFT_ACCENT = bg-accent-soft text-accent（soft 家族规律：*-soft 底配对应语义文字色）。",
  "demo.docsB.bdgMatSolid":
    "BADGE_SOLID_ACCENT = bg-accent-strong text-accent-contrast —— 琥珀实色面配 accent-contrast 对比墨色。",
  "demo.docsB.bdgMatOutline":
    "BADGE_OUTLINE_ACCENT = border border-accent-strong/40 text-accent —— 透明底配同色调细线描边。",
  "demo.docsB.bdgMatFrag":
    "全部 15 个 BADGE_* 片段均导出自 src/styles/fragments.ts 并由 Badge.tsx 导入 —— feedback/chips（design-token 页面）直接展示这些原始片段类名。",
  "demo.docsB.bdgRelButton": "当元素是触发动作而非显示状态时，请使用 Button（胶囊印或描边按钮）。",
  "demo.docsB.bdgRelTag": "用于分类标签与可移除标签的 Tag 原子。",
  "demo.docsB.bdgRelMeta": "不带胶囊底面、用于日期/计数/安静元信息的 Meta 等宽读数原子。",
  "demo.docsB.bdgExMatrixTitle": "soft 与 outline 色调面展示",
  "demo.docsB.bdgExMatrixWhy": "纯被动的 Badge span 按语义色调展示 soft 与 outline 皮肤 —— 零按钮零事件处理器。",
  "demo.docsB.bdgExMonoTitle": "等宽数值读数与 xs 紧凑尺寸",
  "demo.docsB.bdgExMonoWhy": "mono={true} 保持原有色调面不变并把字形切为等宽，此处与 20px 高度的 xs 尺寸胶囊并排展示。",
  "demo.docsB.avWhen":
    "Avatar 是圆形身份徽章：src 可加载时显示照片，缺失或加载失败时回退到自定义 fallback 节点或 name 的首个字形簇（grapheme），并始终保持自身槽位尺寸。",
  "demo.docsB.avVarTone":
    'tone："accent"（默认 —— bg-accent-soft text-accent 暖金首字母）或 "neutral"（bg-surface-2 text-ink-2 柔和墨色首字母）。',
  "demo.docsB.avVarDecorative":
    'decorative={true}：渲染 aria-hidden="true" 且不带 role（适合旁边已有可见姓名标签的场景）；默认 false 则输出 role="img" aria-label={name}。',
  "demo.docsB.avVarFallback":
    "fallback：自定义节点（例如 <Bot/> 图标），优先级高于姓名首字母 —— 取值规则为 fallback !== undefined ? fallback : firstGrapheme(name)。",
  "demo.docsB.avPropName":
    '显示名称（默认 ""）—— 通过 Intl.Segmenter 提供回退字形簇，并在非装饰模式下作为 aria-label。',
  "demo.docsB.avPropSrc":
    "可选图片地址。省略或空 src 直接以回退态渲染（不发起破损 <img> 请求）；加载失败触发 onError → markFailed。",
  "demo.docsB.avPropSize":
    'AvatarSize："xs"（size-5、text-micro）、"sm"（size-6、text-xs）、"md"（默认 size-8、text-sm）或 "lg"（size-10、text-base）。',
  "demo.docsB.avPropTone":
    'AvatarTone："accent"（默认 bg-accent-soft text-accent）或 "neutral"（bg-surface-2 text-ink-2）。',
  "demo.docsB.avPropFallback":
    "自定义回退 ReactNode。注意源码判断是 fallback !== undefined：传 undefined 显示姓名首字母，而显式传 null 会渲染一个空圆盘。",
  "demo.docsB.avPropDecorative": "装饰圆盘开关（默认 false）：true 设置 aria-hidden={true} 并省略 role/aria-label。",
  "demo.docsB.avInheritClassStyle":
    "AvatarProps 还接受 className 与 style（React.CSSProperties）并应用到外层 <span> —— 尺寸或描边覆盖可通过 className 传入（size-* 类经 cn() 合并）。",
  "demo.docsB.avBehGrapheme":
    'firstGrapheme 使用 new Intl.Segmenter("und", { granularity: "grapheme" })（异常时回退 Array.from(text)[0]）—— 多码点组合 emoji（如 "🧑‍💻"）会作为完整字形簇保留，不会拆断代理对或零宽连接符序列。',
  "demo.docsB.avBehReset":
    "内部基于 useImgFallback(src)：failed 初始为 !src，并在 src 变化时自动重置（prevSrc 跟踪），因此换成正确地址后会立即重新加载，不会卡在旧回退态。",
  "demo.docsB.avBehDom":
    '根节点 <span> 带 rounded-full overflow-hidden grid place-items-center shrink-0 select-none font-medium。显示图片时内部 <img alt="" className="size-full object-cover"> 固定 alt=""（装饰性），因为外层 <span role="img" aria-label={name}> 已承载无障碍名称。',
  "demo.docsB.avRelGroupAvatar": "用于参与人/成员头像堆叠展示的 GroupAvatar 组件。",
  "demo.docsB.avRelFavicon": "用于站点/域名标识而非人物头像的 Favicon 原子。",
  "demo.docsB.avRelProfileCard": "围绕头像组合身份资料信息的 ProfileCard 场景名片。",
  "demo.docsB.avRelServiceIcon": "用于带品牌底板的第三方集成标识的 ServiceIcon。",
  "demo.docsB.avExTitle": "字形簇首字、中性色调与自定义回退图标",
  "demo.docsB.avExWhy":
    "不传 src 使回退态同步渲染：ZWJ 组合 emoji 名称保留完整字形簇，neutral 色调切换配色，fallback 图标覆盖首字母。",
  "demo.docsB.ssWhen":
    "本页组合 Spinner（用于行内短等待的 token 节奏加载圆环）与 Skeleton（内容几何骨架占位条）。下方 API 表列 Spinner 属性，Skeleton 契约在 behavior 中说明。",
  "demo.docsB.ssVarLabelled":
    '传入 label：渲染 <span role="status" aria-label={label}> —— 以 polite status 角色向辅助技术播报。',
  "demo.docsB.ssVarDeco": '省略 label：渲染 <span aria-hidden="true"> 装饰圆环 —— 由宿主提供可见文字或状态播报。',
  "demo.docsB.ssVarSizes":
    "SpinnerSize 数值阶梯：3（size-3 border-[1.5px]）、3.5（默认 size-3.5 border-2）、4（size-4 border-2）、5（size-5 border-2）。",
  "demo.docsB.ssPropSize": "SpinnerSize 数值键（3 | 3.5 | 4 | 5），同时选择外框尺寸和圆环描边厚度类名。",
  "demo.docsB.ssPropLabel": '无障碍标签字符串；非空 label 使 Spinner 切换为带 aria-label 的 role="status"。',
  "demo.docsB.ssInheritClass":
    "className 合并到圆环 <span> 的 border-current border-t-transparent 和尺寸/描边类之后 —— 用 text-* 工具类给圆环染色（如 text-accent），没有独立 color 属性。",
  "demo.docsB.ssBehSpin":
    "圆环通过 animate-spin 旋转，对应家族 token --animate-spin（1.6s 线性 —— 刻意比 Tailwind 默认 1s 更慢更安静以适合流式界面）。圆环由 border-current 和 border-t-transparent 构成。",
  "demo.docsB.ssBehSkeleton":
    'Skeleton({ className, children }) 渲染 <span aria-hidden="true" className={cn("zjs-skeleton block h-4 w-full", className)}>。几何由调用方类名决定，皮肤是 tokens/skeleton.css 的 .zjs-skeleton。',
  "demo.docsB.ssBehBusy":
    "aria-busy 放在外层区域容器上，不要放在单个 Skeleton span 上（它们始终 aria-hidden）。正如上方 Playground 的开关所示，把区域 aria-busy 切为 false 会停止骨架扫光，同时保留所有骨架节点不卸载（DOM 数量不变）。",
  "demo.docsB.ssRelSkeleton": "专门的 Skeleton 路由，含 1800ms 加载到完成态的回放演示。",
  "demo.docsB.ssRelProgressBar": "用于页面切换的视口顶部线性进度细条 ProgressBar。",
  "demo.docsB.ssRelElapsed": "在忙碌指示旁显示已耗时时长的 ElapsedTime 实时计时读数。",
  "demo.docsB.imgWhen":
    "Image 是家族统一的加载感知图片原子（加载中/已加载渲染裸 <img>，失败时切换为失败槽位），ImageGrid 是用它组成的容器查询方形宫格。宿主不必再手写 onError 布尔切换。",
  "demo.docsB.imgVarFit":
    'fit："cover"（默认 object-cover）或 "contain"（object-contain）—— 作为类名加在 <img> 上并附带 transition-opacity dur-base。',
  "demo.docsB.imgVarFade":
    "fade（默认 true）：<img> 在 onLoad 标记 loaded 前保持 opacity-0，随后过渡到 opacity-100 —— 请给 className 明确尺寸，使透明期间布局空间已被占住。",
  "demo.docsB.imgVarGridWall":
    "ImageGrid 被动图片墙（省略 onImageClick）渲染普通 <div> 方块；传入 onImageClick 则升级为可点击的 Button 方块。",
  "demo.docsB.imgPropSrc":
    "图片源地址（可选 string，从原生 img 属性重声明）。src 为空或省略时直接以 failed=true 初始渲染。",
  "demo.docsB.imgPropFit": '"cover"（默认）或 "contain" object-fit 裁切模式。',
  "demo.docsB.imgPropCaption":
    "为 true 且 alt 非空时，在失败槽位的图形下方打印 text-xs 的 alt 说明文字（默认 false）。",
  "demo.docsB.imgPropFallback": '自定义失败图形节点，替换失败槽位内默认的 <ImageOff className="size-4" /> 图标。',
  "demo.docsB.imgPropFallbackClass":
    '失败 <span> 槽位上的类名（默认只有 MEDIA_FAILED —— 没有高度宽度！）。请与 <img> 的 className 配成相同几何（如都写 "h-28 w-full" 或 "size-full"）以避免布局跳动。',
  "demo.docsB.imgPropHideOnError":
    "显式的失败隐藏策略（默认 false）：为 true 时失败直接返回 null 不渲染任何槽位 —— 调用方必须自己保持外层占位尺寸。",
  "demo.docsB.imgPropGraceMs":
    "可选的请求挂起宽限时间（毫秒）。省略时不存在默认超时计时器：仅在 graceMs !== undefined 且请求已开始、尚未 loaded/failed 时才启动超时失败计时。",
  "demo.docsB.imgPropEager":
    'eager 快捷开关（默认 false）：loading 最终取 loading ?? (eager ? "eager" : "lazy") —— 显式 loading 优先于 eager。',
  "demo.docsB.imgPropLoading": '原生 loading="eager" | "lazy" 属性覆盖（默认 undefined → 懒加载，除非 eager=true）。',
  "demo.docsB.imgPropFade": "淡入透明度过渡开关（默认 true）。传 fade={false} 可获得即时显示、无预加载透明态。",
  "demo.docsB.imgInheritNative":
    'ImageProps 继承 Omit<ComponentPropsWithRef<"img">, "src" | "onLoad" | "onError">：alt（解构默认 ""）、width、height、srcSet、sizes、style、data-* 都经 {...rest} 透传给 <img>。ref 通过 mergedRef 组合，使调用方 ref 与内部兜底 ref 同时收到节点。',
  "demo.docsB.imgInheritClass":
    "className 作用于 <img>（合并在 object-fit 与透明度类之后），fallbackClassName 作用于失败槽位 span —— 两者互不串用。",
  "demo.docsB.imgBehHandlers":
    "调用方的 onLoad 与 onError 回调是链式执行而不会被覆盖：内部 onError 先执行 markFailed() 再执行 onError?.(event)；内部 onLoad 先执行 markLoaded(true) 再执行 onLoad?.(event)。",
  "demo.docsB.imgBehFailureAria":
    '失败槽位是 <span data-media-failed className={cn(MEDIA_FAILED, fallbackClassName)}>，无障碍属性按 alt 是否为真值切换 role="img" aria-label={alt} 或 aria-hidden=true —— alt 非空时命名失败图块，为空时为装饰。失败后不再渲染内部 <img>。',
  "demo.docsB.imgBehGrace":
    'useImgFallback 在图片加载完成后清除宽限计时（同时在元素 ref 上绑定 load 事件以覆盖缓存/预加载图片，确保缓存图之后也不会过期变成失败槽），并在 src 变化时重置 failed/loaded。decoding 默认 "async"。',
  "demo.docsB.imgBehGrid":
    'ImageGrid 配套契约（属性见 types）：根节点是 "@container grid grid-cols-2"，列数在容器 @sm 断点生效（columns 为 2 → @sm:grid-cols-2、默认 3 → @sm:grid-cols-3、4 → @sm:grid-cols-4 —— 容器宽度低于 @sm 时恒为 2 列！）。方块为正方形 aspect-square overflow-hidden rounded-field bg-surface-2，以 item.src 作为 key（务必保持 src 唯一！）。仅在传入 onImageClick 时才生成可点击按钮并回调索引 i；ImageGrid 自身不挂载灯箱 —— 宿主应在 onImageClick 中打开自己的查看器。',
  "demo.docsB.imgMatSummary":
    "失败图片槽位统一使用 MEDIA_FAILED 哑光 surface-2 底面与暗墨图形（绝不用浏览器默认破图标或刺眼红框）；宫格方块落在 bg-surface-2 底上。",
  "demo.docsB.imgMatFailed":
    "MEDIA_FAILED = grid place-items-center content-center gap-2 bg-surface-2 text-ink-3 —— 安静内凹底面上的居中图标与可选说明纵向堆叠。",
  "demo.docsB.imgMatFrag":
    "MEDIA_FAILED 由 Image.tsx 从 fragments.ts 导入（并与 FailedImage 共享）—— 全家族失败视觉语言一致。",
  "demo.docsB.imgRelFailedImage": "失败槽位本身对应的静态图块原语 FailedImage（适合非 React HTML 兜底）。",
  "demo.docsB.imgRelProgressive": "用于 LQIP/模糊渐进加载模式的 ProgressiveImage。",
  "demo.docsB.imgRelFallbackMedia": "展示图片失败槽位与灯箱上下文用法的 Image failure slot 页面。",
  "demo.docsB.imgRelLightbox": "当图片宫格需要点开可缩放画廊时使用的 LightboxRoot / LightboxViewer 家族。",
  "demo.docsB.imgExFailTitle": "带说明与自定义图形的确定性失败槽位",
  "demo.docsB.imgExFailWhy":
    '空 src="" 使 failed 初始即为 true（零网络依赖），立即渲染带 role="img" aria-label 的 MEDIA_FAILED 图块与默认/自定义图标。',
  "demo.docsB.imgExGridTitle": "被动 ImageGrid 图片墙（无按钮方块）",
  "demo.docsB.imgExGridWhy":
    "省略 onImageClick 会渲染不可聚焦的普通 <div> 方块；此处用内联 SVG data URI 组成 4 图宫格，无需任何网络请求即可显示图片。",
  "demo.docsB.roWhen":
    "Readouts & Text 是一组小型数值、计时、进度与排版原子的组合样张（Statistic、AnimatedNumber、Meter、ElapsedTime、Typewriter、Text），而非单一组件契约。各原子的完整属性请通过下方 Related 链接进入各自专页查看。",
  "demo.docsB.roVarNumbers":
    "数值指标组合：Statistic（标签+数值+单位+变化量）、AnimatedNumber（补间动画数值）与 Meter（比例填充）。",
  "demo.docsB.roVarTimeType":
    "计时与文字组合：ElapsedTime（实时计时）、Typewriter（逐字显现）与 Text（serif/sans/mono 字轨）。",
  "demo.docsB.roRelStatistic": "完整的 Statistic 属性（value/label/unit/delta/tone）与示例文档。",
  "demo.docsB.roRelAnimated": "AnimatedNumber 补间 duration/decimals/prefix/suffix 属性契约。",
  "demo.docsB.roRelElapsed": "ElapsedTime 的 from/to/running 计时规则。",
  "demo.docsB.roRelText": "Text 字号/色调/字体轨道的完整说明（Meter 比例条说明见 data/meter）。",
  "demo.docsB.rhWhen":
    "本页在同一活页记录运行界面头部家族：RunHeader（标题/计数/尾部行）、PhaseStrip（宏观阶段脊）、RunProcess（可折叠过程时间线壳）与 RunIntentRow（紧凑意图叙述行）。下方 API 表列 RunHeader 属性，其余契约在 types 与 behavior 中详述。",
  "demo.docsB.rhVarHeader":
    "RunHeader：组件图标（ComponentType）+ 标题（默认 h3）+ 可选等宽计数 + 尾部插槽组成的一行标题。",
  "demo.docsB.rhVarSpine":
    "PhaseStrip 宏观阶段脊：streaming/awaiting 当前项带实时 PingDot 胶囊，done 全绿对勾，stopped/error 前段绿色加当前警告步。",
  "demo.docsB.rhVarProcess":
    "RunProcess 过程折叠壳：Waypoints 图标 + 标签 + 中性计数 Badge + 琥珀轮次 Badge，右侧 meta/actions，内部是步骤时间线。",
  "demo.docsB.rhPropIcon":
    '组件类型引用（如 icon={ListTodo} 或接收 className/aria-hidden 的自定义函数组件）—— 不要传 ReactNode 元素 icon={<ListTodo/>}。RunHeader 会自己实例化为 <Icon className="size-4 shrink-0 text-ink-3" aria-hidden="true" />。',
  "demo.docsB.rhPropTitle": "标题内容（必填 ReactNode），以 text-sm font-semibold text-ink 渲染在语义标题标签内。",
  "demo.docsB.rhPropCount":
    '可选工具/步骤计数（string | number）。仅当 count !== undefined 且 count !== "" 时以 font-mono text-xs tabular-nums text-ink-3 渲染 —— count={0} 会显示 "0"。',
  "demo.docsB.rhPropTrailing":
    "固定在行尾部的额外实时内容（倒计时、状态元信息、胶囊）。直接渲染在 count 之后且无包裹容器 —— 想靠右对齐请在节点自身类名中加 ms-auto。",
  "demo.docsB.rhPropHeadingLevel":
    "语义标题标签选择：3（默认 h3，用于 h2 标题卡片内）、2（h2，直接位于页面 h1 下的顶层卡片）或 4（h4，嵌套子节）。永不输出 h1。",
  "demo.docsB.rhInheritClass":
    "RunHeader 的 className 合并到外层弹性行 div（flex items-center gap-2 px-1）上；RunProcess/PhaseStrip/RunIntentRow 的 className 各自合并到各自根容器。",
  "demo.docsB.rhTypesPs":
    "PhaseStrip 状态机取值：streaming/awaiting 当前段实时闪烁；done 全部变绿；stopped/error 已到达段为绿、当前段为警告色。",
  "demo.docsB.rhBehPhaseNull":
    "当 !current 或 segments.length === 0 时 PhaseStrip 返回 null —— 没有阶段事件的运行请省略 current，让下方时间线保持完整记录而不是显示一条死阶段脊。",
  "demo.docsB.rhBehPhaseStates":
    'PhaseStrip 状态细节：done 令 active = segments.length 使每段都渲染对勾（text-ok）+ text-ink-2 文字；failed（stopped/error）把索引 < active 的段画为完成，当前索引段用 text-warning 文字配 CircleStop（stopped）或 CircleAlert（error）图标；进行中状态（streaming 和 awaiting 的 live 都为 true）把当前段文字 + PingDot 包在带 -my-0.5 负边距的柔和琥珀 Badge 里，使各行外部行高完全一致。其余段为 text-ink-3 配空心 PingDot state="pending"。',
  "demo.docsB.rhBehPhaseConnect":
    "段间连接线是 w-5 h-px 细线（前段落地后 bg-accent-strong，未到达 bg-line，error 阶段右侧紧接的连接线为 bg-warning；transition-colors dur-slow）。active = segments.findIndex(s => s.key === current)：若 current 不匹配任何 segment.key，findIndex 返回 -1，所有段都会画成未到达待办 —— 务必传 segments 中存在的 current key。",
  "demo.docsB.rhBehPhaseSegmentsOf":
    './ai 导出的 phaseSegmentsOf(stage, t) 是纯阶段数组构造器：stage 为 "ideate" 时只返回单段 [{ key: "ideate", label }]（单阶段脊，绝不伪造三段）；为 "plan"、"research"、"write" 时返回三段主干 [plan, research, write]；未知或空 stage 返回 []（使 PhaseStrip 渲染 null）。标签通过 t 翻译（传 useZjT() 的 zjT）；省略 t 时回退为原始目录键字符串（如 ai_phase_plan）。',
  "demo.docsB.rhBehProcessState":
    "RunProcess 开合生命周期：当 open !== undefined 时为受控（isOpen = open ?? uncontrolledOpen；onOpenChange 在受控与非受控两种模式下点击切换都会触发）。非受控初始开合为 defaultOpen ?? streaming。自动开合 effect 跳过受控模式且跳过首次挂载（prevStreamingRef 初始等于 streaming）：streaming 从 false→true 时重置 manualRef=false 并自动展开非受控面板；从 true→false 时仅当 collapseOnSettle（默认 true）且 !manualRef.current（用户在本次运行中从未手动点过折叠）时才自动收起。手动切换会置 manualRef=true，因此结算时绝不会把读者主动展开的时间线收走。",
  "demo.docsB.rhBehProcessDom":
    'RunProcess DOM 细节：根 <section aria-busy={streaming || undefined} className={cn("min-w-0", className)}>（非 streaming 时省略 aria-busy 属性）。折叠开关是 Button variant="bare" aria-expanded={isOpen}，内部有（icon ?? Waypoints —— streaming 时 text-accent 否则 text-ink-3）、truncate 标题与旋转 ChevronDown；callCountLabel（neutral soft Badge）和 roundLabel（accent soft tabular-nums Badge）位于按钮外侧旁边。meta 容器带 ms-auto；actions 容器仅在 !meta 时带 ms-auto。主体包在 rounded-field bg-surface-2/40 p-2 内的 <Collapse open={isOpen} unmountAfterHide={false}> 中：只要被打开过一次，收起后主体仍保留在 DOM 里（以 grid-template-rows 0fr / opacity-0 折叠，且折叠容器带 inert 与 aria-hidden="true"；不同于 CapList 传 unmountAfterHide 在 DUR.base 后卸载尾部）；而自初始挂载起从未打开过的面板，Collapse 在首次打开前直接返回 null。可选 (empty && emptyText) 占位行在 children 之后渲染。',
  "demo.docsB.rhBehIntent":
    'RunIntentRow({ children, icon?, muted = false, className })：flex items-start gap-1.5 px-1 py-0.5 行，前置默认 Lightbulb（mt-1 size-3 text-ink-3，muted 时 opacity-50 —— 自定义 icon 节点不会被 muted 自动调暗）与正文 div（min-w-0 flex-1 text-control leading-relaxed dir="auto"，默认 text-ink-2、muted 时 text-ink-3）。text-control 是紧凑 13px token 档，刻意比 16px 正文答案更轻。',
  "demo.docsB.rhRelPingDot": "嵌在 PhaseStrip 当前段与待办段里的 PingDot 状态指示灯。",
  "demo.docsB.rhRelRunFooter": "阶段完成后总结模型、token 用量、结束原因和守卫截停的 AiRunFooter 结算尾行。",
  "demo.docsB.rhRelCallRow": "填充在运行标题下方时间线里的单条工具调用行 CallRow。",
  "demo.docsB.rhRelSteps": "面向用户操作流程（结账/配置）的竖向 Steps 步骤条，区别于实时流式宏观阶段脊。",
  "demo.docsB.rhExHeaderTitle": "组件图标 RunHeader 配合 PhaseStrip 阶段脊",
  "demo.docsB.rhExHeaderWhy":
    "icon={ListTodo} 传组件引用；headingLevel={4} 让标题层级嵌套在示例卡 h3 之下；trailing 自带 ms-auto 靠右；PhaseStrip 显示 research 阶段进行中。",
  "demo.docsB.rhExStatesTitle": "诚实截停与完整完成阶段脊对比",
  "demo.docsB.rhExStatesWhy":
    "stopped/error 状态把当前段标为警告色、前段保持绿色（绝不全部画绿）；done 把所有段标为已完成。",
  "demo.docsB.rhExProcessTitle": "内嵌意图叙述行的 RunProcess 过程壳",
  "demo.docsB.rhExProcessWhy":
    "defaultOpen 让可折叠时间线初始展开，带中性 callCountLabel Badge 与 RunIntentRow 叙述行（当前想法与 muted 过期笔记对比）。",
  "demo.docsB.pdWhen":
    "PingDot 是运行中“正在发生”的指示小圆点 —— 流式期间实心核外扩光圈、稳定后静止的琥珀实心核，以及未到达待办工作的空心灰圈。",
  "demo.docsB.pdVarActiveLive": 'state="active" + live={true}（默认）：实心琥珀核加扩散光圈（在动效允许时）。',
  "demo.docsB.pdVarSettled":
    'state="active" + live={false}：已稳定运行 —— 静止实心琥珀核，DOM 中完全没有光圈节点（绝不残留动画）。',
  "demo.docsB.pdVarPending":
    'state="pending"：空心灰边圆点（size-1.5 border border-ink-3 bg-transparent），表示尚未到达的工作。',
  "demo.docsB.pdPropState": '圆点状态："active"（默认琥珀圆点，可带光圈）或 "pending"（空心灰点）。',
  "demo.docsB.pdPropLive": "运行是否正在流式输出（默认 true）。只控制 active 圆点的光圈渲染；对 pending 圆点无效。",
  "demo.docsB.pdInheritClass":
    "className 合并的根节点尺寸随状态不同：pending 合并在 6px 圆点 span 自身上，active 合并在外层 12px 包裹 span（size-3 relative flex）上。请只用 className 调外边距/间距，切勿用 size-* 覆盖（会破坏内部圆核定位）。",
  "demo.docsB.pdBehAria":
    '每个 PingDot 元素都带 aria-hidden="true"（内部嵌套 span 也都是 aria-hidden）—— 纯视觉装饰。务必搭配可见文字标签或父级无障碍名称（如上方 Playground 的行内标签）。',
  "demo.docsB.pdBehHaloGate":
    "光圈在 JSX 中条件渲染（live && motionAllowed ? <span animate-ping/> : null），motionAllowed 来自 useMotionAllowed() —— 因此已结算运行（live=false）与减弱动效 / data-motion=off 档位会彻底不渲染光圈 DOM 节点，而不是用 CSS 藏起来。",
  "demo.docsB.pdBehHaloBox":
    "源码中的几何细节：animate-ping 会把绘制尺寸放大到 2 倍，若光圈层本身 12px 就会溢出盒子 6px，被 overflow-hidden 行或相邻元素裁掉。PingDot 在 12px（size-3）容器内放 6px（size-1.5）光圈，使峰值扩散时刚好落在 12px 容器边界上而绝不裁切。",
  "demo.docsB.pdRelRunHeader": "在活跃与待办阶段内嵌 PingDot 的运行标题与 PhaseStrip 家族。",
  "demo.docsB.pdRelRunFooter": "实时指示灯转为静止后展示结算结局的 AiRunFooter 尾行。",
  "demo.docsB.pdRelProgressBar": "适合页面级加载而非行级存活指示的 ProgressBar 顶部进度条替代方案。",
  "demo.docsB.pdExTitle": "并排展示实时、稳定与待办三种圆点",
  "demo.docsB.pdExWhy":
    "三种带可见文字标签的状态并排展示（文字在 aria-hidden 圆点外）；只有 live 的 active 状态渲染 animate-ping 光圈。",
  "demo.docsB.dpWhen":
    "DebugPane 是用于工具调用参数与执行器原始回执的机器声部滚动面板 —— READ_PANE 盒式底面配悬停/聚焦/触屏可见的 CopyButton 角落按钮，绝不用答案正文的排版样式。",
  "demo.docsB.dpVarDir":
    'dir："ltr"（默认，适合代码/JSON 参数）或 "auto"（适合含混排或从右向左文字的自然语言回执 —— 由浏览器双向文本算法决定对齐）。',
  "demo.docsB.dpVarError":
    "error={true}：只把正文文字颜色改为 text-danger，底面仍是安静的 surface-2（不加红底也不加红边框）。",
  "demo.docsB.dpPropLabel":
    '面板上方的小号暗色说明标签（如 "Arguments" / "Raw feed"），以 text-xs font-medium text-ink-3 的 <div> 渲染（不是标题标签）。',
  "demo.docsB.dpPropContent":
    "面板文本字符串（预先格式化好的 JSON 或原始回执文本）。按原样以 whitespace-pre-wrap 显示，复制按钮也复制完全相同的原文。",
  "demo.docsB.dpPropDir": '滚动面板上的 dir 文本方向属性："ltr"（默认）或 "auto"。',
  "demo.docsB.dpPropMaxH":
    '经 cn() 合并的 Tailwind max-height 工具类字符串（默认 "max-h-40"）。请传 "max-h-24" 或 "max-h-96" 这类类名 —— 传 "120px" 这种 CSS 数值不是有效 Tailwind 类，不会生效。',
  "demo.docsB.dpPropError":
    "错误样式开关（默认 false），在 READ_PANE 之后追加 text-danger 从而覆盖 READ_PANE 的 text-ink-2。",
  "demo.docsB.dpPropChildren":
    '可选附加内容，渲染在面板/复制按钮盒子下方（如 "web.search · 480 ms" 等宽耗时行），位于 group/debug 悬停区域之外。',
  "demo.docsB.dpInheritClass":
    'className 合并到最外层 <div className={cn("mt-1", className)}>（同时包裹 label 和 children）上，而不是内部滚动盒上。',
  "demo.docsB.dpBehPane":
    '滚动面板类为 cn(READ_PANE, maxH, "overflow-y-auto overscroll-contain", error && "text-danger") 并带 dir={dir}：READ_PANE 提供 rounded-lg bg-surface-2/50 py-2 ps-3 pe-10 text-xs leading-relaxed whitespace-pre-wrap break-words text-ink-2 —— pe-10 预留右端空间使文字不压到角落复制按钮下，overscroll-contain 防止滚到底后滚轮串联滚动整页。',
  "demo.docsB.dpBehCopy":
    '角落 CopyButton 绝对定位在 end-2 top-2 z-10，使用不透明 bg-surface rounded-lg shadow-card 小底座，属性 value={content}、variant="icon"、shape="square"、size="sm"、feedback="toast"、label=t("copy.idle")。静止时 opacity-0 且 pointer-events-none，仅在 group-hover/debug、group-focus-within/debug 或 focus-visible 时变为 opacity-100 pointer-events-auto —— 因为它绑定具名 group/debug，悬停外层工具 CallRow 的 group 绝不会误点亮内部调试复制按钮。',
  "demo.docsB.dpBehTouch":
    "触屏与键盘可达性：focus-visible / group-focus-within 为键盘用户显示复制按钮，而 [@media(pointer:coarse)] 规则让它在没有悬停能力的触屏/粗指针设备上始终可见可点 —— 绝不制造看不见的悬停陷阱。复制反馈 toast 与失败提示由 CopyButton 内部负责。",
  "demo.docsB.dpMatSummary":
    "DebugPane 刻意使用内凹的机器声部视觉：哑光 bg-surface-2/50 READ_PANE 盒配 12px 舒适行高文字，而角落 CopyButton 底座是不透明 bg-surface 纸面，使底下的字符绝不会透过按钮显出来。",
  "demo.docsB.dpMatReadPane":
    "READ_PANE = rounded-lg bg-surface-2/50 py-2 ps-3 pe-10 text-xs leading-relaxed whitespace-pre-wrap break-words text-ink-2 —— 与 ThinkPane 共享的家族片段。",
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
    "OverviewCard 是落在哑光 PAPER_CARD 纸面上的 AI Overview 答案卡 —— 包含流式思考/答案分流、过程 RunProcess 折叠、带引用的答案正文、由尾部元数据哨兵生成的结算尾行与可选追问输入区。OverviewTrigger 是它的展开/收起触发按钮。",
  "demo.docsB.ovVarPhases":
    'OverviewPhase 取值为 "idle" | "streaming" | "done" | "error"：streaming 在答案 token 落地前实时展示思考，done 显示结算尾行与追问区，error（或 done 时既无思考也无答案）视为失败。',
  "demo.docsB.ovVarTrigger":
    'OverviewTrigger 的 hasContent 决定展开语义：有内容时显示 ChevronDown、aria-expanded 与 aria-controls="ai-answer-card"；无内容时只是普通动作按钮，不带箭头也不带 aria-expanded。',
  "demo.docsB.ovVarStateShape":
    "state（OverviewState）是宿主 useOverview 返回的完整受控运行契约 —— 卡片自身从不发起请求或启动运行；state 中的 start/toggle/regenerate/reset 回调全部由宿主拥有。",
  "demo.docsB.ovPropState":
    "必填 OverviewState 对象（{ phase, query, text, open, error, threadId, steps, start, toggle, regenerate, reset }）。text 是包含思考标记与尾部元数据哨兵的流式协议文本；steps 驱动 RunProcess 过程折叠。",
  "demo.docsB.ovPropSourceMeta":
    "供答案与思考面板中引用角标/链接使用的来源元数据数组 AiSourceMeta[]（省略时默认 []）。",
  "demo.docsB.ovPropOnCite":
    "引用点击回调 (index: number) => void，接入正文引用标记与来源胶囊，让宿主滚动定位或打开对应来源卡片。",
  "demo.docsB.ovPropQ":
    '原始查询字符串：在 phase === "done" 且 q 为真值时启用答案下方的追问区块（使用 renderFollowup 插槽或内置 SearchBox 表单）。',
  "demo.docsB.ovPropHost":
    '可选 Pick<AiHost, "followupThread"> —— 追问提交会调用 host?.followupThread(state.threadId, { q, mode, attachments })（q 已去首尾空格）。不传 host 时内置追问提交不会发出任何后续线程请求。',
  "demo.docsB.ovPropRenderFollowup":
    "可选渲染函数 (submit) => ReactNode，用宿主自己的输入区替换内置追问表单，同时复用 OverviewCard 提供的 submit 提交函数。",
  "demo.docsB.ovInheritClass":
    "OverviewCardProps 没有 className 属性（根卡片固定为 #ai-answer-card 内的 PAPER_CARD p-4）。OverviewTrigger 同样没有 className 属性 —— 需要调整摆放时请样式化外层容器。",
  "demo.docsB.ovBehSplit":
    'OverviewCard 内部的流解析：extractRunMeta(state.text) 把尾部元数据哨兵剥离为 { meta, text: bareText }，使哨兵绝不出现在正文里；随后 splitAnswerStream(bareText) 拆出 { think, answer, thinking }。思考折叠在 thinkLive（streaming && thinking && !hasAnswer）时默认展开，思考结束或答案开始后收起为纯 chat.thought 标签（不显示思考内容预览）；getLatestReasoningLine 单行预览仅在 thinkLive 期间被手动收起时出现，当 phase 再次变为 "streaming" 时，effect 会把手动 thinkForced 重置回 null。',
  "demo.docsB.ovBehProcess":
    '过程折叠默认状态 processOpen = processForced ?? (streaming && !hasAnswer)（答案落地前的流式期自动展开，答案出现后让位给答案，除非用户手动切换过）。当 state.steps.length > 0 时渲染 RunProcess，callCountLabel 为 已完成step数/steps.length（status === "done" 的步数），在 streaming && !hasAnswer 期间 meta 位放实时 PingDot，步条目按家族工具视图语法渲染。',
  "demo.docsB.ovBehFooterFollow":
    '在 phase === "done" 时：当 !failed 且存在 meta 哨兵，卡片渲染 AiRunFooter 并传入 meta.finish/model/tokensPerSecond/usage（OverviewCard 此处不传 haltReason，只传这四个字段）。仅当 q 为真值时显示追问区块，外层带 zjs-print-hide 与圆角约束（把宿主 rounded-2xl、rounded-3xl 与 rounded-sheet 子类统一收束为 rounded-field 以保持卡片同心圆角）。默认内置表单使用 SearchBox variant="field" format="text" singleLine={false} 并自带捕获阶段 Enter 处理（!shiftKey 且非输入法组合态时 Enter 提交，Shift+Enter 换行）加金色提交按钮。',
  "demo.docsB.ovBehIdUnique":
    'OverviewCard 硬编码外层 id="ai-answer-card"，OverviewTrigger 硬编码 aria-controls={hasContent ? "ai-answer-card" : undefined} —— 同一文档只应挂载一个 OverviewCard 以保证 DOM id 唯一和 aria-controls 有效。OverviewTrigger 文字随 phase 切换：streaming 用 t("ai_overview_running")、error 用 t("ai_overview_failed")、其余用 t("ai_overview")。',
  "demo.docsB.ovBehBench":
    "上方 Playground 手工构造 OverviewState，用脚本化 OVERVIEW_RUN 定时器模拟流（Replay / Fail / Reset 按钮 + OverviewTrigger + Collapse），并用宿主受控的 Collapse open 包住卡片 —— 说明 OverviewCard 只消费 state，折叠外壳与定时器归宿主管理（OverviewCard 自身输出完整内容主体，外层 Collapse 由宿主控制）。",
  "demo.docsB.ovMatSummary":
    "OverviewCard 是棉纸上的阅读内容：平直 PAPER_CARD 纸面光学与接触阴影、编辑部答案排版与 print-hide 控件 —— 绝不在答案文字下垫毛玻璃。",
  "demo.docsB.ovMatPaper":
    'PAPER_CARD = rounded-card bg-paper paper-optics shadow-card —— 用于 OverviewCard 内层卡片盒（cn(PAPER_CARD, "p-4")）。',
  "demo.docsB.ovMatTrigger":
    'OverviewTrigger 在 Button variant="bare" 上使用 META_TOGGLE（inline-flex min-h-6 items-center gap-1 text-control transition-colors hover:text-ink）—— 安静的元信息行展开按钮。',
  "demo.docsB.ovMatFrag":
    "PAPER_CARD 与 META_TOGGLE 均为 src/styles/fragments.ts 导出的真实片段（分别用于 OverviewCard.tsx 与 OverviewTrigger.tsx）。",
  "demo.docsB.ovRelFooter": "当 OverviewCard 结算且携带尾部运行元数据时，内部挂载的 AiRunFooter 结算尾行。",
  "demo.docsB.ovRelSources": "与 Overview 来源编号配套的 Sources 来源栏，支持被引过滤与引用定位展开。",
  "demo.docsB.ovRelDecisions": "运行侧栏中记录校准门禁/评审判断的 DecisionsCard。",
  "demo.docsB.ovRelRunHeader": "OverviewCard 内部组合使用的 RunHeader、PhaseStrip 与 RunProcess 基础构件。",
  "demo.docsB.dcWhen":
    "DecisionsCard 把校准决策/评审判断（循环门禁或 evaluate 工具结果）渲染为最新在前的判断列表，带校准 4px 阈值仪表、结论徽章和可折叠证据正文。",
  "demo.docsB.dcVarCalibrated":
    "校准视图（decision.view.items + threshold）：4px ScoreGauge 比例条配墨色阈值刻度线与 pass/warn/fail 填充色。",
  "demo.docsB.dcVarLegacy":
    "旧格式/原始答案（无 view 的 answer / record / record_questions）：normalizeDecisionView 归一化 noul/choice/score 原始值，绝不编造分数或阈值。",
  "demo.docsB.dcPropDecisions":
    "按时间先后追加顺序（最旧在前）排列的 AiDecision 数组：DecisionsCard 会把映射后的副本反转成最新在前显示（decisions.map(...).reverse()）—— 请传原始时间顺序。空数组直接返回 null。",
  "demo.docsB.dcPropThreshold":
    "可选来自真实配置的兜底门禁阈值（0..1）—— 仅作兜底（条目/decision/view 自带阈值优先；ratioOf 负责比例归一）。绝不会默认补成 0.5。",
  "demo.docsB.dcPropLabels":
    "可选 { showMore?: string; showLess?: string }，透传给超过 4 条决策时的 CapMoreButton（否则用内置目录文案）。",
  "demo.docsB.dcPropOnCite":
    "引用定位处理函数 (n: number) => void：只有传入 onCite 时，Citation 角标才获得 onClick={() => onCite(n)}（否则为被动角标）。",
  "demo.docsB.dcInheritClass":
    'className 合并到根 <section aria-label={t("ai_decisions_card")} className={cn("mb-5", className)}> 上 —— 注意默认自带 mb-5 底部外边距。',
  "demo.docsB.dcBehHeadCap":
    '头部与封顶：RunHeader 显示 Scale 图标、t("ai_decisions_card") 标题、count={decisions.length}，且当存在受评条目（status 为 pass/warn/fail）时在尾部显示汇总 Badge（failCount > 0 为 danger，否则 warnCount > 0 为 warning，否则 ok；带 ms-auto）展示 通过数/受评数。初始只显示 head = ordered.slice(0, 4)；尾部包在 <Collapse open={expanded} unmountAfterHide>（收起动画后卸载尾部）中，由 useCapExpand(decisions.length, 4) 与 CapMoreButton 驱动。',
  "demo.docsB.dcBehOpenKey":
    '单开手风琴行为：内部 openKey state（string | null，初始 null）记录当前展开的那一条决策 —— 点击另一行会收起前一行（open={openKey === key}）。行 key 取 decision.id ?? (decision.purpose + "-" + originalIndex)，反转顺序后 key 依然稳定。',
  "demo.docsB.dcBehGauge":
    'ScoreGauge 渲染在折叠按钮 <button> 之外，使 role="meter" 绝不会藏进按钮的表现型子节点中。它把有限数值 score/threshold 钳制到 0..1，仅在两者都缺失时返回 null。轨道为 h-1 w-full bg-surface-2，带 role="meter"、data-decision-gauge、aria-valuemin=0、aria-valuemax=100、aria-valuenow=Math.round(score01*100)、含阈值说明的 aria-valuetext，填充用 scaleX(score01) 变换并按 status 着色（pass bg-ok、warn bg-warning、fail bg-danger、其他 bg-accent-strong）。阈值刻度是位于 left: threshold01 * 100% 处的 aria-hidden data-threshold-marker（w-0.5 bg-ink）。当只有阈值没有分数时，轨道渲染但不带 role="meter"，仅显示阈值文本。',
  "demo.docsB.dcBehCalibrate":
    "校准诚实原则（decisionView.ts）：绝不编造协议数据中没有的阈值（绝不默认补 0.5）、极性或数值分数 —— 缺失的 threshold/polarity/score 保持 undefined，UI 因此省略仪表或刻度而不虚构数值。视图级结论（high/mixed/low）仅在同时存在数值分数与真实阈值时计算：delta = score - threshold，VERDICT_MARGIN = 0.1（delta >= 0.1 为 high，delta <= -0.1 为 low，介于中间为 mixed；against 极性反转方向），否则采用生产者显式给出的 verdict 字符串。阈值优先级先取条目/decision/record 自带阈值再取属性兜底 threshold。",
  "demo.docsB.dcBehBodyImages":
    "展开的 DecisionBody 渲染问题/目标上下文、结构化或旧格式结论行（传 onCite 时带可点击 Citation 角标），并在 decision.images.length > 0 时通过 DecisionImages 渲染视觉证据缩略图。",
  "demo.docsB.dcMatSummary":
    "DecisionsCard 采用运行侧栏纸面控件语言：RunHeader 章节标题、SURFACE_CELL 行底盒与 4px 实色 token 仪表条（bg-ok/bg-warning/bg-danger/bg-accent-strong）配 2px 墨色阈值刻度线 —— 不用玻璃。",
  "demo.docsB.dcMatCell":
    "SURFACE_CELL = rounded-field border border-line bg-surface —— DecisionsCard 条目内部使用的实色表面盒。",
  "demo.docsB.dcMatGauge":
    "ScoreGauge 4px 轨道 h-1 rounded-full bg-surface-2，填充以 origin-left（rtl:origin-right）scaleX 变换并带 dur-base ease-standard 过渡 —— 纯合成器变换动画。",
  "demo.docsB.dcMatFrag": "SURFACE_CELL 由 DecisionsCard.tsx 从 fragments.ts 导入；状态色严格映射语义 token。",
  "demo.docsB.dcRelOverview": "其研究循环可能产出门禁判断的 AI Overview 卡片 OverviewCard。",
  "demo.docsB.dcRelCallRow": "表示决策背后单次工具调用的工具调用行 CallRow。",
  "demo.docsB.dcRelRunFooter": "决策与运行结算后总结 token 消耗与结束状态的运行尾行 AiRunFooter。",
  "demo.docsB.dcRelSources": "DecisionsCard 的引用角标通过 onCite 跳转定位的来源栏 AiSearchSources。",
  "demo.docsB.dcExCalibratedTitle": "带真实阈值的校准门禁条目",
  "demo.docsB.dcExCalibratedWhy":
    '两条带 view.items score/threshold/status 的记录渲染带 data-threshold-marker 刻度与 pass/warn 配色的 role="meter" 仪表（2 条保持在 4 条封顶内不触发更多按钮）。',
  "demo.docsB.dcExNoThresholdTitle": "省略阈值时不虚构刻度",
  "demo.docsB.dcExNoThresholdWhy":
    "有分数但无阈值的条目完全不渲染 data-threshold-marker（阈值绝不默认取 0.5）—— 只有来自真实配置时才传 threshold 属性。",
  "demo.docsB.arfWhen":
    "AiRunFooter 是从协议运行字段（finish、model、AiUsage、haltReason、tokensPerSecond）映射到家族 UsageFooter 尾行的 AI 域适配器 —— 负责把协议词汇翻译为本地化文案、图标和结局色调。",
  "demo.docsB.arfVarFinish":
    "finish 结局映射：stop 为 ok、length 为 warn、content_filter / refusal 为 danger、tool_calls 为 neutral，其他非 stop 非空字符串带原因显示为 warn。",
  "demo.docsB.arfVarHalt":
    "haltReason（如 stalled / time_budget / round_budget / loop_detected）会变成带 Flag 图标的警告守卫提示（完整说明在 Tooltip）—— 即使 finish 为 stop 也绝不静默吞掉。",
  "demo.docsB.arfPropFinish":
    '协议结束原因字符串（如 "stop"、"length"、"content_filter"、"refusal"、"tool_calls"，或其他非 stop 字符串映射为警告结局）。',
  "demo.docsB.arfPropModel":
    "模型名称字符串，非空时渲染在 UsageFooter 的柔和模型胶囊中（BrainCircuit 图标 + 模型标题提示）。",
  "demo.docsB.arfPropUsage":
    "汇总 AiUsage 对象（必填键 input、output、thoughts、cached、cache_write，外加可选 research/write/gates/rerank/decision/embedding 桶）。驱动各 token 指标簇。",
  "demo.docsB.arfPropTps":
    "纯生成输出吞吐率（输出 token 数 / 生成窗口秒数），渲染为 N tok/s —— 仅当 tokensPerSecond > 0 时追加（0 或负值会被忽略）。",
  "demo.docsB.arfPropHalt":
    "机器截停原因键（stalled / time_budget / round_budget / loop_detected 家族），经 haltLabelText（行内短标签）与 haltReasonText（Tooltip 详情）映射，配 text-warning 的 Flag 图标。",
  "demo.docsB.arfTypesUsage":
    "AiUsage 核心结构：input 与 output 为总 token 数；cached 在 input 为真值时附带命中率 % = Math.min(100, round(cached/input*100))；thoughts/cache_write/各桶仅在为真值时渲染。",
  "demo.docsB.arfInheritClass":
    "AiRunFooterProps 没有 className 属性（五个属性全是数据字段）。底层 UsageFooter 外层行固定为全宽 min-w-0 且带 zjs-print-hide。",
  "demo.docsB.arfBehNull":
    "当 !finish && !usage && !model && !haltReason（四者全缺/为假）时返回 null —— 即使单独传了 tokensPerSecond 也不会渲染（要让 tokensPerSecond 出现必须同时传 model、usage、finish 或 haltReason 之一）。",
  "demo.docsB.arfBehSegments":
    "usage 为真值时的指标段顺序：input（ArrowUp + formatTokens）、output（ArrowDown + formatTokens）、thoughts（Brain，真值时）、cached（Database + formatTokens(cached)，当 usage.input 为真值时附加 (X%) —— 命中率分母仅为总输入）、cache_write（DatabaseZap，真值时）、rerank（ArrowUpDown token 数）、decision（Scale token 数，当 decision.output 为真值时附带 +output 后缀）、embedding（Network token 数）；最后当 tokensPerSecond > 0 时追加吞吐段。所有段标签经 asAiTranslate(useZjT()) 取内置 i18n。",
  "demo.docsB.arfBehAdapterOnly":
    "AiRunFooter 自身不写任何展示层标记 —— 它只组装 { model, segments, halt, outcome } 并 100% 委托给 <UsageFooter .../>（横向滚动、Tooltip 包裹与 zjs-print-hide 全部集中在同一个共享行组件里）。",
  "demo.docsB.arfRelUsageFooter": "AiRunFooter 全部渲染所委托给的家族 UsageFooter 行组件。",
  "demo.docsB.arfRelOverview": "当存在尾部元数据且 phase 为 done 时内嵌 AiRunFooter 的 OverviewCard。",
  "demo.docsB.arfRelRunHeader": "位于运行尾行上方的运行卡片标题 RunHeader 家族。",
  "demo.docsB.arfExFinishTitle": "正常 stop 带吞吐对比 length 截断警告",
  "demo.docsB.arfExFinishWhy":
    "完整的 AiUsage 对象（含 thoughts/cached/cache_write 必填键）生成 token 指标段，stop 行附带 38.4 tok/s 吞吐，length 行显示警告结局。",
  "demo.docsB.arfExHaltTitle": "stop 结束旁的守卫截停说明",
  "demo.docsB.arfExHaltWhy":
    '即使 finish 为 stop，haltReason="time_budget" 也会叠加警告守卫 Flag 标签（完整句子在 Tooltip），证明截停提示绝不会被吞掉。',
  "demo.docsB.tpWhen":
    "ThinkPane 是聊天 ThinkBlock 与 AI ThinkScroll 共享的机器声部推理面板 —— 抖动缓冲平滑显现、会让位于读者滚动的尾跟随、实时渐隐遮罩/光标与悬停显现的复制按钮。",
  "demo.docsB.tpVarLive":
    "active={true}：面板上 aria-busy=true、实时渐隐遮罩（zjs-think-live-mask）、细光标（.zj-think-caret），且 autoScroll 为真时开启尾跟随。",
  "demo.docsB.tpVarSettled":
    "active={false}：结算模式 —— useStreamReveal 把剩余缓冲平滑追平到最终文本，无光标无遮罩，省略 aria-busy。",
  "demo.docsB.tpVarMd":
    "markdown={false}（默认）渲染纯文本 pre-wrap；markdown={true} 渲染 StreamingBlocks 富 markdown 推理，但复制按钮仍复制原始纯文本。",
  "demo.docsB.tpPropActive": "推理流是否仍在增长 —— 控制 aria-busy、实时遮罩、光标、平滑显现结算标志和尾跟随。",
  "demo.docsB.tpPropText":
    "推理文本字符串。组件内部先 trim（const trimmed = text.trim()）—— 平滑显现、复制内容与空值判断都基于去首尾空白后的文本。",
  "demo.docsB.tpPropMaxH":
    '滚动面板上的 Tailwind max-height 工具类（默认 "max-h-40"，ZJSearch ThinkScroll 档位）—— 请传 Tailwind max-h-* 类名而非像素数值。',
  "demo.docsB.tpPropAutoScroll":
    "尾跟随开关（默认 true）：仅当 active && autoScroll 同时为真时通过 useTailFollow 跟随底部（读者手动滚离底部时会自动让位）。",
  "demo.docsB.tpPropMarkdown":
    "通过 StreamingBlocks 把推理文本解析为 markdown（默认 false = 纯文本）。开启时加 whitespace-normal 覆盖 READ_PANE 的 whitespace-pre-wrap。",
  "demo.docsB.tpPropMdComp":
    "传给 StreamingBlocks components 的 markdown 渲染器组件覆盖表（与答案正文相同的映射结构 —— 引用、链接、表格、代码）。",
  "demo.docsB.tpPropTransformMd":
    "预渲染转换函数 (text: string) => string，在传给 StreamingBlocks 前作用于平滑文本（如引用链接改写）；CopyButton 仍复制未转换的原始 trimmed 文本。",
  "demo.docsB.tpPropRenderText":
    "平滑文本的自定义富渲染函数 (text: string) => ReactNode —— 优先级同时高于 markdown 和默认纯文本（renderText ? renderText(smooth) : markdown ? ... : smooth）。",
  "demo.docsB.tpInheritClass":
    'className 合并到外层相对定位容器 <div className={cn("group/think relative min-w-0", className)}> 上，而不是滚动面板本身。',
  "demo.docsB.tpBehReveal":
    '平滑显现管线：smooth = useStreamReveal(trimmed, !active, "balanced") —— active 时按 balanced 预设平滑释放缓冲增量、限制滞后；!active 时第二参数 immediate=true 立即收敛。settled = !active && smooth === trimmed 传给 StreamingBlocks，使 markdown 增量块冻结只在完全结算后进行。',
  "demo.docsB.tpBehCopy":
    'CopyButton 仅在 trimmed 非空时渲染（空文本不挂载任何复制按钮）：位于 end-2 top-2 的 size-7 rounded-lg bg-surface/90 角标，value={trimmed}，label=t("copy")。默认 opacity-0 隐藏，只在具名 group/think 悬停、group-focus-within/think 或 focus-visible 时显现（外层 group 不会误触发）。',
  "demo.docsB.tpBehPaneClasses":
    '滚动面板类按 cn(READ_PANE, "overflow-y-auto overscroll-contain ps-3 text-ink-3", markdown && "whitespace-normal", maxHeightClassName, active && "zjs-think-live-mask") 合并并带 dir="auto" —— 文字默认是较浅的 ink-3（比答案墨色更暗一档），落在 READ_PANE 底上。',
  "demo.docsB.tpMatSummary":
    "ThinkPane 共享家族机器声部 READ_PANE 底面（bg-surface-2/50、12px 字、pe-10 复制避让）并配更暗的 ink-3 文字，使推理内容在视觉上退到答案正文之后。",
  "demo.docsB.tpMatRead":
    "READ_PANE 基础盒加 ThinkPane 覆盖（ps-3 text-ink-3、overflow-y-auto overscroll-contain 与 maxHeightClassName）。",
  "demo.docsB.tpMatFrag": "READ_PANE 由 ThinkPane.tsx 从 src/styles/fragments.ts 导入 —— 与 DebugPane 使用同一片段。",
  "demo.docsB.tpRelRunHeader": "用于多步研究的过程折叠壳 RunProcess，ThinkPane 可放在折叠层内显示推理。",
  "demo.docsB.tpRelOverview": "内部将流文本拆分为思考预览/面板与答案主体的 OverviewCard。",
  "demo.docsB.tpRelDebugPane": "同样基于 READ_PANE 底面、默认 ltr 用于原始工具参数/JSON 的 DebugPane。",
  "demo.docsB.tpExTitle": "结算态纯文本推理面板",
  "demo.docsB.tpExWhy":
    "active={false} 结算文本配合更紧的 maxHeightClassName 限高 —— 纯文本 pre-wrap 输出，带角落复制按钮且无实时光标。",
  "demo.docsB.crWhen":
    "CallRow 是共享的工具调用行骨架：状态图标 + 工具图标、截断标签、右对齐的指标/耗时等宽簇、折叠开关与可选相邻的 BUG 调试按钮。本页的 CallResults/DebugArgs/DebugFeed 补全协议结果展示面。",
  "demo.docsB.crVarExpandable":
    "expandable = Boolean(children) && Boolean(onToggle)：只有 children 和 onToggle 同时存在时才渲染带 aria-expanded 和箭头的 Button 及折叠体 —— 否则渲染纯展示 div（绝不做死按钮）。",
  "demo.docsB.crVarStatus":
    "status 状态：pending（动效允许时标签带流光）、ok、approval、interrupted、duplicate、error（危险色文字，且未传 metric 时带默认失败尾注）。",
  "demo.docsB.crVarDebug":
    "debuggable 在折叠开关旁边（而非内部）显示一个 IconButton 调试虫按钮；debugContent 放在独立的 Collapse 里，与正文折叠互不耦合。",
  "demo.docsB.crPropStatus":
    'CallRowStatus 联合类型："pending" | "ok" | "approval" | "interrupted" | "duplicate" | "error"。',
  "demo.docsB.crPropIcon":
    '工具自身图标的 ReactNode（如 <Search className="size-3.5 shrink-0" />），渲染在 CallStatusIcon 之后（与 RunHeader 不同，CallRow 的 icon 是节点而不是组件类型）。',
  "demo.docsB.crPropLabel":
    '人类可读工具摘要标签（必填 ReactNode）—— 包在 min-w-0 flex-1 truncate text-start dir="auto" 的 span 中（当 status === "pending" 且 motionAllowed 时再套一层 SHIMMER_TEXT 流光 span）。',
  "demo.docsB.crPropMetric":
    '右对齐结果指标字符串（"12 hits"、"128×212"）。显式 metric 会覆盖默认结算状态尾注（metric ?? settledText）。',
  "demo.docsB.crPropMs":
    "调用耗时毫秒数，经 formatMs 格式化后显示在 min-w-[3.75rem] text-end 等宽 span 中（有 rowMetric 时中间加 · 分隔点）。",
  "demo.docsB.crPropOpen":
    "正文折叠展开标志（默认 false）—— 控制正文 Collapse open、箭头 rotate-180 与行 aria-expanded。",
  "demo.docsB.crPropOnToggle": "正文折叠切换回调 —— 必须与 children 同时提供行才可展开（没有它就不会渲染展开按钮）。",
  "demo.docsB.crPropChildren": "放在正文 Collapse 里的结果体内容（仅在 expandable 即同时传 onToggle 时渲染）。",
  "demo.docsB.crPropDebuggable":
    "显示 BUG 调试 IconButton（默认 false）—— 只要 debuggable 为真就显示，与是否可展开正文无关。",
  "demo.docsB.crPropDebugOpen":
    "调试面板可见标志（默认 false）—— 控制调试 IconButton 的 active 态与 debugContent 的 Collapse open。",
  "demo.docsB.crPropOnToggleDebug": "调试 IconButton 点击回调（在此更新 debugOpen 开关）。",
  "demo.docsB.crPropDebugContent":
    "渲染在调试 Collapse 里的调试面板节点 —— 位于正文折叠旁边（标题行之外），绝不在折叠开关按钮内部。",
  "demo.docsB.crPropLabels":
    "可选 CallRowLabels 覆盖：debug、interrupted、duplicate、approval、failed —— 省略字段回退到 useZjT() 的内置 run.* 目录文案。",
  "demo.docsB.crInheritClass":
    "className 落在 CallRow 最外层根 <div className={className}> 上（包住标题行、调试 Collapse 和正文 Collapse）。",
  "demo.docsB.crBehMetricTail":
    '省略 metric 时的默认结算尾注：interrupted 取 labels.interrupted（t("run.settled.interrupted")）、duplicate 取 labels.duplicate、approval 取 labels.approval、error 取 labels.failed（t("run.settled.failed")）；ok/pending 无默认尾注。右侧指标簇在 status === "error" 时统一用 text-danger（连显式 metric 和耗时一起变红！），否则为 text-ink-2/text-ink-3。',
  "demo.docsB.crBehStructure":
    '标题行容器带 min-h-6 w-full animate-fade-in items-center gap-1.5 px-1 text-xs 与基础字色（status === "error" 为 text-danger，否则 text-ink-3）。不可展开行把 rowInner 放进普通 <div className="flex min-w-0 flex-1 items-center gap-1.5">（无死按钮无箭头，但保留 aria-hidden 的 size-6 占位块对齐）；可展开行用 Button variant="bare" aria-expanded={open} 包住 rowInner。调试按钮 label 为 L.debug（t("run.debug")），图标是 size-3 的 Bug。',
  "demo.docsB.crBehCollapses":
    "debugContent 与正文两个 Collapse 都不传 unmountAfterHide（默认 false）—— 一旦打开过，收起后仍保留挂载（0fr/inert/aria-hidden）以保留内部组件状态。展开时箭头 rotate-180 带 transition-transform dur-base。",
  "demo.docsB.crBehCompanions":
    '本页配套导出说明：CallResults（来自 ./ai，属性 { results: AiSearchSource[]; more?: AiSearchResultMore[]; head?: ReactNode[] }，more/head 默认 []）把来源结果渲染为共享结果单元格/网格（more 为仅展示的更多条目不配 [n] 编号；head 在结果前插入前置节点如 infobox 泳道）。DebugArgs（{ rawArgs }）是薄封装 DebugPane，label 为 t("ai.debug.args")（默认 ltr、max-h-40）；DebugFeed（{ feed, error = false }）渲染 dir="auto"、maxH="max-h-40" 的 DebugPane，label 按 error 取 t("ai.debug.error") 或 t("ai.debug.feed") —— 摘要回执绝不冒充原始真值通道（CallDebugPanes 给原始 call.raw 用 max-h-96）。ReadMarkdown 在 READ_PANE 容器内渲染经 foldBrokenLinkText 处理的 Markdown（属性 { text: string; className?: string }）。',
  "demo.docsB.crMatSummary":
    "CallRow 在开放的运行纸面上保持极简单层：裸按钮、紧凑 12–13px 等宽耗时字、语义状态图标，且只在动效允许时给 pending 标签加 SHIMMER_TEXT（减弱动效下绝不流光）。",
  "demo.docsB.crMatShimmer": 'SHIMMER_TEXT = "zjs-shimmer-text" —— 受 motionAllowed 开关控制的家族流式文字流光类。',
  "demo.docsB.crMatFrag":
    "SHIMMER_TEXT 由 CallRow.tsx 从 fragments.ts 导入；行交互皮肤由 Button 与 IconButton 原子负责。",
  "demo.docsB.crRelRunHeader": "组合 CallRow 时间线的运行标题与过程折叠壳（RunHeader 家族）。",
  "demo.docsB.crRelDebugPane": "构成 debugContent 参数/回执面板底层的 DebugPane。",
  "demo.docsB.crRelDecisions": "展示工具调用前后门禁判断的决策卡 DecisionsCard。",
  "demo.docsB.crRelSources": "汇总工具调用全部引用来源的完整来源栏 AiSearchSources。",
  "demo.docsB.crExTitle": "可展开正常行与不可展开 pending 行对比",
  "demo.docsB.crExWhy":
    "第一条 CallRow 同时传 children + onToggle 因此渲染带 aria-expanded 的真实按钮与展开正文；第二条省略二者保持纯展示非按钮行。",
  "demo.docsB.asWhen":
    "AiSearchSources 是运行侧栏的被引来源列表 —— 包含 被引/已抓取/全部 过滤胶囊、容器查询网格内封顶 4 条可展开的来源卡、引用定位保护与结构化直答泳道。",
  "demo.docsB.asVarFilter":
    "过滤胶囊：cited（初始默认过滤）、crawled 与 all —— 每枚胶囊显示对应计数，激活胶囊使用 CHIP_OUTLINE_SM_ACTIVE 样式。",
  "demo.docsB.asVarCitedAttr":
    "被引标记使用 data 属性（data-ai-cited + data-ai-n），虚线被引外框由宿主 CSS 的 [data-ai-cited] 规则绘制 —— 包内负责输出钩子属性。",
  "demo.docsB.asVarAnswer":
    '直答来源（kind === "answer"）直接把 DirectAnswerCard 面板本身作为卡片渲染（不在组件上方重复原始标题），优先取 answers 映射里的结构化数据否则用文字兜底。',
  "demo.docsB.asPropSources":
    "来源数组 AiSearchSource[]（必填字段 n、runNo、round、callId、title、url、netloc、favicon）。按传入数组顺序渲染 —— 宿主通常按 [n] 升序传入以便答案里的 [n] 角标索引此列表。sources 为空数组时返回 null。",
  "demo.docsB.asPropCited":
    "被答案引用的 [n] 编号集合（必填 Set<number>）—— 给对应卡片加 data-ai-cited 属性并计算被引过滤胶囊的 citedCount。",
  "demo.docsB.asPropExpanded":
    "受控的外层来源卡列表展开状态（必填 boolean）：控制来源栏 CapList 封顶 4 条的展开/收起 —— 宿主在引用点击时展开它、用户折叠时收起它。",
  "demo.docsB.asPropOnToggle": "必填回调 (next: boolean) => void，接到 CapList 的 onToggle 上供宿主更新 expanded。",
  "demo.docsB.asPropLocate":
    '待定位引用目标 [n]（默认 null）。仅用于计算 hidesTarget，保证当前过滤器不会把目标卡滤掉（强制 effective 过滤器回退为 "all"）—— SourceCard 收不到 locateN，AiSearchSources 自身也不执行滚动或高亮描边；实际滚动由宿主滚动逻辑在目标已保证渲染后执行。',
  "demo.docsB.asPropOnFilter":
    "过滤胶囊点击回调 (() => void)，在内部 setFilter(chip.id) 之前调用，供宿主清除 locateN（读者主动改过滤时解除强制全列表）。",
  "demo.docsB.asPropAnswers":
    '可选 ReadonlyMap<number, AnswerSurfaceData>，把来源 [n] 映射到结构化直答数据（answers?.get(source.n)）；缺失条目时 kind="answer" 来源回退为 { text: source.content || source.title }，旧记录走文本行兜底。',
  "demo.docsB.asInheritClass":
    'AiSearchSources 的 props 没有 className 属性（根节点固定为 <section aria-label={t("ai_search_sources")} className="@container mb-5">）。',
  "demo.docsB.asBehFilterFallback":
    '过滤器韧性：本地 filter state 默认 "cited"（useState<SourceFilter>("cited")）；filtered 按 cited.has(s.n) 或 s.crawled 过滤；当 filter !== "all" 且（filtered.length === 0 或 hidesTarget）时，effective 过滤器自动回退为 "all"。因此直答页即使没有引用来源，默认 cited 过滤也不会画出空侧栏；引用定位也绝不会被当前过滤器滤掉。',
  "demo.docsB.asBehRailCap":
    '两套不要混淆的封顶逻辑：(1) 外层 RAIL_CAP = 4 传给 <CapList cap={RAIL_CAP} expanded={expanded} onToggle={onToggleExpanded} ...>，超过 4 张来源卡由外层受控 expanded 折叠；(2) 每张共享 DefaultCard 内的 EnginesLine 把引擎徽章封顶为首个引擎加 CapChip +N 展开（typeof score === "number" 时分数渲染为 Award Badge，宿主提供 CacheUrlProvider 时还显示缓存页胶囊）。',
  "demo.docsB.asBehCardVariants":
    'SourceCard 复用共享 DefaultCard（与 SERP 文本结果卡、资料库来源卡同一组件）映射为 ResultItem，自然内容高度（p-3、无 min-h 下限、2 行 Snippet 且 reserveSpace={false}、分数/引擎/缓存页 EnginesLine、有 source.img 时缩略图放大、有 iframe/audio 时媒体展开开关）：kind === "answer" 保持 compact DirectAnswerCard 加 #n 收尾；每张卡外层为带 data-ai-cited={cited || undefined} 与 data-ai-n={source.n} 的 rounded-card 容器，urlTrailing 放已读/历史/引用次数徽章与 [n] Citation 角标。骨架伴侣 AiSearchSourcesSkeleton 渲染与 DefaultCard 轨道匹配的自然高度 p-3 骨架卡。',
  "demo.docsB.asMatSummary":
    "AiSearchSources 采用安静的运行侧栏控件语言：按容器宽度自适应的卡布局、CHIP_OUTLINE_SM 过滤胶囊、纸面来源卡与等宽元信息行 —— 纸面内容表面而非玻璃侧栏。",
  "demo.docsB.asMatChip":
    'CHIP_OUTLINE_SM 片段家族（激活 CHIP_OUTLINE_SM_ACTIVE 对比未激活 CHIP_OUTLINE_SM_IDLE）在 Button variant="bare" 上构成过滤胶囊的选中/默认面。',
  "demo.docsB.asMatFrag":
    "CHIP_OUTLINE_SM、CHIP_OUTLINE_SM_ACTIVE、CHIP_OUTLINE_SM_IDLE、META_ROW_SWIPE 和 CHIP_META_OUTLINE 均由 AiSearchSources.tsx 从 fragments.ts 导入。",
  "demo.docsB.asRelOverview": "与本来源栏共享来源编号与引用跳转的 AI Overview 卡片。",
  "demo.docsB.asRelCallRow": "工具调用的内联 CallResults / CallRow 结果单元格（来源栏按全局 [n] 聚合这些来源）。",
  "demo.docsB.asRelDecisions": "其引用角标可通过 onCite 定位到本侧栏卡片的 DecisionsCard。",
  "demo.docsB.asExTitle": "默认被引过滤与过滤计数展示",
  "demo.docsB.asExWhy":
    "3 个来源中 1 个被引（cited 只含 1）且 2 个已抓取：初始默认 cited 过滤只显示 [1]，读者点击其他过滤胶囊时有防空白回退保护。",
  "demo.docsB.tteWhen":
    "TipTapEditor 是家族唯一的富文本与纯文本输入引擎，基于 TipTap 3.x（ProseMirror）—— Markdown 字段、纯文本字段、搜索框、聊天输入框与 InlineEdit 全部跑在它上面。Lexical 因跨版本反复出现的输入法组合态回归已整体退役；切勿再另起并行输入引擎。",
  "demo.docsB.tteVarMd":
    'format="markdown"（默认）且 singleLine=false：输入 # 、- 、> 、**加粗** 等标记即时原地转换，value 输出 Markdown 字符串。',
  "demo.docsB.tteVarText":
    '多行 format="text"（singleLine=false）：进入纯文本模式（plainMode=true），字面 #、*、< 保持原样不转义，输出以换行连接的纯文本。',
  "demo.docsB.tteVarSingle":
    "singleLine=true：输出纯 getText() 文本，Enter 绝不拆分段落（PM handleKeyDown 吞掉 Enter），粘贴的换行符压成空格。",
  "demo.docsB.tteVarMention":
    "mentionPeople：非 undefined 的名字数组会配置 @ MentionMenu ProseMirror 扩展，并通过 setMentionMenuPeople 原地热更新候选名单。",
  "demo.docsB.tteVarLangSelect":
    "同页的 CodeLanguageSelect 是基于 CODE_LANGS 白名单的独立代码语言 Dropdown 预设 —— TipTap 代码块目前不会自动挂载 NodeView 语言选择器。",
  "demo.docsB.ttePropValue":
    '受控字符串 value：非 singleLine 的 format="markdown" 模式下为 markdown 字符串；format="text" 或 singleLine 下为字面纯文本（初始插入经 plainTextDoc 逐行包成 paragraph，#/* 绝不会被解析为 markdown）。',
  "demo.docsB.ttePropOnChange":
    "内容更新回调 (value: string) => void，在编辑器 onUpdate 时以最新序列化值调用（始终读取最新 onChange ref，不会捕获旧闭包）。",
  "demo.docsB.ttePropLabel":
    "必填无障碍标签：作为 aria-label 放在 .zjs-editor contenteditable 上（可被 editableProps 中的 aria-label 覆盖）。",
  "demo.docsB.ttePropFormat":
    '"markdown"（默认）或 "text"：多行 format="text" 输出 getText({ blockSeparator: "\\n" }) 并通过 plainMode 关闭 markdown 工具栏/菜单。singleLine=true 时始终输出纯 getText()。',
  "demo.docsB.ttePropSingleLine":
    "单行模式（默认 false）：纯 getText() 导出、PM handleKeyDown 吞掉 Enter、transformPastedText 把 \\r?\\n 替换为空格，并加 zjs-editor-single 类。同时强制 plainMode=true。",
  "demo.docsB.ttePropToolbar":
    '工具栏/菜单总开关（默认 true）：仅当 toolbar && !plainMode 时渲染 TipTapToolbar、TipTapSlashMenu 和 TipTapBubbleMenu 三者（因此 singleLine 或 format="text" 即使传 toolbar=true 也会全部关闭）。',
  "demo.docsB.ttePropPlaceholder":
    '占位提示文字，传给 TipTap Placeholder.configure({ placeholder: placeholder ?? "" })（默认空串）。修改 placeholder 会重建编辑器实例（位于 useEditor 依赖数组中）。',
  "demo.docsB.ttePropMentionPeople":
    "@ 提及面板的名字目录（readonly string[]）：非 undefined（注意 JS 中 [] 也是真值）时挂载 MentionMenu.configure({ people }) 扩展；后续变更通过 setMentionMenuPeople 原地热更新，不重建编辑器。",
  "demo.docsB.ttePropDisabled":
    '原地禁用开关（默认 false）：effect 调用 editor.setEditable(!disabled, false)（emitUpdate 为 false —— 绝不触发 onChange），同时外层容器加 pointer-events-none opacity-50 并在 .zjs-editor 上加 aria-disabled="true"。',
  "demo.docsB.ttePropAutoFocus":
    "创建编辑器时自动聚焦（默认 false）。后续修改 autoFocus 会重建编辑器实例（在 useEditor 依赖中）。",
  "demo.docsB.ttePropMinHeight":
    '写入 .zjs-editor 内联样式（min-height:<值>）的 CSS min-height 长度字符串（如 "18rem" 或 "120px"）—— 是 CSS 长度而非 Tailwind 类。',
  "demo.docsB.ttePropMaxHeight":
    "设置后写入 .zjs-editor 内联样式（max-height:<值>;overflow-y:auto）的 CSS max-height 长度字符串 —— CSS 长度而非 Tailwind 类。",
  "demo.docsB.ttePropGhostText":
    '行内幽灵补全字符串（默认 null），通过 PM Decoration.widget 在光标处渲染为 span.zjs-editor-ghost —— 绝不写入文档文本或导出的 markdown/纯文本。插件状态在任何 tr.docChanged 时清空为 ""，且当选区为非空范围选区时不显示。',
  "demo.docsB.ttePropCompact":
    "紧凑字级（默认 false）：为 true 时 .zjs-editor 使用 text-base（16px）且不带内边距类；默认 false 使用 p-3 max-sm:text-base sm:text-sm（12px 内边距，sm 以下 16px 防 iOS 聚焦缩放，sm 及以上 14px）。",
  "demo.docsB.ttePropToolbarClass":
    "透传给 TipTapToolbar 的额外 className（仅对非 plainMode 且 toolbar=true 的 markdown 编辑器生效）。",
  "demo.docsB.ttePropEditableRef":
    "指向活动 contenteditable HTMLDivElement 的 Ref<HTMLDivElement>（回调 ref 或 RefObject）—— 可直接调用 focus()；全选请用 DOM Range 的 selectNodeContents（参考 InlineEdit 实现）。卸载时会回传 null。",
  "demo.docsB.tteInheritClass":
    'className 合并到包住工具栏、编辑器主体与气泡/斜杠/提及菜单的最外层包裹 <div className={cn("group relative", disabled && "pointer-events-none opacity-50", className)}> 上，而不是直接加在 .zjs-editor 上。',
  "demo.docsB.tteInheritProps":
    'editableProps（Omit<HTMLAttributes<HTMLDivElement>, "className"|"style"|"ref"|"children"|"defaultValue"|"defaultChecked"|"suppressContentEditableWarning">）由 splitEditableProps 拆成编辑器 .zjs-editor 上的 contentAttrs 与外层 div 上的 wrapperProps：combobox 相关属性（当 editableProps.role === "combobox" 时的 role、aria-*，以及外层 aria-label）统一落在外层容器上，其他属性落在编辑器上。null/undefined 属性值会在传给 ProseMirror 前剔除，避免被字符串化成 "undefined"。',
  "demo.docsB.tteInheritKeys":
    "onKeyDownCapture（React.KeyboardEvent<HTMLDivElement> 回调）绑定在最外层容器的捕获阶段 —— 先于 ProseMirror handleKeyDown 和宿主冒泡处理执行；处理 Enter 提交时请自行判断输入法组合态（isComposing || keyCode === 229）与 event.defaultPrevented。",
  "demo.docsB.tteBehPlainDoc":
    '纯文本安全桥：plainMode 下初始/外部 value 插入走 plainTextDoc(value) —— 按 \\n 切分成带字面文本节点的 ProseMirror paragraph JSON（绝不走 HTML 或 markdown 解析，绝不给行首 # 或 * 加转义）。onUpdate 序列化：singleLine 用 getText()，多行 format="text" 用 getText({ blockSeparator: "\\n" })，markdown 用 unescapeHtmlEntities(markdown.getMarkdown() ?? getText())。',
  "demo.docsB.tteBehBridge":
    "带输入法保护的受控桥：lastExport ref 记录最近一次本地发出的值，因此当外部 value === lastExport.current 时直接跳过 setContent（正常受控打字往返绝不会重置光标或选区！）。当外部 value 确实不同于上次本地导出时：若 editor.view.composing 为真则先暂存到 pending ref，等 DOM compositionend 事件后再应用（setContent emitUpdate:false 并把光标移到文末）；非组合态时立即以 setContent(emitUpdate:false) 应用并移动光标到末尾（不触发 onChange 回环）。",
  "demo.docsB.tteBehRebuild":
    "哪些属性会重建、哪些原地更新编辑器：useEditor 依赖数组是 [plainMode, singleLine, placeholder, autoFocus] —— 改动这四项之一（包括切换 format 使 plainMode 翻转）会通过 TipTap useEditor 重建实例并以当前 value 初始化内容。相比之下 disabled（setEditable）、mentionPeople（setMentionMenuPeople）、ghostText（向 ghostKey 派发 meta）、editableProps 属性（响应式 setOptions effect，因为带依赖的 useEditor 只刷新 deps 不热更 options）与 onChange（ref）都在原地更新，不重建实例。",
  "demo.docsB.tteBehGhostDetail":
    'GhostText ProseMirror 扩展机制（PluginKey "zjsGhostText"）：apply(tr, value) 在 tr.docChanged 时返回 ""（输入任何字符立即消掉幽灵提示）否则保留原值；effect 在 ghostText 属性变化时派发 tr.setMeta(ghostKey, ghostText ?? "")。仅当 ghost 非空且 selection.empty（光标为折叠点而非范围选区）时，Decorations 在 $head.pos 构建一个 span.zjs-editor-ghost 的 Decoration.widget（{ side: 1, ignoreSelection: true }）；文档一变即清空且从不进入文档 JSON。',
  "demo.docsB.tteBehI18nIme":
    "Lexical 已于 2026-12 整体退役（连续三个固定版本仍存在取消/卡死输入法组合回归）—— src/editor/tiptap/ 下的 TipTap/ProseMirror 是唯一输入引擎。在 TipTap 字段外自包 Enter/Escape 快捷键的宿主必须判断 isComposing/keyCode 229 并使用捕获阶段 onKeyDownCapture（./chat 内部的 ChatFieldEditor 额外用原生 textarea 做 Suspense 兜底并按 keyCode 229 保护，使静态 ./chat 入口不打包 TipTap）。",
  "demo.docsB.tteBehLangSelect":
    '本页配套组件 CodeLanguageSelect（来自 @hezhijie0327/zjdesign/editor）：必填属性 { value, onValueChange } 加可选 { className, label, disabled } —— 包装家族 Dropdown，选项来自高亮器白名单 CODE_LANGS 并经 LANG_LABELS 友好名称映射（如 TypeScript/C++，未收录名回退原名），ariaLabel 取 label ?? t("editor.codeLanguage")，触发按钮为 h-7 min-w-32 font-mono，菜单为等宽字强玻璃面。TipTap 代码块节点不会自动挂载 NodeView 选择器 —— 宿主需在代码块外框自行挂载 CodeLanguageSelect。',
  "demo.docsB.tteMatSummary":
    "编辑器主体皮肤由 CSS token 驱动（editor.css 中的 .zjs-editor：bg-transparent text-ink leading-relaxed）落在外层 group relative 容器上；固定工具栏与菜单组合家族控件 —— 固定工具栏用不透明 bg-surface 纸面条（不在打字文字上盖玻璃），BubbleMenu 走浮动控件材质。",
  "demo.docsB.tteMatInput":
    '外层字段宿主（SearchBox variant="field"、InlineEdit）在 TipTapEditor 外组合 INPUT / INPUT_FOCUS_WITHIN 片段（field-optics 光学内凹与 focus-within 焦点环），使家族所有文本输入共享同一光学字段壳。',
  "demo.docsB.tteMatFrag":
    "INPUT 与 INPUT_FOCUS_WITHIN 位于 src/styles/fragments.ts，用于装饰包裹 TipTapEditor 的字段外壳（TipTapEditor 自身使用 editor.css 的 .zjs-editor 类）。",
  "demo.docsB.tteRelSearchBox":
    '通过 variant="field" / "capsule" / "bare" / "panel" 预设封装 TipTapEditor 的 SearchBox。',
  "demo.docsB.tteRelInlineEdit": '基于 TipTapEditor format="text" 并带单行/自动增长按键契约的 InlineEdit。',
  "demo.docsB.tteRelEditorChrome": "展示工具栏、气泡菜单与提及面板 UI 表面的编辑器外框与面板画廊。",
  "demo.docsB.tteRelProse": "只读构建期 HTML 排版表面 Prose（渲染侧对应物，不是 TipTap 输入引擎）。",
  "demo.docsB.tteExPlainTitle": "纯文本多行笔记（format=text）",
  "demo.docsB.tteExPlainWhy":
    '多行编辑器使用 format="text"（plainMode=true 即使 toolbar 默认 true 也会关闭工具栏），字面保留 # 与 * 并以换行连接 getText 文本行导出。',
  "demo.docsB.tteExMentionTitle": "带实时 @ 提及与幽灵提示的 Markdown 编辑器",
  "demo.docsB.tteExMentionWhy":
    "Markdown 模式（工具栏开启、minHeight 10rem），传入 mentionPeople 候选名单与 ghostText 提示 —— 输入字符即可观察幽灵提示随 docChanged 自动清空。",
  "demo.docsB.plWhen":
    "PostList 把文章列表渲染为以细线分隔的编辑部 <article> 行（非卡片盒），带幽影日期水印、衬线 h2 标题、状态图标、元信息行与标签。同页还展示配套部件 BackLink、TagList 与 ViewAllLink。",
  "demo.docsB.plVarHref":
    '单条链接目标优先级：item.href 优先，其次 hrefFor(item)，最后回退 hrefBase + item.slug + "/" —— 精确逻辑为 item.href ?? (hrefFor ? hrefFor(item) : hrefBase + item.slug + "/")。',
  "demo.docsB.plVarStatus":
    "locked 和 deck 标志会在标题后追加行内 lucide Lock / Presentation 图标（text-accent-strong）并附带 sr-only 括号读屏文案。",
  "demo.docsB.plVarCompanions":
    "本页配套部件：BackLink（带前导 ArrowLeft、打印隐藏的等宽返回链接）、ViewAllLink（右对齐、带尾部 ArrowRight 的琥珀链接）与 TagList（#tag 链接或文本行）。",
  "demo.docsB.plPropItems":
    "PostListItem 对象数组。每项渲染一个 <article key={item.slug}> —— 请保证 slug 在数组内唯一（slug 就是 React key）。",
  "demo.docsB.plPropHrefBase":
    '仅在 item.href 与 hrefFor 都缺失时使用的基础路径（默认 "/blogs/"）。默认拼接会在 slug 后追加 "/"：hrefBase + item.slug + "/"。',
  "demo.docsB.plPropHrefFor":
    "可选条目级链接构造函数 (item: PostListItem) => string —— 优先级高于 hrefBase，但低于 item.href。",
  "demo.docsB.plPropLink":
    '宿主 SPA 链接组件，默认 BareLink。文章外层链接接收 className="block" 与 href；内部标签列表不传 linkComponent（渲染为纯文本 span）。',
  "demo.docsB.plPropLabels":
    '状态图标读屏文案覆盖 { locked?: string; deck?: string } —— 默认取内置目录 t("post.locked") 与 t("post.deck")。',
  "demo.docsB.plInheritClass":
    "PostList 的 className 合并到根 <div className={cn(DIVIDE_LIST, className)}> 上 —— 默认分隔线来自 DIVIDE_LIST（divide-y divide-line/70）。配套组件也都接受 className（分别加在 ViewAllLink 根 div、BackLink 链接与 TagList 外层 div 上）。",
  "demo.docsB.plBehStructure":
    '每行是 <article className="group relative overflow-x-clip py-8 first:pt-0"> —— 横向裁切防止幽影日期水印撑破窄屏宽度。水印日期（displayDate = item.dateLabel ?? item.date）仅在非空时以 aria-hidden 的 GHOST_DATE span 渲染。整行内容包在唯一一个 <Link className="block"> 里，内含 <h2> 标题（font-serif text-xl sm:text-2xl group-hover:text-accent）和尾部 ArrowUpRight 图标（按图标边界规则用于家族内部跳转）。',
  "demo.docsB.plBehMetaTags":
    '仅当 displayDate || item.meta || item.category 为真值时渲染元信息行（META 12px 等宽暗墨）：语义化 <time dateTime={item.date ?? displayDate}>（dateTime 优先用原始 ISO item.date）、可选 meta 文本和 <Tag size="xs"> 分类标签。描述下方的 TagList 传入 exclude={item.category} 和 hoverable 但不传 hrefFor —— 因此标签渲染为不带链接的纯 <span>，绝不会在最外层文章 <a> 里嵌套 <a>。',
  "demo.docsB.plBehCompanions":
    '配套组件精确契约（PostListItem = { slug, title, date?, dateLabel?, meta?, category?, description?, tags?, locked?, deck?, href? }）：BackLink 必填 href 与 label（string），可选 linkComponent/className —— META 等宽 + print-hide 链接配前导 ArrowLeft size-3.5 与 hover:text-ink。ViewAllLink 必填 href 与 label —— 外层 div 为 mt-8 text-right，内部 Link 为 inline-flex text-sm text-accent hover:underline 并带尾部 ArrowRight size-3.5。TagList 必填 tags: string[]，可选 exclude、hoverable（默认 undefined/假值）、hrefFor、linkComponent、className：visible = exclude ? tags.filter(t => t !== exclude) : tags；visible 为空返回 null；在外层 flex flex-wrap gap-x-3 gap-y-1 text-xs text-ink-3 容器中渲染 "#" + tag 文本 —— 传 hrefFor 时为 <Link>（hover:text-accent）否则为 <span>，hoverable 时带 group-hover:text-ink-2。',
  "demo.docsB.plMatSummary":
    "PostList 是纯文字优先的编辑部纸面：文章外不套卡片盒，只有 divide-y 细线、衬线标题背后的 GHOST_DATE 描边水印和等宽 META 行 —— 安静的纸面阅读节奏。",
  "demo.docsB.plMatMeta": "META = font-mono text-xs text-ink-3 —— 元信息行字体，也是 BackLink 等宽返回标签的基础样式。",
  "demo.docsB.plMatFrag":
    "PostList.tsx 与 BackLink.tsx 使用 styles/fragments.ts 中的 META、DIVIDE_LIST 与 GHOST_DATE —— 这三个都是真实导出的样式片段。",
  "demo.docsB.plRelPostNav": "从列表点击进入文章后，位于文末的上一篇/下一篇相邻导航 PostNav。",
  "demo.docsB.plRelDetailHeader": "从 PostList 打开单篇文章后位于正文上方的详情页头部 DetailHeader。",
  "demo.docsB.plRelTag": "用于分类胶囊与标签块的单个 Tag 原子。",
  "demo.docsB.plRelBareLink": "BackLink、ViewAllLink、PostList 与 TagList 链接默认底层使用的 BareLink 纯锚点。",
  "demo.docsB.plExTitle": "带锁定与演示文稿状态的文章行",
  "demo.docsB.plExWhy":
    "三个带 href 链接的 PostList 条目（在示例包装层拦截点击以保证哈希路由隔离），演示标签分类去重与幽影日期水印。",
  "demo.docsB.acWhen":
    "AuthorCard 是文章结尾的署名信笺卡：带角部胶带的 PaperSheet 信纸、48px 带图标兜底的圆形头像、署名标题/副标题以及可选装饰邮戳。",
  "demo.docsB.acVarTape":
    '胶带与倾斜都是确定性的：传给 PaperSheet 的是 tape={{ corner: "end", seed: seed ?? name }} 和 tilt="auto"（单角胶带自动通过 cardTilt(seed) 计算倾角）。',
  "demo.docsB.acVarAvatar":
    "头像使用 Image 原子（48px），失败或未传头像时显示 UserRound 图标兜底，fallbackClassName 与头像尺寸一致，保证圆形槽位永不塌陷。",
  "demo.docsB.acPropName": "必填作者/署名姓名 —— 用作头像 alt 文本、默认标题与默认胶带种子。",
  "demo.docsB.acPropTitle": "主署名行 ReactNode —— 省略时默认取 name（title ?? name）。",
  "demo.docsB.acPropSubtitle":
    "可选副行节点 ReactNode（许可协议链接、简介、版权说明），样式 text-xs text-ink-3 —— 支持放链接或纯文本。",
  "demo.docsB.acPropAvatar":
    '可选头像图片 URL，传给 Image 原子（alt={name}、宽高 48、fit="cover"）；省略时直接显示 UserRound 兜底图标。',
  "demo.docsB.acPropPostmark":
    "可选 { top: string; bottom: string } 邮戳双行文字 —— 注意映射关系：top 传给 Postmark 的 date={postmark.top}，bottom 传给 label={postmark.bottom}。在 sm 以下隐藏（hidden sm:grid）且 pointer-events-none。",
  "demo.docsB.acPropSeed":
    "确定性胶带种子字符串（省略时通过 seed ?? name 默认取 name），驱动 PaperSheet 角部胶带和自动 cardTilt 倾角。",
  "demo.docsB.acInheritClass":
    'className 合并到基础类为 "print-hide mt-12" 的外层容器 div 上 —— 放在已有间距的卡片内部时请传 className="mt-0"（如上方 Playground）。根节点在打印输出时始终隐藏。',
  "demo.docsB.acBehSheet":
    '外层结构：包裹 div（print-hide mt-12）→ <PaperSheet className="flex items-center gap-4 p-5" tape={{ corner: "end", seed: seed ?? name }} tilt="auto">。PaperSheet 的 tilt="auto" 在恰有 1 个非居中胶带时应用 cardTilt(firstTapeSeed ?? "paper") —— 由胶带种子确定的角部扭矩倾角而非任意角度。内容横向 flex 行带 gap-4 与 p-5。',
  "demo.docsB.acBehAvatarText":
    "文字块：标题为 text-sm font-medium text-ink（<p>），可选副行为 text-xs text-ink-3（mt-0.5 的 <p>，仅在为真值时渲染）。文字外层是 min-w-0 flex-1 容器，长文自动换行不会把邮戳挤出屏幕。",
  "demo.docsB.acRelPaperNote": "AuthorCard 底层使用的 PaperSheet 纸质信笺材料。",
  "demo.docsB.acRelPostmark": "AuthorCard 内部在 sm 及以上屏幕展示的独立物理邮戳组件 Postmark。",
  "demo.docsB.acRelAvatar": "当只需要紧凑圆形头像而不需要信笺署名卡时使用的独立 Avatar 原子。",
  "demo.docsB.acExTitle": "带许可链接与邮戳的署名信笺",
  "demo.docsB.acExWhy":
    "不传 avatar 直接展示 UserRound 兜底图标，用 mt-0 适配卡片内嵌，并传显式 seed 使胶带图案独立于姓名。",
  "demo.docsB.nfWhen":
    "NotFound 是家族 404 / 未找到页面的标准组合 —— 居中平直 PAPER_CARD 信纸承载一个 bare EmptyState，内含页面 h1 与唯一的金色胶囊动作。",
  "demo.docsB.nfVarAction":
    '动作形态由 onAction 决定：传 onAction 渲染 <Button variant="primary">（忽略 href）；不传 onAction 则渲染带 BTN_PRIMARY 类的 Link（linkComponent ?? BareLink）。',
  "demo.docsB.nfVarH1": '通过 EmptyState heading="h1" 拥有页面 h1：在独立 404 页面上不要再并排渲染第二个页面 h1。',
  "demo.docsB.nfPropTitle": '大号状态标题字符串（默认 "404"）—— 传给 EmptyState 的 title。',
  "demo.docsB.nfPropDescription": '说明文字字符串 —— undefined 时默认取内置目录 t("notFound.description")。',
  "demo.docsB.nfPropActionLabel": '返回首页动作文字字符串 —— 默认取 t("notFound.action")（作为按钮文字或链接文字）。',
  "demo.docsB.nfPropHref":
    '返回目标 href（默认 "/"）—— 传入 onAction 时会被忽略。在哈希路由 SPA 中，原生 "/" 链接会直接跳向服务器根路径，除非 linkComponent 做拦截。',
  "demo.docsB.nfPropOnAction":
    "可选点击回调 () => void —— 传入 onAction 会把动作从链接切换为主按钮 Button（用于命令式路由跳转或提示反馈）。",
  "demo.docsB.nfPropLinkComponent":
    "仅在链接模式下使用的宿主 SPA 链接组件（linkComponent ?? BareLink）—— 传入路由 Link 可让返回链接走 SPA 跳转而不是整页刷新。",
  "demo.docsB.nfPropIcon":
    '自定义前导图标 ReactNode —— 默认是 <Compass className="size-7" />（EmptyState 会把元素图标克隆为 size-7）。',
  "demo.docsB.nfInheritClass":
    'className 合并到外层居中容器（默认类 "mx-auto flex w-full flex-1 flex-col items-center justify-center px-4 pb-24 pt-24 animate-fade-up"）—— Playground 传入 className="py-10" 以覆盖卡片内过高的 pb-24/pt-24。',
  "demo.docsB.nfBehTree":
    '精确结构：外层居中 div → <div className={cn(PAPER_CARD, "w-full max-w-xl")}> → <EmptyState bare heading="h1" className="px-6 py-14 sm:px-10" .../>。由于 EmptyState 设置了 bare，它自身不再输出卡片壳 —— NotFound 外层唯一的 PAPER_CARD 就是唯一的纸面表面。',
  "demo.docsB.nfBehHref":
    '在哈希路由宿主（如 Playground 的 #/...）中，要么传带路由跳转的 onAction，要么传把 LinkProps 映射为 SPA 链接的 linkComponent —— 否则默认链接模式的 href="/" 会完全脱离哈希路由并向服务器请求 "/"。',
  "demo.docsB.nfMatSummary":
    "NotFound 遵循纸面表单材质法则：平直棉纸 PAPER_CARD（0° 倾角、动作卡上不粘胶带）配实心琥珀印泥按钮 BTN_PRIMARY —— 干净、果断且打印友好。",
  "demo.docsB.nfMatPaper": "PAPER_CARD = rounded-card bg-paper paper-optics shadow-card —— 承载空态内容的棉纸纸基。",
  "demo.docsB.nfMatPrimary":
    "在链接模式下直接把 BTN_PRIMARY 印泥类加在 <Link> 锚点上，使链接外观与主 Button 印泥完全一致。",
  "demo.docsB.nfMatFrag": "PAPER_CARD 与 BTN_PRIMARY 由 NotFound.tsx 从 src/styles/fragments.ts 导入。",
  "demo.docsB.nfRelSectionHeading":
    "构成 NotFound 的底层 EmptyState 原语（在 SectionHeading / EmptyState 页详细记录）。",
  "demo.docsB.nfRelButton": 'NotFound 传入 onAction 时渲染的 Button variant="primary" 主按钮。',
  "demo.docsB.nfRelBreadcrumb": "在自定义未找到页面布局中可选搭配的面包屑 Breadcrumb 导航。",
  "demo.docsB.gcWhen":
    "GiscusComments 通过 @giscus/react 把 GitHub Discussions 评论区嵌入为视口懒加载区块 —— 首屏零评论请求，配置不完整时显示占位卡片，并在主题切换时不丢失评论草稿地实时切换皮肤。",
  "demo.docsB.gcVarUnconfigured":
    "未配置完整（repo、repoId、category、categoryId 任一为空）：在区块内渲染 EmptyState bare 占位卡 —— 完全不加载外部 iframe 或脚本。",
  "demo.docsB.gcVarLazy":
    "已配置且进入视口（useInView { once: true }）：区块进入视口后在预留的 min-h-32 容器内挂载 <Giscus>，此后一直保留挂载。",
  "demo.docsB.gcVarTheme":
    "主题三档 light / dark / black：watchThemeTier 只切换 theme URL 而不改 React key（iframe 草稿不丢）；routeKey 变化则通过 key={routeKey} 重新挂载到新讨论串。",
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
