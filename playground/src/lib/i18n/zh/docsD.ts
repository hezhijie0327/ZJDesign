import type { StringKey } from "../en.ts";

// Domain wordbook module: docsD — owned exclusively by detail-page agent D.
// Mirrors en/docsD.ts in exact parity; never edit committed keys.
export const zhDocsD = {
  "demo.docsD.agenda.behBar":
    "每行内置 aria-hidden 的 2px 起始竖条，当前行以过渡动画展开、其余行收起；逻辑起点在 RTL 下自动镜像。",
  "demo.docsD.agenda.behStaticList":
    "条目以语义化 ul/li 列表项和细分隔线呈现，不设按钮或选中项角色，读屏器播报列表序号而不暗示整行可点击。",
  "demo.docsD.agenda.behTime":
    "时间列采用固定 48px（w-12）宽度与等宽 tabular-nums 字排，让 HH:MM 格式跨行对齐；超出宽度的标签可能溢出固定轨道。",
  "demo.docsD.agenda.exCompactTitle": "无标题紧凑日程",
  "demo.docsD.agenda.exCompactWhy": "省略 title 后无标题栏，仅传 time 与 title 的条目保持单行高度，适合窄侧边栏。",
  "demo.docsD.agenda.exDayTitle": "过去、当前与未来场次",
  "demo.docsD.agenda.exDayWhy":
    "并列展示三种场次状态：过去场次弱化、当前场次带琥珀浅底色带、自定义 meta 节点呈现会场信息。",
  "demo.docsD.agenda.inhStandalone":
    "独立接口，className 合并至根 article；无 slot 级 onClick、activeKey 或 onSelect 属性，高亮由 slot active 控制。",
  "demo.docsD.agenda.inhTypes":
    "AgendaSlot 类型（含 time、title 及可选 description、meta、active、past 字段）与组件一同从包主入口导出。",
  "demo.docsD.agenda.matActive": "当前行以 accent-soft 琥珀浅底配实色琥珀起始条和强调色文字标记，保留纸面阅读对比度。",
  "demo.docsD.agenda.matFrag":
    "从 @hezhijie0327/zjdesign/styles 引入这些卡片片段，可在同一纸面上组合风格一致的自定日程头部。",
  "demo.docsD.agenda.matSummary":
    "扁平细线分隔的 CARD 纸面：各行共享 bg-surface 底色，仅当前行铺琥珀浅底色带，并随卡片圆角裁切。",
  "demo.docsD.agenda.propSlots":
    "按数组顺序渲染日程行（以索引作 key）；空数组仍渲染空列表而不返回 null，需隐藏时请由宿主判断。",
  "demo.docsD.agenda.propTitle": "列表上方的可选标题，以底部细分隔线与条目分隔；为空值时不渲染。",
  "demo.docsD.agenda.relBadge": "放进 slot.meta 展示会议室、分会场或讲者等轻量标签。",
  "demo.docsD.agenda.relEvent": "展示带邮戳日期的单场活动时选用，替代多场次时间轴。",
  "demo.docsD.agenda.relSteps": "表达流程阶段与完成顺序而非具体时刻时改用步骤条。",
  "demo.docsD.agenda.relTag": "当 meta 信息需要点击或移除交互时，在 slot.meta 中放入标签组件。",
  "demo.docsD.agenda.varActive":
    "以琥珀浅底色带、展开的左侧竖条与强调色时间/标题标记当前行；与 past 同时设置时视觉以 active 优先。",
  "demo.docsD.agenda.varMeta":
    "标题下方两行相互独立的可选内容：description 紧贴标题下方，meta 容器在更下方换行排列附加节点。",
  "demo.docsD.agenda.varPast": "在非当前场次上将标题与描述弱化为 ink-3，标示已结束日程但保留其在列表中的位置。",
  "demo.docsD.agenda.varTitle": "省略后不输出标题元素，首个条目直接位于卡片上沿下方。",
  "demo.docsD.agenda.when":
    "适合按时刻排列的议程与行程，区分过去与当前场次；条目不可点击。流程阶段用 Steps，单场活动用 EventCard。",
  "demo.docsD.audio.behEvents":
    "播放状态、进度与时长只由原生 audio 事件驱动，系统媒体键暂停或自动播放被拦截都不会让图标与实际状态脱节。",
  "demo.docsD.audio.behPlayCatch":
    "播放调用同时捕获同步异常与 play() Promise 拒绝，自动播放被拦截或无头环境下仅保持暂停，不抛未处理拒绝。",
  "demo.docsD.audio.behSeek":
    "仅在元数据给出有效时长后写入 currentTime；元数据就绪前进度条以 1 为兜底最大值，拖动不会写入非法时间。",
  "demo.docsD.audio.exCompactTitle": "紧凑内联音频条",
  "demo.docsD.audio.exCompactWhy": "compact 只隐藏可见标题行，播放按钮、进度条与起止时间读数保持不变。",
  "demo.docsD.audio.exDefaultTitle": "默认带标题音频条",
  "demo.docsD.audio.exDefaultWhy": "显示标题且不自动播放，等待用户主动触发后才出声。",
  "demo.docsD.audio.inhStandalone":
    "独立接口，className 合并至外层 div；loop、muted 等原生属性不透传，请用 src、onError 或外层容器配置。",
  "demo.docsD.audio.matNote":
    "条形外框用跟随主题的纸面令牌（bg-surface、border-line）配主色播放按钮与家族 Slider；固定深色只留给画面井。",
  "demo.docsD.audio.propAutoPlay":
    "为真时在挂载及 src 变化时尝试播放；浏览器自动播放策略仍可能要求先有用户手势才会出声。",
  "demo.docsD.audio.propCompact": "隐藏可见标题行以适配紧凑内联或悬浮工具条，播放控件与条形材质保持不变。",
  "demo.docsD.audio.propOnError":
    "原生 audio 触发 error 时调用（不传参数），同时将内部播放状态置为 false；通过 ref 始终调用最新回调且不重复绑定事件。",
  "demo.docsD.audio.propSrc":
    '绑定到视觉隐藏的原生 audio 元素（preload="metadata"）的音源 URL；音源可访问性由宿主保证。',
  "demo.docsD.audio.propTitle":
    "compact 为 false 时显示在进度行上方的音轨文字；compact 模式下完全隐藏，播放按钮名称来自内置语言包。",
  "demo.docsD.audio.relEmbed": "需要嵌入第三方平台页面（YouTube、bilibili）而非直链媒体文件时改用沙箱 iframe 嵌入。",
  "demo.docsD.audio.relMonitor": "适合需要状态栏与控制栏的远程音视频画面，而非本地音频文件播放。",
  "demo.docsD.audio.relSlider": "底层进度拖动控件；自建播放器布局时可单独取用。",
  "demo.docsD.audio.relVideo": "用于视频文件，增加固定黑画面井、封面海报与全屏切换。",
  "demo.docsD.audio.varAutoPlay": "挂载及 src 变化时免点击尝试播放；拒绝播放的异常会被静默吞掉，保持暂停状态。",
  "demo.docsD.audio.varCompact": "仅去掉标题行以适配窄侧边栏或悬浮条；进度轨道、时间读数与播放印章尺寸不变。",
  "demo.docsD.audio.varDefault": "在进度行上方显示单行截断标题，适合独立卡片或侧边栏播放器。",
  "demo.docsD.audio.when":
    "适合直链音频（语音便签、播客）的紧凑主题播放条；第三方平台页面用 MediaEmbed，视频文件用 VideoPlayer。",
  "demo.docsD.block.behLayout":
    "section 通过 overflow-hidden 让分隔线贴合卡片圆角裁剪。bare 会去掉 CARD 背景与圆角，因此裸块应放在已有纸面或开放布局中。",
  "demo.docsD.block.behMaterials":
    '关闭动效（MotionProvider、data-motion="off" 或减弱动效偏好）只停止 CSS 动画与 JS 计时，paper-optics 等静态光学层照常绘制。',
  "demo.docsD.block.behRefCount":
    '禁用方通过引用计数管理根属性 data-motion="off"，归零才移除；内层 enabled={true} 只恢复局部 context，全局 CSS 门控仍等外层解除。',
  "demo.docsD.block.exMotionTitle": "MotionProvider 动效开关",
  "demo.docsD.block.exMotionWhy":
    '初始开启以保持页面动效；切到关闭时通过引用计数给 <html> 加上 data-motion="off"，卸载组件后自动恢复根属性。',
  "demo.docsD.block.exShellTitle": "卡片外壳与 bare 裸块对比",
  "demo.docsD.block.exShellWhy":
    "对比默认 CARD 外壳加细分隔线标题行，与 bare 模式下 EYEBROW 眉题和 p-3 正文内边距的差异。",
  "demo.docsD.block.inhStandalone":
    "两者均为 children 必填的独立接口：Block 的 className 合并到根 section；MotionProvider 为纯 Context，不渲染额外 DOM。",
  "demo.docsD.block.matFrag":
    "从 @hezhijie0327/zjdesign/styles 引入这两个片段，可在 Block 之外复用卡片外壳与眉题字排。",
  "demo.docsD.block.matSummary":
    "默认 Block 使用 CARD（bg-surface 纸面、paper-optics 与阴影，无悬停抬起）；bare 模式 section 只保留 overflow-hidden。",
  "demo.docsD.block.matTitle":
    "默认标题是细线头部栏内的中等字重墨色文字；bare 标题改用带字距的 EYEBROW 眉题样式，适合更轻的内层分组。",
  "demo.docsD.block.propBare":
    "去掉 CARD 外壳与细分隔线，标题行改为紧凑下间距与 EYEBROW 眉题；适合已有卡片内的嵌套子区块。",
  "demo.docsD.block.propChildren":
    "渲染在可选标题行下方的内边距容器内；非 bare 且省略 title 时容器会追加 pt-5 保持顶部留白。",
  "demo.docsD.block.propExtra": "对齐在标题行右端的附加插槽，适合按钮或辅助文字；仅在 title 为真值时渲染。",
  "demo.docsD.block.propMotionEnabled":
    'MotionProvider 开关（默认 true）：false 时 context 置为 false，并经引用计数在 <html> 设 data-motion="off" 停止 CSS 动画。',
  "demo.docsD.block.propPadding":
    "仅作用于正文容器的 Tailwind 间距类，经 cn() 合并，不影响标题行内边距；非 bare 且无 title 时会追加 pt-5。",
  "demo.docsD.block.propTitle":
    "渲染为 h3 的标题内容；省略时连同 extra 一起去掉整个标题行，非 bare 正文容器会追加 pt-5。",
  "demo.docsD.block.relAlert": "需要表达状态反馈或提示信息时改用警示条，而非中性分节面板。",
  "demo.docsD.block.relCollapse": "区块正文需要展开与收起交互时改用折叠容器。",
  "demo.docsD.block.relFrame": "位于分节卡片之上的页面级布局骨架，负责栏宽与侧轨组织。",
  "demo.docsD.block.relSwitch": "配合宿主状态驱动 MotionProvider 开关或面板启停设置。",
  "demo.docsD.block.varBare":
    "去掉 CARD 背景、边框与阴影，仅保留 overflow-hidden；标题行取消底部分隔线与内边距，改用 EYEBROW 标题与 mb-3 间距。",
  "demo.docsD.block.varMotion":
    '设为 enabled={false} 经引用计数给 <html> 设 data-motion="off"，让含 portal 浮层在内的全局 CSS 动画停止，同时关闭子树 JS 动效。',
  "demo.docsD.block.varNoTitle":
    "不挂载标题行，extra 也一并省略；非 bare 时正文在 padding 后追加 pt-5，会覆盖自定义 p-* 中的顶部内边距。",
  "demo.docsD.block.varTitled":
    "渲染带 CARD 外壳的区块：细分隔线标题栏左侧放标题、右侧放 extra，下方是带内边距的正文。",
  "demo.docsD.block.when":
    "Block 是 CARD 上的带标题分节面板；MotionProvider 控制子树或全局的 CSS 与 JS 动效且不卸载子组件。两者彼此独立，可组合也可单用。",
  "demo.docsD.camera.behLifecycle":
    "constraints、onError 或 onStream 引用变化会重启流，请固定引用；卸载后权限才返回时也会停止全部轨道并清空 srcObject。",
  "demo.docsD.camera.behMediaFailed":
    "摄像头访问失败时画面保持无流的黑色 video，仅通过 onError 上报；错误文案、重试按钮与回退占位均由宿主渲染。",
  "demo.docsD.camera.behVideoDom":
    "复用同一个静音、自动播放、playsInline 的 video 元素，仅替换 srcObject；play() 的 Promise 拒绝会被忽略，不会在无头环境或策略拦截时报错。",
  "demo.docsD.camera.exGateTitle": "用户同意后再开启摄像头",
  "demo.docsD.camera.exGateWhy":
    "仅在点击按钮后挂载 CameraPreview，打开页面不会触发权限弹窗；再次关闭即卸载组件并释放摄像头轨道。",
  "demo.docsD.camera.inhStandalone":
    "独立接口，className 合并至 video；autoPlay、muted、playsInline 与本地化 aria-label 固定，不能通过属性覆盖。",
  "demo.docsD.camera.matNote":
    "固定黑色的圆角画面底井（object-contain、aspect-video）在各主题档一致；边框、间距与错误面板由宿主外层负责。",
  "demo.docsD.camera.propConstraints":
    "直接传给 getUserMedia，默认前置摄像头且关闭麦克风；需要收音时请显式传入 audio 约束。",
  "demo.docsD.camera.propOnError":
    "无 getUserMedia API（非安全上下文）时收到 Error('getUserMedia unavailable')；权限被拒或设备缺失等拒绝原因在组件未卸载时原样回调。",
  "demo.docsD.camera.propOnStream":
    "流接入 video 并请求播放后回调 MediaStream；卸载时全部轨道会被停止，取帧逻辑应只在挂载期间使用。",
  "demo.docsD.camera.relModel": "同样需显式门控的重型画面组件（WebGL 3D 模型），带封面门控与懒加载。",
  "demo.docsD.camera.relMonitor": "当摄像头画面需要状态栏或远程会话外框时，可嵌入其画面井内。",
  "demo.docsD.camera.relSwitch": "在宿主设置面板中控制开关摄像头，或在下次挂载时切换音频约束。",
  "demo.docsD.camera.relTouch": "远程控制场景中与画面预览配合，提供触控板指针输入。",
  "demo.docsD.camera.varConsent": "在用户点击后再条件渲染，让权限请求有明确意图；卸载组件即停止采集。",
  "demo.docsD.camera.varConstraints":
    "对象引用变化会重新执行副作用并再次请求媒体；请将约束对象定义为常量或用 useMemo 缓存。",
  "demo.docsD.camera.varStreamHandover": "便于宿主取帧或录制而拿到 MediaStream，但预览卸载时仍会停止流内全部轨道。",
  "demo.docsD.camera.when":
    "适合带自动轨道清理的轻量摄像头实时画面；挂载应由用户点击触发，权限说明与错误提示由宿主负责。",
  "demo.docsD.checkbox.behDisabled":
    "将 disabled 传给原生 input 以拦截点击、change 与 Tab 聚焦，同时降低方框与文字不透明度并显示禁止光标。",
  "demo.docsD.checkbox.behGroup":
    "没有 CheckboxGroup 包装组件，选中集合由宿主状态维护；放进 form 后，原生 name 与 value 按标准表单数据提交勾选项。",
  "demo.docsD.checkbox.behVisual":
    '可见方框是 sr-only 原生 peer <input type="checkbox"> 旁的独立 aria-hidden <span>。键盘焦点落在原生 input 上时通过 peer-focus-visible:ring-2 与 peer-focus-visible:ring-accent/25 点亮方框光环；方框背景与边框色通过 transition-colors dur-base ease-standard 切换（选中或半选时为 bg-accent-strong border-accent-strong，否则为 border-ink-3/50 bg-surface）。内部只有一个 SVG，类名为 text-accent-contrast transition-opacity dur-base ease-spring，在 opacity-0 与 opacity-100 之间切换——对勾与横线的可见显隐是不透明度淡变。path 的 strokeDashoffset={on || indeterminate ? 0 : 20}（固定 strokeDasharray="20"）与 d（勾选为 M3 8.5 L6.5 12 L13 4.5，半选为横线 M3.5 8 L12.5 8）随状态立即切换，因为 path 自身没有任何 transition 类：不存在 stroke-dashoffset 描边绘制动画。',
  "demo.docsD.checkbox.exAllTitle": "带半选状态的全选父级",
  "demo.docsD.checkbox.exAllWhy":
    "由 someChecked && !allChecked 推导 indeterminate；点击父级会全选或清空所有子项，使混合状态随下次渲染自然消除。",
  "demo.docsD.checkbox.exRowTitle": "列表行中的无文字复选框",
  "demo.docsD.checkbox.exRowWhy":
    "省略 children 使 label 内只渲染方框；当可见行文字位于 label 外部时，用 aria-label 为输入框提供无障碍名称。",
  "demo.docsD.checkbox.inhNative":
    "除 onChange、children 外的原生 input 属性（name、value、aria-* 等）透传至 input；className 合并在外层 label。",
  "demo.docsD.checkbox.inhRef":
    "通过 forwardRef 转发真实 HTMLInputElement，并与内部写入 .indeterminate 的回调 ref 组合，可直接调用 focus 等表单 API。",
  "demo.docsD.checkbox.propChecked":
    "受控选中值；省略时走 defaultChecked 初始化的非受控内部状态。按 checked ?? inner 取值，受控时请传布尔值而非 null。",
  "demo.docsD.checkbox.propChildren":
    "label 内方框右侧的可见标签文字；省略（保持 undefined）时 label 收缩为只含方框的紧凑排列。",
  "demo.docsD.checkbox.propDefaultChecked":
    "非受控初始值，仅在挂载时读取一次；后续修改不再影响状态，与原生非受控 input 一致。",
  "demo.docsD.checkbox.propIndeterminate":
    "全选父级的半选状态：通过 ref 写入 DOM 的 node.indeterminate 属性并将字形切换为横线，与 checked 相互独立。",
  "demo.docsD.checkbox.propOnCheckedChange":
    "原生 input 状态变化时回调下一个布尔值；用于替代已从 CheckboxProps 中省略的原生 onChange。",
  "demo.docsD.checkbox.relField": "需要外置标签、说明或错误信息时用 Field 包裹复选框。",
  "demo.docsD.checkbox.relRadio": "互斥单选且需要方向键切换时选用 Radio，而非独立勾选。",
  "demo.docsD.checkbox.relSwitch": "即时生效、无需表单提交的开关偏好改用 Switch。",
  "demo.docsD.checkbox.relToggle": "工具栏按压态按钮或筛选胶囊使用 aria-pressed 语义时改用 ToggleGroup。",
  "demo.docsD.checkbox.varControlled":
    "由父组件持有 checked 并根据 onCheckedChange 更新；内部状态被旁路（on = checked ?? inner）。",
  "demo.docsD.checkbox.varLabelless":
    "在 inline-flex 标签内只渲染 18px 方框；无可见文字时请通过透传属性传入 aria-label。",
  "demo.docsD.checkbox.varMixed":
    "部分选中时显示琥珀实心底与横线符号；全选表头通常配合 checked={false} 并由子项状态推导。",
  "demo.docsD.checkbox.varUncontrolled":
    "以 defaultChecked 为初始种子后由内部状态自动响应切换，onCheckedChange 仍会触发以便执行副作用。",
  "demo.docsD.checkbox.when":
    "适合独立布尔勾选或带全选的多选列表，由原生 input 提供空格切换与表单提交。即时设置用 Switch，互斥单选用 RadioGroup。",
  "demo.docsD.colorPicker.behCustomSurfaces":
    "饱和度/明度方块与色相条支持指针捕获拖拽；键盘与精确输入可通过预设色块及弹层内的 hex 输入框完成。",
  "demo.docsD.colorPicker.behHex":
    "hex 输入框接受 #rgb、#rrggbb 或 var(--token) 语法；不合法草稿会标红并设 aria-invalid、暂停颜色发出，输入合法内容立即实时提交。",
  "demo.docsD.colorPicker.behTrigger":
    '字段按钮展示预览色点与等宽颜色文本（单独 var(--token) 显示为 --token 名），带 aria-haspopup="dialog" 与 aria-expanded。',
  "demo.docsD.colorPicker.exBrandTitle": "带预设色的受控品牌色",
  "demo.docsD.colorPicker.exBrandWhy":
    "宿主用 value 与 onValueChange 托管 hex 状态，colors 提供预设色；外部色点与文字同步显示当前值。",
  "demo.docsD.colorPicker.exOpenTitle": "受控弹层开闭状态",
  "demo.docsD.colorPicker.exOpenWhy":
    "受控 open 下，触发器点击与弹层关闭请求只发出 onOpenChange，由宿主的 setOpen 更新实际开闭状态。",
  "demo.docsD.colorPicker.inhStandalone":
    '独立接口，className 合并至外层 inline-flex span，不透传其余 DOM 属性；弹层固定宽 w-72、align="start" 对齐。',
  "demo.docsD.colorPicker.matFrag":
    '来自 @hezhijie0327/zjdesign/styles 的参考样式片段——组件实际组合 Button variant="field" 与 Input 原子，而非手写这些类。',
  "demo.docsD.colorPicker.matInput":
    "复用家族 Input 原子，字段外观、非法态边框与 aria-invalid 与其他表单字段保持一致。",
  "demo.docsD.colorPicker.matSummary":
    "触发器为带预览色点的 field 字段按钮；无标题 Popover 用强玻璃外框（MENU 即 GLASS_STRONG）浮于内容之上，内部依次放预设色块、取色控件与 hex 输入。",
  "demo.docsD.colorPicker.propColors":
    "通过 ColorSwatches 渲染在饱和度/明度方块上方的预设色块；点击后提交颜色并清空 hex 草稿，colors[0] 也是初始非受控值的第二顺位来源。",
  "demo.docsD.colorPicker.propDefaultValue":
    "仅用于非受控初始值；取值顺序为 defaultValue、colors[0]?.color，最后回退到内置 #875b06。",
  "demo.docsD.colorPicker.propDisabled":
    "禁用触发器字段按钮使其无法打开弹层；已打开受控弹层不会因单独开启此标志而强制关闭。",
  "demo.docsD.colorPicker.propLabel": "同时用于触发按钮、弹层 dialog、预设色块 radiogroup 与 hex 输入框的无障碍名称。",
  "demo.docsD.colorPicker.propOnOpenChange":
    "触发器点击或弹层关闭（Escape、外部点击等）请求改变开闭状态时，回调解析后的下一布尔值。",
  "demo.docsD.colorPicker.propOnValueChange":
    "拖动取色面、色相条、输入合法 hex 或点击预设色时触发；取色面/色相拖动发出小写 6 位 hex，预设与 hex 输入按原字符串发出。",
  "demo.docsD.colorPicker.propOpen":
    "受控弹层状态（isOpen = open ?? innerOpen）；传入后内部 innerOpen 不再自更新，需配合 onOpenChange 更新宿主状态。",
  "demo.docsD.colorPicker.propValue":
    "受控颜色字符串；直接驱动预览色点，并通过隐藏探针元素将 hex 或 CSS 颜色（含 var(--token)）解析为取色器所需的 HSV 种子。",
  "demo.docsD.colorPicker.relButton": "field 变体提供类输入框触发器外壳；自建取色触发器时可复用。",
  "demo.docsD.colorPicker.relField": "在取色字段上下补充外部标签、辅助说明或校验错误文案。",
  "demo.docsD.colorPicker.relInput": "hex 编辑框底层字段原子，提供 field-optics 皮肤与非法态样式。",
  "demo.docsD.colorPicker.relSwatches": "只需内联点选预设色、无需弹层与取色控件时改用轻量色块组。",
  "demo.docsD.colorPicker.varControlled":
    "显示值取 value ?? inner；emit 仅在非受控时写内部状态，并始终调用 onValueChange。",
  "demo.docsD.colorPicker.varCssColor":
    "非 hex 的 CSS 颜色或 var(--token) 经隐藏探针解析为 sRGB hex 供取色器定位；未解析前暂用最近一次 tokenSeed。",
  "demo.docsD.colorPicker.varOpenState":
    "默认使用内部开闭状态（初始关闭）；传入 open 即交给宿主通过 onOpenChange 控制。",
  "demo.docsD.colorPicker.varSeedChain":
    "初始值按 defaultValue ?? colors[0]?.color ?? '#875b06' 解析；需要固定初始色时显式传 defaultValue，避免受预设顺序影响。",
  "demo.docsD.colorPicker.when":
    "适合自定义调色（明度饱和度、色相、hex 或令牌输入）加预设色，使用令牌化弹层而非系统取色窗；纯预设内联选择改用 ColorSwatches。",
  "demo.docsD.colorSwatches.behKeys":
    "方向键按色块数量取模环绕，Home/End 跳到首尾；处理的按键都会阻止默认行为、选中该色并聚焦对应按钮。",
  "demo.docsD.colorSwatches.behRing":
    "选中色块带选中光环，外层 p-1 内边距为其在 overflow 容器内预留空间；当前值不在 colors 中时无选中光环。",
  "demo.docsD.colorSwatches.behRoving":
    "仅 Math.max(currentIndex, 0) 处色块的 tabIndex 为 0，其余为 -1：整组只占一个 Tab 停靠点，方向键同时移动焦点与选中。",
  "demo.docsD.colorSwatches.exMixedTitle": "非受控色板与 hex 兜底名称",
  "demo.docsD.colorSwatches.exMixedWhy":
    "defaultValue 直接初始化非受控状态；未传 name 的色块将其 hex 色值作为 aria-label 兜底。",
  "demo.docsD.colorSwatches.exTokenTitle": "带名称预设的受控色板",
  "demo.docsD.colorSwatches.exTokenWhy":
    "字符串 name 作为各 radio 的无障碍名称；value 必须与某色块 color 字符串完全一致才显示选中光环。",
  "demo.docsD.colorSwatches.inhStandalone":
    "独立接口，不透传额外属性；className 合并到 radiogroup 容器，容器自带 p-1 为选中与焦点光环预留空间。",
  "demo.docsD.colorSwatches.propColors":
    "按数组顺序渲染与键盘遍历的色块列表；color 直接作为背景色并与选中值匹配，name 可选。",
  "demo.docsD.colorSwatches.propDefaultValue": "仅在挂载时初始化非受控选中色，并在命中色块时决定初始 Tab 停靠位置。",
  "demo.docsD.colorSwatches.propLabel": "作为 radiogroup 容器 aria-label 的无障碍组名称。",
  "demo.docsD.colorSwatches.propOnValueChange":
    "点击色块或用方向键、Home/End 导航选择时回调其色值；键盘导航在同一步内移动焦点并选中。",
  "demo.docsD.colorSwatches.propValue":
    "受控选中色，与 swatch.color 做严格字符串相等比较；大小写与格式完全一致才显示选中态。",
  "demo.docsD.colorSwatches.relField": "需要统一提示或错误文案时包裹使用；组名称仍由 label 提供，焦点留在色块上。",
  "demo.docsD.colorSwatches.relPicker": "除预设外还需色相或 hex 自由调色时改用完整取色器。",
  "demo.docsD.colorSwatches.relSelect": "选项需要可见文字标签或数量超出小型色板时改用下拉选择。",
  "demo.docsD.colorSwatches.relToggle": "非颜色的预设选项可改用带文字标签的描边胶囊组。",
  "demo.docsD.colorSwatches.varControlled":
    "宿主通过 value 持有选中色并在 onValueChange 中更新；value 存在期间不写内部状态。",
  "demo.docsD.colorSwatches.varNamed":
    "字符串 name 直接作为各 radio 的 aria-label；若传 ReactNode 节点，aria-label 会回退为色块色值字符串。",
  "demo.docsD.colorSwatches.varUncontrolled":
    "用于初始化内部选中状态；value 与 defaultValue 都省略时初始无选中项，首个色块可 Tab 聚焦。",
  "demo.docsD.colorSwatches.when":
    "适合从精选预设色板中单选一种颜色（强调色、图表序列色、标签色），是带漫游焦点的方形 radiogroup。需要自定义色相或输入 hex 时改用 ColorPicker。",
  "demo.docsD.combobox.behAria":
    '原生 input 带 role="combobox"、aria-autocomplete="list" 与 aria-haspopup="listbox"；仅在打开且有匹配项时 aria-expanded 为真并输出 aria-controls 与高亮的 aria-activedescendant。',
  "demo.docsD.combobox.behBlur":
    "焦点移入组件根节点或 portal 列表内会被忽略以保证点选完成；真正移出外部时，开启 allowFreeText 则提交去空白草稿，否则丢弃草稿并关闭。",
  "demo.docsD.combobox.behCommit":
    "提交选项会清空草稿与高亮、非受控时更新内部值、依次回调 onValueChange 与 onPick、关闭列表并聚焦回输入框（blur 自由文本提交不抢回焦点）。",
  "demo.docsD.combobox.behEnter":
    "Enter 提交高亮项，无高亮但列表打开时提交首个匹配项；方向键在结果间循环并打开列表；Escape 关闭列表、清空草稿并重置高亮。",
  "demo.docsD.combobox.behIme":
    "键盘处理遇到 isComposing 或 keyCode 229 直接返回，输入法候选确认与候选切换不会误触发选项提交。",
  "demo.docsD.combobox.exFreeTitle": "支持自由文本与预设选项",
  "demo.docsD.combobox.exFreeWhy":
    "输入列表外的名字后失焦会经 allowFreeText 提交去空白文本；单按 Enter 不提交未匹配文本，下方回显只反映已提交值。",
  "demo.docsD.combobox.exSugTitle": "suggestions 驱动的联想输入",
  "demo.docsD.combobox.exSugWhy":
    "不传 options，由 suggestions 函数随输入返回候选；点选或 Enter 时提交，输入法组合期间忽略 Enter。",
  "demo.docsD.combobox.inhStandalone":
    "独立接口，不向外展开额外属性：name、onBlur 或 data-* 不会被接收或透传；className 合并到外层 span。",
  "demo.docsD.combobox.matFrag":
    "来自 @hezhijie0327/zjdesign/styles 的字段与菜单片段；宿主外层容器只负责宽度与布局，字段皮肤交给组件自身。",
  "demo.docsD.combobox.matInput":
    "INPUT 提供凹陷的 field-optics 壳体，按校验状态叠加 INPUT_IDLE 或 INPUT_INVALID 边框与聚焦环样式。",
  "demo.docsD.combobox.matRow": "MENU_ROW 提供菜单通用的行几何与悬停感，当前高亮行叠加琥珀浅底与强调色文字。",
  "demo.docsD.combobox.matSummary":
    '输入框落在凹陷的 INPUT 字段壳上；选项列表浮在 variant="strong"（MENU 强玻璃壳）的 Popover 中，宽度跟随触发器、最大高度 256px。',
  "demo.docsD.combobox.propAllowFreeText":
    "开启后在外部失焦时提交非空草稿文本（同时作为 value 与 label）且不抢回焦点；仅对用户编辑过的草稿生效，不改变 Enter 行为。",
  "demo.docsD.combobox.propDefaultValue": "非受控初始提交值，在用户输入草稿前作为显示内容。",
  "demo.docsD.combobox.propDisabled": "禁用原生 input、阻止聚焦展开列表，并将字段壳不透明度降为 40%。",
  "demo.docsD.combobox.propId": "输入框 DOM id，省略时用内部 useId 生成；与 Field 的 htmlFor 配合时请传稳定 id。",
  "demo.docsD.combobox.propInvalid": "应用错误边框与 danger 聚焦环样式，并在输入框上设置 aria-invalid。",
  "demo.docsD.combobox.propLabel": "输入框的 aria-label 并共享给 listbox 标签；请传非空的本地化文本。",
  "demo.docsD.combobox.propOnPick":
    "每次提交都在 onValueChange 之后触发，包含 allowFreeText 的自由文本提交；若只想统计选项选择，请在宿主侧比对选项集合。",
  "demo.docsD.combobox.propOnValueChange":
    "仅在提交时触发（点选、Enter 选中匹配项或自由文本失焦）；打字过程只更新草稿显示，不触发此回调。",
  "demo.docsD.combobox.propOptions":
    "由客户端按草稿过滤的静态选项列表，与 suggestions 二选一。提交后字符串 label 用于输入框回显，非字符串节点 label 回退显示 value。",
  "demo.docsD.combobox.propPlaceholder": "输入框显示值为空时呈现的原生占位提示。",
  "demo.docsD.combobox.propSuggestions":
    '渲染期间以当前草稿（空闲时为 ""）同步调用，返回的选项原样展示、不再二次过滤；与 options 二选一。',
  "demo.docsD.combobox.propValue": "受控提交值；外部修改时副作用会清空未提交草稿与高亮，让输入框回显已提交的标签或值。",
  "demo.docsD.combobox.relDropdown": "构建非文本输入式自定义菜单选择器时参考其菜单原语。",
  "demo.docsD.combobox.relField": "用 Field 的 htmlFor 对齐输入框 id，关联可见标签与提示或错误信息。",
  "demo.docsD.combobox.relInput": "同一 INPUT 壳上的普通文本输入；无需列表与筛选时选用。",
  "demo.docsD.combobox.relSelect": "希望用户浏览列表选择而非打字筛选时改用普通单选下拉。",
  "demo.docsD.combobox.varFieldId": "让 Field 的 htmlFor 能关联到输入框 DOM id；label 仍作为 aria-label 提供名称。",
  "demo.docsD.combobox.varFreeText":
    "只有失焦才提交未匹配的去空白草稿（且不抢回焦点）；Enter 只提交列表项或空操作。关闭时失焦恢复已提交值的显示。",
  "demo.docsD.combobox.varStatic":
    "有草稿时按字符串 label（非字符串 label 时按 value）做不区分大小写子串过滤，草稿为空显示全部；见过的 label 会被缓存用于回显。",
  "demo.docsD.combobox.varSuggestions":
    '每次渲染调用 suggestions(text ?? "") 并原样展示结果、不做二次过滤；返回项的 label 会写入缓存，保证提交后仍能回显标签。',
  "demo.docsD.combobox.when":
    "适合打字筛选的单选输入，数据源为静态 options 或 suggestions 函数，也可允许自由文本；选项源须二选一。免输入下拉用 Select，多标签录入请在宿主组合标签与输入框。",
  "demo.docsD.datePicker.behGrid":
    "周日起始网格补齐跨月日期凑满整周且仍可点击；星期标签由 Intl.DateTimeFormat 按 locale 生成，周末着 warning 色。",
  "demo.docsD.datePicker.behLocale":
    "日期按本地日历字段格式化为 YYYY-MM-DD；服务端 UTC 时间戳请先换算成本地日历日字符串再传给 value，避免时区偏移。",
  "demo.docsD.datePicker.behTrigger":
    '字段按钮带 type="button" 与 dialog 弹出属性；无值时回退显示 label（半开区间显示 from → …），Popover 以 w-72 向左对齐弹出。',
  "demo.docsD.datePicker.behViewSeed":
    "初始月份视图只在挂载时取自 value ?? defaultValue 或当月，不读 rangeValue.from；范围模式想首开在指定月需同时传 value 或 defaultValue。",
  "demo.docsD.datePicker.exBoundedTitle": "带边界与 ISO 周数的单日选择",
  "demo.docsD.datePicker.exBoundedWhy":
    "min 与 max 将可选日期限制在 2026 年 12 月并原生禁用界外日期，weekNumbers 增加 ISO 周数列。",
  "demo.docsD.datePicker.exRangeTitle": "预选区间的受控范围选择",
  "demo.docsD.datePicker.exRangeWhy":
    "由 rangeValue 与 onRangeChange 驱动区间，并传 value={range.from} 让日历初始定位到区间月份。",
  "demo.docsD.datePicker.inhStandalone":
    "独立接口：id 由内部 useId 生成，不接受也不透传 style、onClick 或 data-* 等额外属性；className 合并到外层 span。",
  "demo.docsD.datePicker.matDay":
    "日期圆盘端点填充 bg-accent-strong 与对比色文字，区间内部铺琥珀浅底，今天加空心琥珀细环；界外日期降透明并禁用。",
  "demo.docsD.datePicker.matField":
    'Button variant="field" 提供 field-optics 字段壳与圆角几何；w-full 与 font-mono 让 ISO 日期整齐对齐。',
  "demo.docsD.datePicker.matFrag":
    '来自 @hezhijie0327/zjdesign/styles 的字段片段，经 Button variant="field" 间接组合；外层宽度与布局用 className 调整。',
  "demo.docsD.datePicker.matSummary":
    "触发器用 field-optics 字段按钮壳，日历浮在强玻璃 Popover（MENU 壳）中，与 Select 的字段加玻璃浮层分工一致。",
  "demo.docsD.datePicker.propDefaultValue": "非受控初始 ISO 日期字符串；同时用于初始化内部选中日与日历初始月份视图。",
  "demo.docsD.datePicker.propDisabled": "禁用字段触发按钮使日历弹层无法打开；禁用个别日期请使用 min 与 max 边界。",
  "demo.docsD.datePicker.propLabel":
    "同时用于触发按钮与日历 dialog 的 aria-label；无选中值时也是触发器的兜底显示文本。",
  "demo.docsD.datePicker.propMax":
    "闭区间 ISO 日期上限（YYYY-MM-DD）；更晚日期带原生 disabled 与弱化样式，不可点选也不可聚焦。",
  "demo.docsD.datePicker.propMin":
    "闭区间 ISO 日期下限（YYYY-MM-DD）；更早日期带原生 disabled 与弱化样式，不可点选也不可聚焦。",
  "demo.docsD.datePicker.propOnRangeChange":
    "首次点击（{ from: day, to: '' }）、排序后的第二次点击及范围模式下点击整周时触发；半开区间也会立即上报。",
  "demo.docsD.datePicker.propOnValueChange":
    "单日回调：点击日期时发出该日 ISO 字符串并关闭弹层；点击周数时发出该周周日的 ISO 日期。",
  "demo.docsD.datePicker.propOnWeekSelect":
    "仅单日模式下点击周数格时在 onValueChange(sunday) 之后触发，携带 { from, to, sunday }；范围模式下改由 onRangeChange 上报整周。",
  "demo.docsD.datePicker.propRange":
    "开启范围选择：区间中间铺琥珀浅底，经两次点击确定起止。省略时保持单日选择，使用 value 与 onValueChange。",
  "demo.docsD.datePicker.propRangeValue":
    "受控 { from, to } 区间对象，省略时回退内部状态；两次点击之间半开区间的 to 为空字符串。",
  "demo.docsD.datePicker.propValue":
    "受控单日 ISO 日期字符串（YYYY-MM-DD）；显示选中取 value ?? innerDay，同时决定漫游 Tab 停靠日并参与初始月份定位。",
  "demo.docsD.datePicker.propWeekNumbers":
    "增加一列 W 等宽 ISO 周数（title 为 W##）；点击周数按钮选中该行周日至周六整周并关闭弹层。",
  "demo.docsD.datePicker.relField": "在触发器外补充可见标签、必填标记、说明或错误文案（组件自身只提供 aria-label）。",
  "demo.docsD.datePicker.relInput": "已知日期直接键入更快、无需日历网格时选用普通输入框。",
  "demo.docsD.datePicker.relSelect": "取值是离散命名选项而非日历日期时改用下拉选择。",
  "demo.docsD.datePicker.relTime": "日期之外还需小时与分钟时，在宿主状态中组合 TimePicker。",
  "demo.docsD.datePicker.varBounded":
    "界外日期带原生 disabled；方向键漫游焦点会跳过禁用日并限制在当前网格内，不自动跨到相邻月份。",
  "demo.docsD.datePicker.varDay": "默认单日选择：点选某日更新非受控状态、发出 onValueChange 并立即关闭日历。",
  "demo.docsD.datePicker.varRange":
    "首击确定 from 并留空 to 保持弹层打开；次击排序起止并关闭；已有完整区间时再点会重新开始新区间。",
  "demo.docsD.datePicker.varWeek":
    "增加可点击的 ISO 周数列：单日模式选中周日并触发 onWeekSelect，范围模式直接填入整周并触发 onRangeChange。",
  "demo.docsD.datePicker.when":
    "适合从日历弹层选日期或区间，输出 YYYY-MM-DD 日历字符串。时分用 TimePicker，仅年或月字段用 Input/Select。",
  "demo.docsD.dossier.behContainer":
    "棉纸 PAPER_CARD article 声明 @container；所有网格、时间线轨道、联系与统计分栏只用容器查询变体（@sm/@md/@lg），桌面、手机与纸面共用同一套响应几何。统计条在 @lg 以下 2 列，@lg 起按实际个数排 3–4 列。",
  "demo.docsD.dossier.behPhotoFacts":
    "信头（dossier-plate）直接落在棉纸上、不再套内层面板（paper-optics 光学场由外层 article 统一承担）：行尾 eager Image 证件照、EYEBROW 眉题、text-display 衬线 h1、金色短尺、text-body 职位、text-caption 内联速览事实（年龄/工龄动态计算）与 @md 起的两列等宽联系网格。",
  "demo.docsD.dossier.behPrint":
    "操作行与邮戳带 zjs-print-hide。纸面版式零 print: 间距覆盖、断页控制不带媒体前缀，预览与纸面几何一致，print.css 在两者上同样清除外层卡片壳。根节点无 data-print-source，配 PrintButton 需外层补属性或传 getSource。",
  "demo.docsD.dossier.behTrust":
    "安全边界：headline、statement、facts 文本、contact.html 与统计文本经 dangerouslySetInnerHTML 输出，不可信 HTML 须在宿主层先清洗。",
  "demo.docsD.dossier.exFallbackTitle": "空姓名回退与无邮戳落款",
  "demo.docsD.dossier.exFallbackWhy":
    "letterhead.name 为空时通过 || 在 h1 回退显示 fallbackName；省略 postmark 后整个页尾 footer 不渲染。",
  "demo.docsD.dossier.exSheetTitle": "含操作与邮戳的精简档案纸",
  "demo.docsD.dossier.exSheetWhy":
    '组合信头信息、陈述与 prose/标签分节带，renderProse 接 Markdown htmlMode="allow"，配打印隐藏的操作按钮与落款日期邮戳。',
  "demo.docsD.dossier.inhSheetTypes":
    'DossierSheet 相关的数据与图标类型从包主入口导出；自定义图标组件需接收尺寸 className 与 aria-hidden="true"。',
  "demo.docsD.dossier.inhStandalone":
    "独立接口，className 合并到外层 div；根节点固定带 data-dossier-sheet 供打印样式与选择器定位，其余 DOM 属性不透传。",
  "demo.docsD.dossier.matBands": "EYEBROW 用于信头与紧凑小节眉题，META 用于小节版式内的周期、单位与日期等等宽元信息。",
  "demo.docsD.dossier.matFrag": "PAPER_CARD 与 EYEBROW 由视图直接组合，META 由其内部小节版式用于等宽元信息行。",
  "demo.docsD.dossier.matSummary":
    "棉纸 PAPER_CARD 一张承载全卷，不做盒中盒：开放信头、金线自述引语（text-lead）、用 text-title/text-caption 收敛的 Statistic 数字、Tag 技能标签、细线编号 grid/list 条目（CARD_FLAT 哑光卡仅用于 cards/compact）、时间线轨道与账本 dl 行。字号全部走语义 LEGO 角色（text-display/title/lead/subtitle/body/caption），正文走 .dossier-body 无衬线 --text-sm。宿主操作行在纸上方文档流，落款为墨章。",
  "demo.docsD.dossier.propActions":
    "放在纸页上方右对齐文档流行中的操作节点（非吸顶、不遮信头）；外层自带 zjs-print-hide，放入其中的内容不会打印到纸上。",
  "demo.docsD.dossier.propFallbackName":
    "当 letterhead.name 为空等假值时在衬线 h1 中显示的兜底姓名（letterhead.name || fallbackName）。",
  "demo.docsD.dossier.propIcons":
    "可选的按名覆盖图标映射：Partial<Record<DossierIconName, ComponentType<{ className?: string; 'aria-hidden'?: 'true' }>>>，通过 icons?.[name] ?? DEFAULT_ICONS[name] 逐项覆盖内置默认表（某项为 undefined 时回退到默认图标）。12 个 DossierIconName 名称全部内置默认值：10 个来自 lucide-react 的图标（cake、briefcase、graduation-cap、map-pin、calendar-clock、house、flag、phone、mail、message-circle），外加由 simple-icons 品牌图标包内置提供的品牌标记 github: SiGithub 与 wechat: SiWechat。宿主无需传入 github 或 wechat 图标即可正常渲染——icons 仅用于覆盖某个具体图标（本页 Playground 的自定义 SVG 是可选覆盖演示，并非必填要求）。",
  "demo.docsD.dossier.propPostmark":
    "页尾落款邮戳的日期字符串（如查看日期 YYYY.MM.DD），以一次性盖章动画渲染且对读屏可读、打印隐藏；省略则不输出页脚。",
  "demo.docsD.dossier.propPostmarkLabel": '同时用作信头 § 眉题文字和页尾落款邮戳的 label（默认 "RESUME"）。',
  "demo.docsD.dossier.propRenderProse":
    "自定义 prose 块渲染器，组件以 (html, needsKatex) 调用它，便于宿主接入带公式、图片灯箱的 Markdown 排版。",
  "demo.docsD.dossier.propSheet":
    "包含 letterhead 与 bands 的结构化数据模型，组件自身不解析 HTML 字符串；标记为内联 HTML 的字段须在上游格式化并清洗。",
  "demo.docsD.dossier.propUnits":
    "覆盖年龄、工龄与年限统计的默认单位词（yrs / years）；只传有值的键，避免用显式 undefined 覆盖默认单位。",
  "demo.docsD.dossier.relMarkdown": '作为 renderProse 传入（htmlMode="allow"）渲染可信 HTML 排版、公式与链接。',
  "demo.docsD.dossier.relPostmark": "传入 postmark 时在页尾渲染的印章组件，库内通过 ./paper 子路径导出。",
  "demo.docsD.dossier.relPrint":
    "需配外层 data-print-source 包裹或 getSource 属性使用，因纸面根标记是 data-dossier-sheet。",
  "demo.docsD.dossier.relSealed": "加密解锁包装组件：解锁后内部渲染本视图，并补好 data-print-source 与实时落款日期。",
  "demo.docsD.dossier.varBands":
    "显式 layout 小节独立成 custom 带；有条目的自动节为 narrative 带；连续无条目自动节最多两两并为 compact 带，序号从 01 递增。",
  "demo.docsD.dossier.varBlocks":
    "三种内容块：prose（走 renderProse）、defs（术语与说明列表）与 chips（分组标签）。小节块排在条目前，条目块渲染在各自条目内。",
  "demo.docsD.dossier.varProse":
    "renderProse 可选，调用时把 needsKatex 作为第二参数转发；省略时走默认普通 HTML 路径，两者都要求传入已清洗 HTML。",
  "demo.docsD.dossier.when":
    "把预构建的 DossierSheet 数据渲染成棉纸档案（DossierSheet 是类型，DossierSheetView 是组件），解析由宿主完成；加密信封用 SealedDossier。",
  "demo.docsD.embed.behReferrer":
    'iframe 固定 referrerPolicy="strict-origin-when-cross-origin"，跨域只发送源 origin；外层黑底避免加载期间闪出白色空块。',
  "demo.docsD.embed.behThirdParty":
    "目标地址须允许嵌框（X-Frame-Options 或 CSP frame-ancestors），YouTube 用 /embed/<id> 而非 watch 页；沙箱放开脚本与同源，只嵌入可信平台。",
  "demo.docsD.embed.exEagerTitle": "立即加载与直角内框",
  "demo.docsD.embed.exEagerWhy":
    'lazy={false} 映射 eager 加载，iframeClassName="rounded-none" 去掉内层圆角；用本地页面演示且不改变沙箱策略。',
  "demo.docsD.embed.inhStandalone":
    "独立接口，className 合并到外层 16:9 容器；sandbox、allow 与 referrerPolicy 由组件固定，调用方不能覆盖。",
  "demo.docsD.embed.matNote":
    "外框是固定黑色的 rounded-card 画面底（bg-black、1px border-line），内层 iframe 圆角减去 1px 边框厚度以贴合外角。",
  "demo.docsD.embed.propIframeClass":
    "合并到内层 iframe 默认尺寸与圆角之后的附加类名；传 rounded-none 可去掉内层圆角。",
  "demo.docsD.embed.propLazy":
    "映射原生 iframe 的 loading 属性（lazy 或 eager），由浏览器调度加载而无需 JS 监听，src 从首次渲染即绑定。",
  "demo.docsD.embed.propSrc":
    "可嵌入页面的 iframe URL（播放器嵌入页或任意 iframe 地址），始终绑定到 src，变更会让 iframe 导航到新地址。",
  "demo.docsD.embed.propTitle": "iframe 的 title 属性，供辅助技术识别嵌入内容，必须传入。",
  "demo.docsD.embed.relAudio": "直链音频文件（mp3、opus、wav）请用主题化音频条而非 iframe。",
  "demo.docsD.embed.relHtmlPreview": "预览原始 HTML 片段或生成代码而非外部播放器地址时改用 HtmlPreview。",
  "demo.docsD.embed.relMonitor": "嵌入画面周围需要状态栏或控制外框时改用监视器机壳。",
  "demo.docsD.embed.relVideo": "直链 .mp4/.webm 视频配家族控制条与全屏功能时改用 VideoPlayer。",
  "demo.docsD.embed.varFrame": "只作用于内层 iframe，覆盖默认铺满与圆角；外框边框、黑底井与裁切仍由外层控制。",
  "demo.docsD.embed.varLazy":
    "默认懒加载在接近视口时由浏览器加载；lazy={false} 立即加载适合首屏嵌入。两种模式下 src 均始终绑定。",
  "demo.docsD.embed.varSandbox":
    "sandbox 固定允许脚本、同源、演示与弹窗，未放行表单与顶层跳转；allow 策略允许自动播放、全屏、画中画等媒体能力。",
  "demo.docsD.embed.when":
    "适合第三方平台的可嵌入页面地址（YouTube、bilibili 嵌入链接），带沙箱与原生懒加载；直链音视频文件改用 VideoPlayer 或 AudioPlayer。",
  "demo.docsD.emptyMeta.behCachePrecedence":
    "展开状态由 useCapExpand 管理：收起显示首个引擎徽标与 +N 胶囊，展开渲染其余引擎徽标；未提供 cacheUrl 只隐藏缓存链接。",
  "demo.docsD.emptyMeta.behCacheUrl":
    "有 cacheUrl 时追加新标签缓存链接（compact 为纯图标）；engines、leading、trailing 全空时即使有 score 也返回 null。",
  "demo.docsD.emptyMeta.behGroupHeader":
    "GroupHeader 由 collapsed 与 onToggle 受控，在 h2 内渲染整行按钮（图标、数量、箭头、aria-expanded）；下方行的显隐由宿主控制。",
  "demo.docsD.emptyMeta.behSuggestions":
    'SuggestionsBox 与 Corrections 空数组时返回 null；点击回调传 item.q 查询串而非标题；Corrections 用 dir="auto" 兼容 RTL。',
  "demo.docsD.emptyMeta.behSuggestionsBox":
    "左右翻页按钮固定尺寸常驻，按滚动位置（±2px 阈值）切换 disabled 而不挤动胶囊；点击按可见宽度 80% 平滑滚动翻页。",
  "demo.docsD.emptyMeta.exEnginesTitle": "引擎徽标、+N 折叠与缓存链接",
  "demo.docsD.emptyMeta.exEnginesWhy":
    "五个引擎在缓存前缀下收起为一个徽标加 +3 胶囊，并排对比默认与 compact 缓存入口；点击折叠胶囊展开其余引擎。",
  "demo.docsD.emptyMeta.exNoResultsTitle": "深层空页的恢复状态流转",
  "demo.docsD.emptyMeta.exNoResultsWhy":
    "演示回调驱动的页码变化：第 3 页双按钮、第 2 页仅上一页、第 1 页切换为刷新页按钮（点击刷新会重载页面）。",
  "demo.docsD.emptyMeta.matChips":
    "拼写纠错用琥珀浅底的 CHIP_ACCENT_SOFT 胶囊显得友好醒目，引擎来源则用中性的 CHIP_META 小徽标保持低调。",
  "demo.docsD.emptyMeta.matFrag":
    "来自 @hezhijie0327/zjdesign/styles 的公共平面卡片与胶囊片段，在空态、建议条、纠错与引擎行之间复用。",
  "demo.docsD.emptyMeta.matInfoBar":
    "CARD_FLAT 是无光层无阴影的扁平细边信息条，用于侧栏信息框已作答时比 EmptyState 更轻量的提示。",
  "demo.docsD.emptyMeta.matSummary":
    "材质轻重对应语义：真空页用开放留白 EmptyState，信息框作答用 CARD_FLAT 信息条，纠错用琥珀浅底胶囊，引擎来源用小徽标。",
  "demo.docsD.emptyMeta.propHasInfobox":
    "侧栏是否有信息框；仅影响第 1 页分支（有信息框时显示紧凑提示条而非完整空态），后续页忽略此参数。",
  "demo.docsD.emptyMeta.propOnFirstPage":
    "跳回第 1 页的回调，仅在 pageno > 2 时渲染描边按钮；第 2 页距离第 1 页一步之遥，只保留上一页。",
  "demo.docsD.emptyMeta.propOnPrev": "页码大于 1 时的主按钮上一页回调；第 1 页主按钮改为刷新浏览器而不调用它。",
  "demo.docsD.emptyMeta.propPageno": "当前从 1 开始的页码；pageno === 1 走首页分支，更大页码走深层空页恢复分支。",
  "demo.docsD.emptyMeta.relCards": "空态与分组头周围渲染的各类搜索结果卡片模板。",
  "demo.docsD.emptyMeta.relFlow": "承载 NoResults、GroupHeader 与 EnginesLine 的搜索结果主数据流。",
  "demo.docsD.emptyMeta.relRow": "底部嵌入 EnginesLine 引擎归属与缓存链接的结果行。",
  "demo.docsD.emptyMeta.relSidebar": "侧栏面板；其信息框是否存在决定 NoResults 的 hasInfobox 取值。",
  "demo.docsD.emptyMeta.typesBundle":
    "本页所有组件及 CacheUrlProvider 均从 @hezhijie0327/zjdesign/results 导入；其余兄弟组件的内联参数签名见下方 Types 列表。",
  "demo.docsD.emptyMeta.varEngines":
    "先显示可选得分徽标与首个引擎徽标，其余折叠进 +N 胶囊；支持前后插槽及默认换行、compact 单行、swipe 横滑三种排布。",
  "demo.docsD.emptyMeta.varNoResultsFirst":
    "第 1 页且无信息框时渲染带 SearchX 图标的 EmptyState 与刷新主按钮（调用 window.location.reload() 整页刷新），不使用 onPrev。",
  "demo.docsD.emptyMeta.varNoResultsInfobox":
    "第 1 页有信息框时只渲染 CARD_FLAT 提示条（强调色 Info 图标与无网页结果文案），不渲染完整空态也不给刷新按钮。",
  "demo.docsD.emptyMeta.varNoResultsLater":
    "大于 1 页时显示 EmptyState 及上一页按钮（传了 onPrev 时）和回第一页按钮（pageno > 2 且传了 onFirstPage 时）；无可用回调则不渲染操作按钮。",
  "demo.docsD.emptyMeta.when":
    "搜索结果辅助组件合集：NoResults 空页态、GroupHeader 分组头、SuggestionsBox 建议条、Corrections 纠错与 EnginesLine 来源行；主表列 NoResults，其余签名见 Types。",
  "demo.docsD.engine.behFenceCustom":
    "无自定义 code/pre 时，开放围栏用 highlight={false} 的 CodeCard 渲染在与闭合态一致的壳内即时显示纯文本，高亮器后台预载。",
  "demo.docsD.engine.behMathFreeze":
    "抗卡顿冻结由两个独立层组成（没有模块级语法树缓存，也不缓存元素树）：(1) 按实例分段缓存——src/markdown/blockCache.ts 的 useIncrementalBlocks(content, settled) 通过 useRef 为每个挂载的流式界面各创建一份 StreamBlockCache（createStreamBlockCache 不是模块级单例）。它是追加式行状态机，只扫描 scanPos 之后新完成的行（O(delta) 字符开销，而非每次 tick 对全文做 remarkParse），并以 raw 原文切片加字符偏移 startOffset（{ raw, startOffset }）保存冻结块——块在确认的顶层边界冻结后这两个值不再改变；settled 时仅与精确的 remark splitBlocks 对账一次。(2) 跳过渲染——StreamingMarkdown.tsx 中的 MemoMarkdownBlock 是 React memo 包裹的普通函数组件，直接返回 <Markdown>{raw}</Markdown>，内部没有 useMemo，也没有缓存元素树。React 默认浅比较在 raw（以及 className/components/normalize）属性不变时跳过重渲染，key={block.startOffset} 保持其挂载身份，因此 React 直接复用已渲染的 Markdown（其自身同样经 memo() 包裹）而不再重新解析。",
  "demo.docsD.engine.behReduced":
    "useStreamReveal 仅在未完结、预设非 realtime 且 useMotionAllowed() 为真时开启缓冲；减弱动效或关闭 MotionProvider 时立即返回完整原文。",
  "demo.docsD.engine.behTailClasses":
    "散文开放尾部用 zjs-stream-tail / zj-streaming-tail 在最后文本 ::after 画光标；代码/公式分支在下方 aria-hidden 行渲染 .zjs-inline-caret，打印均隐藏。",
  "demo.docsD.engine.exOpenFenceTitle": "开放代码围栏即时预览",
  "demo.docsD.engine.exOpenFenceWhy":
    "settled={false} 时未闭合的 ts 围栏进入 openTailView 代码分支，用 CodeCard 直接展示纯文本代码并配一颗尾部光标。",
  "demo.docsD.engine.exRealtimeTitle": "realtime 直出预设",
  "demo.docsD.engine.exRealtimeWhy":
    'smoothing="realtime" 跳过缓冲，文本到达即完整显示；因 settled 省略（为 false），尾部光标保持可见直到流结束。',
  "demo.docsD.engine.inhStandalone":
    "两者的 Props 均为独立接口，不转发 ref 也不展开其余 DOM 属性；className 合并到 StreamingBlocks 的外层容器 div。",
  "demo.docsD.engine.propComponents":
    "转发给各冻结分块与开放尾部渲染器的标签组件映射；传入 code 或 pre 也会让开放围栏改用 customCode 路径原地对账。",
  "demo.docsD.engine.propContent":
    "累计的完整 Markdown 前缀：StreamingMarkdown 对其做平滑缓冲揭示，StreamingBlocks 直接把它视为已揭示文本。",
  "demo.docsD.engine.propNormalize": "控制各分块对代码外模型强调标记的规范化；需原样保留源 Markdown 标记时传 false。",
  "demo.docsD.engine.propSettled":
    "标记流已结束：StreamingMarkdown 立即停止缓冲；内部 StreamingBlocks 在已揭示文本追平 content 后才按定稿分块处理。",
  "demo.docsD.engine.propSmoothing":
    "揭示节奏预设：balanced（80ms 目标窗口）、silky（96ms 更柔窗口）或 realtime（0ms 延迟），传给 useStreamReveal。",
  "demo.docsD.engine.relIslands": "冻结分块与开放围栏外壳内部使用的 CodeCard 与图表岛组件。",
  "demo.docsD.engine.relMarkdown": "非流式定稿 Markdown 内容改用 Markdown，无揭示缓冲与尾部光标。",
  "demo.docsD.engine.relStreamdown": "锁定 normalize 开启的 StreamingMarkdown 预设封装，适合 AI 回答气泡。",
  "demo.docsD.engine.typeProps":
    "两个 Props 接口与 SmoothPreset 类型均从 markdown 子路径导出；StreamingBlocks 版本不含 smoothing、增加 showCaret。",
  "demo.docsD.engine.varBalanced":
    "默认预设以 80ms 目标窗口平滑释放字符，16ms 步进并受 120ms 最大延迟硬上限约束，接近上限时自动加速追平。",
  "demo.docsD.engine.varBlocks":
    "直接消费已揭示前缀而不运行 useStreamReveal，适合自带平滑管线的宿主或单独观察分块树结构。",
  "demo.docsD.engine.varCaret":
    "光标显示条件为 (showCaret ?? !settled) && !settled，因此一旦 settled={true}，即使传 showCaret={true} 也不会显示光标。",
  "demo.docsD.engine.varCustomCode":
    "提供自定义 code 或 pre 映射时，开放围栏以补齐闭合符的文本交给 MemoMarkdownBlock 原地对账，同一组件与 key 不重挂载也不触发 Shiki 加载。",
  "demo.docsD.engine.when":
    "Streamdown 背后的两层流式引擎：StreamingMarkdown 用 useStreamReveal 平滑文本，StreamingBlocks 冻结分块并渲染开放尾部；宿主已有平滑结果时可单用后者。",
  "demo.docsD.entity.behAlignLeft":
    'align="start" 时 chips、attributes、stats、actions 行取消 justify-center 改为起点对齐，保留 mt-3 / mt-4 的纵向间距。',
  "demo.docsD.entity.behAvatarMd":
    '使用 size="md" 的 Avatar 且不带居中模式的大圆环；无 src 时按 icon、姓名首字母或默认 UserRound 图标回退。',
  "demo.docsD.entity.behTruncate":
    "start 对齐下名称 h3 单行截断，并放在 min-w-0 flex-1 弹性列内，避免过长组织名或仓库名撑宽头部。",
  "demo.docsD.entity.exCompareTitle": "居中名片与起点对齐实体头部对比",
  "demo.docsD.entity.exCompareWhy":
    '左右使用完全相同的 name、headline、bio，仅右侧传 align="start"，直观对比两种几何布局差异。',
  "demo.docsD.entity.exStartTitle": 'align="start" 实体头部卡',
  "demo.docsD.entity.exStartWhy":
    'ProfileCard 传 align="start" 与 chips 形成实体头部：横向头像与名称在上，左对齐简介与小号标签在下。',
  "demo.docsD.entity.inhBoundary":
    '包已不再导出 EntityCard（有收敛测试拦截）。旧写法只需把组件名替换为 ProfileCard 并加上 align="start"，其余 props 保持不变。',
  "demo.docsD.entity.inhProps":
    "组件与类型均从主入口取 ProfileCard 与 ProfileCardProps；name、avatar、headline、bio、chips、stats、className 等全部属性沿用标准定义。",
  "demo.docsD.entity.propAlign": '切换卡片几何结构："start" 为横向实体头部版式，"center" 为经典居中个人名片版式。',
  "demo.docsD.entity.relAuthor": "强调署名身份与关注关系的人物卡片改用 AuthorCard。",
  "demo.docsD.entity.relProfile": "查看完整的 ProfileCardProps 属性表、默认值与示例请前往正式路由。",
  "demo.docsD.entity.relTag": "chips 数组中的每一项在简介下方渲染为一个 xs 尺寸标签。",
  "demo.docsD.entity.varChips":
    "chips 自动为每项包一层 xs 号 Tag，attributes 则渲染自定义节点插槽；两者可同时放在简介下方并起点对齐。",
  "demo.docsD.entity.varFullApi":
    "除 align 外所有属性与行为都是标准 ProfileCardProps，完整属性说明见 ProfileCard 路由，不设独立的实体组件 API。",
  "demo.docsD.entity.varStart": '横向弹性头部放 size="md" 头像与单行截断的名称角色块，卡片内边距 p-5、文字起点对齐。',
  "demo.docsD.entity.when":
    '组织、仓库或主题头部请用 ProfileCard 的 align="start" 版式（横向头像与截断名称、下方简介与标签）。旧名 EntityCard 已退役；经典个人名片用默认居中版式。',
  "demo.docsD.eventCard.behA11y":
    '可点击卡片在 article 上设 role="button"；description 或 meta 内避免再放按钮或链接，以免形成嵌套交互控件。',
  "demo.docsD.eventCard.behDisc":
    "日期圆章内的日期与月份是真实文字并对读屏可见，环纹装饰衬在 relative z-10 的文字层下方。",
  "demo.docsD.eventCard.behKeys":
    "传入 onClick 后，聚焦卡片按 Enter 或空格会先阻止默认行为（空格不滚屏）再调用 onClick，与原生按钮一致。",
  "demo.docsD.eventCard.exInteractiveTitle": "支持键盘激活的可点击活动卡",
  "demo.docsD.eventCard.exInteractiveWhy":
    "传入 onClick 后获得按钮角色、Tab 聚焦与键盘触发，下方计数器实时展示回调触发次数。",
  "demo.docsD.eventCard.exPassiveTitle": "无点击回调的被动展示卡",
  "demo.docsD.eventCard.exPassiveWhy":
    "不传 onClick 时渲染为普通 article（无按钮角色与抬起）；省略 description、meta 时不留多余间距。",
  "demo.docsD.eventCard.inhStandalone":
    "独立接口，className 合并到根 article；不透传其他 DOM 属性也无 href，需要跳转时在 onClick 中调用宿主路由。",
  "demo.docsD.eventCard.matFrag":
    "卡片、标题与 meta 片段来自 @hezhijie0327/zjdesign/styles；日期圆章另用令牌 CSS 类 paper-postmark。",
  "demo.docsD.eventCard.matInteractive":
    "CARD_HOVER_LIFT 由 CARD 加悬停抬起物理组成，仅用于可点击卡片；减弱动效或 motion-off 时去掉位移但保留纸面光学层。",
  "demo.docsD.eventCard.matPassive":
    "被动卡片使用静态 CARD（bg-surface、paper-optics、border-line、shadow-card）与 CARD_TITLE 字排，不带悬停抬起。",
  "demo.docsD.eventCard.matSummary":
    "被动卡片停留在静态 CARD 纸面上不动；只有传入 onClick 的可执行卡片才获得 CARD_HOVER_LIFT 悬停抬起。",
  "demo.docsD.eventCard.propDay": "邮戳圆章内的主日期大字（粗衬线），作为圆章文本的一部分对读屏器可读。",
  "demo.docsD.eventCard.propDescription":
    "标题下方的弱化说明文字，最多两行截断（line-clamp-2），避免过长摘要破坏网格对齐。",
  "demo.docsD.eventCard.propMeta": "可选元信息行，用 META 样式在简介下方折行排列时间、地点或小标签。",
  "demo.docsD.eventCard.propMonth": "圆章内日期下方的小号大写等宽标签（如 DEC 或本地化短月名），省略则不渲染。",
  "demo.docsD.eventCard.propOnClick":
    '开启完整交互模式（role="button"、tabIndex 0、Enter/空格触发与悬停抬起），回调不带事件参数。',
  "demo.docsD.eventCard.propTitle": "卡片标题，采用 CARD_TITLE 字排并在过长时单行省略号截断。",
  "demo.docsD.eventCard.relAgenda": "需要多场次时间轴与过去/当前状态时改用日程卡。",
  "demo.docsD.eventCard.relModal": "可在 onClick 中打开以承载完整活动详情与报名操作。",
  "demo.docsD.eventCard.relWeather": "同属场景卡家族的另一张被动卡片，同样落在静态 CARD 纸面上。",
  "demo.docsD.eventCard.varInteractive":
    "根节点切换为 CARD_HOVER_LIFT 与手型光标，带按钮角色与键盘激活，适合整卡打开详情或跳转。",
  "demo.docsD.eventCard.varMinimal": "仅 day 与 title 必填；省略 month、description、meta 时不输出对应节点。",
  "demo.docsD.eventCard.varPassive":
    "根节点保持静态 article 与 CARD 纸面，无按钮角色、tabIndex 或悬停抬起，纯作日程展示。",
  "demo.docsD.eventCard.when":
    "适合带邮戳日期章、单行标题与两行简介的活动或发布卡片。整卡可点时才传 onClick，纯展示请省略以保持静态。",
  "demo.docsD.export.behCopyHook":
    "复制通过 CopyButton 解析 CopyValue：函数会先 await 出字符串再写剪贴板；markdown 按 ?? 优先于 markdownUrl，即使传空字符串也算。",
  "demo.docsD.export.behNoMountFetch":
    "挂载时不请求 markdownUrl 也不触发打印：请求包在复制点击才执行的闭包里，打印只在按钮点击时运行。",
  "demo.docsD.export.behPrint":
    "内部 PrintButton 用默认来源选择器（a4 找 [data-print-source]，deck 找 [data-print-deck]），ExportActions 本身不暴露选择器属性。",
  "demo.docsD.export.exInlineTitle": "内联 Markdown 免网络复制",
  "demo.docsD.export.exInlineWhy":
    "markdown 直接提供内存内容，离线或解锁后无落盘文件时也可用；title 用于打印标题与文件名。",
  "demo.docsD.export.exUrlTitle": "点击时拉取的 markdownUrl 与文案定制",
  "demo.docsD.export.exUrlWhy":
    "省略 markdown 时点击复制才请求 markdownUrl 并校验 resp.ok；自定义文案属性覆盖按钮无障碍名称，挂载零请求。",
  "demo.docsD.export.inhStandalone":
    "独立接口，className 合并到外层 TOOLBAR 玻璃胶囊（圆角全圆、print-hide、shrink-0）上；其余 DOM 属性不透传。",
  "demo.docsD.export.matNote":
    "整组放在一枚共享玻璃 TOOLBAR 胶囊（GLASS 配 glass-sheen）里，中间用 TOOLBAR_DIVIDER 细线分隔，内嵌图标 CopyButton 与 PrintButton。",
  "demo.docsD.export.propLabels":
    "文案覆盖：copyLabel 设置复制图标按钮的无障碍名称（默认取语言包 post.copyMarkdown），printLabel、printCloseLabel、printHint 分别转发给 PrintButton 的 label、closeLabel、hint。",
  "demo.docsD.export.propMarkdown":
    "Markdown 字符串或惰性函数（返回字符串或 Promise），点击复制时才解析；非空值（非 nullish）时优先于 markdownUrl。",
  "demo.docsD.export.propMarkdownUrl":
    "点击复制时才请求的 Markdown 地址（通常为同级 index.md）；非 2xx 响应抛出带状态码的 Error，由 CopyButton 给出失败反馈。",
  "demo.docsD.export.propPaperWordmark":
    "原样转发给 PrintButton：paper 选择 a4（默认）或 deck 纸张版式，wordmark 控制打印内容上方是否带品牌字标行。",
  "demo.docsD.export.propTitleBrand":
    "转发给 PrintButton：title（必填）作打印标题与 PDF 文件名基础，brand 作字标文字与小写文件名前缀。",
  "demo.docsD.export.relCopy": "底层复制原语，负责解析异步 CopyValue 与已复制反馈状态。",
  "demo.docsD.export.relDossier": "其 actions 插槽适合放这组玻璃工具胶囊，且组件已自动让操作行在打印时隐藏。",
  "demo.docsD.export.relPrint": "只需要打印且要完整控制选择器与预览参数时直接单用 PrintButton。",
  "demo.docsD.export.varChrome":
    "TOOLBAR 根与 CopyButton 都带 print-hide，导出控件不出现在纸上；内部 PrintButton 的 title 固定取 ExportActions 的 title。",
  "demo.docsD.export.varMarkdownProp":
    "按 markdown ?? 惰性请求 取值：即使传空字符串 '' 也不会去拉 markdownUrl；传函数可把序列化推迟到点击复制时。",
  "demo.docsD.export.varUrlProp":
    "markdown 为 nullish 时复制会拉取 markdownUrl，非 2xx 直接拒绝而非复制错误页；两者都不传会请求空地址失败，因此至少传一个。",
  "demo.docsD.export.when":
    "适合文章或档案页头部把复制 Markdown 与打印组合在一枚玻璃工具胶囊里。内容源用 markdown（字符串或异步函数）或 markdownUrl 二选一提供，按钮自动从纸面隐藏。",
  "demo.docsD.field.behFocus":
    "点击标签时跳过按钮、链接等交互元素，兜底聚焦控件盒内首个可用的 input、textarea 或 contenteditable；Select 等非输入框控件请用自带 id 或 aria-label。",
  "demo.docsD.field.behNativeLabel":
    "标签与控件容器为兄弟节点而非嵌套，放入自带 label 的 Checkbox 不会产生嵌套 label；htmlFor 处理原生聚焦，onClick 补充 contenteditable 与未传 htmlFor 的情况。",
  "demo.docsD.field.exErrorTitle": "必填标记、错误覆盖提示与非法态输入",
  "demo.docsD.field.exErrorWhy":
    '传 error 时以 role="alert" 错误文本替换 hint；子 Input 需自行传 invalid 和与 htmlFor 对应的 id，Field 不会代注入。',
  "demo.docsD.field.exHorizTitle": "横向标签栏与带前后缀输入",
  "demo.docsD.field.exHorizWhy":
    "horizontal 在窄屏保持上下堆叠，sm 起切换为 10rem 标签列；Input 外壳借助控件盒规则撑满剩余宽度。",
  "demo.docsD.field.inhStandalone":
    "独立接口，className 只合并到外层容器 div；children 原样渲染（无 cloneElement），id、invalid、aria-describedby、ref 都需直接传给子控件。",
  "demo.docsD.field.propChildren":
    "渲染在 min-w-0 控件盒内的子控件；控件盒规则会把直接子 span（如 Input 外壳）拉满宽度，提示或错误文字排在下方。",
  "demo.docsD.field.propError":
    '错误文案（danger 色、role="alert"），真值时替换 hint 显示并被读屏播报；但不会自动给子控件设置 aria-invalid。',
  "demo.docsD.field.propHint":
    "无 error 时显示在控件下方的弱色辅助文字；纯视觉文本，若需聚焦时读屏朗读请自行给控件配 aria-describedby。",
  "demo.docsD.field.propHorizontal":
    "sm 及以上切换为 10rem 标签列加自适应控件列，窄于 sm 仍上下堆叠；适合设置表单与筛选栏。",
  "demo.docsD.field.propHtmlFor":
    "原生 label 的 htmlFor，指向子控件 id；省略时（或子控件为 contenteditable）点击标签会主动聚焦控件盒内首个匹配字段。",
  "demo.docsD.field.propLabel": "渲染在自适应宽度 label 内的标签内容；保持简短纯文本有利于无障碍命名与点击聚焦。",
  "demo.docsD.field.propRequired":
    "在标签旁显示 aria-hidden 的 danger 星号；纯视觉标记，原生校验与读屏需要时请把 required 或 aria-required 传给子控件。",
  "demo.docsD.field.relCombobox": "把它的 id 传给 htmlFor，即可让 Field 可见标签关联到内部输入框。",
  "demo.docsD.field.relInput": "单行原生输入，其外层 span 壳可在 Field 控件盒内自然撑满宽度。",
  "demo.docsD.field.relSettings": "左侧说明、右侧开关的偏好设置行请改用 SettingRow 而非 Field。",
  "demo.docsD.field.relTextarea": "根节点自带满宽的多行纯文本输入控件。",
  "demo.docsD.field.varError":
    '以 danger 色 role="alert" 文案替换 hint；完整的错误语义还需自行在子控件上传 invalid 与对应的 aria-describedby。',
  "demo.docsD.field.varHorizontal":
    "sm 以下标签在上、控件占满宽度；sm 起标签进入固定 10rem 左列，右侧放控件及其提示或错误文案。",
  "demo.docsD.field.varRequired": "在标签后追加 danger 色装饰星号，不会为子控件添加 HTML required 校验或 ARIA 属性。",
  "demo.docsD.field.varVertical": "默认纵向节奏：标签、控件、提示或错误依次上下排列，统一 6px（gap-1.5）间距。",
  "demo.docsD.field.when":
    "适合给表单控件加统一标签、提示/错误文案与点击标签聚焦，支持纵向或 sm 起横向布局。左描述右开关的设置行请改用 SettingRow。",
  "demo.docsD.guide.behKeys":
    "每次渲染用新 Map 按 label 出现次数生成 key（字符串步骤取文本，节点步骤取 step-下标），重复文案也不会撞 key，序号始终从 1 递增。",
  "demo.docsD.guide.behOrdered":
    "步骤用语义化 ol/li 有序列表渲染；装饰性等宽序号设 aria-hidden，读屏器直接播报列表序号而不重复读数字。",
  "demo.docsD.guide.exDupTitle": "含重复文案的安全编号步骤",
  "demo.docsD.guide.exDupWhy":
    "两个相同的 Review changes 文案通过出现次数后缀获得不同 key，四步按 01–04 正常编号渲染且不触发重复 key 警告。",
  "demo.docsD.guide.exMinimalTitle": "无导语紧凑指南卡",
  "demo.docsD.guide.exMinimalWhy":
    '省略 lead 不渲染导语段，className="p-4" 经 cn() 覆盖默认 p-6，同时保留 PAPER_CARD 棉纸光学层。',
  "demo.docsD.guide.inhStandalone":
    "独立接口，className 在 PAPER_CARD 与 p-6 基础上经 cn() 合并到根 article（传 p-4/p-5 可收紧内边距）；不转发 ref 也不透传其余 DOM 属性。",
  "demo.docsD.guide.matFrag":
    "来自 @hezhijie0327/zjdesign/styles 的棉纸卡片与标题片段；paper-optics 漫反射光层已内置在 PAPER_CARD 中。",
  "demo.docsD.guide.matSteps":
    "CARD_TITLE 标题、弱色导语与 text-sm 墨色正文配琥珀等宽序号构成安静的阅读层级，不加提示块彩底、竖条或玻璃。",
  "demo.docsD.guide.matSummary":
    "使用暖棉纸 PAPER_CARD（bg-paper、paper-optics、shadow-card）而非象牙色 surface CARD，把桌面上的说明页与面板小组件区分开；分步之间用留白不用横线。",
  "demo.docsD.guide.propLead": "标题与步骤列表之间的可选导语段落；省略或为空值时不渲染。",
  "demo.docsD.guide.propSteps": "在 ol 中按顺序渲染的步骤节点，左侧为基线对齐的强调色序号；传空数组仍渲染空 ol。",
  "demo.docsD.guide.propTitle": "用 CARD_TITLE 共享字排片段渲染的 h3 指南标题。",
  "demo.docsD.guide.relAgenda": "步骤按具体时刻发生并需当前/过去状态时改用日程卡。",
  "demo.docsD.guide.relPaperSheet": "需要更大尺寸纸页、胶带与横线文具样式时参考 PaperSheet。",
  "demo.docsD.guide.relSteps": "交互式多阶段流程的进度指示请用步骤条，而非静态清单卡。",
  "demo.docsD.guide.relTag": "在步骤 ReactNode 内组合小标签可标注难度或类别。",
  "demo.docsD.guide.varDefault": "在带内边距的棉纸上组合必填标题与步骤，配可选导语和无边线的步骤间距（space-y-2.5）。",
  "demo.docsD.guide.varDuplicates":
    "重复字符串 label 在 key 中追加出现次数后缀，保证全部步骤渲染且不撞 key；节点步骤则以 step-下标为基准。",
  "demo.docsD.guide.varNumbers":
    "自动生成两位补零序号（01、02…），以 aria-hidden 等宽强调色显示；步骤文案里不必再手写数字以免重复。",
  "demo.docsD.guide.when":
    "适合简短的编号操作说明（快速上手、检查清单、排障步骤），以无分隔线的棉纸呈现。按时刻排程用 AgendaCard，实时流程进度用 Steps。",
  "demo.docsD.imgFail.behAria":
    '失败占位块按 alt 切换无障碍语义：alt 非空时带 role="img" 与 aria-label，为空时设 aria-hidden；默认 ImageOff 图标装饰性隐藏避免重复播报。',
  "demo.docsD.imgFail.behChained":
    "原生事件先更新内部状态再链式调用方回调：onLoad 先标记已加载并清除超时计时器再调 onLoad(event)，onError 先标记失败再调 onError(event)。",
  "demo.docsD.imgFail.behDelegate":
    "非 React HTML（Prose、deck 岛等）可用 ./media 的 delegateImgFallback 接管已有 DOM 图片或 FailedImage 原语；React 树内直接用 Image 而非内联 onerror 脚本。",
  "demo.docsD.imgFail.behFadeSlot":
    "默认 fade=true 时图片加载完成前为 opacity-0，只隐像素不撑尺寸；请通过 className 或宽高属性给出明确尺寸以避免加载前塌成 0 大小。",
  "demo.docsD.imgFail.exCaptionHideTitle": "失败显示 alt 文字与完全隐藏对比",
  "demo.docsD.imgFail.exCaptionHideWhy":
    '左侧 caption=true 在图标下方显示 alt 且容器带 role="img"；右侧 hideOnError 返回 null，整组只剩一个失败占位节点。',
  "demo.docsD.imgFail.exCustomFailTitle": "自定义失败图标与占位尺寸",
  "demo.docsD.imgFail.exCustomFailWhy":
    "src 传空串立即进入失败态且不发起网络请求，无需等待超时即可展示自定义 fallback 图标与 fallbackClassName 尺寸。",
  "demo.docsD.imgFail.inhNative":
    "继承 img 原生属性并重新声明 src、onLoad、onError；width、srcSet、style、data-* 只展开到正常 img 上，失败占位 span 不透传。className 也只作用于正常 img。",
  "demo.docsD.imgFail.inhRef":
    "ref 通过 mergedRef 与内部加载追踪组合（支持函数 ref 或 RefObject，组件直接接收 ref 属性）；className 管正常图，失败占位块样式请用 fallbackClassName。",
  "demo.docsD.imgFail.matFragNote":
    "来自 @hezhijie0327/zjdesign/styles 的公共失败媒体底色片段，由 Image 的失败槽与 FailedImage 共同使用。",
  "demo.docsD.imgFail.matNote":
    "失败槽使用 MEDIA_FAILED 令牌底色加 fallbackClassName，呈现不透明纸面而非浏览器裂图图标；正常图片使用 object-fit 与 dur-base 透明度过渡。",
  "demo.docsD.imgFail.propCaption":
    "为真且 alt 非空时在失败图标下方显示 alt 文字，适合文章配图告知读者哪张图未能加载。",
  "demo.docsD.imgFail.propEager":
    '将 loading 映射为 eager 或 lazy（默认 lazy），decoding 默认 async；显式 loading 优先于 eager，LCP 大图可透传 fetchPriority="high"。',
  "demo.docsD.imgFail.propFade":
    "正常图片加载完成后以 dur-base 过渡从 opacity-0 淡入到 100；传 false 可立即显示渐进解码像素。",
  "demo.docsD.imgFail.propFallback":
    "替换默认 16px ImageOff 图标的自定义占位节点，渲染在失败块内部（装饰性图标请自行带 aria-hidden）。",
  "demo.docsD.imgFail.propFallbackClass":
    "合并到失败占位 span 上的类名；建议与正常图保持一致的宽高与圆角类，确保切换到失败块时几何不变、不引发布局跳动。",
  "demo.docsD.imgFail.propFit": "选择正常图片的填充方式：默认 object-cover 铺满裁切，或 object-contain 完整容纳。",
  "demo.docsD.imgFail.propGrace":
    "可选请求挂起超时毫秒数：仅在请求真正开始（loadstart、在途 currentSrc 或已缓存完成）后计时，未启动的懒加载图不计时；省略则不超时。",
  "demo.docsD.imgFail.propHideOnError": "失败时直接返回 null 而不渲染失败占位块；仅在周围布局已能保住槽位时使用。",
  "demo.docsD.imgFail.propLoading": "显式原生 loading 值（eager 或 lazy），优先级高于 eager 布尔值。",
  "demo.docsD.imgFail.propSrc":
    "可选图片 URL；为空或 undefined 立即显示失败块。src 变化在渲染期间同步重置失败态，新地址不会卡在旧的失败占位上。",
  "demo.docsD.imgFail.relFailedImage": "纯展示失败占位块的原语，适合已知失败或静态回退位置。",
  "demo.docsD.imgFail.relImgMedia": "内置方形 Image 失败槽几何的媒体磁贴组件。",
  "demo.docsD.imgFail.relLightbox": "为正常显示的图片补充画廊缩放与查看控件。",
  "demo.docsD.imgFail.relProgressive": "基于 Image 原子与失败管线的缩略图到原图两阶段加载器。",
  "demo.docsD.imgFail.varCustomFail":
    "定制失败块内容：fallback 替换默认图标，caption 在 alt 非空时把 alt 文字加在图标下方。",
  "demo.docsD.imgFail.varDefaultFail":
    "加载出错或初始 src 为空时渲染 MEDIA_FAILED 占位块与 16px ImageOff 图标（空 src 直接初始化为失败、不发请求）。",
  "demo.docsD.imgFail.varFade":
    "控制正常图片展示：fit 设定 object-fit，fade 控制加载前透明度，eager/loading 决定原生加载时机。",
  "demo.docsD.imgFail.varHide": "失败时从 DOM 完全移除（返回 null）；如需避免回流，占位尺寸须由调用方外层自行保留。",
  "demo.docsD.imgFail.when":
    "需自动失败回退的图片用主入口 Image 原子（以 fallback、fallbackClassName、caption 定制占位）；独立已知失败块用 ./media 的 FailedImage，旧名 FallbackImage 已退役。",
  "demo.docsD.input.behControlled":
    "不维护内部值状态：受控传 value 配 onChange，非受控只传 defaultValue；受控 value 既无 onChange 又无 readOnly 会触发 React 警告。",
  "demo.docsD.input.behFocus":
    "聚焦环与强调边框由外层壳层通过 focus-within 呈现；focus-within:hover:border-accent 确保鼠标悬停时焦点边框仍优先于中性悬停。",
  "demo.docsD.input.behReadOnly":
    "prefix 与 suffix 是不阻断指针事件的普通弱色 span 容器；装饰图标加 aria-hidden，可点击动作节点自带清晰标签。",
  "demo.docsD.input.exAffixTitle": "域名前后缀与图标前缀",
  "demo.docsD.input.exAffixWhy":
    "前后缀与输入文字在同一 focus-within 壳内基线对齐；className 的 w-full 拉满外壳，size-4 图标继承弱色。",
  "demo.docsD.input.exMonoTitle": "等宽大写验证码输入",
  "demo.docsD.input.exMonoWhy":
    "inputClassName 只作用于内层 input 的字距与等宽字体，className 控制外壳宽度；maxLength、inputMode 原生透传。",
  "demo.docsD.input.exStateTitle": "实时非法态与只读字段",
  "demo.docsD.input.exStateWhy":
    "由宿主状态推导 invalid 应用错误样式与 aria-invalid 并配外部错误说明；下方对比 readOnly 可选中不可编辑。",
  "demo.docsD.input.inhClass":
    "className 合并到外层 span INPUT 壳上（传 w-full 撑满列宽），inputClassName 合并到内层 input；输入文字字体随壳层继承。",
  "demo.docsD.input.inhNative":
    "继承 InputHTMLAttributes 并剔除同名 prefix、suffix；name、value、defaultValue、type、placeholder、autoComplete、required、aria-*、data-* 等其余原生属性透传至内层 input。",
  "demo.docsD.input.inhRef":
    "forwardRef 将 ref 直接指向内层原生 input 而非外层 span 壳，可直接调用 focus() 等原生方法。",
  "demo.docsD.input.inhType":
    "不强制设置 type，浏览器默认 text；需要邮箱、密码或搜索原生键盘时显式传对应 type。专用搜索框优先用 SearchBox。",
  "demo.docsD.input.matFocus":
    "仅 invalid 为假时合并 INPUT_FOCUS_WITHIN，保证非法态只呈现 INPUT_INVALID 的危险色聚焦样式而不与琥珀聚焦环混色。",
  "demo.docsD.input.matFrag":
    "来自 @hezhijie0327/zjdesign/styles 的字段片段；常规表单直接用 Input props，只有自建字段壳层时才手动组合这些片段。",
  "demo.docsD.input.matShell":
    "INPUT 提供 field-optics 凹陷层、圆角边框、颜色过渡与禁用态的指针屏蔽和降透明——只过渡颜色，不动几何或滤镜。",
  "demo.docsD.input.matSummary":
    "凹陷纸面字段材质（field-optics、bg-surface）而非玻璃或凸起卡片；聚焦时琥珀光环在外壳亮起，标签与阅读文本位于光学层外。",
  "demo.docsD.input.propInputClass":
    "只合并到内层原生 input 的类名，用于文字对齐、等宽字距或大小写样式，不改变外壳内边距与宽度。",
  "demo.docsD.input.propInvalid":
    "为真时应用 INPUT_INVALID 错误边框与聚焦环并在内层 input 设置 aria-invalid；错误文案需配合 Field error 或外部文本。",
  "demo.docsD.input.propPrefix":
    "壳内位于输入框之前的前缀槽（图标、@、货币符号），弱色且 shrink-0，让输入区保持弹性宽度。",
  "demo.docsD.input.propSuffix":
    "位于输入框之后的后缀槽（单位、域名后缀或小动作），同在 focus-within 壳内并使用弱色槽位样式。",
  "demo.docsD.input.relCombobox": "需要打字同时筛选下拉选项列表时改用组合框。",
  "demo.docsD.input.relField": "包裹后可补充可见标签、必填标记及通过 id 关联的提示或错误文案。",
  "demo.docsD.input.relSearch": "需要 TipTap 编辑、搜索建议或快捷键提示的搜索场景改用 SearchBox。",
  "demo.docsD.input.relTextarea": "同一 INPUT field-optics 材质上的多行输入框。",
  "demo.docsD.input.varAffix": "在文字同一基线上渲染弱色前后缀槽位，适合 @ 用户名、URL 域名或计量单位。",
  "demo.docsD.input.varBasic":
    "原生 input 外包 h-10 field-optics 字段壳；请配 Field 可见标签或 aria-label 提供无障碍名称。",
  "demo.docsD.input.varDisabled":
    "disabled 让外壳屏蔽指针并降透明、input 同步禁用；readOnly 不可编辑但文字仍可选中复制。",
  "demo.docsD.input.varInvalid": "将外壳切换为危险色边框与聚焦环并输出 aria-invalid；错误边框优先于普通悬停态。",
  "demo.docsD.input.when":
    "适合姓名、邮箱、域名、密钥等单行表单值，在原生 input 外保留自动填充与表单语义并套凹陷 INPUT 壳。聊天、搜索建议或富文本输入请用 Composer、SearchBox 或 TipTapEditor。",
  "demo.docsD.islands.behGeometry":
    "纯文本与高亮态共用一致的 .code-card 壳、头栏与正文几何，高亮就绪不跳高度；HTML 走 240 条缓存，主题切换靠 CSS 变量过渡。",
  "demo.docsD.islands.behHighlighter":
    "经 useSyncExternalStore 订阅共享高亮器，语言受支持即副作用预载（即使 highlight={false}），就绪前渲染纯文本 pre/code。",
  "demo.docsD.islands.behMermaidGeo":
    "MermaidBlock 懒加载 mermaid 于纸卡，默认浮动玻璃 TOOLBAR 操作条（fullFeatured 改纸头栏加折叠），重渲染保留旧图、失败降级 CodeCard 并支持灯箱。GeoBlock 本地渲染 geojson/topojson 为 SVG，默认叠内置陆地（-nobasemap 除外），零瓦片请求。",
  "demo.docsD.islands.behPeer":
    "mermaid 与 three 作为可选 peer 依赖经动态导入隔离懒加载，未用到对应块时包体零负担；GeoBlock 本地投影不引入瓦片地图运行时。",
  "demo.docsD.islands.behPlantStl":
    "PlantUmlBlock 接近视口才请求外部 PlantUML 图片，先显骨架屏、失败回退 CodeCard；StlBlock 分配 WebGL 前先校验 STL、失败回退 CodeCard，离屏停帧、关动效静止。",
  "demo.docsD.islands.exReadOnlyTitle": "文件名标签与纯文本免复制",
  "demo.docsD.islands.exReadOnlyWhy":
    "头栏左侧显示 filename 替代语言标签，highlight={false} 固定纯文本渲染，noCopy 去掉复制按钮。",
  "demo.docsD.islands.exWrapTitle": "纯文本语言开启软换行",
  "demo.docsD.islands.exWrapWhy":
    'lang="text" 不在 Shiki 支持列表中永不着色，wrap 开启软换行与任意字符折行并关闭横向滚动。',
  "demo.docsD.islands.inhStandalone":
    "独立接口，className 合并到外层 .code-card div 上；组件自带默认 my-3 外边距（紧凑堆叠里可传 my-0 覆盖），不透传其余 DOM 属性也不转发 ref。",
  "demo.docsD.islands.propCode": "源代码文本：纯文本态原样显示，高亮态经规范化后的语言映射交给 Shiki 着色。",
  "demo.docsD.islands.propFilename":
    "覆盖头栏默认标签（小写语言名或 text）的文件名文字，在截断 span 中显示并带 title 提示。",
  "demo.docsD.islands.propHighlight":
    "在语言受支持且共享高亮器就绪后渲染 Shiki 着色 HTML；传 false 即使已预载也保持纯文本渲染。",
  "demo.docsD.islands.propLang":
    "围栏语言标记（自动转小写）；仅命中 CODE_LANGS 且非 text/空值时高亮，未知语言保持纯文本但头栏仍显示该标签。",
  "demo.docsD.islands.propNoCopy": "省略头栏的 CopyButton（默认带本地化复制文案、复制 code 内容），适合只读引用片段。",
  "demo.docsD.islands.propWrap": "开启长行软换行而非横向滚动，对纯文本 pre 与高亮后的行结构同时生效。",
  "demo.docsD.islands.relEngine": "流式分块引擎在开放代码围栏阶段用 highlight={false} 的 CodeCard 渲染。",
  "demo.docsD.islands.relHighlighter": "查看支持的语言列表、Shiki 引擎与主题配置细节。",
  "demo.docsD.islands.relMarkdown": "通过围栏映射把代码块分发到 CodeCard 及图表、三维模型岛组件。",
  "demo.docsD.islands.relModel": "用于带海报门控的交互式 WebGL 三维模型查看。",
  "demo.docsD.islands.typeGeo":
    "GeoBlock 的 lang 按约定取 geojson、topojson 或对应 -nobasemap 变体（类型标 string），code 为原始 JSON 围栏内容。",
  "demo.docsD.islands.typeMermaid":
    "MermaidBlock 必填 chart，另有 fileName、label、lightbox、copyable、fullFeatured、defaultExpand、zoomable、bare、className 与 isDark；lightbox 控制灯箱放大，bare 去掉卡片外壳用于幻灯片。",
  "demo.docsD.islands.typePlant":
    "PlantUmlBlock 接收 code（PlantUML 源码）与可选 label；label 为非空字符串时作为图片 alt，否则回退内置 ai_figure 文案。",
  "demo.docsD.islands.typeStl": "StlBlockProps 只声明 code（ASCII STL 源码字符串），没有 className 或 label 属性。",
  "demo.docsD.islands.varFilename": "把头部语言标签换成文件名，并可配合 noCopy 隐藏复制入口，代码高亮照常工作。",
  "demo.docsD.islands.varHighlight":
    "默认 highlight=true 在高亮器就绪后无跳动替换为着色代码；highlight={false} 固定纯文本，用于流式未闭合围栏。",
  "demo.docsD.islands.varIslands":
    "同页其他图组件直接消费围栏字符串：MermaidBlock（chart）、GeoBlock（code、lang）、StlBlock（code）、PlantUmlBlock（code、label），签名见下方 Types。",
  "demo.docsD.islands.varWrap": "把正文容器从横向自动滚动改为隐藏溢出，并为 pre、code 与 .line 元素加上自动换行。",
  "demo.docsD.islands.when":
    "本页展示 Markdown 围栏分发的五种块组件：CodeCard、MermaidBlock、GeoBlock、StlBlock 与 PlantUmlBlock。脱离正文单独展示代码直接用 CodeCard；图文与代码围栏混排用 Markdown。",
  "demo.docsD.markdown.behMath":
    "仅当文本含 $$ 记号（含未闭合）或 math 代码围栏时懒加载 KaTeX 插件与样式；行内公式只认 $$..$$（单个 $ 保持字面），清洗在 KaTeX 渲染之前执行。",
  "demo.docsD.markdown.behSlug":
    "rehypeHeadingIds 位于 rehype 链末端（清洗与公式之后、streamChars 之前），用与 extractToc 一致的 slug 规则生成去重 id，目录锚点与标题精确对应。",
  "demo.docsD.markdown.behTableMemo":
    "表格映射按标签字符串值而非 labels 对象引用 memo，家族映射按 codeWrap/lightbox memo；行内 labels={{}} 安全，但自定义 components 对象建议用 useMemo 固定引用。",
  "demo.docsD.markdown.behTableTd":
    'th/td 丢弃原 className 改用 MD.th/MD.td，其余属性（colSpan、align 等）照常透传；htmlMode="allow" 下的原生 table 同样进入 MarkdownTable。',
  "demo.docsD.markdown.exHtmlTitle": "HTML 默认转义与 allow 白名单对比",
  "demo.docsD.markdown.exHtmlWhy":
    '两列输入同一字符串：默认 escape 把 <u>、<mark> 显示为字面源码；htmlMode="allow" 按白名单把它们渲染成真实标签。',
  "demo.docsD.markdown.exTableTitle": "表格文案、转义竖线与代码软换行",
  "demo.docsD.markdown.exTableWhy":
    "labels 定制表格复制胶囊文案，GFM 冒号控制列对齐，单元格内 \\| 作为字面竖线保留而不拆成新列。",
  "demo.docsD.markdown.inhStandalone":
    "独立接口，组件经 memo 包装且不转发 ref；className 应用在根包装 div 上（lightbox 开启时包在 LightboxRoot 内），style、data-* 等额外 DOM 属性不透传。",
  "demo.docsD.markdown.propChildren":
    "待渲染的 Markdown 源字符串；类型必须是 string 而非 ReactNode，按字符串值做 memo 比较。",
  "demo.docsD.markdown.propCodeWrap": "使用软换行变体的家族映射构建渲染树，让代码围栏长行软换行而非横向滚动。",
  "demo.docsD.markdown.propComponents":
    "与家族映射浅合并的标签渲染覆盖（后者覆盖前者）；若覆盖 table 会替换掉默认 MarkdownTable 外壳与复制功能，除非你自行渲染它。",
  "demo.docsD.markdown.propHtmlMode":
    '原生 HTML 策略："escape" 把行内 HTML 变文本、块级 HTML 变代码块；"allow" 经 rehype-raw 并按内置 sanitize 白名单清洗渲染。',
  "demo.docsD.markdown.propLabels": "自定义表格复制胶囊的静止与已复制文案，省略字段回退到内置语言包。",
  "demo.docsD.markdown.propLightbox":
    "外包一层内置 LightboxRoot 并切换为支持灯箱的映射，让正文图片与图表作为同一画廊打开。",
  "demo.docsD.markdown.propLightboxLabels": "转发给内部 LightboxRoot 的无障碍文案覆盖，仅在 lightbox 开启时生效。",
  "demo.docsD.markdown.propNormalize":
    "清理代码外 ** 强调内侧的多余空白（解析前与 remark 阶段）避免 CJK 空格导致加粗失效；代码内容原样保留。",
  "demo.docsD.markdown.propStreamChars":
    "通过 rehypeStreamChars 把正文逐字包进淡入 span；定稿块保持关闭，生产级 AI 流式输出请用 Streamdown。",
  "demo.docsD.markdown.relProse": "输入已是 HTML 而非 Markdown 字符串时，用 Prose 承载编辑排版样式。",
  "demo.docsD.markdown.relStreamdown": "面向实时 LLM 输出的流式渲染预设，带分块冻结与可见开放尾部。",
  "demo.docsD.markdown.relTables": "查看 GFM 对齐、转义竖线及 remark 扩展插件链的详细说明。",
  "demo.docsD.markdown.relToc": "用 extractToc 提取一致的大纲并渲染 TableOfContents 目录轨。",
  "demo.docsD.markdown.varAllow":
    "仅限可信编辑内容：移除 remarkHtmlFallback，启用 rehype-raw 并按 sanitize 白名单把允许的文章标签渲染为元素。",
  "demo.docsD.markdown.varEscape":
    "面向不可信模型文本的默认安全策略：原生 HTML 不执行，行内标签显示字面文本、块级 HTML 显示为代码块。",
  "demo.docsD.markdown.varLabelsWrap": "组合自定义表格复制文案、代码软换行与 components 传入的按标签覆盖。",
  "demo.docsD.markdown.varLightbox":
    "把正文图片与带 data-zjs-figure 的图块绑进一个按文档顺序排列的 LightboxRoot 画廊，可自定义按钮文案。",
  "demo.docsD.markdown.when":
    "定稿文档 Markdown 渲染器，带家族字排、表格、Callout 与代码岛映射；适合静态或已完成文本，实时 token 流请用 Streamdown 或 StreamingMarkdown 避免逐拍全文重解析。",
  "demo.docsD.model.behAutoRotateMotion":
    "动态与自转接线：OrbitControls 在创建时一次性配置 enableDamping=true、dampingFactor=0.08、autoRotateSpeed=1.2，初始 controls.autoRotate = motionAllowedRef.current && autoRotateRef.current。motionAllowedRef.current 为 true 时，tick 设置 controls.autoRotate = autoRotateRef.current（即 prop 值，默认 true），执行 controls.update() 与 renderOnce() 并排下一帧；kick()（在 inView/motionAllowed/autoRotate 变化、重置视角及初始化时调用）设置 controls.autoRotate = motionAllowedRef.current && autoRotateRef.current 并调度加渲染一次。拖拽暂停自转不是靠把 autoRotate 属性在拖动中关掉、松手再恢复——ModelViewer 没有为自转注册 OrbitControls 的 start/end 拖拽监听器。而是由 OrbitControls.update() 用其内部状态自行门控：'if (this.autoRotate && this.state === _STATE.NONE)' 满足才执行 _rotateLeft(...)，因此拖拽期间 this.state 为 ROTATE 等非 NONE 状态时内部直接跳过自转，尽管 controls.autoRotate 仍为 true，松手状态回到 NONE 后恢复。减少动态或 MotionProvider 关闭时，tick 的 !motionAllowedRef.current 分支把 controls.autoRotate 设为 false，执行一次 controls.update() 与 renderOnce() 后直接返回（不再 requestAnimationFrame，循环停驻）；controls 的 change 监听器只在 !motionAllowedRef.current 时调用 renderOnce()，因此手动拖动轨道仍可按需重绘。",
  "demo.docsD.model.behInView":
    "视口门控与 in-view ref：useInView({ rootMargin: '200px', once: false }) 提供 inView，并在每次渲染时同步进 inViewStateRef（inViewStateRef.current = inView）。副作用在 (inView || explicitLoad) && activated 满足时把 mounted 置 true——一旦为 true 便保持挂载，滚出视口不会卸载 WebGL，暂停发生在 rAF 循环层。带海报且未设 autoLoad 时 activated 初始为 false，点击 Load 才同时设置 explicitLoad=true 与 activated=true；无海报时 autoLoad 默认 true，但 mounted 仍需等到 inView 为真（200px rootMargin 内）才置 true。离屏循环门控读取的是 inViewStateRef.current（不是 visibleRef——ModelViewer 中不存在 visibleRef）：tick 一进入就执行 if (disposed || !inViewStateRef.current) return 提前返回（不渲染也不排帧），schedule() 与 kick() 同样要求 inViewStateRef.current 为真才调用 requestAnimationFrame，因此离屏舞台停止排帧，重新滚入视口时由 kick() 恢复调度。",
  "demo.docsD.model.behLoaderRetry":
    "激活后动态加载 three 与对应格式加载器，就绪前盖不挡指针的骨架屏；失败时内嵌重试按钮递增 attempt 干净重跑加载，清理函数释放渲染器、控制器与几何体等 GPU 资源。",
  "demo.docsD.model.exFormatGateTitle": "无扩展名地址指定显式格式",
  "demo.docsD.model.exFormatGateWhy":
    '为无扩展名地址显式传 format="stl"，配合 poster 与 autoLoad={false}，让格式选择在用户点击加载后依然明确。',
  "demo.docsD.model.exPosterGlbTitle": "GLB 海报门控延迟分配 WebGL",
  "demo.docsD.model.exPosterGlbWhy":
    "传入 poster 且省略 autoLoad 时初始只显示海报图与加载按钮，点击前不下载 three.js 也不拉取模型文件。",
  "demo.docsD.model.inhStandalone":
    "独立接口，className 合并到默认 aspect-video 的根 div（可用 aspect-square 等覆盖比例），根节点固定带 data-model-viewer；无 onError 属性，失败重试界面内置。",
  "demo.docsD.model.matFrag":
    "来自 @hezhijie0327/zjdesign/styles 的标准玻璃片段，也是组件唯一直接导入的片段，用于舞台浮动工具条。",
  "demo.docsD.model.matSummary":
    "舞台底用跟随主题的 bg-surface-2/40 与 border-line 而非固定深色；就绪后控件放在右下角 GLASS 圆胶囊与玻璃变体按钮中（重置与放大），在亮、暗、纯黑外观档自动换色。",
  "demo.docsD.model.matToolbar":
    "标准玻璃 GLASS（比菜单 GLASS_STRONG 更通透）做成圆角全圆胶囊浮在画布右下方，放玻璃变体的重置与放大图标按钮。",
  "demo.docsD.model.propAlt":
    "用于海报图片 alt 和灯箱条目的无障碍标签；省略时回退为本地化内置文案 t('model_viewer_label') 而非截取文件名。",
  "demo.docsD.model.propAutoLoad":
    "激活覆盖参数，解析规则为 autoLoad ?? !poster。源码实测大坑：绝不要在无 poster 时传 autoLoad={false}——海报门控分支只有在 poster && !activated 时才显示加载按钮，而激活副作用又要求 activated 为真才加载；两者都落空时既不加载也不给按钮，会永远停在 Skeleton 占位上。正确做法是保持 autoLoad 默认省略，或给 autoLoad=false 配上 poster。",
  "demo.docsD.model.propAutoRotate":
    "空闲自转开关；按 controls.autoRotate = motionAllowed && autoRotate 生效，系统减弱动效或关闭 MotionProvider 时自动停转。",
  "demo.docsD.model.propFormat":
    "显式加载器格式（glb、gltf、stl 或 obj），用于无扩展名或带签名的 CDN 地址；省略时按 src 后缀推断并兜底 glb。",
  "demo.docsD.model.propLightbox":
    '就绪后在浮动工具条显示 Maximize2 放大按钮，点击打开懒加载 LightboxViewer 并以 kind="model" 条目全屏轨道查看。',
  "demo.docsD.model.propPoster":
    "WebGL 启动前展示的封面图 URL（contain 完整不裁切，配居中加载按钮）；提供 poster 时 autoLoad 默认变为 false。",
  "demo.docsD.model.propSrc":
    "模型资源 URL；src 变化在渲染期间同步重置激活状态为 autoLoad ?? !poster，带封面的模型回到封面门控。",
  "demo.docsD.model.relHtmlPreview": "运行自定义 three/WebGL HTML 代码片段的沙箱预览，区别于模型文件加载。",
  "demo.docsD.model.relIslands": "包含 StlBlock 的 Markdown 围栏图块，适合正文内嵌 STL 源码并保留代码回退。",
  "demo.docsD.model.relLightbox": "本组件放大按钮打开的目标查看器，提供更大的模型交互舞台。",
  "demo.docsD.model.relMonitor": "三维或画布视口需要配外围控制横条与状态栏时的哑光外框。",
  "demo.docsD.model.varFormat":
    "显式 format 覆盖按 URL 后缀推断的逻辑（适合无扩展名签名链接）；省略时后缀未知则按 glb 处理。",
  "demo.docsD.model.varLightbox": "为真时右下玻璃工具条除重置视角外还带放大按钮打开模型灯箱；传 false 只保留重置按钮。",
  "demo.docsD.model.varPosterGate":
    "有 poster 且未传 autoLoad 时把 WebGL 与模型下载推迟到点击加载之后；无 poster 舞台默认直接自动加载。",
  "demo.docsD.model.varRotate":
    "仅在动效允许且舞台在视口内时自转（速度 1.2）；拖动期间由 OrbitControls 的空闲状态判断自动暂停，无需开关 autoRotate。",
  "demo.docsD.model.when":
    "懒加载 three.js 的三维轨道舞台，支持 glTF/GLB、STL、OBJ 模型，带海报门控、重置视角与灯箱放大；three 为可选 peer 仅在激活后加载。Markdown 内嵌 STL 围栏请用 StlBlock。",
  "demo.docsD.monitor.behFitAttrs":
    "非拟合根节点带 data-fullscreen 与 MONITOR_FRAME；拟合模式外层为 data-aspect-box 居中弹性盒，内层卡片带 data-frame-aspect 并写入算好的井高。",
  "demo.docsD.monitor.behFitResize":
    "ResizeObserver 同时监听父容器与已挂载的各横条，页签折行或徽标变高时自动重算井高避免溢出；不支持时回退 window resize 监听。",
  "demo.docsD.monitor.behSeams":
    "横条保持透明底配细分割线（上或下 border-line），让一整块连续的 MONITOR_FRAME paper-optics 底纹贯通机壳而不出现分条色带。",
  "demo.docsD.monitor.exCompactTitle": "紧凑密度的状态栏与控制栏",
  "demo.docsD.monitor.exCompactWhy":
    '采用 density="compact" 较矮的横条高度并挂载状态与控制插槽，透明接缝下仍是贯通的机壳纸面光层。',
  "demo.docsD.monitor.exFitTitle": "4:3 整数像素画面井拟合",
  "demo.docsD.monitor.exFitWhy":
    "在有固定高度的 h-64 弹性父盒内扣除 compact 横条高度后，把黑色画面井拟合成精确 4:3 的整数像素尺寸。",
  "demo.docsD.monitor.inhMobileSheet":
    '本页搭配的 MobileSheet：传 title 渲染带关闭按钮的吸顶 PanelHeader；默认 variant="menu" 用强玻璃 SHEET，variant="content" 用棉纸，Escape 按共享浮层栈关闭。',
  "demo.docsD.monitor.inhStandalone":
    "独立接口：className 合并到机壳卡片（拟合模式下是内层卡片而非外层 data-aspect-box），mediaClassName 合并到画面井 div，必填 children 放在画面井内。",
  "demo.docsD.monitor.inhTypesMobile":
    "搭配的 MobileSheetProps 从包主入口导出并见下方 Types；本页示例由控制栏按钮触发打开 MobileSheet。",
  "demo.docsD.monitor.matFrag":
    "来自 @hezhijie0327/zjdesign/styles 的监视器机壳片段，保证光场连续与画面井干净；搭配的 MobileSheet menu 变体使用 SCRIM 与 SHEET。",
  "demo.docsD.monitor.matSummary":
    "哑光纸壳（bg-surface 上的 MONITOR_FRAME 配 paper-optics）包裹透明接缝横条与纯黑无光学画面井（MONITOR_WELL）；画面本身不铺玻璃，浮层抽屉经 portal 置于上方。",
  "demo.docsD.monitor.matWell":
    "MONITOR_WELL 在亮色、暗色、纯黑三档外观下都保持纯黑、无光学叠层——黑色是画面底衬而非深色卡片；浮层节点位于其上 z-20。",
  "demo.docsD.monitor.propAspectRatio":
    "目标画面井宽高比（不含横条）；测量父容器并扣除边框与横条高度后向下取整为整数像素——父容器需有确定高度（如 h-64 或 flex-1 min-h-0）。",
  "demo.docsD.monitor.propDensity":
    "设定状态栏与控制栏的最小高度（compact 为 min-h-8/min-h-10，default 为 min-h-9/min-h-12）。",
  "demo.docsD.monitor.propFlags":
    "两个独立视觉开关：fullscreen 经 data-fullscreen 去掉圆角边框阴影并关闭比例拟合（自身不调 requestFullscreen）；immersive 隐藏所有横条只留画面与浮层。",
  "demo.docsD.monitor.propOverlay":
    "位于画面井内、媒体上方 z-20 穿透壳层中的浮层节点；可交互子元素需自行加 pointer-events-auto 恢复点击。",
  "demo.docsD.monitor.propSlots":
    "横条插槽：状态栏左右为 status 与 statusActions，tabs 位于其间，控制栏为 controls 与 controlActions，底部为 dock；对应插槽非空且非 immersive 时才挂载该条。",
  "demo.docsD.monitor.relDrawer": "与 MobileSheet 移动端底部接管面板相关的抽屉与底部弹层组件。",
  "demo.docsD.monitor.relStatusChip": "适合放进 MonitorFrame status 插槽展示连接状态的紧凑徽标。",
  "demo.docsD.monitor.relTouchpad": "可配合远程 KVM 或监视画面使用的虚拟触控输入组件。",
  "demo.docsD.monitor.relVideo": "自带播放控制条与全屏管理的独立视频播放器，区别于插槽式机壳。",
  "demo.docsD.monitor.varDensity": "default 采用标准控制台横条高度，compact 收紧状态与控制栏最小高度以适配窄侧轨卡片。",
  "demo.docsD.monitor.varFit":
    "aspectRatio 为正且非 fullscreen 时在父容器内按整数像素拟合画面井；否则画面井自然拉伸填满。",
  "demo.docsD.monitor.varFullscreen":
    "纯视觉全屏标志：去除机壳圆角与阴影并关闭比例拟合；原生 Fullscreen API 的进入与退出由宿主负责。",
  "demo.docsD.monitor.varImmersive": "即使传入了各横条插槽也全部隐藏，只保留画面井与浮层，适合纯画面沉浸式接管。",
  "demo.docsD.monitor.varOverlay":
    "浮层空白处因外层 pointer-events-none 不拦截下方画面点击；需要交互的浮层卡片自行开启 pointer-events-auto 即可。",
  "demo.docsD.monitor.when":
    "用于远程画面、浏览器镜像与 canvas 流的哑光纸机壳：接缝横条共享连续光层，画面井纯黑。井内放视频或画布媒体而非阅读正文；移动端接管可搭配本页 MobileSheet。",
  "demo.docsD.polaroid.behConcentric":
    "相纸 p-3（12px）内边距与内层 calc(var(--radius-card) - 0.75rem) 圆角配对，保证内外圆角同心且照片槽固定正方形。",
  "demo.docsD.polaroid.behReceiptPair":
    "本页搭配的 ReceiptCard 支持更宽的 w-28 胶带，作为兄弟节点放在锯齿遮罩外以免被裁切，带 leading 的行改为垂直居中；其卡面宽度为 w-fit 自适应，不同于 Polaroid 相纸托。",
  "demo.docsD.polaroid.behTiltExact":
    "tilt 将 ccw 映射为 -0.35°、cw 为 +0.35°；auto 仅在单张非居中胶带时按 cardTilt 哈希计算倾角——同 seed 结果确定、渲染期同步得出无跳动。",
  "demo.docsD.polaroid.exOverlaysTitle": "双角胶带与全部照片浮层槽",
  "demo.docsD.polaroid.exOverlaysWhy":
    '两条胶带使 tilt="auto" 保持水平不倾斜；fit="contain" 完整显示图标不裁切，三个浮层插槽各据一角。',
  "demo.docsD.polaroid.exTorqueTitle": "角贴微倾与居中贴水平对比",
  "demo.docsD.polaroid.exTorqueWhy":
    '左侧单张起始角胶带在 tilt="auto" 下产生确定性微倾；右侧 center 居中胶带在同样设置下保持 0° 水平。',
  "demo.docsD.polaroid.inhSlots":
    "独立接口且不转发 ref：className 合并到内层 PAPER_CARD 相纸托，bodyClassName 到图注容器，mediaClassName 到方形媒体框，id 落在外层 relative 包裹 div。",
  "demo.docsD.polaroid.matFrag":
    "PAPER_CARD 来自 @hezhijie0327/zjdesign/styles；Tape 为包内原子组件，group-lift 与 group-lift-face 是 paper.css 中的令牌 CSS 工具类。",
  "demo.docsD.polaroid.matSummary":
    "棉纸 PAPER_CARD 相纸托配 group-lift-face 阴影过渡，外层 group-lift 悬停时用独立 CSS translate 把含胶带的整张照片上移 2px，不与 rotate 变换互相覆盖。",
  "demo.docsD.polaroid.matTape":
    "胶带作为 PAPER_CARD 相纸托之外的兄弟节点放在外层 relative 容器内，像真实胶带一样探出边缘而不被裁切。",
  "demo.docsD.polaroid.propAlt": "图片替代文本，传给 Image 原子；若加载失败也会沿用到失败占位块的无障碍名称。",
  "demo.docsD.polaroid.propBadge": "照片起始上角（左上）的浮层节点；自带底色对比由调用方保证在照片上清晰可读。",
  "demo.docsD.polaroid.propBadgeEnd": "照片末尾上角（右上）的浮层节点，适合数量胶囊或状态标记。",
  "demo.docsD.polaroid.propChildren": "相纸内照片下方的图注或正文节点；不传时整个正文容器不渲染。",
  "demo.docsD.polaroid.propFit": "传给方形槽内 Image 的填充方式（cover 裁切铺满，contain 完整容纳画面）。",
  "demo.docsD.polaroid.propLoading": "转发给 Image 的原生加载时机，首屏主图传 eager 立即加载。",
  "demo.docsD.polaroid.propPhotoOverlay": "照片底部居中的横幅浮层，外层 pointer-events-none 保证不拦截下方点击。",
  "demo.docsD.polaroid.propSeed":
    'cardTilt 的备用 seed，仅在 tilt="auto" 且已满足单张非居中胶带条件时才参与计算——无胶带时单传 seed 不会让卡片倾斜。',
  "demo.docsD.polaroid.propSrc": "传给 Image 的图片地址；建议写完整字面路径以便宿主构建工具识别资源。",
  "demo.docsD.polaroid.propTape":
    "单胶带简写对象（含 corner、seed、className），以 w-20 宽和琥珀浅底渲染在相纸托外沿。",
  "demo.docsD.polaroid.propTapes":
    "多胶带数组，提供时优先于 tape（即使传空数组也会覆盖单条 tape）；每项需不同 seed，因为 React key 取 t.seed。",
  "demo.docsD.polaroid.propTilt":
    "作用在外层抬起容器的旋转模式：none（0°）、ccw（-0.35°）、cw（+0.35°）或按胶带位置决定的 auto。",
  "demo.docsD.polaroid.relImageAtom": "提供加载感知、填充模式与失败占位的底层 Image 原子。",
  "demo.docsD.polaroid.relPaperSheet": "共享同一套胶带、种子与扭矩倾角模型的大号横线纸页。",
  "demo.docsD.polaroid.relReceipt": "本页搭配展示的 ReceiptCard 的完整属性参考路由。",
  "demo.docsD.polaroid.relTape": "独立和纸胶带原子及其基于 seed 的角度与位置物理计算。",
  "demo.docsD.polaroid.varFit": "照片用 cover 满幅裁切；贴纸或标志等异形图用 contain 在 bg-surface-2 底色上完整展示。",
  "demo.docsD.polaroid.varOverlays":
    "三个独立照片浮层：左上 badge、右上 badgeEnd 与底部居中的 photoOverlay（不挡指针点击）。",
  "demo.docsD.polaroid.varTape": "单胶带的便捷写法；只要 tapes 非空值就优先用 tapes，建议两者只传其一以免误覆盖。",
  "demo.docsD.polaroid.varTilt": "auto 只对单张非居中胶带做 0.35–0.45° 微倾，双胶带、居中胶带与无胶带组合都保持水平。",
  "demo.docsD.polaroid.when":
    "带同心方框的棉纸拍立得相纸托，支持胶带与扭矩微倾、徽章及图注，适合照片墙、贴纸或收藏卡。本页同场展示的另一款组件是 ReceiptCard。",
  "demo.docsD.poster.behCapabilities":
    "客户端能力探测只在挂载后的 useEffect 中执行，保证 SSR 与水合首帧一致（初始 canShare=false、canShareFile=false）：canShare 检查 typeof navigator.share === 'function'；canShareFile 在 try/catch 中构造微型探测 File 并调用 navigator.canShare({ files: [probe] })。系统分享抛出的错误（如用户取消的 AbortError）统一由 .catch(() => {}) 吞掉。点击发图片前还会用真实 Blob 文件再校验一次 navigator.canShare。",
  "demo.docsD.poster.behComposeLifecycle":
    "useComposedShareCard 先用 serializeQrSvgForCanvas(svg) 序列化 qrBoxRef 内的二维码 <svg> 再交给 compose。若 SVG 尚未出现在 DOM 中，会在 document.body 上挂 MutationObserver（childList+subtree）等待其出现后启动一次并立即断开监听。合成成功后调用 URL.createObjectURL(blob)，先释放旧 URL 再替换，并设置 cardBlob、cardUrl、cardMaking=false。卸载或 [open, compose] 变化时会取消未完成的异步（cancelled 标志阻止过期 setState）并释放 Object URL，杜绝 Blob URL 泄漏。",
  "demo.docsD.poster.behMobileOrder":
    "移动端优先的 DOM 顺序利用 order-1 / order-2 调整视觉次序：操作/二维码/摘要列是 order-1 ... sm:order-2，海报预览列是 order-2 ... sm:order-1——窄屏手机上用户不必翻过一整张长海报就能点到保存/复制按钮；sm 及以上预览回到左列、控件在右列。",
  "demo.docsD.poster.behSaveStates":
    "保存按钮按 cardUrl 切换：合成中（cardUrl 为 null）显示禁用态主按钮，文案为 labels.cardMaking；合成完成后切换为可用主按钮 DownloadButton（variant='primary'、download={fileName}、href={cardUrl}）直接下载 PNG。预览框在 Image src={cardUrl} 就绪前同样显示呼吸动画的 labels.cardMaking 占位文字。",
  "demo.docsD.poster.exOpenTitle": "默认关闭、带记忆化合成器的 PosterShareSheet",
  "demo.docsD.poster.exOpenWhy":
    "compose 用 useCallback 包装 composePolaroidPoster，POLAROID_POSTER_ASPECT 锁定预览框宽高比；open 初始为 false，因此 Modal 不挂载内容、在用户点击 Open 前不跑任何 canvas 合成。qrProps 定制圆点造型而 value/size 仍由弹窗控制。",
  "demo.docsD.poster.inhStandalone":
    "PosterShareSheetProps 是独立接口（注意它连 className 属性都没有！）：弹窗宽度由内部 Modal 固定的 className='max-w-3xl' 决定，内容内边距固定 p-5 sm:p-7。需要定制内部摘要或二维码样式请通过 summary 与 qrProps 实现，不要去找根 className 属性。",
  "demo.docsD.poster.inhTypesLabels":
    "PosterShareSheetLabels 完整定义：{ title: string; eyebrow?: string; hint: string; saveCard: string; copyLink: string; copied: string; systemShare: string; cardMaking: string; cardAlt: string; qrHint?: string; sendImage?: string }——主入口导出该类型。",
  "demo.docsD.poster.propAspectRatio":
    "预览框的必填 CSS aspect-ratio 字符串（style={{ aspectRatio }}），如包导出的 POLAROID_POSTER_ASPECT（'1080 / 1580'）。应与你的画布合成器像素宽高比一致。",
  "demo.docsD.poster.propCompose":
    "必填异步合成函数 (qrSvg: string) => Promise<Blob>。必须用 React.useCallback 记忆化：useComposedShareCard 的副作用依赖数组是 [open, compose]，内联未 memo 的箭头函数每次渲染都是新引用，会导致反复重新合成。compose 抛错或 reject 会被 catch 捕获并把 cardMaking 置回 false（保留占位面而不崩弹窗）。",
  "demo.docsD.poster.propFileName":
    "合成 PNG Blob 的下载文件名（用于 DownloadButton 的 download 属性以及原生图片分享时的 new File([cardBlob], fileName, { type: 'image/png' })）。解构默认 'share-card.png'。",
  "demo.docsD.poster.propHref":
    "必填绝对 URL，三个渠道共用：编码进两个二维码的 value、供“复制链接”复制，并作为 url 传给 navigator.share。",
  "demo.docsD.poster.propLabels":
    "必填 PosterShareSheetLabels：title、hint、saveCard、copyLink、copied、systemShare、cardMaking、cardAlt 为必填字符串；eyebrow、qrHint、sendImage 可选。注意 sendImage 除了做按钮文案外还兼作原生图片文件分享按钮的显示开关。",
  "demo.docsD.poster.propOnClose": "必填关闭回调，由 Modal 的关闭按钮、点击遮罩或按 Escape 触发。",
  "demo.docsD.poster.propOpen":
    "必填受控开闭布尔值，直接传给 Modal。打开触发海报合成生命周期；关闭释放 Blob Object URL 并重置状态。",
  "demo.docsD.poster.propQrProps":
    "可选 Partial<QRCodeProps> 在固定覆盖之前展开到两个二维码上。实时二维码 <QRCode {...qrProps} size={136} value={href} /> 在展开后强制 size=136 与 value=href；隐藏海报二维码在 {...qrProps} 后强制 size、value、bg=QR_BG、color=QR_INK、eyeColor=QR_INK、alignmentColor=QR_INK——qrProps 改不动这些字段。dotStyle、eyeStyle、icon、cornerIcon 等造型字段两边都生效。若未传 iconBadgeBg，QRCode 内部按 iconBadgeBg ?? bg 兜底，因此徽标底色自动匹配各自面的底色。",
  "demo.docsD.poster.propShare":
    "可选 shareTitle 与 shareText 原样传给 navigator.share({ url, title: shareTitle, text: shareText }) 和 navigator.share({ files, ... })——与 ShareSheet 不同，PosterShareSheet 没有 cardTitle/cardSubtitle 属性，因此这两个值不做字段回退。",
  "demo.docsD.poster.propSummary":
    "可选 ReactNode，渲染在右侧（桌面）/上方（移动端）信息列的二维码卡片之上——通常放说明海报模式、打印张数或导出尺寸的摘要卡（如示例页中的纸张摘要块）。",
  "demo.docsD.poster.relPolaroid": "PolaroidCard 相纸圆角几何与视觉风格正是 composePolaroidPoster 海报的设计原型。",
  "demo.docsD.poster.relPrint": "需要走纸张/PDF 打印管线而非导出 PNG 图片与系统分享时参考 PrintButton。",
  "demo.docsD.poster.relQr": "PosterShareSheet 内实时显示与隐藏打印源所使用的 QRCode 组件（qrProps 作用的目标）。",
  "demo.docsD.poster.relShareSheet":
    "模板更固定的 ShareSheet 分享弹窗：内置封面拼图小卡与印章模板（宿主传 cardTitle/cardSubtitle/covers 而无需自写 compose）。",
  "demo.docsD.poster.varAspect":
    "aspectRatio CSS 字符串（如 POLAROID_POSTER_ASPECT = '1080 / 1580'）在 Blob 生成前就锁定预览框宽高比，海报合成完成时零布局跳动。",
  "demo.docsD.poster.varCompose":
    "compose(qrSvg) 是由宿主提供的异步函数 (qrSvg: string) => Promise<Blob>（例如用 useCallback 绑定 composePolaroidPoster）——入参是序列化后的隐藏打印版二维码 SVG 标记，返回海报 PNG Blob。",
  "demo.docsD.poster.varOpen":
    "在纸质 Modal（Modal className='max-w-3xl'、showClose）上做受控 open/onClose。当 open 为 false 时，useComposedShareCard 不做任何 canvas 合成工作并释放已有 Object URL。",
  "demo.docsD.poster.varQrOverride":
    "qrProps 可同时定制实时二维码与隐藏海报二维码的点阵/定位眼/图标样式——但 value 与 size 始终由弹窗控制，隐藏海报二维码的打印色也被固定保护。",
  "demo.docsD.poster.when":
    "PosterShareSheet 是用于自定义合成海报（照片拼图、票据风、带二维码的摘要海报）的受控分享弹窗：并列展示固定宽高比的预览图、跟随主题的实时二维码，以及保存 PNG、复制链接、系统链接分享和原生图片文件分享按钮。需要分享自定义设计图片（如 composePolaroidPoster 的输出）时用它；使用内置封面拼图模板时用更简单的 ShareSheet。",
  "demo.docsD.postmark.behRoles":
    "与 Badge/StatusChip 不同，Postmark 是纯视觉 <span>：无交互角色、无按钮行为且默认 aria-hidden。设 decorative={false} 后它是普通文本 span，按文档流自然朗读内部的日期与标签文字（正如 DossierSheetView 页脚印章用法）。",
  "demo.docsD.postmark.behScale":
    "圆环内文字固定使用 text-micro 字号而不随容器放大字体——把 className 调大（如 size-36）增加的是双环内的留白而不是字变大（刻意设计保证印章小字不低于 10px 清晰底线）。标签过长换行时请精简文案而不是加大字号。",
  "demo.docsD.postmark.exInfoTitle": "可读状态印章（decorative={false}）与盖章动画印章对照",
  "demo.docsD.postmark.exInfoWhy":
    "左侧设 decorative={false} 使 aria-hidden 不输出，读屏器可读出日期与已验证标签；右侧开启 animate 加上 animate-stamp 一次性盖章动画类（受减少动态 CSS 规则控制）。",
  "demo.docsD.postmark.exToneTitle": "accent 与 warning 双色邮戳、日期行与角度覆盖",
  "demo.docsD.postmark.exToneWhy":
    "左侧使用默认 tone='accent' 和默认 size-28、-rotate-12 类；右侧传 tone='warning' 与 className='size-24 rotate-3'，cn() 的 tailwind-merge 用 size-24 覆盖 size-28、用 rotate-3 覆盖 -rotate-12。",
  "demo.docsD.postmark.inhSpan":
    "PostmarkProps 是独立接口：className 合并在外层 <span> 上（位于默认类与 TONE 之后，可覆盖尺寸/旋转角）。内部文字层固定宽度 w-[78%]（圆直径的 78%，保证文字留在内圆环内）配居中 flex 列与 text-micro 行距样式——过长的词会换行，因此标签保持短词。不透传 id/data-* 属性。",
  "demo.docsD.postmark.matNote":
    "Postmark 由令牌 CSS 的 .paper-postmark 语言类绘制双层圆环（边框加伪元素内环），圆环与文字墨色由 TONE 类提供——是纸面上的平面油墨印记，不带投影或玻璃模糊。它与按钮上的 ink-stamp（实心琥珀印章材质）不同：Postmark 是浅纸底上的油墨圆环印记。",
  "demo.docsD.postmark.propAnimate":
    "默认 false：为 true 时在根 span 追加 animate-stamp 类。减少动态偏好下由 CSS 门控自动停用盖章动画。",
  "demo.docsD.postmark.propDate":
    "可选元信息日期行（<span className='block tabular-nums'>），渲染在标签上方的纵向 flex-col 栈内并使用等宽数字对齐，与标签分行显示。",
  "demo.docsD.postmark.propDecorative":
    "默认 true：decorative 只切换 ARIA 隐藏，源码为 aria-hidden={decorative || undefined}——传 false 时表达式结果为 undefined，因此 aria-hidden 属性完全不输出（不会输出字符串 'false'），默认 true 时输出 aria-hidden='true'。它不改变指针事件：.paper-postmark 根 span 仍然可被命中（paper.css 中只有内环 ::before 伪元素带 pointer-events: none，组件根类名不含 pointer-events-none）。若需要点击穿透，请自行通过 className=\"pointer-events-none\" 传入（经 cn 合并到根节点）。当印章承载真实状态或日期信息（如 'PAID'、'VERIFIED'）时设 decorative={false}。",
  "demo.docsD.postmark.propLabel":
    "必填印章文字（字符串），在 inner span 的 uppercase 类下以大写显示（CSS text-transform 不改动源字符串），字号 font-mono text-micro font-semibold tracking-wider（text-micro 令牌保证不小于 10px 字号底线）。圆环内建议 2–10 个字符短词。",
  "demo.docsD.postmark.propTone":
    "'accent'（默认）或 'warning'，经 TONE 映射为 border-accent text-accent 或 border-warning text-warning——圆环边框色与文字墨色同时来自令牌色。",
  "demo.docsD.postmark.relDossier":
    "DossierSheetView 在传入落款日期时会于文末页脚渲染 decorative={false} 的 Postmark 邮戳。",
  "demo.docsD.postmark.relPaperNote": "印章、胶带与横线纸共同组成的纸品文具家族路由。",
  "demo.docsD.postmark.relReceipt": "小票 ReceiptCard 的 stamp 印章插槽常用来放邮戳或印章标记。",
  "demo.docsD.postmark.relTape": "与印章搭配出现在小票和照片卡托上的和纸胶带 Tape（seed 驱动的确定性胶带纹理物理）。",
  "demo.docsD.postmark.varAnimate":
    "animate（默认 false）在挂载时加上 animate-stamp 一次性盖章动画——通过 CSS 动画 transform 规则与 -rotate-12 倾角共存，并受减少动态 CSS 规则门控。",
  "demo.docsD.postmark.varDecorative":
    "decorative 默认 true，且只切换 aria-hidden：根 span 默认输出 aria-hidden='true'，decorative={false} 时省略该属性（aria-hidden={decorative || undefined}）。CSS 从不关闭印章根节点的指针事件——.paper-postmark 没有 pointer-events 声明，根 span 仍可命中；只有绘制装饰内环的 .paper-postmark::before 伪元素设置 pointer-events: none。若印章叠在链接或按钮上需要点击穿透，请显式传 className=\"pointer-events-none\"。decorative={false} 时读屏器会按文档流朗读内部日期与标签文字。",
  "demo.docsD.postmark.varSizeTilt":
    "根节点默认类为 paper-postmark size-28 shrink-0 -rotate-12 font-mono——默认 112px（size-28）尺寸与 -12° 倾角。可通过 className 覆盖（如 size-24、rotate-3、rotate-0），cn() 的 tailwind-merge 会让后传入的同名冲突类覆盖默认值。",
  "demo.docsD.postmark.varTone":
    "tone 可选 'accent'（解构默认：border-accent text-accent）或 'warning'（border-warning text-warning），PostmarkTone 只有这两个色值。",
  "demo.docsD.postmark.when":
    "Postmark 是统一的圆形油墨邮戳印章（.paper-postmark 双层圆环：外层虚线环加 CSS 绘制的内层实线环），等宽大写 text-micro 标签、可选上方日期行、默认 -12° 倾角与 accent 强调色圆环。适合文件封印、小票盖章与落款。重要：Postmark 只从 '@hezhijie0327/zjdesign/paper' 导出——刻意不从主入口 '.' 导出（不通过 matter/index.ts 再导出，保持主入口表面不变）。",
  "demo.docsD.printButton.behClonePrep":
    "在剥离按钮与隐藏元素之前先做内容展开：把所有未 open 的 <details> 设为打开，把 grid-template-rows: 0fr 的折叠轨道展开为 1fr（并去掉 aria-hidden/inert），清理受控面板的内联 maxHeight 并移除 ClampReveal 遮罩（纸面上内容完整展开！）。还会把深色主题下或未渲染的 Mermaid 图在屏外用浅色 SVG 重绘后替换进克隆体，避免深底黑字或空白占位框印出来。最后 a4 克隆体上下内边距归零避免与注入分隔线双倍叠加，所有注入文本经 escapeHtml 转义防注入。",
  "demo.docsD.printButton.behPaperIsView":
    "printDocument 采用“纸面即视图”模型：不是把不可见 DOM 直接送去打印，而是向 <body> 追加可见的白纸元素 #zjs-print-view-root.zjs-print-sheet 并给 body 加 zjs-print-view 类（让其余 body 子节点在屏幕预览与打印中都隐藏）。加上 zjs-print-preview 类后屏幕显示白纸预览、右上角关闭按钮（data-zjs-print-close）和提示行（这两样在打印时用 @media print 隐藏）。window.print() 由双 rAF 或 400ms 兜底定时器触发，用单一 printed 标志保证只触发一次。afterprint 事件不销毁纸面——用户通过关闭按钮或 Escape、再次点击打印（先执行旧 teardown）或卸载 PrintButton（副作用清理）来关闭纸面并恢复原标题。",
  "demo.docsD.printButton.behTitleCleanup":
    "printDocument 返回的 teardown 函数会清除所有已登记的定时器与 rAF、移除 afterprint 和 keydown 监听、从 DOM 移除根节点、去掉 body 上的 zjs-print-view 类，并原样恢复之前的 document.title。PrintButton 把它存在 ref 中：再次点击打印前或组件卸载时自动调用清理，不会留下残留样式或改过不还原的页面标题。",
  "demo.docsD.printButton.exDeckTitle": "deck 纸张模式与自定义 sourceSelector 选择器",
  "demo.docsD.printButton.exDeckWhy":
    "paper='deck' 让 printDocument 使用 1280×720 横向 @page 规则且不注入字标抬头；sourceSelector 覆盖默认选择器使按钮寻找自定义的 [data-doc-slide-sheet] 区域。",
  "demo.docsD.printButton.exRefTitle": "通过 ref 精确指定 getSource 并带来源列表的打印按钮",
  "demo.docsD.printButton.exRefWhy":
    "传 getSource={() => ref.current} 后只打印这一块简历/报告区域，不受页面其他 data-print-source 干扰。sources 追加 [n] 参考来源行，而源内容里的筛选按钮会在克隆时被剥除。",
  "demo.docsD.printButton.inhClass":
    "className 合并到内部 IconButton 上（永远包含 print-hide 类，所以打印按钮自身绝不会出现在打印纸上）。PrintButtonProps 不暴露 variant 或 children——按钮外观固定为图标按钮样式。",
  "demo.docsD.printButton.matNote":
    "打印纸始终是白纸配墨色（print.css 将背景设为纯白、去掉简历内部阴影、print-color-adjust: exact 并在打印环境重置调色板变量为浅色纸值）——屏幕的深色/OLED 背景绝不会染到打印纸上。屏幕上的 PrintButton 本身带 print-hide 类并使用标准 IconButton 外观。",
  "demo.docsD.printButton.propBrand":
    "可选品牌字标与文件名前缀（如 'ZJBlog' 对应文件名前缀 'zjblog_'）。仅当 brand 非空且 wordmark 为真时注入衬线字标行（带 accent-strong 圆点）。",
  "demo.docsD.printButton.propDrop":
    "克隆体中额外要剥离的选择器数组（解构默认常量 DEFAULT_DROP_SELECTORS，即 ['.print-hide', '.zjs-print-hide', 'aside']）。此外 printDocument 无条件删除克隆体中的 .zjs-print-hide 和所有 <button> 元素——唯一例外是 .zjs-answer-body 内部的按钮（引用角标属于纸面内容，保留可点击跳转的锚点）。",
  "demo.docsD.printButton.propHeadingTag":
    "heading 可选 a4 衬线大标题（默认 null/空字符串都不输出标题节点）；fileTag 非空时在文档标题（PDF 文件名基础）后追加 .后缀（默认空字符串）。",
  "demo.docsD.printButton.propLabelCloseHint":
    "可选文案覆盖包内置 i18n 默认：label（图标按钮可访问名与提示，默认 t('print.button')）、closeLabel（预览关闭按钮 aria-label 与提示，默认 t('print.close')）、hint（预览提示文字，默认 t('print.hint')——默认非空所以预览提示行默认显示）。",
  "demo.docsD.printButton.propSize":
    "size 透传给渲染的 IconButton（'xs' | 'sm' | 'md'，默认 'md'）——宿主动作簇把它和自己的 size=\"sm\" 图标按钮并排挂载（概览卡的重新生成/复制行）。",
  "demo.docsD.printButton.propSelector":
    "sourceSelector CSS 选择器字符串（deck 默认 '[data-print-deck]'，a4 默认 '[data-print-source]'）；getSource 为 () => HTMLElement | null 自定义解析函数，一旦传入函数即优先于选择器（源码 getSource ? getSource() : document.querySelector(selector)）。",
  "demo.docsD.printButton.propSources":
    "可选尾部参考来源 sources: PrintSource[]（{ n: number; title: string; netloc: string }）及上方标题 sourcesLabel。每行渲染 id 为 'ref-' + 序号 的锚点目标（内容为 [n] title — netloc），按传入条数原样输出绝不截断（避免纸面来源编号与正文角标错位）。仅当 sources.length > 0 或 sourcesLabel 非空时渲染来源页尾。",
  "demo.docsD.printButton.propTitle":
    "必填打印标题 / PDF 文件名基础字符串。printDocument 会把 document.title 设为 <brand小写>_<清洗后的标题>（brand 省略时前缀为 'zjs'）：标题中 / \\ : * ? \" < > | 等字符替换为 '_' 并截断到 64 字符（清洗后为空则回退品牌前缀）。",
  "demo.docsD.printButton.propWordmark":
    "布尔值默认 true：为 a4 在正文前注入品牌字标行（还需 brand 非空）。注意 deck 分支即使 wordmark=true 也绝不注入字标或 heading（幻灯片本身就是文档，只可选附来源页尾）。",
  "demo.docsD.printButton.relDossier": "简历纸页 DossierSheetView 的打印适配（自带隐藏操作栏与纸张排版）。",
  "demo.docsD.printButton.relExport": "ExportActions 把 PrintButton 与 Markdown 复制按钮组合成一组导出控件。",
  "demo.docsD.printButton.relMarkdown":
    "放在带 data-print-source 标记区域内的 Markdown 正文排版——打印文章页的基础组合。",
  "demo.docsD.printButton.varIconButton":
    "它渲染的是纯图标 IconButton（带 print-hide 类与 Printer 小图标），没有可见文字标签！label 是可访问名称与悬停提示，而 title 属性是打印纸标题与 PDF 文件名基础——两者含义完全不同，切勿混用。",
  "demo.docsD.printButton.varMissing":
    "当 getSource 和选择器都找不到目标元素（!source）时，点击处理直接静默 return——按钮点了没反应也不弹错误提示。请确保对应源元素已挂载（或在源未就绪时由宿主隐藏/禁用按钮）。",
  "demo.docsD.printButton.varPaper":
    "paper='a4'（默认）默认选择器为 [data-print-source]，可前置品牌字标、标题与细分隔线；paper='deck' 默认选择器为 [data-print-deck]，省略字标和标题装饰（封面页即标题页），加 .zjs-print-deck 类并在 print.css 之后追加 @page { size: 1280px 720px; margin: 0; } 横向页面规则。",
  "demo.docsD.printButton.varSource":
    "getSource 回调优先于 sourceSelector（未传选择器时默认 a4 用 [data-print-source]、deck 用 [data-print-deck]）。默认 document.querySelector(selector) 只取整个文档中第一个匹配元素——同一页有多个可打印区域时请传 getSource={() => ref.current} 精确指定目标。",
  "demo.docsD.printButton.when":
    "PrintButton 是紧凑的纯图标打印按钮（内部是 IconButton 加 Printer 图标并自带 print-hide 类），封装包打印管线 printDocument：克隆源 DOM 子树生成专用白纸打印视图、剥除交互控件、打开 window.print() 并留下可手动关闭的纸面预览。适合文章、简历页和幻灯片（paper='deck'）打印；需要复制 Markdown 加打印并排按钮时用 ExportActions。",
  "demo.docsD.profile.behAvatarInitials":
    "头像回退优先取 icon，否则非空字符串 name 交给 Avatar 生成首字母，空 name 且无 icon 时回退为 UserRound 图标避免空白圆盘。",
  "demo.docsD.profile.behPassive":
    "根节点始终是静态 CARD 上的普通 article，无悬停抬起与整卡点击；actions 内的按钮和链接不会与卡片角色冲突。",
  "demo.docsD.profile.exPersonTitle": "带统计与按钮的居中个人名片",
  "demo.docsD.profile.exPersonWhy":
    "默认居中布局配带琥珀浅底外环的头像、顶部细线统计列表与关注按钮，展示被动卡片内嵌交互按钮。",
  "demo.docsD.profile.exRoleTitle": "headline 优先与 subtitle 回退",
  "demo.docsD.profile.exRoleWhy":
    "左卡同时传 headline 和 subtitle（?? 只取前者，只显示 headline），右卡省略 headline 从而显示 subtitle。",
  "demo.docsD.profile.inhStandalone":
    "独立接口，className 在默认内边距与对齐类之后经 cn() 合并到根 article（可正常覆盖内边距），不透传其余 DOM 属性也不转发 ref。",
  "demo.docsD.profile.matFrag":
    "来自 @hezhijie0327/zjdesign/styles 的卡片与标题字排片段；仅在特定层级需要时用 className 覆盖背景或边框。",
  "demo.docsD.profile.matShell":
    "CARD 提供圆角象牙色纸面、静态漫射光与边框；CARD_TITLE 提供标题字排，仅在 start 对齐时追加单行截断。",
  "demo.docsD.profile.matSummary":
    "落在象牙色 CARD（bg-surface、paper-optics）上的身份卡，悬停不抬起；视觉点缀来自居中模式的琥珀浅底头像环与小号标签。",
  "demo.docsD.profile.propActions": "位于统计或简介下方的折行操作行，放按钮或链接，对齐方向随 align 走。",
  "demo.docsD.profile.propAttributes":
    "chips 下方的自定义插槽（同样 mt-3 折行），适合不想自动包进 Tag 的徽标、链接或定制标签。",
  "demo.docsD.profile.propAvatar": "头像图片 URL，传给 Avatar 的 src；省略时显示姓名首字母或回退图标。",
  "demo.docsD.profile.propBio": "角色行下方的单段弱色简介，空值时不渲染。",
  "demo.docsD.profile.propChips": "非空时以 xs 号 Tag 标签折行渲染；与 attributes 可同时存在（chips 行排在前面）。",
  "demo.docsD.profile.propHeadline":
    "姓名下方的强调色角色行，按 headline ?? subtitle 优先于 subtitle（传空字符串也会抑制 subtitle）。",
  "demo.docsD.profile.propIcon": "自定义头像回退节点（如组织品牌标志），优先级高于首字母与默认 UserRound 图标。",
  "demo.docsD.profile.propName": "h3 名称（start 模式下带截断）；建议传字符串，方便 Avatar 同步用字符串生成首字母。",
  "demo.docsD.profile.propStats": "以细分隔线 dl 呈现的键值对（小号大写标签、粗衬线等宽数字值），空数组时不渲染。",
  "demo.docsD.profile.propSubtitle": "备用角色行，仅在 headline 为 undefined 或 null 时显示，样式同为强调色角色文字。",
  "demo.docsD.profile.relAuthor": "需要紧凑署名条与关注角色场景而非完整简介分区时改用 AuthorCard。",
  "demo.docsD.profile.relAvatar": "负责图片地址、首字母与回退内容处理的底层头像原子。",
  "demo.docsD.profile.relEntity": '演示同一 ProfileCard 在 align="start" 下实体头部版式的页面。',
  "demo.docsD.profile.relTag": "自动包裹 chips 每项的 xs 尺寸 Tag 标签原子。",
  "demo.docsD.profile.varAvatar":
    "支持头像图 URL 或首字母回退：未传 avatar 时按字符串 name 生成首字母，name 为空时回退 icon 或默认图标。",
  "demo.docsD.profile.varCenter": "经典居中卡片（p-6），64px 头像配琥珀浅底外环，标签、统计与操作行均居中。",
  "demo.docsD.profile.varRoleLine":
    "最多显示一行强调色角色文字：headline 非空值时用它，否则用 subtitle——两行不会同时出现。",
  "demo.docsD.profile.varStart":
    '选择对齐版式："start" 为横向实体头部（小尺寸头像、截断名称、下方各行起点对齐）；默认 "center" 保持纵向居中。',
  "demo.docsD.profile.when":
    '组合头像、衬线姓名、角色行、简介、标签、统计与按钮的身份摘要卡，落在静态被动 CARD 上。个人名片用默认居中，组织或仓库头部用 align="start"。',
  "demo.docsD.prog.behCleanup":
    "副作用清理会 clearTimeout 并把预载 Image 的 onload/onerror 置 null——当列表快速滚动回收节点（thumbnail 变化）或组件卸载时，迟到的原图加载事件绝不会把旧原图错换到新内容上。",
  "demo.docsD.prog.behSelect":
    "显示中的图片固定带 select-none（禁止文字/图像选中高亮）类，避免在图片网格拖拽多选或灯箱滑动时出现蓝色选区。",
  "demo.docsD.prog.behSyncSrc":
    "初始 src 来自 useState(thumbnail)：第一帧就画出缩略图没有空白闪烁。如果连缩略图自身都加载失败，Image 的原生 onError 会切入失败占位块。",
  "demo.docsD.prog.exEmptyTitle": "空 thumbnail 立即渲染失败块且不拉取 full",
  "demo.docsD.prog.exEmptyWhy":
    "thumbnail 传空字符串为假值，因此既不请求 full，又把 undefined 传给内部 Image 立即显示失败占位块——完全离线确定且零裂图请求。",
  "demo.docsD.prog.exStagedTitle": "两阶段缩略图到原图预载替换（短延迟）",
  "demo.docsD.prog.exStagedWhy":
    "thumbnail 作为初始 img src 立即显示；delayMs=200ms 后在 DOM 外预载 full 并在加载完成后无淡入闪烁地替换（内部 Image 固定 fade=false）。示例两个地址均为真实本地资源。",
  "demo.docsD.prog.inhStandalone":
    "ProgressiveImageProps 是独立接口：className 与 fallbackClassName 分别传给内部 Image 的正常 img 和失败占位。内部 Image 固定开启 eager 加载与关闭淡入（fade=false），默认 fit='contain' 类但你的 className 在 cn('select-none object-contain', className) 之后可覆盖 object-contain（如需要 object-cover 可传在 className 中）。不支持透传 onLoad/onError 属性。",
  "demo.docsD.prog.propAlt": "传给内部 Image 原子的替代文本（若进入失败块则作为 aria-label）。解构默认 ''。",
  "demo.docsD.prog.propDelay":
    "开始拉取原图前等待缩略图先绘制的毫秒数（解构默认 600）。注意计时结束后才发起原图请求——用户真正看到原图的时间 = delayMs + 网络下载与解码耗时。",
  "demo.docsD.prog.propFallbackClass":
    "转发给内部 Image 失败块的 fallbackClassName。请与正常 className 保持相同尺寸类以避免失败时布局跳动。",
  "demo.docsD.prog.propFull":
    "原图 URL：只有在 DOM 外预载触发 onload 确认解码成功后才切换显示；预载失败（onerror）保持缩略图不变。",
  "demo.docsD.prog.propGlyph":
    "自定义失败图标 ReactNode，传给内部 Image 的 fallback（缺省为 ImageOff className='size-10'，40px，比 Image 默认的 16px 图标更大）。",
  "demo.docsD.prog.propThumbnail":
    "立即显示的缩略图 URL。thumbnail 引用变化时也会把当前显示 src 重置回新的 thumbnail。",
  "demo.docsD.prog.relFallbackImage": "带完整 fallback/caption/hideOnError/fade 控制的单图 Image 原子。",
  "demo.docsD.prog.relImageGrid": "搭配渐进加载缩略图的图片结果网格布局参考。",
  "demo.docsD.prog.relLightbox": "选中缩略图后进行大图缩放查看的灯箱组件。",
  "demo.docsD.prog.relMediaTile": "图片网格中带选中态的方形缩略磁贴 MediaTile（直接用 Image 原子）。",
  "demo.docsD.prog.varSameOrEmpty":
    "当 thumbnail 等于 full（或 full 为空）时直接跳过预载计时器，单源地址绝不重复拉取。当 thumbnail 为空时传给 Image 的 src 为 undefined 立即渲染失败占位——只传 full 不传 thumbnail 永远不会加载 full！",
  "demo.docsD.prog.varStaged":
    "thumbnail 与 full 不同：首帧立即渲染 thumbnail（useState(thumbnail)），delayMs（默认 600ms）后用 DOM 外 new window.Image() 预载 full——onload 才换图，onerror 保持缩略图。",
  "demo.docsD.prog.when":
    "ProgressiveImage 是缩略图先行、原图后补的两阶段图片（图片结果页灯箱的模式）：先通过 Image 原子立即画出 thumbnail（关闭淡入 fade=false 且 eager 立即加载），延迟 delayMs 后在 DOM 外预加载 full，只有 full 解码成功（onload）才切换 src，全程无白屏闪烁。适合图片搜索网格或灯箱切换（已有低清缩略图在内存中）；单图地址场景直接用 Image 即可。",
  "demo.docsD.radio.behCheckedGate":
    "变更处理在 event.target.checked 为假时直接返回；组内优先调用组的 onValueChange，不再调用 Radio 自身的 onValueChange。",
  "demo.docsD.radio.behDot":
    "18px 圆环选中时边框变为 accent-strong，10px 实心圆点以 dur-base ease-spring 从 scale-0 弹到 1；焦点环来自 peer-focus-visible。",
  "demo.docsD.radio.behLabel":
    "每个 Radio 用原生 label 包住隐藏 input 与圆环；传了 children 时旁边多出文字 span，点击文字同样可选中。",
  "demo.docsD.radio.behNativeKeys":
    "同名原生 radio input 自带浏览器键盘行为：Tab 在选中项进入组，方向键移动选中并触发原生 change 进入组回调。",
  "demo.docsD.radio.exPlanTitle": "含单项禁用的受控套餐单选",
  "demo.docsD.radio.exPlanWhy":
    "组通过 context 统一下发 name 与选中值，label 作为 radiogroup 名称；只有 Enterprise 一项单独禁用。",
  "demo.docsD.radio.exVerticalTitle": "defaultValue 初始化的纵向非受控组",
  "demo.docsD.radio.exVerticalWhy":
    "省略 value 时由 defaultValue 播种内部状态并通过 onValueChange 同步外部读数；vertical 让选项纵向排列。",
  "demo.docsD.radio.inhRadio":
    "Radio 把 ref 转发到隐藏 input 并透传除 onChange 外的原生属性；组内 name 与 checked 由 context 覆盖，disabled 只取 Radio 自身传入值。",
  "demo.docsD.radio.inhStandalone":
    '独立接口，不透传 div 原生属性；根 div 固定 role="radiogroup" 与 aria-label 并合并 className，需要 fieldset 语义或 data-* 请外层包裹。',
  "demo.docsD.radio.propChildren":
    "Radio 子项（可包在布局容器里，context 穿透 React 树）；每个 Radio 保留自身 value、文字与 disabled 状态。",
  "demo.docsD.radio.propDefaultValue": "非受控组的初始选中值，仅初始化内部状态一次；传入受控 value 后忽略。",
  "demo.docsD.radio.propLabel": "设置在 radiogroup 容器 aria-label 上的组名称；传简洁的本地化字符串。",
  "demo.docsD.radio.propName":
    "下发给所有子 radio input 的原生 name（默认生成 rg- 前缀 id）；参与原生表单提交时请显式传字段名。",
  "demo.docsD.radio.propOnValueChange": "用户选中某一项时回调该 string 值；非受控组还会同步更新内部选中状态。",
  "demo.docsD.radio.propValue": "受控选中字符串；有值时覆盖内部状态，与子项 value 相等的那项显示选中。",
  "demo.docsD.radio.propVertical": "将组从默认横向折行排列切换为纵向 flex 列（items-start、gap-2.5）。",
  "demo.docsD.radio.relCheckbox": "同样基于隐藏原生 input 模式的独立多选用 Checkbox。",
  "demo.docsD.radio.relSegmented": "工具栏视图切换等紧凑分段场景用 Segmented，而非表单选项。",
  "demo.docsD.radio.relSelect": "选项过多不便全部平铺时改用下拉单选。",
  "demo.docsD.radio.relToggle": "需要胶囊按压态（aria-pressed）外观而非圆点单选时改用 ToggleGroup。",
  "demo.docsD.radio.typeRadioProps":
    "RadioProps 继承原生 input 属性（剔除 children、onChange），新增 onValueChange 与 children；每个 Radio 请传字符串 value。",
  "demo.docsD.radio.varControlled":
    "value !== undefined 时为受控模式并由 onValueChange 驱动更新；否则由内部状态从 defaultValue 接管选择。",
  "demo.docsD.radio.varOptionDisabled":
    "只禁用单个 Radio 选项；RadioGroup 没有组级 disabled 属性，整组禁用需逐个传 disabled 或在宿主层处理。",
  "demo.docsD.radio.varRow": "默认横向弹性行以 20px 列间距排布，容器变窄时自动折行。",
  "demo.docsD.radio.varVertical": "起点对齐的纵向堆叠（10px 间距），适合较长选项文案或带补充说明的选项。",
  "demo.docsD.radio.when":
    "适合少量可见选项的互斥单选（套餐、布局、配送方式），原生同名 input 提供方向键组内切换。长列表用 Select/Combobox，多选用 Checkbox。",
  "demo.docsD.rate.behControlled":
    "当前值取 value ?? inner；commit 仅在非受控时写内部状态并始终调用 onChange，悬停预览独立移动不提交。",
  "demo.docsD.rate.behHover":
    "指针进入某星时记录 hover，填充按 hover ?? current 显示、当前悬停星放大到 1.1；离开根容器清空 hover 且不触发 onChange。",
  "demo.docsD.rate.behKeys":
    "右/上方向键在当前值上加 1、左/下减 1（夹在 0..count），Home 归零、End 满星；处理的按键阻止默认行为并提交。",
  "demo.docsD.rate.exClearTitle": "可清零评分与实时读数",
  "demo.docsD.rate.exClearWhy":
    "value 与 onChange 把星级同步到宿主状态；allowClear 让点击当前星清零，键盘用 Home 或方向键同样能退到 0。",
  "demo.docsD.rate.exReadOnlyTitle": "只读摘要与七星量表",
  "demo.docsD.rate.exReadOnlyWhy":
    '对比只读态（role="img"、无 slider 属性与 Tab 停靠）与 count={7} 的交互式自定义量表。',
  "demo.docsD.rate.inhStandalone":
    "独立接口，不透传其余 DOM 属性也不转发 ref；className 合并到根 div，查询时请按带 label 名称的 slider 或 img 角色定位。",
  "demo.docsD.rate.propAllowClear":
    "点击当前已选中的星会提交 0 而非星序号；键盘清零用 Home 或方向键（未绑定 Delete 键）。",
  "demo.docsD.rate.propCount": "渲染的星数与量表最大值（对应 aria-valuemax 和 End 键目标）；请传正整数。",
  "demo.docsD.rate.propDefaultValue": "非受控初始分数（默认 0），仅挂载时读取一次；传入受控 value 后忽略。",
  "demo.docsD.rate.propLabel": "作为 aria-label 的无障碍名称；省略时回退为内置语言包的本地化评分标签。",
  "demo.docsD.rate.propOnChange": "点击或键盘步进提交时回调夹在 [0, count] 内的整数分数，悬停预览不触发。",
  "demo.docsD.rate.propReadOnly":
    '切换为纯展示：role="img"、tabIndex 为 -1、移除 aria-valuemin/max/now，指针与键盘处理直接返回。',
  "demo.docsD.rate.propValue":
    "受控分数（取 value ?? inner）；提交值与 aria-valuenow 夹在 [0, count]，星标点亮直接按 n <= shown 判断。",
  "demo.docsD.rate.relField":
    "可补充表单提示或错误文案；Field 点击标签聚焦只查输入框，因此仍要用 Rate 自带 label 提供名称。",
  "demo.docsD.rate.relSlider": "需要小数步进或连续数值而非整数星数时改用滑块。",
  "demo.docsD.rate.relStatistic": "只需以数字加标签展示分数而无需星级交互时改用统计数值。",
  "demo.docsD.rate.relSwitch": "是非二选一的偏好设置请用开关，而非星级评分。",
  "demo.docsD.rate.varClear": "点击序号等于当前值的星（n === current）时提交 0 清零；悬停预览逻辑不受影响。",
  "demo.docsD.rate.varCount": "在单行 inline-flex 内渲染 count 颗星；默认 5 适合常规评分，7 或 10 适合更宽量表。",
  "demo.docsD.rate.varInteractive":
    '单个可聚焦 role="slider" 容器，带 aria-valuemin 0、aria-valuemax count 与夹紧后的 aria-valuenow 及聚焦光环。',
  "demo.docsD.rate.varReadOnly": '以 role="img" 与可访问标签呈现摘要，去掉数值范围属性、Tab 停靠与交互光标。',
  "demo.docsD.rate.when":
    "适合整数星级评分输入或摘要，只占一次 Tab 的 slider 角色（只读为 img）。步进为整数不支持半星；小数评分请用 Slider。",
  "demo.docsD.receipt.behMono":
    "票面基础字体为 font-mono text-sm text-ink，标题用 CARD_TITLE_SM 字排、合计金额用 font-serif text-lg font-bold text-accent 突出；数值统一 tabular-nums 等宽数字让金额列纵向对齐。",
  "demo.docsD.receipt.behNoCalc":
    "ReceiptCard 纯展示：内部不做加法也不格式化货币。宿主自行根据 lines（含 muted 折扣行）算出 total，并把格式化好的金额字符串传给每行 value 与 total。",
  "demo.docsD.receipt.behTruncate":
    "标签限制在 max-w-[60%] 内并省略截断，避免长标签挤垮点状引导线或把金额挤出票外。数值保持简短，长说明放在小票外的段落里。",
  "demo.docsD.receipt.exBareTitle": "无胶带、无印章行的小票基础形态",
  "demo.docsD.receipt.exBareWhy":
    "省略 tape 时根节点保持 .paper-contour 上的 w-fit 收缩宽度；省略 stamp 和 stampNote 后底部行整块不渲染，只保留 title、lines 与 total 核心信息。",
  "demo.docsD.receipt.exTapeTitle": "带胶带、前置图标、弱化行与编号印章的小票",
  "demo.docsD.receipt.exTapeWhy":
    "传入 tape 后 className 移到了外层 relative 容器，胶带 w-28 渲染在无裁剪轮廓上方；带 leading 的行垂直居中，stampNote 与 stamp 在两端对齐的底部行并排。",
  "demo.docsD.receipt.inhClassName":
    "className 落点随 tape 有无而变化：无 tape 时 className 合并在外层 .paper-contour max-w-full w-fit 容器上；有 tape 时 className 合并在外层 <div className={cn('relative w-full', className)}> 上，而内层 .paper-contour 固定为 w-full。内部 <article> 始终保持固定 paper-receipt 类名。",
  "demo.docsD.receipt.matFrag":
    "CARD_TITLE_SM 与 RECEIPT_LEADER 来自 @hezhijie0327/zjdesign/styles；.paper-contour 与 .paper-receipt 是 tokens/paper.css 中的纸张物理 CSS 类。",
  "demo.docsD.receipt.matLines":
    "页眉与合计之间的虚线分隔（border-line dashed）与每行标签和数值之间的点状引导线（RECEIPT_LEADER：mx-1 min-w-4 flex-1 border-b border-dotted border-line/80）形成票据层级。",
  "demo.docsD.receipt.matSummary":
    "ReceiptCard 的材质是锯齿打孔热敏纸而非普通圆角卡片：无裁剪的 .paper-contour 承载沿轮廓投影，内层 .paper-receipt 带上下锯齿遮罩——投影贴合撕纸轮廓而非矩形外框。刻意不使用 CARD 与 paper-optics。",
  "demo.docsD.receipt.propLines":
    "必填只读 ReceiptLine[] 明细数组，渲染在 <dl> 内。标签 <dt> 在 max-w-[60%] 内截断、字号 text-control；数值 <dd> 为 shrink-0 tabular-nums（金额字符串如 '¥1.16' 由宿主格式化好传入，组件不计算货币）；中间放 aria-hidden 的点状引导线（RECEIPT_LEADER）。",
  "demo.docsD.receipt.propMeta":
    "可选标题下方辅助行（mt-1 text-xs tracking-[0.15em] text-ink-3），放日期、单号或终端号。",
  "demo.docsD.receipt.propStamp": "小票尾部印章插槽 ReactNode（例如圆形 PAID 戳、Badge 或 Postmark 组件）。",
  "demo.docsD.receipt.propStampNote":
    "印章左侧可选的等宽编号/备注文字（font-mono text-xs tracking-wider text-ink-3，如 'NO. 20261225-0042'）。",
  "demo.docsD.receipt.propTape":
    "可选 PaperTapeProps（{ corner?: TapeCorner; seed: string; className?: string }）。在小票上方渲染 <Tape className={cn('w-28 bg-accent-soft/80', tape.className)} ... />；seed 必填并决定胶带的确定性纹理/位置。",
  "demo.docsD.receipt.propTitle":
    "小票抬头标题（商户名或订单标题），以 <h3 className={cn(CARD_TITLE_SM, 'tracking-wide')}> 居中显示在下边框为虚线的 header 中。",
  "demo.docsD.receipt.propTotal":
    "必填最终合计 ReactNode，渲染为合计行的 <span className='font-serif text-lg font-bold tabular-nums text-accent'>（上方为虚线分隔线）。按原样渲染（需要货币符号时请包含在字符串里）。",
  "demo.docsD.receipt.propTotalLabel":
    "合计行左侧可选标签（<span className='text-control font-medium text-ink'>，类型可选默认 undefined——建议传入如 'Total' 的文案避免左侧单元格为空）。",
  "demo.docsD.receipt.relDescriptions": "需要普通对齐键值字段而非锯齿票据隐喻时使用的结构化描述列表。",
  "demo.docsD.receipt.relPolaroid":
    "把 PolaroidCard 照片卡托与小票 ReceiptCard 放在一起展示的联合页（含贴胶带小票示例）。",
  "demo.docsD.receipt.relPostmark": "./paper 子路径的圆形邮戳组件 Postmark——放在 stamp 槽中并决定其装饰性或信息性。",
  "demo.docsD.receipt.relTable": "明细超出两列键值结构、需要多列数据表时的 Table 组件。",
  "demo.docsD.receipt.varBare":
    "省略 tape、stamp、meta 得到干净紧凑的小票（根节点 .paper-contour w-fit max-w-full 按内容宽度收缩，需要撑满时传 className='w-full'）。",
  "demo.docsD.receipt.varLines":
    "明细行支持 label、value 以及可选 muted（折扣/赠品行文字转 text-ink-3）与 leading（前置缩略图或图标槽——该行对齐从 items-baseline 切换为 items-center）。",
  "demo.docsD.receipt.varStamp":
    "印章行仅在 stamp 或 stampNote 至少一个为真时渲染：两者都有时 stampNote 居左、stamp 居右（justify-between）；只有 stamp 时靠右对齐（justify-end）。",
  "demo.docsD.receipt.varTape":
    "tape={{ seed, corner? }} 会把和纸胶带作为 .paper-contour 的兄弟节点渲染在外层 relative w-full 容器顶部，锯齿遮罩绝不会把胶带裁断。",
  "demo.docsD.receipt.when":
    "ReceiptCard 用于明细合计、token 用量费用拆分、订单摘要或票据式收据——等宽数字、点状引导线与锯齿纸边共同表达收银打印小票的语义。它的根本身就是打孔纸（无裁剪 .paper-contour 内的 .paper-receipt 锯齿遮罩），不是圆角卡片——切勿在外层再套 CARD 片段。普通键值数据展示请用 Descriptions 或 Table，而不是套用票据隐喻。",
  "demo.docsD.recipe.behA11y":
    "因为可点击 RecipeCard 在根 article 上设了 role='button'，封面 Badge 与配料 Tag（未传 onClick）都是非交互视觉标签——不要在可点击卡片的 title/ingredients ReactNode 里塞入链接或按钮。",
  "demo.docsD.recipe.behImageLoad":
    "封面走家族 Image 原子：加载失败会在相同的 size-full 几何槽位换成不透明失败占位块（封面框不会塌掉）。cover URL 变化时由 Image 内部 useImgFallback 重置加载状态。",
  "demo.docsD.recipe.exCoverTitle": "带封面、标签、用时份量和配料的可点击食谱卡",
  "demo.docsD.recipe.exCoverWhy":
    "字符串 title 同时作为封面 alt；minutes 与 servings 格式化为 25m 与 ×2 并配各自图标，配料映射为 xs 尺寸的 Tag 标签。",
  "demo.docsD.recipe.exRuledTitle": "无封面被动食谱卡与横线纸兜底封面",
  "demo.docsD.recipe.exRuledWhy":
    "省略 cover 使用 project-cover 横线纸 div；省略 minutes/servings 时不渲染 meta 行，title、tag 与配料保持干净间距。",
  "demo.docsD.recipe.inhStandalone":
    "RecipeCardProps 是独立接口：className 经 cn() 合并到根 <article>（带 group overflow-hidden）上；无 href 或额外 DOM 属性透传。导航请用 onClick 调路由。",
  "demo.docsD.recipe.matCover":
    "媒体槽采用 aspect-phi 黄金比例框；标签胶囊为 bg-surface text-ink 的不透明中性 Badge，标签可读性完全不依赖底层照片明暗。",
  "demo.docsD.recipe.matFrag":
    "这三个片段均来自 @hezhijie0327/zjdesign/styles；横线纸 .project-cover CSS 语言定义在令牌 CSS 而非 fragments.ts 中。",
  "demo.docsD.recipe.matLift":
    "CARD_HOVER_LIFT 与 CARD 的选择完全由是否传 onClick 决定——不要在被动卡片上用 className 硬加悬停抬起类。",
  "demo.docsD.recipe.matSummary":
    "RecipeCard 是 overflow-hidden 的 CARD 表面（带 group 类），顶部 aspect-phi 媒体槽裁切整齐：被动卡用静态 CARD，可点击卡用 CARD_HOVER_LIFT 表达拿起反馈，并只在可点击时给标题加悬停变色过渡。",
  "demo.docsD.recipe.propCover":
    "封面图片 URL 字符串（经 Image 原子加载，支持宿主资源路径）。省略时渲染横线纸 .project-cover div 而非图片。",
  "demo.docsD.recipe.propIngredients":
    "可选配料数组（readonly ReactNode[]），长度大于 0 时渲染为 <ul className='mt-2.5 flex flex-wrap gap-1.5'>，每项包一个 <Tag size='xs'>。",
  "demo.docsD.recipe.propMinutes":
    "可选数值准备分钟数，旁配 size-3 Clock 图标显示为 {minutes}m（原样拼接 m，因此传数字 25 而非字符串 '25 min'）。判断用 !== undefined，所以 minutes={0} 也会显示。",
  "demo.docsD.recipe.propOnClick":
    "可选 () => void 回调，使整张卡片可点击并支持 Enter/Space 键盘激活（preventDefault 防空格滚屏）。内部 Tag/Badge 均为非交互元素，不会产生按钮嵌套。",
  "demo.docsD.recipe.propServings":
    "可选数值份数，旁配 size-3 Users 图标显示为 ×{servings}（同样用 !== undefined 判断，servings={0} 也会显示）。",
  "demo.docsD.recipe.propTag":
    "可选菜系/分类标签，渲染为绝对定位在封面左上角（start-2.5 top-2.5）的 <Badge tone='neutral' variant='soft'> 并固定 bg-surface text-ink——不透明背景保证任何照片上文字对比度达 AA（绝不用半透明玻璃压照片文字）。",
  "demo.docsD.recipe.propTitle":
    "必填标题 <h3 className={cn(CARD_TITLE, onClick && 'transition-colors group-hover:text-accent')}>，同时当 title 为字符串时作为封面图的 alt（title 为 ReactNode 时封面图 alt 为空串）。",
  "demo.docsD.recipe.relEvent": "场景家族中同属被动/可点击抬起一致策略的活动卡片。",
  "demo.docsD.recipe.relImageAtom": "驱动 RecipeCard 封面加载与失败占位的底层 Image 原子。",
  "demo.docsD.recipe.relProject": "非美食类项目展示可参考具有相似封面与元信息节奏的 ProjectCard。",
  "demo.docsD.recipe.relTag": "配料项使用的 Tag 原语（size='xs'）。",
  "demo.docsD.recipe.varCover":
    "cover URL 渲染带加载状态管理的 Image 原子（fit='cover'、size-full、fallbackClassName='size-full'），alt 取字符串形式的 title（title 为 ReactNode 时取空串）；加载失败回退为家族失败占位块。",
  "demo.docsD.recipe.varInteractive":
    "onClick 使 article 变为 role='button'、tabIndex=0 并监听 Enter/Space，同时启用 CARD_HOVER_LIFT（标题在 group-hover 时变为 text-accent）；被动卡片保持静态 CARD。",
  "demo.docsD.recipe.varMeta":
    "minutes 与 servings 各自独立按 !== undefined 判断渲染：{minutes}m 配 Clock 图标、×{servings} 配 Users 图标——可只传其一或同时传；两者都省略时整行 meta 不渲染。",
  "demo.docsD.recipe.varRuled":
    "省略 cover 时在同一张 aspect-phi 媒体槽里渲染装饰性横线纸封面 <div aria-hidden='true' className='project-cover size-full' />，网格卡片高度依然对齐。",
  "demo.docsD.recipe.when":
    "RecipeCard 是食谱/菜品卡片场景：黄金比例（aspect-phi）封面图或横线纸兜底封面、照片上 AA 级可读的不透明标签胶囊、衬线标题、等宽用时/份量元信息与配料 Tag 胶囊。适合菜谱列表、菜单卡或美食博客网格。点击进详情时传 onClick（获得卡片抬起与键盘激活）；封面留空则展示装饰性横线纸封面。",
  "demo.docsD.scroll.behObserver":
    "ResizeObserver（可用时）同时监听外层滚动容器与内部内容盒，卸载时断开；挂载和 maxHeight 变化时先测量一次。每次滚动事件都会更新边缘状态以刷新内联 maskImage（4px 阈值决定各端是否渐隐）。由于每次滚动都会重渲染外层组件，滚动列表的子项尽量保持轻量。",
  "demo.docsD.scroll.behRtl":
    "RTL 适配：横向渐变方向根据 getComputedStyle(el).direction === 'rtl' 在 to left 与 to right 之间切换，横向滚动偏移使用 Math.abs(el.scrollLeft) 兼容 RTL 负值滚动模型。",
  "demo.docsD.scroll.behTouch":
    "边缘渐隐通过 CSS mask-image 作用于容器 alpha 通道——滚动内容上没有任何额外绝对定位遮罩 div，因此内部文字选择、链接与按钮点击绝不会被遮罩层拦截。",
  "demo.docsD.scroll.exHorizTitle": "横向 ScrollShadow 渐隐与隐藏滚动条",
  "demo.docsD.scroll.exHorizWhy":
    "orientation='horizontal' 给内容套上 w-max 轨道并在滚动框自身设置 overflow-x-auto overflow-y-hidden——标签在卡片内部横向滑动而不会撑宽 320px 页面，scrollbarNone 隐藏滚动条轨道。",
  "demo.docsD.scroll.exReachTitle": "带 onReachBottom 触底回调的纵向 ScrollShadow",
  "demo.docsD.scroll.exReachWhy":
    "maxHeight='10rem' 限定可视高度，当 scrollTop + clientHeight 进入 scrollHeight 末端 24px 内触发 onReachBottom——示例用状态标志避免重复触发。",
  "demo.docsD.scroll.inhStandalone":
    "ScrollShadowProps 是独立接口：className 直接合并到滚动容器 div 本身（圆角边框等装饰可直接通过 className 加在滚动框上）。内联 style（maskImage、maxHeight 等）由组件控制——props 不支持传 style 以避免与组件内联样式冲突。",
  "demo.docsD.scroll.matFrag":
    "SCROLLBAR_NONE 由 ScrollShadow.tsx 直接从 src/styles/fragments.ts 导入（隐藏滚动条的样式片段）。",
  "demo.docsD.scroll.matMask":
    "内联 linear-gradient maskImage 是让内容像素自身在边缘透明渐隐（作用于 alpha 通道，而不是在内容上面盖一条渐变色块）——无论底下是什么卡片底色或深色色板都不会出现颜色不匹配的阴影边，并支持 RTL 方向。",
  "demo.docsD.scroll.matSummary":
    "ScrollShadow 是纯滚动行为壳，自身没有背景色、边框或表面材质：静止类名只有 overflow 与滚动条类。底色和卡片纸面完全来自下层宿主（例如外包一层带 rounded-card border-line bg-surface 的卡片）。",
  "demo.docsD.scroll.propChildren":
    "渲染在滚动容器内的子内容（横向模式下外层再套一层 w-max 轨道 div）。请确保外层宿主容器有宽度约束（如 min-w-0），让溢出发生在滚动框内部而不是把宿主卡片撑宽。",
  "demo.docsD.scroll.propMaxHeight":
    "CSS 长度字符串（如 '12rem' 或 '320px'），以内联 style.maxHeight 应用到纵向滚动容器上，为纵向溢出提供高度上限。可选（省略则不设 max-height，除非宿主 flex 高度约束）；maxHeight 变化时副作用会重新测量。",
  "demo.docsD.scroll.propOnReach":
    "可选触底回调：滚动事件发生时若距当前轴末端不超过 24px 触发（纵向 scrollTop + clientHeight >= scrollHeight - 24，横向 maxOffset - |scrollLeft| <= 24）。组件内部不做防抖，符合条件的每次 scroll 事件都会调用——宿主务必用 loading/hasMore 状态守卫（例如只在 !loading && hasMore 时加载下一页）。",
  "demo.docsD.scroll.propOrientation":
    "'vertical'（默认）或 'horizontal'——决定滚动容器 overflow 类、内层是否加 w-max、按哪个轴测量（横向用 Math.abs(scrollLeft) 兼容负值 RTL 滚动位置）以及渐变方向（横向按 direction 为 to right 或 to left，纵向 to bottom）。",
  "demo.docsD.scroll.propScrollbarNone":
    "布尔值（默认 undefined 即 false）：应用 SCROLLBAR_NONE 替代默认 THIN_SCROLLBAR，保留原生滚动行为。",
  "demo.docsD.scroll.relFlow": "无限流/混合结果列表——滚动接近底部加载下一页的场景（宿主控制加载中状态）。",
  "demo.docsD.scroll.relList": "放在有高度上限的滚动面板内并配 ScrollShadow 渐隐提示的 List 列表。",
  "demo.docsD.scroll.relTable": "数据表在固定高度滚动容器内的组合参考（文章内 Markdown 表格已自带横向滚动壳）。",
  "demo.docsD.scroll.varEdgeOnly":
    "只在确有隐藏溢出的边缘应用渐隐（阈值 4px：起点 offset > 4、终点 maxOffset - offset > 4）：初始位于顶部时起点不渐隐（开头文字锐利）只渐隐底部；滚到底部后底部渐隐消失；完全不需要滚动时 maskImage 为 undefined（完全不遮罩）。",
  "demo.docsD.scroll.varFade":
    "fade 为沿滚动轴的渐隐宽度像素数（解构默认 14）。组件把线性渐变（起止按 fade 像素过渡到 black）直接写到内联 style 的 maskImage 与 WebkitMaskImage 上。",
  "demo.docsD.scroll.varOrientation":
    "orientation='vertical'（默认）纵向滚动（overflow-y-auto）并沿 to bottom 方向遮罩；orientation='horizontal' 设置 overflow-x-auto overflow-y-hidden，并在内部用一个 w-max 包裹 div 承载子内容使横向元素排在一条宽行内。",
  "demo.docsD.scroll.varScrollbar":
    "scrollbarNone 把滚动条样式从默认细滚动条换成 SCROLLBAR_NONE（隐藏滚动条轨道但保留滚轮/触摸/触控板滚动——绝不禁止滚动本身）。",
  "demo.docsD.scroll.when":
    "ScrollShadow 为超长列表、横向条或胶囊行加上 alpha mask-image 边缘渐隐（不靠额外遮罩 div），并可选提供触底回调 onReachBottom。组件自身就是滚动容器（纵向 overflow-y-auto，横向 overflow-x-auto overflow-y-hidden），通过 scroll 事件与 ResizeObserver 测量可滚动溢出。适合需要渐隐提示下方/侧方还有内容的滚动面板；需要表头列排序与分页器时请用 Table/ProTable。",
  "demo.docsD.sealed.behActions":
    "解锁后 DossierSheetView 右上角 actions 插槽包含：仅当解密数据带 markdown 源文本时才出现的 Markdown 复制按钮 CopyButton，以及打印按钮 PrintButton（传 brand、closeLabel、hint、label、title=post.title、wordmark=false）。PrintButton 默认按 data-print-source 选择器找到本纸面容器打印。",
  "demo.docsD.sealed.behCryptoSafety":
    "解密在浏览器端 WebCrypto 内完成（PBKDF2/AES-GCM 信封经 ./crypto 原语，Node 加密端代码绝不进入浏览器图）。会话解锁缓存把已解锁包保存在页面会话内存中（首次输入密码成功后通过密钥材料缓存供 unlockCachedEnvelope 复用——同密钥加密的姊妹版本切换时无需重新从密码派生即可静默打开）。",
  "demo.docsD.sealed.behRevealScroll":
    "通过锁屏提交解锁成功时（createUnlockSubmit 回调）会设置 revealSheet ref 标记并写入 bundle；sheet 变化的副作用检测到纸面顶部被吸顶应用栏（.app-bar 高度 + 40px 余量）遮挡时，才用 animateScroll 平滑滚回标题——减少动态效果下 animateScroll 瞬时到位。从缓存初始挂载或切换语言触发的更新不设 revealSheet，因此来回切换已解锁语言不会突然拽动滚动位置。",
  "demo.docsD.sealed.behUnlockParse":
    "解锁包按版本存于 bundles：解密出的 HTML 通过 parseDossierSheet(unlocked.html) 解析为结构化 DossierSheet（letterhead + bands）再交给 DossierSheetView；同时传 fallbackName={post.title}、unitLabels（labels.units 与目录默认合并）、postmark（当前查看日期 YYYY.MM.DD）、renderProse 与 needsKatex={post.needsKatex}。",
  "demo.docsD.sealed.exOpenTitle": "公开未加密序言分支（传 contentHtml 不传 locked）",
  "demo.docsD.sealed.exOpenWhy":
    "base 传 contentHtml 且不传 locked 信封，因此 SealedDossier 立即渲染 SectionHeading 加 renderProse(contentHtml)，无锁屏、无 PBKDF2 派生、无网络请求。完整的密码解锁与姊妹语言联动流程保留在上方 Playground 中。",
  "demo.docsD.sealed.inhStandalone":
    "SealedDossierProps 是独立接口：根节点为 <div className={className}>（className 可选合并到该外层 div）。内部第一行永远是 <SectionHeading className='print-hide' variant='plain'>，下方根据状态渲染解锁后的 [data-print-source] 纸面容器（内嵌 DossierSheetView）或 <div className='mx-auto max-w-3xl'> 的锁屏/公开正文容器。",
  "demo.docsD.sealed.inhVariantTypes":
    "DossierVariant、SealedDossierLabels 等类型均由包导出；LockScreen 的 labels 属性接收 Partial<LockScreenLabels>——Partial 意味着 lock 里省略的键交给 LockScreen 自身内置文案默认兜底。",
  "demo.docsD.sealed.propActive":
    "受控当前语言版本（默认 'base'，有 alt 时可为 'alt'）——宿主把 Segmented/标签页状态接上来切换语言；切换会更新当前标题、日期，并在满足条件时触发静默解锁。",
  "demo.docsD.sealed.propAlt":
    "可选的姊妹语言 DossierVariant，需与 base 使用相同密钥材料加密，才能利用会话缓存解锁静默打开。",
  "demo.docsD.sealed.propBase":
    "主文档必填 DossierVariant（{ slug: string; title: string; date?: string; locked?: LockedEnvelope; contentHtml?: string; needsKatex?: boolean }）。slug 用于缓存键与 LockScreen 种子；title 用作 DossierSheetView 的 fallbackName 与打印标题；date 格式化尾部邮戳。",
  "demo.docsD.sealed.propBrand":
    "转发给打印动作的品牌文字与文件名前缀（传给 DossierSheetView 内 PrintButton 的 brand，并固定 wordmark={false}——纯纸打印不重复插入品牌抬头行但保留文件名前缀）。",
  "demo.docsD.sealed.propLabels":
    "必填 SealedDossierLabels——严格必填字段只有 sectionTitle: string；可选：sectionEn、copyMarkdown（缺省回退 t('copy.markdown')）、print、printClose、printHint、lock（Partial<LockScreenLabels> 传给 LockScreen）与 units（{ age?, experience?, year? }，省略回退包内置 i18n 单位文案）。实际加密场景建议补全本地化 lock 文案以获得完整解锁表单体验。",
  "demo.docsD.sealed.propNamespace":
    "会话解锁缓存键的命名空间前缀（解构默认 'dossier'）。同一页面挂多个不同加密文档时请传入各自专属的 namespace，避免缓存键互相覆盖串号。",
  "demo.docsD.sealed.propPostmarkLabel":
    "小票/简历尾部邮戳的文字标签（解构默认 'RESUME'）；邮戳日期为当前查看日期（解锁出纸面当日本地日期，YYYY.MM.DD 格式，动态计算而非文档发布日）。",
  "demo.docsD.sealed.propRenderProse":
    "必填渲染函数 (html: string, needsKatex?: boolean) => ReactNode：既传给解锁后 DossierSheetView 的 renderProse 渲染内部 HTML 段落，也在公开未加密分支直接调用（入参 post.contentHtml 和 post.needsKatex）。请接宿主的 Markdown/HTML 渲染管线（如 Markdown htmlMode='allow'），当 needsKatex 为真时确保公式渲染就绪。",
  "demo.docsD.sealed.relDossierSheet":
    "已持有解析好的 DossierSheet 数据、不需要密码信封层时直接使用的 DossierSheetView 组件路由。",
  "demo.docsD.sealed.relLockScreen": "SealedDossier 解锁前内嵌的独立 LockScreen 密码锁屏组件。",
  "demo.docsD.sealed.relMarkdown": "本示例 renderProse 管线中用于渲染文档内 HTML/Markdown 段落的 Markdown 组件。",
  "demo.docsD.sealed.relPrint": "解锁后简历操作栏中用于纯白纸打印 PDF 的 PrintButton 组件。",
  "demo.docsD.sealed.varActive":
    "active（'base' | 'alt'，默认 'base'）按 lang = active === 'alt' && alt ? 'alt' : 'base' 解析——即使传了 active='alt' 但忘了传 alt，也会安全回退到 base 而不会渲染 undefined。",
  "demo.docsD.sealed.varLocked":
    "加密变体（base.locked 为 LockedEnvelope）：解锁前渲染 <LockScreen> 密码锁屏；解锁结果缓存在会话内存中，缓存键由 namespace 与 slug 组成（主版本 namespace:slug，姊妹版本 namespace:slug-alt）。",
  "demo.docsD.sealed.varOpen":
    "公开未加密变体（base 传 contentHtml 且不传 locked）：post.locked 为假值走直接渲染分支，调用 renderProse(post.contentHtml ?? '', post.needsKatex)——零 PBKDF2/AES 密钥派生开销、无密码界面。注意：公开分支是在 SectionHeading 下方直接渲染 renderProse 的结果（不会经过 parseDossierSheet 也不会套 DossierSheetView，因为 DossierSheetView 只在解密密文后挂载）。",
  "demo.docsD.sealed.varSibling":
    "姊妹语言切换（传 alt 且 active='alt'）：当任一变体已在本次会话解锁（bundles 非空）时，切到尚未有解锁包的变体会调用 unlockCachedEnvelope(cacheKey, target.locked, '', { assetSlug: base.slug }) 利用会话缓存的密钥材料静默打开（失败静默 catch 保持原锁定态）。",
  "demo.docsD.sealed.when":
    "SealedDossier 是基于 LockScreen、WebCrypto 信封解锁与 DossierSheetView 的双语加密简历控制器：未解锁前渲染密码输入锁屏；解锁主语言后，同一密钥材料加密的姊妹语言版本可静默解锁；解锁后渲染带 Markdown 复制和纯白纸打印操作的 DossierSheetView。它还支持公开未加密分支（传 contentHtml 而不传 locked 信封），无需密码立即通过宿主 renderProse 渲染——适合公开序言或发布说明。",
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
  "demo.docsD.share.behComposeCard":
    "隐藏二维码放在 <div aria-hidden='true' className='sr-only'> 中，固定使用高对比打印墨色/底色 QR_INK（#1e1b16）与 QR_BG（#fffefb），alignmentColor 也固定为 QR_INK（定位十字线纯墨而非绿色 ok 令牌），尺寸 size={120}——在深色/OLED 主题下也能被摄像头稳定识别（canvas 光栅化读不到 CSS 变量）。序列化后的 SVG 交给 composeShareCard 绘制。",
  "demo.docsD.share.behPlaceholders":
    "预览区在 Blob URL 生成后显示预览图（alt 取 labels.cardAlt，max-h-80 圆角阴影）；生成前显示固定 h-80 w-56 的 bg-surface-2 占位盒（合成中显示 cardMaking 文案并带 animate-pulse，若合成失败未产图则占位盒文字为空）。composeShareCard 为异步函数，失败会被 useComposedShareCard 捕获并把合成中标志复位，不会导致弹窗崩溃。",
  "demo.docsD.share.behSaveFallback":
    "系统分享调用 navigator.share({ text: shareText ?? cardSubtitle, title: shareTitle ?? cardTitle, url: href }) 并吞掉拒绝（用户主动取消系统面板的 AbortError 不报错不弹错误提示）。复制链接走 useCopy(2000)，复制后展示 2000ms 的已复制反馈窗口。",
  "demo.docsD.share.exOpenTitle": "默认关闭并使用同源封面的 ShareSheet",
  "demo.docsD.share.exOpenWhy":
    "封面图使用本地同源图片（不会污染 canvas 导致 toBlob 失败）并固定数组引用。open 初始 false 使 Modal 不挂载、不跑 canvas 合成，直到点击分享按钮。",
  "demo.docsD.share.inhStandalone":
    "ShareSheetProps 是独立接口（没有 className 属性）：弹窗宽度固定 max-w-sm、内边距 p-6、预览图最大高度 max-h-80。Modal 通过 portal 挂到外层文档，依赖祖先类选择器的页面 CSS 作用不到弹窗内部——请通过属性配置。",
  "demo.docsD.share.propBrandLines":
    "卡片模板固定文案（四个均必填字符串、无默认值）：kicker（卡片顶部金点旁的品牌字）、footer（底部域名/站点字）、scanLabel（二维码下方扫码说明）与 stamp（强调色印章文字）。组件不替这些字段编造默认文案——不需要显示时只能显式传空字符串。",
  "demo.docsD.share.propCardSubtitle":
    "合成卡片上的副标题文字，同时作为系统分享的默认分享文本（shareText ?? cardSubtitle）。",
  "demo.docsD.share.propCardTitle":
    "合成卡片上的主标题文字，同时作为系统分享的默认标题（shareTitle ?? cardTitle——空值回退，若显式传空字符串则保留空字符串）。",
  "demo.docsD.share.propCovers":
    "封面拼图图片 URL 数组（同源/CORS 安全地址，1–9 张）。由 composeShareCard 绘制到离屏 canvas 上——调用方只需传 URL 字符串，不需要传 ImageBitmap。",
  "demo.docsD.share.propFileName":
    "保存卡片按钮的下载文件名（DownloadButton 的 download 属性）。解构默认 'share-card.png'。",
  "demo.docsD.share.propHref":
    "必填绝对分享链接：编码进隐藏二维码（size=120、value=href）合成到卡片上，供复制链接按钮复制，并作为 url 传给 navigator.share。",
  "demo.docsD.share.propLabels":
    "必填 ShareSheetLabels：title（同时作为 Modal 可访问名称）、hint、saveCard、copyLink、copied、systemShare、cardMaking、cardAlt 共 8 个必填字符串；可选 eyebrow 经 ShareSheetHeading compact 形态显示在眉题位置。所有 labels 均由宿主本地化——组件内部不给按钮文案默认回退。",
  "demo.docsD.share.propOnClose": "必填关闭回调传给 Modal（按 Escape、点击遮罩或弹窗关闭控件触发）。",
  "demo.docsD.share.propOpen":
    "必填布尔值控制 Modal 开关；为 false 时 Modal 关闭且 useComposedShareCard 清空 cardUrl/cardMaking 并释放对象 URL。",
  "demo.docsD.share.propShareMeta":
    "可选 shareTitle / shareText 只覆盖系统原生分享的标题与正文；复制链接和二维码始终使用 href。省略时回退使用 cardTitle / cardSubtitle。",
  "demo.docsD.share.relCopy": "复制按钮原语——ShareSheet 内部使用带 copied 反馈标签的 CopyLinkButton 封装。",
  "demo.docsD.share.relPoster":
    "支持完全自定义海报合成回调的 PosterShareSheet（max-w-3xl 宽版布局并展示实时二维码面）。",
  "demo.docsD.share.relPostmark":
    "邮戳视觉风格关联：ShareSheet 通过 stamp 字符串直接把印章画进 canvas 卡片，而 Postmark 是 DOM/CSS 邮戳组件。",
  "demo.docsD.share.relQr": "ShareSheet 隐藏固定打印二维码源所用的 QRCode 组件（value=href、size=120）。",
  "demo.docsD.share.varActions":
    "底部按钮按卡片就绪状态动态切换主次：未生成 cardUrl 时复制链接按钮为主按钮（primary={!cardUrl}）、保存卡片按钮暂不显示；生成后保存按钮变为主按钮、复制链接降为次按钮。系统分享按钮只在平台支持 navigator.share 时出现。",
  "demo.docsD.share.varCovers":
    "covers 是封面图 URL 只读数组（契约：完整 URL、同源、1–9 张拼图）。请传同源路径或开启 CORS 的图片地址——跨域无 CORS 图片会污染 canvas 导致 toBlob 合成失败。同时保持数组引用稳定（用常量或 useMemo），避免父组件无关重渲染导致已打开的卡片反复重新合成。",
  "demo.docsD.share.varOpen":
    "在纸质 Modal 上做受控 open/onClose。关闭时 useComposedShareCard 不做合成并释放旧 Object URL；打开期间修改 covers 或文案字段会通过 memo 的 composeCard 依赖重新触发合成。",
  "demo.docsD.share.when":
    "ShareSheet 是紧凑的受控分享弹窗（Modal max-w-sm），在 canvas 上合成带封面拼图、二维码、印章和品牌文案的分享小卡，并提供保存卡片 PNG、复制链接和系统分享。适合按标准模板分享文章/页面（传 cardTitle、cardSubtitle、covers、stamp 即可）。如果已有自己的海报合成函数请用 PosterShareSheet。",
  "demo.docsD.streamdown.behCaret":
    "每个开放尾部只有一套光标：散文尾部通过 zj-streaming-tail 在最后块元素 ::after 绘制（无额外 DOM 节点），代码/公式尾部在下方 aria-hidden 行渲染 .zjs-inline-caret 节点；useExitPresence 让收尾光标柔和淡出，打印全隐藏。",
  "demo.docsD.streamdown.behFreeze":
    "已完成分块经 useIncrementalBlocks 冻结，以 startOffset 为 key 用 memo 化 Markdown 渲染——后续每拍不重解析不重挂载，也没有逐字 DOM span。",
  "demo.docsD.streamdown.behInlineClose":
    "开放文本尾部先经 softCloseInlineTail 在视图层补齐未闭合的 ** 粗体、~~ 删除线与代码定界符，源文本保持不变；定稿块按原文精确渲染。",
  "demo.docsD.streamdown.behOpenTail":
    "openTailView 让已接收内容即时可见而不扣留行：未闭合围栏立即进纯文本 CodeCard，未闭合 $$ 先以等宽源码展示、闭合后一次 KaTeX 渲染，半截链接保留文字隐藏残链。",
  "demo.docsD.streamdown.behReveal":
    "揭示长度初始化为首帧文本长度，首次挂载即画出已有前缀；只有后续增长才进缓冲队列，后台隐藏标签页直接追平避免切回时慢放补播。",
  "demo.docsD.streamdown.exOpenTitle": "软闭合粗体的开放流式尾部",
  "demo.docsD.streamdown.exOpenWhy":
    "未闭合的 ** 定界符经纯视图软闭合立即渲染为粗体，活跃散文尾部同时显示一枚 CSS 绘制的呼吸光标。",
  "demo.docsD.streamdown.exSettledTitle": "settled 定稿直出且无光标",
  "demo.docsD.streamdown.exSettledWhy":
    "settled 跳过错峰缓冲并在追平后隐藏尾部光标；Streamdown 始终开启的强调规范化依然生效。",
  "demo.docsD.streamdown.inhStandalone":
    "StreamdownProps 剔除了 normalize，也不接受 htmlMode、lightbox、codeWrap 等 Markdown 专有属性；className 合并到外层容器 div，不透传其余 DOM 属性。",
  "demo.docsD.streamdown.propComponents":
    "转发给冻结分块与开放尾部视图的标签组件覆盖；传入 code 或 pre 时同时启用自定义围栏原地对账路径。",
  "demo.docsD.streamdown.propContent":
    "累计的线上 Markdown 前缀：前缀追加式增长走平滑释放，非前缀替换或变短立即直出全部原文。",
  "demo.docsD.streamdown.propSettled":
    "标记宿主流结束：立即旁路揭示缓冲，待已揭示文本与 content 相等后执行精确终态分块对齐。",
  "demo.docsD.streamdown.propSmoothing":
    "传给 useStreamReveal 的节奏预设；settled、realtime 预设、关闭动效或系统减弱动效时会自动旁路直出原文。",
  "demo.docsD.streamdown.relCitation": "通过 components 自定义链接映射时可用于渲染引文角标与来源胶囊。",
  "demo.docsD.streamdown.relEngine":
    "底层引擎演示页，可分别直接驱动 StreamingMarkdown 与 StreamingBlocks 观察节奏与冻结行为。",
  "demo.docsD.streamdown.relIslands": "冻结分块与开放围栏外壳内部渲染的代码卡与图表岛组件。",
  "demo.docsD.streamdown.relMarkdown": "定稿文档渲染器，提供完整 HTML 策略、表格文案与灯箱选项。",
  "demo.docsD.streamdown.typeSmooth":
    "StreamdownProps 类型为 Omit<StreamingMarkdownProps, 'normalize'>；SmoothPreset（realtime / balanced / silky）一并从 markdown 子路径导出。",
  "demo.docsD.streamdown.varBalanced":
    "默认 balanced 预设按 80ms 窗口连续释放（带小数累积），并在字符块超过 120ms 延迟上限前加速追赶。",
  "demo.docsD.streamdown.varRealtime":
    "0ms 揭示延迟：跳过抖动缓冲，每拍原样显示已接收前缀，尾部状态仍由 settled 控制。",
  "demo.docsD.streamdown.varSettled": "开启终态对齐：隐藏光标、一次性刷出完整原文并切换到定稿分块结构。",
  "demo.docsD.streamdown.varSilky":
    "把基础释放窗口放宽到 96ms（默认 80ms）让成批 token 更柔和，同时保留 120ms 硬延迟上限。",
  "demo.docsD.streamdown.when":
    "锁定开启强调规范化的 StreamingMarkdown 预设（内部仅传 normalize）。适合实时 LLM 回答与工具摘要；定稿静态文档请用 Markdown。",
  "demo.docsD.table.behCapsule":
    "复制胶囊挂在外层不滚动容器上，表格横滑不会带走它；平时透明隐藏，悬停或聚焦显现，触屏粗指针设备保持常显。",
  "demo.docsD.table.behCopyLazy":
    "复制值是点击时才执行的 getter：优先从 HAST 节点序列化，无 node 时回退解析渲染后的 DOM 表格；未点击不做任何序列化。",
  "demo.docsD.table.behEdgeCue":
    "表格在内部容器横向滚动不撑宽页面；仅对隐藏溢出超过 4px 的一侧加 18px 透明渐隐遮罩（感知 RTL，由 ResizeObserver 与滚动更新），并设 data-edge-cue——文字上不叠任何覆盖层。",
  "demo.docsD.table.behEscape":
    "序列化保留行内格式并用更长反引号串包裹行内代码，把竖线转义为 \\|、换行转为 <br>；缺格行自动补空列保持矩形。",
  "demo.docsD.table.exMdLabelsTitle": "通过 Markdown labels 自动套用表格",
  "demo.docsD.table.exMdLabelsWhy":
    "常规用法无需手动挂载 MarkdownTable：给 Markdown 传 labels 即可让 GFM 表格自动获得滚动框、边缘渐隐与复制胶囊。",
  "demo.docsD.table.exStandaloneTitle": "传入行子节点的独立 MarkdownTable",
  "demo.docsD.table.exStandaloneWhy":
    "把 thead、tbody 直接放进组件自带的 table 并使用自定义文案；因未传 node，复制时回退序列化 DOM 表格。",
  "demo.docsD.table.inhStandalone":
    "独立接口：className 经 cn(MD.table, className) 合并到内层 table 元素，style 同样落在该 table 上，都不作用在外层 group/table 容器。",
  "demo.docsD.table.propChildren":
    "放进组件自带 table 内的行区段（thead、tbody、tr）；只传行区段，不要再传一层外层 table 以免表格嵌套。",
  "demo.docsD.table.propLabels":
    "可选 copyTable 与 copied 文案，作为 label 与 copiedLabel 传给 CopyButton，默认取内置语言包文案。",
  "demo.docsD.table.propNode":
    "react-markdown 传入的 HAST table 节点，存入 ref 供复制时惰性序列化，比抓取 DOM 还原度更高。",
  "demo.docsD.table.relComparison": "用于产品或套餐功能矩阵并列对比的专用表格。",
  "demo.docsD.table.relDataTable": "面向排序与交互行等应用数据网格场景，区别于正文内嵌表格。",
  "demo.docsD.table.relMarkdown": "自动把 GFM 与允许的原生 HTML 表格映射到 MarkdownTable，并按字符串 memo 化标签。",
  "demo.docsD.table.relProse": "表格已是 HTML 而非 Markdown 时使用的排版包装容器。",
  "demo.docsD.table.varExtensions":
    "本页还展示共享 remark 扩展：emoji 短代码、定义列表、==高亮==、Callout 与关闭单波浪线的 GFM 删除线。",
  "demo.docsD.table.varGfm": "对齐冒号渲染为单元格对齐样式，序列化时再写回对应分隔冒号；转义 \\| 保留在单元格内。",
  "demo.docsD.table.varLabels": "分别自定义浮动复制胶囊的默认文案与复制成功反馈文案。",
  "demo.docsD.table.varRawHtml":
    'htmlMode="allow" 下带 colSpan/rowspan 的原生表格经白名单渲染并仍套 MarkdownTable 外壳；默认 escape 模式下块级表格显示为代码。',
  "demo.docsD.table.when":
    "MarkdownTable 提供横向滚动框、边缘渐隐提示与复制为 Markdown 胶囊。常规使用走 <Markdown labels={...}> 自动映射；只有自定义 react-markdown 映射或独立表壳时才直接挂载。",
  "demo.docsD.tag.behCollapse":
    "内部维护折叠状态（初始 false——TagGraphCard 不对外暴露 collapsed 受控属性），由右上角折叠 IconButton 切换（带 aria-controls 指向图谱区域 id、expanded 绑定 !collapsed）。内容放在 <Collapse open={!collapsed} unmountAfterHide={false}> 中：不销毁隐藏使 canvas 保持挂载，节点位置与用户缩放平移状态在折叠/展开间保留，同时模拟循环在折叠时休眠而不销毁。",
  "demo.docsD.tag.behFocusMissing":
    "focusNode(tag) 在模拟节点表中查找该标签：找到时唤醒模拟并把 viewRef 视角平移到该节点居中（zoom 取当前 zoom 与 0.9 的较大值，panX = cw/2 - node.x*zoom）；即使该标签不在当前快照节点里（比如超出 coTagGraph 的前 40 名导致 node 不存在），仍会更新选中态并调用 onSelectTag(tag)，保证宿主过滤照常生效。",
  "demo.docsD.tag.behNeighbors":
    "选中标签非空时，下方详情面板显示标签文字（带 dir='auto' 兼容双向文字）与清除按钮 IconButton（onSelectTag(null)）；若存在相连边，筛选与选中标签相连的边并只取前 8 个（slice(0, 8)）渲染为 CHIP_OUTLINE + CHIP_OUTLINE_IDLE 胶囊按钮，点击相邻标签调用 onSelectTag(neighbor)。",
  "demo.docsD.tag.behReduced":
    "动态契约：在系统 prefers-reduced-motion 或 MotionProvider enabled={false}（!motionAllowed）下，模拟先预收敛布局再一次性画成静态 canvas 帧——不跑实时力导向迭代也没有连续 requestAnimationFrame 循环；外部 activeTag/query 更新只触发单次重绘而不启动动画循环。",
  "demo.docsD.tag.behSeed":
    "力导向模拟使用确定性 mulberry32 种子伪随机数（文件末尾 mulberry32 函数），每轮布局初始节点位置完全一致而非 Math.random 随机抖动。画布命中检测、拖拽固定节点（node.pinned）、滚轮缩放与平移通过 canvas 原生 pointer/wheel 监听实现（touch-none 防止浏览器在画布上触发默认触摸滚动）。",
  "demo.docsD.tag.exFilterTitle": "受控过滤与外部 focusTag 交接选中节点",
  "demo.docsD.tag.exFilterWhy":
    "activeTag 初始为 'tokens' 让相邻标签胶囊立即显示；Focus paper node 按钮设置 focusTag，镜头聚焦完成后由 onFocusConsumed 将其清回 null；useMemo 保持 graph 引用稳定避免无关渲染重建布局。",
  "demo.docsD.tag.exStatesTitle": "graph 为 null（加载中）、空节点数组与 error 优先级对照",
  "demo.docsD.tag.exStatesWhy":
    "三个带独立可访问名称的区块并排对比：graph={null} 的骨架屏、空 nodes 的空状态，以及 error 为 true 时覆盖 graph={null} 的错误提示——这三种状态都不会挂载 canvas。",
  "demo.docsD.tag.inhStandalone":
    "TagGraphCardProps 是独立接口（注意它没有 className 属性！）——根节点是 <section aria-label={title ?? t('taggraph.title')}>，内部类名固定。需要外边距、限宽或最大宽度约束时请在外层自行包一个 div。",
  "demo.docsD.tag.matChips":
    "相邻标签胶囊在 Button variant='bare' 上复用 CHIP_OUTLINE + CHIP_OUTLINE_IDLE，与全局标签筛选条的描边胶囊语言一致。",
  "demo.docsD.tag.matFrag":
    "CARD、CHIP_OUTLINE、CHIP_OUTLINE_IDLE 与 EYEBROW 是 TagGraphCard.tsx 直接从 @hezhijie0327/zjdesign/styles 导入的四个片段常量。",
  "demo.docsD.tag.matSummary":
    "TagGraphCard 的纸面与画布分层干净：眉题标题（EYEBROW）下方是 CARD（bg-surface paper-optics）外壳包裹的 bg-surface 圆角画布底——平面哑光纸面，绝不在节点背后铺玻璃。连线与节点填色在 canvas 中以令牌色配合专门调整的透明度绘制，light/dark/black 三档色板都清晰可读。",
  "demo.docsD.tag.propActiveTag":
    "受控当前选中标签字符串或 null（解构默认 null）。非空时显示在画布下方的选中详情面板中（内部 selected = activeTag）。",
  "demo.docsD.tag.propError":
    "错误布尔标志（默认 false），为真时优先于 null/空数据/正常图状态渲染错误 EmptyState（文案 t('taggraph.error')）。",
  "demo.docsD.tag.propFocusTag":
    "外部交接标签（默认 null）。非空时触发两个副作用：一个立即 setCollapsed(false) 确保即使读者折叠了卡片也会展开露出图谱；另一个（focusTag && graph 时）排一个 0ms 定时器（清理时 clearTimeout），等力导向布局副作用初始化完节点后执行 focusNode(focusTag)，再调用 onFocusConsumed?.()。宿主必须在 onFocusConsumed 中把 focusTag 清回 null。",
  "demo.docsD.tag.propGraph":
    "TagGraph（{ nodes: TagGraphNode[]; edges: TagGraphEdge[] }）或表示加载态的 null。边里的 a、b 标签名应对应 nodes 中的 tag——模拟的并查集与边循环会检查 parent.has 并跳过不在节点表中的悬空边端点。nodes/edges 是确定性力导向模拟的输入。",
  "demo.docsD.tag.propOnSelectTag":
    "必填 (tag: string | null) => void 回调。画布点击命中、相邻标签胶囊点击、清除按钮（onSelectTag(null)）以及 focusTag 交接（focusNode 中调用 onSelectTag(tag)）都会触发。请用 useCallback 保持函数引用稳定以免 focusNode 身份频繁变化。",
  "demo.docsD.tag.propQuery":
    "宿主搜索文本（解构默认 ''）：副作用把 query.trim().toLowerCase() 存入 queryRef 并唤醒重绘，使匹配的标签保持高亮、不匹配的压暗——它只改变高亮而不从布局中删节点。",
  "demo.docsD.tag.propTitle":
    "眉题标题文字（默认取包目录 t('taggraph.title')），同时作为根 <section aria-label> 的标签。当 graph 非 null 时标题旁还会拼接一段统计信息（节点数/连线数，t('taggraph.stats')）。",
  "demo.docsD.tag.relInput":
    "与宿主搜索 Input 配合接到 TagGraphCard 的 query 属性实现匹配标签点亮（正如本页 Playground 所示）。",
  "demo.docsD.tag.relResultsFlow": "把标签选中与结果列表过滤联动时可参考的结果流组合模式。",
  "demo.docsD.tag.relTag": "在图谱旁以列表展示标签本体的 Tag 原语。",
  "demo.docsD.tag.varError":
    "error={true} 优先级高于 graph 状态（在 !graph 和空 nodes 判断之前检查），在共享的 h-[240px] sm:h-[300px] 舞台盒内居中渲染 <EmptyState bare className='px-4' line={t('taggraph.error')} />——哪怕 graph 同时是 null 或非空。",
  "demo.docsD.tag.varFilter":
    "activeTag 是由宿主控制的当前标签过滤（默认 null）：点击画布节点或相邻标签胶囊会回调 onSelectTag，再次点击已选中的标签会切回 null（取消选中）。外部修改 activeTag 只同步内部引用并重绘，不会回头再触发 onSelectTag 造成死循环。",
  "demo.docsD.tag.varGraphData":
    "graph 属性类型为 TagGraph | null：graph={null} 表示加载中（舞台盒内居中放骨架条），{ nodes: [], edges: [] } 表示空数据（舞台盒内居中放带 Network 图标的 EmptyState），nodes 非空时才挂载 canvas 关系网络。四种状态共享同一 p-3 + h-[240px] sm:h-[300px] 舞台槽与提示行轨道，数据落地时卡片外高零跳变。",
  "demo.docsD.tag.varHandover":
    "focusTag 用于把外部（如详情检查器里的标签胶囊）选中的标签交接给图谱：若卡片折叠会自动展开，待节点布局初始化后将视角居中到该节点并调用 onFocusConsumed 让宿主清空 focusTag。",
  "demo.docsD.tag.when":
    "TagGraphCard 是 GraphRAG / 标签共现关系透镜：用 canvas 绘制按使用频次决定大小的概念标签力导向网络，并配选中标签详情与相邻标签胶囊面板。适合在带标签的数据集（记忆、会话、研究笔记）中探索标签关系并通过 onSelectTag 过滤父级列表。宿主有带标签的行数据时用 coTagGraph(rows) 在客户端构建（按使用次数取前 40 个标签节点，共现行数为边权重），也可直接传服务端聚合好的 TagGraph。",
  "demo.docsD.textarea.behControlled":
    "不保存内部草稿：受控 value 只靠 onChange 更新，defaultValue 仅初始化一次非受控文本，外部重置 value 立即生效。",
  "demo.docsD.textarea.behDisabled":
    "原生 disabled 属性阻止编辑与聚焦，INPUT 片段自带的 disabled 样式同时降低不透明度并屏蔽指针事件。",
  "demo.docsD.textarea.behFixed":
    "不随内容自动增高：高度由 rows 决定，直到用户拖动纵向缩放手柄或传入高度类；自动增高的聊天输入请用 TipTap 系组件。",
  "demo.docsD.textarea.exDraftTitle": "带字数上限的受控草稿",
  "demo.docsD.textarea.exDraftWhy":
    "maxLength 原生限制 280 字符，外部计数器读取同一受控草稿值；行数固定为 5 不自动变化。",
  "demo.docsD.textarea.exGridTitle": "两行紧凑与六行长文对比",
  "demo.docsD.textarea.exGridWhy":
    "两个非受控 Textarea 设置不同 rows 与 aria-label 放在响应式网格中，各自在列内独立纵向缩放。",
  "demo.docsD.textarea.inhNative":
    "完整继承 TextareaHTMLAttributes 无剔除键；value、defaultValue、name、placeholder、maxLength、readOnly、wrap 与 aria-* 全部透传到原生 textarea。",
  "demo.docsD.textarea.inhRef":
    "forwardRef 把 ref 指向原生 textarea，className 经 cn() 直接合并到同一个 textarea 上——中间没有外层 span 容器。",
  "demo.docsD.textarea.inhRows":
    "rows 经解构默认值为 4，从 props 中取出后直接写到 textarea 上，因此显式传 rows={undefined} 仍会得到 4。",
  "demo.docsD.textarea.matFrag":
    "来自 @hezhijie0327/zjdesign/styles 的字段状态片段；className 直接落在 textarea 上，布局覆盖通过 props 直接叠加即可。",
  "demo.docsD.textarea.matIdle": "invalid 为假时由 INPUT_IDLE 提供与 Input 一致的静止与悬停边框色。",
  "demo.docsD.textarea.matInvalid":
    "INPUT_INVALID 配合危险色聚焦环与 aria-invalid，让多行输入的错误态与单行 Input 保持一致。",
  "demo.docsD.textarea.matSummary":
    "原生 textarea 本身直接承载 INPUT field-optics 壳层，无外层包裹，w-full、flex-1 等宽度类直接作用在输入盒上。",
  "demo.docsD.textarea.propInvalid":
    "为真时在 textarea 上添加危险色边框、聚焦环与 aria-invalid；可见错误文案请搭配 Field 的 error。",
  "demo.docsD.textarea.relField": "为 Textarea 补充可见标签、提示或错误文案而不改变输入盒自身样式。",
  "demo.docsD.textarea.relInput": "共用同一 INPUT 光学壳层的单行输入框。",
  "demo.docsD.textarea.relSearch": "需要带建议列表与快捷键提示的搜索而非多行便签时改用 SearchBox。",
  "demo.docsD.textarea.relTiptap": "富文本 Markdown、提及菜单或 AI 补全需要 TipTap 引擎而非纯文本域。",
  "demo.docsD.textarea.varInvalid":
    "以 INPUT_INVALID 替换 INPUT_IDLE 并叠加危险色聚焦环，同时在原生元素上设置 aria-invalid。",
  "demo.docsD.textarea.varManual": "内置 resize-y 只允许用户拖动调整垂直高度，横向缩放保持锁定。",
  "demo.docsD.textarea.varRows": "默认通过原生 rows 呈现四行高度；传整数 rows（评论用 2、长便签用 6–8）调整初始高度。",
  "demo.docsD.textarea.when":
    "适合纯文本多行便签与评论，落在支持手动纵向缩放的凹陷 INPUT 字段壳上并保留原生表单行为；聊天输入、富 Markdown 或 AI 补全请用 TipTap 系的 Composer 或 TipTapEditor。",
  "demo.docsD.tile.behButtonA11y":
    "根节点是 variant='bare' 的 Button 原子，带 aria-label={label} 与 aria-pressed={selected}——按钮上显式 aria-label 决定按钮本身的可访问名称。",
  "demo.docsD.tile.behSquare":
    "方形几何在两层都得到保证：Button 是 aspect-square w-full，内部失败块也固定 fallbackClassName='aspect-square w-full'——坏图绝不会拉成长方形或破坏选中圆环。",
  "demo.docsD.tile.exPickerTitle": "支持点选切换的媒体多选网格",
  "demo.docsD.tile.exPickerWhy":
    "选中 id 数组由宿主状态维护，MediaTile 通过 selected 同步光环与 aria-pressed。一个视频磁贴用默认 Film 角标，另一个 kind='video' 磁贴传了自定义 badge 胶囊替换掉 Film 图标。",
  "demo.docsD.tile.exSelectedOmitTitle": "显式 selected={false} 与省略 selected 的可访问差异",
  "demo.docsD.tile.exSelectedOmitWhy":
    "左侧传 selected={false}，按钮输出 aria-pressed='false'（读屏播报为切换按钮）；右侧省略 selected，完全不输出 aria-pressed 属性。",
  "demo.docsD.tile.inhStandalone":
    "MediaTileProps 是独立接口：className 合并到 bare Button 根节点固定类与 ring 类之后（通过 cn 可覆盖圆角等类）。Button 固定 variant='bare'。",
  "demo.docsD.tile.matNote":
    "MediaTile 底色为 bg-surface-2、圆角 rounded-lg（比 rounded-card 更紧凑的网格磁贴几何），静止为细线圆环、选中为 accent-strong 双层圆环。刻意不用玻璃材质；在明亮照片上放自定义 badge 时请自行给角标加不透明纸底。",
  "demo.docsD.tile.propAlt": "必填图片替代文本，传给内部 Image 原子（失败时 Image 也会用它给失败块命名）。",
  "demo.docsD.tile.propKind":
    "'image'（默认）或 'video'——只决定默认角标类型，并不会渲染 <video> 元素！MediaTile 始终只渲染静态封面 <Image>，绝不作为内联视频播放器使用。",
  "demo.docsD.tile.propLabel":
    "必填由调用方本地化的按钮可访问名称（Button 的 aria-label，如 'photo 3 of 12' 或文件名）——它与 alt 分工不同（label 命名操作按钮本身）。",
  "demo.docsD.tile.propOnClick":
    "可选点击回调（选中状态完全由宿主通过 selected 驱动）。根节点是真实 Button，原生支持键盘 Enter/Space 触发。",
  "demo.docsD.tile.propSrc":
    "必填缩略图 URL（调用方自己选合适尺寸——四列网格请传已缩放好的缩略图地址而非几百万像素原图）。内部经 Image 原子 object-cover 加载，并自带失败回退（size-6 的 ImageOff 图标与 aspect-square 失败块类），坏图磁贴依然保持正方形。",
  "demo.docsD.tile.relFailedImg": "MediaTile 内部 Image 原子复用的失败占位行为说明。",
  "demo.docsD.tile.relImageGrid": "图片结果网格与灯箱预览的整体组合参考。",
  "demo.docsD.tile.relLightbox": "当点击磁贴意图是打开大图预览而非勾选时，可在宿主 onClick 中打开 Lightbox。",
  "demo.docsD.tile.relProgImage": "单张或灯箱内更高保真两阶段加载用的 ProgressiveImage。",
  "demo.docsD.tile.varBadge":
    "badge 完全替换默认角标（badge ?? (kind === 'video' ? <Film /> : null)），并且原样渲染不加定位包裹层——自定义角标需自己带定位类（如 absolute right-2 bottom-2），因为磁贴根按钮是 relative。",
  "demo.docsD.tile.varImage": "kind='image'（默认）不画默认角标——不传 badge 就是干净的纯照片磁贴。",
  "demo.docsD.tile.varSelected":
    "selected 同时控制选中圆环和 Button 上的 aria-pressed。省略 selected（undefined）时 aria-pressed 属性也不输出；作为切换按钮请显式传布尔值 false 让读屏器播报未按下状态。",
  "demo.docsD.tile.varVideo": "kind='video' 且未传 badge 时，在右下角渲染默认的 <Film> 图标角标（size-4 text-ink-2）。",
  "demo.docsD.tile.when":
    "MediaTile 是媒体选择网格里的方形选择磁贴（图片/视频选择器、相册多选）：基于 bare Button 的方形槽，内置封面 Image、选中光环（选中时 ring-2 ring-accent-strong，未选 ring-1 ring-line）与一个角标插槽（kind='video' 默认显示 Film 图标）。它自带 aria-label={label} 与 aria-pressed={selected} 切换按钮语义。",
  "demo.docsD.toc.behExtract":
    "extractToc(markdown, maxDepth: 2 | 3 = 3) 从 @hezhijie0327/zjdesign/markdown 导出（不在 layout 中）：按行扫描并跳过围栏代码块（ 或 ~~~ 围栏行切换状态），匹配 ATX # 标题，去掉标题文字中的反引号，用 createHeadingSlugger() 生成 id（与 rehypeHeadingIds 同源的 github-slugger 规则，正文锚点与目录 id 不漂移），只保留 2 级或 3 级且不超过 maxDepth 的标题。",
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
    "所有 TOC 变体共享同一个 TocList 行内核，安静地落在阅读纸面上 —— 1px 左轨（border-l border-line）、text-ink-3 弱色链接，加一条沿左轨游移到当前行的共享纵向液体指示条（liquid-indicator axis=y），当前文字平滑变为 text-accent（不再用每行各自切换的静态 border-accent，也不在 rail 上套卡片框）。collapse 浮动钮是悬浮玻璃 chrome；带 title 的 Popover 打开为不透明纸面面板配 PanelHeader。",
  "demo.docsD.toc.propItems":
    "大纲条目数组（{ id, text, depth }[]，depth 严格为 2 | 3）。当 items.length === 0 时组件直接返回 null，不渲染任何空目录外壳。",
  "demo.docsD.toc.propLabel":
    "无障碍导航标签、rail 的 EYEBROW 小标题、collapse 触发钮的 Tooltip/FAB 名称以及弹层标题（Popover title={heading}）。省略时用包内目录默认值（英文 'On this page'）。宿主 UI 语言与包默认不一致时务必传本地化文案。",
  "demo.docsD.toc.propVariant":
    "'rail'（默认）或 'collapse'。按布局槽位选择而不是用 JS 监听视口宽度：宽屏槽放 rail，小屏容器放 collapse——或像 Reader 那样同时渲染 PageFrame aside rail 和一个 lg:hidden 容器中的 collapse。",
  "demo.docsD.toc.propActiveId":
    "可选的受控当前节 id（string | null）。省略（undefined）时由内置 useScrollSpy 加点击即时高亮驱动 aria-current；传入后由宿主状态（例如路由 ?section= 参数）接管。",
  "demo.docsD.toc.propOnSelect":
    "可选的普通左键点击导航回调（id, event），在 preventDefault 之后调用——hash 路由宿主用它滚动正文并用 replaceState 写入 ?section=，避免裸 #id 劫持路由。省略时用默认 jumpToSection；修饰键点击始终保留浏览器默认行为。",
  "demo.docsD.toc.relBackToTop": "位于右下角目录折叠 FAB 下方的回顶工具（FAB_STACK 统一协调它们的纵向叠放次序）。",
  "demo.docsD.toc.relMarkdown":
    "用与 extractToc 同源的 slugger 规则生成正文标题锚点（rehypeHeadingIds）的 Markdown 渲染器。",
  "demo.docsD.toc.relPageFrame": "嵌入 variant='rail' 时负责 aside 轨道宽度、吸顶与滚动容器的页面骨架。",
  "demo.docsD.toc.relReader":
    "已经组合好 PageFrame、末端吸顶目录轨、lg:hidden 折叠目录与 72ch 正文宽度的完整阅读视图。",
  "demo.docsD.toc.typeTocItem":
    "TocItem 从 @hezhijie0327/zjdesign/layout 导出（{ id: string; text: string; depth: 2 | 3 }）；extractToc 返回的正是同一种结构（./markdown 中也导出类型别名 SlugTocItem）。",
  "demo.docsD.toc.varCollapse":
    "variant='collapse' 渲染固定在右下角的悬浮触发钮（fixed end-6 z-40，通过 FAB_STACK.abovePageNav bottom-40 叠在统一 PageNavDock（bottom-6 槽位）上方）—— Tooltip 包裹的玻璃 IconButton（variant='glass'、size-10 rounded-full）切换带标题的 Popover（title={heading}、role='dialog'、focusOnOpen、side='top'、align='end'），内部 p-3 text-sm 容器渲染同一个 TocList 行内核并在点击链接后关闭。外层 nav 带 print-hide。",
  "demo.docsD.toc.varExtract":
    "本页演示分别调用 extractToc(DEMO_BODY, 2)（maxDepth=2 只收 ## 标题）与默认 extractToc（maxDepth=3 收 ## 和 ###）的效果。需要两级大纲时显式调用 extractToc(markdown, 3)。",
  "demo.docsD.toc.varLabel":
    "label 为可选字符串；省略时回退包内置 i18n 目录的 t('toc.label')（同时用作 nav 的 aria-label、rail 眉题文字以及 Tooltip/FAB 的可访问名）。",
  "demo.docsD.toc.varRail":
    "默认 variant='rail' 渲染 <nav className='py-2 ...'>，上方为 EYEBROW 标题，下方为共享 TocList（size='md'）border-l border-line 列表：depth 2 链接用 pl-4，depth 3 用 pl-7，活动链接获得 text-accent 与 aria-current='location'，同时一条纵向液体墨标沿左轨游移到该行位置。组件内部不带 sticky 或 overflow-y 滚动容器。",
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
  "demo.docsD.tooltip.behA11y":
    "Escape 仅在内部 open 为真且事件未被 defaultPrevented 时关闭提示。气泡带 role='tooltip' 与独立 id，且 pointer-events-none（不接收鼠标事件、永不抢占焦点）。关闭后触发器的 aria-describedby 恢复为原值，绝不留下指向已卸载气泡 id 的悬空引用。",
  "demo.docsD.tooltip.behClamp":
    "定位通过触发器 getBoundingClientRect 与气泡 offsetWidth/offsetHeight 计算：测量前初始样式 visibility: 'hidden' 避免先闪现在错误位置，随后在 layout effect 中算出整数 left/top 做横向 clampViewportX 与纵向视口边距（FLOAT_MARGIN）钳位后设为 visible。",
  "demo.docsD.tooltip.behIntent":
    "时序、ARIA 解绑与退出：enter() 清除唯一 timer ref 中待执行的计时器并启动 180ms 延迟后再 setOpen(true)，快速划过不会闪出气泡。leave() 清除该计时器并立即 setOpen(false)。由于 show = Boolean(always || open)，且 describedBy 由 show 计算（而非 useExitPresence 的 render 标志），当 open 变为 false 时触发器的 aria-describedby 会在气泡离开 DOM 之前立即解除关联（恢复 childDescribedBy 或省略该属性）。useExitPresence(show)（默认窗口 DUR.fast = 150ms）只推迟气泡 DOM 卸载：关闭阶段气泡仍带 inert 和 animate-glass-out 渲染，但已不再被 aria-describedby 引用。当不允许动画时（prefers-reduced-motion 或 MotionProvider enabled={false}，由 useExitPresence 内部 useMotionAllowed 检测）跳过退出计时器立即卸载。",
  "demo.docsD.tooltip.exPreserveTitle": "富文本提示内容与保留原有 aria-describedby",
  "demo.docsD.tooltip.exPreserveWhy":
    "触发器自身带有指向真实隐藏说明文字的 aria-describedby='doc-tip-existing'。Tooltip 打开时在原值后追加自身 id 而不是覆盖原有描述关联；content 也可传带行内格式的 ReactNode。",
  "demo.docsD.tooltip.exSidesTitle": "四个方向的提示位置与悬停/聚焦意图（交互前保持关闭）",
  "demo.docsD.tooltip.exSidesWhy":
    "示例刻意不使用 always，因此挂载时没有 fixed 气泡遮挡页面。悬停或 Tab 聚焦按钮 180ms 后气泡打开；按 Escape 立即关闭并播放淡出。",
  "demo.docsD.tooltip.inhStandalone":
    "TooltipProps 是独立接口：className 合并在外层触发器包裹 <span className='relative inline-flex'> 上——而不是 portal 出去的气泡本体（气泡类名固定为 GLASS_STRONG 加排版类，组件没有 bubbleClassName 之类的气泡样式属性）。不支持向触发器 span 透传额外事件属性（onPointerEnter/Leave、onFocus/BlurCapture、onKeyDown 均为内部管理）。",
  "demo.docsD.tooltip.matFrag":
    "GLASS_STRONG 由 Tooltip.tsx 直接从 src/styles/fragments.ts 导入，并从 @hezhijie0327/zjdesign/styles 对外导出。气泡固定类为 pointer-events-none fixed z-90 w-max max-w-64 rounded-field px-2.5 py-1.5 text-xs。",
  "demo.docsD.tooltip.matMotion":
    "入场/退场动画为 animate-glass-in / animate-glass-out，配各向 origin（ORIGIN[side]）与 --glass-in-x/--glass-in-y 自定义变量（±0.25rem 方向滑移加液滴表面张力成形：glass-in 为 scale .965 → 1.006 → 1，glass-out 单调收回，绝非弹性乱蹦）。data-motion='off' 或减弱动效下 CSS 门控抑制动画并保留玻璃静态材质层。",
  "demo.docsD.tooltip.matSummary":
    "Tooltip 使用 GLASS_STRONG 强玻璃材质（glass-optics、bg-glass-strong、backdrop-blur-glass、backdrop-saturate-125、shadow-glass）——悬浮提示是典型的内容上方浮动控件铬层。它不用纸材质也不用印章材质：玻璃只用于浮于内容之上的短促工具层。",
  "demo.docsD.tooltip.propAlways":
    "可选布尔值（通过 Boolean(always || open) 计算 show），无视悬停/聚焦强制显示。默认 undefined（即 false 效果）。生产交互控件上不要长期挂 always={true} 而不给宿主开关。",
  "demo.docsD.tooltip.propChildren":
    "触发器 ReactNode：是合法 React 元素时通过 cloneElement 合并 aria-describedby（保留子元素原有 aria-describedby 并把 tooltip id 追加在后，关闭后恢复原值）；非元素节点外包一层 inline-flex span 并挂 aria-describedby。请传单个可聚焦元素以保证键盘聚焦也能触发提示。",
  "demo.docsD.tooltip.propContainer":
    "Portal 挂载容器（HTMLElement | null，默认通过 container ?? document.body 挂到 body）。需要浮于原生模态 <dialog> 之上时传入该 dialog 元素。",
  "demo.docsD.tooltip.propContent":
    "提示正文 ReactNode（纯字符串或富文本节点），渲染在 role='tooltip' 的 span 内。文案保持简短：最大宽度 max-w-64（256px），且气泡 pointer-events-none 不适合放需要选中复制的大段正文。",
  "demo.docsD.tooltip.propSide":
    "'top'（解构默认 'top'）/ 'bottom' / 'left' / 'right'（TooltipSide 联合类型）。定位在每次打开或 side 变化时的 useLayoutEffect 中计算一次——打开后滚动窗口或缩放窗口不会持续跟随触发器重算位置（基于打开瞬间的视口 fixed 坐标）。",
  "demo.docsD.tooltip.relButton":
    "包在 Tooltip 触发器内的 Button：尽量把单个 Button 作为直接子节点，让 cloneElement 直接挂接 aria-describedby。",
  "demo.docsD.tooltip.relIconButton":
    "Tooltip 最经典的搭档：纯图标按钮用 label 提供可访问名称、用 Tooltip 给视力正常用户提供悬停提示。",
  "demo.docsD.tooltip.relPopover": "浮层内需要点击按钮/链接或 Tab 进入表单字段时改用 Popover。",
  "demo.docsD.tooltip.varAlways":
    "always 强制无悬停也显示气泡（show = Boolean(always || open)），主要用于静态展示或测试。注意 Escape 判断的是内部状态 open 而非 show，因此 Escape 不会关闭宿主强制开启的 always——隐藏请由宿主改 always。",
  "demo.docsD.tooltip.varContainer":
    "container 指定 portal 宿主（默认 document.body）：遇到原生模态 <dialog>（处于浏览器顶层 top layer）时传入该 dialog 元素，让气泡也能渲染在对话框上方——挂在 body 下的普通 fixed z-90 永远盖不过浏览器顶层。",
  "demo.docsD.tooltip.varSides":
    "side='top'（默认）/ 'bottom' / 'left' / 'right' 让气泡相对触发器偏移 8px 并匹配变换原点（top 对应 origin-bottom，bottom 对应 origin-top 等）以及对应方向的入场位移变量。",
  "demo.docsD.tooltip.when":
    "Tooltip 用于悬停与键盘聚焦时的简短补充提示（图标按钮含义、截断文字说明、陌生控件提示）。它以 180ms 意图延迟把带 role='tooltip' 的强玻璃气泡 portal 到 document.body（或指定 container），并自动做视口钳位和 aria-describedby 关联。Tooltip 内绝不能放可交互控件、表单或富卡片——浮层本身需要交互时请改用 Popover 或 Dropdown。",
  "demo.docsD.upload.behHidden":
    "原生 <input type='file'> 类名为 sr-only 且 tabIndex={-1}：保留在 DOM 中承载原生文件对话框能力，但不会产生第二个 Tab 停靠点。键盘用户 Tab 到投放区 Button 后按 Enter/Space 即可打开文件选择器。",
  "demo.docsD.upload.behPhrasing":
    "Upload 把提示内容放在 Button 内部（HTML 按钮的内容模型仅限短语内容）。hint 中请放纯文本、行内图标或 span——避免块级 div、标题标签或嵌套的交互按钮/链接。",
  "demo.docsD.upload.behReset":
    "每次原生 input change 触发 emit 后，处理器都会把 file input 的 event.target.value 重置为 ''，因此用户第二次选择同一个文件路径依然会触发新的 change 事件（解决了文件输入框的经典坑）。",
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
    "既作为 multiple={multiple} 传给隐藏 file input，又通过严格比较 multiple === false 决定是否把文件列表截断为第一个文件。显式 true 两条路径都允许多个；显式 false 连拖拽也只取一个文件。",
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
    "单文件策略请显式传 multiple={false}：emit() 以 multiple === false 判断只返回 [list[0]]，即使用户一次拖入多个文件也只剩一个。若省略 multiple，原生选择框虽是单选，但多文件拖拽仍会把全部文件数组传给 onFiles。",
  "demo.docsD.upload.when":
    "Upload 用于需要拖拽投放区加文件选择触发器的本地文件选择（图片、PDF、附件），交由宿主上传或处理。它渲染一个 Button variant='bare' 虚线投放区按钮和一个隐藏的原生 <input type='file' className='sr-only'>，通过 onFiles 回调 File[]——Upload 自身从不执行网络上传，也不保存文件列表状态。带预览的图片磁贴选择请改用 ImageSelect。",
  "demo.docsD.video.behControls":
    "<video> 刻意不设置原生 controls 属性：播放/暂停由中央按钮与底部控制条驱动（Slider 进度、formatClock 读数），并含一个空 <track kind='captions' />。播放状态由 video 的 play/pause/ended 事件同步（ended 走暂停分支把 playing 置 false）。",
  "demo.docsD.video.behFsModes":
    "useMediaFullscreen 分开跟踪原生全屏 nativeFs（通过 fullscreenchange 检查 document.fullscreenElement 是否为根元素）与伪全屏 pseudoFs（fullscreen = nativeFs || pseudoFs）：原生 requestFullscreen 成功置 nativeFs 并清 pseudoFs，失败置 pseudoFs(true)，进入原生全屏时也会把 pseudoFs 清掉。退出调用 document.exitFullscreen().catch 并清理伪全屏。",
  "demo.docsD.video.behPseudoEscape":
    "伪全屏模式没有浏览器原生全屏会话来吞掉 Escape 键，因此会在 window 的 keydown 捕获阶段（capture: true）拦截 Escape 并调用 preventDefault() 与 stopPropagation()——确保只退出伪全屏而不会连带关闭外层 Modal/Drawer 或触发返回导航。",
  "demo.docsD.video.exPosterTitle": "带封面海报与明确播放标签的 VideoPlayer",
  "demo.docsD.video.exPosterWhy":
    "poster 设置黑色底井中的初始画面，label 命名铺满舞台的播放/暂停按钮（可按 role='button' 与名称查询）。不自动播放，底部控制条与外框跟随主题令牌色。",
  "demo.docsD.video.inhStandalone":
    "VideoPlayerProps 是独立接口：className 合并到最外层纸框 div 上（全屏态会被全屏 fixed 类覆盖）。不支持传入原生 <video> 的 muted、loop、playsInline 等属性——VideoPlayer 刻意只做精简标准播放控制；需要循环、静音、画中画等高级特性时请直接用原生 <video> 自建。",
  "demo.docsD.video.matConcentric":
    "外框 p-1.5（6px = 0.375rem）与内层舞台/<video> 圆角 rounded-[calc(var(--radius-card)-0.375rem)] 配对——与 PolaroidCard 一致的严格同心圆角计算。",
  "demo.docsD.video.matFrag":
    "TILE_CENTER_ACTION 从 @hezhijie0327/zjdesign/styles 导入，用于媒体上方居中动作圆盘（已注册的固定深色媒体上方豁免项之一）。",
  "demo.docsD.video.matSummary":
    "VideoPlayer 严格遵循 DESIGN.md 媒体材质法则：外层纸框是跟随主题的 bg-surface、border-line、text-ink，配 p-1.5 细边卡托；底部控制条是实色凹陷的 bg-surface-2 rounded-field 纸面条；只有内部画面井（bg-black aspect-video）在包括全屏在内的所有色板下保持固定黑，中央圆盘使用豁免的 TILE_CENTER_ACTION。",
  "demo.docsD.video.propLabel":
    "必填可访问标签，应用在铺满舞台的播放/暂停覆盖按钮的 aria-label 上（而不是 <video> 本身的标签——<video> 没有原生 controls）。请传有语义的视频名称（如 'Flower bloom video'），让读屏器播报清晰的播放按钮名。",
  "demo.docsD.video.propOnError":
    "可选 () => void 失败回调，直接挂到 <video onError={onError}>（React 把事件对象传给 0 参数函数无副作用）；VideoPlayer 自身不内置失败遮罩页，失败后的降级提示由宿主通过 onError 自行处理。",
  "demo.docsD.video.propPoster": "可选封面图 URL，传给 <video poster={poster}>——在首帧加载前显示于同心圆角黑色底井中。",
  "demo.docsD.video.propSrc":
    "必填视频源 URL 字符串，绑定到 <video src={src} preload='metadata'>（固定 metadata 预加载；组件没有 autoPlay 属性，播放由用户点击触发）。",
  "demo.docsD.video.relAudio": "无黑色画面井、用于纯音频音轨的主题跟随播放器条。",
  "demo.docsD.video.relEmbed": "当 src 是第三方平台嵌入页地址（YouTube/bilibili）而非直链视频文件时改用 MediaEmbed。",
  "demo.docsD.video.relFullscreenIcon":
    "VideoPlayer 全屏切换所遵循的 Maximize2/Minimize2 图标规范（可查看 Icon 组件页）。",
  "demo.docsD.video.relMonitor":
    "MonitorFrame 为视频或 canvas 画面提供状态栏/控制栏/底坞外框，并按比例精确拟合画面井。",
  "demo.docsD.video.varCenterDisc":
    "居中覆盖层是一个铺满舞台的透明 <Button variant='bare'>（带 aria-label={label} 和 aria-pressed={playing}），中央绘制固定深色的 TILE_CENTER_ACTION 圆盘。播放中圆盘默认隐藏（opacity-0），只有鼠标悬停舞台或键盘焦点进入（group-hover/stage、group-focus-within/stage）时才显现——播放时画面不被遮挡。",
  "demo.docsD.video.varFullscreen":
    "全屏切换按钮使用注册图标 Maximize2 / Minimize2（绝不用 Maximize/Minimize），底层走 useMediaFullscreen：优先在外层框架上请求浏览器原生 Fullscreen API，不支持或请求被拒时回退为 fixed 定位的 CSS 伪全屏。",
  "demo.docsD.video.varPoster":
    "poster 可选首帧图 URL 传给 <video poster>；省略则首帧解码前显示黑色底井。紧贴排列时可用 className 如 my-0 覆盖根节点默认 my-3 外边距。",
  "demo.docsD.video.when":
    "VideoPlayer 用于自托管视频文件（mp4/webm URL），希望使用家族纸感外框、居中播放/暂停大圆盘、自定义进度 Slider 与全屏按钮而非浏览器原生 controls 控件条。外层纸框和底部控制条跟随主题令牌，只有画面信箱井保持固定黑（bg-black）。第三方嵌入链接用 MediaEmbed，纯音频用 AudioPlayer。",
  "demo.docsD.weather.behAria":
    "头部图标圆底带 aria-hidden，明细默认的 Droplets 图标也带 aria-hidden——辅助技术只读到语义文本（地点、温度、状况、dt 标签、dd 数值）。<dl> 中每组 dt/dd 由独立的 <div className='flex items-center gap-1.5'> 包裹成对（符合 HTML 规范允许 dl 用 div 分组包裹 dt/dd 的规则）。",
  "demo.docsD.weather.behUnits":
    "temperature 与 detail.value 都是原样渲染的 ReactNode：单位符号、正负号与四舍五入都由宿主格式化好（从天气 API 映射层直接产出 '18°'、'62%'、'12 km/h' 等字符串传入）。",
  "demo.docsD.weather.exDefaultTitle": "默认太阳图标且无明细行的最简形态",
  "demo.docsD.weather.exDefaultWhy":
    "省略 icon 回退到 <Sun />；省略 details 时整个 <dl> 区块不渲染，只保留干净的头部天气卡片。",
  "demo.docsD.weather.exDetailsTitle": "自定义天气主图标与混合明细图标",
  "demo.docsD.weather.exDetailsWhy":
    "主图标位于 accent-soft 圆形底托内；第一个明细使用显式传入的 Wind 图标，第二个明细省略 icon 从而显示默认的 Droplets 图标。",
  "demo.docsD.weather.inhStandalone":
    "WeatherCardProps 是独立接口：className 合并到根 <article className={cn(CARD, 'relative overflow-hidden p-5', className)}>；不透传其他属性或转发 ref。传入 icon / details[].icon 的图标都在 aria-hidden 容器内，装饰性 SVG 无需额外标签。",
  "demo.docsD.weather.matFrag":
    "CARD、EYEBROW、ICON_TILE_SOFT 三个片段来自 @hezhijie0327/zjdesign/styles，也是 WeatherCard.tsx 的直接导入。",
  "demo.docsD.weather.matSummary":
    "WeatherCard 是落在静态 CARD（bg-surface paper-optics）上的哑光快照卡，配浅金底圆形图标托（ICON_TILE_SOFT：bg-accent-soft text-accent 圆形居中网格）——干净一眼可读，不用玻璃也不用浓重渐变天气插画。",
  "demo.docsD.weather.matType":
    "字排层级依次是 EYEBROW（地点）→ font-serif text-5xl font-bold tabular-nums text-ink（温度）→ font-serif text-base text-ink-2（状况），明细区以 border-t border-line/60 细分隔线分开。",
  "demo.docsD.weather.propCondition":
    "天气状况文字 <p className='mt-2.5 font-serif text-base text-ink-2'> 使用正立体衬线（家族 font-synthesis 策略保证 CJK 绝不被伪斜体倾斜）。",
  "demo.docsD.weather.propDetails":
    "可选明细指标数组 readonly { icon?: ReactNode; label: ReactNode; value: ReactNode }[] 渲染于 <dl> 中：每项含前置图标（默认 <Droplets className='size-3.5'>）、<dt> 标签（text-xs text-ink-3）与 <dd> 等宽数值（font-mono tabular-nums text-ink-2）。",
  "demo.docsD.weather.propIcon":
    "主天气图标节点，放在 aria-hidden 的 <span className={cn(ICON_TILE_SOFT, 'size-12 [&>svg]:size-6')}> 中：外层已 aria-hidden 对读屏隐藏装饰图形，天气含义由 condition 文字表达。省略时默认 <Sun />。",
  "demo.docsD.weather.propPlace":
    "温度上方的地点行 <p className={cn(EYEBROW, 'truncate')}>——小号大写字距眉题，过长时截断省略。",
  "demo.docsD.weather.propTemperature":
    "大号温度主读数 <p className='mt-2 font-serif text-5xl font-bold leading-none tracking-tight tabular-nums text-ink'> 原样渲染（请传 '18°' 或 '18°C'——组件从不做开尔文/摄氏/华氏换算）。",
  "demo.docsD.weather.relDetailsComp": "需要更多字段的结构化天气预报表时参考 Descriptions 组件。",
  "demo.docsD.weather.relEvent": "与天气快照并列展示日程上下文的同属被动 CARD 场景卡。",
  "demo.docsD.weather.relIcon": "自定义天气图标时参考 Icon 原子对图标尺寸与颜色的封装。",
  "demo.docsD.weather.relStat": "需要把温湿度放进紧凑指标网格而非独立场景卡时参考 Statistic / StatTile 数值原语。",
  "demo.docsD.weather.varDefaultIcon":
    "省略 icon 时默认在 size-12 的 ICON_TILE_SOFT 圆底中渲染 <Sun />（通过 [&>svg]:size-6 自动缩放到 24px）。",
  "demo.docsD.weather.varDetails":
    "details 仅在长度大于 0 时渲染为顶部带分隔线的 <dl> flex-wrap 行；每一项省略 detail.icon 时默认补 <Droplets className='size-3.5'> 图标（哪怕不是湿度指标——风速/紫外线等指标请显式传对应图标）。",
  "demo.docsD.weather.varStatic":
    "始终保持静态被动 CARD（无悬停抬起、无交互 role）：数值都是 ReactNode，'62%' 或 '12 km/h' 等本地化字符串原样显示。",
  "demo.docsD.weather.when":
    "WeatherCard 是紧凑的环境天气快照卡（地点眉题、大号衬线温度、正立体衬线天气状况、可选湿度/风速等明细指标），位于被动 CARD 表面上。适合仪表盘、出行规划小组件或智能家居面板中的只读天气上下文。它完全被动（无 onClick、不做温度单位换算）：'°' 或 '°C' 等单位符号由宿主写在 temperature 字符串里。",
} satisfies Partial<Record<StringKey, string>>;
