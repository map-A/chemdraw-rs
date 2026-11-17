# 类反汇编规范：`CcToCdx`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：20

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CcToCdx::CcToCdx(ccMoleculeOrReaction const&, char const*, std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>>*, std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>>*, unsigned int, ccRect2D const*, ccDrawingSettings const*)` | 213 | Complex |
| `CcToCdx::CcToCdx(ccMoleculeOrReaction const&, char const*, std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>>*, std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>>*, unsigned int, ccRect2D const*, ccDrawingSettings const*)` | 1 | Trivial/Inline |
| `CcToCdx::~CcToCdx()` | 36 | Complex |
| `CcToCdx::~CcToCdx()` | 1 | Trivial/Inline |
| `CcToCdx::CtoX_SetPosition(CDXGraphicObject*, ccPoint3D, bool)` | 35 | Complex |
| `CcToCdx::CtoX_CreateChiralGraphic(CDXObject*, CDXPoint3D const&, CDXSymbolType)` | 37 | Complex |
| `CcToCdx::CtoX_WriteFragment(CDXObject*, ccMolecule const&, ccSet const&, ccSet const&, std::__1::vector<int, std::__1::allocator<int>>&, std::__1::vector<int, std::__1::allocator<int>>&, std::__1::vector<int, std::__1::allocator<int>> const*)` | 159 | Complex |
| `CcToCdx::CtoX_WriteFragment_Atoms(std::__1::map<int, CDXNode*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, CDXNode*>>>&, CDXObject*, ccMolecule const&, ccSet const&, std::__1::vector<int, std::__1::allocator<int>>&, std::__1::vector<int, std::__1::allocator<int>> const*)` | 1581 | Complex |
| `CcToCdx::CtoX_WriteFragment_Bonds(std::__1::map<int, CDXNode*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, CDXNode*>>>&, std::__1::map<int, CDXBond*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, CDXBond*>>>&, CDXObject*, ccMolecule const&, ccSet const&, std::__1::vector<int, std::__1::allocator<int>>&)` | 206 | Complex |
| `CcToCdx::CtoX_BrandStereochemistry(ccMolecule const&, ccSet const&, ccSet const&, std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::map<int, CDXNode*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, CDXNode*>>>&, std::__1::map<int, CDXBond*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, CDXBond*>>>&)` | 421 | Complex |
| `CcToCdx::CtoX_RemoveAtomLevelStereo(CDXObject*)` | 42 | Complex |
| `CcToCdx::CtoX_MakeAlternativeGroup(ccMolecule const&, int, CDXNode*, CDXString const&)` | 239 | Complex |
| `CcToCdx::CtoX_WriteSuperatom(CDXGraphicObject*, ccSuperatom const&)` | 275 | Complex |
| `CcToCdx::CtoX_WriteGeometry(CDXObject*, ccMolecule const&, std::__1::vector<int, std::__1::allocator<int>>&)` | 417 | Complex |
| `CcToCdx::CtoX_WriteConstraints(CDXObject*, ccMolecule const&)` | 446 | Complex |
| `CcToCdx::CtoX_WriteMoleculeProperties(CDXObject*, CDXObject*, ccMolecule const&, std::__1::vector<ccMoleculeProperty*, std::__1::allocator<ccMoleculeProperty*>> const&, ccRect2D*)` | 455 | Complex |
| `CcToCdx::CtoX_WriteStrOrRxn(CDXObject*, ccMoleculeOrReaction const&, std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>>&, std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>>&, std::__1::vector<int, std::__1::allocator<int>> const*)` | 1060 | Complex |
| `CcToCdx::CtoX_WriteNonRxn(CDXObject*, ccMolecule const&, ccSet const*, std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>>&, std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>>&, bool, std::__1::vector<int, std::__1::allocator<int>> const*)` | 349 | Complex |
| `CcToCdx::CtoX_RemoveFragmentIfEmpty(CDXObject*)` | 34 | Complex |
| `CcToCdx::Execute()` | 351 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CcToCdx::CtoX_WriteFragment_Atoms(std::__1::map<int, CDXNode*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, CDXNode*>>>&, CDXObject*, ccMolecule const&, ccSet const&, std::__1::vector<int, std::__1::allocator<int>>&, std::__1::vector<int, std::__1::allocator<int>> const*)`

- **符号原名**：`__ZN7CcToCdx24CtoX_WriteFragment_AtomsERNSt3__13mapIiP7CDXNodeNS0_4lessIiEENS0_9allocatorINS0_4pairIKiS3_EEEEEEP9CDXObjectRK10ccMoleculeRK5ccSetRNS0_6vectorIiNS6_IiEEEEPKSN_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1581 行

```asm
000000000071b9b4	stp	d9, d8, [sp, #-0x70]!
000000000071b9b8	stp	x28, x27, [sp, #0x10]
000000000071b9bc	stp	x26, x25, [sp, #0x20]
000000000071b9c0	stp	x24, x23, [sp, #0x30]
000000000071b9c4	stp	x22, x21, [sp, #0x40]
000000000071b9c8	stp	x20, x19, [sp, #0x50]
000000000071b9cc	stp	x29, x30, [sp, #0x60]
000000000071b9d0	add	x29, sp, #0x60
000000000071b9d4	sub	sp, sp, #0x310
000000000071b9d8	stp	x6, x4, [sp, #0x60]
000000000071b9dc	mov	x19, x5
000000000071b9e0	mov	x20, x3
000000000071b9e4	stp	x1, x2, [sp, #0x40]
000000000071b9e8	mov	x21, x0
000000000071b9ec	mov	x0, x3
000000000071b9f0	bl	__ZNK10ccMolecule14GetValenceInfoEv
000000000071b9f4	mov	x0, x20
000000000071b9f8	bl	__ZNK10ccMolecule5GetPDEv
000000000071b9fc	add	x1, x0, #0x5a8
000000000071ba00	sub	x0, x29, #0xc8
000000000071ba04	bl	__ZN5ccSetC1ERKS_
000000000071ba08	sub	x8, x29, #0xe0
000000000071ba0c	stp	xzr, xzr, [x29, #-0xd8]
000000000071ba10	add	x8, x8, #0x8
000000000071ba14	str	x8, [sp, #0x58]
000000000071ba18	stp	xzr, x8, [x29, #-0xe8]
000000000071ba1c	sub	x8, x29, #0xf8
000000000071ba20	add	x23, x8, #0x8
000000000071ba24	stp	x23, xzr, [x29, #-0xf8]
000000000071ba28	add	x8, sp, #0x260
000000000071ba2c	add	x22, x8, #0x8
000000000071ba30	str	xzr, [sp, #0x270]
000000000071ba34	str	xzr, [sp, #0x268]
000000000071ba38	str	x22, [sp, #0x260]
000000000071ba3c	add	x0, sp, #0x200
000000000071ba40	mov	w1, #0x0
000000000071ba44	bl	__ZN5ccSetC1Ei
000000000071ba48	add	x0, sp, #0x1a8
000000000071ba4c	mov	w1, #0x0
000000000071ba50	bl	__ZN5ccSetC1Ei
000000000071ba54	stp	x23, x22, [sp, #0x10]
000000000071ba58	str	x19, [sp, #0x50]
000000000071ba5c	mov	x0, x20
000000000071ba60	bl	__ZNK20ccMoleculeOrReaction15HasZCoordinatesEv
000000000071ba64	str	w0, [sp, #0x34]
000000000071ba68	ldr	x0, [sp, #0x68]
000000000071ba6c	mov	w1, #-0x1
000000000071ba70	bl	__ZNK5ccSet7NextMemEi
000000000071ba74	mov	x1, x0
000000000071ba78	str	wzr, [sp, #0x74]
000000000071ba7c	add	x8, x21, #0x58
000000000071ba80	str	x8, [sp, #0x38]
000000000071ba84	add	x9, x21, #0x1b0
000000000071ba88	add	x8, x21, #0x198
000000000071ba8c	stp	x8, x9, [sp, #0x20]
000000000071ba90	add	x8, sp, #0xd0
000000000071ba94	add	x8, x8, #0x18
000000000071ba98	str	x8, [sp, #0x8]
000000000071ba9c	adrp	x27, 649 ; 0x9a4000
000000000071baa0	ldr	x27, [x27, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000071baa4	movi	d8, #0x000000ffff0000
000000000071baa8	adrp	x8, 593 ; 0x96c000
000000000071baac	ldr	d9, [x8, #0x230]
000000000071bab0	str	w1, [sp, #0x25c]
000000000071bab4	cmn	w1, #0x1
000000000071bab8	b.eq	0x71ccc4
000000000071babc	ldr	x8, [x20]
000000000071bac0	ldr	x8, [x8, #0x198]
000000000071bac4	mov	x0, x20
000000000071bac8	blr	x8
000000000071bacc	mov	x25, x0
000000000071bad0	ldr	w28, [x0, #0x14]
000000000071bad4	ldr	w8, [sp, #0x74]
000000000071bad8	add	w8, w8, #0x1
000000000071badc	str	w8, [sp, #0x74]
000000000071bae0	cmp	w28, #0xf0
000000000071bae4	b.eq	0x71c4a4
000000000071bae8	sub	w8, w28, #0x1
000000000071baec	cmp	w8, #0x76
000000000071baf0	b.hs	0x71bafc
000000000071baf4	mov	w19, #0x1
000000000071baf8	b	0x71bb58
000000000071bafc	bl	__Z11csGetPTablev
000000000071bb00	cmp	w28, #0x1
000000000071bb04	b.lt	0x71bb40
000000000071bb08	ldp	x8, x9, [x0, #0x8]
000000000071bb0c	sub	x9, x9, x8
000000000071bb10	lsr	x9, x9, #3
000000000071bb14	mov	w10, #0xaf8b
000000000071bb18	movk	w10, #0x8af8, lsl #16
000000000071bb1c	mul	w9, w9, w10
000000000071bb20	cmp	w28, w9
000000000071bb24	b.ge	0x71bb40
000000000071bb28	mov	w10, #0x118
000000000071bb2c	madd	x9, x28, x10, x8
000000000071bb30	ldrsb	w9, [x9, #0x4f]
000000000071bb34	tbnz	w9, #0x1f, 0x71bb48
000000000071bb38	and	x8, x9, #0xff
000000000071bb3c	b	0x71bb50
000000000071bb40	mov	w19, #0x0
000000000071bb44	b	0x71bb58
000000000071bb48	madd	x8, x28, x10, x8
000000000071bb4c	ldr	x8, [x8, #0x40]
000000000071bb50	cmp	x8, #0x0
000000000071bb54	cset	w19, ne
000000000071bb58	mov	w0, #0x268
000000000071bb5c	bl	0x889298 ; symbol stub for: __Znwm
000000000071bb60	mov	x26, x0
000000000071bb64	ldr	w8, [x21, #0x30]
000000000071bb68	add	w1, w8, #0x1
000000000071bb6c	str	w1, [x21, #0x30]
000000000071bb70	bl	__ZN7CDXNodeC1Ei
000000000071bb74	ldr	x0, [sp, #0x48]
000000000071bb78	mov	x1, x26
000000000071bb7c	bl	__ZN9CDXObject8AddChildEPS_
000000000071bb80	add	x8, sp, #0x25c
000000000071bb84	str	x8, [sp, #0x130]
000000000071bb88	add	x1, sp, #0x25c
000000000071bb8c	add	x3, sp, #0x130
000000000071bb90	add	x4, sp, #0xd0
000000000071bb94	ldr	x0, [sp, #0x40]
000000000071bb98	mov	x2, x27
000000000071bb9c	bl	__ZNSt3__16__treeINS_12__value_typeIiP7CDXNodeEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000071bba0	str	x26, [x0, #0x28]
000000000071bba4	ldr	w22, [x21, #0x30]
000000000071bba8	str	x20, [sp, #0xd0]
000000000071bbac	add	x8, sp, #0xd0
000000000071bbb0	str	x8, [sp, #0x130]
000000000071bbb4	add	x1, sp, #0xd0
000000000071bbb8	add	x3, sp, #0x130
000000000071bbbc	add	x4, sp, #0x78
000000000071bbc0	ldr	x0, [sp, #0x38]
000000000071bbc4	mov	x23, x27
000000000071bbc8	mov	x2, x27
000000000071bbcc	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_3mapIiiNS_4lessIiEENS_9allocatorINS_4pairIKiiEEEEEEEENS_19__map_value_compareIS4_SE_NS6_IS4_EELb1EEENS8_ISE_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJOS4_EEENSO_IJEEEEEENS9_INS_15__tree_iteratorISE_PNS_11__tree_nodeISE_PvEElEEbEERKT_DpOT0_
000000000071bbd0	add	x0, x0, #0x28
000000000071bbd4	add	x8, sp, #0x25c
000000000071bbd8	str	x8, [sp, #0x130]
000000000071bbdc	add	x1, sp, #0x25c
000000000071bbe0	add	x3, sp, #0x130
000000000071bbe4	add	x4, sp, #0x78
000000000071bbe8	mov	x2, x23
000000000071bbec	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000071bbf0	str	w22, [x0, #0x20]
000000000071bbf4	ldr	w8, [x26, #0x8]
000000000071bbf8	ldrsw	x9, [sp, #0x25c]
000000000071bbfc	ldr	x10, [sp, #0x50]
000000000071bc00	ldr	x10, [x10]
000000000071bc04	str	w8, [x10, x9, lsl #2]
000000000071bc08	ldur	q0, [x25, #0x18]
000000000071bc0c	add	x8, sp, #0x130
000000000071bc10	str	q0, [x8, #0x60]
000000000071bc14	ldr	d0, [x25, #0x28]
000000000071bc18	str	d0, [sp, #0x1a0]
000000000071bc1c	add	x2, sp, #0x190
000000000071bc20	mov	x0, x21
000000000071bc24	mov	x1, x26
000000000071bc28	ldr	w3, [sp, #0x34]
000000000071bc2c	bl	__ZN7CcToCdx16CtoX_SetPositionEP16CDXGraphicObject9ccPoint3Db
000000000071bc30	ldr	x8, [sp, #0x60]
000000000071bc34	cbz	x8, 0x71bc7c
000000000071bc38	ldr	x8, [sp, #0x60]
000000000071bc3c	ldp	x9, x8, [x8]
000000000071bc40	cmp	x9, x8
000000000071bc44	b.eq	0x71bc68
000000000071bc48	ldr	w10, [sp, #0x25c]
000000000071bc4c	ldr	w11, [x9]
000000000071bc50	cmp	w11, w10
000000000071bc54	b.eq	0x71bc68
000000000071bc58	add	x9, x9, #0x4
000000000071bc5c	cmp	x9, x8
000000000071bc60	b.ne	0x71bc4c
000000000071bc64	mov	x9, x8
000000000071bc68	cmp	x9, x8
000000000071bc6c	b.eq	0x71bc7c
000000000071bc70	mov	w8, #0xc
000000000071bc74	str	w8, [x26, #0x13c]
000000000071bc78	b	0x71c4a4
000000000071bc7c	mov	w8, #0x1
000000000071bc80	str	w8, [x26, #0x13c]
000000000071bc84	ldr	w8, [x25, #0x30]
000000000071bc88	add	w9, w8, #0xfff
000000000071bc8c	mov	w10, #0x1ffc
000000000071bc90	cmp	w9, w10
000000000071bc94	b.hi	0x71bca0
000000000071bc98	lsl	w8, w8, #24
000000000071bc9c	str	w8, [x26, #0x138]
000000000071bca0	ldr	w22, [x25, #0x34]
000000000071bca4	mov	x0, x20
000000000071bca8	mov	w1, #0x20
000000000071bcac	mov	w2, #0x10
000000000071bcb0	mov	w3, #0x0
000000000071bcb4	mov	x4, #0x0
000000000071bcb8	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000071bcbc	sub	w8, w22, #0x1
000000000071bcc0	cmp	w8, #0x2
000000000071bcc4	b.hi	0x71bcd8
000000000071bcc8	adrp	x9, 593 ; 0x96c000
000000000071bccc	add	x9, x9, #0x374
000000000071bcd0	ldr	w8, [x9, w8, sxtw #2]
000000000071bcd4	b	0x71bcdc
000000000071bcd8	mov	w8, #0x0
000000000071bcdc	str	w8, [x26, #0x148]
000000000071bce0	ldr	w8, [x25, #0x38]
000000000071bce4	strh	w8, [x26, #0x144]
000000000071bce8	lsr	w8, w8, #16
000000000071bcec	str	w8, [x26, #0x164]
000000000071bcf0	ldr	w8, [x25, #0x40]
000000000071bcf4	str	w8, [x26, #0x258]
000000000071bcf8	cmp	w8, #0x4
000000000071bcfc	b.eq	0x71bd48
000000000071bd00	cmp	w8, #0x3
000000000071bd04	b.eq	0x71bd20
000000000071bd08	cmp	w8, #0x2
000000000071bd0c	b.ne	0x71bd6c
000000000071bd10	ldr	w8, [x21, #0x190]
000000000071bd14	add	w8, w8, #0x1
000000000071bd18	str	w8, [x21, #0x190]
000000000071bd1c	b	0x71bd6c
000000000071bd20	ldr	w8, [x21, #0x18c]
000000000071bd24	add	w8, w8, #0x1
000000000071bd28	str	w8, [x21, #0x18c]
000000000071bd2c	ldr	w8, [x25, #0x44]
000000000071bd30	str	w8, [sp, #0x130]
000000000071bd34	add	x1, sp, #0x130
000000000071bd38	add	x2, sp, #0x130
000000000071bd3c	ldr	x0, [sp, #0x28]
000000000071bd40	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
000000000071bd44	b	0x71bd6c
000000000071bd48	ldr	w8, [x21, #0x188]
000000000071bd4c	add	w8, w8, #0x1
000000000071bd50	str	w8, [x21, #0x188]
000000000071bd54	ldr	w8, [x25, #0x44]
000000000071bd58	str	w8, [sp, #0x130]
000000000071bd5c	add	x1, sp, #0x130
000000000071bd60	add	x2, sp, #0x130
000000000071bd64	ldr	x0, [sp, #0x20]
000000000071bd68	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
000000000071bd6c	ldr	w8, [x25, #0x44]
000000000071bd70	strh	w8, [x26, #0x25c]
000000000071bd74	ldr	w8, [x26, #0x148]
000000000071bd78	cbnz	w8, 0x71bd8c
000000000071bd7c	ldr	w8, [x25, #0x3c]
000000000071bd80	cbnz	w8, 0x71bd8c
000000000071bd84	ldr	w8, [x26, #0x138]
000000000071bd88	cbz	w8, 0x71bda8
000000000071bd8c	mov	x0, x20
000000000071bd90	bl	__ZNK10ccMolecule14GetValenceInfoEv
000000000071bd94	ldrsw	x8, [sp, #0x25c]
000000000071bd98	ldr	x9, [x0, #0x60]
; ... (truncated 1331 instructions)
```

### `CcToCdx::CtoX_WriteStrOrRxn(CDXObject*, ccMoleculeOrReaction const&, std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>>&, std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>>&, std::__1::vector<int, std::__1::allocator<int>> const*)`

- **符号原名**：`__ZN7CcToCdx18CtoX_WriteStrOrRxnEP9CDXObjectRK20ccMoleculeOrReactionRNSt3__13mapIPK10ccMoleculeNS5_6vectorIiNS5_9allocatorIiEEEENS5_4lessIS9_EENSB_INS5_4pairIKS9_SD_EEEEEESL_PKSD_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1060 行

```asm
000000000071fcb8	sub	sp, sp, #0x170
000000000071fcbc	stp	x28, x27, [sp, #0x110]
000000000071fcc0	stp	x26, x25, [sp, #0x120]
000000000071fcc4	stp	x24, x23, [sp, #0x130]
000000000071fcc8	stp	x22, x21, [sp, #0x140]
000000000071fccc	stp	x20, x19, [sp, #0x150]
000000000071fcd0	stp	x29, x30, [sp, #0x160]
000000000071fcd4	add	x29, sp, #0x160
000000000071fcd8	mov	x22, x5
000000000071fcdc	mov	x20, x4
000000000071fce0	mov	x23, x3
000000000071fce4	mov	x24, x2
000000000071fce8	mov	x21, x1
000000000071fcec	mov	x19, x0
000000000071fcf0	adrp	x1, 675 ; 0x9c2000
000000000071fcf4	add	x1, x1, #0x98
000000000071fcf8	adrp	x2, 694 ; 0x9d5000
000000000071fcfc	add	x2, x2, #0xc68
000000000071fd00	mov	x0, x24
000000000071fd04	mov	x3, #0x0
000000000071fd08	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000071fd0c	cbz	x0, 0x71fd50
000000000071fd10	mov	x2, x0
000000000071fd14	mov	x0, x19
000000000071fd18	mov	x1, x21
000000000071fd1c	mov	x3, #0x0
000000000071fd20	mov	x4, x23
000000000071fd24	mov	x5, x20
000000000071fd28	mov	w6, #0x0
000000000071fd2c	mov	x7, x22
000000000071fd30	ldp	x29, x30, [sp, #0x160]
000000000071fd34	ldp	x20, x19, [sp, #0x150]
000000000071fd38	ldp	x22, x21, [sp, #0x140]
000000000071fd3c	ldp	x24, x23, [sp, #0x130]
000000000071fd40	ldp	x26, x25, [sp, #0x120]
000000000071fd44	ldp	x28, x27, [sp, #0x110]
000000000071fd48	add	sp, sp, #0x170
000000000071fd4c	b	__ZN7CcToCdx16CtoX_WriteNonRxnEP9CDXObjectRK10ccMoleculePK5ccSetRNSt3__13mapIPS3_NS8_6vectorIiNS8_9allocatorIiEEEENS8_4lessISA_EENSC_INS8_4pairIKSA_SE_EEEEEESM_bPKSE_
000000000071fd50	str	x19, [sp, #0x20]
000000000071fd54	adrp	x1, 675 ; 0x9c2000
000000000071fd58	add	x1, x1, #0x98
000000000071fd5c	adrp	x2, 677 ; 0x9c4000
000000000071fd60	add	x2, x2, #0x78
000000000071fd64	mov	x0, x24
000000000071fd68	mov	x3, #0x0
000000000071fd6c	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000071fd70	cbz	x0, 0x720bac
000000000071fd74	mov	x19, x0
000000000071fd78	add	x8, sp, #0x58
000000000071fd7c	add	x8, x8, #0x8
000000000071fd80	stp	xzr, xzr, [sp, #0x60]
000000000071fd84	str	x8, [sp, #0x30]
000000000071fd88	str	x8, [sp, #0x58]
000000000071fd8c	ldp	x24, x8, [x0, #0xb8]
000000000071fd90	cmp	x24, x8
000000000071fd94	ldr	x22, [sp, #0x20]
000000000071fd98	str	x0, [sp, #0x40]
000000000071fd9c	b.eq	0x71fe9c
000000000071fda0	adrp	x25, 645 ; 0x9a4000
000000000071fda4	ldr	x25, [x25, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000071fda8	ldr	x0, [x24]
000000000071fdac	cbz	x0, 0x71fe88
000000000071fdb0	ldr	x8, [x0]
000000000071fdb4	ldr	x8, [x8, #0x128]
000000000071fdb8	blr	x8
000000000071fdbc	tbnz	w0, #0x0, 0x71fe88
000000000071fdc0	ldr	x0, [x24]
000000000071fdc4	mov	w1, #0x20
000000000071fdc8	mov	w2, #0x10
000000000071fdcc	mov	w3, #0x0
000000000071fdd0	mov	x4, #0x0
000000000071fdd4	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000071fdd8	bl	__ZNK5ccAdj11GetFragInfoEv
000000000071fddc	ldr	w8, [x0, #0x48]
000000000071fde0	cmp	w8, #0x2
000000000071fde4	b.lt	0x71fe38
000000000071fde8	mov	w0, #0x158
000000000071fdec	bl	0x889298 ; symbol stub for: __Znwm
000000000071fdf0	mov	x26, x0
000000000071fdf4	ldr	w8, [x22, #0x30]
000000000071fdf8	add	w1, w8, #0x1
000000000071fdfc	str	w1, [x22, #0x30]
000000000071fe00	bl	__ZN8CDXGroupC1Ei
000000000071fe04	mov	x0, x21
000000000071fe08	mov	x1, x26
000000000071fe0c	bl	__ZN9CDXObject8AddChildEPS_
000000000071fe10	ldr	w19, [x22, #0x30]
000000000071fe14	stur	x24, [x29, #-0x88]
000000000071fe18	add	x0, sp, #0x58
000000000071fe1c	sub	x3, x29, #0x88
000000000071fe20	sub	x4, x29, #0xa0
000000000071fe24	mov	x1, x24
000000000071fe28	mov	x2, x25
000000000071fe2c	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMoleculeiEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000071fe30	str	w19, [x0, #0x28]
000000000071fe34	b	0x71fe64
000000000071fe38	ldr	w19, [x22, #0x30]
000000000071fe3c	stur	x24, [x29, #-0x88]
000000000071fe40	add	x0, sp, #0x58
000000000071fe44	sub	x3, x29, #0x88
000000000071fe48	sub	x4, x29, #0xa0
000000000071fe4c	mov	x1, x24
000000000071fe50	mov	x2, x25
000000000071fe54	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMoleculeiEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000071fe58	add	w8, w19, #0x1
000000000071fe5c	str	w8, [x0, #0x28]
000000000071fe60	mov	x26, x21
000000000071fe64	ldr	x2, [x24]
000000000071fe68	mov	x0, x22
000000000071fe6c	mov	x1, x26
000000000071fe70	mov	x3, #0x0
000000000071fe74	mov	x4, x23
000000000071fe78	mov	x5, x20
000000000071fe7c	mov	w6, #0x1
000000000071fe80	mov	x7, #0x0
000000000071fe84	bl	__ZN7CcToCdx16CtoX_WriteNonRxnEP9CDXObjectRK10ccMoleculePK5ccSetRNSt3__13mapIPS3_NS8_6vectorIiNS8_9allocatorIiEEEENS8_4lessISA_EENSC_INS8_4pairIKSA_SE_EEEEEESM_bPKSE_
000000000071fe88	add	x24, x24, #0x8
000000000071fe8c	ldr	x19, [sp, #0x40]
000000000071fe90	ldr	x8, [x19, #0xc0]
000000000071fe94	cmp	x24, x8
000000000071fe98	b.ne	0x71fda8
000000000071fe9c	mov	w0, #0x30
000000000071fea0	bl	0x889298 ; symbol stub for: __Znwm
000000000071fea4	mov	x27, x0
000000000071fea8	ldr	w8, [x22, #0x30]
000000000071feac	add	w1, w8, #0x1
000000000071feb0	str	w1, [x22, #0x30]
000000000071feb4	bl	__ZN17CDXReactionSchemeC1Ei
000000000071feb8	mov	x0, x21
000000000071febc	mov	x1, x27
000000000071fec0	bl	__ZN9CDXObject8AddChildEPS_
000000000071fec4	add	x21, x22, #0x58
000000000071fec8	sub	x8, x29, #0x88
000000000071fecc	add	x8, x8, #0x8
000000000071fed0	stp	xzr, xzr, [x29, #-0x80]
000000000071fed4	str	x8, [sp, #0x10]
000000000071fed8	stur	x8, [x29, #-0x88]
000000000071fedc	ldp	x9, x8, [x19, #0xe8]
000000000071fee0	str	x9, [sp, #0x28]
000000000071fee4	cmp	x9, x8
000000000071fee8	str	x27, [sp, #0x38]
000000000071feec	b.eq	0x7208dc
000000000071fef0	sub	x8, x29, #0xa0
000000000071fef4	add	x8, x8, #0x8
000000000071fef8	str	x8, [sp, #0x18]
000000000071fefc	add	x8, sp, #0xa8
000000000071ff00	add	x8, x8, #0x8
000000000071ff04	str	x8, [sp, #0x8]
000000000071ff08	adrp	x24, 645 ; 0x9a4000
000000000071ff0c	ldr	x24, [x24, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000071ff10	sub	x19, x29, #0x70
000000000071ff14	add	x26, sp, #0x88
000000000071ff18	mov	w0, #0x108
000000000071ff1c	bl	0x889298 ; symbol stub for: __Znwm
000000000071ff20	mov	x23, x0
000000000071ff24	ldr	w8, [x22, #0x30]
000000000071ff28	add	w1, w8, #0x1
000000000071ff2c	str	w1, [x22, #0x30]
000000000071ff30	bl	__ZN15CDXReactionStepC1Ei
000000000071ff34	ldr	x8, [sp, #0x18]
000000000071ff38	stp	xzr, xzr, [x8]
000000000071ff3c	stur	x8, [x29, #-0xa0]
000000000071ff40	ldr	x8, [sp, #0x8]
000000000071ff44	stp	xzr, xzr, [x8]
000000000071ff48	str	x8, [sp, #0xa8]
000000000071ff4c	ldr	x8, [sp, #0x28]
000000000071ff50	ldr	x8, [x8]
000000000071ff54	ldr	x0, [x8]
000000000071ff58	cbz	x0, 0x71ff90
000000000071ff5c	ldp	x9, x10, [x0]
000000000071ff60	cmp	x9, x10
000000000071ff64	b.eq	0x71ff90
000000000071ff68	add	x8, sp, #0x90
000000000071ff6c	bl	__ZNK14ccReactionUnit8GetAtomsEv
000000000071ff70	sub	x0, x29, #0xa0
000000000071ff74	add	x1, sp, #0x90
000000000071ff78	bl	__ZN16ccSetPerMoleculeoRERKS_
000000000071ff7c	ldr	x1, [sp, #0x98]
000000000071ff80	add	x0, sp, #0x90
000000000071ff84	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000071ff88	ldr	x8, [sp, #0x28]
000000000071ff8c	ldr	x8, [x8]
000000000071ff90	ldr	x0, [x8, #0x8]
000000000071ff94	cbz	x0, 0x71ffcc
000000000071ff98	ldp	x9, x10, [x0]
000000000071ff9c	cmp	x9, x10
000000000071ffa0	b.eq	0x71ffcc
000000000071ffa4	add	x8, sp, #0x90
000000000071ffa8	bl	__ZNK14ccReactionUnit8GetAtomsEv
000000000071ffac	sub	x0, x29, #0xa0
000000000071ffb0	add	x1, sp, #0x90
000000000071ffb4	bl	__ZN16ccSetPerMoleculeoRERKS_
000000000071ffb8	ldr	x1, [sp, #0x98]
000000000071ffbc	add	x0, sp, #0x90
000000000071ffc0	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000071ffc4	ldr	x8, [sp, #0x28]
000000000071ffc8	ldr	x8, [x8]
000000000071ffcc	ldr	x0, [x8, #0x10]
000000000071ffd0	cbz	x0, 0x720008
000000000071ffd4	ldp	x9, x10, [x0]
000000000071ffd8	cmp	x9, x10
000000000071ffdc	b.eq	0x720008
000000000071ffe0	add	x8, sp, #0x90
000000000071ffe4	bl	__ZNK14ccReactionUnit8GetAtomsEv
000000000071ffe8	sub	x0, x29, #0xa0
000000000071ffec	add	x1, sp, #0x90
000000000071fff0	bl	__ZN16ccSetPerMoleculeoRERKS_
000000000071fff4	ldr	x1, [sp, #0x98]
000000000071fff8	add	x0, sp, #0x90
000000000071fffc	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
0000000000720000	ldr	x8, [sp, #0x28]
0000000000720004	ldr	x8, [x8]
0000000000720008	ldr	x0, [x8, #0x18]
000000000072000c	cbz	x0, 0x72003c
0000000000720010	ldp	x8, x9, [x0]
0000000000720014	cmp	x8, x9
0000000000720018	b.eq	0x72003c
000000000072001c	add	x8, sp, #0x90
0000000000720020	bl	__ZNK14ccReactionUnit8GetAtomsEv
0000000000720024	add	x0, sp, #0xa8
0000000000720028	add	x1, sp, #0x90
000000000072002c	bl	__ZN16ccSetPerMoleculeoRERKS_
0000000000720030	ldr	x1, [sp, #0x98]
0000000000720034	add	x0, sp, #0x90
0000000000720038	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000072003c	ldur	x22, [x29, #-0xa0]
0000000000720040	ldr	x8, [sp, #0x18]
0000000000720044	cmp	x22, x8
0000000000720048	b.eq	0x7202c0
000000000072004c	add	x25, x23, #0xc0
0000000000720050	add	x8, x23, #0xd0
0000000000720054	str	x8, [sp, #0x50]
0000000000720058	ldr	x8, [x22, #0x20]
000000000072005c	str	x8, [sp, #0x88]
0000000000720060	add	x0, x22, #0x28
0000000000720064	str	x0, [sp, #0x48]
0000000000720068	mov	w1, #-0x1
000000000072006c	bl	__ZNK5ccSet7NextMemEi
0000000000720070	str	w0, [sp, #0x84]
0000000000720074	cmn	w0, #0x1
0000000000720078	b.eq	0x720284
000000000072007c	ldr	x8, [sp, #0x88]
0000000000720080	str	x8, [sp, #0x90]
0000000000720084	str	w0, [sp, #0x98]
0000000000720088	add	x1, sp, #0x90
000000000072008c	ldr	x0, [sp, #0x40]
0000000000720090	bl	__ZNK10ccReaction10GetAtomMapERK15ccComponentAtom
0000000000720094	mov	x28, x0
0000000000720098	ldr	x27, [x28], #0x8
000000000072009c	cmp	x27, x28
; ... (truncated 810 instructions)
```

### `CcToCdx::CtoX_WriteMoleculeProperties(CDXObject*, CDXObject*, ccMolecule const&, std::__1::vector<ccMoleculeProperty*, std::__1::allocator<ccMoleculeProperty*>> const&, ccRect2D*)`

- **符号原名**：`__ZN7CcToCdx28CtoX_WriteMoleculePropertiesEP9CDXObjectS1_RK10ccMoleculeRKNSt3__16vectorIP18ccMoleculePropertyNS5_9allocatorIS8_EEEEP8ccRect2D`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：455 行

```asm
000000000071f528	sub	sp, sp, #0x1a0
000000000071f52c	stp	d9, d8, [sp, #0x130]
000000000071f530	stp	x28, x27, [sp, #0x140]
000000000071f534	stp	x26, x25, [sp, #0x150]
000000000071f538	stp	x24, x23, [sp, #0x160]
000000000071f53c	stp	x22, x21, [sp, #0x170]
000000000071f540	stp	x20, x19, [sp, #0x180]
000000000071f544	stp	x29, x30, [sp, #0x190]
000000000071f548	add	x29, sp, #0x190
000000000071f54c	stp	x5, x2, [sp, #0x18]
000000000071f550	str	x3, [sp, #0x38]
000000000071f554	str	x1, [sp, #0x28]
000000000071f558	ldp	x28, x8, [x4]
000000000071f55c	str	x4, [sp, #0x10]
000000000071f560	cmp	x28, x8
000000000071f564	b.eq	0x71fab8
000000000071f568	mov	x24, x0
000000000071f56c	add	x9, x0, #0x58
000000000071f570	str	x9, [sp, #0x30]
000000000071f574	add	x10, x0, #0x140
000000000071f578	sub	x9, x29, #0xa0
000000000071f57c	add	x9, x9, #0x20
000000000071f580	stp	x9, x10, [sp]
000000000071f584	fmov	d8, #0.25000000
000000000071f588	adrp	x21, 645 ; 0x9a4000
000000000071f58c	ldr	x21, [x21, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000071f590	adrp	x9, 572 ; 0x95b000
000000000071f594	ldr	d9, [x9, #0xbe8]
000000000071f598	ldr	x9, [x28]
000000000071f59c	ldr	w9, [x9, #0x8]
000000000071f5a0	cmp	w9, #0x1
000000000071f5a4	b.eq	0x71faac
000000000071f5a8	mov	w0, #0x80
000000000071f5ac	bl	0x889298 ; symbol stub for: __Znwm
000000000071f5b0	mov	x27, x0
000000000071f5b4	ldr	w8, [x24, #0x30]
000000000071f5b8	add	w1, w8, #0x1
000000000071f5bc	str	w1, [x24, #0x30]
000000000071f5c0	bl	__ZN17CDXBracketedGroupC1Ei
000000000071f5c4	ldr	x8, [x28]
000000000071f5c8	add	x0, x8, #0x10
000000000071f5cc	mov	w1, #-0x1
000000000071f5d0	bl	__ZNK5ccSet7NextMemEi
000000000071f5d4	add	x20, x27, #0x30
000000000071f5d8	add	x22, x27, #0x40
000000000071f5dc	stur	w0, [x29, #-0x6c]
000000000071f5e0	cmn	w0, #0x1
000000000071f5e4	b.eq	0x71f6ec
000000000071f5e8	ldp	x0, x8, [sp, #0x30]
000000000071f5ec	str	x8, [sp, #0x40]
000000000071f5f0	add	x8, sp, #0x40
000000000071f5f4	stur	x8, [x29, #-0xa0]
000000000071f5f8	add	x1, sp, #0x40
000000000071f5fc	sub	x3, x29, #0xa0
000000000071f600	sub	x4, x29, #0xc0
000000000071f604	mov	x19, x21
000000000071f608	mov	x2, x21
000000000071f60c	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_3mapIiiNS_4lessIiEENS_9allocatorINS_4pairIKiiEEEEEEEENS_19__map_value_compareIS4_SE_NS6_IS4_EELb1EEENS8_ISE_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJOS4_EEENSO_IJEEEEEENS9_INS_15__tree_iteratorISE_PNS_11__tree_nodeISE_PvEElEEbEERKT_DpOT0_
000000000071f610	add	x0, x0, #0x28
000000000071f614	sub	x8, x29, #0x6c
000000000071f618	stur	x8, [x29, #-0xa0]
000000000071f61c	sub	x1, x29, #0x6c
000000000071f620	sub	x3, x29, #0xa0
000000000071f624	sub	x4, x29, #0xc0
000000000071f628	mov	x2, x19
000000000071f62c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000071f630	mov	x19, x0
000000000071f634	ldp	x9, x8, [x27, #0x38]
000000000071f638	cmp	x9, x8
000000000071f63c	b.eq	0x71f650
000000000071f640	ldr	w8, [x19, #0x20]
000000000071f644	str	w8, [x9], #0x4
000000000071f648	str	x9, [x27, #0x38]
000000000071f64c	b	0x71f6d8
000000000071f650	ldr	x0, [x20]
000000000071f654	sub	x8, x9, x0
000000000071f658	asr	x23, x8, #2
000000000071f65c	add	x10, x23, #0x1
000000000071f660	lsr	x11, x10, #62
000000000071f664	cbnz	x11, 0x71fadc
000000000071f668	asr	x11, x8, #1
000000000071f66c	cmp	x11, x10
000000000071f670	csel	x10, x11, x10, hi
000000000071f674	mov	x11, #0x7ffffffffffffffc
000000000071f678	cmp	x8, x11
000000000071f67c	mov	x8, #0x3fffffffffffffff
000000000071f680	csel	x1, x10, x8, lo
000000000071f684	cbz	x1, 0x71f69c
000000000071f688	mov	x0, x22
000000000071f68c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000071f690	mov	x8, x0
000000000071f694	ldp	x0, x9, [x27, #0x30]
000000000071f698	b	0x71f6a0
000000000071f69c	mov	x8, #0x0
000000000071f6a0	add	x10, x8, x23, lsl #2
000000000071f6a4	ldr	w12, [x19, #0x20]
000000000071f6a8	mov	x11, x10
000000000071f6ac	str	w12, [x11], #0x4
000000000071f6b0	cmp	x9, x0
000000000071f6b4	b.eq	0x71f6c4
000000000071f6b8	ldr	w12, [x9, #-0x4]!
000000000071f6bc	str	w12, [x10, #-0x4]!
000000000071f6c0	b	0x71f6b0
000000000071f6c4	add	x8, x8, x1, lsl #2
000000000071f6c8	stp	x10, x11, [x27, #0x30]
000000000071f6cc	str	x8, [x27, #0x40]
000000000071f6d0	cbz	x0, 0x71f6d8
000000000071f6d4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000071f6d8	ldr	x8, [x28]
000000000071f6dc	add	x0, x8, #0x10
000000000071f6e0	ldur	w1, [x29, #-0x6c]
000000000071f6e4	bl	__ZNK5ccSet7NextMemEi
000000000071f6e8	b	0x71f5dc
000000000071f6ec	ldp	x0, x1, [x27, #0x30]
000000000071f6f0	sub	x2, x29, #0xa0
000000000071f6f4	bl	0x8890e8 ; symbol stub for: __ZNSt3__16__sortIRNS_6__lessIiiEEPiEEvT0_S5_T_
000000000071f6f8	ldr	x9, [x28]
000000000071f6fc	ldr	w8, [x9, #0x8]
000000000071f700	cmp	w8, #0x3
000000000071f704	b.eq	0x71f734
000000000071f708	cmp	w8, #0xd
000000000071f70c	b.eq	0x71f724
000000000071f710	cmp	w8, #0x10
000000000071f714	b.ne	0x71f748
000000000071f718	ldr	d0, [x9, #0xd8]
000000000071f71c	str	d0, [x27, #0x58]
000000000071f720	b	0x71f748
000000000071f724	ldr	w8, [x9, #0xf8]
000000000071f728	str	w8, [x27, #0x60]
000000000071f72c	mov	w8, #0xd
000000000071f730	b	0x71f748
000000000071f734	add	x1, x9, #0xe0
000000000071f738	add	x0, x27, #0x68
000000000071f73c	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000071f740	ldr	x8, [x28]
000000000071f744	ldr	w8, [x8, #0x8]
000000000071f748	str	w8, [x27, #0x48]
000000000071f74c	ldr	x0, [sp, #0x20]
000000000071f750	mov	x1, x27
000000000071f754	bl	__ZN9CDXObject8AddChildEPS_
000000000071f758	movi.2d	v0, #0000000000000000
000000000071f75c	stp	q0, q0, [x29, #-0x90]
000000000071f760	stur	q0, [x29, #-0xa0]
000000000071f764	ldr	x8, [x28]
000000000071f768	add	x2, x8, #0x10
000000000071f76c	sub	x1, x29, #0xa0
000000000071f770	ldr	x19, [sp, #0x38]
000000000071f774	mov	x0, x19
000000000071f778	mov	w3, #0x0
000000000071f77c	bl	__Z22ccSmallestBoundingRectRK20ccMoleculeOrReactionR11ccExtents3DPK5ccSetb
000000000071f780	ldr	x8, [x28]
000000000071f784	add	x2, x8, #0xc0
000000000071f788	sub	x1, x29, #0xa0
000000000071f78c	mov	x0, x19
000000000071f790	mov	x3, #0x0
000000000071f794	bl	__Z23ExtendBoundsForBracketsRK10ccMoleculeR11ccExtents3DRKNSt3__16vectorIP18ccMoleculePropertyNS4_9allocatorIS7_EEEEPK5ccSet
000000000071f798	ldp	q0, q1, [x29, #-0xa0]
000000000071f79c	stp	q0, q1, [x29, #-0xc0]
000000000071f7a0	sub	x1, x29, #0xc0
000000000071f7a4	ldr	x0, [sp, #0x8]
000000000071f7a8	bl	__ZNK13ccCoordScaler9ScaleRectER8ccRect2D
000000000071f7ac	ldr	x8, [x28]
000000000071f7b0	add	x4, x8, #0xc0
000000000071f7b4	sub	x5, x29, #0xc0
000000000071f7b8	mov	x0, x24
000000000071f7bc	ldr	x1, [sp, #0x28]
000000000071f7c0	mov	x2, x27
000000000071f7c4	ldr	x3, [sp, #0x38]
000000000071f7c8	bl	__ZN7CcToCdx28CtoX_WriteMoleculePropertiesEP9CDXObjectS1_RK10ccMoleculeRKNSt3__16vectorIP18ccMoleculePropertyNS5_9allocatorIS8_EEEEP8ccRect2D
000000000071f7cc	ldr	d1, [x24]
000000000071f7d0	fcvtzs	w8, d1
000000000071f7d4	movi	d0, #0000000000000000
000000000071f7d8	cbz	w8, 0x71f800
000000000071f7dc	fmul	d1, d1, d8
000000000071f7e0	fcvtzs	w9, d1
000000000071f7e4	ldr	x0, [sp, #0x38]
000000000071f7e8	cbz	w9, 0x71f804
000000000071f7ec	scvtf	d0, w9
000000000071f7f0	fmul	d0, d0, d9
000000000071f7f4	scvtf	d1, w8
000000000071f7f8	fdiv	d0, d0, d1
000000000071f7fc	b	0x71f804
000000000071f800	ldr	x0, [sp, #0x38]
000000000071f804	movi.2d	v1, #0000000000000000
000000000071f808	stp	q1, q1, [sp, #0xb0]
000000000071f80c	ldur	q1, [x29, #-0xc0]
000000000071f810	ldp	d2, d3, [x29, #-0xb0]
000000000071f814	ldr	x8, [sp]
000000000071f818	stp	xzr, xzr, [x8]
000000000071f81c	stur	q1, [x29, #-0xa0]
000000000071f820	stp	d2, d3, [x29, #-0x90]
000000000071f824	sub	x1, x29, #0xa0
000000000071f828	add	x2, sp, #0xb0
000000000071f82c	bl	__Z25ExtendBoundsForOneBracketRK10ccMoleculeR11ccExtents3DdP8ccRect2D
000000000071f830	ldr	x19, [sp, #0x18]
000000000071f834	ldp	q0, q1, [x29, #-0xa0]
000000000071f838	stp	q0, q1, [x29, #-0xc0]
000000000071f83c	cbz	x19, 0x71f858
000000000071f840	add	x8, sp, #0x40
000000000071f844	sub	x1, x29, #0xc0
000000000071f848	mov	x0, x19
000000000071f84c	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
000000000071f850	ldp	q0, q1, [sp, #0x40]
000000000071f854	stp	q0, q1, [x19]
000000000071f858	ldr	d0, [sp, #0xb0]
000000000071f85c	ldr	d1, [sp, #0xc0]
000000000071f860	fneg	d0, d0
000000000071f864	fneg	d1, d1
000000000071f868	str	d0, [sp, #0xb0]
000000000071f86c	str	d1, [sp, #0xc0]
000000000071f870	mov	w0, #0x1c0
000000000071f874	bl	0x889298 ; symbol stub for: __Znwm
000000000071f878	mov	x26, x0
000000000071f87c	ldr	w8, [x24, #0x30]
000000000071f880	add	w1, w8, #0x1
000000000071f884	str	w1, [x24, #0x30]
000000000071f888	bl	__ZN10CDXGraphicC1Ei
000000000071f88c	mov	w8, #0x6
000000000071f890	str	w8, [x26, #0x138]
000000000071f894	mov	w8, #0x3
000000000071f898	str	w8, [x26, #0x140]
000000000071f89c	ldr	d0, [sp, #0xb0]
000000000071f8a0	str	d0, [sp, #0x90]
000000000071f8a4	ldur	q0, [sp, #0xb8]
000000000071f8a8	stur	q0, [sp, #0x98]
000000000071f8ac	str	d0, [sp, #0xa8]
000000000071f8b0	ldr	d0, [x24]
000000000071f8b4	fcvtzs	w1, d0
000000000071f8b8	add	x0, sp, #0x90
000000000071f8bc	bl	__ZL17CcToCdx_RectangleRK8ccRect2Di
000000000071f8c0	ldr	w8, [x26, #0xf0]
000000000071f8c4	orr	w8, w8, #0x4
000000000071f8c8	str	w8, [x26, #0xf0]
000000000071f8cc	stp	x0, x1, [x26, #0x48]
000000000071f8d0	mov	w0, #0x1c0
000000000071f8d4	bl	0x889298 ; symbol stub for: __Znwm
000000000071f8d8	mov	x22, x0
000000000071f8dc	ldr	w8, [x24, #0x30]
000000000071f8e0	add	w1, w8, #0x1
000000000071f8e4	str	w1, [x24, #0x30]
000000000071f8e8	bl	__ZN10CDXGraphicC1Ei
000000000071f8ec	mov	w8, #0x6
000000000071f8f0	str	w8, [x22, #0x138]
000000000071f8f4	mov	w8, #0x3
000000000071f8f8	str	w8, [x22, #0x140]
000000000071f8fc	ldp	d1, d0, [sp, #0xc0]
000000000071f900	ldr	d2, [sp, #0xb0]
000000000071f904	stp	d1, d0, [sp, #0x70]
000000000071f908	stp	d2, d0, [sp, #0x80]
000000000071f90c	ldr	d0, [x24]
; ... (truncated 205 instructions)
```

### `CcToCdx::CtoX_WriteConstraints(CDXObject*, ccMolecule const&)`

- **符号原名**：`__ZN7CcToCdx21CtoX_WriteConstraintsEP9CDXObjectRK10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：446 行

```asm
000000000071ee30	sub	sp, sp, #0xb0
000000000071ee34	stp	x28, x27, [sp, #0x50]
000000000071ee38	stp	x26, x25, [sp, #0x60]
000000000071ee3c	stp	x24, x23, [sp, #0x70]
000000000071ee40	stp	x22, x21, [sp, #0x80]
000000000071ee44	stp	x20, x19, [sp, #0x90]
000000000071ee48	stp	x29, x30, [sp, #0xa0]
000000000071ee4c	add	x29, sp, #0xa0
000000000071ee50	stp	x1, x0, [sp, #0x10]
000000000071ee54	ldp	x21, x8, [x2, #0xa8]
000000000071ee58	cmp	x21, x8
000000000071ee5c	b.eq	0x71f470
000000000071ee60	mov	x20, x2
000000000071ee64	ldr	x8, [sp, #0x18]
000000000071ee68	add	x23, x8, #0x58
000000000071ee6c	add	x22, sp, #0x30
000000000071ee70	adrp	x24, 646 ; 0x9a4000
000000000071ee74	ldr	x24, [x24, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000071ee78	mov	x8, #0xc1f8
000000000071ee7c	movk	x8, #0x1a63, lsl #16
000000000071ee80	movk	x8, #0xa5dc, lsl #32
000000000071ee84	movk	x8, #0x404c, lsl #48
000000000071ee88	dup.2d	v0, x8
000000000071ee8c	str	q0, [sp]
000000000071ee90	mov	w0, #0x170
000000000071ee94	bl	0x889298 ; symbol stub for: __Znwm
000000000071ee98	mov	x19, x0
000000000071ee9c	ldr	x9, [sp, #0x18]
000000000071eea0	ldr	w8, [x9, #0x30]
000000000071eea4	add	w1, w8, #0x1
000000000071eea8	str	w1, [x9, #0x30]
000000000071eeac	bl	__ZN13CDXConstraintC1Ei
000000000071eeb0	ldur	q0, [x21, #0x18]
000000000071eeb4	str	q0, [x19, #0x140]
000000000071eeb8	mov	w8, #0xffff
000000000071eebc	strh	w8, [sp, #0x3c]
000000000071eec0	str	wzr, [sp, #0x38]
000000000071eec4	ldr	w8, [x21, #0x14]
000000000071eec8	add	w8, w8, #0x10
000000000071eecc	cmp	w8, #0x7
000000000071eed0	b.hi	0x71f10c
000000000071eed4	mov	w26, #0x2
000000000071eed8	adrp	x11, 590 ; 0x96c000
000000000071eedc	add	x11, x11, #0x2cf
000000000071eee0	adr	x9, #16
000000000071eee4	ldrb	w10, [x11, x8]
000000000071eee8	add	x9, x9, x10, lsl #2
000000000071eeec	br	x9
000000000071eef0	mov	w8, #0x1
000000000071eef4	str	w8, [x19, #0x138]
000000000071eef8	mov	w26, #0x2
000000000071eefc	b	0x71ef48
000000000071ef00	mov	w26, #0x3
000000000071ef04	b	0x71ef28
000000000071ef08	mov	w8, #0x3
000000000071ef0c	str	w8, [x19, #0x138]
000000000071ef10	strh	wzr, [sp, #0x3c]
000000000071ef14	mov	w26, #0x1
000000000071ef18	mov	w8, #0xffff
000000000071ef1c	str	w8, [sp, #0x38]
000000000071ef20	b	0x71ef48
000000000071ef24	mov	w26, #0x4
000000000071ef28	mov	w8, #0x2
000000000071ef2c	str	w8, [x19, #0x138]
000000000071ef30	mov	w8, #0xffff
000000000071ef34	strh	w8, [sp, #0x3c]
000000000071ef38	str	w8, [sp, #0x38]
000000000071ef3c	ldr	q1, [sp]
000000000071ef40	fmul.2d	v0, v0, v1
000000000071ef44	str	q0, [x19, #0x140]
000000000071ef48	ldr	x8, [sp, #0x18]
000000000071ef4c	ldr	x8, [x8, #0x20]
000000000071ef50	add	x0, x8, #0x178
000000000071ef54	add	x1, sp, #0x38
000000000071ef58	bl	__ZN13CDXColorTable14FindOrAddColorERK8CDXColor
000000000071ef5c	ldr	w8, [x19, #0xf0]
000000000071ef60	orr	w8, w8, #0x10
000000000071ef64	str	w8, [x19, #0xf0]
000000000071ef68	strh	w0, [x19, #0x5a]
000000000071ef6c	str	x20, [sp, #0x30]
000000000071ef70	str	x22, [sp, #0x48]
000000000071ef74	add	x1, sp, #0x30
000000000071ef78	add	x3, sp, #0x48
000000000071ef7c	add	x4, sp, #0x28
000000000071ef80	mov	x0, x23
000000000071ef84	mov	x2, x24
000000000071ef88	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_3mapIiiNS_4lessIiEENS_9allocatorINS_4pairIKiiEEEEEEEENS_19__map_value_compareIS4_SE_NS6_IS4_EELb1EEENS8_ISE_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJOS4_EEENSO_IJEEEEEENS9_INS_15__tree_iteratorISE_PNS_11__tree_nodeISE_PvEElEEbEERKT_DpOT0_
000000000071ef8c	add	x0, x0, #0x28
000000000071ef90	add	x1, x21, #0x28
000000000071ef94	str	x1, [sp, #0x48]
000000000071ef98	add	x3, sp, #0x48
000000000071ef9c	add	x4, sp, #0x28
000000000071efa0	mov	x2, x24
000000000071efa4	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000071efa8	mov	x27, x0
000000000071efac	add	x25, x19, #0x158
000000000071efb0	add	x8, x19, #0x168
000000000071efb4	str	x8, [sp, #0x20]
000000000071efb8	ldp	x9, x8, [x19, #0x160]
000000000071efbc	cmp	x9, x8
000000000071efc0	b.eq	0x71efd4
000000000071efc4	ldr	w8, [x27, #0x20]
000000000071efc8	str	w8, [x9], #0x4
000000000071efcc	str	x9, [x19, #0x160]
000000000071efd0	b	0x71f05c
000000000071efd4	ldr	x0, [x25]
000000000071efd8	sub	x8, x9, x0
000000000071efdc	asr	x28, x8, #2
000000000071efe0	add	x10, x28, #0x1
000000000071efe4	lsr	x11, x10, #62
000000000071efe8	cbnz	x11, 0x71f49c
000000000071efec	asr	x11, x8, #1
000000000071eff0	cmp	x11, x10
000000000071eff4	csel	x10, x11, x10, hi
000000000071eff8	mov	x11, #0x7ffffffffffffffc
000000000071effc	cmp	x8, x11
000000000071f000	mov	x8, #0x3fffffffffffffff
000000000071f004	csel	x1, x10, x8, lo
000000000071f008	cbz	x1, 0x71f020
000000000071f00c	ldr	x0, [sp, #0x20]
000000000071f010	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000071f014	mov	x8, x0
000000000071f018	ldp	x0, x9, [x19, #0x158]
000000000071f01c	b	0x71f024
000000000071f020	mov	x8, #0x0
000000000071f024	add	x10, x8, x28, lsl #2
000000000071f028	ldr	w12, [x27, #0x20]
000000000071f02c	mov	x11, x10
000000000071f030	str	w12, [x11], #0x4
000000000071f034	cmp	x9, x0
000000000071f038	b.eq	0x71f048
000000000071f03c	ldr	w12, [x9, #-0x4]!
000000000071f040	str	w12, [x10, #-0x4]!
000000000071f044	b	0x71f034
000000000071f048	add	x8, x8, x1, lsl #2
000000000071f04c	stp	x10, x11, [x19, #0x158]
000000000071f050	str	x8, [x19, #0x168]
000000000071f054	cbz	x0, 0x71f05c
000000000071f058	bl	0x889280 ; symbol stub for: __ZdlPv
000000000071f05c	cmp	w26, #0x2
000000000071f060	b.lt	0x71f334
000000000071f064	str	x20, [sp, #0x30]
000000000071f068	str	x22, [sp, #0x48]
000000000071f06c	add	x1, sp, #0x30
000000000071f070	add	x3, sp, #0x48
000000000071f074	add	x4, sp, #0x28
000000000071f078	mov	x0, x23
000000000071f07c	mov	x2, x24
000000000071f080	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_3mapIiiNS_4lessIiEENS_9allocatorINS_4pairIKiiEEEEEEEENS_19__map_value_compareIS4_SE_NS6_IS4_EELb1EEENS8_ISE_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJOS4_EEENSO_IJEEEEEENS9_INS_15__tree_iteratorISE_PNS_11__tree_nodeISE_PvEElEEbEERKT_DpOT0_
000000000071f084	add	x0, x0, #0x28
000000000071f088	add	x1, x21, #0x2c
000000000071f08c	str	x1, [sp, #0x48]
000000000071f090	add	x3, sp, #0x48
000000000071f094	add	x4, sp, #0x28
000000000071f098	mov	x2, x24
000000000071f09c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000071f0a0	mov	x27, x0
000000000071f0a4	ldp	x9, x8, [x19, #0x160]
000000000071f0a8	cmp	x9, x8
000000000071f0ac	b.eq	0x71f0c0
000000000071f0b0	ldr	w8, [x27, #0x20]
000000000071f0b4	str	w8, [x9], #0x4
000000000071f0b8	str	x9, [x19, #0x160]
000000000071f0bc	b	0x71f15c
000000000071f0c0	ldr	x0, [x25]
000000000071f0c4	sub	x8, x9, x0
000000000071f0c8	asr	x28, x8, #2
000000000071f0cc	add	x10, x28, #0x1
000000000071f0d0	lsr	x11, x10, #62
000000000071f0d4	cbnz	x11, 0x71f4a8
000000000071f0d8	asr	x11, x8, #1
000000000071f0dc	cmp	x11, x10
000000000071f0e0	csel	x10, x11, x10, hi
000000000071f0e4	mov	x11, #0x7ffffffffffffffc
000000000071f0e8	cmp	x8, x11
000000000071f0ec	mov	x8, #0x3fffffffffffffff
000000000071f0f0	csel	x1, x10, x8, lo
000000000071f0f4	cbz	x1, 0x71f120
000000000071f0f8	ldr	x0, [sp, #0x20]
000000000071f0fc	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000071f100	mov	x8, x0
000000000071f104	ldp	x0, x9, [x19, #0x158]
000000000071f108	b	0x71f124
000000000071f10c	ldr	x8, [x19]
000000000071f110	ldr	x8, [x8, #0x48]
000000000071f114	mov	x0, x19
000000000071f118	blr	x8
000000000071f11c	b	0x71f460
000000000071f120	mov	x8, #0x0
000000000071f124	add	x10, x8, x28, lsl #2
000000000071f128	ldr	w12, [x27, #0x20]
000000000071f12c	mov	x11, x10
000000000071f130	str	w12, [x11], #0x4
000000000071f134	cmp	x9, x0
000000000071f138	b.eq	0x71f148
000000000071f13c	ldr	w12, [x9, #-0x4]!
000000000071f140	str	w12, [x10, #-0x4]!
000000000071f144	b	0x71f134
000000000071f148	add	x8, x8, x1, lsl #2
000000000071f14c	stp	x10, x11, [x19, #0x158]
000000000071f150	str	x8, [x19, #0x168]
000000000071f154	cbz	x0, 0x71f15c
000000000071f158	bl	0x889280 ; symbol stub for: __ZdlPv
000000000071f15c	cmp	w26, #0x3
000000000071f160	b.lt	0x71f334
000000000071f164	str	x20, [sp, #0x30]
000000000071f168	str	x22, [sp, #0x48]
000000000071f16c	add	x1, sp, #0x30
000000000071f170	add	x3, sp, #0x48
000000000071f174	add	x4, sp, #0x28
000000000071f178	mov	x0, x23
000000000071f17c	mov	x2, x24
000000000071f180	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_3mapIiiNS_4lessIiEENS_9allocatorINS_4pairIKiiEEEEEEEENS_19__map_value_compareIS4_SE_NS6_IS4_EELb1EEENS8_ISE_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJOS4_EEENSO_IJEEEEEENS9_INS_15__tree_iteratorISE_PNS_11__tree_nodeISE_PvEElEEbEERKT_DpOT0_
000000000071f184	add	x0, x0, #0x28
000000000071f188	add	x1, x21, #0x30
000000000071f18c	str	x1, [sp, #0x48]
000000000071f190	add	x3, sp, #0x48
000000000071f194	add	x4, sp, #0x28
000000000071f198	mov	x2, x24
000000000071f19c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000071f1a0	mov	x27, x0
000000000071f1a4	ldp	x9, x8, [x19, #0x160]
000000000071f1a8	cmp	x9, x8
000000000071f1ac	b.eq	0x71f1c0
000000000071f1b0	ldr	w8, [x27, #0x20]
000000000071f1b4	str	w8, [x9], #0x4
000000000071f1b8	str	x9, [x19, #0x160]
000000000071f1bc	b	0x71f248
000000000071f1c0	ldr	x0, [x25]
000000000071f1c4	sub	x8, x9, x0
000000000071f1c8	asr	x28, x8, #2
000000000071f1cc	add	x10, x28, #0x1
000000000071f1d0	lsr	x11, x10, #62
000000000071f1d4	cbnz	x11, 0x71f4b4
000000000071f1d8	asr	x11, x8, #1
000000000071f1dc	cmp	x11, x10
000000000071f1e0	csel	x10, x11, x10, hi
000000000071f1e4	mov	x11, #0x7ffffffffffffffc
000000000071f1e8	cmp	x8, x11
000000000071f1ec	mov	x8, #0x3fffffffffffffff
000000000071f1f0	csel	x1, x10, x8, lo
000000000071f1f4	cbz	x1, 0x71f20c
000000000071f1f8	ldr	x0, [sp, #0x20]
000000000071f1fc	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000071f200	mov	x8, x0
000000000071f204	ldp	x0, x9, [x19, #0x158]
000000000071f208	b	0x71f210
000000000071f20c	mov	x8, #0x0
000000000071f210	add	x10, x8, x28, lsl #2
000000000071f214	ldr	w12, [x27, #0x20]
; ... (truncated 196 instructions)
```

### `CcToCdx::CtoX_BrandStereochemistry(ccMolecule const&, ccSet const&, ccSet const&, std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::map<int, CDXNode*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, CDXNode*>>>&, std::__1::map<int, CDXBond*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, CDXBond*>>>&)`

- **符号原名**：`__ZN7CcToCdx25CtoX_BrandStereochemistryERK10ccMoleculeRK5ccSetS5_RKNSt3__16vectorIiNS6_9allocatorIiEEEESC_RNS6_3mapIiP7CDXNodeNS6_4lessIiEENS8_INS6_4pairIKiSF_EEEEEERNSD_IiP7CDXBondSH_NS8_INSI_ISJ_SP_EEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：421 行

```asm
000000000071d5a0	sub	sp, sp, #0x160
000000000071d5a4	stp	x28, x27, [sp, #0x100]
000000000071d5a8	stp	x26, x25, [sp, #0x110]
000000000071d5ac	stp	x24, x23, [sp, #0x120]
000000000071d5b0	stp	x22, x21, [sp, #0x130]
000000000071d5b4	stp	x20, x19, [sp, #0x140]
000000000071d5b8	stp	x29, x30, [sp, #0x150]
000000000071d5bc	add	x29, sp, #0x150
000000000071d5c0	mov	x26, x7
000000000071d5c4	mov	x19, x6
000000000071d5c8	mov	x20, x5
000000000071d5cc	mov	x25, x3
000000000071d5d0	stp	x2, x0, [sp]
000000000071d5d4	mov	x21, x1
000000000071d5d8	mov	x0, x1
000000000071d5dc	bl	__ZNK10ccMolecule9GetStereoEv
000000000071d5e0	mov	x23, x0
000000000071d5e4	mov	x0, x21
000000000071d5e8	bl	__ZNK10ccMolecule18GetGraphicalStereoEv
000000000071d5ec	str	x0, [sp, #0x10]
000000000071d5f0	add	x1, x23, #0x1c8
000000000071d5f4	add	x8, sp, #0x98
000000000071d5f8	mov	x0, x25
000000000071d5fc	bl	__ZNK5ccSetanERKS_
000000000071d600	add	x0, sp, #0x98
000000000071d604	mov	w1, #-0x1
000000000071d608	bl	__ZNK5ccSet7NextMemEi
000000000071d60c	mov	x2, x0
000000000071d610	add	x22, sp, #0x94
000000000071d614	adrp	x27, 647 ; 0x9a4000
000000000071d618	ldr	x27, [x27, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000071d61c	str	w2, [sp, #0x94]
000000000071d620	cmn	w2, #0x1
000000000071d624	b.eq	0x71d7b0
000000000071d628	add	x0, sp, #0x20
000000000071d62c	mov	x1, x21
000000000071d630	bl	__ZN13ccDbStereoEnvC1ERK10ccMoleculei
000000000071d634	ldr	w8, [sp, #0x94]
000000000071d638	tbnz	w8, #0x1f, 0x71d660
000000000071d63c	ldp	x9, x10, [x23, #0x198]
000000000071d640	sub	x10, x10, x9
000000000071d644	cmp	x8, x10, asr #2
000000000071d648	b.hs	0x71d660
000000000071d64c	ldr	w8, [x9, x8, lsl #2]
000000000071d650	cmp	w8, #0x1
000000000071d654	b.ne	0x71d660
000000000071d658	add	x0, sp, #0x20
000000000071d65c	bl	__ZN13ccDbStereoEnv10SwapSide_1Ev
000000000071d660	stur	wzr, [x29, #-0x60]
000000000071d664	add	x0, sp, #0x78
000000000071d668	sub	x2, x29, #0x60
000000000071d66c	mov	w1, #0x4
000000000071d670	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2EmRKi
000000000071d674	ldrsw	x9, [sp, #0x3c]
000000000071d678	ldr	x8, [sp, #0x78]
000000000071d67c	cmn	w9, #0x1
000000000071d680	b.eq	0x71d69c
000000000071d684	ldr	x10, [x20]
000000000071d688	ldr	w9, [x10, x9, lsl #2]
000000000071d68c	cbz	w9, 0x71d6a0
000000000071d690	str	w9, [x8]
000000000071d694	mov	w9, #0x1
000000000071d698	b	0x71d6a0
000000000071d69c	mov	w9, #0x0
000000000071d6a0	ldrsw	x10, [sp, #0x40]
000000000071d6a4	cmn	w10, #0x1
000000000071d6a8	b.eq	0x71d6c4
000000000071d6ac	ldr	x11, [x20]
000000000071d6b0	ldr	w10, [x11, x10, lsl #2]
000000000071d6b4	cbz	w10, 0x71d6c8
000000000071d6b8	str	w10, [x8, #0x4]
000000000071d6bc	mov	w10, #0x1
000000000071d6c0	b	0x71d6c8
000000000071d6c4	mov	w10, #0x0
000000000071d6c8	cmp	w9, w10
000000000071d6cc	csel	w25, w9, w10, hi
000000000071d6d0	ldrsw	x9, [sp, #0x44]
000000000071d6d4	cmn	w9, #0x1
000000000071d6d8	b.eq	0x71d6f4
000000000071d6dc	ldr	x10, [x20]
000000000071d6e0	ldr	w9, [x10, x9, lsl #2]
000000000071d6e4	cbz	w9, 0x71d6f4
000000000071d6e8	str	w9, [x8, #0x8]
000000000071d6ec	mov	w28, #0x1
000000000071d6f0	b	0x71d6f8
000000000071d6f4	mov	w28, #0x0
000000000071d6f8	ldrsw	x9, [sp, #0x48]
000000000071d6fc	cmn	w9, #0x1
000000000071d700	b.eq	0x71d71c
000000000071d704	ldr	x10, [x20]
000000000071d708	ldr	w9, [x10, x9, lsl #2]
000000000071d70c	cbz	w9, 0x71d71c
000000000071d710	str	w9, [x8, #0xc]
000000000071d714	mov	w24, #0x1
000000000071d718	b	0x71d720
000000000071d71c	mov	w24, #0x0
000000000071d720	stur	x22, [x29, #-0x60]
000000000071d724	add	x1, sp, #0x94
000000000071d728	sub	x3, x29, #0x60
000000000071d72c	add	x4, sp, #0x18
000000000071d730	mov	x0, x26
000000000071d734	mov	x2, x27
000000000071d738	bl	__ZNSt3__16__treeINS_12__value_typeIiP7CDXBondEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000071d73c	cmp	w28, w24
000000000071d740	csel	w9, w28, w24, hi
000000000071d744	ldr	x8, [x0, #0x28]
000000000071d748	cbz	x8, 0x71d78c
000000000071d74c	add	w9, w9, w25
000000000071d750	cmp	w9, #0x2
000000000071d754	b.ne	0x71d78c
000000000071d758	add	x28, x8, #0x170
000000000071d75c	mov	x0, x28
000000000071d760	bl	__Z13DeleteAndNullINSt3__16vectorIiNS0_9allocatorIiEEEEEvRPT_
000000000071d764	mov	w0, #0x18
000000000071d768	bl	0x889298 ; symbol stub for: __Znwm
000000000071d76c	mov	x25, x0
000000000071d770	stp	xzr, xzr, [x0]
000000000071d774	str	xzr, [x0, #0x10]
000000000071d778	ldp	x1, x2, [sp, #0x78]
000000000071d77c	sub	x8, x2, x1
000000000071d780	asr	x3, x8, #2
000000000071d784	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
000000000071d788	str	x25, [x28]
000000000071d78c	ldr	x0, [sp, #0x78]
000000000071d790	cbz	x0, 0x71d79c
000000000071d794	str	x0, [sp, #0x80]
000000000071d798	bl	0x889280 ; symbol stub for: __ZdlPv
000000000071d79c	ldr	w1, [sp, #0x94]
000000000071d7a0	add	x0, sp, #0x98
000000000071d7a4	bl	__ZNK5ccSet7NextMemEi
000000000071d7a8	mov	x2, x0
000000000071d7ac	b	0x71d61c
000000000071d7b0	add	x1, x23, #0x38
000000000071d7b4	add	x8, sp, #0x20
000000000071d7b8	ldr	x0, [sp]
000000000071d7bc	bl	__ZNK5ccSetanERKS_
000000000071d7c0	add	x0, sp, #0x20
000000000071d7c4	mov	w1, #-0x1
000000000071d7c8	bl	__ZNK5ccSet7NextMemEi
000000000071d7cc	sub	x24, x29, #0x60
000000000071d7d0	adrp	x25, 647 ; 0x9a4000
000000000071d7d4	ldr	x25, [x25, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000071d7d8	mov	w28, #0x7
000000000071d7dc	mov	w22, #0x38
000000000071d7e0	stur	w0, [x29, #-0x60]
000000000071d7e4	cmn	w0, #0x1
000000000071d7e8	b.eq	0x71db2c
000000000071d7ec	str	x24, [sp, #0x78]
000000000071d7f0	sub	x1, x29, #0x60
000000000071d7f4	add	x3, sp, #0x78
000000000071d7f8	add	x4, sp, #0x18
000000000071d7fc	mov	x0, x19
000000000071d800	mov	x2, x25
000000000071d804	bl	__ZNSt3__16__treeINS_12__value_typeIiP7CDXNodeEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000071d808	ldr	x27, [x0, #0x28]
000000000071d80c	cbz	x27, 0x71db1c
000000000071d810	ldur	w1, [x29, #-0x60]
000000000071d814	tbnz	w1, #0x1f, 0x71d854
000000000071d818	ldr	x8, [sp, #0x10]
000000000071d81c	ldp	x8, x9, [x8, #0x20]
000000000071d820	sub	x9, x9, x8
000000000071d824	cmp	x1, x9, asr #2
000000000071d828	b.hs	0x71d854
000000000071d82c	ldr	w8, [x8, x1, lsl #2]
000000000071d830	and	w8, w8, #0xfffffffe
000000000071d834	cmp	w8, #0x6
000000000071d838	b.ne	0x71d854
000000000071d83c	ldp	x8, x9, [x23, #0x8]
000000000071d840	sub	x9, x9, x8
000000000071d844	cmp	x1, x9, asr #2
000000000071d848	b.hs	0x71d998
000000000071d84c	ldr	w2, [x8, x1, lsl #2]
000000000071d850	b	0x71d99c
000000000071d854	str	wzr, [sp, #0x18]
000000000071d858	add	x0, sp, #0x78
000000000071d85c	add	x2, sp, #0x18
000000000071d860	mov	w1, #0x4
000000000071d864	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2EmRKi
000000000071d868	mov	x0, x21
000000000071d86c	mov	w1, #0x20
000000000071d870	mov	w2, #0x10
000000000071d874	mov	w3, #0x0
000000000071d878	mov	x4, #0x0
000000000071d87c	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000071d880	ldr	x8, [x0, #0x38]
000000000071d884	ldur	w13, [x29, #-0x60]
000000000071d888	smull	x9, w13, w22
000000000071d88c	ldr	w9, [x8, x9]
000000000071d890	cmp	w9, #0x1
000000000071d894	b.lt	0x71d984
000000000071d898	mov	x10, #0x0
000000000071d89c	mov	w9, #0x0
000000000071d8a0	sxtw	x14, w13
000000000071d8a4	ldr	x11, [sp, #0x78]
000000000071d8a8	ldr	x12, [x20]
000000000071d8ac	madd	x14, x14, x22, x8
000000000071d8b0	ldr	x14, [x14, #0x30]
000000000071d8b4	ldrsw	x14, [x14, x10, lsl #2]
000000000071d8b8	cmn	w14, #0x1
000000000071d8bc	b.eq	0x71d8d8
000000000071d8c0	ldr	w14, [x12, x14, lsl #2]
000000000071d8c4	cbz	w14, 0x71d8dc
000000000071d8c8	str	w14, [x11, x10, lsl #2]
000000000071d8cc	mov	w14, #0x1
000000000071d8d0	ldur	w13, [x29, #-0x60]
000000000071d8d4	b	0x71d8dc
000000000071d8d8	mov	w14, #0x0
000000000071d8dc	add	w9, w14, w9
000000000071d8e0	add	x10, x10, #0x1
000000000071d8e4	sxtw	x14, w13
000000000071d8e8	smull	x15, w13, w22
000000000071d8ec	ldrsw	x15, [x8, x15]
000000000071d8f0	cmp	x10, x15
000000000071d8f4	b.lt	0x71d8ac
000000000071d8f8	cmp	w9, #0x2
000000000071d8fc	b.ls	0x71d984
000000000071d900	tbnz	w13, #0x1f, 0x71d934
000000000071d904	mov	w8, w13
000000000071d908	ldp	x9, x10, [x23, #0x8]
000000000071d90c	sub	x10, x10, x9
000000000071d910	cmp	x8, x10, asr #2
000000000071d914	b.hs	0x71d934
000000000071d918	ldr	w8, [x9, x8, lsl #2]
000000000071d91c	cmp	w8, #0x2
000000000071d920	b.ne	0x71d934
000000000071d924	ldr	x8, [sp, #0x78]
000000000071d928	ldr	d0, [x8]
000000000071d92c	rev64.2s	v0, v0
000000000071d930	str	d0, [x8]
000000000071d934	str	w28, [x27, #0x170]
000000000071d938	ldr	w8, [x27, #0x258]
000000000071d93c	cbnz	w8, 0x71d950
000000000071d940	ldr	x9, [sp, #0x8]
000000000071d944	ldr	w8, [x9, #0x194]
000000000071d948	add	w8, w8, #0x1
000000000071d94c	str	w8, [x9, #0x194]
000000000071d950	add	x26, x27, #0x200
000000000071d954	mov	x0, x26
000000000071d958	bl	__Z13DeleteAndNullINSt3__16vectorIiNS0_9allocatorIiEEEEEvRPT_
000000000071d95c	mov	w0, #0x18
000000000071d960	bl	0x889298 ; symbol stub for: __Znwm
000000000071d964	mov	x27, x0
000000000071d968	stp	xzr, xzr, [x0]
000000000071d96c	str	xzr, [x0, #0x10]
000000000071d970	ldp	x1, x2, [sp, #0x78]
000000000071d974	sub	x8, x2, x1
000000000071d978	asr	x3, x8, #2
000000000071d97c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
000000000071d980	str	x27, [x26]
000000000071d984	ldr	x0, [sp, #0x78]
; ... (truncated 171 instructions)
```

### `CcToCdx::CtoX_WriteGeometry(CDXObject*, ccMolecule const&, std::__1::vector<int, std::__1::allocator<int>>&)`

- **符号原名**：`__ZN7CcToCdx18CtoX_WriteGeometryEP9CDXObjectRK10ccMoleculeRNSt3__16vectorIiNS5_9allocatorIiEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：417 行

```asm
000000000071e7ac	sub	sp, sp, #0x110
000000000071e7b0	stp	x28, x27, [sp, #0xb0]
000000000071e7b4	stp	x26, x25, [sp, #0xc0]
000000000071e7b8	stp	x24, x23, [sp, #0xd0]
000000000071e7bc	stp	x22, x21, [sp, #0xe0]
000000000071e7c0	stp	x20, x19, [sp, #0xf0]
000000000071e7c4	stp	x29, x30, [sp, #0x100]
000000000071e7c8	add	x29, sp, #0x100
000000000071e7cc	stp	x1, x3, [sp, #0x8]
000000000071e7d0	mov	x20, x2
000000000071e7d4	mov	x19, x0
000000000071e7d8	add	x0, sp, #0x38
000000000071e7dc	mov	w1, #-0x1
000000000071e7e0	bl	__ZN5ccSetC1Ei
000000000071e7e4	mov	w22, #0x0
000000000071e7e8	str	x19, [sp, #0x18]
000000000071e7ec	add	x23, x19, #0x58
000000000071e7f0	add	x19, sp, #0x30
000000000071e7f4	adrp	x24, 646 ; 0x9a4000
000000000071e7f8	ldr	x24, [x24, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000071e7fc	sub	x21, x29, #0x6c
000000000071e800	stur	w22, [x29, #-0x6c]
000000000071e804	ldr	x8, [x20]
000000000071e808	ldr	x8, [x8, #0x130]
000000000071e80c	mov	x0, x20
000000000071e810	blr	x8
000000000071e814	cmp	w22, w0
000000000071e818	b.ge	0x71e8b0
000000000071e81c	ldur	w1, [x29, #-0x6c]
000000000071e820	ldr	x8, [x20]
000000000071e824	ldr	x8, [x8, #0x198]
000000000071e828	mov	x0, x20
000000000071e82c	blr	x8
000000000071e830	ldr	x8, [x0]
000000000071e834	ldr	x8, [x8, #0x18]
000000000071e838	blr	x8
000000000071e83c	cmp	w0, #0xc
000000000071e840	b.ne	0x71e8a4
000000000071e844	ldr	x9, [sp, #0x18]
000000000071e848	ldr	w8, [x9, #0x30]
000000000071e84c	add	w22, w8, #0x1
000000000071e850	str	w22, [x9, #0x30]
000000000071e854	str	x20, [sp, #0x30]
000000000071e858	stur	x19, [x29, #-0x60]
000000000071e85c	add	x1, sp, #0x30
000000000071e860	sub	x3, x29, #0x60
000000000071e864	add	x4, sp, #0x28
000000000071e868	mov	x0, x23
000000000071e86c	mov	x2, x24
000000000071e870	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_3mapIiiNS_4lessIiEENS_9allocatorINS_4pairIKiiEEEEEEEENS_19__map_value_compareIS4_SE_NS6_IS4_EELb1EEENS8_ISE_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJOS4_EEENSO_IJEEEEEENS9_INS_15__tree_iteratorISE_PNS_11__tree_nodeISE_PvEElEEbEERKT_DpOT0_
000000000071e874	add	x0, x0, #0x28
000000000071e878	stur	x21, [x29, #-0x60]
000000000071e87c	sub	x1, x29, #0x6c
000000000071e880	sub	x3, x29, #0x60
000000000071e884	add	x4, sp, #0x28
000000000071e888	mov	x2, x24
000000000071e88c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000071e890	str	w22, [x0, #0x20]
000000000071e894	ldur	w1, [x29, #-0x6c]
000000000071e898	add	x0, sp, #0x38
000000000071e89c	mov	w2, #0x1
000000000071e8a0	bl	__ZN5ccSet6SetMemEib
000000000071e8a4	ldur	w8, [x29, #-0x6c]
000000000071e8a8	add	w22, w8, #0x1
000000000071e8ac	b	0x71e800
000000000071e8b0	ldr	w8, [sp, #0x88]
000000000071e8b4	cmn	w8, #0x1
000000000071e8b8	b.eq	0x71ed80
000000000071e8bc	ldr	x8, [sp, #0x10]
000000000071e8c0	ldp	x21, x19, [x8]
000000000071e8c4	add	x0, sp, #0x38
000000000071e8c8	bl	__ZNK5ccSet7LastMemEv
000000000071e8cc	sub	x8, x19, x21
000000000071e8d0	add	w9, w0, #0x1
000000000071e8d4	sxtw	x9, w9
000000000071e8d8	cmp	x9, x8, asr #2
000000000071e8dc	b.ls	0x71e900
000000000071e8e0	add	x0, sp, #0x38
000000000071e8e4	bl	__ZNK5ccSet7LastMemEv
000000000071e8e8	add	w8, w0, #0x1
000000000071e8ec	sxtw	x1, w8
000000000071e8f0	stur	wzr, [x29, #-0x60]
000000000071e8f4	sub	x2, x29, #0x60
000000000071e8f8	ldr	x0, [sp, #0x10]
000000000071e8fc	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEmRKi
000000000071e900	add	x0, sp, #0x38
000000000071e904	mov	w1, #-0x1
000000000071e908	bl	__ZNK5ccSet7NextMemEi
000000000071e90c	add	x19, sp, #0x30
000000000071e910	adrp	x24, 646 ; 0x9a4000
000000000071e914	ldr	x24, [x24, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000071e918	stur	w0, [x29, #-0x6c]
000000000071e91c	cmn	w0, #0x1
000000000071e920	b.eq	0x71ed80
000000000071e924	mov	w0, #0x168
000000000071e928	bl	0x889298 ; symbol stub for: __Znwm
000000000071e92c	mov	x25, x0
000000000071e930	str	x20, [sp, #0x30]
000000000071e934	stur	x19, [x29, #-0x60]
000000000071e938	add	x1, sp, #0x30
000000000071e93c	sub	x3, x29, #0x60
000000000071e940	add	x4, sp, #0x28
000000000071e944	mov	x0, x23
000000000071e948	mov	x2, x24
000000000071e94c	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_3mapIiiNS_4lessIiEENS_9allocatorINS_4pairIKiiEEEEEEEENS_19__map_value_compareIS4_SE_NS6_IS4_EELb1EEENS8_ISE_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJOS4_EEENSO_IJEEEEEENS9_INS_15__tree_iteratorISE_PNS_11__tree_nodeISE_PvEElEEbEERKT_DpOT0_
000000000071e950	add	x0, x0, #0x28
000000000071e954	sub	x8, x29, #0x6c
000000000071e958	stur	x8, [x29, #-0x60]
000000000071e95c	sub	x1, x29, #0x6c
000000000071e960	sub	x3, x29, #0x60
000000000071e964	add	x4, sp, #0x28
000000000071e968	mov	x2, x24
000000000071e96c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000071e970	ldr	w1, [x0, #0x20]
000000000071e974	mov	x0, x25
000000000071e978	bl	__ZN11CDXGeometryC1Ei
000000000071e97c	ldr	x0, [sp, #0x8]
000000000071e980	mov	x1, x25
000000000071e984	bl	__ZN9CDXObject8AddChildEPS_
000000000071e988	ldr	w8, [x25, #0x8]
000000000071e98c	ldursw	x9, [x29, #-0x6c]
000000000071e990	ldr	x10, [sp, #0x10]
000000000071e994	ldr	x10, [x10]
000000000071e998	str	w8, [x10, x9, lsl #2]
000000000071e99c	ldur	w1, [x29, #-0x6c]
000000000071e9a0	ldr	x8, [x20]
000000000071e9a4	ldr	x8, [x8, #0x198]
000000000071e9a8	mov	x0, x20
000000000071e9ac	blr	x8
000000000071e9b0	mov	x26, x0
000000000071e9b4	ldr	d0, [x0, #0x70]
000000000071e9b8	str	d0, [x25, #0x140]
000000000071e9bc	mov	w8, #0xffff
000000000071e9c0	strh	w8, [sp, #0x2c]
000000000071e9c4	str	w8, [sp, #0x28]
000000000071e9c8	ldr	w8, [x0, #0x60]
000000000071e9cc	add	w9, w8, #0x7
000000000071e9d0	cmp	w9, #0x6
000000000071e9d4	b.hi	0x71ea20
000000000071e9d8	mov	w8, #0x4
000000000071e9dc	adrp	x12, 590 ; 0x96c000
000000000071e9e0	add	x12, x12, #0x2c8
000000000071e9e4	adr	x10, #16
000000000071e9e8	ldrb	w11, [x12, x9]
000000000071e9ec	add	x10, x10, x11, lsl #2
000000000071e9f0	br	x10
000000000071e9f4	mov	w8, #0x7
000000000071e9f8	str	w8, [x25, #0x138]
000000000071e9fc	add	x27, x26, #0x130
000000000071ea00	b	0x71ea60
000000000071ea04	mov	x27, #0x0
000000000071ea08	mov	w8, #0x3
000000000071ea0c	b	0x71ea5c
000000000071ea10	mov	w8, #0x5
000000000071ea14	str	w8, [x25, #0x138]
000000000071ea18	add	x27, x26, #0x78
000000000071ea1c	b	0x71ea38
000000000071ea20	mov	x27, #0x0
000000000071ea24	mov	w8, #0x8
000000000071ea28	b	0x71ea5c
000000000071ea2c	mov	x27, #0x0
000000000071ea30	mov	w8, #0x6
000000000071ea34	str	w8, [x25, #0x138]
000000000071ea38	strh	wzr, [sp, #0x2c]
000000000071ea3c	mov	w8, #-0x1
000000000071ea40	str	w8, [sp, #0x28]
000000000071ea44	b	0x71ea60
000000000071ea48	mov	x27, #0x0
000000000071ea4c	mov	w8, #0x2
000000000071ea50	b	0x71ea5c
000000000071ea54	mov	x27, #0x0
000000000071ea58	mov	w8, #0x1
000000000071ea5c	str	w8, [x25, #0x138]
000000000071ea60	ldr	x8, [sp, #0x18]
000000000071ea64	ldr	x8, [x8, #0x20]
000000000071ea68	add	x0, x8, #0x178
000000000071ea6c	add	x1, sp, #0x28
000000000071ea70	bl	__ZN13CDXColorTable14FindOrAddColorERK8CDXColor
000000000071ea74	ldr	w8, [x25, #0xf0]
000000000071ea78	orr	w8, w8, #0x10
000000000071ea7c	str	w8, [x25, #0xf0]
000000000071ea80	strh	w0, [x25, #0x5a]
000000000071ea84	cbz	x27, 0x71eba0
000000000071ea88	mov	x0, x27
000000000071ea8c	mov	w1, #-0x1
000000000071ea90	bl	__ZNK5ccSet7NextMemEi
000000000071ea94	add	x26, x25, #0x150
000000000071ea98	add	x28, x25, #0x160
000000000071ea9c	str	w0, [sp, #0x20]
000000000071eaa0	cmn	w0, #0x1
000000000071eaa4	b.eq	0x71ed70
000000000071eaa8	str	x20, [sp, #0x30]
000000000071eaac	stur	x19, [x29, #-0x60]
000000000071eab0	add	x1, sp, #0x30
000000000071eab4	sub	x3, x29, #0x60
000000000071eab8	sub	x4, x29, #0x68
000000000071eabc	mov	x0, x23
000000000071eac0	mov	x2, x24
000000000071eac4	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_3mapIiiNS_4lessIiEENS_9allocatorINS_4pairIKiiEEEEEEEENS_19__map_value_compareIS4_SE_NS6_IS4_EELb1EEENS8_ISE_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJOS4_EEENSO_IJEEEEEENS9_INS_15__tree_iteratorISE_PNS_11__tree_nodeISE_PvEElEEbEERKT_DpOT0_
000000000071eac8	add	x0, x0, #0x28
000000000071eacc	add	x8, sp, #0x20
000000000071ead0	stur	x8, [x29, #-0x60]
000000000071ead4	add	x1, sp, #0x20
000000000071ead8	sub	x3, x29, #0x60
000000000071eadc	sub	x4, x29, #0x68
000000000071eae0	mov	x2, x24
000000000071eae4	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000071eae8	mov	x21, x0
000000000071eaec	ldp	x9, x8, [x25, #0x158]
000000000071eaf0	cmp	x9, x8
000000000071eaf4	b.eq	0x71eb08
000000000071eaf8	ldr	w8, [x21, #0x20]
000000000071eafc	str	w8, [x9], #0x4
000000000071eb00	str	x9, [x25, #0x158]
000000000071eb04	b	0x71eb90
000000000071eb08	ldr	x0, [x26]
000000000071eb0c	sub	x8, x9, x0
000000000071eb10	asr	x22, x8, #2
000000000071eb14	add	x10, x22, #0x1
000000000071eb18	lsr	x11, x10, #62
000000000071eb1c	cbnz	x11, 0x71eda8
000000000071eb20	asr	x11, x8, #1
000000000071eb24	cmp	x11, x10
000000000071eb28	csel	x10, x11, x10, hi
000000000071eb2c	mov	x11, #0x7ffffffffffffffc
000000000071eb30	cmp	x8, x11
000000000071eb34	mov	x8, #0x3fffffffffffffff
000000000071eb38	csel	x1, x10, x8, lo
000000000071eb3c	cbz	x1, 0x71eb54
000000000071eb40	mov	x0, x28
000000000071eb44	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000071eb48	mov	x8, x0
000000000071eb4c	ldp	x0, x9, [x25, #0x150]
000000000071eb50	b	0x71eb58
000000000071eb54	mov	x8, #0x0
000000000071eb58	add	x10, x8, x22, lsl #2
000000000071eb5c	ldr	w12, [x21, #0x20]
000000000071eb60	mov	x11, x10
000000000071eb64	str	w12, [x11], #0x4
000000000071eb68	b	0x71eb74
000000000071eb6c	ldr	w12, [x9, #-0x4]!
000000000071eb70	str	w12, [x10, #-0x4]!
000000000071eb74	cmp	x9, x0
000000000071eb78	b.ne	0x71eb6c
000000000071eb7c	add	x8, x8, x1, lsl #2
000000000071eb80	stp	x10, x11, [x25, #0x150]
000000000071eb84	str	x8, [x25, #0x160]
000000000071eb88	cbz	x0, 0x71eb90
000000000071eb8c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000071eb90	ldr	w1, [sp, #0x20]
; ... (truncated 167 instructions)
```

### `CcToCdx::Execute()`

- **符号原名**：`__ZN7CcToCdx7ExecuteEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：351 行

```asm
0000000000721344	sub	sp, sp, #0xd0
0000000000721348	stp	x24, x23, [sp, #0x90]
000000000072134c	stp	x22, x21, [sp, #0xa0]
0000000000721350	stp	x20, x19, [sp, #0xb0]
0000000000721354	stp	x29, x30, [sp, #0xc0]
0000000000721358	add	x29, sp, #0xc0
000000000072135c	mov	x19, x0
0000000000721360	adrp	x8, 643 ; 0x9a4000
0000000000721364	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000721368	ldr	x8, [x8]
000000000072136c	stur	x8, [x29, #-0x38]
0000000000721370	ldr	x20, [x0, #0x10]
0000000000721374	mov	w0, #0x2b8
0000000000721378	bl	0x889298 ; symbol stub for: __Znwm
000000000072137c	mov	x21, x0
0000000000721380	ldr	w8, [x19, #0x30]
0000000000721384	add	w1, w8, #0x1
0000000000721388	str	w1, [x19, #0x30]
000000000072138c	bl	__ZN11CDXDocumentC1Ei
0000000000721390	str	x21, [x19, #0x20]
0000000000721394	stp	xzr, xzr, [sp, #0x58]
0000000000721398	str	xzr, [sp, #0x68]
000000000072139c	ldr	x1, [x19, #0x18]
00000000007213a0	cbz	x1, 0x72140c
00000000007213a4	mov	x0, sp
00000000007213a8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000007213ac	adrp	x1, 514 ; 0x923000
00000000007213b0	add	x1, x1, #0x965 ; literal pool for: " / "
00000000007213b4	mov	x0, sp
00000000007213b8	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000007213bc	ldp	x21, x8, [x0]
00000000007213c0	stur	x8, [x29, #-0x50]
00000000007213c4	ldur	x8, [x0, #0xf]
00000000007213c8	stur	x8, [x29, #-0x49]
00000000007213cc	ldrb	w22, [x0, #0x17]
00000000007213d0	stp	xzr, xzr, [x0, #0x8]
00000000007213d4	str	xzr, [x0]
00000000007213d8	ldrsb	w8, [sp, #0x6f]
00000000007213dc	tbz	w8, #0x1f, 0x7213e8
00000000007213e0	ldr	x0, [sp, #0x58]
00000000007213e4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007213e8	ldur	x8, [x29, #-0x50]
00000000007213ec	stp	x21, x8, [sp, #0x58]
00000000007213f0	ldur	x8, [x29, #-0x49]
00000000007213f4	stur	x8, [sp, #0x67]
00000000007213f8	strb	w22, [sp, #0x6f]
00000000007213fc	ldrsb	w8, [sp, #0x17]
0000000000721400	tbz	w8, #0x1f, 0x72140c
0000000000721404	ldr	x0, [sp]
0000000000721408	bl	0x889280 ; symbol stub for: __ZdlPv
000000000072140c	add	x0, sp, #0x50
0000000000721410	bl	0x889c4c ; symbol stub for: _time
0000000000721414	add	x0, sp, #0x50
0000000000721418	bl	0x88961c ; symbol stub for: _localtime
000000000072141c	bl	0x88940c ; symbol stub for: _asctime
0000000000721420	mov	x1, x0
0000000000721424	sub	x0, x29, #0x50
0000000000721428	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000072142c	sub	x0, x29, #0x50
0000000000721430	mov	w1, #0x18
0000000000721434	mov	x2, #-0x1
0000000000721438	bl	0x888cc8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
000000000072143c	sub	x0, x29, #0x50
0000000000721440	mov	x1, #0x0
0000000000721444	mov	w2, #0x4
0000000000721448	bl	0x888cc8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
000000000072144c	adrp	x1, 559 ; 0x950000
0000000000721450	add	x1, x1, #0xd7c ; literal pool for: "CS CDX driver "
0000000000721454	add	x0, sp, #0x38
0000000000721458	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000072145c	adrp	x8, 712 ; 0x9e9000
0000000000721460	ldr	x1, [x8, #0x428]
0000000000721464	add	x0, sp, #0x38
0000000000721468	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000072146c	ldr	q0, [x0]
0000000000721470	ldr	x8, [x0, #0x10]
0000000000721474	str	x8, [sp, #0x10]
0000000000721478	str	q0, [sp]
000000000072147c	stp	xzr, xzr, [x0, #0x8]
0000000000721480	str	xzr, [x0]
0000000000721484	ldrb	w8, [sp, #0x17]
0000000000721488	sxtb	w9, w8
000000000072148c	ldp	x10, x11, [sp]
0000000000721490	cmp	w9, #0x0
0000000000721494	mov	x9, sp
0000000000721498	csel	x1, x10, x9, lt
000000000072149c	csel	x2, x11, x8, lt
00000000007214a0	add	x0, sp, #0x58
00000000007214a4	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000007214a8	ldrsb	w8, [sp, #0x17]
00000000007214ac	tbz	w8, #0x1f, 0x7214b8
00000000007214b0	ldr	x0, [sp]
00000000007214b4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007214b8	ldrsb	w8, [sp, #0x4f]
00000000007214bc	tbz	w8, #0x1f, 0x7214c8
00000000007214c0	ldr	x0, [sp, #0x38]
00000000007214c4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007214c8	adrp	x0, 514 ; 0x923000
00000000007214cc	add	x0, x0, #0x965 ; literal pool for: " / "
00000000007214d0	mov	x21, sp
00000000007214d4	mov	x8, sp
00000000007214d8	sub	x1, x29, #0x50
00000000007214dc	bl	0x8891e4 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
00000000007214e0	ldrb	w8, [sp, #0x17]
00000000007214e4	sxtb	w9, w8
00000000007214e8	ldp	x10, x11, [sp]
00000000007214ec	cmp	w9, #0x0
00000000007214f0	csel	x1, x10, x21, lt
00000000007214f4	csel	x2, x11, x8, lt
00000000007214f8	add	x0, sp, #0x58
00000000007214fc	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000721500	ldrsb	w8, [sp, #0x17]
0000000000721504	tbz	w8, #0x1f, 0x721510
0000000000721508	ldr	x0, [sp]
000000000072150c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000721510	ldr	x21, [x19, #0x20]
0000000000721514	mov	x0, sp
0000000000721518	add	x1, sp, #0x58
000000000072151c	bl	__ZN9CDXStringC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000721520	mov	x1, sp
0000000000721524	mov	x0, x21
0000000000721528	bl	__ZN11CDXDocument15CreationProgramERK9CDXString
000000000072152c	ldr	x0, [sp, #0x18]
0000000000721530	cbz	x0, 0x72153c
0000000000721534	str	x0, [sp, #0x20]
0000000000721538	bl	0x889280 ; symbol stub for: __ZdlPv
000000000072153c	ldrsb	w8, [sp, #0x17]
0000000000721540	tbz	w8, #0x1f, 0x72154c
0000000000721544	ldr	x0, [sp]
0000000000721548	bl	0x889280 ; symbol stub for: __ZdlPv
000000000072154c	ldr	x8, [x19, #0x10]
0000000000721550	ldrsb	w9, [x8, #0x2f]
0000000000721554	tbnz	w9, #0x1f, 0x721564
0000000000721558	and	x9, x9, #0xff
000000000072155c	cbnz	x9, 0x72156c
0000000000721560	b	0x7215f4
0000000000721564	ldr	x9, [x8, #0x20]
0000000000721568	cbz	x9, 0x7215f4
000000000072156c	add	x1, x8, #0x18
0000000000721570	mov	x0, sp
0000000000721574	bl	__ZN9CDXStringC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000721578	ldr	x21, [x19, #0x20]
000000000072157c	add	x22, x21, #0x60
0000000000721580	ldrsb	w8, [x21, #0x77]
0000000000721584	tbz	w8, #0x1f, 0x721590
0000000000721588	ldr	x0, [x22]
000000000072158c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000721590	ldr	q0, [sp]
0000000000721594	str	q0, [x22]
0000000000721598	ldr	x8, [sp, #0x10]
000000000072159c	str	x8, [x22, #0x10]
00000000007215a0	strb	wzr, [sp, #0x17]
00000000007215a4	strb	wzr, [sp]
00000000007215a8	mov	x23, x21
00000000007215ac	ldr	x0, [x23, #0x78]!
00000000007215b0	mov	x8, sp
00000000007215b4	add	x22, x8, #0x18
00000000007215b8	cbz	x0, 0x7215cc
00000000007215bc	str	x0, [x21, #0x80]
00000000007215c0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007215c4	stp	xzr, xzr, [x23]
00000000007215c8	str	xzr, [x23, #0x10]
00000000007215cc	ldur	q0, [sp, #0x18]
00000000007215d0	stur	q0, [x21, #0x78]
00000000007215d4	ldr	x8, [sp, #0x28]
00000000007215d8	str	x8, [x21, #0x88]
00000000007215dc	stp	xzr, xzr, [x22]
00000000007215e0	str	xzr, [x22, #0x10]
00000000007215e4	ldrsb	w8, [sp, #0x17]
00000000007215e8	tbz	w8, #0x1f, 0x7215f4
00000000007215ec	ldr	x0, [sp]
00000000007215f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007215f4	ldr	d0, [x19]
00000000007215f8	fcmp	d0, #0.0
00000000007215fc	fmov	d1, #-0.50000000
0000000000721600	fmov	d2, #0.50000000
0000000000721604	fcsel	d1, d2, d1, gt
0000000000721608	fadd	d0, d0, d1
000000000072160c	fcvtzs	w9, d0
0000000000721610	ldr	x8, [x19, #0x20]
0000000000721614	str	w9, [x8, #0x128]
0000000000721618	mov	w9, #0x1
000000000072161c	strb	w9, [x8, #0xfb]
0000000000721620	strb	w9, [x8, #0x100]
0000000000721624	ldr	x9, [x19, #0xc8]
0000000000721628	cbz	x9, 0x721638
000000000072162c	ldrb	w9, [x9, #0x10]
0000000000721630	cmp	w9, #0x0
0000000000721634	cset	w9, ne
0000000000721638	strb	w9, [x8, #0xfc]
000000000072163c	strb	w9, [x8, #0x102]
0000000000721640	ldr	w9, [x8, #0x228]
0000000000721644	mov	w10, #0x200c
0000000000721648	orr	w9, w9, w10
000000000072164c	str	w9, [x8, #0x228]
0000000000721650	add	x0, x8, #0x178
0000000000721654	strh	wzr, [sp, #0x4]
0000000000721658	mov	w8, #0xffff
000000000072165c	str	w8, [sp]
0000000000721660	mov	x1, sp
0000000000721664	bl	__ZN13CDXColorTable14FindOrAddColorERK8CDXColor
0000000000721668	strh	w0, [x19, #0x50]
000000000072166c	ldr	x8, [x19, #0x20]
0000000000721670	add	x0, x8, #0x178
0000000000721674	mov	w8, #0xffff
0000000000721678	strh	w8, [sp, #0x4]
000000000072167c	str	wzr, [sp]
0000000000721680	mov	x1, sp
0000000000721684	bl	__ZN13CDXColorTable14FindOrAddColorERK8CDXColor
0000000000721688	ldr	x8, [x19, #0x20]
000000000072168c	add	x0, x8, #0x178
0000000000721690	strh	wzr, [sp, #0x4]
0000000000721694	mov	w8, #-0x1
0000000000721698	str	w8, [sp]
000000000072169c	mov	x1, sp
00000000007216a0	bl	__ZN13CDXColorTable14FindOrAddColorERK8CDXColor
00000000007216a4	ldr	x8, [x19, #0x20]
00000000007216a8	add	x0, x8, #0x178
00000000007216ac	strh	wzr, [sp, #0x4]
00000000007216b0	mov	w8, #-0x10000
00000000007216b4	str	w8, [sp]
00000000007216b8	mov	x1, sp
00000000007216bc	bl	__ZN13CDXColorTable14FindOrAddColorERK8CDXColor
00000000007216c0	ldr	x8, [x19, #0x20]
00000000007216c4	add	x0, x8, #0x178
00000000007216c8	mov	w8, #0xffff
00000000007216cc	strh	w8, [sp, #0x4]
00000000007216d0	mov	w8, #-0x10000
00000000007216d4	str	w8, [sp]
00000000007216d8	mov	x1, sp
00000000007216dc	bl	__ZN13CDXColorTable14FindOrAddColorERK8CDXColor
00000000007216e0	ldr	x8, [x19, #0x20]
00000000007216e4	add	x0, x8, #0x178
00000000007216e8	mov	w8, #0xffff
00000000007216ec	strh	w8, [sp, #0x4]
00000000007216f0	str	w8, [sp]
00000000007216f4	mov	x1, sp
00000000007216f8	bl	__ZN13CDXColorTable14FindOrAddColorERK8CDXColor
00000000007216fc	ldur	q0, [x19, #0xd8]
0000000000721700	ldur	q1, [x19, #0xe8]
0000000000721704	stp	q0, q1, [sp]
0000000000721708	add	x0, x19, #0x140
000000000072170c	mov	x1, sp
0000000000721710	bl	__ZNK13ccCoordScaler9ScaleRectER8ccRect2D
0000000000721714	ldr	x21, [x19, #0x20]
0000000000721718	ldr	d0, [x19]
000000000072171c	fcvtzs	w1, d0
0000000000721720	mov	x0, sp
0000000000721724	bl	__ZL17CcToCdx_RectangleRK8ccRect2Di
0000000000721728	ldr	w8, [x21, #0x228]
; ... (truncated 101 instructions)
```

### `CcToCdx::CtoX_WriteNonRxn(CDXObject*, ccMolecule const&, ccSet const*, std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>>&, std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>>&, bool, std::__1::vector<int, std::__1::allocator<int>> const*)`

- **符号原名**：`__ZN7CcToCdx16CtoX_WriteNonRxnEP9CDXObjectRK10ccMoleculePK5ccSetRNSt3__13mapIPS3_NS8_6vectorIiNS8_9allocatorIiEEEENS8_4lessISA_EENSC_INS8_4pairIKSA_SE_EEEEEESM_bPKSE_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：349 行

```asm
0000000000720d48	stp	x28, x27, [sp, #-0x60]!
0000000000720d4c	stp	x26, x25, [sp, #0x10]
0000000000720d50	stp	x24, x23, [sp, #0x20]
0000000000720d54	stp	x22, x21, [sp, #0x30]
0000000000720d58	stp	x20, x19, [sp, #0x40]
0000000000720d5c	stp	x29, x30, [sp, #0x50]
0000000000720d60	add	x29, sp, #0x50
0000000000720d64	sub	sp, sp, #0x200
0000000000720d68	str	x7, [sp, #0x10]
0000000000720d6c	str	w6, [sp, #0xc]
0000000000720d70	mov	x24, x5
0000000000720d74	mov	x22, x4
0000000000720d78	mov	x19, x2
0000000000720d7c	mov	x27, x1
0000000000720d80	mov	x21, x0
0000000000720d84	stur	x3, [x29, #-0x70]
0000000000720d88	sub	x0, x29, #0xc8
0000000000720d8c	sub	x2, x29, #0x70
0000000000720d90	mov	x1, x19
0000000000720d94	bl	__ZN19ccDefaultToAllAtomsC1ERK10ccMoleculeRPK5ccSet
0000000000720d98	ldur	x1, [x29, #-0x70]
0000000000720d9c	add	x0, sp, #0x130
0000000000720da0	bl	__ZN5ccSetC1ERKS_
0000000000720da4	str	x19, [sp, #0x80]
0000000000720da8	add	x8, sp, #0x80
0000000000720dac	str	x8, [sp, #0xd8]
0000000000720db0	adrp	x2, 644 ; 0x9a4000
0000000000720db4	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000720db8	add	x1, sp, #0x80
0000000000720dbc	add	x3, sp, #0xd8
0000000000720dc0	add	x4, sp, #0x28
0000000000720dc4	mov	x0, x22
0000000000720dc8	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJOS4_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
0000000000720dcc	mov	x20, x0
0000000000720dd0	ldr	x8, [x19]
0000000000720dd4	ldr	x8, [x8, #0x130]
0000000000720dd8	mov	x0, x19
0000000000720ddc	blr	x8
0000000000720de0	add	x8, x20, #0x28
0000000000720de4	sxtw	x1, w0
0000000000720de8	str	wzr, [sp, #0xd8]
0000000000720dec	add	x2, sp, #0xd8
0000000000720df0	mov	x0, x8
0000000000720df4	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEmRKi
0000000000720df8	str	x19, [sp, #0x80]
0000000000720dfc	add	x8, sp, #0x80
0000000000720e00	str	x8, [sp, #0xd8]
0000000000720e04	adrp	x2, 644 ; 0x9a4000
0000000000720e08	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000720e0c	add	x1, sp, #0x80
0000000000720e10	add	x3, sp, #0xd8
0000000000720e14	add	x4, sp, #0x28
0000000000720e18	mov	x0, x24
0000000000720e1c	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJOS4_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
0000000000720e20	mov	x20, x0
0000000000720e24	ldr	x8, [x19]
0000000000720e28	ldr	x8, [x8, #0x138]
0000000000720e2c	mov	x0, x19
0000000000720e30	blr	x8
0000000000720e34	add	x8, x20, #0x28
0000000000720e38	sxtw	x1, w0
0000000000720e3c	str	wzr, [sp, #0xd8]
0000000000720e40	add	x2, sp, #0xd8
0000000000720e44	mov	x0, x8
0000000000720e48	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEmRKi
0000000000720e4c	add	x8, sp, #0x80
0000000000720e50	mov	x0, x19
0000000000720e54	mov	w1, #0xe8
0000000000720e58	mov	w2, #0x0
0000000000720e5c	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
0000000000720e60	add	x8, sp, #0xd8
0000000000720e64	add	x0, sp, #0x80
0000000000720e68	add	x1, sp, #0x130
0000000000720e6c	bl	__ZNK5ccSetanERKS_
0000000000720e70	add	x0, sp, #0x80
0000000000720e74	bl	__ZN5ccSetD1Ev
0000000000720e78	add	x0, sp, #0xd8
0000000000720e7c	mov	w1, #-0x1
0000000000720e80	bl	__ZNK5ccSet7NextMemEi
0000000000720e84	mov	x26, x0
0000000000720e88	mov	w23, #0x38
0000000000720e8c	cmn	w26, #0x1
0000000000720e90	b.eq	0x720ff0
0000000000720e94	mov	x0, x19
0000000000720e98	mov	w1, #0x20
0000000000720e9c	mov	w2, #0x10
0000000000720ea0	mov	w3, #0x0
0000000000720ea4	mov	x4, #0x0
0000000000720ea8	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
0000000000720eac	ldr	x8, [x0, #0x38]
0000000000720eb0	smull	x9, w26, w23
0000000000720eb4	ldr	w8, [x8, x9]
0000000000720eb8	cbnz	w8, 0x720fdc
0000000000720ebc	mov	x20, x27
0000000000720ec0	ldr	w8, [sp, #0xc]
0000000000720ec4	cbz	w8, 0x720ef0
0000000000720ec8	mov	w0, #0x158
0000000000720ecc	bl	0x889298 ; symbol stub for: __Znwm
0000000000720ed0	mov	x20, x0
0000000000720ed4	ldr	w8, [x21, #0x30]
0000000000720ed8	add	w1, w8, #0x1
0000000000720edc	str	w1, [x21, #0x30]
0000000000720ee0	bl	__ZN8CDXGroupC1Ei
0000000000720ee4	mov	x0, x27
0000000000720ee8	mov	x1, x20
0000000000720eec	bl	__ZN9CDXObject8AddChildEPS_
0000000000720ef0	ldr	x8, [x19]
0000000000720ef4	ldr	x8, [x8, #0x198]
0000000000720ef8	mov	x0, x19
0000000000720efc	mov	x1, x26
0000000000720f00	blr	x8
0000000000720f04	bl	__ZNK6ccAtom8GetLabelEv
0000000000720f08	mov	x1, x0
0000000000720f0c	add	x0, sp, #0x80
0000000000720f10	bl	__ZN9CDXStringC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000720f14	mov	w0, #0x1b8
0000000000720f18	bl	0x889298 ; symbol stub for: __Znwm
0000000000720f1c	mov	x28, x0
0000000000720f20	ldr	w8, [x21, #0x30]
0000000000720f24	add	w25, w8, #0x1
0000000000720f28	str	w25, [x21, #0x30]
0000000000720f2c	add	x0, sp, #0x28
0000000000720f30	adrp	x1, 501 ; 0x915000
0000000000720f34	add	x1, x1, #0x2f9 ; literal pool for: ""
0000000000720f38	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000720f3c	add	x2, sp, #0x28
0000000000720f40	mov	x0, x28
0000000000720f44	mov	x1, x25
0000000000720f48	bl	__ZN7CDXTextC1EiRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000720f4c	ldrsb	w8, [sp, #0x3f]
0000000000720f50	tbz	w8, #0x1f, 0x720f5c
0000000000720f54	ldr	x0, [sp, #0x28]
0000000000720f58	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000720f5c	add	x1, sp, #0x80
0000000000720f60	mov	x0, x28
0000000000720f64	bl	__ZN7CDXText7SetTextERK9CDXString
0000000000720f68	mov	x0, x20
0000000000720f6c	mov	x1, x28
0000000000720f70	bl	__ZN9CDXObject8AddChildEPS_
0000000000720f74	ldr	w20, [x28, #0x8]
0000000000720f78	stur	x19, [x29, #-0x60]
0000000000720f7c	sub	x8, x29, #0x60
0000000000720f80	str	x8, [sp, #0x28]
0000000000720f84	sub	x1, x29, #0x60
0000000000720f88	add	x3, sp, #0x28
0000000000720f8c	add	x4, sp, #0x20
0000000000720f90	mov	x0, x22
0000000000720f94	adrp	x2, 644 ; 0x9a4000
0000000000720f98	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000720f9c	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJOS4_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
0000000000720fa0	sxtw	x8, w26
0000000000720fa4	ldr	x9, [x0, #0x28]
0000000000720fa8	str	w20, [x9, x8, lsl #2]
0000000000720fac	add	x0, sp, #0x130
0000000000720fb0	mov	x1, x26
0000000000720fb4	mov	w2, #0x0
0000000000720fb8	bl	__ZN5ccSet6SetMemEib
0000000000720fbc	ldr	x0, [sp, #0x98]
0000000000720fc0	cbz	x0, 0x720fcc
0000000000720fc4	str	x0, [sp, #0xa0]
0000000000720fc8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000720fcc	ldrsb	w8, [sp, #0x97]
0000000000720fd0	tbz	w8, #0x1f, 0x720fdc
0000000000720fd4	ldr	x0, [sp, #0x80]
0000000000720fd8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000720fdc	add	x0, sp, #0xd8
0000000000720fe0	mov	x1, x26
0000000000720fe4	bl	__ZNK5ccSet7NextMemEi
0000000000720fe8	mov	x26, x0
0000000000720fec	b	0x720e8c
0000000000720ff0	ldr	w8, [sp, #0x180]
0000000000720ff4	cmn	w8, #0x1
0000000000720ff8	b.eq	0x72112c
0000000000720ffc	add	x23, sp, #0x20
0000000000721000	adrp	x25, 643 ; 0x9a4000
0000000000721004	ldr	x25, [x25, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000721008	add	x28, sp, #0x18
000000000072100c	mov	x0, x19
0000000000721010	mov	w1, #0x20
0000000000721014	mov	w2, #0x10
0000000000721018	mov	w3, #0x0
000000000072101c	mov	x4, #0x0
0000000000721020	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
0000000000721024	mov	x20, x0
0000000000721028	add	x0, sp, #0x130
000000000072102c	mov	w1, #-0x1
0000000000721030	bl	__ZNK5ccSet7NextMemEi
0000000000721034	mov	x1, x0
0000000000721038	add	x8, sp, #0x80
000000000072103c	mov	x0, x20
0000000000721040	mov	x2, #0x0
0000000000721044	bl	__ZNK5ccAdj20Path_AA_WithAltNodesEiPK5ccSet
0000000000721048	mov	x0, x19
000000000072104c	mov	w1, #0x20
0000000000721050	mov	w2, #0x10
0000000000721054	mov	w3, #0x0
0000000000721058	mov	x4, #0x0
000000000072105c	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
0000000000721060	add	x8, sp, #0x28
0000000000721064	add	x1, sp, #0x80
0000000000721068	bl	__ZNK5ccAdj12JoiningBondsERK5ccSet
000000000072106c	add	x0, sp, #0x130
0000000000721070	add	x1, sp, #0x80
0000000000721074	bl	__ZN5ccSetmIERKS_
0000000000721078	mov	w0, #0x158
000000000072107c	bl	0x889298 ; symbol stub for: __Znwm
0000000000721080	mov	x20, x0
0000000000721084	ldr	w8, [x21, #0x30]
0000000000721088	add	w1, w8, #0x1
000000000072108c	str	w1, [x21, #0x30]
0000000000721090	bl	__ZN11CDXFragmentC1Ei
0000000000721094	mov	x0, x27
0000000000721098	mov	x1, x20
000000000072109c	bl	__ZN9CDXObject8AddChildEPS_
00000000007210a0	str	x19, [sp, #0x20]
00000000007210a4	stur	x23, [x29, #-0x60]
00000000007210a8	add	x1, sp, #0x20
00000000007210ac	sub	x3, x29, #0x60
00000000007210b0	add	x4, sp, #0x18
00000000007210b4	mov	x0, x22
00000000007210b8	mov	x2, x25
00000000007210bc	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJOS4_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
00000000007210c0	mov	x26, x0
00000000007210c4	str	x19, [sp, #0x18]
00000000007210c8	stur	x28, [x29, #-0x60]
00000000007210cc	add	x1, sp, #0x18
00000000007210d0	sub	x3, x29, #0x60
00000000007210d4	sub	x4, x29, #0x68
00000000007210d8	mov	x0, x24
00000000007210dc	mov	x2, x25
00000000007210e0	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJOS4_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
00000000007210e4	add	x5, x26, #0x28
00000000007210e8	add	x6, x0, #0x28
00000000007210ec	add	x3, sp, #0x80
00000000007210f0	add	x4, sp, #0x28
00000000007210f4	mov	x0, x21
00000000007210f8	mov	x1, x20
00000000007210fc	mov	x2, x19
0000000000721100	ldr	x7, [sp, #0x10]
0000000000721104	bl	__ZN7CcToCdx18CtoX_WriteFragmentEP9CDXObjectRK10ccMoleculeRK5ccSetS7_RNSt3__16vectorIiNS8_9allocatorIiEEEESD_PKSC_
0000000000721108	mov	x1, x20
000000000072110c	bl	__ZN7CcToCdx26CtoX_RemoveFragmentIfEmptyEP9CDXObject
0000000000721110	add	x0, sp, #0x28
0000000000721114	bl	__ZN5ccSetD1Ev
0000000000721118	add	x0, sp, #0x80
000000000072111c	bl	__ZN5ccSetD1Ev
0000000000721120	ldr	w8, [sp, #0x180]
0000000000721124	cmn	w8, #0x1
0000000000721128	b.ne	0x72100c
000000000072112c	str	x19, [sp, #0x28]
; ... (truncated 99 instructions)
```

### `CcToCdx::CtoX_WriteSuperatom(CDXGraphicObject*, ccSuperatom const&)`

- **符号原名**：`__ZN7CcToCdx19CtoX_WriteSuperatomEP16CDXGraphicObjectRK11ccSuperatom`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：275 行

```asm
000000000071e1c0	sub	sp, sp, #0x190
000000000071e1c4	stp	x28, x27, [sp, #0x130]
000000000071e1c8	stp	x26, x25, [sp, #0x140]
000000000071e1cc	stp	x24, x23, [sp, #0x150]
000000000071e1d0	stp	x22, x21, [sp, #0x160]
000000000071e1d4	stp	x20, x19, [sp, #0x170]
000000000071e1d8	stp	x29, x30, [sp, #0x180]
000000000071e1dc	add	x29, sp, #0x180
000000000071e1e0	mov	x19, x2
000000000071e1e4	str	x1, [sp]
000000000071e1e8	mov	x20, x0
000000000071e1ec	stp	xzr, xzr, [x29, #-0x70]
000000000071e1f0	stur	xzr, [x29, #-0x60]
000000000071e1f4	ldp	x8, x9, [x2, #0x180]
000000000071e1f8	sub	x9, x9, x8
000000000071e1fc	lsr	x9, x9, #2
000000000071e200	mov	w23, #0xaaab
000000000071e204	movk	w23, #0xaaaa, lsl #16
000000000071e208	mul	w9, w9, w23
000000000071e20c	cmp	w9, #0x1
000000000071e210	b.lt	0x71e2ec
000000000071e214	mov	x24, #0x0
000000000071e218	sub	x9, x29, #0x70
000000000071e21c	add	x22, x9, #0x10
000000000071e220	mov	w25, #0xc
000000000071e224	mov	x26, #0x7ffffffffffffffc
000000000071e228	mov	x27, #0x3fffffffffffffff
000000000071e22c	madd	x8, x24, x25, x8
000000000071e230	add	x28, x8, #0x4
000000000071e234	ldp	x9, x8, [x29, #-0x68]
000000000071e238	cmp	x9, x8
000000000071e23c	b.eq	0x71e250
000000000071e240	ldr	w8, [x28]
000000000071e244	str	w8, [x9], #0x4
000000000071e248	stur	x9, [x29, #-0x68]
000000000071e24c	b	0x71e2d0
000000000071e250	ldur	x0, [x29, #-0x70]
000000000071e254	sub	x8, x9, x0
000000000071e258	asr	x21, x8, #2
000000000071e25c	add	x10, x21, #0x1
000000000071e260	lsr	x11, x10, #62
000000000071e264	cbnz	x11, 0x71e554
000000000071e268	asr	x11, x8, #1
000000000071e26c	cmp	x11, x10
000000000071e270	csel	x10, x11, x10, hi
000000000071e274	cmp	x8, x26
000000000071e278	csel	x1, x10, x27, lo
000000000071e27c	cbz	x1, 0x71e294
000000000071e280	mov	x0, x22
000000000071e284	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000071e288	mov	x8, x0
000000000071e28c	ldp	x0, x9, [x29, #-0x70]
000000000071e290	b	0x71e298
000000000071e294	mov	x8, #0x0
000000000071e298	add	x10, x8, x21, lsl #2
000000000071e29c	ldr	w12, [x28]
000000000071e2a0	mov	x11, x10
000000000071e2a4	str	w12, [x11], #0x4
000000000071e2a8	cmp	x9, x0
000000000071e2ac	b.eq	0x71e2bc
000000000071e2b0	ldr	w12, [x9, #-0x4]!
000000000071e2b4	str	w12, [x10, #-0x4]!
000000000071e2b8	b	0x71e2a8
000000000071e2bc	add	x8, x8, x1, lsl #2
000000000071e2c0	stp	x10, x11, [x29, #-0x70]
000000000071e2c4	stur	x8, [x29, #-0x60]
000000000071e2c8	cbz	x0, 0x71e2d0
000000000071e2cc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000071e2d0	add	x24, x24, #0x1
000000000071e2d4	ldp	x8, x9, [x19, #0x180]
000000000071e2d8	sub	x9, x9, x8
000000000071e2dc	lsr	x9, x9, #2
000000000071e2e0	mul	w9, w9, w23
000000000071e2e4	cmp	x24, w9, sxtw
000000000071e2e8	b.lt	0x71e22c
000000000071e2ec	add	x22, x20, #0x58
000000000071e2f0	stur	x22, [x29, #-0x98]
000000000071e2f4	sub	x8, x29, #0x98
000000000071e2f8	add	x0, x8, #0x8
000000000071e2fc	mov	x1, x22
000000000071e300	bl	__ZNSt3__13mapIPK10ccMoleculeNS0_IiiNS_4lessIiEENS_9allocatorINS_4pairIKiiEEEEEENS4_IS3_EENS6_INS7_IKS3_SB_EEEEEC2B8ue170006ERKSG_
000000000071e304	mov	w8, #0x1
000000000071e308	sturb	w8, [x29, #-0x78]
000000000071e30c	mov	x21, x20
000000000071e310	ldr	x1, [x21, #0x60]!
000000000071e314	mov	x0, x22
000000000071e318	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_3mapIiiNS_4lessIiEENS_9allocatorINS_4pairIKiiEEEEEEEENS_19__map_value_compareIS4_SE_NS6_IS4_EELb1EEENS8_ISE_EEE7destroyEPNS_11__tree_nodeISE_PvEE
000000000071e31c	stp	x21, xzr, [x21, #-0x8]
000000000071e320	str	xzr, [x21, #0x8]
000000000071e324	stp	xzr, xzr, [x29, #-0xb0]
000000000071e328	stur	xzr, [x29, #-0xa0]
000000000071e32c	ldr	x8, [x19, #0x60]!
000000000071e330	ldr	x8, [x8, #0x130]
000000000071e334	mov	x0, x19
000000000071e338	blr	x8
000000000071e33c	sxtw	x1, w0
000000000071e340	sub	x0, x29, #0xb0
000000000071e344	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEm
000000000071e348	stp	xzr, xzr, [sp, #0xb8]
000000000071e34c	str	xzr, [sp, #0xc8]
000000000071e350	ldr	x8, [x19]
000000000071e354	ldr	x8, [x8, #0x138]
000000000071e358	mov	x0, x19
000000000071e35c	blr	x8
000000000071e360	sxtw	x1, w0
000000000071e364	add	x0, sp, #0xb8
000000000071e368	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEm
000000000071e36c	ldr	x8, [x19]
000000000071e370	ldr	x8, [x8, #0x130]
000000000071e374	mov	x0, x19
000000000071e378	blr	x8
000000000071e37c	mov	x1, x0
000000000071e380	add	x0, sp, #0x60
000000000071e384	bl	__ZN5ccSetC1Ei
000000000071e388	add	x0, sp, #0x60
000000000071e38c	mov	w1, #-0x1
000000000071e390	bl	__ZN5ccSet4FillEi
000000000071e394	ldr	x8, [x19]
000000000071e398	ldr	x8, [x8, #0x138]
000000000071e39c	mov	x0, x19
000000000071e3a0	blr	x8
000000000071e3a4	mov	x1, x0
000000000071e3a8	add	x0, sp, #0x8
000000000071e3ac	bl	__ZN5ccSetC1Ei
000000000071e3b0	add	x0, sp, #0x8
000000000071e3b4	mov	w1, #-0x1
000000000071e3b8	bl	__ZN5ccSet4FillEi
000000000071e3bc	mov	w0, #0x158
000000000071e3c0	bl	0x889298 ; symbol stub for: __Znwm
000000000071e3c4	mov	x22, x0
000000000071e3c8	ldr	w8, [x20, #0x30]
000000000071e3cc	add	w1, w8, #0x1
000000000071e3d0	str	w1, [x20, #0x30]
000000000071e3d4	bl	__ZN11CDXFragmentC1Ei
000000000071e3d8	ldr	x0, [sp]
000000000071e3dc	mov	x1, x22
000000000071e3e0	bl	__ZN9CDXObject8AddChildEPS_
000000000071e3e4	add	x3, sp, #0x60
000000000071e3e8	add	x4, sp, #0x8
000000000071e3ec	sub	x5, x29, #0xb0
000000000071e3f0	add	x6, sp, #0xb8
000000000071e3f4	sub	x7, x29, #0x70
000000000071e3f8	mov	x0, x20
000000000071e3fc	mov	x1, x22
000000000071e400	mov	x2, x19
000000000071e404	bl	__ZN7CcToCdx18CtoX_WriteFragmentEP9CDXObjectRK10ccMoleculeRK5ccSetS7_RNSt3__16vectorIiNS8_9allocatorIiEEEESD_PKSC_
000000000071e408	ldp	x21, x8, [x29, #-0x70]
000000000071e40c	sub	x9, x8, x21
000000000071e410	cmp	x9, #0x5
000000000071e414	b.lo	0x71e4e4
000000000071e418	cmp	x21, x8
000000000071e41c	b.eq	0x71e4e4
000000000071e420	add	x19, x22, #0x138
000000000071e424	add	x20, x22, #0x148
000000000071e428	mov	x23, #0x7ffffffffffffffc
000000000071e42c	mov	x24, #0x3fffffffffffffff
000000000071e430	ldrsw	x25, [x21]
000000000071e434	ldur	x26, [x29, #-0xb0]
000000000071e438	ldp	x9, x8, [x22, #0x140]
000000000071e43c	cmp	x9, x8
000000000071e440	b.eq	0x71e454
000000000071e444	ldr	w8, [x26, x25, lsl #2]
000000000071e448	str	w8, [x9], #0x4
000000000071e44c	str	x9, [x22, #0x140]
000000000071e450	b	0x71e4d4
000000000071e454	ldr	x0, [x19]
000000000071e458	sub	x8, x9, x0
000000000071e45c	asr	x27, x8, #2
000000000071e460	add	x10, x27, #0x1
000000000071e464	lsr	x11, x10, #62
000000000071e468	cbnz	x11, 0x71e560
000000000071e46c	asr	x11, x8, #1
000000000071e470	cmp	x11, x10
000000000071e474	csel	x10, x11, x10, hi
000000000071e478	cmp	x8, x23
000000000071e47c	csel	x1, x10, x24, lo
000000000071e480	cbz	x1, 0x71e498
000000000071e484	mov	x0, x20
000000000071e488	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000071e48c	mov	x8, x0
000000000071e490	ldp	x0, x9, [x22, #0x138]
000000000071e494	b	0x71e49c
000000000071e498	mov	x8, #0x0
000000000071e49c	add	x10, x8, x27, lsl #2
000000000071e4a0	ldr	w12, [x26, x25, lsl #2]
000000000071e4a4	mov	x11, x10
000000000071e4a8	str	w12, [x11], #0x4
000000000071e4ac	cmp	x9, x0
000000000071e4b0	b.eq	0x71e4c0
000000000071e4b4	ldr	w12, [x9, #-0x4]!
000000000071e4b8	str	w12, [x10, #-0x4]!
000000000071e4bc	b	0x71e4ac
000000000071e4c0	add	x8, x8, x1, lsl #2
000000000071e4c4	stp	x10, x11, [x22, #0x138]
000000000071e4c8	str	x8, [x22, #0x148]
000000000071e4cc	cbz	x0, 0x71e4d4
000000000071e4d0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000071e4d4	add	x21, x21, #0x4
000000000071e4d8	ldur	x8, [x29, #-0x68]
000000000071e4dc	cmp	x21, x8
000000000071e4e0	b.ne	0x71e430
000000000071e4e4	mov	x1, x22
000000000071e4e8	bl	__ZN7CcToCdx26CtoX_RemoveFragmentIfEmptyEP9CDXObject
000000000071e4ec	add	x0, sp, #0x8
000000000071e4f0	bl	__ZN5ccSetD1Ev
000000000071e4f4	add	x0, sp, #0x60
000000000071e4f8	bl	__ZN5ccSetD1Ev
000000000071e4fc	ldr	x0, [sp, #0xb8]
000000000071e500	cbz	x0, 0x71e50c
000000000071e504	str	x0, [sp, #0xc0]
000000000071e508	bl	0x889280 ; symbol stub for: __ZdlPv
000000000071e50c	ldur	x0, [x29, #-0xb0]
000000000071e510	cbz	x0, 0x71e51c
000000000071e514	stur	x0, [x29, #-0xa8]
000000000071e518	bl	0x889280 ; symbol stub for: __ZdlPv
000000000071e51c	sub	x0, x29, #0x98
000000000071e520	bl	__ZN2cs14SaveAndRestoreINSt3__13mapIPK10ccMoleculeNS2_IiiNS1_4lessIiEENS1_9allocatorINS1_4pairIKiiEEEEEENS6_IS5_EENS8_INS9_IKS5_SD_EEEEEEED2Ev
000000000071e524	ldur	x0, [x29, #-0x70]
000000000071e528	cbz	x0, 0x71e534
000000000071e52c	stur	x0, [x29, #-0x68]
000000000071e530	bl	0x889280 ; symbol stub for: __ZdlPv
000000000071e534	ldp	x29, x30, [sp, #0x180]
000000000071e538	ldp	x20, x19, [sp, #0x170]
000000000071e53c	ldp	x22, x21, [sp, #0x160]
000000000071e540	ldp	x24, x23, [sp, #0x150]
000000000071e544	ldp	x26, x25, [sp, #0x140]
000000000071e548	ldp	x28, x27, [sp, #0x130]
000000000071e54c	add	sp, sp, #0x190
000000000071e550	ret
000000000071e554	sub	x0, x29, #0x70
000000000071e558	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
000000000071e55c	b	0x71e568
000000000071e560	mov	x0, x19
000000000071e564	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
000000000071e568	brk	#0x1
000000000071e56c	mov	x19, x0
000000000071e570	mov	x0, x22
000000000071e574	bl	0x889280 ; symbol stub for: __ZdlPv
000000000071e578	b	0x71e5b4
000000000071e57c	b	0x71e5b0
000000000071e580	b	0x71e588
000000000071e584	b	0x71e5f0
000000000071e588	mov	x19, x0
000000000071e58c	b	0x71e5bc
000000000071e590	b	0x71e594
000000000071e594	mov	x19, x0
000000000071e598	b	0x71e5c4
000000000071e59c	mov	x19, x0
000000000071e5a0	b	0x71e5d4
000000000071e5a4	b	0x71e5b0
; ... (truncated 25 instructions)
```

### `CcToCdx::CtoX_MakeAlternativeGroup(ccMolecule const&, int, CDXNode*, CDXString const&)`

- **符号原名**：`__ZN7CcToCdx25CtoX_MakeAlternativeGroupERK10ccMoleculeiP7CDXNodeRK9CDXString`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：239 行

```asm
000000000071dcdc	sub	sp, sp, #0xc0
000000000071dce0	stp	x28, x27, [sp, #0x60]
000000000071dce4	stp	x26, x25, [sp, #0x70]
000000000071dce8	stp	x24, x23, [sp, #0x80]
000000000071dcec	stp	x22, x21, [sp, #0x90]
000000000071dcf0	stp	x20, x19, [sp, #0xa0]
000000000071dcf4	stp	x29, x30, [sp, #0xb0]
000000000071dcf8	add	x29, sp, #0xb0
000000000071dcfc	mov	x27, x4
000000000071dd00	mov	x19, x3
000000000071dd04	mov	x24, x2
000000000071dd08	mov	x26, x1
000000000071dd0c	mov	x20, x0
000000000071dd10	ldr	x8, [x1]
000000000071dd14	ldr	x8, [x8, #0x198]
000000000071dd18	mov	x0, x1
000000000071dd1c	mov	x1, x2
000000000071dd20	blr	x8
000000000071dd24	bl	__ZNK6ccAtom8GetLabelEv
000000000071dd28	mov	x21, x0
000000000071dd2c	ldrsb	w8, [x0, #0x17]
000000000071dd30	ldr	x9, [x0]
000000000071dd34	cmp	w8, #0x0
000000000071dd38	csel	x8, x9, x0, lt
000000000071dd3c	ldrb	w25, [x8]
000000000071dd40	ldr	x8, [x26, #0xd0]
000000000071dd44	cmp	x8, #0x0
000000000071dd48	csel	x0, x26, x8, eq
000000000071dd4c	bl	__ZN20ccMoleculeOrReaction14GetRGroupTableEv
000000000071dd50	mov	x22, x0
000000000071dd54	mov	x1, x21
000000000071dd58	bl	__ZNK13ccRGroupTable15LabelToInternalERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000071dd5c	sxtw	x23, w0
000000000071dd60	ldr	x22, [x22]
000000000071dd64	cmp	w25, #0x5b
000000000071dd68	b.ne	0x71dde4
000000000071dd6c	mov	w8, #0x8
000000000071dd70	str	w8, [x19, #0x13c]
000000000071dd74	mov	w8, #0x50
000000000071dd78	smaddl	x21, w23, w8, x22
000000000071dd7c	ldr	x8, [x21, #0x8]!
000000000071dd80	mov	x22, x21
000000000071dd84	ldr	x9, [x22, #0x8]!
000000000071dd88	sub	x9, x9, x8
000000000071dd8c	lsr	x9, x9, #3
000000000071dd90	mov	w23, #0xfafb
000000000071dd94	movk	w23, #0xfafa, lsl #16
000000000071dd98	mul	w9, w9, w23
000000000071dd9c	cmp	w9, #0x1
000000000071dda0	b.lt	0x71de14
000000000071dda4	mov	x24, #0x0
000000000071dda8	mov	x25, #0x0
000000000071ddac	add	x2, x8, x24
000000000071ddb0	mov	x0, x20
000000000071ddb4	mov	x1, x19
000000000071ddb8	bl	__ZN7CcToCdx19CtoX_WriteSuperatomEP16CDXGraphicObjectRK11ccSuperatom
000000000071ddbc	add	x25, x25, #0x1
000000000071ddc0	ldr	x9, [x22]
000000000071ddc4	ldr	x8, [x21]
000000000071ddc8	sub	x9, x9, x8
000000000071ddcc	lsr	x9, x9, #3
000000000071ddd0	mul	w9, w9, w23
000000000071ddd4	add	x24, x24, #0x198
000000000071ddd8	cmp	x25, w9, sxtw
000000000071dddc	b.lt	0x71ddac
000000000071dde0	b	0x71de14
000000000071dde4	add	x25, x20, #0x70
000000000071dde8	mov	x0, x25
000000000071ddec	mov	x1, x21
000000000071ddf0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEP24CDXNamedAlternativeGroupEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE4findIS7_EENS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEERKT_
000000000071ddf4	add	x8, x20, #0x78
000000000071ddf8	cmp	x8, x0
000000000071ddfc	b.eq	0x71de34
000000000071de00	ldr	x8, [x0, #0x38]
000000000071de04	ldr	w8, [x8, #0x8]
000000000071de08	str	w8, [x19, #0x178]
000000000071de0c	mov	w8, #0x9
000000000071de10	str	w8, [x19, #0x13c]
000000000071de14	ldp	x29, x30, [sp, #0xb0]
000000000071de18	ldp	x20, x19, [sp, #0xa0]
000000000071de1c	ldp	x22, x21, [sp, #0x90]
000000000071de20	ldp	x24, x23, [sp, #0x80]
000000000071de24	ldp	x26, x25, [sp, #0x70]
000000000071de28	ldp	x28, x27, [sp, #0x60]
000000000071de2c	add	sp, sp, #0xc0
000000000071de30	ret
000000000071de34	mov	w8, #0x50
000000000071de38	smaddl	x28, w23, w8, x22
000000000071de3c	ldr	x8, [x28, #0x8]!
000000000071de40	mov	x22, x28
000000000071de44	ldr	x9, [x22, #0x8]!
000000000071de48	sub	x8, x9, x8
000000000071de4c	lsr	x8, x8, #3
000000000071de50	mov	w9, #0xfafb
000000000071de54	movk	w9, #0xfafa, lsl #16
000000000071de58	mul	w8, w8, w9
000000000071de5c	cbz	w8, 0x71df08
000000000071de60	str	x25, [sp, #0x10]
000000000071de64	ldr	w23, [x20, #0x30]
000000000071de68	add	w8, w23, #0x1
000000000071de6c	str	w8, [x20, #0x30]
000000000071de70	mov	w0, #0x160
000000000071de74	bl	0x889298 ; symbol stub for: __Znwm
000000000071de78	mov	x25, x0
000000000071de7c	str	w23, [sp, #0xc]
000000000071de80	mov	x1, x23
000000000071de84	bl	__ZN24CDXNamedAlternativeGroupC1Ei
000000000071de88	ldr	x0, [x20, #0x28]
000000000071de8c	mov	x1, x25
000000000071de90	bl	__ZN9CDXObject8AddChildEPS_
000000000071de94	mov	w0, #0x1b8
000000000071de98	bl	0x889298 ; symbol stub for: __Znwm
000000000071de9c	str	x0, [sp, #0x18]
000000000071dea0	ldr	w23, [x20, #0x30]
000000000071dea4	add	w8, w23, #0x1
000000000071dea8	str	w8, [x20, #0x30]
000000000071deac	adrp	x1, 504 ; 0x915000
000000000071deb0	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000071deb4	add	x0, sp, #0x20
000000000071deb8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000071debc	add	x2, sp, #0x20
000000000071dec0	ldr	x0, [sp, #0x18]
000000000071dec4	mov	x1, x23
000000000071dec8	bl	__ZN7CDXTextC1EiRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000071decc	ldrsb	w8, [sp, #0x37]
000000000071ded0	tbz	w8, #0x1f, 0x71dedc
000000000071ded4	ldr	x0, [sp, #0x20]
000000000071ded8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000071dedc	mov	x0, x25
000000000071dee0	ldr	x23, [sp, #0x18]
000000000071dee4	mov	x1, x23
000000000071dee8	bl	__ZN9CDXObject8AddChildEPS_
000000000071deec	ldrsb	w8, [x27, #0x17]
000000000071def0	tbnz	w8, #0x1f, 0x71df10
000000000071def4	ldr	q0, [x27]
000000000071def8	str	q0, [sp, #0x20]
000000000071defc	ldr	x8, [x27, #0x10]
000000000071df00	str	x8, [sp, #0x30]
000000000071df04	b	0x71df1c
000000000071df08	mov	w8, #0x7
000000000071df0c	b	0x71de10
000000000071df10	ldp	x1, x2, [x27]
000000000071df14	add	x0, sp, #0x20
000000000071df18	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000071df1c	add	x8, sp, #0x20
000000000071df20	add	x0, x8, #0x18
000000000071df24	stp	xzr, xzr, [sp, #0x38]
000000000071df28	str	xzr, [sp, #0x48]
000000000071df2c	ldp	x1, x2, [x27, #0x18]
000000000071df30	sub	x8, x2, x1
000000000071df34	asr	x8, x8, #1
000000000071df38	mov	x9, #0x6db7
000000000071df3c	movk	x9, #0xb6db, lsl #16
000000000071df40	movk	x9, #0xdb6d, lsl #32
000000000071df44	movk	x9, #0x6db6, lsl #48
000000000071df48	mul	x3, x8, x9
000000000071df4c	bl	__ZNSt3__16vectorI8CDXStyleNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
000000000071df50	add	x1, sp, #0x20
000000000071df54	mov	x0, x23
000000000071df58	bl	__ZN7CDXText7SetTextERK9CDXString
000000000071df5c	mov	x0, x26
000000000071df60	mov	w1, #0x20
000000000071df64	mov	w2, #0x10
000000000071df68	mov	w3, #0x0
000000000071df6c	mov	x4, #0x0
000000000071df70	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000071df74	ldr	x8, [x0, #0x38]
000000000071df78	mov	w9, #0x38
000000000071df7c	smull	x9, w24, w9
000000000071df80	ldr	w8, [x8, x9]
000000000071df84	strh	w8, [x25, #0x158]
000000000071df88	ldr	x9, [x22]
000000000071df8c	ldr	x8, [x28]
000000000071df90	sub	x9, x9, x8
000000000071df94	lsr	x9, x9, #3
000000000071df98	mov	w23, #0xfafb
000000000071df9c	movk	w23, #0xfafa, lsl #16
000000000071dfa0	mul	w9, w9, w23
000000000071dfa4	cmp	w9, #0x1
000000000071dfa8	b.lt	0x71dfe8
000000000071dfac	mov	x24, #0x0
000000000071dfb0	mov	x26, #0x0
000000000071dfb4	add	x2, x8, x24
000000000071dfb8	mov	x0, x20
000000000071dfbc	mov	x1, x25
000000000071dfc0	bl	__ZN7CcToCdx19CtoX_WriteSuperatomEP16CDXGraphicObjectRK11ccSuperatom
000000000071dfc4	add	x26, x26, #0x1
000000000071dfc8	ldr	x9, [x22]
000000000071dfcc	ldr	x8, [x28]
000000000071dfd0	sub	x9, x9, x8
000000000071dfd4	lsr	x9, x9, #3
000000000071dfd8	mul	w9, w9, w23
000000000071dfdc	add	x24, x24, #0x198
000000000071dfe0	cmp	x26, w9, sxtw
000000000071dfe4	b.lt	0x71dfb4
000000000071dfe8	str	x21, [sp, #0x58]
000000000071dfec	adrp	x2, 647 ; 0x9a4000
000000000071dff0	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000071dff4	add	x3, sp, #0x58
000000000071dff8	add	x4, sp, #0x50
000000000071dffc	ldr	x0, [sp, #0x10]
000000000071e000	mov	x1, x21
000000000071e004	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEP24CDXNamedAlternativeGroupEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSL_IJEEEEEENS_4pairINS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
000000000071e008	str	x25, [x0, #0x38]
000000000071e00c	ldr	w8, [sp, #0xc]
000000000071e010	str	w8, [x19, #0x178]
000000000071e014	ldr	x0, [sp, #0x38]
000000000071e018	cbz	x0, 0x71e024
000000000071e01c	str	x0, [sp, #0x40]
000000000071e020	bl	0x889280 ; symbol stub for: __ZdlPv
000000000071e024	ldrsb	w8, [sp, #0x37]
000000000071e028	tbz	w8, #0x1f, 0x71de0c
000000000071e02c	ldr	x0, [sp, #0x20]
000000000071e030	bl	0x889280 ; symbol stub for: __ZdlPv
000000000071e034	b	0x71de0c
000000000071e038	mov	x19, x0
000000000071e03c	ldrsb	w8, [sp, #0x37]
000000000071e040	tbz	w8, #0x1f, 0x71e090
000000000071e044	ldr	x0, [sp, #0x20]
000000000071e048	b	0x71e078
000000000071e04c	mov	x19, x0
000000000071e050	ldrsb	w8, [sp, #0x37]
000000000071e054	tbz	w8, #0x1f, 0x71e068
000000000071e058	ldr	x0, [sp, #0x20]
000000000071e05c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000071e060	b	0x71e068
000000000071e064	mov	x19, x0
000000000071e068	ldr	x0, [sp, #0x18]
000000000071e06c	b	0x71e078
000000000071e070	mov	x19, x0
000000000071e074	mov	x0, x25
000000000071e078	bl	0x889280 ; symbol stub for: __ZdlPv
000000000071e07c	b	0x71e090
000000000071e080	b	0x71e084
000000000071e084	mov	x19, x0
000000000071e088	add	x0, sp, #0x20
000000000071e08c	bl	__ZN9CDXStringD1Ev
000000000071e090	mov	x0, x19
000000000071e094	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CcToCdx::CcToCdx(ccMoleculeOrReaction const&, char const*, std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>>*, std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>>*, unsigned int, ccRect2D const*, ccDrawingSettings const*)`

- **符号原名**：`__ZN7CcToCdxC2ERK20ccMoleculeOrReactionPKcPNSt3__13mapIPK10ccMoleculeNS5_6vectorIiNS5_9allocatorIiEEEENS5_4lessIS9_EENSB_INS5_4pairIKS9_SD_EEEEEESL_jPK8ccRect2DPK17ccDrawingSettings`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：213 行

```asm
000000000071b22c	sub	sp, sp, #0xe0
000000000071b230	stp	x28, x27, [sp, #0x80]
000000000071b234	stp	x26, x25, [sp, #0x90]
000000000071b238	stp	x24, x23, [sp, #0xa0]
000000000071b23c	stp	x22, x21, [sp, #0xb0]
000000000071b240	stp	x20, x19, [sp, #0xc0]
000000000071b244	stp	x29, x30, [sp, #0xd0]
000000000071b248	add	x29, sp, #0xd0
000000000071b24c	mov	x26, x7
000000000071b250	mov	x27, x4
000000000071b254	mov	x24, x3
000000000071b258	mov	x25, x1
000000000071b25c	mov	x19, x0
000000000071b260	str	w5, [x0, #0x8]
000000000071b264	stp	x1, x2, [x0, #0x10]
000000000071b268	add	x21, x0, #0x138
000000000071b26c	add	x0, x0, #0x38
000000000071b270	stp	xzr, xzr, [x19, #0x20]
000000000071b274	str	wzr, [x19, #0x30]
000000000071b278	str	x0, [sp, #0x30]
000000000071b27c	bl	__ZN13CDXColorTableC1Ev
000000000071b280	strh	wzr, [x19, #0x50]
000000000071b284	mov	x8, x19
000000000071b288	str	xzr, [x8, #0x60]!
000000000071b28c	mov	x9, x19
000000000071b290	str	x8, [x9, #0x58]!
000000000071b294	stp	x9, x8, [sp, #0x20]
000000000071b298	mov	x8, x19
000000000071b29c	str	xzr, [x8, #0x78]!
000000000071b2a0	mov	x9, x19
000000000071b2a4	str	x8, [x9, #0x70]!
000000000071b2a8	stp	x9, x8, [sp, #0x10]
000000000071b2ac	mov	x22, x19
000000000071b2b0	str	xzr, [x22, #0x98]!
000000000071b2b4	str	xzr, [x19, #0x68]
000000000071b2b8	mov	x23, x19
000000000071b2bc	str	x22, [x23, #0x90]!
000000000071b2c0	cmp	x24, #0x0
000000000071b2c4	csel	x28, x23, x24, eq
000000000071b2c8	stp	xzr, x28, [x19, #0x80]
000000000071b2cc	mov	x20, x19
000000000071b2d0	str	xzr, [x20, #0xb8]!
000000000071b2d4	mov	x24, x19
000000000071b2d8	str	x20, [x24, #0xb0]!
000000000071b2dc	cmp	x27, #0x0
000000000071b2e0	csel	x8, x24, x27, eq
000000000071b2e4	stp	xzr, x8, [x19, #0xa0]
000000000071b2e8	stp	xzr, x26, [x19, #0xc0]
000000000071b2ec	mov	x26, x19
000000000071b2f0	strb	wzr, [x26, #0xd0]!
000000000071b2f4	movi.2d	v0, #0000000000000000
000000000071b2f8	stur	q0, [x19, #0xf8]
000000000071b2fc	stur	q0, [x19, #0xe8]
000000000071b300	stur	q0, [x19, #0xd8]
000000000071b304	stur	q0, [x26, #0x58]
000000000071b308	stur	q0, [x26, #0x48]
000000000071b30c	stur	q0, [x26, #0x38]
000000000071b310	fmov.2d	v1, #1.00000000
000000000071b314	stp	q1, q1, [x21]
000000000071b318	add	x8, x19, #0x1a0
000000000071b31c	stur	q0, [x26, #0x88]
000000000071b320	stur	q0, [x26, #0x98]
000000000071b324	stur	q0, [x26, #0xa8]
000000000071b328	stur	q0, [x26, #0xb8]
000000000071b32c	stp	x8, xzr, [x19, #0x198]
000000000071b330	str	x8, [sp, #0x8]
000000000071b334	add	x8, x19, #0x1b8
000000000071b338	stp	xzr, xzr, [x19, #0x1b8]
000000000071b33c	stp	xzr, x8, [x19, #0x1a8]
000000000071b340	str	x8, [sp]
000000000071b344	mov	x21, x28
000000000071b348	ldr	x1, [x21, #0x8]!
000000000071b34c	mov	x0, x28
000000000071b350	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
000000000071b354	str	x21, [x28]
000000000071b358	str	xzr, [x28, #0x10]
000000000071b35c	str	xzr, [x21]
000000000071b360	ldr	x27, [x19, #0xa8]
000000000071b364	mov	x21, x27
000000000071b368	ldr	x1, [x21, #0x8]!
000000000071b36c	mov	x0, x27
000000000071b370	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
000000000071b374	str	x21, [x27]
000000000071b378	str	xzr, [x27, #0x10]
000000000071b37c	str	xzr, [x21]
000000000071b380	mov	x8, #0xed91
000000000071b384	movk	x8, #0x3f7c, lsl #16
000000000071b388	movk	x8, #0x5e35, lsl #32
000000000071b38c	movk	x8, #0x3ff8, lsl #48
000000000071b390	stur	x8, [x29, #-0x58]
000000000071b394	mov	x9, #0x413e000000000000
000000000071b398	str	x9, [x19]
000000000071b39c	dup.2d	v0, x8
000000000071b3a0	adrp	x8, 593 ; 0x96c000
000000000071b3a4	ldr	q1, [x8, #0x3c0]
000000000071b3a8	stp	q0, q1, [sp, #0x40]
000000000071b3ac	stp	xzr, xzr, [sp, #0x60]
000000000071b3b0	ldr	x1, [x19, #0x10]
000000000071b3b4	sub	x3, x29, #0x58
000000000071b3b8	add	x4, sp, #0x40
000000000071b3bc	mov	x0, x26
000000000071b3c0	mov	w2, #0x1
000000000071b3c4	bl	__ZN24ccCoordScaler_BondLength5SetUpERK20ccMoleculeOrReactionbPKdPK11ccExtents3D
000000000071b3c8	ldp	d1, d0, [sp, #0x60]
000000000071b3cc	fsub	d0, d0, d1
000000000071b3d0	adrp	x8, 573 ; 0x958000
000000000071b3d4	ldr	d1, [x8, #0x5e0]
000000000071b3d8	fcmp	d0, d1
000000000071b3dc	cset	w2, gt
000000000071b3e0	ldr	x0, [x19, #0x10]
000000000071b3e4	ldr	x8, [x0]
000000000071b3e8	ldr	x8, [x8, #0xc0]
000000000071b3ec	mov	x1, #0x0
000000000071b3f0	blr	x8
000000000071b3f4	adrp	x8, 586 ; 0x965000
000000000071b3f8	add	x8, x8, #0xce8
000000000071b3fc	ldr	d1, [x8]
000000000071b400	fadd	d1, d1, d1
000000000071b404	fcmp	d0, d1
000000000071b408	adrp	x8, 576 ; 0x95b000
000000000071b40c	ldr	d1, [x8, #0xbe8]
000000000071b410	fcsel	d0, d1, d0, mi
000000000071b414	ldr	d1, [x19, #0x138]
000000000071b418	fmul	d0, d1, d0
000000000071b41c	ldur	d1, [x29, #-0x58]
000000000071b420	fdiv	d0, d0, d1
000000000071b424	ldr	d1, [x19]
000000000071b428	fmul	d0, d1, d0
000000000071b42c	str	d0, [x19]
000000000071b430	ldr	x8, [x25]
000000000071b434	ldr	x8, [x8, #0xb0]
000000000071b438	add	x1, sp, #0x3f
000000000071b43c	mov	x0, x25
000000000071b440	mov	x2, #0x0
000000000071b444	blr	x8
000000000071b448	cmp	w0, #0x1
000000000071b44c	b.eq	0x71b46c
000000000071b450	cbnz	w0, 0x71b498
000000000071b454	ldr	x0, [x19, #0x10]
000000000071b458	ldr	x8, [x0]
000000000071b45c	ldr	x8, [x8, #0x138]
000000000071b460	blr	x8
000000000071b464	cmp	w0, #0x1
000000000071b468	b.lt	0x71b498
000000000071b46c	adrp	x8, 593 ; 0x96c000
000000000071b470	ldr	q0, [x8, #0x3d0]
000000000071b474	str	q0, [x19, #0x140]
000000000071b478	mov	x8, #0x3ff0000000000000
000000000071b47c	str	x8, [x19, #0x150]
000000000071b480	ldr	d0, [x19, #0xe8]
000000000071b484	ldr	d1, [x19, #0xd8]
000000000071b488	fsub	d0, d0, d1
000000000071b48c	ldr	d1, [sp, #0x40]
000000000071b490	fadd	d0, d0, d1
000000000071b494	b	0x71b4dc
000000000071b498	ldr	d1, [x19, #0x170]
000000000071b49c	ldur	d0, [x29, #-0x58]
000000000071b4a0	fcmp	d1, #0.0
000000000071b4a4	b.lt	0x71b4b0
000000000071b4a8	fcmp	d1, d0
000000000071b4ac	b.ls	0x71b4b4
000000000071b4b0	str	d0, [x19, #0x170]
000000000071b4b4	ldr	d1, [x19, #0x178]
000000000071b4b8	fcmp	d1, #0.0
000000000071b4bc	b.lt	0x71b4c8
000000000071b4c0	fcmp	d1, d0
000000000071b4c4	b.ls	0x71b4e0
000000000071b4c8	ldr	d1, [x19, #0xe8]
000000000071b4cc	ldr	d2, [x19, #0xd8]
000000000071b4d0	fsub	d1, d1, d2
000000000071b4d4	ldr	d2, [x19, #0x148]
000000000071b4d8	fmsub	d0, d1, d2, d0
000000000071b4dc	str	d0, [x19, #0x178]
000000000071b4e0	mov	x0, x19
000000000071b4e4	ldp	x29, x30, [sp, #0xd0]
000000000071b4e8	ldp	x20, x19, [sp, #0xc0]
000000000071b4ec	ldp	x22, x21, [sp, #0xb0]
000000000071b4f0	ldp	x24, x23, [sp, #0xa0]
000000000071b4f4	ldp	x26, x25, [sp, #0x90]
000000000071b4f8	ldp	x28, x27, [sp, #0x80]
000000000071b4fc	add	sp, sp, #0xe0
000000000071b500	ret
000000000071b504	b	0x71b50c
000000000071b508	b	0x71b50c
000000000071b50c	mov	x25, x0
000000000071b510	add	x26, x19, #0x198
000000000071b514	add	x0, x19, #0x1b0
000000000071b518	ldr	x8, [sp]
000000000071b51c	ldr	x1, [x8]
000000000071b520	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
000000000071b524	ldr	x8, [sp, #0x8]
000000000071b528	ldr	x1, [x8]
000000000071b52c	mov	x0, x26
000000000071b530	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
000000000071b534	ldr	x1, [x20]
000000000071b538	mov	x0, x24
000000000071b53c	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
000000000071b540	ldr	x1, [x22]
000000000071b544	mov	x0, x23
000000000071b548	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
000000000071b54c	ldp	x0, x8, [sp, #0x10]
000000000071b550	ldr	x1, [x8]
000000000071b554	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEP24CDXNamedAlternativeGroupEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
000000000071b558	ldp	x0, x8, [sp, #0x20]
000000000071b55c	ldr	x1, [x8]
000000000071b560	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_3mapIiiNS_4lessIiEENS_9allocatorINS_4pairIKiiEEEEEEEENS_19__map_value_compareIS4_SE_NS6_IS4_EELb1EEENS8_ISE_EEE7destroyEPNS_11__tree_nodeISE_PvEE
000000000071b564	ldr	x8, [sp, #0x30]
000000000071b568	ldr	x0, [x8]
000000000071b56c	cbz	x0, 0x71b578
000000000071b570	str	x0, [x19, #0x40]
000000000071b574	bl	0x889280 ; symbol stub for: __ZdlPv
000000000071b578	mov	x0, x25
000000000071b57c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CcToCdx::CtoX_WriteFragment_Bonds(std::__1::map<int, CDXNode*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, CDXNode*>>>&, std::__1::map<int, CDXBond*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, CDXBond*>>>&, CDXObject*, ccMolecule const&, ccSet const&, std::__1::vector<int, std::__1::allocator<int>>&)`

- **符号原名**：`__ZN7CcToCdx24CtoX_WriteFragment_BondsERNSt3__13mapIiP7CDXNodeNS0_4lessIiEENS0_9allocatorINS0_4pairIKiS3_EEEEEERNS1_IiP7CDXBondS5_NS6_INS7_IS8_SE_EEEEEEP9CDXObjectRK10ccMoleculeRK5ccSetRNS0_6vectorIiNS6_IiEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：206 行

```asm
000000000071d268	sub	sp, sp, #0xb0
000000000071d26c	stp	d9, d8, [sp, #0x40]
000000000071d270	stp	x28, x27, [sp, #0x50]
000000000071d274	stp	x26, x25, [sp, #0x60]
000000000071d278	stp	x24, x23, [sp, #0x70]
000000000071d27c	stp	x22, x21, [sp, #0x80]
000000000071d280	stp	x20, x19, [sp, #0x90]
000000000071d284	stp	x29, x30, [sp, #0xa0]
000000000071d288	add	x29, sp, #0xa0
000000000071d28c	stp	x6, x2, [sp, #0x18]
000000000071d290	mov	x20, x5
000000000071d294	mov	x21, x4
000000000071d298	str	x3, [sp, #0x8]
000000000071d29c	mov	x24, x1
000000000071d2a0	mov	x25, x0
000000000071d2a4	mov	x0, x4
000000000071d2a8	bl	__ZNK10ccMolecule16GetAromaticBondsEv
000000000071d2ac	str	x0, [sp, #0x10]
000000000071d2b0	mov	x0, x20
000000000071d2b4	mov	w1, #-0x1
000000000071d2b8	bl	__ZNK5ccSet7NextMemEi
000000000071d2bc	str	w0, [sp, #0x2c]
000000000071d2c0	cmn	w0, #0x1
000000000071d2c4	b.eq	0x71d534
000000000071d2c8	mov	x1, x0
000000000071d2cc	adrp	x28, 647 ; 0x9a4000
000000000071d2d0	ldr	x28, [x28, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000071d2d4	add	x26, sp, #0x28
000000000071d2d8	movi.2s	v8, #0x1
000000000071d2dc	ldr	x8, [x21]
000000000071d2e0	ldr	x8, [x8, #0x1a8]
000000000071d2e4	mov	x0, x21
000000000071d2e8	blr	x8
000000000071d2ec	mov	x19, x0
000000000071d2f0	mov	w0, #0x188
000000000071d2f4	bl	0x889298 ; symbol stub for: __Znwm
000000000071d2f8	mov	x27, x0
000000000071d2fc	ldr	w8, [x25, #0x30]
000000000071d300	add	w1, w8, #0x1
000000000071d304	str	w1, [x25, #0x30]
000000000071d308	bl	__ZN7CDXBondC1Ei
000000000071d30c	ldr	w8, [x19, #0x14]
000000000071d310	str	w8, [sp, #0x28]
000000000071d314	str	x26, [sp, #0x38]
000000000071d318	add	x1, sp, #0x28
000000000071d31c	add	x3, sp, #0x38
000000000071d320	add	x4, sp, #0x30
000000000071d324	mov	x0, x24
000000000071d328	mov	x2, x28
000000000071d32c	bl	__ZNSt3__16__treeINS_12__value_typeIiP7CDXNodeEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000071d330	ldr	x22, [x0, #0x28]
000000000071d334	ldr	w8, [x19, #0x18]
000000000071d338	str	w8, [sp, #0x28]
000000000071d33c	str	x26, [sp, #0x38]
000000000071d340	add	x1, sp, #0x28
000000000071d344	add	x3, sp, #0x38
000000000071d348	add	x4, sp, #0x30
000000000071d34c	mov	x0, x24
000000000071d350	mov	x2, x28
000000000071d354	bl	__ZNSt3__16__treeINS_12__value_typeIiP7CDXNodeEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000071d358	ldr	x2, [x0, #0x28]
000000000071d35c	cmp	x22, #0x0
000000000071d360	ccmp	x2, #0x0, #0x4, ne
000000000071d364	ccmp	x22, x2, #0x4, ne
000000000071d368	b.ne	0x71d380
000000000071d36c	ldr	x8, [x27]
000000000071d370	ldr	x8, [x8, #0x48]
000000000071d374	mov	x0, x27
000000000071d378	blr	x8
000000000071d37c	b	0x71d518
000000000071d380	mov	x0, x27
000000000071d384	mov	x1, x22
000000000071d388	bl	__ZN7CDXBond8ConnectsEP7CDXNodeS1_
000000000071d38c	add	x8, sp, #0x2c
000000000071d390	str	x8, [sp, #0x38]
000000000071d394	add	x1, sp, #0x2c
000000000071d398	add	x3, sp, #0x38
000000000071d39c	add	x4, sp, #0x28
000000000071d3a0	ldr	x0, [sp, #0x20]
000000000071d3a4	mov	x2, x28
000000000071d3a8	bl	__ZNSt3__16__treeINS_12__value_typeIiP7CDXBondEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000071d3ac	str	x27, [x0, #0x28]
000000000071d3b0	ldr	w8, [x27, #0x8]
000000000071d3b4	ldrsw	x9, [sp, #0x2c]
000000000071d3b8	ldr	x10, [sp, #0x18]
000000000071d3bc	ldr	x10, [x10]
000000000071d3c0	str	w8, [x10, x9, lsl #2]
000000000071d3c4	ldrb	w8, [x19, #0x28]
000000000071d3c8	tbz	w8, #0x7, 0x71d3e0
000000000071d3cc	ldrh	w8, [x25, #0x50]
000000000071d3d0	ldr	w9, [x27, #0xf0]
000000000071d3d4	orr	w9, w9, #0x10
000000000071d3d8	str	w9, [x27, #0xf0]
000000000071d3dc	strh	w8, [x27, #0x5a]
000000000071d3e0	str	wzr, [x27, #0x140]
000000000071d3e4	ldr	w1, [x19, #0x1c]
000000000071d3e8	cmp	w1, #0x7
000000000071d3ec	b.ne	0x71d44c
000000000071d3f0	mov	x0, x19
000000000071d3f4	adrp	x1, 696 ; 0x9d5000
000000000071d3f8	add	x1, x1, #0xc80
000000000071d3fc	adrp	x2, 696 ; 0x9d5000
000000000071d400	add	x2, x2, #0xc98
000000000071d404	mov	x3, #0x0
000000000071d408	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000071d40c	cbz	x0, 0x71d558
000000000071d410	add	x22, x0, #0x30
000000000071d414	mov	x0, x22
000000000071d418	mov	w1, #-0x1
000000000071d41c	bl	__ZNK5ccSet7NextMemEi
000000000071d420	mov	x23, x0
000000000071d424	cmn	w23, #0x1
000000000071d428	b.eq	0x71d454
000000000071d42c	mov	x0, x27
000000000071d430	mov	x1, x23
000000000071d434	bl	__ZL16CcToCdx_BondTypeP7CDXBond10ccBondCode
000000000071d438	mov	x0, x22
000000000071d43c	mov	x1, x23
000000000071d440	bl	__ZNK5ccSet7NextMemEi
000000000071d444	mov	x23, x0
000000000071d448	b	0x71d424
000000000071d44c	mov	x0, x27
000000000071d450	bl	__ZL16CcToCdx_BondTypeP7CDXBond10ccBondCode
000000000071d454	ldr	w8, [x19, #0x20]
000000000071d458	sub	w8, w8, #0x1
000000000071d45c	cmp	w8, #0x8
000000000071d460	b.hi	0x71d474
000000000071d464	adrp	x9, 591 ; 0x96c000
000000000071d468	add	x9, x9, #0x380
000000000071d46c	ldr	w8, [x9, w8, sxtw #2]
000000000071d470	b	0x71d478
000000000071d474	mov	w8, #0x0
000000000071d478	str	w8, [x27, #0x144]
000000000071d47c	ldr	w1, [sp, #0x2c]
000000000071d480	ldr	x0, [sp, #0x10]
000000000071d484	bl	__ZNK5ccSet5IsMemEi
000000000071d488	cbz	w0, 0x71d4a0
000000000071d48c	ldr	w8, [x19, #0x1c]
000000000071d490	cmp	w8, #0x6
000000000071d494	b.ne	0x71d4a0
000000000071d498	add	x8, x27, #0x144
000000000071d49c	str	d8, [x8]
000000000071d4a0	ldr	x8, [x19]
000000000071d4a4	ldr	x8, [x8, #0x28]
000000000071d4a8	mov	x0, x19
000000000071d4ac	blr	x8
000000000071d4b0	cbz	w0, 0x71d4cc
000000000071d4b4	ldr	w8, [x19, #0x88]
000000000071d4b8	cbz	w8, 0x71d4cc
000000000071d4bc	cmp	w8, #0x1
000000000071d4c0	mov	w8, #0x1
000000000071d4c4	cinc	w8, w8, ne
000000000071d4c8	str	w8, [x27, #0x154]
000000000071d4cc	ldr	w8, [x19, #0x24]
000000000071d4d0	sub	w8, w8, #0x1
000000000071d4d4	cmp	w8, #0x6
000000000071d4d8	b.hi	0x71d4ec
000000000071d4dc	adrp	x9, 591 ; 0x96c000
000000000071d4e0	add	x9, x9, #0x3a4
000000000071d4e4	ldr	w8, [x9, w8, sxtw #2]
000000000071d4e8	b	0x71d4f0
000000000071d4ec	mov	w8, #0x0
000000000071d4f0	str	w8, [x27, #0x158]
000000000071d4f4	mov	x0, x19
000000000071d4f8	bl	__ZNK8ccObject20GetAssociationMarkerEv
000000000071d4fc	cbz	w0, 0x71d50c
000000000071d500	mov	x0, x19
000000000071d504	bl	__ZNK8ccObject20GetAssociationMarkerEv
000000000071d508	str	w0, [x27, #0x134]
000000000071d50c	ldr	x0, [sp, #0x8]
000000000071d510	mov	x1, x27
000000000071d514	bl	__ZN9CDXObject8AddChildEPS_
000000000071d518	ldr	w1, [sp, #0x2c]
000000000071d51c	mov	x0, x20
000000000071d520	bl	__ZNK5ccSet7NextMemEi
000000000071d524	mov	x1, x0
000000000071d528	str	w0, [sp, #0x2c]
000000000071d52c	cmn	w0, #0x1
000000000071d530	b.ne	0x71d2dc
000000000071d534	ldp	x29, x30, [sp, #0xa0]
000000000071d538	ldp	x20, x19, [sp, #0x90]
000000000071d53c	ldp	x22, x21, [sp, #0x80]
000000000071d540	ldp	x24, x23, [sp, #0x70]
000000000071d544	ldp	x26, x25, [sp, #0x60]
000000000071d548	ldp	x28, x27, [sp, #0x50]
000000000071d54c	ldp	d9, d8, [sp, #0x40]
000000000071d550	add	sp, sp, #0xb0
000000000071d554	ret
000000000071d558	bl	0x8892c8 ; symbol stub for: ___cxa_bad_cast
000000000071d55c	brk	#0x1
000000000071d560	b	0x71d584
000000000071d564	b	0x71d584
000000000071d568	mov	x19, x0
000000000071d56c	mov	x0, x27
000000000071d570	bl	0x889280 ; symbol stub for: __ZdlPv
000000000071d574	b	0x71d598
000000000071d578	b	0x71d584
000000000071d57c	b	0x71d584
000000000071d580	b	0x71d584
000000000071d584	mov	x19, x0
000000000071d588	ldr	x8, [x27]
000000000071d58c	ldr	x8, [x8, #0x48]
000000000071d590	mov	x0, x27
000000000071d594	blr	x8
000000000071d598	mov	x0, x19
000000000071d59c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CcToCdx::CtoX_WriteFragment(CDXObject*, ccMolecule const&, ccSet const&, ccSet const&, std::__1::vector<int, std::__1::allocator<int>>&, std::__1::vector<int, std::__1::allocator<int>>&, std::__1::vector<int, std::__1::allocator<int>> const*)`

- **符号原名**：`__ZN7CcToCdx18CtoX_WriteFragmentEP9CDXObjectRK10ccMoleculeRK5ccSetS7_RNSt3__16vectorIiNS8_9allocatorIiEEEESD_PKSC_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：159 行

```asm
000000000071b738	sub	sp, sp, #0xe0
000000000071b73c	stp	x26, x25, [sp, #0x90]
000000000071b740	stp	x24, x23, [sp, #0xa0]
000000000071b744	stp	x22, x21, [sp, #0xb0]
000000000071b748	stp	x20, x19, [sp, #0xc0]
000000000071b74c	stp	x29, x30, [sp, #0xd0]
000000000071b750	add	x29, sp, #0xd0
000000000071b754	mov	x24, x6
000000000071b758	mov	x23, x5
000000000071b75c	mov	x25, x4
000000000071b760	mov	x21, x3
000000000071b764	mov	x22, x2
000000000071b768	mov	x19, x1
000000000071b76c	mov	x20, x0
000000000071b770	stp	xzr, xzr, [x29, #-0x50]
000000000071b774	sub	x8, x29, #0x58
000000000071b778	add	x8, x8, #0x8
000000000071b77c	stur	x8, [x29, #-0x58]
000000000071b780	add	x8, sp, #0x60
000000000071b784	stp	xzr, xzr, [sp, #0x68]
000000000071b788	add	x8, x8, #0x8
000000000071b78c	str	x8, [sp, #0x60]
000000000071b790	sub	x1, x29, #0x58
000000000071b794	mov	x2, x19
000000000071b798	mov	x3, x22
000000000071b79c	mov	x4, x21
000000000071b7a0	mov	x6, x7
000000000071b7a4	bl	__ZN7CcToCdx24CtoX_WriteFragment_AtomsERNSt3__13mapIiP7CDXNodeNS0_4lessIiEENS0_9allocatorINS0_4pairIKiS3_EEEEEEP9CDXObjectRK10ccMoleculeRK5ccSetRNS0_6vectorIiNS6_IiEEEEPKSN_
000000000071b7a8	sub	x1, x29, #0x58
000000000071b7ac	add	x2, sp, #0x60
000000000071b7b0	mov	x0, x20
000000000071b7b4	mov	x3, x19
000000000071b7b8	mov	x4, x22
000000000071b7bc	mov	x5, x25
000000000071b7c0	mov	x6, x24
000000000071b7c4	bl	__ZN7CcToCdx24CtoX_WriteFragment_BondsERNSt3__13mapIiP7CDXNodeNS0_4lessIiEENS0_9allocatorINS0_4pairIKiS3_EEEEEERNS1_IiP7CDXBondS5_NS6_INS7_IS8_SE_EEEEEEP9CDXObjectRK10ccMoleculeRK5ccSetRNS0_6vectorIiNS6_IiEEEE
000000000071b7c8	sub	x6, x29, #0x58
000000000071b7cc	add	x7, sp, #0x60
000000000071b7d0	mov	x0, x20
000000000071b7d4	mov	x1, x22
000000000071b7d8	mov	x2, x21
000000000071b7dc	mov	x3, x25
000000000071b7e0	mov	x5, x24
000000000071b7e4	bl	__ZN7CcToCdx25CtoX_BrandStereochemistryERK10ccMoleculeRK5ccSetS5_RKNSt3__16vectorIiNS6_9allocatorIiEEEESC_RNS6_3mapIiP7CDXNodeNS6_4lessIiEENS8_INS6_4pairIKiSF_EEEEEERNSD_IiP7CDXBondSH_NS8_INSI_ISJ_SP_EEEEEE
000000000071b7e8	ldp	x8, x9, [x23]
000000000071b7ec	cmp	x8, x9
000000000071b7f0	b.eq	0x71b948
000000000071b7f4	mov	x0, x22
000000000071b7f8	bl	__ZNK10ccMolecule9GetStereoEv
000000000071b7fc	add	x1, x0, #0x38
000000000071b800	mov	x0, x21
000000000071b804	bl	__ZNK5ccSet10IntersectsERKS_
000000000071b808	cbz	w0, 0x71b948
000000000071b80c	mov	x0, x22
000000000071b810	bl	__ZNK10ccMolecule32DidSourceHaveTopLevelStereoLabelEv
000000000071b814	ldr	x8, [x20, #0xc8]
000000000071b818	cbz	x8, 0x71b83c
000000000071b81c	ldr	w8, [x8, #0x48]
000000000071b820	cbz	w8, 0x71b848
000000000071b824	cmp	w8, #0x1
000000000071b828	b.eq	0x71b948
000000000071b82c	cmp	w8, #0x2
000000000071b830	b.ne	0x71b844
000000000071b834	mov	x0, x22
000000000071b838	bl	__ZNK10ccMolecule32DidSourceHaveTopLevelStereoLabelEv
000000000071b83c	cbnz	w0, 0x71b848
000000000071b840	b	0x71b948
000000000071b844	tbz	w0, #0x0, 0x71b948
000000000071b848	ldr	w10, [x20, #0x190]
000000000071b84c	ldr	w11, [x20, #0x194]
000000000071b850	ldr	w8, [x22, #0x30]
000000000071b854	ldr	x9, [x20, #0x1a8]
000000000071b858	cmp	x9, #0x1
000000000071b85c	b.ls	0x71b868
000000000071b860	mov	w9, #0x1
000000000071b864	b	0x71b874
000000000071b868	ldr	x9, [x20, #0x1c0]
000000000071b86c	cmp	x9, #0x1
000000000071b870	cset	w9, hi
000000000071b874	and	w12, w8, #0x100
000000000071b878	ldr	w8, [x20, #0x18c]
000000000071b87c	cmn	w10, w11
000000000071b880	cset	w10, ne
000000000071b884	orr	w10, w10, w12, lsr #8
000000000071b888	cbz	w8, 0x71b890
000000000071b88c	tbnz	w10, #0x0, 0x71b948
000000000071b890	cmp	w8, #0x0
000000000071b894	cset	w12, ne
000000000071b898	ldr	w11, [x20, #0x188]
000000000071b89c	cmp	w11, #0x0
000000000071b8a0	cset	w13, ne
000000000071b8a4	and	w10, w13, w10
000000000071b8a8	and	w12, w12, w13
000000000071b8ac	orr	w10, w10, w12
000000000071b8b0	orr	w9, w10, w9
000000000071b8b4	tbnz	w9, #0x0, 0x71b948
000000000071b8b8	cmp	w11, #0x0
000000000071b8bc	mov	w9, #0xa
000000000071b8c0	cinc	w9, w9, eq
000000000071b8c4	movi.2d	v0, #0000000000000000
000000000071b8c8	stp	q0, q0, [sp, #0x40]
000000000071b8cc	mov	w10, #0xc
000000000071b8d0	cmp	w8, #0x0
000000000071b8d4	csel	w23, w9, w10, eq
000000000071b8d8	str	q0, [sp, #0x30]
000000000071b8dc	add	x1, sp, #0x30
000000000071b8e0	mov	x0, x22
000000000071b8e4	mov	x2, x21
000000000071b8e8	mov	w3, #0x0
000000000071b8ec	bl	__Z22ccSmallestBoundingRectRK20ccMoleculeOrReactionR11ccExtents3DPK5ccSetb
000000000071b8f0	ldr	q0, [sp, #0x40]
000000000071b8f4	ext.16b	v0, v0, v0, #0x8
000000000071b8f8	str	q0, [sp, #0x10]
000000000071b8fc	str	xzr, [sp, #0x20]
000000000071b900	add	x0, x20, #0x140
000000000071b904	add	x1, sp, #0x10
000000000071b908	bl	__ZNK13ccCoordScaler10ScalePointER9ccPoint3D
000000000071b90c	ldr	d0, [x20]
000000000071b910	fcvtzs	w1, d0
000000000071b914	add	x0, sp, #0x10
000000000071b918	bl	__Z13CcToCdx_PointRK9ccPoint3Di
000000000071b91c	str	x0, [sp]
000000000071b920	lsr	x8, x0, #32
000000000071b924	neg	w8, w8
000000000071b928	stp	w8, w1, [sp, #0x4]
000000000071b92c	mov	x2, sp
000000000071b930	mov	x0, x20
000000000071b934	mov	x1, x19
000000000071b938	mov	x3, x23
000000000071b93c	bl	__ZN7CcToCdx24CtoX_CreateChiralGraphicEP9CDXObjectRK10CDXPoint3D13CDXSymbolType
000000000071b940	mov	x1, x19
000000000071b944	bl	__ZN7CcToCdx26CtoX_RemoveAtomLevelStereoEP9CDXObject
000000000071b948	ldr	x1, [sp, #0x68]
000000000071b94c	add	x0, sp, #0x60
000000000071b950	bl	__ZNSt3__16__treeINS_12__value_typeIiP7CDXBondEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000071b954	ldur	x1, [x29, #-0x50]
000000000071b958	sub	x0, x29, #0x58
000000000071b95c	bl	__ZNSt3__16__treeINS_12__value_typeIiP7CDXNodeEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000071b960	ldp	x29, x30, [sp, #0xd0]
000000000071b964	ldp	x20, x19, [sp, #0xc0]
000000000071b968	ldp	x22, x21, [sp, #0xb0]
000000000071b96c	ldp	x24, x23, [sp, #0xa0]
000000000071b970	ldp	x26, x25, [sp, #0x90]
000000000071b974	add	sp, sp, #0xe0
000000000071b978	ret
000000000071b97c	b	0x71b990
000000000071b980	b	0x71b990
000000000071b984	b	0x71b990
000000000071b988	b	0x71b990
000000000071b98c	b	0x71b990
000000000071b990	mov	x19, x0
000000000071b994	ldr	x1, [sp, #0x68]
000000000071b998	add	x0, sp, #0x60
000000000071b99c	bl	__ZNSt3__16__treeINS_12__value_typeIiP7CDXBondEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000071b9a0	ldur	x1, [x29, #-0x50]
000000000071b9a4	sub	x0, x29, #0x58
000000000071b9a8	bl	__ZNSt3__16__treeINS_12__value_typeIiP7CDXNodeEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000071b9ac	mov	x0, x19
000000000071b9b0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CcToCdx::CtoX_RemoveAtomLevelStereo(CDXObject*)`

- **符号原名**：`__ZN7CcToCdx26CtoX_RemoveAtomLevelStereoEP9CDXObject`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
000000000071dc34	stp	x22, x21, [sp, #-0x30]!
000000000071dc38	stp	x20, x19, [sp, #0x10]
000000000071dc3c	stp	x29, x30, [sp, #0x20]
000000000071dc40	add	x29, sp, #0x20
000000000071dc44	mov	x0, x1
000000000071dc48	mov	w1, #0x8004
000000000071dc4c	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
000000000071dc50	cmp	x0, x1
000000000071dc54	b.eq	0x71dccc
000000000071dc58	mov	x22, x0
000000000071dc5c	mov	x19, x1
000000000071dc60	adrp	x20, 696 ; 0x9d5000
000000000071dc64	add	x20, x20, #0x3e0
000000000071dc68	adrp	x21, 673 ; 0x9be000
000000000071dc6c	add	x21, x21, #0xc00
000000000071dc70	ldr	x0, [x22, #0x28]
000000000071dc74	cbz	x0, 0x71dc94
000000000071dc78	mov	x1, x20
000000000071dc7c	mov	x2, x21
000000000071dc80	mov	x3, #0x0
000000000071dc84	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000071dc88	cbz	x0, 0x71dc94
000000000071dc8c	strh	wzr, [x0, #0x25c]
000000000071dc90	str	wzr, [x0, #0x258]
000000000071dc94	ldr	x9, [x22, #0x8]
000000000071dc98	cbz	x9, 0x71dcac
000000000071dc9c	mov	x8, x9
000000000071dca0	ldr	x9, [x9]
000000000071dca4	cbnz	x9, 0x71dc9c
000000000071dca8	b	0x71dcc0
000000000071dcac	ldr	x8, [x22, #0x10]
000000000071dcb0	ldr	x9, [x8]
000000000071dcb4	cmp	x9, x22
000000000071dcb8	mov	x22, x8
000000000071dcbc	b.ne	0x71dcac
000000000071dcc0	mov	x22, x8
000000000071dcc4	cmp	x8, x19
000000000071dcc8	b.ne	0x71dc70
000000000071dccc	ldp	x29, x30, [sp, #0x20]
000000000071dcd0	ldp	x20, x19, [sp, #0x10]
000000000071dcd4	ldp	x22, x21, [sp], #0x30
000000000071dcd8	ret
```

### `CcToCdx::CtoX_CreateChiralGraphic(CDXObject*, CDXPoint3D const&, CDXSymbolType)`

- **符号原名**：`__ZN7CcToCdx24CtoX_CreateChiralGraphicEP9CDXObjectRK10CDXPoint3D13CDXSymbolType`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：37 行

```asm
000000000071b6a4	stp	x24, x23, [sp, #-0x40]!
000000000071b6a8	stp	x22, x21, [sp, #0x10]
000000000071b6ac	stp	x20, x19, [sp, #0x20]
000000000071b6b0	stp	x29, x30, [sp, #0x30]
000000000071b6b4	add	x29, sp, #0x30
000000000071b6b8	mov	x22, x3
000000000071b6bc	mov	x21, x2
000000000071b6c0	mov	x19, x1
000000000071b6c4	mov	x23, x0
000000000071b6c8	mov	w0, #0x1c0
000000000071b6cc	bl	0x889298 ; symbol stub for: __Znwm
000000000071b6d0	mov	x20, x0
000000000071b6d4	ldr	w8, [x23, #0x30]
000000000071b6d8	add	w1, w8, #0x1
000000000071b6dc	str	w1, [x23, #0x30]
000000000071b6e0	bl	__ZN10CDXGraphicC1Ei
000000000071b6e4	mov	w8, #0x7
000000000071b6e8	str	w8, [x20, #0x138]
000000000071b6ec	str	w22, [x20, #0x14c]
000000000071b6f0	ldp	w9, w8, [x21]
000000000071b6f4	bfi	x8, x9, #32, #32
000000000071b6f8	ldr	w9, [x20, #0xf0]
000000000071b6fc	orr	w9, w9, #0x4
000000000071b700	str	w9, [x20, #0xf0]
000000000071b704	stp	x8, x8, [x20, #0x48]
000000000071b708	mov	x0, x19
000000000071b70c	mov	x1, x20
000000000071b710	ldp	x29, x30, [sp, #0x30]
000000000071b714	ldp	x20, x19, [sp, #0x20]
000000000071b718	ldp	x22, x21, [sp, #0x10]
000000000071b71c	ldp	x24, x23, [sp], #0x40
000000000071b720	b	__ZN9CDXObject8AddChildEPS_
000000000071b724	mov	x19, x0
000000000071b728	mov	x0, x20
000000000071b72c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000071b730	mov	x0, x19
000000000071b734	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CcToCdx::~CcToCdx()`

- **符号原名**：`__ZN7CcToCdxD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
000000000071b584	stp	x20, x19, [sp, #-0x20]!
000000000071b588	stp	x29, x30, [sp, #0x10]
000000000071b58c	add	x29, sp, #0x10
000000000071b590	mov	x19, x0
000000000071b594	ldr	x0, [x0, #0x20]
000000000071b598	cbz	x0, 0x71b5a8
000000000071b59c	ldr	x8, [x0]
000000000071b5a0	ldr	x8, [x8, #0x48]
000000000071b5a4	blr	x8
000000000071b5a8	str	xzr, [x19, #0x20]
000000000071b5ac	add	x0, x19, #0x1b0
000000000071b5b0	ldr	x1, [x19, #0x1b8]
000000000071b5b4	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
000000000071b5b8	add	x0, x19, #0x198
000000000071b5bc	ldr	x1, [x19, #0x1a0]
000000000071b5c0	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
000000000071b5c4	add	x0, x19, #0xb0
000000000071b5c8	ldr	x1, [x19, #0xb8]
000000000071b5cc	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
000000000071b5d0	add	x0, x19, #0x90
000000000071b5d4	ldr	x1, [x19, #0x98]
000000000071b5d8	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
000000000071b5dc	add	x0, x19, #0x70
000000000071b5e0	ldr	x1, [x19, #0x78]
000000000071b5e4	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEP24CDXNamedAlternativeGroupEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
000000000071b5e8	add	x0, x19, #0x58
000000000071b5ec	ldr	x1, [x19, #0x60]
000000000071b5f0	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_3mapIiiNS_4lessIiEENS_9allocatorINS_4pairIKiiEEEEEEEENS_19__map_value_compareIS4_SE_NS6_IS4_EELb1EEENS8_ISE_EEE7destroyEPNS_11__tree_nodeISE_PvEE
000000000071b5f4	ldr	x0, [x19, #0x38]
000000000071b5f8	cbz	x0, 0x71b604
000000000071b5fc	str	x0, [x19, #0x40]
000000000071b600	bl	0x889280 ; symbol stub for: __ZdlPv
000000000071b604	mov	x0, x19
000000000071b608	ldp	x29, x30, [sp, #0x10]
000000000071b60c	ldp	x20, x19, [sp], #0x20
000000000071b610	ret
```

### `CcToCdx::CtoX_SetPosition(CDXGraphicObject*, ccPoint3D, bool)`

- **符号原名**：`__ZN7CcToCdx16CtoX_SetPositionEP16CDXGraphicObject9ccPoint3Db`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
000000000071b618	stp	x22, x21, [sp, #-0x30]!
000000000071b61c	stp	x20, x19, [sp, #0x10]
000000000071b620	stp	x29, x30, [sp, #0x20]
000000000071b624	add	x29, sp, #0x20
000000000071b628	mov	x20, x3
000000000071b62c	mov	x21, x2
000000000071b630	mov	x19, x1
000000000071b634	mov	x22, x0
000000000071b638	add	x0, x0, #0x140
000000000071b63c	mov	x1, x2
000000000071b640	bl	__ZNK13ccCoordScaler10ScalePointER9ccPoint3D
000000000071b644	ldr	d0, [x22]
000000000071b648	fcvtzs	w1, d0
000000000071b64c	mov	x0, x21
000000000071b650	bl	__Z13CcToCdx_PointRK9ccPoint3Di
000000000071b654	and	x8, x0, #0xffffffff00000000
000000000071b658	neg	x9, x8
000000000071b65c	tbz	w20, #0x0, 0x71b67c
000000000071b660	and	x8, x0, #0xffffffff
000000000071b664	ldr	w10, [x19, #0xf0]
000000000071b668	orr	x9, x8, x9
000000000071b66c	orr	w8, w10, #0x2
000000000071b670	stur	x9, [x19, #0x3c]
000000000071b674	str	w1, [x19, #0x44]
000000000071b678	b	0x71b688
000000000071b67c	ldr	w8, [x19, #0xf0]
000000000071b680	and	x10, x0, #0xffffffff
000000000071b684	orr	x9, x10, x9
000000000071b688	orr	w8, w8, #0x1
000000000071b68c	str	w8, [x19, #0xf0]
000000000071b690	stur	x9, [x19, #0x34]
000000000071b694	ldp	x29, x30, [sp, #0x20]
000000000071b698	ldp	x20, x19, [sp, #0x10]
000000000071b69c	ldp	x22, x21, [sp], #0x30
000000000071b6a0	ret
```

### `CcToCdx::CtoX_RemoveFragmentIfEmpty(CDXObject*)`

- **符号原名**：`__ZN7CcToCdx26CtoX_RemoveFragmentIfEmptyEP9CDXObject`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：34 行

```asm
00000000007212bc	sub	sp, sp, #0x50
00000000007212c0	stp	x20, x19, [sp, #0x30]
00000000007212c4	stp	x29, x30, [sp, #0x40]
00000000007212c8	add	x29, sp, #0x40
00000000007212cc	mov	x20, x1
00000000007212d0	mov	x0, sp
00000000007212d4	mov	w2, #0x0
00000000007212d8	bl	__ZN28CdxGetChildrenIgnoringGroupsC1EPK9CDXObjectt
00000000007212dc	mov	x0, sp
00000000007212e0	bl	__ZN28CdxGetChildrenIgnoringGroups9NextChildEv
00000000007212e4	mov	x19, x0
00000000007212e8	cbnz	x0, 0x7212fc
00000000007212ec	ldr	x0, [x20, #0x28]
00000000007212f0	mov	x1, x20
00000000007212f4	mov	w2, #0x1
00000000007212f8	bl	__ZN9CDXObject11RemoveChildEPS_b
00000000007212fc	ldr	x0, [sp, #0x10]
0000000000721300	cbz	x0, 0x72130c
0000000000721304	str	x0, [sp, #0x18]
0000000000721308	bl	0x889280 ; symbol stub for: __ZdlPv
000000000072130c	cmp	x19, #0x0
0000000000721310	cset	w0, eq
0000000000721314	ldp	x29, x30, [sp, #0x40]
0000000000721318	ldp	x20, x19, [sp, #0x30]
000000000072131c	add	sp, sp, #0x50
0000000000721320	ret
0000000000721324	b	0x721328
0000000000721328	mov	x19, x0
000000000072132c	ldr	x0, [sp, #0x10]
0000000000721330	cbz	x0, 0x72133c
0000000000721334	str	x0, [sp, #0x18]
0000000000721338	bl	0x889280 ; symbol stub for: __ZdlPv
000000000072133c	mov	x0, x19
0000000000721340	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

