# 类反汇编规范：`CDXMLToolbarModel`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：12

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXMLToolbarModel::CDXMLToolbarModel()` | 8 | Medium |
| `CDXMLToolbarModel::CDXMLToolbarModel()` | 8 | Medium |
| `CDXMLToolbarModel::Show(bool)` | 1 | Trivial/Inline |
| `CDXMLToolbarModel::IsShowing() const` | 2 | Trivial/Inline |
| `CDXMLToolbarModel::BringToFront()` | 1 | Trivial/Inline |
| `CDXMLToolbarModel::RelayoutWindow()` | 2 | Trivial/Inline |
| `CDXMLToolbarModel::PopupAtMousePoint(ToolbarLayout::LayoutPoint const&)` | 2 | Trivial/Inline |
| `CDXMLToolbarModel::HandleMousePopupMove(ToolbarLayout::LayoutPoint const&)` | 1 | Trivial/Inline |
| `CDXMLToolbarModel::HandleMousePopupComplete(ToolbarLayout::LayoutPoint const&, bool)` | 2 | Trivial/Inline |
| `CDXMLToolbarModel::HandleBoundsChangeRequest()` | 1 | Trivial/Inline |
| `CDXMLToolbarModel::~CDXMLToolbarModel()` | 1 | Trivial/Inline |
| `CDXMLToolbarModel::~CDXMLToolbarModel()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXMLToolbarModel::CDXMLToolbarModel()`

- **符号原名**：`__ZN17CDXMLToolbarModelC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
000000000017c53c	stp	x29, x30, [sp, #-0x10]!
000000000017c540	mov	x29, sp
000000000017c544	bl	__ZN11XMLToolbars12ToolbarModelC2Ev
000000000017c548	adrp	x8, 1291 ; 0x687000
000000000017c54c	add	x8, x8, #0x2c8
000000000017c550	str	x8, [x0]
000000000017c554	ldp	x29, x30, [sp], #0x10
000000000017c558	ret
```

### `CDXMLToolbarModel::CDXMLToolbarModel()`

- **符号原名**：`__ZN17CDXMLToolbarModelC1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
000000000017c55c	stp	x29, x30, [sp, #-0x10]!
000000000017c560	mov	x29, sp
000000000017c564	bl	__ZN11XMLToolbars12ToolbarModelC2Ev
000000000017c568	adrp	x8, 1291 ; 0x687000
000000000017c56c	add	x8, x8, #0x2c8
000000000017c570	str	x8, [x0]
000000000017c574	ldp	x29, x30, [sp], #0x10
000000000017c578	ret
```

### `CDXMLToolbarModel::~CDXMLToolbarModel()`

- **符号原名**：`__ZN17CDXMLToolbarModelD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000017c81c	stp	x29, x30, [sp, #-0x10]!
000000000017c820	mov	x29, sp
000000000017c824	bl	__ZN11XMLToolbars12ToolbarModelD2Ev
000000000017c828	ldp	x29, x30, [sp], #0x10
000000000017c82c	b	0x5759a4 ; symbol stub for: __ZdlPv
```

