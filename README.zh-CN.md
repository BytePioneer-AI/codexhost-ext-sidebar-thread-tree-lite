# 侧栏委派树（官方极简版 / Sidebar Thread Tree Lite）

[English](README.md) | 简体中文

[CodexHost](https://github.com/BytePioneer-AI/codex-host) 官方维护的轻量纯 Codex Desktop 扩展：把委派出去的子会话收进父会话下方，进度和待处理状态一眼可见。

> **致谢与来源**：本仓库 Fork 自 `@sduhantao-maker` 的 [`sduhantao-maker/codexhost-sidebar-thread-tree`](https://github.com/sduhantao-maker/codexhost-sidebar-thread-tree)（`v0.1.5`），遵循 **GNU LGPL-3.0-only** 开源协议。

## 官方极简版与社区完整版的区别

| 对比项 | 侧栏委派树（官方极简版）`sidebar-thread-tree-lite` | 侧栏委派树（社区版）`sidebar-thread-tree` |
| --- | --- | --- |
| 维护者 | CodexHost 官方（`BytePioneer-AI`） | 原作者 `@sduhantao-maker` |
| 作用范围 | **仅作用于 Codex Desktop**，绝不向 CH Web / Desktop Shell 注入脚本或样式 | Codex Desktop 与 CH Web |
| 功能定位 | 保持 `v0.1.5` 极简体验，仅补充流式输出期间的侧栏容器短路性能优化 | 持续迭代更多主题、Web 端样式增强与扩展配置 |
| 自由切换 | 共用 `sidebar.thread-badge` 与 `sidebar.thread-layout` 槽位，随时可在插件管理中关闭本插件并切换为原作者社区版 | 共用相同槽位，按需切换 |

## 核心特性

- **不点开也能看进度**：父会话收起时保留一行状态小结（例如 `5 个子会话 · 2 运行中 · 1 待批准`）。
- **原地展开**：悬停父会话的 Agent 图标或点击小结行，沿圆角连线逐级展开多层委派。
- **跨项目保持归属**：跨项目发起的子会话依然挂在父会话下方，并在原项目内显示所属父会话。
- **原生交互与主题**：悬停操作、右键菜单、上下切换快捷键、浅色/深色主题与“减少动态效果”均沿用 Codex Desktop 原生体验；关闭插件即恢复原样。

## 开发与打包

```bash
npm ci
npm run check
npm run package
```

`npm run package` 会产出 `desktop.js`、`desktop.css` 以及确定性归档 `dist/sidebar-thread-tree-lite.zip`。

## 开源协议

遵循 [GNU LGPL-3.0-only](LICENSE)，保留原项目 [`sduhantao-maker/codexhost-sidebar-thread-tree`](https://github.com/sduhantao-maker/codexhost-sidebar-thread-tree) 的署名与开源协议条款。
