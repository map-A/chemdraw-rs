# 类反汇编规范：`SDGMacrocycle`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SDGMacrocycle::SDGMacrocycle(int, double*, double, bool, cs::CW_Sense)` | 171 | Complex |
| `SDGMacrocycle::SDGMacrocycle(int, double*, double, bool, cs::CW_Sense)` | 1 | Trivial/Inline |
| `SDGMacrocycle::SDGMacrocycle(std::__1::vector<double, std::__1::allocator<double>>, bool)` | 48 | Complex |
| `SDGMacrocycle::SDGMacrocycle(std::__1::vector<double, std::__1::allocator<double>>, bool)` | 1 | Trivial/Inline |
| `SDGMacrocycle::IsReentrantPosition(int) const` | 20 | Medium |
| `SDGMacrocycle::~SDGMacrocycle()` | 16 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SDGMacrocycle::SDGMacrocycle(int, double*, double, bool, cs::CW_Sense)`

- **符号原名**：`__ZN13SDGMacrocycleC2EiPddbN2cs8CW_SenseE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：171 行

```asm
00000000001e849c	sub	sp, sp, #0x90
00000000001e84a0	stp	d11, d10, [sp, #0x10]
00000000001e84a4	stp	d9, d8, [sp, #0x20]
00000000001e84a8	stp	x28, x27, [sp, #0x30]
00000000001e84ac	stp	x26, x25, [sp, #0x40]
00000000001e84b0	stp	x24, x23, [sp, #0x50]
00000000001e84b4	stp	x22, x21, [sp, #0x60]
00000000001e84b8	stp	x20, x19, [sp, #0x70]
00000000001e84bc	stp	x29, x30, [sp, #0x80]
00000000001e84c0	add	x29, sp, #0x80
00000000001e84c4	mov	x22, x4
00000000001e84c8	mov	x21, x3
00000000001e84cc	fmov	d8, d0
00000000001e84d0	mov	x23, x2
00000000001e84d4	mov	x25, x1
00000000001e84d8	mov	x19, x0
00000000001e84dc	movi.2d	v0, #0000000000000000
00000000001e84e0	mov	x24, x0
00000000001e84e4	str	q0, [x24, #0x10]!
00000000001e84e8	add	x20, x0, #0x18
00000000001e84ec	str	q0, [x0, #0x20]
00000000001e84f0	str	q0, [x0]
00000000001e84f4	mov	x0, x24
00000000001e84f8	mov	w1, #0x1
00000000001e84fc	str	x20, [sp]
00000000001e8500	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIdEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000001e8504	mov	x8, x0
00000000001e8508	ldp	x0, x11, [x19]
00000000001e850c	add	x9, x8, x1, lsl #3
00000000001e8510	mov	x10, x8
00000000001e8514	str	d8, [x10], #0x8
00000000001e8518	cmp	x11, x0
00000000001e851c	b.eq	0x1e852c
00000000001e8520	ldr	d0, [x11, #-0x8]!
00000000001e8524	str	d0, [x8, #-0x8]!
00000000001e8528	b	0x1e8518
00000000001e852c	stp	x8, x10, [x19]
00000000001e8530	str	x9, [x19, #0x10]
00000000001e8534	cbz	x0, 0x1e853c
00000000001e8538	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001e853c	cmp	w25, #0x2
00000000001e8540	b.lt	0x1e869c
00000000001e8544	mov	w26, #0x1
00000000001e8548	adrp	x8, 1904 ; 0x958000
00000000001e854c	ldr	d8, [x8, #0x3d0]
00000000001e8550	adrp	x8, 1909 ; 0x95d000
00000000001e8554	ldr	d9, [x8, #0x328]
00000000001e8558	mov	x27, #0x7ffffffffffffff8
00000000001e855c	mov	x28, #0x1fffffffffffffff
00000000001e8560	mov	w25, w25
00000000001e8564	ldp	x9, x8, [x19, #0x8]
00000000001e8568	ldur	d0, [x9, #-0x8]
00000000001e856c	ldr	d1, [x23, x26, lsl #3]
00000000001e8570	fmul	d1, d1, d8
00000000001e8574	fdiv	d1, d1, d9
00000000001e8578	cmp	w22, #0x1
00000000001e857c	b.ne	0x1e85d4
00000000001e8580	fsub	d10, d0, d1
00000000001e8584	cmp	x9, x8
00000000001e8588	b.lo	0x1e85e0
00000000001e858c	ldr	x0, [x19]
00000000001e8590	sub	x10, x9, x0
00000000001e8594	asr	x20, x10, #3
00000000001e8598	add	x10, x20, #0x1
00000000001e859c	lsr	x11, x10, #61
00000000001e85a0	cbnz	x11, 0x1e86f8
00000000001e85a4	sub	x8, x8, x0
00000000001e85a8	asr	x11, x8, #2
00000000001e85ac	cmp	x11, x10
00000000001e85b0	csel	x10, x11, x10, hi
00000000001e85b4	cmp	x8, x27
00000000001e85b8	csel	x1, x10, x28, lo
00000000001e85bc	cbz	x1, 0x1e8634
00000000001e85c0	mov	x0, x24
00000000001e85c4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIdEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000001e85c8	mov	x8, x0
00000000001e85cc	ldp	x0, x9, [x19]
00000000001e85d0	b	0x1e8638
00000000001e85d4	fadd	d10, d0, d1
00000000001e85d8	cmp	x9, x8
00000000001e85dc	b.hs	0x1e85ec
00000000001e85e0	str	d10, [x9], #0x8
00000000001e85e4	str	x9, [x19, #0x8]
00000000001e85e8	b	0x1e8690
00000000001e85ec	ldr	x0, [x19]
00000000001e85f0	sub	x10, x9, x0
00000000001e85f4	asr	x20, x10, #3
00000000001e85f8	add	x10, x20, #0x1
00000000001e85fc	lsr	x11, x10, #61
00000000001e8600	cbnz	x11, 0x1e86ec
00000000001e8604	sub	x8, x8, x0
00000000001e8608	asr	x11, x8, #2
00000000001e860c	cmp	x11, x10
00000000001e8610	csel	x10, x11, x10, hi
00000000001e8614	cmp	x8, x27
00000000001e8618	csel	x1, x10, x28, lo
00000000001e861c	cbz	x1, 0x1e8658
00000000001e8620	mov	x0, x24
00000000001e8624	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIdEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000001e8628	mov	x8, x0
00000000001e862c	ldp	x0, x9, [x19]
00000000001e8630	b	0x1e865c
00000000001e8634	mov	x8, #0x0
00000000001e8638	add	x10, x8, x20, lsl #3
00000000001e863c	mov	x11, x10
00000000001e8640	str	d10, [x11], #0x8
00000000001e8644	cmp	x9, x0
00000000001e8648	b.eq	0x1e867c
00000000001e864c	ldr	d0, [x9, #-0x8]!
00000000001e8650	str	d0, [x10, #-0x8]!
00000000001e8654	b	0x1e8644
00000000001e8658	mov	x8, #0x0
00000000001e865c	add	x10, x8, x20, lsl #3
00000000001e8660	mov	x11, x10
00000000001e8664	str	d10, [x11], #0x8
00000000001e8668	cmp	x9, x0
00000000001e866c	b.eq	0x1e867c
00000000001e8670	ldr	d0, [x9, #-0x8]!
00000000001e8674	str	d0, [x10, #-0x8]!
00000000001e8678	b	0x1e8668
00000000001e867c	add	x8, x8, x1, lsl #3
00000000001e8680	stp	x10, x11, [x19]
00000000001e8684	str	x8, [x19, #0x10]
00000000001e8688	cbz	x0, 0x1e8690
00000000001e868c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001e8690	add	x26, x26, #0x1
00000000001e8694	cmp	x26, x25
00000000001e8698	b.ne	0x1e8564
00000000001e869c	ldp	x9, x8, [x19]
00000000001e86a0	sub	x8, x8, x9
00000000001e86a4	asr	x1, x8, #3
00000000001e86a8	mov	x8, #0x3ff0000000000000
00000000001e86ac	str	x8, [sp, #0x8]
00000000001e86b0	add	x2, sp, #0x8
00000000001e86b4	ldr	x0, [sp]
00000000001e86b8	bl	__ZNSt3__16vectorIdNS_9allocatorIdEEE6resizeEmRKd
00000000001e86bc	strb	w21, [x19, #0x30]
00000000001e86c0	mov	x0, x19
00000000001e86c4	ldp	x29, x30, [sp, #0x80]
00000000001e86c8	ldp	x20, x19, [sp, #0x70]
00000000001e86cc	ldp	x22, x21, [sp, #0x60]
00000000001e86d0	ldp	x24, x23, [sp, #0x50]
00000000001e86d4	ldp	x26, x25, [sp, #0x40]
00000000001e86d8	ldp	x28, x27, [sp, #0x30]
00000000001e86dc	ldp	d9, d8, [sp, #0x20]
00000000001e86e0	ldp	d11, d10, [sp, #0x10]
00000000001e86e4	add	sp, sp, #0x90
00000000001e86e8	ret
00000000001e86ec	mov	x0, x19
00000000001e86f0	bl	__ZNKSt3__16vectorIdNS_9allocatorIdEEE20__throw_length_errorB8ue170006Ev
00000000001e86f4	b	0x1e8700
00000000001e86f8	mov	x0, x19
00000000001e86fc	bl	__ZNKSt3__16vectorIdNS_9allocatorIdEEE20__throw_length_errorB8ue170006Ev
00000000001e8700	brk	#0x1
00000000001e8704	b	0x1e8718
00000000001e8708	b	0x1e8718
00000000001e870c	b	0x1e8718
00000000001e8710	b	0x1e8718
00000000001e8714	b	0x1e8718
00000000001e8718	mov	x21, x0
00000000001e871c	ldr	x8, [sp]
00000000001e8720	ldr	x0, [x8]
00000000001e8724	cbz	x0, 0x1e8730
00000000001e8728	str	x0, [x19, #0x20]
00000000001e872c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001e8730	ldr	x0, [x19]
00000000001e8734	cbz	x0, 0x1e8740
00000000001e8738	str	x0, [x19, #0x8]
00000000001e873c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001e8740	mov	x0, x21
00000000001e8744	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SDGMacrocycle::SDGMacrocycle(std::__1::vector<double, std::__1::allocator<double>>, bool)`

- **符号原名**：`__ZN13SDGMacrocycleC2ENSt3__16vectorIdNS0_9allocatorIdEEEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：48 行

```asm
00000000001e8864	sub	sp, sp, #0x40
00000000001e8868	stp	x22, x21, [sp, #0x10]
00000000001e886c	stp	x20, x19, [sp, #0x20]
00000000001e8870	stp	x29, x30, [sp, #0x30]
00000000001e8874	add	x29, sp, #0x30
00000000001e8878	mov	x21, x2
00000000001e887c	mov	x19, x0
00000000001e8880	movi.2d	v0, #0000000000000000
00000000001e8884	stp	q0, q0, [x0, #0x10]
00000000001e8888	add	x20, x0, #0x18
00000000001e888c	str	q0, [x0]
00000000001e8890	cmp	x0, x1
00000000001e8894	b.eq	0x1e88c0
00000000001e8898	ldp	x8, x2, [x1]
00000000001e889c	sub	x9, x2, x8
00000000001e88a0	asr	x3, x9, #3
00000000001e88a4	mov	x0, x19
00000000001e88a8	mov	x1, x8
00000000001e88ac	bl	__ZNSt3__16vectorIdNS_9allocatorIdEEE18__assign_with_sizeB8ue170006IPdS5_EEvT_T0_l
00000000001e88b0	ldp	x9, x8, [x19]
00000000001e88b4	sub	x8, x8, x9
00000000001e88b8	asr	x1, x8, #3
00000000001e88bc	b	0x1e88c4
00000000001e88c0	mov	x1, #0x0
00000000001e88c4	mov	x8, #0x3ff0000000000000
00000000001e88c8	str	x8, [sp, #0x8]
00000000001e88cc	add	x2, sp, #0x8
00000000001e88d0	mov	x0, x20
00000000001e88d4	bl	__ZNSt3__16vectorIdNS_9allocatorIdEEE6resizeEmRKd
00000000001e88d8	strb	w21, [x19, #0x30]
00000000001e88dc	mov	x0, x19
00000000001e88e0	ldp	x29, x30, [sp, #0x30]
00000000001e88e4	ldp	x20, x19, [sp, #0x20]
00000000001e88e8	ldp	x22, x21, [sp, #0x10]
00000000001e88ec	add	sp, sp, #0x40
00000000001e88f0	ret
00000000001e88f4	b	0x1e88f8
00000000001e88f8	mov	x21, x0
00000000001e88fc	ldr	x0, [x20]
00000000001e8900	cbz	x0, 0x1e890c
00000000001e8904	str	x0, [x19, #0x20]
00000000001e8908	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001e890c	ldr	x0, [x19]
00000000001e8910	cbz	x0, 0x1e891c
00000000001e8914	str	x0, [x19, #0x8]
00000000001e8918	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001e891c	mov	x0, x21
00000000001e8920	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SDGMacrocycle::IsReentrantPosition(int) const`

- **符号原名**：`__ZNK13SDGMacrocycle19IsReentrantPositionEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
00000000001e8928	stp	x29, x30, [sp, #-0x10]!
00000000001e892c	mov	x29, sp
00000000001e8930	ldp	x9, x8, [x0]
00000000001e8934	sub	x8, x8, x9
00000000001e8938	asr	x8, x8, #3
00000000001e893c	add	x10, x8, w1, sxtw
00000000001e8940	udiv	x11, x10, x8
00000000001e8944	msub	x10, x11, x8, x10
00000000001e8948	ldr	d0, [x9, x10, lsl #3]
00000000001e894c	sub	w10, w1, #0x1
00000000001e8950	add	x10, x8, w10, sxtw
00000000001e8954	udiv	x11, x10, x8
00000000001e8958	msub	x8, x11, x8, x10
00000000001e895c	ldr	d1, [x9, x8, lsl #3]
00000000001e8960	fsub	d0, d0, d1
00000000001e8964	bl	0x889934 ; symbol stub for: _sin
00000000001e8968	fcmp	d0, #0.0
00000000001e896c	cset	w0, mi
00000000001e8970	ldp	x29, x30, [sp], #0x10
00000000001e8974	ret
```

### `SDGMacrocycle::~SDGMacrocycle()`

- **符号原名**：`__ZN13SDGMacrocycleD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000001f22a4	stp	x20, x19, [sp, #-0x20]!
00000000001f22a8	stp	x29, x30, [sp, #0x10]
00000000001f22ac	add	x29, sp, #0x10
00000000001f22b0	mov	x19, x0
00000000001f22b4	ldr	x0, [x0, #0x18]
00000000001f22b8	cbz	x0, 0x1f22c4
00000000001f22bc	str	x0, [x19, #0x20]
00000000001f22c0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001f22c4	ldr	x0, [x19]
00000000001f22c8	cbz	x0, 0x1f22d4
00000000001f22cc	str	x0, [x19, #0x8]
00000000001f22d0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001f22d4	mov	x0, x19
00000000001f22d8	ldp	x29, x30, [sp, #0x10]
00000000001f22dc	ldp	x20, x19, [sp], #0x20
00000000001f22e0	ret
```

