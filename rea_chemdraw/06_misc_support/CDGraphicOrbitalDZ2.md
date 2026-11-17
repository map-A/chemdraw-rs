# 类反汇编规范：`CDGraphicOrbitalDZ2`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDGraphicOrbitalDZ2::CalcSplines() const` | 226 | Complex |
| `CDGraphicOrbitalDZ2::~CDGraphicOrbitalDZ2()` | 1 | Trivial/Inline |
| `CDGraphicOrbitalDZ2::~CDGraphicOrbitalDZ2()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDGraphicOrbitalDZ2::CalcSplines() const`

- **符号原名**：`__ZNK19CDGraphicOrbitalDZ211CalcSplinesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：226 行

```asm
00000000003aeddc	sub	sp, sp, #0xe0
00000000003aede0	stp	d11, d10, [sp, #0x70]
00000000003aede4	stp	d9, d8, [sp, #0x80]
00000000003aede8	stp	x26, x25, [sp, #0x90]
00000000003aedec	stp	x24, x23, [sp, #0xa0]
00000000003aedf0	stp	x22, x21, [sp, #0xb0]
00000000003aedf4	stp	x20, x19, [sp, #0xc0]
00000000003aedf8	stp	x29, x30, [sp, #0xd0]
00000000003aedfc	add	x29, sp, #0xd0
00000000003aee00	mov	x19, x0
00000000003aee04	ldr	x8, [x0]
00000000003aee08	ldr	x9, [x8, #0x448]
00000000003aee0c	add	x8, sp, #0x48
00000000003aee10	blr	x9
00000000003aee14	ldr	d9, [sp, #0x50]
00000000003aee18	ldr	x8, [x19]
00000000003aee1c	ldr	x9, [x8, #0x448]
00000000003aee20	add	x8, sp, #0x48
00000000003aee24	mov	x0, x19
00000000003aee28	blr	x9
00000000003aee2c	ldr	d8, [sp, #0x48]
00000000003aee30	add	x20, x19, #0x170
00000000003aee34	ldp	x8, x9, [x19, #0x170]
00000000003aee38	sub	x9, x9, x8
00000000003aee3c	cmp	x9, #0x17
00000000003aee40	b.hi	0x3aef18
00000000003aee44	add	x21, x19, #0x180
00000000003aee48	mov	x23, #0x7ffffffffffffff8
00000000003aee4c	mov	x24, #0x1fffffffffffffff
00000000003aee50	mov	w0, #0x1c0
00000000003aee54	bl	0x5759bc ; symbol stub for: __Znwm
00000000003aee58	mov	x22, x0
00000000003aee5c	ldr	x1, [x19, #0x70]
00000000003aee60	bl	__ZN8CDSplineC1EPK4Page
00000000003aee64	ldp	x9, x8, [x19, #0x178]
00000000003aee68	cmp	x9, x8
00000000003aee6c	b.hs	0x3aee7c
00000000003aee70	str	x22, [x9], #0x8
00000000003aee74	str	x9, [x19, #0x178]
00000000003aee78	b	0x3aef08
00000000003aee7c	ldr	x10, [x20]
00000000003aee80	sub	x9, x9, x10
00000000003aee84	asr	x25, x9, #3
00000000003aee88	add	x9, x25, #0x1
00000000003aee8c	lsr	x11, x9, #61
00000000003aee90	cbnz	x11, 0x3af11c
00000000003aee94	sub	x8, x8, x10
00000000003aee98	asr	x10, x8, #2
00000000003aee9c	cmp	x10, x9
00000000003aeea0	csel	x9, x10, x9, hi
00000000003aeea4	cmp	x8, x23
00000000003aeea8	csel	x1, x9, x24, lo
00000000003aeeac	cbz	x1, 0x3aeebc
00000000003aeeb0	mov	x0, x21
00000000003aeeb4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP8CDSplineEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000003aeeb8	b	0x3aeec0
00000000003aeebc	mov	x0, #0x0
00000000003aeec0	add	x10, x0, x25, lsl #3
00000000003aeec4	mov	x9, x10
00000000003aeec8	str	x22, [x9], #0x8
00000000003aeecc	ldp	x11, x8, [x19, #0x170]
00000000003aeed0	cmp	x8, x11
00000000003aeed4	b.eq	0x3aeeec
00000000003aeed8	ldr	x12, [x8, #-0x8]!
00000000003aeedc	str	x12, [x10, #-0x8]!
00000000003aeee0	cmp	x8, x11
00000000003aeee4	b.ne	0x3aeed8
00000000003aeee8	ldr	x8, [x20]
00000000003aeeec	add	x11, x0, x1, lsl #3
00000000003aeef0	stp	x10, x9, [x19, #0x170]
00000000003aeef4	str	x11, [x19, #0x180]
00000000003aeef8	cbz	x8, 0x3aef08
00000000003aeefc	mov	x0, x8
00000000003aef00	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003aef04	ldr	x9, [x19, #0x178]
00000000003aef08	ldr	x8, [x20]
00000000003aef0c	sub	x9, x9, x8
00000000003aef10	cmp	x9, #0x18
00000000003aef14	b.lo	0x3aee50
00000000003aef18	ldr	x21, [x8]
00000000003aef1c	ldr	x8, [x19]
00000000003aef20	ldr	x9, [x8, #0x1f8]
00000000003aef24	add	x8, sp, #0x30
00000000003aef28	mov	x0, x19
00000000003aef2c	blr	x9
00000000003aef30	ldr	w8, [x19, #0x1a4]
00000000003aef34	and	w8, w8, #0xfffffdff
00000000003aef38	cmp	w8, #0x8
00000000003aef3c	cset	w2, eq
00000000003aef40	add	x1, sp, #0x30
00000000003aef44	mov	x0, x21
00000000003aef48	fmov	d0, d8
00000000003aef4c	fmov	d1, d9
00000000003aef50	bl	__ZL11DrawOneLobeP8CDSplineN2cs15PointTemplate3DIdEEddb
00000000003aef54	ldr	x8, [x19, #0x170]
00000000003aef58	ldr	x21, [x8, #0x8]
00000000003aef5c	ldr	x8, [x19]
00000000003aef60	ldr	x9, [x8, #0x1f8]
00000000003aef64	add	x8, sp, #0x18
00000000003aef68	mov	x0, x19
00000000003aef6c	blr	x9
00000000003aef70	fneg	d10, d8
00000000003aef74	fneg	d9, d9
00000000003aef78	ldr	w8, [x19, #0x1a4]
00000000003aef7c	and	w8, w8, #0xfffffdff
00000000003aef80	cmp	w8, #0x8
00000000003aef84	cset	w2, eq
00000000003aef88	add	x1, sp, #0x18
00000000003aef8c	mov	x0, x21
00000000003aef90	fmov	d0, d10
00000000003aef94	fmov	d1, d9
00000000003aef98	bl	__ZL11DrawOneLobeP8CDSplineN2cs15PointTemplate3DIdEEddb
00000000003aef9c	ldr	w8, [x19, #0x1a4]
00000000003aefa0	cmp	w8, #0x207
00000000003aefa4	b.eq	0x3aefd4
00000000003aefa8	cmp	w8, #0x7
00000000003aefac	b.ne	0x3aeff4
00000000003aefb0	ldr	x8, [x20]
00000000003aefb4	ldr	x0, [x8]
00000000003aefb8	mov	w1, #0x1
00000000003aefbc	bl	__ZN8CDSpline9SetShadedEb
00000000003aefc0	ldr	x8, [x20]
00000000003aefc4	ldr	x0, [x8, #0x8]
00000000003aefc8	mov	w1, #0x1
00000000003aefcc	bl	__ZN8CDSpline9SetShadedEb
00000000003aefd0	b	0x3aeff4
00000000003aefd4	ldr	x8, [x20]
00000000003aefd8	ldr	x0, [x8]
00000000003aefdc	mov	w1, #0x1
00000000003aefe0	bl	__ZN8CDSpline9SetFilledEb
00000000003aefe4	ldr	x8, [x20]
00000000003aefe8	ldr	x0, [x8, #0x8]
00000000003aefec	mov	w1, #0x1
00000000003aeff0	bl	__ZN8CDSpline9SetFilledEb
00000000003aeff4	ldr	x8, [x19, #0x170]
00000000003aeff8	ldr	x21, [x8, #0x10]
00000000003aeffc	ldr	x8, [x19]
00000000003af000	ldr	x9, [x8, #0x1f8]
00000000003af004	mov	x8, sp
00000000003af008	mov	x0, x19
00000000003af00c	blr	x9
00000000003af010	add	x0, sp, #0x60
00000000003af014	mov	x1, x21
00000000003af018	bl	__ZN12UndoDisablerC1EPK8CDObject
00000000003af01c	mov	x0, x21
00000000003af020	mov	w1, #0x1
00000000003af024	bl	__ZN8CDSpline9SetClosedEb
00000000003af028	add	x0, sp, #0x48
00000000003af02c	mov	w1, #0x18
00000000003af030	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEEC2Em
00000000003af034	ldp	x8, x9, [sp, #0x48]
00000000003af038	subs	x9, x9, x8
00000000003af03c	b.eq	0x3af09c
00000000003af040	mov	x10, #-0x5555555555555556
00000000003af044	movk	x10, #0xaaab
00000000003af048	movk	x10, #0x2aaa, lsl #48
00000000003af04c	smulh	x9, x9, x10
00000000003af050	asr	x10, x9, #2
00000000003af054	add	x9, x10, x9, lsr #63
00000000003af058	cmp	x9, #0x1
00000000003af05c	csinc	x9, x9, xzr, hi
00000000003af060	adrp	x10, 489 ; 0x598000
00000000003af064	add	x10, x10, #0x6b0
00000000003af068	ldr	d0, [sp]
00000000003af06c	ldp	d2, d1, [x10, #-0x8]
00000000003af070	fmadd	d0, d10, d1, d0
00000000003af074	fmadd	d0, d9, d2, d0
00000000003af078	str	d0, [x8]
00000000003af07c	ldr	d0, [sp, #0x8]
00000000003af080	fmadd	d0, d9, d1, d0
00000000003af084	fmadd	d0, d8, d2, d0
00000000003af088	str	d0, [x8, #0x8]
00000000003af08c	add	x10, x10, #0x10
00000000003af090	add	x8, x8, #0x18
00000000003af094	subs	x9, x9, #0x1
00000000003af098	b.ne	0x3af068
00000000003af09c	add	x1, sp, #0x48
00000000003af0a0	mov	x0, x21
00000000003af0a4	bl	__ZN8CDSpline9SetPointsERKNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEE
00000000003af0a8	ldr	x0, [sp, #0x48]
00000000003af0ac	cbz	x0, 0x3af0b8
00000000003af0b0	str	x0, [sp, #0x50]
00000000003af0b4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003af0b8	add	x0, sp, #0x60
00000000003af0bc	bl	__ZN12UndoDisablerD1Ev
00000000003af0c0	ldr	w8, [x19, #0x1a4]
00000000003af0c4	cmp	w8, #0x206
00000000003af0c8	b.eq	0x3af0e8
00000000003af0cc	cmp	w8, #0x6
00000000003af0d0	b.ne	0x3af0f8
00000000003af0d4	ldr	x8, [x20]
00000000003af0d8	ldr	x0, [x8, #0x10]
00000000003af0dc	mov	w1, #0x1
00000000003af0e0	bl	__ZN8CDSpline9SetShadedEb
00000000003af0e4	b	0x3af0f8
00000000003af0e8	ldr	x8, [x20]
00000000003af0ec	ldr	x0, [x8, #0x10]
00000000003af0f0	mov	w1, #0x1
00000000003af0f4	bl	__ZN8CDSpline9SetFilledEb
00000000003af0f8	ldp	x29, x30, [sp, #0xd0]
00000000003af0fc	ldp	x20, x19, [sp, #0xc0]
00000000003af100	ldp	x22, x21, [sp, #0xb0]
00000000003af104	ldp	x24, x23, [sp, #0xa0]
00000000003af108	ldp	x26, x25, [sp, #0x90]
00000000003af10c	ldp	d9, d8, [sp, #0x80]
00000000003af110	ldp	d11, d10, [sp, #0x70]
00000000003af114	add	sp, sp, #0xe0
00000000003af118	ret
00000000003af11c	mov	x0, x20
00000000003af120	bl	__ZNKSt3__16vectorIP8CDSplineNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
00000000003af124	mov	x19, x0
00000000003af128	ldr	x0, [sp, #0x48]
00000000003af12c	cbz	x0, 0x3af144
00000000003af130	str	x0, [sp, #0x50]
00000000003af134	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003af138	b	0x3af144
00000000003af13c	b	0x3af140
00000000003af140	mov	x19, x0
00000000003af144	add	x0, sp, #0x60
00000000003af148	bl	__ZN12UndoDisablerD1Ev
00000000003af14c	b	0x3af15c
00000000003af150	mov	x19, x0
00000000003af154	mov	x0, x22
00000000003af158	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003af15c	mov	x0, x19
00000000003af160	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGraphicOrbitalDZ2::~CDGraphicOrbitalDZ2()`

- **符号原名**：`__ZN19CDGraphicOrbitalDZ2D0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000003af458	stp	x29, x30, [sp, #-0x10]!
00000000003af45c	mov	x29, sp
00000000003af460	bl	__ZN9CDGraphicD2Ev
00000000003af464	ldp	x29, x30, [sp], #0x10
00000000003af468	b	0x5759a4 ; symbol stub for: __ZdlPv
```

