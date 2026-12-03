# Sidebar Thread Tree (Lite)

English | [简体中文](README.zh-CN.md)

Official lightweight Codex Desktop-only extension for [CodexHost](https://github.com/BytePioneer-AI/codex-host) that folds delegated Threads under their parent in the sidebar, with live status at a glance.

> **Upstream Attribution**: Forked from [`sduhantao-maker/codexhost-sidebar-thread-tree`](https://github.com/sduhantao-maker/codexhost-sidebar-thread-tree) (`v0.1.5`) by `@sduhantao-maker`, distributed under **GNU LGPL-3.0-only**.

## Official Lite vs. Community Full Edition

| Aspect | Sidebar Thread Tree (Lite) — `sidebar-thread-tree-lite` | Sidebar Thread Tree — `sidebar-thread-tree` |
| --- | --- | --- |
| Maintainer | CodexHost (`BytePioneer-AI`) | `@sduhantao-maker` |
| Target surface | **Codex Desktop only** (never injects into CH Web or Desktop Shell) | Codex Desktop & CH Web |
| Scope | Minimal delegated thread tree + O(1) sidebar containment check during streaming | Additional Web styling, themes, and community features |
| Switching | Shares the `sidebar.thread-badge` & `sidebar.thread-layout` slots — disable this extension and enable `sidebar-thread-tree` anytime | Same slots — switch freely in Extensions |

## Features

- **Progress at a glance**: A collapsed parent keeps one summary line (for example, `5 child sessions · 2 running · 1 needs approval`).
- **Expand in place**: Hover a parent's agent icon or click the summary line to unfold nested delegations along rounded guides.
- **Connected across projects**: Cross-project children still hang under their parent, and the child's own project shows its parent above it.
- **Native interactions & theming**: Hover actions, right-click menus, keyboard Thread cycling, light/dark themes, and Reduce Motion all follow Codex Desktop natively.

## Development

```bash
npm ci
npm run check
npm run package
```

`npm run package` builds `desktop.js`, `desktop.css`, and a deterministic `dist/sidebar-thread-tree-lite.zip`.

## License

[GNU Lesser General Public License v3.0 (LGPL-3.0-only)](LICENSE), preserving upstream copyright and license terms from [`sduhantao-maker/codexhost-sidebar-thread-tree`](https://github.com/sduhantao-maker/codexhost-sidebar-thread-tree).
