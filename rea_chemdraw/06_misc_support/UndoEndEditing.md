# 类反汇编规范：`UndoEndEditing`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoEndEditing::Perform()` | 35 | Complex |
| `UndoEndEditing::~UndoEndEditing()` | 1 | Trivial/Inline |
| `UndoEndEditing::~UndoEndEditing()` | 5 | Medium |
| `UndoEndEditing::UndoEndEditing(CDText*)` | 33 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoEndEditing::Perform()`

- **符号原名**：`__ZN14UndoEndEditing7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：35 行

```asm
000000000008b4ac	stp	x20, x19, [sp, #-0x20]!
000000000008b4b0	stp	x29, x30, [sp, #0x10]
000000000008b4b4	add	x29, sp, #0x10
000000000008b4b8	ldr	x8, [x0, #0x18]
000000000008b4bc	cbz	x8, 0x8b52c
000000000008b4c0	mov	x19, x0
000000000008b4c4	ldr	x8, [x8, #0x70]
000000000008b4c8	ldr	x0, [x8, #0x8]
000000000008b4cc	ldr	w1, [x19, #0x20]
000000000008b4d0	ldrsh	w2, [x19, #0x24]
000000000008b4d4	ldr	x8, [x0]
000000000008b4d8	ldr	x8, [x8, #0x220]
000000000008b4dc	blr	x8
000000000008b4e0	ldr	x8, [x19, #0x18]
000000000008b4e4	ldr	x8, [x8, #0x70]
000000000008b4e8	ldr	x0, [x8, #0x8]
000000000008b4ec	bl	__ZNK12DocumentBase10AllObjectsEv
000000000008b4f0	bl	__ZNK11CdSelection19GetTitleBeingEditedEv
000000000008b4f4	cbz	x0, 0x8b514
000000000008b4f8	ldr	x8, [x19, #0x18]
000000000008b4fc	cmp	x0, x8
000000000008b500	b.eq	0x8b514
000000000008b504	ldr	x8, [x8, #0x70]
000000000008b508	ldr	x0, [x8, #0x8]
000000000008b50c	mov	w1, #0x0
000000000008b510	bl	__ZN12DocumentBase10EndEditingEb
000000000008b514	ldr	x0, [x19, #0x18]
000000000008b518	ldr	x8, [x0]
000000000008b51c	ldr	x1, [x8, #0x320]
000000000008b520	ldp	x29, x30, [sp, #0x10]
000000000008b524	ldp	x20, x19, [sp], #0x20
000000000008b528	br	x1
000000000008b52c	ldp	x29, x30, [sp, #0x10]
000000000008b530	ldp	x20, x19, [sp], #0x20
000000000008b534	ret
```

### `UndoEndEditing::UndoEndEditing(CDText*)`

- **符号原名**：`__ZN14UndoEndEditingC2EP6CDText`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：33 行

```asm
0000000000369390	stp	x22, x21, [sp, #-0x30]!
0000000000369394	stp	x20, x19, [sp, #0x10]
0000000000369398	stp	x29, x30, [sp, #0x20]
000000000036939c	add	x29, sp, #0x20
00000000003693a0	mov	x20, x1
00000000003693a4	mov	x19, x0
00000000003693a8	ldr	x8, [x1, #0x70]
00000000003693ac	ldr	x21, [x8, #0x8]
00000000003693b0	mov	x0, x1
00000000003693b4	bl	__ZNK6CDText13GetMenuTextIdEv
00000000003693b8	mov	x2, x0
00000000003693bc	mov	x0, x19
00000000003693c0	mov	x1, x21
00000000003693c4	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000003693c8	adrp	x8, 790 ; 0x67f000
00000000003693cc	add	x8, x8, #0xec8
00000000003693d0	add	x8, x8, #0x10
00000000003693d4	str	x8, [x19]
00000000003693d8	str	x20, [x19, #0x18]
00000000003693dc	bl	__Z14GetCurrentToolv
00000000003693e0	str	w0, [x19, #0x20]
00000000003693e4	bl	__Z21GetCurrentToolSubTypev
00000000003693e8	strh	w0, [x19, #0x24]
00000000003693ec	mov	x0, x19
00000000003693f0	ldp	x29, x30, [sp, #0x20]
00000000003693f4	ldp	x20, x19, [sp, #0x10]
00000000003693f8	ldp	x22, x21, [sp], #0x30
00000000003693fc	ret
0000000000369400	mov	x20, x0
0000000000369404	mov	x0, x19
0000000000369408	bl	__ZN11UndoCommandD2Ev
000000000036940c	mov	x0, x20
0000000000369410	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoEndEditing::~UndoEndEditing()`

- **符号原名**：`__ZN14UndoEndEditingD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000008d6ac	stp	x29, x30, [sp, #-0x10]!
000000000008d6b0	mov	x29, sp
000000000008d6b4	bl	__ZN11UndoCommandD2Ev
000000000008d6b8	ldp	x29, x30, [sp], #0x10
000000000008d6bc	b	0x5759a4 ; symbol stub for: __ZdlPv
```

