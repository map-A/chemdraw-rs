# 类反汇编规范：`CcMoleculeGenerator`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：17

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CcMoleculeGenerator::GetCcAtomNoFromMap(int, std::__1::vector<int, std::__1::allocator<int>>&) const` | 101 | Complex |
| `CcMoleculeGenerator::GetCcAtomNo(int) const` | 103 | Complex |
| `CcMoleculeGenerator::GetCcBondNo(int) const` | 103 | Complex |
| `CcMoleculeGenerator::operator()(MDLConnTabSGroup const&)` | 38 | Complex |
| `CcMoleculeGenerator::operator()(MDLConnTabAtom const&)` | 775 | Complex |
| `CcMoleculeGenerator::operator()(MDLConnTabBond const&)` | 182 | Complex |
| `CcMoleculeGenerator::Convert3DFeatures(std::__1::vector<MDLConnTab3DFeature, std::__1::allocator<MDLConnTab3DFeature>> const&)` | 684 | Complex |
| `CcMoleculeGenerator::NoteIgnoredParentAtoms(std::__1::vector<MDLConnTabSGroup, std::__1::allocator<MDLConnTabSGroup>> const&)` | 51 | Complex |
| `CcMoleculeGenerator::ConvertSGroups(std::__1::vector<MDLConnTabSGroup, std::__1::allocator<MDLConnTabSGroup>> const&)` | 802 | Complex |
| `CcMoleculeGenerator::ConvertRingMemAsDrawn()` | 41 | Complex |
| `CcMoleculeGenerator::ValidateValences()` | 50 | Complex |
| `CcMoleculeGenerator::ValidateHydrogenCounts()` | 59 | Complex |
| `CcMoleculeGenerator::InterpretEnhancedStereochemistry()` | 226 | Complex |
| `CcMoleculeGenerator::SetDefaultEnhancedStereochemistry(bool)` | 88 | Complex |
| `CcMoleculeGenerator::ProcessGroupAbbreviations()` | 86 | Complex |
| `CcMoleculeGenerator::~CcMoleculeGenerator()` | 21 | Medium |
| `CcMoleculeGenerator::CcMoleculeGenerator(MDLConnTab const&, int, ccMolecule*)` | 65 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CcMoleculeGenerator::ConvertSGroups(std::__1::vector<MDLConnTabSGroup, std::__1::allocator<MDLConnTabSGroup>> const&)`

- **符号原名**：`__ZN19CcMoleculeGenerator14ConvertSGroupsERKNSt3__16vectorI16MDLConnTabSGroupNS0_9allocatorIS2_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：802 行

```asm
00000000006eebfc	sub	sp, sp, #0x1e0
00000000006eec00	stp	x28, x27, [sp, #0x180]
00000000006eec04	stp	x26, x25, [sp, #0x190]
00000000006eec08	stp	x24, x23, [sp, #0x1a0]
00000000006eec0c	stp	x22, x21, [sp, #0x1b0]
00000000006eec10	stp	x20, x19, [sp, #0x1c0]
00000000006eec14	stp	x29, x30, [sp, #0x1d0]
00000000006eec18	add	x29, sp, #0x1d0
00000000006eec1c	ldp	x8, x9, [x1]
00000000006eec20	cmp	x8, x9
00000000006eec24	b.eq	0x6ef6c0
00000000006eec28	mov	x20, x1
00000000006eec2c	mov	x19, x0
00000000006eec30	ldr	x0, [x0]
00000000006eec34	ldr	x8, [x0]
00000000006eec38	ldr	x8, [x8, #0x130]
00000000006eec3c	blr	x8
00000000006eec40	mov	x1, x0
00000000006eec44	sub	x0, x29, #0xb0
00000000006eec48	bl	__ZN5ccSetC1Ei
00000000006eec4c	ldr	x0, [x19]
00000000006eec50	ldr	x8, [x0]
00000000006eec54	ldr	x8, [x8, #0x130]
00000000006eec58	blr	x8
00000000006eec5c	mov	x1, x0
00000000006eec60	add	x0, sp, #0xc8
00000000006eec64	bl	__ZN5ccSetC1Ei
00000000006eec68	ldp	x28, x8, [x20]
00000000006eec6c	cmp	x28, x8
00000000006eec70	b.eq	0x6ef430
00000000006eec74	mov	x22, #0x1fffffffffffffff
00000000006eec78	adrp	x24, 636 ; 0x96a000
00000000006eec7c	add	x24, x24, #0x48c
00000000006eec80	ldp	x8, x9, [x28, #0x20]
00000000006eec84	cmp	x8, x9
00000000006eec88	b.eq	0x6ef3f4
00000000006eec8c	ldr	w10, [x28, #0x8]
00000000006eec90	cmp	w10, #0xc
00000000006eec94	b.eq	0x6ef3f4
00000000006eec98	cmp	w10, #0x1
00000000006eec9c	b.eq	0x6eed10
00000000006eeca0	cbnz	w10, 0x6eedf0
00000000006eeca4	ldrb	w10, [x28, #0x18]
00000000006eeca8	cbnz	w10, 0x6ef3f4
00000000006eecac	sub	x9, x9, x8
00000000006eecb0	cmp	x9, #0x4
00000000006eecb4	b.ne	0x6eee30
00000000006eecb8	ldr	w1, [x8]
00000000006eecbc	mov	x0, x19
00000000006eecc0	bl	__ZNK19CcMoleculeGenerator11GetCcAtomNoEi
00000000006eecc4	mov	x27, x0
00000000006eecc8	cmn	w0, #0x1
00000000006eeccc	b.eq	0x6ef3f4
00000000006eecd0	ldr	x0, [x19]
00000000006eecd4	ldr	x8, [x0]
00000000006eecd8	ldr	x8, [x8, #0x190]
00000000006eecdc	mov	x1, x27
00000000006eece0	blr	x8
00000000006eece4	mov	x26, x0
00000000006eece8	ldr	w8, [x0, #0x14]
00000000006eecec	cmp	w8, #0xe5
00000000006eecf0	b.ne	0x6ef16c
00000000006eecf4	ldr	x8, [x26, #0x50]
00000000006eecf8	cbz	x8, 0x6ef16c
00000000006eecfc	ldrsb	w9, [x8, #0x17]
00000000006eed00	tbnz	w9, #0x1f, 0x6ef0b4
00000000006eed04	and	x8, x9, #0xff
00000000006eed08	cbnz	x8, 0x6ef0bc
00000000006eed0c	b	0x6ef16c
00000000006eed10	ldrb	w8, [x19, #0x41]
00000000006eed14	tbnz	w8, #0x1, 0x6ef3f4
00000000006eed18	mov	w0, #0x100
00000000006eed1c	bl	0x889298 ; symbol stub for: __Znwm
00000000006eed20	mov	x26, x0
00000000006eed24	mov	w1, #0x10
00000000006eed28	bl	__ZN18ccMoleculePropertyC2ENS_12PropertyTypeE
00000000006eed2c	ldp	x23, x8, [x28, #0x20]
00000000006eed30	cmp	x23, x8
00000000006eed34	b.eq	0x6eed68
00000000006eed38	add	x27, x26, #0x10
00000000006eed3c	ldr	w1, [x23]
00000000006eed40	mov	x0, x19
00000000006eed44	bl	__ZNK19CcMoleculeGenerator11GetCcAtomNoEi
00000000006eed48	mov	x1, x0
00000000006eed4c	mov	x0, x27
00000000006eed50	mov	w2, #0x1
00000000006eed54	bl	__ZN5ccSet6SetMemEib
00000000006eed58	add	x23, x23, #0x4
00000000006eed5c	ldr	x8, [x28, #0x28]
00000000006eed60	cmp	x23, x8
00000000006eed64	b.ne	0x6eed3c
00000000006eed68	ldr	w8, [x26, #0x60]
00000000006eed6c	cmn	w8, #0x1
00000000006eed70	b.eq	0x6ef2c8
00000000006eed74	ldr	x0, [x19]
00000000006eed78	mov	w1, #0x20
00000000006eed7c	mov	w2, #0x10
00000000006eed80	mov	w3, #0x0
00000000006eed84	mov	x4, #0x0
00000000006eed88	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000006eed8c	add	x1, x26, #0x10
00000000006eed90	add	x8, sp, #0x70
00000000006eed94	bl	__ZNK5ccAdj12JoiningBondsERK5ccSet
00000000006eed98	add	x0, x26, #0x68
00000000006eed9c	add	x1, sp, #0x70
00000000006eeda0	bl	__ZN5ccSetaSERKS_
00000000006eeda4	add	x0, sp, #0x70
00000000006eeda8	bl	__ZN5ccSetD1Ev
00000000006eedac	mov	x8, x28
00000000006eedb0	ldr	x9, [x8, #0x68]!
00000000006eedb4	ldrsb	w10, [x8, #0x17]
00000000006eedb8	cmp	w10, #0x0
00000000006eedbc	csel	x0, x9, x8, lt
00000000006eedc0	bl	__ZN2cs10csStrToIntEPKc
00000000006eedc4	scvtf	d0, w0
00000000006eedc8	str	d0, [x26, #0xd8]
00000000006eedcc	ldr	x23, [x19]
00000000006eedd0	ldr	x9, [x23, #0x98]
00000000006eedd4	mov	x0, x23
00000000006eedd8	ldr	x8, [x0, #0xa0]!
00000000006eeddc	cmp	x9, x8
00000000006eede0	b.hs	0x6eef48
00000000006eede4	str	x26, [x9], #0x8
00000000006eede8	str	x9, [x23, #0x98]
00000000006eedec	b	0x6eefe4
00000000006eedf0	ldr	w8, [x28, #0x80]
00000000006eedf4	cbnz	w8, 0x6ef3f4
00000000006eedf8	sub	w8, w10, #0x2
00000000006eedfc	cmp	w8, #0xc
00000000006eee00	b.hi	0x6ef3f4
00000000006eee04	mov	w25, #0x0
00000000006eee08	mov	w27, #0x3
00000000006eee0c	mov	w23, #0x1
00000000006eee10	adr	x9, #16
00000000006eee14	ldrh	w10, [x24, x8, lsl #1]
00000000006eee18	add	x9, x9, x10, lsl #2
00000000006eee1c	br	x9
00000000006eee20	mov	w23, #0x0
00000000006eee24	mov	w25, #0x0
00000000006eee28	mov	w27, #0x4
00000000006eee2c	b	0x6ef220
00000000006eee30	add	x0, sp, #0x70
00000000006eee34	mov	w1, #-0x1
00000000006eee38	bl	__ZN5ccSetC1Ei
00000000006eee3c	ldr	x21, [x28, #0x20]
00000000006eee40	ldr	x8, [x28, #0x28]
00000000006eee44	cmp	x21, x8
00000000006eee48	b.eq	0x6eee70
00000000006eee4c	ldr	w1, [x21]
00000000006eee50	mov	x0, x19
00000000006eee54	bl	__ZNK19CcMoleculeGenerator11GetCcAtomNoEi
00000000006eee58	mov	x1, x0
00000000006eee5c	add	x0, sp, #0x70
00000000006eee60	mov	w2, #0x1
00000000006eee64	bl	__ZN5ccSet6SetMemEib
00000000006eee68	add	x21, x21, #0x4
00000000006eee6c	b	0x6eee40
00000000006eee70	add	x0, sp, #0x70
00000000006eee74	add	x1, sp, #0xc8
00000000006eee78	bl	__ZN5ccSetmIERKS_
00000000006eee7c	ldr	w8, [sp, #0xc0]
00000000006eee80	cmn	w8, #0x1
00000000006eee84	b.eq	0x6ef3ec
00000000006eee88	ldrb	w8, [x19, #0x40]
00000000006eee8c	tbnz	w8, #0x6, 0x6eef8c
00000000006eee90	stp	xzr, xzr, [sp, #0x58]
00000000006eee94	str	xzr, [sp, #0x68]
00000000006eee98	ldr	x0, [x19]
00000000006eee9c	add	x1, sp, #0x70
00000000006eeea0	add	x5, sp, #0x58
00000000006eeea4	mov	x2, #0x0
00000000006eeea8	mov	w3, #0x1
00000000006eeeac	mov	w4, #0x1
00000000006eeeb0	mov	x6, #0x0
00000000006eeeb4	bl	__Z21ccCollapseToSuperatomR10ccMoleculeRK5ccSetPKcbbPNSt3__16vectorIiNS6_9allocatorIiEEEESB_
00000000006eeeb8	mov	x26, x0
00000000006eeebc	mov	x8, sp
00000000006eeec0	sub	x0, x29, #0xb0
00000000006eeec4	add	x1, sp, #0x58
00000000006eeec8	mov	w2, #-0x1
00000000006eeecc	bl	__Z15ccApplyMapToSetIiE5ccSetRKS0_RKNSt3__16vectorIT_NS3_9allocatorIS5_EEEEi
00000000006eeed0	sub	x0, x29, #0xb0
00000000006eeed4	mov	x1, sp
00000000006eeed8	bl	__ZN5ccSetaSERKS_
00000000006eeedc	mov	x0, sp
00000000006eeee0	bl	__ZN5ccSetD1Ev
00000000006eeee4	ldr	x0, [x19]
00000000006eeee8	ldr	x8, [x0]
00000000006eeeec	ldr	x8, [x8, #0x130]
00000000006eeef0	blr	x8
00000000006eeef4	mov	x1, x0
00000000006eeef8	sub	x0, x29, #0xb0
00000000006eeefc	mov	w2, #0x0
00000000006eef00	mov	w3, #0x1
00000000006eef04	bl	__ZN5ccSet6ResizeEibb
00000000006eef08	cmn	w26, #0x1
00000000006eef0c	b.eq	0x6ef3dc
00000000006eef10	ldr	x0, [x19]
00000000006eef14	ldr	x8, [x0]
00000000006eef18	ldr	x8, [x8, #0x190]
00000000006eef1c	mov	x1, x26
00000000006eef20	blr	x8
00000000006eef24	cbz	x0, 0x6ef0d8
00000000006eef28	adrp	x1, 743 ; 0x9d5000
00000000006eef2c	add	x1, x1, #0x808
00000000006eef30	adrp	x2, 743 ; 0x9d5000
00000000006eef34	add	x2, x2, #0xc50
00000000006eef38	mov	x3, #0x0
00000000006eef3c	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000006eef40	mov	x27, x0
00000000006eef44	b	0x6ef0dc
00000000006eef48	add	x27, x23, #0x90
00000000006eef4c	ldr	x10, [x27]
00000000006eef50	sub	x9, x9, x10
00000000006eef54	asr	x25, x9, #3
00000000006eef58	add	x9, x25, #0x1
00000000006eef5c	lsr	x11, x9, #61
00000000006eef60	cbnz	x11, 0x6ef6ec
00000000006eef64	sub	x8, x8, x10
00000000006eef68	asr	x10, x8, #2
00000000006eef6c	cmp	x10, x9
00000000006eef70	csel	x9, x10, x9, hi
00000000006eef74	mov	x10, #0x7ffffffffffffff8
00000000006eef78	cmp	x8, x10
00000000006eef7c	csel	x1, x9, x22, lo
00000000006eef80	cbz	x1, 0x6eef9c
00000000006eef84	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP18ccMoleculePropertyEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000006eef88	b	0x6eefa0
00000000006eef8c	sub	x0, x29, #0xb0
00000000006eef90	add	x1, sp, #0x70
00000000006eef94	bl	__ZN5ccSetpLERKS_
00000000006eef98	b	0x6ef3ec
00000000006eef9c	mov	x0, #0x0
00000000006eefa0	add	x9, x0, x25, lsl #3
00000000006eefa4	mov	x10, x9
00000000006eefa8	str	x26, [x10], #0x8
00000000006eefac	ldp	x11, x8, [x23, #0x90]
00000000006eefb0	cmp	x8, x11
00000000006eefb4	b.eq	0x6eefcc
00000000006eefb8	ldr	x12, [x8, #-0x8]!
00000000006eefbc	str	x12, [x9, #-0x8]!
00000000006eefc0	cmp	x8, x11
00000000006eefc4	b.ne	0x6eefb8
00000000006eefc8	ldr	x8, [x27]
00000000006eefcc	add	x11, x0, x1, lsl #3
00000000006eefd0	stp	x9, x10, [x23, #0x90]
00000000006eefd4	str	x11, [x23, #0xa0]
00000000006eefd8	cbz	x8, 0x6eefe4
00000000006eefdc	mov	x0, x8
00000000006eefe0	bl	0x889280 ; symbol stub for: __ZdlPv
; ... (truncated 552 instructions)
```

### `CcMoleculeGenerator::operator()(MDLConnTabAtom const&)`

- **符号原名**：`__ZN19CcMoleculeGeneratorclERK14MDLConnTabAtom`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：775 行

```asm
00000000006ed18c	sub	sp, sp, #0x1f0
00000000006ed190	stp	x26, x25, [sp, #0x1a0]
00000000006ed194	stp	x24, x23, [sp, #0x1b0]
00000000006ed198	stp	x22, x21, [sp, #0x1c0]
00000000006ed19c	stp	x20, x19, [sp, #0x1d0]
00000000006ed1a0	stp	x29, x30, [sp, #0x1e0]
00000000006ed1a4	add	x29, sp, #0x1e0
00000000006ed1a8	mov	x20, x1
00000000006ed1ac	mov	x19, x0
00000000006ed1b0	mov	x8, x0
00000000006ed1b4	ldr	x11, [x8, #0xa8]!
00000000006ed1b8	cbz	x11, 0x6ed1f4
00000000006ed1bc	ldr	w9, [x20]
00000000006ed1c0	mov	x10, x8
00000000006ed1c4	ldr	w12, [x11, #0x1c]
00000000006ed1c8	add	x13, x11, #0x8
00000000006ed1cc	cmp	w12, w9
00000000006ed1d0	csel	x12, x13, x11, lt
00000000006ed1d4	csel	x10, x10, x11, lt
00000000006ed1d8	ldr	x11, [x12]
00000000006ed1dc	cbnz	x11, 0x6ed1c4
00000000006ed1e0	cmp	x10, x8
00000000006ed1e4	b.eq	0x6ed1f4
00000000006ed1e8	ldr	w8, [x10, #0x1c]
00000000006ed1ec	cmp	w9, w8
00000000006ed1f0	b.ge	0x6eda34
00000000006ed1f4	add	x21, x20, #0x20
00000000006ed1f8	ldrsb	w9, [x20, #0x37]
00000000006ed1fc	tbnz	w9, #0x1f, 0x6ed210
00000000006ed200	mov	x8, x21
00000000006ed204	cmp	w9, #0x1
00000000006ed208	b.eq	0x6ed220
00000000006ed20c	b	0x6ed234
00000000006ed210	ldr	x8, [x20, #0x28]
00000000006ed214	cmp	x8, #0x1
00000000006ed218	b.ne	0x6ed234
00000000006ed21c	ldr	x8, [x21]
00000000006ed220	ldrb	w8, [x8]
00000000006ed224	cmp	w8, #0x43
00000000006ed228	b.ne	0x6ed234
00000000006ed22c	mov	w22, #0x6
00000000006ed230	b	0x6ed248
00000000006ed234	adrp	x0, 776 ; 0x9f5000
00000000006ed238	add	x0, x0, #0x780
00000000006ed23c	mov	x1, x21
00000000006ed240	bl	__ZNK15ccPeriodicTable11GetAtomicNoERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006ed244	mov	x22, x0
00000000006ed248	sub	x8, x29, #0x60
00000000006ed24c	mov	x0, x20
00000000006ed250	bl	__ZNK14MDLConnTabAtom8GetAliasEv
00000000006ed254	ldurb	w8, [x29, #-0x49]
00000000006ed258	sxtb	w9, w8
00000000006ed25c	ldur	x10, [x29, #-0x58]
00000000006ed260	cmp	w9, #0x0
00000000006ed264	csel	x11, x10, x8, lt
00000000006ed268	cbnz	x11, 0x6ed334
00000000006ed26c	ldr	w11, [x20, #0xa0]
00000000006ed270	cbz	w11, 0x6ed334
00000000006ed274	add	x0, sp, #0x78
00000000006ed278	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000006ed27c	adrp	x1, 552 ; 0x915000
00000000006ed280	add	x1, x1, #0x3cf ; literal pool for: "R"
00000000006ed284	add	x0, sp, #0x78
00000000006ed288	mov	w2, #0x1
00000000006ed28c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006ed290	ldr	w1, [x20, #0xa0]
00000000006ed294	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000006ed298	add	x8, sp, #0x78
00000000006ed29c	add	x23, x8, #0x8
00000000006ed2a0	mov	x8, sp
00000000006ed2a4	mov	x0, x23
00000000006ed2a8	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000006ed2ac	ldursb	w8, [x29, #-0x49]
00000000006ed2b0	tbz	w8, #0x1f, 0x6ed2bc
00000000006ed2b4	ldur	x0, [x29, #-0x60]
00000000006ed2b8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006ed2bc	ldr	q0, [sp]
00000000006ed2c0	stur	q0, [x29, #-0x60]
00000000006ed2c4	ldr	x8, [sp, #0x10]
00000000006ed2c8	stur	x8, [x29, #-0x50]
00000000006ed2cc	adrp	x24, 747 ; 0x9d8000
00000000006ed2d0	add	x24, x24, #0x6c8
00000000006ed2d4	ldr	x8, [x24]
00000000006ed2d8	str	x8, [sp, #0x78]
00000000006ed2dc	ldr	x9, [x24, #0x18]
00000000006ed2e0	ldur	x8, [x8, #-0x18]
00000000006ed2e4	add	x25, sp, #0x78
00000000006ed2e8	str	x9, [x25, x8]
00000000006ed2ec	adrp	x8, 747 ; 0x9d8000
00000000006ed2f0	add	x8, x8, #0x750
00000000006ed2f4	add	x8, x8, #0x10
00000000006ed2f8	str	x8, [sp, #0x80]
00000000006ed2fc	ldrsb	w8, [sp, #0xd7]
00000000006ed300	tbz	w8, #0x1f, 0x6ed30c
00000000006ed304	ldr	x0, [sp, #0xc0]
00000000006ed308	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006ed30c	mov	x0, x23
00000000006ed310	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000006ed314	add	x1, x24, #0x8
00000000006ed318	add	x0, sp, #0x78
00000000006ed31c	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000006ed320	add	x0, x25, #0x70
00000000006ed324	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000006ed328	ldurb	w8, [x29, #-0x49]
00000000006ed32c	ldur	x10, [x29, #-0x58]
00000000006ed330	mov	x9, x8
00000000006ed334	sxtb	w11, w9
00000000006ed338	cmp	w11, #0x0
00000000006ed33c	csel	x2, x10, x8, lt
00000000006ed340	cbz	x2, 0x6ed3e0
00000000006ed344	ldrb	w11, [x20, #0x37]
00000000006ed348	sxtb	w10, w11
00000000006ed34c	ldr	x12, [x20, #0x28]
00000000006ed350	cmp	w10, #0x0
00000000006ed354	csel	x11, x12, x11, lt
00000000006ed358	cmp	x2, x11
00000000006ed35c	b.ne	0x6ed3a8
00000000006ed360	ldr	x11, [x21]
00000000006ed364	cmp	w10, #0x0
00000000006ed368	csel	x1, x11, x21, lt
00000000006ed36c	tbnz	w9, #0x7, 0x6ed39c
00000000006ed370	sub	x8, x8, #0x1
00000000006ed374	sub	x9, x29, #0x60
00000000006ed378	ldrb	w10, [x9], #0x1
00000000006ed37c	ldrb	w11, [x1], #0x1
00000000006ed380	cmp	w10, w11
00000000006ed384	ccmp	x8, #0x0, #0x4, eq
00000000006ed388	sub	x8, x8, #0x1
00000000006ed38c	b.ne	0x6ed378
00000000006ed390	cmp	w10, w11
00000000006ed394	b.ne	0x6ed3a8
00000000006ed398	b	0x6ed3e0
00000000006ed39c	ldur	x0, [x29, #-0x60]
00000000006ed3a0	bl	0x88967c ; symbol stub for: _memcmp
00000000006ed3a4	cbz	w0, 0x6ed3e0
00000000006ed3a8	add	x8, sp, #0x78
00000000006ed3ac	sub	x0, x29, #0x60
00000000006ed3b0	bl	__ZN14MDLConnTabAtom16UnformattedLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006ed3b4	ldursb	w8, [x29, #-0x49]
00000000006ed3b8	tbz	w8, #0x1f, 0x6ed3c4
00000000006ed3bc	ldur	x0, [x29, #-0x60]
00000000006ed3c0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006ed3c4	ldur	q0, [sp, #0x78]
00000000006ed3c8	stur	q0, [x29, #-0x60]
00000000006ed3cc	ldr	x8, [sp, #0x88]
00000000006ed3d0	stur	x8, [x29, #-0x50]
00000000006ed3d4	mov	w8, #0xe5
00000000006ed3d8	cmp	w22, #0x76
00000000006ed3dc	csel	w22, w8, w22, gt
00000000006ed3e0	ldrsb	w8, [x20, #0x37]
00000000006ed3e4	tbnz	w8, #0x1f, 0x6ed404
00000000006ed3e8	and	w9, w8, #0xff
00000000006ed3ec	cmp	w9, #0x1
00000000006ed3f0	b.eq	0x6ed560
00000000006ed3f4	mov	x8, x21
00000000006ed3f8	cmp	w9, #0x3
00000000006ed3fc	b.eq	0x6ed42c
00000000006ed400	b	0x6ed450
00000000006ed404	ldr	x8, [x20, #0x28]
00000000006ed408	cmp	x8, #0x1
00000000006ed40c	b.ne	0x6ed420
00000000006ed410	ldr	x9, [x21]
00000000006ed414	ldrb	w9, [x9]
00000000006ed418	cmp	w9, #0x2a
00000000006ed41c	b.eq	0x6ed44c
00000000006ed420	cmp	x8, #0x3
00000000006ed424	b.ne	0x6ed450
00000000006ed428	ldr	x8, [x21]
00000000006ed42c	ldrh	w9, [x8]
00000000006ed430	mov	w10, #0x6f50
00000000006ed434	eor	w9, w9, w10
00000000006ed438	ldrb	w8, [x8, #0x2]
00000000006ed43c	mov	w10, #0x6c
00000000006ed440	eor	w8, w8, w10
00000000006ed444	orr	w8, w9, w8
00000000006ed448	cbnz	w8, 0x6ed450
00000000006ed44c	mov	w22, #0xea
00000000006ed450	mov	x0, x22
00000000006ed454	bl	__Z23ccAtomTypeIsProprietaryi
00000000006ed458	cmp	w22, #0xea
00000000006ed45c	cset	w8, ne
00000000006ed460	tst	w0, w8
00000000006ed464	mov	w8, #0xe5
00000000006ed468	csel	w22, w8, w22, ne
00000000006ed46c	str	wzr, [sp, #0x74]
00000000006ed470	cbnz	w22, 0x6ed4c0
00000000006ed474	bl	__Z11csGetPTablev
00000000006ed478	add	x2, sp, #0x74
00000000006ed47c	mov	x1, x21
00000000006ed480	mov	w3, #0x1
00000000006ed484	mov	x4, #0x0
00000000006ed488	bl	__ZNK2cs15csPeriodicTable11FindElementERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPibPs
00000000006ed48c	mov	x22, x0
00000000006ed490	ldrsw	x8, [sp, #0x74]
00000000006ed494	ldrb	w9, [x20, #0x37]
00000000006ed498	sxtb	w10, w9
00000000006ed49c	ldr	x11, [x20, #0x28]
00000000006ed4a0	cmp	w10, #0x0
00000000006ed4a4	csel	x9, x11, x9, lt
00000000006ed4a8	cmp	x9, x8
00000000006ed4ac	b.eq	0x6ed4bc
00000000006ed4b0	sub	x0, x29, #0x60
00000000006ed4b4	mov	x1, x21
00000000006ed4b8	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000006ed4bc	cbz	w22, 0x6ed570
00000000006ed4c0	cmp	w22, #0xdd
00000000006ed4c4	b.eq	0x6ed520
00000000006ed4c8	cmp	w22, #0xe5
00000000006ed4cc	b.ne	0x6ed50c
00000000006ed4d0	ldr	x8, [x20, #0x70]
00000000006ed4d4	cbz	x8, 0x6ed4e4
00000000006ed4d8	ldp	x9, x8, [x8]
00000000006ed4dc	cmp	x9, x8
00000000006ed4e0	b.ne	0x6ed508
00000000006ed4e4	ldurb	w8, [x29, #-0x49]
00000000006ed4e8	sxtb	w9, w8
00000000006ed4ec	ldur	x10, [x29, #-0x58]
00000000006ed4f0	cmp	w9, #0x0
00000000006ed4f4	csel	x8, x10, x8, lt
00000000006ed4f8	cbnz	x8, 0x6ed508
00000000006ed4fc	sub	x0, x29, #0x60
00000000006ed500	mov	x1, x21
00000000006ed504	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000006ed508	mov	w22, #0xe5
00000000006ed50c	ldr	x8, [x20, #0x70]
00000000006ed510	cbz	x8, 0x6ed530
00000000006ed514	ldp	x9, x8, [x8]
00000000006ed518	cmp	x9, x8
00000000006ed51c	b.eq	0x6ed530
00000000006ed520	mov	x0, x22
00000000006ed524	bl	__ZN10ccMolecule13MakeQueryAtomEi
00000000006ed528	mov	x22, x0
00000000006ed52c	b	0x6ed5c0
00000000006ed530	cmp	w22, #0xe9
00000000006ed534	b.eq	0x6ed54c
00000000006ed538	ldr	x8, [x20, #0xe0]
00000000006ed53c	cbz	x8, 0x6ed594
00000000006ed540	ldp	x9, x8, [x8]
00000000006ed544	cmp	x9, x8
00000000006ed548	b.eq	0x6ed594
00000000006ed54c	mov	w0, #0xb8
00000000006ed550	bl	0x889298 ; symbol stub for: __Znwm
00000000006ed554	mov	x22, x0
00000000006ed558	bl	__ZN15ccVarAttachAtomC1Ev
00000000006ed55c	b	0x6ed5c0
00000000006ed560	ldrb	w8, [x21]
00000000006ed564	cmp	w8, #0x2a
00000000006ed568	b.eq	0x6ed44c
00000000006ed56c	b	0x6ed450
00000000006ed570	ldrsb	w8, [x20, #0x37]
; ... (truncated 525 instructions)
```

### `CcMoleculeGenerator::Convert3DFeatures(std::__1::vector<MDLConnTab3DFeature, std::__1::allocator<MDLConnTab3DFeature>> const&)`

- **符号原名**：`__ZN19CcMoleculeGenerator17Convert3DFeaturesERKNSt3__16vectorI19MDLConnTab3DFeatureNS0_9allocatorIS2_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：684 行

```asm
00000000006ee080	sub	sp, sp, #0x1a0
00000000006ee084	stp	d13, d12, [sp, #0x110]
00000000006ee088	stp	d11, d10, [sp, #0x120]
00000000006ee08c	stp	d9, d8, [sp, #0x130]
00000000006ee090	stp	x28, x27, [sp, #0x140]
00000000006ee094	stp	x26, x25, [sp, #0x150]
00000000006ee098	stp	x24, x23, [sp, #0x160]
00000000006ee09c	stp	x22, x21, [sp, #0x170]
00000000006ee0a0	stp	x20, x19, [sp, #0x180]
00000000006ee0a4	stp	x29, x30, [sp, #0x190]
00000000006ee0a8	add	x29, sp, #0x190
00000000006ee0ac	mov	x19, x1
00000000006ee0b0	mov	x20, x0
00000000006ee0b4	ldr	x0, [x0]
00000000006ee0b8	ldr	x8, [x0]
00000000006ee0bc	ldr	x8, [x8, #0x130]
00000000006ee0c0	blr	x8
00000000006ee0c4	add	w8, w0, #0x1
00000000006ee0c8	sxtw	x1, w8
00000000006ee0cc	sub	x0, x29, #0xa0
00000000006ee0d0	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2Em
00000000006ee0d4	ldp	x8, x9, [x29, #-0xa0]
00000000006ee0d8	cmp	x8, x9
00000000006ee0dc	b.eq	0x6ee0f4
00000000006ee0e0	mov	w10, #-0x1
00000000006ee0e4	str	w10, [x8], #0x4
00000000006ee0e8	add	w10, w10, #0x1
00000000006ee0ec	cmp	x8, x9
00000000006ee0f0	b.ne	0x6ee0e4
00000000006ee0f4	ldp	x22, x8, [x19]
00000000006ee0f8	cmp	x22, x8
00000000006ee0fc	b.eq	0x6ee9f0
00000000006ee100	mov	w23, #0x0
00000000006ee104	sub	x8, x29, #0xa0
00000000006ee108	add	x21, x8, #0x10
00000000006ee10c	mov	x24, #0x7ffffffffffffffc
00000000006ee110	mov	x25, #0x3fffffffffffffff
00000000006ee114	ldr	w8, [x22]
00000000006ee118	tbz	w8, #0x1f, 0x6ee148
00000000006ee11c	cmn	w8, #0x9
00000000006ee120	cinc	w23, w23, hi
00000000006ee124	cmn	w8, #0x8
00000000006ee128	b.lo	0x6ee148
00000000006ee12c	ldr	x0, [x20]
00000000006ee130	ldr	x8, [x0]
00000000006ee134	ldr	x8, [x8, #0x130]
00000000006ee138	blr	x8
00000000006ee13c	add	w8, w23, w0
00000000006ee140	sub	w26, w8, #0x1
00000000006ee144	b	0x6ee14c
00000000006ee148	mov	w26, #-0x1
00000000006ee14c	ldp	x9, x8, [x29, #-0x98]
00000000006ee150	cmp	x9, x8
00000000006ee154	b.hs	0x6ee164
00000000006ee158	str	w26, [x9], #0x4
00000000006ee15c	stur	x9, [x29, #-0x98]
00000000006ee160	b	0x6ee1e4
00000000006ee164	ldur	x0, [x29, #-0xa0]
00000000006ee168	sub	x10, x9, x0
00000000006ee16c	asr	x27, x10, #2
00000000006ee170	add	x10, x27, #0x1
00000000006ee174	lsr	x11, x10, #62
00000000006ee178	cbnz	x11, 0x6eea2c
00000000006ee17c	sub	x8, x8, x0
00000000006ee180	asr	x11, x8, #1
00000000006ee184	cmp	x11, x10
00000000006ee188	csel	x10, x11, x10, hi
00000000006ee18c	cmp	x8, x24
00000000006ee190	csel	x1, x10, x25, lo
00000000006ee194	cbz	x1, 0x6ee1ac
00000000006ee198	mov	x0, x21
00000000006ee19c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000006ee1a0	mov	x8, x0
00000000006ee1a4	ldp	x0, x9, [x29, #-0xa0]
00000000006ee1a8	b	0x6ee1b0
00000000006ee1ac	mov	x8, #0x0
00000000006ee1b0	add	x10, x8, x27, lsl #2
00000000006ee1b4	mov	x11, x10
00000000006ee1b8	str	w26, [x11], #0x4
00000000006ee1bc	cmp	x9, x0
00000000006ee1c0	b.eq	0x6ee1d0
00000000006ee1c4	ldr	w12, [x9, #-0x4]!
00000000006ee1c8	str	w12, [x10, #-0x4]!
00000000006ee1cc	b	0x6ee1bc
00000000006ee1d0	add	x8, x8, x1, lsl #2
00000000006ee1d4	stp	x10, x11, [x29, #-0xa0]
00000000006ee1d8	stur	x8, [x29, #-0x90]
00000000006ee1dc	cbz	x0, 0x6ee1e4
00000000006ee1e0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006ee1e4	add	x22, x22, #0x68
00000000006ee1e8	ldr	x8, [x19, #0x8]
00000000006ee1ec	cmp	x22, x8
00000000006ee1f0	b.ne	0x6ee114
00000000006ee1f4	ldr	x28, [x19]
00000000006ee1f8	cmp	x28, x22
00000000006ee1fc	b.eq	0x6ee9f0
00000000006ee200	adrp	x25, 636 ; 0x96a000
00000000006ee204	add	x25, x25, #0x46c
00000000006ee208	adrp	x26, 609 ; 0x94f000
00000000006ee20c	add	x26, x26, #0x84a ; literal pool for: "Invalid basis point found when defining exclusion sphere"
00000000006ee210	add	x8, sp, #0x40
00000000006ee214	mov	x9, #0x9d39
00000000006ee218	movk	x9, #0xa252, lsl #16
00000000006ee21c	movk	x9, #0xdf46, lsl #32
00000000006ee220	movk	x9, #0x3f91, lsl #48
00000000006ee224	dup.2d	v0, x9
00000000006ee228	str	q0, [sp]
00000000006ee22c	add	x23, x8, #0x38
00000000006ee230	adrp	x8, 622 ; 0x95c000
00000000006ee234	ldr	d8, [x8, #0x858]
00000000006ee238	adrp	x8, 618 ; 0x958000
00000000006ee23c	ldr	d9, [x8, #0x3c8]
00000000006ee240	adrp	x8, 618 ; 0x958000
00000000006ee244	ldr	d10, [x8, #0x3d8]
00000000006ee248	fmov	d11, #0.50000000
00000000006ee24c	fmov.2d	v0, #0.50000000
00000000006ee250	str	q0, [sp, #0x10]
00000000006ee254	adrp	x27, 609 ; 0x94f000
00000000006ee258	add	x27, x27, #0x72c ; literal pool for: "Invalid basis point found when defining plane"
00000000006ee25c	adrp	x21, 609 ; 0x94f000
00000000006ee260	add	x21, x21, #0x6ff ; literal pool for: "Invalid basis point found when defining line"
00000000006ee264	ldp	x8, x9, [x28, #0x38]
00000000006ee268	cmp	x8, x9
00000000006ee26c	b.eq	0x6ee934
00000000006ee270	ldr	w8, [x28]
00000000006ee274	add	w9, w8, #0x10
00000000006ee278	cmp	w9, #0xf
00000000006ee27c	b.hi	0x6ee8e4
00000000006ee280	adr	x10, #16
00000000006ee284	ldrh	w11, [x25, x9, lsl #1]
00000000006ee288	add	x10, x10, x11, lsl #2
00000000006ee28c	br	x10
00000000006ee290	mov	w0, #0x188
00000000006ee294	bl	0x889298 ; symbol stub for: __Znwm
00000000006ee298	mov	x22, x0
00000000006ee29c	ldr	w1, [x28]
00000000006ee2a0	bl	__ZN8ccGeom3dC1ENS_12GeometryTypeE
00000000006ee2a4	ldr	x8, [x28, #0x38]
00000000006ee2a8	ldr	w1, [x8]
00000000006ee2ac	sub	x2, x29, #0xa0
00000000006ee2b0	mov	x0, x20
00000000006ee2b4	bl	__ZNK19CcMoleculeGenerator18GetCcAtomNoFromMapEiRNSt3__16vectorIiNS0_9allocatorIiEEEE
00000000006ee2b8	str	w0, [x22, #0x64]
00000000006ee2bc	ldr	x8, [x28, #0x38]
00000000006ee2c0	ldr	w1, [x8, #0x4]
00000000006ee2c4	sub	x2, x29, #0xa0
00000000006ee2c8	mov	x0, x20
00000000006ee2cc	bl	__ZNK19CcMoleculeGenerator18GetCcAtomNoFromMapEiRNSt3__16vectorIiNS0_9allocatorIiEEEE
00000000006ee2d0	str	w0, [x22, #0x68]
00000000006ee2d4	ldr	w8, [x22, #0x64]
00000000006ee2d8	cmn	w8, #0x1
00000000006ee2dc	b.eq	0x6ee2ec
00000000006ee2e0	cmn	w0, #0x1
00000000006ee2e4	ccmp	w8, w0, #0x4, ne
00000000006ee2e8	b.ne	0x6ee2f8
00000000006ee2ec	adrp	x0, 609 ; 0x94f000
00000000006ee2f0	add	x0, x0, #0x6d1 ; literal pool for: "Invalid basis point found when defining point"
00000000006ee2f4	bl	__ZN5ccErr5ThrowEPKcz
00000000006ee2f8	ldr	d0, [x28, #0x50]
00000000006ee2fc	str	d0, [x22, #0x70]
00000000006ee300	ldr	x0, [x20]
00000000006ee304	mov	x1, x22
00000000006ee308	bl	__ZN10ccMolecule9AddAnAtomEP6ccAtom
00000000006ee30c	b	0x6ee8e0
00000000006ee310	mov	w0, #0x188
00000000006ee314	bl	0x889298 ; symbol stub for: __Znwm
00000000006ee318	mov	x22, x0
00000000006ee31c	ldr	w1, [x28]
00000000006ee320	bl	__ZN8ccGeom3dC1ENS_12GeometryTypeE
00000000006ee324	ldp	x26, x8, [x28, #0x38]
00000000006ee328	cmp	x26, x8
00000000006ee32c	b.eq	0x6ee388
00000000006ee330	add	x24, x22, #0x78
00000000006ee334	ldr	w1, [x26]
00000000006ee338	sub	x2, x29, #0xa0
00000000006ee33c	mov	x0, x20
00000000006ee340	bl	__ZNK19CcMoleculeGenerator18GetCcAtomNoFromMapEiRNSt3__16vectorIiNS0_9allocatorIiEEEE
00000000006ee344	mov	x25, x0
00000000006ee348	mov	x0, x24
00000000006ee34c	mov	x1, x25
00000000006ee350	bl	__ZNK5ccSet5IsMemEi
00000000006ee354	cbz	w0, 0x6ee368
00000000006ee358	ldr	w8, [x28]
00000000006ee35c	cmn	w8, #0x4
00000000006ee360	csel	x0, x21, x27, eq
00000000006ee364	bl	__ZN5ccErr5ThrowEPKcz
00000000006ee368	mov	x0, x24
00000000006ee36c	mov	x1, x25
00000000006ee370	mov	w2, #0x1
00000000006ee374	bl	__ZN5ccSet6SetMemEib
00000000006ee378	add	x26, x26, #0x4
00000000006ee37c	ldr	x8, [x28, #0x40]
00000000006ee380	cmp	x26, x8
00000000006ee384	b.ne	0x6ee334
00000000006ee388	movi.2d	v0, #0000000000000000
00000000006ee38c	stp	q0, q0, [sp, #0x50]
00000000006ee390	str	q0, [sp, #0x40]
00000000006ee394	add	x2, x22, #0x78
00000000006ee398	ldr	x0, [x20]
00000000006ee39c	add	x1, sp, #0x40
00000000006ee3a0	mov	w3, #0x0
00000000006ee3a4	bl	__Z22ccSmallestBoundingRectRK20ccMoleculeOrReactionR11ccExtents3DPK5ccSetb
00000000006ee3a8	ldp	d0, d1, [sp, #0x60]
00000000006ee3ac	fadd	d0, d0, d1
00000000006ee3b0	fmul	d0, d0, d11
00000000006ee3b4	ldp	q1, q2, [sp, #0x40]
00000000006ee3b8	fadd.2d	v1, v1, v2
00000000006ee3bc	ldr	q2, [sp, #0x10]
00000000006ee3c0	fmul.2d	v1, v1, v2
00000000006ee3c4	ext.16b	v1, v1, v1, #0x8
00000000006ee3c8	stur	q1, [x22, #0x18]
00000000006ee3cc	str	d0, [x22, #0x28]
00000000006ee3d0	ldr	d0, [x28, #0x50]
00000000006ee3d4	str	d0, [x22, #0x70]
00000000006ee3d8	ldr	x0, [x20]
00000000006ee3dc	mov	x1, x22
00000000006ee3e0	bl	__ZN10ccMolecule9AddAnAtomEP6ccAtom
00000000006ee3e4	adrp	x25, 636 ; 0x96a000
00000000006ee3e8	add	x25, x25, #0x46c
00000000006ee3ec	adrp	x26, 609 ; 0x94f000
00000000006ee3f0	add	x26, x26, #0x84a ; literal pool for: "Invalid basis point found when defining exclusion sphere"
00000000006ee3f4	b	0x6ee8e0
00000000006ee3f8	mov	w0, #0x188
00000000006ee3fc	bl	0x889298 ; symbol stub for: __Znwm
00000000006ee400	mov	x22, x0
00000000006ee404	ldr	w1, [x28]
00000000006ee408	bl	__ZN8ccGeom3dC1ENS_12GeometryTypeE
00000000006ee40c	ldr	x8, [x28, #0x38]
00000000006ee410	ldr	w1, [x8]
00000000006ee414	sub	x2, x29, #0xa0
00000000006ee418	mov	x0, x20
00000000006ee41c	bl	__ZNK19CcMoleculeGenerator18GetCcAtomNoFromMapEiRNSt3__16vectorIiNS0_9allocatorIiEEEE
00000000006ee420	str	w0, [x22, #0x64]
00000000006ee424	ldr	x8, [x28, #0x38]
00000000006ee428	ldr	w1, [x8, #0x4]
00000000006ee42c	sub	x2, x29, #0xa0
00000000006ee430	mov	x0, x20
00000000006ee434	bl	__ZNK19CcMoleculeGenerator18GetCcAtomNoFromMapEiRNSt3__16vectorIiNS0_9allocatorIiEEEE
00000000006ee438	str	w0, [x22, #0x68]
00000000006ee43c	ldr	w8, [x22, #0x64]
00000000006ee440	cmn	w8, #0x1
00000000006ee444	b.eq	0x6ee454
00000000006ee448	cmn	w0, #0x1
00000000006ee44c	ccmp	w8, w0, #0x4, ne
00000000006ee450	b.ne	0x6ee460
00000000006ee454	adrp	x0, 609 ; 0x94f000
00000000006ee458	add	x0, x0, #0x78b ; literal pool for: "Invalid basis point found when defining normal"
00000000006ee45c	bl	__ZN5ccErr5ThrowEPKcz
00000000006ee460	ldr	x0, [x20]
00000000006ee464	mov	x1, x22
; ... (truncated 434 instructions)
```

### `CcMoleculeGenerator::InterpretEnhancedStereochemistry()`

- **符号原名**：`__ZN19CcMoleculeGenerator32InterpretEnhancedStereochemistryEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：226 行

```asm
00000000006efadc	sub	sp, sp, #0x80
00000000006efae0	stp	x28, x27, [sp, #0x20]
00000000006efae4	stp	x26, x25, [sp, #0x30]
00000000006efae8	stp	x24, x23, [sp, #0x40]
00000000006efaec	stp	x22, x21, [sp, #0x50]
00000000006efaf0	stp	x20, x19, [sp, #0x60]
00000000006efaf4	stp	x29, x30, [sp, #0x70]
00000000006efaf8	add	x29, sp, #0x70
00000000006efafc	ldr	x8, [x0, #0x8]
00000000006efb00	ldp	x20, x8, [x8, #0x140]
00000000006efb04	cmp	x20, x8
00000000006efb08	b.eq	0x6efe1c
00000000006efb0c	mov	x19, x0
00000000006efb10	mov	w22, #0x0
00000000006efb14	mov	x23, #0x444d
00000000006efb18	movk	x23, #0x564c, lsl #16
00000000006efb1c	movk	x23, #0x3033, lsl #32
00000000006efb20	movk	x23, #0x532f, lsl #48
00000000006efb24	mov	x26, #0x2f30
00000000006efb28	movk	x26, #0x5453, lsl #16
00000000006efb2c	movk	x26, #0x4145, lsl #32
00000000006efb30	movk	x26, #0x5342, lsl #48
00000000006efb34	ldrsb	w9, [x20, #0x17]
00000000006efb38	tbnz	w9, #0x1f, 0x6efb4c
00000000006efb3c	mov	x8, x20
00000000006efb40	cmp	w9, #0xd
00000000006efb44	b.eq	0x6efb5c
00000000006efb48	b	0x6efb74
00000000006efb4c	ldr	x8, [x20, #0x8]
00000000006efb50	cmp	x8, #0xd
00000000006efb54	b.ne	0x6efb74
00000000006efb58	ldr	x8, [x20]
00000000006efb5c	ldr	x9, [x8]
00000000006efb60	eor	x9, x9, x23
00000000006efb64	ldur	x8, [x8, #0x5]
00000000006efb68	eor	x8, x8, x26
00000000006efb6c	orr	x8, x9, x8
00000000006efb70	cbz	x8, 0x6efc4c
00000000006efb74	mov	x0, sp
00000000006efb78	add	x4, sp, #0x18
00000000006efb7c	mov	x1, x20
00000000006efb80	mov	x2, #0x0
00000000006efb84	mov	w3, #0xd
00000000006efb88	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000006efb8c	ldrsb	w8, [sp, #0x17]
00000000006efb90	tbnz	w8, #0x1f, 0x6efbc8
00000000006efb94	cmp	w8, #0xd
00000000006efb98	b.ne	0x6efc5c
00000000006efb9c	ldr	x8, [sp]
00000000006efba0	eor	x8, x8, x23
00000000006efba4	ldur	x9, [sp, #0x5]
00000000006efba8	mov	x10, #0x2f30
00000000006efbac	movk	x10, #0x5453, lsl #16
00000000006efbb0	movk	x10, #0x5245, lsl #32
00000000006efbb4	movk	x10, #0x4341, lsl #48
00000000006efbb8	eor	x9, x9, x10
00000000006efbbc	orr	x8, x8, x9
00000000006efbc0	cbnz	x8, 0x6efc5c
00000000006efbc4	b	0x6efc00
00000000006efbc8	ldp	x0, x8, [sp]
00000000006efbcc	cmp	x8, #0xd
00000000006efbd0	b.ne	0x6efc58
00000000006efbd4	ldr	x8, [x0]
00000000006efbd8	eor	x8, x8, x23
00000000006efbdc	ldur	x9, [x0, #0x5]
00000000006efbe0	mov	x10, #0x2f30
00000000006efbe4	movk	x10, #0x5453, lsl #16
00000000006efbe8	movk	x10, #0x5245, lsl #32
00000000006efbec	movk	x10, #0x4341, lsl #48
00000000006efbf0	eor	x9, x9, x10
00000000006efbf4	orr	x21, x8, x9
00000000006efbf8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006efbfc	cbnz	x21, 0x6efc5c
00000000006efc00	mov	x0, sp
00000000006efc04	add	x4, sp, #0x18
00000000006efc08	mov	x1, x20
00000000006efc0c	mov	w2, #0xd
00000000006efc10	mov	x3, #-0x1
00000000006efc14	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000006efc18	ldrsb	w8, [sp, #0x17]
00000000006efc1c	ldr	x9, [sp]
00000000006efc20	cmp	w8, #0x0
00000000006efc24	mov	x8, sp
00000000006efc28	csel	x0, x9, x8, lt
00000000006efc2c	bl	__ZN2cs10csStrToIntEPKc
00000000006efc30	mov	x21, x0
00000000006efc34	ldrsb	w8, [sp, #0x17]
00000000006efc38	tbz	w8, #0x1f, 0x6efc44
00000000006efc3c	ldr	x0, [sp]
00000000006efc40	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006efc44	mov	w28, #0x4
00000000006efc48	b	0x6efd30
00000000006efc4c	mov	w21, #0x0
00000000006efc50	mov	w28, #0x2
00000000006efc54	b	0x6efd34
00000000006efc58	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006efc5c	mov	x0, sp
00000000006efc60	add	x4, sp, #0x18
00000000006efc64	mov	x1, x20
00000000006efc68	mov	x2, #0x0
00000000006efc6c	mov	w3, #0xd
00000000006efc70	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000006efc74	ldrsb	w8, [sp, #0x17]
00000000006efc78	tbnz	w8, #0x1f, 0x6efcb0
00000000006efc7c	cmp	w8, #0xd
00000000006efc80	b.ne	0x6efe04
00000000006efc84	ldr	x8, [sp]
00000000006efc88	eor	x8, x8, x23
00000000006efc8c	ldur	x9, [sp, #0x5]
00000000006efc90	mov	x10, #0x2f30
00000000006efc94	movk	x10, #0x5453, lsl #16
00000000006efc98	movk	x10, #0x5245, lsl #32
00000000006efc9c	movk	x10, #0x4c45, lsl #48
00000000006efca0	eor	x9, x9, x10
00000000006efca4	orr	x8, x8, x9
00000000006efca8	cbnz	x8, 0x6efe04
00000000006efcac	b	0x6efce8
00000000006efcb0	ldp	x0, x8, [sp]
00000000006efcb4	cmp	x8, #0xd
00000000006efcb8	b.ne	0x6efd5c
00000000006efcbc	ldr	x8, [x0]
00000000006efcc0	eor	x8, x8, x23
00000000006efcc4	ldur	x9, [x0, #0x5]
00000000006efcc8	mov	x10, #0x2f30
00000000006efccc	movk	x10, #0x5453, lsl #16
00000000006efcd0	movk	x10, #0x5245, lsl #32
00000000006efcd4	movk	x10, #0x4c45, lsl #48
00000000006efcd8	eor	x9, x9, x10
00000000006efcdc	orr	x21, x8, x9
00000000006efce0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006efce4	cbnz	x21, 0x6efe04
00000000006efce8	mov	x0, sp
00000000006efcec	add	x4, sp, #0x18
00000000006efcf0	mov	x1, x20
00000000006efcf4	mov	w2, #0xd
00000000006efcf8	mov	x3, #-0x1
00000000006efcfc	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000006efd00	ldrsb	w8, [sp, #0x17]
00000000006efd04	ldr	x9, [sp]
00000000006efd08	cmp	w8, #0x0
00000000006efd0c	mov	x8, sp
00000000006efd10	csel	x0, x9, x8, lt
00000000006efd14	bl	__ZN2cs10csStrToIntEPKc
00000000006efd18	mov	x21, x0
00000000006efd1c	ldrsb	w8, [sp, #0x17]
00000000006efd20	tbz	w8, #0x1f, 0x6efd2c
00000000006efd24	ldr	x0, [sp]
00000000006efd28	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006efd2c	mov	w28, #0x3
00000000006efd30	mov	w8, #0x1
00000000006efd34	ldrb	w9, [x19, #0x40]
00000000006efd38	tbnz	w9, #0x2, 0x6efd54
00000000006efd3c	ldr	x9, [x19, #0x8]
00000000006efd40	ldr	w10, [x9, #0x174]
00000000006efd44	cmp	w10, #0x4
00000000006efd48	b.ne	0x6efd64
00000000006efd4c	mov	w9, #0x1
00000000006efd50	b	0x6efd70
00000000006efd54	mov	w9, #0x0
00000000006efd58	b	0x6efd74
00000000006efd5c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006efd60	b	0x6efe04
00000000006efd64	ldr	w9, [x9, #0x178]
00000000006efd68	cmp	w9, #0x3
00000000006efd6c	cset	w9, eq
00000000006efd70	eor	w9, w9, #0x1
00000000006efd74	ldr	x25, [x20, #0x18]
00000000006efd78	add	x27, x20, #0x20
00000000006efd7c	cmp	x25, x27
00000000006efd80	b.eq	0x6efe04
00000000006efd84	orr	w24, w8, w9
00000000006efd88	ldr	w1, [x25, #0x1c]
00000000006efd8c	mov	x0, x19
00000000006efd90	bl	__ZNK19CcMoleculeGenerator11GetCcAtomNoEi
00000000006efd94	cmn	w0, #0x1
00000000006efd98	b.eq	0x6efdcc
00000000006efd9c	ldr	x22, [x19]
00000000006efda0	ldr	w1, [x25, #0x1c]
00000000006efda4	mov	x0, x19
00000000006efda8	bl	__ZNK19CcMoleculeGenerator11GetCcAtomNoEi
00000000006efdac	mov	x1, x0
00000000006efdb0	ldr	x8, [x22]
00000000006efdb4	ldr	x8, [x8, #0x190]
00000000006efdb8	mov	x0, x22
00000000006efdbc	blr	x8
00000000006efdc0	cbz	w24, 0x6efdc8
00000000006efdc4	stp	w28, w21, [x0, #0x40]
00000000006efdc8	mov	w22, #0x1
00000000006efdcc	ldr	x9, [x25, #0x8]
00000000006efdd0	cbz	x9, 0x6efde4
00000000006efdd4	mov	x8, x9
00000000006efdd8	ldr	x9, [x9]
00000000006efddc	cbnz	x9, 0x6efdd4
00000000006efde0	b	0x6efdf8
00000000006efde4	ldr	x8, [x25, #0x10]
00000000006efde8	ldr	x9, [x8]
00000000006efdec	cmp	x9, x25
00000000006efdf0	mov	x25, x8
00000000006efdf4	b.ne	0x6efde4
00000000006efdf8	mov	x25, x8
00000000006efdfc	cmp	x8, x27
00000000006efe00	b.ne	0x6efd88
00000000006efe04	add	x20, x20, #0xa8
00000000006efe08	ldr	x8, [x19, #0x8]
00000000006efe0c	ldr	x8, [x8, #0x148]
00000000006efe10	cmp	x20, x8
00000000006efe14	b.ne	0x6efb34
00000000006efe18	b	0x6efe20
00000000006efe1c	mov	w22, #0x0
00000000006efe20	and	w0, w22, #0x1
00000000006efe24	ldp	x29, x30, [sp, #0x70]
00000000006efe28	ldp	x20, x19, [sp, #0x60]
00000000006efe2c	ldp	x22, x21, [sp, #0x50]
00000000006efe30	ldp	x24, x23, [sp, #0x40]
00000000006efe34	ldp	x26, x25, [sp, #0x30]
00000000006efe38	ldp	x28, x27, [sp, #0x20]
00000000006efe3c	add	sp, sp, #0x80
00000000006efe40	ret
00000000006efe44	b	0x6efe48
00000000006efe48	mov	x19, x0
00000000006efe4c	ldrsb	w8, [sp, #0x17]
00000000006efe50	tbz	w8, #0x1f, 0x6efe5c
00000000006efe54	ldr	x0, [sp]
00000000006efe58	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006efe5c	mov	x0, x19
00000000006efe60	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CcMoleculeGenerator::operator()(MDLConnTabBond const&)`

- **符号原名**：`__ZN19CcMoleculeGeneratorclERK14MDLConnTabBond`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：182 行

```asm
00000000006edda8	sub	sp, sp, #0xb0
00000000006eddac	stp	x26, x25, [sp, #0x60]
00000000006eddb0	stp	x24, x23, [sp, #0x70]
00000000006eddb4	stp	x22, x21, [sp, #0x80]
00000000006eddb8	stp	x20, x19, [sp, #0x90]
00000000006eddbc	stp	x29, x30, [sp, #0xa0]
00000000006eddc0	add	x29, sp, #0xa0
00000000006eddc4	mov	x20, x1
00000000006eddc8	mov	x19, x0
00000000006eddcc	ldr	w1, [x1, #0x4]
00000000006eddd0	bl	__ZNK19CcMoleculeGenerator11GetCcAtomNoEi
00000000006eddd4	mov	x21, x0
00000000006eddd8	ldr	w1, [x20, #0x8]
00000000006edddc	mov	x0, x19
00000000006edde0	bl	__ZNK19CcMoleculeGenerator11GetCcAtomNoEi
00000000006edde4	cmn	w21, #0x1
00000000006edde8	ccmn	w0, #0x1, #0x4, ne
00000000006eddec	b.eq	0x6ee04c
00000000006eddf0	mov	x1, x0
00000000006eddf4	ldr	w8, [x20, #0x18]
00000000006eddf8	add	w8, w8, #0x1
00000000006eddfc	cmp	w8, #0x10
00000000006ede00	b.hi	0x6ede14
00000000006ede04	adrp	x9, 637 ; 0x96a000
00000000006ede08	add	x9, x9, #0x510
00000000006ede0c	ldr	w23, [x9, w8, sxtw #2]
00000000006ede10	b	0x6ede18
00000000006ede14	mov	w23, #0x0
00000000006ede18	ldr	w8, [x20, #0xc]
00000000006ede1c	sub	w9, w8, #0x1
00000000006ede20	cmp	w9, #0xa
00000000006ede24	csinc	w24, w8, wzr, lo
00000000006ede28	sub	w8, w24, #0x8
00000000006ede2c	ldr	w9, [x20, #0x14]
00000000006ede30	cmn	w8, #0x4
00000000006ede34	ccmp	w9, #0x0, #0x0, ls
00000000006ede38	b.ne	0x6ede50
00000000006ede3c	ldr	x8, [x20, #0x40]
00000000006ede40	cbz	x8, 0x6edeb4
00000000006ede44	ldp	x9, x8, [x8]
00000000006ede48	cmp	x9, x8
00000000006ede4c	b.eq	0x6edeb4
00000000006ede50	sub	w25, w24, #0x1
00000000006ede54	adrp	x8, 637 ; 0x96a000
00000000006ede58	add	x8, x8, #0x4d8
00000000006ede5c	ldrsh	w2, [x8, w25, uxtw #1]
00000000006ede60	mov	x0, x21
00000000006ede64	bl	__ZN10ccMolecule13MakeQueryBondEiii
00000000006ede68	mov	x22, x0
00000000006ede6c	sub	x8, x25, #0x4
00000000006ede70	cmp	x8, #0x2
00000000006ede74	b.hi	0x6edf38
00000000006ede78	add	x0, sp, #0x8
00000000006ede7c	mov	w1, #-0x1
00000000006ede80	bl	__ZN5ccSetC1Ei
00000000006ede84	cmp	w24, #0x7
00000000006ede88	b.eq	0x6edefc
00000000006ede8c	cmp	w24, #0x6
00000000006ede90	b.eq	0x6edf04
00000000006ede94	cmp	w24, #0x5
00000000006ede98	b.ne	0x6edf24
00000000006ede9c	add	x0, sp, #0x8
00000000006edea0	mov	w1, #0x1
00000000006edea4	mov	w2, #0x1
00000000006edea8	bl	__ZN5ccSet6SetMemEib
00000000006edeac	mov	w1, #0x2
00000000006edeb0	b	0x6edf18
00000000006edeb4	ldrb	w8, [x20, #0x39]
00000000006edeb8	cbz	w8, 0x6ededc
00000000006edebc	mov	x0, x21
00000000006edec0	mov	w2, #0x1
00000000006edec4	bl	__ZN10ccMolecule8MakeBondEiii
00000000006edec8	mov	x22, x0
00000000006edecc	mov	w1, #0x7
00000000006eded0	mov	w2, #-0x1
00000000006eded4	bl	__ZN6ccBond10SetGStereoE13ccGStereoCodei
00000000006eded8	b	0x6edf70
00000000006ededc	sub	w8, w24, #0x1
00000000006edee0	adrp	x9, 637 ; 0x96a000
00000000006edee4	add	x9, x9, #0x4d8
00000000006edee8	ldrsh	w2, [x9, w8, uxtw #1]
00000000006edeec	mov	x0, x21
00000000006edef0	bl	__ZN10ccMolecule8MakeBondEiii
00000000006edef4	mov	x22, x0
00000000006edef8	b	0x6edf70
00000000006edefc	mov	w1, #0x2
00000000006edf00	b	0x6edf08
00000000006edf04	mov	w1, #0x1
00000000006edf08	add	x0, sp, #0x8
00000000006edf0c	mov	w2, #0x1
00000000006edf10	bl	__ZN5ccSet6SetMemEib
00000000006edf14	mov	w1, #0x6
00000000006edf18	add	x0, sp, #0x8
00000000006edf1c	mov	w2, #0x1
00000000006edf20	bl	__ZN5ccSet6SetMemEib
00000000006edf24	add	x0, x22, #0x30
00000000006edf28	add	x1, sp, #0x8
00000000006edf2c	bl	__ZN5ccSetaSERKS_
00000000006edf30	add	x0, sp, #0x8
00000000006edf34	bl	__ZN5ccSetD1Ev
00000000006edf38	ldr	w8, [x20, #0x14]
00000000006edf3c	str	w8, [x22, #0x88]
00000000006edf40	ldr	x0, [x20, #0x40]
00000000006edf44	cbz	x0, 0x6edf70
00000000006edf48	ldp	x8, x9, [x0]
00000000006edf4c	cmp	x8, x9
00000000006edf50	b.eq	0x6edf70
00000000006edf54	add	x8, sp, #0x8
00000000006edf58	bl	__Z18ccContainer_To_SetINSt3__16vectorIiNS0_9allocatorIiEEEEE5ccSetRKT_
00000000006edf5c	add	x0, x22, #0x30
00000000006edf60	add	x1, sp, #0x8
00000000006edf64	bl	__ZN5ccSetaSERKS_
00000000006edf68	add	x0, sp, #0x8
00000000006edf6c	bl	__ZN5ccSetD1Ev
00000000006edf70	str	w23, [x22, #0x24]
00000000006edf74	cmp	w24, #0x2
00000000006edf78	b.eq	0x6edfb4
00000000006edf7c	cmp	w24, #0x1
00000000006edf80	b.ne	0x6edfa8
00000000006edf84	ldr	w8, [x20, #0x10]
00000000006edf88	cmp	w8, #0x6
00000000006edf8c	b.eq	0x6edfc8
00000000006edf90	cmp	w8, #0x4
00000000006edf94	b.eq	0x6edfd4
00000000006edf98	cmp	w8, #0x1
00000000006edf9c	b.ne	0x6edfa8
00000000006edfa0	mov	w9, #0x0
00000000006edfa4	b	0x6edffc
00000000006edfa8	mov	w9, #0x0
00000000006edfac	mov	w8, #0x0
00000000006edfb0	b	0x6edffc
00000000006edfb4	ldr	w8, [x20, #0x10]
00000000006edfb8	cmp	w8, #0x3
00000000006edfbc	csel	w9, w8, wzr, eq
00000000006edfc0	mov	x8, x9
00000000006edfc4	b	0x6edffc
00000000006edfc8	mov	w9, #0x0
00000000006edfcc	mov	w8, #0x2
00000000006edfd0	b	0x6edffc
00000000006edfd4	ldr	x0, [x19]
00000000006edfd8	ldr	x8, [x0]
00000000006edfdc	ldr	x8, [x8, #0x190]
00000000006edfe0	mov	x1, x21
00000000006edfe4	blr	x8
00000000006edfe8	mov	w9, #0x0
00000000006edfec	ldr	w8, [x0, #0x48]
00000000006edff0	and	w8, w8, #0xffffc7ff
00000000006edff4	str	w8, [x0, #0x48]
00000000006edff8	mov	w8, #0x3
00000000006edffc	ldp	w10, w11, [x20, #0x48]
00000000006ee000	cmn	w11, #0x1
00000000006ee004	csel	w9, w9, w11, eq
00000000006ee008	ldr	w11, [x22, #0x28]
00000000006ee00c	and	w11, w11, #0xffff8fff
00000000006ee010	orr	w9, w11, w9, lsl #12
00000000006ee014	str	w9, [x22, #0x28]
00000000006ee018	ldrb	w9, [x20, #0x39]
00000000006ee01c	cbnz	w9, 0x6ee034
00000000006ee020	cmn	w10, #0x1
00000000006ee024	csel	w1, w8, w10, eq
00000000006ee028	mov	x0, x22
00000000006ee02c	mov	w2, #-0x1
00000000006ee030	bl	__ZN6ccBond10SetGStereoE13ccGStereoCodei
00000000006ee034	ldr	x0, [x19]
00000000006ee038	mov	x1, x22
00000000006ee03c	bl	__ZN10ccMolecule8AddABondEP6ccBond
00000000006ee040	ldrsw	x8, [x20]
00000000006ee044	ldr	x9, [x19, #0x28]
00000000006ee048	str	w0, [x9, x8, lsl #2]
00000000006ee04c	ldp	x29, x30, [sp, #0xa0]
00000000006ee050	ldp	x20, x19, [sp, #0x90]
00000000006ee054	ldp	x22, x21, [sp, #0x80]
00000000006ee058	ldp	x24, x23, [sp, #0x70]
00000000006ee05c	ldp	x26, x25, [sp, #0x60]
00000000006ee060	add	sp, sp, #0xb0
00000000006ee064	ret
00000000006ee068	b	0x6ee06c
00000000006ee06c	mov	x19, x0
00000000006ee070	add	x0, sp, #0x8
00000000006ee074	bl	__ZN5ccSetD1Ev
00000000006ee078	mov	x0, x19
00000000006ee07c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CcMoleculeGenerator::GetCcAtomNo(int) const`

- **符号原名**：`__ZNK19CcMoleculeGenerator11GetCcAtomNoEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：103 行

```asm
00000000006ecdbc	sub	sp, sp, #0x180
00000000006ecdc0	stp	x28, x27, [sp, #0x140]
00000000006ecdc4	stp	x22, x21, [sp, #0x150]
00000000006ecdc8	stp	x20, x19, [sp, #0x160]
00000000006ecdcc	stp	x29, x30, [sp, #0x170]
00000000006ecdd0	add	x29, sp, #0x170
00000000006ecdd4	mov	x20, x1
00000000006ecdd8	mov	x19, x0
00000000006ecddc	cmp	w1, #0x1
00000000006ecde0	b.lt	0x6ecdf8
00000000006ecde4	mov	w9, w20
00000000006ecde8	ldp	x8, x10, [x19, #0x10]
00000000006ecdec	sub	x10, x10, x8
00000000006ecdf0	cmp	x9, x10, asr #2
00000000006ecdf4	b.lo	0x6ecef4
00000000006ecdf8	add	x0, sp, #0x38
00000000006ecdfc	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000006ece00	adrp	x1, 611 ; 0x94f000
00000000006ece04	add	x1, x1, #0x64a ; literal pool for: "Atom number ("
00000000006ece08	add	x0, sp, #0x38
00000000006ece0c	mov	w2, #0xd
00000000006ece10	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006ece14	mov	x1, x20
00000000006ece18	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000006ece1c	adrp	x1, 611 ; 0x94f000
00000000006ece20	add	x1, x1, #0x658 ; literal pool for: ") is out of range. Changed to 1."
00000000006ece24	mov	w2, #0x20
00000000006ece28	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006ece2c	ldr	x21, [x19, #0x8]
00000000006ece30	add	x8, sp, #0x38
00000000006ece34	add	x20, x8, #0x8
00000000006ece38	add	x8, sp, #0x20
00000000006ece3c	mov	x0, x20
00000000006ece40	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000006ece44	adrp	x1, 553 ; 0x915000
00000000006ece48	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000006ece4c	add	x0, sp, #0x8
00000000006ece50	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006ece54	ldr	x8, [x21]
00000000006ece58	ldr	x8, [x8, #0x38]
00000000006ece5c	add	x1, sp, #0x20
00000000006ece60	add	x3, sp, #0x8
00000000006ece64	mov	x0, x21
00000000006ece68	mov	w2, #-0x1
00000000006ece6c	blr	x8
00000000006ece70	ldrsb	w8, [sp, #0x1f]
00000000006ece74	tbz	w8, #0x1f, 0x6ece80
00000000006ece78	ldr	x0, [sp, #0x8]
00000000006ece7c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006ece80	ldrsb	w8, [sp, #0x37]
00000000006ece84	tbz	w8, #0x1f, 0x6ece90
00000000006ece88	ldr	x0, [sp, #0x20]
00000000006ece8c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006ece90	adrp	x21, 748 ; 0x9d8000
00000000006ece94	add	x21, x21, #0x6c8
00000000006ece98	ldr	x8, [x21]
00000000006ece9c	str	x8, [sp, #0x38]
00000000006ecea0	ldr	x9, [x21, #0x18]
00000000006ecea4	ldur	x8, [x8, #-0x18]
00000000006ecea8	add	x22, sp, #0x38
00000000006eceac	str	x9, [x22, x8]
00000000006eceb0	adrp	x8, 748 ; 0x9d8000
00000000006eceb4	add	x8, x8, #0x750
00000000006eceb8	add	x8, x8, #0x10
00000000006ecebc	str	x8, [sp, #0x40]
00000000006ecec0	ldrsb	w8, [sp, #0x97]
00000000006ecec4	tbz	w8, #0x1f, 0x6eced0
00000000006ecec8	ldr	x0, [sp, #0x80]
00000000006ececc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006eced0	mov	x0, x20
00000000006eced4	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000006eced8	add	x1, x21, #0x8
00000000006ecedc	add	x0, sp, #0x38
00000000006ecee0	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000006ecee4	add	x0, x22, #0x70
00000000006ecee8	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000006eceec	ldr	x8, [x19, #0x10]
00000000006ecef0	mov	w20, #0x1
00000000006ecef4	ldr	w0, [x8, w20, uxtw #2]
00000000006ecef8	ldp	x29, x30, [sp, #0x170]
00000000006ecefc	ldp	x20, x19, [sp, #0x160]
00000000006ecf00	ldp	x22, x21, [sp, #0x150]
00000000006ecf04	ldp	x28, x27, [sp, #0x140]
00000000006ecf08	add	sp, sp, #0x180
00000000006ecf0c	ret
00000000006ecf10	mov	x19, x0
00000000006ecf14	ldrsb	w8, [sp, #0x1f]
00000000006ecf18	tbz	w8, #0x1f, 0x6ecf2c
00000000006ecf1c	ldr	x0, [sp, #0x8]
00000000006ecf20	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006ecf24	b	0x6ecf2c
00000000006ecf28	mov	x19, x0
00000000006ecf2c	ldrsb	w8, [sp, #0x37]
00000000006ecf30	tbz	w8, #0x1f, 0x6ecf48
00000000006ecf34	ldr	x0, [sp, #0x20]
00000000006ecf38	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006ecf3c	b	0x6ecf48
00000000006ecf40	b	0x6ecf44
00000000006ecf44	mov	x19, x0
00000000006ecf48	add	x0, sp, #0x38
00000000006ecf4c	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000006ecf50	mov	x0, x19
00000000006ecf54	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CcMoleculeGenerator::GetCcBondNo(int) const`

- **符号原名**：`__ZNK19CcMoleculeGenerator11GetCcBondNoEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：103 行

```asm
00000000006ecf58	sub	sp, sp, #0x180
00000000006ecf5c	stp	x28, x27, [sp, #0x140]
00000000006ecf60	stp	x22, x21, [sp, #0x150]
00000000006ecf64	stp	x20, x19, [sp, #0x160]
00000000006ecf68	stp	x29, x30, [sp, #0x170]
00000000006ecf6c	add	x29, sp, #0x170
00000000006ecf70	mov	x20, x1
00000000006ecf74	mov	x19, x0
00000000006ecf78	cmp	w1, #0x1
00000000006ecf7c	b.lt	0x6ecf94
00000000006ecf80	mov	w9, w20
00000000006ecf84	ldp	x8, x10, [x19, #0x28]
00000000006ecf88	sub	x10, x10, x8
00000000006ecf8c	cmp	x9, x10, asr #2
00000000006ecf90	b.lo	0x6ed090
00000000006ecf94	add	x0, sp, #0x38
00000000006ecf98	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000006ecf9c	adrp	x1, 611 ; 0x94f000
00000000006ecfa0	add	x1, x1, #0x679 ; literal pool for: "Bond number ("
00000000006ecfa4	add	x0, sp, #0x38
00000000006ecfa8	mov	w2, #0xd
00000000006ecfac	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006ecfb0	mov	x1, x20
00000000006ecfb4	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000006ecfb8	adrp	x1, 611 ; 0x94f000
00000000006ecfbc	add	x1, x1, #0x658 ; literal pool for: ") is out of range. Changed to 1."
00000000006ecfc0	mov	w2, #0x20
00000000006ecfc4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006ecfc8	ldr	x21, [x19, #0x8]
00000000006ecfcc	add	x8, sp, #0x38
00000000006ecfd0	add	x20, x8, #0x8
00000000006ecfd4	add	x8, sp, #0x20
00000000006ecfd8	mov	x0, x20
00000000006ecfdc	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000006ecfe0	adrp	x1, 553 ; 0x915000
00000000006ecfe4	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000006ecfe8	add	x0, sp, #0x8
00000000006ecfec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006ecff0	ldr	x8, [x21]
00000000006ecff4	ldr	x8, [x8, #0x38]
00000000006ecff8	add	x1, sp, #0x20
00000000006ecffc	add	x3, sp, #0x8
00000000006ed000	mov	x0, x21
00000000006ed004	mov	w2, #-0x1
00000000006ed008	blr	x8
00000000006ed00c	ldrsb	w8, [sp, #0x1f]
00000000006ed010	tbz	w8, #0x1f, 0x6ed01c
00000000006ed014	ldr	x0, [sp, #0x8]
00000000006ed018	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006ed01c	ldrsb	w8, [sp, #0x37]
00000000006ed020	tbz	w8, #0x1f, 0x6ed02c
00000000006ed024	ldr	x0, [sp, #0x20]
00000000006ed028	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006ed02c	adrp	x21, 747 ; 0x9d8000
00000000006ed030	add	x21, x21, #0x6c8
00000000006ed034	ldr	x8, [x21]
00000000006ed038	str	x8, [sp, #0x38]
00000000006ed03c	ldr	x9, [x21, #0x18]
00000000006ed040	ldur	x8, [x8, #-0x18]
00000000006ed044	add	x22, sp, #0x38
00000000006ed048	str	x9, [x22, x8]
00000000006ed04c	adrp	x8, 747 ; 0x9d8000
00000000006ed050	add	x8, x8, #0x750
00000000006ed054	add	x8, x8, #0x10
00000000006ed058	str	x8, [sp, #0x40]
00000000006ed05c	ldrsb	w8, [sp, #0x97]
00000000006ed060	tbz	w8, #0x1f, 0x6ed06c
00000000006ed064	ldr	x0, [sp, #0x80]
00000000006ed068	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006ed06c	mov	x0, x20
00000000006ed070	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000006ed074	add	x1, x21, #0x8
00000000006ed078	add	x0, sp, #0x38
00000000006ed07c	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000006ed080	add	x0, x22, #0x70
00000000006ed084	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000006ed088	ldr	x8, [x19, #0x28]
00000000006ed08c	mov	w20, #0x1
00000000006ed090	ldr	w0, [x8, w20, uxtw #2]
00000000006ed094	ldp	x29, x30, [sp, #0x170]
00000000006ed098	ldp	x20, x19, [sp, #0x160]
00000000006ed09c	ldp	x22, x21, [sp, #0x150]
00000000006ed0a0	ldp	x28, x27, [sp, #0x140]
00000000006ed0a4	add	sp, sp, #0x180
00000000006ed0a8	ret
00000000006ed0ac	mov	x19, x0
00000000006ed0b0	ldrsb	w8, [sp, #0x1f]
00000000006ed0b4	tbz	w8, #0x1f, 0x6ed0c8
00000000006ed0b8	ldr	x0, [sp, #0x8]
00000000006ed0bc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006ed0c0	b	0x6ed0c8
00000000006ed0c4	mov	x19, x0
00000000006ed0c8	ldrsb	w8, [sp, #0x37]
00000000006ed0cc	tbz	w8, #0x1f, 0x6ed0e4
00000000006ed0d0	ldr	x0, [sp, #0x20]
00000000006ed0d4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006ed0d8	b	0x6ed0e4
00000000006ed0dc	b	0x6ed0e0
00000000006ed0e0	mov	x19, x0
00000000006ed0e4	add	x0, sp, #0x38
00000000006ed0e8	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000006ed0ec	mov	x0, x19
00000000006ed0f0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CcMoleculeGenerator::GetCcAtomNoFromMap(int, std::__1::vector<int, std::__1::allocator<int>>&) const`

- **符号原名**：`__ZNK19CcMoleculeGenerator18GetCcAtomNoFromMapEiRNSt3__16vectorIiNS0_9allocatorIiEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：101 行

```asm
00000000006ecc28	sub	sp, sp, #0x170
00000000006ecc2c	stp	x22, x21, [sp, #0x140]
00000000006ecc30	stp	x20, x19, [sp, #0x150]
00000000006ecc34	stp	x29, x30, [sp, #0x160]
00000000006ecc38	add	x29, sp, #0x160
00000000006ecc3c	mov	x20, x1
00000000006ecc40	mov	x19, x0
00000000006ecc44	tbnz	w1, #0x1f, 0x6ecc68
00000000006ecc48	mov	w8, w20
00000000006ecc4c	ldp	x9, x10, [x2]
00000000006ecc50	sub	x10, x10, x9
00000000006ecc54	cmp	x8, x10, asr #2
00000000006ecc58	b.hs	0x6ecc68
00000000006ecc5c	ldr	w0, [x9, x8, lsl #2]
00000000006ecc60	cmn	w0, #0x1
00000000006ecc64	b.ne	0x6ecd60
00000000006ecc68	add	x0, sp, #0x38
00000000006ecc6c	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000006ecc70	adrp	x1, 611 ; 0x94f000
00000000006ecc74	add	x1, x1, #0x64a ; literal pool for: "Atom number ("
00000000006ecc78	add	x0, sp, #0x38
00000000006ecc7c	mov	w2, #0xd
00000000006ecc80	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006ecc84	mov	x1, x20
00000000006ecc88	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000006ecc8c	adrp	x1, 611 ; 0x94f000
00000000006ecc90	add	x1, x1, #0x658 ; literal pool for: ") is out of range. Changed to 1."
00000000006ecc94	mov	w2, #0x20
00000000006ecc98	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006ecc9c	ldr	x20, [x19, #0x8]
00000000006ecca0	add	x8, sp, #0x38
00000000006ecca4	add	x19, x8, #0x8
00000000006ecca8	add	x8, sp, #0x20
00000000006eccac	mov	x0, x19
00000000006eccb0	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000006eccb4	adrp	x1, 553 ; 0x915000
00000000006eccb8	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000006eccbc	add	x0, sp, #0x8
00000000006eccc0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006eccc4	ldr	x8, [x20]
00000000006eccc8	ldr	x8, [x8, #0x38]
00000000006ecccc	add	x1, sp, #0x20
00000000006eccd0	add	x3, sp, #0x8
00000000006eccd4	mov	x0, x20
00000000006eccd8	mov	w2, #-0x1
00000000006eccdc	blr	x8
00000000006ecce0	ldrsb	w8, [sp, #0x1f]
00000000006ecce4	tbz	w8, #0x1f, 0x6eccf0
00000000006ecce8	ldr	x0, [sp, #0x8]
00000000006eccec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006eccf0	ldrsb	w8, [sp, #0x37]
00000000006eccf4	tbz	w8, #0x1f, 0x6ecd00
00000000006eccf8	ldr	x0, [sp, #0x20]
00000000006eccfc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006ecd00	adrp	x20, 748 ; 0x9d8000
00000000006ecd04	add	x20, x20, #0x6c8
00000000006ecd08	ldr	x8, [x20]
00000000006ecd0c	str	x8, [sp, #0x38]
00000000006ecd10	ldr	x9, [x20, #0x18]
00000000006ecd14	ldur	x8, [x8, #-0x18]
00000000006ecd18	add	x21, sp, #0x38
00000000006ecd1c	str	x9, [x21, x8]
00000000006ecd20	adrp	x8, 748 ; 0x9d8000
00000000006ecd24	add	x8, x8, #0x750
00000000006ecd28	add	x8, x8, #0x10
00000000006ecd2c	str	x8, [sp, #0x40]
00000000006ecd30	ldrsb	w8, [sp, #0x97]
00000000006ecd34	tbz	w8, #0x1f, 0x6ecd40
00000000006ecd38	ldr	x0, [sp, #0x80]
00000000006ecd3c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006ecd40	mov	x0, x19
00000000006ecd44	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000006ecd48	add	x1, x20, #0x8
00000000006ecd4c	add	x0, sp, #0x38
00000000006ecd50	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000006ecd54	add	x0, x21, #0x70
00000000006ecd58	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000006ecd5c	mov	w0, #0x1
00000000006ecd60	ldp	x29, x30, [sp, #0x160]
00000000006ecd64	ldp	x20, x19, [sp, #0x150]
00000000006ecd68	ldp	x22, x21, [sp, #0x140]
00000000006ecd6c	add	sp, sp, #0x170
00000000006ecd70	ret
00000000006ecd74	mov	x19, x0
00000000006ecd78	ldrsb	w8, [sp, #0x1f]
00000000006ecd7c	tbz	w8, #0x1f, 0x6ecd90
00000000006ecd80	ldr	x0, [sp, #0x8]
00000000006ecd84	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006ecd88	b	0x6ecd90
00000000006ecd8c	mov	x19, x0
00000000006ecd90	ldrsb	w8, [sp, #0x37]
00000000006ecd94	tbz	w8, #0x1f, 0x6ecdac
00000000006ecd98	ldr	x0, [sp, #0x20]
00000000006ecd9c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006ecda0	b	0x6ecdac
00000000006ecda4	b	0x6ecda8
00000000006ecda8	mov	x19, x0
00000000006ecdac	add	x0, sp, #0x38
00000000006ecdb0	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000006ecdb4	mov	x0, x19
00000000006ecdb8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CcMoleculeGenerator::SetDefaultEnhancedStereochemistry(bool)`

- **符号原名**：`__ZN19CcMoleculeGenerator33SetDefaultEnhancedStereochemistryEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：88 行

```asm
00000000006efe88	stp	d9, d8, [sp, #-0x50]!
00000000006efe8c	stp	x24, x23, [sp, #0x10]
00000000006efe90	stp	x22, x21, [sp, #0x20]
00000000006efe94	stp	x20, x19, [sp, #0x30]
00000000006efe98	stp	x29, x30, [sp, #0x40]
00000000006efe9c	add	x29, sp, #0x40
00000000006efea0	mov	x20, x1
00000000006efea4	mov	x19, x0
00000000006efea8	ldr	x0, [x0, #0x8]
00000000006efeac	bl	__ZNK10MDLConnTab10GetVersionEv
00000000006efeb0	mov	x21, x0
00000000006efeb4	ldr	x0, [x19, #0x8]
00000000006efeb8	bl	__ZNK10MDLConnTab10GetVersionEv
00000000006efebc	mov	x8, x0
00000000006efec0	ldr	x0, [x19, #0x8]
00000000006efec4	ldr	w9, [x0, #0x174]
00000000006efec8	cmp	w9, #0x4
00000000006efecc	b.ne	0x6efed8
00000000006efed0	mov	w22, #0x1
00000000006efed4	b	0x6efee4
00000000006efed8	ldr	w9, [x0, #0x178]
00000000006efedc	cmp	w9, #0x3
00000000006efee0	cset	w22, eq
00000000006efee4	cmp	w8, #0x2
00000000006efee8	cset	w23, eq
00000000006efeec	cmp	w21, #0x1
00000000006efef0	cset	w21, eq
00000000006efef4	ldr	x8, [x0]
00000000006efef8	ldr	x8, [x8, #0x40]
00000000006efefc	blr	x8
00000000006eff00	orr	w8, w0, w22
00000000006eff04	eor	w9, w8, #0x1
00000000006eff08	and	w9, w21, w9
00000000006eff0c	orr	w8, w8, w20
00000000006eff10	eor	w8, w8, #0x1
00000000006eff14	and	w10, w23, w8
00000000006eff18	ldrb	w8, [x19, #0x40]
00000000006eff1c	tst	w8, #0x4
00000000006eff20	cset	w8, eq
00000000006eff24	orr	w21, w9, w10
00000000006eff28	tbnz	w21, #0x0, 0x6eff3c
00000000006eff2c	eor	w9, w22, #0x1
00000000006eff30	and	w8, w0, w8
00000000006eff34	and	w8, w8, w9
00000000006eff38	cbz	w8, 0x6effd0
00000000006eff3c	ldr	x0, [x19]
00000000006eff40	ldr	x8, [x0]
00000000006eff44	ldr	x8, [x8, #0x138]
00000000006eff48	blr	x8
00000000006eff4c	cmp	w0, #0x1
00000000006eff50	b.lt	0x6effd0
00000000006eff54	mov	w20, #0x0
00000000006eff58	adrp	x8, 635 ; 0x96a000
00000000006eff5c	ldr	d8, [x8, #0x578]
00000000006eff60	mov	w22, #0x2
00000000006eff64	ldr	x0, [x19]
00000000006eff68	ldr	x8, [x0]
00000000006eff6c	ldr	x8, [x8, #0x1a0]
00000000006eff70	mov	x1, x20
00000000006eff74	blr	x8
00000000006eff78	ldr	w8, [x0, #0x20]
00000000006eff7c	sub	w8, w8, #0x1
00000000006eff80	cmp	w8, #0x1
00000000006eff84	b.hi	0x6effb4
00000000006eff88	ldr	w1, [x0, #0x14]
00000000006eff8c	ldr	x0, [x19]
00000000006eff90	ldr	x8, [x0]
00000000006eff94	ldr	x8, [x8, #0x190]
00000000006eff98	blr	x8
00000000006eff9c	ldr	w8, [x0, #0x40]
00000000006effa0	cbnz	w8, 0x6effb4
00000000006effa4	cbz	w21, 0x6effb0
00000000006effa8	str	d8, [x0, #0x40]
00000000006effac	b	0x6effb4
00000000006effb0	str	w22, [x0, #0x40]
00000000006effb4	add	w20, w20, #0x1
00000000006effb8	ldr	x0, [x19]
00000000006effbc	ldr	x8, [x0]
00000000006effc0	ldr	x8, [x8, #0x138]
00000000006effc4	blr	x8
00000000006effc8	cmp	w20, w0
00000000006effcc	b.lt	0x6eff64
00000000006effd0	ldp	x29, x30, [sp, #0x40]
00000000006effd4	ldp	x20, x19, [sp, #0x30]
00000000006effd8	ldp	x22, x21, [sp, #0x20]
00000000006effdc	ldp	x24, x23, [sp, #0x10]
00000000006effe0	ldp	d9, d8, [sp], #0x50
00000000006effe4	ret
```

### `CcMoleculeGenerator::ProcessGroupAbbreviations()`

- **符号原名**：`__ZN19CcMoleculeGenerator25ProcessGroupAbbreviationsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：86 行

```asm
00000000006effe8	stp	x26, x25, [sp, #-0x50]!
00000000006effec	stp	x24, x23, [sp, #0x10]
00000000006efff0	stp	x22, x21, [sp, #0x20]
00000000006efff4	stp	x20, x19, [sp, #0x30]
00000000006efff8	stp	x29, x30, [sp, #0x40]
00000000006efffc	add	x29, sp, #0x40
00000000006f0000	ldrb	w8, [x0, #0x41]
00000000006f0004	tbz	w8, #0x0, 0x6f0128
00000000006f0008	mov	x19, x0
00000000006f000c	ldr	x8, [x0, #0x8]
00000000006f0010	ldp	x21, x8, [x8, #0xc8]
00000000006f0014	cmp	x21, x8
00000000006f0018	b.eq	0x6f0128
00000000006f001c	mov	w22, #0x38
00000000006f0020	mov	w23, #0xe8
00000000006f0024	mov	w24, #0xe5
00000000006f0028	ldr	w8, [x21, #0x4]
00000000006f002c	cmn	w8, #0x1
00000000006f0030	b.eq	0x6f0084
00000000006f0034	ldr	w1, [x21]
00000000006f0038	mov	x0, x19
00000000006f003c	bl	__ZNK19CcMoleculeGenerator11GetCcAtomNoEi
00000000006f0040	cmn	w0, #0x1
00000000006f0044	b.eq	0x6f0114
00000000006f0048	ldr	x0, [x19]
00000000006f004c	mov	w1, #0x20
00000000006f0050	mov	w2, #0x10
00000000006f0054	mov	w3, #0x0
00000000006f0058	mov	x4, #0x0
00000000006f005c	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000006f0060	mov	x20, x0
00000000006f0064	ldr	w1, [x21]
00000000006f0068	mov	x0, x19
00000000006f006c	bl	__ZNK19CcMoleculeGenerator11GetCcAtomNoEi
00000000006f0070	ldr	x8, [x20, #0x38]
00000000006f0074	smull	x9, w0, w22
00000000006f0078	ldr	w8, [x8, x9]
00000000006f007c	cmp	w8, #0x1
00000000006f0080	b.ne	0x6f0114
00000000006f0084	ldr	x20, [x19]
00000000006f0088	ldr	w1, [x21]
00000000006f008c	mov	x0, x19
00000000006f0090	bl	__ZNK19CcMoleculeGenerator11GetCcAtomNoEi
00000000006f0094	mov	x1, x0
00000000006f0098	ldr	x8, [x20]
00000000006f009c	ldr	x8, [x8, #0x190]
00000000006f00a0	mov	x0, x20
00000000006f00a4	blr	x8
00000000006f00a8	add	x1, x21, #0x8
00000000006f00ac	bl	__ZN6ccAtom8SetLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006f00b0	ldr	x0, [x19]
00000000006f00b4	mov	w1, #0x20
00000000006f00b8	mov	w2, #0x10
00000000006f00bc	mov	w3, #0x0
00000000006f00c0	mov	x4, #0x0
00000000006f00c4	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000006f00c8	mov	x20, x0
00000000006f00cc	ldr	w1, [x21]
00000000006f00d0	mov	x0, x19
00000000006f00d4	bl	__ZNK19CcMoleculeGenerator11GetCcAtomNoEi
00000000006f00d8	ldr	x8, [x20, #0x38]
00000000006f00dc	smull	x9, w0, w22
00000000006f00e0	ldr	w8, [x8, x9]
00000000006f00e4	cmp	w8, #0x0
00000000006f00e8	csel	w25, w24, w23, gt
00000000006f00ec	ldr	x20, [x19]
00000000006f00f0	ldr	w1, [x21]
00000000006f00f4	mov	x0, x19
00000000006f00f8	bl	__ZNK19CcMoleculeGenerator11GetCcAtomNoEi
00000000006f00fc	mov	x1, x0
00000000006f0100	ldr	x8, [x20]
00000000006f0104	ldr	x8, [x8, #0x190]
00000000006f0108	mov	x0, x20
00000000006f010c	blr	x8
00000000006f0110	str	w25, [x0, #0x14]
00000000006f0114	add	x21, x21, #0x20
00000000006f0118	ldr	x8, [x19, #0x8]
00000000006f011c	ldr	x8, [x8, #0xd0]
00000000006f0120	cmp	x21, x8
00000000006f0124	b.ne	0x6f0028
00000000006f0128	ldp	x29, x30, [sp, #0x40]
00000000006f012c	ldp	x20, x19, [sp, #0x30]
00000000006f0130	ldp	x22, x21, [sp, #0x20]
00000000006f0134	ldp	x24, x23, [sp, #0x10]
00000000006f0138	ldp	x26, x25, [sp], #0x50
00000000006f013c	ret
```

### `CcMoleculeGenerator::CcMoleculeGenerator(MDLConnTab const&, int, ccMolecule*)`

- **符号原名**：`__ZN19CcMoleculeGeneratorC2ERK10MDLConnTabiP10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：65 行

```asm
00000000006f5eb4	stp	x24, x23, [sp, #-0x40]!
00000000006f5eb8	stp	x22, x21, [sp, #0x10]
00000000006f5ebc	stp	x20, x19, [sp, #0x20]
00000000006f5ec0	stp	x29, x30, [sp, #0x30]
00000000006f5ec4	add	x29, sp, #0x30
00000000006f5ec8	mov	x21, x2
00000000006f5ecc	mov	x22, x1
00000000006f5ed0	mov	x19, x0
00000000006f5ed4	stp	x3, x1, [x0]
00000000006f5ed8	add	x20, x0, #0x10
00000000006f5edc	mov	x0, x1
00000000006f5ee0	bl	__ZNK10MDLConnTab5AtomsEv
00000000006f5ee4	ldp	x9, x8, [x0]
00000000006f5ee8	sub	x8, x8, x9
00000000006f5eec	asr	x8, x8, #3
00000000006f5ef0	mov	x9, #0x1bad
00000000006f5ef4	movk	x9, #0x914c, lsl #16
00000000006f5ef8	movk	x9, #0xbacf, lsl #32
00000000006f5efc	movk	x9, #0x14c1, lsl #48
00000000006f5f00	mov	x23, #0x1
00000000006f5f04	madd	x1, x8, x9, x23
00000000006f5f08	adrp	x2, 629 ; 0x96a000
00000000006f5f0c	add	x2, x2, #0x500
00000000006f5f10	mov	x0, x20
00000000006f5f14	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2EmRKi
00000000006f5f18	mov	x0, x22
00000000006f5f1c	bl	__ZNK10MDLConnTab5BondsEv
00000000006f5f20	add	x22, x19, #0x28
00000000006f5f24	ldp	x9, x8, [x0]
00000000006f5f28	sub	x8, x8, x9
00000000006f5f2c	asr	x8, x8, #4
00000000006f5f30	mov	x9, #-0x3333333333333334
00000000006f5f34	movk	x9, #0xcccd
00000000006f5f38	madd	x1, x8, x9, x23
00000000006f5f3c	adrp	x2, 629 ; 0x96a000
00000000006f5f40	add	x2, x2, #0x500
00000000006f5f44	mov	x0, x22
00000000006f5f48	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2EmRKi
00000000006f5f4c	str	w21, [x19, #0x40]
00000000006f5f50	add	x0, x19, #0x48
00000000006f5f54	mov	w1, #-0x1
00000000006f5f58	bl	__ZN5ccSetC1Ei
00000000006f5f5c	str	xzr, [x19, #0xb0]
00000000006f5f60	mov	x8, x19
00000000006f5f64	str	xzr, [x8, #0xa8]!
00000000006f5f68	str	x8, [x19, #0xa0]
00000000006f5f6c	mov	x0, x19
00000000006f5f70	ldp	x29, x30, [sp, #0x30]
00000000006f5f74	ldp	x20, x19, [sp, #0x20]
00000000006f5f78	ldp	x22, x21, [sp, #0x10]
00000000006f5f7c	ldp	x24, x23, [sp], #0x40
00000000006f5f80	ret
00000000006f5f84	mov	x21, x0
00000000006f5f88	ldr	x0, [x22]
00000000006f5f8c	cbz	x0, 0x6f5fa0
00000000006f5f90	str	x0, [x19, #0x30]
00000000006f5f94	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f5f98	b	0x6f5fa0
00000000006f5f9c	mov	x21, x0
00000000006f5fa0	ldr	x0, [x20]
00000000006f5fa4	cbz	x0, 0x6f5fb0
00000000006f5fa8	str	x0, [x19, #0x18]
00000000006f5fac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f5fb0	mov	x0, x21
00000000006f5fb4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CcMoleculeGenerator::ValidateHydrogenCounts()`

- **符号原名**：`__ZN19CcMoleculeGenerator22ValidateHydrogenCountsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：59 行

```asm
00000000006ef9f0	stp	x26, x25, [sp, #-0x50]!
00000000006ef9f4	stp	x24, x23, [sp, #0x10]
00000000006ef9f8	stp	x22, x21, [sp, #0x20]
00000000006ef9fc	stp	x20, x19, [sp, #0x30]
00000000006efa00	stp	x29, x30, [sp, #0x40]
00000000006efa04	add	x29, sp, #0x40
00000000006efa08	mov	x19, x0
00000000006efa0c	ldr	x0, [x0, #0x8]
00000000006efa10	bl	__ZNK10MDLConnTab5AtomsEv
00000000006efa14	ldr	x22, [x0]
00000000006efa18	ldr	x0, [x19, #0x8]
00000000006efa1c	bl	__ZNK10MDLConnTab5AtomsEv
00000000006efa20	ldr	x8, [x0, #0x8]
00000000006efa24	cmp	x22, x8
00000000006efa28	b.eq	0x6efac4
00000000006efa2c	mov	w23, #0x0
00000000006efa30	mov	w24, #0x1bad
00000000006efa34	movk	w24, #0x914c, lsl #16
00000000006efa38	mov	x25, x22
00000000006efa3c	ldr	w8, [x25, #0x48]
00000000006efa40	cmn	w8, #0x1
00000000006efa44	b.eq	0x6efa80
00000000006efa48	ldr	x0, [x19, #0x8]
00000000006efa4c	bl	__ZNK10MDLConnTab5AtomsEv
00000000006efa50	ldr	x8, [x0]
00000000006efa54	sub	x8, x22, x8
00000000006efa58	lsr	x8, x8, #3
00000000006efa5c	mul	w20, w8, w24
00000000006efa60	ldr	w21, [x25, #0x48]
00000000006efa64	ldr	x0, [x19]
00000000006efa68	bl	__ZNK10ccMolecule14GetValenceInfoEv
00000000006efa6c	ldr	x1, [x19]
00000000006efa70	mov	x2, x20
00000000006efa74	mov	x3, x21
00000000006efa78	bl	__ZNK5ccVal42SetValenceOverrideForImplicitHydrogenCountEP10ccMoleculeii
00000000006efa7c	orr	w23, w23, w0
00000000006efa80	add	x25, x25, #0x128
00000000006efa84	ldr	x0, [x19, #0x8]
00000000006efa88	bl	__ZNK10MDLConnTab5AtomsEv
00000000006efa8c	ldr	x8, [x0, #0x8]
00000000006efa90	add	x22, x22, #0x128
00000000006efa94	cmp	x25, x8
00000000006efa98	b.ne	0x6efa3c
00000000006efa9c	tbz	w23, #0x0, 0x6efac4
00000000006efaa0	ldr	x0, [x19]
00000000006efaa4	ldr	x8, [x0]
00000000006efaa8	ldr	x1, [x8, #0x28]
00000000006efaac	ldp	x29, x30, [sp, #0x40]
00000000006efab0	ldp	x20, x19, [sp, #0x30]
00000000006efab4	ldp	x22, x21, [sp, #0x20]
00000000006efab8	ldp	x24, x23, [sp, #0x10]
00000000006efabc	ldp	x26, x25, [sp], #0x50
00000000006efac0	br	x1
00000000006efac4	ldp	x29, x30, [sp, #0x40]
00000000006efac8	ldp	x20, x19, [sp, #0x30]
00000000006efacc	ldp	x22, x21, [sp, #0x20]
00000000006efad0	ldp	x24, x23, [sp, #0x10]
00000000006efad4	ldp	x26, x25, [sp], #0x50
00000000006efad8	ret
```

### `CcMoleculeGenerator::NoteIgnoredParentAtoms(std::__1::vector<MDLConnTabSGroup, std::__1::allocator<MDLConnTabSGroup>> const&)`

- **符号原名**：`__ZN19CcMoleculeGenerator22NoteIgnoredParentAtomsERKNSt3__16vectorI16MDLConnTabSGroupNS0_9allocatorIS2_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：51 行

```asm
00000000006eeb30	stp	x22, x21, [sp, #-0x30]!
00000000006eeb34	stp	x20, x19, [sp, #0x10]
00000000006eeb38	stp	x29, x30, [sp, #0x20]
00000000006eeb3c	add	x29, sp, #0x20
00000000006eeb40	ldrb	w8, [x0, #0x41]
00000000006eeb44	tbnz	w8, #0x1, 0x6eebec
00000000006eeb48	mov	x19, x1
00000000006eeb4c	ldp	x21, x10, [x1]
00000000006eeb50	cmp	x21, x10
00000000006eeb54	b.eq	0x6eebec
00000000006eeb58	add	x20, x0, #0xa0
00000000006eeb5c	ldr	w8, [x21, #0x8]
00000000006eeb60	cmp	w8, #0x1
00000000006eeb64	b.ne	0x6eebe0
00000000006eeb68	ldp	x8, x9, [x21, #0x50]
00000000006eeb6c	cmp	x8, x9
00000000006eeb70	b.eq	0x6eebe0
00000000006eeb74	ldp	x9, x8, [x21, #0x20]
00000000006eeb78	cmp	x8, x9
00000000006eeb7c	b.eq	0x6eebe0
00000000006eeb80	mov	x22, #0x0
00000000006eeb84	ldp	x11, x10, [x21, #0x50]
00000000006eeb88	add	x1, x9, x22, lsl #2
00000000006eeb8c	cmp	x11, x10
00000000006eeb90	b.eq	0x6eebb4
00000000006eeb94	ldr	w12, [x1]
00000000006eeb98	ldr	w13, [x11]
00000000006eeb9c	cmp	w13, w12
00000000006eeba0	b.eq	0x6eebb4
00000000006eeba4	add	x11, x11, #0x4
00000000006eeba8	cmp	x11, x10
00000000006eebac	b.ne	0x6eeb98
00000000006eebb0	mov	x11, x10
00000000006eebb4	cmp	x11, x10
00000000006eebb8	b.ne	0x6eebcc
00000000006eebbc	mov	x0, x20
00000000006eebc0	mov	x2, x1
00000000006eebc4	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
00000000006eebc8	ldp	x9, x8, [x21, #0x20]
00000000006eebcc	add	x22, x22, #0x1
00000000006eebd0	sub	x10, x8, x9
00000000006eebd4	cmp	x22, x10, asr #2
00000000006eebd8	b.lo	0x6eeb84
00000000006eebdc	ldr	x10, [x19, #0x8]
00000000006eebe0	add	x21, x21, #0x1b8
00000000006eebe4	cmp	x21, x10
00000000006eebe8	b.ne	0x6eeb5c
00000000006eebec	ldp	x29, x30, [sp, #0x20]
00000000006eebf0	ldp	x20, x19, [sp, #0x10]
00000000006eebf4	ldp	x22, x21, [sp], #0x30
00000000006eebf8	ret
```

### `CcMoleculeGenerator::ValidateValences()`

- **符号原名**：`__ZN19CcMoleculeGenerator16ValidateValencesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：50 行

```asm
00000000006ef928	stp	x22, x21, [sp, #-0x30]!
00000000006ef92c	stp	x20, x19, [sp, #0x10]
00000000006ef930	stp	x29, x30, [sp, #0x20]
00000000006ef934	add	x29, sp, #0x20
00000000006ef938	mov	x19, x0
00000000006ef93c	ldr	x0, [x0]
00000000006ef940	ldr	x8, [x0]
00000000006ef944	ldr	x8, [x8, #0x130]
00000000006ef948	blr	x8
00000000006ef94c	cmp	w0, #0x1
00000000006ef950	b.lt	0x6ef9e0
00000000006ef954	mov	x20, #0x0
00000000006ef958	ldr	x0, [x19]
00000000006ef95c	bl	__ZNK10ccMolecule14GetValenceInfoEv
00000000006ef960	ldr	x8, [x0, #0x30]
00000000006ef964	ldr	w21, [x8, x20, lsl #2]
00000000006ef968	ldr	x0, [x19]
00000000006ef96c	ldr	x8, [x0]
00000000006ef970	ldr	x8, [x8, #0x190]
00000000006ef974	mov	x1, x20
00000000006ef978	blr	x8
00000000006ef97c	ldr	w8, [x0, #0x3c]
00000000006ef980	cmp	w8, #0x1
00000000006ef984	b.lt	0x6ef9c4
00000000006ef988	ldr	x0, [x19]
00000000006ef98c	ldr	x8, [x0]
00000000006ef990	ldr	x8, [x8, #0x190]
00000000006ef994	mov	x1, x20
00000000006ef998	blr	x8
00000000006ef99c	ldr	w8, [x0, #0x3c]
00000000006ef9a0	cmp	w8, w21
00000000006ef9a4	b.gt	0x6ef9c4
00000000006ef9a8	ldr	x0, [x19]
00000000006ef9ac	ldr	x8, [x0]
00000000006ef9b0	ldr	x8, [x8, #0x190]
00000000006ef9b4	mov	x1, x20
00000000006ef9b8	blr	x8
00000000006ef9bc	add	w8, w21, #0x1
00000000006ef9c0	str	w8, [x0, #0x3c]
00000000006ef9c4	add	x20, x20, #0x1
00000000006ef9c8	ldr	x0, [x19]
00000000006ef9cc	ldr	x8, [x0]
00000000006ef9d0	ldr	x8, [x8, #0x130]
00000000006ef9d4	blr	x8
00000000006ef9d8	cmp	x20, w0, sxtw
00000000006ef9dc	b.lt	0x6ef958
00000000006ef9e0	ldp	x29, x30, [sp, #0x20]
00000000006ef9e4	ldp	x20, x19, [sp, #0x10]
00000000006ef9e8	ldp	x22, x21, [sp], #0x30
00000000006ef9ec	ret
```

### `CcMoleculeGenerator::ConvertRingMemAsDrawn()`

- **符号原名**：`__ZN19CcMoleculeGenerator21ConvertRingMemAsDrawnEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：41 行

```asm
00000000006ef884	stp	x22, x21, [sp, #-0x30]!
00000000006ef888	stp	x20, x19, [sp, #0x10]
00000000006ef88c	stp	x29, x30, [sp, #0x20]
00000000006ef890	add	x29, sp, #0x20
00000000006ef894	mov	x19, x0
00000000006ef898	add	x20, x0, #0x48
00000000006ef89c	mov	x0, x20
00000000006ef8a0	mov	w1, #-0x1
00000000006ef8a4	bl	__ZNK5ccSet7NextMemEi
00000000006ef8a8	cmn	w0, #0x1
00000000006ef8ac	b.eq	0x6ef918
00000000006ef8b0	mov	x21, x0
00000000006ef8b4	ldr	x0, [x19]
00000000006ef8b8	bl	__ZNK10ccMolecule12GetAlphaSetsEv
00000000006ef8bc	add	x0, x0, #0x70
00000000006ef8c0	mov	x1, x21
00000000006ef8c4	bl	__ZNK10ccSetArrayixEi
00000000006ef8c8	mov	x22, x0
00000000006ef8cc	ldr	x0, [x19]
00000000006ef8d0	mov	w1, #0x0
00000000006ef8d4	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000006ef8d8	add	x1, x0, #0x4c0
00000000006ef8dc	mov	x0, x22
00000000006ef8e0	bl	__ZNK5ccSet16IntersectionSizeERKS_
00000000006ef8e4	mov	x22, x0
00000000006ef8e8	ldr	x0, [x19]
00000000006ef8ec	ldr	x8, [x0]
00000000006ef8f0	ldr	x8, [x8, #0x190]
00000000006ef8f4	mov	x1, x21
00000000006ef8f8	blr	x8
00000000006ef8fc	stp	w22, w22, [x0, #0x64]
00000000006ef900	mov	x0, x20
00000000006ef904	mov	x1, x21
00000000006ef908	bl	__ZNK5ccSet7NextMemEi
00000000006ef90c	mov	x21, x0
00000000006ef910	cmn	w0, #0x1
00000000006ef914	b.ne	0x6ef8b4
00000000006ef918	ldp	x29, x30, [sp, #0x20]
00000000006ef91c	ldp	x20, x19, [sp, #0x10]
00000000006ef920	ldp	x22, x21, [sp], #0x30
00000000006ef924	ret
```

### `CcMoleculeGenerator::operator()(MDLConnTabSGroup const&)`

- **符号原名**：`__ZN19CcMoleculeGeneratorclERK16MDLConnTabSGroup`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：38 行

```asm
00000000006ed0f4	stp	x22, x21, [sp, #-0x30]!
00000000006ed0f8	stp	x20, x19, [sp, #0x10]
00000000006ed0fc	stp	x29, x30, [sp, #0x20]
00000000006ed100	add	x29, sp, #0x20
00000000006ed104	ldr	w8, [x1, #0x8]
00000000006ed108	cbnz	w8, 0x6ed168
00000000006ed10c	mov	x19, x1
00000000006ed110	ldp	x8, x11, [x1, #0x20]
00000000006ed114	ldp	x9, x10, [x1, #0x38]
00000000006ed118	cmp	x8, x11
00000000006ed11c	ccmp	x9, x10, #0x0, eq
00000000006ed120	b.eq	0x6ed168
00000000006ed124	mov	x20, x0
00000000006ed128	ldr	x0, [x0, #0x8]
00000000006ed12c	cmp	x9, x10
00000000006ed130	b.eq	0x6ed178
00000000006ed134	ldr	w1, [x9]
00000000006ed138	bl	__ZNK10MDLConnTab4BondEi
00000000006ed13c	mov	x21, x0
00000000006ed140	ldr	x20, [x20, #0x8]
00000000006ed144	ldr	w1, [x21, #0x4]!
00000000006ed148	mov	x0, x19
00000000006ed14c	bl	__ZNK16MDLConnTabSGroup12ContainsAtomEi
00000000006ed150	add	x8, x21, #0x4
00000000006ed154	cmp	w0, #0x0
00000000006ed158	csel	x8, x21, x8, ne
00000000006ed15c	ldr	w1, [x8]
00000000006ed160	mov	x0, x20
00000000006ed164	b	0x6ed17c
00000000006ed168	ldp	x29, x30, [sp, #0x20]
00000000006ed16c	ldp	x20, x19, [sp, #0x10]
00000000006ed170	ldp	x22, x21, [sp], #0x30
00000000006ed174	ret
00000000006ed178	ldr	w1, [x8]
00000000006ed17c	ldp	x29, x30, [sp, #0x20]
00000000006ed180	ldp	x20, x19, [sp, #0x10]
00000000006ed184	ldp	x22, x21, [sp], #0x30
00000000006ed188	b	__ZNK10MDLConnTab4AtomEi
```

### `CcMoleculeGenerator::~CcMoleculeGenerator()`

- **符号原名**：`__ZN19CcMoleculeGeneratorD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
00000000006f03dc	stp	x20, x19, [sp, #-0x20]!
00000000006f03e0	stp	x29, x30, [sp, #0x10]
00000000006f03e4	add	x29, sp, #0x10
00000000006f03e8	mov	x19, x0
00000000006f03ec	add	x0, x0, #0xa0
00000000006f03f0	ldr	x1, [x19, #0xa8]
00000000006f03f4	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000006f03f8	add	x0, x19, #0x48
00000000006f03fc	bl	__ZN5ccSetD1Ev
00000000006f0400	ldr	x0, [x19, #0x28]
00000000006f0404	cbz	x0, 0x6f0410
00000000006f0408	str	x0, [x19, #0x30]
00000000006f040c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f0410	ldr	x0, [x19, #0x10]
00000000006f0414	cbz	x0, 0x6f0420
00000000006f0418	str	x0, [x19, #0x18]
00000000006f041c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f0420	mov	x0, x19
00000000006f0424	ldp	x29, x30, [sp, #0x10]
00000000006f0428	ldp	x20, x19, [sp], #0x20
00000000006f042c	ret
```

