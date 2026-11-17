# 类反汇编规范：`ccMolecule`

- **所属子系统**：`02_chemical_model`
- **二进制来源**：`ChemDrawBase/CoreChemistry`
- **方法总数**：134

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccMolecule::AddAnAtom(ccAtom*)` | 58 | Complex |
| `ccMolecule::AddABond(ccBond*)` | 58 | Complex |
| `ccMolecule::AddAnAtom(ccAtom*)` | 58 | Complex |
| `ccMolecule::AddABond(ccBond*)` | 58 | Complex |
| `ccMolecule::GetAtomsOfType(int, bool) const` | 28 | Medium |
| `ccMolecule::GetAtomsOfType(ccSet const&, bool) const` | 28 | Medium |
| `ccMolecule::MakeQueryAtom(int)` | 18 | Medium |
| `ccMolecule::MakeDelocAtom(ccSet const&)` | 21 | Medium |
| `ccMolecule::MakeQueryBond()` | 16 | Medium |
| `ccMolecule::FindBondNo(ccBond const*) const` | 32 | Medium |
| `ccMolecule::FindAtomNo(ccAtom const*) const` | 32 | Medium |
| `ccMolecule::GetAvgBondLength(ccSet const*, Dimensions2or3) const` | 77 | Complex |
| `ccMolecule::MedianBondLength(ccSet const*, Dimensions2or3) const` | 169 | Complex |
| `ccMolecule::MakeQueryAtom(ccAtom const&)` | 18 | Medium |
| `ccMolecule::MakeQueryBond(int, int, int)` | 24 | Medium |
| `ccMolecule::MightChangeExternalAtomNumbering() const` | 53 | Complex |
| `ccMolecule::OnChangeExternalAtomNumbering(std::__1::vector<int, std::__1::allocator<int>> const&)` | 62 | Complex |
| `ccMolecule::OnChangeExternalAtomNumbering(std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>> const&)` | 63 | Complex |
| `ccMolecule::OnChangeExternalAtomNumbering(int, ccSet const&)` | 68 | Complex |
| `ccMolecule::MightChangeExternalBondNumbering() const` | 50 | Complex |
| `ccMolecule::OnChangeExternalBondNumbering(std::__1::vector<int, std::__1::allocator<int>> const&)` | 52 | Complex |
| `ccMolecule::GetValenceInfo() const` | 28 | Medium |
| `ccMolecule::ConvertToQueryAtom(int)` | 56 | Complex |
| `ccMolecule::ClearStoichiometry()` | 121 | Complex |
| `ccMolecule::Validate(unsigned int, ccErr**, ccErr**, bool*) const` | 560 | Complex |
| `ccMolecule::ConvertToNonQueryAtom(int)` | 45 | Complex |
| `ccMolecule::Compress(std::__1::vector<int, std::__1::allocator<int>>*, std::__1::vector<int, std::__1::allocator<int>>*)` | 167 | Complex |
| `ccMolecule::MakeBond(int, int, int)` | 24 | Medium |
| `ccMolecule::ccMolecule()` | 1 | Trivial/Inline |
| `ccMolecule::~ccMolecule()` | 1 | Trivial/Inline |
| `ccMolecule::ccMolecule()` | 102 | Complex |
| `ccMolecule::ccMolecule(ccMolecule const&)` | 57 | Complex |
| `ccMolecule::ccMolecule(ccMolecule const&)` | 1 | Trivial/Inline |
| `ccMolecule::ccMolecule(ccMolecule const&, ccSet const&, ccSet const*, std::__1::vector<int, std::__1::allocator<int>>*, std::__1::vector<int, std::__1::allocator<int>>*, std::__1::vector<int, std::__1::allocator<int>>*, std::__1::vector<int, std::__1::allocator<int>>*, bool)` | 493 | Complex |
| `ccMolecule::ccMolecule(ccMolecule const&, ccSet const&, ccSet const*, std::__1::vector<int, std::__1::allocator<int>>*, std::__1::vector<int, std::__1::allocator<int>>*, std::__1::vector<int, std::__1::allocator<int>>*, std::__1::vector<int, std::__1::allocator<int>>*, bool)` | 3 | Trivial/Inline |
| `ccMolecule::~ccMolecule()` | 33 | Complex |
| `ccMolecule::Empty(bool)` | 153 | Complex |
| `ccMolecule::~ccMolecule()` | 5 | Medium |
| `ccMolecule::operator=(ccMolecule const&)` | 174 | Complex |
| `ccMolecule::SetAtomListSize(int)` | 24 | Medium |
| `ccMolecule::SetBondListSize(int)` | 24 | Medium |
| `ccMolecule::MakeAtom(int, double, double, double)` | 28 | Medium |
| `ccMolecule::Clone(unsigned int) const` | 25 | Medium |
| `ccMolecule::CloneDerivedInfo(ccMolecule const&, unsigned int)` | 50 | Complex |
| `ccMolecule::HasRingInfo() const` | 16 | Medium |
| `ccMolecule::GetRingInfo(ccRingInfo::PerceptionType) const` | 13 | Medium |
| `ccMolecule::Modified()` | 27 | Medium |
| `ccMolecule::OnChangeBonding()` | 48 | Complex |
| `ccMolecule::OnChangeCoords()` | 34 | Complex |
| `ccMolecule::IsStructureViable(ccMoleculeOrReaction::ViableFlags, ccErr**) const` | 29 | Medium |
| `ccMolecule::GetAdjInfo(ccErr**, ccErr**, ccMolecule::CtOptions, bool*) const` | 107 | Complex |
| `ccMolecule::GetAlphaInfo(bool) const` | 13 | Medium |
| `ccMolecule::GetAlphaSets() const` | 10 | Medium |
| `ccMolecule::GetBladjInfo() const` | 10 | Medium |
| `ccMolecule::HasAlphaInfo() const` | 16 | Medium |
| `ccMolecule::GetPD() const` | 21 | Medium |
| `ccMolecule::GetAromaticityInfo() const` | 67 | Complex |
| `ccMolecule::GetAromaticityInfo_Safe(ccErr**) const` | 25 | Medium |
| `ccMolecule::IsBondCyclicallyAlternating(int) const` | 11 | Medium |
| `ccMolecule::IsBondCyclicallyAlternatingOrGraphicallyDeloc(int) const` | 22 | Medium |
| `ccMolecule::IsBondAromaticOrGraphicallyDeloc(int) const` | 9 | Medium |
| `ccMolecule::IsBondAromatic(int) const` | 9 | Medium |
| `ccMolecule::GetCyclicallyAlternatingOrGraphicallyDelocBonds() const` | 5 | Medium |
| `ccMolecule::GetCyclicallyAlternatingBonds(bool) const` | 9 | Medium |
| `ccMolecule::GetAromaticOrGraphicallyDelocBonds() const` | 10 | Medium |
| `ccMolecule::GetAromaticBonds() const` | 10 | Medium |
| `ccMolecule::GetGraphicalStereo() const` | 21 | Medium |
| `ccMolecule::GetStereo() const` | 64 | Complex |
| `ccMolecule::GetSymmetry(unsigned int, unsigned short) const` | 11 | Medium |
| `ccMolecule::GetTautomerAnalysis(bool) const` | 44 | Complex |
| `ccMolecule::IsInAngstroms(bool*, double*) const` | 92 | Complex |
| `ccMolecule::Alpha_AA(int) const` | 75 | Complex |
| `ccMolecule::Alpha_AB(int) const` | 76 | Complex |
| `ccMolecule::Alpha_BA(int) const` | 36 | Complex |
| `ccMolecule::Alpha_BB(int) const` | 75 | Complex |
| `ccMolecule::Alpha_AB(ccSet const&) const` | 79 | Complex |
| `ccMolecule::Alpha_AA(ccSet const&) const` | 79 | Complex |
| `ccMolecule::Alpha_BA(ccSet const&) const` | 77 | Complex |
| `ccMolecule::Alpha_BB(ccSet const&) const` | 76 | Complex |
| `ccMolecule::ConvertToQueryBond(int)` | 56 | Complex |
| `ccMolecule::ConvertToSuperatom(int)` | 43 | Complex |
| `ccMolecule::ConvertToSimpleAtom(int)` | 72 | Complex |
| `ccMolecule::ConvertToSimpleBond(int)` | 30 | Medium |
| `ccMolecule::ConvertToNonQueryBond(int)` | 42 | Complex |
| `ccMolecule::Swap(ccMolecule&)` | 2 | Trivial/Inline |
| `ccMolecule::GetAtom(int) const` | 3 | Trivial/Inline |
| `ccMolecule::DeleteAB(ccSet const&, ccSet const&, ccMoleculeOrReaction::AdjacentBondsDirective, ccMoleculeOrReaction::CompressionDirective, std::__1::vector<int, std::__1::allocator<int>>*, std::__1::vector<int, std::__1::allocator<int>>*)` | 144 | Complex |
| `ccMolecule::DeleteAB_new(ccSet const&, ccSet const&, ccMoleculeOrReaction::AdjacentBondsDirective, ccMoleculeOrReaction::CompressionDirective, ccRenumberingMap*)` | 112 | Complex |
| `ccMolecule::RemapAb(std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<int, std::__1::allocator<int>> const*, bool)` | 594 | Complex |
| `ccMolecule::SwapIncludingMoleculeProperties(ccMolecule&, bool)` | 160 | Complex |
| `ccMolecule::CloneByTransfer()` | 20 | Medium |
| `ccMolecule::Merge(ccMolecule const&, ccMolecule::MoveDirective, std::__1::vector<int, std::__1::allocator<int>>*, std::__1::vector<int, std::__1::allocator<int>>*, ccSet const*, ccMolecule::MergeOptions, int)` | 671 | Complex |
| `ccMolecule::Scale(double, ccSet const*)` | 50 | Complex |
| `ccMolecule::GetAtomsOfType(int, ccSet*, bool) const` | 106 | Complex |
| `ccMolecule::GetAtomsOfType(ccSet const&, ccSet*, bool) const` | 95 | Complex |
| `ccMolecule::GetDelocalizedSystem(int, ccSet&, int&) const` | 40 | Complex |
| `ccMolecule::AddDelocalizedSystem(ccSet const&, int, ccErr**)` | 91 | Complex |
| `ccMolecule::SetColors(ccSet const&, ccSet const&, unsigned int, bool)` | 93 | Complex |
| `ccMolecule::Dump(unsigned int, int) const` | 80 | Complex |
| `ccMolecule::GetSMILES(unsigned int, ccErr**) const` | 62 | Complex |
| `ccMolecule::GetCanonicalSMILES(ccErr**) const` | 339 | Complex |
| `ccMolecule::HasStoichiometry() const` | 30 | Medium |
| `ccMolecule::IsMesoCompound() const` | 273 | Complex |
| `ccMolecule::BuildFormula() const` | 19 | Medium |
| `ccMolecule::GetFormulaString(bool, std::__1::vector<unsigned char, std::__1::allocator<unsigned char>>*, bool, bool) const` | 109 | Complex |
| `ccMolecule::HasNonStoichiometryMoleculeProperty() const` | 19 | Medium |
| `ccMolecule::GatherColoredAtoms() const` | 83 | Complex |
| `ccMolecule::GatherColoredBonds() const` | 83 | Complex |
| `ccMolecule::GetCenter() const` | 64 | Complex |
| `ccMolecule::SetCenter(ccPoint3D const&)` | 49 | Complex |
| `ccMolecule::GetCenter2D() const` | 13 | Medium |
| `ccMolecule::SetCenter2D(ccPoint2D const&)` | 11 | Medium |
| `ccMolecule::CenterAtOrigin()` | 10 | Medium |
| `ccMolecule::ConvertRGroupsToAttachmentPoints()` | 41 | Complex |
| `ccMolecule::GetNA() const` | 4 | Trivial/Inline |
| `ccMolecule::GetAtom(int)` | 3 | Trivial/Inline |
| `ccMolecule::IsChiralCompound() const` | 135 | Complex |
| `ccMolecule::RemoveAllProperties()` | 3 | Trivial/Inline |
| `ccMolecule::DidSourceHaveTopLevelStereoLabel() const` | 2 | Trivial/Inline |
| `ccMolecule::SetSourceHadTopLevelStereoLabel(bool)` | 2 | Trivial/Inline |
| `ccMolecule::GetTotalAtomCount() const` | 34 | Complex |
| `ccMolecule::RemoveEnhancedStereo()` | 42 | Complex |
| `ccMolecule::ObjType() const` | 2 | Trivial/Inline |
| `ccMolecule::IsRxn() const` | 2 | Trivial/Inline |
| `ccMolecule::Scale(double)` | 2 | Trivial/Inline |
| `ccMolecule::GetNextComponent(ccMolecule*)` | 3 | Trivial/Inline |
| `ccMolecule::GetNextComponent(ccMolecule const*) const` | 3 | Trivial/Inline |
| `ccMolecule::GetFormulaString(std::__1::vector<unsigned char, std::__1::allocator<unsigned char>>*) const` | 7 | Medium |
| `ccMolecule::IsEmpty() const` | 4 | Trivial/Inline |
| `ccMolecule::GetNB() const` | 4 | Trivial/Inline |
| `ccMolecule::Empty()` | 2 | Trivial/Inline |
| `ccMolecule::Dump() const` | 5 | Medium |
| `ccMolecule::GetBond(int)` | 3 | Trivial/Inline |
| `ccMolecule::GetBond(int) const` | 3 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccMolecule::Merge(ccMolecule const&, ccMolecule::MoveDirective, std::__1::vector<int, std::__1::allocator<int>>*, std::__1::vector<int, std::__1::allocator<int>>*, ccSet const*, ccMolecule::MergeOptions, int)`

- **符号原名**：`__ZN10ccMolecule5MergeERKS_NS_13MoveDirectiveEPNSt3__16vectorIiNS3_9allocatorIiEEEES8_PK5ccSetNS_12MergeOptionsEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：671 行

```asm
00000000006b948c	stp	d9, d8, [sp, #-0x70]!
00000000006b9490	stp	x28, x27, [sp, #0x10]
00000000006b9494	stp	x26, x25, [sp, #0x20]
00000000006b9498	stp	x24, x23, [sp, #0x30]
00000000006b949c	stp	x22, x21, [sp, #0x40]
00000000006b94a0	stp	x20, x19, [sp, #0x50]
00000000006b94a4	stp	x29, x30, [sp, #0x60]
00000000006b94a8	add	x29, sp, #0x60
00000000006b94ac	sub	sp, sp, #0x230
00000000006b94b0	str	x5, [sp, #0x20]
00000000006b94b4	mov	x20, x4
00000000006b94b8	mov	x27, x3
00000000006b94bc	str	w2, [sp, #0x1c]
00000000006b94c0	mov	x21, x1
00000000006b94c4	mov	x19, x0
00000000006b94c8	str	w6, [sp, #0x4]
00000000006b94cc	tbz	w6, #0x1, 0x6b94e4
00000000006b94d0	ldr	x8, [x19]
00000000006b94d4	ldr	x8, [x8, #0x128]
00000000006b94d8	mov	x0, x19
00000000006b94dc	blr	x8
00000000006b94e0	tbz	w0, #0x0, 0x6b94ec
00000000006b94e4	str	wzr, [sp, #0x8]
00000000006b94e8	b	0x6b94f8
00000000006b94ec	mov	x0, x19
00000000006b94f0	bl	__ZNK20ccMoleculeOrReaction14HasCoordinatesEv
00000000006b94f4	str	w0, [sp, #0x8]
00000000006b94f8	stp	xzr, xzr, [x29, #-0xd8]
00000000006b94fc	stur	xzr, [x29, #-0xc8]
00000000006b9500	stp	xzr, xzr, [x29, #-0xf0]
00000000006b9504	stur	xzr, [x29, #-0xe0]
00000000006b9508	sub	x8, x29, #0xd8
00000000006b950c	cmp	x27, #0x0
00000000006b9510	csel	x24, x8, x27, eq
00000000006b9514	sub	x8, x29, #0xf0
00000000006b9518	cmp	x20, #0x0
00000000006b951c	csel	x22, x8, x20, eq
00000000006b9520	ldr	x8, [x21]
00000000006b9524	ldr	x8, [x8, #0x130]
00000000006b9528	mov	x0, x21
00000000006b952c	blr	x8
00000000006b9530	sxtw	x1, w0
00000000006b9534	mov	x0, x24
00000000006b9538	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEm
00000000006b953c	ldr	x8, [x21]
00000000006b9540	ldr	x8, [x8, #0x138]
00000000006b9544	mov	x0, x21
00000000006b9548	blr	x8
00000000006b954c	sxtw	x1, w0
00000000006b9550	mov	x0, x22
00000000006b9554	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEm
00000000006b9558	ldr	x8, [sp, #0x20]
00000000006b955c	cbz	x8, 0x6b95e0
00000000006b9560	ldr	x0, [x24]
00000000006b9564	sub	x8, x29, #0xd8
00000000006b9568	cmp	x27, #0x0
00000000006b956c	csel	x8, x8, x27, eq
00000000006b9570	ldr	x8, [x8, #0x8]
00000000006b9574	sub	x8, x8, x0
00000000006b9578	cmp	x8, #0x1
00000000006b957c	b.lt	0x6b95a0
00000000006b9580	lsr	x9, x8, #2
00000000006b9584	cmp	x8, #0x3
00000000006b9588	cset	w8, hi
00000000006b958c	sub	x8, x9, x8
00000000006b9590	lsl	x8, x8, #2
00000000006b9594	add	x2, x8, #0x4
00000000006b9598	mov	w1, #0xff
00000000006b959c	bl	0x8896a0 ; symbol stub for: _memset
00000000006b95a0	ldr	x0, [x22]
00000000006b95a4	sub	x8, x29, #0xf0
00000000006b95a8	cmp	x20, #0x0
00000000006b95ac	csel	x8, x8, x20, eq
00000000006b95b0	ldr	x8, [x8, #0x8]
00000000006b95b4	sub	x8, x8, x0
00000000006b95b8	cmp	x8, #0x1
00000000006b95bc	b.lt	0x6b95e0
00000000006b95c0	lsr	x9, x8, #2
00000000006b95c4	cmp	x8, #0x3
00000000006b95c8	cset	w8, hi
00000000006b95cc	sub	x8, x9, x8
00000000006b95d0	lsl	x8, x8, #2
00000000006b95d4	add	x2, x8, #0x4
00000000006b95d8	mov	w1, #0xff
00000000006b95dc	bl	0x8896a0 ; symbol stub for: _memset
00000000006b95e0	add	x0, sp, #0x148
00000000006b95e4	mov	w1, #-0x1
00000000006b95e8	bl	__ZN5ccSetC1Ei
00000000006b95ec	add	x0, sp, #0xf0
00000000006b95f0	mov	w1, #-0x1
00000000006b95f4	bl	__ZN5ccSetC1Ei
00000000006b95f8	ldr	x1, [sp, #0x20]
00000000006b95fc	cbz	x1, 0x6b9644
00000000006b9600	add	x0, sp, #0x148
00000000006b9604	bl	__ZN5ccSetaSERKS_
00000000006b9608	mov	x0, x21
00000000006b960c	mov	w1, #0x20
00000000006b9610	mov	w2, #0x10
00000000006b9614	mov	w3, #0x0
00000000006b9618	mov	x4, #0x0
00000000006b961c	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000006b9620	sub	x8, x29, #0xc0
00000000006b9624	ldr	x1, [sp, #0x20]
00000000006b9628	bl	__ZNK5ccAdj12JoiningBondsERK5ccSet
00000000006b962c	add	x0, sp, #0xf0
00000000006b9630	sub	x1, x29, #0xc0
00000000006b9634	bl	__ZN5ccSetaSERKS_
00000000006b9638	sub	x0, x29, #0xc0
00000000006b963c	bl	__ZN5ccSetD1Ev
00000000006b9640	b	0x6b967c
00000000006b9644	ldr	x8, [x21]
00000000006b9648	ldr	x8, [x8, #0x130]
00000000006b964c	mov	x0, x21
00000000006b9650	blr	x8
00000000006b9654	mov	x1, x0
00000000006b9658	add	x0, sp, #0x148
00000000006b965c	bl	__ZN5ccSet4FillEi
00000000006b9660	ldr	x8, [x21]
00000000006b9664	ldr	x8, [x8, #0x138]
00000000006b9668	mov	x0, x21
00000000006b966c	blr	x8
00000000006b9670	mov	x1, x0
00000000006b9674	add	x0, sp, #0xf0
00000000006b9678	bl	__ZN5ccSet4FillEi
00000000006b967c	ldr	w8, [sp, #0x198]
00000000006b9680	cmn	w8, #0x1
00000000006b9684	b.eq	0x6b9d70
00000000006b9688	fmov	d8, #1.00000000
00000000006b968c	ldr	w8, [sp, #0x8]
00000000006b9690	cbz	w8, 0x6b96cc
00000000006b9694	ldr	x8, [x19]
00000000006b9698	ldr	x8, [x8, #0xc0]
00000000006b969c	mov	x0, x19
00000000006b96a0	mov	x1, #0x0
00000000006b96a4	mov	w2, #0x0
00000000006b96a8	blr	x8
00000000006b96ac	fmov	d8, d0
00000000006b96b0	ldr	x8, [x21]
00000000006b96b4	ldr	x8, [x8, #0xc0]
00000000006b96b8	add	x1, sp, #0xf0
00000000006b96bc	mov	x0, x21
00000000006b96c0	mov	w2, #0x0
00000000006b96c4	blr	x8
00000000006b96c8	fdiv	d8, d8, d0
00000000006b96cc	str	x22, [sp, #0x10]
00000000006b96d0	ldr	w20, [x19, #0x30]
00000000006b96d4	ldr	w22, [x21, #0x30]
00000000006b96d8	ldr	x8, [x19]
00000000006b96dc	ldr	x8, [x8, #0x128]
00000000006b96e0	mov	x0, x19
00000000006b96e4	blr	x8
00000000006b96e8	ands	w8, w22, #0x100
00000000006b96ec	cset	w9, ne
00000000006b96f0	ubfx	w10, w20, #8, #1
00000000006b96f4	orr	w11, w0, w10
00000000006b96f8	cmp	w11, #0x1
00000000006b96fc	b.ne	0x6b9718
00000000006b9700	eor	w9, w10, w9
00000000006b9704	cbz	w9, 0x6b9718
00000000006b9708	ldr	w9, [x19, #0x30]
00000000006b970c	and	w9, w9, #0xfffffeff
00000000006b9710	orr	w8, w9, w8
00000000006b9714	str	w8, [x19, #0x30]
00000000006b9718	ldr	x8, [x19]
00000000006b971c	ldr	x8, [x8, #0x130]
00000000006b9720	mov	x0, x19
00000000006b9724	blr	x8
00000000006b9728	mov	x27, x0
00000000006b972c	cmp	w0, #0x1
00000000006b9730	b.lt	0x6b97bc
00000000006b9734	mov	w20, #0x0
00000000006b9738	mov	w22, #0x0
00000000006b973c	mov	w25, #0x0
00000000006b9740	ldr	x8, [x19]
00000000006b9744	ldr	x8, [x8, #0x190]
00000000006b9748	mov	x0, x19
00000000006b974c	mov	x1, x20
00000000006b9750	blr	x8
00000000006b9754	ldr	w8, [x0, #0x40]
00000000006b9758	cmp	w8, #0x3
00000000006b975c	b.eq	0x6b978c
00000000006b9760	cmp	w8, #0x4
00000000006b9764	b.ne	0x6b97ac
00000000006b9768	ldr	x8, [x19]
00000000006b976c	ldr	x8, [x8, #0x190]
00000000006b9770	mov	x0, x19
00000000006b9774	mov	x1, x20
00000000006b9778	blr	x8
00000000006b977c	ldr	w8, [x0, #0x44]
00000000006b9780	cmp	w22, w8
00000000006b9784	csel	w22, w22, w8, gt
00000000006b9788	b	0x6b97ac
00000000006b978c	ldr	x8, [x19]
00000000006b9790	ldr	x8, [x8, #0x190]
00000000006b9794	mov	x0, x19
00000000006b9798	mov	x1, x20
00000000006b979c	blr	x8
00000000006b97a0	ldr	w8, [x0, #0x44]
00000000006b97a4	cmp	w25, w8
00000000006b97a8	csel	w25, w25, w8, gt
00000000006b97ac	add	w20, w20, #0x1
00000000006b97b0	cmp	w27, w20
00000000006b97b4	b.ne	0x6b9740
00000000006b97b8	b	0x6b97c4
00000000006b97bc	mov	w25, #0x0
00000000006b97c0	mov	w22, #0x0
00000000006b97c4	stp	xzr, xzr, [sp, #0xd8]
00000000006b97c8	str	xzr, [sp, #0xe8]
00000000006b97cc	ldr	x8, [sp, #0x20]
00000000006b97d0	cbz	x8, 0x6b97f0
00000000006b97d4	ldr	x8, [x21]
00000000006b97d8	ldr	x8, [x8, #0x130]
00000000006b97dc	mov	x0, x21
00000000006b97e0	blr	x8
00000000006b97e4	sxtw	x1, w0
00000000006b97e8	add	x0, sp, #0xd8
00000000006b97ec	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEm
00000000006b97f0	sub	x0, x29, #0xc0
00000000006b97f4	mov	w1, #-0x1
00000000006b97f8	bl	__ZN5ccSetC1Ei
00000000006b97fc	add	x0, sp, #0x80
00000000006b9800	mov	w1, #-0x1
00000000006b9804	bl	__ZN5ccSetC1Ei
00000000006b9808	str	w22, [sp, #0xc]
00000000006b980c	add	x0, sp, #0x148
00000000006b9810	mov	w1, #-0x1
00000000006b9814	bl	__ZNK5ccSet7NextMemEi
00000000006b9818	mov	x28, x0
00000000006b981c	mov	w22, #0x0
00000000006b9820	cmn	w28, #0x1
00000000006b9824	b.eq	0x6b9990
00000000006b9828	ldr	x8, [x21]
00000000006b982c	ldr	x8, [x8, #0x190]
00000000006b9830	mov	x0, x21
00000000006b9834	mov	x1, x28
00000000006b9838	blr	x8
00000000006b983c	mov	x20, x0
00000000006b9840	ldr	w8, [sp, #0x1c]
00000000006b9844	cmp	w8, #0x1
00000000006b9848	b.ne	0x6b986c
00000000006b984c	mov	x0, x19
00000000006b9850	mov	x1, x20
00000000006b9854	bl	__ZN10ccMolecule9AddAnAtomEP6ccAtom
00000000006b9858	mov	x26, x0
00000000006b985c	sxtw	x8, w28
00000000006b9860	ldr	x9, [x21, #0xe0]
00000000006b9864	str	xzr, [x9, w28, sxtw #3]
00000000006b9868	b	0x6b9894
00000000006b986c	ldr	x8, [x20]
00000000006b9870	ldr	x8, [x8, #0x20]
; ... (truncated 421 instructions)
```

### `ccMolecule::RemapAb(std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<int, std::__1::allocator<int>> const*, bool)`

- **符号原名**：`__ZN10ccMolecule7RemapAbERKNSt3__16vectorIiNS0_9allocatorIiEEEEPS5_b`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：594 行

```asm
00000000006b8874	sub	sp, sp, #0x110
00000000006b8878	stp	x28, x27, [sp, #0xb0]
00000000006b887c	stp	x26, x25, [sp, #0xc0]
00000000006b8880	stp	x24, x23, [sp, #0xd0]
00000000006b8884	stp	x22, x21, [sp, #0xe0]
00000000006b8888	stp	x20, x19, [sp, #0xf0]
00000000006b888c	stp	x29, x30, [sp, #0x100]
00000000006b8890	add	x29, sp, #0x100
00000000006b8894	mov	x24, x3
00000000006b8898	mov	x19, x2
00000000006b889c	mov	x20, x1
00000000006b88a0	mov	x21, x0
00000000006b88a4	ldr	x8, [x0]
00000000006b88a8	ldr	x8, [x8, #0x130]
00000000006b88ac	blr	x8
00000000006b88b0	cbz	w0, 0x6b90a0
00000000006b88b4	ldr	x8, [x21]
00000000006b88b8	ldr	x8, [x8, #0x138]
00000000006b88bc	mov	x0, x21
00000000006b88c0	blr	x8
00000000006b88c4	stp	xzr, xzr, [x29, #-0x70]
00000000006b88c8	stur	xzr, [x29, #-0x60]
00000000006b88cc	cbz	x19, 0x6b8914
00000000006b88d0	ldp	x8, x9, [x19]
00000000006b88d4	cmp	x8, x9
00000000006b88d8	b.eq	0x6b895c
00000000006b88dc	mov	w23, #0x0
00000000006b88e0	add	x10, sp, #0x8
00000000006b88e4	ldr	w11, [x8]
00000000006b88e8	cmn	w11, #0x1
00000000006b88ec	b.eq	0x6b8904
00000000006b88f0	add	w12, w23, #0x1
00000000006b88f4	str	w12, [sp, #0x8]
00000000006b88f8	cmp	w12, w11
00000000006b88fc	csel	x11, x8, x10, lt
00000000006b8900	ldr	w23, [x11]
00000000006b8904	add	x8, x8, #0x4
00000000006b8908	cmp	x8, x9
00000000006b890c	b.ne	0x6b88e4
00000000006b8910	b	0x6b8960
00000000006b8914	mov	x23, x0
00000000006b8918	ldr	x8, [x21]
00000000006b891c	ldr	x8, [x8, #0x138]
00000000006b8920	mov	x0, x21
00000000006b8924	blr	x8
00000000006b8928	sxtw	x1, w0
00000000006b892c	sub	x0, x29, #0x70
00000000006b8930	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEm
00000000006b8934	ldp	x8, x9, [x29, #-0x70]
00000000006b8938	cmp	x8, x9
00000000006b893c	b.eq	0x6b8954
00000000006b8940	mov	w10, #0x0
00000000006b8944	str	w10, [x8], #0x4
00000000006b8948	add	w10, w10, #0x1
00000000006b894c	cmp	x8, x9
00000000006b8950	b.ne	0x6b8944
00000000006b8954	sub	x22, x29, #0x70
00000000006b8958	b	0x6b8964
00000000006b895c	mov	w23, #0x0
00000000006b8960	mov	x22, x19
00000000006b8964	ldr	x8, [x21]
00000000006b8968	ldr	x8, [x8, #0x130]
00000000006b896c	mov	x0, x21
00000000006b8970	blr	x8
00000000006b8974	sxtw	x1, w0
00000000006b8978	str	xzr, [sp, #0x8]
00000000006b897c	add	x0, sp, #0x78
00000000006b8980	add	x2, sp, #0x8
00000000006b8984	bl	__ZNSt3__16vectorIP6ccAtomNS_9allocatorIS2_EEEC2EmRKS2_
00000000006b8988	ldr	x8, [x21]
00000000006b898c	ldr	x8, [x8, #0x138]
00000000006b8990	mov	x0, x21
00000000006b8994	blr	x8
00000000006b8998	sxtw	x1, w0
00000000006b899c	str	xzr, [sp, #0x8]
00000000006b89a0	add	x0, sp, #0x60
00000000006b89a4	add	x2, sp, #0x8
00000000006b89a8	bl	__ZNSt3__16vectorIP6ccBondNS_9allocatorIS2_EEEC2EmRKS2_
00000000006b89ac	cbz	w24, 0x6b8ccc
00000000006b89b0	mov	w24, #0x0
00000000006b89b4	adrp	x26, 777 ; 0x9c1000
00000000006b89b8	add	x26, x26, #0x6b8
00000000006b89bc	ldr	x8, [x21]
00000000006b89c0	ldr	x8, [x8, #0x130]
00000000006b89c4	mov	x0, x21
00000000006b89c8	blr	x8
00000000006b89cc	cmp	w24, w0
00000000006b89d0	b.ge	0x6b8b88
00000000006b89d4	ldr	x8, [x21]
00000000006b89d8	ldr	x8, [x8, #0x190]
00000000006b89dc	mov	x0, x21
00000000006b89e0	mov	x1, x24
00000000006b89e4	blr	x8
00000000006b89e8	mov	x27, x0
00000000006b89ec	cbz	x0, 0x6b8b80
00000000006b89f0	ldr	w8, [x27, #0x48]
00000000006b89f4	ubfx	w25, w8, #11, #3
00000000006b89f8	sub	w8, w25, #0x3
00000000006b89fc	cmn	w8, #0x2
00000000006b8a00	b.lo	0x6b8b80
00000000006b8a04	mov	x0, x21
00000000006b8a08	bl	__ZNK10ccMolecule9GetStereoEv
00000000006b8a0c	add	x0, x0, #0x38
00000000006b8a10	mov	x1, x24
00000000006b8a14	bl	__ZNK5ccSet5IsMemEi
00000000006b8a18	tbz	w0, #0x0, 0x6b8a98
00000000006b8a1c	mov	x0, x21
00000000006b8a20	mov	w1, #0x20
00000000006b8a24	mov	w2, #0x10
00000000006b8a28	mov	w3, #0x2
00000000006b8a2c	mov	x4, #0x0
00000000006b8a30	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000006b8a34	mov	x0, x21
00000000006b8a38	mov	x1, x24
00000000006b8a3c	mov	w2, #0x1
00000000006b8a40	bl	__Z18GetTetModelForAtomRK10ccMoleculei12ccStereoCode
00000000006b8a44	mov	x28, x0
00000000006b8a48	cbz	x0, 0x6b8aa8
00000000006b8a4c	mov	x0, x28
00000000006b8a50	adrp	x1, 777 ; 0x9c1000
00000000006b8a54	add	x1, x1, #0x5b8
00000000006b8a58	mov	x2, x26
00000000006b8a5c	mov	x3, #0x0
00000000006b8a60	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000006b8a64	cbz	x0, 0x6b8a74
00000000006b8a68	ldr	w8, [x28, #0x10]
00000000006b8a6c	cmn	w8, #0x1
00000000006b8a70	b.eq	0x6b8b70
00000000006b8a74	mov	x0, x28
00000000006b8a78	adrp	x1, 777 ; 0x9c1000
00000000006b8a7c	add	x1, x1, #0x5b8
00000000006b8a80	mov	x2, x26
00000000006b8a84	mov	x3, #0x0
00000000006b8a88	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000006b8a8c	cbz	x0, 0x6b8aa8
00000000006b8a90	ldr	w8, [x28, #0x8]
00000000006b8a94	b	0x6b8ad8
00000000006b8a98	ldr	w8, [x27, #0x48]
00000000006b8a9c	and	w8, w8, #0xffffc7ff
00000000006b8aa0	str	w8, [x27, #0x48]
00000000006b8aa4	b	0x6b8b80
00000000006b8aa8	ldr	w8, [x28, #0x8]
00000000006b8aac	cmn	w8, #0x1
00000000006b8ab0	b.ne	0x6b8ac0
00000000006b8ab4	ldr	w9, [x28, #0xc]
00000000006b8ab8	cmn	w9, #0x1
00000000006b8abc	b.eq	0x6b8b70
00000000006b8ac0	ldr	w9, [x28, #0x10]
00000000006b8ac4	cmn	w9, #0x1
00000000006b8ac8	b.ne	0x6b8ad8
00000000006b8acc	ldr	w9, [x28, #0x14]
00000000006b8ad0	cmn	w9, #0x1
00000000006b8ad4	b.eq	0x6b8b70
00000000006b8ad8	cmn	w8, #0x1
00000000006b8adc	b.eq	0x6b8aec
00000000006b8ae0	ldr	x9, [x20]
00000000006b8ae4	ldr	w8, [x9, w8, sxtw #2]
00000000006b8ae8	str	w8, [x28, #0x8]
00000000006b8aec	ldrsw	x8, [x28, #0xc]
00000000006b8af0	cmn	w8, #0x1
00000000006b8af4	b.eq	0x6b8b04
00000000006b8af8	ldr	x9, [x20]
00000000006b8afc	ldr	w8, [x9, x8, lsl #2]
00000000006b8b00	str	w8, [x28, #0xc]
00000000006b8b04	ldrsw	x8, [x28, #0x10]
00000000006b8b08	cmn	w8, #0x1
00000000006b8b0c	b.eq	0x6b8b1c
00000000006b8b10	ldr	x9, [x20]
00000000006b8b14	ldr	w8, [x9, x8, lsl #2]
00000000006b8b18	str	w8, [x28, #0x10]
00000000006b8b1c	ldrsw	x8, [x28, #0x14]
00000000006b8b20	cmn	w8, #0x1
00000000006b8b24	b.eq	0x6b8b34
00000000006b8b28	ldr	x9, [x20]
00000000006b8b2c	ldr	w8, [x9, x8, lsl #2]
00000000006b8b30	str	w8, [x28, #0x14]
00000000006b8b34	ldr	x8, [x28]
00000000006b8b38	ldr	x8, [x8, #0x20]
00000000006b8b3c	mov	x0, x28
00000000006b8b40	blr	x8
00000000006b8b44	ldr	w8, [x28, #0x20]
00000000006b8b48	cmp	w8, #0x1
00000000006b8b4c	b.eq	0x6b8b70
00000000006b8b50	cmp	w25, #0x1
00000000006b8b54	mov	w8, #0x800
00000000006b8b58	mov	w9, #0x1000
00000000006b8b5c	csel	w8, w9, w8, eq
00000000006b8b60	ldr	w9, [x27, #0x48]
00000000006b8b64	and	w9, w9, #0xffffc7ff
00000000006b8b68	orr	w8, w9, w8
00000000006b8b6c	str	w8, [x27, #0x48]
00000000006b8b70	ldr	x8, [x28]
00000000006b8b74	ldr	x8, [x8, #0x8]
00000000006b8b78	mov	x0, x28
00000000006b8b7c	blr	x8
00000000006b8b80	add	w24, w24, #0x1
00000000006b8b84	b	0x6b89bc
00000000006b8b88	mov	w24, #0x0
00000000006b8b8c	mov	w26, #0x1000
00000000006b8b90	mov	w27, #0x2000
00000000006b8b94	ldr	x8, [x21]
00000000006b8b98	ldr	x8, [x8, #0x138]
00000000006b8b9c	mov	x0, x21
00000000006b8ba0	blr	x8
00000000006b8ba4	cmp	w24, w0
00000000006b8ba8	b.ge	0x6b8ccc
00000000006b8bac	ldr	x8, [x21]
00000000006b8bb0	ldr	x8, [x8, #0x1a0]
00000000006b8bb4	mov	x0, x21
00000000006b8bb8	mov	x1, x24
00000000006b8bbc	blr	x8
00000000006b8bc0	mov	x25, x0
00000000006b8bc4	cbz	x0, 0x6b8cc4
00000000006b8bc8	ldr	w8, [x25, #0x28]
00000000006b8bcc	ubfx	w28, w8, #12, #3
00000000006b8bd0	sub	w8, w28, #0x3
00000000006b8bd4	cmn	w8, #0x2
00000000006b8bd8	b.lo	0x6b8cc4
00000000006b8bdc	mov	x0, x21
00000000006b8be0	bl	__ZNK10ccMolecule9GetStereoEv
00000000006b8be4	add	x0, x0, #0x1c8
00000000006b8be8	mov	x1, x24
00000000006b8bec	bl	__ZNK5ccSet5IsMemEi
00000000006b8bf0	tbz	w0, #0x0, 0x6b8c60
00000000006b8bf4	mov	x0, x21
00000000006b8bf8	mov	w1, #0x20
00000000006b8bfc	mov	w2, #0x10
00000000006b8c00	mov	w3, #0x2
00000000006b8c04	mov	x4, #0x0
00000000006b8c08	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000006b8c0c	add	x0, sp, #0x8
00000000006b8c10	mov	x1, x21
00000000006b8c14	mov	x2, x24
00000000006b8c18	mov	w3, #0x1
00000000006b8c1c	bl	__ZN12ccStereo_sp2C1ERK10ccMoleculei12ccStereoCode
00000000006b8c20	ldrsw	x8, [sp, #0x18]
00000000006b8c24	cmn	w8, #0x1
00000000006b8c28	b.eq	0x6b8cbc
00000000006b8c2c	ldrsw	x9, [sp, #0x10]
00000000006b8c30	cmn	w9, #0x1
00000000006b8c34	b.eq	0x6b8c44
00000000006b8c38	ldr	x10, [x20]
00000000006b8c3c	ldr	w9, [x10, x9, lsl #2]
00000000006b8c40	str	w9, [sp, #0x10]
00000000006b8c44	ldrsw	x10, [sp, #0x14]
00000000006b8c48	cmn	w10, #0x1
00000000006b8c4c	b.eq	0x6b8c70
00000000006b8c50	ldr	x9, [x20]
00000000006b8c54	ldr	w10, [x9, x10, lsl #2]
00000000006b8c58	str	w10, [sp, #0x14]
; ... (truncated 344 instructions)
```

### `ccMolecule::Validate(unsigned int, ccErr**, ccErr**, bool*) const`

- **符号原名**：`__ZNK10ccMolecule8ValidateEjPP5ccErrS2_Pb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：560 行

```asm
00000000006b1570	sub	sp, sp, #0xf0
00000000006b1574	stp	x28, x27, [sp, #0x90]
00000000006b1578	stp	x26, x25, [sp, #0xa0]
00000000006b157c	stp	x24, x23, [sp, #0xb0]
00000000006b1580	stp	x22, x21, [sp, #0xc0]
00000000006b1584	stp	x20, x19, [sp, #0xd0]
00000000006b1588	stp	x29, x30, [sp, #0xe0]
00000000006b158c	add	x29, sp, #0xe0
00000000006b1590	str	w1, [sp, #0x3c]
00000000006b1594	ldrb	w8, [x0, #0x31]
00000000006b1598	tbnz	w8, #0x1, 0x6b1bd4
00000000006b159c	mov	x24, x4
00000000006b15a0	mov	x25, x3
00000000006b15a4	mov	x22, x2
00000000006b15a8	mov	x19, x0
00000000006b15ac	mov	w1, #0x0
00000000006b15b0	mov	x2, #0x0
00000000006b15b4	mov	w3, #0x10
00000000006b15b8	mov	x4, #0x0
00000000006b15bc	bl	__ZNK20ccMoleculeOrReaction8ValidateEjPP5ccErrS2_Pb
00000000006b15c0	mov	w20, #0x0
00000000006b15c4	cbz	w0, 0x6b1cfc
00000000006b15c8	ldr	x8, [x19, #0x58]
00000000006b15cc	stp	x22, x8, [sp, #0x28]
00000000006b15d0	bl	__Z6ccGlobv
00000000006b15d4	bl	__ZNK9ccGlobals14NonInteractiveEv
00000000006b15d8	str	w0, [sp, #0x50]
00000000006b15dc	mov	w21, #0x0
00000000006b15e0	ldr	w9, [sp, #0x3c]
00000000006b15e4	ands	w10, w9, #0x8
00000000006b15e8	cset	w8, eq
00000000006b15ec	str	w8, [sp, #0x24]
00000000006b15f0	lsr	w8, w10, #3
00000000006b15f4	str	w9, [sp, #0x58]
00000000006b15f8	str	x19, [sp, #0x60]
00000000006b15fc	strb	w8, [sp, #0x68]
00000000006b1600	add	x8, sp, #0x58
00000000006b1604	add	x26, x8, #0x18
00000000006b1608	add	x8, x8, #0x28
00000000006b160c	cmp	x24, #0x0
00000000006b1610	csel	x8, x8, x24, eq
00000000006b1614	stp	xzr, x8, [sp, #0x70]
00000000006b1618	lsr	w9, w9, #3
00000000006b161c	and	w9, w9, #0x2
00000000006b1620	strb	wzr, [sp, #0x80]
00000000006b1624	strb	wzr, [x8]
00000000006b1628	str	w10, [sp, #0x38]
00000000006b162c	orr	w8, w9, w10, lsr #3
00000000006b1630	str	w8, [sp, #0x4c]
00000000006b1634	str	x26, [sp, #0x40]
00000000006b1638	ldr	w22, [x19, #0x30]
00000000006b163c	cmp	w22, #0x10, lsl #12
00000000006b1640	b.hs	0x6b1780
00000000006b1644	mov	x0, x19
00000000006b1648	mov	x1, x26
00000000006b164c	mov	x2, x25
00000000006b1650	ldr	w3, [sp, #0x4c]
00000000006b1654	mov	x4, x24
00000000006b1658	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000006b165c	cbz	x0, 0x6b1bdc
00000000006b1660	mov	x28, #0x0
00000000006b1664	mov	w27, #0x0
00000000006b1668	mov	w22, #0x38
00000000006b166c	ldr	x8, [x19]
00000000006b1670	ldr	x8, [x8, #0x130]
00000000006b1674	mov	x0, x19
00000000006b1678	blr	x8
00000000006b167c	cmp	x28, w0, sxtw
00000000006b1680	b.ge	0x6b198c
00000000006b1684	ldr	x8, [x19]
00000000006b1688	ldr	x8, [x8, #0x198]
00000000006b168c	mov	x0, x19
00000000006b1690	mov	x1, x28
00000000006b1694	blr	x8
00000000006b1698	cbz	x0, 0x6b1778
00000000006b169c	ldr	x8, [x19]
00000000006b16a0	ldr	x8, [x8, #0x198]
00000000006b16a4	mov	x0, x19
00000000006b16a8	mov	x1, x28
00000000006b16ac	blr	x8
00000000006b16b0	ldr	x8, [x0]
00000000006b16b4	ldr	x8, [x8, #0x68]
00000000006b16b8	add	x1, sp, #0x58
00000000006b16bc	mov	x2, x28
00000000006b16c0	blr	x8
00000000006b16c4	mov	x27, x0
00000000006b16c8	ldr	x8, [sp, #0x70]
00000000006b16cc	cbnz	x8, 0x6b18d8
00000000006b16d0	mov	x0, x19
00000000006b16d4	mov	w1, #0x20
00000000006b16d8	mov	w2, #0x10
00000000006b16dc	mov	w3, #0x0
00000000006b16e0	mov	x4, #0x0
00000000006b16e4	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000006b16e8	mov	x20, x0
00000000006b16ec	ldrsw	x8, [x0, #0x20]
00000000006b16f0	cmp	x28, x8
00000000006b16f4	b.ge	0x6b1778
00000000006b16f8	ldr	x9, [x20, #0x38]
00000000006b16fc	mul	x8, x28, x22
00000000006b1700	ldr	w8, [x9, x8]
00000000006b1704	cmp	w8, #0x1
00000000006b1708	b.lt	0x6b1778
00000000006b170c	str	w21, [sp, #0x54]
00000000006b1710	mov	x26, x25
00000000006b1714	mov	w10, #0x38
00000000006b1718	mov	x22, #0x0
00000000006b171c	madd	x9, x28, x10, x9
00000000006b1720	add	x9, x9, #0x28
00000000006b1724	mov	w10, #0x1
00000000006b1728	add	x11, x22, #0x1
00000000006b172c	cmp	x11, x8
00000000006b1730	b.hs	0x6b1758
00000000006b1734	ldr	x12, [x9]
00000000006b1738	ldr	w13, [x12, x22, lsl #2]
00000000006b173c	mov	x25, x10
00000000006b1740	ldr	w14, [x12, x25, lsl #2]
00000000006b1744	cmp	w13, w14
00000000006b1748	b.eq	0x6b17c0
00000000006b174c	add	x25, x25, #0x1
00000000006b1750	cmp	x8, x25
00000000006b1754	b.ne	0x6b1740
00000000006b1758	add	x10, x10, #0x1
00000000006b175c	mov	x22, x11
00000000006b1760	cmp	x11, x8
00000000006b1764	b.ne	0x6b1728
00000000006b1768	mov	x25, x26
00000000006b176c	ldr	w21, [sp, #0x54]
00000000006b1770	ldr	x26, [sp, #0x40]
00000000006b1774	mov	w22, #0x38
00000000006b1778	add	x28, x28, #0x1
00000000006b177c	b	0x6b166c
00000000006b1780	mov	w0, #0x60
00000000006b1784	bl	0x889298 ; symbol stub for: __Znwm
00000000006b1788	mov	x20, x0
00000000006b178c	str	x22, [sp]
00000000006b1790	adrp	x1, 618 ; 0x91b000
00000000006b1794	add	x1, x1, #0x61c ; literal pool for: "Structure has unknown flags %ld"
00000000006b1798	bl	__ZN5ccErrC1EPKcz
00000000006b179c	mov	x0, x26
00000000006b17a0	mov	x1, x20
00000000006b17a4	bl	__Z6SetFREPP5ccErrS0_
00000000006b17a8	ldrb	w8, [sp, #0x68]
00000000006b17ac	cbz	w8, 0x6b1bdc
00000000006b17b0	ldrh	w8, [x19, #0x30]
00000000006b17b4	str	w8, [x19, #0x30]
00000000006b17b8	mov	w27, #0x1
00000000006b17bc	b	0x6b18d8
00000000006b17c0	mov	x21, x24
00000000006b17c4	mov	w0, #0x60
00000000006b17c8	bl	0x889298 ; symbol stub for: __Znwm
00000000006b17cc	mov	x23, x0
00000000006b17d0	and	x24, x28, #0xffffffff
00000000006b17d4	and	x22, x22, #0xffffffff
00000000006b17d8	and	x27, x25, #0xffffffff
00000000006b17dc	ldr	x8, [x20, #0x38]
00000000006b17e0	mov	w9, #0x38
00000000006b17e4	madd	x8, x24, x9, x8
00000000006b17e8	ldp	x8, x9, [x8, #0x28]
00000000006b17ec	ldr	w10, [x9, x22, lsl #2]
00000000006b17f0	ldr	w9, [x9, x27, lsl #2]
00000000006b17f4	ldr	w8, [x8, x22, lsl #2]
00000000006b17f8	stp	x28, x8, [sp, #0x10]
00000000006b17fc	stp	x10, x9, [sp]
00000000006b1800	mov	w1, #0x7e1
00000000006b1804	bl	__ZN5ccErrC1Eiz
00000000006b1808	str	x23, [sp, #0x70]
00000000006b180c	ldrb	w8, [sp, #0x68]
00000000006b1810	mov	x25, x26
00000000006b1814	cbz	w8, 0x6b1c24
00000000006b1818	ldr	x8, [x20, #0x38]
00000000006b181c	mov	w9, #0x38
00000000006b1820	madd	x8, x24, x9, x8
00000000006b1824	ldr	x8, [x8, #0x30]
00000000006b1828	ldr	w23, [x8, x22, lsl #2]
00000000006b182c	ldrsw	x20, [x8, x27, lsl #2]
00000000006b1830	ldr	x8, [x19]
00000000006b1834	ldr	x8, [x8, #0x1a8]
00000000006b1838	mov	x0, x19
00000000006b183c	mov	x1, x23
00000000006b1840	blr	x8
00000000006b1844	ldr	w22, [x0, #0x1c]
00000000006b1848	ldr	x8, [x19]
00000000006b184c	ldr	x8, [x8, #0x1a8]
00000000006b1850	mov	x0, x19
00000000006b1854	mov	x1, x20
00000000006b1858	blr	x8
00000000006b185c	mov	x24, x21
00000000006b1860	ldr	w21, [sp, #0x54]
00000000006b1864	ldr	x26, [sp, #0x40]
00000000006b1868	ldr	w8, [x0, #0x1c]
00000000006b186c	add	w22, w8, w22
00000000006b1870	cmp	w22, #0x4
00000000006b1874	b.gt	0x6b1890
00000000006b1878	ldr	x8, [x19]
00000000006b187c	ldr	x8, [x8, #0x1a0]
00000000006b1880	mov	x0, x19
00000000006b1884	mov	x1, x23
00000000006b1888	blr	x8
00000000006b188c	str	w22, [x0, #0x1c]
00000000006b1890	ldr	x8, [x19]
00000000006b1894	ldr	x8, [x8, #0x1a0]
00000000006b1898	mov	x0, x19
00000000006b189c	mov	x1, x20
00000000006b18a0	blr	x8
00000000006b18a4	cbz	x0, 0x6b18b4
00000000006b18a8	ldr	x8, [x0]
00000000006b18ac	ldr	x8, [x8, #0x8]
00000000006b18b0	blr	x8
00000000006b18b4	ldr	x8, [x19, #0xf8]
00000000006b18b8	str	xzr, [x8, x20, lsl #3]
00000000006b18bc	mov	x0, x19
00000000006b18c0	mov	x1, #0x0
00000000006b18c4	mov	x2, #0x0
00000000006b18c8	bl	__ZN10ccMolecule8CompressEPNSt3__16vectorIiNS0_9allocatorIiEEEES5_
00000000006b18cc	ldr	x8, [sp, #0x78]
00000000006b18d0	mov	w27, #0x1
00000000006b18d4	strb	w27, [x8]
00000000006b18d8	cbz	w27, 0x6b1be4
00000000006b18dc	cmp	w21, #0x1f5
00000000006b18e0	b.hs	0x6b1be4
00000000006b18e4	ldr	x8, [x19]
00000000006b18e8	ldr	x8, [x8, #0x28]
00000000006b18ec	mov	x0, x19
00000000006b18f0	blr	x8
00000000006b18f4	mov	x0, x25
00000000006b18f8	bl	__Z12FREisPointerPP5ccErr
00000000006b18fc	cbz	w0, 0x6b1910
00000000006b1900	ldr	x8, [x25]
00000000006b1904	cbz	x8, 0x6b1910
00000000006b1908	ldr	x20, [sp, #0x70]
00000000006b190c	b	0x6b191c
00000000006b1910	ldr	x20, [sp, #0x70]
00000000006b1914	ldr	w8, [sp, #0x50]
00000000006b1918	cbz	w8, 0x6b1934
00000000006b191c	cbz	x20, 0x6b1980
00000000006b1920	ldr	x8, [x20]
00000000006b1924	ldr	x8, [x8, #0x8]
00000000006b1928	mov	x0, x20
00000000006b192c	blr	x8
00000000006b1930	b	0x6b1980
00000000006b1934	mov	w0, #0x60
00000000006b1938	bl	0x889298 ; symbol stub for: __Znwm
00000000006b193c	mov	x23, x0
00000000006b1940	adrp	x1, 618 ; 0x91b000
00000000006b1944	add	x1, x1, #0x63c ; literal pool for: "Patched"
00000000006b1948	bl	__ZN5ccErrC1EPKcz
00000000006b194c	mov	x9, x23
00000000006b1950	mov	x8, x9
00000000006b1954	ldr	x9, [x9, #0x50]
; ... (truncated 310 instructions)
```

### `ccMolecule::ccMolecule(ccMolecule const&, ccSet const&, ccSet const*, std::__1::vector<int, std::__1::allocator<int>>*, std::__1::vector<int, std::__1::allocator<int>>*, std::__1::vector<int, std::__1::allocator<int>>*, std::__1::vector<int, std::__1::allocator<int>>*, bool)`

- **符号原名**：`__ZN10ccMoleculeC2ERKS_RK5ccSetPS3_PNSt3__16vectorIiNS6_9allocatorIiEEEESB_SB_SB_b`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：493 行

```asm
00000000006b50f0	sub	sp, sp, #0x110
00000000006b50f4	stp	x28, x27, [sp, #0xb0]
00000000006b50f8	stp	x26, x25, [sp, #0xc0]
00000000006b50fc	stp	x24, x23, [sp, #0xd0]
00000000006b5100	stp	x22, x21, [sp, #0xe0]
00000000006b5104	stp	x20, x19, [sp, #0xf0]
00000000006b5108	stp	x29, x30, [sp, #0x100]
00000000006b510c	add	x29, sp, #0x100
00000000006b5110	mov	x26, x7
00000000006b5114	mov	x27, x6
00000000006b5118	mov	x28, x5
00000000006b511c	mov	x20, x4
00000000006b5120	mov	x21, x3
00000000006b5124	mov	x22, x2
00000000006b5128	mov	x23, x1
00000000006b512c	mov	x19, x0
00000000006b5130	bl	__ZN20ccMoleculeOrReactionC2ERKS_
00000000006b5134	adrp	x8, 800 ; 0x9d5000
00000000006b5138	add	x8, x8, #0x9b8
00000000006b513c	str	x8, [x0]
00000000006b5140	movi.2d	v0, #0000000000000000
00000000006b5144	mov	x8, x0
00000000006b5148	str	q0, [x8, #0x90]!
00000000006b514c	stp	x8, x21, [sp, #0x8]
00000000006b5150	str	xzr, [x0, #0xd0]
00000000006b5154	stur	q0, [x0, #0x58]
00000000006b5158	stur	q0, [x0, #0x68]
00000000006b515c	stur	q0, [x0, #0x78]
00000000006b5160	strh	wzr, [x0, #0x88]
00000000006b5164	stp	q0, q0, [x0, #0xa0]
00000000006b5168	stur	q0, [x0, #0xbc]
00000000006b516c	ldr	w8, [x23, #0xd8]
00000000006b5170	str	w8, [x0, #0xd8]
00000000006b5174	mov	x8, x0
00000000006b5178	str	q0, [x8, #0xe0]!
00000000006b517c	str	x8, [sp]
00000000006b5180	strb	wzr, [x0, #0x110]
00000000006b5184	stp	q0, q0, [x0, #0xf0]
00000000006b5188	cbz	x21, 0x6b519c
00000000006b518c	add	x0, sp, #0x50
00000000006b5190	mov	x1, x21
00000000006b5194	bl	__ZN5ccSetC1ERKS_
00000000006b5198	b	0x6b51c0
00000000006b519c	mov	x0, x23
00000000006b51a0	mov	w1, #0x20
00000000006b51a4	mov	w2, #0x10
00000000006b51a8	mov	w3, #0x0
00000000006b51ac	mov	x4, #0x0
00000000006b51b0	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000006b51b4	add	x8, sp, #0x50
00000000006b51b8	mov	x1, x22
00000000006b51bc	bl	__ZNK5ccAdj12JoiningBondsERK5ccSet
00000000006b51c0	stp	xzr, xzr, [sp, #0x38]
00000000006b51c4	str	xzr, [sp, #0x48]
00000000006b51c8	stp	xzr, xzr, [sp, #0x20]
00000000006b51cc	str	xzr, [sp, #0x30]
00000000006b51d0	add	x21, sp, #0x38
00000000006b51d4	cmp	x20, #0x0
00000000006b51d8	csel	x25, x21, x20, eq
00000000006b51dc	add	x8, sp, #0x20
00000000006b51e0	cmp	x28, #0x0
00000000006b51e4	csel	x8, x8, x28, eq
00000000006b51e8	str	x8, [sp, #0x18]
00000000006b51ec	ldr	x8, [x23]
00000000006b51f0	ldr	x8, [x8, #0x130]
00000000006b51f4	mov	x0, x23
00000000006b51f8	blr	x8
00000000006b51fc	cmp	x20, #0x0
00000000006b5200	csel	x8, x21, x20, eq
00000000006b5204	ldr	x9, [x25]
00000000006b5208	str	x9, [x8, #0x8]
00000000006b520c	sxtw	x1, w0
00000000006b5210	adrp	x2, 693 ; 0x96a000
00000000006b5214	add	x2, x2, #0x2c
00000000006b5218	mov	x0, x25
00000000006b521c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEmRKi
00000000006b5220	ldr	x8, [x23]
00000000006b5224	ldr	x8, [x8, #0x138]
00000000006b5228	mov	x0, x23
00000000006b522c	blr	x8
00000000006b5230	add	x8, sp, #0x20
00000000006b5234	cmp	x28, #0x0
00000000006b5238	csel	x8, x8, x28, eq
00000000006b523c	ldr	x10, [sp, #0x18]
00000000006b5240	ldr	x9, [x10]
00000000006b5244	str	x9, [x8, #0x8]
00000000006b5248	sxtw	x1, w0
00000000006b524c	adrp	x2, 693 ; 0x96a000
00000000006b5250	add	x2, x2, #0x2c
00000000006b5254	mov	x0, x10
00000000006b5258	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEmRKi
00000000006b525c	cbz	x27, 0x6b5290
00000000006b5260	ldr	w0, [x22, #0x54]
00000000006b5264	tbz	w0, #0x1f, 0x6b5274
00000000006b5268	mov	x0, x22
00000000006b526c	bl	__ZNK5ccSet14CountTotalBitsEv
00000000006b5270	str	w0, [x22, #0x54]
00000000006b5274	ldr	x8, [x27]
00000000006b5278	str	x8, [x27, #0x8]
00000000006b527c	sxtw	x1, w0
00000000006b5280	adrp	x2, 693 ; 0x96a000
00000000006b5284	add	x2, x2, #0x2c
00000000006b5288	mov	x0, x27
00000000006b528c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEmRKi
00000000006b5290	cbz	x26, 0x6b52c4
00000000006b5294	ldr	w0, [sp, #0xa4]
00000000006b5298	tbz	w0, #0x1f, 0x6b52a8
00000000006b529c	add	x0, sp, #0x50
00000000006b52a0	bl	__ZNK5ccSet14CountTotalBitsEv
00000000006b52a4	str	w0, [sp, #0xa4]
00000000006b52a8	ldr	x8, [x26]
00000000006b52ac	str	x8, [x26, #0x8]
00000000006b52b0	sxtw	x1, w0
00000000006b52b4	adrp	x2, 693 ; 0x96a000
00000000006b52b8	add	x2, x2, #0x2c
00000000006b52bc	mov	x0, x26
00000000006b52c0	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEmRKi
00000000006b52c4	mov	x0, x22
00000000006b52c8	mov	w1, #-0x1
00000000006b52cc	bl	__ZNK5ccSet7NextMemEi
00000000006b52d0	mov	x20, x0
00000000006b52d4	ldrb	w24, [x29, #0x10]
00000000006b52d8	cmn	w20, #0x1
00000000006b52dc	b.eq	0x6b534c
00000000006b52e0	ldr	x8, [x23]
00000000006b52e4	ldr	x8, [x8, #0x198]
00000000006b52e8	mov	x0, x23
00000000006b52ec	mov	x1, x20
00000000006b52f0	blr	x8
00000000006b52f4	mov	x1, x0
00000000006b52f8	cbz	w24, 0x6b5308
00000000006b52fc	ldr	x8, [x23, #0xe0]
00000000006b5300	str	xzr, [x8, w20, sxtw #3]
00000000006b5304	b	0x6b531c
00000000006b5308	ldr	x8, [x1]
00000000006b530c	ldr	x8, [x8, #0x20]
00000000006b5310	mov	x0, x1
00000000006b5314	blr	x8
00000000006b5318	mov	x1, x0
00000000006b531c	mov	x0, x19
00000000006b5320	bl	__ZN10ccMolecule9AddAnAtomEP6ccAtom
00000000006b5324	ldr	x8, [x25]
00000000006b5328	str	w0, [x8, w20, sxtw #2]
00000000006b532c	cbz	x27, 0x6b5338
00000000006b5330	ldr	x8, [x27]
00000000006b5334	str	w20, [x8, w0, sxtw #2]
00000000006b5338	mov	x0, x22
00000000006b533c	mov	x1, x20
00000000006b5340	bl	__ZNK5ccSet7NextMemEi
00000000006b5344	mov	x20, x0
00000000006b5348	b	0x6b52d8
00000000006b534c	mov	x0, x22
00000000006b5350	mov	w1, #-0x1
00000000006b5354	bl	__ZNK5ccSet7NextMemEi
00000000006b5358	mov	x27, x0
00000000006b535c	cmn	w27, #0x1
00000000006b5360	b.eq	0x6b5478
00000000006b5364	ldr	x8, [x25]
00000000006b5368	ldr	w20, [x8, w27, sxtw #2]
00000000006b536c	ldr	x8, [x19]
00000000006b5370	ldr	x8, [x8, #0x190]
00000000006b5374	mov	x0, x19
00000000006b5378	mov	x1, x20
00000000006b537c	blr	x8
00000000006b5380	cbz	x0, 0x6b5464
00000000006b5384	ldr	x8, [x19]
00000000006b5388	ldr	x8, [x8, #0x190]
00000000006b538c	mov	x0, x19
00000000006b5390	mov	x1, x20
00000000006b5394	blr	x8
00000000006b5398	ldr	w8, [x0, #0x48]
00000000006b539c	ubfx	w8, w8, #11, #3
00000000006b53a0	sub	w8, w8, #0x1
00000000006b53a4	cmp	w8, #0x1
00000000006b53a8	b.hi	0x6b5464
00000000006b53ac	ldr	x8, [x19]
00000000006b53b0	ldr	x8, [x8, #0x190]
00000000006b53b4	mov	x0, x19
00000000006b53b8	mov	x1, x20
00000000006b53bc	blr	x8
00000000006b53c0	mov	x20, x0
00000000006b53c4	ldr	w8, [x0, #0x48]
00000000006b53c8	ubfx	w21, w8, #11, #3
00000000006b53cc	mov	x0, x23
00000000006b53d0	mov	x1, x27
00000000006b53d4	mov	x2, x21
00000000006b53d8	bl	__Z18GetTetModelForAtomRK10ccMoleculei12ccStereoCode
00000000006b53dc	mov	x28, x0
00000000006b53e0	mov	w8, #0x0
00000000006b53e4	mov	w9, #0x8
00000000006b53e8	ldrsw	x10, [x28, x9]
00000000006b53ec	cmn	w10, #0x1
00000000006b53f0	b.eq	0x6b5400
00000000006b53f4	ldr	x11, [x25]
00000000006b53f8	ldr	w10, [x11, x10, lsl #2]
00000000006b53fc	str	w10, [x28, x9]
00000000006b5400	cmn	w10, #0x1
00000000006b5404	cinc	w8, w8, eq
00000000006b5408	add	x9, x9, #0x4
00000000006b540c	cmp	x9, #0x18
00000000006b5410	b.ne	0x6b53e8
00000000006b5414	cmp	w8, #0x2
00000000006b5418	b.hs	0x6b5448
00000000006b541c	ldr	x8, [x28]
00000000006b5420	ldr	x8, [x8, #0x20]
00000000006b5424	mov	x0, x28
00000000006b5428	blr	x8
00000000006b542c	ldr	w8, [x28, #0x20]
00000000006b5430	cmp	w8, w21
00000000006b5434	b.eq	0x6b5454
00000000006b5438	ldr	w9, [x20, #0x48]
00000000006b543c	and	w9, w9, #0xffffc7ff
00000000006b5440	orr	w8, w9, w8, lsl #11
00000000006b5444	b	0x6b5450
00000000006b5448	ldr	w8, [x20, #0x48]
00000000006b544c	and	w8, w8, #0xffffc7ff
00000000006b5450	str	w8, [x20, #0x48]
00000000006b5454	ldr	x8, [x28]
00000000006b5458	ldr	x8, [x8, #0x8]
00000000006b545c	mov	x0, x28
00000000006b5460	blr	x8
00000000006b5464	mov	x0, x22
00000000006b5468	mov	x1, x27
00000000006b546c	bl	__ZNK5ccSet7NextMemEi
00000000006b5470	mov	x27, x0
00000000006b5474	b	0x6b535c
00000000006b5478	add	x0, sp, #0x50
00000000006b547c	mov	w1, #-0x1
00000000006b5480	bl	__ZNK5ccSet7NextMemEi
00000000006b5484	mov	x27, x0
00000000006b5488	cmn	w27, #0x1
00000000006b548c	b.eq	0x6b55ec
00000000006b5490	ldr	x8, [x23]
00000000006b5494	ldr	x8, [x8, #0x1a8]
00000000006b5498	mov	x0, x23
00000000006b549c	mov	x1, x27
00000000006b54a0	blr	x8
00000000006b54a4	mov	x20, x0
00000000006b54a8	cbz	w24, 0x6b54bc
00000000006b54ac	ldr	x8, [x23, #0xf8]
00000000006b54b0	str	xzr, [x8, w27, sxtw #3]
00000000006b54b4	mov	x28, x20
00000000006b54b8	b	0x6b54d0
00000000006b54bc	ldr	x8, [x20]
00000000006b54c0	ldr	x8, [x8, #0x20]
00000000006b54c4	mov	x0, x20
00000000006b54c8	blr	x8
00000000006b54cc	mov	x28, x0
00000000006b54d0	ldrsw	x8, [x20, #0x14]
00000000006b54d4	ldr	x9, [x25]
; ... (truncated 243 instructions)
```

### `ccMolecule::GetCanonicalSMILES(ccErr**) const`

- **符号原名**：`__ZNK10ccMolecule18GetCanonicalSMILESEPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：339 行

```asm
00000000006bac60	stp	x28, x27, [sp, #-0x60]!
00000000006bac64	stp	x26, x25, [sp, #0x10]
00000000006bac68	stp	x24, x23, [sp, #0x20]
00000000006bac6c	stp	x22, x21, [sp, #0x30]
00000000006bac70	stp	x20, x19, [sp, #0x40]
00000000006bac74	stp	x29, x30, [sp, #0x50]
00000000006bac78	add	x29, sp, #0x50
00000000006bac7c	sub	sp, sp, #0x600
00000000006bac80	mov	x20, x1
00000000006bac84	mov	x22, x0
00000000006bac88	mov	x19, x8
00000000006bac8c	bl	__ZNK10ccMolecule16HasStoichiometryEv
00000000006bac90	str	x20, [sp, #0x8]
00000000006bac94	cbz	w0, 0x6bad0c
00000000006bac98	mov	x0, x22
00000000006bac9c	mov	w1, #0x0
00000000006baca0	bl	__ZNK10ccMolecule5CloneEj
00000000006baca4	mov	x21, x0
00000000006baca8	adrp	x2, 827 ; 0x9f5000
00000000006bacac	add	x2, x2, #0xca0
00000000006bacb0	add	x0, sp, #0xe8
00000000006bacb4	mov	x1, x21
00000000006bacb8	mov	w3, #0x0
00000000006bacbc	bl	__ZN19ccNormalizationInfoC1ER10ccMoleculeRK5ccSett
00000000006bacc0	add	x0, sp, #0x18
00000000006bacc4	mov	w1, #0x40
00000000006bacc8	bl	__ZN5ccSetC1Ei
00000000006baccc	add	x0, sp, #0x18
00000000006bacd0	mov	w1, #0x3e
00000000006bacd4	mov	w2, #0x1
00000000006bacd8	bl	__ZN5ccSet6SetMemEib
00000000006bacdc	add	x0, sp, #0xe8
00000000006bace0	add	x1, sp, #0x18
00000000006bace4	bl	__ZN19ccNormalizationInfo14SetActiveRulesERK5ccSet
00000000006bace8	add	x0, sp, #0xe8
00000000006bacec	mov	x1, #0x0
00000000006bacf0	bl	__Z11ccNormalizeR19ccNormalizationInfoPP5ccErr
00000000006bacf4	add	x0, sp, #0x18
00000000006bacf8	bl	__ZN5ccSetD1Ev
00000000006bacfc	add	x0, sp, #0xe8
00000000006bad00	bl	__ZN19ccNormalizationInfoD1Ev
00000000006bad04	mov	x23, x21
00000000006bad08	b	0x6bad14
00000000006bad0c	mov	x21, #0x0
00000000006bad10	mov	x23, x22
00000000006bad14	add	x0, sp, #0xe8
00000000006bad18	mov	x1, x23
00000000006bad1c	str	x21, [sp, #0x10]
00000000006bad20	bl	__ZN20ccNautyCanonicalizerC1ERK20ccMoleculeOrReaction
00000000006bad24	add	x0, sp, #0xe8
00000000006bad28	bl	__ZNK20ccNautyCanonicalizer21GetCanonicalAtomRanksEv
00000000006bad2c	mov	x24, x0
00000000006bad30	add	x0, sp, #0xe8
00000000006bad34	bl	__ZNK20ccNautyCanonicalizer21GetCanonicalBondRanksEv
00000000006bad38	mov	x4, x0
00000000006bad3c	add	x0, sp, #0x18
00000000006bad40	mov	x1, x23
00000000006bad44	mov	w2, #0x1
00000000006bad48	mov	x3, x24
00000000006bad4c	mov	x5, #0x0
00000000006bad50	bl	__ZN15LineNotationMolC1ERK10ccMoleculeiRKNSt3__16vectorIiNS3_9allocatorIiEEEES9_PS8_
00000000006bad54	add	x0, sp, #0x18
00000000006bad58	mov	x8, x19
00000000006bad5c	mov	w1, #0x0
00000000006bad60	mov	x2, #0x0
00000000006bad64	bl	__ZNK15LineNotationMol8AsSMILESEbPFNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiE
00000000006bad68	mov	x0, x22
00000000006bad6c	bl	__ZNK10ccMolecule14IsMesoCompoundEv
00000000006bad70	cbz	w0, 0x6bafbc
00000000006bad74	ldrb	w23, [x19, #0x17]
00000000006bad78	sxtb	w26, w23
00000000006bad7c	cmp	w26, #0x0
00000000006bad80	ldp	x24, x25, [x19]
00000000006bad84	csel	x28, x25, x23, lt
00000000006bad88	csel	x22, x24, x19, lt
00000000006bad8c	add	x27, x22, x28
00000000006bad90	cmp	x28, #0x1
00000000006bad94	b.le	0x6badd0
00000000006bad98	mov	w20, #0x4040
00000000006bad9c	mov	x8, x28
00000000006bada0	mov	x0, x22
00000000006bada4	sub	x2, x8, #0x1
00000000006bada8	mov	w1, #0x40
00000000006badac	bl	0x889670 ; symbol stub for: _memchr
00000000006badb0	cbz	x0, 0x6badd0
00000000006badb4	ldrh	w8, [x0]
00000000006badb8	cmp	w8, w20
00000000006badbc	b.eq	0x6badd4
00000000006badc0	add	x0, x0, #0x1
00000000006badc4	sub	x8, x27, x0
00000000006badc8	cmp	x8, #0x1
00000000006badcc	b.gt	0x6bada4
00000000006badd0	mov	x0, x27
00000000006badd4	sub	x8, x0, x22
00000000006badd8	cmp	x0, x27
00000000006baddc	csinv	x21, x8, xzr, ne
00000000006bade0	subs	x20, x28, #0x1
00000000006bade4	b.lt	0x6bae30
00000000006bade8	mov	x2, x28
00000000006badec	mov	x0, x22
00000000006badf0	mov	w1, #0x40
00000000006badf4	bl	0x889670 ; symbol stub for: _memchr
00000000006badf8	cbz	x0, 0x6bae30
00000000006badfc	ldrb	w8, [x0]
00000000006bae00	cmp	w8, #0x40
00000000006bae04	b.eq	0x6bae1c
00000000006bae08	add	x0, x0, #0x1
00000000006bae0c	sub	x2, x27, x0
00000000006bae10	cmp	x2, #0x1
00000000006bae14	b.ge	0x6badf0
00000000006bae18	b	0x6bae30
00000000006bae1c	cmp	x0, x27
00000000006bae20	b.eq	0x6bae30
00000000006bae24	sub	x8, x0, x22
00000000006bae28	cmp	x8, x21
00000000006bae2c	b.lo	0x6bafbc
00000000006bae30	cbz	x28, 0x6baee0
00000000006bae34	adrp	x8, 621 ; 0x927000
00000000006bae38	add	x8, x8, #0x6d3 ; literal pool for: "@@"
00000000006bae3c	adrp	x9, 621 ; 0x927000
00000000006bae40	add	x9, x9, #0x6d5 ; literal pool for: ""
00000000006bae44	mov	x10, #0x0
00000000006bae48	ldrb	w11, [x22, x10]
00000000006bae4c	ldrb	w12, [x8, x10]
00000000006bae50	cmp	w11, w12
00000000006bae54	b.ne	0x6bae7c
00000000006bae58	add	x12, x10, #0x1
00000000006bae5c	cmp	x20, x10
00000000006bae60	b.eq	0x6bae70
00000000006bae64	cmp	x10, #0x1
00000000006bae68	mov	x10, x12
00000000006bae6c	b.ne	0x6bae48
00000000006bae70	add	x11, x8, x12
00000000006bae74	add	x5, x22, x12
00000000006bae78	b	0x6bae84
00000000006bae7c	add	x11, x8, x10
00000000006bae80	add	x5, x22, x10
00000000006bae84	cmp	x11, x9
00000000006bae88	b.eq	0x6baea0
00000000006bae8c	add	x22, x22, #0x1
00000000006bae90	sub	x20, x20, #0x1
00000000006bae94	cmp	x22, x27
00000000006bae98	b.ne	0x6bae44
00000000006bae9c	b	0x6baee0
00000000006baea0	cmp	x22, x5
00000000006baea4	b.eq	0x6baee0
00000000006baea8	add	x9, x8, #0x2
00000000006baeac	stp	x8, x9, [x29, #-0x70]
00000000006baeb0	adrp	x2, 610 ; 0x91c000
00000000006baeb4	add	x2, x2, #0x3d ; literal pool for: "\t"
00000000006baeb8	add	x3, x2, #0x1
00000000006baebc	sub	x1, x29, #0x70
00000000006baec0	mov	x0, x19
00000000006baec4	mov	x4, x22
00000000006baec8	mov	x6, x2
00000000006baecc	mov	x7, x3
00000000006baed0	bl	__ZN5boost9algorithm6detail21find_format_all_impl2INSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEENS1_13first_finderFIPKcNS0_8is_equalEEENS1_13const_formatFINS_14iterator_rangeISC_EEEENSG_INS3_11__wrap_iterIPcEEEESH_EEvRT_T0_T1_T2_T3_
00000000006baed4	ldrb	w23, [x19, #0x17]
00000000006baed8	ldp	x24, x25, [x19]
00000000006baedc	mov	x26, x23
00000000006baee0	sxtb	w8, w26
00000000006baee4	cmp	w8, #0x0
00000000006baee8	csel	x4, x24, x19, lt
00000000006baeec	csel	x8, x25, x23, lt
00000000006baef0	cbz	x8, 0x6baf54
00000000006baef4	mov	x9, x4
00000000006baef8	ldrb	w10, [x9], #0x1
00000000006baefc	cmp	w10, #0x40
00000000006baf00	b.eq	0x6baf14
00000000006baf04	add	x4, x4, #0x1
00000000006baf08	subs	x8, x8, #0x1
00000000006baf0c	b.ne	0x6baef8
00000000006baf10	b	0x6baf54
00000000006baf14	add	x5, x4, #0x1
00000000006baf18	adrp	x8, 608 ; 0x91a000
00000000006baf1c	add	x8, x8, #0x5f7 ; literal pool for: "@"
00000000006baf20	add	x9, x8, #0x1
00000000006baf24	stp	x8, x9, [x29, #-0x70]
00000000006baf28	adrp	x2, 621 ; 0x927000
00000000006baf2c	add	x2, x2, #0x6d3 ; literal pool for: "@@"
00000000006baf30	add	x3, x2, #0x2
00000000006baf34	sub	x1, x29, #0x70
00000000006baf38	mov	x0, x19
00000000006baf3c	mov	x6, x2
00000000006baf40	mov	x7, x3
00000000006baf44	bl	__ZN5boost9algorithm6detail21find_format_all_impl2INSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEENS1_13first_finderFIPKcNS0_8is_equalEEENS1_13const_formatFINS_14iterator_rangeISC_EEEENSG_INS3_11__wrap_iterIPcEEEESH_EEvRT_T0_T1_T2_T3_
00000000006baf48	ldrb	w23, [x19, #0x17]
00000000006baf4c	ldp	x24, x25, [x19]
00000000006baf50	mov	x26, x23
00000000006baf54	sxtb	w8, w26
00000000006baf58	cmp	w8, #0x0
00000000006baf5c	csel	x4, x24, x19, lt
00000000006baf60	csel	x8, x25, x23, lt
00000000006baf64	cbz	x8, 0x6bafbc
00000000006baf68	mov	x9, x4
00000000006baf6c	ldrb	w10, [x9], #0x1
00000000006baf70	cmp	w10, #0x9
00000000006baf74	b.eq	0x6baf88
00000000006baf78	add	x4, x4, #0x1
00000000006baf7c	subs	x8, x8, #0x1
00000000006baf80	b.ne	0x6baf6c
00000000006baf84	b	0x6bafbc
00000000006baf88	add	x5, x4, #0x1
00000000006baf8c	adrp	x8, 610 ; 0x91c000
00000000006baf90	add	x8, x8, #0x3d ; literal pool for: "\t"
00000000006baf94	add	x9, x8, #0x1
00000000006baf98	stp	x8, x9, [x29, #-0x70]
00000000006baf9c	adrp	x2, 608 ; 0x91a000
00000000006bafa0	add	x2, x2, #0x5f7 ; literal pool for: "@"
00000000006bafa4	add	x3, x2, #0x1
00000000006bafa8	sub	x1, x29, #0x70
00000000006bafac	mov	x0, x19
00000000006bafb0	mov	x6, x2
00000000006bafb4	mov	x7, x3
00000000006bafb8	bl	__ZN5boost9algorithm6detail21find_format_all_impl2INSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEENS1_13first_finderFIPKcNS0_8is_equalEEENS1_13const_formatFINS_14iterator_rangeISC_EEEENSG_INS3_11__wrap_iterIPcEEEESH_EEvRT_T0_T1_T2_T3_
00000000006bafbc	add	x0, sp, #0x18
00000000006bafc0	bl	__ZN15LineNotationMolD2Ev
00000000006bafc4	add	x0, sp, #0xe8
00000000006bafc8	bl	__ZN20ccNautyCanonicalizerD2Ev
00000000006bafcc	ldr	x0, [sp, #0x10]
00000000006bafd0	cbz	x0, 0x6bafe0
00000000006bafd4	ldr	x8, [x0]
00000000006bafd8	ldr	x8, [x8, #0x8]
00000000006bafdc	blr	x8
00000000006bafe0	add	sp, sp, #0x600
00000000006bafe4	ldp	x29, x30, [sp, #0x50]
00000000006bafe8	ldp	x20, x19, [sp, #0x40]
00000000006bafec	ldp	x22, x21, [sp, #0x30]
00000000006baff0	ldp	x24, x23, [sp, #0x20]
00000000006baff4	ldp	x26, x25, [sp, #0x10]
00000000006baff8	ldp	x28, x27, [sp], #0x60
00000000006baffc	ret
00000000006bb000	b	0x6bb030
00000000006bb004	str	x21, [sp, #0x10]
00000000006bb008	mov	x22, x1
00000000006bb00c	mov	x23, x0
00000000006bb010	b	0x6bb080
00000000006bb014	str	x21, [sp, #0x10]
00000000006bb018	mov	x22, x1
00000000006bb01c	mov	x23, x0
00000000006bb020	b	0x6bb0a4
00000000006bb024	mov	x22, x1
00000000006bb028	mov	x23, x0
00000000006bb02c	b	0x6bb0b4
00000000006bb030	mov	x22, x1
00000000006bb034	mov	x23, x0
00000000006bb038	ldrsb	w8, [x19, #0x17]
00000000006bb03c	tbz	w8, #0x1f, 0x6bb054
00000000006bb040	ldr	x0, [x19]
00000000006bb044	bl	0x889280 ; symbol stub for: __ZdlPv
; ... (truncated 89 instructions)
```

### `ccMolecule::IsMesoCompound() const`

- **符号原名**：`__ZNK10ccMolecule14IsMesoCompoundEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：273 行

```asm
00000000006bb224	stp	x26, x25, [sp, #-0x50]!
00000000006bb228	stp	x24, x23, [sp, #0x10]
00000000006bb22c	stp	x22, x21, [sp, #0x20]
00000000006bb230	stp	x20, x19, [sp, #0x30]
00000000006bb234	stp	x29, x30, [sp, #0x40]
00000000006bb238	add	x29, sp, #0x40
00000000006bb23c	sub	sp, sp, #0x200
00000000006bb240	mov	x20, x0
00000000006bb244	ldrb	w8, [x0, #0xc8]
00000000006bb248	cbz	w8, 0x6bb25c
00000000006bb24c	ldrb	w8, [x20, #0xc9]
00000000006bb250	cmp	w8, #0x0
00000000006bb254	cset	w22, ne
00000000006bb258	b	0x6bb584
00000000006bb25c	mov	w0, #0x118
00000000006bb260	bl	0x889298 ; symbol stub for: __Znwm
00000000006bb264	mov	x19, x0
00000000006bb268	mov	x1, x20
00000000006bb26c	bl	__ZN10ccMoleculeC2ERKS_
00000000006bb270	mov	x0, x19
00000000006bb274	mov	w1, #0x0
00000000006bb278	mov	x2, #0x0
00000000006bb27c	bl	__Z11ccNormalizeR10ccMoleculetPP5ccErr
00000000006bb280	mov	x0, x19
00000000006bb284	bl	__ZNK10ccMolecule9GetStereoEv
00000000006bb288	mov	x21, x0
00000000006bb28c	ldr	w0, [x0, #0x8c]
00000000006bb290	tbz	w0, #0x1f, 0x6bb2a0
00000000006bb294	add	x0, x21, #0x38
00000000006bb298	bl	__ZNK5ccSet14CountTotalBitsEv
00000000006bb29c	str	w0, [x21, #0x8c]
00000000006bb2a0	cmp	w0, #0x1
00000000006bb2a4	b.gt	0x6bb2b8
00000000006bb2a8	mov	w22, #0x0
00000000006bb2ac	mov	w8, #0x1
00000000006bb2b0	strh	w8, [x20, #0xc8]
00000000006bb2b4	b	0x6bb574
00000000006bb2b8	sub	x0, x29, #0xb0
00000000006bb2bc	mov	x1, x20
00000000006bb2c0	bl	__ZN16ccFragEnumeratorC2ERK20ccMoleculeOrReaction
00000000006bb2c4	sub	x0, x29, #0xb0
00000000006bb2c8	bl	__ZN16ccFragEnumerator12NumFragmentsEv
00000000006bb2cc	cmp	w0, #0x2
00000000006bb2d0	b.lo	0x6bb35c
00000000006bb2d4	mov	x24, #0x0
00000000006bb2d8	mov	x25, #0x0
00000000006bb2dc	mov	w21, #0x0
00000000006bb2e0	sub	x0, x29, #0xb0
00000000006bb2e4	bl	__ZN16ccFragEnumerator12NumFragmentsEv
00000000006bb2e8	cmp	w21, w0
00000000006bb2ec	b.hs	0x6bb4b8
00000000006bb2f0	sub	x0, x29, #0xb0
00000000006bb2f4	mov	x1, x21
00000000006bb2f8	bl	__ZN16ccFragEnumerator11GetFragmentEj
00000000006bb2fc	mov	x22, x0
00000000006bb300	bl	__ZNK10ccMolecule9GetStereoEv
00000000006bb304	mov	x23, x0
00000000006bb308	ldr	w0, [x0, #0x8c]
00000000006bb30c	tbz	w0, #0x1f, 0x6bb31c
00000000006bb310	add	x0, x23, #0x38
00000000006bb314	bl	__ZNK5ccSet14CountTotalBitsEv
00000000006bb318	str	w0, [x23, #0x8c]
00000000006bb31c	cmp	w0, #0x2
00000000006bb320	b.lt	0x6bb334
00000000006bb324	mov	x0, x22
00000000006bb328	bl	__ZNK10ccMolecule14IsMesoCompoundEv
00000000006bb32c	cbz	w0, 0x6bb350
00000000006bb330	add	x24, x24, #0x1
00000000006bb334	cbz	x22, 0x6bb348
00000000006bb338	ldr	x8, [x22]
00000000006bb33c	ldr	x8, [x8, #0x8]
00000000006bb340	mov	x0, x22
00000000006bb344	blr	x8
00000000006bb348	add	w21, w21, #0x1
00000000006bb34c	b	0x6bb2e0
00000000006bb350	add	x25, x25, #0x1
00000000006bb354	cbnz	x22, 0x6bb338
00000000006bb358	b	0x6bb348
00000000006bb35c	bl	__ZN5ccErr16GetSuppressLevelEv
00000000006bb360	stur	w0, [x29, #-0xb8]
00000000006bb364	mov	w0, #0x4
00000000006bb368	bl	__ZN5ccErr16SetSuppressLevelENS_8SeverityE
00000000006bb36c	mov	w8, #0x1
00000000006bb370	sturb	w8, [x29, #-0xb4]
00000000006bb374	sub	x8, x29, #0xd0
00000000006bb378	mov	x0, x20
00000000006bb37c	mov	w1, #0x0
00000000006bb380	mov	x2, #0x0
00000000006bb384	bl	__Z13ccMolToSmilesRK20ccMoleculeOrReactionjPP5ccErr
00000000006bb388	ldurb	w8, [x29, #-0xb9]
00000000006bb38c	sxtb	w9, w8
00000000006bb390	ldur	x10, [x29, #-0xc8]
00000000006bb394	cmp	w9, #0x0
00000000006bb398	csel	x8, x10, x8, lt
00000000006bb39c	cbz	x8, 0x6bb4d4
00000000006bb3a0	sub	x0, x29, #0xd0
00000000006bb3a4	mov	w1, #0x0
00000000006bb3a8	mov	x2, #0x0
00000000006bb3ac	mov	x3, #0x0
00000000006bb3b0	mov	x4, #0x0
00000000006bb3b4	bl	__Z13ccSmilesToMolRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEjPiS8_PP5ccErr
00000000006bb3b8	mov	x21, x0
00000000006bb3bc	cbz	x0, 0x6bb4d4
00000000006bb3c0	sub	x0, x29, #0xf0
00000000006bb3c4	mov	w1, #0x0
00000000006bb3c8	bl	__ZN15ccSearchOptionsC2Eb
00000000006bb3cc	ldur	w8, [x29, #-0xf0]
00000000006bb3d0	orr	w8, w8, #0x18
00000000006bb3d4	stur	w8, [x29, #-0xf0]
00000000006bb3d8	ldr	x8, [x21]
00000000006bb3dc	ldr	x8, [x8, #0x70]
00000000006bb3e0	mov	x0, x21
00000000006bb3e4	mov	w1, #0x1
00000000006bb3e8	blr	x8
00000000006bb3ec	add	x0, sp, #0x130
00000000006bb3f0	sub	x3, x29, #0xf0
00000000006bb3f4	mov	x1, x21
00000000006bb3f8	mov	w2, #0x1
00000000006bb3fc	mov	x4, #0x0
00000000006bb400	mov	w5, #0x1
00000000006bb404	mov	w6, #0x0
00000000006bb408	bl	__ZN4ABASC1ERK20ccMoleculeOrReactionbRK15ccSearchOptionsP14csTimeout_Basebt
00000000006bb40c	stp	xzr, xzr, [sp, #0x118]
00000000006bb410	str	xzr, [sp, #0x128]
00000000006bb414	mov	x0, sp
00000000006bb418	mov	x1, x21
00000000006bb41c	bl	__ZN10ccMoleculeC2ERKS_
00000000006bb420	ldp	x8, x9, [sp, #0xe0]
00000000006bb424	sub	x9, x9, x8
00000000006bb428	lsr	x10, x9, #3
00000000006bb42c	cmp	w10, #0x1
00000000006bb430	b.lt	0x6bb484
00000000006bb434	ubfx	x9, x9, #3, #32
00000000006bb438	mov	w10, #0x800
00000000006bb43c	mov	w11, #0x1000
00000000006bb440	ldr	x12, [x8]
00000000006bb444	ldr	d0, [x12, #0x18]
00000000006bb448	fneg	d0, d0
00000000006bb44c	str	d0, [x12, #0x18]
00000000006bb450	ldr	w13, [x12, #0x48]
00000000006bb454	ubfx	w14, w13, #11, #3
00000000006bb458	sub	w15, w14, #0x1
00000000006bb45c	cmp	w15, #0x1
00000000006bb460	b.hi	0x6bb478
00000000006bb464	cmp	w14, #0x1
00000000006bb468	csel	w14, w11, w10, eq
00000000006bb46c	and	w13, w13, #0xffffc7ff
00000000006bb470	orr	w13, w14, w13
00000000006bb474	str	w13, [x12, #0x48]
00000000006bb478	add	x8, x8, #0x8
00000000006bb47c	subs	x9, x9, #0x1
00000000006bb480	b.ne	0x6bb440
00000000006bb484	add	x0, sp, #0x130
00000000006bb488	mov	x1, sp
00000000006bb48c	add	x2, sp, #0x118
00000000006bb490	mov	w3, #0x1
00000000006bb494	mov	x4, #0x0
00000000006bb498	mov	x5, #0x0
00000000006bb49c	bl	__ZN4ABAS28FindAllNonOverlappingMatchesERK10ccMoleculeRNSt3__16vectorI22AbasHitMapPerComponentNS3_9allocatorIS5_EEEEiPK5ccSetSC_
00000000006bb4a0	ldp	x9, x8, [sp, #0x118]
00000000006bb4a4	cmp	x8, x9
00000000006bb4a8	b.eq	0x6bb4e4
00000000006bb4ac	mov	w22, #0x1
00000000006bb4b0	strb	w22, [x20, #0xc9]
00000000006bb4b4	b	0x6bb4f0
00000000006bb4b8	mov	w8, #0x1
00000000006bb4bc	strb	w8, [x20, #0xc8]
00000000006bb4c0	cmp	x24, #0x0
00000000006bb4c4	ccmp	x25, #0x0, #0x0, ne
00000000006bb4c8	cset	w22, eq
00000000006bb4cc	strb	w22, [x20, #0xc9]
00000000006bb4d0	b	0x6bb540
00000000006bb4d4	mov	w22, #0x0
00000000006bb4d8	mov	w8, #0x1
00000000006bb4dc	strb	w8, [x20, #0xc8]
00000000006bb4e0	b	0x6bb528
00000000006bb4e4	ldrb	w8, [x20, #0xc9]
00000000006bb4e8	cmp	w8, #0x0
00000000006bb4ec	cset	w22, ne
00000000006bb4f0	mov	w8, #0x1
00000000006bb4f4	strb	w8, [x20, #0xc8]
00000000006bb4f8	mov	x0, sp
00000000006bb4fc	bl	__ZN10ccMoleculeD2Ev
00000000006bb500	add	x8, sp, #0x118
00000000006bb504	str	x8, [sp]
00000000006bb508	mov	x0, sp
00000000006bb50c	bl	__ZNSt3__16vectorI22AbasHitMapPerComponentNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000006bb510	add	x0, sp, #0x130
00000000006bb514	bl	__ZN8ABASBaseD2Ev
00000000006bb518	ldr	x8, [x21]
00000000006bb51c	ldr	x8, [x8, #0x8]
00000000006bb520	mov	x0, x21
00000000006bb524	blr	x8
00000000006bb528	ldursb	w8, [x29, #-0xb9]
00000000006bb52c	tbz	w8, #0x1f, 0x6bb538
00000000006bb530	ldur	x0, [x29, #-0xd0]
00000000006bb534	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006bb538	sub	x0, x29, #0xb8
00000000006bb53c	bl	__ZN22ccRestoreSuppressLevelD2Ev
00000000006bb540	adrp	x8, 771 ; 0x9be000
00000000006bb544	add	x8, x8, #0xed0
00000000006bb548	add	x8, x8, #0x10
00000000006bb54c	stur	x8, [x29, #-0xb0]
00000000006bb550	sub	x8, x29, #0xb0
00000000006bb554	add	x0, x8, #0x38
00000000006bb558	bl	__ZN10ccSetArrayD1Ev
00000000006bb55c	ldur	x0, [x29, #-0x90]
00000000006bb560	cbz	x0, 0x6bb56c
00000000006bb564	stur	x0, [x29, #-0x88]
00000000006bb568	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006bb56c	sub	x0, x29, #0xb0
00000000006bb570	bl	__ZN8ccObjectD2Ev
00000000006bb574	ldr	x8, [x19]
00000000006bb578	ldr	x8, [x8, #0x8]
00000000006bb57c	mov	x0, x19
00000000006bb580	blr	x8
00000000006bb584	mov	x0, x22
00000000006bb588	add	sp, sp, #0x200
00000000006bb58c	ldp	x29, x30, [sp, #0x40]
00000000006bb590	ldp	x20, x19, [sp, #0x30]
00000000006bb594	ldp	x22, x21, [sp, #0x20]
00000000006bb598	ldp	x24, x23, [sp, #0x10]
00000000006bb59c	ldp	x26, x25, [sp], #0x50
00000000006bb5a0	ret
00000000006bb5a4	mov	x20, x0
00000000006bb5a8	mov	x0, sp
00000000006bb5ac	bl	__ZN10ccMoleculeD2Ev
00000000006bb5b0	b	0x6bb5b8
00000000006bb5b4	mov	x20, x0
00000000006bb5b8	add	x8, sp, #0x118
00000000006bb5bc	str	x8, [sp]
00000000006bb5c0	mov	x0, sp
00000000006bb5c4	bl	__ZNSt3__16vectorI22AbasHitMapPerComponentNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000006bb5c8	add	x0, sp, #0x130
00000000006bb5cc	bl	__ZN8ABASBaseD2Ev
00000000006bb5d0	b	0x6bb5e4
00000000006bb5d4	b	0x6bb5e0
00000000006bb5d8	mov	x20, x0
00000000006bb5dc	b	0x6bb5f4
00000000006bb5e0	mov	x20, x0
00000000006bb5e4	ldr	x8, [x21]
00000000006bb5e8	ldr	x8, [x8, #0x8]
00000000006bb5ec	mov	x0, x21
00000000006bb5f0	blr	x8
00000000006bb5f4	ldursb	w8, [x29, #-0xb9]
00000000006bb5f8	tbz	w8, #0x1f, 0x6bb60c
00000000006bb5fc	ldur	x0, [x29, #-0xd0]
00000000006bb600	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006bb604	b	0x6bb60c
00000000006bb608	mov	x20, x0
; ... (truncated 23 instructions)
```

### `ccMolecule::operator=(ccMolecule const&)`

- **符号原名**：`__ZN10ccMoleculeaSERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：174 行

```asm
00000000006b5bac	stp	x28, x27, [sp, #-0x60]!
00000000006b5bb0	stp	x26, x25, [sp, #0x10]
00000000006b5bb4	stp	x24, x23, [sp, #0x20]
00000000006b5bb8	stp	x22, x21, [sp, #0x30]
00000000006b5bbc	stp	x20, x19, [sp, #0x40]
00000000006b5bc0	stp	x29, x30, [sp, #0x50]
00000000006b5bc4	add	x29, sp, #0x50
00000000006b5bc8	mov	x19, x0
00000000006b5bcc	cmp	x1, x0
00000000006b5bd0	b.eq	0x6b5e28
00000000006b5bd4	mov	x20, x1
00000000006b5bd8	mov	x0, x19
00000000006b5bdc	bl	__ZN20ccMoleculeOrReactionaSERKS_
00000000006b5be0	ldr	w8, [x20, #0xd8]
00000000006b5be4	str	w8, [x19, #0xd8]
00000000006b5be8	ldr	x8, [x20]
00000000006b5bec	ldr	x8, [x8, #0x130]
00000000006b5bf0	mov	x0, x20
00000000006b5bf4	blr	x8
00000000006b5bf8	mov	x22, x0
00000000006b5bfc	mov	x0, x19
00000000006b5c00	mov	x1, x22
00000000006b5c04	bl	__ZN10ccMolecule15SetAtomListSizeEi
00000000006b5c08	cmp	w22, #0x1
00000000006b5c0c	b.lt	0x6b5c50
00000000006b5c10	mov	x21, #0x0
00000000006b5c14	mov	w22, w22
00000000006b5c18	ldr	x8, [x20]
00000000006b5c1c	ldr	x8, [x8, #0x198]
00000000006b5c20	mov	x0, x20
00000000006b5c24	mov	x1, x21
00000000006b5c28	blr	x8
00000000006b5c2c	cbz	x0, 0x6b5c44
00000000006b5c30	ldr	x8, [x0]
00000000006b5c34	ldr	x8, [x8, #0x20]
00000000006b5c38	blr	x8
00000000006b5c3c	ldr	x8, [x19, #0xe0]
00000000006b5c40	str	x0, [x8, x21, lsl #3]
00000000006b5c44	add	x21, x21, #0x1
00000000006b5c48	cmp	x22, x21
00000000006b5c4c	b.ne	0x6b5c18
00000000006b5c50	ldr	x8, [x20]
00000000006b5c54	ldr	x8, [x8, #0x138]
00000000006b5c58	mov	x0, x20
00000000006b5c5c	blr	x8
00000000006b5c60	mov	x22, x0
00000000006b5c64	mov	x0, x19
00000000006b5c68	mov	x1, x22
00000000006b5c6c	bl	__ZN10ccMolecule15SetBondListSizeEi
00000000006b5c70	cmp	w22, #0x1
00000000006b5c74	b.lt	0x6b5cb8
00000000006b5c78	mov	x21, #0x0
00000000006b5c7c	mov	w22, w22
00000000006b5c80	ldr	x8, [x20]
00000000006b5c84	ldr	x8, [x8, #0x1a8]
00000000006b5c88	mov	x0, x20
00000000006b5c8c	mov	x1, x21
00000000006b5c90	blr	x8
00000000006b5c94	cbz	x0, 0x6b5cac
00000000006b5c98	ldr	x8, [x0]
00000000006b5c9c	ldr	x8, [x8, #0x20]
00000000006b5ca0	blr	x8
00000000006b5ca4	ldr	x8, [x19, #0xf8]
00000000006b5ca8	str	x0, [x8, x21, lsl #3]
00000000006b5cac	add	x21, x21, #0x1
00000000006b5cb0	cmp	x22, x21
00000000006b5cb4	b.ne	0x6b5c80
00000000006b5cb8	mov	x21, x19
00000000006b5cbc	ldr	x22, [x21, #0x90]!
00000000006b5cc0	str	xzr, [x21, #0x30]
00000000006b5cc4	movi.2d	v0, #0000000000000000
00000000006b5cc8	stur	q0, [x21, #-0x38]
00000000006b5ccc	stur	q0, [x21, #-0x28]
00000000006b5cd0	stur	q0, [x21, #-0x18]
00000000006b5cd4	ldr	x8, [x21, #0x8]
00000000006b5cd8	cmp	x22, x8
00000000006b5cdc	b.eq	0x6b5d08
00000000006b5ce0	ldr	x0, [x22]
00000000006b5ce4	cbz	x0, 0x6b5cf8
00000000006b5ce8	ldr	x8, [x0]
00000000006b5cec	ldr	x8, [x8, #0x8]
00000000006b5cf0	blr	x8
00000000006b5cf4	ldr	x8, [x19, #0x98]
00000000006b5cf8	add	x22, x22, #0x8
00000000006b5cfc	cmp	x22, x8
00000000006b5d00	b.ne	0x6b5ce0
00000000006b5d04	ldr	x22, [x21]
00000000006b5d08	str	x22, [x19, #0x98]
00000000006b5d0c	ldp	x24, x8, [x20, #0x90]
00000000006b5d10	cmp	x24, x8
00000000006b5d14	b.eq	0x6b5de8
00000000006b5d18	add	x22, x19, #0xa0
00000000006b5d1c	mov	x25, #0x7ffffffffffffff8
00000000006b5d20	mov	x26, #0x1fffffffffffffff
00000000006b5d24	mov	w0, #0x100
00000000006b5d28	bl	0x889298 ; symbol stub for: __Znwm
00000000006b5d2c	mov	x23, x0
00000000006b5d30	ldr	x1, [x24]
00000000006b5d34	bl	__ZN18ccMoleculePropertyC1ERKS_
00000000006b5d38	ldp	x9, x8, [x19, #0x98]
00000000006b5d3c	cmp	x9, x8
00000000006b5d40	b.hs	0x6b5d50
00000000006b5d44	str	x23, [x9], #0x8
00000000006b5d48	str	x9, [x19, #0x98]
00000000006b5d4c	b	0x6b5dd8
00000000006b5d50	ldr	x10, [x21]
00000000006b5d54	sub	x9, x9, x10
00000000006b5d58	asr	x27, x9, #3
00000000006b5d5c	add	x9, x27, #0x1
00000000006b5d60	lsr	x11, x9, #61
00000000006b5d64	cbnz	x11, 0x6b5e48
00000000006b5d68	sub	x8, x8, x10
00000000006b5d6c	asr	x10, x8, #2
00000000006b5d70	cmp	x10, x9
00000000006b5d74	csel	x9, x10, x9, hi
00000000006b5d78	cmp	x8, x25
00000000006b5d7c	csel	x1, x9, x26, lo
00000000006b5d80	cbz	x1, 0x6b5d90
00000000006b5d84	mov	x0, x22
00000000006b5d88	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP18ccMoleculePropertyEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000006b5d8c	b	0x6b5d94
00000000006b5d90	mov	x0, #0x0
00000000006b5d94	add	x9, x0, x27, lsl #3
00000000006b5d98	mov	x10, x9
00000000006b5d9c	str	x23, [x10], #0x8
00000000006b5da0	ldp	x11, x8, [x19, #0x90]
00000000006b5da4	cmp	x8, x11
00000000006b5da8	b.eq	0x6b5dc0
00000000006b5dac	ldr	x12, [x8, #-0x8]!
00000000006b5db0	str	x12, [x9, #-0x8]!
00000000006b5db4	cmp	x8, x11
00000000006b5db8	b.ne	0x6b5dac
00000000006b5dbc	ldr	x8, [x21]
00000000006b5dc0	add	x11, x0, x1, lsl #3
00000000006b5dc4	stp	x9, x10, [x19, #0x90]
00000000006b5dc8	str	x11, [x19, #0xa0]
00000000006b5dcc	cbz	x8, 0x6b5dd8
00000000006b5dd0	mov	x0, x8
00000000006b5dd4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006b5dd8	add	x24, x24, #0x8
00000000006b5ddc	ldr	x8, [x20, #0x98]
00000000006b5de0	cmp	x24, x8
00000000006b5de4	b.ne	0x6b5d24
00000000006b5de8	add	x0, x19, #0xa8
00000000006b5dec	ldp	x1, x2, [x20, #0xa8]
00000000006b5df0	sub	x8, x2, x1
00000000006b5df4	asr	x8, x8, #4
00000000006b5df8	mov	x9, #0x8ba3
00000000006b5dfc	movk	x9, #0xba2e, lsl #16
00000000006b5e00	movk	x9, #0xa2e8, lsl #32
00000000006b5e04	movk	x9, #0x2e8b, lsl #48
00000000006b5e08	mul	x3, x8, x9
00000000006b5e0c	bl	__ZNSt3__16vectorI12ccConstraintNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
00000000006b5e10	ldr	x8, [x20, #0xd0]
00000000006b5e14	str	x8, [x19, #0xd0]
00000000006b5e18	ldr	w8, [x20, #0xc8]
00000000006b5e1c	str	w8, [x19, #0xc8]
00000000006b5e20	ldrb	w8, [x20, #0x110]
00000000006b5e24	strb	w8, [x19, #0x110]
00000000006b5e28	mov	x0, x19
00000000006b5e2c	ldp	x29, x30, [sp, #0x50]
00000000006b5e30	ldp	x20, x19, [sp, #0x40]
00000000006b5e34	ldp	x22, x21, [sp, #0x30]
00000000006b5e38	ldp	x24, x23, [sp, #0x20]
00000000006b5e3c	ldp	x26, x25, [sp, #0x10]
00000000006b5e40	ldp	x28, x27, [sp], #0x60
00000000006b5e44	ret
00000000006b5e48	mov	x0, x21
00000000006b5e4c	bl	__ZNKSt3__16vectorIP18ccMoleculePropertyNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
00000000006b5e50	mov	x19, x0
00000000006b5e54	mov	x0, x23
00000000006b5e58	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006b5e5c	mov	x0, x19
00000000006b5e60	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccMolecule::MedianBondLength(ccSet const*, Dimensions2or3) const`

- **符号原名**：`__ZNK10ccMolecule16MedianBondLengthEPK5ccSet14Dimensions2or3`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：169 行

```asm
00000000005ea360	sub	sp, sp, #0xe0
00000000005ea364	stp	d9, d8, [sp, #0x80]
00000000005ea368	stp	x26, x25, [sp, #0x90]
00000000005ea36c	stp	x24, x23, [sp, #0xa0]
00000000005ea370	stp	x22, x21, [sp, #0xb0]
00000000005ea374	stp	x20, x19, [sp, #0xc0]
00000000005ea378	stp	x29, x30, [sp, #0xd0]
00000000005ea37c	add	x29, sp, #0xd0
00000000005ea380	mov	x19, x2
00000000005ea384	mov	x20, x0
00000000005ea388	stur	x1, [x29, #-0x60]
00000000005ea38c	add	x0, sp, #0x18
00000000005ea390	sub	x2, x29, #0x60
00000000005ea394	mov	x1, x20
00000000005ea398	bl	__ZN19ccDefaultToAllBondsC1ERK10ccMoleculeRPK5ccSet
00000000005ea39c	ldur	x21, [x29, #-0x60]
00000000005ea3a0	ldr	w8, [x21, #0x50]
00000000005ea3a4	cmn	w8, #0x1
00000000005ea3a8	b.eq	0x5ea574
00000000005ea3ac	stp	xzr, xzr, [sp]
00000000005ea3b0	str	xzr, [sp, #0x10]
00000000005ea3b4	ldr	w0, [x21, #0x54]
00000000005ea3b8	tbz	w0, #0x1f, 0x5ea3c8
00000000005ea3bc	mov	x0, x21
00000000005ea3c0	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005ea3c4	str	w0, [x21, #0x54]
00000000005ea3c8	sxtw	x1, w0
00000000005ea3cc	mov	x0, sp
00000000005ea3d0	bl	__ZNSt3__16vectorIdNS_9allocatorIdEEE7reserveEm
00000000005ea3d4	ldur	x0, [x29, #-0x60]
00000000005ea3d8	mov	w1, #-0x1
00000000005ea3dc	bl	__ZNK5ccSet7NextMemEi
00000000005ea3e0	mov	x21, x0
00000000005ea3e4	mov	x8, sp
00000000005ea3e8	add	x22, x8, #0x10
00000000005ea3ec	mov	x24, #0x7ffffffffffffff8
00000000005ea3f0	mov	x25, #0x1fffffffffffffff
00000000005ea3f4	cmn	w21, #0x1
00000000005ea3f8	b.eq	0x5ea4ec
00000000005ea3fc	ldr	x8, [x20]
00000000005ea400	ldr	x8, [x8, #0x1a8]
00000000005ea404	mov	x0, x20
00000000005ea408	mov	x1, x21
00000000005ea40c	blr	x8
00000000005ea410	ldr	w23, [x0, #0x14]
00000000005ea414	ldr	x8, [x20]
00000000005ea418	ldr	x8, [x8, #0x1a8]
00000000005ea41c	mov	x0, x20
00000000005ea420	mov	x1, x21
00000000005ea424	blr	x8
00000000005ea428	ldr	w2, [x0, #0x18]
00000000005ea42c	mov	x0, x20
00000000005ea430	mov	x1, x23
00000000005ea434	mov	x3, x19
00000000005ea438	bl	__Z15ccDistAASquaredRK10ccMoleculeii14Dimensions2or3
00000000005ea43c	fmov	d8, d0
00000000005ea440	ldp	x9, x8, [sp, #0x8]
00000000005ea444	cmp	x9, x8
00000000005ea448	b.hs	0x5ea458
00000000005ea44c	str	d8, [x9], #0x8
00000000005ea450	str	x9, [sp, #0x8]
00000000005ea454	b	0x5ea4d8
00000000005ea458	ldr	x0, [sp]
00000000005ea45c	sub	x10, x9, x0
00000000005ea460	asr	x23, x10, #3
00000000005ea464	add	x10, x23, #0x1
00000000005ea468	lsr	x11, x10, #61
00000000005ea46c	cbnz	x11, 0x5ea5b4
00000000005ea470	sub	x8, x8, x0
00000000005ea474	asr	x11, x8, #2
00000000005ea478	cmp	x11, x10
00000000005ea47c	csel	x10, x11, x10, hi
00000000005ea480	cmp	x8, x24
00000000005ea484	csel	x1, x10, x25, lo
00000000005ea488	cbz	x1, 0x5ea4a0
00000000005ea48c	mov	x0, x22
00000000005ea490	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIdEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000005ea494	mov	x8, x0
00000000005ea498	ldp	x0, x9, [sp]
00000000005ea49c	b	0x5ea4a4
00000000005ea4a0	mov	x8, #0x0
00000000005ea4a4	add	x10, x8, x23, lsl #3
00000000005ea4a8	mov	x11, x10
00000000005ea4ac	str	d8, [x11], #0x8
00000000005ea4b0	cmp	x9, x0
00000000005ea4b4	b.eq	0x5ea4c4
00000000005ea4b8	ldr	d0, [x9, #-0x8]!
00000000005ea4bc	str	d0, [x10, #-0x8]!
00000000005ea4c0	b	0x5ea4b0
00000000005ea4c4	add	x8, x8, x1, lsl #3
00000000005ea4c8	stp	x10, x11, [sp]
00000000005ea4cc	str	x8, [sp, #0x10]
00000000005ea4d0	cbz	x0, 0x5ea4d8
00000000005ea4d4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ea4d8	ldur	x0, [x29, #-0x60]
00000000005ea4dc	mov	x1, x21
00000000005ea4e0	bl	__ZNK5ccSet7NextMemEi
00000000005ea4e4	mov	x21, x0
00000000005ea4e8	b	0x5ea3f4
00000000005ea4ec	ldp	x8, x2, [sp]
00000000005ea4f0	sub	x9, x2, x8
00000000005ea4f4	asr	x9, x9, #3
00000000005ea4f8	lsr	x9, x9, #1
00000000005ea4fc	add	x1, x8, x9, lsl #3
00000000005ea500	cmp	x1, x2
00000000005ea504	b.eq	0x5ea524
00000000005ea508	sub	x3, x29, #0x58
00000000005ea50c	mov	x0, x8
00000000005ea510	bl	__ZNSt3__113__nth_elementB8ue170006INS_17_ClassicAlgPolicyERNS_6__lessIvvEENS_11__wrap_iterIPdEEEEvT1_S8_S8_T0_
00000000005ea514	ldp	x8, x9, [sp]
00000000005ea518	sub	x9, x9, x8
00000000005ea51c	asr	x9, x9, #3
00000000005ea520	lsr	x9, x9, #1
00000000005ea524	ldr	d0, [x8, x9, lsl #3]
00000000005ea528	fsqrt	d8, d0
00000000005ea52c	adrp	x9, 891 ; 0x965000
00000000005ea530	add	x9, x9, #0xce8
00000000005ea534	ldr	d0, [x9]
00000000005ea538	fcmp	d8, d0
00000000005ea53c	b.gt	0x5ea564
00000000005ea540	ldur	x1, [x29, #-0x60]
00000000005ea544	ldr	x8, [x20]
00000000005ea548	ldr	x8, [x8, #0xb8]
00000000005ea54c	mov	x0, x20
00000000005ea550	mov	x2, x19
00000000005ea554	blr	x8
00000000005ea558	fmov	d8, d0
00000000005ea55c	ldr	x8, [sp]
00000000005ea560	cbz	x8, 0x5ea588
00000000005ea564	str	x8, [sp, #0x8]
00000000005ea568	mov	x0, x8
00000000005ea56c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ea570	b	0x5ea588
00000000005ea574	mov	x0, x20
00000000005ea578	mov	x1, #0x0
00000000005ea57c	mov	x2, x19
00000000005ea580	bl	__Z26ccGetAverageAtomSeparationRK10ccMoleculePK5ccSet14Dimensions2or3
00000000005ea584	fmov	d8, d0
00000000005ea588	add	x0, sp, #0x18
00000000005ea58c	bl	__ZN5ccSetD1Ev
00000000005ea590	fmov	d0, d8
00000000005ea594	ldp	x29, x30, [sp, #0xd0]
00000000005ea598	ldp	x20, x19, [sp, #0xc0]
00000000005ea59c	ldp	x22, x21, [sp, #0xb0]
00000000005ea5a0	ldp	x24, x23, [sp, #0xa0]
00000000005ea5a4	ldp	x26, x25, [sp, #0x90]
00000000005ea5a8	ldp	d9, d8, [sp, #0x80]
00000000005ea5ac	add	sp, sp, #0xe0
00000000005ea5b0	ret
00000000005ea5b4	mov	x0, sp
00000000005ea5b8	bl	__ZNKSt3__16vectorIdNS_9allocatorIdEEE20__throw_length_errorB8ue170006Ev
00000000005ea5bc	brk	#0x1
00000000005ea5c0	b	0x5ea5e0
00000000005ea5c4	mov	x19, x0
00000000005ea5c8	b	0x5ea5f4
00000000005ea5cc	b	0x5ea5e0
00000000005ea5d0	b	0x5ea5e0
00000000005ea5d4	b	0x5ea5e0
00000000005ea5d8	b	0x5ea5e0
00000000005ea5dc	b	0x5ea5e0
00000000005ea5e0	mov	x19, x0
00000000005ea5e4	ldr	x0, [sp]
00000000005ea5e8	cbz	x0, 0x5ea5f4
00000000005ea5ec	str	x0, [sp, #0x8]
00000000005ea5f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ea5f4	add	x0, sp, #0x18
00000000005ea5f8	bl	__ZN5ccSetD1Ev
00000000005ea5fc	mov	x0, x19
00000000005ea600	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccMolecule::Compress(std::__1::vector<int, std::__1::allocator<int>>*, std::__1::vector<int, std::__1::allocator<int>>*)`

- **符号原名**：`__ZN10ccMolecule8CompressEPNSt3__16vectorIiNS0_9allocatorIiEEEES5_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：167 行

```asm
00000000006b39c0	sub	sp, sp, #0xe0
00000000006b39c4	stp	x26, x25, [sp, #0x90]
00000000006b39c8	stp	x24, x23, [sp, #0xa0]
00000000006b39cc	stp	x22, x21, [sp, #0xb0]
00000000006b39d0	stp	x20, x19, [sp, #0xc0]
00000000006b39d4	stp	x29, x30, [sp, #0xd0]
00000000006b39d8	add	x29, sp, #0xd0
00000000006b39dc	mov	x19, x0
00000000006b39e0	stp	xzr, xzr, [x29, #-0x58]
00000000006b39e4	stur	xzr, [x29, #-0x48]
00000000006b39e8	sub	x8, x29, #0x58
00000000006b39ec	cmp	x1, #0x0
00000000006b39f0	csel	x20, x8, x1, eq
00000000006b39f4	stp	xzr, xzr, [sp, #0x60]
00000000006b39f8	str	xzr, [sp, #0x70]
00000000006b39fc	add	x8, sp, #0x60
00000000006b3a00	cmp	x2, #0x0
00000000006b3a04	csel	x21, x8, x2, eq
00000000006b3a08	ldr	x8, [x0]
00000000006b3a0c	ldr	x8, [x8, #0x130]
00000000006b3a10	blr	x8
00000000006b3a14	sxtw	x1, w0
00000000006b3a18	mov	x0, x20
00000000006b3a1c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEm
00000000006b3a20	ldr	x8, [x19]
00000000006b3a24	ldr	x8, [x8, #0x138]
00000000006b3a28	mov	x0, x19
00000000006b3a2c	blr	x8
00000000006b3a30	sxtw	x1, w0
00000000006b3a34	mov	x0, x21
00000000006b3a38	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEm
00000000006b3a3c	add	x0, sp, #0x8
00000000006b3a40	mov	w1, #-0x1
00000000006b3a44	bl	__ZN5ccSetC1Ei
00000000006b3a48	mov	x22, #0x0
00000000006b3a4c	mov	w24, #0x0
00000000006b3a50	ldr	x8, [x19]
00000000006b3a54	ldr	x8, [x8, #0x130]
00000000006b3a58	mov	x0, x19
00000000006b3a5c	blr	x8
00000000006b3a60	cmp	x22, w0, sxtw
00000000006b3a64	b.ge	0x6b3ab0
00000000006b3a68	ldr	x8, [x19]
00000000006b3a6c	ldr	x8, [x8, #0x190]
00000000006b3a70	mov	x0, x19
00000000006b3a74	mov	x1, x22
00000000006b3a78	blr	x8
00000000006b3a7c	cbz	x0, 0x6b3a88
00000000006b3a80	sub	w8, w22, w24
00000000006b3a84	b	0x6b3aa0
00000000006b3a88	add	x0, sp, #0x8
00000000006b3a8c	mov	x1, x22
00000000006b3a90	mov	w2, #0x1
00000000006b3a94	bl	__ZN5ccSet6SetMemEib
00000000006b3a98	add	w24, w24, #0x1
00000000006b3a9c	mov	w8, #-0x1
00000000006b3aa0	ldr	x9, [x20]
00000000006b3aa4	str	w8, [x9, x22, lsl #2]
00000000006b3aa8	add	x22, x22, #0x1
00000000006b3aac	b	0x6b3a50
00000000006b3ab0	mov	x22, #0x0
00000000006b3ab4	mov	w25, #0x0
00000000006b3ab8	ldr	x8, [x19]
00000000006b3abc	ldr	x8, [x8, #0x138]
00000000006b3ac0	mov	x0, x19
00000000006b3ac4	blr	x8
00000000006b3ac8	cmp	x22, w0, sxtw
00000000006b3acc	b.ge	0x6b3b58
00000000006b3ad0	ldr	x8, [x19]
00000000006b3ad4	ldr	x8, [x8, #0x1a0]
00000000006b3ad8	mov	x0, x19
00000000006b3adc	mov	x1, x22
00000000006b3ae0	blr	x8
00000000006b3ae4	mov	x23, x0
00000000006b3ae8	cbz	x0, 0x6b3b38
00000000006b3aec	ldr	w1, [x23, #0x14]
00000000006b3af0	add	x0, sp, #0x8
00000000006b3af4	bl	__ZNK5ccSet5IsMemEi
00000000006b3af8	tbnz	w0, #0x0, 0x6b3b0c
00000000006b3afc	ldr	w1, [x23, #0x18]
00000000006b3b00	add	x0, sp, #0x8
00000000006b3b04	bl	__ZNK5ccSet5IsMemEi
00000000006b3b08	cbz	w0, 0x6b3b50
00000000006b3b0c	ldr	x8, [x19]
00000000006b3b10	ldr	x8, [x8, #0x1a0]
00000000006b3b14	mov	x0, x19
00000000006b3b18	mov	x1, x22
00000000006b3b1c	blr	x8
00000000006b3b20	cbz	x0, 0x6b3b30
00000000006b3b24	ldr	x8, [x0]
00000000006b3b28	ldr	x8, [x8, #0x8]
00000000006b3b2c	blr	x8
00000000006b3b30	ldr	x8, [x19, #0xf8]
00000000006b3b34	str	xzr, [x8, x22, lsl #3]
00000000006b3b38	add	w25, w25, #0x1
00000000006b3b3c	mov	w8, #-0x1
00000000006b3b40	ldr	x9, [x21]
00000000006b3b44	str	w8, [x9, x22, lsl #2]
00000000006b3b48	add	x22, x22, #0x1
00000000006b3b4c	b	0x6b3ab8
00000000006b3b50	sub	w8, w22, w25
00000000006b3b54	b	0x6b3b40
00000000006b3b58	cmp	w24, #0x0
00000000006b3b5c	ccmp	w25, #0x0, #0x0, le
00000000006b3b60	cset	w22, gt
00000000006b3b64	b.le	0x6b3bc4
00000000006b3b68	ldr	x8, [x19]
00000000006b3b6c	ldr	x8, [x8, #0x28]
00000000006b3b70	mov	x0, x19
00000000006b3b74	blr	x8
00000000006b3b78	mov	x0, x19
00000000006b3b7c	mov	x1, x20
00000000006b3b80	mov	x2, x21
00000000006b3b84	mov	w3, #0x0
00000000006b3b88	bl	__ZN10ccMolecule7RemapAbERKNSt3__16vectorIiNS0_9allocatorIiEEEEPS5_b
00000000006b3b8c	ldr	x8, [x19]
00000000006b3b90	ldr	x8, [x8, #0x130]
00000000006b3b94	mov	x0, x19
00000000006b3b98	blr	x8
00000000006b3b9c	sub	w1, w0, w24
00000000006b3ba0	mov	x0, x19
00000000006b3ba4	bl	__ZN10ccMolecule15SetAtomListSizeEi
00000000006b3ba8	ldr	x8, [x19]
00000000006b3bac	ldr	x8, [x8, #0x138]
00000000006b3bb0	mov	x0, x19
00000000006b3bb4	blr	x8
00000000006b3bb8	sub	w1, w0, w25
00000000006b3bbc	mov	x0, x19
00000000006b3bc0	bl	__ZN10ccMolecule15SetBondListSizeEi
00000000006b3bc4	add	x0, sp, #0x8
00000000006b3bc8	bl	__ZN5ccSetD1Ev
00000000006b3bcc	ldr	x0, [sp, #0x60]
00000000006b3bd0	cbz	x0, 0x6b3bdc
00000000006b3bd4	str	x0, [sp, #0x68]
00000000006b3bd8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006b3bdc	ldur	x0, [x29, #-0x58]
00000000006b3be0	cbz	x0, 0x6b3bec
00000000006b3be4	stur	x0, [x29, #-0x50]
00000000006b3be8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006b3bec	mov	x0, x22
00000000006b3bf0	ldp	x29, x30, [sp, #0xd0]
00000000006b3bf4	ldp	x20, x19, [sp, #0xc0]
00000000006b3bf8	ldp	x22, x21, [sp, #0xb0]
00000000006b3bfc	ldp	x24, x23, [sp, #0xa0]
00000000006b3c00	ldp	x26, x25, [sp, #0x90]
00000000006b3c04	add	sp, sp, #0xe0
00000000006b3c08	ret
00000000006b3c0c	b	0x6b3c14
00000000006b3c10	b	0x6b3c28
00000000006b3c14	mov	x19, x0
00000000006b3c18	b	0x6b3c34
00000000006b3c1c	b	0x6b3c28
00000000006b3c20	b	0x6b3c28
00000000006b3c24	b	0x6b3c28
00000000006b3c28	mov	x19, x0
00000000006b3c2c	add	x0, sp, #0x8
00000000006b3c30	bl	__ZN5ccSetD1Ev
00000000006b3c34	ldr	x0, [sp, #0x60]
00000000006b3c38	cbz	x0, 0x6b3c44
00000000006b3c3c	str	x0, [sp, #0x68]
00000000006b3c40	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006b3c44	ldur	x0, [x29, #-0x58]
00000000006b3c48	cbz	x0, 0x6b3c54
00000000006b3c4c	stur	x0, [x29, #-0x50]
00000000006b3c50	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006b3c54	mov	x0, x19
00000000006b3c58	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccMolecule::SwapIncludingMoleculeProperties(ccMolecule&, bool)`

- **符号原名**：`__ZN10ccMolecule31SwapIncludingMoleculePropertiesERS_b`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：160 行

```asm
00000000006b91bc	stp	x22, x21, [sp, #-0x30]!
00000000006b91c0	stp	x20, x19, [sp, #0x10]
00000000006b91c4	stp	x29, x30, [sp, #0x20]
00000000006b91c8	add	x29, sp, #0x20
00000000006b91cc	cmp	x0, x1
00000000006b91d0	b.eq	0x6b942c
00000000006b91d4	mov	x21, x2
00000000006b91d8	mov	x19, x1
00000000006b91dc	mov	x20, x0
00000000006b91e0	bl	__ZN20ccMoleculeOrReaction4SwapERS_
00000000006b91e4	ldr	x8, [x20, #0xe0]
00000000006b91e8	ldr	x9, [x19, #0xe0]
00000000006b91ec	str	x9, [x20, #0xe0]
00000000006b91f0	str	x8, [x19, #0xe0]
00000000006b91f4	ldr	x8, [x20, #0xe8]
00000000006b91f8	ldr	x9, [x19, #0xe8]
00000000006b91fc	str	x9, [x20, #0xe8]
00000000006b9200	str	x8, [x19, #0xe8]
00000000006b9204	ldr	x8, [x20, #0xf0]
00000000006b9208	ldr	x9, [x19, #0xf0]
00000000006b920c	str	x9, [x20, #0xf0]
00000000006b9210	str	x8, [x19, #0xf0]
00000000006b9214	ldr	x8, [x20, #0xf8]
00000000006b9218	ldr	x9, [x19, #0xf8]
00000000006b921c	str	x9, [x20, #0xf8]
00000000006b9220	str	x8, [x19, #0xf8]
00000000006b9224	ldr	x8, [x20, #0x100]
00000000006b9228	ldr	x9, [x19, #0x100]
00000000006b922c	str	x9, [x20, #0x100]
00000000006b9230	str	x8, [x19, #0x100]
00000000006b9234	ldr	x8, [x20, #0x108]
00000000006b9238	ldr	x9, [x19, #0x108]
00000000006b923c	str	x9, [x20, #0x108]
00000000006b9240	str	x8, [x19, #0x108]
00000000006b9244	cbz	w21, 0x6b927c
00000000006b9248	ldr	x8, [x20, #0x90]
00000000006b924c	ldr	x9, [x19, #0x90]
00000000006b9250	str	x9, [x20, #0x90]
00000000006b9254	str	x8, [x19, #0x90]
00000000006b9258	ldr	x8, [x20, #0x98]
00000000006b925c	ldr	x9, [x19, #0x98]
00000000006b9260	str	x9, [x20, #0x98]
00000000006b9264	str	x8, [x19, #0x98]
00000000006b9268	ldr	x8, [x20, #0xa0]
00000000006b926c	ldr	x9, [x19, #0xa0]
00000000006b9270	str	x9, [x20, #0xa0]
00000000006b9274	str	x8, [x19, #0xa0]
00000000006b9278	b	0x6b92c4
00000000006b927c	ldp	x8, x9, [x20, #0x90]
00000000006b9280	sub	x10, x9, x8
00000000006b9284	ldp	x12, x11, [x19, #0x90]
00000000006b9288	sub	x11, x11, x12
00000000006b928c	cmp	x10, x11
00000000006b9290	b.ne	0x6b92c4
00000000006b9294	cmp	x9, x8
00000000006b9298	b.eq	0x6b92c4
00000000006b929c	mov	x21, #0x0
00000000006b92a0	ldr	x0, [x8, x21, lsl #3]
00000000006b92a4	ldr	x8, [x19, #0x90]
00000000006b92a8	ldr	x1, [x8, x21, lsl #3]
00000000006b92ac	bl	__ZN18ccMoleculeProperty11ShallowCopyERKS_
00000000006b92b0	add	x21, x21, #0x1
00000000006b92b4	ldp	x8, x9, [x20, #0x90]
00000000006b92b8	sub	x9, x9, x8
00000000006b92bc	cmp	x21, x9, asr #3
00000000006b92c0	b.lo	0x6b92a0
00000000006b92c4	ldr	x8, [x20, #0xa8]
00000000006b92c8	ldr	x9, [x19, #0xa8]
00000000006b92cc	str	x9, [x20, #0xa8]
00000000006b92d0	str	x8, [x19, #0xa8]
00000000006b92d4	ldr	x8, [x20, #0xb0]
00000000006b92d8	ldr	x9, [x19, #0xb0]
00000000006b92dc	str	x9, [x20, #0xb0]
00000000006b92e0	str	x8, [x19, #0xb0]
00000000006b92e4	ldr	x8, [x20, #0xb8]
00000000006b92e8	ldr	x9, [x19, #0xb8]
00000000006b92ec	str	x9, [x20, #0xb8]
00000000006b92f0	str	x8, [x19, #0xb8]
00000000006b92f4	ldr	x0, [x20, #0x58]
00000000006b92f8	ldr	x8, [x19, #0x58]
00000000006b92fc	str	x8, [x20, #0x58]
00000000006b9300	str	x0, [x19, #0x58]
00000000006b9304	ldr	x8, [x20, #0x58]
00000000006b9308	cbz	x8, 0x6b931c
00000000006b930c	mov	x0, x8
00000000006b9310	mov	x1, x20
00000000006b9314	bl	__ZN5ccAdj14OnChangeParentEPK10ccMolecule
00000000006b9318	ldr	x0, [x19, #0x58]
00000000006b931c	cbz	x0, 0x6b9328
00000000006b9320	mov	x1, x19
00000000006b9324	bl	__ZN5ccAdj14OnChangeParentEPK10ccMolecule
00000000006b9328	ldr	x0, [x20, #0x60]
00000000006b932c	ldr	x8, [x19, #0x60]
00000000006b9330	str	x8, [x20, #0x60]
00000000006b9334	str	x0, [x19, #0x60]
00000000006b9338	ldr	x8, [x20, #0x60]
00000000006b933c	cbz	x8, 0x6b9350
00000000006b9340	mov	x0, x8
00000000006b9344	mov	x1, x20
00000000006b9348	bl	__ZN5ccVal14OnChangeParentEPK10ccMolecule
00000000006b934c	ldr	x0, [x19, #0x60]
00000000006b9350	cbz	x0, 0x6b935c
00000000006b9354	mov	x1, x19
00000000006b9358	bl	__ZN5ccVal14OnChangeParentEPK10ccMolecule
00000000006b935c	ldr	x8, [x20, #0x68]
00000000006b9360	ldr	x9, [x19, #0x68]
00000000006b9364	str	x9, [x20, #0x68]
00000000006b9368	str	x8, [x19, #0x68]
00000000006b936c	ldr	x9, [x20, #0x68]
00000000006b9370	cbz	x9, 0x6b9378
00000000006b9374	str	x20, [x9, #0x110]
00000000006b9378	cbz	x8, 0x6b9380
00000000006b937c	str	x19, [x8, #0x110]
00000000006b9380	ldr	x8, [x20, #0x70]
00000000006b9384	ldr	x9, [x19, #0x70]
00000000006b9388	str	x9, [x20, #0x70]
00000000006b938c	str	x8, [x19, #0x70]
00000000006b9390	ldr	x9, [x20, #0x70]
00000000006b9394	cbz	x9, 0x6b939c
00000000006b9398	str	x20, [x9, #0x18]
00000000006b939c	cbz	x8, 0x6b93a4
00000000006b93a0	str	x19, [x8, #0x18]
00000000006b93a4	ldr	x8, [x20, #0x78]
00000000006b93a8	ldr	x9, [x19, #0x78]
00000000006b93ac	str	x9, [x20, #0x78]
00000000006b93b0	str	x8, [x19, #0x78]
00000000006b93b4	ldr	x9, [x20, #0x78]
00000000006b93b8	cbz	x9, 0x6b93c0
00000000006b93bc	str	x20, [x9, #0x8e8]
00000000006b93c0	cbz	x8, 0x6b93c8
00000000006b93c4	str	x19, [x8, #0x8e8]
00000000006b93c8	ldr	x8, [x20, #0x80]
00000000006b93cc	ldr	x9, [x19, #0x80]
00000000006b93d0	str	x9, [x20, #0x80]
00000000006b93d4	str	x8, [x19, #0x80]
00000000006b93d8	ldr	x9, [x20, #0x80]
00000000006b93dc	cbz	x9, 0x6b93e4
00000000006b93e0	str	x20, [x9, #0x388]
00000000006b93e4	cbz	x8, 0x6b93ec
00000000006b93e8	str	x19, [x8, #0x388]
00000000006b93ec	ldr	x0, [x20, #0xc0]
00000000006b93f0	ldr	x8, [x19, #0xc0]
00000000006b93f4	str	x8, [x20, #0xc0]
00000000006b93f8	str	x0, [x19, #0xc0]
00000000006b93fc	ldr	x8, [x20, #0xc0]
00000000006b9400	cbz	x8, 0x6b9414
00000000006b9404	mov	x0, x8
00000000006b9408	mov	x1, x20
00000000006b940c	bl	__ZN18ccTautomerAnalysis14OnChangeParentEPK10ccMolecule
00000000006b9410	ldr	x0, [x19, #0xc0]
00000000006b9414	cbz	x0, 0x6b942c
00000000006b9418	mov	x1, x19
00000000006b941c	ldp	x29, x30, [sp, #0x20]
00000000006b9420	ldp	x20, x19, [sp, #0x10]
00000000006b9424	ldp	x22, x21, [sp], #0x30
00000000006b9428	b	__ZN18ccTautomerAnalysis14OnChangeParentEPK10ccMolecule
00000000006b942c	ldp	x29, x30, [sp, #0x20]
00000000006b9430	ldp	x20, x19, [sp, #0x10]
00000000006b9434	ldp	x22, x21, [sp], #0x30
00000000006b9438	ret
```

### `ccMolecule::Empty(bool)`

- **符号原名**：`__ZN10ccMolecule5EmptyEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：153 行

```asm
00000000006b5934	sub	sp, sp, #0x60
00000000006b5938	stp	x24, x23, [sp, #0x20]
00000000006b593c	stp	x22, x21, [sp, #0x30]
00000000006b5940	stp	x20, x19, [sp, #0x40]
00000000006b5944	stp	x29, x30, [sp, #0x50]
00000000006b5948	add	x29, sp, #0x50
00000000006b594c	mov	x20, x1
00000000006b5950	mov	x19, x0
00000000006b5954	ldr	x8, [x0]
00000000006b5958	ldr	x8, [x8, #0x128]
00000000006b595c	blr	x8
00000000006b5960	mov	x21, x0
00000000006b5964	ldr	x8, [x19]
00000000006b5968	ldr	x8, [x8, #0x130]
00000000006b596c	mov	x0, x19
00000000006b5970	blr	x8
00000000006b5974	cmp	w0, #0x1
00000000006b5978	b.lt	0x6b59ac
00000000006b597c	mov	w8, w0
00000000006b5980	add	x22, x8, #0x1
00000000006b5984	sub	w8, w22, #0x2
00000000006b5988	ldr	x9, [x19, #0xe0]
00000000006b598c	ldr	x0, [x9, w8, uxtw #3]
00000000006b5990	cbz	x0, 0x6b59a0
00000000006b5994	ldr	x8, [x0]
00000000006b5998	ldr	x8, [x8, #0x8]
00000000006b599c	blr	x8
00000000006b59a0	sub	x22, x22, #0x1
00000000006b59a4	cmp	x22, #0x1
00000000006b59a8	b.hi	0x6b5984
00000000006b59ac	ldr	x8, [x19]
00000000006b59b0	ldr	x8, [x8, #0x138]
00000000006b59b4	mov	x0, x19
00000000006b59b8	blr	x8
00000000006b59bc	cmp	w0, #0x1
00000000006b59c0	b.lt	0x6b59f4
00000000006b59c4	mov	w8, w0
00000000006b59c8	add	x22, x8, #0x1
00000000006b59cc	sub	w8, w22, #0x2
00000000006b59d0	ldr	x9, [x19, #0xf8]
00000000006b59d4	ldr	x0, [x9, w8, uxtw #3]
00000000006b59d8	cbz	x0, 0x6b59e8
00000000006b59dc	ldr	x8, [x0]
00000000006b59e0	ldr	x8, [x8, #0x8]
00000000006b59e4	blr	x8
00000000006b59e8	sub	x22, x22, #0x1
00000000006b59ec	cmp	x22, #0x1
00000000006b59f0	b.hi	0x6b59cc
00000000006b59f4	ldr	x8, [x19, #0xe0]
00000000006b59f8	str	x8, [x19, #0xe8]
00000000006b59fc	ldr	x8, [x19, #0xf8]
00000000006b5a00	str	x8, [x19, #0x100]
00000000006b5a04	ldp	x23, x8, [x19, #0xa8]
00000000006b5a08	cmp	x8, x23
00000000006b5a0c	b.eq	0x6b5a34
00000000006b5a10	sub	x22, x8, #0xb0
00000000006b5a14	mov	x24, x22
00000000006b5a18	ldr	x8, [x24], #-0xb0
00000000006b5a1c	ldr	x8, [x8]
00000000006b5a20	mov	x0, x22
00000000006b5a24	blr	x8
00000000006b5a28	cmp	x22, x23
00000000006b5a2c	mov	x22, x24
00000000006b5a30	b.ne	0x6b5a18
00000000006b5a34	str	x23, [x19, #0xb0]
00000000006b5a38	ldp	x22, x8, [x19, #0x90]
00000000006b5a3c	cmp	x22, x8
00000000006b5a40	b.eq	0x6b5a6c
00000000006b5a44	ldr	x0, [x22]
00000000006b5a48	cbz	x0, 0x6b5a5c
00000000006b5a4c	ldr	x8, [x0]
00000000006b5a50	ldr	x8, [x8, #0x8]
00000000006b5a54	blr	x8
00000000006b5a58	ldr	x8, [x19, #0x98]
00000000006b5a5c	add	x22, x22, #0x8
00000000006b5a60	cmp	x22, x8
00000000006b5a64	b.ne	0x6b5a44
00000000006b5a68	ldr	x22, [x19, #0x90]
00000000006b5a6c	str	x22, [x19, #0x98]
00000000006b5a70	ldr	x0, [x19, #0x58]
00000000006b5a74	cbz	x0, 0x6b5a84
00000000006b5a78	ldr	x8, [x0]
00000000006b5a7c	ldr	x8, [x8, #0x8]
00000000006b5a80	blr	x8
00000000006b5a84	str	xzr, [x19, #0x58]
00000000006b5a88	ldr	x0, [x19, #0x60]
00000000006b5a8c	cbz	x0, 0x6b5a9c
00000000006b5a90	ldr	x8, [x0]
00000000006b5a94	ldr	x8, [x8, #0x8]
00000000006b5a98	blr	x8
00000000006b5a9c	str	xzr, [x19, #0x60]
00000000006b5aa0	ldr	x0, [x19, #0x68]
00000000006b5aa4	cbz	x0, 0x6b5ab4
00000000006b5aa8	ldr	x8, [x0]
00000000006b5aac	ldr	x8, [x8, #0x8]
00000000006b5ab0	blr	x8
00000000006b5ab4	str	xzr, [x19, #0x68]
00000000006b5ab8	ldr	x0, [x19, #0x70]
00000000006b5abc	cbz	x0, 0x6b5acc
00000000006b5ac0	ldr	x8, [x0]
00000000006b5ac4	ldr	x8, [x8, #0x8]
00000000006b5ac8	blr	x8
00000000006b5acc	str	xzr, [x19, #0x70]
00000000006b5ad0	ldr	x0, [x19, #0x78]
00000000006b5ad4	cbz	x0, 0x6b5ae4
00000000006b5ad8	ldr	x8, [x0]
00000000006b5adc	ldr	x8, [x8, #0x8]
00000000006b5ae0	blr	x8
00000000006b5ae4	str	xzr, [x19, #0x78]
00000000006b5ae8	ldr	x0, [x19, #0x80]
00000000006b5aec	cbz	x0, 0x6b5afc
00000000006b5af0	ldr	x8, [x0]
00000000006b5af4	ldr	x8, [x8, #0x8]
00000000006b5af8	blr	x8
00000000006b5afc	str	xzr, [x19, #0x80]
00000000006b5b00	ldr	x0, [x19, #0xc0]
00000000006b5b04	cbz	x0, 0x6b5b14
00000000006b5b08	ldr	x8, [x0]
00000000006b5b0c	ldr	x8, [x8, #0x8]
00000000006b5b10	blr	x8
00000000006b5b14	str	xzr, [x19, #0xc0]
00000000006b5b18	mov	x0, x19
00000000006b5b1c	bl	__ZN20ccMoleculeOrReaction5EmptyEv
00000000006b5b20	eor	w8, w20, #0x1
00000000006b5b24	orr	w8, w21, w8
00000000006b5b28	tbnz	w8, #0x0, 0x6b5b64
00000000006b5b2c	ldr	x0, [x19, #0xd0]
00000000006b5b30	cbz	x0, 0x6b5b64
00000000006b5b34	stp	xzr, xzr, [sp, #0x10]
00000000006b5b38	str	xzr, [sp, #0x8]
00000000006b5b3c	ldr	x8, [x0]
00000000006b5b40	ldr	x8, [x8, #0x30]
00000000006b5b44	add	x2, sp, #0x8
00000000006b5b48	mov	x1, x19
00000000006b5b4c	mov	x3, #0x0
00000000006b5b50	blr	x8
00000000006b5b54	ldr	x0, [sp, #0x8]
00000000006b5b58	cbz	x0, 0x6b5b64
00000000006b5b5c	str	x0, [sp, #0x10]
00000000006b5b60	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006b5b64	ldp	x29, x30, [sp, #0x50]
00000000006b5b68	ldp	x20, x19, [sp, #0x40]
00000000006b5b6c	ldp	x22, x21, [sp, #0x30]
00000000006b5b70	ldp	x24, x23, [sp, #0x20]
00000000006b5b74	add	sp, sp, #0x60
00000000006b5b78	ret
00000000006b5b7c	mov	x19, x0
00000000006b5b80	ldr	x0, [sp, #0x8]
00000000006b5b84	cbz	x0, 0x6b5b90
00000000006b5b88	str	x0, [sp, #0x10]
00000000006b5b8c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006b5b90	mov	x0, x19
00000000006b5b94	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccMolecule::DeleteAB(ccSet const&, ccSet const&, ccMoleculeOrReaction::AdjacentBondsDirective, ccMoleculeOrReaction::CompressionDirective, std::__1::vector<int, std::__1::allocator<int>>*, std::__1::vector<int, std::__1::allocator<int>>*)`

- **符号原名**：`__ZN10ccMolecule8DeleteABERK5ccSetS2_N20ccMoleculeOrReaction22AdjacentBondsDirectiveENS3_20CompressionDirectiveEPNSt3__16vectorIiNS6_9allocatorIiEEEESB_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：144 行

```asm
00000000006b8474	sub	sp, sp, #0x110
00000000006b8478	stp	x28, x27, [sp, #0xb0]
00000000006b847c	stp	x26, x25, [sp, #0xc0]
00000000006b8480	stp	x24, x23, [sp, #0xd0]
00000000006b8484	stp	x22, x21, [sp, #0xe0]
00000000006b8488	stp	x20, x19, [sp, #0xf0]
00000000006b848c	stp	x29, x30, [sp, #0x100]
00000000006b8490	add	x29, sp, #0x100
00000000006b8494	mov	x19, x6
00000000006b8498	mov	x20, x5
00000000006b849c	mov	x22, x4
00000000006b84a0	mov	x24, x3
00000000006b84a4	mov	x25, x2
00000000006b84a8	mov	x23, x1
00000000006b84ac	mov	x21, x0
00000000006b84b0	ldr	w8, [x1, #0x50]
00000000006b84b4	ldr	w9, [x2, #0x50]
00000000006b84b8	and	w8, w8, w9
00000000006b84bc	cmn	w8, #0x1
00000000006b84c0	cset	w26, eq
00000000006b84c4	cbz	w4, 0x6b84cc
00000000006b84c8	cbz	w26, 0x6b854c
00000000006b84cc	cbz	x20, 0x6b850c
00000000006b84d0	ldr	x8, [x21]
00000000006b84d4	ldr	x8, [x8, #0x130]
00000000006b84d8	mov	x0, x21
00000000006b84dc	blr	x8
00000000006b84e0	sxtw	x1, w0
00000000006b84e4	mov	x0, x20
00000000006b84e8	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEm
00000000006b84ec	ldp	x8, x9, [x20]
00000000006b84f0	cmp	x8, x9
00000000006b84f4	b.eq	0x6b850c
00000000006b84f8	mov	w10, #0x0
00000000006b84fc	str	w10, [x8], #0x4
00000000006b8500	add	w10, w10, #0x1
00000000006b8504	cmp	x8, x9
00000000006b8508	b.ne	0x6b84fc
00000000006b850c	cbz	x19, 0x6b854c
00000000006b8510	ldr	x8, [x21]
00000000006b8514	ldr	x8, [x8, #0x138]
00000000006b8518	mov	x0, x21
00000000006b851c	blr	x8
00000000006b8520	sxtw	x1, w0
00000000006b8524	mov	x0, x19
00000000006b8528	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEm
00000000006b852c	ldp	x8, x9, [x19]
00000000006b8530	cmp	x8, x9
00000000006b8534	b.eq	0x6b854c
00000000006b8538	mov	w10, #0x0
00000000006b853c	str	w10, [x8], #0x4
00000000006b8540	add	w10, w10, #0x1
00000000006b8544	cmp	x8, x9
00000000006b8548	b.ne	0x6b853c
00000000006b854c	tbnz	w26, #0x0, 0x6b8664
00000000006b8550	add	x0, sp, #0x58
00000000006b8554	mov	x1, x25
00000000006b8558	bl	__ZN5ccSetC1ERKS_
00000000006b855c	cbz	w24, 0x6b8584
00000000006b8560	mov	x8, sp
00000000006b8564	mov	x0, x21
00000000006b8568	mov	x1, x23
00000000006b856c	bl	__ZNK10ccMolecule8Alpha_ABERK5ccSet
00000000006b8570	add	x0, sp, #0x58
00000000006b8574	mov	x1, sp
00000000006b8578	bl	__ZN5ccSetpLERKS_
00000000006b857c	mov	x0, sp
00000000006b8580	bl	__ZN5ccSetD1Ev
00000000006b8584	add	x0, sp, #0x58
00000000006b8588	mov	w1, #-0x1
00000000006b858c	bl	__ZNK5ccSet7NextMemEi
00000000006b8590	mov	x24, x0
00000000006b8594	cmn	w24, #0x1
00000000006b8598	b.eq	0x6b85dc
00000000006b859c	ldr	x8, [x21]
00000000006b85a0	ldr	x8, [x8, #0x1a0]
00000000006b85a4	mov	x0, x21
00000000006b85a8	mov	x1, x24
00000000006b85ac	blr	x8
00000000006b85b0	cbz	x0, 0x6b85c0
00000000006b85b4	ldr	x8, [x0]
00000000006b85b8	ldr	x8, [x8, #0x8]
00000000006b85bc	blr	x8
00000000006b85c0	ldr	x8, [x21, #0xf8]
00000000006b85c4	str	xzr, [x8, w24, sxtw #3]
00000000006b85c8	add	x0, sp, #0x58
00000000006b85cc	mov	x1, x24
00000000006b85d0	bl	__ZNK5ccSet7NextMemEi
00000000006b85d4	mov	x24, x0
00000000006b85d8	b	0x6b8594
00000000006b85dc	mov	x0, x23
00000000006b85e0	mov	w1, #-0x1
00000000006b85e4	bl	__ZNK5ccSet7NextMemEi
00000000006b85e8	mov	x24, x0
00000000006b85ec	cmn	w24, #0x1
00000000006b85f0	b.eq	0x6b8634
00000000006b85f4	ldr	x8, [x21]
00000000006b85f8	ldr	x8, [x8, #0x190]
00000000006b85fc	mov	x0, x21
00000000006b8600	mov	x1, x24
00000000006b8604	blr	x8
00000000006b8608	cbz	x0, 0x6b8618
00000000006b860c	ldr	x8, [x0]
00000000006b8610	ldr	x8, [x8, #0x8]
00000000006b8614	blr	x8
00000000006b8618	ldr	x8, [x21, #0xe0]
00000000006b861c	str	xzr, [x8, w24, sxtw #3]
00000000006b8620	mov	x0, x23
00000000006b8624	mov	x1, x24
00000000006b8628	bl	__ZNK5ccSet7NextMemEi
00000000006b862c	mov	x24, x0
00000000006b8630	b	0x6b85ec
00000000006b8634	cbz	w22, 0x6b864c
00000000006b8638	mov	x0, x21
00000000006b863c	mov	x1, x20
00000000006b8640	mov	x2, x19
00000000006b8644	bl	__ZN10ccMolecule8CompressEPNSt3__16vectorIiNS0_9allocatorIiEEEES5_
00000000006b8648	b	0x6b865c
00000000006b864c	ldr	x8, [x21]
00000000006b8650	ldr	x8, [x8, #0x28]
00000000006b8654	mov	x0, x21
00000000006b8658	blr	x8
00000000006b865c	add	x0, sp, #0x58
00000000006b8660	bl	__ZN5ccSetD1Ev
00000000006b8664	ldp	x29, x30, [sp, #0x100]
00000000006b8668	ldp	x20, x19, [sp, #0xf0]
00000000006b866c	ldp	x22, x21, [sp, #0xe0]
00000000006b8670	ldp	x24, x23, [sp, #0xd0]
00000000006b8674	ldp	x26, x25, [sp, #0xc0]
00000000006b8678	ldp	x28, x27, [sp, #0xb0]
00000000006b867c	add	sp, sp, #0x110
00000000006b8680	ret
00000000006b8684	mov	x19, x0
00000000006b8688	mov	x0, sp
00000000006b868c	bl	__ZN5ccSetD1Ev
00000000006b8690	b	0x6b86a4
00000000006b8694	b	0x6b86a0
00000000006b8698	b	0x6b86a0
00000000006b869c	b	0x6b86a0
00000000006b86a0	mov	x19, x0
00000000006b86a4	add	x0, sp, #0x58
00000000006b86a8	bl	__ZN5ccSetD1Ev
00000000006b86ac	mov	x0, x19
00000000006b86b0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccMolecule::IsChiralCompound() const`

- **符号原名**：`__ZNK10ccMolecule16IsChiralCompoundEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：135 行

```asm
00000000006bd640	sub	sp, sp, #0xb0
00000000006bd644	stp	x24, x23, [sp, #0x70]
00000000006bd648	stp	x22, x21, [sp, #0x80]
00000000006bd64c	stp	x20, x19, [sp, #0x90]
00000000006bd650	stp	x29, x30, [sp, #0xa0]
00000000006bd654	add	x29, sp, #0xa0
00000000006bd658	mov	x19, x0
00000000006bd65c	ldrb	w8, [x0, #0xca]
00000000006bd660	cbz	w8, 0x6bd674
00000000006bd664	ldrb	w8, [x19, #0xcb]
00000000006bd668	cmp	w8, #0x0
00000000006bd66c	cset	w21, ne
00000000006bd670	b	0x6bd7d8
00000000006bd674	mov	x0, sp
00000000006bd678	mov	x1, x19
00000000006bd67c	bl	__ZN16ccFragEnumeratorC2ERK20ccMoleculeOrReaction
00000000006bd680	mov	x0, sp
00000000006bd684	bl	__ZN16ccFragEnumerator12NumFragmentsEv
00000000006bd688	cmp	w0, #0x2
00000000006bd68c	b.lo	0x6bd6fc
00000000006bd690	mov	w8, #0x0
00000000006bd694	mov	x20, x8
00000000006bd698	mov	x0, sp
00000000006bd69c	bl	__ZN16ccFragEnumerator12NumFragmentsEv
00000000006bd6a0	mov	x22, x0
00000000006bd6a4	cmp	w20, w0
00000000006bd6a8	cset	w21, lo
00000000006bd6ac	b.hs	0x6bd6e4
00000000006bd6b0	mov	x0, sp
00000000006bd6b4	mov	x1, x20
00000000006bd6b8	bl	__ZN16ccFragEnumerator11GetFragmentEj
00000000006bd6bc	mov	x23, x0
00000000006bd6c0	bl	__ZNK10ccMolecule16IsChiralCompoundEv
00000000006bd6c4	mov	x24, x0
00000000006bd6c8	cbz	x23, 0x6bd6dc
00000000006bd6cc	ldr	x8, [x23]
00000000006bd6d0	ldr	x8, [x8, #0x8]
00000000006bd6d4	mov	x0, x23
00000000006bd6d8	blr	x8
00000000006bd6dc	add	w8, w20, #0x1
00000000006bd6e0	tbz	w24, #0x0, 0x6bd694
00000000006bd6e4	cmp	w20, w22
00000000006bd6e8	cset	w8, lo
00000000006bd6ec	strb	w8, [x19, #0xcb]
00000000006bd6f0	mov	w8, #0x1
00000000006bd6f4	strb	w8, [x19, #0xca]
00000000006bd6f8	b	0x6bd7a4
00000000006bd6fc	mov	w0, #0x118
00000000006bd700	bl	0x889298 ; symbol stub for: __Znwm
00000000006bd704	mov	x20, x0
00000000006bd708	mov	x1, x19
00000000006bd70c	bl	__ZN10ccMoleculeC2ERKS_
00000000006bd710	mov	x0, x20
00000000006bd714	mov	w1, #0x0
00000000006bd718	mov	x2, #0x0
00000000006bd71c	bl	__Z11ccNormalizeR10ccMoleculetPP5ccErr
00000000006bd720	mov	x0, x20
00000000006bd724	bl	__ZNK10ccMolecule18GetGraphicalStereoEv
00000000006bd728	ldr	w8, [x0, #0x8b0]
00000000006bd72c	cmn	w8, #0x1
00000000006bd730	b.eq	0x6bd73c
00000000006bd734	mov	w21, #0x1
00000000006bd738	b	0x6bd794
00000000006bd73c	mov	x0, x20
00000000006bd740	bl	__ZNK10ccMolecule9GetStereoEv
00000000006bd744	mov	x21, x0
00000000006bd748	ldr	w0, [x0, #0x8c]
00000000006bd74c	tbz	w0, #0x1f, 0x6bd75c
00000000006bd750	add	x0, x21, #0x38
00000000006bd754	bl	__ZNK5ccSet14CountTotalBitsEv
00000000006bd758	str	w0, [x21, #0x8c]
00000000006bd75c	cmp	w0, #0x1
00000000006bd760	b.eq	0x6bd774
00000000006bd764	cbnz	w0, 0x6bd77c
00000000006bd768	mov	w21, #0x0
00000000006bd76c	strb	wzr, [x19, #0xcb]
00000000006bd770	b	0x6bd78c
00000000006bd774	mov	w21, #0x1
00000000006bd778	b	0x6bd788
00000000006bd77c	mov	x0, x20
00000000006bd780	bl	__ZNK10ccMolecule14IsMesoCompoundEv
00000000006bd784	eor	w21, w0, #0x1
00000000006bd788	strb	w21, [x19, #0xcb]
00000000006bd78c	mov	w8, #0x1
00000000006bd790	strb	w8, [x19, #0xca]
00000000006bd794	ldr	x8, [x20]
00000000006bd798	ldr	x8, [x8, #0x8]
00000000006bd79c	mov	x0, x20
00000000006bd7a0	blr	x8
00000000006bd7a4	adrp	x8, 769 ; 0x9be000
00000000006bd7a8	add	x8, x8, #0xed0
00000000006bd7ac	add	x8, x8, #0x10
00000000006bd7b0	str	x8, [sp]
00000000006bd7b4	mov	x8, sp
00000000006bd7b8	add	x0, x8, #0x38
00000000006bd7bc	bl	__ZN10ccSetArrayD1Ev
00000000006bd7c0	ldr	x0, [sp, #0x20]
00000000006bd7c4	cbz	x0, 0x6bd7d0
00000000006bd7c8	str	x0, [sp, #0x28]
00000000006bd7cc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006bd7d0	mov	x0, sp
00000000006bd7d4	bl	__ZN8ccObjectD2Ev
00000000006bd7d8	mov	x0, x21
00000000006bd7dc	ldp	x29, x30, [sp, #0xa0]
00000000006bd7e0	ldp	x20, x19, [sp, #0x90]
00000000006bd7e4	ldp	x22, x21, [sp, #0x80]
00000000006bd7e8	ldp	x24, x23, [sp, #0x70]
00000000006bd7ec	add	sp, sp, #0xb0
00000000006bd7f0	ret
00000000006bd7f4	b	0x6bd7fc
00000000006bd7f8	b	0x6bd7fc
00000000006bd7fc	mov	x19, x0
00000000006bd800	ldr	x8, [x20]
00000000006bd804	ldr	x8, [x8, #0x8]
00000000006bd808	mov	x0, x20
00000000006bd80c	b	0x6bd83c
00000000006bd810	mov	x19, x0
00000000006bd814	mov	x0, x20
00000000006bd818	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006bd81c	b	0x6bd84c
00000000006bd820	b	0x6bd848
00000000006bd824	b	0x6bd848
00000000006bd828	mov	x19, x0
00000000006bd82c	cbz	x23, 0x6bd84c
00000000006bd830	ldr	x8, [x23]
00000000006bd834	ldr	x8, [x8, #0x8]
00000000006bd838	mov	x0, x23
00000000006bd83c	blr	x8
00000000006bd840	b	0x6bd84c
00000000006bd844	b	0x6bd848
00000000006bd848	mov	x19, x0
00000000006bd84c	mov	x0, sp
00000000006bd850	bl	__ZN16ccFragEnumeratorD1Ev
00000000006bd854	mov	x0, x19
00000000006bd858	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccMolecule::ClearStoichiometry()`

- **符号原名**：`__ZN10ccMolecule18ClearStoichiometryEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：121 行

```asm
00000000006b138c	sub	sp, sp, #0x80
00000000006b1390	stp	x28, x27, [sp, #0x20]
00000000006b1394	stp	x26, x25, [sp, #0x30]
00000000006b1398	stp	x24, x23, [sp, #0x40]
00000000006b139c	stp	x22, x21, [sp, #0x50]
00000000006b13a0	stp	x20, x19, [sp, #0x60]
00000000006b13a4	stp	x29, x30, [sp, #0x70]
00000000006b13a8	add	x29, sp, #0x70
00000000006b13ac	stp	xzr, xzr, [sp, #0x8]
00000000006b13b0	str	xzr, [sp, #0x18]
00000000006b13b4	ldp	x9, x8, [x0, #0x90]
00000000006b13b8	sub	x8, x8, x9
00000000006b13bc	lsr	x9, x8, #3
00000000006b13c0	cmp	w9, #0x1
00000000006b13c4	b.lt	0x6b1524
00000000006b13c8	mov	x19, x0
00000000006b13cc	add	x9, sp, #0x8
00000000006b13d0	add	x20, x9, #0x10
00000000006b13d4	ubfx	x23, x8, #3, #32
00000000006b13d8	mov	x24, #0x7ffffffffffffff8
00000000006b13dc	mov	x25, #0x1fffffffffffffff
00000000006b13e0	sub	x26, x23, #0x1
00000000006b13e4	ldr	x8, [x19, #0x90]
00000000006b13e8	ldr	x0, [x8, w26, uxtw #3]
00000000006b13ec	bl	__ZN18ccMoleculeProperty24ClearNestedStoichiometryEv
00000000006b13f0	and	x21, x26, #0xffffffff
00000000006b13f4	ldr	x22, [x19, #0x90]
00000000006b13f8	ldr	x8, [x22, x21, lsl #3]
00000000006b13fc	ldr	w9, [x8, #0x8]
00000000006b1400	cmp	w9, #0x10
00000000006b1404	b.ne	0x6b14d4
00000000006b1408	ldp	x10, x9, [sp, #0x10]
00000000006b140c	cmp	x10, x9
00000000006b1410	b.hs	0x6b1420
00000000006b1414	str	x8, [x10], #0x8
00000000006b1418	str	x10, [sp, #0x10]
00000000006b141c	b	0x6b14ac
00000000006b1420	ldr	x11, [sp, #0x8]
00000000006b1424	sub	x10, x10, x11
00000000006b1428	asr	x27, x10, #3
00000000006b142c	add	x10, x27, #0x1
00000000006b1430	lsr	x12, x10, #61
00000000006b1434	cbnz	x12, 0x6b1544
00000000006b1438	sub	x9, x9, x11
00000000006b143c	asr	x11, x9, #2
00000000006b1440	cmp	x11, x10
00000000006b1444	csel	x10, x11, x10, hi
00000000006b1448	cmp	x9, x24
00000000006b144c	csel	x1, x10, x25, lo
00000000006b1450	cbz	x1, 0x6b1464
00000000006b1454	mov	x0, x20
00000000006b1458	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP18ccMoleculePropertyEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000006b145c	ldr	x8, [x22, x21, lsl #3]
00000000006b1460	b	0x6b1468
00000000006b1464	mov	x0, #0x0
00000000006b1468	add	x9, x0, x27, lsl #3
00000000006b146c	mov	x10, x9
00000000006b1470	str	x8, [x10], #0x8
00000000006b1474	ldp	x11, x8, [sp, #0x8]
00000000006b1478	cmp	x8, x11
00000000006b147c	b.eq	0x6b1494
00000000006b1480	ldr	x12, [x8, #-0x8]!
00000000006b1484	str	x12, [x9, #-0x8]!
00000000006b1488	cmp	x8, x11
00000000006b148c	b.ne	0x6b1480
00000000006b1490	ldr	x8, [sp, #0x8]
00000000006b1494	add	x11, x0, x1, lsl #3
00000000006b1498	stp	x9, x10, [sp, #0x8]
00000000006b149c	str	x11, [sp, #0x18]
00000000006b14a0	cbz	x8, 0x6b14ac
00000000006b14a4	mov	x0, x8
00000000006b14a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006b14ac	ldp	x8, x9, [x19, #0x90]
00000000006b14b0	add	x21, x8, x21, lsl #3
00000000006b14b4	add	x1, x21, #0x8
00000000006b14b8	subs	x22, x9, x1
00000000006b14bc	b.eq	0x6b14cc
00000000006b14c0	mov	x0, x21
00000000006b14c4	mov	x2, x22
00000000006b14c8	bl	0x889694 ; symbol stub for: _memmove
00000000006b14cc	add	x8, x21, x22
00000000006b14d0	str	x8, [x19, #0x98]
00000000006b14d4	cmp	x23, #0x1
00000000006b14d8	mov	x23, x26
00000000006b14dc	b.gt	0x6b13e0
00000000006b14e0	ldp	x19, x0, [sp, #0x8]
00000000006b14e4	cmp	x19, x0
00000000006b14e8	b.eq	0x6b1518
00000000006b14ec	ldr	x8, [x19]
00000000006b14f0	cbz	x8, 0x6b1508
00000000006b14f4	ldr	x9, [x8]
00000000006b14f8	ldr	x9, [x9, #0x8]
00000000006b14fc	mov	x0, x8
00000000006b1500	blr	x9
00000000006b1504	ldr	x0, [sp, #0x10]
00000000006b1508	add	x19, x19, #0x8
00000000006b150c	cmp	x19, x0
00000000006b1510	b.ne	0x6b14ec
00000000006b1514	ldr	x0, [sp, #0x8]
00000000006b1518	cbz	x0, 0x6b1524
00000000006b151c	str	x0, [sp, #0x10]
00000000006b1520	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006b1524	ldp	x29, x30, [sp, #0x70]
00000000006b1528	ldp	x20, x19, [sp, #0x60]
00000000006b152c	ldp	x22, x21, [sp, #0x50]
00000000006b1530	ldp	x24, x23, [sp, #0x40]
00000000006b1534	ldp	x26, x25, [sp, #0x30]
00000000006b1538	ldp	x28, x27, [sp, #0x20]
00000000006b153c	add	sp, sp, #0x80
00000000006b1540	ret
00000000006b1544	add	x0, sp, #0x8
00000000006b1548	bl	__ZNKSt3__16vectorIP18ccMoleculePropertyNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
00000000006b154c	brk	#0x1
00000000006b1550	b	0x6b1554
00000000006b1554	mov	x19, x0
00000000006b1558	ldr	x0, [sp, #0x8]
00000000006b155c	cbz	x0, 0x6b1568
00000000006b1560	str	x0, [sp, #0x10]
00000000006b1564	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006b1568	mov	x0, x19
00000000006b156c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccMolecule::DeleteAB_new(ccSet const&, ccSet const&, ccMoleculeOrReaction::AdjacentBondsDirective, ccMoleculeOrReaction::CompressionDirective, ccRenumberingMap*)`

- **符号原名**：`__ZN10ccMolecule12DeleteAB_newERK5ccSetS2_N20ccMoleculeOrReaction22AdjacentBondsDirectiveENS3_20CompressionDirectiveEP16ccRenumberingMap`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：112 行

```asm
00000000006b86b4	sub	sp, sp, #0xf0
00000000006b86b8	stp	x24, x23, [sp, #0xb0]
00000000006b86bc	stp	x22, x21, [sp, #0xc0]
00000000006b86c0	stp	x20, x19, [sp, #0xd0]
00000000006b86c4	stp	x29, x30, [sp, #0xe0]
00000000006b86c8	add	x29, sp, #0xe0
00000000006b86cc	mov	x19, x5
00000000006b86d0	mov	x21, x4
00000000006b86d4	mov	x23, x3
00000000006b86d8	mov	x20, x1
00000000006b86dc	mov	x22, x0
00000000006b86e0	add	x0, sp, #0x58
00000000006b86e4	mov	x1, x2
00000000006b86e8	bl	__ZN5ccSetC1ERKS_
00000000006b86ec	cbz	w23, 0x6b8714
00000000006b86f0	mov	x8, sp
00000000006b86f4	mov	x0, x22
00000000006b86f8	mov	x1, x20
00000000006b86fc	bl	__ZNK10ccMolecule8Alpha_ABERK5ccSet
00000000006b8700	add	x0, sp, #0x58
00000000006b8704	mov	x1, sp
00000000006b8708	bl	__ZN5ccSetpLERKS_
00000000006b870c	mov	x0, sp
00000000006b8710	bl	__ZN5ccSetD1Ev
00000000006b8714	ldr	w8, [x20, #0x50]
00000000006b8718	ldr	w9, [sp, #0xa8]
00000000006b871c	cmn	w8, #0x1
00000000006b8720	ccmn	w9, #0x1, #0x0, eq
00000000006b8724	b.eq	0x6b8820
00000000006b8728	add	x0, sp, #0x58
00000000006b872c	mov	w1, #-0x1
00000000006b8730	bl	__ZNK5ccSet7NextMemEi
00000000006b8734	mov	x23, x0
00000000006b8738	cmn	w23, #0x1
00000000006b873c	b.eq	0x6b8780
00000000006b8740	ldr	x8, [x22]
00000000006b8744	ldr	x8, [x8, #0x1a0]
00000000006b8748	mov	x0, x22
00000000006b874c	mov	x1, x23
00000000006b8750	blr	x8
00000000006b8754	cbz	x0, 0x6b8764
00000000006b8758	ldr	x8, [x0]
00000000006b875c	ldr	x8, [x8, #0x8]
00000000006b8760	blr	x8
00000000006b8764	ldr	x8, [x22, #0xf8]
00000000006b8768	str	xzr, [x8, w23, sxtw #3]
00000000006b876c	add	x0, sp, #0x58
00000000006b8770	mov	x1, x23
00000000006b8774	bl	__ZNK5ccSet7NextMemEi
00000000006b8778	mov	x23, x0
00000000006b877c	b	0x6b8738
00000000006b8780	mov	x0, x20
00000000006b8784	mov	w1, #-0x1
00000000006b8788	bl	__ZNK5ccSet7NextMemEi
00000000006b878c	mov	x23, x0
00000000006b8790	cmn	w23, #0x1
00000000006b8794	b.eq	0x6b87d8
00000000006b8798	ldr	x8, [x22]
00000000006b879c	ldr	x8, [x8, #0x190]
00000000006b87a0	mov	x0, x22
00000000006b87a4	mov	x1, x23
00000000006b87a8	blr	x8
00000000006b87ac	cbz	x0, 0x6b87bc
00000000006b87b0	ldr	x8, [x0]
00000000006b87b4	ldr	x8, [x8, #0x8]
00000000006b87b8	blr	x8
00000000006b87bc	ldr	x8, [x22, #0xe0]
00000000006b87c0	str	xzr, [x8, w23, sxtw #3]
00000000006b87c4	mov	x0, x20
00000000006b87c8	mov	x1, x23
00000000006b87cc	bl	__ZNK5ccSet7NextMemEi
00000000006b87d0	mov	x23, x0
00000000006b87d4	b	0x6b8790
00000000006b87d8	cmp	w21, #0x1
00000000006b87dc	b.ne	0x6b87f4
00000000006b87e0	mov	x0, x22
00000000006b87e4	mov	x1, #0x0
00000000006b87e8	mov	x2, #0x0
00000000006b87ec	bl	__ZN10ccMolecule8CompressEPNSt3__16vectorIiNS0_9allocatorIiEEEES5_
00000000006b87f0	b	0x6b8804
00000000006b87f4	ldr	x8, [x22]
00000000006b87f8	ldr	x8, [x8, #0x28]
00000000006b87fc	mov	x0, x22
00000000006b8800	blr	x8
00000000006b8804	cbz	x19, 0x6b8820
00000000006b8808	cmp	w21, #0x1
00000000006b880c	cset	w3, eq
00000000006b8810	add	x2, sp, #0x58
00000000006b8814	mov	x0, x19
00000000006b8818	mov	x1, x20
00000000006b881c	bl	__ZN16ccRenumberingMap13NoteDeletionsERK5ccSetS2_b
00000000006b8820	add	x0, sp, #0x58
00000000006b8824	bl	__ZN5ccSetD1Ev
00000000006b8828	ldp	x29, x30, [sp, #0xe0]
00000000006b882c	ldp	x20, x19, [sp, #0xd0]
00000000006b8830	ldp	x22, x21, [sp, #0xc0]
00000000006b8834	ldp	x24, x23, [sp, #0xb0]
00000000006b8838	add	sp, sp, #0xf0
00000000006b883c	ret
00000000006b8840	mov	x19, x0
00000000006b8844	mov	x0, sp
00000000006b8848	bl	__ZN5ccSetD1Ev
00000000006b884c	b	0x6b8864
00000000006b8850	b	0x6b8860
00000000006b8854	b	0x6b8860
00000000006b8858	b	0x6b8860
00000000006b885c	b	0x6b8860
00000000006b8860	mov	x19, x0
00000000006b8864	add	x0, sp, #0x58
00000000006b8868	bl	__ZN5ccSetD1Ev
00000000006b886c	mov	x0, x19
00000000006b8870	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccMolecule::GetFormulaString(bool, std::__1::vector<unsigned char, std::__1::allocator<unsigned char>>*, bool, bool) const`

- **符号原名**：`__ZNK10ccMolecule16GetFormulaStringEbPNSt3__16vectorIhNS0_9allocatorIhEEEEbb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：109 行

```asm
00000000006bb6b4	sub	sp, sp, #0x120
00000000006bb6b8	stp	x26, x25, [sp, #0xd0]
00000000006bb6bc	stp	x24, x23, [sp, #0xe0]
00000000006bb6c0	stp	x22, x21, [sp, #0xf0]
00000000006bb6c4	stp	x20, x19, [sp, #0x100]
00000000006bb6c8	stp	x29, x30, [sp, #0x110]
00000000006bb6cc	add	x29, sp, #0x110
00000000006bb6d0	mov	x21, x4
00000000006bb6d4	mov	x22, x3
00000000006bb6d8	mov	x19, x2
00000000006bb6dc	mov	x23, x0
00000000006bb6e0	mov	x1, x3
00000000006bb6e4	mov	x2, x4
00000000006bb6e8	bl	__ZNK20ccMoleculeOrReaction10GetFormulaEbb
00000000006bb6ec	mov	x20, x0
00000000006bb6f0	mov	x24, x23
00000000006bb6f4	ldr	x25, [x24, #0x90]!
00000000006bb6f8	ldr	x8, [x23, #0x98]
00000000006bb6fc	cmp	x25, x8
00000000006bb700	b.eq	0x6bb81c
00000000006bb704	ldr	x0, [x25], #0x8
00000000006bb708	bl	__ZNK18ccMoleculeProperty28IsOrContainsNonStoichiometryEv
00000000006bb70c	tbz	w0, #0x0, 0x6bb6f8
00000000006bb710	ldr	x8, [x20, #0xd8]
00000000006bb714	cbnz	x8, 0x6bb7dc
00000000006bb718	add	x25, x20, #0xe0
00000000006bb71c	mov	x0, x25
00000000006bb720	bl	__Z13DeleteAndNullINSt3__16vectorIhNS0_9allocatorIhEEEEEvRPT_
00000000006bb724	mov	w0, #0x18
00000000006bb728	bl	0x889298 ; symbol stub for: __Znwm
00000000006bb72c	stp	xzr, xzr, [x0, #0x8]
00000000006bb730	str	xzr, [x0]
00000000006bb734	str	x0, [x20, #0xd8]
00000000006bb738	mov	w0, #0x18
00000000006bb73c	bl	0x889298 ; symbol stub for: __Znwm
00000000006bb740	stp	xzr, xzr, [x0, #0x8]
00000000006bb744	str	xzr, [x0]
00000000006bb748	str	x0, [x20, #0xe0]
00000000006bb74c	ldr	x8, [x23]
00000000006bb750	ldr	x8, [x8, #0x130]
00000000006bb754	mov	x0, x23
00000000006bb758	blr	x8
00000000006bb75c	mov	x1, x0
00000000006bb760	add	x0, sp, #0x78
00000000006bb764	bl	__ZN5ccSetC1Ei
00000000006bb768	add	x0, sp, #0x78
00000000006bb76c	mov	w1, #-0x1
00000000006bb770	bl	__ZN5ccSet4FillEi
00000000006bb774	add	x0, sp, #0x8
00000000006bb778	add	x1, sp, #0x78
00000000006bb77c	bl	__ZN5ccSetC1ERKS_
00000000006bb780	ldr	x3, [x25]
00000000006bb784	add	x8, sp, #0x60
00000000006bb788	add	x1, sp, #0x8
00000000006bb78c	mov	x0, x23
00000000006bb790	mov	x2, x24
00000000006bb794	mov	x4, x22
00000000006bb798	mov	x5, x21
00000000006bb79c	bl	__ZL29GetFormulaStringForPropertiesRK10ccMolecule5ccSetRKNSt3__16vectorIP18ccMoleculePropertyNS3_9allocatorIS6_EEEEPNS4_IhNS7_IhEEEEbb
00000000006bb7a0	ldr	x21, [x20, #0xd8]
00000000006bb7a4	ldrsb	w8, [x21, #0x17]
00000000006bb7a8	tbz	w8, #0x1f, 0x6bb7b4
00000000006bb7ac	ldr	x0, [x21]
00000000006bb7b0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006bb7b4	ldr	q0, [sp, #0x60]
00000000006bb7b8	ldr	x8, [sp, #0x70]
00000000006bb7bc	str	x8, [x21, #0x10]
00000000006bb7c0	str	q0, [x21]
00000000006bb7c4	strb	wzr, [sp, #0x77]
00000000006bb7c8	strb	wzr, [sp, #0x60]
00000000006bb7cc	add	x0, sp, #0x8
00000000006bb7d0	bl	__ZN5ccSetD1Ev
00000000006bb7d4	add	x0, sp, #0x78
00000000006bb7d8	bl	__ZN5ccSetD1Ev
00000000006bb7dc	cbz	x19, 0x6bb7fc
00000000006bb7e0	ldr	x8, [x20, #0xe0]
00000000006bb7e4	cmp	x8, x19
00000000006bb7e8	b.eq	0x6bb7fc
00000000006bb7ec	ldp	x1, x2, [x8]
00000000006bb7f0	sub	x3, x2, x1
00000000006bb7f4	mov	x0, x19
00000000006bb7f8	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEE18__assign_with_sizeB8ue170006IPhS5_EEvT_T0_l
00000000006bb7fc	ldr	x0, [x20, #0xd8]
00000000006bb800	ldp	x29, x30, [sp, #0x110]
00000000006bb804	ldp	x20, x19, [sp, #0x100]
00000000006bb808	ldp	x22, x21, [sp, #0xf0]
00000000006bb80c	ldp	x24, x23, [sp, #0xe0]
00000000006bb810	ldp	x26, x25, [sp, #0xd0]
00000000006bb814	add	sp, sp, #0x120
00000000006bb818	ret
00000000006bb81c	mov	x0, x20
00000000006bb820	mov	x1, x19
00000000006bb824	ldp	x29, x30, [sp, #0x110]
00000000006bb828	ldp	x20, x19, [sp, #0x100]
00000000006bb82c	ldp	x22, x21, [sp, #0xf0]
00000000006bb830	ldp	x24, x23, [sp, #0xe0]
00000000006bb834	ldp	x26, x25, [sp, #0xd0]
00000000006bb838	add	sp, sp, #0x120
00000000006bb83c	b	__ZNK2cs19csFormulaProperties10GetFormulaEPNSt3__16vectorIhNS1_9allocatorIhEEEE
00000000006bb840	mov	x19, x0
00000000006bb844	add	x0, sp, #0x8
00000000006bb848	bl	__ZN5ccSetD1Ev
00000000006bb84c	b	0x6bb858
00000000006bb850	b	0x6bb854
00000000006bb854	mov	x19, x0
00000000006bb858	add	x0, sp, #0x78
00000000006bb85c	bl	__ZN5ccSetD1Ev
00000000006bb860	mov	x0, x19
00000000006bb864	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccMolecule::GetAdjInfo(ccErr**, ccErr**, ccMolecule::CtOptions, bool*) const`

- **符号原名**：`__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：107 行

```asm
00000000006b63b4	sub	sp, sp, #0x60
00000000006b63b8	stp	x24, x23, [sp, #0x20]
00000000006b63bc	stp	x22, x21, [sp, #0x30]
00000000006b63c0	stp	x20, x19, [sp, #0x40]
00000000006b63c4	stp	x29, x30, [sp, #0x50]
00000000006b63c8	add	x29, sp, #0x50
00000000006b63cc	mov	x19, x0
00000000006b63d0	ldr	x0, [x0, #0x58]
00000000006b63d4	cbnz	x0, 0x6b6494
00000000006b63d8	mov	x24, x4
00000000006b63dc	mov	x22, x3
00000000006b63e0	mov	x21, x2
00000000006b63e4	mov	x20, x1
00000000006b63e8	stp	xzr, xzr, [sp, #0x10]
00000000006b63ec	strb	wzr, [sp, #0xf]
00000000006b63f0	mov	w0, #0xd8
00000000006b63f4	bl	0x889298 ; symbol stub for: __Znwm
00000000006b63f8	mov	x23, x0
00000000006b63fc	add	x8, sp, #0xf
00000000006b6400	cmp	x24, #0x0
00000000006b6404	csel	x5, x8, x24, eq
00000000006b6408	add	x2, sp, #0x18
00000000006b640c	add	x3, sp, #0x10
00000000006b6410	mov	x1, x19
00000000006b6414	mov	x4, x22
00000000006b6418	bl	__ZN5ccAdjC1ERK10ccMoleculePP5ccErrS5_NS0_9CtOptionsERb
00000000006b641c	str	x23, [x19, #0x58]
00000000006b6420	ldr	x8, [sp, #0x18]
00000000006b6424	cbz	x8, 0x6b6480
00000000006b6428	ldr	x0, [x19, #0x58]
00000000006b642c	cbz	x0, 0x6b643c
00000000006b6430	ldr	x8, [x0]
00000000006b6434	ldr	x8, [x8, #0x8]
00000000006b6438	blr	x8
00000000006b643c	str	xzr, [x19, #0x58]
00000000006b6440	ldr	x0, [sp, #0x10]
00000000006b6444	cbz	x0, 0x6b6454
00000000006b6448	ldr	x8, [x0]
00000000006b644c	ldr	x8, [x8, #0x8]
00000000006b6450	blr	x8
00000000006b6454	ldr	x0, [sp, #0x18]
00000000006b6458	mov	w1, #0x1
00000000006b645c	mov	w2, #0x1
00000000006b6460	bl	__ZN5ccErr13SetKeyMessageEb8Tristate
00000000006b6464	ldr	x0, [sp, #0x18]
00000000006b6468	mov	w1, #0x7e0
00000000006b646c	bl	__ZN5ccErr5ChainEiz
00000000006b6470	mov	x1, x0
00000000006b6474	str	x0, [sp, #0x18]
00000000006b6478	mov	x0, x20
00000000006b647c	b	0x6b648c
00000000006b6480	ldr	x1, [sp, #0x10]
00000000006b6484	cbz	x1, 0x6b6490
00000000006b6488	mov	x0, x21
00000000006b648c	bl	__Z6SetFREPP5ccErrS0_
00000000006b6490	ldr	x0, [x19, #0x58]
00000000006b6494	ldp	x29, x30, [sp, #0x50]
00000000006b6498	ldp	x20, x19, [sp, #0x40]
00000000006b649c	ldp	x22, x21, [sp, #0x30]
00000000006b64a0	ldp	x24, x23, [sp, #0x20]
00000000006b64a4	add	sp, sp, #0x60
00000000006b64a8	ret
00000000006b64ac	mov	x22, x1
00000000006b64b0	mov	x24, x0
00000000006b64b4	mov	x0, x23
00000000006b64b8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006b64bc	b	0x6b64c8
00000000006b64c0	mov	x22, x1
00000000006b64c4	mov	x24, x0
00000000006b64c8	mov	x0, x24
00000000006b64cc	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
00000000006b64d0	cmp	w22, #0x2
00000000006b64d4	b.eq	0x6b64fc
00000000006b64d8	mov	w0, #0x60
00000000006b64dc	bl	0x889298 ; symbol stub for: __Znwm
00000000006b64e0	mov	x22, x0
00000000006b64e4	adrp	x1, 646 ; 0x93c000
00000000006b64e8	add	x1, x1, #0xa08 ; literal pool for: ".e.Bad connection table"
00000000006b64ec	bl	__ZN5ccErrC1EPKcz
00000000006b64f0	str	x22, [sp, #0x18]
00000000006b64f4	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
00000000006b64f8	b	0x6b6420
00000000006b64fc	ldr	x0, [x19, #0x58]
00000000006b6500	cbz	x0, 0x6b6514
00000000006b6504	ldr	x8, [x0]
00000000006b6508	ldr	x8, [x8, #0x8]
00000000006b650c	blr	x8
00000000006b6510	str	xzr, [x19, #0x58]
00000000006b6514	ldr	x0, [sp, #0x10]
00000000006b6518	cbz	x0, 0x6b6528
00000000006b651c	ldr	x8, [x0]
00000000006b6520	ldr	x8, [x8, #0x8]
00000000006b6524	blr	x8
00000000006b6528	bl	0x889328 ; symbol stub for: ___cxa_rethrow
00000000006b652c	brk	#0x1
00000000006b6530	mov	x19, x0
00000000006b6534	mov	x0, x22
00000000006b6538	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006b653c	b	0x6b6544
00000000006b6540	mov	x19, x0
00000000006b6544	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
00000000006b6548	b	0x6b6554
00000000006b654c	mov	x19, x0
00000000006b6550	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
00000000006b6554	mov	x0, x19
00000000006b6558	bl	0x888b00 ; symbol stub for: __Unwind_Resume
00000000006b655c	bl	___clang_call_terminate
```

### `ccMolecule::GetAtomsOfType(int, ccSet*, bool) const`

- **符号原名**：`__ZNK10ccMolecule14GetAtomsOfTypeEiP5ccSetb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：106 行

```asm
00000000006ba158	sub	sp, sp, #0xc0
00000000006ba15c	stp	x28, x27, [sp, #0x60]
00000000006ba160	stp	x26, x25, [sp, #0x70]
00000000006ba164	stp	x24, x23, [sp, #0x80]
00000000006ba168	stp	x22, x21, [sp, #0x90]
00000000006ba16c	stp	x20, x19, [sp, #0xa0]
00000000006ba170	stp	x29, x30, [sp, #0xb0]
00000000006ba174	add	x29, sp, #0xb0
00000000006ba178	mov	x20, x3
00000000006ba17c	mov	x19, x2
00000000006ba180	mov	x21, x1
00000000006ba184	mov	x22, x0
00000000006ba188	cbz	x2, 0x6ba1a8
00000000006ba18c	ldr	x8, [x22]
00000000006ba190	ldr	x8, [x8, #0x130]
00000000006ba194	mov	x0, x22
00000000006ba198	blr	x8
00000000006ba19c	mov	x1, x0
00000000006ba1a0	mov	x0, x19
00000000006ba1a4	bl	__ZN5ccSet14EmptyAndResizeEi
00000000006ba1a8	ldr	x8, [x22]
00000000006ba1ac	ldr	x8, [x8, #0x130]
00000000006ba1b0	mov	x0, x22
00000000006ba1b4	blr	x8
00000000006ba1b8	cmp	w0, #0x1
00000000006ba1bc	b.lt	0x6ba2c0
00000000006ba1c0	mov	w23, #0x0
00000000006ba1c4	adrp	x24, 795 ; 0x9d5000
00000000006ba1c8	add	x24, x24, #0x808
00000000006ba1cc	adrp	x25, 795 ; 0x9d5000
00000000006ba1d0	add	x25, x25, #0xc50
00000000006ba1d4	adrp	x26, 795 ; 0x9d5000
00000000006ba1d8	add	x26, x26, #0xc38
00000000006ba1dc	ldr	x8, [x22]
00000000006ba1e0	ldr	x8, [x8, #0x198]
00000000006ba1e4	mov	x0, x22
00000000006ba1e8	mov	x1, x23
00000000006ba1ec	blr	x8
00000000006ba1f0	cbz	x0, 0x6ba2a4
00000000006ba1f4	ldr	w8, [x0, #0x14]
00000000006ba1f8	cmp	w8, w21
00000000006ba1fc	b.ne	0x6ba218
00000000006ba200	cbz	x19, 0x6ba2dc
00000000006ba204	mov	x0, x19
00000000006ba208	mov	x1, x23
00000000006ba20c	mov	w2, #0x1
00000000006ba210	bl	__ZN5ccSet6SetMemEib
00000000006ba214	b	0x6ba2a4
00000000006ba218	cmp	w8, #0xe4
00000000006ba21c	b.eq	0x6ba24c
00000000006ba220	cmp	w8, #0xdd
00000000006ba224	b.ne	0x6ba2a4
00000000006ba228	mov	x1, x24
00000000006ba22c	mov	x2, x26
00000000006ba230	mov	x3, #0x0
00000000006ba234	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000006ba238	add	x0, x0, #0x78
00000000006ba23c	mov	x1, x21
00000000006ba240	bl	__ZNK5ccSet5IsMemEi
00000000006ba244	cbnz	w0, 0x6ba200
00000000006ba248	b	0x6ba2a4
00000000006ba24c	cbz	w20, 0x6ba2a4
00000000006ba250	ldr	x8, [x22]
00000000006ba254	ldr	x8, [x8, #0x198]
00000000006ba258	mov	x0, x22
00000000006ba25c	mov	x1, x23
00000000006ba260	blr	x8
00000000006ba264	cbz	x0, 0x6ba2a4
00000000006ba268	mov	x1, x24
00000000006ba26c	mov	x2, x25
00000000006ba270	mov	x3, #0x0
00000000006ba274	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000006ba278	cbz	x0, 0x6ba2a4
00000000006ba27c	add	x0, x0, #0x60
00000000006ba280	add	x8, sp, #0x8
00000000006ba284	mov	x1, x21
00000000006ba288	mov	w2, #0x1
00000000006ba28c	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
00000000006ba290	ldr	w27, [sp, #0x58]
00000000006ba294	add	x0, sp, #0x8
00000000006ba298	bl	__ZN5ccSetD1Ev
00000000006ba29c	cmn	w27, #0x1
00000000006ba2a0	b.ne	0x6ba200
00000000006ba2a4	add	w23, w23, #0x1
00000000006ba2a8	ldr	x8, [x22]
00000000006ba2ac	ldr	x8, [x8, #0x130]
00000000006ba2b0	mov	x0, x22
00000000006ba2b4	blr	x8
00000000006ba2b8	cmp	w23, w0
00000000006ba2bc	b.lt	0x6ba1dc
00000000006ba2c0	cbz	x19, 0x6ba2d4
00000000006ba2c4	ldr	w8, [x19, #0x50]
00000000006ba2c8	cmn	w8, #0x1
00000000006ba2cc	cset	w0, ne
00000000006ba2d0	b	0x6ba2e0
00000000006ba2d4	mov	w0, #0x0
00000000006ba2d8	b	0x6ba2e0
00000000006ba2dc	mov	w0, #0x1
00000000006ba2e0	ldp	x29, x30, [sp, #0xb0]
00000000006ba2e4	ldp	x20, x19, [sp, #0xa0]
00000000006ba2e8	ldp	x22, x21, [sp, #0x90]
00000000006ba2ec	ldp	x24, x23, [sp, #0x80]
00000000006ba2f0	ldp	x26, x25, [sp, #0x70]
00000000006ba2f4	ldp	x28, x27, [sp, #0x60]
00000000006ba2f8	add	sp, sp, #0xc0
00000000006ba2fc	ret
```

### `ccMolecule::ccMolecule()`

- **符号原名**：`__ZN10ccMoleculeC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：102 行

```asm
00000000006b4e70	sub	sp, sp, #0x50
00000000006b4e74	stp	x24, x23, [sp, #0x10]
00000000006b4e78	stp	x22, x21, [sp, #0x20]
00000000006b4e7c	stp	x20, x19, [sp, #0x30]
00000000006b4e80	stp	x29, x30, [sp, #0x40]
00000000006b4e84	add	x29, sp, #0x40
00000000006b4e88	mov	x19, x0
00000000006b4e8c	bl	__ZN20ccMoleculeOrReactionC2Ev
00000000006b4e90	adrp	x8, 801 ; 0x9d5000
00000000006b4e94	add	x8, x8, #0x9b8
00000000006b4e98	str	x8, [x0]
00000000006b4e9c	movi.2d	v0, #0000000000000000
00000000006b4ea0	mov	x21, x0
00000000006b4ea4	str	q0, [x21, #0x90]!
00000000006b4ea8	str	xzr, [x0, #0xd0]
00000000006b4eac	add	x22, x0, #0xa8
00000000006b4eb0	str	wzr, [x0, #0xd8]
00000000006b4eb4	mov	x23, x0
00000000006b4eb8	str	q0, [x23, #0xe0]!
00000000006b4ebc	stur	q0, [x0, #0x58]
00000000006b4ec0	stur	q0, [x0, #0x68]
00000000006b4ec4	stur	q0, [x0, #0x78]
00000000006b4ec8	strh	wzr, [x0, #0x88]
00000000006b4ecc	stp	q0, q0, [x0, #0xa0]
00000000006b4ed0	stur	q0, [x0, #0xbc]
00000000006b4ed4	stp	q0, q0, [x0, #0xf0]
00000000006b4ed8	strb	wzr, [x0, #0x110]
00000000006b4edc	bl	__Z6ccGlobv
00000000006b4ee0	ldrb	w8, [x0, #0x2d3]
00000000006b4ee4	cbz	w8, 0x6b4ef4
00000000006b4ee8	ldr	w8, [x19, #0xd8]
00000000006b4eec	orr	w8, w8, #0x1
00000000006b4ef0	str	w8, [x19, #0xd8]
00000000006b4ef4	bl	__Z6ccGlobv
00000000006b4ef8	ldrb	w8, [x0, #0x2d4]
00000000006b4efc	cbz	w8, 0x6b4f0c
00000000006b4f00	ldr	w8, [x19, #0xd8]
00000000006b4f04	orr	w8, w8, #0x2
00000000006b4f08	str	w8, [x19, #0xd8]
00000000006b4f0c	bl	__Z6ccGlobv
00000000006b4f10	ldrb	w8, [x0, #0x2d5]
00000000006b4f14	cbz	w8, 0x6b4f24
00000000006b4f18	ldr	w8, [x19, #0xd8]
00000000006b4f1c	orr	w8, w8, #0x4
00000000006b4f20	str	w8, [x19, #0xd8]
00000000006b4f24	bl	__Z6ccGlobv
00000000006b4f28	ldrb	w8, [x0, #0x2d6]
00000000006b4f2c	cbz	w8, 0x6b4f3c
00000000006b4f30	ldr	w8, [x19, #0xd8]
00000000006b4f34	orr	w8, w8, #0x8
00000000006b4f38	str	w8, [x19, #0xd8]
00000000006b4f3c	bl	__Z6ccGlobv
00000000006b4f40	ldrb	w8, [x0, #0x2d7]
00000000006b4f44	cbz	w8, 0x6b4f54
00000000006b4f48	ldr	w8, [x19, #0xd8]
00000000006b4f4c	orr	w8, w8, #0x10
00000000006b4f50	str	w8, [x19, #0xd8]
00000000006b4f54	bl	__Z6ccGlobv
00000000006b4f58	ldrb	w8, [x0, #0x2d8]
00000000006b4f5c	cbz	w8, 0x6b4f6c
00000000006b4f60	ldr	w8, [x19, #0xd8]
00000000006b4f64	orr	w8, w8, #0x20
00000000006b4f68	str	w8, [x19, #0xd8]
00000000006b4f6c	bl	__Z6ccGlobv
00000000006b4f70	ldrb	w8, [x0, #0x2d1]
00000000006b4f74	cbz	w8, 0x6b4f84
00000000006b4f78	ldr	w8, [x19, #0xd8]
00000000006b4f7c	orr	w8, w8, #0x40
00000000006b4f80	str	w8, [x19, #0xd8]
00000000006b4f84	bl	__Z6ccGlobv
00000000006b4f88	ldrb	w8, [x0, #0x2d0]
00000000006b4f8c	cbz	w8, 0x6b4f9c
00000000006b4f90	ldr	w8, [x19, #0xd8]
00000000006b4f94	orr	w8, w8, #0x80
00000000006b4f98	str	w8, [x19, #0xd8]
00000000006b4f9c	mov	x0, x19
00000000006b4fa0	ldp	x29, x30, [sp, #0x40]
00000000006b4fa4	ldp	x20, x19, [sp, #0x30]
00000000006b4fa8	ldp	x22, x21, [sp, #0x20]
00000000006b4fac	ldp	x24, x23, [sp, #0x10]
00000000006b4fb0	add	sp, sp, #0x50
00000000006b4fb4	ret
00000000006b4fb8	mov	x20, x0
00000000006b4fbc	ldr	x0, [x19, #0xf8]
00000000006b4fc0	cbz	x0, 0x6b4fcc
00000000006b4fc4	str	x0, [x19, #0x100]
00000000006b4fc8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006b4fcc	ldr	x0, [x23]
00000000006b4fd0	cbz	x0, 0x6b4fdc
00000000006b4fd4	str	x0, [x19, #0xe8]
00000000006b4fd8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006b4fdc	str	x22, [sp, #0x8]
00000000006b4fe0	add	x0, sp, #0x8
00000000006b4fe4	bl	__ZNSt3__16vectorI12ccConstraintNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000006b4fe8	ldr	x0, [x21]
00000000006b4fec	cbz	x0, 0x6b4ff8
00000000006b4ff0	str	x0, [x19, #0x98]
00000000006b4ff4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006b4ff8	mov	x0, x19
00000000006b4ffc	bl	__ZN20ccMoleculeOrReactionD2Ev
00000000006b5000	mov	x0, x20
00000000006b5004	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccMolecule::GetAtomsOfType(ccSet const&, ccSet*, bool) const`

- **符号原名**：`__ZNK10ccMolecule14GetAtomsOfTypeERK5ccSetPS0_b`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：95 行

```asm
00000000006ba300	sub	sp, sp, #0xb0
00000000006ba304	stp	x26, x25, [sp, #0x60]
00000000006ba308	stp	x24, x23, [sp, #0x70]
00000000006ba30c	stp	x22, x21, [sp, #0x80]
00000000006ba310	stp	x20, x19, [sp, #0x90]
00000000006ba314	stp	x29, x30, [sp, #0xa0]
00000000006ba318	add	x29, sp, #0xa0
00000000006ba31c	mov	x20, x3
00000000006ba320	mov	x19, x2
00000000006ba324	mov	x21, x1
00000000006ba328	mov	x22, x0
00000000006ba32c	ldr	x8, [x0]
00000000006ba330	ldr	x8, [x8, #0x130]
00000000006ba334	blr	x8
00000000006ba338	cmp	w0, #0x1
00000000006ba33c	b.lt	0x6ba440
00000000006ba340	mov	w23, #0x0
00000000006ba344	adrp	x24, 795 ; 0x9d5000
00000000006ba348	add	x24, x24, #0x808
00000000006ba34c	adrp	x25, 795 ; 0x9d5000
00000000006ba350	add	x25, x25, #0xc50
00000000006ba354	ldr	x8, [x22]
00000000006ba358	ldr	x8, [x8, #0x198]
00000000006ba35c	mov	x0, x22
00000000006ba360	mov	x1, x23
00000000006ba364	blr	x8
00000000006ba368	ldr	w26, [x0, #0x14]
00000000006ba36c	mov	x0, x21
00000000006ba370	mov	x1, x26
00000000006ba374	bl	__ZNK5ccSet5IsMemEi
00000000006ba378	cbz	w0, 0x6ba394
00000000006ba37c	cbz	x19, 0x6ba45c
00000000006ba380	mov	x0, x19
00000000006ba384	mov	x1, x23
00000000006ba388	mov	w2, #0x1
00000000006ba38c	bl	__ZN5ccSet6SetMemEib
00000000006ba390	b	0x6ba424
00000000006ba394	cmp	w26, #0xe4
00000000006ba398	b.eq	0x6ba3cc
00000000006ba39c	cmp	w26, #0xdd
00000000006ba3a0	b.ne	0x6ba424
00000000006ba3a4	ldr	x8, [x22]
00000000006ba3a8	ldr	x8, [x8, #0x198]
00000000006ba3ac	mov	x0, x22
00000000006ba3b0	mov	x1, x23
00000000006ba3b4	blr	x8
00000000006ba3b8	add	x0, x0, #0x78
00000000006ba3bc	mov	x1, x21
00000000006ba3c0	bl	__ZNK5ccSet10IntersectsERKS_
00000000006ba3c4	cbnz	w0, 0x6ba37c
00000000006ba3c8	b	0x6ba424
00000000006ba3cc	cbz	w20, 0x6ba424
00000000006ba3d0	ldr	x8, [x22]
00000000006ba3d4	ldr	x8, [x8, #0x198]
00000000006ba3d8	mov	x0, x22
00000000006ba3dc	mov	x1, x23
00000000006ba3e0	blr	x8
00000000006ba3e4	cbz	x0, 0x6ba424
00000000006ba3e8	mov	x1, x24
00000000006ba3ec	mov	x2, x25
00000000006ba3f0	mov	x3, #0x0
00000000006ba3f4	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000006ba3f8	cbz	x0, 0x6ba424
00000000006ba3fc	add	x0, x0, #0x60
00000000006ba400	add	x8, sp, #0x8
00000000006ba404	mov	x1, x21
00000000006ba408	mov	w2, #0x1
00000000006ba40c	bl	__ZNK10ccMolecule14GetAtomsOfTypeERK5ccSetb
00000000006ba410	ldr	w26, [sp, #0x58]
00000000006ba414	add	x0, sp, #0x8
00000000006ba418	bl	__ZN5ccSetD1Ev
00000000006ba41c	cmn	w26, #0x1
00000000006ba420	b.ne	0x6ba37c
00000000006ba424	add	w23, w23, #0x1
00000000006ba428	ldr	x8, [x22]
00000000006ba42c	ldr	x8, [x8, #0x130]
00000000006ba430	mov	x0, x22
00000000006ba434	blr	x8
00000000006ba438	cmp	w23, w0
00000000006ba43c	b.lt	0x6ba354
00000000006ba440	cbz	x19, 0x6ba454
00000000006ba444	ldr	w8, [x19, #0x50]
00000000006ba448	cmn	w8, #0x1
00000000006ba44c	cset	w0, ne
00000000006ba450	b	0x6ba460
00000000006ba454	mov	w0, #0x0
00000000006ba458	b	0x6ba460
00000000006ba45c	mov	w0, #0x1
00000000006ba460	ldp	x29, x30, [sp, #0xa0]
00000000006ba464	ldp	x20, x19, [sp, #0x90]
00000000006ba468	ldp	x22, x21, [sp, #0x80]
00000000006ba46c	ldp	x24, x23, [sp, #0x70]
00000000006ba470	ldp	x26, x25, [sp, #0x60]
00000000006ba474	add	sp, sp, #0xb0
00000000006ba478	ret
```

### `ccMolecule::SetColors(ccSet const&, ccSet const&, unsigned int, bool)`

- **符号原名**：`__ZN10ccMolecule9SetColorsERK5ccSetS2_jb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：93 行

```asm
00000000006ba7a8	stp	x26, x25, [sp, #-0x50]!
00000000006ba7ac	stp	x24, x23, [sp, #0x10]
00000000006ba7b0	stp	x22, x21, [sp, #0x20]
00000000006ba7b4	stp	x20, x19, [sp, #0x30]
00000000006ba7b8	stp	x29, x30, [sp, #0x40]
00000000006ba7bc	add	x29, sp, #0x40
00000000006ba7c0	mov	x22, x4
00000000006ba7c4	mov	x19, x3
00000000006ba7c8	mov	x23, x2
00000000006ba7cc	mov	x20, x1
00000000006ba7d0	mov	x21, x0
00000000006ba7d4	mov	x0, x2
00000000006ba7d8	mov	w1, #-0x1
00000000006ba7dc	bl	__ZNK5ccSet7NextMemEi
00000000006ba7e0	cmn	w0, #0x1
00000000006ba7e4	b.eq	0x6ba86c
00000000006ba7e8	mov	x24, x0
00000000006ba7ec	mov	w8, #0x2
00000000006ba7f0	cmp	w22, #0x0
00000000006ba7f4	csel	w25, w8, wzr, ne
00000000006ba7f8	mov	w8, #0x80
00000000006ba7fc	csel	w26, w8, wzr, ne
00000000006ba800	ldr	x8, [x21]
00000000006ba804	ldr	x8, [x8, #0x138]
00000000006ba808	mov	x0, x21
00000000006ba80c	blr	x8
00000000006ba810	cmp	w24, w0
00000000006ba814	b.ge	0x6ba86c
00000000006ba818	ldr	x8, [x21]
00000000006ba81c	ldr	x8, [x8, #0x1a0]
00000000006ba820	mov	x0, x21
00000000006ba824	mov	x1, x24
00000000006ba828	blr	x8
00000000006ba82c	tbz	w19, #0x0, 0x6ba840
00000000006ba830	ldr	w8, [x0, #0x28]
00000000006ba834	and	w8, w8, #0xfffffffd
00000000006ba838	orr	w8, w8, w25
00000000006ba83c	str	w8, [x0, #0x28]
00000000006ba840	tbz	w19, #0x1, 0x6ba854
00000000006ba844	ldr	w8, [x0, #0x28]
00000000006ba848	and	w8, w8, #0xffffff7f
00000000006ba84c	orr	w8, w8, w26
00000000006ba850	str	w8, [x0, #0x28]
00000000006ba854	mov	x0, x23
00000000006ba858	mov	x1, x24
00000000006ba85c	bl	__ZNK5ccSet7NextMemEi
00000000006ba860	mov	x24, x0
00000000006ba864	cmn	w0, #0x1
00000000006ba868	b.ne	0x6ba800
00000000006ba86c	mov	x0, x20
00000000006ba870	mov	w1, #-0x1
00000000006ba874	bl	__ZNK5ccSet7NextMemEi
00000000006ba878	cmn	w0, #0x1
00000000006ba87c	b.eq	0x6ba904
00000000006ba880	mov	x23, x0
00000000006ba884	mov	w8, #0x2
00000000006ba888	cmp	w22, #0x0
00000000006ba88c	csel	w22, w8, wzr, ne
00000000006ba890	mov	w8, #0x100
00000000006ba894	csel	w24, w8, wzr, ne
00000000006ba898	ldr	x8, [x21]
00000000006ba89c	ldr	x8, [x8, #0x130]
00000000006ba8a0	mov	x0, x21
00000000006ba8a4	blr	x8
00000000006ba8a8	cmp	w23, w0
00000000006ba8ac	b.ge	0x6ba904
00000000006ba8b0	ldr	x8, [x21]
00000000006ba8b4	ldr	x8, [x8, #0x190]
00000000006ba8b8	mov	x0, x21
00000000006ba8bc	mov	x1, x23
00000000006ba8c0	blr	x8
00000000006ba8c4	tbz	w19, #0x0, 0x6ba8d8
00000000006ba8c8	ldr	w8, [x0, #0x48]
00000000006ba8cc	and	w8, w8, #0xfffffffd
00000000006ba8d0	orr	w8, w8, w22
00000000006ba8d4	str	w8, [x0, #0x48]
00000000006ba8d8	tbz	w19, #0x1, 0x6ba8ec
00000000006ba8dc	ldr	w8, [x0, #0x48]
00000000006ba8e0	and	w8, w8, #0xfffffeff
00000000006ba8e4	orr	w8, w8, w24
00000000006ba8e8	str	w8, [x0, #0x48]
00000000006ba8ec	mov	x0, x20
00000000006ba8f0	mov	x1, x23
00000000006ba8f4	bl	__ZNK5ccSet7NextMemEi
00000000006ba8f8	mov	x23, x0
00000000006ba8fc	cmn	w0, #0x1
00000000006ba900	b.ne	0x6ba898
00000000006ba904	ldp	x29, x30, [sp, #0x40]
00000000006ba908	ldp	x20, x19, [sp, #0x30]
00000000006ba90c	ldp	x22, x21, [sp, #0x20]
00000000006ba910	ldp	x24, x23, [sp, #0x10]
00000000006ba914	ldp	x26, x25, [sp], #0x50
00000000006ba918	ret
```

### `ccMolecule::IsInAngstroms(bool*, double*) const`

- **符号原名**：`__ZNK10ccMolecule13IsInAngstromsEPbPd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：92 行

```asm
00000000006b6c74	sub	sp, sp, #0xa0
00000000006b6c78	stp	d9, d8, [sp, #0x60]
00000000006b6c7c	stp	x22, x21, [sp, #0x70]
00000000006b6c80	stp	x20, x19, [sp, #0x80]
00000000006b6c84	stp	x29, x30, [sp, #0x90]
00000000006b6c88	add	x29, sp, #0x90
00000000006b6c8c	mov	x20, x2
00000000006b6c90	mov	x19, x0
00000000006b6c94	cbz	x1, 0x6b6ca8
00000000006b6c98	mov	x21, x1
00000000006b6c9c	mov	x0, x19
00000000006b6ca0	bl	__ZNK20ccMoleculeOrReaction15HasZCoordinatesEv
00000000006b6ca4	strb	w0, [x21]
00000000006b6ca8	ldr	x8, [x19]
00000000006b6cac	ldr	x8, [x8, #0xc0]
00000000006b6cb0	mov	x0, x19
00000000006b6cb4	mov	x1, #0x0
00000000006b6cb8	mov	w2, #0x1
00000000006b6cbc	blr	x8
00000000006b6cc0	fmov	d8, d0
00000000006b6cc4	cbz	x20, 0x6b6ccc
00000000006b6cc8	str	d8, [x20]
00000000006b6ccc	ldr	x8, [x19]
00000000006b6cd0	ldr	x8, [x8, #0x138]
00000000006b6cd4	mov	x0, x19
00000000006b6cd8	blr	x8
00000000006b6cdc	cbz	w0, 0x6b6db8
00000000006b6ce0	mov	x0, x19
00000000006b6ce4	bl	__ZNK10ccMolecule5GetPDEv
00000000006b6ce8	ldr	w8, [x0, #0x910]
00000000006b6cec	cmn	w8, #0x1
00000000006b6cf0	b.eq	0x6b6d64
00000000006b6cf4	add	x20, x0, #0x8c0
00000000006b6cf8	mov	x0, x19
00000000006b6cfc	mov	w1, #0x20
00000000006b6d00	mov	w2, #0x10
00000000006b6d04	mov	w3, #0x0
00000000006b6d08	mov	x4, #0x0
00000000006b6d0c	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000006b6d10	mov	w1, #0x0
00000000006b6d14	bl	__ZNK5ccAdj8GetAlphaEb
00000000006b6d18	add	x8, sp, #0x8
00000000006b6d1c	mov	x1, x20
00000000006b6d20	bl	__ZNK5ccAlf8Alpha_ABERK5ccSet
00000000006b6d24	ldr	w20, [sp, #0x5c]
00000000006b6d28	tbz	w20, #0x1f, 0x6b6d3c
00000000006b6d2c	add	x0, sp, #0x8
00000000006b6d30	bl	__ZNK5ccSet14CountTotalBitsEv
00000000006b6d34	mov	x20, x0
00000000006b6d38	str	w0, [sp, #0x5c]
00000000006b6d3c	ldr	x8, [x19]
00000000006b6d40	ldr	x8, [x8, #0x138]
00000000006b6d44	mov	x0, x19
00000000006b6d48	blr	x8
00000000006b6d4c	scvtf	d0, w20
00000000006b6d50	scvtf	d1, w0
00000000006b6d54	fdiv	d9, d0, d1
00000000006b6d58	add	x0, sp, #0x8
00000000006b6d5c	bl	__ZN5ccSetD1Ev
00000000006b6d60	b	0x6b6d68
00000000006b6d64	movi	d9, #0000000000000000
00000000006b6d68	ldr	x8, [x19]
00000000006b6d6c	ldr	x8, [x8, #0x138]
00000000006b6d70	mov	x0, x19
00000000006b6d74	blr	x8
00000000006b6d78	cmp	w0, #0x3
00000000006b6d7c	adrp	x8, 675 ; 0x959000
00000000006b6d80	ldr	d0, [x8, #0x580]
00000000006b6d84	fmov	d1, #0.50000000
00000000006b6d88	fcsel	d0, d1, d0, lt
00000000006b6d8c	fmov	d1, #2.00000000
00000000006b6d90	fmov	d2, #3.00000000
00000000006b6d94	fcsel	d2, d2, d1, lt
00000000006b6d98	adrp	x8, 684 ; 0x962000
00000000006b6d9c	ldr	d3, [x8, #0x788]
00000000006b6da0	fmadd	d0, d9, d3, d0
00000000006b6da4	fmadd	d1, d9, d1, d2
00000000006b6da8	fcmp	d8, d1
00000000006b6dac	fccmp	d8, d0, #0x8, ls
00000000006b6db0	mov	w8, #0x1
00000000006b6db4	cneg	w0, w8, lt
00000000006b6db8	ldp	x29, x30, [sp, #0x90]
00000000006b6dbc	ldp	x20, x19, [sp, #0x80]
00000000006b6dc0	ldp	x22, x21, [sp, #0x70]
00000000006b6dc4	ldp	d9, d8, [sp, #0x60]
00000000006b6dc8	add	sp, sp, #0xa0
00000000006b6dcc	ret
00000000006b6dd0	mov	x19, x0
00000000006b6dd4	add	x0, sp, #0x8
00000000006b6dd8	bl	__ZN5ccSetD1Ev
00000000006b6ddc	mov	x0, x19
00000000006b6de0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccMolecule::AddDelocalizedSystem(ccSet const&, int, ccErr**)`

- **符号原名**：`__ZN10ccMolecule20AddDelocalizedSystemERK5ccSetiPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：91 行

```asm
00000000006ba63c	sub	sp, sp, #0xa0
00000000006ba640	stp	x24, x23, [sp, #0x60]
00000000006ba644	stp	x22, x21, [sp, #0x70]
00000000006ba648	stp	x20, x19, [sp, #0x80]
00000000006ba64c	stp	x29, x30, [sp, #0x90]
00000000006ba650	add	x29, sp, #0x90
00000000006ba654	mov	x22, x3
00000000006ba658	ldr	w8, [x1, #0x50]
00000000006ba65c	cmn	w8, #0x1
00000000006ba660	b.eq	0x6ba72c
00000000006ba664	mov	x20, x2
00000000006ba668	mov	x21, x1
00000000006ba66c	mov	x19, x0
00000000006ba670	mov	x0, x1
00000000006ba674	bl	__ZNK5ccSet7LastMemEv
00000000006ba678	mov	x23, x0
00000000006ba67c	ldr	x8, [x19]
00000000006ba680	ldr	x8, [x8, #0x138]
00000000006ba684	mov	x0, x19
00000000006ba688	blr	x8
00000000006ba68c	cmp	w23, w0
00000000006ba690	b.ge	0x6ba72c
00000000006ba694	add	x0, sp, #0x8
00000000006ba698	mov	w1, #-0x1
00000000006ba69c	bl	__ZN5ccSetC1Ei
00000000006ba6a0	ldr	w22, [x21, #0x48]
00000000006ba6a4	ldr	x8, [x19]
00000000006ba6a8	ldr	x8, [x8, #0x138]
00000000006ba6ac	mov	x0, x19
00000000006ba6b0	blr	x8
00000000006ba6b4	cmp	w22, w0
00000000006ba6b8	b.eq	0x6ba6f0
00000000006ba6bc	add	x0, sp, #0x8
00000000006ba6c0	mov	x1, x21
00000000006ba6c4	bl	__ZN5ccSetaSERKS_
00000000006ba6c8	ldr	x8, [x19]
00000000006ba6cc	ldr	x8, [x8, #0x138]
00000000006ba6d0	mov	x0, x19
00000000006ba6d4	blr	x8
00000000006ba6d8	mov	x1, x0
00000000006ba6dc	add	x21, sp, #0x8
00000000006ba6e0	add	x0, sp, #0x8
00000000006ba6e4	mov	w2, #0x0
00000000006ba6e8	mov	w3, #0x1
00000000006ba6ec	bl	__ZN5ccSet6ResizeEibb
00000000006ba6f0	mov	w0, #0xc8
00000000006ba6f4	bl	0x889298 ; symbol stub for: __Znwm
00000000006ba6f8	mov	x22, x0
00000000006ba6fc	movi	d0, #0000000000000000
00000000006ba700	movi	d1, #0000000000000000
00000000006ba704	mov	x1, x21
00000000006ba708	mov	x2, x20
00000000006ba70c	bl	__ZN11ccDelocAtomC2ERK5ccSetidd
00000000006ba710	mov	x0, x19
00000000006ba714	mov	x1, x22
00000000006ba718	bl	__ZN10ccMolecule9AddAnAtomEP6ccAtom
00000000006ba71c	mov	x19, x0
00000000006ba720	add	x0, sp, #0x8
00000000006ba724	bl	__ZN5ccSetD1Ev
00000000006ba728	b	0x6ba754
00000000006ba72c	mov	w0, #0x60
00000000006ba730	bl	0x889298 ; symbol stub for: __Znwm
00000000006ba734	mov	x20, x0
00000000006ba738	adrp	x1, 642 ; 0x93c000
00000000006ba73c	add	x1, x1, #0xb6f ; literal pool for: "Bond list is out of range"
00000000006ba740	bl	__ZN5ccErrC1EPKcz
00000000006ba744	mov	x0, x22
00000000006ba748	mov	x1, x20
00000000006ba74c	bl	__Z6SetFREPP5ccErrS0_
00000000006ba750	mov	w19, #-0x1
00000000006ba754	mov	x0, x19
00000000006ba758	ldp	x29, x30, [sp, #0x90]
00000000006ba75c	ldp	x20, x19, [sp, #0x80]
00000000006ba760	ldp	x22, x21, [sp, #0x70]
00000000006ba764	ldp	x24, x23, [sp, #0x60]
00000000006ba768	add	sp, sp, #0xa0
00000000006ba76c	ret
00000000006ba770	mov	x19, x0
00000000006ba774	mov	x0, x22
00000000006ba778	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006ba77c	b	0x6ba798
00000000006ba780	b	0x6ba794
00000000006ba784	mov	x19, x0
00000000006ba788	mov	x0, x20
00000000006ba78c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006ba790	b	0x6ba7a0
00000000006ba794	mov	x19, x0
00000000006ba798	add	x0, sp, #0x8
00000000006ba79c	bl	__ZN5ccSetD1Ev
00000000006ba7a0	mov	x0, x19
00000000006ba7a4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccMolecule::GatherColoredAtoms() const`

- **符号原名**：`__ZNK10ccMolecule18GatherColoredAtomsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：83 行

```asm
00000000006bc454	stp	x26, x25, [sp, #-0x50]!
00000000006bc458	stp	x24, x23, [sp, #0x10]
00000000006bc45c	stp	x22, x21, [sp, #0x20]
00000000006bc460	stp	x20, x19, [sp, #0x30]
00000000006bc464	stp	x29, x30, [sp, #0x40]
00000000006bc468	add	x29, sp, #0x40
00000000006bc46c	mov	x20, x0
00000000006bc470	mov	x19, x8
00000000006bc474	mov	w21, #0x0
00000000006bc478	stp	xzr, xzr, [x8]
00000000006bc47c	mov	x22, x8
00000000006bc480	str	xzr, [x22, #0x10]!
00000000006bc484	mov	x23, #0x7ffffffffffffffc
00000000006bc488	mov	x24, #0x3fffffffffffffff
00000000006bc48c	ldr	x8, [x20]
00000000006bc490	ldr	x8, [x8, #0x130]
00000000006bc494	mov	x0, x20
00000000006bc498	blr	x8
00000000006bc49c	cmp	w21, w0
00000000006bc4a0	b.ge	0x6bc55c
00000000006bc4a4	ldr	x8, [x20]
00000000006bc4a8	ldr	x8, [x8, #0x198]
00000000006bc4ac	mov	x0, x20
00000000006bc4b0	mov	x1, x21
00000000006bc4b4	blr	x8
00000000006bc4b8	ldrb	w8, [x0, #0x49]
00000000006bc4bc	tbz	w8, #0x0, 0x6bc554
00000000006bc4c0	ldp	x9, x8, [x19, #0x8]
00000000006bc4c4	cmp	x9, x8
00000000006bc4c8	b.eq	0x6bc4d8
00000000006bc4cc	str	w21, [x9], #0x4
00000000006bc4d0	str	x9, [x19, #0x8]
00000000006bc4d4	b	0x6bc554
00000000006bc4d8	ldr	x0, [x19]
00000000006bc4dc	sub	x8, x9, x0
00000000006bc4e0	asr	x25, x8, #2
00000000006bc4e4	add	x10, x25, #0x1
00000000006bc4e8	lsr	x11, x10, #62
00000000006bc4ec	cbnz	x11, 0x6bc574
00000000006bc4f0	asr	x11, x8, #1
00000000006bc4f4	cmp	x11, x10
00000000006bc4f8	csel	x10, x11, x10, hi
00000000006bc4fc	cmp	x8, x23
00000000006bc500	csel	x1, x10, x24, lo
00000000006bc504	cbz	x1, 0x6bc51c
00000000006bc508	mov	x0, x22
00000000006bc50c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000006bc510	mov	x8, x0
00000000006bc514	ldp	x0, x9, [x19]
00000000006bc518	b	0x6bc520
00000000006bc51c	mov	x8, #0x0
00000000006bc520	add	x10, x8, x25, lsl #2
00000000006bc524	mov	x11, x10
00000000006bc528	str	w21, [x11], #0x4
00000000006bc52c	cmp	x9, x0
00000000006bc530	b.eq	0x6bc540
00000000006bc534	ldr	w12, [x9, #-0x4]!
00000000006bc538	str	w12, [x10, #-0x4]!
00000000006bc53c	b	0x6bc52c
00000000006bc540	add	x8, x8, x1, lsl #2
00000000006bc544	stp	x10, x11, [x19]
00000000006bc548	str	x8, [x19, #0x10]
00000000006bc54c	cbz	x0, 0x6bc554
00000000006bc550	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006bc554	add	w21, w21, #0x1
00000000006bc558	b	0x6bc48c
00000000006bc55c	ldp	x29, x30, [sp, #0x40]
00000000006bc560	ldp	x20, x19, [sp, #0x30]
00000000006bc564	ldp	x22, x21, [sp, #0x20]
00000000006bc568	ldp	x24, x23, [sp, #0x10]
00000000006bc56c	ldp	x26, x25, [sp], #0x50
00000000006bc570	ret
00000000006bc574	mov	x0, x19
00000000006bc578	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
00000000006bc57c	brk	#0x1
00000000006bc580	b	0x6bc584
00000000006bc584	mov	x20, x0
00000000006bc588	ldr	x0, [x19]
00000000006bc58c	cbz	x0, 0x6bc598
00000000006bc590	str	x0, [x19, #0x8]
00000000006bc594	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006bc598	mov	x0, x20
00000000006bc59c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccMolecule::GatherColoredBonds() const`

- **符号原名**：`__ZNK10ccMolecule18GatherColoredBondsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：83 行

```asm
00000000006bc5a0	stp	x26, x25, [sp, #-0x50]!
00000000006bc5a4	stp	x24, x23, [sp, #0x10]
00000000006bc5a8	stp	x22, x21, [sp, #0x20]
00000000006bc5ac	stp	x20, x19, [sp, #0x30]
00000000006bc5b0	stp	x29, x30, [sp, #0x40]
00000000006bc5b4	add	x29, sp, #0x40
00000000006bc5b8	mov	x20, x0
00000000006bc5bc	mov	x19, x8
00000000006bc5c0	mov	w21, #0x0
00000000006bc5c4	stp	xzr, xzr, [x8]
00000000006bc5c8	mov	x22, x8
00000000006bc5cc	str	xzr, [x22, #0x10]!
00000000006bc5d0	mov	x23, #0x7ffffffffffffffc
00000000006bc5d4	mov	x24, #0x3fffffffffffffff
00000000006bc5d8	ldr	x8, [x20]
00000000006bc5dc	ldr	x8, [x8, #0x138]
00000000006bc5e0	mov	x0, x20
00000000006bc5e4	blr	x8
00000000006bc5e8	cmp	w21, w0
00000000006bc5ec	b.ge	0x6bc6a8
00000000006bc5f0	ldr	x8, [x20]
00000000006bc5f4	ldr	x8, [x8, #0x1a8]
00000000006bc5f8	mov	x0, x20
00000000006bc5fc	mov	x1, x21
00000000006bc600	blr	x8
00000000006bc604	ldrb	w8, [x0, #0x28]
00000000006bc608	tbz	w8, #0x7, 0x6bc6a0
00000000006bc60c	ldp	x9, x8, [x19, #0x8]
00000000006bc610	cmp	x9, x8
00000000006bc614	b.eq	0x6bc624
00000000006bc618	str	w21, [x9], #0x4
00000000006bc61c	str	x9, [x19, #0x8]
00000000006bc620	b	0x6bc6a0
00000000006bc624	ldr	x0, [x19]
00000000006bc628	sub	x8, x9, x0
00000000006bc62c	asr	x25, x8, #2
00000000006bc630	add	x10, x25, #0x1
00000000006bc634	lsr	x11, x10, #62
00000000006bc638	cbnz	x11, 0x6bc6c0
00000000006bc63c	asr	x11, x8, #1
00000000006bc640	cmp	x11, x10
00000000006bc644	csel	x10, x11, x10, hi
00000000006bc648	cmp	x8, x23
00000000006bc64c	csel	x1, x10, x24, lo
00000000006bc650	cbz	x1, 0x6bc668
00000000006bc654	mov	x0, x22
00000000006bc658	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000006bc65c	mov	x8, x0
00000000006bc660	ldp	x0, x9, [x19]
00000000006bc664	b	0x6bc66c
00000000006bc668	mov	x8, #0x0
00000000006bc66c	add	x10, x8, x25, lsl #2
00000000006bc670	mov	x11, x10
00000000006bc674	str	w21, [x11], #0x4
00000000006bc678	cmp	x9, x0
00000000006bc67c	b.eq	0x6bc68c
00000000006bc680	ldr	w12, [x9, #-0x4]!
00000000006bc684	str	w12, [x10, #-0x4]!
00000000006bc688	b	0x6bc678
00000000006bc68c	add	x8, x8, x1, lsl #2
00000000006bc690	stp	x10, x11, [x19]
00000000006bc694	str	x8, [x19, #0x10]
00000000006bc698	cbz	x0, 0x6bc6a0
00000000006bc69c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006bc6a0	add	w21, w21, #0x1
00000000006bc6a4	b	0x6bc5d8
00000000006bc6a8	ldp	x29, x30, [sp, #0x40]
00000000006bc6ac	ldp	x20, x19, [sp, #0x30]
00000000006bc6b0	ldp	x22, x21, [sp, #0x20]
00000000006bc6b4	ldp	x24, x23, [sp, #0x10]
00000000006bc6b8	ldp	x26, x25, [sp], #0x50
00000000006bc6bc	ret
00000000006bc6c0	mov	x0, x19
00000000006bc6c4	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
00000000006bc6c8	brk	#0x1
00000000006bc6cc	b	0x6bc6d0
00000000006bc6d0	mov	x20, x0
00000000006bc6d4	ldr	x0, [x19]
00000000006bc6d8	cbz	x0, 0x6bc6e4
00000000006bc6dc	str	x0, [x19, #0x8]
00000000006bc6e0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006bc6e4	mov	x0, x20
00000000006bc6e8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccMolecule::Dump(unsigned int, int) const`

- **符号原名**：`__ZNK10ccMolecule4DumpEji`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：80 行

```asm
00000000006baa28	sub	sp, sp, #0x70
00000000006baa2c	stp	x22, x21, [sp, #0x40]
00000000006baa30	stp	x20, x19, [sp, #0x50]
00000000006baa34	stp	x29, x30, [sp, #0x60]
00000000006baa38	add	x29, sp, #0x60
00000000006baa3c	mov	x19, x2
00000000006baa40	mov	x20, x1
00000000006baa44	mov	x21, x0
00000000006baa48	adrp	x1, 604 ; 0x916000
00000000006baa4c	add	x1, x1, #0x4a8 ; literal pool for: "C"
00000000006baa50	add	x0, sp, #0x8
00000000006baa54	bl	__ZN2cs19csPushNumericLocaleC1EPKc
00000000006baa58	mov	x0, x20
00000000006baa5c	bl	__Z26ccStrDump_ShowMasterHeaderj
00000000006baa60	tbz	w0, #0x0, 0x6bab14
00000000006baa64	mov	x0, x21
00000000006baa68	mov	x1, x20
00000000006baa6c	mov	x2, x19
00000000006baa70	mov	x3, #0x0
00000000006baa74	bl	__Z13ccStrDump_MolRK10ccMoleculejiPK20ccMoleculeOrReaction
00000000006baa78	mov	w0, #0x40
00000000006baa7c	bl	0x889298 ; symbol stub for: __Znwm
00000000006baa80	mov	x19, x0
00000000006baa84	mov	w8, #0x2d2d
00000000006baa88	strh	w8, [x0, #0x30]
00000000006baa8c	movi.16b	v0, #0x2d
00000000006baa90	stp	q0, q0, [x0, #0x10]
00000000006baa94	str	q0, [x0]
00000000006baa98	strb	wzr, [x0, #0x32]
00000000006baa9c	adrp	x0, 827 ; 0x9f5000
00000000006baaa0	add	x0, x0, #0x968
00000000006baaa4	mov	x1, x19
00000000006baaa8	bl	__ZN8ccOutputlsEPKc
00000000006baaac	mov	x20, x0
00000000006baab0	ldr	w8, [x0, #0x74]
00000000006baab4	cbnz	w8, 0x6bab0c
00000000006baab8	ldr	x8, [x20, #0x78]!
00000000006baabc	ldur	x8, [x8, #-0x18]
00000000006baac0	add	x0, x20, x8
00000000006baac4	sub	x8, x29, #0x28
00000000006baac8	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000006baacc	adrp	x1, 746 ; 0x9a4000
00000000006baad0	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000006baad4	sub	x0, x29, #0x28
00000000006baad8	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000006baadc	ldr	x8, [x0]
00000000006baae0	ldr	x8, [x8, #0x38]
00000000006baae4	mov	w1, #0xa
00000000006baae8	blr	x8
00000000006baaec	mov	x21, x0
00000000006baaf0	sub	x0, x29, #0x28
00000000006baaf4	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000006baaf8	mov	x0, x20
00000000006baafc	mov	x1, x21
00000000006bab00	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000006bab04	mov	x0, x20
00000000006bab08	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000006bab0c	mov	x0, x19
00000000006bab10	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006bab14	add	x0, sp, #0x8
00000000006bab18	bl	__ZN2cs12csPushLocaleD2Ev
00000000006bab1c	ldp	x29, x30, [sp, #0x60]
00000000006bab20	ldp	x20, x19, [sp, #0x50]
00000000006bab24	ldp	x22, x21, [sp, #0x40]
00000000006bab28	add	sp, sp, #0x70
00000000006bab2c	ret
00000000006bab30	mov	x20, x0
00000000006bab34	sub	x0, x29, #0x28
00000000006bab38	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000006bab3c	b	0x6bab48
00000000006bab40	b	0x6bab54
00000000006bab44	mov	x20, x0
00000000006bab48	mov	x0, x19
00000000006bab4c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006bab50	b	0x6bab58
00000000006bab54	mov	x20, x0
00000000006bab58	add	x0, sp, #0x8
00000000006bab5c	bl	__ZN2cs12csPushLocaleD2Ev
00000000006bab60	mov	x0, x20
00000000006bab64	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccMolecule::Alpha_AB(ccSet const&) const`

- **符号原名**：`__ZNK10ccMolecule8Alpha_ABERK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：79 行

```asm
00000000006b71fc	stp	x24, x23, [sp, #-0x40]!
00000000006b7200	stp	x22, x21, [sp, #0x10]
00000000006b7204	stp	x20, x19, [sp, #0x20]
00000000006b7208	stp	x29, x30, [sp, #0x30]
00000000006b720c	add	x29, sp, #0x30
00000000006b7210	mov	x20, x1
00000000006b7214	mov	x21, x0
00000000006b7218	mov	x19, x8
00000000006b721c	ldr	x8, [x0, #0x58]
00000000006b7220	cbz	x8, 0x6b7280
00000000006b7224	mov	x0, x21
00000000006b7228	mov	w1, #0x20
00000000006b722c	mov	w2, #0x10
00000000006b7230	mov	w3, #0x0
00000000006b7234	mov	x4, #0x0
00000000006b7238	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000006b723c	ldr	x8, [x0, #0xb8]
00000000006b7240	cbz	x8, 0x6b7280
00000000006b7244	mov	x0, x21
00000000006b7248	mov	w1, #0x20
00000000006b724c	mov	w2, #0x10
00000000006b7250	mov	w3, #0x0
00000000006b7254	mov	x4, #0x0
00000000006b7258	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000006b725c	mov	w1, #0x0
00000000006b7260	bl	__ZNK5ccAdj8GetAlphaEb
00000000006b7264	mov	x8, x19
00000000006b7268	mov	x1, x20
00000000006b726c	ldp	x29, x30, [sp, #0x30]
00000000006b7270	ldp	x20, x19, [sp, #0x20]
00000000006b7274	ldp	x22, x21, [sp, #0x10]
00000000006b7278	ldp	x24, x23, [sp], #0x40
00000000006b727c	b	__ZNK5ccAlf8Alpha_ABERK5ccSet
00000000006b7280	ldr	x8, [x21]
00000000006b7284	ldr	x8, [x8, #0x138]
00000000006b7288	mov	x0, x21
00000000006b728c	blr	x8
00000000006b7290	mov	x1, x0
00000000006b7294	mov	x0, x19
00000000006b7298	bl	__ZN5ccSetC1Ei
00000000006b729c	mov	w22, #0x0
00000000006b72a0	ldr	x8, [x21]
00000000006b72a4	ldr	x8, [x8, #0x138]
00000000006b72a8	mov	x0, x21
00000000006b72ac	blr	x8
00000000006b72b0	cmp	w22, w0
00000000006b72b4	b.ge	0x6b730c
00000000006b72b8	ldr	x8, [x21]
00000000006b72bc	ldr	x8, [x8, #0x1a8]
00000000006b72c0	mov	x0, x21
00000000006b72c4	mov	x1, x22
00000000006b72c8	blr	x8
00000000006b72cc	mov	x23, x0
00000000006b72d0	cbz	x0, 0x6b7304
00000000006b72d4	ldr	w1, [x23, #0x14]
00000000006b72d8	mov	x0, x20
00000000006b72dc	bl	__ZNK5ccSet5IsMemEi
00000000006b72e0	tbnz	w0, #0x0, 0x6b72f4
00000000006b72e4	ldr	w1, [x23, #0x18]
00000000006b72e8	mov	x0, x20
00000000006b72ec	bl	__ZNK5ccSet5IsMemEi
00000000006b72f0	cbz	w0, 0x6b7304
00000000006b72f4	mov	x0, x19
00000000006b72f8	mov	x1, x22
00000000006b72fc	mov	w2, #0x1
00000000006b7300	bl	__ZN5ccSet6SetMemEib
00000000006b7304	add	w22, w22, #0x1
00000000006b7308	b	0x6b72a0
00000000006b730c	ldp	x29, x30, [sp, #0x30]
00000000006b7310	ldp	x20, x19, [sp, #0x20]
00000000006b7314	ldp	x22, x21, [sp, #0x10]
00000000006b7318	ldp	x24, x23, [sp], #0x40
00000000006b731c	ret
00000000006b7320	b	0x6b7324
00000000006b7324	mov	x20, x0
00000000006b7328	mov	x0, x19
00000000006b732c	bl	__ZN5ccSetD1Ev
00000000006b7330	mov	x0, x20
00000000006b7334	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccMolecule::Alpha_AA(ccSet const&) const`

- **符号原名**：`__ZNK10ccMolecule8Alpha_AAERK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：79 行

```asm
00000000006b7338	stp	x24, x23, [sp, #-0x40]!
00000000006b733c	stp	x22, x21, [sp, #0x10]
00000000006b7340	stp	x20, x19, [sp, #0x20]
00000000006b7344	stp	x29, x30, [sp, #0x30]
00000000006b7348	add	x29, sp, #0x30
00000000006b734c	mov	x20, x1
00000000006b7350	mov	x21, x0
00000000006b7354	mov	x19, x8
00000000006b7358	ldr	x8, [x0, #0x58]
00000000006b735c	cbz	x8, 0x6b73bc
00000000006b7360	mov	x0, x21
00000000006b7364	mov	w1, #0x20
00000000006b7368	mov	w2, #0x10
00000000006b736c	mov	w3, #0x0
00000000006b7370	mov	x4, #0x0
00000000006b7374	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000006b7378	ldr	x8, [x0, #0xb8]
00000000006b737c	cbz	x8, 0x6b73bc
00000000006b7380	mov	x0, x21
00000000006b7384	mov	w1, #0x20
00000000006b7388	mov	w2, #0x10
00000000006b738c	mov	w3, #0x0
00000000006b7390	mov	x4, #0x0
00000000006b7394	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000006b7398	mov	w1, #0x0
00000000006b739c	bl	__ZNK5ccAdj8GetAlphaEb
00000000006b73a0	mov	x8, x19
00000000006b73a4	mov	x1, x20
00000000006b73a8	ldp	x29, x30, [sp, #0x30]
00000000006b73ac	ldp	x20, x19, [sp, #0x20]
00000000006b73b0	ldp	x22, x21, [sp, #0x10]
00000000006b73b4	ldp	x24, x23, [sp], #0x40
00000000006b73b8	b	__ZNK5ccAlf8Alpha_AAERK5ccSet
00000000006b73bc	ldr	x8, [x21]
00000000006b73c0	ldr	x8, [x8, #0x130]
00000000006b73c4	mov	x0, x21
00000000006b73c8	blr	x8
00000000006b73cc	mov	x1, x0
00000000006b73d0	mov	x0, x19
00000000006b73d4	bl	__ZN5ccSetC1Ei
00000000006b73d8	mov	w22, #0x0
00000000006b73dc	ldr	x8, [x21]
00000000006b73e0	ldr	x8, [x8, #0x138]
00000000006b73e4	mov	x0, x21
00000000006b73e8	blr	x8
00000000006b73ec	cmp	w22, w0
00000000006b73f0	b.ge	0x6b7448
00000000006b73f4	ldr	x8, [x21]
00000000006b73f8	ldr	x8, [x8, #0x1a8]
00000000006b73fc	mov	x0, x21
00000000006b7400	mov	x1, x22
00000000006b7404	blr	x8
00000000006b7408	mov	x23, x0
00000000006b740c	cbz	x0, 0x6b7440
00000000006b7410	ldr	w1, [x23, #0x14]
00000000006b7414	mov	x0, x20
00000000006b7418	bl	__ZNK5ccSet5IsMemEi
00000000006b741c	ldr	w1, [x23, #0x18]
00000000006b7420	tbnz	w0, #0x0, 0x6b7434
00000000006b7424	mov	x0, x20
00000000006b7428	bl	__ZNK5ccSet5IsMemEi
00000000006b742c	cbz	w0, 0x6b7440
00000000006b7430	ldr	w1, [x23, #0x14]
00000000006b7434	mov	x0, x19
00000000006b7438	mov	w2, #0x1
00000000006b743c	bl	__ZN5ccSet6SetMemEib
00000000006b7440	add	w22, w22, #0x1
00000000006b7444	b	0x6b73dc
00000000006b7448	ldp	x29, x30, [sp, #0x30]
00000000006b744c	ldp	x20, x19, [sp, #0x20]
00000000006b7450	ldp	x22, x21, [sp, #0x10]
00000000006b7454	ldp	x24, x23, [sp], #0x40
00000000006b7458	ret
00000000006b745c	b	0x6b7460
00000000006b7460	mov	x20, x0
00000000006b7464	mov	x0, x19
00000000006b7468	bl	__ZN5ccSetD1Ev
00000000006b746c	mov	x0, x20
00000000006b7470	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccMolecule::GetAvgBondLength(ccSet const*, Dimensions2or3) const`

- **符号原名**：`__ZNK10ccMolecule16GetAvgBondLengthEPK5ccSet14Dimensions2or3`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：77 行

```asm
00000000005ea1cc	sub	sp, sp, #0xa0
00000000005ea1d0	stp	d9, d8, [sp, #0x60]
00000000005ea1d4	stp	x22, x21, [sp, #0x70]
00000000005ea1d8	stp	x20, x19, [sp, #0x80]
00000000005ea1dc	stp	x29, x30, [sp, #0x90]
00000000005ea1e0	add	x29, sp, #0x90
00000000005ea1e4	mov	x19, x2
00000000005ea1e8	mov	x20, x0
00000000005ea1ec	stur	x1, [x29, #-0x38]
00000000005ea1f0	mov	x0, sp
00000000005ea1f4	sub	x2, x29, #0x38
00000000005ea1f8	mov	x1, x20
00000000005ea1fc	bl	__ZN19ccDefaultToAllBondsC1ERK10ccMoleculeRPK5ccSet
00000000005ea200	ldur	x0, [x29, #-0x38]
00000000005ea204	ldr	w8, [x0, #0x50]
00000000005ea208	cmn	w8, #0x1
00000000005ea20c	b.eq	0x5ea290
00000000005ea210	mov	w1, #-0x1
00000000005ea214	bl	__ZNK5ccSet7NextMemEi
00000000005ea218	mov	x21, x0
00000000005ea21c	cmn	w0, #0x1
00000000005ea220	b.eq	0x5ea290
00000000005ea224	movi	d9, #0000000000000000
00000000005ea228	ldr	x8, [x20]
00000000005ea22c	ldr	x8, [x8, #0x1a8]
00000000005ea230	mov	x0, x20
00000000005ea234	mov	x1, x21
00000000005ea238	blr	x8
00000000005ea23c	ldr	w22, [x0, #0x14]
00000000005ea240	ldr	x8, [x20]
00000000005ea244	ldr	x8, [x8, #0x1a8]
00000000005ea248	mov	x0, x20
00000000005ea24c	mov	x1, x21
00000000005ea250	blr	x8
00000000005ea254	ldr	w2, [x0, #0x18]
00000000005ea258	mov	x0, x20
00000000005ea25c	mov	x1, x22
00000000005ea260	mov	x3, x19
00000000005ea264	bl	__Z15ccDistAASquaredRK10ccMoleculeii14Dimensions2or3
00000000005ea268	fmov	d8, d0
00000000005ea26c	ldur	x0, [x29, #-0x38]
00000000005ea270	mov	x1, x21
00000000005ea274	bl	__ZNK5ccSet7NextMemEi
00000000005ea278	mov	x21, x0
00000000005ea27c	fadd	d9, d9, d8
00000000005ea280	cmn	w0, #0x1
00000000005ea284	b.ne	0x5ea228
00000000005ea288	fcmp	d9, #0.0
00000000005ea28c	b.ne	0x5ea2c0
00000000005ea290	adrp	x8, 891 ; 0x965000
00000000005ea294	add	x8, x8, #0xce8
00000000005ea298	ldr	d8, [x8]
00000000005ea29c	mov	x0, sp
00000000005ea2a0	bl	__ZN5ccSetD1Ev
00000000005ea2a4	fmov	d0, d8
00000000005ea2a8	ldp	x29, x30, [sp, #0x90]
00000000005ea2ac	ldp	x20, x19, [sp, #0x80]
00000000005ea2b0	ldp	x22, x21, [sp, #0x70]
00000000005ea2b4	ldp	d9, d8, [sp, #0x60]
00000000005ea2b8	add	sp, sp, #0xa0
00000000005ea2bc	ret
00000000005ea2c0	ldur	x19, [x29, #-0x38]
00000000005ea2c4	ldr	w0, [x19, #0x54]
00000000005ea2c8	tbz	w0, #0x1f, 0x5ea2d8
00000000005ea2cc	mov	x0, x19
00000000005ea2d0	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005ea2d4	str	w0, [x19, #0x54]
00000000005ea2d8	scvtf	d0, w0
00000000005ea2dc	fdiv	d0, d9, d0
00000000005ea2e0	fsqrt	d8, d0
00000000005ea2e4	b	0x5ea29c
00000000005ea2e8	b	0x5ea2ec
00000000005ea2ec	mov	x19, x0
00000000005ea2f0	mov	x0, sp
00000000005ea2f4	bl	__ZN5ccSetD1Ev
00000000005ea2f8	mov	x0, x19
00000000005ea2fc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccMolecule::Alpha_BA(ccSet const&) const`

- **符号原名**：`__ZNK10ccMolecule8Alpha_BAERK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：77 行

```asm
00000000006b7474	stp	x24, x23, [sp, #-0x40]!
00000000006b7478	stp	x22, x21, [sp, #0x10]
00000000006b747c	stp	x20, x19, [sp, #0x20]
00000000006b7480	stp	x29, x30, [sp, #0x30]
00000000006b7484	add	x29, sp, #0x30
00000000006b7488	mov	x20, x1
00000000006b748c	mov	x21, x0
00000000006b7490	mov	x19, x8
00000000006b7494	ldr	x8, [x0, #0x58]
00000000006b7498	cbz	x8, 0x6b74f8
00000000006b749c	mov	x0, x21
00000000006b74a0	mov	w1, #0x20
00000000006b74a4	mov	w2, #0x10
00000000006b74a8	mov	w3, #0x0
00000000006b74ac	mov	x4, #0x0
00000000006b74b0	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000006b74b4	ldr	x8, [x0, #0xb8]
00000000006b74b8	cbz	x8, 0x6b74f8
00000000006b74bc	mov	x0, x21
00000000006b74c0	mov	w1, #0x20
00000000006b74c4	mov	w2, #0x10
00000000006b74c8	mov	w3, #0x0
00000000006b74cc	mov	x4, #0x0
00000000006b74d0	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000006b74d4	mov	w1, #0x0
00000000006b74d8	bl	__ZNK5ccAdj8GetAlphaEb
00000000006b74dc	mov	x8, x19
00000000006b74e0	mov	x1, x20
00000000006b74e4	ldp	x29, x30, [sp, #0x30]
00000000006b74e8	ldp	x20, x19, [sp, #0x20]
00000000006b74ec	ldp	x22, x21, [sp, #0x10]
00000000006b74f0	ldp	x24, x23, [sp], #0x40
00000000006b74f4	b	__ZNK5ccAlf8Alpha_BAERK5ccSet
00000000006b74f8	ldr	x8, [x21]
00000000006b74fc	ldr	x8, [x8, #0x130]
00000000006b7500	mov	x0, x21
00000000006b7504	blr	x8
00000000006b7508	mov	x1, x0
00000000006b750c	mov	x0, x19
00000000006b7510	bl	__ZN5ccSetC1Ei
00000000006b7514	mov	x0, x20
00000000006b7518	mov	w1, #-0x1
00000000006b751c	bl	__ZNK5ccSet7NextMemEi
00000000006b7520	mov	x22, x0
00000000006b7524	cmn	w22, #0x1
00000000006b7528	b.eq	0x6b7578
00000000006b752c	ldr	x8, [x21]
00000000006b7530	ldr	x8, [x8, #0x1a8]
00000000006b7534	mov	x0, x21
00000000006b7538	mov	x1, x22
00000000006b753c	blr	x8
00000000006b7540	mov	x23, x0
00000000006b7544	ldr	w1, [x0, #0x14]
00000000006b7548	mov	x0, x19
00000000006b754c	mov	w2, #0x1
00000000006b7550	bl	__ZN5ccSet6SetMemEib
00000000006b7554	ldr	w1, [x23, #0x18]
00000000006b7558	mov	x0, x19
00000000006b755c	mov	w2, #0x1
00000000006b7560	bl	__ZN5ccSet6SetMemEib
00000000006b7564	mov	x0, x20
00000000006b7568	mov	x1, x22
00000000006b756c	bl	__ZNK5ccSet7NextMemEi
00000000006b7570	mov	x22, x0
00000000006b7574	b	0x6b7524
00000000006b7578	ldp	x29, x30, [sp, #0x30]
00000000006b757c	ldp	x20, x19, [sp, #0x20]
00000000006b7580	ldp	x22, x21, [sp, #0x10]
00000000006b7584	ldp	x24, x23, [sp], #0x40
00000000006b7588	ret
00000000006b758c	b	0x6b7594
00000000006b7590	b	0x6b7594
00000000006b7594	mov	x20, x0
00000000006b7598	mov	x0, x19
00000000006b759c	bl	__ZN5ccSetD1Ev
00000000006b75a0	mov	x0, x20
00000000006b75a4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccMolecule::Alpha_AB(int) const`

- **符号原名**：`__ZNK10ccMolecule8Alpha_ABEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：76 行

```asm
00000000006b6f10	stp	x22, x21, [sp, #-0x30]!
00000000006b6f14	stp	x20, x19, [sp, #0x10]
00000000006b6f18	stp	x29, x30, [sp, #0x20]
00000000006b6f1c	add	x29, sp, #0x20
00000000006b6f20	mov	x20, x1
00000000006b6f24	mov	x21, x0
00000000006b6f28	mov	x19, x8
00000000006b6f2c	ldr	x8, [x0, #0x58]
00000000006b6f30	cbz	x8, 0x6b6f98
00000000006b6f34	mov	x0, x21
00000000006b6f38	mov	w1, #0x20
00000000006b6f3c	mov	w2, #0x10
00000000006b6f40	mov	w3, #0x0
00000000006b6f44	mov	x4, #0x0
00000000006b6f48	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000006b6f4c	ldr	x8, [x0, #0xb8]
00000000006b6f50	cbz	x8, 0x6b6f98
00000000006b6f54	mov	x0, x21
00000000006b6f58	mov	w1, #0x20
00000000006b6f5c	mov	w2, #0x10
00000000006b6f60	mov	w3, #0x0
00000000006b6f64	mov	x4, #0x0
00000000006b6f68	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000006b6f6c	mov	w1, #0x0
00000000006b6f70	bl	__ZNK5ccAdj8GetAlphaEb
00000000006b6f74	add	x0, x0, #0x70
00000000006b6f78	mov	x1, x20
00000000006b6f7c	bl	__ZNK10ccSetArrayixEi
00000000006b6f80	mov	x1, x0
00000000006b6f84	mov	x0, x19
00000000006b6f88	ldp	x29, x30, [sp, #0x20]
00000000006b6f8c	ldp	x20, x19, [sp, #0x10]
00000000006b6f90	ldp	x22, x21, [sp], #0x30
00000000006b6f94	b	__ZN5ccSetC1ERKS_
00000000006b6f98	ldr	x8, [x21]
00000000006b6f9c	ldr	x8, [x8, #0x138]
00000000006b6fa0	mov	x0, x21
00000000006b6fa4	blr	x8
00000000006b6fa8	mov	x1, x0
00000000006b6fac	mov	x0, x19
00000000006b6fb0	bl	__ZN5ccSetC1Ei
00000000006b6fb4	mov	w22, #0x0
00000000006b6fb8	ldr	x8, [x21]
00000000006b6fbc	ldr	x8, [x8, #0x138]
00000000006b6fc0	mov	x0, x21
00000000006b6fc4	blr	x8
00000000006b6fc8	cmp	w22, w0
00000000006b6fcc	b.ge	0x6b7018
00000000006b6fd0	ldr	x8, [x21]
00000000006b6fd4	ldr	x8, [x8, #0x1a8]
00000000006b6fd8	mov	x0, x21
00000000006b6fdc	mov	x1, x22
00000000006b6fe0	blr	x8
00000000006b6fe4	cbz	x0, 0x6b7010
00000000006b6fe8	ldr	w8, [x0, #0x14]
00000000006b6fec	cmp	w8, w20
00000000006b6ff0	b.eq	0x6b7000
00000000006b6ff4	ldr	w8, [x0, #0x18]
00000000006b6ff8	cmp	w8, w20
00000000006b6ffc	b.ne	0x6b7010
00000000006b7000	mov	x0, x19
00000000006b7004	mov	x1, x22
00000000006b7008	mov	w2, #0x1
00000000006b700c	bl	__ZN5ccSet6SetMemEib
00000000006b7010	add	w22, w22, #0x1
00000000006b7014	b	0x6b6fb8
00000000006b7018	ldp	x29, x30, [sp, #0x20]
00000000006b701c	ldp	x20, x19, [sp, #0x10]
00000000006b7020	ldp	x22, x21, [sp], #0x30
00000000006b7024	ret
00000000006b7028	b	0x6b702c
00000000006b702c	mov	x20, x0
00000000006b7030	mov	x0, x19
00000000006b7034	bl	__ZN5ccSetD1Ev
00000000006b7038	mov	x0, x20
00000000006b703c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccMolecule::Alpha_BB(ccSet const&) const`

- **符号原名**：`__ZNK10ccMolecule8Alpha_BBERK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：76 行

```asm
00000000006b75a8	sub	sp, sp, #0x90
00000000006b75ac	stp	x22, x21, [sp, #0x60]
00000000006b75b0	stp	x20, x19, [sp, #0x70]
00000000006b75b4	stp	x29, x30, [sp, #0x80]
00000000006b75b8	add	x29, sp, #0x80
00000000006b75bc	mov	x20, x1
00000000006b75c0	mov	x21, x0
00000000006b75c4	mov	x19, x8
00000000006b75c8	ldr	x8, [x0, #0x58]
00000000006b75cc	cbz	x8, 0x6b762c
00000000006b75d0	mov	x0, x21
00000000006b75d4	mov	w1, #0x20
00000000006b75d8	mov	w2, #0x10
00000000006b75dc	mov	w3, #0x0
00000000006b75e0	mov	x4, #0x0
00000000006b75e4	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000006b75e8	ldr	x8, [x0, #0xb8]
00000000006b75ec	cbz	x8, 0x6b762c
00000000006b75f0	mov	x0, x21
00000000006b75f4	mov	w1, #0x20
00000000006b75f8	mov	w2, #0x10
00000000006b75fc	mov	w3, #0x0
00000000006b7600	mov	x4, #0x0
00000000006b7604	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000006b7608	mov	w1, #0x0
00000000006b760c	bl	__ZNK5ccAdj8GetAlphaEb
00000000006b7610	mov	x8, x19
00000000006b7614	mov	x1, x20
00000000006b7618	ldp	x29, x30, [sp, #0x80]
00000000006b761c	ldp	x20, x19, [sp, #0x70]
00000000006b7620	ldp	x22, x21, [sp, #0x60]
00000000006b7624	add	sp, sp, #0x90
00000000006b7628	b	__ZNK5ccAlf8Alpha_BBERK5ccSet
00000000006b762c	ldr	x8, [x21]
00000000006b7630	ldr	x8, [x8, #0x138]
00000000006b7634	mov	x0, x21
00000000006b7638	blr	x8
00000000006b763c	mov	x1, x0
00000000006b7640	mov	x0, x19
00000000006b7644	bl	__ZN5ccSetC1Ei
00000000006b7648	mov	x0, x20
00000000006b764c	mov	w1, #-0x1
00000000006b7650	bl	__ZNK5ccSet7NextMemEi
00000000006b7654	mov	x22, x0
00000000006b7658	cmn	w22, #0x1
00000000006b765c	b.eq	0x6b7698
00000000006b7660	add	x8, sp, #0x8
00000000006b7664	mov	x0, x21
00000000006b7668	mov	x1, x22
00000000006b766c	bl	__ZNK10ccMolecule8Alpha_BBEi
00000000006b7670	add	x1, sp, #0x8
00000000006b7674	mov	x0, x19
00000000006b7678	bl	__ZN5ccSetpLERKS_
00000000006b767c	add	x0, sp, #0x8
00000000006b7680	bl	__ZN5ccSetD1Ev
00000000006b7684	mov	x0, x20
00000000006b7688	mov	x1, x22
00000000006b768c	bl	__ZNK5ccSet7NextMemEi
00000000006b7690	mov	x22, x0
00000000006b7694	b	0x6b7658
00000000006b7698	ldp	x29, x30, [sp, #0x80]
00000000006b769c	ldp	x20, x19, [sp, #0x70]
00000000006b76a0	ldp	x22, x21, [sp, #0x60]
00000000006b76a4	add	sp, sp, #0x90
00000000006b76a8	ret
00000000006b76ac	b	0x6b76c4
00000000006b76b0	b	0x6b76c4
00000000006b76b4	mov	x20, x0
00000000006b76b8	add	x0, sp, #0x8
00000000006b76bc	bl	__ZN5ccSetD1Ev
00000000006b76c0	b	0x6b76c8
00000000006b76c4	mov	x20, x0
00000000006b76c8	mov	x0, x19
00000000006b76cc	bl	__ZN5ccSetD1Ev
00000000006b76d0	mov	x0, x20
00000000006b76d4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccMolecule::Alpha_AA(int) const`

- **符号原名**：`__ZNK10ccMolecule8Alpha_AAEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：75 行

```asm
00000000006b6de4	stp	x22, x21, [sp, #-0x30]!
00000000006b6de8	stp	x20, x19, [sp, #0x10]
00000000006b6dec	stp	x29, x30, [sp, #0x20]
00000000006b6df0	add	x29, sp, #0x20
00000000006b6df4	mov	x20, x1
00000000006b6df8	mov	x21, x0
00000000006b6dfc	mov	x19, x8
00000000006b6e00	ldr	x8, [x0, #0x58]
00000000006b6e04	cbz	x8, 0x6b6e6c
00000000006b6e08	mov	x0, x21
00000000006b6e0c	mov	w1, #0x20
00000000006b6e10	mov	w2, #0x10
00000000006b6e14	mov	w3, #0x0
00000000006b6e18	mov	x4, #0x0
00000000006b6e1c	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000006b6e20	ldr	x8, [x0, #0xb8]
00000000006b6e24	cbz	x8, 0x6b6e6c
00000000006b6e28	mov	x0, x21
00000000006b6e2c	mov	w1, #0x20
00000000006b6e30	mov	w2, #0x10
00000000006b6e34	mov	w3, #0x0
00000000006b6e38	mov	x4, #0x0
00000000006b6e3c	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000006b6e40	mov	w1, #0x0
00000000006b6e44	bl	__ZNK5ccAdj8GetAlphaEb
00000000006b6e48	add	x0, x0, #0x38
00000000006b6e4c	mov	x1, x20
00000000006b6e50	bl	__ZNK10ccSetArrayixEi
00000000006b6e54	mov	x1, x0
00000000006b6e58	mov	x0, x19
00000000006b6e5c	ldp	x29, x30, [sp, #0x20]
00000000006b6e60	ldp	x20, x19, [sp, #0x10]
00000000006b6e64	ldp	x22, x21, [sp], #0x30
00000000006b6e68	b	__ZN5ccSetC1ERKS_
00000000006b6e6c	ldr	x8, [x21]
00000000006b6e70	ldr	x8, [x8, #0x130]
00000000006b6e74	mov	x0, x21
00000000006b6e78	blr	x8
00000000006b6e7c	mov	x1, x0
00000000006b6e80	mov	x0, x19
00000000006b6e84	bl	__ZN5ccSetC1Ei
00000000006b6e88	mov	w22, #0x0
00000000006b6e8c	ldr	x8, [x21]
00000000006b6e90	ldr	x8, [x8, #0x138]
00000000006b6e94	mov	x0, x21
00000000006b6e98	blr	x8
00000000006b6e9c	cmp	w22, w0
00000000006b6ea0	b.ge	0x6b6ee8
00000000006b6ea4	ldr	x8, [x21]
00000000006b6ea8	ldr	x8, [x8, #0x1a8]
00000000006b6eac	mov	x0, x21
00000000006b6eb0	mov	x1, x22
00000000006b6eb4	blr	x8
00000000006b6eb8	cbz	x0, 0x6b6ee0
00000000006b6ebc	ldp	w8, w1, [x0, #0x14]
00000000006b6ec0	cmp	w8, w20
00000000006b6ec4	b.eq	0x6b6ed4
00000000006b6ec8	cmp	w1, w20
00000000006b6ecc	mov	x1, x8
00000000006b6ed0	b.ne	0x6b6ee0
00000000006b6ed4	mov	x0, x19
00000000006b6ed8	mov	w2, #0x1
00000000006b6edc	bl	__ZN5ccSet6SetMemEib
00000000006b6ee0	add	w22, w22, #0x1
00000000006b6ee4	b	0x6b6e8c
00000000006b6ee8	ldp	x29, x30, [sp, #0x20]
00000000006b6eec	ldp	x20, x19, [sp, #0x10]
00000000006b6ef0	ldp	x22, x21, [sp], #0x30
00000000006b6ef4	ret
00000000006b6ef8	b	0x6b6efc
00000000006b6efc	mov	x20, x0
00000000006b6f00	mov	x0, x19
00000000006b6f04	bl	__ZN5ccSetD1Ev
00000000006b6f08	mov	x0, x20
00000000006b6f0c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccMolecule::Alpha_BB(int) const`

- **符号原名**：`__ZNK10ccMolecule8Alpha_BBEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：75 行

```asm
00000000006b70d0	sub	sp, sp, #0x140
00000000006b70d4	stp	x22, x21, [sp, #0x110]
00000000006b70d8	stp	x20, x19, [sp, #0x120]
00000000006b70dc	stp	x29, x30, [sp, #0x130]
00000000006b70e0	add	x29, sp, #0x130
00000000006b70e4	mov	x21, x1
00000000006b70e8	mov	x20, x0
00000000006b70ec	mov	x19, x8
00000000006b70f0	ldr	x8, [x0, #0x58]
00000000006b70f4	cbz	x8, 0x6b7160
00000000006b70f8	mov	x0, x20
00000000006b70fc	mov	w1, #0x20
00000000006b7100	mov	w2, #0x10
00000000006b7104	mov	w3, #0x0
00000000006b7108	mov	x4, #0x0
00000000006b710c	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000006b7110	ldr	x8, [x0, #0xb8]
00000000006b7114	cbz	x8, 0x6b7160
00000000006b7118	mov	x0, x20
00000000006b711c	mov	w1, #0x20
00000000006b7120	mov	w2, #0x10
00000000006b7124	mov	w3, #0x0
00000000006b7128	mov	x4, #0x0
00000000006b712c	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000006b7130	mov	w1, #0x0
00000000006b7134	bl	__ZNK5ccAdj8GetAlphaEb
00000000006b7138	add	x0, x0, #0xe0
00000000006b713c	mov	x1, x21
00000000006b7140	bl	__ZNK10ccSetArrayixEi
00000000006b7144	mov	x1, x0
00000000006b7148	mov	x0, x19
00000000006b714c	ldp	x29, x30, [sp, #0x130]
00000000006b7150	ldp	x20, x19, [sp, #0x120]
00000000006b7154	ldp	x22, x21, [sp, #0x110]
00000000006b7158	add	sp, sp, #0x140
00000000006b715c	b	__ZN5ccSetC1ERKS_
00000000006b7160	add	x8, sp, #0x60
00000000006b7164	mov	x0, x20
00000000006b7168	mov	x1, x21
00000000006b716c	bl	__ZNK10ccMolecule8Alpha_BAEi
00000000006b7170	add	x8, sp, #0x8
00000000006b7174	mov	x0, x21
00000000006b7178	bl	__Z9ccMakeSeti
00000000006b717c	sub	x8, x29, #0x78
00000000006b7180	add	x0, sp, #0x60
00000000006b7184	add	x1, sp, #0x8
00000000006b7188	bl	__ZNK5ccSetmiERKS_
00000000006b718c	sub	x1, x29, #0x78
00000000006b7190	mov	x8, x19
00000000006b7194	mov	x0, x20
00000000006b7198	bl	__ZNK10ccMolecule8Alpha_ABERK5ccSet
00000000006b719c	sub	x0, x29, #0x78
00000000006b71a0	bl	__ZN5ccSetD1Ev
00000000006b71a4	add	x0, sp, #0x8
00000000006b71a8	bl	__ZN5ccSetD1Ev
00000000006b71ac	add	x0, sp, #0x60
00000000006b71b0	bl	__ZN5ccSetD1Ev
00000000006b71b4	ldp	x29, x30, [sp, #0x130]
00000000006b71b8	ldp	x20, x19, [sp, #0x120]
00000000006b71bc	ldp	x22, x21, [sp, #0x110]
00000000006b71c0	add	sp, sp, #0x140
00000000006b71c4	ret
00000000006b71c8	mov	x19, x0
00000000006b71cc	sub	x0, x29, #0x78
00000000006b71d0	bl	__ZN5ccSetD1Ev
00000000006b71d4	b	0x6b71dc
00000000006b71d8	mov	x19, x0
00000000006b71dc	add	x0, sp, #0x8
00000000006b71e0	bl	__ZN5ccSetD1Ev
00000000006b71e4	b	0x6b71ec
00000000006b71e8	mov	x19, x0
00000000006b71ec	add	x0, sp, #0x60
00000000006b71f0	bl	__ZN5ccSetD1Ev
00000000006b71f4	mov	x0, x19
00000000006b71f8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccMolecule::ConvertToSimpleAtom(int)`

- **符号原名**：`__ZN10ccMolecule19ConvertToSimpleAtomEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：72 行

```asm
00000000006b7868	stp	x22, x21, [sp, #-0x30]!
00000000006b786c	stp	x20, x19, [sp, #0x10]
00000000006b7870	stp	x29, x30, [sp, #0x20]
00000000006b7874	add	x29, sp, #0x20
00000000006b7878	mov	x19, x1
00000000006b787c	mov	x20, x0
00000000006b7880	ldr	x8, [x0]
00000000006b7884	ldr	x8, [x8, #0x190]
00000000006b7888	blr	x8
00000000006b788c	mov	x22, x0
00000000006b7890	ldr	x8, [x0]
00000000006b7894	ldr	x8, [x8, #0x18]
00000000006b7898	blr	x8
00000000006b789c	cmp	w0, #0x1
00000000006b78a0	b.ne	0x6b78b8
00000000006b78a4	mov	x0, x22
00000000006b78a8	ldp	x29, x30, [sp, #0x20]
00000000006b78ac	ldp	x20, x19, [sp, #0x10]
00000000006b78b0	ldp	x22, x21, [sp], #0x30
00000000006b78b4	ret
00000000006b78b8	ldr	x8, [x22]
00000000006b78bc	ldr	x8, [x8, #0x28]
00000000006b78c0	mov	x0, x22
00000000006b78c4	blr	x8
00000000006b78c8	cbz	w0, 0x6b78dc
00000000006b78cc	mov	x0, x20
00000000006b78d0	mov	x1, x19
00000000006b78d4	bl	__ZN10ccMolecule21ConvertToNonQueryAtomEi
00000000006b78d8	b	0x6b7954
00000000006b78dc	mov	w0, #0x60
00000000006b78e0	bl	0x889298 ; symbol stub for: __Znwm
00000000006b78e4	mov	x21, x0
00000000006b78e8	mov	x1, x22
00000000006b78ec	bl	__ZN6ccAtomC2ERKS_
00000000006b78f0	ldr	w8, [x22, #0x14]
00000000006b78f4	sub	w8, w8, #0xdd
00000000006b78f8	cmp	w8, #0x13
00000000006b78fc	mov	w9, #0x1
00000000006b7900	lsl	w8, w9, w8
00000000006b7904	mov	w9, #0x1281
00000000006b7908	movk	w9, #0x8, lsl #16
00000000006b790c	and	w8, w8, w9
00000000006b7910	ccmp	w8, #0x0, #0x4, ls
00000000006b7914	b.eq	0x6b7920
00000000006b7918	mov	w8, #0xe5
00000000006b791c	str	w8, [x21, #0x14]
00000000006b7920	ldr	x8, [x20]
00000000006b7924	ldr	x8, [x8, #0x190]
00000000006b7928	mov	x0, x20
00000000006b792c	mov	x1, x19
00000000006b7930	blr	x8
00000000006b7934	cbz	x0, 0x6b7944
00000000006b7938	ldr	x8, [x0]
00000000006b793c	ldr	x8, [x8, #0x8]
00000000006b7940	blr	x8
00000000006b7944	ldr	x8, [x20, #0xe0]
00000000006b7948	str	xzr, [x8, w19, sxtw #3]
00000000006b794c	ldr	x8, [x20, #0xe0]
00000000006b7950	str	x21, [x8, w19, sxtw #3]
00000000006b7954	ldr	x8, [x20]
00000000006b7958	ldr	x2, [x8, #0x190]
00000000006b795c	mov	x0, x20
00000000006b7960	mov	x1, x19
00000000006b7964	ldp	x29, x30, [sp, #0x20]
00000000006b7968	ldp	x20, x19, [sp, #0x10]
00000000006b796c	ldp	x22, x21, [sp], #0x30
00000000006b7970	br	x2
00000000006b7974	mov	x19, x0
00000000006b7978	mov	x0, x21
00000000006b797c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006b7980	mov	x0, x19
00000000006b7984	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccMolecule::OnChangeExternalAtomNumbering(int, ccSet const&)`

- **符号原名**：`__ZN10ccMolecule29OnChangeExternalAtomNumberingEiRK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：68 行

```asm
00000000006afc94	stp	x24, x23, [sp, #-0x40]!
00000000006afc98	stp	x22, x21, [sp, #0x10]
00000000006afc9c	stp	x20, x19, [sp, #0x20]
00000000006afca0	stp	x29, x30, [sp, #0x30]
00000000006afca4	add	x29, sp, #0x30
00000000006afca8	mov	x19, x2
00000000006afcac	mov	x20, x1
00000000006afcb0	mov	x21, x0
00000000006afcb4	ldr	x8, [x0]
00000000006afcb8	ldr	x8, [x8, #0x130]
00000000006afcbc	blr	x8
00000000006afcc0	cmp	w0, #0x1
00000000006afcc4	b.lt	0x6afd34
00000000006afcc8	mov	w23, #0x0
00000000006afccc	mov	w22, #0x0
00000000006afcd0	ldr	x8, [x21]
00000000006afcd4	ldr	x8, [x8, #0x190]
00000000006afcd8	mov	x0, x21
00000000006afcdc	mov	x1, x22
00000000006afce0	blr	x8
00000000006afce4	cbz	x0, 0x6afd14
00000000006afce8	ldr	x8, [x21]
00000000006afcec	ldr	x8, [x8, #0x190]
00000000006afcf0	mov	x0, x21
00000000006afcf4	mov	x1, x22
00000000006afcf8	blr	x8
00000000006afcfc	ldr	x8, [x0]
00000000006afd00	ldr	x8, [x8, #0x90]
00000000006afd04	mov	x1, x20
00000000006afd08	mov	x2, x19
00000000006afd0c	blr	x8
00000000006afd10	orr	w23, w23, w0
00000000006afd14	add	w22, w22, #0x1
00000000006afd18	ldr	x8, [x21]
00000000006afd1c	ldr	x8, [x8, #0x130]
00000000006afd20	mov	x0, x21
00000000006afd24	blr	x8
00000000006afd28	cmp	w22, w0
00000000006afd2c	b.lt	0x6afcd0
00000000006afd30	b	0x6afd38
00000000006afd34	mov	w23, #0x0
00000000006afd38	ldr	x22, [x21, #0x90]
00000000006afd3c	ldr	x8, [x21, #0x98]
00000000006afd40	cmp	x22, x8
00000000006afd44	b.eq	0x6afd60
00000000006afd48	ldr	x0, [x22], #0x8
00000000006afd4c	mov	x1, x20
00000000006afd50	mov	x2, x19
00000000006afd54	bl	__ZN18ccMoleculeProperty29OnChangeExternalAtomNumberingEiRK5ccSet
00000000006afd58	orr	w23, w23, w0
00000000006afd5c	b	0x6afd3c
00000000006afd60	ldr	x22, [x21, #0xa8]
00000000006afd64	ldr	x8, [x21, #0xb0]
00000000006afd68	cmp	x22, x8
00000000006afd6c	b.eq	0x6afd8c
00000000006afd70	mov	x0, x22
00000000006afd74	mov	x1, x20
00000000006afd78	mov	x2, x19
00000000006afd7c	bl	__ZN12ccConstraint29OnChangeExternalAtomNumberingEiRK5ccSet
00000000006afd80	orr	w23, w23, w0
00000000006afd84	add	x22, x22, #0xb0
00000000006afd88	b	0x6afd64
00000000006afd8c	and	w0, w23, #0x1
00000000006afd90	ldp	x29, x30, [sp, #0x30]
00000000006afd94	ldp	x20, x19, [sp, #0x20]
00000000006afd98	ldp	x22, x21, [sp, #0x10]
00000000006afd9c	ldp	x24, x23, [sp], #0x40
00000000006afda0	ret
```

### `ccMolecule::GetAromaticityInfo() const`

- **符号原名**：`__ZNK10ccMolecule18GetAromaticityInfoEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：67 行

```asm
00000000006b6678	sub	sp, sp, #0x40
00000000006b667c	stp	x22, x21, [sp, #0x10]
00000000006b6680	stp	x20, x19, [sp, #0x20]
00000000006b6684	stp	x29, x30, [sp, #0x30]
00000000006b6688	add	x29, sp, #0x30
00000000006b668c	ldr	x20, [x0, #0x68]
00000000006b6690	cbnz	x20, 0x6b66e0
00000000006b6694	mov	x19, x0
00000000006b6698	ldrb	w8, [x0, #0x88]
00000000006b669c	cbnz	w8, 0x6b66f8
00000000006b66a0	mov	w8, #0x1
00000000006b66a4	strb	w8, [x19, #0x88]
00000000006b66a8	mov	w0, #0x128
00000000006b66ac	bl	0x889298 ; symbol stub for: __Znwm
00000000006b66b0	mov	x20, x0
00000000006b66b4	mov	x0, x19
00000000006b66b8	mov	w1, #0x20
00000000006b66bc	mov	w2, #0x10
00000000006b66c0	mov	w3, #0x0
00000000006b66c4	mov	x4, #0x0
00000000006b66c8	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000006b66cc	mov	x1, x0
00000000006b66d0	mov	x0, x20
00000000006b66d4	bl	__ZN17ccAromaticityInfoC1ERK5ccAdj
00000000006b66d8	str	x20, [x19, #0x68]
00000000006b66dc	strb	wzr, [x19, #0x88]
00000000006b66e0	mov	x0, x20
00000000006b66e4	ldp	x29, x30, [sp, #0x30]
00000000006b66e8	ldp	x20, x19, [sp, #0x20]
00000000006b66ec	ldp	x22, x21, [sp, #0x10]
00000000006b66f0	add	sp, sp, #0x40
00000000006b66f4	ret
00000000006b66f8	mov	w0, #0x60
00000000006b66fc	bl	0x889298 ; symbol stub for: __Znwm
00000000006b6700	mov	x19, x0
00000000006b6704	adrp	x8, 646 ; 0x93c000
00000000006b6708	add	x8, x8, #0xa20 ; literal pool for: "aromaticity"
00000000006b670c	str	x8, [sp]
00000000006b6710	mov	w1, #0x7e4
00000000006b6714	bl	__ZN5ccErrC1Eiz
00000000006b6718	mov	w0, #0x18
00000000006b671c	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000006b6720	mov	x20, x0
00000000006b6724	mov	x1, x19
00000000006b6728	bl	__ZN6ccErr2C1EP5ccErr
00000000006b672c	adrp	x1, 750 ; 0x9a4000
00000000006b6730	ldr	x1, [x1, #0x928]
00000000006b6734	adrp	x2, -930 ; 0x314000
00000000006b6738	add	x2, x2, #0x948
00000000006b673c	mov	x0, x20
00000000006b6740	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000006b6744	mov	x21, x0
00000000006b6748	mov	x0, x20
00000000006b674c	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000006b6750	b	0x6b677c
00000000006b6754	mov	x21, x0
00000000006b6758	mov	x0, x19
00000000006b675c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006b6760	b	0x6b677c
00000000006b6764	mov	x21, x0
00000000006b6768	b	0x6b6778
00000000006b676c	mov	x21, x0
00000000006b6770	mov	x0, x20
00000000006b6774	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006b6778	strb	wzr, [x19, #0x88]
00000000006b677c	mov	x0, x21
00000000006b6780	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccMolecule::GetStereo() const`

- **符号原名**：`__ZNK10ccMolecule9GetStereoEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：64 行

```asm
00000000006b6990	sub	sp, sp, #0x40
00000000006b6994	stp	x22, x21, [sp, #0x10]
00000000006b6998	stp	x20, x19, [sp, #0x20]
00000000006b699c	stp	x29, x30, [sp, #0x30]
00000000006b69a0	add	x29, sp, #0x30
00000000006b69a4	ldr	x20, [x0, #0x80]
00000000006b69a8	cbnz	x20, 0x6b69e8
00000000006b69ac	mov	x19, x0
00000000006b69b0	ldrb	w8, [x0, #0x89]
00000000006b69b4	cbnz	w8, 0x6b6a00
00000000006b69b8	mov	w8, #0x1
00000000006b69bc	strb	w8, [x19, #0x89]
00000000006b69c0	mov	x0, x19
00000000006b69c4	bl	__ZNK10ccMolecule18GetGraphicalStereoEv
00000000006b69c8	mov	w0, #0x3b8
00000000006b69cc	bl	0x889298 ; symbol stub for: __Znwm
00000000006b69d0	mov	x20, x0
00000000006b69d4	mov	x1, x19
00000000006b69d8	mov	w2, #0x20
00000000006b69dc	bl	__ZN8ccStereoC1ERK10ccMoleculePP5ccErr
00000000006b69e0	str	x20, [x19, #0x80]
00000000006b69e4	strb	wzr, [x19, #0x89]
00000000006b69e8	mov	x0, x20
00000000006b69ec	ldp	x29, x30, [sp, #0x30]
00000000006b69f0	ldp	x20, x19, [sp, #0x20]
00000000006b69f4	ldp	x22, x21, [sp, #0x10]
00000000006b69f8	add	sp, sp, #0x40
00000000006b69fc	ret
00000000006b6a00	mov	w0, #0x60
00000000006b6a04	bl	0x889298 ; symbol stub for: __Znwm
00000000006b6a08	mov	x19, x0
00000000006b6a0c	adrp	x8, 619 ; 0x921000
00000000006b6a10	add	x8, x8, #0x424 ; literal pool for: "stereo"
00000000006b6a14	str	x8, [sp]
00000000006b6a18	mov	w1, #0x7e4
00000000006b6a1c	bl	__ZN5ccErrC1Eiz
00000000006b6a20	mov	w0, #0x18
00000000006b6a24	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000006b6a28	mov	x21, x0
00000000006b6a2c	mov	x1, x19
00000000006b6a30	bl	__ZN6ccErr2C1EP5ccErr
00000000006b6a34	adrp	x1, 750 ; 0x9a4000
00000000006b6a38	ldr	x1, [x1, #0x928]
00000000006b6a3c	adrp	x2, -930 ; 0x314000
00000000006b6a40	add	x2, x2, #0x948
00000000006b6a44	mov	x0, x21
00000000006b6a48	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000006b6a4c	mov	x20, x0
00000000006b6a50	mov	x0, x21
00000000006b6a54	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000006b6a58	b	0x6b6a88
00000000006b6a5c	mov	x20, x0
00000000006b6a60	mov	x0, x19
00000000006b6a64	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006b6a68	b	0x6b6a88
00000000006b6a6c	mov	x8, x20
00000000006b6a70	mov	x20, x0
00000000006b6a74	mov	x0, x8
00000000006b6a78	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006b6a7c	b	0x6b6a84
00000000006b6a80	mov	x20, x0
00000000006b6a84	strb	wzr, [x19, #0x89]
00000000006b6a88	mov	x0, x20
00000000006b6a8c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccMolecule::GetCenter() const`

- **符号原名**：`__ZNK10ccMolecule9GetCenterEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：64 行

```asm
00000000006bc6ec	stp	d11, d10, [sp, #-0x50]!
00000000006bc6f0	stp	d9, d8, [sp, #0x10]
00000000006bc6f4	stp	x22, x21, [sp, #0x20]
00000000006bc6f8	stp	x20, x19, [sp, #0x30]
00000000006bc6fc	stp	x29, x30, [sp, #0x40]
00000000006bc700	add	x29, sp, #0x40
00000000006bc704	mov	x20, x0
00000000006bc708	mov	x19, x8
00000000006bc70c	stp	xzr, xzr, [x8]
00000000006bc710	str	xzr, [x8, #0x10]
00000000006bc714	ldr	x8, [x0]
00000000006bc718	ldr	x8, [x8, #0x130]
00000000006bc71c	blr	x8
00000000006bc720	cmp	w0, #0x1
00000000006bc724	b.lt	0x6bc788
00000000006bc728	mov	w21, #0x0
00000000006bc72c	movi	d8, #0000000000000000
00000000006bc730	movi	d9, #0000000000000000
00000000006bc734	movi	d10, #0000000000000000
00000000006bc738	ldr	x8, [x20]
00000000006bc73c	ldr	x8, [x8, #0x198]
00000000006bc740	mov	x0, x20
00000000006bc744	mov	x1, x21
00000000006bc748	blr	x8
00000000006bc74c	ldp	d0, d1, [x0, #0x18]
00000000006bc750	fadd	d10, d0, d10
00000000006bc754	fadd	d9, d1, d9
00000000006bc758	stp	d10, d9, [x19]
00000000006bc75c	ldr	d0, [x0, #0x28]
00000000006bc760	fadd	d8, d0, d8
00000000006bc764	str	d8, [x19, #0x10]
00000000006bc768	add	w21, w21, #0x1
00000000006bc76c	ldr	x8, [x20]
00000000006bc770	ldr	x8, [x8, #0x130]
00000000006bc774	mov	x0, x20
00000000006bc778	blr	x8
00000000006bc77c	cmp	w21, w0
00000000006bc780	b.lt	0x6bc738
00000000006bc784	b	0x6bc794
00000000006bc788	movi	d8, #0000000000000000
00000000006bc78c	movi	d9, #0000000000000000
00000000006bc790	movi	d10, #0000000000000000
00000000006bc794	ldr	x8, [x20]
00000000006bc798	ldr	x8, [x8, #0x130]
00000000006bc79c	mov	x0, x20
00000000006bc7a0	blr	x8
00000000006bc7a4	cmp	w0, #0x0
00000000006bc7a8	b.le	0x6bc7d4
00000000006bc7ac	ldr	x8, [x20]
00000000006bc7b0	ldr	x8, [x8, #0x130]
00000000006bc7b4	mov	x0, x20
00000000006bc7b8	blr	x8
00000000006bc7bc	scvtf	d0, w0
00000000006bc7c0	fdiv	d1, d10, d0
00000000006bc7c4	fdiv	d2, d9, d0
00000000006bc7c8	stp	d1, d2, [x19]
00000000006bc7cc	fdiv	d0, d8, d0
00000000006bc7d0	str	d0, [x19, #0x10]
00000000006bc7d4	ldp	x29, x30, [sp, #0x40]
00000000006bc7d8	ldp	x20, x19, [sp, #0x30]
00000000006bc7dc	ldp	x22, x21, [sp, #0x20]
00000000006bc7e0	ldp	d9, d8, [sp, #0x10]
00000000006bc7e4	ldp	d11, d10, [sp], #0x50
00000000006bc7e8	ret
```

### `ccMolecule::OnChangeExternalAtomNumbering(std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>> const&)`

- **符号原名**：`__ZN10ccMolecule29OnChangeExternalAtomNumberingERKNSt3__13mapIiiNS0_4lessIiEENS0_9allocatorINS0_4pairIKiiEEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：63 行

```asm
00000000006afa2c	stp	x22, x21, [sp, #-0x30]!
00000000006afa30	stp	x20, x19, [sp, #0x10]
00000000006afa34	stp	x29, x30, [sp, #0x20]
00000000006afa38	add	x29, sp, #0x20
00000000006afa3c	mov	x19, x1
00000000006afa40	mov	x20, x0
00000000006afa44	ldr	x8, [x0]
00000000006afa48	ldr	x8, [x8, #0x130]
00000000006afa4c	blr	x8
00000000006afa50	cmp	w0, #0x1
00000000006afa54	b.lt	0x6afac0
00000000006afa58	mov	w22, #0x0
00000000006afa5c	mov	w21, #0x0
00000000006afa60	ldr	x8, [x20]
00000000006afa64	ldr	x8, [x8, #0x190]
00000000006afa68	mov	x0, x20
00000000006afa6c	mov	x1, x21
00000000006afa70	blr	x8
00000000006afa74	cbz	x0, 0x6afaa0
00000000006afa78	ldr	x8, [x20]
00000000006afa7c	ldr	x8, [x8, #0x190]
00000000006afa80	mov	x0, x20
00000000006afa84	mov	x1, x21
00000000006afa88	blr	x8
00000000006afa8c	ldr	x8, [x0]
00000000006afa90	ldr	x8, [x8, #0x88]
00000000006afa94	mov	x1, x19
00000000006afa98	blr	x8
00000000006afa9c	orr	w22, w22, w0
00000000006afaa0	add	w21, w21, #0x1
00000000006afaa4	ldr	x8, [x20]
00000000006afaa8	ldr	x8, [x8, #0x130]
00000000006afaac	mov	x0, x20
00000000006afab0	blr	x8
00000000006afab4	cmp	w21, w0
00000000006afab8	b.lt	0x6afa60
00000000006afabc	b	0x6afac4
00000000006afac0	mov	w22, #0x0
00000000006afac4	ldr	x21, [x20, #0x90]
00000000006afac8	ldr	x8, [x20, #0x98]
00000000006afacc	cmp	x21, x8
00000000006afad0	b.eq	0x6afae8
00000000006afad4	ldr	x0, [x21], #0x8
00000000006afad8	mov	x1, x19
00000000006afadc	bl	__ZN18ccMoleculeProperty29OnChangeExternalAtomNumberingERKNSt3__13mapIiiNS0_4lessIiEENS0_9allocatorINS0_4pairIKiiEEEEEE
00000000006afae0	orr	w22, w22, w0
00000000006afae4	b	0x6afac8
00000000006afae8	ldp	x21, x8, [x20, #0xa8]
00000000006afaec	cmp	x21, x8
00000000006afaf0	b.eq	0x6afb14
00000000006afaf4	mov	x0, x21
00000000006afaf8	mov	x1, x19
00000000006afafc	bl	__ZN12ccConstraint29OnChangeExternalAtomNumberingERKNSt3__13mapIiiNS0_4lessIiEENS0_9allocatorINS0_4pairIKiiEEEEEE
00000000006afb00	add	x21, x21, #0xb0
00000000006afb04	ldr	x8, [x20, #0xb0]
00000000006afb08	cmp	x21, x8
00000000006afb0c	b.ne	0x6afaf4
00000000006afb10	mov	w22, #0x1
00000000006afb14	and	w0, w22, #0x1
00000000006afb18	ldp	x29, x30, [sp, #0x20]
00000000006afb1c	ldp	x20, x19, [sp, #0x10]
00000000006afb20	ldp	x22, x21, [sp], #0x30
00000000006afb24	ret
```

