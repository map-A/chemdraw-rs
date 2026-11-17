# 类反汇编规范：`UndoDeleteTitle`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoDeleteTitle::Perform()` | 65 | Complex |
| `UndoDeleteTitle::~UndoDeleteTitle()` | 1 | Trivial/Inline |
| `UndoDeleteTitle::~UndoDeleteTitle()` | 5 | Medium |
| `UndoDeleteTitle::~UndoDeleteTitle()` | 20 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoDeleteTitle::Perform()`

- **符号原名**：`__ZN15UndoDeleteTitle7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：65 行

```asm
00000000000b5524	stp	x22, x21, [sp, #-0x30]!
00000000000b5528	stp	x20, x19, [sp, #0x10]
00000000000b552c	stp	x29, x30, [sp, #0x20]
00000000000b5530	add	x29, sp, #0x20
00000000000b5534	mov	x19, x0
00000000000b5538	ldr	x0, [x0, #0x18]
00000000000b553c	ldr	x20, [x0, #0x190]
00000000000b5540	mov	w1, #0x0
00000000000b5544	bl	__ZN8CDObject10SetDeletedEb
00000000000b5548	ldr	x0, [x19, #0x18]
00000000000b554c	cbz	x20, 0xb5580
00000000000b5550	str	x0, [x20, #0xf8]
00000000000b5554	mov	x0, x20
00000000000b5558	bl	__ZNK6CDAtom15InvalAlphaBondsEv
00000000000b555c	ldr	x8, [x20]
00000000000b5560	ldr	x8, [x8, #0x348]
00000000000b5564	mov	x0, x20
00000000000b5568	blr	x8
00000000000b556c	ldr	x8, [x20, #0x70]
00000000000b5570	ldr	x0, [x8, #0x8]
00000000000b5574	mov	x1, x20
00000000000b5578	bl	__ZN12DocumentBase12AddNewObjectEP8CDObject
00000000000b557c	b	0xb55a4
00000000000b5580	ldr	x1, [x0, #0x70]
00000000000b5584	ldr	x8, [x0]
00000000000b5588	ldr	x8, [x8, #0x360]
00000000000b558c	blr	x8
00000000000b5590	ldr	x1, [x19, #0x18]
00000000000b5594	ldr	x8, [x1, #0x70]
00000000000b5598	ldr	x0, [x8, #0x8]
00000000000b559c	bl	__ZN12DocumentBase12AddNewObjectEP8CDObject
00000000000b55a0	ldr	x20, [x19, #0x18]
00000000000b55a4	bl	__Z14GetCurrentToolv
00000000000b55a8	cmp	w0, #0x6
00000000000b55ac	cset	w1, eq
00000000000b55b0	ldr	x8, [x20]
00000000000b55b4	ldr	x8, [x8, #0x10]
00000000000b55b8	mov	x0, x20
00000000000b55bc	blr	x8
00000000000b55c0	ldr	x0, [x19, #0x18]
00000000000b55c4	ldr	x8, [x0]
00000000000b55c8	ldr	x8, [x8, #0x348]
00000000000b55cc	blr	x8
00000000000b55d0	ldr	x20, [x19, #0x18]
00000000000b55d4	mov	w0, #0x30
00000000000b55d8	bl	0x5759bc ; symbol stub for: __Znwm
00000000000b55dc	mov	x21, x0
00000000000b55e0	mov	x1, x20
00000000000b55e4	bl	__ZN16UndoCreateObjectC1EP8CDObject
00000000000b55e8	ldr	x8, [x20]
00000000000b55ec	ldr	x8, [x8, #0x1c8]
00000000000b55f0	mov	x0, x20
00000000000b55f4	mov	x1, x21
00000000000b55f8	mov	w2, #0x1
00000000000b55fc	blr	x8
00000000000b5600	str	xzr, [x19, #0x18]
00000000000b5604	ldp	x29, x30, [sp, #0x20]
00000000000b5608	ldp	x20, x19, [sp, #0x10]
00000000000b560c	ldp	x22, x21, [sp], #0x30
00000000000b5610	ret
00000000000b5614	mov	x19, x0
00000000000b5618	mov	x0, x21
00000000000b561c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000b5620	mov	x0, x19
00000000000b5624	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoDeleteTitle::~UndoDeleteTitle()`

- **符号原名**：`__ZN15UndoDeleteTitleD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
00000000000bbb50	stp	x20, x19, [sp, #-0x20]!
00000000000bbb54	stp	x29, x30, [sp, #0x10]
00000000000bbb58	add	x29, sp, #0x10
00000000000bbb5c	mov	x19, x0
00000000000bbb60	adrp	x8, 1479 ; 0x682000
00000000000bbb64	add	x8, x8, #0x0
00000000000bbb68	str	x8, [x0]
00000000000bbb6c	ldr	x0, [x0, #0x18]
00000000000bbb70	cbz	x0, 0xbbb90
00000000000bbb74	ldr	x8, [x0, #0x190]
00000000000bbb78	cbz	x8, 0xbbb84
00000000000bbb7c	ldr	x8, [x8, #0xf8]
00000000000bbb80	cbnz	x8, 0xbbb90
00000000000bbb84	ldr	x8, [x0]
00000000000bbb88	ldr	x8, [x8, #0x8]
00000000000bbb8c	blr	x8
00000000000bbb90	mov	x0, x19
00000000000bbb94	ldp	x29, x30, [sp, #0x10]
00000000000bbb98	ldp	x20, x19, [sp], #0x20
00000000000bbb9c	b	__ZN11UndoCommandD2Ev
```

### `UndoDeleteTitle::~UndoDeleteTitle()`

- **符号原名**：`__ZN15UndoDeleteTitleD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000000bb488	stp	x29, x30, [sp, #-0x10]!
00000000000bb48c	mov	x29, sp
00000000000bb490	bl	__ZN15UndoDeleteTitleD2Ev
00000000000bb494	ldp	x29, x30, [sp], #0x10
00000000000bb498	b	0x5759a4 ; symbol stub for: __ZdlPv
```

