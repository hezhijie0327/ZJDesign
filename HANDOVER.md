# HANDOVER — 统一化迁移的继续点

四站统一化接近收官（playground 重设计 + print/简历/deck/地图 + ZJStudio 四类替换全部落地；ZJStudio 拆解 + 生产部署留下轮）。

## 当前状态（全部干净、已推送）

- npm `latest` = `0.1.4-f0ec0e6`（Tabs pill 变体版本；markdown 全语法管线 `7cec528`、Slider onCommit `1ccb573`、optional-peers-external `00bc6f5` 均已发布）
- blog `e738ffb+`（markdown-demo.md 已恢复为渲染基准文章）/ kvm `24e1e0a` / search `cdf05f80` / studio `d4c05a5` / ZJDesign `f0ec0e6` — 全部干净
- 注意：npm versions 表 CDN 延迟可达 10 分钟（单版本端点先行）；blog/ZJStudio 的 pnpm 默认走腾讯镜像，装新版本 `pnpm install --registry=https://registry.npmjs.org`

## 本轮已落地

1. **生产 reader 渲染修复（用户报告驱动）**：恢复 blog 的 `content/blogs/demos/markdown-demo.md` 为渲染基准（e738ffb 曾删除），以 blog SSR HTML 为对照，包 Markdown 管线补齐全部语法——
   - `htmlMode="allow"`（rehype-raw + sanitize 白名单：colspan 表格/原生 details/callout div 类/尺寸化 img）——修复 raw HTML 表格与原生 details 丢失（escape 默认仍保 AI doctrine）
   - **CodeCard**（shiki v4 双主题 + 语言白名单 + 复制按钮）——代码高亮从无到有
   - **sequence/flow 运行时翻译 → mermaid**（blog 构建翻译器逐字入包）
   - **GeoBlock**（geojson/topojson 投影 SVG，world-atlas 110m 底图 bundle 进包 108K，nobasemap 模式）
   - **StlBlock**（three 可选 peer 惰性 viewer）/ **PlantUmlBlock**（公共服务 hex URL）
   - tsdown external 加 mermaid/three（修 1.2MB 误打包）；prose.css 补 geo/code-card 皮肤
   - playground 素材本地化（public/images/deck-demo.jpg）+ 全语法页 htmlMode
   - dev 全量 DOM 对照达标：callout 14/表 3/details 3/mermaid 21/geo 3/shiki 卡 2/ts+py 白名单/图片全载
2. **ZJStudio 四类替换**（d4c05a5）：Slider×5（editor panels/part canvas 切面-爆开-动画轴/workshop 参数行，重渲染语义走新 onCommit）+ Tabs pill×2（注册条带 badge 槽 + bench chips）+ Segmented×1（Quick/Pro）+ copy×2（ListPage/EventRow，事件按钮新增 copied 反馈）+ ProvenanceDetail 模态换包 Modal。viewer overlay×3（图墙/打印预览/图库 lightbox）保留 app 侧（viewer 非模态卡，语义自洽）。styles.ts 已是"包 re-export + 登记过的本地变体"规范结构，无漂移。
3. **包 Tabs pill 变体**（f0ec0e6）：role=tablist 语义两种形态（underline=search 系 / pill=studio 系）。

## 下一轮任务

1. **ZJStudio WorkshopPage 拆解**（4915 行）：顶层组件分布已探明——WorkspaceHeader 3347 / ModeSegment 3459 / ImageViewer 3479 / UserBubble 3540 / CallBody 3587 / CallDebug 4056 / ThinkRow 4093 / WireRow 4148 / RecipeCard 4388 / ExportFormats 4453 / QuickTool 系列 4496-4848 / PrintBenchLink 4849。拆分建议：chat-bubbles.tsx（UserBubble→WireRow）/ workspace-chrome.tsx（Header+Mode+Viewer）/ quick-tools.tsx（QuickTool+Recipe+Export+PrintBench）。风险点：共享符号密集（TOOL_BTN/pipeLabel/assetUrl/useT 55 处引用）——机械移动 + 每步 tsc。
2. **playground 生产重部署**：本地无 CLOUDFLARE 凭据——`wrangler login` 后在 playground 目录 `pnpm deploy`（或在 CF 控制台配 API token 后加 Actions）。生产 ui.zhijie.online 目前仍是修复前的构建。
3. **search 报告纸 print 验证**（需 AI 后端，部署后补）+ 全站视觉验证矩阵。

## 已知注意事项

- npm versions 表 CDN 延迟：单版本端点先行（/0.1.4-<sha> 可查即可装），versions 列表滞后 ~10 分钟
- 腾讯镜像（~/.npmrc）同步更慢——跨仓安装统一 `--registry=https://registry.npmjs.org`
- vite dev 对包新子路径/新依赖会踩 optimizeDeps 缓存：装新包后 `rm -rf node_modules/.vite` 重启
- shiki v4 API：`createHighlighter` + `codeToHtml(code, { lang, themes: { light, dark } })`——**没有 defaultColor 字段**（v3 写法会报 "Theme light not found"）
- blog dev 5175 / playground dev 5173 / studio preview 4185 / search 实例 8081（WSL）
- studio i18n 加 key 需 en.ts 与 zh-CN.ts 同步（Record<StringKey> 编译约束）
