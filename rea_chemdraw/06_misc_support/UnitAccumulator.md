# 类反汇编规范：`UnitAccumulator`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UnitAccumulator::AddUnit(csFlexSet::FlexUnit const&)` | 40 | Complex |
| `UnitAccumulator::AddSinglet(int, csFlexSet::FlexUnit const*)` | 32 | Medium |
| `UnitAccumulator::SwapOut(csFlexSet&)` | 24 | Medium |
| `UnitAccumulator::UnitAccumulator(int)` | 33 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UnitAccumulator::AddUnit(csFlexSet::FlexUnit const&)`

- **符号原名**：`__ZN15UnitAccumulator7AddUnitERKN9csFlexSet8FlexUnitE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：40 行

```asm
000000000008b284	stp	x20, x19, [sp, #-0x20]!
000000000008b288	stp	x29, x30, [sp, #0x10]
000000000008b28c	add	x29, sp, #0x10
000000000008b290	mov	x19, x1
000000000008b294	mov	x20, x0
000000000008b298	ldr	x8, [x0, #0x8]
000000000008b29c	ldr	x9, [x8]
000000000008b2a0	ubfx	x1, x9, #32, #27
000000000008b2a4	ldr	w10, [x0, #0x18]
000000000008b2a8	cmp	w1, w10
000000000008b2ac	b.ge	0x8b2bc
000000000008b2b0	lsr	x10, x9, #32
000000000008b2b4	ldr	x0, [x20, #0x10]
000000000008b2b8	b	0x8b2f8
000000000008b2bc	mov	x0, x20
000000000008b2c0	mov	w2, #0x0
000000000008b2c4	bl	__ZN9csFlexSet16IncreaseCapacityEib
000000000008b2c8	sub	x8, x0, #0x8
000000000008b2cc	stp	x8, x0, [x20, #0x8]
000000000008b2d0	ldur	x9, [x0, #-0x8]
000000000008b2d4	lsr	x10, x9, #59
000000000008b2d8	ubfx	x9, x9, #32, #27
000000000008b2dc	mov	w11, #-0x1
000000000008b2e0	lsl	w11, w11, w10
000000000008b2e4	cmp	w10, #0x1d
000000000008b2e8	csinv	w9, w9, w11, hi
000000000008b2ec	str	w9, [x20, #0x18]
000000000008b2f0	ldur	x9, [x0, #-0x8]
000000000008b2f4	lsr	x10, x9, #32
000000000008b2f8	and	x10, x10, #0x7ffffff
000000000008b2fc	mov	x11, #0x100000000
000000000008b300	add	x11, x9, x11
000000000008b304	lsr	x11, x11, #32
000000000008b308	bfi	x9, x11, #32, #27
000000000008b30c	str	x9, [x8]
000000000008b310	ldr	x8, [x19]
000000000008b314	str	x8, [x0, x10, lsl #3]
000000000008b318	ldp	x29, x30, [sp, #0x10]
000000000008b31c	ldp	x20, x19, [sp], #0x20
000000000008b320	ret
```

### `UnitAccumulator::UnitAccumulator(int)`

- **符号原名**：`__ZN15UnitAccumulatorC2Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：33 行

```asm
0000000000090c98	stp	x20, x19, [sp, #-0x20]!
0000000000090c9c	stp	x29, x30, [sp, #0x10]
0000000000090ca0	add	x29, sp, #0x10
0000000000090ca4	mov	x19, x0
0000000000090ca8	str	xzr, [x0]
0000000000090cac	mov	w2, #0x0
0000000000090cb0	bl	__ZN9csFlexSet8AllocateEib
0000000000090cb4	sub	x8, x0, #0x8
0000000000090cb8	stp	x8, x0, [x19, #0x8]
0000000000090cbc	ldur	x8, [x0, #-0x8]
0000000000090cc0	and	x8, x8, #0xf8000000ffffffff
0000000000090cc4	stur	x8, [x0, #-0x8]
0000000000090cc8	ldr	x8, [x19, #0x8]
0000000000090ccc	ldr	x8, [x8]
0000000000090cd0	lsr	x9, x8, #59
0000000000090cd4	ubfx	x8, x8, #32, #27
0000000000090cd8	mov	w10, #-0x1
0000000000090cdc	lsl	w10, w10, w9
0000000000090ce0	cmp	w9, #0x1d
0000000000090ce4	csinv	w8, w8, w10, hi
0000000000090ce8	str	w8, [x19, #0x18]
0000000000090cec	mov	w8, #0x1
0000000000090cf0	str	x8, [x19, #0x20]
0000000000090cf4	mov	x0, x19
0000000000090cf8	ldp	x29, x30, [sp, #0x10]
0000000000090cfc	ldp	x20, x19, [sp], #0x20
0000000000090d00	ret
0000000000090d04	mov	x20, x0
0000000000090d08	mov	x0, x19
0000000000090d0c	bl	__ZN9csFlexSet10DeallocateEv
0000000000090d10	mov	x0, x20
0000000000090d14	bl	0x888b00 ; symbol stub for: __Unwind_Resume
0000000000090d18	bl	___clang_call_terminate
```

### `UnitAccumulator::AddSinglet(int, csFlexSet::FlexUnit const*)`

- **符号原名**：`__ZN15UnitAccumulator10AddSingletEiPKN9csFlexSet8FlexUnitE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
000000000008b4f0	sub	sp, sp, #0x40
000000000008b4f4	stp	x22, x21, [sp, #0x10]
000000000008b4f8	stp	x20, x19, [sp, #0x20]
000000000008b4fc	stp	x29, x30, [sp, #0x30]
000000000008b500	add	x29, sp, #0x30
000000000008b504	mov	x19, x2
000000000008b508	mov	x21, x1
000000000008b50c	mov	x20, x0
000000000008b510	ldr	x8, [x0, #0x8]
000000000008b514	ldr	w8, [x8, #0x4]
000000000008b518	ands	w8, w8, #0x7ffffff
000000000008b51c	b.eq	0x8b53c
000000000008b520	ldr	x9, [x20, #0x10]
000000000008b524	sub	w8, w8, #0x1
000000000008b528	add	x0, x9, w8, uxtw #3
000000000008b52c	add	x2, sp, #0xf
000000000008b530	mov	x1, x21
000000000008b534	bl	__ZN9csFlexSet8FlexUnit12TryToIncludeEiRb
000000000008b538	tbnz	w0, #0x0, 0x8b55c
000000000008b53c	cbnz	x19, 0x8b550
000000000008b540	mov	x19, x20
000000000008b544	ldr	w8, [x19, #0x20]!
000000000008b548	bfi	w8, w21, #1, #31
000000000008b54c	str	w8, [x19]
000000000008b550	mov	x0, x20
000000000008b554	mov	x1, x19
000000000008b558	bl	__ZN15UnitAccumulator7AddUnitERKN9csFlexSet8FlexUnitE
000000000008b55c	ldp	x29, x30, [sp, #0x30]
000000000008b560	ldp	x20, x19, [sp, #0x20]
000000000008b564	ldp	x22, x21, [sp, #0x10]
000000000008b568	add	sp, sp, #0x40
000000000008b56c	ret
```

### `UnitAccumulator::SwapOut(csFlexSet&)`

- **符号原名**：`__ZN15UnitAccumulator7SwapOutER9csFlexSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
000000000008b5a0	stp	x20, x19, [sp, #-0x20]!
000000000008b5a4	stp	x29, x30, [sp, #0x10]
000000000008b5a8	add	x29, sp, #0x10
000000000008b5ac	mov	x19, x1
000000000008b5b0	mov	x20, x0
000000000008b5b4	mov	x0, x1
000000000008b5b8	bl	__ZN9csFlexSet10DeallocateEv
000000000008b5bc	ldr	x8, [x20, #0x8]
000000000008b5c0	ldr	w8, [x8, #0x4]
000000000008b5c4	ands	w8, w8, #0x7ffffff
000000000008b5c8	b.eq	0x8b5f4
000000000008b5cc	cmp	w8, #0x1
000000000008b5d0	b.ne	0x8b5e4
000000000008b5d4	ldr	x8, [x20, #0x10]
000000000008b5d8	ldr	x8, [x8]
000000000008b5dc	str	x8, [x19]
000000000008b5e0	b	0x8b5f4
000000000008b5e4	ldr	x8, [x19]
000000000008b5e8	ldr	x9, [x20]
000000000008b5ec	str	x9, [x19]
000000000008b5f0	str	x8, [x20]
000000000008b5f4	ldp	x29, x30, [sp, #0x10]
000000000008b5f8	ldp	x20, x19, [sp], #0x20
000000000008b5fc	ret
```

