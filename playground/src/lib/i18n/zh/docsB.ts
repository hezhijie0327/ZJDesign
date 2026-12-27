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
    'TabIcon 既接受组件类型也接受已渲染的 ReactNode：组件类型直接拿到 className={iconClassName}（underline 默认 "mt-[3px] size-3.5 shrink-0"，pill/touch 为 "size-4 shrink-0"）；ReactNode 包在带尺寸的 <span aria-hidden="true"> 里，自定义图标不会被丢弃。',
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
    "右侧操作簇节点（ReactNode），由 DetailHeader 包进 flex shrink-0 items-center gap-1 pt-1 print-hide 容器。",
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
    'OverviewCard 内部的流解析：extractRunMeta(state.text) 把尾部元数据哨兵剥离为 { meta, text: bareText }，使哨兵绝不出现在正文里；随后 splitAnswerStream(bareText) 拆出 { think, answer, thinking }。思考折叠在 thinkLive（streaming && thinking && !hasAnswer）时默认展开，答案开始后收起并显示 getLatestReasoningLine 单行预览；当 phase 再次变为 "streaming" 时，effect 会把手动 thinkForced 重置回 null。',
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
    '两套不要混淆的封顶逻辑：(1) 外层 RAIL_CAP = 4 传给 <CapList cap={RAIL_CAP} expanded={expanded} onToggle={onToggleExpanded} ...>，超过 4 张来源卡由外层受控 expanded 折叠；(2) 每张 SourceCard 内部的引擎徽章使用自己的局部 useCapExpand(engines.length, 1) —— 先显示第 1 个引擎徽章，其余收在局部 CapChip 切换按钮后（当 typeof score === "number" 时分数也渲染为带 Award 图标的等宽 Badge）。',
  "demo.docsB.asBehCardVariants":
    'SourceCard 按来源类型自适应：kind === "answer" 在 rounded-card 容器（带 data-ai-cited={cited || undefined} 与 data-ai-n={source.n}）内渲染 compact DirectAnswerCard 并以 #n 等宽字收尾；普通链接显示地址/favicon 并为外链显示 ExternalLink 图标，较宽容器（@sm:block）显示 aspect-video 缩略图井，有 iframe/audio 地址时支持原位视频播放（MediaEmbed）与音频播放（AudioPlayer）开关，支持经纬度（或 boundingbox 中心）地图预览与文件扩展名徽章。同文件还导出骨架伴侣 AiSearchSourcesSkeleton，提供匹配的 @container、RunHeader 与 4 张卡片骨架轨道。',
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
  "demo.docsB.tteWhen": "TipTapEditor 是家族唯一的富文本与纯文本输入引擎，基于 TipTap 3.x（ProseMirror）—— Markdown 字段、纯文本字段、搜索框、聊天输入框与 InlineEdit 全部跑在它上面。Lexical 因跨版本反复出现的输入法组合态回归已整体退役；切勿再另起并行输入引擎。",
  "demo.docsB.tteVarMd": "format=\"markdown\"（默认）且 singleLine=false：输入 # 、- 、> 、**加粗** 等标记即时原地转换，value 输出 Markdown 字符串。",
  "demo.docsB.tteVarText": "多行 format=\"text\"（singleLine=false）：进入纯文本模式（plainMode=true），字面 #、*、< 保持原样不转义，输出以换行连接的纯文本。",
  "demo.docsB.tteVarSingle": "singleLine=true：输出纯 getText() 文本，Enter 绝不拆分段落（PM handleKeyDown 吞掉 Enter），粘贴的换行符压成空格。",
  "demo.docsB.tteVarMention": "mentionPeople：非 undefined 的名字数组会配置 @ MentionMenu ProseMirror 扩展，并通过 setMentionMenuPeople 原地热更新候选名单。",
  "demo.docsB.tteVarLangSelect": "同页的 CodeLanguageSelect 是基于 CODE_LANGS 白名单的独立代码语言 Dropdown 预设 —— TipTap 代码块目前不会自动挂载 NodeView 语言选择器。",
  "demo.docsB.ttePropValue": "受控字符串 value：非 singleLine 的 format=\"markdown\" 模式下为 markdown 字符串；format=\"text\" 或 singleLine 下为字面纯文本（初始插入经 plainTextDoc 逐行包成 paragraph，#/* 绝不会被解析为 markdown）。",
  "demo.docsB.ttePropOnChange": "内容更新回调 (value: string) => void，在编辑器 onUpdate 时以最新序列化值调用（始终读取最新 onChange ref，不会捕获旧闭包）。",
  "demo.docsB.ttePropLabel": "必填无障碍标签：作为 aria-label 放在 .zjs-editor contenteditable 上（可被 editableProps 中的 aria-label 覆盖）。",
  "demo.docsB.ttePropFormat": "\"markdown\"（默认）或 \"text\"：多行 format=\"text\" 输出 getText({ blockSeparator: \"\\n\" }) 并通过 plainMode 关闭 markdown 工具栏/菜单。singleLine=true 时始终输出纯 getText()。",
  "demo.docsB.ttePropSingleLine": "单行模式（默认 false）：纯 getText() 导出、PM handleKeyDown 吞掉 Enter、transformPastedText 把 \\r?\\n 替换为空格，并加 zjs-editor-single 类。同时强制 plainMode=true。",
  "demo.docsB.ttePropToolbar": "工具栏/菜单总开关（默认 true）：仅当 toolbar && !plainMode 时渲染 TipTapToolbar、TipTapSlashMenu 和 TipTapBubbleMenu 三者（因此 singleLine 或 format=\"text\" 即使传 toolbar=true 也会全部关闭）。",
  "demo.docsB.ttePropPlaceholder": "占位提示文字，传给 TipTap Placeholder.configure({ placeholder: placeholder ?? \"\" })（默认空串）。修改 placeholder 会重建编辑器实例（位于 useEditor 依赖数组中）。",
  "demo.docsB.ttePropMentionPeople": "@ 提及面板的名字目录（readonly string[]）：非 undefined（注意 JS 中 [] 也是真值）时挂载 MentionMenu.configure({ people }) 扩展；后续变更通过 setMentionMenuPeople 原地热更新，不重建编辑器。",
  "demo.docsB.ttePropDisabled": "原地禁用开关（默认 false）：effect 调用 editor.setEditable(!disabled, false)（emitUpdate 为 false —— 绝不触发 onChange），同时外层容器加 pointer-events-none opacity-50 并在 .zjs-editor 上加 aria-disabled=\"true\"。",
  "demo.docsB.ttePropAutoFocus": "创建编辑器时自动聚焦（默认 false）。后续修改 autoFocus 会重建编辑器实例（在 useEditor 依赖中）。",
  "demo.docsB.ttePropMinHeight": "写入 .zjs-editor 内联样式（min-height:<值>）的 CSS min-height 长度字符串（如 \"18rem\" 或 \"120px\"）—— 是 CSS 长度而非 Tailwind 类。",
  "demo.docsB.ttePropMaxHeight": "设置后写入 .zjs-editor 内联样式（max-height:<值>;overflow-y:auto）的 CSS max-height 长度字符串 —— CSS 长度而非 Tailwind 类。",
  "demo.docsB.ttePropGhostText": "行内幽灵补全字符串（默认 null），通过 PM Decoration.widget 在光标处渲染为 span.zjs-editor-ghost —— 绝不写入文档文本或导出的 markdown/纯文本。插件状态在任何 tr.docChanged 时清空为 \"\"，且当选区为非空范围选区时不显示。",
  "demo.docsB.ttePropCompact": "紧凑字级（默认 false）：为 true 时 .zjs-editor 使用 text-base（16px）且不带内边距类；默认 false 使用 p-3 max-sm:text-base sm:text-sm（12px 内边距，sm 以下 16px 防 iOS 聚焦缩放，sm 及以上 14px）。",
  "demo.docsB.ttePropToolbarClass": "透传给 TipTapToolbar 的额外 className（仅对非 plainMode 且 toolbar=true 的 markdown 编辑器生效）。",
  "demo.docsB.ttePropEditableRef": "指向活动 contenteditable HTMLDivElement 的 Ref<HTMLDivElement>（回调 ref 或 RefObject）—— 可直接调用 focus()；全选请用 DOM Range 的 selectNodeContents（参考 InlineEdit 实现）。卸载时会回传 null。",
  "demo.docsB.tteInheritClass": "className 合并到包住工具栏、编辑器主体与气泡/斜杠/提及菜单的最外层包裹 <div className={cn(\"group relative\", disabled && \"pointer-events-none opacity-50\", className)}> 上，而不是直接加在 .zjs-editor 上。",
  "demo.docsB.tteInheritProps": "editableProps（Omit<HTMLAttributes<HTMLDivElement>, \"className\"|\"style\"|\"ref\"|\"children\"|\"defaultValue\"|\"defaultChecked\"|\"suppressContentEditableWarning\">）由 splitEditableProps 拆成编辑器 .zjs-editor 上的 contentAttrs 与外层 div 上的 wrapperProps：combobox 相关属性（当 editableProps.role === \"combobox\" 时的 role、aria-*，以及外层 aria-label）统一落在外层容器上，其他属性落在编辑器上。null/undefined 属性值会在传给 ProseMirror 前剔除，避免被字符串化成 \"undefined\"。",
  "demo.docsB.tteInheritKeys": "onKeyDownCapture（React.KeyboardEvent<HTMLDivElement> 回调）绑定在最外层容器的捕获阶段 —— 先于 ProseMirror handleKeyDown 和宿主冒泡处理执行；处理 Enter 提交时请自行判断输入法组合态（isComposing || keyCode === 229）与 event.defaultPrevented。",
  "demo.docsB.tteBehPlainDoc": "纯文本安全桥：plainMode 下初始/外部 value 插入走 plainTextDoc(value) —— 按 \\n 切分成带字面文本节点的 ProseMirror paragraph JSON（绝不走 HTML 或 markdown 解析，绝不给行首 # 或 * 加转义）。onUpdate 序列化：singleLine 用 getText()，多行 format=\"text\" 用 getText({ blockSeparator: \"\\n\" })，markdown 用 unescapeHtmlEntities(markdown.getMarkdown() ?? getText())。",
  "demo.docsB.tteBehBridge": "带输入法保护的受控桥：lastExport ref 记录最近一次本地发出的值，因此当外部 value === lastExport.current 时直接跳过 setContent（正常受控打字往返绝不会重置光标或选区！）。当外部 value 确实不同于上次本地导出时：若 editor.view.composing 为真则先暂存到 pending ref，等 DOM compositionend 事件后再应用（setContent emitUpdate:false 并把光标移到文末）；非组合态时立即以 setContent(emitUpdate:false) 应用并移动光标到末尾（不触发 onChange 回环）。",
  "demo.docsB.tteBehRebuild": "哪些属性会重建、哪些原地更新编辑器：useEditor 依赖数组是 [plainMode, singleLine, placeholder, autoFocus] —— 改动这四项之一（包括切换 format 使 plainMode 翻转）会通过 TipTap useEditor 重建实例并以当前 value 初始化内容。相比之下 disabled（setEditable）、mentionPeople（setMentionMenuPeople）、ghostText（向 ghostKey 派发 meta）、editableProps 属性（响应式 setOptions effect，因为带依赖的 useEditor 只刷新 deps 不热更 options）与 onChange（ref）都在原地更新，不重建实例。",
  "demo.docsB.tteBehGhostDetail": "GhostText ProseMirror 扩展机制（PluginKey \"zjsGhostText\"）：apply(tr, value) 在 tr.docChanged 时返回 \"\"（输入任何字符立即消掉幽灵提示）否则保留原值；effect 在 ghostText 属性变化时派发 tr.setMeta(ghostKey, ghostText ?? \"\")。仅当 ghost 非空且 selection.empty（光标为折叠点而非范围选区）时，Decorations 在 $head.pos 构建一个 span.zjs-editor-ghost 的 Decoration.widget（{ side: 1, ignoreSelection: true }）；文档一变即清空且从不进入文档 JSON。",
  "demo.docsB.tteBehI18nIme": "Lexical 已于 2026-12 整体退役（连续三个固定版本仍存在取消/卡死输入法组合回归）—— src/editor/tiptap/ 下的 TipTap/ProseMirror 是唯一输入引擎。在 TipTap 字段外自包 Enter/Escape 快捷键的宿主必须判断 isComposing/keyCode 229 并使用捕获阶段 onKeyDownCapture（./chat 内部的 ChatFieldEditor 额外用原生 textarea 做 Suspense 兜底并按 keyCode 229 保护，使静态 ./chat 入口不打包 TipTap）。",
  "demo.docsB.tteBehLangSelect": "本页配套组件 CodeLanguageSelect（来自 @hezhijie0327/zjdesign/editor）：必填属性 { value, onValueChange } 加可选 { className, label, disabled } —— 包装家族 Dropdown，选项来自高亮器白名单 CODE_LANGS 并经 LANG_LABELS 友好名称映射（如 TypeScript/C++，未收录名回退原名），ariaLabel 取 label ?? t(\"editor.codeLanguage\")，触发按钮为 h-7 min-w-32 font-mono，菜单为等宽字强玻璃面。TipTap 代码块节点不会自动挂载 NodeView 选择器 —— 宿主需在代码块外框自行挂载 CodeLanguageSelect。",
  "demo.docsB.tteMatSummary": "编辑器主体皮肤由 CSS token 驱动（editor.css 中的 .zjs-editor：bg-transparent text-ink leading-relaxed）落在外层 group relative 容器上；固定工具栏与菜单组合家族控件 —— 固定工具栏用不透明 bg-surface 纸面条（不在打字文字上盖玻璃），BubbleMenu 走浮动控件材质。",
  "demo.docsB.tteMatInput": "外层字段宿主（SearchBox variant=\"field\"、InlineEdit）在 TipTapEditor 外组合 INPUT / INPUT_FOCUS_WITHIN 片段（field-optics 光学内凹与 focus-within 焦点环），使家族所有文本输入共享同一光学字段壳。",
  "demo.docsB.tteMatFrag": "INPUT 与 INPUT_FOCUS_WITHIN 位于 src/styles/fragments.ts，用于装饰包裹 TipTapEditor 的字段外壳（TipTapEditor 自身使用 editor.css 的 .zjs-editor 类）。",
  "demo.docsB.tteRelSearchBox": "通过 variant=\"field\" / \"capsule\" / \"bare\" / \"panel\" 预设封装 TipTapEditor 的 SearchBox。",
  "demo.docsB.tteRelInlineEdit": "基于 TipTapEditor format=\"text\" 并带单行/自动增长按键契约的 InlineEdit。",
  "demo.docsB.tteRelEditorChrome": "展示工具栏、气泡菜单与提及面板 UI 表面的编辑器外框与面板画廊。",
  "demo.docsB.tteRelProse": "只读构建期 HTML 排版表面 Prose（渲染侧对应物，不是 TipTap 输入引擎）。",
  "demo.docsB.tteExPlainTitle": "纯文本多行笔记（format=text）",
  "demo.docsB.tteExPlainWhy": "多行编辑器使用 format=\"text\"（plainMode=true 即使 toolbar 默认 true 也会关闭工具栏），字面保留 # 与 * 并以换行连接 getText 文本行导出。",
  "demo.docsB.tteExMentionTitle": "带实时 @ 提及与幽灵提示的 Markdown 编辑器",
  "demo.docsB.tteExMentionWhy": "Markdown 模式（工具栏开启、minHeight 10rem），传入 mentionPeople 候选名单与 ghostText 提示 —— 输入字符即可观察幽灵提示随 docChanged 自动清空。",
} satisfies Partial<Record<StringKey, string>>;
