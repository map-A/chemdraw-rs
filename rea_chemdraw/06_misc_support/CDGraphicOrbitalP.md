# 类反汇编规范：`CDGraphicOrbitalP`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDGraphicOrbitalP::CalcSplines() const` | 132 | Complex |
| `CDGraphicOrbitalP::~CDGraphicOrbitalP()` | 1 | Trivial/Inline |
| `CDGraphicOrbitalP::~CDGraphicOrbitalP()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDGraphicOrbitalP::CalcSplines() const`

- **符号原名**：`__ZNK17CDGraphicOrbitalP11CalcSplinesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：132 行

```asm
00000000003ae974	sub	sp, sp, #0xb0
00000000003ae978	stp	d9, d8, [sp, #0x50]
00000000003ae97c	stp	x26, x25, [sp, #0x60]
00000000003ae980	stp	x24, x23, [sp, #0x70]
00000000003ae984	stp	x22, x21, [sp, #0x80]
00000000003ae988	stp	x20, x19, [sp, #0x90]
00000000003ae98c	stp	x29, x30, [sp, #0xa0]
00000000003ae990	add	x29, sp, #0xa0
00000000003ae994	mov	x19, x0
00000000003ae998	ldr	x8, [x0]
00000000003ae99c	ldr	x9, [x8, #0x448]
00000000003ae9a0	add	x8, sp, #0x38
00000000003ae9a4	blr	x9
00000000003ae9a8	ldr	d8, [sp, #0x40]
00000000003ae9ac	ldr	x8, [x19]
00000000003ae9b0	ldr	x9, [x8, #0x448]
00000000003ae9b4	add	x8, sp, #0x38
00000000003ae9b8	mov	x0, x19
00000000003ae9bc	blr	x9
00000000003ae9c0	ldr	d9, [sp, #0x38]
00000000003ae9c4	add	x20, x19, #0x170
00000000003ae9c8	ldp	x8, x9, [x19, #0x170]
00000000003ae9cc	sub	x9, x9, x8
00000000003ae9d0	cmp	x9, #0xf
00000000003ae9d4	b.hi	0x3aeaac
00000000003ae9d8	add	x21, x19, #0x180
00000000003ae9dc	mov	x23, #0x7ffffffffffffff8
00000000003ae9e0	mov	x24, #0x1fffffffffffffff
00000000003ae9e4	mov	w0, #0x1c0
00000000003ae9e8	bl	0x5759bc ; symbol stub for: __Znwm
00000000003ae9ec	mov	x22, x0
00000000003ae9f0	ldr	x1, [x19, #0x70]
00000000003ae9f4	bl	__ZN8CDSplineC1EPK4Page
00000000003ae9f8	ldp	x9, x8, [x19, #0x178]
00000000003ae9fc	cmp	x9, x8
00000000003aea00	b.hs	0x3aea10
00000000003aea04	str	x22, [x9], #0x8
00000000003aea08	str	x9, [x19, #0x178]
00000000003aea0c	b	0x3aea9c
00000000003aea10	ldr	x10, [x20]
00000000003aea14	sub	x9, x9, x10
00000000003aea18	asr	x25, x9, #3
00000000003aea1c	add	x9, x25, #0x1
00000000003aea20	lsr	x11, x9, #61
00000000003aea24	cbnz	x11, 0x3aeb68
00000000003aea28	sub	x8, x8, x10
00000000003aea2c	asr	x10, x8, #2
00000000003aea30	cmp	x10, x9
00000000003aea34	csel	x9, x10, x9, hi
00000000003aea38	cmp	x8, x23
00000000003aea3c	csel	x1, x9, x24, lo
00000000003aea40	cbz	x1, 0x3aea50
00000000003aea44	mov	x0, x21
00000000003aea48	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP8CDSplineEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000003aea4c	b	0x3aea54
00000000003aea50	mov	x0, #0x0
00000000003aea54	add	x10, x0, x25, lsl #3
00000000003aea58	mov	x9, x10
00000000003aea5c	str	x22, [x9], #0x8
00000000003aea60	ldp	x11, x8, [x19, #0x170]
00000000003aea64	cmp	x8, x11
00000000003aea68	b.eq	0x3aea80
00000000003aea6c	ldr	x12, [x8, #-0x8]!
00000000003aea70	str	x12, [x10, #-0x8]!
00000000003aea74	cmp	x8, x11
00000000003aea78	b.ne	0x3aea6c
00000000003aea7c	ldr	x8, [x20]
00000000003aea80	add	x11, x0, x1, lsl #3
00000000003aea84	stp	x10, x9, [x19, #0x170]
00000000003aea88	str	x11, [x19, #0x180]
00000000003aea8c	cbz	x8, 0x3aea9c
00000000003aea90	mov	x0, x8
00000000003aea94	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003aea98	ldr	x9, [x19, #0x178]
00000000003aea9c	ldr	x8, [x20]
00000000003aeaa0	sub	x9, x9, x8
00000000003aeaa4	cmp	x9, #0x10
00000000003aeaa8	b.lo	0x3ae9e4
00000000003aeaac	ldr	x21, [x8]
00000000003aeab0	ldr	x8, [x19]
00000000003aeab4	ldr	x9, [x8, #0x1f8]
00000000003aeab8	add	x8, sp, #0x20
00000000003aeabc	mov	x0, x19
00000000003aeac0	blr	x9
00000000003aeac4	add	x1, sp, #0x20
00000000003aeac8	mov	x0, x21
00000000003aeacc	fmov	d0, d9
00000000003aead0	fmov	d1, d8
00000000003aead4	mov	w2, #0x0
00000000003aead8	bl	__ZL11DrawOneLobeP8CDSplineN2cs15PointTemplate3DIdEEddb
00000000003aeadc	ldr	w8, [x19, #0x1a4]
00000000003aeae0	cmp	w8, #0x203
00000000003aeae4	b.eq	0x3aeb04
00000000003aeae8	cmp	w8, #0x3
00000000003aeaec	b.ne	0x3aeb14
00000000003aeaf0	ldr	x8, [x20]
00000000003aeaf4	ldr	x0, [x8]
00000000003aeaf8	mov	w1, #0x1
00000000003aeafc	bl	__ZN8CDSpline9SetShadedEb
00000000003aeb00	b	0x3aeb14
00000000003aeb04	ldr	x8, [x20]
00000000003aeb08	ldr	x0, [x8]
00000000003aeb0c	mov	w1, #0x1
00000000003aeb10	bl	__ZN8CDSpline9SetFilledEb
00000000003aeb14	ldr	x8, [x19, #0x170]
00000000003aeb18	ldr	x20, [x8, #0x8]
00000000003aeb1c	ldr	x8, [x19]
00000000003aeb20	ldr	x9, [x8, #0x1f8]
00000000003aeb24	add	x8, sp, #0x8
00000000003aeb28	mov	x0, x19
00000000003aeb2c	blr	x9
00000000003aeb30	fneg	d0, d9
00000000003aeb34	fneg	d1, d8
00000000003aeb38	add	x1, sp, #0x8
00000000003aeb3c	mov	x0, x20
00000000003aeb40	mov	w2, #0x0
00000000003aeb44	bl	__ZL11DrawOneLobeP8CDSplineN2cs15PointTemplate3DIdEEddb
00000000003aeb48	ldp	x29, x30, [sp, #0xa0]
00000000003aeb4c	ldp	x20, x19, [sp, #0x90]
00000000003aeb50	ldp	x22, x21, [sp, #0x80]
00000000003aeb54	ldp	x24, x23, [sp, #0x70]
00000000003aeb58	ldp	x26, x25, [sp, #0x60]
00000000003aeb5c	ldp	d9, d8, [sp, #0x50]
00000000003aeb60	add	sp, sp, #0xb0
00000000003aeb64	ret
00000000003aeb68	mov	x0, x20
00000000003aeb6c	bl	__ZNKSt3__16vectorIP8CDSplineNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
00000000003aeb70	mov	x19, x0
00000000003aeb74	mov	x0, x22
00000000003aeb78	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003aeb7c	mov	x0, x19
00000000003aeb80	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGraphicOrbitalP::~CDGraphicOrbitalP()`

- **符号原名**：`__ZN17CDGraphicOrbitalPD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000003af428	stp	x29, x30, [sp, #-0x10]!
00000000003af42c	mov	x29, sp
00000000003af430	bl	__ZN9CDGraphicD2Ev
00000000003af434	ldp	x29, x30, [sp], #0x10
00000000003af438	b	0x5759a4 ; symbol stub for: __ZdlPv
```

