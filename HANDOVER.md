# HANDOVER — 收官状态

四站统一化迁移**全部完成**（playground 重设计、print/简历/deck/地图/markdown 全语法含 marp、ZJStudio 四类替换 + 拆解、生产 reader 四项修复）。

## 最终状态（五仓全部干净、已推送）

- npm `latest` = `0.1.4-4327a80`（marp fence + 表格对齐 + geo 修复 + PostNav）
- ZJDesign `4327a80` / blog `ffb1572` / search `cdf05f80` / kvm `24e1e0a` / studio `21fbe42`
- 耦合性三项检查保持 0

## 生产 reader 四项修复（4327a80，需重发 playground 生效）

1. **marp/deck fence 运行时编译**：MarpBlock（marp-core 钉回 Marpit 语义 + deck callouts/mark/tasklist/deflist 插件 + 家族主题内联 + 每页后处理：id 剥除/data-slide 编号/deck-body 包装/演讲备注/@page 剥除）——静态堆叠 deck 即 blog 嵌入形态
2. **表格对齐**：th/td/img 映射透传属性（text-align style、colspan/rowspan、宽高）
3. **geo 黑屏根因**：land 路径带原始量化坐标（topojson transform 在浏览器 bundle 未应用）——解码后的世界 GeoJSON（round 2 位、去南极）直接 bundle（160K），topojson 内容解码器内联（增量弧 + transform），topojson-client 运行时依赖删除；geo 类全局化（无容器前缀）
4. **PostNav**：上下篇导航入包（Link 槽 + 本地化标签），playground display 组新 demo

## ZJStudio 终态（21fbe42）

手搓全替换（Slider×5 onCommit / Tabs pill×2 + Segmented / copy×2 / Modal）+ WorkshopPage 拆解（4878 → 3226 行主文件 + types 86 / workspace-chrome 214 / chat-bubbles 882 / quick-tools 547）。styles.ts 已验证规范。主文件剩余为页面 hooks + 管线状态机 + 快速工具卡片墙（闭包强耦合，再拆需重构成传参组件——可选项）。

## 遗留（用户侧 / 可选）

- search 报告纸 print 验证（需 AI 后端环境）
- 全站视觉验证矩阵收尾轮
- ZJStudio 卡片墙的可选拆分（见上）

## 关键注意事项（长期有效）

- npm versions 表 CDN 延迟 ~10 分钟（单版本端点先行）；跨仓安装统一 `--registry=https://registry.npmjs.org`
- vite dev 对包新依赖会踩 optimizeDeps 缓存：装新包后 `rm -rf node_modules/.vite` 重启
- shiki v4 API：`themes: { light, dark }`（无 defaultColor）
- topojson transform 在浏览器 bundle 的行为差异：GeoBlock 已内联解码器（增量弧 + scale/translate），不依赖 topojson-client
- 端口：blog dev 5175 / playground dev 5173 / studio preview 4185/4186 / playground preview 4190 / search 实例 8081（WSL）
- studio i18n 加 key 需 en.ts 与 zh-CN.ts 同步；markdown-it-deflist 的类型声明在包 src/types/（playground tsconfig paths 指向）
