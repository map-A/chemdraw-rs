# 类反汇编规范：`UndoDeleteBracket`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoDeleteBracket::Perform()` | 51 | Complex |
| `UndoDeleteBracket::~UndoDeleteBracket()` | 16 | Medium |
| `UndoDeleteBracket::~UndoDeleteBracket()` | 16 | Medium |
| `UndoDeleteBracket::~UndoDeleteBracket()` | 17 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoDeleteBracket::Perform()`

- **符号原名**：`__ZN17UndoDeleteBracket7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：51 行

```asm
00000000001aa20c	stp	x22, x21, [sp, #-0x30]!
00000000001aa210	stp	x20, x19, [sp, #0x10]
00000000001aa214	stp	x29, x30, [sp, #0x20]
00000000001aa218	add	x29, sp, #0x20
00000000001aa21c	mov	x19, x0
00000000001aa220	ldr	x0, [x0, #0x18]
00000000001aa224	mov	w1, #0x0
00000000001aa228	bl	__ZN8CDObject10SetDeletedEb
00000000001aa22c	ldr	x20, [x19, #0x18]
00000000001aa230	mov	w0, #0x30
00000000001aa234	bl	0x5759bc ; symbol stub for: __Znwm
00000000001aa238	mov	x21, x0
00000000001aa23c	mov	x1, x20
00000000001aa240	bl	__ZN16UndoCreateObjectC1EP8CDObject
00000000001aa244	ldr	x8, [x20]
00000000001aa248	ldr	x8, [x8, #0x1c8]
00000000001aa24c	mov	x0, x20
00000000001aa250	mov	x1, x21
00000000001aa254	mov	w2, #0x1
00000000001aa258	blr	x8
00000000001aa25c	ldr	x1, [x19, #0x18]
00000000001aa260	ldr	x0, [x1, #0x70]
00000000001aa264	bl	__ZN4Page12InsertObjectEP9CDBracket
00000000001aa268	ldr	x20, [x19, #0x18]
00000000001aa26c	bl	__Z14GetCurrentToolv
00000000001aa270	cmp	w0, #0x6
00000000001aa274	cset	w1, eq
00000000001aa278	ldr	x8, [x20]
00000000001aa27c	ldr	x8, [x8, #0x10]
00000000001aa280	mov	x0, x20
00000000001aa284	blr	x8
00000000001aa288	ldr	x1, [x19, #0x18]
00000000001aa28c	ldr	x8, [x1, #0x70]
00000000001aa290	ldr	x0, [x8, #0x8]
00000000001aa294	bl	__ZN12DocumentBase12AddNewObjectEP8CDObject
00000000001aa298	ldr	x0, [x19, #0x18]
00000000001aa29c	ldr	x8, [x0]
00000000001aa2a0	ldr	x8, [x8, #0x348]
00000000001aa2a4	blr	x8
00000000001aa2a8	ldr	x0, [x19, #0x18]
00000000001aa2ac	bl	__ZNK9CDBracket23PrepareChemistryChangedEv
00000000001aa2b0	str	xzr, [x19, #0x18]
00000000001aa2b4	ldp	x29, x30, [sp, #0x20]
00000000001aa2b8	ldp	x20, x19, [sp, #0x10]
00000000001aa2bc	ldp	x22, x21, [sp], #0x30
00000000001aa2c0	ret
00000000001aa2c4	mov	x19, x0
00000000001aa2c8	mov	x0, x21
00000000001aa2cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001aa2d0	mov	x0, x19
00000000001aa2d4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoDeleteBracket::~UndoDeleteBracket()`

- **符号原名**：`__ZN17UndoDeleteBracketD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000001aa59c	stp	x20, x19, [sp, #-0x20]!
00000000001aa5a0	stp	x29, x30, [sp, #0x10]
00000000001aa5a4	add	x29, sp, #0x10
00000000001aa5a8	mov	x19, x0
00000000001aa5ac	adrp	x8, 1249 ; 0x68b000
00000000001aa5b0	add	x8, x8, #0xc0
00000000001aa5b4	str	x8, [x0]
00000000001aa5b8	ldr	x0, [x0, #0x18]
00000000001aa5bc	cbz	x0, 0x1aa5cc
00000000001aa5c0	ldr	x8, [x0]
00000000001aa5c4	ldr	x8, [x8, #0x8]
00000000001aa5c8	blr	x8
00000000001aa5cc	mov	x0, x19
00000000001aa5d0	bl	__ZN11UndoCommandD2Ev
00000000001aa5d4	ldp	x29, x30, [sp, #0x10]
00000000001aa5d8	ldp	x20, x19, [sp], #0x20
00000000001aa5dc	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `UndoDeleteBracket::~UndoDeleteBracket()`

- **符号原名**：`__ZN17UndoDeleteBracketD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000001aa51c	stp	x20, x19, [sp, #-0x20]!
00000000001aa520	stp	x29, x30, [sp, #0x10]
00000000001aa524	add	x29, sp, #0x10
00000000001aa528	mov	x19, x0
00000000001aa52c	adrp	x8, 1249 ; 0x68b000
00000000001aa530	add	x8, x8, #0xc0
00000000001aa534	str	x8, [x0]
00000000001aa538	ldr	x0, [x0, #0x18]
00000000001aa53c	cbz	x0, 0x1aa54c
00000000001aa540	ldr	x8, [x0]
00000000001aa544	ldr	x8, [x8, #0x8]
00000000001aa548	blr	x8
00000000001aa54c	mov	x0, x19
00000000001aa550	ldp	x29, x30, [sp, #0x10]
00000000001aa554	ldp	x20, x19, [sp], #0x20
00000000001aa558	b	__ZN11UndoCommandD2Ev
```

### `UndoDeleteBracket::~UndoDeleteBracket()`

- **符号原名**：`__ZN17UndoDeleteBracketD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000001aa55c	stp	x20, x19, [sp, #-0x20]!
00000000001aa560	stp	x29, x30, [sp, #0x10]
00000000001aa564	add	x29, sp, #0x10
00000000001aa568	mov	x19, x0
00000000001aa56c	adrp	x8, 1249 ; 0x68b000
00000000001aa570	add	x8, x8, #0xc0
00000000001aa574	str	x8, [x0]
00000000001aa578	ldr	x0, [x0, #0x18]
00000000001aa57c	cbz	x0, 0x1aa58c
00000000001aa580	ldr	x8, [x0]
00000000001aa584	ldr	x8, [x8, #0x8]
00000000001aa588	blr	x8
00000000001aa58c	mov	x0, x19
00000000001aa590	ldp	x29, x30, [sp, #0x10]
00000000001aa594	ldp	x20, x19, [sp], #0x20
00000000001aa598	b	__ZN11UndoCommandD2Ev
```

