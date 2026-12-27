import type { StringKey } from "../en.ts";

// Domain wordbook module: docsD — owned exclusively by detail-page agent D.
// Mirrors en/docsD.ts in exact parity; never edit committed keys.
export const zhDocsD = {
  "demo.docsD.checkbox.behDisabled":
    "disabled 透传给原生 input（阻止 change 事件与 Tab 聚焦），并在 label 上加 cursor-not-allowed、方框加 opacity-50、文字加 opacity-40。",
  "demo.docsD.checkbox.behGroup":
    "包内没有 CheckboxGroup 组件：由宿主状态维护选中值数组或 Set 并渲染各个 Checkbox。放进 <form> 后，原生 name 与 value 属性会按浏览器标准表单数据提交已勾选框。",
  "demo.docsD.checkbox.behVisual":
    "可见方框是 sr-only 原生 input 旁边的独立 aria-hidden <span>。通过 peer-focus-visible:ring-2、peer-focus-visible:ring-accent/25 让不可见原生 input 的键盘焦点映射到方框光环，SVG 描边 dashoffset 以 dur-base ease-spring 动画绘制对勾或横线。",
  "demo.docsD.checkbox.exAllTitle": "带实时半选状态的全选父级",
  "demo.docsD.checkbox.exAllWhy":
    "indeterminate 由部分子项选中推导得出，并在父级的 onCheckedChange 回调中清除，符合原生半选状态的组件契约。",
  "demo.docsD.checkbox.exRowTitle": "列表行中的无文字 Checkbox",
  "demo.docsD.checkbox.exRowWhy":
    "不传 children 时外层 label 收成 inline-flex items-center；当可见行文本位于 label 外部时，通过 input 上的 aria-label 命名控件。",
  "demo.docsD.checkbox.inhNative":
    "继承 Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'children'>。name、value、required、form、aria-label、data-* 通过 {...rest} 透传（在 <input> 上最先展开），而 checked、disabled、type='checkbox' 和 onChange 在展开之后由 Checkbox 控制。className 合并在外层 <label> 上而非 input 上。",
  "demo.docsD.checkbox.inhRef":
    "forwardRef 将调用方 ref 与内部用于写入 .indeterminate 的回调 ref 组合，外部拿到的始终是真实 HTMLInputElement 引用，可用于 focus 或表单 API。",
  "demo.docsD.checkbox.propChecked":
    "受控选中状态。为 undefined 时组件为非受控并维护内部状态（由 defaultChecked 播种）。实现为 on = checked ?? inner；受控模式请传明确的布尔值。",
  "demo.docsD.checkbox.propChildren":
    "可选的可见标签文字，在 <label> 内以 <span className='leading-6'> 渲染在方框右侧。省略 children 时外层 label 类名从 items-start gap-2 text-control 切换为纯 inline-flex items-center 且不输出文字节点。",
  "demo.docsD.checkbox.propDefaultChecked":
    "通过 useState(defaultChecked ?? false) 仅在初始化时播种一次非受控内部状态。挂载后修改 defaultChecked 不会再生效，与原生非受控 input 语义一致。",
  "demo.docsD.checkbox.propIndeterminate":
    "父级复选框的半选视觉与 DOM 状态。通过组合 ref 回调在原生 input 上执行 node.indeterminate = Boolean(indeterminate)（React 无法通过 JSX 属性设置该 DOM 属性），并将 SVG 路径切换为横线。",
  "demo.docsD.checkbox.propOnCheckedChange":
    "在原生 input change 事件中回调下一个布尔选中值。优先使用它而非原生 onChange（CheckboxProps 类型中已 Omit 掉 onChange），因为它直接返回布尔值而非事件对象。",
  "demo.docsD.checkbox.relField": "包裹表单字段区块；Checkbox 自带文字时优先用 children，或在 Field 中横向排布。",
  "demo.docsD.checkbox.relRadio": "互斥单选组，带原生单选方向键切换行为。",
  "demo.docsD.checkbox.relSwitch": "即时生效、带动画轨道与拨钮的开/关偏好开关，而非表单勾选框。",
  "demo.docsD.checkbox.relToggle": "工具栏式按压切换胶囊（aria-pressed），适合格式工具或多选筛选，而非方形勾选框。",
  "demo.docsD.checkbox.varControlled":
    "checked 配合 onCheckedChange 即为完全受控：内部 inner 状态被旁路（on = checked ?? inner），由父组件根据 onCheckedChange 回传值更新 checked。",
  "demo.docsD.checkbox.varLabelless":
    "省略 children 时只渲染 18px（size-4.5）方框与 inline-flex 外框，不输出文字 <span>。若不提供可见文字，务必通过原生透传属性提供 aria-label。",
  "demo.docsD.checkbox.varMixed":
    "indeterminate 在部分子项选中时显示横线符号与金色底盒。通常配合 checked={false} 使用，由子项计算得出，并在 onCheckedChange 中清除 indeterminate（如 Workbench 代码片段所示）。",
  "demo.docsD.checkbox.varUncontrolled":
    "省略 checked 并用 defaultChecked 指定初始状态（默认 false）：切换时内部 inner 状态自动更新，同时 onCheckedChange 仍会触发以执行副作用。",
  "demo.docsD.checkbox.when":
    "Checkbox 用于独立的布尔勾选（同意条款、筛选项、列表内通知选项）或多行选择中的父级全选。它将真实的 <input type='checkbox' className='sr-only peer'> 包在 <label> 内，因此空格切换、表单 name/value 提交和读屏复选框语义都来自浏览器原生能力。无需提交即生效的设置开关用 Switch，互斥单选用 RadioGroup。",
  "demo.docsD.colorPicker.behCustomSurfaces":
    "饱和度/明度方块（h-36、cursor-crosshair）与色相条（h-3、cursor-ew-resize）支持指针拖拽并以圆环滑块指示位置；下方为预设色块区域。键盘用户可在 dialog 内通过 hex Input 字段精确输入颜色值。",
  "demo.docsD.colorPicker.behHex":
    "hex 输入框使用家族 Input 原子（h-9 min-w-0 flex-1 font-mono，inputClassName='px-0 font-mono'，当前色为大写时自动大写）。输入草稿 hexDraft 非 null 时必须匹配 COLOR_INPUT_RE，否则 Input 显示 invalid={!hexValid}（danger 边框 + aria-invalid）。合法 hex 输入会经 emit(c) 实时提交；提交表单时若合法则清空草稿态。",
  "demo.docsD.colorPicker.behTrigger":
    "触发器为带 font-mono 的 Button variant='field'，内含 size-4 rounded-full border border-line 的预览色点（内联背景色为 current）与 font-mono text-control 文本，以及 aria-haspopup='dialog'、aria-expanded={isOpen}。",
  "demo.docsD.colorPicker.exBrandTitle": "带预设色板的受控品牌色取色器",
  "demo.docsD.colorPicker.exBrandWhy":
    "value 与 onValueChange 把颜色保存在宿主状态；colors 提供预设色块，收起的触发器通过预览色点与等宽文字即时反映所选 hex。",
  "demo.docsD.colorPicker.exOpenTitle": "通过 onOpenChange 同步的受控 open 状态",
  "demo.docsD.colorPicker.exOpenWhy":
    "由于传入了 open，组件内部不会自行修改 innerOpen：点击触发器或关闭 Popover 都只会通过 onOpenChange 请求变更并更新宿主状态。初始 open=false 保证挂载时不会有弹层遮挡页面。",
  "demo.docsD.colorPicker.inhStandalone":
    "ColorPickerProps 是独立接口：触发 Button 的 id 来自内部 useId()；不透传额外 DOM 属性。className 合并到外层 <span className='relative inline-flex'> 容器上。Popover 以 align='start'、className='w-72 space-y-3 p-3' 弹出，内部为 role='dialog'。",
  "demo.docsD.colorPicker.matFrag":
    "上述参考片段来自 @hezhijie0327/zjdesign/styles；ColorPicker 把字段皮肤委托给 Button variant='field' 与 Input 原子，而非在原生 input 上手写重复类名。",
  "demo.docsD.colorPicker.matInput":
    "hex 输入复用真实 Input 原子，自动组合 INPUT / INPUT_INVALID 并保留原生键盘编辑体验。",
  "demo.docsD.colorPicker.matSummary":
    "触发器采用 field-optics 字段 Button 形态（INPUT）配紧凑预览色点；悬浮 Popover 使用浮于内容之上的玻璃外框，内部饱和度/明度与色相控件以令牌边框与 bg-surface 滑块圆环呈现。",
  "demo.docsD.colorPicker.propColors":
    "显示在饱和度/明度、色相、hex 控件下方的预设色板行（{ color: string; name?: ReactNode }[]）。点击预设项通过 emit 选中对应颜色；同时在省略 defaultValue 时作为初始种子回退来源。",
  "demo.docsD.colorPicker.propDefaultValue":
    "可选的非受控初始颜色字符串；在种子回退链中优先于 colors[0]?.color 和 '#875b06'。",
  "demo.docsD.colorPicker.propDisabled":
    "禁用字段触发 Button（无法打开弹层）。若弹层已打开，受控宿主仅切换 disabled 不会自动强行收起它——建议先通过 open/onOpenChange 关闭。",
  "demo.docsD.colorPicker.propLabel": "必填可访问字符串，应用于字段触发器的 aria-label 和弹层 dialog 的 aria-label。",
  "demo.docsD.colorPicker.propOnOpenChange":
    "每次发起 setOpen 请求时回调解析后的布尔开闭状态（触发器点击内部传的是基于当前 isOpen 计算的布尔值）。",
  "demo.docsD.colorPicker.propOnValueChange":
    "在拖动饱和度/明度方块、拖动色相条、输入合法 hex 草稿或点击预设色块时回调下一个颜色字符串。拖动取色面经 hsvToHex 生成小写 hex。",
  "demo.docsD.colorPicker.propOpen":
    "受控开闭标志（boolean）。传入后，点击触发器或按 Escape/外部点击触发的关闭只回调 onOpenChange 而不修改内部 innerOpen——宿主必须在 onOpenChange 中更新状态。",
  "demo.docsD.colorPicker.propValue":
    "受控颜色值（hex 或 CSS 颜色字符串）。驱动触发器色点背景（style={{ background: current }}）以及 HSV 位置（非 hex 时经隐藏探针 span 解析）。",
  "demo.docsD.colorPicker.relButton": "ColorPicker 触发器所用的 Button field 形态（h-10 field-optics 壳）。",
  "demo.docsD.colorPicker.relField": "包裹 ColorPicker 字段的标签、辅助说明与错误信息容器。",
  "demo.docsD.colorPicker.relInput": "hex 草稿输入所用的底层 Input 原子，支持等宽 inputClassName 与 invalid 态。",
  "demo.docsD.colorPicker.relSwatches": "更轻量的内联纯预设色板（radiogroup），不带弹层、色相条与 hex 输入。",
  "demo.docsD.colorPicker.varControlled":
    "value + onValueChange：current = value ?? inner；emit(next) 仅在 value === undefined 时更新内部值并始终调用 onValueChange(next)（SV/色相拖动经 hsvToHex 发出小写 6 位 hex）。",
  "demo.docsD.colorPicker.varCssColor":
    "value 也可以是 hex 以外的 CSS 颜色（如令牌 var(...) 或 rgb）：当 currentHex 为 null 时通过隐藏探针 span 的 getComputedStyle 把计算后 rgb 解析为 hex，让饱和度/明度方块与色相条保持同步。",
  "demo.docsD.colorPicker.varOpenState":
    "弹层开闭状态非受控默认 false（innerOpen）。传入 open 即受控：isOpen = open ?? innerOpen，内部 setOpen 通过 onOpenChange 发出期望的下一状态。",
  "demo.docsD.colorPicker.varSeedChain":
    "非受控初始值解析链为 defaultValue ?? colors[0]?.color ?? '#875b06'（内部常量 DEFAULT_ACCENT_HEX）。若希望初始种子与 colors 顺序无关，请显式传 defaultValue。",
  "demo.docsD.colorPicker.when":
    "ColorPicker 用于用户需要自定义颜色（色相、饱和度/明度与 hex 输入）并可选预设色块的场景，由字段式触发器弹出纸感取色弹层（刻意不用系统原生取色弹窗，因为它无法使用家族令牌皮肤），支持 hex 也支持 CSS 颜色字符串（经探针换算）。如果只需点选预设色而不必打开弹层，直接用 ColorSwatches 更轻。",
  "demo.docsD.colorSwatches.behKeys":
    "ArrowRight/ArrowDown 计算 (index + 1) % count，ArrowLeft/ArrowUp 计算 (index - 1 + count) % count（首尾双向环绕），Home 选第 0 个，End 选最后一个。每个被处理的按键都会 preventDefault、调用 select(swatch.color) 并聚焦该按钮。",
  "demo.docsD.colorSwatches.behRing":
    "选中色块带有选中光环，配合 p-1 内边距让光环与 focus-visible 轮廓保持在 overflow 裁剪的弹层或卡片内部；传入不在 colors 列表中的 current 时 currentIndex 为 -1（无选中高亮环）。",
  "demo.docsD.colorSwatches.behRoving":
    "只有 Math.max(currentIndex, 0) 位置的色块 tabIndex 为 0，其余全为 -1：整个 radiogroup 只有一个 Tab 停靠点，方向键移动焦点的同时即改变选中。",
  "demo.docsD.colorSwatches.exMixedTitle": "非受控色板与 hex 兜底可访问名",
  "demo.docsD.colorSwatches.exMixedWhy":
    "defaultValue 无需宿主 useState 即可播种非受控状态；未传 name 的色块演示了 aria-label 回退为 swatch.color 的行为。",
  "demo.docsD.colorSwatches.exTokenTitle": "带字符串命名的受控色板",
  "demo.docsD.colorSwatches.exTokenWhy":
    "字符串 name 会成为每个 radio 按钮的 aria-label；value 必须与某个 swatch.color 字符串完全一致才会显示选中光环。",
  "demo.docsD.colorSwatches.inhStandalone":
    "ColorSwatchesProps 是独立接口：只接受 colors、value、defaultValue、onValueChange、className、label，不透传额外属性。className 合并到默认类名为 'flex flex-wrap items-center gap-2 p-1' 的 radiogroup div 上（p-1 预留 4px 光环空间）。",
  "demo.docsD.colorSwatches.propColors":
    "只读 ColorSwatch[]（{ color: string; name?: ReactNode }）。color 是宿主提供的任意 CSS 颜色字符串（hex、var(...) 或 rgb），作为色块背景色应用；渲染顺序即键盘遍历顺序及取模环绕数量。",
  "demo.docsD.colorSwatches.propDefaultValue":
    "传给 useState(defaultValue) 的初始非受控颜色字符串；在 colors 中命中时也决定漫游 tabindex 位置。",
  "demo.docsD.colorSwatches.propLabel": "设置在 role='radiogroup' 外层 div 的 aria-label 上的必填可访问组名。",
  "demo.docsD.colorSwatches.propOnValueChange":
    "在点击以及键盘方向键/Home/End 选择时回调所选 swatch.color 字符串（键盘移动在同一步里同时选中并聚焦）。",
  "demo.docsD.colorSwatches.propValue":
    "受控选中颜色字符串，与 swatch.color 严格相等比较（colors.findIndex(swatch => swatch.color === current)）。必须与 colors 项保持完全一致的字符串格式和大小写才能命中高亮。",
  "demo.docsD.colorSwatches.relField":
    "需要统一的表单 hint/error 文案时可用 Field 包裹 ColorSwatches；radiogroup 的 aria-label 由 ColorSwatches 自身 label 属性提供，方向键直接在色块间移动焦点。",
  "demo.docsD.colorSwatches.relPicker":
    "带饱和度/明度面、色相条、hex 输入与预设色块的完整取色器，适合自由调色而非仅限预设。",
  "demo.docsD.colorSwatches.relSelect": "当色板缺乏文字说明不宜单独展示、或选项远超小型色板时，使用文字标签下拉选择。",
  "demo.docsD.colorSwatches.relToggle": "非颜色类预设选项可改用带文字标签的描边胶囊组。",
  "demo.docsD.colorSwatches.varControlled":
    "value + onValueChange 控制选中（current = value ?? inner；仅当 value === undefined 时 select() 才写内部状态）。",
  "demo.docsD.colorSwatches.varNamed":
    "给每个色块提供字符串 name：role='radio' 按钮的 aria-label 在 typeof swatch.name === 'string' 时取 swatch.name，否则回退为原始色值字符串。若只传 ReactNode 形式的 name，aria-label 会回退为 hex 色值——因此可访问命名优先传字符串 name。",
  "demo.docsD.colorSwatches.varUncontrolled":
    "defaultValue 播种非受控内部状态；value 与 defaultValue 都省略时初始无选中项（currentIndex = -1，首个色块获得 tabIndex 0）。",
  "demo.docsD.colorSwatches.when":
    "ColorSwatches 用于用户只能从一组精选预设色板中选择一种颜色的场景（主题强调色预设、图表色板序列、标签色），不支持任意色。它是一组紧凑的 ARIA radiogroup 方形色块，带漫游 tabindex 与方向键选择。需要自定义色相或输入 hex 时请用 ColorPicker（可通过 colors 传入同款预设色板）。色块色值应取自批准的图表/品牌令牌，不要用临时 UI 色值。",
  "demo.docsD.combobox.behAria":
    "原生 <input role='combobox' aria-autocomplete='list' aria-haspopup='listbox'> 携带 aria-expanded={open && filtered.length > 0}（打开但零匹配结果时为 false）、仅在打开且有结果时输出 aria-controls，并仅在 active >= 0 且存在该项时输出 aria-activedescendant（取值为 listboxId、'-' 与 active 下标的字符串拼接结果）。",
  "demo.docsD.combobox.behBlur":
    "焦点移入组件内部或移入 portal 菜单（通过 relatedTarget 在 rootRef 与 document.getElementById(listboxId) 内判断）会被忽略，以保证点击选项能完成提交。真正失焦到外部时才执行 allowFreeText 提交，或清空草稿并关闭菜单。",
  "demo.docsD.combobox.behCommit":
    "commit(option, focusBack = true) 会清空 text 草稿与高亮、非受控时更新 inner、依次调用 onValueChange(option.value) 与 onPick(option.value)、关闭列表（setOpen(false)），并在默认情况下把焦点收回输入框。blur 自由文本分支传 focusBack = false，因此不会抢回焦点。",
  "demo.docsD.combobox.behEnter":
    "Enter 只提交 `active >= 0 ? filtered[active] : open ? filtered[0] : undefined`（仅当存在选项时才 preventDefault）：没有匹配过滤项时即使开启 allowFreeText，Enter 也是空操作。ArrowDown 在 filtered.length - 1 封顶（不环绕底部），ArrowUp 最低退到 -1（可取消高亮），Escape 关闭列表、清空 text 草稿并将 active 重置为 -1。选项行在 onMouseDown 中 preventDefault() 后提交（避免 input 先 blur），并设 tabIndex={-1}、role='option'、aria-selected={i === active}。",
  "demo.docsD.combobox.behIme":
    "键盘处理首行是 `if (event.nativeEvent.isComposing || event.keyCode === 229) return;`——在输入法组合输入（拼音、日文、韩文）期间，Enter 只确认输入法候选词、方向键只在候选窗内移动，Combobox 不会提前提交或移动列表高亮。",
  "demo.docsD.combobox.exFreeTitle": "允许自由文本的受控 options Combobox",
  "demo.docsD.combobox.exFreeWhy":
    "点选列表选项在 mousedown 或 Enter 时提交；输入未匹配的名字后再失焦到组件外部，会通过 allowFreeText 提交去空格后的自由文本（仅按 Enter 不会提交未匹配文本）。下方回显只跟踪已提交的 value。",
  "demo.docsD.combobox.exSugTitle": "suggestions 驱动的联想输入（不传 options）",
  "demo.docsD.combobox.exSugWhy":
    "以 suggestions(query) 作为唯一选项来源；每次击键同步过滤，只在点选或 Enter 时提交，并保持输入法组合输入安全。",
  "demo.docsD.combobox.inhStandalone":
    "ComboboxProps 是独立接口，Combobox 不会把额外属性展开到 <input> 上：传 name、onBlur、onKeyDown 或 data-* 在 TypeScript 中属于多余属性错误且不会透传。当前源码中 <input> 并未设置 name 属性（尽管旧引擎注释提到 name 表单提交，实际未接线——原生 <form> 提交需要该值时请用隐藏 input 或宿主状态序列化）。className 合并到外层 relative inline-flex w-full <span>。",
  "demo.docsD.combobox.matFrag":
    "以上片段是 @hezhijie0327/zjdesign/styles 的真实导出并由 Combobox.tsx 直接导入。宿主定位容器用普通布局类（如 w-full max-w-xs）即可，字段皮肤交给 Combobox。",
  "demo.docsD.combobox.matInput":
    "INPUT 提供基础 field-optics、rounded-field 皮肤与 h-10 w-full 尺寸，有效态配 INPUT_IDLE，无效态配 INPUT_INVALID。",
  "demo.docsD.combobox.matRow":
    "MENU_ROW 被引入用于渲染 combobox 列表框中的选项行，与菜单和下拉表面共享一致的悬停/高亮反馈。",
  "demo.docsD.combobox.matSummary":
    "Combobox 的文本字段本身落在凹陷的 INPUT 壳层（field-optics）上，而选项列表浮起为带 MENU_ROW 选项行的下拉菜单面——字段稳固在纸面，只有瞬态列表悬浮。",
  "demo.docsD.combobox.propAllowFreeText":
    "为真时，blur 分支（焦点离开根节点与列表后）会把非空 text.trim() 作为 { value: free, label: free } 提交且 focusBack=false。纯空白文本不会提交（free 为假值走丢弃分支）。该属性不改变 Enter 键处理逻辑。",
  "demo.docsD.combobox.propDefaultValue":
    "非受控模式初始值（播种 useState(defaultValue ?? '')）；省略时默认为空字符串 ''。",
  "demo.docsD.combobox.propDisabled":
    "在 <input> 上设置原生 disabled，并阻止 onFocus 打开列表；同时给 INPUT 字段壳应用 opacity-40。",
  "demo.docsD.combobox.propId":
    "<input> 的显式 DOM id。省略时 Combobox 用 useId() 生成 autoId；需要通过 Field 的 htmlFor 关联标签时请传稳定 id。",
  "demo.docsD.combobox.propInvalid":
    "将 INPUT_IDLE 换成 INPUT_INVALID 并在 combobox 输入框上设置 aria-invalid（通过 focus:border-danger、focus:ring-2、focus:ring-danger/20 显示 danger 聚焦环）。",
  "demo.docsD.combobox.propLabel": "必填字符串，作为原生 combobox 输入框的 aria-label。始终传入非空的本地化文本。",
  "demo.docsD.combobox.propOnPick":
    "在 commit(option) 内紧跟 onValueChange(option.value) 之后调用，覆盖所有 commit 路径——包括 allowFreeText 在 blur 时提交的自定义文本（同样走 commit）。因此它并非只在点击列表建议项时触发：若只想统计来自选项的选择，请在宿主侧比对 value 是否属于选项列表。",
  "demo.docsD.combobox.propOnValueChange":
    "在 commit() 内以 option.value 回调：在选项 onMouseDown、列表项 Enter 以及 allowFreeText 的自由文本 blur 提交时触发。仅敲击输入文字只更新本地 text，不会触发 onValueChange。",
  "demo.docsD.combobox.propOptions":
    "静态选项列表（{ value: string; label: ReactNode }[]）。类型上可选仅因可由 suggestions 替代驱动——务必二选一传入。选项 label 的 ReactNode 在列表行内渲染，而字符串 label 会被缓存用于输入框回显。",
  "demo.docsD.combobox.propPlaceholder": "当输入框显示文本为空时展示的原生占位提示文字。",
  "demo.docsD.combobox.propSuggestions":
    "建议提供函数，入参为当前查询字符串。options 与 suggestions 应只传其一；函数返回的过滤/建议结果由组件展示在 listbox 中。",
  "demo.docsD.combobox.propValue":
    "受控已提交值字符串（非打字时显示的默认值）。由 value ?? inner 得出当前值；外部受控 value 发生变化时，副作用会清空未提交草稿 text 并将高亮 active 重置为 -1。",
  "demo.docsD.combobox.relDropdown": "构建非 APG combobox 模型的自定义选择器时可参考的底层菜单列表与触发器模式。",
  "demo.docsD.combobox.relField":
    "字段标签容器：将 Field 的 htmlFor 与 Combobox 的 id 配合，关联可见标签与提示/错误信息。",
  "demo.docsD.combobox.relInput": "无需挂接选项列表时，不带 listbox 语义的普通单行输入壳。",
  "demo.docsD.combobox.relSelect": "当用户应浏览列表选择而非打字筛选时的非输入式单选下拉框。",
  "demo.docsD.combobox.varFieldId":
    "id 设置 <input> 上的 DOM id（默认用内部 autoId），支持 <Field htmlFor={id}> 标签关联；label 始终在 input 上提供 aria-label。",
  "demo.docsD.combobox.varFreeText":
    "allowFreeText 只在焦点真正离开组件的 blur 分支提交非空 text.trim()（走 commit({ value: free, label: free }, false)）。按 Enter 从不提交未匹配自由文本——Enter 只提交列表匹配项。不传 allowFreeText 时 blur 丢弃草稿文字并恢复已提交值的显示。",
  "demo.docsD.combobox.varStatic":
    "options 模式：传只读 { value, label }[]（label 为 ReactNode）。当输入草稿 text 非空时，按字符串 label（label 为非字符串节点时按 value）做不区分大小写的 .includes 子串过滤；text 为空时展示完整列表。labelCacheRef 缓存见过的 label，使选中后回显 label 而非原始 value。",
  "demo.docsD.combobox.varSuggestions":
    "suggestions 模式：传 (query: string) => readonly ComboboxOption[]，组件在渲染期间以当前草稿 text 同步调用 suggestions(text)，并原样使用返回数组（不再二次过滤）。此时不要再传 options；返回建议列表中的 label 也会写入 labelCacheRef 供选中后回显。",
  "demo.docsD.combobox.when":
    "Combobox 用于输入即筛选选项（或逐键获取建议）、并可选择允许自由文本的输入式单选字段。它是已注册的原生 APG 表单输入例外：INPUT 壳上的真实 <input role='combobox'> 连接 listbox。options（静态列表客户端过滤）与 suggestions（逐键建议源）必须二选一传入。无需筛选的普通下拉用 Select；多标签录入请由宿主组合 chips 与输入而非改造 Combobox。",
  "demo.docsD.datePicker.behGrid":
    "月份网格从周日开始，并包含跨月前导/末尾日期补齐完整 7 天行；窄星期标签用 Intl.DateTimeFormat 按 useZjLocale().locale 生成（zh 时为中文星期，英文 locale 时为英文），但输出值始终是纯数字 ISO 格式。",
  "demo.docsD.datePicker.behLocale":
    "日历网格读取本地日历年月日并用统一的 iso(date) 格式化为 YYYY-MM-DD——若宿主拿服务端 UTC 时间戳做比较，请先显式换算成日历日字符串再传给 value，避免时区偏移一天。",
  "demo.docsD.datePicker.behTrigger":
    "触发器是带 aria-haspopup='dialog'、aria-expanded={open}、type='button'（不会误提交外层表单）的 Button variant='field'。DatePicker 没有 placeholder 属性：空值时单日模式回退显示 label（范围模式显示 'from → …' 或 label）；Popover 以 align='start'、className='w-72 p-3' 和 role='dialog' 弹出。",
  "demo.docsD.datePicker.behViewSeed":
    "日历弹层初始月份视图只由 (value ?? defaultValue) 播种，不读取 rangeValue.from。受控范围模式下若希望首次打开定位到初始区间所在月份而非当前月，请同时传入 value 或 defaultValue（例如 value={range.from}）。",
  "demo.docsD.datePicker.exBoundedTitle": "带边界限制与周数列的单日选择器",
  "demo.docsD.datePicker.exBoundedWhy":
    "min/max 将可点日期限制在 2026 年 12 月，value/onValueChange 发出 ISO YYYY-MM-DD 字符串，weekNumbers 增加 ISO 周数列。",
  "demo.docsD.datePicker.exRangeTitle": "预选区间跨度的受控范围选择器",
  "demo.docsD.datePicker.exRangeWhy":
    "range 与 rangeValue 驱动 { from, to }；accent-soft 色带绘制在排序后的起止日期之间，选择过程中 onRangeChange 会上报半开状态。",
  "demo.docsD.datePicker.inhStandalone":
    "DatePickerProps 是独立接口：内部通过 useId() 自行生成 id（不提供 id prop），也不接受或透传 onClick、data-*、style 等额外属性。className 合并到外层 <span className='relative inline-flex w-full'> 容器；触发文字使用 font-mono。",
  "demo.docsD.datePicker.matDay":
    "日历日期按钮为 rounded-full 圆盘：选中起止端点填充 bg-accent-strong text-accent-contrast，区间中间日期落在 accent-soft 色带上；超范围日期以 text-ink-3 弱化并忽略点击。",
  "demo.docsD.datePicker.matField":
    "Button variant='field' 组合 INPUT field-optics 壳层、h-10 高度与 rounded-field 圆角；DatePicker 在其上叠加 w-full font-mono 让 ISO 日期整齐对齐。",
  "demo.docsD.datePicker.matFrag":
    "INPUT 来自 @hezhijie0327/zjdesign/styles（经由 field Button 形态组合）。调整触发器宽度/布局请用 DatePicker 的 className（外层 span），不要自行替换 Popover 菜单面材质。",
  "demo.docsD.datePicker.matSummary":
    "DatePicker 触发器复用 Button variant='field'（field-optics INPUT 壳层，而非描边胶囊），并在内容上方弹出悬浮玻璃 Popover 日历面——与 Select 的字段 + 玻璃浮层材质分工一致。",
  "demo.docsD.datePicker.propDefaultValue": "非受控单日模式的初始 ISO 日期字符串，用于播种内部 innerDay 状态。",
  "demo.docsD.datePicker.propDisabled":
    "禁用字段触发按钮，使日历弹层无法打开（它不用于禁用个别日期——个别日期范围限制请用 min/max）。",
  "demo.docsD.datePicker.propLabel":
    "必填字符串，用作触发按钮（Button variant='field'）的 aria-label 以及日历弹层 dialog 的 aria-label。",
  "demo.docsD.datePicker.propMax": "闭区间上限 ISO 日期：任何 iso > max 的日期都标为超出范围且不可提交。",
  "demo.docsD.datePicker.propMin":
    "闭区间下限 ISO 日期：任何 iso < min 的日期都标为超出范围，pickDay 拒绝选中（ISO YYYY-MM-DD 字符串可直接字典序比较）。",
  "demo.docsD.datePicker.propOnRangeChange":
    "范围回调，参数为 { from, to }。首次点击（{ from: day, to: '' }）、排序后的第二次点击（from <= to）以及范围模式下点击周单元格时都会触发。",
  "demo.docsD.datePicker.propOnValueChange":
    "单日模式回调：在单日模式下点击日期或周单元格时以 ISO 日期触发（点击单日还会关闭弹层）。范围选择的主回调是 onRangeChange，而非它。",
  "demo.docsD.datePicker.propOnWeekSelect":
    "单日模式下点击周单元格会依次触发 onValueChange(sunday) 与 onWeekSelect({ from, to, sunday }) 再关闭弹层；范围模式下点击周单元格直接触发 onRangeChange({ from, to })，不调用 onWeekSelect。",
  "demo.docsD.datePicker.propRange":
    "切换为日期范围模式（端点间绘制 accent-soft 色带、端点为金色圆点）。省略或为 false 保持单日行为及 value/onValueChange。",
  "demo.docsD.datePicker.propRangeValue":
    "范围模式下的受控 DateRange（{ from: string; to: string }）；为 undefined 时回退内部 innerRange。第二次点击尚未完成时，半开状态的 to 为 ''。",
  "demo.docsD.datePicker.propValue":
    "单日模式受控 ISO 日期字符串（'YYYY-MM-DD'）。value !== undefined 时控制当前显示选中日期；非受控请省略。单日模式下点击周单元格也会把它设为该周周日。",
  "demo.docsD.datePicker.propWeekNumbers":
    "增加一列 W 周数列（网格从 grid-cols-7 变为 grid-cols-8），显示低调的等宽周数（W01..W53）并为每行渲染可点击的周按钮。",
  "demo.docsD.datePicker.relField": "在 DatePicker 触发器外层提供可见标签、必填星号、提示或错误行。",
  "demo.docsD.datePicker.relInput": "当直接键入已知日期比打开日历更快时的纯文本日期输入框。",
  "demo.docsD.datePicker.relSelect": "当取值是离散标签而非日历日期时的单选下拉框。",
  "demo.docsD.datePicker.relTime": "当日期之外还需时分信息时的搭档时间选择器（在宿主状态中显式组合）。",
  "demo.docsD.datePicker.varBounded":
    "min 与 max 是闭区间 ISO 日期字符串：超出 [min, max] 的日期视为 outOfRange，点击时 pickDay 直接忽略（不改变值）。",
  "demo.docsD.datePicker.varDay":
    "单日模式（默认 range=false）：受控 value / 非受控 defaultValue 配合 onValueChange，选中某日即发出该 ISO 日期并立即关闭弹层。",
  "demo.docsD.datePicker.varRange":
    "range 模式使用 rangeValue + onRangeChange（{ from, to }）：首次点击写入 { from: day, to: '' } 并立即上报；第二次点击排序 from/to 并关闭弹层。",
  "demo.docsD.datePicker.varWeek":
    "weekNumbers 在左侧增加 W 周数列显示 ISO 周数；点击周单元格会选中当前显示的周日—周六整行（各模式下触发的回调见 onWeekSelect 说明）。",
  "demo.docsD.datePicker.when":
    "DatePicker 用于需要日历弹层选择的精确到天的日期或日期范围（预订日期、发布日、迭代周期、整周选择）。值一律是 ISO 日历字符串（'YYYY-MM-DD'），不是 Date 对象或时间戳，因此序列化与比较不受时区偏移影响。时分选择搭配 TimePicker；只选年份或月份的输入用普通 Input/Select 并显式格式化。",
  "demo.docsD.engine.behFenceCustom":
    "默认（无自定义 code/pre 映射）开放围栏渲染为 <CodeCard code={view.code} highlight={false} lang={view.lang} />：保持精确 .code-card 外壳（h-9 头栏、p-3 等宽 text-sm leading-relaxed 正文、bg-code-bg 底）与普通 <pre><code> 文本，绝不每拍做 Shiki 高亮；同时 CodeCard 的副作用在语言受支持时仍在后台预载 createCodeHighlighter()，围栏闭合时直接替换 token 颜色且盒子高度不跳。",
  "demo.docsD.engine.behMathFreeze":
    "已完成的冻结块在 MemoMarkdownBlock 内经 memo 缓存：当 raw markdown 字符串不变且 components 引用稳定时直接复用缓存的元素树而不重新解析——这就是 DESIGN.md §10 增量冻结反卡顿契约的实现。",
  "demo.docsD.engine.behReduced":
    "useStreamReveal 的动态旁路矩阵：enabled = !settled && preset !== 'realtime' && motionAllowed（motionAllowed 来自 useMotionAllowed，综合 MotionProvider 上下文与系统 prefers-reduced-motion）。当 MotionProvider enabled={false} 全局关闭动画时揭示立即返回完整原文——对减少动态效果敏感的用户永不逐字播放动画。",
  "demo.docsD.engine.behTailClasses":
    "开放尾部容器在 !settled 时带 zjs-stream-tail 类，光标渲染期带 zj-streaming-tail（关闭中/非活跃时再加 zj-streaming-tail-idle）。散文尾部通过 .zj-streaming-tail 最后子元素的 ::after 绘制光标；而代码/公式开放分支提前返回，在 CodeCard/源码框下方的 aria-hidden flex 行里渲染显式 <span class='zjs-inline-caret'>——因此测试代码/公式光标查 .zjs-inline-caret、散文光标查 .zj-streaming-tail。@media print 会同时隐藏伪元素与 span 两种光标。",
  "demo.docsD.engine.exOpenFenceTitle": "StreamingBlocks 立即渲染未闭合代码围栏",
  "demo.docsD.engine.exOpenFenceWhy":
    "content 是已揭示前缀（StreamingBlocks 内部无揭示 Hook）。未闭合的 ts 围栏命中 openTailView 的 code 分支，挂载精确外壳下的 highlight={false} CodeCard 让代码即时可见，并配一颗尾部光标。",
  "demo.docsD.engine.exRealtimeTitle": "StreamingMarkdown realtime 预设直出完整前缀",
  "demo.docsD.engine.exRealtimeWhy":
    "smoothing='realtime' 跳过节流缓冲（揭示延迟 0ms），即使省略 settled（默认 false）也直出完整前缀；由于 settled 为 false，活跃尾部光标在宿主标记流完成前保持显示。",
  "demo.docsD.engine.inhStandalone":
    "两者的 Props 接口均为独立接口，均不转发 ref 也不展开 DOM 属性。className 合并到 StreamingBlocks 渲染的外层 <div className={className}> 上（StreamingMarkdown 把自己的 className 直接委托给它）；各冻结 Markdown 分块作为该 div 的直接子节点、以 startOffset 为 key 排列。",
  "demo.docsD.engine.propComponents":
    "转发给每个冻结 MemoMarkdownBlock 和开放尾部视图的标签映射覆盖，在各分块内部覆盖家族默认表格映射。提供 code 或 pre 会把开放围栏渲染切换到 customCode 对账路径。",
  "demo.docsD.engine.propContent":
    "StreamingMarkdown 接收累计线上全文前缀（不是只有最新增量）；StreamingBlocks 接收已揭示前缀。通过累加新到增量保持前缀关系，平滑揭示才会生效。",
  "demo.docsD.engine.propNormalize":
    "传给每个渲染分块的代码外强调规范化开关（解构默认 true）。只有当源 Markdown 必须一字不差渲染、不需要模型强调清理时才传 false。",
  "demo.docsD.engine.propSettled":
    "宿主流完成标志（默认 false）。在 StreamingMarkdown 上它同时立即关闭 useStreamReveal 缓冲（settled 使 enabled=false，状态刷到完整原文），而内部 StreamingBlocks 等到 fullyCaughtUp = settled && smooth === content 才按 settled 处理分块。",
  "demo.docsD.engine.propSmoothing":
    "传给 useStreamReveal 的 SmoothPreset：'balanced'（默认）/ 'silky' / 'realtime'。非流式或减少动态效果场景传 'realtime' 或直接依赖自动减少动态旁路。",
  "demo.docsD.engine.relIslands": "冻结块内部与开放围栏降级壳所使用的 CodeCard 与图表/地理图块。",
  "demo.docsD.engine.relMarkdown": "非流式定稿内容使用的 Markdown 渲染器。",
  "demo.docsD.engine.relStreamdown": "StreamingMarkdown 的薄预设封装并锁定 normalize 开启——AI 回答气泡的常用入口。",
  "demo.docsD.engine.typeProps":
    "StreamingMarkdownProps、StreamingBlocksProps 以及 SmoothPreset 均从 @hezhijie0327/zjdesign/markdown 导出。StreamingBlocksProps 不含 smoothing，但多出 showCaret?: boolean，且 normalize 同样默认 true。",
  "demo.docsD.engine.varBalanced":
    "StreamingMarkdown 默认 smoothing='balanced'：目标 80ms 扩散窗口连续释放字符，120ms 硬延迟截止加速兜底（tickMs 16ms）。",
  "demo.docsD.engine.varBlocks":
    "StreamingBlocks 的 content 参数就是已揭示前缀：内部不运行 useStreamReveal——适合自定义揭示源，或需要直接观察已揭示分块几何时使用。",
  "demo.docsD.engine.varCaret":
    "StreamingBlocks 的 showCaret 默认为 !settled，且 caretOn = (showCaret ?? !settled) && !settled：一旦 settled={true}，即使显式传 showCaret={true} 也不显示光标。StreamingMarkdown 固定传 showCaret={!settled}。",
  "demo.docsD.engine.varCustomCode":
    "当宿主在 components 中提供自定义 code 或 pre 映射时（customCode 为真），开放围栏会被合成为闭合围栏字符串交给 MemoMarkdownBlock 原地对账（同一组件类型与 key，零重挂载，流式途中不下载 Shiki）。",
  "demo.docsD.engine.when":
    "StreamingMarkdown 与 StreamingBlocks 是 Streamdown 背后的两层引擎：StreamingMarkdown 先对线上原文运行抖动缓冲揭示 Hook（useStreamReveal），再把已揭示前缀交给自身不带揭示 Hook 的 StreamingBlocks（纯分块冻结器 + 开放尾部视图渲染器）。宿主若自行平滑线上文本，可只组合 StreamingBlocks 传入已揭示前缀；开箱即用的 LLM 流式管线用 StreamingMarkdown 或 Streamdown。聊天内实时回答应使用 StreamingMarkdown，而不是每拍开启 Markdown streamChars。",
  "demo.docsD.field.behFocus":
    'focusControlFromLabel 只在点击目标不在 `button, a, input, select, textarea` 内时才介入（避免干扰 label 内的交互元素）。兜底选择器为 `\'input:not([type="hidden"]):not([disabled]), textarea:not([disabled]), [contenteditable="true"]\'`——非 input 类控件（如 Select 触发按钮或 RadioGroup）不要依赖 Field 标签点击聚焦，应使用它们自带的 label/aria-label。',
  "demo.docsD.field.behNativeLabel":
    "Field 中 <label> 与 children 容器是兄弟节点（children 不嵌套在 <label> 内），因此自带 <label> 的 Checkbox 等控件放进去也不会产生嵌套 label。原生 label 激活通过 htmlFor 关联目标 id，React 的 onClick 聚焦兜底则主要服务于 contenteditable（TipTap）与未传 htmlFor 的输入框。",
  "demo.docsD.field.exErrorTitle": "必填标签、error 覆盖 hint 与显式 input invalid",
  "demo.docsD.field.exErrorWhy":
    "只有传入 error prop 时 Field 才以 error（role='alert'）替代 hint 显示；同组 Input 显式传 invalid 和与 htmlFor 对应的 id，使视觉与原生语义一致。",
  "demo.docsD.field.exHorizTitle": "从 sm: 起生效的横向标签栏与带前后缀 Input",
  "demo.docsD.field.exHorizWhy":
    "horizontal 在 640px 以下保持上下堆叠以适配窄屏，在 sm 及以上使用 10rem 标签列；Input 借助 Field 的 [&>span]:w-full 规则与自身 w-full 撑满控件列。",
  "demo.docsD.field.inhStandalone":
    "FieldProps 是独立接口：className 只合并到外层容器 div；id、aria-*、data-* 不透传。由于 children 原样渲染（{children}，没有 cloneElement），子控件上的 invalid、aria-invalid、aria-describedby、id、ref 都必须由调用方直接写在子控件上。",
  "demo.docsD.field.propChildren":
    "必填控件节点，渲染在 `<div className='min-w-0 [&>span]:w-full' ref={controlBoxRef}>` 内。其中 [&>span]:w-full 会把直接的 span 子元素（例如 Input 的 inline-flex 外壳）拉伸到字段全宽。",
  "demo.docsD.field.propError":
    "错误信息，渲染为控件下方的 `<p className='mt-1 text-xs text-danger' role='alert'>`，优先级高于 hint（三元分支 error 为真时不渲染 hint）。role='alert' 会在其挂载/更新时触发读屏播报；但它不会替输入框设置 aria-invalid。",
  "demo.docsD.field.propHint":
    "辅助说明，仅在 error 为假时渲染为控件下方的 `<p className='mt-1 text-xs text-ink-3'>`。它只是视觉文本——Field 不生成对应 id 也不给子控件绑定 aria-describedby；若要求聚焦时读屏朗读该提示，请自行在控件上指定 aria-describedby。",
  "demo.docsD.field.propHorizontal":
    "将外层容器切换为响应式布局：sm: 及以上为 10rem 标签列 + 弹性控件列的 CSS 网格（sm: 以下仍为 flex-col 堆叠）。适合设置面板与筛选栏表单。",
  "demo.docsD.field.propHtmlFor":
    "设置 <label> 的原生 htmlFor 属性，同时影响自定义 label onClick 聚焦兜底逻辑：当未传 htmlFor（或目标为 contenteditable）时，点击标签会显式调用 controlBoxRef 内首个匹配 input/textarea 的 .focus()；当传了 htmlFor 且目标是普通 input 时交给原生 label 激活行为处理聚焦。",
  "demo.docsD.field.propLabel":
    "必填 ReactNode，渲染在 <label className='w-fit cursor-pointer text-sm font-medium text-ink'> 内。标签文案保持简洁纯文本以便点击标签与读屏清晰朗读；必填星号追加在文字之后。",
  "demo.docsD.field.propRequired":
    "可选布尔值，仅控制装饰性 danger 星号。不会添加表单约束，也不会由 Field 设置 aria-required——请自行把 required 传给 Input/Textarea，或给自定义控件传 aria-required。",
  "demo.docsD.field.relCombobox": "带显式 id 属性的 Combobox，可与 Field 的 htmlFor={id} 直接配对实现标签关联。",
  "demo.docsD.field.relInput":
    "原生单行输入，支持显式 aria-label / aria-invalid，且外层 INPUT 壳会被 Field 的 [&>span]:w-full 规则拉伸。",
  "demo.docsD.field.relSettings":
    "构建左侧标签说明、右侧开关控件的偏好设置行时，请改用 SettingRow / SettingsCard 而非 Field。",
  "demo.docsD.field.relTextarea": "根节点即 w-full 输入框的多行原生文本域。",
  "demo.docsD.field.varError":
    "传入 error 会把辅助提示位置替换为 role='alert' 的错误色文案。同时请自行在子控件 Input/Select/Combobox 上传入 invalid——Field 不会自动注入 invalid。",
  "demo.docsD.field.varHorizontal":
    "horizontal={true} 切换为 flex flex-col gap-1.5 sm:grid sm:grid-cols-[10rem_minmax(0,1fr)] ...：在 sm: 以下窄屏（如 320px 手机）仍保持上下堆叠以保住控件宽度，在 sm 及以上变为 10rem 标签列加自适应控件列。",
  "demo.docsD.field.varRequired":
    "required 会在标签旁添加一个 aria-hidden 的 danger 星号（<span aria-hidden='true' className='ms-0.5 text-danger'>*</span>）。它只是视觉标记——表单原生校验或读屏需要时请在子控件上自行传 required / aria-required。",
  "demo.docsD.field.varVertical":
    "默认纵向堆叠（flex flex-col gap-1.5）：w-fit 标签在上，控件容器居中，提示或错误文案在下。",
  "demo.docsD.field.when":
    "Field 用于以统一节奏给表单控件加标签与辅助说明（标签在上、控件居中、提示或错误在下），或从 sm: 起把标签放到左侧固定栏（horizontal）。它是展示型标签/控件容器——搭配 Input、Textarea、Select、Combobox（通过 id/htmlFor）或 Upload 使用。左侧描述文字、右侧 Switch 的设置项请用 SettingRow 而非 Field。",
  "demo.docsD.input.behControlled":
    "Input 自身不缓存 value：受控用法传 value 并配合 onChange(event.target.value)，非受控用法只传 defaultValue。受控 value 既不传 onChange 也不传 readOnly 会触发 React 标准警告。",
  "demo.docsD.input.behFocus":
    "焦点视觉由外层壳层承担而非内层 input：内层 <input> 为 outline-none，外层壳层使用 focus-within 强调色边框/聚焦环（INPUT_FOCUS_WITHIN），并通过 focus-within:hover:border-accent 保证即使鼠标悬停时焦点态依然优先于中性悬停。",
  "demo.docsD.input.behReadOnly":
    "prefix 与 suffix 只是普通 <span> 包裹（组件不额外拦截指针事件，但样式上为 text-ink-3 非交互文本）。避免在槽位内嵌入没有清晰标签、会截获 Tab 焦点的复杂控件；纯图标与文字单位是预期内容。",
  "demo.docsD.input.exAffixTitle": "带前后缀的域名输入与搜索输入",
  "demo.docsD.input.exAffixWhy":
    "prefix 与 suffix 位于 INPUT 的 focus-within 壳层内并与文字同基线；className='w-full' 让壳层撑满宽度，图标使用 size-4 并继承 text-ink-3。",
  "demo.docsD.input.exMonoTitle": "用 inputClassName 定制等宽验证码输入",
  "demo.docsD.input.exMonoWhy":
    "inputClassName 只作用于内层 <input> 设置字距与等宽大写，className 控制外层壳层宽度；maxLength 与 inputMode 经原生透传属性生效。",
  "demo.docsD.input.exStateTitle": "实时 invalid 校验与只读字段",
  "demo.docsD.input.exStateWhy":
    "invalid 由 value 状态推导并在原生 input 上输出 aria-invalid；Input 自身不渲染错误文案，因此由外部文本说明错误原因。",
  "demo.docsD.input.inhClass":
    "className 合并到外层 <span> 的 INPUT 壳上（默认 h-10 inline-flex items-center gap-2，传入 className='w-full' 可撑满列宽）；inputClassName 合并到内层 flex-1 <input> 上。输入文字通过 font: inherit 继承容器字体，因此给 className 设置 font-mono 同样会改变输入文字字体。",
  "demo.docsD.input.inhNative":
    "InputProps 继承自 Omit<InputHTMLAttributes<HTMLInputElement>, 'prefix' | 'suffix'>。其余原生属性（value、defaultValue、type、placeholder、name、autoComplete、maxLength、readOnly、disabled、aria-*、data-*）在内层样式之后展开到原生 <input> 上。",
  "demo.docsD.input.inhRef":
    "组件通过 forwardRef<HTMLInputElement, InputProps> 将 ref 直接转发到内层原生 <input>，而非外层 <span> 容器；可用 ref.current.focus() 做命令式聚焦。",
  "demo.docsD.input.inhType":
    "Input 不强制写入默认 type 属性（type 经 {...props} 透传给原生 <input>，浏览器默认即为 text）。需要原生语义或移动键盘时显式传 type='email' | 'password' | 'number' | 'search'；搜索体验优先使用 SearchBox。",
  "demo.docsD.input.matFocus":
    "仅当 invalid 为假时合并 INPUT_FOCUS_WITHIN，因此当 invalid 为真时，中性聚焦环样式会被 INPUT_INVALID 的错误态样式干净替换。",
  "demo.docsD.input.matFrag":
    "以上三个片段均来自 @hezhijie0327/zjdesign/styles 并作为常量导出。只有构建自定义字段壳层时才用 cn(INPUT, ...) 组合覆盖；常规表单优先使用 Input 的 props。",
  "demo.docsD.input.matShell":
    "INPUT 提供 field-optics、rounded-field、border、bg-surface、px-3、text-sm、text-ink、transition-colors 及 disabled:pointer-events-none disabled:opacity-40。仅过渡背景/边框/光环颜色（transition-colors），不做过渡变换或模糊滤镜。",
  "demo.docsD.input.matSummary":
    "Input 是凹陷字段材质（field-optics），不是悬浮玻璃也不是凸起纸卡：象牙色 bg-surface 凹槽贴合桌面，聚焦时亮起琥珀色光环；阅读文本与标签位于光学层之外。",
  "demo.docsD.input.propInputClass":
    "仅合并到内层原生 <input> 的额外类名（内层默认已有 min-w-0 flex-1 bg-transparent text-ink outline-none placeholder:text-ink-3）。用于文字对齐、字距等输入级覆盖，不影响壳层内边距。",
  "demo.docsD.input.propInvalid":
    "视觉与 ARIA 错误标记：应用 INPUT_INVALID 边框及 focus-within:border-danger focus-within:ring-2 focus-within:ring-danger/20，并在原生 input 上输出 aria-invalid=true。仅在真值时输出该属性；错误文案请配合 Field 的 error 使用。",
  "demo.docsD.input.propPrefix":
    "壳层内位于输入框之前的前缀槽位（图标、@ 符号、货币单位）。默认 text-ink-3 且 shrink-0，让输入区保持 min-w-0 flex-1；装饰图标请带 aria-hidden。",
  "demo.docsD.input.propSuffix":
    "输入框之后的后缀槽位（ms / kg 等单位、域名后缀或状态图标）。它位于 focus-within 壳层之内；如需放置可点击按钮，请保证其尺寸与标签清晰，不与文本重叠。",
  "demo.docsD.input.relCombobox": "需要配筛选列表选项、并可选自由文本提交时的文本输入场景。",
  "demo.docsD.input.relField": "用 Field 包裹 Input，获得可见标签、必填标记、辅助说明或错误文案以及点击标签聚焦行为。",
  "demo.docsD.input.relSearch": "带 TipTap 输入引擎、搜索建议与快捷键的搜索框，而非普通原生单行输入。",
  "demo.docsD.input.relTextarea": "多行纯文本便签场景，与单行 Input 共用同一 INPUT 光学壳层。",
  "demo.docsD.input.varAffix":
    "prefix 与 suffix 在壳层内以同一基线渲染弱化的非交互槽位（text-ink-3、[&>svg]:size-4、shrink-0），适合 @ 句柄、计量单位或 URL 前缀等场景。",
  "demo.docsD.input.varBasic":
    "默认文本输入：h-10 field-optics rounded-field 壳层；搭配 value + onChange（受控）或 defaultValue（非受控），并配合可见 Field label 或 aria-label 提供可访问名称。",
  "demo.docsD.input.varDisabled":
    "原生 disabled 会禁用内层 input 并在壳层上应用 pointer-events-none opacity-40；readOnly 保持文字可选中复制但不可编辑，与 invalid 搭配可展示已锁定的错误值。",
  "demo.docsD.input.varInvalid":
    "invalid 将壳层切换为 INPUT_INVALID 加 danger 聚焦环，并在内层 input 上设置 aria-invalid；中性悬停边框不会覆盖错误边框。",
  "demo.docsD.input.when":
    "单行表单输入（姓名、邮箱、域名、API 密钥、数值量等）使用 Input 获得家族 recessed 纸感字段外观。它是在原生 <input> 之外包裹 INPUT（field-optics）壳层，因此表单提交、移动键盘、浏览器自动填充和校验属性都保持原生行为。聊天输入框、带建议列表的搜索框或 Markdown 富文本输入请使用 Composer / SearchBox / TipTapEditor，而非直接使用 Input。",
  "demo.docsD.islands.behGeometry":
    "不可变代码壳几何（DESIGN.md §6/§10）：纯文本态与高亮态共用同一个 `.code-card`（rounded-card border-line bg-code-bg）外壳、h-9 头栏与 font-mono text-sm leading-relaxed p-3 正文字体行距内边距——代码绝不消失在空白加载框后，Shiki 就绪时盒子高度也不跳变。高亮 HTML 按 (高亮器、语言、代码) memo 并经 createCodeHighlighter 模块级共享缓存，主题切换靠 prose.css 中 --shiki-dark CSS 变量交叉渐变而无需重新高亮。",
  "demo.docsD.islands.behHighlighter":
    "CodeCard 通过 useSyncExternalStore 订阅共享高亮器 store（兼容服务端快照），并在 `supported` 为真时通过副作用触发 createCodeHighlighter()——即使 highlight 当前为 false（开放围栏）也照常后台预热——但只有 highlight 变为 true 后才绘制高亮 token。当 !html（highlight 为 false、语言不受支持或高亮器尚未就绪）时同步渲染纯 `<pre className={bodyCls}><code>{code}</code></pre>`，不使用 dangerouslySetInnerHTML。",
  "demo.docsD.islands.behMermaidGeo":
    "MermaidBlock 懒加载可选 peer mermaid：加载中或渲染失败时渲染 `<CodeCard code={chart} highlight={false} lang='mermaid' />` 保留图源可见（绝不给空白框）；根节点始终带 data-zjs-mermaid={chart}，lightbox=true 再加 cursor-zoom-in 和 data-zjs-figure 供祖先 LightboxRoot（或 Markdown lightbox）委托打开。GeoBlock 在本地把数据投影成内联 SVG（geojson/topojson 在坐标属于经纬度地理范围且非 nobasemap 时叠加随包发布的陆地轮廓；*-nobasemap 强制纯矢量无基底，零瓦片网络请求）。",
  "demo.docsD.islands.behPeer":
    "Peer 依赖卫生：mermaid（MermaidBlock）与 three（StlBlock 等）都是可选 peer，通过懒加载动态导入隔离在基础包之外——消费者不挂载对应块就零字节负担。GeoBlock 在本地完成投影，本路由不需要引入重型瓦片地图运行时。",
  "demo.docsD.islands.behPlantStl":
    "PlantUmlBlock 通过 useInView({ rootMargin: '300px', once: true }) 视口门控：未接近视口时渲染 role='status' 的 Skeleton 占位；接近后才渲染指向外部 PlantUML 服务地址的 <img loading='lazy'>——这依赖网络渲染服务，宿主 CSP connect-src/img-src 必须放行；图片加载失败会如实降级为纯文本 `<CodeCard highlight={false} lang='plantuml'>`。StlBlock 在分配 WebGL 之前先解析 ASCII STL；解析失败或渲染器失败返回纯文本 `<CodeCard highlight={false} lang='stl'>`，离屏暂停 rAF，motionAllowed 为 false 时静止停放不跑连续 rAF。",
  "demo.docsD.islands.exReadOnlyTitle": "CodeCard 文件名标签、纯文本 highlight={false} 与 noCopy",
  "demo.docsD.islands.exReadOnlyWhy":
    "filename 替换 36px 头栏中的语言标签，highlight={false} 固定纯文本 <pre><code> 渲染，noCopy 为只读代码摘录移除复制按钮。",
  "demo.docsD.islands.exWrapTitle": "对 lang='text' 长行启用 wrap 软换行",
  "demo.docsD.islands.exWrapWhy":
    "lang='text' 被明确排除在 Shiki 支持语言之外所以永不着色，而 wrap 把滚动容器改为 overflow-x-hidden 并在 pre 上添加 whitespace-pre-wrap wrap-anywhere。",
  "demo.docsD.islands.inhStandalone":
    "CodeCardProps 是独立接口：className 经 cn() 合并到外层 `.code-card my-3 overflow-hidden rounded-card border border-line bg-code-bg` div 上（注意组件默认自带 my-3 上下外边距——紧凑列表或降级块中可用 my-0 覆盖，包内降级块正是这样做的）。不支持任意 DOM 属性透传或 ref 转发。",
  "demo.docsD.islands.propCode":
    "要展示的源代码字符串：纯文本态原样渲染，高亮态经 Shiki（语言由 normalizeCodeLang(lang) 映射）生成 HTML。code 变化触发 highlightHtml memo 重算。",
  "demo.docsD.islands.propFilename":
    "可选头部标签字符串；左侧截断 span 渲染 filename ?? (norm || 'text')，title 属性为 filename。默认 undefined。",
  "demo.docsD.islands.propHighlight":
    "布尔值（默认 true）：html memo 仅在 highlight && supported && highlighter 全部就绪时生成 HTML——因此纯文本壳立即出现，待共享高亮器 store 发布就绪后再替换内部 pre 内容。",
  "demo.docsD.islands.propLang":
    "围栏语言标记（默认 ''）：转为小写 norm；只有 CODE_LANGS 包含 norm 且 norm 非 '' 也非 'text' 时才判定 supported（不支持的语言保持纯文本渲染，头部仍显示该标签）。",
  "demo.docsD.islands.propNoCopy":
    "为 true 时不渲染 36px（h-9）头栏里的 CopyButton（适合只读引用片段）；默认 false 渲染 size='sm'、文案取 copy.code / copy.copied、value={code} 的复制按钮。",
  "demo.docsD.islands.propWrap":
    "软换行开关（默认 false）。关闭时保持单行并通过卡片正文 div 内部横向滚动，不撑破页面宽度。",
  "demo.docsD.islands.relEngine": "在开放围栏态依赖 CodeCard highlight={false} 保持无抖动几何的流式引擎。",
  "demo.docsD.islands.relHighlighter": "CodeCard 与高亮语言支持、主题配置相关的专题页面。",
  "demo.docsD.islands.relMarkdown": "把围栏分发到这些图组件（以及宿主自定义 components 钩子）的 Markdown 渲染器。",
  "demo.docsD.islands.relModel": "带海报门控、懒加载 three.js 的交互式 glTF/STL/OBJ 三维模型查看器。",
  "demo.docsD.islands.typeGeo":
    "GeoBlock 的 lang 按契约取 'geojson' | 'topojson' | 'geojson-nobasemap' | 'topojson-nobasemap' 之一（类型标注为 string）；code 为原始 JSON 围栏体字符串。",
  "demo.docsD.islands.typeMermaid":
    "MermaidBlock 懒加载渲染 mermaid 图；lightbox 标记图块供 LightboxRoot 委托缩放，isDark 覆盖暗色色板判断（默认检测 html.dark 或 html.black）。",
  "demo.docsD.islands.typePlant":
    "PlantUmlBlock 接收原始 PlantUML 源码与可选 label（当 label 为非空字符串时作为 <img alt>，否则回退包 i18n 的 ai_figure 文案）。",
  "demo.docsD.islands.typeStl":
    "StlBlock 只接收原始 ASCII STL 围栏源码（{ code: string }）——StlBlockProps 未声明 className 或 label 属性。",
  "demo.docsD.islands.varFilename":
    "filename 覆盖头部标签（默认取小写语言标签 norm，空 lang 显示 'text'）；noCopy 隐藏头部复制按钮。",
  "demo.docsD.islands.varHighlight":
    "highlight（默认 true）在 lang 属于 CODE_LANGS 且高亮器已就绪时请求 Shiki token 高亮 HTML；false 在完全相同的外壳里渲染纯文本 <pre><code>（流式开放围栏即用它）。",
  "demo.docsD.islands.varIslands":
    "页面中其余图组件由原始围栏体字符串驱动：MermaidBlock 收 chart 与 lightbox，GeoBlock 收 code 与 lang，StlBlock 收 code，PlantUmlBlock 收 code 与 label。它们的准确 Props 接口已列在下方类型表中。",
  "demo.docsD.islands.varWrap":
    "wrap（默认 false）把外层滚动容器从 overflow-x-auto 切为 overflow-x-hidden，纯文本 <pre> 加 whitespace-pre-wrap wrap-anywhere（高亮态加 PRE_WRAP_CLASSES）。",
  "demo.docsD.islands.when":
    "本页集中展示 Markdown 围栏映射用到的五种块级图组件（CodeCard、MermaidBlock、GeoBlock、StlBlock、PlantUmlBlock），并提供高亮、软换行与 Mermaid lightbox 开关。CodeCard 是基础代码壳组件（也是图组件/3D 组件渲染失败时的统一降级壳）。脱离 Markdown 单独展示代码片段时直接用 CodeCard；混排正文与图块围栏时走 Markdown 渲染。",
  "demo.docsD.markdown.behMath":
    "数学管线按需懒加载：仅当 MATH_FENCE.test(text) 命中公式语法时才通过 useMathPlugins 动态导入 remark-math、rehype-katex 和 katex.min.css，并分别把 math[0]、math[1] 展开进 remark 与 rehype 插件链。不含公式的文档不会下载 KaTeX 插件。",
  "demo.docsD.markdown.behSlug":
    "rehypeHeadingIds 位于 rehypePlugins 末端（在 allow/math 与 raw HTML 插件之后、可选 streamChars 之前），以与 extractToc / createHeadingSlugger 相同的 github-slugger 规则生成标题 id——因此 extractToc(原文) 得到的目录锚点与 Markdown 渲染出的标题 id 同源一致。",
  "demo.docsD.markdown.behTableMemo":
    "Markdown 按原始字符串 labels?.copyTable 与 labels?.copied 而非 labels 对象引用来 memo 表格组件映射，并按 (codeWrap, lightbox) memo familyMap。只要标签字符串不变，传入行内 labels={{ ... }} 不会重建 MarkdownTable 的组件类型；但 components 对象本身每次引用变化仍会重建 mergedComponents——自定义映射建议用模块常量或 useMemo 保持稳定引用。",
  "demo.docsD.markdown.behTableTd":
    "表格单元格 th/td 映射为带 MD.th / MD.td 类名的元素并透传 {...rest}（剔除原 className 替换为 MD 类），因此 GFM 对齐与原生 HTML colSpan 都会保留；htmlMode='allow' 下的原生 <table> 同样走 table 组件映射（获得 MarkdownTable 横向滚动壳与复制胶囊）。",
  "demo.docsD.markdown.exHtmlTitle": "默认转义 HTML 与可信 allow 模式对比",
  "demo.docsD.markdown.exHtmlWhy":
    "两列渲染同一个 Markdown 字符串。省略 htmlMode 走默认 escape：行内 <u>、<mark> 只作为可见字面文本显示（绝不执行）。传入 htmlMode='allow' 后经 rehypeRawAllow 的清洗白名单渲染为真实标签——仅用于可信编辑内容。",
  "demo.docsD.markdown.exTableTitle": "表格复制文案、转义竖线与 codeWrap 软换行",
  "demo.docsD.markdown.exTableWhy":
    "labels 定制 MarkdownTable 复制胶囊文案，对齐冒号映射为 GFM 分隔线格式。转义的 \\| 保留在首个单元格文字内而不会被误拆成新列。",
  "demo.docsD.markdown.inhStandalone":
    "MarkdownProps 是独立接口，主体渲染在 <div className={className}> 内（lightbox 为 true 时外层再包 LightboxRoot）。不展开额外 DOM 属性（id、data-*、style、onClick），且 Markdown 是 memo(...) 组件未转发 ref——需要 data 钩子或 ref 时请由宿主外包一层 div。",
  "demo.docsD.markdown.propChildren":
    "原始 Markdown 源字符串（静态内容或已定稿的流式块）。必须是字符串而非 ReactNode；组件以字符串值 memo 比较变更。",
  "demo.docsD.markdown.propCodeWrap":
    "将代码围栏行软换行而非横向滚动（以 codeWrap=true 构建组件映射）。解构默认 false。",
  "demo.docsD.markdown.propComponents":
    "额外或覆盖性的组件映射表（Record<string, (props: Record<string, unknown>) => ReactNode>）。以 { ...tableMap, ...components } 浅合并：传入的 key 会替换该标签的家族默认映射（例如覆盖 table 会替换掉 MarkdownTable 的横向滚动与复制胶囊，除非你自行渲染 MarkdownTable）。",
  "demo.docsD.markdown.propHtmlMode":
    "原生 HTML 策略：'escape'（默认）交给 remarkHtmlFallback（段落内 html -> text 节点；块级 html -> code 节点），完全不启用 rehype-raw；'allow' 在 sanitize schema 约束下使用 rehypeRawAllow。",
  "demo.docsD.markdown.propLabels":
    "可选 MarkdownTableLabels（{ copyTable?: string; copied?: string }）定制表格复制胶囊文案；省略字段回退包 i18n 目录的 copy.markdown 与 copy.copied。",
  "demo.docsD.markdown.propLightbox":
    "为真时在 Markdown 主体外包裹 <LightboxRoot labels={lightboxLabels}>{body}</LightboxRoot> 并选用带 lightbox 委托标记的组件映射，使图块可进入画廊。默认 undefined（关闭）。",
  "demo.docsD.markdown.propLightboxLabels":
    "转发给内置 LightboxRoot 的可访问文案标签（仅当 lightbox 为 true 时生效）。类型为 Parameters<typeof LightboxRoot>[0]['labels']；省略项由包内置目录兜底。",
  "demo.docsD.markdown.propNormalize":
    "解析前对 children 执行 normalizeEmphasisOutsideCode（去除 **...** 强调标记内侧的多余空白，避免模型输出或 CJK 习惯空格导致加粗失效）。代码块与行内代码保持原样。解构默认 true。",
  "demo.docsD.markdown.propStreamChars":
    "在 rehypeHeadingIds 后追加 rehypeStreamChars，把正文字符包进独立淡入 span（旧式逐字流式显现；代码与公式保持整体）。定稿块绝不要开启，解构默认 false。生产环境 AI 流式输出应优先用 Streamdown（零逐字 span）。",
  "demo.docsD.markdown.relProse":
    "当输入已经是 HTML 而非 Markdown 字符串时，用 Prose 提供编辑排版样式与图块 island 挂载。",
  "demo.docsD.markdown.relStreamdown": "面向 LLM token 流的家族流式渲染预设（增量块冻结、零逐字 span）。",
  "demo.docsD.markdown.relTables":
    "集中查看经 Markdown 渲染的 GFM 对齐、转义竖线、原生 HTML 合并单元格、emoji 与定义列表扩展。",
  "demo.docsD.markdown.relToc": "用 extractToc 提取大纲并渲染同步的 TableOfContents 目录轨。",
  "demo.docsD.markdown.varAllow":
    "htmlMode='allow' 仅用于可信编辑内容：移除 remarkHtmlFallback 并通过包内置 sanitize schema（rehypeRawAllow）让文章 HTML 子集渲染为真实元素。",
  "demo.docsD.markdown.varEscape":
    "默认 htmlMode='escape' 保护不可信内容：段落内的行内原生 HTML 变成可见字面文本，块级 HTML 块变成展示源码的普通代码块（绝不执行）。",
  "demo.docsD.markdown.varLabelsWrap":
    "labels 定制 MarkdownTable 的复制文案（copyTable、copied），codeWrap 让代码围栏行软换行，components 在家族默认映射之上按标签覆盖渲染。",
  "demo.docsD.markdown.varLightbox":
    "lightbox={true} 会在渲染主体外包一层组件内置的 LightboxRoot（无需外部再包 Provider），并把正文图片与 [data-zjs-figure] 图块绑成同一文档顺序画廊。",
  "demo.docsD.markdown.when":
    "使用 Markdown 以组件级 memo 化的方式把 Markdown 字符串渲染为家族编辑排版、表格工具条、Callout、代码卡片与媒体映射。它是基于 react-markdown 与共享 remark 链（GFM 且 singleTilde:false、CJK 强调保护、==高亮==、emoji、Callout、定义列表）的定稿文档渲染器。不可信的模型或用户文本保持默认 htmlMode='escape'；实时 LLM token 流请使用 Streamdown 或 StreamingMarkdown，而不是逐 token 重新解析不断增长的字符串。",
  "demo.docsD.radio.behCheckedGate":
    "Radio 的 onChange 有 `if (!event.target.checked) return` 守卫，因此只有变为选中的单选才会回调。在组内 group.onValueChange(value) 优先于 Radio 自身的 onValueChange 属性。",
  "demo.docsD.radio.behDot":
    "可见外圈为 size-4.5 rounded-full，内部 size-2.5 的 bg-accent-strong 圆点在 resolvedChecked 时以 dur-base ease-spring 从 scale-0 放大到 scale-100。焦点环通过 peer-focus-visible:ring-2 映射到方框 span。",
  "demo.docsD.radio.behLabel":
    "带 children 的 Radio 渲染包含 sr-only input 与文字 span 的 <label>，因此点击圆环或文字标签都能选中该项。",
  "demo.docsD.radio.behNativeKeys":
    "因为 Radio 渲染的是共享同一 name 的原生 input type='radio'，浏览器原生单选键盘行为完整保留：Tab 进入组的当前选中项（或首项），方向键在组内移动选中并触发原生 change -> 组 onValueChange。",
  "demo.docsD.radio.exPlanTitle": "含单个禁用选项的受控套餐 RadioGroup",
  "demo.docsD.radio.exPlanWhy":
    "组 label 必填并作为 radiogroup 的 aria-label，各 Radio 的 value 经 context 匹配；其中单个禁用 Radio 演示仅禁用单项而不影响整组。",
  "demo.docsD.radio.exVerticalTitle": "由 defaultValue 播种的纵向非受控 RadioGroup",
  "demo.docsD.radio.exVerticalWhy":
    "省略 value 时 RadioGroup 用 defaultValue 初始化内部状态并通过 onValueChange 上报；显式 name='delivery-cadence' 保证原生表单分组清晰。",
  "demo.docsD.radio.inhRadio":
    "每个 Radio 将 ref 转发到原生 <input type='radio' className='peer sr-only'> 并透传原生属性，但在 RadioGroup 内组 context 会覆盖 name、checked 和 onChange（disabled 只取 Radio 自身传入值，不由组统一合并）。",
  "demo.docsD.radio.inhStandalone":
    "RadioGroupProps 是独立接口（不继承 div 属性），不展开多余 rest 属性：根 div 固定为 role='radiogroup' 与 aria-label={label}，className 合并到该根 div 上。需要 data-* 钩子或 fieldset 语义时请在外层自行包 div。",
  "demo.docsD.radio.propChildren":
    "<Radio value='...'> 元素（也可包含额外包装节点——context 穿透 React 树边界而非受 DOM 层级限制）。Radio 子项保留自身 value、文字与 disabled，而组级 name、checked 与变更逻辑优先。",
  "demo.docsD.radio.propDefaultValue":
    "非受控模式的初始选中值（用于 useState(defaultValue) 初始化）。一旦传入受控 value 即被忽略。",
  "demo.docsD.radio.propLabel":
    "应用在 role='radiogroup' 容器 aria-label 上的可访问组名。RadioGroupProps 必填——传入本地化字符串（不能用 ReactNode，因为 aria-label 需要文本）。",
  "demo.docsD.radio.propName":
    "通过 RadioGroupContext 下发给所有子 input 的原生 name 属性。省略时默认为 'rg-' + useId()；参与原生 <form> 提交时请显式传入后端期望的字段名。",
  "demo.docsD.radio.propOnValueChange":
    "当某个单选变为选中态时回调其字符串 value；非受控组会先更新内部状态再触发该回调。",
  "demo.docsD.radio.propValue":
    "受控选中值。当 value !== undefined 时以该值为唯一依据并忽略内部状态；请与一个子 Radio 的 value 对应（无选中时传空字符串或 undefined）。",
  "demo.docsD.radio.propVertical":
    "将组布局从横向 flex-wrap 行切换为纵向 flex-col 堆叠（items-start gap-2.5）。可选，省略即 false。",
  "demo.docsD.radio.relCheckbox": "同样采用隐藏原生 input 加 peer 焦点环模式的独立多选。",
  "demo.docsD.radio.relSegmented": "紧凑分段切换器，适合作为工具栏视图模式而非表单字段的单选场景。",
  "demo.docsD.radio.relSelect": "选项过多不便平铺全部单选时使用的单选下拉框。",
  "demo.docsD.radio.relToggle": "胶囊样式的一选或多选按压切换组（aria-pressed），替代圆形单选外观。",
  "demo.docsD.radio.typeRadioProps":
    "RadioProps 继承 Omit<InputHTMLAttributes<HTMLInputElement>, 'children' | 'onChange'>，并新增 onValueChange?: (value: string) => void 与 children?: ReactNode。在 RadioGroup 内给每个 Radio 显式传字符串 value（组件内部对 valueProp ?? '' 兜底）。",
  "demo.docsD.radio.varControlled":
    "通过 value + onValueChange 受控（isControlled = value !== undefined），或通过 defaultValue 配合内部 inner 状态非受控使用。",
  "demo.docsD.radio.varOptionDisabled":
    "在单个 <Radio> 上传 disabled 可只禁用该选项而不禁用整组；RadioGroup 自身没有组级 disabled 属性，全部禁用时需在每个 Radio 上传 disabled 或由宿主拦截。",
  "demo.docsD.radio.varRow":
    "默认横向组：flex flex-wrap items-center gap-x-5 gap-y-2 在宽屏一行排布，在窄视口自动折行。",
  "demo.docsD.radio.varVertical":
    "vertical 将组容器切换为 flex-col items-start gap-2.5，适合选项文案较长或附带次级说明的场景。",
  "demo.docsD.radio.when":
    "RadioGroup 配合 Radio 子项用于少量可见选项（2–5 个套餐、布局模式、配送方式）的互斥单选，适合一眼看到全部选项的场景。同名原生 radio input 天然提供组内方向键移动和单次 Tab 进入。长选项列表用 Select 或 Combobox，多选用 Checkbox 或 ToggleGroup。",
  "demo.docsD.rate.behControlled":
    "current 取 value ?? inner，commit 只在 value === undefined 时调用 setInner(next)，随后调用 onChange。受控宿主若不响应 onChange 更新 value，评分保持不变（但悬停预览仍会临时移动）。",
  "demo.docsD.rate.behHover":
    "指针悬停在某颗星上（!readOnly 时）更新本地 hover 状态，显示星数取 `hover ?? current`；根节点 onPointerLeave 清空 hover 恢复为 current——预览全程不触发 onChange。",
  "demo.docsD.rate.behKeys":
    "onKeyDown 处理 ArrowRight/ArrowUp（加 1，上限 count）、ArrowLeft/ArrowDown（减 1，下限 0）、Home（归零）、End（满分），并调用 preventDefault() 后 commit(next)。其余按键（含 Enter/Space）不拦截——因为内部并非逐星按钮，Enter/Space 本身无需提交。",
  "demo.docsD.rate.exClearTitle": "支持 allowClear 清零的交互评分与实时读数",
  "demo.docsD.rate.exClearWhy":
    "value/onChange 将分数保存在宿主状态；allowClear 使点击当前星时发出 0；键盘用户在单个滑块 Tab 停靠点上用 Home 与方向键即可控制 0..count 全范围。",
  "demo.docsD.rate.exReadOnlyTitle": "只读评分摘要与自定义 count 量表并排",
  "demo.docsD.rate.exReadOnlyWhy":
    "readOnly 渲染 role='img'（可按可访问名称查询而非 slider 角色）；旁边第二个 count={7} 的交互式 Rate 演示非默认 5 星的整数量表。",
  "demo.docsD.rate.inhStandalone":
    "RateProps 是独立接口：className 合并到根 div（inline-flex items-center gap-0.5 rounded-full outline-none）。不支持任意 DOM 属性透传或 ref 转发——测试与查询请用带 label 名称的 role='slider' 或 role='img'。",
  "demo.docsD.rate.propAllowClear":
    "为真时点击第 n 颗星且 n === current 会调用 commit(0)；否则点击始终提交 n。键盘并未绑定 Delete/Backspace——键盘清零请用 Home 或左方向键退到 0。",
  "demo.docsD.rate.propCount":
    "渲染的星形图标数量与量表最大值（交互模式下 aria-valuemax={count}、End 键目标与夹紧上限）。默认 5。",
  "demo.docsD.rate.propDefaultValue":
    "非受控初始评分，用于 useState(defaultValue)——省略时解构默认值是 0。传入受控 value 后即不再生效。",
  "demo.docsD.rate.propLabel":
    "可访问标签；省略时默认取包内置 i18n 目录通过 useZjT() 提供的 'score' 文案（与 Select/Field 必填字符串 label 不同）。",
  "demo.docsD.rate.propOnChange": "在点击或键盘按键提交时回调夹紧后的下一个整数值（悬停预览时不触发）。",
  "demo.docsD.rate.propReadOnly":
    "纯展示标志。渲染 role='img' 与 aria-label={label ?? t('score')}，所有指针/键盘交互处理均直接返回且不进入 Tab 序列。",
  "demo.docsD.rate.propValue":
    "受控评分数字（current = value ?? inner）。commit() 会把发出的值夹在 [0, count]，aria-valuenow 也夹紧到 [0, count]；星星点亮判断为 n <= shown（不做额外取整）。",
  "demo.docsD.rate.relField":
    "需要表单级 error/hint 文案时可用 Field 包裹交互式 Rate；注意 Field 标签点击的兜底聚焦只查 input/textarea，而 Rate 是 div[role='slider']，因此仍请在 Rate 自身的 label 属性上保留可访问名称。",
  "demo.docsD.rate.relSlider": "需要任意非整数步进而非整数星数时使用的连续数值滑块。",
  "demo.docsD.rate.relStatistic": "当分数应以数字而非星星展示时，用数字统计读数组件。",
  "demo.docsD.rate.relSwitch": "布尔是/否偏好设置应使用二态开关，而不是星级评分。",
  "demo.docsD.rate.varClear":
    "allowClear 允许点击当前已选中的那颗星（n === current）提交 0 清零，而不是重复提交 n。悬停预览行为不受 allowClear 影响。",
  "demo.docsD.rate.varCount":
    "count 默认 5；可传其他正整数（如 10）定制量表长度。整个组件是一个 inline-flex rounded-full 单行容器。",
  "demo.docsD.rate.varInteractive":
    "默认交互模式（readOnly 为假）：role='slider'，带 aria-valuemin=0、aria-valuemax=count、aria-valuenow 与 focus-visible 光环；只需一次 Tab 聚焦。",
  "demo.docsD.rate.varReadOnly":
    "readOnly 将 role 改为 'img'（移除 aria-valuemin/max/now），设置 tabIndex={-1}，忽略悬停、点击与键盘事件，并用 label 作为图片角色的可访问名称。",
  "demo.docsD.rate.when":
    "Rate 用于整数星级评分输入或展示（商品/文章评分、满意度反馈、评分摘要）。它把 count 个星形图标渲染在一个可聚焦的 role='slider' 容器内（只读时为 role='img'），而不是每颗星一个按钮，因此只需一次 Tab 即可聚焦并用键盘操作。不支持半星 0.5 步进（键盘和点击都是整数步进）；超过 10 档的 NPS 量表建议用数字按钮或 Segmented 更清晰。",
  "demo.docsD.select.behKeyboard":
    "键盘行为来自 Dropdown 菜单引擎：方向键在可用选项间移动、Home/End 跳到首尾、Enter 选中、Escape 关闭；disabled: true 的选项按菜单契约不可选中。",
  "demo.docsD.select.behPortal":
    "选项菜单 portal 到浮层容器，从而脱离字段或 overflow-hidden 祖先的裁剪。当下方空间不足时 Dropdown 的翻转逻辑让菜单向上打开，menuClassName 合并到该浮层面板。",
  "demo.docsD.select.behSinglePick":
    "Select 刻意只做单选：当前值为 value ?? inner，传给 Dropdown 的 value 兜底为 current ?? ''。多选需求请用 ToggleGroup 或 Checkbox 组，而不是改造 Select。",
  "demo.docsD.select.exFilterTitle": "带禁用选项的受控 Select",
  "demo.docsD.select.exFilterWhy":
    "options 的 label 为纯字符串，label 提供触发器可访问名称，value/onValueChange 将选中态留在宿主状态；disabled 选项可见但不可选。",
  "demo.docsD.select.exLayerTitle": "用 menuClassName 覆盖菜单层级",
  "demo.docsD.select.exLayerWhy":
    "menuClassName='z-110' 让 portal 出去的强玻璃菜单浮在 z-100 的 Modal 遮罩之上，同时不改变凹陷的 h-10 字段触发器。",
  "demo.docsD.select.inhDropdown":
    "SelectProps 是独立接口，Select 不会把任意属性展开给 Dropdown：只传 label、ariaLabel、className、disabled、invalid、menuClassName、onChange、options、placeholder、value 与 variant='field'。需要 data-*、表单布局或测试钩子时在外层包 Field 或 div；className 合并到 Dropdown 外层 relative 容器。",
  "demo.docsD.select.matFrag":
    "以上片段来自 @hezhijie0327/zjdesign/styles（供 Select 底层的 Dropdown 引擎使用）。只需调整菜单层级时传 menuClassName；只需覆盖字段外观时传 className，切勿把玻璃类名套到触发器上。",
  "demo.docsD.select.matMenu":
    "MENU 由 GLASS_STRONG（glass-optics、bg-glass-strong、backdrop-blur-glass、shadow-glass）加 rounded-menu p-1 组成，MENU_ROW 以 text-control 字号渲染选项行并在选中项右侧显示 accent 色对勾。",
  "demo.docsD.select.matSummary":
    "Select 将凹陷纸感字段触发器（Dropdown variant='field' 带来的 field-optics INPUT）与悬浮强玻璃菜单（MENU = GLASS_STRONG + rounded-menu）配对：玻璃只浮于内容之上，收起的字段则落在纸面上。",
  "demo.docsD.select.matTrigger":
    "通过 Dropdown variant='field'，INPUT、INPUT_IDLE（及 invalid 时的 INPUT_INVALID）构成触发器的凹陷字段皮肤；触发器高 h-10（40px），绝非胶囊 chip。",
  "demo.docsD.select.propDefaultValue":
    "首次选择前用于 useState(defaultValue) 的初始非受控值。挂载后修改 defaultValue 不会改变选中项；若需外部重置请改用受控 value。",
  "demo.docsD.select.propDisabled":
    "禁用触发按钮并阻止打开菜单（透传给 Dropdown）。仅在确有语义时才与 invalid 同时开启（如预设中的禁用+错误态示例）。",
  "demo.docsD.select.propInvalid":
    "将字段触发器标记为无效视觉态，并把 invalid 透传给 Dropdown 的字段壳样式（INPUT_INVALID danger 边框/聚焦处理）。",
  "demo.docsD.select.propLabel":
    "必填可访问标签字符串。Select 同时把它传给 Dropdown 的 label 与 ariaLabel，让字段触发器拥有不随当前选中项文字变化的稳定可访问名称。",
  "demo.docsD.select.propMenuClassName":
    "原样转发给 Dropdown 菜单面板的类名覆盖。用于堆叠上下文的官方逃生口：当 Select 位于 z-100 的 Modal 内时传入 'z-110' 等更高层级值。",
  "demo.docsD.select.propOnValueChange":
    "以被选中项的 value 字符串回调（由 Dropdown onChange 适配）。仅在用户选择时触发；仅提供 defaultValue 不会触发。",
  "demo.docsD.select.propOptions":
    "只读 SelectOption 数组（{ value: string; label: string; disabled?: boolean }）。label 必须是纯字符串（不同于 Combobox 的 ReactNode），因为 Dropdown 按字符串型选项行与触发文本渲染。",
  "demo.docsD.select.propPlaceholder":
    "当当前值为空或没有匹配选项时触发器中显示的占位文本（Dropdown 以 text-ink-3 渲染）。省略时未选中触发器为空白。",
  "demo.docsD.select.propValue":
    "受控选中值字符串。与 onValueChange 一起传入以由外部管理选择；Select 内部使用 value ?? inner，因此留空（undefined）即为非受控。",
  "demo.docsD.select.relCombobox": "当列表长到需要输入关键字筛选选项时改用 Combobox。",
  "demo.docsD.select.relDropdown":
    "底层菜单引擎：当不需要 Select 的字段触发器外观时，选择 Dropdown 的 bare、chip 或 boxed 变体。",
  "demo.docsD.select.relField": "在字段触发器外围组合标签、必填标记、辅助说明与错误文案。",
  "demo.docsD.select.relRadio": "当选项只有 2–5 个且一眼看到全部选项比紧凑更重要时，用 Radio 组替代下拉。",
  "demo.docsD.select.varControlled":
    "受控 value 配 onValueChange（current = value ?? inner，仅当 value === undefined 时更新内部 inner）——由父组件掌管选中真值。",
  "demo.docsD.select.varMenuLayer":
    "menuClassName 合并到 portal 菜单面板（例如在 z-100 的 Modal 遮罩内使用时传 menuClassName='z-110' 使其浮于遮罩之上）。它只作用于菜单而非触发器——触发器覆盖请用 className。",
  "demo.docsD.select.varPlaceholder":
    "未选中时显示 text-ink-3 弱化的 placeholder 文案；label 始终作为必填可访问名称传给 Dropdown 的 ariaLabel。",
  "demo.docsD.select.varUncontrolled":
    "非受控 defaultValue 播种初始选择（Select 内部以 useState(defaultValue) 初始化 inner 并传 value={current ?? ''}），onValueChange 上报后续每次选择。",
  "demo.docsD.select.when":
    "Select 用于中长选项列表（通常 5 个以上，如语言、框架、分类）的单选，无需让所有选项常驻可见。它是 Dropdown 引擎的表单字段形态（variant='field'），带 40px INPUT 触发器与 portal 渲染的键盘可导航菜单。需要打字筛选时用 Combobox，2–5 个常驻可见选项用 RadioGroup，非字段外观（chip/bare/boxed）请直接用 Dropdown。",
  "demo.docsD.streamdown.behCaret":
    "光标载体随尾块类型切换（同一时刻只有一套机制）：StreamingMarkdown 传 showCaret={!settled}，StreamingBlocks 计算 caretOn = (showCaret ?? !settled) && !settled。文本尾块给 MemoMarkdownBlock 加 zj-streaming-tail 类，由 CSS ::after 伪元素落在最后一个 p/h/blockquote/li 后绘制 2px × 1.02em 金色竖条（margin-inline-start 0.14em、背景 var(--accent-strong)、1.6s 正弦呼吸动画）——不产生额外 DOM span。代码与公式开放尾块则在方块下方显式渲染 <div aria-hidden='true'> 内含 <span class='zjs-inline-caret'>（2px × 0.95em）。caretOn 变假时 useExitPresence 短暂保留空闲态（.zj-streaming-tail-idle 或 .zjs-caret-idle 设 opacity:0、animation:none）柔和淡出。所有光标形式在 @media print 下均为 display:none。",
  "demo.docsD.streamdown.behFreeze":
    "StreamingBlocks 通过 useIncrementalBlocks（createStreamBlockCache 增量冻结）工作：已完成块以 block.startOffset 为 key 经 MemoMarkdownBlock 渲染，后续每拍不重解析也不重挂载——没有逐拍全文档 remarkParse，也没有逐字 span。",
  "demo.docsD.streamdown.behInlineClose":
    "开放文本尾部在交给 MemoMarkdownBlock 前经过 softCloseInlineTail(view.markdown)：跟踪 ** 粗体、~~ 删除线与反引号代码定界（跳过转义符），只在视图层软闭合不平衡的行内定界符，绝不修改 content 源字符串。定稿块按原文精确渲染。",
  "demo.docsD.streamdown.behOpenTail":
    "openTailView（在生产流上取代旧式 holdBackTail 截行——已收到的内容绝不隐藏）：未闭合 ``` 或 ~~~ 围栏把前文散文与纯文本 CodeCard（highlight={false}，lang 取 parseLang 或 'text'）立即渲染，代码从第一个字符就可见并去掉单个末尾换行稳定行高；未闭合 $$ 块先以低调等宽原始文本显示（闭合后才跑一次 KaTeX）；末行未闭合 [label](partial-url 保留前文与 label 文字，只隐藏半截 URL。",
  "demo.docsD.streamdown.behReveal":
    "useStreamReveal 初始状态为 useState(() => text.length)：首次挂载立即画出当前已收到前缀，之后仅后续前缀增长（delta > 0）进入 { n, t } 队列。后台/隐藏标签页直接刷到目标进度，定时器节流不会导致回到前台后慢动作追帧。",
  "demo.docsD.streamdown.exOpenTitle": "软闭合未写完粗体的开放流式尾部与单光标",
  "demo.docsD.streamdown.exOpenWhy":
    "尾部故意保留未闭合的 ** 粗体标记。softCloseInlineTail 只在视图层将其闭合而不改动源文本；活跃散文尾部带 zj-streaming-tail 类，由 CSS 通过 ::after 绘制一颗呼吸强调色光标。",
  "demo.docsD.streamdown.exSettledTitle": "settled 定稿 Streamdown 原样输出且无活跃光标",
  "demo.docsD.streamdown.exSettledWhy":
    "settled=true 时 useStreamReveal 跳过节流缓冲，fullyCaughtUp 立即为真，StreamingBlocks 隐藏光标。Streamdown 内部始终开启强调 normalize。",
  "demo.docsD.streamdown.inhStandalone":
    "StreamdownProps 剔除了 normalize，也不接受 Markdown 的 htmlMode、lightbox、codeWrap、labels 或 streamChars 属性（传入会报 TS 多余属性错误）。className 合并到外层 StreamingBlocks 的 <div className={className}> 容器（而非每个段落块内部）；不支持任意 DOM 属性透传。",
  "demo.docsD.streamdown.propComponents":
    "透传给每个 memo 化 Markdown 块及开放尾部视图的自定义标签覆盖（Record<string, (props: Record<string, unknown>) => ReactNode>）。同时决定开放代码围栏是否走自定义 code/pre 映射分支。",
  "demo.docsD.streamdown.propContent":
    "已接收到的线上 Markdown 前缀（不是 React children）。组件对新增的前缀追加增量做平滑释放；非前缀替换或文本变短会立即重置为完整原文显示。",
  "demo.docsD.streamdown.propSettled":
    "宿主流完成信号（StreamingMarkdown 解构默认 false）。只有已揭示前缀追平内容（fullyCaughtUp = settled && smooth === content）后才做精确终态对齐。",
  "demo.docsD.streamdown.propSmoothing":
    "揭示节奏预设 SmoothPreset（默认 'balanced' / 'silky' / 'realtime'）。当 settled 为真、preset 为 'realtime'、MotionProvider 关闭动画或系统 prefers-reduced-motion 时自动旁路为完整原文直出。",
  "demo.docsD.streamdown.relCitation": "当宿主通过 components 自定义引文链接或来源角标时参考的引文组件。",
  "demo.docsD.streamdown.relEngine":
    "底层引擎实验室，可直接分别驱动 StreamingMarkdown 与 StreamingBlocks 并比较节奏预设与原始分块视图。",
  "demo.docsD.streamdown.relIslands": "代码卡、Mermaid 图等块级图组件——既出现在定稿冻结块中，也用作流式降级壳。",
  "demo.docsD.streamdown.relMarkdown": "定稿文档的 Markdown 渲染器，具备完整 HTML 策略、lightbox 与表格文案选项。",
  "demo.docsD.streamdown.typeSmooth":
    "SmoothPreset 从 @hezhijie0327/zjdesign/markdown 导出（'realtime' | 'balanced' | 'silky'）；StreamdownProps 本身导出为 Omit<StreamingMarkdownProps, 'normalize'>。",
  "demo.docsD.streamdown.varBalanced":
    "默认 smoothing='balanced'：按小数位累积字符速率（80ms 目标扩散窗口）连续释放，并以 120ms 硬性延迟上限加速即将超龄的旧字符块。",
  "demo.docsD.streamdown.varRealtime":
    "smoothing='realtime' 关闭抖动缓冲（useStreamReveal 中 enabled=false）：每拍直接原样渲染线上前缀，揭示延迟为 0ms。",
  "demo.docsD.streamdown.varSettled":
    "settled={true} 告知管线宿主流已结束：useStreamReveal 跳过节流缓冲立即返回完整原文；当 smooth === content 时 fullyCaughtUp 为真，光标隐藏并按精确 remark 分块对齐。",
  "demo.docsD.streamdown.varSilky":
    "smoothing='silky' 使用 96ms 目标窗口放慢基础释放速率让突发更柔和，同时保留 120ms maxLagMs 硬截止保障。",
  "demo.docsD.streamdown.when":
    "Streamdown 是家族命名的 AI 流式 Markdown 预设：StreamdownProps = Omit<StreamingMarkdownProps, 'normalize'>，内部仅渲染 <StreamingMarkdown {...props} normalize />——强调规范化永远开启。用于 token 成批到达、要求不卡顿、不重解析已闭合块、不等到闭合才显示代码的实时 LLM 回答、思考正文或工具摘要。定稿静态文档请用 Markdown。",
  "demo.docsD.table.behCapsule":
    "复制胶囊挂在不随内容横向滚动的外层容器上（absolute end-2 top-2 z-10），横向滑动表格不会把它带走。COPY_BUTTON_IDLE 默认 opacity-0 pointer-events-none，直到 group-hover/table、group-focus-within/table 或 focus-visible 才显现；并在 [@media(pointer:coarse)] 下强制保持可见可点，触屏设备永不丢失复制入口。",
  "demo.docsD.table.behCopyLazy":
    "CopyButton 的 value 是点击时才求值的 getter：优先 hastTableToMarkdown(nodeRef.current)（纯 HAST 序列化：表头取首个 thead tr，多出的 thead 行并入主体行；无 thead 时按首行/directRows/tbody 含 th 规则判定表头），当 node 缺失或非标准 HAST table 时回退 domTableToMarkdown(tableRef.current)。用户不点击就不会做序列化计算。",
  "demo.docsD.table.behEdgeCue":
    "宽表格只在 MD.tableWrap 内部横向滚动（细滚动条配令牌色）而不会撑宽页面。只有存在超过 4px 的隐藏溢出时（起点 scrollLeft > 4，终点 maxOffset - offset > 4）才应用纯 alpha 的 18px linear-gradient mask-image 边缘提示（方向随 RTL 翻转），并同步 data-edge-cue='start' | 'end' | 'both'，由包裹层和表格的 ResizeObserver 加 onScroll 更新。单元格文字上不叠任何遮罩元素或玻璃层。",
  "demo.docsD.table.behEscape":
    "单元格序列化保留行内 Markdown 语法（**粗体**、*斜体*、~~删除线~~、[文字](链接)、![alt](src)、<br>），行内代码用比内部最长反引号串长 1 的反引号包裹（首尾为反引号时加空格填充），再把 '|' 全部转义为 '\\|'、换行转为 '<br>'。缺列单元格自动补齐使参差行保持矩形表格。",
  "demo.docsD.table.exMdLabelsTitle": "经 Markdown labels 自动映射到 MarkdownTable",
  "demo.docsD.table.exMdLabelsWhy":
    "常规宿主无需手动渲染 MarkdownTable：在 Markdown 上传 labels，GFM 表格会自动获得 MarkdownTable 外壳、边缘提示与复制胶囊。",
  "demo.docsD.table.exStandaloneTitle": "直接传入行子节点的独立 MarkdownTable 壳",
  "demo.docsD.table.exStandaloneWhy":
    "MarkdownTable 把 thead/tbody 子节点放进自身 <table>，并使用自定义复制文案。当 node 省略时，点击复制时的惰性 getter 会回退到序列化渲染后的 DOM 表格。",
  "demo.docsD.table.inhStandalone":
    "MarkdownTableProps 是独立接口。className 通过 cn(MD.table, className) 合并到内层 <table>（而非外层 group/table 容器），style 也落在 <table> 上，其余属性不透传。外层结构为 <div className='group/table relative'>，内含 CopyButton 与 MD.tableWrap 滚动容器。",
  "demo.docsD.table.propChildren":
    "渲染后的表格行区段（react-markdown 传入的 <thead>、<tbody>、<tr> 或手写行），放在 MarkdownTable 自身的 <table> 内。不要把手写外层 <table> 元素当 children 传入——否则会形成表格套表格。",
  "demo.docsD.table.propLabels":
    "MarkdownTableLabels（{ copyTable?: string; copied?: string }），作为 label 与 copiedLabel 传给 CopyButton；未传时用 useZjT() 的 t('copy.markdown') 与 t('copy.copied')。",
  "demo.docsD.table.propNode":
    "react-markdown 传下来的 HAST table 元素（通过 passNode 机制传入）。组件用 nodeRef.current 始终保存最新值，点击复制时才惰性调用 hastTableToMarkdown 序列化。",
  "demo.docsD.table.relComparison": "专为产品/套餐功能矩阵对比设计的并列对比表组件。",
  "demo.docsD.table.relDataTable":
    "面向应用数据网格、排序与结构化行的数据表格组件（区别于嵌在文章正文里的 GFM 表格）。",
  "demo.docsD.table.relMarkdown":
    "把 GFM 与允许的原生 HTML 表格映射到 MarkdownTable 的上层渲染器，并按原始字符串 memo 化表格标签。",
  "demo.docsD.table.relProse": "当表格已经是普通 HTML 而非 Markdown/HAST 时的编辑排版容器。",
  "demo.docsD.table.varExtensions":
    "本页还展示 EDITORIAL_REMARK_TAIL 插件链效果：remarkEmoji（:smile: 短代码）、remarkDeflist（term / : 说明 定义列表）、remarkMark（==高亮==）与 remarkCallouts，以及 singleTilde:false 的 remarkGfm（删除线需 ~~ 双波浪号，单个 ~ 保持字面）。",
  "demo.docsD.table.varGfm":
    "GFM 对齐冒号（:--- 左、:---: 中、---: 右）渲染为 th/td 对齐样式，序列化器读取对齐再写回对应分隔线冒号；单元格内的字面竖线写成 \\|，保证按列拆分不被打断。",
  "demo.docsD.table.varLabels":
    "labels={{ copyTable, copied }} 覆盖表格复制胶囊的静止文案与复制后反馈文案；两个字段均可选，默认取包内置 i18n。",
  "demo.docsD.table.varRawHtml":
    "在 htmlMode='allow' 下，带 colspan/rowspan 的原生 <table> 经 rehypeRawAllow 渲染且仍走 table 映射（套 MarkdownTable 壳）；th/td 映射仅剔除 node/children/className 并透传 {...rest}，因此 colSpan 生效。默认 htmlMode='escape' 下块级 <table> 会变成可见普通代码块展示源码。",
  "demo.docsD.table.when":
    "本组件路由通过 <Markdown> 展示表格与块级扩展管线（GFM 对齐表格、转义竖线、原生 HTML 合并单元格表格、分隔线、emoji 短代码与定义列表），其中所有 GFM/原生 <table> 都会映射到 MarkdownTable 组件。只有构建自定义 react-markdown 映射或独立表格壳时才需要直接渲染 MarkdownTable；常规使用渲染 <Markdown labels={...}> 即可。MarkdownTable 负责横向滚动框、边缘渐隐与复制为 Markdown 胶囊。",
  "demo.docsD.textarea.behControlled":
    "受控 value 必须配合 onChange 更新文本；defaultValue 只在首次渲染播种非受控状态，后续修改被忽略。Textarea 不缓存内部草稿，外部重置 value 立即生效。",
  "demo.docsD.textarea.behDisabled":
    "disabled 样式直接来自 INPUT 片段（disabled:pointer-events-none disabled:opacity-40），而非 Textarea 额外的条件类名；原生 disabled 属性同时阻止聚焦与编辑。",
  "demo.docsD.textarea.behFixed":
    "Textarea 从不随内容自动增高：行高由 rows 决定，直到用户手动拖动 resize-y（或在 className 覆盖高度）。需要随输入增长高度的聊天输入请用 SearchBox 或 TipTapEditor。",
  "demo.docsD.textarea.exDraftTitle": "受控草稿与原生 maxLength 字数提示",
  "demo.docsD.textarea.exDraftWhy":
    "maxLength 与 rows 都是原生 textarea 属性；字数统计派生自同一受控 value，Textarea 本身始终保持固定行数不自动增高。",
  "demo.docsD.textarea.exGridTitle": "紧凑行数与非受控六行便签并排",
  "demo.docsD.textarea.exGridWhy":
    "每个 Textarea 通过 w-full 网格列设置各自的 rows 和 aria-label；className='w-full' 撑满列宽，resize-y 只影响各自输入框。",
  "demo.docsD.textarea.inhNative":
    "继承 TextareaHTMLAttributes<HTMLTextAreaElement>（无剔除键）。value/onChange、defaultValue、placeholder、name、maxLength、minLength、required、readOnly、disabled、cols、wrap、spellCheck 以及 aria-*、data-* 都在 className 和 rows 之后展开到原生 <textarea> 上。",
  "demo.docsD.textarea.inhRef":
    "forwardRef<HTMLTextAreaElement, TextareaProps> 将 ref 转发到原生 <textarea>；className 通过 cn() 直接合并在同一个 <textarea> 上（无额外外层容器），因此 w-full、font-mono 直接作用于字段盒。",
  "demo.docsD.textarea.inhRows":
    "rows 通过解构默认值 rows = 4 设为 4，并位于 <textarea> 的 {...props} 之前展开——显式传入 rows 会覆盖默认值（若传入 undefined 则走原生默认行数而非组件的 4，确定布局请传数字）。",
  "demo.docsD.textarea.matFrag":
    "片段来自 @hezhijie0327/zjdesign/styles。由于 className 直接应用在 <textarea> 上，请用 cn() 叠加布局覆盖，不必再包额外的样式容器。",
  "demo.docsD.textarea.matIdle": "invalid 为假时使用 INPUT_IDLE 提供静止边框色，与 Input 保持一致的悬停/聚焦过渡基准。",
  "demo.docsD.textarea.matInvalid":
    "INPUT_INVALID 提供 danger 边框处理；Textarea 搭配 focus:border-danger、focus:ring-2、focus:ring-danger/20，与包裹式 Input 的 focus-within 错误聚焦环保持一致。",
  "demo.docsD.textarea.matSummary":
    "Textarea 是少数根节点本身就是 INPUT 壳层的组件：field-optics 直接落在原生 <textarea> 上而没有额外 <span> 包裹层，因此 w-full、flex-1 等宿主宽度约束都能稳定生效。",
  "demo.docsD.textarea.propInvalid":
    "TextareaProps 在 TextareaHTMLAttributes 之外唯一新增的自有属性。为真时应用 INPUT_INVALID 错误边框/聚焦环类名并在原生 <textarea> 上输出 aria-invalid={true}；可见错误文案请搭配 Field 的 error。",
  "demo.docsD.textarea.relField": "在不改变 Textarea 布局的前提下为其补充标签、辅助说明或错误文案。",
  "demo.docsD.textarea.relInput": "与 Textarea 共用 INPUT field-optics 壳层的单行输入框。",
  "demo.docsD.textarea.relSearch": "当纯文本多行不是合适模型、而需要带建议列表搜索时的 TipTap 搜索框。",
  "demo.docsD.textarea.relTiptap": "需要富文本 Markdown 或带格式、幽灵补全、提及菜单的输入场景所用的 TipTap 引擎。",
  "demo.docsD.textarea.varInvalid":
    "invalid 将 INPUT_IDLE 替换为 INPUT_INVALID，并添加 focus:border-danger、focus:ring-2、focus:ring-danger/20 及 textarea 上的 aria-invalid。",
  "demo.docsD.textarea.varManual":
    "内置 resize-y、px-3、py-2、leading-relaxed：用户可拖动底部手柄垂直调整高度，横向缩放保持关闭。",
  "demo.docsD.textarea.varRows":
    "rows 默认值为 4（四行字段高度）。通过整数 rows 覆盖（紧凑评论用 2，长文便签用 6–8）；rows 直接映射原生 rows 属性，而非像素高度。",
  "demo.docsD.textarea.when":
    "纯文本多行便签、简介、反馈或短评论使用 Textarea，直接落在带手动垂直缩放的 INPUT 纸感字段壳上，渲染真实 <textarea>。不要用于聊天输入框、内联 AI 补全或 Markdown 编辑（这些由 TipTap 驱动的 Composer / TipTapEditor 承担），也不要期望自动增高：旧的 AutoGrowTextarea 名称已移除，Textarea 不会自行改变行数。",
  "demo.docsD.toc.behExtract":
    "extractToc(markdown, maxDepth: 2 | 3 = 3) 从 @hezhijie0327/zjdesign/markdown 导出（不在 layout 中）：按行扫描并跳过围栏代码块（``` 或 ~~~ 围栏行切换状态），匹配 ATX # 标题，去掉标题文字中的反引号，用 createHeadingSlugger() 生成 id（与 rehypeHeadingIds 同源的 github-slugger 规则，正文锚点与目录 id 不漂移），只保留 2 级或 3 级且不超过 maxDepth 的标题。",
  "demo.docsD.toc.behJump":
    "点击链接调用 jumpToSection(event, item.id)，collapse 变体还会 setTocOpen(false)。当点击带 meta/ctrl/shift/alt 修饰键、非左键或 document.getElementById(id) 不存在时，jumpToSection 直接返回不 preventDefault（走浏览器原生行为）；否则 preventDefault()、执行 scrollIntoViewAnimated(target, 'start')（尊重减少动态效果），并调用 window.history.replaceState(null, '', '#' + id) 写入裸 #id 哈希！在以 '#/...' 为路由状态的 hash 路由壳里，朴素 hashchange 监听会把裸 #id 当路由变化：请把 TableOfContents 用在文章/文档页（如 ZJBlog 或 Reader），hash 路由宿主需自行做路由守卫。",
  "demo.docsD.toc.behScrollSpy":
    "当前高亮章节来自 useScrollSpy(ids)（滚动区间相交加页面底部兜底，让最后一个短小节在滚到底部时也能高亮）；ids 通过 useMemo(() => items.map(i => i.id), [items]) 派生——建议在宿主保持 items 数组引用稳定。",
  "demo.docsD.toc.exExtractTitle": "extractToc 与 Markdown 同源标题锚点联动",
  "demo.docsD.toc.exExtractWhy":
    "extractToc(source, 3) 只提取 ## 与 ### 标题（忽略 #### 四级标题与围栏块），生成的 github-slugger ID 与 Markdown 的 rehypeHeadingIds 完全一致——每个目录链接都能对上真实渲染出的标题 id。",
  "demo.docsD.toc.exRailTitle": "含二三级缩进的 rail 目录",
  "demo.docsD.toc.exRailWhy":
    "省略 variant 默认走 'rail'：在自定义 label 下，depth 2 链接用 pl-4、depth 3 用 pl-7 缩进。吸顶定位由宿主或 PageFrame aside 负责。",
  "demo.docsD.toc.inhStandalone":
    "TableOfContentsProps 是独立接口：className 经 cn() 合并到两种 variant 的外层 <nav> 上，不透传其他属性（无 id/style/data-*）。rail 的 nav 默认类为 py-2 加 className；吸顶定位与唯一的 overflow-y-auto 滚动容器由 PageFrame 的 aside 负责——自行再叠 sticky 类容易造成嵌套吸顶。",
  "demo.docsD.toc.matEyebrow": "EYEBROW 片段（组件内附 mb-3 下间距）为目录轨的小号眉题提供与其他导航轨一致的样式。",
  "demo.docsD.toc.matFrag":
    "EYEBROW 由 @hezhijie0327/zjdesign/styles 导出，也是 TableOfContents.tsx 唯一直接导入的样式片段常量。",
  "demo.docsD.toc.matSummary":
    "TOC 目录轨是纸面上安静的阅读辅助件：1px 左侧竖线（border-l border-line）配 text-ink-3 弱化链接，当前项变为 accent 左边框加 text-accent 文字，不套卡片框也不用玻璃面板。collapse 浮动按钮是唯一使用玻璃材质的部件（浮于内容之上的操作控件）。",
  "demo.docsD.toc.propItems":
    "大纲条目数组（{ id, text, depth }[]，depth 严格为 2 | 3）。当 items.length === 0 时组件直接返回 null，不渲染任何空目录外壳。",
  "demo.docsD.toc.propLabel":
    "nav 可访问标签、rail 眉题与 FAB 标签。省略时取包内置目录默认值（英文为 'On this page'）。应用语言需显式控制时传入本地化字符串。",
  "demo.docsD.toc.propVariant":
    "'rail'（默认）或 'collapse'。按布局槽位选择而不是用 JS 监听视口宽度：宽屏槽放 rail，小屏容器放 collapse——或像 Reader 那样同时渲染 PageFrame aside rail 和一个 lg:hidden 容器中的 collapse。",
  "demo.docsD.toc.relBackToTop": "位于右下角目录折叠 FAB 下方的回顶工具（FAB_STACK 统一协调它们的纵向叠放次序）。",
  "demo.docsD.toc.relMarkdown":
    "用与 extractToc 同源的 slugger 规则生成正文标题锚点（rehypeHeadingIds）的 Markdown 渲染器。",
  "demo.docsD.toc.relPageFrame": "嵌入 variant='rail' 时负责 aside 轨道宽度、吸顶与滚动容器的页面骨架。",
  "demo.docsD.toc.relReader":
    "已经组合好 PageFrame、末端吸顶目录轨、lg:hidden 折叠目录与 72ch 正文宽度的完整阅读视图。",
  "demo.docsD.toc.typeTocItem":
    "TocItem 从 @hezhijie0327/zjdesign/layout 导出（{ id: string; text: string; depth: 2 | 3 }）；extractToc 返回的正是同一种结构（./markdown 中也导出类型别名 SlugTocItem）。",
  "demo.docsD.toc.varCollapse":
    "variant='collapse' 渲染固定在右下角的浮动按钮（fixed end-6 z-40，FAB_STACK.aboveBottom 使其停在 BackToTop 上方）：Tooltip 包裹的玻璃 IconButton（variant='glass'、size-10 圆形）开关一个 Popover（role='dialog'、向上弹出、右对齐）显示同一份列表，点链接后自动收起弹层。外层 nav 带 print-hide。",
  "demo.docsD.toc.varExtract":
    "本页演示分别调用 extractToc(DEMO_BODY, 2)（maxDepth=2 只收 ## 标题）与默认 extractToc（maxDepth=3 收 ## 和 ###）的效果。需要两级大纲时显式调用 extractToc(markdown, 3)。",
  "demo.docsD.toc.varLabel":
    "label 为可选字符串；省略时回退包内置 i18n 目录的 t('toc.label')（同时用作 nav 的 aria-label、rail 眉题文字以及 Tooltip/FAB 的可访问名）。",
  "demo.docsD.toc.varRail":
    "默认 variant='rail' 渲染 py-2 的 <nav>：EYEBROW 眉题加 border-l border-line 列表，depth 2 左内边距 pl-4、depth 3 缩进到 pl-7；当前项带 border-accent、font-medium、text-accent 与 aria-current='location'。组件自身不加 sticky 也不加内部滚动容器。",
  "demo.docsD.toc.when":
    "TableOfContents 用于在文章或长文阅读视图旁渲染由 extractToc（或宿主传入 TocItem[]）生成的大纲。它输出指向标题元素 id 的原生锚点链接，并用 useScrollSpy 跟踪当前章节。宽屏目录轨配 PageFrame 的 aside 槽使用默认 variant='rail'，小屏浮动章节按钮用 variant='collapse'。注意：它链接的是文档元素 id（href='#id'），与 DemoDoc 保路由的 ?section= 链接不是同一套机制。",
  "demo.docsD.toggle.behAria":
    "每个选项是带 aria-pressed={on}（布尔属性）的 Button 而非 role='radio'：读屏器将播报为带组标签的切换按钮组，Tab 按 DOM 顺序依次进入可用胶囊（原生按钮 Tab 行为，而非单选组的漫游 tabindex）。",
  "demo.docsD.toggle.behDisabled":
    "option.disabled 在胶囊 Button 上设置原生 disabled（阻止点击并移出 Tab 顺序）并在 CHIP_OUTLINE 上叠加 DISABLED 片段。",
  "demo.docsD.toggle.behPure":
    "ToggleGroup 内部零状态：每次点击都只根据 props.value 推导下一状态并调用 onValueChange。若宿主传了固定 value 且不更新状态，胶囊视觉不会有任何变化（完全受控契约）。",
  "demo.docsD.toggle.exMultiTitle": "带选项图标的可多选格式胶囊",
  "demo.docsD.toggle.exMultiWhy":
    "multiple 模式每次切换都会发出新数组（可减到空数组）；option.icon 渲染在 CHIP_OUTLINE Button 的 label 之前，aria-pressed 反映选中成员关系。",
  "demo.docsD.toggle.exSingleTitle": "不会自行清空选中项的单选对齐胶囊",
  "demo.docsD.toggle.exSingleWhy":
    "multiple 为 false 且 value 为字符串时，点击未选中项发出其 value；再次点击当前已选中项不会触发任何回调（守卫条件 else if (!on)）。",
  "demo.docsD.toggle.inhStandalone":
    "ToggleGroupProps 是独立接口：className 合并到 flex flex-wrap items-center gap-2 的 role='group' div 上。内部 Button 固定 type='button'、variant='bare'，aria-pressed 绑定选中态；不支持向单项 Button 透传任意额外属性。",
  "demo.docsD.toggle.matDisabled": "DISABLED 片段与原生 disabled 配合，统一表达不可用胶囊的透明度与指针状态。",
  "demo.docsD.toggle.matFrag":
    "这四个片段均由 ToggleGroup.tsx 直接从 src/styles/fragments.ts 导入，并由 @hezhijie0327/zjdesign/styles 对外导出。外层 className 请用 cn() 做布局覆盖，不要替换胶囊皮肤。",
  "demo.docsD.toggle.matSummary":
    "ToggleGroup 胶囊是纸面上的描边选择控件：以 CHIP_OUTLINE 为基础，未选中叠加 CHIP_OUTLINE_IDLE，选中叠加 CHIP_OUTLINE_ACTIVE（accent-soft 浅金底与强调色文字）。不使用玻璃或重阴影。",
  "demo.docsD.toggle.propLabel": "必填可访问字符串，作为 role='group' 外层 div 的 aria-label。",
  "demo.docsD.toggle.propMultiple":
    "为真时 toggle() 计算数组型下一状态；为假或省略时输出单个 option.value 字符串。宿主切换 multiple 而不同步归一化 value 可能导致受控形状不匹配（参考 toToggleGroupProps 的归一化处理）。",
  "demo.docsD.toggle.propOnValueChange":
    "多选模式下回调下一个字符串数组（string[]），单选模式下回调下一个 option.value 字符串（单选点击已选项不触发）。参数类型标注为 string | readonly string[] 联合：宿主处理函数中请结合 multiple 或 Array.isArray 收窄类型。",
  "demo.docsD.toggle.propOptions":
    "只读 ToggleGroupItem[]（{ value: string; label: ReactNode; icon?: ReactNode; disabled?: boolean }）。列表 key 取 option.value，因此 value 必须是唯一字符串；label 可为纯文本或富节点。",
  "demo.docsD.toggle.propValue":
    "必填受控选中值：string 或 readonly string[]。组件内部统一按数组 selected 判断激活态（selected.includes(option.value)）。value 始终受控——组件不提供 defaultValue 属性。",
  "demo.docsD.toggle.relCheckbox": "需要原生表单提交勾选语义而非 aria-pressed 胶囊时，用方形复选框。",
  "demo.docsD.toggle.relRadio": "需要原生单选方向键移动的表单互斥值时，用圆形 Radio 组。",
  "demo.docsD.toggle.relSegmented": "需要滑动的连续托盘选中块、且每次只激活一个视图模式时，用 Segmented 替代分散胶囊。",
  "demo.docsD.toggle.relToolbar":
    "Button variant='bare' 正是每个 ToggleGroup 胶囊背后的原子；一次性独立操作（而非持续按压状态）请直接使用 Button。",
  "demo.docsD.toggle.varDisabledOption":
    "选项自身的 option.disabled 只禁用该胶囊按钮并叠加 DISABLED 片段，不影响同组其他选项（ToggleGroup 没有组级 disabled 属性）。",
  "demo.docsD.toggle.varIcon":
    "ToggleGroupItem 支持可选 icon ReactNode，在胶囊内渲染于 label 之前（例如由宿主给 Lucide 图标传 size-4），便于组合图标加文字或紧凑工具开关。",
  "demo.docsD.toggle.varMulti":
    "multiple={true} 允许多个选项同时选中；选中集通过 selected = typeof value === 'string' ? [value] : value 归一化，再次点击已选胶囊会将其移除（允许减到空数组 []）。",
  "demo.docsD.toggle.varSingle":
    "单选模式（multiple 省略或为 false）：value 通常传字符串，点击未选中胶囊回调 option.value 字符串。点击已选中的胶囊不会触发回调（else if (!on)）——单选模式自身永远不会因点击而清空为 ''。",
  "demo.docsD.toggle.when":
    "ToggleGroup 用于纸面上紧凑排列的按压式选择胶囊（加粗/斜体/下划线格式、视图筛选胶囊、单选或多选属性开关）。它渲染 role='group' 容器，内部是 Button variant='bare' 加 CHIP_OUTLINE 样式与 aria-pressed 的胶囊按钮。表单勾选语义用 Checkbox，需要原生方向键的圆形单选用 RadioGroup，希望选项共享连续滑槽轨道时用 Segmented。",
  "demo.docsD.upload.behHidden":
    "原生 <input type='file'> 类名为 sr-only 且 tabIndex={-1}：保留在 DOM 中承载原生文件对话框能力，但不会产生第二个 Tab 停靠点。键盘用户 Tab 到投放区 Button 后按 Enter/Space 即可打开文件选择器。",
  "demo.docsD.upload.behPhrasing":
    "Upload 把提示内容放在 Button 内部（HTML 按钮的内容模型仅限短语内容）。hint 中请放纯文本、行内图标或 span——避免块级 div、标题标签或嵌套的交互按钮/链接。",
  "demo.docsD.upload.behReset":
    "每次原生 input change 触发 emit 后，处理器都会把 file input 的 `event.target.value` 重置为 ''，因此用户第二次选择同一个文件路径依然会触发新的 change 事件（解决了文件输入框的经典坑）。",
  "demo.docsD.upload.exAvatarTitle": "单文件头像投放区与已选文件名回显",
  "demo.docsD.upload.exAvatarWhy":
    "multiple={false} 保证选择框和拖拽两条路径每次 onFiles 最多给一个 File；Upload 不自行渲染文件列表，因此由宿主把文件映射为名称展示。",
  "demo.docsD.upload.exDisabledTitle": "多选 PDF 投放区与禁用态投放区并排",
  "demo.docsD.upload.exDisabledWhy":
    "multiple 允许在系统选择框中一次选多个 PDF，而 disabled 阻止一切交互并以 opacity-40 弱化虚线字段外壳。",
  "demo.docsD.upload.inhStandalone":
    "UploadProps 是独立接口，className 合并到投放区 Button 上（而非包裹 Button 与隐藏 input 的外层 relative div）。capture、onChange、data-* 等原生 input 属性无法直接透传——通过 accept/multiple 配置，在 onFiles 中处理 File[]。",
  "demo.docsD.upload.propAccept":
    "传给隐藏 <input type='file'> 的原生 accept 属性（如 'image/*,.pdf' 或 '.png,.jpg'）。只过滤系统文件选择器——Upload 不会拿它校验拖拽进来的文件。",
  "demo.docsD.upload.propDisabled":
    "布尔禁用标志：同时关闭点击选择与拖拽发出、设置原生 disabled 并将视觉降为 opacity-40。",
  "demo.docsD.upload.propHint":
    "可选 ReactNode，作为 UploadCloud 图标下方的可见说明行（<span className='text-sm text-ink-2'>）渲染在投放区内。组件自身不提供默认 hint 文案——请通过 label/hint 传入本地化文案。",
  "demo.docsD.upload.propLabel":
    "必填可访问字符串，作为投放区 Button 的 aria-label。它直接决定按钮的可访问名称，应写清楚用途（如 'Upload contract PDF'），同时 hint 也会作为可见文字显示。",
  "demo.docsD.upload.propMultiple":
    "既作为 multiple={multiple} 传给隐藏 file input，又通过严格比较 `multiple === false` 决定是否把文件列表截断为第一个文件。显式 true 两条路径都允许多个；显式 false 连拖拽也只取一个文件。",
  "demo.docsD.upload.propOnFiles":
    "必填回调，参数为选中的 File[] 数组（原生 File 对象，不是 URL 或 base64）。每次通过 disabled 与非空列表守卫的选择/拖拽都会触发；上传请求、错误与进度状态全部由宿主负责。",
  "demo.docsD.upload.relButton":
    "驱动投放区表面的 bare Button 原语；不需要拖拽的普通文件按钮可用 Button 加自有隐藏 input 组合。",
  "demo.docsD.upload.relField": "用 Field 包裹 Upload 可在投放区上方/下方补充表单标签、必填标记或校验错误文案。",
  "demo.docsD.upload.relImageSelect": "带视觉图片预览磁贴的选择器，适合上传照片而非通用文件列表的场景。",
  "demo.docsD.upload.relToast": "宿主在 onFiles 后自行执行异步上传时，用 Toast 反馈上传已开始/完成/失败等轻量提示。",
  "demo.docsD.upload.varDisabled":
    "disabled 同时给 Button 与 file input 设置原生 disabled，叠加 cursor-default opacity-40（覆盖悬停/手型状态），并在 onClick 和 emit 入口做禁用守卫。",
  "demo.docsD.upload.varDrop":
    "拖拽投放：onDragOver preventDefault() 设置 over=true 高亮（border-accent bg-accent-soft），onDragLeave 清除高亮，onDrop preventDefault() 发出 dataTransfer.files。拖拽路径不会按 accept 过滤——文件类型与大小校验必须由宿主自行完成。",
  "demo.docsD.upload.varPicker":
    "点击浏览：点击投放区 Button（!disabled 时）调用隐藏原生 file input 的 ref.current?.click()，操作系统文件对话框原生执行 accept 与 multiple 过滤。",
  "demo.docsD.upload.varSingle":
    "单文件策略请显式传 multiple={false}：emit() 以 `multiple === false` 判断只返回 [list[0]]，即使用户一次拖入多个文件也只剩一个。若省略 multiple，原生选择框虽是单选，但多文件拖拽仍会把全部文件数组传给 onFiles。",
  "demo.docsD.upload.when":
    "Upload 用于需要拖拽投放区加文件选择触发器的本地文件选择（图片、PDF、附件），交由宿主上传或处理。它渲染一个 Button variant='bare' 虚线投放区按钮和一个隐藏的原生 <input type='file' className='sr-only'>，通过 onFiles 回调 File[]——Upload 自身从不执行网络上传，也不保存文件列表状态。带预览的图片磁贴选择请改用 ImageSelect。",
} satisfies Partial<Record<StringKey, string>>;
