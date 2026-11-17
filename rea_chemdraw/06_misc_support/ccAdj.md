# 类反汇编规范：`ccAdj`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：45

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccAdj::GetStoichiometryOfFrag(int) const` | 19 | Medium |
| `ccAdj::GetAtomsInAtomsFrag(int) const` | 13 | Medium |
| `ccAdj::Path_AA(int) const` | 102 | Complex |
| `ccAdj::ccAdj(ccMolecule const&, ccErr**, ccErr**, ccMolecule::CtOptions, bool&)` | 600 | Complex |
| `ccAdj::NormalizeAtomType(int)` | 41 | Complex |
| `ccAdj::IncreaseAtomCapacity(int)` | 55 | Complex |
| `ccAdj::ccAdj(ccMolecule const&, ccErr**, ccErr**, ccMolecule::CtOptions, bool&)` | 1 | Trivial/Inline |
| `ccAdj::ccAdj(ccAdj const&, ccMolecule const*)` | 138 | Complex |
| `ccAdj::GetAlpha(bool) const` | 34 | Complex |
| `ccAdj::ccAdj(ccAdj const&, ccMolecule const*)` | 1 | Trivial/Inline |
| `ccAdj::~ccAdj()` | 61 | Complex |
| `ccAdj::~ccAdj()` | 1 | Trivial/Inline |
| `ccAdj::~ccAdj()` | 5 | Medium |
| `ccAdj::GetRingInfo(ccRingInfo::PerceptionType) const` | 27 | Medium |
| `ccAdj::CloneRingInfo(ccRingInfo const&)` | 26 | Medium |
| `ccAdj::GetFragInfo() const` | 21 | Medium |
| `ccAdj::OnChangeParent(ccMolecule const*)` | 8 | Medium |
| `ccAdj::FindBond(int, int) const` | 25 | Medium |
| `ccAdj::Alpha_AA(int) const` | 54 | Complex |
| `ccAdj::Alpha_AB(int) const` | 54 | Complex |
| `ccAdj::Alpha_BA(int) const` | 47 | Complex |
| `ccAdj::Alpha_BB(int) const` | 66 | Complex |
| `ccAdj::JoiningAtoms(ccSet const&) const` | 85 | Complex |
| `ccAdj::JoiningBonds(ccSet const&) const` | 154 | Complex |
| `ccAdj::HasIncidentMultipleBond(int) const` | 43 | Complex |
| `ccAdj::DeduceSimplifiedUnsaturationByBondAttachment(int) const` | 114 | Complex |
| `ccAdj::HasDegenerateCoordinates() const` | 62 | Complex |
| `ccAdj::HasZCoordinates() const` | 40 | Complex |
| `ccAdj::AtomsAreConnected(ccSet const&) const` | 68 | Complex |
| `ccAdj::Path_AA(int, ccSet const&) const` | 40 | Complex |
| `ccAdj::BondsAreConnected(ccSet const&) const` | 77 | Complex |
| `ccAdj::Path_BB(int, ccSet const&) const` | 100 | Complex |
| `ccAdj::AtomsAndBondsAreConnected(ccSet const&, ccSet const&) const` | 16 | Medium |
| `ccAdj::RogueAtoms(ccSet const&, ccSet const&) const` | 42 | Complex |
| `ccAdj::AtomsConnectedByBonds(int, ccSet const&) const` | 30 | Medium |
| `ccAdj::Path_AA(int, ccSet const&, ccSet const&) const` | 117 | Complex |
| `ccAdj::IsExplicitHydrogen(int) const` | 46 | Complex |
| `ccAdj::FollowUnbranchingChain_AA(int, int, ccSet&, ccSet&, ccSet const*, ccSet const*) const` | 98 | Complex |
| `ccAdj::Path_AA(ccSet const&, ccSet const&) const` | 36 | Complex |
| `ccAdj::Path_BB(int) const` | 89 | Complex |
| `ccAdj::Path_BB(int, ccSet const&, ccSet const&) const` | 155 | Complex |
| `ccAdj::GetVarAttachAtoms(std::__1::map<int, ccVarAttachAtom const*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccVarAttachAtom const*>>>&, ccSet const*) const` | 68 | Complex |
| `ccAdj::Path_AA_WithAltNodes(int, ccSet const*) const` | 305 | Complex |
| `ccAdj::FindPath_AA(int, int, std::__1::vector<int, std::__1::allocator<int>>&, ccSet const*) const` | 215 | Complex |
| `ccAdj::IsBondedToIndeterminateAtom(int) const` | 47 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccAdj::ccAdj(ccMolecule const&, ccErr**, ccErr**, ccMolecule::CtOptions, bool&)`

- **符号原名**：`__ZN5ccAdjC2ERK10ccMoleculePP5ccErrS5_NS0_9CtOptionsERb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：600 行

```asm
00000000003a7a90	sub	sp, sp, #0x130
00000000003a7a94	stp	x28, x27, [sp, #0xd0]
00000000003a7a98	stp	x26, x25, [sp, #0xe0]
00000000003a7a9c	stp	x24, x23, [sp, #0xf0]
00000000003a7aa0	stp	x22, x21, [sp, #0x100]
00000000003a7aa4	stp	x20, x19, [sp, #0x110]
00000000003a7aa8	stp	x29, x30, [sp, #0x120]
00000000003a7aac	add	x29, sp, #0x120
00000000003a7ab0	mov	x20, x5
00000000003a7ab4	mov	x22, x4
00000000003a7ab8	mov	x23, x3
00000000003a7abc	mov	x24, x2
00000000003a7ac0	mov	x21, x1
00000000003a7ac4	mov	x19, x0
00000000003a7ac8	bl	__ZN8ccObjectC2Ev
00000000003a7acc	adrp	x8, 1568 ; 0x9c7000
00000000003a7ad0	add	x8, x8, #0xb48
00000000003a7ad4	str	x8, [x0]
00000000003a7ad8	str	x21, [x0, #0x18]
00000000003a7adc	mov	w8, #0x1
00000000003a7ae0	strb	w8, [x0, #0x28]
00000000003a7ae4	str	w22, [sp, #0x4c]
00000000003a7ae8	and	w8, w22, #0x1
00000000003a7aec	strb	w8, [x0, #0x29]
00000000003a7af0	str	x20, [x0, #0x30]
00000000003a7af4	ldr	x8, [x21]
00000000003a7af8	ldr	x8, [x8, #0x130]
00000000003a7afc	mov	x0, x21
00000000003a7b00	blr	x8
00000000003a7b04	add	x8, x19, #0x38
00000000003a7b08	sxtw	x1, w0
00000000003a7b0c	str	x8, [sp, #0x38]
00000000003a7b10	mov	x0, x8
00000000003a7b14	bl	__ZNSt3__16vectorIN5ccAdj5AtchsENS_9allocatorIS2_EEEC2Em
00000000003a7b18	strh	wzr, [x19, #0x50]
00000000003a7b1c	ldr	x8, [x21]
00000000003a7b20	ldr	x8, [x8, #0x130]
00000000003a7b24	mov	x0, x21
00000000003a7b28	blr	x8
00000000003a7b2c	mov	x1, x0
00000000003a7b30	add	x0, x19, #0x58
00000000003a7b34	str	x0, [sp, #0x40]
00000000003a7b38	bl	__ZN5ccSetC1Ei
00000000003a7b3c	str	xzr, [x19, #0xd0]
00000000003a7b40	movi.2d	v0, #0000000000000000
00000000003a7b44	stp	q0, q0, [x19, #0xb0]
00000000003a7b48	ldr	x25, [x19, #0x18]
00000000003a7b4c	ldr	x8, [x19, #0x30]
00000000003a7b50	strb	wzr, [x8]
00000000003a7b54	ldr	x8, [x25]
00000000003a7b58	ldr	x8, [x8, #0x130]
00000000003a7b5c	mov	x0, x25
00000000003a7b60	blr	x8
00000000003a7b64	str	w0, [x19, #0x20]
00000000003a7b68	ldr	x8, [x25]
00000000003a7b6c	ldr	x8, [x8, #0x138]
00000000003a7b70	mov	x0, x25
00000000003a7b74	blr	x8
00000000003a7b78	mov	x22, x0
00000000003a7b7c	str	w0, [x19, #0x24]
00000000003a7b80	stur	xzr, [x29, #-0x60]
00000000003a7b84	ldr	w20, [x19, #0x20]
00000000003a7b88	tbnz	w20, #0x1f, 0x3a7e48
00000000003a7b8c	tbnz	w22, #0x1f, 0x3a7e6c
00000000003a7b90	str	x23, [sp, #0x30]
00000000003a7b94	bl	__Z11csGetPTablev
00000000003a7b98	ldrb	w8, [x0, #0x51]
00000000003a7b9c	cbnz	w8, 0x3a7bb0
00000000003a7ba0	ldp	x8, x9, [x0, #0x8]
00000000003a7ba4	cmp	x8, x9
00000000003a7ba8	b.ne	0x3a7bb0
00000000003a7bac	bl	__ZN2cs15csPeriodicTable11LoadDefaultEv
00000000003a7bb0	ldr	w8, [x19, #0x20]
00000000003a7bb4	cmp	w8, #0x1
00000000003a7bb8	b.lt	0x3a7ebc
00000000003a7bbc	mov	x26, #0x0
00000000003a7bc0	mov	w23, #0x1
00000000003a7bc4	mov	w21, #0x409
00000000003a7bc8	adrp	x28, 1614 ; 0x9f5000
00000000003a7bcc	add	x28, x28, #0x780
00000000003a7bd0	ldr	x8, [x25]
00000000003a7bd4	ldr	x8, [x8, #0x198]
00000000003a7bd8	mov	x0, x25
00000000003a7bdc	mov	x1, x26
00000000003a7be0	blr	x8
00000000003a7be4	cbz	x0, 0x3a7ca8
00000000003a7be8	ldr	x8, [x25]
00000000003a7bec	ldr	x8, [x8, #0x198]
00000000003a7bf0	mov	x0, x25
00000000003a7bf4	mov	x1, x26
00000000003a7bf8	blr	x8
00000000003a7bfc	mov	x27, x0
00000000003a7c00	mov	x0, x19
00000000003a7c04	mov	x1, x26
00000000003a7c08	bl	__ZN5ccAdj17NormalizeAtomTypeEi
00000000003a7c0c	ldr	w22, [x27, #0x14]
00000000003a7c10	sub	w8, w22, #0x1
00000000003a7c14	cmp	w8, #0x76
00000000003a7c18	b.lo	0x3a7dfc
00000000003a7c1c	sub	w8, w22, #0xe6
00000000003a7c20	cmp	w8, #0xa
00000000003a7c24	lsl	w8, w23, w8
00000000003a7c28	and	w8, w8, w21
00000000003a7c2c	ccmp	w8, #0x0, #0x4, ls
00000000003a7c30	b.eq	0x3a7c44
00000000003a7c34	ldr	x0, [sp, #0x40]
00000000003a7c38	mov	x1, x26
00000000003a7c3c	mov	w2, #0x1
00000000003a7c40	bl	__ZN5ccSet6SetMemEib
00000000003a7c44	mov	x0, x28
00000000003a7c48	mov	x1, x22
00000000003a7c4c	bl	__ZNK15ccPeriodicTable13ElementExistsEi
00000000003a7c50	tbnz	w0, #0x0, 0x3a7dfc
00000000003a7c54	ldrb	w8, [x19, #0x29]
00000000003a7c58	cbz	w8, 0x3a8258
00000000003a7c5c	mov	w0, #0x60
00000000003a7c60	bl	0x889298 ; symbol stub for: __Znwm
00000000003a7c64	mov	x20, x0
00000000003a7c68	stp	x26, x22, [sp]
00000000003a7c6c	mov	w1, #0x7df
00000000003a7c70	bl	__ZN5ccErrC1Eiz
00000000003a7c74	mov	x0, x20
00000000003a7c78	mov	w1, #0x9
00000000003a7c7c	mov	w2, #0x8
00000000003a7c80	bl	__Z15ccShowAndDeleteP5ccErrj10ccFlowType
00000000003a7c84	cmp	w0, #0x8
00000000003a7c88	b.ne	0x3a8258
00000000003a7c8c	ldr	x8, [x27, #0x50]
00000000003a7c90	cbz	x8, 0x3a7d1c
00000000003a7c94	ldrsb	w9, [x8, #0x17]
00000000003a7c98	tbnz	w9, #0x1f, 0x3a7d14
00000000003a7c9c	and	x8, x9, #0xff
00000000003a7ca0	cbnz	x8, 0x3a7dec
00000000003a7ca4	b	0x3a7d1c
00000000003a7ca8	strb	w23, [x19, #0x51]
00000000003a7cac	ldr	w8, [sp, #0x4c]
00000000003a7cb0	tbnz	w8, #0x1, 0x3a7dfc
00000000003a7cb4	mov	w0, #0x60
00000000003a7cb8	bl	0x889298 ; symbol stub for: __Znwm
00000000003a7cbc	mov	x27, x0
00000000003a7cc0	str	x26, [sp]
00000000003a7cc4	adrp	x1, 1408 ; 0x927000
00000000003a7cc8	add	x1, x1, #0xf82 ; literal pool for: ".e.Atom %d is missing from connection table"
00000000003a7ccc	bl	__ZN5ccErrC1EPKcz
00000000003a7cd0	ldrb	w8, [x19, #0x29]
00000000003a7cd4	cbz	w8, 0x3a8280
00000000003a7cd8	movi	d0, #0000000000000000
00000000003a7cdc	movi	d1, #0000000000000000
00000000003a7ce0	movi	d2, #0000000000000000
00000000003a7ce4	mov	w0, #0x6
00000000003a7ce8	bl	__ZN10ccMolecule8MakeAtomEiddd
00000000003a7cec	ldr	x8, [x25, #0xe0]
00000000003a7cf0	str	x0, [x8, x26, lsl #3]
00000000003a7cf4	ldr	x8, [x19, #0x30]
00000000003a7cf8	strb	w23, [x8]
00000000003a7cfc	ldur	x8, [x29, #-0x60]
00000000003a7d00	cbnz	x8, 0x3a7be8
00000000003a7d04	sub	x0, x29, #0x60
00000000003a7d08	mov	x1, x27
00000000003a7d0c	bl	__Z6SetFREPP5ccErrS0_
00000000003a7d10	b	0x3a7be8
00000000003a7d14	ldr	x8, [x8, #0x8]
00000000003a7d18	cbnz	x8, 0x3a7dec
00000000003a7d1c	add	x0, sp, #0x68
00000000003a7d20	adrp	x1, 1393 ; 0x918000
00000000003a7d24	add	x1, x1, #0xe79 ; literal pool for: "?"
00000000003a7d28	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003a7d2c	add	x8, sp, #0x50
00000000003a7d30	mov	x0, x22
00000000003a7d34	mov	x1, #0x0
00000000003a7d38	bl	__ZN2cs8NumToStrEiPKc
00000000003a7d3c	ldrb	w8, [sp, #0x67]
00000000003a7d40	sxtb	w9, w8
00000000003a7d44	ldp	x10, x11, [sp, #0x50]
00000000003a7d48	cmp	w9, #0x0
00000000003a7d4c	add	x9, sp, #0x50
00000000003a7d50	csel	x1, x10, x9, lt
00000000003a7d54	csel	x2, x11, x8, lt
00000000003a7d58	add	x0, sp, #0x68
00000000003a7d5c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000003a7d60	ldr	q0, [x0]
00000000003a7d64	ldr	x8, [x0, #0x10]
00000000003a7d68	str	x8, [sp, #0x90]
00000000003a7d6c	str	q0, [sp, #0x80]
00000000003a7d70	stp	xzr, xzr, [x0, #0x8]
00000000003a7d74	str	xzr, [x0]
00000000003a7d78	add	x0, sp, #0x80
00000000003a7d7c	adrp	x1, 1393 ; 0x918000
00000000003a7d80	add	x1, x1, #0xe79 ; literal pool for: "?"
00000000003a7d84	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000003a7d88	ldr	q0, [x0]
00000000003a7d8c	ldr	x8, [x0, #0x10]
00000000003a7d90	stur	x8, [x29, #-0x70]
00000000003a7d94	stur	q0, [x29, #-0x80]
00000000003a7d98	stp	xzr, xzr, [x0, #0x8]
00000000003a7d9c	str	xzr, [x0]
00000000003a7da0	sub	x1, x29, #0x80
00000000003a7da4	mov	x0, x27
00000000003a7da8	bl	__ZN6ccAtom8SetLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003a7dac	ldursb	w8, [x29, #-0x69]
00000000003a7db0	tbz	w8, #0x1f, 0x3a7dbc
00000000003a7db4	ldur	x0, [x29, #-0x80]
00000000003a7db8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a7dbc	ldrsb	w8, [sp, #0x97]
00000000003a7dc0	tbz	w8, #0x1f, 0x3a7dcc
00000000003a7dc4	ldr	x0, [sp, #0x80]
00000000003a7dc8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a7dcc	ldrsb	w8, [sp, #0x67]
00000000003a7dd0	tbz	w8, #0x1f, 0x3a7ddc
00000000003a7dd4	ldr	x0, [sp, #0x50]
00000000003a7dd8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a7ddc	ldrsb	w8, [sp, #0x7f]
00000000003a7de0	tbz	w8, #0x1f, 0x3a7dec
00000000003a7de4	ldr	x0, [sp, #0x68]
00000000003a7de8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a7dec	mov	w8, #0x6
00000000003a7df0	str	w8, [x27, #0x14]
00000000003a7df4	ldr	x8, [x19, #0x30]
00000000003a7df8	strb	w23, [x8]
00000000003a7dfc	add	x26, x26, #0x1
00000000003a7e00	ldrsw	x8, [x19, #0x20]
00000000003a7e04	cmp	x26, x8
00000000003a7e08	b.lt	0x3a7bd0
00000000003a7e0c	cmp	w8, #0x1
00000000003a7e10	b.lt	0x3a7ebc
00000000003a7e14	and	x9, x8, #0xffffffff
00000000003a7e18	ldp	x0, x10, [sp, #0x30]
00000000003a7e1c	ldr	x10, [x10]
00000000003a7e20	add	x10, x10, #0x18
00000000003a7e24	adrp	x11, 1468 ; 0x963000
00000000003a7e28	ldr	d0, [x11, #0x988]
00000000003a7e2c	stur	d0, [x10, #-0x18]
00000000003a7e30	sub	x11, x10, #0x10
00000000003a7e34	stp	x11, x10, [x10, #0x10]
00000000003a7e38	add	x10, x10, #0x38
00000000003a7e3c	subs	x9, x9, #0x1
00000000003a7e40	b.ne	0x3a7e2c
00000000003a7e44	b	0x3a7ec0
00000000003a7e48	mov	w0, #0x60
00000000003a7e4c	bl	0x889298 ; symbol stub for: __Znwm
00000000003a7e50	mov	x23, x0
00000000003a7e54	adrp	x8, 1408 ; 0x927000
00000000003a7e58	add	x8, x8, #0xf76 ; literal pool for: "atoms"
00000000003a7e5c	stp	x8, x20, [sp]
00000000003a7e60	mov	w1, #0x7dc
00000000003a7e64	bl	__ZN5ccErrC1Eiz
00000000003a7e68	b	0x3a7e8c
00000000003a7e6c	mov	w0, #0x60
00000000003a7e70	bl	0x889298 ; symbol stub for: __Znwm
00000000003a7e74	mov	x23, x0
; ... (truncated 350 instructions)
```

### `ccAdj::Path_AA_WithAltNodes(int, ccSet const*) const`

- **符号原名**：`__ZNK5ccAdj20Path_AA_WithAltNodesEiPK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：305 行

```asm
00000000003ab730	sub	sp, sp, #0x1e0
00000000003ab734	stp	x28, x27, [sp, #0x180]
00000000003ab738	stp	x26, x25, [sp, #0x190]
00000000003ab73c	stp	x24, x23, [sp, #0x1a0]
00000000003ab740	stp	x22, x21, [sp, #0x1b0]
00000000003ab744	stp	x20, x19, [sp, #0x1c0]
00000000003ab748	stp	x29, x30, [sp, #0x1d0]
00000000003ab74c	add	x29, sp, #0x1d0
00000000003ab750	mov	x22, x2
00000000003ab754	mov	x21, x1
00000000003ab758	mov	x20, x0
00000000003ab75c	mov	x19, x8
00000000003ab760	sub	x0, x29, #0xa8
00000000003ab764	mov	w1, #-0x1
00000000003ab768	bl	__ZN5ccSetC1Ei
00000000003ab76c	cbz	x22, 0x3ab78c
00000000003ab770	sub	x0, x29, #0xa8
00000000003ab774	mov	x1, x22
00000000003ab778	bl	__ZN5ccSetaSERKS_
00000000003ab77c	sub	x0, x29, #0xa8
00000000003ab780	mov	x1, x21
00000000003ab784	mov	w2, #0x0
00000000003ab788	bl	__ZN5ccSet6SetMemEib
00000000003ab78c	sub	x2, x29, #0xa8
00000000003ab790	mov	x8, x19
00000000003ab794	mov	x0, x20
00000000003ab798	mov	x1, x21
00000000003ab79c	bl	__ZNK5ccAdj7Path_AAEiRK5ccSet
00000000003ab7a0	sub	x8, x29, #0xc0
00000000003ab7a4	stp	xzr, xzr, [x29, #-0xb8]
00000000003ab7a8	add	x24, x8, #0x8
00000000003ab7ac	stur	x24, [x29, #-0xc0]
00000000003ab7b0	sub	x1, x29, #0xc0
00000000003ab7b4	mov	x0, x20
00000000003ab7b8	mov	x2, #0x0
00000000003ab7bc	bl	__ZNK5ccAdj17GetVarAttachAtomsERNSt3__13mapIiPK15ccVarAttachAtomNS0_4lessIiEENS0_9allocatorINS0_4pairIKiS4_EEEEEEPK5ccSet
00000000003ab7c0	ldur	x8, [x29, #-0xb0]
00000000003ab7c4	cbz	x8, 0x3ab8f4
00000000003ab7c8	ldur	x25, [x29, #-0xc0]
00000000003ab7cc	cmp	x25, x24
00000000003ab7d0	b.eq	0x3ab8f4
00000000003ab7d4	mov	w26, #0x0
00000000003ab7d8	mov	x21, x25
00000000003ab7dc	ldr	x8, [x25, #0x8]
00000000003ab7e0	mov	x9, x25
00000000003ab7e4	cbz	x8, 0x3ab7f8
00000000003ab7e8	mov	x25, x8
00000000003ab7ec	ldr	x8, [x8]
00000000003ab7f0	cbnz	x8, 0x3ab7e8
00000000003ab7f4	b	0x3ab80c
00000000003ab7f8	ldr	x25, [x9, #0x10]
00000000003ab7fc	ldr	x8, [x25]
00000000003ab800	cmp	x8, x9
00000000003ab804	mov	x9, x25
00000000003ab808	b.ne	0x3ab7f8
00000000003ab80c	ldr	w23, [x21, #0x20]
00000000003ab810	ldr	x22, [x21, #0x28]
00000000003ab814	mov	x0, x19
00000000003ab818	mov	x1, x23
00000000003ab81c	bl	__ZNK5ccSet5IsMemEi
00000000003ab820	add	x22, x22, #0x60
00000000003ab824	cbz	w0, 0x3ab898
00000000003ab828	sub	x0, x29, #0xa8
00000000003ab82c	mov	x1, x19
00000000003ab830	bl	__ZN5ccSetpLERKS_
00000000003ab834	mov	x0, x22
00000000003ab838	mov	w1, #-0x1
00000000003ab83c	bl	__ZNK5ccSet7NextMemEi
00000000003ab840	mov	x23, x0
00000000003ab844	cmn	w23, #0x1
00000000003ab848	b.eq	0x3ab8d0
00000000003ab84c	mov	x0, x19
00000000003ab850	mov	x1, x23
00000000003ab854	bl	__ZNK5ccSet5IsMemEi
00000000003ab858	tbnz	w0, #0x0, 0x3ab884
00000000003ab85c	add	x8, sp, #0xb8
00000000003ab860	sub	x2, x29, #0xa8
00000000003ab864	mov	x0, x20
00000000003ab868	mov	x1, x23
00000000003ab86c	bl	__ZNK5ccAdj7Path_AAEiRK5ccSet
00000000003ab870	add	x1, sp, #0xb8
00000000003ab874	mov	x0, x19
00000000003ab878	bl	__ZN5ccSetpLERKS_
00000000003ab87c	add	x0, sp, #0xb8
00000000003ab880	bl	__ZN5ccSetD1Ev
00000000003ab884	mov	x0, x22
00000000003ab888	mov	x1, x23
00000000003ab88c	bl	__ZNK5ccSet7NextMemEi
00000000003ab890	mov	x23, x0
00000000003ab894	b	0x3ab844
00000000003ab898	mov	x0, x19
00000000003ab89c	mov	x1, x22
00000000003ab8a0	bl	__ZNK5ccSet10IntersectsERKS_
00000000003ab8a4	cbz	w0, 0x3ab8e8
00000000003ab8a8	add	x8, sp, #0xb8
00000000003ab8ac	sub	x2, x29, #0xa8
00000000003ab8b0	mov	x0, x20
00000000003ab8b4	mov	x1, x23
00000000003ab8b8	bl	__ZNK5ccAdj7Path_AAEiRK5ccSet
00000000003ab8bc	add	x1, sp, #0xb8
00000000003ab8c0	mov	x0, x19
00000000003ab8c4	bl	__ZN5ccSetpLERKS_
00000000003ab8c8	add	x0, sp, #0xb8
00000000003ab8cc	bl	__ZN5ccSetD1Ev
00000000003ab8d0	sub	x0, x29, #0xc0
00000000003ab8d4	mov	x1, x21
00000000003ab8d8	bl	__ZNSt3__16__treeINS_12__value_typeIiPK15ccVarAttachAtomEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE21__remove_node_pointerEPNS_11__tree_nodeIS5_PvEE
00000000003ab8dc	mov	x0, x21
00000000003ab8e0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003ab8e4	mov	w26, #0x1
00000000003ab8e8	cmp	x25, x24
00000000003ab8ec	b.ne	0x3ab7d8
00000000003ab8f0	tbnz	w26, #0x0, 0x3ab7c8
00000000003ab8f4	add	x1, x20, #0x58
00000000003ab8f8	add	x0, sp, #0xb8
00000000003ab8fc	bl	__ZN5ccSetC1ERKS_
00000000003ab900	add	x0, sp, #0xb8
00000000003ab904	mov	w1, #-0x1
00000000003ab908	bl	__ZNK5ccSet7NextMemEi
00000000003ab90c	mov	x21, x0
00000000003ab910	cmn	w21, #0x1
00000000003ab914	b.eq	0x3ab960
00000000003ab918	ldr	x0, [x20, #0x18]
00000000003ab91c	ldr	x8, [x0]
00000000003ab920	ldr	x8, [x8, #0x198]
00000000003ab924	mov	x1, x21
00000000003ab928	blr	x8
00000000003ab92c	ldr	x8, [x0]
00000000003ab930	ldr	x8, [x8, #0x40]
00000000003ab934	blr	x8
00000000003ab938	tbnz	w0, #0x0, 0x3ab94c
00000000003ab93c	add	x0, sp, #0xb8
00000000003ab940	mov	x1, x21
00000000003ab944	mov	w2, #0x0
00000000003ab948	bl	__ZN5ccSet6SetMemEib
00000000003ab94c	add	x0, sp, #0xb8
00000000003ab950	mov	x1, x21
00000000003ab954	bl	__ZNK5ccSet7NextMemEi
00000000003ab958	mov	x21, x0
00000000003ab95c	b	0x3ab910
00000000003ab960	add	x0, sp, #0xb8
00000000003ab964	mov	w1, #-0x1
00000000003ab968	bl	__ZNK5ccSet7NextMemEi
00000000003ab96c	mov	x21, x0
00000000003ab970	mov	w25, #0x0
00000000003ab974	cmn	w21, #0x1
00000000003ab978	b.eq	0x3abb04
00000000003ab97c	ldr	x0, [x20, #0x18]
00000000003ab980	ldr	x8, [x0]
00000000003ab984	ldr	x8, [x8, #0x198]
00000000003ab988	mov	x1, x21
00000000003ab98c	blr	x8
00000000003ab990	mov	x22, x0
00000000003ab994	add	x0, sp, #0x60
00000000003ab998	mov	w1, #-0x1
00000000003ab99c	bl	__ZN5ccSetC1Ei
00000000003ab9a0	add	x22, x22, #0x60
00000000003ab9a4	mov	x0, x22
00000000003ab9a8	mov	w1, #-0x1
00000000003ab9ac	bl	__ZNK5ccSet7NextMemEi
00000000003ab9b0	mov	x23, x0
00000000003ab9b4	cmn	w23, #0x1
00000000003ab9b8	b.eq	0x3aba08
00000000003ab9bc	ldr	x0, [x20, #0x18]
00000000003ab9c0	ldr	x8, [x0]
00000000003ab9c4	ldr	x8, [x8, #0x1a8]
00000000003ab9c8	mov	x1, x23
00000000003ab9cc	blr	x8
00000000003ab9d0	mov	x24, x0
00000000003ab9d4	ldr	w1, [x0, #0x14]
00000000003ab9d8	add	x0, sp, #0x60
00000000003ab9dc	mov	w2, #0x1
00000000003ab9e0	bl	__ZN5ccSet6SetMemEib
00000000003ab9e4	ldr	w1, [x24, #0x18]
00000000003ab9e8	add	x0, sp, #0x60
00000000003ab9ec	mov	w2, #0x1
00000000003ab9f0	bl	__ZN5ccSet6SetMemEib
00000000003ab9f4	mov	x0, x22
00000000003ab9f8	mov	x1, x23
00000000003ab9fc	bl	__ZNK5ccSet7NextMemEi
00000000003aba00	mov	x23, x0
00000000003aba04	b	0x3ab9b4
00000000003aba08	mov	x0, x19
00000000003aba0c	mov	x1, x21
00000000003aba10	bl	__ZNK5ccSet5IsMemEi
00000000003aba14	cbz	w0, 0x3aba88
00000000003aba18	sub	x0, x29, #0xa8
00000000003aba1c	mov	x1, x19
00000000003aba20	bl	__ZN5ccSetpLERKS_
00000000003aba24	add	x0, sp, #0x60
00000000003aba28	mov	w1, #-0x1
00000000003aba2c	bl	__ZNK5ccSet7NextMemEi
00000000003aba30	mov	x22, x0
00000000003aba34	cmn	w22, #0x1
00000000003aba38	b.eq	0x3abad4
00000000003aba3c	mov	x0, x19
00000000003aba40	mov	x1, x22
00000000003aba44	bl	__ZNK5ccSet5IsMemEi
00000000003aba48	tbnz	w0, #0x0, 0x3aba74
00000000003aba4c	add	x8, sp, #0x8
00000000003aba50	sub	x2, x29, #0xa8
00000000003aba54	mov	x0, x20
00000000003aba58	mov	x1, x22
00000000003aba5c	bl	__ZNK5ccAdj7Path_AAEiRK5ccSet
00000000003aba60	add	x1, sp, #0x8
00000000003aba64	mov	x0, x19
00000000003aba68	bl	__ZN5ccSetpLERKS_
00000000003aba6c	add	x0, sp, #0x8
00000000003aba70	bl	__ZN5ccSetD1Ev
00000000003aba74	add	x0, sp, #0x60
00000000003aba78	mov	x1, x22
00000000003aba7c	bl	__ZNK5ccSet7NextMemEi
00000000003aba80	mov	x22, x0
00000000003aba84	b	0x3aba34
00000000003aba88	add	x0, sp, #0x60
00000000003aba8c	mov	x1, x19
00000000003aba90	bl	__ZNK5ccSet10IntersectsERKS_
00000000003aba94	cbz	w0, 0x3abae8
00000000003aba98	add	x8, sp, #0x8
00000000003aba9c	sub	x2, x29, #0xa8
00000000003abaa0	mov	x0, x20
00000000003abaa4	mov	x1, x21
00000000003abaa8	bl	__ZNK5ccAdj7Path_AAEiRK5ccSet
00000000003abaac	add	x1, sp, #0x8
00000000003abab0	mov	x0, x19
00000000003abab4	bl	__ZN5ccSetpLERKS_
00000000003abab8	add	x0, sp, #0x8
00000000003ababc	bl	__ZN5ccSetD1Ev
00000000003abac0	add	x0, sp, #0xb8
00000000003abac4	mov	x1, x21
00000000003abac8	mov	w2, #0x0
00000000003abacc	bl	__ZN5ccSet6SetMemEib
00000000003abad0	b	0x3abae4
00000000003abad4	add	x0, sp, #0xb8
00000000003abad8	mov	x1, x21
00000000003abadc	mov	w2, #0x0
00000000003abae0	bl	__ZN5ccSet6SetMemEib
00000000003abae4	mov	w25, #0x1
00000000003abae8	add	x0, sp, #0x60
00000000003abaec	bl	__ZN5ccSetD1Ev
00000000003abaf0	add	x0, sp, #0xb8
00000000003abaf4	mov	x1, x21
00000000003abaf8	bl	__ZNK5ccSet7NextMemEi
00000000003abafc	mov	x21, x0
00000000003abb00	b	0x3ab974
00000000003abb04	tbnz	w25, #0x0, 0x3ab960
00000000003abb08	add	x0, sp, #0xb8
00000000003abb0c	bl	__ZN5ccSetD1Ev
00000000003abb10	ldur	x1, [x29, #-0xb8]
00000000003abb14	sub	x0, x29, #0xc0
; ... (truncated 55 instructions)
```

### `ccAdj::FindPath_AA(int, int, std::__1::vector<int, std::__1::allocator<int>>&, ccSet const*) const`

- **符号原名**：`__ZNK5ccAdj11FindPath_AAEiiRNSt3__16vectorIiNS0_9allocatorIiEEEEPK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：215 行

```asm
00000000003abbf4	sub	sp, sp, #0x1e0
00000000003abbf8	stp	x28, x27, [sp, #0x180]
00000000003abbfc	stp	x26, x25, [sp, #0x190]
00000000003abc00	stp	x24, x23, [sp, #0x1a0]
00000000003abc04	stp	x22, x21, [sp, #0x1b0]
00000000003abc08	stp	x20, x19, [sp, #0x1c0]
00000000003abc0c	stp	x29, x30, [sp, #0x1d0]
00000000003abc10	add	x29, sp, #0x1d0
00000000003abc14	mov	x23, x4
00000000003abc18	mov	x19, x3
00000000003abc1c	mov	x21, x2
00000000003abc20	mov	x22, x1
00000000003abc24	mov	x20, x0
00000000003abc28	ldr	x8, [x3]
00000000003abc2c	str	x8, [x3, #0x8]
00000000003abc30	sub	x24, x29, #0xb0
00000000003abc34	sub	x0, x29, #0xb0
00000000003abc38	mov	w1, #-0x1
00000000003abc3c	bl	__ZN5ccSetC1Ei
00000000003abc40	cmp	x23, #0x0
00000000003abc44	csel	x23, x24, x23, eq
00000000003abc48	mov	x0, x20
00000000003abc4c	mov	x1, x22
00000000003abc50	bl	__ZNK5ccAdj19GetAtomsInAtomsFragEi
00000000003abc54	mov	x24, x0
00000000003abc58	mov	x1, x21
00000000003abc5c	bl	__ZNK5ccSet5IsMemEi
00000000003abc60	tbz	w0, #0x0, 0x3abea8
00000000003abc64	stp	xzr, xzr, [x29, #-0xc8]
00000000003abc68	stur	xzr, [x29, #-0xb8]
00000000003abc6c	ldr	w0, [x24, #0x54]
00000000003abc70	tbz	w0, #0x1f, 0x3abc80
00000000003abc74	mov	x0, x24
00000000003abc78	bl	__ZNK5ccSet14CountTotalBitsEv
00000000003abc7c	str	w0, [x24, #0x54]
00000000003abc80	add	w8, w0, w0, lsl #1
00000000003abc84	add	w9, w8, #0x3
00000000003abc88	cmp	w8, #0x0
00000000003abc8c	csel	w8, w9, w8, lt
00000000003abc90	sbfx	x1, x8, #2, #30
00000000003abc94	sub	x0, x29, #0xc8
00000000003abc98	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE7reserveEm
00000000003abc9c	ldr	w1, [x20, #0x20]
00000000003abca0	add	x0, sp, #0xb0
00000000003abca4	bl	__ZN5ccSetC1Ei
00000000003abca8	add	x0, sp, #0xb0
00000000003abcac	mov	x1, x22
00000000003abcb0	mov	w2, #0x1
00000000003abcb4	bl	__ZN5ccSet6SetMemEib
00000000003abcb8	add	x8, sp, #0x58
00000000003abcbc	mov	x0, x22
00000000003abcc0	bl	__Z9ccMakeSeti
00000000003abcc4	sub	x0, x29, #0xc8
00000000003abcc8	add	x1, sp, #0x58
00000000003abccc	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE9push_backB8ue170006EOS1_
00000000003abcd0	add	x0, sp, #0x58
00000000003abcd4	bl	__ZN5ccSetD1Ev
00000000003abcd8	mov	w26, #0x38
00000000003abcdc	ldur	x8, [x29, #-0xc0]
00000000003abce0	sub	x0, x8, #0x58
00000000003abce4	mov	x1, x21
00000000003abce8	bl	__ZNK5ccSet5IsMemEi
00000000003abcec	tbnz	w0, #0x0, 0x3abdd0
00000000003abcf0	add	x0, sp, #0x58
00000000003abcf4	mov	w1, #-0x1
00000000003abcf8	bl	__ZN5ccSetC1Ei
00000000003abcfc	ldur	x8, [x29, #-0xc0]
00000000003abd00	sub	x0, x8, #0x58
00000000003abd04	mov	w1, #-0x1
00000000003abd08	bl	__ZNK5ccSet7NextMemEi
00000000003abd0c	mov	x24, x0
00000000003abd10	cmn	w24, #0x1
00000000003abd14	b.eq	0x3abda0
00000000003abd18	ldr	x8, [x20, #0x38]
00000000003abd1c	smull	x9, w24, w26
00000000003abd20	ldr	w9, [x8, x9]
00000000003abd24	cmp	w9, #0x1
00000000003abd28	b.lt	0x3abd88
00000000003abd2c	mov	x27, #0x0
00000000003abd30	sxtw	x28, w24
00000000003abd34	smaddl	x8, w28, w26, x8
00000000003abd38	ldr	x8, [x8, #0x28]
00000000003abd3c	ldr	w25, [x8, x27, lsl #2]
00000000003abd40	add	x0, sp, #0xb0
00000000003abd44	mov	x1, x25
00000000003abd48	bl	__ZNK5ccSet5IsMemEi
00000000003abd4c	tbnz	w0, #0x0, 0x3abd70
00000000003abd50	mov	x0, x23
00000000003abd54	mov	x1, x25
00000000003abd58	bl	__ZNK5ccSet5IsMemEi
00000000003abd5c	tbnz	w0, #0x0, 0x3abd70
00000000003abd60	add	x0, sp, #0x58
00000000003abd64	mov	x1, x25
00000000003abd68	mov	w2, #0x1
00000000003abd6c	bl	__ZN5ccSet6SetMemEib
00000000003abd70	add	x27, x27, #0x1
00000000003abd74	ldr	x8, [x20, #0x38]
00000000003abd78	smull	x9, w28, w26
00000000003abd7c	ldrsw	x9, [x8, x9]
00000000003abd80	cmp	x27, x9
00000000003abd84	b.lt	0x3abd34
00000000003abd88	ldur	x8, [x29, #-0xc0]
00000000003abd8c	sub	x0, x8, #0x58
00000000003abd90	mov	x1, x24
00000000003abd94	bl	__ZNK5ccSet7NextMemEi
00000000003abd98	mov	x24, x0
00000000003abd9c	b	0x3abd10
00000000003abda0	sub	x0, x29, #0xc8
00000000003abda4	add	x1, sp, #0x58
00000000003abda8	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
00000000003abdac	add	x0, sp, #0xb0
00000000003abdb0	add	x1, sp, #0x58
00000000003abdb4	bl	__ZN5ccSetpLERKS_
00000000003abdb8	ldr	w24, [sp, #0xa8]
00000000003abdbc	add	x0, sp, #0x58
00000000003abdc0	bl	__ZN5ccSetD1Ev
00000000003abdc4	cmn	w24, #0x1
00000000003abdc8	b.ne	0x3abcdc
00000000003abdcc	b	0x3abe90
00000000003abdd0	ldp	x9, x8, [x29, #-0xc8]
00000000003abdd4	sub	x8, x8, x9
00000000003abdd8	asr	x8, x8, #3
00000000003abddc	mov	x9, #0x8ba3
00000000003abde0	movk	x9, #0xba2e, lsl #16
00000000003abde4	movk	x9, #0xa2e8, lsl #32
00000000003abde8	movk	x9, #0x2e8b, lsl #48
00000000003abdec	mul	x23, x8, x9
00000000003abdf0	sxtw	x1, w23
00000000003abdf4	mov	x0, x19
00000000003abdf8	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEm
00000000003abdfc	ldr	x8, [x19]
00000000003abe00	str	w22, [x8]
00000000003abe04	ldr	x8, [x19, #0x8]
00000000003abe08	stur	w21, [x8, #-0x4]
00000000003abe0c	cmp	w23, #0x3
00000000003abe10	b.lt	0x3abe90
00000000003abe14	sub	w21, w23, #0x2
00000000003abe18	mov	w8, #0x58
00000000003abe1c	umull	x22, w21, w8
00000000003abe20	ldur	x23, [x29, #-0xc8]
00000000003abe24	ldr	x8, [x19]
00000000003abe28	add	x8, x8, x21, lsl #2
00000000003abe2c	ldr	w1, [x8, #0x4]
00000000003abe30	mov	x8, sp
00000000003abe34	mov	x0, x20
00000000003abe38	bl	__ZNK5ccAdj8Alpha_AAEi
00000000003abe3c	add	x0, x23, x22
00000000003abe40	add	x8, sp, #0x58
00000000003abe44	mov	x1, sp
00000000003abe48	bl	__ZNK5ccSetanERKS_
00000000003abe4c	mov	x0, sp
00000000003abe50	bl	__ZN5ccSetD1Ev
00000000003abe54	add	x0, sp, #0x58
00000000003abe58	mov	w1, #-0x1
00000000003abe5c	bl	__ZNK5ccSet7NextMemEi
00000000003abe60	ldr	x8, [x19]
00000000003abe64	str	w0, [x8, x21, lsl #2]
00000000003abe68	ldr	w8, [sp, #0xac]
00000000003abe6c	tbz	w8, #0x1f, 0x3abe7c
00000000003abe70	add	x0, sp, #0x58
00000000003abe74	bl	__ZNK5ccSet14CountTotalBitsEv
00000000003abe78	str	w0, [sp, #0xac]
00000000003abe7c	add	x0, sp, #0x58
00000000003abe80	bl	__ZN5ccSetD1Ev
00000000003abe84	sub	x22, x22, #0x58
00000000003abe88	subs	x21, x21, #0x1
00000000003abe8c	b.gt	0x3abe20
00000000003abe90	add	x0, sp, #0xb0
00000000003abe94	bl	__ZN5ccSetD1Ev
00000000003abe98	sub	x8, x29, #0xc8
00000000003abe9c	str	x8, [sp, #0xb0]
00000000003abea0	add	x0, sp, #0xb0
00000000003abea4	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000003abea8	sub	x0, x29, #0xb0
00000000003abeac	bl	__ZN5ccSetD1Ev
00000000003abeb0	ldp	x29, x30, [sp, #0x1d0]
00000000003abeb4	ldp	x20, x19, [sp, #0x1c0]
00000000003abeb8	ldp	x22, x21, [sp, #0x1b0]
00000000003abebc	ldp	x24, x23, [sp, #0x1a0]
00000000003abec0	ldp	x26, x25, [sp, #0x190]
00000000003abec4	ldp	x28, x27, [sp, #0x180]
00000000003abec8	add	sp, sp, #0x1e0
00000000003abecc	ret
00000000003abed0	b	0x3abf0c
00000000003abed4	b	0x3abf1c
00000000003abed8	b	0x3abf0c
00000000003abedc	b	0x3abf0c
00000000003abee0	b	0x3abee4
00000000003abee4	mov	x19, x0
00000000003abee8	b	0x3abf30
00000000003abeec	mov	x19, x0
00000000003abef0	b	0x3abf40
00000000003abef4	mov	x19, x0
00000000003abef8	mov	x0, sp
00000000003abefc	b	0x3abf24
00000000003abf00	b	0x3abf0c
00000000003abf04	b	0x3abf1c
00000000003abf08	b	0x3abf0c
00000000003abf0c	mov	x19, x0
00000000003abf10	b	0x3abf28
00000000003abf14	b	0x3abf1c
00000000003abf18	b	0x3abf1c
00000000003abf1c	mov	x19, x0
00000000003abf20	add	x0, sp, #0x58
00000000003abf24	bl	__ZN5ccSetD1Ev
00000000003abf28	add	x0, sp, #0xb0
00000000003abf2c	bl	__ZN5ccSetD1Ev
00000000003abf30	sub	x8, x29, #0xc8
00000000003abf34	str	x8, [sp, #0xb0]
00000000003abf38	add	x0, sp, #0xb0
00000000003abf3c	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000003abf40	sub	x0, x29, #0xb0
00000000003abf44	bl	__ZN5ccSetD1Ev
00000000003abf48	mov	x0, x19
00000000003abf4c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAdj::Path_BB(int, ccSet const&, ccSet const&) const`

- **符号原名**：`__ZNK5ccAdj7Path_BBEiRK5ccSetS2_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：155 行

```asm
00000000003ab3b4	sub	sp, sp, #0x1c0
00000000003ab3b8	stp	x28, x27, [sp, #0x160]
00000000003ab3bc	stp	x26, x25, [sp, #0x170]
00000000003ab3c0	stp	x24, x23, [sp, #0x180]
00000000003ab3c4	stp	x22, x21, [sp, #0x190]
00000000003ab3c8	stp	x20, x19, [sp, #0x1a0]
00000000003ab3cc	stp	x29, x30, [sp, #0x1b0]
00000000003ab3d0	add	x29, sp, #0x1b0
00000000003ab3d4	mov	x20, x3
00000000003ab3d8	mov	x21, x2
00000000003ab3dc	mov	x23, x1
00000000003ab3e0	mov	x22, x0
00000000003ab3e4	mov	x19, x8
00000000003ab3e8	ldr	w1, [x0, #0x24]
00000000003ab3ec	mov	x0, x8
00000000003ab3f0	bl	__ZN5ccSetC1Ei
00000000003ab3f4	ldr	w1, [x22, #0x24]
00000000003ab3f8	sub	x0, x29, #0xa8
00000000003ab3fc	bl	__ZN5ccSetC1Ei
00000000003ab400	ldr	w1, [x22, #0x24]
00000000003ab404	add	x0, sp, #0xb0
00000000003ab408	bl	__ZN5ccSetC1Ei
00000000003ab40c	ldr	w1, [x22, #0x20]
00000000003ab410	add	x0, sp, #0x58
00000000003ab414	bl	__ZN5ccSetC1Ei
00000000003ab418	mov	x0, x19
00000000003ab41c	mov	x1, x23
00000000003ab420	mov	w2, #0x1
00000000003ab424	bl	__ZN5ccSet6SetMemEib
00000000003ab428	sub	x0, x29, #0xa8
00000000003ab42c	mov	x1, x23
00000000003ab430	mov	w2, #0x1
00000000003ab434	bl	__ZN5ccSet6SetMemEib
00000000003ab438	mov	w25, #0x38
00000000003ab43c	ldur	w8, [x29, #-0x58]
00000000003ab440	cmn	w8, #0x1
00000000003ab444	b.eq	0x3ab57c
00000000003ab448	add	x0, sp, #0x58
00000000003ab44c	bl	__ZN5ccSet5clearEv
00000000003ab450	sub	x0, x29, #0xa8
00000000003ab454	mov	w1, #-0x1
00000000003ab458	bl	__ZNK5ccSet7NextMemEi
00000000003ab45c	mov	x23, x0
00000000003ab460	cmn	w23, #0x1
00000000003ab464	b.eq	0x3ab4a0
00000000003ab468	mov	x8, sp
00000000003ab46c	mov	x0, x22
00000000003ab470	mov	x1, x23
00000000003ab474	bl	__ZNK5ccAdj8Alpha_BAEi
00000000003ab478	add	x0, sp, #0x58
00000000003ab47c	mov	x1, sp
00000000003ab480	bl	__ZN5ccSetpLERKS_
00000000003ab484	mov	x0, sp
00000000003ab488	bl	__ZN5ccSetD1Ev
00000000003ab48c	sub	x0, x29, #0xa8
00000000003ab490	mov	x1, x23
00000000003ab494	bl	__ZNK5ccSet7NextMemEi
00000000003ab498	mov	x23, x0
00000000003ab49c	b	0x3ab460
00000000003ab4a0	add	x0, sp, #0x58
00000000003ab4a4	mov	x1, x21
00000000003ab4a8	bl	__ZN5ccSetmIERKS_
00000000003ab4ac	add	x0, sp, #0xb0
00000000003ab4b0	bl	__ZN5ccSet5clearEv
00000000003ab4b4	add	x0, sp, #0x58
00000000003ab4b8	mov	w1, #-0x1
00000000003ab4bc	bl	__ZNK5ccSet7NextMemEi
00000000003ab4c0	mov	x23, x0
00000000003ab4c4	cmn	w23, #0x1
00000000003ab4c8	b.eq	0x3ab560
00000000003ab4cc	ldr	x8, [x22, #0x38]
00000000003ab4d0	smull	x9, w23, w25
00000000003ab4d4	ldr	w9, [x8, x9]
00000000003ab4d8	cmp	w9, #0x1
00000000003ab4dc	b.lt	0x3ab54c
00000000003ab4e0	mov	x26, #0x0
00000000003ab4e4	sxtw	x27, w23
00000000003ab4e8	smaddl	x8, w27, w25, x8
00000000003ab4ec	ldr	x8, [x8, #0x30]
00000000003ab4f0	ldr	w24, [x8, x26, lsl #2]
00000000003ab4f4	sub	x0, x29, #0xa8
00000000003ab4f8	mov	x1, x24
00000000003ab4fc	bl	__ZNK5ccSet5IsMemEi
00000000003ab500	tbnz	w0, #0x0, 0x3ab534
00000000003ab504	mov	x0, x19
00000000003ab508	mov	x1, x24
00000000003ab50c	bl	__ZNK5ccSet5IsMemEi
00000000003ab510	tbnz	w0, #0x0, 0x3ab534
00000000003ab514	mov	x0, x20
00000000003ab518	mov	x1, x24
00000000003ab51c	bl	__ZNK5ccSet5IsMemEi
00000000003ab520	tbnz	w0, #0x0, 0x3ab534
00000000003ab524	add	x0, sp, #0xb0
00000000003ab528	mov	x1, x24
00000000003ab52c	mov	w2, #0x1
00000000003ab530	bl	__ZN5ccSet6SetMemEib
00000000003ab534	add	x26, x26, #0x1
00000000003ab538	ldr	x8, [x22, #0x38]
00000000003ab53c	smull	x9, w27, w25
00000000003ab540	ldrsw	x9, [x8, x9]
00000000003ab544	cmp	x26, x9
00000000003ab548	b.lt	0x3ab4e8
00000000003ab54c	add	x0, sp, #0x58
00000000003ab550	mov	x1, x23
00000000003ab554	bl	__ZNK5ccSet7NextMemEi
00000000003ab558	mov	x23, x0
00000000003ab55c	b	0x3ab4c4
00000000003ab560	add	x1, sp, #0xb0
00000000003ab564	mov	x0, x19
00000000003ab568	bl	__ZN5ccSetpLERKS_
00000000003ab56c	sub	x0, x29, #0xa8
00000000003ab570	add	x1, sp, #0xb0
00000000003ab574	bl	__ZN5ccSetaSERKS_
00000000003ab578	b	0x3ab43c
00000000003ab57c	add	x0, sp, #0x58
00000000003ab580	bl	__ZN5ccSetD1Ev
00000000003ab584	add	x0, sp, #0xb0
00000000003ab588	bl	__ZN5ccSetD1Ev
00000000003ab58c	sub	x0, x29, #0xa8
00000000003ab590	bl	__ZN5ccSetD1Ev
00000000003ab594	ldp	x29, x30, [sp, #0x1b0]
00000000003ab598	ldp	x20, x19, [sp, #0x1a0]
00000000003ab59c	ldp	x22, x21, [sp, #0x190]
00000000003ab5a0	ldp	x24, x23, [sp, #0x180]
00000000003ab5a4	ldp	x26, x25, [sp, #0x170]
00000000003ab5a8	ldp	x28, x27, [sp, #0x160]
00000000003ab5ac	add	sp, sp, #0x1c0
00000000003ab5b0	ret
00000000003ab5b4	mov	x20, x0
00000000003ab5b8	b	0x3ab600
00000000003ab5bc	mov	x20, x0
00000000003ab5c0	b	0x3ab608
00000000003ab5c4	mov	x20, x0
00000000003ab5c8	b	0x3ab610
00000000003ab5cc	b	0x3ab5f4
00000000003ab5d0	b	0x3ab5f4
00000000003ab5d4	b	0x3ab5f4
00000000003ab5d8	b	0x3ab5f4
00000000003ab5dc	b	0x3ab5f4
00000000003ab5e0	mov	x20, x0
00000000003ab5e4	mov	x0, sp
00000000003ab5e8	bl	__ZN5ccSetD1Ev
00000000003ab5ec	b	0x3ab5f8
00000000003ab5f0	b	0x3ab5f4
00000000003ab5f4	mov	x20, x0
00000000003ab5f8	add	x0, sp, #0x58
00000000003ab5fc	bl	__ZN5ccSetD1Ev
00000000003ab600	add	x0, sp, #0xb0
00000000003ab604	bl	__ZN5ccSetD1Ev
00000000003ab608	sub	x0, x29, #0xa8
00000000003ab60c	bl	__ZN5ccSetD1Ev
00000000003ab610	mov	x0, x19
00000000003ab614	bl	__ZN5ccSetD1Ev
00000000003ab618	mov	x0, x20
00000000003ab61c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAdj::JoiningBonds(ccSet const&) const`

- **符号原名**：`__ZNK5ccAdj12JoiningBondsERK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：154 行

```asm
00000000003a8fac	sub	sp, sp, #0x100
00000000003a8fb0	stp	x26, x25, [sp, #0xb0]
00000000003a8fb4	stp	x24, x23, [sp, #0xc0]
00000000003a8fb8	stp	x22, x21, [sp, #0xd0]
00000000003a8fbc	stp	x20, x19, [sp, #0xe0]
00000000003a8fc0	stp	x29, x30, [sp, #0xf0]
00000000003a8fc4	add	x29, sp, #0xf0
00000000003a8fc8	mov	x21, x1
00000000003a8fcc	mov	x20, x0
00000000003a8fd0	mov	x19, x8
00000000003a8fd4	ldr	w1, [x0, #0x24]
00000000003a8fd8	mov	x0, x8
00000000003a8fdc	bl	__ZN5ccSetC1Ei
00000000003a8fe0	ldr	w0, [x21, #0x54]
00000000003a8fe4	tbz	w0, #0x1f, 0x3a8ff4
00000000003a8fe8	mov	x0, x21
00000000003a8fec	bl	__ZNK5ccSet14CountTotalBitsEv
00000000003a8ff0	str	w0, [x21, #0x54]
00000000003a8ff4	ldr	w8, [x20, #0x20]
00000000003a8ff8	cmp	w0, w8
00000000003a8ffc	b.ne	0x3a9010
00000000003a9000	mov	x0, x19
00000000003a9004	mov	w1, #-0x1
00000000003a9008	bl	__ZN5ccSet4FillEi
00000000003a900c	b	0x3a91a4
00000000003a9010	tbz	w0, #0x1f, 0x3a9024
00000000003a9014	mov	x0, x21
00000000003a9018	bl	__ZNK5ccSet14CountTotalBitsEv
00000000003a901c	str	w0, [x21, #0x54]
00000000003a9020	ldr	w8, [x20, #0x20]
00000000003a9024	cmp	w8, #0x0
00000000003a9028	cinc	w8, w8, lt
00000000003a902c	cmp	w0, w8, asr #1
00000000003a9030	b.ge	0x3a90d4
00000000003a9034	mov	x0, x21
00000000003a9038	mov	w1, #-0x1
00000000003a903c	bl	__ZNK5ccSet7NextMemEi
00000000003a9040	mov	x22, x0
00000000003a9044	mov	w23, #0x38
00000000003a9048	cmn	w22, #0x1
00000000003a904c	b.eq	0x3a91a4
00000000003a9050	ldr	x8, [x20, #0x38]
00000000003a9054	smull	x9, w22, w23
00000000003a9058	ldr	w9, [x8, x9]
00000000003a905c	cmp	w9, #0x1
00000000003a9060	b.lt	0x3a90c0
00000000003a9064	mov	x24, #0x0
00000000003a9068	sxtw	x25, w22
00000000003a906c	smaddl	x8, w25, w23, x8
00000000003a9070	ldr	x8, [x8, #0x28]
00000000003a9074	ldr	w1, [x8, x24, lsl #2]
00000000003a9078	cmp	w22, w1
00000000003a907c	b.ge	0x3a90a8
00000000003a9080	mov	x0, x21
00000000003a9084	bl	__ZNK5ccSet5IsMemEi
00000000003a9088	cbz	w0, 0x3a90a8
00000000003a908c	ldr	x8, [x20, #0x38]
00000000003a9090	smaddl	x8, w25, w23, x8
00000000003a9094	ldr	x8, [x8, #0x30]
00000000003a9098	ldr	w1, [x8, x24, lsl #2]
00000000003a909c	mov	x0, x19
00000000003a90a0	mov	w2, #0x1
00000000003a90a4	bl	__ZN5ccSet6SetMemEib
00000000003a90a8	add	x24, x24, #0x1
00000000003a90ac	ldr	x8, [x20, #0x38]
00000000003a90b0	smull	x9, w25, w23
00000000003a90b4	ldrsw	x9, [x8, x9]
00000000003a90b8	cmp	x24, x9
00000000003a90bc	b.lt	0x3a906c
00000000003a90c0	mov	x0, x21
00000000003a90c4	mov	x1, x22
00000000003a90c8	bl	__ZNK5ccSet7NextMemEi
00000000003a90cc	mov	x22, x0
00000000003a90d0	b	0x3a9048
00000000003a90d4	mov	x0, x19
00000000003a90d8	mov	w1, #-0x1
00000000003a90dc	bl	__ZN5ccSet4FillEi
00000000003a90e0	add	x0, sp, #0x58
00000000003a90e4	mov	x1, x21
00000000003a90e8	bl	__ZN5ccSetC1ERKS_
00000000003a90ec	ldr	w1, [x20, #0x20]
00000000003a90f0	add	x0, sp, #0x58
00000000003a90f4	mov	w2, #0x0
00000000003a90f8	mov	w3, #0x1
00000000003a90fc	bl	__ZN5ccSet6ResizeEibb
00000000003a9100	mov	x8, sp
00000000003a9104	add	x0, sp, #0x58
00000000003a9108	bl	__ZNK5ccSetcoEv
00000000003a910c	add	x0, sp, #0x58
00000000003a9110	mov	x1, sp
00000000003a9114	bl	__ZN5ccSetaSERKS_
00000000003a9118	mov	x0, sp
00000000003a911c	bl	__ZN5ccSetD1Ev
00000000003a9120	add	x0, sp, #0x58
00000000003a9124	mov	w1, #-0x1
00000000003a9128	bl	__ZNK5ccSet7NextMemEi
00000000003a912c	mov	x21, x0
00000000003a9130	mov	w22, #0x38
00000000003a9134	cmn	w21, #0x1
00000000003a9138	b.eq	0x3a919c
00000000003a913c	ldr	x8, [x20, #0x38]
00000000003a9140	smull	x9, w21, w22
00000000003a9144	ldr	w9, [x8, x9]
00000000003a9148	cmp	w9, #0x1
00000000003a914c	b.lt	0x3a9188
00000000003a9150	mov	x23, #0x0
00000000003a9154	sxtw	x24, w21
00000000003a9158	smaddl	x8, w24, w22, x8
00000000003a915c	ldr	x8, [x8, #0x30]
00000000003a9160	ldr	w1, [x8, x23, lsl #2]
00000000003a9164	mov	x0, x19
00000000003a9168	mov	w2, #0x0
00000000003a916c	bl	__ZN5ccSet6SetMemEib
00000000003a9170	add	x23, x23, #0x1
00000000003a9174	ldr	x8, [x20, #0x38]
00000000003a9178	smull	x9, w24, w22
00000000003a917c	ldrsw	x9, [x8, x9]
00000000003a9180	cmp	x23, x9
00000000003a9184	b.lt	0x3a9158
00000000003a9188	add	x0, sp, #0x58
00000000003a918c	mov	x1, x21
00000000003a9190	bl	__ZNK5ccSet7NextMemEi
00000000003a9194	mov	x21, x0
00000000003a9198	b	0x3a9134
00000000003a919c	add	x0, sp, #0x58
00000000003a91a0	bl	__ZN5ccSetD1Ev
00000000003a91a4	ldp	x29, x30, [sp, #0xf0]
00000000003a91a8	ldp	x20, x19, [sp, #0xe0]
00000000003a91ac	ldp	x22, x21, [sp, #0xd0]
00000000003a91b0	ldp	x24, x23, [sp, #0xc0]
00000000003a91b4	ldp	x26, x25, [sp, #0xb0]
00000000003a91b8	add	sp, sp, #0x100
00000000003a91bc	ret
00000000003a91c0	b	0x3a91f8
00000000003a91c4	mov	x20, x0
00000000003a91c8	mov	x0, sp
00000000003a91cc	bl	__ZN5ccSetD1Ev
00000000003a91d0	b	0x3a91fc
00000000003a91d4	b	0x3a91f8
00000000003a91d8	b	0x3a91f8
00000000003a91dc	b	0x3a91f0
00000000003a91e0	b	0x3a91f0
00000000003a91e4	b	0x3a91f0
00000000003a91e8	b	0x3a91f8
00000000003a91ec	b	0x3a91f0
00000000003a91f0	mov	x20, x0
00000000003a91f4	b	0x3a9204
00000000003a91f8	mov	x20, x0
00000000003a91fc	add	x0, sp, #0x58
00000000003a9200	bl	__ZN5ccSetD1Ev
00000000003a9204	mov	x0, x19
00000000003a9208	bl	__ZN5ccSetD1Ev
00000000003a920c	mov	x0, x20
00000000003a9210	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAdj::ccAdj(ccAdj const&, ccMolecule const*)`

- **符号原名**：`__ZN5ccAdjC2ERKS_PK10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：138 行

```asm
00000000003a8574	stp	x28, x27, [sp, #-0x60]!
00000000003a8578	stp	x26, x25, [sp, #0x10]
00000000003a857c	stp	x24, x23, [sp, #0x20]
00000000003a8580	stp	x22, x21, [sp, #0x30]
00000000003a8584	stp	x20, x19, [sp, #0x40]
00000000003a8588	stp	x29, x30, [sp, #0x50]
00000000003a858c	add	x29, sp, #0x50
00000000003a8590	mov	x23, x2
00000000003a8594	mov	x22, x1
00000000003a8598	mov	x19, x0
00000000003a859c	bl	__ZN8ccObjectC2Ev
00000000003a85a0	adrp	x8, 1567 ; 0x9c7000
00000000003a85a4	add	x8, x8, #0xb48
00000000003a85a8	str	x8, [x0]
00000000003a85ac	str	x23, [x0, #0x18]
00000000003a85b0	ldr	d0, [x22, #0x20]
00000000003a85b4	str	d0, [x0, #0x20]
00000000003a85b8	ldrh	w8, [x22, #0x28]
00000000003a85bc	strh	w8, [x0, #0x28]
00000000003a85c0	ldr	x8, [x22, #0x30]
00000000003a85c4	str	x8, [x0, #0x30]
00000000003a85c8	mov	x20, x0
00000000003a85cc	str	xzr, [x20, #0x38]!
00000000003a85d0	stp	xzr, xzr, [x0, #0x40]
00000000003a85d4	ldp	x1, x2, [x22, #0x38]
00000000003a85d8	sub	x8, x2, x1
00000000003a85dc	asr	x8, x8, #3
00000000003a85e0	mov	x9, #0x6db7
00000000003a85e4	movk	x9, #0xb6db, lsl #16
00000000003a85e8	movk	x9, #0xdb6d, lsl #32
00000000003a85ec	movk	x9, #0x6db6, lsl #48
00000000003a85f0	mul	x3, x8, x9
00000000003a85f4	mov	x0, x20
00000000003a85f8	bl	__ZNSt3__16vectorIN5ccAdj5AtchsENS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
00000000003a85fc	ldrh	w8, [x22, #0x50]
00000000003a8600	strh	w8, [x19, #0x50]
00000000003a8604	add	x21, x19, #0x58
00000000003a8608	add	x1, x22, #0x58
00000000003a860c	mov	x0, x21
00000000003a8610	bl	__ZN5ccSetC1ERKS_
00000000003a8614	ldr	d0, [x22, #0xb0]
00000000003a8618	movi.2d	v1, #0000000000000000
00000000003a861c	mov	x25, x19
00000000003a8620	str	q1, [x25, #0xb8]!
00000000003a8624	stur	d0, [x25, #-0x8]
00000000003a8628	str	q1, [x25, #0x10]
00000000003a862c	ldr	x8, [x22, #0xb8]
00000000003a8630	cbz	x8, 0x3a8660
00000000003a8634	mov	w0, #0x118
00000000003a8638	bl	0x889298 ; symbol stub for: __Znwm
00000000003a863c	mov	x24, x0
00000000003a8640	mov	x0, x22
00000000003a8644	mov	w1, #0x0
00000000003a8648	bl	__ZNK5ccAdj8GetAlphaEb
00000000003a864c	mov	x1, x0
00000000003a8650	mov	x0, x24
00000000003a8654	bl	__ZN5ccAlfC2ERKS_
00000000003a8658	str	x24, [x25]
00000000003a865c	str	x23, [x24, #0x20]
00000000003a8660	ldr	x25, [x22, #0xc0]
00000000003a8664	cbz	x25, 0x3a8684
00000000003a8668	mov	w0, #0x118
00000000003a866c	bl	0x889298 ; symbol stub for: __Znwm
00000000003a8670	mov	x24, x0
00000000003a8674	mov	x1, x25
00000000003a8678	bl	__ZN5ccAlfC2ERKS_
00000000003a867c	str	x24, [x19, #0xc0]
00000000003a8680	str	x23, [x24, #0x20]
00000000003a8684	ldrb	w8, [x19, #0x50]
00000000003a8688	cbz	w8, 0x3a86fc
00000000003a868c	ldr	w26, [x19, #0x20]
00000000003a8690	cmp	w26, #0x1
00000000003a8694	b.lt	0x3a86fc
00000000003a8698	ldr	x8, [x20]
00000000003a869c	add	x27, x8, #0x28
00000000003a86a0	mov	x8, x27
00000000003a86a4	ldr	x9, [x8], #-0x20
00000000003a86a8	cmp	x8, x9
00000000003a86ac	b.eq	0x3a86f0
00000000003a86b0	ldursw	x25, [x27, #-0x24]
00000000003a86b4	lsl	x8, x25, #3
00000000003a86b8	cmp	w25, #0x0
00000000003a86bc	csinv	x0, x8, xzr, ge
00000000003a86c0	bl	0x88928c ; symbol stub for: __Znam
00000000003a86c4	mov	x23, x0
00000000003a86c8	lsl	x24, x25, #2
00000000003a86cc	ldr	x1, [x27]
00000000003a86d0	add	x25, x0, x25, lsl #2
00000000003a86d4	mov	x2, x24
00000000003a86d8	bl	0x889688 ; symbol stub for: _memcpy
00000000003a86dc	ldr	x1, [x27, #0x8]
00000000003a86e0	mov	x0, x25
00000000003a86e4	mov	x2, x24
00000000003a86e8	bl	0x889688 ; symbol stub for: _memcpy
00000000003a86ec	stp	x23, x25, [x27]
00000000003a86f0	add	x27, x27, #0x38
00000000003a86f4	subs	x26, x26, #0x1
00000000003a86f8	b.ne	0x3a86a0
00000000003a86fc	ldr	x22, [x22, #0xd0]
00000000003a8700	cbz	x22, 0x3a871c
00000000003a8704	mov	w0, #0x90
00000000003a8708	bl	0x889298 ; symbol stub for: __Znwm
00000000003a870c	mov	x23, x0
00000000003a8710	mov	x1, x22
00000000003a8714	bl	__ZN10ccFragInfoC2ERKS_
00000000003a8718	str	x23, [x19, #0xd0]
00000000003a871c	mov	x0, x19
00000000003a8720	ldp	x29, x30, [sp, #0x50]
00000000003a8724	ldp	x20, x19, [sp, #0x40]
00000000003a8728	ldp	x22, x21, [sp, #0x30]
00000000003a872c	ldp	x24, x23, [sp, #0x20]
00000000003a8730	ldp	x26, x25, [sp, #0x10]
00000000003a8734	ldp	x28, x27, [sp], #0x60
00000000003a8738	ret
00000000003a873c	mov	x22, x0
00000000003a8740	mov	x0, x23
00000000003a8744	b	0x3a8764
00000000003a8748	b	0x3a875c
00000000003a874c	mov	x22, x0
00000000003a8750	b	0x3a877c
00000000003a8754	mov	x22, x0
00000000003a8758	b	0x3a878c
00000000003a875c	mov	x22, x0
00000000003a8760	mov	x0, x24
00000000003a8764	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a8768	b	0x3a8774
00000000003a876c	b	0x3a8770
00000000003a8770	mov	x22, x0
00000000003a8774	mov	x0, x21
00000000003a8778	bl	__ZN5ccSetD1Ev
00000000003a877c	ldr	x0, [x20]
00000000003a8780	cbz	x0, 0x3a878c
00000000003a8784	str	x0, [x19, #0x40]
00000000003a8788	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a878c	mov	x0, x19
00000000003a8790	bl	__ZN8ccObjectD2Ev
00000000003a8794	mov	x0, x22
00000000003a8798	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAdj::Path_AA(int, ccSet const&, ccSet const&) const`

- **符号原名**：`__ZNK5ccAdj7Path_AAEiRK5ccSetS2_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：117 行

```asm
00000000003aac64	sub	sp, sp, #0xc0
00000000003aac68	stp	x28, x27, [sp, #0x60]
00000000003aac6c	stp	x26, x25, [sp, #0x70]
00000000003aac70	stp	x24, x23, [sp, #0x80]
00000000003aac74	stp	x22, x21, [sp, #0x90]
00000000003aac78	stp	x20, x19, [sp, #0xa0]
00000000003aac7c	stp	x29, x30, [sp, #0xb0]
00000000003aac80	add	x29, sp, #0xb0
00000000003aac84	mov	x20, x3
00000000003aac88	mov	x21, x2
00000000003aac8c	mov	x23, x1
00000000003aac90	mov	x22, x0
00000000003aac94	mov	x19, x8
00000000003aac98	ldr	w1, [x0, #0x20]
00000000003aac9c	mov	x0, x8
00000000003aaca0	bl	__ZN5ccSetC1Ei
00000000003aaca4	ldr	w1, [x22, #0x20]
00000000003aaca8	add	x0, sp, #0x8
00000000003aacac	bl	__ZN5ccSetC1Ei
00000000003aacb0	add	x0, sp, #0x8
00000000003aacb4	mov	x1, x23
00000000003aacb8	mov	w2, #0x1
00000000003aacbc	bl	__ZN5ccSet6SetMemEib
00000000003aacc0	ldr	w8, [sp, #0x58]
00000000003aacc4	cmn	w8, #0x1
00000000003aacc8	b.eq	0x3aade4
00000000003aaccc	mov	w25, #0x38
00000000003aacd0	add	x0, sp, #0x8
00000000003aacd4	mov	w1, #-0x1
00000000003aacd8	bl	__ZNK5ccSet7NextMemEi
00000000003aacdc	mov	x23, x0
00000000003aace0	add	x0, sp, #0x8
00000000003aace4	mov	x1, x23
00000000003aace8	mov	w2, #0x0
00000000003aacec	bl	__ZN5ccSet6SetMemEib
00000000003aacf0	mov	x0, x19
00000000003aacf4	mov	x1, x23
00000000003aacf8	mov	w2, #0x1
00000000003aacfc	bl	__ZN5ccSet6SetMemEib
00000000003aad00	ldr	x8, [x22, #0x38]
00000000003aad04	smull	x9, w23, w25
00000000003aad08	ldr	w9, [x8, x9]
00000000003aad0c	cmp	w9, #0x1
00000000003aad10	b.lt	0x3aadd8
00000000003aad14	mov	x26, #0x0
00000000003aad18	sxtw	x27, w23
00000000003aad1c	smaddl	x8, w27, w25, x8
00000000003aad20	ldr	x8, [x8, #0x28]
00000000003aad24	ldr	w24, [x8, x26, lsl #2]
00000000003aad28	mov	x0, x21
00000000003aad2c	mov	x1, x24
00000000003aad30	bl	__ZNK5ccSet5IsMemEi
00000000003aad34	tbnz	w0, #0x0, 0x3aadc0
00000000003aad38	sxtw	x24, w24
00000000003aad3c	mov	x0, x19
00000000003aad40	mov	x1, x24
00000000003aad44	bl	__ZNK5ccSet5IsMemEi
00000000003aad48	tbnz	w0, #0x0, 0x3aadc0
00000000003aad4c	ldr	x8, [x22, #0x38]
00000000003aad50	smaddl	x8, w27, w25, x8
00000000003aad54	ldr	x8, [x8, #0x30]
00000000003aad58	ldr	w1, [x8, x26, lsl #2]
00000000003aad5c	mov	x0, x20
00000000003aad60	bl	__ZNK5ccSet5IsMemEi
00000000003aad64	tbnz	w0, #0x0, 0x3aadc0
00000000003aad68	ldr	x8, [x22, #0x38]
00000000003aad6c	smull	x9, w24, w25
00000000003aad70	ldr	w8, [x8, x9]
00000000003aad74	cmp	w8, #0x2
00000000003aad78	b.ne	0x3aada0
00000000003aad7c	add	x4, sp, #0x8
00000000003aad80	mov	x0, x22
00000000003aad84	mov	x1, x24
00000000003aad88	mov	x2, x23
00000000003aad8c	mov	x3, x19
00000000003aad90	mov	x5, x21
00000000003aad94	mov	x6, x20
00000000003aad98	bl	__ZNK5ccAdj25FollowUnbranchingChain_AAEiiR5ccSetS1_PKS0_S3_
00000000003aad9c	b	0x3aadc0
00000000003aada0	mov	x0, x19
00000000003aada4	mov	x1, x24
00000000003aada8	bl	__ZNK5ccSet5IsMemEi
00000000003aadac	tbnz	w0, #0x0, 0x3aadc0
00000000003aadb0	add	x0, sp, #0x8
00000000003aadb4	mov	x1, x24
00000000003aadb8	mov	w2, #0x1
00000000003aadbc	bl	__ZN5ccSet6SetMemEib
00000000003aadc0	add	x26, x26, #0x1
00000000003aadc4	ldr	x8, [x22, #0x38]
00000000003aadc8	smull	x9, w27, w25
00000000003aadcc	ldrsw	x9, [x8, x9]
00000000003aadd0	cmp	x26, x9
00000000003aadd4	b.lt	0x3aad1c
00000000003aadd8	ldr	w8, [sp, #0x58]
00000000003aaddc	cmn	w8, #0x1
00000000003aade0	b.ne	0x3aacd0
00000000003aade4	add	x0, sp, #0x8
00000000003aade8	bl	__ZN5ccSetD1Ev
00000000003aadec	ldp	x29, x30, [sp, #0xb0]
00000000003aadf0	ldp	x20, x19, [sp, #0xa0]
00000000003aadf4	ldp	x22, x21, [sp, #0x90]
00000000003aadf8	ldp	x24, x23, [sp, #0x80]
00000000003aadfc	ldp	x26, x25, [sp, #0x70]
00000000003aae00	ldp	x28, x27, [sp, #0x60]
00000000003aae04	add	sp, sp, #0xc0
00000000003aae08	ret
00000000003aae0c	b	0x3aae1c
00000000003aae10	mov	x20, x0
00000000003aae14	b	0x3aae28
00000000003aae18	b	0x3aae1c
00000000003aae1c	mov	x20, x0
00000000003aae20	add	x0, sp, #0x8
00000000003aae24	bl	__ZN5ccSetD1Ev
00000000003aae28	mov	x0, x19
00000000003aae2c	bl	__ZN5ccSetD1Ev
00000000003aae30	mov	x0, x20
00000000003aae34	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAdj::DeduceSimplifiedUnsaturationByBondAttachment(int) const`

- **符号原名**：`__ZNK5ccAdj44DeduceSimplifiedUnsaturationByBondAttachmentEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：114 行

```asm
00000000003a92c0	stp	x28, x27, [sp, #-0x60]!
00000000003a92c4	stp	x26, x25, [sp, #0x10]
00000000003a92c8	stp	x24, x23, [sp, #0x20]
00000000003a92cc	stp	x22, x21, [sp, #0x30]
00000000003a92d0	stp	x20, x19, [sp, #0x40]
00000000003a92d4	stp	x29, x30, [sp, #0x50]
00000000003a92d8	add	x29, sp, #0x50
00000000003a92dc	ldr	x8, [x0, #0x38]
00000000003a92e0	mov	w9, #0x38
00000000003a92e4	smull	x9, w1, w9
00000000003a92e8	ldr	w9, [x8, x9]
00000000003a92ec	cbz	w9, 0x3a9424
00000000003a92f0	cmp	w9, #0x1
00000000003a92f4	b.lt	0x3a942c
00000000003a92f8	mov	x19, x0
00000000003a92fc	mov	x25, #0x0
00000000003a9300	mov	w23, #0x0
00000000003a9304	sxtw	x24, w1
00000000003a9308	mov	w28, #0x1
00000000003a930c	mov	w26, #0x38
00000000003a9310	mov	w27, #0x3
00000000003a9314	adrp	x20, 1580 ; 0x9d5000
00000000003a9318	add	x20, x20, #0xc80
00000000003a931c	adrp	x21, 1580 ; 0x9d5000
00000000003a9320	add	x21, x21, #0xc98
00000000003a9324	ldr	x0, [x19, #0x18]
00000000003a9328	smaddl	x8, w24, w26, x8
00000000003a932c	ldr	x8, [x8, #0x30]
00000000003a9330	ldr	w1, [x8, x25, lsl #2]
00000000003a9334	ldr	x8, [x0]
00000000003a9338	ldr	x8, [x8, #0x1a8]
00000000003a933c	blr	x8
00000000003a9340	mov	x22, x0
00000000003a9344	cbz	x0, 0x3a93b8
00000000003a9348	mov	x0, x22
00000000003a934c	mov	x1, x20
00000000003a9350	mov	x2, x21
00000000003a9354	mov	x3, #0x0
00000000003a9358	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003a935c	cbz	x0, 0x3a93b8
00000000003a9360	add	x22, x0, #0x30
00000000003a9364	mov	x0, x22
00000000003a9368	mov	w1, #0x2
00000000003a936c	bl	__ZNK5ccSet5IsMemEi
00000000003a9370	tbnz	w0, #0x0, 0x3a93a4
00000000003a9374	mov	x0, x22
00000000003a9378	mov	w1, #0x3
00000000003a937c	bl	__ZNK5ccSet5IsMemEi
00000000003a9380	tbnz	w0, #0x0, 0x3a93a4
00000000003a9384	mov	x0, x22
00000000003a9388	mov	w1, #0x4
00000000003a938c	bl	__ZNK5ccSet5IsMemEi
00000000003a9390	tbnz	w0, #0x0, 0x3a93a4
00000000003a9394	mov	x0, x22
00000000003a9398	mov	w1, #0x6
00000000003a939c	bl	__ZNK5ccSet5IsMemEi
00000000003a93a0	cbz	w0, 0x3a93e8
00000000003a93a4	cmp	w23, #0x1
00000000003a93a8	b.eq	0x3a9438
00000000003a93ac	mov	w28, #0x0
00000000003a93b0	mov	w23, #0x3
00000000003a93b4	b	0x3a93cc
00000000003a93b8	ldr	w8, [x22, #0x1c]
00000000003a93bc	sub	w9, w8, #0x2
00000000003a93c0	cmp	w9, #0x3
00000000003a93c4	ccmp	w8, #0x6, #0x4, hs
00000000003a93c8	csel	w23, w27, w23, eq
00000000003a93cc	add	x25, x25, #0x1
00000000003a93d0	ldr	x8, [x19, #0x38]
00000000003a93d4	smull	x9, w24, w26
00000000003a93d8	ldrsw	x9, [x8, x9]
00000000003a93dc	cmp	x25, x9
00000000003a93e0	b.lt	0x3a9324
00000000003a93e4	b	0x3a9440
00000000003a93e8	mov	x0, x22
00000000003a93ec	mov	w1, #0x1
00000000003a93f0	bl	__ZNK5ccSet5IsMemEi
00000000003a93f4	cbz	w0, 0x3a940c
00000000003a93f8	cmp	w23, #0x3
00000000003a93fc	b.eq	0x3a9438
00000000003a9400	mov	w28, #0x0
00000000003a9404	mov	w23, #0x1
00000000003a9408	b	0x3a93cc
00000000003a940c	mov	x0, x22
00000000003a9410	mov	w1, #0x7
00000000003a9414	bl	__ZNK5ccSet5IsMemEi
00000000003a9418	tbnz	w0, #0x0, 0x3a9438
00000000003a941c	mov	w28, #0x0
00000000003a9420	b	0x3a93cc
00000000003a9424	mov	w0, #0x0
00000000003a9428	b	0x3a946c
00000000003a942c	mov	w23, #0x0
00000000003a9430	mov	w28, #0x1
00000000003a9434	b	0x3a9450
00000000003a9438	mov	w28, #0x0
00000000003a943c	mov	w23, #0x0
00000000003a9440	ldr	x8, [x19, #0x38]
00000000003a9444	mov	w9, #0x38
00000000003a9448	smull	x9, w24, w9
00000000003a944c	ldr	w9, [x8, x9]
00000000003a9450	cmp	w9, #0x0
00000000003a9454	cset	w8, gt
00000000003a9458	cmp	w23, #0x0
00000000003a945c	cset	w9, eq
00000000003a9460	and	w8, w8, w28
00000000003a9464	tst	w8, w9
00000000003a9468	csinc	w0, w23, wzr, eq
00000000003a946c	ldp	x29, x30, [sp, #0x50]
00000000003a9470	ldp	x20, x19, [sp, #0x40]
00000000003a9474	ldp	x22, x21, [sp, #0x30]
00000000003a9478	ldp	x24, x23, [sp, #0x20]
00000000003a947c	ldp	x26, x25, [sp, #0x10]
00000000003a9480	ldp	x28, x27, [sp], #0x60
00000000003a9484	ret
```

### `ccAdj::Path_AA(int) const`

- **符号原名**：`__ZNK5ccAdj7Path_AAEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：102 行

```asm
00000000003a7574	sub	sp, sp, #0xb0
00000000003a7578	stp	x26, x25, [sp, #0x60]
00000000003a757c	stp	x24, x23, [sp, #0x70]
00000000003a7580	stp	x22, x21, [sp, #0x80]
00000000003a7584	stp	x20, x19, [sp, #0x90]
00000000003a7588	stp	x29, x30, [sp, #0xa0]
00000000003a758c	add	x29, sp, #0xa0
00000000003a7590	mov	x21, x1
00000000003a7594	mov	x20, x0
00000000003a7598	mov	x19, x8
00000000003a759c	ldr	w1, [x0, #0x20]
00000000003a75a0	mov	x0, x8
00000000003a75a4	bl	__ZN5ccSetC1Ei
00000000003a75a8	ldr	w1, [x20, #0x20]
00000000003a75ac	add	x0, sp, #0x8
00000000003a75b0	bl	__ZN5ccSetC1Ei
00000000003a75b4	add	x0, sp, #0x8
00000000003a75b8	mov	x1, x21
00000000003a75bc	mov	w2, #0x1
00000000003a75c0	bl	__ZN5ccSet6SetMemEib
00000000003a75c4	ldr	w8, [sp, #0x58]
00000000003a75c8	cmn	w8, #0x1
00000000003a75cc	b.eq	0x3a76bc
00000000003a75d0	mov	w23, #0x38
00000000003a75d4	add	x0, sp, #0x8
00000000003a75d8	mov	w1, #-0x1
00000000003a75dc	bl	__ZNK5ccSet7NextMemEi
00000000003a75e0	mov	x21, x0
00000000003a75e4	add	x0, sp, #0x8
00000000003a75e8	mov	x1, x21
00000000003a75ec	mov	w2, #0x0
00000000003a75f0	bl	__ZN5ccSet6SetMemEib
00000000003a75f4	mov	x0, x19
00000000003a75f8	mov	x1, x21
00000000003a75fc	mov	w2, #0x1
00000000003a7600	bl	__ZN5ccSet6SetMemEib
00000000003a7604	ldr	x8, [x20, #0x38]
00000000003a7608	smull	x9, w21, w23
00000000003a760c	ldr	w9, [x8, x9]
00000000003a7610	cmp	w9, #0x1
00000000003a7614	b.lt	0x3a76b0
00000000003a7618	mov	x24, #0x0
00000000003a761c	sxtw	x25, w21
00000000003a7620	smaddl	x8, w25, w23, x8
00000000003a7624	ldr	x8, [x8, #0x28]
00000000003a7628	ldr	w22, [x8, x24, lsl #2]
00000000003a762c	mov	x0, x19
00000000003a7630	mov	x1, x22
00000000003a7634	bl	__ZNK5ccSet5IsMemEi
00000000003a7638	tbnz	w0, #0x0, 0x3a7698
00000000003a763c	sxtw	x22, w22
00000000003a7640	ldr	x8, [x20, #0x38]
00000000003a7644	smull	x9, w22, w23
00000000003a7648	ldr	w8, [x8, x9]
00000000003a764c	cmp	w8, #0x2
00000000003a7650	b.ne	0x3a7678
00000000003a7654	add	x4, sp, #0x8
00000000003a7658	mov	x0, x20
00000000003a765c	mov	x1, x22
00000000003a7660	mov	x2, x21
00000000003a7664	mov	x3, x19
00000000003a7668	mov	x5, #0x0
00000000003a766c	mov	x6, #0x0
00000000003a7670	bl	__ZNK5ccAdj25FollowUnbranchingChain_AAEiiR5ccSetS1_PKS0_S3_
00000000003a7674	b	0x3a7698
00000000003a7678	mov	x0, x19
00000000003a767c	mov	x1, x22
00000000003a7680	bl	__ZNK5ccSet5IsMemEi
00000000003a7684	tbnz	w0, #0x0, 0x3a7698
00000000003a7688	add	x0, sp, #0x8
00000000003a768c	mov	x1, x22
00000000003a7690	mov	w2, #0x1
00000000003a7694	bl	__ZN5ccSet6SetMemEib
00000000003a7698	add	x24, x24, #0x1
00000000003a769c	ldr	x8, [x20, #0x38]
00000000003a76a0	smull	x9, w25, w23
00000000003a76a4	ldrsw	x9, [x8, x9]
00000000003a76a8	cmp	x24, x9
00000000003a76ac	b.lt	0x3a7620
00000000003a76b0	ldr	w8, [sp, #0x58]
00000000003a76b4	cmn	w8, #0x1
00000000003a76b8	b.ne	0x3a75d4
00000000003a76bc	add	x0, sp, #0x8
00000000003a76c0	bl	__ZN5ccSetD1Ev
00000000003a76c4	ldp	x29, x30, [sp, #0xa0]
00000000003a76c8	ldp	x20, x19, [sp, #0x90]
00000000003a76cc	ldp	x22, x21, [sp, #0x80]
00000000003a76d0	ldp	x24, x23, [sp, #0x70]
00000000003a76d4	ldp	x26, x25, [sp, #0x60]
00000000003a76d8	add	sp, sp, #0xb0
00000000003a76dc	ret
00000000003a76e0	b	0x3a76f0
00000000003a76e4	mov	x20, x0
00000000003a76e8	b	0x3a76fc
00000000003a76ec	b	0x3a76f0
00000000003a76f0	mov	x20, x0
00000000003a76f4	add	x0, sp, #0x8
00000000003a76f8	bl	__ZN5ccSetD1Ev
00000000003a76fc	mov	x0, x19
00000000003a7700	bl	__ZN5ccSetD1Ev
00000000003a7704	mov	x0, x20
00000000003a7708	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAdj::Path_BB(int, ccSet const&) const`

- **符号原名**：`__ZNK5ccAdj7Path_BBEiRK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：100 行

```asm
00000000003aa974	sub	sp, sp, #0x150
00000000003aa978	stp	x28, x27, [sp, #0x110]
00000000003aa97c	stp	x22, x21, [sp, #0x120]
00000000003aa980	stp	x20, x19, [sp, #0x130]
00000000003aa984	stp	x29, x30, [sp, #0x140]
00000000003aa988	add	x29, sp, #0x140
00000000003aa98c	mov	x20, x2
00000000003aa990	mov	x22, x1
00000000003aa994	mov	x21, x0
00000000003aa998	mov	x19, x8
00000000003aa99c	ldr	w1, [x0, #0x24]
00000000003aa9a0	mov	x0, x8
00000000003aa9a4	bl	__ZN5ccSetC1Ei
00000000003aa9a8	ldr	w1, [x21, #0x24]
00000000003aa9ac	sub	x0, x29, #0x88
00000000003aa9b0	bl	__ZN5ccSetC1Ei
00000000003aa9b4	ldr	w1, [x21, #0x24]
00000000003aa9b8	add	x0, sp, #0x60
00000000003aa9bc	bl	__ZN5ccSetC1Ei
00000000003aa9c0	mov	x0, x19
00000000003aa9c4	mov	x1, x22
00000000003aa9c8	mov	w2, #0x1
00000000003aa9cc	bl	__ZN5ccSet6SetMemEib
00000000003aa9d0	sub	x0, x29, #0x88
00000000003aa9d4	mov	x1, x22
00000000003aa9d8	mov	w2, #0x1
00000000003aa9dc	bl	__ZN5ccSet6SetMemEib
00000000003aa9e0	ldur	w8, [x29, #-0x38]
00000000003aa9e4	cmn	w8, #0x1
00000000003aa9e8	b.eq	0x3aaa84
00000000003aa9ec	add	x0, sp, #0x60
00000000003aa9f0	bl	__ZN5ccSet5clearEv
00000000003aa9f4	sub	x0, x29, #0x88
00000000003aa9f8	mov	w1, #-0x1
00000000003aa9fc	bl	__ZNK5ccSet7NextMemEi
00000000003aaa00	mov	x22, x0
00000000003aaa04	cmn	w22, #0x1
00000000003aaa08	b.eq	0x3aaa44
00000000003aaa0c	add	x8, sp, #0x8
00000000003aaa10	mov	x0, x21
00000000003aaa14	mov	x1, x22
00000000003aaa18	bl	__ZNK5ccAdj8Alpha_BBEi
00000000003aaa1c	add	x0, sp, #0x60
00000000003aaa20	add	x1, sp, #0x8
00000000003aaa24	bl	__ZN5ccSetpLERKS_
00000000003aaa28	add	x0, sp, #0x8
00000000003aaa2c	bl	__ZN5ccSetD1Ev
00000000003aaa30	sub	x0, x29, #0x88
00000000003aaa34	mov	x1, x22
00000000003aaa38	bl	__ZNK5ccSet7NextMemEi
00000000003aaa3c	mov	x22, x0
00000000003aaa40	b	0x3aaa04
00000000003aaa44	add	x8, sp, #0x8
00000000003aaa48	mov	x0, x19
00000000003aaa4c	mov	x1, x20
00000000003aaa50	bl	__ZNK5ccSetplERKS_
00000000003aaa54	add	x0, sp, #0x60
00000000003aaa58	add	x1, sp, #0x8
00000000003aaa5c	bl	__ZN5ccSetmIERKS_
00000000003aaa60	add	x0, sp, #0x8
00000000003aaa64	bl	__ZN5ccSetD1Ev
00000000003aaa68	add	x1, sp, #0x60
00000000003aaa6c	mov	x0, x19
00000000003aaa70	bl	__ZN5ccSetpLERKS_
00000000003aaa74	sub	x0, x29, #0x88
00000000003aaa78	add	x1, sp, #0x60
00000000003aaa7c	bl	__ZN5ccSetaSERKS_
00000000003aaa80	b	0x3aa9e0
00000000003aaa84	add	x0, sp, #0x60
00000000003aaa88	bl	__ZN5ccSetD1Ev
00000000003aaa8c	sub	x0, x29, #0x88
00000000003aaa90	bl	__ZN5ccSetD1Ev
00000000003aaa94	ldp	x29, x30, [sp, #0x140]
00000000003aaa98	ldp	x20, x19, [sp, #0x130]
00000000003aaa9c	ldp	x22, x21, [sp, #0x120]
00000000003aaaa0	ldp	x28, x27, [sp, #0x110]
00000000003aaaa4	add	sp, sp, #0x150
00000000003aaaa8	ret
00000000003aaaac	mov	x20, x0
00000000003aaab0	b	0x3aaaec
00000000003aaab4	mov	x20, x0
00000000003aaab8	b	0x3aaaf4
00000000003aaabc	b	0x3aaae0
00000000003aaac0	b	0x3aaad0
00000000003aaac4	b	0x3aaae0
00000000003aaac8	b	0x3aaae0
00000000003aaacc	b	0x3aaae0
00000000003aaad0	mov	x20, x0
00000000003aaad4	add	x0, sp, #0x8
00000000003aaad8	bl	__ZN5ccSetD1Ev
00000000003aaadc	b	0x3aaae4
00000000003aaae0	mov	x20, x0
00000000003aaae4	add	x0, sp, #0x60
00000000003aaae8	bl	__ZN5ccSetD1Ev
00000000003aaaec	sub	x0, x29, #0x88
00000000003aaaf0	bl	__ZN5ccSetD1Ev
00000000003aaaf4	mov	x0, x19
00000000003aaaf8	bl	__ZN5ccSetD1Ev
00000000003aaafc	mov	x0, x20
00000000003aab00	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAdj::FollowUnbranchingChain_AA(int, int, ccSet&, ccSet&, ccSet const*, ccSet const*) const`

- **符号原名**：`__ZNK5ccAdj25FollowUnbranchingChain_AAEiiR5ccSetS1_PKS0_S3_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：98 行

```asm
00000000003aaef0	sub	sp, sp, #0x80
00000000003aaef4	stp	x28, x27, [sp, #0x20]
00000000003aaef8	stp	x26, x25, [sp, #0x30]
00000000003aaefc	stp	x24, x23, [sp, #0x40]
00000000003aaf00	stp	x22, x21, [sp, #0x50]
00000000003aaf04	stp	x20, x19, [sp, #0x60]
00000000003aaf08	stp	x29, x30, [sp, #0x70]
00000000003aaf0c	add	x29, sp, #0x70
00000000003aaf10	stp	x6, x5, [sp, #0x10]
00000000003aaf14	str	x4, [sp, #0x8]
00000000003aaf18	mov	x20, x1
00000000003aaf1c	ldr	x8, [x0, #0x38]
00000000003aaf20	mov	w9, #0x38
00000000003aaf24	smull	x9, w1, w9
00000000003aaf28	ldr	w21, [x8, x9]
00000000003aaf2c	cmp	w21, #0x3
00000000003aaf30	cset	w19, lt
00000000003aaf34	cmp	w21, #0x2
00000000003aaf38	b.gt	0x3ab010
00000000003aaf3c	mov	x23, x3
00000000003aaf40	mov	x27, x2
00000000003aaf44	mov	x24, x0
00000000003aaf48	mov	x26, x20
00000000003aaf4c	mov	x25, x26
00000000003aaf50	mov	x0, x23
00000000003aaf54	mov	x1, x26
00000000003aaf58	mov	w2, #0x1
00000000003aaf5c	bl	__ZN5ccSet6SetMemEib
00000000003aaf60	cmp	w21, #0x1
00000000003aaf64	b.lt	0x3ab058
00000000003aaf68	mov	x22, #0x0
00000000003aaf6c	sxtw	x28, w25
00000000003aaf70	ldr	x8, [x24, #0x38]
00000000003aaf74	mov	w9, #0x38
00000000003aaf78	smaddl	x8, w25, w9, x8
00000000003aaf7c	ldr	x8, [x8, #0x28]
00000000003aaf80	lsl	x9, x21, #2
00000000003aaf84	ldr	w26, [x8, x22]
00000000003aaf88	cmp	w26, w27
00000000003aaf8c	b.ne	0x3aafa0
00000000003aaf90	add	x22, x22, #0x4
00000000003aaf94	cmp	x9, x22
00000000003aaf98	b.ne	0x3aaf84
00000000003aaf9c	b	0x3ab01c
00000000003aafa0	cmp	w26, w20
00000000003aafa4	b.eq	0x3ab058
00000000003aafa8	ldr	x8, [sp, #0x18]
00000000003aafac	cbz	x8, 0x3aafc0
00000000003aafb0	ldr	x0, [sp, #0x18]
00000000003aafb4	mov	x1, x26
00000000003aafb8	bl	__ZNK5ccSet5IsMemEi
00000000003aafbc	tbnz	w0, #0x0, 0x3ab058
00000000003aafc0	ldr	x8, [sp, #0x10]
00000000003aafc4	cbz	x8, 0x3aafe8
00000000003aafc8	ldr	x8, [x24, #0x38]
00000000003aafcc	mov	w9, #0x38
00000000003aafd0	smaddl	x8, w28, w9, x8
00000000003aafd4	ldr	x8, [x8, #0x30]
00000000003aafd8	ldr	w1, [x8, x22]
00000000003aafdc	ldr	x0, [sp, #0x10]
00000000003aafe0	bl	__ZNK5ccSet5IsMemEi
00000000003aafe4	tbnz	w0, #0x0, 0x3ab058
00000000003aafe8	sxtw	x8, w26
00000000003aafec	ldr	x9, [x24, #0x38]
00000000003aaff0	mov	w10, #0x38
00000000003aaff4	smull	x8, w8, w10
00000000003aaff8	ldr	w21, [x9, x8]
00000000003aaffc	mov	x27, x25
00000000003ab000	cmp	w21, #0x3
00000000003ab004	cset	w19, lt
00000000003ab008	b.lt	0x3aaf4c
00000000003ab00c	b	0x3ab014
00000000003ab010	mov	x26, x20
00000000003ab014	tbz	w19, #0x0, 0x3ab024
00000000003ab018	b	0x3ab058
00000000003ab01c	mov	x26, x25
00000000003ab020	tbnz	w19, #0x0, 0x3ab058
00000000003ab024	cmp	w26, w20
00000000003ab028	b.eq	0x3ab058
00000000003ab02c	ldr	x0, [sp, #0x8]
00000000003ab030	mov	x1, x26
00000000003ab034	mov	w2, #0x1
00000000003ab038	ldp	x29, x30, [sp, #0x70]
00000000003ab03c	ldp	x20, x19, [sp, #0x60]
00000000003ab040	ldp	x22, x21, [sp, #0x50]
00000000003ab044	ldp	x24, x23, [sp, #0x40]
00000000003ab048	ldp	x26, x25, [sp, #0x30]
00000000003ab04c	ldp	x28, x27, [sp, #0x20]
00000000003ab050	add	sp, sp, #0x80
00000000003ab054	b	__ZN5ccSet6SetMemEib
00000000003ab058	ldp	x29, x30, [sp, #0x70]
00000000003ab05c	ldp	x20, x19, [sp, #0x60]
00000000003ab060	ldp	x22, x21, [sp, #0x50]
00000000003ab064	ldp	x24, x23, [sp, #0x40]
00000000003ab068	ldp	x26, x25, [sp, #0x30]
00000000003ab06c	ldp	x28, x27, [sp, #0x20]
00000000003ab070	add	sp, sp, #0x80
00000000003ab074	ret
```

### `ccAdj::Path_BB(int) const`

- **符号原名**：`__ZNK5ccAdj7Path_BBEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：89 行

```asm
00000000003ab250	sub	sp, sp, #0x140
00000000003ab254	stp	x22, x21, [sp, #0x110]
00000000003ab258	stp	x20, x19, [sp, #0x120]
00000000003ab25c	stp	x29, x30, [sp, #0x130]
00000000003ab260	add	x29, sp, #0x130
00000000003ab264	mov	x21, x1
00000000003ab268	mov	x20, x0
00000000003ab26c	mov	x19, x8
00000000003ab270	ldr	w1, [x0, #0x24]
00000000003ab274	mov	x0, x8
00000000003ab278	bl	__ZN5ccSetC1Ei
00000000003ab27c	ldr	w1, [x20, #0x24]
00000000003ab280	sub	x0, x29, #0x78
00000000003ab284	bl	__ZN5ccSetC1Ei
00000000003ab288	ldr	w1, [x20, #0x24]
00000000003ab28c	add	x0, sp, #0x60
00000000003ab290	bl	__ZN5ccSetC1Ei
00000000003ab294	mov	x0, x19
00000000003ab298	mov	x1, x21
00000000003ab29c	mov	w2, #0x1
00000000003ab2a0	bl	__ZN5ccSet6SetMemEib
00000000003ab2a4	sub	x0, x29, #0x78
00000000003ab2a8	mov	x1, x21
00000000003ab2ac	mov	w2, #0x1
00000000003ab2b0	bl	__ZN5ccSet6SetMemEib
00000000003ab2b4	ldur	w8, [x29, #-0x28]
00000000003ab2b8	cmn	w8, #0x1
00000000003ab2bc	b.eq	0x3ab340
00000000003ab2c0	add	x0, sp, #0x60
00000000003ab2c4	bl	__ZN5ccSet5clearEv
00000000003ab2c8	sub	x0, x29, #0x78
00000000003ab2cc	mov	w1, #-0x1
00000000003ab2d0	bl	__ZNK5ccSet7NextMemEi
00000000003ab2d4	mov	x21, x0
00000000003ab2d8	cmn	w21, #0x1
00000000003ab2dc	b.eq	0x3ab318
00000000003ab2e0	add	x8, sp, #0x8
00000000003ab2e4	mov	x0, x20
00000000003ab2e8	mov	x1, x21
00000000003ab2ec	bl	__ZNK5ccAdj8Alpha_BBEi
00000000003ab2f0	add	x0, sp, #0x60
00000000003ab2f4	add	x1, sp, #0x8
00000000003ab2f8	bl	__ZN5ccSetpLERKS_
00000000003ab2fc	add	x0, sp, #0x8
00000000003ab300	bl	__ZN5ccSetD1Ev
00000000003ab304	sub	x0, x29, #0x78
00000000003ab308	mov	x1, x21
00000000003ab30c	bl	__ZNK5ccSet7NextMemEi
00000000003ab310	mov	x21, x0
00000000003ab314	b	0x3ab2d8
00000000003ab318	add	x0, sp, #0x60
00000000003ab31c	mov	x1, x19
00000000003ab320	bl	__ZN5ccSetmIERKS_
00000000003ab324	add	x1, sp, #0x60
00000000003ab328	mov	x0, x19
00000000003ab32c	bl	__ZN5ccSetpLERKS_
00000000003ab330	sub	x0, x29, #0x78
00000000003ab334	add	x1, sp, #0x60
00000000003ab338	bl	__ZN5ccSetaSERKS_
00000000003ab33c	b	0x3ab2b4
00000000003ab340	add	x0, sp, #0x60
00000000003ab344	bl	__ZN5ccSetD1Ev
00000000003ab348	sub	x0, x29, #0x78
00000000003ab34c	bl	__ZN5ccSetD1Ev
00000000003ab350	ldp	x29, x30, [sp, #0x130]
00000000003ab354	ldp	x20, x19, [sp, #0x120]
00000000003ab358	ldp	x22, x21, [sp, #0x110]
00000000003ab35c	add	sp, sp, #0x140
00000000003ab360	ret
00000000003ab364	mov	x20, x0
00000000003ab368	b	0x3ab39c
00000000003ab36c	mov	x20, x0
00000000003ab370	b	0x3ab3a4
00000000003ab374	b	0x3ab390
00000000003ab378	b	0x3ab390
00000000003ab37c	b	0x3ab390
00000000003ab380	mov	x20, x0
00000000003ab384	add	x0, sp, #0x8
00000000003ab388	bl	__ZN5ccSetD1Ev
00000000003ab38c	b	0x3ab394
00000000003ab390	mov	x20, x0
00000000003ab394	add	x0, sp, #0x60
00000000003ab398	bl	__ZN5ccSetD1Ev
00000000003ab39c	sub	x0, x29, #0x78
00000000003ab3a0	bl	__ZN5ccSetD1Ev
00000000003ab3a4	mov	x0, x19
00000000003ab3a8	bl	__ZN5ccSetD1Ev
00000000003ab3ac	mov	x0, x20
00000000003ab3b0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAdj::JoiningAtoms(ccSet const&) const`

- **符号原名**：`__ZNK5ccAdj12JoiningAtomsERK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：85 行

```asm
00000000003a8e58	sub	sp, sp, #0x50
00000000003a8e5c	stp	x22, x21, [sp, #0x20]
00000000003a8e60	stp	x20, x19, [sp, #0x30]
00000000003a8e64	stp	x29, x30, [sp, #0x40]
00000000003a8e68	add	x29, sp, #0x40
00000000003a8e6c	mov	x21, x1
00000000003a8e70	mov	x20, x0
00000000003a8e74	mov	x19, x8
00000000003a8e78	ldrsw	x1, [x0, #0x20]
00000000003a8e7c	add	x0, sp, #0x8
00000000003a8e80	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2Em
00000000003a8e84	mov	x0, x21
00000000003a8e88	mov	w1, #-0x1
00000000003a8e8c	bl	__ZNK5ccSet7NextMemEi
00000000003a8e90	mov	x22, x0
00000000003a8e94	cmn	w22, #0x1
00000000003a8e98	b.eq	0x3a8f00
00000000003a8e9c	ldr	x0, [x20, #0x18]
00000000003a8ea0	ldr	x8, [x0]
00000000003a8ea4	ldr	x8, [x8, #0x1a8]
00000000003a8ea8	mov	x1, x22
00000000003a8eac	blr	x8
00000000003a8eb0	ldrsw	x8, [x0, #0x14]
00000000003a8eb4	ldr	x9, [sp, #0x8]
00000000003a8eb8	ldr	w10, [x9, x8, lsl #2]
00000000003a8ebc	add	w10, w10, #0x1
00000000003a8ec0	str	w10, [x9, x8, lsl #2]
00000000003a8ec4	ldr	x0, [x20, #0x18]
00000000003a8ec8	ldr	x8, [x0]
00000000003a8ecc	ldr	x8, [x8, #0x1a8]
00000000003a8ed0	mov	x1, x22
00000000003a8ed4	blr	x8
00000000003a8ed8	ldrsw	x8, [x0, #0x18]
00000000003a8edc	ldr	x9, [sp, #0x8]
00000000003a8ee0	ldr	w10, [x9, x8, lsl #2]
00000000003a8ee4	add	w10, w10, #0x1
00000000003a8ee8	str	w10, [x9, x8, lsl #2]
00000000003a8eec	mov	x0, x21
00000000003a8ef0	mov	x1, x22
00000000003a8ef4	bl	__ZNK5ccSet7NextMemEi
00000000003a8ef8	mov	x22, x0
00000000003a8efc	b	0x3a8e94
00000000003a8f00	ldr	w1, [x20, #0x20]
00000000003a8f04	mov	x0, x19
00000000003a8f08	bl	__ZN5ccSetC1Ei
00000000003a8f0c	ldp	x20, x8, [sp, #0x8]
00000000003a8f10	cmp	x20, x8
00000000003a8f14	b.eq	0x3a8f58
00000000003a8f18	mov	x21, x20
00000000003a8f1c	ldr	w9, [x20]
00000000003a8f20	cmp	w9, #0x2
00000000003a8f24	b.lt	0x3a8f44
00000000003a8f28	ldr	x8, [sp, #0x8]
00000000003a8f2c	sub	x8, x21, x8
00000000003a8f30	lsr	x1, x8, #2
00000000003a8f34	mov	x0, x19
00000000003a8f38	mov	w2, #0x1
00000000003a8f3c	bl	__ZN5ccSet6SetMemEib
00000000003a8f40	ldr	x8, [sp, #0x10]
00000000003a8f44	add	x20, x20, #0x4
00000000003a8f48	add	x21, x21, #0x4
00000000003a8f4c	cmp	x20, x8
00000000003a8f50	b.ne	0x3a8f1c
00000000003a8f54	ldr	x20, [sp, #0x8]
00000000003a8f58	cbz	x20, 0x3a8f68
00000000003a8f5c	str	x20, [sp, #0x10]
00000000003a8f60	mov	x0, x20
00000000003a8f64	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a8f68	ldp	x29, x30, [sp, #0x40]
00000000003a8f6c	ldp	x20, x19, [sp, #0x30]
00000000003a8f70	ldp	x22, x21, [sp, #0x20]
00000000003a8f74	add	sp, sp, #0x50
00000000003a8f78	ret
00000000003a8f7c	b	0x3a8f90
00000000003a8f80	mov	x20, x0
00000000003a8f84	mov	x0, x19
00000000003a8f88	bl	__ZN5ccSetD1Ev
00000000003a8f8c	b	0x3a8f94
00000000003a8f90	mov	x20, x0
00000000003a8f94	ldr	x0, [sp, #0x8]
00000000003a8f98	cbz	x0, 0x3a8fa4
00000000003a8f9c	str	x0, [sp, #0x10]
00000000003a8fa0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a8fa4	mov	x0, x20
00000000003a8fa8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAdj::BondsAreConnected(ccSet const&) const`

- **符号原名**：`__ZNK5ccAdj17BondsAreConnectedERK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：77 行

```asm
00000000003aa840	sub	sp, sp, #0xe0
00000000003aa844	stp	x22, x21, [sp, #0xb0]
00000000003aa848	stp	x20, x19, [sp, #0xc0]
00000000003aa84c	stp	x29, x30, [sp, #0xd0]
00000000003aa850	add	x29, sp, #0xd0
00000000003aa854	ldr	w8, [x1, #0x50]
00000000003aa858	cmn	w8, #0x1
00000000003aa85c	b.eq	0x3aa8ec
00000000003aa860	mov	x19, x1
00000000003aa864	mov	x20, x0
00000000003aa868	ldr	w8, [x1, #0x48]
00000000003aa86c	ldr	w9, [x0, #0x24]
00000000003aa870	cmp	w8, w9
00000000003aa874	b.ne	0x3aa8f4
00000000003aa878	mov	x0, x19
00000000003aa87c	mov	w1, #-0x1
00000000003aa880	bl	__ZNK5ccSet7NextMemEi
00000000003aa884	mov	x21, x0
00000000003aa888	mov	x8, sp
00000000003aa88c	mov	x0, x19
00000000003aa890	bl	__ZNK5ccSetcoEv
00000000003aa894	add	x8, sp, #0x58
00000000003aa898	mov	x2, sp
00000000003aa89c	mov	x0, x20
00000000003aa8a0	mov	x1, x21
00000000003aa8a4	bl	__ZNK5ccAdj7Path_BBEiRK5ccSet
00000000003aa8a8	ldr	w20, [sp, #0xac]
00000000003aa8ac	tbz	w20, #0x1f, 0x3aa8c0
00000000003aa8b0	add	x0, sp, #0x58
00000000003aa8b4	bl	__ZNK5ccSet14CountTotalBitsEv
00000000003aa8b8	mov	x20, x0
00000000003aa8bc	str	w0, [sp, #0xac]
00000000003aa8c0	ldr	w0, [x19, #0x54]
00000000003aa8c4	tbz	w0, #0x1f, 0x3aa8d4
00000000003aa8c8	mov	x0, x19
00000000003aa8cc	bl	__ZNK5ccSet14CountTotalBitsEv
00000000003aa8d0	str	w0, [x19, #0x54]
00000000003aa8d4	cmp	w20, w0
00000000003aa8d8	cset	w19, eq
00000000003aa8dc	add	x0, sp, #0x58
00000000003aa8e0	bl	__ZN5ccSetD1Ev
00000000003aa8e4	mov	x0, sp
00000000003aa8e8	b	0x3aa928
00000000003aa8ec	mov	w19, #0x1
00000000003aa8f0	b	0x3aa92c
00000000003aa8f4	add	x0, sp, #0x58
00000000003aa8f8	mov	x1, x19
00000000003aa8fc	bl	__ZN5ccSetC1ERKS_
00000000003aa900	ldr	w1, [x20, #0x24]
00000000003aa904	add	x0, sp, #0x58
00000000003aa908	mov	w2, #0x0
00000000003aa90c	mov	w3, #0x1
00000000003aa910	bl	__ZN5ccSet6ResizeEibb
00000000003aa914	add	x1, sp, #0x58
00000000003aa918	mov	x0, x20
00000000003aa91c	bl	__ZNK5ccAdj17BondsAreConnectedERK5ccSet
00000000003aa920	mov	x19, x0
00000000003aa924	add	x0, sp, #0x58
00000000003aa928	bl	__ZN5ccSetD1Ev
00000000003aa92c	mov	x0, x19
00000000003aa930	ldp	x29, x30, [sp, #0xd0]
00000000003aa934	ldp	x20, x19, [sp, #0xc0]
00000000003aa938	ldp	x22, x21, [sp, #0xb0]
00000000003aa93c	add	sp, sp, #0xe0
00000000003aa940	ret
00000000003aa944	mov	x19, x0
00000000003aa948	add	x0, sp, #0x58
00000000003aa94c	bl	__ZN5ccSetD1Ev
00000000003aa950	b	0x3aa958
00000000003aa954	mov	x19, x0
00000000003aa958	mov	x0, sp
00000000003aa95c	b	0x3aa968
00000000003aa960	mov	x19, x0
00000000003aa964	add	x0, sp, #0x58
00000000003aa968	bl	__ZN5ccSetD1Ev
00000000003aa96c	mov	x0, x19
00000000003aa970	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAdj::AtomsAreConnected(ccSet const&) const`

- **符号原名**：`__ZNK5ccAdj17AtomsAreConnectedERK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：68 行

```asm
00000000003aa690	sub	sp, sp, #0xe0
00000000003aa694	stp	x22, x21, [sp, #0xb0]
00000000003aa698	stp	x20, x19, [sp, #0xc0]
00000000003aa69c	stp	x29, x30, [sp, #0xd0]
00000000003aa6a0	add	x29, sp, #0xd0
00000000003aa6a4	ldr	w8, [x1, #0x50]
00000000003aa6a8	cmn	w8, #0x1
00000000003aa6ac	b.eq	0x3aa718
00000000003aa6b0	mov	x20, x1
00000000003aa6b4	mov	x19, x0
00000000003aa6b8	ldr	w8, [x1, #0x48]
00000000003aa6bc	ldr	w9, [x0, #0x20]
00000000003aa6c0	cmp	w8, w9
00000000003aa6c4	b.ne	0x3aa720
00000000003aa6c8	mov	x0, x20
00000000003aa6cc	mov	w1, #-0x1
00000000003aa6d0	bl	__ZNK5ccSet7NextMemEi
00000000003aa6d4	mov	x21, x0
00000000003aa6d8	mov	x8, sp
00000000003aa6dc	mov	x0, x20
00000000003aa6e0	bl	__ZNK5ccSetcoEv
00000000003aa6e4	add	x8, sp, #0x58
00000000003aa6e8	mov	x2, sp
00000000003aa6ec	mov	x0, x19
00000000003aa6f0	mov	x1, x21
00000000003aa6f4	bl	__ZNK5ccAdj7Path_AAEiRK5ccSet
00000000003aa6f8	add	x0, sp, #0x58
00000000003aa6fc	mov	x1, x20
00000000003aa700	bl	__ZNK5ccSeteqERKS_
00000000003aa704	mov	x19, x0
00000000003aa708	add	x0, sp, #0x58
00000000003aa70c	bl	__ZN5ccSetD1Ev
00000000003aa710	mov	x0, sp
00000000003aa714	b	0x3aa754
00000000003aa718	mov	w19, #0x1
00000000003aa71c	b	0x3aa758
00000000003aa720	add	x0, sp, #0x58
00000000003aa724	mov	x1, x20
00000000003aa728	bl	__ZN5ccSetC1ERKS_
00000000003aa72c	ldr	w1, [x19, #0x20]
00000000003aa730	add	x0, sp, #0x58
00000000003aa734	mov	w2, #0x0
00000000003aa738	mov	w3, #0x1
00000000003aa73c	bl	__ZN5ccSet6ResizeEibb
00000000003aa740	add	x1, sp, #0x58
00000000003aa744	mov	x0, x19
00000000003aa748	bl	__ZNK5ccAdj17AtomsAreConnectedERK5ccSet
00000000003aa74c	mov	x19, x0
00000000003aa750	add	x0, sp, #0x58
00000000003aa754	bl	__ZN5ccSetD1Ev
00000000003aa758	mov	x0, x19
00000000003aa75c	ldp	x29, x30, [sp, #0xd0]
00000000003aa760	ldp	x20, x19, [sp, #0xc0]
00000000003aa764	ldp	x22, x21, [sp, #0xb0]
00000000003aa768	add	sp, sp, #0xe0
00000000003aa76c	ret
00000000003aa770	mov	x19, x0
00000000003aa774	add	x0, sp, #0x58
00000000003aa778	bl	__ZN5ccSetD1Ev
00000000003aa77c	b	0x3aa784
00000000003aa780	mov	x19, x0
00000000003aa784	mov	x0, sp
00000000003aa788	b	0x3aa794
00000000003aa78c	mov	x19, x0
00000000003aa790	add	x0, sp, #0x58
00000000003aa794	bl	__ZN5ccSetD1Ev
00000000003aa798	mov	x0, x19
00000000003aa79c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAdj::GetVarAttachAtoms(std::__1::map<int, ccVarAttachAtom const*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccVarAttachAtom const*>>>&, ccSet const*) const`

- **符号原名**：`__ZNK5ccAdj17GetVarAttachAtomsERNSt3__13mapIiPK15ccVarAttachAtomNS0_4lessIiEENS0_9allocatorINS0_4pairIKiS4_EEEEEEPK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：68 行

```asm
00000000003ab620	sub	sp, sp, #0x70
00000000003ab624	stp	x26, x25, [sp, #0x20]
00000000003ab628	stp	x24, x23, [sp, #0x30]
00000000003ab62c	stp	x22, x21, [sp, #0x40]
00000000003ab630	stp	x20, x19, [sp, #0x50]
00000000003ab634	stp	x29, x30, [sp, #0x60]
00000000003ab638	add	x29, sp, #0x60
00000000003ab63c	mov	x19, x2
00000000003ab640	mov	x20, x1
00000000003ab644	mov	x21, x0
00000000003ab648	add	x22, x0, #0x58
00000000003ab64c	mov	x0, x22
00000000003ab650	mov	w1, #-0x1
00000000003ab654	bl	__ZNK5ccSet7NextMemEi
00000000003ab658	str	w0, [sp, #0xc]
00000000003ab65c	cmn	w0, #0x1
00000000003ab660	b.eq	0x3ab714
00000000003ab664	mov	x1, x0
00000000003ab668	add	x25, sp, #0xc
00000000003ab66c	adrp	x23, 1529 ; 0x9a4000
00000000003ab670	ldr	x23, [x23, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003ab674	cbz	x19, 0x3ab688
00000000003ab678	mov	x0, x19
00000000003ab67c	bl	__ZNK5ccSet5IsMemEi
00000000003ab680	cbz	w0, 0x3ab6f8
00000000003ab684	ldr	w1, [sp, #0xc]
00000000003ab688	ldr	x0, [x21, #0x18]
00000000003ab68c	ldr	x8, [x0]
00000000003ab690	ldr	x8, [x8, #0x198]
00000000003ab694	blr	x8
00000000003ab698	mov	x24, x0
00000000003ab69c	ldr	x8, [x0]
00000000003ab6a0	ldr	x8, [x8, #0x48]
00000000003ab6a4	blr	x8
00000000003ab6a8	cbz	w0, 0x3ab6d0
00000000003ab6ac	str	x25, [sp, #0x18]
00000000003ab6b0	add	x1, sp, #0xc
00000000003ab6b4	add	x3, sp, #0x18
00000000003ab6b8	add	x4, sp, #0x10
00000000003ab6bc	mov	x0, x20
00000000003ab6c0	mov	x2, x23
00000000003ab6c4	bl	__ZNSt3__16__treeINS_12__value_typeIiPK15ccVarAttachAtomEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000003ab6c8	str	x24, [x0, #0x28]
00000000003ab6cc	b	0x3ab6f8
00000000003ab6d0	ldr	x8, [x24]
00000000003ab6d4	ldr	x8, [x8, #0x50]
00000000003ab6d8	mov	x0, x24
00000000003ab6dc	blr	x8
00000000003ab6e0	cbz	w0, 0x3ab6f8
00000000003ab6e4	ldr	w8, [x24, #0x60]
00000000003ab6e8	cmn	w8, #0x7
00000000003ab6ec	b.ne	0x3ab6f8
00000000003ab6f0	add	x24, x24, #0xd0
00000000003ab6f4	b	0x3ab6ac
00000000003ab6f8	ldr	w1, [sp, #0xc]
00000000003ab6fc	mov	x0, x22
00000000003ab700	bl	__ZNK5ccSet7NextMemEi
00000000003ab704	mov	x1, x0
00000000003ab708	str	w0, [sp, #0xc]
00000000003ab70c	cmn	w0, #0x1
00000000003ab710	b.ne	0x3ab674
00000000003ab714	ldp	x29, x30, [sp, #0x60]
00000000003ab718	ldp	x20, x19, [sp, #0x50]
00000000003ab71c	ldp	x22, x21, [sp, #0x40]
00000000003ab720	ldp	x24, x23, [sp, #0x30]
00000000003ab724	ldp	x26, x25, [sp, #0x20]
00000000003ab728	add	sp, sp, #0x70
00000000003ab72c	ret
```

### `ccAdj::Alpha_BB(int) const`

- **符号原名**：`__ZNK5ccAdj8Alpha_BBEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：66 行

```asm
00000000003a8d50	sub	sp, sp, #0xe0
00000000003a8d54	stp	x22, x21, [sp, #0xb0]
00000000003a8d58	stp	x20, x19, [sp, #0xc0]
00000000003a8d5c	stp	x29, x30, [sp, #0xd0]
00000000003a8d60	add	x29, sp, #0xd0
00000000003a8d64	mov	x20, x1
00000000003a8d68	mov	x21, x0
00000000003a8d6c	mov	x19, x8
00000000003a8d70	ldr	x8, [x0, #0xb8]
00000000003a8d74	cbz	x8, 0x3a8dac
00000000003a8d78	mov	x0, x21
00000000003a8d7c	mov	w1, #0x0
00000000003a8d80	bl	__ZNK5ccAdj8GetAlphaEb
00000000003a8d84	add	x0, x0, #0xe0
00000000003a8d88	mov	x1, x20
00000000003a8d8c	bl	__ZNK10ccSetArrayixEi
00000000003a8d90	mov	x1, x0
00000000003a8d94	mov	x0, x19
00000000003a8d98	ldp	x29, x30, [sp, #0xd0]
00000000003a8d9c	ldp	x20, x19, [sp, #0xc0]
00000000003a8da0	ldp	x22, x21, [sp, #0xb0]
00000000003a8da4	add	sp, sp, #0xe0
00000000003a8da8	b	__ZN5ccSetC1ERKS_
00000000003a8dac	ldr	x0, [x21, #0x18]
00000000003a8db0	ldr	x8, [x0]
00000000003a8db4	ldr	x8, [x8, #0x1a8]
00000000003a8db8	mov	x1, x20
00000000003a8dbc	blr	x8
00000000003a8dc0	mov	x22, x0
00000000003a8dc4	ldr	w1, [x0, #0x14]
00000000003a8dc8	add	x8, sp, #0x58
00000000003a8dcc	mov	x0, x21
00000000003a8dd0	bl	__ZNK5ccAdj8Alpha_ABEi
00000000003a8dd4	ldr	w1, [x22, #0x18]
00000000003a8dd8	mov	x8, sp
00000000003a8ddc	mov	x0, x21
00000000003a8de0	bl	__ZNK5ccAdj8Alpha_ABEi
00000000003a8de4	add	x0, sp, #0x58
00000000003a8de8	mov	x1, sp
00000000003a8dec	mov	x8, x19
00000000003a8df0	bl	__ZNK5ccSetorERKS_
00000000003a8df4	mov	x0, sp
00000000003a8df8	bl	__ZN5ccSetD1Ev
00000000003a8dfc	add	x0, sp, #0x58
00000000003a8e00	bl	__ZN5ccSetD1Ev
00000000003a8e04	mov	x0, x19
00000000003a8e08	mov	x1, x20
00000000003a8e0c	mov	w2, #0x0
00000000003a8e10	bl	__ZN5ccSet6SetMemEib
00000000003a8e14	ldp	x29, x30, [sp, #0xd0]
00000000003a8e18	ldp	x20, x19, [sp, #0xc0]
00000000003a8e1c	ldp	x22, x21, [sp, #0xb0]
00000000003a8e20	add	sp, sp, #0xe0
00000000003a8e24	ret
00000000003a8e28	mov	x20, x0
00000000003a8e2c	mov	x0, x19
00000000003a8e30	b	0x3a8e4c
00000000003a8e34	mov	x20, x0
00000000003a8e38	mov	x0, sp
00000000003a8e3c	bl	__ZN5ccSetD1Ev
00000000003a8e40	b	0x3a8e48
00000000003a8e44	mov	x20, x0
00000000003a8e48	add	x0, sp, #0x58
00000000003a8e4c	bl	__ZN5ccSetD1Ev
00000000003a8e50	mov	x0, x20
00000000003a8e54	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAdj::HasDegenerateCoordinates() const`

- **符号原名**：`__ZNK5ccAdj24HasDegenerateCoordinatesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：62 行

```asm
00000000003a9b30	stp	x22, x21, [sp, #-0x30]!
00000000003a9b34	stp	x20, x19, [sp, #0x10]
00000000003a9b38	stp	x29, x30, [sp, #0x20]
00000000003a9b3c	add	x29, sp, #0x20
00000000003a9b40	mov	x19, x0
00000000003a9b44	ldr	w8, [x0, #0xb0]
00000000003a9b48	cbnz	w8, 0x3a9c0c
00000000003a9b4c	mov	w8, #-0x1
00000000003a9b50	str	w8, [x19, #0xb0]
00000000003a9b54	ldr	x0, [x19, #0x18]
00000000003a9b58	ldr	x8, [x0]
00000000003a9b5c	ldr	x8, [x8, #0x138]
00000000003a9b60	blr	x8
00000000003a9b64	cmp	w0, #0x1
00000000003a9b68	b.lt	0x3a9c0c
00000000003a9b6c	mov	w20, #0x0
00000000003a9b70	ldr	x0, [x19, #0x18]
00000000003a9b74	ldr	x8, [x0]
00000000003a9b78	ldr	x8, [x8, #0x1a8]
00000000003a9b7c	mov	x1, x20
00000000003a9b80	blr	x8
00000000003a9b84	mov	x22, x0
00000000003a9b88	ldr	x0, [x19, #0x18]
00000000003a9b8c	ldr	w1, [x22, #0x14]
00000000003a9b90	ldr	x8, [x0]
00000000003a9b94	ldr	x8, [x8, #0x198]
00000000003a9b98	blr	x8
00000000003a9b9c	mov	x21, x0
00000000003a9ba0	ldr	x0, [x19, #0x18]
00000000003a9ba4	ldr	w1, [x22, #0x18]
00000000003a9ba8	ldr	x8, [x0]
00000000003a9bac	ldr	x8, [x8, #0x198]
00000000003a9bb0	blr	x8
00000000003a9bb4	ldr	d0, [x21, #0x18]
00000000003a9bb8	ldr	d1, [x0, #0x18]
00000000003a9bbc	fcmp	d0, d1
00000000003a9bc0	b.ne	0x3a9be4
00000000003a9bc4	ldr	d0, [x21, #0x20]
00000000003a9bc8	ldr	d1, [x0, #0x20]
00000000003a9bcc	fcmp	d0, d1
00000000003a9bd0	b.ne	0x3a9be4
00000000003a9bd4	ldr	d0, [x21, #0x28]
00000000003a9bd8	ldr	d1, [x0, #0x28]
00000000003a9bdc	fcmp	d0, d1
00000000003a9be0	b.eq	0x3a9c04
00000000003a9be4	add	w20, w20, #0x1
00000000003a9be8	ldr	x0, [x19, #0x18]
00000000003a9bec	ldr	x8, [x0]
00000000003a9bf0	ldr	x8, [x8, #0x138]
00000000003a9bf4	blr	x8
00000000003a9bf8	cmp	w20, w0
00000000003a9bfc	b.lt	0x3a9b70
00000000003a9c00	b	0x3a9c0c
00000000003a9c04	mov	w8, #0x1
00000000003a9c08	str	w8, [x19, #0xb0]
00000000003a9c0c	ldr	w8, [x19, #0xb0]
00000000003a9c10	cmp	w8, #0x1
00000000003a9c14	cset	w0, eq
00000000003a9c18	ldp	x29, x30, [sp, #0x20]
00000000003a9c1c	ldp	x20, x19, [sp, #0x10]
00000000003a9c20	ldp	x22, x21, [sp], #0x30
00000000003a9c24	ret
```

### `ccAdj::~ccAdj()`

- **符号原名**：`__ZN5ccAdjD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：61 行

```asm
00000000003a8828	stp	x22, x21, [sp, #-0x30]!
00000000003a882c	stp	x20, x19, [sp, #0x10]
00000000003a8830	stp	x29, x30, [sp, #0x20]
00000000003a8834	add	x29, sp, #0x20
00000000003a8838	mov	x19, x0
00000000003a883c	adrp	x8, 1567 ; 0x9c7000
00000000003a8840	add	x8, x8, #0xb48
00000000003a8844	str	x8, [x0]
00000000003a8848	ldr	x0, [x0, #0xb8]
00000000003a884c	cbz	x0, 0x3a885c
00000000003a8850	ldr	x8, [x0]
00000000003a8854	ldr	x8, [x8, #0x8]
00000000003a8858	blr	x8
00000000003a885c	str	xzr, [x19, #0xb8]
00000000003a8860	ldr	x0, [x19, #0xc0]
00000000003a8864	cbz	x0, 0x3a8874
00000000003a8868	ldr	x8, [x0]
00000000003a886c	ldr	x8, [x8, #0x8]
00000000003a8870	blr	x8
00000000003a8874	str	xzr, [x19, #0xc0]
00000000003a8878	ldr	x0, [x19, #0xd0]
00000000003a887c	cbz	x0, 0x3a888c
00000000003a8880	ldr	x8, [x0]
00000000003a8884	ldr	x8, [x8, #0x8]
00000000003a8888	blr	x8
00000000003a888c	str	xzr, [x19, #0xd0]
00000000003a8890	ldr	x0, [x19, #0xc8]
00000000003a8894	cbz	x0, 0x3a88a0
00000000003a8898	bl	__ZN10ccRingInfoD1Ev
00000000003a889c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a88a0	str	xzr, [x19, #0xc8]
00000000003a88a4	ldrb	w8, [x19, #0x50]
00000000003a88a8	cbz	w8, 0x3a88f0
00000000003a88ac	ldr	w8, [x19, #0x20]
00000000003a88b0	cmp	w8, #0x1
00000000003a88b4	b.lt	0x3a88f0
00000000003a88b8	mov	x20, #0x0
00000000003a88bc	mov	w21, #0x28
00000000003a88c0	ldr	x9, [x19, #0x38]
00000000003a88c4	add	x9, x9, x21
00000000003a88c8	ldr	x0, [x9], #-0x20
00000000003a88cc	cmp	x9, x0
00000000003a88d0	ccmp	x0, #0x0, #0x4, ne
00000000003a88d4	b.eq	0x3a88e0
00000000003a88d8	bl	0x889274 ; symbol stub for: __ZdaPv
00000000003a88dc	ldr	w8, [x19, #0x20]
00000000003a88e0	add	x20, x20, #0x1
00000000003a88e4	add	x21, x21, #0x38
00000000003a88e8	cmp	x20, w8, sxtw
00000000003a88ec	b.lt	0x3a88c0
00000000003a88f0	add	x0, x19, #0x58
00000000003a88f4	bl	__ZN5ccSetD1Ev
00000000003a88f8	ldr	x0, [x19, #0x38]
00000000003a88fc	cbz	x0, 0x3a8908
00000000003a8900	str	x0, [x19, #0x40]
00000000003a8904	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a8908	mov	x0, x19
00000000003a890c	ldp	x29, x30, [sp, #0x20]
00000000003a8910	ldp	x20, x19, [sp, #0x10]
00000000003a8914	ldp	x22, x21, [sp], #0x30
00000000003a8918	b	__ZN8ccObjectD2Ev
```

### `ccAdj::IncreaseAtomCapacity(int)`

- **符号原名**：`__ZN5ccAdj20IncreaseAtomCapacityEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：55 行

```asm
00000000003a8494	stp	x26, x25, [sp, #-0x50]!
00000000003a8498	stp	x24, x23, [sp, #0x10]
00000000003a849c	stp	x22, x21, [sp, #0x20]
00000000003a84a0	stp	x20, x19, [sp, #0x30]
00000000003a84a4	stp	x29, x30, [sp, #0x40]
00000000003a84a8	add	x29, sp, #0x40
00000000003a84ac	ldr	x23, [x0, #0x38]
00000000003a84b0	mov	w8, #0x38
00000000003a84b4	smaddl	x8, w1, w8, x23
00000000003a84b8	ldp	w22, w8, [x8]
00000000003a84bc	sxtw	x22, w22
00000000003a84c0	cmp	w22, w8
00000000003a84c4	b.lt	0x3a8558
00000000003a84c8	mov	x19, x0
00000000003a84cc	sxtw	x24, w1
00000000003a84d0	add	w8, w22, w22, lsl #1
00000000003a84d4	cmp	w8, #0x0
00000000003a84d8	cinc	w8, w8, lt
00000000003a84dc	asr	w25, w8, #1
00000000003a84e0	and	w8, w8, #0xfffffffe
00000000003a84e4	sbfiz	x8, x8, #2, #32
00000000003a84e8	cmp	w22, #0x0
00000000003a84ec	csinv	x0, x8, xzr, ge
00000000003a84f0	bl	0x88928c ; symbol stub for: __Znam
00000000003a84f4	mov	x20, x0
00000000003a84f8	add	x21, x0, w25, sxtw #2
00000000003a84fc	mov	w8, #0x38
00000000003a8500	smaddl	x26, w24, w8, x23
00000000003a8504	ldr	x1, [x26, #0x28]
00000000003a8508	lsl	x22, x22, #2
00000000003a850c	mov	x2, x22
00000000003a8510	bl	0x889688 ; symbol stub for: _memcpy
00000000003a8514	ldr	x1, [x26, #0x30]
00000000003a8518	mov	x0, x21
00000000003a851c	mov	x2, x22
00000000003a8520	bl	0x889688 ; symbol stub for: _memcpy
00000000003a8524	ldr	x0, [x26, #0x28]
00000000003a8528	add	x8, x26, #0x8
00000000003a852c	cmp	x0, x8
00000000003a8530	ccmp	x0, #0x0, #0x4, ne
00000000003a8534	b.eq	0x3a8540
00000000003a8538	bl	0x889274 ; symbol stub for: __ZdaPv
00000000003a853c	ldr	x23, [x19, #0x38]
00000000003a8540	mov	w8, #0x38
00000000003a8544	smaddl	x8, w24, w8, x23
00000000003a8548	stp	x20, x21, [x8, #0x28]
00000000003a854c	str	w25, [x8, #0x4]
00000000003a8550	mov	w8, #0x1
00000000003a8554	strb	w8, [x19, #0x50]
00000000003a8558	ldp	x29, x30, [sp, #0x40]
00000000003a855c	ldp	x20, x19, [sp, #0x30]
00000000003a8560	ldp	x22, x21, [sp, #0x20]
00000000003a8564	ldp	x24, x23, [sp, #0x10]
00000000003a8568	ldp	x26, x25, [sp], #0x50
00000000003a856c	ret
```

### `ccAdj::Alpha_AA(int) const`

- **符号原名**：`__ZNK5ccAdj8Alpha_AAEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：54 行

```asm
00000000003a8ae4	stp	x24, x23, [sp, #-0x40]!
00000000003a8ae8	stp	x22, x21, [sp, #0x10]
00000000003a8aec	stp	x20, x19, [sp, #0x20]
00000000003a8af0	stp	x29, x30, [sp, #0x30]
00000000003a8af4	add	x29, sp, #0x30
00000000003a8af8	mov	x21, x1
00000000003a8afc	mov	x20, x0
00000000003a8b00	mov	x19, x8
00000000003a8b04	ldr	x8, [x0, #0xb8]
00000000003a8b08	cbz	x8, 0x3a8b40
00000000003a8b0c	mov	x0, x20
00000000003a8b10	mov	w1, #0x0
00000000003a8b14	bl	__ZNK5ccAdj8GetAlphaEb
00000000003a8b18	add	x0, x0, #0x38
00000000003a8b1c	mov	x1, x21
00000000003a8b20	bl	__ZNK10ccSetArrayixEi
00000000003a8b24	mov	x1, x0
00000000003a8b28	mov	x0, x19
00000000003a8b2c	ldp	x29, x30, [sp, #0x30]
00000000003a8b30	ldp	x20, x19, [sp, #0x20]
00000000003a8b34	ldp	x22, x21, [sp, #0x10]
00000000003a8b38	ldp	x24, x23, [sp], #0x40
00000000003a8b3c	b	__ZN5ccSetC1ERKS_
00000000003a8b40	ldr	w1, [x20, #0x20]
00000000003a8b44	mov	x0, x19
00000000003a8b48	bl	__ZN5ccSetC1Ei
00000000003a8b4c	sxtw	x22, w21
00000000003a8b50	ldr	x8, [x20, #0x38]
00000000003a8b54	mov	w23, #0x38
00000000003a8b58	smull	x9, w21, w23
00000000003a8b5c	ldr	w8, [x8, x9]
00000000003a8b60	cmp	w8, #0x0
00000000003a8b64	b.le	0x3a8b94
00000000003a8b68	sub	x21, x8, #0x1
00000000003a8b6c	ldr	x9, [x20, #0x38]
00000000003a8b70	smaddl	x9, w22, w23, x9
00000000003a8b74	ldr	x9, [x9, #0x28]
00000000003a8b78	add	x8, x9, x8, lsl #2
00000000003a8b7c	ldur	w1, [x8, #-0x4]
00000000003a8b80	mov	x0, x19
00000000003a8b84	mov	w2, #0x1
00000000003a8b88	bl	__ZN5ccSet6SetMemEib
00000000003a8b8c	mov	x8, x21
00000000003a8b90	b	0x3a8b60
00000000003a8b94	ldp	x29, x30, [sp, #0x30]
00000000003a8b98	ldp	x20, x19, [sp, #0x20]
00000000003a8b9c	ldp	x22, x21, [sp, #0x10]
00000000003a8ba0	ldp	x24, x23, [sp], #0x40
00000000003a8ba4	ret
00000000003a8ba8	mov	x20, x0
00000000003a8bac	mov	x0, x19
00000000003a8bb0	bl	__ZN5ccSetD1Ev
00000000003a8bb4	mov	x0, x20
00000000003a8bb8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAdj::Alpha_AB(int) const`

- **符号原名**：`__ZNK5ccAdj8Alpha_ABEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：54 行

```asm
00000000003a8bbc	stp	x24, x23, [sp, #-0x40]!
00000000003a8bc0	stp	x22, x21, [sp, #0x10]
00000000003a8bc4	stp	x20, x19, [sp, #0x20]
00000000003a8bc8	stp	x29, x30, [sp, #0x30]
00000000003a8bcc	add	x29, sp, #0x30
00000000003a8bd0	mov	x21, x1
00000000003a8bd4	mov	x20, x0
00000000003a8bd8	mov	x19, x8
00000000003a8bdc	ldr	x8, [x0, #0xb8]
00000000003a8be0	cbz	x8, 0x3a8c18
00000000003a8be4	mov	x0, x20
00000000003a8be8	mov	w1, #0x0
00000000003a8bec	bl	__ZNK5ccAdj8GetAlphaEb
00000000003a8bf0	add	x0, x0, #0x70
00000000003a8bf4	mov	x1, x21
00000000003a8bf8	bl	__ZNK10ccSetArrayixEi
00000000003a8bfc	mov	x1, x0
00000000003a8c00	mov	x0, x19
00000000003a8c04	ldp	x29, x30, [sp, #0x30]
00000000003a8c08	ldp	x20, x19, [sp, #0x20]
00000000003a8c0c	ldp	x22, x21, [sp, #0x10]
00000000003a8c10	ldp	x24, x23, [sp], #0x40
00000000003a8c14	b	__ZN5ccSetC1ERKS_
00000000003a8c18	ldr	w1, [x20, #0x24]
00000000003a8c1c	mov	x0, x19
00000000003a8c20	bl	__ZN5ccSetC1Ei
00000000003a8c24	sxtw	x22, w21
00000000003a8c28	ldr	x8, [x20, #0x38]
00000000003a8c2c	mov	w23, #0x38
00000000003a8c30	smull	x9, w21, w23
00000000003a8c34	ldr	w8, [x8, x9]
00000000003a8c38	cmp	w8, #0x0
00000000003a8c3c	b.le	0x3a8c6c
00000000003a8c40	sub	x21, x8, #0x1
00000000003a8c44	ldr	x9, [x20, #0x38]
00000000003a8c48	smaddl	x9, w22, w23, x9
00000000003a8c4c	ldr	x9, [x9, #0x30]
00000000003a8c50	add	x8, x9, x8, lsl #2
00000000003a8c54	ldur	w1, [x8, #-0x4]
00000000003a8c58	mov	x0, x19
00000000003a8c5c	mov	w2, #0x1
00000000003a8c60	bl	__ZN5ccSet6SetMemEib
00000000003a8c64	mov	x8, x21
00000000003a8c68	b	0x3a8c38
00000000003a8c6c	ldp	x29, x30, [sp, #0x30]
00000000003a8c70	ldp	x20, x19, [sp, #0x20]
00000000003a8c74	ldp	x22, x21, [sp, #0x10]
00000000003a8c78	ldp	x24, x23, [sp], #0x40
00000000003a8c7c	ret
00000000003a8c80	mov	x20, x0
00000000003a8c84	mov	x0, x19
00000000003a8c88	bl	__ZN5ccSetD1Ev
00000000003a8c8c	mov	x0, x20
00000000003a8c90	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAdj::Alpha_BA(int) const`

- **符号原名**：`__ZNK5ccAdj8Alpha_BAEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：47 行

```asm
00000000003a8c94	stp	x22, x21, [sp, #-0x30]!
00000000003a8c98	stp	x20, x19, [sp, #0x10]
00000000003a8c9c	stp	x29, x30, [sp, #0x20]
00000000003a8ca0	add	x29, sp, #0x20
00000000003a8ca4	mov	x20, x1
00000000003a8ca8	mov	x21, x0
00000000003a8cac	mov	x19, x8
00000000003a8cb0	ldr	x8, [x0, #0xb8]
00000000003a8cb4	cbz	x8, 0x3a8ce8
00000000003a8cb8	mov	x0, x21
00000000003a8cbc	mov	w1, #0x0
00000000003a8cc0	bl	__ZNK5ccAdj8GetAlphaEb
00000000003a8cc4	add	x0, x0, #0xa8
00000000003a8cc8	mov	x1, x20
00000000003a8ccc	bl	__ZNK10ccSetArrayixEi
00000000003a8cd0	mov	x1, x0
00000000003a8cd4	mov	x0, x19
00000000003a8cd8	ldp	x29, x30, [sp, #0x20]
00000000003a8cdc	ldp	x20, x19, [sp, #0x10]
00000000003a8ce0	ldp	x22, x21, [sp], #0x30
00000000003a8ce4	b	__ZN5ccSetC1ERKS_
00000000003a8ce8	ldr	w1, [x21, #0x20]
00000000003a8cec	mov	x0, x19
00000000003a8cf0	bl	__ZN5ccSetC1Ei
00000000003a8cf4	ldr	x0, [x21, #0x18]
00000000003a8cf8	ldr	x8, [x0]
00000000003a8cfc	ldr	x8, [x8, #0x1a8]
00000000003a8d00	mov	x1, x20
00000000003a8d04	blr	x8
00000000003a8d08	mov	x20, x0
00000000003a8d0c	ldr	w1, [x0, #0x14]
00000000003a8d10	mov	x0, x19
00000000003a8d14	mov	w2, #0x1
00000000003a8d18	bl	__ZN5ccSet6SetMemEib
00000000003a8d1c	ldr	w1, [x20, #0x18]
00000000003a8d20	mov	x0, x19
00000000003a8d24	mov	w2, #0x1
00000000003a8d28	bl	__ZN5ccSet6SetMemEib
00000000003a8d2c	ldp	x29, x30, [sp, #0x20]
00000000003a8d30	ldp	x20, x19, [sp, #0x10]
00000000003a8d34	ldp	x22, x21, [sp], #0x30
00000000003a8d38	ret
00000000003a8d3c	mov	x20, x0
00000000003a8d40	mov	x0, x19
00000000003a8d44	bl	__ZN5ccSetD1Ev
00000000003a8d48	mov	x0, x20
00000000003a8d4c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAdj::IsBondedToIndeterminateAtom(int) const`

- **符号原名**：`__ZNK5ccAdj27IsBondedToIndeterminateAtomEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：47 行

```asm
00000000003ae9b8	stp	x24, x23, [sp, #-0x40]!
00000000003ae9bc	stp	x22, x21, [sp, #0x10]
00000000003ae9c0	stp	x20, x19, [sp, #0x20]
00000000003ae9c4	stp	x29, x30, [sp, #0x30]
00000000003ae9c8	add	x29, sp, #0x30
00000000003ae9cc	ldr	x8, [x0, #0x18]
00000000003ae9d0	cbz	x8, 0x3aea5c
00000000003ae9d4	mov	x19, x0
00000000003ae9d8	ldr	x8, [x0, #0x38]
00000000003ae9dc	mov	w9, #0x38
00000000003ae9e0	smull	x9, w1, w9
00000000003ae9e4	ldr	w8, [x8, x9]
00000000003ae9e8	cmp	w8, #0x1
00000000003ae9ec	b.lt	0x3aea5c
00000000003ae9f0	mov	x20, #0x0
00000000003ae9f4	sxtw	x21, w1
00000000003ae9f8	lsl	x22, x8, #2
00000000003ae9fc	mov	w23, #0x38
00000000003aea00	ldr	x0, [x19, #0x18]
00000000003aea04	ldr	x8, [x19, #0x38]
00000000003aea08	smaddl	x8, w21, w23, x8
00000000003aea0c	ldr	x8, [x8, #0x28]
00000000003aea10	ldr	w1, [x8, x20]
00000000003aea14	ldr	x8, [x0]
00000000003aea18	ldr	x8, [x8, #0x198]
00000000003aea1c	blr	x8
00000000003aea20	cbz	x0, 0x3aea38
00000000003aea24	ldr	w8, [x0, #0x14]
00000000003aea28	sub	w9, w8, #0x6
00000000003aea2c	cmp	w9, #0x4
00000000003aea30	ccmp	w8, #0x1, #0x4, hs
00000000003aea34	b.ne	0x3aea48
00000000003aea38	add	x20, x20, #0x4
00000000003aea3c	cmp	x22, x20
00000000003aea40	b.ne	0x3aea00
00000000003aea44	b	0x3aea5c
00000000003aea48	sub	w8, w8, #0xe
00000000003aea4c	cmp	w8, #0x2
00000000003aea50	b.ls	0x3aea38
00000000003aea54	mov	w0, #0x1
00000000003aea58	b	0x3aea60
00000000003aea5c	mov	w0, #0x0
00000000003aea60	ldp	x29, x30, [sp, #0x30]
00000000003aea64	ldp	x20, x19, [sp, #0x20]
00000000003aea68	ldp	x22, x21, [sp, #0x10]
00000000003aea6c	ldp	x24, x23, [sp], #0x40
00000000003aea70	ret
```

### `ccAdj::IsExplicitHydrogen(int) const`

- **符号原名**：`__ZNK5ccAdj18IsExplicitHydrogenEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：46 行

```asm
00000000003aae38	stp	x22, x21, [sp, #-0x30]!
00000000003aae3c	stp	x20, x19, [sp, #0x10]
00000000003aae40	stp	x29, x30, [sp, #0x20]
00000000003aae44	add	x29, sp, #0x20
00000000003aae48	ldr	x8, [x0, #0x38]
00000000003aae4c	mov	w9, #0x38
00000000003aae50	smull	x9, w1, w9
00000000003aae54	ldr	w8, [x8, x9]
00000000003aae58	cmp	w8, #0x1
00000000003aae5c	b.ne	0x3aaec4
00000000003aae60	mov	x19, x1
00000000003aae64	mov	x20, x0
00000000003aae68	ldr	x0, [x0, #0x18]
00000000003aae6c	ldr	x8, [x0]
00000000003aae70	ldr	x8, [x8, #0x198]
00000000003aae74	blr	x8
00000000003aae78	bl	__ZNK6ccAtom16IsSimpleHydrogenEv
00000000003aae7c	cbz	w0, 0x3aaee0
00000000003aae80	sxtw	x8, w19
00000000003aae84	ldr	x9, [x20, #0x38]
00000000003aae88	mov	w10, #0x38
00000000003aae8c	smaddl	x8, w8, w10, x9
00000000003aae90	ldr	x8, [x8, #0x28]
00000000003aae94	ldr	w21, [x8]
00000000003aae98	ldr	x0, [x20, #0x18]
00000000003aae9c	ldr	x8, [x0]
00000000003aaea0	ldr	x8, [x8, #0x198]
00000000003aaea4	mov	x1, x21
00000000003aaea8	blr	x8
00000000003aaeac	mov	x20, x0
00000000003aaeb0	cmp	w21, w19
00000000003aaeb4	b.le	0x3aaecc
00000000003aaeb8	mov	x0, x20
00000000003aaebc	bl	__ZNK6ccAtom16IsSimpleHydrogenEv
00000000003aaec0	tbz	w0, #0x0, 0x3aaecc
00000000003aaec4	mov	w0, #0x0
00000000003aaec8	b	0x3aaee0
00000000003aaecc	ldr	w8, [x20, #0x14]
00000000003aaed0	cmp	w8, #0xe9
00000000003aaed4	mov	w9, #0xe6
00000000003aaed8	ccmp	w8, w9, #0x4, ne
00000000003aaedc	cset	w0, ne
00000000003aaee0	ldp	x29, x30, [sp, #0x20]
00000000003aaee4	ldp	x20, x19, [sp, #0x10]
00000000003aaee8	ldp	x22, x21, [sp], #0x30
00000000003aaeec	ret
```

### `ccAdj::HasIncidentMultipleBond(int) const`

- **符号原名**：`__ZNK5ccAdj23HasIncidentMultipleBondEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：43 行

```asm
00000000003a9214	stp	x24, x23, [sp, #-0x40]!
00000000003a9218	stp	x22, x21, [sp, #0x10]
00000000003a921c	stp	x20, x19, [sp, #0x20]
00000000003a9220	stp	x29, x30, [sp, #0x30]
00000000003a9224	add	x29, sp, #0x30
00000000003a9228	ldr	x8, [x0, #0x38]
00000000003a922c	mov	w9, #0x38
00000000003a9230	smull	x9, w1, w9
00000000003a9234	ldr	w9, [x8, x9]
00000000003a9238	cmp	w9, #0x1
00000000003a923c	b.lt	0x3a92a0
00000000003a9240	mov	x19, x0
00000000003a9244	mov	x20, #0x0
00000000003a9248	sxtw	x21, w1
00000000003a924c	mov	w22, #0x38
00000000003a9250	mov	w23, #0x17
00000000003a9254	ldr	x0, [x19, #0x18]
00000000003a9258	smaddl	x8, w21, w22, x8
00000000003a925c	ldr	x8, [x8, #0x30]
00000000003a9260	ldr	w1, [x8, x20, lsl #2]
00000000003a9264	ldr	x8, [x0]
00000000003a9268	ldr	x8, [x8, #0x1a8]
00000000003a926c	blr	x8
00000000003a9270	ldr	w8, [x0, #0x1c]
00000000003a9274	sub	w8, w8, #0x2
00000000003a9278	cmp	w8, #0x5
00000000003a927c	b.hs	0x3a9288
00000000003a9280	lsr	w8, w23, w8
00000000003a9284	tbnz	w8, #0x0, 0x3a92a8
00000000003a9288	add	x20, x20, #0x1
00000000003a928c	ldr	x8, [x19, #0x38]
00000000003a9290	smull	x9, w21, w22
00000000003a9294	ldrsw	x9, [x8, x9]
00000000003a9298	cmp	x20, x9
00000000003a929c	b.lt	0x3a9254
00000000003a92a0	mov	w0, #0x0
00000000003a92a4	b	0x3a92ac
00000000003a92a8	mov	w0, #0x1
00000000003a92ac	ldp	x29, x30, [sp, #0x30]
00000000003a92b0	ldp	x20, x19, [sp, #0x20]
00000000003a92b4	ldp	x22, x21, [sp, #0x10]
00000000003a92b8	ldp	x24, x23, [sp], #0x40
00000000003a92bc	ret
```

### `ccAdj::RogueAtoms(ccSet const&, ccSet const&) const`

- **符号原名**：`__ZNK5ccAdj10RogueAtomsERK5ccSetS2_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
00000000003aab44	stp	x24, x23, [sp, #-0x40]!
00000000003aab48	stp	x22, x21, [sp, #0x10]
00000000003aab4c	stp	x20, x19, [sp, #0x20]
00000000003aab50	stp	x29, x30, [sp, #0x30]
00000000003aab54	add	x29, sp, #0x30
00000000003aab58	mov	x19, x2
00000000003aab5c	mov	x20, x1
00000000003aab60	mov	x21, x0
00000000003aab64	mov	x0, x2
00000000003aab68	mov	w1, #-0x1
00000000003aab6c	bl	__ZNK5ccSet7NextMemEi
00000000003aab70	cmn	w0, #0x1
00000000003aab74	b.eq	0x3aabcc
00000000003aab78	mov	x22, x0
00000000003aab7c	ldr	x0, [x21, #0x18]
00000000003aab80	ldr	x8, [x0]
00000000003aab84	ldr	x8, [x8, #0x1a8]
00000000003aab88	mov	x1, x22
00000000003aab8c	blr	x8
00000000003aab90	mov	x23, x0
00000000003aab94	ldr	w1, [x0, #0x14]
00000000003aab98	mov	x0, x20
00000000003aab9c	bl	__ZNK5ccSet5IsMemEi
00000000003aaba0	cbz	w0, 0x3aabd4
00000000003aaba4	ldr	w1, [x23, #0x18]
00000000003aaba8	mov	x0, x20
00000000003aabac	bl	__ZNK5ccSet5IsMemEi
00000000003aabb0	cbz	w0, 0x3aabd4
00000000003aabb4	mov	x0, x19
00000000003aabb8	mov	x1, x22
00000000003aabbc	bl	__ZNK5ccSet7NextMemEi
00000000003aabc0	mov	x22, x0
00000000003aabc4	cmn	w0, #0x1
00000000003aabc8	b.ne	0x3aab7c
00000000003aabcc	mov	w0, #0x0
00000000003aabd0	b	0x3aabd8
00000000003aabd4	mov	w0, #0x1
00000000003aabd8	ldp	x29, x30, [sp, #0x30]
00000000003aabdc	ldp	x20, x19, [sp, #0x20]
00000000003aabe0	ldp	x22, x21, [sp, #0x10]
00000000003aabe4	ldp	x24, x23, [sp], #0x40
00000000003aabe8	ret
```

### `ccAdj::NormalizeAtomType(int)`

- **符号原名**：`__ZN5ccAdj17NormalizeAtomTypeEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：41 行

```asm
00000000003a83f0	stp	x20, x19, [sp, #-0x20]!
00000000003a83f4	stp	x29, x30, [sp, #0x10]
00000000003a83f8	add	x29, sp, #0x10
00000000003a83fc	ldr	x0, [x0, #0x18]
00000000003a8400	ldr	x8, [x0]
00000000003a8404	ldr	x8, [x8, #0x190]
00000000003a8408	blr	x8
00000000003a840c	mov	x19, x0
00000000003a8410	ldr	w8, [x0, #0x14]
00000000003a8414	cmp	w8, #0xe6
00000000003a8418	b.eq	0x3a843c
00000000003a841c	cmp	w8, #0xe2
00000000003a8420	b.eq	0x3a8458
00000000003a8424	cmp	w8, #0xe1
00000000003a8428	b.ne	0x3a846c
00000000003a842c	mov	w8, #0x1
00000000003a8430	str	w8, [x19, #0x14]
00000000003a8434	mov	w8, #0x2
00000000003a8438	b	0x3a8464
00000000003a843c	ldr	x8, [x19]
00000000003a8440	ldr	x8, [x8, #0x40]
00000000003a8444	mov	x0, x19
00000000003a8448	blr	x8
00000000003a844c	tbnz	w0, #0x0, 0x3a8488
00000000003a8450	mov	w8, #0x6
00000000003a8454	b	0x3a8484
00000000003a8458	mov	w8, #0x1
00000000003a845c	str	w8, [x19, #0x14]
00000000003a8460	mov	w8, #0x3
00000000003a8464	str	w8, [x19, #0x38]
00000000003a8468	b	0x3a8488
00000000003a846c	ldr	x8, [x19]
00000000003a8470	ldr	x8, [x8, #0x40]
00000000003a8474	mov	x0, x19
00000000003a8478	blr	x8
00000000003a847c	cbz	w0, 0x3a8488
00000000003a8480	mov	w8, #0xe6
00000000003a8484	str	w8, [x19, #0x14]
00000000003a8488	ldp	x29, x30, [sp, #0x10]
00000000003a848c	ldp	x20, x19, [sp], #0x20
00000000003a8490	ret
```

### `ccAdj::HasZCoordinates() const`

- **符号原名**：`__ZNK5ccAdj15HasZCoordinatesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：40 行

```asm
00000000003a9c28	stp	x20, x19, [sp, #-0x20]!
00000000003a9c2c	stp	x29, x30, [sp, #0x10]
00000000003a9c30	add	x29, sp, #0x10
00000000003a9c34	mov	x19, x0
00000000003a9c38	ldr	w8, [x0, #0xb4]
00000000003a9c3c	cbz	w8, 0x3a9c58
00000000003a9c40	ldr	w8, [x19, #0xb4]
00000000003a9c44	cmp	w8, #0x1
00000000003a9c48	cset	w0, eq
00000000003a9c4c	ldp	x29, x30, [sp, #0x10]
00000000003a9c50	ldp	x20, x19, [sp], #0x20
00000000003a9c54	ret
00000000003a9c58	mov	w8, #-0x1
00000000003a9c5c	str	w8, [x19, #0xb4]
00000000003a9c60	ldr	x0, [x19, #0x18]
00000000003a9c64	ldr	x8, [x0]
00000000003a9c68	ldr	x8, [x8, #0x130]
00000000003a9c6c	blr	x8
00000000003a9c70	cmp	w0, #0x1
00000000003a9c74	b.lt	0x3a9c40
00000000003a9c78	mov	w20, #0x0
00000000003a9c7c	ldr	x0, [x19, #0x18]
00000000003a9c80	ldr	x8, [x0]
00000000003a9c84	ldr	x8, [x8, #0x198]
00000000003a9c88	mov	x1, x20
00000000003a9c8c	blr	x8
00000000003a9c90	ldr	d0, [x0, #0x28]
00000000003a9c94	fcmp	d0, #0.0
00000000003a9c98	b.ne	0x3a9cbc
00000000003a9c9c	add	w20, w20, #0x1
00000000003a9ca0	ldr	x0, [x19, #0x18]
00000000003a9ca4	ldr	x8, [x0]
00000000003a9ca8	ldr	x8, [x8, #0x130]
00000000003a9cac	blr	x8
00000000003a9cb0	cmp	w20, w0
00000000003a9cb4	b.lt	0x3a9c7c
00000000003a9cb8	b	0x3a9c40
00000000003a9cbc	mov	w8, #0x1
00000000003a9cc0	str	w8, [x19, #0xb4]
00000000003a9cc4	b	0x3a9c40
```

### `ccAdj::Path_AA(int, ccSet const&) const`

- **符号原名**：`__ZNK5ccAdj7Path_AAEiRK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：40 行

```asm
00000000003aa7a0	sub	sp, sp, #0x90
00000000003aa7a4	stp	x22, x21, [sp, #0x60]
00000000003aa7a8	stp	x20, x19, [sp, #0x70]
00000000003aa7ac	stp	x29, x30, [sp, #0x80]
00000000003aa7b0	add	x29, sp, #0x80
00000000003aa7b4	mov	x20, x2
00000000003aa7b8	mov	x22, x1
00000000003aa7bc	mov	x21, x0
00000000003aa7c0	mov	x19, x8
00000000003aa7c4	ldr	w1, [x0, #0x20]
00000000003aa7c8	mov	x0, x8
00000000003aa7cc	bl	__ZN5ccSetC1Ei
00000000003aa7d0	ldr	w1, [x21, #0x20]
00000000003aa7d4	add	x0, sp, #0x8
00000000003aa7d8	bl	__ZN5ccSetC1Ei
00000000003aa7dc	add	x0, sp, #0x8
00000000003aa7e0	mov	x1, x22
00000000003aa7e4	mov	w2, #0x1
00000000003aa7e8	bl	__ZN5ccSet6SetMemEib
00000000003aa7ec	add	x3, sp, #0x8
00000000003aa7f0	mov	x0, x21
00000000003aa7f4	mov	x1, x20
00000000003aa7f8	mov	x2, x19
00000000003aa7fc	bl	__Z14Path_AA_HelperRK5ccAdjRK5ccSetRS2_S5_
00000000003aa800	add	x0, sp, #0x8
00000000003aa804	bl	__ZN5ccSetD1Ev
00000000003aa808	ldp	x29, x30, [sp, #0x80]
00000000003aa80c	ldp	x20, x19, [sp, #0x70]
00000000003aa810	ldp	x22, x21, [sp, #0x60]
00000000003aa814	add	sp, sp, #0x90
00000000003aa818	ret
00000000003aa81c	mov	x20, x0
00000000003aa820	b	0x3aa830
00000000003aa824	mov	x20, x0
00000000003aa828	add	x0, sp, #0x8
00000000003aa82c	bl	__ZN5ccSetD1Ev
00000000003aa830	mov	x0, x19
00000000003aa834	bl	__ZN5ccSetD1Ev
00000000003aa838	mov	x0, x20
00000000003aa83c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAdj::Path_AA(ccSet const&, ccSet const&) const`

- **符号原名**：`__ZNK5ccAdj7Path_AAERK5ccSetS2_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
00000000003ab1c0	sub	sp, sp, #0x90
00000000003ab1c4	stp	x22, x21, [sp, #0x60]
00000000003ab1c8	stp	x20, x19, [sp, #0x70]
00000000003ab1cc	stp	x29, x30, [sp, #0x80]
00000000003ab1d0	add	x29, sp, #0x80
00000000003ab1d4	mov	x20, x2
00000000003ab1d8	mov	x22, x1
00000000003ab1dc	mov	x21, x0
00000000003ab1e0	mov	x19, x8
00000000003ab1e4	ldr	w1, [x0, #0x20]
00000000003ab1e8	mov	x0, x8
00000000003ab1ec	bl	__ZN5ccSetC1Ei
00000000003ab1f0	add	x0, sp, #0x8
00000000003ab1f4	mov	x1, x22
00000000003ab1f8	bl	__ZN5ccSetC1ERKS_
00000000003ab1fc	add	x3, sp, #0x8
00000000003ab200	mov	x0, x21
00000000003ab204	mov	x1, x20
00000000003ab208	mov	x2, x19
00000000003ab20c	bl	__Z14Path_AA_HelperRK5ccAdjRK5ccSetRS2_S5_
00000000003ab210	add	x0, sp, #0x8
00000000003ab214	bl	__ZN5ccSetD1Ev
00000000003ab218	ldp	x29, x30, [sp, #0x80]
00000000003ab21c	ldp	x20, x19, [sp, #0x70]
00000000003ab220	ldp	x22, x21, [sp, #0x60]
00000000003ab224	add	sp, sp, #0x90
00000000003ab228	ret
00000000003ab22c	mov	x20, x0
00000000003ab230	add	x0, sp, #0x8
00000000003ab234	bl	__ZN5ccSetD1Ev
00000000003ab238	b	0x3ab240
00000000003ab23c	mov	x20, x0
00000000003ab240	mov	x0, x19
00000000003ab244	bl	__ZN5ccSetD1Ev
00000000003ab248	mov	x0, x20
00000000003ab24c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAdj::GetAlpha(bool) const`

- **符号原名**：`__ZNK5ccAdj8GetAlphaEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：34 行

```asm
00000000003a879c	stp	x22, x21, [sp, #-0x30]!
00000000003a87a0	stp	x20, x19, [sp, #0x10]
00000000003a87a4	stp	x29, x30, [sp, #0x20]
00000000003a87a8	add	x29, sp, #0x20
00000000003a87ac	mov	x19, x0
00000000003a87b0	tbz	w1, #0x0, 0x3a87d0
00000000003a87b4	ldr	w8, [x19, #0xa8]
00000000003a87b8	cmn	w8, #0x1
00000000003a87bc	cset	w20, ne
00000000003a87c0	add	x8, x19, #0xc0
00000000003a87c4	add	x9, x19, #0xb8
00000000003a87c8	csel	x22, x8, x9, ne
00000000003a87cc	b	0x3a87d8
00000000003a87d0	mov	w20, #0x0
00000000003a87d4	add	x22, x19, #0xb8
00000000003a87d8	ldr	x21, [x22]
00000000003a87dc	cbnz	x21, 0x3a87fc
00000000003a87e0	mov	w0, #0x118
00000000003a87e4	bl	0x889298 ; symbol stub for: __Znwm
00000000003a87e8	mov	x21, x0
00000000003a87ec	mov	x1, x19
00000000003a87f0	mov	x2, x20
00000000003a87f4	bl	__ZN5ccAlfC2ERK5ccAdjb
00000000003a87f8	str	x21, [x22]
00000000003a87fc	mov	x0, x21
00000000003a8800	ldp	x29, x30, [sp, #0x20]
00000000003a8804	ldp	x20, x19, [sp, #0x10]
00000000003a8808	ldp	x22, x21, [sp], #0x30
00000000003a880c	ret
00000000003a8810	mov	x19, x0
00000000003a8814	mov	x0, x21
00000000003a8818	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a881c	mov	x0, x19
00000000003a8820	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAdj::AtomsConnectedByBonds(int, ccSet const&) const`

- **符号原名**：`__ZNK5ccAdj21AtomsConnectedByBondsEiRK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
00000000003aabec	sub	sp, sp, #0x90
00000000003aabf0	stp	x22, x21, [sp, #0x60]
00000000003aabf4	stp	x20, x19, [sp, #0x70]
00000000003aabf8	stp	x29, x30, [sp, #0x80]
00000000003aabfc	add	x29, sp, #0x80
00000000003aac00	mov	x19, x1
00000000003aac04	mov	x20, x0
00000000003aac08	mov	x21, x8
00000000003aac0c	add	x8, sp, #0x8
00000000003aac10	mov	x0, x2
00000000003aac14	bl	__ZNK5ccSetcoEv
00000000003aac18	adrp	x2, 1611 ; 0x9f5000
00000000003aac1c	add	x2, x2, #0xca0
00000000003aac20	add	x3, sp, #0x8
00000000003aac24	mov	x8, x21
00000000003aac28	mov	x0, x20
00000000003aac2c	mov	x1, x19
00000000003aac30	bl	__ZNK5ccAdj7Path_AAEiRK5ccSetS2_
00000000003aac34	add	x0, sp, #0x8
00000000003aac38	bl	__ZN5ccSetD1Ev
00000000003aac3c	ldp	x29, x30, [sp, #0x80]
00000000003aac40	ldp	x20, x19, [sp, #0x70]
00000000003aac44	ldp	x22, x21, [sp, #0x60]
00000000003aac48	add	sp, sp, #0x90
00000000003aac4c	ret
00000000003aac50	mov	x19, x0
00000000003aac54	add	x0, sp, #0x8
00000000003aac58	bl	__ZN5ccSetD1Ev
00000000003aac5c	mov	x0, x19
00000000003aac60	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAdj::GetRingInfo(ccRingInfo::PerceptionType) const`

- **符号原名**：`__ZNK5ccAdj11GetRingInfoEN10ccRingInfo14PerceptionTypeE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
00000000003a8938	stp	x22, x21, [sp, #-0x30]!
00000000003a893c	stp	x20, x19, [sp, #0x10]
00000000003a8940	stp	x29, x30, [sp, #0x20]
00000000003a8944	add	x29, sp, #0x20
00000000003a8948	mov	x19, x0
00000000003a894c	ldr	x0, [x0, #0xc8]
00000000003a8950	cbnz	x0, 0x3a8980
00000000003a8954	mov	x20, x1
00000000003a8958	mov	w0, #0x6f0
00000000003a895c	bl	0x889298 ; symbol stub for: __Znwm
00000000003a8960	mov	x21, x0
00000000003a8964	mov	x1, x19
00000000003a8968	mov	x2, x20
00000000003a896c	bl	__ZN10ccRingInfoC1ERK5ccAdjNS_14PerceptionTypeE
00000000003a8970	str	x21, [x19, #0xc8]
00000000003a8974	mov	x0, x21
00000000003a8978	bl	__ZN10ccRingInfo5BuildEv
00000000003a897c	ldr	x0, [x19, #0xc8]
00000000003a8980	ldp	x29, x30, [sp, #0x20]
00000000003a8984	ldp	x20, x19, [sp, #0x10]
00000000003a8988	ldp	x22, x21, [sp], #0x30
00000000003a898c	ret
00000000003a8990	mov	x19, x0
00000000003a8994	mov	x0, x21
00000000003a8998	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a899c	mov	x0, x19
00000000003a89a0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAdj::CloneRingInfo(ccRingInfo const&)`

- **符号原名**：`__ZN5ccAdj13CloneRingInfoERK10ccRingInfo`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：26 行

```asm
00000000003a89a4	stp	x22, x21, [sp, #-0x30]!
00000000003a89a8	stp	x20, x19, [sp, #0x10]
00000000003a89ac	stp	x29, x30, [sp, #0x20]
00000000003a89b0	add	x29, sp, #0x20
00000000003a89b4	mov	x20, x1
00000000003a89b8	mov	x19, x0
00000000003a89bc	ldr	x0, [x0, #0xc8]
00000000003a89c0	cbz	x0, 0x3a89cc
00000000003a89c4	bl	__ZN10ccRingInfoD1Ev
00000000003a89c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a89cc	mov	w0, #0x6f0
00000000003a89d0	bl	0x889298 ; symbol stub for: __Znwm
00000000003a89d4	mov	x21, x0
00000000003a89d8	ldr	x2, [x19, #0x18]
00000000003a89dc	mov	x1, x20
00000000003a89e0	bl	__ZN10ccRingInfoC1ERKS_PK10ccMolecule
00000000003a89e4	str	x21, [x19, #0xc8]
00000000003a89e8	ldp	x29, x30, [sp, #0x20]
00000000003a89ec	ldp	x20, x19, [sp, #0x10]
00000000003a89f0	ldp	x22, x21, [sp], #0x30
00000000003a89f4	ret
00000000003a89f8	mov	x19, x0
00000000003a89fc	mov	x0, x21
00000000003a8a00	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a8a04	mov	x0, x19
00000000003a8a08	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAdj::FindBond(int, int) const`

- **符号原名**：`__ZNK5ccAdj8FindBondEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
00000000003a8a80	ldr	x8, [x0, #0x38]
00000000003a8a84	mov	w9, #0x38
00000000003a8a88	smull	x9, w1, w9
00000000003a8a8c	ldr	w12, [x8, x9]
00000000003a8a90	cmp	w12, #0x1
00000000003a8a94	b.lt	0x3a8ac8
00000000003a8a98	mov	x9, #0x0
00000000003a8a9c	sxtw	x10, w1
00000000003a8aa0	mov	w11, #0x38
00000000003a8aa4	smaddl	x11, w10, w11, x8
00000000003a8aa8	ldr	x11, [x11, #0x28]
00000000003a8aac	lsl	x12, x12, #2
00000000003a8ab0	ldr	w13, [x11, x9]
00000000003a8ab4	cmp	w13, w2
00000000003a8ab8	b.eq	0x3a8ad0
00000000003a8abc	add	x9, x9, #0x4
00000000003a8ac0	cmp	x12, x9
00000000003a8ac4	b.ne	0x3a8ab0
00000000003a8ac8	mov	w0, #-0x1
00000000003a8acc	ret
00000000003a8ad0	mov	w11, #0x38
00000000003a8ad4	smaddl	x8, w10, w11, x8
00000000003a8ad8	ldr	x8, [x8, #0x30]
00000000003a8adc	ldr	w0, [x8, x9]
00000000003a8ae0	ret
```

### `ccAdj::GetFragInfo() const`

- **符号原名**：`__ZNK5ccAdj11GetFragInfoEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
00000000003a8a0c	stp	x20, x19, [sp, #-0x20]!
00000000003a8a10	stp	x29, x30, [sp, #0x10]
00000000003a8a14	add	x29, sp, #0x10
00000000003a8a18	ldr	x19, [x0, #0xd0]
00000000003a8a1c	cbnz	x19, 0x3a8a3c
00000000003a8a20	mov	x20, x0
00000000003a8a24	mov	w0, #0x90
00000000003a8a28	bl	0x889298 ; symbol stub for: __Znwm
00000000003a8a2c	mov	x19, x0
00000000003a8a30	mov	x1, x20
00000000003a8a34	bl	__ZN10ccFragInfoC2ERK5ccAdj
00000000003a8a38	str	x19, [x20, #0xd0]
00000000003a8a3c	mov	x0, x19
00000000003a8a40	ldp	x29, x30, [sp, #0x10]
00000000003a8a44	ldp	x20, x19, [sp], #0x20
00000000003a8a48	ret
00000000003a8a4c	mov	x20, x0
00000000003a8a50	mov	x0, x19
00000000003a8a54	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a8a58	mov	x0, x20
00000000003a8a5c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAdj::GetStoichiometryOfFrag(int) const`

- **符号原名**：`__ZNK5ccAdj22GetStoichiometryOfFragEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
0000000000022434	stp	x20, x19, [sp, #-0x20]!
0000000000022438	stp	x29, x30, [sp, #0x10]
000000000002243c	add	x29, sp, #0x10
0000000000022440	mov	x19, x1
0000000000022444	bl	__ZNK5ccAdj11GetFragInfoEv
0000000000022448	ldr	x8, [x0, #0x88]
000000000002244c	fmov	d0, #1.00000000
0000000000022450	cbz	x8, 0x22474
0000000000022454	tbnz	w19, #0x1f, 0x22474
0000000000022458	ldp	x8, x9, [x8]
000000000002245c	sub	x9, x9, x8
0000000000022460	asr	x10, x9, #3
0000000000022464	sxtw	x9, w19
0000000000022468	cmp	x10, x9
000000000002246c	b.lo	0x22474
0000000000022470	ldr	d0, [x8, x9, lsl #3]
0000000000022474	ldp	x29, x30, [sp, #0x10]
0000000000022478	ldp	x20, x19, [sp], #0x20
000000000002247c	ret
```

### `ccAdj::AtomsAndBondsAreConnected(ccSet const&, ccSet const&) const`

- **符号原名**：`__ZNK5ccAdj25AtomsAndBondsAreConnectedERK5ccSetS2_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000003aab04	stp	x20, x19, [sp, #-0x20]!
00000000003aab08	stp	x29, x30, [sp, #0x10]
00000000003aab0c	add	x29, sp, #0x10
00000000003aab10	mov	x19, x2
00000000003aab14	mov	x20, x0
00000000003aab18	bl	__ZNK5ccAdj10RogueAtomsERK5ccSetS2_
00000000003aab1c	tbz	w0, #0x0, 0x3aab30
00000000003aab20	mov	w0, #0x0
00000000003aab24	ldp	x29, x30, [sp, #0x10]
00000000003aab28	ldp	x20, x19, [sp], #0x20
00000000003aab2c	ret
00000000003aab30	mov	x0, x20
00000000003aab34	mov	x1, x19
00000000003aab38	ldp	x29, x30, [sp, #0x10]
00000000003aab3c	ldp	x20, x19, [sp], #0x20
00000000003aab40	b	__ZNK5ccAdj17BondsAreConnectedERK5ccSet
```

### `ccAdj::GetAtomsInAtomsFrag(int) const`

- **符号原名**：`__ZNK5ccAdj19GetAtomsInAtomsFragEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
000000000003884c	stp	x20, x19, [sp, #-0x20]!
0000000000038850	stp	x29, x30, [sp, #0x10]
0000000000038854	add	x29, sp, #0x10
0000000000038858	mov	x19, x1
000000000003885c	bl	__ZNK5ccAdj11GetFragInfoEv
0000000000038860	mov	x20, x0
0000000000038864	mov	x1, x19
0000000000038868	bl	__ZNK10ccFragInfo15GetAtomsFragNumEi
000000000003886c	mov	x1, x0
0000000000038870	add	x0, x20, #0x18
0000000000038874	ldp	x29, x30, [sp, #0x10]
0000000000038878	ldp	x20, x19, [sp], #0x20
000000000003887c	b	__ZNK10ccSetArrayixEi
```

