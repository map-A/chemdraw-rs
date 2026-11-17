# 类反汇编规范：`ccVal`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：35

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccVal::HydrogenAtoms() const` | 6 | Medium |
| `ccVal::HydrogenBonds() const` | 7 | Medium |
| `ccVal::FeaturelessHydrogenAtoms() const` | 7 | Medium |
| `ccVal::NumDativeBondsFrom(int) const` | 21 | Medium |
| `ccVal::IdentifyTacitDativeBonds() const` | 634 | Complex |
| `ccVal::NumDativeBondsTo(int) const` | 21 | Medium |
| `ccVal::NumActualDativeBondsFrom(int) const` | 13 | Medium |
| `ccVal::NumActualDativeBondsTo(int) const` | 13 | Medium |
| `ccVal::BondsThatShouldBeDative() const` | 13 | Medium |
| `ccVal::GetDativeConversions() const` | 5 | Medium |
| `ccVal::DativeBondStyle() const` | 13 | Medium |
| `ccVal::AtomsWithNonStandardValence() const` | 6 | Medium |
| `ccVal::GetIndeterminateAtoms() const` | 7 | Medium |
| `ccVal::GetIndeterminateBonds() const` | 7 | Medium |
| `ccVal::AtomsNotNeedingValenceOverride() const` | 7 | Medium |
| `ccVal::ccVal(ccAdj const&)` | 246 | Complex |
| `ccVal::IndeterminateImplicitHydrogensOnAtom(int) const` | 35 | Complex |
| `ccVal::IndeterminateImplicitHydrogensOnBond(int) const` | 25 | Medium |
| `ccVal::IdentifyActualDativeBonds(int)` | 77 | Complex |
| `ccVal::ComputeSbo(int)` | 261 | Complex |
| `ccVal::ComputeAtomsExpectedValence(int)` | 25 | Medium |
| `ccVal::ComputeHCount(int)` | 74 | Complex |
| `ccVal::ccVal(ccAdj const&)` | 1 | Trivial/Inline |
| `ccVal::~ccVal()` | 28 | Medium |
| `ccVal::~ccVal()` | 1 | Trivial/Inline |
| `ccVal::~ccVal()` | 5 | Medium |
| `ccVal::OnChangeParent(ccMolecule const*)` | 15 | Medium |
| `ccVal::GetIsovalentType(int, int*, int*) const` | 72 | Complex |
| `ccVal::AtomIsHeteroWithAdjacentDelocalizedBond(int) const` | 53 | Complex |
| `ccVal::AnalyzeAtomsExpectedValence(int)` | 502 | Complex |
| `ccVal::AtomHasIndeterminateValence(int) const` | 12 | Medium |
| `ccVal::SetValenceOverrideForImplicitHydrogenCount(ccMolecule*, int, int) const` | 28 | Medium |
| `ccVal::CoordinationNumber(int) const` | 9 | Medium |
| `ccVal::IdentifyPossiblyDativeDonorsAndRecipients(ccSet&, ccSet&, bool) const` | 316 | Complex |
| `ccVal::Dump() const` | 484 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccVal::IdentifyTacitDativeBonds() const`

- **符号原名**：`__ZNK5ccVal24IdentifyTacitDativeBondsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：634 行

```asm
00000000003ac10c	stp	x28, x27, [sp, #-0x60]!
00000000003ac110	stp	x26, x25, [sp, #0x10]
00000000003ac114	stp	x24, x23, [sp, #0x20]
00000000003ac118	stp	x22, x21, [sp, #0x30]
00000000003ac11c	stp	x20, x19, [sp, #0x40]
00000000003ac120	stp	x29, x30, [sp, #0x50]
00000000003ac124	add	x29, sp, #0x50
00000000003ac128	sub	sp, sp, #0x1d0
00000000003ac12c	ldrb	w8, [x0, #0x90]
00000000003ac130	cbnz	w8, 0x3ac9dc
00000000003ac134	mov	x19, x0
00000000003ac138	mov	w8, #0x1
00000000003ac13c	strb	w8, [x0, #0x90]
00000000003ac140	ldr	x20, [x0, #0x18]
00000000003ac144	sub	x8, x29, #0x70
00000000003ac148	add	x25, x8, #0x8
00000000003ac14c	stp	xzr, xzr, [x29, #-0x68]
00000000003ac150	stur	x25, [x29, #-0x70]
00000000003ac154	sub	x8, x29, #0x90
00000000003ac158	add	x8, x8, #0x8
00000000003ac15c	stp	xzr, xzr, [x29, #-0x88]
00000000003ac160	stur	x8, [x29, #-0x90]
00000000003ac164	ldr	w1, [x0, #0x20]
00000000003ac168	cmp	w1, #0x1
00000000003ac16c	b.lt	0x3ac400
00000000003ac170	mov	x21, #0x0
00000000003ac174	mov	w24, #0x38
00000000003ac178	mov	w23, #0x1
00000000003ac17c	sub	x28, x29, #0x74
00000000003ac180	adrp	x22, 1528 ; 0x9a4000
00000000003ac184	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003ac188	adrp	x26, 1463 ; 0x963000
00000000003ac18c	add	x26, x26, #0x998
00000000003ac190	ldr	x8, [x20]
00000000003ac194	ldr	x8, [x8, #0x198]
00000000003ac198	mov	x0, x20
00000000003ac19c	mov	x1, x21
00000000003ac1a0	blr	x8
00000000003ac1a4	ldr	w0, [x0, #0x14]
00000000003ac1a8	bl	__ZN15ccPeriodicTable7IsMetalEi
00000000003ac1ac	cbz	w0, 0x3ac3f0
00000000003ac1b0	ldr	x8, [x19, #0x28]
00000000003ac1b4	ldr	x8, [x8, #0x38]
00000000003ac1b8	mul	x9, x21, x24
00000000003ac1bc	ldr	w9, [x8, x9]
00000000003ac1c0	cmp	w9, #0x1
00000000003ac1c4	b.lt	0x3ac3f0
00000000003ac1c8	mov	x27, #0x0
00000000003ac1cc	madd	x8, x21, x24, x8
00000000003ac1d0	ldr	x8, [x8, #0x30]
00000000003ac1d4	ldr	w1, [x8, x27, lsl #2]
00000000003ac1d8	ldr	x8, [x20]
00000000003ac1dc	ldr	x8, [x8, #0x1a8]
00000000003ac1e0	mov	x0, x20
00000000003ac1e4	blr	x8
00000000003ac1e8	ldr	w8, [x0, #0x1c]
00000000003ac1ec	cmp	w8, #0x2
00000000003ac1f0	b.ne	0x3ac3d4
00000000003ac1f4	ldr	x8, [x19, #0x28]
00000000003ac1f8	ldr	x8, [x8, #0x38]
00000000003ac1fc	madd	x8, x21, x24, x8
00000000003ac200	ldr	x8, [x8, #0x28]
00000000003ac204	ldr	w1, [x8, x27, lsl #2]
00000000003ac208	stur	w1, [x29, #-0x74]
00000000003ac20c	ldr	x8, [x20]
00000000003ac210	ldr	x8, [x8, #0x198]
00000000003ac214	mov	x0, x20
00000000003ac218	blr	x8
00000000003ac21c	ldr	w8, [x0, #0x14]
00000000003ac220	cmp	w8, #0x35
00000000003ac224	b.gt	0x3ac3d4
00000000003ac228	cmp	w8, #0x20
00000000003ac22c	b.gt	0x3ac24c
00000000003ac230	sub	w9, w8, #0x7
00000000003ac234	cmp	w9, #0x9
00000000003ac238	b.hi	0x3ac3d4
00000000003ac23c	adr	x10, #60
00000000003ac240	ldrb	w11, [x26, x9]
00000000003ac244	add	x10, x10, x11, lsl #2
00000000003ac248	br	x10
00000000003ac24c	cmp	w8, #0x32
00000000003ac250	b.gt	0x3ac268
00000000003ac254	cmp	w8, #0x21
00000000003ac258	b.eq	0x3ac278
00000000003ac25c	cmp	w8, #0x22
00000000003ac260	b.eq	0x3ac2b8
00000000003ac264	b	0x3ac3d4
00000000003ac268	cmp	w8, #0x34
00000000003ac26c	b.eq	0x3ac2b8
00000000003ac270	cmp	w8, #0x33
00000000003ac274	b.ne	0x3ac3d4
00000000003ac278	ldursw	x9, [x29, #-0x74]
00000000003ac27c	ldr	x10, [x19, #0x30]
00000000003ac280	ldr	w10, [x10, x9, lsl #2]
00000000003ac284	ldr	x11, [x19, #0x60]
00000000003ac288	ldrb	w9, [x11, x9]
00000000003ac28c	add	w9, w10, w9, lsr #4
00000000003ac290	cmp	w9, #0x4
00000000003ac294	b.gt	0x3ac2d8
00000000003ac298	cmp	w8, #0x22
00000000003ac29c	lsl	x8, x23, x8
00000000003ac2a0	mov	x9, #0x100
00000000003ac2a4	movk	x9, #0x1, lsl #16
00000000003ac2a8	movk	x9, #0x4, lsl #32
00000000003ac2ac	and	x8, x8, x9
00000000003ac2b0	ccmp	x8, #0x0, #0x4, ls
00000000003ac2b4	b.eq	0x3ac3d4
00000000003ac2b8	ldursw	x8, [x29, #-0x74]
00000000003ac2bc	ldr	x9, [x19, #0x30]
00000000003ac2c0	ldr	w9, [x9, x8, lsl #2]
00000000003ac2c4	ldr	x10, [x19, #0x60]
00000000003ac2c8	ldrb	w8, [x10, x8]
00000000003ac2cc	add	w8, w9, w8, lsr #4
00000000003ac2d0	cmp	w8, #0x4
00000000003ac2d4	b.lt	0x3ac3d4
00000000003ac2d8	stur	x28, [x29, #-0xe8]
00000000003ac2dc	sub	x0, x29, #0x90
00000000003ac2e0	sub	x1, x29, #0x74
00000000003ac2e4	sub	x3, x29, #0xe8
00000000003ac2e8	add	x4, sp, #0xe0
00000000003ac2ec	mov	x2, x22
00000000003ac2f0	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000003ac2f4	ldr	w8, [x0, #0x20]
00000000003ac2f8	add	w9, w8, #0x1
00000000003ac2fc	str	w9, [x0, #0x20]
00000000003ac300	cmp	w8, #0x1
00000000003ac304	b.lt	0x3ac3c0
00000000003ac308	ldur	x9, [x29, #-0x68]
00000000003ac30c	cbz	x9, 0x3ac3d4
00000000003ac310	ldur	w8, [x29, #-0x74]
00000000003ac314	mov	x13, x25
00000000003ac318	mov	x14, x9
00000000003ac31c	mov	x10, x14
00000000003ac320	mov	x11, x13
00000000003ac324	ldr	w12, [x14, #0x1c]
00000000003ac328	add	x13, x14, #0x8
00000000003ac32c	cmp	w12, w8
00000000003ac330	csel	x14, x13, x14, lt
00000000003ac334	csel	x13, x11, x10, lt
00000000003ac338	ldr	x14, [x14]
00000000003ac33c	cbnz	x14, 0x3ac31c
00000000003ac340	cmp	x13, x25
00000000003ac344	b.eq	0x3ac3d4
00000000003ac348	cmp	w12, w8
00000000003ac34c	csel	x10, x11, x10, lt
00000000003ac350	ldr	w10, [x10, #0x1c]
00000000003ac354	cmp	w8, w10
00000000003ac358	b.lt	0x3ac3d4
00000000003ac35c	mov	x23, x25
00000000003ac360	mov	x10, x9
00000000003ac364	mov	x11, x23
00000000003ac368	ldr	w12, [x9, #0x1c]
00000000003ac36c	add	x9, x9, #0x8
00000000003ac370	cmp	w12, w8
00000000003ac374	csel	x9, x9, x10, lt
00000000003ac378	csel	x23, x23, x10, lt
00000000003ac37c	ldr	x9, [x9]
00000000003ac380	cbnz	x9, 0x3ac360
00000000003ac384	cmp	x23, x25
00000000003ac388	b.eq	0x3ac3a0
00000000003ac38c	cmp	w12, w8
00000000003ac390	csel	x9, x11, x10, lt
00000000003ac394	ldr	w9, [x9, #0x1c]
00000000003ac398	cmp	w8, w9
00000000003ac39c	b.ge	0x3ac3a4
00000000003ac3a0	mov	x23, x25
00000000003ac3a4	sub	x0, x29, #0x70
00000000003ac3a8	mov	x1, x23
00000000003ac3ac	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE21__remove_node_pointerEPNS_11__tree_nodeIS2_PvEE
00000000003ac3b0	mov	x0, x23
00000000003ac3b4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003ac3b8	mov	w23, #0x1
00000000003ac3bc	b	0x3ac3d4
00000000003ac3c0	ldur	w8, [x29, #-0x74]
00000000003ac3c4	stp	w8, w21, [x29, #-0xe8]
00000000003ac3c8	sub	x0, x29, #0x70
00000000003ac3cc	sub	x1, x29, #0xe8
00000000003ac3d0	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE15__emplace_multiIJNS_4pairIKiiEEEEENS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEDpOT_
00000000003ac3d4	add	x27, x27, #0x1
00000000003ac3d8	ldr	x8, [x19, #0x28]
00000000003ac3dc	ldr	x8, [x8, #0x38]
00000000003ac3e0	mul	x9, x21, x24
00000000003ac3e4	ldrsw	x9, [x8, x9]
00000000003ac3e8	cmp	x27, x9
00000000003ac3ec	b.lt	0x3ac1cc
00000000003ac3f0	add	x21, x21, #0x1
00000000003ac3f4	ldrsw	x1, [x19, #0x20]
00000000003ac3f8	cmp	x21, x1
00000000003ac3fc	b.lt	0x3ac190
00000000003ac400	sub	x0, x29, #0xe8
00000000003ac404	bl	__ZN5ccSetC1Ei
00000000003ac408	ldr	w1, [x19, #0x20]
00000000003ac40c	add	x0, sp, #0xe0
00000000003ac410	bl	__ZN5ccSetC1Ei
00000000003ac414	sub	x1, x29, #0xe8
00000000003ac418	add	x2, sp, #0xe0
00000000003ac41c	mov	x0, x19
00000000003ac420	mov	w3, #0x0
00000000003ac424	bl	__ZNK5ccVal41IdentifyPossiblyDativeDonorsAndRecipientsER5ccSetS1_b
00000000003ac428	tbnz	w0, #0x0, 0x3ac434
00000000003ac42c	ldur	x8, [x29, #-0x60]
00000000003ac430	cbz	x8, 0x3ac9b4
00000000003ac434	add	x8, sp, #0xc8
00000000003ac438	add	x8, x8, #0x8
00000000003ac43c	stp	xzr, xzr, [sp, #0xd0]
00000000003ac440	stp	xzr, x8, [sp, #0xc0]
00000000003ac444	add	x8, sp, #0xb0
00000000003ac448	add	x24, x8, #0x8
00000000003ac44c	stp	x24, xzr, [sp, #0xb0]
00000000003ac450	sub	x0, x29, #0xe8
00000000003ac454	mov	w1, #-0x1
00000000003ac458	bl	__ZNK5ccSet7NextMemEi
00000000003ac45c	mov	x1, x0
00000000003ac460	mov	w22, #0x38
00000000003ac464	stur	w1, [x29, #-0x74]
00000000003ac468	cmn	w1, #0x1
00000000003ac46c	b.eq	0x3ac5cc
00000000003ac470	ldr	x0, [x19, #0x28]
00000000003ac474	mov	x8, sp
00000000003ac478	bl	__ZNK5ccAdj8Alpha_AAEi
00000000003ac47c	add	x8, sp, #0x58
00000000003ac480	mov	x0, sp
00000000003ac484	add	x1, sp, #0xe0
00000000003ac488	bl	__ZNK5ccSetanERKS_
00000000003ac48c	mov	x0, sp
00000000003ac490	bl	__ZN5ccSetD1Ev
00000000003ac494	add	x0, sp, #0x58
00000000003ac498	mov	w1, #-0x1
00000000003ac49c	bl	__ZNK5ccSet7NextMemEi
00000000003ac4a0	mov	x21, x0
00000000003ac4a4	cmn	w21, #0x1
00000000003ac4a8	b.eq	0x3ac558
00000000003ac4ac	ldr	x9, [x19, #0x28]
00000000003ac4b0	ldursw	x8, [x29, #-0x74]
00000000003ac4b4	ldr	x9, [x9, #0x38]
00000000003ac4b8	smull	x10, w8, w22
00000000003ac4bc	ldr	w12, [x9, x10]
00000000003ac4c0	cmp	w12, #0x1
00000000003ac4c4	b.lt	0x3ac4f0
00000000003ac4c8	mov	x10, #0x0
00000000003ac4cc	smaddl	x11, w8, w22, x9
00000000003ac4d0	ldr	x11, [x11, #0x28]
00000000003ac4d4	lsl	x12, x12, #2
00000000003ac4d8	ldr	w13, [x11, x10]
00000000003ac4dc	cmp	w13, w21
00000000003ac4e0	b.eq	0x3ac4f8
00000000003ac4e4	add	x10, x10, #0x4
00000000003ac4e8	cmp	x12, x10
00000000003ac4ec	b.ne	0x3ac4d8
00000000003ac4f0	mov	w1, #-0x1
; ... (truncated 384 instructions)
```

### `ccVal::AnalyzeAtomsExpectedValence(int)`

- **符号原名**：`__ZN5ccVal27AnalyzeAtomsExpectedValenceEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：502 行

```asm
00000000003ae078	sub	sp, sp, #0x80
00000000003ae07c	stp	x28, x27, [sp, #0x20]
00000000003ae080	stp	x26, x25, [sp, #0x30]
00000000003ae084	stp	x24, x23, [sp, #0x40]
00000000003ae088	stp	x22, x21, [sp, #0x50]
00000000003ae08c	stp	x20, x19, [sp, #0x60]
00000000003ae090	stp	x29, x30, [sp, #0x70]
00000000003ae094	add	x29, sp, #0x70
00000000003ae098	mov	x19, x1
00000000003ae09c	mov	x20, x0
00000000003ae0a0	ldr	x23, [x0, #0x18]
00000000003ae0a4	ldr	x8, [x23]
00000000003ae0a8	ldr	x8, [x8, #0x198]
00000000003ae0ac	mov	x0, x23
00000000003ae0b0	blr	x8
00000000003ae0b4	mov	x22, x0
00000000003ae0b8	ldr	x8, [x20, #0x80]
00000000003ae0bc	cbz	x8, 0x3ae108
00000000003ae0c0	str	wzr, [sp, #0x1c]
00000000003ae0c4	sxtw	x21, w19
00000000003ae0c8	tbnz	w19, #0x1f, 0x3ae0e4
00000000003ae0cc	ldp	x9, x10, [x8, #0xa0]
00000000003ae0d0	sub	x10, x10, x9
00000000003ae0d4	cmp	x10, x21
00000000003ae0d8	b.lo	0x3ae0e4
00000000003ae0dc	ldrb	w9, [x9, x21]
00000000003ae0e0	str	w9, [sp, #0x1c]
00000000003ae0e4	str	wzr, [sp, #0x18]
00000000003ae0e8	tbnz	w19, #0x1f, 0x3ae114
00000000003ae0ec	ldp	x8, x9, [x8, #0x88]
00000000003ae0f0	sub	x9, x9, x8
00000000003ae0f4	cmp	x9, x21
00000000003ae0f8	b.lo	0x3ae114
00000000003ae0fc	ldrb	w8, [x8, x21]
00000000003ae100	str	w8, [sp, #0x18]
00000000003ae104	b	0x3ae114
00000000003ae108	str	xzr, [sp, #0x18]
00000000003ae10c	mov	x8, x19
00000000003ae110	sxtw	x21, w8
00000000003ae114	mov	w9, #0x0
00000000003ae118	ldr	w26, [x22, #0x14]
00000000003ae11c	ldr	w8, [x22, #0x3c]
00000000003ae120	str	w8, [sp, #0xc]
00000000003ae124	subs	w8, w8, #0x1
00000000003ae128	csel	w25, w8, wzr, gt
00000000003ae12c	ldr	x8, [x20, #0x30]
00000000003ae130	ldr	w8, [x8, x21, lsl #2]
00000000003ae134	cmp	w8, w25
00000000003ae138	csel	w24, w8, w25, gt
00000000003ae13c	ldr	w8, [x22, #0x30]
00000000003ae140	cmp	w8, #0xffe
00000000003ae144	csel	w28, w8, wzr, lt
00000000003ae148	sub	w27, w26, #0x1
00000000003ae14c	cmp	w27, #0x75
00000000003ae150	b.hi	0x3ae198
00000000003ae154	cmp	w26, #0xa
00000000003ae158	b.hi	0x3ae16c
00000000003ae15c	sub	w8, w26, #0x3
00000000003ae160	cmp	w8, #0x2
00000000003ae164	cset	w9, lo
00000000003ae168	b	0x3ae198
00000000003ae16c	sub	w8, w26, #0x13
00000000003ae170	sub	w9, w26, #0x25
00000000003ae174	mov	w10, #0x1
00000000003ae178	sub	w11, w26, #0x37
00000000003ae17c	cmp	w26, #0x56
00000000003ae180	ccmp	w11, #0x1e, #0x0, ls
00000000003ae184	cset	w11, lo
00000000003ae188	cmp	w9, #0xf
00000000003ae18c	ccmp	w26, #0xe, #0x0, hs
00000000003ae190	ccmp	w8, #0xe, #0x0, hs
00000000003ae194	csel	w9, w10, w11, lo
00000000003ae198	str	w9, [sp, #0x14]
00000000003ae19c	ldr	x8, [x20, #0x88]
00000000003ae1a0	add	x9, x8, #0x58
00000000003ae1a4	adrp	x10, 1607 ; 0x9f5000
00000000003ae1a8	add	x10, x10, #0xca0
00000000003ae1ac	cmp	x8, #0x0
00000000003ae1b0	csel	x0, x10, x9, eq
00000000003ae1b4	mov	x1, x19
00000000003ae1b8	bl	__ZNK5ccSet5IsMemEi
00000000003ae1bc	cbz	w0, 0x3ae21c
00000000003ae1c0	mov	x0, x22
00000000003ae1c4	bl	__ZNK6ccAtom28IsIndeterminateHFromAtomTypeEv
00000000003ae1c8	cbz	w0, 0x3ae21c
00000000003ae1cc	sub	w8, w26, #0x80
00000000003ae1d0	cmp	w8, #0x5a
00000000003ae1d4	b.hi	0x3ae800
00000000003ae1d8	ldr	x8, [x20, #0x30]
00000000003ae1dc	ldr	w8, [x8, x21, lsl #2]
00000000003ae1e0	cmp	w8, w25
00000000003ae1e4	b.lt	0x3ae800
00000000003ae1e8	ldr	w8, [x22, #0x3c]
00000000003ae1ec	cmp	w8, #0x1
00000000003ae1f0	b.lt	0x3ae800
00000000003ae1f4	ldr	x22, [x20, #0x88]
00000000003ae1f8	cbnz	x22, 0x3ae214
00000000003ae1fc	mov	w0, #0x160
00000000003ae200	bl	0x889298 ; symbol stub for: __Znwm
00000000003ae204	mov	x22, x0
00000000003ae208	ldp	w1, w2, [x20, #0x20]
00000000003ae20c	bl	__ZN13ccValRareInfoC2Eii
00000000003ae210	str	x22, [x20, #0x88]
00000000003ae214	add	x0, x22, #0x108
00000000003ae218	b	0x3ae5c0
00000000003ae21c	ldp	w9, w8, [sp, #0x18]
00000000003ae220	sub	w8, w8, w9
00000000003ae224	add	w28, w28, w8
00000000003ae228	sub	w8, w26, w28
00000000003ae22c	str	w8, [sp, #0x10]
00000000003ae230	mov	x0, x26
00000000003ae234	mov	x1, x28
00000000003ae238	mov	x2, x24
00000000003ae23c	bl	__Z19AtomIsIsoCompatibleiii
00000000003ae240	mov	x25, x0
00000000003ae244	cbz	w0, 0x3ae25c
00000000003ae248	bl	__Z6ccGlobv
00000000003ae24c	add	x0, x0, #0x1c8
00000000003ae250	mov	x1, x26
00000000003ae254	bl	__ZNK5ccSet5IsMemEi
00000000003ae258	tbz	w0, #0x0, 0x3ae288
00000000003ae25c	cmp	w26, #0x3
00000000003ae260	b.ge	0x3ae524
00000000003ae264	mov	w21, #0x0
00000000003ae268	cbnz	w25, 0x3ae570
00000000003ae26c	cmp	w24, #0x0
00000000003ae270	cset	w8, eq
00000000003ae274	ldr	w9, [sp, #0x14]
00000000003ae278	and	w8, w9, w8
00000000003ae27c	tbz	w8, #0x0, 0x3ae594
00000000003ae280	mov	w24, #0x0
00000000003ae284	b	0x3ae800
00000000003ae288	cmp	w28, #0x0
00000000003ae28c	cset	w8, eq
00000000003ae290	ldr	w9, [sp, #0x14]
00000000003ae294	eor	w9, w9, #0x1
00000000003ae298	orr	w8, w8, w9
00000000003ae29c	tbnz	w8, #0x0, 0x3ae2bc
00000000003ae2a0	bl	__Z11csGetPTablev
00000000003ae2a4	mov	x1, x26
00000000003ae2a8	bl	__ZNK2cs15csPeriodicTable7GetMassEi
00000000003ae2ac	adrp	x8, 1461 ; 0x963000
00000000003ae2b0	ldr	d1, [x8, #0x990]
00000000003ae2b4	fcmp	d0, d1
00000000003ae2b8	b.pl	0x3ae38c
00000000003ae2bc	ldr	w8, [x22, #0x34]
00000000003ae2c0	sub	w8, w8, #0x1
00000000003ae2c4	cmp	w8, #0x2
00000000003ae2c8	b.hi	0x3ae2dc
00000000003ae2cc	adrp	x9, 1461 ; 0x963000
00000000003ae2d0	add	x9, x9, #0x9c4
00000000003ae2d4	ldr	w8, [x9, w8, sxtw #2]
00000000003ae2d8	b	0x3ae2e0
00000000003ae2dc	mov	w8, #0x0
00000000003ae2e0	str	w8, [sp, #0x8]
00000000003ae2e4	add	w2, w8, w24
00000000003ae2e8	ldr	w1, [sp, #0x10]
00000000003ae2ec	cmp	w1, #0x1
00000000003ae2f0	b.lt	0x3ae330
00000000003ae2f4	adrp	x0, 1607 ; 0x9f5000
00000000003ae2f8	add	x0, x0, #0x780
00000000003ae2fc	mov	x25, x2
00000000003ae300	bl	__ZNK15ccPeriodicTable18GetIntendedValenceEii
00000000003ae304	mov	x2, x25
00000000003ae308	cmp	w28, #0x0
00000000003ae30c	mov	x28, x0
00000000003ae310	ccmp	w0, w25, #0x4, ne
00000000003ae314	b.eq	0x3ae334
00000000003ae318	ldr	w0, [sp, #0x10]
00000000003ae31c	bl	__ZN2cs15csPeriodicTable10IsNobleGasEi
00000000003ae320	mov	x2, x25
00000000003ae324	cmp	w0, #0x0
00000000003ae328	csel	w28, wzr, w28, ne
00000000003ae32c	b	0x3ae334
00000000003ae330	mov	w28, #0x0
00000000003ae334	mov	w8, #0x0
00000000003ae338	mov	x25, x28
00000000003ae33c	subs	w28, w2, w28
00000000003ae340	b.le	0x3ae384
00000000003ae344	cmp	w27, #0x75
00000000003ae348	b.hi	0x3ae384
00000000003ae34c	cmp	w26, #0x5
00000000003ae350	ccmp	w24, #0x4, #0x0, eq
00000000003ae354	b.hs	0x3ae3a8
00000000003ae358	mov	x27, x2
00000000003ae35c	cmp	w26, #0xd
00000000003ae360	ccmp	w24, #0x4, #0x0, eq
00000000003ae364	b.eq	0x3ae42c
00000000003ae368	mov	x0, x23
00000000003ae36c	mov	x1, x19
00000000003ae370	bl	__Z27IsBridgingHydrogenOrHalogenRK10ccMoleculei
00000000003ae374	tbz	w0, #0x0, 0x3ae614
00000000003ae378	mov	w8, #0x0
00000000003ae37c	mov	w25, #0x2
00000000003ae380	b	0x3ae694
00000000003ae384	ldr	w23, [sp, #0x10]
00000000003ae388	b	0x3ae69c
00000000003ae38c	mov	x0, x26
00000000003ae390	bl	__ZN2cs15csPeriodicTable13IsAlkaliMetalEi
00000000003ae394	cbz	w0, 0x3ae408
00000000003ae398	cmp	w24, #0x0
00000000003ae39c	ccmp	w28, #0x1, #0x0, eq
00000000003ae3a0	b.ne	0x3ae25c
00000000003ae3a4	b	0x3ae2bc
00000000003ae3a8	str	w2, [sp, #0x4]
00000000003ae3ac	ldr	x8, [x20, #0x28]
00000000003ae3b0	ldr	x8, [x8, #0x38]
00000000003ae3b4	mov	w9, #0x38
00000000003ae3b8	smull	x9, w21, w9
00000000003ae3bc	ldr	w9, [x8, x9]
00000000003ae3c0	cmp	w9, #0x1
00000000003ae3c4	b.lt	0x3ae4d0
00000000003ae3c8	mov	x26, #0x0
00000000003ae3cc	mov	w27, #0x38
00000000003ae3d0	smaddl	x8, w21, w27, x8
00000000003ae3d4	ldr	x8, [x8, #0x28]
00000000003ae3d8	ldr	w1, [x8, x26, lsl #2]
00000000003ae3dc	mov	x0, x23
00000000003ae3e0	bl	__Z27IsBridgingHydrogenOrHalogenRK10ccMoleculei
00000000003ae3e4	tbnz	w0, #0x0, 0x3ae4d8
00000000003ae3e8	add	x26, x26, #0x1
00000000003ae3ec	ldr	x8, [x20, #0x28]
00000000003ae3f0	ldr	x8, [x8, #0x38]
00000000003ae3f4	smull	x9, w21, w27
00000000003ae3f8	ldrsw	x9, [x8, x9]
00000000003ae3fc	cmp	x26, x9
00000000003ae400	b.lt	0x3ae3d0
00000000003ae404	b	0x3ae4dc
00000000003ae408	mov	x0, x26
00000000003ae40c	bl	__ZN2cs15csPeriodicTable20IsAlkalineEarthMetalEi
00000000003ae410	cbz	w0, 0x3ae4ec
00000000003ae414	sub	w8, w28, #0x3
00000000003ae418	add	w9, w28, w24
00000000003ae41c	cmn	w8, #0x2
00000000003ae420	ccmp	w9, #0x2, #0x0, hs
00000000003ae424	b.ne	0x3ae25c
00000000003ae428	b	0x3ae2bc
00000000003ae42c	ldr	x8, [x20, #0x28]
00000000003ae430	ldr	x8, [x8, #0x38]
00000000003ae434	mov	w9, #0x38
00000000003ae438	smull	x9, w21, w9
00000000003ae43c	ldr	w9, [x8, x9]
00000000003ae440	cmp	w9, #0x1
00000000003ae444	b.lt	0x3ae630
00000000003ae448	mov	x24, #0x0
00000000003ae44c	mov	w26, #0x38
00000000003ae450	smaddl	x8, w21, w26, x8
00000000003ae454	ldr	x8, [x8, #0x28]
00000000003ae458	ldr	w1, [x8, x24, lsl #2]
00000000003ae45c	ldr	x8, [x23]
; ... (truncated 252 instructions)
```

### `ccVal::Dump() const`

- **符号原名**：`__ZNK5ccVal4DumpEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：484 行

```asm
00000000003af098	stp	x28, x27, [sp, #-0x60]!
00000000003af09c	stp	x26, x25, [sp, #0x10]
00000000003af0a0	stp	x24, x23, [sp, #0x20]
00000000003af0a4	stp	x22, x21, [sp, #0x30]
00000000003af0a8	stp	x20, x19, [sp, #0x40]
00000000003af0ac	stp	x29, x30, [sp, #0x50]
00000000003af0b0	add	x29, sp, #0x50
00000000003af0b4	sub	sp, sp, #0x220
00000000003af0b8	mov	x27, x0
00000000003af0bc	adrp	x8, 1525 ; 0x9a4000
00000000003af0c0	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003af0c4	ldr	x8, [x8]
00000000003af0c8	stur	x8, [x29, #-0x60]
00000000003af0cc	ldr	x8, [x0, #0x78]
00000000003af0d0	adrp	x9, 1606 ; 0x9f5000
00000000003af0d4	add	x9, x9, #0xca0
00000000003af0d8	cmp	x8, #0x0
00000000003af0dc	csel	x20, x9, x8, eq
00000000003af0e0	adrp	x1, 1400 ; 0x927000
00000000003af0e4	add	x1, x1, #0xff0 ; literal pool for: "HydrogenAtoms()"
00000000003af0e8	add	x0, sp, #0x110
00000000003af0ec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003af0f0	add	x1, sp, #0x110
00000000003af0f4	mov	x0, x20
00000000003af0f8	mov	w2, #0xc
00000000003af0fc	bl	__ZNK5ccSet4WSNZERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEi
00000000003af100	ldrsb	w8, [sp, #0x127]
00000000003af104	tbz	w8, #0x1f, 0x3af110
00000000003af108	ldr	x0, [sp, #0x110]
00000000003af10c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003af110	ldr	x8, [x27, #0x78]
00000000003af114	add	x9, x8, #0x58
00000000003af118	cmp	x8, #0x0
00000000003af11c	adrp	x8, 1606 ; 0x9f5000
00000000003af120	add	x8, x8, #0xca0
00000000003af124	csel	x20, x8, x9, eq
00000000003af128	adrp	x1, 1401 ; 0x928000
00000000003af12c	add	x1, x1, #0x0 ; literal pool for: "HydrogenBonds()"
00000000003af130	add	x0, sp, #0x110
00000000003af134	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003af138	add	x1, sp, #0x110
00000000003af13c	mov	x0, x20
00000000003af140	mov	w2, #0xc
00000000003af144	bl	__ZNK5ccSet4WSNZERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEi
00000000003af148	ldrsb	w8, [sp, #0x127]
00000000003af14c	tbz	w8, #0x1f, 0x3af158
00000000003af150	ldr	x0, [sp, #0x110]
00000000003af154	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003af158	ldr	x8, [x27, #0x88]
00000000003af15c	cmp	x8, #0x0
00000000003af160	adrp	x9, 1606 ; 0x9f5000
00000000003af164	add	x9, x9, #0xca0
00000000003af168	csel	x20, x9, x8, eq
00000000003af16c	adrp	x1, 1401 ; 0x928000
00000000003af170	add	x1, x1, #0x10 ; literal pool for: "AtomsWithNonStandardValence()"
00000000003af174	add	x0, sp, #0x110
00000000003af178	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003af17c	add	x1, sp, #0x110
00000000003af180	mov	x0, x20
00000000003af184	mov	w2, #0xc
00000000003af188	bl	__ZNK5ccSet4WSNZERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEi
00000000003af18c	ldrsb	w8, [sp, #0x127]
00000000003af190	tbz	w8, #0x1f, 0x3af19c
00000000003af194	ldr	x0, [sp, #0x110]
00000000003af198	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003af19c	mov	x0, x27
00000000003af1a0	bl	__ZNK5ccVal24IdentifyTacitDativeBondsEv
00000000003af1a4	ldr	x8, [x27, #0x80]
00000000003af1a8	cmp	x8, #0x0
00000000003af1ac	adrp	x9, 1606 ; 0x9f5000
00000000003af1b0	add	x9, x9, #0xca0
00000000003af1b4	csel	x20, x9, x8, eq
00000000003af1b8	adrp	x1, 1401 ; 0x928000
00000000003af1bc	add	x1, x1, #0x2e ; literal pool for: "BondsThatShouldBeDative()"
00000000003af1c0	add	x0, sp, #0x110
00000000003af1c4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003af1c8	add	x1, sp, #0x110
00000000003af1cc	mov	x0, x20
00000000003af1d0	mov	w2, #0xc
00000000003af1d4	bl	__ZNK5ccSet4WSNZERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEi
00000000003af1d8	ldrsb	w8, [sp, #0x127]
00000000003af1dc	tbz	w8, #0x1f, 0x3af1e8
00000000003af1e0	ldr	x0, [sp, #0x110]
00000000003af1e4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003af1e8	ldr	x8, [x27, #0x88]
00000000003af1ec	add	x9, x8, #0x58
00000000003af1f0	cmp	x8, #0x0
00000000003af1f4	adrp	x8, 1606 ; 0x9f5000
00000000003af1f8	add	x8, x8, #0xca0
00000000003af1fc	csel	x20, x8, x9, eq
00000000003af200	adrp	x1, 1401 ; 0x928000
00000000003af204	add	x1, x1, #0x48 ; literal pool for: "GetIndeterminateAtoms()"
00000000003af208	add	x0, sp, #0x110
00000000003af20c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003af210	add	x1, sp, #0x110
00000000003af214	mov	x0, x20
00000000003af218	mov	w2, #0xc
00000000003af21c	bl	__ZNK5ccSet4WSNZERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEi
00000000003af220	ldrsb	w8, [sp, #0x127]
00000000003af224	tbz	w8, #0x1f, 0x3af230
00000000003af228	ldr	x0, [sp, #0x110]
00000000003af22c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003af230	ldr	x8, [x27, #0x88]
00000000003af234	add	x9, x8, #0xb0
00000000003af238	cmp	x8, #0x0
00000000003af23c	adrp	x8, 1606 ; 0x9f5000
00000000003af240	add	x8, x8, #0xca0
00000000003af244	csel	x20, x8, x9, eq
00000000003af248	adrp	x1, 1401 ; 0x928000
00000000003af24c	add	x1, x1, #0x60 ; literal pool for: "GetIndeterminateBonds()"
00000000003af250	add	x0, sp, #0x110
00000000003af254	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003af258	add	x1, sp, #0x110
00000000003af25c	mov	x0, x20
00000000003af260	mov	w2, #0xc
00000000003af264	bl	__ZNK5ccSet4WSNZERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEi
00000000003af268	ldrsb	w8, [sp, #0x127]
00000000003af26c	tbz	w8, #0x1f, 0x3af278
00000000003af270	ldr	x0, [sp, #0x110]
00000000003af274	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003af278	ldr	x8, [x27, #0x88]
00000000003af27c	add	x9, x8, #0x108
00000000003af280	cmp	x8, #0x0
00000000003af284	adrp	x8, 1606 ; 0x9f5000
00000000003af288	add	x8, x8, #0xca0
00000000003af28c	csel	x20, x8, x9, eq
00000000003af290	adrp	x1, 1401 ; 0x928000
00000000003af294	add	x1, x1, #0x78 ; literal pool for: "AtomsNotNeedingValenceOverride()"
00000000003af298	add	x0, sp, #0x110
00000000003af29c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003af2a0	add	x1, sp, #0x110
00000000003af2a4	mov	x0, x20
00000000003af2a8	mov	w2, #0xc
00000000003af2ac	bl	__ZNK5ccSet4WSNZERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEi
00000000003af2b0	ldrsb	w8, [sp, #0x127]
00000000003af2b4	tbz	w8, #0x1f, 0x3af2c0
00000000003af2b8	ldr	x0, [sp, #0x110]
00000000003af2bc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003af2c0	adrp	x0, 1606 ; 0x9f5000
00000000003af2c4	add	x0, x0, #0x968
00000000003af2c8	adrp	x1, 1401 ; 0x928000
00000000003af2cc	add	x1, x1, #0x99 ; literal pool for: "In=Indeterm; CN=Coord#; OV=over-valence; DF=Dative-from"
00000000003af2d0	bl	__ZN8ccOutputlsEPKc
00000000003af2d4	ldr	w8, [x0, #0x74]
00000000003af2d8	cbnz	w8, 0x3af334
00000000003af2dc	mov	x20, x0
00000000003af2e0	ldr	x8, [x20, #0x78]!
00000000003af2e4	ldur	x8, [x8, #-0x18]
00000000003af2e8	add	x0, x20, x8
00000000003af2ec	add	x8, sp, #0x110
00000000003af2f0	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000003af2f4	adrp	x1, 1525 ; 0x9a4000
00000000003af2f8	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000003af2fc	add	x0, sp, #0x110
00000000003af300	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000003af304	ldr	x8, [x0]
00000000003af308	ldr	x8, [x8, #0x38]
00000000003af30c	mov	w1, #0xa
00000000003af310	blr	x8
00000000003af314	mov	x21, x0
00000000003af318	add	x0, sp, #0x110
00000000003af31c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000003af320	mov	x0, x20
00000000003af324	mov	x1, x21
00000000003af328	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000003af32c	mov	x0, x20
00000000003af330	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000003af334	adrp	x0, 1606 ; 0x9f5000
00000000003af338	add	x0, x0, #0x968
00000000003af33c	adrp	x1, 1401 ; 0x928000
00000000003af340	add	x1, x1, #0xd1 ; literal pool for: "          Expl Tot"
00000000003af344	bl	__ZN8ccOutputlsEPKc
00000000003af348	ldr	w8, [x0, #0x74]
00000000003af34c	cbnz	w8, 0x3af3a8
00000000003af350	mov	x20, x0
00000000003af354	ldr	x8, [x20, #0x78]!
00000000003af358	ldur	x8, [x8, #-0x18]
00000000003af35c	add	x0, x20, x8
00000000003af360	add	x8, sp, #0x110
00000000003af364	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000003af368	adrp	x1, 1525 ; 0x9a4000
00000000003af36c	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000003af370	add	x0, sp, #0x110
00000000003af374	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000003af378	ldr	x8, [x0]
00000000003af37c	ldr	x8, [x8, #0x38]
00000000003af380	mov	w1, #0xa
00000000003af384	blr	x8
00000000003af388	mov	x21, x0
00000000003af38c	add	x0, sp, #0x110
00000000003af390	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000003af394	mov	x0, x20
00000000003af398	mov	x1, x21
00000000003af39c	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000003af3a0	mov	x0, x20
00000000003af3a4	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000003af3a8	adrp	x0, 1606 ; 0x9f5000
00000000003af3ac	add	x0, x0, #0x968
00000000003af3b0	adrp	x1, 1401 ; 0x928000
00000000003af3b4	add	x1, x1, #0xe4 ; literal pool for: "A# In  VO   H   H  CN SBO OV Viol DF  DT GV #Imp"
00000000003af3b8	bl	__ZN8ccOutputlsEPKc
00000000003af3bc	ldr	w8, [x0, #0x74]
00000000003af3c0	cbnz	w8, 0x3af41c
00000000003af3c4	mov	x20, x0
00000000003af3c8	ldr	x8, [x20, #0x78]!
00000000003af3cc	ldur	x8, [x8, #-0x18]
00000000003af3d0	add	x0, x20, x8
00000000003af3d4	add	x8, sp, #0x110
00000000003af3d8	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000003af3dc	adrp	x1, 1525 ; 0x9a4000
00000000003af3e0	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000003af3e4	add	x0, sp, #0x110
00000000003af3e8	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000003af3ec	ldr	x8, [x0]
00000000003af3f0	ldr	x8, [x8, #0x38]
00000000003af3f4	mov	w1, #0xa
00000000003af3f8	blr	x8
00000000003af3fc	mov	x21, x0
00000000003af400	add	x0, sp, #0x110
00000000003af404	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000003af408	mov	x0, x20
00000000003af40c	mov	x1, x21
00000000003af410	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000003af414	mov	x0, x20
00000000003af418	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000003af41c	ldr	w8, [x27, #0x20]
00000000003af420	cmp	w8, #0x1
00000000003af424	b.lt	0x3af71c
00000000003af428	mov	x21, #0x0
00000000003af42c	mov	x20, #0x0
00000000003af430	ldr	x0, [x27, #0x18]
00000000003af434	ldr	x8, [x0]
00000000003af438	ldr	x8, [x8, #0x198]
00000000003af43c	mov	x1, x20
00000000003af440	blr	x8
00000000003af444	ldr	w19, [x0, #0x3c]
00000000003af448	ldr	x8, [x27, #0x18]
00000000003af44c	ldrb	w8, [x8, #0x30]
00000000003af450	tbnz	w8, #0x2, 0x3af478
00000000003af454	ldr	x8, [x27, #0x88]
00000000003af458	add	x9, x8, #0x58
00000000003af45c	cmp	x8, #0x0
00000000003af460	adrp	x8, 1606 ; 0x9f5000
00000000003af464	add	x8, x8, #0xca0
00000000003af468	csel	x0, x8, x9, eq
00000000003af46c	mov	x1, x20
00000000003af470	bl	__ZNK5ccSet5IsMemEi
00000000003af474	cbz	w0, 0x3af480
00000000003af478	mov	w26, #0x59
00000000003af47c	b	0x3af484
; ... (truncated 234 instructions)
```

### `ccVal::IdentifyPossiblyDativeDonorsAndRecipients(ccSet&, ccSet&, bool) const`

- **符号原名**：`__ZNK5ccVal41IdentifyPossiblyDativeDonorsAndRecipientsER5ccSetS1_b`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：316 行

```asm
00000000003aeb38	sub	sp, sp, #0xf0
00000000003aeb3c	stp	x28, x27, [sp, #0x90]
00000000003aeb40	stp	x26, x25, [sp, #0xa0]
00000000003aeb44	stp	x24, x23, [sp, #0xb0]
00000000003aeb48	stp	x22, x21, [sp, #0xc0]
00000000003aeb4c	stp	x20, x19, [sp, #0xd0]
00000000003aeb50	stp	x29, x30, [sp, #0xe0]
00000000003aeb54	add	x29, sp, #0xe0
00000000003aeb58	str	w3, [sp, #0xc]
00000000003aeb5c	mov	x19, x2
00000000003aeb60	mov	x20, x1
00000000003aeb64	ldr	x21, [x0, #0x18]
00000000003aeb68	add	x8, sp, #0x70
00000000003aeb6c	add	x8, x8, #0x8
00000000003aeb70	stp	xzr, xzr, [sp, #0x78]
00000000003aeb74	str	x8, [sp, #0x70]
00000000003aeb78	str	wzr, [sp, #0x6c]
00000000003aeb7c	ldr	w8, [x0, #0x20]
00000000003aeb80	cmp	w8, #0x1
00000000003aeb84	b.lt	0x3aeee4
00000000003aeb88	mov	x23, x0
00000000003aeb8c	mov	w1, #0x0
00000000003aeb90	ldr	w8, [sp, #0xc]
00000000003aeb94	eor	w8, w8, #0x1
00000000003aeb98	str	w8, [sp, #0x8]
00000000003aeb9c	ldr	x8, [x21]
00000000003aeba0	ldr	x8, [x8, #0x198]
00000000003aeba4	mov	x0, x21
00000000003aeba8	blr	x8
00000000003aebac	mov	x25, x0
00000000003aebb0	cbz	x0, 0x3aec44
00000000003aebb4	ldrsw	x8, [sp, #0x6c]
00000000003aebb8	ldr	x9, [x23, #0x80]
00000000003aebbc	cbz	x9, 0x3aebfc
00000000003aebc0	mov	w22, #0x0
00000000003aebc4	tbnz	w8, #0x1f, 0x3aebdc
00000000003aebc8	ldp	x10, x11, [x9, #0xa0]
00000000003aebcc	sub	x11, x11, x10
00000000003aebd0	cmp	x11, x8
00000000003aebd4	b.lo	0x3aebdc
00000000003aebd8	ldrb	w22, [x10, x8]
00000000003aebdc	mov	w28, #0x0
00000000003aebe0	tbnz	w8, #0x1f, 0x3aec04
00000000003aebe4	ldp	x9, x10, [x9, #0x88]
00000000003aebe8	sub	x10, x10, x9
00000000003aebec	cmp	x10, x8
00000000003aebf0	b.lo	0x3aec04
00000000003aebf4	ldrb	w28, [x9, x8]
00000000003aebf8	b	0x3aec04
00000000003aebfc	mov	w22, #0x0
00000000003aec00	mov	w28, #0x0
00000000003aec04	ldr	w9, [x25, #0x30]
00000000003aec08	cmp	w9, #0xffd
00000000003aec0c	cset	w10, gt
00000000003aec10	ldr	w11, [sp, #0xc]
00000000003aec14	orr	w10, w10, w11
00000000003aec18	cmp	w10, #0x0
00000000003aec1c	csel	w24, wzr, w9, ne
00000000003aec20	ldr	w9, [x25, #0x14]
00000000003aec24	cmp	w9, #0xde
00000000003aec28	mov	w10, #0x11
00000000003aec2c	csel	w26, w10, w9, eq
00000000003aec30	sub	w9, w26, #0x1
00000000003aec34	cmp	w9, #0x75
00000000003aec38	b.hi	0x3aec44
00000000003aec3c	ldr	w9, [x25, #0x34]
00000000003aec40	cbz	w9, 0x3aec60
00000000003aec44	ldr	w8, [sp, #0x6c]
00000000003aec48	add	w1, w8, #0x1
00000000003aec4c	str	w1, [sp, #0x6c]
00000000003aec50	ldr	w8, [x23, #0x20]
00000000003aec54	cmp	w1, w8
00000000003aec58	b.lt	0x3aeb9c
00000000003aec5c	b	0x3aeee4
00000000003aec60	ldr	x9, [x23, #0x30]
00000000003aec64	ldr	w27, [x9, x8, lsl #2]
00000000003aec68	bl	__Z11csGetPTablev
00000000003aec6c	sub	w8, w22, w28
00000000003aec70	add	w1, w8, w24
00000000003aec74	ldp	x9, x8, [x0, #0x8]
00000000003aec78	sub	x8, x8, x9
00000000003aec7c	lsr	x8, x8, #3
00000000003aec80	mov	w10, #0xaf8b
00000000003aec84	movk	w10, #0x8af8, lsl #16
00000000003aec88	mul	w8, w8, w10
00000000003aec8c	mov	w10, #0x118
00000000003aec90	umaddl	x9, w26, w10, x9
00000000003aec94	cmp	w26, w8
00000000003aec98	csel	x0, x9, xzr, lt
00000000003aec9c	bl	__ZNK2cs9csElement11GetValencesEi
00000000003aeca0	mov	x28, x0
00000000003aeca4	mov	x1, x27
00000000003aeca8	bl	__ZNK2cs13csValenceList12FindSmallestEi
00000000003aecac	ldr	w8, [x28, #0x18]
00000000003aecb0	cmp	w0, w8
00000000003aecb4	csel	w8, w0, w8, gt
00000000003aecb8	ldr	w9, [x25, #0x3c]
00000000003aecbc	subs	w9, w9, #0x1
00000000003aecc0	b.lt	0x3aecd0
00000000003aecc4	cmp	w27, w9
00000000003aecc8	csel	w22, w27, w9, gt
00000000003aeccc	b	0x3aecfc
00000000003aecd0	ldr	w9, [sp, #0xc]
00000000003aecd4	cbz	w9, 0x3aecf4
00000000003aecd8	ldrsw	x9, [sp, #0x6c]
00000000003aecdc	ldr	x10, [x23, #0x60]
00000000003aece0	ldrb	w9, [x10, x9]
00000000003aece4	add	w9, w27, w9, lsr #4
00000000003aece8	cmp	w9, w8
00000000003aecec	csel	w22, w9, w8, gt
00000000003aecf0	b	0x3aecfc
00000000003aecf4	cmp	w27, w8
00000000003aecf8	csel	w22, w27, w8, gt
00000000003aecfc	sub	w8, w22, w8
00000000003aed00	cmp	w8, #0x0
00000000003aed04	b.le	0x3aed2c
00000000003aed08	mov	x27, x8
00000000003aed0c	mov	x0, x26
00000000003aed10	bl	__ZL29AcceptableDativeRecipientTypei
00000000003aed14	cbz	w0, 0x3aed6c
00000000003aed18	ldr	w1, [sp, #0x6c]
00000000003aed1c	mov	x0, x19
00000000003aed20	mov	w2, #0x1
00000000003aed24	bl	__ZN5ccSet6SetMemEib
00000000003aed28	b	0x3aec44
00000000003aed2c	ldrsw	x8, [sp, #0x6c]
00000000003aed30	ldr	x9, [x23, #0x60]
00000000003aed34	ldrb	w8, [x9, x8]
00000000003aed38	cmp	w8, #0xf
00000000003aed3c	b.hi	0x3aec44
00000000003aed40	sub	w27, w27, #0x1
00000000003aed44	mov	x0, x28
00000000003aed48	mov	x1, x27
00000000003aed4c	bl	__ZNK2cs13csValenceList12FindSmallestEi
00000000003aed50	ldr	w8, [x28, #0x18]
00000000003aed54	cmp	w0, w8
00000000003aed58	csel	w8, w0, w8, gt
00000000003aed5c	cmp	w8, w27
00000000003aed60	b.ne	0x3aec44
00000000003aed64	mov	w8, #0x1
00000000003aed68	b	0x3aed08
00000000003aed6c	sub	w8, w26, w24
00000000003aed70	cmp	w8, #0x35
00000000003aed74	b.gt	0x3aec44
00000000003aed78	cmp	w8, #0x34
00000000003aed7c	mov	w9, #0x1
00000000003aed80	lsl	x9, x9, x8
00000000003aed84	mov	x10, #0x8180
00000000003aed88	movk	x10, #0x1, lsl #16
00000000003aed8c	movk	x10, #0x6, lsl #32
00000000003aed90	movk	x10, #0x18, lsl #48
00000000003aed94	and	x9, x9, x10
00000000003aed98	ccmp	x9, #0x0, #0x4, ls
00000000003aed9c	b.eq	0x3aeeb4
00000000003aeda0	cmp	w22, #0x4
00000000003aeda4	cset	w8, gt
00000000003aeda8	cmp	w26, #0x7
00000000003aedac	b.eq	0x3aede8
00000000003aedb0	ldr	w9, [sp, #0x8]
00000000003aedb4	and	w8, w9, w8
00000000003aedb8	cbz	w8, 0x3aede8
00000000003aedbc	cmp	w26, #0x33
00000000003aedc0	b.hi	0x3aede0
00000000003aedc4	mov	w8, #0x1
00000000003aedc8	lsl	x8, x8, x26
00000000003aedcc	mov	x9, #0x8080
00000000003aedd0	movk	x9, #0x2, lsl #32
00000000003aedd4	movk	x9, #0x8, lsl #48
00000000003aedd8	tst	x8, x9
00000000003aeddc	b.ne	0x3aec44
00000000003aede0	cmp	w26, #0x53
00000000003aede4	b.eq	0x3aec44
00000000003aede8	mov	x22, #0x0
00000000003aedec	mov	w24, #0x38
00000000003aedf0	mov	x0, x21
00000000003aedf4	mov	w1, #0x20
00000000003aedf8	mov	w2, #0x10
00000000003aedfc	mov	w3, #0x0
00000000003aee00	mov	x4, #0x0
00000000003aee04	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000003aee08	ldrsw	x8, [sp, #0x6c]
00000000003aee0c	ldr	x9, [x0, #0x38]
00000000003aee10	smull	x10, w8, w24
00000000003aee14	ldrsw	x9, [x9, x10]
00000000003aee18	cmp	x22, x9
00000000003aee1c	b.ge	0x3aee78
00000000003aee20	mov	x0, x21
00000000003aee24	mov	w1, #0x20
00000000003aee28	mov	w2, #0x10
00000000003aee2c	mov	w3, #0x0
00000000003aee30	mov	x4, #0x0
00000000003aee34	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000003aee38	ldrsw	x8, [sp, #0x6c]
00000000003aee3c	ldr	x9, [x0, #0x38]
00000000003aee40	smaddl	x8, w8, w24, x9
00000000003aee44	ldr	x8, [x8, #0x28]
00000000003aee48	ldr	w1, [x8, x22, lsl #2]
00000000003aee4c	ldr	x8, [x21]
00000000003aee50	ldr	x8, [x8, #0x198]
00000000003aee54	mov	x0, x21
00000000003aee58	blr	x8
00000000003aee5c	ldr	w8, [x0, #0x30]
00000000003aee60	add	x22, x22, #0x1
00000000003aee64	tbz	w8, #0x1f, 0x3aedf0
00000000003aee68	ldr	w8, [x25, #0x30]
00000000003aee6c	cmp	w8, #0x0
00000000003aee70	b.gt	0x3aec44
00000000003aee74	ldr	w8, [sp, #0x6c]
00000000003aee78	mov	x0, x20
00000000003aee7c	mov	x1, x8
00000000003aee80	mov	w2, #0x1
00000000003aee84	bl	__ZN5ccSet6SetMemEib
00000000003aee88	add	x8, sp, #0x6c
00000000003aee8c	str	x8, [sp, #0x10]
00000000003aee90	add	x0, sp, #0x70
00000000003aee94	add	x1, sp, #0x6c
00000000003aee98	add	x3, sp, #0x10
00000000003aee9c	sub	x4, x29, #0x58
00000000003aeea0	adrp	x2, 1526 ; 0x9a4000
00000000003aeea4	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003aeea8	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000003aeeac	str	w27, [x0, #0x20]
00000000003aeeb0	b	0x3aec44
00000000003aeeb4	tbz	w8, #0x0, 0x3aec44
00000000003aeeb8	cmp	w8, #0x35
00000000003aeebc	mov	w9, #0x1
00000000003aeec0	lsl	x8, x9, x8
00000000003aeec4	mov	x9, #0x200
00000000003aeec8	movk	x9, #0x2, lsl #16
00000000003aeecc	movk	x9, #0x8, lsl #32
00000000003aeed0	movk	x9, #0x20, lsl #48
00000000003aeed4	and	x8, x8, x9
00000000003aeed8	ccmp	x8, #0x0, #0x4, ls
00000000003aeedc	b.ne	0x3aeda0
00000000003aeee0	b	0x3aec44
00000000003aeee4	mov	x0, x21
00000000003aeee8	mov	w1, #0x20
00000000003aeeec	mov	w2, #0x10
00000000003aeef0	mov	w3, #0x0
00000000003aeef4	mov	x4, #0x0
00000000003aeef8	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000003aeefc	mov	x21, x0
00000000003aef00	mov	x0, x20
00000000003aef04	mov	w1, #-0x1
00000000003aef08	bl	__ZNK5ccSet7NextMemEi
00000000003aef0c	add	x24, sp, #0x6c
00000000003aef10	adrp	x22, 1526 ; 0x9a4000
00000000003aef14	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003aef18	str	w0, [sp, #0x6c]
00000000003aef1c	cmn	w0, #0x1
; ... (truncated 66 instructions)
```

### `ccVal::ComputeSbo(int)`

- **符号原名**：`__ZN5ccVal10ComputeSboEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：261 行

```asm
00000000003ad294	sub	sp, sp, #0x70
00000000003ad298	stp	x28, x27, [sp, #0x10]
00000000003ad29c	stp	x26, x25, [sp, #0x20]
00000000003ad2a0	stp	x24, x23, [sp, #0x30]
00000000003ad2a4	stp	x22, x21, [sp, #0x40]
00000000003ad2a8	stp	x20, x19, [sp, #0x50]
00000000003ad2ac	stp	x29, x30, [sp, #0x60]
00000000003ad2b0	add	x29, sp, #0x60
00000000003ad2b4	mov	x21, x1
00000000003ad2b8	mov	x19, x0
00000000003ad2bc	ldr	x20, [x0, #0x18]
00000000003ad2c0	sxtw	x23, w21
00000000003ad2c4	ldr	x8, [x0, #0x28]
00000000003ad2c8	ldr	x8, [x8, #0x38]
00000000003ad2cc	mov	w9, #0x38
00000000003ad2d0	smull	x9, w1, w9
00000000003ad2d4	ldr	w9, [x8, x9]
00000000003ad2d8	cmp	w9, #0x1
00000000003ad2dc	b.lt	0x3ad3c8
00000000003ad2e0	mov	x26, #0x0
00000000003ad2e4	mov	w24, #0x0
00000000003ad2e8	str	wzr, [sp, #0xc]
00000000003ad2ec	mov	w27, #0x38
00000000003ad2f0	mov	x25, #0x100
00000000003ad2f4	movk	x25, #0x1, lsl #16
00000000003ad2f8	movk	x25, #0x4, lsl #32
00000000003ad2fc	movk	x25, #0x10, lsl #48
00000000003ad300	smaddl	x8, w23, w27, x8
00000000003ad304	ldr	x8, [x8, #0x30]
00000000003ad308	ldr	w1, [x8, x26, lsl #2]
00000000003ad30c	ldr	x8, [x20]
00000000003ad310	ldr	x8, [x8, #0x1a8]
00000000003ad314	mov	x0, x20
00000000003ad318	blr	x8
00000000003ad31c	ldr	w8, [x0, #0x1c]
00000000003ad320	sub	w9, w8, #0x1
00000000003ad324	cmp	w9, #0x4
00000000003ad328	b.lo	0x3ad3a4
00000000003ad32c	cmp	w8, #0x6
00000000003ad330	b.ne	0x3ad3a0
00000000003ad334	ldr	w22, [x0, #0x14]
00000000003ad338	cmp	w22, w21
00000000003ad33c	b.ne	0x3ad344
00000000003ad340	ldr	w22, [x0, #0x18]
00000000003ad344	ldr	x8, [x20]
00000000003ad348	ldr	x8, [x8, #0x198]
00000000003ad34c	mov	x0, x20
00000000003ad350	mov	x1, x22
00000000003ad354	blr	x8
00000000003ad358	ldr	w28, [x0, #0x14]
00000000003ad35c	ldr	x8, [x20]
00000000003ad360	ldr	x8, [x8, #0x198]
00000000003ad364	mov	x0, x20
00000000003ad368	mov	x1, x22
00000000003ad36c	blr	x8
00000000003ad370	ldr	w8, [x0, #0x30]
00000000003ad374	sub	w8, w28, w8
00000000003ad378	cmp	w8, #0x34
00000000003ad37c	mov	w9, #0x1
00000000003ad380	lsl	x9, x9, x8
00000000003ad384	and	x9, x9, x25
00000000003ad388	ccmp	x9, #0x0, #0x4, ls
00000000003ad38c	b.ne	0x3ad3a0
00000000003ad390	cmp	w8, #0x54
00000000003ad394	b.eq	0x3ad3a0
00000000003ad398	mov	w8, #0x1
00000000003ad39c	str	w8, [sp, #0xc]
00000000003ad3a0	mov	w8, #0x1
00000000003ad3a4	add	w24, w8, w24
00000000003ad3a8	add	x26, x26, #0x1
00000000003ad3ac	ldr	x8, [x19, #0x28]
00000000003ad3b0	ldr	x8, [x8, #0x38]
00000000003ad3b4	smull	x9, w23, w27
00000000003ad3b8	ldrsw	x9, [x8, x9]
00000000003ad3bc	cmp	x26, x9
00000000003ad3c0	b.lt	0x3ad300
00000000003ad3c4	b	0x3ad3d0
00000000003ad3c8	mov	w24, #0x0
00000000003ad3cc	str	wzr, [sp, #0xc]
00000000003ad3d0	ldr	x8, [x20]
00000000003ad3d4	ldr	x8, [x8, #0x198]
00000000003ad3d8	mov	x0, x20
00000000003ad3dc	mov	x1, x21
00000000003ad3e0	blr	x8
00000000003ad3e4	ldr	w25, [x0, #0x14]
00000000003ad3e8	ldr	x8, [x20]
00000000003ad3ec	ldr	x8, [x8, #0x198]
00000000003ad3f0	mov	x0, x20
00000000003ad3f4	mov	x1, x21
00000000003ad3f8	blr	x8
00000000003ad3fc	ldr	w8, [sp, #0xc]
00000000003ad400	tbz	w8, #0x0, 0x3ad64c
00000000003ad404	ldr	w26, [x0, #0x30]
00000000003ad408	add	w22, w24, #0x1
00000000003ad40c	ldr	x8, [x20]
00000000003ad410	ldr	x8, [x8, #0x198]
00000000003ad414	mov	x0, x20
00000000003ad418	mov	x1, x21
00000000003ad41c	blr	x8
00000000003ad420	ldr	w8, [x0, #0x3c]
00000000003ad424	cmp	w22, w8
00000000003ad428	b.ne	0x3ad4a8
00000000003ad42c	cmp	w24, #0x5
00000000003ad430	b.ne	0x3ad64c
00000000003ad434	ldr	x8, [x19, #0x28]
00000000003ad438	ldr	x8, [x8, #0x38]
00000000003ad43c	mov	w9, #0x38
00000000003ad440	smull	x9, w23, w9
00000000003ad444	ldr	w9, [x8, x9]
00000000003ad448	cmp	w9, #0x1
00000000003ad44c	b.lt	0x3ad4a0
00000000003ad450	mov	x21, #0x0
00000000003ad454	mov	w22, #0x38
00000000003ad458	smaddl	x8, w23, w22, x8
00000000003ad45c	ldr	x8, [x8, #0x30]
00000000003ad460	ldr	w1, [x8, x21, lsl #2]
00000000003ad464	ldr	x8, [x20]
00000000003ad468	ldr	x8, [x8, #0x1a8]
00000000003ad46c	mov	x0, x20
00000000003ad470	blr	x8
00000000003ad474	ldr	w8, [x0, #0x1c]
00000000003ad478	sub	w8, w8, #0x2
00000000003ad47c	cmp	w8, #0x2
00000000003ad480	b.ls	0x3ad648
00000000003ad484	add	x21, x21, #0x1
00000000003ad488	ldr	x8, [x19, #0x28]
00000000003ad48c	ldr	x8, [x8, #0x38]
00000000003ad490	smull	x9, w23, w22
00000000003ad494	ldrsw	x9, [x8, x9]
00000000003ad498	cmp	x21, x9
00000000003ad49c	b.lt	0x3ad458
00000000003ad4a0	mov	w24, #0x5
00000000003ad4a4	b	0x3ad64c
00000000003ad4a8	sub	w25, w25, w26
00000000003ad4ac	cmp	w24, #0x5
00000000003ad4b0	b.gt	0x3ad4c4
00000000003ad4b4	cmp	w24, #0x4
00000000003ad4b8	b.eq	0x3ad4c4
00000000003ad4bc	cmp	w24, #0x2
00000000003ad4c0	b.ne	0x3ad564
00000000003ad4c4	cmp	w25, #0x34
00000000003ad4c8	mov	w8, #0x1
00000000003ad4cc	lsl	x8, x8, x25
00000000003ad4d0	mov	x9, #0x100
00000000003ad4d4	movk	x9, #0x1, lsl #16
00000000003ad4d8	movk	x9, #0x4, lsl #32
00000000003ad4dc	movk	x9, #0x10, lsl #48
00000000003ad4e0	and	x8, x8, x9
00000000003ad4e4	ccmp	x8, #0x0, #0x4, ls
00000000003ad4e8	b.ne	0x3ad4f4
00000000003ad4ec	cmp	w25, #0x54
00000000003ad4f0	b.ne	0x3ad564
00000000003ad4f4	cmp	w24, #0x2
00000000003ad4f8	b.ne	0x3ad52c
00000000003ad4fc	cmp	w25, #0x8
00000000003ad500	b.eq	0x3ad52c
00000000003ad504	ldr	x8, [x20]
00000000003ad508	ldr	x8, [x8, #0x198]
00000000003ad50c	mov	x0, x20
00000000003ad510	mov	x1, x21
00000000003ad514	blr	x8
00000000003ad518	ldr	w8, [x0, #0x3c]
00000000003ad51c	cmp	w8, #0x5
00000000003ad520	b.ne	0x3ad620
00000000003ad524	mov	w24, #0x3
00000000003ad528	b	0x3ad64c
00000000003ad52c	cmp	w24, #0x4
00000000003ad530	b.ne	0x3ad64c
00000000003ad534	cmp	w25, #0x8
00000000003ad538	b.eq	0x3ad64c
00000000003ad53c	ldr	x8, [x20]
00000000003ad540	ldr	x8, [x8, #0x198]
00000000003ad544	mov	x0, x20
00000000003ad548	mov	x1, x21
00000000003ad54c	blr	x8
00000000003ad550	ldr	w8, [x0, #0x3c]
00000000003ad554	mov	w9, #0x4
00000000003ad558	cmp	w8, #0x7
00000000003ad55c	csel	w24, w22, w9, eq
00000000003ad560	b	0x3ad64c
00000000003ad564	cmp	w24, #0x3
00000000003ad568	b.eq	0x3ad574
00000000003ad56c	cmp	w24, #0x5
00000000003ad570	b.lt	0x3ad618
00000000003ad574	cmp	w25, #0x33
00000000003ad578	mov	w8, #0x1
00000000003ad57c	lsl	x8, x8, x25
00000000003ad580	mov	x9, #0x80a0
00000000003ad584	movk	x9, #0x2, lsl #32
00000000003ad588	movk	x9, #0x8, lsl #48
00000000003ad58c	and	x8, x8, x9
00000000003ad590	ccmp	x8, #0x0, #0x4, ls
00000000003ad594	b.eq	0x3ad618
00000000003ad598	mov	x26, #0x0
00000000003ad59c	lsl	x8, x23, #6
00000000003ad5a0	sub	x28, x8, x23, lsl #3
00000000003ad5a4	ldr	x8, [x19, #0x28]
00000000003ad5a8	ldr	x8, [x8, #0x38]
00000000003ad5ac	mov	w9, #0x38
00000000003ad5b0	smull	x9, w23, w9
00000000003ad5b4	ldrsw	x9, [x8, x9]
00000000003ad5b8	cmp	x26, x9
00000000003ad5bc	b.ge	0x3ad674
00000000003ad5c0	add	x8, x8, x28
00000000003ad5c4	ldr	x8, [x8, #0x28]
00000000003ad5c8	ldr	w1, [x8, x26, lsl #2]
00000000003ad5cc	ldr	x8, [x20]
00000000003ad5d0	ldr	x8, [x8, #0x198]
00000000003ad5d4	mov	x0, x20
00000000003ad5d8	blr	x8
00000000003ad5dc	ldr	w27, [x0, #0x14]
00000000003ad5e0	ldr	x8, [x19, #0x28]
00000000003ad5e4	ldr	x8, [x8, #0x38]
00000000003ad5e8	add	x8, x8, x28
00000000003ad5ec	ldr	x8, [x8, #0x28]
00000000003ad5f0	ldr	w1, [x8, x26, lsl #2]
00000000003ad5f4	ldr	x8, [x20]
00000000003ad5f8	ldr	x8, [x8, #0x198]
00000000003ad5fc	mov	x0, x20
00000000003ad600	blr	x8
00000000003ad604	ldr	w8, [x0, #0x30]
00000000003ad608	sub	w0, w27, w8
00000000003ad60c	bl	__ZL29AcceptableDativeRecipientTypei
00000000003ad610	add	x26, x26, #0x1
00000000003ad614	tbz	w0, #0x0, 0x3ad5a4
00000000003ad618	mov	x24, x22
00000000003ad61c	b	0x3ad64c
00000000003ad620	ldr	x8, [x20]
00000000003ad624	ldr	x8, [x8, #0x198]
00000000003ad628	mov	x0, x20
00000000003ad62c	mov	x1, x21
00000000003ad630	blr	x8
00000000003ad634	ldr	w8, [x0, #0x3c]
00000000003ad638	cmp	w8, #0x7
00000000003ad63c	mov	w8, #0x2
00000000003ad640	cinc	w24, w8, eq
00000000003ad644	b	0x3ad64c
00000000003ad648	mov	w24, #0x4
00000000003ad64c	ldr	x8, [x19, #0x30]
00000000003ad650	str	w24, [x8, x23, lsl #2]
00000000003ad654	ldp	x29, x30, [sp, #0x60]
00000000003ad658	ldp	x20, x19, [sp, #0x50]
00000000003ad65c	ldp	x22, x21, [sp, #0x40]
00000000003ad660	ldp	x24, x23, [sp, #0x30]
00000000003ad664	ldp	x26, x25, [sp, #0x20]
00000000003ad668	ldp	x28, x27, [sp, #0x10]
00000000003ad66c	add	sp, sp, #0x70
00000000003ad670	ret
00000000003ad674	cmp	w24, #0x3
00000000003ad678	b.ne	0x3ad64c
; ... (truncated 11 instructions)
```

### `ccVal::ccVal(ccAdj const&)`

- **符号原名**：`__ZN5ccValC2ERK5ccAdj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：246 行

```asm
00000000003acc98	stp	x28, x27, [sp, #-0x60]!
00000000003acc9c	stp	x26, x25, [sp, #0x10]
00000000003acca0	stp	x24, x23, [sp, #0x20]
00000000003acca4	stp	x22, x21, [sp, #0x30]
00000000003acca8	stp	x20, x19, [sp, #0x40]
00000000003accac	stp	x29, x30, [sp, #0x50]
00000000003accb0	add	x29, sp, #0x50
00000000003accb4	mov	x24, x1
00000000003accb8	mov	x19, x0
00000000003accbc	bl	__ZN8ccObjectC2Ev
00000000003accc0	adrp	x8, 1563 ; 0x9c7000
00000000003accc4	add	x8, x8, #0xba8
00000000003accc8	str	x8, [x0]
00000000003acccc	ldr	x8, [x24, #0x18]
00000000003accd0	str	x8, [x0, #0x18]
00000000003accd4	ldr	d0, [x24, #0x20]
00000000003accd8	str	d0, [x0, #0x20]
00000000003accdc	str	x24, [x0, #0x28]
00000000003acce0	add	x20, x0, #0x30
00000000003acce4	smov.s	x1, v0[0]
00000000003acce8	mov	x0, x20
00000000003accec	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2Em
00000000003accf0	add	x21, x19, #0x48
00000000003accf4	ldrsw	x1, [x24, #0x20]
00000000003accf8	mov	x0, x21
00000000003accfc	bl	__ZNSt3__16vectorIjNS_9allocatorIjEEEC2Em
00000000003acd00	add	x22, x19, #0x60
00000000003acd04	ldrsw	x1, [x24, #0x20]
00000000003acd08	mov	x0, x22
00000000003acd0c	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEEC2Em
00000000003acd10	mov	x27, x19
00000000003acd14	str	xzr, [x27, #0x78]!
00000000003acd18	strb	wzr, [x27, #0x18]
00000000003acd1c	stp	xzr, xzr, [x27, #0x8]
00000000003acd20	ldur	x23, [x27, #-0x60]
00000000003acd24	ldur	w8, [x27, #-0x58]
00000000003acd28	cmp	w8, #0x1
00000000003acd2c	b.lt	0x3ace68
00000000003acd30	mov	x25, #0x0
00000000003acd34	mov	w28, #0x38
00000000003acd38	ldr	x8, [x23]
00000000003acd3c	ldr	x8, [x8, #0x198]
00000000003acd40	mov	x0, x23
00000000003acd44	mov	x1, x25
00000000003acd48	blr	x8
00000000003acd4c	cbz	x0, 0x3ace58
00000000003acd50	mov	x0, x19
00000000003acd54	mov	x1, x25
00000000003acd58	bl	__ZNK5ccVal36IndeterminateImplicitHydrogensOnAtomEi
00000000003acd5c	cbz	w0, 0x3acd90
00000000003acd60	ldr	x26, [x19, #0x88]
00000000003acd64	cbnz	x26, 0x3acd80
00000000003acd68	mov	w0, #0x160
00000000003acd6c	bl	0x889298 ; symbol stub for: __Znwm
00000000003acd70	mov	x26, x0
00000000003acd74	ldp	w1, w2, [x19, #0x20]
00000000003acd78	bl	__ZN13ccValRareInfoC2Eii
00000000003acd7c	str	x26, [x19, #0x88]
00000000003acd80	add	x0, x26, #0x58
00000000003acd84	mov	x1, x25
00000000003acd88	mov	w2, #0x1
00000000003acd8c	bl	__ZN5ccSet6SetMemEib
00000000003acd90	ldr	x8, [x23]
00000000003acd94	ldr	x8, [x8, #0x198]
00000000003acd98	mov	x0, x23
00000000003acd9c	mov	x1, x25
00000000003acda0	blr	x8
00000000003acda4	ldr	w8, [x0, #0x14]
00000000003acda8	cmp	w8, #0x1
00000000003acdac	b.ne	0x3ace58
00000000003acdb0	ldr	x26, [x27]
00000000003acdb4	cbnz	x26, 0x3acdd0
00000000003acdb8	mov	w0, #0x108
00000000003acdbc	bl	0x889298 ; symbol stub for: __Znwm
00000000003acdc0	mov	x26, x0
00000000003acdc4	ldp	w1, w2, [x19, #0x20]
00000000003acdc8	bl	__ZN18ccValHydrogensInfoC2Eii
00000000003acdcc	str	x26, [x27]
00000000003acdd0	mov	x0, x26
00000000003acdd4	mov	x1, x25
00000000003acdd8	mov	w2, #0x1
00000000003acddc	bl	__ZN5ccSet6SetMemEib
00000000003acde0	ldr	x8, [x19, #0x28]
00000000003acde4	ldr	x8, [x8, #0x38]
00000000003acde8	mul	x9, x25, x28
00000000003acdec	ldr	w9, [x8, x9]
00000000003acdf0	cmp	w9, #0x1
00000000003acdf4	b.lt	0x3ace34
00000000003acdf8	mov	x26, #0x0
00000000003acdfc	ldr	x9, [x27]
00000000003ace00	add	x0, x9, #0x58
00000000003ace04	madd	x8, x25, x28, x8
00000000003ace08	ldr	x8, [x8, #0x30]
00000000003ace0c	ldr	w1, [x8, x26, lsl #2]
00000000003ace10	mov	w2, #0x1
00000000003ace14	bl	__ZN5ccSet6SetMemEib
00000000003ace18	add	x26, x26, #0x1
00000000003ace1c	ldr	x8, [x19, #0x28]
00000000003ace20	ldr	x8, [x8, #0x38]
00000000003ace24	mul	x9, x25, x28
00000000003ace28	ldrsw	x9, [x8, x9]
00000000003ace2c	cmp	x26, x9
00000000003ace30	b.lt	0x3acdfc
00000000003ace34	mov	x0, x24
00000000003ace38	mov	x1, x25
00000000003ace3c	bl	__ZNK5ccAdj18IsExplicitHydrogenEi
00000000003ace40	cbz	w0, 0x3ace58
00000000003ace44	ldr	x8, [x27]
00000000003ace48	add	x0, x8, #0xb0
00000000003ace4c	mov	x1, x25
00000000003ace50	mov	w2, #0x1
00000000003ace54	bl	__ZN5ccSet6SetMemEib
00000000003ace58	add	x25, x25, #0x1
00000000003ace5c	ldrsw	x8, [x19, #0x20]
00000000003ace60	cmp	x25, x8
00000000003ace64	b.lt	0x3acd38
00000000003ace68	ldr	w9, [x19, #0x24]
00000000003ace6c	cmp	w9, #0x1
00000000003ace70	b.lt	0x3acf24
00000000003ace74	mov	w24, #0x0
00000000003ace78	ldr	x8, [x23]
00000000003ace7c	ldr	x8, [x8, #0x1a8]
00000000003ace80	mov	x0, x23
00000000003ace84	mov	x1, x24
00000000003ace88	blr	x8
00000000003ace8c	cbz	x0, 0x3acf10
00000000003ace90	mov	x0, x19
00000000003ace94	mov	x1, x24
00000000003ace98	bl	__ZNK5ccVal36IndeterminateImplicitHydrogensOnBondEi
00000000003ace9c	cbz	w0, 0x3acf10
00000000003acea0	ldr	x25, [x19, #0x88]
00000000003acea4	cbnz	x25, 0x3acec0
00000000003acea8	mov	w0, #0x160
00000000003aceac	bl	0x889298 ; symbol stub for: __Znwm
00000000003aceb0	mov	x25, x0
00000000003aceb4	ldp	w1, w2, [x19, #0x20]
00000000003aceb8	bl	__ZN13ccValRareInfoC2Eii
00000000003acebc	str	x25, [x19, #0x88]
00000000003acec0	add	x0, x25, #0xb0
00000000003acec4	mov	x1, x24
00000000003acec8	mov	w2, #0x1
00000000003acecc	bl	__ZN5ccSet6SetMemEib
00000000003aced0	ldr	x8, [x19, #0x28]
00000000003aced4	ldr	x0, [x8, #0x18]
00000000003aced8	ldr	x8, [x0]
00000000003acedc	ldr	x8, [x8, #0x1a8]
00000000003acee0	mov	x1, x24
00000000003acee4	blr	x8
00000000003acee8	ldp	w1, w25, [x0, #0x14]
00000000003aceec	ldr	x8, [x19, #0x88]
00000000003acef0	add	x26, x8, #0x58
00000000003acef4	mov	x0, x26
00000000003acef8	mov	w2, #0x1
00000000003acefc	bl	__ZN5ccSet6SetMemEib
00000000003acf00	mov	x0, x26
00000000003acf04	mov	x1, x25
00000000003acf08	mov	w2, #0x1
00000000003acf0c	bl	__ZN5ccSet6SetMemEib
00000000003acf10	add	w24, w24, #0x1
00000000003acf14	ldr	w8, [x19, #0x24]
00000000003acf18	cmp	w24, w8
00000000003acf1c	b.lt	0x3ace78
00000000003acf20	ldr	w8, [x19, #0x20]
00000000003acf24	cmp	w8, #0x1
00000000003acf28	b.lt	0x3acfbc
00000000003acf2c	mov	w24, #0x0
00000000003acf30	ldr	x8, [x23]
00000000003acf34	ldr	x8, [x8, #0x198]
00000000003acf38	mov	x0, x23
00000000003acf3c	mov	x1, x24
00000000003acf40	blr	x8
00000000003acf44	cbz	x0, 0x3acf60
00000000003acf48	mov	x0, x19
00000000003acf4c	mov	x1, x24
00000000003acf50	bl	__ZN5ccVal25IdentifyActualDativeBondsEi
00000000003acf54	mov	x0, x19
00000000003acf58	mov	x1, x24
00000000003acf5c	bl	__ZN5ccVal10ComputeSboEi
00000000003acf60	add	w24, w24, #0x1
00000000003acf64	ldr	w8, [x19, #0x20]
00000000003acf68	cmp	w24, w8
00000000003acf6c	b.lt	0x3acf30
00000000003acf70	cmp	w8, #0x1
00000000003acf74	b.lt	0x3acfbc
00000000003acf78	mov	w24, #0x0
00000000003acf7c	ldr	x8, [x23]
00000000003acf80	ldr	x8, [x8, #0x198]
00000000003acf84	mov	x0, x23
00000000003acf88	mov	x1, x24
00000000003acf8c	blr	x8
00000000003acf90	cbz	x0, 0x3acfac
00000000003acf94	mov	x0, x19
00000000003acf98	mov	x1, x24
00000000003acf9c	bl	__ZN5ccVal27ComputeAtomsExpectedValenceEi
00000000003acfa0	mov	x0, x19
00000000003acfa4	mov	x1, x24
00000000003acfa8	bl	__ZN5ccVal13ComputeHCountEi
00000000003acfac	add	w24, w24, #0x1
00000000003acfb0	ldr	w8, [x19, #0x20]
00000000003acfb4	cmp	w24, w8
00000000003acfb8	b.lt	0x3acf7c
00000000003acfbc	mov	x0, x19
00000000003acfc0	ldp	x29, x30, [sp, #0x50]
00000000003acfc4	ldp	x20, x19, [sp, #0x40]
00000000003acfc8	ldp	x22, x21, [sp, #0x30]
00000000003acfcc	ldp	x24, x23, [sp, #0x20]
00000000003acfd0	ldp	x26, x25, [sp, #0x10]
00000000003acfd4	ldp	x28, x27, [sp], #0x60
00000000003acfd8	ret
00000000003acfdc	mov	x23, x0
00000000003acfe0	b	0x3ad040
00000000003acfe4	mov	x23, x0
00000000003acfe8	b	0x3ad050
00000000003acfec	mov	x23, x0
00000000003acff0	b	0x3ad060
00000000003acff4	mov	x23, x0
00000000003acff8	mov	x0, x25
00000000003acffc	b	0x3ad00c
00000000003ad000	b	0x3ad004
00000000003ad004	mov	x23, x0
00000000003ad008	mov	x0, x26
00000000003ad00c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003ad010	b	0x3ad030
00000000003ad014	b	0x3ad02c
00000000003ad018	b	0x3ad02c
00000000003ad01c	b	0x3ad02c
00000000003ad020	b	0x3ad02c
00000000003ad024	b	0x3ad02c
00000000003ad028	b	0x3ad02c
00000000003ad02c	mov	x23, x0
00000000003ad030	ldr	x0, [x22]
00000000003ad034	cbz	x0, 0x3ad040
00000000003ad038	str	x0, [x19, #0x68]
00000000003ad03c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003ad040	ldr	x0, [x21]
00000000003ad044	cbz	x0, 0x3ad050
00000000003ad048	str	x0, [x19, #0x50]
00000000003ad04c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003ad050	ldr	x0, [x20]
00000000003ad054	cbz	x0, 0x3ad060
00000000003ad058	str	x0, [x19, #0x38]
00000000003ad05c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003ad060	mov	x0, x19
00000000003ad064	bl	__ZN8ccObjectD2Ev
00000000003ad068	mov	x0, x23
00000000003ad06c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccVal::IdentifyActualDativeBonds(int)`

- **符号原名**：`__ZN5ccVal25IdentifyActualDativeBondsEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：77 行

```asm
00000000003ad160	stp	x28, x27, [sp, #-0x60]!
00000000003ad164	stp	x26, x25, [sp, #0x10]
00000000003ad168	stp	x24, x23, [sp, #0x20]
00000000003ad16c	stp	x22, x21, [sp, #0x30]
00000000003ad170	stp	x20, x19, [sp, #0x40]
00000000003ad174	stp	x29, x30, [sp, #0x50]
00000000003ad178	add	x29, sp, #0x50
00000000003ad17c	ldr	x24, [x0, #0x28]
00000000003ad180	ldr	x8, [x24, #0x38]
00000000003ad184	mov	w9, #0x38
00000000003ad188	smull	x9, w1, w9
00000000003ad18c	ldr	w9, [x8, x9]
00000000003ad190	cmp	w9, #0x1
00000000003ad194	b.lt	0x3ad264
00000000003ad198	mov	x19, x1
00000000003ad19c	mov	x20, x0
00000000003ad1a0	mov	x25, #0x0
00000000003ad1a4	ldr	x21, [x0, #0x18]
00000000003ad1a8	sxtw	x26, w19
00000000003ad1ac	mov	w27, #0x38
00000000003ad1b0	smaddl	x8, w26, w27, x8
00000000003ad1b4	ldr	x8, [x8, #0x30]
00000000003ad1b8	ldr	w1, [x8, x25, lsl #2]
00000000003ad1bc	ldr	x8, [x21]
00000000003ad1c0	ldr	x8, [x8, #0x1a8]
00000000003ad1c4	mov	x0, x21
00000000003ad1c8	blr	x8
00000000003ad1cc	ldr	w8, [x0, #0x1c]
00000000003ad1d0	cmp	w8, #0x5
00000000003ad1d4	b.ne	0x3ad24c
00000000003ad1d8	mov	x22, x0
00000000003ad1dc	ldr	x23, [x20, #0x80]
00000000003ad1e0	cbnz	x23, 0x3ad1fc
00000000003ad1e4	mov	w0, #0xd8
00000000003ad1e8	bl	0x889298 ; symbol stub for: __Znwm
00000000003ad1ec	mov	x23, x0
00000000003ad1f0	ldp	w1, w2, [x20, #0x20]
00000000003ad1f4	bl	__ZN15ccValDativeInfoC2Eii
00000000003ad1f8	str	x23, [x20, #0x80]
00000000003ad1fc	ldr	w8, [x22, #0x14]
00000000003ad200	cmp	w8, w19
00000000003ad204	b.ne	0x3ad224
00000000003ad208	ldr	x8, [x23, #0x70]
00000000003ad20c	ldrb	w9, [x8, x26]
00000000003ad210	add	w9, w9, #0x1
00000000003ad214	strb	w9, [x8, x26]
00000000003ad218	ldr	x8, [x20, #0x80]
00000000003ad21c	add	x8, x8, #0xa0
00000000003ad220	b	0x3ad23c
00000000003ad224	ldr	x8, [x23, #0x58]
00000000003ad228	ldrb	w9, [x8, x26]
00000000003ad22c	add	w9, w9, #0x1
00000000003ad230	strb	w9, [x8, x26]
00000000003ad234	ldr	x8, [x20, #0x80]
00000000003ad238	add	x8, x8, #0x88
00000000003ad23c	ldr	x8, [x8]
00000000003ad240	ldrb	w9, [x8, x26]
00000000003ad244	add	w9, w9, #0x1
00000000003ad248	strb	w9, [x8, x26]
00000000003ad24c	add	x25, x25, #0x1
00000000003ad250	ldr	x8, [x24, #0x38]
00000000003ad254	smull	x9, w26, w27
00000000003ad258	ldrsw	x9, [x8, x9]
00000000003ad25c	cmp	x25, x9
00000000003ad260	b.lt	0x3ad1b0
00000000003ad264	ldp	x29, x30, [sp, #0x50]
00000000003ad268	ldp	x20, x19, [sp, #0x40]
00000000003ad26c	ldp	x22, x21, [sp, #0x30]
00000000003ad270	ldp	x24, x23, [sp, #0x20]
00000000003ad274	ldp	x26, x25, [sp, #0x10]
00000000003ad278	ldp	x28, x27, [sp], #0x60
00000000003ad27c	ret
00000000003ad280	mov	x19, x0
00000000003ad284	mov	x0, x23
00000000003ad288	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003ad28c	mov	x0, x19
00000000003ad290	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccVal::ComputeHCount(int)`

- **符号原名**：`__ZN5ccVal13ComputeHCountEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：74 行

```asm
00000000003ad70c	stp	x26, x25, [sp, #-0x50]!
00000000003ad710	stp	x24, x23, [sp, #0x10]
00000000003ad714	stp	x22, x21, [sp, #0x20]
00000000003ad718	stp	x20, x19, [sp, #0x30]
00000000003ad71c	stp	x29, x30, [sp, #0x40]
00000000003ad720	add	x29, sp, #0x40
00000000003ad724	mov	x21, x1
00000000003ad728	mov	x19, x0
00000000003ad72c	ldr	x20, [x0, #0x18]
00000000003ad730	ldr	x8, [x20]
00000000003ad734	ldr	x8, [x8, #0x198]
00000000003ad738	mov	x0, x20
00000000003ad73c	blr	x8
00000000003ad740	ldr	w23, [x0, #0x14]
00000000003ad744	ldr	x8, [x19, #0x28]
00000000003ad748	sxtw	x22, w21
00000000003ad74c	ldr	x8, [x8, #0x38]
00000000003ad750	mov	w9, #0x38
00000000003ad754	smull	x9, w21, w9
00000000003ad758	ldr	w8, [x8, x9]
00000000003ad75c	cmp	w8, #0x1
00000000003ad760	b.lt	0x3ad7b4
00000000003ad764	mov	w21, #0x0
00000000003ad768	add	x24, x8, #0x1
00000000003ad76c	mov	w25, #0x38
00000000003ad770	sub	w8, w24, #0x2
00000000003ad774	ldr	x9, [x19, #0x28]
00000000003ad778	ldr	x9, [x9, #0x38]
00000000003ad77c	smaddl	x9, w22, w25, x9
00000000003ad780	ldr	x9, [x9, #0x28]
00000000003ad784	ldr	w1, [x9, w8, uxtw #2]
00000000003ad788	ldr	x8, [x20]
00000000003ad78c	ldr	x8, [x8, #0x198]
00000000003ad790	mov	x0, x20
00000000003ad794	blr	x8
00000000003ad798	ldr	w8, [x0, #0x14]
00000000003ad79c	cmp	w8, #0x1
00000000003ad7a0	cinc	w21, w21, eq
00000000003ad7a4	sub	x24, x24, #0x1
00000000003ad7a8	cmp	x24, #0x1
00000000003ad7ac	b.hi	0x3ad770
00000000003ad7b0	b	0x3ad7b8
00000000003ad7b4	mov	w21, #0x0
00000000003ad7b8	sub	w8, w23, #0x1
00000000003ad7bc	cmp	w8, #0x76
00000000003ad7c0	b.lo	0x3ad7e4
00000000003ad7c4	sub	w8, w23, #0xde
00000000003ad7c8	cmp	w8, #0x4
00000000003ad7cc	mov	w9, #0x1
00000000003ad7d0	lsl	w8, w9, w8
00000000003ad7d4	mov	w9, #0x19
00000000003ad7d8	and	w8, w8, w9
00000000003ad7dc	ccmp	w8, #0x0, #0x4, ls
00000000003ad7e0	b.eq	0x3ad82c
00000000003ad7e4	ldr	x8, [x19, #0x48]
00000000003ad7e8	lsl	x9, x22, #2
00000000003ad7ec	ldrsb	w8, [x8, x9]
00000000003ad7f0	ldr	x9, [x19, #0x30]
00000000003ad7f4	ldr	w9, [x9, x22, lsl #2]
00000000003ad7f8	sub	w8, w8, w9
00000000003ad7fc	cmp	w8, #0x0
00000000003ad800	csel	w8, w8, wzr, gt
00000000003ad804	lsl	w8, w8, #4
00000000003ad808	orr	w8, w8, w21
00000000003ad80c	ldr	x9, [x19, #0x60]
00000000003ad810	strb	w8, [x9, x22]
00000000003ad814	ldp	x29, x30, [sp, #0x40]
00000000003ad818	ldp	x20, x19, [sp, #0x30]
00000000003ad81c	ldp	x22, x21, [sp, #0x20]
00000000003ad820	ldp	x24, x23, [sp, #0x10]
00000000003ad824	ldp	x26, x25, [sp], #0x50
00000000003ad828	ret
00000000003ad82c	mov	w8, #0x0
00000000003ad830	b	0x3ad808
```

### `ccVal::GetIsovalentType(int, int*, int*) const`

- **符号原名**：`__ZNK5ccVal16GetIsovalentTypeEiPiS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：72 行

```asm
00000000003ada70	stp	x26, x25, [sp, #-0x50]!
00000000003ada74	stp	x24, x23, [sp, #0x10]
00000000003ada78	stp	x22, x21, [sp, #0x20]
00000000003ada7c	stp	x20, x19, [sp, #0x30]
00000000003ada80	stp	x29, x30, [sp, #0x40]
00000000003ada84	add	x29, sp, #0x40
00000000003ada88	mov	x21, x3
00000000003ada8c	mov	x19, x2
00000000003ada90	mov	x23, x1
00000000003ada94	mov	x24, x0
00000000003ada98	ldr	x0, [x0, #0x18]
00000000003ada9c	ldr	x8, [x0]
00000000003adaa0	ldr	x8, [x8, #0x198]
00000000003adaa4	blr	x8
00000000003adaa8	mov	x22, x0
00000000003adaac	ldr	w20, [x0, #0x14]
00000000003adab0	ldr	x8, [x24, #0x30]
00000000003adab4	ldr	w25, [x8, w23, sxtw #2]
00000000003adab8	mov	x0, x24
00000000003adabc	mov	x1, x23
00000000003adac0	bl	__ZNK5ccVal18NumDativeBondsFromEi
00000000003adac4	mov	x26, x0
00000000003adac8	mov	x0, x24
00000000003adacc	mov	x1, x23
00000000003adad0	bl	__ZNK5ccVal16NumDativeBondsToEi
00000000003adad4	ldr	w8, [x22, #0x30]
00000000003adad8	cmp	w8, #0xffe
00000000003adadc	csel	w8, w8, wzr, lt
00000000003adae0	sub	w9, w26, w0
00000000003adae4	add	w23, w8, w9
00000000003adae8	mov	x0, x20
00000000003adaec	mov	x1, x23
00000000003adaf0	mov	x2, x25
00000000003adaf4	bl	__Z19AtomIsIsoCompatibleiii
00000000003adaf8	cbz	w0, 0x3adb58
00000000003adafc	sub	w20, w20, w23
00000000003adb00	cbz	x21, 0x3adb08
00000000003adb04	str	w20, [x21]
00000000003adb08	ldr	w8, [x22, #0x34]
00000000003adb0c	sub	w8, w8, #0x1
00000000003adb10	cmp	w8, #0x2
00000000003adb14	b.hi	0x3adb40
00000000003adb18	adrp	x9, 1462 ; 0x963000
00000000003adb1c	add	x9, x9, #0x9c4
00000000003adb20	ldr	w21, [x9, w8, sxtw #2]
00000000003adb24	mov	x0, x20
00000000003adb28	bl	__ZN2cs15csPeriodicTable13IsAlkaliMetalEi
00000000003adb2c	tbnz	w0, #0x0, 0x3adb3c
00000000003adb30	mov	x0, x20
00000000003adb34	bl	__ZN2cs15csPeriodicTable20IsAlkalineEarthMetalEi
00000000003adb38	cbz	w0, 0x3adb84
00000000003adb3c	sub	w20, w20, w21
00000000003adb40	cbz	x19, 0x3adb68
00000000003adb44	cmp	w20, #0x1
00000000003adb48	b.lt	0x3adb60
00000000003adb4c	mov	x0, x20
00000000003adb50	bl	__ZN2cs15csPeriodicTable14DefaultValenceEi
00000000003adb54	b	0x3adb64
00000000003adb58	mov	w20, #-0x1
00000000003adb5c	b	0x3adb68
00000000003adb60	mov	w0, #0x0
00000000003adb64	str	w0, [x19]
00000000003adb68	mov	x0, x20
00000000003adb6c	ldp	x29, x30, [sp, #0x40]
00000000003adb70	ldp	x20, x19, [sp, #0x30]
00000000003adb74	ldp	x22, x21, [sp, #0x20]
00000000003adb78	ldp	x24, x23, [sp, #0x10]
00000000003adb7c	ldp	x26, x25, [sp], #0x50
00000000003adb80	ret
00000000003adb84	add	w20, w21, w20
00000000003adb88	cbnz	x19, 0x3adb44
00000000003adb8c	b	0x3adb68
```

### `ccVal::AtomIsHeteroWithAdjacentDelocalizedBond(int) const`

- **符号原名**：`__ZNK5ccVal39AtomIsHeteroWithAdjacentDelocalizedBondEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：53 行

```asm
00000000003adfa4	stp	x24, x23, [sp, #-0x40]!
00000000003adfa8	stp	x22, x21, [sp, #0x10]
00000000003adfac	stp	x20, x19, [sp, #0x20]
00000000003adfb0	stp	x29, x30, [sp, #0x30]
00000000003adfb4	add	x29, sp, #0x30
00000000003adfb8	mov	x20, x1
00000000003adfbc	mov	x19, x0
00000000003adfc0	ldr	x0, [x0, #0x18]
00000000003adfc4	ldr	x8, [x0]
00000000003adfc8	ldr	x8, [x8, #0x198]
00000000003adfcc	blr	x8
00000000003adfd0	ldr	w8, [x0, #0x14]
00000000003adfd4	cmp	w8, #0x10
00000000003adfd8	mov	w9, #0x1
00000000003adfdc	lsl	w8, w9, w8
00000000003adfe0	mov	w9, #0x140
00000000003adfe4	movk	w9, #0x1, lsl #16
00000000003adfe8	and	w8, w8, w9
00000000003adfec	ccmp	w8, #0x0, #0x4, ls
00000000003adff0	b.eq	0x3ae010
00000000003adff4	mov	w20, #0x0
00000000003adff8	mov	x0, x20
00000000003adffc	ldp	x29, x30, [sp, #0x30]
00000000003ae000	ldp	x20, x19, [sp, #0x20]
00000000003ae004	ldp	x22, x21, [sp, #0x10]
00000000003ae008	ldp	x24, x23, [sp], #0x40
00000000003ae00c	ret
00000000003ae010	ldr	x8, [x19, #0x28]
00000000003ae014	sxtw	x21, w20
00000000003ae018	ldr	x8, [x8, #0x38]
00000000003ae01c	mov	w22, #0x38
00000000003ae020	smull	x9, w20, w22
00000000003ae024	ldr	w8, [x8, x9]
00000000003ae028	cmp	w8, #0x0
00000000003ae02c	cset	w20, gt
00000000003ae030	cmp	w8, #0x1
00000000003ae034	b.lt	0x3adff8
00000000003ae038	sub	x23, x8, #0x1
00000000003ae03c	ldr	x9, [x19, #0x28]
00000000003ae040	ldr	x9, [x9, #0x38]
00000000003ae044	smaddl	x9, w21, w22, x9
00000000003ae048	ldr	x9, [x9, #0x30]
00000000003ae04c	add	x8, x9, x8, lsl #2
00000000003ae050	ldur	w1, [x8, #-0x4]
00000000003ae054	ldr	x0, [x19, #0x18]
00000000003ae058	ldr	x8, [x0]
00000000003ae05c	ldr	x8, [x8, #0x1a8]
00000000003ae060	blr	x8
00000000003ae064	ldr	w9, [x0, #0x1c]
00000000003ae068	mov	x8, x23
00000000003ae06c	cmp	w9, #0x6
00000000003ae070	b.ne	0x3ae028
00000000003ae074	b	0x3adff8
```

### `ccVal::IndeterminateImplicitHydrogensOnAtom(int) const`

- **符号原名**：`__ZNK5ccVal36IndeterminateImplicitHydrogensOnAtomEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
00000000003ad070	stp	x20, x19, [sp, #-0x20]!
00000000003ad074	stp	x29, x30, [sp, #0x10]
00000000003ad078	add	x29, sp, #0x10
00000000003ad07c	ldr	x0, [x0, #0x18]
00000000003ad080	ldr	x8, [x0]
00000000003ad084	ldr	x8, [x8, #0x198]
00000000003ad088	blr	x8
00000000003ad08c	mov	x19, x0
00000000003ad090	ldr	x8, [x0]
00000000003ad094	ldr	x8, [x8, #0x28]
00000000003ad098	blr	x8
00000000003ad09c	cbz	w0, 0x3ad0d0
00000000003ad0a0	ldr	w8, [x19, #0xc8]
00000000003ad0a4	cmn	w8, #0x1
00000000003ad0a8	b.ne	0x3ad0dc
00000000003ad0ac	ldr	w8, [x19, #0x128]
00000000003ad0b0	cmn	w8, #0x1e7
00000000003ad0b4	b.ne	0x3ad0dc
00000000003ad0b8	ldr	w8, [x19, #0x130]
00000000003ad0bc	cmn	w8, #0x1e7
00000000003ad0c0	b.ne	0x3ad0dc
00000000003ad0c4	ldr	w8, [x19, #0x6c]
00000000003ad0c8	cmn	w8, #0x1e7
00000000003ad0cc	b.ne	0x3ad0dc
00000000003ad0d0	mov	x0, x19
00000000003ad0d4	bl	__ZNK6ccAtom28IsIndeterminateHFromAtomTypeEv
00000000003ad0d8	tbz	w0, #0x0, 0x3ad0e4
00000000003ad0dc	mov	w0, #0x1
00000000003ad0e0	b	0x3ad0f0
00000000003ad0e4	ldr	w8, [x19, #0x30]
00000000003ad0e8	cmp	w8, #0xffd
00000000003ad0ec	cset	w0, gt
00000000003ad0f0	ldp	x29, x30, [sp, #0x10]
00000000003ad0f4	ldp	x20, x19, [sp], #0x20
00000000003ad0f8	ret
```

### `ccVal::~ccVal()`

- **符号原名**：`__ZN5ccValD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
00000000003ad838	stp	x20, x19, [sp, #-0x20]!
00000000003ad83c	stp	x29, x30, [sp, #0x10]
00000000003ad840	add	x29, sp, #0x10
00000000003ad844	mov	x19, x0
00000000003ad848	adrp	x8, 1562 ; 0x9c7000
00000000003ad84c	add	x8, x8, #0xba8
00000000003ad850	str	x8, [x0], #0x78
00000000003ad854	bl	__Z13DeleteAndNullI18ccValHydrogensInfoEvRPT_
00000000003ad858	add	x0, x19, #0x80
00000000003ad85c	bl	__Z13DeleteAndNullI15ccValDativeInfoEvRPT_
00000000003ad860	add	x0, x19, #0x88
00000000003ad864	bl	__Z13DeleteAndNullI13ccValRareInfoEvRPT_
00000000003ad868	ldr	x0, [x19, #0x60]
00000000003ad86c	cbz	x0, 0x3ad878
00000000003ad870	str	x0, [x19, #0x68]
00000000003ad874	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003ad878	ldr	x0, [x19, #0x48]
00000000003ad87c	cbz	x0, 0x3ad888
00000000003ad880	str	x0, [x19, #0x50]
00000000003ad884	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003ad888	ldr	x0, [x19, #0x30]
00000000003ad88c	cbz	x0, 0x3ad898
00000000003ad890	str	x0, [x19, #0x38]
00000000003ad894	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003ad898	mov	x0, x19
00000000003ad89c	ldp	x29, x30, [sp, #0x10]
00000000003ad8a0	ldp	x20, x19, [sp], #0x20
00000000003ad8a4	b	__ZN8ccObjectD2Ev
```

### `ccVal::SetValenceOverrideForImplicitHydrogenCount(ccMolecule*, int, int) const`

- **符号原名**：`__ZNK5ccVal42SetValenceOverrideForImplicitHydrogenCountEP10ccMoleculeii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
00000000003aeaa4	stp	x22, x21, [sp, #-0x30]!
00000000003aeaa8	stp	x20, x19, [sp, #0x10]
00000000003aeaac	stp	x29, x30, [sp, #0x20]
00000000003aeab0	add	x29, sp, #0x20
00000000003aeab4	ldr	x8, [x0, #0x60]
00000000003aeab8	ldrb	w8, [x8, w2, sxtw]
00000000003aeabc	lsr	w19, w8, #4
00000000003aeac0	cmp	w3, #0x0
00000000003aeac4	csel	w20, w3, wzr, gt
00000000003aeac8	cmp	w20, w8, lsr #4
00000000003aeacc	b.eq	0x3aeafc
00000000003aead0	sxtw	x8, w2
00000000003aead4	ldr	x9, [x0, #0x30]
00000000003aead8	ldr	w21, [x9, x8, lsl #2]
00000000003aeadc	ldr	x8, [x1]
00000000003aeae0	ldr	x8, [x8, #0x190]
00000000003aeae4	mov	x0, x1
00000000003aeae8	mov	x1, x2
00000000003aeaec	blr	x8
00000000003aeaf0	add	w8, w20, w21
00000000003aeaf4	add	w8, w8, #0x1
00000000003aeaf8	str	w8, [x0, #0x3c]
00000000003aeafc	cmp	w20, w19
00000000003aeb00	cset	w0, ne
00000000003aeb04	ldp	x29, x30, [sp, #0x20]
00000000003aeb08	ldp	x20, x19, [sp, #0x10]
00000000003aeb0c	ldp	x22, x21, [sp], #0x30
00000000003aeb10	ret
```

### `ccVal::IndeterminateImplicitHydrogensOnBond(int) const`

- **符号原名**：`__ZNK5ccVal36IndeterminateImplicitHydrogensOnBondEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
00000000003ad0fc	stp	x20, x19, [sp, #-0x20]!
00000000003ad100	stp	x29, x30, [sp, #0x10]
00000000003ad104	add	x29, sp, #0x10
00000000003ad108	ldr	x0, [x0, #0x18]
00000000003ad10c	ldr	x8, [x0]
00000000003ad110	ldr	x8, [x8, #0x1a8]
00000000003ad114	blr	x8
00000000003ad118	ldr	w8, [x0, #0x1c]
00000000003ad11c	cmp	w8, #0x0
00000000003ad120	ccmp	w8, #0x7, #0x4, ne
00000000003ad124	b.ne	0x3ad130
00000000003ad128	mov	w0, #0x1
00000000003ad12c	b	0x3ad154
00000000003ad130	mov	x19, x0
00000000003ad134	ldr	x8, [x0]
00000000003ad138	ldr	x8, [x8, #0x28]
00000000003ad13c	blr	x8
00000000003ad140	cbz	w0, 0x3ad150
00000000003ad144	ldr	w8, [x19, #0x80]
00000000003ad148	cmn	w8, #0x1
00000000003ad14c	b.ne	0x3ad128
00000000003ad150	mov	w0, #0x0
00000000003ad154	ldp	x29, x30, [sp, #0x10]
00000000003ad158	ldp	x20, x19, [sp], #0x20
00000000003ad15c	ret
```

### `ccVal::ComputeAtomsExpectedValence(int)`

- **符号原名**：`__ZN5ccVal27ComputeAtomsExpectedValenceEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
00000000003ad6a8	stp	x22, x21, [sp, #-0x30]!
00000000003ad6ac	stp	x20, x19, [sp, #0x10]
00000000003ad6b0	stp	x29, x30, [sp, #0x20]
00000000003ad6b4	add	x29, sp, #0x20
00000000003ad6b8	mov	x19, x1
00000000003ad6bc	mov	x20, x0
00000000003ad6c0	bl	__ZN5ccVal27AnalyzeAtomsExpectedValenceEi
00000000003ad6c4	mov	x21, x0
00000000003ad6c8	ldr	x0, [x20, #0x18]
00000000003ad6cc	ldr	x8, [x0]
00000000003ad6d0	ldr	x8, [x8, #0x198]
00000000003ad6d4	mov	x1, x19
00000000003ad6d8	blr	x8
00000000003ad6dc	ldr	w8, [x0, #0x3c]
00000000003ad6e0	sub	w9, w8, #0x1
00000000003ad6e4	cmp	w8, #0x0
00000000003ad6e8	csel	w8, w21, w9, eq
00000000003ad6ec	and	w8, w8, #0xff
00000000003ad6f0	bfi	w8, w21, #8, #8
00000000003ad6f4	ldr	x9, [x20, #0x48]
00000000003ad6f8	str	w8, [x9, w19, sxtw #2]
00000000003ad6fc	ldp	x29, x30, [sp, #0x20]
00000000003ad700	ldp	x20, x19, [sp, #0x10]
00000000003ad704	ldp	x22, x21, [sp], #0x30
00000000003ad708	ret
```

### `ccVal::NumDativeBondsFrom(int) const`

- **符号原名**：`__ZNK5ccVal18NumDativeBondsFromEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
00000000003ac0b8	stp	x20, x19, [sp, #-0x20]!
00000000003ac0bc	stp	x29, x30, [sp, #0x10]
00000000003ac0c0	add	x29, sp, #0x10
00000000003ac0c4	mov	x19, x1
00000000003ac0c8	mov	x20, x0
00000000003ac0cc	bl	__ZNK5ccVal24IdentifyTacitDativeBondsEv
00000000003ac0d0	ldr	x8, [x20, #0x80]
00000000003ac0d4	cbz	x8, 0x3ac0fc
00000000003ac0d8	mov	w0, #0x0
00000000003ac0dc	tbnz	w19, #0x1f, 0x3ac100
00000000003ac0e0	ldp	x8, x10, [x8, #0x70]
00000000003ac0e4	sxtw	x9, w19
00000000003ac0e8	sub	x10, x10, x8
00000000003ac0ec	cmp	x10, x9
00000000003ac0f0	b.lo	0x3ac100
00000000003ac0f4	ldrb	w0, [x8, x9]
00000000003ac0f8	b	0x3ac100
00000000003ac0fc	mov	w0, #0x0
00000000003ac100	ldp	x29, x30, [sp, #0x10]
00000000003ac104	ldp	x20, x19, [sp], #0x20
00000000003ac108	ret
```

### `ccVal::NumDativeBondsTo(int) const`

- **符号原名**：`__ZNK5ccVal16NumDativeBondsToEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
00000000003acaf4	stp	x20, x19, [sp, #-0x20]!
00000000003acaf8	stp	x29, x30, [sp, #0x10]
00000000003acafc	add	x29, sp, #0x10
00000000003acb00	mov	x19, x1
00000000003acb04	mov	x20, x0
00000000003acb08	bl	__ZNK5ccVal24IdentifyTacitDativeBondsEv
00000000003acb0c	ldr	x8, [x20, #0x80]
00000000003acb10	cbz	x8, 0x3acb38
00000000003acb14	mov	w0, #0x0
00000000003acb18	tbnz	w19, #0x1f, 0x3acb3c
00000000003acb1c	ldp	x8, x10, [x8, #0x58]
00000000003acb20	sxtw	x9, w19
00000000003acb24	sub	x10, x10, x8
00000000003acb28	cmp	x10, x9
00000000003acb2c	b.lo	0x3acb3c
00000000003acb30	ldrb	w0, [x8, x9]
00000000003acb34	b	0x3acb3c
00000000003acb38	mov	w0, #0x0
00000000003acb3c	ldp	x29, x30, [sp, #0x10]
00000000003acb40	ldp	x20, x19, [sp], #0x20
00000000003acb44	ret
```

### `ccVal::OnChangeParent(ccMolecule const*)`

- **符号原名**：`__ZN5ccVal14OnChangeParentEPK10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
00000000003ad9d0	stp	x20, x19, [sp, #-0x20]!
00000000003ad9d4	stp	x29, x30, [sp, #0x10]
00000000003ad9d8	add	x29, sp, #0x10
00000000003ad9dc	mov	x19, x0
00000000003ad9e0	str	x1, [x0, #0x18]
00000000003ad9e4	add	x0, x0, #0x78
00000000003ad9e8	bl	__Z13DeleteAndNullI18ccValHydrogensInfoEvRPT_
00000000003ad9ec	add	x0, x19, #0x80
00000000003ad9f0	bl	__Z13DeleteAndNullI15ccValDativeInfoEvRPT_
00000000003ad9f4	add	x0, x19, #0x88
00000000003ad9f8	bl	__Z13DeleteAndNullI13ccValRareInfoEvRPT_
00000000003ad9fc	strb	wzr, [x19, #0x90]
00000000003ada00	ldp	x29, x30, [sp, #0x10]
00000000003ada04	ldp	x20, x19, [sp], #0x20
00000000003ada08	ret
```

### `ccVal::NumActualDativeBondsFrom(int) const`

- **符号原名**：`__ZNK5ccVal24NumActualDativeBondsFromEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
00000000003acb48	ldr	x8, [x0, #0x80]
00000000003acb4c	cbz	x8, 0x3acb74
00000000003acb50	mov	w0, #0x0
00000000003acb54	tbnz	w1, #0x1f, 0x3acb70
00000000003acb58	ldp	x8, x10, [x8, #0xa0]
00000000003acb5c	sxtw	x9, w1
00000000003acb60	sub	x10, x10, x8
00000000003acb64	cmp	x10, x9
00000000003acb68	b.lo	0x3acb70
00000000003acb6c	ldrb	w0, [x8, x9]
00000000003acb70	ret
00000000003acb74	mov	w0, #0x0
00000000003acb78	ret
```

### `ccVal::NumActualDativeBondsTo(int) const`

- **符号原名**：`__ZNK5ccVal22NumActualDativeBondsToEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
00000000003acb7c	ldr	x8, [x0, #0x80]
00000000003acb80	cbz	x8, 0x3acba8
00000000003acb84	mov	w0, #0x0
00000000003acb88	tbnz	w1, #0x1f, 0x3acba4
00000000003acb8c	ldp	x8, x10, [x8, #0x88]
00000000003acb90	sxtw	x9, w1
00000000003acb94	sub	x10, x10, x8
00000000003acb98	cmp	x10, x9
00000000003acb9c	b.lo	0x3acba4
00000000003acba0	ldrb	w0, [x8, x9]
00000000003acba4	ret
00000000003acba8	mov	w0, #0x0
00000000003acbac	ret
```

### `ccVal::BondsThatShouldBeDative() const`

- **符号原名**：`__ZNK5ccVal23BondsThatShouldBeDativeEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
00000000003acbb0	stp	x20, x19, [sp, #-0x20]!
00000000003acbb4	stp	x29, x30, [sp, #0x10]
00000000003acbb8	add	x29, sp, #0x10
00000000003acbbc	mov	x19, x0
00000000003acbc0	bl	__ZNK5ccVal24IdentifyTacitDativeBondsEv
00000000003acbc4	ldr	x8, [x19, #0x80]
00000000003acbc8	adrp	x9, 1609 ; 0x9f5000
00000000003acbcc	add	x9, x9, #0xca0
00000000003acbd0	cmp	x8, #0x0
00000000003acbd4	csel	x0, x9, x8, eq
00000000003acbd8	ldp	x29, x30, [sp, #0x10]
00000000003acbdc	ldp	x20, x19, [sp], #0x20
00000000003acbe0	ret
```

### `ccVal::DativeBondStyle() const`

- **符号原名**：`__ZNK5ccVal15DativeBondStyleEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
00000000003acbf8	stp	x20, x19, [sp, #-0x20]!
00000000003acbfc	stp	x29, x30, [sp, #0x10]
00000000003acc00	add	x29, sp, #0x10
00000000003acc04	mov	x19, x0
00000000003acc08	bl	__ZNK5ccVal24IdentifyTacitDativeBondsEv
00000000003acc0c	ldr	x8, [x19, #0x80]
00000000003acc10	cbz	x8, 0x3acc1c
00000000003acc14	ldr	w0, [x8, #0xb8]
00000000003acc18	b	0x3acc20
00000000003acc1c	mov	w0, #0x0
00000000003acc20	ldp	x29, x30, [sp, #0x10]
00000000003acc24	ldp	x20, x19, [sp], #0x20
00000000003acc28	ret
```

### `ccVal::AtomHasIndeterminateValence(int) const`

- **符号原名**：`__ZNK5ccVal27AtomHasIndeterminateValenceEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
00000000003aea74	ldr	x8, [x0, #0x18]
00000000003aea78	ldrb	w8, [x8, #0x30]
00000000003aea7c	tbnz	w8, #0x2, 0x3aea9c
00000000003aea80	ldr	x8, [x0, #0x88]
00000000003aea84	add	x9, x8, #0x58
00000000003aea88	adrp	x10, 1607 ; 0x9f5000
00000000003aea8c	add	x10, x10, #0xca0
00000000003aea90	cmp	x8, #0x0
00000000003aea94	csel	x0, x10, x9, eq
00000000003aea98	b	__ZNK5ccSet5IsMemEi
00000000003aea9c	mov	w0, #0x1
00000000003aeaa0	ret
```

### `ccVal::CoordinationNumber(int) const`

- **符号原名**：`__ZNK5ccVal18CoordinationNumberEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
00000000003aeb14	ldr	x8, [x0, #0x28]
00000000003aeb18	ldr	x8, [x8, #0x38]
00000000003aeb1c	mov	w9, #0x38
00000000003aeb20	smull	x9, w1, w9
00000000003aeb24	ldr	w8, [x8, x9]
00000000003aeb28	ldr	x9, [x0, #0x60]
00000000003aeb2c	ldrb	w9, [x9, w1, sxtw]
00000000003aeb30	add	w0, w8, w9, lsr #4
00000000003aeb34	ret
```

### `ccVal::HydrogenBonds() const`

- **符号原名**：`__ZNK5ccVal13HydrogenBondsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
00000000003abf68	ldr	x8, [x0, #0x78]
00000000003abf6c	add	x9, x8, #0x58
00000000003abf70	adrp	x10, 1610 ; 0x9f5000
00000000003abf74	add	x10, x10, #0xca0
00000000003abf78	cmp	x8, #0x0
00000000003abf7c	csel	x0, x10, x9, eq
00000000003abf80	ret
```

### `ccVal::FeaturelessHydrogenAtoms() const`

- **符号原名**：`__ZNK5ccVal24FeaturelessHydrogenAtomsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
00000000003abf84	ldr	x8, [x0, #0x78]
00000000003abf88	add	x9, x8, #0xb0
00000000003abf8c	adrp	x10, 1610 ; 0x9f5000
00000000003abf90	add	x10, x10, #0xca0
00000000003abf94	cmp	x8, #0x0
00000000003abf98	csel	x0, x10, x9, eq
00000000003abf9c	ret
```

### `ccVal::GetIndeterminateAtoms() const`

- **符号原名**：`__ZNK5ccVal21GetIndeterminateAtomsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
00000000003acc44	ldr	x8, [x0, #0x88]
00000000003acc48	add	x9, x8, #0x58
00000000003acc4c	adrp	x10, 1609 ; 0x9f5000
00000000003acc50	add	x10, x10, #0xca0
00000000003acc54	cmp	x8, #0x0
00000000003acc58	csel	x0, x10, x9, eq
00000000003acc5c	ret
```

### `ccVal::GetIndeterminateBonds() const`

- **符号原名**：`__ZNK5ccVal21GetIndeterminateBondsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
00000000003acc60	ldr	x8, [x0, #0x88]
00000000003acc64	add	x9, x8, #0xb0
00000000003acc68	adrp	x10, 1609 ; 0x9f5000
00000000003acc6c	add	x10, x10, #0xca0
00000000003acc70	cmp	x8, #0x0
00000000003acc74	csel	x0, x10, x9, eq
00000000003acc78	ret
```

### `ccVal::AtomsNotNeedingValenceOverride() const`

- **符号原名**：`__ZNK5ccVal30AtomsNotNeedingValenceOverrideEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
00000000003acc7c	ldr	x8, [x0, #0x88]
00000000003acc80	add	x9, x8, #0x108
00000000003acc84	adrp	x10, 1609 ; 0x9f5000
00000000003acc88	add	x10, x10, #0xca0
00000000003acc8c	cmp	x8, #0x0
00000000003acc90	csel	x0, x10, x9, eq
00000000003acc94	ret
```

### `ccVal::HydrogenAtoms() const`

- **符号原名**：`__ZNK5ccVal13HydrogenAtomsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：6 行

```asm
00000000003abf50	ldr	x8, [x0, #0x78]
00000000003abf54	adrp	x9, 1610 ; 0x9f5000
00000000003abf58	add	x9, x9, #0xca0
00000000003abf5c	cmp	x8, #0x0
00000000003abf60	csel	x0, x9, x8, eq
00000000003abf64	ret
```

### `ccVal::AtomsWithNonStandardValence() const`

- **符号原名**：`__ZNK5ccVal27AtomsWithNonStandardValenceEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：6 行

```asm
00000000003acc2c	ldr	x8, [x0, #0x88]
00000000003acc30	adrp	x9, 1609 ; 0x9f5000
00000000003acc34	add	x9, x9, #0xca0
00000000003acc38	cmp	x8, #0x0
00000000003acc3c	csel	x0, x9, x8, eq
00000000003acc40	ret
```

### `ccVal::GetDativeConversions() const`

- **符号原名**：`__ZNK5ccVal20GetDativeConversionsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000003acbe4	ldr	x8, [x0, #0x80]
00000000003acbe8	add	x9, x8, #0xc0
00000000003acbec	cmp	x8, #0x0
00000000003acbf0	csel	x0, xzr, x9, eq
00000000003acbf4	ret
```

### `ccVal::~ccVal()`

- **符号原名**：`__ZN5ccValD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000003ad9bc	stp	x29, x30, [sp, #-0x10]!
00000000003ad9c0	mov	x29, sp
00000000003ad9c4	bl	__ZN5ccValD2Ev
00000000003ad9c8	ldp	x29, x30, [sp], #0x10
00000000003ad9cc	b	0x889280 ; symbol stub for: __ZdlPv
```

