# 类反汇编规范：`ccRingTransit`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：12

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccRingTransit::ccRingTransit(ccMolecule const&, int, ccAtomOrBondEnum, cs::CW_Sense)` | 68 | Complex |
| `ccRingTransit::MoveTo(int)` | 50 | Complex |
| `ccRingTransit::ccRingTransit(ccMolecule const&, int, ccAtomOrBondEnum, cs::CW_Sense)` | 1 | Trivial/Inline |
| `ccRingTransit::AtomsIndex(int) const` | 19 | Medium |
| `ccRingTransit::Advance()` | 15 | Medium |
| `ccRingTransit::Retreat()` | 19 | Medium |
| `ccRingTransit::ReverseSense()` | 36 | Complex |
| `ccRingTransit::CycleToFront(int)` | 17 | Medium |
| `ccRingTransit::Distance(int, int) const` | 21 | Medium |
| `ccRingTransit::Dump() const` | 76 | Complex |
| `ccRingTransit::~ccRingTransit()` | 15 | Medium |
| `ccRingTransit::~ccRingTransit()` | 15 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccRingTransit::Dump() const`

- **符号原名**：`__ZNK13ccRingTransit4DumpEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：76 行

```asm
0000000000087044	sub	sp, sp, #0x60
0000000000087048	stp	x24, x23, [sp, #0x20]
000000000008704c	stp	x22, x21, [sp, #0x30]
0000000000087050	stp	x20, x19, [sp, #0x40]
0000000000087054	stp	x29, x30, [sp, #0x50]
0000000000087058	add	x29, sp, #0x50
000000000008705c	mov	x19, x0
0000000000087060	ldr	w20, [x0, #0x14]
0000000000087064	ldr	x8, [x0, #0x30]
0000000000087068	ldr	w1, [x8]
000000000008706c	bl	__ZN13ccRingTransit6MoveToEi
0000000000087070	adrp	x0, 2414 ; 0x9f5000
0000000000087074	add	x0, x0, #0x968
0000000000087078	adrp	x1, 2192 ; 0x917000
000000000008707c	add	x1, x1, #0x662 ; literal pool for: "Index   Prev  Cur  Next\n"
0000000000087080	bl	__ZN8ccOutputlsEPKc
0000000000087084	ldr	w8, [x19, #0x28]
0000000000087088	cmp	w8, #0x1
000000000008708c	b.lt	0x87134
0000000000087090	mov	w21, #0x0
0000000000087094	adrp	x22, 2192 ; 0x917000
0000000000087098	add	x22, x22, #0x67b ; literal pool for: "%4d %6d %5d %4d\n"
000000000008709c	adrp	x23, 2414 ; 0x9f5000
00000000000870a0	add	x23, x23, #0x968
00000000000870a4	add	x0, sp, #0x8
00000000000870a8	mov	x1, x22
00000000000870ac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000870b0	add	x1, sp, #0x8
00000000000870b4	mov	x0, x23
00000000000870b8	bl	__ZN8ccOutput15SetFormatStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000870bc	mov	x0, x23
00000000000870c0	mov	x1, x21
00000000000870c4	bl	__ZN8ccOutputlsEi
00000000000870c8	ldr	w1, [x19, #0x10]
00000000000870cc	bl	__ZN8ccOutputlsEi
00000000000870d0	ldr	w1, [x19, #0x14]
00000000000870d4	bl	__ZN8ccOutputlsEi
00000000000870d8	ldr	w1, [x19, #0x18]
00000000000870dc	bl	__ZN8ccOutputlsEi
00000000000870e0	ldrsb	w8, [sp, #0x1f]
00000000000870e4	tbz	w8, #0x1f, 0x870f0
00000000000870e8	ldr	x0, [sp, #0x8]
00000000000870ec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000870f0	ldur	d0, [x19, #0x14]
00000000000870f4	str	d0, [x19, #0x10]
00000000000870f8	ldr	w8, [x19, #0x20]
00000000000870fc	add	w9, w8, #0x1
0000000000087100	ldr	w10, [x19, #0x28]
0000000000087104	cmp	w9, w10
0000000000087108	csinc	w8, wzr, w8, eq
000000000008710c	str	w8, [x19, #0x20]
0000000000087110	sub	w9, w10, #0x1
0000000000087114	cmp	w8, w9
0000000000087118	csinc	w8, wzr, w8, eq
000000000008711c	ldr	x9, [x19, #0x30]
0000000000087120	ldr	w8, [x9, w8, sxtw #2]
0000000000087124	str	w8, [x19, #0x18]
0000000000087128	add	w21, w21, #0x1
000000000008712c	cmp	w21, w10
0000000000087130	b.lt	0x870a4
0000000000087134	mov	x0, x19
0000000000087138	mov	x1, x20
000000000008713c	bl	__ZN13ccRingTransit6MoveToEi
0000000000087140	ldp	x29, x30, [sp, #0x50]
0000000000087144	ldp	x20, x19, [sp, #0x40]
0000000000087148	ldp	x22, x21, [sp, #0x30]
000000000008714c	ldp	x24, x23, [sp, #0x20]
0000000000087150	add	sp, sp, #0x60
0000000000087154	ret
0000000000087158	mov	x19, x0
000000000008715c	ldrsb	w8, [sp, #0x1f]
0000000000087160	tbz	w8, #0x1f, 0x8716c
0000000000087164	ldr	x0, [sp, #0x8]
0000000000087168	bl	0x889280 ; symbol stub for: __ZdlPv
000000000008716c	mov	x0, x19
0000000000087170	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccRingTransit::ccRingTransit(ccMolecule const&, int, ccAtomOrBondEnum, cs::CW_Sense)`

- **符号原名**：`__ZN13ccRingTransitC2ERK10ccMoleculei16ccAtomOrBondEnumN2cs8CW_SenseE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：68 行

```asm
0000000000086bd4	stp	x24, x23, [sp, #-0x40]!
0000000000086bd8	stp	x22, x21, [sp, #0x10]
0000000000086bdc	stp	x20, x19, [sp, #0x20]
0000000000086be0	stp	x29, x30, [sp, #0x30]
0000000000086be4	add	x29, sp, #0x30
0000000000086be8	mov	x20, x3
0000000000086bec	mov	x21, x2
0000000000086bf0	mov	x22, x1
0000000000086bf4	mov	x19, x0
0000000000086bf8	adrp	x8, 2360 ; 0x9be000
0000000000086bfc	add	x8, x8, #0x6e8
0000000000086c00	stp	x8, x1, [x0]
0000000000086c04	movi.2d	v0, #0xffffffffffffffff
0000000000086c08	str	d0, [x0, #0x10]
0000000000086c0c	mov	w8, #-0x1
0000000000086c10	stp	w8, w2, [x0, #0x18]
0000000000086c14	stp	wzr, w4, [x0, #0x20]
0000000000086c18	mov	x0, x1
0000000000086c1c	mov	w1, #0x0
0000000000086c20	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
0000000000086c24	sxtw	x23, w21
0000000000086c28	ldr	x8, [x0, #0x420]
0000000000086c2c	ldr	x21, [x8, w21, sxtw #3]
0000000000086c30	ldr	w0, [x21, #0x54]
0000000000086c34	tbz	w0, #0x1f, 0x86c44
0000000000086c38	mov	x0, x21
0000000000086c3c	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000086c40	str	w0, [x21, #0x54]
0000000000086c44	str	w0, [x19, #0x28]
0000000000086c48	add	x21, x19, #0x30
0000000000086c4c	mov	x0, x22
0000000000086c50	mov	w1, #0x0
0000000000086c54	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
0000000000086c58	ldr	x8, [x0, #0x420]
0000000000086c5c	ldr	x22, [x8, x23, lsl #3]
0000000000086c60	ldr	w0, [x22, #0x54]
0000000000086c64	tbz	w0, #0x1f, 0x86c74
0000000000086c68	mov	x0, x22
0000000000086c6c	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000086c70	str	w0, [x22, #0x54]
0000000000086c74	sxtw	x1, w0
0000000000086c78	mov	x0, x21
0000000000086c7c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2Em
0000000000086c80	str	w20, [x19, #0x48]
0000000000086c84	strb	wzr, [x19, #0x4c]
0000000000086c88	ldr	x0, [x19, #0x8]
0000000000086c8c	ldr	w1, [x19, #0x1c]
0000000000086c90	ldr	w4, [x19, #0x24]
0000000000086c94	mov	x2, x21
0000000000086c98	mov	x3, x20
0000000000086c9c	bl	__Z10ccCCW_RingRK10ccMoleculeiRNSt3__16vectorIiNS2_9allocatorIiEEEE16ccAtomOrBondEnumN2cs8CW_SenseE
0000000000086ca0	ldr	x8, [x19, #0x30]
0000000000086ca4	ldr	w1, [x8]
0000000000086ca8	mov	x0, x19
0000000000086cac	bl	__ZN13ccRingTransit6MoveToEi
0000000000086cb0	mov	x0, x19
0000000000086cb4	ldp	x29, x30, [sp, #0x30]
0000000000086cb8	ldp	x20, x19, [sp, #0x20]
0000000000086cbc	ldp	x22, x21, [sp, #0x10]
0000000000086cc0	ldp	x24, x23, [sp], #0x40
0000000000086cc4	ret
0000000000086cc8	mov	x20, x0
0000000000086ccc	ldr	x0, [x21]
0000000000086cd0	cbz	x0, 0x86cdc
0000000000086cd4	str	x0, [x19, #0x38]
0000000000086cd8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000086cdc	mov	x0, x20
0000000000086ce0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccRingTransit::MoveTo(int)`

- **符号原名**：`__ZN13ccRingTransit6MoveToEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：50 行

```asm
0000000000086ce4	stp	x20, x19, [sp, #-0x20]!
0000000000086ce8	stp	x29, x30, [sp, #0x10]
0000000000086cec	add	x29, sp, #0x10
0000000000086cf0	ldr	w8, [x0, #0x14]
0000000000086cf4	cmp	w8, w1
0000000000086cf8	b.eq	0x86d8c
0000000000086cfc	ldr	w8, [x0, #0x28]
0000000000086d00	str	wzr, [x0, #0x20]
0000000000086d04	cmp	w8, #0x1
0000000000086d08	b.lt	0x86d30
0000000000086d0c	mov	x10, #0x0
0000000000086d10	ldr	x9, [x0, #0x30]
0000000000086d14	ldr	w11, [x9, x10, lsl #2]
0000000000086d18	cmp	w11, w1
0000000000086d1c	b.eq	0x86d60
0000000000086d20	add	x10, x10, #0x1
0000000000086d24	str	w10, [x0, #0x20]
0000000000086d28	cmp	x8, x10
0000000000086d2c	b.ne	0x86d14
0000000000086d30	mov	w0, #0x10
0000000000086d34	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000086d38	mov	x19, x0
0000000000086d3c	adrp	x1, 2193 ; 0x917000
0000000000086d40	add	x1, x1, #0x651 ; literal pool for: "ccRT/MT/Bad ring"
0000000000086d44	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000086d48	adrp	x1, 2334 ; 0x9a4000
0000000000086d4c	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
0000000000086d50	adrp	x2, 2334 ; 0x9a4000
0000000000086d54	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000086d58	mov	x0, x19
0000000000086d5c	bl	0x889334 ; symbol stub for: ___cxa_throw
0000000000086d60	str	w1, [x0, #0x14]
0000000000086d64	cmp	w10, #0x0
0000000000086d68	csel	w11, w8, w10, eq
0000000000086d6c	sub	w11, w11, #0x1
0000000000086d70	ldr	w11, [x9, w11, sxtw #2]
0000000000086d74	str	w11, [x0, #0x10]
0000000000086d78	sub	w8, w8, #0x1
0000000000086d7c	cmp	w8, w10
0000000000086d80	csinc	x8, xzr, x10, eq
0000000000086d84	ldr	w8, [x9, x8, lsl #2]
0000000000086d88	str	w8, [x0, #0x18]
0000000000086d8c	ldp	x29, x30, [sp, #0x10]
0000000000086d90	ldp	x20, x19, [sp], #0x20
0000000000086d94	ret
0000000000086d98	mov	x20, x0
0000000000086d9c	mov	x0, x19
0000000000086da0	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
0000000000086da4	mov	x0, x20
0000000000086da8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccRingTransit::ReverseSense()`

- **符号原名**：`__ZN13ccRingTransit12ReverseSenseEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
0000000000086e84	ldr	w8, [x0, #0x28]
0000000000086e88	cmp	w8, #0x2
0000000000086e8c	b.lt	0x86ed0
0000000000086e90	mov	x9, #0x0
0000000000086e94	ldr	x10, [x0, #0x30]
0000000000086e98	mov	w11, #-0x1
0000000000086e9c	add	w8, w8, w11
0000000000086ea0	ldr	w12, [x10, x9, lsl #2]
0000000000086ea4	ldr	w13, [x10, w8, sxtw #2]
0000000000086ea8	str	w13, [x10, x9, lsl #2]
0000000000086eac	str	w12, [x10, w8, sxtw #2]
0000000000086eb0	add	x9, x9, #0x1
0000000000086eb4	ldr	w8, [x0, #0x28]
0000000000086eb8	cmp	w8, #0x0
0000000000086ebc	cinc	w12, w8, lt
0000000000086ec0	asr	w12, w12, #1
0000000000086ec4	sub	w11, w11, #0x1
0000000000086ec8	cmp	x9, w12, sxtw
0000000000086ecc	b.lt	0x86e9c
0000000000086ed0	ldr	w9, [x0, #0x10]
0000000000086ed4	ldr	w10, [x0, #0x18]
0000000000086ed8	str	w10, [x0, #0x10]
0000000000086edc	str	w9, [x0, #0x18]
0000000000086ee0	ldp	w10, w9, [x0, #0x20]
0000000000086ee4	mvn	w10, w10
0000000000086ee8	add	w8, w8, w10
0000000000086eec	str	w8, [x0, #0x20]
0000000000086ef0	cmp	w9, #0x1
0000000000086ef4	b.eq	0x86f08
0000000000086ef8	cmp	w9, #0x2
0000000000086efc	b.ne	0x86f10
0000000000086f00	mov	w8, #0x1
0000000000086f04	b	0x86f0c
0000000000086f08	mov	w8, #0x2
0000000000086f0c	str	w8, [x0, #0x24]
0000000000086f10	ret
```

### `ccRingTransit::Distance(int, int) const`

- **符号原名**：`__ZNK13ccRingTransit8DistanceEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
0000000000086ff0	ldr	w8, [x0, #0x28]
0000000000086ff4	cmp	w8, #0x1
0000000000086ff8	b.lt	0x8703c
0000000000086ffc	mov	x9, #0x0
0000000000087000	ldr	x10, [x0, #0x30]
0000000000087004	mov	w11, #-0x1
0000000000087008	mov	w12, #-0x1
000000000008700c	ldr	w13, [x10, x9, lsl #2]
0000000000087010	cmp	w13, w1
0000000000087014	csel	w12, w9, w12, eq
0000000000087018	cmp	w13, w2
000000000008701c	csel	w11, w9, w11, eq
0000000000087020	add	x9, x9, #0x1
0000000000087024	cmp	x8, x9
0000000000087028	b.ne	0x8700c
000000000008702c	sub	w9, w11, w12
0000000000087030	and	w8, w8, w9, asr #31
0000000000087034	add	w0, w8, w9
0000000000087038	ret
000000000008703c	mov	w0, #0x0
0000000000087040	ret
```

### `ccRingTransit::AtomsIndex(int) const`

- **符号原名**：`__ZNK13ccRingTransit10AtomsIndexEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
0000000000086db0	mov	x8, x0
0000000000086db4	ldr	w9, [x0, #0x14]
0000000000086db8	cmp	w9, w1
0000000000086dbc	b.ne	0x86dc8
0000000000086dc0	ldr	w0, [x8, #0x20]
0000000000086dc4	ret
0000000000086dc8	ldr	w9, [x8, #0x28]
0000000000086dcc	cmp	w9, #0x1
0000000000086dd0	b.lt	0x86df4
0000000000086dd4	mov	x0, #0x0
0000000000086dd8	ldr	x8, [x8, #0x30]
0000000000086ddc	ldr	w10, [x8, x0, lsl #2]
0000000000086de0	cmp	w10, w1
0000000000086de4	b.eq	0x86dc4
0000000000086de8	add	x0, x0, #0x1
0000000000086dec	cmp	x9, x0
0000000000086df0	b.ne	0x86ddc
0000000000086df4	mov	w0, #0x0
0000000000086df8	ret
```

### `ccRingTransit::Retreat()`

- **符号原名**：`__ZN13ccRingTransit7RetreatEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
0000000000086e38	ldr	d0, [x0, #0x10]
0000000000086e3c	stur	d0, [x0, #0x14]
0000000000086e40	ldr	w9, [x0, #0x20]
0000000000086e44	sub	w8, w9, #0x1
0000000000086e48	str	w8, [x0, #0x20]
0000000000086e4c	cmp	w9, #0x0
0000000000086e50	b.le	0x86e6c
0000000000086e54	cbz	w8, 0x86e7c
0000000000086e58	sub	w8, w8, #0x1
0000000000086e5c	ldr	x9, [x0, #0x30]
0000000000086e60	ldr	w8, [x9, w8, sxtw #2]
0000000000086e64	str	w8, [x0, #0x10]
0000000000086e68	ret
0000000000086e6c	ldr	w8, [x0, #0x28]
0000000000086e70	sub	w8, w8, #0x1
0000000000086e74	str	w8, [x0, #0x20]
0000000000086e78	cbnz	w8, 0x86e58
0000000000086e7c	ldr	w8, [x0, #0x28]
0000000000086e80	b	0x86e58
```

### `ccRingTransit::CycleToFront(int)`

- **符号原名**：`__ZN13ccRingTransit12CycleToFrontEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
0000000000086f14	stp	x20, x19, [sp, #-0x20]!
0000000000086f18	stp	x29, x30, [sp, #0x10]
0000000000086f1c	add	x29, sp, #0x10
0000000000086f20	ldr	x8, [x0, #0x30]
0000000000086f24	ldr	w8, [x8]
0000000000086f28	cmp	w8, w1
0000000000086f2c	b.eq	0x86f4c
0000000000086f30	mov	x19, x0
0000000000086f34	bl	__ZN13ccRingTransit6MoveToEi
0000000000086f38	ldrsw	x8, [x19, #0x20]
0000000000086f3c	ldp	x0, x2, [x19, #0x30]
0000000000086f40	add	x1, x0, x8, lsl #2
0000000000086f44	bl	__ZNSt3__18__rotateB8ue170006INS_17_ClassicAlgPolicyENS_11__wrap_iterIPiEES4_EENS_4pairIT0_S6_EES6_S6_T1_
0000000000086f48	str	wzr, [x19, #0x20]
0000000000086f4c	ldp	x29, x30, [sp, #0x10]
0000000000086f50	ldp	x20, x19, [sp], #0x20
0000000000086f54	ret
```

### `ccRingTransit::Advance()`

- **符号原名**：`__ZN13ccRingTransit7AdvanceEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
0000000000086dfc	ldur	d0, [x0, #0x14]
0000000000086e00	str	d0, [x0, #0x10]
0000000000086e04	ldr	w8, [x0, #0x20]
0000000000086e08	add	w9, w8, #0x1
0000000000086e0c	ldr	w10, [x0, #0x28]
0000000000086e10	cmp	w9, w10
0000000000086e14	csinc	w8, wzr, w8, eq
0000000000086e18	str	w8, [x0, #0x20]
0000000000086e1c	sub	w9, w10, #0x1
0000000000086e20	cmp	w8, w9
0000000000086e24	csinc	w8, wzr, w8, eq
0000000000086e28	ldr	x9, [x0, #0x30]
0000000000086e2c	ldr	w8, [x9, w8, sxtw #2]
0000000000086e30	str	w8, [x0, #0x18]
0000000000086e34	ret
```

### `ccRingTransit::~ccRingTransit()`

- **符号原名**：`__ZN13ccRingTransitD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
0000000000087b28	stp	x20, x19, [sp, #-0x20]!
0000000000087b2c	stp	x29, x30, [sp, #0x10]
0000000000087b30	add	x29, sp, #0x10
0000000000087b34	mov	x19, x0
0000000000087b38	adrp	x8, 2359 ; 0x9be000
0000000000087b3c	add	x8, x8, #0x6e8
0000000000087b40	str	x8, [x0]
0000000000087b44	ldr	x0, [x0, #0x30]
0000000000087b48	cbz	x0, 0x87b54
0000000000087b4c	str	x0, [x19, #0x38]
0000000000087b50	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000087b54	mov	x0, x19
0000000000087b58	ldp	x29, x30, [sp, #0x10]
0000000000087b5c	ldp	x20, x19, [sp], #0x20
0000000000087b60	ret
```

### `ccRingTransit::~ccRingTransit()`

- **符号原名**：`__ZN13ccRingTransitD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
0000000000087b64	stp	x20, x19, [sp, #-0x20]!
0000000000087b68	stp	x29, x30, [sp, #0x10]
0000000000087b6c	add	x29, sp, #0x10
0000000000087b70	mov	x19, x0
0000000000087b74	adrp	x8, 2359 ; 0x9be000
0000000000087b78	add	x8, x8, #0x6e8
0000000000087b7c	str	x8, [x0]
0000000000087b80	ldr	x0, [x0, #0x30]
0000000000087b84	cbz	x0, 0x87b90
0000000000087b88	str	x0, [x19, #0x38]
0000000000087b8c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000087b90	mov	x0, x19
0000000000087b94	ldp	x29, x30, [sp, #0x10]
0000000000087b98	ldp	x20, x19, [sp], #0x20
0000000000087b9c	b	0x889280 ; symbol stub for: __ZdlPv
```

