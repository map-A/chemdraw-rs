# 类反汇编规范：`ccDbStereoEnv`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccDbStereoEnv::ccDbStereoEnv(ccMolecule const&, int)` | 1 | Trivial/Inline |
| `ccDbStereoEnv::SwapHalves()` | 12 | Medium |
| `ccDbStereoEnv::ExtendCumulene(int&, int&)` | 79 | Complex |
| `ccDbStereoEnv::ccDbStereoEnv(ccMolecule const&, int)` | 115 | Complex |
| `ccDbStereoEnv::SwapSide_1()` | 7 | Medium |
| `ccDbStereoEnv::SwapSide_2()` | 7 | Medium |
| `ccDbStereoEnv::CapableOfStereochemistry() const` | 23 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccDbStereoEnv::ccDbStereoEnv(ccMolecule const&, int)`

- **符号原名**：`__ZN13ccDbStereoEnvC2ERK10ccMoleculei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：115 行

```asm
000000000013eebc	sub	sp, sp, #0x70
000000000013eec0	stp	x22, x21, [sp, #0x40]
000000000013eec4	stp	x20, x19, [sp, #0x50]
000000000013eec8	stp	x29, x30, [sp, #0x60]
000000000013eecc	add	x29, sp, #0x60
000000000013eed0	mov	x19, x0
000000000013eed4	adrp	x8, 2150 ; 0x9a4000
000000000013eed8	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000013eedc	ldr	x8, [x8]
000000000013eee0	stur	x8, [x29, #-0x28]
000000000013eee4	str	w2, [x0]
000000000013eee8	str	x1, [x0, #0x30]
000000000013eeec	mov	x0, x1
000000000013eef0	mov	w1, #0x20
000000000013eef4	mov	w2, #0x10
000000000013eef8	mov	w3, #0x0
000000000013eefc	mov	x4, #0x0
000000000013ef00	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000013ef04	mov	x20, x0
000000000013ef08	ldr	w1, [x19]
000000000013ef0c	ldr	x0, [x0, #0x18]
000000000013ef10	ldr	x8, [x0]
000000000013ef14	ldr	x8, [x8, #0x1a8]
000000000013ef18	blr	x8
000000000013ef1c	ldp	w8, w9, [x0, #0x14]
000000000013ef20	stp	w9, w8, [sp, #0x20]
000000000013ef24	add	x1, sp, #0x24
000000000013ef28	add	x2, sp, #0x20
000000000013ef2c	mov	x0, x19
000000000013ef30	bl	__ZN13ccDbStereoEnv14ExtendCumuleneERiS0_
000000000013ef34	ldp	w1, w21, [sp, #0x20]
000000000013ef38	add	x3, sp, #0x30
000000000013ef3c	add	x4, sp, #0x28
000000000013ef40	mov	x0, x21
000000000013ef44	mov	x2, x20
000000000013ef48	bl	__ZL23ccDbStereoEnv_DoOneSideiiRK5ccAdjPiS2_
000000000013ef4c	ldr	d0, [sp, #0x30]
000000000013ef50	stur	d0, [x19, #0xc]
000000000013ef54	ldr	d0, [sp, #0x28]
000000000013ef58	stur	d0, [x19, #0x1c]
000000000013ef5c	str	w21, [x19, #0x4]
000000000013ef60	ldr	w1, [x19]
000000000013ef64	ldr	x0, [x20, #0x18]
000000000013ef68	ldr	x8, [x0]
000000000013ef6c	ldr	x8, [x8, #0x1a8]
000000000013ef70	blr	x8
000000000013ef74	ldp	w8, w9, [x0, #0x14]
000000000013ef78	stp	w8, w9, [sp, #0x20]
000000000013ef7c	add	x1, sp, #0x24
000000000013ef80	add	x2, sp, #0x20
000000000013ef84	mov	x0, x19
000000000013ef88	bl	__ZN13ccDbStereoEnv14ExtendCumuleneERiS0_
000000000013ef8c	ldp	w22, w21, [sp, #0x20]
000000000013ef90	add	x3, sp, #0x30
000000000013ef94	add	x4, sp, #0x28
000000000013ef98	mov	x0, x21
000000000013ef9c	mov	x1, x22
000000000013efa0	mov	x2, x20
000000000013efa4	bl	__ZL23ccDbStereoEnv_DoOneSideiiRK5ccAdjPiS2_
000000000013efa8	ldr	d0, [sp, #0x30]
000000000013efac	stur	d0, [x19, #0x14]
000000000013efb0	ldr	d0, [sp, #0x28]
000000000013efb4	stur	d0, [x19, #0x24]
000000000013efb8	str	w21, [x19, #0x8]
000000000013efbc	ldr	w8, [x19, #0x4]
000000000013efc0	cmp	w8, w22
000000000013efc4	b.eq	0x13f038
000000000013efc8	stp	xzr, xzr, [sp, #0x8]
000000000013efcc	str	xzr, [sp, #0x18]
000000000013efd0	ldr	x0, [x19, #0x30]
000000000013efd4	mov	w1, #0x20
000000000013efd8	mov	w2, #0x10
000000000013efdc	mov	w3, #0x0
000000000013efe0	mov	x4, #0x0
000000000013efe4	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000013efe8	ldp	w1, w2, [x19, #0x4]
000000000013efec	add	x3, sp, #0x8
000000000013eff0	mov	x4, #0x0
000000000013eff4	bl	__ZNK5ccAdj11FindPath_AAEiiRNSt3__16vectorIiNS0_9allocatorIiEEEEPK5ccSet
000000000013eff8	ldp	x0, x8, [sp, #0x8]
000000000013effc	cmp	x0, x8
000000000013f000	b.eq	0x13f02c
000000000013f004	sub	x8, x8, x0
000000000013f008	tbnz	w8, #0x2, 0x13f02c
000000000013f00c	asr	x8, x8, #1
000000000013f010	and	x8, x8, #0xfffffffffffffffc
000000000013f014	add	x8, x0, x8
000000000013f018	ldp	w1, w2, [x8, #-0x4]
000000000013f01c	mov	x0, x20
000000000013f020	bl	__ZNK5ccAdj8FindBondEii
000000000013f024	str	w0, [x19]
000000000013f028	ldr	x0, [sp, #0x8]
000000000013f02c	cbz	x0, 0x13f038
000000000013f030	str	x0, [sp, #0x10]
000000000013f034	bl	0x889280 ; symbol stub for: __ZdlPv
000000000013f038	ldur	x8, [x29, #-0x28]
000000000013f03c	adrp	x9, 2149 ; 0x9a4000
000000000013f040	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000013f044	ldr	x9, [x9]
000000000013f048	cmp	x9, x8
000000000013f04c	b.ne	0x13f068
000000000013f050	mov	x0, x19
000000000013f054	ldp	x29, x30, [sp, #0x60]
000000000013f058	ldp	x20, x19, [sp, #0x50]
000000000013f05c	ldp	x22, x21, [sp, #0x40]
000000000013f060	add	sp, sp, #0x70
000000000013f064	ret
000000000013f068	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
000000000013f06c	mov	x19, x0
000000000013f070	ldr	x0, [sp, #0x8]
000000000013f074	cbz	x0, 0x13f080
000000000013f078	str	x0, [sp, #0x10]
000000000013f07c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000013f080	mov	x0, x19
000000000013f084	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccDbStereoEnv::ExtendCumulene(int&, int&)`

- **符号原名**：`__ZN13ccDbStereoEnv14ExtendCumuleneERiS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：79 行

```asm
000000000013ed80	stp	x28, x27, [sp, #-0x60]!
000000000013ed84	stp	x26, x25, [sp, #0x10]
000000000013ed88	stp	x24, x23, [sp, #0x20]
000000000013ed8c	stp	x22, x21, [sp, #0x30]
000000000013ed90	stp	x20, x19, [sp, #0x40]
000000000013ed94	stp	x29, x30, [sp, #0x50]
000000000013ed98	add	x29, sp, #0x50
000000000013ed9c	mov	x19, x2
000000000013eda0	mov	x20, x1
000000000013eda4	mov	x21, x0
000000000013eda8	ldr	w24, [x2]
000000000013edac	ldr	w22, [x1]
000000000013edb0	ldr	x0, [x0, #0x30]
000000000013edb4	mov	w1, #0x20
000000000013edb8	mov	w2, #0x10
000000000013edbc	mov	w3, #0x0
000000000013edc0	mov	x4, #0x0
000000000013edc4	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000013edc8	mov	x23, x0
000000000013edcc	mov	w26, #0x38
000000000013edd0	ldr	x8, [x23, #0x38]
000000000013edd4	smull	x9, w22, w26
000000000013edd8	ldr	w8, [x8, x9]
000000000013eddc	cmp	w8, #0x2
000000000013ede0	b.ne	0x13ee98
000000000013ede4	sxtw	x27, w22
000000000013ede8	mov	x0, x23
000000000013edec	mov	x1, x24
000000000013edf0	mov	x2, x22
000000000013edf4	bl	__ZNK5ccAdj8FindBondEii
000000000013edf8	mov	x25, x0
000000000013edfc	ldr	x8, [x23, #0x38]
000000000013ee00	smaddl	x8, w27, w26, x8
000000000013ee04	ldr	x8, [x8, #0x30]
000000000013ee08	ldp	w9, w8, [x8]
000000000013ee0c	sub	w9, w9, w0
000000000013ee10	add	w1, w9, w8
000000000013ee14	ldr	x0, [x21, #0x30]
000000000013ee18	ldr	x8, [x0]
000000000013ee1c	ldr	x8, [x8, #0x1a8]
000000000013ee20	blr	x8
000000000013ee24	ldr	w8, [x0, #0x1c]
000000000013ee28	cmp	w8, #0x2
000000000013ee2c	b.ne	0x13ee98
000000000013ee30	ldr	x0, [x21, #0x30]
000000000013ee34	bl	__ZNK10ccMolecule14GetValenceInfoEv
000000000013ee38	mov	x1, x22
000000000013ee3c	bl	__ZNK5ccVal18CoordinationNumberEi
000000000013ee40	cmp	w0, #0x2
000000000013ee44	b.ne	0x13ee98
000000000013ee48	ldr	x8, [x23, #0x38]
000000000013ee4c	smaddl	x8, w27, w26, x8
000000000013ee50	ldr	x8, [x8, #0x30]
000000000013ee54	ldp	w9, w8, [x8]
000000000013ee58	sub	w9, w9, w25
000000000013ee5c	add	w1, w9, w8
000000000013ee60	ldr	x0, [x23, #0x18]
000000000013ee64	ldr	x8, [x0]
000000000013ee68	ldr	x8, [x8, #0x1a8]
000000000013ee6c	blr	x8
000000000013ee70	ldr	w8, [x0, #0x14]
000000000013ee74	cmp	w8, w22
000000000013ee78	b.ne	0x13ee80
000000000013ee7c	ldr	w8, [x0, #0x18]
000000000013ee80	ldr	w9, [x20]
000000000013ee84	mov	x24, x22
000000000013ee88	mov	x22, x8
000000000013ee8c	cmp	w8, w9
000000000013ee90	b.ne	0x13edd0
000000000013ee94	b	0x13eea0
000000000013ee98	str	w22, [x20]
000000000013ee9c	str	w24, [x19]
000000000013eea0	ldp	x29, x30, [sp, #0x50]
000000000013eea4	ldp	x20, x19, [sp, #0x40]
000000000013eea8	ldp	x22, x21, [sp, #0x30]
000000000013eeac	ldp	x24, x23, [sp, #0x20]
000000000013eeb0	ldp	x26, x25, [sp, #0x10]
000000000013eeb4	ldp	x28, x27, [sp], #0x60
000000000013eeb8	ret
```

### `ccDbStereoEnv::CapableOfStereochemistry() const`

- **符号原名**：`__ZNK13ccDbStereoEnv24CapableOfStereochemistryEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
000000000013f13c	stp	x20, x19, [sp, #-0x20]!
000000000013f140	stp	x29, x30, [sp, #0x10]
000000000013f144	add	x29, sp, #0x10
000000000013f148	mov	x19, x0
000000000013f14c	ldr	x0, [x0, #0x30]
000000000013f150	ldr	w1, [x19]
000000000013f154	ldr	x8, [x0]
000000000013f158	ldr	x8, [x8, #0x1a8]
000000000013f15c	blr	x8
000000000013f160	ldr	w8, [x0, #0x1c]
000000000013f164	cmp	w8, #0x2
000000000013f168	b.ne	0x13f188
000000000013f16c	ldr	w8, [x19, #0xc]
000000000013f170	cmn	w8, #0x1
000000000013f174	b.eq	0x13f188
000000000013f178	ldr	w8, [x19, #0x14]
000000000013f17c	cmn	w8, #0x1
000000000013f180	cset	w0, ne
000000000013f184	b	0x13f18c
000000000013f188	mov	w0, #0x0
000000000013f18c	ldp	x29, x30, [sp, #0x10]
000000000013f190	ldp	x20, x19, [sp], #0x20
000000000013f194	ret
```

### `ccDbStereoEnv::SwapHalves()`

- **符号原名**：`__ZN13ccDbStereoEnv10SwapHalvesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
000000000013d04c	ldur	d0, [x0, #0x4]
000000000013d050	ldur	d1, [x0, #0x14]
000000000013d054	rev64.2s	v0, v0
000000000013d058	mov.d	v0[1], v1[0]
000000000013d05c	ldur	d1, [x0, #0xc]
000000000013d060	stur	q0, [x0, #0x4]
000000000013d064	ldur	d0, [x0, #0x24]
000000000013d068	mov.d	v1[1], v0[0]
000000000013d06c	ldur	d0, [x0, #0x1c]
000000000013d070	stur	q1, [x0, #0x14]
000000000013d074	stur	d0, [x0, #0x24]
000000000013d078	ret
```

### `ccDbStereoEnv::SwapSide_1()`

- **符号原名**：`__ZN13ccDbStereoEnv10SwapSide_1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
000000000013f104	ldur	d0, [x0, #0xc]
000000000013f108	rev64.2s	v0, v0
000000000013f10c	stur	d0, [x0, #0xc]
000000000013f110	ldur	d0, [x0, #0x1c]
000000000013f114	rev64.2s	v0, v0
000000000013f118	stur	d0, [x0, #0x1c]
000000000013f11c	ret
```

### `ccDbStereoEnv::SwapSide_2()`

- **符号原名**：`__ZN13ccDbStereoEnv10SwapSide_2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
000000000013f120	ldur	d0, [x0, #0x14]
000000000013f124	rev64.2s	v0, v0
000000000013f128	stur	d0, [x0, #0x14]
000000000013f12c	ldur	d0, [x0, #0x24]
000000000013f130	rev64.2s	v0, v0
000000000013f134	stur	d0, [x0, #0x24]
000000000013f138	ret
```

