import type { StringKey } from "../en.ts";

// Domain wordbook module: docsA — owned exclusively by detail-page agent A
// (General + Forms (general, forms-input)). Append-only entries: mirror every key appended to en/docsA.ts in
// exact parity; never edit, reorder or duplicate keys owned by another module.
export const zhDocsA = {
  "demo.docsA.segWhen":
    "当需要在 2–5 个简短且全部可见的选项中做单选、且选择立即生效时使用 Segmented（视图模式、模型档位、过滤范围）。选项很多或标签很长时用 Dropdown/Select，独立的开关设置则用 Switch/Checkbox。",
  "demo.docsA.segVarMd":
    "默认轨道尺寸：rounded-full 托盘内 p-1 内边距，选项胶囊高 h-7，标签使用 13px text-control 字号。",
  "demo.docsA.segVarSm": "紧凑密度：轨道内边距收紧为 p-0.5，选项为 h-6 px-2.5，仍保持 13px 控件字号。",
  "demo.docsA.segVarIcon":
    "options[].icon 在标签前渲染于 aria-hidden 容器内；图标尺寸由调用方给定（如 size-4），label 只能是纯字符串。",
  "demo.docsA.segVarWrap":
    "窄容器中选项自动 flex-wrap 换行；测量到换行后托盘从 rounded-full 切为 rounded-field（sm 档为 rounded-md），选项圆角同步调整。",
  "demo.docsA.segPropValue": "当前选中的选项值。完全受控——点击已选中项仍会回调该值，不会取消选择变为空值。",
  "demo.docsA.segPropOptions":
    "按顺序渲染的选项列表。每项包含纯文本 label 和类型为 T 的 value，可选 icon 为前置 ReactNode；选项结构本身不含单项 disabled。",
  "demo.docsA.segPropOnChange":
    "回调参数为选中的 T 类型选项值（不是 DOM 事件）。方向键与 Home/End 导航同样先调用它再移动焦点。",
  "demo.docsA.segPropLabel": "写入外层 role=radiogroup 的 aria-label 无障碍名称，不会作为可见标题绘制在轨道内外。",
  "demo.docsA.segPropSize": "轨道密度档位：md 为 h-7 选项与 p-1 内边距；sm 为 h-6 px-2.5 选项与 p-0.5 内边距。",
  "demo.docsA.segPropClass": "通过 cn() 合并到外层 SEGMENT 轨道容器上的额外 Tailwind 类（不会加到单个选项胶囊上）。",
  "demo.docsA.segInhGeneric":
    "泛型 T extends string | number 由 value 与 options 推断。数字值传给 onChange 时仍是数字（仅 React key 与重测缓存键会做字符串化）。",
  "demo.docsA.segInhButtons":
    '每个选项组合 Button variant="bare" 渲染为原生 button（role="radio"、aria-checked），内部没有隐藏 input。整组禁用可外包原生 fieldset[disabled]。',
  "demo.docsA.segInhStyle":
    "尺寸与圆角来自片段和语义令牌（h-7/h-6、rounded-full、rounded-field）；SegmentedProps 仅额外接受 className，不接受 style 或任意 data 属性。",
  "demo.docsA.segBehKeyboard":
    "单选组键盘模型：漫游 tabIndex（选中项为 0；无匹配值时首项为 0；其余为 -1）。ArrowRight/ArrowDown 按数量取模向后循环，ArrowLeft/ArrowUp 向前循环，Home/End 跳到首尾；这些按键都会调用 onChange 并移动 DOM 焦点。",
  "demo.docsA.segBehWrap":
    "measureSegmentedWrapped 用「托盘高度减上下边框 > 选项高度 + 托盘上下内边距 + 1px」判定换行。对容器与父元素的 ResizeObserver 在尺寸、size 属性或 options 变化时重测，且仅在布尔换行态翻转时才 setWrapped。",
  "demo.docsA.segBehStamp":
    "选中胶囊组合 SEGMENT_ITEM_ON 与 ink-stamp shadow-card，并内联固定 --stamp-sheen: 0、--sheen-alpha: 0，琥珀印章不触发指针追光。未选项用 SEGMENT_ITEM_OFF；过渡仅限背景色、文字色与阴影（dur-fast ease-standard）。",
  "demo.docsA.segBehNoState":
    "Segmented 自身不保存选中状态——宿主必须在 onChange 中回写 value。动态更换 options 时需确保 value 仍命中某项（否则首项拿到 tabIndex 0 却没有任何项 aria-checked）。",
  "demo.docsA.segMatSummary": "内嵌的 surface-2 暖色胶囊托盘承载 bare Button 单选项；仅选中段以琥珀油墨印章浮起。",
  "demo.docsA.segMatTrack":
    "SEGMENT 轨道：inline-flex items-center gap-0.5 rounded-full bg-surface-2 p-1，组件额外拼接 max-w-full flex-wrap。",
  "demo.docsA.segMatOn":
    "SEGMENT_ITEM_ON 选中胶囊：SEGMENT_ITEM 基础类叠加 bg-accent-strong text-accent-contrast，渲染时再组合 ink-stamp 与 shadow-card。",
  "demo.docsA.segMatOff":
    "SEGMENT_ITEM_OFF 未选胶囊：在 surface-2 托盘上保持透明底，文字 text-ink-2 悬停转 text-ink，不画描边胶囊框。",
  "demo.docsA.segMatNote":
    "以上片段常量由 @hezhijie0327/zjdesign/styles 导出并被 Segmented.tsx 直接引用；sm 高度覆盖与换行圆角通过 cn() 追加。",
  "demo.docsA.segExScopeTitle": "搜索范围切换",
  "demo.docsA.segExScopeWhy": "图标加文字选项配合受控字符串状态：选项图标仅作装饰，组 label 为单选组提供无障碍名称。",
  "demo.docsA.segExCompactTitle": "工具栏中的 sm 紧凑密度",
  "demo.docsA.segExCompactWhy": 'size="sm" 将选项高度压到 h-6 以适配密集工具栏，同时不缩小 13px 控件字号。',
  "demo.docsA.segExWrapTitle": "窄侧栏中的长标签换行",
  "demo.docsA.segExWrapWhy": "max-w-xs 容器内的四个长标签自动换行；组件检测到第二行后放宽胶囊圆角，避免圆角裁切感。",
  "demo.docsA.segRelSwitch": "立即生效的布尔开关切换，而非多选一。",
  "demo.docsA.segRelRadio": "选项需要融入原生表单标签流时的原生 Radio 替代方案。",
  "demo.docsA.segRelDropdown": "当选项超过约 6 个或需要长标签与浮层菜单时更合适。",
  "demo.docsA.segRelSelect": '带表单字段外观的下拉选择（基于 Dropdown variant="field"），适合表单场景。',
  "demo.docsA.sliderWhen":
    "当数值处于已知 min/max 区间、适合直接拖动调节（音量、不透明度、圆角、阈值）时使用 Slider。需要精确键入时可与 Input 搭配；精确输入优先于拖动时直接用数值输入框。",
  "demo.docsA.sliderVarValue":
    "value、min、max 均为必填数字。宿主应保持 value 落在 [min, max] 内；进度百分比仅在 max > min 时做 0–100 收敛计算。",
  "demo.docsA.sliderVarStep": "step 默认 1，原样传给原生 range input——0.5 这类小数步长或 10 这类粗步长共用同一皮肤。",
  "demo.docsA.sliderVarDisplay":
    '可选右侧等宽读数槽（如 display="80%"）——Slider 自身不做单位格式化，display 为 undefined 时完全不渲染读数节点。',
  "demo.docsA.sliderVarCommit":
    "onCommit 在指针抬起或按键抬起时触发——把昂贵更新（画布重绘、重型过滤）放在 onCommit，轻量本地反馈留在 onChange。",
  "demo.docsA.sliderPropValue":
    "受控数值，传入原生 range input 的 value，并通过 Number(event.target.value) 转换后回调。",
  "demo.docsA.sliderPropMin": "区间下界；必填——Slider 不提供默认最小值。",
  "demo.docsA.sliderPropMax": "区间上界；必填——即使原生 HTML 默认 max 为 100 也必须显式传入。",
  "demo.docsA.sliderPropStep": "步长增量，透传给原生 input 的 step 属性（默认 1）。",
  "demo.docsA.sliderPropOnChange": "回调收到已 Number() 转换的数字新值，绝不是 DOM ChangeEvent。",
  "demo.docsA.sliderPropLabel": "同时写入原生 range input 的 aria-label 与 title；可见文字标题需由调用方自行渲染。",
  "demo.docsA.sliderPropDisplay":
    "可选右对齐等宽读数内容。只要 display !== undefined 就会渲染（空字符串也会），省略该属性才彻底隐藏读数列。",
  "demo.docsA.sliderPropDisabled":
    "给原生 range input 设置 disabled（阻断交互与回调），并将外层行透明度降至 opacity-70 而非 opacity-50，保持滑块与轨道可读。",
  "demo.docsA.sliderPropCommit":
    "可选提交回调，绑定在原生 input 的 onPointerUp 与 onKeyUp 上——不携带参数，需在闭包中读取最新受控状态。",
  "demo.docsA.sliderPropClass": "通过 cn() 合并到外层 flex 行容器（flex min-w-0 flex-1 items-center gap-3）。",
  "demo.docsA.sliderPropRef":
    'React 19 ref 属性，直接转发到底层 <input type="range"> 元素（可调用 focus、读取 value 等原生 API）。',
  "demo.docsA.sliderInhNative":
    'SliderProps 继承 Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "min" | "max" | "onChange" | "size">：其余原生属性（name、form、aria-*、data-*）会展开到 range input 上。',
  "demo.docsA.sliderInhSpreadOrder":
    "调用方的 ...rest 最先展开到 input 上，因此受控属性（aria-label、className、disabled、min、max、onChange、style、value、type）会覆盖同名 rest 键；style 在 ...rest 之后赋值，不能用 style 覆盖 --range-progress。",
  "demo.docsA.sliderInhFragment":
    'Slider 是包内唯一受许可的原生 input[type="range"] 封装——需要滑块时直接复用 Slider，不要再手写第二个 range 控件。',
  "demo.docsA.sliderBehRangeSkin":
    'input 使用 zj-range 类（外加 min-w-0 flex-1）——轨道、进度填充与滑块几何定义在 src/tokens/base.css 的 input[type="range"].zj-range 规则中，令牌驱动并适配 light/dark/black 三档。',
  "demo.docsA.sliderBehProgress":
    "内联 style 只写入 --range-progress 自定义属性：当 max > min 时取 (value-min)/(max-min)*100 并收敛在 0–100，否则为 0——CSS 读取该变量绘制已填充段。",
  "demo.docsA.sliderBehLiveVsCommit":
    "拖动或按键步进期间 onChange 随每次原生 change 事件连续触发；onCommit 仅在 pointerup/keyup 触发，因此绑在 onCommit 的重型任务不会逐像素执行。",
  "demo.docsA.sliderBehAccessibility":
    'Slider 渲染原生 range input（隐式 role="slider"），自带原生 min/max/value/step 语义与 label 提示；方向键、Home/End 等键盘行为完全遵循浏览器原生 range 行为。',
  "demo.docsA.sliderMatSummary":
    "由 zj-range 令牌皮肤绘制的原生滑轨搭配可选等宽读数——Slider 自身不绘制卡片或玻璃外壳。",
  "demo.docsA.sliderMatTrack":
    "src/tokens/base.css 中的 .zj-range 皮肤负责 webkit/moz 轨道与滑块样式，并读取内联 --range-progress 绘制填充比例。",
  "demo.docsA.sliderMatReadout":
    "读数节点使用 META（font-mono text-xs text-ink-3）并追加 min-w-10 shrink-0 text-end font-mono tabular-nums，保证数字等宽不跳动。",
  "demo.docsA.sliderMatNote":
    "META 是 Slider.tsx 引用的片段常量；.zj-range 是位于 tokens CSS 的控件皮肤（DESIGN.md 允许 range 伪元素皮肤放在该层）。",
  "demo.docsA.sliderExVolumeTitle": "带提交边界的音量控制",
  "demo.docsA.sliderExVolumeWhy":
    "拖动过程实时更新本地百分比读数，onCommit 单独记录落定值——演示 onChange 与 onCommit 的分工。",
  "demo.docsA.sliderExRangeTitle": "自定义区间上的小数步长",
  "demo.docsA.sliderExRangeWhy":
    "min=-10、max=50、step=0.5 配合自定义 °C 读数文本，说明单位格式化由宿主负责，而边界与步长透传给原生控件。",
  "demo.docsA.sliderExDisabledTitle": "启用与禁用态可读性对照",
  "demo.docsA.sliderExDisabledWhy":
    "禁用滑块保留数值与读数，在行 opacity-70 下依然清晰可读，同时原生 disabled 阻止指针与键盘修改。",
  "demo.docsA.sliderRelSwitch": "二态开关场景，不需要连续区间时使用 Switch。",
  "demo.docsA.sliderRelInput": "需要精确键入数值时单独使用或与 Slider 搭配。",
  "demo.docsA.sliderRelDropdown": "已知离散选项列表而非连续数值区间时改用 Dropdown。",
  "demo.docsA.sliderRelSegmented": "少量命名预设档位切换，无需拖动数值刻度时使用。",
  "demo.docsA.ddWhen":
    "需要自定义外观的单选下拉、带勾选的 multi-select 菜单或紧凑过滤 chip 菜单时使用 Dropdown。它是按钮触发的 listbox（Button 上带 role=combobox），不是文本输入——自由输入与联想过滤请用 Combobox 或 SearchBox。",
  "demo.docsA.ddVarBoxed":
    "默认触发器：h-9 内嵌 INPUT field-optics 方框（text-control 字号、input 闲置态边框），偏紧凑控件密度。",
  "demo.docsA.ddVarField":
    "表单字段外观：h-10 INPUT 外壳、min-w-32，INPUT_IDLE 聚焦边框与光环（或 INPUT_INVALID 危险描边），未命中选项时占位文字呈弱色。",
  "demo.docsA.ddVarChip":
    "13px 胶囊触发器，基于 CHIP_OUTLINE 与 CHIP_OUTLINE_IDLE（不是表单输入框）——适合过滤栏与工具栏 chip。",
  "demo.docsA.ddVarBare":
    "无框文字触发器（px-4 py-2 text-control，展开时带 bg-surface-2 底色），可用 underline 加底部激活横条做类标签页切换。",
  "demo.docsA.ddPropValue":
    "受控值字符串。单选模式用 options.find(o => o.value === value) 找到当前项；多选模式仍需传字符串，并配合 isSelected 与 triggerLabel。",
  "demo.docsA.ddPropOptions":
    "DropdownOption 列表，按数组顺序渲染 label、可选 icon/hint 与 disabled；传入空数组时触发器自动禁用。",
  "demo.docsA.ddPropOnChange":
    "回调单个被选中的 value 字符串（绝不是数组或事件）。多选模式下由宿主在自己维护的数组/集合里切换该值。",
  "demo.docsA.ddPropVariant": "触发器皮肤家族——只改变触发器外观配方，菜单行与浮层面板样式保持一致。",
  "demo.docsA.ddPropAlign":
    "浮层菜单相对触发器的对齐边：start 左缘对齐，end 右缘对齐（右侧偏移按 FLOAT_MARGIN 收敛）。",
  "demo.docsA.ddPropMultiple":
    "选择后保持菜单不关闭，每行选中态改由 isSelected 判定，而不再比较 option.value === value。",
  "demo.docsA.ddPropIsSelected":
    "multiple 模式下的成员判定函数：决定每个选项的 aria-selected 与琥珀勾号（不传时各选项默认视为 false）。",
  "demo.docsA.ddPropLabel":
    "触发器兜底无障碍名称（ariaLabel ?? label），同时作为 portal 出去的 role=listbox 菜单名称。",
  "demo.docsA.ddPropAriaLabel": "显式无障碍名称覆盖——与 label 同时传入时优先（accessibleName = ariaLabel ?? label）。",
  "demo.docsA.ddPropTriggerLabel":
    "替代默认选中项标签的触发器内容。多选模式下 current 未必对应单次值，建议用 triggerLabel 汇总已选项数量。",
  "demo.docsA.ddPropPlaceholder":
    '无选中项且无 triggerLabel 时显示的占位文本（触发器文字 = triggerLabel ?? current?.label ?? placeholder ?? value）。仅 variant="field" 会把占位文字染成 text-ink-3。',
  "demo.docsA.ddPropInvalid":
    '仅作用于 variant="field" 的危险描边：采用 INPUT_INVALID 与聚焦危险边框，并抑制普通展开态的琥珀色聚焦环（open && !invalid）。',
  "demo.docsA.ddPropDisabled":
    "禁用触发器 Button（条件为 disabled || options.length === 0），并在 field/boxed 外壳上加 opacity-40。",
  "demo.docsA.ddPropMinWidth":
    "菜单最小宽度（px）——实际菜单 minWidth 取 Math.max(触发器宽度, minWidth ?? 176)，maxWidth 收敛到视口宽度减去两侧 FLOAT_MARGIN。",
  "demo.docsA.ddPropIcon":
    "触发器上的前置图标——优先于当前选项自带 icon（icon ?? current?.icon）。选项本身也可携带 icon 与 hint 字段。",
  "demo.docsA.ddPropOnOpen": "在 openMenu() 内且仅从关闭变为打开时调用一次（关闭或重复渲染不会触发）。",
  "demo.docsA.ddInhOverlay":
    "菜单通过 portal 挂载到 container ?? overlayMenuHost ?? overlayPanel ?? document.body。Modal/Drawer 上下文提供的浮层宿主会被自动采用，也可显式传 container 覆盖。",
  "demo.docsA.ddInhSlots":
    "headerExtra 与 footer 渲染在选项列表上下方的 role=presentation 容器中（非选项内容）；内部放交互控件时焦点仍在 menuRef 内被识别为菜单内部。",
  "demo.docsA.ddInhClassNames":
    "三个独立合并入口：外层 relative 容器用 className，触发器 Button 在展开与收起两态都用 triggerClassName，浮动面板用 menuClassName。",
  "demo.docsA.ddInhMoreProps":
    "其余可用属性：underline（bare 触发器底部横条）、id（触发器 Button id）与 align/minWidth 布局参数——DropdownProps 不会把任意属性展开到触发器 Button 上。",
  "demo.docsA.ddBehKeyboard":
    "aria-activedescendant 焦点模型：菜单展开时焦点始终留在 role=combobox 触发按钮上。关闭态 ArrowDown/ArrowUp/Enter/Space 打开菜单；展开态方向键跳过 option.disabled 循环、Home/End 跳到首尾可用项（按方向扫描）、Enter 选中当前 active 项。展开后 Space 不负责选中。",
  "demo.docsA.ddBehActiveScroll":
    "通过直接调整 menu.scrollTop（按菜单与选项 rect 计算上下差值）让高亮项可见——刻意不用 Element.scrollIntoView，避免连带滚动外层页面容器。",
  "demo.docsA.ddBehPlacement":
    "菜单以 fixed 定位按触发器实时 rect 计算（measureMenuPlacement）：下方剩余空间小于预估高度 + 6px 时向上翻，列表高度上限 320px（上翻时最低 120px）；程序性滚动通过 rAF 跟随重定位，仅当触发器滚出视口或裁剪容器时才关闭。",
  "demo.docsA.ddBehDismiss":
    "关闭职责清晰拆分：Escape 归 useOverlayLayer（trapFocus: false）所有，不会连带关闭父级 Modal/Drawer；外部 pointerdown/focusin、菜单外非 Ctrl 滚轮、外部 touchmove 与窗口 resize 立即关闭。菜单内部滚动永不关闭。",
  "demo.docsA.ddBehSelection":
    "单选模式以 option.value === value 判定选中、显示琥珀 Check 图标并在选中后关闭。多选模式以 isSelected?.(value) ?? false 判定并保持展开（两种模式 pick 都回调 onChange(option.value)）。禁用选项带原生 disabled 与 opacity-40，且被键盘导航跳过。",
  "demo.docsA.ddMatSummary":
    "下方是内嵌纸面 INPUT 或描边 CHIP 触发器，上方是毛玻璃浮层菜单——玻璃材质用于浮动菜单外壳，绝不用于正文阅读面。",
  "demo.docsA.ddMatField":
    "boxed 与 field 触发器组合 INPUT（field-optics 内嵌外壳）；field 额外使用 h-10 text-control、INPUT_IDLE 聚焦边框/光环和 INPUT_INVALID 危险边。",
  "demo.docsA.ddMatChip":
    "chip 变体组合 CHIP_OUTLINE 与 CHIP_OUTLINE_IDLE（13px 胶囊）；bare 变体用纯文字类，underline 时附加 bg-accent-strong 圆角横条。",
  "demo.docsA.ddMatMenu":
    "浮动面板使用 MENU（GLASS_STRONG + rounded-menu p-1）、列表滚动区用 SCROLLBAR_NONE，z-90，并按 openUp 选择 origin-top 或 origin-bottom 播放 animate-glass-in / animate-glass-out。",
  "demo.docsA.ddMatRow":
    "每个选项行在 bare Button 内使用 MENU_ROW 与 role=option：选中标签 font-medium text-ink，hint 行为 text-xs text-ink-3。",
  "demo.docsA.ddMatNote":
    "以上列出的片段均由 Dropdown.tsx 从 styles/fragments.ts 导入。右侧箭头过渡使用 dur-base，展开时旋转 180°。",
  "demo.docsA.ddExFieldTitle": "带占位提示的 field 下拉",
  "demo.docsA.ddExFieldWhy":
    '受控 variant="field" 选择器演示 label 与菜单对齐方式，宿主状态驱动 value 并在下方展示文字摘要。',
  "demo.docsA.ddExMultiTitle": "多选通道选择器",
  "demo.docsA.ddExMultiWhy":
    "演示多选真实契约：onChange 在宿主数组状态中切换单个字符串，isSelected 标记成员关系，triggerLabel 汇总数量，选择后菜单保持展开。",
  "demo.docsA.ddExRichTitle": "带图标、副标题与禁用项的 chip 触发器",
  "demo.docsA.ddExRichWhy":
    'variant="chip" 搭配 DropdownOption.hint 副标题行与禁用选项，键盘导航和鼠标点击都会跳过禁用项。',
  "demo.docsA.ddRelSelect": "基于 Dropdown field 外观封装、带标签关联的标准表单选择组件。",
  "demo.docsA.ddRelCombobox": "文本输入加联想列表（支持自由文本）而非纯按钮触发器的场景。",
  "demo.docsA.ddRelSegmented": "2–5 个简短选项无需展开菜单即可直接切换的内联单选。",
  "demo.docsA.ddRelSearchBox": "带提交与建议浮层的自由文本搜索输入。",
  "demo.docsA.sbWhen":
    "搜索入口与紧凑文本输入使用 SearchBox：主搜索栏用 capsule，内联过滤条用 panel，自带卡片里的无边框输入区用 bare，通用 TipTap 文本框用 field。内部经 TipTapEditor 渲染 ProseMirror contenteditable（不是原生 input），onChange 回传字符串。",
  "demo.docsA.sbVarCapsule":
    '默认变体：form[role="search"] 胶囊，INPUT 外壳 + rounded-full bg-surface shadow-card，h-12 几何（hideSubmit 时改为 py-2），带放大镜与琥珀主提交圆钮（hideSubmit 可隐藏圆钮）。',
  "demo.docsA.sbVarPanel":
    "带框过滤条：INPUT 外壳、px-3 py-2 text-control 与 size-3.5 放大镜，无 <form> 元素，也不渲染建议浮层（showPanel 排除 panel）。仅当传入 onClear 且 value 非空时才显示清除按钮。",
  "demo.docsA.sbVarBare":
    "由外层卡片装扮的无边框内联输入区：默认多行（singleLine 为 false）、多行时显示工具栏（toolbar = isBareVariant && !singleLineFinal），序列化沿用 TipTap 默认 markdown。",
  "demo.docsA.sbVarField":
    '通用 INPUT field-optics 文本框：单行 min-h-10、多行 min-h-16，支持 prefix/suffix 槽与 invalid 光环，format 默认 "text"，默认不加 role="searchbox"（保持普通 textbox 角色）也不带放大镜。',
  "demo.docsA.sbPropValue": "受控文本值——传给 TipTapEditor 的 value，提交时原样作为 onSubmit(query) 的参数。",
  "demo.docsA.sbPropOnChange": "由 TipTapEditor 以序列化字符串回调（不是事件；非 markdown 格式时也不会夹带 HTML）。",
  "demo.docsA.sbPropVariant": "外观配方——决定外壳类、singleLine/toolbar 默认值、内部 ARIA role 以及是否允许建议浮层。",
  "demo.docsA.sbPropOnSubmit":
    "提交回调，参数为当前 value。单行/panel/capsule 按 Enter 触发（多行 bare/field 需 Cmd/Ctrl+Enter，Shift+Enter 永不提交），点击胶囊提交圆钮或触发表单提交也会调用。",
  "demo.docsA.sbPropPlaceholder":
    '透传给 TipTapEditor 的占位文本：解析规则为 placeholder ?? (isField ? "" : t("search.placeholder"))。',
  "demo.docsA.sbPropLabel":
    '写入 contenteditable 表面的 aria-label（同时传给 TipTap label）。默认取包内 i18n 文案 t("search.inputLabel")。',
  "demo.docsA.sbPropHideSubmit":
    "仅作用于 capsule：隐藏琥珀色主提交圆钮，并将表单内边距/高度从 h-12 pe-2 ps-5 改为 py-2 pe-2 ps-4。",
  "demo.docsA.sbPropOnClear":
    '清除行为覆盖：传入后点击清除按钮只调用 onClear()，不再自动调用 onChange("")——宿主必须在 onClear 里清空自身状态（否则受控 value 不变）。未传 onClear 时调用 onChange("") 并重新打开建议列表。两种路径最后都会重新聚焦编辑器。',
  "demo.docsA.sbPropSuggestions":
    '非 panel 变体的建议行数据。仅当 suggestions.length > 0 或传入 footer（且 !isPanel && isOpen）时才渲染浮层。variant="panel" 永不渲染建议浮层。',
  "demo.docsA.sbPropOpen":
    "受控建议浮层展开状态（open ?? innerOpen）。非受控模式在 !isPanel && !disabled 时聚焦根节点自动打开，焦点移出根节点与浮层后关闭。",
  "demo.docsA.sbPropOnOpenChange": "每当内部请求切换展开态 setOpen(next) 时触发（仅非受控时才同步修改内部状态）。",
  "demo.docsA.sbPropActiveIndex":
    "受控的建议行高亮下标（控制 aria-selected 与 bg-surface-2/60）。默认 -1 不高亮任何行——SearchBox 内部没有 ArrowUp/ArrowDown 处理逻辑，也不会自行修改 activeIndex。",
  "demo.docsA.sbPropOnSuggestionSelect":
    "选中建议行后的附加回调。pick() 总是先执行 onChange(suggestion.value) 与 setOpen(false)，再调用 onSuggestionSelect(suggestion)。",
  "demo.docsA.sbPropInvalid":
    '危险态光环：shellFocusClass 由 INPUT_FOCUS_WITHIN 换成 INPUT_INVALID + 聚焦危险边框/光环，并在可编辑内容上设置 aria-invalid="true"。',
  "demo.docsA.sbPropDisabled":
    "禁用 TipTap 编辑（editable=false），阻止表单提交与建议自动展开，并在非 bare 外壳上加 pointer-events-none opacity-40。",
  "demo.docsA.sbPropSingleLine":
    "覆盖换行与回车提交行为。默认 !isBareVariant（capsule/panel/field 为 true，bare 为 false），原样传给 TipTapEditor 的 singleLine。",
  "demo.docsA.sbPropFormat":
    '透传给 TipTapEditor 的序列化格式：format ?? (isField ? "text" : undefined)——field 默认纯文本，bare 保持 TipTap 默认 markdown。',
  "demo.docsA.sbPropPrefix":
    '前置插槽仅通过 leadingIcon 对 variant="field" 生效（capsule 和 panel 固定显示自带 Search 图标；bare 分支不渲染 leadingIcon）。',
  "demo.docsA.sbPropSuffix":
    "位于 controls 内部的后缀插槽，排在清除与提交按钮之前，对四种变体都生效（外层 shrink-0 text-ink-3 容器将子 svg 统一为 size-4）。",
  "demo.docsA.sbInhTipTap":
    '输入引擎为 TipTapEditor（ProseMirror）。非 field 变体给 editableProps 加 role="searchbox"，field 保持默认 textbox 角色；默认 autoCapitalize="none"、spellCheck=false 与 aria-label 由 SearchBox 提供。调用方可传 editableProps 扩展或覆盖（在 editableProps 对象中最后展开）。',
  "demo.docsA.sbInhPassThrough":
    "透传给 TipTapEditor 的其余属性包括 onKeyDownCapture（在 SearchBox 自身提交拦截之前执行）、onKeyDown（在 handleEditorCapture 内调用）、editableRef（与内部 editableDom ref 组合）、ghostText、toolbar、compact、dense、maxHeight、id 以及 footer（渲染在建议 Popover 内）。",
  "demo.docsA.sbInhLabels":
    '内置 i18n 默认文案来自 useZjT()：clearLabel → t("searchbox.clear")，submitLabel → t("searchbox.submit")，suggestionsLabel → t("searchbox.suggestions")。其余几何默认值：dense = false、panelMaxHeight = 384、compact = !isBareVariant、toolbar = isBareVariant && !singleLineFinal、ghostText = null。',
  "demo.docsA.sbBehIme":
    "输入法组合态安全守卫：handleEditorCapture 检查 event.nativeEvent.isComposing || event.keyCode === 229 并提前返回（event.defaultPrevented、disabled 或未传 onSubmit 时同样跳过）。中文/日文输入法确认候选的 Enter 不会误提交未上屏文本。",
  "demo.docsA.sbBehLastSuggestions":
    "防关闭闪烁：lastSuggestions ref 缓存最近一次非空建议列表，使 Popover 播放退出动画期间 panelSuggestions 仍有行可渲染，不会在关闭中途突然变空白。",
  "demo.docsA.sbBehMouseDown":
    '建议行是 role="listbox" 内带 role="option"、tabIndex={-1} 的 bare Button。选中逻辑放在 onMouseDown 并调用 event.preventDefault()，因此触发 pick 前焦点不会先跳到按钮上导致 blur 关浮层。',
  "demo.docsA.sbBehRowContent":
    "建议行结构：可选 image 渲染 size-9 rounded-lg 的 <Image> 缩略图（失败回退 Search 图标）；文本区显示 suggestion.title ?? suggestion.label（单行截断）及可选 text-xs text-ink-3 的 subtitle。",
  "demo.docsA.sbMatSummary":
    'SearchBox 输入外壳采用光学 INPUT 纸面材质；建议浮层通过 Popover variant="strong" 使用浮动玻璃与 MENU_ROW 选项行。',
  "demo.docsA.sbMatInput":
    "INPUT 片段为 capsule、panel 和 field 变体提供 field-optics 内嵌纸面背景与 rounded-field 边框外壳（capsule 再叠加 rounded-full 变成全圆角）。",
  "demo.docsA.sbMatFocus":
    "INPUT_FOCUS_WITHIN 提供边框/背景过渡与聚焦琥珀光环；invalid 时替换为 INPUT_INVALID 并显式叠加 focus-within:border-danger focus-within:ring-2 focus-within:ring-danger/20。",
  "demo.docsA.sbMatRow":
    "MENU_ROW 负责每个建议选项行的基础外观；高亮行额外加 bg-surface-2/60 并设置 aria-selected=true。",
  "demo.docsA.sbMatNote":
    '列出的片段均由 SearchBox.tsx 直接导入。建议浮层容器本身的材质来自 elements/Popover（variant="strong"），而非 SearchBox 的类名。',
  "demo.docsA.sbExCapsuleTitle": "带提交状态的胶囊搜索",
  "demo.docsA.sbExCapsuleWhy":
    'variant="capsule" 渲染真实 form[role="search"] 与琥珀提交圆钮；按 Enter 或点圆钮都会以当前值触发 onSubmit。',
  "demo.docsA.sbExFieldTitle": "带前置图标与错误光环的 field 输入",
  "demo.docsA.sbExFieldWhy":
    'variant="field" 去掉 searchbox 角色与放大镜，提供 prefix/suffix 槽与纯文本序列化，适合标签、别名或数量等非搜索字段。',
  "demo.docsA.sbExSuggestTitle": "过滤建议浮层",
  "demo.docsA.sbExSuggestWhy":
    "宿主按当前文本过滤后传入 suggestions；点击某行会通过 onMouseDown 调用 onChange(suggestion.value) 并关闭建议浮层。",
  "demo.docsA.sbRelDropdown": "选项集合已知且有限、需要完整键盘 listbox 导航时改用 Dropdown。",
  "demo.docsA.sbRelCombobox": "基于原生 input、带 combobox 角色并支持自由文本的输入框。",
  "demo.docsA.sbRelCommand": "带分组动作与全局快捷键触发的完整命令面板对话框。",
  "demo.docsA.sbRelInput": "不需要 TipTap 格式或建议浮层时使用的纯原生表单输入框。",
  "demo.docsA.kbdWhen":
    "在正文、菜单或命令标签中展示按键与快捷键提示时使用 Kbd。它是纯展示、非交互的小胶囊——不要把点击动作挂在它上面（可点击动作请用 Button 或菜单项）。",
  "demo.docsA.kbdVarSpan": "默认元素：内联 <span>——放在按钮、菜单行与标题内都安全，不强制使用语义 <kbd> 标签。",
  "demo.docsA.kbdVarKbd": '通过 as="kbd" 输出语义 <kbd> 元素，视觉配方完全一致——文档正文描述真实键盘输入时优先使用。',
  "demo.docsA.kbdVarBare":
    "去掉键帽外壳，只保留 font-mono text-xs text-ink-2——放在共享组合键外框（如 MONO_CHIP）里，让整个组合键共用一个框。",
  "demo.docsA.kbdPropChildren": "渲染在 span/kbd 元素内的按键符号或文字。",
  "demo.docsA.kbdPropBare":
    "为 true 时完全跳过 MONO_CHIP、rounded-field 与 shadow-keycap，仅保留 font-mono text-xs text-ink-2。",
  "demo.docsA.kbdPropAs": '渲染的标签名："span"（默认）或语义 "kbd"——两者类名与样式完全相同。',
  "demo.docsA.kbdPropClass": "在 shell/bare 类之后通过 cn() 合并——可干净地覆盖内边距、颜色或阴影工具类。",
  "demo.docsA.kbdInhProps":
    "KbdProps 是封闭的精简接口（{ children, className?, bare?, as? }）——不继承 HTMLAttributes：onClick、style、title、id 与 aria-* 都会被 TypeScript 拒绝（需要布局属性时请外包一层 span）。",
  "demo.docsA.kbdInhKeycap":
    "非 bare 配方组合 MONO_CHIP（描边、font-mono、text-xs、text-ink-2）与 rounded-field bg-surface px-1.5 shadow-keycap：cn() 将语义圆角 rounded-field 覆盖 CHIP 的 rounded-full、px-1.5 覆盖 px-2.5，使外观是方角键帽而非圆形胶囊。",
  "demo.docsA.kbdInhClose":
    "Kbd 是 src/atoms 内受许可的轻量 HTML 封装之一——精简是刻意设计。不要把 Kbd 套进 Kbd，也不要在它周围嵌套交互控件。",
  "demo.docsA.kbdBehShadow":
    "shadow-keycap 是 cn.ts shadow 组合里登记的令牌阴影档（shadow-card、shadow-pop、shadow-keycap、shadow-keycap-held 都能与 className 正确合并覆盖）。",
  "demo.docsA.kbdBehComboSeparators":
    'Kbd 原样渲染 children，从不自动插入 "+"——组合键的分隔符由调用方提供（装饰性分隔符加 aria-hidden="true"，避免读屏在每个按键间朗读加号）。',
  "demo.docsA.kbdBehSemantic":
    'as="kbd" 只改变 DOM 标签语义（<kbd> 表示用户键盘输入），CSS 类保持不变，因此同一行混用 span 与 kbd 不会造成基线错位。',
  "demo.docsA.kbdMatSummary":
    "键帽使用不透明纸面（bg-surface + border-line）配实体底部键影（shadow-keycap）——实心小键帽，不用半透明玻璃。",
  "demo.docsA.kbdMatMono":
    "MONO_CHIP 提供 font-mono text-xs、border-line 与 rounded-full 基础，Kbd 再用 rounded-field、bg-surface、px-1.5 与 shadow-keycap 收窄成键帽。",
  "demo.docsA.kbdMatBare": "bare 模式只保留等宽字号与 ink-2 颜色，使其安静嵌入单个外层 MONO_CHIP 组合框内。",
  "demo.docsA.kbdMatNote":
    "MONO_CHIP 由 @hezhijie0327/zjdesign/styles 导出；shadow-keycap 与 rounded-field 是在 cn.ts 登记的令牌工具类。",
  "demo.docsA.kbdExSeqTitle": "正文中的语义 kbd 按键序列",
  "demo.docsA.kbdExSeqWhy": 'as="kbd" 赋予真实键盘输入正确的语义标签，分隔符号作为普通文本放在各键帽之外。',
  "demo.docsA.kbdExComboTitle": "共享外框内的 bare 按键",
  "demo.docsA.kbdExComboWhy": "bare 去掉单键边框，让 Ctrl+K 与 ⌘+Shift+P 读作一个整体组合键帽而非三个独立胶囊。",
  "demo.docsA.kbdRelLabelKey": "设置项左侧标签配右侧快捷键组合的 LabelWithKey 组件。",
  "demo.docsA.kbdRelButton": "外观像按键但需要真正响应点击动作时改用 Button。",
  "demo.docsA.kbdRelTooltip": "配合 IconButton 工具提示展示快捷键提示的 Tooltip。",
  "demo.docsA.kbdRelBadge": "用于非键盘元数据的状态/计数胶囊（支持 tone 与实底/描边变体）。",
  "demo.docsA.copyWhen":
    "凡是把文本复制到剪贴板的操作（行内代码、Shell 命令、API 密钥、分享链接或生成的 Markdown）都用 CopyButton。它是全家族唯一复制控件：封装了 useCopy、剪贴板权限失败处理与反馈，调用方不要再手写复制逻辑。",
  "demo.docsA.copyVarIcon":
    '默认形态（省略 variant 或传 "icon"）：IconButton 外观，Copy 图标（size-4）在反馈窗口内切换为 text-ok 的 Check 图标。',
  "demo.docsA.copyVarPill":
    'variant="pill"：Button variant="bare" 套上 OUTLINE_PILL（h-9 bg-surface px-3 py-0），带前置图标与可见文字——适合独立复制行。',
  "demo.docsA.copyVarSwap":
    'feedback="swap"（默认）：在 feedbackMs（默认 1600ms）内保持 Check 已复制状态，并将 pill 边框与文字染成 ok 令牌色。',
  "demo.docsA.copyVarToast":
    'feedback="toast"：关闭本地图标切换窗口（useCopy 传 0），改为弹出成功 toast——适合异步生成内容、用 toast 反馈比图标闪烁更清晰的场景。',
  "demo.docsA.copyPropValue":
    "要复制的字符串，或同步/异步取值函数（() => string | Promise<string>）——copyText 会先 await 取值函数再写剪贴板。取值函数抛错按复制失败处理。",
  "demo.docsA.copyPropVariant":
    '两种形态的判别字段：省略或传 "icon" 为纯图标分支，传字面量 "pill" 为文字胶囊分支。决定 TypeScript 允许使用 icon/text 还是 IconButton 扩展属性。',
  "demo.docsA.copyPropLabel":
    '无障碍名称（默认 t("copy.idle")）。在 pill 形态中若未传 text，也作为可见文字兜底；反馈期间若设置了 copiedLabel，aria-label 切换为 copiedLabel。',
  "demo.docsA.copyPropCopiedLabel":
    "copied 为 true 期间的临时标签：两种形态都会切换 aria-label 与 pill 可见文字，并在纯图标形态额外渲染一个 sr-only 文本节点。",
  "demo.docsA.copyPropFeedback":
    '反馈渠道："swap"（在 feedbackMs 内切换图标/文字）或 "toast"（弹 toast 通知）。无论选哪种，失败反馈一律走 toast。',
  "demo.docsA.copyPropFeedbackMs":
    "swap 模式下 copied=true 持续的毫秒数。连续点击会先 clearTimeout 再重设定时器，快速连点不会让反馈提前消失。",
  "demo.docsA.copyPropToastText":
    'feedback="toast" 时成功 toast 的文案（解析为 toastText ?? t("copy.copied")）。swap 模式下不会展示。',
  "demo.docsA.copyPropText":
    "仅 pill 可用的可见文字。空闲时显示 (text ?? resolvedLabel)，copied 且设了 copiedLabel 时显示 copiedLabel。icon 分支类型声明了 text?: never，传入会报类型错误。",
  "demo.docsA.copyPropIcon":
    '仅 pill 可用的前置图标覆盖（默认 <Copy className="size-4" />）；copied 期间无论自定义图标是什么都会替换为 Check 图标。icon 分支同样声明 icon?: never。',
  "demo.docsA.copyInhIconBranch":
    'icon 分支属性 = CopySharedProps & Omit<IconButtonProps, "label" | "children" | "onClick" | "value" | "variant"> & { variant?: "icon" }——size、disabled、shape、dot 可传给 IconButton，但 onClick 与 children 归 CopyButton 所有。',
  "demo.docsA.copyInhPillBranch":
    'pill 分支属性 = CopySharedProps & Omit<ButtonProps, "label" | "children" | "onClick" | "value" | "variant"> & { variant: "pill", icon?, text? }——Button 的 size/disabled/type 通过 ...buttonProps 展开到 Button variant="bare" 上。',
  "demo.docsA.copyInhClipboard":
    '剪贴板写入走 navigator.clipboard.writeText(text)（hooks/useCopy 中的 copyText）——只使用现代异步 Clipboard API，没有过时的 execCommand("copy") 兜底。非安全上下文或权限被拒会失败并进入失败反馈。',
  "demo.docsA.copyBehFailure":
    '失败契约：useCopy().copy 捕获异常并返回 false；CopyButton 随后调用 toast(t("copy.failed"), "danger")——异步 value 取值函数抛错或剪贴板权限被拒时同样如此。',
  "demo.docsA.copyBehCopiedIcon":
    '已复制态视觉：两种形态都把主图标换成 <Check aria-hidden="true" className="size-4 text-ok" />；pill 还在 OUTLINE_PILL 上额外合并 border-ok text-ok。',
  "demo.docsA.copyBehTiming":
    '当 feedback="toast" 时，CopyButton 给 useCopy 传入定时时长 0——copied 虽会置 true 但在 0ms 后即重置，因此 pill/图标外观保持基本稳定，只由 toast 确认复制成功。',
  "demo.docsA.copyBehToasterHost":
    "要让 toast 通知真实可见，宿主应用根部必须挂载 Toaster 组件（包导出 Toaster 与全局 toast 总线）。",
  "demo.docsA.copyMatSummary":
    "CopyButton 的材质直接继承 Button 或 IconButton，不另造第三种外壳：pill 是 bg-surface 上的描边胶囊，icon 是标准 IconButton 外观。",
  "demo.docsA.copyMatPill":
    'OUTLINE_PILL 片段加 h-9 bg-surface px-3 py-0 以及可选的 copied 态 border-ok text-ok 共同组成 Button variant="bare" 上的 pill 皮肤。',
  "demo.docsA.copyMatIcon":
    "icon 形态把 className 直接传给 IconButton——悬停、按压、禁用状态与几何完全由 IconButton 自身的 variant 和 size 决定。",
  "demo.docsA.copyMatNote":
    "OUTLINE_PILL 是 CopyButton.tsx 导入的片段；已复制态着色使用 text-ok 与 border-ok 语义令牌。",
  "demo.docsA.copyExIconTitle": "行内代码配复制图标",
  "demo.docsA.copyExIconWhy": '默认 icon 变体配合 size="sm" 放在等宽代码片段旁——紧凑不抢布局宽度，适合标题栏与代码行。',
  "demo.docsA.copyExPillTitle": "带命令与反馈文字的 pill 复制",
  "demo.docsA.copyExPillWhy":
    'variant="pill" 组合 text、自定义 icon 与 copiedLabel，让用户同时看到命令上下文与明确的“已复制”确认。',
  "demo.docsA.copyExToastTitle": "异步取值加 toast 反馈",
  "demo.docsA.copyExToastWhy":
    'value 支持函数——传 () => buildExport() 在点击时再生成 Markdown 或获取文本，并用 feedback="toast" 加 toastText 弹出确认。',
  "demo.docsA.copyRelButton": '通用命令按钮——CopyButton 的 pill 形态内部正是组合 Button variant="bare"。',
  "demo.docsA.copyRelIconBtn": "纯图标触发器基座——CopyButton 的 icon 形态内部组合 IconButton。",
  "demo.docsA.copyRelToast": "在应用根部挂载一次 Toaster，让 toast 模式的复制反馈可见。",
  "demo.docsA.copyRelCodeCard": "头部已内置面向代码复制的 CopyButton 的代码块组件。",
  "demo.docsA.accWhen":
    "当次级区块需要折叠在标题行下方、允许单开或多开时使用 Accordion（常见问题、设置分组、筛选详情）。它自带 CARD + DIVIDE_LIST 卡片外壳——直接放在页面上即可，不要再包一层带内边距的卡片。",
  "demo.docsA.accVarSingle":
    '非受控单开默认展开第一项（defaultValue ?? items[0]?.id）。点击已展开项可将其收起为 ""（允许零展开）。',
  "demo.docsA.accVarMultiple": "multiple 使非受控初始值变为空数组，切换时把 id 累积到数组而不是替换单个字符串。",
  "demo.docsA.accVarExtra":
    "每项额外的尾部插槽，位于弹性标题与箭头之间（计数胶囊、元信息）——建议放非交互内容，若可点击需自行阻止冒泡。",
  "demo.docsA.accVarUnmount":
    "默认收起后面板仍保留挂载（重开即时、内部状态保留）；传 true 则在 Collapse 收起过渡结束后卸载内容。",
  "demo.docsA.accPropItems":
    "按顺序渲染的行。每项需唯一字符串 id（用于标题/面板 DOM id 和展开状态）、title、content 以及可选 extra / disabled。",
  "demo.docsA.accPropValue": "受控展开 id（字符串）或展开 id 数组。传入后不再更新内部状态，只回调 onValueChange。",
  "demo.docsA.accPropDefaultValue": '非受控初始展开状态。省略时 multiple 默认 []，单开默认 items[0]?.id ?? ""。',
  "demo.docsA.accPropOnValueChange":
    '回传下一个字符串（字符串模式）或字符串数组（数组模式）。参数类型是联合类型，宿主处理函数中用 typeof value === "string" 收窄。',
  "demo.docsA.accPropMultiple":
    "开启多开初始语义；注意展开容器形状实际由 open（value ?? inner）是字符串还是数组决定（建议多选时同时传数组 defaultValue/value 使形状明确）。",
  "demo.docsA.accPropUnmountAfterHide": "透传给 Collapse：false 收起后保留挂载；true 折叠过渡完成后卸载面板内容。",
  "demo.docsA.accPropClassName": "通过 cn() 合并到外层 CARD + DIVIDE_LIST 容器上。",
  "demo.docsA.accInhHeaderBtn":
    '标题行组合 Button variant="bare"（原生 type="button"），带 aria-expanded 与指向 panelId 的 aria-controls——不要在 Accordion 外围再手写标题按钮。',
  "demo.docsA.accInhCollapse":
    '面板使用 elements/Collapse 渲染，带 role="region" 与 aria-labelledby={headerId}（基于 useId 的实例前缀避免同页多个手风琴 id 冲突）。',
  "demo.docsA.accInhClosedProps":
    "AccordionProps 是封闭接口（不展开原生 div 属性）：布局覆盖用 className，单行禁用用 item.disabled，不要期望根节点接收 data-*。",
  "demo.docsA.accBehSingleToggle":
    '字符串单开模式切换逻辑为 next = open === id ? "" : id（点击已展开项会全部收起）。数组分支执行 next = open.includes(id) ? open.filter(...) : [...open, id]，新展开 id 追加在数组末尾（数组顺序反映点击顺序而非 items 顺序）。',
  "demo.docsA.accBehDisabled":
    "禁用项给标题 Button 设置原生 disabled 并加 opacity-40，onClick 包装层也检查 if (!item.disabled)——程序化或键盘触发都无法切换禁用行。",
  "demo.docsA.accBehChevron":
    "箭头 ChevronDown（size-4 text-ink-3）在展开时通过 transition-transform 旋转 180°；标题行仅对背景色做过渡（hover:bg-surface-2），标题本身不做高度动画。",
  "demo.docsA.accMatSummary":
    "Accordion 是抬升的不透明纸面卡片（CARD）加细分隔线，标题行是扁平 bare Button——不用玻璃材质也不加追光。",
  "demo.docsA.accMatCard": "外层容器片段：rounded-card border border-line bg-surface paper-optics shadow-card。",
  "demo.docsA.accMatDivide": "外层片段：divide-y divide-line/70 在相邻项之间添加细分隔线（每项外包一层 div）。",
  "demo.docsA.accMatNote":
    "CARD 与 DIVIDE_LIST 由 Accordion.tsx 从 styles/fragments.ts 导入；内容区留白（px-5 pb-4 text-sm text-ink-2）为内联工具类。",
  "demo.docsA.accRelCollapse": "Accordion 每个面板内部就是 Collapse；单个折叠区或自定义触发布局可直接用 Collapse。",
  "demo.docsA.accRelSection": "当区块内容应常显而非折叠时，用 SectionHeading 组织页面标题层级。",
  "demo.docsA.accRelList": "带前置/尾部插槽和可选整行点击的平铺列表，而非折叠面板。",
  "demo.docsA.accExFaqItemsTitle": "带附加槽的非受控 FAQ",
  "demo.docsA.accExFaqItemsWhy": "单开默认展开首项，标题与箭头之间带 extra 元信息胶囊，禁用项忽略点击。",
  "demo.docsA.accExControlledMultiTitle": "受控多开数组",
  "demo.docsA.accExControlledMultiWhy":
    '传入数组 value，并用 typeof value === "string" 收窄回调参数，保证宿主状态始终是 string[]。',
  "demo.docsA.statWhen":
    "Statistic 用于单个 KPI 指标展示——大号衬线数字配可选等宽单位、小号变化行与弱色标签。可用网格排列多个指标，或在 value 中放入 AnimatedNumber 实现数字补间动画。",
  "demo.docsA.statVarInk": "默认数值颜色：text-ink（纸面上的墨色文字）。",
  "demo.docsA.statVarAccent": "琥珀色数值：text-accent，用于一组指标中的主打或高亮项。",
  "demo.docsA.statVarUnit":
    "作为等宽 text-sm text-ink-3 文本渲染在大号衬线行内数值之后，带 ms-1 间距——单位从属于数字主体。",
  "demo.docsA.statVarDelta":
    '不带颜色的外层容器 <p className="mt-1 text-xs">——内部颜色与语义由调用方提供（如 text-ok / text-danger），负变化不会自动变红。',
  "demo.docsA.statPropValue":
    '主数值内容。直接传 number 时按 React 原样输出、不做千分位格式化——请传预格式化的字符串如 "12,845" 或 <AnimatedNumber> 节点。',
  "demo.docsA.statPropLabel":
    "渲染在整块底部的说明文字（位于数值与 delta 之后），样式 text-xs text-ink-3——DOM 顺序是数值（含单位）→ delta → label，并非 label 在最上方。",
  "demo.docsA.statPropUnit":
    "主数值右侧的单位后缀（ms、models、tokens），强制使用 font-mono text-sm font-normal text-ink-3，不继承粗体大号衬线样式。",
  "demo.docsA.statPropDelta":
    "数值与 label 之间的可选趋势行。颜色类由调用方完全控制，Statistic 自身不内置涨跌配色逻辑。",
  "demo.docsA.statPropTone":
    "只作用于主数值 <p> 的颜色（text-ink 或 text-accent）；单位、delta 与 label 保持各自固定颜色。",
  "demo.docsA.statPropClassName": "合并到外层 min-w-0 div 上——配合 grid 布局与 min-w-0 构建自适应指标行。",
  "demo.docsA.statInhNoCard":
    "Statistic 不绘制卡片外壳或边框（仅一个带文字的 min-w-0 div）——按场景自行在外层包卡片或网格容器。",
  "demo.docsA.statInhFontScale":
    "主数值字号固定为 font-serif text-3xl font-bold leading-tight tabular-nums——外层 className 作用在根 div 上不会覆盖内部 <p> 的字号，跨行对齐时建议保持默认 3xl。",
  "demo.docsA.statBehOrder":
    "DOM 顺序为：<p> 主数值（数值+单位 span）→ 可选 <p> delta → 可选 <p> label。读屏器与视觉流均先读数值再读下方说明标签。",
  "demo.docsA.statBehSlots":
    '所有插槽（value、label、unit、delta）都是原样渲染的 ReactNode，外层用真值判断（value 传数字 0 会正常显示 "0"；unit/delta/label 传空字符串则不渲染）。',
  "demo.docsA.statRelAnimated": "放进 value 中，让指标数值变化时平滑过渡。",
  "demo.docsA.statRelStatCard": "带等宽主数值、按符号着色 delta 与可选迷你趋势线的仪表盘指标块。",
  "demo.docsA.statRelDash": "紧凑的 StatTile dt/dd 指标块与 CARD_FLAT 仪表盘表面配方。",
  "demo.docsA.statExMetricFacesTitle": "单位、强调色与着色 delta",
  "demo.docsA.statExMetricFacesWhy":
    "展示 label 位于数值下方、使用预格式化字符串数值（避免无千分位的原始数字）以及由调用方指定颜色的 delta。",
  "demo.docsA.statExAnimatedValueTitle": "在 value 中组合 AnimatedNumber",
  "demo.docsA.statExAnimatedValueWhy":
    "value 是 ReactNode 插槽：嵌入 AnimatedNumber 后数字平滑过渡，同时保留 Statistic 自身的单位与标签排版。",
  "demo.docsA.listWhen":
    "用于纵向排列结构一致的紧凑行：可选前置头像/图标、单行粗体标题、弱色描述与尾部元信息。需要调整顺序用 SortableList，需要多列排序用 ProTable。",
  "demo.docsA.listVarCard": "默认外观：外层套 CARD 卡片外壳（overflow-hidden）并带 DIVIDE_LIST 细分隔线。",
  "demo.docsA.listVarNoCard": "去掉 CARD 卡片外壳，只留普通 div 包裹——嵌入已有边框面板时避免双重边框。",
  "demo.docsA.listVarOnClick":
    '带 onClick 的项渲染为整宽 Button variant="bare" 行；不带 onClick 的项渲染为普通 div 行。',
  "demo.docsA.listVarSlots":
    "leading 与 trailing 是弹性标题/描述区两侧的 ReactNode 插槽（头像、Favicon、Meta、Badge 均可）。",
  "demo.docsA.listPropItems": "行数据列表，按 item.id 作为 React key（保持 id 唯一）。标题与描述均单行截断。",
  "demo.docsA.listPropCard":
    '为 true 时外层为 cn(CARD, "overflow-hidden", className)；为 false 时返回不含 CARD 类的 <div className={className}>。',
  "demo.docsA.listPropClassName": "当 card=true 时加在外层卡片容器上；card=false 时加在外层普通 div 上。",
  "demo.docsA.listInhRowFragment":
    "可点击与不可点击行都使用 LIST_ROW（含 group、px-5 py-4、hover:bg-surface-2 等）——因此不可点击的 div 行也会带悬停底色（来自 LIST_ROW 片段本身）。",
  "demo.docsA.listInhBody":
    "行容器内部是 <div className={DIVIDE_LIST}>——List 使用 div/span/Button 结构而非 ul/li，外层也不要强套 <ul> 期望列表语义。",
  "demo.docsA.listBehTruncate":
    '标题为 <span className="block truncate text-sm font-medium text-ink">，描述为 text-xs text-ink-3 的单行 truncate 节点，外层是 min-w-0 flex-1 文本容器——超长内容省略号截断而非换行。',
  "demo.docsA.listBehDisabled":
    "可点击禁用行在 Button 上设原生 disabled，并把 onClick 置为 undefined（双重防护）。不可点击行 disabled 时加 opacity-40——注意 LIST_ROW 自带的 hover 底色仍可能显现。",
  "demo.docsA.listMatSummary": "可选的不透明纸面卡片加发丝分隔的 bare 按钮行——行上不挂指针追光。",
  "demo.docsA.listMatCard": "默认外层卡片外壳（圆角、描边、纸面背景与光学层、卡片阴影）加 overflow-hidden。",
  "demo.docsA.listMatDivide": "内部行栈片段：在行容器之间绘制 divide-y divide-line/70 分隔线。",
  "demo.docsA.listMatRow": "每行的内边距、flex 布局与悬停底色；可点击行额外追加 w-full text-left。",
  "demo.docsA.listMatNote":
    "以上三个片段均由 List.tsx 从 styles/fragments.ts 引入；前置/尾部插槽的间距由行容器 gap-4 统一处理。",
  "demo.docsA.listRelSortable": "支持拖拽手柄和键盘移动按钮的可排序列表。",
  "demo.docsA.listRelDesc": "键值标签/值对展示，而非标题加描述行。",
  "demo.docsA.listRelAvatar": "List 用户行的常用 leading 头像搭档。",
  "demo.docsA.listExInteractiveRowsTitle": "带前置与尾部插槽的可点击行",
  "demo.docsA.listExInteractiveRowsWhy":
    "带 onClick 的行渲染为真实按钮并更新选中 id 读数；禁用行同时被指针与键盘跳过。",
  "demo.docsA.listExCardlessPanelTitle": "嵌在自定义面板内的无卡片列表",
  "demo.docsA.listExCardlessPanelWhy": "card={false} 避免在工具栏、抽屉分区或已有描边容器内再叠一层卡片边框。",
  "demo.docsA.metaWhen":
    "用于行内弱元信息条——发布时间、阅读时长、语言、标签等——以单行等宽字体排布并在窄屏自然换行。多行结构化键值记录请用 List 或 Descriptions。",
  "demo.docsA.metaVarLabel":
    "传入 item.label 时以 text-ink-3 渲染在值之前（间距 gap-1.5），而 item.value 用更亮的 text-ink-2 突出。",
  "demo.docsA.metaVarBare": "省略 label 即为纯值模式（日期、数量、#标签）——容器内完全不生成 label 节点。",
  "demo.docsA.metaPropItems":
    "有序元信息项。每项含 value（ReactNode）与可选 label。内部按数组下标作为 key——适合静态文本元信息，不建议在每个 item 内放有内部状态的输入控件。",
  "demo.docsA.metaPropClassName": "在 META 片段之后通过 cn() 合并到外层 flex 容器——可覆盖字号或追加外边距。",
  "demo.docsA.metaInhFragment":
    '外层容器为 cn("flex flex-wrap items-center gap-x-4 gap-y-1", META, className)——META 给整条内容设置 font-mono text-xs text-ink-3，内部 span 只覆盖文字颜色（label 为 text-ink-3，value 为 text-ink-2）。',
  "demo.docsA.metaInhSemantics":
    "渲染普通 div 与 span 结构（不生成 dl/dt/dd 或 time 标签）。需要机器可读时间时在 value 中自行包裹 <time dateTime=...> 节点。",
  "demo.docsA.metaBehWrap":
    "外层 flex-wrap 配合 gap-x-4 gap-y-1 让较长元信息列表在项与项之间干净换行——文本可断行时在窄容器中保持整齐间距。",
  "demo.docsA.metaBehLabels": '仅当 item.label 为真值时才渲染 label 节点——传 label="" 等同于不传 label。',
  "demo.docsA.metaMatSummary": "纯等宽字体排在透明背景上——Meta 只是排版级元信息层，没有底色或边框。",
  "demo.docsA.metaMatMono": "共享片段（font-mono text-xs text-ink-3），也可从 styles 单独引入做纯文本元信息说明。",
  "demo.docsA.metaMatNote": "Meta.tsx 直接引入 META 片段；如需适配特殊底色可在 className 中覆盖整体文字色。",
  "demo.docsA.metaRelElapsed": "自动走时的时长文本，可放进 Meta 的 value 插槽。",
  "demo.docsA.metaRelStat": "大号衬线 KPI 数字展示，而非紧凑行内等宽事实。",
  "demo.docsA.metaRelTag": "当元信息项是可移除的筛选胶囊时改用 Tag。",
  "demo.docsA.metaExArticleFactsTitle": "标签-值与纯值混排的元信息",
  "demo.docsA.metaExArticleFactsWhy": "label+value 项与纯值项混排在一条可换行的等宽元信息条内，无任何卡片外壳。",
  "demo.docsA.descWhen":
    "用于只读键值详情清单——版本号、元数据记录、配置参数——以语义化 <dl><dt><dd> 结构渲染。按字段数量选择列数，列数断点由容器宽度自动决定。",
  "demo.docsA.descVarOne": "任意容器宽度下都是单列（grid-cols-1）——适合窄抽屉、侧栏或长文本值。",
  "demo.docsA.descVarTwo": "默认：容器宽度低于 @sm 时为 1 列，达到 @sm 后为 @sm:grid-cols-2。",
  "demo.docsA.descVarThree": "三档自适应：窄容器 1 列，@sm 起 2 列，@lg 起 3 列（均按容器宽度查询而非视口）。",
  "demo.docsA.descVarBordered":
    "默认描边台账：dl 带 rounded-xl 描边、overflow-hidden 与单元格 border-t 细线；bordered={false} 去掉外框并改用 gap-y-3 间距。",
  "demo.docsA.descPropItems": "按阅读顺序排列的标签/值对。超长 URL 或连续字符串会在 dd 内通过 break-words 折行。",
  "demo.docsA.descPropColumns":
    "较宽容器档位下的列数（字面量联合 1 | 2 | 3，其他数字会报类型错误）。除 columns={1} 恒为单列外，其余在 @sm 以下都塌缩为单列。",
  "demo.docsA.descPropBordered":
    "决定使用描边台账网格还是无框间距——控制 dl 的边框/rounded-xl/overflow-hidden、行 border-t 以及首行去线规则。",
  "demo.docsA.descPropClassName":
    "通过 cn() 合并到 <dl> 元素上（不是外层容器——外层固定为 w-full min-w-0 @container）。",
  "demo.docsA.descInhContainer":
    '@container 放在外层 <div className="w-full min-w-0 @container"> 上，而列数与 @sm/@lg 查询写在内层 <dl> 上——刻意规避 container-type:inline-size 把弹性布局里的 <dl> 固有宽度压成 0 的陷阱。',
  "demo.docsA.descInhCellPair":
    '每项是一个 flex 行容器，内含 <dt className="shrink-0 text-xs text-ink-3"> 与 <dd className="min-w-0 flex-1 break-words text-end text-sm text-ink @sm:text-start">——标签与值在同一单元格内左右并排而非上下堆叠。',
  "demo.docsA.descBehAlign":
    "值节点 dd 在窄容器下右对齐（text-end），在 @sm 及以上容器宽度切换为左对齐（@sm:text-start）——选择两种对齐方式下都整洁的值格式。",
  "demo.docsA.descBehFirstRow":
    "bordered 首行顶线去除使用容器查询变体：columns=1 去首项；columns=2 去首项并在 @sm 去前两项；columns=3 在 @sm 去前两项、@lg 去前三项——内部细线永远不会与外框叠成双线。",
  "demo.docsA.descRelTable": "带列头的多行表格式记录，替代键值对 dl。",
  "demo.docsA.descRelPro": "带排序与分页的表格数据集。",
  "demo.docsA.descRelMobile": "在窄屏手机面板布局中搭配 columns={1} 的描述列表。",
  "demo.docsA.descExBorderedLedgerTitle": "双列描边台账",
  "demo.docsA.descExBorderedLedgerWhy": "默认 columns={2} 描边样式，长许可证文本通过 break-words 折行而不撑宽列轨道。",
  "demo.docsA.descExPlainThreeColTitle": "无描边三列排布",
  "demo.docsA.descExPlainThreeColWhy":
    "bordered={false} columns={3} 配合 gap-y-3 与容器查询，使嵌入面板按容器宽度在 3 → 2 → 1 列间自适应。",
  "demo.docsA.ctWhen":
    "用于特性 × 档位对比矩阵——套餐档位、模型能力、引擎支持——单元格为布尔、短横线或短文本，且常需高亮某一推荐档位。需要排序分页的数据行表格请用 ProTable。",
  "demo.docsA.ctVarBool":
    "true 渲染 CircleCheck（text-ok，aria-label 取内置国际化文案 comparison.yes）；false 渲染 CircleX（text-ink-3，aria-label 取 comparison.no）——均 mx-auto size-4 居中。",
  "demo.docsA.ctVarNull":
    "null 或 undefined 渲染 aria-hidden 的 Minus 短横线（text-ink-3 size-4 居中）——缺失值不会误显示成表示否定的叉号。",
  "demo.docsA.ctVarHighlight":
    "高亮某一数据列（按 columns 下标从 0 开始，不含特性列）：单元格加 bg-accent-soft 底色，表头加 bg-accent-soft text-accent。",
  "demo.docsA.ctVarRowHi":
    "行级 highlight 标志给整行加 bg-surface-2 底色（rowClassName），并将特性列表头文字染成 text-accent。",
  "demo.docsA.ctPropColumns": "仅传数据列表头——不要包含特性列标题（组件会自动在前面补一个空表头单元格）。",
  "demo.docsA.ctPropRows": "对比行：feature 特性名加 values 数组（values[i] 对应 columns[i]）。",
  "demo.docsA.ctPropHighlightColumn":
    "在 columns 中从 0 开始的下标（columns=[Free, Pro] 传 highlightColumn={1} 高亮 Pro）。越界下标不高亮任何列，不会报错。",
  "demo.docsA.ctPropCaption": "透传给 TableBase 的无障碍表格标题 caption，供读屏器说明矩阵用途。",
  "demo.docsA.ctPropClassName": "透传给内部 TableBase 的 className。",
  "demo.docsA.ctInhTableBase":
    '内部基于 elements/TableBase 并设 rowHeaderKey="__feature"——特性列渲染语义化 <th scope="row">，数据列头渲染 <th scope="col">。',
  "demo.docsA.ctInhShortValues":
    "单元格取值是 row.values[i]——某行 values 比 columns 短时，多出的列取到 undefined 并安全显示为 Minus 短横线。",
  "demo.docsA.ctBehRenderCell":
    'renderCell 严格分支判断：value === true → CircleCheck；value === false → CircleX（严格布尔判断——字符串 "true" 不会当成布尔 true！）；null/undefined → Minus；其余包在 <span className="text-control text-ink-2"> 中。',
  "demo.docsA.ctBehBothHighlights":
    "列高亮与行高亮相互独立：row.highlight 设置行级 bg-surface-2，列高亮的 tdClassName 同时设置单元格 bg-accent-soft——单元格自身背景色覆盖在行背景之上。",
  "demo.docsA.ctRelPro": "用户需要交互探索排序分页数据时的 ProTable。",
  "demo.docsA.ctRelTable": "通用静态表格基元，也是对比矩阵的底层表格能力来源。",
  "demo.docsA.ctRelBadge": "单元格中需要状态标签文本而非布尔勾叉时，可在 values 放 Badge。",
  "demo.docsA.ctExTierMatrixTitle": "三档套餐与推荐列高亮",
  "demo.docsA.ctExTierMatrixWhy":
    "highlightColumn={1} 命中中间数据列（Team），而非把特性列也算进去的第二个视觉列；混合展示布尔与短横线。",
  "demo.docsA.ctExRowHighlightsTitle": "行高亮与数量文本混排",
  "demo.docsA.ctExRowHighlightsWhy": "row.highlight 高亮整条特性行，数字与字符串值以 text-control 文字单元格呈现。",
  "demo.docsA.ptWhen":
    "用于客户端排序、可选分页和可点击行的中等规模表格（引擎统计、日志、模型列表）。排序与分页切片在前端同步完成；服务端分页场景需由宿主先取当前页数据再协调 pageSize。",
  "demo.docsA.ptVarSort":
    "同时设置 sortable: true 与 sortValue: (row) => string | number。表头渲染 SortHeader 并通过 useSortState 循环切换排序方向。",
  "demo.docsA.ptVarPage":
    "省略 pageSize（或传 0）则显示全部行且不渲染分页底栏；传正整数则在表格下方渲染等宽 META 区间文字与 Pagination 控件。",
  "demo.docsA.ptVarAlign": '列 align（"start" | "end" | "center"）映射为表头与单元格对齐类；数值列通常用 align="end"。',
  "demo.docsA.ptVarSticky": "透传给 TableBase，在受限高度滚动容器内让表头吸附在不透明 bg-surface 底色上。",
  "demo.docsA.ptPropRows":
    "源数据行（排序前用 [...rows] 复制，绝不修改原数组）。泛型 T 由 rows 与列 render 回调自动推断。",
  "demo.docsA.ptPropColumns": "按唯一 column.key 标识的列定义。表头内容按 label ?? title 解析（传其一即可）。",
  "demo.docsA.ptPropPageSize":
    "客户端每页条数——仅在非空真值时启用分页底栏。总页数 pageCount = Math.max(1, Math.ceil(排序后总数 / pageSize))。",
  "demo.docsA.ptPropRowKey": "透传给 TableBase 的行 key 提取函数（省略时 TableBase 默认使用行下标）。",
  "demo.docsA.ptPropOnRowClick": "整行点击回调，透传给 TableBase——参数是行数据对象（不是 DOM 点击事件）。",
  "demo.docsA.ptPropCaption": "透传给 TableBase 的无障碍表格标题 caption。",
  "demo.docsA.ptPropLabels":
    '底栏左侧文字的覆盖项：未传 labels.pager 时自动计算 start–end / total（短横线为连接号 –）或空数据时的 "0 / 0"；传入字符串则整体替换（不支持占位符插值）。',
  "demo.docsA.ptPropStickyHeader": "透传给 TableBase 的 stickyHeader 开关。",
  "demo.docsA.ptPropClassName": "传给内部 TableBase 的 className（而不是包着分页器的外层 flex 容器）。",
  "demo.docsA.ptInhTableBase":
    '内部把 ProColumn 映射为 TableBaseColumn 并渲染 elements/TableBase；可排序表头渲染 SortHeader，激活列的 <th> 带 aria-sort="ascending"|"descending"。',
  "demo.docsA.ptInhNoServer":
    "ProTable 面向客户端切片——在全部传入行上用 sorted.slice(...) 切页。不要只传当前一页数据又配一个小 pageSize 去做服务端分页（pageCount 会算成 1）。",
  "demo.docsA.ptBehSortValue":
    "排序生效需同时满足 sort.key 有值且对应列提供了 sortValue：若只写 sortable=true 而不传 sortValue，表头会切换排序图标但数据顺序不变。compare 支持字符串/数字比较。",
  "demo.docsA.ptBehPageClamp":
    "内部页码初始为 1（useState(1)）。safePage = Math.min(page, pageCount) 在数据减少时收敛显示页码；排序切换不会把页码重置回第 1 页（停留在当前页码）。",
  "demo.docsA.ptBehFooter":
    "分页底栏左侧文字放在 META span（font-mono text-xs text-ink-3）中，右侧挂载 <Pagination onPageChange={setPage} page={safePage} pageCount={pageCount} />。",
  "demo.docsA.ptMatSummary": "表格表面与分隔线由 TableBase 提供；ProTable 在其上组合排序表头与等宽分页信息条。",
  "demo.docsA.ptMatMeta": "用于分页表格左下角的区间文字（font-mono text-xs text-ink-3）。",
  "demo.docsA.ptMatNote": "META 由 ProTable.tsx 直接引入；表格单元格与表头皮肤由 TableBase 与 SortHeader 各自持有。",
  "demo.docsA.ptRelTable": "不需要客户端排序与分页状态的静态表格。",
  "demo.docsA.ptRelSort": "ProTable 排序列表头内部使用的独立 SortHeader 组件。",
  "demo.docsA.ptRelPager": "ProTable 在分页底栏挂载的 Pagination 分页控件。",
  "demo.docsA.ptExSortableEnginesTitle": "可排序列与客户端分页",
  "demo.docsA.ptExSortableEnginesWhy":
    '数值列 align="end" 同时传 sortable 与 sortValue，pageSize 切页并在下方挂载 Pagination 与区间读数。',
  "demo.docsA.ptExClickableRowsTitle": "可点击行且无分页底栏",
  "demo.docsA.ptExClickableRowsWhy":
    "省略 pageSize 直接挂载包含全部行的 TableBase；onRowClick 与 rowKey 驱动受控选中读数。",
  "demo.docsA.tagWhen":
    "用于紧凑标签、关键词胶囊与可移除筛选词——可加前置图标与移除（关闭）按钮。Tag 本身是只读展示的 <span>；若胶囊整体可点击筛选请用 Button、Segmented 等按钮组件。",
  "demo.docsA.tagVarSm":
    "默认尺寸：基础 CHIP 胶囊（px-2.5 py-0.5 text-xs rounded-full）——传入 onClose 后标签字号变为 13px text-control。",
  "demo.docsA.tagVarXs":
    "紧凑行内标签：min-h-5 px-2 py-0 leading-4——保持 rounded-full 胶囊圆角，纵向盒高更紧凑，适合行内元信息。",
  "demo.docsA.tagVarAccent":
    "柔和琥珀高亮面：border-accent-strong/40 bg-accent-soft text-accent，替代 CHIP 默认的 border-line text-ink-2。",
  "demo.docsA.tagVarMono": "追加 font-mono 等宽字体，适合代码标识、引擎名或标签——可与 accent 和 size 叠加。",
  "demo.docsA.tagPropChildren": "标签文本/节点，位于可选前置图标与可选关闭按钮之间。",
  "demo.docsA.tagPropIcon":
    "children 之前的前置节点（图标尺寸由调用方显式给定，如 size-3 或 size-3.5——Tag 不为 icon 设置统一尺寸容器）。",
  "demo.docsA.tagPropOnClose":
    '传入时在尾部渲染关闭 <button type="button"> 并将标签字号切为 text-control；不传则渲染内部无任何 button 的静态标签。',
  "demo.docsA.tagPropAccent": "追加 border-accent-strong/40 bg-accent-soft text-accent 柔和强调类。",
  "demo.docsA.tagPropSize":
    '"sm" 保持基础 CHIP 几何；"xs" 通过 cn() 追加 min-h-5 px-2 py-0 leading-4（px-2 覆盖 CHIP 的 px-2.5）。',
  "demo.docsA.tagPropMono": "在外层 span 上追加 font-mono。",
  "demo.docsA.tagPropClassName": "在外层 span 上最后通过 cn() 合并。",
  "demo.docsA.tagInhCloseFragment":
    "关闭按钮样式来自 TAG_CLOSE 片段（20px 见方的命中区，ms-0.5 -me-1 抵消内边距，圆形 grid 居中）配 size-3 的 X 图标——因分层规则 atoms/Tag 不能反向引入 IconButton，故把关闭皮肤放进共享片段。",
  "demo.docsA.tagInhNoHtmlSpread":
    "TagProps 不展开原生 span 属性（不能传 onClick、title 或 aria-*）。需要布局或提示包装时请外层包一个普通容器。",
  "demo.docsA.tagBehEventGuard":
    '关闭按钮点击时先执行 event.preventDefault() 与 event.stopPropagation() 再调用 onClose()——在链接卡片内移除标签不会触发跳转或提交外层表单（type="button" 也避免触发表单默认提交）。',
  "demo.docsA.tagBehNestedButton":
    "带 onClose 的 Tag 内部包含真实 <button>，因此切勿把它再放进另一个 <button> 里（产生非法嵌套 button HTML）。请放在普通 div/span 或卡片容器内。",
  "demo.docsA.tagBehAriaLabel":
    '关闭按钮无障碍名称取包内国际化文案 aria-label={t("tag.remove")}——由包内默认语言目录自动本地化。',
  "demo.docsA.tagMatSummary": "纸面上的轻量描边胶囊，可选琥珀柔光底色；关闭控件是悬停微染色的极简图标钮。",
  "demo.docsA.tagMatChip":
    "基础胶囊配方：inline-flex items-center rounded-full border border-line px-2.5 py-0.5 text-xs text-ink-2。",
  "demo.docsA.tagMatClose": "关闭按钮片段：text-ink-3 悬停转 text-ink、hover:bg-surface-2 底色过渡，时长 dur-base。",
  "demo.docsA.tagMatNote": "CHIP 与 TAG_CLOSE 均由 Tag.tsx 从 styles/fragments.ts 导入。",
  "demo.docsA.tagRelBadge": "带语义色（ok、danger、accent）与实底/描边变体的状态或计数胶囊。",
  "demo.docsA.tagRelButton": "可点击命令动作或整个胶囊作为切换筛选按钮的场景。",
  "demo.docsA.tagRelChip": "可复制 chip 动作与紧凑动作片段。",
  "demo.docsA.tagExFilterRemovalTitle": "可移除的筛选标签行",
  "demo.docsA.tagExFilterRemovalWhy":
    "受控的当前筛选数组，其中一个为 accent 高亮：关闭事件只移除对应项并更新剩余计数。",
  "demo.docsA.tagExMonoSizesTitle": "等宽 xs 标签与静态标签对比",
  "demo.docsA.tagExMonoSizesWhy": 'size="xs" + mono 适合行内代码型标签；不带 onClose 的标签内部没有任何交互元素。',
  "demo.docsA.gaWhen":
    "用于参与者头像叠放组合与超出上限后的 +N 计数圆盘（共享工作区、会话成员、活动参与者）。成员项传 src/alt 图片信息，或用 fallback 提供首字母文字头像。",
  "demo.docsA.gaVarMax":
    '控制溢出截断上限：只展示 items.slice(0, max)，当 rest = items.length - max > 0 时才渲染 "+{rest}" 圆盘。',
  "demo.docsA.gaVarSize": "每个圆盘的像素边长（内联 width/height style，不是 Tailwind 类）——默认 28px。",
  "demo.docsA.gaVarFallback":
    '缺图或加载失败时的文字回退。若 src 与 fallback 都未给：无 alt 时默认 "?"，有 alt 时交由内部 Avatar 处理。',
  "demo.docsA.gaVarAgent":
    '常与 GroupAvatar 并排用于展示 AI 助手席位：AgentAvatar 是独立的 accent-soft 机器人圆标，size="sm"|"md"（24px/32px，默认 "md"）。',
  "demo.docsA.gaPropItems": "按展示顺序排列的成员项。内部使用数组下标作 key（key={i}）——尾部增删最稳妥。",
  "demo.docsA.gaPropSize":
    "以 inline style 应用到每个 Avatar 与 +N 圆盘的像素宽高（Avatar 带 border border-bg text-micro 类）。",
  "demo.docsA.gaPropMax": "在合并为单个 +N 溢出圆盘前最多展示的单个头像数量。",
  "demo.docsA.gaPropClassName": '通过 cn("flex items-center", className) 合并到外层 flex 容器。',
  "demo.docsA.gaInhAvatar":
    '每个可见项委托给 Avatar：name={item.alt ?? ""}、tone="neutral"、decorative={item.alt ? undefined : true}——未给 alt 的项对辅助技术隐藏（纯装饰），给了 alt 的项以 alt 作为无障碍名称。',
  "demo.docsA.gaInhOverflowPlain":
    "+N 溢出指示器是普通 <span>（bg-surface-2 font-mono text-micro text-ink-2，zIndex 0），不是可聚焦按钮——如需点击查看全部成员请在外层自行包触发控件。",
  "demo.docsA.gaBehOverlap":
    "下标 i > 0 的项设置内联 marginInlineStart: size * -0.28 与 zIndex: shown.length - i，使每个圆盘向左叠压前一个圆盘宽度的 28%；+N 圆盘也用同样负间距且 zIndex 为 0。",
  "demo.docsA.gaBehExactMax":
    "当 items.length 恰好等于 max 时 rest = 0，不渲染 +N 圆盘——只有确实存在被隐藏成员（rest > 0）时才显示。",
  "demo.docsA.gaRelAvatar": "GroupAvatar 内每个圆盘底层使用的 Avatar 原子组件。",
  "demo.docsA.gaRelFavicon": "网站/应用图标渲染，带 Tor/地球回退，适合链接来源标识。",
  "demo.docsA.gaRelStat": "在团队卡片上把成员头像叠层放在成员数量 KPI 旁边。",
  "demo.docsA.gaExOverflowStackTitle": "带上限截断与 +2 溢出圆盘的叠层",
  "demo.docsA.gaExOverflowStackWhy":
    '六名成员设 max={4} 时展示四个叠放头像加一个 "+2" 圆盘，精确对应 rest = items.length - shown.length 公式。',
  "demo.docsA.gaExCompactDefaultsTitle": "小上限与无 alt 文字回退",
  "demo.docsA.gaExCompactDefaultsWhy": "成员数不超过默认 max 时不渲染溢出圆盘；省略 src 时展示自定义 fallback 节点。",
  "demo.docsA.favWhen":
    "用于渲染网站图标 <img>，并在加载失败、缺图或请求超过宽限时间时回退到 Tor/地球或自定义图标。Favicon 不内置任何图标抓取服务：src 完全由调用方提供。",
  "demo.docsA.favVarImg":
    '加载中的 <img> 固定带 alt=""、aria-hidden="true"、loading="lazy"、decoding="async" 与 className——按契约纯装饰，旁边需配文字表明站点身份。',
  "demo.docsA.favVarFallback":
    '当加载失败或未传 src 时渲染：<span aria-hidden="true"> 包裹 fallbackIcon 或默认 Tor/地球图标——样式来自 fallbackClassName 而非 className。',
  "demo.docsA.favVarCustom":
    "用任意 ReactNode 替代默认图标（频道图标、字母、服务图标）——通过 wrapper 的 fallbackClassName 与自定义节点的 className/size 控制几何。",
  "demo.docsA.favVarFileType":
    "同路由展示的 FileTypeIcon（name 必填、size 默认 16、className）按扩展名映射彩色 Lucide 图标，常和 Favicon 一起出现在文件来源行。",
  "demo.docsA.favPropSrc":
    "图标地址——以 src || undefined 传给 useImgFallback，并原样放进 <img src>。src 为空（空串/null/undefined）时直接渲染回退、不挂载 <img>。",
  "demo.docsA.favPropAddress":
    "站点 URL 或裸主机名——仅用于选择默认回退图标（先 new URL(address).hostname 解析失败则用原字符串）：.onion 主机渲染 Tor 浏览器图标，其余渲染地球图标。不会用它去请求图标。",
  "demo.docsA.favPropClassName":
    '加在真实 <img> 上的类——合并到默认 cn("shrink-0 object-contain", className) 上。请在这里显式给尺寸类（如 size-4 rounded）。',
  "demo.docsA.favPropFallbackClassName":
    "加在回退 <span> 容器上的类——与 className 完全独立（<img> 的类不会作用到回退容器）。请传入相同尺寸类，保证失败切换前后占位尺寸不跳动。",
  "demo.docsA.favPropFallbackIcon":
    "自定义回退图标，替代 faviconFallbackGlyph(address, iconSize)。自定义节点原样渲染，其自身尺寸类需写在节点上。",
  "demo.docsA.favPropIconSize": "只作用于默认 Tor/地球回退图标的像素尺寸（传入 fallbackIcon 自定义图标时不生效）。",
  "demo.docsA.favPropGraceMs":
    "传给 useImgFallback 的卡死请求宽限毫秒数——宽限计时器只在请求真正发出后启动（未进入视口的懒加载图不会误触发），在加载成功或失败时清除。",
  "demo.docsA.favInhClosedProps":
    "FaviconProps 是封闭接口（不继承 <img> 原生 HTML 属性，也不转发 ref）：alt 固定为空、aria-hidden 固定为 true，也不能直接传 style 或 onLoad。",
  "demo.docsA.favInhImgFallback":
    "useImgFallback 在 src 属性变化时通过渲染期派生状态重置同步复位 failed/loaded/started——更换失效 src 为新地址后会立即重新挂载干净的 <img>。",
  "demo.docsA.favBehFallbackGlyph":
    "默认回退图标 faviconFallbackGlyph 先用 new URL(address).hostname 取主机名（解析异常时用原字符串，兼容裸域名与裸 .onion 主机），isOnionHost 命中返回 Tor 图标，否则返回 Lucide Globe——与 FaviconMark 共用同一纯函数。",
  "demo.docsA.favBehSlotParity":
    "为保持占位稳定，请给 className 与 fallbackClassName 传一致的尺寸类（如两边都给 size-5）：<img> 自带 object-contain，回退容器用 inline-grid place-items-center 居中图标。",
  "demo.docsA.favRelService": "已知服务品牌图标（github、telegram 等）配通用盒子回退，按服务名而非网址寻址。",
  "demo.docsA.favRelAvatar": "面向人物/代理的头像组件，以姓名首字母作回退而非域名图标。",
  "demo.docsA.favRelGroup": "用于成员集合的叠放头像组。",
  "demo.docsA.favExLocalAndOnionTitle": "本地图片 src 与即时回退",
  "demo.docsA.favExLocalAndOnionWhy":
    "本地 SVG 保持 <img> 渲染，而无 src 的 .onion 与普通主机立即渲染 Tor 与地球回退，且回退尺寸类独立给出。",
  "demo.docsA.favExCustomFallbackTitle": "accent-soft 底板上的自定义回退图标",
  "demo.docsA.favExCustomFallbackWhy":
    "fallbackIcon 用 Star 图标替代默认图标，放在圆角 accent-soft 的 fallbackClassName 底板中，并与 className 保持同尺寸盒。",
  "demo.docsA.anWhen":
    "当数值指标实时更新、希望用短暂缓动补间帮助视线追踪变化（监控数值、计数器、实时配额）时使用 AnimatedNumber。可嵌入 Statistic 的 value 插槽或独立使用，用 decimals、prefix、suffix 完成格式化。",
  "demo.docsA.anVarDecimals":
    "通过 toFixed(decimals) 控制小数位数——金额或百分比适合固定小数位（如 decimals={2} 保留末尾零）。",
  "demo.docsA.anVarAffix": "在等宽数字前后原样拼接的字符串（货币符号、%、单位），共处于同一个等宽数字 span 内。",
  "demo.docsA.anVarDuration":
    "补间时长（毫秒，默认 600），缓动曲线为三次 ease-out：1 - (1 - t)³——尾段平滑减速落向目标值。",
  "demo.docsA.anVarMotion":
    '当动效被禁用（prefers-reduced-motion 或 html[data-motion="off"]）时，useMotionAllowed 使组件跳过 rAF，直接渲染目标值。',
  "demo.docsA.anPropValue":
    "目标数值。首次挂载直接以该值渲染——补间只发生在后续 value 变化时，不会在首次挂载时从 0 跳到目标值。",
  "demo.docsA.anPropDuration": "补间时长（毫秒）。请保持正值——它是进度计算 t = (now - start) / duration 的分母。",
  "demo.docsA.anPropDecimals": "传给 toFixed 的小数位数（0 表示取整）。",
  "demo.docsA.anPropSuffix": '拼接在格式化数字之后的字符串（如 "%"）。',
  "demo.docsA.anPropPrefix": '拼接在格式化数字之前的字符串（如 "$"）。',
  "demo.docsA.anPropClassName": "合并到默认已带 tabular-nums 等宽数字特性的外层 span 上。",
  "demo.docsA.anInhSpanOnly":
    "只渲染一个内联 span，不带 role 或 aria-live——若宿主需向读屏器播报更新请在外层加合适的 polite 实时区域，而非期待逐帧朗读。",
  "demo.docsA.anInhUseMotion":
    "动效开关读取 useMotionAllowed()（受全局动效上下文与系统减少动态偏好控制），组件 props 上没有单独的 motionEnabled 属性。",
  "demo.docsA.anBehFromRef":
    "fromRef 记录最新插值帧：每次新补间从 fromRef.current 起算（而非上一次目标值），目标值连续快速变化时数字不会中途回跳；结束时精确落到目标值。",
  "demo.docsA.anBehRafLoop":
    "每帧计算 t = min(1, (now - start) / duration) 与 eased = 1 - (1 - t)³，更新 fromRef 与状态；仅当 t < 1 时继续请求下一帧并在清理时取消挂起 rAF。目标增量 delta 为 0 时不调度任何动画帧。",
  "demo.docsA.anRelStatistic": "指标展示外壳，其 value 插槽正是放置 AnimatedNumber 的典型位置。",
  "demo.docsA.anRelStatCard": "需要预格式化静态字符串指标时改用 StatCard。",
  "demo.docsA.anRelMeter": "有明确上下界的比例进度条，可与数字读数并列。",
  "demo.docsA.anExCurrencyTweenTitle": "固定小数的金额补间",
  "demo.docsA.anExCurrencyTweenWhy":
    'prefix "$" 与 decimals={2} 保证补间全程保留两位小数；点击切换样本从当前显示帧平滑过渡。',
  "demo.docsA.anExPercentDurationTitle": "自定义补间时长",
  "demo.docsA.anExPercentDurationWhy":
    'duration={900} 拉长缓动过程，suffix="%" 把单位拼在 toFixed 之外——与默认速度计数器并排对比。',
  "demo.docsA.etWhen":
    "用于把起止时间戳渲染成紧凑的 h/m/s 时长——既可每秒实时走时（运行计时器、进行中任务），也可固定在 from 到 to 之间（已完成区间、台账时长）。",
  "demo.docsA.etVarLive":
    "当 to === undefined 且 running 为 true 时，组件启动 1000ms setInterval，每秒用最新 Date.now() 重算时长。",
  "demo.docsA.etVarFixed": "传入 to（毫秒数或 Date）后 end 固定为该值——不启动任何定时器，适合历史时长与确定性首屏。",
  "demo.docsA.etVarRunning":
    "running=false 会停止定时器。注意源码精确语义：未传 to 时 end 取 start，差值为 0——若要在当前已运行时长处冻结请传 to={Date.now()}。",
  "demo.docsA.etVarDate": "from 与 to 均接受 epoch 毫秒数（number）或 Date 实例（内部用 .getTime() 转换）。",
  "demo.docsA.etPropFrom":
    "开始时间戳（epoch 毫秒或 Date）。内部用 Math.max(0, end - start) 收敛，开始时间晚于结束时间时也不会显示负数。",
  "demo.docsA.etPropTo":
    "可选固定结束时间。传入后不进行实时走时、时长固定为 (to - from)；省略时在 running=true 下以 Date.now() 为终点。",
  "demo.docsA.etPropRunning":
    "在 to 省略时控制实时定时器是否运行。未传 to 而 running=false 会得到 end=start（显示 0s），并非冻结在上一次显示值。",
  "demo.docsA.etPropClassName": "合并到默认带 tabular-nums 的外层 span 上。",
  "demo.docsA.etInhFormatLib":
    "格式化调用 lib/format 中的 formatDuration(ms) 纯函数——返回带固定 h/m/s 字母的紧凑字符串（不经语言目录本地化）。",
  "demo.docsA.etInhBareSpan":
    "只渲染一个 span——不带解释精确秒数的 aria-label 或 title；需要读屏清晰时在旁边配普通文字标签。",
  "demo.docsA.etBehFormatRules":
    'formatDuration 精确规则：秒数 = max(0, round(ms / 1000))——四舍五入到最近整秒（非向下取整）。小时数 > 0 时输出 "{h}h{m}m"（m 为 0 时只输出 "{h}h"，小时分支绝不显示秒）；否则分钟 > 0 输出 "{m}m{s}s"（s 为 0 只输出 "{m}m"）；不足 1 分钟输出 "{s}s"。',
  "demo.docsA.etBehIntervalCleanup":
    "useEffect 定时器依赖 [live] 并返回 clearInterval 清理函数——组件卸载或切换为固定 to / running=false 都会立即清除定时器，无泄漏。",
  "demo.docsA.etRelMeta": "把时长文本与时间戳、标签放在同一行等宽元信息条里。",
  "demo.docsA.etRelStat": "把时长节点放进 KPI 数值插槽做时长指标。",
  "demo.docsA.etRelAn": "纯数字计数补间（区别于 h/m/s 时长格式）。",
  "demo.docsA.etExFixedDurationsTitle": "固定区间与秒数取舍",
  "demo.docsA.etExFixedDurationsWhy":
    "传入毫秒数 from/to：3,723,000ms 输出 1h2m（小时分支省略秒），50,400ms 四舍五入为整秒 50s。",
  "demo.docsA.etExDateObjectsTitle": "Date 实例输入与非负收敛",
  "demo.docsA.etExDateObjectsWhy":
    "from/to 接受 Date 对象，且结束早于开始时通过 Math.max(0, ...) 收敛为 0s——绝不输出负时长。",
  "demo.docsA.emojiWhen":
    "用于表情回应、头像表情编辑或心情选择等需要弹出系统 emoji 网格并支持筛选的场景。组件刻意只使用系统 emoji（零 webfont、不下载外部表情图片）。",
  "demo.docsA.emojiVarCtrl":
    '受控展示方式：触发器显示 children ?? value ?? "😀"；选中表情时回调 onValueChange(emoji) 并关闭弹层——宿主需回写 value 触发器图标才会变。',
  "demo.docsA.emojiVarChildren":
    '放进默认 IconButton 触发器内部替代 value / "😀" 的自定义内容（如图标或文字）——不是替换整个按钮的外层节点。',
  "demo.docsA.emojiVarLabel":
    '触发器 IconButton 的无障碍标签与提示（默认取包内文案 t("emoji.filter")）；弹层内 SearchBox 过滤框同样使用该标签。',
  "demo.docsA.emojiPropValue":
    '当前展示的 emoji 字符串（未传 children 时显示它；未传或空串时回退 "😀"）。不控制弹层开关状态。',
  "demo.docsA.emojiPropOnValueChange": "点击网格中某个 emoji 时以该字符串回调，随后立即 setOpen(false) 关闭弹层。",
  "demo.docsA.emojiPropChildren":
    '放在触发器 IconButton 内部的自定义内容（{children ?? value ?? "😀"}）。触发器本身始终是 IconButton。',
  "demo.docsA.emojiPropLabel":
    '传给 IconButton 的 label（解析为 label ?? t("emoji.filter")）——决定触发器的 aria-label 与悬停提示。',
  "demo.docsA.emojiPropClassName": "通过 cn() 合并到外层 relative inline-flex span 容器上。",
  "demo.docsA.emojiInhPopover":
    '弹层由 elements/Popover 提供（align="start"、anchorRef 绑定触发器 ref、w-72 p-2），外部点击关闭由 Popover 处理；触发器带 aria-haspopup="dialog" 与 expanded={open}（映射 aria-expanded）。',
  "demo.docsA.emojiInhSearchBox":
    '弹层内过滤框是 SearchBox variant="panel"（配 onClear 清空查询，placeholder 为 t("emoji.search")）——复用 SearchBox 的 INPUT 过滤条几何。',
  "demo.docsA.emojiBehCategories":
    "内置 8 个分类（Smileys、Gestures、Objects、Nature、Food、Activity、Travel、Symbols）固定顺序展示：本地化大写等宽弱色标题，网格为 grid-cols-8 的 size-8 bare Button（text-xl 系统字形）。",
  "demo.docsA.emojiBehFilter":
    "过滤查询先 trim 再转小写，空查询返回全部 8 类。输入分类名（英文名或当前语言 t(labelKey)）匹配整个分类；否则按 emoji 字形匹配生成收窄分类（直接输入表情字形也能匹配）。",
  "demo.docsA.emojiBehCellA11y":
    '每个表情格子是 Button variant="bare" type="button"，aria-label={emoji}、title={emoji}——无障碍名称直接是表情字形本身。',
  "demo.docsA.emojiRelPopover": "EmojiPicker 弹层底层使用的锚定浮动面板 Popover。",
  "demo.docsA.emojiRelSearch": "Emoji 弹层内部嵌入的 panel 形态 SearchBox 过滤框。",
  "demo.docsA.emojiRelIconBtn": "承载当前表情或自定义 children 的触发器基元 IconButton。",
  "demo.docsA.emojiExControlledValueTitle": "受控当前表情值",
  "demo.docsA.emojiExControlledValueWhy":
    "同时传入受控 value 与 onValueChange，每次选择都同步更新触发器内容与旁边预览。",
  "demo.docsA.emojiExCustomTriggerTitle": "自定义触发器内部内容",
  "demo.docsA.emojiExCustomTriggerWhy":
    "children 替换 IconButton 触发器内部显示的默认表情，选择结果仍通过 onValueChange 回调。",
  "demo.docsA.cdWhen":
    "用于只读的行级差异展示——比较文件前后版本、提示词修改、配置变更——带双列行号与未变更段落折叠。正文是纯等宽文本（不做语法 token 着色）。",
  "demo.docsA.cdVarFile":
    "当 filename 非空时渲染 figcaption 头部：左侧文件名，右侧内置 DiffStat（+增 / −删）——不传 filename 则没有头部也没有内置 DiffStat。",
  "demo.docsA.cdVarContext":
    "修改点上下保留的未变更行数（默认 3）。连续未变更行数满足 run.length > context * 2 + 1 时，中间段折叠为一行占位提示。",
  "demo.docsA.cdVarStat":
    "DiffStat 也可独立导出使用（{ adds, dels, className? }）：等宽 xs 内联容器，+{adds} 用 text-ok、−{dels}（U+2212 数学减号）用 text-danger——脱离 CodeDiff 单独用时计数自行传入。",
  "demo.docsA.cdPropBefore": '原始文本内容——每个 diff 分段先去掉末尾换行再按 "\\n" 拆成单行。',
  "demo.docsA.cdPropAfter": "修改后的文本内容——行级 diff 据此计算新增与删除行。",
  "demo.docsA.cdPropFilename": "决定组件是否渲染 figcaption 头部栏；需要头部文件名和自动 DiffStat 时传入它。",
  "demo.docsA.cdPropContext":
    "折叠未变更段首尾保留的上下文行数：保留 run.slice(0, context) 与 run.slice(-context)，中间插入一行隐藏提示。",
  "demo.docsA.cdPropClassName": "通过 cn() 合并到根 <figure> 外壳上。",
  "demo.docsA.cdInhShell":
    "根节点是 <figure>（overflow-hidden rounded-card 描边 bg-code-bg font-mono text-xs），内层 overflow-x-auto 包裹 border-collapse 表格，前两列是 w-10 的行号单元格。",
  "demo.docsA.cdInhDiffStat":
    '头部内置 DiffStat 统计 kind === "add" 与 "del" 行数（折叠只作用于 "same" 行，因此增删计数不受 context 折叠影响）。',
  "demo.docsA.cdBehLineNumbers":
    "行号计数规则：新增行只增 afterNo（旧行号格留空）；删除行只增 beforeNo（新行号格留空）；上下文行两边同时递增。行号格为 w-10 不可选中文本、右侧边线、右对齐弱色字。",
  "demo.docsA.cdBehGapRow":
    '折叠占位行 kind 为 "gap"，样式 bg-surface-2/60 text-ink-3，文本为 "⋯ " 拼接内置国际化文案 diff.hiddenLines（参数 n 为 run.length - context * 2）。内容格前缀固定为 "+ "、"- " 与两个空格（上下文行）。',
  "demo.docsA.cdBehRowTints":
    "行底色与字色：新增行 bg-ok-soft text-ok，删除行 bg-danger-soft text-danger，占位行 bg-surface-2/60 text-ink-3，未变更行不加额外着色类。内容格用 whitespace-pre-wrap break-all 保留空白并允许长行断行。",
  "demo.docsA.cdRelCodeCard": "CodeCard 用于单版本语法高亮代码块（不做行级 diff）。",
  "demo.docsA.cdRelMarkdown": "在 Markdown 文档正文中渲染差异代码块时使用 Markdown 管线。",
  "demo.docsA.cdRelTable": "需要对比表格数据行而非源码行时改用通用表格 Table。",
  "demo.docsA.cdExPatchHunksTitle": "context={1} 折叠长未变更段",
  "demo.docsA.cdExPatchHunksWhy":
    "两处修改之间的长未变更段折叠为一行本地化提示，filename 头部同步显示计算出的 +增 / −删。",
  "demo.docsA.cdExNoHeaderStatTitle": "无头部 diff 配独立 DiffStat",
  "demo.docsA.cdExNoHeaderStatWhy":
    "不传 filename 时 CodeDiff 完全不渲染 figcaption——可在上方或旁边自行放置 DiffStat 汇总。",
  "demo.docsA.htmlWhen":
    "用于在隔离的 iframe 中渲染不可信或自包含的 HTML 片段（富卡片片段、小组件 HTML、生成的标记预览），同时禁止脚本执行、表单提交与父页面 DOM 访问。",
  "demo.docsA.htmlVarSandbox":
    "空 sandbox 属性不授予任何 allow-* 权限——脚本、表单提交、弹窗、顶层导航与同源文档访问全部被浏览器禁止。",
  "demo.docsA.htmlVarSrcDoc":
    "HTML 字符串通过 srcDoc 注入（绝不是写入父文档 innerHTML）——拥有独立文档树与沙箱不透明源。",
  "demo.docsA.htmlVarHeight":
    "以 inline style={{ height }} 应用的像素高度数值——内联 style 优先级高于 className 中的 h-* 类，因此调整高度请改这个属性。",
  "demo.docsA.htmlVarNoCss":
    "iframe 内文档不会继承宿主页面的 Tailwind 样式表——请在 html 内的元素上写内联 style 来设置字体、间距与颜色。",
  "demo.docsA.htmlPropHtml":
    "作为 iframe srcDoc 传入的 HTML 片段或完整文档字符串。内部元素请用内联样式，宿主 CSS 类在 iframe 内不生效。",
  "demo.docsA.htmlPropHeight":
    "内联 CSS 像素高度（React style 数字自动补 px），默认 240px；组件不会自动测量 iframe 内部内容高度。",
  "demo.docsA.htmlPropClassName":
    '在默认 "w-full rounded-card border border-line bg-surface" 之后通过 cn() 合并到 iframe——可改背景色，改高度会被内联 style.height 覆盖。',
  "demo.docsA.htmlPropTitle":
    '供读屏器识别的 iframe title 属性——省略时默认取包内文案 t("htmlPreview.title")。建议按预览内容传入具体标题。',
  "demo.docsA.htmlInhIframeTag":
    "组件直接渲染单个 <iframe> 元素（无外层包裹 div）——父级 flex/grid 布局中 iframe 自身就是弹性/网格子项（已带 w-full）。",
  "demo.docsA.htmlInhNetwork":
    'sandbox="" 阻断脚本与主动能力，但不阻断被动子资源网络请求：html 中的 <img src="https://..."> 或外部样式仍可能发起网络请求（除非宿主 CSP 或你自己的 URL 清洗限制）。',
  "demo.docsA.htmlBehOpaqueOrigin":
    "由于 sandbox 未开启 allow-same-origin，iframe 文档处于不透明源下——它与父窗口隔离，无法跨源读取父页面 DOM 或 localStorage。",
  "demo.docsA.htmlBehSrcDocVsClass":
    '不要指望业务 CSS 类名能作用到 srcDoc 内部——Tailwind 扫描与样式表只作用于外层文档；在 html 字符串内可靠生效的是内联 style="..."。',
  "demo.docsA.htmlRelDrawer": "需要把 HTML 预览放进侧边抽屉浮层时的纸面容器。",
  "demo.docsA.htmlRelProse": "可信 Markdown 正文渲染请用 Prose 排版容器，而非裸 HTML 沙箱。",
  "demo.docsA.htmlRelIslands": "Markdown 领域内的代码与 HTML 岛屿块。",
  "demo.docsA.htmlExSandboxedFragmentTitle": "内联样式沙箱片段",
  "demo.docsA.htmlExSandboxedFragmentWhy":
    "标记自带内联字体与颜色样式，iframe 保持空 sandbox 属性并配有明确 title 与高度。",
  "demo.docsA.htmlExCompactHeightTitle": "自定义像素高度",
  "demo.docsA.htmlExCompactHeightWhy": "height={120} 精确写入内联 style 高度——通过属性调节尺寸而非 Tailwind 高度类。",
  "demo.docsA.mathWhen":
    "在完整 Markdown 管线之外渲染 TeX 数学公式（独立公式块、界面文案或卡片里的行内公式）时使用 MathFormula，内部按需懒加载 KaTeX 并带安全纯文本兜底。宿主需自行加载 KaTeX 样式表：组件刻意不含 CSS import，避免 Node 服务端预渲染导入 CSS 报错。",
  "demo.docsA.mathVarInline":
    "行内公式：渲染 <span>，并以 displayMode: false 调用 katex.renderToString，使公式随句内基线排版。",
  "demo.docsA.mathVarBlock":
    "块级公式（默认）：渲染带 overflow-x-auto 的 <figure>，以 displayMode: true 输出居中展示公式并支持横向滚动。",
  "demo.docsA.mathVarCss":
    '在宿主应用加载一次 KaTeX CSS：调用 @hezhijie0327/zjdesign/markdown 的 ensureKatexStyles()，或在客户端样式入口 import "katex/dist/katex.min.css"——缺 CSS 时 KaTeX 输出的 HTML 字体度量与排版无法正常显示。',
  "demo.docsA.mathPropTex":
    'TeX 源码，不要包 $$ 定界符（组件自行按 display/inline 模式排版）。JS 字符串中注意反斜杠转义（如 "\\\\frac{a}{b}"）。',
  "demo.docsA.mathPropInline":
    "真值渲染行内 <span>（displayMode false）；假值/省略渲染块级 <figure>（displayMode true）。同时参与 renderKey，切换模式时干净地刷新结果。",
  "demo.docsA.mathPropClassName":
    "行内模式直接作为 <span> 的 className；块级模式通过 cn() 合并到 <figure> 上（含横向滚动与 katex-display 间距类）。",
  "demo.docsA.mathInhLazyKatex":
    'KaTeX 引擎通过模块级单例 Promise（katexPromise ??= import("katex")）加载——首个公式挂载只拉取一次，后续实例共享；加载完成前渲染纯文本 <code>{tex}</code> 兜底，内容绝不为空白。',
  "demo.docsA.mathInhSafeHtml":
    'dangerouslySetInnerHTML 只会接收 katex.renderToString 的输出或本地 escapeHtml 转义后的回退字符串（转义 &、<、> 和 "）——原始 TeX 绝不会未经转义直接进入 innerHTML。',
  "demo.docsA.mathBehErrors":
    "renderTex 以 throwOnError: false 调用 katex.renderToString 并包 try/catch——非法 TeX 显示 KaTeX 内置错误片段（若仍抛异常则回退 <code>），绝不向外抛出未捕获渲染错误。",
  "demo.docsA.mathBehLoadFailure":
    '若动态 import("katex") 本身失败，catch 将状态保持为 null，永久展示 escapeHtml 后的 <code> 源码——公式降级为可读 TeX 文本而不是页面崩溃。',
  "demo.docsA.mathBehStaleGuard":
    "state 存为 { key, html }，其中 key = String(Boolean(inline)) + ':' + tex；仅当 state.key 等于当前 renderKey 才采用 html——慢返回的旧请求绝不会覆盖新 props 的结果。",
  "demo.docsA.mathRelMarkdown": "正文同时包含大量数学公式与富文本排版时改用完整 Markdown 渲染。",
  "demo.docsA.mathRelProse": "排版级正文容器，适合包裹块级公式所在的阅读区块。",
  "demo.docsA.mathRelIslands": "负责注入 KaTeX 样式表的 ensureKatexStyles 也从 markdown 子路径导出。",
  "demo.docsA.mathExBlockEquationTitle": "块级展示公式",
  "demo.docsA.mathExBlockEquationWhy":
    "省略 inline 时按 displayMode true 渲染块级公式，外层 figure 带横向滚动，在窄屏不撑破页面。",
  "demo.docsA.mathExInlineProseTitle": "句子中的行内公式",
  "demo.docsA.mathExInlineProseWhy": "inline 渲染 displayMode false 的 span，与周围正文保持同一行内基线。",
  "demo.docsA.sortWhen":
    "用于用户通过拖拽或上下移动按钮调整顺序的短列表（流水线阶段、优先级规则、置顶项）。内部不做虚拟滚动，适合规模适中的列表，每项需提供唯一字符串 id。",
  "demo.docsA.sortVarGrip":
    "只有左侧手柄 span（GripDots 图标）带 draggable=true 与抓取光标——行正文保持可选中、可交互，不会误触发拖拽。",
  "demo.docsA.sortVarButtons":
    '每行末尾带 ArrowUp 与 ArrowDown 两个 IconButton（size="xs" variant="bare"）——首行上移禁用，末行下移禁用。',
  "demo.docsA.sortVarLabels":
    '可选的移动按钮无障碍标签覆盖（{ moveUp?, moveDown? }）；默认取包内国际化文案 t("sortable.moveUp") 与 t("sortable.moveDown")。',
  "demo.docsA.sortPropItems":
    "以 item.id 为 key 的项列表。若希望父状态完全跟随每次排序，在 onOrderChange 中保存 id 顺序并按其生成 items。",
  "demo.docsA.sortPropOnOrderChange":
    "内部重排完成后回调，参数是新的有序 id 字符串数组（不是 SortableItem 对象，也不是旧顺序）。",
  "demo.docsA.sortPropClassName": "在 CARD_FLAT 与 DIVIDE_LIST 之后通过 cn() 合并到根容器。",
  "demo.docsA.sortPropLabels":
    '分别覆盖上移与下移 IconButton 的 aria-label（labels?.moveUp ?? t("sortable.moveUp")）。按钮 aria-label 本身不包含行文本。',
  "demo.docsA.sortInhSemiControlled":
    "SortableList 内部维护 order 状态（useState 初始化 [...items]），重排时立即更新内部状态——与纯受控 Segmented 不同，即使宿主忽略 onOrderChange，行也会先在本地移动。",
  "demo.docsA.sortInhHtml5Dnd":
    '底层使用原生 HTML5 拖拽事件（draggable span、dataTransfer.effectAllowed = "move" 及 onDragStart/Over/Drop/End），不是指针拖拽库——触屏与键盘用户通过上下移动按钮排序。',
  "demo.docsA.sortBehPropSync":
    "依赖 [items] 的 useEffect 仅在顺序 id 序列不一致时重置内部 order（长度与逐位 id 全等则保留 prev 引用）——顺序不变只改行内容不会重置内部顺序。",
  "demo.docsA.sortBehSplice":
    "reorder(fromId, toId) 先 splice 移除再 splice(toIdx, 0, moved) 插入——拖到某行松手会把被拖项放到目标行的下标位置（fromId === toId 时提前返回不回调）。",
  "demo.docsA.sortBehDragVisual":
    "拖拽中的行加 opacity-40（带透明度过渡）；onDrop 与 onDragEnd 都会把 dragging 清回 null，取消拖拽后不会残留半透明行。",
  "demo.docsA.sortMatSummary": "扁平纸面列表框（无卡片阴影的 CARD_FLAT）加发丝分隔线——适合密集可排序行的安静容器。",
  "demo.docsA.sortMatCard": "扁平卡片外壳：rounded-card border border-line bg-surface（不带阴影或纸面光学层）。",
  "demo.docsA.sortMatDivide": "行容器之间的 divide-y divide-line/70 细分隔线。",
  "demo.docsA.sortMatNote":
    "两个片段均由 SortableList.tsx 从 styles/fragments.ts 导入；行内边距 px-4 py-3 为内联工具类。",
  "demo.docsA.sortRelList": "不需要拖拽手柄与移动按钮的静态行列表。",
  "demo.docsA.sortRelDropdown": "只需从预设优先级中选择而非自由调整行序时可用下拉选择。",
  "demo.docsA.sortRelIconBtn": "行内上下移动按钮底层使用的 IconButton 基元。",
  "demo.docsA.sortExStagePriorityTitle": "镜像顺序的受控同步",
  "demo.docsA.sortExStagePriorityWhy":
    "宿主保存有序 id 并按其生成 items，使每次 onOrderChange 后外部 items 与内部顺序完全一致。",
  "demo.docsA.sortExLabelOverridesTitle": "自定义移动按钮无障碍标签",
  "demo.docsA.sortExLabelOverridesWhy":
    "labels 属性覆盖默认上下移动 aria-label，让读屏器读出更具体的领域动作（如“将步骤前移”）。",
  "demo.docsA.citeWhen":
    "用于答案与正文中的行内数字来源标记（类似上标 [n]）——可点击的来源定位、外部来源链接、来源未落地时的弱化占位标记，以及可选的悬停来源预览卡片。",
  "demo.docsA.citeVarOnClick":
    '不传 asLink 时渲染 bare <Button type="button"> 小标，aria-label 为本地化 t("citation.goto_source", { n })——适合点击定位/高亮来源列表中的对应行。',
  "demo.docsA.citeVarHref":
    '未传 onClick 且 href 是严格 http(s) 地址时，渲染外链 BareLink（target="_blank"、rel="noreferrer noopener"），内容只显示数字 n。',
  "demo.docsA.citeVarAsLink":
    'asLink 仅在与 onClick 同时传入时生效：渲染 <a href="#cite-n"> 链接而非嵌套 <button>，并阻止默认行为与事件冒泡——可安全放进折叠标题 Button 内。',
  "demo.docsA.citeVarPhantom":
    "既无 onClick 也无有效显式 href 时的兜底：不可交互的 <span>，使用弱化 CITE_CHIP_PHANTOM 皮肤（bg-surface-2、text-ink-2），刻意不诱导点击。",
  "demo.docsA.citePropN": "标记显示的来源编号（{n}），同时用于跳转无障碍标签以及 asLink 的 #cite-{n} href。",
  "demo.docsA.citePropOnClick":
    "来源定位点击回调。注意 asLink 模式下底层元素是 BareLink <a>，外层包装会先执行 preventDefault/stopPropagation 再调用你的回调。",
  "demo.docsA.citePropHref":
    "外部 http(s) 跳转地址——仅在未传 onClick、href !== undefined 且通过 safeHttpUrl 严格校验时使用。javascript: 等不安全协议会被拦截并回落到占位 span。",
  "demo.docsA.citePropPreview":
    "可选悬停/聚焦预览卡片数据——传入后悬停/聚焦会打开 288×180 的 FloatPanel。注意：仅传 preview.url 而不传 href/onClick 不会让触发器变成外链（仍是占位 span 加预览）。",
  "demo.docsA.citePropLabels": "预览卡片内部的标签覆盖：openSource 覆盖来源链接文字，previewLabel 用于面板标签。",
  "demo.docsA.citePropAsLink":
    '即使传了 onClick 也渲染为链接形态的 BareLink（href="#cite-{n}"）——专为嵌在折叠 <Button> 触发器内的引用标记设计，避免非法嵌套 <button>。',
  "demo.docsA.citePropClassName": "在对应形态的标记片段之后通过 cn() 合并到触发节点（button、a 或 span）。",
  "demo.docsA.citeInhMarkerAttr":
    "四种触发器形态都带 data-citation-marker 属性——宿主可以用 querySelectorAll('[data-citation-marker]') 批量定位与高亮正文中的引用角标。",
  "demo.docsA.citeInhHoverPass":
    "Citation 还接受 onMouseEnter / onMouseLeave / onFocus / onBlur 透传——组合在内部浮层 open/closeSoon 之后调用，因此自定义监听与预览行为能同时生效。",
  "demo.docsA.citeInhFloatPanel":
    "悬停/聚焦预览由 FloatPanel（288×180）与 Favicon、BareLink 及标题/摘要组合；preview.url 同样经 safeHttpUrl 校验，非 http(s) 链接不会被渲染为外链。",
  "demo.docsA.citeBehSafeUrl":
    "safeUrl 计算为 safeHttpUrl(href) ?? (href === undefined ? safeHttpUrl(preview?.url) : undefined)，但外链分支同时要求 href !== undefined——危险 javascript: 链接无法通过 safeUrl 校验，只会显示为不可点击的占位标记。",
  "demo.docsA.citeBehAsLinkStop":
    "onClick && asLink 模式下 BareLink 的 href 为 #cite-{n}，点击包装器先执行 event.preventDefault() 和 event.stopPropagation() 再调用你的回调——外层折叠按钮、卡片链接绝不会随之触发。",
  "demo.docsA.citeBehPreviewEvents":
    "仅当传入 preview 时才启用预览行为：onMouseEnter/onFocus 调用 float.openPanel(目标元素, 288, 180)，onMouseLeave/onBlur 调用 float.closeSoon()——键盘聚焦与鼠标悬停享有同样预览能力。",
  "demo.docsA.citeMatSummary":
    "16px 高的小行内胶囊（min-w-4 rounded px-1 text-xs leading-4），贴合文字基线——可交互引用用琥珀柔光底，占位引用用弱灰底。",
  "demo.docsA.citeMatChip":
    "可交互/链接触发器的标记面：h-4 高、内联弹性居中、rounded、bg-accent-soft、px-1、align-baseline、等宽对齐的 12px 琥珀字。",
  "demo.docsA.citeMatHover":
    "交互态修饰类：mx-0.5 左右外边距、cursor-pointer、颜色过渡与 hover:text-accent-hover（mx-0.5 让相邻角标间留小缝）。",
  "demo.docsA.citeMatPhantom": "占位标记面：bg-surface-2 灰底、text-ink-2 字色，不带琥珀强调也没有 pointer 指针光标。",
  "demo.docsA.citeMatNote": "以上三个片段均由 Citation.tsx 从 styles/fragments.ts 导入。",
  "demo.docsA.citeRelMarkdown": "引用角标常以内联形式出现在 Markdown 答案正文中。",
  "demo.docsA.citeRelPopover": "引用悬停/聚焦预览卡片所属的浮层面板体系（Popover/FloatPanel 系列）。",
  "demo.docsA.citeRelFavicon": "在引用预览卡片中渲染站点图标并带 Tor/地球回退的 Favicon。",
  "demo.docsA.citeRelChatKit": "组合答案正文、来源与操作栏的完整对话界面。",
  "demo.docsA.citeExTriggerModesTitle": "跳转、外链与占位三种模式",
  "demo.docsA.citeExTriggerModesWhy":
    "在正文中并排展示三种形态：带计数的 onClick 跳转标记、新标签页打开的安全外链标记，以及不可点击的弱化占位标记。",
  "demo.docsA.citeExFoldAsLinkTitle": "折叠按钮内部使用 asLink",
  "demo.docsA.citeExFoldAsLinkWhy":
    "Citation 在标题 Button 内渲染 <a> 而非嵌套 <button>；点击角标阻止冒泡，外层折叠切换不会触发。",
  "demo.docsA.fuWhen":
    "用于在 AI 回答或摘要下方推荐可一键采纳的追问问题——开放式聊天用 chips 胶囊墙，文章或答案末尾的相关问题推荐用 list 分隔线列表。",
  "demo.docsA.fuVarChips":
    "默认：flex-wrap 胶囊墙，内部使用 SuggestionChip（bare Button 配 OUTLINE_PILL、透明底 px-3 py-1.5，前置 size-3.5 的 MessageCircleQuestion 图标）。",
  "demo.docsA.fuVarList":
    "开放式相关问题列表：可选 Repeat2 图标标题、bg-line 细分隔线，以及前置 CornerDownRight 图标的全宽行，悬停时图标与文字转为琥珀色。",
  "demo.docsA.fuVarTitle":
    "title 在 list 中渲染 h3 标题并在为字符串时作为 section 的 aria-label；icon 覆盖默认 Repeat2 头部图标。两者在 chips 变体中均不渲染。",
  "demo.docsA.fuPropQuestions":
    "可见问题文案数组。questions 为空数组时组件直接返回 null（不渲染任何外层节点）。字符串应保持唯一——两个分支都以问题文本作为 key。",
  "demo.docsA.fuPropOnPick": "必填的选择回调，同时回传被点击的问题文本及其在 questions 中从 0 开始的下标。",
  "demo.docsA.fuPropVariant":
    '胶囊墙（flex flex-wrap gap-2）或列表区块（w-full min-w-0 section 配分隔线）。运行时代码对非 "list" 分支均走 chips，类型层面限定字面量联合防拼写错误。',
  "demo.docsA.fuPropTitle":
    '仅 list 变体：渲染在图标旁的 <h3 className="text-sm font-semibold text-ink"> 标题；当 title 为字符串时同时设为 section 的 aria-label。',
  "demo.docsA.fuPropIcon":
    "仅 list 变体：替换默认 Repeat2 图标的自定义头部图标（默认图标为 size-4 text-ink-3）。自定义图标需自带尺寸类。",
  "demo.docsA.fuPropDisabled":
    "禁用所有建议项按钮：list 行加 disabled:pointer-events-none disabled:opacity-50；chips 将 disabled 传入 SuggestionChip 底层 Button。",
  "demo.docsA.fuPropClassName":
    '合并到外层容器：chips 为 cn("flex flex-wrap gap-2", className)，list 为 cn("w-full min-w-0", className)。',
  "demo.docsA.fuInhSuggestionChip":
    'chips 变体组合 SuggestionChip——内部是 Button variant="bare" type="button"，皮肤为 OUTLINE_PILL 加透明底与 px-3 py-1.5，前置带 aria-hidden 的 MessageCircleQuestion size-3.5 弱色图标。',
  "demo.docsA.fuInhFixedH3":
    "list 标题标签固定为 h3（没有 level 属性可调）——请检查所在页面标题层级，确保 h3 合理嵌套在你的 h2 之下。",
  "demo.docsA.fuBehListRows":
    "每个 list 问题外层 div（key={question}）顶部有一条 h-px bg-line 细线，内部是带 title={question} 提示、左对齐 py-2 的 Button；循环结束后再补一条底部细线收尾。",
  "demo.docsA.fuBehListHover":
    'list 行问题文本带 dir="auto" 双向文本自适应，类名为 min-w-0 truncate text-control text-ink-2，与前置 CornerDownRight 图标一起在组悬停时（group-hover:text-accent）变为琥珀色。',
  "demo.docsA.fuRelCitation": "答案正文中位于追问推荐上方的行内来源引用标记。",
  "demo.docsA.fuRelChatKit": "完整对话套件组件，其中也包含空会话引导问题 PromptStarters。",
  "demo.docsA.fuRelTag": "当条目是静态元数据标签而非可点击追问时改用 Tag。",
  "demo.docsA.fuExAskNextChipsTitle": "默认胶囊追问墙",
  "demo.docsA.fuExAskNextChipsWhy": "省略 variant 使用默认 chips 形态，点击后记录问题文本与下标并展示在下方。",
  "demo.docsA.fuExRelatedListTitle": "带标题的相关问题列表",
  "demo.docsA.fuExRelatedListWhy":
    'variant="list" 搭配字符串 title 自动关联 section aria-label，并展示 Repeat2 头部图标与细分隔线行。',
  "demo.docsA.ccWhen":
    "ZJDesign 中带语法高亮的代码块统一由 @hezhijie0327/zjdesign/markdown 的 CodeCard 渲染——早期版本的独立 Highlighter 组件已退役并归并到这里。代码块、独立片段与流式代码尾部都使用同一个外壳几何稳定的 CodeCard。",
  "demo.docsA.ccVarLang":
    '代码围栏的语言标签（默认 ""）。转小写后与 CODE_LANGS 比对；"text" 与空串刻意按纯文本处理（不走 Shiki 高亮）。',
  "demo.docsA.ccVarNoHighlight":
    "流式未闭合围栏模式：立即以纯文本 <pre><code> 渲染并保持完全相同的外壳几何，同时后台预热 Shiki，围栏闭合时零跳动切换高亮。",
  "demo.docsA.ccVarFilename":
    '头部左侧标签覆盖——默认为规范化语言标签或空 lang 时的 "text"。注意 CodeCard 的头部栏恒渲染（与 CodeDiff 不传 filename 就隐藏头部不同）。',
  "demo.docsA.ccVarWrap":
    "wrap 将内容滚动容器从横向滚动改为自动折行（whitespace-pre-wrap / wrap-anywhere）；noCopy 隐藏头部复制按钮。",
  "demo.docsA.ccPropCode": "卡片内展示的原始源码字符串（不含围栏标记），也是头部复制按钮写入剪贴板的精确文本。",
  "demo.docsA.ccPropLang":
    '语言标签（默认空串）。转小写后记为 norm：仅当 norm 在 CODE_LANGS 中且不为 "text" 或空串时才视为支持高亮。',
  "demo.docsA.ccPropHighlight":
    "默认 true 时在语言受支持且高亮引擎就绪后渲染 Shiki HTML。流式开放围栏请传 false——以纯 <pre> 保持稳定高度并在后台预加载 Shiki。",
  "demo.docsA.ccPropFilename": '头部栏可选标签，显示为 filename ?? (norm || "text")，超长截断并带 title={filename}。',
  "demo.docsA.ccPropNoCopy": "为 true 时完全不渲染头部 CopyButton（适合宿主已自带复制按钮的容器）。",
  "demo.docsA.ccPropWrap":
    "长代码行软换行而非横向滚动——高亮 HTML 模式下对 pre、code 和 .line 子元素应用 whitespace-pre-wrap 与 wrap-anywhere。",
  "demo.docsA.ccPropClassName":
    "合并到根 div（默认含 code-card my-3 overflow-hidden rounded-card 边框 bg-code-bg）——根节点自带 my-3 上下外边距，紧凑堆叠中可传 my-0 去掉。",
  "demo.docsA.ccInhSharedHighlighter":
    "高亮通过 useSyncExternalStore 订阅全模块共享的 createCodeHighlighter() 单例存储（并配有 getServerCodeHighlighterSnapshot 服务端快照，SSR 不会崩溃），高亮 HTML 按 (lang, code) 用 useMemo 缓存。",
  "demo.docsA.ccInhSubpath":
    "CodeCard 从 @hezhijie0327/zjdesign/markdown 子路径导出——请按示例从该子路径导入。CODE_LANGS 与 ensureKatexStyles 也从该子路径导出。",
  "demo.docsA.ccBehPlainPreFallback":
    "当 html 为 null（初次未加载完、highlight={false} 或语言不支持）时立即同步渲染 <pre><code>{code}</code></pre>——代码不会等引擎加载而空白，高亮切换后仍复用相同的内边距与行高几何。",
  "demo.docsA.ccBehShikiEffect":
    "useEffect 仅在 supported 为 true 时调用 createCodeHighlighter() 预热——纯文本或不支持的语言不会触发 Shiki 引擎下载。",
  "demo.docsA.ccBehCopyLabel":
    '头部复制按钮固定为 <CopyButton size="sm" value={code} ...> 并配包内 i18n 的 label/copiedLabel——自动使用内置复制文案与图标反馈。',
  "demo.docsA.ccRelIslands": "Markdown 文档中把代码围栏挂载为 CodeCard 岛屿的机制。",
  "demo.docsA.ccRelStream": "流式块缓存与未闭合围栏处理——在围栏闭合前让 CodeCard 保持 highlight={false}。",
  "demo.docsA.ccRelStreamdown": "用于含代码块的对话答案流式 Markdown 渲染器。",
  "demo.docsA.ccExStreamOpenFenceTitle": "流式未闭合围栏（highlight=false）",
  "demo.docsA.ccExStreamOpenFenceWhy":
    "highlight={false} 在完整头部与内边距外壳内稳定渲染纯文本 <pre>——适合模型仍在代码块内输出时的阶段。",
  "demo.docsA.ccExPlainNoCopyTitle": "纯文本只读代码块",
  "demo.docsA.ccExPlainNoCopyWhy":
    'lang="text" 完全绕开 Shiki 高亮，noCopy 隐藏头部复制按钮；头部仍显示 "text" 或自定义 filename。',
  "demo.docsA.esWhen":
    "ZJDesign 中的空状态与占位状态统一使用 EmptyState——早期独立的 Result 组件名已退役。无数据页面、筛选无结果、错误恢复引导与导入进度块都可用 EmptyState 承载，并提供唯一主行动槽。",
  "demo.docsA.esVarHead":
    "可选居中头部栈：accent-soft 圆盘图标 → 等宽大写 eyebrow → 衬线标题 → 一行弱色说明——每项仅在对应 prop 为真值时渲染（绝不产生空标题标签）。",
  "demo.docsA.esVarAction":
    "action 是唯一居中行动槽（mt-5 弹性居中换行），放按钮或链接；hint 是其下方更安静的 text-control text-ink-3 提示行（mt-3）。",
  "demo.docsA.esVarBare":
    '去掉卡片外壳、最大宽度与纵向留白，只渲染 <div className={cn("text-center", className)}>——用于已自带背景或外框的全页场景。',
  "demo.docsA.esVarProgress":
    "可选导入/读取进度块（{ label, done, total, cancelLabel?, onCancel? }），位于行动槽下方，含进度条与可选取消按钮。",
  "demo.docsA.esPropIcon":
    "顶部图标：合法的 React 元素会被 cloneElement 合并 size-7 shrink-0 类，放进 aria-hidden 的 size-14 ICON_TILE_SOFT 圆盘中。",
  "demo.docsA.esPropEyebrow": "标题上方的等宽大写宽字距眉题行——使用带 mt-3 的 EYEBROW 片段。",
  "demo.docsA.esPropTitle":
    "标题内容——仅在 title 为真值时渲染对应标题标签；标签名由 heading 决定（h1 或 h2），字号随之切换（h1 为 text-3xl sm:text-4xl，h2 为 text-xl）。",
  "demo.docsA.esPropLine": "紧随标题下方的一行弱色说明文字，text-sm text-ink-2（上方有图标/眉题/标题时加 mt-1.5）。",
  "demo.docsA.esPropChildren":
    "位于 line 与 action 之间的补充说明区块——居中 max-w-md text-sm text-ink-2（mx-auto mt-3）。",
  "demo.docsA.esPropAction": "主行动插槽：渲染在 mt-5 flex flex-wrap 居中 gap-2 容器中——建议放 Button 或按钮式链接。",
  "demo.docsA.esPropHint": '位于进度块/行动块下方的第三级弱提示——<p className="mt-3 text-control text-ink-3">。',
  "demo.docsA.esPropProgress":
    "进度对象：标签行（META）、进度条（total <= 0 时退化为 role=progressbar 零值条），以及幽灵取消按钮（需同时提供 cancelLabel 和 onCancel 才渲染）。",
  "demo.docsA.esPropHeading":
    'title 的语义标题级别。仅当空状态独占页面唯一一级标题时传 "h1"；默认 "h2" 避免抢占页面大纲层级。',
  "demo.docsA.esPropId": "写在标题标签上的 DOM id——供外层容器通过 aria-labelledby 引用。",
  "demo.docsA.esPropBare":
    "false 时正文包在 CARD mx-auto max-w-lg px-6 py-10 text-center 中（内置 max-w-lg 最大宽度限制！）；true 时只返回 text-center 普通 div、不限最大宽度。",
  "demo.docsA.esPropClassName": "合并到外层容器上（卡片或 bare div）——例如覆盖卡片壳的 max-w-lg 或 px-6 py-10。",
  "demo.docsA.esInhNoPropsSpread":
    'EmptyStateProps 是封闭接口——不展开原生 div 属性或 role。若需空状态切换时播报，请在外层包 role="status" 或 aria-live 容器。',
  "demo.docsA.esInhMeterTotalZero":
    '当 progress.total <= 0 时不挂载 Meter，而是渲染手写 <div role="progressbar">（min/max/now 均为 0），避免分母为 0 的异常进度计算。',
  "demo.docsA.esBehIconClone":
    '图标克隆逻辑：当 icon 是合法元素且满足 typeof Icon.type !== "string" || Icon.type === "svg" 时通过 cloneElement 把 size-7 shrink-0 与原有 className 合并；否则原样渲染。',
  "demo.docsA.esBehOrder":
    "正文垂直顺序：图标圆盘 → eyebrow（mt-3）→ 标题（有图标/眉题时 mt-4）→ line（mt-1.5）→ children（mt-3）→ action（mt-5）→ 进度块（mt-5）→ hint（mt-3）。保持单一主行动槽以维持干净节奏。",
  "demo.docsA.esMatSummary":
    "桌面上的不透明棉纸卡片外壳（CARD + paper-optics）配琥珀柔光图标圆盘——安静克制的编辑型表面，不用玻璃。",
  "demo.docsA.esMatCard": "默认外层卡片片段并叠加 mx-auto max-w-lg px-6 py-10 text-center（卡片宽度上限 32rem）。",
  "demo.docsA.esMatIcon":
    "图标圆盘片段（rounded-full bg-accent-soft text-accent）放大到 size-14 并居中，内部字形 size-7。",
  "demo.docsA.esMatType": "字体片段：CARD_TITLE 用于标题、EYEBROW 用于眉题、META 用于进度标签行。",
  "demo.docsA.esMatNote": "以上五个片段常量均由 EmptyState.tsx 从 styles/fragments.ts 导入。",
  "demo.docsA.esRelCanonical": "同时收录 SectionHeading 与 EmptyState 的规范主页路由。",
  "demo.docsA.esRelSkeleton": "初始加载阶段请用 Skeleton；EmptyState 用于已加载但为空或终态场景，而非加载中动画。",
  "demo.docsA.esRelButton": "放进 EmptyState 主行动槽与取消槽的 Button 按钮。",
  "demo.docsA.esExRecoveryActionTitle": "带单一恢复行动的空状态",
  "demo.docsA.esExRecoveryActionWhy": "默认卡片壳展示图标圆盘、标题、说明与唯一主行动按钮，点击后更新重试状态文本。",
  "demo.docsA.esExBareProgressTitle": "bare 模式配导入进度",
  "demo.docsA.esExBareProgressWhy": "bare 去掉卡片外壳以嵌入自定义边框容器，progress 展示进度条与可点击的取消按钮。",
  "demo.docsA.dlWhen":
    "用于必须表现为真实链接的文件下载动作（导出报表、生成文件、Blob 下载）——走浏览器原生下载流程而不是 JS 点击处理。执行代码逻辑而非下载地址时请用 Button。",
  "demo.docsA.dlVarPrimary":
    "琥珀印章面：映射 BTN_PRIMARY 片段（h-10 胶囊、bg-accent-strong、ink-stamp 缎面高光与 PRESS 按压动效）。",
  "demo.docsA.dlVarOutline": '默认外观（size 默认为 "outline"）：映射 BTN_OUTLINE 片段——描边胶囊并带 PRESS 按压动效。',
  "demo.docsA.dlVarSolid": "实底胶囊面：映射 CHIP_SOLID 片段——相比 h-10 的 outline/primary 更小巧的实底胶囊尺寸。",
  "demo.docsA.dlVarSizeVsVar":
    'size 在这里是历史遗留的外观名称参数（"solid" | "outline" | "primary"，默认 "outline"），不是像素尺寸——只要传了 variant 就优先（face = variant ?? size）。新代码建议用 variant。',
  "demo.docsA.dlPropHref":
    "下载目标地址——支持 data:、blob:、相对或绝对 URL，渲染为 <a href download>。跨域地址能否强制改名下载取决于浏览器策略与响应头 Content-Disposition。",
  "demo.docsA.dlPropSize":
    '历史遗留的外观选择参数（默认 "outline"）——兼容旧调用保留；当同时传入 variant 时被 variant 覆盖。',
  "demo.docsA.dlPropVariant":
    "显式外观别名——按 face = variant ?? size 解析：primary → BTN_PRIMARY，solid → CHIP_SOLID，其余回退到 BTN_OUTLINE。",
  "demo.docsA.dlPropClassName": "在解析出的皮肤片段之后通过 cn() 合并到 <a> 标签上——可覆盖内边距、字号或宽度类。",
  "demo.docsA.dlPropChildren": "按钮文字内容，位于内置前置 Download 图标之后（图标始终渲染在文字之前）。",
  "demo.docsA.dlInhAnchorProps":
    'DownloadButtonProps 继承 Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">——原生 <a> 属性（target、rel、aria-label、title、自定义 download 文件名、data-*）都会通过 {...props} 透传。',
  "demo.docsA.dlInhSpreadAfter":
    '锚点 JSX 为 <a className={...} download href={href} ref={ref} {...props}>——{...props} 在 download 之后展开，因此传 download="report.csv" 会把空 download 属性覆盖为指定文件名。',
  "demo.docsA.dlInhForwardRef":
    "使用 React.forwardRef<HTMLAnchorElement, DownloadButtonProps>——支持传入 ref 获取底层 HTMLAnchorElement（与 Favicon/Tag 不支持 ref 不同，这里支持）。",
  "demo.docsA.dlBehIcon":
    '前置图标固定为 <Download aria-hidden="true" className="size-4" /> 渲染在 children 之前——没有自定义 icon 属性，图标固定 size-4。',
  "demo.docsA.dlBehBrowserNative":
    "下载由浏览器原生导航/下载机制处理——组件内部不做 fetch 转 Blob 也不弹 toast；若需先请求再保存请在宿主侧生成 Blob URL 或使用自己的处理逻辑。",
  "demo.docsA.dlMatSummary": "直接把三种成熟的按钮/胶囊片段复用在 <a> 上，使下载链接外观与旁边的按钮动作完全一致。",
  "demo.docsA.dlMatPrimary": "琥珀主按钮皮肤（片段内含油墨印章缎面与 PRESS 按压效果）。",
  "demo.docsA.dlMatOutline": "描边按钮皮肤，适合次要导出链接。",
  "demo.docsA.dlMatSolid": '紧凑实底胶囊皮肤（用于 "solid" 档）。',
  "demo.docsA.dlMatNote": "三个皮肤片段均由 DownloadButton.tsx 直接从 styles/fragments.ts 导入。",
  "demo.docsA.dlRelButton": "执行保存、提交或打开弹窗等 JS 动作（而非 URL 下载）时请用 Button。",
  "demo.docsA.dlRelExport": "复制与下载导出动作并排的代码/导出场景。",
  "demo.docsA.dlRelCopy": "不保存文件而是把文本复制到剪贴板的兄弟动作。",
  "demo.docsA.dlExExportFacesTitle": "三种外观与指定文件名下载",
  "demo.docsA.dlExExportFacesWhy":
    "在 data: 地址上并排展示 primary、outline、solid 三种外观，并通过原生 download 属性指定导出文件名。",
  "demo.docsA.dlExVariantPrecedenceTitle": "variant 优先于旧 size 参数",
  "demo.docsA.dlExVariantPrecedenceWhy":
    '同时传 size="solid" 与 variant="outline" 直观验证 face = variant ?? size 采用 outline 皮肤——帮助旧调用迁移到 variant。',
  "demo.docsA.comboWhen":
    "本页展示的是 Combobox 通过 suggestions 回调实现的联想输入模式（静态 options 模式的主页在 controls/combobox）。当用户需要在真实原生 <input role=combobox> 中键入并提交候选项（或可选自由文本）时使用 Combobox——注意 onValueChange 在“提交”时触发，而不是每次按键都触发。",
  "demo.docsA.comboVarSugg":
    "联想模式：suggestions(text) 以当前键入文本调用，返回值原样作为列表（不再内部二次过滤）——过滤由你的回调完成。不要同时传 options 与 suggestions（列表以 suggestions 为准）。",
  "demo.docsA.comboVarOptions":
    "静态模式（不传 suggestions）：Combobox 在 text 非空时自行按 label 不区分大小写包含匹配过滤 options（label 非字符串时按 value）。",
  "demo.docsA.comboVarFree":
    "焦点移出输入框与列表时，非空文本（先 trim）作为新值提交；否则未提交的文本在失焦时被丢弃恢复为已提交值。",
  "demo.docsA.comboVarCache":
    "labelCache 会记住曾经出现过的选项 label，因此即使后续 suggestions(text) 不再返回该项，已提交的值仍能显示对应文字标签。",
  "demo.docsA.comboPropLabel":
    "写入原生 <input role=combobox> 的 aria-label，同时作为弹层 role=listbox 的 aria-label。",
  "demo.docsA.comboPropOptions": "静态候选列表（由 suggestions 驱动列表时请省略）。同时用于填充 label 缓存。",
  "demo.docsA.comboPropSuggestions":
    "以内部键入状态 text 作为 query 调用（注意不是已提交 value）。返回已过滤好的候选项——组件原样渲染不过滤。",
  "demo.docsA.comboPropValue":
    "受控已提交值（current = value ?? inner）。外部改变 value 时 useEffect 清空 text 并重置 active——显示时取 labelCache 中的字符串标签。",
  "demo.docsA.comboPropDefaultValue": '非受控初始已提交值（内部 inner 初始化为 defaultValue ?? ""）。',
  "demo.docsA.comboPropOnValueChange":
    "只在 commit(option) 内触发——即点选候选项、回车选中或 allowFreeText 失焦提交时——每次按键不会触发。需要逐键查询回调时请改用 SearchBox。",
  "demo.docsA.comboPropAllowFreeText": "允许在失焦时提交用户键入的非空自由文本（省略/false 时失焦丢弃未提交输入）。",
  "demo.docsA.comboPropOnPick":
    "在 commit 内紧跟 onValueChange 之后调用——候选项选中与自由文本失焦提交两条路径都会经过 commit，因此两者都会触发 onPick。",
  "demo.docsA.comboPropPlaceholder": "原生 input 的 placeholder 属性。",
  "demo.docsA.comboPropDisabled": "设置原生 disabled 与 opacity-40 样式，并阻止聚焦展开与键盘交互。",
  "demo.docsA.comboPropInvalid": "应用 INPUT_INVALID 与聚焦危险边框/光环类，并设置 aria-invalid=true。",
  "demo.docsA.comboPropId":
    '原生 input 的 DOM id（默认 useId 生成）；列表 id 派生为 inputId + "-listbox"。可配合 <Field htmlFor> 或原生 <label htmlFor>。',
  "demo.docsA.comboPropClassName": '通过 cn("relative inline-flex w-full", className) 合并到外层 span 容器。',
  "demo.docsA.comboInhNativeInput":
    '输入框是原生 <input type="text" role="combobox" aria-autocomplete="list" aria-haspopup="listbox">——属于包内受许可的原生 input 例外（APG combobox 专用）。',
  "demo.docsA.comboInhPopover":
    '下拉列表由 elements/Popover 承载（align="start"、matchAnchorWidth、variant="strong"、max-h-64 p-1），内部 role=listbox 包裹 bare Button role=option 行（MENU_ROW 片段，高亮行 bg-accent-soft text-accent）。',
  "demo.docsA.comboBehKeyboard":
    "键盘模型（带 IME 组合态守卫 isComposing || keyCode === 229）：ArrowDown 打开并向下移动高亮（到末项收敛不循环）；ArrowUp 向上退回到 -1（不循环到底部）；Enter 选中 filtered[active]——当 active 为 -1 且处于展开态时选中 filtered[0]（第一项建议！）；Escape 关闭、清空 text 并重置 active。",
  "demo.docsA.comboBehAriaExpanded":
    "aria-expanded、aria-controls 与 Popover open 都以 open && filtered.length > 0 为前提——suggestions 返回空数组时列表根本不展开。聚焦时（未禁用）打开列表；选项行 onMouseDown 阻止 blur 并执行提交。",
  "demo.docsA.comboBehFreeBlur":
    "blur 处理忽略移入组件根节点或列表内部的焦点移动；其余失焦将 text.trim() 作为 free——allowFreeText 且非空时以 focusBack=false 提交（不把焦点抢回输入框干扰失焦），否则清空 text/active 并关闭。",
  "demo.docsA.comboMatSummary":
    "h-10 原生 input 使用 INPUT 内嵌纸面外壳，下拉候选使用强玻璃 Popover 与 MENU_ROW 选项行。",
  "demo.docsA.comboMatInput":
    "INPUT h-10 w-full 基础壳加 INPUT_IDLE（invalid 时改 INPUT_INVALID 危险聚焦环），禁用时加 opacity-40。",
  "demo.docsA.comboMatRow":
    "选项行使用 MENU_ROW，高亮态为 bg-accent-soft text-accent（与 Dropdown 的 bg-surface-2/60 不同）。",
  "demo.docsA.comboMatNote": "以上四个片段均由 Combobox.tsx 从 styles/fragments.ts 直接导入。",
  "demo.docsA.comboRelCombobox": "Combobox 规范主页，讲解基于静态 options 的选择。",
  "demo.docsA.comboRelDropdown": "用户只能从既有选项中点选（不允许自由键入）时改用按钮触发的 Dropdown。",
  "demo.docsA.comboRelSearch": "每次键入都回调字符串 onChange、带提交与建议浮层的 TipTap 搜索框。",
  "demo.docsA.comboRelSelect": "不支持自由键入的标准表单下拉选择 Select。",
  "demo.docsA.comboExTypeaheadDirectoryTitle": "联想建议与提交回调",
  "demo.docsA.comboExTypeaheadDirectoryWhy":
    "suggestions 每次键入过滤名称池，而 onValueChange/onPick 只在选中候选项时触发，输入框显示已提交标签。",
  "demo.docsA.comboExFreeTextCommitTitle": "失焦提交自由文本",
  "demo.docsA.comboExFreeTextCommitWhy":
    "allowFreeText 让输入框在焦点移出控件时把去空格后的文本通过 onValueChange 提交，同时仍提供静态候选项。",
  "demo.docsA.ceWhen":
    "用于带等宽字体、可选行号槽和语言标签的轻量纯文本代码缓冲区（配置片段、查询语句、短脚本字段）。底层是原生 <textarea>（不是 TipTap，不支持富文本也不做语法着色）——只读高亮代码用 CodeCard，富文本 Markdown 编辑用 TipTapEditor。",
  "demo.docsA.ceVarLine":
    "渲染 aria-hidden 的 w-11 行号列（1..N），通过 translateY 变换跟随 textarea 的 scrollTop 同步滚动。",
  "demo.docsA.ceVarLang": "可选顶部标签栏，在 CODE_CHIP 徽章中显示 lang——lang 为空时整条头部不渲染。",
  "demo.docsA.ceVarMinH":
    "内联 style minHeight 覆盖（CSS 长度字符串）——省略时 textarea 仍有默认 min-h-40（10rem）工具类。",
  "demo.docsA.ceVarCtrl":
    '当 value !== undefined 时为受控（忽略内部 inner）；否则为非受控并以 defaultValue ?? "" 初始化。onChange 回传字符串。',
  "demo.docsA.cePropLabel": "写入原生 <textarea> 的 aria-label——务必提供有语义的字段标签。",
  "demo.docsA.cePropValue": "受控文本内容（current = value ?? inner）。受控编辑时与 onChange 一起传入。",
  "demo.docsA.cePropDefaultValue":
    '非受控初始文本——存入内部 inner 状态（初始 defaultValue ?? ""），textarea 的 value 始终读取 current。',
  "demo.docsA.cePropOnChange": "每次编辑以 event.target.value 字符串回调；当 value 属性未传时同时更新内部 inner。",
  "demo.docsA.cePropLang": "顶部标签栏内 CODE_CHIP 显示的文字——纯视觉标识，不触发语法高亮引擎。",
  "demo.docsA.cePropLineNumbers":
    '为真值时挂载行号槽——行数为 (current || "\\n").split("\\n").length（空文本也显示第 1 行）。',
  "demo.docsA.cePropMinHeight": "设置时写入内联 CSS minHeight 样式（内联样式优先级高于 min-h-40 类）。",
  "demo.docsA.cePropDisabled": "设置 textarea 的原生 disabled 属性。",
  "demo.docsA.cePropClassName": "通过 cn() 合并到外层容器 div（含圆角描边 bg-code-bg 与 focus-within 边框加深）。",
  "demo.docsA.cePropRef":
    "React 19 ref 属性，通过 setTextareaRef 与内部 textareaRef 组合（同时支持回调 ref 和 ref 对象）。",
  "demo.docsA.ceInhNativeTextarea":
    'CodeEditor 是包内 3 个受许可原生 <textarea> 实现之一——纯等宽编辑面，固定 spellCheck={false} 与 wrap="off"（关闭软换行）。',
  "demo.docsA.ceInhTabKey":
    "CodeEditor 未绑定把 Tab 转为插入空格的自定义处理——按 Tab 遵循浏览器默认行为移动焦点（不同于重型 IDE 编辑器）。",
  "demo.docsA.ceBehScrollSync":
    "行号同步滚动不触发 React 重渲染：textarea onScroll 直接写内部行号容器 style.transform 为 translateY(-scrollTop)，外层行号槽以 overflow-hidden 裁剪。",
  "demo.docsA.ceBehGutterBox":
    "行号外槽样式为 w-11、不可选中、overflow-hidden、右侧分隔线、右对齐等宽 text-xs leading-6，内层 px-2 py-3——leading-6 与 textarea 行高一致保证逐行对齐。",
  "demo.docsA.ceMatSummary":
    "使用随主题档位变化的代码底色令牌（bg-code-bg 与 text-code-fg）与细描边——扁平内嵌代码容器。",
  "demo.docsA.ceMatChip":
    "顶部可选标签栏的语言徽章片段：rounded bg-surface-2 px-1.5 py-0.5 font-mono text-xs text-ink-2。",
  "demo.docsA.ceMatNote": "CODE_CHIP 是 CodeEditor.tsx 唯一引入的片段；输入区与行号字体使用内联 font-mono 工具类。",
  "demo.docsA.ceRelSearch": "需要富文本序列化或单行提交语义时改用基于 TipTap 的 SearchBox。",
  "demo.docsA.ceRelTextarea": "普通表单多行文本（非等宽代码场景）请用 Textarea。",
  "demo.docsA.ceRelCodeCard": "只读语法高亮输出请用 CodeCard（经 markdown 代码块岛屿展示）。",
  "demo.docsA.ceExControlledGutterTitle": "受控缓冲区配行号槽",
  "demo.docsA.ceExControlledGutterWhy":
    "受控 value/onChange 搭配 lineNumbers 与 lang 标签——键入实时更新缓冲文本与外部行数读数。",
  "demo.docsA.ceExSqlUncontrolledTitle": "非受控 SQL 输入缓冲",
  "demo.docsA.ceExSqlUncontrolledWhy":
    '省略 value 传 defaultValue 即为非受控模式，lang="sql" 与 minHeight 自定义行高由组件应用到内联样式。',
  "demo.docsA.isWhen":
    "用于在固定预设图片瓦片与上传本地文件瓦片之间选择封面或头像——回调返回所选图片 URL（或本地文件生成的 object URL），并支持一键清空为 null。不需要预设瓦片的纯文件上传表单请用 Upload。",
  "demo.docsA.isVarOptions":
    "固定图片 URL 字符串数组，渲染为 64px（size-16）的 radio 瓦片并内嵌 <Image> 缩略图；其后始终跟随上传瓦片。",
  "demo.docsA.isVarUpload":
    '虚线上传按钮触发隐藏的 <input type="file" accept="image/*">——选中的文件经 URL.createObjectURL(file) 生成地址传给 onValueChange。',
  "demo.docsA.isVarClear": "仅当当前值非空时出现——点击调用 pick(null)，回调参数是 null（不是 undefined）。",
  "demo.docsA.isPropLabel":
    '根节点 role=radiogroup 的 aria-label，同时用作上传按钮的 aria-label 与 title（label ?? t("imageselect.upload")）。',
  "demo.docsA.isPropValue":
    "受控所选图片地址（current = value ?? inner）。受控时 pick() 不改内部 inner——宿主必须在 onValueChange 中回写 value。",
  "demo.docsA.isPropDefaultValue": "非受控初始选中地址（内部 inner 以 useState(defaultValue) 初始化）。",
  "demo.docsA.isPropOnValueChange":
    "选中瓦片或上传文件时回调字符串 src，清空时回调 null——类型为 string | null，处理函数需兼容 null。",
  "demo.docsA.isPropOptions":
    "按顺序排列的预设图片地址。URL 应唯一（内部以 src 作 key）。省略或传空数组即为“仅上传”模式（上传瓦片仍显示）。",
  "demo.docsA.isPropDisabled": "同时禁用选项按钮、上传按钮、文件 input 与清除 IconButton，且 pick() 直接提前返回。",
  "demo.docsA.isPropClassName": '通过 cn("flex flex-wrap items-center gap-2", className) 合并到外层 radiogroup 容器。',
  "demo.docsA.isInhImageAtom":
    '选项瓦片在 bare Button 内渲染包内 <Image alt="" fade={false}> 原子——预设图加载失败时在瓦片内优雅回退，不破坏网格几何。',
  "demo.docsA.isInhFileInput":
    '隐藏文件 input 带 sr-only 与 tabIndex={-1}，读取 files[0] 后把 value 重置为 ""——连续选择同一个文件两次也会触发 onChange；上传按钮通过 fileRef.click() 打开文件选择器。',
  "demo.docsA.isBehRadioKeys":
    "方向键按选项数取模循环（ArrowRight/Down 前进 1，ArrowLeft/Up 后退 1 并处理负数取模），Home 跳到首项、End 跳到末项——移动时同时调用 pick(src) 选中并聚焦对应 radio 按钮（漫游 tabIndex）。",
  "demo.docsA.isBehObjectUrls":
    "Object URL 生命周期提醒：组件用 URL.createObjectURL(file) 创建 blob 地址但自身不调用 revokeObjectURL——频繁上传大图的长驻应用请在宿主侧妥善回收 object URL。",
  "demo.docsA.isRelUpload": "不带预设图片瓦片、面向通用文件上传的上传控件。",
  "demo.docsA.isRelInput": "用户手动粘贴图片链接时可搭配普通 URL 输入框。",
  "demo.docsA.isRelImage": "预设瓦片内部负责缩略图与失败回退的 Image 原子组件。",
  "demo.docsA.isExPresetMarksTitle": "受控预设封面选择",
  "demo.docsA.isExPresetMarksWhy":
    "本地预设 SVG 地址配合受控 value 与 onValueChange；选中瓦片显示琥珀描边光环，方向键支持漫游选择。",
  "demo.docsA.isExDefaultClearTitle": "非受控默认值与清空回调",
  "demo.docsA.isExDefaultClearWhy": "只传 defaultValue 为非受控预选；清除按钮移除选择并以 null 回调 onValueChange。",
  "demo.docsA.bgWhen":
    "用于把相关按钮在视觉上组合成一条融合胶囊或组合条（工具栏图标组、分段式动作组、裸按钮组）。ButtonGroup 只是纯视觉容器：选中态、点击状态完全由子级 Button/IconButton 的 props 决定。旧名 ActionIconGroup 已退役。",
  "demo.docsA.bgVarJoined":
    "默认解析变体：在 GROUP_SHELL 上把子元素融合成一条——清除子级边框、阴影与侧边圆角，只保留首尾外侧大圆角（最适合药丸形 Button）。",
  "demo.docsA.bgVarDivided":
    "GROUP_SHELL 描边胶囊配 divide-x 分隔线与子级横向微调内边距——保留内部 IconButton 的圆形外观（适合纯图标按钮组）。",
  "demo.docsA.bgVarBare": "纯 inline-flex items-center gap-2 行容器，不带 GROUP_SHELL 外框——只做按钮间距分组的裸行。",
  "demo.docsA.bgVarLegacy":
    '旧布尔参数 joined 将 joined === false 映射为 "bare"、其余映射为 "joined"——只要传了 variant 就以 variant 为准。',
  "demo.docsA.bgPropChildren":
    "按变体排布的子按钮（Button 或 IconButton 原子组件）。ButtonGroup 不通过 cloneElement 注入属性——子元素保留自己的 props 与类。",
  "demo.docsA.bgPropVariant":
    '视觉变体——按 variant ?? (joined === false ? "bare" : "joined") 解析，因此省略 variant 时实际生效值为 "joined"。',
  "demo.docsA.bgPropJoined": "历史布尔别名——新代码请直接用 variant 指定三档外观。",
  "demo.docsA.bgPropClassName": "合并到对应变体的容器 div 上（同时保留该变体的 GROUP_SHELL 或裸 flex 类）。",
  "demo.docsA.bgInhNoRole":
    '渲染普通 <div>（不添加 role="group"，也不做漫游 tabindex）——各子按钮保留原生 button 语义与独立 Tab 停靠位。',
  "demo.docsA.bgInhChildSelectors":
    "joined 变体用任意选择器覆盖直接子元素：[&>*]:rounded-none、border-0、shadow-none，并给首尾子元素加 rounded-s-full / rounded-e-full——若子级外包了额外 div，选择器会作用在那个 div 而非内部按钮上。",
  "demo.docsA.bgBehResolutionOrder":
    '精确优先级代码为 variant ?? (joined === false ? "bare" : "joined")——即使同时传 joined={false}，只要显式传了 variant 就严格按 variant 渲染。',
  "demo.docsA.bgBehDivRule":
    "divided 分支的分隔线来自 GROUP_SHELL 外层上的 Tailwind divide 工具类；由于该分支不加 [&>*]:rounded-none，内部 IconButton 保持原生圆形。",
  "demo.docsA.bgMatSummary":
    "joined 与 divided 基于 GROUP_SHELL（rounded-full 描边 bg-surface 胶囊、带 p-0.5 与 shadow-card）；bare 完全不用外壳。",
  "demo.docsA.bgMatShell": "外壳片段：rounded-full border border-line bg-surface p-0.5 shadow-card。",
  "demo.docsA.bgMatNote":
    "GROUP_SHELL 由 ButtonGroup.tsx 从 styles/fragments.ts 导入；bare 变体仅用内联 flex 与 gap-2 工具类。",
  "demo.docsA.bgRelButton": "放进 joined 或 bare 组合条中的药丸按钮。",
  "demo.docsA.bgRelIconBtn": '圆形纯图标按钮——搭配 variant="divided" 可保持圆形不被压扁。',
  "demo.docsA.bgRelSegmented":
    "当按钮组表达互斥的选中值（需要 role=radiogroup 与 aria-checked 语义）时改用 Segmented。",
  "demo.docsA.bgExToolbarIconsTitle": "divided 图标工具栏组",
  "demo.docsA.bgExToolbarIconsWhy":
    'variant="divided" 在一个 GROUP_SHELL 内排列三个圆形 IconButton 并以细线分隔——每个 IconButton 都需 label 无障碍名。',
  "demo.docsA.bgExJoinedPillsTitle": "joined 融合动作胶囊",
  "demo.docsA.bgExJoinedPillsWhy": "省略 variant 默认解析为 joined 并压平子按钮侧边圆角——当前激活项由宿主状态类高亮。",
  "demo.docsA.carWhen":
    "用于整宽横向吸附滑动的轮播内容（精选卡片、图集、引导页块）——原生横向滚动吸附加可选悬浮前后箭头。建议保持适量页数，并让单页内容适配整宽格子。",
  "demo.docsA.carVarSlides":
    "ReactNode 幻灯片数组——每一页都被包进强制 w-full shrink-0 snap-center 的格子中（每个视口格子放一页）。",
  "demo.docsA.carVarArrows":
    '悬浮的前后翻页 IconButton（size="sm"，size-8 圆盘，bg-surface 描边带 shadow-pop）位于首尾两侧垂直居中处。',
  "demo.docsA.carVarNoArrows":
    "当 noArrows 为真值或 slides.length < 2 时完全不渲染箭头——只有 1 页的轮播也不会画一对禁用箭头。",
  "demo.docsA.carPropSlides":
    "按顺序渲染的幻灯片节点数组（内部以 key={i} 包裹）；数组长度决定末页时下一页按钮的禁用状态。",
  "demo.docsA.carPropLabel": '外层 role="region" aria-roledescription="carousel" 的无障碍名称——请描述轮播内容主题。',
  "demo.docsA.carPropNoArrows": "纯滑动/滚动模式：隐藏翻页箭头，但保留滚动吸附与当前页码计算。",
  "demo.docsA.carPropClassName": "通过 cn() 合并到外层 relative 的轮播 region 容器。",
  "demo.docsA.carInhRoles":
    "无障碍结构：外层 div 为 role=region、aria-roledescription=carousel；每页包裹 div 带 aria-roledescription=slide 与 aria-label 为 序号 / 总数。",
  "demo.docsA.carInhIconsRtl":
    '箭头图标为 ChevronLeft / ChevronRight 并带 rtl:-scale-x-100 在从右向左语言下镜像翻转；按钮 label 取包内国际化 t("carousel.prev") 与 t("carousel.next")。',
  "demo.docsA.carBehNearest":
    "当前页码跟随真实滚动位置：onScroll 调用 nearestIndex 测量各子格子中心到滚动容器中心的距离取最小值，并仅在变化时更新 state（避免无效重渲染）。",
  "demo.docsA.carBehGoToInstant":
    '点击箭头调用 goTo(index ± 1)：先把目标页码收敛到 0..slides.length-1 并立即 setIndex，再用 el.scrollTo 以 behavior: "instant" 滚动——跳转是即时的而非平滑动画。到达首尾时对应按钮带原生 disabled 与 opacity-30。',
  "demo.docsA.carBehCellBox":
    "滚动容器强制直接子项具备整宽不收缩、snap-center 居中、最小高 min-h-24 与 flex 居中，自身带 snap-x snap-mandatory、gap-4、pb-1 并隐藏滚动条。",
  "demo.docsA.carMatSummary": "滚动轨道本身不加卡片外框——幻灯片自带内容外观，仅悬浮翻页圆盘浮在画面之上。",
  "demo.docsA.carMatScroll": "滚动条隐藏片段（[scrollbar-width:none] 及 webkit 伪元素隐藏）应用于横向滚动容器。",
  "demo.docsA.carMatArrows":
    "箭头 IconButton 用 bg-surface、border-line、text-ink-2 与 shadow-pop（悬停 bg-surface-2）——纸面圆盘而非玻璃或深色圆盘。",
  "demo.docsA.carMatNote":
    "SCROLLBAR_NONE 由 Carousel.tsx 从 styles/fragments.ts 导入；翻页圆盘样式为 IconButton 上的内联工具类。",
  "demo.docsA.carRelLightbox": "当轮播中的图片缩略图需要打开全屏大图查看器时配合 Lightbox。",
  "demo.docsA.carRelStat": "适合作为单页幻灯片内容的指标卡片块。",
  "demo.docsA.carRelTabs": "需要在带文字标签的面板间直接跳转而非滑动翻页时改用 Tabs。",
  "demo.docsA.carExKpiSlidesTitle": "三页整宽吸附轮播配箭头",
  "demo.docsA.carExKpiSlidesWhy":
    "前后悬浮箭头在首尾边界自动收敛：到达最后一页后下一页按钮禁用，离开首页后上一页按钮启用。",
  "demo.docsA.carExNoArrowsTitle": "纯滑动模式（noArrows）",
  "demo.docsA.carExNoArrowsWhy": "noArrows 去掉两个箭头按钮，但完整保留滚动吸附以及 region/slide 无障碍标签。",
  "demo.docsA.svcWhen":
    "用于按服务 key（如 github、telegram、cloudflare）渲染小型品牌/服务图标（集成列表、服务商标识、引擎来源），不必在业务侧手动引入品牌图标包。未注册的 key 自动回退为通用盒子图标。",
  "demo.docsA.svcVarKnown":
    "内置注册表 SERVICES 共 14 个键：auth0、authelia、authentik、cloudflare、discord、gitea、github、google-chat、line、nextauth、qq、telegram、wechat、weibo，使用 simple-icons 品牌图形。",
  "demo.docsA.svcVarCase":
    '查找走 SERVICES[service.toLowerCase()]——"GitHub" 与 "github" 命中同一图标，aria-label 保留传入原始字符串。',
  "demo.docsA.svcVarUnknown":
    "未注册的 key（如 slack 或自定义服务名）渲染 Lucide Box 图标（带 aria-label={service} 与 text-ink-3），绝不报错或空白。",
  "demo.docsA.svcPropService": "服务注册表 key（查找时转小写）。已知键映射品牌 SVG，其他值渲染通用 Box 回退。",
  "demo.docsA.svcPropSize":
    "像素尺寸：已知品牌图标通过 style={{ width: size, height: size }} 设定；回退 Lucide Box 接收 size={size} 属性。",
  "demo.docsA.svcPropClassName": "已知图标合并在外层 span 上；未知回退时合并到 Box svg 元素本身的类名中。",
  "demo.docsA.svcInhSimpleIcons":
    "品牌图形来自包内部引用的第三方 simple-icons 图标包——使用 ServiceIcon 时业务侧无需直接依赖或导入该图标包。",
  "demo.docsA.svcInhBoxRole":
    '两种分支的无障碍结构略有不同：已知图标外层包 <span role="img" aria-label={service}>；回退分支直接在 <Box aria-label={service}> svg 上给 aria-label。',
  "demo.docsA.svcInhLobeNames":
    "注册表 key 沿用存在 simple-icons 图标的服务命名集合（源码注释说明部分上游缺失品牌如 slack/zitadel 会回退到通用 Box 图标）。",
  "demo.docsA.svcBehShrinkZero":
    "两个分支都带 shrink-0——flex 行内文字再长也不会把方形图标压扁，相邻服务名文字可用 truncate 截断。",
  "demo.docsA.svcRelFavicon": "需要按网站域名渲染任意站点图标而非固定服务品牌时用 Favicon。",
  "demo.docsA.svcRelBadge": "在集成服务列表行中把服务图标与状态 Badge 搭配使用。",
  "demo.docsA.svcRelList": "ServiceIcon 非常适合放在 List 行数据的 leading 前置插槽中。",
  "demo.docsA.svcExKnownBrandsTitle": "已注册的服务品牌图标",
  "demo.docsA.svcExKnownBrandsWhy": '四个已注册服务键渲染 role="img" 的品牌容器，并通过 size={20} 指定像素尺寸。',
  "demo.docsA.svcExBoxFallbackTitle": "未注册服务名回退为盒子图标",
  "demo.docsA.svcExBoxFallbackWhy":
    "自定义内部名称或不在 SERVICES 表中的 slack 键会安全回退为 Lucide Box 图标而不是空白。",
  "demo.docsA.chbitsWhen":
    "本页并列展示两个对话小件：@hezhijie0327/zjdesign/chat 的 ChatHeader 与 LoadingDots。ChatHeader 用作会话面板顶栏（标题、模型/上下文副标题、状态与操作区）；LoadingDots 用作等待回复期间的行内加载指示器（仅在等待时挂载）。",
  "demo.docsA.chbitsVarLead":
    "前置插槽按 avatar ?? icon 渲染——传了 avatar 优先显示头像，否则显示 icon；组件不在插槽外再包额外 span。",
  "demo.docsA.chbitsVarSub":
    "副标题行在 subtitle 或 status 任一非空时渲染：subtitle 可截断，status 带 shrink-0 防挤压（位于 text-xs text-ink-3 行内 subtitle 之后）。",
  "demo.docsA.chbitsVarActions":
    "actions 与 trailing 共用同一个右侧 flex 簇（shrink-0 防压缩、gap-1）——仅当任一非空时渲染该簇，顺序为 actions 在前、trailing 在后。",
  "demo.docsA.chbitsVarDots":
    "LoadingDots 在 role=status 容器内渲染三个错拍圆点——组件自身不判断加载状态，需由宿主在 busy 时条件挂载。",
  "demo.docsA.chbitsPropTitle":
    "会话标题渲染为带 truncate 的 <h2>（CARD_TITLE_SM 样式）——固定 h2 层级并单行截断。纯操作栏场景可省略。",
  "demo.docsA.chbitsPropSubtitle":
    "第二行弱色副标题（模型名、上下文大小等），放在与 status 同一 flex 行中并包裹 truncate 文本节点。",
  "demo.docsA.chbitsPropStatus": "位于副标题之后的实时状态文本（如“在线”“生成中”）——带 shrink-0 不易被长副标题挤没。",
  "demo.docsA.chbitsPropAvatar": "前置头像节点——优先级高于 icon 插槽（avatar ?? icon）。头像尺寸由节点自身属性决定。",
  "demo.docsA.chbitsPropIcon": "前置图标插槽——仅在未传 avatar 时使用；如需琥珀柔光圆底请自行在节点上包一层圆形容器类。",
  "demo.docsA.chbitsPropActions": "尾部主操作区（关闭、菜单等 IconButton），在右侧 gap-1 簇内排在最前。",
  "demo.docsA.chbitsPropTrailing": "额外的尾部插槽，排在同一右侧 flex 簇内 actions 之后。",
  "demo.docsA.chbitsPropClassName": '通过 cn(PANEL_HEADER, "bg-bg py-3", className) 合并到 <header> 根元素上。',
  "demo.docsA.chbitsInhHeaderTag":
    "ChatHeader 渲染语义化 <header> 元素——放在不同容器内可能形成 banner 地标，同页多个并列使用时注意 landmark 数量。",
  "demo.docsA.chbitsInhLoadingDots":
    'LoadingDots（从主入口或 ./chat 均可导入）渲染 role="status" 且带 aria-label 的 span，内部三个圆点全部 aria-hidden——读屏只朗读一次加载状态标签。',
  "demo.docsA.chbitsBehDelays":
    'LoadingDots 的三个圆点使用固定 DELAYS = ["0ms", "150ms", "300ms"] 内联 animationDelay 与 size-1.5 animate-typing 类——波浪延迟固定，动画受全局减少动态 CSS 规则控制。',
  "demo.docsA.chbitsBehLoadingLabel":
    "当默认加载文案不够具体时，给 LoadingDots 传自定义 label（如“正在检索资料”）——会直接更新 role=status 元素的 aria-label。",
  "demo.docsA.chbitsBehTruncate":
    "ChatHeader 中间文字列（min-w-0 flex-1）中标题与副标题均可截断，status 为 shrink-0 防挤压——保证窄屏下右侧操作按钮始终可见。",
  "demo.docsA.chbitsMatSummary":
    "ChatHeader 头部栏位于不透明纸面 bg-bg 上并带 PANEL_HEADER 底部细线——消息列表上方的扁平栏，不用浮动玻璃。",
  "demo.docsA.chbitsMatHeader": "面板头部行片段（flex 对齐、内边距与底部描边线），组件再叠加 bg-bg py-3。",
  "demo.docsA.chbitsMatTitle": "标题排版片段（衬线、base 字号、半粗体、编辑感字距）叠加单行截断。",
  "demo.docsA.chbitsMatNote":
    "两个片段均由 ChatHeader.tsx 从 styles/fragments.ts 导入。LoadingDots 使用 animate-typing 令牌动画（全局减少动态门控）。",
  "demo.docsA.chbitsRelKit": "组合会话头部、消息列表与输入框区域的完整 ChatBot Kit 会话套件。",
  "demo.docsA.chbitsRelParts": "包含 SendButton、ComposerShell 与 Bubble 部件的对话组件页。",
  "demo.docsA.chbitsRelIconBtn": "放在 ChatHeader 的 actions 插槽中的 IconButton 图标按钮。",
  "demo.docsA.chbitsRelSpinner": "比三点 LoadingDots 更醒目的加载态可改用 Spinner 或 Skeleton。",
  "demo.docsA.chbitsExSessionBarTitle": "带完整插槽的会话头部栏",
  "demo.docsA.chbitsExSessionBarWhy":
    "通过 icon、title、subtitle、status、actions 与 trailing 展示各插槽优先级与单行截断行为。",
  "demo.docsA.chbitsExThinkingLineTitle": "LoadingDots 状态指示器",
  "demo.docsA.chbitsExThinkingLineWhy":
    "自定义 label 为 role=status 提供明确读屏标签，内部三个圆点以 0/150/300ms 延迟做波浪动画。",
  "demo.docsA.mobWhen":
    '手机底部导航使用 TabBar（非 TabBar 的安全区外框场景用 SafeArea）。TabBar 适合手机端常驻的 3–5 个一级目的地底栏——图标在上文字在下，带页面导航语义。组件内部已经包了底部安全区，不要再外层重复包一层 SafeArea edges="bottom"。',
  "demo.docsA.mobVarActive":
    '受控选中标签：item.key === activeKey 的项带 aria-current="page" 与 text-accent 琥珀字色；点击标签回调 onPick(item.key)。',
  "demo.docsA.mobVarLabel":
    'nav 导航地标的 aria-label——默认取包内国际化 t("nav.mobileNav")，便于读屏区分页面内多个导航区。',
  "demo.docsA.mobVarSafe":
    'SafeArea 的 edges（默认 "both"）：edges !== "bottom" 时加 pt-safe，edges !== "top" 时加 pb-safe——"top" 仅顶部内边距，"bottom" 仅底部，"both" 两者都有。',
  "demo.docsA.mobPropItems":
    "标签项数组：每项含唯一 key（React key 并与 activeKey 比对）、label 与可选 icon（图标外层 span 通过 [&>svg]:size-5 强制子 svg 为 20px）。",
  "demo.docsA.mobPropActiveKey": "当前激活标签的 key——与 item.key 比较得出 aria-current 与强调色。",
  "demo.docsA.mobPropOnPick": "点击某个标签 Button 时以 item.key 回调——TabBar 自身不改 activeKey，需宿主回写状态。",
  "demo.docsA.mobPropLabel": '<nav> 的 aria-label（解析为 label ?? t("nav.mobileNav")）。',
  "demo.docsA.mobPropClassName": '在 cn(GLASS, "border-x-0 border-b-0 border-t") 之后合并到 <nav> 元素上。',
  "demo.docsA.mobInhTabBarSafe":
    'TabBar 内部已经把标签行包在 <SafeArea edges="bottom"> 中（自动获得 pb-safe）。独立使用 TabBar 直接放即可；外层 SafeArea 只用于不是 TabBar 的自定义底栏。',
  "demo.docsA.mobInhButtonCells":
    '每个标签格是 Button variant="bare"，应用 TAB_BAR_ITEM 配方（min-h-14 flex-1 纵向居中、gap-0.5、text-control）——56px 触控友好的标签格高度。',
  "demo.docsA.mobInhSafePlain":
    "SafeArea 本身只是一个普通 div 包装器（children + pt-safe / pb-safe 类 + className 经 cn 合并）——不自带导航角色，高度等于子元素高度加安全区 padding。",
  "demo.docsA.mobBehPress":
    "标签格组合 PRESS 片段（按压时 active:scale-[0.975] 微缩放），激活态文字为 text-accent、未激活为 text-ink-3 悬停转 text-ink——状态体现在文字色而非整块底色。",
  "demo.docsA.mobBehIconBox":
    '图标外层固定为 <span className="[&>svg]:size-5">——即使直接传不带 size 的 <Home /> 图标也会被强制缩放到 20px。',
  "demo.docsA.mobMatSummary":
    "底部栏采用玻璃材质外壳（GLASS）加顶部细描边与圆形按压单元格——内容上方的底部浮动外壳玻璃。",
  "demo.docsA.mobMatGlass": "nav 上的 GLASS 玻璃片段，覆盖 border-x-0 border-b-0 border-t 只保留顶部细线。",
  "demo.docsA.mobMatPress": "每个标签 Button 上的 PRESS 按压动效（active:scale-[0.975]）。",
  "demo.docsA.mobMatNote":
    "GLASS 与 PRESS 由 TabBar.tsx 从 styles/fragments.ts 导入；SafeArea 的 pt-safe/pb-safe 读取 env(safe-area-inset-*) 环境变量。",
  "demo.docsA.mobRelBtt": "BackToTop 悬浮跳转圆盘与底部 TabBar 共享屏幕底部空间，布局时注意避让。",
  "demo.docsA.mobRelTabs": "Tabs 用于页面内部切换面板，而 TabBar 用于底部应用级目的地切换。",
  "demo.docsA.mobRelDrawer": "抽屉与浮层弹窗覆盖在常驻底部导航栏之上时使用 Drawer。",
  "demo.docsA.mobExBottomTabsTitle": "受控底部标签栏",
  "demo.docsA.mobExBottomTabsWhy":
    "在模拟手机框内单独使用 TabBar（不重复外包安全区），点击后更新 aria-current 与琥珀文字色。",
  "demo.docsA.mobExSafeEdgesTitle": "SafeArea 顶部与底部内边距对照",
  "demo.docsA.mobExSafeEdgesWhy":
    'edges="top" 只给自定义头部加 pt-safe，而 edges="bottom" 只加 pb-safe，避免两侧内边距误加。',
  "demo.docsA.conWhen":
    'ConsoleShell 是后台/控制台页面的主体框架——左侧吸顶侧栏（lg 及以上显示）加自适应内容列。本页同时展示它与 Tabs、plain 形态 SectionHeading、LabelWithKey、ProgressBar 和 PageSkeleton 的组合。当放在 AppShell 自带的 <main> 内部时，务必传 as="div" 避免嵌套 main 地标。',
  "demo.docsA.conVarAsDiv":
    "推荐在 AppShell 内使用（AppShell 已渲染 <main>）：内容容器渲染为普通 <div>，保证整个页面只有一个 <main> 主地标。",
  "demo.docsA.conVarAsMain":
    '默认 as="main"：当 ConsoleShell 自身就是页面主内容区时渲染 <main>（不要再与其他 <main> 并存）。',
  "demo.docsA.conVarFold":
    "左侧 aside 在 lg 以下隐藏（hidden w-56 lg:block）——ConsoleShell 不内置移动端抽屉或底栏，移动端导航需由宿主另行提供。",
  "demo.docsA.conPropNav":
    "桌面侧栏中渲染的 SideNav 导航项——每项含 id、label，以及可选 icon、trailing、href、disabled 与 onClick。",
  "demo.docsA.conPropActiveId": "透传给 SideNav 的当前激活项 id——命中项获得 bg-surface-2 暖底与 text-accent 字色。",
  "demo.docsA.conPropChildren": "渲染在侧栏旁 min-w-0 flex-1 内容列中的页面主体内容。",
  "demo.docsA.conPropClassName": '通过 cn(FRAME, "flex gap-8 py-8", className) 合并到外层框架容器。',
  "demo.docsA.conPropAs": '内容区元素标签（默认 "main"）——在 AppShell 的 <main> 内使用时按契约传 "div"。',
  "demo.docsA.conPropLabel":
    '传给侧栏 <nav> 的无障碍标签（默认 t("nav.mobileNav")）——建议传入如“控制台分区”的具体标签以区分顶部导航。',
  "demo.docsA.conInhSideNav":
    '侧栏渲染 <SideNav>：带 href 的项渲染为链接（aria-current="page"），不带 href 的项渲染为 bare Button 行（激活时 aria-current="true"，点击执行 item.onClick）。',
  "demo.docsA.conInhPageSkeleton":
    '本页配套的 PageSkeleton 仅接受 className，渲染固定骨架结构（外层带 aria-busy="true"：眉题/标题骨架、4 个指标格子与 h-64 面板骨架）——几何尺寸与加载后的指标+面板布局对齐，用于零跳动骨架切换。',
  "demo.docsA.conInhLabelKey":
    "配套 LabelWithKey 接收 { label, keys, className? }——左侧为标签文字，右侧用 Kbd 渲染按键并以 aria-hidden 的 “+” 连接（重复键名自动按计数去重 key）。",
  "demo.docsA.conBehFrameMeasure":
    "外层容器使用 FRAME 片段（mx-auto w-full max-w-[var(--frame-measure)] px-4）加 flex gap-8 py-8——自身按框架宽度令牌居中限宽，不会无界拉伸。",
  "demo.docsA.conBehStickyRail":
    "桌面 aside 为 sticky top-8、w-56 不收缩——内容列较长时侧栏吸附在距视口顶部 32px 处（注意祖先不要有破坏 sticky 的 overflow-hidden）。",
  "demo.docsA.conMatSummary":
    "ConsoleShell 本身只提供 FRAME 布局几何——内部纸面表面来自 CARD_FLAT 面板与骨架卡，不另起一套深色后台主题。",
  "demo.docsA.conMatFrame": "共享页面限宽容器片段：mx-auto w-full max-w-[var(--frame-measure)] px-4。",
  "demo.docsA.conMatFlat": "PageSkeleton 底部面板使用 CARD_FLAT 扁平描边纸面与 h-64 占位区域。",
  "demo.docsA.conMatNote":
    "FRAME 由 ConsoleShell.tsx 从 styles/fragments.ts 导入；CARD_FLAT 属于 PageSkeleton.tsx（在上方条目中作配套说明）。",
  "demo.docsA.conRelChassis": 'AppShell 底盘提供外层 main 地标与页头页脚，ConsoleShell 嵌在其中（此时传 as="div"）。',
  "demo.docsA.conRelPageFrame": "阅读/文档页面的 PageFrame 正文限宽与侧栏布局替代方案。",
  "demo.docsA.conRelSideNav": "ConsoleShell 桌面侧栏内部渲染的 SideNav 导航轨组件。",
  "demo.docsA.conRelSkeleton": "PageSkeleton 骨架占位内部使用的 Skeleton 原子组件。",
  "demo.docsA.conExNavFrameTitle": "带实时侧栏选中的控制台外壳",
  "demo.docsA.conExNavFrameWhy":
    'as="div" 避免嵌套 <main>；无 href 的 SideNav 项渲染为按钮，点击更新 activeId——侧栏在 lg 以上显示、窄屏折叠。',
  "demo.docsA.sparkWhen":
    '用于指标旁的紧凑趋势上下文（折线、柔和面积或微型柱条），基于固定 100×100 viewBox 绘制。它是无坐标轴/刻度/提示框的微型趋势符号，不是完整图表。旧名 AreaChart 与 DataBars 已归并为 Sparkline 的 variant="area" 与 variant="bars"。',
  "demo.docsA.sparkVarLine":
    '默认：单条折线 <polyline fill="none" stroke="var(--chart-gold)" strokeWidth={3}>，圆角端点与接头，非缩放描边。',
  "demo.docsA.sparkVarArea":
    '柔和面积：在折线下方加闭合到底部的 <polygon fill="var(--accent-soft)">，折线 strokeWidth 收细到 2.5。',
  "demo.docsA.sparkVarBars":
    '微型柱条：每个值一根 <rect fill="var(--accent-strong)">，均分槽宽为 100/n，柱宽取槽宽 62% 与 0.6 的较大值，柱高按满幅比例计算。',
  "demo.docsA.sparkVarClass":
    "svg 默认类为 h-12 w-full（高 48px、满容器宽）；可用 className（如 h-24）覆盖高度——cn() 会正确合并替换 h-12。",
  "demo.docsA.sparkPropData":
    "数值序列，x 位置按 100 / max(长度-1, 1) 等距分布。折线/面积的取值域 min = min(数据最小值, 0)、max = max(数据最大值, 1)——非负序列基线固定在 0 刻度（40→46 的小幅波动在 0 基线下高度差很小）。",
  "demo.docsA.sparkPropLabel": '写入 <svg role="img"> 的 aria-label——描述趋势含义（如“周查询量趋势”）。',
  "demo.docsA.sparkPropVariant": "图形变体：line（默认折线）、area（面积填充）或 bars（柱条）。",
  "demo.docsA.sparkPropClassName": '通过 cn("h-12 w-full", className) 合并到 <svg>——可覆盖高度工具类。',
  "demo.docsA.sparkInhScaleBox":
    'viewBox="0 0 100 100" 配合 preserveAspectRatio="none" 把图形拉伸填满外部 CSS 盒子；折线/面积 y 坐标带上下各 5% 留白（落在 y = 5..95 区间）。',
  "demo.docsA.sparkInhSpanGuard":
    "当所有数值相等导致取值跨度为 0 时，span = max - min || 1 兜底避免除零 NaN——画成水平直线；柱高比例限制在 0..1 之间。",
  "demo.docsA.sparkBehStrokeVars":
    "令牌驱动配色：折线描边用 CSS 变量 var(--chart-gold)，面积填充用 var(--accent-soft)，柱条填充用 var(--accent-strong)——在 light/dark/black 三档主题下自动换色，无需 JS 读取主题状态。",
  "demo.docsA.sparkBehBarsGeom":
    "柱条几何：槽宽 100/n，柱宽取槽宽 62% 与 0.6 较大值并在槽内居中；柱高按 0..100 满幅计算且从 y=100 底部向上绘制（柱高不带 5% 内缩）。",
  "demo.docsA.sparkBehVectorStroke":
    '折线设置 vectorEffect="non-scaling-stroke"——即使 0..100 viewBox 被非均匀拉伸进宽扁盒子，描边在屏幕上依然保持 3px（area 为 2.5px）不随宽度变粗。',
  "demo.docsA.sparkRelStatCard": "当 trend 多于 1 个点时 StatCard 自动嵌入 Sparkline 作为底部趋势条。",
  "demo.docsA.sparkRelRange": "需要绝对定位覆盖在容器里并自定义线条/面积类名时可对比 RangeLine。",
  "demo.docsA.sparkRelBarList": "按类目横向比较权重的大标签进度条列表，适合替代纯数值柱条。",
  "demo.docsA.sparkRelDonut": "部分占整体份额展示用环形图，趋势走向用 Sparkline。",
  "demo.docsA.sparkExVariantTrioTitle": "折线、面积与柱条三种变体",
  "demo.docsA.sparkExVariantTrioWhy": "同一组数据并排渲染三种变体，直观对比折线/面积的 0 基线与柱条满幅比例。",
  "demo.docsA.sparkExCustomHeightTitle": "用 className 覆盖图表高度",
  "demo.docsA.sparkExCustomHeightWhy":
    'className="h-24" 通过 cn() 干净覆盖默认 h-12，同时保留满宽和 role=img 无障碍标签。',
  "demo.docsA.areaWhen":
    'ZJDesign 中的面积趋势图就是 Sparkline 传 variant="area"——早期独立 AreaChart 组件名已退役并归并进 Sparkline（line | area | bars）。希望趋势线下方带柔和琥珀面积底时选用 variant="area"；多线对比叠加时选 variant="line"。',
  "demo.docsA.areaVarArea":
    "面积几何：多边形顶点为底部左角 0,100 加折线点集加右下角 100,100，填充 var(--accent-soft)；上方折线用 var(--chart-gold)，strokeWidth 为 2.5。",
  "demo.docsA.areaVarLine":
    "同一投影但不画多边形，折线稍粗为 3px——在同一个 Sparkline 组件上切换 variant 即可，无需单独组件。",
  "demo.docsA.areaVarScale":
    "折线与面积共用 0 下界取值域——面积多边形闭合到 y=100 底部（对应数值 0 基线），不会悬空闭合。",
  "demo.docsA.areaPropData": "数值序列——映射到 0..100 的 x 坐标，并在 min..max 取值域内映射到 y=5..95 区间。",
  "demo.docsA.areaPropLabel": "svg role=img 的 aria-label——写明指标与时间范围。",
  "demo.docsA.areaPropVariant":
    '组件默认是 "line"——必须显式传 variant="area" 才得到面积填充（本路由演示正是这样传的）。',
  "demo.docsA.areaPropClassName": "合并到 svg 上（默认 h-12 w-full）——可覆盖高度保持满宽。",
  "demo.docsA.areaInhRetiredName":
    '不要从包入口 import AreaChart——包已不再导出该符号。请 import { Sparkline } 并传 variant="area"。',
  "demo.docsA.areaInhPreserve":
    'svg 使用 preserveAspectRatio="none" 且折线带 vectorEffect="non-scaling-stroke"——面积形状随容器宽拉伸，线宽在屏幕上保持恒定像素。',
  "demo.docsA.areaBehStrokeWidth":
    '折线 strokeWidth 精确取值为 area 时 2.5、line 时 3——面积模式线条略细让填充主体承担视觉重量；polyline 自身始终 fill="none"，填充由下层独立 polygon 绘制。',
  "demo.docsA.areaBehPaintOrder":
    "svg 内绘制顺序：polygon 在前、polyline 在后——金色描边线始终清晰画在柔和填充层的上边缘之上，不被填充遮住。",
  "demo.docsA.areaRelSparkline": "Sparkline 规范主页，并列介绍折线、面积与柱条三种变体。",
  "demo.docsA.areaRelRangeLine": "RangeLine 支持自定义 Tailwind 描边/填充类，并从序列首尾点闭合面积路径。",
  "demo.docsA.areaRelStatCard": "StatCard 的趋势条在指标数字下方嵌入 Sparkline（默认折线）。",
  "demo.docsA.areaExAreaTrendTitle": "自定义高度盒子中的面积趋势",
  "demo.docsA.areaExAreaTrendWhy":
    'variant="area" 配合 h-16 在 64px 高容器中画出 accent-soft 柔和填充与 2.5px 金色折线。',
  "demo.docsA.areaExAreaVsLineTitle": "面积与折线并排对照",
  "demo.docsA.areaExAreaVsLineWhy":
    "同一份数据并排对比面积与折线，可验证多边形有无、2.5 与 3 的线宽差异以及共用的 0 基线比例。",
  "demo.docsA.statcWhen":
    "用于仪表盘指标块——预格式化等宽主数字、带可选图标的标签、带符号的 delta 以及底部可选迷你趋势线。StatCard 只有内容没有卡片边框/底色外壳——请放在你自己的卡片或网格容器里使用。",
  "demo.docsA.scVarDelta":
    '颜色完全由符号字符决定：去前导空白后以 "-" 开头则 text-danger，其余一律 text-ok（因此 "0.0%" 或 "+0.8%" 都是绿色——正值“坏指标”也不会自动变红）。',
  "demo.docsA.scVarTrend":
    "仅当 trend 非空且长度大于 1 时才渲染底部 <Sparkline>（h-8 高度，负下边距 -mb-1）——0 或 1 个点完全不渲染 svg。",
  "demo.docsA.scVarValue":
    'value 必须是预格式化字符串（如 "11,235"、"3.4GB"），以 font-mono text-3xl font-semibold tabular-nums text-ink 展示——千分位与单位格式化由调用方完成。',
  "demo.docsA.statcPropValue":
    "字符串形式的主指标数字（请先用 toLocaleString 或固定格式转成字符串——number 类型会被 TS 拒绝）。",
  "demo.docsA.statcPropLabel":
    "指标名称，以 text-sm text-ink-2 显示在第二行（未传 trendLabel 时也作为趋势图的默认无障碍标签）。",
  "demo.docsA.statcPropIcon":
    "第二行 flex items-center gap-2 行内位于标签前的可选小图标——尺寸通过图标自身 className（如 size-4）给定。",
  "demo.docsA.statcPropDelta":
    '环比变化字符串（如 "-12.4%" 或 "+8%"）——trimStart 后以 - 开头用 text-danger，否则用 text-ok；等宽 text-xs 数字。',
  "demo.docsA.statcPropTrend":
    "底部趋势条数值数组——传给默认折线 variant 的 Sparkline（高 32px，带 -mb-1 收紧底距）。至少 2 个点才渲染。",
  "demo.docsA.statcPropTrendLabel":
    "趋势 Sparkline 的无障碍标签（默认取 label 文本）——多张卡片标签相近时可传更具区分度的描述。",
  "demo.docsA.statcPropClassName": '通过 cn("flex flex-col gap-2", className) 合并到根 div 容器。',
  "demo.docsA.scInhNoFrame":
    "StatCard 根节点只是 flex flex-col gap-2 的 div——虽名为 Card 却不画边框、背景或内边距。按布局自行在外层包卡片或网格容器。",
  "demo.docsA.scInhInnerSpark":
    'StatCard 给内部 Sparkline 固定传入 className="-mb-1 h-8"——没有单独的 trend 高度参数；需要自定义趋势高度时可在卡片外直接组合 Sparkline。',
  "demo.docsA.scBehDeltaOrder":
    "第二行 DOM 顺序为：可选图标 → label 文本 → 可选 delta 文本——三者排在同一横向 flex（gap-2）内，超长标签在小屏需注意换行。",
  "demo.docsA.scBehTrendA11y":
    "趋势 Sparkline 以 role=img 和 aria-label 渲染——它是数值指标的趋势补充，建议通过 trendLabel 给出清晰含义说明。",
  "demo.docsA.scRelSpark": "StatCard 标签行下方的趋势折线正是由 Sparkline 渲染。",
  "demo.docsA.scRelStat": "Statistic 使用衬线大数字，并提供更自由的 ReactNode 数值与 delta 插槽。",
  "demo.docsA.scRelDash": "更紧凑账户/用量面板的 StatTile dt/dd 指标瓦片。",
  "demo.docsA.statcExDashboardRowTitle": "带正负 delta 与趋势线的指标行",
  "demo.docsA.statcExDashboardRowWhy":
    "三张带图标与 delta 的指标卡——两张传 trend 的画出迷你趋势线，未传 trend 的干净省略 svg。",
  "demo.docsA.statcExDeltaSignTitle": "按符号着色的 delta 规则",
  "demo.docsA.statcExDeltaSignWhy":
    '负值 "-2.5%" 染 text-danger，而 "+0.4%" 与 "0.0%" 都是 text-ok——验证只看负号不看业务好坏的着色规则。',
  "demo.docsA.blWhen":
    "用于排行横向条形列表（Top 页面、来源域名、类目排名）——把截断标签、按比例绘制的 Meter 进度条与等宽数值读数排成整洁的 <ul>。条形长度按列表中最大非负权重归一化。",
  "demo.docsA.blVarWeight": "每行权重——条形最大值取列表中最大非负值（全部不大于 0 时兜底为 1）；0 权重行保留行和读数。",
  "demo.docsA.blVarValueLabel":
    '可选预格式化读数，覆盖默认的 item.weight.toLocaleString()（如传 "48.2k" 或 "86%" 适配紧凑列宽）。',
  "demo.docsA.blPropItems":
    '按传入顺序渲染——BarList 自身不做排序：请先按想要的排行顺序排好数组。内部 key 由 label 字符串（或 "row"）加下标组成。',
  "demo.docsA.blPropClassName": '通过 cn("space-y-2", className) 合并到外层 <ul> 上——默认行间距 space-y-2。',
  "demo.docsA.blInhMeter":
    '每个 BarRow 组合 Meter 原子组件（role="meter"，填充 bg-accent-strong，轨道 h-4 w-full）——填充通过 Meter 的 scaleX 方式绘制，不做宽度布局动画。',
  "demo.docsA.blInhMeterAria":
    "仅当 item.label 为字符串时 Meter 才拿到 ariaLabel——若传 JSX 节点作 label，Meter 的 ariaLabel 会是 undefined，需调用方自行保证标签可读。",
  "demo.docsA.blBehColumns":
    "固定标签/数值列宽：标签列 w-32（128px）不可收缩、截断、text-sm；中间进度条 min-w-0 flex-1 弹性伸缩；右侧数值列 w-12（48px）右对齐等宽弱色——窄容器优先压缩中间条形而非文字列。",
  "demo.docsA.blBehValueFallback":
    '读数取 item.valueLabel ?? item.weight.toLocaleString()——仅 null/undefined 回退默认值（空串 "" 会显示为空）。默认 toLocaleString() 按运行环境区域设置格式化千分位。',
  "demo.docsA.blRelMeter": "每条横向进度条的轨道与填充条底层使用的 Meter 组件。",
  "demo.docsA.blRelDonut": "DonutChart 用环扇与图例百分比表达份额占比，而 BarList 突出绝对权重排行。",
  "demo.docsA.blRelPie": "部分占整体饼图份额视图，适合类别少且重份额的场景。",
  "demo.docsA.blExSourceWeightsTitle": "域名访问权重排行",
  "demo.docsA.blExSourceWeightsWhy": "各项按最大权重自动归一化画出比例 Meter 条，右侧默认显示千分位格式化读数。",
  "demo.docsA.blExCustomLabelsZeroTitle": "自定义读数与 0 权重保留行",
  "demo.docsA.blExCustomLabelsZeroWhy": "valueLabel 自定义紧凑读数，权重为 0 的项依然完整渲染整行与进度条轨道。",
  "demo.docsA.donutWhen":
    "用于一眼看清部分占整体的比例分布（类目构成、存储分配、流量占比）——固定 144px 圆环配中心汇总数字与紧凑百分比图例。类目很多或需要比较趋势走向时请用条形列表或折线类图表。",
  "demo.docsA.dcVarCenter":
    "中心文字层仅在 centerValue 非空时渲染——centerLabel 位于 centerValue 下方同一容器内（只传 centerLabel 不传 centerValue 中间不会显示任何字）。",
  "demo.docsA.dcVarFilter":
    "value 不大于 0 的切片在计算角度与总和前直接剔除（d.value > 0）——0 或负值不会画出反向扇区或图例行。",
  "demo.docsA.dcVarRamp":
    "扇区颜色按 12 槽 CHART_SERIES 色板循环取色（首槽 --chart-gold，其后蓝、青、锈、梅等，按 i % 12 取模）——自动随令牌调色板换色。",
  "demo.docsA.donutPropData":
    "按绘制顺序（从 12 点方向 -90° 起顺时针）排列的 label + value 切片数组。label 为纯字符串，用于悬浮 title、图例标签与 key。",
  "demo.docsA.donutPropLabel":
    '外层圆环容器 <div role="img" aria-label={label}> 的无障碍名称——内部 <svg> 为 role="presentation"，读屏器只把它作为一个带名称的环形图形播报。',
  "demo.docsA.donutPropCenterValue":
    '圆环中心主文字（font-mono text-lg 半粗体等宽数字）——需自行预格式化为字符串（如 "11.1k"）。',
  "demo.docsA.donutPropCenterLabel":
    "centerValue 下方的说明文字（text-xs text-ink-3）——仅在 centerValue 块内渲染（必须同时传 centerValue）。",
  "demo.docsA.donutPropClassName": "合并到包裹圆环与 Legend 的外层横向 flex 容器（flex items-center gap-6）。",
  "demo.docsA.dcInhSlicePath":
    "圆环扇区由 describeSlicePath(21, 21, 18.9155, 12.9155, angle, sweep) 生成（42×42 viewBox）——圆心 (21,21)，外半径 18.9155，内半径 12.9155（环厚约占半径 32%）。",
  "demo.docsA.dcInhLegend":
    "图例 Legend 接收 label、原始千分位数值、取整百分比 hint 与色板色值——每项展示原始数值加四舍五入的整数百分比。",
  "demo.docsA.dcBehRounding":
    "组件刻意用两种精度：每片 SVG <title> 提示显示保留 1 位小数的百分比，而图例 hint 显示取整百分比——取整后各项之和可能是 99% 或 101%，不要把图例整数当成精确总和。",
  "demo.docsA.dcBehFixedRing":
    "圆环固定 size-36（144px）不收缩，旁边 Legend 弹性占剩余宽度——窄侧栏（如 320px）中建议使用简短分类名避免图例文字过宽。",
  "demo.docsA.dcRelPie": "饼图 PieChart 是无中空圆心、无中心文字的全扇区兄弟组件。",
  "demo.docsA.dcRelBarList": "比较较多细分类目大小时横向排行条比圆环更易读。",
  "demo.docsA.dcRelSpark": "Sparkline 表达随时间变化的趋势，而非某一时刻的构成占比。",
  "demo.docsA.donutExTrafficShareTitle": "带中心总量与说明的圆环图",
  "demo.docsA.donutExTrafficShareWhy": "同时传入 centerValue 与 centerLabel 填充环心文字，正数切片从正上方顺时针绘制。",
  "demo.docsA.donutExZeroFilterCenterlabelTitle": "非正值剔除与 centerLabel 注意点",
  "demo.docsA.donutExZeroFilterCenterlabelWhy":
    "0 与负值切片不出现在环与图例中；只传 centerLabel 不传 centerValue 时不渲染中心文字层。",
  "demo.docsA.pieWhen":
    "用于实心扇形（无内孔）更适合的视觉场景——2–6 个分类的占比拆分配侧边图例。需要环心汇总数字用 DonutChart，需要精确大小比较用 BarList。",
  "demo.docsA.pcVarWedge":
    "从圆心出发的实心扇形（100×100 viewBox 内内半径为 0）——无内孔，PieChartProps 也完全没有 centerValue/centerLabel 属性。",
  "demo.docsA.pcVarLabel":
    '与 DonutChart（外层 div 带 role=img）不同，PieChart 直接把 aria-label 与 role="img" 放在 <svg> 元素自身上（size-36）。',
  "demo.docsA.pcVarFilter": "与圆环图同为只保留 value > 0 的切片——若过滤后为空则渲染空 svg 与空图例而不抛错。",
  "demo.docsA.piePropData": "切片的 label 与 value——从顶部 -90° 起顺时针按 (value / total) * 360° 展开扇区。",
  "demo.docsA.piePropLabel": '直接写在 <svg role="img"> 上的 aria-label（圆饼尺寸固定 size-36 即 144px）。',
  "demo.docsA.piePropClassName": "合并到包裹 svg 与 Legend 的外层横向 flex 容器。",
  "demo.docsA.pcInhDonutSiblings":
    "与 DonutChart 共用切片过滤、色板色序与图例布局——在两者之间替换只需改组件名并去掉 PieChart 不支持的 centerValue/centerLabel 属性。",
  "demo.docsA.pcInhSliceTitle":
    "每个扇区 path 内嵌原生 <title> 提示（含数值与一位小数百分比）——饼图自身不挂载自定义浮层 tooltip。",
  "demo.docsA.pcBehSingleFull": "当只剩一个正数切片时扇区角度为 360°——切片路径函数处理整圆扇区，图例仍正常显示这一项。",
  "demo.docsA.pcBehLegendHint": "图例项与圆环图一致：数值千分位显示、百分比取整显示，色点与扇区填充色一致。",
  "demo.docsA.pcRelDonut": "带环心文字层与中空环几何的 DonutChart。",
  "demo.docsA.pcRelBar": "需要对齐数值列做精确大小排行的 BarList 横向条形图。",
  "demo.docsA.pcRelSpark": "趋势时间序列请用 Sparkline，静态构成份额用饼图。",
  "demo.docsA.pieExCategoryWedgesTitle": "实心分类份额扇区",
  "demo.docsA.pieExCategoryWedgesWhy": "四个正数分类画出实心扇形，svg 自身带 aria-label，图例色点与扇区颜色一一对应。",
  "demo.docsA.pieExZeroSliceDropTitle": "零值扇区剔除",
  "demo.docsA.pieExZeroSliceDropWhy": "值为 0 的分类不会生成扇区或图例行，占比只反映非零切片。",
  "demo.docsA.seglineWhen":
    "用于按数值高于或低于参考线来给折线分段着色（价格与均线、错误预算与目标线）——跨越参考线处保持连线连续并切换线段颜色。组件是绝对定位（absolute inset-0）的 SVG 覆盖层：必须放在带 relative 和明确高度的父容器内。",
  "demo.docsA.slVarRef":
    "分界判断为 v >= reference（恰好等于参考线归入 bullStroke 一侧）；y 轴比例域包含 reference（makeChartScale(series, [reference])），参考值始终在可视域内。",
  "demo.docsA.slVarStrokes":
    "默认上方描边类为 stroke-ok、下方为 stroke-danger——红涨绿跌等区域习惯直接对调这两个类名字符串即可。",
  "demo.docsA.slVarParent":
    'SVG 固定带 absolute inset-0 h-full w-full 与 aria-hidden="true"——请用类似 <div className="relative h-32"> 的相对定位且有高度的父容器承载。',
  "demo.docsA.seglinePropSeries": "按从左到右绘制的数值数组（x 坐标按序号等距铺开）。传入长度小于 2 时首个点 x 为 0。",
  "demo.docsA.seglinePropReference": "决定上下分色区间的参考阈值——通过 extra 参数一并纳入 y 轴取值域计算。",
  "demo.docsA.seglinePropBullStroke": "位于参考线上方（含等于）段的描边类——可传任意 Tailwind stroke-* 类名。",
  "demo.docsA.seglinePropBearStroke": "严格低于参考线段的描边类——红涨市场习惯可与 bullStroke 互换。",
  "demo.docsA.seglinePropClassName": '通过 cn("absolute inset-0 h-full w-full", className) 合并到 SVG 元素。',
  "demo.docsA.slInhScaleMath":
    "makeChartScale 在有效数值极值外各加 8% 余量（公式 ((max + span*0.08 - v) / (span*1.16)) * 100），波峰波谷不会贴住 svg 上下边缘。",
  "demo.docsA.slInhDecorative":
    'SVG 固定 aria-hidden="true" 纯装饰——请搭配可见数值摘要文本或外层可读文字，为读屏用户提供等价信息。',
  "demo.docsA.slBehConnectedRuns":
    "连续拼接技巧：当上下区间翻转时新建 run，其 points 以“上一段的最后一个点”开头（[previous, point]）——相邻双色折线共享同一个端点，颜色分界处绝不会断线。",
  "demo.docsA.slBehStrokeWidth":
    '每段折线都是 fill="none"、strokeWidth="1.25" 且带 vectorEffect="non-scaling-stroke"——不同宽高比下视觉线宽恒定 1.25px。',
  "demo.docsA.slRelRange": "不需要按参考线分色时可用单色描边的 RangeLine 面积折线。",
  "demo.docsA.slRelSpark": "需要内联在文档/卡片流中的趋势符号时用自带高度的 Sparkline。",
  "demo.docsA.slRelStatCard": "在指标面板中把按参考线分色的线段放在 KPI 数值下方。",
  "demo.docsA.seglineExThresholdCrossTitle": "参考线上下分色",
  "demo.docsA.seglineExThresholdCrossWhy":
    "跨越 reference=100 的序列被拆分为绿色与红色折线段，端点相连并放在 h-32 相对定位框内。",
  "demo.docsA.seglineExRedUpLocaleTitle": "红涨习惯颜色对调",
  "demo.docsA.seglineExRedUpLocaleWhy":
    '传入 bullStroke="stroke-danger"、bearStroke="stroke-ok" 仅交换颜色类，几何路径完全不变。',
  "demo.docsA.rangelineWhen":
    "用于放在有尺寸相对定位容器中的绝对覆盖式面积折线图——仪表盘横幅底纹、指标卡底层趋势条、需要自定义描边/填充类的面积条。需要内联随文高度时请用 Sparkline。",
  "demo.docsA.rlVarClasses":
    "描边与填充都通过 className 上的 Tailwind 类着色（默认 stroke-accent 与 fill-accent-soft）——可自由换成其他令牌色 stroke-* / fill-* 工具类。",
  "demo.docsA.rlVarLen": "当 series.length < 2 时组件直接返回 null——0 或 1 个数据点完全不渲染 svg 元素。",
  "demo.docsA.rangelinePropSeries":
    "数值序列——至少 2 个点才渲染；纵向取值域由 makeChartScale(series) 带上下 8% 余量计算。",
  "demo.docsA.rangelinePropStrokeClass": "应用在折线 polyline 上的 Tailwind 类——令牌色类在明暗/纯黑主题下自动适配。",
  "demo.docsA.rangelinePropAreaClass": "应用在面积 path 上的 Tailwind 填充类——path 向下闭合到底部边缘 y=100。",
  "demo.docsA.rangelinePropClassName":
    '通过 cn("absolute inset-0 h-full w-full", className) 合并到 svg——父容器必须是 relative 且有高度。',
  "demo.docsA.rlInhAreaPath":
    "面积路径闭合方式：从末点垂直落到底部右下角 (100,100)、再沿底边回到左下角 (0,100) 闭合——注意与 Sparkline area 的多边形闭合写法细节不同。",
  "demo.docsA.rlInhAbsolute":
    "与 SegmentLine 一样，svg 为 absolute inset-0 且 aria-hidden——若父容器未设 relative 或高度为 0，图形会塌缩或相对远端祖先定位。",
  "demo.docsA.rlBehPolyStroke":
    '折线 polyline 点集保留两位小数，strokeWidth 固定 "1.5" 并带 vectorEffect="non-scaling-stroke" 与 fill="none"——任意容器尺寸下线宽恒为 1.5px。',
  "demo.docsA.rlBehFirstLast":
    "守卫检查 series 首尾元素是否 undefined 及长度 < 2，满足即返回 null——避免单点或空数组生成畸形 SVG 路径。",
  "demo.docsA.rlRelSegment": "需要按参考线上下分段着色的线段图请用 SegmentLine。",
  "demo.docsA.rlRelSpark": '需要随文档流内联高度面积图时用 Sparkline variant="area"。',
  "demo.docsA.rlRelStatCard": "StatCard 自带迷你趋势线；RangeLine 适合自定义卡片底层覆盖。",
  "demo.docsA.rangelineExDefaultAreaTitle": "有尺寸容器中的覆盖面积线",
  "demo.docsA.rangelineExDefaultAreaWhy": "放在 relative h-32 父容器内，面积填满容器并画出 1.5px 琥珀色折线。",
  "demo.docsA.rangelineExSingleNullCustomTitle": "单点不渲染与自定义皮肤对照",
  "demo.docsA.rangelineExSingleNullCustomWhy":
    "左侧传单个数据点演示组件返回 null 不画 svg；右侧传多点数据配自定义描边与面积色类。",
  "demo.docsA.wmWhen":
    "用于 ZJ 家族产品的衬线字标组合——半粗体衬线名称加标志性的琥珀句点。从 @hezhijie0327/zjdesign/brand 导入（主入口与 layout 也有再导出）。children 不要自带结尾句点，因为 Wordmark 会自动追加自己的句点节点。",
  "demo.docsA.wmVarText": '传不带末尾句点的品牌名纯文本（如 "ZJDesign"）——不要自带句点，否则会出现两个句点。',
  "demo.docsA.wmVarClass":
    "默认排版为 text-xl 与 sm:text-2xl 等类。仅传无前缀的 text-4xl 不会移除 sm:text-2xl（宽屏下 sm:text-2xl 仍生效）——大尺寸字标需同时覆盖 sm:text-*。",
  "demo.docsA.wmVarDot": "在 BRAND_DOT 之后合并到 aria-hidden 句点 span 上的类——例如传 bg-ink-3 做单色印刷字标。",
  "demo.docsA.wmPropChildren": '渲染在句点前的品牌名内容——通常是 "ZJBlog"、"ZJKVM" 等字符串。',
  "demo.docsA.wmPropClassName":
    "通过 cn() 在默认配方之后合并——sm:text-2xl 与无前缀 text-* 分属不同变体组，桌面放大时请同时覆盖 sm:text-2xl。",
  "demo.docsA.wmPropDotClassName":
    "通过 cn(BRAND_DOT, dotClassName) 合并到句点 span——bg-ink-3 等背景色类会干净覆盖 bg-brand-period。",
  "demo.docsA.wmInhExports":
    "Wordmark 可从 ./brand、./layout 或主入口导入；配套做组合标识的 FamilyMark 仅从 ./brand 导出（主入口没有 FamilyMark）。",
  "demo.docsA.wmInhAriaDot":
    "句点 span 带 aria-hidden=true，外层是普通 span——读屏器只朗读干净的产品名，不会额外朗读装饰句点。",
  "demo.docsA.wmBehDotGeometry":
    "句点几何来自 BRAND_DOT 片段：ms-[0.14em] 间距、size-[0.25em] 尺寸、圆形 bg-brand-period——em 相对单位随字号自动等比缩放。",
  "demo.docsA.wmBehNoWrap":
    "外层固定 whitespace-nowrap 品牌名绝不折行——给同行弹性兄弟文本设 min-w-0 让布局围绕字标自适应。",
  "demo.docsA.wmMatSummary": "纯字体排印字标（无底色、无边框或底板），句点使用 brand-period 颜色令牌。",
  "demo.docsA.wmMatDot": "品牌句点共享片段——bg-brand-period 对应三档主题中注册的 brand-period 颜色令牌。",
  "demo.docsA.wmMatNote": "BRAND_DOT 由 Wordmark.tsx 从 styles/fragments.ts 导入。",
  "demo.docsA.wmRelFamily": "与 Wordmark 搭配组成完整产品标识的 FamilyMark 品牌图标（同在 ./brand 子路径）。",
  "demo.docsA.wmRelOg": "1200×630 社交分享卡片画布使用大号衬线标题与琥珀点缀视觉语言。",
  "demo.docsA.wmRelChassis": "AppShell 外壳的品牌插槽是承载产品 Wordmark 的常见位置。",
  "demo.docsA.wmExFamilyLockupsTitle": "响应式品牌字标尺寸",
  "demo.docsA.wmExFamilyLockupsWhy":
    "显式加 sm:text-* 覆盖让字标在 sm 以上断点保持分级字号（不会全部回落成 sm:text-2xl）。",
  "demo.docsA.wmExDotToneTitle": "单色句点色调覆盖",
  "demo.docsA.wmExDotToneWhy":
    "dotClassName 传 bg-ink-3 把句点覆盖为墨色做单色印刷样式，而默认 Wordmark 保留琥珀句点。",
  "demo.docsA.ogWhen":
    "用于生成 1200×630 Open Graph 社交分享卡片画布——固定像素海报几何，专为截图导出设计（如 Playwright 捕获节点或静态光栅化），在页面里用缩放预览容器展示。文案属性均为字符串，渲染结果确定性强。",
  "demo.docsA.ogVarForceLight":
    "仅在卡片根节点局部施加 .theme-light 反向作用域（绝不改 <html> 类或全局主题状态）——即使页面处于 dark/black 主题，导出的卡片仍是暖白纸面。",
  "demo.docsA.ogVarFollow":
    "去掉局部 theme-light 作用域，让卡片继承周围当前主题调色板（纸色、墨色、强调色随当前主题变化）。",
  "demo.docsA.ogVarFixed":
    "根节点固定高 630px、宽 1200px、横向内边距 px-24——内部不做流式重排；在页面上预览请在外层用 overflow-hidden 容器配合 CSS transform scale 缩放，而不要改内部字号。",
  "demo.docsA.ogPropKicker":
    "标题上方的等宽眉题行，前置一颗 bg-accent-strong 小圆点——样式 font-mono text-[22px] tracking-[0.28em] text-ink-3。",
  "demo.docsA.ogPropTitle":
    "大号衬线主标题（<h1> 108px 粗体紧排）——控制在 1200px 宽度可容纳的长度内，过长换行会挤压底部固定绝对定位行。",
  "demo.docsA.ogPropMotto":
    "左侧带琥珀粗竖线的标语：text-[34px] text-ink-2 并继承正立衬线字体（无 italic，中文绝不错误倾斜）。",
  "demo.docsA.ogPropAuthor":
    "左下角署名——绝对定位 bottom-[72px] left-24，等宽 text-[22px] 宽字距弱色字（物理左侧定位）。",
  "demo.docsA.ogPropHost": "右下角域名——绝对定位 bottom-[72px] right-24，等宽 text-[26px] 弱色字（物理右侧定位）。",
  "demo.docsA.ogPropLang":
    '写在卡片根 div 上的 HTML lang 属性（默认 "zh-CN"）——非中文卡片文案请传入 "en" 或对应 BCP-47 语言标签。',
  "demo.docsA.ogPropForceLight":
    "卡片根节点的局部浅色反作用域开关（theme-light 类）——不会修改 documentElement 的主题类名或全局主题上下文。",
  "demo.docsA.ogPropClassName": "在默认尺寸/排版类（及 forceLight 时的 theme-light）之后通过 cn() 合并到根容器。",
  "demo.docsA.ogInhSelectorHook":
    "根节点自带 data-og-card 属性——方便用 Playwright 等元素级截图工具直接定位精确的 1200×630 卡片节点。",
  "demo.docsA.ogInhSubpath":
    "OgCard 与 OgCardProps 从 @hezhijie0327/zjdesign/brand 子路径导出（不在主入口——公开令牌为 brand:OgCard）。",
  "demo.docsA.ogBehPhysicalAnchors":
    "底部两角使用物理定位 left-24 与 right-24（非逻辑 start/end）——即使 lang 设为从右向左语言，署名仍在左、域名仍在右。",
  "demo.docsA.ogBehFlexCenter":
    "正文堆叠（眉题 → mt-8 标题 → mt-7 标语）通过 flex-col justify-center 在 630px 高度内垂直居中，而作者/域名绝对固定在底部——正文换行高度变化会影响居中块位置而不移动底部署名。",
  "demo.docsA.ogRelWordmark": "Wordmark 衬线半粗体字标与 OgCard 的大号衬线标题同属品牌展示字体系。",
  "demo.docsA.ogRelFamily": "如需在自定义卡片头部加渐变品牌图形，可搭配 ./brand 的 FamilyMark。",
  "demo.docsA.ogRelChassis": "外层主题令牌提供 --paper/--ink 变量，forceLight 在卡片局部覆盖它们。",
  "demo.docsA.ogExLightExportTitle": "缩放框中的浅色 OG 卡片",
  "demo.docsA.ogExLightExportWhy":
    "默认 forceLight=true 使卡片始终呈暖白纸面；ResizeObserver 按容器宽度把 1200px 画布等比缩放。",
  "demo.docsA.ogExThemeFollowTitle": "跟随环境主题（forceLight=false）",
  "demo.docsA.ogExThemeFollowWhy":
    '传 forceLight={false} 与 lang="en" 后卡片令牌跟随 dark/black 页面主题变化，外层缩放框依旧无溢出。',
  "demo.docsA.fmWhen":
    "用于渲染 ZJ 产品品牌图形——金色斜向渐变上的标准 favicon  artwork 加标志性锚点圆点——适合导航栏、产品卡、关于页等位置。优先传 product 属性而不是手绘路径，确保家族图标与 favicon  artwork 永不走样分叉。",
  "demo.docsA.fmVarProduct":
    "首选属性：五个标准 FamilyMarkKey 之一——直接渲染 FAMILY_MARKS[product].shapes 中的精确 favicon 图形（path/circle/line/rect），用渐变 paint 着色。",
  "demo.docsA.fmVarGlyph":
    "自定义 SVG path 的 d 字符串，或 FAMILY_GLYPHS 图形令牌（命中的已知 d 会解析成标准产品 artwork）；未识别的 d 渲染单条无填充描边路径并使用 strokeWidth 参数。",
  "demo.docsA.fmVarHideDot": "隐藏右下角标志性锚点圆（100 视图下 cx=81 cy=81 r=8，实心 #E2A318），只保留主体图形。",
  "demo.docsA.fmVarLabel": '省略时 svg 纯装饰（aria-hidden=true）；传入后变为无障碍图形（role="img" 加 aria-label）。',
  "demo.docsA.fmPropProduct": "标准产品键——与 glyph 同时传入时优先采用 product（canonical = product ?? ...）。",
  "demo.docsA.fmPropGlyph":
    "自定义 path d 字符串或 FAMILY_GLYPHS 令牌 d（经 KNOWN_GLYPHS 查询解析）。仅在未传 product 时使用。",
  "demo.docsA.fmPropSize": "渲染的正方形像素边长，写入 svg 的 width 与 height 属性（viewBox 按比例缩放）。",
  "demo.docsA.fmPropLabel": '无障碍标签：非空时设置 role="img" 与 aria-label；省略时设 aria-hidden="true"。',
  "demo.docsA.fmPropHideDot": "为 true 时不渲染锚点圆；主体图形（标准或自定义）照常渲染。",
  "demo.docsA.fmPropStrokeWidth":
    "只用于自定义非标准 glyph 路径的描边宽度——标准产品图形永远使用 FAMILY_MARKS 各自登记的 strokeWidth，不受此参数覆盖。",
  "demo.docsA.fmPropClassName": '通过 cn("shrink-0", className) 合并到 svg——自带 shrink-0 防止 flex 挤压变形。',
  "demo.docsA.fmInhGradientIds":
    "每个 svg 自带 <linearGradient> 并使用当前实例 useId 生成的后缀（去掉冒号保证 url(#...) 合法）——同页多个 FamilyMark 绝不会串用彼此渐变定义。",
  "demo.docsA.fmInhColors":
    '渐变与圆点色来自 familyMarks.ts 的 FAMILY_MARK_COLORS：渐变起止为 #F6C84C → #E2A318（0%,0% 到 100%,100%），锚点圆实心 #E2A318。svg 根 fill="none" 使自定义路径呈纯描边。',
  "demo.docsA.fmBehCanonicalShapes":
    "标准图形渲染器支持 5 种图元：path（纯描边圆角接头）、fillPath（填充加描边）、circle、line 与 rect（带 rx 圆角填充）——完整保留各产品 favicon 的笔画特征。",
  "demo.docsA.fmBehSvgArtwork":
    "product 品牌图形与 favicons/*.svg、familyMarkSvg 共用 src/brand/familyMarks.ts 单一真源——业务侧不要把产品 Logo 重画成单线近似路径。",
  "demo.docsA.fmRelWordmark": "与 FamilyMark 并排放在产品标题/卡片头部的衬线 Wordmark 字标。",
  "demo.docsA.fmRelOg": "同一 ./brand 子路径下的 1200×630 社交分享卡片画布。",
  "demo.docsA.fmRelFavicon": "Favicon/FaviconMark 面向外部站点域名图标与 Tor/地球回退，而非自有家族品牌标。",
  "demo.docsA.fmRelService": "按 key 渲染第三方集成品牌图标（github、telegram 等）的 ServiceIcon。",
  "demo.docsA.fmExProductGridTitle": "带无障碍标签的五款标准产品图形",
  "demo.docsA.fmExProductGridWhy":
    "五款产品键分别以 size={40} 和 label 渲染——每个 svg 都带 role=img 且渐变 id 互不冲突。",
  "demo.docsA.fmExHideDotGlyphTitle": "hideDot 纯净图形与自定义路径",
  "demo.docsA.fmExHideDotGlyphWhy":
    "hideDot 去掉锚点圆；未注册的自定义 glyph 路径采用传入的 strokeWidth={6}，而标准产品忽略 strokeWidth 覆盖。",
  "demo.docsA.bttWhen":
    '本页展示的悬浮跳转按钮实际渲染的是 BackToTop（从 @hezhijie0327/zjdesign/layout 导入，主入口也有导出）——一枚纯图标圆形玻璃圆盘，可回到页面顶部或跳到底部。长列表用 direction="bottom"；内部滚动容器（如聊天时间线）用 visible + onJump 受控复用。',
  "demo.docsA.bttVarTop":
    "默认：ChevronUp 向上箭头，当 window.scrollY > threshold（默认 400）时出现，点击跳回顶部 0（传入 onJump 时改由回调处理）。",
  "demo.docsA.bttVarBottom":
    "ChevronDown 向下箭头——仅当页面可滚动距离超过 threshold 且用户尚未接近底部（y < max - threshold）时显示；label 默认取底部跳转国际化文案。",
  "demo.docsA.bttVarControlled":
    "传 visible 后完全跳过 window 滚动监听（由宿主控制显隐）；onJump 会完全替代默认的 window 平滑滚动——适合聊天容器内部重新贴底等自定义滚动。",
  "demo.docsA.bttPropDirection":
    "跳转方向——决定图标（向上/向下箭头）、默认滚动目标（0 或页面总高）、默认无障碍 label 以及自动显隐公式。",
  "demo.docsA.bttPropLabel":
    'IconButton 的无障碍标签与提示——默认按方向取包内文案 t("misc.backToTop") 或 t("misc.jumpToBottom")。',
  "demo.docsA.bttPropThreshold": "非受控窗口滚动监听的距离阈值（px）——传入受控 visible 后不生效。",
  "demo.docsA.bttPropPosition":
    '"fixed" 相对视口固定（end-6 z-40 并带 FAB_STACK 底部偏移类）；"absolute" 相对最近定位祖先（end-6 z-20）且不带默认 bottom 偏移——需用 className（如 bottom-4）或 style 指定底部距离。',
  "demo.docsA.bttPropVisible": "受控显隐覆盖——传入后不再注册 window 滚动监听，完全按该布尔值显隐。",
  "demo.docsA.bttPropOnJump": "自定义跳转回调——点击时仅执行 onJump() 并立即返回，不执行默认的 window animateScroll。",
  "demo.docsA.bttPropStyle": "透传给底层 IconButton 的内联样式对象（可用于补充 bottom 偏移或局部定位参数）。",
  "demo.docsA.bttPropClassName":
    '在定位与 GLASS 类之后通过 cn() 合并到 IconButton——如 position="absolute" 时传 bottom-4。',
  "demo.docsA.bttInhIconButton":
    '基于 IconButton variant="ghost" 组合类名（定位类、size-10 圆形、GLASS、仅 fixed 模式的底部堆叠偏移、进出动画类）——40px 圆形玻璃圆盘，label 转为无障碍名称。',
  "demo.docsA.bttInhFabStack":
    "fixed 模式叠加的 FAB_STACK.baseBottom 与目录折叠悬浮按钮共享底部偏移，避免右下角两个悬浮圆盘互相重叠（仅 fixed 时生效）。",
  "demo.docsA.bttBehExitPresence":
    "通过 useExitPresence 管理退出存在性——退出过渡期间按钮暂时保留但带 animate-glass-out、pointer-events-none、inert、aria-hidden=true 与 tabIndex={-1}，键盘不会 Tab 进正在消失的圆盘；进入时用 animate-glass-in。",
  "demo.docsA.bttBehScrollListener":
    "非受控监听以 passive: true 挂在 window 上并在挂载时立即执行一次同步初始显隐——组件卸载或转为受控 visible 时移除监听器。",
  "demo.docsA.bttBehReducedMotion":
    "默认跳转调用 hooks 的 animateScroll(window, ...)（遵循减少动态偏好：允许动效时平滑滚动，减少动效时立即定位）。",
  "demo.docsA.bttMatSummary":
    "浮在正文上方的玻璃圆盘——属于 GLASS 的正当用法（内容上方的浮动外壳，而非阅读文字背后的玻璃）。",
  "demo.docsA.bttMatGlass": "GLASS 片段为 40px 圆形 IconButton 提供毛玻璃模糊/饱和与半透明描边。",
  "demo.docsA.bttMatNote":
    "GLASS 由 BackToTop.tsx 从 styles/fragments.ts 导入；退出态在上方叠加 animate-glass-out 与 pointer-events-none。",
  "demo.docsA.bttRelCanonical": "layout 域中的 BackToTop 组件规范路由。",
  "demo.docsA.bttRelChassis": "AppShell 外壳集成了 BackToTop 等页面级悬浮组件。",
  "demo.docsA.bttRelIconBtn": "渲染圆形按钮与无障碍标签的 IconButton 基元组件。",
  "demo.docsA.bttRelTooltip": "BackToTop 这类纯图标按钮通过 label 同时获得提示语义。",
  "demo.docsA.bttExDirectionsLocalTitle": "局部舞台中的上下跳转圆盘",
  "demo.docsA.bttExDirectionsLocalWhy":
    '在 relative h-36 容器内用 position="absolute" 配 bottom-4 与 onJump 计数——点击只更新本地状态不滚动整个窗口。',
  "demo.docsA.bttExControlledVisibleTitle": "受控显隐与退出过渡",
  "demo.docsA.bttExControlledVisibleWhy":
    "通过 Button 控制 visible：开启时挂载玻璃圆盘，关闭时不挂载且完全不监听 window 滚动。",
  "demo.docsA.dashWhen":
    "仪表盘基础件页面是多组件组合实验台而非单一控件——展示 CARD_FLAT 表面、带提示的 TitleWithTips 标题、LabelWithKey 快捷键行、StatTile 定义列表指标块、CodeCard 片段以及 PageSkeleton 到真实内容的骨架切换。保留下方 Playground 中的组合实况，搭建仪表盘面板时可参考以下精确契约。",
  "demo.docsA.dashVarStatTile":
    "每个 StatTile 渲染一个内含 <dt> 标签与 <dd> 值的 <div>——请放在 <dl> 内（如演示里的网格 <dl>）以符合定义列表 HTML 语义。",
  "demo.docsA.dashVarMono":
    "mono 让 dd 使用等宽字体显示计数/耗时；dd 默认 truncate 截断——把完整未舍入值传给 title 属性，悬停即可看到精确数字。",
  "demo.docsA.dashVarTips":
    "tips 决定是否可交互：非空 tips 在 Tooltip 内包一个 bare Button（带 Info 图标的提示触发器）；省略或空 tips 则渲染带同款 Info 图标的纯 <span>（不可点击）。",
  "demo.docsA.dashVarSkel":
    'PageSkeleton 自带 aria-busy="true"，采用 h-64 面板与 4 格指标的固定骨架几何——切到真实内容后宿主状态要把它从 DOM 移除，不要残留 aria-busy=true 容器。',
  "demo.docsA.dashBehUnitFont":
    "StatTile 的 unit 节点会把字体从数值行切回 font-sans text-xs 常规体弱色并加 ms-1 间距——单位请传 unit 属性（如 ms、tokens）而不是拼进 value 字符串，以保持统一字重搭配。",
  "demo.docsA.dashBehLabelWithKey":
    "LabelWithKey 左侧是标签文字，右侧是一排 <Kbd> 键帽并以 aria-hidden 的 + 分隔——keys 数组里重复的键名会按出现次数生成唯一 key，不会触发 React 重复 key 警告。",
  "demo.docsA.dashBehCardFlat":
    "CARD_FLAT 是扁平纸面片段（圆角描边 bg-surface，不带卡片阴影或纸面光学层）——仪表盘设置面板叠在页面底色上不会互相争夺层级阴影。",
  "demo.docsA.dashBehNoCodeInsideCards":
    "本页 CodeCard 展示 AppShell 接入与安装命令片段——消费方项目应固定 @hezhijie0327/zjdesign 精确版本号而不是 latest。",
  "demo.docsA.dashRelStat": "大号衬线数字的 Statistic 指标展示，可作为带边框紧凑 StatTile 的替代。",
  "demo.docsA.dashRelSkeleton": "PageSkeleton 内部组合使用的 Skeleton 骨架原子组件。",
  "demo.docsA.dashRelTooltip": "TitleWithTips 在 tips 非空时包裹 bare Button 所用的 Tooltip 提示层。",
  "demo.docsA.dashRelConsole": "同样在后台框架中组合 LabelWithKey 与 PageSkeleton 的控制台组件页。",
  "demo.docsA.edWhen":
    "本页覆盖四件 TipTap 编辑器周边面板——TipTapToolbar、TipTapBubbleMenu、TipTapMentionMenu 与 TipTapSlashMenu——以及 MentionMenu 扩展与完整版 TipTapEditor 的自动接线。自己用 useEditor 拼编辑器外壳时单独挂这些周边件；直接用 TipTapEditor 传 toolbar 与 mentionPeople 时组件内部已全部接好，切勿重复挂载。",
  "demo.docsA.edVarToolbar":
    '常驻的不透明纸面格式栏（role="toolbar"，bg-surface 底边描边纸面条——绝不用玻璃）支持横向滚动并隐藏滚动条，放在 <EditorContent> 正上方。',
  "demo.docsA.edVarBubble":
    "选中文字浮出的行内格式气泡（粗体、斜体、删除线、行内代码、链接）——仅在选区非空且编辑器或气泡持有焦点（或链接输入框打开）时显示，使用浮动 MENU 玻璃材质。",
  "demo.docsA.edVarMention":
    "提及面板配套关系：在 useEditor extensions 中注册 MentionMenu.configure({ people }) ProseMirror 扩展，同时渲染 <TipTapMentionMenu editor people />（people 属性与初始目录分离热更新）。",
  "demo.docsA.edVarSlash":
    "斜杠命令列表读取 slashKey 插件状态——TipTapEditor 基础扩展内置 SlashMenu，并在 toolbar 且非纯文本模式时挂载其界面。",
  "demo.docsA.edPropEditor":
    "来自 useEditor 的 TipTap Editor 实例——必须传给 <EditorContent editor={editor}> 的同一个实例。useEditor 挂载前可能为 null，请用 {editor ? ... : null} 守卫。",
  "demo.docsA.edPropClassName":
    "在基础配方与隐藏滚动条类之后通过 cn() 合并到 role=toolbar 栏上——例如传 rounded-t-card 与圆角编辑器卡片顶部贴合。",
  "demo.docsA.edInhSameInstance":
    "四个周边组件都接收同一个共享的 TipTap Editor 实例（来自 @tiptap/core 或 @tiptap/react），并通过 useEditorState 订阅实时状态——绝不要为菜单另建第二个编辑器实例或混用别的编辑器。",
  "demo.docsA.edInhEditorPropsNote":
    "各周边组件的 Props 接口精简且封闭（完整字段见上方 Types）：BubbleMenu 和 SlashMenu 仅接收 editor；MentionMenu 接收 editor 和 people；四者中只有 TipTapToolbar 接受 className。",
  "demo.docsA.edInhLazyNote":
    "TipTap/ProseMirror 运行时较重，位于 ./editor 域——对首屏体积敏感的应用请懒加载编辑器路由，不要把 TipTapEditor 静态塞进首页外壳。",
  "demo.docsA.edBehToolbarState":
    "TipTapToolbar 通过 useEditorState 追踪粗体、斜体、删除线、行内代码、链接、H1/H2 标题、无序/有序列表的激活态；动作统一从 editor.chain().focus() 起链，使点击工具栏后焦点回到正文。",
  "demo.docsA.edBehBubbleShow":
    "TipTapBubbleMenu 的 shouldShow 在选区为空时返回 false（链接输入打开期间除外），且要求编辑器有焦点或焦点在气泡容器内部——避免选区失焦后气泡残留。外层使用 z-90 的 <BubbleMenu>。",
  "demo.docsA.edBehMentionSlashState":
    "TipTapMentionMenu 读取 mentionKey 插件状态并用 filterPeople 过滤 people——仅当插件状态存在且有匹配项时才展开列表（无匹配不显示空框）。位置由 computeFloatingMenuPos 按 224px 宽与最高 224px 预估高在视口内收敛。",
  "demo.docsA.edBehSlashLabels":
    "TipTapSlashMenu 通过包内文案本地化 SLASH_ITEMS 标签并在 useEffect 中经 setSlashMenuLabels 写入插件状态——切换语言无需重建编辑器即可更新命令文字；高亮项变化时滚动列表容器使其保持可见（block nearest 即时滚动）。",
  "demo.docsA.edBehTipTapEditorInternal":
    'TipTapEditor 基础扩展数组始终包含 SlashMenu（mentionPeople 非空时追加 MentionMenu.configure）；工具栏、斜杠菜单与气泡菜单的渲染条件是 toolbar && !plainMode（plainMode = singleLine || format === "text"），提及菜单传 people={mentionPeople ?? []}。mentionPeople 数组变化时通过 setMentionMenuPeople 原地热更新，不重建编辑器实例。',
  "demo.docsA.edMatSummary":
    "常驻工具栏用不透明纸面（bg-surface 细描边），而选中浮出的气泡与提及菜单用抬升的 MENU/MENU_ROW 浮层——浮动菜单用玻璃、常驻工具栏用纸面，分工清晰。",
  "demo.docsA.edMatBar":
    "工具栏容器类为 flex-nowrap 横向滚动、底边框 bg-surface、px-2 py-1.5，带 role=toolbar 与 SCROLLBAR_NONE。",
  "demo.docsA.edMatMenu": "气泡内层面板与提及/斜杠选项行使用 MENU（强玻璃圆角菜单）和 MENU_ROW 行样式构成浮层菜单。",
  "demo.docsA.edMatDivider": "工具栏内部格式分组之间的分隔线片段。",
  "demo.docsA.edMatNote":
    "TOOLBAR_DIVIDER 与 SCROLLBAR_NONE 来自 TipTapToolbar.tsx，MENU/MENU_ROW 来自气泡与提及菜单模块——四个均为 styles/fragments.ts 的真实导出常量。",
  "demo.docsA.edRelEditor": "TipTapEditor 规范主页：带内置周边面板接线的受控 Markdown/纯文本编辑器。",
  "demo.docsA.edRelMarkdown": "与可编辑 TipTapEditor 对应的只读 Markdown 渲染展示。",
  "demo.docsA.edRelIslands": "文档输出侧渲染的代码卡、公式等 Markdown 块级岛屿。",
  "demo.docsA.mapcWhen":
    "地图意图结果组件位于隔离的 @hezhijie0327/zjdesign/results/map 子路径（可选 peer ol / OpenLayers 被外置，不进入主包）。MapCard 把一条搜索结果包装成带地址/参数/摘要和可折叠地图的卡片；MapResult 是可单独按经纬度、bbox 或 GeoJSON 使用的 OpenLayers 地图块。",
  "demo.docsA.mapcVarAutoMap":
    "原样转发给 MapResult 的 autoOpen——省略或传 undefined 时触发 MapResult 的默认 autoOpen = false，地图默认折叠在切换按钮下；地图意图页可显式传 autoOpenMap={true} 自动展开。",
  "demo.docsA.mapcVarAuto":
    "初始展开状态取自 useState(autoOpen)（默认 false）。收起时播放 Collapse 过渡并在结束后卸载内部子节点（unmountAfterHide），使 OpenLayers 实例干净销毁，下次展开重新挂载。",
  "demo.docsA.mapcVarHasMap":
    "hasMap 条件为（longitude 与 latitude 都非空）或有 boundingbox 长度或有 geojson。当 hasMap 为 false 时 MapResult 提前返回，完全不渲染地图开关按钮——只渲染 actions（若有）或 null！",
  "demo.docsA.mapcVarPeer":
    "OpenLayers 是可选 peer 依赖：展开真实地图时宿主需安装 ol 包；若动态加载失败会显示带重试按钮的错误 Alert 而不是让卡片崩溃。",
  "demo.docsA.mapcPropResult":
    "搜索结果数据对象——MapCard 读取 address、data、map_links、content_html、latitude、longitude、boundingbox、geojson 传给卡片与地图子组件。",
  "demo.docsA.mapcPropGlobals": "搜索全局配置对象，透传给外层结果卡片容器使用。",
  "demo.docsA.mapcPropAutoOpenMap":
    "地图初始展开开关——作为 autoOpen 传给内部 MapResult（undefined 时回落 MapResult 默认 false）。",
  "demo.docsA.mapcInhLabelOnMapResult":
    'MapResult 的 label（string 必填）用在收起态切换按钮上（展开后按钮文字变为内置国际化文案 t("hide_map")）。MapCard 内部会自动传入翻译好的 show_map 标签。',
  "demo.docsA.mapcInhMapCardText":
    'MapCard 外层组合 TextResultCard：地址行由 [name, road, house_number, postcode, locality, country] 过滤空值后以 ", " 拼接（带 dir=auto），并展示 result.data 参数行与 46px 预览高度的正文摘要，下方接 MapResult。',
  "demo.docsA.mapcBehLazyOl":
    "地图挂载节点通过 state ref 回调 setMapEl 绑定——只有 Collapse 真正挂载地图容器 div 时才创建 OpenLayers 实例（分离/卸载时 setTarget(undefined) 释放目标）——ol 的 CSS 与核心模块全部在展开后的 effect 内按需动态 import。",
  "demo.docsA.mapcBehBboxOrder":
    "boundingbox 四元素顺序是 [minLon, minLat, maxLon, maxLat]（最小经度、最小纬度、最大经度、最大纬度）——代码按 [minLon, minLat, maxLon, maxLat] 解构。latitude/longitude 本身用字符串传入。",
  "demo.docsA.mapcBehOverMapControls":
    "展开地图且经纬度字符串都非空时叠加两个控件：左上附近 start-3 top-18 的玻璃重置视图 IconButton（调用 restoreRef 恢复初始视角）和右上角带 GLASS 的 CopyButton 胶囊（复制经纬度文本并弹 toast）。仅 bbox 或 geojson 的地图不显示这两个坐标覆盖控件。",
  "demo.docsA.mapcBehMapLinks":
    "MapCard 把 result.map_links 渲染成带 ExternalLink 小图标的外部链接胶囊（CHIP_META_OUTLINE 类、新标签打开 rel=noreferrer）——遵循家族图标规范：第三方资源 URL 用 ExternalLink 图标。",
  "demo.docsA.mapcMatSummary":
    "地图视口使用不透明 bg-surface 边框容器（.zjs-map 类）承载 OpenLayers 画布；地图上的浮动控件与外链胶囊使用共享片段。",
  "demo.docsA.mapcMatChip":
    "MapResult 显示/隐藏按钮（前置 MapPin size-3 图标）和 MapCard 外链胶囊共用的描边元信息胶囊皮肤。",
  "demo.docsA.mapcMatGlass":
    "叠加在地图画面上的坐标复制胶囊 CopyButton 合并 GLASS 类（地图上方的悬浮控件，非正文阅读面）。",
  "demo.docsA.mapcMatNote":
    "CHIP_META_OUTLINE 由 MapCard.tsx 与 MapResult.tsx 共同引用；GLASS 由 MapResult.tsx 用于地图上的坐标复制胶囊——两者均为 fragments.ts 真实导出。",
  "demo.docsA.mapcRelLayouts": "结果页布局展示：ResultsLayout 携带 autoOpenMap 标志并向列表与 MapCard 传递。",
  "demo.docsA.mapcRelCards": "围绕搜索结果数据对象渲染的各类特化结果卡片画廊。",
  "demo.docsA.mapcRelCollapse": "控制 MapResult 地图延迟挂载与收起后卸载的 Collapse 折叠组件。",
  "demo.docsA.mapcRelCopy": "MapResult 用于复制坐标并弹 toast 反馈的 CopyButton 胶囊形态。",
  "demo.docsA.mapcExCoordsClosedTitle": "字符串经纬度独立地图块",
  "demo.docsA.mapcExCoordsClosedWhy":
    "autoOpen={false} 初始保持地图折叠（用户点开前不下载 OpenLayers）——label 作为展开地图按钮文案。",
  "demo.docsA.mapcExBboxActionsTitle": "bbox 范围与内联 actions",
  "demo.docsA.mapcExBboxActionsWhy":
    "只传四元 boundingbox 也能满足 hasMap 显示开关按钮；actions 节点内联排在切换按钮旁边。",
  "demo.docsA.donutBehNarrowStack":
    '窄内边距容器提示：固定 144px（size-36）不收缩圆环加 gap-6（24px）间距，在内部净宽低于约 230px 时只给 Legend 留下很窄的列宽——而 Legend 基础 flex-wrap 与 flex-col 组合会让 li 最小内容宽度超出列宽。可用 className="flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:gap-6" 在窄卡片内把圆环与图例上下堆叠、宽屏恢复并排。',
  "demo.docsA.pieBehNarrowStack":
    '窄内边距容器提示：与 DonutChart 一样，PieChart 横向 flex 行由固定 144px 不收缩 svg 与弹性 Legend 组成——在窄预览舞台中传 className="flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:gap-6"，让图例在手机端占满整行宽度、在 sm 以上回到饼图右侧。',
} satisfies Partial<Record<StringKey, string>>;
