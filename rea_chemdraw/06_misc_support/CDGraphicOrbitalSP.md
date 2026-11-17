# 类反汇编规范：`CDGraphicOrbitalSP`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDGraphicOrbitalSP::CalcSplines() const` | 150 | Complex |
| `CDGraphicOrbitalSP::~CDGraphicOrbitalSP()` | 1 | Trivial/Inline |
| `CDGraphicOrbitalSP::~CDGraphicOrbitalSP()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDGraphicOrbitalSP::CalcSplines() const`

- **符号原名**：`__ZNK18CDGraphicOrbitalSP11CalcSplinesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：150 行

```asm
00000000003aeb84	sub	sp, sp, #0xb0
00000000003aeb88	stp	d9, d8, [sp, #0x50]
00000000003aeb8c	stp	x26, x25, [sp, #0x60]
00000000003aeb90	stp	x24, x23, [sp, #0x70]
00000000003aeb94	stp	x22, x21, [sp, #0x80]
00000000003aeb98	stp	x20, x19, [sp, #0x90]
00000000003aeb9c	stp	x29, x30, [sp, #0xa0]
00000000003aeba0	add	x29, sp, #0xa0
00000000003aeba4	mov	x19, x0
00000000003aeba8	ldr	x8, [x0]
00000000003aebac	ldr	x9, [x8, #0x448]
00000000003aebb0	add	x8, sp, #0x38
00000000003aebb4	blr	x9
00000000003aebb8	ldr	d8, [sp, #0x40]
00000000003aebbc	ldr	x8, [x19]
00000000003aebc0	ldr	x9, [x8, #0x448]
00000000003aebc4	add	x8, sp, #0x38
00000000003aebc8	mov	x0, x19
00000000003aebcc	blr	x9
00000000003aebd0	ldr	d9, [sp, #0x38]
00000000003aebd4	add	x20, x19, #0x170
00000000003aebd8	ldp	x8, x9, [x19, #0x170]
00000000003aebdc	sub	x9, x9, x8
00000000003aebe0	cmp	x9, #0xf
00000000003aebe4	b.hi	0x3aecbc
00000000003aebe8	add	x21, x19, #0x180
00000000003aebec	mov	x23, #0x7ffffffffffffff8
00000000003aebf0	mov	x24, #0x1fffffffffffffff
00000000003aebf4	mov	w0, #0x1c0
00000000003aebf8	bl	0x5759bc ; symbol stub for: __Znwm
00000000003aebfc	mov	x22, x0
00000000003aec00	ldr	x1, [x19, #0x70]
00000000003aec04	bl	__ZN8CDSplineC1EPK4Page
00000000003aec08	ldp	x9, x8, [x19, #0x178]
00000000003aec0c	cmp	x9, x8
00000000003aec10	b.hs	0x3aec20
00000000003aec14	str	x22, [x9], #0x8
00000000003aec18	str	x9, [x19, #0x178]
00000000003aec1c	b	0x3aecac
00000000003aec20	ldr	x10, [x20]
00000000003aec24	sub	x9, x9, x10
00000000003aec28	asr	x25, x9, #3
00000000003aec2c	add	x9, x25, #0x1
00000000003aec30	lsr	x11, x9, #61
00000000003aec34	cbnz	x11, 0x3aedc0
00000000003aec38	sub	x8, x8, x10
00000000003aec3c	asr	x10, x8, #2
00000000003aec40	cmp	x10, x9
00000000003aec44	csel	x9, x10, x9, hi
00000000003aec48	cmp	x8, x23
00000000003aec4c	csel	x1, x9, x24, lo
00000000003aec50	cbz	x1, 0x3aec60
00000000003aec54	mov	x0, x21
00000000003aec58	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP8CDSplineEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000003aec5c	b	0x3aec64
00000000003aec60	mov	x0, #0x0
00000000003aec64	add	x10, x0, x25, lsl #3
00000000003aec68	mov	x9, x10
00000000003aec6c	str	x22, [x9], #0x8
00000000003aec70	ldp	x11, x8, [x19, #0x170]
00000000003aec74	cmp	x8, x11
00000000003aec78	b.eq	0x3aec90
00000000003aec7c	ldr	x12, [x8, #-0x8]!
00000000003aec80	str	x12, [x10, #-0x8]!
00000000003aec84	cmp	x8, x11
00000000003aec88	b.ne	0x3aec7c
00000000003aec8c	ldr	x8, [x20]
00000000003aec90	add	x11, x0, x1, lsl #3
00000000003aec94	stp	x10, x9, [x19, #0x170]
00000000003aec98	str	x11, [x19, #0x180]
00000000003aec9c	cbz	x8, 0x3aecac
00000000003aeca0	mov	x0, x8
00000000003aeca4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003aeca8	ldr	x9, [x19, #0x178]
00000000003aecac	ldr	x8, [x20]
00000000003aecb0	sub	x9, x9, x8
00000000003aecb4	cmp	x9, #0x10
00000000003aecb8	b.lo	0x3aebf4
00000000003aecbc	ldr	x21, [x8]
00000000003aecc0	ldr	x8, [x19]
00000000003aecc4	ldr	x9, [x8, #0x1f8]
00000000003aecc8	add	x8, sp, #0x20
00000000003aeccc	mov	x0, x19
00000000003aecd0	blr	x9
00000000003aecd4	fmov	d1, #-2.00000000
00000000003aecd8	fmul	d0, d9, d1
00000000003aecdc	fmov	d2, #5.00000000
00000000003aece0	fdiv	d0, d0, d2
00000000003aece4	fmul	d1, d8, d1
00000000003aece8	fdiv	d1, d1, d2
00000000003aecec	add	x1, sp, #0x20
00000000003aecf0	mov	x0, x21
00000000003aecf4	mov	w2, #0x0
00000000003aecf8	bl	__ZL11DrawOneLobeP8CDSplineN2cs15PointTemplate3DIdEEddb
00000000003aecfc	ldr	w8, [x19, #0x1a4]
00000000003aed00	cmp	w8, #0x204
00000000003aed04	b.eq	0x3aed24
00000000003aed08	cmp	w8, #0x4
00000000003aed0c	b.ne	0x3aed34
00000000003aed10	ldr	x8, [x20]
00000000003aed14	ldr	x0, [x8]
00000000003aed18	mov	w1, #0x1
00000000003aed1c	bl	__ZN8CDSpline9SetShadedEb
00000000003aed20	b	0x3aed34
00000000003aed24	ldr	x8, [x20]
00000000003aed28	ldr	x0, [x8]
00000000003aed2c	mov	w1, #0x1
00000000003aed30	bl	__ZN8CDSpline9SetFilledEb
00000000003aed34	ldr	x8, [x19, #0x170]
00000000003aed38	ldr	x21, [x8, #0x8]
00000000003aed3c	ldr	x8, [x19]
00000000003aed40	ldr	x9, [x8, #0x1f8]
00000000003aed44	add	x8, sp, #0x8
00000000003aed48	mov	x0, x19
00000000003aed4c	blr	x9
00000000003aed50	add	x1, sp, #0x8
00000000003aed54	mov	x0, x21
00000000003aed58	fmov	d0, d9
00000000003aed5c	fmov	d1, d8
00000000003aed60	mov	w2, #0x0
00000000003aed64	bl	__ZL11DrawOneLobeP8CDSplineN2cs15PointTemplate3DIdEEddb
00000000003aed68	ldr	w8, [x19, #0x1a4]
00000000003aed6c	cmp	w8, #0x205
00000000003aed70	b.eq	0x3aed90
00000000003aed74	cmp	w8, #0x5
00000000003aed78	b.ne	0x3aeda0
00000000003aed7c	ldr	x8, [x20]
00000000003aed80	ldr	x0, [x8, #0x8]
00000000003aed84	mov	w1, #0x1
00000000003aed88	bl	__ZN8CDSpline9SetShadedEb
00000000003aed8c	b	0x3aeda0
00000000003aed90	ldr	x8, [x20]
00000000003aed94	ldr	x0, [x8, #0x8]
00000000003aed98	mov	w1, #0x1
00000000003aed9c	bl	__ZN8CDSpline9SetFilledEb
00000000003aeda0	ldp	x29, x30, [sp, #0xa0]
00000000003aeda4	ldp	x20, x19, [sp, #0x90]
00000000003aeda8	ldp	x22, x21, [sp, #0x80]
00000000003aedac	ldp	x24, x23, [sp, #0x70]
00000000003aedb0	ldp	x26, x25, [sp, #0x60]
00000000003aedb4	ldp	d9, d8, [sp, #0x50]
00000000003aedb8	add	sp, sp, #0xb0
00000000003aedbc	ret
00000000003aedc0	mov	x0, x20
00000000003aedc4	bl	__ZNKSt3__16vectorIP8CDSplineNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
00000000003aedc8	mov	x19, x0
00000000003aedcc	mov	x0, x22
00000000003aedd0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003aedd4	mov	x0, x19
00000000003aedd8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGraphicOrbitalSP::~CDGraphicOrbitalSP()`

- **符号原名**：`__ZN18CDGraphicOrbitalSPD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000003af440	stp	x29, x30, [sp, #-0x10]!
00000000003af444	mov	x29, sp
00000000003af448	bl	__ZN9CDGraphicD2Ev
00000000003af44c	ldp	x29, x30, [sp], #0x10
00000000003af450	b	0x5759a4 ; symbol stub for: __ZdlPv
```

