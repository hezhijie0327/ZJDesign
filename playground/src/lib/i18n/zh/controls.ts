import type { StringKey } from "../en.ts";

// Domain wordbook module: controls. Composed in zh.ts — do not edit generated counts by hand; add keys here.
export const zhControls = {
  "button.primary": "主要",
  "button.outline": "描边",
  "button.ghost": "幽灵",
  "button.danger": "危险",
  "button.disabled": "禁用",
  "control.mode": "模式",
  "control.quick": "快速",
  "control.pro": "专业",
  "control.device": "设备",
  "device.macbook": "MacBook Pro",
  "device.display": "Studio 显示器",
  "control.volume": "音量",
  "label.keybinds": "快捷键",
  "label.copy": "复制",
  // paper
  "demo.actions.button": "全部六种按钮变体、尺寸、禁用态与图标选择——点击实时舞台按钮统计点击次数，代码与属性保持一致。",
  "demo.actions.buttonSectionContent": "内容",
  "demo.actions.buttonSectionStyle": "变体与状态",
  "demo.actions.buttonTextLabel": "按钮文字",
  "demo.actions.buttonIconLabel": "图标",
  "demo.actions.buttonIconNone": "无图标",
  "demo.actions.buttonIconSave": "保存",
  "demo.actions.buttonIconCamera": "相机",
  "demo.actions.buttonVariantLabel": "变体",
  "demo.actions.buttonVariantHint": "bare 仅保留语义按钮与禁用行为；field 使用输入框触发器外壳。",
  "demo.actions.buttonSizeLabel": "尺寸",
  "demo.actions.buttonClickReadout": "点击次数：{count} · 最近按钮文字：{label}",
  "demo.actions.buttonNeverClicked": "尚未点击",
  "demo.actions.buttonGalleryTitle": "变体与禁用态矩阵",
  "demo.actions.iconButton":
    "全部四种图标按钮变体、尺寸、形状、状态点与激活/禁用态——primary 琥珀缎面与 glass 玻璃边缘随细指针视角响应，代码与舞台属性一致。",
  "demo.actions.iconButtonLabelLabel": "无障碍标签",
  "demo.actions.iconButtonShapeLabel": "形状",
  "demo.actions.iconButtonActiveLabel": "激活",
  "demo.actions.iconButtonDotLabel": "状态点",
  "demo.actions.iconButtonNone": "无",
  "demo.actions.iconButtonLabelRequired": "IconButton 需要非空的无障碍标签。",
  "demo.actions.iconButtonClickReadout": "点击次数：{count}",
  "demo.actions.iconButtonGalleryTitle": "变体 × 状态矩阵",
  "demo.actions.segmented": "琥珀缎面选中胶囊、非过冲颜色过渡与原地切换的 APG 单选选项——窄屏换行而不做跨行飞行指示器。",
  "demo.actions.switch":
    "凸起旋钮配琥珀缎面开启轨或凹陷关闭轨——启用态细指针悬停只缩放旋钮；触摸、禁用与减少动态保持静态。",
  "demo.actions.slider": "原生 1:1 滑杆，令牌键帽厚度与描边/阴影悬停及聚焦反馈——禁用态仍保持旋钮与轨道清晰可读。",
  "demo.actions.switchOffLabel": "关闭态开关",
  "demo.actions.switchOnLabel": "开启态开关",
  "demo.actions.switchMatrixLabel": "状态矩阵",
  "demo.actions.segmentedOptionsLabel": "选项组",
  "demo.actions.segmentedGalleryTitle": "尺寸、换行与禁用态矩阵",
  "demo.actions.sliderRangeLabel": "范围",
  "demo.actions.sliderStepLabel": "步长",
  "demo.actions.sliderDisplayLabel": "数值读数",
  "demo.actions.sliderGalleryTitle": "端点、步长、禁用与 RTL",
  "demo.actions.dropdown":
    "下拉选择：boxed/field 共享凹陷 field-optics 外壳与有意的站外交互关闭行为（内部滚动不关闭，平滑滚动跟随锚点重定位）。",
  "demo.actions.dropdownBoxedLabel": "boxed 触发器（默认）",
  "demo.actions.dropdownVariantsLabel": "变体：boxed、field、chip、bare",
  "demo.actions.dropdownLongListLabel": "可滚动长列表（24 项）",
  "demo.actions.dropdownItemLabel": "选项",
  "demo.actions.searchBox": "带建议行的搜索输入框；提交弹 toast。",
  "demo.actions.kbd": "被动哑光键帽：带边缘厚度的独立键帽与等宽徽章内的 bare 键名——无按压动效。",
  "demo.actions.kbdStandalone": "独立被动键帽",
  "demo.actions.kbdCombos": "等宽组合徽章内的 bare 键名",
  "demo.actions.copyButton": "带反馈的复制——默认与 pill 两种变体。",
  "demo.virtualInput.keycap": "键帽原子，含按住（data-pressed）态。",
  "demo.virtualInput.layouts":
    "真实 VirtualKeyboard 布局展示：桌面 full / compact / numpad 与内联移动端布局，与组件实际渲染一致。",
  "demo.virtualInput.modifierLatch": "修饰键闩锁：5 秒自动释放与报告读数。",
  "demo.virtualInput.variant": "布局",
  "demo.virtualInput.keyboard":
    "可拖拽 HID 键帽板的三种变体：全键盘 / 紧凑（无小键盘）/ 数字键盘，报文以十六进制实时回显。",
  "demo.virtualInput.touchpad": "笔记本式手势触控面：拖动移指针、点按左键、双指滚动、长按右键。",
  // ── demo 内部文案（标注、按钮、说明；wire fixture 保持英文）──
  // actions
  "demo.actions.camera": "相机",
  "demo.actions.settings": "设置",
  "demo.actions.searchLabel": "搜索",
  "demo.actions.switchLabel": "演示开关",
  "demo.actions.switchOff": "演示关",
  "demo.actions.switchOn": "演示开",
  "demo.actions.stateDisabled": "禁用态",
  "demo.actions.searchedToast": "已搜索：{q}",
  // ai
  "demo.forms.pickerOpen": "面板展开(受控 open)",
  "demo.actions.searchPanel": "panel 变体（过滤输入）",
  "demo.virtualInput.variantFull": "完整",
  "demo.virtualInput.variantCompact": "紧凑",
  "demo.virtualInput.variantNumpad": "数字键盘",
  "demo.virtualInput.mobilePreview": "移动端预览",
  "demo.virtualInput.capsOn": "大写锁定开",
  "demo.virtualInput.macLegends": "Mac 键刻",
  "demo.virtualInput.targetOs": "目标系统布局",
  "demo.virtualInput.boardState": "板状态",
  "demo.virtualInput.rowsLabel": "桌面布局（真实 VirtualKeyboard）",
  "demo.virtualInput.stateRow": "状态",
  "demo.virtualInput.keycapNote": "按住键帽看按住态皮肤（data-pressed 驱动）；开关切换大小写与平台键刻。",
  "demo.virtualInput.latchNote": "点按修饰键闩住它；下一个字母发送修饰键+按键并全部释放。未完成的闩锁 5 秒后自动释放。",
  // brand
  "demo.forms.wbGroupContent": "内容",
  "demo.forms.wbGroupOptions": "选项",
  "demo.forms.wbValue": "值",
  "demo.forms.wbChecked": "选中",
  "demo.forms.wbPlaceholder": "占位提示",
  "demo.forms.wbReadOnly": "只读",
  "demo.forms.wbPrefix": "前缀插槽",
  "demo.forms.wbSuffix": "后缀插槽",
  "demo.forms.wbType": "输入类型",
  "demo.forms.wbAriaLabel": "无障碍标签",
  "demo.forms.wbRows": "行数",
  "demo.forms.wbLabelText": "标签文本",
  "demo.forms.wbLabel": "标签",
  "demo.forms.wbGroupLabel": "组标签",
  "demo.forms.wbIndeterminate": "半选态",
  "demo.forms.wbVertical": "纵向排列",
  "demo.forms.wbName": "字段名称",
  "demo.forms.wbMultiple": "多选模式",
  "demo.forms.wbSelection": "已选值",
  "demo.forms.wbOptionSet": "选项集",
  "demo.forms.wbOptLanguages": "编程语言",
  "demo.forms.wbOptFrameworks": "前端框架",
  "demo.forms.wbOptLong": "长列表（可滚动）",
  "demo.forms.wbInputPresetBasic": "基础邮箱",
  "demo.forms.wbInputPresetSlots": "前后插槽",
  "demo.forms.wbInputPresetInvalidRo": "错误只读",
  "demo.forms.wbInputPresetDisabled": "禁用状态",
  "demo.forms.wbTextareaPresetDefault": "默认多行",
  "demo.forms.wbTextareaPresetTall": "多行增高",
  "demo.forms.wbSelectPresetLanguage": "语言选择",
  "demo.forms.wbSelectPresetFramework": "框架选项",
  "demo.forms.wbSelectPresetScroll": "长列表滚动",
  "demo.forms.wbSelectPresetDisabledInvalid": "禁用且错误",
  "demo.forms.wbPresetChecked": "已选中态",
  "demo.forms.wbPresetUnchecked": "未选中态",
  "demo.forms.wbPresetIndeterminate": "半选状态",
  "demo.forms.wbPresetDisabledChecked": "禁用且选中",
  "demo.forms.wbRadioPresetRow": "横向单选组",
  "demo.forms.wbRadioPresetColumn": "纵向单选组",
  "demo.forms.wbRadioPresetDisabled": "禁用全部选项",
  "demo.forms.wbTogglePresetMultiBold": "多选：加粗",
  "demo.forms.wbTogglePresetMultiPair": "多选：两项激活",
  "demo.forms.wbTogglePresetSingleItalic": "单选：斜体",
  "demo.forms.wbGalleryStateMatrix": "状态矩阵",
  "demo.forms.wbGalleryRadio": "布局与状态矩阵",
  "demo.forms.wbGalleryToggle": "单选与多选状态",
  "demo.forms.checkboxDesc": "墨线方框复选框：受控选中、半选与禁用状态，舞台点击实时同步参数与代码。",
  "demo.forms.radioDesc": "RadioGroup 与 Radio：受控值、纵向布局、共享 name 与禁用选项，参数双向同步。",
  "demo.forms.inputDesc": "INPUT 片段输入框：类型、前后插槽、占位与禁用/只读/错误态，舞台与参数双向同步。",
  "demo.forms.textareaDesc": "多行 INPUT 外壳：行数、占位、只读/禁用/错误态实时联动，代码片段可直接运行。",
  "demo.forms.selectDesc": "表单层 Dropdown 选择器：选项集、占位、标签与禁用/错误态，菜单选择同步参数与代码。",
  "demo.forms.comboboxDesc": "输入过滤选项;允许自由文本时失焦即提交。",
  "demo.forms.rangeSelect": "选日期范围(点两下)",
  "demo.forms.weekSelect": "选一整周(点 W## 列)",
  "demo.forms.datePickerDesc": "月历弹层,周日起始,范围扫掠,点周号选整周。",
  "demo.forms.colorSwatchesDesc": "印泥色板行,选中带金环。",
  "demo.forms.colorPickerDesc": "色板圆点 + hex 字段,随主题色阶。",
  "demo.forms.toggleGroupDesc": "选择芯片条：单选（one-of）与多选模式、组标签与舞台实时切换值。",
  "demo.forms.rateDesc": "荧光笔金星;悬停预览,含只读形态。",
  "demo.forms.uploadDesc": "虚线拖放盘,拖入时点亮(accent-soft)。",
  "demo.forms.fieldDesc": "标签 + 控件 + 提示/错误——表单行家具。",
  "demo.forms.agree": "我同意纸质条款",
  "demo.forms.default": "默认选中",
  "demo.forms.disabled": "禁用",
  "demo.forms.checkedOn": "已选中——金色填充开着",
  "demo.forms.checkedOff": "未选中",
  "demo.forms.planFree": "免费版",
  "demo.forms.planPro": "专业版",
  "demo.forms.planEnt": "企业版(联系我们)",
  "demo.forms.inputPh": "you@example.com",
  "demo.forms.withSlots": "带插槽",
  "demo.forms.textareaPh": "在纸上书写……",
  "demo.forms.comboboxPh": "选一个框架……",
  "demo.forms.rateReadOnly": "只读",
  "demo.forms.uploadHint": "拖放文件,或点击选择",
  "demo.forms.fieldName": "姓名",
  "demo.forms.fieldEmail": "邮箱",
  "demo.forms.fieldHint": "我们不会外传。",
  "demo.forms.fieldError": "这看起来不像一个邮箱。",
  "demo.forms.state": "状态",
  "demo.forms.stateInvalid": "错误态",
  "demo.navigation.breadcrumbDesc": "mono 元信息路径;最后一节是当前页。",
  "demo.navigation.paginationDesc": "折叠页码加省略号;当前页金色。",
  "demo.navigation.stepsDesc": "编号路标;完成金色对勾,当前墨色圆环。",
  "demo.navigation.anchorDesc": "滚动监听跳转列表;阅读头佩戴标记。",
  "demo.navigation.sideNavDesc": "纵向分区栏(图标 + 标签行)。",
  "demo.navigation.treeDesc": "缩进文件树;分支折叠,叶子触发 onSelect。",
  "demo.navigation.contextMenuDesc": "指针处的右键纸质菜单。",
  "demo.navigation.hotkeyDesc": "Kbd 组合行的快捷键提示。",
  "demo.navigation.hotkeyInputDesc": "点击录制下一个按键组合。",
  "demo.nav.home": "首页",
  "demo.nav.blogs": "博客",
  "demo.nav.current": "本文",
  "demo.nav.paginationShort": "短区间",
  "demo.nav.step1": "提问",
  "demo.nav.step2": "调研",
  "demo.nav.step3": "撰写",
  "demo.nav.step1Desc": "用户框定问题。",
  "demo.nav.step2Desc": "引擎收集来源。",
  "demo.nav.step3Desc": "写手组织答案。",
  "demo.nav.stepAdvance": "推进一步 →",
  "demo.nav.anchorA": "第一节",
  "demo.nav.anchorB": "第二节",
  "demo.nav.sideLibrary": "资料库",
  "demo.nav.sideProfile": "个人",
  "demo.nav.sideSettings": "设置",
  "demo.nav.treeLib": "lib/",
  "demo.nav.ctxOpen": "打开",
  "demo.nav.ctxRename": "重命名",
  "demo.nav.ctxDelete": "删除",
  "demo.nav.ctxHint": "在这个盘上右键",
  "demo.nav.hotkeyPalette": "面板",
  "demo.nav.hotkeySearch": "命令搜索",
  "demo.forms.timePickerDesc": "24 小时制时/分列选择弹层，支持 minuteStep 步长。",
  "demo.actions.actionDock": "图标在上、标签在下的等宽动作坞：区分 aria-pressed 开关与 aria-expanded 展开项。",
  "demo.virtualInput.floatingTouchpadDesc": "可拖拽玻璃触控板窗：useExitPresence 退场、Esc 关闭与事件流。",
  "demo.virtualInput.floatingClose": "关闭触控板",
  "demo.virtualInput.floatingControlsLabel": "窗口控制 — 带退场动画的悬浮玻璃层",
  "demo.virtualInput.floatingCursorLabel": "模拟光标",
  "demo.virtualInput.floatingEscLabel": "Esc 键关闭",
  "demo.virtualInput.floatingHide": "关闭悬浮触控板",
  "demo.virtualInput.floatingHint":
    "悬浮窗以 fixed 固定在视口上。拖拽标题栏握把移动窗口；按 Esc（开启时）或点击 X 关闭并播放 glass-out 退场动画。下方事件直接来自 onMouse 回调。",
  "demo.virtualInput.floatingLogEmpty":
    "暂无事件 — 打开触控板后，在触控面上拖动以移动光标、轻点触发左键、长按触发右键，或将鼠标悬停在触控面上滚动滚轮。",
  "demo.virtualInput.floatingLogLabel": "TouchpadEvent 事件流（最新 12 条）",
  "demo.virtualInput.floatingNaturalLabel": "自然滚动方向",
  "demo.virtualInput.floatingReset": "重置位置 (120, 120)",
  "demo.virtualInput.floatingShow": "打开悬浮触控板",
  "demo.virtualInput.floatingTitle": "悬浮触控板",
  "demo.forms.timeCapControlled": "受控 value + onValueChange · minuteStep={15}",
  "demo.forms.timeCapStep": "空值 + minuteStep={15} · 触发框显示 label",
  "demo.forms.timeCapDefault": "非受控 defaultValue='14:45'",
  "demo.forms.timeCapDisabled": "禁用态并预设 defaultValue",
  "demo.forms.timeLabelControlled": "会议时间",
  "demo.forms.timeLabelStep": "开始时间 · 15 分钟步长",
  "demo.forms.timeLabelDefault": "签到时间",
  "demo.forms.timeLabelDisabled": "已锁定时段",
  "demo.forms.timeResetLabel": "重置为 09:30",
  "demo.forms.timeLabelUsageLabel": "label 属性约定",
  "demo.forms.timeLabelNote":
    "label 为必填项：它同时充当触发按钮的 aria-label 与弹出面板的无障碍名称；当值为空字符串时，按钮正文直接显示 label 文本——可查看空值的 minuteStep={15} 示例。",
  "demo.actions.dockToggleLabel": "状态开关（省略 expanded）",
  "demo.actions.dockToggleGroup": "视图开关坞",
  "demo.actions.dockGrid": "网格",
  "demo.actions.dockList": "列表",
  "demo.actions.dockBell": "静音提醒",
  "demo.actions.dockToggleNote":
    "省略 expanded 时，ActionDock 依据 activeKey 设置 aria-pressed，且不设置 aria-expanded。点击当前已激活项可切换回 null（全部关闭）。",
  "demo.actions.dockDisclosureLabel": "面板展开开关（expanded: boolean）",
  "demo.actions.dockDisclosureGroup": "设置面板坞",
  "demo.actions.dockAppearance": "外观",
  "demo.actions.dockNotifications": "通知",
  "demo.actions.dockShortcuts": "快捷键",
  "demo.actions.dockPreviewEyebrow": "实时预览面板",
  "demo.actions.dockDensity": "界面密度",
  "demo.actions.dockComfortable": "宽松",
  "demo.actions.dockCompact": "紧凑",
  "demo.actions.dockGrain": "纸张肌理",
  "demo.actions.dockNotifyMention": "提及提醒",
  "demo.actions.dockNotifyDigest": "每日摘要",
  "demo.actions.dockShortcutPalette": "打开命令面板",
  "demo.actions.dockShortcutClose": "关闭面板",
  "demo.actions.dockDisclosureNote":
    "为所有项传入 expanded 布尔值后，整组按钮使用 aria-expanded 而非 aria-pressed。点击某项在下方 Collapse 中展开对应面板；再次点击或点击 PanelHeader 关闭按钮即收起。",
  "demo.actions.dockMonitorLabel": "嵌入 MonitorFrame dock 插槽",
  "demo.actions.monitorCursor": "选择",
  "demo.actions.monitorPan": "平移",
  "demo.actions.monitorZoom": "缩放",
  "demo.actions.monitorAnnotate": "标注",
  "demo.actions.monitorDockLabel": "画布工具坞",
  "demo.actions.monitorLive": "实时画面",
  "demo.actions.monitorAlt": "监视器预览画面",
  "demo.actions.iconButtonDocWhen":
    "当空间紧凑且一个通用图形足以表达含义时（工具栏、面板头部、媒体控制、悬浮查看器）使用 IconButton。需要文字解释的动作优先用带可见文本的 Button；无论如何 label 都必填。",
  "demo.actions.iconButtonDocVarGhost":
    "纸张/表面上的默认安静外观：透明圆片，hover 呈 hover:bg-surface-2 底色，无玻璃模糊、无指针追光；同时支持圆形与圆角方形。",
  "demo.actions.iconButtonDocVarPrimary":
    '一组操作中的唯一主行动（发送、提交、播放）：实心琥珀油墨章圆片，始终保持圆形、忽略 shape="square"；金色底面本身已强调，不再叠加 active 底色。',
  "demo.actions.iconButtonDocVarGlass":
    "悬浮在媒体与监看画面之上的控件（查看器、镜像、灯箱）：光学玻璃圆片，带静态玻璃光学层与边缘/反射光泽；支持圆形与圆角方形。",
  "demo.actions.iconButtonDocVarBare":
    "供宿主通过 className 提供布局与皮肤的极简语义图标按钮（菜单行、自定义工具条）：始终 rounded-full，不应用方形几何。",
  "demo.actions.iconButtonDocPropLabel":
    '写入 aria-label 与默认 title（悬停提示）的必填无障碍名称。用简洁动作动词（"Save draft"、"Copy link"）；图标子元素加 aria-hidden，让 label 成为名称。后展开的同名原生 title/aria-label 可覆盖。',
  "demo.actions.iconButtonDocPropVariant":
    "四种 ICON_BTN 家族的材质角色：ghost（默认表面外观）、primary（实心琥珀油墨章）、glass（光学浮窗玻璃）、bare（极简语义根节点）。",
  "demo.actions.iconButtonDocPropSize":
    "md = 36px（size-9）常规控件档，sm = 28px（size-7）行内紧凑档，xs = 24px（size-6）内联档；各变体外盒尺寸一致（36/28/24px）。",
  "demo.actions.iconButtonDocPropShape":
    '方形（rounded-field）只对 ghost（ICON_BTN_SQUARE）和 glass 生效；primary（ICON_BTN_PRIMARY）与 bare 即使传入 shape="square" 也保持 rounded-full 圆形。',
  "demo.actions.iconButtonDocPropActive":
    "开关状态：显式 true 与显式 false 都会输出 aria-pressed；undefined 则不输出 aria-pressed（一次性动作）。非 primary 变体在 true 时加 bg-accent-soft 底色。工作台模型默认 active 为 false（代码中显示 active={false}），不同于组件默认的 undefined。",
  "demo.actions.iconButtonDocPropExpanded":
    "为气泡、菜单、抽屉触发器透传 aria-expanded。只要 expanded 有定义（true 或 false）就会抑制 aria-pressed，避免弹层触发器同时播报开关按钮状态。",
  "demo.actions.iconButtonDocPropDot":
    '右上角装饰状态点：accent（bg-accent-strong，工作中/未读）、ok（bg-ok，完成）或 danger（bg-danger，注意），带表面色描边环。以 aria-hidden="true" 与 pointer-events-none 渲染——状态文字仍须写进 label。',
  "demo.actions.iconButtonDocPropDotPulse":
    "给状态点加 animate-pulse 表示后台任务进行中。dot 未设置时无任何效果，因为脉冲类只挂在 dot 分支内部。",
  "demo.actions.iconButtonDocPropDisabled":
    '原生 disabled 属性：阻止交互并通过各变体禁用样式降低不透明度（pointer-events-none）；同时停止追光（aria-disabled="true" 也会停止追光但不走原生禁用）。',
  "demo.actions.iconButtonDocInheritNative":
    "继承 ButtonHTMLAttributes<HTMLButtonElement> 并把 ref 转发到底层 <button>。其余原生属性（onClick、aria-*、data-*、form、onPointerUp…）通过 {...props} 在内部默认值之后透传。",
  "demo.actions.iconButtonDocInheritType":
    'type 默认 "button" 而非浏览器默认的 "submit"，表单内使用不会误提交；需要提交表单时显式传 type="submit"。',
  "demo.actions.iconButtonDocInheritChildrenClass":
    "children 为图标节点（ReactNode，通常是 size-4 且带 aria-hidden 的 lucide 图标）。className 经 cn() 合并在变体/尺寸/形状类之后，冲突的 Tailwind 工具类可正确覆盖。",
  "demo.actions.iconButtonDocInheritPointer":
    "宿主的 onPointerMove / onPointerLeave 回调与内部追光处理函数组合执行而非被覆盖——光学观察器与业务回调都会触发。",
  "demo.actions.iconButtonDocBehLabelTitle":
    "一个 label 同时写入 aria-label 和 title，让读屏软件获得稳定名称、鼠标用户获得原生悬停提示，来源同一字符串。",
  "demo.actions.iconButtonDocBehToggleTrigger":
    "三种语义要分清：普通动作（省略 active 与 expanded -> 不输出对应 ARIA）、开关（active 传 true/false -> aria-pressed）、弹层触发器（expanded 传 true/false -> 输出 aria-expanded，且即使同时传了 active 也抑制 aria-pressed）。",
  "demo.actions.iconButtonDocBehActiveTint":
    '激活底色（bg-accent-soft text-accent）在 variant="primary" 上跳过（本身已是琥珀金）。shape="square" 在 primary 与 bare 上被忽略，方形外观请在 ghost/glass 上验证。',
  "demo.actions.iconButtonDocBehDecorativeDot":
    'dot 与 dotPulse 纯视觉呈现（aria-hidden="true"），切勿把状态点当作状态的唯一表达——在 label 中写明未读数或任务状态（例如 "Inbox (2 unread)"）。',
  "demo.actions.iconButtonDocBehFocusableDisabled":
    '若触发器需要保持键盘可聚焦以说明不可用原因，可用 aria-disabled="true" 配合 onClick 守卫代替原生 disabled；追光对两者都会关闭。',
  "demo.actions.iconButtonDocMatSummary":
    "纸张与表面承载阅读界面控件，实心琥珀油墨章承载唯一主行动，光学玻璃只用于媒体上方的浮窗控件——静态阅读文本与对话框内不用玻璃。",
  "demo.actions.iconButtonDocMatGhostNote":
    'ghost 组合 ICON_BTN（rounded-full）或 ICON_BTN_SQUARE（cn(ICON_BTN, "rounded-field")）：表面悬停底色，不带 backdrop 模糊。',
  "demo.actions.iconButtonDocMatPrimaryNote":
    "ICON_BTN_PRIMARY 叠加实心 bg-accent-strong、text-accent-contrast 与 ink-stamp 静态缎面条层变量（--ink-stamp-layers）。精细指针悬停时，窄条 --light-specular 随 --view-x/--view-y 按 --specular-k 与 --sheen-alpha 缩放移动，绝不形成黄色雾团。",
  "demo.actions.iconButtonDocMatGlassNote":
    'GLASS_ICON_BTN 基于 glass-optics 光学变量（经 cn 的 optical-paint 组合进 glass-disc-sheen）加 backdrop-blur-glass 与 shadow-glass：glass-disc-sheen 在 data-sheen="active" 边缘光环与微弱反射之下绘制 var(--glass-optical-layers)，图标上方绝无暖色晕染。',
  "demo.actions.iconButtonDocMatObserverNote":
    "usePointerSheen 仅为启用态的 primary 与 glass 圆片在精细指针下驱动 rAF 弹簧偏移，静止即停止。ghost 与 bare 直接透传宿主指针事件，不做追踪。",
  "demo.actions.iconButtonDocMatReducedNote":
    'prefers-reduced-motion 或 <html data-motion="off"> 将 --sheen-alpha 置 0 并停止追踪，同时保留静态光学层（--glass-optical-layers 与 --ink-stamp-layers）。打印规则清除追光背景图。',
  "demo.actions.iconButtonDocMatFragmentNote":
    "所有外观均来自 src/styles/fragments.ts 中的常量并通过 cn() 组合——只用设计令牌与光学工具类，绝不写死颜色字面量。",
  "demo.actions.iconButtonDocRelButton": "空间允许展示文字标签或图标加文字时使用；共享 Button 的六种外观。",
  "demo.actions.iconButtonDocRelDropdown":
    "需要带选项列表的值/菜单选择时使用——Dropdown 自带 field、chip、boxed 或 bare 触发器与列表连线，无需手工接线 IconButton。",
  "demo.actions.iconButtonDocRelTooltip":
    "当 label 产生的原生 title 过于简短、需要更丰富悬停说明时使用；避免在重型浮层里重复同一句 label。",
  "demo.actions.iconButtonDocRelSegmented":
    "用于 2–5 个互斥模式的紧凑选择——清晰的文字/胶囊选项往往比含义隐晦的图标开关更好。",
  "demo.actions.iconButtonDocRelCopyButton":
    "需要开箱即用的剪贴板写入、已复制反馈与无障碍复制标签时，用它替代手写点击逻辑的复制 IconButton。",
  "demo.actions.iconButtonDocExampleMaterialsTitle": "材质角色",
  "demo.actions.iconButtonDocExampleMaterialsWhy":
    "普通工具栏用安静的 ghost，发送主行动用一个实心琥珀 primary，悬浮在预览画面上时才用 glass——同一层级绝不并排放三个互相争抢的材质章。",
  "demo.actions.iconButtonDocExampleToggleTitle": "开关与弹层触发器",
  "demo.actions.iconButtonDocExampleToggleWhy":
    "开关按钮保持 label 稳定，用 aria-pressed 表达开关状态；弹层触发器传 expanded、播报 aria-expanded——此处即使同时传了 active，expanded 也会抑制 aria-pressed。",
  "demo.actions.iconButtonDocExampleDotTitle": "状态点与脉冲",
  "demo.actions.iconButtonDocExampleDotWhy":
    "accent、ok、danger 状态点分别标记未读、完成与注意状态。状态点本身 aria-hidden，因此数量与运行状态写进 label 文本；dotPulse 只脉冲活跃任务的状态点。",
  "demo.actions.iconButtonDocExampleToolbarTitle": "尺寸与形状工具栏",
  "demo.actions.iconButtonDocExampleToolbarWhy":
    '紧凑的 sm/xs 方形外框让 ghost 与 glass 在密集工具条里整齐对齐。primary 确认圆片同样传了 shape="square"，用实例说明它的契约：primary 几何始终为圆形。',
  "demo.actions.buttonDocWhen":
    "当用户需要触发一个动作（提交、确认、打开视图或执行命令）时使用 Button。主强调变体要克制使用（一组操作中只放一个 primary），当空间只容得下一个熟悉图标时改用 IconButton。",
  "demo.actions.buttonDocVarPrimary":
    "一组操作中的主行动：实心琥珀油墨章胶囊，带缎面脊线，也是 Button 中唯一有指针追光的变体。每组操作至多一个。",
  "demo.actions.buttonDocVarOutline":
    "次级默认动作：不透明纸张 bg-surface 胶囊配细发丝边框，悬停呈 bg-surface-2 底色。是对话框与工具栏的安全默认（也是 Button 默认变体）。",
  "demo.actions.buttonDocVarGhost":
    "密集行、卡片或次要底栏中的三级动作：静态无底色无边框，悬停点亮 surface-2 胶囊底色并将文字提至 text-ink。",
  "demo.actions.buttonDocVarDanger":
    "破坏性不可逆操作（删除、吊销、清空）：danger-soft 底、danger 边框与文字。让它与主行动琥珀金章明确区分，避免误点。",
  "demo.actions.buttonDocVarField":
    "选择类控件的触发器外观（Select、日期、时间、颜色选择器）：圆角方形 rounded-field 的 INPUT 外壳，带 field-optics 内凹纸面与输入框聚焦环——既不是文本输入框，也不是胶囊章。",
  "demo.actions.buttonDocVarBare":
    "仅保留语义按钮根节点与禁用行为：用于菜单行、列表项或自带 className 布局皮肤的宿主。默认没有尺寸、圆角、机械动效或背景。",
  "demo.actions.buttonDocPropVariant":
    "六种家族中的材质/动作章。primary、outline、ghost、danger 是 rounded-full 胶囊章；field 是 rounded-field 输入框触发器外壳；bare 不套任何章片段。",
  "demo.actions.buttonDocPropSize":
    "md（默认）为 h-10 配 px-5 章内边距，非 field 变体上 sm = h-9 px-4 text-control、xs = h-8 px-3 text-control。field 上 sm/xs 只改高度为 h-9/h-8。在 bare 上尺寸不影响几何。",
  "demo.actions.buttonDocInheritNative":
    "继承 ButtonHTMLAttributes<HTMLButtonElement> 并将 ref 转发到底层 <button>。原生 disabled（默认 undefined 即可用）、onClick、aria-*、data-*、form、name 等在内部属性之后透传。",
  "demo.actions.buttonDocInheritType":
    'type 默认 "button" 而非浏览器默认的 "submit"，避免按钮误提交表单。需要提交表单时显式传入 type="submit"。',
  "demo.actions.buttonDocInheritChildren":
    'children 放文字标签和可选图标（常见图标为 size-4 且 aria-hidden="true"）。章与 field 变体自带 inline-flex 与 gap-2；bare 只是普通按钮根节点，不带 flex 或 gap 类。',
  "demo.actions.buttonDocInheritClass":
    "className 通过 cn() 合并在变体与尺寸类之后，Tailwind 冲突可干净覆盖。在 bare 上，className 是附加布局、圆角与片段皮肤（如 MENU_ROW 或 CHIP_OUTLINE）的主要途径。",
  "demo.actions.buttonDocBehBare":
    'bare 只渲染 cn("disabled:pointer-events-none disabled:opacity-50", className)：没有 inline-flex、px/py、圆角、PRESS 缩放、悬停底色或指针追光。看似无样式正是它的契约而非缺陷。',
  "demo.actions.buttonDocBehField":
    "field 组合 INPUT + INPUT_FOCUS_WITHIN + inline-flex justify-between：它是用来打开菜单、日期网格、时间面板或颜色浮层的按钮触发器，不承载可编辑文本（没有 value/onChange 文本语义）。",
  "demo.actions.buttonDocBehSheen":
    '只有启用态的 variant="primary" 运行 usePointerSheen（tracksSheen = variant === "primary" && !disabled && ariaDisabled !== true && ariaDisabled !== "true"，同时排除布尔值 aria-disabled={true} 和字符串形式 aria-disabled="true"）。outline、ghost、danger、field、bare 绝不追踪指针移动——宿主指针回调直接透传，不排 rAF。',
  "demo.actions.buttonDocBehDisabled":
    '原生 disabled 设置 disabled 属性、pointer-events-none 和 opacity-50，并在开启禁用或切离 primary 时通过 useEffect 立即终止进行中的追光会话。而 aria-disabled="true" 只停追光、保留可聚焦性，若不加守卫 onClick 仍会触发，需宿主自行判断。',
  "demo.actions.buttonDocBehSizeField":
    "同一按钮行内保持统一尺寸档位，并注意 field 只随尺寸改高度（保留 INPUT 的 px-3 横向内边距，不套 sm/xs 章的 px-4/px-3 规则）。",
  "demo.actions.buttonDocMatSummary":
    "动作层级来自纸张章、唯一琥珀油墨章、内凹 field 外壳或完全无外壳——绝不叠放两个 primary，也不给低优先级动作套主行动重量。",
  "demo.actions.buttonDocMatPrimaryNote":
    "BTN_PRIMARY 在实心 bg-accent-strong 与 text-accent-contrast 上叠加 ink-stamp 静态缎面脊层（--ink-stamp-layers）。精细指针悬停时，观察器 --view-x/--view-y 推动窄条 --light-specular 按 --specular-k 与 --sheen-alpha 缩放移动；悬停同时 -translate-y-px 微抬并加深 shadow-pop。",
  "demo.actions.buttonDocMatOutlineNote":
    "BTN_OUTLINE 使用不透明 bg-surface 纸面、border-line 细发丝边框与悬停 bg-surface-2——在棉纸卡片上像一枚纸质按键，无追光、无模糊。",
  "demo.actions.buttonDocMatGhostNote":
    "BTN_GHOST 静态无边框无底色（text-ink-2），只在悬停时铺一层 bg-surface-2 底色并将文字提至 text-ink。",
  "demo.actions.buttonDocMatDangerNote":
    "BTN_DANGER 组合 bg-danger-soft、border-danger/50 与 text-danger；悬停边框加深至 danger 并加 shadow-card，按压收至 shadow-pressed——用色调与边框表达警示而非动效噪音。",
  "demo.actions.buttonDocMatFieldNote":
    "field 基于 INPUT（field-optics 光学内凹层）+ INPUT_FOCUS_WITHIN 构建，悬停/聚焦表现与文本 Input、Select 触发器一致。圆角保持 rounded-field 而非 rounded-full，以便自然融入表单行。",
  "demo.actions.buttonDocMatBareNote":
    "bare 省略全部 BTN/INPUT 片段：皮肤、圆角、字体排版与布局完全交给宿主 className 或片段（例如菜单内的 MENU_ROW）。",
  "demo.actions.buttonDocMatMotionNote":
    "press-motion 把色彩过渡与机械过渡分开：颜色（background-color、border-color、color）以 dur-fast ease-standard 快速响应，阴影用 dur-base ease-enter；机械几何（transform、scale、translate）走 dur-base ease-spring，active:dur-press 让按压反馈更干脆。悬停微抬（仅 primary 的 -translate-y-px）与按压缩放（active:scale-[0.975]）都不改变文档流布局。",
  "demo.actions.buttonDocMatFragmentNote":
    "所有章与 field 都由 src/styles/fragments.ts 中的片段经 cn() 组合而来；bare 刻意不消费任何章皮肤片段。",
  "demo.actions.buttonDocRelIconButton":
    "当图标本身足够清晰且空间紧凑时改用 IconButton；注意 IconButton 有四种变体，且 glass 也有追光（Button 只有 primary 追光）。",
  "demo.actions.buttonDocRelSegmented":
    "若需要在若干始终可见的互斥选项中选择，优先用带 radio 语义的 Segmented，而非一排看似开关的 Button。",
  "demo.actions.buttonDocRelDropdown":
    "当按钮用于打开一列选项菜单时，使用 Dropdown（或 field 变体触发器模式），不要拿普通 Button 再手写 absolute 浮层。",
  "demo.actions.buttonDocRelCopyButton":
    "带剪贴板复制与内置已复制图标/标签切换或 toast 反馈的复制动作，直接用 CopyButton 而非自己往 Button 上接线。",
  "demo.actions.buttonDocExRolesTitle": "材质与动作角色",
  "demo.actions.buttonDocExRolesWhy":
    "六种变体同纸并列：一个主行动章、安静的 outline 与 ghost 动作、留给破坏性操作的 danger、用于选项选择的 field 触发器，以及刻意无皮肤的 bare 根节点。",
  "demo.actions.buttonDocExIconTitle": "图标文字组合与禁用态",
  "demo.actions.buttonDocExIconWhy":
    "前置 size-4 且 aria-hidden 的图标强化动作含义而不取代文字标签。原生 disabled 将不透明度降到 opacity-50 并阻止触发，同时保持胶囊几何不变。",
  "demo.actions.buttonDocExSizeTitle": "同一基线上的尺寸档位",
  "demo.actions.buttonDocExSizeWhy":
    "md、sm、xs 将高度从 h-10（40px）降到 h-9（36px）与 h-8（32px）。非 md 档收紧横向内边距并使用 13px text-control 字号；bare 则完全忽略这些几何类。",
  "demo.actions.buttonDocExMotionTitle": "按压与悬停反馈",
  "demo.actions.buttonDocExMotionWhy":
    "primary 悬停微抬并加深 shadow-pop 与缎面追光，按压时回到 active:translate-y-0 并叠加 scale-[0.975]。outline（与 ghost、danger 一样）不做悬停抬升和追光，但共享 PRESS 的 active:scale-[0.975] 按压缩放；field 则没有 PRESS 缩放——只依靠 INPUT 的颜色、边框与聚焦环过渡（bare 同样不内置 PRESS）。",
  "demo.actions.switchDocWhen":
    "当开关切换后立即生效的设置（偏好、实时过滤、功能开关）时使用 Switch。如果选项属于显式点击保存/确认后才提交的表单，优先用 Checkbox——或者让 Switch 绑定到受控草稿状态随表单提交。",
  "demo.actions.switchDocConceptChecked":
    "受控布尔值且无默认值：checked 驱动 aria-checked 与旋钮终点（开启 translate-x-5、关闭 translate-x-0），Switch 自身不保存开关内部状态。",
  "demo.actions.switchDocConceptOnChange":
    "回调签名为 (checked: boolean) => void，参数是下一个布尔值（!checked）而不是 DOM ChangeEvent。可直接接 React 状态更新函数，如 onChange={setChecked}。",
  "demo.actions.switchDocConceptLabel":
    "必填的无障碍字符串，同时写入轨道按钮的 aria-label 与 title。旋钮 span 为 aria-hidden，组件没有文字 children 插槽——可见行文字放在 Switch 外部。",
  "demo.actions.switchDocConceptDisabled":
    "原生 disabled 阻止切换（不触发 onChange）并关闭精细指针悬停放大规则，同时保持当前开关面色，透明度为 opacity-70。",
  "demo.actions.switchDocPropChecked":
    '受控开关值：映射到 role="switch" 上的 aria-checked={checked}、旋钮 translate-x-5（开）或 translate-x-0（关），以及轨道面色（开启为琥珀油墨章、关闭为内凹 surface-2）。',
  "demo.actions.switchDocPropOnChange":
    "布尔回调 (checked: boolean) => void，而不是 ChangeEvent 处理函数。类型上替换并省略了原生 onChange，因此写 (e) => e.target.checked 会在 TypeScript 中报错，因为 e 是布尔值。",
  "demo.actions.switchDocPropLabel":
    '在轨道按钮上设置 aria-label 与 title。保持简洁的设置名称（如 "Wi-Fi auto-join"、"Dark mode"）；若行内可见文字放在 Switch 旁边，传入一致文案（或通过原生 aria-labelledby 关联）。',
  "demo.actions.switchDocPropDisabled":
    "继承的原生按钮 disabled 属性（默认 undefined 即可用）。在轨道上加 disabled:cursor-default 和 disabled:opacity-70（经 cn 覆盖 bare 的 opacity-50），阻止点击切换并禁用悬停 1.06 放大。",
  "demo.actions.switchDocInheritNative":
    'SwitchProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange">：原生按钮属性（id、aria-*、data-*、form、name、tabIndex…）透传到内部 <Button variant="bare">。注意 {...rest} 位于内部 onClick 之后，若传原生 onClick 会覆盖内部切换点击逻辑——状态变更请优先使用 onChange。',
  "demo.actions.switchDocInheritRef":
    "SwitchProps 不声明 ref（它继承 ButtonHTMLAttributes 而非 RefAttributes，且 Switch 是普通函数组件而非 forwardRef）：传 <Switch ref={...}> 在 TypeScript 下属于多余属性错误（运行时展开虽会传下去，但类型不支持）。不含 ref 的原生按钮属性（id、aria-*、data-*、disabled、style、className）会经 {...rest} 透传到 Button 再到 <button>；需要 DOM 句柄时应在父级 ref 下查询 [role=switch]，或直接使用 Button。",
  "demo.actions.switchDocInheritStyle":
    '内联 style 默认为 { "--stamp-sheen": "0", ...style }：Switch 先把油墨章追光变量钉在静止 0，保证悬停不让轨道发亮，然后再合入调用者的 style 键。',
  "demo.actions.switchDocInheritClass":
    "className 通过 cn() 最后合到轨道上（在状态类与禁用类之后），宿主可用它调整外部布局而不破坏旋钮状态位移类。",
  "demo.actions.switchDocBehRole":
    '基于 <Button variant="bare" type="button" role="switch" aria-checked={checked}>：辅助技术播报为开/关切换开关（switch），而不是复选框或三态半选控件。',
  "demo.actions.switchDocBehSpace":
    "键盘激活依赖原生 <button> 语义：Tab 聚焦轨道，Space 与 Enter 触发原生按钮 click -> onChange(!checked)。组件不挂自定义 onKeyDown，聚焦时按 Space 不会触发页面滚动。",
  "demo.actions.switchDocBehRtl":
    '位移在 RTL 下是逻辑方向：关为 translate-x-0，开为 translate-x-5 加 rtl:-translate-x-5。LTR 中 20px 旋钮在 44px 轨道与 2px p-0.5 内边距内从左侧 dx≈2px 移到右侧 dx≈22px；dir="rtl" 下关从右侧（dx≈22px）起步，开逻辑向左行至 dx≈2px。',
  "demo.actions.switchDocBehSpringStop":
    "SWITCH_THUMB 位移使用 transition-transform dur-base ease-spring。弹簧在 22px 终点处带极小的受控过冲再稳定——真实浏览器采样实测在 LTR 与 RTL 下都大于 0.1px 且不超过 0.6px——随后精确停在 2px/22px 偏移，不引发布局位移。",
  "demo.actions.switchDocBehStoneThumb":
    "旋钮皮肤使用 bg-switch-thumb 与 shadow-switch-thumb（--switch-thumb 令牌）：浅色主题为象牙白 #fffefb，.dark 与 .black 双暗色主题统一为暖石灰 #857d6e。暗色/OLED 下亮度满足 关轨 < 旋钮 < 琥珀开轨（旋钮与关轨对比度 ≥2.5），并带内嵌顶部高光与接触阴影——抬起旋钮既不呈黑洞也不呈刺眼白盖。轨道颜色用令牌类实现，零 dark: 分叉。",
  "demo.actions.switchDocBehStaticTrack":
    '轨道只承载状态色、绝不追踪指针：开启加 ink-stamp bg-accent-strong shadow-card 并把 --stamp-sheen 钉在 "0"；关闭为 bg-surface-2 shadow-keycap-held ring-1 ring-inset ring-line。不运行 usePointerSheen——启用或禁用的 Switch 都不会排指针追踪 rAF，轨道颜色仅以 transition-colors dur-base 过渡。',
  "demo.actions.switchDocBehScaleOnly":
    '启用态精细指针悬停只放大旋钮本身：@media (hover: hover) and (pointer: fine) 规则给 .switch-knob 设置 CSS scale: 1.06。CSS scale 属性独立于 translate-x-* 位移，因此悬停绝不移动终点位置或抬起轨道。触屏、disabled 和 aria-disabled 状态保持 scale: 1；prefers-reduced-motion 与 <html data-motion="off"> 将 .switch-knob 钉在 scale: 1 !important，同时保留静态材质。',
  "demo.actions.switchDocMatSummary":
    "轨道负责表达开/关状态对比（静态琥珀缎面开轨 vs 内凹按键感关轨），而抬起的旋钮在浅色、暗色与 OLED 下保持一致的分层材质皮肤。",
  "demo.actions.switchDocMatTrackOn":
    "开启轨道组合 bg-accent-strong、ink-stamp 静态缎面层（悬停时 --stamp-sheen 保持 0）与 shadow-card——温润状态色但不发光。",
  "demo.actions.switchDocMatTrackOff":
    "关闭轨道使用内凹 bg-surface-2 配 shadow-keycap-held 接触阴影与 1px 内嵌 ring-line 边框——像嵌进纸面里的按键槽。",
  "demo.actions.switchDocMatKnobNote":
    "旋钮为 20px（size-5）圆片，使用 bg-switch-thumb + shadow-switch-thumb + ring-1 ring-inset ring-line/60；scale 与 translate 共用 transition-transform 弹簧时序。",
  "demo.actions.switchDocMatCarrierNote":
    'Switch 挂载在 <Button variant="bare">（type="button"）上，继承原生按钮聚焦与禁用语义，同时由 SWITCH_TRACK 提供精确的 h-6 w-11 几何。',
  "demo.actions.switchDocMatFragmentNote":
    "轨道与旋钮片段位于 src/styles/fragments.ts；.switch-track 与 .switch-knob 是稳定的样式钩子（供测试与 base.css 悬停 scale 规则使用），不是状态数据属性。",
  "demo.actions.switchDocRelCheckbox": "多选列表或随表单显式提交的选择用 Checkbox，而不是即时生效的偏好切换。",
  "demo.actions.switchDocRelSegmented": "2–5 个有名称的互斥模式（非二元开/关）用 Segmented 单选组比排多个开关更清晰。",
  "demo.actions.switchDocRelSelect": "当可选项超过几个、需要从紧凑触发器中选择时，Select 的列表优于排布一串开关。",
  "demo.actions.switchDocRelButton":
    'Switch 自身基于 Button variant="bare"；执行命令或提交表单的动作请用 Button 而非开关。',
  "demo.actions.switchDocExRowTitle": "带可见文字的设置行",
  "demo.actions.switchDocExRowWhy":
    "Switch 自身没有可见文字子节点：在轨道旁放标题加说明双行文字块，并向 label 传入一致措辞，使行上下文与无障碍名称一致。",
  "demo.actions.switchDocExStatesTitle": "开/关与禁用状态",
  "demo.actions.switchDocExStatesWhy":
    "受控启用开关通过 onChange={setState} 切换；禁用开关保持当前面色与 aria-checked、透明度为 opacity-70，原生 disabled 同时阻止切换和悬停放大。",
  "demo.actions.switchDocExApplyTitle": "即时生效与表单提交",
  "demo.actions.switchDocExApplyWhy":
    "上方开关在 onChange 中立即提交生效；下方开关只更新表单草稿状态，直到提交按钮在 onSubmit 中提交——同一个 Switch 组件，不同的状态边界。",
} satisfies Partial<Record<StringKey, string>>;
