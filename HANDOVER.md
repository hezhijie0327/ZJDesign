# HANDOVER — 统一化迁移的继续点

四站组件统一化进行中（ZJStudio 压轴）。本文固化当前状态与下一轮的精确继续点。

## 当前状态（全部干净、已推送）

- npm `latest` = `0.1.4-d3a7d2c`（deckFit 版本；Card 版 121433d 也已发布——registry versions 有 CDN 延迟，`pnpm add @hezhijie0327/zjdesign@<sha>` 直装即可）
- blog `449faaf` / kvm `f0f4a79` / search `b2f53d86→7f0e76d4` / studio `8e7d4c1` — 全部干净

## 本轮已修复的系统性根因（勿回退）

1. `tokens.css` 的 `@theme inline` 块——家族色进 Tailwind 注册表；**删掉它 = 全站透明度工具类失效**（scrim/chips 透明）
2. 三站 `@source "../../node_modules/..."`——路径少一级 = 包 fragments 类（animate-progress/backdrop-blur/scrollbar-none）不生成
3. tsdown entry 九入口 = 九个公开子路径（layout/media 曾缺，子路径 import 全坏）
4. `useMathPlugins` 的元组必须包 list（`[[rm, opts]]`）——摊平 = unified "empty preset" 崩溃

## 下一轮任务（按序）

0. **已完成（本轮）**：Drawer 壳（包 Drawer + OverlayProvider 替换，search 4744964f）、deckFit（包 `./deck` + blog/search 双替换）、ProjectCard（泛化迁包 + blog 两页适配）、SettingParts/Tabs 迁包、语言丝滑切换（search 客户端 state）、NavBar 容器契约统一（kvm/playground）。npm latest = 0.1.4-6bda7e8。
1. **print 管线合并**：blog 版（preview-class + mermaid 事件广播，`src/lib/print.ts` 142 行）vs search 版（构建打印文档 DOM，`tools/../lib/print.ts` 322 行）机制不同——先设计统一契约（建议：包提供 `startPrintPreview` 文档构建式 + 事件钩子；blog 的 preview-class 迁到文档式），两站 print.css 配套。**不宜生搬**。
2. **简历密封文档**：blog `src/features/resume/ResumeDocument.tsx`（566 行）+ `parseResume.ts` + `lib/locked.ts`。可迁部分：dossier 纸面版式（DocumentSheet）+ 密封/解锁模式 + ZH/EN 双封印；加密/密钥材料留 blog。
3. **DeckViewer 主体**：blog `src/features/deck/DeckViewer.tsx`（691 行）vs search `DeckView.tsx` 同源——deckFit 已迁（包 `./deck`），viewer 主体（翻页/缩放/打印/便签）是下一块。
4. **地图展示**：blog travels 的 build-time 真实地理 SVG（`tools/travelMap.ts` 生成器 + CSS 点亮编排）——迁包 = 迁生成器 + MapShowcase 组件。
5. **ZJStudio 压轴重构**：审计清单见对话记录（手搓 modal/slider/tablist/copy 全替换、styles.ts 清理、WorkshopPage 4916 行拆解、jobs/print 页弹窗壳换包件）。

## 已知注意事项

- npm registry 的 `versions` 表有 CDN 延迟（发布成功但查询 miss ~1 分钟）；`pnpm add @sha` 直装即可
- release.yml paths 只含 `src/**`/`package.json`/`tsdown.config.ts`——**纯 playground 提交不发版**（by design）
- kvm 语言切换已统一为 LanguageToggle 循环式；ZJSearch 语言切换为客户端 state + 静默持久化（page_data 的 SSR 字符串滞后到下次拉取）
- 本地 WSL search 实例 LOCALE_NAMES 缺 zh 键 = 翻译未编译（环境限制，生产不受影响）
- kvm dev 端口 3010；playground 5173；search dev 5175；实例 8081（prod-settings，WSL）
