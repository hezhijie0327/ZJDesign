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
    '按按下顺序传入按键数组（修饰键在前，如 ["Ctrl", "Shift", "P"] 或 ["⌘", "K"]）；每个字符串渲染成一枚 Kbd 键帽。',
  "demo.docsB.hkVarPlatform":
    'Hotkey 不会自动把 Ctrl 替换成 ⌘ —— 需要区分 Mac 与 Windows 图例时，由宿主传入对应平台的符号（例如 Mac 传 "⌘"）。',
  "demo.docsB.hkPropKeys":
    "键帽文字的有序字符串数组。每项渲染为 <Kbd>{key}</Kbd> 且 key={key} —— 同一数组内重复字符串会产生重复 React key 警告。",
  "demo.docsB.hkInheritClass":
    '外层 <span> 的 className：省略时默认是 "inline-flex items-center gap-1.5"。传入 className 会整体替换默认字符串（不经过 cn 合并），因此请自行保留 inline-flex/items-center。',
  "demo.docsB.hkBehPassive":
    "纯展示组件：不渲染 <button>、不注册任何 keydown 监听，也不执行命令。实际快捷键逻辑请在宿主 keydown 监听或 ShortcutLayer 中绑定。",
  "demo.docsB.hkBehKbd":
    '每枚按键通过默认参数 as="span"、bare=false 的 Kbd 渲染：MONO_CHIP + rounded-field bg-surface px-1.5 shadow-keycap —— 带底部唇边的哑光键帽，没有悬停/按压缩放动效。',
  "demo.docsB.hkBehLayer":
    "在 Playground 的 navigation/hotkey 路由上，规范组件 ShortcutLayer 由全局 App 外壳挂载（用于打开键盘快捷键说明面板），并非由 Hotkey 自身渲染。",
  "demo.docsB.hkRelKbd": 'Hotkey 底层使用的单键键帽原子 Kbd，支持 bare 与 as="kbd" 参数。',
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
} satisfies Partial<Record<StringKey, string>>;
