# 类反汇编规范：`UndoDeleteCDStoichiometryGrid`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoDeleteCDStoichiometryGrid::Perform()` | 56 | Complex |
| `UndoDeleteCDStoichiometryGrid::~UndoDeleteCDStoichiometryGrid()` | 16 | Medium |
| `UndoDeleteCDStoichiometryGrid::~UndoDeleteCDStoichiometryGrid()` | 17 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoDeleteCDStoichiometryGrid::Perform()`

- **符号原名**：`__ZN29UndoDeleteCDStoichiometryGrid7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：56 行

```asm
000000000032a7d4	sub	sp, sp, #0x50
000000000032a7d8	stp	x22, x21, [sp, #0x20]
000000000032a7dc	stp	x20, x19, [sp, #0x30]
000000000032a7e0	stp	x29, x30, [sp, #0x40]
000000000032a7e4	add	x29, sp, #0x40
000000000032a7e8	mov	x19, x0
000000000032a7ec	ldr	x0, [x0, #0x18]
000000000032a7f0	mov	w1, #0x0
000000000032a7f4	bl	__ZN8CDObject10SetDeletedEb
000000000032a7f8	ldr	x20, [x19, #0x18]
000000000032a7fc	mov	w0, #0x30
000000000032a800	bl	0x5759bc ; symbol stub for: __Znwm
000000000032a804	mov	x21, x0
000000000032a808	mov	x1, x20
000000000032a80c	bl	__ZN16UndoCreateObjectC1EP8CDObject
000000000032a810	ldr	x8, [x20]
000000000032a814	ldr	x8, [x8, #0x1c8]
000000000032a818	mov	x0, x20
000000000032a81c	mov	x1, x21
000000000032a820	mov	w2, #0x1
000000000032a824	blr	x8
000000000032a828	ldr	x1, [x19, #0x18]
000000000032a82c	ldr	x0, [x1, #0x70]
000000000032a830	bl	__ZN4Page12InsertObjectEP19CDStoichiometryGrid
000000000032a834	ldr	x20, [x19, #0x18]
000000000032a838	bl	__Z14GetCurrentToolv
000000000032a83c	cmp	w0, #0x6
000000000032a840	cset	w1, eq
000000000032a844	ldr	x8, [x20]
000000000032a848	ldr	x8, [x8, #0x10]
000000000032a84c	mov	x0, x20
000000000032a850	blr	x8
000000000032a854	ldr	x1, [x19, #0x18]
000000000032a858	ldr	x8, [x1, #0x70]
000000000032a85c	ldr	x0, [x8, #0x8]
000000000032a860	bl	__ZN12DocumentBase12AddNewObjectEP8CDObject
000000000032a864	ldr	x0, [x19, #0x18]
000000000032a868	ldr	x20, [x0, #0x70]
000000000032a86c	ldr	x8, [x0]
000000000032a870	ldr	x9, [x8, #0x1d0]
000000000032a874	mov	x8, sp
000000000032a878	blr	x9
000000000032a87c	mov	x1, sp
000000000032a880	mov	x0, x20
000000000032a884	bl	__ZNK4Page11InvalWindowERKN2cs12RectTemplateIdEE
000000000032a888	str	xzr, [x19, #0x18]
000000000032a88c	ldp	x29, x30, [sp, #0x40]
000000000032a890	ldp	x20, x19, [sp, #0x30]
000000000032a894	ldp	x22, x21, [sp, #0x20]
000000000032a898	add	sp, sp, #0x50
000000000032a89c	ret
000000000032a8a0	mov	x19, x0
000000000032a8a4	mov	x0, x21
000000000032a8a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000032a8ac	mov	x0, x19
000000000032a8b0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoDeleteCDStoichiometryGrid::~UndoDeleteCDStoichiometryGrid()`

- **符号原名**：`__ZN29UndoDeleteCDStoichiometryGridD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000003302f4	stp	x20, x19, [sp, #-0x20]!
00000000003302f8	stp	x29, x30, [sp, #0x10]
00000000003302fc	add	x29, sp, #0x10
0000000000330300	mov	x19, x0
0000000000330304	adrp	x8, 877 ; 0x69d000
0000000000330308	add	x8, x8, #0x5e8
000000000033030c	str	x8, [x0]
0000000000330310	ldr	x0, [x0, #0x18]
0000000000330314	cbz	x0, 0x330324
0000000000330318	ldr	x8, [x0]
000000000033031c	ldr	x8, [x8, #0x8]
0000000000330320	blr	x8
0000000000330324	mov	x0, x19
0000000000330328	bl	__ZN11UndoCommandD2Ev
000000000033032c	ldp	x29, x30, [sp, #0x10]
0000000000330330	ldp	x20, x19, [sp], #0x20
0000000000330334	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `UndoDeleteCDStoichiometryGrid::~UndoDeleteCDStoichiometryGrid()`

- **符号原名**：`__ZN29UndoDeleteCDStoichiometryGridD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000003302b4	stp	x20, x19, [sp, #-0x20]!
00000000003302b8	stp	x29, x30, [sp, #0x10]
00000000003302bc	add	x29, sp, #0x10
00000000003302c0	mov	x19, x0
00000000003302c4	adrp	x8, 877 ; 0x69d000
00000000003302c8	add	x8, x8, #0x5e8
00000000003302cc	str	x8, [x0]
00000000003302d0	ldr	x0, [x0, #0x18]
00000000003302d4	cbz	x0, 0x3302e4
00000000003302d8	ldr	x8, [x0]
00000000003302dc	ldr	x8, [x8, #0x8]
00000000003302e0	blr	x8
00000000003302e4	mov	x0, x19
00000000003302e8	ldp	x29, x30, [sp, #0x10]
00000000003302ec	ldp	x20, x19, [sp], #0x20
00000000003302f0	b	__ZN11UndoCommandD2Ev
```

