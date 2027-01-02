import type { StringKey } from "../en.ts";

// Domain wordbook module: controls. Composed in zh.ts — do not edit generated counts by hand; add keys here.
export const zhControls = {
  "button.primary": "主要",
  "button.outline": "描边",
  "button.ghost": "幽灵按钮",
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
  "demo.actions.button": "六种按钮变体、三档尺寸，支持禁用态与前导图标；点击舞台按钮可实时统计点击次数。",
  "demo.actions.buttonSectionContent": "内容",
  "demo.actions.buttonSectionStyle": "变体与状态",
  "demo.actions.buttonTextLabel": "按钮文字",
  "demo.actions.buttonIconLabel": "图标",
  "demo.actions.buttonIconNone": "无图标",
  "demo.actions.buttonIconSave": "保存",
  "demo.actions.buttonIconCamera": "相机",
  "demo.actions.buttonVariantLabel": "变体",
  "demo.actions.buttonVariantHint": "bare 仅保留原生按钮语义与禁用样式；field 使用内凹的输入框触发器外壳。",
  "demo.actions.buttonSizeLabel": "尺寸",
  "demo.actions.buttonClickReadout": "点击 {count} 次 · 最近点击：{label}",
  "demo.actions.buttonNeverClicked": "尚未点击",
  "demo.actions.buttonGalleryTitle": "变体与禁用态矩阵",
  "demo.actions.iconButton": "四种图标按钮变体，支持尺寸、形状、激活态与状态点配置，primary 与 glass 带指针追光。",
  "demo.actions.iconButtonLabelLabel": "无障碍标签",
  "demo.actions.iconButtonShapeLabel": "形状",
  "demo.actions.iconButtonActiveLabel": "激活",
  "demo.actions.iconButtonDotLabel": "状态点",
  "demo.actions.iconButtonNone": "无",
  "demo.actions.iconButtonLabelRequired": "IconButton 需要非空的无障碍标签。",
  "demo.actions.iconButtonClickReadout": "点击次数：{count}",
  "demo.actions.iconButtonGalleryTitle": "变体 × 状态矩阵",
  "demo.actions.segmented": "互斥选项切换组：琥珀实心选中态、无过冲颜色过渡与 APG 单选语义，窄屏自动换行。",
  "demo.actions.switch": "即时生效的开关控件：凸起旋钮配琥珀开启轨或内凹关闭轨，细指针悬停仅放大旋钮。",
  "demo.actions.slider": "原生滑杆控件，键帽质感旋钮与令牌描边、阴影反馈，禁用态下旋钮与轨道仍清晰可读。",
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
    "下拉菜单支持 boxed、field、chip、bare 四种触发器；boxed 与 field 共享内凹 field-optics 外壳，外部交互自动收起。",
  "demo.actions.dropdownBoxedLabel": "boxed 触发器（默认）",
  "demo.actions.dropdownVariantsLabel": "变体：boxed、field、chip、bare",
  "demo.actions.dropdownLongListLabel": "可滚动长列表（24 项）",
  "demo.actions.dropdownItemLabel": "选项",
  "demo.actions.searchBox": "带建议项的搜索输入框，提交时弹出 Toast 提示。",
  "demo.actions.kbd": "哑光键帽原子组件：支持独立快捷键帽与等宽组合胶囊内的 bare 键名，无按压动效。",
  "demo.actions.kbdStandalone": "独立展示键帽",
  "demo.actions.kbdCombos": "等宽组合胶囊内的 bare 键名",
  "demo.actions.copyButton": "一键复制到剪贴板并显示已复制反馈，提供默认与 pill 两种变体。",
  "demo.virtualInput.keycap": "HID 键帽原子组件，通过 data-pressed 呈现按住状态。",
  "demo.virtualInput.layouts":
    "VirtualKeyboard 实时布局：全尺寸、紧凑（TKL）、数字小键盘三种桌面布局与内联移动端布局。",
  "demo.virtualInput.modifierLatch":
    "修饰键锁定（latch）：点按修饰键保持一次组合输入，支持 5 秒自动释放与报文实时回显。",
  "demo.virtualInput.variant": "布局",
  "demo.virtualInput.keyboard":
    "可拖拽的 HID 虚拟键盘，提供全尺寸、紧凑（TKL）与数字小键盘布局，按键报文以十六进制实时回显。",
  "demo.virtualInput.touchpad": "笔记本式触控板手势面：拖动移动指针、轻点左键、双指滚动、长按右键。",
  // ── demo 内部文案（标注、按钮、说明；wire fixture 保持英文）──
  // actions
  "demo.actions.camera": "相机",
  "demo.actions.settings": "设置",
  "demo.actions.searchLabel": "搜索",
  "demo.actions.switchLabel": "演示开关",
  "demo.actions.switchOff": "演示开关（关）",
  "demo.actions.switchOn": "演示开关（开）",
  "demo.actions.stateDisabled": "禁用态",
  "demo.actions.searchedToast": "已搜索：{q}",
  // ai
  "demo.forms.pickerOpen": "面板展开（受控 open）",
  "demo.actions.searchPanel": "panel 变体（过滤输入）",
  "demo.actions.searchBare": "bare 变体（输入框 / 命令面板行）",
  "demo.virtualInput.variantFull": "完整",
  "demo.virtualInput.variantCompact": "紧凑",
  "demo.virtualInput.variantNumpad": "数字键盘",
  "demo.virtualInput.mobilePreview": "移动端预览",
  "demo.virtualInput.capsOn": "大写锁定",
  "demo.virtualInput.macLegends": "Mac 键刻",
  "demo.virtualInput.targetOs": "目标系统布局",
  "demo.virtualInput.boardState": "状态开关",
  "demo.virtualInput.rowsLabel": "桌面布局（真实 VirtualKeyboard）",
  "demo.virtualInput.stateRow": "状态",
  "demo.virtualInput.keycapNote":
    "按住键帽可查看按住态样式（由 data-pressed 驱动）；开关用于切换大小写与平台修饰键键刻。",
  "demo.virtualInput.latchNote":
    "点按修饰键将其锁定，下一个字母按键会连同修饰键一起发送并解除锁定；未继续输入时锁定在 5 秒后自动释放。",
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
  "demo.forms.wbTextareaPresetDefault": "默认多行文本",
  "demo.forms.wbTextareaPresetTall": "多行增高",
  "demo.forms.wbSelectPresetLanguage": "语言选择",
  "demo.forms.wbSelectPresetFramework": "框架选项",
  "demo.forms.wbSelectPresetScroll": "长列表滚动",
  "demo.forms.wbSelectPresetDisabledInvalid": "禁用且错误",
  "demo.forms.wbPresetChecked": "选中态",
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
  "demo.forms.checkboxDesc": "墨线描边复选框，支持受控选中、半选与禁用状态。",
  "demo.forms.radioDesc": "RadioGroup 与 Radio 组合，支持受控值、横向或纵向排列、共享 name 与单选项禁用。",
  "demo.forms.inputDesc": "基于 INPUT 样式片段的单行输入框，支持类型切换、前后缀插槽与禁用、只读、校验失败状态。",
  "demo.forms.textareaDesc": "基于 INPUT 外壳的多行输入框，支持行数、占位提示与只读、禁用、校验失败状态。",
  "demo.forms.selectDesc": "基于 Dropdown 的表单选择器，支持选项集、占位提示、标签与禁用、校验失败状态。",
  "demo.forms.comboboxDesc": "输入时实时过滤选项；开启自由输入后，失焦即提交自定义文本。",
  "demo.forms.rangeSelect": "点击两次选择日期范围",
  "demo.forms.weekSelect": "点击 W## 列选择整周",
  "demo.forms.datePickerDesc": "月历弹出层，周日起始，支持范围框选与点击周号选择整周。",
  "demo.forms.colorSwatchesDesc": "圆形预设色板行，选中项带琥珀色环，支持方向键漫游选择。",
  "demo.forms.colorPickerDesc": "令牌色板圆点与经过校验的 hex 色值输入框组合。",
  "demo.forms.toggleGroupDesc": "描边胶囊选择组，支持单选或多选模式、分组标签与舞台实时改值。",
  "demo.forms.rateDesc": "星级评分控件，支持悬停预览与只读展示。",
  "demo.forms.uploadDesc": "虚线拖放区，拖入文件时点亮琥珀浅底（accent-soft）。",
  "demo.forms.fieldDesc": "表单行容器，统一组合标签、控件与提示或错误文案。",
  "demo.forms.agree": "我同意相关条款",
  "demo.forms.default": "默认选中",
  "demo.forms.disabled": "禁用",
  "demo.forms.checkedOn": "已选中——琥珀填充已开启",
  "demo.forms.checkedOff": "未选中",
  "demo.forms.planFree": "免费版",
  "demo.forms.planPro": "专业版",
  "demo.forms.planEnt": "企业版（联系我们）",
  "demo.forms.inputPh": "you@example.com",
  "demo.forms.withSlots": "带插槽",
  "demo.forms.textareaPh": "在纸面上书写……",
  "demo.forms.comboboxPh": "选择框架……",
  "demo.forms.rateReadOnly": "只读",
  "demo.forms.uploadHint": "拖放文件到此处，或点击选择",
  "demo.forms.fieldName": "姓名",
  "demo.forms.fieldEmail": "邮箱",
  "demo.forms.fieldHint": "我们不会与第三方共享。",
  "demo.forms.fieldError": "请输入有效的邮箱地址。",
  "demo.forms.state": "状态",
  "demo.forms.stateInvalid": "错误态",
  "demo.navigation.breadcrumbDesc": "等宽字体面包屑路径，最后一项为当前页面。",
  "demo.navigation.paginationDesc": "带省略号的折叠页码，当前页以强调色高亮。",
  "demo.navigation.stepsDesc": "编号步骤指示：已完成步骤显示琥珀对勾，当前步骤显示墨色圆环。",
  "demo.navigation.anchorDesc": "基于 useScrollSpy 的页内章节跳转列表，自动高亮当前阅读位置。",
  "demo.navigation.sideNavDesc": "纵向分区导航栏，由图标与标签行组成。",
  "demo.navigation.treeDesc": "缩进树形结构：分支节点可展开或折叠，叶子节点点击触发 onSelect。",
  "demo.navigation.contextMenuDesc": "在指针位置打开的纸面右键菜单。",
  "demo.navigation.hotkeyDesc": "快捷键组合以相邻 Kbd 键帽呈现，修饰键按平台自动转换符号。",
  "demo.navigation.hotkeyInputDesc": "点击输入框并按下按键组合即可录制快捷键。",
  "demo.nav.home": "首页",
  "demo.nav.blogs": "博客",
  "demo.nav.current": "本文",
  "demo.nav.paginationShort": "短页码区间",
  "demo.nav.step1": "提问",
  "demo.nav.step2": "调研",
  "demo.nav.step3": "撰写",
  "demo.nav.step1Desc": "用户提出问题。",
  "demo.nav.step2Desc": "搜索引擎汇集资料来源。",
  "demo.nav.step3Desc": "模型组织并生成答案。",
  "demo.nav.stepAdvance": "推进一步 →",
  "demo.nav.stepAdvanceAction": "推进一步",
  "demo.nav.stepReset": "重置",
  "demo.nav.stepVerticalLabel": "纵向步骤（默认）",
  "demo.nav.stepHorizontalLabel": "横向步骤（orientation=horizontal）",
  "demo.nav.stepCompactLabel": "紧凑步骤（size=sm）",
  "demo.nav.stepPhaseStripHint": "ZJSearch 搜索页的横向宏观阶段条使用 PhaseStrip 而非 Steps，前往",
  "demo.nav.stepPhaseStripLink": "PhaseStrip（规划 / 检索 / 撰写）",
  "demo.nav.anchorA": "第一节",
  "demo.nav.anchorB": "第二节",
  "demo.nav.sideLibrary": "资料库",
  "demo.nav.sideProfile": "个人资料",
  "demo.nav.sideSettings": "设置",
  "demo.nav.treeLib": "lib/",
  "demo.nav.ctxOpen": "打开",
  "demo.nav.ctxRename": "重命名",
  "demo.nav.ctxDelete": "删除",
  "demo.nav.ctxHint": "在此区域右键点击",
  "demo.nav.hotkeyPalette": "命令面板",
  "demo.nav.hotkeySearch": "命令搜索",
  "demo.forms.timePickerDesc": "24 小时制时间选择弹出层，分小时、分钟两列，支持 minuteStep 分钟步长。",
  "demo.actions.actionDock": "图标在上、标签在下的等宽动作栏，区分 aria-pressed 开关项与 aria-expanded 展开项。",
  "demo.virtualInput.floatingTouchpadDesc":
    "可拖拽的玻璃触控板悬浮窗，支持退场动画、Esc 关闭与 TouchpadEvent 实时事件流。",
  "demo.virtualInput.floatingClose": "关闭触控板",
  "demo.virtualInput.floatingControlsLabel": "窗口控制 — 带退场动画的悬浮玻璃层",
  "demo.virtualInput.floatingCursorLabel": "模拟光标",
  "demo.virtualInput.floatingEscLabel": "Esc 键关闭",
  "demo.virtualInput.floatingHide": "关闭悬浮触控板",
  "demo.virtualInput.floatingHint":
    "窗口以 fixed 固定在视口内。拖动标题栏握把移动位置；按 Esc（开启时）或点击 X 关闭，并播放 glass-out 退场动画。下方事件来自 onMouse 回调。",
  "demo.virtualInput.floatingLogEmpty":
    "暂无事件。打开触控板后，可在触控面上拖动以移动光标、轻点触发左键、长按触发右键或滚动滚轮。",
  "demo.virtualInput.floatingLogLabel": "TouchpadEvent 事件流（最新 12 条）",
  "demo.virtualInput.floatingNaturalLabel": "自然滚动方向",
  "demo.virtualInput.floatingReset": "重置位置（120, 120）",
  "demo.virtualInput.floatingShow": "打开悬浮触控板",
  "demo.virtualInput.floatingTitle": "悬浮触控板",
  "demo.forms.timeCapControlled": "受控 value + onValueChange · minuteStep={15}",
  "demo.forms.timeCapStep": "空值 + minuteStep={15} · 触发框显示 label 文本",
  "demo.forms.timeCapDefault": "非受控 defaultValue='14:45'",
  "demo.forms.timeCapDisabled": "禁用态（预设 defaultValue）",
  "demo.forms.timeLabelControlled": "会议时间",
  "demo.forms.timeLabelStep": "开始时间 · 15 分钟间隔",
  "demo.forms.timeLabelDefault": "签到时间",
  "demo.forms.timeLabelDisabled": "已锁定时段",
  "demo.forms.timeResetLabel": "重置为 09:30",
  "demo.forms.timeLabelUsageLabel": "label 属性约定",
  "demo.forms.timeLabelNote":
    "必填无障碍标签：同时写入触发按钮的 aria-label 与弹出面板的可访问名称，并在值为空时显示在触发框内。",
  "demo.actions.dockToggleLabel": "开关状态（省略 expanded）",
  "demo.actions.dockToggleGroup": "视图开关组",
  "demo.actions.dockGrid": "网格",
  "demo.actions.dockList": "列表",
  "demo.actions.dockBell": "提醒静音",
  "demo.actions.dockToggleNote":
    "省略 expanded 时，ActionDock 根据 activeKey 设置 aria-pressed，且不输出 aria-expanded。再次点击当前激活项可将其重置为 null。",
  "demo.actions.dockDisclosureLabel": "面板展开控制（expanded: boolean）",
  "demo.actions.dockDisclosureGroup": "设置面板组",
  "demo.actions.dockAppearance": "外观",
  "demo.actions.dockNotifications": "通知",
  "demo.actions.dockShortcuts": "快捷键",
  "demo.actions.dockPreviewEyebrow": "实时预览面板",
  "demo.actions.dockDensity": "界面密度",
  "demo.actions.dockComfortable": "宽松",
  "demo.actions.dockCompact": "紧凑",
  "demo.actions.dockGrain": "纸面肌理",
  "demo.actions.dockNotifyMention": "@提及提醒",
  "demo.actions.dockNotifyDigest": "每日摘要",
  "demo.actions.dockShortcutPalette": "打开命令面板",
  "demo.actions.dockShortcutClose": "关闭面板",
  "demo.actions.dockDisclosureNote":
    "为所有项传入 expanded 后，整组按钮改用 aria-expanded 而非 aria-pressed。点击某项在下方 Collapse 中展开对应面板；再次点击该项或点击 PanelHeader 关闭按钮即可收起。",
  "demo.actions.dockMonitorLabel": "嵌入 MonitorFrame 的 dock 插槽",
  "demo.actions.monitorCursor": "选择",
  "demo.actions.monitorPan": "平移",
  "demo.actions.monitorZoom": "缩放",
  "demo.actions.monitorAnnotate": "标注",
  "demo.actions.monitorDockLabel": "画布工具栏",
  "demo.actions.monitorLive": "实时画面",
  "demo.actions.monitorAlt": "监视器预览画面",
  "demo.actions.iconButtonDocWhen":
    "工具栏、面板标题或悬浮查看器等空间紧凑、单一通用图标即可表意的场景使用 IconButton；需要文字说明时优先用带可见文本的 Button。label 始终必填。",
  "demo.actions.iconButtonDocVarGhost":
    "纸面上的默认安静控件：透明圆片，悬停呈 bg-surface-2 底色，无玻璃模糊与追光；支持圆形与圆角方形。",
  "demo.actions.iconButtonDocVarPrimary":
    '发送、提交等唯一主行动：实心琥珀墨章圆片，始终为圆形并忽略 shape="square"，琥珀底上不再叠加激活底色。',
  "demo.actions.iconButtonDocVarGlass":
    "媒体与监看画面上方的悬浮玻璃圆片（查看器、镜像、灯箱）：glass-optics 折射质感与边缘光泽；支持圆形与圆角方形。",
  "demo.actions.iconButtonDocVarBare":
    "由宿主通过 className 提供布局的极简图标按钮：保持 rounded-full、PRESS 按压反馈与禁用 40% 透明度，忽略方形几何。",
  "demo.actions.iconButtonDocPropLabel":
    "必填无障碍名称，同时写入 aria-label 与默认 title。建议使用简短动作短语并给子图标加 aria-hidden；通过展开属性传入的原生 aria-label 或 title 可覆盖。",
  "demo.actions.iconButtonDocPropVariant":
    "四种 ICON_BTN 家族的材质角色：ghost（默认表面外观）、primary（实心琥珀油墨章）、glass（光学浮窗玻璃）、bare（极简语义根节点）。",
  "demo.actions.iconButtonDocPropSize":
    "md（默认）为 size-9（36px），sm 为 size-7（28px），xs 为 size-6（24px）。四种变体在各尺寸档位下外盒尺寸一致。",
  "demo.actions.iconButtonDocPropShape":
    'shape="square"（rounded-field）仅对 ghost（ICON_BTN_SQUARE）与 glass 生效；primary（ICON_BTN_PRIMARY）与 bare 始终保持圆形。',
  "demo.actions.iconButtonDocPropActive":
    "expanded 未定义时，active 显式传 true 或 false 均输出 aria-pressed，传 undefined 则不输出。非 primary 变体在激活时铺琥珀浅底。工作台模型默认 active={false}，而组件默认 undefined。",
  "demo.actions.iconButtonDocPropExpanded":
    "为弹出层触发器透传 aria-expanded。只要 expanded 已定义（true 或 false），就抑制 aria-pressed，避免重复播报开关状态。",
  "demo.actions.iconButtonDocPropDot":
    "右上角装饰状态点：accent（bg-accent-strong）、ok（bg-ok）或 danger（bg-danger），带表面色描边环。状态点 aria-hidden 且不接收指针事件，状态说明仍需写进 label。",
  "demo.actions.iconButtonDocPropDotPulse":
    "为状态点添加 animate-pulse 以表示后台任务进行中；仅在设置 dot 时生效，脉冲类只挂在状态点分支内。",
  "demo.actions.iconButtonDocPropDisabled":
    '原生 disabled 阻止触发、降至 40% 透明度并禁用指针事件，同时停止追光；aria-disabled="true" 也可在不原生禁用的前提下停止追光。',
  "demo.actions.iconButtonDocInheritNative":
    "继承 ButtonHTMLAttributes<HTMLButtonElement> 并将 ref 转发至原生按钮；其余原生属性在内部默认值之后透传。",
  "demo.actions.iconButtonDocInheritType":
    'type 默认 "button"，避免表单内的图标按钮意外提交表单；需要提交时请显式传入 type="submit"。',
  "demo.actions.iconButtonDocInheritChildrenClass":
    "children 为图标节点（通常是 size-4 且带 aria-hidden 的 lucide 图标）。className 在变体、尺寸与形状类之后经 cn() 合并，冲突的 Tailwind 类可正常覆盖。",
  "demo.actions.iconButtonDocInheritPointer":
    "宿主的 onPointerMove 与 onPointerLeave 回调会与 primary、glass 的内部追光逻辑组合执行，而非被覆盖。",
  "demo.actions.iconButtonDocBehLabelTitle":
    "一个 label 同时写入 aria-label 与 title，使屏幕阅读器播报名称与鼠标原生悬停提示来自同一字符串。",
  "demo.actions.iconButtonDocBehToggleTrigger":
    "普通动作：省略 active 与 expanded。开关：传 active 输出 aria-pressed。弹层触发器：传 expanded 输出 aria-expanded 并抑制 aria-pressed（即使同时传了 active）。",
  "demo.actions.iconButtonDocBehActiveTint":
    '激活底色（bg-accent-soft text-accent）在 variant="primary" 上跳过，因为琥珀底本身已有强调；方形几何同样在 primary 与 bare 上被忽略。',
  "demo.actions.iconButtonDocBehDecorativeDot":
    '状态点仅供视觉提示（aria-hidden="true"），不可作为状态的唯一表达；请在 label 中写明未读数或任务状态（如 "Inbox (2 unread)"）。',
  "demo.actions.iconButtonDocBehFocusableDisabled":
    '需要保持键盘可聚焦以说明不可用原因时，用 aria-disabled="true" 配合 onClick 守卫代替原生 disabled；此时追光同样关闭。',
  "demo.actions.iconButtonDocMatSummary":
    "纸面与表面材质适合安静工具栏，琥珀墨章用于唯一主行动，玻璃只用于媒体上方的悬浮控件——不用于阅读文本上方。",
  "demo.actions.iconButtonDocMatGhostNote":
    "ghost 采用 ICON_BTN（rounded-full）或 ICON_BTN_SQUARE（rounded-field），仅提供表面悬停底色，无背景模糊。",
  "demo.actions.iconButtonDocMatPrimaryNote":
    "ICON_BTN_PRIMARY 组合 bg-accent-strong、text-accent-contrast 与 ink-stamp 静态缎面层；细指针悬停时窄条高光按 --specular-k 缩放移动，不产生色雾。",
  "demo.actions.iconButtonDocMatGlassNote":
    'GLASS_ICON_BTN 结合 glass-optics、backdrop-blur-glass、shadow-glass 与 glass-disc-sheen：data-sheen="active" 时呈现清透边缘与微弱反光，图标上方不叠暖色晕染。',
  "demo.actions.iconButtonDocMatObserverNote":
    "usePointerSheen 仅为细指针下启用态的 primary 与 glass 圆片驱动弹簧追光并在静止后停止；ghost 与 bare 不做指针追踪。",
  "demo.actions.iconButtonDocMatReducedNote":
    'prefers-reduced-motion 或 html data-motion="off" 会将 --sheen-alpha 置 0 并停止追踪，同时保留静态光学层；打印样式清除追光背景图。',
  "demo.actions.iconButtonDocMatFragmentNote":
    "所有外观均由 src/styles/fragments.ts 中的令牌与光学工具类经 cn() 组合而成，不写死颜色字面量。",
  "demo.actions.iconButtonDocRelButton":
    "空间允许展示可见文字或图标加文字时选用 Button，提供从 primary、outline 到 field、bare 的六种动作角色。",
  "demo.actions.iconButtonDocRelDropdown":
    "值或菜单选择场景改用 Dropdown，自带触发器、listbox 与关闭连线，无需手工给 IconButton 接线。",
  "demo.actions.iconButtonDocRelTooltip":
    "当 label 生成的原生 title 不足以说明含义时搭配 Tooltip 补充，避免在厚重浮层里重复同一句 label。",
  "demo.actions.iconButtonDocRelSegmented":
    "2–5 个互斥模式的紧凑切换用 Segmented，可读的文字或胶囊选项比晦涩的纯图标开关更清晰。",
  "demo.actions.iconButtonDocRelCopyButton":
    "需要内置剪贴板写入、已复制反馈与无障碍复制文案时，直接用 CopyButton 代替手写复制的 IconButton。",
  "demo.actions.iconButtonDocExampleMaterialsTitle": "材质角色",
  "demo.actions.iconButtonDocExampleMaterialsWhy":
    "ghost 用于安静工具栏，单个 primary 圆片标记发送主行动，glass 仅用于悬浮在媒体上方——同一优先级不要混放三种材质。",
  "demo.actions.iconButtonDocExampleToggleTitle": "开关与弹层触发器",
  "demo.actions.iconButtonDocExampleToggleWhy":
    "开关按钮保持 label 稳定并用 aria-pressed 表达状态；弹层触发器传 expanded 播报 aria-expanded，即使同时传了 active 也会抑制 aria-pressed。",
  "demo.actions.iconButtonDocExampleDotTitle": "状态点与脉冲",
  "demo.actions.iconButtonDocExampleDotWhy":
    "accent、ok、danger 状态点分别标记未读、完成与注意状态。状态点 aria-hidden，数量与运行状态须写进 label；dotPulse 只对已渲染的状态点加脉冲。",
  "demo.actions.iconButtonDocExampleToolbarTitle": "尺寸与形状工具栏",
  "demo.actions.iconButtonDocExampleToolbarWhy":
    'sm、xs 方形外框让 ghost 与 glass 在紧凑工具条中整齐对齐；primary 确认圆片同样传入 shape="square"，直观演示其始终保持圆形的契约。',
  "demo.actions.buttonDocWhen":
    "用于提交、确认或打开视图等动作。每组操作只保留一个 primary 主按钮；空间仅容一个通用图标时改用 IconButton。",
  "demo.actions.buttonDocVarPrimary":
    "组内唯一主行动：实心琥珀墨章胶囊，也是 Button 唯一带指针追光的变体。每组至多一个。",
  "demo.actions.buttonDocVarOutline":
    "默认次级动作（Button 默认值）：不透明 bg-surface 纸面配细边框，悬停呈 bg-surface-2 底色，适合对话框与工具栏。",
  "demo.actions.buttonDocVarGhost":
    "三级行内动作，适合密集行、卡片或次要底栏：静态透明无边框，悬停铺 bg-surface-2 底色并加深文字。",
  "demo.actions.buttonDocVarDanger":
    "删除、吊销等破坏性操作：danger-soft 浅底配 danger 边框与文字，与琥珀主按钮明确区分。",
  "demo.actions.buttonDocVarField":
    "选择类控件的触发器外观：rounded-field 圆角的 INPUT 外壳，带 field-optics 内凹质感与输入框聚焦环，不承载可编辑文本。",
  "demo.actions.buttonDocVarBare":
    "仅保留原生按钮语义与禁用处理，供菜单行或由 className 提供皮肤的宿主使用；不附带布局、圆角或动效。",
  "demo.actions.buttonDocPropVariant":
    "六类外观角色：primary、outline、ghost、danger 为胶囊章，field 为圆角输入框触发器外壳，bare 不套任何章样式片段。",
  "demo.actions.buttonDocPropSize":
    "md（默认）高 h-10，sm 为 h-9，xs 为 h-8。非 field 变体在 sm/xs 收紧横向内边距与字号；field 仅改高度，bare 忽略尺寸。",
  "demo.actions.buttonDocInheritNative":
    "继承 ButtonHTMLAttributes<HTMLButtonElement> 并将 ref 转发到原生按钮；disabled 等原生按钮属性在内部默认值之后透传。",
  "demo.actions.buttonDocInheritType":
    'type 默认 "button" 而非 "submit"，避免误提交表单；提交按钮需显式传入 type="submit"。',
  "demo.actions.buttonDocInheritChildren":
    "children 放置标签文字与可选的 size-4 图标（建议加 aria-hidden）。章与 field 变体自带 inline-flex 与 gap-2，bare 不附带布局类。",
  "demo.actions.buttonDocInheritClass":
    "className 在变体与尺寸类之后经 cn() 合并；在 bare 上通过它叠加布局、圆角及 MENU_ROW 等样式片段。",
  "demo.actions.buttonDocBehBare":
    "bare 仅应用 disabled:pointer-events-none、disabled:opacity-50 与传入的 className，不含布局、内边距、圆角、PRESS 缩放、悬停底色或追光。",
  "demo.actions.buttonDocBehField":
    "field 组合 INPUT、INPUT_FOCUS_WITHIN 与两端对齐布局，作为菜单、日期网格或选择面板的触发器，不承载可编辑文本。",
  "demo.actions.buttonDocBehSheen":
    '只有启用态的 variant="primary" 运行 usePointerSheen（tracksSheen = variant === "primary" && !disabled && ariaDisabled !== true && ariaDisabled !== "true"，同时排除布尔值 aria-disabled={true} 和字符串形式 aria-disabled="true"）。outline、ghost、danger、field、bare 绝不追踪指针移动——宿主指针回调直接透传，不排 rAF。',
  "demo.actions.buttonDocBehDisabled":
    '原生 disabled 阻止触发并停止追光；aria-disabled="true" 同样停止追光但保留键盘聚焦，若不在 onClick 中加守卫仍会触发回调。',
  "demo.actions.buttonDocBehSizeField":
    "同一按钮行内建议保持统一尺寸档位。field 的 sm 与 xs 仅调整高度，横向内边距沿用 INPUT 外壳而非胶囊章的 px-4/px-3。",
  "demo.actions.buttonDocMatSummary":
    "动作层级由纸面章、唯一琥珀墨章、内凹 field 外壳或无样式根节点共同建立。避免并列多个 primary，也不要抬高次要动作的视觉权重。",
  "demo.actions.buttonDocMatPrimaryNote":
    "BTN_PRIMARY 在 bg-accent-strong 上叠加 ink-stamp 静态缎面高光与 text-accent-contrast 文字；细指针悬停出现窄条镜面高光并上浮 1px、阴影加深。",
  "demo.actions.buttonDocMatOutlineNote":
    "BTN_OUTLINE 使用不透明 bg-surface 纸面、border-line 细边框与悬停 bg-surface-2 底色，质感如安静纸键，无追光与模糊。",
  "demo.actions.buttonDocMatGhostNote":
    "BTN_GHOST 静态为透明无边框的 text-ink-2 文字，仅悬停时铺 bg-surface-2 底色并将文字提至 text-ink。",
  "demo.actions.buttonDocMatDangerNote":
    "BTN_DANGER 组合 bg-danger-soft、border-danger/50 与 text-danger；悬停边框加深并加 shadow-card，按压过渡至 shadow-pressed。",
  "demo.actions.buttonDocMatFieldNote":
    "field 基于 INPUT（field-optics 内凹光学层）与 INPUT_FOCUS_WITHIN，悬停与聚焦反馈对齐 Input、Select，并保持 rounded-field 圆角。",
  "demo.actions.buttonDocMatBareNote":
    "bare 不使用任何 BTN 或 INPUT 样式片段，背景、圆角、字号与布局完全由宿主的 className 或 MENU_ROW 等片段提供。",
  "demo.actions.buttonDocMatMotionNote":
    "press-motion 分离过渡轨道：颜色用 dur-fast ease-standard，阴影用 dur-base ease-enter，transform/scale/translate 用 dur-base ease-spring。仅 primary 悬停上浮，按压缩放不改变布局。",
  "demo.actions.buttonDocMatFragmentNote":
    "所有章与 field 外观均取自 src/styles/fragments.ts 并经 cn() 组合；bare 刻意不套用任何章皮肤片段。",
  "demo.actions.buttonDocRelIconButton":
    "空间紧凑且一个通用图标即可表意时改用 IconButton。它有四种变体，primary 与 glass 均带追光（Button 仅 primary 追光）。",
  "demo.actions.buttonDocRelSegmented":
    "需要在 2–5 个始终可见的互斥选项中选择时，优先用具备单选语义的 Segmented，而非一排开关式按钮。",
  "demo.actions.buttonDocRelDropdown":
    "点击按钮打开选项列表时，优先使用自带触发器与 listbox 连线的 Dropdown，而非手写绝对定位菜单。",
  "demo.actions.buttonDocRelCopyButton":
    "复制到剪贴板场景直接使用内置剪贴板写入与已复制状态反馈的 CopyButton，无需在 Button 上手动接线。",
  "demo.actions.buttonDocExRolesTitle": "材质与动作角色",
  "demo.actions.buttonDocExRolesWhy":
    "六种变体并列展示：一个琥珀主章、安静的 outline 与 ghost、用于破坏操作的 danger、选项触发器 field，以及无皮肤的 bare。",
  "demo.actions.buttonDocExIconTitle": "图标文字组合与禁用态",
  "demo.actions.buttonDocExIconWhy":
    "前置 size-4 装饰图标（aria-hidden）辅助表达而不替代文字标签。原生 disabled 将透明度降至 opacity-50 并阻止触发，胶囊外形保持不变。",
  "demo.actions.buttonDocExSizeTitle": "同一基线上的尺寸档位",
  "demo.actions.buttonDocExSizeWhy":
    "md、sm、xs 高度依次为 h-10（40px）、h-9（36px）与 h-8（32px）；sm 与 xs 在章变体上使用 13px text-control 字号并收紧内边距，bare 忽略尺寸。",
  "demo.actions.buttonDocExMotionTitle": "按压与悬停反馈",
  "demo.actions.buttonDocExMotionWhy":
    "primary 悬停微抬并加深 shadow-pop 与缎面追光，按压时回到 active:translate-y-0 并叠加 scale-[0.975]。outline（与 ghost、danger 一样）不做悬停抬升和追光，但共享 PRESS 的 active:scale-[0.975] 按压缩放；field 则没有 PRESS 缩放——只依靠 INPUT 的颜色、边框与聚焦环过渡（bare 同样不内置 PRESS）。",
  "demo.actions.switchDocWhen":
    "用于偏好、实时筛选等切换后立即生效的开关设置。需要点击保存按钮才提交的表单项优先用 Checkbox，或将 Switch 绑定到表单草稿状态。",
  "demo.actions.switchDocConceptChecked":
    "必填受控布尔值，无默认值。驱动 aria-checked 与旋钮位移（开为 translate-x-5，关为 translate-x-0），组件自身不保存内部状态。",
  "demo.actions.switchDocConceptOnChange":
    "回调签名 (checked: boolean) => void，参数为下一个布尔值（!checked）而非 ChangeEvent；可直接传入状态更新函数，如 onChange={setChecked}。",
  "demo.actions.switchDocConceptLabel":
    "必填无障碍字符串，同时写入轨道按钮的 aria-label 与 title。旋钮 span 为 aria-hidden，Switch 不渲染可见文字子节点。",
  "demo.actions.switchDocConceptDisabled": "原生 disabled 阻止切换与悬停放大，同时以 70% 不透明度保留当前开关面色。",
  "demo.actions.switchDocPropChecked":
    '受控开关值，映射到 role="switch" 的 aria-checked、旋钮位移（translate-x-5 或 translate-x-0）以及琥珀墨章或内凹 surface-2 轨道。',
  "demo.actions.switchDocPropOnChange":
    "回调 (checked: boolean) => void，通过 Omit 替换原生 onChange。参数是布尔值，在回调里读取 event.target.checked 会报 TypeScript 类型错误。",
  "demo.actions.switchDocPropLabel":
    "设置轨道按钮的 aria-label 与 title。使用简短的设置名称，与行内可见文字保持一致，或通过 aria-labelledby 关联外部文字。",
  "demo.actions.switchDocPropDisabled":
    "原生按钮 disabled 属性（默认可用）。经 cn() 以 disabled:opacity-70 覆盖 bare 的 opacity-50，阻止点击切换并关闭旋钮悬停放大。",
  "demo.actions.switchDocInheritNative":
    'SwitchProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange">。原生属性展开到内部 bare Button；额外传入的 onClick 会与内部处理函数依次执行，调用 preventDefault() 可阻止触发 onChange。',
  "demo.actions.switchDocInheritRef":
    "SwitchProps 未声明 ref（Switch 为普通函数组件，未经 forwardRef 包装），传入 ref 会报 TypeScript 类型错误。需要 DOM 句柄时可从父级 ref 查询 [role=switch]。",
  "demo.actions.switchDocInheritStyle":
    '内联 style 按 { "--stamp-sheen": "0", ...style } 合并，默认保持轨道缎面高光静止，同时允许调用方覆盖内联变量。',
  "demo.actions.switchDocInheritClass":
    "className 在状态类与禁用类之后最后经 cn() 合入轨道，便于宿主调整外部布局而不覆盖旋钮位移。",
  "demo.actions.switchDocBehRole":
    '基于 Button variant="bare"，带 type="button"、role="switch" 与 aria-checked={checked}，辅助技术按开关状态播报而非复选框。',
  "demo.actions.switchDocBehSpace":
    "沿用原生按钮键盘语义：Tab 聚焦轨道，Space 或 Enter 触发原生 click 并调用 onChange(!checked)，组件不注册自定义 onKeyDown。",
  "demo.actions.switchDocBehRtl":
    "位移采用逻辑方向：关为 translate-x-0，开为 translate-x-5 加 rtl:-translate-x-5；RTL 下关态从右侧起步，开态向左移动。",
  "demo.actions.switchDocBehSpringStop":
    "旋钮位移由 SWITCH_THUMB 的 dur-base ease-spring 驱动，带 0.1px 至 0.6px 受控过冲后精确停稳；useLiquidSwitchThumb 同时叠加 WAAPI 形变（减弱动效时关闭）。",
  "demo.actions.switchDocBehStoneThumb":
    "旋钮经 bg-switch-thumb 与 shadow-switch-thumb 使用 --switch-thumb：亮色为象牙白 #fffefb，.dark 与 .black 为暖石灰 #857d6e，亮度介于关闭轨与琥珀开轨之间。",
  "demo.actions.switchDocBehStaticTrack":
    '轨道只承载静态状态色，不运行 usePointerSheen：开态为 bg-accent-strong 配 ink-stamp 并将 --stamp-sheen 固定为 "0"，关态为 bg-surface-2 配键帽接触阴影。',
  "demo.actions.switchDocBehScaleOnly":
    '启用态细指针悬停通过 CSS scale: 1.06 只放大 .switch-knob，不影响位移终点。触屏、disabled、aria-disabled 以及减弱动效和 data-motion="off" 均保持 scale: 1。',
  "demo.actions.switchDocMatSummary":
    "轨道负责开/关状态对比（静态琥珀缎面开轨与内凹按键感关轨），凸起旋钮在亮色、暗色与纯黑三档下保持一致的材质色调。",
  "demo.actions.switchDocMatTrackOn":
    "开轨组合 bg-accent-strong、ink-stamp 静态缎面层（--stamp-sheen 保持 0）与 shadow-card，色彩温润而不发光。",
  "demo.actions.switchDocMatTrackOff":
    "关轨使用内凹 bg-surface-2、shadow-keycap-held 接触阴影与 1px 内嵌 ring-line 描边，呈凹入表面的槽位质感。",
  "demo.actions.switchDocMatKnobNote":
    "20px（size-5）圆片，使用 bg-switch-thumb、shadow-switch-thumb 与内嵌细环；CSS translate 负责位移，CSS scale 负责悬停缩放。",
  "demo.actions.switchDocMatCarrierNote":
    'Switch 渲染在 Button variant="bare"（type="button"）上，继承原生聚焦与禁用语义，几何尺寸由 SWITCH_TRACK 的 h-6 w-11 提供。',
  "demo.actions.switchDocMatFragmentNote":
    "SWITCH_TRACK 与 SWITCH_THUMB 位于 src/styles/fragments.ts；.switch-track 与 .switch-knob 是供 base.css 悬停规则使用的样式钩子，而非状态属性。",
  "demo.actions.switchDocRelCheckbox": "多选列表或需随表单显式提交后才生效的选项，使用 Checkbox。",
  "demo.actions.switchDocRelSegmented":
    "2–5 个有名称的互斥模式（非二元开关）用 Segmented 单选组表达，比一排开关更清晰。",
  "demo.actions.switchDocRelSelect": "候选选项较多且需收纳进紧凑触发器时，Select 列表比堆叠多个开关更易用。",
  "demo.actions.switchDocRelButton":
    'Switch 底层复用 Button variant="bare"。执行命令或提交表单请用 Button，而非持久开关状态。',
  "demo.actions.switchDocExRowTitle": "带可见文字的设置行",
  "demo.actions.switchDocExRowWhy":
    "Switch 本身不渲染可见文字，应在轨道旁放置标题与说明，并向 label 传入一致措辞，使行上下文与无障碍名称一致。",
  "demo.actions.switchDocExStatesTitle": "开关与禁用状态",
  "demo.actions.switchDocExStatesWhy":
    "启用的开关通过 onChange={setState} 切换；禁用开关保持当前选中面色与 aria-checked，透明度为 opacity-70，且不响应切换或悬停缩放。",
  "demo.actions.switchDocExApplyTitle": "即时生效与表单提交",
  "demo.actions.switchDocExApplyWhy":
    "上方开关在 onChange 中立即生效；下方开关只更新表单草稿状态，提交表单时才生效——同一组件对应两种状态边界。",
} satisfies Partial<Record<StringKey, string>>;
