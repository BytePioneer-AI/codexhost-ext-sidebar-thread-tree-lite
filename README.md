# Sidebar Thread Tree (Lite)

English | [简体中文](README.zh-CN.md)

A **lightweight** Codex Desktop-only edition of Sidebar Thread Tree for [CodexHost](https://github.com/BytePioneer-AI/codex-host), based on [`sduhantao-maker/codexhost-sidebar-thread-tree`](https://github.com/sduhantao-maker/codexhost-sidebar-thread-tree) (`v0.1.5`, GNU LGPL-3.0).

Ideal if you prefer a minimal, native Codex Desktop thread tree. If you need additional themes, customization options, or Web enhancements, please use the original author's full [`sidebar-thread-tree`](https://github.com/sduhantao-maker/codexhost-sidebar-thread-tree).

The extension never modifies Thread content, titles, ownership, or order—disable or uninstall it anytime to restore the native sidebar immediately.

## Features

- **Progress at a glance**: A collapsed parent keeps one summary line (for example, `5 child sessions · 2 running · 1 needs approval`).
- **Expand in place**: Hover a parent's icon or click the summary line to unfold nested delegations along rounded guides.
- **Connected across projects**: Cross-project children stay grouped under their parent and show their parent in their own project.
- **Native feel**: Hover actions, right-click menus, keyboard cycling, light/dark themes, and Reduce Motion follow Codex Desktop natively.

## Development

```bash
npm ci
npm run check
npm run package
```

## License

[GNU Lesser General Public License v3.0 (LGPL-3.0-only)](LICENSE), preserving upstream copyright and license terms from [`sduhantao-maker/codexhost-sidebar-thread-tree`](https://github.com/sduhantao-maker/codexhost-sidebar-thread-tree).
