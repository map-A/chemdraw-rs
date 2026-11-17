# 类反汇编规范：`UndoDeleteCDTable`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoDeleteCDTable::Perform()` | 45 | Complex |
| `UndoDeleteCDTable::~UndoDeleteCDTable()` | 16 | Medium |
| `UndoDeleteCDTable::~UndoDeleteCDTable()` | 17 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoDeleteCDTable::Perform()`

- **符号原名**：`__ZN17UndoDeleteCDTable7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：45 行

```asm
000000000042bbd8	stp	x22, x21, [sp, #-0x30]!
000000000042bbdc	stp	x20, x19, [sp, #0x10]
000000000042bbe0	stp	x29, x30, [sp, #0x20]
000000000042bbe4	add	x29, sp, #0x20
000000000042bbe8	mov	x19, x0
000000000042bbec	ldr	x0, [x0, #0x18]
000000000042bbf0	mov	w1, #0x0
000000000042bbf4	bl	__ZN8CDObject10SetDeletedEb
000000000042bbf8	ldr	x20, [x19, #0x18]
000000000042bbfc	mov	w0, #0x30
000000000042bc00	bl	0x5759bc ; symbol stub for: __Znwm
000000000042bc04	mov	x21, x0
000000000042bc08	mov	x1, x20
000000000042bc0c	bl	__ZN16UndoCreateObjectC1EP8CDObject
000000000042bc10	ldr	x8, [x20]
000000000042bc14	ldr	x8, [x8, #0x1c8]
000000000042bc18	mov	x0, x20
000000000042bc1c	mov	x1, x21
000000000042bc20	mov	w2, #0x1
000000000042bc24	blr	x8
000000000042bc28	ldr	x1, [x19, #0x18]
000000000042bc2c	ldr	x0, [x1, #0x70]
000000000042bc30	bl	__ZN4Page12InsertObjectEP7CDTable
000000000042bc34	ldr	x20, [x19, #0x18]
000000000042bc38	bl	__Z14GetCurrentToolv
000000000042bc3c	cmp	w0, #0x6
000000000042bc40	cset	w1, eq
000000000042bc44	ldr	x8, [x20]
000000000042bc48	ldr	x8, [x8, #0x10]
000000000042bc4c	mov	x0, x20
000000000042bc50	blr	x8
000000000042bc54	ldr	x1, [x19, #0x18]
000000000042bc58	ldr	x8, [x1, #0x70]
000000000042bc5c	ldr	x0, [x8, #0x8]
000000000042bc60	bl	__ZN12DocumentBase12AddNewObjectEP8CDObject
000000000042bc64	str	xzr, [x19, #0x18]
000000000042bc68	ldp	x29, x30, [sp, #0x20]
000000000042bc6c	ldp	x20, x19, [sp, #0x10]
000000000042bc70	ldp	x22, x21, [sp], #0x30
000000000042bc74	ret
000000000042bc78	mov	x19, x0
000000000042bc7c	mov	x0, x21
000000000042bc80	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000042bc84	mov	x0, x19
000000000042bc88	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoDeleteCDTable::~UndoDeleteCDTable()`

- **符号原名**：`__ZN17UndoDeleteCDTableD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
0000000000433d0c	stp	x20, x19, [sp, #-0x20]!
0000000000433d10	stp	x29, x30, [sp, #0x10]
0000000000433d14	add	x29, sp, #0x10
0000000000433d18	mov	x19, x0
0000000000433d1c	adrp	x8, 628 ; 0x6a7000
0000000000433d20	add	x8, x8, #0x888
0000000000433d24	str	x8, [x0]
0000000000433d28	ldr	x0, [x0, #0x18]
0000000000433d2c	cbz	x0, 0x433d3c
0000000000433d30	ldr	x8, [x0]
0000000000433d34	ldr	x8, [x8, #0x8]
0000000000433d38	blr	x8
0000000000433d3c	mov	x0, x19
0000000000433d40	bl	__ZN11UndoCommandD2Ev
0000000000433d44	ldp	x29, x30, [sp, #0x10]
0000000000433d48	ldp	x20, x19, [sp], #0x20
0000000000433d4c	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `UndoDeleteCDTable::~UndoDeleteCDTable()`

- **符号原名**：`__ZN17UndoDeleteCDTableD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
0000000000433ccc	stp	x20, x19, [sp, #-0x20]!
0000000000433cd0	stp	x29, x30, [sp, #0x10]
0000000000433cd4	add	x29, sp, #0x10
0000000000433cd8	mov	x19, x0
0000000000433cdc	adrp	x8, 628 ; 0x6a7000
0000000000433ce0	add	x8, x8, #0x888
0000000000433ce4	str	x8, [x0]
0000000000433ce8	ldr	x0, [x0, #0x18]
0000000000433cec	cbz	x0, 0x433cfc
0000000000433cf0	ldr	x8, [x0]
0000000000433cf4	ldr	x8, [x8, #0x8]
0000000000433cf8	blr	x8
0000000000433cfc	mov	x0, x19
0000000000433d00	ldp	x29, x30, [sp, #0x10]
0000000000433d04	ldp	x20, x19, [sp], #0x20
0000000000433d08	b	__ZN11UndoCommandD2Ev
```

