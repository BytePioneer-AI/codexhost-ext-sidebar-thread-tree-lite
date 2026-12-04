# 侧栏委派树（轻量版 / Sidebar Thread Tree Lite）

[English](README.md) | 简体中文

面向 [CodexHost](https://github.com/BytePioneer-AI/codex-host) 的**轻量版** Codex Desktop 侧栏委派树，基于 `@sduhantao-maker` 的 [`sduhantao-maker/codexhost-sidebar-thread-tree`](https://github.com/sduhantao-maker/codexhost-sidebar-thread-tree)（`v0.1.5`，GNU LGPL-3.0）维护，仅在 Codex Desktop 侧栏折叠展示委派子会话。

适合只需要 Codex Desktop 原生极简折叠树的用户；如果你需要更多主题样式、自定义选项或 Web 端增强功能，推荐直接使用原作者的完整版 [`sidebar-thread-tree`](https://github.com/sduhantao-maker/codexhost-sidebar-thread-tree)。

本插件不会修改任何会话内容、标题、归属或排序，关闭或卸载后侧栏立即恢复原样。

## 核心能力

- **进度一目了然**：父会话收起时保留一行状态小结（例如 `5 个子会话 · 2 运行中 · 1 待批准`）。
- **原地展开**：悬停父会话图标或点击小结行，沿圆角连线逐级展开多层委派。
- **跨项目保持归属**：跨项目子会话依然挂在父会话下方，并在原项目内显示所属父会话。
- **原生体验**：悬停操作、右键菜单、快捷键切换、浅色/深色主题与“减少动态效果”均沿用 Codex Desktop 原生体验。

## 开发与打包

```bash
npm ci
npm run check
npm run package
```

## 开源协议

遵循 [GNU LGPL-3.0-only](LICENSE)，保留原项目 [`sduhantao-maker/codexhost-sidebar-thread-tree`](https://github.com/sduhantao-maker/codexhost-sidebar-thread-tree) 的署名与开源协议条款。
