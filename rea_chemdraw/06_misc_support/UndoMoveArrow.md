# 类反汇编规范：`UndoMoveArrow`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoMoveArrow::UndoMoveArrow(CDArrow*, int)` | 28 | Medium |
| `UndoMoveArrow::UndoMoveArrow(CDArrow*, int)` | 1 | Trivial/Inline |
| `UndoMoveArrow::Perform()` | 22 | Medium |
| `UndoMoveArrow::~UndoMoveArrow()` | 1 | Trivial/Inline |
| `UndoMoveArrow::~UndoMoveArrow()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoMoveArrow::UndoMoveArrow(CDArrow*, int)`

- **符号原名**：`__ZN13UndoMoveArrowC2EP7CDArrowi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
000000000029f190	stp	x20, x19, [sp, #-0x20]!
000000000029f194	stp	x29, x30, [sp, #0x10]
000000000029f198	add	x29, sp, #0x10
000000000029f19c	mov	x19, x1
000000000029f1a0	ldr	x8, [x1, #0x70]
000000000029f1a4	ldr	x1, [x8, #0x8]
000000000029f1a8	bl	__ZN11UndoCommandC2EP11DocumentMaci
000000000029f1ac	adrp	x8, 1017 ; 0x698000
000000000029f1b0	add	x8, x8, #0x468
000000000029f1b4	str	x8, [x0]
000000000029f1b8	str	x19, [x0, #0x18]
000000000029f1bc	ldr	q0, [x19, #0x1a0]
000000000029f1c0	str	q0, [x0, #0x20]
000000000029f1c4	ldr	q0, [x19, #0x1b0]
000000000029f1c8	str	q0, [x0, #0x30]
000000000029f1cc	ldr	q0, [x19, #0x1c0]
000000000029f1d0	str	q0, [x0, #0x40]
000000000029f1d4	ldr	d0, [x19, #0x180]
000000000029f1d8	str	d0, [x0, #0x50]
000000000029f1dc	add	x8, x19, #0x168
000000000029f1e0	ldr	q0, [x8]
000000000029f1e4	ext.16b	v0, v0, v0, #0x8
000000000029f1e8	stur	q0, [x0, #0x58]
000000000029f1ec	ldr	d0, [x19, #0x178]
000000000029f1f0	str	d0, [x0, #0x68]
000000000029f1f4	ldp	x29, x30, [sp, #0x10]
000000000029f1f8	ldp	x20, x19, [sp], #0x20
000000000029f1fc	ret
```

### `UndoMoveArrow::Perform()`

- **符号原名**：`__ZN13UndoMoveArrow7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
000000000029f204	stp	x20, x19, [sp, #-0x20]!
000000000029f208	stp	x29, x30, [sp, #0x10]
000000000029f20c	add	x29, sp, #0x10
000000000029f210	mov	x19, x0
000000000029f214	ldr	x0, [x0, #0x18]
000000000029f218	add	x1, x19, #0x20
000000000029f21c	add	x2, x19, #0x38
000000000029f220	bl	__ZN7CDArrow14SetStartAndEndERKN2cs15PointTemplate3DIdEES4_
000000000029f224	ldr	x0, [x19, #0x18]
000000000029f228	ldr	d0, [x19, #0x50]
000000000029f22c	bl	__ZN7CDArrow15SetShaftSpacingEd
000000000029f230	ldr	x0, [x19, #0x18]
000000000029f234	ldr	d0, [x19, #0x58]
000000000029f238	bl	__ZN7CDArrow17SetHeadCenterSizeEd
000000000029f23c	ldr	x0, [x19, #0x18]
000000000029f240	ldr	d0, [x19, #0x60]
000000000029f244	bl	__ZN7CDArrow11SetHeadSizeEd
000000000029f248	ldr	x0, [x19, #0x18]
000000000029f24c	ldr	d0, [x19, #0x68]
000000000029f250	ldp	x29, x30, [sp, #0x10]
000000000029f254	ldp	x20, x19, [sp], #0x20
000000000029f258	b	__ZN7CDArrow12SetHeadWidthEd
```

### `UndoMoveArrow::~UndoMoveArrow()`

- **符号原名**：`__ZN13UndoMoveArrowD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000002a1cac	stp	x29, x30, [sp, #-0x10]!
00000000002a1cb0	mov	x29, sp
00000000002a1cb4	bl	__ZN11UndoCommandD2Ev
00000000002a1cb8	ldp	x29, x30, [sp], #0x10
00000000002a1cbc	b	0x5759a4 ; symbol stub for: __ZdlPv
```

