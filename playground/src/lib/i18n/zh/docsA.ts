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
} satisfies Partial<Record<StringKey, string>>;
