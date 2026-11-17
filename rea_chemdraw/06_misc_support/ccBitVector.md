# 类反汇编规范：`ccBitVector`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccBitVector::GetBits(unsigned int, unsigned int, unsigned int&)` | 40 | Complex |
| `ccBitVector::SetBits(unsigned int, unsigned int, unsigned int)` | 63 | Complex |
| `ccBitVector::__grow(unsigned int)` | 15 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccBitVector::SetBits(unsigned int, unsigned int, unsigned int)`

- **符号原名**：`__ZN11ccBitVector7SetBitsEjjj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：63 行

```asm
00000000006f6324	stp	x26, x25, [sp, #-0x50]!
00000000006f6328	stp	x24, x23, [sp, #0x10]
00000000006f632c	stp	x22, x21, [sp, #0x20]
00000000006f6330	stp	x20, x19, [sp, #0x30]
00000000006f6334	stp	x29, x30, [sp, #0x40]
00000000006f6338	add	x29, sp, #0x40
00000000006f633c	mov	x20, x3
00000000006f6340	mov	x21, x2
00000000006f6344	mov	x23, x1
00000000006f6348	mov	x19, x0
00000000006f634c	add	w24, w2, w1
00000000006f6350	sub	w25, w24, #0x1
00000000006f6354	lsr	w26, w1, #5
00000000006f6358	lsr	w22, w25, #5
00000000006f635c	mov	x1, x22
00000000006f6360	bl	__ZN11ccBitVector6__growEj
00000000006f6364	and	w8, w23, #0x1f
00000000006f6368	cmp	w22, w23, lsr #5
00000000006f636c	b.ls	0x6f63cc
00000000006f6370	ldr	x9, [x19]
00000000006f6374	ldr	w10, [x9, w26, uxtw #2]
00000000006f6378	adrp	x11, 628 ; 0x96a000
00000000006f637c	add	x11, x11, #0x5b0
00000000006f6380	mov	w12, #0x20
00000000006f6384	sub	w12, w12, w8
00000000006f6388	sub	w13, w21, w12
00000000006f638c	ldr	w12, [x11, w12, uxtw #2]
00000000006f6390	lsl	w14, w12, w8
00000000006f6394	bic	w10, w10, w14
00000000006f6398	and	w12, w12, w20
00000000006f639c	lsl	w12, w12, w8
00000000006f63a0	orr	w10, w10, w12
00000000006f63a4	str	w10, [x9, w26, uxtw #2]
00000000006f63a8	ldr	w10, [x9, w22, uxtw #2]
00000000006f63ac	ldr	w11, [x11, w13, uxtw #2]
00000000006f63b0	bic	w10, w10, w11
00000000006f63b4	neg	w8, w8
00000000006f63b8	lsr	w8, w20, w8
00000000006f63bc	and	w8, w11, w8
00000000006f63c0	orr	w8, w10, w8
00000000006f63c4	str	w8, [x9, w22, uxtw #2]
00000000006f63c8	b	0x6f63f8
00000000006f63cc	ldr	x9, [x19]
00000000006f63d0	ldr	w10, [x9, w26, uxtw #2]
00000000006f63d4	adrp	x11, 628 ; 0x96a000
00000000006f63d8	add	x11, x11, #0x5b0
00000000006f63dc	ldr	w11, [x11, w21, uxtw #2]
00000000006f63e0	lsl	w12, w11, w8
00000000006f63e4	bic	w10, w10, w12
00000000006f63e8	and	w11, w11, w20
00000000006f63ec	lsl	w8, w11, w8
00000000006f63f0	orr	w8, w10, w8
00000000006f63f4	str	w8, [x9, w26, uxtw #2]
00000000006f63f8	ldr	w8, [x19, #0x18]
00000000006f63fc	cmp	w25, w8
00000000006f6400	b.ls	0x6f6408
00000000006f6404	str	w24, [x19, #0x18]
00000000006f6408	ldp	x29, x30, [sp, #0x40]
00000000006f640c	ldp	x20, x19, [sp, #0x30]
00000000006f6410	ldp	x22, x21, [sp, #0x20]
00000000006f6414	ldp	x24, x23, [sp, #0x10]
00000000006f6418	ldp	x26, x25, [sp], #0x50
00000000006f641c	ret
```

### `ccBitVector::GetBits(unsigned int, unsigned int, unsigned int&)`

- **符号原名**：`__ZN11ccBitVector7GetBitsEjjRj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：40 行

```asm
00000000006f6284	add	w8, w1, w2
00000000006f6288	sub	w8, w8, #0x1
00000000006f628c	str	wzr, [x3]
00000000006f6290	ldr	w9, [x0, #0x18]
00000000006f6294	cmp	w8, w9
00000000006f6298	b.hs	0x6f6318
00000000006f629c	lsr	w12, w1, #5
00000000006f62a0	lsr	w11, w8, #5
00000000006f62a4	and	w10, w1, #0x1f
00000000006f62a8	cmp	w11, w1, lsr #5
00000000006f62ac	b.ls	0x6f62f8
00000000006f62b0	ldr	x13, [x0]
00000000006f62b4	ldr	w12, [x13, w12, uxtw #2]
00000000006f62b8	mov	w14, #0x20
00000000006f62bc	lsr	w12, w12, w10
00000000006f62c0	adrp	x15, 628 ; 0x96a000
00000000006f62c4	add	x15, x15, #0x5b0
00000000006f62c8	sub	w14, w14, w10
00000000006f62cc	sub	w16, w2, w14
00000000006f62d0	ldr	w14, [x15, w14, uxtw #2]
00000000006f62d4	and	w12, w12, w14
00000000006f62d8	str	w12, [x3]
00000000006f62dc	ldr	w11, [x13, w11, uxtw #2]
00000000006f62e0	ldr	w13, [x15, w16, uxtw #2]
00000000006f62e4	and	w11, w13, w11
00000000006f62e8	neg	w10, w10
00000000006f62ec	lsl	w10, w11, w10
00000000006f62f0	orr	w10, w10, w12
00000000006f62f4	b	0x6f6314
00000000006f62f8	ldr	x11, [x0]
00000000006f62fc	ldr	w11, [x11, w12, uxtw #2]
00000000006f6300	lsr	w10, w11, w10
00000000006f6304	adrp	x11, 628 ; 0x96a000
00000000006f6308	add	x11, x11, #0x5b0
00000000006f630c	ldr	w11, [x11, w2, uxtw #2]
00000000006f6310	and	w10, w10, w11
00000000006f6314	str	w10, [x3]
00000000006f6318	cmp	w8, w9
00000000006f631c	cset	w0, lo
00000000006f6320	ret
```

### `ccBitVector::__grow(unsigned int)`

- **符号原名**：`__ZN11ccBitVector6__growEj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
00000000006f6420	sub	sp, sp, #0x20
00000000006f6424	stp	x29, x30, [sp, #0x10]
00000000006f6428	add	x29, sp, #0x10
00000000006f642c	mov	w8, w1
00000000006f6430	ldp	x10, x9, [x0]
00000000006f6434	sub	x9, x9, x10
00000000006f6438	cmp	x8, x9, asr #2
00000000006f643c	b.lo	0x6f6450
00000000006f6440	add	w1, w1, #0x1
00000000006f6444	stur	wzr, [x29, #-0x4]
00000000006f6448	sub	x2, x29, #0x4
00000000006f644c	bl	__ZNSt3__16vectorIjNS_9allocatorIjEEE6resizeEmRKj
00000000006f6450	ldp	x29, x30, [sp, #0x10]
00000000006f6454	add	sp, sp, #0x20
00000000006f6458	ret
```

