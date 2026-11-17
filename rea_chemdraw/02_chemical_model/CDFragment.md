# 类反汇编规范：`CDFragment`

- **所属子系统**：`02_chemical_model`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：54

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDFragment::CDFragment(Page*)` | 250 | Complex |
| `CDFragment::CDFragment(Page*)` | 1 | Trivial/Inline |
| `CDFragment::~CDFragment()` | 86 | Complex |
| `CDFragment::~CDFragment()` | 1 | Trivial/Inline |
| `CDFragment::~CDFragment()` | 5 | Medium |
| `CDFragment::InsertObject(CDObject*)` | 55 | Complex |
| `CDFragment::InvalidateFragmentationAnalyzer()` | 24 | Medium |
| `CDFragment::UpdateColoredShapesByAddingBonds(CDObjectSet<CDBond> const&)` | 404 | Complex |
| `CDFragment::InvalidateBonds()` | 42 | Complex |
| `CDFragment::RemoveObject(CDObject*)` | 32 | Medium |
| `CDFragment::UpdateColoredShapesByRemovingBond(CDBond const&)` | 83 | Complex |
| `CDFragment::GenerateUndoIfShapesUpdated(bool, std::__1::vector<ClosedMolecularShape, std::__1::allocator<ClosedMolecularShape>> const&)` | 39 | Complex |
| `CDFragment::SetAsComplement(bool)` | 40 | Complex |
| `CDFragment::GetSequenceType() const` | 51 | Complex |
| `CDFragment::GetFragmentationAnalyzer(CdSelection const&, bool)` | 93 | Complex |
| `CDFragment::GetFragmentationAnalyzer(bool)` | 102 | Complex |
| `CDFragment::DrawAssignmentFlag(ObjectHighlighterBase const&, std::__1::set<CDObjectTag*, std::__1::less<CDObjectTag*>, std::__1::allocator<CDObjectTag*>> const&) const` | 337 | Complex |
| `CDFragment::ValidSetting(CDXDatumID) const` | 15 | Medium |
| `CDFragment::Transform(cs::MatrixTemplate2D<double> const&)` | 29 | Medium |
| `CDFragment::CanRotate3D() const` | 2 | Trivial/Inline |
| `CDFragment::CalculateMedianBondLength() const` | 54 | Complex |
| `CDFragment::GetCanonicalCode()` | 44 | Complex |
| `CDFragment::GetCanonicalSMILES()` | 4 | Trivial/Inline |
| `CDFragment::IsHELMPolymer() const` | 9 | Medium |
| `CDFragment::GetMonomers() const` | 119 | Complex |
| `CDFragment::DrawBackground(CwPortBase&) const` | 23 | Medium |
| `CDFragment::WillDraw() const` | 22 | Medium |
| `CDFragment::WillDrawWithGraphic() const` | 3 | Trivial/Inline |
| `CDFragment::GetColoredShapes() const` | 2 | Trivial/Inline |
| `CDFragment::SetColoredShapes(std::__1::vector<ClosedMolecularShape, std::__1::allocator<ClosedMolecularShape>> const&)` | 71 | Complex |
| `CDFragment::AddColoredShapes(std::__1::vector<ClosedMolecularShape, std::__1::allocator<ClosedMolecularShape>> const&)` | 80 | Complex |
| `CDFragment::RemoveColoredShapes(std::__1::vector<ClosedMolecularShape, std::__1::allocator<ClosedMolecularShape>> const&)` | 94 | Complex |
| `CDFragment::IsMolecular() const` | 2 | Trivial/Inline |
| `CDFragment::Merge(CDFragment&)` | 76 | Complex |
| `CDFragment::MergeTags(CDFragment const&)` | 73 | Complex |
| `CDFragment::MergeEnhancedStereoGroups(CDFragment&) const` | 56 | Complex |
| `CDFragment::SplitAtBond(CDBond&)` | 373 | Complex |
| `CDFragment::UpdateStrandTypeTag()` | 125 | Complex |
| `CDFragment::GetHashString() const` | 70 | Complex |
| `CDFragment::DeleteInternal()` | 9 | Medium |
| `CDFragment::MembersDidChange(CDGroupLikeThing::MemberChangeType)` | 19 | Medium |
| `CDFragment::GetNextAvailableGroupNumber(CDXEnhancedStereoType) const` | 8 | Medium |
| `CDFragment::GetNextAvailableOrGroupNumber() const` | 64 | Complex |
| `CDFragment::GetNextAvailableAndGroupNumber() const` | 64 | Complex |
| `CDFragment::HasAnyExpandedMonomersInFragment() const` | 57 | Complex |
| `CDFragment::CollectExistingGroupsAndAtoms(CDXEnhancedStereoType) const` | 121 | Complex |
| `CDFragment::CollectExistingGroups(CDXEnhancedStereoType) const` | 53 | Complex |
| `CDFragment::SetFromGuidedStereo(bool)` | 78 | Complex |
| `CDFragment::IsFromGuidedStereo() const` | 2 | Trivial/Inline |
| `CDFragment::Validate() const` | 9 | Medium |
| `CDFragment::CalcTags() const` | 520 | Complex |
| `CDFragment::IsFragment() const` | 2 | Trivial/Inline |
| `CDFragment::IsGroup() const` | 2 | Trivial/Inline |
| `CDFragment::CanUngroup() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDFragment::CalcTags() const`

- **符号原名**：`__ZNK10CDFragment8CalcTagsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：520 行

```asm
00000000000a6420	sub	sp, sp, #0x1f0
00000000000a6424	stp	d15, d14, [sp, #0x150]
00000000000a6428	stp	d13, d12, [sp, #0x160]
00000000000a642c	stp	d11, d10, [sp, #0x170]
00000000000a6430	stp	d9, d8, [sp, #0x180]
00000000000a6434	stp	x28, x27, [sp, #0x190]
00000000000a6438	stp	x26, x25, [sp, #0x1a0]
00000000000a643c	stp	x24, x23, [sp, #0x1b0]
00000000000a6440	stp	x22, x21, [sp, #0x1c0]
00000000000a6444	stp	x20, x19, [sp, #0x1d0]
00000000000a6448	stp	x29, x30, [sp, #0x1e0]
00000000000a644c	add	x29, sp, #0x1e0
00000000000a6450	mov	x19, x0
00000000000a6454	add	x0, sp, #0x30
00000000000a6458	mov	x1, x19
00000000000a645c	bl	__ZN12UndoDisablerC1EPK8CDObject
00000000000a6460	ldr	x22, [x19, #0xb0]
00000000000a6464	add	x28, x19, #0xb8
00000000000a6468	cmp	x22, x28
00000000000a646c	b.eq	0xa6b00
00000000000a6470	mov	x21, #0x7473
00000000000a6474	movk	x21, #0x6172, lsl #16
00000000000a6478	movk	x21, #0x646e, lsl #32
00000000000a647c	movk	x21, #0x7974, lsl #48
00000000000a6480	add	x10, x19, #0xf0
00000000000a6484	add	x8, sp, #0x40
00000000000a6488	add	x9, x8, #0x30
00000000000a648c	stp	x9, x10, [sp, #0x20]
00000000000a6490	add	x10, x8, #0x60
00000000000a6494	add	x9, x8, #0x48
00000000000a6498	stp	x9, x10, [sp, #0x10]
00000000000a649c	add	x8, x8, #0x18
00000000000a64a0	str	x8, [sp, #0x8]
00000000000a64a4	mov	w23, #0x6570
00000000000a64a8	mov	x24, #-0x5555555555555556
00000000000a64ac	movk	x24, #0xaaab
00000000000a64b0	add	x20, sp, #0xe0
00000000000a64b4	fmov	d11, #6.00000000
00000000000a64b8	fmov	d14, #0.50000000
00000000000a64bc	ldr	x25, [x22, #0x20]
00000000000a64c0	add	x8, x25, #0x248
00000000000a64c4	ldrsb	w9, [x25, #0x25f]
00000000000a64c8	tbnz	w9, #0x1f, 0xa64e4
00000000000a64cc	and	w9, w9, #0xff
00000000000a64d0	cmp	w9, #0xa
00000000000a64d4	b.eq	0xa660c
00000000000a64d8	cmp	w9, #0x12
00000000000a64dc	b.eq	0xa6518
00000000000a64e0	b	0xa6a08
00000000000a64e4	ldr	x9, [x25, #0x250]
00000000000a64e8	cmp	x9, #0xa
00000000000a64ec	b.ne	0xa650c
00000000000a64f0	ldr	x10, [x8]
00000000000a64f4	ldr	x11, [x10]
00000000000a64f8	eor	x11, x11, x21
00000000000a64fc	ldrh	w10, [x10, #0x8]
00000000000a6500	eor	x10, x10, x23
00000000000a6504	orr	x10, x11, x10
00000000000a6508	cbz	x10, 0xa6624
00000000000a650c	cmp	x9, #0x12
00000000000a6510	b.ne	0xa6a08
00000000000a6514	ldr	x8, [x8]
00000000000a6518	ldp	x9, x10, [x8]
00000000000a651c	mov	x11, #0x6573
00000000000a6520	movk	x11, #0x7571, lsl #16
00000000000a6524	movk	x11, #0x6e65, lsl #32
00000000000a6528	movk	x11, #0x6563, lsl #48
00000000000a652c	eor	x9, x9, x11
00000000000a6530	mov	x11, #0x6e41
00000000000a6534	movk	x11, #0x6f6e, lsl #16
00000000000a6538	movk	x11, #0x6174, lsl #32
00000000000a653c	movk	x11, #0x6974, lsl #48
00000000000a6540	eor	x10, x10, x11
00000000000a6544	ldrh	w8, [x8, #0x10]
00000000000a6548	mov	w11, #0x6e6f
00000000000a654c	eor	x8, x8, x11
00000000000a6550	orr	x9, x9, x10
00000000000a6554	orr	x8, x9, x8
00000000000a6558	cbnz	x8, 0xa6a08
00000000000a655c	mov	x0, x19
00000000000a6560	bl	__ZNK8CDObject8GetScaleEv
00000000000a6564	ldr	d13, [x0, #0x8]
00000000000a6568	ldr	x8, [x19]
00000000000a656c	ldr	x9, [x8, #0x1d8]
00000000000a6570	add	x8, sp, #0x40
00000000000a6574	mov	x0, x19
00000000000a6578	blr	x9
00000000000a657c	ldr	d9, [sp, #0x58]
00000000000a6580	ldr	d15, [sp, #0x48]
00000000000a6584	ldr	x8, [x25]
00000000000a6588	ldr	x9, [x8, #0x1d0]
00000000000a658c	sub	x8, x29, #0xb8
00000000000a6590	mov	x0, x25
00000000000a6594	blr	x9
00000000000a6598	ldur	d10, [x29, #-0xa0]
00000000000a659c	ldur	d12, [x29, #-0xb0]
00000000000a65a0	sub	x0, x29, #0xb8
00000000000a65a4	adrp	x1, 1391 ; 0x615000
00000000000a65a8	add	x1, x1, #0xc3b ; literal pool for: "strandtype"
00000000000a65ac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000a65b0	sub	x1, x29, #0xb8
00000000000a65b4	mov	x0, x19
00000000000a65b8	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000a65bc	mov	x26, x0
00000000000a65c0	ldursb	w8, [x29, #-0xa1]
00000000000a65c4	tbz	w8, #0x1f, 0xa65d0
00000000000a65c8	ldur	x0, [x29, #-0xb8]
00000000000a65cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a65d0	fmul	d13, d13, d11
00000000000a65d4	ldrb	w8, [x19, #0x21a]
00000000000a65d8	cbz	w8, 0xa6828
00000000000a65dc	ldr	d8, [sp, #0x50]
00000000000a65e0	ldr	x8, [x25]
00000000000a65e4	ldr	x9, [x8, #0x1d0]
00000000000a65e8	sub	x8, x29, #0xb8
00000000000a65ec	mov	x0, x25
00000000000a65f0	blr	x9
00000000000a65f4	ldur	d0, [x29, #-0xa8]
00000000000a65f8	ldur	d1, [x29, #-0xb8]
00000000000a65fc	fsub	d0, d0, d1
00000000000a6600	fadd	d0, d8, d0
00000000000a6604	fadd	d0, d13, d0
00000000000a6608	b	0xa6840
00000000000a660c	ldr	x9, [x8]
00000000000a6610	eor	x9, x9, x21
00000000000a6614	ldrh	w8, [x8, #0x8]
00000000000a6618	eor	x8, x8, x23
00000000000a661c	orr	x8, x9, x8
00000000000a6620	cbnz	x8, 0xa6a08
00000000000a6624	add	x0, sp, #0x40
00000000000a6628	ldr	x1, [sp, #0x28]
00000000000a662c	bl	__ZN13SequenceGraphC1ERK11CDObjectSetI8CDObjectE
00000000000a6630	add	x8, sp, #0xc8
00000000000a6634	add	x0, sp, #0x40
00000000000a6638	bl	__ZNK13SequenceGraph20GetValidOrderedBasesEv
00000000000a663c	stp	xzr, xzr, [x29, #-0xe8]
00000000000a6640	stur	xzr, [x29, #-0xd8]
00000000000a6644	ldp	x1, x2, [sp, #0x70]
00000000000a6648	sub	x8, x2, x1
00000000000a664c	asr	x8, x8, #3
00000000000a6650	mul	x3, x8, x24
00000000000a6654	sub	x0, x29, #0xe8
00000000000a6658	bl	__ZNSt3__16vectorINS0_IPKN13SequenceGraph4NodeENS_9allocatorIS4_EEEENS5_IS7_EEE16__init_with_sizeB8ue170006IPS7_SB_EEvT_T0_m
00000000000a665c	ldp	x0, x1, [x29, #-0xe8]
00000000000a6660	subs	x8, x1, x0
00000000000a6664	asr	x8, x8, #3
00000000000a6668	mul	x8, x8, x24
00000000000a666c	clz	x8, x8
00000000000a6670	mov	w9, #0x7e
00000000000a6674	sub	x8, x9, x8, lsl #1
00000000000a6678	cmp	x1, x0
00000000000a667c	csel	x2, xzr, x8, eq
00000000000a6680	mov	w3, #0x1
00000000000a6684	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERZN12_GLOBAL__N_121FindTopLeftRNAMonomerERK10CDFragmentRK13SequenceGraphE4$_14PNS_6vectorIPKNS6_4NodeENS_9allocatorISE_EEEELb0EEEvT1_SJ_T0_NS_15iterator_traitsISJ_E15difference_typeEb
00000000000a6688	ldp	x23, x27, [x29, #-0xe8]
00000000000a668c	cmp	x23, x27
00000000000a6690	b.eq	0xa66f4
00000000000a6694	stp	xzr, xzr, [sp, #0xe8]
00000000000a6698	str	xzr, [sp, #0xe0]
00000000000a669c	ldp	x26, x21, [x23]
00000000000a66a0	stur	x20, [x29, #-0xb8]
00000000000a66a4	cmp	x26, x21
00000000000a66a8	b.eq	0xa66ec
00000000000a66ac	ldr	x0, [x26]
00000000000a66b0	bl	__ZN13SequenceGraph17IsRNABackboneNodeERKNS_4NodeE
00000000000a66b4	cbz	w0, 0xa66c4
00000000000a66b8	sub	x0, x29, #0xb8
00000000000a66bc	mov	x1, x26
00000000000a66c0	bl	__ZNSt3__120back_insert_iteratorINS_6vectorIPKN13SequenceGraph4NodeENS_9allocatorIS5_EEEEEaSB8ue170006ERKS5_
00000000000a66c4	add	x26, x26, #0x8
00000000000a66c8	cmp	x26, x21
00000000000a66cc	b.ne	0xa66ac
00000000000a66d0	ldp	x26, x21, [sp, #0xe0]
00000000000a66d4	cmp	x26, x21
00000000000a66d8	b.ne	0xa6a44
00000000000a66dc	cbz	x26, 0xa66ec
00000000000a66e0	str	x26, [sp, #0xe8]
00000000000a66e4	mov	x0, x26
00000000000a66e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a66ec	add	x23, x23, #0x18
00000000000a66f0	b	0xa668c
00000000000a66f4	mov	x26, #0x0
00000000000a66f8	sub	x8, x29, #0xe8
00000000000a66fc	stur	x8, [x29, #-0xb8]
00000000000a6700	sub	x0, x29, #0xb8
00000000000a6704	bl	__ZNSt3__16vectorINS0_IPKN13SequenceGraph4NodeENS_9allocatorIS4_EEEENS5_IS7_EEE16__destroy_vectorclB8ue170006Ev
00000000000a6708	ldp	x0, x8, [sp, #0xc8]
00000000000a670c	cmp	x0, x8
00000000000a6710	b.eq	0xa6890
00000000000a6714	ldp	x27, x21, [sp, #0x70]
00000000000a6718	cmp	x27, x21
00000000000a671c	b.eq	0xa6890
00000000000a6720	sub	x8, x29, #0xb8
00000000000a6724	mov	x0, x27
00000000000a6728	bl	__ZN13SequenceGraph18GetTrimmedBackboneERKNSt3__16vectorIPKNS_4NodeENS0_9allocatorIS4_EEEE
00000000000a672c	sub	x8, x29, #0xd0
00000000000a6730	add	x0, sp, #0x40
00000000000a6734	sub	x1, x29, #0xb8
00000000000a6738	bl	__ZNK13SequenceGraph34GetOrderedBasesFromOrderedBackboneERKNSt3__16vectorIP6CDAtomNS0_9allocatorIS3_EEEE
00000000000a673c	ldp	x0, x8, [x29, #-0xd0]
00000000000a6740	sub	x2, x8, x0
00000000000a6744	ldp	x1, x8, [sp, #0xc8]
00000000000a6748	sub	x8, x8, x1
00000000000a674c	cmp	x2, x8
00000000000a6750	b.ne	0xa675c
00000000000a6754	bl	0x575e84 ; symbol stub for: _memcmp
00000000000a6758	cbz	w0, 0xa679c
00000000000a675c	mov	w23, #0x0
00000000000a6760	ldur	x0, [x29, #-0xd0]
00000000000a6764	cbz	x0, 0xa6770
00000000000a6768	stur	x0, [x29, #-0xc8]
00000000000a676c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a6770	ldur	x0, [x29, #-0xb8]
00000000000a6774	cbz	x0, 0xa6780
00000000000a6778	stur	x0, [x29, #-0xb0]
00000000000a677c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a6780	cmp	w23, #0x3
00000000000a6784	b.eq	0xa678c
00000000000a6788	cbnz	w23, 0xa688c
00000000000a678c	add	x27, x27, #0x18
00000000000a6790	cmp	x27, x21
00000000000a6794	b.ne	0xa6720
00000000000a6798	b	0xa688c
00000000000a679c	ldp	x24, x23, [x29, #-0xb8]
00000000000a67a0	cmp	x24, x23
00000000000a67a4	b.eq	0xa6810
00000000000a67a8	ldrb	w8, [x19, #0x21a]
00000000000a67ac	cbz	w8, 0xa67dc
00000000000a67b0	cmp	x23, x24
00000000000a67b4	b.eq	0xa67c8
00000000000a67b8	ldr	x0, [x23, #-0x8]!
00000000000a67bc	bl	__ZNK6CDAtom12IsRNAMonomerEv
00000000000a67c0	cbz	w0, 0xa67b0
00000000000a67c4	add	x24, x23, #0x8
00000000000a67c8	ldur	x8, [x29, #-0xb8]
00000000000a67cc	cmp	x24, x8
00000000000a67d0	b.eq	0xa6818
00000000000a67d4	sub	x24, x24, #0x8
00000000000a67d8	b	0xa6804
00000000000a67dc	ldr	x0, [x24]
00000000000a67e0	bl	__ZNK6CDAtom12IsRNAMonomerEv
00000000000a67e4	tbnz	w0, #0x0, 0xa67f8
00000000000a67e8	add	x24, x24, #0x8
00000000000a67ec	cmp	x24, x23
00000000000a67f0	b.ne	0xa67dc
00000000000a67f4	mov	x24, x23
00000000000a67f8	ldur	x8, [x29, #-0xb0]
00000000000a67fc	cmp	x24, x8
00000000000a6800	b.eq	0xa6818
00000000000a6804	ldr	x26, [x24]
; ... (truncated 270 instructions)
```

### `CDFragment::UpdateColoredShapesByAddingBonds(CDObjectSet<CDBond> const&)`

- **符号原名**：`__ZN10CDFragment32UpdateColoredShapesByAddingBondsERK11CDObjectSetI6CDBondE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：404 行

```asm
00000000000a30e0	sub	sp, sp, #0x170
00000000000a30e4	stp	x28, x27, [sp, #0x110]
00000000000a30e8	stp	x26, x25, [sp, #0x120]
00000000000a30ec	stp	x24, x23, [sp, #0x130]
00000000000a30f0	stp	x22, x21, [sp, #0x140]
00000000000a30f4	stp	x20, x19, [sp, #0x150]
00000000000a30f8	stp	x29, x30, [sp, #0x160]
00000000000a30fc	add	x29, sp, #0x160
00000000000a3100	mov	x20, x1
00000000000a3104	mov	x19, x0
00000000000a3108	bl	__ZNK8CDObject9IsUndoingEv
00000000000a310c	tbnz	w0, #0x0, 0xa3118
00000000000a3110	ldrb	w8, [x19, #0x218]
00000000000a3114	cbz	w8, 0xa3138
00000000000a3118	ldp	x29, x30, [sp, #0x160]
00000000000a311c	ldp	x20, x19, [sp, #0x150]
00000000000a3120	ldp	x22, x21, [sp, #0x140]
00000000000a3124	ldp	x24, x23, [sp, #0x130]
00000000000a3128	ldp	x26, x25, [sp, #0x120]
00000000000a312c	ldp	x28, x27, [sp, #0x110]
00000000000a3130	add	sp, sp, #0x170
00000000000a3134	ret
00000000000a3138	ldr	x8, [x19, #0x200]
00000000000a313c	ldr	x9, [x19, #0x208]
00000000000a3140	cmp	x8, x9
00000000000a3144	b.eq	0xa3118
00000000000a3148	ldr	x1, [x20], #0x8
00000000000a314c	add	x0, sp, #0x98
00000000000a3150	mov	x2, x20
00000000000a3154	bl	__ZNSt3__16vectorIP6CDBondNS_9allocatorIS2_EEEC2INS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEELi0EEET_SD_
00000000000a3158	stp	xzr, xzr, [sp, #0x80]
00000000000a315c	str	xzr, [sp, #0x90]
00000000000a3160	add	x20, x19, #0x328
00000000000a3164	ldrb	w8, [x19, #0x3d8]
00000000000a3168	cbnz	w8, 0xa3174
00000000000a316c	mov	x0, x20
00000000000a3170	bl	__ZNK9LazyValueI10RingFinderE11RecalculateEv
00000000000a3174	sub	x21, x29, #0x70
00000000000a3178	sub	x8, x29, #0x70
00000000000a317c	mov	x0, x20
00000000000a3180	mov	x1, #0x0
00000000000a3184	bl	__ZN20ClosedMolecularShape26CreateShapesFromRingFinderERK10RingFinderPK11CDObjectSetI8CDObjectE
00000000000a3188	add	x0, sp, #0x80
00000000000a318c	bl	__ZNSt3__16vectorI20ClosedMolecularShapeNS_9allocatorIS1_EEE13__vdeallocateEv
00000000000a3190	ldur	q0, [x29, #-0x70]
00000000000a3194	str	q0, [sp, #0x80]
00000000000a3198	ldur	x8, [x29, #-0x60]
00000000000a319c	str	x8, [sp, #0x90]
00000000000a31a0	stp	xzr, xzr, [x29, #-0x70]
00000000000a31a4	stur	xzr, [x29, #-0x60]
00000000000a31a8	stur	x21, [x29, #-0x88]
00000000000a31ac	sub	x0, x29, #0x88
00000000000a31b0	bl	__ZNSt3__16vectorI20ClosedMolecularShapeNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000a31b4	ldp	x0, x1, [sp, #0x80]
00000000000a31b8	subs	x8, x1, x0
00000000000a31bc	asr	x8, x8, #3
00000000000a31c0	mov	x20, #-0x3333333333333334
00000000000a31c4	movk	x20, #0xcccd
00000000000a31c8	mul	x8, x8, x20
00000000000a31cc	clz	x8, x8
00000000000a31d0	mov	w9, #0x7e
00000000000a31d4	sub	x8, x9, x8, lsl #1
00000000000a31d8	cmp	x1, x0
00000000000a31dc	csel	x3, xzr, x8, eq
00000000000a31e0	sub	x2, x29, #0x70
00000000000a31e4	mov	w4, #0x1
00000000000a31e8	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERNS_6__lessIvvEEP20ClosedMolecularShapeLb0EEEvT1_S7_T0_NS_15iterator_traitsIS7_E15difference_typeEb
00000000000a31ec	stp	xzr, xzr, [sp, #0x68]
00000000000a31f0	str	xzr, [sp, #0x78]
00000000000a31f4	ldr	x1, [x19, #0x200]
00000000000a31f8	ldr	x2, [x19, #0x208]
00000000000a31fc	sub	x8, x2, x1
00000000000a3200	asr	x8, x8, #3
00000000000a3204	mul	x3, x8, x20
00000000000a3208	add	x0, sp, #0x68
00000000000a320c	bl	__ZNSt3__16vectorI20ClosedMolecularShapeNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
00000000000a3210	add	x20, x19, #0x200
00000000000a3214	mov	x0, x20
00000000000a3218	bl	__ZNSt3__16vectorI20ClosedMolecularShapeNS_9allocatorIS1_EEE7__clearB8ue170006Ev
00000000000a321c	ldp	x0, x1, [sp, #0x68]
00000000000a3220	ldp	x2, x3, [sp, #0x80]
00000000000a3224	add	x23, sp, #0x50
00000000000a3228	sub	x8, x29, #0x70
00000000000a322c	add	x5, sp, #0x50
00000000000a3230	mov	x4, x20
00000000000a3234	bl	__ZNSt3__118__set_intersectionB8ue170006INS_17_ClassicAlgPolicyENS_6__lessIvvEENS_11__wrap_iterIP20ClosedMolecularShapeEES7_S7_S7_NS_20back_insert_iteratorINS_6vectorIS5_NS_9allocatorIS5_EEEEEEEENS_25__set_intersection_resultIT1_T3_T5_EESF_T2_SG_T4_SH_OT0_
00000000000a3238	ldp	x9, x8, [sp, #0x68]
00000000000a323c	ldr	x10, [x19, #0x208]
00000000000a3240	ldr	x11, [x19, #0x200]
00000000000a3244	stp	xzr, xzr, [sp, #0x50]
00000000000a3248	str	xzr, [sp, #0x60]
00000000000a324c	ldp	x21, x22, [sp, #0x80]
00000000000a3250	str	x23, [sp, #0x38]
00000000000a3254	cmp	x21, x22
00000000000a3258	b.eq	0xa356c
00000000000a325c	sub	x25, x8, x9
00000000000a3260	sub	x26, x10, x11
00000000000a3264	ldp	x23, x24, [sp, #0x98]
00000000000a3268	cmp	x23, x24
00000000000a326c	b.eq	0xa3294
00000000000a3270	ldr	x1, [x23]
00000000000a3274	mov	x0, x21
00000000000a3278	bl	__ZNK20ClosedMolecularShape7HasEdgeERK6CDBond
00000000000a327c	cbnz	w0, 0xa3288
00000000000a3280	add	x23, x23, #0x8
00000000000a3284	b	0xa3268
00000000000a3288	add	x0, sp, #0x38
00000000000a328c	mov	x1, x21
00000000000a3290	bl	__ZNSt3__120back_insert_iteratorINS_6vectorI20ClosedMolecularShapeNS_9allocatorIS2_EEEEEaSB8ue170006ERKS2_
00000000000a3294	add	x21, x21, #0x28
00000000000a3298	cmp	x21, x22
00000000000a329c	b.ne	0xa3264
00000000000a32a0	ldp	x9, x8, [sp, #0x50]
00000000000a32a4	cmp	x8, x9
00000000000a32a8	b.eq	0xa356c
00000000000a32ac	stp	xzr, xzr, [sp, #0x38]
00000000000a32b0	str	xzr, [sp, #0x48]
00000000000a32b4	ldp	x8, x9, [sp, #0x68]
00000000000a32b8	ldp	x10, x11, [sp, #0x80]
00000000000a32bc	str	x8, [sp, #0x20]
00000000000a32c0	stp	x10, x9, [x29, #-0x98]
00000000000a32c4	add	x8, sp, #0x38
00000000000a32c8	stp	x8, x11, [x29, #-0xa8]
00000000000a32cc	add	x0, sp, #0x20
00000000000a32d0	sub	x1, x29, #0x90
00000000000a32d4	sub	x2, x29, #0x98
00000000000a32d8	sub	x3, x29, #0xa0
00000000000a32dc	sub	x4, x29, #0xa8
00000000000a32e0	add	x5, sp, #0xb0
00000000000a32e4	bl	__ZNSt3__116__set_differenceB8ue170006INS_17_ClassicAlgPolicyENS_6__lessIvvEERNS_11__wrap_iterIP20ClosedMolecularShapeEES8_S8_S8_RNS_20back_insert_iteratorINS_6vectorIS5_NS_9allocatorIS5_EEEEEEEENS_4pairIu14__remove_cvrefIT1_Eu14__remove_cvrefIT5_EEEOSH_OT2_OT3_OT4_OSJ_OT0_
00000000000a32e8	ldp	x9, x8, [sp, #0x98]
00000000000a32ec	sub	x8, x8, x9
00000000000a32f0	cmp	x8, #0x8
00000000000a32f4	stp	x26, x25, [sp, #0x8]
00000000000a32f8	b.ne	0xa3324
00000000000a32fc	ldp	x9, x8, [sp, #0x50]
00000000000a3300	sub	x8, x8, x9
00000000000a3304	asr	x8, x8, #3
00000000000a3308	mov	x9, #-0x3333333333333334
00000000000a330c	movk	x9, #0xcccd
00000000000a3310	mul	x8, x8, x9
00000000000a3314	cmp	x8, #0x1
00000000000a3318	cset	w8, hi
00000000000a331c	str	w8, [sp, #0x1c]
00000000000a3320	b	0xa3328
00000000000a3324	str	wzr, [sp, #0x1c]
00000000000a3328	ldp	x21, x27, [sp, #0x38]
00000000000a332c	cmp	x21, x27
00000000000a3330	b.eq	0xa3508
00000000000a3334	stp	xzr, xzr, [sp, #0x20]
00000000000a3338	str	xzr, [sp, #0x30]
00000000000a333c	ldp	x22, x25, [sp, #0x50]
00000000000a3340	ldr	w8, [sp, #0x1c]
00000000000a3344	cbz	w8, 0xa33bc
00000000000a3348	add	x8, sp, #0x20
00000000000a334c	stur	x8, [x29, #-0x90]
00000000000a3350	cmp	x22, x25
00000000000a3354	b.eq	0xa3494
00000000000a3358	mov	x0, x22
00000000000a335c	bl	__ZNK20ClosedMolecularShape8GetShapeEv
00000000000a3360	mov	x23, x0
00000000000a3364	ldp	x24, x26, [x0]
00000000000a3368	cmp	x24, x26
00000000000a336c	b.eq	0xa33b4
00000000000a3370	mov	x28, #0x0
00000000000a3374	ldr	x1, [x24]
00000000000a3378	mov	x0, x21
00000000000a337c	bl	__ZNK20ClosedMolecularShape7HasEdgeERK6CDBond
00000000000a3380	add	x28, x28, w0, uxtw
00000000000a3384	add	x24, x24, #0x8
00000000000a3388	cmp	x24, x26
00000000000a338c	b.ne	0xa3374
00000000000a3390	ldp	x9, x8, [x23]
00000000000a3394	sub	x8, x8, x9
00000000000a3398	asr	x8, x8, #3
00000000000a339c	sub	x8, x8, x28
00000000000a33a0	cmp	x28, x8
00000000000a33a4	b.ls	0xa33b4
00000000000a33a8	sub	x0, x29, #0x90
00000000000a33ac	mov	x1, x22
00000000000a33b0	bl	__ZNSt3__120back_insert_iteratorINS_6vectorI20ClosedMolecularShapeNS_9allocatorIS2_EEEEEaSB8ue170006ERKS2_
00000000000a33b4	add	x22, x22, #0x28
00000000000a33b8	b	0xa3350
00000000000a33bc	add	x8, sp, #0x20
00000000000a33c0	stur	x8, [x29, #-0x90]
00000000000a33c4	cmp	x22, x25
00000000000a33c8	b.eq	0xa3494
00000000000a33cc	ldp	x9, x8, [sp, #0x98]
00000000000a33d0	cmp	x8, x9
00000000000a33d4	b.eq	0xa35b0
00000000000a33d8	mov	x0, x22
00000000000a33dc	bl	__ZNK20ClosedMolecularShape8GetShapeEv
00000000000a33e0	mov	x23, x0
00000000000a33e4	ldp	x26, x28, [x0]
00000000000a33e8	cmp	x26, x28
00000000000a33ec	b.eq	0xa3414
00000000000a33f0	mov	x24, #0x0
00000000000a33f4	ldr	x1, [x26]
00000000000a33f8	mov	x0, x21
00000000000a33fc	bl	__ZNK20ClosedMolecularShape7HasEdgeERK6CDBond
00000000000a3400	add	x24, x24, w0, uxtw
00000000000a3404	add	x26, x26, #0x8
00000000000a3408	cmp	x26, x28
00000000000a340c	b.ne	0xa33f4
00000000000a3410	b	0xa3418
00000000000a3414	mov	x24, #0x0
00000000000a3418	mov	x0, x21
00000000000a341c	bl	__ZNK20ClosedMolecularShape8GetShapeEv
00000000000a3420	ldp	x9, x8, [x0]
00000000000a3424	sub	x8, x8, x9
00000000000a3428	cmp	x24, x8, asr #3
00000000000a342c	b.ne	0xa348c
00000000000a3430	ldp	x9, x8, [x23]
00000000000a3434	sub	x8, x8, x9
00000000000a3438	asr	x8, x8, #3
00000000000a343c	subs	x23, x8, x24
00000000000a3440	b.eq	0xa3480
00000000000a3444	ldp	x24, x26, [sp, #0x98]
00000000000a3448	cmp	x24, x26
00000000000a344c	b.eq	0xa3474
00000000000a3450	mov	x28, #0x0
00000000000a3454	ldr	x1, [x24]
00000000000a3458	mov	x0, x22
00000000000a345c	bl	__ZNK20ClosedMolecularShape7HasEdgeERK6CDBond
00000000000a3460	add	x28, x28, w0, uxtw
00000000000a3464	add	x24, x24, #0x8
00000000000a3468	cmp	x24, x26
00000000000a346c	b.ne	0xa3454
00000000000a3470	b	0xa3478
00000000000a3474	mov	x28, #0x0
00000000000a3478	cmp	x23, x28
00000000000a347c	b.ne	0xa348c
00000000000a3480	sub	x0, x29, #0x90
00000000000a3484	mov	x1, x22
00000000000a3488	bl	__ZNSt3__120back_insert_iteratorINS_6vectorI20ClosedMolecularShapeNS_9allocatorIS2_EEEEEaSB8ue170006ERKS2_
00000000000a348c	add	x22, x22, #0x28
00000000000a3490	b	0xa33c4
00000000000a3494	ldp	x22, x23, [sp, #0x20]
00000000000a3498	mov	x2, x22
00000000000a349c	cmp	x22, x23
00000000000a34a0	b.eq	0xa34cc
00000000000a34a4	sub	x8, x29, #0x70
00000000000a34a8	mov	x0, x21
00000000000a34ac	bl	__ZNK20ClosedMolecularShape12GetFillColorEv
00000000000a34b0	sub	x1, x29, #0x70
00000000000a34b4	mov	x0, x22
00000000000a34b8	bl	__ZN20ClosedMolecularShape12SetFillColorERK7CDColor
00000000000a34bc	add	x22, x22, #0x28
00000000000a34c0	cmp	x22, x23
00000000000a34c4	b.ne	0xa34a4
; ... (truncated 154 instructions)
```

### `CDFragment::SplitAtBond(CDBond&)`

- **符号原名**：`__ZN10CDFragment11SplitAtBondER6CDBond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：373 行

```asm
00000000000a516c	sub	sp, sp, #0xd0
00000000000a5170	stp	d11, d10, [sp, #0x50]
00000000000a5174	stp	d9, d8, [sp, #0x60]
00000000000a5178	stp	x28, x27, [sp, #0x70]
00000000000a517c	stp	x26, x25, [sp, #0x80]
00000000000a5180	stp	x24, x23, [sp, #0x90]
00000000000a5184	stp	x22, x21, [sp, #0xa0]
00000000000a5188	stp	x20, x19, [sp, #0xb0]
00000000000a518c	stp	x29, x30, [sp, #0xc0]
00000000000a5190	add	x29, sp, #0xc0
00000000000a5194	ldrb	w8, [x1, #0x38]
00000000000a5198	cbz	w8, 0xa5604
00000000000a519c	ldp	x22, x21, [x1, #0xf0]
00000000000a51a0	cmp	x22, #0x0
00000000000a51a4	ccmp	x21, #0x0, #0x4, ne
00000000000a51a8	b.ne	0xa51b4
00000000000a51ac	mov	x20, #0x0
00000000000a51b0	b	0xa55d8
00000000000a51b4	mov	x19, x0
00000000000a51b8	add	x8, sp, #0x38
00000000000a51bc	stp	xzr, xzr, [sp, #0x40]
00000000000a51c0	add	x25, x8, #0x8
00000000000a51c4	str	x25, [sp, #0x38]
00000000000a51c8	add	x1, sp, #0x38
00000000000a51cc	mov	x0, x22
00000000000a51d0	mov	x2, #0x0
00000000000a51d4	mov	x3, #0x0
00000000000a51d8	mov	w4, #0x0
00000000000a51dc	bl	__ZNK6CDAtom23GetAtomsInSameStructureEP11CDObjectSetIS_ES2_PS0_I6CDBondEb
00000000000a51e0	add	x8, sp, #0x20
00000000000a51e4	stp	xzr, xzr, [sp, #0x28]
00000000000a51e8	add	x26, x8, #0x8
00000000000a51ec	str	x26, [sp, #0x20]
00000000000a51f0	add	x1, sp, #0x20
00000000000a51f4	mov	x0, x21
00000000000a51f8	mov	x2, #0x0
00000000000a51fc	mov	x3, #0x0
00000000000a5200	mov	w4, #0x0
00000000000a5204	bl	__ZNK6CDAtom23GetAtomsInSameStructureEP11CDObjectSetIS_ES2_PS0_I6CDBondEb
00000000000a5208	mov	x0, x22
00000000000a520c	bl	__ZNK8CDObject11GetFragmentEv
00000000000a5210	mov	x23, x0
00000000000a5214	str	x22, [sp, #0x8]
00000000000a5218	add	x0, sp, #0x20
00000000000a521c	add	x1, sp, #0x8
00000000000a5220	bl	__ZNKSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000000a5224	cmp	x26, x0
00000000000a5228	b.eq	0xa5234
00000000000a522c	mov	x20, #0x0
00000000000a5230	b	0xa5380
00000000000a5234	ldr	x27, [sp, #0x48]
00000000000a5238	ldr	x28, [sp, #0x30]
00000000000a523c	add	x8, sp, #0x20
00000000000a5240	add	x9, sp, #0x38
00000000000a5244	cmp	x27, x28
00000000000a5248	csel	x24, x9, x8, lo
00000000000a524c	ldr	x8, [x24, #0x10]
00000000000a5250	cmp	x8, x27
00000000000a5254	b.ne	0xa527c
00000000000a5258	add	x1, sp, #0x38
00000000000a525c	mov	x0, x24
00000000000a5260	bl	__ZNK5CDSetI6CDAtom16CDInstanceIDLessIS0_EE8ContainsERKS3_
00000000000a5264	cbz	w0, 0xa527c
00000000000a5268	mov	x0, x22
00000000000a526c	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000000a5270	ldp	x8, x9, [x0]
00000000000a5274	cmp	x8, x9
00000000000a5278	b.eq	0xa522c
00000000000a527c	ldr	x8, [x24, #0x10]
00000000000a5280	ldr	x9, [sp, #0x30]
00000000000a5284	cmp	x8, x9
00000000000a5288	b.ne	0xa52b0
00000000000a528c	add	x1, sp, #0x20
00000000000a5290	mov	x0, x24
00000000000a5294	bl	__ZNK5CDSetI6CDAtom16CDInstanceIDLessIS0_EE8ContainsERKS3_
00000000000a5298	cbz	w0, 0xa52b0
00000000000a529c	mov	x0, x21
00000000000a52a0	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000000a52a4	ldp	x8, x9, [x0]
00000000000a52a8	cmp	x8, x9
00000000000a52ac	b.eq	0xa522c
00000000000a52b0	ldr	x0, [x21, #0x70]
00000000000a52b4	adrp	x8, 1259 ; 0x590000
00000000000a52b8	add	x8, x8, #0xd94
00000000000a52bc	ldr	w1, [x8]
00000000000a52c0	bl	__ZN4Page14MakeCDFragmentEi
00000000000a52c4	mov	x20, x0
00000000000a52c8	ldr	x1, [x23, #0x30]
00000000000a52cc	ldr	x8, [x0]
00000000000a52d0	ldr	x8, [x8, #0x48]
00000000000a52d4	blr	x8
00000000000a52d8	str	x23, [sp]
00000000000a52dc	ldr	x23, [x24]
00000000000a52e0	cmp	x27, x28
00000000000a52e4	csel	x24, x25, x26, lo
00000000000a52e8	cmp	x23, x24
00000000000a52ec	b.eq	0xa536c
00000000000a52f0	ldr	x0, [x23, #0x20]
00000000000a52f4	ldr	x8, [x0]
00000000000a52f8	ldr	x8, [x8, #0x48]
00000000000a52fc	mov	x1, x20
00000000000a5300	blr	x8
00000000000a5304	ldr	x0, [x23, #0x20]
00000000000a5308	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000000a530c	ldp	x25, x26, [x0]
00000000000a5310	cmp	x25, x26
00000000000a5314	b.eq	0xa5334
00000000000a5318	ldr	x0, [x25]
00000000000a531c	ldr	x8, [x0]
00000000000a5320	ldr	x8, [x8, #0x48]
00000000000a5324	mov	x1, x20
00000000000a5328	blr	x8
00000000000a532c	add	x25, x25, #0x8
00000000000a5330	b	0xa5310
00000000000a5334	ldr	x9, [x23, #0x8]
00000000000a5338	cbz	x9, 0xa534c
00000000000a533c	mov	x8, x9
00000000000a5340	ldr	x9, [x9]
00000000000a5344	cbnz	x9, 0xa533c
00000000000a5348	b	0xa5360
00000000000a534c	ldr	x8, [x23, #0x10]
00000000000a5350	ldr	x9, [x8]
00000000000a5354	cmp	x9, x23
00000000000a5358	mov	x23, x8
00000000000a535c	b.ne	0xa534c
00000000000a5360	mov	x23, x8
00000000000a5364	cmp	x8, x24
00000000000a5368	b.ne	0xa52f0
00000000000a536c	ldr	x8, [sp]
00000000000a5370	ldr	x0, [x8, #0x30]
00000000000a5374	cbz	x0, 0xa5380
00000000000a5378	mov	w1, #0x3
00000000000a537c	bl	__ZN16CDGroupLikeThing20NotifyMembersChangedENS_16MemberChangeTypeE
00000000000a5380	ldr	x1, [sp, #0x28]
00000000000a5384	add	x0, sp, #0x20
00000000000a5388	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000a538c	ldr	x1, [sp, #0x40]
00000000000a5390	add	x0, sp, #0x38
00000000000a5394	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000a5398	mov	x0, x22
00000000000a539c	bl	__ZNK6CDAtom10IsTerminusEv
00000000000a53a0	tbnz	w0, #0x0, 0xa55d0
00000000000a53a4	mov	x0, x22
00000000000a53a8	bl	__ZNK6CDAtom16IsUnlinkedBranchEv
00000000000a53ac	tbnz	w0, #0x0, 0xa55d0
00000000000a53b0	mov	x0, x21
00000000000a53b4	bl	__ZNK6CDAtom10IsTerminusEv
00000000000a53b8	tbnz	w0, #0x0, 0xa55d0
00000000000a53bc	mov	x0, x21
00000000000a53c0	bl	__ZNK6CDAtom16IsUnlinkedBranchEv
00000000000a53c4	cbz	x20, 0xa55d0
00000000000a53c8	tbnz	w0, #0x0, 0xa55d0
00000000000a53cc	stp	xzr, xzr, [sp, #0x38]
00000000000a53d0	str	xzr, [sp, #0x48]
00000000000a53d4	ldr	x25, [x19, #0xb0]
00000000000a53d8	add	x23, x19, #0xb8
00000000000a53dc	cmp	x25, x23
00000000000a53e0	b.eq	0xa55c8
00000000000a53e4	add	x8, sp, #0x38
00000000000a53e8	add	x21, x8, #0x10
00000000000a53ec	mov	x24, #0x7ffffffffffffff8
00000000000a53f0	mov	x26, #0x1fffffffffffffff
00000000000a53f4	ldr	x0, [x25, #0x20]
00000000000a53f8	ldr	x8, [x0]
00000000000a53fc	ldr	x9, [x8, #0x1f8]
00000000000a5400	add	x8, sp, #0x20
00000000000a5404	blr	x9
00000000000a5408	ldr	x8, [x19]
00000000000a540c	ldr	x9, [x8, #0x1f8]
00000000000a5410	add	x8, sp, #0x8
00000000000a5414	mov	x0, x19
00000000000a5418	blr	x9
00000000000a541c	ldp	d8, d9, [sp, #0x20]
00000000000a5420	ldp	d11, d10, [sp, #0x8]
00000000000a5424	ldr	x8, [x20]
00000000000a5428	ldr	x9, [x8, #0x1f8]
00000000000a542c	add	x8, sp, #0x8
00000000000a5430	mov	x0, x20
00000000000a5434	blr	x9
00000000000a5438	fsub	d0, d8, d11
00000000000a543c	fsub	d1, d9, d10
00000000000a5440	fmul	d1, d1, d1
00000000000a5444	fmadd	d0, d0, d0, d1
00000000000a5448	ldp	d1, d2, [sp, #0x20]
00000000000a544c	ldp	d3, d4, [sp, #0x8]
00000000000a5450	fsub	d1, d1, d3
00000000000a5454	fsqrt	d0, d0
00000000000a5458	fsub	d2, d2, d4
00000000000a545c	fmul	d2, d2, d2
00000000000a5460	fmadd	d1, d1, d1, d2
00000000000a5464	fsqrt	d1, d1
00000000000a5468	fcmp	d1, d0
00000000000a546c	b.pl	0xa5550
00000000000a5470	ldr	x0, [x25, #0x20]
00000000000a5474	ldr	x8, [x0]
00000000000a5478	ldr	x8, [x8, #0x4d8]
00000000000a547c	blr	x8
00000000000a5480	mov	x22, x0
00000000000a5484	mov	x1, x20
00000000000a5488	bl	__ZN11CDObjectTag8SetOwnerEP8CDObject
00000000000a548c	ldr	x8, [x25, #0x20]
00000000000a5490	add	x1, x8, #0x248
00000000000a5494	ldr	x8, [x20]
00000000000a5498	ldr	x8, [x8, #0x150]
00000000000a549c	mov	x0, x20
00000000000a54a0	mov	x2, x22
00000000000a54a4	mov	w3, #0x0
00000000000a54a8	blr	x8
00000000000a54ac	ldp	x8, x9, [sp, #0x40]
00000000000a54b0	cmp	x8, x9
00000000000a54b4	b.eq	0xa54c8
00000000000a54b8	ldr	x9, [x25, #0x20]
00000000000a54bc	str	x9, [x8], #0x8
00000000000a54c0	str	x8, [sp, #0x40]
00000000000a54c4	b	0xa5550
00000000000a54c8	ldr	x9, [sp, #0x38]
00000000000a54cc	sub	x8, x8, x9
00000000000a54d0	asr	x22, x8, #3
00000000000a54d4	add	x9, x22, #0x1
00000000000a54d8	lsr	x10, x9, #61
00000000000a54dc	cbnz	x10, 0xa5668
00000000000a54e0	asr	x10, x8, #2
00000000000a54e4	cmp	x10, x9
00000000000a54e8	csel	x9, x10, x9, hi
00000000000a54ec	cmp	x8, x24
00000000000a54f0	csel	x1, x9, x26, lo
00000000000a54f4	cbz	x1, 0xa5504
00000000000a54f8	mov	x0, x21
00000000000a54fc	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP11CDObjectTagEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000000a5500	b	0xa5508
00000000000a5504	mov	x0, #0x0
00000000000a5508	add	x9, x0, x22, lsl #3
00000000000a550c	ldr	x8, [x25, #0x20]
00000000000a5510	mov	x10, x9
00000000000a5514	str	x8, [x10], #0x8
00000000000a5518	ldp	x11, x8, [sp, #0x38]
00000000000a551c	cmp	x8, x11
00000000000a5520	b.eq	0xa5538
00000000000a5524	ldr	x12, [x8, #-0x8]!
00000000000a5528	str	x12, [x9, #-0x8]!
00000000000a552c	cmp	x8, x11
00000000000a5530	b.ne	0xa5524
00000000000a5534	ldr	x8, [sp, #0x38]
00000000000a5538	add	x11, x0, x1, lsl #3
00000000000a553c	stp	x9, x10, [sp, #0x38]
00000000000a5540	str	x11, [sp, #0x48]
00000000000a5544	cbz	x8, 0xa5550
00000000000a5548	mov	x0, x8
00000000000a554c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a5550	ldr	x9, [x25, #0x8]
; ... (truncated 123 instructions)
```

### `CDFragment::DrawAssignmentFlag(ObjectHighlighterBase const&, std::__1::set<CDObjectTag*, std::__1::less<CDObjectTag*>, std::__1::allocator<CDObjectTag*>> const&) const`

- **符号原名**：`__ZNK10CDFragment18DrawAssignmentFlagERK21ObjectHighlighterBaseRKNSt3__13setIP11CDObjectTagNS3_4lessIS6_EENS3_9allocatorIS6_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：337 行

```asm
00000000000a3ffc	stp	d11, d10, [sp, #-0x80]!
00000000000a4000	stp	d9, d8, [sp, #0x10]
00000000000a4004	stp	x28, x27, [sp, #0x20]
00000000000a4008	stp	x26, x25, [sp, #0x30]
00000000000a400c	stp	x24, x23, [sp, #0x40]
00000000000a4010	stp	x22, x21, [sp, #0x50]
00000000000a4014	stp	x20, x19, [sp, #0x60]
00000000000a4018	stp	x29, x30, [sp, #0x70]
00000000000a401c	add	x29, sp, #0x70
00000000000a4020	sub	sp, sp, #0x1e0
00000000000a4024	str	x2, [sp, #0x18]
00000000000a4028	ldr	x11, [x0, #0x1e0]
00000000000a402c	cbz	x11, 0xa446c
00000000000a4030	add	x8, sp, #0xa8
00000000000a4034	add	x9, x8, #0x8
00000000000a4038	stp	xzr, xzr, [sp, #0xb0]
00000000000a403c	str	x9, [sp, #0xa8]
00000000000a4040	ldp	x12, x8, [x11, #0x38]
00000000000a4044	cmp	x12, x8
00000000000a4048	b.eq	0xa4460
00000000000a404c	stp	x9, x1, [sp]
00000000000a4050	adrp	x9, 1494 ; 0x67a000
00000000000a4054	ldr	x9, [x9, #0x9e8] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000000a4058	ldr	x10, [sp, #0x18]
00000000000a405c	add	x27, x10, #0x8
00000000000a4060	ldr	x10, [x9]
00000000000a4064	ldr	x9, [x9, #0x18]
00000000000a4068	stp	x9, x10, [sp, #0x38]
00000000000a406c	add	x10, sp, #0xc8
00000000000a4070	add	x9, x10, #0x10
00000000000a4074	str	x9, [sp, #0x48]
00000000000a4078	add	x9, x10, #0x78
00000000000a407c	str	x9, [sp, #0x50]
00000000000a4080	adrp	x9, 1254 ; 0x58a000
00000000000a4084	ldr	d8, [x9, #0x3d0]
00000000000a4088	add	x21, sp, #0x90
00000000000a408c	adrp	x9, 1494 ; 0x67a000
00000000000a4090	ldr	x9, [x9, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000000a4094	add	x9, x9, #0x10
00000000000a4098	str	x9, [sp, #0x30]
00000000000a409c	str	x11, [sp, #0x10]
00000000000a40a0	ldr	x9, [x12]
00000000000a40a4	ldr	x19, [x9, #0xf0]
00000000000a40a8	add	x9, x9, #0xf8
00000000000a40ac	str	x9, [sp, #0x20]
00000000000a40b0	cmp	x19, x9
00000000000a40b4	b.eq	0xa43c8
00000000000a40b8	str	x12, [sp, #0x28]
00000000000a40bc	ldr	d9, [x19, #0x28]
00000000000a40c0	ldr	d0, [x19, #0x28]
00000000000a40c4	fdiv	d0, d0, d9
00000000000a40c8	ldr	x8, [sp, #0x18]
00000000000a40cc	ldr	x20, [x8]
00000000000a40d0	fcmp	d0, d8
00000000000a40d4	ccmp	x20, x27, #0x4, gt
00000000000a40d8	b.eq	0xa4380
00000000000a40dc	ldr	d10, [x19, #0x20]
00000000000a40e0	ldr	x0, [x20, #0x20]
00000000000a40e4	bl	__ZNK11CDObjectTag14GetStringValueEv
00000000000a40e8	ldrsb	w8, [x0, #0x17]
00000000000a40ec	tbnz	w8, #0x1f, 0xa4104
00000000000a40f0	ldr	q0, [x0]
00000000000a40f4	ldr	x8, [x0, #0x10]
00000000000a40f8	str	x8, [sp, #0xa0]
00000000000a40fc	str	q0, [sp, #0x90]
00000000000a4100	b	0xa4110
00000000000a4104	ldp	x1, x2, [x0]
00000000000a4108	add	x0, sp, #0x90
00000000000a410c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000000a4110	ldrsb	w8, [sp, #0xa7]
00000000000a4114	and	x25, x8, #0xff
00000000000a4118	lsr	w22, w8, #31
00000000000a411c	cmp	w8, #0x0
00000000000a4120	ldp	x24, x26, [sp, #0x90]
00000000000a4124	csel	x2, x26, x25, lt
00000000000a4128	cmp	x2, #0x1
00000000000a412c	b.lt	0xa433c
00000000000a4130	cmp	w8, #0x0
00000000000a4134	csel	x23, x24, x21, lt
00000000000a4138	add	x28, x23, x2
00000000000a413c	mov	x0, x23
00000000000a4140	mov	w1, #0x2c
00000000000a4144	bl	0x575e78 ; symbol stub for: _memchr
00000000000a4148	cbz	x0, 0xa433c
00000000000a414c	ldrb	w8, [x0]
00000000000a4150	cmp	w8, #0x2c
00000000000a4154	b.eq	0xa416c
00000000000a4158	add	x0, x0, #0x1
00000000000a415c	sub	x2, x28, x0
00000000000a4160	cmp	x2, #0x1
00000000000a4164	b.ge	0xa4140
00000000000a4168	b	0xa433c
00000000000a416c	cmp	x0, x28
00000000000a4170	b.eq	0xa433c
00000000000a4174	sub	x8, x0, x23
00000000000a4178	cmn	x8, #0x1
00000000000a417c	b.eq	0xa433c
00000000000a4180	stp	xzr, xzr, [sp, #0x80]
00000000000a4184	tst	w22, #0x1
00000000000a4188	csel	x2, x26, x25, ne
00000000000a418c	csel	x22, x24, x21, ne
00000000000a4190	add	x23, x22, x2
00000000000a4194	cmp	x2, #0x1
00000000000a4198	b.lt	0xa41c8
00000000000a419c	mov	x0, x22
00000000000a41a0	mov	w1, #0x2c
00000000000a41a4	bl	0x575e78 ; symbol stub for: _memchr
00000000000a41a8	cbz	x0, 0xa41c8
00000000000a41ac	ldrb	w8, [x0]
00000000000a41b0	cmp	w8, #0x2c
00000000000a41b4	b.eq	0xa41cc
00000000000a41b8	add	x0, x0, #0x1
00000000000a41bc	sub	x2, x23, x0
00000000000a41c0	cmp	x2, #0x0
00000000000a41c4	b.gt	0xa41a0
00000000000a41c8	mov	x0, x23
00000000000a41cc	sub	x8, x0, x22
00000000000a41d0	cmp	x0, x23
00000000000a41d4	csinv	x3, x8, xzr, ne
00000000000a41d8	add	x0, sp, #0x68
00000000000a41dc	add	x1, sp, #0x90
00000000000a41e0	add	x4, sp, #0xc8
00000000000a41e4	mov	x2, #0x0
00000000000a41e8	bl	0x575548 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000000a41ec	ldrb	w8, [sp, #0xa7]
00000000000a41f0	sxtb	w9, w8
00000000000a41f4	cmp	w9, #0x0
00000000000a41f8	ldp	x10, x9, [sp, #0x90]
00000000000a41fc	csel	x2, x9, x8, lt
00000000000a4200	csel	x22, x10, x21, lt
00000000000a4204	add	x23, x22, x2
00000000000a4208	cmp	x2, #0x1
00000000000a420c	b.lt	0xa423c
00000000000a4210	mov	x0, x22
00000000000a4214	mov	w1, #0x2c
00000000000a4218	bl	0x575e78 ; symbol stub for: _memchr
00000000000a421c	cbz	x0, 0xa423c
00000000000a4220	ldrb	w8, [x0]
00000000000a4224	cmp	w8, #0x2c
00000000000a4228	b.eq	0xa4240
00000000000a422c	add	x0, x0, #0x1
00000000000a4230	sub	x2, x23, x0
00000000000a4234	cmp	x2, #0x0
00000000000a4238	b.gt	0xa4214
00000000000a423c	mov	x0, x23
00000000000a4240	sub	x8, x0, x22
00000000000a4244	cmp	x0, x23
00000000000a4248	csinc	x2, xzr, x8, eq
00000000000a424c	add	x0, sp, #0x90
00000000000a4250	mov	x1, #0x0
00000000000a4254	bl	0x57547c ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
00000000000a4258	add	x0, sp, #0xc8
00000000000a425c	add	x1, sp, #0x68
00000000000a4260	mov	w2, #0x8
00000000000a4264	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000000a4268	add	x0, sp, #0xc8
00000000000a426c	add	x1, sp, #0x88
00000000000a4270	bl	0x575614 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERd
00000000000a4274	add	x0, sp, #0xc8
00000000000a4278	add	x1, sp, #0xc7
00000000000a427c	bl	__ZNSt3__1rsB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_istreamIT_T0_EES7_RS4_
00000000000a4280	add	x0, sp, #0xc8
00000000000a4284	add	x1, sp, #0x80
00000000000a4288	bl	0x575614 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERd
00000000000a428c	ldp	x9, x8, [sp, #0x38]
00000000000a4290	str	x8, [sp, #0xc8]
00000000000a4294	ldur	x8, [x8, #-0x18]
00000000000a4298	add	x10, sp, #0xc8
00000000000a429c	str	x9, [x10, x8]
00000000000a42a0	ldr	x8, [sp, #0x30]
00000000000a42a4	str	x8, [sp, #0xd8]
00000000000a42a8	ldrsb	w8, [sp, #0x12f]
00000000000a42ac	tbz	w8, #0x1f, 0xa42b8
00000000000a42b0	ldr	x0, [sp, #0x118]
00000000000a42b4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a42b8	ldr	x0, [sp, #0x48]
00000000000a42bc	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000000a42c0	adrp	x8, 1494 ; 0x67a000
00000000000a42c4	ldr	x8, [x8, #0x9e8] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000000a42c8	add	x1, x8, #0x8
00000000000a42cc	add	x0, sp, #0xc8
00000000000a42d0	bl	0x575608 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
00000000000a42d4	ldr	x0, [sp, #0x50]
00000000000a42d8	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000000a42dc	ldr	d0, [sp, #0x88]
00000000000a42e0	fcmp	d10, d0
00000000000a42e4	b.le	0xa4304
00000000000a42e8	ldr	d0, [sp, #0x80]
00000000000a42ec	fcmp	d10, d0
00000000000a42f0	b.pl	0xa4304
00000000000a42f4	add	x0, sp, #0xa8
00000000000a42f8	ldr	x1, [sp, #0x28]
00000000000a42fc	mov	x2, x1
00000000000a4300	bl	__ZNSt3__16__treeIP16MassSpecFragmentNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000a4304	ldrsb	w8, [sp, #0x7f]
00000000000a4308	tbz	w8, #0x1f, 0xa4314
00000000000a430c	ldr	x0, [sp, #0x68]
00000000000a4310	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a4314	ldrsb	w8, [sp, #0xa7]
00000000000a4318	and	x25, x8, #0xff
00000000000a431c	cmp	w8, #0x0
00000000000a4320	cset	w22, lt
00000000000a4324	ldp	x24, x26, [sp, #0x90]
00000000000a4328	csel	x2, x26, x25, lt
00000000000a432c	csel	x23, x24, x21, lt
00000000000a4330	add	x28, x23, x2
00000000000a4334	cmp	x2, #0x1
00000000000a4338	b.ge	0xa413c
00000000000a433c	tbz	w22, #0x0, 0xa4348
00000000000a4340	mov	x0, x24
00000000000a4344	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a4348	ldr	x9, [x20, #0x8]
00000000000a434c	cbz	x9, 0xa4360
00000000000a4350	mov	x8, x9
00000000000a4354	ldr	x9, [x9]
00000000000a4358	cbnz	x9, 0xa4350
00000000000a435c	b	0xa4374
00000000000a4360	ldr	x8, [x20, #0x10]
00000000000a4364	ldr	x9, [x8]
00000000000a4368	cmp	x9, x20
00000000000a436c	mov	x20, x8
00000000000a4370	b.ne	0xa4360
00000000000a4374	mov	x20, x8
00000000000a4378	cmp	x8, x27
00000000000a437c	b.ne	0xa40e0
00000000000a4380	ldr	x9, [x19, #0x8]
00000000000a4384	cbz	x9, 0xa4398
00000000000a4388	mov	x8, x9
00000000000a438c	ldr	x9, [x9]
00000000000a4390	cbnz	x9, 0xa4388
00000000000a4394	b	0xa43ac
00000000000a4398	ldr	x8, [x19, #0x10]
00000000000a439c	ldr	x9, [x8]
00000000000a43a0	cmp	x9, x19
00000000000a43a4	mov	x19, x8
00000000000a43a8	b.ne	0xa4398
00000000000a43ac	mov	x19, x8
00000000000a43b0	ldr	x9, [sp, #0x20]
00000000000a43b4	cmp	x8, x9
00000000000a43b8	b.ne	0xa40c0
00000000000a43bc	ldr	x11, [sp, #0x10]
00000000000a43c0	ldr	x8, [x11, #0x40]
00000000000a43c4	ldr	x12, [sp, #0x28]
00000000000a43c8	add	x12, x12, #0x8
00000000000a43cc	cmp	x12, x8
00000000000a43d0	b.ne	0xa40a0
00000000000a43d4	ldr	x20, [sp, #0xa8]
00000000000a43d8	ldp	x22, x21, [sp]
00000000000a43dc	cmp	x20, x22
00000000000a43e0	b.eq	0xa4460
; ... (truncated 87 instructions)
```

### `CDFragment::CDFragment(Page*)`

- **符号原名**：`__ZN10CDFragmentC2EP4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：250 行

```asm
00000000000a293c	sub	sp, sp, #0x80
00000000000a2940	stp	x24, x23, [sp, #0x40]
00000000000a2944	stp	x22, x21, [sp, #0x50]
00000000000a2948	stp	x20, x19, [sp, #0x60]
00000000000a294c	stp	x29, x30, [sp, #0x70]
00000000000a2950	add	x29, sp, #0x70
00000000000a2954	mov	x19, x0
00000000000a2958	adrp	x8, 1496 ; 0x67a000
00000000000a295c	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000000a2960	ldr	x8, [x8]
00000000000a2964	str	x8, [sp, #0x38]
00000000000a2968	bl	__ZN16CDGroupLikeThingC2EP4Page
00000000000a296c	adrp	x8, 1502 ; 0x680000
00000000000a2970	add	x8, x8, #0xf68
00000000000a2974	str	x8, [x0]
00000000000a2978	add	x8, x0, #0x1e0
00000000000a297c	add	x20, x0, #0x220
00000000000a2980	movi.2d	v0, #0000000000000000
00000000000a2984	stp	q0, q0, [x0, #0x1e0]
00000000000a2988	str	q0, [x0, #0x200]
00000000000a298c	stur	q0, [x8, #0x2b]
00000000000a2990	mov	x0, x20
00000000000a2994	mov	x1, #0x0
00000000000a2998	mov	x2, #0x0
00000000000a299c	bl	0x5737e4 ; symbol stub for: __ZN12SubscriptionC1EyP15BroadcasterBase
00000000000a29a0	movi.2d	v0, #0000000000000000
00000000000a29a4	stp	q0, q0, [x19, #0x290]
00000000000a29a8	str	q0, [x19, #0x2b0]
00000000000a29ac	str	xzr, [x19, #0x2c0]
00000000000a29b0	stp	q0, q0, [x19, #0x270]
00000000000a29b4	stp	q0, q0, [x19, #0x250]
00000000000a29b8	stp	q0, q0, [x19, #0x230]
00000000000a29bc	add	x8, x19, #0x280
00000000000a29c0	str	x8, [x19, #0x278]
00000000000a29c4	add	x8, x19, #0x298
00000000000a29c8	str	xzr, [x19, #0x298]
00000000000a29cc	str	xzr, [x19, #0x2a8]
00000000000a29d0	str	xzr, [x19, #0x2a0]
00000000000a29d4	str	x8, [x19, #0x290]
00000000000a29d8	str	xzr, [x19, #0x2b8]
00000000000a29dc	str	xzr, [x19, #0x2b0]
00000000000a29e0	strb	wzr, [x19, #0x2c0]
00000000000a29e4	add	x0, x19, #0x2e8
00000000000a29e8	str	xzr, [x19, #0x300]
00000000000a29ec	str	xzr, [x19, #0x2d0]
00000000000a29f0	str	xzr, [x19, #0x2c8]
00000000000a29f4	strb	wzr, [x19, #0x2e0]
00000000000a29f8	str	xzr, [x19, #0x2d8]
00000000000a29fc	add	x8, x19, #0x378
00000000000a2a00	stp	q0, q0, [x19, #0x3a0]
00000000000a2a04	stp	q0, q0, [x19, #0x380]
00000000000a2a08	stp	q0, q0, [x19, #0x360]
00000000000a2a0c	stp	q0, q0, [x19, #0x340]
00000000000a2a10	stp	q0, q0, [x19, #0x320]
00000000000a2a14	str	x8, [x19, #0x370]
00000000000a2a18	add	x8, x19, #0x390
00000000000a2a1c	str	xzr, [x19, #0x398]
00000000000a2a20	str	xzr, [x19, #0x390]
00000000000a2a24	str	x8, [x19, #0x388]
00000000000a2a28	str	xzr, [x19, #0x3a8]
00000000000a2a2c	str	xzr, [x19, #0x3a0]
00000000000a2a30	strb	wzr, [x19, #0x3b8]
00000000000a2a34	str	xzr, [x19, #0x3b0]
00000000000a2a38	str	xzr, [x19, #0x3f8]
00000000000a2a3c	str	xzr, [x19, #0x418]
00000000000a2a40	str	xzr, [x19, #0x3c8]
00000000000a2a44	str	xzr, [x19, #0x3c0]
00000000000a2a48	strb	wzr, [x19, #0x3d8]
00000000000a2a4c	str	xzr, [x19, #0x3d0]
00000000000a2a50	add	x8, x19, #0x428
00000000000a2a54	str	xzr, [x19, #0x430]
00000000000a2a58	str	xzr, [x19, #0x428]
00000000000a2a5c	str	x8, [x19, #0x420]
00000000000a2a60	strb	wzr, [x19, #0x438]
00000000000a2a64	str	xzr, [x19, #0x458]
00000000000a2a68	str	xzr, [x19, #0x4a8]
00000000000a2a6c	str	xzr, [x19, #0x4c8]
00000000000a2a70	str	xzr, [x19, #0x480]
00000000000a2a74	str	xzr, [x19, #0x478]
00000000000a2a78	strb	wzr, [x19, #0x488]
00000000000a2a7c	adrp	x8, 1503 ; 0x681000
00000000000a2a80	add	x8, x8, #0x500
00000000000a2a84	stp	x8, x19, [sp, #0x18]
00000000000a2a88	add	x22, sp, #0x18
00000000000a2a8c	str	x22, [sp, #0x30]
00000000000a2a90	add	x1, sp, #0x18
00000000000a2a94	bl	__ZNSt3__18functionIF10RingFindervEEaSERKS3_
00000000000a2a98	strb	wzr, [x19, #0x2e0]
00000000000a2a9c	ldr	x0, [sp, #0x30]
00000000000a2aa0	cmp	x0, x22
00000000000a2aa4	b.eq	0xa2ab4
00000000000a2aa8	cbz	x0, 0xa2ac8
00000000000a2aac	mov	w8, #0x5
00000000000a2ab0	b	0xa2abc
00000000000a2ab4	mov	w8, #0x4
00000000000a2ab8	add	x0, sp, #0x18
00000000000a2abc	ldr	x9, [x0]
00000000000a2ac0	ldr	x8, [x9, x8, lsl #3]
00000000000a2ac4	blr	x8
00000000000a2ac8	adrp	x8, 1503 ; 0x681000
00000000000a2acc	add	x8, x8, #0x590
00000000000a2ad0	stp	x8, x19, [sp, #0x18]
00000000000a2ad4	add	x22, sp, #0x18
00000000000a2ad8	str	x22, [sp, #0x30]
00000000000a2adc	add	x0, x19, #0x3e0
00000000000a2ae0	add	x1, sp, #0x18
00000000000a2ae4	bl	__ZNSt3__18functionIF10RingFindervEEaSERKS3_
00000000000a2ae8	strb	wzr, [x19, #0x3d8]
00000000000a2aec	ldr	x0, [sp, #0x30]
00000000000a2af0	cmp	x0, x22
00000000000a2af4	b.eq	0xa2b04
00000000000a2af8	cbz	x0, 0xa2b18
00000000000a2afc	mov	w8, #0x5
00000000000a2b00	b	0xa2b0c
00000000000a2b04	mov	w8, #0x4
00000000000a2b08	add	x0, sp, #0x18
00000000000a2b0c	ldr	x9, [x0]
00000000000a2b10	ldr	x8, [x9, x8, lsl #3]
00000000000a2b14	blr	x8
00000000000a2b18	adrp	x8, 1503 ; 0x681000
00000000000a2b1c	add	x8, x8, #0x610
00000000000a2b20	stp	x8, x19, [sp, #0x18]
00000000000a2b24	add	x22, sp, #0x18
00000000000a2b28	str	x22, [sp, #0x30]
00000000000a2b2c	add	x0, x19, #0x440
00000000000a2b30	add	x1, sp, #0x18
00000000000a2b34	bl	__ZNSt3__18functionIF19SequenceBondsRoutervEEaSERKS3_
00000000000a2b38	strb	wzr, [x19, #0x438]
00000000000a2b3c	ldr	x0, [sp, #0x30]
00000000000a2b40	cmp	x0, x22
00000000000a2b44	b.eq	0xa2b54
00000000000a2b48	cbz	x0, 0xa2b68
00000000000a2b4c	mov	w8, #0x5
00000000000a2b50	b	0xa2b5c
00000000000a2b54	mov	w8, #0x4
00000000000a2b58	add	x0, sp, #0x18
00000000000a2b5c	ldr	x9, [x0]
00000000000a2b60	ldr	x8, [x9, x8, lsl #3]
00000000000a2b64	blr	x8
00000000000a2b68	adrp	x8, 1503 ; 0x681000
00000000000a2b6c	add	x8, x8, #0x6a0
00000000000a2b70	stp	x8, x19, [sp, #0x18]
00000000000a2b74	add	x22, sp, #0x18
00000000000a2b78	str	x22, [sp, #0x30]
00000000000a2b7c	add	x0, x19, #0x490
00000000000a2b80	add	x1, sp, #0x18
00000000000a2b84	bl	__ZNSt3__18functionIFdvEEaSERKS2_
00000000000a2b88	strb	wzr, [x19, #0x488]
00000000000a2b8c	ldr	x0, [sp, #0x30]
00000000000a2b90	cmp	x0, x22
00000000000a2b94	b.eq	0xa2ba4
00000000000a2b98	cbz	x0, 0xa2bb8
00000000000a2b9c	mov	w8, #0x5
00000000000a2ba0	b	0xa2bac
00000000000a2ba4	mov	w8, #0x4
00000000000a2ba8	add	x0, sp, #0x18
00000000000a2bac	ldr	x9, [x0]
00000000000a2bb0	ldr	x8, [x9, x8, lsl #3]
00000000000a2bb4	blr	x8
00000000000a2bb8	ldr	x0, [x19, #0x70]
00000000000a2bbc	adrp	x8, 1503 ; 0x681000
00000000000a2bc0	add	x8, x8, #0x730
00000000000a2bc4	stp	x8, x19, [sp, #0x18]
00000000000a2bc8	add	x8, sp, #0x18
00000000000a2bcc	str	x8, [sp, #0x30]
00000000000a2bd0	add	x8, sp, #0x8
00000000000a2bd4	add	x1, sp, #0x18
00000000000a2bd8	bl	__ZN4Page23SubscribeToObjectChangeERKNSt3__18functionIFvPK8CDObjectNS2_10ChangeTypeEEEE
00000000000a2bdc	add	x1, sp, #0x8
00000000000a2be0	mov	x0, x20
00000000000a2be4	bl	0x5737fc ; symbol stub for: __ZN12SubscriptionaSERKS_
00000000000a2be8	add	x0, sp, #0x8
00000000000a2bec	bl	0x5737f0 ; symbol stub for: __ZN12SubscriptionD1Ev
00000000000a2bf0	ldr	x0, [sp, #0x30]
00000000000a2bf4	add	x8, sp, #0x18
00000000000a2bf8	cmp	x0, x8
00000000000a2bfc	b.eq	0xa2c0c
00000000000a2c00	cbz	x0, 0xa2c20
00000000000a2c04	mov	w8, #0x5
00000000000a2c08	b	0xa2c14
00000000000a2c0c	mov	w8, #0x4
00000000000a2c10	add	x0, sp, #0x18
00000000000a2c14	ldr	x9, [x0]
00000000000a2c18	ldr	x8, [x9, x8, lsl #3]
00000000000a2c1c	blr	x8
00000000000a2c20	ldr	x8, [sp, #0x38]
00000000000a2c24	adrp	x9, 1496 ; 0x67a000
00000000000a2c28	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000000a2c2c	ldr	x9, [x9]
00000000000a2c30	cmp	x9, x8
00000000000a2c34	b.ne	0xa2c54
00000000000a2c38	mov	x0, x19
00000000000a2c3c	ldp	x29, x30, [sp, #0x70]
00000000000a2c40	ldp	x20, x19, [sp, #0x60]
00000000000a2c44	ldp	x22, x21, [sp, #0x50]
00000000000a2c48	ldp	x24, x23, [sp, #0x40]
00000000000a2c4c	add	sp, sp, #0x80
00000000000a2c50	ret
00000000000a2c54	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000000a2c58	mov	x21, x0
00000000000a2c5c	add	x0, sp, #0x8
00000000000a2c60	bl	0x5737f0 ; symbol stub for: __ZN12SubscriptionD1Ev
00000000000a2c64	b	0xa2c6c
00000000000a2c68	mov	x21, x0
00000000000a2c6c	ldr	x0, [sp, #0x30]
00000000000a2c70	add	x8, sp, #0x18
00000000000a2c74	cmp	x0, x8
00000000000a2c78	b.eq	0xa2ca4
00000000000a2c7c	cbz	x0, 0xa2cb8
00000000000a2c80	mov	w8, #0x5
00000000000a2c84	b	0xa2cac
00000000000a2c88	b	0xa2c94
00000000000a2c8c	b	0xa2c94
00000000000a2c90	b	0xa2c94
00000000000a2c94	mov	x21, x0
00000000000a2c98	ldr	x0, [sp, #0x30]
00000000000a2c9c	cmp	x0, x22
00000000000a2ca0	b.ne	0xa2c7c
00000000000a2ca4	mov	w8, #0x4
00000000000a2ca8	add	x0, sp, #0x18
00000000000a2cac	ldr	x9, [x0]
00000000000a2cb0	ldr	x8, [x9, x8, lsl #3]
00000000000a2cb4	blr	x8
00000000000a2cb8	add	x22, x19, #0x230
00000000000a2cbc	add	x23, x19, #0x328
00000000000a2cc0	add	x24, x19, #0x420
00000000000a2cc4	add	x0, x19, #0x480
00000000000a2cc8	bl	__ZN9LazyValueIdED1Ev
00000000000a2ccc	mov	x0, x24
00000000000a2cd0	bl	__ZN9LazyValueI19SequenceBondsRouterED1Ev
00000000000a2cd4	mov	x0, x23
00000000000a2cd8	bl	__ZN9LazyValueI10RingFinderED2Ev
00000000000a2cdc	mov	x0, x22
00000000000a2ce0	bl	__ZN9LazyValueI10RingFinderED2Ev
00000000000a2ce4	mov	x0, x20
00000000000a2ce8	bl	0x5737f0 ; symbol stub for: __ZN12SubscriptionD1Ev
00000000000a2cec	add	x8, x19, #0x200
00000000000a2cf0	str	x8, [sp, #0x18]
00000000000a2cf4	add	x0, sp, #0x18
00000000000a2cf8	bl	__ZNSt3__16vectorI20ClosedMolecularShapeNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000a2cfc	ldrsb	w8, [x19, #0x1ff]
00000000000a2d00	tbz	w8, #0x1f, 0xa2d0c
00000000000a2d04	ldr	x0, [x19, #0x1e8]
00000000000a2d08	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a2d0c	mov	x0, x19
00000000000a2d10	bl	__ZN16CDGroupLikeThingD2Ev
00000000000a2d14	mov	x0, x21
00000000000a2d18	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
00000000000a2d1c	mov	x21, x0
00000000000a2d20	b	0xa2cec
```

### `CDFragment::UpdateStrandTypeTag()`

- **符号原名**：`__ZN10CDFragment19UpdateStrandTypeTagEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：125 行

```asm
00000000000a5740	sub	sp, sp, #0x110
00000000000a5744	stp	x28, x27, [sp, #0xb0]
00000000000a5748	stp	x26, x25, [sp, #0xc0]
00000000000a574c	stp	x24, x23, [sp, #0xd0]
00000000000a5750	stp	x22, x21, [sp, #0xe0]
00000000000a5754	stp	x20, x19, [sp, #0xf0]
00000000000a5758	stp	x29, x30, [sp, #0x100]
00000000000a575c	add	x29, sp, #0x100
00000000000a5760	mov	x19, x0
00000000000a5764	adrp	x1, 1392 ; 0x615000
00000000000a5768	add	x1, x1, #0xc3b ; literal pool for: "strandtype"
00000000000a576c	add	x0, sp, #0x8
00000000000a5770	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000a5774	add	x1, sp, #0x8
00000000000a5778	mov	x0, x19
00000000000a577c	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000a5780	mov	x20, x0
00000000000a5784	ldrsb	w8, [sp, #0x1f]
00000000000a5788	tbnz	w8, #0x1f, 0xa5794
00000000000a578c	cbnz	x20, 0xa57a0
00000000000a5790	b	0xa58c0
00000000000a5794	ldr	x0, [sp, #0x8]
00000000000a5798	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a579c	cbz	x20, 0xa58c0
00000000000a57a0	add	x1, x19, #0xf0
00000000000a57a4	add	x0, sp, #0x8
00000000000a57a8	bl	__ZN13SequenceGraphC1ERK11CDObjectSetI8CDObjectE
00000000000a57ac	add	x0, sp, #0x8
00000000000a57b0	bl	__ZNK13SequenceGraph8GetNodesEv
00000000000a57b4	stp	xzr, xzr, [x29, #-0x68]
00000000000a57b8	stur	xzr, [x29, #-0x70]
00000000000a57bc	ldp	x1, x2, [x0]
00000000000a57c0	sub	x8, x2, x1
00000000000a57c4	asr	x3, x8, #4
00000000000a57c8	sub	x0, x29, #0x70
00000000000a57cc	bl	__ZNSt3__16vectorINS_10shared_ptrIKN13SequenceGraph4NodeEEENS_9allocatorIS5_EEE16__init_with_sizeB8ue170006IPS5_SA_EEvT_T0_m
00000000000a57d0	add	x21, sp, #0x8
00000000000a57d4	add	x0, x21, #0x60
00000000000a57d8	bl	__ZNSt3__112__hash_tableINS_17__hash_value_typeIPKN13SequenceGraph4NodeENS_3setIS5_NS_4lessIS5_EENS_9allocatorIS5_EEEEEENS_22__unordered_map_hasherIS5_SC_NS_4hashIS5_EENS_8equal_toIS5_EELb1EEENS_21__unordered_map_equalIS5_SC_SH_SF_Lb1EEENS9_ISC_EEED2Ev
00000000000a57dc	add	x8, x21, #0x48
00000000000a57e0	stur	x8, [x29, #-0x58]
00000000000a57e4	sub	x0, x29, #0x58
00000000000a57e8	bl	__ZNSt3__16vectorINS0_IPKN13SequenceGraph4NodeENS_9allocatorIS4_EEEENS5_IS7_EEE16__destroy_vectorclB8ue170006Ev
00000000000a57ec	add	x8, x21, #0x30
00000000000a57f0	stur	x8, [x29, #-0x58]
00000000000a57f4	sub	x0, x29, #0x58
00000000000a57f8	bl	__ZNSt3__16vectorINS0_IPKN13SequenceGraph4NodeENS_9allocatorIS4_EEEENS5_IS7_EEE16__destroy_vectorclB8ue170006Ev
00000000000a57fc	add	x8, x21, #0x18
00000000000a5800	stur	x8, [x29, #-0x58]
00000000000a5804	sub	x0, x29, #0x58
00000000000a5808	bl	__ZNSt3__16vectorINS_10shared_ptrIKN13SequenceGraph4EdgeEEENS_9allocatorIS5_EEE16__destroy_vectorclB8ue170006Ev
00000000000a580c	stur	x21, [x29, #-0x58]
00000000000a5810	sub	x0, x29, #0x58
00000000000a5814	bl	__ZNSt3__16vectorINS_10shared_ptrIKN13SequenceGraph4NodeEEENS_9allocatorIS5_EEE16__destroy_vectorclB8ue170006Ev
00000000000a5818	ldp	x23, x24, [x29, #-0x70]
00000000000a581c	cmp	x23, x24
00000000000a5820	b.eq	0xa589c
00000000000a5824	mov	x25, #-0x1
00000000000a5828	mov	w26, #0x1
00000000000a582c	ldr	x0, [x23]
00000000000a5830	str	x0, [sp, #0x8]
00000000000a5834	ldr	x8, [x23, #0x8]
00000000000a5838	str	x8, [sp, #0x10]
00000000000a583c	cbz	x8, 0xa5848
00000000000a5840	add	x8, x8, #0x8
00000000000a5844	ldadd	x26, x8, [x8]
00000000000a5848	bl	__ZN13SequenceGraph17IsRNABackboneNodeERKNS_4NodeE
00000000000a584c	mov	x21, x0
00000000000a5850	ldr	x22, [sp, #0x10]
00000000000a5854	cbz	x22, 0xa587c
00000000000a5858	add	x8, x22, #0x8
00000000000a585c	ldaddal	x25, x8, [x8]
00000000000a5860	cbnz	x8, 0xa587c
00000000000a5864	ldr	x8, [x22]
00000000000a5868	ldr	x8, [x8, #0x10]
00000000000a586c	mov	x0, x22
00000000000a5870	blr	x8
00000000000a5874	mov	x0, x22
00000000000a5878	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
00000000000a587c	tbnz	w21, #0x0, 0xa5890
00000000000a5880	add	x23, x23, #0x10
00000000000a5884	cmp	x23, x24
00000000000a5888	b.ne	0xa582c
00000000000a588c	mov	x23, x24
00000000000a5890	ldur	x8, [x29, #-0x68]
00000000000a5894	cmp	x23, x8
00000000000a5898	b.ne	0xa58b0
00000000000a589c	ldr	x8, [x19]
00000000000a58a0	ldr	x8, [x8, #0x160]
00000000000a58a4	mov	x0, x19
00000000000a58a8	mov	x1, x20
00000000000a58ac	blr	x8
00000000000a58b0	sub	x8, x29, #0x70
00000000000a58b4	str	x8, [sp, #0x8]
00000000000a58b8	add	x0, sp, #0x8
00000000000a58bc	bl	__ZNSt3__16vectorINS_10shared_ptrIKN13SequenceGraph4NodeEEENS_9allocatorIS5_EEE16__destroy_vectorclB8ue170006Ev
00000000000a58c0	ldp	x29, x30, [sp, #0x100]
00000000000a58c4	ldp	x20, x19, [sp, #0xf0]
00000000000a58c8	ldp	x22, x21, [sp, #0xe0]
00000000000a58cc	ldp	x24, x23, [sp, #0xd0]
00000000000a58d0	ldp	x26, x25, [sp, #0xc0]
00000000000a58d4	ldp	x28, x27, [sp, #0xb0]
00000000000a58d8	add	sp, sp, #0x110
00000000000a58dc	ret
00000000000a58e0	mov	x19, x0
00000000000a58e4	b	0xa591c
00000000000a58e8	mov	x19, x0
00000000000a58ec	ldrsb	w8, [sp, #0x1f]
00000000000a58f0	tbz	w8, #0x1f, 0xa592c
00000000000a58f4	ldr	x0, [sp, #0x8]
00000000000a58f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a58fc	b	0xa592c
00000000000a5900	mov	x19, x0
00000000000a5904	add	x0, sp, #0x8
00000000000a5908	bl	__ZN13SequenceGraphD1Ev
00000000000a590c	b	0xa592c
00000000000a5910	mov	x19, x0
00000000000a5914	add	x0, sp, #0x8
00000000000a5918	bl	__ZNSt3__110shared_ptrIKN13SequenceGraph4NodeEED2B8ue170006Ev
00000000000a591c	sub	x8, x29, #0x70
00000000000a5920	stur	x8, [x29, #-0x58]
00000000000a5924	sub	x0, x29, #0x58
00000000000a5928	bl	__ZNSt3__16vectorINS_10shared_ptrIKN13SequenceGraph4NodeEEENS_9allocatorIS5_EEE16__destroy_vectorclB8ue170006Ev
00000000000a592c	mov	x0, x19
00000000000a5930	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDFragment::CollectExistingGroupsAndAtoms(CDXEnhancedStereoType) const`

- **符号原名**：`__ZNK10CDFragment29CollectExistingGroupsAndAtomsE21CDXEnhancedStereoType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：121 行

```asm
00000000000a5e24	sub	sp, sp, #0x90
00000000000a5e28	stp	x28, x27, [sp, #0x30]
00000000000a5e2c	stp	x26, x25, [sp, #0x40]
00000000000a5e30	stp	x24, x23, [sp, #0x50]
00000000000a5e34	stp	x22, x21, [sp, #0x60]
00000000000a5e38	stp	x20, x19, [sp, #0x70]
00000000000a5e3c	stp	x29, x30, [sp, #0x80]
00000000000a5e40	add	x29, sp, #0x80
00000000000a5e44	mov	x20, x1
00000000000a5e48	mov	x19, x8
00000000000a5e4c	str	xzr, [x8, #0x10]
00000000000a5e50	str	xzr, [x8, #0x8]!
00000000000a5e54	str	x8, [x19]
00000000000a5e58	add	x21, sp, #0x8
00000000000a5e5c	add	x8, sp, #0x8
00000000000a5e60	bl	__ZNK16CDGroupLikeThing8GetAtomsEv
00000000000a5e64	ldr	x28, [sp, #0x8]
00000000000a5e68	add	x24, x21, #0x8
00000000000a5e6c	cmp	x28, x24
00000000000a5e70	b.eq	0xa5fa0
00000000000a5e74	add	x25, sp, #0x4
00000000000a5e78	adrp	x21, 1493 ; 0x67a000
00000000000a5e7c	ldr	x21, [x21, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000000a5e80	mov	x27, #0x1fffffffffffffff
00000000000a5e84	ldr	x8, [x28, #0x20]
00000000000a5e88	ldr	w9, [x8, #0x140]
00000000000a5e8c	cmp	w9, w20
00000000000a5e90	b.ne	0xa5f68
00000000000a5e94	ldrsh	w8, [x8, #0x144]
00000000000a5e98	str	w8, [sp, #0x4]
00000000000a5e9c	str	x25, [sp, #0x28]
00000000000a5ea0	add	x1, sp, #0x4
00000000000a5ea4	add	x3, sp, #0x28
00000000000a5ea8	add	x4, sp, #0x20
00000000000a5eac	mov	x0, x19
00000000000a5eb0	mov	x2, x21
00000000000a5eb4	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIP6CDAtomNS_9allocatorIS4_EEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000000a5eb8	mov	x22, x0
00000000000a5ebc	ldr	x8, [x0, #0x30]
00000000000a5ec0	ldr	x9, [x0, #0x38]!
00000000000a5ec4	cmp	x8, x9
00000000000a5ec8	b.eq	0xa5edc
00000000000a5ecc	ldr	x9, [x28, #0x20]
00000000000a5ed0	str	x9, [x8], #0x8
00000000000a5ed4	str	x8, [x22, #0x30]
00000000000a5ed8	b	0xa5f68
00000000000a5edc	add	x23, x22, #0x28
00000000000a5ee0	ldr	x9, [x23]
00000000000a5ee4	sub	x8, x8, x9
00000000000a5ee8	asr	x26, x8, #3
00000000000a5eec	add	x9, x26, #0x1
00000000000a5ef0	lsr	x10, x9, #61
00000000000a5ef4	cbnz	x10, 0xa5fcc
00000000000a5ef8	asr	x10, x8, #2
00000000000a5efc	cmp	x10, x9
00000000000a5f00	csel	x9, x10, x9, hi
00000000000a5f04	mov	x10, #0x7ffffffffffffff8
00000000000a5f08	cmp	x8, x10
00000000000a5f0c	csel	x1, x9, x27, lo
00000000000a5f10	cbz	x1, 0xa5f1c
00000000000a5f14	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP6CDAtomEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000000a5f18	b	0xa5f20
00000000000a5f1c	mov	x0, #0x0
00000000000a5f20	add	x9, x0, x26, lsl #3
00000000000a5f24	ldr	x8, [x28, #0x20]
00000000000a5f28	mov	x10, x9
00000000000a5f2c	str	x8, [x10], #0x8
00000000000a5f30	ldp	x11, x8, [x22, #0x28]
00000000000a5f34	cmp	x8, x11
00000000000a5f38	b.eq	0xa5f50
00000000000a5f3c	ldr	x12, [x8, #-0x8]!
00000000000a5f40	str	x12, [x9, #-0x8]!
00000000000a5f44	cmp	x8, x11
00000000000a5f48	b.ne	0xa5f3c
00000000000a5f4c	ldr	x8, [x23]
00000000000a5f50	add	x11, x0, x1, lsl #3
00000000000a5f54	stp	x9, x10, [x22, #0x28]
00000000000a5f58	str	x11, [x22, #0x38]
00000000000a5f5c	cbz	x8, 0xa5f68
00000000000a5f60	mov	x0, x8
00000000000a5f64	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a5f68	ldr	x9, [x28, #0x8]
00000000000a5f6c	cbz	x9, 0xa5f80
00000000000a5f70	mov	x8, x9
00000000000a5f74	ldr	x9, [x9]
00000000000a5f78	cbnz	x9, 0xa5f70
00000000000a5f7c	b	0xa5f94
00000000000a5f80	ldr	x8, [x28, #0x10]
00000000000a5f84	ldr	x9, [x8]
00000000000a5f88	cmp	x9, x28
00000000000a5f8c	mov	x28, x8
00000000000a5f90	b.ne	0xa5f80
00000000000a5f94	mov	x28, x8
00000000000a5f98	cmp	x8, x24
00000000000a5f9c	b.ne	0xa5e84
00000000000a5fa0	ldr	x1, [sp, #0x10]
00000000000a5fa4	add	x0, sp, #0x8
00000000000a5fa8	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000a5fac	ldp	x29, x30, [sp, #0x80]
00000000000a5fb0	ldp	x20, x19, [sp, #0x70]
00000000000a5fb4	ldp	x22, x21, [sp, #0x60]
00000000000a5fb8	ldp	x24, x23, [sp, #0x50]
00000000000a5fbc	ldp	x26, x25, [sp, #0x40]
00000000000a5fc0	ldp	x28, x27, [sp, #0x30]
00000000000a5fc4	add	sp, sp, #0x90
00000000000a5fc8	ret
00000000000a5fcc	mov	x0, x23
00000000000a5fd0	bl	__ZNKSt3__16vectorIP6CDAtomNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
00000000000a5fd4	brk	#0x1
00000000000a5fd8	mov	x20, x0
00000000000a5fdc	b	0xa5ff4
00000000000a5fe0	b	0xa5fe4
00000000000a5fe4	mov	x20, x0
00000000000a5fe8	ldr	x1, [sp, #0x10]
00000000000a5fec	add	x0, sp, #0x8
00000000000a5ff0	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000a5ff4	ldr	x1, [x19, #0x8]
00000000000a5ff8	mov	x0, x19
00000000000a5ffc	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIP6CDAtomNS_9allocatorIS4_EEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000000a6000	mov	x0, x20
00000000000a6004	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDFragment::GetMonomers() const`

- **符号原名**：`__ZNK10CDFragment11GetMonomersEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：119 行

```asm
00000000000a47b8	sub	sp, sp, #0xb0
00000000000a47bc	stp	x24, x23, [sp, #0x70]
00000000000a47c0	stp	x22, x21, [sp, #0x80]
00000000000a47c4	stp	x20, x19, [sp, #0x90]
00000000000a47c8	stp	x29, x30, [sp, #0xa0]
00000000000a47cc	add	x29, sp, #0xa0
00000000000a47d0	mov	x19, x8
00000000000a47d4	str	xzr, [x8, #0x10]
00000000000a47d8	str	xzr, [x8, #0x8]!
00000000000a47dc	str	x8, [x19]
00000000000a47e0	sub	x8, x29, #0x48
00000000000a47e4	add	x22, x8, #0x8
00000000000a47e8	stp	xzr, xzr, [x29, #-0x40]
00000000000a47ec	stur	x22, [x29, #-0x48]
00000000000a47f0	add	x1, x0, #0xf0
00000000000a47f4	sub	x0, x29, #0x48
00000000000a47f8	bl	__ZN11CDObjectSetI6CDAtomE5UnionERKS_I8CDObjectE
00000000000a47fc	add	x8, sp, #0x40
00000000000a4800	add	x23, x8, #0x8
00000000000a4804	stp	xzr, xzr, [sp, #0x48]
00000000000a4808	str	x23, [sp, #0x40]
00000000000a480c	ldur	x24, [x29, #-0x48]
00000000000a4810	cmp	x24, x22
00000000000a4814	b.eq	0xa48fc
00000000000a4818	add	x8, sp, #0x8
00000000000a481c	add	x20, x8, #0x8
00000000000a4820	ldr	x21, [x24, #0x20]
00000000000a4824	str	x21, [sp, #0x8]
00000000000a4828	cbz	x21, 0xa4840
00000000000a482c	add	x0, sp, #0x40
00000000000a4830	add	x1, sp, #0x8
00000000000a4834	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000000a4838	cmp	x23, x0
00000000000a483c	b.ne	0xa48bc
00000000000a4840	mov	x0, x21
00000000000a4844	bl	__ZNK6CDAtom13IsHELMMonomerEv
00000000000a4848	tbnz	w0, #0x0, 0xa4858
00000000000a484c	mov	x0, x21
00000000000a4850	bl	__ZNK6CDAtom23IsInExpandedHELMMonomerEv
00000000000a4854	tbz	w0, #0x0, 0xa48bc
00000000000a4858	add	x8, sp, #0x28
00000000000a485c	mov	x0, x21
00000000000a4860	bl	__ZNK6CDAtom17GetResidueObjectsEv
00000000000a4864	str	x21, [sp, #0x8]
00000000000a4868	add	x1, sp, #0x28
00000000000a486c	mov	x0, x20
00000000000a4870	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000000a4874	add	x1, sp, #0x8
00000000000a4878	add	x2, sp, #0x8
00000000000a487c	mov	x0, x19
00000000000a4880	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtom11CDObjectSetI8CDObjectEEENS_19__map_value_compareIS3_S7_NS_4lessIS3_EELb1EEENS_9allocatorIS7_EEE25__emplace_unique_key_argsIS3_JNS_4pairIS3_S6_EEEEENSG_INS_15__tree_iteratorIS7_PNS_11__tree_nodeIS7_PvEElEEbEERKT_DpOT0_
00000000000a4884	ldr	x1, [sp, #0x18]
00000000000a4888	mov	x0, x20
00000000000a488c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000a4890	mov	x0, x21
00000000000a4894	bl	__ZNK6CDAtom23IsInExpandedHELMMonomerEv
00000000000a4898	cbz	w0, 0xa48b0
00000000000a489c	mov	x0, x21
00000000000a48a0	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000000a48a4	add	x1, x0, #0x10
00000000000a48a8	add	x0, sp, #0x40
00000000000a48ac	bl	0x57367c ; symbol stub for: __ZN11CDObjectSetI8CDObjectE5UnionERKS1_
00000000000a48b0	ldr	x1, [sp, #0x30]
00000000000a48b4	add	x0, sp, #0x28
00000000000a48b8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000a48bc	ldr	x9, [x24, #0x8]
00000000000a48c0	cbz	x9, 0xa48d4
00000000000a48c4	mov	x8, x9
00000000000a48c8	ldr	x9, [x9]
00000000000a48cc	cbnz	x9, 0xa48c4
00000000000a48d0	b	0xa48e8
00000000000a48d4	ldr	x8, [x24, #0x10]
00000000000a48d8	ldr	x9, [x8]
00000000000a48dc	cmp	x9, x24
00000000000a48e0	mov	x24, x8
00000000000a48e4	b.ne	0xa48d4
00000000000a48e8	mov	x24, x8
00000000000a48ec	cmp	x8, x22
00000000000a48f0	b.ne	0xa4820
00000000000a48f4	ldr	x1, [sp, #0x48]
00000000000a48f8	b	0xa4900
00000000000a48fc	mov	x1, #0x0
00000000000a4900	add	x0, sp, #0x40
00000000000a4904	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000a4908	ldur	x1, [x29, #-0x40]
00000000000a490c	sub	x0, x29, #0x48
00000000000a4910	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000a4914	ldp	x29, x30, [sp, #0xa0]
00000000000a4918	ldp	x20, x19, [sp, #0x90]
00000000000a491c	ldp	x22, x21, [sp, #0x80]
00000000000a4920	ldp	x24, x23, [sp, #0x70]
00000000000a4924	add	sp, sp, #0xb0
00000000000a4928	ret
00000000000a492c	mov	x21, x0
00000000000a4930	b	0xa4974
00000000000a4934	mov	x21, x0
00000000000a4938	ldr	x1, [sp, #0x18]
00000000000a493c	mov	x0, x20
00000000000a4940	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000a4944	b	0xa4954
00000000000a4948	b	0xa4950
00000000000a494c	b	0xa4964
00000000000a4950	mov	x21, x0
00000000000a4954	ldr	x1, [sp, #0x30]
00000000000a4958	add	x0, sp, #0x28
00000000000a495c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000a4960	b	0xa4968
00000000000a4964	mov	x21, x0
00000000000a4968	ldr	x1, [sp, #0x48]
00000000000a496c	add	x0, sp, #0x40
00000000000a4970	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000a4974	ldur	x1, [x29, #-0x40]
00000000000a4978	sub	x0, x29, #0x48
00000000000a497c	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000a4980	ldr	x1, [x19, #0x8]
00000000000a4984	mov	x0, x19
00000000000a4988	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtom11CDObjectSetI8CDObjectEEENS_19__map_value_compareIS3_S7_NS_4lessIS3_EELb1EEENS_9allocatorIS7_EEE7destroyEPNS_11__tree_nodeIS7_PvEE
00000000000a498c	mov	x0, x21
00000000000a4990	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDFragment::GetFragmentationAnalyzer(bool)`

- **符号原名**：`__ZN10CDFragment24GetFragmentationAnalyzerEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：102 行

```asm
00000000000a3e64	sub	sp, sp, #0x60
00000000000a3e68	stp	x26, x25, [sp, #0x10]
00000000000a3e6c	stp	x24, x23, [sp, #0x20]
00000000000a3e70	stp	x22, x21, [sp, #0x30]
00000000000a3e74	stp	x20, x19, [sp, #0x40]
00000000000a3e78	stp	x29, x30, [sp, #0x50]
00000000000a3e7c	add	x29, sp, #0x50
00000000000a3e80	mov	x19, x0
00000000000a3e84	tbz	w1, #0x0, 0xa3f28
00000000000a3e88	ldr	x20, [x19, #0x70]
00000000000a3e8c	add	x0, x20, #0x518
00000000000a3e90	bl	__ZNK11CdSelection20RefreshCachedSplinesEv
00000000000a3e94	ldr	x21, [x20, #0x568]
00000000000a3e98	ldr	x24, [x21], #0x8
00000000000a3e9c	cmp	x24, x21
00000000000a3ea0	b.eq	0xa3f30
00000000000a3ea4	add	x20, x19, #0xf0
00000000000a3ea8	add	x22, x19, #0xf8
00000000000a3eac	ldr	x8, [x24, #0x20]
00000000000a3eb0	str	x8, [sp, #0x8]
00000000000a3eb4	cbz	x8, 0xa3ee0
00000000000a3eb8	add	x1, sp, #0x8
00000000000a3ebc	mov	x0, x20
00000000000a3ec0	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000000a3ec4	cmp	x22, x0
00000000000a3ec8	b.eq	0xa3ee0
00000000000a3ecc	ldr	x8, [x24, #0x20]
00000000000a3ed0	ldrb	w8, [x8, #0x12e]
00000000000a3ed4	cmp	w8, #0x0
00000000000a3ed8	cset	w23, ne
00000000000a3edc	b	0xa3ee4
00000000000a3ee0	mov	w23, #0x0
00000000000a3ee4	ldr	x9, [x24, #0x8]
00000000000a3ee8	cbz	x9, 0xa3efc
00000000000a3eec	mov	x8, x9
00000000000a3ef0	ldr	x9, [x9]
00000000000a3ef4	cbnz	x9, 0xa3eec
00000000000a3ef8	b	0xa3f10
00000000000a3efc	ldr	x8, [x24, #0x10]
00000000000a3f00	ldr	x9, [x8]
00000000000a3f04	cmp	x9, x24
00000000000a3f08	mov	x24, x8
00000000000a3f0c	b.ne	0xa3efc
00000000000a3f10	eor	w25, w23, #0x1
00000000000a3f14	cmp	x8, x21
00000000000a3f18	b.eq	0xa3f38
00000000000a3f1c	mov	x24, x8
00000000000a3f20	tbnz	w25, #0x0, 0xa3eac
00000000000a3f24	b	0xa3f38
00000000000a3f28	add	x21, x19, #0x1e0
00000000000a3f2c	b	0xa3fc8
00000000000a3f30	mov	w23, #0x0
00000000000a3f34	mov	w25, #0x1
00000000000a3f38	add	x21, x19, #0x1e0
00000000000a3f3c	ldr	x0, [x19, #0x1e0]
00000000000a3f40	cbz	x0, 0xa3f74
00000000000a3f44	bl	__ZNK21FragmentationAnalyzer10AutoUpdateEv
00000000000a3f48	cbz	w0, 0xa3f74
00000000000a3f4c	tbz	w23, #0x0, 0xa3fc0
00000000000a3f50	ldr	x8, [x21]
00000000000a3f54	ldr	w20, [x8, #0x80]
00000000000a3f58	adrp	x0, 1396 ; 0x617000
00000000000a3f5c	add	x0, x0, #0x1d1 ; literal pool for: "fragmentationMode"
00000000000a3f60	bl	__Z14GetPrefIntegerPKc
00000000000a3f64	cmp	w20, w0
00000000000a3f68	b.eq	0xa3f74
00000000000a3f6c	mov	x0, x19
00000000000a3f70	bl	__ZN10CDFragment31InvalidateFragmentationAnalyzerEv
00000000000a3f74	ldr	x8, [x21]
00000000000a3f78	cmp	x8, #0x0
00000000000a3f7c	cset	w8, ne
00000000000a3f80	orr	w8, w8, w25
00000000000a3f84	tbnz	w8, #0x0, 0xa3fc8
00000000000a3f88	mov	w0, #0x98
00000000000a3f8c	bl	0x5759bc ; symbol stub for: __Znwm
00000000000a3f90	mov	x20, x0
00000000000a3f94	adrp	x0, 1396 ; 0x617000
00000000000a3f98	add	x0, x0, #0x1d1 ; literal pool for: "fragmentationMode"
00000000000a3f9c	bl	__Z14GetPrefIntegerPKc
00000000000a3fa0	mov	x2, x0
00000000000a3fa4	mov	x0, x20
00000000000a3fa8	mov	x1, x19
00000000000a3fac	bl	__ZN21FragmentationAnalyzerC1EP10CDFragment25FragmentationAnalyzerType
00000000000a3fb0	str	x20, [x19, #0x1e0]
00000000000a3fb4	ldr	x0, [x19, #0x70]
00000000000a3fb8	bl	__ZN4Page18UpdateMassSpectrumEv
00000000000a3fbc	b	0xa3fc8
00000000000a3fc0	mov	x0, x19
00000000000a3fc4	bl	__ZN10CDFragment31InvalidateFragmentationAnalyzerEv
00000000000a3fc8	ldr	x0, [x21]
00000000000a3fcc	ldp	x29, x30, [sp, #0x50]
00000000000a3fd0	ldp	x20, x19, [sp, #0x40]
00000000000a3fd4	ldp	x22, x21, [sp, #0x30]
00000000000a3fd8	ldp	x24, x23, [sp, #0x20]
00000000000a3fdc	ldp	x26, x25, [sp, #0x10]
00000000000a3fe0	add	sp, sp, #0x60
00000000000a3fe4	ret
00000000000a3fe8	mov	x19, x0
00000000000a3fec	mov	x0, x20
00000000000a3ff0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a3ff4	mov	x0, x19
00000000000a3ff8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDFragment::RemoveColoredShapes(std::__1::vector<ClosedMolecularShape, std::__1::allocator<ClosedMolecularShape>> const&)`

- **符号原名**：`__ZN10CDFragment19RemoveColoredShapesERKNSt3__16vectorI20ClosedMolecularShapeNS0_9allocatorIS2_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：94 行

```asm
00000000000a4cb8	sub	sp, sp, #0xa0
00000000000a4cbc	stp	x22, x21, [sp, #0x70]
00000000000a4cc0	stp	x20, x19, [sp, #0x80]
00000000000a4cc4	stp	x29, x30, [sp, #0x90]
00000000000a4cc8	add	x29, sp, #0x90
00000000000a4ccc	mov	x21, x1
00000000000a4cd0	ldr	x1, [x0, #0x200]
00000000000a4cd4	ldr	x2, [x0, #0x208]
00000000000a4cd8	cmp	x1, x2
00000000000a4cdc	b.eq	0xa4de8
00000000000a4ce0	ldp	x8, x9, [x21]
00000000000a4ce4	cmp	x8, x9
00000000000a4ce8	b.eq	0xa4de8
00000000000a4cec	mov	x19, x0
00000000000a4cf0	add	x20, x0, #0x200
00000000000a4cf4	stp	xzr, xzr, [sp, #0x20]
00000000000a4cf8	str	xzr, [sp, #0x30]
00000000000a4cfc	sub	x8, x2, x1
00000000000a4d00	asr	x8, x8, #3
00000000000a4d04	mov	x22, #-0x3333333333333334
00000000000a4d08	movk	x22, #0xcccd
00000000000a4d0c	mul	x3, x8, x22
00000000000a4d10	add	x0, sp, #0x20
00000000000a4d14	bl	__ZNSt3__16vectorI20ClosedMolecularShapeNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
00000000000a4d18	mov	x0, x20
00000000000a4d1c	bl	__ZNSt3__16vectorI20ClosedMolecularShapeNS_9allocatorIS1_EEE7__clearB8ue170006Ev
00000000000a4d20	stp	xzr, xzr, [sp, #0x8]
00000000000a4d24	str	xzr, [sp, #0x18]
00000000000a4d28	ldp	x1, x2, [x21]
00000000000a4d2c	sub	x8, x2, x1
00000000000a4d30	asr	x8, x8, #3
00000000000a4d34	mul	x3, x8, x22
00000000000a4d38	add	x0, sp, #0x8
00000000000a4d3c	bl	__ZNSt3__16vectorI20ClosedMolecularShapeNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
00000000000a4d40	ldp	x0, x1, [sp, #0x8]
00000000000a4d44	subs	x8, x1, x0
00000000000a4d48	asr	x8, x8, #3
00000000000a4d4c	mul	x8, x8, x22
00000000000a4d50	clz	x8, x8
00000000000a4d54	mov	w9, #0x7e
00000000000a4d58	sub	x8, x9, x8, lsl #1
00000000000a4d5c	cmp	x1, x0
00000000000a4d60	csel	x3, xzr, x8, eq
00000000000a4d64	sub	x2, x29, #0x30
00000000000a4d68	mov	w4, #0x1
00000000000a4d6c	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERNS_6__lessIvvEEP20ClosedMolecularShapeLb0EEEvT1_S7_T0_NS_15iterator_traitsIS7_E15difference_typeEb
00000000000a4d70	ldp	x8, x9, [sp, #0x20]
00000000000a4d74	ldp	x10, x11, [sp, #0x8]
00000000000a4d78	stp	x9, x8, [x29, #-0x38]
00000000000a4d7c	stur	x10, [x29, #-0x40]
00000000000a4d80	stp	x20, x11, [sp, #0x40]
00000000000a4d84	sub	x0, x29, #0x30
00000000000a4d88	sub	x1, x29, #0x38
00000000000a4d8c	sub	x2, x29, #0x40
00000000000a4d90	add	x3, sp, #0x48
00000000000a4d94	add	x4, sp, #0x40
00000000000a4d98	add	x5, sp, #0x38
00000000000a4d9c	bl	__ZNSt3__116__set_differenceB8ue170006INS_17_ClassicAlgPolicyENS_6__lessIvvEERNS_11__wrap_iterIP20ClosedMolecularShapeEES8_S8_S8_RNS_20back_insert_iteratorINS_6vectorIS5_NS_9allocatorIS5_EEEEEEEENS_4pairIu14__remove_cvrefIT1_Eu14__remove_cvrefIT5_EEEOSH_OT2_OT3_OT4_OSJ_OT0_
00000000000a4da0	ldr	x8, [x19, #0x208]
00000000000a4da4	ldr	x9, [x19, #0x200]
00000000000a4da8	sub	x8, x8, x9
00000000000a4dac	ldp	x10, x9, [sp, #0x20]
00000000000a4db0	sub	x9, x9, x10
00000000000a4db4	cmp	x8, x9
00000000000a4db8	cset	w1, ne
00000000000a4dbc	add	x20, sp, #0x20
00000000000a4dc0	add	x2, sp, #0x20
00000000000a4dc4	mov	x0, x19
00000000000a4dc8	bl	__ZN10CDFragment27GenerateUndoIfShapesUpdatedEbRKNSt3__16vectorI20ClosedMolecularShapeNS0_9allocatorIS2_EEEE
00000000000a4dcc	add	x8, sp, #0x8
00000000000a4dd0	stur	x8, [x29, #-0x28]
00000000000a4dd4	sub	x0, x29, #0x28
00000000000a4dd8	bl	__ZNSt3__16vectorI20ClosedMolecularShapeNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000a4ddc	str	x20, [sp, #0x8]
00000000000a4de0	add	x0, sp, #0x8
00000000000a4de4	bl	__ZNSt3__16vectorI20ClosedMolecularShapeNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000a4de8	ldp	x29, x30, [sp, #0x90]
00000000000a4dec	ldp	x20, x19, [sp, #0x80]
00000000000a4df0	ldp	x22, x21, [sp, #0x70]
00000000000a4df4	add	sp, sp, #0xa0
00000000000a4df8	ret
00000000000a4dfc	mov	x19, x0
00000000000a4e00	b	0xa4e18
00000000000a4e04	mov	x19, x0
00000000000a4e08	add	x8, sp, #0x8
00000000000a4e0c	stur	x8, [x29, #-0x28]
00000000000a4e10	sub	x0, x29, #0x28
00000000000a4e14	bl	__ZNSt3__16vectorI20ClosedMolecularShapeNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000a4e18	add	x8, sp, #0x20
00000000000a4e1c	str	x8, [sp, #0x8]
00000000000a4e20	add	x0, sp, #0x8
00000000000a4e24	bl	__ZNSt3__16vectorI20ClosedMolecularShapeNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000a4e28	mov	x0, x19
00000000000a4e2c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDFragment::GetFragmentationAnalyzer(CdSelection const&, bool)`

- **符号原名**：`__ZN10CDFragment24GetFragmentationAnalyzerERK11CdSelectionb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：93 行

```asm
00000000000a3c34	sub	sp, sp, #0x50
00000000000a3c38	stp	x22, x21, [sp, #0x20]
00000000000a3c3c	stp	x20, x19, [sp, #0x30]
00000000000a3c40	stp	x29, x30, [sp, #0x40]
00000000000a3c44	add	x29, sp, #0x40
00000000000a3c48	mov	x19, x0
00000000000a3c4c	tbz	w2, #0x0, 0xa3cdc
00000000000a3c50	mov	x20, x1
00000000000a3c54	ldr	x8, [x1]
00000000000a3c58	ldr	x8, [x8, #0x10]
00000000000a3c5c	mov	x0, x1
00000000000a3c60	blr	x8
00000000000a3c64	mov	x1, x0
00000000000a3c68	add	x8, sp, #0x8
00000000000a3c6c	stp	xzr, xzr, [sp, #0x10]
00000000000a3c70	add	x21, x8, #0x8
00000000000a3c74	str	x21, [sp, #0x8]
00000000000a3c78	add	x0, sp, #0x8
00000000000a3c7c	bl	__ZN11CDObjectSetI8CDSplineE5UnionERKS_I8CDObjectE
00000000000a3c80	ldr	x8, [sp, #0x8]
00000000000a3c84	cmp	x8, x21
00000000000a3c88	b.eq	0xa3ce4
00000000000a3c8c	ldr	x9, [x8, #0x20]
00000000000a3c90	ldrb	w9, [x9, #0x12e]
00000000000a3c94	cmp	w9, #0x0
00000000000a3c98	cset	w22, eq
00000000000a3c9c	ldr	x10, [x8, #0x8]
00000000000a3ca0	mov	x11, x8
00000000000a3ca4	cbz	x10, 0xa3cb8
00000000000a3ca8	mov	x8, x10
00000000000a3cac	ldr	x10, [x10]
00000000000a3cb0	cbnz	x10, 0xa3ca8
00000000000a3cb4	b	0xa3ccc
00000000000a3cb8	ldr	x8, [x11, #0x10]
00000000000a3cbc	ldr	x10, [x8]
00000000000a3cc0	cmp	x10, x11
00000000000a3cc4	mov	x11, x8
00000000000a3cc8	b.ne	0xa3cb8
00000000000a3ccc	cmp	x8, x21
00000000000a3cd0	b.eq	0xa3ce8
00000000000a3cd4	cbz	w9, 0xa3c8c
00000000000a3cd8	b	0xa3ce8
00000000000a3cdc	ldr	x21, [x19, #0x1e0]
00000000000a3ce0	b	0xa3d64
00000000000a3ce4	mov	w22, #0x1
00000000000a3ce8	ldr	x8, [x19, #0x1e0]
00000000000a3cec	cbz	x8, 0xa3d00
00000000000a3cf0	adrp	x0, 1396 ; 0x617000
00000000000a3cf4	add	x0, x0, #0x1b9 ; literal pool for: "fragmentationAutoUpdate"
00000000000a3cf8	bl	__Z11GetPrefBoolPKc
00000000000a3cfc	cbz	w0, 0xa3d08
00000000000a3d00	mov	x0, x19
00000000000a3d04	bl	__ZN10CDFragment31InvalidateFragmentationAnalyzerEv
00000000000a3d08	ldr	x21, [x19, #0x1e0]
00000000000a3d0c	cmp	x21, #0x0
00000000000a3d10	cset	w8, ne
00000000000a3d14	orr	w8, w8, w22
00000000000a3d18	tbnz	w8, #0x0, 0xa3d58
00000000000a3d1c	mov	w0, #0x98
00000000000a3d20	bl	0x5759bc ; symbol stub for: __Znwm
00000000000a3d24	mov	x21, x0
00000000000a3d28	adrp	x0, 1396 ; 0x617000
00000000000a3d2c	add	x0, x0, #0x1d1 ; literal pool for: "fragmentationMode"
00000000000a3d30	bl	__Z14GetPrefIntegerPKc
00000000000a3d34	mov	x3, x0
00000000000a3d38	mov	x0, x21
00000000000a3d3c	mov	x1, x19
00000000000a3d40	mov	x2, x20
00000000000a3d44	bl	__ZN21FragmentationAnalyzerC1EP10CDFragmentRK11CdSelection25FragmentationAnalyzerType
00000000000a3d48	str	x21, [x19, #0x1e0]
00000000000a3d4c	ldr	x0, [x19, #0x70]
00000000000a3d50	bl	__ZN4Page18UpdateMassSpectrumEv
00000000000a3d54	ldr	x21, [x19, #0x1e0]
00000000000a3d58	ldr	x1, [sp, #0x10]
00000000000a3d5c	add	x0, sp, #0x8
00000000000a3d60	bl	__ZNSt3__16__treeIP8CDSpline16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000a3d64	mov	x0, x21
00000000000a3d68	ldp	x29, x30, [sp, #0x40]
00000000000a3d6c	ldp	x20, x19, [sp, #0x30]
00000000000a3d70	ldp	x22, x21, [sp, #0x20]
00000000000a3d74	add	sp, sp, #0x50
00000000000a3d78	ret
00000000000a3d7c	mov	x19, x0
00000000000a3d80	mov	x0, x21
00000000000a3d84	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a3d88	b	0xa3d94
00000000000a3d8c	b	0xa3d90
00000000000a3d90	mov	x19, x0
00000000000a3d94	ldr	x1, [sp, #0x10]
00000000000a3d98	add	x0, sp, #0x8
00000000000a3d9c	bl	__ZNSt3__16__treeIP8CDSpline16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000a3da0	mov	x0, x19
00000000000a3da4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDFragment::~CDFragment()`

- **符号原名**：`__ZN10CDFragmentD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：86 行

```asm
00000000000a2e34	sub	sp, sp, #0x30
00000000000a2e38	stp	x20, x19, [sp, #0x10]
00000000000a2e3c	stp	x29, x30, [sp, #0x20]
00000000000a2e40	add	x29, sp, #0x20
00000000000a2e44	mov	x19, x0
00000000000a2e48	adrp	x8, 1502 ; 0x680000
00000000000a2e4c	add	x8, x8, #0xf68
00000000000a2e50	str	x8, [x0]
00000000000a2e54	ldr	x0, [x0, #0x1e0]
00000000000a2e58	cbz	x0, 0xa2e68
00000000000a2e5c	ldr	x8, [x0]
00000000000a2e60	ldr	x8, [x8, #0x8]
00000000000a2e64	blr	x8
00000000000a2e68	str	xzr, [x19, #0x1e0]
00000000000a2e6c	add	x9, x19, #0x4b0
00000000000a2e70	ldr	x0, [x19, #0x4c8]
00000000000a2e74	cmp	x0, x9
00000000000a2e78	b.eq	0xa2e88
00000000000a2e7c	cbz	x0, 0xa2e9c
00000000000a2e80	mov	w8, #0x5
00000000000a2e84	b	0xa2e90
00000000000a2e88	mov	w8, #0x4
00000000000a2e8c	mov	x0, x9
00000000000a2e90	ldr	x9, [x0]
00000000000a2e94	ldr	x8, [x9, x8, lsl #3]
00000000000a2e98	blr	x8
00000000000a2e9c	add	x9, x19, #0x490
00000000000a2ea0	ldr	x0, [x19, #0x4a8]
00000000000a2ea4	cmp	x0, x9
00000000000a2ea8	b.eq	0xa2eb8
00000000000a2eac	cbz	x0, 0xa2ecc
00000000000a2eb0	mov	w8, #0x5
00000000000a2eb4	b	0xa2ec0
00000000000a2eb8	mov	w8, #0x4
00000000000a2ebc	mov	x0, x9
00000000000a2ec0	ldr	x9, [x0]
00000000000a2ec4	ldr	x8, [x9, x8, lsl #3]
00000000000a2ec8	blr	x8
00000000000a2ecc	add	x20, x19, #0x420
00000000000a2ed0	add	x9, x19, #0x460
00000000000a2ed4	ldr	x0, [x19, #0x478]
00000000000a2ed8	cmp	x0, x9
00000000000a2edc	b.eq	0xa2eec
00000000000a2ee0	cbz	x0, 0xa2f00
00000000000a2ee4	mov	w8, #0x5
00000000000a2ee8	b	0xa2ef4
00000000000a2eec	mov	w8, #0x4
00000000000a2ef0	mov	x0, x9
00000000000a2ef4	ldr	x9, [x0]
00000000000a2ef8	ldr	x8, [x9, x8, lsl #3]
00000000000a2efc	blr	x8
00000000000a2f00	add	x9, x19, #0x440
00000000000a2f04	ldr	x0, [x19, #0x458]
00000000000a2f08	cmp	x0, x9
00000000000a2f0c	b.eq	0xa2f1c
00000000000a2f10	cbz	x0, 0xa2f30
00000000000a2f14	mov	w8, #0x5
00000000000a2f18	b	0xa2f24
00000000000a2f1c	mov	w8, #0x4
00000000000a2f20	mov	x0, x9
00000000000a2f24	ldr	x9, [x0]
00000000000a2f28	ldr	x8, [x9, x8, lsl #3]
00000000000a2f2c	blr	x8
00000000000a2f30	ldr	x1, [x19, #0x428]
00000000000a2f34	mov	x0, x20
00000000000a2f38	bl	__ZNSt3__16__treeINS_12__value_typeIPK6CDBondNS_6vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS8_EEEEEENS_19__map_value_compareIS4_SC_NS_4lessIS4_EELb1EEENS9_ISC_EEE7destroyEPNS_11__tree_nodeISC_PvEE
00000000000a2f3c	add	x0, x19, #0x328
00000000000a2f40	bl	__ZN9LazyValueI10RingFinderED2Ev
00000000000a2f44	add	x0, x19, #0x230
00000000000a2f48	bl	__ZN9LazyValueI10RingFinderED2Ev
00000000000a2f4c	add	x0, x19, #0x220
00000000000a2f50	bl	0x5737f0 ; symbol stub for: __ZN12SubscriptionD1Ev
00000000000a2f54	add	x8, x19, #0x200
00000000000a2f58	str	x8, [sp, #0x8]
00000000000a2f5c	add	x0, sp, #0x8
00000000000a2f60	bl	__ZNSt3__16vectorI20ClosedMolecularShapeNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000a2f64	ldrsb	w8, [x19, #0x1ff]
00000000000a2f68	tbz	w8, #0x1f, 0xa2f74
00000000000a2f6c	ldr	x0, [x19, #0x1e8]
00000000000a2f70	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a2f74	mov	x0, x19
00000000000a2f78	bl	__ZN16CDGroupLikeThingD2Ev
00000000000a2f7c	ldp	x29, x30, [sp, #0x20]
00000000000a2f80	ldp	x20, x19, [sp, #0x10]
00000000000a2f84	add	sp, sp, #0x30
00000000000a2f88	ret
```

### `CDFragment::UpdateColoredShapesByRemovingBond(CDBond const&)`

- **符号原名**：`__ZN10CDFragment33UpdateColoredShapesByRemovingBondERK6CDBond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：83 行

```asm
00000000000a3858	sub	sp, sp, #0x60
00000000000a385c	stp	x24, x23, [sp, #0x20]
00000000000a3860	stp	x22, x21, [sp, #0x30]
00000000000a3864	stp	x20, x19, [sp, #0x40]
00000000000a3868	stp	x29, x30, [sp, #0x50]
00000000000a386c	add	x29, sp, #0x50
00000000000a3870	mov	x20, x1
00000000000a3874	mov	x19, x0
00000000000a3878	bl	__ZNK8CDObject9IsUndoingEv
00000000000a387c	tbnz	w0, #0x0, 0xa3968
00000000000a3880	ldr	x1, [x19, #0x200]
00000000000a3884	ldr	x2, [x19, #0x208]
00000000000a3888	cmp	x1, x2
00000000000a388c	b.eq	0xa3968
00000000000a3890	stp	xzr, xzr, [sp]
00000000000a3894	str	xzr, [sp, #0x10]
00000000000a3898	sub	x8, x2, x1
00000000000a389c	asr	x8, x8, #3
00000000000a38a0	mov	x9, #-0x3333333333333334
00000000000a38a4	movk	x9, #0xcccd
00000000000a38a8	mul	x3, x8, x9
00000000000a38ac	mov	x0, sp
00000000000a38b0	bl	__ZNSt3__16vectorI20ClosedMolecularShapeNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
00000000000a38b4	ldr	x21, [x19, #0x200]
00000000000a38b8	ldr	x8, [x19, #0x208]
00000000000a38bc	cmp	x21, x8
00000000000a38c0	b.eq	0xa3934
00000000000a38c4	mov	x0, x21
00000000000a38c8	mov	x1, x20
00000000000a38cc	bl	__ZNK20ClosedMolecularShape7HasEdgeERK6CDBond
00000000000a38d0	cbz	w0, 0xa391c
00000000000a38d4	add	x0, x21, #0x28
00000000000a38d8	ldr	x1, [x19, #0x208]
00000000000a38dc	mov	x2, x21
00000000000a38e0	bl	__ZNSt3__121__unwrap_and_dispatchB8ue170006INS_10__overloadINS_11__move_loopINS_17_ClassicAlgPolicyEEENS_14__move_trivialEEEP20ClosedMolecularShapeS8_S8_Li0EEENS_4pairIT0_T2_EESA_T1_SB_
00000000000a38e4	mov	x22, x1
00000000000a38e8	ldr	x8, [x19, #0x208]
00000000000a38ec	cmp	x8, x1
00000000000a38f0	b.eq	0xa3914
00000000000a38f4	mov	x23, x8
00000000000a38f8	ldr	x0, [x23, #-0x28]!
00000000000a38fc	cbz	x0, 0xa3908
00000000000a3900	stur	x0, [x8, #-0x20]
00000000000a3904	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a3908	mov	x8, x23
00000000000a390c	cmp	x23, x22
00000000000a3910	b.ne	0xa38f8
00000000000a3914	str	x22, [x19, #0x208]
00000000000a3918	b	0xa3924
00000000000a391c	add	x21, x21, #0x28
00000000000a3920	ldr	x22, [x19, #0x208]
00000000000a3924	cmp	x21, x22
00000000000a3928	b.ne	0xa38c4
00000000000a392c	ldr	x21, [x19, #0x200]
00000000000a3930	b	0xa3938
00000000000a3934	mov	x22, x21
00000000000a3938	sub	x8, x22, x21
00000000000a393c	ldp	x10, x9, [sp]
00000000000a3940	sub	x9, x9, x10
00000000000a3944	cmp	x8, x9
00000000000a3948	cset	w1, ne
00000000000a394c	mov	x20, sp
00000000000a3950	mov	x2, sp
00000000000a3954	mov	x0, x19
00000000000a3958	bl	__ZN10CDFragment27GenerateUndoIfShapesUpdatedEbRKNSt3__16vectorI20ClosedMolecularShapeNS0_9allocatorIS2_EEEE
00000000000a395c	str	x20, [sp, #0x18]
00000000000a3960	add	x0, sp, #0x18
00000000000a3964	bl	__ZNSt3__16vectorI20ClosedMolecularShapeNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000a3968	ldp	x29, x30, [sp, #0x50]
00000000000a396c	ldp	x20, x19, [sp, #0x40]
00000000000a3970	ldp	x22, x21, [sp, #0x30]
00000000000a3974	ldp	x24, x23, [sp, #0x20]
00000000000a3978	add	sp, sp, #0x60
00000000000a397c	ret
00000000000a3980	b	0xa3988
00000000000a3984	b	0xa3988
00000000000a3988	mov	x19, x0
00000000000a398c	mov	x8, sp
00000000000a3990	str	x8, [sp, #0x18]
00000000000a3994	add	x0, sp, #0x18
00000000000a3998	bl	__ZNSt3__16vectorI20ClosedMolecularShapeNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000a399c	mov	x0, x19
00000000000a39a0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDFragment::AddColoredShapes(std::__1::vector<ClosedMolecularShape, std::__1::allocator<ClosedMolecularShape>> const&)`

- **符号原名**：`__ZN10CDFragment16AddColoredShapesERKNSt3__16vectorI20ClosedMolecularShapeNS0_9allocatorIS2_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：80 行

```asm
00000000000a4b78	sub	sp, sp, #0x90
00000000000a4b7c	stp	x22, x21, [sp, #0x60]
00000000000a4b80	stp	x20, x19, [sp, #0x70]
00000000000a4b84	stp	x29, x30, [sp, #0x80]
00000000000a4b88	add	x29, sp, #0x80
00000000000a4b8c	ldp	x8, x9, [x1]
00000000000a4b90	cmp	x8, x9
00000000000a4b94	b.eq	0xa4c70
00000000000a4b98	mov	x21, x1
00000000000a4b9c	mov	x19, x0
00000000000a4ba0	add	x20, x0, #0x200
00000000000a4ba4	stp	xzr, xzr, [sp, #0x20]
00000000000a4ba8	str	xzr, [sp, #0x30]
00000000000a4bac	ldr	x1, [x0, #0x200]
00000000000a4bb0	ldr	x2, [x0, #0x208]
00000000000a4bb4	sub	x8, x2, x1
00000000000a4bb8	asr	x8, x8, #3
00000000000a4bbc	mov	x22, #-0x3333333333333334
00000000000a4bc0	movk	x22, #0xcccd
00000000000a4bc4	mul	x3, x8, x22
00000000000a4bc8	add	x0, sp, #0x20
00000000000a4bcc	bl	__ZNSt3__16vectorI20ClosedMolecularShapeNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
00000000000a4bd0	mov	x0, x20
00000000000a4bd4	bl	__ZNSt3__16vectorI20ClosedMolecularShapeNS_9allocatorIS1_EEE7__clearB8ue170006Ev
00000000000a4bd8	stp	xzr, xzr, [sp, #0x8]
00000000000a4bdc	str	xzr, [sp, #0x18]
00000000000a4be0	ldp	x1, x2, [x21]
00000000000a4be4	sub	x8, x2, x1
00000000000a4be8	asr	x8, x8, #3
00000000000a4bec	mul	x3, x8, x22
00000000000a4bf0	add	x0, sp, #0x8
00000000000a4bf4	bl	__ZNSt3__16vectorI20ClosedMolecularShapeNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
00000000000a4bf8	ldp	x0, x1, [sp, #0x8]
00000000000a4bfc	subs	x8, x1, x0
00000000000a4c00	asr	x8, x8, #3
00000000000a4c04	mul	x8, x8, x22
00000000000a4c08	clz	x8, x8
00000000000a4c0c	mov	w9, #0x7e
00000000000a4c10	sub	x8, x9, x8, lsl #1
00000000000a4c14	cmp	x1, x0
00000000000a4c18	csel	x3, xzr, x8, eq
00000000000a4c1c	add	x2, sp, #0x38
00000000000a4c20	mov	w4, #0x1
00000000000a4c24	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERNS_6__lessIvvEEP20ClosedMolecularShapeLb0EEEvT1_S7_T0_NS_15iterator_traitsIS7_E15difference_typeEb
00000000000a4c28	ldp	x0, x1, [sp, #0x8]
00000000000a4c2c	ldp	x2, x3, [sp, #0x20]
00000000000a4c30	add	x8, sp, #0x38
00000000000a4c34	sub	x5, x29, #0x30
00000000000a4c38	mov	x4, x20
00000000000a4c3c	bl	__ZNSt3__111__set_unionB8ue170006INS_17_ClassicAlgPolicyERNS_6__lessIvvEENS_11__wrap_iterIP20ClosedMolecularShapeEES8_S8_S8_NS_20back_insert_iteratorINS_6vectorIS6_NS_9allocatorIS6_EEEEEEEENS_18__set_union_resultIT1_T3_T5_EESG_T2_SH_T4_SI_OT0_
00000000000a4c40	add	x20, sp, #0x20
00000000000a4c44	add	x2, sp, #0x20
00000000000a4c48	mov	x0, x19
00000000000a4c4c	mov	w1, #0x1
00000000000a4c50	bl	__ZN10CDFragment27GenerateUndoIfShapesUpdatedEbRKNSt3__16vectorI20ClosedMolecularShapeNS0_9allocatorIS2_EEEE
00000000000a4c54	add	x8, sp, #0x8
00000000000a4c58	str	x8, [sp, #0x38]
00000000000a4c5c	add	x0, sp, #0x38
00000000000a4c60	bl	__ZNSt3__16vectorI20ClosedMolecularShapeNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000a4c64	str	x20, [sp, #0x38]
00000000000a4c68	add	x0, sp, #0x38
00000000000a4c6c	bl	__ZNSt3__16vectorI20ClosedMolecularShapeNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000a4c70	ldp	x29, x30, [sp, #0x80]
00000000000a4c74	ldp	x20, x19, [sp, #0x70]
00000000000a4c78	ldp	x22, x21, [sp, #0x60]
00000000000a4c7c	add	sp, sp, #0x90
00000000000a4c80	ret
00000000000a4c84	mov	x19, x0
00000000000a4c88	b	0xa4ca0
00000000000a4c8c	mov	x19, x0
00000000000a4c90	add	x8, sp, #0x8
00000000000a4c94	stur	x8, [x29, #-0x28]
00000000000a4c98	sub	x0, x29, #0x28
00000000000a4c9c	bl	__ZNSt3__16vectorI20ClosedMolecularShapeNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000a4ca0	add	x8, sp, #0x20
00000000000a4ca4	str	x8, [sp, #0x8]
00000000000a4ca8	add	x0, sp, #0x8
00000000000a4cac	bl	__ZNSt3__16vectorI20ClosedMolecularShapeNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000a4cb0	mov	x0, x19
00000000000a4cb4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDFragment::SetFromGuidedStereo(bool)`

- **符号原名**：`__ZN10CDFragment19SetFromGuidedStereoEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：78 行

```asm
00000000000a62bc	sub	sp, sp, #0x60
00000000000a62c0	stp	x24, x23, [sp, #0x20]
00000000000a62c4	stp	x22, x21, [sp, #0x30]
00000000000a62c8	stp	x20, x19, [sp, #0x40]
00000000000a62cc	stp	x29, x30, [sp, #0x50]
00000000000a62d0	add	x29, sp, #0x50
00000000000a62d4	ldrb	w8, [x0, #0x219]
00000000000a62d8	cmp	w8, w1
00000000000a62dc	b.eq	0xa63c4
00000000000a62e0	mov	x20, x1
00000000000a62e4	mov	x19, x0
00000000000a62e8	ldr	x8, [x0, #0x70]
00000000000a62ec	ldr	x23, [x8, #0x1690]
00000000000a62f0	ldr	x24, [x8, #0x1698]
00000000000a62f4	cmp	x23, x24
00000000000a62f8	b.eq	0xa6348
00000000000a62fc	eor	w21, w20, #0x1
00000000000a6300	add	x22, x19, #0xf0
00000000000a6304	ldr	x0, [x23]
00000000000a6308	bl	__ZNK18CDChemicalProperty23IsChemicallySignificantEv
00000000000a630c	cbz	w0, 0xa633c
00000000000a6310	ldr	x8, [x23]
00000000000a6314	add	x1, x8, #0x10
00000000000a6318	mov	x0, x22
00000000000a631c	bl	__ZNK5CDSetI8CDObject16CDInstanceIDLessIS0_EE8ContainsERKS3_
00000000000a6320	cbz	w0, 0xa633c
00000000000a6324	ldr	x8, [x23]
00000000000a6328	ldr	x0, [x8, #0xe0]
00000000000a632c	ldr	x8, [x0]
00000000000a6330	ldr	x8, [x8, #0x28]
00000000000a6334	mov	x1, x21
00000000000a6338	blr	x8
00000000000a633c	add	x23, x23, #0x8
00000000000a6340	cmp	x23, x24
00000000000a6344	b.ne	0xa6304
00000000000a6348	strb	w20, [x19, #0x219]
00000000000a634c	add	x20, sp, #0x8
00000000000a6350	add	x8, sp, #0x8
00000000000a6354	mov	x0, x19
00000000000a6358	bl	__ZNK16CDGroupLikeThing8GetAtomsEv
00000000000a635c	ldr	x21, [sp, #0x8]
00000000000a6360	add	x20, x20, #0x8
00000000000a6364	cmp	x21, x20
00000000000a6368	b.eq	0xa63b8
00000000000a636c	ldr	x19, [x21, #0x20]
00000000000a6370	mov	x0, x19
00000000000a6374	bl	__ZN6CDAtom29ManageImplicitUserStereoLabelEv
00000000000a6378	mov	x0, x19
00000000000a637c	bl	__ZNK6CDAtom8CalcTagsEv
00000000000a6380	ldr	x9, [x21, #0x8]
00000000000a6384	cbz	x9, 0xa6398
00000000000a6388	mov	x8, x9
00000000000a638c	ldr	x9, [x9]
00000000000a6390	cbnz	x9, 0xa6388
00000000000a6394	b	0xa63ac
00000000000a6398	ldr	x8, [x21, #0x10]
00000000000a639c	ldr	x9, [x8]
00000000000a63a0	cmp	x9, x21
00000000000a63a4	mov	x21, x8
00000000000a63a8	b.ne	0xa6398
00000000000a63ac	mov	x21, x8
00000000000a63b0	cmp	x8, x20
00000000000a63b4	b.ne	0xa636c
00000000000a63b8	ldr	x1, [sp, #0x10]
00000000000a63bc	add	x0, sp, #0x8
00000000000a63c0	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000a63c4	ldp	x29, x30, [sp, #0x50]
00000000000a63c8	ldp	x20, x19, [sp, #0x40]
00000000000a63cc	ldp	x22, x21, [sp, #0x30]
00000000000a63d0	ldp	x24, x23, [sp, #0x20]
00000000000a63d4	add	sp, sp, #0x60
00000000000a63d8	ret
00000000000a63dc	mov	x19, x0
00000000000a63e0	ldr	x1, [sp, #0x10]
00000000000a63e4	add	x0, sp, #0x8
00000000000a63e8	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000a63ec	mov	x0, x19
00000000000a63f0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDFragment::Merge(CDFragment&)`

- **符号原名**：`__ZN10CDFragment5MergeERS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：76 行

```asm
00000000000a4e38	sub	sp, sp, #0x60
00000000000a4e3c	stp	x24, x23, [sp, #0x20]
00000000000a4e40	stp	x22, x21, [sp, #0x30]
00000000000a4e44	stp	x20, x19, [sp, #0x40]
00000000000a4e48	stp	x29, x30, [sp, #0x50]
00000000000a4e4c	add	x29, sp, #0x50
00000000000a4e50	mov	x21, x1
00000000000a4e54	mov	x19, x0
00000000000a4e58	bl	__ZN10CDFragment9MergeTagsERKS_
00000000000a4e5c	mov	x0, x19
00000000000a4e60	mov	x1, x21
00000000000a4e64	bl	__ZNK10CDFragment25MergeEnhancedStereoGroupsERS_
00000000000a4e68	ldrb	w22, [x19, #0x218]
00000000000a4e6c	mov	w8, #0x1
00000000000a4e70	strb	w8, [x19, #0x218]
00000000000a4e74	add	x1, x21, #0x200
00000000000a4e78	mov	x0, x19
00000000000a4e7c	bl	__ZN10CDFragment16AddColoredShapesERKNSt3__16vectorI20ClosedMolecularShapeNS0_9allocatorIS2_EEEE
00000000000a4e80	ldr	x20, [x21, #0x30]
00000000000a4e84	add	x1, x21, #0xf0
00000000000a4e88	add	x21, sp, #0x8
00000000000a4e8c	add	x0, sp, #0x8
00000000000a4e90	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000000a4e94	ldr	x23, [sp, #0x8]
00000000000a4e98	add	x21, x21, #0x8
00000000000a4e9c	cmp	x23, x21
00000000000a4ea0	b.eq	0xa4ef0
00000000000a4ea4	ldr	x0, [x23, #0x20]
00000000000a4ea8	ldr	x8, [x0]
00000000000a4eac	ldr	x8, [x8, #0x48]
00000000000a4eb0	mov	x1, x19
00000000000a4eb4	blr	x8
00000000000a4eb8	ldr	x9, [x23, #0x8]
00000000000a4ebc	cbz	x9, 0xa4ed0
00000000000a4ec0	mov	x8, x9
00000000000a4ec4	ldr	x9, [x9]
00000000000a4ec8	cbnz	x9, 0xa4ec0
00000000000a4ecc	b	0xa4ee4
00000000000a4ed0	ldr	x8, [x23, #0x10]
00000000000a4ed4	ldr	x9, [x8]
00000000000a4ed8	cmp	x9, x23
00000000000a4edc	mov	x23, x8
00000000000a4ee0	b.ne	0xa4ed0
00000000000a4ee4	mov	x23, x8
00000000000a4ee8	cmp	x8, x21
00000000000a4eec	b.ne	0xa4ea4
00000000000a4ef0	ldr	x0, [x19, #0x30]
00000000000a4ef4	cbz	x0, 0xa4f00
00000000000a4ef8	mov	w1, #0x2
00000000000a4efc	bl	__ZN16CDGroupLikeThing20NotifyMembersChangedENS_16MemberChangeTypeE
00000000000a4f00	cbz	x20, 0xa4f10
00000000000a4f04	mov	x0, x20
00000000000a4f08	mov	w1, #0x2
00000000000a4f0c	bl	__ZN16CDGroupLikeThing20NotifyMembersChangedENS_16MemberChangeTypeE
00000000000a4f10	strb	wzr, [x19, #0x438]
00000000000a4f14	ldr	x1, [sp, #0x10]
00000000000a4f18	add	x0, sp, #0x8
00000000000a4f1c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000a4f20	strb	w22, [x19, #0x218]
00000000000a4f24	ldp	x29, x30, [sp, #0x50]
00000000000a4f28	ldp	x20, x19, [sp, #0x40]
00000000000a4f2c	ldp	x22, x21, [sp, #0x30]
00000000000a4f30	ldp	x24, x23, [sp, #0x20]
00000000000a4f34	add	sp, sp, #0x60
00000000000a4f38	ret
00000000000a4f3c	b	0xa4f40
00000000000a4f40	mov	x20, x0
00000000000a4f44	b	0xa4f5c
00000000000a4f48	b	0xa4f4c
00000000000a4f4c	mov	x20, x0
00000000000a4f50	ldr	x1, [sp, #0x10]
00000000000a4f54	add	x0, sp, #0x8
00000000000a4f58	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000a4f5c	strb	w22, [x19, #0x218]
00000000000a4f60	mov	x0, x20
00000000000a4f64	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDFragment::MergeTags(CDFragment const&)`

- **符号原名**：`__ZN10CDFragment9MergeTagsERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：73 行

```asm
00000000000a4f68	stp	x24, x23, [sp, #-0x40]!
00000000000a4f6c	stp	x22, x21, [sp, #0x10]
00000000000a4f70	stp	x20, x19, [sp, #0x20]
00000000000a4f74	stp	x29, x30, [sp, #0x30]
00000000000a4f78	add	x29, sp, #0x30
00000000000a4f7c	ldr	x23, [x1, #0xb0]
00000000000a4f80	add	x22, x1, #0xb8
00000000000a4f84	cmp	x23, x22
00000000000a4f88	b.eq	0xa5064
00000000000a4f8c	mov	x19, x1
00000000000a4f90	mov	x20, x0
00000000000a4f94	ldr	x8, [x23, #0x20]
00000000000a4f98	add	x1, x8, #0x248
00000000000a4f9c	mov	x0, x20
00000000000a4fa0	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000a4fa4	cbz	x0, 0xa4ff0
00000000000a4fa8	ldr	x8, [x20, #0x100]
00000000000a4fac	ldr	x9, [x19, #0x100]
00000000000a4fb0	cmp	x8, x9
00000000000a4fb4	b.hi	0xa502c
00000000000a4fb8	b.ne	0xa4ff0
00000000000a4fbc	mov	w0, #0x10
00000000000a4fc0	bl	0x5759bc ; symbol stub for: __Znwm
00000000000a4fc4	mov	x21, x0
00000000000a4fc8	add	x1, x0, #0x10
00000000000a4fcc	stp	x19, x20, [x0]
00000000000a4fd0	mov	w2, #0x2
00000000000a4fd4	mov	w3, #0x1
00000000000a4fd8	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERZN10CDFragment9MergeTagsERKS2_E4$_10PPS3_Lb0EEEvT1_S9_T0_NS_15iterator_traitsIS9_E15difference_typeEb
00000000000a4fdc	ldr	x24, [x21]
00000000000a4fe0	mov	x0, x21
00000000000a4fe4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a4fe8	cmp	x24, x20
00000000000a4fec	b.eq	0xa502c
00000000000a4ff0	ldr	x0, [x23, #0x20]
00000000000a4ff4	ldr	x8, [x0]
00000000000a4ff8	ldr	x8, [x8, #0x4d8]
00000000000a4ffc	blr	x8
00000000000a5000	mov	x21, x0
00000000000a5004	mov	x1, x20
00000000000a5008	bl	__ZN11CDObjectTag8SetOwnerEP8CDObject
00000000000a500c	ldr	x8, [x23, #0x20]
00000000000a5010	add	x1, x8, #0x248
00000000000a5014	ldr	x8, [x20]
00000000000a5018	ldr	x8, [x8, #0x150]
00000000000a501c	mov	x0, x20
00000000000a5020	mov	x2, x21
00000000000a5024	mov	w3, #0x0
00000000000a5028	blr	x8
00000000000a502c	ldr	x9, [x23, #0x8]
00000000000a5030	cbz	x9, 0xa5044
00000000000a5034	mov	x8, x9
00000000000a5038	ldr	x9, [x9]
00000000000a503c	cbnz	x9, 0xa5034
00000000000a5040	b	0xa5058
00000000000a5044	ldr	x8, [x23, #0x10]
00000000000a5048	ldr	x9, [x8]
00000000000a504c	cmp	x9, x23
00000000000a5050	mov	x23, x8
00000000000a5054	b.ne	0xa5044
00000000000a5058	mov	x23, x8
00000000000a505c	cmp	x8, x22
00000000000a5060	b.ne	0xa4f94
00000000000a5064	ldp	x29, x30, [sp, #0x30]
00000000000a5068	ldp	x20, x19, [sp, #0x20]
00000000000a506c	ldp	x22, x21, [sp, #0x10]
00000000000a5070	ldp	x24, x23, [sp], #0x40
00000000000a5074	ret
00000000000a5078	mov	x19, x0
00000000000a507c	mov	x0, x21
00000000000a5080	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a5084	mov	x0, x19
00000000000a5088	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDFragment::SetColoredShapes(std::__1::vector<ClosedMolecularShape, std::__1::allocator<ClosedMolecularShape>> const&)`

- **符号原名**：`__ZN10CDFragment16SetColoredShapesERKNSt3__16vectorI20ClosedMolecularShapeNS0_9allocatorIS2_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：71 行

```asm
00000000000a4a5c	sub	sp, sp, #0x50
00000000000a4a60	stp	x22, x21, [sp, #0x20]
00000000000a4a64	stp	x20, x19, [sp, #0x30]
00000000000a4a68	stp	x29, x30, [sp, #0x40]
00000000000a4a6c	add	x29, sp, #0x40
00000000000a4a70	mov	x20, x1
00000000000a4a74	mov	x19, x0
00000000000a4a78	ldr	x8, [x0, #0x200]
00000000000a4a7c	ldr	x9, [x0, #0x208]
00000000000a4a80	cmp	x8, x9
00000000000a4a84	b.ne	0xa4a94
00000000000a4a88	ldp	x8, x9, [x20]
00000000000a4a8c	cmp	x8, x9
00000000000a4a90	b.eq	0xa4b50
00000000000a4a94	add	x21, x19, #0x200
00000000000a4a98	mov	w0, #0x38
00000000000a4a9c	bl	0x5759bc ; symbol stub for: __Znwm
00000000000a4aa0	mov	x22, x0
00000000000a4aa4	mov	x1, x19
00000000000a4aa8	mov	x2, x21
00000000000a4aac	bl	__ZN12_GLOBAL__N_123UndoUpdateColoredShapesC1ER10CDFragmentRKNSt3__16vectorI20ClosedMolecularShapeNS3_9allocatorIS5_EEEE
00000000000a4ab0	ldr	x8, [x19]
00000000000a4ab4	ldr	x8, [x8, #0x1c8]
00000000000a4ab8	mov	x0, x19
00000000000a4abc	mov	x1, x22
00000000000a4ac0	mov	w2, #0x1
00000000000a4ac4	blr	x8
00000000000a4ac8	cmp	x21, x20
00000000000a4acc	b.eq	0xa4af0
00000000000a4ad0	ldp	x1, x2, [x20]
00000000000a4ad4	sub	x8, x2, x1
00000000000a4ad8	asr	x8, x8, #3
00000000000a4adc	mov	x9, #-0x3333333333333334
00000000000a4ae0	movk	x9, #0xcccd
00000000000a4ae4	mul	x3, x8, x9
00000000000a4ae8	mov	x0, x21
00000000000a4aec	bl	__ZNSt3__16vectorI20ClosedMolecularShapeNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
00000000000a4af0	ldr	x0, [x19, #0x200]
00000000000a4af4	ldr	x1, [x19, #0x208]
00000000000a4af8	subs	x8, x1, x0
00000000000a4afc	asr	x8, x8, #3
00000000000a4b00	mov	x9, #-0x3333333333333334
00000000000a4b04	movk	x9, #0xcccd
00000000000a4b08	mul	x8, x8, x9
00000000000a4b0c	clz	x8, x8
00000000000a4b10	mov	w9, #0x7e
00000000000a4b14	sub	x8, x9, x8, lsl #1
00000000000a4b18	cmp	x1, x0
00000000000a4b1c	csel	x3, xzr, x8, eq
00000000000a4b20	mov	x2, sp
00000000000a4b24	mov	w4, #0x1
00000000000a4b28	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERNS_6__lessIvvEEP20ClosedMolecularShapeLb0EEEvT1_S7_T0_NS_15iterator_traitsIS7_E15difference_typeEb
00000000000a4b2c	ldr	x20, [x19, #0x70]
00000000000a4b30	ldr	x8, [x19]
00000000000a4b34	ldr	x9, [x8, #0x1d0]
00000000000a4b38	mov	x8, sp
00000000000a4b3c	mov	x0, x19
00000000000a4b40	blr	x9
00000000000a4b44	mov	x1, sp
00000000000a4b48	mov	x0, x20
00000000000a4b4c	bl	__ZN4Page12ModifiedRectERKN2cs12RectTemplateIdEE
00000000000a4b50	ldp	x29, x30, [sp, #0x40]
00000000000a4b54	ldp	x20, x19, [sp, #0x30]
00000000000a4b58	ldp	x22, x21, [sp, #0x20]
00000000000a4b5c	add	sp, sp, #0x50
00000000000a4b60	ret
00000000000a4b64	mov	x19, x0
00000000000a4b68	mov	x0, x22
00000000000a4b6c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a4b70	mov	x0, x19
00000000000a4b74	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDFragment::GetHashString() const`

- **符号原名**：`__ZNK10CDFragment13GetHashStringEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：70 行

```asm
00000000000a5934	sub	sp, sp, #0x140
00000000000a5938	stp	x22, x21, [sp, #0x110]
00000000000a593c	stp	x20, x19, [sp, #0x120]
00000000000a5940	stp	x29, x30, [sp, #0x130]
00000000000a5944	add	x29, sp, #0x130
00000000000a5948	mov	x20, x0
00000000000a594c	mov	x19, x8
00000000000a5950	add	x0, sp, #0x8
00000000000a5954	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000000a5958	adrp	x1, 1394 ; 0x617000
00000000000a595c	add	x1, x1, #0x261 ; literal pool for: "cdfragment\n"
00000000000a5960	add	x0, sp, #0x8
00000000000a5964	mov	w2, #0xb
00000000000a5968	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000a596c	ldr	x8, [x20]
00000000000a5970	ldr	x8, [x8, #0x470]
00000000000a5974	mov	x0, x20
00000000000a5978	blr	x8
00000000000a597c	mov	x1, x0
00000000000a5980	add	x0, sp, #0x8
00000000000a5984	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000000a5988	adrp	x1, 1392 ; 0x615000
00000000000a598c	add	x1, x1, #0x98b ; literal pool for: "\n"
00000000000a5990	mov	w2, #0x1
00000000000a5994	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000a5998	ldr	x1, [x20, #0x100]
00000000000a599c	add	x0, sp, #0x8
00000000000a59a0	bl	0x5756e0 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEm
00000000000a59a4	adrp	x1, 1392 ; 0x615000
00000000000a59a8	add	x1, x1, #0x98b ; literal pool for: "\n"
00000000000a59ac	mov	w2, #0x1
00000000000a59b0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000a59b4	add	x21, sp, #0x8
00000000000a59b8	add	x20, x21, #0x8
00000000000a59bc	mov	x8, x19
00000000000a59c0	mov	x0, x20
00000000000a59c4	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000000a59c8	adrp	x19, 1493 ; 0x67a000
00000000000a59cc	ldr	x19, [x19, #0x9f0] ; literal pool symbol address: __ZTTNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000000a59d0	ldr	x8, [x19]
00000000000a59d4	str	x8, [sp, #0x8]
00000000000a59d8	ldr	x9, [x19, #0x18]
00000000000a59dc	ldur	x8, [x8, #-0x18]
00000000000a59e0	str	x9, [x21, x8]
00000000000a59e4	adrp	x8, 1493 ; 0x67a000
00000000000a59e8	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000000a59ec	add	x8, x8, #0x10
00000000000a59f0	str	x8, [sp, #0x10]
00000000000a59f4	ldrsb	w8, [sp, #0x67]
00000000000a59f8	tbz	w8, #0x1f, 0xa5a04
00000000000a59fc	ldr	x0, [sp, #0x50]
00000000000a5a00	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a5a04	mov	x0, x20
00000000000a5a08	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000000a5a0c	add	x1, x19, #0x8
00000000000a5a10	add	x19, sp, #0x8
00000000000a5a14	add	x0, sp, #0x8
00000000000a5a18	bl	0x57568c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000000a5a1c	add	x0, x19, #0x70
00000000000a5a20	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000000a5a24	ldp	x29, x30, [sp, #0x130]
00000000000a5a28	ldp	x20, x19, [sp, #0x120]
00000000000a5a2c	ldp	x22, x21, [sp, #0x110]
00000000000a5a30	add	sp, sp, #0x140
00000000000a5a34	ret
00000000000a5a38	mov	x19, x0
00000000000a5a3c	add	x0, sp, #0x8
00000000000a5a40	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000000a5a44	mov	x0, x19
00000000000a5a48	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDFragment::GetNextAvailableOrGroupNumber() const`

- **符号原名**：`__ZNK10CDFragment29GetNextAvailableOrGroupNumberEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：64 行

```asm
00000000000a5adc	sub	sp, sp, #0x60
00000000000a5ae0	stp	x20, x19, [sp, #0x40]
00000000000a5ae4	stp	x29, x30, [sp, #0x50]
00000000000a5ae8	add	x29, sp, #0x50
00000000000a5aec	add	x8, sp, #0x28
00000000000a5af0	stp	xzr, xzr, [sp, #0x30]
00000000000a5af4	add	x8, x8, #0x8
00000000000a5af8	str	x8, [sp, #0x28]
00000000000a5afc	add	x19, sp, #0x10
00000000000a5b00	add	x8, sp, #0x10
00000000000a5b04	bl	__ZNK16CDGroupLikeThing8GetAtomsEv
00000000000a5b08	ldr	x20, [sp, #0x10]
00000000000a5b0c	add	x19, x19, #0x8
00000000000a5b10	cmp	x20, x19
00000000000a5b14	b.eq	0xa5b78
00000000000a5b18	ldr	x8, [x20, #0x20]
00000000000a5b1c	ldr	w9, [x8, #0x140]
00000000000a5b20	cmp	w9, #0x3
00000000000a5b24	b.ne	0xa5b40
00000000000a5b28	ldrsh	w8, [x8, #0x144]
00000000000a5b2c	str	w8, [sp, #0xc]
00000000000a5b30	add	x0, sp, #0x28
00000000000a5b34	add	x1, sp, #0xc
00000000000a5b38	add	x2, sp, #0xc
00000000000a5b3c	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
00000000000a5b40	ldr	x9, [x20, #0x8]
00000000000a5b44	cbz	x9, 0xa5b58
00000000000a5b48	mov	x8, x9
00000000000a5b4c	ldr	x9, [x9]
00000000000a5b50	cbnz	x9, 0xa5b48
00000000000a5b54	b	0xa5b6c
00000000000a5b58	ldr	x8, [x20, #0x10]
00000000000a5b5c	ldr	x9, [x8]
00000000000a5b60	cmp	x9, x20
00000000000a5b64	mov	x20, x8
00000000000a5b68	b.ne	0xa5b58
00000000000a5b6c	mov	x20, x8
00000000000a5b70	cmp	x8, x19
00000000000a5b74	b.ne	0xa5b18
00000000000a5b78	ldr	x1, [sp, #0x18]
00000000000a5b7c	add	x0, sp, #0x10
00000000000a5b80	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000a5b84	add	x0, sp, #0x28
00000000000a5b88	bl	__ZN12_GLOBAL__N_123GetLowestAvailableIndexERKNSt3__13setIiNS0_4lessIiEENS0_9allocatorIiEEEE
00000000000a5b8c	mov	x19, x0
00000000000a5b90	ldr	x1, [sp, #0x30]
00000000000a5b94	add	x0, sp, #0x28
00000000000a5b98	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000000a5b9c	mov	x0, x19
00000000000a5ba0	ldp	x29, x30, [sp, #0x50]
00000000000a5ba4	ldp	x20, x19, [sp, #0x40]
00000000000a5ba8	add	sp, sp, #0x60
00000000000a5bac	ret
00000000000a5bb0	mov	x19, x0
00000000000a5bb4	b	0xa5bc8
00000000000a5bb8	mov	x19, x0
00000000000a5bbc	ldr	x1, [sp, #0x18]
00000000000a5bc0	add	x0, sp, #0x10
00000000000a5bc4	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000a5bc8	ldr	x1, [sp, #0x30]
00000000000a5bcc	add	x0, sp, #0x28
00000000000a5bd0	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000000a5bd4	mov	x0, x19
00000000000a5bd8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDFragment::GetNextAvailableAndGroupNumber() const`

- **符号原名**：`__ZNK10CDFragment30GetNextAvailableAndGroupNumberEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：64 行

```asm
00000000000a5bdc	sub	sp, sp, #0x60
00000000000a5be0	stp	x20, x19, [sp, #0x40]
00000000000a5be4	stp	x29, x30, [sp, #0x50]
00000000000a5be8	add	x29, sp, #0x50
00000000000a5bec	add	x8, sp, #0x28
00000000000a5bf0	stp	xzr, xzr, [sp, #0x30]
00000000000a5bf4	add	x8, x8, #0x8
00000000000a5bf8	str	x8, [sp, #0x28]
00000000000a5bfc	add	x19, sp, #0x10
00000000000a5c00	add	x8, sp, #0x10
00000000000a5c04	bl	__ZNK16CDGroupLikeThing8GetAtomsEv
00000000000a5c08	ldr	x20, [sp, #0x10]
00000000000a5c0c	add	x19, x19, #0x8
00000000000a5c10	cmp	x20, x19
00000000000a5c14	b.eq	0xa5c78
00000000000a5c18	ldr	x8, [x20, #0x20]
00000000000a5c1c	ldr	w9, [x8, #0x140]
00000000000a5c20	cmp	w9, #0x4
00000000000a5c24	b.ne	0xa5c40
00000000000a5c28	ldrsh	w8, [x8, #0x144]
00000000000a5c2c	str	w8, [sp, #0xc]
00000000000a5c30	add	x0, sp, #0x28
00000000000a5c34	add	x1, sp, #0xc
00000000000a5c38	add	x2, sp, #0xc
00000000000a5c3c	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
00000000000a5c40	ldr	x9, [x20, #0x8]
00000000000a5c44	cbz	x9, 0xa5c58
00000000000a5c48	mov	x8, x9
00000000000a5c4c	ldr	x9, [x9]
00000000000a5c50	cbnz	x9, 0xa5c48
00000000000a5c54	b	0xa5c6c
00000000000a5c58	ldr	x8, [x20, #0x10]
00000000000a5c5c	ldr	x9, [x8]
00000000000a5c60	cmp	x9, x20
00000000000a5c64	mov	x20, x8
00000000000a5c68	b.ne	0xa5c58
00000000000a5c6c	mov	x20, x8
00000000000a5c70	cmp	x8, x19
00000000000a5c74	b.ne	0xa5c18
00000000000a5c78	ldr	x1, [sp, #0x18]
00000000000a5c7c	add	x0, sp, #0x10
00000000000a5c80	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000a5c84	add	x0, sp, #0x28
00000000000a5c88	bl	__ZN12_GLOBAL__N_123GetLowestAvailableIndexERKNSt3__13setIiNS0_4lessIiEENS0_9allocatorIiEEEE
00000000000a5c8c	mov	x19, x0
00000000000a5c90	ldr	x1, [sp, #0x30]
00000000000a5c94	add	x0, sp, #0x28
00000000000a5c98	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000000a5c9c	mov	x0, x19
00000000000a5ca0	ldp	x29, x30, [sp, #0x50]
00000000000a5ca4	ldp	x20, x19, [sp, #0x40]
00000000000a5ca8	add	sp, sp, #0x60
00000000000a5cac	ret
00000000000a5cb0	mov	x19, x0
00000000000a5cb4	b	0xa5cc8
00000000000a5cb8	mov	x19, x0
00000000000a5cbc	ldr	x1, [sp, #0x18]
00000000000a5cc0	add	x0, sp, #0x10
00000000000a5cc4	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000a5cc8	ldr	x1, [sp, #0x30]
00000000000a5ccc	add	x0, sp, #0x28
00000000000a5cd0	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000000a5cd4	mov	x0, x19
00000000000a5cd8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDFragment::HasAnyExpandedMonomersInFragment() const`

- **符号原名**：`__ZNK10CDFragment32HasAnyExpandedMonomersInFragmentEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：57 行

```asm
00000000000a5d40	sub	sp, sp, #0x50
00000000000a5d44	stp	x22, x21, [sp, #0x20]
00000000000a5d48	stp	x20, x19, [sp, #0x30]
00000000000a5d4c	stp	x29, x30, [sp, #0x40]
00000000000a5d50	add	x29, sp, #0x40
00000000000a5d54	add	x19, sp, #0x8
00000000000a5d58	add	x8, sp, #0x8
00000000000a5d5c	bl	__ZNK16CDGroupLikeThing8GetAtomsEv
00000000000a5d60	ldr	x21, [sp, #0x8]
00000000000a5d64	add	x20, x19, #0x8
00000000000a5d68	cmp	x21, x20
00000000000a5d6c	b.eq	0xa5ddc
00000000000a5d70	ldr	x19, [x21, #0x20]
00000000000a5d74	mov	x0, x19
00000000000a5d78	bl	__ZNK6CDAtom23IsInExpandedHELMMonomerEv
00000000000a5d7c	tbnz	w0, #0x0, 0xa5de4
00000000000a5d80	mov	x0, x19
00000000000a5d84	bl	__ZNK6CDAtom13IsHELMMonomerEv
00000000000a5d88	tbnz	w0, #0x0, 0xa5da4
00000000000a5d8c	mov	x0, x19
00000000000a5d90	bl	__ZNK6CDAtom10IsTerminusEv
00000000000a5d94	tbnz	w0, #0x0, 0xa5da4
00000000000a5d98	mov	x0, x19
00000000000a5d9c	bl	__ZNK6CDAtom16IsUnlinkedBranchEv
00000000000a5da0	tbz	w0, #0x0, 0xa5de4
00000000000a5da4	ldr	x9, [x21, #0x8]
00000000000a5da8	cbz	x9, 0xa5dbc
00000000000a5dac	mov	x8, x9
00000000000a5db0	ldr	x9, [x9]
00000000000a5db4	cbnz	x9, 0xa5dac
00000000000a5db8	b	0xa5dd0
00000000000a5dbc	ldr	x8, [x21, #0x10]
00000000000a5dc0	ldr	x9, [x8]
00000000000a5dc4	cmp	x9, x21
00000000000a5dc8	mov	x21, x8
00000000000a5dcc	b.ne	0xa5dbc
00000000000a5dd0	mov	x21, x8
00000000000a5dd4	cmp	x8, x20
00000000000a5dd8	b.ne	0xa5d70
00000000000a5ddc	mov	w19, #0x0
00000000000a5de0	b	0xa5de8
00000000000a5de4	mov	w19, #0x1
00000000000a5de8	ldr	x1, [sp, #0x10]
00000000000a5dec	add	x0, sp, #0x8
00000000000a5df0	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000a5df4	mov	x0, x19
00000000000a5df8	ldp	x29, x30, [sp, #0x40]
00000000000a5dfc	ldp	x20, x19, [sp, #0x30]
00000000000a5e00	ldp	x22, x21, [sp, #0x20]
00000000000a5e04	add	sp, sp, #0x50
00000000000a5e08	ret
00000000000a5e0c	mov	x19, x0
00000000000a5e10	ldr	x1, [sp, #0x10]
00000000000a5e14	add	x0, sp, #0x8
00000000000a5e18	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000a5e1c	mov	x0, x19
00000000000a5e20	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDFragment::MergeEnhancedStereoGroups(CDFragment&) const`

- **符号原名**：`__ZNK10CDFragment25MergeEnhancedStereoGroupsERS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：56 行

```asm
00000000000a508c	sub	sp, sp, #0x50
00000000000a5090	stp	x20, x19, [sp, #0x30]
00000000000a5094	stp	x29, x30, [sp, #0x40]
00000000000a5098	add	x29, sp, #0x40
00000000000a509c	mov	x19, x1
00000000000a50a0	mov	x20, x0
00000000000a50a4	add	x8, sp, #0x18
00000000000a50a8	mov	w1, #0x3
00000000000a50ac	bl	__ZNK10CDFragment21CollectExistingGroupsE21CDXEnhancedStereoType
00000000000a50b0	mov	x8, sp
00000000000a50b4	mov	x0, x19
00000000000a50b8	mov	w1, #0x3
00000000000a50bc	bl	__ZNK10CDFragment29CollectExistingGroupsAndAtomsE21CDXEnhancedStereoType
00000000000a50c0	add	x0, sp, #0x18
00000000000a50c4	mov	x1, sp
00000000000a50c8	bl	__ZN12_GLOBAL__N_114RenumberGroupsERKNSt3__13setIiNS0_4lessIiEENS0_9allocatorIiEEEERKNS0_3mapIiNS0_6vectorIP6CDAtomNS4_ISC_EEEES3_NS4_INS0_4pairIKiSE_EEEEEE
00000000000a50cc	ldr	x1, [sp, #0x8]
00000000000a50d0	mov	x0, sp
00000000000a50d4	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIP6CDAtomNS_9allocatorIS4_EEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000000a50d8	ldr	x1, [sp, #0x20]
00000000000a50dc	add	x0, sp, #0x18
00000000000a50e0	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000000a50e4	add	x8, sp, #0x18
00000000000a50e8	mov	x0, x20
00000000000a50ec	mov	w1, #0x4
00000000000a50f0	bl	__ZNK10CDFragment21CollectExistingGroupsE21CDXEnhancedStereoType
00000000000a50f4	mov	x8, sp
00000000000a50f8	mov	x0, x19
00000000000a50fc	mov	w1, #0x4
00000000000a5100	bl	__ZNK10CDFragment29CollectExistingGroupsAndAtomsE21CDXEnhancedStereoType
00000000000a5104	add	x0, sp, #0x18
00000000000a5108	mov	x1, sp
00000000000a510c	bl	__ZN12_GLOBAL__N_114RenumberGroupsERKNSt3__13setIiNS0_4lessIiEENS0_9allocatorIiEEEERKNS0_3mapIiNS0_6vectorIP6CDAtomNS4_ISC_EEEES3_NS4_INS0_4pairIKiSE_EEEEEE
00000000000a5110	ldr	x1, [sp, #0x8]
00000000000a5114	mov	x0, sp
00000000000a5118	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIP6CDAtomNS_9allocatorIS4_EEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000000a511c	ldr	x1, [sp, #0x20]
00000000000a5120	add	x0, sp, #0x18
00000000000a5124	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000000a5128	ldp	x29, x30, [sp, #0x40]
00000000000a512c	ldp	x20, x19, [sp, #0x30]
00000000000a5130	add	sp, sp, #0x50
00000000000a5134	ret
00000000000a5138	b	0xa5140
00000000000a513c	b	0xa5154
00000000000a5140	mov	x19, x0
00000000000a5144	ldr	x1, [sp, #0x8]
00000000000a5148	mov	x0, sp
00000000000a514c	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIP6CDAtomNS_9allocatorIS4_EEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000000a5150	b	0xa5158
00000000000a5154	mov	x19, x0
00000000000a5158	ldr	x1, [sp, #0x20]
00000000000a515c	add	x0, sp, #0x18
00000000000a5160	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000000a5164	mov	x0, x19
00000000000a5168	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDFragment::InsertObject(CDObject*)`

- **符号原名**：`__ZN10CDFragment12InsertObjectEP8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：55 行

```asm
00000000000a2fa4	sub	sp, sp, #0x40
00000000000a2fa8	stp	x20, x19, [sp, #0x20]
00000000000a2fac	stp	x29, x30, [sp, #0x30]
00000000000a2fb0	add	x29, sp, #0x30
00000000000a2fb4	mov	x20, x1
00000000000a2fb8	mov	x19, x0
00000000000a2fbc	bl	__ZN16CDGroupLikeThing12InsertObjectEP8CDObject
00000000000a2fc0	ldr	x8, [x19]
00000000000a2fc4	ldr	x8, [x8, #0xb0]
00000000000a2fc8	mov	x0, x19
00000000000a2fcc	blr	x8
00000000000a2fd0	ldrb	w8, [x19, #0x38]
00000000000a2fd4	cbz	w8, 0xa2fe8
00000000000a2fd8	ldp	x29, x30, [sp, #0x30]
00000000000a2fdc	ldp	x20, x19, [sp, #0x20]
00000000000a2fe0	add	sp, sp, #0x40
00000000000a2fe4	ret
00000000000a2fe8	mov	x0, x19
00000000000a2fec	bl	__ZN10CDFragment31InvalidateFragmentationAnalyzerEv
00000000000a2ff0	cbz	x20, 0xa2fd8
00000000000a2ff4	adrp	x1, 1521 ; 0x693000
00000000000a2ff8	add	x1, x1, #0x818
00000000000a2ffc	adrp	x2, 1526 ; 0x698000
00000000000a3000	add	x2, x2, #0x948
00000000000a3004	mov	x0, x20
00000000000a3008	mov	x3, #0x0
00000000000a300c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000000a3010	cbz	x0, 0xa2fd8
00000000000a3014	mov	x8, sp
00000000000a3018	stp	xzr, xzr, [sp, #0x8]
00000000000a301c	add	x8, x8, #0x8
00000000000a3020	str	x8, [sp]
00000000000a3024	str	x0, [sp, #0x18]
00000000000a3028	mov	x0, sp
00000000000a302c	add	x1, sp, #0x18
00000000000a3030	add	x2, sp, #0x18
00000000000a3034	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000a3038	strb	wzr, [x19, #0x2e0]
00000000000a303c	strb	wzr, [x19, #0x3d8]
00000000000a3040	strb	wzr, [x19, #0x488]
00000000000a3044	mov	x1, sp
00000000000a3048	mov	x0, x19
00000000000a304c	bl	__ZN10CDFragment32UpdateColoredShapesByAddingBondsERK11CDObjectSetI6CDBondE
00000000000a3050	mov	x0, x19
00000000000a3054	bl	__ZN10CDFragment15InvalidateBondsEv
00000000000a3058	ldr	x1, [sp, #0x8]
00000000000a305c	mov	x0, sp
00000000000a3060	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000a3064	b	0xa2fd8
00000000000a3068	mov	x19, x0
00000000000a306c	ldr	x1, [sp, #0x8]
00000000000a3070	mov	x0, sp
00000000000a3074	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000a3078	mov	x0, x19
00000000000a307c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDFragment::CalculateMedianBondLength() const`

- **符号原名**：`__ZNK10CDFragment25CalculateMedianBondLengthEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：54 行

```asm
00000000000a45f8	stp	d9, d8, [sp, #-0x40]!
00000000000a45fc	stp	x28, x27, [sp, #0x10]
00000000000a4600	stp	x20, x19, [sp, #0x20]
00000000000a4604	stp	x29, x30, [sp, #0x30]
00000000000a4608	add	x29, sp, #0x30
00000000000a460c	sub	sp, sp, #0x270
00000000000a4610	mov	x20, x0
00000000000a4614	sub	x8, x29, #0x48
00000000000a4618	stp	xzr, xzr, [x29, #-0x40]
00000000000a461c	add	x8, x8, #0x8
00000000000a4620	stur	x8, [x29, #-0x48]
00000000000a4624	add	x19, x0, #0xf0
00000000000a4628	sub	x0, x29, #0x48
00000000000a462c	mov	x1, x19
00000000000a4630	bl	__ZN11CDObjectSetI6CDBondE5UnionERKS_I8CDObjectE
00000000000a4634	ldr	x1, [x20, #0x70]
00000000000a4638	mov	x0, sp
00000000000a463c	mov	x2, x19
00000000000a4640	mov	w3, #0x0
00000000000a4644	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
00000000000a4648	mov	x19, sp
00000000000a464c	mov	x0, sp
00000000000a4650	bl	__ZNK11CdSelection14FindMedianBondEv
00000000000a4654	fmov	d8, d0
00000000000a4658	adrp	x8, 1499 ; 0x67f000
00000000000a465c	add	x8, x8, #0x120
00000000000a4660	add	x8, x8, #0x10
00000000000a4664	str	x8, [sp]
00000000000a4668	add	x0, x19, #0x238
00000000000a466c	ldr	x1, [sp, #0x240]
00000000000a4670	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000a4674	mov	x0, sp
00000000000a4678	bl	__ZN11CdSelectionD2Ev
00000000000a467c	ldur	x1, [x29, #-0x40]
00000000000a4680	sub	x0, x29, #0x48
00000000000a4684	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000a4688	fmov	d0, d8
00000000000a468c	add	sp, sp, #0x270
00000000000a4690	ldp	x29, x30, [sp, #0x30]
00000000000a4694	ldp	x20, x19, [sp, #0x20]
00000000000a4698	ldp	x28, x27, [sp, #0x10]
00000000000a469c	ldp	d9, d8, [sp], #0x40
00000000000a46a0	ret
00000000000a46a4	mov	x19, x0
00000000000a46a8	mov	x0, sp
00000000000a46ac	bl	__ZN14CdSetSelectionD1Ev
00000000000a46b0	b	0xa46bc
00000000000a46b4	b	0xa46b8
00000000000a46b8	mov	x19, x0
00000000000a46bc	ldur	x1, [x29, #-0x40]
00000000000a46c0	sub	x0, x29, #0x48
00000000000a46c4	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000a46c8	mov	x0, x19
00000000000a46cc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDFragment::CollectExistingGroups(CDXEnhancedStereoType) const`

- **符号原名**：`__ZNK10CDFragment21CollectExistingGroupsE21CDXEnhancedStereoType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：53 行

```asm
00000000000a6008	sub	sp, sp, #0x50
00000000000a600c	stp	x22, x21, [sp, #0x20]
00000000000a6010	stp	x20, x19, [sp, #0x30]
00000000000a6014	stp	x29, x30, [sp, #0x40]
00000000000a6018	add	x29, sp, #0x40
00000000000a601c	mov	x19, x8
00000000000a6020	str	xzr, [x8, #0x10]
00000000000a6024	str	xzr, [x8, #0x8]!
00000000000a6028	str	x8, [x19]
00000000000a602c	add	x20, sp, #0x8
00000000000a6030	add	x8, sp, #0x8
00000000000a6034	bl	__ZNK10CDFragment29CollectExistingGroupsAndAtomsE21CDXEnhancedStereoType
00000000000a6038	ldr	x21, [sp, #0x8]
00000000000a603c	add	x20, x20, #0x8
00000000000a6040	cmp	x21, x20
00000000000a6044	b.eq	0xa6090
00000000000a6048	add	x1, x21, #0x20
00000000000a604c	mov	x0, x19
00000000000a6050	mov	x2, x1
00000000000a6054	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
00000000000a6058	ldr	x9, [x21, #0x8]
00000000000a605c	cbz	x9, 0xa6070
00000000000a6060	mov	x8, x9
00000000000a6064	ldr	x9, [x9]
00000000000a6068	cbnz	x9, 0xa6060
00000000000a606c	b	0xa6084
00000000000a6070	ldr	x8, [x21, #0x10]
00000000000a6074	ldr	x9, [x8]
00000000000a6078	cmp	x9, x21
00000000000a607c	mov	x21, x8
00000000000a6080	b.ne	0xa6070
00000000000a6084	mov	x21, x8
00000000000a6088	cmp	x8, x20
00000000000a608c	b.ne	0xa6048
00000000000a6090	ldr	x1, [sp, #0x10]
00000000000a6094	add	x0, sp, #0x8
00000000000a6098	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIP6CDAtomNS_9allocatorIS4_EEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000000a609c	ldp	x29, x30, [sp, #0x40]
00000000000a60a0	ldp	x20, x19, [sp, #0x30]
00000000000a60a4	ldp	x22, x21, [sp, #0x20]
00000000000a60a8	add	sp, sp, #0x50
00000000000a60ac	ret
00000000000a60b0	mov	x20, x0
00000000000a60b4	b	0xa60c8
00000000000a60b8	mov	x20, x0
00000000000a60bc	ldr	x1, [sp, #0x10]
00000000000a60c0	add	x0, sp, #0x8
00000000000a60c4	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIP6CDAtomNS_9allocatorIS4_EEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000000a60c8	ldr	x1, [x19, #0x8]
00000000000a60cc	mov	x0, x19
00000000000a60d0	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000000a60d4	mov	x0, x20
00000000000a60d8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDFragment::GetSequenceType() const`

- **符号原名**：`__ZNK10CDFragment15GetSequenceTypeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：51 行

```asm
00000000000a3b68	sub	sp, sp, #0x50
00000000000a3b6c	stp	x22, x21, [sp, #0x20]
00000000000a3b70	stp	x20, x19, [sp, #0x30]
00000000000a3b74	stp	x29, x30, [sp, #0x40]
00000000000a3b78	add	x29, sp, #0x40
00000000000a3b7c	add	x19, sp, #0x8
00000000000a3b80	add	x8, sp, #0x8
00000000000a3b84	bl	__ZNK16CDGroupLikeThing8GetAtomsEv
00000000000a3b88	ldr	x21, [sp, #0x8]
00000000000a3b8c	add	x20, x19, #0x8
00000000000a3b90	cmp	x21, x20
00000000000a3b94	b.eq	0xa3bec
00000000000a3b98	ldr	x19, [x21, #0x20]
00000000000a3b9c	mov	x0, x19
00000000000a3ba0	bl	__ZNK6CDAtom13IsHELMMonomerEv
00000000000a3ba4	tbnz	w0, #0x0, 0xa3bf4
00000000000a3ba8	mov	x0, x19
00000000000a3bac	bl	__ZNK6CDAtom23IsInExpandedHELMMonomerEv
00000000000a3bb0	tbnz	w0, #0x0, 0xa3bf4
00000000000a3bb4	ldr	x9, [x21, #0x8]
00000000000a3bb8	cbz	x9, 0xa3bcc
00000000000a3bbc	mov	x8, x9
00000000000a3bc0	ldr	x9, [x9]
00000000000a3bc4	cbnz	x9, 0xa3bbc
00000000000a3bc8	b	0xa3be0
00000000000a3bcc	ldr	x8, [x21, #0x10]
00000000000a3bd0	ldr	x9, [x8]
00000000000a3bd4	cmp	x9, x21
00000000000a3bd8	mov	x21, x8
00000000000a3bdc	b.ne	0xa3bcc
00000000000a3be0	mov	x21, x8
00000000000a3be4	cmp	x8, x20
00000000000a3be8	b.ne	0xa3b98
00000000000a3bec	mov	w19, #0x0
00000000000a3bf0	b	0xa3bf8
00000000000a3bf4	mov	w19, #0x1
00000000000a3bf8	ldr	x1, [sp, #0x10]
00000000000a3bfc	add	x0, sp, #0x8
00000000000a3c00	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000a3c04	mov	x0, x19
00000000000a3c08	ldp	x29, x30, [sp, #0x40]
00000000000a3c0c	ldp	x20, x19, [sp, #0x30]
00000000000a3c10	ldp	x22, x21, [sp, #0x20]
00000000000a3c14	add	sp, sp, #0x50
00000000000a3c18	ret
00000000000a3c1c	mov	x19, x0
00000000000a3c20	ldr	x1, [sp, #0x10]
00000000000a3c24	add	x0, sp, #0x8
00000000000a3c28	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000a3c2c	mov	x0, x19
00000000000a3c30	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDFragment::GetCanonicalCode()`

- **符号原名**：`__ZN10CDFragment16GetCanonicalCodeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：44 行

```asm
00000000000a46d0	sub	sp, sp, #0x40
00000000000a46d4	stp	x20, x19, [sp, #0x20]
00000000000a46d8	stp	x29, x30, [sp, #0x30]
00000000000a46dc	add	x29, sp, #0x30
00000000000a46e0	mov	x20, x0
00000000000a46e4	mov	x19, x8
00000000000a46e8	mov	x0, sp
00000000000a46ec	mov	w1, #0x0
00000000000a46f0	mov	w2, #0x0
00000000000a46f4	mov	w3, #0x1
00000000000a46f8	mov	w4, #0x0
00000000000a46fc	mov	w5, #0x1
00000000000a4700	bl	0x5735ec ; symbol stub for: __ZN10ccSerCtOutC2Etjbbb
00000000000a4704	adrp	x8, 1501 ; 0x681000
00000000000a4708	add	x8, x8, #0x4a8
00000000000a470c	add	x8, x8, #0x10
00000000000a4710	str	x8, [sp]
00000000000a4714	ldr	x0, [x20, #0x70]
00000000000a4718	add	x1, x20, #0xf0
00000000000a471c	mov	x2, sp
00000000000a4720	bl	__Z16GetCanonicalCodeP4PageRK11CDObjectSetI8CDObjectER15ccCanonicalCode
00000000000a4724	mov	x0, sp
00000000000a4728	bl	0x574ae0 ; symbol stub for: __ZNK10ccSerCtOut21TextualRepresentationEv
00000000000a472c	ldrsb	w8, [x0, #0x17]
00000000000a4730	tbnz	w8, #0x1f, 0xa4748
00000000000a4734	ldr	q0, [x0]
00000000000a4738	ldr	x8, [x0, #0x10]
00000000000a473c	str	x8, [x19, #0x10]
00000000000a4740	str	q0, [x19]
00000000000a4744	b	0xa4754
00000000000a4748	ldp	x1, x2, [x0]
00000000000a474c	mov	x0, x19
00000000000a4750	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000000a4754	mov	x0, sp
00000000000a4758	bl	0x5735f8 ; symbol stub for: __ZN10ccSerCtOutD2Ev
00000000000a475c	ldp	x29, x30, [sp, #0x30]
00000000000a4760	ldp	x20, x19, [sp, #0x20]
00000000000a4764	add	sp, sp, #0x40
00000000000a4768	ret
00000000000a476c	mov	x19, x0
00000000000a4770	mov	x0, sp
00000000000a4774	bl	0x5735f8 ; symbol stub for: __ZN10ccSerCtOutD2Ev
00000000000a4778	mov	x0, x19
00000000000a477c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDFragment::InvalidateBonds()`

- **符号原名**：`__ZN10CDFragment15InvalidateBondsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：42 行

```asm
00000000000a3730	sub	sp, sp, #0x40
00000000000a3734	stp	x20, x19, [sp, #0x20]
00000000000a3738	stp	x29, x30, [sp, #0x30]
00000000000a373c	add	x29, sp, #0x30
00000000000a3740	add	x19, sp, #0x8
00000000000a3744	add	x8, sp, #0x8
00000000000a3748	bl	__ZNK16CDGroupLikeThing8GetBondsEv
00000000000a374c	ldr	x20, [sp, #0x8]
00000000000a3750	add	x19, x19, #0x8
00000000000a3754	cmp	x20, x19
00000000000a3758	b.eq	0xa37a4
00000000000a375c	ldr	x0, [x20, #0x20]
00000000000a3760	ldr	x8, [x0]
00000000000a3764	ldr	x8, [x8, #0xb0]
00000000000a3768	blr	x8
00000000000a376c	ldr	x9, [x20, #0x8]
00000000000a3770	cbz	x9, 0xa3784
00000000000a3774	mov	x8, x9
00000000000a3778	ldr	x9, [x9]
00000000000a377c	cbnz	x9, 0xa3774
00000000000a3780	b	0xa3798
00000000000a3784	ldr	x8, [x20, #0x10]
00000000000a3788	ldr	x9, [x8]
00000000000a378c	cmp	x9, x20
00000000000a3790	mov	x20, x8
00000000000a3794	b.ne	0xa3784
00000000000a3798	mov	x20, x8
00000000000a379c	cmp	x8, x19
00000000000a37a0	b.ne	0xa375c
00000000000a37a4	ldr	x1, [sp, #0x10]
00000000000a37a8	add	x0, sp, #0x8
00000000000a37ac	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000a37b0	ldp	x29, x30, [sp, #0x30]
00000000000a37b4	ldp	x20, x19, [sp, #0x20]
00000000000a37b8	add	sp, sp, #0x40
00000000000a37bc	ret
00000000000a37c0	mov	x19, x0
00000000000a37c4	ldr	x1, [sp, #0x10]
00000000000a37c8	add	x0, sp, #0x8
00000000000a37cc	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000a37d0	mov	x0, x19
00000000000a37d4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDFragment::SetAsComplement(bool)`

- **符号原名**：`__ZN10CDFragment15SetAsComplementEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
00000000000a3ac8	stp	x22, x21, [sp, #-0x30]!
00000000000a3acc	stp	x20, x19, [sp, #0x10]
00000000000a3ad0	stp	x29, x30, [sp, #0x20]
00000000000a3ad4	add	x29, sp, #0x20
00000000000a3ad8	ldrb	w8, [x0, #0x21a]
00000000000a3adc	cmp	w8, w1
00000000000a3ae0	b.eq	0xa3b44
00000000000a3ae4	mov	x19, x1
00000000000a3ae8	mov	x20, x0
00000000000a3aec	bl	__ZNK8CDObject9IsUndoingEv
00000000000a3af0	tbnz	w0, #0x0, 0xa3b40
00000000000a3af4	mov	w0, #0x28
00000000000a3af8	bl	0x5759bc ; symbol stub for: __Znwm
00000000000a3afc	mov	x21, x0
00000000000a3b00	ldr	x8, [x20, #0x70]
00000000000a3b04	ldr	x1, [x8, #0x8]
00000000000a3b08	mov	w2, #0xe5
00000000000a3b0c	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000000a3b10	adrp	x8, 1502 ; 0x681000
00000000000a3b14	add	x8, x8, #0x470
00000000000a3b18	str	x8, [x21]
00000000000a3b1c	str	x20, [x21, #0x18]
00000000000a3b20	ldrb	w8, [x20, #0x21a]
00000000000a3b24	strb	w8, [x21, #0x20]
00000000000a3b28	ldr	x8, [x20]
00000000000a3b2c	ldr	x8, [x8, #0x1c8]
00000000000a3b30	mov	x0, x20
00000000000a3b34	mov	x1, x21
00000000000a3b38	mov	w2, #0x1
00000000000a3b3c	blr	x8
00000000000a3b40	strb	w19, [x20, #0x21a]
00000000000a3b44	ldp	x29, x30, [sp, #0x20]
00000000000a3b48	ldp	x20, x19, [sp, #0x10]
00000000000a3b4c	ldp	x22, x21, [sp], #0x30
00000000000a3b50	ret
00000000000a3b54	mov	x19, x0
00000000000a3b58	mov	x0, x21
00000000000a3b5c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a3b60	mov	x0, x19
00000000000a3b64	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDFragment::GenerateUndoIfShapesUpdated(bool, std::__1::vector<ClosedMolecularShape, std::__1::allocator<ClosedMolecularShape>> const&)`

- **符号原名**：`__ZN10CDFragment27GenerateUndoIfShapesUpdatedEbRKNSt3__16vectorI20ClosedMolecularShapeNS0_9allocatorIS2_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：39 行

```asm
00000000000a39a4	sub	sp, sp, #0x50
00000000000a39a8	stp	x22, x21, [sp, #0x20]
00000000000a39ac	stp	x20, x19, [sp, #0x30]
00000000000a39b0	stp	x29, x30, [sp, #0x40]
00000000000a39b4	add	x29, sp, #0x40
00000000000a39b8	cbz	w1, 0xa3a18
00000000000a39bc	mov	x21, x2
00000000000a39c0	mov	x19, x0
00000000000a39c4	mov	w0, #0x38
00000000000a39c8	bl	0x5759bc ; symbol stub for: __Znwm
00000000000a39cc	mov	x20, x0
00000000000a39d0	mov	x1, x19
00000000000a39d4	mov	x2, x21
00000000000a39d8	bl	__ZN12_GLOBAL__N_123UndoUpdateColoredShapesC1ER10CDFragmentRKNSt3__16vectorI20ClosedMolecularShapeNS3_9allocatorIS5_EEEE
00000000000a39dc	ldr	x8, [x19]
00000000000a39e0	ldr	x8, [x8, #0x1c8]
00000000000a39e4	mov	x0, x19
00000000000a39e8	mov	x1, x20
00000000000a39ec	mov	w2, #0x1
00000000000a39f0	blr	x8
00000000000a39f4	ldr	x20, [x19, #0x70]
00000000000a39f8	ldr	x8, [x19]
00000000000a39fc	ldr	x9, [x8, #0x1d0]
00000000000a3a00	mov	x8, sp
00000000000a3a04	mov	x0, x19
00000000000a3a08	blr	x9
00000000000a3a0c	mov	x1, sp
00000000000a3a10	mov	x0, x20
00000000000a3a14	bl	__ZN4Page12ModifiedRectERKN2cs12RectTemplateIdEE
00000000000a3a18	ldp	x29, x30, [sp, #0x40]
00000000000a3a1c	ldp	x20, x19, [sp, #0x30]
00000000000a3a20	ldp	x22, x21, [sp, #0x20]
00000000000a3a24	add	sp, sp, #0x50
00000000000a3a28	ret
00000000000a3a2c	mov	x19, x0
00000000000a3a30	mov	x0, x20
00000000000a3a34	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a3a38	mov	x0, x19
00000000000a3a3c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDFragment::RemoveObject(CDObject*)`

- **符号原名**：`__ZN10CDFragment12RemoveObjectEP8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
00000000000a37d8	stp	x20, x19, [sp, #-0x20]!
00000000000a37dc	stp	x29, x30, [sp, #0x10]
00000000000a37e0	add	x29, sp, #0x10
00000000000a37e4	mov	x19, x1
00000000000a37e8	mov	x20, x0
00000000000a37ec	ldr	x8, [x0]
00000000000a37f0	ldr	x8, [x8, #0xb0]
00000000000a37f4	blr	x8
00000000000a37f8	mov	x0, x20
00000000000a37fc	bl	__ZN10CDFragment31InvalidateFragmentationAnalyzerEv
00000000000a3800	cbz	x19, 0xa3844
00000000000a3804	adrp	x1, 1520 ; 0x693000
00000000000a3808	add	x1, x1, #0x818
00000000000a380c	adrp	x2, 1525 ; 0x698000
00000000000a3810	add	x2, x2, #0x948
00000000000a3814	mov	x0, x19
00000000000a3818	mov	x3, #0x0
00000000000a381c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000000a3820	cbz	x0, 0xa3844
00000000000a3824	mov	x1, x0
00000000000a3828	strb	wzr, [x20, #0x2e0]
00000000000a382c	strb	wzr, [x20, #0x3d8]
00000000000a3830	strb	wzr, [x20, #0x488]
00000000000a3834	mov	x0, x20
00000000000a3838	bl	__ZN10CDFragment33UpdateColoredShapesByRemovingBondERK6CDBond
00000000000a383c	mov	x0, x20
00000000000a3840	bl	__ZN10CDFragment15InvalidateBondsEv
00000000000a3844	mov	x0, x20
00000000000a3848	mov	x1, x19
00000000000a384c	ldp	x29, x30, [sp, #0x10]
00000000000a3850	ldp	x20, x19, [sp], #0x20
00000000000a3854	b	__ZN16CDGroupLikeThing12RemoveObjectEP8CDObject
```

### `CDFragment::Transform(cs::MatrixTemplate2D<double> const&)`

- **符号原名**：`__ZN10CDFragment9TransformERKN2cs16MatrixTemplate2DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
00000000000a457c	stp	x20, x19, [sp, #-0x20]!
00000000000a4580	stp	x29, x30, [sp, #0x10]
00000000000a4584	add	x29, sp, #0x10
00000000000a4588	mov	x20, x1
00000000000a458c	mov	x19, x0
00000000000a4590	bl	__ZN16CDGroupLikeThing9TransformERKN2cs16MatrixTemplate2DIdEE
00000000000a4594	ldr	d0, [x20, #0x8]
00000000000a4598	ldr	d1, [x20, #0x18]
00000000000a459c	fmul	d1, d1, d1
00000000000a45a0	fmadd	d1, d0, d0, d1
00000000000a45a4	fmov	d0, #-1.00000000
00000000000a45a8	fadd	d1, d1, d0
00000000000a45ac	fabs	d2, d1
00000000000a45b0	adrp	x8, 1254 ; 0x58a000
00000000000a45b4	ldr	d1, [x8, #0x3d8]
00000000000a45b8	fcmp	d2, d1
00000000000a45bc	b.gt	0xa45e0
00000000000a45c0	ldr	d2, [x20]
00000000000a45c4	ldr	d3, [x20, #0x10]
00000000000a45c8	fmul	d3, d3, d3
00000000000a45cc	fmadd	d2, d2, d2, d3
00000000000a45d0	fadd	d0, d2, d0
00000000000a45d4	fabs	d0, d0
00000000000a45d8	fcmp	d0, d1
00000000000a45dc	b.le	0xa45e4
00000000000a45e0	strb	wzr, [x19, #0x488]
00000000000a45e4	ldp	x29, x30, [sp, #0x10]
00000000000a45e8	ldp	x20, x19, [sp], #0x20
00000000000a45ec	ret
```

### `CDFragment::InvalidateFragmentationAnalyzer()`

- **符号原名**：`__ZN10CDFragment31InvalidateFragmentationAnalyzerEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
00000000000a3080	stp	x20, x19, [sp, #-0x20]!
00000000000a3084	stp	x29, x30, [sp, #0x10]
00000000000a3088	add	x29, sp, #0x10
00000000000a308c	mov	x19, x0
00000000000a3090	ldr	x0, [x0, #0x1e0]
00000000000a3094	cbz	x0, 0xa30d4
00000000000a3098	mov	x1, #0x0
00000000000a309c	bl	__ZN21FragmentationAnalyzer10SelectNoneEP8CDObject
00000000000a30a0	ldr	x0, [x19, #0x1e0]
00000000000a30a4	mov	x1, #0x0
00000000000a30a8	bl	__ZN21FragmentationAnalyzer13HighlightNoneEP8CDObject
00000000000a30ac	ldr	x0, [x19, #0x1e0]
00000000000a30b0	cbz	x0, 0xa30c0
00000000000a30b4	ldr	x8, [x0]
00000000000a30b8	ldr	x8, [x8, #0x8]
00000000000a30bc	blr	x8
00000000000a30c0	str	xzr, [x19, #0x1e0]
00000000000a30c4	ldr	x0, [x19, #0x70]
00000000000a30c8	ldp	x29, x30, [sp, #0x10]
00000000000a30cc	ldp	x20, x19, [sp], #0x20
00000000000a30d0	b	__ZN4Page18UpdateMassSpectrumEv
00000000000a30d4	ldp	x29, x30, [sp, #0x10]
00000000000a30d8	ldp	x20, x19, [sp], #0x20
00000000000a30dc	ret
```

### `CDFragment::DrawBackground(CwPortBase&) const`

- **符号原名**：`__ZNK10CDFragment14DrawBackgroundER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
00000000000a4994	stp	x22, x21, [sp, #-0x30]!
00000000000a4998	stp	x20, x19, [sp, #0x10]
00000000000a499c	stp	x29, x30, [sp, #0x20]
00000000000a49a0	add	x29, sp, #0x20
00000000000a49a4	mov	x19, x1
00000000000a49a8	mov	x21, x0
00000000000a49ac	ldr	x8, [x0]
00000000000a49b0	ldr	x8, [x8, #0xc0]
00000000000a49b4	blr	x8
00000000000a49b8	cbz	w0, 0xa49e0
00000000000a49bc	ldr	x20, [x21, #0x200]
00000000000a49c0	ldr	x21, [x21, #0x208]
00000000000a49c4	cmp	x20, x21
00000000000a49c8	b.eq	0xa49e0
00000000000a49cc	mov	x0, x20
00000000000a49d0	mov	x1, x19
00000000000a49d4	bl	__ZNK20ClosedMolecularShape15FillClosedShapeER10CwPortBase
00000000000a49d8	add	x20, x20, #0x28
00000000000a49dc	b	0xa49c4
00000000000a49e0	ldp	x29, x30, [sp, #0x20]
00000000000a49e4	ldp	x20, x19, [sp, #0x10]
00000000000a49e8	ldp	x22, x21, [sp], #0x30
00000000000a49ec	ret
```

### `CDFragment::WillDraw() const`

- **符号原名**：`__ZNK10CDFragment8WillDrawEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
00000000000a49f0	stp	x20, x19, [sp, #-0x20]!
00000000000a49f4	stp	x29, x30, [sp, #0x10]
00000000000a49f8	add	x29, sp, #0x10
00000000000a49fc	ldrb	w8, [x0, #0x3c]
00000000000a4a00	cbz	w8, 0xa4a10
00000000000a4a04	mov	x19, x0
00000000000a4a08	ldrb	w8, [x0, #0x3d]
00000000000a4a0c	cbz	w8, 0xa4a20
00000000000a4a10	mov	w0, #0x0
00000000000a4a14	ldp	x29, x30, [sp, #0x10]
00000000000a4a18	ldp	x20, x19, [sp], #0x20
00000000000a4a1c	ret
00000000000a4a20	mov	x0, x19
00000000000a4a24	bl	__ZNK16CDGroupLikeThing8WillDrawEv
00000000000a4a28	tbz	w0, #0x0, 0xa4a34
00000000000a4a2c	mov	w0, #0x1
00000000000a4a30	b	0xa4a14
00000000000a4a34	ldr	x8, [x19, #0x208]
00000000000a4a38	ldr	x9, [x19, #0x200]
00000000000a4a3c	cmp	x8, x9
00000000000a4a40	cset	w0, ne
00000000000a4a44	b	0xa4a14
```

### `CDFragment::MembersDidChange(CDGroupLikeThing::MemberChangeType)`

- **符号原名**：`__ZN10CDFragment16MembersDidChangeEN16CDGroupLikeThing16MemberChangeTypeE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
00000000000a5a70	stp	x20, x19, [sp, #-0x20]!
00000000000a5a74	stp	x29, x30, [sp, #0x10]
00000000000a5a78	add	x29, sp, #0x10
00000000000a5a7c	mov	x19, x0
00000000000a5a80	ldr	x8, [x0]
00000000000a5a84	ldr	x8, [x8, #0x470]
00000000000a5a88	blr	x8
00000000000a5a8c	cbz	w0, 0xa5ab0
00000000000a5a90	ldr	x0, [x19, #0x70]
00000000000a5a94	ldr	x8, [x0]
00000000000a5a98	ldr	x3, [x8, #0x10]
00000000000a5a9c	mov	x1, x19
00000000000a5aa0	mov	w2, #0x3
00000000000a5aa4	ldp	x29, x30, [sp, #0x10]
00000000000a5aa8	ldp	x20, x19, [sp], #0x20
00000000000a5aac	br	x3
00000000000a5ab0	ldp	x29, x30, [sp, #0x10]
00000000000a5ab4	ldp	x20, x19, [sp], #0x20
00000000000a5ab8	ret
```

### `CDFragment::ValidSetting(CDXDatumID) const`

- **符号原名**：`__ZNK10CDFragment12ValidSettingE10CDXDatumID`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
00000000000a4540	mov	w0, #0x1
00000000000a4544	cmp	w1, #0xc08
00000000000a4548	b.le	0xa455c
00000000000a454c	sub	w8, w1, #0xc09
00000000000a4550	cmp	w8, #0x4
00000000000a4554	b.hs	0xa4574
00000000000a4558	ret
00000000000a455c	cmp	w1, #0x301
00000000000a4560	b.eq	0xa4558
00000000000a4564	cmp	w1, #0x82b
00000000000a4568	b.eq	0xa4558
00000000000a456c	cmp	w1, #0x835
00000000000a4570	b.eq	0xa4558
00000000000a4574	mov	w0, #0x0
00000000000a4578	ret
```

### `CDFragment::IsHELMPolymer() const`

- **符号原名**：`__ZNK10CDFragment13IsHELMPolymerEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
00000000000a4794	stp	x29, x30, [sp, #-0x10]!
00000000000a4798	mov	x29, sp
00000000000a479c	ldr	x8, [x0]
00000000000a47a0	ldr	x8, [x8, #0x470]
00000000000a47a4	blr	x8
00000000000a47a8	cmp	w0, #0x1
00000000000a47ac	cset	w0, eq
00000000000a47b0	ldp	x29, x30, [sp], #0x10
00000000000a47b4	ret
```

### `CDFragment::DeleteInternal()`

- **符号原名**：`__ZN10CDFragment14DeleteInternalEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
00000000000a5a4c	stp	x20, x19, [sp, #-0x20]!
00000000000a5a50	stp	x29, x30, [sp, #0x10]
00000000000a5a54	add	x29, sp, #0x10
00000000000a5a58	mov	x19, x0
00000000000a5a5c	bl	__ZN10CDFragment31InvalidateFragmentationAnalyzerEv
00000000000a5a60	mov	x0, x19
00000000000a5a64	ldp	x29, x30, [sp, #0x10]
00000000000a5a68	ldp	x20, x19, [sp], #0x20
00000000000a5a6c	b	__ZN16CDGroupLikeThing14DeleteInternalEv
```

