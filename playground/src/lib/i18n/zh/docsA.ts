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
    "可选前置图标在 aria-hidden 容器中显示于文字前，尺寸由图标节点自己给定（如 size-4）；label 保持纯字符串。",
  "demo.docsA.segVarWrap":
    "轨道固定为 flex-nowrap 单行胶囊（rounded-full 永不放宽为 rounded-field 方盒）；窄容器中超长标签在胶囊内部横向滑动收纳，并自动把选中项滚入视野。",
  "demo.docsA.segPropValue": "当前选中的选项值。完全受控——点击已选中项仍会回调该值，不会取消选择变为空值。",
  "demo.docsA.segPropOptions":
    "按顺序渲染的选项数组，每项包含字符串 label、类型为 T 的 value 与可选前置 icon；选项类型中不含单项 disabled。",
  "demo.docsA.segPropOnChange":
    "回调参数为选中的 T 类型选项值（不是 DOM 事件）。方向键与 Home/End 导航同样先调用它再移动焦点。",
  "demo.docsA.segPropLabel": "写入外层 role=radiogroup 的 aria-label 无障碍名称，不会作为可见标题绘制在轨道内外。",
  "demo.docsA.segPropSize": "轨道密度档位：md 为 h-7 选项与 p-1 内边距；sm 为 h-6 px-2.5 选项与 p-0.5 内边距。",
  "demo.docsA.segPropClass": "通过 cn() 合并到外层 SEGMENT 轨道容器上的额外 Tailwind 类（不会加到单个选项胶囊上）。",
  "demo.docsA.segInhGeneric":
    "泛型 T（extends string 或 number）由 value 与 options 推断；数字值传给 onChange 时仍为数字，仅 React key 会字符串化。",
  "demo.docsA.segInhButtons":
    '每个选项由 bare Button 渲染为带 role="radio" 与 aria-checked 的原生按钮（无隐藏 input）；外层包 fieldset[disabled] 可一次禁用整组。',
  "demo.docsA.segInhStyle":
    "高度与圆角来自样式片段（h-7/h-6、rounded-full 或换行时 rounded-field）；SegmentedProps 仅额外接受 className，不收 style 或任意 data 属性。",
  "demo.docsA.segBehKeyboard":
    "采用漫游 tabIndex：选中项为 0（无匹配时首项为 0），其余为 -1。方向键按选项数循环移动，Home/End 跳首尾，每次移动都调用 onChange 并转移焦点。",
  "demo.docsA.segBehWrap":
    "始终采用 flex-nowrap 单行胶囊配 overflow-x-auto 隐藏滚动条承载窄容器；选中项变化时在胶囊内部横向滚入视野，永不切换为多行方角圆角托盘。",
  "demo.docsA.segBehStamp":
    "选中项文字保持高对比墨阶，琥珀墨面由一枚共享液态墨章滑块承载：anime.js 弹簧驱动位移与宽度流动，水滴沿运动方向拉伸与倾斜并以体积守恒（scaleY = 1/scaleX）回弹收敛；减弱动效时精确吸附目标。",
  "demo.docsA.segBehNoState":
    "组件完全受控、不保存内部选中态，需在 onChange 中回写 value；动态更换 options 时请确保 value 仍能命中某个选项。",
  "demo.docsA.segMatSummary": "内嵌的 surface-2 暖色胶囊轨道由一枚共享琥珀液态墨章滑块在单行内流动传递选中态。",
  "demo.docsA.segMatTrack":
    "SEGMENT 轨道：inline-flex items-center gap-0.5 rounded-full bg-surface-2 p-1，组件固定追加 max-w-full flex-nowrap overflow-x-auto 与隐藏滚动条。",
  "demo.docsA.segMatOn":
    "选中胶囊片段 SEGMENT_ITEM_ON 在基础项上叠加琥珀实心底与高对比字色，并在渲染时组合 ink-stamp 与 shadow-card。",
  "demo.docsA.segMatOff":
    "SEGMENT_ITEM_OFF 未选胶囊：在 surface-2 托盘上保持透明底，文字 text-ink-2 悬停转 text-ink，不画描边胶囊框。",
  "demo.docsA.segMatNote":
    "这些片段从 @hezhijie0327/zjdesign/styles 导出并供 Segmented 使用；sm 档高度与换行圆角通过 cn() 在渲染时追加。",
  "demo.docsA.segExScopeTitle": "搜索范围切换",
  "demo.docsA.segExScopeWhy": "图标加文字选项配合受控字符串状态：选项图标仅作装饰，组 label 为单选组提供无障碍名称。",
  "demo.docsA.segExCompactTitle": "工具栏中的 sm 紧凑密度",
  "demo.docsA.segExCompactWhy": 'size="sm" 将选项高度压到 h-6 以适配密集工具栏，同时不缩小 13px 控件字号。',
  "demo.docsA.segExWrapTitle": "窄侧栏长标签胶囊内横滑",
  "demo.docsA.segExWrapWhy":
    "长标签放进 max-w-xs 窄容器时不再换行成方盒：始终保持单行 rounded-full 胶囊，轨道内部横向滑动；点击或方向键切换时共享液态墨章滑块带着琥珀墨面流动滑入并自动滚入视野。",
  "demo.docsA.segRelSwitch": "立即生效的布尔开关切换，而非多选一。",
  "demo.docsA.segRelRadio": "选项需要融入原生表单标签流时的原生 Radio 替代方案。",
  "demo.docsA.segRelDropdown": "当选项超过约 6 个或需要长标签与浮层菜单时更合适。",
  "demo.docsA.segRelSelect": '带表单字段外观的下拉选择（基于 Dropdown variant="field"），适合表单场景。',
  "demo.docsA.sliderWhen":
    "用于在已知区间内直接拖动调节连续或步进数值（如音量、不透明度）。需要精确键入数值时可搭配 Input。",
  "demo.docsA.sliderVarValue":
    "必填数值（连同必填 min、max），宿主应保持 value 在区间内；仅当 max > min 时进度百分比收敛在 0 到 100 之间。",
  "demo.docsA.sliderVarStep": "step 默认 1，原样传给原生 range input——0.5 这类小数步长或 10 这类粗步长共用同一皮肤。",
  "demo.docsA.sliderVarDisplay":
    '可选右侧等宽读数节点（如 "80%"）。Slider 本身不做数值格式化，display 为 undefined 时不渲染读数节点。',
  "demo.docsA.sliderVarCommit":
    "onCommit 在 pointerup 与 keyup 触发，适合放画布重绘等重操作；onChange 负责高频的轻量实时反馈。",
  "demo.docsA.sliderPropValue": "传给原生滑块输入框的受控数值。值变化时用 Number() 把字符串转成数字后再回调 onChange。",
  "demo.docsA.sliderPropMin": "区间下界；必填——Slider 不提供默认最小值。",
  "demo.docsA.sliderPropMax": "区间上界；必填——即使原生 HTML 默认 max 为 100 也必须显式传入。",
  "demo.docsA.sliderPropStep": "步长增量，透传给原生 input 的 step 属性（默认 1）。",
  "demo.docsA.sliderPropOnChange": "回调收到已 Number() 转换的数字新值，绝不是 DOM ChangeEvent。",
  "demo.docsA.sliderPropLabel":
    "同时设置为原生滑块输入框的 aria-label 与 title 悬停提示；可见标题文字如需展示请由调用方自行渲染。",
  "demo.docsA.sliderPropDisplay":
    "可选右对齐等宽读数节点，只要 display !== undefined 就会渲染（空字符串也会）；省略 display 可彻底隐藏读数列。",
  "demo.docsA.sliderPropDisabled":
    "给原生 range 输入框设置 disabled（阻止交互与 onChange），外层行透明度降至 0.7 而非 0.5，使滑块与轨道保持清晰可读。",
  "demo.docsA.sliderPropCommit":
    "绑定在输入框 onPointerUp 与 onKeyUp 上的可选回调。函数不接收参数，需在闭包中读取最新的受控数值状态。",
  "demo.docsA.sliderPropClass": "通过 cn() 合并到外层 flex 行容器（flex min-w-0 flex-1 items-center gap-3）。",
  "demo.docsA.sliderPropRef":
    'React 19 ref 属性，直接转发到底层 input[type="range"] 元素，可用于调用 focus() 或读取原生 value。',
  "demo.docsA.sliderInhNative":
    "SliderProps 继承 InputHTMLAttributes 并 Omit 掉 value、min、max、onChange、size；其余原生属性（name、form、aria-*、data-*）透传到输入框。",
  "demo.docsA.sliderInhSpreadOrder":
    "调用方 ...rest 在 input 上最先展开，受控属性（value、min、max、onChange、aria-label、style 等）覆盖同名键；style 最后赋值并管理 --range-progress。",
  "demo.docsA.sliderInhFragment":
    'Slider 是包内原生 range 输入框的统一封装，业务侧需要滑块时直接复用，不必另写自定义 input[type="range"]。',
  "demo.docsA.sliderBehRangeSkin":
    "输入框使用 src/tokens/base.css 中的 zj-range 皮肤，轨道、进度填充与滑块均由令牌驱动，适配亮色、暗色与纯黑主题。",
  "demo.docsA.sliderBehProgress":
    "内联样式只写入 --range-progress，数值为 (value-min)/(max-min)*100 收敛在 0–100（max <= min 时为 0），由 CSS 绘制填充段。",
  "demo.docsA.sliderBehLiveVsCommit":
    "onChange 在拖动或按键步进的每次原生 change 时连续触发；onCommit 仅在 pointerup 与 keyup 时触发，适合承载较重更新。",
  "demo.docsA.sliderBehAccessibility":
    '渲染原生 range 输入框（隐式 role="slider"），继承浏览器原生 min/max/step 语义与键盘交互（方向键、Home/End 等），label 同时用作提示。',
  "demo.docsA.sliderMatSummary":
    "由 zj-range 令牌皮肤绘制的原生滑轨搭配可选等宽读数——Slider 自身不绘制卡片或玻璃外壳。",
  "demo.docsA.sliderMatTrack":
    "src/tokens/base.css 中的 .zj-range 皮肤负责 webkit/moz 轨道与滑块样式，并读取内联 --range-progress 绘制填充比例。",
  "demo.docsA.sliderMatReadout":
    "读数节点组合 META 片段与固定最小宽、不收缩、右对齐及 tabular-nums 等宽数字特性，数值变化时不会左右跳动。",
  "demo.docsA.sliderMatNote":
    "Slider 为读数引入 META 片段；.zj-range 是 tokens/base.css 中由令牌驱动的 range 伪元素皮肤。",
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
    "适合按钮触发的单选、多选或筛选下拉列表。若需自由输入文本或键入联想，请改用 Combobox 或 SearchBox。",
  "demo.docsA.ddVarBoxed":
    "默认触发器：h-9 内嵌 INPUT field-optics 方框（text-control 字号、input 闲置态边框），偏紧凑控件密度。",
  "demo.docsA.ddVarField":
    "表单字段外观：h-10 的 INPUT 外壳（最小宽 128px）配聚焦环或错误红边，无匹配选项时占位文字显示为弱色。",
  "demo.docsA.ddVarChip":
    "13px 胶囊触发器，基于 CHIP_OUTLINE 与 CHIP_OUTLINE_IDLE（不是表单输入框）——适合过滤栏与工具栏 chip。",
  "demo.docsA.ddVarBare":
    "无框文字触发器（px-4 py-2 text-control，展开时带 bg-surface-2 底色），可用 underline 加底部激活横条做类标签页切换。",
  "demo.docsA.ddPropValue":
    "受控值字符串。单选按 option.value === value 匹配当前项；多选同样传字符串 value，并配合 isSelected 与 triggerLabel 使用。",
  "demo.docsA.ddPropOptions":
    "按数组顺序渲染的 DropdownOption 列表（含 label 与可选 icon、hint、disabled）。options 为空数组时触发器也会禁用，除非传了 headerExtra 或 footer。",
  "demo.docsA.ddPropOnChange":
    "回调单个被选中的 value 字符串（不是数组或事件对象）。多选模式下由宿主在自己的数组状态中切换该值。",
  "demo.docsA.ddPropVariant": "触发器皮肤家族——只改变触发器外观配方，菜单行与浮层面板样式保持一致。",
  "demo.docsA.ddPropAlign":
    '浮层菜单相对触发器的水平对齐边："start" 对齐起始边缘，"end" 对齐结束边缘，右侧偏移受视口边距约束。',
  "demo.docsA.ddPropMultiple":
    "选择后保持菜单不关闭，每行选中态改由 isSelected 判定，而不再比较 option.value === value。",
  "demo.docsA.ddPropIsSelected":
    "multiple 模式下的成员判定函数：决定每个选项的 aria-selected 与琥珀勾号（不传时各选项默认视为 false）。",
  "demo.docsA.ddPropLabel":
    "触发器的兜底无障碍名称（aria-label 取 ariaLabel ?? label），同时作为挂载到 portal 中的列表名称。",
  "demo.docsA.ddPropAriaLabel": "显式无障碍名称覆盖——与 label 同时传入时优先（accessibleName = ariaLabel ?? label）。",
  "demo.docsA.ddPropTriggerLabel":
    "自定义触发按钮显示内容，替代默认的选中项标签。多选模式下尤其适合用来汇总已选项（如显示已选通道数量）。",
  "demo.docsA.ddPropPlaceholder":
    '未选中项时的兜底触发器文字，回退顺序为 triggerLabel ?? current?.label ?? placeholder ?? value。仅 variant="field" 将占位文字显示为弱色。',
  "demo.docsA.ddPropInvalid":
    "仅作用于 field 变体的错误态：启用 INPUT_INVALID 危险描边与聚焦光环，并抑制展开态原本的琥珀聚焦环。",
  "demo.docsA.ddPropDisabled":
    "给触发按钮设原生 disabled（options 为空且未传 headerExtra、footer 时也会自动禁用）；显式 disabled 让 field 与 boxed INPUT 外壳降为 opacity-40。",
  "demo.docsA.ddPropMinWidth":
    "菜单最小宽度（px）。实际最小宽度取触发器宽度与 minWidth（默认 176）中的较大值，最大宽度不超过视口宽度减去两侧安全边距。",
  "demo.docsA.ddPropIcon":
    "触发器前置图标，优先于当前选中选项自带的 icon（取 icon ?? current?.icon）。选项项本身也可配置 icon 与 hint。",
  "demo.docsA.ddPropOnOpen": "在 openMenu() 内且仅从关闭变为打开时调用一次（关闭或重复渲染不会触发）。",
  "demo.docsA.ddInhOverlay":
    "菜单 portal 挂载顺序为 container ?? overlayMenuHost ?? overlayPanel ?? document.body，自动识别 Modal 或 Drawer 浮层宿主，可用 container 显式覆盖。",
  "demo.docsA.ddInhSlots":
    'headerExtra 与 footer 渲染在选项列表上下方的 role="presentation" 容器中（非选项内容），内部焦点仍被视为位于菜单内部。',
  "demo.docsA.ddInhClassNames":
    "三个独立样式合并点：className 作用于外层 relative 容器，triggerClassName 在展开与收起时都作用于触发按钮，menuClassName 作用于浮动面板。",
  "demo.docsA.ddInhMoreProps":
    "其他可用属性包括 underline（bare 触发器底线）、id（触发器 id）及 align、minWidth 布局参数；任意 DOM 属性不会透传到触发按钮。",
  "demo.docsA.ddBehKeyboard":
    '焦点留在 role="combobox" 触发按钮上，通过 aria-activedescendant 管理高亮。展开后方向键跳过禁用项循环，Home/End 跳首尾可用项，Enter 选中。',
  "demo.docsA.ddBehActiveScroll":
    "高亮项滚动定位只调整菜单自身的 scrollTop，不调用 Element.scrollIntoView，避免连带滚动外层页面导致位置偏移。",
  "demo.docsA.ddBehPlacement":
    "菜单采用 fixed 定位：下方空间不足时向上翻转，高度上限 320px（上翻最低 120px），滚动时按帧跟随重定位，触发器滚出视口或裁剪区时关闭。",
  "demo.docsA.ddBehDismiss":
    "Escape 关闭本菜单而不连带关闭父级对话框。外部点击或聚焦、菜单外非 Ctrl 滚轮、外部触摸滑动及窗口缩放也会关闭；菜单内部滚动不关闭。",
  "demo.docsA.ddBehSelection":
    "单选以 option.value === value 判定选中并在选择后关闭；多选以 isSelected 判定且保持展开。两种模式都回调 onChange(option.value)，禁用项不可选。",
  "demo.docsA.ddMatSummary":
    "下方为内嵌纸面 INPUT 或描边胶囊触发器，上方为浮动玻璃材质菜单——玻璃用于悬浮菜单外壳，正文阅读区保持纸面。",
  "demo.docsA.ddMatField":
    "boxed 与 field 触发器基于内嵌 INPUT 外壳；field 额外使用 h-10 控件高度、INPUT_IDLE 聚焦态与可选的 INPUT_INVALID 危险描边。",
  "demo.docsA.ddMatChip":
    "chip 变体组合 CHIP_OUTLINE 与 CHIP_OUTLINE_IDLE 成 13px 胶囊；bare 变体为纯文字样式，可加一条琥珀色底部横线。",
  "demo.docsA.ddMatMenu":
    "浮动菜单采用 MENU 片段（强玻璃、菜单圆角、紧凑内边距）与 z-90，列表隐藏滚动条，按 openUp 决定玻璃进出动画的起点方向。",
  "demo.docsA.ddMatRow":
    '每个选项是带 role="option" 与 MENU_ROW 皮肤的 bare Button；选中标签字重加粗，提示行用较小弱色文字显示。',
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
    "适合搜索栏与紧凑文本输入，提供 capsule、panel、bare、field 四种形态。基于 TipTap 富文本内核，onChange 回传纯字符串。",
  "demo.docsA.sbVarCapsule":
    '默认搜索胶囊形态：form[role="search"] 包裹圆角纸面外壳、阴影与放大镜图标，右侧带琥珀色主提交圆钮（可用 hideSubmit 隐藏）。',
  "demo.docsA.sbVarPanel":
    "内联过滤条：INPUT 外壳配小尺寸放大镜，无 form 包裹也不渲染建议浮层；仅当传了 onClear 且 value 非空时显示清除按钮。",
  "demo.docsA.sbVarBare":
    "无边框内联输入区，适合放在自带卡片内：默认多行，多行时显示工具栏，内容序列化沿用 TipTap 默认的 markdown 格式。",
  "demo.docsA.sbVarField":
    '通用 field-optics 文本框（单行 min-h-10、多行 min-h-16），支持前后缀插槽与错误环；format 默认 "text"，角色为普通 textbox 且默认无放大镜。',
  "demo.docsA.sbPropValue": "受控文本值——传给 TipTapEditor 的 value，提交时原样作为 onSubmit(query) 的参数。",
  "demo.docsA.sbPropOnChange": "由 TipTapEditor 以序列化字符串回调（不是事件；非 markdown 格式时也不会夹带 HTML）。",
  "demo.docsA.sbPropVariant": "外观配方——决定外壳类、singleLine/toolbar 默认值、内部 ARIA role 以及是否允许建议浮层。",
  "demo.docsA.sbPropOnSubmit":
    "以当前字符串 value 触发：单行或 panel、capsule 按 Enter 提交，多行 bare/field 用 Cmd/Ctrl+Enter（Shift+Enter 换行），或点击胶囊提交按钮。",
  "demo.docsA.sbPropPlaceholder":
    '透传给 TipTapEditor 的占位文字，按 placeholder ?? (isField ? "" : t("search.placeholder")) 解析，因此 field 默认无占位。',
  "demo.docsA.sbPropLabel":
    '无障碍名称，作为 contenteditable 区域与 TipTap 输入的 aria-label，默认取本地化词条 t("search.inputLabel")。',
  "demo.docsA.sbPropHideSubmit":
    "仅作用于 capsule 变体：隐藏琥珀色主提交圆钮，并把表单从固定 h-12 大边距改为紧凑的 py-2 内边距。",
  "demo.docsA.sbPropOnClear":
    '自定义清除回调：传入后点击清除调用 onClear() INSTEAD of onChange("")，宿主需在其中清空状态；未传时调用 onChange("") 并重新展开建议。两者都会重新聚焦输入框。',
  "demo.docsA.sbPropSuggestions":
    '非 panel 变体的建议列表数据。仅当数组非空或传了 footer 时才展开浮层；variant="panel" 不渲染建议浮层。',
  "demo.docsA.sbPropOpen":
    "受控建议浮层展开状态（生效值为 open ?? innerOpen）。非受控时非 panel 且未禁用聚焦即展开，焦点移出组件与浮层后收起。",
  "demo.docsA.sbPropOnOpenChange": "每当内部请求切换展开态 setOpen(next) 时触发（仅非受控时才同步修改内部状态）。",
  "demo.docsA.sbPropActiveIndex":
    "受控高亮下标（默认 -1 不高亮任何项）。省略时由内部管理：方向键循环移动并同步 aria-activedescendant，Enter 先选中高亮建议行再回退到 onSubmit。",
  "demo.docsA.sbPropOnSuggestionSelect":
    "选中建议行后的附加回调。pick() 总是先执行 onChange(suggestion.value) 并关闭浮层，随后再调用 onSuggestionSelect(suggestion)。",
  "demo.docsA.sbPropInvalid":
    '将聚焦外壳样式切换为 INPUT_INVALID 危险边框与光环，并在可编辑内容区域设置 aria-invalid="true"。',
  "demo.docsA.sbPropDisabled":
    "禁用编辑器输入（editable=false），阻止提交与建议自动展开，并给非 bare 外壳加上禁止指针事件与半透明效果。",
  "demo.docsA.sbPropSingleLine":
    "覆盖透传给 TipTapEditor 的 singleLine 模式。默认值为 !isBareVariant：capsule、panel、field 为 true，bare 为 false。",
  "demo.docsA.sbPropFormat":
    '透传给编辑器的内容格式，解析为 format ?? (isField ? "text" : undefined)：field 默认纯文本，bare 默认保持 markdown。',
  "demo.docsA.sbPropPrefix":
    '前置图标插槽，仅在 variant="field" 时生效。capsule 与 panel 固定显示内置搜索图标，bare 不渲染前置图标槽。',
  "demo.docsA.sbPropSuffix":
    "所有变体中共用的后缀插槽，位于清除与提交按钮之前；外层容器不收缩，内部子级 svg 统一按 16px 尺寸显示。",
  "demo.docsA.sbInhTipTap":
    '基于 TipTapEditor：非 field 变体设 role="searchbox"，field 保持 textbox；默认 autoCapitalize="none"、spellCheck={false} 与 aria-label，editableProps 最后展开。',
  "demo.docsA.sbInhPassThrough":
    "SearchBox 将 onKeyDownCapture、onKeyDown、editableRef、ghostText、toolbar、compact、dense、maxHeight、id、footer 等透传给 TipTapEditor；footer 渲染在建议浮层内。",
  "demo.docsA.sbInhLabels":
    "文案默认取 useZjT 词条（searchbox.clear、searchbox.submit、searchbox.suggestions）；panelMaxHeight 默认 384，dense=false、ghostText=null。",
  "demo.docsA.sbBehIme":
    "输入法组合期间（isComposing 或 keyCode 为 229）、事件已拦截、禁用或未传 onSubmit 时 Enter 不触发提交，避免误发未上屏文字。",
  "demo.docsA.sbBehLastSuggestions":
    "通过 ref 缓存最近一次非空建议列表，使 Popover 退出动画期间仍有内容可渲染，避免关闭瞬间闪现空白面板。",
  "demo.docsA.sbBehMouseDown":
    '建议行为 role="listbox" 内带 role="option" 的按钮（tabIndex={-1}）。在 onMouseDown 时阻止默认行为并提交选择，避免编辑器先失焦关闭浮层。',
  "demo.docsA.sbBehRowContent":
    "每条建议行可带 36px 方形缩略图（加载失败回退为搜索图标），右侧为单行省略的 title（缺省用 label）及可选的弱色副标题。",
  "demo.docsA.sbMatSummary":
    'SearchBox 输入外壳采用光学 INPUT 纸面材质；建议浮层通过 Popover variant="strong" 使用浮动玻璃与 MENU_ROW 选项行。',
  "demo.docsA.sbMatInput":
    "INPUT 片段为 capsule、panel 与 field 提供 field-optics 内嵌纸面与边框外壳；capsule 再覆盖为 rounded-full 全圆角。",
  "demo.docsA.sbMatFocus":
    "INPUT_FOCUS_WITHIN 提供边框与底色过渡及琥珀聚焦环；invalid 时替换为 INPUT_INVALID 并叠加危险色聚焦光环。",
  "demo.docsA.sbMatRow":
    "MENU_ROW 负责每个建议选项行的基础外观；高亮行额外加 bg-surface-2/60 并设置 aria-selected=true。",
  "demo.docsA.sbMatNote":
    '列出的片段由 SearchBox.tsx 直接引用；建议浮层容器本身的材质来自 Popover 的 variant="strong"，而非 SearchBox 自身类名。',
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
    "用于在正文、菜单或命令标签中展示按键与快捷键提示。纯展示且不可交互，可点击操作请使用 Button 或菜单项。",
  "demo.docsA.kbdVarSpan": "默认元素：内联 <span>——放在按钮、菜单行与标题内都安全，不强制使用语义 <kbd> 标签。",
  "demo.docsA.kbdVarKbd": '通过 as="kbd" 输出语义 <kbd> 元素，视觉配方完全一致——文档正文描述真实键盘输入时优先使用。',
  "demo.docsA.kbdPropChildren": "渲染在 span/kbd 元素内的按键符号或文字（每个物理按键一个 Kbd）。",
  "demo.docsA.kbdPropAs": '渲染的标签名："span"（默认）或语义 "kbd"——两者类名与样式完全相同。',
  "demo.docsA.kbdPropClass": "在键帽类之后通过 cn() 合并——可干净地覆盖内边距、颜色或阴影工具类。",
  "demo.docsA.kbdInhProps":
    "KbdProps 为封闭接口（children、className、as），不继承 HTMLAttributes：onClick、style、id 与 aria-* 会被 TS 拒绝；需要布局属性时请外包 span。",
  "demo.docsA.kbdInhKeycap":
    "键帽皮肤组合 MONO_CHIP 与 rounded-field、bg-surface、px-1.5、shadow-keycap，cn() 以方角语义圆角和内边距覆盖胶囊默认值。",
  "demo.docsA.kbdInhClose": "Kbd 是 atoms 层轻量展示封装，设计上保持精简；避免将 Kbd 互相嵌套，或用它包裹可交互控件。",
  "demo.docsA.kbdBehShadow":
    "shadow-keycap 是 cn.ts 阴影分组中登记的令牌阴影，与 className 里的 shadow-card、shadow-pop 等阴影覆盖可正确合并。",
  "demo.docsA.kbdBehComboSeparators":
    "Kbd 原样渲染内容、不自动添加加号分隔符。组合快捷键应通过 Hotkey 并排渲染多个键帽并以间距分隔，不要塞进单个键帽。",
  "demo.docsA.kbdBehSemantic":
    'as="kbd" 只把标签换成语义化 kbd（表示键盘输入），CSS 类不变，同一行混用 span 与 kbd 也不会造成基线错位。',
  "demo.docsA.kbdMatSummary":
    "键帽使用不透明纸面（bg-surface + border-line）配实体底部键影（shadow-keycap）——实心小键帽，不用半透明玻璃。",
  "demo.docsA.kbdMatMono":
    "MONO_CHIP 提供等宽小字与细描边基底，Kbd 用 rounded-field 覆盖胶囊圆角，再叠加纸面底色与底部键影 shadow-keycap。",
  "demo.docsA.kbdMatNote":
    "MONO_CHIP 从 @hezhijie0327/zjdesign/styles 导出；rounded-field 与 shadow-keycap 是在 cn.ts 注册的令牌工具类。",
  "demo.docsA.kbdExSeqTitle": "正文中的语义 kbd 按键序列",
  "demo.docsA.kbdExSeqWhy": 'as="kbd" 赋予真实键盘输入正确的语义标签，各物理按键各占一枚键帽。',
  "demo.docsA.kbdExComboTitle": "Hotkey 并排组合键帽",
  "demo.docsA.kbdExComboWhy":
    "Hotkey 将 keys 数组中的每个按键渲染为独立的相邻 Kbd 键帽，仅以间距分隔（不加加号），修饰键排在前面。",
  "demo.docsA.kbdRelLabelKey": "设置项左侧标签配右侧快捷键组合的 LabelWithKey 组件。",
  "demo.docsA.kbdRelButton": "外观像按键但需要真正响应点击动作时改用 Button。",
  "demo.docsA.kbdRelTooltip": "配合 IconButton 工具提示展示快捷键提示的 Tooltip。",
  "demo.docsA.kbdRelBadge": "用于非键盘元数据的状态/计数胶囊（支持 tone 与实底/描边变体）。",
  "demo.docsA.copyWhen":
    "用于把命令、API 密钥或链接等文本复制到剪贴板。内置剪贴板写入、权限失败处理与复制反馈，无需重复封装。",
  "demo.docsA.copyVarIcon":
    "默认纯图标形态：IconButton 外观内放 16px Copy 图标，在复制反馈窗口内切换为绿色 Check 对勾。",
  "demo.docsA.copyVarPill": "bare Button 叠加 OUTLINE_PILL 描边胶囊外观，带前置图标与可见文字，适合独立的复制操作行。",
  "demo.docsA.copyVarSwap":
    "默认 swap 反馈在 feedbackMs（默认 1600ms）内保持 Check 图标，并将胶囊描边与文字染成成功色令牌。",
  "demo.docsA.copyVarToast":
    'feedback="toast" 时关闭本地图标切换计时，改为弹出成功 toast 提示，适合异步生成文本再导出的场景。',
  "demo.docsA.copyPropValue":
    "要复制的字符串或返回字符串的同步/异步取值函数。组件先 await 取值结果再写剪贴板；函数抛错或返回拒绝视为复制失败。",
  "demo.docsA.copyPropVariant":
    '两种形态的判别字段：省略或传 "icon" 为纯图标分支（接受 IconButton 属性），传 "pill" 为文字胶囊分支（接受 icon、text）。',
  "demo.docsA.copyPropLabel":
    '无障碍名称（默认取 t("copy.idle")）。pill 形态下若未传 text 也作为可见文字兜底；设置 copiedLabel 且处于复制反馈期时 aria-label 切换为该文案。',
  "demo.docsA.copyPropCopiedLabel":
    "copied=true 期间显示的临时文案：同步更新两种形态的 aria-label 与胶囊可见文字，纯图标形态额外加 sr-only 文本。",
  "demo.docsA.copyPropFeedback":
    '成功反馈方式："swap" 在 feedbackMs 内切换图标或文字，"toast" 弹出提示。复制失败无论选哪种都统一用 toast 提示。',
  "demo.docsA.copyPropFeedbackMs":
    "swap 模式下 copied=true 状态持续的毫秒数。连续快速点击会先清除旧定时器再重新计时，反馈不会因连点提前消失。",
  "demo.docsA.copyPropToastText":
    'feedback="toast" 时成功提示的文案（默认取 t("copy.copied")）；swap 切换模式下不使用。',
  "demo.docsA.copyPropText":
    "仅 pill 可用的可见文字：空闲时显示 text ?? resolvedLabel，copied 且设了 copiedLabel 时显示 copiedLabel；icon 分支中类型为 never。",
  "demo.docsA.copyPropIcon":
    "仅 pill 可用的前置图标覆盖（默认 16px Copy 图标）；copied 期间无论自定义图标为何都替换为 Check 图标，icon 分支类型为 never。",
  "demo.docsA.copyInhIconBranch":
    "icon 分支继承 IconButton 的 size、disabled、shape、dot 等属性（剔除 label、children、onClick、value），点击与内容由 CopyButton 接管。",
  "demo.docsA.copyInhPillBranch":
    'pill 分支组合 CopySharedProps 与 Button 属性（剔除 label、children、onClick、value、variant），另加 variant="pill" 及可选 icon、text。',
  "demo.docsA.copyInhClipboard":
    "通过 useCopy 调用 navigator.clipboard.writeText(text) 写入剪贴板（无旧版 execCommand 兜底）；非安全上下文或权限被拒会走失败提示。",
  "demo.docsA.copyBehFailure":
    '复制失败（权限被拒或异步取值函数抛错）时 useCopy 返回 false，CopyButton 随即弹出 toast(t("copy.failed"), "danger")。',
  "demo.docsA.copyBehCopiedIcon":
    "copied 为 true 时，两种形态的主图标都切换为绿色对勾 Check；pill 形态还额外加上绿色描边与文字色。",
  "demo.docsA.copyBehTiming":
    'feedback="toast" 时给 useCopy 传 0ms 重置时长，copied 状态立即复位，使图标与胶囊外观保持稳定、仅由 toast 提示成功。',
  "demo.docsA.copyBehToasterHost":
    "要让 toast 通知真实可见，宿主应用根部必须挂载 Toaster 组件（包导出 Toaster 与全局 toast 总线）。",
  "demo.docsA.copyMatSummary":
    "CopyButton 直接沿用 Button 与 IconButton 材质而不另造外壳：胶囊款用描边纸面胶囊，纯图标款用标准 IconButton 外观。",
  "demo.docsA.copyMatPill":
    "胶囊外观在 bare Button 上组合 OUTLINE_PILL 与纸面底色、内边距覆盖，copied 期间切换为成功色描边与文字。",
  "demo.docsA.copyMatIcon":
    "纯图标形态把 className 直接交给 IconButton，悬停、按压、禁用状态与尺寸几何都由 IconButton 自身的 variant 与 size 决定。",
  "demo.docsA.copyMatNote":
    "OUTLINE_PILL 是 CopyButton.tsx 导入的片段；已复制态着色使用 text-ok 与 border-ok 语义令牌。",
  "demo.docsA.copyExIconTitle": "行内代码配复制图标",
  "demo.docsA.copyExIconWhy": '默认 icon 变体配合 size="sm" 放在等宽代码片段旁——紧凑不抢布局宽度，适合标题栏与代码行。',
  "demo.docsA.copyExPillTitle": "带命令与反馈文字的 pill 复制",
  "demo.docsA.copyExPillWhy":
    'variant="pill" 组合 text、自定义 icon 与 copiedLabel，让用户同时看到命令上下文与明确的“已复制”确认。',
  "demo.docsA.copyExToastTitle": "异步取值加 toast 反馈",
  "demo.docsA.copyExToastWhy":
    'value 传取值函数可在点击时按需生成导出文本，再配合 feedback="toast" 与 toastText 用轻提示确认而不闪烁按钮图标。',
  "demo.docsA.copyRelButton": '通用命令按钮——CopyButton 的 pill 形态内部正是组合 Button variant="bare"。',
  "demo.docsA.copyRelIconBtn": "纯图标触发器基座——CopyButton 的 icon 形态内部组合 IconButton。",
  "demo.docsA.copyRelToast": "在应用根部挂载一次 Toaster，让 toast 模式的复制反馈可见。",
  "demo.docsA.copyRelCodeCard": "头部已内置面向代码复制的 CopyButton 的代码块组件。",
  "demo.docsA.accWhen":
    "用于把常见问题、设置分组等次级内容折叠在标题行下方，支持单开或多开。自带卡片外壳，可直接放在页面上。",
  "demo.docsA.accVarSingle":
    "非受控单开默认展开第一项（取 defaultValue ?? 首项 id）；点击已展开项会将其收起（open 变为空字符串，允许全部收起）。",
  "demo.docsA.accVarMultiple":
    "未传 defaultValue 时把非受控初始展开值设为 []。后续切换由当前状态是字符串还是数组决定，因此多开时请配合数组 defaultValue。",
  "demo.docsA.accVarExtra":
    "每项标题与箭头之间的附加插槽（放计数胶囊等）。建议放非交互内容；若内部可点击需自行阻止冒泡以免触发展开切换。",
  "demo.docsA.accVarUnmount":
    "默认收起后面板仍保留挂载（重开即时、内部状态保留）；传 true 则在 Collapse 收起过渡结束后卸载内容。",
  "demo.docsA.accPropItems":
    "按顺序排列的折叠项。每项需唯一字符串 id（用于 DOM id 与展开状态）、title 与 content，可选 extra 与 disabled。",
  "demo.docsA.accPropValue": "受控展开 id（字符串）或展开 id 数组。传入后不再更新内部状态，只回调 onValueChange。",
  "demo.docsA.accPropDefaultValue": '非受控初始展开状态。省略时 multiple 默认 []，单开默认 items[0]?.id ?? ""。',
  "demo.docsA.accPropOnValueChange":
    '展开状态变化回调，参数为字符串或字符串数组；处理函数内可用 typeof next === "string" 收窄当前模式。',
  "demo.docsA.accPropMultiple":
    "开启非受控初始多开语义。实际展开值的结构由 value/defaultValue 是字符串还是数组决定，多开时请传数组形式的 defaultValue 以明确类型。",
  "demo.docsA.accPropUnmountAfterHide": "透传给 Collapse：false 收起后保留挂载；true 折叠过渡完成后卸载面板内容。",
  "demo.docsA.accPropClassName": "通过 cn() 合并到外层 CARD + DIVIDE_LIST 容器上。",
  "demo.docsA.accInhHeaderBtn":
    '标题行基于 Button variant="bare"（type="button"），自带 aria-expanded 与指向 panelId 的 aria-controls，无需在外部另写标题按钮。',
  "demo.docsA.accInhCollapse":
    '面板由 Collapse 渲染，带 role="region" 与 aria-labelledby 指向标题 id，并通过 useId 实例前缀避免同页多个面板 id 冲突。',
  "demo.docsA.accInhClosedProps":
    "AccordionProps 为封闭接口，不展开原生 div 属性。布局样式通过 className 覆盖，单项禁用通过 item.disabled 设置。",
  "demo.docsA.accBehSingleToggle":
    "单开模式下点击已展开项会将其收起（next 为空字符串）。多开模式把新展开项追加到 open 数组末尾，数组顺序反映点击先后顺序。",
  "demo.docsA.accBehDisabled":
    "禁用标题设置原生 disabled 与半透明样式，并在 onClick 内再次检查 item.disabled，键盘与程序化触发均不会切换展开态。",
  "demo.docsA.accBehChevron":
    "右侧 ChevronDown 箭头在展开时以过渡旋转 180°；标题行只过渡悬停背景色，标题本身不做高度展开动画。",
  "demo.docsA.accMatSummary":
    "抬升的不透明纸面卡片（CARD）以细线分隔各行，标题行是扁平 bare Button，不使用玻璃材质或指针追光。",
  "demo.docsA.accMatCard": "外层容器片段：rounded-card border border-line bg-surface paper-optics shadow-card。",
  "demo.docsA.accMatDivide": "外层片段：divide-y divide-line/70 在相邻项之间添加细分隔线（每项外包一层 div）。",
  "demo.docsA.accMatNote":
    "Accordion.tsx 从 styles/fragments.ts 引入 CARD 与 DIVIDE_LIST；面板正文内边距与文字颜色由组件内联工具类给出。",
  "demo.docsA.accRelCollapse": "Accordion 每个面板内部就是 Collapse；单个折叠区或自定义触发布局可直接用 Collapse。",
  "demo.docsA.accRelSection": "当区块内容应常显而非折叠时，用 SectionHeading 组织页面标题层级。",
  "demo.docsA.accRelList": "带前置/尾部插槽和可选整行点击的平铺列表，而非折叠面板。",
  "demo.docsA.accExFaqItemsTitle": "带附加槽的非受控 FAQ",
  "demo.docsA.accExFaqItemsWhy": "单开默认展开首项，标题与箭头之间带 extra 元信息胶囊，禁用项忽略点击。",
  "demo.docsA.accExControlledMultiTitle": "受控多开数组",
  "demo.docsA.accExControlledMultiWhy":
    '传入数组 value，并用 typeof value === "string" 收窄回调参数，保证宿主状态始终是 string[]。',
  "demo.docsA.statWhen":
    "用于展示单个核心指标（大号衬线数字配可选等宽单位、变化幅度与说明标签）。在 value 中传入 AnimatedNumber 可实现数字补间。",
  "demo.docsA.statVarInk": "默认数值颜色：text-ink（纸面上的墨色文字）。",
  "demo.docsA.statVarAccent": "琥珀色数值：text-accent，用于一组指标中的主打或高亮项。",
  "demo.docsA.statVarUnit":
    "渲染在主数值之后同一行内，字号更小（text-sm）等宽弱色并带 ms-1 左间距，让单位在视觉上从属于数字。",
  "demo.docsA.statVarDelta":
    "主数值下方的无样式小字容器（text-xs，mt-1），颜色与样式由内部自定义节点决定，负值不会自动标红。",
  "demo.docsA.statPropValue":
    '主数值内容。直接传 number 时原样输出、不做千分位分组；需要千分位或补间动画时请传预格式化字符串（如 "12,845"）或 AnimatedNumber 节点。',
  "demo.docsA.statPropLabel":
    "位于指标块最底部的说明文字（小号弱色），排在主数值与单位、delta 之后，读屏与视觉顺序一致。",
  "demo.docsA.statPropUnit":
    "主数值旁的单位后缀（如 ms、tokens），单独使用较小常规字重等宽弱色样式，不继承大号衬线数字的字重与字号。",
  "demo.docsA.statPropDelta":
    "数值与 label 之间的可选趋势行。颜色类由调用方完全控制，Statistic 自身不内置涨跌配色逻辑。",
  "demo.docsA.statPropTone": "只作用于主数值字色（text-ink 或 text-accent）；单位、delta 与 label 保持各自固定的颜色。",
  "demo.docsA.statPropClassName": "合并到外层 min-w-0 div 上——配合 grid 布局与 min-w-0 构建自适应指标行。",
  "demo.docsA.statInhNoCard":
    "Statistic 不绘制卡片外壳或边框（仅一个带文字的 min-w-0 div）——按场景自行在外层包卡片或网格容器。",
  "demo.docsA.statInhFontScale":
    "主数值在内部 p 元素上固定为 text-3xl 粗衬线与等宽数字；根节点 className 改不到内部字号，跨指标行对齐建议保持默认尺寸。",
  "demo.docsA.statBehOrder":
    "DOM 顺序为：<p> 主数值（数值+单位 span）→ 可选 <p> delta → 可选 <p> label。读屏器与视觉流均先读数值再读下方说明标签。",
  "demo.docsA.statBehSlots":
    "value、label、unit 与 delta 均接收 ReactNode 并按真值判断渲染：数字 0 正常显示，而 unit、delta 或 label 传空字符串则不渲染。",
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
    "用于排列结构一致的纵向紧凑行，可带前置图标、标题、描述与尾部信息；开启 loop 后变为 iOS 风格的无限循环滚轮选择器（TimePicker 即由它组成）。需拖拽排序用 SortableList，多列数据表用 ProTable。",
  "demo.docsA.listVarCard":
    "默认外观：外层套 CARD 卡片外壳（overflow-hidden）；非 loop 模式另带 DIVIDE_LIST 细分隔线。",
  "demo.docsA.listVarNoCard":
    "去掉 CARD 卡片外壳，只留带 className 的普通 div——嵌入已有边框面板或作为组合选择器的一列时避免双重边框。",
  "demo.docsA.listVarOnClick":
    '非 loop 模式下，带 onClick 的项渲染为整宽 Button variant="bare" 行；不带 onClick 的项渲染为普通 div 行。',
  "demo.docsA.listVarSlots":
    "非 loop 模式下，leading 与 trailing 是弹性标题/描述区两侧的 ReactNode 插槽（头像、Favicon、Meta、Badge 均可）。",
  "demo.docsA.listVarLoop":
    "无限纵向滚轮：40px 行高、奇数可见行数（默认 5 行），一条共享的居中 accent-soft 选择带与 anime.js 弹簧吸附。配合 value 或 defaultValue、label 与 onValueChange 使用。",
  "demo.docsA.listPropItems":
    "行模型列表，id 字符串需保持唯一。非 loop 行以 item.id 作 key 并单行截断标题/描述；loop 模式按 item.id 匹配 value，并在 40px 行内渲染 item.title。",
  "demo.docsA.listPropCard":
    "为 true 时外层包裹带 overflow-hidden 的 CARD 卡片容器（含 loop 滚轮）并合并 className；为 false 时只渲染带 className 的普通 div。",
  "demo.docsA.listPropClassName": "当 card=true 时加在外层卡片容器上；card=false 时加在外层普通 div 上。",
  "demo.docsA.listPropLoop":
    "切换到内部 LoopList 无限滚轮（不进入任何 barrel 导出），使用原生纵向 scrollTop、3 份 items（3N 行 DOM）、跨段无声取模回绕与居中吸附。loop 为 false 时非循环 DOM 与原先完全一致。",
  "demo.docsA.listPropValue":
    "loop 模式下的受控选中项 item.id（按 item.id 匹配而非数组下标）。外部修改 value 时用 anime.js 弹簧滚到最近的同模槽位居中，动效关闭时立即落位。",
  "demo.docsA.listPropDefaultValue":
    "非受控 loop 模式的初始选中 item.id，挂载时读取一次并在绘制前把中间副本槽位居中。后续点击、键盘步进与滚动吸附落定时更新内部选中态。",
  "demo.docsA.listPropOnValueChange":
    "loop 模式回调，参数为 (id, { source })。source 取值：click（点击行时同步发出，含克隆行）、keyboard（ArrowUp/ArrowDown/Home/End）或 scroll（90ms 滚动停止防抖与弹簧落定后发出，相对上次提交 id 去重）。",
  "demo.docsA.listPropLabel":
    "loop 模式 role=listbox 滚动容器的无障碍 aria-label。中间副本选项的 aria-label 为 label + 空格 + text（text 取字符串 item.title，否则 item.id）；两侧克隆行带 aria-hidden 且无 role=option。",
  "demo.docsA.listPropVisibleRows":
    "loop 模式可见行数（默认 5）。非有限数回退为 5，其余向下取整、最小 3 行、偶数向上取为奇数（4 变 5）。可视区高度为归一化行数 × 40px。",
  "demo.docsA.listInhRowFragment":
    "非 loop 的可点击与静态行共用 LIST_ROW（含 hover:bg-surface-2）。loop 行是独立的 40px flex 行（h-10、rounded-none），不使用 LIST_ROW。",
  "demo.docsA.listInhBody":
    "非 loop 行放在 DIVIDE_LIST 容器内，由 div/span/Button 组成。loop 模式渲染带一条居中选择带的 role=listbox 原生滚动容器，中间副本为 role=option 按钮。",
  "demo.docsA.listBehTruncate":
    "非 loop 模式下，标题与描述都放在可收缩的弹性文本容器内并各自单行省略截断，超长内容显示省略号而不换行撑高行高。",
  "demo.docsA.listBehDisabled":
    "非 loop 禁用行在按钮上设原生 disabled（可点击）或应用 opacity-40（静态）。loop 模式下 item.disabled 会在中间副本 Button 上设原生 disabled，并阻止该行被点击或键盘选中。",
  "demo.docsA.listBehLoopWheel":
    "loop 滚动容器固定行高 ROW_H = 40px、overflow-y auto、overscroll-behavior contain、touch-action pan-y、上下渐隐 mask-image，中央叠加一条共享选择带（rounded-field bg-accent-soft/80、上下 border-accent/20 描边）。选中文字为 text-accent font-semibold，邻近平行行为 text-ink，远端行为 text-ink-3（全部实色 token，不用透明度压字）。挂载时直接设 scrollTop = (slot - padRows) * 40 居中，绝不调用 scrollIntoView。",
  "demo.docsA.listBehLoopKeyboard":
    "loop 选项采用 roving tabIndex（当前选中/光标项为 0，其余为 -1）。ArrowDown/ArrowUp 按 N 取模环绕并跳过禁用项，Home/End 跳到首/尾可用项；立即发出 { source: keyboard } 并用弹簧滚到最近槽位。Escape 原样冒泡关闭外层 Popover。吸附动画统一走 animejs/animation 的 animate，配合 createMotionSpring(MOTION_SPRINGS.settle) 与 motionSpeedFactor()；useMotionAllowed() 为 false 时直接写 scrollTop 落位，零补间。",
  "demo.docsA.listMatSummary":
    "非 loop 模式为不透明纸面 CARD 外壳加发丝分隔行；loop 模式为干净的纸、墨、琥珀配色，中央平铺暖色 accent-soft 选择带（无金属圆筒拟物、无逐行胶囊）。",
  "demo.docsA.listMatCard":
    "默认外层卡片外壳（圆角、描边、纸面背景与光学层、卡片阴影）加 overflow-hidden，行模式与 loop 卡片模式共用。",
  "demo.docsA.listMatDivide": "非 loop 内部行栈片段：在行容器之间绘制 divide-y divide-line/70 分隔线。",
  "demo.docsA.listMatRow": "非 loop 每行的内边距、flex 布局与悬停底色；可点击行额外追加 w-full text-left。",
  "demo.docsA.listMatScrollbars":
    "SCROLLBAR_NONE（[scrollbar-width:none] [&::-webkit-scrollbar]:hidden）由 LoopList 应用到原生 overflow-y 滚动容器上，滚轮与触摸滚动可用但不显示滚动条。",
  "demo.docsA.listMatNote":
    "List.tsx 从 styles/fragments.ts 引入 CARD、DIVIDE_LIST、LIST_ROW 用于非 loop 行；内部 LoopList.tsx 引入 SCROLLBAR_NONE，居中 accent-soft 选择带与渐隐全部由工具类与内联样式完成。",
  "demo.docsA.listRelSortable": "支持拖拽手柄和键盘移动按钮的可排序列表。",
  "demo.docsA.listRelDesc": "键值标签/值对展示，而非标题加描述行。",
  "demo.docsA.listRelAvatar": "List 用户行的常用 leading 头像搭档。",
  "demo.docsA.listExInteractiveRowsTitle": "带前置与尾部插槽的可点击行",
  "demo.docsA.listExInteractiveRowsWhy":
    "带 onClick 的行渲染为真实按钮并更新选中 id 读数；禁用行同时被指针与键盘跳过。",
  "demo.docsA.listExCardlessPanelTitle": "嵌在自定义面板内的无卡片列表",
  "demo.docsA.listExCardlessPanelWhy": "card={false} 避免在工具栏、抽屉分区或已有描边容器内再叠一层卡片边框。",
  "demo.docsA.metaWhen":
    "用于展示发布时间、阅读时长、标签等行内辅助信息，以等宽字体排布并在窄屏自然换行。多行结构化键值记录请用 Descriptions。",
  "demo.docsA.metaVarLabel":
    "传入 item.label 时以 text-ink-3 渲染在值之前（间距 gap-1.5），而 item.value 用更亮的 text-ink-2 突出。",
  "demo.docsA.metaVarBare": "省略 label 即为纯值模式（日期、数量、#标签）——容器内完全不生成 label 节点。",
  "demo.docsA.metaPropItems":
    "有序的元信息项数组，每项含必填 value 与可选 label（ReactNode），内部按数组下标作 key；适合静态信息，不建议放带状态的输入框。",
  "demo.docsA.metaPropClassName": "在 META 片段之后通过 cn() 合并到外层 flex 容器——可覆盖字号或追加外边距。",
  "demo.docsA.metaInhFragment":
    "外层容器合并 META 片段（等宽小号弱色文字）与 flex-wrap 布局类及 className，内部文本节点只覆盖字色以区分标签与数值。",
  "demo.docsA.metaInhSemantics":
    "只渲染普通 div 与 span（不生成 dl 或 time 标签）。需要机器可读日期时间时，可在 value 节点内自行包 time 并写 dateTime。",
  "demo.docsA.metaBehWrap":
    "外层使用 flex-wrap 配合横向 gap-x-4、纵向 gap-y-1 间距，长元信息列表在窄屏下按项整齐换行而不溢出。",
  "demo.docsA.metaBehLabels":
    'label 文本节点仅在 item.label 为真值时渲染，传空字符串 label="" 的效果等同于省略 label 属性。',
  "demo.docsA.metaMatSummary": "纯等宽字体排在透明背景上——Meta 只是排版级元信息层，没有底色或边框。",
  "demo.docsA.metaMatMono": "共享片段（font-mono text-xs text-ink-3），也可从 styles 单独引入做纯文本元信息说明。",
  "demo.docsA.metaMatNote": "Meta.tsx 直接引入 META 片段；如需适配特殊底色可在 className 中覆盖整体文字色。",
  "demo.docsA.metaRelElapsed": "自动走时的时长文本，可放进 Meta 的 value 插槽。",
  "demo.docsA.metaRelStat": "大号衬线 KPI 数字展示，而非紧凑行内等宽事实。",
  "demo.docsA.metaRelTag": "当元信息项是可移除的筛选胶囊时改用 Tag。",
  "demo.docsA.metaExArticleFactsTitle": "标签-值与纯值混排的元信息",
  "demo.docsA.metaExArticleFactsWhy": "label+value 项与纯值项混排在一条可换行的等宽元信息条内，无任何卡片外壳。",
  "demo.docsA.descWhen": "用于只读键值详情（如版本、配置项），以语义化 dl/dt/dd 结构渲染，列数断点随容器宽度自动调整。",
  "demo.docsA.descVarOne": "任意容器宽度下都是单列（grid-cols-1）——适合窄抽屉、侧栏或长文本值。",
  "demo.docsA.descVarTwo": "默认：容器宽度低于 @sm 时为 1 列，达到 @sm 后为 @sm:grid-cols-2。",
  "demo.docsA.descVarThree": "三档自适应：窄容器 1 列，@sm 起 2 列，@lg 起 3 列（均按容器宽度查询而非视口）。",
  "demo.docsA.descVarBordered":
    "默认描边样式在 dl 上绘制外边框、圆角与行间分隔线；bordered={false} 移除外框与分隔线，改用纵向间距。",
  "demo.docsA.descPropItems": "按阅读顺序排列的标签/值对。超长 URL 或连续字符串会在 dd 内通过 break-words 折行。",
  "demo.docsA.descPropColumns":
    "宽容器档位下的列数（字面量 1、2 或 3，其他数字报类型错误）。除 columns={1} 恒为单列外，其余在 @sm 断点以下均塌缩为单列。",
  "demo.docsA.descPropBordered":
    "切换外框样式：默认使用带外边框、圆角与行顶分隔线的台账网格；设为 false 去掉外框与行线，改用纵向间距分隔。",
  "demo.docsA.descPropClassName":
    "通过 cn() 合并到 <dl> 元素上（不是外层容器——外层固定为 w-full min-w-0 @container）。",
  "demo.docsA.descInhContainer":
    "@container 放在外层 w-full min-w-0 容器上，列数与 @sm/@lg 查询作用在内层 dl 上，避免尺寸包含把弹性项 dl 的固有宽度压成 0。",
  "demo.docsA.descInhCellPair":
    "每项是一个 flex 行容器，dt 标签与 dd 值在同一单元格内左右并排而非上下堆叠；dd 在 @sm 断点从右对齐切换为左对齐。",
  "demo.docsA.descBehAlign":
    "值节点 dd 在窄容器下右对齐（text-end），到达 @sm 容器宽度断点后切换为起始端对齐（@sm:text-start）。",
  "demo.docsA.descBehFirstRow":
    "带边框模式按列数通过容器查询（@sm、@lg 断点）去除首行顶部分隔线，避免内部细线与外框重叠成双线。",
  "demo.docsA.descRelTable": "带列头的多行表格式记录，替代键值对 dl。",
  "demo.docsA.descRelPro": "带排序与分页的表格数据集。",
  "demo.docsA.descRelMobile": "在窄屏手机面板布局中搭配 columns={1} 的描述列表。",
  "demo.docsA.descExBorderedLedgerTitle": "双列描边台账",
  "demo.docsA.descExBorderedLedgerWhy": "默认 columns={2} 描边样式，长许可证文本通过 break-words 折行而不撑宽列轨道。",
  "demo.docsA.descExPlainThreeColTitle": "无描边三列排布",
  "demo.docsA.descExPlainThreeColWhy":
    "bordered={false} columns={3} 配合 gap-y-3 与容器查询，使嵌入面板按容器宽度在 3 → 2 → 1 列间自适应。",
  "demo.docsA.ctWhen":
    "用于套餐档位或功能特性横向对比，单元格为布尔值、短横线或短文本，可高亮推荐档位。需要排序分页的数据表请用 ProTable。",
  "demo.docsA.ctVarBool":
    "true 渲染绿色对勾 CircleCheck（aria-label 取 comparison.yes），false 渲染弱色叉号 CircleX（comparison.no），均 16px 居中。",
  "demo.docsA.ctVarNull":
    "null 或 undefined 渲染 aria-hidden 的 Minus 短横线（text-ink-3 size-4 居中）——缺失值不会误显示成表示否定的叉号。",
  "demo.docsA.ctVarHighlight":
    "按 columns 中的 0 基下标高亮一个数据列（不含左侧特性列），单元格与对应表头都染上琥珀浅底。",
  "demo.docsA.ctVarRowHi": "行级 highlight 标志给整行铺上弱纸面底色，并把最左侧特性列表头文字改为强调色。",
  "demo.docsA.ctPropColumns":
    "仅传数据列的表头数组，无需包含特性列标题；组件的 baseColumns 会自动在最前面补一个空表头单元格。",
  "demo.docsA.ctPropRows": "对比行：feature 特性名加 values 数组（values[i] 对应 columns[i]）。",
  "demo.docsA.ctPropHighlightColumn":
    "要高亮的数据列在 columns 中的 0 基下标（不计特性列）；下标越界时不会高亮任何列，也不会报错。",
  "demo.docsA.ctPropCaption": "透传给 TableBase 的无障碍表格标题 caption，供读屏器说明矩阵用途。",
  "demo.docsA.ctPropClassName": "透传给内部 TableBase 的 className。",
  "demo.docsA.ctInhTableBase":
    '基于 TableBase 并设 rowHeaderKey="__feature"：特性列单元格渲染为行表头 th（scope="row"），顶部列头渲染为 scope="col" 的 th。',
  "demo.docsA.ctInhShortValues":
    "单元格取值是 row.values[i]——某行 values 比 columns 短时，多出的列取到 undefined 并安全显示为 Minus 短横线。",
  "demo.docsA.ctBehRenderCell":
    '单元格严格按类型渲染：true 显示 CircleCheck 图标，false 显示 CircleX，null 或 undefined 显示短横线 Minus，其余值（含字符串 "true"）按纯文本显示。',
  "demo.docsA.ctBehBothHighlights":
    "行高亮与列高亮相互独立：高亮行设置行级背景，高亮列在单元格 td 上设置背景色，单元格底色叠加显示在行底色之上。",
  "demo.docsA.ctRelPro": "用户需要交互探索排序分页数据时的 ProTable。",
  "demo.docsA.ctRelTable": "通用静态表格基元，也是对比矩阵的底层表格能力来源。",
  "demo.docsA.ctRelBadge": "单元格中需要状态标签文本而非布尔勾叉时，可在 values 放 Badge。",
  "demo.docsA.ctExTierMatrixTitle": "三档套餐与推荐列高亮",
  "demo.docsA.ctExTierMatrixWhy":
    "highlightColumn={1} 命中中间数据列（Team），而非把特性列也算进去的第二个视觉列；混合展示布尔与短横线。",
  "demo.docsA.ctExRowHighlightsTitle": "行高亮与数量文本混排",
  "demo.docsA.ctExRowHighlightsWhy": "row.highlight 高亮整条特性行，数字与字符串值以 text-control 文字单元格呈现。",
  "demo.docsA.ptWhen":
    "适合中等规模数据表的客户端排序、可选分页与行点击。服务端分页场景请先拉取当前页数据，并协调 pageSize。",
  "demo.docsA.ptVarSort":
    "需同时设置 sortable: true 与返回字符串或数字的 sortValue 回调，表头才会渲染排序按钮并循环切换升降序。",
  "demo.docsA.ptVarPage":
    "省略 pageSize（或传 0）时显示全部行且不渲染分页栏；传正整数时在表格下方显示区间摘要与 Pagination 分页器。",
  "demo.docsA.ptVarAlign": '列 align（"start" | "end" | "center"）映射为表头与单元格对齐类；数值列通常用 align="end"。',
  "demo.docsA.ptVarSticky": "透传给 TableBase，在受限高度滚动容器内让表头吸附在不透明 bg-surface 底色上。",
  "demo.docsA.ptPropRows":
    "源数据行（排序前用 [...rows] 复制，绝不修改原数组）。泛型 T 由 rows 与列 render 回调自动推断。",
  "demo.docsA.ptPropColumns": "按唯一 column.key 标识的列定义。表头内容按 label ?? title 解析（传其一即可）。",
  "demo.docsA.ptPropPageSize":
    "客户端每页显示行数。传入非零数值时启用底部分页栏，总页数为 Math.max(1, Math.ceil(排序后行数 / pageSize))。",
  "demo.docsA.ptPropRowKey": "透传给 TableBase 的行 key 提取函数（省略时 TableBase 默认使用行下标）。",
  "demo.docsA.ptPropOnRowClick": "整行点击回调，透传给 TableBase——参数是行数据对象（不是 DOM 点击事件）。",
  "demo.docsA.ptPropCaption": "透传给 TableBase 的无障碍表格标题 caption。",
  "demo.docsA.ptPropLabels":
    '可选文案覆盖对象（如 labels.pager 覆盖底栏左侧范围文字）。默认显示 "start–end / total"（空数据为 "0 / 0"）；传入字符串整体替换，不做占位符插值。',
  "demo.docsA.ptPropStickyHeader": "透传给 TableBase 的 stickyHeader 开关。",
  "demo.docsA.ptPropClassName": "传给内部 TableBase 的 className（而不是包着分页器的外层 flex 容器）。",
  "demo.docsA.ptInhTableBase":
    '内部把 ProColumn 映射为 TableBaseColumn 并委托给 TableBase 渲染；排序表头激活列的 th 设置 aria-sort（"ascending" 或 "descending"）。',
  "demo.docsA.ptInhNoServer":
    "ProTable 在全部传入行上做客户端排序与 slice 分页；若只传当前一页数据又传较小 pageSize，计算出的 pageCount 会是 1。",
  "demo.docsA.ptBehSortValue":
    "仅当 sort.key 命中且该列同时提供了 sortValue 时才真正排序数据；只有 sortable 而缺 sortValue 时表头图标会切换，但行顺序不变。",
  "demo.docsA.ptBehPageClamp":
    "内部页码从 1 开始，数据减少时以 safePage = Math.min(page, pageCount) 收敛显示；切换排序不会把页码重置回第 1 页。",
  "demo.docsA.ptBehFooter":
    "分页底栏左侧为等宽弱色的页码摘要文本，右侧挂载受控 Pagination（传入 page=safePage、pageCount 与 onPageChange=setPage）。",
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
    "用于展示紧凑标签、关键词或带关闭按钮的可移除筛选词。组件本身是非交互 span，需整体点击切换时请用 Button 或 Segmented。",
  "demo.docsA.tagVarSm":
    "默认尺寸：基础 CHIP 胶囊（px-2.5 py-0.5 text-xs rounded-full）——传入 onClose 后标签字号变为 13px text-control。",
  "demo.docsA.tagVarXs":
    "紧凑行内标签：min-h-5 px-2 py-0 leading-4——保持 rounded-full 胶囊圆角，纵向盒高更紧凑，适合行内元信息。",
  "demo.docsA.tagVarAccent":
    "柔和琥珀高亮面：border-accent-strong/40 bg-accent-soft text-accent，替代 CHIP 默认的 border-line text-ink-2。",
  "demo.docsA.tagVarMono": "追加 font-mono 等宽字体，适合代码标识、引擎名或标签——可与 accent 和 size 叠加。",
  "demo.docsA.tagPropChildren": "标签文本/节点，位于可选前置图标与可选关闭按钮之间。",
  "demo.docsA.tagPropIcon":
    "渲染在文字前的可选前置节点。组件不包尺寸容器，需自行给图标传尺寸类（如 size-3 或 size-3.5）。",
  "demo.docsA.tagPropOnClose":
    '传入后在标签尾部渲染 type="button" 的关闭按钮，并把文字字号切为 text-control；不传则是无内部按钮的纯静态标签。',
  "demo.docsA.tagPropAccent": "追加 border-accent-strong/40 bg-accent-soft text-accent 柔和强调类。",
  "demo.docsA.tagPropSize":
    '尺寸档位："sm" 保持基础 CHIP 胶囊尺寸，"xs" 收紧为 min-h-5 高度、px-2 横向内边距与 leading-4 行高。',
  "demo.docsA.tagPropMono": "在外层 span 上追加 font-mono。",
  "demo.docsA.tagPropClassName": "在外层 span 上最后通过 cn() 合并。",
  "demo.docsA.tagInhCloseFragment":
    "关闭按钮采用共享片段 TAG_CLOSE（20px 圆形命中区，ms-0.5 -me-1 偏移）配 12px X 图标；因原子层不反向引用 IconButton，皮肤放在样式片段中。",
  "demo.docsA.tagInhNoHtmlSpread":
    "TagProps 不展开原生 span 属性（不透传 onClick、title、aria-*）。需要绑定提示或布局定位时，在外层包一个普通容器元素。",
  "demo.docsA.tagBehEventGuard":
    '关闭按钮为 type="button"，并在调用 onClose 前先执行 preventDefault 与 stopPropagation，避免在链接卡片内误触发跳转或表单提交。',
  "demo.docsA.tagBehNestedButton":
    "带关闭按钮的 Tag 内部含原生 button 元素，放进另一个 button 内会形成非法嵌套；请放在普通 div、span 或卡片容器里。",
  "demo.docsA.tagBehAriaLabel":
    '关闭按钮的 aria-label 取自包内国际化词条 t("tag.remove")，随当前 LocaleProvider 语言目录自动本地化。',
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
  "demo.docsA.gaWhen": "用于叠放参与者头像，超出上限时显示 +N 计数圆盘。支持图片 src/alt 或 fallback 首字母文字头像。",
  "demo.docsA.gaVarMax": "最多展示前 max 个头像（items.slice(0, max)）；超出数量为正数时才在末尾渲染 +N 计数圆盘。",
  "demo.docsA.gaVarSize": "每个圆盘的像素边长（内联 width/height style，不是 Tailwind 类）——默认 28px。",
  "demo.docsA.gaVarFallback":
    '缺图或图片加载失败时的文字回退内容；若 src 与 fallback 都未提供，则由内部 Avatar 的默认回退规则（如首字符或 "?"）处理。',
  "demo.docsA.gaVarAgent":
    "配套 AgentAvatar 常与 GroupAvatar 并排表示 AI 助手席位：琥珀浅底机器人圆标，提供 24px（sm）与 32px（md，默认）两档。",
  "demo.docsA.gaPropItems":
    "按展示顺序排列的成员头像数组，内部以数组下标作 key；优先在末尾增删成员，避免频繁在中间位置重排。",
  "demo.docsA.gaPropSize":
    "每个 Avatar 与 +N 圆盘的像素宽高（以内联 style 设置），头像同时带一圈背景色细边与小号字号。",
  "demo.docsA.gaPropMax": "在合并为单个 +N 溢出圆盘前最多展示的单个头像数量。",
  "demo.docsA.gaPropClassName": '通过 cn("flex items-center", className) 合并到外层 flex 容器。',
  "demo.docsA.gaInhAvatar":
    '每个头像委托给 Avatar（tone="neutral"）：带 alt 的项以 alt 作为无障碍名称；未传 alt 的项标记为纯装饰，对辅助技术隐藏。',
  "demo.docsA.gaInhOverflowPlain":
    "+N 溢出标记是不可聚焦的普通 span（弱底色、等宽小字），本身不响应点击；需要点击查看全部成员时请在外层包自己的触发控件。",
  "demo.docsA.gaBehOverlap":
    "第 2 个起每个头像向左叠压前一个头像宽度的 28%，z-index 依次递减；+N 计数圆盘同样叠压且 zIndex 为 0，位于底层。",
  "demo.docsA.gaBehExactMax":
    "当 items.length 恰好等于 max 时溢出数为 0，不显示 +N 圆盘；只有确实存在未展示的成员（rest > 0）时才出现。",
  "demo.docsA.gaRelAvatar": "GroupAvatar 内每个圆盘底层使用的 Avatar 原子组件。",
  "demo.docsA.gaRelFavicon": "网站/应用图标渲染，带 Tor/地球回退，适合链接来源标识。",
  "demo.docsA.gaRelStat": "在团队卡片上把成员头像叠层放在成员数量 KPI 旁边。",
  "demo.docsA.gaExOverflowStackTitle": "带上限截断与 +2 溢出圆盘的叠层",
  "demo.docsA.gaExOverflowStackWhy":
    '六名成员设 max={4} 时展示四个叠放头像加一个 "+2" 圆盘，精确对应 rest = items.length - shown.length 公式。',
  "demo.docsA.gaExCompactDefaultsTitle": "小上限与无 alt 文字回退",
  "demo.docsA.gaExCompactDefaultsWhy": "成员数不超过默认 max 时不渲染溢出圆盘；省略 src 时展示自定义 fallback 节点。",
  "demo.docsA.favWhen":
    "用于渲染网站图标，在加载失败或超时时回退为 Tor 图标（.onion 域名）、地球图标或自定义节点。src 由调用方提供，不内置抓取服务。",
  "demo.docsA.favVarImg":
    '实际 img 按契约纯装饰：固定 alt=""、aria-hidden="true"、loading="lazy"、decoding="async"，需在旁配可见站点名称文字。',
  "demo.docsA.favVarFallback":
    "当加载失败或未传 src 时在 aria-hidden 的行内网格容器中显示回退图标；外层样式请用 fallbackClassName 而非 className。",
  "demo.docsA.favVarCustom":
    "用任意 ReactNode 替换默认回退图标（如频道图标或字母）。尺寸由节点自身样式配合外层 fallbackClassName 控制。",
  "demo.docsA.favVarFileType":
    "同页配套的 FileTypeIcon（必填 name，size 默认 16，支持 className）按扩展名映射彩色 Lucide 图标，常用于文件行。",
  "demo.docsA.favPropSrc":
    "网站图标 URL，传给回退逻辑与 img src。src 为空值（空串、null、undefined）时直接显示回退图标而不挂载 img。",
  "demo.docsA.favPropAddress":
    "站点 URL 或裸域名，仅用于选择默认回退图标（.onion 域名用 Tor 图标，其余用地球图标），组件不会请求该地址获取图标。",
  "demo.docsA.favPropClassName":
    "合并到实际 img 上的类名（默认含 shrink-0 与 object-contain），建议在此显式给出尺寸工具类（如 size-4 rounded）。",
  "demo.docsA.favPropFallbackClassName":
    "回退 span 容器上的类名，与图片的 className 相互独立。建议传入相同尺寸类，避免图片加载失败切换回退时占位框跳动。",
  "demo.docsA.favPropFallbackIcon":
    "自定义回退图标节点，替代默认的 faviconFallbackGlyph 结果。节点按原样渲染，尺寸类或宽高需写在节点自身上。",
  "demo.docsA.favPropIconSize": "只作用于默认 Tor/地球回退图标的像素尺寸（传入 fallbackIcon 自定义图标时不生效）。",
  "demo.docsA.favPropGraceMs":
    "请求卡住后触发回退的宽限毫秒数（传给 useImgFallback）。计时在请求真正开始加载后才启动，加载成功或失败时清除。",
  "demo.docsA.favInhClosedProps":
    "FaviconProps 为封闭接口（不继承 img 属性、不转发 ref）：alt 固定为空串，aria-hidden 固定为 true，也不能直接传 style 或 onLoad。",
  "demo.docsA.favInhImgFallback":
    "src 变化时 useImgFallback 在渲染期同步重置 failed、loaded、started 状态，更换新地址后立即挂载全新的 img 元素重新加载。",
  "demo.docsA.favBehFallbackGlyph":
    "faviconFallbackGlyph 解析主机名（解析失败时用原始地址），.onion 主机返回 Tor 图标，其余返回 Globe 图标，与 FaviconMark 共用。",
  "demo.docsA.favBehSlotParity":
    "建议给 className 与 fallbackClassName 传相同的尺寸类（如都为 size-5），让图片与居中的回退图标共用稳定的占位框。",
  "demo.docsA.favRelService": "已知服务品牌图标（github、telegram 等）配通用盒子回退，按服务名而非网址寻址。",
  "demo.docsA.favRelAvatar": "面向人物/代理的头像组件，以姓名首字母作回退而非域名图标。",
  "demo.docsA.favRelGroup": "用于成员集合的叠放头像组。",
  "demo.docsA.favExLocalAndOnionTitle": "本地图片 src 与即时回退",
  "demo.docsA.favExLocalAndOnionWhy":
    "本地 SVG 保持 <img> 渲染，而无 src 的 .onion 与普通主机立即渲染 Tor 与地球回退，且回退尺寸类独立给出。",
  "demo.docsA.favExCustomFallbackTitle": "accent-soft 底板上的自定义回退图标",
  "demo.docsA.favExCustomFallbackWhy":
    "fallbackIcon 用星形图标替换默认回退图，底板圆角与琥珀浅底由 fallbackClassName 给定，尺寸与图片框 className 对齐。",
  "demo.docsA.anWhen":
    "用短暂缓动补间平滑展示实时变化的数值指标，支持小数位、前后缀格式化，可独立使用或放进 Statistic 的 value 中。",
  "demo.docsA.anVarDecimals":
    "用 toFixed(decimals) 保留固定小数位（如 decimals={2} 保留末尾零），适合金额或百分比指标。",
  "demo.docsA.anVarAffix": "在等宽数字前后原样拼接的字符串（货币符号、%、单位），共处于同一个等宽数字 span 内。",
  "demo.docsA.anVarDuration":
    "补间时长（毫秒，默认 600），缓动曲线为三次 ease-out：1 - (1 - t)³——尾段平滑减速落向目标值。",
  "demo.docsA.anVarMotion":
    '当 useMotionAllowed() 为 false（系统减弱动效或页面 data-motion="off"）时完全跳过 rAF 动画，直接渲染目标值。',
  "demo.docsA.anPropValue":
    "目标数值。首次挂载立即以该值渲染，不做从 0 开始的递增动画；缓动补间只在后续 value 变化时触发。",
  "demo.docsA.anPropDuration": "补间时长（毫秒）。请保持正值——它是进度计算 t = (now - start) / duration 的分母。",
  "demo.docsA.anPropDecimals": "传给 toFixed 的小数位数（0 表示取整）。",
  "demo.docsA.anPropSuffix": '拼接在格式化数字之后的字符串（如 "%"）。',
  "demo.docsA.anPropPrefix": '拼接在格式化数字之前的字符串（如 "$"）。',
  "demo.docsA.anPropClassName": "合并到默认已带 tabular-nums 等宽数字特性的外层 span 上。",
  "demo.docsA.anInhSpanOnly":
    "只渲染一个内联 span，不带 role 或 aria-live；若需向读屏器播报变化，请在外层加 polite 实时区域，而不是逐帧播报动画中间值。",
  "demo.docsA.anInhUseMotion":
    "动效开关读取 useMotionAllowed()（受全局动效上下文与系统减少动态偏好控制），组件 props 上没有单独的 motionEnabled 属性。",
  "demo.docsA.anBehFromRef":
    "每次补间从最新插值帧 fromRef.current 起算而非上一次目标值，避免目标快速变化时数字回跳；动画结束时精确落到目标值。",
  "demo.docsA.anBehRafLoop":
    "每帧按 1 - (1 - t)³ 缓动计算插值，仅在 t < 1 时继续调度下一帧，并在副作用清理时取消挂起的 rAF；目标增量为 0 时不启动动画。",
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
    "把起始时间戳格式化为紧凑的 h/m/s 时长：既可每秒走时用于运行计时，也可固定 from 与 to 区间展示已结束时长。",
  "demo.docsA.etVarLive": "当 to 省略且 running 为 true 时启动 1 秒间隔定时器，每次用最新 Date.now() 重算显示时长。",
  "demo.docsA.etVarFixed":
    "传入 to（毫秒时间戳或 Date）后结束时间固定为该值并关闭走时，输出确定的静态标记，适合历史时长与首屏直出。",
  "demo.docsA.etVarRunning":
    "running={false} 停止定时器。未传 to 时结束时间取起始时间（显示 0s）；若要冻结在当前已运行时长请传 to={Date.now()}。",
  "demo.docsA.etVarDate": "from 与 to 均接受 epoch 毫秒数（number）或 Date 实例（内部用 .getTime() 转换）。",
  "demo.docsA.etPropFrom":
    "起始时间戳（毫秒时间戳或 Date）。时长计算结果收敛到不小于 0，起始时间晚于结束时间时也不会显示负数。",
  "demo.docsA.etPropTo":
    "固定结束时间戳。传入后停止实时走时并按 to - from 计算；省略时若处于 running 状态则以 Date.now() 为终点。",
  "demo.docsA.etPropRunning":
    "在未传 to 时控制是否启动每秒定时器。若 running={false} 且未传 to，结束时间取起始时间（时长为 0s），并非停在上次读数。",
  "demo.docsA.etPropClassName": "合并到默认带 tabular-nums 的外层 span 上。",
  "demo.docsA.etInhFormatLib":
    "格式化调用 lib/format 中的 formatDuration(ms) 纯函数——返回带固定 h/m/s 字母的紧凑字符串（不经语言目录本地化）。",
  "demo.docsA.etInhBareSpan":
    "只渲染一个 span——不带解释精确秒数的 aria-label 或 title；需要读屏清晰时在旁边配普通文字标签。",
  "demo.docsA.etBehFormatRules":
    '毫秒四舍五入到整秒且不小于 0：小时大于 0 时输出 "{h}h{m}m"（不显示秒，0m 省略）；分钟大于 0 时输出 "{m}m{s}s"（0s 省略）；否则 "{s}s"。',
  "demo.docsA.etBehIntervalCleanup":
    "定时器副作用依赖 live 并在清理时执行 clearInterval，组件卸载或改为固定结束时间（running=false）会立即停止走时。",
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
    "在可搜索的紧凑弹出层中选择系统 emoji，适合表情回应或心情选择。仅使用系统原生字形，不加载网络字体或表情图片。",
  "demo.docsA.emojiVarCtrl":
    "受控展示：触发器显示 children ?? value（缺省回退默认笑脸）。选中表情时回调 onValueChange 并关闭弹层，宿主回写 value 后触发器才更新。",
  "demo.docsA.emojiVarChildren":
    "放在默认 IconButton 触发器内部替代默认 emoji 的内容（如小图标或符号），只替换按钮内部子节点而非按钮本身。",
  "demo.docsA.emojiVarLabel":
    '触发器 IconButton 的无障碍标签与提示，默认取 t("emoji.filter")，弹层内的过滤输入框也复用此文案。',
  "demo.docsA.emojiPropValue":
    "触发器上展示的 emoji（未传 children 时生效），未传或空串时回退为默认笑脸。该属性不控制弹层开关状态。",
  "demo.docsA.emojiPropOnValueChange": "点击网格中某个 emoji 时以该字符串回调，随后立即 setOpen(false) 关闭弹层。",
  "demo.docsA.emojiPropChildren":
    "放在默认触发 IconButton 内部替代默认表情的自定义内容；触发器元素本身始终是 IconButton。",
  "demo.docsA.emojiPropLabel":
    '传给触发器 IconButton 的 label 属性（默认 t("emoji.filter")），决定其 aria-label 与悬停提示。',
  "demo.docsA.emojiPropClassName": "通过 cn() 合并到外层 relative inline-flex span 容器上。",
  "demo.docsA.emojiInhPopover":
    '弹层由 Popover 提供（align="start"、宽 18rem）并处理外部点击关闭；触发按钮带 aria-haspopup="dialog" 与 aria-expanded={open}。',
  "demo.docsA.emojiInhSearchBox":
    '弹层内的过滤输入框是 SearchBox variant="panel"，onClear 清空查询词，placeholder 取本地化文案 t("emoji.search")。',
  "demo.docsA.emojiBehCategories":
    "8 个内置分类（表情、手势、物品、自然、食物、活动、旅行、符号）按固定顺序展示，配本地化标题与 8 列 32px 按钮网格。",
  "demo.docsA.emojiBehFilter":
    "搜索词去空格并转小写：空查询显示全部分类；命中分类名称时保留整个分类；否则按 emoji 字形过滤匹配项。",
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
  "demo.docsA.cdWhen": "以只读行级差异对比前后文本，带双列行号并折叠未变更段落。正文为纯等宽文本，不做语法高亮着色。",
  "demo.docsA.cdVarFile":
    "头部文件名。仅在 filename 非空时渲染 figcaption 标题栏：左侧文件名，右侧自动统计的 DiffStat（+新增与 −删除）。",
  "demo.docsA.cdVarContext":
    "修改块上下保留的未变更行数（默认 3）。连续未变更段长度大于 context * 2 + 1 时中间折叠成一行提示。",
  "demo.docsA.cdVarStat":
    "独立导出的 DiffStat 组件（接收 adds、dels、className），以等宽小字渲染绿色 +新增数与红色数学减号 −删除数。",
  "demo.docsA.cdPropBefore": '原始文本内容——每个 diff 分段先去掉末尾换行再按 "\\n" 拆成单行。',
  "demo.docsA.cdPropAfter": "修改后的文本内容——行级 diff 据此计算新增与删除行。",
  "demo.docsA.cdPropFilename": "决定组件是否渲染 figcaption 头部栏；需要头部文件名和自动 DiffStat 时传入它。",
  "demo.docsA.cdPropContext": "未变更区段首尾各保留的上下文行数，中间插入一行折叠提示以展示被隐藏的剩余行数。",
  "demo.docsA.cdPropClassName": "通过 cn() 合并到根 <figure> 外壳上。",
  "demo.docsA.cdInhShell":
    "根节点是带圆角描边与 bg-code-bg 底色的 figure，内嵌横向可滚动表格，前两列为固定宽度的行号单元格，等宽字体排布。",
  "demo.docsA.cdInhDiffStat":
    '头部内置 DiffStat 统计 kind === "add" 与 "del" 行数（折叠只作用于 "same" 行，因此增删计数不受 context 折叠影响）。',
  "demo.docsA.cdBehLineNumbers":
    "新增行只递增新行号（旧行号留空），删除行只递增旧行号（新行号留空），未变更行两边同时递增；行号格固定宽且不可选中。",
  "demo.docsA.cdBehGapRow":
    '折叠区间渲染一条弱底色占位行，文案由本地化词条 diff.hiddenLines 加上隐藏行数生成；内容前缀分别为 "+ "、"- " 与两个空格。',
  "demo.docsA.cdBehRowTints":
    "行配色按类型区分：新增为绿色浅底、删除为红色浅底、折叠占位为弱底色、上下文行继承默认字色；内容保留空白换行并允许长串断行。",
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
    "在隔离的沙箱 iframe 中预览不可信或自包含的 HTML 片段，禁止脚本执行、表单提交与父页面 DOM 访问。",
  "demo.docsA.htmlVarSandbox":
    "空 sandbox 不授予任何 allow-* 权限，脚本、表单、弹窗、顶层跳转与同源访问全部被浏览器禁用。",
  "demo.docsA.htmlVarSrcDoc":
    "HTML 字符串通过 srcDoc 注入（绝不是写入父文档 innerHTML）——拥有独立文档树与沙箱不透明源。",
  "demo.docsA.htmlVarHeight":
    "以像素数字写入内联 style 的高度，优先级高于 className 中的高度类；需要改 iframe 高度时请改此属性。",
  "demo.docsA.htmlVarNoCss":
    "iframe 文档不继承宿主样式表。字体、字号、间距与颜色等样式请写在 html 内各元素的内联 style 中。",
  "demo.docsA.htmlPropHtml":
    "赋给 iframe srcDoc 的 HTML 片段或完整文档字符串。内部元素请写内联样式，宿主页面的 CSS 类无法作用到 iframe 内。",
  "demo.docsA.htmlPropHeight": "以像素数值设置的 iframe 内联高度（默认 240px）；组件不会自动测量内部文档内容高度。",
  "demo.docsA.htmlPropClassName":
    "通过 cn() 在默认宽度、边框与纸面底色之后合并到 iframe 上。背景色覆盖生效；高度由内联 style 控制，类名改高度不会生效。",
  "demo.docsA.htmlPropTitle":
    'iframe 的 title 无障碍名称，默认取包内文案 t("htmlPreview.title")。建议按具体预览内容传入有描述性的标题。',
  "demo.docsA.htmlInhIframeTag":
    "组件直接渲染单个 <iframe> 元素（无外层包裹 div）——父级 flex/grid 布局中 iframe 自身就是弹性/网格子项（已带 w-full）。",
  "demo.docsA.htmlInhNetwork":
    'sandbox="" 阻止脚本与主动能力，但不拦截被动子资源请求：html 里的外部图片或样式链接在宿主未设 CSP 时仍会发起网络请求。',
  "demo.docsA.htmlBehOpaqueOrigin":
    "由于 sandbox 未开启 allow-same-origin，iframe 文档拥有不透明源（opaque origin），无法读取父页面 DOM 或 localStorage。",
  "demo.docsA.htmlBehSrcDocVsClass":
    "外层应用的 Tailwind 类名与样式表不会作用到 srcDoc 内部文档；预览内容的样式请直接写在 html 字符串的内联 style 中。",
  "demo.docsA.htmlRelDrawer": "需要把 HTML 预览放进侧边抽屉浮层时的纸面容器。",
  "demo.docsA.htmlRelProse": "可信 Markdown 正文渲染请用 Prose 排版容器，而非裸 HTML 沙箱。",
  "demo.docsA.htmlRelIslands": "Markdown 领域内的代码与 HTML 岛屿块。",
  "demo.docsA.htmlExSandboxedFragmentTitle": "内联样式沙箱片段",
  "demo.docsA.htmlExSandboxedFragmentWhy":
    "标记自带内联字体与颜色样式，iframe 保持空 sandbox 属性并配有明确 title 与高度。",
  "demo.docsA.htmlExCompactHeightTitle": "自定义像素高度",
  "demo.docsA.htmlExCompactHeightWhy": "height={120} 精确写入内联 style 高度——通过属性调节尺寸而非 Tailwind 高度类。",
  "demo.docsA.mathWhen":
    "在完整 Markdown 管线之外渲染 TeX 公式，按需懒加载 KaTeX 并提供纯文本兜底。组件不引入 CSS，需宿主自行加载 KaTeX 样式表。",
  "demo.docsA.mathVarInline":
    "行内公式：渲染 <span>，并以 displayMode: false 调用 katex.renderToString，使公式随句内基线排版。",
  "demo.docsA.mathVarBlock":
    "默认块级模式渲染带横向滚动能力的 figure 容器，并以 displayMode: true 输出居中的独立公式。",
  "demo.docsA.mathVarCss":
    "需在宿主应用加载一次 KaTeX 样式：调用 @hezhijie0327/zjdesign/markdown 的 ensureKatexStyles() 或导入 katex 的 CSS 文件，否则公式字形度量与排版异常。",
  "demo.docsA.mathPropTex":
    "TeX 源码字符串，无需外包 $$ 定界符（组件按 inline 属性自行选择行内或独立公式模式）。在 JS 字符串中注意正确转义反斜杠。",
  "demo.docsA.mathPropInline":
    "为真值时渲染行内 span（displayMode false），省略或假值时渲染块级 figure（displayMode true）；同时参与缓存 key，切换模式会干净刷新。",
  "demo.docsA.mathPropClassName":
    "行内模式直接设在 span 上；块级模式合并到带横向滚动与公式上下间距调整的 figure 容器上。",
  "demo.docsA.mathInhLazyKatex":
    '通过模块级缓存的 import("katex") Promise 只加载一次引擎，所有实例共享；加载完成前先在 code 标签中显示原始 TeX 源码。',
  "demo.docsA.mathInhSafeHtml":
    "dangerouslySetInnerHTML 仅接收 katex.renderToString 的输出或已做 HTML 实体转义的兜底字符串，原始 TeX 不会未经转义进入 innerHTML。",
  "demo.docsA.mathBehErrors":
    "公式通过 katex.renderToString 渲染（throwOnError: false）并包裹异常捕获：语法错误显示 KaTeX 错误提示或回退为纯文本代码，不抛出异常。",
  "demo.docsA.mathBehLoadFailure":
    "若动态加载 KaTeX 失败，组件持续显示经转义的 TeX 源码文本（放在 code 标签内），优雅降级而不引发页面崩溃。",
  "demo.docsA.mathBehStaleGuard":
    "渲染结果缓存了由 inline 与 tex 组成的 key，仅在与当前属性一致时才采用，防止慢返回的旧公式覆盖新属性。",
  "demo.docsA.mathRelMarkdown": "正文同时包含大量数学公式与富文本排版时改用完整 Markdown 渲染。",
  "demo.docsA.mathRelProse": "排版级正文容器，适合包裹块级公式所在的阅读区块。",
  "demo.docsA.mathRelIslands": "负责注入 KaTeX 样式表的 ensureKatexStyles 也从 markdown 子路径导出。",
  "demo.docsA.mathExBlockEquationTitle": "块级展示公式",
  "demo.docsA.mathExBlockEquationWhy":
    "省略 inline 时按 displayMode true 渲染块级公式，外层 figure 带横向滚动，在窄屏不撑破页面。",
  "demo.docsA.mathExInlineProseTitle": "句子中的行内公式",
  "demo.docsA.mathExInlineProseWhy": "inline 渲染 displayMode false 的 span，与周围正文保持同一行内基线。",
  "demo.docsA.sortWhen":
    "通过拖拽或键盘可达的移动按钮调整短列表顺序，每项需提供唯一字符串 id。列表不做虚拟滚动，适合条目较少的场景。",
  "demo.docsA.sortVarGrip":
    "只有左侧手柄区域开启 draggable（带抓取光标），行内文字与按钮保持正常选中与点击，不会被误拖。",
  "demo.docsA.sortVarButtons": "每行末尾带两个 xs 号 bare IconButton（上移与下移箭头）；首行禁用上移，末行禁用下移。",
  "demo.docsA.sortVarLabels":
    "可选的移动按钮无障碍标签覆盖对象（moveUp、moveDown），默认取包内国际化文案 sortable.moveUp 与 sortable.moveDown。",
  "demo.docsA.sortPropItems":
    "以 item.id 为 key 的数据项列表。若需父状态同步每次重排，请在 onOrderChange 中保存 id 顺序并按它生成 items。",
  "demo.docsA.sortPropOnOrderChange":
    "内部重排完成后回调，参数是新的有序 id 字符串数组（不是 SortableItem 对象，也不是旧顺序）。",
  "demo.docsA.sortPropClassName": "在 CARD_FLAT 与 DIVIDE_LIST 之后通过 cn() 合并到根容器。",
  "demo.docsA.sortPropLabels":
    "分别覆盖上移与下移按钮的 aria-label（默认取 sortable.moveUp 与 sortable.moveDown）；标签不会自动拼入行文字。",
  "demo.docsA.sortInhSemiControlled":
    "SortableList 内部以 items 初始化 order 并在重排时立即更新本地状态，因此即使宿主忽略 onOrderChange，行也会先在界面移动。",
  "demo.docsA.sortInhHtml5Dnd":
    "拖拽基于原生 HTML5 DnD 事件（effectAllowed 为 move），不使用指针拖拽库；触屏与键盘用户通过上下移动按钮排序。",
  "demo.docsA.sortBehPropSync":
    "仅当传入 items 的 id 顺序序列发生变化时才同步内部排序；只修改行内容而保持顺序不变时，不会重置内部状态。",
  "demo.docsA.sortBehSplice":
    "拖拽重排通过 splice 先移除再插入目标下标，松手后放到目标行所在位置；落在原位置（id 相同）时直接返回，不触发回调。",
  "demo.docsA.sortBehDragVisual":
    "拖拽中的行加 opacity-40 并带透明度过渡；onDrop 与 onDragEnd 都会将 dragging 重置为 null，取消拖拽后不会残留半透明状态。",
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
    "在答案与正文中渲染类似 [n] 的行内来源标记，支持点击定位、外部链接、失效来源弱化占位及可选的悬停预览卡片。",
  "demo.docsA.citeVarOnClick":
    "未传 asLink 时渲染 bare Button 小标记，aria-label 为本地化的来源跳转文案（citation.goto_source），适合点击定位来源行。",
  "demo.docsA.citeVarHref":
    "未传 onClick 且 href 通过严格 http(s) 校验时，渲染新标签页打开的外链链接（带 noreferrer noopener），内容只显示数字。",
  "demo.docsA.citeVarAsLink":
    "仅与 onClick 同时传入时生效：渲染为 #cite-n 锚链接而非按钮，并阻止默认行为与冒泡，可安全放进折叠标题按钮内部。",
  "demo.docsA.citeVarPhantom":
    "既无 onClick 也无有效 http(s) href 时的兜底形态：使用 CITE_CHIP_PHANTOM 弱化样式的不可点击 span 标记。",
  "demo.docsA.citePropN": "标记显示的来源编号（{n}），同时用于跳转无障碍标签以及 asLink 的 #cite-{n} href。",
  "demo.docsA.citePropOnClick":
    "来源定位点击回调。asLink 模式下底层是 BareLink 链接，点击包装器会先执行 preventDefault 和 stopPropagation 再调用此回调。",
  "demo.docsA.citePropHref":
    "外部 http/https 跳转地址，仅在未传 onClick 且通过 safeHttpUrl 校验时生效；javascript: 等不安全协议会被拦截并回落为不可点击标记。",
  "demo.docsA.citePropPreview":
    "可选悬停或聚焦预览数据，传入后浮出 288×180 预览卡片。仅传 preview.url 不会让触发器变成可点击外链。",
  "demo.docsA.citePropLabels": "预览卡片内部的标签覆盖：openSource 覆盖来源链接文字，previewLabel 用于面板标签。",
  "demo.docsA.citePropAsLink":
    '即使传入 onClick 也渲染为链接形态的 BareLink（href="#cite-n"），专为放在折叠按钮触发器内部、避免嵌套 button 的场景设计。',
  "demo.docsA.citePropClassName": "在对应形态的标记片段之后通过 cn() 合并到触发节点（button、a 或 span）。",
  "demo.docsA.citeInhMarkerAttr":
    "四种触发器形态都带 data-citation-marker 属性，宿主可通过 querySelectorAll 批量定位并高亮正文中的引用标记。",
  "demo.docsA.citeInhHoverPass":
    "Citation 透传 onMouseEnter、onMouseLeave、onFocus、onBlur，并在内部预览浮层打开与延迟关闭逻辑之后执行，两者互不干扰。",
  "demo.docsA.citeInhFloatPanel":
    "悬停或聚焦预览渲染 288×180 的 FloatPanel（含 Favicon、BareLink、标题与摘要）；preview.url 同样经 safeHttpUrl 过滤才生成外链。",
  "demo.docsA.citeBehSafeUrl":
    "外链地址经 safeHttpUrl 校验（仅允许 http/https）。仅在未传 href 时回退使用 preview.url；非法或未提供地址时渲染为不可点击标记。",
  "demo.docsA.citeBehAsLinkStop":
    "同时传入 onClick 与 asLink 时，链接指向 #cite-n，点击先执行 preventDefault 与 stopPropagation 再调用回调，不会触发外层卡片跳转或折叠。",
  "demo.docsA.citeBehPreviewEvents":
    "传入 preview 时启用悬停预览：鼠标移入或键盘聚焦通过 float.openPanel 打开预览浮层，移出或失焦调用 closeSoon 延迟关闭。",
  "demo.docsA.citeMatSummary":
    "贴合正文基线的 16px 高行内小标记：可点击引用用琥珀浅底配琥珀字，不可点击的占位标记用弱色 surface-2 底。",
  "demo.docsA.citeMatChip":
    "交互式与外链引用标记的基础样式：16px 高圆角琥珀浅底小胶囊，配小号半粗琥珀文字并贴合正文基线。",
  "demo.docsA.citeMatHover": "可交互悬停态附加少量左右外边距（mx-0.5）、手型光标、颜色过渡与悬停强调色变化。",
  "demo.docsA.citeMatPhantom": "占位标记使用弱底色背景与次级墨色文字，不带琥珀强调色与手型光标，视觉上去交互化。",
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
    "Citation 在标题 Button 内渲染 a 链接而非嵌套 button，并阻止点击事件冒泡，因此点击来源标记不会触发外层折叠切换。",
  "demo.docsA.fuWhen": "在 AI 回答下方推荐可一键追问的问题，支持开放式聊天的胶囊墙样式，或文章末尾的分隔线列表样式。",
  "demo.docsA.fuVarChips":
    "默认胶囊墙形态：描边风格胶囊按钮带前置问号图标自动换行排布；当 title 非空时上方标题栏与 list 完全一致。",
  "demo.docsA.fuVarList":
    "带分隔线与前置箭头图标的全宽问题行，悬停时图标与文字变为强调色。与 chips 共用相同标题样式，仅主体几何不同。",
  "demo.docsA.fuVarTitle":
    '两种变体共享的标题文字，以 h3 渲染在图标旁并设为外层 section 的 aria-label；省略或传 "" 则隐藏标题与顶部间距。',
  "demo.docsA.fuPropQuestions":
    "推荐问题字符串数组。空数组时组件返回 null（不渲染外层节点）。字符串需保持唯一，因为两种布局都以问题文本作为 key。",
  "demo.docsA.fuPropOnPick": "必填的选择回调，同时回传被点击的问题文本及其在 questions 中从 0 开始的下标。",
  "demo.docsA.fuPropVariant":
    '仅切换主体布局："chips" 为自适应换行的胶囊墙，"list" 为细分隔线列表。两种形态共用标题样式；省略 title 或传 "" 即可隐藏标题。',
  "demo.docsA.fuPropTitle":
    '可选共享标题文案，在 chips 与 list 中都以 h3 渲染在图标旁，同时作为 section 的 aria-label。省略或传 "" 可完全隐藏标题及其间距。',
  "demo.docsA.fuPropIcon": "替换默认 Repeat2 头部图标，在 title 非空时对 chips 与 list 均生效；图标节点需自带尺寸类。",
  "demo.docsA.fuPropDisabled":
    "统一禁用所有建议按钮：列表行禁用指针事件并降低不透明度，胶囊分支将 disabled 透传给底层按钮。",
  "demo.docsA.fuPropClassName":
    "两种变体都通过 cn() 合并到外层 section 上；当渲染标题时，内部主体容器自动带上 mt-3 顶部间距。",
  "demo.docsA.fuInhSuggestionChip":
    "chips 变体使用 SuggestionChip：描边胶囊 bare Button（透明底、常规字重），前置一个 aria-hidden 的问题图标。",
  "demo.docsA.fuInhFixedH3":
    "标题标签在两种变体中都固定为 h3（无 level 参数，title 为空时不渲染）。请检查页面标题层级，让 h3 合理处于小节 h2 之下。",
  "demo.docsA.fuBehListRows":
    "每个列表问题由一条顶部细线和一个左对齐按钮（带 title 悬停提示）组成，列表末尾再补一条底部分隔线。",
  "demo.docsA.fuBehListHover":
    '列表行的问题文本设置 dir="auto" 自适应文字方向并单行省略，前置箭头图标与文字在行悬停时一同变为强调色。',
  "demo.docsA.fuRelCitation": "答案正文中位于追问推荐上方的行内来源引用标记。",
  "demo.docsA.fuRelChatKit": "完整对话套件组件，其中也包含空会话引导问题 PromptStarters。",
  "demo.docsA.fuRelTag": "当条目是静态元数据标签而非可点击追问时改用 Tag。",
  "demo.docsA.fuExAskNextChipsTitle": "默认胶囊追问墙",
  "demo.docsA.fuExAskNextChipsWhy": "省略 variant 使用默认 chips 形态，点击后记录问题文本与下标并展示在下方。",
  "demo.docsA.fuExRelatedListTitle": "带标题的相关问题列表",
  "demo.docsA.fuExRelatedListWhy":
    'variant="list" 搭配字符串 title 自动关联 section aria-label，并展示 Repeat2 头部图标与细分隔线行。',
  "demo.docsA.ccWhen":
    "从 @hezhijie0327/zjdesign/markdown 引入，用于渲染语法高亮代码块与片段，外壳尺寸稳定，已取代旧版 Highlighter 组件。",
  "demo.docsA.ccVarLang":
    '代码围栏的语言标签（默认 ""），转小写后与 CODE_LANGS 匹配；"text" 与空串按纯文本处理，不启用 Shiki 高亮。',
  "demo.docsA.ccVarNoHighlight":
    "用于流式未闭合代码块：highlight={false} 立即渲染与成品同尺寸的普通 pre/code，同时后台预热 Shiki，闭合时无跳动切换高亮。",
  "demo.docsA.ccVarFilename":
    '覆盖头部左侧文字（默认显示规范化语言标签，空 lang 时为 "text"）。与 CodeDiff 不同，CodeCard 头部栏始终渲染。',
  "demo.docsA.ccVarWrap": "wrap 让长代码行自动折行而不横向滚动；noCopy 隐藏头部复制按钮，适合只读参考代码片段。",
  "demo.docsA.ccPropCode": "卡片内展示的原始源码字符串（不含围栏标记），也是头部复制按钮写入剪贴板的精确文本。",
  "demo.docsA.ccPropLang":
    '语言标签（默认空串），转小写后参与匹配；只有在 CODE_LANGS 中且不为 "text" 或空串时才启用语法高亮。',
  "demo.docsA.ccPropHighlight":
    "默认 true，在语言受支持且高亮引擎就绪后渲染高亮 HTML；传 false 保持纯文本 pre/code 输出与稳定尺寸（如流式未闭合代码块场景）。",
  "demo.docsA.ccPropFilename":
    '头部左侧标签，缺省显示规范化后的语言标签（空 lang 时为 "text"）；超长截断，原生 title 保留原始 filename。',
  "demo.docsA.ccPropNoCopy": "为 true 时完全不渲染头部 CopyButton（适合宿主已自带复制按钮的容器）。",
  "demo.docsA.ccPropWrap":
    "开启长行软换行替代横向滚动，为高亮代码的 pre、code 与行元素应用空白保留折行和任意位置断词样式。",
  "demo.docsA.ccPropClassName":
    "合并到根节点代码卡片容器上（默认含圆角、描边、bg-code-bg 底色与 my-3 上下外边距）；紧凑堆叠中可传 my-0 去掉纵向边距。",
  "demo.docsA.ccInhSharedHighlighter":
    "高亮通过 useSyncExternalStore 订阅模块级共享的高亮器单例（提供服务端快照保证 SSR 可用），并按 lang 与 code 做 useMemo 缓存。",
  "demo.docsA.ccInhSubpath":
    "CodeCard、CODE_LANGS 与 ensureKatexStyles 均从 @hezhijie0327/zjdesign/markdown 子路径导出，请按示例从该子路径导入。",
  "demo.docsA.ccBehPlainPreFallback":
    "高亮结果尚未就绪（首次加载、highlight={false} 或语言不支持）时，同步渲染纯文本 pre/code 兜底，切换高亮前后外壳尺寸保持一致。",
  "demo.docsA.ccBehShikiEffect":
    "副作用仅在语言受支持（supported 为 true）时预热 createCodeHighlighter()，纯文本与不支持的语言不会触发 Shiki 下载。",
  "demo.docsA.ccBehCopyLabel":
    "头部复制按钮是绑定 code 的小型 CopyButton，使用包内默认文案 copy.code 与 copy.copied 并提供图标反馈。",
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
    "用于无数据、筛选无结果、错误恢复或进度提示等空状态场景，提供明确的操作插槽，已取代旧版 Result 组件。",
  "demo.docsA.esVarHead":
    "可选居中头部组合：图标圆盘、等宽大写眉题、衬线标题与一行弱色说明，各项仅在对应 prop 为真值时渲染，不会生成空标题标签。",
  "demo.docsA.esVarAction":
    "action 是细分隔线下方的居中主行动插槽，放按钮或链接；hint 是其下方字号相同、颜色更弱的辅助提示文字。",
  "demo.docsA.esVarBare":
    "去掉 CARD 卡片外壳、最大宽度限制与纵向内边距，只渲染居中的普通 div（合并 className），适合已自带外框的全页场景。",
  "demo.docsA.esVarProgress":
    "可选进度配置（label、done、total 与可选 cancelLabel、onCancel），在主行动插槽下方渲染 Meter 进度条。",
  "demo.docsA.esPropIcon":
    "顶部图标放在 56px 的柔和浅底圆盘内（aria-hidden）；若为 React 元素会克隆合并 size-7 尺寸类且不覆盖原有 className。",
  "demo.docsA.esPropEyebrow": "标题上方的等宽大写宽字距眉题行——使用带 mt-3 的 EYEBROW 片段。",
  "demo.docsA.esPropTitle": "标题内容，仅在真值时渲染。heading 属性选择 h1（大字号）或 h2（较小字号，默认 h2）。",
  "demo.docsA.esPropLine": "紧随标题下方的一行弱色说明文字，text-sm text-ink-2（上方有图标/眉题/标题时加 mt-1.5）。",
  "demo.docsA.esPropChildren":
    "可选补充说明内容，位于分隔细线与 action 之间，以居中的较小弱色文本块呈现（最大宽 max-w-md）。",
  "demo.docsA.esPropAction": "主行动插槽，渲染在 mt-5、居中对齐且可换行的弹性容器中，适合放 Button 或链接式按钮。",
  "demo.docsA.esPropHint": "位于行动按钮或进度块下方的第三级弱提示行，字号为 text-control 弱色，顶部留 mt-3 间距。",
  "demo.docsA.esPropProgress":
    '进度配置对象：标签行、Meter 进度条（total <= 0 时改为零值 role="progressbar" 条），以及需同时传 cancelLabel 与 onCancel 才出现的取消按钮。',
  "demo.docsA.esPropHeading":
    '标题的语义标签级别（"h1" 或 "h2"，默认 "h2"）。仅当空状态独占整页唯一一级标题时才使用 "h1"。',
  "demo.docsA.esPropId": "写在标题标签上的 DOM id——供外层容器通过 aria-labelledby 引用。",
  "demo.docsA.esPropBare":
    "为 false（默认）时正文包裹在带 max-w-lg（32rem）限宽与内边距的 CARD 卡片中；为 true 时只渲染居中的普通 div、不设最大宽度。",
  "demo.docsA.esPropClassName": "合并到外层容器上（卡片或 bare div）——例如覆盖卡片壳的 max-w-lg 或 px-6 py-10。",
  "demo.docsA.esInhNoPropsSpread":
    'EmptyStateProps 是封闭接口，不展开原生 div 属性或 role；若需状态变化时播报，请在外层父容器加 role="status" 或 aria-live。',
  "demo.docsA.esInhMeterTotalZero":
    '当 progress.total <= 0 时不渲染 Meter，改渲染一个手动 role="progressbar" 容器（aria-valuemin、aria-valuemax、aria-valuenow 均为 0）。',
  "demo.docsA.esBehIconClone":
    "当 icon 为自定义组件元素或 svg 元素时，通过克隆合并尺寸类与原有 className；其余原生标签元素按原样渲染，不强制改尺寸。",
  "demo.docsA.esBehOrder":
    "正文从上到下依次为：图标圆盘、眉题、标题、分隔细线、children、操作区、进度块与提示文字，间距固定，建议保留一个主操作。",
  "demo.docsA.esMatSummary":
    "不透明纸面卡片（CARD 加 paper-optics 光学层）配琥珀浅底图标圆盘，材质温润克制，适合空状态阅读场景。",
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
    "以真实链接形式触发浏览器原生文件下载，适合导出报表、生成文件或 Blob。若点击后是执行代码而非下载链接，请用 Button。",
  "demo.docsA.dlVarPrimary":
    "琥珀印章面：映射 BTN_PRIMARY 片段（h-10 胶囊、bg-accent-strong、ink-stamp 缎面高光与 PRESS 按压动效）。",
  "demo.docsA.dlVarOutline": '默认外观（size 默认为 "outline"）：映射 BTN_OUTLINE 片段——描边胶囊并带 PRESS 按压动效。',
  "demo.docsA.dlVarSolid":
    "紧凑琥珀墨章外观：胶囊几何承载与 primary 一致的墨章光泽层和悬停上浮、按压回弹物理（悬停上浮而非变暗）。",
  "demo.docsA.dlVarSizeVsVar":
    'size 是历史外观别名（"solid"、"outline"、"primary"，默认 "outline"），不代表像素高度。传了 variant 时优先（face = variant ?? size），新代码建议用 variant。',
  "demo.docsA.dlPropHref":
    "下载目标地址（支持相对路径、绝对 URL、data: 或 blob:），放在锚点 href 上。跨域地址能否指定下载文件名取决于浏览器策略与 Content-Disposition 响应头。",
  "demo.docsA.dlPropSize":
    '历史遗留的外观选择参数（默认 "outline"）——兼容旧调用保留；当同时传入 variant 时被 variant 覆盖。',
  "demo.docsA.dlPropVariant":
    "显式外观别名，按 face = variant ?? size 解析：primary 为 h-10 琥珀墨章，solid 为共享上浮与按压物理的紧凑墨章，其余值用 BTN_OUTLINE。",
  "demo.docsA.dlPropClassName": "在解析出的皮肤片段之后通过 cn() 合并到 <a> 标签上——可覆盖内边距、字号或宽度类。",
  "demo.docsA.dlPropChildren": "按钮文字内容，位于内置前置 Download 图标之后（图标始终渲染在文字之前）。",
  "demo.docsA.dlInhAnchorProps":
    'DownloadButtonProps 继承 Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">：target、rel、aria-label、title、download 文件名与 data-* 均可透传。',
  "demo.docsA.dlInhSpreadAfter":
    '{...props} 在锚点 download 属性之后展开，传 download="report.csv" 可覆盖为指定文件名；href、className、children 已提前解构。',
  "demo.docsA.dlInhForwardRef":
    "通过 React.forwardRef 转发 HTMLAnchorElement ref，可直接获取底层锚点 DOM 元素（与不支持 ref 的 Favicon、Tag 不同）。",
  "demo.docsA.dlBehIcon":
    "children 之前固定渲染一个 16px 的 Download 图标（aria-hidden），组件不提供替换或调整该图标尺寸的 prop。",
  "demo.docsA.dlBehBrowserNative":
    "下载直接依赖浏览器原生链接机制，组件内部不发起 fetch、不转换 Blob 也不弹提示；需要先请求再保存时请在业务侧生成 Blob URL。",
  "demo.docsA.dlMatSummary":
    "同一锚点动作基因的三种外观：安静的描边纸面胶囊（BTN_OUTLINE）、标准高琥珀墨章（BTN_PRIMARY）与紧凑琥珀墨章（SOLID_STAMP 配胶囊几何）。",
  "demo.docsA.dlMatPrimary": "琥珀主按钮皮肤（片段内含油墨印章缎面与 PRESS 按压效果）。",
  "demo.docsA.dlMatOutline": "描边按钮皮肤，适合次要导出链接。",
  "demo.docsA.dlMatSolid":
    "SOLID_STAMP 用胶囊字号与内边距承载 BTN_PRIMARY 的墨章光泽、悬停上浮与按压反馈，使紧凑款悬停上浮而不是变暗。",
  "demo.docsA.dlMatNote":
    "DownloadButton 从 styles/fragments.ts 引入 BTN_OUTLINE、BTN_PRIMARY 与 PRESS；SOLID_STAMP 在本地组合胶囊几何与主按钮墨章、按压样式。",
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
    '在带 role="combobox" 的原生输入框中键入并从 suggestions 回调提供的候选中选择。onValueChange 仅在提交选中时触发，而非每次按键。',
  "demo.docsA.comboVarSugg":
    "联想模式以当前键入文本调用 suggestions(text) 并原样渲染返回结果（不再内部二次过滤）。options 与 suggestions 二选一，同时传时以 suggestions 为准。",
  "demo.docsA.comboVarOptions":
    "静态模式（不传 suggestions）下，当输入文本非空时 Combobox 按 label（非字符串时按 value）做不区分大小写过滤。",
  "demo.docsA.comboVarFree":
    "开启后，焦点移出组件时非空的草稿文本（去除首尾空格）会作为新值提交；未开启时未提交文本在失焦后被丢弃。",
  "demo.docsA.comboVarCache":
    "内部缓存见过的选项与建议 label，因此后续联想结果不再包含该项时，已提交的值仍能显示对应的文字标签。",
  "demo.docsA.comboPropLabel": '同时写入原生输入框（role="combobox"）与弹出列表（role="listbox"）的 aria-label。',
  "demo.docsA.comboPropOptions": "静态候选列表（由 suggestions 驱动列表时请省略）。同时用于填充 label 缓存。",
  "demo.docsA.comboPropSuggestions":
    "渲染期间以当前输入框文本 text 作为 query 调用（不是已提交 value）。返回已过滤好的候选项，组件按返回顺序原样渲染。",
  "demo.docsA.comboPropValue":
    "受控已提交值（current = value ?? inner）。外部修改 value 会清空草稿文本并重置高亮下标；显示文字优先读取缓存的选项 label。",
  "demo.docsA.comboPropDefaultValue": '非受控初始已提交值（内部 inner 初始化为 defaultValue ?? ""）。',
  "demo.docsA.comboPropOnValueChange":
    "仅在 commit 内触发：点击候选项、按 Enter 选中，或 allowFreeText 开启时失焦提交自由文本；每次按键不触发。需逐键查询请用 SearchBox。",
  "demo.docsA.comboPropAllowFreeText": "允许在失焦时提交用户键入的非空自由文本（省略/false 时失焦丢弃未提交输入）。",
  "demo.docsA.comboPropOnPick":
    "在 commit 内紧跟 onValueChange 之后调用的附加回调；点选候选项与 allowFreeText 失焦提交两条路径都会触发。",
  "demo.docsA.comboPropPlaceholder": "原生 input 的 placeholder 属性。",
  "demo.docsA.comboPropDisabled": "设置原生 disabled 与 opacity-40 样式，并阻止聚焦展开与键盘交互。",
  "demo.docsA.comboPropInvalid": "应用 INPUT_INVALID 与聚焦危险边框/光环类，并设置 aria-invalid=true。",
  "demo.docsA.comboPropId":
    '原生 input 的 DOM id（默认 useId 生成），候选列表 id 为 inputId + "-listbox"。传给 Field 或 label 的 htmlFor 可点击聚焦。',
  "demo.docsA.comboPropClassName": '通过 cn("relative inline-flex w-full", className) 合并到外层 span 容器。',
  "demo.docsA.comboInhNativeInput":
    '输入框为原生 input[type="text"]，带 role="combobox"、aria-autocomplete="list"、aria-haspopup="listbox"，属于包内特许的原生组合框实现。',
  "demo.docsA.comboInhPopover":
    '候选列表由 Popover 承载（variant="strong"、align="start"、与输入框同宽、最大高 16rem），内部是 role="listbox" 与 bare Button 组成的 role="option" 行。',
  "demo.docsA.comboBehKeyboard":
    "键盘交互带输入法组合态守卫：ArrowDown 展开并向下移动（末项不循环），ArrowUp 退至 -1，Enter 选中高亮项或首项，Escape 关闭并清空文本。",
  "demo.docsA.comboBehAriaExpanded":
    "aria-expanded、aria-controls 与弹出层均以 open && filtered.length > 0 为展开条件，候选为空时不打开列表；选项按下鼠标时阻止输入框失焦。",
  "demo.docsA.comboBehFreeBlur":
    "焦点移入组件内部或候选列表时忽略失焦；其余失焦在 allowFreeText 开启且文本非空时直接提交（不抢回焦点），否则清空草稿并收起列表。",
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
    "在轻量原生 textarea 中编辑纯文本代码，可选行号与语言标签，不做语法着色。只读高亮代码用 CodeCard，富文本编辑用 TipTapEditor。",
  "demo.docsA.ceVarLine":
    "渲染 aria-hidden 的 w-11 行号列（1..N），通过 translateY 变换跟随 textarea 的 scrollTop 同步滚动。",
  "demo.docsA.ceVarLang": "可选顶部标签栏，在 CODE_CHIP 徽章中显示 lang——lang 为空时整条头部不渲染。",
  "demo.docsA.ceVarMinH":
    "内联 style minHeight 覆盖（CSS 长度字符串）——省略时 textarea 仍有默认 min-h-40（10rem）工具类。",
  "demo.docsA.ceVarCtrl":
    'value !== undefined 时为受控（内部草稿不参与显示），否则以 defaultValue ?? "" 作非受控初值；onChange 始终回传字符串。',
  "demo.docsA.cePropLabel": "写入原生 <textarea> 的 aria-label——务必提供有语义的字段标签。",
  "demo.docsA.cePropValue": "受控文本内容（current = value ?? inner）。受控编辑时与 onChange 一起传入。",
  "demo.docsA.cePropDefaultValue":
    '非受控模式的初始文本，以 defaultValue ?? "" 存入内部 state 作为 textarea 的初始值。',
  "demo.docsA.cePropOnChange": "每次编辑以 event.target.value 字符串回调；当 value 属性未传时同时更新内部 inner。",
  "demo.docsA.cePropLang": "顶部标签栏内 CODE_CHIP 显示的文字——纯视觉标识，不触发语法高亮引擎。",
  "demo.docsA.cePropLineNumbers":
    "为真值时显示行号槽，按当前生效文本（value ?? inner，空串按换行符处理）拆分出的行数计数，因此空内容也显示第 1 行。",
  "demo.docsA.cePropMinHeight": "设置时写入内联 CSS minHeight 样式（内联样式优先级高于 min-h-40 类）。",
  "demo.docsA.cePropDisabled": "设置 textarea 的原生 disabled 属性。",
  "demo.docsA.cePropClassName":
    "通过 cn() 在默认容器样式（圆角描边卡片、bg-code-bg 底色、聚焦时边框加深）之后合并到外层 div。",
  "demo.docsA.cePropRef": "React 19 ref 属性，与内部 textarea ref 组合转发，同时支持回调函数 ref 与 ref 对象。",
  "demo.docsA.ceInhNativeTextarea":
    'CodeEditor 是包内许可的原生 textarea 实现之一：纯等宽编辑缓冲区，固定 spellCheck={false} 与 wrap="off"。',
  "demo.docsA.ceInhTabKey":
    "CodeEditor 未绑定把 Tab 转为插入空格的自定义处理——按 Tab 遵循浏览器默认行为移动焦点（不同于重型 IDE 编辑器）。",
  "demo.docsA.ceBehScrollSync":
    "textarea 滚动时直接以 DOM 样式更新行号内层的 translateY 位移，不触发 React 重渲染；外层行号槽以 overflow-hidden 裁剪。",
  "demo.docsA.ceBehGutterBox":
    "行号槽固定宽度、禁止选中并带右侧分隔线，文字使用等宽 text-xs 与 leading-6 行高，与编辑区行高一致以保持逐行对齐。",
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
    "从预设图片瓦片或本地上传瓦片中选择封面或头像，返回图片 URL（本地文件为 object URL），支持清空为 null。纯文件上传请用 Upload。",
  "demo.docsA.isVarOptions":
    "固定图片 URL 字符串数组，渲染为 64px（size-16）的 radio 瓦片并内嵌 <Image> 缩略图；其后始终跟随上传瓦片。",
  "demo.docsA.isVarUpload":
    "点击虚线上传按钮打开隐藏的图片文件选择框，选中文件经 URL.createObjectURL 转成临时地址后传给 onValueChange。",
  "demo.docsA.isVarClear": "仅当当前值非空时出现——点击调用 pick(null)，回调参数是 null（不是 undefined）。",
  "demo.docsA.isPropLabel":
    '根节点 role="radiogroup" 的 aria-label，同时作为上传按钮的兜底 aria-label 与提示（默认 t("imageselect.upload")）。',
  "demo.docsA.isPropValue":
    "受控所选图片地址（生效值为 value ?? inner）。受控模式下 pick() 不修改内部 inner，需在 onValueChange 中回写 value。",
  "demo.docsA.isPropDefaultValue": "非受控初始选中地址（内部 inner 以 useState(defaultValue) 初始化）。",
  "demo.docsA.isPropOnValueChange":
    "选中瓦片或上传文件时回调字符串 src，清空时回调 null——类型为 string | null，处理函数需兼容 null。",
  "demo.docsA.isPropOptions":
    "预设图片 URL 列表，内部以 src 作 key 因此地址需唯一。省略或传空数组即为仅上传模式（上传瓦片仍保留）。",
  "demo.docsA.isPropDisabled": "同时禁用选项按钮、上传按钮、文件 input 与清除 IconButton，且 pick() 直接提前返回。",
  "demo.docsA.isPropClassName": "通过 cn() 合并到外层 radiogroup 弹性换行容器上（默认类含横向排列与 gap-2 间距）。",
  "demo.docsA.isInhImageAtom":
    '选项瓦片在 bare Button 内渲染包内 Image 原子（alt=""、fade={false}），预设图加载失败时在瓦片内自动回退，不破坏布局几何。',
  "demo.docsA.isInhFileInput":
    '隐藏文件 input（sr-only、tabIndex={-1}）读取 files[0] 后重置 value=""，连续选同一文件也会触发 onChange；上传按钮通过 fileRef.click() 唤起选择器。',
  "demo.docsA.isBehRadioKeys":
    "方向键按选项总数取模循环移动，Home/End 跳到首项或末项；每次移动同时调用 pick(src) 选中对应项，并将焦点移到目标单选按钮。",
  "demo.docsA.isBehObjectUrls":
    "本地文件通过 URL.createObjectURL 生成地址，组件内部不负责回收。频繁替换大图的长驻页面应在宿主侧适时调用 revokeObjectURL 释放。",
  "demo.docsA.isRelUpload": "不带预设图片瓦片、面向通用文件上传的上传控件。",
  "demo.docsA.isRelInput": "用户手动粘贴图片链接时可搭配普通 URL 输入框。",
  "demo.docsA.isRelImage": "预设瓦片内部负责缩略图与失败回退的 Image 原子组件。",
  "demo.docsA.isExPresetMarksTitle": "受控预设封面选择",
  "demo.docsA.isExPresetMarksWhy":
    "本地预设 SVG 地址配合受控 value 与 onValueChange；选中瓦片显示琥珀描边光环，方向键支持漫游选择。",
  "demo.docsA.isExDefaultClearTitle": "非受控默认值与清空回调",
  "demo.docsA.isExDefaultClearWhy": "只传 defaultValue 为非受控预选；清除按钮移除选择并以 null 回调 onValueChange。",
  "demo.docsA.bgWhen":
    "把相关按钮在视觉上组合成一条共享外框或胶囊条（如工具栏图标组）。选中状态仍由子级 Button 或 IconButton 的 props 控制。",
  "demo.docsA.bgVarJoined":
    "默认解析变体：在 GROUP_SHELL 上将子元素融合为一条，去掉子级边框、阴影与两侧圆角，仅保留首尾两端的外侧圆角。",
  "demo.docsA.bgVarDivided":
    "GROUP_SHELL 描边胶囊配 divide-x 分隔线与子级横向微调内边距——保留内部 IconButton 的圆形外观（适合纯图标按钮组）。",
  "demo.docsA.bgVarBare": "纯 inline-flex items-center gap-2 行容器，不带 GROUP_SHELL 外框——只做按钮间距分组的裸行。",
  "demo.docsA.bgVarLegacy":
    '旧布尔参数 joined 把 joined === false 映射为 "bare"，其余映射为 "joined"；显式传入 variant 时始终优先。',
  "demo.docsA.bgPropChildren":
    "按当前变体排布的子按钮（如 Button 或 IconButton）。组件不通过 cloneElement 注入属性，子元素保留各自的 props 与类名。",
  "demo.docsA.bgPropVariant":
    '视觉变体，按 variant ?? (joined === false ? "bare" : "joined") 解析，因此省略 variant 时实际生效值是 "joined"。',
  "demo.docsA.bgPropJoined": "历史布尔别名——新代码请直接用 variant 指定三档外观。",
  "demo.docsA.bgPropClassName": "合并到对应变体的容器 div 上（同时保留该变体的 GROUP_SHELL 或裸 flex 类）。",
  "demo.docsA.bgInhNoRole":
    '渲染普通 div（不带 role="group" 或漫游 tabindex），子按钮保留原生语义与独立 Tab 停靠位；需要分组语义时在外层自行加 role 与标签。',
  "demo.docsA.bgInhChildSelectors":
    "joined 变体用任意子代选择器覆盖直接子元素（去圆角、去边框、去阴影并保留首尾外侧圆角）；按钮外若包额外 div，样式会落在该 div 上。",
  "demo.docsA.bgBehResolutionOrder":
    '变体解析式为 variant ?? (joined === false ? "bare" : "joined")：显式 variant 优先于 joined，同时传 variant="divided" 与 joined={false} 仍渲染 divided。',
  "demo.docsA.bgBehDivRule":
    "divided 模式的分隔线由外层 divide 工具类绘制，且不移除子元素圆角，因此内部 IconButton 仍保持圆形轮廓。",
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
  "demo.docsA.carWhen": "用于整宽横向滑动吸附的内容轮播（如精选卡片、图集），支持触摸滑动与可选的前后悬浮切换按钮。",
  "demo.docsA.carVarSlides":
    "ReactNode 幻灯片数组——每一页都被包进强制 w-full shrink-0 snap-center 的格子中（每个视口格子放一页）。",
  "demo.docsA.carVarArrows": "可选悬浮前后翻页按钮是 32px 纸面小圆盘（细描边配浮起阴影），位于轮播首尾两侧垂直居中处。",
  "demo.docsA.carVarNoArrows":
    "当 noArrows 为真值或 slides.length < 2 时完全不渲染箭头——只有 1 页的轮播也不会画一对禁用箭头。",
  "demo.docsA.carPropSlides":
    "按顺序渲染的幻灯片节点数组（内部以 key={i} 包裹）；数组长度决定末页时下一页按钮的禁用状态。",
  "demo.docsA.carPropLabel": '外层带 role="region" 轮播容器的 aria-label 无障碍名称，请简要描述轮播展示的内容主题。',
  "demo.docsA.carPropNoArrows": "纯滑动/滚动模式：隐藏翻页箭头，但保留滚动吸附与当前页码计算。",
  "demo.docsA.carPropClassName": "通过 cn() 合并到外层 relative 的轮播 region 容器。",
  "demo.docsA.carInhRoles":
    '外层容器设 role="region" 与 aria-roledescription="carousel"；每页包装设 aria-roledescription="slide" 及形如 "1 / 5" 的序号 aria-label。',
  "demo.docsA.carInhIconsRtl":
    "前后箭头图标在 RTL 语言下自动水平镜像，按钮无障碍名称取包内国际化文案 carousel.prev 与 carousel.next。",
  "demo.docsA.carBehNearest":
    "滚动时活动页码跟随最接近容器中心的页块，弹簧滑行期间由 tweeningRef 锁定避免抖动。聚焦区域支持左右方向键（感知 RTL）与 Home/End 翻页。",
  "demo.docsA.carBehGoToInstant":
    "点击箭头收敛页码后同步更新索引，并以 settle 弹簧逐帧 instant 滚动，落定后恢复 scroll-snap。边界按钮置为 disabled，到边时按方向键触发橡皮筋回弹。",
  "demo.docsA.carBehCellBox":
    "滚动容器启用横向强制吸附与隐藏滚动条；每个直接子项被约束为整宽、不收缩、居中吸附的弹性格子。",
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
    "按小写服务 key 渲染品牌或服务图标（如集成列表、模型来源），无需自行引入图标包；未知 key 自动回退为通用 Box 图标。",
  "demo.docsA.svcVarKnown":
    "内置 14 个服务 key（含 github、discord、telegram、cloudflare、google-chat、wechat、weibo、qq、line 等），渲染对应的 simple-icons 品牌矢量图。",
  "demo.docsA.svcVarCase":
    '按 service.toLowerCase() 查表，因此 "GitHub" 与 "github" 命中同一图标；aria-label 仍使用传入的原始字符串。',
  "demo.docsA.svcVarUnknown":
    "未注册的 key 渲染 Lucide Box 图标（带 aria-label={service} 与弱色文字），不会报错或渲染为空白。",
  "demo.docsA.svcPropService": "服务注册表 key（查找时转小写）。已知键映射品牌 SVG，其他值渲染通用 Box 回退。",
  "demo.docsA.svcPropSize":
    "图标像素尺寸：品牌 SVG 通过内联宽高样式设为 size，未知服务的 Lucide Box 回退则接收 size 属性。",
  "demo.docsA.svcPropClassName":
    "已知品牌图标合并到外层包裹 span 的类名中；未命中服务的 Box 回退则直接合并到 svg 元素自身的 className 上。",
  "demo.docsA.svcInhSimpleIcons":
    "品牌图形来自包内部引用的第三方 simple-icons 图标包，使用 ServiceIcon 的业务项目无需自行安装或导入该图标包。",
  "demo.docsA.svcInhBoxRole":
    '无障碍结构因分支而异：已知图标外层包带 role="img" 与 aria-label 的 span；未知回退直接在 Box 的 svg 上设置 aria-label。',
  "demo.docsA.svcInhLobeNames":
    "注册表 key 沿用有图标覆盖的服务命名；上游缺失图形的品牌（如 slack、zitadel）会回退为通用 Box 图标。",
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
    "ChatHeader 用作会话面板顶栏（标题、副标题、状态与操作区），LoadingDots 用作等待模型回复期间的行内加载指示器。",
  "demo.docsA.chbitsVarLead":
    "前置插槽按 avatar ?? icon 取值：传了头像节点优先显示头像，否则显示 icon；插槽外不再额外套一层 span。",
  "demo.docsA.chbitsVarSub":
    "subtitle 或 status 任一非空时渲染第二行：subtitle 弹性截断，status 不收缩地排在后面，均为小号弱色字。",
  "demo.docsA.chbitsVarActions":
    "actions 与 trailing 共用尾部一个不收缩的弹性容器（间距 gap-1），任一非空即渲染，排列顺序为 actions 在前、trailing 在后。",
  "demo.docsA.chbitsVarDots":
    '在 role="status" 容器内渲染三个错峰动画圆点，组件自身不管理挂载状态，请在等待回复时由外部条件挂载。',
  "demo.docsA.chbitsPropTitle": "会话标题，固定渲染为带单行省略的 h2 标题（CARD_TITLE_SM 排版）。纯操作按钮栏可不传。",
  "demo.docsA.chbitsPropSubtitle":
    "第二行弱色副标题（模型名、上下文大小等），放在与 status 同一 flex 行中并包裹 truncate 文本节点。",
  "demo.docsA.chbitsPropStatus":
    '副标题之后的可选实时状态文本（如 "Online"、"Streaming…"），不收缩并带省略截断，长副标题下依然可见。',
  "demo.docsA.chbitsPropAvatar": "前置头像节点——优先级高于 icon 插槽（avatar ?? icon）。头像尺寸由节点自身属性决定。",
  "demo.docsA.chbitsPropIcon": "前置图标插槽——仅在未传 avatar 时使用；如需琥珀柔光圆底请自行在节点上包一层圆形容器类。",
  "demo.docsA.chbitsPropActions": "尾部主操作区（关闭、菜单等 IconButton），在右侧 gap-1 簇内排在最前。",
  "demo.docsA.chbitsPropTrailing": "额外的尾部插槽，排在同一右侧 flex 簇内 actions 之后。",
  "demo.docsA.chbitsPropClassName": '通过 cn(PANEL_HEADER, "bg-bg py-3", className) 合并到 <header> 根元素上。',
  "demo.docsA.chbitsInhHeaderTag":
    "ChatHeader 渲染语义化 header 元素（不显式设 banner 角色），隐式地标随外层容器变化，避免同页意外形成多个 banner 地标。",
  "demo.docsA.chbitsInhLoadingDots":
    'LoadingDots 从主入口或 @hezhijie0327/zjdesign/chat 导出，渲染带 aria-label 的 role="status" 与三个 aria-hidden 圆点，读屏只播报一次状态。',
  "demo.docsA.chbitsBehDelays":
    "三个圆点按 0ms、150ms、300ms 固定延迟错峰播放加载动画，并受全局动效与减弱动效 CSS 规则统一控制。",
  "demo.docsA.chbitsBehLoadingLabel":
    '默认文案过于笼统时可传具体的 label（如 "Waiting for search"），它会直接更新 role="status" 元素的 aria-label。',
  "demo.docsA.chbitsBehTruncate":
    "ChatHeader 中间弹性文字列对标题与副标题做单行省略，状态标签与右侧操作按钮不收缩，窄屏下按钮始终可见。",
  "demo.docsA.chbitsMatSummary":
    "ChatHeader 头部栏位于不透明纸面 bg-bg 上并带 PANEL_HEADER 底部细线——消息列表上方的扁平栏，不用浮动玻璃。",
  "demo.docsA.chbitsMatHeader": "面板头部行片段（flex 对齐、内边距与底部描边线），组件再叠加 bg-bg py-3。",
  "demo.docsA.chbitsMatTitle": "标题排版片段（衬线、base 字号、半粗体、编辑感字距）叠加单行截断。",
  "demo.docsA.chbitsMatNote":
    "两个片段由 ChatHeader.tsx 从 styles/fragments.ts 引入。LoadingDots 使用 animate-typing 关键帧动画，受全局动效开关与减弱动效偏好控制。",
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
    "TabBar 适合手机端 3–5 个一级入口的常驻底部导航，内部已含底部安全区边距；非 TabBar 的底部悬浮件才需额外包 SafeArea。",
  "demo.docsA.mobVarActive":
    '受控选中标签：item.key === activeKey 的项带 aria-current="page" 与 text-accent 琥珀字色；点击标签回调 onPick(item.key)。',
  "demo.docsA.mobVarLabel":
    '底部导航地标的 aria-label，默认取 t("nav.mobileNav")，便于读屏器把底栏与页面内其他导航区分开。',
  "demo.docsA.mobVarSafe":
    'SafeArea 的 edges 属性（默认 "both"）："top" 仅加顶部安全区，"bottom" 仅加底部安全区，"both" 上下都加。',
  "demo.docsA.mobPropItems":
    "标签项数组：每项含唯一 key（作 React key 并与 activeKey 比对）、label 与可选 icon（直接子级 svg 会自动统一为 20px）。",
  "demo.docsA.mobPropActiveKey": "当前激活标签的 key——与 item.key 比较得出 aria-current 与强调色。",
  "demo.docsA.mobPropOnPick": "点击某个标签 Button 时以 item.key 回调——TabBar 自身不改 activeKey，需宿主回写状态。",
  "demo.docsA.mobPropLabel": '<nav> 的 aria-label（解析为 label ?? t("nav.mobileNav")）。',
  "demo.docsA.mobPropClassName": '在 cn(GLASS, "border-x-0 border-b-0 border-t") 之后合并到 <nav> 元素上。',
  "demo.docsA.mobInhTabBarSafe":
    'TabBar 内部已用 SafeArea edges="bottom" 包裹标签行（自带底部安全区边距），直接挂载即可；外层 SafeArea 仅用于非 TabBar 的自定义底栏。',
  "demo.docsA.mobInhButtonCells":
    "每个标签格是应用 TAB_BAR_ITEM 配方的 bare Button（弹性整分宽、纵向居中、最小高 56px），满足触屏点击目标尺寸。",
  "demo.docsA.mobInhSafePlain":
    "SafeArea 只是合并了 pt-safe 或 pb-safe 类与 className 的普通 div，不含导航角色，总高度等于子元素高度加安全区边距。",
  "demo.docsA.mobBehPress":
    "标签格带按压微缩放反馈（active:scale-[0.975]），激活态通过文字颜色区分：选中为强调色文字，未选中为弱色文字悬停加深。",
  "demo.docsA.mobBehIconBox":
    "图标外层包裹强制子级 svg 为 size-5（20px）的 span，因此直接传不带 size 的 Lucide 图标也会按 20px 渲染。",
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
    '用于后台管理页面框架：大屏显示左侧吸顶侧栏，右侧为自适应内容列。放在 AppShell 已有的 main 地标内部时请传 as="div"。',
  "demo.docsA.conVarAsDiv":
    "推荐在 AppShell 内使用（AppShell 已渲染 main 地标）：内容容器渲染为普通 flex-1 div，保证整页只有一个 main 地标。",
  "demo.docsA.conVarAsMain":
    '默认 as="main" 渲染带 flex-1 的主内容地标，适合 ConsoleShell 独立成页时；嵌套在 AppShell 等已有 main 内部时传 as="div"。',
  "demo.docsA.conVarFold":
    "左侧栏在 lg 断点以下隐藏（lg 起显示为 224px 吸顶栏）。组件不内置移动端抽屉或底栏，移动端导航需由宿主另行提供。",
  "demo.docsA.conPropNav":
    "桌面左侧栏 SideNav 渲染的导航项，每项含 id 与 label，可选 icon、trailing、href、disabled 与 onClick。",
  "demo.docsA.conPropActiveId": "透传给 SideNav 的当前激活项 id——命中项获得 bg-surface-2 暖底与 text-accent 字色。",
  "demo.docsA.conPropChildren": "渲染在侧栏旁 min-w-0 flex-1 内容列中的页面主体内容。",
  "demo.docsA.conPropClassName": '通过 cn(FRAME, "flex gap-8 py-8", className) 合并到外层框架容器。',
  "demo.docsA.conPropAs": '内容区元素标签（默认 "main"）——在 AppShell 的 <main> 内使用时按契约传 "div"。',
  "demo.docsA.conPropLabel":
    '左侧导航 nav 的 aria-label（默认 t("nav.mobileNav")）。建议传入如 "Console sections" 的具体名称以区分页面其他导航。',
  "demo.docsA.conInhSideNav":
    '侧栏中带 href 的项渲染为链接（激活时 aria-current="page"）；无 href 的项渲染为 bare Button（激活时 aria-current="true"），点击调用 item.onClick。',
  "demo.docsA.conInhPageSkeleton":
    '配套 PageSkeleton 仅收 className，渲染带 aria-busy="true" 的固定骨架（眉题、标题、4 个指标格与 h-64 面板），便于原位替换为真实内容。',
  "demo.docsA.conInhLabelKey":
    "配套 LabelWithKey 接收 label、keys 与可选 className：左侧为标签文字，右侧是 Hotkey 渲染的并排 Kbd 键帽（仅以间距分隔、无加号）。",
  "demo.docsA.conBehFrameMeasure":
    "外层容器使用 FRAME 片段按 --frame-measure 框架宽度令牌居中限宽并留内边距，不会在超宽屏幕上无界拉伸。",
  "demo.docsA.conBehStickyRail":
    "桌面端侧栏宽 224px 并以 sticky 吸附在 top-8；祖先容器应避免 overflow-hidden，否则会破坏 sticky 吸附效果。",
  "demo.docsA.conMatSummary":
    "ConsoleShell 本身只提供 FRAME 布局几何——内部纸面表面来自 CARD_FLAT 面板与骨架卡，不另起一套深色后台主题。",
  "demo.docsA.conMatFrame": "共享页面限宽容器片段：mx-auto w-full max-w-[var(--frame-measure)] px-4。",
  "demo.docsA.conMatFlat": "PageSkeleton 底部面板使用 CARD_FLAT 扁平描边纸面与 h-64 占位区域。",
  "demo.docsA.conMatNote":
    "FRAME 由 ConsoleShell.tsx 从 styles/fragments.ts 引入；CARD_FLAT 属于配套骨架组件 PageSkeleton，列在此处便于对照。",
  "demo.docsA.conRelChassis": 'AppShell 底盘提供外层 main 地标与页头页脚，ConsoleShell 嵌在其中（此时传 as="div"）。',
  "demo.docsA.conRelPageFrame": "阅读/文档页面的 PageFrame 正文限宽与侧栏布局替代方案。",
  "demo.docsA.conRelSideNav": "ConsoleShell 桌面侧栏内部渲染的 SideNav 导航轨组件。",
  "demo.docsA.conRelSkeleton": "PageSkeleton 骨架占位内部使用的 Skeleton 原子组件。",
  "demo.docsA.conExNavFrameTitle": "带实时侧栏选中的控制台外壳",
  "demo.docsA.conExNavFrameWhy":
    'as="div" 避免嵌套 <main>；无 href 的 SideNav 项渲染为按钮，点击更新 activeId——侧栏在 lg 以上显示、窄屏折叠。',
  "demo.docsA.sparkWhen":
    "在固定 100×100 画布上绘制指标旁的微型趋势（折线、面积或柱条，由 variant 切换），无坐标轴刻度，已合并旧 AreaChart 与 DataBars。",
  "demo.docsA.sparkVarLine":
    "默认折线模式画一条 var(--chart-gold) 色 3px 描边的 polyline，线帽与折角圆润，并设置 non-scaling-stroke。",
  "demo.docsA.sparkVarArea":
    "在折线下方加一块闭合到基线的琥珀柔色多边形（var(--accent-soft)），折线描边同时从 3px 收细为 2.5px。",
  "demo.docsA.sparkVarBars":
    "微型柱条变体：每个数值画一根矩形条，均分 100/n 槽宽（柱宽取槽宽 62% 与 0.6 较大值），以 var(--accent-strong) 按 0–100 比例填充。",
  "demo.docsA.sparkVarClass":
    "默认 SVG 高度 48px（h-12）满宽；通过 className 传其他高度工具类（如 h-24）即可经 cn() 覆盖。",
  "demo.docsA.sparkPropData":
    "数值序列的 x 坐标按序等距分布在 0–100；折线与面积取值域下界为数据最小值与 0 的较小值、上界为数据最大值与 1 的较大值，非负序列基线固定在 0。",
  "demo.docsA.sparkPropLabel": '写入 <svg role="img"> 的 aria-label——描述趋势含义（如“周查询量趋势”）。',
  "demo.docsA.sparkPropVariant": "图形变体：line（默认折线）、area（面积填充）或 bars（柱条）。",
  "demo.docsA.sparkPropClassName": '通过 cn("h-12 w-full", className) 合并到 <svg>——可覆盖高度工具类。',
  "demo.docsA.sparkInhScaleBox":
    'viewBox="0 0 100 100" 配合 preserveAspectRatio="none" 拉伸铺满 CSS 尺寸；折线与面积 y 坐标映射在 5–95 区间（上下各留 5% 边距）。',
  "demo.docsA.sparkInhSpanGuard":
    "所有数值相等时用 span = max - min || 1 防止除零产生 NaN，折线画成水平直线；柱条高度比例收敛在 0 到 1 之间。",
  "demo.docsA.sparkBehStrokeVars":
    "颜色直接引用令牌变量：折线描边 var(--chart-gold)、面积填充 var(--accent-soft)、柱条填充 var(--accent-strong)，随三档主题自动切换。",
  "demo.docsA.sparkBehBarsGeom":
    "柱条将 100 单位宽均分为 n 槽（n 取 data.length 与 1 的较大值），柱宽取槽宽的 62%（最小 0.6），从 y=100 底部向上满幅绘制。",
  "demo.docsA.sparkBehVectorStroke":
    '折线设置 vectorEffect="non-scaling-stroke"，即使 100×100 画布被非均匀拉伸，屏幕描边仍保持 3px（area 为 2.5px）。',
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
    '面积趋势图由 Sparkline 传 variant="area" 实现，在折线下方填充柔和底色以强调量级或累积感；多线叠加对比请用 variant="line"。',
  "demo.docsA.areaVarArea":
    "在折线下方绘制从 (0,100) 到 (100,100) 闭合的面积多边形（填充 var(--accent-soft)），上方折线为 2.5px 的 var(--chart-gold) 描边。",
  "demo.docsA.areaVarLine":
    "只画折线不画面积多边形，线宽略粗为 3px。直接在同一个 Sparkline 上切换 variant 即可，无需引入单独的图表组件。",
  "demo.docsA.areaVarScale":
    "line 与 area 共用值域 min = Math.min(...data, 0)、max = Math.max(...data, 1)；面积多边形向 y=100（对应数值 0）的底部基线闭合。",
  "demo.docsA.areaPropData": "数值序列——映射到 0..100 的 x 坐标，并在 min..max 取值域内映射到 y=5..95 区间。",
  "demo.docsA.areaPropLabel": "svg role=img 的 aria-label——写明指标与时间范围。",
  "demo.docsA.areaPropVariant":
    '组件默认是 "line"——必须显式传 variant="area" 才得到面积填充（本路由演示正是这样传的）。',
  "demo.docsA.areaPropClassName": "合并到 svg 上（默认 h-12 w-full）——可覆盖高度保持满宽。",
  "demo.docsA.areaInhRetiredName":
    '包主入口已不再导出 AreaChart。请改为从 @hezhijie0327/zjdesign 导入 Sparkline 并传 variant="area"。',
  "demo.docsA.areaInhPreserve":
    'SVG 设 preserveAspectRatio="none" 让面积随容器拉伸，折线用 non-scaling-stroke 保持屏幕像素线宽恒定不变。',
  "demo.docsA.areaBehStrokeWidth":
    '折线 strokeWidth 在 area 变体下为 2.5、line 下为 3，让填充层承担视觉重量；折线自身 fill="none"，面积色块由下层 polygon 绘制。',
  "demo.docsA.areaBehPaintOrder":
    "SVG 内先绘制面积 polygon、再绘制折线 polyline，使趋势线始终清晰地压在柔和填充边缘之上。",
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
    "组合仪表盘指标块：等宽主数值、带图标标签、涨跌 delta 与可选迷你趋势线。组件只含内容不带卡片外壳，请放在自有卡片容器内。",
  "demo.docsA.scVarDelta":
    '颜色仅看符号：去掉前导空格后以 "-" 开头显示为跌色，其余字符串（包括 "0.0%" 和 "+0.8%"）都显示为涨色。',
  "demo.docsA.scVarTrend":
    "仅当 trend 数组长度大于 1 时渲染底部 Sparkline（高 32px，无障碍标签取 trendLabel ?? label）；0 或 1 个点不渲染。",
  "demo.docsA.scVarValue":
    '预格式化好的字符串数值（如 "11,235"、"3.4GB"），以 3xl 半粗等宽数字展示；千分位与单位格式化由调用方负责。',
  "demo.docsA.statcPropValue":
    "字符串形式的主指标数字（请先用 toLocaleString 或固定格式转成字符串——number 类型会被 TS 拒绝）。",
  "demo.docsA.statcPropLabel":
    "指标名称，以 text-sm text-ink-2 显示在第二行（未传 trendLabel 时也作为趋势图的默认无障碍标签）。",
  "demo.docsA.statcPropIcon":
    "标签行中位于文字前的可选小图标，尺寸与颜色通过图标自身的 className（如 size-4 text-ink-3）设置。",
  "demo.docsA.statcPropDelta":
    '变化幅度字符串（如 "-12.4%" 或 "+8%"），以等宽小号数字渲染：去前导空格后以 "-" 开头显示为跌色（text-danger），否则显示为涨色（text-ok）。',
  "demo.docsA.statcPropTrend":
    "底部迷你趋势线数据数组，渲染为 32px 高的折线 Sparkline（带轻微负下边距）；至少 2 个数据点才显示。",
  "demo.docsA.statcPropTrendLabel":
    "趋势 Sparkline 的无障碍标签（默认取 label 文本）——多张卡片标签相近时可传更具区分度的描述。",
  "demo.docsA.statcPropClassName": '通过 cn("flex flex-col gap-2", className) 合并到根 div 容器。',
  "demo.docsA.scInhNoFrame":
    "StatCard 根节点只是纵向 flex 加 gap-2 的 div，虽名为 Card 却不画边框、背景或内边距，请放在自有卡片或网格容器中使用。",
  "demo.docsA.scInhInnerSpark":
    "StatCard 给内部 Sparkline 固定传 h-8 与 -mb-1，不提供趋势高度属性；需要自定义趋势高度时可在卡片外部直接组合 Sparkline。",
  "demo.docsA.scBehDeltaOrder":
    "第二行将图标、label 文本与 delta 文本排在同一横向弹性行内（间距 gap-2）；窄屏下过长标签可能换行。",
  "demo.docsA.scBehTrendA11y":
    '趋势线 Sparkline 以 role="img" 渲染，aria-label 取 trendLabel 或 label，描边不随缩放变形；建议传 trendLabel 提供更具体的说明。',
  "demo.docsA.scRelSpark": "StatCard 标签行下方的趋势折线正是由 Sparkline 渲染。",
  "demo.docsA.scRelStat": "Statistic 使用衬线大数字，并提供更自由的 ReactNode 数值与 delta 插槽。",
  "demo.docsA.scRelDash": "更紧凑账户/用量面板的 StatTile dt/dd 指标瓦片。",
  "demo.docsA.statcExDashboardRowTitle": "带正负 delta 与趋势线的指标行",
  "demo.docsA.statcExDashboardRowWhy":
    "三张带图标与 delta 的指标卡——两张传 trend 的画出迷你趋势线，未传 trend 的干净省略 svg。",
  "demo.docsA.statcExDeltaSignTitle": "按符号着色的 delta 规则",
  "demo.docsA.statcExDeltaSignWhy":
    '负值 "-2.5%" 染 text-danger，而 "+0.4%" 与 "0.0%" 都是 text-ok——验证只看负号不看业务好坏的着色规则。',
  "demo.docsA.blWhen": "以语义化 ul 渲染横向排行条形列表（如来源、类目 Top 榜），条形长度按列表中最大非负权重归一化。",
  "demo.docsA.blVarWeight":
    "每行权重按列表最大非负权重归一化（全不大于 0 时最大值取 1）；0 权重的行仍保留标签与数值读数。",
  "demo.docsA.blVarValueLabel":
    '可选自定义读数节点，覆盖默认的千分位数值格式化（如传 "48.2k" 或 "86%" 以适配较窄的右侧数值列）。',
  "demo.docsA.blPropItems":
    "按传入顺序渲染的数据项（组件内部不排序，需先自行排好数组）；行 key 由 label 字符串（缺省为 row）与下标组合生成。",
  "demo.docsA.blPropClassName": '通过 cn("space-y-2", className) 合并到外层 <ul> 上——默认行间距 space-y-2。',
  "demo.docsA.blInhMeter":
    '每个 BarRow 内嵌 Meter 原子（role="meter"、强调色填充、16px 轨道），条形长度通过 GPU 友好的 scaleX 变化而非 width 布局动画。',
  "demo.docsA.blInhMeterAria":
    "仅当 item.label 为字符串时 Meter 才获得 ariaLabel；传 JSX 节点作 label 时 Meter 的 ariaLabel 为 undefined，需在外层提供可读上下文。",
  "demo.docsA.blBehColumns":
    "固定三段列宽：左侧 128px 标签列（超长省略），中间弹性伸缩的 Meter 进度条，右侧 48px 右对齐等宽数值列，窄容器优先压缩中间条形。",
  "demo.docsA.blBehValueFallback":
    "数值读数取 item.valueLabel ?? item.weight.toLocaleString()：仅在 null 或 undefined 时回退默认格式化（空字符串会显示为空白）。",
  "demo.docsA.blRelMeter": "每条横向进度条的轨道与填充条底层使用的 Meter 组件。",
  "demo.docsA.blRelDonut": "DonutChart 用环扇与图例百分比表达份额占比，而 BarList 突出绝对权重排行。",
  "demo.docsA.blRelPie": "部分占整体饼图份额视图，适合类别少且重份额的场景。",
  "demo.docsA.blExSourceWeightsTitle": "域名访问权重排行",
  "demo.docsA.blExSourceWeightsWhy": "各项按最大权重自动归一化画出比例 Meter 条，右侧默认显示千分位格式化读数。",
  "demo.docsA.blExCustomLabelsZeroTitle": "自定义读数与 0 权重保留行",
  "demo.docsA.blExCustomLabelsZeroWhy": "valueLabel 自定义紧凑读数，权重为 0 的项依然完整渲染整行与进度条轨道。",
  "demo.docsA.donutWhen":
    "用于直观展示占比构成，由 144px 圆环、环心汇总数字与百分比图例组成。类目较多时优先用 BarList，看趋势走向用折线图。",
  "demo.docsA.dcVarCenter":
    "仅当 centerValue 非空时才渲染环心文字层；centerLabel 位于 centerValue 下方同一容器内，单独传 centerLabel 不会显示。",
  "demo.docsA.dcVarFilter":
    "计算角度与总占比前先剔除 value <= 0 的切片，因此零值或负值不会绘制出反向扇区或多余图例项。",
  "demo.docsA.dcVarRamp":
    "扇区按 12 色 CHART_SERIES 令牌色板循环取色（首色为 var(--chart-gold)），随亮暗与纯黑主题自动换色。",
  "demo.docsA.donutPropData":
    "切片数据数组（字符串 label 与数值 value），从 12 点方向起顺时针绘制；label 用于原生悬浮提示、图例文字与 key。",
  "demo.docsA.donutPropLabel":
    '设置在 role="img" 外层圆环容器上的无障碍名称；内部 SVG 为 role="presentation"，读屏器只播报一个带标签的图形。',
  "demo.docsA.donutPropCenterValue": '环心主数字字符串（如 "11.1k"），以 18px 半粗等宽数字呈现；需自行做好格式化。',
  "demo.docsA.donutPropCenterLabel":
    "圆环中心 centerValue 下方的弱色说明文字，仅在 centerValue 同时传入且非空时才渲染。",
  "demo.docsA.donutPropClassName": "合并到包裹圆环与 Legend 的外层横向 flex 容器（flex items-center gap-6）。",
  "demo.docsA.dcInhSlicePath":
    "圆环扇区在 42×42 viewBox 上生成：圆心 (21, 21)、外半径 18.9155、内半径 12.9155，环厚约占外半径的 32%。",
  "demo.docsA.dcInhLegend":
    "传给图例 Legend 的数据含 label、千分位格式化的原始数值、取整百分比提示（toFixed(0)）以及与扇区一致的色板颜色。",
  "demo.docsA.dcBehRounding":
    "扇区悬停提示保留 1 位小数（toFixed(1)），图例数值四舍五入为整数百分比（toFixed(0)），因此图例各项相加可能为 99% 或 101%。",
  "demo.docsA.dcBehFixedRing":
    "圆环固定为 144px 不收缩，图例占据剩余弹性宽度；窄侧栏中建议使用简短分类名，让图例文字自然截断而不挤压圆环。",
  "demo.docsA.dcRelPie": "饼图 PieChart 是无中空圆心、无中心文字的全扇区兄弟组件。",
  "demo.docsA.dcRelBarList": "比较较多细分类目大小时横向排行条比圆环更易读。",
  "demo.docsA.dcRelSpark": "Sparkline 表达随时间变化的趋势，而非某一时刻的构成占比。",
  "demo.docsA.donutExTrafficShareTitle": "带中心总量与说明的圆环图",
  "demo.docsA.donutExTrafficShareWhy": "同时传入 centerValue 与 centerLabel 填充环心文字，正数切片从正上方顺时针绘制。",
  "demo.docsA.donutExZeroFilterCenterlabelTitle": "非正值剔除与 centerLabel 注意点",
  "demo.docsA.donutExZeroFilterCenterlabelWhy":
    "0 与负值切片不出现在环与图例中；只传 centerLabel 不传 centerValue 时不渲染中心文字层。",
  "demo.docsA.pieWhen":
    "用实心扇形展示 2–6 个分类的占比，配侧边图例。需要显示环心总数用 DonutChart，精确比较数值大小用 BarList。",
  "demo.docsA.pcVarWedge":
    "从圆心出发的实心扇形（100×100 画布上内半径为 0），没有中心孔洞；PieChartProps 也不提供 centerValue、centerLabel 属性。",
  "demo.docsA.pcVarLabel":
    'PieChart 把 role="img" 与 aria-label={label} 直接放在 144px 的 SVG 元素上（与把无障碍标签放在外层 div 的 DonutChart 不同）。',
  "demo.docsA.pcVarFilter": "角度计算前先剔除 value <= 0 的切片；过滤后为空时安全渲染空 SVG 与空图例，不会因除零报错。",
  "demo.docsA.piePropData": "切片的 label 与 value——从顶部 -90° 起顺时针按 (value / total) * 360° 展开扇区。",
  "demo.docsA.piePropLabel": '直接写在 <svg role="img"> 上的 aria-label（圆饼尺寸固定 size-36 即 144px）。',
  "demo.docsA.piePropClassName": "合并到包裹 svg 与 Legend 的外层横向 flex 容器。",
  "demo.docsA.pcInhDonutSiblings":
    "与 DonutChart 共用切片过滤、CHART_SERIES 色序与图例布局，互换时只需换标签并去掉 PieChart 不支持的 centerValue、centerLabel。",
  "demo.docsA.pcInhSliceTitle":
    "每个扇区 path 内嵌原生 <title> 提示（含数值与一位小数百分比）——饼图自身不挂载自定义浮层 tooltip。",
  "demo.docsA.pcBehSingleFull":
    "只有一个正数分类时扇区角度为完整 360°，路径函数可正确处理整圆绘制，图例中也正常列出该项。",
  "demo.docsA.pcBehLegendHint": "图例项与圆环图一致：数值千分位显示、百分比取整显示，色点与扇区填充色一致。",
  "demo.docsA.pcRelDonut": "带环心文字层与中空环几何的 DonutChart。",
  "demo.docsA.pcRelBar": "需要对齐数值列做精确大小排行的 BarList 横向条形图。",
  "demo.docsA.pcRelSpark": "趋势时间序列请用 Sparkline，静态构成份额用饼图。",
  "demo.docsA.pieExCategoryWedgesTitle": "实心分类份额扇区",
  "demo.docsA.pieExCategoryWedgesWhy": "四个正数分类画出实心扇形，svg 自身带 aria-label，图例色点与扇区颜色一一对应。",
  "demo.docsA.pieExZeroSliceDropTitle": "零值扇区剔除",
  "demo.docsA.pieExZeroSliceDropWhy": "值为 0 的分类不会生成扇区或图例行，占比只反映非零切片。",
  "demo.docsA.seglineWhen":
    "按数值高于或低于参考线对折线分段着色，跨线处连线保持连续。组件为绝对定位 SVG 覆盖层，父容器需设 relative 与明确高度。",
  "demo.docsA.slVarRef":
    "分界线判断为 v >= reference（恰好等于参考线归入上方颜色一侧）；参考线数值始终包含在纵轴取值域内。",
  "demo.docsA.slVarStrokes":
    "默认参考线上方用 stroke-ok、下方用 stroke-danger；红涨绿跌等配色习惯直接对调这两个类名字符串即可。",
  "demo.docsA.slVarParent":
    "SVG 以 absolute inset-0 填满父容器且对读屏隐藏；请包一层带 relative 和明确高度的父容器（如同时设置 relative 与高度类 h-32 的 div）。",
  "demo.docsA.seglinePropSeries":
    "从左到右绘制的数值序列（x 坐标在序号上均匀铺开，少于 2 个点时为 0）；坐标缩放计算会过滤非有限数值。",
  "demo.docsA.seglinePropReference": "决定上下分色区间的参考阈值——通过 extra 参数一并纳入 y 轴取值域计算。",
  "demo.docsA.seglinePropBullStroke": "位于参考线上方（含等于）段的描边类——可传任意 Tailwind stroke-* 类名。",
  "demo.docsA.seglinePropBearStroke": "严格低于参考线段的描边类——红涨市场习惯可与 bullStroke 互换。",
  "demo.docsA.seglinePropClassName": '通过 cn("absolute inset-0 h-full w-full", className) 合并到 SVG 元素。',
  "demo.docsA.slInhScaleMath":
    "按公式 ((max + span*0.08 - value) / (span*1.16)) * 100 计算纵向位置，在极值上下各留 8% 余量，使波峰波谷不贴住画布边缘。",
  "demo.docsA.slInhDecorative":
    'SVG 固定 aria-hidden="true" 纯装饰——请搭配可见数值摘要文本或外层可读文字，为读屏用户提供等价信息。',
  "demo.docsA.slBehConnectedRuns":
    "数值跨越参考线时新建一段折线，并以上一段的末点作为起点，使相邻两种颜色的线段共享交点而不断开。",
  "demo.docsA.slBehStrokeWidth":
    '每段折线均以 fill="none"、strokeWidth="1.25" 与 non-scaling-stroke 渲染，无论容器宽高比如何变化都保持清晰的 1.25px 线宽。',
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
    "在有尺寸的 relative 容器内绝对覆盖一条填充趋势线，支持自定义描边与填充类名，适合横幅底纹或指标卡衬底；随文内联请用 Sparkline。",
  "demo.docsA.rlVarClasses":
    "描边与填充均通过 className 上的颜色工具类设置（默认 stroke-accent 与 fill-accent-soft），可换成其他令牌色类。",
  "demo.docsA.rlVarLen": "当 series.length < 2 时组件直接返回 null——0 或 1 个数据点完全不渲染 svg 元素。",
  "demo.docsA.rangelinePropSeries":
    "数值序列——至少 2 个点才渲染；纵向取值域由 makeChartScale(series) 带上下 8% 余量计算。",
  "demo.docsA.rangelinePropStrokeClass": "应用在折线 polyline 上的 Tailwind 类——令牌色类在明暗/纯黑主题下自动适配。",
  "demo.docsA.rangelinePropAreaClass": "应用在面积 path 上的 Tailwind 填充类——path 向下闭合到底部边缘 y=100。",
  "demo.docsA.rangelinePropClassName":
    "在默认的 absolute inset-0 满宽高定位类之后合并到 SVG 的 className；父容器需设 relative 与明确尺寸。",
  "demo.docsA.rlInhAreaPath":
    "面积路径从末点垂直向下闭到右下角 (100, 100)，再沿底边回到左下角 (0, 100)，与 Sparkline 直接斜连首尾点的闭合方式不同。",
  "demo.docsA.rlInhAbsolute":
    "RangeLine 的 SVG 为绝对定位覆盖层（inset-0、aria-hidden），父容器需设 relative 与明确高度，否则会塌缩或相对远端祖先定位。",
  "demo.docsA.rlBehPolyStroke":
    "折线点集坐标保留两位小数，strokeWidth 固定 1.5 并使用 non-scaling-stroke，任意容器尺寸下屏幕线宽恒为 1.5px。",
  "demo.docsA.rlBehFirstLast":
    "当 series 长度小于 2 或首尾元素为 undefined 时直接返回 null，避免生成单点或含 NaN 的畸形 SVG 路径。",
  "demo.docsA.rlRelSegment": "需要按参考线上下分段着色的线段图请用 SegmentLine。",
  "demo.docsA.rlRelSpark": '需要随文档流内联高度面积图时用 Sparkline variant="area"。',
  "demo.docsA.rlRelStatCard": "StatCard 自带迷你趋势线；RangeLine 适合自定义卡片底层覆盖。",
  "demo.docsA.rangelineExDefaultAreaTitle": "有尺寸容器中的覆盖面积线",
  "demo.docsA.rangelineExDefaultAreaWhy": "放在 relative h-32 父容器内，面积填满容器并画出 1.5px 琥珀色折线。",
  "demo.docsA.rangelineExSingleNullCustomTitle": "单点不渲染与自定义皮肤对照",
  "demo.docsA.rangelineExSingleNullCustomWhy":
    "左侧传单个数据点演示组件返回 null 不画 svg；右侧传多点数据配自定义描边与面积色类。",
  "demo.docsA.wmWhen":
    "用于渲染 ZJ 产品字标：衬线半粗体名称加琥珀色句点，从 @hezhijie0327/zjdesign/brand 引入。children 无需自带结尾句点。",
  "demo.docsA.wmVarText":
    '纯品牌名称字符串（如 "ZJDesign"），末尾无需句号；Wordmark 会自动在末尾追加 BRAND_DOT 句点元素。',
  "demo.docsA.wmVarClass":
    "默认字号为基础 text-xl、sm 及以上 sm:text-2xl。只传无前缀 text-4xl 覆盖不掉 sm:text-2xl，桌面端大尺寸需同时传 sm:text-*。",
  "demo.docsA.wmVarDot": "在 BRAND_DOT 之后合并到 aria-hidden 句点 span 上的类——例如传 bg-ink-3 做单色印刷字标。",
  "demo.docsA.wmPropChildren": '渲染在句点前的品牌名内容——通常是 "ZJBlog"、"ZJKVM" 等字符串。',
  "demo.docsA.wmPropClassName":
    "在默认样式之后通过 cn() 合并。sm:text-2xl 与基础 text-* 属于不同的 tailwind-merge 分组，桌面端放大字号时需显式覆盖 sm:text-2xl。",
  "demo.docsA.wmPropDotClassName":
    "通过 cn() 合并到句点 BRAND_DOT 节点上，传入 bg-ink-3 等背景色工具类即可干净覆盖默认的 bg-brand-period。",
  "demo.docsA.wmInhExports":
    "Wordmark 可从 @hezhijie0327/zjdesign/brand、./layout 或主入口导入；FamilyMark 仅从 @hezhijie0327/zjdesign/brand 导出，主入口不提供。",
  "demo.docsA.wmInhAriaDot":
    '句点 span 带 aria-hidden="true"，外层为普通 span，读屏器只朗读产品名称而不会额外读出装饰性句点。',
  "demo.docsA.wmBehDotGeometry":
    "句点使用 BRAND_DOT 片段（边长 0.25em、左间距 0.14em、品牌句点色），基于 em 相对单位随继承字号等比缩放。",
  "demo.docsA.wmBehNoWrap":
    "外层使用 whitespace-nowrap 保证品牌名不换行；同一行的相邻弹性文本建议设置 min-w-0 以便围绕字标收缩布局。",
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
    "生成 1200×630 固定像素的社交分享卡片画布，专为截图导出设计；文案均为字符串属性，另支持 lang、forceLight 与 className。",
  "demo.docsA.ogVarForceLight":
    "只在卡片根节点局部施加 .theme-light 作用域，使深色或纯黑页面中的 OG 导出仍保持暖亮纸面，不影响 html 类或全局主题。",
  "demo.docsA.ogVarFollow":
    "去掉局部 theme-light 作用域，让卡片继承周围当前主题调色板（纸色、墨色、强调色随当前主题变化）。",
  "demo.docsA.ogVarFixed":
    "根节点固定 1200×630px，不做流式重排。页面预览请在外层 overflow-hidden 容器中用 CSS transform 缩放，而不是修改内部字号。",
  "demo.docsA.ogPropKicker": "标题上方的眉题行（22px 等宽加宽字距弱色字），文字前带一颗琥珀色实心小圆点。",
  "demo.docsA.ogPropTitle":
    "大号衬线主标题（h1，108px 粗体）。文案长度建议控制在 1200px 画布宽度内，换行过多会下压底部固定位置的署名与域名。",
  "demo.docsA.ogPropMotto":
    "标语文字（34px、次级墨色），左侧带加粗琥珀竖线与左内边距；继承正立衬线字体（无斜体），中文不会出现 faux-italic 倾斜。",
  "demo.docsA.ogPropAuthor":
    "左下角署名——绝对定位 bottom-[72px] left-24，等宽 text-[22px] 宽字距弱色字（物理左侧定位）。",
  "demo.docsA.ogPropHost": "右下角域名——绝对定位 bottom-[72px] right-24，等宽 text-[26px] 弱色字（物理右侧定位）。",
  "demo.docsA.ogPropLang":
    '卡片根节点上的 HTML lang 属性（默认 "zh-CN"）。非中文文案请传 "en" 或对应的 BCP-47 语言标签。',
  "demo.docsA.ogPropForceLight":
    "只在卡片根节点施加 .theme-light 浅色作用域（默认 true），不修改 documentElement 的类名或全局主题上下文。",
  "demo.docsA.ogPropClassName": "在默认尺寸/排版类（及 forceLight 时的 theme-light）之后通过 cn() 合并到根容器。",
  "demo.docsA.ogInhSelectorHook":
    "根节点自带 data-og-card 属性——方便用 Playwright 等元素级截图工具直接定位精确的 1200×630 卡片节点。",
  "demo.docsA.ogInhSubpath":
    "OgCard 与 OgCardProps 从 @hezhijie0327/zjdesign/brand 子路径导出（不在主入口——公开令牌为 brand:OgCard）。",
  "demo.docsA.ogBehPhysicalAnchors":
    "底部两角使用物理定位 left-24 与 right-24（非逻辑 start/end）——即使 lang 设为从右向左语言，署名仍在左、域名仍在右。",
  "demo.docsA.ogBehFlexCenter":
    "眉题、标题与标语组成的文本块在 630px 高度内垂直居中，作者与域名则绝对固定在底部左右两角，不受正文换行高度影响。",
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
    "用于导航栏、产品卡片或关于页展示 ZJ 产品品牌图形。传入 product 复用官方 favicon 图形，避免手绘路径导致图标走样。",
  "demo.docsA.fmVarProduct":
    "首选属性，取五个标准 FamilyMarkKey 之一，直接渲染 FAMILY_MARKS 中官方产品图形结构并填充品牌渐变。",
  "demo.docsA.fmVarGlyph":
    "自定义路径 d 或 FAMILY_GLYPHS 令牌。已注册的图形 d 会解析为标准产品路径，未识别的 d 则用 strokeWidth 绘制单条无填充描边路径。",
  "demo.docsA.fmVarHideDot": "隐藏右下角标志性锚点圆（100 视图下 cx=81 cy=81 r=8，液态水珠高光圆点），只保留主体图形。",
  "demo.docsA.fmVarLabel": '省略时 svg 纯装饰（aria-hidden=true）；传入后变为无障碍图形（role="img" 加 aria-label）。',
  "demo.docsA.fmPropProduct": "标准产品键——与 glyph 同时传入时优先采用 product（canonical = product ?? ...）。",
  "demo.docsA.fmPropGlyph":
    "自定义 SVG path 的 d 字符串或 FAMILY_GLYPHS 令牌 d，仅在未传 product 时生效；命中已知图形用官方结构，其余按单条描边路径绘制。",
  "demo.docsA.fmPropSize": "渲染的正方形像素边长，写入 svg 的 width 与 height 属性（viewBox 按比例缩放）。",
  "demo.docsA.fmPropLabel": '无障碍标签：非空时设置 role="img" 与 aria-label；省略时设 aria-hidden="true"。',
  "demo.docsA.fmPropHideDot": "为 true 时不渲染锚点圆；主体图形（标准或自定义）照常渲染。",
  "demo.docsA.fmPropStrokeWidth":
    "描边宽度仅作用于非标准的自定义路径；内置标准产品图形使用 FAMILY_MARKS 中各自登记的 strokeWidth，不受此项覆盖。",
  "demo.docsA.fmPropClassName": '通过 cn("shrink-0", className) 合并到 svg——自带 shrink-0 防止 flex 挤压变形。',
  "demo.docsA.fmInhGradientIds":
    "每个 SVG 定义独立的 linearGradient，id 使用当前实例 useId 去冒号后的后缀，避免同页多个 FamilyMark 互相串用渐变定义。",
  "demo.docsA.fmInhColors":
    "材质取自 familyMarks.ts 的 FAMILY_MARK_MATERIAL：φ 位置多段缎面琥珀渐变（0% / 38.2% / 61.8% / 100%）、暖色接触阴影滤镜与偏心径向高光液态水珠圆点，与 favicon 文件完全同源；SVG 底面保持透明。",
  "demo.docsA.fmBehCanonicalShapes":
    "品牌图形渲染器支持 5 种图元：纯描边 path、fillPath、circle、line 与圆角 rect，完整保留官方 favicon 的线帽与转角特征。",
  "demo.docsA.fmBehSvgArtwork":
    "product 品牌图形与 favicons/*.svg、familyMarkSvg 共用 src/brand/familyMarks.ts 单一来源；请直接使用 FamilyMark，不要手绘近似路径。",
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
    '以圆形玻璃图标按钮跳回页面顶部，或用 direction="bottom" 跳到底部；内部滚动容器（如聊天列表）可通过 visible 与 onJump 受控。',
  "demo.docsA.bttVarTop":
    "默认形态用向上箭头，当 window.scrollY 大于 threshold（默认 400）时出现，点击平滑回顶部（传入 onJump 则由回调接管）。",
  "demo.docsA.bttVarBottom":
    "使用向下箭头图标，仅当页面可滚动高度超过阈值且用户尚未接近底部时显示；label 默认取本地化的跳到底部文案。",
  "demo.docsA.bttVarControlled":
    "传入 visible 后由宿主接管显隐并跳过 window 滚动监听；onJump 则完全替代默认的页面平滑滚动，适合聊天容器内跳底。",
  "demo.docsA.bttPropDirection":
    "滚动方向：决定向上或向下箭头图标、目标位置（0 或页面总滚动高）、默认无障碍文案以及自动显隐条件。",
  "demo.docsA.bttPropLabel":
    'IconButton 的无障碍名称与悬停提示，默认按 direction 取本地化文案 t("misc.backToTop") 或 t("misc.jumpToBottom")。',
  "demo.docsA.bttPropThreshold": "非受控窗口滚动监听的距离阈值（px）——传入受控 visible 后不生效。",
  "demo.docsA.bttPropPosition":
    '"fixed" 相对视口固定（end-6 z-40 加 FAB_STACK 底部偏移）；"absolute" 相对最近定位祖先（end-6 z-20）且不带默认底部偏移，需自行设 bottom-* 或 style。',
  "demo.docsA.bttPropVisible": "受控显隐覆盖——传入后不再注册 window 滚动监听，完全按该布尔值显隐。",
  "demo.docsA.bttPropOnJump": "自定义跳转回调——点击时仅执行 onJump() 并立即返回，不执行默认的 window animateScroll。",
  "demo.docsA.bttPropStyle": "透传给底层 IconButton 的内联样式对象（可用于补充 bottom 偏移或局部定位参数）。",
  "demo.docsA.bttPropClassName":
    "在定位与 GLASS 类之后合并到 IconButton，因此 bottom-4 等位置类能覆盖默认偏移（如 absolute 定位时）。",
  "demo.docsA.bttInhIconButton":
    '基于 IconButton variant="ghost" 组合 40px 圆形 GLASS 玻璃外壳、fixed 模式底部偏移与玻璃进出动画；label 用作 aria-label。',
  "demo.docsA.bttInhFabStack":
    'position="fixed" 时叠加 FAB_STACK.baseBottom，与目录折叠悬浮按钮共享底部偏移，避免右下角两个圆形悬浮按钮重叠。',
  "demo.docsA.bttBehExitPresence":
    "退出过渡期间通过 useExitPresence 短暂保留节点并播放退场动画，同时设置 pointer-events-none、inert 与 aria-hidden，立即使其退出键盘 Tab 顺序。",
  "demo.docsA.bttBehScrollListener":
    "非受控模式下在 window 上挂 passive 滚动监听，并在挂载时立即同步一次显隐；卸载或转为受控 visible 时移除监听。",
  "demo.docsA.bttBehReducedMotion":
    "默认跳转调用 hooks 中的 animateScroll：允许动效时平滑滚动，系统开启减弱动效时立即定位到目标位置。",
  "demo.docsA.bttMatSummary": "浮在页面内容上方的圆形 GLASS 玻璃外壳，符合玻璃材质用于悬浮控件而非阅读正文底层的定位。",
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
    "演示后台仪表盘常用基础件的组合方式，包括 CARD_FLAT 卡片、带提示标题、StatTile 指标块、代码片段与骨架屏切换。",
  "demo.docsA.dashVarStatTile":
    "每个 StatTile 渲染一个内含 dt 标签与 dd 数值的 div，外层请放 dl 标签中以保证定义列表语义合法。",
  "demo.docsA.dashVarMono":
    "开启后数值用等宽字体显示，适合计数或耗时指标；数值超长会省略，把完整精确值传给 title 可在悬停时查看。",
  "demo.docsA.dashVarTips":
    "tips 非空时在 Tooltip 内渲染可交互的 bare Button 触发器；省略或空串则渲染带相同 Info 图标的不可交互 span。",
  "demo.docsA.dashVarSkel":
    'PageSkeleton 自带 aria-busy="true"，骨架结构（4 个指标格与 h-64 面板）与加载后布局对齐；切换为真实内容时将其卸载即可移除 aria-busy。',
  "demo.docsA.dashBehUnitFont":
    '单位文本自动切换为较小的无衬线弱色字体并留左侧间距。建议通过 unit 属性传入（如 "ms"、"tokens"），不要拼进 value 字符串。',
  "demo.docsA.dashBehLabelWithKey":
    "LabelWithKey 左侧为标签文字，右侧用 Hotkey 渲染相邻的 Kbd 键帽，仅以间距分隔不加加号；keys 中重复的键名也会生成唯一 React key。",
  "demo.docsA.dashBehCardFlat":
    "CARD_FLAT 是带细描边的扁平纸面片段，不带卡片阴影与纸面光学层，多个面板叠放在页面底色上干净清爽。",
  "demo.docsA.dashBehNoCodeInsideCards":
    "代码卡片展示宿主 AppShell 接线与安装命令示例；业务项目接入时应固定 @hezhijie0327/zjdesign 的精确版本号。",
  "demo.docsA.dashRelStat": "大号衬线数字的 Statistic 指标展示，可作为带边框紧凑 StatTile 的替代。",
  "demo.docsA.dashRelSkeleton": "PageSkeleton 内部组合使用的 Skeleton 骨架原子组件。",
  "demo.docsA.dashRelTooltip": "TitleWithTips 在 tips 非空时包裹 bare Button 所用的 Tooltip 提示层。",
  "demo.docsA.dashRelConsole": "同样在后台框架中组合 LabelWithKey 与 PageSkeleton 的控制台组件页。",
  "demo.docsA.edWhen":
    "介绍 TipTap 的四件周边面板（工具栏、选中气泡、提及与斜杠菜单）。自建编辑器外壳可单独挂载；使用 TipTapEditor 传 toolbar 与 mentionPeople 即可自动接好。",
  "demo.docsA.edVarToolbar":
    '常驻不透明纸面工具栏（role="toolbar"、纸面底色配底边细线，非玻璃材质），支持隐藏滚动条的横向溢出滚动，放在 EditorContent 正上方。',
  "demo.docsA.edVarBubble":
    "选中文字后浮出的玻璃格式气泡（粗体、斜体、删除线、行内代码、链接），在编辑器或气泡聚焦时（或链接输入框打开时）保持显示。",
  "demo.docsA.edVarMention":
    "提及功能配对用法：在 useEditor 的 extensions 中注册 MentionMenu 扩展，并渲染传同一 editor 与 people 的 TipTapMentionMenu；people 支持热更新。",
  "demo.docsA.edVarSlash":
    "由 slashKey 插件状态驱动的斜杠命令列表。TipTapEditor 默认注册 SlashMenu 扩展，并在 toolbar && !plainMode 时挂载界面。",
  "demo.docsA.edPropEditor":
    "与 EditorContent 共享的 TipTap Editor 实例（useEditor 挂载前可能返回 null，建议先判空渲染）。务必传入同一个编辑器实例。",
  "demo.docsA.edPropClassName":
    '在基础样式与隐藏滚动条类之后通过 cn() 合并到 role="toolbar" 栏上，例如传 rounded-t-card 与下方圆角编辑器卡片顶部贴合。',
  "demo.docsA.edInhSameInstance":
    "四个周边面板都接收同一个 TipTap Editor 实例并用 useEditorState 订阅状态；请传入正文 TipTapEditor 正在使用的同一实例。",
  "demo.docsA.edInhEditorPropsNote":
    "Props 接口精简封闭（字段见上方 Types）：BubbleMenu 与 SlashMenu 仅收 editor，MentionMenu 收 editor 与 people，TipTapToolbar 还接受 className。",
  "demo.docsA.edInhLazyNote":
    "TipTap 与 ProseMirror 运行时体积较大且位于 ./editor 域；对首屏包体积敏感的场景建议懒加载编辑器路由，避免在首页静态引入。",
  "demo.docsA.edBehToolbarState":
    "通过 useEditorState 追踪粗体、斜体、删除线、行内代码、链接、H1/H2 标题与列表的激活态；操作从 editor.chain().focus() 起链，点击后焦点回到正文。",
  "demo.docsA.edBehBubbleShow":
    "选区为空时气泡菜单隐藏（链接输入框打开期间除外），且要求编辑器聚焦或焦点位于气泡内部，避免选区失焦后气泡残留。",
  "demo.docsA.edBehMentionSlashState":
    "提及菜单按插件 query 过滤候选，仅在有匹配项时展开列表，避免空框残留；位置由 computeFloatingMenuPos 计算（宽 224px）。",
  "demo.docsA.edBehSlashLabels":
    "斜杠命令文案跟随语言切换自动本地化，通过 setSlashMenuLabels 写入插件状态，无需重建编辑器；高亮项变化时自动滚动到可见区域。",
  "demo.docsA.edBehTipTapEditorInternal":
    "内置始终注册 SlashMenu，传 mentionPeople 时挂载 MentionMenu 并原地热更新。工具栏、气泡与斜杠菜单在 toolbar && !plainMode 时渲染。",
  "demo.docsA.edMatSummary":
    "常驻工具栏用不透明纸面（bg-surface 配细描边）承载操作；选区气泡与提及浮层则用抬升的玻璃 MENU 浮层。",
  "demo.docsA.edMatBar":
    "工具栏容器是不换行、可横向滚动的纸面条（底边细线、紧凑内边距），并通过 SCROLLBAR_NONE 隐藏滚动条。",
  "demo.docsA.edMatMenu": "气泡内层面板与提及/斜杠选项行使用 MENU（强玻璃圆角菜单）和 MENU_ROW 行样式构成浮层菜单。",
  "demo.docsA.edMatDivider": "工具栏内部格式分组之间的分隔线片段。",
  "demo.docsA.edMatNote":
    "TOOLBAR_DIVIDER 与 SCROLLBAR_NONE 来自 TipTapToolbar，MENU 与 MENU_ROW 来自气泡与提及菜单；四者均为 styles/fragments.ts 的导出片段。",
  "demo.docsA.edRelEditor": "TipTapEditor 规范主页：带内置周边面板接线的受控 Markdown/纯文本编辑器。",
  "demo.docsA.edRelMarkdown": "与可编辑 TipTapEditor 对应的只读 Markdown 渲染展示。",
  "demo.docsA.edRelIslands": "文档输出侧渲染的代码卡、公式等 Markdown 块级岛屿。",
  "demo.docsA.mapcWhen":
    "来自 @hezhijie0327/zjdesign/results/map 子路径（需安装可选依赖 ol）。MapCard 为带折叠地图的结果卡片，MapResult 为直接接收经纬度或 GeoJSON 的地图块。",
  "demo.docsA.mapcVarAutoMap":
    "透传给 MapResult 的 autoOpen（默认 false），地图默认收起在展开按钮后；地图意图明显的页面可传 true 自动展开。",
  "demo.docsA.mapcVarAuto":
    "初始展开状态取自 autoOpen（默认 false）。收起时先播放折叠过渡，结束后卸载地图子节点并销毁 OpenLayers 实例，下次展开重新创建。",
  "demo.docsA.mapcVarHasMap":
    "经纬度同时非空、boundingbox 非空或存在 geojson 时为 true；为 false 时 MapResult 不渲染地图开关，仅渲染 actions（若有）或直接返回 null。",
  "demo.docsA.mapcVarPeer":
    "依赖可选 peer 包 ol（需宿主安装）。展开地图时若动态导入失败，会显示带重试按钮的错误提示而不用抛错使页面崩溃。",
  "demo.docsA.mapcPropResult":
    "地图结果条目数据对象，读取字段包括 address、data、map_links、content_html、latitude、longitude、boundingbox 与 geojson。",
  "demo.docsA.mapcPropGlobals": "搜索全局配置对象，透传给外层结果卡片容器使用。",
  "demo.docsA.mapcPropAutoOpenMap":
    "地图初始展开标记，作为 autoOpen 透传给内部 MapResult；传 undefined 时使用 MapResult 默认值 false。",
  "demo.docsA.mapcInhLabelOnMapResult":
    "MapResult 的必填 label 用于收起态切换按钮，展开后按钮自动改用内置词条 hide_map；MapCard 会自动传入翻译好的展开地图文案。",
  "demo.docsA.mapcInhMapCardText":
    'MapCard 组合 TextResultCard：地址行由 name、road、house_number、postcode、locality、country 去空拼接（dir="auto"），下方接数据行与可折叠地图。',
  "demo.docsA.mapcBehLazyOl":
    "仅当 Collapse 实际挂载地图容器时才创建 OpenLayers 实例，分离时释放。OpenLayers 样式与核心模块均在展开后的副作用中按需动态导入。",
  "demo.docsA.mapcBehBboxOrder":
    'boundingbox 数组顺序为 [minLon, minLat, maxLon, maxLat]。longitude 与 latitude 属性为字符串（如 "30.2741"），内部解析为数值坐标。',
  "demo.docsA.mapcBehOverMapControls":
    "地图展开且经纬度字符串均非空时，叠加玻璃材质的复位视角 IconButton 与复制经纬度文本的 CopyButton 胶囊；仅 bbox 或 GeoJSON 的地图不显示这两个控件。",
  "demo.docsA.mapcBehMapLinks":
    'result.map_links 渲染为带前置 ExternalLink 图标的外部链接胶囊（新标签打开，rel="noreferrer"），符合第三方资源链接图标规范。',
  "demo.docsA.mapcMatSummary":
    "地图视口使用不透明 bg-surface 边框容器（.zjs-map 类）承载 OpenLayers 画布；地图上的浮动控件与外链胶囊使用共享片段。",
  "demo.docsA.mapcMatChip":
    "MapResult 显示/隐藏按钮（前置 MapPin size-3 图标）和 MapCard 外链胶囊共用的描边元信息胶囊皮肤。",
  "demo.docsA.mapcMatGlass":
    "叠加在地图画面上的坐标复制胶囊 CopyButton 合并 GLASS 类（地图上方的悬浮控件，非正文阅读面）。",
  "demo.docsA.mapcMatNote":
    "CHIP_META_OUTLINE 由 MapCard 与 MapResult 共用，GLASS 用于 MapResult 地图上叠放的复制胶囊；两者均导出自 styles/fragments.ts。",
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
    '窄卡片中 144px 圆环会挤压图例宽度，可传 className="flex-col gap-4 sm:flex-row sm:items-center" 让小屏上下堆叠、sm 起并排。',
  "demo.docsA.pieBehNarrowStack":
    '窄容器内可传 className="flex-col gap-4 sm:flex-row sm:items-center"，让饼图在手机端与图例上下堆叠、sm 起恢复并排。',
} satisfies Partial<Record<StringKey, string>>;
