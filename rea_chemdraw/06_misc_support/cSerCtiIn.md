# 类反汇编规范：`cSerCtiIn`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：47

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `cSerCtiIn::cSerCtiIn(std::__1::vector<unsigned char, std::__1::allocator<unsigned char>> const&, bool, unsigned short, unsigned int, bool, ccErr**)` | 1 | Trivial/Inline |
| `cSerCtiIn::cSerCtiIn(char const*)` | 1 | Trivial/Inline |
| `cSerCtiIn::Reinitialize(std::__1::vector<unsigned char, std::__1::allocator<unsigned char>> const&, bool, unsigned short, unsigned int, bool, ccErr**)` | 67 | Complex |
| `cSerCtiIn::RenderMolecule(bool, ccErr**) const` | 73 | Complex |
| `cSerCtiIn::RenderAbas(ccAbasTargetInfo&, ccErr**) const` | 49 | Complex |
| `cSerCtiIn::LooksLikeCanonicalCode(char const*)` | 167 | Complex |
| `cSerCtiIn::Dump() const` | 367 | Complex |
| `cSerCtiIn::cSerCtiIn(std::__1::vector<unsigned char, std::__1::allocator<unsigned char>> const&, bool, unsigned short, unsigned int, bool, ccErr**)` | 73 | Complex |
| `cSerCtiIn::ProcessBinary(ccErr**)` | 51 | Complex |
| `cSerCtiIn::cSerCtiIn(char const*)` | 82 | Complex |
| `cSerCtiIn::Text_to_Intermediary()` | 235 | Complex |
| `cSerCtiIn::TH_ParseTextualHeader(char const*, int&, ccErr**)` | 119 | Complex |
| `cSerCtiIn::BM_Load_ReactionTopology(ccStreamUnpacker&) const` | 317 | Complex |
| `cSerCtiIn::BM_Read_LeadGlob(ccStreamUnpacker&, ccMolecule*, ccAbasTargetInfo*, std::__1::vector<ccMolFlags, std::__1::allocator<ccMolFlags>>*) const` | 129 | Complex |
| `cSerCtiIn::Load_Interm_Comp_From_Binary(ccStreamUnpacker&, cSerCtiBase::Region const&, ccVecWithBitCount&)` | 47 | Complex |
| `cSerCtiIn::BM_DecodeFragment(ccStreamUnpacker&, ccMolecule*, ccAbasTargetInfo*, std::__1::vector<unsigned short, std::__1::allocator<unsigned short>>&, int, ccErr**) const` | 445 | Complex |
| `cSerCtiIn::BM_ReadOriginalAbNum_NonCanonical(ccStreamUnpacker&, int) const` | 259 | Complex |
| `cSerCtiIn::BM_CanonicalIndex_F_to_AtomNum(int) const` | 25 | Medium |
| `cSerCtiIn::BM_CanonicalIndex_F_to_BondNum(int) const` | 25 | Medium |
| `cSerCtiIn::BM_ReadBond(ccStreamUnpacker&, ccMolecule*, ccAbasTargetInfo*, int, ccErr**) const` | 242 | Complex |
| `cSerCtiIn::BM_ReadAtom(ccStreamUnpacker&, ccMolecule*, ccAbasTargetInfo*, int, std::__1::vector<unsigned short, std::__1::allocator<unsigned short>>&, bool, ccErr**) const` | 812 | Complex |
| `cSerCtiIn::BM_ReadTautomericInfo(ccStreamUnpacker&, int, ccMolecule*, ccAbasTargetInfo*, ccErr**) const` | 125 | Complex |
| `cSerCtiIn::BM_ReadCoordinates(ccStreamUnpacker&, ccMolecule*, ccAbasTargetInfo*, ccErr**) const` | 85 | Complex |
| `cSerCtiIn::BM_Read_CrossFragmentProperties(ccStreamUnpacker&, ccMoleculeOrReaction*, ccAbasTargetInfo*, bool, ccErr**) const` | 405 | Complex |
| `cSerCtiIn::BM_CanonicalIndex_W_or_F_to_AtomNum(int, bool) const` | 29 | Medium |
| `cSerCtiIn::BM_CanonicalIndex_W_or_F_to_AtomNum(ccSet const&, bool) const` | 42 | Complex |
| `cSerCtiIn::BM_CanonicalIndex_W_or_F_to_BondNum(int, bool) const` | 29 | Medium |
| `cSerCtiIn::BM_CanonicalIndex_W_or_F_to_BondNum(ccSet const&, bool) const` | 42 | Complex |
| `cSerCtiIn::BM_CanonicalIndex_W_Atom_to_Mol(int) const` | 25 | Medium |
| `cSerCtiIn::BM_CanonicalIndex_W_Bond_to_Mol(int) const` | 25 | Medium |
| `cSerCtiIn::BM_Read_TrailGlob_ReactionInfo(ccStreamUnpacker&, ccMoleculeOrReaction*, ccAbasTargetInfo*, ccErr**) const` | 675 | Complex |
| `cSerCtiIn::BM_LoadAtomType(ccStreamUnpacker&, int&, int&) const` | 44 | Complex |
| `cSerCtiIn::BM_ReadSuperatom(ccStreamUnpacker&, ccSuperatom&, bool, ccErr**) const` | 180 | Complex |
| `cSerCtiIn::BM_ReadBondOrder(ccStreamUnpacker&, ccBondCode&, ccErr**) const` | 55 | Complex |
| `cSerCtiIn::BM_ReadGeom3d(ccStreamUnpacker&, ccGeom3d&, bool, ccErr**) const` | 136 | Complex |
| `cSerCtiIn::BM_ReadOneConstraint(ccStreamUnpacker&, ccMoleculeOrReaction*, ccAbasTargetInfo*, bool, ccErr**) const` | 200 | Complex |
| `cSerCtiIn::BM_ReadOneMoleculeProperty(ccStreamUnpacker&, ccMoleculeProperty*, ccMoleculeOrReaction*, ccAbasTargetInfo*, bool, ccErr**) const` | 431 | Complex |
| `cSerCtiIn::BM_Read_TrailGlob(ccStreamUnpacker&, ccMoleculeOrReaction*, ccAbasTargetInfo*, ccErr**) const` | 60 | Complex |
| `cSerCtiIn::BM_ReadRGroupTable(ccStreamUnpacker&, ccRGroupTable&) const` | 151 | Complex |
| `cSerCtiIn::BM_ReadRGroup(ccStreamUnpacker&, ccRGroup&) const` | 58 | Complex |
| `cSerCtiIn::BM_Binary_to_Structure_cc(ccMoleculeOrReaction*&, bool, ccErr**) const` | 1106 | Complex |
| `cSerCtiIn::~cSerCtiIn()` | 1 | Trivial/Inline |
| `cSerCtiIn::BM_Binary_to_Structure_abti(ccAbasTargetInfo&, ccErr**) const` | 261 | Complex |
| `cSerCtiIn::~cSerCtiIn()` | 5 | Medium |
| `cSerCtiIn::NumFragments() const` | 2 | Trivial/Inline |
| `cSerCtiIn::SetNumFragments(int)` | 2 | Trivial/Inline |
| `cSerCtiIn::~cSerCtiIn()` | 62 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `cSerCtiIn::BM_Binary_to_Structure_cc(ccMoleculeOrReaction*&, bool, ccErr**) const`

- **符号原名**：`__ZNK9cSerCtiIn25BM_Binary_to_Structure_ccERP20ccMoleculeOrReactionbPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1106 行

```asm
000000000006cc10	stp	x28, x27, [sp, #-0x60]!
000000000006cc14	stp	x26, x25, [sp, #0x10]
000000000006cc18	stp	x24, x23, [sp, #0x20]
000000000006cc1c	stp	x22, x21, [sp, #0x30]
000000000006cc20	stp	x20, x19, [sp, #0x40]
000000000006cc24	stp	x29, x30, [sp, #0x50]
000000000006cc28	add	x29, sp, #0x50
000000000006cc2c	sub	sp, sp, #0x200
000000000006cc30	mov	x23, x3
000000000006cc34	mov	x20, x2
000000000006cc38	str	x1, [sp, #0x28]
000000000006cc3c	mov	x21, x0
000000000006cc40	ldrh	w0, [x0, #0xc]
000000000006cc44	cbz	w0, 0x6cc58
000000000006cc48	mov	w1, #0x66
000000000006cc4c	mov	x2, x23
000000000006cc50	bl	__ZL17CheckVersionErrortcPP5ccErr
000000000006cc54	cbz	w0, 0x6cee0
000000000006cc58	mov	w0, #0x118
000000000006cc5c	bl	0x889298 ; symbol stub for: __Znwm
000000000006cc60	mov	x19, x0
000000000006cc64	bl	__ZN10ccMoleculeC1Ev
000000000006cc68	ldr	x8, [sp, #0x28]
000000000006cc6c	str	x19, [x8]
000000000006cc70	ldr	x1, [x21, #0x190]
000000000006cc74	cbz	x1, 0x6ced8
000000000006cc78	ldp	x8, x9, [x1]
000000000006cc7c	cmp	x8, x9
000000000006cc80	b.eq	0x6ced8
000000000006cc84	add	x25, sp, #0xd8
000000000006cc88	stp	xzr, xzr, [x25, #0x100]
000000000006cc8c	str	xzr, [x25, #0x110]
000000000006cc90	strb	wzr, [x21, #0x1d0]
000000000006cc94	sub	x0, x29, #0xb8
000000000006cc98	mov	w2, #0x0
000000000006cc9c	bl	__ZN16ccStreamUnpackerC1ERKNSt3__16vectorIhNS0_9allocatorIhEEEEb
000000000006cca0	ldr	w1, [x21, #0x88]
000000000006cca4	sub	x0, x29, #0xb8
000000000006cca8	bl	__ZN16ccStreamUnpacker15SetReadPositionEi
000000000006ccac	sub	x1, x29, #0xb8
000000000006ccb0	sub	x4, x29, #0x78
000000000006ccb4	mov	x0, x21
000000000006ccb8	mov	x2, x19
000000000006ccbc	mov	x3, #0x0
000000000006ccc0	bl	__ZNK9cSerCtiIn16BM_Read_LeadGlobER16ccStreamUnpackerP10ccMoleculeP16ccAbasTargetInfoPNSt3__16vectorI10ccMolFlagsNS6_9allocatorIS8_EEEE
000000000006ccc4	ldr	w22, [x21, #0x188]
000000000006ccc8	ldr	w1, [x21, #0x19c]
000000000006cccc	sub	x0, x29, #0xf0
000000000006ccd0	mov	x2, x22
000000000006ccd4	bl	__ZN10ccSetArrayC1Eii
000000000006ccd8	add	x8, sp, #0x148
000000000006ccdc	add	x8, x8, #0x8
000000000006cce0	stp	xzr, xzr, [x25, #0x78]
000000000006cce4	str	x8, [sp, #0x20]
000000000006cce8	str	x8, [x25, #0x70]
000000000006ccec	ldrb	w8, [x21, #0x16]
000000000006ccf0	cbz	w8, 0x6cd08
000000000006ccf4	ldr	x8, [x19]
000000000006ccf8	ldr	x8, [x8, #0x98]
000000000006ccfc	mov	x0, x19
000000000006cd00	mov	w1, #0x1
000000000006cd04	blr	x8
000000000006cd08	add	x0, x21, #0x98
000000000006cd0c	ldrsw	x1, [x21, #0x19c]
000000000006cd10	bl	__ZNSt3__16vectorIN11cSerCtiBase6RegionENS_9allocatorIS2_EEE6resizeEm
000000000006cd14	sxtw	x22, w22
000000000006cd18	ldr	x0, [x21, #0x1b8]
000000000006cd1c	cbz	x0, 0x6cd2c
000000000006cd20	ldr	x8, [x0]
000000000006cd24	ldr	x8, [x8, #0x8]
000000000006cd28	blr	x8
000000000006cd2c	str	xzr, [x21, #0x1b8]
000000000006cd30	mov	w8, #0xffff
000000000006cd34	strh	w8, [sp, #0xd8]
000000000006cd38	add	x0, sp, #0x130
000000000006cd3c	add	x2, sp, #0xd8
000000000006cd40	mov	x1, x22
000000000006cd44	bl	__ZNSt3__16vectorItNS_9allocatorItEEEC2EmRKt
000000000006cd48	stp	x19, x23, [sp, #0x10]
000000000006cd4c	str	w20, [sp, #0xc]
000000000006cd50	ldr	w8, [x21, #0x19c]
000000000006cd54	cmp	w8, #0x1
000000000006cd58	b.lt	0x6cee8
000000000006cd5c	mov	x25, #0x0
000000000006cd60	mov	w24, #0x0
000000000006cd64	ldur	w8, [x29, #-0xa0]
000000000006cd68	ldr	x28, [x21, #0x98]
000000000006cd6c	add	x26, x28, x25, lsl #3
000000000006cd70	str	w8, [x26]
000000000006cd74	ldp	x20, x27, [x21, #0x1d8]
000000000006cd78	ldrh	w8, [x21, #0xc]
000000000006cd7c	cmp	w8, #0x1d
000000000006cd80	b.lo	0x6cdb0
000000000006cd84	ldrb	w8, [x21, #0x15]
000000000006cd88	cbz	w8, 0x6cdb0
000000000006cd8c	sub	x0, x29, #0xb8
000000000006cd90	bl	__ZN16ccStreamUnpacker8_BooleanEv
000000000006cd94	cbz	w0, 0x6cdb0
000000000006cd98	sub	x0, x29, #0xb8
000000000006cd9c	mov	x1, x25
000000000006cda0	mov	w2, #0x3
000000000006cda4	bl	__ZN16ccStreamUnpacker10_CompactlyEjj
000000000006cda8	mov	x22, x0
000000000006cdac	b	0x6cdd8
000000000006cdb0	sub	x1, x29, #0xb8
000000000006cdb4	add	x4, sp, #0x130
000000000006cdb8	mov	x0, x21
000000000006cdbc	mov	x2, x19
000000000006cdc0	mov	x3, #0x0
000000000006cdc4	mov	x5, x25
000000000006cdc8	ldr	x6, [sp, #0x18]
000000000006cdcc	bl	__ZNK9cSerCtiIn17BM_DecodeFragmentER16ccStreamUnpackerP10ccMoleculeP16ccAbasTargetInfoRNSt3__16vectorItNS6_9allocatorItEEEEiPP5ccErr
000000000006cdd0	cbz	w0, 0x6d400
000000000006cdd4	mov	w22, #-0x1
000000000006cdd8	ldrb	w8, [x21, #0x14]
000000000006cddc	cbz	w8, 0x6ceb0
000000000006cde0	cbz	x25, 0x6cdf0
000000000006cde4	ldr	x8, [x21, #0x1a0]
000000000006cde8	ldr	w8, [x8, x25, lsl #2]
000000000006cdec	cbz	w8, 0x6cdf4
000000000006cdf0	add	w24, w24, #0x1
000000000006cdf4	cmn	w22, #0x1
000000000006cdf8	b.eq	0x6ce34
000000000006cdfc	sub	w8, w24, #0x1
000000000006ce00	str	w8, [sp, #0x80]
000000000006ce04	add	x8, sp, #0xd8
000000000006ce08	add	x9, sp, #0x80
000000000006ce0c	str	x9, [x8]
000000000006ce10	add	x0, sp, #0x148
000000000006ce14	add	x1, sp, #0x80
000000000006ce18	add	x3, sp, #0xd8
000000000006ce1c	add	x4, sp, #0x68
000000000006ce20	adrp	x2, 2360 ; 0x9a4000
000000000006ce24	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000006ce28	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000006ce2c	str	w22, [x0, #0x20]
000000000006ce30	b	0x6ceb0
000000000006ce34	ldp	x19, x23, [x21, #0x1d8]
000000000006ce38	sub	w1, w24, #0x1
000000000006ce3c	sub	x0, x29, #0xf0
000000000006ce40	bl	__ZN10ccSetArrayixEi
000000000006ce44	mov	x22, x0
000000000006ce48	sub	x8, x27, x20
000000000006ce4c	lsr	x1, x8, #2
000000000006ce50	sub	x8, x23, x19
000000000006ce54	lsr	x8, x8, #2
000000000006ce58	ldrb	w9, [x21, #0x9]
000000000006ce5c	cbz	w9, 0x6ce74
000000000006ce60	sub	w2, w8, #0x1
000000000006ce64	mov	x0, x22
000000000006ce68	ldr	x19, [sp, #0x10]
000000000006ce6c	bl	__ZN5ccSet9FillRangeEii
000000000006ce70	b	0x6ceb0
000000000006ce74	sub	w20, w8, w1
000000000006ce78	cmp	w20, #0x1
000000000006ce7c	ldr	x19, [sp, #0x10]
000000000006ce80	b.lt	0x6ceb0
000000000006ce84	mov	w27, #0x0
000000000006ce88	mov	x0, x21
000000000006ce8c	mov	x1, x27
000000000006ce90	bl	__ZNK9cSerCtiIn30BM_CanonicalIndex_F_to_AtomNumEi
000000000006ce94	mov	x1, x0
000000000006ce98	mov	x0, x22
000000000006ce9c	mov	w2, #0x1
000000000006cea0	bl	__ZN5ccSet6SetMemEib
000000000006cea4	add	w27, w27, #0x1
000000000006cea8	cmp	w20, w27
000000000006ceac	b.ne	0x6ce88
000000000006ceb0	ldur	w8, [x29, #-0xa0]
000000000006ceb4	ldr	w9, [x26]
000000000006ceb8	sub	w9, w8, w9
000000000006cebc	add	x10, x28, x25, lsl #3
000000000006cec0	str	w9, [x10, #0x4]
000000000006cec4	add	x25, x25, #0x1
000000000006cec8	ldrsw	x9, [x21, #0x19c]
000000000006cecc	cmp	x25, x9
000000000006ced0	b.lt	0x6cd68
000000000006ced4	b	0x6ceec
000000000006ced8	mov	w23, #0x1
000000000006cedc	b	0x6da30
000000000006cee0	mov	w23, #0x0
000000000006cee4	b	0x6da30
000000000006cee8	mov	w24, #0x0
000000000006ceec	mov	x0, x19
000000000006cef0	ldp	x20, x19, [x21, #0x1d8]
000000000006cef4	ldr	x8, [x0]
000000000006cef8	ldr	x8, [x8, #0x130]
000000000006cefc	add	x25, sp, #0xd8
000000000006cf00	blr	x8
000000000006cf04	sub	x8, x19, x20
000000000006cf08	sxtw	x9, w0
000000000006cf0c	cmp	x9, x8, asr #2
000000000006cf10	b.hi	0x6cf38
000000000006cf14	ldp	x20, x19, [x21, #0x1f0]
000000000006cf18	ldr	x0, [sp, #0x10]
000000000006cf1c	ldr	x8, [x0]
000000000006cf20	ldr	x8, [x8, #0x138]
000000000006cf24	blr	x8
000000000006cf28	sub	x8, x19, x20
000000000006cf2c	sxtw	x9, w0
000000000006cf30	cmp	x9, x8, asr #2
000000000006cf34	b.ls	0x6cff4
000000000006cf38	ldr	x19, [sp, #0x10]
000000000006cf3c	ldr	x8, [x19]
000000000006cf40	ldr	x8, [x8, #0x130]
000000000006cf44	mov	x0, x19
000000000006cf48	blr	x8
000000000006cf4c	mov	x1, x0
000000000006cf50	add	x0, sp, #0xd8
000000000006cf54	bl	__ZN5ccSetC1Ei
000000000006cf58	ldr	x8, [x19]
000000000006cf5c	ldr	x8, [x8, #0x138]
000000000006cf60	mov	x0, x19
000000000006cf64	blr	x8
000000000006cf68	mov	x1, x0
000000000006cf6c	add	x0, sp, #0x80
000000000006cf70	bl	__ZN5ccSetC1Ei
000000000006cf74	ldp	x20, x19, [x21, #0x1d8]
000000000006cf78	ldr	x0, [sp, #0x10]
000000000006cf7c	ldr	x8, [x0]
000000000006cf80	ldr	x8, [x8, #0x130]
000000000006cf84	blr	x8
000000000006cf88	sub	x8, x19, x20
000000000006cf8c	lsr	x1, x8, #2
000000000006cf90	sub	w2, w0, #0x1
000000000006cf94	add	x0, sp, #0xd8
000000000006cf98	bl	__ZN5ccSet9FillRangeEii
000000000006cf9c	ldp	x20, x19, [x21, #0x1f0]
000000000006cfa0	ldr	x0, [sp, #0x10]
000000000006cfa4	ldr	x8, [x0]
000000000006cfa8	ldr	x8, [x8, #0x138]
000000000006cfac	blr	x8
000000000006cfb0	sub	x8, x19, x20
000000000006cfb4	lsr	x1, x8, #2
000000000006cfb8	sub	w2, w0, #0x1
000000000006cfbc	add	x0, sp, #0x80
000000000006cfc0	bl	__ZN5ccSet9FillRangeEii
000000000006cfc4	add	x1, sp, #0xd8
000000000006cfc8	add	x2, sp, #0x80
000000000006cfcc	ldr	x0, [sp, #0x10]
000000000006cfd0	mov	w3, #0x1
000000000006cfd4	mov	w4, #0x1
000000000006cfd8	mov	x5, #0x0
000000000006cfdc	mov	x6, #0x0
000000000006cfe0	bl	__ZN10ccMolecule8DeleteABERK5ccSetS2_N20ccMoleculeOrReaction22AdjacentBondsDirectiveENS3_20CompressionDirectiveEPNSt3__16vectorIiNS6_9allocatorIiEEEESB_
000000000006cfe4	add	x0, sp, #0x80
000000000006cfe8	bl	__ZN5ccSetD1Ev
000000000006cfec	add	x0, sp, #0xd8
000000000006cff0	bl	__ZN5ccSetD1Ev
000000000006cff4	ldp	x20, x8, [x25, #0x58]
; ... (truncated 856 instructions)
```

### `cSerCtiIn::BM_ReadAtom(ccStreamUnpacker&, ccMolecule*, ccAbasTargetInfo*, int, std::__1::vector<unsigned short, std::__1::allocator<unsigned short>>&, bool, ccErr**) const`

- **符号原名**：`__ZNK9cSerCtiIn11BM_ReadAtomER16ccStreamUnpackerP10ccMoleculeP16ccAbasTargetInfoiRNSt3__16vectorItNS6_9allocatorItEEEEbPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：812 行

```asm
0000000000065304	stp	x28, x27, [sp, #-0x60]!
0000000000065308	stp	x26, x25, [sp, #0x10]
000000000006530c	stp	x24, x23, [sp, #0x20]
0000000000065310	stp	x22, x21, [sp, #0x30]
0000000000065314	stp	x20, x19, [sp, #0x40]
0000000000065318	stp	x29, x30, [sp, #0x50]
000000000006531c	add	x29, sp, #0x50
0000000000065320	sub	sp, sp, #0x230
0000000000065324	mov	x25, x7
0000000000065328	mov	x26, x6
000000000006532c	mov	x28, x5
0000000000065330	mov	x27, x4
0000000000065334	mov	x23, x3
0000000000065338	mov	x20, x1
000000000006533c	mov	x22, x0
0000000000065340	stur	w4, [x29, #-0x64]
0000000000065344	str	x2, [sp, #0x10]
0000000000065348	cbz	x2, 0x65368
000000000006534c	ldr	x8, [x2]
0000000000065350	ldr	x8, [x8, #0x190]
0000000000065354	mov	x0, x2
0000000000065358	mov	x1, x27
000000000006535c	blr	x8
0000000000065360	mov	x21, x0
0000000000065364	b	0x6536c
0000000000065368	mov	x21, #0x0
000000000006536c	ldr	w19, [x22, #0x10]
0000000000065370	ldrb	w24, [x22, #0x9]
0000000000065374	ldp	x9, x8, [x22, #0x1e0]
0000000000065378	cmp	x9, x8
000000000006537c	b.eq	0x6538c
0000000000065380	str	w27, [x9], #0x4
0000000000065384	str	x9, [x22, #0x1e0]
0000000000065388	b	0x6544c
000000000006538c	str	w26, [sp, #0xc]
0000000000065390	mov	x26, x25
0000000000065394	mov	x25, x20
0000000000065398	mov	x20, x21
000000000006539c	mov	x21, x23
00000000000653a0	mov	x23, x24
00000000000653a4	mov	x24, x28
00000000000653a8	add	x8, x22, #0x1d8
00000000000653ac	ldr	x0, [x8]
00000000000653b0	sub	x10, x9, x0
00000000000653b4	asr	x28, x10, #2
00000000000653b8	add	x11, x28, #0x1
00000000000653bc	lsr	x12, x11, #62
00000000000653c0	cbnz	x12, 0x65f14
00000000000653c4	asr	x8, x10, #1
00000000000653c8	cmp	x8, x11
00000000000653cc	csel	x8, x8, x11, hi
00000000000653d0	mov	x11, #0x7ffffffffffffffc
00000000000653d4	mov	x12, #0x3fffffffffffffff
00000000000653d8	cmp	x10, x11
00000000000653dc	csel	x1, x8, x12, lo
00000000000653e0	cbz	x1, 0x653f8
00000000000653e4	add	x0, x22, #0x1e8
00000000000653e8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000000653ec	mov	x8, x0
00000000000653f0	ldp	x0, x9, [x22, #0x1d8]
00000000000653f4	b	0x653fc
00000000000653f8	mov	x8, #0x0
00000000000653fc	add	x10, x8, x28, lsl #2
0000000000065400	add	x8, x8, x1, lsl #2
0000000000065404	mov	x11, x10
0000000000065408	str	w27, [x11], #0x4
000000000006540c	mov	x28, x24
0000000000065410	cmp	x9, x0
0000000000065414	b.eq	0x65424
0000000000065418	ldr	w12, [x9, #-0x4]!
000000000006541c	str	w12, [x10, #-0x4]!
0000000000065420	b	0x65410
0000000000065424	stp	x10, x11, [x22, #0x1d8]
0000000000065428	str	x8, [x22, #0x1e8]
000000000006542c	mov	x24, x23
0000000000065430	mov	x23, x21
0000000000065434	mov	x21, x20
0000000000065438	mov	x20, x25
000000000006543c	mov	x25, x26
0000000000065440	ldr	w26, [sp, #0xc]
0000000000065444	cbz	x0, 0x6544c
0000000000065448	bl	0x889280 ; symbol stub for: __ZdlPv
000000000006544c	sub	x2, x29, #0x68
0000000000065450	sub	x3, x29, #0x6c
0000000000065454	mov	x0, x22
0000000000065458	mov	x1, x20
000000000006545c	bl	__ZNK9cSerCtiIn15BM_LoadAtomTypeER16ccStreamUnpackerRiS2_
0000000000065460	ldur	w27, [x29, #-0x68]
0000000000065464	cbz	x21, 0x65470
0000000000065468	str	w27, [x21, #0x14]
000000000006546c	b	0x6547c
0000000000065470	ldursw	x8, [x29, #-0x64]
0000000000065474	ldr	x9, [x23, #0x50]
0000000000065478	strh	w27, [x9, x8, lsl #1]
000000000006547c	cmp	w27, #0xe5
0000000000065480	b.ne	0x6555c
0000000000065484	mov	w8, #0x1
0000000000065488	strb	w8, [x22, #0x1d0]
000000000006548c	cbz	w24, 0x6555c
0000000000065490	cbz	x21, 0x654cc
0000000000065494	ldur	w8, [x29, #-0x6c]
0000000000065498	add	w0, w8, #0x1
000000000006549c	adrp	x1, 2226 ; 0x917000
00000000000654a0	add	x1, x1, #0x32f ; literal pool for: "R%d"
00000000000654a4	add	x8, sp, #0x18
00000000000654a8	bl	__ZN2cs8NumToStrEiPKc
00000000000654ac	add	x1, sp, #0x18
00000000000654b0	mov	x0, x21
00000000000654b4	bl	__ZN6ccAtom8SetLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000654b8	ldrsb	w8, [sp, #0x2f]
00000000000654bc	tbz	w8, #0x1f, 0x6555c
00000000000654c0	ldr	x0, [sp, #0x18]
00000000000654c4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000654c8	b	0x6555c
00000000000654cc	stp	w24, w26, [sp, #0x8]
00000000000654d0	mov	x26, x25
00000000000654d4	mov	x25, x20
00000000000654d8	mov	x20, x21
00000000000654dc	mov	x24, x28
00000000000654e0	ldur	w8, [x29, #-0x6c]
00000000000654e4	add	w0, w8, #0x1
00000000000654e8	adrp	x1, 2226 ; 0x917000
00000000000654ec	add	x1, x1, #0x32f ; literal pool for: "R%d"
00000000000654f0	add	x8, sp, #0x18
00000000000654f4	bl	__ZN2cs8NumToStrEiPKc
00000000000654f8	mov	x21, x23
00000000000654fc	add	x0, x23, #0x6d0
0000000000065500	sub	x8, x29, #0x64
0000000000065504	stur	x8, [x29, #-0xc8]
0000000000065508	adrp	x2, 2367 ; 0x9a4000
000000000006550c	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000065510	sub	x1, x29, #0x64
0000000000065514	sub	x3, x29, #0xc8
0000000000065518	sub	x4, x29, #0xd0
000000000006551c	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000065520	add	x28, x0, #0x28
0000000000065524	ldrsb	w8, [x0, #0x3f]
0000000000065528	tbz	w8, #0x1f, 0x65534
000000000006552c	ldr	x0, [x28]
0000000000065530	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000065534	ldur	q0, [sp, #0x18]
0000000000065538	str	q0, [x28]
000000000006553c	ldr	x8, [sp, #0x28]
0000000000065540	str	x8, [x28, #0x10]
0000000000065544	mov	x28, x24
0000000000065548	mov	x23, x21
000000000006554c	mov	x21, x20
0000000000065550	mov	x20, x25
0000000000065554	mov	x25, x26
0000000000065558	ldp	w24, w26, [sp, #0x8]
000000000006555c	and	w8, w19, #0x1
0000000000065560	sub	w9, w27, #0x77
0000000000065564	sub	w10, w27, #0xe3
0000000000065568	cmn	w10, #0x2
000000000006556c	mov	w10, #-0x76
0000000000065570	ccmp	w9, w10, #0x2, lo
0000000000065574	ccmp	w8, #0x0, #0x0, hs
0000000000065578	b.ne	0x655c4
000000000006557c	mov	x0, x20
0000000000065580	bl	__ZN16ccStreamUnpacker8_BooleanEv
0000000000065584	cbz	w0, 0x655c4
0000000000065588	ldrh	w8, [x22, #0xc]
000000000006558c	mov	x0, x20
0000000000065590	mov	w1, #0x3
0000000000065594	cmp	w8, #0xf
0000000000065598	b.lo	0x655a8
000000000006559c	mov	w2, #0x1
00000000000655a0	bl	__ZN16ccStreamUnpacker10_CompactlyEjj
00000000000655a4	b	0x655ac
00000000000655a8	bl	__ZN16ccStreamUnpacker6Read_8Ej
00000000000655ac	lsl	w8, w0, #4
00000000000655b0	cmp	x23, #0x0
00000000000655b4	csel	w8, w0, w8, eq
00000000000655b8	ldursw	x9, [x29, #-0x64]
00000000000655bc	ldr	x10, [x28]
00000000000655c0	strh	w8, [x10, x9, lsl #1]
00000000000655c4	cbz	x23, 0x655d8
00000000000655c8	ldursw	x8, [x29, #-0x64]
00000000000655cc	ldr	x9, [x23, #0x8]
00000000000655d0	mov	w10, #0x1
00000000000655d4	strb	w10, [x9, x8]
00000000000655d8	tbnz	w26, #0x0, 0x65e0c
00000000000655dc	mov	x0, x20
00000000000655e0	bl	__ZN16ccStreamUnpacker8_BooleanEv
00000000000655e4	cbz	w0, 0x65e0c
00000000000655e8	mov	x0, x20
00000000000655ec	bl	__ZN16ccStreamUnpacker8_BooleanEv
00000000000655f0	cbz	w0, 0x65628
00000000000655f4	mov	x0, x20
00000000000655f8	bl	__ZL10ReadChargeR16ccStreamUnpackert
00000000000655fc	cbz	x21, 0x65608
0000000000065600	str	w0, [x21, #0x30]
0000000000065604	b	0x6561c
0000000000065608	ldursw	x8, [x29, #-0x64]
000000000006560c	ldr	x9, [x23, #0x38]
0000000000065610	strh	w0, [x9, x8, lsl #1]
0000000000065614	mov	w8, #0x1
0000000000065618	strb	w8, [x23, #0x7a8]
000000000006561c	mov	x0, x20
0000000000065620	bl	__ZN16ccStreamUnpacker8_BooleanEv
0000000000065624	tbnz	w0, #0x0, 0x65e0c
0000000000065628	mov	x0, x20
000000000006562c	mov	w1, #0x2
0000000000065630	bl	__ZN16ccStreamUnpacker6Read_8Ej
0000000000065634	cbz	w0, 0x65658
0000000000065638	cbz	x21, 0x65644
000000000006563c	str	w0, [x21, #0x34]
0000000000065640	b	0x65658
0000000000065644	ldursw	x8, [x29, #-0x64]
0000000000065648	ldr	x9, [x23, #0x68]
000000000006564c	strh	w0, [x9, x8, lsl #1]
0000000000065650	mov	w8, #0x1
0000000000065654	strb	w8, [x23, #0x7ab]
0000000000065658	mov	x0, x20
000000000006565c	bl	__ZN16ccStreamUnpacker8_BooleanEv
0000000000065660	cbz	w0, 0x656d0
0000000000065664	mov	x0, x20
0000000000065668	mov	w1, #0x8
000000000006566c	bl	__ZN16ccStreamUnpacker6Read_8Ej
0000000000065670	mov	x26, x0
0000000000065674	cbz	x21, 0x65680
0000000000065678	str	w26, [x21, #0x38]
000000000006567c	b	0x65694
0000000000065680	ldursw	x8, [x29, #-0x64]
0000000000065684	ldr	x9, [x23, #0xc8]
0000000000065688	strh	w26, [x9, x8, lsl #1]
000000000006568c	mov	w8, #0x1
0000000000065690	strb	w8, [x23, #0x7aa]
0000000000065694	mov	x0, x20
0000000000065698	bl	__ZN16ccStreamUnpacker8_BooleanEv
000000000006569c	cbz	w0, 0x656d0
00000000000656a0	mov	x0, x20
00000000000656a4	mov	w1, #0x3
00000000000656a8	bl	__ZN16ccStreamUnpacker6Read_8Ej
00000000000656ac	cbz	x21, 0x656bc
00000000000656b0	bfi	w26, w0, #16, #8
00000000000656b4	str	w26, [x21, #0x38]
00000000000656b8	b	0x656d0
00000000000656bc	ldursw	x8, [x29, #-0x64]
00000000000656c0	ldr	x9, [x23, #0xc8]
00000000000656c4	ldrh	w10, [x9, x8, lsl #1]
00000000000656c8	orr	w10, w10, w0, lsl #12
00000000000656cc	strh	w10, [x9, x8, lsl #1]
00000000000656d0	ldrh	w8, [x22, #0xc]
00000000000656d4	cmp	w8, #0x10
00000000000656d8	b.lo	0x65760
00000000000656dc	mov	x0, x20
00000000000656e0	bl	__ZN16ccStreamUnpacker8_BooleanEv
00000000000656e4	cbz	w0, 0x65760
00000000000656e8	mov	x0, x20
; ... (truncated 562 instructions)
```

### `cSerCtiIn::BM_Read_TrailGlob_ReactionInfo(ccStreamUnpacker&, ccMoleculeOrReaction*, ccAbasTargetInfo*, ccErr**) const`

- **符号原名**：`__ZNK9cSerCtiIn30BM_Read_TrailGlob_ReactionInfoER16ccStreamUnpackerP20ccMoleculeOrReactionP16ccAbasTargetInfoPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：675 行

```asm
00000000000694c8	stp	x28, x27, [sp, #-0x60]!
00000000000694cc	stp	x26, x25, [sp, #0x10]
00000000000694d0	stp	x24, x23, [sp, #0x20]
00000000000694d4	stp	x22, x21, [sp, #0x30]
00000000000694d8	stp	x20, x19, [sp, #0x40]
00000000000694dc	stp	x29, x30, [sp, #0x50]
00000000000694e0	add	x29, sp, #0x50
00000000000694e4	sub	sp, sp, #0x1c0
00000000000694e8	str	x3, [sp, #0x10]
00000000000694ec	ldrb	w8, [x0, #0x14]
00000000000694f0	cbz	w8, 0x69e48
00000000000694f4	mov	x22, x0
00000000000694f8	ldrb	w8, [x0, #0x9]
00000000000694fc	cbnz	w8, 0x69e48
0000000000069500	mov	x20, x2
0000000000069504	mov	x21, x1
0000000000069508	ldrh	w8, [x22, #0xc]
000000000006950c	cmp	w8, #0x1d
0000000000069510	b.lo	0x69834
0000000000069514	ldr	w1, [x22, #0xb8]
0000000000069518	mov	x0, x21
000000000006951c	mov	w2, #0x3
0000000000069520	bl	__ZN16ccStreamUnpacker10_CompactlyEjj
0000000000069524	mov	x23, x0
0000000000069528	ldr	x9, [sp, #0x10]
000000000006952c	cbz	x9, 0x6957c
0000000000069530	add	x24, x9, #0x420
0000000000069534	ldr	x25, [x9, #0x428]
0000000000069538	ldr	x19, [x9, #0x420]
000000000006953c	cmp	x25, x19
0000000000069540	b.eq	0x69564
0000000000069544	ldr	x8, [sp, #0x10]
0000000000069548	add	x26, x8, #0x430
000000000006954c	sub	x25, x25, #0xd8
0000000000069550	mov	x0, x26
0000000000069554	mov	x1, x25
0000000000069558	bl	__ZNSt3__19allocatorI16ccAbasMappedPairE7destroyB8ue170006EPS1_
000000000006955c	cmp	x25, x19
0000000000069560	b.ne	0x6954c
0000000000069564	ldr	x25, [sp, #0x10]
0000000000069568	str	x19, [x25, #0x428]
000000000006956c	sxtw	x1, w23
0000000000069570	mov	x0, x24
0000000000069574	bl	__ZNSt3__16vectorI16ccAbasMappedPairNS_9allocatorIS1_EEE7reserveEm
0000000000069578	mov	x9, x25
000000000006957c	cmp	w23, #0x1
0000000000069580	b.lt	0x69cfc
0000000000069584	mov	w19, #0x0
0000000000069588	add	x8, sp, #0xc8
000000000006958c	add	x10, x8, #0xb8
0000000000069590	add	x25, x8, #0x8
0000000000069594	add	x26, x8, #0x60
0000000000069598	add	x8, x9, #0x420
000000000006959c	stp	x8, x10, [sp]
00000000000695a0	cbz	x9, 0x6976c
00000000000695a4	add	x0, sp, #0xc8
00000000000695a8	mov	w1, #0x0
00000000000695ac	mov	w2, #0x0
00000000000695b0	mov	w3, #0x0
00000000000695b4	bl	__ZN16ccAbasMappedPairC2Ejjb
00000000000695b8	ldr	w1, [x22, #0xb8]
00000000000695bc	mov	x0, x21
00000000000695c0	mov	w2, #0x1
00000000000695c4	bl	__ZN16ccStreamUnpacker10_CompactlyEjj
00000000000695c8	str	w0, [sp, #0xc8]
00000000000695cc	ldr	w1, [x22, #0xb8]
00000000000695d0	mov	x0, x21
00000000000695d4	mov	w2, #0x1
00000000000695d8	bl	__ZN16ccStreamUnpacker10_CompactlyEjj
00000000000695dc	str	w0, [sp, #0xcc]
00000000000695e0	mov	x0, x21
00000000000695e4	bl	__ZN16ccStreamUnpacker8_BooleanEv
00000000000695e8	strb	w0, [sp, #0x198]
00000000000695ec	add	x0, sp, #0x70
00000000000695f0	mov	w1, #-0x1
00000000000695f4	bl	__ZN5ccSetC1Ei
00000000000695f8	add	x0, sp, #0x18
00000000000695fc	mov	w1, #-0x1
0000000000069600	bl	__ZN5ccSetC1Ei
0000000000069604	ldr	w2, [x22, #0x188]
0000000000069608	add	x1, sp, #0x70
000000000006960c	mov	x0, x21
0000000000069610	bl	__Z11ccUnpackSetR16ccStreamUnpackerR5ccSeti
0000000000069614	ldr	w2, [x22, #0x188]
0000000000069618	add	x1, sp, #0x18
000000000006961c	mov	x0, x21
0000000000069620	bl	__Z11ccUnpackSetR16ccStreamUnpackerR5ccSeti
0000000000069624	ldrsw	x1, [x22, #0x18c]
0000000000069628	stur	wzr, [x29, #-0x60]
000000000006962c	sub	x2, x29, #0x60
0000000000069630	ldr	x0, [sp, #0x8]
0000000000069634	bl	__ZNSt3__16vectorI15ccRxnCenterMarkNS_9allocatorIS1_EEE6resizeEmRKS1_
0000000000069638	mov	x0, x21
000000000006963c	mov	w1, #0x7
0000000000069640	mov	w2, #0x2
0000000000069644	bl	__ZN16ccStreamUnpacker10_CompactlyEjj
0000000000069648	mov	x28, x0
000000000006964c	cmp	w0, #0x1
0000000000069650	b.lt	0x69698
0000000000069654	ldr	w1, [x22, #0x18c]
0000000000069658	mov	x0, x21
000000000006965c	mov	w2, #0x1
0000000000069660	bl	__ZN16ccStreamUnpacker10_CompactlyEjj
0000000000069664	mov	x27, x0
0000000000069668	mov	x0, x21
000000000006966c	mov	w1, #0x3
0000000000069670	bl	__ZN16ccStreamUnpacker6Read_8Ej
0000000000069674	mov	x24, x0
0000000000069678	mov	x0, x22
000000000006967c	mov	x1, x27
0000000000069680	mov	w2, #0x0
0000000000069684	bl	__ZNK9cSerCtiIn35BM_CanonicalIndex_W_or_F_to_BondNumEib
0000000000069688	ldr	x8, [sp, #0x180]
000000000006968c	str	w24, [x8, w0, sxtw #2]
0000000000069690	subs	w28, w28, #0x1
0000000000069694	b.ne	0x69654
0000000000069698	add	x0, sp, #0x70
000000000006969c	mov	w1, #-0x1
00000000000696a0	bl	__ZNK5ccSet7NextMemEi
00000000000696a4	mov	x28, x0
00000000000696a8	cmn	w28, #0x1
00000000000696ac	b.eq	0x696e4
00000000000696b0	mov	x0, x22
00000000000696b4	mov	x1, x28
00000000000696b8	mov	w2, #0x0
00000000000696bc	bl	__ZNK9cSerCtiIn35BM_CanonicalIndex_W_or_F_to_AtomNumEib
00000000000696c0	mov	x1, x0
00000000000696c4	mov	x0, x25
00000000000696c8	mov	w2, #0x1
00000000000696cc	bl	__ZN5ccSet6SetMemEib
00000000000696d0	add	x0, sp, #0x70
00000000000696d4	mov	x1, x28
00000000000696d8	bl	__ZNK5ccSet7NextMemEi
00000000000696dc	mov	x28, x0
00000000000696e0	b	0x696a8
00000000000696e4	add	x0, sp, #0x18
00000000000696e8	mov	w1, #-0x1
00000000000696ec	bl	__ZNK5ccSet7NextMemEi
00000000000696f0	mov	x28, x0
00000000000696f4	cmn	w28, #0x1
00000000000696f8	b.eq	0x69730
00000000000696fc	mov	x0, x22
0000000000069700	mov	x1, x28
0000000000069704	mov	w2, #0x0
0000000000069708	bl	__ZNK9cSerCtiIn35BM_CanonicalIndex_W_or_F_to_AtomNumEib
000000000006970c	mov	x1, x0
0000000000069710	mov	x0, x26
0000000000069714	mov	w2, #0x1
0000000000069718	bl	__ZN5ccSet6SetMemEib
000000000006971c	add	x0, sp, #0x18
0000000000069720	mov	x1, x28
0000000000069724	bl	__ZNK5ccSet7NextMemEi
0000000000069728	mov	x28, x0
000000000006972c	b	0x696f4
0000000000069730	add	x1, sp, #0xc8
0000000000069734	ldr	x0, [sp]
0000000000069738	bl	__ZNSt3__16vectorI16ccAbasMappedPairNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
000000000006973c	add	x0, sp, #0x18
0000000000069740	bl	__ZN5ccSetD1Ev
0000000000069744	add	x0, sp, #0x70
0000000000069748	bl	__ZN5ccSetD1Ev
000000000006974c	ldr	x0, [sp, #0x180]
0000000000069750	cbz	x0, 0x6975c
0000000000069754	str	x0, [sp, #0x188]
0000000000069758	bl	0x889280 ; symbol stub for: __ZdlPv
000000000006975c	mov	x0, x26
0000000000069760	bl	__ZN5ccSetD1Ev
0000000000069764	mov	x0, x25
0000000000069768	b	0x6981c
000000000006976c	cbz	x20, 0x69824
0000000000069770	ldr	w1, [x22, #0xb8]
0000000000069774	mov	x0, x21
0000000000069778	mov	w2, #0x1
000000000006977c	bl	__ZN16ccStreamUnpacker10_CompactlyEjj
0000000000069780	ldr	w1, [x22, #0xb8]
0000000000069784	mov	x0, x21
0000000000069788	mov	w2, #0x1
000000000006978c	bl	__ZN16ccStreamUnpacker10_CompactlyEjj
0000000000069790	mov	x0, x21
0000000000069794	bl	__ZN16ccStreamUnpacker8_BooleanEv
0000000000069798	add	x0, sp, #0xc8
000000000006979c	mov	w1, #-0x1
00000000000697a0	bl	__ZN5ccSetC1Ei
00000000000697a4	add	x0, sp, #0x70
00000000000697a8	mov	w1, #-0x1
00000000000697ac	bl	__ZN5ccSetC1Ei
00000000000697b0	ldr	w2, [x22, #0x188]
00000000000697b4	add	x1, sp, #0xc8
00000000000697b8	mov	x0, x21
00000000000697bc	bl	__Z11ccUnpackSetR16ccStreamUnpackerR5ccSeti
00000000000697c0	ldr	w2, [x22, #0x188]
00000000000697c4	add	x1, sp, #0x70
00000000000697c8	mov	x0, x21
00000000000697cc	bl	__Z11ccUnpackSetR16ccStreamUnpackerR5ccSeti
00000000000697d0	mov	x0, x21
00000000000697d4	mov	w1, #0x7
00000000000697d8	mov	w2, #0x2
00000000000697dc	bl	__ZN16ccStreamUnpacker10_CompactlyEjj
00000000000697e0	mov	x28, x0
00000000000697e4	cmp	w0, #0x1
00000000000697e8	b.lt	0x69810
00000000000697ec	ldr	w1, [x22, #0x18c]
00000000000697f0	mov	x0, x21
00000000000697f4	mov	w2, #0x1
00000000000697f8	bl	__ZN16ccStreamUnpacker10_CompactlyEjj
00000000000697fc	mov	x0, x21
0000000000069800	mov	w1, #0x3
0000000000069804	bl	__ZN16ccStreamUnpacker6Read_8Ej
0000000000069808	subs	w28, w28, #0x1
000000000006980c	b.ne	0x697ec
0000000000069810	add	x0, sp, #0x70
0000000000069814	bl	__ZN5ccSetD1Ev
0000000000069818	add	x0, sp, #0xc8
000000000006981c	bl	__ZN5ccSetD1Ev
0000000000069820	ldr	x9, [sp, #0x10]
0000000000069824	add	w19, w19, #0x1
0000000000069828	cmp	w19, w23
000000000006982c	b.ne	0x695a0
0000000000069830	b	0x69cfc
0000000000069834	add	x19, sp, #0x70
0000000000069838	add	x0, sp, #0x70
000000000006983c	bl	__ZN10ccSetArrayC1Ev
0000000000069840	ldr	x8, [sp, #0x10]
0000000000069844	add	x8, x8, #0x3e8
0000000000069848	cmp	x20, #0x0
000000000006984c	csel	x23, x8, x19, eq
0000000000069850	ldr	w2, [x22, #0x188]
0000000000069854	mov	x0, x23
0000000000069858	mov	w1, #0x2
000000000006985c	mov	w3, #0x1
0000000000069860	bl	__ZN10ccSetArray6ResizeEiib
0000000000069864	mov	x0, x23
0000000000069868	mov	w1, #0x0
000000000006986c	bl	__ZN10ccSetArrayixEi
0000000000069870	bl	__ZN5ccSet5clearEv
0000000000069874	mov	x0, x23
0000000000069878	mov	w1, #0x1
000000000006987c	bl	__ZN10ccSetArrayixEi
0000000000069880	bl	__ZN5ccSet5clearEv
0000000000069884	ldrh	w8, [x22, #0xc]
0000000000069888	cmp	w8, #0x13
000000000006988c	b.ne	0x6989c
0000000000069890	mov	x0, x21
0000000000069894	bl	__ZN16ccStreamUnpacker8_BooleanEv
0000000000069898	cbz	w0, 0x69cf4
000000000006989c	mov	x0, x23
00000000000698a0	mov	w1, #0x0
00000000000698a4	bl	__ZN10ccSetArrayixEi
00000000000698a8	mov	x1, x0
00000000000698ac	ldr	w2, [x22, #0x188]
; ... (truncated 425 instructions)
```

### `cSerCtiIn::BM_DecodeFragment(ccStreamUnpacker&, ccMolecule*, ccAbasTargetInfo*, std::__1::vector<unsigned short, std::__1::allocator<unsigned short>>&, int, ccErr**) const`

- **符号原名**：`__ZNK9cSerCtiIn17BM_DecodeFragmentER16ccStreamUnpackerP10ccMoleculeP16ccAbasTargetInfoRNSt3__16vectorItNS6_9allocatorItEEEEiPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：445 行

```asm
0000000000064374	sub	sp, sp, #0x90
0000000000064378	stp	x28, x27, [sp, #0x30]
000000000006437c	stp	x26, x25, [sp, #0x40]
0000000000064380	stp	x24, x23, [sp, #0x50]
0000000000064384	stp	x22, x21, [sp, #0x60]
0000000000064388	stp	x20, x19, [sp, #0x70]
000000000006438c	stp	x29, x30, [sp, #0x80]
0000000000064390	add	x29, sp, #0x80
0000000000064394	str	x6, [sp, #0x10]
0000000000064398	mov	x19, x5
000000000006439c	mov	x25, x4
00000000000643a0	mov	x20, x3
00000000000643a4	mov	x21, x2
00000000000643a8	mov	x22, x1
00000000000643ac	mov	x23, x0
00000000000643b0	mov	x0, x1
00000000000643b4	bl	__ZN16ccStreamUnpacker8_BooleanEv
00000000000643b8	mov	x26, x0
00000000000643bc	ldr	w8, [x23, #0x19c]
00000000000643c0	sub	w8, w8, #0x1
00000000000643c4	cmp	w8, w19
00000000000643c8	b.gt	0x643d4
00000000000643cc	ldrb	w8, [x23, #0x9]
00000000000643d0	cbz	w8, 0x64910
00000000000643d4	add	x1, x23, #0x238
00000000000643d8	add	x19, x23, #0x23c
00000000000643dc	mov	x0, x22
00000000000643e0	mov	x2, x19
00000000000643e4	bl	__Z25ccSerializeAtomBondCountsR16ccStreamUnpackerRiS1_
00000000000643e8	ldr	w27, [x19]
00000000000643ec	ldrsw	x24, [x23, #0x238]
00000000000643f0	ldrb	w8, [x23, #0x9]
00000000000643f4	cbz	w8, 0x6446c
00000000000643f8	add	x0, x23, #0x240
00000000000643fc	mov	x1, x24
0000000000064400	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEm
0000000000064404	add	x0, x23, #0x258
0000000000064408	ldrsw	x1, [x23, #0x23c]
000000000006440c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEm
0000000000064410	ldr	x8, [x23, #0x240]
0000000000064414	ldr	x9, [x23, #0x248]
0000000000064418	cmp	x8, x9
000000000006441c	b.eq	0x6443c
0000000000064420	ldp	x11, x10, [x23, #0x1d8]
0000000000064424	sub	x10, x10, x11
0000000000064428	lsr	x10, x10, #2
000000000006442c	str	w10, [x8], #0x4
0000000000064430	add	w10, w10, #0x1
0000000000064434	cmp	x8, x9
0000000000064438	b.ne	0x6442c
000000000006443c	ldr	x8, [x23, #0x258]
0000000000064440	ldr	x9, [x23, #0x260]
0000000000064444	cmp	x8, x9
0000000000064448	b.eq	0x64484
000000000006444c	ldp	x11, x10, [x23, #0x1f0]
0000000000064450	sub	x10, x10, x11
0000000000064454	lsr	x10, x10, #2
0000000000064458	str	w10, [x8], #0x4
000000000006445c	add	w10, w10, #0x1
0000000000064460	cmp	x8, x9
0000000000064464	b.ne	0x64458
0000000000064468	b	0x64484
000000000006446c	sub	w8, w27, w24
0000000000064470	cmp	w27, #0x0
0000000000064474	csinc	w2, wzr, w8, eq
0000000000064478	mov	x0, x23
000000000006447c	mov	x1, x22
0000000000064480	bl	__ZNK9cSerCtiIn33BM_ReadOriginalAbNum_NonCanonicalER16ccStreamUnpackeri
0000000000064484	sub	w8, w24, #0x1
0000000000064488	str	w8, [sp, #0xc]
000000000006448c	ldr	w8, [x23, #0x238]
0000000000064490	cmp	w8, #0x1
0000000000064494	b.lt	0x64684
0000000000064498	str	w27, [sp, #0x8]
000000000006449c	mov	w27, #0x0
00000000000644a0	mov	x0, x23
00000000000644a4	mov	x1, x27
00000000000644a8	bl	__ZNK9cSerCtiIn30BM_CanonicalIndex_F_to_AtomNumEi
00000000000644ac	mov	x28, x0
00000000000644b0	cbz	x21, 0x644d0
00000000000644b4	movi	d0, #0000000000000000
00000000000644b8	movi	d1, #0000000000000000
00000000000644bc	movi	d2, #0000000000000000
00000000000644c0	mov	w0, #0x6
00000000000644c4	bl	__ZN10ccMolecule8MakeAtomEiddd
00000000000644c8	ldr	x8, [x21, #0xe0]
00000000000644cc	str	x0, [x8, w28, sxtw #3]
00000000000644d0	cbz	w27, 0x6457c
00000000000644d4	sub	w24, w27, #0x1
00000000000644d8	mov	x0, x23
00000000000644dc	mov	x1, x24
00000000000644e0	bl	__ZNK9cSerCtiIn30BM_CanonicalIndex_F_to_BondNumEi
00000000000644e4	mov	x19, x0
00000000000644e8	mov	x0, x23
00000000000644ec	mov	x1, x24
00000000000644f0	bl	__ZNK9cSerCtiIn30BM_CanonicalIndex_F_to_AtomNumEi
00000000000644f4	mov	x24, x0
00000000000644f8	mov	x0, x22
00000000000644fc	bl	__ZN16ccStreamUnpacker8_BooleanEv
0000000000064500	cbz	w0, 0x64520
0000000000064504	mov	x0, x22
0000000000064508	ldr	w1, [sp, #0xc]
000000000006450c	bl	__ZN16ccStreamUnpacker13_KnownCeilingEj
0000000000064510	mov	x1, x0
0000000000064514	mov	x0, x23
0000000000064518	bl	__ZNK9cSerCtiIn30BM_CanonicalIndex_F_to_AtomNumEi
000000000006451c	mov	x24, x0
0000000000064520	cmp	w28, w24
0000000000064524	b.eq	0x6457c
0000000000064528	cbz	x21, 0x64548
000000000006452c	mov	x0, x24
0000000000064530	mov	x1, x28
0000000000064534	mov	w2, #0x1
0000000000064538	bl	__ZN10ccMolecule8MakeBondEiii
000000000006453c	ldr	x8, [x21, #0xf8]
0000000000064540	str	x0, [x8, w19, sxtw #3]
0000000000064544	b	0x6455c
0000000000064548	cbz	x20, 0x6455c
000000000006454c	ldr	x8, [x20, #0x98]
0000000000064550	strh	w24, [x8, w19, sxtw #1]
0000000000064554	ldr	x8, [x20, #0xb0]
0000000000064558	strh	w28, [x8, w19, sxtw #1]
000000000006455c	mov	x0, x23
0000000000064560	mov	x1, x22
0000000000064564	mov	x2, x21
0000000000064568	mov	x3, x20
000000000006456c	mov	x4, x19
0000000000064570	ldr	x5, [sp, #0x10]
0000000000064574	bl	__ZNK9cSerCtiIn11BM_ReadBondER16ccStreamUnpackerP10ccMoleculeP16ccAbasTargetInfoiPP5ccErr
0000000000064578	cbz	w0, 0x646a8
000000000006457c	mov	x0, x23
0000000000064580	mov	x1, x22
0000000000064584	mov	x2, x21
0000000000064588	mov	x3, x20
000000000006458c	mov	x4, x28
0000000000064590	mov	x5, x25
0000000000064594	mov	x6, x26
0000000000064598	ldr	x7, [sp, #0x10]
000000000006459c	bl	__ZNK9cSerCtiIn11BM_ReadAtomER16ccStreamUnpackerP10ccMoleculeP16ccAbasTargetInfoiRNSt3__16vectorItNS6_9allocatorItEEEEbPP5ccErr
00000000000645a0	tbz	w0, #0x0, 0x646a8
00000000000645a4	add	w27, w27, #0x1
00000000000645a8	ldr	w8, [x23, #0x238]
00000000000645ac	cmp	w27, w8
00000000000645b0	b.lt	0x644a0
00000000000645b4	cmp	w8, #0x2
00000000000645b8	ldr	w27, [sp, #0x8]
00000000000645bc	b.lt	0x64684
00000000000645c0	ldr	w9, [x23, #0x23c]
00000000000645c4	cmp	w8, w9
00000000000645c8	b.gt	0x64684
00000000000645cc	sub	w25, w8, #0x1
00000000000645d0	mov	x0, x23
00000000000645d4	mov	x1, x25
00000000000645d8	bl	__ZNK9cSerCtiIn30BM_CanonicalIndex_F_to_BondNumEi
00000000000645dc	mov	x19, x0
00000000000645e0	mov	x0, x22
00000000000645e4	ldr	w26, [sp, #0xc]
00000000000645e8	mov	x1, x26
00000000000645ec	bl	__ZN16ccStreamUnpacker13_KnownCeilingEj
00000000000645f0	mov	x24, x0
00000000000645f4	mov	x0, x22
00000000000645f8	mov	x1, x26
00000000000645fc	bl	__ZN16ccStreamUnpacker13_KnownCeilingEj
0000000000064600	mov	x26, x0
0000000000064604	mov	x0, x23
0000000000064608	mov	x1, x24
000000000006460c	bl	__ZNK9cSerCtiIn30BM_CanonicalIndex_F_to_AtomNumEi
0000000000064610	mov	x24, x0
0000000000064614	mov	x0, x23
0000000000064618	mov	x1, x26
000000000006461c	bl	__ZNK9cSerCtiIn30BM_CanonicalIndex_F_to_AtomNumEi
0000000000064620	mov	x1, x0
0000000000064624	cbz	x21, 0x64640
0000000000064628	mov	x0, x24
000000000006462c	mov	w2, #0x1
0000000000064630	bl	__ZN10ccMolecule8MakeBondEiii
0000000000064634	ldr	x8, [x21, #0xf8]
0000000000064638	str	x0, [x8, w19, sxtw #3]
000000000006463c	b	0x64654
0000000000064640	cbz	x20, 0x64654
0000000000064644	ldr	x8, [x20, #0x98]
0000000000064648	strh	w24, [x8, w19, sxtw #1]
000000000006464c	ldr	x8, [x20, #0xb0]
0000000000064650	strh	w1, [x8, w19, sxtw #1]
0000000000064654	mov	x0, x23
0000000000064658	mov	x1, x22
000000000006465c	mov	x2, x21
0000000000064660	mov	x3, x20
0000000000064664	mov	x4, x19
0000000000064668	ldr	x5, [sp, #0x10]
000000000006466c	bl	__ZNK9cSerCtiIn11BM_ReadBondER16ccStreamUnpackerP10ccMoleculeP16ccAbasTargetInfoiPP5ccErr
0000000000064670	tbz	w0, #0x0, 0x646a8
0000000000064674	add	w25, w25, #0x1
0000000000064678	ldr	w8, [x23, #0x23c]
000000000006467c	cmp	w25, w8
0000000000064680	b.lt	0x645d0
0000000000064684	ldrh	w8, [x23, #0xc]
0000000000064688	ldrb	w9, [x23, #0x10]
000000000006468c	tbnz	w9, #0x4, 0x646b0
0000000000064690	cmp	w8, #0xf
0000000000064694	b.lo	0x646b8
0000000000064698	ldr	w8, [x23, #0x238]
000000000006469c	cmp	w8, #0x3
00000000000646a0	b.gt	0x646b8
00000000000646a4	b	0x64780
00000000000646a8	mov	w19, #0x0
00000000000646ac	b	0x648ec
00000000000646b0	cmp	w8, #0xe
00000000000646b4	b.hi	0x64780
00000000000646b8	mov	x0, x22
00000000000646bc	bl	__ZN16ccStreamUnpacker8_BooleanEv
00000000000646c0	cbz	w0, 0x64780
00000000000646c4	mov	x0, x22
00000000000646c8	ldr	w1, [sp, #0xc]
00000000000646cc	bl	__ZN16ccStreamUnpacker13_KnownCeilingEj
00000000000646d0	mov	w8, #0x7ffffffe
00000000000646d4	cmp	w0, w8
00000000000646d8	b.hi	0x64780
00000000000646dc	add	w25, w0, #0x1
00000000000646e0	mov	w26, #0x1
00000000000646e4	mov	x0, x22
00000000000646e8	ldr	w1, [sp, #0xc]
00000000000646ec	bl	__ZN16ccStreamUnpacker13_KnownCeilingEj
00000000000646f0	mov	x1, x0
00000000000646f4	cbz	x21, 0x64724
00000000000646f8	mov	x0, x23
00000000000646fc	bl	__ZNK9cSerCtiIn30BM_CanonicalIndex_F_to_AtomNumEi
0000000000064700	mov	x19, x0
0000000000064704	ldrh	w8, [x23, #0xc]
0000000000064708	cmp	w8, #0x16
000000000006470c	b.lo	0x64740
0000000000064710	mov	x0, x22
0000000000064714	mov	w1, #0x2
0000000000064718	bl	__ZN16ccStreamUnpacker6Read_8Ej
000000000006471c	mov	x24, x0
0000000000064720	b	0x64754
0000000000064724	cbz	x20, 0x64778
0000000000064728	ldrh	w8, [x23, #0xc]
000000000006472c	cmp	w8, #0x15
0000000000064730	cinc	w1, w26, hi
0000000000064734	mov	x0, x22
0000000000064738	bl	__ZN16ccStreamUnpacker6Read_8Ej
000000000006473c	b	0x64778
0000000000064740	mov	x0, x22
0000000000064744	mov	w1, #0x1
0000000000064748	bl	__ZN16ccStreamUnpacker6Read_8Ej
000000000006474c	cmp	w0, #0x0
0000000000064750	cinc	w24, w26, ne
0000000000064754	ldr	x8, [x21]
0000000000064758	ldr	x8, [x8, #0x190]
; ... (truncated 195 instructions)
```

### `cSerCtiIn::BM_ReadOneMoleculeProperty(ccStreamUnpacker&, ccMoleculeProperty*, ccMoleculeOrReaction*, ccAbasTargetInfo*, bool, ccErr**) const`

- **符号原名**：`__ZNK9cSerCtiIn26BM_ReadOneMoleculePropertyER16ccStreamUnpackerP18ccMoleculePropertyP20ccMoleculeOrReactionP16ccAbasTargetInfobPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：431 行

```asm
000000000006bfc0	sub	sp, sp, #0xd0
000000000006bfc4	stp	x28, x27, [sp, #0x70]
000000000006bfc8	stp	x26, x25, [sp, #0x80]
000000000006bfcc	stp	x24, x23, [sp, #0x90]
000000000006bfd0	stp	x22, x21, [sp, #0xa0]
000000000006bfd4	stp	x20, x19, [sp, #0xb0]
000000000006bfd8	stp	x29, x30, [sp, #0xc0]
000000000006bfdc	add	x29, sp, #0xc0
000000000006bfe0	mov	x24, x6
000000000006bfe4	mov	x22, x5
000000000006bfe8	mov	x20, x4
000000000006bfec	mov	x27, x3
000000000006bff0	mov	x21, x2
000000000006bff4	mov	x25, x1
000000000006bff8	mov	x23, x0
000000000006bffc	mov	x0, x1
000000000006c000	mov	w1, #0x5
000000000006c004	bl	__ZN16ccStreamUnpacker6Read_8Ej
000000000006c008	cmp	w0, #0x20
000000000006c00c	b.hs	0x6c080
000000000006c010	mov	x26, x0
000000000006c014	mov	w0, #0x100
000000000006c018	bl	0x889298 ; symbol stub for: __Znwm
000000000006c01c	mov	x19, x0
000000000006c020	mov	x1, x26
000000000006c024	bl	__ZN18ccMoleculePropertyC2ENS_12PropertyTypeE
000000000006c028	mov	x0, x25
000000000006c02c	bl	__ZN16ccStreamUnpacker8_BooleanEv
000000000006c030	add	x26, x19, #0x10
000000000006c034	cbz	w0, 0x6c0b4
000000000006c038	ldr	w1, [x23, #0x238]
000000000006c03c	mov	x0, x26
000000000006c040	mov	w2, #0x0
000000000006c044	mov	w3, #0x1
000000000006c048	bl	__ZN5ccSet6ResizeEibb
000000000006c04c	mov	x0, x26
000000000006c050	mov	w1, #-0x1
000000000006c054	bl	__ZN5ccSet4FillEi
000000000006c058	add	x28, x19, #0x68
000000000006c05c	ldr	w1, [x23, #0x23c]
000000000006c060	mov	x0, x28
000000000006c064	mov	w2, #0x0
000000000006c068	mov	w3, #0x1
000000000006c06c	bl	__ZN5ccSet6ResizeEibb
000000000006c070	mov	x0, x28
000000000006c074	mov	w1, #-0x1
000000000006c078	bl	__ZN5ccSet4FillEi
000000000006c07c	b	0x6c0f4
000000000006c080	adrp	x1, 2219 ; 0x917000
000000000006c084	add	x1, x1, #0x382 ; literal pool for: "Format error"
000000000006c088	add	x0, sp, #0x18
000000000006c08c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000006c090	add	x1, sp, #0x18
000000000006c094	mov	x0, x24
000000000006c098	bl	__Z6SetFREPP5ccErrRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
000000000006c09c	mov	x20, x0
000000000006c0a0	ldrsb	w8, [sp, #0x2f]
000000000006c0a4	tbz	w8, #0x1f, 0x6c4c4
000000000006c0a8	ldr	x0, [sp, #0x18]
000000000006c0ac	bl	0x889280 ; symbol stub for: __ZdlPv
000000000006c0b0	b	0x6c4c4
000000000006c0b4	cmp	w22, #0x0
000000000006c0b8	mov	w8, #0x188
000000000006c0bc	mov	w9, #0x238
000000000006c0c0	csel	x8, x9, x8, ne
000000000006c0c4	ldr	w2, [x23, x8]
000000000006c0c8	mov	x0, x25
000000000006c0cc	mov	x1, x26
000000000006c0d0	bl	__Z11ccUnpackSetR16ccStreamUnpackerR5ccSeti
000000000006c0d4	add	x1, x19, #0x68
000000000006c0d8	cmp	w22, #0x0
000000000006c0dc	mov	w8, #0x18c
000000000006c0e0	mov	w9, #0x23c
000000000006c0e4	csel	x8, x9, x8, ne
000000000006c0e8	ldr	w2, [x23, x8]
000000000006c0ec	mov	x0, x25
000000000006c0f0	bl	__Z11ccUnpackSetR16ccStreamUnpackerR5ccSeti
000000000006c0f4	ldr	w8, [x19, #0x8]
000000000006c0f8	cmp	w8, #0xc
000000000006c0fc	b.gt	0x6c13c
000000000006c100	cmp	w8, #0x1
000000000006c104	b.eq	0x6c174
000000000006c108	cmp	w8, #0x3
000000000006c10c	b.ne	0x6c1c8
000000000006c110	stp	xzr, xzr, [sp, #0x18]
000000000006c114	str	xzr, [sp, #0x28]
000000000006c118	add	x1, sp, #0x18
000000000006c11c	mov	x0, x25
000000000006c120	mov	w2, #0x2
000000000006c124	mov	w3, #0x2
000000000006c128	bl	__ZN16ccStreamUnpacker12_AsciiStringERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEii
000000000006c12c	add	x0, x19, #0xe0
000000000006c130	add	x1, sp, #0x18
000000000006c134	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000006c138	b	0x6c19c
000000000006c13c	cmp	w8, #0xd
000000000006c140	b.eq	0x6c1b4
000000000006c144	cmp	w8, #0x10
000000000006c148	b.ne	0x6c1c8
000000000006c14c	mov	w8, #0x3f800000
000000000006c150	str	w8, [sp, #0x18]
000000000006c154	mov	x0, x25
000000000006c158	bl	__ZN16ccStreamUnpacker8_BooleanEv
000000000006c15c	cbz	w0, 0x6c230
000000000006c160	add	x1, sp, #0x18
000000000006c164	mov	x0, x25
000000000006c168	bl	__ZN16ccStreamUnpacker9_Float_32ERf
000000000006c16c	ldr	s0, [sp, #0x18]
000000000006c170	b	0x6c244
000000000006c174	stp	xzr, xzr, [sp, #0x18]
000000000006c178	str	xzr, [sp, #0x28]
000000000006c17c	add	x1, sp, #0x18
000000000006c180	mov	x0, x25
000000000006c184	mov	w2, #0x4
000000000006c188	mov	w3, #0x2
000000000006c18c	bl	__ZN16ccStreamUnpacker12_AsciiStringERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEii
000000000006c190	add	x0, x19, #0xe0
000000000006c194	add	x1, sp, #0x18
000000000006c198	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000006c19c	ldrsb	w8, [sp, #0x2f]
000000000006c1a0	tbz	w8, #0x1f, 0x6c1c8
000000000006c1a4	ldr	x0, [sp, #0x18]
000000000006c1a8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000006c1ac	cbnz	x27, 0x6c1cc
000000000006c1b0	b	0x6c250
000000000006c1b4	mov	x0, x25
000000000006c1b8	mov	w1, #0x6
000000000006c1bc	mov	w2, #0x1
000000000006c1c0	bl	__ZN16ccStreamUnpacker10_CompactlyEjj
000000000006c1c4	str	w0, [x19, #0xf8]
000000000006c1c8	cbz	x27, 0x6c250
000000000006c1cc	ldr	w8, [x19, #0x60]
000000000006c1d0	cmn	w8, #0x1
000000000006c1d4	b.eq	0x6c1fc
000000000006c1d8	tbnz	w22, #0x0, 0x6c20c
000000000006c1dc	mov	x0, x26
000000000006c1e0	mov	w1, #-0x1
000000000006c1e4	bl	__ZNK5ccSet7NextMemEi
000000000006c1e8	mov	x1, x0
000000000006c1ec	mov	x0, x23
000000000006c1f0	bl	__ZNK9cSerCtiIn31BM_CanonicalIndex_W_Atom_to_MolEi
000000000006c1f4	str	x0, [sp, #0x10]
000000000006c1f8	b	0x6c254
000000000006c1fc	ldr	w8, [x19, #0xb8]
000000000006c200	cmn	w8, #0x1
000000000006c204	b.eq	0x6c3a4
000000000006c208	tbz	w22, #0x0, 0x6c414
000000000006c20c	adrp	x1, 2390 ; 0x9c2000
000000000006c210	add	x1, x1, #0x98
000000000006c214	adrp	x2, 2409 ; 0x9d5000
000000000006c218	add	x2, x2, #0xc68
000000000006c21c	mov	x0, x27
000000000006c220	mov	x3, #0x0
000000000006c224	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000006c228	str	x0, [sp, #0x10]
000000000006c22c	b	0x6c254
000000000006c230	mov	x0, x25
000000000006c234	mov	w1, #0xe
000000000006c238	mov	w2, #0x5
000000000006c23c	bl	__ZN16ccStreamUnpacker10_CompactlyEjj
000000000006c240	ucvtf	s0, w0
000000000006c244	fcvt	d0, s0
000000000006c248	str	d0, [x19, #0xd8]
000000000006c24c	cbnz	x27, 0x6c1cc
000000000006c250	str	xzr, [sp, #0x10]
000000000006c254	mov	x0, x25
000000000006c258	mov	w1, #0x2
000000000006c25c	mov	w2, #0x2
000000000006c260	bl	__ZN16ccStreamUnpacker10_CompactlyEjj
000000000006c264	mov	x28, x0
000000000006c268	str	x20, [sp, #0x8]
000000000006c26c	cmp	w0, #0x1
000000000006c270	b.lt	0x6c2b8
000000000006c274	mov	w27, #0x0
000000000006c278	mov	w20, #0x1
000000000006c27c	mov	x0, x23
000000000006c280	mov	x1, x25
000000000006c284	mov	x2, x19
000000000006c288	mov	x3, #0x0
000000000006c28c	mov	x4, #0x0
000000000006c290	mov	x5, x22
000000000006c294	mov	x6, x24
000000000006c298	bl	__ZNK9cSerCtiIn26BM_ReadOneMoleculePropertyER16ccStreamUnpackerP18ccMoleculePropertyP20ccMoleculeOrReactionP16ccAbasTargetInfobPP5ccErr
000000000006c29c	tbz	w0, #0x0, 0x6c3fc
000000000006c2a0	add	w27, w27, #0x1
000000000006c2a4	cmp	w27, w28
000000000006c2a8	cset	w20, lt
000000000006c2ac	cmp	w28, w27
000000000006c2b0	b.ne	0x6c27c
000000000006c2b4	b	0x6c2bc
000000000006c2b8	mov	w20, #0x0
000000000006c2bc	add	x8, sp, #0x18
000000000006c2c0	mov	x0, x23
000000000006c2c4	mov	x1, x26
000000000006c2c8	mov	x2, x22
000000000006c2cc	bl	__ZNK9cSerCtiIn35BM_CanonicalIndex_W_or_F_to_AtomNumERK5ccSetb
000000000006c2d0	add	x1, sp, #0x18
000000000006c2d4	mov	x0, x26
000000000006c2d8	bl	__ZN5ccSetaSERKS_
000000000006c2dc	add	x0, sp, #0x18
000000000006c2e0	bl	__ZN5ccSetD1Ev
000000000006c2e4	add	x24, x19, #0x68
000000000006c2e8	add	x8, sp, #0x18
000000000006c2ec	mov	x0, x23
000000000006c2f0	mov	x1, x24
000000000006c2f4	mov	x2, x22
000000000006c2f8	bl	__ZNK9cSerCtiIn35BM_CanonicalIndex_W_or_F_to_BondNumERK5ccSetb
000000000006c2fc	add	x1, sp, #0x18
000000000006c300	mov	x0, x24
000000000006c304	bl	__ZN5ccSetaSERKS_
000000000006c308	add	x0, sp, #0x18
000000000006c30c	bl	__ZN5ccSetD1Ev
000000000006c310	cbz	x21, 0x6c334
000000000006c314	mov	x0, x21
000000000006c318	ldr	x8, [x0, #0xd0]!
000000000006c31c	ldur	x10, [x0, #-0x8]
000000000006c320	cmp	x10, x8
000000000006c324	b.hs	0x6c35c
000000000006c328	str	x19, [x10], #0x8
000000000006c32c	str	x10, [x21, #0xc8]
000000000006c330	b	0x6c4c0
000000000006c334	ldr	x9, [sp, #0x10]
000000000006c338	cbz	x9, 0x6c3d8
000000000006c33c	mov	x0, x9
000000000006c340	ldr	x8, [x0, #0xa0]!
000000000006c344	ldur	x10, [x0, #-0x8]
000000000006c348	cmp	x10, x8
000000000006c34c	b.hs	0x6c434
000000000006c350	str	x19, [x10], #0x8
000000000006c354	str	x10, [x9, #0x98]
000000000006c358	b	0x6c4c0
000000000006c35c	sub	x22, x0, #0x10
000000000006c360	ldr	x9, [x22]
000000000006c364	sub	x10, x10, x9
000000000006c368	asr	x23, x10, #3
000000000006c36c	add	x10, x23, #0x1
000000000006c370	lsr	x11, x10, #61
000000000006c374	cbnz	x11, 0x6c5d8
000000000006c378	mov	x11, #0x7ffffffffffffff8
000000000006c37c	sub	x8, x8, x9
000000000006c380	asr	x9, x8, #2
000000000006c384	cmp	x9, x10
000000000006c388	csel	x9, x9, x10, hi
000000000006c38c	cmp	x8, x11
000000000006c390	mov	x8, #0x1fffffffffffffff
000000000006c394	csel	x1, x9, x8, lo
000000000006c398	cbz	x1, 0x6c47c
000000000006c39c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP18ccMoleculePropertyEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000006c3a0	b	0x6c480
000000000006c3a4	adrp	x1, 2219 ; 0x917000
; ... (truncated 181 instructions)
```

### `cSerCtiIn::BM_Read_CrossFragmentProperties(ccStreamUnpacker&, ccMoleculeOrReaction*, ccAbasTargetInfo*, bool, ccErr**) const`

- **符号原名**：`__ZNK9cSerCtiIn31BM_Read_CrossFragmentPropertiesER16ccStreamUnpackerP20ccMoleculeOrReactionP16ccAbasTargetInfobPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：405 行

```asm
00000000000662fc	sub	sp, sp, #0x140
0000000000066300	stp	x28, x27, [sp, #0xe0]
0000000000066304	stp	x26, x25, [sp, #0xf0]
0000000000066308	stp	x24, x23, [sp, #0x100]
000000000006630c	stp	x22, x21, [sp, #0x110]
0000000000066310	stp	x20, x19, [sp, #0x120]
0000000000066314	stp	x29, x30, [sp, #0x130]
0000000000066318	add	x29, sp, #0x130
000000000006631c	stp	x5, x3, [sp]
0000000000066320	mov	x20, x4
0000000000066324	mov	x22, x2
0000000000066328	mov	x23, x1
000000000006632c	mov	x24, x0
0000000000066330	ldr	x0, [x0, #0x1b8]
0000000000066334	cbz	x0, 0x66470
0000000000066338	mov	w1, #-0x1
000000000006633c	bl	__ZNK5ccSet7NextMemEi
0000000000066340	cmn	w0, #0x1
0000000000066344	b.eq	0x66470
0000000000066348	mov	x25, x0
000000000006634c	ldr	x8, [sp, #0x8]
0000000000066350	add	x26, x8, #0x350
0000000000066354	mov	w21, #0xf0
0000000000066358	mov	x0, x24
000000000006635c	mov	x1, x25
0000000000066360	mov	x2, x20
0000000000066364	bl	__ZNK9cSerCtiIn35BM_CanonicalIndex_W_or_F_to_AtomNumEib
0000000000066368	str	w0, [sp, #0x10]
000000000006636c	cbz	x22, 0x6639c
0000000000066370	cbz	w20, 0x663c8
0000000000066374	mov	x19, x0
0000000000066378	mov	x0, x22
000000000006637c	adrp	x1, 2396 ; 0x9c2000
0000000000066380	add	x1, x1, #0x98
0000000000066384	adrp	x2, 2415 ; 0x9d5000
0000000000066388	add	x2, x2, #0xc68
000000000006638c	mov	x3, #0x0
0000000000066390	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000066394	mov	x28, x0
0000000000066398	b	0x663dc
000000000006639c	add	x8, sp, #0x10
00000000000663a0	str	x8, [sp, #0x68]
00000000000663a4	add	x1, sp, #0x10
00000000000663a8	add	x3, sp, #0x68
00000000000663ac	sub	x4, x29, #0x60
00000000000663b0	mov	x0, x26
00000000000663b4	adrp	x2, 2366 ; 0x9a4000
00000000000663b8	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000000663bc	bl	__ZNSt3__16__treeINS_12__value_typeIi8ccGeom3dEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
00000000000663c0	add	x19, x0, #0x28
00000000000663c4	b	0x66444
00000000000663c8	mov	x0, x24
00000000000663cc	mov	x1, x25
00000000000663d0	bl	__ZNK9cSerCtiIn31BM_CanonicalIndex_W_Atom_to_MolEi
00000000000663d4	mov	x28, x0
00000000000663d8	ldr	w19, [sp, #0x10]
00000000000663dc	ldr	x8, [x28]
00000000000663e0	ldr	x8, [x8, #0x190]
00000000000663e4	mov	x0, x28
00000000000663e8	mov	x1, x19
00000000000663ec	blr	x8
00000000000663f0	mov	x27, x0
00000000000663f4	mov	w0, #0x188
00000000000663f8	bl	0x889298 ; symbol stub for: __Znwm
00000000000663fc	mov	x19, x0
0000000000066400	mov	w1, #0x0
0000000000066404	bl	__ZN8ccGeom3dC1ENS_12GeometryTypeE
0000000000066408	mov	x0, x19
000000000006640c	mov	x1, x27
0000000000066410	bl	__ZN6ccAtomaSERKS_
0000000000066414	str	w21, [x19, #0x14]
0000000000066418	ldrsw	x27, [sp, #0x10]
000000000006641c	ldr	x8, [x28]
0000000000066420	ldr	x8, [x8, #0x190]
0000000000066424	mov	x0, x28
0000000000066428	mov	x1, x27
000000000006642c	blr	x8
0000000000066430	bl	__ZN6ccAtom6DeleteEv
0000000000066434	ldr	x8, [x28, #0xe0]
0000000000066438	str	xzr, [x8, x27, lsl #3]
000000000006643c	ldr	x8, [x28, #0xe0]
0000000000066440	str	x19, [x8, x27, lsl #3]
0000000000066444	mov	x0, x24
0000000000066448	mov	x1, x23
000000000006644c	mov	x2, x19
0000000000066450	mov	x3, x20
0000000000066454	bl	__ZNK9cSerCtiIn13BM_ReadGeom3dER16ccStreamUnpackerR8ccGeom3dbPP5ccErr
0000000000066458	ldr	x0, [x24, #0x1b8]
000000000006645c	mov	x1, x25
0000000000066460	bl	__ZNK5ccSet7NextMemEi
0000000000066464	mov	x25, x0
0000000000066468	cmn	w0, #0x1
000000000006646c	b.ne	0x66358
0000000000066470	ldr	x0, [x24, #0x1c0]
0000000000066474	cbz	x0, 0x665f8
0000000000066478	mov	w1, #-0x1
000000000006647c	bl	__ZNK5ccSet7NextMemEi
0000000000066480	cmn	w0, #0x1
0000000000066484	b.eq	0x665f8
0000000000066488	mov	x25, x0
000000000006648c	cmp	w20, #0x0
0000000000066490	mov	w8, #0x188
0000000000066494	mov	w9, #0x238
0000000000066498	csel	x21, x9, x8, ne
000000000006649c	ldr	x8, [sp, #0x8]
00000000000664a0	add	x26, x8, #0x320
00000000000664a4	mov	x0, x24
00000000000664a8	mov	x1, x25
00000000000664ac	mov	x2, x20
00000000000664b0	bl	__ZNK9cSerCtiIn35BM_CanonicalIndex_W_or_F_to_AtomNumEib
00000000000664b4	stur	w0, [x29, #-0x6c]
00000000000664b8	add	x0, sp, #0x68
00000000000664bc	mov	w1, #-0x1
00000000000664c0	bl	__ZN5ccSetC1Ei
00000000000664c4	ldr	w2, [x24, x21]
00000000000664c8	add	x1, sp, #0x68
00000000000664cc	mov	x0, x23
00000000000664d0	bl	__Z11ccUnpackSetR16ccStreamUnpackerR5ccSeti
00000000000664d4	add	x8, sp, #0x10
00000000000664d8	add	x1, sp, #0x68
00000000000664dc	mov	x0, x24
00000000000664e0	mov	x2, x20
00000000000664e4	bl	__ZNK9cSerCtiIn35BM_CanonicalIndex_W_or_F_to_AtomNumERK5ccSetb
00000000000664e8	cbz	x22, 0x66510
00000000000664ec	cbz	w20, 0x66544
00000000000664f0	mov	x0, x22
00000000000664f4	adrp	x1, 2396 ; 0x9c2000
00000000000664f8	add	x1, x1, #0x98
00000000000664fc	adrp	x2, 2415 ; 0x9d5000
0000000000066500	add	x2, x2, #0xc68
0000000000066504	mov	x3, #0x0
0000000000066508	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000006650c	b	0x66550
0000000000066510	sub	x8, x29, #0x6c
0000000000066514	stur	x8, [x29, #-0x60]
0000000000066518	sub	x1, x29, #0x6c
000000000006651c	sub	x3, x29, #0x60
0000000000066520	sub	x4, x29, #0x68
0000000000066524	mov	x0, x26
0000000000066528	adrp	x2, 2366 ; 0x9a4000
000000000006652c	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000066530	bl	__ZNSt3__16__treeINS_12__value_typeIi5ccSetEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
0000000000066534	add	x0, x0, #0x28
0000000000066538	add	x1, sp, #0x10
000000000006653c	bl	__ZN5ccSetaSERKS_
0000000000066540	b	0x665d0
0000000000066544	mov	x0, x24
0000000000066548	mov	x1, x25
000000000006654c	bl	__ZNK9cSerCtiIn31BM_CanonicalIndex_W_Atom_to_MolEi
0000000000066550	mov	x19, x0
0000000000066554	cbz	x0, 0x665d0
0000000000066558	ldur	w1, [x29, #-0x6c]
000000000006655c	ldr	x8, [x19]
0000000000066560	ldr	x8, [x8, #0x190]
0000000000066564	mov	x0, x19
0000000000066568	blr	x8
000000000006656c	mov	x27, x0
0000000000066570	mov	w0, #0xb8
0000000000066574	bl	0x889298 ; symbol stub for: __Znwm
0000000000066578	mov	x28, x0
000000000006657c	bl	__ZN15ccVarAttachAtomC1Ev
0000000000066580	mov	x0, x28
0000000000066584	mov	x1, x27
0000000000066588	bl	__ZN6ccAtomaSERKS_
000000000006658c	mov	w8, #0xe9
0000000000066590	str	w8, [x28, #0x14]
0000000000066594	ldur	w27, [x29, #-0x6c]
0000000000066598	ldr	x8, [x19]
000000000006659c	ldr	x8, [x8, #0x190]
00000000000665a0	mov	x0, x19
00000000000665a4	mov	x1, x27
00000000000665a8	blr	x8
00000000000665ac	bl	__ZN6ccAtom6DeleteEv
00000000000665b0	sxtw	x8, w27
00000000000665b4	ldr	x9, [x19, #0xe0]
00000000000665b8	str	xzr, [x9, x8, lsl #3]
00000000000665bc	ldr	x9, [x19, #0xe0]
00000000000665c0	str	x28, [x9, x8, lsl #3]
00000000000665c4	add	x0, x28, #0x60
00000000000665c8	add	x1, sp, #0x10
00000000000665cc	bl	__ZN5ccSetaSERKS_
00000000000665d0	add	x0, sp, #0x10
00000000000665d4	bl	__ZN5ccSetD1Ev
00000000000665d8	add	x0, sp, #0x68
00000000000665dc	bl	__ZN5ccSetD1Ev
00000000000665e0	ldr	x0, [x24, #0x1c0]
00000000000665e4	mov	x1, x25
00000000000665e8	bl	__ZNK5ccSet7NextMemEi
00000000000665ec	mov	x25, x0
00000000000665f0	cmn	w0, #0x1
00000000000665f4	b.ne	0x664a4
00000000000665f8	ldr	x0, [x24, #0x1c8]
00000000000665fc	cbz	x0, 0x66790
0000000000066600	mov	w1, #-0x1
0000000000066604	bl	__ZNK5ccSet7NextMemEi
0000000000066608	cmn	w0, #0x1
000000000006660c	b.eq	0x66790
0000000000066610	mov	x25, x0
0000000000066614	cmp	w20, #0x0
0000000000066618	mov	w8, #0x18c
000000000006661c	mov	w9, #0x23c
0000000000066620	csel	x21, x9, x8, ne
0000000000066624	mov	x0, x24
0000000000066628	mov	x1, x25
000000000006662c	mov	x2, x20
0000000000066630	bl	__ZNK9cSerCtiIn35BM_CanonicalIndex_W_or_F_to_AtomNumEib
0000000000066634	mov	x28, x0
0000000000066638	add	x0, sp, #0x68
000000000006663c	mov	w1, #-0x1
0000000000066640	bl	__ZN5ccSetC1Ei
0000000000066644	ldr	w2, [x24, x21]
0000000000066648	add	x1, sp, #0x68
000000000006664c	mov	x0, x23
0000000000066650	bl	__Z11ccUnpackSetR16ccStreamUnpackerR5ccSeti
0000000000066654	add	x8, sp, #0x10
0000000000066658	add	x1, sp, #0x68
000000000006665c	mov	x0, x24
0000000000066660	mov	x2, x20
0000000000066664	bl	__ZNK9cSerCtiIn35BM_CanonicalIndex_W_or_F_to_BondNumERK5ccSetb
0000000000066668	cbz	x22, 0x66690
000000000006666c	cbz	w20, 0x666c0
0000000000066670	mov	x0, x22
0000000000066674	adrp	x1, 2396 ; 0x9c2000
0000000000066678	add	x1, x1, #0x98
000000000006667c	adrp	x2, 2415 ; 0x9d5000
0000000000066680	add	x2, x2, #0xc68
0000000000066684	mov	x3, #0x0
0000000000066688	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000006668c	b	0x666cc
0000000000066690	ldr	w1, [x24, #0x18c]
0000000000066694	add	x0, sp, #0x10
0000000000066698	mov	w2, #0x0
000000000006669c	mov	w3, #0x1
00000000000666a0	bl	__ZN5ccSet6ResizeEibb
00000000000666a4	ldr	x8, [sp, #0x8]
00000000000666a8	ldr	x8, [x8, #0x338]
00000000000666ac	mov	w9, #0x58
00000000000666b0	smaddl	x0, w28, w9, x8
00000000000666b4	add	x1, sp, #0x10
00000000000666b8	bl	__ZN5ccSetaSERKS_
00000000000666bc	b	0x66768
00000000000666c0	mov	x0, x24
00000000000666c4	mov	x1, x25
00000000000666c8	bl	__ZNK9cSerCtiIn31BM_CanonicalIndex_W_Atom_to_MolEi
00000000000666cc	mov	x19, x0
00000000000666d0	cbz	x0, 0x66768
00000000000666d4	ldr	x8, [x19]
00000000000666d8	ldr	x8, [x8, #0x138]
00000000000666dc	mov	x0, x19
00000000000666e0	blr	x8
; ... (truncated 155 instructions)
```

### `cSerCtiIn::Dump() const`

- **符号原名**：`__ZNK9cSerCtiIn4DumpEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：367 行

```asm
00000000000595f0	sub	sp, sp, #0x60
00000000000595f4	stp	x22, x21, [sp, #0x30]
00000000000595f8	stp	x20, x19, [sp, #0x40]
00000000000595fc	stp	x29, x30, [sp, #0x50]
0000000000059600	add	x29, sp, #0x50
0000000000059604	mov	x19, x0
0000000000059608	adrp	x21, 2460 ; 0x9f5000
000000000005960c	add	x21, x21, #0x968
0000000000059610	ldr	w8, [x21, #0x74]
0000000000059614	cbnz	w8, 0x59674
0000000000059618	mov	x8, x21
000000000005961c	ldr	x9, [x8, #0x78]!
0000000000059620	ldur	x9, [x9, #-0x18]
0000000000059624	add	x0, x8, x9
0000000000059628	add	x8, sp, #0x8
000000000005962c	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
0000000000059630	adrp	x1, 2379 ; 0x9a4000
0000000000059634	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
0000000000059638	add	x0, sp, #0x8
000000000005963c	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
0000000000059640	ldr	x8, [x0]
0000000000059644	ldr	x8, [x8, #0x38]
0000000000059648	mov	w1, #0xa
000000000005964c	blr	x8
0000000000059650	mov	x20, x0
0000000000059654	add	x0, sp, #0x8
0000000000059658	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000005965c	add	x21, x21, #0x78
0000000000059660	mov	x0, x21
0000000000059664	mov	x1, x20
0000000000059668	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000005966c	mov	x0, x21
0000000000059670	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
0000000000059674	adrp	x0, 2460 ; 0x9f5000
0000000000059678	add	x0, x0, #0x968
000000000005967c	adrp	x1, 2238 ; 0x917000
0000000000059680	add	x1, x1, #0x1f1 ; literal pool for: "------ Ser Ct ------"
0000000000059684	bl	__ZN8ccOutputlsEPKc
0000000000059688	ldr	w8, [x0, #0x74]
000000000005968c	cbnz	w8, 0x596e8
0000000000059690	mov	x20, x0
0000000000059694	ldr	x8, [x20, #0x78]!
0000000000059698	ldur	x8, [x8, #-0x18]
000000000005969c	add	x0, x20, x8
00000000000596a0	add	x8, sp, #0x8
00000000000596a4	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000000596a8	adrp	x1, 2379 ; 0x9a4000
00000000000596ac	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000000596b0	add	x0, sp, #0x8
00000000000596b4	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000000596b8	ldr	x8, [x0]
00000000000596bc	ldr	x8, [x8, #0x38]
00000000000596c0	mov	w1, #0xa
00000000000596c4	blr	x8
00000000000596c8	mov	x21, x0
00000000000596cc	add	x0, sp, #0x8
00000000000596d0	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000000596d4	mov	x0, x20
00000000000596d8	mov	x1, x21
00000000000596dc	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000000596e0	mov	x0, x20
00000000000596e4	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000000596e8	mov	x0, x19
00000000000596ec	bl	__ZNK11cSerCtiBase4DumpEv
00000000000596f0	adrp	x0, 2460 ; 0x9f5000
00000000000596f4	add	x0, x0, #0x968
00000000000596f8	adrp	x1, 2238 ; 0x917000
00000000000596fc	add	x1, x1, #0x206 ; literal pool for: "Binary: "
0000000000059700	bl	__ZN8ccOutputlsEPKc
0000000000059704	ldr	x8, [x19, #0x190]
0000000000059708	cbz	x8, 0x59834
000000000005970c	ldp	x0, x8, [x8]
0000000000059710	cmp	x0, x8
0000000000059714	b.eq	0x59834
0000000000059718	sub	w8, w8, w0
000000000005971c	lsl	w1, w8, #3
0000000000059720	adrp	x3, 2238 ; 0x917000
0000000000059724	add	x3, x3, #0xc3 ; literal pool for: "<>"
0000000000059728	add	x20, sp, #0x8
000000000005972c	add	x8, sp, #0x8
0000000000059730	mov	w2, #0x0
0000000000059734	mov	w4, #0x40
0000000000059738	mov	w5, #0x1
000000000005973c	mov	w6, #-0x1
0000000000059740	bl	__Z17ccBitStreamToTextPKvibPKcibi
0000000000059744	ldrsb	w8, [sp, #0x1f]
0000000000059748	ldr	x9, [sp, #0x8]
000000000005974c	cmp	w8, #0x0
0000000000059750	csel	x1, x9, x20, lt
0000000000059754	adrp	x0, 2460 ; 0x9f5000
0000000000059758	add	x0, x0, #0x968
000000000005975c	bl	__ZN8ccOutputlsEPKc
0000000000059760	mov	x21, x0
0000000000059764	ldr	w8, [x0, #0x74]
0000000000059768	cbnz	w8, 0x59820
000000000005976c	mov	x20, x21
0000000000059770	ldr	x8, [x20, #0x78]!
0000000000059774	ldur	x8, [x8, #-0x18]
0000000000059778	add	x0, x20, x8
000000000005977c	add	x8, sp, #0x28
0000000000059780	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
0000000000059784	adrp	x1, 2379 ; 0x9a4000
0000000000059788	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000005978c	add	x0, sp, #0x28
0000000000059790	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
0000000000059794	ldr	x8, [x0]
0000000000059798	ldr	x8, [x8, #0x38]
000000000005979c	mov	w1, #0xa
00000000000597a0	blr	x8
00000000000597a4	mov	x22, x0
00000000000597a8	add	x0, sp, #0x28
00000000000597ac	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000000597b0	mov	x0, x20
00000000000597b4	mov	x1, x22
00000000000597b8	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000000597bc	mov	x0, x20
00000000000597c0	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000000597c4	ldr	w8, [x21, #0x74]
00000000000597c8	cbnz	w8, 0x59820
00000000000597cc	ldr	x8, [x20]
00000000000597d0	ldur	x8, [x8, #-0x18]
00000000000597d4	add	x0, x20, x8
00000000000597d8	add	x8, sp, #0x28
00000000000597dc	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000000597e0	adrp	x1, 2379 ; 0x9a4000
00000000000597e4	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000000597e8	add	x0, sp, #0x28
00000000000597ec	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000000597f0	ldr	x8, [x0]
00000000000597f4	ldr	x8, [x8, #0x38]
00000000000597f8	mov	w1, #0xa
00000000000597fc	blr	x8
0000000000059800	mov	x21, x0
0000000000059804	add	x0, sp, #0x28
0000000000059808	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000005980c	mov	x0, x20
0000000000059810	mov	x1, x21
0000000000059814	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000059818	mov	x0, x20
000000000005981c	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
0000000000059820	ldrsb	w8, [sp, #0x1f]
0000000000059824	tbz	w8, #0x1f, 0x59908
0000000000059828	ldr	x0, [sp, #0x8]
000000000005982c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000059830	b	0x59908
0000000000059834	adrp	x0, 2460 ; 0x9f5000
0000000000059838	add	x0, x0, #0x968
000000000005983c	adrp	x1, 2238 ; 0x917000
0000000000059840	add	x1, x1, #0x20f ; literal pool for: "(empty)"
0000000000059844	bl	__ZN8ccOutputlsEPKc
0000000000059848	ldr	w8, [x0, #0x74]
000000000005984c	cbnz	w8, 0x59908
0000000000059850	mov	x21, x0
0000000000059854	mov	x20, x0
0000000000059858	ldr	x8, [x20, #0x78]!
000000000005985c	ldur	x8, [x8, #-0x18]
0000000000059860	add	x0, x20, x8
0000000000059864	add	x8, sp, #0x8
0000000000059868	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000005986c	adrp	x1, 2379 ; 0x9a4000
0000000000059870	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
0000000000059874	add	x0, sp, #0x8
0000000000059878	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000005987c	ldr	x8, [x0]
0000000000059880	ldr	x8, [x8, #0x38]
0000000000059884	mov	w1, #0xa
0000000000059888	blr	x8
000000000005988c	mov	x22, x0
0000000000059890	add	x0, sp, #0x8
0000000000059894	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000059898	mov	x0, x20
000000000005989c	mov	x1, x22
00000000000598a0	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000000598a4	mov	x0, x20
00000000000598a8	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000000598ac	ldr	w8, [x21, #0x74]
00000000000598b0	cbnz	w8, 0x59908
00000000000598b4	ldr	x8, [x20]
00000000000598b8	ldur	x8, [x8, #-0x18]
00000000000598bc	add	x0, x20, x8
00000000000598c0	add	x8, sp, #0x8
00000000000598c4	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000000598c8	adrp	x1, 2379 ; 0x9a4000
00000000000598cc	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000000598d0	add	x0, sp, #0x8
00000000000598d4	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000000598d8	ldr	x8, [x0]
00000000000598dc	ldr	x8, [x8, #0x38]
00000000000598e0	mov	w1, #0xa
00000000000598e4	blr	x8
00000000000598e8	mov	x21, x0
00000000000598ec	add	x0, sp, #0x8
00000000000598f0	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000000598f4	mov	x0, x20
00000000000598f8	mov	x1, x21
00000000000598fc	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000059900	mov	x0, x20
0000000000059904	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
0000000000059908	add	x0, x19, #0x88
000000000005990c	bl	__ZNK11cSerCtiBase11BinaryIndex4DumpEv
0000000000059910	add	x0, x19, #0x18
0000000000059914	bl	__ZNK11cSerCtiBase12Intermediary4DumpEv
0000000000059918	adrp	x20, 2460 ; 0x9f5000
000000000005991c	add	x20, x20, #0x968
0000000000059920	adrp	x1, 2238 ; 0x917000
0000000000059924	add	x1, x1, #0x217 ; literal pool for: "Text: "
0000000000059928	mov	x0, x20
000000000005992c	bl	__ZN8ccOutputlsEPKc
0000000000059930	ldrsb	w8, [x19, #0x87]
0000000000059934	tbnz	w8, #0x1f, 0x59958
0000000000059938	cbz	w8, 0x59960
000000000005993c	add	x9, x19, #0x70
0000000000059940	ldr	x10, [x9]
0000000000059944	cmp	w8, #0x0
0000000000059948	csel	x1, x10, x9, lt
000000000005994c	adrp	x0, 2460 ; 0x9f5000
0000000000059950	add	x0, x0, #0x968
0000000000059954	b	0x59970
0000000000059958	ldr	x9, [x19, #0x78]
000000000005995c	cbnz	x9, 0x5993c
0000000000059960	adrp	x0, 2460 ; 0x9f5000
0000000000059964	add	x0, x0, #0x968
0000000000059968	adrp	x1, 2238 ; 0x917000
000000000005996c	add	x1, x1, #0x21e ; literal pool for: " <undefined>"
0000000000059970	bl	__ZN8ccOutputlsEPKc
0000000000059974	ldr	w8, [x20, #0x74]
0000000000059978	cbnz	w8, 0x599d8
000000000005997c	mov	x8, x20
0000000000059980	ldr	x9, [x8, #0x78]!
0000000000059984	ldur	x9, [x9, #-0x18]
0000000000059988	add	x0, x8, x9
000000000005998c	add	x8, sp, #0x8
0000000000059990	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
0000000000059994	adrp	x1, 2379 ; 0x9a4000
0000000000059998	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000005999c	add	x0, sp, #0x8
00000000000599a0	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000000599a4	ldr	x8, [x0]
00000000000599a8	ldr	x8, [x8, #0x38]
00000000000599ac	mov	w1, #0xa
00000000000599b0	blr	x8
00000000000599b4	mov	x21, x0
00000000000599b8	add	x0, sp, #0x8
00000000000599bc	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000000599c0	add	x20, x20, #0x78
00000000000599c4	mov	x0, x20
00000000000599c8	mov	x1, x21
00000000000599cc	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000000599d0	mov	x0, x20
00000000000599d4	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
; ... (truncated 117 instructions)
```

### `cSerCtiIn::BM_Load_ReactionTopology(ccStreamUnpacker&) const`

- **符号原名**：`__ZNK9cSerCtiIn24BM_Load_ReactionTopologyER16ccStreamUnpacker`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：317 行

```asm
000000000005ce9c	stp	x28, x27, [sp, #-0x60]!
000000000005cea0	stp	x26, x25, [sp, #0x10]
000000000005cea4	stp	x24, x23, [sp, #0x20]
000000000005cea8	stp	x22, x21, [sp, #0x30]
000000000005ceac	stp	x20, x19, [sp, #0x40]
000000000005ceb0	stp	x29, x30, [sp, #0x50]
000000000005ceb4	add	x29, sp, #0x50
000000000005ceb8	mov	x19, x1
000000000005cebc	mov	x20, x0
000000000005cec0	mov	w21, #0x1
000000000005cec4	str	w21, [x0, #0xb8]
000000000005cec8	add	x22, x0, #0x1a0
000000000005cecc	ldrsw	x8, [x0, #0x19c]
000000000005ced0	add	x1, x8, #0x1
000000000005ced4	mov	x0, x22
000000000005ced8	bl	__ZNSt3__16vectorIN11cSerCtiBase10ccRxnUsageENS_9allocatorIS2_EEE6resizeEm
000000000005cedc	ldr	w8, [x20, #0x19c]
000000000005cee0	tbnz	w8, #0x1f, 0x5cfe4
000000000005cee4	mov	x23, #0x0
000000000005cee8	mov	w21, #0x1
000000000005ceec	mov	w24, #0x17
000000000005cef0	mov	w25, #0x4
000000000005cef4	adrp	x26, 2300 ; 0x958000
000000000005cef8	add	x26, x26, #0xd30
000000000005cefc	cmp	x23, #0x0
000000000005cf00	cset	w9, eq
000000000005cf04	cmp	x23, w8, uxtw
000000000005cf08	cset	w8, eq
000000000005cf0c	orr	w27, w9, w8
000000000005cf10	ldr	x28, [x22]
000000000005cf14	b.eq	0x5cf2c
000000000005cf18	ldrh	w8, [x20, #0xc]
000000000005cf1c	cmp	w8, #0x1c
000000000005cf20	b.lo	0x5cf2c
000000000005cf24	ldrb	w8, [x20, #0x9]
000000000005cf28	cbz	w8, 0x5cf7c
000000000005cf2c	mov	x0, x19
000000000005cf30	bl	__ZN16ccStreamUnpacker8_BooleanEv
000000000005cf34	tbz	w0, #0x0, 0x5cf40
000000000005cf38	mov	w8, #0x1
000000000005cf3c	b	0x5cfa4
000000000005cf40	ldr	w0, [x28, x23, lsl #2]
000000000005cf44	sub	w8, w0, #0x1
000000000005cf48	cmp	w8, #0x5
000000000005cf4c	b.hs	0x5cf58
000000000005cf50	lsr	w9, w24, w8
000000000005cf54	tbnz	w9, #0x0, 0x5cf74
000000000005cf58	tbz	w27, #0x0, 0x5cf64
000000000005cf5c	mov	w8, #0x0
000000000005cf60	b	0x5cfa4
000000000005cf64	ldrb	w8, [x20, #0x9]
000000000005cf68	cbz	w8, 0x5cf94
000000000005cf6c	mov	w8, #0x4
000000000005cf70	b	0x5cfa4
000000000005cf74	ldr	w8, [x26, w8, sxtw #2]
000000000005cf78	b	0x5cfa8
000000000005cf7c	mov	x0, x19
000000000005cf80	mov	w1, #0x3
000000000005cf84	mov	w2, #0x1
000000000005cf88	bl	__ZN16ccStreamUnpacker10_CompactlyEjj
000000000005cf8c	str	w0, [x28, x23, lsl #2]
000000000005cf90	b	0x5cf44
000000000005cf94	mov	x0, x19
000000000005cf98	bl	__ZN16ccStreamUnpacker8_BooleanEv
000000000005cf9c	cmp	w0, #0x0
000000000005cfa0	csel	w8, w25, wzr, ne
000000000005cfa4	str	w8, [x28, x23, lsl #2]
000000000005cfa8	cmp	w8, #0x0
000000000005cfac	cset	w9, eq
000000000005cfb0	orr	w9, w27, w9
000000000005cfb4	tbnz	w9, #0x0, 0x5cfd0
000000000005cfb8	ldr	w9, [x20, #0xb8]
000000000005cfbc	add	w9, w9, #0x1
000000000005cfc0	str	w9, [x20, #0xb8]
000000000005cfc4	and	w8, w8, #0xfffffffe
000000000005cfc8	cmp	w8, #0x4
000000000005cfcc	cinc	w21, w21, ne
000000000005cfd0	add	x9, x23, #0x1
000000000005cfd4	ldrsw	x8, [x20, #0x19c]
000000000005cfd8	cmp	x23, x8
000000000005cfdc	mov	x23, x9
000000000005cfe0	b.lt	0x5cefc
000000000005cfe4	ldrh	w8, [x20, #0xc]
000000000005cfe8	cmp	w8, #0x1c
000000000005cfec	b.ls	0x5d058
000000000005cff0	mov	x0, x19
000000000005cff4	bl	__ZN16ccStreamUnpacker8_BooleanEv
000000000005cff8	strb	w0, [x20, #0x15]
000000000005cffc	cbz	w0, 0x5d008
000000000005d000	ldrb	w8, [x20, #0x9]
000000000005d004	cbz	w8, 0x5d074
000000000005d008	mov	x0, x19
000000000005d00c	bl	__ZN16ccStreamUnpacker8_BooleanEv
000000000005d010	cbz	w0, 0x5d024
000000000005d014	add	x1, x20, #0xd8
000000000005d018	mov	x0, x19
000000000005d01c	mov	w2, #-0x2
000000000005d020	bl	__Z11ccUnpackSetR16ccStreamUnpackerR5ccSeti
000000000005d024	mov	x0, x19
000000000005d028	bl	__ZN16ccStreamUnpacker8_BooleanEv
000000000005d02c	cbz	w0, 0x5d058
000000000005d030	add	x1, x20, #0x130
000000000005d034	mov	x0, x19
000000000005d038	mov	w2, #-0x2
000000000005d03c	ldp	x29, x30, [sp, #0x50]
000000000005d040	ldp	x20, x19, [sp, #0x40]
000000000005d044	ldp	x22, x21, [sp, #0x30]
000000000005d048	ldp	x24, x23, [sp, #0x20]
000000000005d04c	ldp	x26, x25, [sp, #0x10]
000000000005d050	ldp	x28, x27, [sp], #0x60
000000000005d054	b	__Z11ccUnpackSetR16ccStreamUnpackerR5ccSeti
000000000005d058	ldp	x29, x30, [sp, #0x50]
000000000005d05c	ldp	x20, x19, [sp, #0x40]
000000000005d060	ldp	x22, x21, [sp, #0x30]
000000000005d064	ldp	x24, x23, [sp, #0x20]
000000000005d068	ldp	x26, x25, [sp, #0x10]
000000000005d06c	ldp	x28, x27, [sp], #0x60
000000000005d070	ret
000000000005d074	ldrb	w8, [x20, #0x8]
000000000005d078	cbz	w8, 0x5d008
000000000005d07c	mov	x0, x19
000000000005d080	mov	w1, #0x7
000000000005d084	mov	w2, #0x2
000000000005d088	bl	__ZN16ccStreamUnpacker10_CompactlyEjj
000000000005d08c	mov	x23, x0
000000000005d090	add	x22, x20, #0xc0
000000000005d094	lsl	w8, w0, #2
000000000005d098	sxtw	x1, w8
000000000005d09c	mov	x0, x22
000000000005d0a0	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE7reserveEm
000000000005d0a4	cmp	w23, #0x1
000000000005d0a8	b.lt	0x5d008
000000000005d0ac	mov	w26, #0x0
000000000005d0b0	add	x24, x20, #0xd0
000000000005d0b4	mov	x28, #0x3fffffffffffffff
000000000005d0b8	mov	x0, x19
000000000005d0bc	mov	x1, x21
000000000005d0c0	mov	w2, #0x2
000000000005d0c4	bl	__ZN16ccStreamUnpacker10_CompactlyEjj
000000000005d0c8	mov	x25, x0
000000000005d0cc	ldp	x9, x8, [x20, #0xc8]
000000000005d0d0	cmp	x9, x8
000000000005d0d4	b.hs	0x5d0e4
000000000005d0d8	str	w25, [x9], #0x4
000000000005d0dc	str	x9, [x20, #0xc8]
000000000005d0e0	b	0x5d168
000000000005d0e4	ldr	x0, [x22]
000000000005d0e8	sub	x10, x9, x0
000000000005d0ec	asr	x27, x10, #2
000000000005d0f0	add	x10, x27, #0x1
000000000005d0f4	lsr	x11, x10, #62
000000000005d0f8	cbnz	x11, 0x5d388
000000000005d0fc	sub	x8, x8, x0
000000000005d100	asr	x11, x8, #1
000000000005d104	cmp	x11, x10
000000000005d108	csel	x10, x11, x10, hi
000000000005d10c	mov	x11, #0x7ffffffffffffffc
000000000005d110	cmp	x8, x11
000000000005d114	csel	x1, x10, x28, lo
000000000005d118	cbz	x1, 0x5d130
000000000005d11c	mov	x0, x24
000000000005d120	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000005d124	mov	x8, x0
000000000005d128	ldp	x0, x9, [x20, #0xc0]
000000000005d12c	b	0x5d134
000000000005d130	mov	x8, #0x0
000000000005d134	add	x10, x8, x27, lsl #2
000000000005d138	mov	x11, x10
000000000005d13c	str	w25, [x11], #0x4
000000000005d140	cmp	x9, x0
000000000005d144	b.eq	0x5d154
000000000005d148	ldr	w12, [x9, #-0x4]!
000000000005d14c	str	w12, [x10, #-0x4]!
000000000005d150	b	0x5d140
000000000005d154	add	x8, x8, x1, lsl #2
000000000005d158	stp	x10, x11, [x20, #0xc0]
000000000005d15c	str	x8, [x20, #0xd0]
000000000005d160	cbz	x0, 0x5d168
000000000005d164	bl	0x889280 ; symbol stub for: __ZdlPv
000000000005d168	mov	x0, x19
000000000005d16c	mov	x1, x21
000000000005d170	mov	w2, #0x2
000000000005d174	bl	__ZN16ccStreamUnpacker10_CompactlyEjj
000000000005d178	mov	x25, x0
000000000005d17c	ldp	x9, x8, [x20, #0xc8]
000000000005d180	cmp	x9, x8
000000000005d184	b.hs	0x5d194
000000000005d188	str	w25, [x9], #0x4
000000000005d18c	str	x9, [x20, #0xc8]
000000000005d190	b	0x5d218
000000000005d194	ldr	x0, [x22]
000000000005d198	sub	x10, x9, x0
000000000005d19c	asr	x27, x10, #2
000000000005d1a0	add	x10, x27, #0x1
000000000005d1a4	lsr	x11, x10, #62
000000000005d1a8	cbnz	x11, 0x5d388
000000000005d1ac	sub	x8, x8, x0
000000000005d1b0	asr	x11, x8, #1
000000000005d1b4	cmp	x11, x10
000000000005d1b8	csel	x10, x11, x10, hi
000000000005d1bc	mov	x11, #0x7ffffffffffffffc
000000000005d1c0	cmp	x8, x11
000000000005d1c4	csel	x1, x10, x28, lo
000000000005d1c8	cbz	x1, 0x5d1e0
000000000005d1cc	mov	x0, x24
000000000005d1d0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000005d1d4	mov	x8, x0
000000000005d1d8	ldp	x0, x9, [x20, #0xc0]
000000000005d1dc	b	0x5d1e4
000000000005d1e0	mov	x8, #0x0
000000000005d1e4	add	x10, x8, x27, lsl #2
000000000005d1e8	mov	x11, x10
000000000005d1ec	str	w25, [x11], #0x4
000000000005d1f0	cmp	x9, x0
000000000005d1f4	b.eq	0x5d204
000000000005d1f8	ldr	w12, [x9, #-0x4]!
000000000005d1fc	str	w12, [x10, #-0x4]!
000000000005d200	b	0x5d1f0
000000000005d204	add	x8, x8, x1, lsl #2
000000000005d208	stp	x10, x11, [x20, #0xc0]
000000000005d20c	str	x8, [x20, #0xd0]
000000000005d210	cbz	x0, 0x5d218
000000000005d214	bl	0x889280 ; symbol stub for: __ZdlPv
000000000005d218	mov	x0, x19
000000000005d21c	mov	x1, x21
000000000005d220	mov	w2, #0x2
000000000005d224	bl	__ZN16ccStreamUnpacker10_CompactlyEjj
000000000005d228	mov	x25, x0
000000000005d22c	ldp	x9, x8, [x20, #0xc8]
000000000005d230	cmp	x9, x8
000000000005d234	b.hs	0x5d244
000000000005d238	str	w25, [x9], #0x4
000000000005d23c	str	x9, [x20, #0xc8]
000000000005d240	b	0x5d2c8
000000000005d244	ldr	x0, [x22]
000000000005d248	sub	x10, x9, x0
000000000005d24c	asr	x27, x10, #2
000000000005d250	add	x10, x27, #0x1
000000000005d254	lsr	x11, x10, #62
000000000005d258	cbnz	x11, 0x5d388
000000000005d25c	sub	x8, x8, x0
000000000005d260	asr	x11, x8, #1
000000000005d264	cmp	x11, x10
000000000005d268	csel	x10, x11, x10, hi
000000000005d26c	mov	x11, #0x7ffffffffffffffc
000000000005d270	cmp	x8, x11
000000000005d274	csel	x1, x10, x28, lo
000000000005d278	cbz	x1, 0x5d290
000000000005d27c	mov	x0, x24
000000000005d280	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
; ... (truncated 67 instructions)
```

### `cSerCtiIn::BM_Binary_to_Structure_abti(ccAbasTargetInfo&, ccErr**) const`

- **符号原名**：`__ZNK9cSerCtiIn27BM_Binary_to_Structure_abtiER16ccAbasTargetInfoPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：261 行

```asm
000000000006df54	sub	sp, sp, #0x100
000000000006df58	stp	x28, x27, [sp, #0xa0]
000000000006df5c	stp	x26, x25, [sp, #0xb0]
000000000006df60	stp	x24, x23, [sp, #0xc0]
000000000006df64	stp	x22, x21, [sp, #0xd0]
000000000006df68	stp	x20, x19, [sp, #0xe0]
000000000006df6c	stp	x29, x30, [sp, #0xf0]
000000000006df70	add	x29, sp, #0xf0
000000000006df74	str	x2, [sp, #0x28]
000000000006df78	mov	x21, x1
000000000006df7c	mov	x20, x0
000000000006df80	ldr	x8, [x0]
000000000006df84	ldr	x8, [x8, #0x10]
000000000006df88	blr	x8
000000000006df8c	cmp	w0, #0x1
000000000006df90	b.lt	0x6e200
000000000006df94	ldr	x1, [x20, #0x190]
000000000006df98	cbz	x1, 0x6e200
000000000006df9c	strb	wzr, [x20, #0x1d0]
000000000006dfa0	add	x0, sp, #0x50
000000000006dfa4	mov	w2, #0x0
000000000006dfa8	bl	__ZN16ccStreamUnpackerC1ERKNSt3__16vectorIhNS0_9allocatorIhEEEEb
000000000006dfac	ldr	w1, [x20, #0x88]
000000000006dfb0	add	x0, sp, #0x50
000000000006dfb4	bl	__ZN16ccStreamUnpacker15SetReadPositionEi
000000000006dfb8	add	x4, x21, #0x490
000000000006dfbc	add	x1, sp, #0x50
000000000006dfc0	mov	x0, x20
000000000006dfc4	mov	x2, #0x0
000000000006dfc8	mov	x3, x21
000000000006dfcc	bl	__ZNK9cSerCtiIn16BM_Read_LeadGlobER16ccStreamUnpackerP10ccMoleculeP16ccAbasTargetInfoPNSt3__16vectorI10ccMolFlagsNS6_9allocatorIS8_EEEE
000000000006dfd0	ldr	w8, [x20, #0x88]
000000000006dfd4	ldr	w9, [sp, #0x68]
000000000006dfd8	sub	w9, w9, w8
000000000006dfdc	stp	w8, w9, [x20, #0x8c]
000000000006dfe0	ldrb	w8, [x20, #0x14]
000000000006dfe4	strb	w8, [x21, #0xf8]
000000000006dfe8	add	x0, x20, #0x98
000000000006dfec	ldrsw	x1, [x20, #0x19c]
000000000006dff0	bl	__ZNSt3__16vectorIN11cSerCtiBase6RegionENS_9allocatorIS2_EEE6resizeEm
000000000006dff4	ldrb	w8, [x20, #0x14]
000000000006dff8	cbz	w8, 0x6e018
000000000006dffc	ldr	w1, [x20, #0xb8]
000000000006e000	mov	x0, x21
000000000006e004	bl	__ZN16ccAbasTargetInfo21ZeroAndAllocRxnArraysEi
000000000006e008	add	x0, x21, #0x100
000000000006e00c	ldr	w1, [x20, #0xb8]
000000000006e010	ldr	w2, [x20, #0x188]
000000000006e014	bl	__ZN10ccSetArray14EmptyAndResizeEii
000000000006e018	ldr	x0, [x20, #0x1b8]
000000000006e01c	cbz	x0, 0x6e02c
000000000006e020	ldr	x8, [x0]
000000000006e024	ldr	x8, [x8, #0x8]
000000000006e028	blr	x8
000000000006e02c	str	xzr, [x20, #0x1b8]
000000000006e030	ldr	w8, [x20, #0x19c]
000000000006e034	cmp	w8, #0x1
000000000006e038	str	x21, [sp, #0x20]
000000000006e03c	b.lt	0x6e20c
000000000006e040	mov	x22, #0x0
000000000006e044	mov	w19, #0x0
000000000006e048	str	wzr, [sp, #0x14]
000000000006e04c	add	x8, x21, #0x4a8
000000000006e050	str	x8, [sp, #0x18]
000000000006e054	add	x10, x21, #0x150
000000000006e058	ldr	w8, [sp, #0x68]
000000000006e05c	add	x9, x21, #0x100
000000000006e060	stp	x9, x10, [sp]
000000000006e064	ldr	x24, [x20, #0x98]
000000000006e068	add	x21, x24, x22, lsl #3
000000000006e06c	str	w8, [x21]
000000000006e070	ldp	x25, x28, [x20, #0x1d8]
000000000006e074	ldrh	w8, [x20, #0xc]
000000000006e078	cmp	w8, #0x1d
000000000006e07c	b.lo	0x6e0ac
000000000006e080	ldrb	w8, [x20, #0x15]
000000000006e084	cbz	w8, 0x6e0ac
000000000006e088	add	x0, sp, #0x50
000000000006e08c	bl	__ZN16ccStreamUnpacker8_BooleanEv
000000000006e090	cbz	w0, 0x6e0ac
000000000006e094	add	x0, sp, #0x50
000000000006e098	mov	x1, x22
000000000006e09c	mov	w2, #0x3
000000000006e0a0	bl	__ZN16ccStreamUnpacker10_CompactlyEjj
000000000006e0a4	mov	x27, x0
000000000006e0a8	b	0x6e0d0
000000000006e0ac	add	x1, sp, #0x50
000000000006e0b0	mov	x0, x20
000000000006e0b4	mov	x2, #0x0
000000000006e0b8	ldp	x4, x3, [sp, #0x18]
000000000006e0bc	mov	x5, x22
000000000006e0c0	ldr	x6, [sp, #0x28]
000000000006e0c4	bl	__ZNK9cSerCtiIn17BM_DecodeFragmentER16ccStreamUnpackerP10ccMoleculeP16ccAbasTargetInfoRNSt3__16vectorItNS6_9allocatorItEEEEiPP5ccErr
000000000006e0c8	cbz	w0, 0x6e2f8
000000000006e0cc	mov	w27, #-0x1
000000000006e0d0	ldrb	w8, [x20, #0x14]
000000000006e0d4	cbz	w8, 0x6e1d8
000000000006e0d8	cbz	x22, 0x6e0e8
000000000006e0dc	ldr	x8, [x20, #0x1a0]
000000000006e0e0	ldr	w8, [x8, x22, lsl #2]
000000000006e0e4	cbz	w8, 0x6e13c
000000000006e0e8	mov	x8, x19
000000000006e0ec	add	w8, w19, #0x1
000000000006e0f0	cmn	w27, #0x1
000000000006e0f4	b.eq	0x6e148
000000000006e0f8	mov	x19, x8
000000000006e0fc	sub	w8, w8, #0x1
000000000006e100	str	w8, [sp, #0x4c]
000000000006e104	add	x8, sp, #0x4c
000000000006e108	str	x8, [sp, #0x30]
000000000006e10c	add	x1, sp, #0x4c
000000000006e110	add	x3, sp, #0x30
000000000006e114	sub	x4, x29, #0x60
000000000006e118	ldr	x0, [sp, #0x8]
000000000006e11c	adrp	x2, 2358 ; 0x9a4000
000000000006e120	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000006e124	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000006e128	str	w27, [x0, #0x20]
000000000006e12c	ldr	w8, [sp, #0x14]
000000000006e130	add	w8, w8, #0x1
000000000006e134	str	w8, [sp, #0x14]
000000000006e138	b	0x6e1d8
000000000006e13c	cmn	w27, #0x1
000000000006e140	mov	x8, x19
000000000006e144	b.ne	0x6e1d8
000000000006e148	ldp	x26, x23, [x20, #0x1d8]
000000000006e14c	mov	x9, x8
000000000006e150	ldr	w8, [sp, #0x14]
000000000006e154	mvn	w8, w8
000000000006e158	mov	x19, x9
000000000006e15c	add	w1, w9, w8
000000000006e160	ldr	x0, [sp]
000000000006e164	bl	__ZN10ccSetArrayixEi
000000000006e168	mov	x27, x0
000000000006e16c	sub	x8, x28, x25
000000000006e170	lsr	x1, x8, #2
000000000006e174	ldrb	w8, [x20, #0x9]
000000000006e178	cbz	w8, 0x6e198
000000000006e17c	ldp	x9, x8, [x20, #0x1d8]
000000000006e180	sub	x8, x8, x9
000000000006e184	lsr	x8, x8, #2
000000000006e188	sub	w2, w8, #0x1
000000000006e18c	mov	x0, x27
000000000006e190	bl	__ZN5ccSet9FillRangeEii
000000000006e194	b	0x6e1d8
000000000006e198	sub	x8, x23, x26
000000000006e19c	lsr	x8, x8, #2
000000000006e1a0	sub	w25, w8, w1
000000000006e1a4	cmp	w25, #0x1
000000000006e1a8	b.lt	0x6e1d8
000000000006e1ac	mov	w28, #0x0
000000000006e1b0	mov	x0, x20
000000000006e1b4	mov	x1, x28
000000000006e1b8	bl	__ZNK9cSerCtiIn30BM_CanonicalIndex_F_to_AtomNumEi
000000000006e1bc	mov	x1, x0
000000000006e1c0	mov	x0, x27
000000000006e1c4	mov	w2, #0x1
000000000006e1c8	bl	__ZN5ccSet6SetMemEib
000000000006e1cc	add	w28, w28, #0x1
000000000006e1d0	cmp	w25, w28
000000000006e1d4	b.ne	0x6e1b0
000000000006e1d8	ldr	w8, [sp, #0x68]
000000000006e1dc	ldr	w9, [x21]
000000000006e1e0	sub	w9, w8, w9
000000000006e1e4	add	x10, x24, x22, lsl #3
000000000006e1e8	str	w9, [x10, #0x4]
000000000006e1ec	add	x22, x22, #0x1
000000000006e1f0	ldrsw	x9, [x20, #0x19c]
000000000006e1f4	cmp	x22, x9
000000000006e1f8	b.lt	0x6e064
000000000006e1fc	b	0x6e210
000000000006e200	strb	wzr, [x21, #0xf8]
000000000006e204	mov	w19, #0x1
000000000006e208	b	0x6e304
000000000006e20c	mov	w19, #0x0
000000000006e210	ldr	x21, [sp, #0x20]
000000000006e214	add	x3, x21, #0x180
000000000006e218	ldr	x8, [x21, #0x180]
000000000006e21c	str	x8, [x21, #0x188]
000000000006e220	ldp	x1, x2, [x20, #0xc0]
000000000006e224	add	x0, sp, #0x30
000000000006e228	bl	__ZNKSt3__111__copy_loopINS_17_ClassicAlgPolicyEEclB8ue170006IPiS4_NS_20back_insert_iteratorINS_6vectorIhNS_9allocatorIhEEEEEEEENS_4pairIT_T1_EESC_T0_SD_
000000000006e22c	add	x1, x20, #0xd8
000000000006e230	add	x0, x21, #0x198
000000000006e234	bl	__ZN5ccSetaSERKS_
000000000006e238	add	x1, x20, #0x130
000000000006e23c	add	x0, x21, #0x1f0
000000000006e240	bl	__ZN5ccSetaSERKS_
000000000006e244	ldr	w8, [sp, #0x68]
000000000006e248	str	w8, [x20, #0xb0]
000000000006e24c	add	x1, sp, #0x50
000000000006e250	mov	x0, x20
000000000006e254	mov	x2, #0x0
000000000006e258	mov	x3, x21
000000000006e25c	ldr	x4, [sp, #0x28]
000000000006e260	bl	__ZNK9cSerCtiIn17BM_Read_TrailGlobER16ccStreamUnpackerP20ccMoleculeOrReactionP16ccAbasTargetInfoPP5ccErr
000000000006e264	cbz	w0, 0x6e2f8
000000000006e268	ldr	w8, [sp, #0x68]
000000000006e26c	ldr	w9, [x20, #0xb0]
000000000006e270	sub	w8, w8, w9
000000000006e274	str	w8, [x20, #0xb4]
000000000006e278	ldrb	w8, [x20, #0x14]
000000000006e27c	cbz	w8, 0x6e2f0
000000000006e280	str	w19, [x20, #0xb8]
000000000006e284	stp	xzr, xzr, [sp, #0x30]
000000000006e288	str	xzr, [sp, #0x40]
000000000006e28c	add	x1, x20, #0x1a0
000000000006e290	ldrh	w3, [x20, #0xc]
000000000006e294	add	x2, sp, #0x30
000000000006e298	bl	__ZNK11cSerCtiBase24ccSimpleToNormalRxnUsageERKNSt3__16vectorINS_10ccRxnUsageENS0_9allocatorIS2_EEEERNS1_IhNS3_IhEEEEt
000000000006e29c	ldp	x8, x9, [sp, #0x30]
000000000006e2a0	cmp	x9, x8
000000000006e2a4	b.eq	0x6e2cc
000000000006e2a8	mov	x9, #0x0
000000000006e2ac	ldrb	w8, [x8, x9]
000000000006e2b0	ldr	x10, [x21, #0x138]
000000000006e2b4	strb	w8, [x10, x9]
000000000006e2b8	add	x9, x9, #0x1
000000000006e2bc	ldp	x8, x10, [sp, #0x30]
000000000006e2c0	sub	x10, x10, x8
000000000006e2c4	cmp	x10, x9
000000000006e2c8	b.hi	0x6e2ac
000000000006e2cc	add	x0, x21, #0x100
000000000006e2d0	ldr	w1, [x20, #0xb8]
000000000006e2d4	ldrh	w2, [x21]
000000000006e2d8	mov	w3, #0x1
000000000006e2dc	bl	__ZN10ccSetArray6ResizeEiib
000000000006e2e0	ldr	x0, [sp, #0x30]
000000000006e2e4	cbz	x0, 0x6e2f0
000000000006e2e8	str	x0, [sp, #0x38]
000000000006e2ec	bl	0x889280 ; symbol stub for: __ZdlPv
000000000006e2f0	mov	w19, #0x1
000000000006e2f4	b	0x6e2fc
000000000006e2f8	mov	w19, #0x0
000000000006e2fc	add	x0, sp, #0x50
000000000006e300	bl	__ZN16ccStreamUnpackerD1Ev
000000000006e304	mov	x0, x19
000000000006e308	ldp	x29, x30, [sp, #0xf0]
000000000006e30c	ldp	x20, x19, [sp, #0xe0]
000000000006e310	ldp	x22, x21, [sp, #0xd0]
000000000006e314	ldp	x24, x23, [sp, #0xc0]
000000000006e318	ldp	x26, x25, [sp, #0xb0]
000000000006e31c	ldp	x28, x27, [sp, #0xa0]
000000000006e320	add	sp, sp, #0x100
000000000006e324	ret
000000000006e328	mov	x19, x0
000000000006e32c	ldr	x0, [sp, #0x30]
000000000006e330	cbz	x0, 0x6e358
000000000006e334	str	x0, [sp, #0x38]
000000000006e338	bl	0x889280 ; symbol stub for: __ZdlPv
; ... (truncated 11 instructions)
```

### `cSerCtiIn::BM_ReadOriginalAbNum_NonCanonical(ccStreamUnpacker&, int) const`

- **符号原名**：`__ZNK9cSerCtiIn33BM_ReadOriginalAbNum_NonCanonicalER16ccStreamUnpackeri`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：259 行

```asm
0000000000064a68	sub	sp, sp, #0x70
0000000000064a6c	stp	x28, x27, [sp, #0x10]
0000000000064a70	stp	x26, x25, [sp, #0x20]
0000000000064a74	stp	x24, x23, [sp, #0x30]
0000000000064a78	stp	x22, x21, [sp, #0x40]
0000000000064a7c	stp	x20, x19, [sp, #0x50]
0000000000064a80	stp	x29, x30, [sp, #0x60]
0000000000064a84	add	x29, sp, #0x60
0000000000064a88	ldrb	w8, [x0, #0x9]
0000000000064a8c	cbz	w8, 0x64ab0
0000000000064a90	ldp	x29, x30, [sp, #0x60]
0000000000064a94	ldp	x20, x19, [sp, #0x50]
0000000000064a98	ldp	x22, x21, [sp, #0x40]
0000000000064a9c	ldp	x24, x23, [sp, #0x30]
0000000000064aa0	ldp	x26, x25, [sp, #0x20]
0000000000064aa4	ldp	x28, x27, [sp, #0x10]
0000000000064aa8	add	sp, sp, #0x70
0000000000064aac	ret
0000000000064ab0	mov	x19, x2
0000000000064ab4	mov	x20, x1
0000000000064ab8	mov	x21, x0
0000000000064abc	add	x23, x0, #0x240
0000000000064ac0	ldr	x8, [x0, #0x240]
0000000000064ac4	str	x8, [x0, #0x248]
0000000000064ac8	add	x22, x0, #0x258
0000000000064acc	ldr	x8, [x0, #0x258]
0000000000064ad0	str	x8, [x0, #0x260]
0000000000064ad4	ldrsw	x1, [x0, #0x238]
0000000000064ad8	mov	x0, x23
0000000000064adc	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE7reserveEm
0000000000064ae0	ldrsw	x1, [x21, #0x23c]
0000000000064ae4	mov	x0, x22
0000000000064ae8	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE7reserveEm
0000000000064aec	ldr	w8, [x21, #0x238]
0000000000064af0	cbz	w8, 0x64a90
0000000000064af4	ldr	w8, [x21, #0x188]
0000000000064af8	sub	w1, w8, #0x1
0000000000064afc	mov	x0, x20
0000000000064b00	bl	__ZN16ccStreamUnpacker13_KnownCeilingEj
0000000000064b04	mov	x25, x0
0000000000064b08	ldr	x9, [x21, #0x248]
0000000000064b0c	add	x8, x21, #0x250
0000000000064b10	str	x8, [sp, #0x8]
0000000000064b14	ldr	x8, [x21, #0x250]
0000000000064b18	cmp	x9, x8
0000000000064b1c	b.eq	0x64b2c
0000000000064b20	str	w25, [x9], #0x4
0000000000064b24	str	x9, [x21, #0x248]
0000000000064b28	b	0x64bb8
0000000000064b2c	ldr	x0, [x23]
0000000000064b30	sub	x8, x9, x0
0000000000064b34	asr	x24, x8, #2
0000000000064b38	add	x10, x24, #0x1
0000000000064b3c	lsr	x11, x10, #62
0000000000064b40	cbnz	x11, 0x64e6c
0000000000064b44	asr	x11, x8, #1
0000000000064b48	cmp	x11, x10
0000000000064b4c	csel	x10, x11, x10, hi
0000000000064b50	mov	x11, #0x7ffffffffffffffc
0000000000064b54	mov	x12, #0x3fffffffffffffff
0000000000064b58	cmp	x8, x11
0000000000064b5c	csel	x1, x10, x12, lo
0000000000064b60	cbz	x1, 0x64b7c
0000000000064b64	ldr	x0, [sp, #0x8]
0000000000064b68	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000064b6c	mov	x8, x0
0000000000064b70	ldr	x9, [x21, #0x248]
0000000000064b74	ldr	x0, [x21, #0x240]
0000000000064b78	b	0x64b80
0000000000064b7c	mov	x8, #0x0
0000000000064b80	add	x10, x8, x24, lsl #2
0000000000064b84	add	x8, x8, x1, lsl #2
0000000000064b88	mov	x11, x10
0000000000064b8c	str	w25, [x11], #0x4
0000000000064b90	cmp	x9, x0
0000000000064b94	b.eq	0x64ba4
0000000000064b98	ldr	w12, [x9, #-0x4]!
0000000000064b9c	str	w12, [x10, #-0x4]!
0000000000064ba0	b	0x64b90
0000000000064ba4	str	x10, [x21, #0x240]
0000000000064ba8	str	x11, [x21, #0x248]
0000000000064bac	str	x8, [x21, #0x250]
0000000000064bb0	cbz	x0, 0x64bb8
0000000000064bb4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000064bb8	ldr	w8, [x21, #0x238]
0000000000064bbc	cmp	w8, #0x1
0000000000064bc0	b.le	0x64d88
0000000000064bc4	add	x8, x21, #0x268
0000000000064bc8	str	x8, [sp]
0000000000064bcc	mov	w28, #0x1
0000000000064bd0	mov	w27, #-0x1
0000000000064bd4	mov	x26, #0x3fffffffffffffff
0000000000064bd8	mov	x0, x20
0000000000064bdc	bl	__ZN16ccStreamUnpacker8_BooleanEv
0000000000064be0	cbz	w0, 0x64bec
0000000000064be4	add	w25, w25, #0x1
0000000000064be8	b	0x64c00
0000000000064bec	ldr	w8, [x21, #0x188]
0000000000064bf0	sub	w1, w8, #0x1
0000000000064bf4	mov	x0, x20
0000000000064bf8	bl	__ZN16ccStreamUnpacker13_KnownCeilingEj
0000000000064bfc	mov	x25, x0
0000000000064c00	ldr	x9, [x21, #0x248]
0000000000064c04	ldr	x8, [x21, #0x250]
0000000000064c08	cmp	x9, x8
0000000000064c0c	b.eq	0x64c1c
0000000000064c10	str	w25, [x9], #0x4
0000000000064c14	str	x9, [x21, #0x248]
0000000000064c18	b	0x64ca4
0000000000064c1c	ldr	x0, [x23]
0000000000064c20	sub	x8, x9, x0
0000000000064c24	asr	x24, x8, #2
0000000000064c28	add	x10, x24, #0x1
0000000000064c2c	lsr	x11, x10, #62
0000000000064c30	cbnz	x11, 0x64e6c
0000000000064c34	asr	x11, x8, #1
0000000000064c38	cmp	x11, x10
0000000000064c3c	csel	x10, x11, x10, hi
0000000000064c40	mov	x11, #0x7ffffffffffffffc
0000000000064c44	cmp	x8, x11
0000000000064c48	csel	x1, x10, x26, lo
0000000000064c4c	cbz	x1, 0x64c68
0000000000064c50	ldr	x0, [sp, #0x8]
0000000000064c54	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000064c58	mov	x8, x0
0000000000064c5c	ldr	x9, [x21, #0x248]
0000000000064c60	ldr	x0, [x21, #0x240]
0000000000064c64	b	0x64c6c
0000000000064c68	mov	x8, #0x0
0000000000064c6c	add	x10, x8, x24, lsl #2
0000000000064c70	mov	x11, x10
0000000000064c74	str	w25, [x11], #0x4
0000000000064c78	cmp	x9, x0
0000000000064c7c	b.eq	0x64c8c
0000000000064c80	ldr	w12, [x9, #-0x4]!
0000000000064c84	str	w12, [x10, #-0x4]!
0000000000064c88	b	0x64c78
0000000000064c8c	str	x10, [x21, #0x240]
0000000000064c90	add	x8, x8, x1, lsl #2
0000000000064c94	str	x11, [x21, #0x248]
0000000000064c98	str	x8, [x21, #0x250]
0000000000064c9c	cbz	x0, 0x64ca4
0000000000064ca0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000064ca4	cmp	w28, #0x2
0000000000064ca8	b.lo	0x64cc0
0000000000064cac	mov	x0, x20
0000000000064cb0	bl	__ZN16ccStreamUnpacker8_BooleanEv
0000000000064cb4	cbz	w0, 0x64cc0
0000000000064cb8	add	w27, w27, #0x1
0000000000064cbc	b	0x64cd4
0000000000064cc0	ldr	w8, [x21, #0x18c]
0000000000064cc4	sub	w1, w8, #0x1
0000000000064cc8	mov	x0, x20
0000000000064ccc	bl	__ZN16ccStreamUnpacker13_KnownCeilingEj
0000000000064cd0	mov	x27, x0
0000000000064cd4	ldr	x9, [x21, #0x260]
0000000000064cd8	ldr	x8, [x21, #0x268]
0000000000064cdc	cmp	x9, x8
0000000000064ce0	b.eq	0x64cf0
0000000000064ce4	str	w27, [x9], #0x4
0000000000064ce8	str	x9, [x21, #0x260]
0000000000064cec	b	0x64d78
0000000000064cf0	ldr	x0, [x22]
0000000000064cf4	sub	x8, x9, x0
0000000000064cf8	asr	x24, x8, #2
0000000000064cfc	add	x10, x24, #0x1
0000000000064d00	lsr	x11, x10, #62
0000000000064d04	cbnz	x11, 0x64e64
0000000000064d08	asr	x11, x8, #1
0000000000064d0c	cmp	x11, x10
0000000000064d10	csel	x10, x11, x10, hi
0000000000064d14	mov	x11, #0x7ffffffffffffffc
0000000000064d18	cmp	x8, x11
0000000000064d1c	csel	x1, x10, x26, lo
0000000000064d20	cbz	x1, 0x64d3c
0000000000064d24	ldr	x0, [sp]
0000000000064d28	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000064d2c	mov	x8, x0
0000000000064d30	ldr	x9, [x21, #0x260]
0000000000064d34	ldr	x0, [x21, #0x258]
0000000000064d38	b	0x64d40
0000000000064d3c	mov	x8, #0x0
0000000000064d40	add	x10, x8, x24, lsl #2
0000000000064d44	mov	x11, x10
0000000000064d48	str	w27, [x11], #0x4
0000000000064d4c	cmp	x9, x0
0000000000064d50	b.eq	0x64d60
0000000000064d54	ldr	w12, [x9, #-0x4]!
0000000000064d58	str	w12, [x10, #-0x4]!
0000000000064d5c	b	0x64d4c
0000000000064d60	str	x10, [x21, #0x258]
0000000000064d64	add	x8, x8, x1, lsl #2
0000000000064d68	str	x11, [x21, #0x260]
0000000000064d6c	str	x8, [x21, #0x268]
0000000000064d70	cbz	x0, 0x64d78
0000000000064d74	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000064d78	add	w28, w28, #0x1
0000000000064d7c	ldr	w8, [x21, #0x238]
0000000000064d80	cmp	w28, w8
0000000000064d84	b.lt	0x64bd8
0000000000064d88	cmp	w19, #0x1
0000000000064d8c	b.lt	0x64a90
0000000000064d90	mov	w25, #0x0
0000000000064d94	add	x23, x21, #0x268
0000000000064d98	mov	x26, #0x7ffffffffffffffc
0000000000064d9c	mov	x27, #0x3fffffffffffffff
0000000000064da0	ldr	w8, [x21, #0x18c]
0000000000064da4	sub	w1, w8, #0x1
0000000000064da8	mov	x0, x20
0000000000064dac	bl	__ZN16ccStreamUnpacker13_KnownCeilingEj
0000000000064db0	mov	x24, x0
0000000000064db4	ldr	x9, [x21, #0x260]
0000000000064db8	ldr	x8, [x21, #0x268]
0000000000064dbc	cmp	x9, x8
0000000000064dc0	b.eq	0x64dd0
0000000000064dc4	str	w24, [x9], #0x4
0000000000064dc8	str	x9, [x21, #0x260]
0000000000064dcc	b	0x64e54
0000000000064dd0	ldr	x0, [x22]
0000000000064dd4	sub	x8, x9, x0
0000000000064dd8	asr	x28, x8, #2
0000000000064ddc	add	x10, x28, #0x1
0000000000064de0	lsr	x11, x10, #62
0000000000064de4	cbnz	x11, 0x64e64
0000000000064de8	asr	x11, x8, #1
0000000000064dec	cmp	x11, x10
0000000000064df0	csel	x10, x11, x10, hi
0000000000064df4	cmp	x8, x26
0000000000064df8	csel	x1, x10, x27, lo
0000000000064dfc	cbz	x1, 0x64e18
0000000000064e00	mov	x0, x23
0000000000064e04	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000064e08	mov	x8, x0
0000000000064e0c	ldr	x9, [x21, #0x260]
0000000000064e10	ldr	x0, [x21, #0x258]
0000000000064e14	b	0x64e1c
0000000000064e18	mov	x8, #0x0
0000000000064e1c	add	x10, x8, x28, lsl #2
0000000000064e20	mov	x11, x10
0000000000064e24	str	w24, [x11], #0x4
0000000000064e28	cmp	x9, x0
0000000000064e2c	b.eq	0x64e3c
0000000000064e30	ldr	w12, [x9, #-0x4]!
0000000000064e34	str	w12, [x10, #-0x4]!
0000000000064e38	b	0x64e28
0000000000064e3c	str	x10, [x21, #0x258]
0000000000064e40	add	x8, x8, x1, lsl #2
0000000000064e44	str	x11, [x21, #0x260]
0000000000064e48	str	x8, [x21, #0x268]
0000000000064e4c	cbz	x0, 0x64e54
; ... (truncated 9 instructions)
```

### `cSerCtiIn::BM_ReadBond(ccStreamUnpacker&, ccMolecule*, ccAbasTargetInfo*, int, ccErr**) const`

- **符号原名**：`__ZNK9cSerCtiIn11BM_ReadBondER16ccStreamUnpackerP10ccMoleculeP16ccAbasTargetInfoiPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：242 行

```asm
0000000000064f3c	sub	sp, sp, #0x70
0000000000064f40	stp	x28, x27, [sp, #0x10]
0000000000064f44	stp	x26, x25, [sp, #0x20]
0000000000064f48	stp	x24, x23, [sp, #0x30]
0000000000064f4c	stp	x22, x21, [sp, #0x40]
0000000000064f50	stp	x20, x19, [sp, #0x50]
0000000000064f54	stp	x29, x30, [sp, #0x60]
0000000000064f58	add	x29, sp, #0x60
0000000000064f5c	mov	x23, x5
0000000000064f60	mov	x21, x4
0000000000064f64	mov	x22, x3
0000000000064f68	mov	x25, x2
0000000000064f6c	mov	x28, x1
0000000000064f70	mov	x20, x0
0000000000064f74	ldp	x9, x8, [x0, #0x1f8]
0000000000064f78	cmp	x9, x8
0000000000064f7c	b.eq	0x64f8c
0000000000064f80	str	w21, [x9], #0x4
0000000000064f84	str	x9, [x20, #0x1f8]
0000000000064f88	b	0x65014
0000000000064f8c	add	x8, x20, #0x1f0
0000000000064f90	ldr	x0, [x8]
0000000000064f94	sub	x10, x9, x0
0000000000064f98	asr	x24, x10, #2
0000000000064f9c	add	x11, x24, #0x1
0000000000064fa0	lsr	x12, x11, #62
0000000000064fa4	cbnz	x12, 0x652fc
0000000000064fa8	asr	x8, x10, #1
0000000000064fac	cmp	x8, x11
0000000000064fb0	csel	x8, x8, x11, hi
0000000000064fb4	mov	x11, #0x7ffffffffffffffc
0000000000064fb8	mov	x12, #0x3fffffffffffffff
0000000000064fbc	cmp	x10, x11
0000000000064fc0	csel	x1, x8, x12, lo
0000000000064fc4	cbz	x1, 0x64fdc
0000000000064fc8	add	x0, x20, #0x200
0000000000064fcc	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000064fd0	mov	x8, x0
0000000000064fd4	ldp	x0, x9, [x20, #0x1f0]
0000000000064fd8	b	0x64fe0
0000000000064fdc	mov	x8, #0x0
0000000000064fe0	add	x10, x8, x24, lsl #2
0000000000064fe4	add	x8, x8, x1, lsl #2
0000000000064fe8	mov	x11, x10
0000000000064fec	str	w21, [x11], #0x4
0000000000064ff0	cmp	x9, x0
0000000000064ff4	b.eq	0x65004
0000000000064ff8	ldr	w12, [x9, #-0x4]!
0000000000064ffc	str	w12, [x10, #-0x4]!
0000000000065000	b	0x64ff0
0000000000065004	stp	x10, x11, [x20, #0x1f0]
0000000000065008	str	x8, [x20, #0x200]
000000000006500c	cbz	x0, 0x65014
0000000000065010	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000065014	cbz	x22, 0x65024
0000000000065018	ldr	x8, [x22, #0x20]
000000000006501c	mov	w9, #0x5
0000000000065020	strb	w9, [x8, w21, sxtw]
0000000000065024	add	x2, sp, #0xc
0000000000065028	mov	x1, x28
000000000006502c	mov	x3, x23
0000000000065030	bl	__ZNK9cSerCtiIn16BM_ReadBondOrderER16ccStreamUnpackerR10ccBondCodePP5ccErr
0000000000065034	mov	x23, x0
0000000000065038	cbz	w0, 0x65208
000000000006503c	ldr	w24, [sp, #0xc]
0000000000065040	cmp	w24, #0x7
0000000000065044	b.ne	0x6507c
0000000000065048	mov	x0, x28
000000000006504c	mov	w1, #0x3
0000000000065050	bl	__ZN16ccStreamUnpacker6Read_8Ej
0000000000065054	mov	x24, x0
0000000000065058	mov	x0, x28
000000000006505c	bl	__ZN16ccStreamUnpacker8_BooleanEv
0000000000065060	cbz	w0, 0x6507c
0000000000065064	cbz	x25, 0x65088
0000000000065068	mov	x0, x25
000000000006506c	mov	x1, x21
0000000000065070	bl	__ZN10ccMolecule18ConvertToQueryBondEi
0000000000065074	add	x1, x0, #0x30
0000000000065078	b	0x650a0
000000000006507c	cbnz	x25, 0x650d0
0000000000065080	sxtw	x8, w21
0000000000065084	b	0x65100
0000000000065088	ldr	x8, [x22, #0x20]
000000000006508c	mov	w9, #0x6
0000000000065090	strb	w9, [x8, w21, sxtw]
0000000000065094	ldr	x8, [x22, #0x2f0]
0000000000065098	mov	w9, #0x58
000000000006509c	smaddl	x1, w21, w9, x8
00000000000650a0	mov	x0, x28
00000000000650a4	mov	w2, #0x8
00000000000650a8	bl	__Z11ccUnpackSetR16ccStreamUnpackerR5ccSeti
00000000000650ac	mov	x0, x28
00000000000650b0	mov	w1, #0x2
00000000000650b4	bl	__ZN16ccStreamUnpacker6Read_8Ej
00000000000650b8	mov	x26, x0
00000000000650bc	cbz	x25, 0x650f0
00000000000650c0	mov	x0, x25
00000000000650c4	mov	x1, x21
00000000000650c8	bl	__ZN10ccMolecule18ConvertToQueryBondEi
00000000000650cc	str	w26, [x0, #0x88]
00000000000650d0	ldr	x8, [x25]
00000000000650d4	ldr	x8, [x8, #0x1a0]
00000000000650d8	mov	x0, x25
00000000000650dc	mov	x1, x21
00000000000650e0	blr	x8
00000000000650e4	mov	x25, x0
00000000000650e8	str	w24, [x0, #0x1c]
00000000000650ec	b	0x6510c
00000000000650f0	mov	x8, x21
00000000000650f4	sxtw	x8, w8
00000000000650f8	ldr	x9, [x22, #0x308]
00000000000650fc	strb	w26, [x9, w21, sxtw]
0000000000065100	mov	x25, #0x0
0000000000065104	ldr	x9, [x22, #0x80]
0000000000065108	strh	w24, [x9, x8, lsl #1]
000000000006510c	ldrb	w8, [x20, #0x14]
0000000000065110	cbz	w8, 0x6513c
0000000000065114	ldrb	w8, [x20, #0x12]
0000000000065118	tbnz	w8, #0x1, 0x6513c
000000000006511c	mov	x0, x28
0000000000065120	bl	__ZN16ccStreamUnpacker8_BooleanEv
0000000000065124	cbz	w0, 0x6513c
0000000000065128	mov	x0, x28
000000000006512c	mov	w1, #0x3
0000000000065130	bl	__ZN16ccStreamUnpacker6Read_8Ej
0000000000065134	cbz	x25, 0x65178
0000000000065138	str	w0, [x25, #0x24]
000000000006513c	mov	x26, x20
0000000000065140	ldrb	w8, [x26, #0x9]!
0000000000065144	cbnz	w8, 0x651e4
0000000000065148	cbz	x25, 0x65194
000000000006514c	mov	x0, x28
0000000000065150	ldp	w27, w28, [x25, #0x14]
0000000000065154	cmp	w27, w28
0000000000065158	cset	w19, le
000000000006515c	str	x0, [sp]
0000000000065160	bl	__ZN16ccStreamUnpacker8_BooleanEv
0000000000065164	eor	w8, w19, w0
0000000000065168	tbnz	w8, #0x0, 0x65170
000000000006516c	stp	w28, w27, [x25, #0x14]
0000000000065170	ldr	x28, [sp]
0000000000065174	b	0x651dc
0000000000065178	ldr	x8, [x22, #0x168]
000000000006517c	strh	w0, [x8, w21, sxtw #1]
0000000000065180	mov	w8, #0x1
0000000000065184	strb	w8, [x22, #0x7ad]
0000000000065188	mov	x26, x20
000000000006518c	ldrb	w8, [x26, #0x9]!
0000000000065190	cbnz	w8, 0x65208
0000000000065194	mov	x8, x21
0000000000065198	sxtw	x8, w8
000000000006519c	ldr	x9, [x22, #0x98]
00000000000651a0	ldrh	w9, [x9, x8, lsl #1]
00000000000651a4	ldr	x10, [x22, #0xb0]
00000000000651a8	ldrh	w8, [x10, x8, lsl #1]
00000000000651ac	cmp	w9, w8
00000000000651b0	cset	w27, ls
00000000000651b4	mov	x0, x28
00000000000651b8	bl	__ZN16ccStreamUnpacker8_BooleanEv
00000000000651bc	eor	w8, w27, w0
00000000000651c0	tbnz	w8, #0x0, 0x651dc
00000000000651c4	ldr	x8, [x22, #0x98]
00000000000651c8	ldr	x9, [x22, #0xb0]
00000000000651cc	ldrh	w10, [x8, w21, sxtw #1]
00000000000651d0	ldrh	w11, [x9, w21, sxtw #1]
00000000000651d4	strh	w11, [x8, w21, sxtw #1]
00000000000651d8	strh	w10, [x9, w21, sxtw #1]
00000000000651dc	ldrb	w8, [x26]
00000000000651e0	cbz	w8, 0x65240
00000000000651e4	cbz	x25, 0x65200
00000000000651e8	cmp	w24, #0x2
00000000000651ec	b.ne	0x65200
00000000000651f0	mov	x0, x25
00000000000651f4	mov	w1, #0x3
00000000000651f8	mov	w2, #-0x1
00000000000651fc	bl	__ZN6ccBond10SetGStereoE13ccGStereoCodei
0000000000065200	ldrb	w8, [x26]
0000000000065204	cbz	w8, 0x6522c
0000000000065208	mov	x0, x23
000000000006520c	ldp	x29, x30, [sp, #0x60]
0000000000065210	ldp	x20, x19, [sp, #0x50]
0000000000065214	ldp	x22, x21, [sp, #0x40]
0000000000065218	ldp	x24, x23, [sp, #0x30]
000000000006521c	ldp	x26, x25, [sp, #0x20]
0000000000065220	ldp	x28, x27, [sp, #0x10]
0000000000065224	add	sp, sp, #0x70
0000000000065228	ret
000000000006522c	ldrb	w8, [x20, #0x8]
0000000000065230	cbz	w8, 0x65208
0000000000065234	cbz	x25, 0x65268
0000000000065238	add	x21, x25, #0x28
000000000006523c	b	0x65270
0000000000065240	mov	x0, x28
0000000000065244	bl	__ZN16ccStreamUnpacker8_BooleanEv
0000000000065248	cbz	w0, 0x65200
000000000006524c	mov	x0, x28
0000000000065250	mov	w1, #0x9
0000000000065254	bl	__ZN16ccStreamUnpacker13_KnownCeilingEj
0000000000065258	mov	x1, x0
000000000006525c	cbz	x25, 0x652e8
0000000000065260	mov	x0, x25
0000000000065264	b	0x651f8
0000000000065268	ldr	x8, [x22, #0x478]
000000000006526c	add	x21, x8, w21, sxtw #2
0000000000065270	ldrh	w19, [x20, #0xc]
0000000000065274	mov	x0, x28
0000000000065278	bl	__ZN16ccStreamUnpacker8_BooleanEv
000000000006527c	cmp	w19, #0xf
0000000000065280	b.lo	0x652b4
0000000000065284	cbz	w0, 0x65208
0000000000065288	mov	x0, x28
000000000006528c	bl	__ZN16ccStreamUnpacker8_BooleanEv
0000000000065290	tbz	w0, #0x0, 0x652cc
0000000000065294	mov	x0, x28
0000000000065298	bl	__ZN16ccStreamUnpacker8_BooleanEv
000000000006529c	ldr	w8, [x21]
00000000000652a0	and	w8, w8, #0xfffffffd
00000000000652a4	orr	w8, w8, #0x80
00000000000652a8	cbnz	w0, 0x652d8
00000000000652ac	mov	w9, #0x0
00000000000652b0	b	0x652dc
00000000000652b4	cbz	w0, 0x65208
00000000000652b8	mov	x0, x28
00000000000652bc	mov	w1, #0x10
00000000000652c0	bl	__ZN16ccStreamUnpacker4ReadEj
00000000000652c4	and	w8, w0, #0xffff
00000000000652c8	b	0x652e0
00000000000652cc	ldr	w8, [x21]
00000000000652d0	mov	w9, #-0x83
00000000000652d4	and	w8, w8, w9
00000000000652d8	mov	w9, #0x2
00000000000652dc	orr	w8, w9, w8
00000000000652e0	str	w8, [x21]
00000000000652e4	b	0x65208
00000000000652e8	ldr	x8, [x22, #0x3d0]
00000000000652ec	strh	w1, [x8, w21, sxtw #1]
00000000000652f0	mov	w8, #0x1
00000000000652f4	strb	w8, [x22, #0x7ac]
00000000000652f8	b	0x65200
00000000000652fc	mov	x0, x8
0000000000065300	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
```

### `cSerCtiIn::Text_to_Intermediary()`

- **符号原名**：`__ZN9cSerCtiIn20Text_to_IntermediaryEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：235 行

```asm
000000000005b144	sub	sp, sp, #0x180
000000000005b148	stp	x28, x27, [sp, #0x130]
000000000005b14c	stp	x24, x23, [sp, #0x140]
000000000005b150	stp	x22, x21, [sp, #0x150]
000000000005b154	stp	x20, x19, [sp, #0x160]
000000000005b158	stp	x29, x30, [sp, #0x170]
000000000005b15c	add	x29, sp, #0x170
000000000005b160	mov	x19, x0
000000000005b164	ldr	x8, [x0, #0x18]
000000000005b168	str	x8, [x0, #0x20]
000000000005b16c	str	wzr, [x0, #0x30]
000000000005b170	ldr	x8, [x0, #0x50]
000000000005b174	str	x8, [x0, #0x58]
000000000005b178	str	wzr, [x0, #0x68]
000000000005b17c	add	x20, x0, #0x38
000000000005b180	mov	x0, x20
000000000005b184	bl	__ZNSt3__16vectorI17ccVecWithBitCountNS_9allocatorIS1_EEE7__clearB8ue170006Ev
000000000005b188	add	x21, x19, #0x70
000000000005b18c	ldrsb	w8, [x19, #0x87]
000000000005b190	tbnz	w8, #0x1f, 0x5b19c
000000000005b194	cbnz	w8, 0x5b1a8
000000000005b198	b	0x5b3f8
000000000005b19c	ldr	x8, [x19, #0x78]
000000000005b1a0	cbz	x8, 0x5b3f8
000000000005b1a4	ldr	x21, [x21]
000000000005b1a8	ldrsb	w9, [x21]
000000000005b1ac	cmp	w9, #0x20
000000000005b1b0	b.gt	0x5b1e8
000000000005b1b4	mov	w8, #0x1
000000000005b1b8	mov	x10, #0x2600
000000000005b1bc	movk	x10, #0x1, lsl #32
000000000005b1c0	and	w11, w9, #0xff
000000000005b1c4	cmp	w11, #0x20
000000000005b1c8	b.hi	0x5b1e8
000000000005b1cc	and	x9, x9, #0xff
000000000005b1d0	lsl	x9, x8, x9
000000000005b1d4	tst	x9, x10
000000000005b1d8	b.eq	0x5b1e8
000000000005b1dc	ldrsb	w9, [x21, #0x1]!
000000000005b1e0	cmp	w9, #0x20
000000000005b1e4	b.le	0x5b1c0
000000000005b1e8	adrp	x1, 2236 ; 0x917000
000000000005b1ec	add	x1, x1, #0xb1 ; literal pool for: "CAN="
000000000005b1f0	mov	x0, x21
000000000005b1f4	mov	w2, #0x0
000000000005b1f8	bl	__ZN2cs14str_startsWithEPKcS1_NS_11csMatchCaseE
000000000005b1fc	cmp	w0, #0x0
000000000005b200	mov	w8, #0x4
000000000005b204	csel	x8, x8, xzr, ne
000000000005b208	add	x21, x21, x8
000000000005b20c	sub	x2, x29, #0x44
000000000005b210	mov	x0, x19
000000000005b214	mov	x1, x21
000000000005b218	mov	w3, #0x10
000000000005b21c	bl	__ZN9cSerCtiIn21TH_ParseTextualHeaderEPKcRiPP5ccErr
000000000005b220	tbz	w0, #0x0, 0x5b404
000000000005b224	ldursw	x8, [x29, #-0x44]
000000000005b228	add	x8, x21, x8
000000000005b22c	add	x1, x8, #0x1
000000000005b230	add	x0, sp, #0x10
000000000005b234	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000005b238	adrp	x2, 2236 ; 0x917000
000000000005b23c	add	x2, x2, #0xb6 ; literal pool for: ">]"
000000000005b240	add	x0, sp, #0x50
000000000005b244	add	x1, sp, #0x10
000000000005b248	mov	w3, #0x2
000000000005b24c	bl	__ZN2cs11csTokenizerC1ERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPKcj
000000000005b250	ldrsb	w8, [sp, #0x27]
000000000005b254	tbz	w8, #0x1f, 0x5b260
000000000005b258	ldr	x0, [sp, #0x10]
000000000005b25c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000005b260	add	x8, sp, #0x50
000000000005b264	add	x0, x8, #0x50
000000000005b268	adrp	x1, 2236 ; 0x917000
000000000005b26c	add	x1, x1, #0xb9 ; literal pool for: "<[ \015\n\t"
000000000005b270	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000005b274	mov	w24, #0x0
000000000005b278	mov	w23, #0x0
000000000005b27c	mov	w21, #0x0
000000000005b280	stp	xzr, xzr, [sp, #0x38]
000000000005b284	add	x22, sp, #0x38
000000000005b288	str	xzr, [sp, #0x48]
000000000005b28c	add	x0, sp, #0x50
000000000005b290	add	x1, sp, #0x38
000000000005b294	add	x2, sp, #0x37
000000000005b298	mov	x3, #0x0
000000000005b29c	bl	__ZN2cs11csTokenizer4NextERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPcS9_
000000000005b2a0	cbz	w0, 0x5b414
000000000005b2a4	stp	xzr, xzr, [sp, #0x10]
000000000005b2a8	str	wzr, [sp, #0x28]
000000000005b2ac	str	xzr, [sp, #0x20]
000000000005b2b0	str	xzr, [sp]
000000000005b2b4	ldrb	w8, [sp, #0x4f]
000000000005b2b8	sxtb	w9, w8
000000000005b2bc	ldp	x10, x11, [sp, #0x38]
000000000005b2c0	cmp	w9, #0x0
000000000005b2c4	csel	x0, x10, x22, lt
000000000005b2c8	csel	x1, x11, x8, lt
000000000005b2cc	mov	x2, sp
000000000005b2d0	mov	w3, #0x0
000000000005b2d4	bl	__Z14csBase64DecodePKclRPcb
000000000005b2d8	str	x0, [sp, #0x8]
000000000005b2dc	mov	x0, sp
000000000005b2e0	add	x1, sp, #0x10
000000000005b2e4	bl	__ZN16csBase64ToBinary8AsVectorERNSt3__16vectorIhNS0_9allocatorIhEEEE
000000000005b2e8	ldr	x0, [sp]
000000000005b2ec	cbz	x0, 0x5b2f4
000000000005b2f0	bl	0x889274 ; symbol stub for: __ZdaPv
000000000005b2f4	ldp	x9, x8, [sp, #0x10]
000000000005b2f8	ldurb	w10, [x8, #-0x1]
000000000005b2fc	str	w10, [sp, #0x28]
000000000005b300	cmp	x8, x9
000000000005b304	b.eq	0x5b31c
000000000005b308	mvn	x10, x9
000000000005b30c	add	x8, x10, x8
000000000005b310	add	x8, x9, x8
000000000005b314	str	x8, [sp, #0x18]
000000000005b318	b	0x5b328
000000000005b31c	add	x0, sp, #0x10
000000000005b320	mov	x1, #-0x1
000000000005b324	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEE8__appendEm
000000000005b328	ldrb	w8, [sp, #0x37]
000000000005b32c	cmp	w8, #0x3e
000000000005b330	b.ne	0x5b350
000000000005b334	ldp	x8, x9, [x19, #0x40]
000000000005b338	cmp	x8, x9
000000000005b33c	b.eq	0x5b398
000000000005b340	add	x1, sp, #0x10
000000000005b344	mov	x0, x20
000000000005b348	bl	__ZNSt3__16vectorI17ccVecWithBitCountNS_9allocatorIS1_EEE22__construct_one_at_endB8ue170006IJRKS1_EEEvDpOT_
000000000005b34c	b	0x5b3a4
000000000005b350	tbz	w24, #0x0, 0x5b364
000000000005b354	tbz	w23, #0x0, 0x5b3ac
000000000005b358	mov	w24, #0x1
000000000005b35c	mov	w23, #0x1
000000000005b360	b	0x5b3e4
000000000005b364	ldr	x8, [x19, #0x18]
000000000005b368	ldr	q0, [sp, #0x10]
000000000005b36c	stur	q0, [x19, #0x18]
000000000005b370	ldr	x9, [x19, #0x28]
000000000005b374	ldr	x10, [sp, #0x20]
000000000005b378	str	x10, [x19, #0x28]
000000000005b37c	str	x8, [sp, #0x10]
000000000005b380	str	x9, [sp, #0x20]
000000000005b384	ldr	w8, [x19, #0x30]
000000000005b388	ldr	w9, [sp, #0x28]
000000000005b38c	str	w9, [x19, #0x30]
000000000005b390	mov	w24, #0x1
000000000005b394	b	0x5b3e0
000000000005b398	add	x1, sp, #0x10
000000000005b39c	mov	x0, x20
000000000005b3a0	bl	__ZNSt3__16vectorI17ccVecWithBitCountNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
000000000005b3a4	add	w21, w21, #0x1
000000000005b3a8	b	0x5b3e4
000000000005b3ac	ldr	x8, [x19, #0x50]
000000000005b3b0	ldr	q0, [sp, #0x10]
000000000005b3b4	str	q0, [x19, #0x50]
000000000005b3b8	ldr	x9, [x19, #0x60]
000000000005b3bc	ldr	x10, [sp, #0x20]
000000000005b3c0	str	x10, [x19, #0x60]
000000000005b3c4	str	x8, [sp, #0x10]
000000000005b3c8	str	x9, [sp, #0x20]
000000000005b3cc	ldr	w8, [x19, #0x68]
000000000005b3d0	ldr	w9, [sp, #0x28]
000000000005b3d4	str	w9, [x19, #0x68]
000000000005b3d8	mov	w24, #0x1
000000000005b3dc	mov	w23, #0x1
000000000005b3e0	str	w8, [sp, #0x28]
000000000005b3e4	ldr	x0, [sp, #0x10]
000000000005b3e8	cbz	x0, 0x5b28c
000000000005b3ec	str	x0, [sp, #0x18]
000000000005b3f0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000005b3f4	b	0x5b28c
000000000005b3f8	str	wzr, [x19, #0x19c]
000000000005b3fc	mov	w20, #0x1
000000000005b400	b	0x5b458
000000000005b404	mov	x0, x19
000000000005b408	bl	__ZN11cSerCtiBase5ClearEv
000000000005b40c	mov	w20, #0x0
000000000005b410	b	0x5b458
000000000005b414	ldr	w8, [x19, #0x19c]
000000000005b418	ldp	x10, x9, [x19, #0x38]
000000000005b41c	sub	x9, x9, x10
000000000005b420	lsr	x9, x9, #5
000000000005b424	cmp	w8, w9
000000000005b428	cset	w20, eq
000000000005b42c	b.ne	0x5b438
000000000005b430	str	w21, [x19, #0x19c]
000000000005b434	b	0x5b440
000000000005b438	mov	x0, x19
000000000005b43c	bl	__ZN11cSerCtiBase5ClearEv
000000000005b440	ldrsb	w8, [sp, #0x4f]
000000000005b444	tbz	w8, #0x1f, 0x5b450
000000000005b448	ldr	x0, [sp, #0x38]
000000000005b44c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000005b450	add	x0, sp, #0x50
000000000005b454	bl	__ZN2cs11csTokenizerD2Ev
000000000005b458	mov	x0, x20
000000000005b45c	ldp	x29, x30, [sp, #0x170]
000000000005b460	ldp	x20, x19, [sp, #0x160]
000000000005b464	ldp	x22, x21, [sp, #0x150]
000000000005b468	ldp	x24, x23, [sp, #0x140]
000000000005b46c	ldp	x28, x27, [sp, #0x130]
000000000005b470	add	sp, sp, #0x180
000000000005b474	ret
000000000005b478	b	0x5b4cc
000000000005b47c	mov	x19, x0
000000000005b480	b	0x5b4e0
000000000005b484	mov	x19, x0
000000000005b488	ldrsb	w8, [sp, #0x27]
000000000005b48c	tbz	w8, #0x1f, 0x5b4e8
000000000005b490	ldr	x0, [sp, #0x10]
000000000005b494	bl	0x889280 ; symbol stub for: __ZdlPv
000000000005b498	b	0x5b4e8
000000000005b49c	b	0x5b4b4
000000000005b4a0	mov	x19, x0
000000000005b4a4	ldr	x0, [sp]
000000000005b4a8	cbz	x0, 0x5b4b8
000000000005b4ac	bl	0x889274 ; symbol stub for: __ZdaPv
000000000005b4b0	b	0x5b4b8
000000000005b4b4	mov	x19, x0
000000000005b4b8	ldr	x0, [sp, #0x10]
000000000005b4bc	cbz	x0, 0x5b4d0
000000000005b4c0	str	x0, [sp, #0x18]
000000000005b4c4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000005b4c8	b	0x5b4d0
000000000005b4cc	mov	x19, x0
000000000005b4d0	ldrsb	w8, [sp, #0x4f]
000000000005b4d4	tbz	w8, #0x1f, 0x5b4e0
000000000005b4d8	ldr	x0, [sp, #0x38]
000000000005b4dc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000005b4e0	add	x0, sp, #0x50
000000000005b4e4	bl	__ZN2cs11csTokenizerD2Ev
000000000005b4e8	mov	x0, x19
000000000005b4ec	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cSerCtiIn::BM_ReadOneConstraint(ccStreamUnpacker&, ccMoleculeOrReaction*, ccAbasTargetInfo*, bool, ccErr**) const`

- **符号原名**：`__ZNK9cSerCtiIn20BM_ReadOneConstraintER16ccStreamUnpackerP20ccMoleculeOrReactionP16ccAbasTargetInfobPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：200 行

```asm
000000000006bca0	sub	sp, sp, #0x170
000000000006bca4	stp	x28, x27, [sp, #0x110]
000000000006bca8	stp	x26, x25, [sp, #0x120]
000000000006bcac	stp	x24, x23, [sp, #0x130]
000000000006bcb0	stp	x22, x21, [sp, #0x140]
000000000006bcb4	stp	x20, x19, [sp, #0x150]
000000000006bcb8	stp	x29, x30, [sp, #0x160]
000000000006bcbc	add	x29, sp, #0x160
000000000006bcc0	mov	x22, x5
000000000006bcc4	mov	x20, x4
000000000006bcc8	mov	x19, x3
000000000006bccc	mov	x25, x2
000000000006bcd0	mov	x23, x1
000000000006bcd4	mov	x21, x0
000000000006bcd8	cmp	w4, #0x0
000000000006bcdc	mov	w8, #0x188
000000000006bce0	mov	w9, #0x238
000000000006bce4	csel	x8, x9, x8, ne
000000000006bce8	ldr	w24, [x0, x8]
000000000006bcec	mov	x0, x1
000000000006bcf0	mov	w1, #0x3
000000000006bcf4	bl	__ZN16ccStreamUnpacker6Read_8Ej
000000000006bcf8	cmp	w0, #0x8
000000000006bcfc	b.hs	0x6bd74
000000000006bd00	mov	x26, x0
000000000006bd04	add	x0, sp, #0x60
000000000006bd08	mov	w1, #0x0
000000000006bd0c	bl	__ZN12ccConstraintC1ENS_14ConstraintTypeE
000000000006bd10	sub	w0, w26, #0x10
000000000006bd14	str	w0, [sp, #0x74]
000000000006bd18	bl	__ZN12ccConstraint15NumAtomsDefinedENS_14ConstraintTypeE
000000000006bd1c	mov	x22, x0
000000000006bd20	cmp	w0, #0x1
000000000006bd24	b.lt	0x6bda8
000000000006bd28	mov	x0, x23
000000000006bd2c	mov	x1, x24
000000000006bd30	bl	__ZN16ccStreamUnpacker13_KnownCeilingEj
000000000006bd34	mov	x26, x0
000000000006bd38	mov	x0, x21
000000000006bd3c	mov	x1, x26
000000000006bd40	mov	x2, x20
000000000006bd44	bl	__ZNK9cSerCtiIn35BM_CanonicalIndex_W_or_F_to_AtomNumEib
000000000006bd48	str	w0, [sp, #0x88]
000000000006bd4c	cbz	x25, 0x6bdc0
000000000006bd50	cbz	w20, 0x6bdb0
000000000006bd54	adrp	x1, 2391 ; 0x9c2000
000000000006bd58	add	x1, x1, #0x98
000000000006bd5c	adrp	x2, 2410 ; 0x9d5000
000000000006bd60	add	x2, x2, #0xc68
000000000006bd64	mov	x0, x25
000000000006bd68	mov	x3, #0x0
000000000006bd6c	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000006bd70	b	0x6bdbc
000000000006bd74	adrp	x1, 2220 ; 0x917000
000000000006bd78	add	x1, x1, #0x382 ; literal pool for: "Format error"
000000000006bd7c	add	x0, sp, #0x60
000000000006bd80	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000006bd84	add	x1, sp, #0x60
000000000006bd88	mov	x0, x22
000000000006bd8c	bl	__Z6SetFREPP5ccErrRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
000000000006bd90	mov	x19, x0
000000000006bd94	ldrsb	w8, [sp, #0x77]
000000000006bd98	tbz	w8, #0x1f, 0x6bf40
000000000006bd9c	ldr	x0, [sp, #0x60]
000000000006bda0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000006bda4	b	0x6bf40
000000000006bda8	mov	x25, #0x0
000000000006bdac	b	0x6be38
000000000006bdb0	mov	x0, x21
000000000006bdb4	mov	x1, x26
000000000006bdb8	bl	__ZNK9cSerCtiIn31BM_CanonicalIndex_W_Atom_to_MolEi
000000000006bdbc	mov	x25, x0
000000000006bdc0	cmp	w22, #0x2
000000000006bdc4	b.lo	0x6be38
000000000006bdc8	mov	x0, x23
000000000006bdcc	mov	x1, x24
000000000006bdd0	bl	__ZN16ccStreamUnpacker13_KnownCeilingEj
000000000006bdd4	mov	x1, x0
000000000006bdd8	mov	x0, x21
000000000006bddc	mov	x2, x20
000000000006bde0	bl	__ZNK9cSerCtiIn35BM_CanonicalIndex_W_or_F_to_AtomNumEib
000000000006bde4	str	w0, [sp, #0x8c]
000000000006bde8	cmp	w22, #0x3
000000000006bdec	b.lo	0x6be38
000000000006bdf0	mov	x0, x23
000000000006bdf4	mov	x1, x24
000000000006bdf8	bl	__ZN16ccStreamUnpacker13_KnownCeilingEj
000000000006bdfc	mov	x1, x0
000000000006be00	mov	x0, x21
000000000006be04	mov	x2, x20
000000000006be08	bl	__ZNK9cSerCtiIn35BM_CanonicalIndex_W_or_F_to_AtomNumEib
000000000006be0c	str	w0, [sp, #0x90]
000000000006be10	cmp	w22, #0x4
000000000006be14	b.lo	0x6be38
000000000006be18	mov	x0, x23
000000000006be1c	mov	x1, x24
000000000006be20	bl	__ZN16ccStreamUnpacker13_KnownCeilingEj
000000000006be24	mov	x1, x0
000000000006be28	mov	x0, x21
000000000006be2c	mov	x2, x20
000000000006be30	bl	__ZNK9cSerCtiIn35BM_CanonicalIndex_W_or_F_to_AtomNumEib
000000000006be34	str	w0, [sp, #0x94]
000000000006be38	add	x1, sp, #0x5c
000000000006be3c	mov	x0, x23
000000000006be40	bl	__ZN16ccStreamUnpacker9_Float_32ERf
000000000006be44	add	x1, sp, #0x58
000000000006be48	mov	x0, x23
000000000006be4c	bl	__ZN16ccStreamUnpacker9_Float_32ERf
000000000006be50	ldp	s1, s0, [sp, #0x58]
000000000006be54	fcvt	d0, s0
000000000006be58	fcvt	d1, s1
000000000006be5c	stp	d0, d1, [sp, #0x78]
000000000006be60	ldr	w8, [sp, #0x74]
000000000006be64	cmn	w8, #0x10
000000000006be68	b.ne	0x6beb8
000000000006be6c	mov	x0, x23
000000000006be70	bl	__ZN16ccStreamUnpacker8_BooleanEv
000000000006be74	strb	w0, [sp, #0x108]
000000000006be78	add	x8, sp, #0x60
000000000006be7c	add	x26, x8, #0x38
000000000006be80	mov	x0, x23
000000000006be84	mov	x1, x26
000000000006be88	mov	x2, x24
000000000006be8c	bl	__Z11ccUnpackSetR16ccStreamUnpackerR5ccSeti
000000000006be90	mov	x8, sp
000000000006be94	mov	x0, x21
000000000006be98	mov	x1, x26
000000000006be9c	mov	x2, x20
000000000006bea0	bl	__ZNK9cSerCtiIn35BM_CanonicalIndex_W_or_F_to_AtomNumERK5ccSetb
000000000006bea4	mov	x1, sp
000000000006bea8	mov	x0, x26
000000000006beac	bl	__ZN5ccSetaSERKS_
000000000006beb0	mov	x0, sp
000000000006beb4	bl	__ZN5ccSetD1Ev
000000000006beb8	cmp	w22, #0x1
000000000006bebc	b.lt	0x6bf34
000000000006bec0	cbz	x25, 0x6beec
000000000006bec4	mov	x0, x25
000000000006bec8	ldr	x8, [x0, #0xb8]!
000000000006becc	mov	x21, x0
000000000006bed0	ldr	x20, [x21, #-0x8]!
000000000006bed4	cmp	x20, x8
000000000006bed8	b.eq	0x6bf20
000000000006bedc	add	x2, sp, #0x60
000000000006bee0	mov	x1, x20
000000000006bee4	bl	__ZNSt3__19allocatorI12ccConstraintE9constructB8ue170006IS1_JRKS1_EEEvPT_DpOT0_
000000000006bee8	b	0x6bf14
000000000006beec	cbz	x19, 0x6bf34
000000000006bef0	ldr	x20, [x19, #0x388]
000000000006bef4	ldr	x8, [x19, #0x390]
000000000006bef8	cmp	x20, x8
000000000006befc	b.eq	0x6bf28
000000000006bf00	add	x21, x19, #0x388
000000000006bf04	add	x0, x19, #0x390
000000000006bf08	add	x2, sp, #0x60
000000000006bf0c	mov	x1, x20
000000000006bf10	bl	__ZNSt3__19allocatorI12ccConstraintE9constructB8ue170006IS1_JRKS1_EEEvPT_DpOT0_
000000000006bf14	add	x8, x20, #0xb0
000000000006bf18	str	x8, [x21]
000000000006bf1c	b	0x6bf34
000000000006bf20	add	x0, x25, #0xa8
000000000006bf24	b	0x6bf2c
000000000006bf28	add	x0, x19, #0x380
000000000006bf2c	add	x1, sp, #0x60
000000000006bf30	bl	__ZNSt3__16vectorI12ccConstraintNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
000000000006bf34	add	x0, sp, #0x60
000000000006bf38	bl	__ZN12ccConstraintD2Ev
000000000006bf3c	mov	w19, #0x1
000000000006bf40	mov	x0, x19
000000000006bf44	ldp	x29, x30, [sp, #0x160]
000000000006bf48	ldp	x20, x19, [sp, #0x150]
000000000006bf4c	ldp	x22, x21, [sp, #0x140]
000000000006bf50	ldp	x24, x23, [sp, #0x130]
000000000006bf54	ldp	x26, x25, [sp, #0x120]
000000000006bf58	ldp	x28, x27, [sp, #0x110]
000000000006bf5c	add	sp, sp, #0x170
000000000006bf60	ret
000000000006bf64	b	0x6bf68
000000000006bf68	mov	x19, x0
000000000006bf6c	str	x20, [x21]
000000000006bf70	b	0x6bfb0
000000000006bf74	mov	x19, x0
000000000006bf78	mov	x0, sp
000000000006bf7c	bl	__ZN5ccSetD1Ev
000000000006bf80	b	0x6bfb0
000000000006bf84	b	0x6bfac
000000000006bf88	mov	x19, x0
000000000006bf8c	ldrsb	w8, [sp, #0x77]
000000000006bf90	tbz	w8, #0x1f, 0x6bfb8
000000000006bf94	ldr	x0, [sp, #0x60]
000000000006bf98	bl	0x889280 ; symbol stub for: __ZdlPv
000000000006bf9c	b	0x6bfb8
000000000006bfa0	b	0x6bfac
000000000006bfa4	b	0x6bfac
000000000006bfa8	b	0x6bfac
000000000006bfac	mov	x19, x0
000000000006bfb0	add	x0, sp, #0x60
000000000006bfb4	bl	__ZN12ccConstraintD2Ev
000000000006bfb8	mov	x0, x19
000000000006bfbc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cSerCtiIn::BM_ReadSuperatom(ccStreamUnpacker&, ccSuperatom&, bool, ccErr**) const`

- **符号原名**：`__ZNK9cSerCtiIn16BM_ReadSuperatomER16ccStreamUnpackerR11ccSuperatombPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：180 行

```asm
000000000006a868	stp	x28, x27, [sp, #-0x60]!
000000000006a86c	stp	x26, x25, [sp, #0x10]
000000000006a870	stp	x24, x23, [sp, #0x20]
000000000006a874	stp	x22, x21, [sp, #0x30]
000000000006a878	stp	x20, x19, [sp, #0x40]
000000000006a87c	stp	x29, x30, [sp, #0x50]
000000000006a880	add	x29, sp, #0x50
000000000006a884	sub	sp, sp, #0x430
000000000006a888	mov	x24, x4
000000000006a88c	mov	x19, x3
000000000006a890	mov	x20, x2
000000000006a894	mov	x21, x1
000000000006a898	mov	x22, x0
000000000006a89c	mov	x0, x1
000000000006a8a0	mov	w1, #0x3
000000000006a8a4	mov	w2, #0x1
000000000006a8a8	bl	__ZN16ccStreamUnpacker10_CompactlyEjj
000000000006a8ac	mov	x23, x0
000000000006a8b0	ldrh	w8, [x22, #0xc]
000000000006a8b4	cmp	w8, #0x1e
000000000006a8b8	b.lo	0x6a8c8
000000000006a8bc	mov	x0, x21
000000000006a8c0	bl	__ZN16ccStreamUnpacker8_BooleanEv
000000000006a8c4	cbz	w0, 0x6a904
000000000006a8c8	cmp	w19, #0x0
000000000006a8cc	mov	w8, #0x188
000000000006a8d0	mov	w9, #0x238
000000000006a8d4	csel	x8, x9, x8, ne
000000000006a8d8	ldr	w1, [x22, x8]
000000000006a8dc	mov	x0, x21
000000000006a8e0	bl	__ZN16ccStreamUnpacker13_KnownCeilingEj
000000000006a8e4	cmn	w0, #0x1
000000000006a8e8	b.eq	0x6a904
000000000006a8ec	mov	x1, x0
000000000006a8f0	mov	x0, x22
000000000006a8f4	mov	x2, x19
000000000006a8f8	bl	__ZNK9cSerCtiIn35BM_CanonicalIndex_W_or_F_to_AtomNumEib
000000000006a8fc	mov	x25, x0
000000000006a900	b	0x6a908
000000000006a904	mov	w25, #-0x1
000000000006a908	stp	xzr, xzr, [x29, #-0x68]
000000000006a90c	stur	xzr, [x29, #-0x58]
000000000006a910	sub	x1, x29, #0x68
000000000006a914	mov	x0, x21
000000000006a918	mov	w2, #0x0
000000000006a91c	mov	w3, #0x0
000000000006a920	bl	__ZN16ccStreamUnpacker17Read_BinaryStringERNSt3__16vectorIhNS0_9allocatorIhEEEEii
000000000006a924	ldrb	w2, [x22, #0x8]
000000000006a928	ldrh	w3, [x22, #0xc]
000000000006a92c	ldr	w4, [x22, #0x10]
000000000006a930	ldrb	w5, [x22, #0xa]
000000000006a934	add	x0, sp, #0x1a8
000000000006a938	sub	x1, x29, #0x68
000000000006a93c	mov	x6, #0x0
000000000006a940	bl	__ZN9cSerCtiInC2ERKNSt3__16vectorIhNS0_9allocatorIhEEEEbtjbPP5ccErr
000000000006a944	str	xzr, [sp, #0x1a0]
000000000006a948	add	x0, sp, #0x1a8
000000000006a94c	add	x1, sp, #0x1a0
000000000006a950	mov	w2, #0x0
000000000006a954	mov	x3, x24
000000000006a958	bl	__ZNK9cSerCtiIn25BM_Binary_to_Structure_ccERP20ccMoleculeOrReactionbPP5ccErr
000000000006a95c	ldr	x26, [sp, #0x1a0]
000000000006a960	cbz	w0, 0x6a9d4
000000000006a964	cbz	x26, 0x6a9e0
000000000006a968	adrp	x1, 2392 ; 0x9c2000
000000000006a96c	add	x1, x1, #0x98
000000000006a970	adrp	x2, 2411 ; 0x9d5000
000000000006a974	add	x2, x2, #0xc68
000000000006a978	mov	x0, x26
000000000006a97c	mov	x3, #0x0
000000000006a980	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000006a984	cbz	x0, 0x6a9e8
000000000006a988	adrp	x1, 2392 ; 0x9c2000
000000000006a98c	add	x1, x1, #0x98
000000000006a990	adrp	x2, 2411 ; 0x9d5000
000000000006a994	add	x2, x2, #0xc68
000000000006a998	mov	x0, x26
000000000006a99c	mov	x3, #0x0
000000000006a9a0	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000006a9a4	mov	x1, x0
000000000006a9a8	add	x0, sp, #0x8
000000000006a9ac	mov	x2, x25
000000000006a9b0	mov	w3, #0x1
000000000006a9b4	bl	__ZN11ccSuperatomC1ERK10ccMoleculei17TransferOwnership
000000000006a9b8	add	x1, sp, #0x8
000000000006a9bc	mov	x0, x20
000000000006a9c0	bl	__ZN11ccSuperatomaSERKS_
000000000006a9c4	add	x0, sp, #0x8
000000000006a9c8	bl	__ZN11ccSuperatomD2Ev
000000000006a9cc	mov	w24, #0x1
000000000006a9d0	b	0x6a9ec
000000000006a9d4	mov	w24, #0x0
000000000006a9d8	cbnz	x26, 0x6a9ec
000000000006a9dc	b	0x6a9fc
000000000006a9e0	mov	w24, #0x0
000000000006a9e4	b	0x6a9fc
000000000006a9e8	mov	w24, #0x0
000000000006a9ec	ldr	x8, [x26]
000000000006a9f0	ldr	x8, [x8, #0x8]
000000000006a9f4	mov	x0, x26
000000000006a9f8	blr	x8
000000000006a9fc	add	x0, sp, #0x1a8
000000000006aa00	bl	__ZN9cSerCtiInD2Ev
000000000006aa04	ldur	x0, [x29, #-0x68]
000000000006aa08	cbz	x0, 0x6aa14
000000000006aa0c	stur	x0, [x29, #-0x60]
000000000006aa10	bl	0x889280 ; symbol stub for: __ZdlPv
000000000006aa14	cmp	w23, #0x0
000000000006aa18	cset	w8, gt
000000000006aa1c	and	w8, w24, w8
000000000006aa20	cmp	w8, #0x1
000000000006aa24	b.ne	0x6aad0
000000000006aa28	cmp	w19, #0x0
000000000006aa2c	mov	w8, #0x188
000000000006aa30	mov	w9, #0x238
000000000006aa34	csel	x25, x9, x8, ne
000000000006aa38	mov	w26, #-0x1
000000000006aa3c	movi.2d	v0, #0xffffffffffffffff
000000000006aa40	str	d0, [sp, #0x1a8]
000000000006aa44	str	w26, [sp, #0x1b0]
000000000006aa48	ldrh	w8, [x22, #0xc]
000000000006aa4c	cmp	w8, #0x1e
000000000006aa50	b.lo	0x6aa60
000000000006aa54	mov	x0, x21
000000000006aa58	bl	__ZN16ccStreamUnpacker8_BooleanEv
000000000006aa5c	cbz	w0, 0x6aa88
000000000006aa60	ldr	w1, [x22, x25]
000000000006aa64	mov	x0, x21
000000000006aa68	bl	__ZN16ccStreamUnpacker13_KnownCeilingEj
000000000006aa6c	cmn	w0, #0x1
000000000006aa70	b.eq	0x6aa8c
000000000006aa74	mov	x1, x0
000000000006aa78	mov	x0, x22
000000000006aa7c	mov	x2, x19
000000000006aa80	bl	__ZNK9cSerCtiIn35BM_CanonicalIndex_W_or_F_to_AtomNumEib
000000000006aa84	b	0x6aa8c
000000000006aa88	mov	w0, #-0x1
000000000006aa8c	str	w0, [sp, #0x1a8]
000000000006aa90	mov	x0, x21
000000000006aa94	mov	w1, #0x1f
000000000006aa98	mov	w2, #0x2
000000000006aa9c	bl	__ZN16ccStreamUnpacker10_CompactlyEjj
000000000006aaa0	str	w0, [sp, #0x1ac]
000000000006aaa4	mov	x0, x21
000000000006aaa8	mov	w1, #0x1f
000000000006aaac	mov	w2, #0x2
000000000006aab0	bl	__ZN16ccStreamUnpacker10_CompactlyEjj
000000000006aab4	str	w0, [sp, #0x1b0]
000000000006aab8	add	x1, sp, #0x1a8
000000000006aabc	mov	x0, x20
000000000006aac0	mov	x2, #0x0
000000000006aac4	bl	__ZN11ccSuperatom7AddLinkERKNS_4LinkEPK10ccMolecule
000000000006aac8	subs	w23, w23, #0x1
000000000006aacc	b.ne	0x6aa3c
000000000006aad0	mov	x0, x24
000000000006aad4	add	sp, sp, #0x430
000000000006aad8	ldp	x29, x30, [sp, #0x50]
000000000006aadc	ldp	x20, x19, [sp, #0x40]
000000000006aae0	ldp	x22, x21, [sp, #0x30]
000000000006aae4	ldp	x24, x23, [sp, #0x20]
000000000006aae8	ldp	x26, x25, [sp, #0x10]
000000000006aaec	ldp	x28, x27, [sp], #0x60
000000000006aaf0	ret
000000000006aaf4	mov	x19, x0
000000000006aaf8	add	x0, sp, #0x8
000000000006aafc	bl	__ZN11ccSuperatomD2Ev
000000000006ab00	b	0x6ab0c
000000000006ab04	b	0x6ab08
000000000006ab08	mov	x19, x0
000000000006ab0c	add	x0, sp, #0x1a8
000000000006ab10	bl	__ZN9cSerCtiInD2Ev
000000000006ab14	b	0x6ab20
000000000006ab18	b	0x6ab1c
000000000006ab1c	mov	x19, x0
000000000006ab20	ldur	x0, [x29, #-0x68]
000000000006ab24	cbz	x0, 0x6ab30
000000000006ab28	stur	x0, [x29, #-0x60]
000000000006ab2c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000006ab30	mov	x0, x19
000000000006ab34	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cSerCtiIn::LooksLikeCanonicalCode(char const*)`

- **符号原名**：`__ZN9cSerCtiIn22LooksLikeCanonicalCodeEPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：167 行

```asm
000000000005934c	stp	x28, x27, [sp, #-0x60]!
0000000000059350	stp	x26, x25, [sp, #0x10]
0000000000059354	stp	x24, x23, [sp, #0x20]
0000000000059358	stp	x22, x21, [sp, #0x30]
000000000005935c	stp	x20, x19, [sp, #0x40]
0000000000059360	stp	x29, x30, [sp, #0x50]
0000000000059364	add	x29, sp, #0x50
0000000000059368	sub	sp, sp, #0x290
000000000005936c	cbz	x0, 0x59518
0000000000059370	mov	x19, x0
0000000000059374	ldrsb	w9, [x0]
0000000000059378	cmp	w9, #0x20
000000000005937c	b.gt	0x593b4
0000000000059380	mov	w8, #0x1
0000000000059384	mov	x10, #0x2600
0000000000059388	movk	x10, #0x1, lsl #32
000000000005938c	and	w11, w9, #0xff
0000000000059390	cmp	w11, #0x20
0000000000059394	b.hi	0x593b4
0000000000059398	and	x9, x9, #0xff
000000000005939c	lsl	x9, x8, x9
00000000000593a0	tst	x9, x10
00000000000593a4	b.eq	0x593b4
00000000000593a8	ldrsb	w9, [x19, #0x1]!
00000000000593ac	cmp	w9, #0x20
00000000000593b0	b.le	0x5938c
00000000000593b4	adrp	x1, 2238 ; 0x917000
00000000000593b8	add	x1, x1, #0xb1 ; literal pool for: "CAN="
00000000000593bc	mov	x0, x19
00000000000593c0	mov	w2, #0x0
00000000000593c4	bl	__ZN2cs14str_startsWithEPKcS1_NS_11csMatchCaseE
00000000000593c8	cmp	w0, #0x0
00000000000593cc	mov	w8, #0x4
00000000000593d0	csel	x22, x8, xzr, ne
00000000000593d4	add	x21, x19, x22
00000000000593d8	mov	x0, x21
00000000000593dc	bl	0x889ba4 ; symbol stub for: _strlen
00000000000593e0	mov	x20, x0
00000000000593e4	mov	w28, #0x0
00000000000593e8	mov	w8, #0x1388
00000000000593ec	cmp	w20, w8
00000000000593f0	b.gt	0x595ac
00000000000593f4	adrp	x1, 2236 ; 0x915000
00000000000593f8	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000000593fc	add	x0, sp, #0x18
0000000000059400	bl	__ZN9cSerCtiInC2EPKc
0000000000059404	add	x0, sp, #0x18
0000000000059408	add	x2, sp, #0x14
000000000005940c	mov	x1, x21
0000000000059410	mov	w3, #0x10
0000000000059414	bl	__ZN9cSerCtiIn21TH_ParseTextualHeaderEPKcRiPP5ccErr
0000000000059418	tbz	w0, #0x0, 0x595a0
000000000005941c	ldrsw	x9, [sp, #0x14]
0000000000059420	add	w8, w9, #0x1
0000000000059424	cmp	w8, w20
0000000000059428	b.ge	0x59520
000000000005942c	mov	x24, #0x0
0000000000059430	neg	w8, w20
0000000000059434	add	x8, x9, x8
0000000000059438	add	x26, x8, #0x1
000000000005943c	str	x9, [sp, #0x8]
0000000000059440	add	x8, x22, x9
0000000000059444	add	x8, x8, x19
0000000000059448	add	x27, x8, #0x1
000000000005944c	adrp	x23, 2379 ; 0x9a4000
0000000000059450	ldr	x23, [x23, #0xf8] ; literal pool symbol address: __DefaultRuneLocale
0000000000059454	mov	w25, #0x1
0000000000059458	ldrsb	w8, [x27, x24]
000000000005945c	and	w21, w8, #0xff
0000000000059460	tbnz	w8, #0x1f, 0x59480
0000000000059464	and	x8, x8, #0xff
0000000000059468	add	x8, x23, x8, lsl #2
000000000005946c	ldr	w8, [x8, #0x3c]
0000000000059470	tbnz	w8, #0xe, 0x594c4
0000000000059474	mov	w9, #0x500
0000000000059478	and	w0, w8, w9
000000000005947c	b	0x5949c
0000000000059480	mov	x0, x21
0000000000059484	mov	w1, #0x4000
0000000000059488	bl	0x889364 ; symbol stub for: ___maskrune
000000000005948c	cbnz	w0, 0x594c4
0000000000059490	mov	x0, x21
0000000000059494	mov	w1, #0x500
0000000000059498	bl	0x889364 ; symbol stub for: ___maskrune
000000000005949c	cbnz	w0, 0x594c4
00000000000594a0	cmp	w21, #0x3e
00000000000594a4	b.hi	0x594ec
00000000000594a8	mov	w8, #0x1
00000000000594ac	lsl	x8, x8, x21
00000000000594b0	mov	x9, #0x2400
00000000000594b4	movk	x9, #0x8800, lsl #32
00000000000594b8	movk	x9, #0x2000, lsl #48
00000000000594bc	tst	x8, x9
00000000000594c0	b.eq	0x594dc
00000000000594c4	mov	x8, x25
00000000000594c8	add	x24, x24, #0x1
00000000000594cc	mov	x25, x8
00000000000594d0	cmn	w26, w24
00000000000594d4	b.ne	0x59458
00000000000594d8	b	0x59524
00000000000594dc	cmp	x21, #0x3c
00000000000594e0	b.eq	0x5950c
00000000000594e4	cmp	x21, #0x3e
00000000000594e8	b.eq	0x594fc
00000000000594ec	cmp	w21, #0x5b
00000000000594f0	b.eq	0x5950c
00000000000594f4	cmp	w21, #0x5d
00000000000594f8	b.ne	0x5952c
00000000000594fc	mov	w8, #0x0
0000000000059500	mov	w28, #0x0
0000000000059504	tbnz	w25, #0x0, 0x594c8
0000000000059508	b	0x595a4
000000000005950c	tbnz	w25, #0x0, 0x595a0
0000000000059510	mov	w8, #0x1
0000000000059514	b	0x594c8
0000000000059518	mov	w28, #0x0
000000000005951c	b	0x595ac
0000000000059520	mov	w8, #0x1
0000000000059524	eor	w28, w8, #0x1
0000000000059528	b	0x595a4
000000000005952c	ldr	x9, [sp, #0x8]
0000000000059530	add	x8, x9, x24
0000000000059534	add	x8, x8, #0x1
0000000000059538	cmp	w8, w20
000000000005953c	b.ge	0x59590
0000000000059540	add	x9, x22, x9
0000000000059544	add	x9, x9, x19
0000000000059548	add	x9, x9, x24
000000000005954c	add	x9, x9, #0x1
0000000000059550	mov	w10, #0x1
0000000000059554	mov	x11, #0x2600
0000000000059558	movk	x11, #0x1, lsl #32
000000000005955c	ldrsb	w12, [x9]
0000000000059560	cmp	w12, #0x20
0000000000059564	b.gt	0x595a0
0000000000059568	and	w12, w12, #0xff
000000000005956c	cmp	w12, #0x20
0000000000059570	lsl	x12, x10, x12
0000000000059574	and	x12, x12, x11
0000000000059578	ccmp	x12, #0x0, #0x4, ls
000000000005957c	b.eq	0x595a0
0000000000059580	add	w8, w8, #0x1
0000000000059584	add	x9, x9, #0x1
0000000000059588	cmp	w8, w20
000000000005958c	b.lt	0x5955c
0000000000059590	mov	x8, x25
0000000000059594	b	0x59524
0000000000059598	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
000000000005959c	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
00000000000595a0	mov	w28, #0x0
00000000000595a4	add	x0, sp, #0x18
00000000000595a8	bl	__ZN9cSerCtiInD2Ev
00000000000595ac	and	w0, w28, #0x1
00000000000595b0	add	sp, sp, #0x290
00000000000595b4	ldp	x29, x30, [sp, #0x50]
00000000000595b8	ldp	x20, x19, [sp, #0x40]
00000000000595bc	ldp	x22, x21, [sp, #0x30]
00000000000595c0	ldp	x24, x23, [sp, #0x20]
00000000000595c4	ldp	x26, x25, [sp, #0x10]
00000000000595c8	ldp	x28, x27, [sp], #0x60
00000000000595cc	ret
00000000000595d0	b	0x595d4
00000000000595d4	mov	x19, x0
00000000000595d8	add	x0, sp, #0x18
00000000000595dc	bl	__ZN9cSerCtiInD2Ev
00000000000595e0	mov	x0, x19
00000000000595e4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cSerCtiIn::BM_ReadRGroupTable(ccStreamUnpacker&, ccRGroupTable&) const`

- **符号原名**：`__ZNK9cSerCtiIn18BM_ReadRGroupTableER16ccStreamUnpackerR13ccRGroupTable`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：151 行

```asm
000000000006c76c	sub	sp, sp, #0xc0
000000000006c770	stp	x26, x25, [sp, #0x70]
000000000006c774	stp	x24, x23, [sp, #0x80]
000000000006c778	stp	x22, x21, [sp, #0x90]
000000000006c77c	stp	x20, x19, [sp, #0xa0]
000000000006c780	stp	x29, x30, [sp, #0xb0]
000000000006c784	add	x29, sp, #0xb0
000000000006c788	mov	x20, x2
000000000006c78c	mov	x19, x1
000000000006c790	ldrh	w8, [x0, #0xc]
000000000006c794	cmp	w8, #0x1e
000000000006c798	b.lo	0x6c8bc
000000000006c79c	mov	x21, x0
000000000006c7a0	mov	x0, x19
000000000006c7a4	mov	w1, #0x3
000000000006c7a8	mov	w2, #0x1
000000000006c7ac	bl	__ZN16ccStreamUnpacker10_CompactlyEjj
000000000006c7b0	mov	x23, x0
000000000006c7b4	mov	w22, w0
000000000006c7b8	mov	x0, x20
000000000006c7bc	mov	x1, x22
000000000006c7c0	bl	__ZNSt3__16vectorI8ccRGroupNS_9allocatorIS1_EEE6resizeEm
000000000006c7c4	cmp	w23, #0x1
000000000006c7c8	b.lt	0x6c7f8
000000000006c7cc	mov	x23, #0x0
000000000006c7d0	add	x8, x22, x22, lsl #2
000000000006c7d4	lsl	x24, x8, #4
000000000006c7d8	ldr	x8, [x20]
000000000006c7dc	add	x2, x8, x23
000000000006c7e0	mov	x0, x21
000000000006c7e4	mov	x1, x19
000000000006c7e8	bl	__ZNK9cSerCtiIn13BM_ReadRGroupER16ccStreamUnpackerR8ccRGroup
000000000006c7ec	add	x23, x23, #0x50
000000000006c7f0	cmp	x24, x23
000000000006c7f4	b.ne	0x6c7d8
000000000006c7f8	mov	x0, x19
000000000006c7fc	mov	x1, x22
000000000006c800	mov	w2, #0x1
000000000006c804	bl	__ZN16ccStreamUnpacker10_CompactlyEjj
000000000006c808	stur	wzr, [x29, #-0x4c]
000000000006c80c	cbz	w0, 0x6c968
000000000006c810	mov	x21, x0
000000000006c814	add	x22, x20, #0x18
000000000006c818	add	x20, x20, #0x30
000000000006c81c	add	x24, sp, #0x8
000000000006c820	sub	x25, x29, #0x4c
000000000006c824	adrp	x23, 2360 ; 0x9a4000
000000000006c828	ldr	x23, [x23, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000006c82c	stp	xzr, xzr, [sp, #0x8]
000000000006c830	str	xzr, [sp, #0x18]
000000000006c834	add	x1, sp, #0x8
000000000006c838	mov	x0, x19
000000000006c83c	mov	w2, #0x3
000000000006c840	mov	w3, #0x2
000000000006c844	bl	__ZN16ccStreamUnpacker12_AsciiStringERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEii
000000000006c848	str	x25, [sp, #0x48]
000000000006c84c	sub	x1, x29, #0x4c
000000000006c850	add	x3, sp, #0x48
000000000006c854	sub	x4, x29, #0x48
000000000006c858	mov	x0, x22
000000000006c85c	mov	x2, x23
000000000006c860	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000006c864	add	x0, x0, #0x28
000000000006c868	add	x1, sp, #0x8
000000000006c86c	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000006c870	ldur	w26, [x29, #-0x4c]
000000000006c874	str	x24, [sp, #0x48]
000000000006c878	add	x1, sp, #0x8
000000000006c87c	add	x3, sp, #0x48
000000000006c880	sub	x4, x29, #0x48
000000000006c884	mov	x0, x20
000000000006c888	mov	x2, x23
000000000006c88c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000006c890	str	w26, [x0, #0x38]
000000000006c894	ldrsb	w8, [sp, #0x1f]
000000000006c898	tbz	w8, #0x1f, 0x6c8a4
000000000006c89c	ldr	x0, [sp, #0x8]
000000000006c8a0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000006c8a4	ldur	w8, [x29, #-0x4c]
000000000006c8a8	add	w8, w8, #0x1
000000000006c8ac	stur	w8, [x29, #-0x4c]
000000000006c8b0	cmp	w8, w21
000000000006c8b4	b.lo	0x6c82c
000000000006c8b8	b	0x6c968
000000000006c8bc	stp	xzr, xzr, [sp, #0x48]
000000000006c8c0	str	xzr, [sp, #0x58]
000000000006c8c4	add	x1, sp, #0x48
000000000006c8c8	mov	x0, x19
000000000006c8cc	mov	w2, #0xff
000000000006c8d0	mov	w3, #0x3
000000000006c8d4	bl	__ZN16ccStreamUnpacker17Read_BinaryStringERNSt3__16vectorIhNS0_9allocatorIhEEEEii
000000000006c8d8	ldp	x8, x9, [sp, #0x48]
000000000006c8dc	cmp	x8, x9
000000000006c8e0	csel	x10, xzr, x8, eq
000000000006c8e4	mov	w11, #0x1
000000000006c8e8	str	w11, [sp, #0x18]
000000000006c8ec	add	x21, sp, #0x8
000000000006c8f0	strb	wzr, [sp, #0x1c]
000000000006c8f4	stp	x10, xzr, [sp, #0x20]
000000000006c8f8	stp	x10, x10, [sp, #0x30]
000000000006c8fc	sub	w8, w9, w8
000000000006c900	add	x8, x10, x8
000000000006c904	str	x8, [sp, #0x40]
000000000006c908	adrp	x8, 2385 ; 0x9bd000
000000000006c90c	add	x8, x8, #0x880
000000000006c910	add	x8, x8, #0x10
000000000006c914	stp	x8, xzr, [sp, #0x8]
000000000006c918	add	x1, sp, #0x8
000000000006c91c	mov	x0, x20
000000000006c920	bl	__Z22ccSerializeRGroupTableR13ccRGroupTableR14csBinaryStream
000000000006c924	add	x19, x21, #0x8
000000000006c928	add	x0, x21, #0x20
000000000006c92c	adrp	x8, 2385 ; 0x9bd000
000000000006c930	add	x8, x8, #0x948
000000000006c934	add	x8, x8, #0x10
000000000006c938	str	x8, [sp, #0x8]
000000000006c93c	bl	__Z13DeleteAndNullINSt3__16vectorIcNS0_9allocatorIcEEEEEvRPT_
000000000006c940	adrp	x8, 2385 ; 0x9bd000
000000000006c944	add	x8, x8, #0x9b8
000000000006c948	add	x8, x8, #0x10
000000000006c94c	str	x8, [sp, #0x8]
000000000006c950	mov	x0, x19
000000000006c954	bl	__Z13DeleteAndNullINSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiNS0_4lessIS7_EENS5_INS0_4pairIKS7_iEEEEEEEvRPT_
000000000006c958	ldr	x0, [sp, #0x48]
000000000006c95c	cbz	x0, 0x6c968
000000000006c960	str	x0, [sp, #0x50]
000000000006c964	bl	0x889280 ; symbol stub for: __ZdlPv
000000000006c968	mov	w0, #0x1
000000000006c96c	ldp	x29, x30, [sp, #0xb0]
000000000006c970	ldp	x20, x19, [sp, #0xa0]
000000000006c974	ldp	x22, x21, [sp, #0x90]
000000000006c978	ldp	x24, x23, [sp, #0x80]
000000000006c97c	ldp	x26, x25, [sp, #0x70]
000000000006c980	add	sp, sp, #0xc0
000000000006c984	ret
000000000006c988	mov	x19, x0
000000000006c98c	add	x0, sp, #0x8
000000000006c990	bl	__ZN23csBinaryStream_OnBufferD1Ev
000000000006c994	b	0x6c99c
000000000006c998	mov	x19, x0
000000000006c99c	ldr	x0, [sp, #0x48]
000000000006c9a0	cbz	x0, 0x6c9c0
000000000006c9a4	str	x0, [sp, #0x50]
000000000006c9a8	b	0x6c9bc
000000000006c9ac	mov	x19, x0
000000000006c9b0	ldrsb	w8, [sp, #0x1f]
000000000006c9b4	tbz	w8, #0x1f, 0x6c9c0
000000000006c9b8	ldr	x0, [sp, #0x8]
000000000006c9bc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000006c9c0	mov	x0, x19
000000000006c9c4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cSerCtiIn::BM_ReadGeom3d(ccStreamUnpacker&, ccGeom3d&, bool, ccErr**) const`

- **符号原名**：`__ZNK9cSerCtiIn13BM_ReadGeom3dER16ccStreamUnpackerR8ccGeom3dbPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：136 行

```asm
000000000006ba80	sub	sp, sp, #0x110
000000000006ba84	stp	x28, x27, [sp, #0xb0]
000000000006ba88	stp	x26, x25, [sp, #0xc0]
000000000006ba8c	stp	x24, x23, [sp, #0xd0]
000000000006ba90	stp	x22, x21, [sp, #0xe0]
000000000006ba94	stp	x20, x19, [sp, #0xf0]
000000000006ba98	stp	x29, x30, [sp, #0x100]
000000000006ba9c	add	x29, sp, #0x100
000000000006baa0	mov	x20, x3
000000000006baa4	mov	x19, x2
000000000006baa8	mov	x22, x1
000000000006baac	mov	x21, x0
000000000006bab0	mov	x0, x1
000000000006bab4	mov	w1, #0x3
000000000006bab8	bl	__ZN16ccStreamUnpacker6Read_8Ej
000000000006babc	mov	x23, x0
000000000006bac0	sub	w26, w0, #0x8
000000000006bac4	str	w26, [x19, #0x60]
000000000006bac8	cmp	w0, #0x7
000000000006bacc	mov	w8, #0x1
000000000006bad0	lsl	w8, w8, w0
000000000006bad4	mov	w9, #0xe5
000000000006bad8	and	w8, w8, w9
000000000006badc	ccmp	w8, #0x0, #0x4, ls
000000000006bae0	b.eq	0x6bb44
000000000006bae4	cmp	w20, #0x0
000000000006bae8	mov	w8, #0x188
000000000006baec	mov	w9, #0x238
000000000006baf0	csel	x25, x9, x8, ne
000000000006baf4	ldr	w8, [x21, x25]
000000000006baf8	sub	w1, w8, #0x1
000000000006bafc	mov	x0, x22
000000000006bb00	bl	__ZN16ccStreamUnpacker13_KnownCeilingEj
000000000006bb04	mov	x24, x0
000000000006bb08	ldr	w8, [x21, x25]
000000000006bb0c	sub	w1, w8, #0x1
000000000006bb10	mov	x0, x22
000000000006bb14	bl	__ZN16ccStreamUnpacker13_KnownCeilingEj
000000000006bb18	mov	x25, x0
000000000006bb1c	mov	x0, x21
000000000006bb20	mov	x1, x24
000000000006bb24	mov	x2, x20
000000000006bb28	bl	__ZNK9cSerCtiIn35BM_CanonicalIndex_W_or_F_to_AtomNumEib
000000000006bb2c	str	w0, [x19, #0x64]
000000000006bb30	mov	x0, x21
000000000006bb34	mov	x1, x25
000000000006bb38	mov	x2, x20
000000000006bb3c	bl	__ZNK9cSerCtiIn35BM_CanonicalIndex_W_or_F_to_AtomNumEib
000000000006bb40	str	w0, [x19, #0x68]
000000000006bb44	ldrh	w8, [x21, #0xc]
000000000006bb48	cmp	w8, #0x11
000000000006bb4c	ccmp	w23, #0x7, #0x2, ls
000000000006bb50	ccmp	w23, #0x4, #0x0, ls
000000000006bb54	b.hi	0x6bb70
000000000006bb58	cmp	w8, #0x12
000000000006bb5c	b.lo	0x6bb88
000000000006bb60	cmn	w26, #0x6
000000000006bb64	b.hi	0x6bb70
000000000006bb68	cmn	w26, #0x7
000000000006bb6c	b.ne	0x6bb88
000000000006bb70	add	x1, sp, #0x58
000000000006bb74	mov	x0, x22
000000000006bb78	bl	__ZN16ccStreamUnpacker9_Float_32ERf
000000000006bb7c	ldr	s0, [sp, #0x58]
000000000006bb80	fcvt	d0, s0
000000000006bb84	str	d0, [x19, #0x70]
000000000006bb88	cmn	w26, #0x7
000000000006bb8c	b.ne	0x6bbe0
000000000006bb90	add	x0, sp, #0x58
000000000006bb94	mov	w1, #-0x1
000000000006bb98	bl	__ZN5ccSetC1Ei
000000000006bb9c	cmp	w20, #0x0
000000000006bba0	mov	w8, #0x188
000000000006bba4	mov	w9, #0x238
000000000006bba8	csel	x8, x9, x8, ne
000000000006bbac	ldr	w2, [x21, x8]
000000000006bbb0	add	x1, sp, #0x58
000000000006bbb4	mov	x0, x22
000000000006bbb8	bl	__Z11ccUnpackSetR16ccStreamUnpackerR5ccSeti
000000000006bbbc	mov	x8, sp
000000000006bbc0	add	x1, sp, #0x58
000000000006bbc4	mov	x0, x21
000000000006bbc8	mov	x2, x20
000000000006bbcc	bl	__ZNK9cSerCtiIn35BM_CanonicalIndex_W_or_F_to_AtomNumERK5ccSetb
000000000006bbd0	add	x0, x19, #0x130
000000000006bbd4	mov	x1, sp
000000000006bbd8	bl	__ZN5ccSetaSERKS_
000000000006bbdc	b	0x6bc38
000000000006bbe0	sub	w8, w23, #0x3
000000000006bbe4	cmp	w8, #0x1
000000000006bbe8	b.hi	0x6bc48
000000000006bbec	add	x0, sp, #0x58
000000000006bbf0	mov	w1, #-0x1
000000000006bbf4	bl	__ZN5ccSetC1Ei
000000000006bbf8	cmp	w20, #0x0
000000000006bbfc	mov	w8, #0x188
000000000006bc00	mov	w9, #0x238
000000000006bc04	csel	x8, x9, x8, ne
000000000006bc08	ldr	w2, [x21, x8]
000000000006bc0c	add	x1, sp, #0x58
000000000006bc10	mov	x0, x22
000000000006bc14	bl	__Z11ccUnpackSetR16ccStreamUnpackerR5ccSeti
000000000006bc18	mov	x8, sp
000000000006bc1c	add	x1, sp, #0x58
000000000006bc20	mov	x0, x21
000000000006bc24	mov	x2, x20
000000000006bc28	bl	__ZNK9cSerCtiIn35BM_CanonicalIndex_W_or_F_to_AtomNumERK5ccSetb
000000000006bc2c	add	x0, x19, #0x78
000000000006bc30	mov	x1, sp
000000000006bc34	bl	__ZN5ccSetaSERKS_
000000000006bc38	mov	x0, sp
000000000006bc3c	bl	__ZN5ccSetD1Ev
000000000006bc40	add	x0, sp, #0x58
000000000006bc44	bl	__ZN5ccSetD1Ev
000000000006bc48	mov	w0, #0x1
000000000006bc4c	ldp	x29, x30, [sp, #0x100]
000000000006bc50	ldp	x20, x19, [sp, #0xf0]
000000000006bc54	ldp	x22, x21, [sp, #0xe0]
000000000006bc58	ldp	x24, x23, [sp, #0xd0]
000000000006bc5c	ldp	x26, x25, [sp, #0xc0]
000000000006bc60	ldp	x28, x27, [sp, #0xb0]
000000000006bc64	add	sp, sp, #0x110
000000000006bc68	ret
000000000006bc6c	b	0x6bc78
000000000006bc70	b	0x6bc8c
000000000006bc74	b	0x6bc8c
000000000006bc78	mov	x19, x0
000000000006bc7c	mov	x0, sp
000000000006bc80	bl	__ZN5ccSetD1Ev
000000000006bc84	b	0x6bc90
000000000006bc88	b	0x6bc8c
000000000006bc8c	mov	x19, x0
000000000006bc90	add	x0, sp, #0x58
000000000006bc94	bl	__ZN5ccSetD1Ev
000000000006bc98	mov	x0, x19
000000000006bc9c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cSerCtiIn::BM_Read_LeadGlob(ccStreamUnpacker&, ccMolecule*, ccAbasTargetInfo*, std::__1::vector<ccMolFlags, std::__1::allocator<ccMolFlags>>*) const`

- **符号原名**：`__ZNK9cSerCtiIn16BM_Read_LeadGlobER16ccStreamUnpackerP10ccMoleculeP16ccAbasTargetInfoPNSt3__16vectorI10ccMolFlagsNS6_9allocatorIS8_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：129 行

```asm
000000000005d3bc	sub	sp, sp, #0x60
000000000005d3c0	stp	x24, x23, [sp, #0x20]
000000000005d3c4	stp	x22, x21, [sp, #0x30]
000000000005d3c8	stp	x20, x19, [sp, #0x40]
000000000005d3cc	stp	x29, x30, [sp, #0x50]
000000000005d3d0	add	x29, sp, #0x50
000000000005d3d4	mov	x22, x4
000000000005d3d8	mov	x19, x3
000000000005d3dc	mov	x20, x2
000000000005d3e0	mov	x21, x1
000000000005d3e4	mov	x23, x0
000000000005d3e8	ldrh	w8, [x0, #0xc]
000000000005d3ec	cmp	w8, #0xf
000000000005d3f0	b.lo	0x5d408
000000000005d3f4	add	x1, x23, #0x188
000000000005d3f8	add	x2, x23, #0x18c
000000000005d3fc	mov	x0, x21
000000000005d400	bl	__Z25ccSerializeAtomBondCountsR16ccStreamUnpackerRiS1_
000000000005d404	b	0x5d430
000000000005d408	mov	x0, x21
000000000005d40c	mov	w1, #0x1f
000000000005d410	mov	w2, #0x2
000000000005d414	bl	__ZN16ccStreamUnpacker10_CompactlyEjj
000000000005d418	str	w0, [x23, #0x188]
000000000005d41c	add	w1, w0, #0xc
000000000005d420	mov	x0, x21
000000000005d424	mov	w2, #0x1
000000000005d428	bl	__ZN16ccStreamUnpacker10_CompactlyEjj
000000000005d42c	str	w0, [x23, #0x18c]
000000000005d430	add	x0, x23, #0x1d8
000000000005d434	ldr	x8, [x23, #0x1d8]
000000000005d438	str	x8, [x23, #0x1e0]
000000000005d43c	add	x24, x23, #0x1f0
000000000005d440	ldr	x8, [x23, #0x1f0]
000000000005d444	str	x8, [x23, #0x1f8]
000000000005d448	ldrsw	x1, [x23, #0x188]
000000000005d44c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE7reserveEm
000000000005d450	ldrsw	x1, [x23, #0x18c]
000000000005d454	mov	x0, x24
000000000005d458	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE7reserveEm
000000000005d45c	ldrb	w8, [x23, #0x14]
000000000005d460	cbz	w8, 0x5d470
000000000005d464	mov	x0, x23
000000000005d468	mov	x1, x21
000000000005d46c	bl	__ZNK9cSerCtiIn24BM_Load_ReactionTopologyER16ccStreamUnpacker
000000000005d470	cbz	x20, 0x5d48c
000000000005d474	ldr	w1, [x23, #0x188]
000000000005d478	mov	x0, x20
000000000005d47c	bl	__ZN10ccMolecule15SetAtomListSizeEi
000000000005d480	ldr	w1, [x23, #0x18c]
000000000005d484	mov	x0, x20
000000000005d488	bl	__ZN10ccMolecule15SetBondListSizeEi
000000000005d48c	ldrb	w8, [x23, #0x9]
000000000005d490	cbz	w8, 0x5d4b0
000000000005d494	mov	w0, #0x1
000000000005d498	ldp	x29, x30, [sp, #0x50]
000000000005d49c	ldp	x20, x19, [sp, #0x40]
000000000005d4a0	ldp	x22, x21, [sp, #0x30]
000000000005d4a4	ldp	x24, x23, [sp, #0x20]
000000000005d4a8	add	sp, sp, #0x60
000000000005d4ac	ret
000000000005d4b0	ldrb	w8, [x23, #0x8]
000000000005d4b4	cbz	w8, 0x5d494
000000000005d4b8	mov	x0, x21
000000000005d4bc	mov	w1, #0x10
000000000005d4c0	bl	__ZN16ccStreamUnpacker4ReadEj
000000000005d4c4	cbz	x20, 0x5d4dc
000000000005d4c8	mov	x24, x20
000000000005d4cc	str	w0, [x24, #0x30]!
000000000005d4d0	mov	x0, x24
000000000005d4d4	bl	__ZN10ccMolFlags17ClearDerivedFlagsEv
000000000005d4d8	b	0x5d4e4
000000000005d4dc	add	x24, x19, #0x45c
000000000005d4e0	str	w0, [x19, #0x45c]
000000000005d4e4	ldrb	w8, [x23, #0x14]
000000000005d4e8	cbz	w8, 0x5d54c
000000000005d4ec	ldrh	w8, [x23, #0xc]
000000000005d4f0	cmp	w8, #0x11
000000000005d4f4	b.lo	0x5d54c
000000000005d4f8	ldrsw	x1, [x23, #0xb8]
000000000005d4fc	mov	x0, x22
000000000005d500	bl	__ZNSt3__16vectorI10ccMolFlagsNS_9allocatorIS1_EEE6resizeEm
000000000005d504	ldr	x23, [x22]
000000000005d508	ldr	x8, [x22, #0x8]
000000000005d50c	cmp	x23, x8
000000000005d510	b.eq	0x5d54c
000000000005d514	mov	x0, x21
000000000005d518	bl	__ZN16ccStreamUnpacker8_BooleanEv
000000000005d51c	cbz	w0, 0x5d53c
000000000005d520	mov	x0, x21
000000000005d524	mov	w1, #0x10
000000000005d528	bl	__ZN16ccStreamUnpacker4ReadEj
000000000005d52c	str	w0, [x23]
000000000005d530	mov	x0, x23
000000000005d534	bl	__ZN10ccMolFlags17ClearDerivedFlagsEv
000000000005d538	b	0x5d544
000000000005d53c	ldr	w8, [x24]
000000000005d540	str	w8, [x23]
000000000005d544	add	x23, x23, #0x4
000000000005d548	b	0x5d508
000000000005d54c	mov	x0, x21
000000000005d550	bl	__ZN16ccStreamUnpacker8_BooleanEv
000000000005d554	cbz	w0, 0x5d494
000000000005d558	stp	xzr, xzr, [sp, #0x8]
000000000005d55c	str	xzr, [sp, #0x18]
000000000005d560	add	x1, sp, #0x8
000000000005d564	mov	x0, x21
000000000005d568	mov	w2, #0x1f
000000000005d56c	mov	w3, #0x2
000000000005d570	bl	__ZN16ccStreamUnpacker12_AsciiStringERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEii
000000000005d574	cbz	x20, 0x5d580
000000000005d578	add	x0, x20, #0x18
000000000005d57c	b	0x5d588
000000000005d580	cbz	x19, 0x5d590
000000000005d584	add	x0, x19, #0x718
000000000005d588	add	x1, sp, #0x8
000000000005d58c	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000005d590	ldrsb	w8, [sp, #0x1f]
000000000005d594	tbz	w8, #0x1f, 0x5d494
000000000005d598	ldr	x0, [sp, #0x8]
000000000005d59c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000005d5a0	b	0x5d494
000000000005d5a4	mov	x19, x0
000000000005d5a8	ldrsb	w8, [sp, #0x1f]
000000000005d5ac	tbz	w8, #0x1f, 0x5d5b8
000000000005d5b0	ldr	x0, [sp, #0x8]
000000000005d5b4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000005d5b8	mov	x0, x19
000000000005d5bc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cSerCtiIn::BM_ReadTautomericInfo(ccStreamUnpacker&, int, ccMolecule*, ccAbasTargetInfo*, ccErr**) const`

- **符号原名**：`__ZNK9cSerCtiIn21BM_ReadTautomericInfoER16ccStreamUnpackeriP10ccMoleculeP16ccAbasTargetInfoPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：125 行

```asm
0000000000065fb4	sub	sp, sp, #0x70
0000000000065fb8	stp	x28, x27, [sp, #0x10]
0000000000065fbc	stp	x26, x25, [sp, #0x20]
0000000000065fc0	stp	x24, x23, [sp, #0x30]
0000000000065fc4	stp	x22, x21, [sp, #0x40]
0000000000065fc8	stp	x20, x19, [sp, #0x50]
0000000000065fcc	stp	x29, x30, [sp, #0x60]
0000000000065fd0	add	x29, sp, #0x60
0000000000065fd4	ldrh	w8, [x0, #0xc]
0000000000065fd8	cmp	w8, #0x17
0000000000065fdc	b.lo	0x66184
0000000000065fe0	mov	x21, x0
0000000000065fe4	ldrb	w8, [x0, #0x12]
0000000000065fe8	tbz	w8, #0x0, 0x66184
0000000000065fec	mov	x22, x4
0000000000065ff0	mov	x23, x3
0000000000065ff4	mov	x19, x2
0000000000065ff8	mov	x20, x1
0000000000065ffc	mov	x0, x1
0000000000066000	bl	__ZN16ccStreamUnpacker8_BooleanEv
0000000000066004	cbz	w0, 0x66184
0000000000066008	mov	x0, x20
000000000006600c	mov	w1, #0x1
0000000000066010	mov	w2, #0x1
0000000000066014	bl	__ZN16ccStreamUnpacker10_CompactlyEjj
0000000000066018	str	w0, [sp, #0xc]
000000000006601c	cmp	w0, #0x1
0000000000066020	b.lt	0x660e4
0000000000066024	mov	w24, #0x0
0000000000066028	mov	x0, x20
000000000006602c	bl	__ZL10ReadChargeR16ccStreamUnpackert
0000000000066030	mov	x25, x0
0000000000066034	mov	x0, x20
0000000000066038	mov	w1, #0x3
000000000006603c	mov	w2, #0x3
0000000000066040	bl	__ZN16ccStreamUnpacker10_CompactlyEjj
0000000000066044	cmp	w0, #0x1
0000000000066048	b.lt	0x660d4
000000000006604c	mov	x26, x0
0000000000066050	cmp	w25, #0x1
0000000000066054	mov	w8, #-0x1
0000000000066058	cneg	w28, w8, ge
000000000006605c	mov	x0, x20
0000000000066060	mov	x1, x19
0000000000066064	bl	__ZN16ccStreamUnpacker13_KnownCeilingEj
0000000000066068	cmn	w0, #0x1
000000000006606c	b.eq	0x66088
0000000000066070	mov	x1, x0
0000000000066074	mov	x0, x21
0000000000066078	bl	__ZNK9cSerCtiIn30BM_CanonicalIndex_F_to_AtomNumEi
000000000006607c	mov	x27, x0
0000000000066080	cbnz	w25, 0x66090
0000000000066084	b	0x660cc
0000000000066088	mov	w27, #-0x1
000000000006608c	cbz	w25, 0x660cc
0000000000066090	cmp	w26, #0x1
0000000000066094	csel	w28, w25, w28, eq
0000000000066098	cbz	x23, 0x660b4
000000000006609c	ldr	x8, [x23]
00000000000660a0	ldr	x8, [x8, #0x190]
00000000000660a4	mov	x0, x23
00000000000660a8	mov	x1, x27
00000000000660ac	blr	x8
00000000000660b0	str	w28, [x0, #0x30]
00000000000660b4	cbz	x22, 0x660c8
00000000000660b8	ldr	x8, [x22, #0x38]
00000000000660bc	strh	w28, [x8, w27, sxtw #1]
00000000000660c0	mov	w8, #0x1
00000000000660c4	strb	w8, [x22, #0x7a8]
00000000000660c8	sub	w25, w25, w28
00000000000660cc	subs	w26, w26, #0x1
00000000000660d0	b.ne	0x6605c
00000000000660d4	add	w24, w24, #0x1
00000000000660d8	ldr	w8, [sp, #0xc]
00000000000660dc	cmp	w24, w8
00000000000660e0	b.ne	0x66028
00000000000660e4	mov	x0, x20
00000000000660e8	mov	w1, #0x1
00000000000660ec	mov	w2, #0x1
00000000000660f0	bl	__ZN16ccStreamUnpacker10_CompactlyEjj
00000000000660f4	cmp	w0, #0x1
00000000000660f8	b.lt	0x66184
00000000000660fc	mov	x22, x0
0000000000066100	mov	w24, #0x0
0000000000066104	mov	x0, x20
0000000000066108	mov	w1, #0x3
000000000006610c	mov	w2, #0x3
0000000000066110	bl	__ZN16ccStreamUnpacker10_CompactlyEjj
0000000000066114	mov	x0, x20
0000000000066118	mov	w1, #0x3
000000000006611c	mov	w2, #0x3
0000000000066120	bl	__ZN16ccStreamUnpacker10_CompactlyEjj
0000000000066124	mov	x0, x20
0000000000066128	mov	w1, #0x3
000000000006612c	mov	w2, #0x3
0000000000066130	bl	__ZN16ccStreamUnpacker10_CompactlyEjj
0000000000066134	mov	x0, x20
0000000000066138	mov	w1, #0x3
000000000006613c	mov	w2, #0x3
0000000000066140	bl	__ZN16ccStreamUnpacker10_CompactlyEjj
0000000000066144	mov	x23, x0
0000000000066148	cmp	w0, #0x1
000000000006614c	b.lt	0x66178
0000000000066150	mov	x0, x20
0000000000066154	mov	x1, x19
0000000000066158	bl	__ZN16ccStreamUnpacker13_KnownCeilingEj
000000000006615c	cmn	w0, #0x1
0000000000066160	b.eq	0x66170
0000000000066164	mov	x1, x0
0000000000066168	mov	x0, x21
000000000006616c	bl	__ZNK9cSerCtiIn30BM_CanonicalIndex_F_to_AtomNumEi
0000000000066170	subs	w23, w23, #0x1
0000000000066174	b.ne	0x66150
0000000000066178	add	w24, w24, #0x1
000000000006617c	cmp	w24, w22
0000000000066180	b.ne	0x66104
0000000000066184	mov	w0, #0x1
0000000000066188	ldp	x29, x30, [sp, #0x60]
000000000006618c	ldp	x20, x19, [sp, #0x50]
0000000000066190	ldp	x22, x21, [sp, #0x40]
0000000000066194	ldp	x24, x23, [sp, #0x30]
0000000000066198	ldp	x26, x25, [sp, #0x20]
000000000006619c	ldp	x28, x27, [sp, #0x10]
00000000000661a0	add	sp, sp, #0x70
00000000000661a4	ret
```

### `cSerCtiIn::TH_ParseTextualHeader(char const*, int&, ccErr**)`

- **符号原名**：`__ZN9cSerCtiIn21TH_ParseTextualHeaderEPKcRiPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：119 行

```asm
000000000005c688	sub	sp, sp, #0xa0
000000000005c68c	stp	x24, x23, [sp, #0x60]
000000000005c690	stp	x22, x21, [sp, #0x70]
000000000005c694	stp	x20, x19, [sp, #0x80]
000000000005c698	stp	x29, x30, [sp, #0x90]
000000000005c69c	add	x29, sp, #0x90
000000000005c6a0	mov	x19, x3
000000000005c6a4	mov	x21, x2
000000000005c6a8	mov	x22, x1
000000000005c6ac	mov	x20, x0
000000000005c6b0	mov	x0, x1
000000000005c6b4	mov	w1, #0x3c
000000000005c6b8	bl	0x889b50 ; symbol stub for: _strchr
000000000005c6bc	cbz	x0, 0x5c748
000000000005c6c0	mov	x23, x0
000000000005c6c4	mov	x0, x22
000000000005c6c8	mov	w1, #0x5b
000000000005c6cc	bl	0x889b50 ; symbol stub for: _strchr
000000000005c6d0	cmp	x0, x23
000000000005c6d4	csel	w8, w0, w23, lo
000000000005c6d8	cmp	x0, #0x0
000000000005c6dc	csel	w8, w23, w8, eq
000000000005c6e0	sub	w8, w8, w22
000000000005c6e4	str	w8, [x21]
000000000005c6e8	mov	x0, x22
000000000005c6ec	bl	__ZN11cSerCtiBase16GetFormatVersionEPKc
000000000005c6f0	strh	w0, [x20, #0xc]
000000000005c6f4	mov	w1, #0x65
000000000005c6f8	mov	x2, x19
000000000005c6fc	bl	__ZL17CheckVersionErrortcPP5ccErr
000000000005c700	cbz	w0, 0x5c778
000000000005c704	add	x0, x22, #0x1
000000000005c708	ldrsw	x8, [x21]
000000000005c70c	sub	x1, x8, #0x1
000000000005c710	str	xzr, [sp, #0x8]
000000000005c714	add	x2, sp, #0x8
000000000005c718	mov	w3, #0x0
000000000005c71c	bl	__Z14csBase64DecodePKclRPcb
000000000005c720	str	x0, [sp, #0x10]
000000000005c724	ldr	x1, [sp, #0x8]
000000000005c728	cbz	x1, 0x5c780
000000000005c72c	mov	x2, x0
000000000005c730	add	x0, sp, #0x48
000000000005c734	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006EPKcm
000000000005c738	ldr	x0, [sp, #0x8]
000000000005c73c	cbz	x0, 0x5c788
000000000005c740	bl	0x889274 ; symbol stub for: __ZdaPv
000000000005c744	b	0x5c788
000000000005c748	adrp	x1, 2235 ; 0x917000
000000000005c74c	add	x1, x1, #0xc6 ; literal pool for: "Bad canonical code format"
000000000005c750	add	x0, sp, #0x8
000000000005c754	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000005c758	add	x1, sp, #0x8
000000000005c75c	mov	x0, x19
000000000005c760	bl	__Z6SetFREPP5ccErrRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
000000000005c764	mov	x19, x0
000000000005c768	ldrsb	w8, [sp, #0x1f]
000000000005c76c	tbz	w8, #0x1f, 0x5c7f4
000000000005c770	ldr	x0, [sp, #0x8]
000000000005c774	b	0x5c7f0
000000000005c778	mov	w19, #0x0
000000000005c77c	b	0x5c7f4
000000000005c780	stp	xzr, xzr, [sp, #0x48]
000000000005c784	str	xzr, [sp, #0x58]
000000000005c788	ldrb	w8, [sp, #0x5f]
000000000005c78c	sxtb	w9, w8
000000000005c790	ldr	x10, [sp, #0x48]
000000000005c794	ldr	w11, [sp, #0x50]
000000000005c798	add	x12, sp, #0x48
000000000005c79c	cmp	w9, #0x0
000000000005c7a0	csel	w8, w11, w8, lt
000000000005c7a4	csel	x1, x10, x12, lt
000000000005c7a8	lsl	w2, w8, #3
000000000005c7ac	mov	w21, #0x1
000000000005c7b0	add	x0, sp, #0x8
000000000005c7b4	mov	w3, #0x1
000000000005c7b8	bl	__ZN16ccStreamUnpackerC1EPKhib
000000000005c7bc	strb	w21, [x20, #0xa]
000000000005c7c0	add	x1, sp, #0x8
000000000005c7c4	mov	x0, x20
000000000005c7c8	mov	w2, #0x0
000000000005c7cc	mov	w3, #0x1
000000000005c7d0	mov	x4, x19
000000000005c7d4	bl	__ZN11cSerCtiBase19SO_ReadCommonHeaderER16ccStreamUnpackerbbPP5ccErr
000000000005c7d8	mov	x19, x0
000000000005c7dc	add	x0, sp, #0x8
000000000005c7e0	bl	__ZN16ccStreamUnpackerD1Ev
000000000005c7e4	ldrsb	w8, [sp, #0x5f]
000000000005c7e8	tbz	w8, #0x1f, 0x5c7f4
000000000005c7ec	ldr	x0, [sp, #0x48]
000000000005c7f0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000005c7f4	mov	x0, x19
000000000005c7f8	ldp	x29, x30, [sp, #0x90]
000000000005c7fc	ldp	x20, x19, [sp, #0x80]
000000000005c800	ldp	x22, x21, [sp, #0x70]
000000000005c804	ldp	x24, x23, [sp, #0x60]
000000000005c808	add	sp, sp, #0xa0
000000000005c80c	ret
000000000005c810	mov	x19, x0
000000000005c814	ldr	x0, [sp, #0x8]
000000000005c818	cbz	x0, 0x5c85c
000000000005c81c	bl	0x889274 ; symbol stub for: __ZdaPv
000000000005c820	b	0x5c85c
000000000005c824	mov	x19, x0
000000000005c828	add	x0, sp, #0x8
000000000005c82c	bl	__ZN16ccStreamUnpackerD1Ev
000000000005c830	b	0x5c838
000000000005c834	mov	x19, x0
000000000005c838	ldrsb	w8, [sp, #0x5f]
000000000005c83c	tbz	w8, #0x1f, 0x5c85c
000000000005c840	ldr	x0, [sp, #0x48]
000000000005c844	b	0x5c858
000000000005c848	mov	x19, x0
000000000005c84c	ldrsb	w8, [sp, #0x1f]
000000000005c850	tbz	w8, #0x1f, 0x5c85c
000000000005c854	ldr	x0, [sp, #0x8]
000000000005c858	bl	0x889280 ; symbol stub for: __ZdlPv
000000000005c85c	mov	x0, x19
000000000005c860	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cSerCtiIn::BM_ReadCoordinates(ccStreamUnpacker&, ccMolecule*, ccAbasTargetInfo*, ccErr**) const`

- **符号原名**：`__ZNK9cSerCtiIn18BM_ReadCoordinatesER16ccStreamUnpackerP10ccMoleculeP16ccAbasTargetInfoPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：85 行

```asm
00000000000661a8	stp	d11, d10, [sp, #-0x80]!
00000000000661ac	stp	d9, d8, [sp, #0x10]
00000000000661b0	stp	x28, x27, [sp, #0x20]
00000000000661b4	stp	x26, x25, [sp, #0x30]
00000000000661b8	stp	x24, x23, [sp, #0x40]
00000000000661bc	stp	x22, x21, [sp, #0x50]
00000000000661c0	stp	x20, x19, [sp, #0x60]
00000000000661c4	stp	x29, x30, [sp, #0x70]
00000000000661c8	add	x29, sp, #0x70
00000000000661cc	mov	x19, x3
00000000000661d0	mov	x20, x2
00000000000661d4	mov	x21, x1
00000000000661d8	mov	x22, x0
00000000000661dc	cbz	x3, 0x661ec
00000000000661e0	add	x0, x19, #0x440
00000000000661e4	ldrh	w1, [x19]
00000000000661e8	bl	__ZNSt3__16vectorI9ccPoint3DNS_9allocatorIS1_EEE6resizeEm
00000000000661ec	ldrb	w8, [x22, #0x9]
00000000000661f0	cbnz	w8, 0x662d4
00000000000661f4	ldrb	w24, [x22, #0x8]
00000000000661f8	mov	x0, x21
00000000000661fc	bl	__ZN16ccStreamUnpacker8_BooleanEv
0000000000066200	mov	x23, x0
0000000000066204	cbnz	w24, 0x6620c
0000000000066208	cbz	w23, 0x662d4
000000000006620c	ldr	w8, [x22, #0x238]
0000000000066210	cmp	w8, #0x1
0000000000066214	b.lt	0x662d4
0000000000066218	mov	w24, #0x0
000000000006621c	movi	d8, #0000000000000000
0000000000066220	adrp	x28, 2432 ; 0x9e6000
0000000000066224	add	x28, x28, #0x6b0
0000000000066228	mov	x0, x22
000000000006622c	mov	x1, x24
0000000000066230	bl	__ZNK9cSerCtiIn30BM_CanonicalIndex_F_to_AtomNumEi
0000000000066234	mov	x25, x0
0000000000066238	mov	x0, x21
000000000006623c	mov	w1, #0x20
0000000000066240	bl	__ZN16ccStreamUnpacker4ReadEj
0000000000066244	mov	x26, x0
0000000000066248	ldr	d9, [x28]
000000000006624c	mov	x0, x21
0000000000066250	mov	w1, #0x20
0000000000066254	bl	__ZN16ccStreamUnpacker4ReadEj
0000000000066258	mov	x27, x0
000000000006625c	ldr	d10, [x28]
0000000000066260	cbz	w23, 0x6627c
0000000000066264	mov	x0, x21
0000000000066268	mov	w1, #0x20
000000000006626c	bl	__ZN16ccStreamUnpacker4ReadEj
0000000000066270	scvtf	d0, w0
0000000000066274	ldr	d1, [x28]
0000000000066278	fdiv	d8, d0, d1
000000000006627c	scvtf	d0, w26
0000000000066280	fdiv	d9, d0, d9
0000000000066284	scvtf	d0, w27
0000000000066288	fdiv	d10, d0, d10
000000000006628c	cbz	x20, 0x662b0
0000000000066290	ldr	x8, [x20]
0000000000066294	ldr	x8, [x8, #0x190]
0000000000066298	mov	x0, x20
000000000006629c	mov	x1, x25
00000000000662a0	blr	x8
00000000000662a4	stp	d9, d10, [x0, #0x18]
00000000000662a8	add	x8, x0, #0x28
00000000000662ac	b	0x662c0
00000000000662b0	ldr	x8, [x19, #0x440]
00000000000662b4	mov	w9, #0x18
00000000000662b8	smaddl	x8, w25, w9, x8
00000000000662bc	stp	d9, d10, [x8], #0x10
00000000000662c0	str	d8, [x8]
00000000000662c4	add	w24, w24, #0x1
00000000000662c8	ldr	w8, [x22, #0x238]
00000000000662cc	cmp	w24, w8
00000000000662d0	b.lt	0x66228
00000000000662d4	mov	w0, #0x1
00000000000662d8	ldp	x29, x30, [sp, #0x70]
00000000000662dc	ldp	x20, x19, [sp, #0x60]
00000000000662e0	ldp	x22, x21, [sp, #0x50]
00000000000662e4	ldp	x24, x23, [sp, #0x40]
00000000000662e8	ldp	x26, x25, [sp, #0x30]
00000000000662ec	ldp	x28, x27, [sp, #0x20]
00000000000662f0	ldp	d9, d8, [sp, #0x10]
00000000000662f4	ldp	d11, d10, [sp], #0x80
00000000000662f8	ret
```

### `cSerCtiIn::cSerCtiIn(char const*)`

- **符号原名**：`__ZN9cSerCtiInC2EPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：82 行

```asm
000000000005affc	stp	x22, x21, [sp, #-0x30]!
000000000005b000	stp	x20, x19, [sp, #0x10]
000000000005b004	stp	x29, x30, [sp, #0x20]
000000000005b008	add	x29, sp, #0x20
000000000005b00c	mov	x20, x1
000000000005b010	mov	x19, x0
000000000005b014	mov	w21, #0x1
000000000005b018	mov	w1, #0x1
000000000005b01c	mov	w2, #0x0
000000000005b020	mov	w3, #0x0
000000000005b024	mov	w4, #0x1
000000000005b028	bl	__ZN11cSerCtiBaseC2Ebtjb
000000000005b02c	adrp	x8, 2402 ; 0x9bd000
000000000005b030	add	x8, x8, #0x508
000000000005b034	add	x8, x8, #0x10
000000000005b038	str	x8, [x0]
000000000005b03c	str	xzr, [x0, #0x190]
000000000005b040	strb	w21, [x0, #0x198]
000000000005b044	add	x21, x0, #0x1d8
000000000005b048	add	x0, x0, #0x70
000000000005b04c	movi.2d	v0, #0000000000000000
000000000005b050	stp	q0, q0, [x19, #0x1a0]
000000000005b054	str	q0, [x19, #0x1c0]
000000000005b058	stp	q0, q0, [x21]
000000000005b05c	stp	q0, q0, [x21, #0x20]
000000000005b060	stp	q0, q0, [x21, #0x40]
000000000005b064	stp	q0, q0, [x19, #0x240]
000000000005b068	str	q0, [x19, #0x260]
000000000005b06c	mov	x1, x20
000000000005b070	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000005b074	mov	x0, x19
000000000005b078	bl	__ZN9cSerCtiIn20Text_to_IntermediaryEv
000000000005b07c	tbz	w0, #0x0, 0x5b0a0
000000000005b080	mov	w0, #0x18
000000000005b084	bl	0x889298 ; symbol stub for: __Znwm
000000000005b088	mov	x1, x0
000000000005b08c	stp	xzr, xzr, [x1]
000000000005b090	str	xzr, [x1, #0x10]
000000000005b094	str	x1, [x19, #0x190]
000000000005b098	mov	x0, x19
000000000005b09c	bl	__ZN11cSerCtiBase25IB_Intermediary_to_BinaryERNSt3__16vectorIhNS0_9allocatorIhEEEE
000000000005b0a0	mov	x0, x19
000000000005b0a4	ldp	x29, x30, [sp, #0x20]
000000000005b0a8	ldp	x20, x19, [sp, #0x10]
000000000005b0ac	ldp	x22, x21, [sp], #0x30
000000000005b0b0	ret
000000000005b0b4	b	0x5b0b8
000000000005b0b8	mov	x20, x0
000000000005b0bc	add	x22, x19, #0x240
000000000005b0c0	ldr	x0, [x19, #0x258]
000000000005b0c4	cbz	x0, 0x5b0d0
000000000005b0c8	str	x0, [x19, #0x260]
000000000005b0cc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000005b0d0	ldr	x0, [x22]
000000000005b0d4	cbz	x0, 0x5b0e0
000000000005b0d8	str	x0, [x19, #0x248]
000000000005b0dc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000005b0e0	ldr	x0, [x19, #0x220]
000000000005b0e4	cbz	x0, 0x5b0f0
000000000005b0e8	str	x0, [x19, #0x228]
000000000005b0ec	bl	0x889280 ; symbol stub for: __ZdlPv
000000000005b0f0	ldr	x0, [x19, #0x208]
000000000005b0f4	cbz	x0, 0x5b100
000000000005b0f8	str	x0, [x19, #0x210]
000000000005b0fc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000005b100	ldr	x0, [x19, #0x1f0]
000000000005b104	cbz	x0, 0x5b110
000000000005b108	str	x0, [x19, #0x1f8]
000000000005b10c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000005b110	add	x22, x19, #0x1a0
000000000005b114	ldr	x0, [x21]
000000000005b118	cbz	x0, 0x5b124
000000000005b11c	str	x0, [x19, #0x1e0]
000000000005b120	bl	0x889280 ; symbol stub for: __ZdlPv
000000000005b124	ldr	x0, [x22]
000000000005b128	cbz	x0, 0x5b134
000000000005b12c	str	x0, [x19, #0x1a8]
000000000005b130	bl	0x889280 ; symbol stub for: __ZdlPv
000000000005b134	mov	x0, x19
000000000005b138	bl	__ZN11cSerCtiBaseD2Ev
000000000005b13c	mov	x0, x20
000000000005b140	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cSerCtiIn::RenderMolecule(bool, ccErr**) const`

- **符号原名**：`__ZNK9cSerCtiIn14RenderMoleculeEbPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：73 行

```asm
0000000000059158	sub	sp, sp, #0x50
000000000005915c	stp	x22, x21, [sp, #0x20]
0000000000059160	stp	x20, x19, [sp, #0x30]
0000000000059164	stp	x29, x30, [sp, #0x40]
0000000000059168	add	x29, sp, #0x40
000000000005916c	mov	x19, x2
0000000000059170	mov	x2, x1
0000000000059174	add	x1, sp, #0x8
0000000000059178	mov	x3, x19
000000000005917c	bl	__ZNK9cSerCtiIn25BM_Binary_to_Structure_ccERP20ccMoleculeOrReactionbPP5ccErr
0000000000059180	ldr	x8, [sp, #0x8]
0000000000059184	cmp	w0, #0x0
0000000000059188	csel	x0, x8, xzr, ne
000000000005918c	ldp	x29, x30, [sp, #0x40]
0000000000059190	ldp	x20, x19, [sp, #0x30]
0000000000059194	ldp	x22, x21, [sp, #0x20]
0000000000059198	add	sp, sp, #0x50
000000000005919c	ret
00000000000591a0	mov	x21, x1
00000000000591a4	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
00000000000591a8	cmp	w21, #0x2
00000000000591ac	b.ne	0x591fc
00000000000591b0	mov	x20, x0
00000000000591b4	mov	w0, #0x60
00000000000591b8	bl	0x889298 ; symbol stub for: __Znwm
00000000000591bc	mov	x21, x0
00000000000591c0	adrp	x1, 2238 ; 0x917000
00000000000591c4	add	x1, x1, #0x3b4 ; literal pool for: "mol can't be generated"
00000000000591c8	bl	__ZN5ccErrC1EPKcz
00000000000591cc	ldr	x8, [x20, #0x10]
00000000000591d0	cbz	x8, 0x591e8
00000000000591d4	mov	x10, x21
00000000000591d8	mov	x9, x10
00000000000591dc	ldr	x10, [x10, #0x50]
00000000000591e0	cbnz	x10, 0x591d8
00000000000591e4	str	x8, [x9, #0x50]
00000000000591e8	str	x21, [x20, #0x10]
00000000000591ec	mov	x0, x19
00000000000591f0	mov	x1, x20
00000000000591f4	bl	__Z6SetFREPP5ccErrR6ccErr2
00000000000591f8	b	0x59228
00000000000591fc	adrp	x1, 2238 ; 0x917000
0000000000059200	add	x1, x1, #0x38f ; literal pool for: "Format error; mol can't be generated"
0000000000059204	add	x0, sp, #0x8
0000000000059208	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000005920c	add	x1, sp, #0x8
0000000000059210	mov	x0, x19
0000000000059214	bl	__Z6SetFREPP5ccErrRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
0000000000059218	ldrsb	w8, [sp, #0x1f]
000000000005921c	tbz	w8, #0x1f, 0x59228
0000000000059220	ldr	x0, [sp, #0x8]
0000000000059224	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000059228	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
000000000005922c	mov	x0, #0x0
0000000000059230	b	0x5918c
0000000000059234	mov	x19, x0
0000000000059238	ldrsb	w8, [sp, #0x1f]
000000000005923c	tbz	w8, #0x1f, 0x59260
0000000000059240	ldr	x0, [sp, #0x8]
0000000000059244	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000059248	b	0x59260
000000000005924c	mov	x19, x0
0000000000059250	mov	x0, x21
0000000000059254	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000059258	b	0x5926c
000000000005925c	mov	x19, x0
0000000000059260	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
0000000000059264	b	0x59270
0000000000059268	mov	x19, x0
000000000005926c	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
0000000000059270	mov	x0, x19
0000000000059274	bl	0x888b00 ; symbol stub for: __Unwind_Resume
0000000000059278	bl	___clang_call_terminate
```

### `cSerCtiIn::cSerCtiIn(std::__1::vector<unsigned char, std::__1::allocator<unsigned char>> const&, bool, unsigned short, unsigned int, bool, ccErr**)`

- **符号原名**：`__ZN9cSerCtiInC2ERKNSt3__16vectorIhNS0_9allocatorIhEEEEbtjbPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：73 行

```asm
000000000005ab84	stp	x24, x23, [sp, #-0x40]!
000000000005ab88	stp	x22, x21, [sp, #0x10]
000000000005ab8c	stp	x20, x19, [sp, #0x20]
000000000005ab90	stp	x29, x30, [sp, #0x30]
000000000005ab94	add	x29, sp, #0x30
000000000005ab98	mov	x20, x6
000000000005ab9c	mov	x21, x1
000000000005aba0	mov	x19, x0
000000000005aba4	mov	x1, x2
000000000005aba8	mov	x2, x3
000000000005abac	mov	x3, x4
000000000005abb0	mov	x4, x5
000000000005abb4	bl	__ZN11cSerCtiBaseC2Ebtjb
000000000005abb8	adrp	x8, 2403 ; 0x9bd000
000000000005abbc	add	x8, x8, #0x508
000000000005abc0	add	x8, x8, #0x10
000000000005abc4	str	x8, [x0]
000000000005abc8	str	x21, [x0, #0x190]
000000000005abcc	strb	wzr, [x0, #0x198]
000000000005abd0	mov	w8, #-0x1
000000000005abd4	str	w8, [x0, #0x19c]
000000000005abd8	add	x21, x0, #0x1a0
000000000005abdc	add	x22, x0, #0x1d8
000000000005abe0	add	x23, x0, #0x240
000000000005abe4	movi.2d	v0, #0000000000000000
000000000005abe8	stp	q0, q0, [x0, #0x1a0]
000000000005abec	str	q0, [x0, #0x1c0]
000000000005abf0	stp	q0, q0, [x22]
000000000005abf4	stp	q0, q0, [x22, #0x20]
000000000005abf8	stp	q0, q0, [x22, #0x40]
000000000005abfc	stp	q0, q0, [x0, #0x240]
000000000005ac00	str	q0, [x0, #0x260]
000000000005ac04	mov	x1, x20
000000000005ac08	bl	__ZN9cSerCtiIn13ProcessBinaryEPP5ccErr
000000000005ac0c	mov	x0, x19
000000000005ac10	ldp	x29, x30, [sp, #0x30]
000000000005ac14	ldp	x20, x19, [sp, #0x20]
000000000005ac18	ldp	x22, x21, [sp, #0x10]
000000000005ac1c	ldp	x24, x23, [sp], #0x40
000000000005ac20	ret
000000000005ac24	mov	x20, x0
000000000005ac28	ldr	x0, [x19, #0x258]
000000000005ac2c	cbz	x0, 0x5ac38
000000000005ac30	str	x0, [x19, #0x260]
000000000005ac34	bl	0x889280 ; symbol stub for: __ZdlPv
000000000005ac38	ldr	x0, [x23]
000000000005ac3c	cbz	x0, 0x5ac48
000000000005ac40	str	x0, [x19, #0x248]
000000000005ac44	bl	0x889280 ; symbol stub for: __ZdlPv
000000000005ac48	ldr	x0, [x19, #0x220]
000000000005ac4c	cbz	x0, 0x5ac58
000000000005ac50	str	x0, [x19, #0x228]
000000000005ac54	bl	0x889280 ; symbol stub for: __ZdlPv
000000000005ac58	ldr	x0, [x19, #0x208]
000000000005ac5c	cbz	x0, 0x5ac68
000000000005ac60	str	x0, [x19, #0x210]
000000000005ac64	bl	0x889280 ; symbol stub for: __ZdlPv
000000000005ac68	ldr	x0, [x19, #0x1f0]
000000000005ac6c	cbz	x0, 0x5ac78
000000000005ac70	str	x0, [x19, #0x1f8]
000000000005ac74	bl	0x889280 ; symbol stub for: __ZdlPv
000000000005ac78	ldr	x0, [x22]
000000000005ac7c	cbz	x0, 0x5ac88
000000000005ac80	str	x0, [x19, #0x1e0]
000000000005ac84	bl	0x889280 ; symbol stub for: __ZdlPv
000000000005ac88	ldr	x0, [x21]
000000000005ac8c	cbz	x0, 0x5ac98
000000000005ac90	str	x0, [x19, #0x1a8]
000000000005ac94	bl	0x889280 ; symbol stub for: __ZdlPv
000000000005ac98	mov	x0, x19
000000000005ac9c	bl	__ZN11cSerCtiBaseD2Ev
000000000005aca0	mov	x0, x20
000000000005aca4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cSerCtiIn::Reinitialize(std::__1::vector<unsigned char, std::__1::allocator<unsigned char>> const&, bool, unsigned short, unsigned int, bool, ccErr**)`

- **符号原名**：`__ZN9cSerCtiIn12ReinitializeERKNSt3__16vectorIhNS0_9allocatorIhEEEEbtjbPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：67 行

```asm
0000000000059004	stp	x22, x21, [sp, #-0x30]!
0000000000059008	stp	x20, x19, [sp, #0x10]
000000000005900c	stp	x29, x30, [sp, #0x20]
0000000000059010	add	x29, sp, #0x20
0000000000059014	mov	x19, x6
0000000000059018	mov	x21, x1
000000000005901c	mov	x20, x0
0000000000059020	strb	w2, [x0, #0x8]
0000000000059024	strb	w5, [x0, #0xa]
0000000000059028	strh	w3, [x0, #0xc]
000000000005902c	stp	w4, wzr, [x0, #0x10]
0000000000059030	ldr	x8, [x0, #0xc0]
0000000000059034	str	x8, [x0, #0xc8]
0000000000059038	add	x0, x0, #0xd8
000000000005903c	bl	__ZN5ccSet5clearEv
0000000000059040	add	x0, x20, #0x130
0000000000059044	bl	__ZN5ccSet5clearEv
0000000000059048	mov	x0, x20
000000000005904c	bl	__ZN11cSerCtiBase5ClearEv
0000000000059050	ldrb	w8, [x20, #0x198]
0000000000059054	cbz	w8, 0x59060
0000000000059058	add	x0, x20, #0x190
000000000005905c	bl	__Z13DeleteAndNullIKNSt3__16vectorIhNS0_9allocatorIhEEEEEvRPT_
0000000000059060	str	x21, [x20, #0x190]
0000000000059064	strb	wzr, [x20, #0x198]
0000000000059068	ldr	x8, [x20, #0x1d8]
000000000005906c	str	x8, [x20, #0x1e0]
0000000000059070	ldr	x8, [x20, #0x1f0]
0000000000059074	str	x8, [x20, #0x1f8]
0000000000059078	ldr	x8, [x20, #0x208]
000000000005907c	str	x8, [x20, #0x210]
0000000000059080	ldr	x8, [x20, #0x220]
0000000000059084	str	x8, [x20, #0x228]
0000000000059088	ldr	x8, [x20, #0x240]
000000000005908c	str	x8, [x20, #0x248]
0000000000059090	ldr	x8, [x20, #0x258]
0000000000059094	str	x8, [x20, #0x260]
0000000000059098	ldr	x0, [x20, #0x1b8]
000000000005909c	cbz	x0, 0x590ac
00000000000590a0	ldr	x8, [x0]
00000000000590a4	ldr	x8, [x8, #0x8]
00000000000590a8	blr	x8
00000000000590ac	str	xzr, [x20, #0x1b8]
00000000000590b0	ldr	x0, [x20, #0x1c0]
00000000000590b4	cbz	x0, 0x590c4
00000000000590b8	ldr	x8, [x0]
00000000000590bc	ldr	x8, [x8, #0x8]
00000000000590c0	blr	x8
00000000000590c4	str	xzr, [x20, #0x1c0]
00000000000590c8	ldr	x0, [x20, #0x1c8]
00000000000590cc	cbz	x0, 0x590dc
00000000000590d0	ldr	x8, [x0]
00000000000590d4	ldr	x8, [x8, #0x8]
00000000000590d8	blr	x8
00000000000590dc	str	xzr, [x20, #0x1c8]
00000000000590e0	mov	w8, #-0x1
00000000000590e4	str	w8, [x20, #0x19c]
00000000000590e8	ldr	x8, [x20, #0x1a0]
00000000000590ec	str	x8, [x20, #0x1a8]
00000000000590f0	movi.2d	v0, #0000000000000000
00000000000590f4	str	d0, [x20, #0x238]
00000000000590f8	mov	x0, x20
00000000000590fc	mov	x1, x19
0000000000059100	ldp	x29, x30, [sp, #0x20]
0000000000059104	ldp	x20, x19, [sp, #0x10]
0000000000059108	ldp	x22, x21, [sp], #0x30
000000000005910c	b	__ZN9cSerCtiIn13ProcessBinaryEPP5ccErr
```

### `cSerCtiIn::~cSerCtiIn()`

- **符号原名**：`__ZN9cSerCtiInD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：62 行

```asm
0000000000070ff8	stp	x20, x19, [sp, #-0x20]!
0000000000070ffc	stp	x29, x30, [sp, #0x10]
0000000000071000	add	x29, sp, #0x10
0000000000071004	mov	x19, x0
0000000000071008	adrp	x8, 2380 ; 0x9bd000
000000000007100c	add	x8, x8, #0x508
0000000000071010	add	x8, x8, #0x10
0000000000071014	str	x8, [x0]
0000000000071018	ldrb	w8, [x0, #0x198]
000000000007101c	cbz	w8, 0x71028
0000000000071020	add	x0, x19, #0x190
0000000000071024	bl	__Z13DeleteAndNullIKNSt3__16vectorIhNS0_9allocatorIhEEEEEvRPT_
0000000000071028	ldr	x0, [x19, #0x1b8]
000000000007102c	cbz	x0, 0x7103c
0000000000071030	ldr	x8, [x0]
0000000000071034	ldr	x8, [x8, #0x8]
0000000000071038	blr	x8
000000000007103c	str	xzr, [x19, #0x1b8]
0000000000071040	ldr	x0, [x19, #0x1c0]
0000000000071044	cbz	x0, 0x71054
0000000000071048	ldr	x8, [x0]
000000000007104c	ldr	x8, [x8, #0x8]
0000000000071050	blr	x8
0000000000071054	str	xzr, [x19, #0x1c0]
0000000000071058	ldr	x0, [x19, #0x1c8]
000000000007105c	cbz	x0, 0x7106c
0000000000071060	ldr	x8, [x0]
0000000000071064	ldr	x8, [x8, #0x8]
0000000000071068	blr	x8
000000000007106c	str	xzr, [x19, #0x1c8]
0000000000071070	ldr	x0, [x19, #0x258]
0000000000071074	cbz	x0, 0x71080
0000000000071078	str	x0, [x19, #0x260]
000000000007107c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000071080	ldr	x0, [x19, #0x240]
0000000000071084	cbz	x0, 0x71090
0000000000071088	str	x0, [x19, #0x248]
000000000007108c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000071090	ldr	x0, [x19, #0x220]
0000000000071094	cbz	x0, 0x710a0
0000000000071098	str	x0, [x19, #0x228]
000000000007109c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000710a0	ldr	x0, [x19, #0x208]
00000000000710a4	cbz	x0, 0x710b0
00000000000710a8	str	x0, [x19, #0x210]
00000000000710ac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000710b0	ldr	x0, [x19, #0x1f0]
00000000000710b4	cbz	x0, 0x710c0
00000000000710b8	str	x0, [x19, #0x1f8]
00000000000710bc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000710c0	ldr	x0, [x19, #0x1d8]
00000000000710c4	cbz	x0, 0x710d0
00000000000710c8	str	x0, [x19, #0x1e0]
00000000000710cc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000710d0	ldr	x0, [x19, #0x1a0]
00000000000710d4	cbz	x0, 0x710e0
00000000000710d8	str	x0, [x19, #0x1a8]
00000000000710dc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000710e0	mov	x0, x19
00000000000710e4	ldp	x29, x30, [sp, #0x10]
00000000000710e8	ldp	x20, x19, [sp], #0x20
00000000000710ec	b	__ZN11cSerCtiBaseD2Ev
```

### `cSerCtiIn::BM_Read_TrailGlob(ccStreamUnpacker&, ccMoleculeOrReaction*, ccAbasTargetInfo*, ccErr**) const`

- **符号原名**：`__ZNK9cSerCtiIn17BM_Read_TrailGlobER16ccStreamUnpackerP20ccMoleculeOrReactionP16ccAbasTargetInfoPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：60 行

```asm
000000000006c67c	stp	x24, x23, [sp, #-0x40]!
000000000006c680	stp	x22, x21, [sp, #0x10]
000000000006c684	stp	x20, x19, [sp, #0x20]
000000000006c688	stp	x29, x30, [sp, #0x30]
000000000006c68c	add	x29, sp, #0x30
000000000006c690	mov	x23, x4
000000000006c694	mov	x21, x3
000000000006c698	mov	x22, x2
000000000006c69c	mov	x19, x1
000000000006c6a0	mov	x20, x0
000000000006c6a4	bl	__ZNK9cSerCtiIn30BM_Read_TrailGlob_ReactionInfoER16ccStreamUnpackerP20ccMoleculeOrReactionP16ccAbasTargetInfoPP5ccErr
000000000006c6a8	ldrh	w8, [x20, #0xc]
000000000006c6ac	cmp	w8, #0x1f
000000000006c6b0	b.hs	0x6c6e0
000000000006c6b4	mov	x0, x20
000000000006c6b8	mov	x1, x19
000000000006c6bc	mov	x2, x22
000000000006c6c0	mov	x3, x21
000000000006c6c4	mov	w4, #0x0
000000000006c6c8	mov	x5, x23
000000000006c6cc	bl	__ZNK9cSerCtiIn31BM_Read_CrossFragmentPropertiesER16ccStreamUnpackerP20ccMoleculeOrReactionP16ccAbasTargetInfobPP5ccErr
000000000006c6d0	mov	x8, x0
000000000006c6d4	mov	w0, #0x0
000000000006c6d8	cbnz	w8, 0x6c6e8
000000000006c6dc	b	0x6c744
000000000006c6e0	ldrb	w8, [x20, #0x9]
000000000006c6e4	cbz	w8, 0x6c710
000000000006c6e8	ldrb	w8, [x20, #0x1d0]
000000000006c6ec	cbz	w8, 0x6c740
000000000006c6f0	mov	x0, x19
000000000006c6f4	bl	__ZN16ccStreamUnpacker8_BooleanEv
000000000006c6f8	cbz	w0, 0x6c740
000000000006c6fc	cbz	x22, 0x6c71c
000000000006c700	mov	x0, x22
000000000006c704	bl	__ZN20ccMoleculeOrReaction14GetRGroupTableEv
000000000006c708	mov	x22, x0
000000000006c70c	b	0x6c730
000000000006c710	ldrb	w8, [x20, #0x17]
000000000006c714	cbnz	w8, 0x6c6b4
000000000006c718	b	0x6c6e8
000000000006c71c	mov	w0, #0x48
000000000006c720	bl	0x889298 ; symbol stub for: __Znwm
000000000006c724	mov	x22, x0
000000000006c728	bl	__ZN13ccRGroupTableC1Ev
000000000006c72c	str	x22, [x21, #0x3b0]
000000000006c730	mov	x0, x20
000000000006c734	mov	x1, x19
000000000006c738	mov	x2, x22
000000000006c73c	bl	__ZNK9cSerCtiIn18BM_ReadRGroupTableER16ccStreamUnpackerR13ccRGroupTable
000000000006c740	mov	w0, #0x1
000000000006c744	ldp	x29, x30, [sp, #0x30]
000000000006c748	ldp	x20, x19, [sp, #0x20]
000000000006c74c	ldp	x22, x21, [sp, #0x10]
000000000006c750	ldp	x24, x23, [sp], #0x40
000000000006c754	ret
000000000006c758	mov	x19, x0
000000000006c75c	mov	x0, x22
000000000006c760	bl	0x889280 ; symbol stub for: __ZdlPv
000000000006c764	mov	x0, x19
000000000006c768	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cSerCtiIn::BM_ReadRGroup(ccStreamUnpacker&, ccRGroup&) const`

- **符号原名**：`__ZNK9cSerCtiIn13BM_ReadRGroupER16ccStreamUnpackerR8ccRGroup`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：58 行

```asm
000000000006cb24	sub	sp, sp, #0x1f0
000000000006cb28	stp	x28, x27, [sp, #0x1a0]
000000000006cb2c	stp	x24, x23, [sp, #0x1b0]
000000000006cb30	stp	x22, x21, [sp, #0x1c0]
000000000006cb34	stp	x20, x19, [sp, #0x1d0]
000000000006cb38	stp	x29, x30, [sp, #0x1e0]
000000000006cb3c	add	x29, sp, #0x1e0
000000000006cb40	mov	x19, x2
000000000006cb44	mov	x20, x1
000000000006cb48	mov	x21, x0
000000000006cb4c	mov	x0, x1
000000000006cb50	mov	w1, #0x3
000000000006cb54	mov	w2, #0x1
000000000006cb58	bl	__ZN16ccStreamUnpacker10_CompactlyEjj
000000000006cb5c	str	w0, [x19]
000000000006cb60	mov	x0, x20
000000000006cb64	mov	w1, #0xf
000000000006cb68	mov	w2, #0x3
000000000006cb6c	bl	__ZN16ccStreamUnpacker10_CompactlyEjj
000000000006cb70	cmp	w0, #0x1
000000000006cb74	b.lt	0x6cbd8
000000000006cb78	mov	x22, x0
000000000006cb7c	mov	x24, x0
000000000006cb80	mov	x0, x20
000000000006cb84	mov	x1, x22
000000000006cb88	mov	w2, #0x3
000000000006cb8c	bl	__ZN16ccStreamUnpacker10_CompactlyEjj
000000000006cb90	mov	x23, x0
000000000006cb94	add	x0, sp, #0x8
000000000006cb98	bl	__ZN11ccSuperatomC1Ev
000000000006cb9c	add	x2, sp, #0x8
000000000006cba0	mov	x0, x21
000000000006cba4	mov	x1, x20
000000000006cba8	mov	w3, #0x0
000000000006cbac	mov	w4, #0x20
000000000006cbb0	bl	__ZNK9cSerCtiIn16BM_ReadSuperatomER16ccStreamUnpackerR11ccSuperatombPP5ccErr
000000000006cbb4	add	x1, sp, #0x8
000000000006cbb8	mov	x0, x19
000000000006cbbc	mov	x2, x23
000000000006cbc0	mov	w3, #0x1
000000000006cbc4	bl	__ZN8ccRGroup8AddValueERK11ccSuperatomj17TransferOwnership
000000000006cbc8	add	x0, sp, #0x8
000000000006cbcc	bl	__ZN11ccSuperatomD2Ev
000000000006cbd0	subs	w24, w24, #0x1
000000000006cbd4	b.ne	0x6cb80
000000000006cbd8	mov	w0, #0x1
000000000006cbdc	ldp	x29, x30, [sp, #0x1e0]
000000000006cbe0	ldp	x20, x19, [sp, #0x1d0]
000000000006cbe4	ldp	x22, x21, [sp, #0x1c0]
000000000006cbe8	ldp	x24, x23, [sp, #0x1b0]
000000000006cbec	ldp	x28, x27, [sp, #0x1a0]
000000000006cbf0	add	sp, sp, #0x1f0
000000000006cbf4	ret
000000000006cbf8	mov	x19, x0
000000000006cbfc	add	x0, sp, #0x8
000000000006cc00	bl	__ZN11ccSuperatomD2Ev
000000000006cc04	mov	x0, x19
000000000006cc08	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cSerCtiIn::BM_ReadBondOrder(ccStreamUnpacker&, ccBondCode&, ccErr**) const`

- **符号原名**：`__ZNK9cSerCtiIn16BM_ReadBondOrderER16ccStreamUnpackerR10ccBondCodePP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：55 行

```asm
000000000006abbc	sub	sp, sp, #0x50
000000000006abc0	stp	x22, x21, [sp, #0x20]
000000000006abc4	stp	x20, x19, [sp, #0x30]
000000000006abc8	stp	x29, x30, [sp, #0x40]
000000000006abcc	add	x29, sp, #0x40
000000000006abd0	mov	x19, x3
000000000006abd4	mov	x20, x2
000000000006abd8	mov	x21, x1
000000000006abdc	mov	x0, x1
000000000006abe0	mov	w1, #0x2
000000000006abe4	bl	__ZN16ccStreamUnpacker6Read_8Ej
000000000006abe8	cmp	w0, #0x3
000000000006abec	b.ne	0x6ac0c
000000000006abf0	mov	x0, x21
000000000006abf4	mov	w1, #0x3
000000000006abf8	bl	__ZN16ccStreamUnpacker6Read_8Ej
000000000006abfc	mov	w8, #0x8
000000000006ac00	cmp	w0, #0x1
000000000006ac04	csel	w8, w8, w0, eq
000000000006ac08	b	0x6ac18
000000000006ac0c	cmp	w0, #0x2
000000000006ac10	b.hs	0x6ac58
000000000006ac14	add	w8, w0, #0x1
000000000006ac18	str	w8, [x20]
000000000006ac1c	cmp	w8, #0x9
000000000006ac20	b.lo	0x6ac60
000000000006ac24	adrp	x1, 2221 ; 0x917000
000000000006ac28	add	x1, x1, #0x34a ; literal pool for: "Illeg bd ord"
000000000006ac2c	add	x0, sp, #0x8
000000000006ac30	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000006ac34	add	x1, sp, #0x8
000000000006ac38	mov	x0, x19
000000000006ac3c	bl	__Z6SetFREPP5ccErrRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
000000000006ac40	mov	x19, x0
000000000006ac44	ldrsb	w8, [sp, #0x1f]
000000000006ac48	tbz	w8, #0x1f, 0x6ac64
000000000006ac4c	ldr	x0, [sp, #0x8]
000000000006ac50	bl	0x889280 ; symbol stub for: __ZdlPv
000000000006ac54	b	0x6ac64
000000000006ac58	mov	w8, #0x6
000000000006ac5c	str	w8, [x20]
000000000006ac60	mov	w19, #0x1
000000000006ac64	mov	x0, x19
000000000006ac68	ldp	x29, x30, [sp, #0x40]
000000000006ac6c	ldp	x20, x19, [sp, #0x30]
000000000006ac70	ldp	x22, x21, [sp, #0x20]
000000000006ac74	add	sp, sp, #0x50
000000000006ac78	ret
000000000006ac7c	mov	x19, x0
000000000006ac80	ldrsb	w8, [sp, #0x1f]
000000000006ac84	tbz	w8, #0x1f, 0x6ac90
000000000006ac88	ldr	x0, [sp, #0x8]
000000000006ac8c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000006ac90	mov	x0, x19
000000000006ac94	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cSerCtiIn::ProcessBinary(ccErr**)`

- **符号原名**：`__ZN9cSerCtiIn13ProcessBinaryEPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：51 行

```asm
000000000005add8	sub	sp, sp, #0x60
000000000005addc	stp	x20, x19, [sp, #0x40]
000000000005ade0	stp	x29, x30, [sp, #0x50]
000000000005ade4	add	x29, sp, #0x50
000000000005ade8	mov	x20, x1
000000000005adec	mov	x19, x0
000000000005adf0	ldr	x1, [x0, #0x190]
000000000005adf4	cbz	x1, 0x5ae78
000000000005adf8	ldp	x8, x9, [x1]
000000000005adfc	cmp	x8, x9
000000000005ae00	b.eq	0x5ae78
000000000005ae04	mov	x0, sp
000000000005ae08	mov	w2, #0x0
000000000005ae0c	bl	__ZN16ccStreamUnpackerC1ERKNSt3__16vectorIhNS0_9allocatorIhEEEEb
000000000005ae10	ldrh	w8, [x19, #0xc]
000000000005ae14	cbnz	w8, 0x5ae48
000000000005ae18	mov	x0, sp
000000000005ae1c	mov	w1, #0x6
000000000005ae20	bl	__ZN16ccStreamUnpacker6Read_8Ej
000000000005ae24	strh	w0, [x19, #0xc]
000000000005ae28	mov	x0, sp
000000000005ae2c	mov	w1, #0x0
000000000005ae30	bl	__ZN16ccStreamUnpacker15SetReadPositionEi
000000000005ae34	ldrh	w0, [x19, #0xc]
000000000005ae38	mov	w1, #0x62
000000000005ae3c	mov	x2, x20
000000000005ae40	bl	__ZL17CheckVersionErrortcPP5ccErr
000000000005ae44	tbz	w0, #0x0, 0x5ae6c
000000000005ae48	ldrb	w2, [x19, #0xa]
000000000005ae4c	mov	x1, sp
000000000005ae50	mov	x0, x19
000000000005ae54	mov	x3, x2
000000000005ae58	mov	x4, #0x0
000000000005ae5c	bl	__ZN11cSerCtiBase19SO_ReadCommonHeaderER16ccStreamUnpackerbbPP5ccErr
000000000005ae60	tbz	w0, #0x0, 0x5ae6c
000000000005ae64	ldr	w8, [sp, #0x18]
000000000005ae68	str	w8, [x19, #0x88]
000000000005ae6c	mov	x0, sp
000000000005ae70	bl	__ZN16ccStreamUnpackerD1Ev
000000000005ae74	b	0x5ae7c
000000000005ae78	str	wzr, [x19, #0x19c]
000000000005ae7c	ldp	x29, x30, [sp, #0x50]
000000000005ae80	ldp	x20, x19, [sp, #0x40]
000000000005ae84	add	sp, sp, #0x60
000000000005ae88	ret
000000000005ae8c	b	0x5ae90
000000000005ae90	mov	x19, x0
000000000005ae94	mov	x0, sp
000000000005ae98	bl	__ZN16ccStreamUnpackerD1Ev
000000000005ae9c	mov	x0, x19
000000000005aea0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cSerCtiIn::RenderAbas(ccAbasTargetInfo&, ccErr**) const`

- **符号原名**：`__ZNK9cSerCtiIn10RenderAbasER16ccAbasTargetInfoPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：49 行

```asm
0000000000059284	sub	sp, sp, #0x40
0000000000059288	stp	x20, x19, [sp, #0x20]
000000000005928c	stp	x29, x30, [sp, #0x30]
0000000000059290	add	x29, sp, #0x30
0000000000059294	mov	x19, x2
0000000000059298	bl	__ZNK9cSerCtiIn27BM_Binary_to_Structure_abtiER16ccAbasTargetInfoPP5ccErr
000000000005929c	ldp	x29, x30, [sp, #0x30]
00000000000592a0	ldp	x20, x19, [sp, #0x20]
00000000000592a4	add	sp, sp, #0x40
00000000000592a8	ret
00000000000592ac	mov	x20, x1
00000000000592b0	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
00000000000592b4	cmp	w20, #0x2
00000000000592b8	b.ne	0x592d4
00000000000592bc	mov	x1, x0
00000000000592c0	mov	x0, x19
00000000000592c4	bl	__Z6SetFREPP5ccErrR6ccErr2
00000000000592c8	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
00000000000592cc	mov	w0, #0x1
00000000000592d0	b	0x5929c
00000000000592d4	adrp	x1, 2238 ; 0x917000
00000000000592d8	add	x1, x1, #0x426 ; literal pool for: "Stored structure is corrupt (data format)"
00000000000592dc	add	x0, sp, #0x8
00000000000592e0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000592e4	add	x1, sp, #0x8
00000000000592e8	mov	x0, x19
00000000000592ec	bl	__Z6SetFREPP5ccErrRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
00000000000592f0	mov	x19, x0
00000000000592f4	ldrsb	w8, [sp, #0x1f]
00000000000592f8	tbz	w8, #0x1f, 0x59304
00000000000592fc	ldr	x0, [sp, #0x8]
0000000000059300	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000059304	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
0000000000059308	mov	x0, x19
000000000005930c	b	0x5929c
0000000000059310	mov	x19, x0
0000000000059314	ldrsb	w8, [sp, #0x1f]
0000000000059318	tbz	w8, #0x1f, 0x5932c
000000000005931c	ldr	x0, [sp, #0x8]
0000000000059320	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000059324	b	0x5932c
0000000000059328	mov	x19, x0
000000000005932c	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
0000000000059330	b	0x5933c
0000000000059334	mov	x19, x0
0000000000059338	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
000000000005933c	mov	x0, x19
0000000000059340	bl	0x888b00 ; symbol stub for: __Unwind_Resume
0000000000059344	bl	___clang_call_terminate
```

### `cSerCtiIn::Load_Interm_Comp_From_Binary(ccStreamUnpacker&, cSerCtiBase::Region const&, ccVecWithBitCount&)`

- **符号原名**：`__ZN9cSerCtiIn28Load_Interm_Comp_From_BinaryER16ccStreamUnpackerRKN11cSerCtiBase6RegionER17ccVecWithBitCount`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：47 行

```asm
0000000000060b34	stp	x22, x21, [sp, #-0x30]!
0000000000060b38	stp	x20, x19, [sp, #0x10]
0000000000060b3c	stp	x29, x30, [sp, #0x20]
0000000000060b40	add	x29, sp, #0x20
0000000000060b44	mov	x19, x2
0000000000060b48	mov	x20, x1
0000000000060b4c	mov	x21, x0
0000000000060b50	ldr	w8, [x1, #0x4]
0000000000060b54	add	w9, w8, #0x7
0000000000060b58	add	w8, w8, #0xe
0000000000060b5c	cmp	w9, #0x0
0000000000060b60	csel	w8, w8, w9, lt
0000000000060b64	asr	w11, w8, #3
0000000000060b68	sbfx	x8, x8, #3, #29
0000000000060b6c	ldp	x9, x10, [x2]
0000000000060b70	sub	x10, x10, x9
0000000000060b74	cmp	x10, w11, sxtw
0000000000060b78	b.hs	0x60b8c
0000000000060b7c	sub	x1, x8, x10
0000000000060b80	mov	x0, x19
0000000000060b84	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEE8__appendEm
0000000000060b88	b	0x60b9c
0000000000060b8c	cmp	x10, x8
0000000000060b90	b.ls	0x60b9c
0000000000060b94	add	x8, x9, x8
0000000000060b98	str	x8, [x19, #0x8]
0000000000060b9c	ldr	w1, [x20]
0000000000060ba0	mov	x0, x21
0000000000060ba4	bl	__ZN16ccStreamUnpacker15SetReadPositionEi
0000000000060ba8	ldr	w1, [x20, #0x4]
0000000000060bac	ldp	x8, x9, [x19]
0000000000060bb0	cmp	x8, x9
0000000000060bb4	csel	x2, xzr, x8, eq
0000000000060bb8	mov	x0, x21
0000000000060bbc	bl	__ZN16ccStreamUnpacker8Read_VarEjPv
0000000000060bc0	ldr	w8, [x20, #0x4]
0000000000060bc4	sub	w8, w8, #0x1
0000000000060bc8	negs	w9, w8
0000000000060bcc	and	w9, w9, #0x7
0000000000060bd0	and	w8, w8, #0x7
0000000000060bd4	csneg	w8, w8, w9, mi
0000000000060bd8	add	w8, w8, #0x1
0000000000060bdc	str	w8, [x19, #0x18]
0000000000060be0	ldp	x29, x30, [sp, #0x20]
0000000000060be4	ldp	x20, x19, [sp, #0x10]
0000000000060be8	ldp	x22, x21, [sp], #0x30
0000000000060bec	ret
```

### `cSerCtiIn::BM_LoadAtomType(ccStreamUnpacker&, int&, int&) const`

- **符号原名**：`__ZNK9cSerCtiIn15BM_LoadAtomTypeER16ccStreamUnpackerRiS2_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
000000000006a63c	stp	x22, x21, [sp, #-0x30]!
000000000006a640	stp	x20, x19, [sp, #0x10]
000000000006a644	stp	x29, x30, [sp, #0x20]
000000000006a648	add	x29, sp, #0x20
000000000006a64c	mov	x19, x3
000000000006a650	mov	x21, x2
000000000006a654	mov	x20, x1
000000000006a658	mov	x22, x0
000000000006a65c	mov	x0, x1
000000000006a660	mov	w1, #0x2
000000000006a664	bl	__ZN16ccStreamUnpacker6Read_8Ej
000000000006a668	cmp	w0, #0x3
000000000006a66c	b.hi	0x6a6a4
000000000006a670	mov	w8, w0
000000000006a674	adrp	x9, 2286 ; 0x958000
000000000006a678	add	x9, x9, #0xb97
000000000006a67c	adr	x10, #16
000000000006a680	ldrb	w11, [x9, x8]
000000000006a684	add	x10, x10, x11, lsl #2
000000000006a688	br	x10
000000000006a68c	mov	w8, #0x6
000000000006a690	b	0x6a6a0
000000000006a694	mov	w8, #0x7
000000000006a698	b	0x6a6a0
000000000006a69c	mov	w8, #0x8
000000000006a6a0	str	w8, [x21]
000000000006a6a4	ldp	x29, x30, [sp, #0x20]
000000000006a6a8	ldp	x20, x19, [sp, #0x10]
000000000006a6ac	ldp	x22, x21, [sp], #0x30
000000000006a6b0	ret
000000000006a6b4	mov	x0, x20
000000000006a6b8	mov	w1, #0x8
000000000006a6bc	bl	__ZN16ccStreamUnpacker6Read_8Ej
000000000006a6c0	str	w0, [x21]
000000000006a6c4	cmp	w0, #0xe5
000000000006a6c8	b.ne	0x6a6a4
000000000006a6cc	ldrb	w8, [x22, #0x9]
000000000006a6d0	cbz	w8, 0x6a6a4
000000000006a6d4	mov	x0, x20
000000000006a6d8	mov	w1, #0x3
000000000006a6dc	mov	w2, #0x2
000000000006a6e0	bl	__ZN16ccStreamUnpacker10_CompactlyEjj
000000000006a6e4	str	w0, [x19]
000000000006a6e8	b	0x6a6a4
```

### `cSerCtiIn::BM_CanonicalIndex_W_or_F_to_AtomNum(ccSet const&, bool) const`

- **符号原名**：`__ZNK9cSerCtiIn35BM_CanonicalIndex_W_or_F_to_AtomNumERK5ccSetb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
0000000000068048	stp	x24, x23, [sp, #-0x40]!
000000000006804c	stp	x22, x21, [sp, #0x10]
0000000000068050	stp	x20, x19, [sp, #0x20]
0000000000068054	stp	x29, x30, [sp, #0x30]
0000000000068058	add	x29, sp, #0x30
000000000006805c	mov	x20, x2
0000000000068060	mov	x21, x1
0000000000068064	mov	x22, x0
0000000000068068	mov	x19, x8
000000000006806c	ldr	w1, [x0, #0x188]
0000000000068070	mov	x0, x8
0000000000068074	bl	__ZN5ccSetC1Ei
0000000000068078	mov	x0, x21
000000000006807c	mov	w1, #-0x1
0000000000068080	bl	__ZNK5ccSet7NextMemEi
0000000000068084	mov	x23, x0
0000000000068088	cmn	w23, #0x1
000000000006808c	b.eq	0x680c4
0000000000068090	mov	x0, x22
0000000000068094	mov	x1, x23
0000000000068098	mov	x2, x20
000000000006809c	bl	__ZNK9cSerCtiIn35BM_CanonicalIndex_W_or_F_to_AtomNumEib
00000000000680a0	mov	x1, x0
00000000000680a4	mov	x0, x19
00000000000680a8	mov	w2, #0x1
00000000000680ac	bl	__ZN5ccSet6SetMemEib
00000000000680b0	mov	x0, x21
00000000000680b4	mov	x1, x23
00000000000680b8	bl	__ZNK5ccSet7NextMemEi
00000000000680bc	mov	x23, x0
00000000000680c0	b	0x68088
00000000000680c4	ldp	x29, x30, [sp, #0x30]
00000000000680c8	ldp	x20, x19, [sp, #0x20]
00000000000680cc	ldp	x22, x21, [sp, #0x10]
00000000000680d0	ldp	x24, x23, [sp], #0x40
00000000000680d4	ret
00000000000680d8	b	0x680dc
00000000000680dc	mov	x20, x0
00000000000680e0	mov	x0, x19
00000000000680e4	bl	__ZN5ccSetD1Ev
00000000000680e8	mov	x0, x20
00000000000680ec	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cSerCtiIn::BM_CanonicalIndex_W_or_F_to_BondNum(ccSet const&, bool) const`

- **符号原名**：`__ZNK9cSerCtiIn35BM_CanonicalIndex_W_or_F_to_BondNumERK5ccSetb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
0000000000068164	stp	x24, x23, [sp, #-0x40]!
0000000000068168	stp	x22, x21, [sp, #0x10]
000000000006816c	stp	x20, x19, [sp, #0x20]
0000000000068170	stp	x29, x30, [sp, #0x30]
0000000000068174	add	x29, sp, #0x30
0000000000068178	mov	x20, x2
000000000006817c	mov	x21, x1
0000000000068180	mov	x22, x0
0000000000068184	mov	x19, x8
0000000000068188	ldr	w1, [x0, #0x18c]
000000000006818c	mov	x0, x8
0000000000068190	bl	__ZN5ccSetC1Ei
0000000000068194	mov	x0, x21
0000000000068198	mov	w1, #-0x1
000000000006819c	bl	__ZNK5ccSet7NextMemEi
00000000000681a0	mov	x23, x0
00000000000681a4	cmn	w23, #0x1
00000000000681a8	b.eq	0x681e0
00000000000681ac	mov	x0, x22
00000000000681b0	mov	x1, x23
00000000000681b4	mov	x2, x20
00000000000681b8	bl	__ZNK9cSerCtiIn35BM_CanonicalIndex_W_or_F_to_BondNumEib
00000000000681bc	mov	x1, x0
00000000000681c0	mov	x0, x19
00000000000681c4	mov	w2, #0x1
00000000000681c8	bl	__ZN5ccSet6SetMemEib
00000000000681cc	mov	x0, x21
00000000000681d0	mov	x1, x23
00000000000681d4	bl	__ZNK5ccSet7NextMemEi
00000000000681d8	mov	x23, x0
00000000000681dc	b	0x681a4
00000000000681e0	ldp	x29, x30, [sp, #0x30]
00000000000681e4	ldp	x20, x19, [sp, #0x20]
00000000000681e8	ldp	x22, x21, [sp, #0x10]
00000000000681ec	ldp	x24, x23, [sp], #0x40
00000000000681f0	ret
00000000000681f4	b	0x681f8
00000000000681f8	mov	x20, x0
00000000000681fc	mov	x0, x19
0000000000068200	bl	__ZN5ccSetD1Ev
0000000000068204	mov	x0, x20
0000000000068208	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cSerCtiIn::BM_CanonicalIndex_W_or_F_to_AtomNum(int, bool) const`

- **符号原名**：`__ZNK9cSerCtiIn35BM_CanonicalIndex_W_or_F_to_AtomNumEib`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
0000000000067f4c	stp	x20, x19, [sp, #-0x20]!
0000000000067f50	stp	x29, x30, [sp, #0x10]
0000000000067f54	add	x29, sp, #0x10
0000000000067f58	mov	x19, x0
0000000000067f5c	cbz	w2, 0x67f70
0000000000067f60	mov	x0, x19
0000000000067f64	ldp	x29, x30, [sp, #0x10]
0000000000067f68	ldp	x20, x19, [sp], #0x20
0000000000067f6c	b	__ZNK9cSerCtiIn30BM_CanonicalIndex_F_to_AtomNumEi
0000000000067f70	ldp	x8, x9, [x19, #0x1d8]
0000000000067f74	cmp	x8, x9
0000000000067f78	b.eq	0x67f9c
0000000000067f7c	sxtw	x20, w1
0000000000067f80	tbnz	w1, #0x1f, 0x67fa0
0000000000067f84	sub	x9, x9, x8
0000000000067f88	asr	x9, x9, #2
0000000000067f8c	sub	x9, x9, #0x1
0000000000067f90	cmp	x9, x20
0000000000067f94	b.hs	0x67fb0
0000000000067f98	b	0x67fa0
0000000000067f9c	sxtw	x20, w1
0000000000067fa0	adrp	x0, 2224 ; 0x917000
0000000000067fa4	add	x0, x0, #0x28b ; literal pool for: "Stream format error [cwta]"
0000000000067fa8	bl	__ZN5ccErr5ThrowEPKcz
0000000000067fac	ldr	x8, [x19, #0x1d8]
0000000000067fb0	ldr	w0, [x8, x20, lsl #2]
0000000000067fb4	ldp	x29, x30, [sp, #0x10]
0000000000067fb8	ldp	x20, x19, [sp], #0x20
0000000000067fbc	ret
```

### `cSerCtiIn::BM_CanonicalIndex_W_or_F_to_BondNum(int, bool) const`

- **符号原名**：`__ZNK9cSerCtiIn35BM_CanonicalIndex_W_or_F_to_BondNumEib`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
00000000000680f0	stp	x20, x19, [sp, #-0x20]!
00000000000680f4	stp	x29, x30, [sp, #0x10]
00000000000680f8	add	x29, sp, #0x10
00000000000680fc	mov	x19, x0
0000000000068100	cbz	w2, 0x68114
0000000000068104	mov	x0, x19
0000000000068108	ldp	x29, x30, [sp, #0x10]
000000000006810c	ldp	x20, x19, [sp], #0x20
0000000000068110	b	__ZNK9cSerCtiIn30BM_CanonicalIndex_F_to_BondNumEi
0000000000068114	ldp	x8, x9, [x19, #0x1f0]
0000000000068118	cmp	x8, x9
000000000006811c	b.eq	0x68140
0000000000068120	sxtw	x20, w1
0000000000068124	tbnz	w1, #0x1f, 0x68144
0000000000068128	sub	x9, x9, x8
000000000006812c	asr	x9, x9, #2
0000000000068130	sub	x9, x9, #0x1
0000000000068134	cmp	x9, x20
0000000000068138	b.hs	0x68154
000000000006813c	b	0x68144
0000000000068140	sxtw	x20, w1
0000000000068144	adrp	x0, 2223 ; 0x917000
0000000000068148	add	x0, x0, #0x2a6 ; literal pool for: "Stream format error [cwtb]"
000000000006814c	bl	__ZN5ccErr5ThrowEPKcz
0000000000068150	ldr	x8, [x19, #0x1f0]
0000000000068154	ldr	w0, [x8, x20, lsl #2]
0000000000068158	ldp	x29, x30, [sp, #0x10]
000000000006815c	ldp	x20, x19, [sp], #0x20
0000000000068160	ret
```

### `cSerCtiIn::BM_CanonicalIndex_F_to_AtomNum(int) const`

- **符号原名**：`__ZNK9cSerCtiIn30BM_CanonicalIndex_F_to_AtomNumEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
0000000000064e74	stp	x20, x19, [sp, #-0x20]!
0000000000064e78	stp	x29, x30, [sp, #0x10]
0000000000064e7c	add	x29, sp, #0x10
0000000000064e80	mov	x19, x0
0000000000064e84	ldr	x8, [x0, #0x240]
0000000000064e88	ldr	x9, [x0, #0x248]
0000000000064e8c	cmp	x8, x9
0000000000064e90	b.eq	0x64eb4
0000000000064e94	sxtw	x20, w1
0000000000064e98	tbnz	w1, #0x1f, 0x64eb8
0000000000064e9c	sub	x9, x9, x8
0000000000064ea0	asr	x9, x9, #2
0000000000064ea4	sub	x9, x9, #0x1
0000000000064ea8	cmp	x9, x20
0000000000064eac	b.hs	0x64ec8
0000000000064eb0	b	0x64eb8
0000000000064eb4	sxtw	x20, w1
0000000000064eb8	adrp	x0, 2227 ; 0x917000
0000000000064ebc	add	x0, x0, #0x2f9 ; literal pool for: "Stream format error [cita]"
0000000000064ec0	bl	__ZN5ccErr5ThrowEPKcz
0000000000064ec4	ldr	x8, [x19, #0x240]
0000000000064ec8	ldr	w0, [x8, x20, lsl #2]
0000000000064ecc	ldp	x29, x30, [sp, #0x10]
0000000000064ed0	ldp	x20, x19, [sp], #0x20
0000000000064ed4	ret
```

### `cSerCtiIn::BM_CanonicalIndex_F_to_BondNum(int) const`

- **符号原名**：`__ZNK9cSerCtiIn30BM_CanonicalIndex_F_to_BondNumEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
0000000000064ed8	stp	x20, x19, [sp, #-0x20]!
0000000000064edc	stp	x29, x30, [sp, #0x10]
0000000000064ee0	add	x29, sp, #0x10
0000000000064ee4	mov	x19, x0
0000000000064ee8	ldr	x8, [x0, #0x258]
0000000000064eec	ldr	x9, [x0, #0x260]
0000000000064ef0	cmp	x8, x9
0000000000064ef4	b.eq	0x64f18
0000000000064ef8	sxtw	x20, w1
0000000000064efc	tbnz	w1, #0x1f, 0x64f1c
0000000000064f00	sub	x9, x9, x8
0000000000064f04	asr	x9, x9, #2
0000000000064f08	sub	x9, x9, #0x1
0000000000064f0c	cmp	x9, x20
0000000000064f10	b.hs	0x64f2c
0000000000064f14	b	0x64f1c
0000000000064f18	sxtw	x20, w1
0000000000064f1c	adrp	x0, 2227 ; 0x917000
0000000000064f20	add	x0, x0, #0x314 ; literal pool for: "Stream format error [citb]"
0000000000064f24	bl	__ZN5ccErr5ThrowEPKcz
0000000000064f28	ldr	x8, [x19, #0x258]
0000000000064f2c	ldr	w0, [x8, x20, lsl #2]
0000000000064f30	ldp	x29, x30, [sp, #0x10]
0000000000064f34	ldp	x20, x19, [sp], #0x20
0000000000064f38	ret
```

### `cSerCtiIn::BM_CanonicalIndex_W_Atom_to_Mol(int) const`

- **符号原名**：`__ZNK9cSerCtiIn31BM_CanonicalIndex_W_Atom_to_MolEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
000000000006820c	stp	x20, x19, [sp, #-0x20]!
0000000000068210	stp	x29, x30, [sp, #0x10]
0000000000068214	add	x29, sp, #0x10
0000000000068218	mov	x19, x0
000000000006821c	ldr	x8, [x0, #0x208]
0000000000068220	ldr	x9, [x0, #0x210]
0000000000068224	cmp	x8, x9
0000000000068228	b.eq	0x6824c
000000000006822c	sxtw	x20, w1
0000000000068230	tbnz	w1, #0x1f, 0x68250
0000000000068234	sub	x9, x9, x8
0000000000068238	asr	x9, x9, #3
000000000006823c	sub	x9, x9, #0x1
0000000000068240	cmp	x9, x20
0000000000068244	b.hs	0x68260
0000000000068248	b	0x68250
000000000006824c	sxtw	x20, w1
0000000000068250	adrp	x0, 2223 ; 0x917000
0000000000068254	add	x0, x0, #0x2c1 ; literal pool for: "Stream format error [cwatm]"
0000000000068258	bl	__ZN5ccErr5ThrowEPKcz
000000000006825c	ldr	x8, [x19, #0x208]
0000000000068260	ldr	x0, [x8, x20, lsl #3]
0000000000068264	ldp	x29, x30, [sp, #0x10]
0000000000068268	ldp	x20, x19, [sp], #0x20
000000000006826c	ret
```

