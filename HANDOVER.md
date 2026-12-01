# HANDOVER — 收官状态

四站统一化迁移**全部完成**（playground 重设计、print/简历/deck/地图/markdown 全语法、ZJStudio 四类替换 + 拆解）。

## 最终状态（五仓全部干净、已推送）

- npm `latest` = `0.1.4-f0ec0e6`（Tabs pill；此前的 markdown 全语法管线 `7cec528`、Slider onCommit `1ccb573`、optional-peers-external `00bc6f5` 同线）
- ZJDesign `cbb3e71+21fbe42 系` / blog `ffb1572` / search `cdf05f80` / kvm `24e1e0a` / studio `21fbe42`
- 耦合性三项检查保持 0（包内无 @/ 引用、无越界相对引用、四 app 无包内部路径引用）

## ZJStudio 终态（21fbe42）

1. **手搓全替换**：Slider×5（onCommit 承载重渲染语义）/ Tabs pill×2 + Segmented×1 / copy×2（包 copyText + useCopy）/ ProvenanceDetail 模态换包 Modal。viewer overlay×3 有意保留（viewer 非模态卡）。
2. **WorkshopPage 拆解**（4878 → 3226 行 + 四个聚焦模块）：
   - `types.ts`（86）— 共享数据契约（Mode/LogEntry/PartDetail/Version/ParamRow/AnalysisState）
   - `workspace-chrome.tsx`（214）— 头部 + quick/pro 分段 + 图片查看器
   - `chat-bubbles.tsx`（882）— 运行时间线（气泡/wire 行/think 流/工具体/调试层）
   - `quick-tools.tsx`（547）— 快速台（配方卡/导出格式/技能面/打印台链接 + TOOL_META/QUICK_TOOLS/TOOL_BTN 系）
   - 主文件 3226 行 = 页面 hooks + 管线状态机 + 快速工具卡片墙渲染（卡片墙是主组件闭包函数，与 wall/busy/fields 状态强耦合——再拆需重构成传参组件，边际收益递减，属可选后续）
3. styles.ts 已验证为规范结构（包 re-export + 登记过的本地变体 §S3），无漂移。

## 遗留（用户侧 / 可选）

- **playground 生产重部署**：ui.zhijie.online 需在修复后的构建上重发（`wrangler login` → playground 目录 `pnpm deploy`；用户已自测生产侧）
- search 报告纸 print 验证（需 AI 后端环境）
- 全站视觉验证矩阵（每项目每界面逐项过——本轮已覆盖 playground reader/语法页、workshop 页、blog 文章/deck/travels、print 纸面）
- ZJStudio 主文件卡片墙的可选拆分（见上）

## 关键注意事项（长期有效）

- npm versions 表 CDN 延迟 ~10 分钟（单版本端点先行）；跨仓安装统一 `--registry=https://registry.npmjs.org`
- vite dev 对包新依赖会踩 optimizeDeps 缓存：装新包后 `rm -rf node_modules/.vite` 重启
- shiki v4 API：`themes: { light, dark }`（无 defaultColor）；biome lint 的 TS2304 连锁修复用迭代脚本收集缺失名补 import
- 端口：blog dev 5175 / playground dev 5173 / studio preview 4185/4186 / search 实例 8081（WSL）
