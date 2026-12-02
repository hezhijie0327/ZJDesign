# HANDOVER — 收官状态

四站统一化迁移**全部完成**：playground 重设计（lobehub 式 + 全包组件化）、print/简历/deck/地图/markdown 全语法/加密模块、ZJStudio 四类替换 + 拆解。

## 最终状态（五仓全部干净、已推送）

- npm `latest` = `0.1.4-4327a80`（CDN 索引滞后：9584606 的 crypto barrel 补丁已 publish 但 versions 索引未收录——tarball 直链可用，等同步）
- ZJDesign `1c4ad44` / blog `5000ac1`（锁定 9584606 tarball spec，等索引同步后 `pnpm install` 自动解析）/ searxng `cdf05f80` / ZJKVM `24e1e0a` / ZJStudio `21fbe42`
- 耦合性三项检查保持 0

## 最近一轮（用户报告驱动）

1. **动画审计**（b5c0147）：uptotop 卡顿根因 = 页面级 `scroll-behavior: smooth` 把 animateScroll 的每帧两参 scrollTo 升级成嵌套平滑动画（取消-追赶-顿挫）——tween 每帧改显式 `behavior: "instant"`；ScrollTo/BackToTop 全部改走家族 `animateScroll`（原生 `behavior: "smooth"` 是 doctrine 明令的不可靠原语）；Dropdown 高亮滚动加 instant。Collapse/Modal/Drawer/MobileMenu/toast/主题 cross-fade 审阅均符合契约。
2. **Deck 播放器入包**（518d9b1 + 518d9b1 前的 b5c0147 系）：`DeckViewer`（双模式 paged ↔ stacked、键盘/按钮/便签/全屏/可选 print）入包 `./deck`；**playground 新增 Deck demo 页**（blog marp-deck-demo.md 原文 → 运行时 compileDeck → 完整播放器，中文 labels）。
3. **加密模块入包**（585a4c7）：`./crypto` 子路径——LockedEnvelope/UnlockedBundle 契约、浏览器 `unlockEnvelope`（Argon2id + WebCrypto、per-salt key 缓存、.bin 图片 blob 解析与 html 重写、UnlockError）、Node 端 `seal`（deriveSecretKeys + seal；**密码供应是宿主回调**——blog 的 env/.env loader 与本地临时密码豁免留在 app）。**playground 密封内容 demo**（9bba4e4/3f3e20e）：信封构建期以密码 `ZJDesign` 封装，页面输入密码 → 包 unlockEnvelope 解密 → 家族 Markdown（htmlMode allow）渲染；错误密码显示失败行。新 crypto 组入注册表与 i18n。
4. **Playground 布局全包化**（a2f7b99 系）：手写 header → 包 `NavBar`（brand/actions 槽）、页面骨架 → 包 **AppShell**（footer 槽承载版权行）、移动菜单 → 包 **MobileMenu**（fixed 覆盖层挂 bar 下方、内滚内建——长文档教训内建化）、Footer 升级 bordered blog 形态。
5. **素材复用**（01b47b6）：playground 的 deck-demo.jpg 删除，fixtures 引用家族自有的 /media/paper-photo.webp。
6. **部署链**：`deploy-playground.yml`（blog 移植的手动 workflow_dispatch：gates → playground bundle → wrangler；需 CLOUDFLARE_API_TOKEN/CLOUDFLARE_ACCOUNT_ID secrets）。

## 已知验证陷阱（重要）

- **vite preview（sirv 生产模式）启动时把 dist 读进内存**——rebuild 后不重启会一直服务旧 bundle（多轮"修复无效"假象的来源）。验证前 `taskkill` 旧 preview 进程再重启。
- 自动化浏览器 rAF 在后台 tab 被节流（0 帧执行）——滚动动画的自动采样验证不可信，需真机/前台确认；`prefers-reduced-motion` 的 matchMedia patch 需在组件点击前重新应用。
- React 受控 input 的值注入需用 prototype setter + input 事件（直接 value 赋值不触发 onChange）。

## 遗留（用户侧 / 可选）

- **blog 的 zjdesign spec 指向 0.1.4-9584606**：CDN versions 索引同步前，`pnpm install` 会 NO_MATCHING——等同步（或临时改指 137b131 tarball URL 再改回）。node_modules 已装最新（本地 tarball 验证过）。

- **ZJSearch 的 DeckView**：流式多容器变体（多 div.marpit），与包单画布 DeckViewer 结构不同——player 状态机已共享（useDeckPlayer ✓），完整 chrome 迁移需包组件加多容器支持（可选后续）。
- ZJBlog 的 DeckViewer：player hook 已共享；其 chrome 深度定制版（mermaid islands/img fallback/print 按钮）保留 app 侧，包 DeckViewer 是标准形态供新宿主用。
- search 报告纸 print 验证（需 AI 后端环境）。

## 关键注意事项（长期有效）

- npm versions 表 CDN 延迟 ~10 分钟（单版本端点先行）；跨仓安装统一 `--registry=https://registry.npmjs.org`
- vite dev 对包新依赖会踩 optimizeDeps 缓存：装新包后 `rm -rf node_modules/.vite` 重启
- shiki v4 API：`themes: { light, dark }`（无 defaultColor）；暗色切换官方法 = `!important` 重指 `--shiki-dark`（内联 light 值打不过类规则）
- topojson transform 在浏览器 bundle 行为差异：GeoBlock 已内联解码器 + 解码后 GeoJSON bundle（160K）
- 端口：blog dev 5175 / playground dev 5173 / playground preview 4190 / studio preview 4185 / search 实例 8081（WSL）
- studio/playground i18n 加 key 需 en/zh 双字典同步（Record<StringKey> 编译约束）
