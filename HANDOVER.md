# HANDOVER — 统一化迁移的继续点

四站组件统一化进行中（ZJStudio 压轴）。本文固化当前状态与下一轮的精确继续点。

## 当前状态（全部干净、已推送）

- npm `latest` = `0.1.4-ac2f517`（deck player + map controller 版本；print `739ab62`、DossierSheet `676b3e7`、useDeckPlayer `b491b1a`/`9097d04` 均已发布）
- blog `e4d4814` / kvm `f0f4a79` / search `cdf05f80` / studio `abddcaf` — 全部干净
- 注意：npm versions 表 CDN 延迟可达 10 分钟（单版本端点先行）；blog 的 pnpm 默认走腾讯镜像，装新版本用 `pnpm install --registry=https://registry.npmjs.org`

## 本轮已完成（HANDOVER 1-4 全清 + playground 重设计）

0. **playground 重设计**（1ff4e83）：lobehub 式信息架构（分组侧边栏 + 单 demo 页 + 注册表渲染页头），markdown 大杂烩拆成 15 个语法页（mermaid gallery 从 fixtures 切片、app-side fences 单列、Reader 全文档页全宽）。vite alias 补 editor/deck。包桶补 Meter/SortHeader/SortState/useSortState/ClampReveal（c3d92f4）。
1. **print 管线合并**（包 739ab62；blog d16fe41；search cbb9e641）：search 的文档构建式为唯一管线（包 `./print` 子路径 `printDocument`），brand/wordmark 参数化、sources 尾可省；包 tokens/print.css 管线 CSS（light force/preview face/@page）；blog 的 preview-class 式废除（页面标 `data-print-source`、deck 根标 `data-print-deck`、MermaidRenderer 带 `data-zjs-mermaid`、dropSelectors 剥 `.print-hide`/`.zjs-print-hide`/aside 保证预览=打印）；两站 print.css 只留内容规则。视觉验证：文章 a4/deck 16:9/拆纸/文件名/暗色力亮全过。
2. **简历密封文档**（包 676b3e7；blog 9539649）：DossierSheetView + parseDossierSheet + fullYearsSince 入包（actions 槽/github icon/renderProse/单位词/postmark 参数化）；blog 留 seal（LockScreen/密钥/会话缓存）；print.css 换 `[data-dossier-sheet]` 标记。净 -827 行。
3. **DeckViewer 主体**（包 b491b1a+9097d04；blog e4d4814；search cdf05f80）：`useDeckPlayer`（mode/翻页/深链接/全屏双轨/键盘/触摸/hidden-aria-fit/stacked 高度同步）入包 `./deck`；两站替换（blog -538 行、search -197 行）。回归验证：键盘翻页+hash 写回+深链接+SSR 首帧全过。
4. **地图控制器**（包 ac2f517；blog e4d4814）：attachMapController + useMapZoom 入包（wheel/pinch/drag/dblclick/--map-zoom/cluster 推进相机）；生成器留 blog 构建侧（world-atlas 数据不进包）。travels 页回归 ✓。

## 下一轮任务（按序）

5. **ZJStudio 压轴重构**（审计已固化）：
   - 手搓 dialog×4：`JobsPage.tsx` / `WorkshopPage.tsx` / `library/Lightbox.tsx` / `PrintPage.tsx`（role="dialog" 搜索定位）→ 包 Modal/Drawer
   - 手搓 range slider×3：`editor/panels.tsx` / `workshop/PartCanvas.tsx` / `WorkshopPage.tsx`（type="range"）→ 包 Slider（zjs-range 皮）
   - 手搓 clipboard×2：`JobsPage.tsx` / `listings/ListPage.tsx`（navigator.clipboard）→ 包 CopyButton/useCopy
   - 手搓 tablist×3：WorkshopPage 2442/2611/3479 → 包 Tabs
   - `WorkshopPage.tsx` 4915 行拆解（features/workshop/ 下按区块拆文件）
   - `lib/styles.ts` 与包 fragments 的重合清理
6. 全站部署确认（kvm/blog/search 服务器重建；search 实例重跑 prod-settings；search 报告纸面的 print 验证留给部署后——本地 WSL 无 AI 后端）
7. 全站视觉验证矩阵（每项目每界面：功能/按钮/动画/布局/响应式/MD 渲染）——用户明确要求

## 已知注意事项

- release.yml paths 触发后 publish 到 npm CDN 出现可达 10 分钟；`pnpm add @sha` 直装 + 单版本端点轮询先行
- blog pnpm 默认腾讯镜像（~/.npmrc），新版本安装慢半拍；`--registry=https://registry.npmjs.org` 直连
- kvm 语言切换已统一为 LanguageToggle 循环式；ZJSearch 语言切换为客户端 state + 静默持久化
- 本地 WSL search 实例 LOCALE_NAMES 缺 zh 键 = 翻译未编译（环境限制，生产不受影响）；WSL 实例启动：`cd ~/searxng-run && SEARXNG_SETTINGS_PATH=$PWD/client/zjsearch/prod-settings.yml nohup ~/searxng-py314/bin/python -m searx.webapp &`（主题产物需先从 Windows `searx/static/themes/zjsearch` 同步）
- blog dev 5175 / playground dev 5173 / search dev 5175（冲突时自动挪）/ 实例 8081
- vite dev 对包子路径新增会踩 optimizeDeps 缓存：装新版后 `rm -rf node_modules/.vite` 重启
