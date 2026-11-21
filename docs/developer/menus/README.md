# ChemDraw Desktop Menu System Specification & Reference

This directory contains complete, auto-generated documentation for ChemDraw's converged menu hierarchy.
Menus are declared declaratively in JSON definitions at `frontend/src/menus/data/*.json` and rendered in both native and web toolbars.

## Menu Catalog

| Menu Slot | Title | JSON Definition | Documentation | Items |
| :--- | :--- | :--- | :--- | :---: |
| `File` | File Menu (文件菜单) | [`fileMenu.json`](../../../frontend/src/menus/data/fileMenu.json) | [fileMenu.md](./fileMenu.md) | 23 |
| `Edit` | Edit Menu (编辑菜单) | [`editMenu.json`](../../../frontend/src/menus/data/editMenu.json) | [editMenu.md](./editMenu.md) | 29 |
| `View` | View Menu (视图菜单) | [`viewMenu.json`](../../../frontend/src/menus/data/viewMenu.json) | [viewMenu.md](./viewMenu.md) | 23 |
| `Object` | Object Menu (对象菜单) | [`objectMenu.json`](../../../frontend/src/menus/data/objectMenu.json) | [objectMenu.md](./objectMenu.md) | 48 |
| `Structure` | Structure Menu (结构菜单) | [`structureMenu.json`](../../../frontend/src/menus/data/structureMenu.json) | [structureMenu.md](./structureMenu.md) | 41 |
| `Help` | Help Menu (帮助菜单) | [`helpMenu.json`](../../../frontend/src/menus/data/helpMenu.json) | [helpMenu.md](./helpMenu.md) | 4 |

**Total Registered Menu Items**: **168**

## Updating Menu Items

1. Modify or add entries in `ChemDraw-tauri/frontend/src/menus/data/<menuName>.json`.
2. If adding a new interactive action, wire its handler in `frontend/src/menus/<menuName>.ts`.
3. Run `npm run docs:menus` to regenerate this documentation.
