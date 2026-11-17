# 类反汇编规范：`CdSelection`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：141

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CdSelection::GetMovingAtomSets(CDObjectSet<CDBond>*, CDObjectSet<CDBond>*, CDObjectSet<CDAtom>*) const` | 259 | Complex |
| `CdSelection::CdSelection(Page const*, bool)` | 350 | Complex |
| `CdSelection::GetHashString() const` | 367 | Complex |
| `CdSelection::IsEmpty() const` | 9 | Medium |
| `CdSelection::GetRxnInterpreter() const` | 89 | Complex |
| `CdSelection::~CdSelection()` | 211 | Complex |
| `CdSelection::~CdSelection()` | 1 | Trivial/Inline |
| `CdSelection::~CdSelection()` | 1 | Trivial/Inline |
| `CdSelection::GetRNASequences() const` | 9 | Medium |
| `CdSelection::RefreshCachedRNASequences() const` | 106 | Complex |
| `CdSelection::Invalidate() const` | 141 | Complex |
| `CdSelection::InvalidateDocument() const` | 65 | Complex |
| `CdSelection::InvalidateCwPict() const` | 24 | Medium |
| `CdSelection::SetCwPictResolution(double) const` | 15 | Medium |
| `CdSelection::InvalidateChemistry() const` | 67 | Complex |
| `CdSelection::InvalidateAnalyzer() const` | 39 | Complex |
| `CdSelection::InvalidateSelectableObjects() const` | 33 | Complex |
| `CdSelection::InvalidateChargeEffects() const` | 33 | Complex |
| `CdSelection::InvalidateRxnInterpreter() const` | 3 | Trivial/Inline |
| `CdSelection::InvalidateMedianBond() const` | 3 | Trivial/Inline |
| `CdSelection::RefreshCachedTables() const` | 131 | Complex |
| `CdSelection::RefreshCachedPages() const` | 147 | Complex |
| `CdSelection::RefreshCachedAtoms() const` | 57 | Complex |
| `CdSelection::RefreshCachedBonds() const` | 60 | Complex |
| `CdSelection::RefreshCachedArrows() const` | 52 | Complex |
| `CdSelection::RefreshCachedBrackets() const` | 52 | Complex |
| `CdSelection::RefreshCachedGraphics() const` | 52 | Complex |
| `CdSelection::RefreshCachedSymbols() const` | 52 | Complex |
| `CdSelection::RefreshCachedSplines() const` | 52 | Complex |
| `CdSelection::RefreshCachedTLCPlates() const` | 52 | Complex |
| `CdSelection::RefreshCachedGEPPlates() const` | 52 | Complex |
| `CdSelection::RefreshCachedStoichiometryGrids() const` | 53 | Complex |
| `CdSelection::RefreshCachedPlasmidMaps() const` | 59 | Complex |
| `CdSelection::RefreshCachedRLogics() const` | 52 | Complex |
| `CdSelection::RefreshCachedProperties() const` | 51 | Complex |
| `CdSelection::RefreshCachedObjects() const` | 64 | Complex |
| `CdSelection::RefreshCachedObjectCount() const` | 59 | Complex |
| `CdSelection::RefreshCachedOrderedObjects() const` | 29 | Medium |
| `CdSelection::RefreshCachedAllSelectableObjects() const` | 135 | Complex |
| `CdSelection::ValidateAllObjects() const` | 179 | Complex |
| `CdSelection::RefreshCachedTitles() const` | 52 | Complex |
| `CdSelection::RefreshCachedTextItems() const` | 239 | Complex |
| `CdSelection::RefreshCachedAtomLabels() const` | 48 | Complex |
| `CdSelection::RefreshCachedObjectTags() const` | 71 | Complex |
| `CdSelection::RefreshCachedPictures() const` | 52 | Complex |
| `CdSelection::RefreshCachedGroups() const` | 53 | Complex |
| `CdSelection::RefreshCachedFragments() const` | 76 | Complex |
| `CdSelection::RefreshCachedMultiCenterNodes() const` | 98 | Complex |
| `CdSelection::RefreshCachedAtomsFromBonds() const` | 54 | Complex |
| `CdSelection::RefreshCachedPartialFragments() const` | 94 | Complex |
| `CdSelection::RefreshCachedAltGroups() const` | 88 | Complex |
| `CdSelection::RefreshCachedGeometries() const` | 49 | Complex |
| `CdSelection::RefreshCachedConstraints() const` | 49 | Complex |
| `CdSelection::IsAnyObjectGrouped() const` | 48 | Complex |
| `CdSelection::GetNumberOfTopLevelObjects() const` | 37 | Complex |
| `CdSelection::GetNumFragments() const` | 75 | Complex |
| `CdSelection::OneObject() const` | 94 | Complex |
| `CdSelection::OneLabel() const` | 34 | Complex |
| `CdSelection::OneOrbital() const` | 23 | Medium |
| `CdSelection::OneTitle() const` | 40 | Complex |
| `CdSelection::Rotate(double) const` | 26 | Medium |
| `CdSelection::CanRotate() const` | 56 | Complex |
| `CdSelection::GetRotationPoint() const` | 161 | Complex |
| `CdSelection::CanResize() const` | 60 | Complex |
| `CdSelection::CanDistort() const` | 23 | Medium |
| `CdSelection::CanCopy() const` | 52 | Complex |
| `CdSelection::CanBeFlattened() const` | 118 | Complex |
| `CdSelection::IsContiguous() const` | 203 | Complex |
| `CdSelection::ContainsMulticenterAtoms() const` | 37 | Complex |
| `CdSelection::Is3D() const` | 44 | Complex |
| `CdSelection::AllItemsSubselected() const` | 53 | Complex |
| `CdSelection::GetTitleBeingEdited() const` | 26 | Medium |
| `CdSelection::GetTer() const` | 9 | Medium |
| `CdSelection::GetCurSpline() const` | 21 | Medium |
| `CdSelection::RegenerateMoleculeAnalyzer(std::__1::unique_ptr<MoleculeAnalyzer, std::__1::default_delete<MoleculeAnalyzer>>&, bool) const` | 62 | Complex |
| `CdSelection::GetAnalyzer() const` | 22 | Medium |
| `CdSelection::GetAnalyzerNoQuery() const` | 22 | Medium |
| `CdSelection::GetBracketAnalyzer() const` | 89 | Complex |
| `CdSelection::GetChargeEffects() const` | 90 | Complex |
| `CdSelection::FindClosestObjectToSymbol(CDObject*) const` | 326 | Complex |
| `CdSelection::AddIDTags() const` | 31 | Medium |
| `CdSelection::RemoveIDTags() const` | 31 | Medium |
| `CdSelection::GetCDXDocumentObject() const` | 44 | Complex |
| `CdSelection::GetBase64CDX() const` | 66 | Complex |
| `CdSelection::GetFileFormat(FinderFileType, short*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 233 | Complex |
| `CdSelection::GetDerivedAtomBondTable() const` | 31 | Medium |
| `CdSelection::GetCcMolecule(DerivedAtomBondTable*) const` | 208 | Complex |
| `CdSelection::ContainsAllBondsOfAtom(CDAtom const*) const` | 34 | Complex |
| `CdSelection::GetActualObjectsBounds(std::__1::function<cs::RectTemplate<double> (CDObject const&)> const&) const` | 179 | Complex |
| `CdSelection::GetActualObjectsLogicalBounds() const` | 72 | Complex |
| `CdSelection::GetActualObjectsInkBounds() const` | 72 | Complex |
| `CdSelection::GetObjectsLogicalBounds() const` | 21 | Medium |
| `CdSelection::GetObjectsCurLogicalBounds() const` | 23 | Medium |
| `CdSelection::GetObjectsInkBounds() const` | 21 | Medium |
| `CdSelection::GetObjectsRectForGraphicsOutput() const` | 29 | Medium |
| `CdSelection::GetObjectsCurRectForGraphicsOutput() const` | 19 | Medium |
| `CdSelection::GetAllSelectableObjectsBounds(std::__1::function<cs::RectTemplate<double> (CDObject const&)> const&) const` | 62 | Complex |
| `CdSelection::GetAllSelectableObjectsLogicalBounds() const` | 66 | Complex |
| `CdSelection::GetAllSelectableObjectsCurLogicalBounds() const` | 13 | Medium |
| `CdSelection::GetAllSelectableObjectsInkBounds() const` | 66 | Complex |
| `CdSelection::GetAllSelectableObjectsCurInkBounds() const` | 13 | Medium |
| `CdSelection::Count() const` | 14 | Medium |
| `CdSelection::ContainsAnyBond(CDAtom const*) const` | 34 | Complex |
| `CdSelection::ContainsAllObjects() const` | 21 | Medium |
| `CdSelection::GetObjectsInsideRect(cs::RectTemplate<double>) const` | 61 | Complex |
| `CdSelection::GetObjectsIntersectingFragmentOfObject(CDObject const&) const` | 116 | Complex |
| `CdSelection::ValidateSomeObjects(long, bool) const` | 153 | Complex |
| `CdSelection::InvalAllObjects() const` | 43 | Complex |
| `CdSelection::InvalAllLabels() const` | 96 | Complex |
| `CdSelection::InvalAllArrows() const` | 72 | Complex |
| `CdSelection::InvalAllBonds() const` | 46 | Complex |
| `CdSelection::InvalAllTitles() const` | 40 | Complex |
| `CdSelection::InvalAllSplines() const` | 40 | Complex |
| `CdSelection::FindAllAromaticBonds(CDObjectSet<CDBond>*, CDObjectSet<CDObject>*, std::__1::map<CDBond*, CDObject*, std::__1::less<CDBond*>, std::__1::allocator<std::__1::pair<CDBond* const, CDObject*>>>*) const` | 205 | Complex |
| `CdSelection::GetAromaticBonds() const` | 95 | Complex |
| `CdSelection::GetAromaticGraphics() const` | 12 | Medium |
| `CdSelection::GetOddSystems() const` | 72 | Complex |
| `CdSelection::GetUsedFonts() const` | 447 | Complex |
| `CdSelection::FindMedianBond() const` | 296 | Complex |
| `CdSelection::HasQuadrupleBond() const` | 45 | Complex |
| `CdSelection::HasResidues() const` | 43 | Complex |
| `CdSelection::ColorUsed() const` | 147 | Complex |
| `CdSelection::ChmSignature() const` | 79 | Complex |
| `CdSelection::MarkAltGroupNodes() const` | 39 | Complex |
| `CdSelection::SetAltGroupNodeFlag(CDText const*) const` | 103 | Complex |
| `CdSelection::FindLongestMatchingAltGroup(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 74 | Complex |
| `CdSelection::GetDocument() const` | 6 | Medium |
| `CdSelection::HasAtoms() const` | 14 | Medium |
| `CdSelection::HasBonds() const` | 14 | Medium |
| `CdSelection::HasTitles() const` | 12 | Medium |
| `CdSelection::HasBrackets() const` | 12 | Medium |
| `CdSelection::HasRNASequences() const` | 12 | Medium |
| `CdSelection::Clear() const` | 639 | Complex |
| `CdSelection::GetObjects() const` | 11 | Medium |
| `CdSelection::GetObjectsPage() const` | 2 | Trivial/Inline |
| `CdSelection::IncludesProperties() const` | 2 | Trivial/Inline |
| `CdSelection::GetCentroid() const` | 3 | Trivial/Inline |
| `CdSelection::HasCentroid() const` | 2 | Trivial/Inline |
| `CdSelection::InvalidateParent() const` | 1 | Trivial/Inline |
| `CdSelection::InvalidateParentChemistry() const` | 1 | Trivial/Inline |
| `CdSelection::TreatAsIsolated() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CdSelection::Clear() const`

- **符号原名**：`__ZNK11CdSelection5ClearEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：639 行

```asm
0000000000084810	sub	sp, sp, #0x120
0000000000084814	stp	x28, x27, [sp, #0xc0]
0000000000084818	stp	x26, x25, [sp, #0xd0]
000000000008481c	stp	x24, x23, [sp, #0xe0]
0000000000084820	stp	x22, x21, [sp, #0xf0]
0000000000084824	stp	x20, x19, [sp, #0x100]
0000000000084828	stp	x29, x30, [sp, #0x110]
000000000008482c	add	x29, sp, #0x110
0000000000084830	mov	x20, x0
0000000000084834	bl	__ZNK11CdSelection33RefreshCachedAllSelectableObjectsEv
0000000000084838	ldr	x8, [x20, #0x68]
000000000008483c	ldr	x8, [x8, #0x10]
0000000000084840	cmp	x8, #0x1
0000000000084844	b.ne	0x84884
0000000000084848	mov	x0, x20
000000000008484c	bl	__ZNK11CdSelection33RefreshCachedAllSelectableObjectsEv
0000000000084850	ldr	x8, [x20, #0x68]
0000000000084854	ldr	x8, [x8]
0000000000084858	ldr	x0, [x8, #0x20]
000000000008485c	mov	w1, #0x0
0000000000084860	mov	w2, #0x1
0000000000084864	ldp	x29, x30, [sp, #0x110]
0000000000084868	ldp	x20, x19, [sp, #0x100]
000000000008486c	ldp	x22, x21, [sp, #0xf0]
0000000000084870	ldp	x24, x23, [sp, #0xe0]
0000000000084874	ldp	x26, x25, [sp, #0xd0]
0000000000084878	ldp	x28, x27, [sp, #0xc0]
000000000008487c	add	sp, sp, #0x120
0000000000084880	b	__Z8DoDeleteP8CDObjectbb
0000000000084884	sub	x21, x29, #0x80
0000000000084888	ldr	x8, [x20]
000000000008488c	ldr	x8, [x8, #0x98]
0000000000084890	mov	x0, x20
0000000000084894	blr	x8
0000000000084898	mov	x19, x0
000000000008489c	movi.2d	v0, #0000000000000000
00000000000848a0	stp	q0, q0, [sp, #0x70]
00000000000848a4	adrp	x8, 1672 ; 0x70c000
00000000000848a8	add	x8, x8, #0x768
00000000000848ac	ldrh	w8, [x8]
00000000000848b0	cbnz	w8, 0x848dc
00000000000848b4	sub	x8, x29, #0x80
00000000000848b8	mov	x0, x20
00000000000848bc	bl	__ZNK11CdSelection23GetObjectsLogicalBoundsEv
00000000000848c0	ldp	q0, q1, [x21]
00000000000848c4	stp	q0, q1, [sp, #0x70]
00000000000848c8	ldr	x0, [x20, #0x208]
00000000000848cc	ldr	x8, [x0]
00000000000848d0	ldr	x8, [x8, #0x10]
00000000000848d4	mov	x1, x19
00000000000848d8	blr	x8
00000000000848dc	mov	x0, x20
00000000000848e0	bl	__ZNK11CdSelection19GetTitleBeingEditedEv
00000000000848e4	cbz	x0, 0x848f4
00000000000848e8	mov	x0, x19
00000000000848ec	mov	w1, #0x0
00000000000848f0	bl	__ZN4Page10EndEditingEb
00000000000848f4	ldr	x0, [x19, #0x8]
00000000000848f8	bl	__ZNK12DocumentBase15GetHotKeyObjectEv
00000000000848fc	mov	x1, x0
0000000000084900	ldr	x8, [x20]
0000000000084904	ldr	x8, [x8, #0x68]
0000000000084908	mov	x0, x20
000000000008490c	blr	x8
0000000000084910	cbz	w0, 0x84920
0000000000084914	ldr	x0, [x19, #0x8]
0000000000084918	mov	x1, #0x0
000000000008491c	bl	__ZN12DocumentBase15SetHotKeyObjectEP8CDObject
0000000000084920	ldr	x8, [x19, #0x8]
0000000000084924	ldr	x1, [x8, #0x2e8]
0000000000084928	ldr	x8, [x20]
000000000008492c	ldr	x8, [x8, #0x68]
0000000000084930	mov	x0, x20
0000000000084934	blr	x8
0000000000084938	cbz	w0, 0x8494c
000000000008493c	ldr	x8, [x19, #0x8]
0000000000084940	str	xzr, [x8, #0x2e8]
0000000000084944	mov	w9, #-0x1
0000000000084948	str	w9, [x8, #0x2f0]
000000000008494c	stp	xzr, xzr, [sp, #0x60]
0000000000084950	str	xzr, [sp, #0x58]
0000000000084954	ldr	x8, [x20]
0000000000084958	ldr	x8, [x8, #0x10]
000000000008495c	mov	x0, x20
0000000000084960	blr	x8
0000000000084964	ldr	x26, [x0]
0000000000084968	ldr	x8, [x20]
000000000008496c	ldr	x8, [x8, #0x10]
0000000000084970	mov	x0, x20
0000000000084974	blr	x8
0000000000084978	add	x25, x0, #0x8
000000000008497c	add	x8, sp, #0x58
0000000000084980	stur	x8, [x29, #-0x80]
0000000000084984	cmp	x26, x25
0000000000084988	b.eq	0x84bcc
000000000008498c	adrp	x21, 1551 ; 0x693000
0000000000084990	add	x21, x21, #0x818
0000000000084994	adrp	x22, 1567 ; 0x6a3000
0000000000084998	add	x22, x22, #0xc78
000000000008499c	mov	x24, x26
00000000000849a0	ldr	x27, [x24, #0x20]!
00000000000849a4	ldr	x8, [x20]
00000000000849a8	ldr	x8, [x8, #0x68]
00000000000849ac	mov	x0, x20
00000000000849b0	mov	x1, x27
00000000000849b4	blr	x8
00000000000849b8	cmp	x27, #0x0
00000000000849bc	cset	w8, eq
00000000000849c0	eor	w9, w0, #0x1
00000000000849c4	orr	w8, w8, w9
00000000000849c8	tbnz	w8, #0x0, 0x84b24
00000000000849cc	mov	x0, x27
00000000000849d0	mov	x1, x21
00000000000849d4	mov	x2, x22
00000000000849d8	mov	x3, #0x0
00000000000849dc	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000000849e0	cbnz	x0, 0x84b48
00000000000849e4	mov	x0, x27
00000000000849e8	mov	x1, x21
00000000000849ec	adrp	x2, 1553 ; 0x695000
00000000000849f0	add	x2, x2, #0xa68
00000000000849f4	mov	x3, #0x0
00000000000849f8	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000000849fc	cbz	x0, 0x84a84
0000000000084a00	mov	x28, x0
0000000000084a04	ldr	w8, [x0, #0xf0]
0000000000084a08	and	w8, w8, #0xfffffffe
0000000000084a0c	cmp	w8, #0x10
0000000000084a10	b.eq	0x84b48
0000000000084a14	mov	x0, x28
0000000000084a18	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000084a1c	ldr	x23, [x0]
0000000000084a20	mov	x0, x28
0000000000084a24	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000084a28	ldr	x8, [x0, #0x8]
0000000000084a2c	cmp	x23, x8
0000000000084a30	b.eq	0x84a84
0000000000084a34	ldr	x1, [x23]
0000000000084a38	ldr	x8, [x20]
0000000000084a3c	ldr	x8, [x8, #0x68]
0000000000084a40	mov	x0, x20
0000000000084a44	blr	x8
0000000000084a48	tbz	w0, #0x0, 0x84b84
0000000000084a4c	add	x23, x23, #0x8
0000000000084a50	mov	x0, x28
0000000000084a54	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000084a58	ldr	x8, [x0, #0x8]
0000000000084a5c	cmp	x23, x8
0000000000084a60	b.eq	0x84a84
0000000000084a64	ldr	x1, [x23]
0000000000084a68	ldr	x8, [x20]
0000000000084a6c	ldr	x8, [x8, #0x68]
0000000000084a70	mov	x0, x20
0000000000084a74	blr	x8
0000000000084a78	add	x23, x23, #0x8
0000000000084a7c	tbnz	w0, #0x0, 0x84a50
0000000000084a80	b	0x84b48
0000000000084a84	mov	x0, x27
0000000000084a88	mov	x1, x21
0000000000084a8c	adrp	x2, 1546 ; 0x68e000
0000000000084a90	add	x2, x2, #0xe58
0000000000084a94	mov	x3, #0x0
0000000000084a98	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000084a9c	cbz	x0, 0x84ad4
0000000000084aa0	mov	x28, x0
0000000000084aa4	ldr	x23, [x0, #0x100]
0000000000084aa8	ldr	x8, [x28, #0x108]
0000000000084aac	cmp	x23, x8
0000000000084ab0	b.eq	0x84ad4
0000000000084ab4	ldr	x1, [x23]
0000000000084ab8	ldr	x8, [x20]
0000000000084abc	ldr	x8, [x8, #0x68]
0000000000084ac0	mov	x0, x20
0000000000084ac4	blr	x8
0000000000084ac8	tbnz	w0, #0x0, 0x84b48
0000000000084acc	add	x23, x23, #0x8
0000000000084ad0	b	0x84aa8
0000000000084ad4	mov	x0, x27
0000000000084ad8	mov	x1, x21
0000000000084adc	adrp	x2, 1540 ; 0x688000
0000000000084ae0	add	x2, x2, #0xb60
0000000000084ae4	mov	x3, #0x0
0000000000084ae8	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000084aec	cbz	x0, 0x84b24
0000000000084af0	mov	x28, x0
0000000000084af4	ldr	x23, [x0, #0x100]
0000000000084af8	ldr	x8, [x28, #0x108]
0000000000084afc	cmp	x23, x8
0000000000084b00	b.eq	0x84b24
0000000000084b04	ldr	x1, [x23]
0000000000084b08	ldr	x8, [x20]
0000000000084b0c	ldr	x8, [x8, #0x68]
0000000000084b10	mov	x0, x20
0000000000084b14	blr	x8
0000000000084b18	tbnz	w0, #0x0, 0x84b48
0000000000084b1c	add	x23, x23, #0x8
0000000000084b20	b	0x84af8
0000000000084b24	ldr	x8, [x20]
0000000000084b28	ldr	x8, [x8, #0x68]
0000000000084b2c	mov	x0, x20
0000000000084b30	mov	x1, x27
0000000000084b34	blr	x8
0000000000084b38	tbz	w0, #0x0, 0x84b48
0000000000084b3c	sub	x0, x29, #0x80
0000000000084b40	mov	x1, x24
0000000000084b44	bl	__ZNSt3__120back_insert_iteratorINS_6vectorIP8CDObjectNS_9allocatorIS3_EEEEEaSB8ue170006ERKS3_
0000000000084b48	ldr	x9, [x26, #0x8]
0000000000084b4c	cbz	x9, 0x84b60
0000000000084b50	mov	x8, x9
0000000000084b54	ldr	x9, [x9]
0000000000084b58	cbnz	x9, 0x84b50
0000000000084b5c	b	0x84b74
0000000000084b60	ldr	x8, [x26, #0x10]
0000000000084b64	ldr	x9, [x8]
0000000000084b68	cmp	x9, x26
0000000000084b6c	mov	x26, x8
0000000000084b70	b.ne	0x84b60
0000000000084b74	mov	x26, x8
0000000000084b78	cmp	x8, x25
0000000000084b7c	b.ne	0x8499c
0000000000084b80	b	0x84bcc
0000000000084b84	add	x27, x23, #0x8
0000000000084b88	mov	x0, x28
0000000000084b8c	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000084b90	ldr	x8, [x0, #0x8]
0000000000084b94	cmp	x27, x8
0000000000084b98	b.eq	0x84bbc
0000000000084b9c	ldr	x1, [x27]
0000000000084ba0	ldr	x8, [x20]
0000000000084ba4	ldr	x8, [x8, #0x68]
0000000000084ba8	mov	x0, x20
0000000000084bac	blr	x8
0000000000084bb0	add	x27, x27, #0x8
0000000000084bb4	tbz	w0, #0x0, 0x84b88
0000000000084bb8	b	0x84b48
0000000000084bbc	mov	x0, x28
0000000000084bc0	bl	__ZNK6CDAtom9IsLabeledEv
0000000000084bc4	tbz	w0, #0x0, 0x84b3c
0000000000084bc8	b	0x84b48
0000000000084bcc	add	x8, sp, #0x40
0000000000084bd0	add	x25, x8, #0x8
0000000000084bd4	stp	xzr, xzr, [sp, #0x48]
0000000000084bd8	str	x25, [sp, #0x40]
0000000000084bdc	ldp	x21, x22, [sp, #0x58]
0000000000084be0	stp	x8, x25, [x29, #-0x80]
0000000000084be4	cmp	x21, x22
0000000000084be8	b.eq	0x84c00
0000000000084bec	sub	x0, x29, #0x80
0000000000084bf0	mov	x1, x21
0000000000084bf4	bl	__ZNSt3__115insert_iteratorINS_3setIP8CDObject16CDInstanceIDLessIS2_ENS_9allocatorIS3_EEEEEaSB8ue170006ERKS3_
; ... (truncated 389 instructions)
```

### `CdSelection::GetUsedFonts() const`

- **符号原名**：`__ZNK11CdSelection12GetUsedFontsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：447 行

```asm
0000000000082db4	sub	sp, sp, #0xe0
0000000000082db8	stp	x28, x27, [sp, #0x80]
0000000000082dbc	stp	x26, x25, [sp, #0x90]
0000000000082dc0	stp	x24, x23, [sp, #0xa0]
0000000000082dc4	stp	x22, x21, [sp, #0xb0]
0000000000082dc8	stp	x20, x19, [sp, #0xc0]
0000000000082dcc	stp	x29, x30, [sp, #0xd0]
0000000000082dd0	add	x29, sp, #0xd0
0000000000082dd4	mov	x19, x0
0000000000082dd8	ldr	x0, [x0, #0x1a8]
0000000000082ddc	cbnz	x0, 0x83490
0000000000082de0	add	x20, x19, #0x1a8
0000000000082de4	mov	x0, x20
0000000000082de8	bl	__Z14AllocateIfNullINSt3__13setI19FontFamilyVariationNS0_4lessIS2_EENS0_9allocatorIS2_EEEEEvRNS0_10unique_ptrIT_NS0_14default_deleteIS9_EEEE
0000000000082dec	ldr	x8, [x19]
0000000000082df0	ldr	x8, [x8, #0xe0]
0000000000082df4	mov	x0, x19
0000000000082df8	blr	x8
0000000000082dfc	ldr	x8, [x19, #0x18]
0000000000082e00	ldp	x21, x8, [x8]
0000000000082e04	str	x8, [sp, #0x10]
0000000000082e08	cmp	x21, x8
0000000000082e0c	b.eq	0x8348c
0000000000082e10	add	x8, sp, #0x20
0000000000082e14	adrp	x28, 1553 ; 0x693000
0000000000082e18	add	x28, x28, #0x818
0000000000082e1c	add	x24, x8, #0x14
0000000000082e20	adrp	x25, 1543 ; 0x689000
0000000000082e24	add	x25, x25, #0x498
0000000000082e28	str	x19, [sp, #0x8]
0000000000082e2c	ldr	x0, [x21]
0000000000082e30	mov	w1, #0x81b
0000000000082e34	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
0000000000082e38	bl	__ZNK9CDVariant5AsIntEv
0000000000082e3c	mov	x23, x0
0000000000082e40	ldr	x0, [x21]
0000000000082e44	mov	w1, #0x81f
0000000000082e48	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
0000000000082e4c	bl	__ZNK9CDVariant5AsIntEv
0000000000082e50	sturh	w23, [x29, #-0x58]
0000000000082e54	sturb	w0, [x29, #-0x56]
0000000000082e58	ldr	x0, [x21]
0000000000082e5c	mov	w1, #0x81a
0000000000082e60	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
0000000000082e64	bl	__ZNK9CDVariant5AsIntEv
0000000000082e68	mov	x23, x0
0000000000082e6c	str	x21, [sp, #0x18]
0000000000082e70	ldr	x0, [x21]
0000000000082e74	mov	w1, #0x81e
0000000000082e78	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
0000000000082e7c	bl	__ZNK9CDVariant5AsIntEv
0000000000082e80	sturh	w23, [x29, #-0x60]
0000000000082e84	sturb	w0, [x29, #-0x5e]
0000000000082e88	ldr	x0, [x19, #0x1a8]
0000000000082e8c	sub	x1, x29, #0x58
0000000000082e90	sub	x2, x29, #0x58
0000000000082e94	bl	__ZNSt3__16__treeI19FontFamilyVariationNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JRKS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
0000000000082e98	ldr	x0, [x19, #0x1a8]
0000000000082e9c	sub	x1, x29, #0x60
0000000000082ea0	sub	x2, x29, #0x60
0000000000082ea4	bl	__ZNSt3__16__treeI19FontFamilyVariationNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JRKS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
0000000000082ea8	ldr	x8, [x19]
0000000000082eac	ldr	x8, [x8, #0x10]
0000000000082eb0	mov	x0, x19
0000000000082eb4	blr	x8
0000000000082eb8	mov	x23, x0
0000000000082ebc	ldr	x21, [x23], #0x8
0000000000082ec0	cmp	x21, x23
0000000000082ec4	b.eq	0x83478
0000000000082ec8	ldr	x0, [x21, #0x20]
0000000000082ecc	ldr	x8, [x0]
0000000000082ed0	ldr	x8, [x8, #0x50]
0000000000082ed4	mov	w1, #0x81b
0000000000082ed8	blr	x8
0000000000082edc	bl	__ZNK9CDVariant5AsIntEv
0000000000082ee0	mov	x26, x0
0000000000082ee4	ldr	x0, [x21, #0x20]
0000000000082ee8	ldr	x8, [x0]
0000000000082eec	ldr	x8, [x8, #0x50]
0000000000082ef0	mov	w1, #0x81f
0000000000082ef4	blr	x8
0000000000082ef8	bl	__ZNK9CDVariant5AsIntEv
0000000000082efc	strh	w26, [sp, #0x68]
0000000000082f00	strb	w0, [sp, #0x6a]
0000000000082f04	ldr	x0, [x21, #0x20]
0000000000082f08	ldr	x8, [x0]
0000000000082f0c	ldr	x8, [x8, #0x50]
0000000000082f10	mov	w1, #0x81a
0000000000082f14	blr	x8
0000000000082f18	bl	__ZNK9CDVariant5AsIntEv
0000000000082f1c	mov	x26, x0
0000000000082f20	ldr	x0, [x21, #0x20]
0000000000082f24	ldr	x8, [x0]
0000000000082f28	ldr	x8, [x8, #0x50]
0000000000082f2c	mov	w1, #0x81e
0000000000082f30	blr	x8
0000000000082f34	bl	__ZNK9CDVariant5AsIntEv
0000000000082f38	strh	w26, [sp, #0x60]
0000000000082f3c	strb	w0, [sp, #0x62]
0000000000082f40	ldr	x0, [x20]
0000000000082f44	add	x1, sp, #0x68
0000000000082f48	add	x2, sp, #0x68
0000000000082f4c	bl	__ZNSt3__16__treeI19FontFamilyVariationNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JRKS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
0000000000082f50	ldr	x0, [x20]
0000000000082f54	add	x1, sp, #0x60
0000000000082f58	add	x2, sp, #0x60
0000000000082f5c	bl	__ZNSt3__16__treeI19FontFamilyVariationNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JRKS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
0000000000082f60	ldr	x26, [x21, #0x20]
0000000000082f64	cbz	x26, 0x83320
0000000000082f68	ldrb	w8, [x26, #0x38]
0000000000082f6c	cbz	w8, 0x830a8
0000000000082f70	ldrb	w8, [x26, #0x38]
0000000000082f74	cbz	w8, 0x830f8
0000000000082f78	mov	x27, #0x0
0000000000082f7c	ldrb	w8, [x26, #0x38]
0000000000082f80	cbnz	w8, 0x8321c
0000000000082f84	mov	x0, x26
0000000000082f88	mov	x1, x28
0000000000082f8c	adrp	x2, 1564 ; 0x69e000
0000000000082f90	add	x2, x2, #0x7a8
0000000000082f94	mov	x3, #0x0
0000000000082f98	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000082f9c	cbz	x0, 0x8321c
0000000000082fa0	ldp	x19, x28, [x0, #0xf8]
0000000000082fa4	cmp	x19, x28
0000000000082fa8	b.eq	0x83214
0000000000082fac	ldr	x0, [x19]
0000000000082fb0	cbz	x0, 0x830a0
0000000000082fb4	adrp	x1, 1540 ; 0x686000
0000000000082fb8	add	x1, x1, #0xf88
0000000000082fbc	mov	x2, x25
0000000000082fc0	mov	x3, #0x0
0000000000082fc4	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000082fc8	cbz	x0, 0x830a0
0000000000082fcc	ldr	x26, [x0, #0x38]
0000000000082fd0	cbz	x26, 0x830a0
0000000000082fd4	ldr	x8, [x26]
0000000000082fd8	ldr	x8, [x8, #0x50]
0000000000082fdc	mov	x0, x26
0000000000082fe0	mov	w1, #0x81b
0000000000082fe4	blr	x8
0000000000082fe8	bl	__ZNK9CDVariant5AsIntEv
0000000000082fec	mov	x22, x0
0000000000082ff0	ldr	x8, [x26]
0000000000082ff4	ldr	x8, [x8, #0x50]
0000000000082ff8	mov	x0, x26
0000000000082ffc	mov	w1, #0x81f
0000000000083000	blr	x8
0000000000083004	bl	__ZNK9CDVariant5AsIntEv
0000000000083008	strh	w22, [sp, #0x20]
000000000008300c	strb	w0, [sp, #0x22]
0000000000083010	ldr	x8, [x26]
0000000000083014	ldr	x8, [x8, #0x50]
0000000000083018	mov	x0, x26
000000000008301c	mov	w1, #0x81a
0000000000083020	blr	x8
0000000000083024	bl	__ZNK9CDVariant5AsIntEv
0000000000083028	mov	x22, x0
000000000008302c	ldr	x8, [x26]
0000000000083030	ldr	x8, [x8, #0x50]
0000000000083034	mov	x0, x26
0000000000083038	mov	w1, #0x81e
000000000008303c	blr	x8
0000000000083040	bl	__ZNK9CDVariant5AsIntEv
0000000000083044	strh	w22, [sp, #0x58]
0000000000083048	strb	w0, [sp, #0x5a]
000000000008304c	ldr	x0, [x20]
0000000000083050	add	x1, sp, #0x20
0000000000083054	add	x2, sp, #0x20
0000000000083058	bl	__ZNSt3__16__treeI19FontFamilyVariationNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JRKS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
000000000008305c	ldr	x0, [x20]
0000000000083060	add	x1, sp, #0x58
0000000000083064	add	x2, sp, #0x58
0000000000083068	bl	__ZNSt3__16__treeI19FontFamilyVariationNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JRKS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
000000000008306c	ldp	x22, x26, [x26, #0x108]
0000000000083070	cmp	x22, x26
0000000000083074	b.eq	0x830a0
0000000000083078	ldrh	w8, [x22, #0x2]
000000000008307c	ldrb	w9, [x22, #0x10]
0000000000083080	strh	w8, [sp, #0x50]
0000000000083084	strb	w9, [sp, #0x52]
0000000000083088	ldr	x0, [x20]
000000000008308c	add	x1, sp, #0x50
0000000000083090	add	x2, sp, #0x50
0000000000083094	bl	__ZNSt3__16__treeI19FontFamilyVariationNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JRKS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
0000000000083098	add	x22, x22, #0x28
000000000008309c	b	0x83070
00000000000830a0	add	x19, x19, #0x8
00000000000830a4	b	0x82fa4
00000000000830a8	mov	x0, x26
00000000000830ac	mov	x1, x28
00000000000830b0	adrp	x2, 1534 ; 0x681000
00000000000830b4	add	x2, x2, #0xf18
00000000000830b8	mov	x3, #0x0
00000000000830bc	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000000830c0	mov	x27, x0
00000000000830c4	cbnz	x0, 0x83220
00000000000830c8	mov	x0, x26
00000000000830cc	mov	x1, x28
00000000000830d0	adrp	x2, 1554 ; 0x695000
00000000000830d4	add	x2, x2, #0xa68
00000000000830d8	mov	x3, #0x0
00000000000830dc	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000000830e0	cbz	x0, 0x83270
00000000000830e4	mov	x27, x0
00000000000830e8	bl	__ZNK6CDAtom9IsLabeledEv
00000000000830ec	cbz	w0, 0x832d4
00000000000830f0	ldr	x27, [x27, #0xf8]
00000000000830f4	b	0x8321c
00000000000830f8	mov	x0, x26
00000000000830fc	mov	x1, x28
0000000000083100	adrp	x2, 1571 ; 0x6a6000
0000000000083104	add	x2, x2, #0x388
0000000000083108	mov	x3, #0x0
000000000008310c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000083110	cbz	x0, 0x82f78
0000000000083114	ldr	x27, [x0, #0x160]
0000000000083118	ldp	x19, x22, [x0, #0x108]
000000000008311c	cmp	x19, x22
0000000000083120	b.eq	0x82f7c
0000000000083124	ldr	x0, [x19]
0000000000083128	ldr	x8, [x0]
000000000008312c	ldr	x8, [x8, #0x50]
0000000000083130	mov	w1, #0x81b
0000000000083134	blr	x8
0000000000083138	bl	__ZNK9CDVariant5AsIntEv
000000000008313c	mov	x26, x0
0000000000083140	ldr	x0, [x19]
0000000000083144	ldr	x8, [x0]
0000000000083148	ldr	x8, [x8, #0x50]
000000000008314c	mov	w1, #0x81f
0000000000083150	blr	x8
0000000000083154	bl	__ZNK9CDVariant5AsIntEv
0000000000083158	strh	w26, [sp, #0x20]
000000000008315c	strb	w0, [sp, #0x22]
0000000000083160	ldr	x0, [x19]
0000000000083164	ldr	x8, [x0]
0000000000083168	ldr	x8, [x8, #0x50]
000000000008316c	mov	w1, #0x81a
0000000000083170	blr	x8
0000000000083174	bl	__ZNK9CDVariant5AsIntEv
0000000000083178	mov	x26, x0
000000000008317c	ldr	x0, [x19]
0000000000083180	ldr	x8, [x0]
0000000000083184	ldr	x8, [x8, #0x50]
0000000000083188	mov	w1, #0x81e
000000000008318c	blr	x8
0000000000083190	bl	__ZNK9CDVariant5AsIntEv
0000000000083194	strh	w26, [sp, #0x58]
0000000000083198	strb	w0, [sp, #0x5a]
; ... (truncated 197 instructions)
```

### `CdSelection::GetHashString() const`

- **符号原名**：`__ZNK11CdSelection13GetHashStringEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：367 行

```asm
00000000000799f8	sub	sp, sp, #0x160
00000000000799fc	stp	x24, x23, [sp, #0x120]
0000000000079a00	stp	x22, x21, [sp, #0x130]
0000000000079a04	stp	x20, x19, [sp, #0x140]
0000000000079a08	stp	x29, x30, [sp, #0x150]
0000000000079a0c	add	x29, sp, #0x150
0000000000079a10	mov	x19, x8
0000000000079a14	ldr	x8, [x0, #0x10]
0000000000079a18	cbz	x8, 0x79f28
0000000000079a1c	mov	x20, x0
0000000000079a20	ldr	x8, [x0]
0000000000079a24	ldr	x8, [x8, #0x88]
0000000000079a28	blr	x8
0000000000079a2c	cbz	w0, 0x79f28
0000000000079a30	add	x0, sp, #0x18
0000000000079a34	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
0000000000079a38	mov	x0, x20
0000000000079a3c	bl	__ZNK11CdSelection33RefreshCachedAllSelectableObjectsEv
0000000000079a40	ldr	x8, [x20, #0x68]
0000000000079a44	ldr	x1, [x8, #0x10]
0000000000079a48	add	x0, sp, #0x18
0000000000079a4c	bl	0x5756e0 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEm
0000000000079a50	adrp	x1, 1436 ; 0x615000
0000000000079a54	add	x1, x1, #0x98b ; literal pool for: "\n"
0000000000079a58	mov	w2, #0x1
0000000000079a5c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000079a60	mov	x0, x20
0000000000079a64	bl	__ZNK11CdSelection22RefreshCachedAltGroupsEv
0000000000079a68	ldr	x8, [x20, #0xc0]
0000000000079a6c	ldr	x1, [x8, #0x10]
0000000000079a70	add	x0, sp, #0x18
0000000000079a74	bl	0x5756e0 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEm
0000000000079a78	adrp	x1, 1436 ; 0x615000
0000000000079a7c	add	x1, x1, #0x98b ; literal pool for: "\n"
0000000000079a80	mov	w2, #0x1
0000000000079a84	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000079a88	mov	x0, x20
0000000000079a8c	bl	__ZNK11CdSelection19RefreshCachedArrowsEv
0000000000079a90	ldr	x8, [x20, #0x30]
0000000000079a94	ldr	x1, [x8, #0x10]
0000000000079a98	add	x0, sp, #0x18
0000000000079a9c	bl	0x5756e0 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEm
0000000000079aa0	adrp	x1, 1436 ; 0x615000
0000000000079aa4	add	x1, x1, #0x98b ; literal pool for: "\n"
0000000000079aa8	mov	w2, #0x1
0000000000079aac	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000079ab0	mov	x0, x20
0000000000079ab4	bl	__ZNK11CdSelection23RefreshCachedAtomLabelsEv
0000000000079ab8	ldr	x8, [x20, #0xb0]
0000000000079abc	ldr	x1, [x8, #0x10]
0000000000079ac0	add	x0, sp, #0x18
0000000000079ac4	bl	0x5756e0 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEm
0000000000079ac8	adrp	x1, 1436 ; 0x615000
0000000000079acc	add	x1, x1, #0x98b ; literal pool for: "\n"
0000000000079ad0	mov	w2, #0x1
0000000000079ad4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000079ad8	mov	x0, x20
0000000000079adc	bl	__ZNK11CdSelection22RefreshCachedTextItemsEv
0000000000079ae0	ldr	x8, [x20, #0x78]
0000000000079ae4	ldr	x1, [x8, #0x10]
0000000000079ae8	add	x0, sp, #0x18
0000000000079aec	bl	0x5756e0 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEm
0000000000079af0	adrp	x1, 1436 ; 0x615000
0000000000079af4	add	x1, x1, #0x98b ; literal pool for: "\n"
0000000000079af8	mov	w2, #0x1
0000000000079afc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000079b00	mov	x0, x20
0000000000079b04	bl	__ZNK11CdSelection29RefreshCachedMultiCenterNodesEv
0000000000079b08	ldr	x8, [x20, #0x110]
0000000000079b0c	ldp	x8, x9, [x8]
0000000000079b10	sub	x8, x9, x8
0000000000079b14	asr	x1, x8, #3
0000000000079b18	add	x0, sp, #0x18
0000000000079b1c	bl	0x5756e0 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEm
0000000000079b20	adrp	x1, 1436 ; 0x615000
0000000000079b24	add	x1, x1, #0x98b ; literal pool for: "\n"
0000000000079b28	mov	w2, #0x1
0000000000079b2c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000079b30	mov	x0, x20
0000000000079b34	bl	__ZNK11CdSelection20RefreshCachedSplinesEv
0000000000079b38	ldr	x8, [x20, #0x50]
0000000000079b3c	ldr	x1, [x8, #0x10]
0000000000079b40	add	x0, sp, #0x18
0000000000079b44	bl	0x5756e0 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEm
0000000000079b48	adrp	x1, 1436 ; 0x615000
0000000000079b4c	add	x1, x1, #0x98b ; literal pool for: "\n"
0000000000079b50	mov	w2, #0x1
0000000000079b54	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000079b58	mov	x0, x20
0000000000079b5c	bl	__ZNK11CdSelection17GetRxnInterpreterEv
0000000000079b60	mov	x21, sp
0000000000079b64	mov	x8, sp
0000000000079b68	bl	__ZNK14RxnInterpreter13GetHashStringEv
0000000000079b6c	ldrb	w8, [sp, #0x17]
0000000000079b70	sxtb	w9, w8
0000000000079b74	ldp	x10, x11, [sp]
0000000000079b78	cmp	w9, #0x0
0000000000079b7c	csel	x1, x10, x21, lt
0000000000079b80	csel	x2, x11, x8, lt
0000000000079b84	add	x0, sp, #0x18
0000000000079b88	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000079b8c	adrp	x1, 1436 ; 0x615000
0000000000079b90	add	x1, x1, #0x98b ; literal pool for: "\n"
0000000000079b94	mov	w2, #0x1
0000000000079b98	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000079b9c	ldrsb	w8, [sp, #0x17]
0000000000079ba0	tbz	w8, #0x1f, 0x79bac
0000000000079ba4	ldr	x0, [sp]
0000000000079ba8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000079bac	mov	x0, x20
0000000000079bb0	bl	__ZNK11CdSelection22RefreshCachedFragmentsEv
0000000000079bb4	ldr	x21, [x20, #0xa0]
0000000000079bb8	ldr	x23, [x21], #0x8
0000000000079bbc	cmp	x23, x21
0000000000079bc0	b.eq	0x79c44
0000000000079bc4	mov	x22, sp
0000000000079bc8	ldr	x0, [x23, #0x20]
0000000000079bcc	ldr	x8, [x0]
0000000000079bd0	ldr	x9, [x8, #0x398]
0000000000079bd4	mov	x8, sp
0000000000079bd8	blr	x9
0000000000079bdc	ldrb	w8, [sp, #0x17]
0000000000079be0	sxtb	w9, w8
0000000000079be4	ldp	x10, x11, [sp]
0000000000079be8	cmp	w9, #0x0
0000000000079bec	csel	x1, x10, x22, lt
0000000000079bf0	csel	x2, x11, x8, lt
0000000000079bf4	add	x0, sp, #0x18
0000000000079bf8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000079bfc	ldrsb	w8, [sp, #0x17]
0000000000079c00	tbz	w8, #0x1f, 0x79c0c
0000000000079c04	ldr	x0, [sp]
0000000000079c08	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000079c0c	ldr	x9, [x23, #0x8]
0000000000079c10	cbz	x9, 0x79c24
0000000000079c14	mov	x8, x9
0000000000079c18	ldr	x9, [x9]
0000000000079c1c	cbnz	x9, 0x79c14
0000000000079c20	b	0x79c38
0000000000079c24	ldr	x8, [x23, #0x10]
0000000000079c28	ldr	x9, [x8]
0000000000079c2c	cmp	x9, x23
0000000000079c30	mov	x23, x8
0000000000079c34	b.ne	0x79c24
0000000000079c38	mov	x23, x8
0000000000079c3c	cmp	x8, x21
0000000000079c40	b.ne	0x79bc8
0000000000079c44	mov	x0, x20
0000000000079c48	bl	__ZNK11CdSelection22RefreshCachedTextItemsEv
0000000000079c4c	ldr	x21, [x20, #0x78]
0000000000079c50	ldr	x23, [x21], #0x8
0000000000079c54	cmp	x23, x21
0000000000079c58	b.eq	0x79cdc
0000000000079c5c	mov	x22, sp
0000000000079c60	ldr	x0, [x23, #0x20]
0000000000079c64	ldr	x8, [x0]
0000000000079c68	ldr	x9, [x8, #0x398]
0000000000079c6c	mov	x8, sp
0000000000079c70	blr	x9
0000000000079c74	ldrb	w8, [sp, #0x17]
0000000000079c78	sxtb	w9, w8
0000000000079c7c	ldp	x10, x11, [sp]
0000000000079c80	cmp	w9, #0x0
0000000000079c84	csel	x1, x10, x22, lt
0000000000079c88	csel	x2, x11, x8, lt
0000000000079c8c	add	x0, sp, #0x18
0000000000079c90	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000079c94	ldrsb	w8, [sp, #0x17]
0000000000079c98	tbz	w8, #0x1f, 0x79ca4
0000000000079c9c	ldr	x0, [sp]
0000000000079ca0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000079ca4	ldr	x9, [x23, #0x8]
0000000000079ca8	cbz	x9, 0x79cbc
0000000000079cac	mov	x8, x9
0000000000079cb0	ldr	x9, [x9]
0000000000079cb4	cbnz	x9, 0x79cac
0000000000079cb8	b	0x79cd0
0000000000079cbc	ldr	x8, [x23, #0x10]
0000000000079cc0	ldr	x9, [x8]
0000000000079cc4	cmp	x9, x23
0000000000079cc8	mov	x23, x8
0000000000079ccc	b.ne	0x79cbc
0000000000079cd0	mov	x23, x8
0000000000079cd4	cmp	x8, x21
0000000000079cd8	b.ne	0x79c60
0000000000079cdc	mov	x0, x20
0000000000079ce0	bl	__ZNK11CdSelection20RefreshCachedSymbolsEv
0000000000079ce4	ldr	x21, [x20, #0x48]
0000000000079ce8	ldr	x23, [x21], #0x8
0000000000079cec	cmp	x23, x21
0000000000079cf0	b.eq	0x79d74
0000000000079cf4	mov	x22, sp
0000000000079cf8	ldr	x0, [x23, #0x20]
0000000000079cfc	ldr	x8, [x0]
0000000000079d00	ldr	x9, [x8, #0x398]
0000000000079d04	mov	x8, sp
0000000000079d08	blr	x9
0000000000079d0c	ldrb	w8, [sp, #0x17]
0000000000079d10	sxtb	w9, w8
0000000000079d14	ldp	x10, x11, [sp]
0000000000079d18	cmp	w9, #0x0
0000000000079d1c	csel	x1, x10, x22, lt
0000000000079d20	csel	x2, x11, x8, lt
0000000000079d24	add	x0, sp, #0x18
0000000000079d28	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000079d2c	ldrsb	w8, [sp, #0x17]
0000000000079d30	tbz	w8, #0x1f, 0x79d3c
0000000000079d34	ldr	x0, [sp]
0000000000079d38	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000079d3c	ldr	x9, [x23, #0x8]
0000000000079d40	cbz	x9, 0x79d54
0000000000079d44	mov	x8, x9
0000000000079d48	ldr	x9, [x9]
0000000000079d4c	cbnz	x9, 0x79d44
0000000000079d50	b	0x79d68
0000000000079d54	ldr	x8, [x23, #0x10]
0000000000079d58	ldr	x9, [x8]
0000000000079d5c	cmp	x9, x23
0000000000079d60	mov	x23, x8
0000000000079d64	b.ne	0x79d54
0000000000079d68	mov	x23, x8
0000000000079d6c	cmp	x8, x21
0000000000079d70	b.ne	0x79cf8
0000000000079d74	ldr	x8, [x20]
0000000000079d78	ldr	x8, [x8, #0xe8]
0000000000079d7c	mov	x0, x20
0000000000079d80	blr	x8
0000000000079d84	ldr	x21, [x20, #0x20]
0000000000079d88	ldr	x23, [x21], #0x8
0000000000079d8c	cmp	x23, x21
0000000000079d90	b.eq	0x79e14
0000000000079d94	mov	x22, sp
0000000000079d98	ldr	x0, [x23, #0x20]
0000000000079d9c	ldr	x8, [x0]
0000000000079da0	ldr	x9, [x8, #0x398]
0000000000079da4	mov	x8, sp
0000000000079da8	blr	x9
0000000000079dac	ldrb	w8, [sp, #0x17]
0000000000079db0	sxtb	w9, w8
0000000000079db4	ldp	x10, x11, [sp]
0000000000079db8	cmp	w9, #0x0
0000000000079dbc	csel	x1, x10, x22, lt
0000000000079dc0	csel	x2, x11, x8, lt
0000000000079dc4	add	x0, sp, #0x18
0000000000079dc8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000079dcc	ldrsb	w8, [sp, #0x17]
0000000000079dd0	tbz	w8, #0x1f, 0x79ddc
0000000000079dd4	ldr	x0, [sp]
0000000000079dd8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000079ddc	ldr	x9, [x23, #0x8]
; ... (truncated 117 instructions)
```

### `CdSelection::CdSelection(Page const*, bool)`

- **符号原名**：`__ZN11CdSelectionC2EPK4Pageb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：350 行

```asm
0000000000079480	sub	sp, sp, #0x1c0
0000000000079484	stp	x28, x27, [sp, #0x160]
0000000000079488	stp	x26, x25, [sp, #0x170]
000000000007948c	stp	x24, x23, [sp, #0x180]
0000000000079490	stp	x22, x21, [sp, #0x190]
0000000000079494	stp	x20, x19, [sp, #0x1a0]
0000000000079498	stp	x29, x30, [sp, #0x1b0]
000000000007949c	add	x29, sp, #0x1b0
00000000000794a0	mov	x19, x0
00000000000794a4	adrp	x8, 1541 ; 0x67e000
00000000000794a8	add	x8, x8, #0xee0
00000000000794ac	str	x8, [x0]
00000000000794b0	strb	w2, [x0, #0x8]
00000000000794b4	mov	w8, #0x1
00000000000794b8	strb	w8, [x0, #0x9]
00000000000794bc	str	x1, [x0, #0x10]
00000000000794c0	movi.2d	v0, #0000000000000000
00000000000794c4	mov	x22, x0
00000000000794c8	str	q0, [x22, #0x18]!
00000000000794cc	mov	x8, x0
00000000000794d0	str	q0, [x8, #0x28]!
00000000000794d4	stur	x8, [x29, #-0x68]
00000000000794d8	mov	x8, x0
00000000000794dc	str	q0, [x8, #0x38]!
00000000000794e0	stur	x8, [x29, #-0x70]
00000000000794e4	mov	x8, x0
00000000000794e8	str	q0, [x8, #0x48]!
00000000000794ec	stur	x8, [x29, #-0x78]
00000000000794f0	mov	x8, x0
00000000000794f4	str	q0, [x8, #0x58]!
00000000000794f8	stur	x8, [x29, #-0x80]
00000000000794fc	mov	x8, x0
0000000000079500	str	q0, [x8, #0x68]!
0000000000079504	stur	x8, [x29, #-0x88]
0000000000079508	mov	x8, x0
000000000007950c	str	q0, [x8, #0x78]!
0000000000079510	stur	x8, [x29, #-0xa0]
0000000000079514	mov	x8, x0
0000000000079518	str	q0, [x8, #0x88]!
000000000007951c	stur	x8, [x29, #-0xb0]
0000000000079520	mov	x8, x0
0000000000079524	str	q0, [x8, #0x98]!
0000000000079528	stur	x8, [x29, #-0xc0]
000000000007952c	mov	x8, x0
0000000000079530	str	q0, [x8, #0xa8]!
0000000000079534	stur	x8, [x29, #-0xd0]
0000000000079538	mov	x8, x0
000000000007953c	str	q0, [x8, #0xb8]!
0000000000079540	str	x8, [sp, #0xc8]
0000000000079544	mov	x8, x0
0000000000079548	str	q0, [x8, #0xc8]!
000000000007954c	str	x8, [sp, #0xb8]
0000000000079550	mov	x8, x0
0000000000079554	str	q0, [x8, #0xd8]!
0000000000079558	str	x8, [sp, #0xa8]
000000000007955c	mov	x8, x0
0000000000079560	str	q0, [x8, #0xe8]!
0000000000079564	str	x8, [sp, #0x90]
0000000000079568	mov	x28, x0
000000000007956c	str	q0, [x28, #0xf8]!
0000000000079570	add	x9, x0, #0x20
0000000000079574	add	x8, x0, #0x30
0000000000079578	stp	x8, x9, [x29, #-0x98]
000000000007957c	add	x8, x0, #0x40
0000000000079580	stur	x8, [x29, #-0xa8]
0000000000079584	add	x8, x0, #0x50
0000000000079588	stur	x8, [x29, #-0xb8]
000000000007958c	stp	q0, q0, [x22, #0xf0]
0000000000079590	add	x8, x0, #0x60
0000000000079594	stur	x8, [x29, #-0xc8]
0000000000079598	add	x9, x0, #0x70
000000000007959c	str	q0, [x22, #0x110]
00000000000795a0	add	x8, x0, #0x80
00000000000795a4	stp	x8, x9, [sp, #0xd0]
00000000000795a8	add	x8, x0, #0x90
00000000000795ac	str	x8, [sp, #0xc0]
00000000000795b0	add	x8, x0, #0xa0
00000000000795b4	str	x8, [sp, #0xb0]
00000000000795b8	mov	x8, #-0x1
00000000000795bc	stp	x8, x8, [x0, #0x148]
00000000000795c0	add	x10, x0, #0xb0
00000000000795c4	add	x9, x0, #0xc0
00000000000795c8	stp	x9, x10, [sp, #0x98]
00000000000795cc	add	x10, x0, #0xd0
00000000000795d0	add	x9, x0, #0xe0
00000000000795d4	stp	x9, x10, [sp, #0x80]
00000000000795d8	stp	xzr, x8, [x0, #0x138]
00000000000795dc	mov	x8, #-0x4010000000000000
00000000000795e0	str	x8, [x0, #0x158]
00000000000795e4	add	x23, x0, #0x1c8
00000000000795e8	stp	q0, q0, [x0, #0x160]
00000000000795ec	stp	q0, q0, [x0, #0x180]
00000000000795f0	str	x8, [x0, #0x1f8]
00000000000795f4	add	x25, x0, #0x1d8
00000000000795f8	stp	q0, q0, [x0, #0x1a0]
00000000000795fc	stp	q0, q0, [x25]
0000000000079600	movi.2d	v0, #0xffffffffffffffff
0000000000079604	stp	xzr, xzr, [x0, #0x1c8]
0000000000079608	str	x23, [x0, #0x1c0]
000000000007960c	str	d0, [x0, #0x200]
0000000000079610	add	x9, x0, #0xf0
0000000000079614	add	x8, x0, #0x100
0000000000079618	stp	x8, x9, [sp, #0x70]
000000000007961c	add	x8, x0, #0x108
0000000000079620	str	x8, [sp, #0x68]
0000000000079624	add	x8, x0, #0x110
0000000000079628	stur	x8, [x29, #-0x60]
000000000007962c	add	x9, x0, #0x160
0000000000079630	add	x8, x0, #0x170
0000000000079634	stp	x8, x9, [sp, #0x58]
0000000000079638	add	x9, x0, #0x178
000000000007963c	add	x8, x0, #0x180
0000000000079640	stp	x8, x9, [sp, #0x48]
0000000000079644	add	x8, x0, #0x188
0000000000079648	str	x8, [sp, #0x40]
000000000007964c	add	x20, x0, #0x198
0000000000079650	add	x24, x0, #0x1a0
0000000000079654	add	x27, x0, #0x1a8
0000000000079658	add	x26, x0, #0x1b8
000000000007965c	add	x21, x0, #0x1c0
0000000000079660	add	x8, x0, #0x208
0000000000079664	bl	__ZN19CdSelectionUtilBase7SCreateEP11CdSelection
0000000000079668	adrp	x8, 1622 ; 0x6cf000
000000000007966c	ldr	x9, [x8, #0xd08]
0000000000079670	add	x10, x9, #0x1
0000000000079674	str	x10, [x19, #0x218]
0000000000079678	add	x9, x9, #0x2
000000000007967c	str	x9, [x8, #0xd08]
0000000000079680	str	x9, [x19, #0x220]
0000000000079684	mov	w8, #0x7
0000000000079688	str	w8, [x19, #0x228]
000000000007968c	strb	wzr, [x19, #0x22c]
0000000000079690	str	wzr, [x19, #0x230]
0000000000079694	mov	x0, x19
0000000000079698	ldp	x29, x30, [sp, #0x1b0]
000000000007969c	ldp	x20, x19, [sp, #0x1a0]
00000000000796a0	ldp	x22, x21, [sp, #0x190]
00000000000796a4	ldp	x24, x23, [sp, #0x180]
00000000000796a8	ldp	x26, x25, [sp, #0x170]
00000000000796ac	ldp	x28, x27, [sp, #0x160]
00000000000796b0	add	sp, sp, #0x1c0
00000000000796b4	ret
00000000000796b8	stp	x21, x23, [sp]
00000000000796bc	stp	x28, x26, [sp, #0x28]
00000000000796c0	stp	x27, x24, [sp, #0x10]
00000000000796c4	str	x20, [sp, #0x20]
00000000000796c8	str	x22, [sp, #0x38]
00000000000796cc	mov	x20, x0
00000000000796d0	ldr	x0, [x19, #0x1f0]
00000000000796d4	str	xzr, [x19, #0x1f0]
00000000000796d8	cbz	x0, 0x796e8
00000000000796dc	ldr	x8, [x0]
00000000000796e0	ldr	x8, [x8, #0x8]
00000000000796e4	blr	x8
00000000000796e8	ldr	x0, [x19, #0x1e8]
00000000000796ec	str	xzr, [x19, #0x1e8]
00000000000796f0	cbz	x0, 0x79700
00000000000796f4	ldr	x8, [x0]
00000000000796f8	ldr	x8, [x8, #0x8]
00000000000796fc	blr	x8
0000000000079700	ldr	x0, [x19, #0x1e0]
0000000000079704	str	xzr, [x19, #0x1e0]
0000000000079708	cbz	x0, 0x79718
000000000007970c	ldr	x8, [x0]
0000000000079710	ldr	x8, [x8, #0x8]
0000000000079714	blr	x8
0000000000079718	ldr	x1, [x25]
000000000007971c	str	xzr, [x25]
0000000000079720	cbz	x1, 0x7972c
0000000000079724	mov	x0, x25
0000000000079728	bl	__ZNKSt3__114default_deleteI20DerivedAtomBondTableEclB8ue170006EPS1_
000000000007972c	ldp	x0, x8, [sp]
0000000000079730	ldr	x1, [x8]
0000000000079734	bl	__ZNSt3__16__treeINS_12__value_typeI14FinderFileTypeNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIS2_S9_NS_4lessIS2_EELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
0000000000079738	ldr	x8, [sp, #0x30]
000000000007973c	ldr	x1, [x8]
0000000000079740	str	xzr, [x8]
0000000000079744	cbz	x1, 0x79750
0000000000079748	ldr	x0, [sp, #0x30]
000000000007974c	bl	__ZNKSt3__114default_deleteINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEclB8ue170006EPS6_
0000000000079750	ldr	x0, [x19, #0x1b0]
0000000000079754	str	xzr, [x19, #0x1b0]
0000000000079758	cbz	x0, 0x79768
000000000007975c	ldr	x8, [x0]
0000000000079760	ldr	x8, [x8, #0x48]
0000000000079764	blr	x8
0000000000079768	ldr	x0, [sp, #0x10]
000000000007976c	mov	x1, #0x0
0000000000079770	bl	__ZNSt3__110unique_ptrINS_3setI19FontFamilyVariationNS_4lessIS2_EENS_9allocatorIS2_EEEENS_14default_deleteIS7_EEE5resetB8ue170006EPS7_
0000000000079774	ldr	x0, [sp, #0x18]
0000000000079778	mov	x1, #0x0
000000000007977c	bl	__ZNSt3__110unique_ptrINS_3mapIP6CDBondP8CDObjectNS_4lessIS3_EENS_9allocatorINS_4pairIKS3_S5_EEEEEENS_14default_deleteISD_EEE5resetB8ue170006EPSD_
0000000000079780	ldr	x0, [sp, #0x20]
0000000000079784	mov	x1, #0x0
0000000000079788	bl	__ZNSt3__110unique_ptrINS_3mapIP8CDObjectS3_NS_4lessIS3_EENS_9allocatorINS_4pairIKS3_S3_EEEEEENS_14default_deleteISB_EEE5resetB8ue170006EPSB_
000000000007978c	ldr	x0, [x19, #0x190]
0000000000079790	str	xzr, [x19, #0x190]
0000000000079794	cbz	x0, 0x797a4
0000000000079798	ldr	x8, [x0]
000000000007979c	ldr	x8, [x8, #0x8]
00000000000797a0	blr	x8
00000000000797a4	ldr	x0, [sp, #0x40]
00000000000797a8	mov	x1, #0x0
00000000000797ac	bl	__ZNSt3__110unique_ptrI11CDObjectSetI8CDObjectENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
00000000000797b0	ldr	x0, [sp, #0x48]
00000000000797b4	mov	x1, #0x0
00000000000797b8	bl	__ZNSt3__110unique_ptrI11CDObjectSetI6CDBondENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
00000000000797bc	ldr	x0, [sp, #0x50]
00000000000797c0	mov	x1, #0x0
00000000000797c4	bl	__ZNSt3__110unique_ptrI14RxnInterpreterNS_14default_deleteIS1_EEE5resetB8ue170006EPS1_
00000000000797c8	ldr	x0, [sp, #0x58]
00000000000797cc	mov	x1, #0x0
00000000000797d0	bl	__ZNSt3__110unique_ptrI15BracketAnalyzerNS_14default_deleteIS1_EEE5resetB8ue170006EPS1_
00000000000797d4	ldr	x0, [x19, #0x168]
00000000000797d8	str	xzr, [x19, #0x168]
00000000000797dc	cbz	x0, 0x797ec
00000000000797e0	ldr	x8, [x0]
00000000000797e4	ldr	x8, [x8, #0x8]
00000000000797e8	blr	x8
00000000000797ec	ldr	x8, [sp, #0x60]
00000000000797f0	ldr	x0, [x8]
00000000000797f4	str	xzr, [x8]
00000000000797f8	cbz	x0, 0x79808
00000000000797fc	ldr	x8, [x0]
0000000000079800	ldr	x8, [x8, #0x8]
0000000000079804	blr	x8
0000000000079808	ldr	x0, [x19, #0x138]
000000000007980c	str	xzr, [x19, #0x138]
0000000000079810	cbz	x0, 0x79818
0000000000079814	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000079818	ldr	x0, [x19, #0x130]
000000000007981c	str	xzr, [x19, #0x130]
0000000000079820	cbz	x0, 0x79828
0000000000079824	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000079828	ldr	x0, [x19, #0x128]
000000000007982c	str	xzr, [x19, #0x128]
0000000000079830	cbz	x0, 0x79838
0000000000079834	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000079838	ldr	x0, [x19, #0x120]
000000000007983c	str	xzr, [x19, #0x120]
0000000000079840	cbz	x0, 0x79848
0000000000079844	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000079848	ldr	x0, [x19, #0x118]
000000000007984c	str	xzr, [x19, #0x118]
0000000000079850	cbz	x0, 0x79858
0000000000079854	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000079858	ldur	x8, [x29, #-0x60]
000000000007985c	ldr	x1, [x8]
0000000000079860	str	xzr, [x8]
0000000000079864	cbz	x1, 0x79870
; ... (truncated 100 instructions)
```

### `CdSelection::FindClosestObjectToSymbol(CDObject*) const`

- **符号原名**：`__ZNK11CdSelection25FindClosestObjectToSymbolEP8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：326 行

```asm
0000000000080078	sub	sp, sp, #0xa0
000000000008007c	stp	x28, x27, [sp, #0x40]
0000000000080080	stp	x26, x25, [sp, #0x50]
0000000000080084	stp	x24, x23, [sp, #0x60]
0000000000080088	stp	x22, x21, [sp, #0x70]
000000000008008c	stp	x20, x19, [sp, #0x80]
0000000000080090	stp	x29, x30, [sp, #0x90]
0000000000080094	add	x29, sp, #0x90
0000000000080098	str	x1, [sp, #0x38]
000000000008009c	cbz	x1, 0x80474
00000000000800a0	mov	x21, x1
00000000000800a4	mov	x20, x0
00000000000800a8	adrp	x1, 1555 ; 0x693000
00000000000800ac	add	x1, x1, #0x818
00000000000800b0	adrp	x2, 1536 ; 0x680000
00000000000800b4	add	x2, x2, #0xda0
00000000000800b8	mov	x0, x21
00000000000800bc	mov	x3, #0x0
00000000000800c0	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000000800c4	cbnz	x0, 0x800e8
00000000000800c8	adrp	x1, 1555 ; 0x693000
00000000000800cc	add	x1, x1, #0x818
00000000000800d0	adrp	x2, 1537 ; 0x681000
00000000000800d4	add	x2, x2, #0xf18
00000000000800d8	mov	x0, x21
00000000000800dc	mov	x3, #0x0
00000000000800e0	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000000800e4	cbz	x0, 0x80474
00000000000800e8	add	x19, x20, #0x198
00000000000800ec	mov	x0, x19
00000000000800f0	bl	__Z14AllocateIfNullINSt3__13mapIP8CDObjectS3_NS0_4lessIS3_EENS0_9allocatorINS0_4pairIKS3_S3_EEEEEEEvRNS0_10unique_ptrIT_NS0_14default_deleteISD_EEEE
00000000000800f4	strb	wzr, [x20, #0x9]
00000000000800f8	ldr	x0, [x20, #0x198]
00000000000800fc	mov	x8, x0
0000000000080100	ldr	x10, [x8, #0x8]!
0000000000080104	cbz	x10, 0x8013c
0000000000080108	mov	x9, x8
000000000008010c	ldr	x11, [x10, #0x20]
0000000000080110	add	x12, x10, #0x8
0000000000080114	cmp	x11, x21
0000000000080118	csel	x11, x12, x10, lo
000000000008011c	csel	x9, x9, x10, lo
0000000000080120	ldr	x10, [x11]
0000000000080124	cbnz	x10, 0x8010c
0000000000080128	cmp	x9, x8
000000000008012c	b.eq	0x8013c
0000000000080130	ldr	x8, [x9, #0x20]
0000000000080134	cmp	x8, x21
0000000000080138	b.ls	0x80430
000000000008013c	adrp	x1, 1555 ; 0x693000
0000000000080140	add	x1, x1, #0x818
0000000000080144	adrp	x2, 1536 ; 0x680000
0000000000080148	add	x2, x2, #0xda0
000000000008014c	mov	x0, x21
0000000000080150	mov	x3, #0x0
0000000000080154	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000080158	cbz	x0, 0x80310
000000000008015c	mov	x22, x0
0000000000080160	ldr	x8, [x0]
0000000000080164	ldr	x8, [x8, #0x4a0]
0000000000080168	blr	x8
000000000008016c	cbz	w0, 0x80310
0000000000080170	stp	xzr, xzr, [sp, #0x20]
0000000000080174	str	xzr, [sp, #0x30]
0000000000080178	add	x8, sp, #0x20
000000000008017c	add	x21, x8, #0x10
0000000000080180	mov	x0, x21
0000000000080184	mov	w1, #0x1
0000000000080188	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPK8CDObjectEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS8_m
000000000008018c	add	x9, x0, x1, lsl #3
0000000000080190	mov	x10, x0
0000000000080194	str	x22, [x10], #0x8
0000000000080198	ldp	x11, x8, [sp, #0x20]
000000000008019c	cmp	x8, x11
00000000000801a0	b.eq	0x801b8
00000000000801a4	ldr	x12, [x8, #-0x8]!
00000000000801a8	str	x12, [x0, #-0x8]!
00000000000801ac	cmp	x8, x11
00000000000801b0	b.ne	0x801a4
00000000000801b4	ldr	x8, [sp, #0x20]
00000000000801b8	stp	x0, x10, [sp, #0x20]
00000000000801bc	str	x9, [sp, #0x30]
00000000000801c0	cbz	x8, 0x801cc
00000000000801c4	mov	x0, x8
00000000000801c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000801cc	mov	x0, x20
00000000000801d0	bl	__ZNK11CdSelection20RefreshCachedSymbolsEv
00000000000801d4	ldr	x23, [x20, #0x48]
00000000000801d8	ldr	x26, [x23], #0x8
00000000000801dc	cmp	x26, x23
00000000000801e0	b.eq	0x802dc
00000000000801e4	mov	x24, #0x7ffffffffffffff8
00000000000801e8	mov	x25, #0x1fffffffffffffff
00000000000801ec	ldr	x22, [x26, #0x20]
00000000000801f0	ldr	x8, [x22]
00000000000801f4	ldr	x8, [x8, #0x4a0]
00000000000801f8	mov	x0, x22
00000000000801fc	blr	x8
0000000000080200	cbz	w0, 0x802a4
0000000000080204	ldp	x9, x8, [sp, #0x28]
0000000000080208	cmp	x9, x8
000000000008020c	b.hs	0x8021c
0000000000080210	str	x22, [x9], #0x8
0000000000080214	str	x9, [sp, #0x28]
0000000000080218	b	0x802a4
000000000008021c	ldr	x10, [sp, #0x20]
0000000000080220	sub	x9, x9, x10
0000000000080224	asr	x27, x9, #3
0000000000080228	add	x9, x27, #0x1
000000000008022c	lsr	x11, x9, #61
0000000000080230	cbnz	x11, 0x804d8
0000000000080234	sub	x8, x8, x10
0000000000080238	asr	x10, x8, #2
000000000008023c	cmp	x10, x9
0000000000080240	csel	x9, x10, x9, hi
0000000000080244	cmp	x8, x24
0000000000080248	csel	x1, x9, x25, lo
000000000008024c	cbz	x1, 0x8025c
0000000000080250	mov	x0, x21
0000000000080254	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPK8CDObjectEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS8_m
0000000000080258	b	0x80260
000000000008025c	mov	x0, #0x0
0000000000080260	add	x9, x0, x27, lsl #3
0000000000080264	mov	x10, x9
0000000000080268	str	x22, [x10], #0x8
000000000008026c	ldp	x11, x8, [sp, #0x20]
0000000000080270	cmp	x8, x11
0000000000080274	b.eq	0x8028c
0000000000080278	ldr	x12, [x8, #-0x8]!
000000000008027c	str	x12, [x9, #-0x8]!
0000000000080280	cmp	x8, x11
0000000000080284	b.ne	0x80278
0000000000080288	ldr	x8, [sp, #0x20]
000000000008028c	add	x11, x0, x1, lsl #3
0000000000080290	stp	x9, x10, [sp, #0x20]
0000000000080294	str	x11, [sp, #0x30]
0000000000080298	cbz	x8, 0x802a4
000000000008029c	mov	x0, x8
00000000000802a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000802a4	ldr	x9, [x26, #0x8]
00000000000802a8	cbz	x9, 0x802bc
00000000000802ac	mov	x8, x9
00000000000802b0	ldr	x9, [x9]
00000000000802b4	cbnz	x9, 0x802ac
00000000000802b8	b	0x802d0
00000000000802bc	ldr	x8, [x26, #0x10]
00000000000802c0	ldr	x9, [x8]
00000000000802c4	cmp	x9, x26
00000000000802c8	mov	x26, x8
00000000000802cc	b.ne	0x802bc
00000000000802d0	mov	x26, x8
00000000000802d4	cmp	x8, x23
00000000000802d8	b.ne	0x801ec
00000000000802dc	add	x1, sp, #0x20
00000000000802e0	mov	x0, x20
00000000000802e4	mov	x2, #0x0
00000000000802e8	mov	w3, #0x100
00000000000802ec	bl	__Z43FindNearestChargeableObjectExcludingSymbolsRK11CdSelectionRKNSt3__16vectorIPK8CDObjectNS2_9allocatorIS6_EEEEPKN2cs15PointTemplate3DIdEEi
00000000000802f0	mov	x22, x0
00000000000802f4	ldr	x0, [sp, #0x20]
00000000000802f8	cbz	x0, 0x80304
00000000000802fc	str	x0, [sp, #0x28]
0000000000080300	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000080304	ldr	x21, [sp, #0x38]
0000000000080308	cbnz	x22, 0x8032c
000000000008030c	b	0x80404
0000000000080310	mov	x0, x20
0000000000080314	mov	x1, x21
0000000000080318	mov	x2, #0x0
000000000008031c	mov	w3, #0x1
0000000000080320	bl	__Z42FindNearestChargeableObjectExcludingSymbolRK11CdSelectionRK8CDObjectPKN2cs15PointTemplate3DIdEEi
0000000000080324	mov	x22, x0
0000000000080328	cbz	x22, 0x80404
000000000008032c	ldr	x8, [x22, #0x30]
0000000000080330	cbz	x8, 0x80404
0000000000080334	ldr	x23, [x21, #0x30]
0000000000080338	cmp	x23, x8
000000000008033c	b.eq	0x80404
0000000000080340	cbz	x23, 0x803bc
0000000000080344	ldr	x8, [x20]
0000000000080348	ldr	x8, [x8, #0x68]
000000000008034c	mov	x0, x20
0000000000080350	mov	x1, x23
0000000000080354	blr	x8
0000000000080358	cbz	w0, 0x803bc
000000000008035c	mov	x0, x23
0000000000080360	bl	__ZNK8CDObject14IsUndoDisabledEv
0000000000080364	cbz	w0, 0x803bc
0000000000080368	ldr	w8, [x23, #0x100]
000000000008036c	cmp	w8, #0x1
0000000000080370	b.ne	0x803bc
0000000000080374	str	x21, [sp, #0x20]
0000000000080378	add	x0, x23, #0xf0
000000000008037c	add	x1, sp, #0x20
0000000000080380	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
0000000000080384	add	x8, x23, #0xf8
0000000000080388	cmp	x8, x0
000000000008038c	b.eq	0x803bc
0000000000080390	adrp	x1, 1534 ; 0x67e000
0000000000080394	add	x1, x1, #0xff0
0000000000080398	adrp	x2, 1535 ; 0x67f000
000000000008039c	add	x2, x2, #0x720
00000000000803a0	mov	x0, x20
00000000000803a4	mov	x3, #0x0
00000000000803a8	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000000803ac	cbz	x0, 0x803bc
00000000000803b0	add	x0, x0, #0x238
00000000000803b4	mov	x1, x23
00000000000803b8	bl	__ZN5CDSetI8CDObject16CDInstanceIDLessIS0_EE6removeEPS0_
00000000000803bc	mov	w0, #0x18
00000000000803c0	bl	0x5759bc ; symbol stub for: __Znwm
00000000000803c4	mov	x20, x0
00000000000803c8	ldr	x1, [x19]
00000000000803cc	bl	__ZNSt3__13mapIP8CDObjectS2_NS_4lessIS2_EENS_9allocatorINS_4pairIKS2_S2_EEEEEC2B8ue170006ERKSA_
00000000000803d0	str	x20, [sp, #0x20]
00000000000803d4	ldr	x1, [x22, #0x30]
00000000000803d8	ldr	x8, [x21]
00000000000803dc	ldr	x8, [x8, #0x1a0]
00000000000803e0	mov	x0, x21
00000000000803e4	blr	x8
00000000000803e8	str	xzr, [sp, #0x20]
00000000000803ec	mov	x0, x19
00000000000803f0	mov	x1, x20
00000000000803f4	bl	__ZNSt3__110unique_ptrINS_3mapIP8CDObjectS3_NS_4lessIS3_EENS_9allocatorINS_4pairIKS3_S3_EEEEEENS_14default_deleteISB_EEE5resetB8ue170006EPSB_
00000000000803f8	add	x0, sp, #0x20
00000000000803fc	mov	x1, #0x0
0000000000080400	bl	__ZNSt3__110unique_ptrINS_3mapIP8CDObjectS3_NS_4lessIS3_EENS_9allocatorINS_4pairIKS3_S3_EEEEEENS_14default_deleteISB_EEE5resetB8ue170006EPSB_
0000000000080404	ldr	x0, [x19]
0000000000080408	add	x8, sp, #0x38
000000000008040c	str	x8, [sp, #0x20]
0000000000080410	adrp	x2, 1530 ; 0x67a000
0000000000080414	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000080418	add	x1, sp, #0x38
000000000008041c	add	x3, sp, #0x20
0000000000080420	add	x4, sp, #0x8
0000000000080424	bl	__ZNSt3__16__treeINS_12__value_typeIP8CDObjectS3_EENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000080428	str	x22, [x0, #0x28]
000000000008042c	ldr	x0, [x19]
0000000000080430	add	x8, sp, #0x38
0000000000080434	str	x8, [sp, #0x20]
0000000000080438	adrp	x2, 1530 ; 0x67a000
000000000008043c	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000080440	add	x1, sp, #0x38
0000000000080444	add	x3, sp, #0x20
0000000000080448	add	x4, sp, #0x8
000000000008044c	bl	__ZNSt3__16__treeINS_12__value_typeIP8CDObjectS3_EENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000080450	ldr	x0, [x0, #0x28]
0000000000080454	ldp	x29, x30, [sp, #0x90]
0000000000080458	ldp	x20, x19, [sp, #0x80]
000000000008045c	ldp	x22, x21, [sp, #0x70]
; ... (truncated 76 instructions)
```

### `CdSelection::FindMedianBond() const`

- **符号原名**：`__ZNK11CdSelection14FindMedianBondEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：296 行

```asm
000000000008351c	sub	sp, sp, #0xc0
0000000000083520	stp	d9, d8, [sp, #0x60]
0000000000083524	stp	x26, x25, [sp, #0x70]
0000000000083528	stp	x24, x23, [sp, #0x80]
000000000008352c	stp	x22, x21, [sp, #0x90]
0000000000083530	stp	x20, x19, [sp, #0xa0]
0000000000083534	stp	x29, x30, [sp, #0xb0]
0000000000083538	add	x29, sp, #0xb0
000000000008353c	ldr	d0, [x0, #0x158]
0000000000083540	fcmp	d0, #0.0
0000000000083544	b.pl	0x83918
0000000000083548	mov	x19, x0
000000000008354c	stp	xzr, xzr, [sp, #0x48]
0000000000083550	str	xzr, [sp, #0x58]
0000000000083554	ldr	x8, [x0]
0000000000083558	ldr	x8, [x8, #0xf0]
000000000008355c	blr	x8
0000000000083560	ldr	x8, [x19, #0x28]
0000000000083564	ldr	x23, [x8], #0x8
0000000000083568	cmp	x23, x8
000000000008356c	b.eq	0x836b4
0000000000083570	add	x8, sp, #0x48
0000000000083574	add	x20, x8, #0x10
0000000000083578	mov	x21, #0x7ffffffffffffff8
000000000008357c	mov	x22, #0x1fffffffffffffff
0000000000083580	ldr	x8, [x23, #0x20]
0000000000083584	ldr	x0, [x8, #0xf0]
0000000000083588	ldr	x8, [x0]
000000000008358c	ldr	x9, [x8, #0x1f8]
0000000000083590	add	x8, sp, #0x30
0000000000083594	blr	x9
0000000000083598	ldr	x8, [x23, #0x20]
000000000008359c	ldr	x0, [x8, #0xf8]
00000000000835a0	ldr	x8, [x0]
00000000000835a4	ldr	x9, [x8, #0x1f8]
00000000000835a8	add	x8, sp, #0x18
00000000000835ac	blr	x9
00000000000835b0	ldp	d0, d1, [sp, #0x18]
00000000000835b4	ldp	d2, d3, [sp, #0x30]
00000000000835b8	fsub	d0, d0, d2
00000000000835bc	fsub	d1, d1, d3
00000000000835c0	fmul	d1, d1, d1
00000000000835c4	fmadd	d0, d0, d0, d1
00000000000835c8	ldr	d1, [sp, #0x28]
00000000000835cc	ldr	d2, [sp, #0x40]
00000000000835d0	fsub	d1, d1, d2
00000000000835d4	fmadd	d8, d1, d1, d0
00000000000835d8	fcmp	d8, #0.0
00000000000835dc	b.le	0x83674
00000000000835e0	ldp	x9, x8, [sp, #0x50]
00000000000835e4	cmp	x9, x8
00000000000835e8	b.eq	0x835f8
00000000000835ec	str	d8, [x9], #0x8
00000000000835f0	str	x9, [sp, #0x50]
00000000000835f4	b	0x83674
00000000000835f8	ldr	x0, [sp, #0x48]
00000000000835fc	sub	x8, x9, x0
0000000000083600	asr	x24, x8, #3
0000000000083604	add	x10, x24, #0x1
0000000000083608	lsr	x11, x10, #61
000000000008360c	cbnz	x11, 0x83944
0000000000083610	asr	x11, x8, #2
0000000000083614	cmp	x11, x10
0000000000083618	csel	x10, x11, x10, hi
000000000008361c	cmp	x8, x21
0000000000083620	csel	x1, x10, x22, lo
0000000000083624	cbz	x1, 0x8363c
0000000000083628	mov	x0, x20
000000000008362c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIdEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000083630	mov	x8, x0
0000000000083634	ldp	x0, x9, [sp, #0x48]
0000000000083638	b	0x83640
000000000008363c	mov	x8, #0x0
0000000000083640	add	x10, x8, x24, lsl #3
0000000000083644	mov	x11, x10
0000000000083648	str	d8, [x11], #0x8
000000000008364c	cmp	x9, x0
0000000000083650	b.eq	0x83660
0000000000083654	ldr	d0, [x9, #-0x8]!
0000000000083658	str	d0, [x10, #-0x8]!
000000000008365c	b	0x8364c
0000000000083660	add	x8, x8, x1, lsl #3
0000000000083664	stp	x10, x11, [sp, #0x48]
0000000000083668	str	x8, [sp, #0x58]
000000000008366c	cbz	x0, 0x83674
0000000000083670	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000083674	ldr	x9, [x23, #0x8]
0000000000083678	cbz	x9, 0x8368c
000000000008367c	mov	x8, x9
0000000000083680	ldr	x9, [x9]
0000000000083684	cbnz	x9, 0x8367c
0000000000083688	b	0x836a0
000000000008368c	ldr	x8, [x23, #0x10]
0000000000083690	ldr	x9, [x8]
0000000000083694	cmp	x9, x23
0000000000083698	mov	x23, x8
000000000008369c	b.ne	0x8368c
00000000000836a0	ldr	x9, [x19, #0x28]
00000000000836a4	add	x9, x9, #0x8
00000000000836a8	mov	x23, x8
00000000000836ac	cmp	x8, x9
00000000000836b0	b.ne	0x83580
00000000000836b4	mov	x0, x19
00000000000836b8	bl	__ZNK11CdSelection23RefreshCachedAtomLabelsEv
00000000000836bc	ldr	x8, [x19, #0xb0]
00000000000836c0	ldr	x23, [x8], #0x8
00000000000836c4	cmp	x23, x8
00000000000836c8	b.eq	0x838bc
00000000000836cc	add	x8, sp, #0x30
00000000000836d0	add	x21, x8, #0x8
00000000000836d4	add	x8, sp, #0x48
00000000000836d8	add	x20, x8, #0x10
00000000000836dc	mov	x22, #0x7ffffffffffffff8
00000000000836e0	mov	x24, #0x1fffffffffffffff
00000000000836e4	ldr	x8, [x23, #0x20]
00000000000836e8	ldr	x0, [x8, #0x1b0]
00000000000836ec	cbz	x0, 0x8387c
00000000000836f0	ldr	x8, [x0]
00000000000836f4	ldr	x8, [x8, #0x70]
00000000000836f8	blr	x8
00000000000836fc	cbz	w0, 0x8387c
0000000000083700	ldr	x8, [x23, #0x20]
0000000000083704	ldr	x0, [x8, #0x1b0]
0000000000083708	bl	__ZN11LabelParser19GetContractedParserEv
000000000008370c	cbz	x0, 0x8387c
0000000000083710	stp	xzr, xzr, [x21]
0000000000083714	str	x21, [sp, #0x30]
0000000000083718	add	x8, sp, #0x18
000000000008371c	bl	__ZNK21LabelParserContracted10GetObjectsEv
0000000000083720	add	x0, sp, #0x30
0000000000083724	add	x1, sp, #0x18
0000000000083728	bl	__ZN11CDObjectSetI6CDBondE5UnionERKS_I8CDObjectE
000000000008372c	ldr	x1, [sp, #0x20]
0000000000083730	add	x0, sp, #0x18
0000000000083734	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000083738	ldr	x25, [sp, #0x30]
000000000008373c	cmp	x25, x21
0000000000083740	b.eq	0x83870
0000000000083744	ldr	x8, [x25, #0x20]
0000000000083748	ldr	x0, [x8, #0xf0]
000000000008374c	ldr	x8, [x0]
0000000000083750	ldr	x9, [x8, #0x1f8]
0000000000083754	add	x8, sp, #0x18
0000000000083758	blr	x9
000000000008375c	ldr	x8, [x25, #0x20]
0000000000083760	ldr	x0, [x8, #0xf8]
0000000000083764	ldr	x8, [x0]
0000000000083768	ldr	x9, [x8, #0x1f8]
000000000008376c	mov	x8, sp
0000000000083770	blr	x9
0000000000083774	ldp	d0, d1, [sp]
0000000000083778	ldp	d2, d3, [sp, #0x18]
000000000008377c	fsub	d0, d0, d2
0000000000083780	fsub	d1, d1, d3
0000000000083784	fmul	d1, d1, d1
0000000000083788	fmadd	d0, d0, d0, d1
000000000008378c	ldr	d1, [sp, #0x10]
0000000000083790	ldr	d2, [sp, #0x28]
0000000000083794	fsub	d1, d1, d2
0000000000083798	fmadd	d8, d1, d1, d0
000000000008379c	fcmp	d8, #0.0
00000000000837a0	b.le	0x83838
00000000000837a4	ldp	x9, x8, [sp, #0x50]
00000000000837a8	cmp	x9, x8
00000000000837ac	b.eq	0x837bc
00000000000837b0	str	d8, [x9], #0x8
00000000000837b4	str	x9, [sp, #0x50]
00000000000837b8	b	0x83838
00000000000837bc	ldr	x0, [sp, #0x48]
00000000000837c0	sub	x8, x9, x0
00000000000837c4	asr	x26, x8, #3
00000000000837c8	add	x10, x26, #0x1
00000000000837cc	lsr	x11, x10, #61
00000000000837d0	cbnz	x11, 0x83938
00000000000837d4	asr	x11, x8, #2
00000000000837d8	cmp	x11, x10
00000000000837dc	csel	x10, x11, x10, hi
00000000000837e0	cmp	x8, x22
00000000000837e4	csel	x1, x10, x24, lo
00000000000837e8	cbz	x1, 0x83800
00000000000837ec	mov	x0, x20
00000000000837f0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIdEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000000837f4	mov	x8, x0
00000000000837f8	ldp	x0, x9, [sp, #0x48]
00000000000837fc	b	0x83804
0000000000083800	mov	x8, #0x0
0000000000083804	add	x10, x8, x26, lsl #3
0000000000083808	mov	x11, x10
000000000008380c	str	d8, [x11], #0x8
0000000000083810	cmp	x9, x0
0000000000083814	b.eq	0x83824
0000000000083818	ldr	d0, [x9, #-0x8]!
000000000008381c	str	d0, [x10, #-0x8]!
0000000000083820	b	0x83810
0000000000083824	add	x8, x8, x1, lsl #3
0000000000083828	stp	x10, x11, [sp, #0x48]
000000000008382c	str	x8, [sp, #0x58]
0000000000083830	cbz	x0, 0x83838
0000000000083834	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000083838	ldr	x9, [x25, #0x8]
000000000008383c	cbz	x9, 0x83850
0000000000083840	mov	x8, x9
0000000000083844	ldr	x9, [x9]
0000000000083848	cbnz	x9, 0x83840
000000000008384c	b	0x83864
0000000000083850	ldr	x8, [x25, #0x10]
0000000000083854	ldr	x9, [x8]
0000000000083858	cmp	x9, x25
000000000008385c	mov	x25, x8
0000000000083860	b.ne	0x83850
0000000000083864	mov	x25, x8
0000000000083868	cmp	x8, x21
000000000008386c	b.ne	0x83744
0000000000083870	ldr	x1, [sp, #0x38]
0000000000083874	add	x0, sp, #0x30
0000000000083878	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000008387c	ldr	x9, [x23, #0x8]
0000000000083880	cbz	x9, 0x83894
0000000000083884	mov	x8, x9
0000000000083888	ldr	x9, [x9]
000000000008388c	cbnz	x9, 0x83884
0000000000083890	b	0x838a8
0000000000083894	ldr	x8, [x23, #0x10]
0000000000083898	ldr	x9, [x8]
000000000008389c	cmp	x9, x23
00000000000838a0	mov	x23, x8
00000000000838a4	b.ne	0x83894
00000000000838a8	ldr	x9, [x19, #0xb0]
00000000000838ac	add	x9, x9, #0x8
00000000000838b0	mov	x23, x8
00000000000838b4	cmp	x8, x9
00000000000838b8	b.ne	0x836e4
00000000000838bc	ldp	x0, x1, [sp, #0x48]
00000000000838c0	cmp	x1, x0
00000000000838c4	b.eq	0x838f0
00000000000838c8	add	x2, sp, #0x30
00000000000838cc	bl	0x57580c ; symbol stub for: __ZNSt3__16__sortIRNS_6__lessIddEEPdEEvT0_S5_T_
00000000000838d0	ldp	x0, x8, [sp, #0x48]
00000000000838d4	sub	x8, x8, x0
00000000000838d8	asr	x8, x8, #1
00000000000838dc	and	x8, x8, #0xfffffffffffffff8
00000000000838e0	ldr	d0, [x0, x8]
00000000000838e4	fsqrt	d0, d0
00000000000838e8	str	d0, [x19, #0x158]
00000000000838ec	b	0x8390c
00000000000838f0	ldr	x0, [x19, #0x10]
00000000000838f4	mov	w1, #0x805
00000000000838f8	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
00000000000838fc	bl	__ZNK9CDVariant8AsDoubleEv
0000000000083900	ldr	x0, [sp, #0x48]
; ... (truncated 46 instructions)
```

### `CdSelection::GetMovingAtomSets(CDObjectSet<CDBond>*, CDObjectSet<CDBond>*, CDObjectSet<CDAtom>*) const`

- **符号原名**：`__ZNK11CdSelection17GetMovingAtomSetsEP11CDObjectSetI6CDBondES3_PS0_I6CDAtomE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：259 行

```asm
000000000006c264	sub	sp, sp, #0xd0
000000000006c268	stp	x26, x25, [sp, #0x80]
000000000006c26c	stp	x24, x23, [sp, #0x90]
000000000006c270	stp	x22, x21, [sp, #0xa0]
000000000006c274	stp	x20, x19, [sp, #0xb0]
000000000006c278	stp	x29, x30, [sp, #0xc0]
000000000006c27c	add	x29, sp, #0xc0
000000000006c280	mov	x21, x3
000000000006c284	mov	x19, x2
000000000006c288	mov	x20, x1
000000000006c28c	mov	x22, x0
000000000006c290	ldr	x8, [x0]
000000000006c294	ldr	x8, [x8, #0xf0]
000000000006c298	blr	x8
000000000006c29c	ldr	x2, [x22, #0x28]
000000000006c2a0	cmp	x2, x20
000000000006c2a4	b.eq	0x6c2b4
000000000006c2a8	ldr	x1, [x2], #0x8
000000000006c2ac	mov	x0, x20
000000000006c2b0	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
000000000006c2b4	ldr	x8, [x22]
000000000006c2b8	ldr	x8, [x8, #0xe8]
000000000006c2bc	mov	x0, x22
000000000006c2c0	blr	x8
000000000006c2c4	ldr	x2, [x22, #0x20]
000000000006c2c8	cmp	x2, x21
000000000006c2cc	b.eq	0x6c2dc
000000000006c2d0	ldr	x1, [x2], #0x8
000000000006c2d4	mov	x0, x21
000000000006c2d8	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
000000000006c2dc	ldr	x8, [x22]
000000000006c2e0	ldr	x8, [x8, #0xa0]
000000000006c2e4	mov	x0, x22
000000000006c2e8	blr	x8
000000000006c2ec	tbnz	w0, #0x0, 0x6c5e4
000000000006c2f0	sub	x8, x29, #0x58
000000000006c2f4	add	x8, x8, #0x8
000000000006c2f8	stp	xzr, xzr, [x29, #-0x50]
000000000006c2fc	stur	x8, [x29, #-0x58]
000000000006c300	add	x8, sp, #0x50
000000000006c304	add	x8, x8, #0x8
000000000006c308	stp	xzr, xzr, [sp, #0x58]
000000000006c30c	str	x8, [sp, #0x50]
000000000006c310	ldr	x8, [x22]
000000000006c314	ldr	x8, [x8, #0xf0]
000000000006c318	mov	x0, x22
000000000006c31c	blr	x8
000000000006c320	ldr	x23, [x22, #0x28]
000000000006c324	ldr	x25, [x23], #0x8
000000000006c328	cmp	x25, x23
000000000006c32c	b.eq	0x6c3d0
000000000006c330	add	x24, x21, #0x8
000000000006c334	ldr	x0, [x25, #0x20]
000000000006c338	bl	__ZNK6CDBond14IsHydrogenBondEv
000000000006c33c	cbz	w0, 0x6c398
000000000006c340	ldr	x8, [x25, #0x20]
000000000006c344	ldr	x9, [x8, #0xf8]
000000000006c348	str	x9, [sp, #0x38]
000000000006c34c	cbz	x9, 0x6c368
000000000006c350	add	x1, sp, #0x38
000000000006c354	mov	x0, x21
000000000006c358	bl	__ZNKSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000006c35c	cmp	x24, x0
000000000006c360	b.ne	0x6c398
000000000006c364	ldr	x8, [x25, #0x20]
000000000006c368	str	x8, [sp, #0x38]
000000000006c36c	sub	x0, x29, #0x58
000000000006c370	add	x1, sp, #0x38
000000000006c374	add	x2, sp, #0x38
000000000006c378	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000006c37c	ldr	x8, [x25, #0x20]
000000000006c380	ldr	x8, [x8, #0xf8]
000000000006c384	str	x8, [sp, #0x38]
000000000006c388	add	x0, sp, #0x50
000000000006c38c	add	x1, sp, #0x38
000000000006c390	add	x2, sp, #0x38
000000000006c394	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000006c398	ldr	x9, [x25, #0x8]
000000000006c39c	cbz	x9, 0x6c3b0
000000000006c3a0	mov	x8, x9
000000000006c3a4	ldr	x9, [x9]
000000000006c3a8	cbnz	x9, 0x6c3a0
000000000006c3ac	b	0x6c3c4
000000000006c3b0	ldr	x8, [x25, #0x10]
000000000006c3b4	ldr	x9, [x8]
000000000006c3b8	cmp	x9, x25
000000000006c3bc	mov	x25, x8
000000000006c3c0	b.ne	0x6c3b0
000000000006c3c4	mov	x25, x8
000000000006c3c8	cmp	x8, x23
000000000006c3cc	b.ne	0x6c334
000000000006c3d0	sub	x1, x29, #0x58
000000000006c3d4	mov	x0, x20
000000000006c3d8	bl	__ZN5CDSetI6CDBond16CDInstanceIDLessIS0_EE8SubtractERKS3_
000000000006c3dc	add	x1, sp, #0x50
000000000006c3e0	mov	x0, x21
000000000006c3e4	bl	__ZN5CDSetI6CDAtom16CDInstanceIDLessIS0_EE8SubtractERKS3_
000000000006c3e8	ldr	x8, [x20, #0x10]
000000000006c3ec	cbnz	x8, 0x6c3f8
000000000006c3f0	ldr	x8, [x21, #0x10]
000000000006c3f4	cbz	x8, 0x6c5cc
000000000006c3f8	add	x8, sp, #0x38
000000000006c3fc	stp	xzr, xzr, [sp, #0x40]
000000000006c400	add	x23, x8, #0x8
000000000006c404	str	x23, [sp, #0x38]
000000000006c408	add	x1, sp, #0x38
000000000006c40c	mov	x0, x20
000000000006c410	bl	__Z22AtomsAdjacentToBondSetPK11CDObjectSetI6CDBondEPS_I6CDAtomE
000000000006c414	add	x8, sp, #0x20
000000000006c418	add	x8, x8, #0x8
000000000006c41c	stp	xzr, xzr, [sp, #0x28]
000000000006c420	str	x8, [sp, #0x20]
000000000006c424	ldr	x26, [sp, #0x38]
000000000006c428	cmp	x26, x23
000000000006c42c	b.eq	0x6c4a4
000000000006c430	mov	w24, #0x1
000000000006c434	mov	w25, #0x2
000000000006c438	movk	w25, #0x3, lsl #16
000000000006c43c	ldr	x8, [x26, #0x20]
000000000006c440	ldr	w9, [x8, #0xf0]
000000000006c444	cmp	w9, #0x11
000000000006c448	lsl	w9, w24, w9
000000000006c44c	and	w9, w9, w25
000000000006c450	ccmp	w9, #0x0, #0x4, ls
000000000006c454	b.ne	0x6c46c
000000000006c458	str	x8, [sp, #0x8]
000000000006c45c	add	x0, sp, #0x20
000000000006c460	add	x1, sp, #0x8
000000000006c464	add	x2, sp, #0x8
000000000006c468	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000006c46c	ldr	x9, [x26, #0x8]
000000000006c470	cbz	x9, 0x6c484
000000000006c474	mov	x8, x9
000000000006c478	ldr	x9, [x9]
000000000006c47c	cbnz	x9, 0x6c474
000000000006c480	b	0x6c498
000000000006c484	ldr	x8, [x26, #0x10]
000000000006c488	ldr	x9, [x8]
000000000006c48c	cmp	x9, x26
000000000006c490	mov	x26, x8
000000000006c494	b.ne	0x6c484
000000000006c498	mov	x26, x8
000000000006c49c	cmp	x8, x23
000000000006c4a0	b.ne	0x6c43c
000000000006c4a4	add	x0, sp, #0x38
000000000006c4a8	add	x1, sp, #0x20
000000000006c4ac	bl	__ZN5CDSetI6CDAtom16CDInstanceIDLessIS0_EE8SubtractERKS3_
000000000006c4b0	add	x1, sp, #0x38
000000000006c4b4	mov	x0, x21
000000000006c4b8	bl	__ZN5CDSetI6CDAtom16CDInstanceIDLessIS0_EE5UnionERKS3_
000000000006c4bc	mov	x23, x20
000000000006c4c0	ldr	x1, [x23, #0x8]!
000000000006c4c4	mov	x0, x20
000000000006c4c8	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000006c4cc	str	x23, [x20]
000000000006c4d0	str	xzr, [x20, #0x10]
000000000006c4d4	str	xzr, [x23]
000000000006c4d8	ldr	x8, [x22]
000000000006c4dc	ldr	x8, [x8, #0x98]
000000000006c4e0	mov	x0, x22
000000000006c4e4	blr	x8
000000000006c4e8	mov	x22, x0
000000000006c4ec	add	x0, x0, #0x518
000000000006c4f0	ldr	x8, [x22, #0x518]
000000000006c4f4	ldr	x8, [x8, #0xe8]
000000000006c4f8	blr	x8
000000000006c4fc	ldr	x1, [x22, #0x538]
000000000006c500	add	x0, sp, #0x8
000000000006c504	bl	__ZNSt3__13setIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000006c508	ldr	x8, [sp, #0x18]
000000000006c50c	cbz	x8, 0x6c5a8
000000000006c510	add	x0, sp, #0x8
000000000006c514	mov	x1, x21
000000000006c518	bl	__ZN5CDSetI6CDAtom16CDInstanceIDLessIS0_EE8SubtractERKS3_
000000000006c51c	mov	x22, x19
000000000006c520	ldr	x1, [x22, #0x8]!
000000000006c524	mov	x0, x19
000000000006c528	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000006c52c	str	x22, [x19]
000000000006c530	str	xzr, [x19, #0x10]
000000000006c534	str	xzr, [x22]
000000000006c538	add	x0, sp, #0x8
000000000006c53c	mov	x1, x19
000000000006c540	bl	__Z22BondsAdjacentToAtomSetPK11CDObjectSetI6CDAtomEPS_I6CDBondE
000000000006c544	ldr	x1, [x20, #0x8]
000000000006c548	mov	x0, x20
000000000006c54c	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000006c550	stp	xzr, xzr, [x20, #0x8]
000000000006c554	str	x23, [x20]
000000000006c558	mov	x0, x21
000000000006c55c	mov	x1, x20
000000000006c560	bl	__Z22BondsAdjacentToAtomSetPK11CDObjectSetI6CDAtomEPS_I6CDBondE
000000000006c564	ldr	x9, [x19, #0x10]
000000000006c568	ldr	x8, [x20, #0x10]
000000000006c56c	cbz	x9, 0x6c590
000000000006c570	cbz	x8, 0x6c594
000000000006c574	mov	x0, x19
000000000006c578	mov	x1, x20
000000000006c57c	bl	__ZN5CDSetI6CDBond16CDInstanceIDLessIS0_EE12IntersectionERKS3_
000000000006c580	mov	x0, x20
000000000006c584	mov	x1, x19
000000000006c588	bl	__ZN5CDSetI6CDBond16CDInstanceIDLessIS0_EE8SubtractERKS3_
000000000006c58c	b	0x6c5a8
000000000006c590	cbnz	x8, 0x6c5a8
000000000006c594	ldr	x1, [x19, #0x8]
000000000006c598	mov	x0, x19
000000000006c59c	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000006c5a0	stp	xzr, xzr, [x19, #0x8]
000000000006c5a4	str	x22, [x19]
000000000006c5a8	ldr	x1, [sp, #0x10]
000000000006c5ac	add	x0, sp, #0x8
000000000006c5b0	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000006c5b4	ldr	x1, [sp, #0x28]
000000000006c5b8	add	x0, sp, #0x20
000000000006c5bc	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000006c5c0	ldr	x1, [sp, #0x40]
000000000006c5c4	add	x0, sp, #0x38
000000000006c5c8	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000006c5cc	ldr	x1, [sp, #0x58]
000000000006c5d0	add	x0, sp, #0x50
000000000006c5d4	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000006c5d8	ldur	x1, [x29, #-0x50]
000000000006c5dc	sub	x0, x29, #0x58
000000000006c5e0	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000006c5e4	ldp	x29, x30, [sp, #0xc0]
000000000006c5e8	ldp	x20, x19, [sp, #0xb0]
000000000006c5ec	ldp	x22, x21, [sp, #0xa0]
000000000006c5f0	ldp	x24, x23, [sp, #0x90]
000000000006c5f4	ldp	x26, x25, [sp, #0x80]
000000000006c5f8	add	sp, sp, #0xd0
000000000006c5fc	ret
000000000006c600	mov	x19, x0
000000000006c604	b	0x6c63c
000000000006c608	b	0x6c64c
000000000006c60c	b	0x6c62c
000000000006c610	mov	x19, x0
000000000006c614	ldr	x1, [sp, #0x10]
000000000006c618	add	x0, sp, #0x8
000000000006c61c	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000006c620	b	0x6c630
000000000006c624	b	0x6c64c
000000000006c628	b	0x6c62c
000000000006c62c	mov	x19, x0
000000000006c630	ldr	x1, [sp, #0x28]
000000000006c634	add	x0, sp, #0x20
000000000006c638	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000006c63c	ldr	x1, [sp, #0x40]
000000000006c640	add	x0, sp, #0x38
000000000006c644	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000006c648	b	0x6c650
; ... (truncated 9 instructions)
```

### `CdSelection::RefreshCachedTextItems() const`

- **符号原名**：`__ZNK11CdSelection22RefreshCachedTextItemsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：239 行

```asm
000000000007d5ec	sub	sp, sp, #0x50
000000000007d5f0	stp	x24, x23, [sp, #0x10]
000000000007d5f4	stp	x22, x21, [sp, #0x20]
000000000007d5f8	stp	x20, x19, [sp, #0x30]
000000000007d5fc	stp	x29, x30, [sp, #0x40]
000000000007d600	add	x29, sp, #0x40
000000000007d604	mov	x20, x0
000000000007d608	ldr	x8, [x20, #0x78]!
000000000007d60c	cbnz	x8, 0x7d990
000000000007d610	mov	x19, x0
000000000007d614	bl	__ZNK11CdSelection33RefreshCachedAllSelectableObjectsEv
000000000007d618	mov	x0, x20
000000000007d61c	bl	__Z14AllocateIfNullI11CDObjectSetI6CDTextEEvRNSt3__110unique_ptrIT_NS3_14default_deleteIS5_EEEE
000000000007d620	mov	x0, x19
000000000007d624	bl	__ZNK11CdSelection23RefreshCachedAtomLabelsEv
000000000007d628	ldr	x0, [x19, #0x78]
000000000007d62c	ldr	x1, [x19, #0xb0]
000000000007d630	bl	__ZN5CDSetI6CDText16CDInstanceIDLessIS0_EE5UnionERKS3_
000000000007d634	ldr	x8, [x19]
000000000007d638	ldr	x8, [x8, #0x108]
000000000007d63c	mov	x0, x19
000000000007d640	blr	x8
000000000007d644	ldr	x8, [x19, #0x80]
000000000007d648	ldr	x21, [x8], #0x8
000000000007d64c	cmp	x21, x8
000000000007d650	b.eq	0x7d6ac
000000000007d654	ldr	x0, [x20]
000000000007d658	ldr	x8, [x21, #0x20]
000000000007d65c	str	x8, [sp, #0x8]
000000000007d660	add	x1, sp, #0x8
000000000007d664	add	x2, sp, #0x8
000000000007d668	bl	__ZNSt3__16__treeIP6CDText16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000007d66c	ldr	x9, [x21, #0x8]
000000000007d670	cbz	x9, 0x7d684
000000000007d674	mov	x8, x9
000000000007d678	ldr	x9, [x9]
000000000007d67c	cbnz	x9, 0x7d674
000000000007d680	b	0x7d698
000000000007d684	ldr	x8, [x21, #0x10]
000000000007d688	ldr	x9, [x8]
000000000007d68c	cmp	x9, x21
000000000007d690	mov	x21, x8
000000000007d694	b.ne	0x7d684
000000000007d698	ldr	x9, [x19, #0x80]
000000000007d69c	add	x9, x9, #0x8
000000000007d6a0	mov	x21, x8
000000000007d6a4	cmp	x8, x9
000000000007d6a8	b.ne	0x7d654
000000000007d6ac	ldr	x8, [x19, #0x68]
000000000007d6b0	ldr	x23, [x8], #0x8
000000000007d6b4	cmp	x23, x8
000000000007d6b8	b.eq	0x7d748
000000000007d6bc	adrp	x21, 1558 ; 0x693000
000000000007d6c0	add	x21, x21, #0x818
000000000007d6c4	adrp	x22, 1540 ; 0x681000
000000000007d6c8	add	x22, x22, #0xf18
000000000007d6cc	ldr	x0, [x23, #0x20]
000000000007d6d0	cbz	x0, 0x7d708
000000000007d6d4	ldrb	w8, [x0, #0x38]
000000000007d6d8	cbnz	w8, 0x7d708
000000000007d6dc	mov	x1, x21
000000000007d6e0	mov	x2, x22
000000000007d6e4	mov	x3, #0x0
000000000007d6e8	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000007d6ec	cbz	x0, 0x7d708
000000000007d6f0	ldr	x8, [x20]
000000000007d6f4	str	x0, [sp, #0x8]
000000000007d6f8	add	x1, sp, #0x8
000000000007d6fc	add	x2, sp, #0x8
000000000007d700	mov	x0, x8
000000000007d704	bl	__ZNSt3__16__treeIP6CDText16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000007d708	ldr	x9, [x23, #0x8]
000000000007d70c	cbz	x9, 0x7d720
000000000007d710	mov	x8, x9
000000000007d714	ldr	x9, [x9]
000000000007d718	cbnz	x9, 0x7d710
000000000007d71c	b	0x7d734
000000000007d720	ldr	x8, [x23, #0x10]
000000000007d724	ldr	x9, [x8]
000000000007d728	cmp	x9, x23
000000000007d72c	mov	x23, x8
000000000007d730	b.ne	0x7d720
000000000007d734	ldr	x9, [x19, #0x68]
000000000007d738	add	x9, x9, #0x8
000000000007d73c	mov	x23, x8
000000000007d740	cmp	x8, x9
000000000007d744	b.ne	0x7d6cc
000000000007d748	mov	x0, x19
000000000007d74c	bl	__ZNK11CdSelection24RefreshCachedPlasmidMapsEv
000000000007d750	mov	x0, x19
000000000007d754	bl	__ZNK11CdSelection24RefreshCachedPlasmidMapsEv
000000000007d758	ldr	x8, [x19, #0x100]
000000000007d75c	ldr	x21, [x8]
000000000007d760	mov	x0, x19
000000000007d764	bl	__ZNK11CdSelection24RefreshCachedPlasmidMapsEv
000000000007d768	ldr	x8, [x19, #0x100]
000000000007d76c	add	x8, x8, #0x8
000000000007d770	cmp	x21, x8
000000000007d774	b.eq	0x7d86c
000000000007d778	ldr	x0, [x21, #0x20]
000000000007d77c	ldr	x8, [x0]
000000000007d780	ldr	x8, [x8, #0xd8]
000000000007d784	blr	x8
000000000007d788	ldr	x22, [x0]
000000000007d78c	ldr	x0, [x21, #0x20]
000000000007d790	ldr	x8, [x0]
000000000007d794	ldr	x8, [x8, #0xd8]
000000000007d798	blr	x8
000000000007d79c	add	x8, x0, #0x8
000000000007d7a0	cmp	x22, x8
000000000007d7a4	b.eq	0x7d824
000000000007d7a8	ldr	x0, [x21, #0x20]
000000000007d7ac	ldr	w1, [x22, #0x1c]
000000000007d7b0	bl	__ZNK12CDPlasmidMap9GetMarkerEi
000000000007d7b4	cbz	x0, 0x7d7d8
000000000007d7b8	ldrb	w8, [x0, #0x38]
000000000007d7bc	cbnz	w8, 0x7d7d8
000000000007d7c0	ldr	x8, [x20]
000000000007d7c4	str	x0, [sp, #0x8]
000000000007d7c8	add	x1, sp, #0x8
000000000007d7cc	add	x2, sp, #0x8
000000000007d7d0	mov	x0, x8
000000000007d7d4	bl	__ZNSt3__16__treeIP6CDText16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000007d7d8	ldr	x8, [x22, #0x8]
000000000007d7dc	cbz	x8, 0x7d7f0
000000000007d7e0	mov	x23, x8
000000000007d7e4	ldr	x8, [x8]
000000000007d7e8	cbnz	x8, 0x7d7e0
000000000007d7ec	b	0x7d804
000000000007d7f0	ldr	x23, [x22, #0x10]
000000000007d7f4	ldr	x8, [x23]
000000000007d7f8	cmp	x8, x22
000000000007d7fc	mov	x22, x23
000000000007d800	b.ne	0x7d7f0
000000000007d804	ldr	x0, [x21, #0x20]
000000000007d808	ldr	x8, [x0]
000000000007d80c	ldr	x8, [x8, #0xd8]
000000000007d810	blr	x8
000000000007d814	add	x8, x0, #0x8
000000000007d818	mov	x22, x23
000000000007d81c	cmp	x23, x8
000000000007d820	b.ne	0x7d7a8
000000000007d824	ldr	x8, [x21, #0x8]
000000000007d828	cbz	x8, 0x7d83c
000000000007d82c	mov	x22, x8
000000000007d830	ldr	x8, [x8]
000000000007d834	cbnz	x8, 0x7d82c
000000000007d838	b	0x7d850
000000000007d83c	ldr	x22, [x21, #0x10]
000000000007d840	ldr	x8, [x22]
000000000007d844	cmp	x8, x21
000000000007d848	mov	x21, x22
000000000007d84c	b.ne	0x7d83c
000000000007d850	mov	x0, x19
000000000007d854	bl	__ZNK11CdSelection24RefreshCachedPlasmidMapsEv
000000000007d858	ldr	x8, [x19, #0x100]
000000000007d85c	add	x8, x8, #0x8
000000000007d860	mov	x21, x22
000000000007d864	cmp	x22, x8
000000000007d868	b.ne	0x7d778
000000000007d86c	mov	x0, x19
000000000007d870	bl	__ZNK11CdSelection22RefreshCachedGEPPlatesEv
000000000007d874	mov	x0, x19
000000000007d878	bl	__ZNK11CdSelection22RefreshCachedGEPPlatesEv
000000000007d87c	ldr	x8, [x19, #0xe0]
000000000007d880	ldr	x21, [x8]
000000000007d884	mov	x0, x19
000000000007d888	bl	__ZNK11CdSelection22RefreshCachedGEPPlatesEv
000000000007d88c	ldr	x8, [x19, #0xe0]
000000000007d890	add	x8, x8, #0x8
000000000007d894	cmp	x21, x8
000000000007d898	b.eq	0x7d990
000000000007d89c	ldr	x0, [x21, #0x20]
000000000007d8a0	ldr	x8, [x0]
000000000007d8a4	ldr	x8, [x8, #0xd8]
000000000007d8a8	blr	x8
000000000007d8ac	ldr	x22, [x0]
000000000007d8b0	ldr	x0, [x21, #0x20]
000000000007d8b4	ldr	x8, [x0]
000000000007d8b8	ldr	x8, [x8, #0xd8]
000000000007d8bc	blr	x8
000000000007d8c0	add	x8, x0, #0x8
000000000007d8c4	cmp	x22, x8
000000000007d8c8	b.eq	0x7d948
000000000007d8cc	ldr	x0, [x21, #0x20]
000000000007d8d0	ldr	w1, [x22, #0x1c]
000000000007d8d4	ldr	x8, [x0]
000000000007d8d8	ldr	x8, [x8, #0x598]
000000000007d8dc	blr	x8
000000000007d8e0	cbz	x0, 0x7d8fc
000000000007d8e4	ldr	x8, [x20]
000000000007d8e8	str	x0, [sp, #0x8]
000000000007d8ec	add	x1, sp, #0x8
000000000007d8f0	add	x2, sp, #0x8
000000000007d8f4	mov	x0, x8
000000000007d8f8	bl	__ZNSt3__16__treeIP6CDText16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000007d8fc	ldr	x8, [x22, #0x8]
000000000007d900	cbz	x8, 0x7d914
000000000007d904	mov	x23, x8
000000000007d908	ldr	x8, [x8]
000000000007d90c	cbnz	x8, 0x7d904
000000000007d910	b	0x7d928
000000000007d914	ldr	x23, [x22, #0x10]
000000000007d918	ldr	x8, [x23]
000000000007d91c	cmp	x8, x22
000000000007d920	mov	x22, x23
000000000007d924	b.ne	0x7d914
000000000007d928	ldr	x0, [x21, #0x20]
000000000007d92c	ldr	x8, [x0]
000000000007d930	ldr	x8, [x8, #0xd8]
000000000007d934	blr	x8
000000000007d938	add	x8, x0, #0x8
000000000007d93c	mov	x22, x23
000000000007d940	cmp	x23, x8
000000000007d944	b.ne	0x7d8cc
000000000007d948	ldr	x8, [x21, #0x8]
000000000007d94c	cbz	x8, 0x7d960
000000000007d950	mov	x22, x8
000000000007d954	ldr	x8, [x8]
000000000007d958	cbnz	x8, 0x7d950
000000000007d95c	b	0x7d974
000000000007d960	ldr	x22, [x21, #0x10]
000000000007d964	ldr	x8, [x22]
000000000007d968	cmp	x8, x21
000000000007d96c	mov	x21, x22
000000000007d970	b.ne	0x7d960
000000000007d974	mov	x0, x19
000000000007d978	bl	__ZNK11CdSelection22RefreshCachedGEPPlatesEv
000000000007d97c	ldr	x8, [x19, #0xe0]
000000000007d980	add	x8, x8, #0x8
000000000007d984	mov	x21, x22
000000000007d988	cmp	x22, x8
000000000007d98c	b.ne	0x7d89c
000000000007d990	ldp	x29, x30, [sp, #0x40]
000000000007d994	ldp	x20, x19, [sp, #0x30]
000000000007d998	ldp	x22, x21, [sp, #0x20]
000000000007d99c	ldp	x24, x23, [sp, #0x10]
000000000007d9a0	add	sp, sp, #0x50
000000000007d9a4	ret
```

### `CdSelection::GetFileFormat(FinderFileType, short*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK11CdSelection13GetFileFormatE14FinderFileTypePsRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：233 行

```asm
00000000000808a0	sub	sp, sp, #0x1c0
00000000000808a4	stp	x28, x27, [sp, #0x170]
00000000000808a8	stp	x24, x23, [sp, #0x180]
00000000000808ac	stp	x22, x21, [sp, #0x190]
00000000000808b0	stp	x20, x19, [sp, #0x1a0]
00000000000808b4	stp	x29, x30, [sp, #0x1b0]
00000000000808b8	add	x29, sp, #0x1b0
00000000000808bc	mov	x23, x3
00000000000808c0	mov	x19, x2
00000000000808c4	mov	x20, x1
00000000000808c8	mov	x22, x0
00000000000808cc	stur	w1, [x29, #-0x54]
00000000000808d0	add	x24, x0, #0x1c8
00000000000808d4	ldr	x9, [x0, #0x1c8]
00000000000808d8	cbz	x9, 0x80910
00000000000808dc	mov	x8, x24
00000000000808e0	ldr	w10, [x9, #0x20]
00000000000808e4	add	x11, x9, #0x8
00000000000808e8	cmp	w10, w20
00000000000808ec	csel	x10, x11, x9, lt
00000000000808f0	csel	x8, x8, x9, lt
00000000000808f4	ldr	x9, [x10]
00000000000808f8	cbnz	x9, 0x808e0
00000000000808fc	cmp	x8, x24
0000000000080900	b.eq	0x80910
0000000000080904	ldr	w9, [x8, #0x20]
0000000000080908	cmp	w9, w20
000000000008090c	b.le	0x80a2c
0000000000080910	add	x21, x22, #0x1c0
0000000000080914	mov	w8, #0x4d53
0000000000080918	movk	w8, #0x4348, lsl #16
000000000008091c	cmp	w20, w8
0000000000080920	b.ne	0x809b8
0000000000080924	strb	wzr, [x22, #0x9]
0000000000080928	add	x20, sp, #0x50
000000000008092c	add	x0, sp, #0x50
0000000000080930	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
0000000000080934	mov	x0, x22
0000000000080938	bl	__ZNK11CdSelection20GetCDXDocumentObjectEv
000000000008093c	adrp	x8, 1530 ; 0x67a000
0000000000080940	ldr	x8, [x8, #0xa00] ; literal pool symbol address: __ZTV10CDXostream
0000000000080944	add	x8, x8, #0x10
0000000000080948	stp	x8, x20, [sp]
000000000008094c	mov	x1, sp
0000000000080950	bl	0x57331c ; symbol stub for: __Z20CDXWriteDocToStoragePK11CDXDocumentR11CDXDataSink
0000000000080954	add	x8, sp, #0x50
0000000000080958	add	x0, x8, #0x8
000000000008095c	add	x8, sp, #0x18
0000000000080960	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
0000000000080964	sub	x8, x29, #0x54
0000000000080968	stur	x8, [x29, #-0x48]
000000000008096c	adrp	x2, 1530 ; 0x67a000
0000000000080970	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000080974	sub	x1, x29, #0x54
0000000000080978	sub	x3, x29, #0x48
000000000008097c	sub	x4, x29, #0x50
0000000000080980	mov	x0, x21
0000000000080984	bl	__ZNSt3__16__treeINS_12__value_typeI14FinderFileTypeNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIS2_S9_NS_4lessIS2_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
0000000000080988	add	x21, x0, #0x28
000000000008098c	ldrsb	w8, [x0, #0x3f]
0000000000080990	tbz	w8, #0x1f, 0x8099c
0000000000080994	ldr	x0, [x21]
0000000000080998	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008099c	mov	w20, #0x0
00000000000809a0	ldur	q0, [sp, #0x18]
00000000000809a4	str	q0, [x21]
00000000000809a8	ldr	x8, [sp, #0x28]
00000000000809ac	str	x8, [x21, #0x10]
00000000000809b0	strb	wzr, [x22, #0x9]
00000000000809b4	b	0x80aa0
00000000000809b8	add	x0, sp, #0x50
00000000000809bc	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000000809c0	add	x0, sp, #0x18
00000000000809c4	bl	__ZN12FileExporter13ExportOptionsC1Ev
00000000000809c8	add	x0, sp, #0x18
00000000000809cc	mov	x1, x23
00000000000809d0	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000000809d4	add	x2, sp, #0x50
00000000000809d8	add	x4, sp, #0x18
00000000000809dc	mov	x0, x20
00000000000809e0	mov	x1, x22
00000000000809e4	mov	w3, #0x0
00000000000809e8	bl	__Z9ConvertTo14FinderFileTypeRK11CdSelectionPNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEEiRKN12FileExporter13ExportOptionsE
00000000000809ec	mov	x20, x0
00000000000809f0	cbz	w0, 0x80a34
00000000000809f4	sub	x8, x29, #0x54
00000000000809f8	str	x8, [sp]
00000000000809fc	adrp	x2, 1530 ; 0x67a000
0000000000080a00	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000080a04	sub	x1, x29, #0x54
0000000000080a08	mov	x3, sp
0000000000080a0c	sub	x4, x29, #0x48
0000000000080a10	mov	x0, x21
0000000000080a14	bl	__ZNSt3__16__treeINS_12__value_typeI14FinderFileTypeNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIS2_S9_NS_4lessIS2_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
0000000000080a18	add	x0, x0, #0x28
0000000000080a1c	adrp	x1, 1428 ; 0x614000
0000000000080a20	add	x1, x1, #0xcff ; literal pool for: ""
0000000000080a24	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000080a28	b	0x80a90
0000000000080a2c	mov	w20, #0x0
0000000000080a30	b	0x80b40
0000000000080a34	add	x8, sp, #0x50
0000000000080a38	add	x0, x8, #0x8
0000000000080a3c	mov	x8, sp
0000000000080a40	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
0000000000080a44	sub	x8, x29, #0x54
0000000000080a48	stur	x8, [x29, #-0x48]
0000000000080a4c	adrp	x2, 1530 ; 0x67a000
0000000000080a50	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000080a54	sub	x1, x29, #0x54
0000000000080a58	sub	x3, x29, #0x48
0000000000080a5c	sub	x4, x29, #0x50
0000000000080a60	mov	x0, x21
0000000000080a64	bl	__ZNSt3__16__treeINS_12__value_typeI14FinderFileTypeNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIS2_S9_NS_4lessIS2_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
0000000000080a68	add	x21, x0, #0x28
0000000000080a6c	ldrsb	w8, [x0, #0x3f]
0000000000080a70	tbz	w8, #0x1f, 0x80a7c
0000000000080a74	ldr	x0, [x21]
0000000000080a78	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000080a7c	ldr	q0, [sp]
0000000000080a80	str	q0, [x21]
0000000000080a84	ldr	x8, [sp, #0x10]
0000000000080a88	str	x8, [x21, #0x10]
0000000000080a8c	strb	wzr, [x22, #0x9]
0000000000080a90	ldrsb	w8, [sp, #0x2f]
0000000000080a94	tbz	w8, #0x1f, 0x80aa0
0000000000080a98	ldr	x0, [sp, #0x18]
0000000000080a9c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000080aa0	adrp	x22, 1530 ; 0x67a000
0000000000080aa4	ldr	x22, [x22, #0x9f0] ; literal pool symbol address: __ZTTNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
0000000000080aa8	ldr	x8, [x22]
0000000000080aac	str	x8, [sp, #0x50]
0000000000080ab0	ldr	x9, [x22, #0x18]
0000000000080ab4	ldur	x8, [x8, #-0x18]
0000000000080ab8	add	x23, sp, #0x50
0000000000080abc	str	x9, [x23, x8]
0000000000080ac0	add	x21, x23, #0x8
0000000000080ac4	adrp	x8, 1530 ; 0x67a000
0000000000080ac8	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
0000000000080acc	add	x8, x8, #0x10
0000000000080ad0	str	x8, [sp, #0x58]
0000000000080ad4	ldrsb	w8, [sp, #0xaf]
0000000000080ad8	tbz	w8, #0x1f, 0x80ae4
0000000000080adc	ldr	x0, [sp, #0x98]
0000000000080ae0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000080ae4	mov	x0, x21
0000000000080ae8	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
0000000000080aec	add	x1, x22, #0x8
0000000000080af0	add	x0, sp, #0x50
0000000000080af4	bl	0x57568c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
0000000000080af8	add	x0, x23, #0x70
0000000000080afc	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
0000000000080b00	ldr	x10, [x24]
0000000000080b04	cbz	x10, 0x80b44
0000000000080b08	ldur	w9, [x29, #-0x54]
0000000000080b0c	mov	x8, x24
0000000000080b10	ldr	w11, [x10, #0x20]
0000000000080b14	add	x12, x10, #0x8
0000000000080b18	cmp	w11, w9
0000000000080b1c	csel	x11, x12, x10, lt
0000000000080b20	csel	x8, x8, x10, lt
0000000000080b24	ldr	x10, [x11]
0000000000080b28	cbnz	x10, 0x80b10
0000000000080b2c	cmp	x8, x24
0000000000080b30	b.eq	0x80b44
0000000000080b34	ldr	w10, [x8, #0x20]
0000000000080b38	cmp	w9, w10
0000000000080b3c	b.lt	0x80b44
0000000000080b40	mov	x24, x8
0000000000080b44	cbz	x19, 0x80b4c
0000000000080b48	strh	w20, [x19]
0000000000080b4c	add	x0, x24, #0x28
0000000000080b50	ldp	x29, x30, [sp, #0x1b0]
0000000000080b54	ldp	x20, x19, [sp, #0x1a0]
0000000000080b58	ldp	x22, x21, [sp, #0x190]
0000000000080b5c	ldp	x24, x23, [sp, #0x180]
0000000000080b60	ldp	x28, x27, [sp, #0x170]
0000000000080b64	add	sp, sp, #0x1c0
0000000000080b68	ret
0000000000080b6c	mov	x20, x0
0000000000080b70	ldrsb	w8, [sp, #0x17]
0000000000080b74	tbz	w8, #0x1f, 0x80c24
0000000000080b78	ldr	x0, [sp]
0000000000080b7c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000080b80	b	0x80c24
0000000000080b84	b	0x80c20
0000000000080b88	mov	x22, x1
0000000000080b8c	mov	x20, x0
0000000000080b90	ldrsb	w8, [sp, #0x2f]
0000000000080b94	tbz	w8, #0x1f, 0x80bbc
0000000000080b98	ldr	x0, [sp, #0x18]
0000000000080b9c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000080ba0	b	0x80bbc
0000000000080ba4	b	0x80bb4
0000000000080ba8	b	0x80bb4
0000000000080bac	mov	x20, x0
0000000000080bb0	b	0x80c34
0000000000080bb4	mov	x22, x1
0000000000080bb8	mov	x20, x0
0000000000080bbc	cmp	w22, #0x1
0000000000080bc0	b.ne	0x80c34
0000000000080bc4	mov	x0, x20
0000000000080bc8	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
0000000000080bcc	sub	x8, x29, #0x54
0000000000080bd0	str	x8, [sp, #0x18]
0000000000080bd4	adrp	x2, 1530 ; 0x67a000
0000000000080bd8	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000080bdc	sub	x1, x29, #0x54
0000000000080be0	add	x3, sp, #0x18
0000000000080be4	mov	x4, sp
0000000000080be8	mov	x0, x21
0000000000080bec	bl	__ZNSt3__16__treeINS_12__value_typeI14FinderFileTypeNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIS2_S9_NS_4lessIS2_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
0000000000080bf0	add	x0, x0, #0x28
0000000000080bf4	adrp	x1, 1428 ; 0x614000
0000000000080bf8	add	x1, x1, #0xcff ; literal pool for: ""
0000000000080bfc	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000080c00	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
0000000000080c04	mov	w20, #0xffce
0000000000080c08	b	0x80aa0
0000000000080c0c	b	0x80bac
0000000000080c10	mov	x20, x0
0000000000080c14	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
0000000000080c18	b	0x80c34
0000000000080c1c	bl	___clang_call_terminate
0000000000080c20	mov	x20, x0
0000000000080c24	ldrsb	w8, [sp, #0x2f]
0000000000080c28	tbz	w8, #0x1f, 0x80c34
0000000000080c2c	ldr	x0, [sp, #0x18]
0000000000080c30	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000080c34	add	x0, sp, #0x50
0000000000080c38	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
0000000000080c3c	mov	x0, x20
0000000000080c40	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdSelection::~CdSelection()`

- **符号原名**：`__ZN11CdSelectionD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：211 行

```asm
000000000007a13c	stp	x20, x19, [sp, #-0x20]!
000000000007a140	stp	x29, x30, [sp, #0x10]
000000000007a144	add	x29, sp, #0x10
000000000007a148	mov	x19, x0
000000000007a14c	adrp	x8, 1540 ; 0x67e000
000000000007a150	add	x8, x8, #0xee0
000000000007a154	str	x8, [x0]
000000000007a158	bl	__ZNK11CdSelection10InvalidateEv
000000000007a15c	add	x0, x19, #0x210
000000000007a160	bl	__ZN5boost6detail12shared_countD2Ev
000000000007a164	ldr	x0, [x19, #0x1f0]
000000000007a168	str	xzr, [x19, #0x1f0]
000000000007a16c	cbz	x0, 0x7a17c
000000000007a170	ldr	x8, [x0]
000000000007a174	ldr	x8, [x8, #0x8]
000000000007a178	blr	x8
000000000007a17c	ldr	x0, [x19, #0x1e8]
000000000007a180	str	xzr, [x19, #0x1e8]
000000000007a184	cbz	x0, 0x7a194
000000000007a188	ldr	x8, [x0]
000000000007a18c	ldr	x8, [x8, #0x8]
000000000007a190	blr	x8
000000000007a194	ldr	x0, [x19, #0x1e0]
000000000007a198	str	xzr, [x19, #0x1e0]
000000000007a19c	cbz	x0, 0x7a1ac
000000000007a1a0	ldr	x8, [x0]
000000000007a1a4	ldr	x8, [x8, #0x8]
000000000007a1a8	blr	x8
000000000007a1ac	ldr	x1, [x19, #0x1d8]
000000000007a1b0	str	xzr, [x19, #0x1d8]
000000000007a1b4	cbz	x1, 0x7a1c0
000000000007a1b8	add	x0, x19, #0x1d8
000000000007a1bc	bl	__ZNKSt3__114default_deleteI20DerivedAtomBondTableEclB8ue170006EPS1_
000000000007a1c0	add	x0, x19, #0x1c0
000000000007a1c4	ldr	x1, [x19, #0x1c8]
000000000007a1c8	bl	__ZNSt3__16__treeINS_12__value_typeI14FinderFileTypeNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIS2_S9_NS_4lessIS2_EELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
000000000007a1cc	ldr	x1, [x19, #0x1b8]
000000000007a1d0	str	xzr, [x19, #0x1b8]
000000000007a1d4	cbz	x1, 0x7a1e0
000000000007a1d8	add	x0, x19, #0x1b8
000000000007a1dc	bl	__ZNKSt3__114default_deleteINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEclB8ue170006EPS6_
000000000007a1e0	ldr	x0, [x19, #0x1b0]
000000000007a1e4	str	xzr, [x19, #0x1b0]
000000000007a1e8	cbz	x0, 0x7a1f8
000000000007a1ec	ldr	x8, [x0]
000000000007a1f0	ldr	x8, [x8, #0x48]
000000000007a1f4	blr	x8
000000000007a1f8	add	x0, x19, #0x1a8
000000000007a1fc	mov	x1, #0x0
000000000007a200	bl	__ZNSt3__110unique_ptrINS_3setI19FontFamilyVariationNS_4lessIS2_EENS_9allocatorIS2_EEEENS_14default_deleteIS7_EEE5resetB8ue170006EPS7_
000000000007a204	add	x0, x19, #0x1a0
000000000007a208	mov	x1, #0x0
000000000007a20c	bl	__ZNSt3__110unique_ptrINS_3mapIP6CDBondP8CDObjectNS_4lessIS3_EENS_9allocatorINS_4pairIKS3_S5_EEEEEENS_14default_deleteISD_EEE5resetB8ue170006EPSD_
000000000007a210	add	x0, x19, #0x198
000000000007a214	mov	x1, #0x0
000000000007a218	bl	__ZNSt3__110unique_ptrINS_3mapIP8CDObjectS3_NS_4lessIS3_EENS_9allocatorINS_4pairIKS3_S3_EEEEEENS_14default_deleteISB_EEE5resetB8ue170006EPSB_
000000000007a21c	ldr	x0, [x19, #0x190]
000000000007a220	str	xzr, [x19, #0x190]
000000000007a224	cbz	x0, 0x7a234
000000000007a228	ldr	x8, [x0]
000000000007a22c	ldr	x8, [x8, #0x8]
000000000007a230	blr	x8
000000000007a234	add	x0, x19, #0x188
000000000007a238	mov	x1, #0x0
000000000007a23c	bl	__ZNSt3__110unique_ptrI11CDObjectSetI8CDObjectENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a240	add	x0, x19, #0x180
000000000007a244	mov	x1, #0x0
000000000007a248	bl	__ZNSt3__110unique_ptrI11CDObjectSetI6CDBondENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a24c	add	x0, x19, #0x178
000000000007a250	mov	x1, #0x0
000000000007a254	bl	__ZNSt3__110unique_ptrI14RxnInterpreterNS_14default_deleteIS1_EEE5resetB8ue170006EPS1_
000000000007a258	add	x0, x19, #0x170
000000000007a25c	mov	x1, #0x0
000000000007a260	bl	__ZNSt3__110unique_ptrI15BracketAnalyzerNS_14default_deleteIS1_EEE5resetB8ue170006EPS1_
000000000007a264	ldr	x0, [x19, #0x168]
000000000007a268	str	xzr, [x19, #0x168]
000000000007a26c	cbz	x0, 0x7a27c
000000000007a270	ldr	x8, [x0]
000000000007a274	ldr	x8, [x8, #0x8]
000000000007a278	blr	x8
000000000007a27c	ldr	x0, [x19, #0x160]
000000000007a280	str	xzr, [x19, #0x160]
000000000007a284	cbz	x0, 0x7a294
000000000007a288	ldr	x8, [x0]
000000000007a28c	ldr	x8, [x8, #0x8]
000000000007a290	blr	x8
000000000007a294	ldr	x0, [x19, #0x138]
000000000007a298	str	xzr, [x19, #0x138]
000000000007a29c	cbz	x0, 0x7a2a4
000000000007a2a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000007a2a4	ldr	x0, [x19, #0x130]
000000000007a2a8	str	xzr, [x19, #0x130]
000000000007a2ac	cbz	x0, 0x7a2b4
000000000007a2b0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000007a2b4	ldr	x0, [x19, #0x128]
000000000007a2b8	str	xzr, [x19, #0x128]
000000000007a2bc	cbz	x0, 0x7a2c4
000000000007a2c0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000007a2c4	ldr	x0, [x19, #0x120]
000000000007a2c8	str	xzr, [x19, #0x120]
000000000007a2cc	cbz	x0, 0x7a2d4
000000000007a2d0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000007a2d4	ldr	x0, [x19, #0x118]
000000000007a2d8	str	xzr, [x19, #0x118]
000000000007a2dc	cbz	x0, 0x7a2e4
000000000007a2e0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000007a2e4	ldr	x1, [x19, #0x110]
000000000007a2e8	str	xzr, [x19, #0x110]
000000000007a2ec	cbz	x1, 0x7a2f8
000000000007a2f0	add	x0, x19, #0x110
000000000007a2f4	bl	__ZNKSt3__114default_deleteINS_6vectorIP16CMultiCenterNodeNS_9allocatorIS3_EEEEEclB8ue170006EPS6_
000000000007a2f8	add	x0, x19, #0x108
000000000007a2fc	mov	x1, #0x0
000000000007a300	bl	__ZNSt3__110unique_ptrI11CDObjectSetI8CDRLogicENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a304	add	x0, x19, #0x100
000000000007a308	mov	x1, #0x0
000000000007a30c	bl	__ZNSt3__110unique_ptrI11CDObjectSetI12CDPlasmidMapENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a310	add	x0, x19, #0xf8
000000000007a314	mov	x1, #0x0
000000000007a318	bl	__ZNSt3__110unique_ptrI11CDObjectSetI19CDStoichiometryGridENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a31c	add	x0, x19, #0xf0
000000000007a320	mov	x1, #0x0
000000000007a324	bl	__ZNSt3__110unique_ptrINS_3mapIP10CDFragment11CDObjectSetI8CDObjectENS_4lessIS3_EENS_9allocatorINS_4pairIKS3_S6_EEEEEENS_14default_deleteISE_EEE5resetB8ue170006EPSE_
000000000007a328	add	x0, x19, #0xe8
000000000007a32c	mov	x1, #0x0
000000000007a330	bl	__ZNSt3__110unique_ptrINS_3setIP18CDChemicalPropertyNS_4lessIS3_EENS_9allocatorIS3_EEEENS_14default_deleteIS8_EEE5resetB8ue170006EPS8_
000000000007a334	add	x0, x19, #0xe0
000000000007a338	mov	x1, #0x0
000000000007a33c	bl	__ZNSt3__110unique_ptrI11CDObjectSetI10CDGEPPlateENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a340	add	x0, x19, #0xd8
000000000007a344	mov	x1, #0x0
000000000007a348	bl	__ZNSt3__110unique_ptrI11CDObjectSetI10CDTLCPlateENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a34c	add	x0, x19, #0xd0
000000000007a350	mov	x1, #0x0
000000000007a354	bl	__ZNSt3__110unique_ptrI11CDObjectSetI12CDConstraintENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a358	add	x0, x19, #0xc8
000000000007a35c	mov	x1, #0x0
000000000007a360	bl	__ZNSt3__110unique_ptrI11CDObjectSetI10CDGeometryENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a364	add	x0, x19, #0xc0
000000000007a368	mov	x1, #0x0
000000000007a36c	bl	__ZNSt3__110unique_ptrI11CDObjectSetI10CDAltGroupENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a370	add	x0, x19, #0xb8
000000000007a374	mov	x1, #0x0
000000000007a378	bl	__ZNSt3__110unique_ptrI11CDObjectSetI6CDAtomENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a37c	add	x0, x19, #0xb0
000000000007a380	mov	x1, #0x0
000000000007a384	bl	__ZNSt3__110unique_ptrI11CDObjectSetI6CDTextENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a388	add	x0, x19, #0xa8
000000000007a38c	mov	x1, #0x0
000000000007a390	bl	__ZNSt3__110unique_ptrI11CDObjectSetI10CDFragmentENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a394	add	x0, x19, #0xa0
000000000007a398	mov	x1, #0x0
000000000007a39c	bl	__ZNSt3__110unique_ptrI11CDObjectSetI10CDFragmentENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a3a0	add	x0, x19, #0x98
000000000007a3a4	mov	x1, #0x0
000000000007a3a8	bl	__ZNSt3__110unique_ptrI11CDObjectSetI16CDGroupLikeThingENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a3ac	add	x0, x19, #0x90
000000000007a3b0	mov	x1, #0x0
000000000007a3b4	bl	__ZNSt3__110unique_ptrI11CDObjectSetI7CDTableENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a3b8	add	x0, x19, #0x88
000000000007a3bc	mov	x1, #0x0
000000000007a3c0	bl	__ZNSt3__110unique_ptrI11CDObjectSetI15CDPictLikeThingENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a3c4	add	x0, x19, #0x80
000000000007a3c8	mov	x1, #0x0
000000000007a3cc	bl	__ZNSt3__110unique_ptrI11CDObjectSetI11CDObjectTagENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a3d0	add	x0, x19, #0x78
000000000007a3d4	mov	x1, #0x0
000000000007a3d8	bl	__ZNSt3__110unique_ptrI11CDObjectSetI6CDTextENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a3dc	add	x0, x19, #0x70
000000000007a3e0	mov	x1, #0x0
000000000007a3e4	bl	__ZNSt3__110unique_ptrI11CDObjectSetI6CDTextENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a3e8	add	x0, x19, #0x68
000000000007a3ec	mov	x1, #0x0
000000000007a3f0	bl	__ZNSt3__110unique_ptrI11CDObjectSetI8CDObjectENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a3f4	add	x0, x19, #0x60
000000000007a3f8	mov	x1, #0x0
000000000007a3fc	bl	__ZNSt3__110unique_ptrINS_3setIP8CDObject6CDlessNS_9allocatorIS3_EEEENS_14default_deleteIS7_EEE5resetB8ue170006EPS7_
000000000007a400	add	x0, x19, #0x58
000000000007a404	mov	x1, #0x0
000000000007a408	bl	__ZNSt3__110unique_ptrI11CDObjectSetI8CDObjectENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a40c	add	x0, x19, #0x50
000000000007a410	mov	x1, #0x0
000000000007a414	bl	__ZNSt3__110unique_ptrI11CDObjectSetI8CDSplineENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a418	add	x0, x19, #0x48
000000000007a41c	mov	x1, #0x0
000000000007a420	bl	__ZNSt3__110unique_ptrI11CDObjectSetI8CDSymbolENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a424	add	x0, x19, #0x40
000000000007a428	mov	x1, #0x0
000000000007a42c	bl	__ZNSt3__110unique_ptrI11CDObjectSetI9CDGraphicENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a430	add	x0, x19, #0x38
000000000007a434	mov	x1, #0x0
000000000007a438	bl	__ZNSt3__110unique_ptrI11CDObjectSetI9CDBracketENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a43c	add	x0, x19, #0x30
000000000007a440	mov	x1, #0x0
000000000007a444	bl	__ZNSt3__110unique_ptrI11CDObjectSetI7CDArrowENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a448	add	x0, x19, #0x28
000000000007a44c	mov	x1, #0x0
000000000007a450	bl	__ZNSt3__110unique_ptrI11CDObjectSetI6CDBondENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a454	add	x0, x19, #0x20
000000000007a458	mov	x1, #0x0
000000000007a45c	bl	__ZNSt3__110unique_ptrI11CDObjectSetI6CDAtomENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a460	mov	x0, x19
000000000007a464	ldr	x1, [x0, #0x18]!
000000000007a468	str	xzr, [x0]
000000000007a46c	cbz	x1, 0x7a474
000000000007a470	bl	__ZNKSt3__114default_deleteINS_6vectorIP4PageNS_9allocatorIS3_EEEEEclB8ue170006EPS6_
000000000007a474	mov	x0, x19
000000000007a478	ldp	x29, x30, [sp, #0x10]
000000000007a47c	ldp	x20, x19, [sp], #0x20
000000000007a480	ret
000000000007a484	bl	___clang_call_terminate
```

### `CdSelection::GetCcMolecule(DerivedAtomBondTable*) const`

- **符号原名**：`__ZNK11CdSelection13GetCcMoleculeEP20DerivedAtomBondTable`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：208 行

```asm
0000000000080cc0	sub	sp, sp, #0x140
0000000000080cc4	stp	x24, x23, [sp, #0x100]
0000000000080cc8	stp	x22, x21, [sp, #0x110]
0000000000080ccc	stp	x20, x19, [sp, #0x120]
0000000000080cd0	stp	x29, x30, [sp, #0x130]
0000000000080cd4	add	x29, sp, #0x130
0000000000080cd8	mov	x19, x0
0000000000080cdc	ldr	x8, [x0, #0x1e0]
0000000000080ce0	cbnz	x8, 0x80f54
0000000000080ce4	mov	x21, x1
0000000000080ce8	mov	w0, #0x118
0000000000080cec	bl	0x5759bc ; symbol stub for: __Znwm
0000000000080cf0	mov	x20, x0
0000000000080cf4	bl	0x573574 ; symbol stub for: __ZN10ccMoleculeC1Ev
0000000000080cf8	mov	x0, x19
0000000000080cfc	bl	__ZNK11CdSelection21RefreshCachedBracketsEv
0000000000080d00	ldr	x8, [x19, #0x38]
0000000000080d04	ldr	x8, [x8, #0x10]
0000000000080d08	cbz	x8, 0x80d5c
0000000000080d0c	mov	x0, x19
0000000000080d10	bl	__ZNK11CdSelection20GetCDXDocumentObjectEv
0000000000080d14	mov	x1, x0
0000000000080d18	mov	x0, sp
0000000000080d1c	bl	0x573a0c ; symbol stub for: __ZN15LineNotationMolC1EPK9CDXObject
0000000000080d20	mov	x0, sp
0000000000080d24	mov	x1, #0x0
0000000000080d28	mov	x2, #0x0
0000000000080d2c	mov	w3, #0x0
0000000000080d30	mov	w4, #0x0
0000000000080d34	bl	0x574c54 ; symbol stub for: __ZNK15LineNotationMol13GetCCMoleculeEPiS0_bb
0000000000080d38	cbz	x0, 0x80ee4
0000000000080d3c	adrp	x1, 1530 ; 0x67a000
0000000000080d40	ldr	x1, [x1, #0x870] ; literal pool symbol address: __ZTI20ccMoleculeOrReaction
0000000000080d44	adrp	x2, 1530 ; 0x67a000
0000000000080d48	ldr	x2, [x2, #0x728] ; literal pool symbol address: __ZTI10ccMolecule
0000000000080d4c	mov	x3, #0x0
0000000000080d50	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000080d54	mov	x21, x0
0000000000080d58	b	0x80ee8
0000000000080d5c	mov	x0, x19
0000000000080d60	bl	__ZNK11CdSelection23GetDerivedAtomBondTableEv
0000000000080d64	mov	x22, x0
0000000000080d68	stp	xzr, xzr, [sp]
0000000000080d6c	str	xzr, [sp, #0x10]
0000000000080d70	ldp	x1, x2, [x0]
0000000000080d74	sub	x8, x2, x1
0000000000080d78	asr	x8, x8, #4
0000000000080d7c	mov	x9, #0x4ec5
0000000000080d80	movk	x9, #0xc4ec, lsl #16
0000000000080d84	movk	x9, #0xec4e, lsl #32
0000000000080d88	movk	x9, #0x4ec4, lsl #48
0000000000080d8c	mul	x3, x8, x9
0000000000080d90	mov	x23, sp
0000000000080d94	mov	x0, sp
0000000000080d98	bl	__ZNSt3__16vectorI12AtomTabEntryNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
0000000000080d9c	add	x0, x23, #0x18
0000000000080da0	stp	xzr, xzr, [sp, #0x18]
0000000000080da4	str	xzr, [sp, #0x28]
0000000000080da8	ldp	x1, x2, [x22, #0x18]
0000000000080dac	sub	x8, x2, x1
0000000000080db0	asr	x8, x8, #1
0000000000080db4	mov	x9, #-0x5555555555555556
0000000000080db8	movk	x9, #0xaaab
0000000000080dbc	mul	x3, x8, x9
0000000000080dc0	bl	__ZNSt3__16vectorI12BondTabEntryNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
0000000000080dc4	sub	x8, x29, #0x60
0000000000080dc8	mov	x0, sp
0000000000080dcc	mov	x1, x20
0000000000080dd0	mov	x2, #0x0
0000000000080dd4	mov	w3, #0x0
0000000000080dd8	bl	__Z9Abt2ccMolRK13AtomBondTableR10ccMoleculeP9SdgStylesb
0000000000080ddc	cbz	x21, 0x80ea0
0000000000080de0	mov	x0, x19
0000000000080de4	bl	__ZNK11CdSelection23GetDerivedAtomBondTableEv
0000000000080de8	mov	x22, x0
0000000000080dec	cmp	x0, x21
0000000000080df0	b.eq	0x80e7c
0000000000080df4	ldp	x1, x2, [x22]
0000000000080df8	sub	x8, x2, x1
0000000000080dfc	asr	x8, x8, #4
0000000000080e00	mov	x9, #0x4ec5
0000000000080e04	movk	x9, #0xc4ec, lsl #16
0000000000080e08	movk	x9, #0xec4e, lsl #32
0000000000080e0c	movk	x9, #0x4ec4, lsl #48
0000000000080e10	mul	x3, x8, x9
0000000000080e14	mov	x0, x21
0000000000080e18	bl	__ZNSt3__16vectorI12AtomTabEntryNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
0000000000080e1c	add	x0, x21, #0x18
0000000000080e20	ldp	x1, x2, [x22, #0x18]
0000000000080e24	sub	x8, x2, x1
0000000000080e28	asr	x8, x8, #1
0000000000080e2c	mov	x9, #-0x5555555555555556
0000000000080e30	movk	x9, #0xaaab
0000000000080e34	mul	x3, x8, x9
0000000000080e38	bl	__ZNSt3__16vectorI12BondTabEntryNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
0000000000080e3c	add	x0, x21, #0x30
0000000000080e40	ldr	x1, [x22, #0x30]
0000000000080e44	add	x2, x22, #0x38
0000000000080e48	bl	__ZNSt3__16__treeINS_12__value_typeIPK6CDAtomiEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE14__assign_multiINS_21__tree_const_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEEEvT_SK_
0000000000080e4c	add	x0, x21, #0x48
0000000000080e50	ldr	x1, [x22, #0x48]
0000000000080e54	add	x2, x22, #0x50
0000000000080e58	bl	__ZNSt3__16__treeINS_12__value_typeIiPK6CDAtomEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE14__assign_multiINS_21__tree_const_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEEEvT_SK_
0000000000080e5c	add	x0, x21, #0x60
0000000000080e60	ldr	x1, [x22, #0x60]
0000000000080e64	add	x2, x22, #0x68
0000000000080e68	bl	__ZNSt3__16__treeINS_12__value_typeIPK6CDBondiEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE14__assign_multiINS_21__tree_const_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEEEvT_SK_
0000000000080e6c	add	x0, x21, #0x78
0000000000080e70	ldr	x1, [x22, #0x78]
0000000000080e74	add	x2, x22, #0x80
0000000000080e78	bl	__ZNSt3__16__treeINS_12__value_typeIiPK6CDBondEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE14__assign_multiINS_21__tree_const_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEEEvT_SK_
0000000000080e7c	sub	x22, x29, #0x60
0000000000080e80	sub	x1, x29, #0x60
0000000000080e84	mov	x0, x21
0000000000080e88	bl	__ZN20DerivedAtomBondTable20RemoveAtomsByIndexesERKNSt3__16vectorIiNS0_9allocatorIiEEEE
0000000000080e8c	add	x1, x22, #0x18
0000000000080e90	mov	x0, x21
0000000000080e94	bl	__ZN20DerivedAtomBondTable20RemoveBondsByIndexesERKNSt3__16vectorIiNS0_9allocatorIiEEEE
0000000000080e98	mov	x0, x21
0000000000080e9c	bl	__ZN20DerivedAtomBondTable22ReorderMapItemsByIndexEv
0000000000080ea0	ldur	x0, [x29, #-0x48]
0000000000080ea4	cbz	x0, 0x80eb0
0000000000080ea8	stur	x0, [x29, #-0x40]
0000000000080eac	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000080eb0	ldur	x0, [x29, #-0x60]
0000000000080eb4	cbz	x0, 0x80ec0
0000000000080eb8	stur	x0, [x29, #-0x58]
0000000000080ebc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000080ec0	ldr	x0, [sp, #0x18]
0000000000080ec4	cbz	x0, 0x80ed0
0000000000080ec8	str	x0, [sp, #0x20]
0000000000080ecc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000080ed0	mov	x8, sp
0000000000080ed4	stur	x8, [x29, #-0x60]
0000000000080ed8	sub	x0, x29, #0x60
0000000000080edc	bl	__ZNSt3__16vectorI12AtomTabEntryNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000080ee0	b	0x80f08
0000000000080ee4	mov	x21, #0x0
0000000000080ee8	ldr	x8, [x20]
0000000000080eec	ldr	x8, [x8, #0x8]
0000000000080ef0	mov	x0, x20
0000000000080ef4	blr	x8
0000000000080ef8	mov	x0, sp
0000000000080efc	bl	__ZN15LineNotationMolD2Ev
0000000000080f00	mov	x20, x21
0000000000080f04	cbz	x21, 0x80f54
0000000000080f08	ldr	x8, [x20]
0000000000080f0c	ldr	x8, [x8, #0x50]
0000000000080f10	mov	x0, x20
0000000000080f14	mov	w1, #0x0
0000000000080f18	mov	w2, #0x10
0000000000080f1c	mov	w3, #0x10
0000000000080f20	mov	x4, #0x0
0000000000080f24	blr	x8
0000000000080f28	cbz	w0, 0x80f44
0000000000080f2c	ldr	x0, [x19, #0x1e0]
0000000000080f30	str	x20, [x19, #0x1e0]
0000000000080f34	cbz	x0, 0x80f54
0000000000080f38	ldr	x8, [x0]
0000000000080f3c	ldr	x8, [x8, #0x8]
0000000000080f40	b	0x80f50
0000000000080f44	ldr	x8, [x20]
0000000000080f48	ldr	x8, [x8, #0x8]
0000000000080f4c	mov	x0, x20
0000000000080f50	blr	x8
0000000000080f54	strb	wzr, [x19, #0x9]
0000000000080f58	ldr	x0, [x19, #0x1e0]
0000000000080f5c	ldp	x29, x30, [sp, #0x130]
0000000000080f60	ldp	x20, x19, [sp, #0x120]
0000000000080f64	ldp	x22, x21, [sp, #0x110]
0000000000080f68	ldp	x24, x23, [sp, #0x100]
0000000000080f6c	add	sp, sp, #0x140
0000000000080f70	ret
0000000000080f74	mov	x21, x0
0000000000080f78	b	0x80fd8
0000000000080f7c	mov	x21, x0
0000000000080f80	mov	x8, sp
0000000000080f84	stur	x8, [x29, #-0x60]
0000000000080f88	sub	x0, x29, #0x60
0000000000080f8c	bl	__ZNSt3__16vectorI12AtomTabEntryNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000080f90	b	0x80fe0
0000000000080f94	mov	x21, x0
0000000000080f98	mov	x0, sp
0000000000080f9c	bl	__ZN15LineNotationMolD2Ev
0000000000080fa0	b	0x80fe0
0000000000080fa4	b	0x80fc4
0000000000080fa8	mov	x21, x0
0000000000080fac	mov	x0, x20
0000000000080fb0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000080fb4	b	0x80ff0
0000000000080fb8	mov	x21, x0
0000000000080fbc	b	0x80ff0
0000000000080fc0	b	0x80fc4
0000000000080fc4	mov	x21, x0
0000000000080fc8	b	0x80fe0
0000000000080fcc	mov	x21, x0
0000000000080fd0	sub	x0, x29, #0x60
0000000000080fd4	bl	__ZN15Abt2ccMolResultD1Ev
0000000000080fd8	mov	x0, sp
0000000000080fdc	bl	__ZN13AtomBondTableD1Ev
0000000000080fe0	ldr	x8, [x20]
0000000000080fe4	ldr	x8, [x8, #0x8]
0000000000080fe8	mov	x0, x20
0000000000080fec	blr	x8
0000000000080ff0	mov	x0, x21
0000000000080ff4	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
0000000000080ff8	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
0000000000080ffc	b	0x80f54
```

### `CdSelection::FindAllAromaticBonds(CDObjectSet<CDBond>*, CDObjectSet<CDObject>*, std::__1::map<CDBond*, CDObject*, std::__1::less<CDBond*>, std::__1::allocator<std::__1::pair<CDBond* const, CDObject*>>>*) const`

- **符号原名**：`__ZNK11CdSelection20FindAllAromaticBondsEP11CDObjectSetI6CDBondEPS0_I8CDObjectEPNSt3__13mapIPS1_PS4_NS7_4lessIS9_EENS7_9allocatorINS7_4pairIKS9_SA_EEEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：205 行

```asm
0000000000082728	sub	sp, sp, #0xa0
000000000008272c	stp	x26, x25, [sp, #0x50]
0000000000082730	stp	x24, x23, [sp, #0x60]
0000000000082734	stp	x22, x21, [sp, #0x70]
0000000000082738	stp	x20, x19, [sp, #0x80]
000000000008273c	stp	x29, x30, [sp, #0x90]
0000000000082740	add	x29, sp, #0x90
0000000000082744	mov	x19, x3
0000000000082748	mov	x20, x2
000000000008274c	mov	x21, x1
0000000000082750	mov	x22, x0
0000000000082754	ldr	x8, [x0]
0000000000082758	ldr	x8, [x8, #0xf0]
000000000008275c	blr	x8
0000000000082760	ldr	x8, [x22, #0x28]
0000000000082764	ldr	x8, [x8, #0x10]
0000000000082768	cbz	x8, 0x829e8
000000000008276c	ldr	x8, [x22]
0000000000082770	ldr	x8, [x8, #0xf0]
0000000000082774	mov	x0, x22
0000000000082778	blr	x8
000000000008277c	ldr	x8, [x22, #0x28]
0000000000082780	ldr	x23, [x8]
0000000000082784	ldr	x8, [x22]
0000000000082788	ldr	x8, [x8, #0xf0]
000000000008278c	mov	x0, x22
0000000000082790	blr	x8
0000000000082794	ldr	x8, [x22, #0x28]
0000000000082798	add	x8, x8, #0x8
000000000008279c	cmp	x23, x8
00000000000827a0	b.eq	0x82820
00000000000827a4	ldr	x8, [x23, #0x20]
00000000000827a8	ldr	w9, [x8, #0x10c]
00000000000827ac	cmp	w9, #0x2
00000000000827b0	b.ne	0x827d0
00000000000827b4	ldrb	w9, [x8, #0x108]
00000000000827b8	tbz	w9, #0x6, 0x827d0
00000000000827bc	str	x8, [sp, #0x30]
00000000000827c0	add	x1, sp, #0x30
00000000000827c4	add	x2, sp, #0x30
00000000000827c8	mov	x0, x21
00000000000827cc	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000827d0	ldr	x8, [x23, #0x8]
00000000000827d4	cbz	x8, 0x827e8
00000000000827d8	mov	x24, x8
00000000000827dc	ldr	x8, [x8]
00000000000827e0	cbnz	x8, 0x827d8
00000000000827e4	b	0x827fc
00000000000827e8	ldr	x24, [x23, #0x10]
00000000000827ec	ldr	x8, [x24]
00000000000827f0	cmp	x8, x23
00000000000827f4	mov	x23, x24
00000000000827f8	b.ne	0x827e8
00000000000827fc	ldr	x8, [x22]
0000000000082800	ldr	x8, [x8, #0xf0]
0000000000082804	mov	x0, x22
0000000000082808	blr	x8
000000000008280c	ldr	x8, [x22, #0x28]
0000000000082810	add	x8, x8, #0x8
0000000000082814	mov	x23, x24
0000000000082818	cmp	x24, x8
000000000008281c	b.ne	0x827a4
0000000000082820	mov	x0, x22
0000000000082824	bl	__ZNK11CdSelection21RefreshCachedGraphicsEv
0000000000082828	ldr	x1, [x22, #0x40]
000000000008282c	add	x23, sp, #0x30
0000000000082830	add	x0, sp, #0x30
0000000000082834	bl	__ZNSt3__13setIP9CDGraphic16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
0000000000082838	ldr	x24, [sp, #0x30]
000000000008283c	add	x23, x23, #0x8
0000000000082840	cmp	x24, x23
0000000000082844	b.eq	0x828d0
0000000000082848	ldr	x0, [x24, #0x20]
000000000008284c	add	x8, sp, #0x18
0000000000082850	mov	x1, x22
0000000000082854	mov	x2, x19
0000000000082858	bl	__ZNK9CDGraphic17FindAromaticBondsERK11CdSelectionPNSt3__13mapIP6CDBondP8CDObjectNS3_4lessIS6_EENS3_9allocatorINS3_4pairIKS6_S8_EEEEEE
000000000008285c	cbz	x20, 0x82880
0000000000082860	ldr	x8, [sp, #0x28]
0000000000082864	tbz	w8, #0x0, 0x82880
0000000000082868	ldr	x8, [x24, #0x20]
000000000008286c	str	x8, [sp]
0000000000082870	mov	x1, sp
0000000000082874	mov	x2, sp
0000000000082878	mov	x0, x20
000000000008287c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000082880	add	x1, sp, #0x18
0000000000082884	mov	x0, x21
0000000000082888	bl	__ZN5CDSetI6CDBond16CDInstanceIDLessIS0_EE5UnionERKS3_
000000000008288c	ldr	x1, [sp, #0x20]
0000000000082890	add	x0, sp, #0x18
0000000000082894	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000082898	ldr	x9, [x24, #0x8]
000000000008289c	cbz	x9, 0x828b0
00000000000828a0	mov	x8, x9
00000000000828a4	ldr	x9, [x9]
00000000000828a8	cbnz	x9, 0x828a0
00000000000828ac	b	0x828c4
00000000000828b0	ldr	x8, [x24, #0x10]
00000000000828b4	ldr	x9, [x8]
00000000000828b8	cmp	x9, x24
00000000000828bc	mov	x24, x8
00000000000828c0	b.ne	0x828b0
00000000000828c4	mov	x24, x8
00000000000828c8	cmp	x8, x23
00000000000828cc	b.ne	0x82848
00000000000828d0	mov	x0, x22
00000000000828d4	bl	__ZNK11CdSelection20RefreshCachedSplinesEv
00000000000828d8	ldr	x1, [x22, #0x50]
00000000000828dc	add	x23, sp, #0x18
00000000000828e0	add	x0, sp, #0x18
00000000000828e4	bl	__ZNSt3__13setIP8CDSpline16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000000828e8	ldr	x26, [sp, #0x18]
00000000000828ec	add	x23, x23, #0x8
00000000000828f0	cmp	x26, x23
00000000000828f4	b.eq	0x829d0
00000000000828f8	mov	x24, #0x4059000000000000
00000000000828fc	mov	w25, #0xaaab
0000000000082900	movk	w25, #0xaaaa, lsl #16
0000000000082904	ldr	x0, [x26, #0x20]
0000000000082908	ldrb	w8, [x0, #0x12c]
000000000008290c	cbz	w8, 0x82998
0000000000082910	ldrb	w8, [x0, #0x12a]
0000000000082914	cbnz	w8, 0x82998
0000000000082918	ldrb	w8, [x0, #0x12b]
000000000008291c	cbnz	w8, 0x82998
0000000000082920	ldr	d0, [x0, #0x198]
0000000000082924	fmov	d1, x24
0000000000082928	fcmp	d0, d1
000000000008292c	b.ne	0x82998
0000000000082930	ldp	x9, x8, [x0, #0x148]
0000000000082934	sub	x8, x8, x9
0000000000082938	lsr	x8, x8, #3
000000000008293c	mul	w8, w8, w25
0000000000082940	cmp	w8, #0xc
0000000000082944	b.ne	0x82998
0000000000082948	mov	x8, sp
000000000008294c	mov	x1, x22
0000000000082950	mov	w2, #0x1
0000000000082954	mov	x3, x19
0000000000082958	bl	__ZNK8CDSpline17FindAromaticBondsERK11CdSelectionbPNSt3__13mapIP6CDBondP8CDObjectNS3_4lessIS6_EENS3_9allocatorINS3_4pairIKS6_S8_EEEEEE
000000000008295c	cbz	x20, 0x82980
0000000000082960	ldr	x8, [sp, #0x10]
0000000000082964	tbz	w8, #0x0, 0x82980
0000000000082968	ldr	x8, [x26, #0x20]
000000000008296c	str	x8, [sp, #0x48]
0000000000082970	add	x1, sp, #0x48
0000000000082974	add	x2, sp, #0x48
0000000000082978	mov	x0, x20
000000000008297c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000082980	mov	x1, sp
0000000000082984	mov	x0, x21
0000000000082988	bl	__ZN5CDSetI6CDBond16CDInstanceIDLessIS0_EE5UnionERKS3_
000000000008298c	ldr	x1, [sp, #0x8]
0000000000082990	mov	x0, sp
0000000000082994	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000082998	ldr	x9, [x26, #0x8]
000000000008299c	cbz	x9, 0x829b0
00000000000829a0	mov	x8, x9
00000000000829a4	ldr	x9, [x9]
00000000000829a8	cbnz	x9, 0x829a0
00000000000829ac	b	0x829c4
00000000000829b0	ldr	x8, [x26, #0x10]
00000000000829b4	ldr	x9, [x8]
00000000000829b8	cmp	x9, x26
00000000000829bc	mov	x26, x8
00000000000829c0	b.ne	0x829b0
00000000000829c4	mov	x26, x8
00000000000829c8	cmp	x8, x23
00000000000829cc	b.ne	0x82904
00000000000829d0	ldr	x1, [sp, #0x20]
00000000000829d4	add	x0, sp, #0x18
00000000000829d8	bl	__ZNSt3__16__treeIP8CDSpline16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000829dc	ldr	x1, [sp, #0x38]
00000000000829e0	add	x0, sp, #0x30
00000000000829e4	bl	__ZNSt3__16__treeIP9CDGraphic16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000829e8	ldp	x29, x30, [sp, #0x90]
00000000000829ec	ldp	x20, x19, [sp, #0x80]
00000000000829f0	ldp	x22, x21, [sp, #0x70]
00000000000829f4	ldp	x24, x23, [sp, #0x60]
00000000000829f8	ldp	x26, x25, [sp, #0x50]
00000000000829fc	add	sp, sp, #0xa0
0000000000082a00	ret
0000000000082a04	mov	x19, x0
0000000000082a08	b	0x82a1c
0000000000082a0c	mov	x19, x0
0000000000082a10	ldr	x1, [sp, #0x8]
0000000000082a14	mov	x0, sp
0000000000082a18	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000082a1c	ldr	x1, [sp, #0x20]
0000000000082a20	add	x0, sp, #0x18
0000000000082a24	bl	__ZNSt3__16__treeIP8CDSpline16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000082a28	b	0x82a48
0000000000082a2c	b	0x82a30
0000000000082a30	mov	x19, x0
0000000000082a34	b	0x82a48
0000000000082a38	mov	x19, x0
0000000000082a3c	ldr	x1, [sp, #0x20]
0000000000082a40	add	x0, sp, #0x18
0000000000082a44	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000082a48	ldr	x1, [sp, #0x38]
0000000000082a4c	add	x0, sp, #0x30
0000000000082a50	bl	__ZNSt3__16__treeIP9CDGraphic16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000082a54	mov	x0, x19
0000000000082a58	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdSelection::IsContiguous() const`

- **符号原名**：`__ZNK11CdSelection12IsContiguousEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：203 行

```asm
000000000007f5e0	sub	sp, sp, #0xe0
000000000007f5e4	stp	x28, x27, [sp, #0x80]
000000000007f5e8	stp	x26, x25, [sp, #0x90]
000000000007f5ec	stp	x24, x23, [sp, #0xa0]
000000000007f5f0	stp	x22, x21, [sp, #0xb0]
000000000007f5f4	stp	x20, x19, [sp, #0xc0]
000000000007f5f8	stp	x29, x30, [sp, #0xd0]
000000000007f5fc	add	x29, sp, #0xd0
000000000007f600	mov	x19, x0
000000000007f604	ldr	x8, [x0]
000000000007f608	ldr	x8, [x8, #0xe8]
000000000007f60c	blr	x8
000000000007f610	ldr	x8, [x19, #0x20]
000000000007f614	ldr	x8, [x8, #0x10]
000000000007f618	cbz	x8, 0x7f87c
000000000007f61c	mov	x0, x19
000000000007f620	bl	__ZNK11CdSelection29RefreshCachedPartialFragmentsEv
000000000007f624	ldr	x8, [x19, #0xf0]
000000000007f628	ldr	x8, [x8, #0x10]
000000000007f62c	cbz	x8, 0x7f85c
000000000007f630	mov	x0, x19
000000000007f634	bl	__ZNK11CdSelection29RefreshCachedPartialFragmentsEv
000000000007f638	ldr	x8, [x19, #0xf0]
000000000007f63c	ldr	x27, [x8]
000000000007f640	mov	x0, x19
000000000007f644	bl	__ZNK11CdSelection29RefreshCachedPartialFragmentsEv
000000000007f648	ldr	x8, [x19, #0xf0]
000000000007f64c	add	x8, x8, #0x8
000000000007f650	cmp	x27, x8
000000000007f654	b.eq	0x7f85c
000000000007f658	add	x8, sp, #0x68
000000000007f65c	add	x24, x8, #0x8
000000000007f660	add	x8, sp, #0x50
000000000007f664	add	x25, x8, #0x8
000000000007f668	add	x8, sp, #0x8
000000000007f66c	add	x26, x8, #0x8
000000000007f670	adrp	x20, 1556 ; 0x693000
000000000007f674	add	x20, x20, #0x818
000000000007f678	adrp	x21, 1558 ; 0x695000
000000000007f67c	add	x21, x21, #0xa68
000000000007f680	stp	xzr, xzr, [x24]
000000000007f684	str	x24, [sp, #0x68]
000000000007f688	stp	xzr, xzr, [x25]
000000000007f68c	str	x25, [sp, #0x50]
000000000007f690	ldr	x22, [x27, #0x28]
000000000007f694	add	x28, x27, #0x30
000000000007f698	cmp	x22, x28
000000000007f69c	b.eq	0x7f7fc
000000000007f6a0	ldr	x23, [x22, #0x20]
000000000007f6a4	cbz	x23, 0x7f710
000000000007f6a8	ldrb	w8, [x23, #0x38]
000000000007f6ac	cbnz	w8, 0x7f710
000000000007f6b0	mov	x0, x23
000000000007f6b4	mov	x1, x20
000000000007f6b8	mov	x2, x21
000000000007f6bc	mov	x3, #0x0
000000000007f6c0	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000007f6c4	cbz	x0, 0x7f6e0
000000000007f6c8	str	x0, [sp, #0x38]
000000000007f6cc	add	x0, sp, #0x68
000000000007f6d0	add	x1, sp, #0x38
000000000007f6d4	add	x2, sp, #0x38
000000000007f6d8	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000007f6dc	b	0x7f710
000000000007f6e0	mov	x0, x23
000000000007f6e4	mov	x1, x20
000000000007f6e8	adrp	x2, 1561 ; 0x698000
000000000007f6ec	add	x2, x2, #0x948
000000000007f6f0	mov	x3, #0x0
000000000007f6f4	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000007f6f8	cbz	x0, 0x7f710
000000000007f6fc	str	x0, [sp, #0x38]
000000000007f700	add	x0, sp, #0x50
000000000007f704	add	x1, sp, #0x38
000000000007f708	add	x2, sp, #0x38
000000000007f70c	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000007f710	ldr	x9, [x22, #0x8]
000000000007f714	cbz	x9, 0x7f728
000000000007f718	mov	x8, x9
000000000007f71c	ldr	x9, [x9]
000000000007f720	cbnz	x9, 0x7f718
000000000007f724	b	0x7f73c
000000000007f728	ldr	x8, [x22, #0x10]
000000000007f72c	ldr	x9, [x8]
000000000007f730	cmp	x9, x22
000000000007f734	mov	x22, x8
000000000007f738	b.ne	0x7f728
000000000007f73c	mov	x22, x8
000000000007f740	cmp	x8, x28
000000000007f744	b.ne	0x7f6a0
000000000007f748	ldr	x8, [sp, #0x78]
000000000007f74c	cbz	x8, 0x7f7fc
000000000007f750	add	x0, sp, #0x38
000000000007f754	add	x1, sp, #0x68
000000000007f758	bl	__ZNSt3__13setIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000007f75c	ldr	x8, [x19]
000000000007f760	ldr	x8, [x8, #0xe8]
000000000007f764	mov	x0, x19
000000000007f768	blr	x8
000000000007f76c	ldr	x1, [x19, #0x20]
000000000007f770	add	x0, sp, #0x38
000000000007f774	bl	__ZN5CDSetI6CDAtom16CDInstanceIDLessIS0_EE8SubtractERKS3_
000000000007f778	add	x0, sp, #0x20
000000000007f77c	add	x1, sp, #0x50
000000000007f780	bl	__ZNSt3__13setIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000007f784	ldr	x8, [x19]
000000000007f788	ldr	x8, [x8, #0xf0]
000000000007f78c	mov	x0, x19
000000000007f790	blr	x8
000000000007f794	ldr	x1, [x19, #0x28]
000000000007f798	add	x0, sp, #0x20
000000000007f79c	bl	__ZN5CDSetI6CDBond16CDInstanceIDLessIS0_EE8SubtractERKS3_
000000000007f7a0	stp	xzr, xzr, [x26]
000000000007f7a4	str	x26, [sp, #0x8]
000000000007f7a8	ldr	x8, [sp, #0x68]
000000000007f7ac	ldr	x0, [x8, #0x20]
000000000007f7b0	add	x1, sp, #0x8
000000000007f7b4	add	x2, sp, #0x38
000000000007f7b8	add	x3, sp, #0x20
000000000007f7bc	mov	w4, #0x0
000000000007f7c0	bl	__ZNK6CDAtom23GetAtomsInSameStructureEP11CDObjectSetIS_ES2_PS0_I6CDBondEb
000000000007f7c4	ldr	x8, [sp, #0x48]
000000000007f7c8	ldp	x1, x9, [sp, #0x10]
000000000007f7cc	add	x22, x8, x9
000000000007f7d0	ldr	x23, [sp, #0x78]
000000000007f7d4	add	x0, sp, #0x8
000000000007f7d8	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000007f7dc	ldr	x1, [sp, #0x28]
000000000007f7e0	add	x0, sp, #0x20
000000000007f7e4	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000007f7e8	ldr	x1, [sp, #0x40]
000000000007f7ec	add	x0, sp, #0x38
000000000007f7f0	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000007f7f4	cmp	x22, x23
000000000007f7f8	b.lo	0x7f864
000000000007f7fc	ldr	x1, [sp, #0x58]
000000000007f800	add	x0, sp, #0x50
000000000007f804	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000007f808	ldr	x1, [sp, #0x70]
000000000007f80c	add	x0, sp, #0x68
000000000007f810	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000007f814	ldr	x8, [x27, #0x8]
000000000007f818	cbz	x8, 0x7f82c
000000000007f81c	mov	x22, x8
000000000007f820	ldr	x8, [x8]
000000000007f824	cbnz	x8, 0x7f81c
000000000007f828	b	0x7f840
000000000007f82c	ldr	x22, [x27, #0x10]
000000000007f830	ldr	x8, [x22]
000000000007f834	cmp	x8, x27
000000000007f838	mov	x27, x22
000000000007f83c	b.ne	0x7f82c
000000000007f840	mov	x0, x19
000000000007f844	bl	__ZNK11CdSelection29RefreshCachedPartialFragmentsEv
000000000007f848	ldr	x8, [x19, #0xf0]
000000000007f84c	add	x8, x8, #0x8
000000000007f850	mov	x27, x22
000000000007f854	cmp	x22, x8
000000000007f858	b.ne	0x7f680
000000000007f85c	mov	w0, #0x1
000000000007f860	b	0x7f880
000000000007f864	ldr	x1, [sp, #0x58]
000000000007f868	add	x0, sp, #0x50
000000000007f86c	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000007f870	ldr	x1, [sp, #0x70]
000000000007f874	add	x0, sp, #0x68
000000000007f878	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000007f87c	mov	w0, #0x0
000000000007f880	ldp	x29, x30, [sp, #0xd0]
000000000007f884	ldp	x20, x19, [sp, #0xc0]
000000000007f888	ldp	x22, x21, [sp, #0xb0]
000000000007f88c	ldp	x24, x23, [sp, #0xa0]
000000000007f890	ldp	x26, x25, [sp, #0x90]
000000000007f894	ldp	x28, x27, [sp, #0x80]
000000000007f898	add	sp, sp, #0xe0
000000000007f89c	ret
000000000007f8a0	mov	x19, x0
000000000007f8a4	ldr	x1, [sp, #0x10]
000000000007f8a8	add	x0, sp, #0x8
000000000007f8ac	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000007f8b0	b	0x7f8c0
000000000007f8b4	b	0x7f8d0
000000000007f8b8	b	0x7f8e8
000000000007f8bc	mov	x19, x0
000000000007f8c0	ldr	x1, [sp, #0x28]
000000000007f8c4	add	x0, sp, #0x20
000000000007f8c8	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000007f8cc	b	0x7f8d4
000000000007f8d0	mov	x19, x0
000000000007f8d4	ldr	x1, [sp, #0x40]
000000000007f8d8	add	x0, sp, #0x38
000000000007f8dc	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000007f8e0	b	0x7f8ec
000000000007f8e4	b	0x7f8e8
000000000007f8e8	mov	x19, x0
000000000007f8ec	ldr	x1, [sp, #0x58]
000000000007f8f0	add	x0, sp, #0x50
000000000007f8f4	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000007f8f8	ldr	x1, [sp, #0x70]
000000000007f8fc	add	x0, sp, #0x68
000000000007f900	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000007f904	mov	x0, x19
000000000007f908	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdSelection::ValidateAllObjects() const`

- **符号原名**：`__ZNK11CdSelection18ValidateAllObjectsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：179 行

```asm
000000000007d1f0	sub	sp, sp, #0x50
000000000007d1f4	stp	x22, x21, [sp, #0x20]
000000000007d1f8	stp	x20, x19, [sp, #0x30]
000000000007d1fc	stp	x29, x30, [sp, #0x40]
000000000007d200	add	x29, sp, #0x40
000000000007d204	mov	x19, x0
000000000007d208	ldr	x8, [x0]
000000000007d20c	ldr	x8, [x8, #0xf8]
000000000007d210	blr	x8
000000000007d214	ldr	x8, [x19]
000000000007d218	ldr	x8, [x8, #0x10]
000000000007d21c	mov	x0, x19
000000000007d220	blr	x8
000000000007d224	ldr	x8, [x0], #0x8
000000000007d228	cmp	x8, x0
000000000007d22c	b.eq	0x7d280
000000000007d230	ldr	x9, [x8, #0x20]
000000000007d234	cbz	x9, 0x7d248
000000000007d238	ldrb	w10, [x9, #0x38]
000000000007d23c	cbnz	w10, 0x7d248
000000000007d240	ldrb	w9, [x9, #0x39]
000000000007d244	cbz	w9, 0x7d294
000000000007d248	ldr	x10, [x8, #0x8]
000000000007d24c	cbz	x10, 0x7d260
000000000007d250	mov	x9, x10
000000000007d254	ldr	x10, [x10]
000000000007d258	cbnz	x10, 0x7d250
000000000007d25c	b	0x7d274
000000000007d260	ldr	x9, [x8, #0x10]
000000000007d264	ldr	x10, [x9]
000000000007d268	cmp	x10, x8
000000000007d26c	mov	x8, x9
000000000007d270	b.ne	0x7d260
000000000007d274	mov	x8, x9
000000000007d278	cmp	x9, x0
000000000007d27c	b.ne	0x7d230
000000000007d280	ldp	x29, x30, [sp, #0x40]
000000000007d284	ldp	x20, x19, [sp, #0x30]
000000000007d288	ldp	x22, x21, [sp, #0x20]
000000000007d28c	add	sp, sp, #0x50
000000000007d290	ret
000000000007d294	ldr	x8, [x19]
000000000007d298	ldr	x8, [x8, #0x10]
000000000007d29c	mov	x0, x19
000000000007d2a0	blr	x8
000000000007d2a4	mov	x1, x0
000000000007d2a8	mov	x0, sp
000000000007d2ac	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000007d2b0	ldr	x8, [x19]
000000000007d2b4	ldr	x8, [x8, #0x108]
000000000007d2b8	mov	x0, x19
000000000007d2bc	blr	x8
000000000007d2c0	mov	x20, x19
000000000007d2c4	ldr	x21, [x20, #0x80]!
000000000007d2c8	ldr	x22, [x21], #0x8
000000000007d2cc	cmp	x22, x21
000000000007d2d0	b.eq	0x7d318
000000000007d2d4	ldr	x1, [x22, #0x20]
000000000007d2d8	mov	x0, sp
000000000007d2dc	bl	__ZN5CDSetI8CDObject16CDInstanceIDLessIS0_EE6removeEPS0_
000000000007d2e0	ldr	x9, [x22, #0x8]
000000000007d2e4	cbz	x9, 0x7d2f8
000000000007d2e8	mov	x8, x9
000000000007d2ec	ldr	x9, [x9]
000000000007d2f0	cbnz	x9, 0x7d2e8
000000000007d2f4	b	0x7d30c
000000000007d2f8	ldr	x8, [x22, #0x10]
000000000007d2fc	ldr	x9, [x8]
000000000007d300	cmp	x9, x22
000000000007d304	mov	x22, x8
000000000007d308	b.ne	0x7d2f8
000000000007d30c	mov	x22, x8
000000000007d310	cmp	x8, x21
000000000007d314	b.ne	0x7d2d4
000000000007d318	ldr	x22, [sp]
000000000007d31c	mov	x8, sp
000000000007d320	add	x21, x8, #0x8
000000000007d324	cmp	x22, x21
000000000007d328	b.eq	0x7d380
000000000007d32c	ldr	x0, [x22, #0x20]
000000000007d330	cbz	x0, 0x7d348
000000000007d334	ldrb	w8, [x0, #0x38]
000000000007d338	cbnz	w8, 0x7d348
000000000007d33c	ldr	x8, [x0]
000000000007d340	ldr	x8, [x8, #0xb8]
000000000007d344	blr	x8
000000000007d348	ldr	x9, [x22, #0x8]
000000000007d34c	cbz	x9, 0x7d360
000000000007d350	mov	x8, x9
000000000007d354	ldr	x9, [x9]
000000000007d358	cbnz	x9, 0x7d350
000000000007d35c	b	0x7d374
000000000007d360	ldr	x8, [x22, #0x10]
000000000007d364	ldr	x9, [x8]
000000000007d368	cmp	x9, x22
000000000007d36c	mov	x22, x8
000000000007d370	b.ne	0x7d360
000000000007d374	mov	x22, x8
000000000007d378	cmp	x8, x21
000000000007d37c	b.ne	0x7d32c
000000000007d380	ldr	x1, [sp, #0x8]
000000000007d384	mov	x0, sp
000000000007d388	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000007d38c	stp	xzr, xzr, [sp, #0x8]
000000000007d390	str	x21, [sp]
000000000007d394	mov	x0, x20
000000000007d398	mov	x1, #0x0
000000000007d39c	bl	__ZNSt3__110unique_ptrI11CDObjectSetI11CDObjectTagENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007d3a0	ldr	x8, [x19]
000000000007d3a4	ldr	x8, [x8, #0x108]
000000000007d3a8	mov	x0, x19
000000000007d3ac	blr	x8
000000000007d3b0	ldr	x19, [x20]
000000000007d3b4	ldr	x20, [x19], #0x8
000000000007d3b8	cmp	x20, x19
000000000007d3bc	b.eq	0x7d42c
000000000007d3c0	ldr	x22, [x20, #0x20]
000000000007d3c4	cbz	x22, 0x7d3f4
000000000007d3c8	ldrb	w8, [x22, #0x38]
000000000007d3cc	cbnz	w8, 0x7d3f4
000000000007d3d0	ldr	x0, [x22, #0x70]
000000000007d3d4	bl	__ZNK4Page20GetEditingTextObjectEv
000000000007d3d8	cmp	x22, x0
000000000007d3dc	b.eq	0x7d3f4
000000000007d3e0	str	x22, [sp, #0x18]
000000000007d3e4	mov	x0, sp
000000000007d3e8	add	x1, sp, #0x18
000000000007d3ec	add	x2, sp, #0x18
000000000007d3f0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000007d3f4	ldr	x9, [x20, #0x8]
000000000007d3f8	cbz	x9, 0x7d40c
000000000007d3fc	mov	x8, x9
000000000007d400	ldr	x9, [x9]
000000000007d404	cbnz	x9, 0x7d3fc
000000000007d408	b	0x7d420
000000000007d40c	ldr	x8, [x20, #0x10]
000000000007d410	ldr	x9, [x8]
000000000007d414	cmp	x9, x20
000000000007d418	mov	x20, x8
000000000007d41c	b.ne	0x7d40c
000000000007d420	mov	x20, x8
000000000007d424	cmp	x8, x19
000000000007d428	b.ne	0x7d3c0
000000000007d42c	ldr	x19, [sp]
000000000007d430	cmp	x19, x21
000000000007d434	b.eq	0x7d480
000000000007d438	ldr	x0, [x19, #0x20]
000000000007d43c	ldr	x8, [x0]
000000000007d440	ldr	x8, [x8, #0xb8]
000000000007d444	blr	x8
000000000007d448	ldr	x9, [x19, #0x8]
000000000007d44c	cbz	x9, 0x7d460
000000000007d450	mov	x8, x9
000000000007d454	ldr	x9, [x9]
000000000007d458	cbnz	x9, 0x7d450
000000000007d45c	b	0x7d474
000000000007d460	ldr	x8, [x19, #0x10]
000000000007d464	ldr	x9, [x8]
000000000007d468	cmp	x9, x19
000000000007d46c	mov	x19, x8
000000000007d470	b.ne	0x7d460
000000000007d474	mov	x19, x8
000000000007d478	cmp	x8, x21
000000000007d47c	b.ne	0x7d438
000000000007d480	ldr	x1, [sp, #0x8]
000000000007d484	mov	x0, sp
000000000007d488	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000007d48c	b	0x7d280
000000000007d490	b	0x7d4a4
000000000007d494	b	0x7d4a4
000000000007d498	b	0x7d4a4
000000000007d49c	b	0x7d4a4
000000000007d4a0	b	0x7d4a4
000000000007d4a4	mov	x19, x0
000000000007d4a8	ldr	x1, [sp, #0x8]
000000000007d4ac	mov	x0, sp
000000000007d4b0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000007d4b4	mov	x0, x19
000000000007d4b8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdSelection::GetActualObjectsBounds(std::__1::function<cs::RectTemplate<double> (CDObject const&)> const&) const`

- **符号原名**：`__ZNK11CdSelection22GetActualObjectsBoundsERKNSt3__18functionIFN2cs12RectTemplateIdEERK8CDObjectEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：179 行

```asm
00000000000810cc	sub	sp, sp, #0xa0
00000000000810d0	stp	x24, x23, [sp, #0x60]
00000000000810d4	stp	x22, x21, [sp, #0x70]
00000000000810d8	stp	x20, x19, [sp, #0x80]
00000000000810dc	stp	x29, x30, [sp, #0x90]
00000000000810e0	add	x29, sp, #0x90
00000000000810e4	mov	x19, x1
00000000000810e8	mov	x21, x0
00000000000810ec	mov	x20, x8
00000000000810f0	movi.2d	v0, #0000000000000000
00000000000810f4	stp	q0, q0, [x8]
00000000000810f8	ldr	x8, [x0]
00000000000810fc	ldr	x8, [x8, #0xf8]
0000000000081100	blr	x8
0000000000081104	ldr	x1, [x21, #0x58]
0000000000081108	add	x23, sp, #0x28
000000000008110c	add	x0, sp, #0x28
0000000000081110	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
0000000000081114	ldr	x8, [x21, #0x58]
0000000000081118	ldr	x8, [x8, #0x10]
000000000008111c	cbz	x8, 0x81320
0000000000081120	ldr	x22, [sp, #0x28]
0000000000081124	add	x21, x23, #0x8
0000000000081128	cmp	x22, x21
000000000008112c	b.eq	0x81180
0000000000081130	ldr	x0, [x22, #0x20]
0000000000081134	ldr	x8, [x0]
0000000000081138	ldr	x8, [x8, #0xc0]
000000000008113c	blr	x8
0000000000081140	tbnz	w0, #0x0, 0x81248
0000000000081144	ldr	x9, [x22, #0x8]
0000000000081148	cbz	x9, 0x8115c
000000000008114c	mov	x8, x9
0000000000081150	ldr	x9, [x9]
0000000000081154	cbnz	x9, 0x8114c
0000000000081158	b	0x81170
000000000008115c	ldr	x8, [x22, #0x10]
0000000000081160	ldr	x9, [x8]
0000000000081164	cmp	x9, x22
0000000000081168	mov	x22, x8
000000000008116c	b.ne	0x8115c
0000000000081170	mov	x22, x8
0000000000081174	cmp	x8, x21
0000000000081178	b.ne	0x81130
000000000008117c	ldr	x22, [sp, #0x28]
0000000000081180	ldr	x0, [x19, #0x18]
0000000000081184	cbz	x0, 0x81354
0000000000081188	ldr	x1, [x22, #0x20]
000000000008118c	ldr	x8, [x0]
0000000000081190	ldr	x9, [x8, #0x30]
0000000000081194	add	x8, sp, #0x40
0000000000081198	blr	x9
000000000008119c	ldp	q0, q1, [sp, #0x40]
00000000000811a0	stp	q0, q1, [x20]
00000000000811a4	ldr	x8, [x22, #0x8]
00000000000811a8	cbz	x8, 0x811bc
00000000000811ac	mov	x23, x8
00000000000811b0	ldr	x8, [x8]
00000000000811b4	cbnz	x8, 0x811ac
00000000000811b8	b	0x811d0
00000000000811bc	ldr	x23, [x22, #0x10]
00000000000811c0	ldr	x8, [x23]
00000000000811c4	cmp	x8, x22
00000000000811c8	mov	x22, x23
00000000000811cc	b.ne	0x811bc
00000000000811d0	cmp	x23, x21
00000000000811d4	b.eq	0x81320
00000000000811d8	ldr	x0, [x19, #0x18]
00000000000811dc	cbz	x0, 0x81344
00000000000811e0	ldr	x1, [x23, #0x20]
00000000000811e4	ldr	x8, [x0]
00000000000811e8	ldr	x9, [x8, #0x30]
00000000000811ec	add	x8, sp, #0x8
00000000000811f0	blr	x9
00000000000811f4	add	x8, sp, #0x40
00000000000811f8	add	x1, sp, #0x8
00000000000811fc	mov	x0, x20
0000000000081200	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
0000000000081204	ldp	q0, q1, [sp, #0x40]
0000000000081208	stp	q0, q1, [x20]
000000000008120c	ldr	x9, [x23, #0x8]
0000000000081210	cbz	x9, 0x81224
0000000000081214	mov	x8, x9
0000000000081218	ldr	x9, [x9]
000000000008121c	cbnz	x9, 0x81214
0000000000081220	b	0x81238
0000000000081224	ldr	x8, [x23, #0x10]
0000000000081228	ldr	x9, [x8]
000000000008122c	cmp	x9, x23
0000000000081230	mov	x23, x8
0000000000081234	b.ne	0x81224
0000000000081238	mov	x23, x8
000000000008123c	cmp	x8, x21
0000000000081240	b.ne	0x811d8
0000000000081244	b	0x81320
0000000000081248	ldr	x0, [x19, #0x18]
000000000008124c	cbz	x0, 0x8135c
0000000000081250	ldr	x1, [x22, #0x20]
0000000000081254	ldr	x8, [x0]
0000000000081258	ldr	x9, [x8, #0x30]
000000000008125c	add	x8, sp, #0x40
0000000000081260	blr	x9
0000000000081264	ldp	q0, q1, [sp, #0x40]
0000000000081268	stp	q0, q1, [x20]
000000000008126c	ldr	x8, [x22, #0x8]
0000000000081270	cbz	x8, 0x81284
0000000000081274	mov	x23, x8
0000000000081278	ldr	x8, [x8]
000000000008127c	cbnz	x8, 0x81274
0000000000081280	b	0x81298
0000000000081284	ldr	x23, [x22, #0x10]
0000000000081288	ldr	x8, [x23]
000000000008128c	cmp	x8, x22
0000000000081290	mov	x22, x23
0000000000081294	b.ne	0x81284
0000000000081298	cmp	x23, x21
000000000008129c	b.eq	0x81320
00000000000812a0	ldr	x0, [x23, #0x20]
00000000000812a4	ldr	x8, [x0]
00000000000812a8	ldr	x8, [x8, #0xc0]
00000000000812ac	blr	x8
00000000000812b0	cbz	w0, 0x812e8
00000000000812b4	ldr	x0, [x19, #0x18]
00000000000812b8	cbz	x0, 0x8134c
00000000000812bc	ldr	x1, [x23, #0x20]
00000000000812c0	ldr	x8, [x0]
00000000000812c4	ldr	x9, [x8, #0x30]
00000000000812c8	add	x8, sp, #0x8
00000000000812cc	blr	x9
00000000000812d0	add	x8, sp, #0x40
00000000000812d4	add	x1, sp, #0x8
00000000000812d8	mov	x0, x20
00000000000812dc	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
00000000000812e0	ldp	q0, q1, [sp, #0x40]
00000000000812e4	stp	q0, q1, [x20]
00000000000812e8	ldr	x9, [x23, #0x8]
00000000000812ec	cbz	x9, 0x81300
00000000000812f0	mov	x8, x9
00000000000812f4	ldr	x9, [x9]
00000000000812f8	cbnz	x9, 0x812f0
00000000000812fc	b	0x81314
0000000000081300	ldr	x8, [x23, #0x10]
0000000000081304	ldr	x9, [x8]
0000000000081308	cmp	x9, x23
000000000008130c	mov	x23, x8
0000000000081310	b.ne	0x81300
0000000000081314	mov	x23, x8
0000000000081318	cmp	x8, x21
000000000008131c	b.ne	0x812a0
0000000000081320	ldr	x1, [sp, #0x30]
0000000000081324	add	x0, sp, #0x28
0000000000081328	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000008132c	ldp	x29, x30, [sp, #0x90]
0000000000081330	ldp	x20, x19, [sp, #0x80]
0000000000081334	ldp	x22, x21, [sp, #0x70]
0000000000081338	ldp	x24, x23, [sp, #0x60]
000000000008133c	add	sp, sp, #0xa0
0000000000081340	ret
0000000000081344	bl	__ZNSt3__125__throw_bad_function_callB8ue170006Ev
0000000000081348	b	0x81360
000000000008134c	bl	__ZNSt3__125__throw_bad_function_callB8ue170006Ev
0000000000081350	b	0x81360
0000000000081354	bl	__ZNSt3__125__throw_bad_function_callB8ue170006Ev
0000000000081358	b	0x81360
000000000008135c	bl	__ZNSt3__125__throw_bad_function_callB8ue170006Ev
0000000000081360	brk	#0x1
0000000000081364	b	0x81380
0000000000081368	b	0x81380
000000000008136c	b	0x81380
0000000000081370	b	0x81380
0000000000081374	b	0x81380
0000000000081378	b	0x81380
000000000008137c	b	0x81380
0000000000081380	mov	x19, x0
0000000000081384	ldr	x1, [sp, #0x30]
0000000000081388	add	x0, sp, #0x28
000000000008138c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000081390	mov	x0, x19
0000000000081394	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdSelection::GetRotationPoint() const`

- **符号原名**：`__ZNK11CdSelection16GetRotationPointEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：161 行

```asm
000000000007ef68	sub	sp, sp, #0x70
000000000007ef6c	stp	x26, x25, [sp, #0x20]
000000000007ef70	stp	x24, x23, [sp, #0x30]
000000000007ef74	stp	x22, x21, [sp, #0x40]
000000000007ef78	stp	x20, x19, [sp, #0x50]
000000000007ef7c	stp	x29, x30, [sp, #0x60]
000000000007ef80	add	x29, sp, #0x60
000000000007ef84	mov	x20, x0
000000000007ef88	mov	x19, x8
000000000007ef8c	mov	x8, sp
000000000007ef90	add	x8, x8, #0x8
000000000007ef94	stp	xzr, xzr, [sp, #0x8]
000000000007ef98	str	x8, [sp]
000000000007ef9c	ldr	x8, [x0]
000000000007efa0	ldr	x8, [x8, #0xf0]
000000000007efa4	blr	x8
000000000007efa8	ldr	x23, [x20, #0x28]
000000000007efac	ldr	x24, [x23], #0x8
000000000007efb0	cmp	x24, x23
000000000007efb4	b.eq	0x7f15c
000000000007efb8	ldr	x8, [x24, #0x20]
000000000007efbc	ldp	x22, x21, [x8, #0xf0]
000000000007efc0	ldr	x8, [x22, #0x18]
000000000007efc4	cbnz	x8, 0x7efd0
000000000007efc8	ldrb	w9, [x22, #0x20]
000000000007efcc	cbz	w9, 0x7f0c8
000000000007efd0	ldr	x9, [x21, #0x18]
000000000007efd4	cbnz	x9, 0x7efe0
000000000007efd8	ldrb	w9, [x21, #0x20]
000000000007efdc	cbz	w9, 0x7f0d4
000000000007efe0	mov	x0, x22
000000000007efe4	bl	__ZNK6CDAtom16GetChemicalBondsEv
000000000007efe8	ldr	x26, [x0]
000000000007efec	mov	x0, x22
000000000007eff0	bl	__ZNK6CDAtom16GetChemicalBondsEv
000000000007eff4	ldr	x8, [x0, #0x8]
000000000007eff8	cmp	x26, x8
000000000007effc	b.eq	0x7f02c
000000000007f000	mov	x25, #0x0
000000000007f004	ldr	x9, [x26]
000000000007f008	ldr	x10, [x9, #0x18]
000000000007f00c	cbnz	x10, 0x7f01c
000000000007f010	ldrb	w9, [x9, #0x20]
000000000007f014	tst	w9, #0xff
000000000007f018	cinc	x25, x25, eq
000000000007f01c	add	x26, x26, #0x8
000000000007f020	cmp	x26, x8
000000000007f024	b.ne	0x7f004
000000000007f028	b	0x7f030
000000000007f02c	mov	x25, #0x0
000000000007f030	mov	x0, x21
000000000007f034	bl	__ZNK6CDAtom16GetChemicalBondsEv
000000000007f038	ldr	x26, [x0]
000000000007f03c	mov	x0, x21
000000000007f040	bl	__ZNK6CDAtom16GetChemicalBondsEv
000000000007f044	ldr	x9, [x0, #0x8]
000000000007f048	cmp	x26, x9
000000000007f04c	b.eq	0x7f07c
000000000007f050	mov	x8, #0x0
000000000007f054	ldr	x10, [x26]
000000000007f058	ldr	x11, [x10, #0x18]
000000000007f05c	cbnz	x11, 0x7f06c
000000000007f060	ldrb	w10, [x10, #0x20]
000000000007f064	tst	w10, #0xff
000000000007f068	cinc	x8, x8, eq
000000000007f06c	add	x26, x26, #0x8
000000000007f070	cmp	x26, x9
000000000007f074	b.ne	0x7f054
000000000007f078	b	0x7f080
000000000007f07c	mov	x8, #0x0
000000000007f080	cmp	x25, #0x1
000000000007f084	b.lt	0x7f0a4
000000000007f088	cbnz	x8, 0x7f0a4
000000000007f08c	str	x22, [sp, #0x18]
000000000007f090	mov	x0, sp
000000000007f094	add	x1, sp, #0x18
000000000007f098	add	x2, sp, #0x18
000000000007f09c	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000007f0a0	b	0x7f114
000000000007f0a4	cbnz	x25, 0x7f114
000000000007f0a8	cmp	x8, #0x1
000000000007f0ac	b.lt	0x7f114
000000000007f0b0	str	x21, [sp, #0x18]
000000000007f0b4	mov	x0, sp
000000000007f0b8	add	x1, sp, #0x18
000000000007f0bc	add	x2, sp, #0x18
000000000007f0c0	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000007f0c4	b	0x7f114
000000000007f0c8	ldr	x8, [x21, #0x18]
000000000007f0cc	cbnz	x8, 0x7f100
000000000007f0d0	b	0x7f0f8
000000000007f0d4	cbnz	x8, 0x7f0e0
000000000007f0d8	ldrb	w8, [x22, #0x20]
000000000007f0dc	cbz	w8, 0x7f0f8
000000000007f0e0	str	x21, [sp, #0x18]
000000000007f0e4	mov	x0, sp
000000000007f0e8	add	x1, sp, #0x18
000000000007f0ec	add	x2, sp, #0x18
000000000007f0f0	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000007f0f4	b	0x7f114
000000000007f0f8	ldrb	w8, [x21, #0x20]
000000000007f0fc	cbz	w8, 0x7f114
000000000007f100	str	x22, [sp, #0x18]
000000000007f104	mov	x0, sp
000000000007f108	add	x1, sp, #0x18
000000000007f10c	add	x2, sp, #0x18
000000000007f110	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000007f114	ldr	x8, [sp, #0x10]
000000000007f118	cmp	x8, #0x1
000000000007f11c	b.hi	0x7f188
000000000007f120	ldr	x10, [x24, #0x8]
000000000007f124	cbz	x10, 0x7f138
000000000007f128	mov	x9, x10
000000000007f12c	ldr	x10, [x10]
000000000007f130	cbnz	x10, 0x7f128
000000000007f134	b	0x7f14c
000000000007f138	ldr	x9, [x24, #0x10]
000000000007f13c	ldr	x10, [x9]
000000000007f140	cmp	x10, x24
000000000007f144	mov	x24, x9
000000000007f148	b.ne	0x7f138
000000000007f14c	mov	x24, x9
000000000007f150	cmp	x9, x23
000000000007f154	b.ne	0x7efb8
000000000007f158	b	0x7f160
000000000007f15c	ldr	x8, [sp, #0x10]
000000000007f160	cmp	x8, #0x1
000000000007f164	b.ne	0x7f188
000000000007f168	ldp	x8, x1, [sp]
000000000007f16c	ldr	x21, [x8, #0x20]
000000000007f170	mov	x0, sp
000000000007f174	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000007f178	cbz	x21, 0x7f194
000000000007f17c	mov	w8, #0x3f
000000000007f180	mov	x20, x21
000000000007f184	b	0x7f198
000000000007f188	ldr	x1, [sp, #0x8]
000000000007f18c	mov	x0, sp
000000000007f190	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000007f194	mov	w8, #0x1a
000000000007f198	ldr	x9, [x20]
000000000007f19c	ldr	x9, [x9, x8, lsl #3]
000000000007f1a0	mov	x8, x19
000000000007f1a4	mov	x0, x20
000000000007f1a8	blr	x9
000000000007f1ac	ldp	x29, x30, [sp, #0x60]
000000000007f1b0	ldp	x20, x19, [sp, #0x50]
000000000007f1b4	ldp	x22, x21, [sp, #0x40]
000000000007f1b8	ldp	x24, x23, [sp, #0x30]
000000000007f1bc	ldp	x26, x25, [sp, #0x20]
000000000007f1c0	add	sp, sp, #0x70
000000000007f1c4	ret
000000000007f1c8	b	0x7f1d4
000000000007f1cc	b	0x7f1d4
000000000007f1d0	b	0x7f1d4
000000000007f1d4	mov	x19, x0
000000000007f1d8	ldr	x1, [sp, #0x8]
000000000007f1dc	mov	x0, sp
000000000007f1e0	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000007f1e4	mov	x0, x19
000000000007f1e8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdSelection::ValidateSomeObjects(long, bool) const`

- **符号原名**：`__ZNK11CdSelection19ValidateSomeObjectsElb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：153 行

```asm
0000000000081f80	sub	sp, sp, #0x90
0000000000081f84	stp	x26, x25, [sp, #0x40]
0000000000081f88	stp	x24, x23, [sp, #0x50]
0000000000081f8c	stp	x22, x21, [sp, #0x60]
0000000000081f90	stp	x20, x19, [sp, #0x70]
0000000000081f94	stp	x29, x30, [sp, #0x80]
0000000000081f98	add	x29, sp, #0x80
0000000000081f9c	mov	x20, x2
0000000000081fa0	mov	x21, x1
0000000000081fa4	mov	x19, x0
0000000000081fa8	bl	__Z16Sys_GetTickCountv
0000000000081fac	mov	x22, x0
0000000000081fb0	ldr	x8, [x19]
0000000000081fb4	ldr	x8, [x8, #0xe0]
0000000000081fb8	mov	x0, x19
0000000000081fbc	blr	x8
0000000000081fc0	ldr	x8, [x19, #0x10]
0000000000081fc4	cbz	w20, 0x81fd8
0000000000081fc8	ldr	x8, [x8, #0x8]
0000000000081fcc	ldp	q0, q1, [x8, #0x240]
0000000000081fd0	stp	q0, q1, [sp, #0x20]
0000000000081fd4	b	0x82000
0000000000081fd8	ldr	x20, [x8, #0x2b0]
0000000000081fdc	ldr	x0, [x8, #0x8]
0000000000081fe0	ldr	x8, [x0]
0000000000081fe4	ldr	x9, [x8, #0x70]
0000000000081fe8	mov	x8, sp
0000000000081fec	blr	x9
0000000000081ff0	add	x8, sp, #0x20
0000000000081ff4	mov	x1, sp
0000000000081ff8	mov	x0, x20
0000000000081ffc	bl	__ZNK8DocScale15CurToInternRectERKN2cs12RectTemplateIiEE
0000000000082000	mov	x0, x19
0000000000082004	bl	__ZNK11CdSelection19GetTitleBeingEditedEv
0000000000082008	mov	x20, x0
000000000008200c	ldr	x8, [x19]
0000000000082010	ldr	x8, [x8, #0x10]
0000000000082014	mov	x0, x19
0000000000082018	blr	x8
000000000008201c	ldr	x25, [x0]
0000000000082020	ldr	x8, [x19]
0000000000082024	ldr	x8, [x8, #0x10]
0000000000082028	mov	x0, x19
000000000008202c	blr	x8
0000000000082030	add	x8, x0, #0x8
0000000000082034	cmp	x25, x8
0000000000082038	b.eq	0x8219c
000000000008203c	mov	w26, #0x0
0000000000082040	mov	w8, w22
0000000000082044	add	x24, x8, x21
0000000000082048	adrp	x21, 1553 ; 0x693000
000000000008204c	add	x21, x21, #0x818
0000000000082050	adrp	x22, 1535 ; 0x681000
0000000000082054	add	x22, x22, #0xf18
0000000000082058	mov	w0, #0x1
000000000008205c	bl	__Z13TickStatusBarl
0000000000082060	ldr	x23, [x25, #0x20]
0000000000082064	ldrb	w8, [x23, #0x39]
0000000000082068	cbnz	w8, 0x82148
000000000008206c	cbz	x20, 0x82094
0000000000082070	ldrb	w8, [x23, #0x38]
0000000000082074	cbnz	w8, 0x82094
0000000000082078	mov	x0, x23
000000000008207c	mov	x1, x21
0000000000082080	mov	x2, x22
0000000000082084	mov	x3, #0x0
0000000000082088	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000008208c	cmp	x20, x0
0000000000082090	b.eq	0x82148
0000000000082094	ldr	x8, [x23]
0000000000082098	ldr	x8, [x8, #0xc0]
000000000008209c	mov	x0, x23
00000000000820a0	blr	x8
00000000000820a4	cbz	w0, 0x82120
00000000000820a8	ldr	x0, [x25, #0x20]
00000000000820ac	ldr	x8, [x0]
00000000000820b0	ldr	x9, [x8, #0x1d0]
00000000000820b4	mov	x8, sp
00000000000820b8	blr	x9
00000000000820bc	ldr	d0, [sp, #0x18]
00000000000820c0	fcmp	d0, #0.0
00000000000820c4	b.eq	0x82120
00000000000820c8	ldr	d1, [sp, #0x8]
00000000000820cc	fcmp	d1, #0.0
00000000000820d0	b.eq	0x82120
00000000000820d4	ldp	d2, d3, [sp, #0x20]
00000000000820d8	ldr	d4, [sp]
00000000000820dc	ldr	d5, [sp, #0x10]
00000000000820e0	fcmp	d4, d2
00000000000820e4	fcsel	d2, d4, d2, gt
00000000000820e8	fcmp	d1, d3
00000000000820ec	fcsel	d1, d1, d3, gt
00000000000820f0	ldp	d3, d4, [sp, #0x30]
00000000000820f4	fcmp	d5, d3
00000000000820f8	fcsel	d3, d5, d3, mi
00000000000820fc	fcmp	d3, d2
0000000000082100	fcsel	d3, d3, d2, gt
0000000000082104	fcmp	d0, d4
0000000000082108	fcsel	d0, d0, d4, mi
000000000008210c	fcmp	d0, d1
0000000000082110	fcsel	d0, d0, d1, gt
0000000000082114	fcmp	d1, d0
0000000000082118	fccmp	d2, d3, #0x4, ne
000000000008211c	b.eq	0x82148
0000000000082120	ldr	x0, [x25, #0x20]
0000000000082124	ldr	x8, [x0]
0000000000082128	ldr	x8, [x8, #0xb8]
000000000008212c	blr	x8
0000000000082130	bl	__Z16Sys_GetTickCountv
0000000000082134	cmp	x24, w0, uxtw
0000000000082138	b.lo	0x821a4
000000000008213c	bl	__Z13EventQ_PeekOSv
0000000000082140	tbnz	w0, #0x0, 0x821a4
0000000000082144	mov	w26, #0x1
0000000000082148	ldr	x8, [x25, #0x8]
000000000008214c	cbz	x8, 0x82160
0000000000082150	mov	x23, x8
0000000000082154	ldr	x8, [x8]
0000000000082158	cbnz	x8, 0x82150
000000000008215c	b	0x82174
0000000000082160	ldr	x23, [x25, #0x10]
0000000000082164	ldr	x8, [x23]
0000000000082168	cmp	x8, x25
000000000008216c	mov	x25, x23
0000000000082170	b.ne	0x82160
0000000000082174	ldr	x8, [x19]
0000000000082178	ldr	x8, [x8, #0x10]
000000000008217c	mov	x0, x19
0000000000082180	blr	x8
0000000000082184	add	x8, x0, #0x8
0000000000082188	mov	x25, x23
000000000008218c	cmp	x23, x8
0000000000082190	b.ne	0x82058
0000000000082194	cmp	w26, #0x1
0000000000082198	b.ge	0x821a8
000000000008219c	mov	w0, #0x0
00000000000821a0	b	0x821c8
00000000000821a4	mov	x23, x25
00000000000821a8	ldr	x8, [x19]
00000000000821ac	ldr	x8, [x8, #0x10]
00000000000821b0	mov	x0, x19
00000000000821b4	blr	x8
00000000000821b8	add	x8, x0, #0x8
00000000000821bc	cmp	x23, x8
00000000000821c0	mov	w8, #-0x1
00000000000821c4	cneg	w0, w8, ne
00000000000821c8	ldp	x29, x30, [sp, #0x80]
00000000000821cc	ldp	x20, x19, [sp, #0x70]
00000000000821d0	ldp	x22, x21, [sp, #0x60]
00000000000821d4	ldp	x24, x23, [sp, #0x50]
00000000000821d8	ldp	x26, x25, [sp, #0x40]
00000000000821dc	add	sp, sp, #0x90
00000000000821e0	ret
```

### `CdSelection::RefreshCachedPages() const`

- **符号原名**：`__ZNK11CdSelection18RefreshCachedPagesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：147 行

```asm
000000000007b258	stp	x26, x25, [sp, #-0x50]!
000000000007b25c	stp	x24, x23, [sp, #0x10]
000000000007b260	stp	x22, x21, [sp, #0x20]
000000000007b264	stp	x20, x19, [sp, #0x30]
000000000007b268	stp	x29, x30, [sp, #0x40]
000000000007b26c	add	x29, sp, #0x40
000000000007b270	ldr	x8, [x0, #0x18]
000000000007b274	cbz	x8, 0x7b290
000000000007b278	ldp	x29, x30, [sp, #0x40]
000000000007b27c	ldp	x20, x19, [sp, #0x30]
000000000007b280	ldp	x22, x21, [sp, #0x20]
000000000007b284	ldp	x24, x23, [sp, #0x10]
000000000007b288	ldp	x26, x25, [sp], #0x50
000000000007b28c	ret
000000000007b290	mov	x19, x0
000000000007b294	mov	w0, #0x18
000000000007b298	bl	0x5759bc ; symbol stub for: __Znwm
000000000007b29c	stp	xzr, xzr, [x0, #0x8]
000000000007b2a0	str	xzr, [x0]
000000000007b2a4	str	x0, [x19, #0x18]
000000000007b2a8	ldr	x8, [x19, #0x10]
000000000007b2ac	cbz	x8, 0x7b278
000000000007b2b0	mov	x20, x0
000000000007b2b4	add	x0, x0, #0x10
000000000007b2b8	mov	w1, #0x1
000000000007b2bc	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP4PageEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000007b2c0	ldr	x8, [x19, #0x10]
000000000007b2c4	add	x9, x0, x1, lsl #3
000000000007b2c8	mov	x10, x0
000000000007b2cc	str	x8, [x10], #0x8
000000000007b2d0	ldp	x11, x8, [x20]
000000000007b2d4	cmp	x8, x11
000000000007b2d8	b.eq	0x7b2f0
000000000007b2dc	ldr	x12, [x8, #-0x8]!
000000000007b2e0	str	x12, [x0, #-0x8]!
000000000007b2e4	cmp	x8, x11
000000000007b2e8	b.ne	0x7b2dc
000000000007b2ec	ldr	x8, [x20]
000000000007b2f0	stp	x0, x10, [x20]
000000000007b2f4	str	x9, [x20, #0x10]
000000000007b2f8	cbz	x8, 0x7b304
000000000007b2fc	mov	x0, x8
000000000007b300	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000007b304	mov	x0, x19
000000000007b308	bl	__ZNK11CdSelection19RefreshCachedTablesEv
000000000007b30c	ldrb	w8, [x19, #0x8]
000000000007b310	cbz	w8, 0x7b278
000000000007b314	ldr	x8, [x19, #0x90]
000000000007b318	ldr	x23, [x8], #0x8
000000000007b31c	cmp	x23, x8
000000000007b320	b.eq	0x7b278
000000000007b324	mov	x21, #0x7ffffffffffffff8
000000000007b328	mov	x22, #0x1fffffffffffffff
000000000007b32c	ldr	x8, [x23, #0x20]
000000000007b330	ldp	x10, x9, [x8, #0x108]
000000000007b334	sub	x9, x9, x10
000000000007b338	lsr	x9, x9, #3
000000000007b33c	sub	w9, w9, #0x1
000000000007b340	ldp	x11, x10, [x8, #0xf0]
000000000007b344	sub	x10, x10, x11
000000000007b348	lsr	x10, x10, #3
000000000007b34c	sub	w10, w10, #0x1
000000000007b350	mul	w9, w10, w9
000000000007b354	cmp	w9, #0x1
000000000007b358	b.lt	0x7b458
000000000007b35c	mov	x24, #0x0
000000000007b360	ldp	x8, x9, [x8, #0x120]
000000000007b364	sub	x9, x9, x8
000000000007b368	cmp	x24, x9, asr #3
000000000007b36c	b.hs	0x7b378
000000000007b370	ldr	x25, [x8, x24, lsl #3]
000000000007b374	b	0x7b37c
000000000007b378	mov	x25, #0x0
000000000007b37c	ldr	x20, [x19, #0x18]
000000000007b380	mov	x0, x20
000000000007b384	ldr	x8, [x0, #0x10]!
000000000007b388	ldur	x9, [x0, #-0x8]
000000000007b38c	cmp	x9, x8
000000000007b390	b.hs	0x7b3a0
000000000007b394	str	x25, [x9], #0x8
000000000007b398	str	x9, [x20, #0x8]
000000000007b39c	b	0x7b424
000000000007b3a0	ldr	x10, [x20]
000000000007b3a4	sub	x9, x9, x10
000000000007b3a8	asr	x26, x9, #3
000000000007b3ac	add	x9, x26, #0x1
000000000007b3b0	lsr	x11, x9, #61
000000000007b3b4	cbnz	x11, 0x7b49c
000000000007b3b8	sub	x8, x8, x10
000000000007b3bc	asr	x10, x8, #2
000000000007b3c0	cmp	x10, x9
000000000007b3c4	csel	x9, x10, x9, hi
000000000007b3c8	cmp	x8, x21
000000000007b3cc	csel	x1, x9, x22, lo
000000000007b3d0	cbz	x1, 0x7b3dc
000000000007b3d4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP4PageEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000007b3d8	b	0x7b3e0
000000000007b3dc	mov	x0, #0x0
000000000007b3e0	add	x9, x0, x26, lsl #3
000000000007b3e4	mov	x10, x9
000000000007b3e8	str	x25, [x10], #0x8
000000000007b3ec	ldp	x11, x8, [x20]
000000000007b3f0	cmp	x8, x11
000000000007b3f4	b.eq	0x7b40c
000000000007b3f8	ldr	x12, [x8, #-0x8]!
000000000007b3fc	str	x12, [x9, #-0x8]!
000000000007b400	cmp	x8, x11
000000000007b404	b.ne	0x7b3f8
000000000007b408	ldr	x8, [x20]
000000000007b40c	add	x11, x0, x1, lsl #3
000000000007b410	stp	x9, x10, [x20]
000000000007b414	str	x11, [x20, #0x10]
000000000007b418	cbz	x8, 0x7b424
000000000007b41c	mov	x0, x8
000000000007b420	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000007b424	add	x24, x24, #0x1
000000000007b428	ldr	x8, [x23, #0x20]
000000000007b42c	ldp	x10, x9, [x8, #0x108]
000000000007b430	sub	x9, x9, x10
000000000007b434	lsr	x9, x9, #3
000000000007b438	sub	w9, w9, #0x1
000000000007b43c	ldp	x11, x10, [x8, #0xf0]
000000000007b440	sub	x10, x10, x11
000000000007b444	lsr	x10, x10, #3
000000000007b448	sub	w10, w10, #0x1
000000000007b44c	mul	w9, w10, w9
000000000007b450	cmp	x24, w9, sxtw
000000000007b454	b.lt	0x7b360
000000000007b458	ldr	x9, [x23, #0x8]
000000000007b45c	cbz	x9, 0x7b470
000000000007b460	mov	x8, x9
000000000007b464	ldr	x9, [x9]
000000000007b468	cbnz	x9, 0x7b460
000000000007b46c	b	0x7b484
000000000007b470	ldr	x8, [x23, #0x10]
000000000007b474	ldr	x9, [x8]
000000000007b478	cmp	x9, x23
000000000007b47c	mov	x23, x8
000000000007b480	b.ne	0x7b470
000000000007b484	ldr	x9, [x19, #0x90]
000000000007b488	add	x9, x9, #0x8
000000000007b48c	mov	x23, x8
000000000007b490	cmp	x8, x9
000000000007b494	b.ne	0x7b32c
000000000007b498	b	0x7b278
000000000007b49c	mov	x0, x20
000000000007b4a0	bl	__ZNKSt3__16vectorIP4PageNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
```

### `CdSelection::ColorUsed() const`

- **符号原名**：`__ZNK11CdSelection9ColorUsedEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：147 行

```asm
0000000000083b1c	sub	sp, sp, #0x50
0000000000083b20	stp	x24, x23, [sp, #0x10]
0000000000083b24	stp	x22, x21, [sp, #0x20]
0000000000083b28	stp	x20, x19, [sp, #0x30]
0000000000083b2c	stp	x29, x30, [sp, #0x40]
0000000000083b30	add	x29, sp, #0x40
0000000000083b34	mov	x19, x0
0000000000083b38	bl	__ZNK11CdSelection33RefreshCachedAllSelectableObjectsEv
0000000000083b3c	ldr	x8, [x19, #0x68]
0000000000083b40	ldr	x20, [x8], #0x8
0000000000083b44	cmp	x20, x8
0000000000083b48	b.eq	0x83bac
0000000000083b4c	ldr	x0, [x20, #0x20]
0000000000083b50	ldr	x8, [x0]
0000000000083b54	ldr	x9, [x8, #0x308]
0000000000083b58	mov	x8, sp
0000000000083b5c	blr	x9
0000000000083b60	ldr	w8, [sp, #0x8]
0000000000083b64	cmp	w8, #0x1
0000000000083b68	b.eq	0x83d40
0000000000083b6c	ldr	x9, [x20, #0x8]
0000000000083b70	cbz	x9, 0x83b84
0000000000083b74	mov	x8, x9
0000000000083b78	ldr	x9, [x9]
0000000000083b7c	cbnz	x9, 0x83b74
0000000000083b80	b	0x83b98
0000000000083b84	ldr	x8, [x20, #0x10]
0000000000083b88	ldr	x9, [x8]
0000000000083b8c	cmp	x9, x20
0000000000083b90	mov	x20, x8
0000000000083b94	b.ne	0x83b84
0000000000083b98	ldr	x9, [x19, #0x68]
0000000000083b9c	add	x9, x9, #0x8
0000000000083ba0	mov	x20, x8
0000000000083ba4	cmp	x8, x9
0000000000083ba8	b.ne	0x83b4c
0000000000083bac	mov	x0, x19
0000000000083bb0	bl	__ZNK11CdSelection21RefreshCachedGraphicsEv
0000000000083bb4	ldr	x8, [x19, #0x40]
0000000000083bb8	ldr	x23, [x8], #0x8
0000000000083bbc	cmp	x23, x8
0000000000083bc0	b.eq	0x83c7c
0000000000083bc4	adrp	x20, 1558 ; 0x699000
0000000000083bc8	add	x20, x20, #0xfa8
0000000000083bcc	adrp	x21, 1559 ; 0x69a000
0000000000083bd0	add	x21, x21, #0xb60
0000000000083bd4	ldr	x22, [x23, #0x20]
0000000000083bd8	ldr	x8, [x22]
0000000000083bdc	ldr	x8, [x8, #0x510]
0000000000083be0	mov	x0, x22
0000000000083be4	blr	x8
0000000000083be8	tbnz	w0, #0x0, 0x83d40
0000000000083bec	ldr	x8, [x22]
0000000000083bf0	ldr	x8, [x8, #0x518]
0000000000083bf4	mov	x0, x22
0000000000083bf8	blr	x8
0000000000083bfc	tbnz	w0, #0x0, 0x83d40
0000000000083c00	ldrb	w8, [x22, #0x38]
0000000000083c04	cbnz	w8, 0x83c3c
0000000000083c08	mov	x0, x22
0000000000083c0c	mov	x1, x20
0000000000083c10	mov	x2, x21
0000000000083c14	mov	x3, #0x0
0000000000083c18	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000083c1c	cbz	x0, 0x83c3c
0000000000083c20	ldr	w8, [x0, #0x1a4]
0000000000083c24	mov	w22, #0x1
0000000000083c28	sub	w9, w8, #0x3
0000000000083c2c	cmp	w9, #0x6
0000000000083c30	b.lo	0x83d4c
0000000000083c34	cmp	w8, #0x102
0000000000083c38	b.eq	0x83d4c
0000000000083c3c	ldr	x9, [x23, #0x8]
0000000000083c40	cbz	x9, 0x83c54
0000000000083c44	mov	x8, x9
0000000000083c48	ldr	x9, [x9]
0000000000083c4c	cbnz	x9, 0x83c44
0000000000083c50	b	0x83c68
0000000000083c54	ldr	x8, [x23, #0x10]
0000000000083c58	ldr	x9, [x8]
0000000000083c5c	cmp	x9, x23
0000000000083c60	mov	x23, x8
0000000000083c64	b.ne	0x83c54
0000000000083c68	ldr	x9, [x19, #0x40]
0000000000083c6c	add	x9, x9, #0x8
0000000000083c70	mov	x23, x8
0000000000083c74	cmp	x8, x9
0000000000083c78	b.ne	0x83bd4
0000000000083c7c	mov	x0, x19
0000000000083c80	bl	__ZNK11CdSelection22RefreshCachedTextItemsEv
0000000000083c84	ldr	x8, [x19, #0x78]
0000000000083c88	ldr	x23, [x8], #0x8
0000000000083c8c	cmp	x23, x8
0000000000083c90	b.eq	0x83d48
0000000000083c94	mov	x21, #-0x3333333333333334
0000000000083c98	movk	x21, #0xcccd
0000000000083c9c	ldr	x8, [x23, #0x20]
0000000000083ca0	ldp	x8, x9, [x8, #0x108]
0000000000083ca4	sub	x9, x9, x8
0000000000083ca8	asr	x9, x9, #3
0000000000083cac	mul	x9, x9, x21
0000000000083cb0	cmp	x9, #0x2
0000000000083cb4	b.lo	0x83cf8
0000000000083cb8	add	x20, x8, #0x3c
0000000000083cbc	sub	x8, x20, #0x14
0000000000083cc0	ldr	x9, [x23, #0x20]
0000000000083cc4	ldr	x9, [x9, #0x110]
0000000000083cc8	cmp	x8, x9
0000000000083ccc	b.eq	0x83cf8
0000000000083cd0	mov	w22, #0x1
0000000000083cd4	mov	x0, sp
0000000000083cd8	mov	w1, #0x1
0000000000083cdc	bl	__ZN7CDColorC1E11ColorMethod
0000000000083ce0	mov	x1, sp
0000000000083ce4	mov	x0, x20
0000000000083ce8	bl	__ZNK7CDColoreqERKS_
0000000000083cec	add	x20, x20, #0x28
0000000000083cf0	tbz	w0, #0x0, 0x83cbc
0000000000083cf4	b	0x83d4c
0000000000083cf8	ldr	x9, [x23, #0x8]
0000000000083cfc	cbz	x9, 0x83d10
0000000000083d00	mov	x8, x9
0000000000083d04	ldr	x9, [x9]
0000000000083d08	cbnz	x9, 0x83d00
0000000000083d0c	b	0x83d24
0000000000083d10	ldr	x8, [x23, #0x10]
0000000000083d14	ldr	x9, [x8]
0000000000083d18	cmp	x9, x23
0000000000083d1c	mov	x23, x8
0000000000083d20	b.ne	0x83d10
0000000000083d24	mov	w22, #0x0
0000000000083d28	ldr	x9, [x19, #0x78]
0000000000083d2c	add	x9, x9, #0x8
0000000000083d30	mov	x23, x8
0000000000083d34	cmp	x8, x9
0000000000083d38	b.ne	0x83c9c
0000000000083d3c	b	0x83d4c
0000000000083d40	mov	w22, #0x1
0000000000083d44	b	0x83d4c
0000000000083d48	mov	w22, #0x0
0000000000083d4c	mov	x0, x22
0000000000083d50	ldp	x29, x30, [sp, #0x40]
0000000000083d54	ldp	x20, x19, [sp, #0x30]
0000000000083d58	ldp	x22, x21, [sp, #0x20]
0000000000083d5c	ldp	x24, x23, [sp, #0x10]
0000000000083d60	add	sp, sp, #0x50
0000000000083d64	ret
```

### `CdSelection::Invalidate() const`

- **符号原名**：`__ZNK11CdSelection10InvalidateEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：141 行

```asm
000000000007a65c	stp	x20, x19, [sp, #-0x20]!
000000000007a660	stp	x29, x30, [sp, #0x10]
000000000007a664	add	x29, sp, #0x10
000000000007a668	mov	x19, x0
000000000007a66c	ldrb	w8, [x0, #0x22c]
000000000007a670	cbz	w8, 0x7a684
000000000007a674	ldr	w8, [x19, #0x230]
000000000007a678	add	w8, w8, #0x1
000000000007a67c	str	w8, [x19, #0x230]
000000000007a680	b	0x7a68c
000000000007a684	ldrb	w8, [x19, #0x9]
000000000007a688	cbz	w8, 0x7a698
000000000007a68c	ldp	x29, x30, [sp, #0x10]
000000000007a690	ldp	x20, x19, [sp], #0x20
000000000007a694	ret
000000000007a698	mov	x0, x19
000000000007a69c	ldr	x1, [x0, #0x18]!
000000000007a6a0	str	wzr, [x0, #0x218]
000000000007a6a4	str	xzr, [x0]
000000000007a6a8	cbz	x1, 0x7a6b0
000000000007a6ac	bl	__ZNKSt3__114default_deleteINS_6vectorIP4PageNS_9allocatorIS3_EEEEEclB8ue170006EPS6_
000000000007a6b0	add	x0, x19, #0x20
000000000007a6b4	mov	x1, #0x0
000000000007a6b8	bl	__ZNSt3__110unique_ptrI11CDObjectSetI6CDAtomENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a6bc	add	x0, x19, #0x28
000000000007a6c0	mov	x1, #0x0
000000000007a6c4	bl	__ZNSt3__110unique_ptrI11CDObjectSetI6CDBondENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a6c8	add	x0, x19, #0x30
000000000007a6cc	mov	x1, #0x0
000000000007a6d0	bl	__ZNSt3__110unique_ptrI11CDObjectSetI7CDArrowENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a6d4	add	x0, x19, #0x38
000000000007a6d8	mov	x1, #0x0
000000000007a6dc	bl	__ZNSt3__110unique_ptrI11CDObjectSetI9CDBracketENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a6e0	add	x0, x19, #0x40
000000000007a6e4	mov	x1, #0x0
000000000007a6e8	bl	__ZNSt3__110unique_ptrI11CDObjectSetI9CDGraphicENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a6ec	add	x0, x19, #0x48
000000000007a6f0	mov	x1, #0x0
000000000007a6f4	bl	__ZNSt3__110unique_ptrI11CDObjectSetI8CDSymbolENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a6f8	add	x0, x19, #0x50
000000000007a6fc	mov	x1, #0x0
000000000007a700	bl	__ZNSt3__110unique_ptrI11CDObjectSetI8CDSplineENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a704	add	x0, x19, #0x58
000000000007a708	mov	x1, #0x0
000000000007a70c	bl	__ZNSt3__110unique_ptrI11CDObjectSetI8CDObjectENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a710	add	x0, x19, #0x60
000000000007a714	mov	x1, #0x0
000000000007a718	bl	__ZNSt3__110unique_ptrINS_3setIP8CDObject6CDlessNS_9allocatorIS3_EEEENS_14default_deleteIS7_EEE5resetB8ue170006EPS7_
000000000007a71c	add	x0, x19, #0x68
000000000007a720	mov	x1, #0x0
000000000007a724	bl	__ZNSt3__110unique_ptrI11CDObjectSetI8CDObjectENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a728	add	x0, x19, #0x70
000000000007a72c	mov	x1, #0x0
000000000007a730	bl	__ZNSt3__110unique_ptrI11CDObjectSetI6CDTextENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a734	add	x0, x19, #0x78
000000000007a738	mov	x1, #0x0
000000000007a73c	bl	__ZNSt3__110unique_ptrI11CDObjectSetI6CDTextENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a740	add	x0, x19, #0x80
000000000007a744	mov	x1, #0x0
000000000007a748	bl	__ZNSt3__110unique_ptrI11CDObjectSetI11CDObjectTagENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a74c	add	x0, x19, #0x88
000000000007a750	mov	x1, #0x0
000000000007a754	bl	__ZNSt3__110unique_ptrI11CDObjectSetI15CDPictLikeThingENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a758	add	x0, x19, #0x90
000000000007a75c	mov	x1, #0x0
000000000007a760	bl	__ZNSt3__110unique_ptrI11CDObjectSetI7CDTableENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a764	add	x0, x19, #0x98
000000000007a768	mov	x1, #0x0
000000000007a76c	bl	__ZNSt3__110unique_ptrI11CDObjectSetI16CDGroupLikeThingENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a770	add	x0, x19, #0xa0
000000000007a774	mov	x1, #0x0
000000000007a778	bl	__ZNSt3__110unique_ptrI11CDObjectSetI10CDFragmentENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a77c	add	x0, x19, #0xa8
000000000007a780	mov	x1, #0x0
000000000007a784	bl	__ZNSt3__110unique_ptrI11CDObjectSetI10CDFragmentENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a788	add	x0, x19, #0xb0
000000000007a78c	mov	x1, #0x0
000000000007a790	bl	__ZNSt3__110unique_ptrI11CDObjectSetI6CDTextENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a794	add	x0, x19, #0xb8
000000000007a798	mov	x1, #0x0
000000000007a79c	bl	__ZNSt3__110unique_ptrI11CDObjectSetI6CDAtomENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a7a0	add	x0, x19, #0xc0
000000000007a7a4	mov	x1, #0x0
000000000007a7a8	bl	__ZNSt3__110unique_ptrI11CDObjectSetI10CDAltGroupENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a7ac	add	x0, x19, #0xc8
000000000007a7b0	mov	x1, #0x0
000000000007a7b4	bl	__ZNSt3__110unique_ptrI11CDObjectSetI10CDGeometryENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a7b8	add	x0, x19, #0xd0
000000000007a7bc	mov	x1, #0x0
000000000007a7c0	bl	__ZNSt3__110unique_ptrI11CDObjectSetI12CDConstraintENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a7c4	add	x0, x19, #0xd8
000000000007a7c8	mov	x1, #0x0
000000000007a7cc	bl	__ZNSt3__110unique_ptrI11CDObjectSetI10CDTLCPlateENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a7d0	add	x0, x19, #0xe0
000000000007a7d4	mov	x1, #0x0
000000000007a7d8	bl	__ZNSt3__110unique_ptrI11CDObjectSetI10CDGEPPlateENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a7dc	add	x0, x19, #0xe8
000000000007a7e0	mov	x1, #0x0
000000000007a7e4	bl	__ZNSt3__110unique_ptrINS_3setIP18CDChemicalPropertyNS_4lessIS3_EENS_9allocatorIS3_EEEENS_14default_deleteIS8_EEE5resetB8ue170006EPS8_
000000000007a7e8	add	x0, x19, #0xf0
000000000007a7ec	mov	x1, #0x0
000000000007a7f0	bl	__ZNSt3__110unique_ptrINS_3mapIP10CDFragment11CDObjectSetI8CDObjectENS_4lessIS3_EENS_9allocatorINS_4pairIKS3_S6_EEEEEENS_14default_deleteISE_EEE5resetB8ue170006EPSE_
000000000007a7f4	add	x0, x19, #0xf8
000000000007a7f8	mov	x1, #0x0
000000000007a7fc	bl	__ZNSt3__110unique_ptrI11CDObjectSetI19CDStoichiometryGridENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a800	add	x0, x19, #0x100
000000000007a804	mov	x1, #0x0
000000000007a808	bl	__ZNSt3__110unique_ptrI11CDObjectSetI12CDPlasmidMapENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a80c	add	x0, x19, #0x108
000000000007a810	mov	x1, #0x0
000000000007a814	bl	__ZNSt3__110unique_ptrI11CDObjectSetI8CDRLogicENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000007a818	ldr	x1, [x19, #0x110]
000000000007a81c	str	xzr, [x19, #0x110]
000000000007a820	cbz	x1, 0x7a82c
000000000007a824	add	x0, x19, #0x110
000000000007a828	bl	__ZNKSt3__114default_deleteINS_6vectorIP16CMultiCenterNodeNS_9allocatorIS3_EEEEEclB8ue170006EPS6_
000000000007a82c	add	x0, x19, #0x1a8
000000000007a830	mov	x1, #0x0
000000000007a834	bl	__ZNSt3__110unique_ptrINS_3setI19FontFamilyVariationNS_4lessIS2_EENS_9allocatorIS2_EEEENS_14default_deleteIS7_EEE5resetB8ue170006EPS7_
000000000007a838	ldr	x8, [x19]
000000000007a83c	ldr	x8, [x8, #0x30]
000000000007a840	mov	x0, x19
000000000007a844	blr	x8
000000000007a848	ldr	x8, [x19]
000000000007a84c	ldr	x8, [x8, #0x20]
000000000007a850	mov	x0, x19
000000000007a854	blr	x8
000000000007a858	mov	w8, #-0x1
000000000007a85c	str	w8, [x19, #0x14c]
000000000007a860	mov	x8, #-0x4010000000000000
000000000007a864	str	x8, [x19, #0x158]
000000000007a868	adrp	x8, 1621 ; 0x6cf000
000000000007a86c	ldr	x9, [x8, #0xd08]
000000000007a870	add	x9, x9, #0x1
000000000007a874	str	x9, [x8, #0xd08]
000000000007a878	str	x9, [x19, #0x218]
000000000007a87c	mov	w8, #0x1
000000000007a880	strb	w8, [x19, #0x9]
000000000007a884	ldp	x29, x30, [sp, #0x10]
000000000007a888	ldp	x20, x19, [sp], #0x20
000000000007a88c	b	__Z12App_InvalGUIv
```

### `CdSelection::RefreshCachedAllSelectableObjects() const`

- **符号原名**：`__ZNK11CdSelection33RefreshCachedAllSelectableObjectsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：135 行

```asm
000000000007cfd4	sub	sp, sp, #0x50
000000000007cfd8	stp	x24, x23, [sp, #0x10]
000000000007cfdc	stp	x22, x21, [sp, #0x20]
000000000007cfe0	stp	x20, x19, [sp, #0x30]
000000000007cfe4	stp	x29, x30, [sp, #0x40]
000000000007cfe8	add	x29, sp, #0x40
000000000007cfec	mov	x20, x0
000000000007cff0	ldr	x8, [x20, #0x68]!
000000000007cff4	cbz	x8, 0x7d010
000000000007cff8	ldp	x29, x30, [sp, #0x40]
000000000007cffc	ldp	x20, x19, [sp, #0x30]
000000000007d000	ldp	x22, x21, [sp, #0x20]
000000000007d004	ldp	x24, x23, [sp, #0x10]
000000000007d008	add	sp, sp, #0x50
000000000007d00c	ret
000000000007d010	mov	x19, x0
000000000007d014	ldr	x8, [x0]
000000000007d018	ldr	x8, [x8, #0xf8]
000000000007d01c	blr	x8
000000000007d020	mov	x0, x19
000000000007d024	bl	__ZNK11CdSelection18ValidateAllObjectsEv
000000000007d028	mov	x0, x20
000000000007d02c	bl	__Z14AllocateIfNullI11CDObjectSetI8CDObjectEEvRNSt3__110unique_ptrIT_NS3_14default_deleteIS5_EEEE
000000000007d030	ldr	x21, [x19, #0x68]
000000000007d034	mov	x22, x21
000000000007d038	ldr	x1, [x22, #0x8]!
000000000007d03c	mov	x0, x21
000000000007d040	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000007d044	str	x22, [x21]
000000000007d048	str	xzr, [x21, #0x10]
000000000007d04c	str	xzr, [x22]
000000000007d050	ldr	x8, [x19]
000000000007d054	ldr	x8, [x8, #0x10]
000000000007d058	mov	x0, x19
000000000007d05c	blr	x8
000000000007d060	mov	x21, x0
000000000007d064	ldr	x23, [x21], #0x8
000000000007d068	cmp	x23, x21
000000000007d06c	b.eq	0x7d0ec
000000000007d070	ldr	x22, [x23, #0x20]
000000000007d074	ldr	x8, [x22]
000000000007d078	ldr	x8, [x8, #0x100]
000000000007d07c	mov	x0, x22
000000000007d080	blr	x8
000000000007d084	cbz	w0, 0x7d0b4
000000000007d088	ldr	x8, [x19]
000000000007d08c	ldr	x8, [x8, #0x68]
000000000007d090	mov	x0, x19
000000000007d094	mov	x1, x22
000000000007d098	blr	x8
000000000007d09c	cbz	w0, 0x7d0b4
000000000007d0a0	ldr	x0, [x20]
000000000007d0a4	str	x22, [sp, #0x8]
000000000007d0a8	add	x1, sp, #0x8
000000000007d0ac	add	x2, sp, #0x8
000000000007d0b0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000007d0b4	ldr	x9, [x23, #0x8]
000000000007d0b8	cbz	x9, 0x7d0cc
000000000007d0bc	mov	x8, x9
000000000007d0c0	ldr	x9, [x9]
000000000007d0c4	cbnz	x9, 0x7d0bc
000000000007d0c8	b	0x7d0e0
000000000007d0cc	ldr	x8, [x23, #0x10]
000000000007d0d0	ldr	x9, [x8]
000000000007d0d4	cmp	x9, x23
000000000007d0d8	mov	x23, x8
000000000007d0dc	b.ne	0x7d0cc
000000000007d0e0	mov	x23, x8
000000000007d0e4	cmp	x8, x21
000000000007d0e8	b.ne	0x7d070
000000000007d0ec	ldr	x8, [x19, #0x18]
000000000007d0f0	ldr	x21, [x8]
000000000007d0f4	ldr	x9, [x8, #0x8]
000000000007d0f8	cmp	x21, x9
000000000007d0fc	b.eq	0x7cff8
000000000007d100	ldr	x9, [x21]
000000000007d104	ldr	x22, [x9, #0xc8]
000000000007d108	add	x9, x9, #0xd0
000000000007d10c	cmp	x22, x9
000000000007d110	b.eq	0x7d1e8
000000000007d114	ldr	x8, [x22, #0x20]
000000000007d118	ldr	x23, [x8, #0xb0]
000000000007d11c	add	x8, x8, #0xb8
000000000007d120	cmp	x23, x8
000000000007d124	b.eq	0x7d1a4
000000000007d128	ldr	x1, [x23, #0x20]
000000000007d12c	cbz	x1, 0x7d164
000000000007d130	ldrb	w8, [x1, #0x38]
000000000007d134	cbnz	w8, 0x7d164
000000000007d138	ldr	x8, [x19]
000000000007d13c	ldr	x8, [x8, #0x68]
000000000007d140	mov	x0, x19
000000000007d144	blr	x8
000000000007d148	cbz	w0, 0x7d164
000000000007d14c	ldr	x0, [x20]
000000000007d150	ldr	x8, [x23, #0x20]
000000000007d154	str	x8, [sp, #0x8]
000000000007d158	add	x1, sp, #0x8
000000000007d15c	add	x2, sp, #0x8
000000000007d160	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000007d164	ldr	x9, [x23, #0x8]
000000000007d168	cbz	x9, 0x7d17c
000000000007d16c	mov	x8, x9
000000000007d170	ldr	x9, [x9]
000000000007d174	cbnz	x9, 0x7d16c
000000000007d178	b	0x7d190
000000000007d17c	ldr	x8, [x23, #0x10]
000000000007d180	ldr	x9, [x8]
000000000007d184	cmp	x9, x23
000000000007d188	mov	x23, x8
000000000007d18c	b.ne	0x7d17c
000000000007d190	ldr	x9, [x22, #0x20]
000000000007d194	add	x9, x9, #0xb8
000000000007d198	mov	x23, x8
000000000007d19c	cmp	x8, x9
000000000007d1a0	b.ne	0x7d128
000000000007d1a4	ldr	x9, [x22, #0x8]
000000000007d1a8	cbz	x9, 0x7d1bc
000000000007d1ac	mov	x8, x9
000000000007d1b0	ldr	x9, [x9]
000000000007d1b4	cbnz	x9, 0x7d1ac
000000000007d1b8	b	0x7d1d0
000000000007d1bc	ldr	x8, [x22, #0x10]
000000000007d1c0	ldr	x9, [x8]
000000000007d1c4	cmp	x9, x22
000000000007d1c8	mov	x22, x8
000000000007d1cc	b.ne	0x7d1bc
000000000007d1d0	ldr	x9, [x21]
000000000007d1d4	add	x9, x9, #0xd0
000000000007d1d8	mov	x22, x8
000000000007d1dc	cmp	x8, x9
000000000007d1e0	b.ne	0x7d114
000000000007d1e4	ldr	x8, [x19, #0x18]
000000000007d1e8	add	x21, x21, #0x8
000000000007d1ec	b	0x7d0f4
```

### `CdSelection::RefreshCachedTables() const`

- **符号原名**：`__ZNK11CdSelection19RefreshCachedTablesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：131 行

```asm
000000000007afec	sub	sp, sp, #0x70
000000000007aff0	stp	x28, x27, [sp, #0x10]
000000000007aff4	stp	x26, x25, [sp, #0x20]
000000000007aff8	stp	x24, x23, [sp, #0x30]
000000000007affc	stp	x22, x21, [sp, #0x40]
000000000007b000	stp	x20, x19, [sp, #0x50]
000000000007b004	stp	x29, x30, [sp, #0x60]
000000000007b008	add	x29, sp, #0x60
000000000007b00c	mov	x20, x0
000000000007b010	ldr	x8, [x20, #0x90]!
000000000007b014	cbnz	x8, 0x7b1d8
000000000007b018	mov	x19, x0
000000000007b01c	mov	x0, x20
000000000007b020	bl	__Z14AllocateIfNullI11CDObjectSetI7CDTableEEvRNSt3__110unique_ptrIT_NS3_14default_deleteIS5_EEEE
000000000007b024	ldr	x8, [x19, #0x10]
000000000007b028	cbz	x8, 0x7b1d8
000000000007b02c	ldr	x21, [x8, #0x168]
000000000007b030	ldr	x8, [x8, #0x170]
000000000007b034	cmp	x21, x8
000000000007b038	b.eq	0x7b078
000000000007b03c	ldr	x1, [x21]
000000000007b040	ldr	x8, [x19]
000000000007b044	ldr	x8, [x8, #0x68]
000000000007b048	mov	x0, x19
000000000007b04c	blr	x8
000000000007b050	cbz	w0, 0x7b06c
000000000007b054	ldr	x0, [x20]
000000000007b058	ldr	x8, [x21]
000000000007b05c	str	x8, [sp, #0x8]
000000000007b060	add	x1, sp, #0x8
000000000007b064	add	x2, sp, #0x8
000000000007b068	bl	__ZNSt3__16__treeIP7CDTable16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000007b06c	add	x21, x21, #0x8
000000000007b070	ldr	x8, [x19, #0x10]
000000000007b074	b	0x7b030
000000000007b078	ldrb	w8, [x19, #0x8]
000000000007b07c	cbz	w8, 0x7b1d4
000000000007b080	ldr	x8, [x20]
000000000007b084	ldr	x22, [x8], #0x8
000000000007b088	cmp	x22, x8
000000000007b08c	b.eq	0x7b1d4
000000000007b090	ldr	x8, [x22, #0x20]
000000000007b094	ldp	x10, x9, [x8, #0x108]
000000000007b098	sub	x9, x9, x10
000000000007b09c	lsr	x9, x9, #3
000000000007b0a0	sub	w9, w9, #0x1
000000000007b0a4	ldp	x8, x10, [x8, #0xf0]
000000000007b0a8	sub	x8, x10, x8
000000000007b0ac	lsr	x8, x8, #3
000000000007b0b0	sub	w8, w8, #0x1
000000000007b0b4	mul	w23, w8, w9
000000000007b0b8	cmp	w23, #0x1
000000000007b0bc	b.lt	0x7b194
000000000007b0c0	mov	x24, #0x0
000000000007b0c4	ldr	x8, [x22, #0x20]
000000000007b0c8	ldp	x8, x9, [x8, #0x120]
000000000007b0cc	sub	x9, x9, x8
000000000007b0d0	cmp	x24, x9, asr #3
000000000007b0d4	b.hs	0x7b0e0
000000000007b0d8	ldr	x25, [x8, x24, lsl #3]
000000000007b0dc	b	0x7b0e4
000000000007b0e0	mov	x25, #0x0
000000000007b0e4	add	x21, x25, #0xa40
000000000007b0e8	mov	x0, x21
000000000007b0ec	bl	__ZNK11CdSelection19RefreshCachedTablesEv
000000000007b0f0	ldr	x8, [x25, #0xad0]
000000000007b0f4	ldr	x26, [x8]
000000000007b0f8	mov	x0, x21
000000000007b0fc	bl	__ZNK11CdSelection19RefreshCachedTablesEv
000000000007b100	ldr	x8, [x25, #0xad0]
000000000007b104	add	x8, x8, #0x8
000000000007b108	cmp	x26, x8
000000000007b10c	b.eq	0x7b188
000000000007b110	ldr	x1, [x26, #0x20]
000000000007b114	ldr	x8, [x19]
000000000007b118	ldr	x8, [x8, #0x68]
000000000007b11c	mov	x0, x19
000000000007b120	blr	x8
000000000007b124	cbz	w0, 0x7b140
000000000007b128	ldr	x0, [x20]
000000000007b12c	ldr	x8, [x26, #0x20]
000000000007b130	str	x8, [sp, #0x8]
000000000007b134	add	x1, sp, #0x8
000000000007b138	add	x2, sp, #0x8
000000000007b13c	bl	__ZNSt3__16__treeIP7CDTable16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000007b140	ldr	x8, [x26, #0x8]
000000000007b144	cbz	x8, 0x7b158
000000000007b148	mov	x27, x8
000000000007b14c	ldr	x8, [x8]
000000000007b150	cbnz	x8, 0x7b148
000000000007b154	b	0x7b16c
000000000007b158	ldr	x27, [x26, #0x10]
000000000007b15c	ldr	x8, [x27]
000000000007b160	cmp	x8, x26
000000000007b164	mov	x26, x27
000000000007b168	b.ne	0x7b158
000000000007b16c	mov	x0, x21
000000000007b170	bl	__ZNK11CdSelection19RefreshCachedTablesEv
000000000007b174	ldr	x8, [x25, #0xad0]
000000000007b178	add	x8, x8, #0x8
000000000007b17c	mov	x26, x27
000000000007b180	cmp	x27, x8
000000000007b184	b.ne	0x7b110
000000000007b188	add	x24, x24, #0x1
000000000007b18c	cmp	x24, x23
000000000007b190	b.ne	0x7b0c4
000000000007b194	ldr	x9, [x22, #0x8]
000000000007b198	cbz	x9, 0x7b1ac
000000000007b19c	mov	x8, x9
000000000007b1a0	ldr	x9, [x9]
000000000007b1a4	cbnz	x9, 0x7b19c
000000000007b1a8	b	0x7b1c0
000000000007b1ac	ldr	x8, [x22, #0x10]
000000000007b1b0	ldr	x9, [x8]
000000000007b1b4	cmp	x9, x22
000000000007b1b8	mov	x22, x8
000000000007b1bc	b.ne	0x7b1ac
000000000007b1c0	ldr	x9, [x20]
000000000007b1c4	add	x9, x9, #0x8
000000000007b1c8	mov	x22, x8
000000000007b1cc	cmp	x8, x9
000000000007b1d0	b.ne	0x7b090
000000000007b1d4	strb	wzr, [x19, #0x9]
000000000007b1d8	ldp	x29, x30, [sp, #0x60]
000000000007b1dc	ldp	x20, x19, [sp, #0x50]
000000000007b1e0	ldp	x22, x21, [sp, #0x40]
000000000007b1e4	ldp	x24, x23, [sp, #0x30]
000000000007b1e8	ldp	x26, x25, [sp, #0x20]
000000000007b1ec	ldp	x28, x27, [sp, #0x10]
000000000007b1f0	add	sp, sp, #0x70
000000000007b1f4	ret
```

### `CdSelection::CanBeFlattened() const`

- **符号原名**：`__ZNK11CdSelection14CanBeFlattenedEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：118 行

```asm
000000000007f408	stp	x22, x21, [sp, #-0x30]!
000000000007f40c	stp	x20, x19, [sp, #0x10]
000000000007f410	stp	x29, x30, [sp, #0x20]
000000000007f414	add	x29, sp, #0x20
000000000007f418	mov	x19, x0
000000000007f41c	bl	__ZNK11CdSelection33RefreshCachedAllSelectableObjectsEv
000000000007f420	ldr	x8, [x19, #0x68]
000000000007f424	ldr	x20, [x8]
000000000007f428	mov	x0, x19
000000000007f42c	bl	__ZNK11CdSelection33RefreshCachedAllSelectableObjectsEv
000000000007f430	ldr	x8, [x19, #0x68]
000000000007f434	add	x8, x8, #0x8
000000000007f438	cmp	x20, x8
000000000007f43c	b.eq	0x7f49c
000000000007f440	ldr	x0, [x20, #0x20]
000000000007f444	ldr	x8, [x0]
000000000007f448	ldr	x8, [x8, #0x148]
000000000007f44c	blr	x8
000000000007f450	tbnz	w0, #0x0, 0x7f5cc
000000000007f454	ldr	x8, [x20, #0x8]
000000000007f458	cbz	x8, 0x7f46c
000000000007f45c	mov	x21, x8
000000000007f460	ldr	x8, [x8]
000000000007f464	cbnz	x8, 0x7f45c
000000000007f468	b	0x7f480
000000000007f46c	ldr	x21, [x20, #0x10]
000000000007f470	ldr	x8, [x21]
000000000007f474	cmp	x8, x20
000000000007f478	mov	x20, x21
000000000007f47c	b.ne	0x7f46c
000000000007f480	mov	x0, x19
000000000007f484	bl	__ZNK11CdSelection33RefreshCachedAllSelectableObjectsEv
000000000007f488	ldr	x8, [x19, #0x68]
000000000007f48c	add	x8, x8, #0x8
000000000007f490	mov	x20, x21
000000000007f494	cmp	x21, x8
000000000007f498	b.ne	0x7f440
000000000007f49c	ldr	x8, [x19]
000000000007f4a0	ldr	x8, [x8, #0xf0]
000000000007f4a4	mov	x0, x19
000000000007f4a8	blr	x8
000000000007f4ac	ldr	x8, [x19, #0x28]
000000000007f4b0	ldr	x21, [x8]
000000000007f4b4	ldr	x8, [x19]
000000000007f4b8	ldr	x8, [x8, #0xf0]
000000000007f4bc	mov	x0, x19
000000000007f4c0	blr	x8
000000000007f4c4	ldr	x8, [x19, #0x28]
000000000007f4c8	add	x8, x8, #0x8
000000000007f4cc	cmp	x21, x8
000000000007f4d0	b.eq	0x7f5c4
000000000007f4d4	ldr	x8, [x21, #0x20]
000000000007f4d8	add	x20, x8, #0x130
000000000007f4dc	ldrb	w8, [x8, #0x148]
000000000007f4e0	cbnz	w8, 0x7f4ec
000000000007f4e4	mov	x0, x20
000000000007f4e8	bl	__ZNK9LazyValueI11CDObjectSetI6CDBondEE11RecalculateEv
000000000007f4ec	ldr	x20, [x20]
000000000007f4f0	ldr	x22, [x21, #0x20]
000000000007f4f4	ldrb	w8, [x22, #0x148]
000000000007f4f8	cbnz	w8, 0x7f504
000000000007f4fc	add	x0, x22, #0x130
000000000007f500	bl	__ZNK9LazyValueI11CDObjectSetI6CDBondEE11RecalculateEv
000000000007f504	add	x8, x22, #0x138
000000000007f508	cmp	x20, x8
000000000007f50c	b.eq	0x7f574
000000000007f510	ldr	x1, [x20, #0x20]
000000000007f514	ldr	x8, [x19]
000000000007f518	ldr	x8, [x8, #0x68]
000000000007f51c	mov	x0, x19
000000000007f520	blr	x8
000000000007f524	tbnz	w0, #0x0, 0x7f53c
000000000007f528	ldr	x0, [x20, #0x20]
000000000007f52c	ldr	x8, [x0]
000000000007f530	ldr	x8, [x8, #0x148]
000000000007f534	blr	x8
000000000007f538	tbnz	w0, #0x0, 0x7f5cc
000000000007f53c	ldr	x8, [x20, #0x8]
000000000007f540	mov	x9, x20
000000000007f544	cbz	x8, 0x7f55c
000000000007f548	ldr	x9, [x8]
000000000007f54c	mov	x20, x8
000000000007f550	mov	x8, x9
000000000007f554	cbnz	x9, 0x7f548
000000000007f558	b	0x7f4f0
000000000007f55c	ldr	x20, [x9, #0x10]
000000000007f560	ldr	x8, [x20]
000000000007f564	cmp	x8, x9
000000000007f568	mov	x9, x20
000000000007f56c	b.ne	0x7f55c
000000000007f570	b	0x7f4f0
000000000007f574	ldr	x8, [x21, #0x8]
000000000007f578	cbz	x8, 0x7f58c
000000000007f57c	mov	x20, x8
000000000007f580	ldr	x8, [x8]
000000000007f584	cbnz	x8, 0x7f57c
000000000007f588	b	0x7f5a0
000000000007f58c	ldr	x20, [x21, #0x10]
000000000007f590	ldr	x8, [x20]
000000000007f594	cmp	x8, x21
000000000007f598	mov	x21, x20
000000000007f59c	b.ne	0x7f58c
000000000007f5a0	ldr	x8, [x19]
000000000007f5a4	ldr	x8, [x8, #0xf0]
000000000007f5a8	mov	x0, x19
000000000007f5ac	blr	x8
000000000007f5b0	ldr	x8, [x19, #0x28]
000000000007f5b4	add	x8, x8, #0x8
000000000007f5b8	mov	x21, x20
000000000007f5bc	cmp	x20, x8
000000000007f5c0	b.ne	0x7f4d4
000000000007f5c4	mov	w0, #0x0
000000000007f5c8	b	0x7f5d0
000000000007f5cc	mov	w0, #0x1
000000000007f5d0	ldp	x29, x30, [sp, #0x20]
000000000007f5d4	ldp	x20, x19, [sp, #0x10]
000000000007f5d8	ldp	x22, x21, [sp], #0x30
000000000007f5dc	ret
```

### `CdSelection::GetObjectsIntersectingFragmentOfObject(CDObject const&) const`

- **符号原名**：`__ZNK11CdSelection38GetObjectsIntersectingFragmentOfObjectERK8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：116 行

```asm
0000000000081d48	sub	sp, sp, #0xc0
0000000000081d4c	stp	x24, x23, [sp, #0x80]
0000000000081d50	stp	x22, x21, [sp, #0x90]
0000000000081d54	stp	x20, x19, [sp, #0xa0]
0000000000081d58	stp	x29, x30, [sp, #0xb0]
0000000000081d5c	add	x29, sp, #0xb0
0000000000081d60	mov	x22, x1
0000000000081d64	mov	x20, x0
0000000000081d68	mov	x19, x8
0000000000081d6c	str	xzr, [x8, #0x10]
0000000000081d70	str	xzr, [x8, #0x8]!
0000000000081d74	str	x8, [x19]
0000000000081d78	mov	x0, x1
0000000000081d7c	bl	__ZNK8CDObject11GetFragmentEv
0000000000081d80	mov	x21, x0
0000000000081d84	cbz	x0, 0x81eb4
0000000000081d88	sub	x8, x29, #0x50
0000000000081d8c	stp	xzr, xzr, [x29, #-0x48]
0000000000081d90	add	x8, x8, #0x8
0000000000081d94	stur	x8, [x29, #-0x50]
0000000000081d98	sub	x1, x29, #0x50
0000000000081d9c	mov	x0, x21
0000000000081da0	bl	__ZNK16CDGroupLikeThing22GetAllContainedObjectsEP11CDObjectSetI8CDObjectE
0000000000081da4	add	x8, sp, #0x40
0000000000081da8	sub	x0, x29, #0x50
0000000000081dac	mov	w1, #0x0
0000000000081db0	bl	0x574b28 ; symbol stub for: __ZNK11CDObjectSetI8CDObjectE7GetRectEb
0000000000081db4	ldr	d0, [sp, #0x58]
0000000000081db8	ldr	d1, [sp, #0x48]
0000000000081dbc	fsub	d0, d0, d1
0000000000081dc0	fneg	d1, d0
0000000000081dc4	fcmp	d0, #0.0
0000000000081dc8	fcsel	d1, d1, d0, mi
0000000000081dcc	adrp	x8, 1287 ; 0x588000
0000000000081dd0	ldr	d0, [x8, #0x3a0]
0000000000081dd4	fcmp	d1, d0
0000000000081dd8	b.ls	0x81ea4
0000000000081ddc	ldr	d1, [sp, #0x50]
0000000000081de0	ldr	d2, [sp, #0x40]
0000000000081de4	fsub	d1, d1, d2
0000000000081de8	fneg	d2, d1
0000000000081dec	fcmp	d1, #0.0
0000000000081df0	fcsel	d1, d2, d1, mi
0000000000081df4	fcmp	d1, d0
0000000000081df8	b.ls	0x81ea4
0000000000081dfc	ldr	x8, [x20, #0x58]
0000000000081e00	ldr	x23, [x8], #0x8
0000000000081e04	cmp	x23, x8
0000000000081e08	b.eq	0x81ea4
0000000000081e0c	ldr	x22, [x23, #0x20]
0000000000081e10	mov	x0, x22
0000000000081e14	bl	__ZNK8CDObject11GetFragmentEv
0000000000081e18	cmp	x0, #0x0
0000000000081e1c	ccmp	x0, x21, #0x4, ne
0000000000081e20	b.ne	0x81e64
0000000000081e24	ldp	q0, q1, [sp, #0x40]
0000000000081e28	stp	q0, q1, [sp, #0x20]
0000000000081e2c	ldr	x8, [x22]
0000000000081e30	ldr	x9, [x8, #0x1d0]
0000000000081e34	mov	x8, sp
0000000000081e38	mov	x0, x22
0000000000081e3c	blr	x9
0000000000081e40	add	x0, sp, #0x20
0000000000081e44	mov	x1, sp
0000000000081e48	bl	__ZN2cs12RectTemplateIdE12IntersectionERKS1_
0000000000081e4c	cbz	w0, 0x81e64
0000000000081e50	stur	x22, [x29, #-0x38]
0000000000081e54	sub	x1, x29, #0x38
0000000000081e58	sub	x2, x29, #0x38
0000000000081e5c	mov	x0, x19
0000000000081e60	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000081e64	ldr	x9, [x23, #0x8]
0000000000081e68	cbz	x9, 0x81e7c
0000000000081e6c	mov	x8, x9
0000000000081e70	ldr	x9, [x9]
0000000000081e74	cbnz	x9, 0x81e6c
0000000000081e78	b	0x81e90
0000000000081e7c	ldr	x8, [x23, #0x10]
0000000000081e80	ldr	x9, [x8]
0000000000081e84	cmp	x9, x23
0000000000081e88	mov	x23, x8
0000000000081e8c	b.ne	0x81e7c
0000000000081e90	ldr	x9, [x20, #0x58]
0000000000081e94	add	x9, x9, #0x8
0000000000081e98	mov	x23, x8
0000000000081e9c	cmp	x8, x9
0000000000081ea0	b.ne	0x81e0c
0000000000081ea4	ldur	x1, [x29, #-0x48]
0000000000081ea8	sub	x0, x29, #0x50
0000000000081eac	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000081eb0	b	0x81ec8
0000000000081eb4	str	x22, [sp, #0x40]
0000000000081eb8	add	x1, sp, #0x40
0000000000081ebc	add	x2, sp, #0x40
0000000000081ec0	mov	x0, x19
0000000000081ec4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000081ec8	ldp	x29, x30, [sp, #0xb0]
0000000000081ecc	ldp	x20, x19, [sp, #0xa0]
0000000000081ed0	ldp	x22, x21, [sp, #0x90]
0000000000081ed4	ldp	x24, x23, [sp, #0x80]
0000000000081ed8	add	sp, sp, #0xc0
0000000000081edc	ret
0000000000081ee0	b	0x81ef4
0000000000081ee4	b	0x81ef4
0000000000081ee8	mov	x20, x0
0000000000081eec	b	0x81f04
0000000000081ef0	b	0x81ef4
0000000000081ef4	mov	x20, x0
0000000000081ef8	ldur	x1, [x29, #-0x48]
0000000000081efc	sub	x0, x29, #0x50
0000000000081f00	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000081f04	ldr	x1, [x19, #0x8]
0000000000081f08	mov	x0, x19
0000000000081f0c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000081f10	mov	x0, x20
0000000000081f14	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdSelection::RefreshCachedRNASequences() const`

- **符号原名**：`__ZNK11CdSelection25RefreshCachedRNASequencesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：106 行

```asm
000000000007a4b4	sub	sp, sp, #0x80
000000000007a4b8	stp	x26, x25, [sp, #0x30]
000000000007a4bc	stp	x24, x23, [sp, #0x40]
000000000007a4c0	stp	x22, x21, [sp, #0x50]
000000000007a4c4	stp	x20, x19, [sp, #0x60]
000000000007a4c8	stp	x29, x30, [sp, #0x70]
000000000007a4cc	add	x29, sp, #0x70
000000000007a4d0	mov	x19, x0
000000000007a4d4	ldr	x8, [x19, #0xa8]!
000000000007a4d8	cbnz	x8, 0x7a614
000000000007a4dc	mov	x20, x0
000000000007a4e0	mov	x0, x19
000000000007a4e4	bl	__Z14AllocateIfNullI11CDObjectSetI10CDFragmentEEvRNSt3__110unique_ptrIT_NS3_14default_deleteIS5_EEEE
000000000007a4e8	mov	x0, x20
000000000007a4ec	bl	__ZNK11CdSelection22RefreshCachedFragmentsEv
000000000007a4f0	ldr	x22, [x20, #0xa0]
000000000007a4f4	ldr	x24, [x22], #0x8
000000000007a4f8	cmp	x24, x22
000000000007a4fc	b.eq	0x7a614
000000000007a500	add	x8, sp, #0x8
000000000007a504	add	x23, x8, #0x8
000000000007a508	add	x8, sp, #0x20
000000000007a50c	add	x20, x8, #0x8
000000000007a510	ldr	x0, [x24, #0x20]
000000000007a514	ldr	x8, [x0]
000000000007a518	ldr	x8, [x8, #0x458]
000000000007a51c	blr	x8
000000000007a520	cbz	w0, 0x7a5dc
000000000007a524	ldr	x0, [x24, #0x20]
000000000007a528	ldr	x8, [x0]
000000000007a52c	ldr	x9, [x8, #0x488]
000000000007a530	add	x8, sp, #0x8
000000000007a534	blr	x9
000000000007a538	ldr	x25, [sp, #0x8]
000000000007a53c	cmp	x25, x23
000000000007a540	b.eq	0x7a5d0
000000000007a544	ldr	x0, [x25, #0x20]
000000000007a548	add	x8, sp, #0x20
000000000007a54c	bl	__ZNK6CDAtom18GetMonomerTemplateEv
000000000007a550	ldr	x0, [sp, #0x20]
000000000007a554	cbz	x0, 0x7a574
000000000007a558	bl	0x574e64 ; symbol stub for: __ZNK18cceMonomerTemplate14GetPolymerTypeEv
000000000007a55c	mov	x21, x0
000000000007a560	mov	x0, x20
000000000007a564	bl	__ZN5boost6detail12shared_countD2Ev
000000000007a568	cmp	w21, #0x8
000000000007a56c	b.ne	0x7a57c
000000000007a570	b	0x7a5b8
000000000007a574	mov	x0, x20
000000000007a578	bl	__ZN5boost6detail12shared_countD2Ev
000000000007a57c	ldr	x9, [x25, #0x8]
000000000007a580	cbz	x9, 0x7a594
000000000007a584	mov	x8, x9
000000000007a588	ldr	x9, [x9]
000000000007a58c	cbnz	x9, 0x7a584
000000000007a590	b	0x7a5a8
000000000007a594	ldr	x8, [x25, #0x10]
000000000007a598	ldr	x9, [x8]
000000000007a59c	cmp	x9, x25
000000000007a5a0	mov	x25, x8
000000000007a5a4	b.ne	0x7a594
000000000007a5a8	mov	x25, x8
000000000007a5ac	cmp	x8, x23
000000000007a5b0	b.ne	0x7a544
000000000007a5b4	b	0x7a5d0
000000000007a5b8	ldr	x0, [x19]
000000000007a5bc	ldr	x8, [x24, #0x20]
000000000007a5c0	str	x8, [sp, #0x20]
000000000007a5c4	add	x1, sp, #0x20
000000000007a5c8	add	x2, sp, #0x20
000000000007a5cc	bl	__ZNSt3__16__treeIP10CDFragment16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000007a5d0	ldr	x1, [sp, #0x10]
000000000007a5d4	add	x0, sp, #0x8
000000000007a5d8	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtom11CDObjectSetI8CDObjectEEENS_19__map_value_compareIS3_S7_NS_4lessIS3_EELb1EEENS_9allocatorIS7_EEE7destroyEPNS_11__tree_nodeIS7_PvEE
000000000007a5dc	ldr	x9, [x24, #0x8]
000000000007a5e0	cbz	x9, 0x7a5f4
000000000007a5e4	mov	x8, x9
000000000007a5e8	ldr	x9, [x9]
000000000007a5ec	cbnz	x9, 0x7a5e4
000000000007a5f0	b	0x7a608
000000000007a5f4	ldr	x8, [x24, #0x10]
000000000007a5f8	ldr	x9, [x8]
000000000007a5fc	cmp	x9, x24
000000000007a600	mov	x24, x8
000000000007a604	b.ne	0x7a5f4
000000000007a608	mov	x24, x8
000000000007a60c	cmp	x8, x22
000000000007a610	b.ne	0x7a510
000000000007a614	ldp	x29, x30, [sp, #0x70]
000000000007a618	ldp	x20, x19, [sp, #0x60]
000000000007a61c	ldp	x22, x21, [sp, #0x50]
000000000007a620	ldp	x24, x23, [sp, #0x40]
000000000007a624	ldp	x26, x25, [sp, #0x30]
000000000007a628	add	sp, sp, #0x80
000000000007a62c	ret
000000000007a630	b	0x7a644
000000000007a634	mov	x19, x0
000000000007a638	mov	x0, x20
000000000007a63c	bl	__ZN5boost6detail12shared_countD2Ev
000000000007a640	b	0x7a648
000000000007a644	mov	x19, x0
000000000007a648	ldr	x1, [sp, #0x10]
000000000007a64c	add	x0, sp, #0x8
000000000007a650	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtom11CDObjectSetI8CDObjectEEENS_19__map_value_compareIS3_S7_NS_4lessIS3_EELb1EEENS_9allocatorIS7_EEE7destroyEPNS_11__tree_nodeIS7_PvEE
000000000007a654	mov	x0, x19
000000000007a658	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdSelection::SetAltGroupNodeFlag(CDText const*) const`

- **符号原名**：`__ZNK11CdSelection19SetAltGroupNodeFlagEPK6CDText`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：103 行

```asm
0000000000083f40	stp	x26, x25, [sp, #-0x50]!
0000000000083f44	stp	x24, x23, [sp, #0x10]
0000000000083f48	stp	x22, x21, [sp, #0x20]
0000000000083f4c	stp	x20, x19, [sp, #0x30]
0000000000083f50	stp	x29, x30, [sp, #0x40]
0000000000083f54	add	x29, sp, #0x40
0000000000083f58	cbz	x1, 0x840c4
0000000000083f5c	mov	x20, x1
0000000000083f60	ldr	x19, [x1, #0x190]
0000000000083f64	cbz	x19, 0x840c4
0000000000083f68	mov	x21, x0
0000000000083f6c	ldrsb	w8, [x20, #0x107]
0000000000083f70	tbnz	w8, #0x1f, 0x83f7c
0000000000083f74	and	x22, x8, #0xff
0000000000083f78	b	0x83f80
0000000000083f7c	ldr	x22, [x20, #0xf8]
0000000000083f80	mov	x0, x21
0000000000083f84	bl	__ZNK11CdSelection22RefreshCachedAltGroupsEv
0000000000083f88	sxth	w8, w22
0000000000083f8c	ldr	w9, [x21, #0x204]
0000000000083f90	cmp	w8, w9
0000000000083f94	b.lt	0x84078
0000000000083f98	ldr	w9, [x21, #0x200]
0000000000083f9c	cmp	w8, w9
0000000000083fa0	b.gt	0x84078
0000000000083fa4	ldr	x21, [x21, #0xc0]
0000000000083fa8	ldr	x24, [x21], #0x8
0000000000083fac	cmp	x24, x21
0000000000083fb0	b.eq	0x84078
0000000000083fb4	add	x22, x20, #0xf0
0000000000083fb8	ldrb	w23, [x20, #0x107]
0000000000083fbc	sxtb	w8, w23
0000000000083fc0	ldr	x9, [x20, #0xf8]
0000000000083fc4	cmp	w8, #0x0
0000000000083fc8	csel	x20, x9, x23, lt
0000000000083fcc	ldr	x25, [x24, #0x20]
0000000000083fd0	ldrb	w9, [x25, #0x107]
0000000000083fd4	sxtb	w8, w9
0000000000083fd8	ldr	x10, [x25, #0xf8]
0000000000083fdc	cmp	w8, #0x0
0000000000083fe0	csel	x9, x10, x9, lt
0000000000083fe4	cmp	x20, x9
0000000000083fe8	b.ne	0x84040
0000000000083fec	mov	x9, x25
0000000000083ff0	ldr	x10, [x9, #0xf0]!
0000000000083ff4	cmp	w8, #0x0
0000000000083ff8	csel	x1, x10, x9, lt
0000000000083ffc	tbnz	w23, #0x7, 0x84030
0000000000084000	cbz	x20, 0x840b0
0000000000084004	mov	x8, x22
0000000000084008	mov	x9, x23
000000000008400c	ldrb	w10, [x8]
0000000000084010	ldrb	w11, [x1]
0000000000084014	cmp	w10, w11
0000000000084018	b.ne	0x84040
000000000008401c	add	x8, x8, #0x1
0000000000084020	add	x1, x1, #0x1
0000000000084024	subs	x9, x9, #0x1
0000000000084028	b.ne	0x8400c
000000000008402c	b	0x840b0
0000000000084030	ldr	x0, [x22]
0000000000084034	mov	x2, x20
0000000000084038	bl	0x575e84 ; symbol stub for: _memcmp
000000000008403c	cbz	w0, 0x840b0
0000000000084040	ldr	x9, [x24, #0x8]
0000000000084044	cbz	x9, 0x84058
0000000000084048	mov	x8, x9
000000000008404c	ldr	x9, [x9]
0000000000084050	cbnz	x9, 0x84048
0000000000084054	b	0x8406c
0000000000084058	ldr	x8, [x24, #0x10]
000000000008405c	ldr	x9, [x8]
0000000000084060	cmp	x9, x24
0000000000084064	mov	x24, x8
0000000000084068	b.ne	0x84058
000000000008406c	mov	x24, x8
0000000000084070	cmp	x8, x21
0000000000084074	b.ne	0x83fcc
0000000000084078	ldr	x8, [x19, #0x110]
000000000008407c	cbz	x8, 0x840c4
0000000000084080	str	xzr, [x19, #0x110]
0000000000084084	mov	x0, x19
0000000000084088	bl	__ZN6CDAtom8ModifiedEv
000000000008408c	ldr	x8, [x19]
0000000000084090	ldr	x1, [x8, #0x348]
0000000000084094	mov	x0, x19
0000000000084098	ldp	x29, x30, [sp, #0x40]
000000000008409c	ldp	x20, x19, [sp, #0x30]
00000000000840a0	ldp	x22, x21, [sp, #0x20]
00000000000840a4	ldp	x24, x23, [sp, #0x10]
00000000000840a8	ldp	x26, x25, [sp], #0x50
00000000000840ac	br	x1
00000000000840b0	ldr	x8, [x19, #0x110]
00000000000840b4	cmp	x8, x25
00000000000840b8	b.eq	0x840c4
00000000000840bc	str	x25, [x19, #0x110]
00000000000840c0	b	0x84084
00000000000840c4	ldp	x29, x30, [sp, #0x40]
00000000000840c8	ldp	x20, x19, [sp, #0x30]
00000000000840cc	ldp	x22, x21, [sp, #0x20]
00000000000840d0	ldp	x24, x23, [sp, #0x10]
00000000000840d4	ldp	x26, x25, [sp], #0x50
00000000000840d8	ret
```

### `CdSelection::RefreshCachedMultiCenterNodes() const`

- **符号原名**：`__ZNK11CdSelection29RefreshCachedMultiCenterNodesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：98 行

```asm
000000000007e064	stp	x26, x25, [sp, #-0x50]!
000000000007e068	stp	x24, x23, [sp, #0x10]
000000000007e06c	stp	x22, x21, [sp, #0x20]
000000000007e070	stp	x20, x19, [sp, #0x30]
000000000007e074	stp	x29, x30, [sp, #0x40]
000000000007e078	add	x29, sp, #0x40
000000000007e07c	ldr	x8, [x0, #0x110]
000000000007e080	cbnz	x8, 0x7e1cc
000000000007e084	mov	x19, x0
000000000007e088	mov	w0, #0x18
000000000007e08c	bl	0x5759bc ; symbol stub for: __Znwm
000000000007e090	stp	xzr, xzr, [x0, #0x8]
000000000007e094	str	xzr, [x0]
000000000007e098	str	x0, [x19, #0x110]
000000000007e09c	ldr	x8, [x19]
000000000007e0a0	ldr	x8, [x8, #0xe0]
000000000007e0a4	mov	x0, x19
000000000007e0a8	blr	x8
000000000007e0ac	ldr	x8, [x19, #0x18]
000000000007e0b0	ldp	x21, x9, [x8]
000000000007e0b4	cmp	x21, x9
000000000007e0b8	b.eq	0x7e1cc
000000000007e0bc	mov	x22, #0x7ffffffffffffff8
000000000007e0c0	mov	x23, #0x1fffffffffffffff
000000000007e0c4	ldr	x9, [x21]
000000000007e0c8	ldr	x24, [x9, #0xdb8]
000000000007e0cc	ldr	x9, [x9, #0xdc0]
000000000007e0d0	cmp	x24, x9
000000000007e0d4	b.eq	0x7e1bc
000000000007e0d8	ldr	x8, [x24]
000000000007e0dc	cbz	x8, 0x7e1a4
000000000007e0e0	ldr	x1, [x8, #0x20]
000000000007e0e4	ldr	x8, [x19]
000000000007e0e8	ldr	x8, [x8, #0x68]
000000000007e0ec	mov	x0, x19
000000000007e0f0	blr	x8
000000000007e0f4	cbz	w0, 0x7e1a4
000000000007e0f8	ldr	x20, [x19, #0x110]
000000000007e0fc	ldr	x8, [x20, #0x8]
000000000007e100	mov	x0, x20
000000000007e104	ldr	x9, [x0, #0x10]!
000000000007e108	cmp	x8, x9
000000000007e10c	b.eq	0x7e120
000000000007e110	ldr	x9, [x24]
000000000007e114	str	x9, [x8], #0x8
000000000007e118	str	x8, [x20, #0x8]
000000000007e11c	b	0x7e1a4
000000000007e120	ldr	x9, [x20]
000000000007e124	sub	x8, x8, x9
000000000007e128	asr	x25, x8, #3
000000000007e12c	add	x9, x25, #0x1
000000000007e130	lsr	x10, x9, #61
000000000007e134	cbnz	x10, 0x7e1e4
000000000007e138	asr	x10, x8, #2
000000000007e13c	cmp	x10, x9
000000000007e140	csel	x9, x10, x9, hi
000000000007e144	cmp	x8, x22
000000000007e148	csel	x1, x9, x23, lo
000000000007e14c	cbz	x1, 0x7e158
000000000007e150	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP16CMultiCenterNodeEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000007e154	b	0x7e15c
000000000007e158	mov	x0, #0x0
000000000007e15c	add	x9, x0, x25, lsl #3
000000000007e160	ldr	x8, [x24]
000000000007e164	mov	x10, x9
000000000007e168	str	x8, [x10], #0x8
000000000007e16c	ldp	x11, x8, [x20]
000000000007e170	cmp	x8, x11
000000000007e174	b.eq	0x7e18c
000000000007e178	ldr	x12, [x8, #-0x8]!
000000000007e17c	str	x12, [x9, #-0x8]!
000000000007e180	cmp	x8, x11
000000000007e184	b.ne	0x7e178
000000000007e188	ldr	x8, [x20]
000000000007e18c	add	x11, x0, x1, lsl #3
000000000007e190	stp	x9, x10, [x20]
000000000007e194	str	x11, [x20, #0x10]
000000000007e198	cbz	x8, 0x7e1a4
000000000007e19c	mov	x0, x8
000000000007e1a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000007e1a4	add	x24, x24, #0x8
000000000007e1a8	ldr	x8, [x21]
000000000007e1ac	ldr	x8, [x8, #0xdc0]
000000000007e1b0	cmp	x24, x8
000000000007e1b4	b.ne	0x7e0d8
000000000007e1b8	ldr	x8, [x19, #0x18]
000000000007e1bc	add	x21, x21, #0x8
000000000007e1c0	ldr	x9, [x8, #0x8]
000000000007e1c4	cmp	x21, x9
000000000007e1c8	b.ne	0x7e0c4
000000000007e1cc	ldp	x29, x30, [sp, #0x40]
000000000007e1d0	ldp	x20, x19, [sp, #0x30]
000000000007e1d4	ldp	x22, x21, [sp, #0x20]
000000000007e1d8	ldp	x24, x23, [sp, #0x10]
000000000007e1dc	ldp	x26, x25, [sp], #0x50
000000000007e1e0	ret
000000000007e1e4	mov	x0, x20
000000000007e1e8	bl	__ZNKSt3__16vectorIP16CMultiCenterNodeNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
```

### `CdSelection::InvalAllLabels() const`

- **符号原名**：`__ZNK11CdSelection14InvalAllLabelsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：96 行

```asm
0000000000082290	stp	x22, x21, [sp, #-0x30]!
0000000000082294	stp	x20, x19, [sp, #0x10]
0000000000082298	stp	x29, x30, [sp, #0x20]
000000000008229c	add	x29, sp, #0x20
00000000000822a0	mov	x19, x0
00000000000822a4	bl	__ZNK11CdSelection23RefreshCachedAtomLabelsEv
00000000000822a8	ldr	x8, [x19, #0xb0]
00000000000822ac	ldr	x20, [x8]
00000000000822b0	mov	x0, x19
00000000000822b4	bl	__ZNK11CdSelection23RefreshCachedAtomLabelsEv
00000000000822b8	ldr	x8, [x19, #0xb0]
00000000000822bc	add	x8, x8, #0x8
00000000000822c0	cmp	x20, x8
00000000000822c4	b.eq	0x82320
00000000000822c8	ldr	x0, [x20, #0x20]
00000000000822cc	ldr	x8, [x0]
00000000000822d0	ldr	x8, [x8, #0xb0]
00000000000822d4	blr	x8
00000000000822d8	ldr	x8, [x20, #0x8]
00000000000822dc	cbz	x8, 0x822f0
00000000000822e0	mov	x21, x8
00000000000822e4	ldr	x8, [x8]
00000000000822e8	cbnz	x8, 0x822e0
00000000000822ec	b	0x82304
00000000000822f0	ldr	x21, [x20, #0x10]
00000000000822f4	ldr	x8, [x21]
00000000000822f8	cmp	x8, x20
00000000000822fc	mov	x20, x21
0000000000082300	b.ne	0x822f0
0000000000082304	mov	x0, x19
0000000000082308	bl	__ZNK11CdSelection23RefreshCachedAtomLabelsEv
000000000008230c	ldr	x8, [x19, #0xb0]
0000000000082310	add	x8, x8, #0x8
0000000000082314	mov	x20, x21
0000000000082318	cmp	x21, x8
000000000008231c	b.ne	0x822c8
0000000000082320	ldr	x8, [x19]
0000000000082324	ldr	x8, [x8, #0x10]
0000000000082328	mov	x0, x19
000000000008232c	blr	x8
0000000000082330	ldr	x20, [x0]
0000000000082334	ldr	x8, [x19]
0000000000082338	ldr	x8, [x8, #0x10]
000000000008233c	mov	x0, x19
0000000000082340	blr	x8
0000000000082344	add	x8, x0, #0x8
0000000000082348	cmp	x20, x8
000000000008234c	b.eq	0x82400
0000000000082350	ldr	x8, [x20, #0x20]
0000000000082354	ldr	x21, [x8, #0xb0]
0000000000082358	add	x8, x8, #0xb8
000000000008235c	cmp	x21, x8
0000000000082360	b.eq	0x823b4
0000000000082364	ldr	x0, [x21, #0x20]
0000000000082368	ldr	x8, [x0]
000000000008236c	ldr	x8, [x8, #0xb0]
0000000000082370	blr	x8
0000000000082374	ldr	x9, [x21, #0x8]
0000000000082378	cbz	x9, 0x8238c
000000000008237c	mov	x8, x9
0000000000082380	ldr	x9, [x9]
0000000000082384	cbnz	x9, 0x8237c
0000000000082388	b	0x823a0
000000000008238c	ldr	x8, [x21, #0x10]
0000000000082390	ldr	x9, [x8]
0000000000082394	cmp	x9, x21
0000000000082398	mov	x21, x8
000000000008239c	b.ne	0x8238c
00000000000823a0	ldr	x9, [x20, #0x20]
00000000000823a4	add	x9, x9, #0xb8
00000000000823a8	mov	x21, x8
00000000000823ac	cmp	x8, x9
00000000000823b0	b.ne	0x82364
00000000000823b4	ldr	x8, [x20, #0x8]
00000000000823b8	cbz	x8, 0x823cc
00000000000823bc	mov	x21, x8
00000000000823c0	ldr	x8, [x8]
00000000000823c4	cbnz	x8, 0x823bc
00000000000823c8	b	0x823e0
00000000000823cc	ldr	x21, [x20, #0x10]
00000000000823d0	ldr	x8, [x21]
00000000000823d4	cmp	x8, x20
00000000000823d8	mov	x20, x21
00000000000823dc	b.ne	0x823cc
00000000000823e0	ldr	x8, [x19]
00000000000823e4	ldr	x8, [x8, #0x10]
00000000000823e8	mov	x0, x19
00000000000823ec	blr	x8
00000000000823f0	add	x8, x0, #0x8
00000000000823f4	mov	x20, x21
00000000000823f8	cmp	x21, x8
00000000000823fc	b.ne	0x82350
0000000000082400	ldp	x29, x30, [sp, #0x20]
0000000000082404	ldp	x20, x19, [sp, #0x10]
0000000000082408	ldp	x22, x21, [sp], #0x30
000000000008240c	ret
```

### `CdSelection::GetAromaticBonds() const`

- **符号原名**：`__ZNK11CdSelection16GetAromaticBondsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：95 行

```asm
0000000000082ae8	sub	sp, sp, #0x70
0000000000082aec	stp	x20, x19, [sp, #0x50]
0000000000082af0	stp	x29, x30, [sp, #0x60]
0000000000082af4	add	x29, sp, #0x60
0000000000082af8	mov	x19, x0
0000000000082afc	ldr	x0, [x0, #0x180]
0000000000082b00	cbnz	x0, 0x82c00
0000000000082b04	strb	wzr, [x19, #0x9]
0000000000082b08	sub	x8, x29, #0x28
0000000000082b0c	add	x8, x8, #0x8
0000000000082b10	stp	xzr, xzr, [x29, #-0x20]
0000000000082b14	stur	x8, [x29, #-0x28]
0000000000082b18	add	x8, sp, #0x20
0000000000082b1c	add	x8, x8, #0x8
0000000000082b20	stp	xzr, xzr, [sp, #0x28]
0000000000082b24	stp	xzr, x8, [sp, #0x18]
0000000000082b28	add	x8, sp, #0x8
0000000000082b2c	add	x8, x8, #0x8
0000000000082b30	stp	x8, xzr, [sp, #0x8]
0000000000082b34	sub	x1, x29, #0x28
0000000000082b38	add	x2, sp, #0x20
0000000000082b3c	add	x3, sp, #0x8
0000000000082b40	mov	x0, x19
0000000000082b44	bl	__ZNK11CdSelection20FindAllAromaticBondsEP11CDObjectSetI6CDBondEPS0_I8CDObjectEPNSt3__13mapIPS1_PS4_NS7_4lessIS9_EENS7_9allocatorINS7_4pairIKS9_SA_EEEEEE
0000000000082b48	mov	w0, #0x18
0000000000082b4c	bl	0x5759bc ; symbol stub for: __Znwm
0000000000082b50	mov	x20, x0
0000000000082b54	sub	x1, x29, #0x28
0000000000082b58	bl	__ZNSt3__13setIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
0000000000082b5c	add	x0, x19, #0x180
0000000000082b60	str	xzr, [sp]
0000000000082b64	mov	x1, x20
0000000000082b68	bl	__ZNSt3__110unique_ptrI11CDObjectSetI6CDBondENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
0000000000082b6c	mov	x0, sp
0000000000082b70	mov	x1, #0x0
0000000000082b74	bl	__ZNSt3__110unique_ptrI11CDObjectSetI6CDBondENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
0000000000082b78	mov	w0, #0x18
0000000000082b7c	bl	0x5759bc ; symbol stub for: __Znwm
0000000000082b80	mov	x20, x0
0000000000082b84	add	x1, sp, #0x20
0000000000082b88	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
0000000000082b8c	add	x0, x19, #0x188
0000000000082b90	str	xzr, [sp]
0000000000082b94	mov	x1, x20
0000000000082b98	bl	__ZNSt3__110unique_ptrI11CDObjectSetI8CDObjectENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
0000000000082b9c	mov	x0, sp
0000000000082ba0	mov	x1, #0x0
0000000000082ba4	bl	__ZNSt3__110unique_ptrI11CDObjectSetI8CDObjectENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
0000000000082ba8	mov	w0, #0x18
0000000000082bac	bl	0x5759bc ; symbol stub for: __Znwm
0000000000082bb0	mov	x20, x0
0000000000082bb4	add	x1, sp, #0x8
0000000000082bb8	bl	__ZNSt3__13mapIP6CDBondP8CDObjectNS_4lessIS2_EENS_9allocatorINS_4pairIKS2_S4_EEEEEC2B8ue170006ERKSC_
0000000000082bbc	add	x0, x19, #0x1a0
0000000000082bc0	str	xzr, [sp]
0000000000082bc4	mov	x1, x20
0000000000082bc8	bl	__ZNSt3__110unique_ptrINS_3mapIP6CDBondP8CDObjectNS_4lessIS3_EENS_9allocatorINS_4pairIKS3_S5_EEEEEENS_14default_deleteISD_EEE5resetB8ue170006EPSD_
0000000000082bcc	mov	x0, sp
0000000000082bd0	mov	x1, #0x0
0000000000082bd4	bl	__ZNSt3__110unique_ptrINS_3mapIP6CDBondP8CDObjectNS_4lessIS3_EENS_9allocatorINS_4pairIKS3_S5_EEEEEENS_14default_deleteISD_EEE5resetB8ue170006EPSD_
0000000000082bd8	ldr	x1, [sp, #0x10]
0000000000082bdc	add	x0, sp, #0x8
0000000000082be0	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDBondP8CDObjectEENS_19__map_value_compareIS3_S6_NS_4lessIS3_EELb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
0000000000082be4	ldr	x1, [sp, #0x28]
0000000000082be8	add	x0, sp, #0x20
0000000000082bec	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000082bf0	ldur	x1, [x29, #-0x20]
0000000000082bf4	sub	x0, x29, #0x28
0000000000082bf8	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000082bfc	ldr	x0, [x19, #0x180]
0000000000082c00	ldp	x29, x30, [sp, #0x60]
0000000000082c04	ldp	x20, x19, [sp, #0x50]
0000000000082c08	add	sp, sp, #0x70
0000000000082c0c	ret
0000000000082c10	b	0x82c20
0000000000082c14	b	0x82c34
0000000000082c18	b	0x82c20
0000000000082c1c	b	0x82c34
0000000000082c20	mov	x19, x0
0000000000082c24	mov	x0, x20
0000000000082c28	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000082c2c	b	0x82c38
0000000000082c30	b	0x82c34
0000000000082c34	mov	x19, x0
0000000000082c38	ldr	x1, [sp, #0x10]
0000000000082c3c	add	x0, sp, #0x8
0000000000082c40	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDBondP8CDObjectEENS_19__map_value_compareIS3_S6_NS_4lessIS3_EELb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
0000000000082c44	ldr	x1, [sp, #0x28]
0000000000082c48	add	x0, sp, #0x20
0000000000082c4c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000082c50	ldur	x1, [x29, #-0x20]
0000000000082c54	sub	x0, x29, #0x28
0000000000082c58	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000082c5c	mov	x0, x19
0000000000082c60	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdSelection::RefreshCachedPartialFragments() const`

- **符号原名**：`__ZNK11CdSelection29RefreshCachedPartialFragmentsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：94 行

```asm
000000000007e2c4	sub	sp, sp, #0x70
000000000007e2c8	stp	x26, x25, [sp, #0x20]
000000000007e2cc	stp	x24, x23, [sp, #0x30]
000000000007e2d0	stp	x22, x21, [sp, #0x40]
000000000007e2d4	stp	x20, x19, [sp, #0x50]
000000000007e2d8	stp	x29, x30, [sp, #0x60]
000000000007e2dc	add	x29, sp, #0x60
000000000007e2e0	mov	x20, x0
000000000007e2e4	ldr	x8, [x20, #0xf0]!
000000000007e2e8	cbnz	x8, 0x7e420
000000000007e2ec	mov	x19, x0
000000000007e2f0	mov	x0, x20
000000000007e2f4	bl	__Z14AllocateIfNullINSt3__13mapIP10CDFragment11CDObjectSetI8CDObjectENS0_4lessIS3_EENS0_9allocatorINS0_4pairIKS3_S6_EEEEEEEvRNS0_10unique_ptrIT_NS0_14default_deleteISG_EEEE
000000000007e2f8	ldr	x8, [x19]
000000000007e2fc	ldr	x8, [x8, #0xa0]
000000000007e300	mov	x0, x19
000000000007e304	blr	x8
000000000007e308	tbnz	w0, #0x0, 0x7e420
000000000007e30c	ldr	x8, [x19]
000000000007e310	ldr	x8, [x8, #0xf8]
000000000007e314	mov	x0, x19
000000000007e318	blr	x8
000000000007e31c	ldr	x8, [x19, #0x58]
000000000007e320	ldr	x25, [x8], #0x8
000000000007e324	cmp	x25, x8
000000000007e328	b.eq	0x7e420
000000000007e32c	adrp	x21, 1573 ; 0x6a3000
000000000007e330	add	x21, x21, #0xc78
000000000007e334	adrp	x22, 1539 ; 0x681000
000000000007e338	add	x22, x22, #0x400
000000000007e33c	add	x24, sp, #0x8
000000000007e340	adrp	x23, 1532 ; 0x67a000
000000000007e344	ldr	x23, [x23, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000007e348	ldr	x8, [x25, #0x20]
000000000007e34c	ldr	x0, [x8, #0x30]
000000000007e350	cbz	x0, 0x7e3e0
000000000007e354	ldr	x8, [x0]
000000000007e358	ldr	x8, [x8, #0x448]
000000000007e35c	blr	x8
000000000007e360	cbz	w0, 0x7e3e0
000000000007e364	ldr	x8, [x25, #0x20]
000000000007e368	ldr	x1, [x8, #0x30]
000000000007e36c	ldr	x8, [x19]
000000000007e370	ldr	x8, [x8, #0x68]
000000000007e374	mov	x0, x19
000000000007e378	blr	x8
000000000007e37c	tbnz	w0, #0x0, 0x7e3e0
000000000007e380	ldr	x8, [x25, #0x20]
000000000007e384	ldr	x0, [x8, #0x30]
000000000007e388	cbz	x0, 0x7e3e0
000000000007e38c	ldrb	w8, [x0, #0x38]
000000000007e390	cbnz	w8, 0x7e3e0
000000000007e394	mov	x1, x21
000000000007e398	mov	x2, x22
000000000007e39c	mov	x3, #0x0
000000000007e3a0	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000007e3a4	str	x0, [sp, #0x8]
000000000007e3a8	cbz	x0, 0x7e3e0
000000000007e3ac	ldr	x0, [x20]
000000000007e3b0	str	x24, [sp, #0x18]
000000000007e3b4	add	x1, sp, #0x8
000000000007e3b8	add	x3, sp, #0x18
000000000007e3bc	add	x4, sp, #0x10
000000000007e3c0	mov	x2, x23
000000000007e3c4	bl	__ZNSt3__16__treeINS_12__value_typeIP10CDFragment11CDObjectSetI8CDObjectEEENS_19__map_value_compareIS3_S7_NS_4lessIS3_EELb1EEENS_9allocatorIS7_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS7_PNS_11__tree_nodeIS7_PvEElEEbEERKT_DpOT0_
000000000007e3c8	add	x0, x0, #0x28
000000000007e3cc	ldr	x8, [x25, #0x20]
000000000007e3d0	str	x8, [sp, #0x18]
000000000007e3d4	add	x1, sp, #0x18
000000000007e3d8	add	x2, sp, #0x18
000000000007e3dc	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000007e3e0	ldr	x9, [x25, #0x8]
000000000007e3e4	cbz	x9, 0x7e3f8
000000000007e3e8	mov	x8, x9
000000000007e3ec	ldr	x9, [x9]
000000000007e3f0	cbnz	x9, 0x7e3e8
000000000007e3f4	b	0x7e40c
000000000007e3f8	ldr	x8, [x25, #0x10]
000000000007e3fc	ldr	x9, [x8]
000000000007e400	cmp	x9, x25
000000000007e404	mov	x25, x8
000000000007e408	b.ne	0x7e3f8
000000000007e40c	ldr	x9, [x19, #0x58]
000000000007e410	add	x9, x9, #0x8
000000000007e414	mov	x25, x8
000000000007e418	cmp	x8, x9
000000000007e41c	b.ne	0x7e348
000000000007e420	ldp	x29, x30, [sp, #0x60]
000000000007e424	ldp	x20, x19, [sp, #0x50]
000000000007e428	ldp	x22, x21, [sp, #0x40]
000000000007e42c	ldp	x24, x23, [sp, #0x30]
000000000007e430	ldp	x26, x25, [sp, #0x20]
000000000007e434	add	sp, sp, #0x70
000000000007e438	ret
```

### `CdSelection::OneObject() const`

- **符号原名**：`__ZNK11CdSelection9OneObjectEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：94 行

```asm
000000000007eb24	stp	x24, x23, [sp, #-0x40]!
000000000007eb28	stp	x22, x21, [sp, #0x10]
000000000007eb2c	stp	x20, x19, [sp, #0x20]
000000000007eb30	stp	x29, x30, [sp, #0x30]
000000000007eb34	add	x29, sp, #0x30
000000000007eb38	mov	x19, x0
000000000007eb3c	bl	__ZNK11CdSelection8OneLabelEv
000000000007eb40	cbz	x0, 0x7eb4c
000000000007eb44	ldr	x19, [x0, #0xf8]
000000000007eb48	b	0x7ec84
000000000007eb4c	ldr	x8, [x19]
000000000007eb50	ldr	x8, [x8, #0x10]
000000000007eb54	mov	x0, x19
000000000007eb58	blr	x8
000000000007eb5c	ldr	x20, [x0, #0x10]
000000000007eb60	mov	x0, x19
000000000007eb64	bl	__ZNK11CdSelection19RefreshCachedGroupsEv
000000000007eb68	ldr	x8, [x19, #0x98]
000000000007eb6c	ldr	x8, [x8, #0x10]
000000000007eb70	sub	x8, x20, x8
000000000007eb74	cmp	x8, #0x1
000000000007eb78	b.ne	0x7ec80
000000000007eb7c	ldr	x8, [x19]
000000000007eb80	ldr	x8, [x8, #0x10]
000000000007eb84	mov	x0, x19
000000000007eb88	blr	x8
000000000007eb8c	ldr	x22, [x0]
000000000007eb90	ldr	x8, [x19]
000000000007eb94	ldr	x8, [x8, #0x10]
000000000007eb98	mov	x0, x19
000000000007eb9c	blr	x8
000000000007eba0	add	x8, x0, #0x8
000000000007eba4	cmp	x22, x8
000000000007eba8	b.eq	0x7ec28
000000000007ebac	adrp	x20, 1557 ; 0x693000
000000000007ebb0	add	x20, x20, #0x818
000000000007ebb4	adrp	x21, 1573 ; 0x6a3000
000000000007ebb8	add	x21, x21, #0xc78
000000000007ebbc	ldr	x0, [x22, #0x20]
000000000007ebc0	cbz	x0, 0x7ec28
000000000007ebc4	mov	x1, x20
000000000007ebc8	mov	x2, x21
000000000007ebcc	mov	x3, #0x0
000000000007ebd0	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000007ebd4	cbz	x0, 0x7ec28
000000000007ebd8	ldr	x8, [x22, #0x8]
000000000007ebdc	cbz	x8, 0x7ebf0
000000000007ebe0	mov	x23, x8
000000000007ebe4	ldr	x8, [x8]
000000000007ebe8	cbnz	x8, 0x7ebe0
000000000007ebec	b	0x7ec04
000000000007ebf0	ldr	x23, [x22, #0x10]
000000000007ebf4	ldr	x8, [x23]
000000000007ebf8	cmp	x8, x22
000000000007ebfc	mov	x22, x23
000000000007ec00	b.ne	0x7ebf0
000000000007ec04	ldr	x8, [x19]
000000000007ec08	ldr	x8, [x8, #0x10]
000000000007ec0c	mov	x0, x19
000000000007ec10	blr	x8
000000000007ec14	add	x8, x0, #0x8
000000000007ec18	mov	x22, x23
000000000007ec1c	cmp	x23, x8
000000000007ec20	b.ne	0x7ebbc
000000000007ec24	b	0x7ec2c
000000000007ec28	mov	x23, x22
000000000007ec2c	ldr	x8, [x19]
000000000007ec30	ldr	x8, [x8, #0x10]
000000000007ec34	mov	x0, x19
000000000007ec38	blr	x8
000000000007ec3c	add	x8, x0, #0x8
000000000007ec40	cmp	x23, x8
000000000007ec44	b.eq	0x7ec80
000000000007ec48	ldr	x19, [x23, #0x20]
000000000007ec4c	cbz	x19, 0x7ec84
000000000007ec50	adrp	x1, 1557 ; 0x693000
000000000007ec54	add	x1, x1, #0x818
000000000007ec58	adrp	x2, 1559 ; 0x695000
000000000007ec5c	add	x2, x2, #0xa68
000000000007ec60	mov	x0, x19
000000000007ec64	mov	x3, #0x0
000000000007ec68	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000007ec6c	cbz	x0, 0x7ec84
000000000007ec70	ldr	x8, [x0, #0xf8]
000000000007ec74	cmp	x8, #0x0
000000000007ec78	csel	x19, x0, x8, eq
000000000007ec7c	b	0x7ec84
000000000007ec80	mov	x19, #0x0
000000000007ec84	mov	x0, x19
000000000007ec88	ldp	x29, x30, [sp, #0x30]
000000000007ec8c	ldp	x20, x19, [sp, #0x20]
000000000007ec90	ldp	x22, x21, [sp, #0x10]
000000000007ec94	ldp	x24, x23, [sp], #0x40
000000000007ec98	ret
```

### `CdSelection::GetChargeEffects() const`

- **符号原名**：`__ZNK11CdSelection16GetChargeEffectsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：90 行

```asm
000000000007ff10	sub	sp, sp, #0x60
000000000007ff14	stp	x22, x21, [sp, #0x30]
000000000007ff18	stp	x20, x19, [sp, #0x40]
000000000007ff1c	stp	x29, x30, [sp, #0x50]
000000000007ff20	add	x29, sp, #0x50
000000000007ff24	mov	x19, x0
000000000007ff28	ldr	x20, [x0, #0x190]
000000000007ff2c	cbnz	x20, 0x7ff78
000000000007ff30	adrp	x21, 1616 ; 0x6cf000
000000000007ff34	ldr	x22, [x21, #0xd00]
000000000007ff38	cmp	x22, x19
000000000007ff3c	b.eq	0x7ff94
000000000007ff40	str	x19, [x21, #0xd00]
000000000007ff44	mov	w0, #0x38
000000000007ff48	bl	0x5759bc ; symbol stub for: __Znwm
000000000007ff4c	mov	x20, x0
000000000007ff50	mov	x1, x19
000000000007ff54	bl	__ZN13ChargeEffectsC1ERK11CdSelection
000000000007ff58	ldr	x0, [x19, #0x190]
000000000007ff5c	str	x20, [x19, #0x190]
000000000007ff60	cbz	x0, 0x7ff74
000000000007ff64	ldr	x8, [x0]
000000000007ff68	ldr	x8, [x8, #0x8]
000000000007ff6c	blr	x8
000000000007ff70	ldr	x20, [x19, #0x190]
000000000007ff74	str	x22, [x21, #0xd00]
000000000007ff78	strb	wzr, [x19, #0x9]
000000000007ff7c	mov	x0, x20
000000000007ff80	ldp	x29, x30, [sp, #0x50]
000000000007ff84	ldp	x20, x19, [sp, #0x40]
000000000007ff88	ldp	x22, x21, [sp, #0x30]
000000000007ff8c	add	sp, sp, #0x60
000000000007ff90	ret
000000000007ff94	mov	w0, #0x20
000000000007ff98	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000007ff9c	mov	x19, x0
000000000007ffa0	adrp	x1, 1431 ; 0x616000
000000000007ffa4	add	x1, x1, #0x8ac ; literal pool for: "lastSelection != this"
000000000007ffa8	add	x0, sp, #0x18
000000000007ffac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000007ffb0	adrp	x1, 1431 ; 0x616000
000000000007ffb4	add	x1, x1, #0x8c2 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/Selection.cpp"
000000000007ffb8	mov	x0, sp
000000000007ffbc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000007ffc0	mov	w21, #0x1
000000000007ffc4	add	x1, sp, #0x18
000000000007ffc8	mov	x2, sp
000000000007ffcc	mov	x0, x19
000000000007ffd0	mov	w3, #0x830
000000000007ffd4	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
000000000007ffd8	mov	w21, #0x0
000000000007ffdc	adrp	x1, 1531 ; 0x67a000
000000000007ffe0	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
000000000007ffe4	adrp	x2, 1530 ; 0x679000
000000000007ffe8	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
000000000007ffec	mov	x0, x19
000000000007fff0	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000007fff4	brk	#0x1
000000000007fff8	mov	x20, x0
000000000007fffc	ldrsb	w8, [sp, #0x17]
0000000000080000	tbz	w8, #0x1f, 0x8000c
0000000000080004	ldr	x0, [sp]
0000000000080008	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008000c	ldrsb	w8, [sp, #0x2f]
0000000000080010	tbz	w8, #0x1f, 0x80024
0000000000080014	ldr	x0, [sp, #0x18]
0000000000080018	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008001c	tbnz	w21, #0x0, 0x80048
0000000000080020	b	0x80070
0000000000080024	cbnz	w21, 0x80048
0000000000080028	b	0x80070
000000000008002c	mov	x20, x0
0000000000080030	ldrsb	w8, [sp, #0x2f]
0000000000080034	tbz	w8, #0x1f, 0x80048
0000000000080038	ldr	x0, [sp, #0x18]
000000000008003c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000080040	b	0x80048
0000000000080044	mov	x20, x0
0000000000080048	mov	x0, x19
000000000008004c	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000080050	b	0x80070
0000000000080054	mov	x8, x20
0000000000080058	mov	x20, x0
000000000008005c	mov	x0, x8
0000000000080060	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000080064	b	0x8006c
0000000000080068	mov	x20, x0
000000000008006c	str	x22, [x21, #0xd00]
0000000000080070	mov	x0, x20
0000000000080074	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdSelection::GetRxnInterpreter() const`

- **符号原名**：`__ZNK11CdSelection17GetRxnInterpreterEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：89 行

```asm
0000000000079fd8	sub	sp, sp, #0x70
0000000000079fdc	stp	x24, x23, [sp, #0x30]
0000000000079fe0	stp	x22, x21, [sp, #0x40]
0000000000079fe4	stp	x20, x19, [sp, #0x50]
0000000000079fe8	stp	x29, x30, [sp, #0x60]
0000000000079fec	add	x29, sp, #0x60
0000000000079ff0	mov	x19, x0
0000000000079ff4	ldr	x0, [x0, #0x178]
0000000000079ff8	cbnz	x0, 0x7a03c
0000000000079ffc	adrp	x22, 1622 ; 0x6cf000
000000000007a000	ldr	x23, [x22, #0xcf8]
000000000007a004	cmp	x23, x19
000000000007a008	b.eq	0x7a058
000000000007a00c	str	x19, [x22, #0xcf8]
000000000007a010	mov	w0, #0xa8
000000000007a014	bl	0x5759bc ; symbol stub for: __Znwm
000000000007a018	mov	x20, x0
000000000007a01c	mov	x1, x19
000000000007a020	bl	__ZN14RxnInterpreterC1ERK11CdSelection
000000000007a024	add	x21, x19, #0x178
000000000007a028	mov	x0, x21
000000000007a02c	mov	x1, x20
000000000007a030	bl	__ZNSt3__110unique_ptrI14RxnInterpreterNS_14default_deleteIS1_EEE5resetB8ue170006EPS1_
000000000007a034	str	x23, [x22, #0xcf8]
000000000007a038	ldr	x0, [x21]
000000000007a03c	strb	wzr, [x19, #0x9]
000000000007a040	ldp	x29, x30, [sp, #0x60]
000000000007a044	ldp	x20, x19, [sp, #0x50]
000000000007a048	ldp	x22, x21, [sp, #0x40]
000000000007a04c	ldp	x24, x23, [sp, #0x30]
000000000007a050	add	sp, sp, #0x70
000000000007a054	ret
000000000007a058	mov	w0, #0x20
000000000007a05c	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000007a060	mov	x19, x0
000000000007a064	adrp	x1, 1436 ; 0x616000
000000000007a068	add	x1, x1, #0x8ac ; literal pool for: "lastSelection != this"
000000000007a06c	add	x0, sp, #0x18
000000000007a070	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000007a074	adrp	x1, 1436 ; 0x616000
000000000007a078	add	x1, x1, #0x8c2 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/Selection.cpp"
000000000007a07c	mov	x0, sp
000000000007a080	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000007a084	mov	w21, #0x1
000000000007a088	add	x1, sp, #0x18
000000000007a08c	mov	x2, sp
000000000007a090	mov	x0, x19
000000000007a094	mov	w3, #0x820
000000000007a098	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
000000000007a09c	mov	w21, #0x0
000000000007a0a0	adrp	x1, 1536 ; 0x67a000
000000000007a0a4	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
000000000007a0a8	adrp	x2, 1535 ; 0x679000
000000000007a0ac	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
000000000007a0b0	mov	x0, x19
000000000007a0b4	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000007a0b8	brk	#0x1
000000000007a0bc	mov	x20, x0
000000000007a0c0	ldrsb	w8, [sp, #0x17]
000000000007a0c4	tbz	w8, #0x1f, 0x7a0d0
000000000007a0c8	ldr	x0, [sp]
000000000007a0cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000007a0d0	ldrsb	w8, [sp, #0x2f]
000000000007a0d4	tbz	w8, #0x1f, 0x7a0e8
000000000007a0d8	ldr	x0, [sp, #0x18]
000000000007a0dc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000007a0e0	tbnz	w21, #0x0, 0x7a10c
000000000007a0e4	b	0x7a134
000000000007a0e8	cbnz	w21, 0x7a10c
000000000007a0ec	b	0x7a134
000000000007a0f0	mov	x20, x0
000000000007a0f4	ldrsb	w8, [sp, #0x2f]
000000000007a0f8	tbz	w8, #0x1f, 0x7a10c
000000000007a0fc	ldr	x0, [sp, #0x18]
000000000007a100	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000007a104	b	0x7a10c
000000000007a108	mov	x20, x0
000000000007a10c	mov	x0, x19
000000000007a110	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
000000000007a114	b	0x7a134
000000000007a118	mov	x1, x20
000000000007a11c	mov	x20, x0
000000000007a120	mov	x0, x1
000000000007a124	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000007a128	b	0x7a130
000000000007a12c	mov	x20, x0
000000000007a130	str	x23, [x22, #0xcf8]
000000000007a134	mov	x0, x20
000000000007a138	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdSelection::GetBracketAnalyzer() const`

- **符号原名**：`__ZNK11CdSelection18GetBracketAnalyzerEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：89 行

```asm
000000000007fdac	sub	sp, sp, #0x70
000000000007fdb0	stp	x24, x23, [sp, #0x30]
000000000007fdb4	stp	x22, x21, [sp, #0x40]
000000000007fdb8	stp	x20, x19, [sp, #0x50]
000000000007fdbc	stp	x29, x30, [sp, #0x60]
000000000007fdc0	add	x29, sp, #0x60
000000000007fdc4	mov	x19, x0
000000000007fdc8	ldr	x0, [x0, #0x170]
000000000007fdcc	cbnz	x0, 0x7fe10
000000000007fdd0	adrp	x22, 1616 ; 0x6cf000
000000000007fdd4	ldr	x23, [x22, #0xcf0]
000000000007fdd8	cmp	x23, x19
000000000007fddc	b.eq	0x7fe2c
000000000007fde0	str	x19, [x22, #0xcf0]
000000000007fde4	mov	w0, #0x38
000000000007fde8	bl	0x5759bc ; symbol stub for: __Znwm
000000000007fdec	mov	x20, x0
000000000007fdf0	mov	x1, x19
000000000007fdf4	bl	__ZN15BracketAnalyzerC1ERK11CdSelection
000000000007fdf8	add	x21, x19, #0x170
000000000007fdfc	mov	x0, x21
000000000007fe00	mov	x1, x20
000000000007fe04	bl	__ZNSt3__110unique_ptrI15BracketAnalyzerNS_14default_deleteIS1_EEE5resetB8ue170006EPS1_
000000000007fe08	str	x23, [x22, #0xcf0]
000000000007fe0c	ldr	x0, [x21]
000000000007fe10	strb	wzr, [x19, #0x9]
000000000007fe14	ldp	x29, x30, [sp, #0x60]
000000000007fe18	ldp	x20, x19, [sp, #0x50]
000000000007fe1c	ldp	x22, x21, [sp, #0x40]
000000000007fe20	ldp	x24, x23, [sp, #0x30]
000000000007fe24	add	sp, sp, #0x70
000000000007fe28	ret
000000000007fe2c	mov	w0, #0x20
000000000007fe30	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000007fe34	mov	x19, x0
000000000007fe38	adrp	x1, 1431 ; 0x616000
000000000007fe3c	add	x1, x1, #0x8ac ; literal pool for: "lastSelection != this"
000000000007fe40	add	x0, sp, #0x18
000000000007fe44	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000007fe48	adrp	x1, 1431 ; 0x616000
000000000007fe4c	add	x1, x1, #0x8c2 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/Selection.cpp"
000000000007fe50	mov	x0, sp
000000000007fe54	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000007fe58	mov	w21, #0x1
000000000007fe5c	add	x1, sp, #0x18
000000000007fe60	mov	x2, sp
000000000007fe64	mov	x0, x19
000000000007fe68	mov	w3, #0x810
000000000007fe6c	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
000000000007fe70	mov	w21, #0x0
000000000007fe74	adrp	x1, 1531 ; 0x67a000
000000000007fe78	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
000000000007fe7c	adrp	x2, 1530 ; 0x679000
000000000007fe80	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
000000000007fe84	mov	x0, x19
000000000007fe88	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000007fe8c	brk	#0x1
000000000007fe90	mov	x20, x0
000000000007fe94	ldrsb	w8, [sp, #0x17]
000000000007fe98	tbz	w8, #0x1f, 0x7fea4
000000000007fe9c	ldr	x0, [sp]
000000000007fea0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000007fea4	ldrsb	w8, [sp, #0x2f]
000000000007fea8	tbz	w8, #0x1f, 0x7febc
000000000007feac	ldr	x0, [sp, #0x18]
000000000007feb0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000007feb4	tbnz	w21, #0x0, 0x7fee0
000000000007feb8	b	0x7ff08
000000000007febc	cbnz	w21, 0x7fee0
000000000007fec0	b	0x7ff08
000000000007fec4	mov	x20, x0
000000000007fec8	ldrsb	w8, [sp, #0x2f]
000000000007fecc	tbz	w8, #0x1f, 0x7fee0
000000000007fed0	ldr	x0, [sp, #0x18]
000000000007fed4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000007fed8	b	0x7fee0
000000000007fedc	mov	x20, x0
000000000007fee0	mov	x0, x19
000000000007fee4	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
000000000007fee8	b	0x7ff08
000000000007feec	mov	x1, x20
000000000007fef0	mov	x20, x0
000000000007fef4	mov	x0, x1
000000000007fef8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000007fefc	b	0x7ff04
000000000007ff00	mov	x20, x0
000000000007ff04	str	x23, [x22, #0xcf0]
000000000007ff08	mov	x0, x20
000000000007ff0c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdSelection::RefreshCachedAltGroups() const`

- **符号原名**：`__ZNK11CdSelection22RefreshCachedAltGroupsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：88 行

```asm
000000000007e49c	sub	sp, sp, #0x60
000000000007e4a0	stp	x26, x25, [sp, #0x10]
000000000007e4a4	stp	x24, x23, [sp, #0x20]
000000000007e4a8	stp	x22, x21, [sp, #0x30]
000000000007e4ac	stp	x20, x19, [sp, #0x40]
000000000007e4b0	stp	x29, x30, [sp, #0x50]
000000000007e4b4	add	x29, sp, #0x50
000000000007e4b8	mov	x20, x0
000000000007e4bc	ldr	x8, [x20, #0xc0]!
000000000007e4c0	cbnz	x8, 0x7e5e0
000000000007e4c4	mov	x19, x0
000000000007e4c8	mov	x0, x20
000000000007e4cc	bl	__Z14AllocateIfNullI11CDObjectSetI10CDAltGroupEEvRNSt3__110unique_ptrIT_NS3_14default_deleteIS5_EEEE
000000000007e4d0	movi.2d	v0, #0000000000000000
000000000007e4d4	str	d0, [x19, #0x200]
000000000007e4d8	mov	x0, x19
000000000007e4dc	bl	__ZNK11CdSelection19RefreshCachedTitlesEv
000000000007e4e0	ldr	x8, [x19, #0x70]
000000000007e4e4	ldr	x25, [x8], #0x8
000000000007e4e8	cmp	x25, x8
000000000007e4ec	b.eq	0x7e5e0
000000000007e4f0	add	x23, x19, #0x204
000000000007e4f4	adrp	x21, 1539 ; 0x681000
000000000007e4f8	add	x21, x21, #0xf18
000000000007e4fc	adrp	x22, 1560 ; 0x696000
000000000007e500	add	x22, x22, #0x428
000000000007e504	add	x24, sp, #0x4
000000000007e508	ldr	x0, [x25, #0x20]
000000000007e50c	ldr	x8, [x0]
000000000007e510	ldr	x8, [x8, #0x440]
000000000007e514	blr	x8
000000000007e518	cbz	w0, 0x7e5a0
000000000007e51c	ldr	x0, [x25, #0x20]
000000000007e520	cbz	x0, 0x7e5a0
000000000007e524	ldrb	w8, [x0, #0x38]
000000000007e528	cbnz	w8, 0x7e5a0
000000000007e52c	mov	x1, x21
000000000007e530	mov	x2, x22
000000000007e534	mov	x3, #0x0
000000000007e538	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000007e53c	cbz	x0, 0x7e5a0
000000000007e540	ldr	x8, [x20]
000000000007e544	str	x0, [sp, #0x8]
000000000007e548	add	x1, sp, #0x8
000000000007e54c	add	x2, sp, #0x8
000000000007e550	mov	x0, x8
000000000007e554	bl	__ZNSt3__16__treeIP10CDAltGroup16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000007e558	ldr	x8, [x25, #0x20]
000000000007e55c	ldrsb	w9, [x8, #0x107]
000000000007e560	tbnz	w9, #0x1f, 0x7e56c
000000000007e564	and	x8, x9, #0xff
000000000007e568	b	0x7e570
000000000007e56c	ldr	x8, [x8, #0xf8]
000000000007e570	str	w8, [sp, #0x4]
000000000007e574	ldr	w9, [x19, #0x200]
000000000007e578	cmp	w9, w8
000000000007e57c	csel	w9, w9, w8, gt
000000000007e580	str	w9, [x19, #0x200]
000000000007e584	ldr	w9, [x19, #0x204]
000000000007e588	cmp	w9, w8
000000000007e58c	csel	x8, x24, x23, gt
000000000007e590	cmp	w9, #0x0
000000000007e594	csel	x8, x8, x24, gt
000000000007e598	ldr	w8, [x8]
000000000007e59c	str	w8, [x19, #0x204]
000000000007e5a0	ldr	x9, [x25, #0x8]
000000000007e5a4	cbz	x9, 0x7e5b8
000000000007e5a8	mov	x8, x9
000000000007e5ac	ldr	x9, [x9]
000000000007e5b0	cbnz	x9, 0x7e5a8
000000000007e5b4	b	0x7e5cc
000000000007e5b8	ldr	x8, [x25, #0x10]
000000000007e5bc	ldr	x9, [x8]
000000000007e5c0	cmp	x9, x25
000000000007e5c4	mov	x25, x8
000000000007e5c8	b.ne	0x7e5b8
000000000007e5cc	ldr	x9, [x19, #0x70]
000000000007e5d0	add	x9, x9, #0x8
000000000007e5d4	mov	x25, x8
000000000007e5d8	cmp	x8, x9
000000000007e5dc	b.ne	0x7e508
000000000007e5e0	ldp	x29, x30, [sp, #0x50]
000000000007e5e4	ldp	x20, x19, [sp, #0x40]
000000000007e5e8	ldp	x22, x21, [sp, #0x30]
000000000007e5ec	ldp	x24, x23, [sp, #0x20]
000000000007e5f0	ldp	x26, x25, [sp, #0x10]
000000000007e5f4	add	sp, sp, #0x60
000000000007e5f8	ret
```

### `CdSelection::ChmSignature() const`

- **符号原名**：`__ZNK11CdSelection12ChmSignatureEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：79 行

```asm
0000000000083d68	stp	x24, x23, [sp, #-0x40]!
0000000000083d6c	stp	x22, x21, [sp, #0x10]
0000000000083d70	stp	x20, x19, [sp, #0x20]
0000000000083d74	stp	x29, x30, [sp, #0x30]
0000000000083d78	add	x29, sp, #0x30
0000000000083d7c	mov	x20, x0
0000000000083d80	mov	x19, x8
0000000000083d84	ldr	x8, [x0]
0000000000083d88	ldr	x8, [x8, #0xe8]
0000000000083d8c	blr	x8
0000000000083d90	ldr	x8, [x20, #0x20]
0000000000083d94	ldr	x22, [x8], #0x8
0000000000083d98	cmp	x22, x8
0000000000083d9c	b.eq	0x83df8
0000000000083da0	adrp	x21, 1427 ; 0x616000
0000000000083da4	add	x21, x21, #0x97b ; literal pool for: "Va"
0000000000083da8	ldr	x0, [x22, #0x20]
0000000000083dac	mov	x1, #0x0
0000000000083db0	bl	__ZNK6CDAtom14UsesPropertiesEPNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000083db4	tbnz	w0, #0x0, 0x83e88
0000000000083db8	ldr	x9, [x22, #0x8]
0000000000083dbc	cbz	x9, 0x83dd0
0000000000083dc0	mov	x8, x9
0000000000083dc4	ldr	x9, [x9]
0000000000083dc8	cbnz	x9, 0x83dc0
0000000000083dcc	b	0x83de4
0000000000083dd0	ldr	x8, [x22, #0x10]
0000000000083dd4	ldr	x9, [x8]
0000000000083dd8	cmp	x9, x22
0000000000083ddc	mov	x22, x8
0000000000083de0	b.ne	0x83dd0
0000000000083de4	ldr	x9, [x20, #0x20]
0000000000083de8	add	x9, x9, #0x8
0000000000083dec	mov	x22, x8
0000000000083df0	cmp	x8, x9
0000000000083df4	b.ne	0x83da8
0000000000083df8	ldr	x8, [x20]
0000000000083dfc	ldr	x8, [x8, #0xf0]
0000000000083e00	mov	x0, x20
0000000000083e04	blr	x8
0000000000083e08	ldr	x8, [x20, #0x28]
0000000000083e0c	ldr	x23, [x8], #0x8
0000000000083e10	cmp	x23, x8
0000000000083e14	b.eq	0x83e80
0000000000083e18	adrp	x21, 1427 ; 0x616000
0000000000083e1c	add	x21, x21, #0x97b ; literal pool for: "Va"
0000000000083e20	adrp	x22, 1427 ; 0x616000
0000000000083e24	add	x22, x22, #0x97e ; literal pool for: "VY"
0000000000083e28	ldr	x0, [x23, #0x20]
0000000000083e2c	mov	x1, #0x0
0000000000083e30	bl	__ZNK6CDBond15GetBondQueryTagEPN2cs12RectTemplateIdEE
0000000000083e34	tbnz	w0, #0x0, 0x83e88
0000000000083e38	ldr	x9, [x23, #0x8]
0000000000083e3c	cbz	x9, 0x83e50
0000000000083e40	mov	x8, x9
0000000000083e44	ldr	x9, [x9]
0000000000083e48	cbnz	x9, 0x83e40
0000000000083e4c	b	0x83e64
0000000000083e50	ldr	x8, [x23, #0x10]
0000000000083e54	ldr	x9, [x8]
0000000000083e58	cmp	x9, x23
0000000000083e5c	mov	x23, x8
0000000000083e60	b.ne	0x83e50
0000000000083e64	ldr	x9, [x20, #0x28]
0000000000083e68	add	x9, x9, #0x8
0000000000083e6c	mov	x23, x8
0000000000083e70	cmp	x8, x9
0000000000083e74	b.ne	0x83e28
0000000000083e78	mov	x21, x22
0000000000083e7c	b	0x83e88
0000000000083e80	adrp	x21, 1427 ; 0x616000
0000000000083e84	add	x21, x21, #0x97e ; literal pool for: "VY"
0000000000083e88	mov	x0, x19
0000000000083e8c	mov	x1, x21
0000000000083e90	ldp	x29, x30, [sp, #0x30]
0000000000083e94	ldp	x20, x19, [sp, #0x20]
0000000000083e98	ldp	x22, x21, [sp, #0x10]
0000000000083e9c	ldp	x24, x23, [sp], #0x40
0000000000083ea0	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
```

### `CdSelection::RefreshCachedFragments() const`

- **符号原名**：`__ZNK11CdSelection22RefreshCachedFragmentsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：76 行

```asm
000000000007ded4	sub	sp, sp, #0x60
000000000007ded8	stp	x26, x25, [sp, #0x10]
000000000007dedc	stp	x24, x23, [sp, #0x20]
000000000007dee0	stp	x22, x21, [sp, #0x30]
000000000007dee4	stp	x20, x19, [sp, #0x40]
000000000007dee8	stp	x29, x30, [sp, #0x50]
000000000007deec	add	x29, sp, #0x50
000000000007def0	mov	x20, x0
000000000007def4	ldr	x8, [x20, #0xa0]!
000000000007def8	cbnz	x8, 0x7dfe8
000000000007defc	mov	x19, x0
000000000007df00	mov	x0, x20
000000000007df04	bl	__Z14AllocateIfNullI11CDObjectSetI10CDFragmentEEvRNSt3__110unique_ptrIT_NS3_14default_deleteIS5_EEEE
000000000007df08	ldr	x8, [x19]
000000000007df0c	ldr	x8, [x8, #0xe0]
000000000007df10	mov	x0, x19
000000000007df14	blr	x8
000000000007df18	ldr	x8, [x19, #0x18]
000000000007df1c	ldp	x25, x9, [x8]
000000000007df20	cmp	x25, x9
000000000007df24	b.eq	0x7dfe8
000000000007df28	adrp	x21, 1574 ; 0x6a3000
000000000007df2c	add	x21, x21, #0xc78
000000000007df30	adrp	x22, 1540 ; 0x681000
000000000007df34	add	x22, x22, #0x400
000000000007df38	ldr	x9, [x25]
000000000007df3c	ldr	x26, [x9, #0x210]
000000000007df40	ldr	x9, [x9, #0x218]
000000000007df44	cmp	x26, x9
000000000007df48	b.eq	0x7dfd8
000000000007df4c	ldr	x24, [x26]
000000000007df50	cbz	x24, 0x7df5c
000000000007df54	ldrb	w8, [x24, #0x38]
000000000007df58	cbz	w8, 0x7df74
000000000007df5c	add	x26, x26, #0x8
000000000007df60	ldr	x8, [x25]
000000000007df64	ldr	x8, [x8, #0x218]
000000000007df68	cmp	x26, x8
000000000007df6c	b.ne	0x7df4c
000000000007df70	b	0x7dfd4
000000000007df74	mov	x0, x24
000000000007df78	mov	x1, x21
000000000007df7c	mov	x2, x22
000000000007df80	mov	x3, #0x0
000000000007df84	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000007df88	cbz	x0, 0x7df5c
000000000007df8c	mov	x23, x0
000000000007df90	ldr	x8, [x19]
000000000007df94	ldr	x8, [x8, #0x68]
000000000007df98	mov	x0, x19
000000000007df9c	mov	x1, x24
000000000007dfa0	blr	x8
000000000007dfa4	cbz	w0, 0x7df5c
000000000007dfa8	ldr	x0, [x26]
000000000007dfac	ldr	x8, [x0]
000000000007dfb0	ldr	x8, [x8, #0x448]
000000000007dfb4	blr	x8
000000000007dfb8	cbz	w0, 0x7df5c
000000000007dfbc	ldr	x0, [x20]
000000000007dfc0	str	x23, [sp, #0x8]
000000000007dfc4	add	x1, sp, #0x8
000000000007dfc8	add	x2, sp, #0x8
000000000007dfcc	bl	__ZNSt3__16__treeIP10CDFragment16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000007dfd0	b	0x7df5c
000000000007dfd4	ldr	x8, [x19, #0x18]
000000000007dfd8	add	x25, x25, #0x8
000000000007dfdc	ldr	x9, [x8, #0x8]
000000000007dfe0	cmp	x25, x9
000000000007dfe4	b.ne	0x7df38
000000000007dfe8	ldp	x29, x30, [sp, #0x50]
000000000007dfec	ldp	x20, x19, [sp, #0x40]
000000000007dff0	ldp	x22, x21, [sp, #0x30]
000000000007dff4	ldp	x24, x23, [sp, #0x20]
000000000007dff8	ldp	x26, x25, [sp, #0x10]
000000000007dffc	add	sp, sp, #0x60
000000000007e000	ret
```

### `CdSelection::GetNumFragments() const`

- **符号原名**：`__ZNK11CdSelection15GetNumFragmentsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：75 行

```asm
000000000007e9f8	sub	sp, sp, #0x50
000000000007e9fc	stp	x22, x21, [sp, #0x20]
000000000007ea00	stp	x20, x19, [sp, #0x30]
000000000007ea04	stp	x29, x30, [sp, #0x40]
000000000007ea08	add	x29, sp, #0x40
000000000007ea0c	mov	x19, x0
000000000007ea10	ldr	w0, [x0, #0x148]
000000000007ea14	tbz	w0, #0x1f, 0x7eaf4
000000000007ea18	str	wzr, [x19, #0x148]
000000000007ea1c	ldr	x8, [x19]
000000000007ea20	ldr	x8, [x8, #0xe8]
000000000007ea24	mov	x0, x19
000000000007ea28	blr	x8
000000000007ea2c	mov	x8, sp
000000000007ea30	add	x8, x8, #0x8
000000000007ea34	stp	xzr, xzr, [sp, #0x8]
000000000007ea38	str	x8, [sp]
000000000007ea3c	ldr	x8, [x19, #0x20]
000000000007ea40	ldr	x20, [x8], #0x8
000000000007ea44	cmp	x20, x8
000000000007ea48	b.eq	0x7eadc
000000000007ea4c	ldr	x8, [x20, #0x20]
000000000007ea50	add	x22, x8, #0x30
000000000007ea54	ldr	x21, [x22]
000000000007ea58	cbz	x21, 0x7ea7c
000000000007ea5c	mov	x22, x21
000000000007ea60	ldr	x1, [x22, #0x30]!
000000000007ea64	cbz	x1, 0x7ea7c
000000000007ea68	ldr	x8, [x19]
000000000007ea6c	ldr	x8, [x8, #0x68]
000000000007ea70	mov	x0, x19
000000000007ea74	blr	x8
000000000007ea78	tbnz	w0, #0x0, 0x7ea54
000000000007ea7c	str	x21, [sp, #0x18]
000000000007ea80	mov	x0, sp
000000000007ea84	add	x1, sp, #0x18
000000000007ea88	add	x2, sp, #0x18
000000000007ea8c	bl	__ZNSt3__16__treeIP16CDGroupLikeThing16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000007ea90	ldr	x9, [x20, #0x8]
000000000007ea94	cbz	x9, 0x7eaa8
000000000007ea98	mov	x8, x9
000000000007ea9c	ldr	x9, [x9]
000000000007eaa0	cbnz	x9, 0x7ea98
000000000007eaa4	b	0x7eabc
000000000007eaa8	ldr	x8, [x20, #0x10]
000000000007eaac	ldr	x9, [x8]
000000000007eab0	cmp	x9, x20
000000000007eab4	mov	x20, x8
000000000007eab8	b.ne	0x7eaa8
000000000007eabc	ldr	x9, [x19, #0x20]
000000000007eac0	add	x9, x9, #0x8
000000000007eac4	mov	x20, x8
000000000007eac8	cmp	x8, x9
000000000007eacc	b.ne	0x7ea4c
000000000007ead0	ldr	w8, [sp, #0x10]
000000000007ead4	ldr	x1, [sp, #0x8]
000000000007ead8	b	0x7eae4
000000000007eadc	mov	x1, #0x0
000000000007eae0	mov	w8, #0x0
000000000007eae4	str	w8, [x19, #0x148]
000000000007eae8	mov	x0, sp
000000000007eaec	bl	__ZNSt3__16__treeIP16CDGroupLikeThing16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000007eaf0	ldr	w0, [x19, #0x148]
000000000007eaf4	ldp	x29, x30, [sp, #0x40]
000000000007eaf8	ldp	x20, x19, [sp, #0x30]
000000000007eafc	ldp	x22, x21, [sp, #0x20]
000000000007eb00	add	sp, sp, #0x50
000000000007eb04	ret
000000000007eb08	b	0x7eb0c
000000000007eb0c	mov	x19, x0
000000000007eb10	ldr	x1, [sp, #0x8]
000000000007eb14	mov	x0, sp
000000000007eb18	bl	__ZNSt3__16__treeIP16CDGroupLikeThing16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000007eb1c	mov	x0, x19
000000000007eb20	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdSelection::FindLongestMatchingAltGroup(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK11CdSelection27FindLongestMatchingAltGroupERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：74 行

```asm
00000000000840dc	stp	x28, x27, [sp, #-0x60]!
00000000000840e0	stp	x26, x25, [sp, #0x10]
00000000000840e4	stp	x24, x23, [sp, #0x20]
00000000000840e8	stp	x22, x21, [sp, #0x30]
00000000000840ec	stp	x20, x19, [sp, #0x40]
00000000000840f0	stp	x29, x30, [sp, #0x50]
00000000000840f4	add	x29, sp, #0x50
00000000000840f8	mov	x20, x1
00000000000840fc	mov	x19, x0
0000000000084100	bl	__ZNK11CdSelection22RefreshCachedAltGroupsEv
0000000000084104	ldr	x21, [x19, #0xc0]
0000000000084108	ldr	x24, [x21], #0x8
000000000008410c	cmp	x24, x21
0000000000084110	b.eq	0x841e0
0000000000084114	mov	x19, #0x0
0000000000084118	mov	w22, #0x0
000000000008411c	ldrb	w8, [x20, #0x17]
0000000000084120	sxtb	w9, w8
0000000000084124	cmp	w9, #0x0
0000000000084128	ldp	x10, x9, [x20]
000000000008412c	csel	x23, x9, x8, lt
0000000000084130	csel	x20, x10, x20, lt
0000000000084134	ldr	x25, [x24, #0x20]
0000000000084138	ldrsb	w8, [x25, #0x107]
000000000008413c	tbnz	w8, #0x1f, 0x8415c
0000000000084140	and	w8, w8, #0xff
0000000000084144	cmp	w8, w23
0000000000084148	ccmp	w22, w8, #0x0, le
000000000008414c	b.ge	0x841a4
0000000000084150	add	x1, x25, #0xf0
0000000000084154	mov	x26, x8
0000000000084158	b	0x84174
000000000008415c	ldr	x26, [x25, #0xf8]
0000000000084160	cmp	w26, w23
0000000000084164	ccmp	w22, w26, #0x0, le
0000000000084168	b.ge	0x841a4
000000000008416c	and	x8, x26, #0xffffffff
0000000000084170	ldr	x1, [x25, #0xf0]
0000000000084174	cmp	x23, x8
0000000000084178	csel	x9, x23, x8, lo
000000000008417c	cmp	x9, x8
0000000000084180	csel	x2, x9, x8, lo
0000000000084184	cset	w27, eq
0000000000084188	mov	x0, x20
000000000008418c	bl	0x575e84 ; symbol stub for: _memcmp
0000000000084190	cmp	w0, #0x0
0000000000084194	cset	w8, eq
0000000000084198	tst	w8, w27
000000000008419c	csel	w22, w26, w22, ne
00000000000841a0	csel	x19, x25, x19, ne
00000000000841a4	ldr	x9, [x24, #0x8]
00000000000841a8	cbz	x9, 0x841bc
00000000000841ac	mov	x8, x9
00000000000841b0	ldr	x9, [x9]
00000000000841b4	cbnz	x9, 0x841ac
00000000000841b8	b	0x841d0
00000000000841bc	ldr	x8, [x24, #0x10]
00000000000841c0	ldr	x9, [x8]
00000000000841c4	cmp	x9, x24
00000000000841c8	mov	x24, x8
00000000000841cc	b.ne	0x841bc
00000000000841d0	mov	x24, x8
00000000000841d4	cmp	x8, x21
00000000000841d8	b.ne	0x84134
00000000000841dc	b	0x841e4
00000000000841e0	mov	x19, #0x0
00000000000841e4	mov	x0, x19
00000000000841e8	ldp	x29, x30, [sp, #0x50]
00000000000841ec	ldp	x20, x19, [sp, #0x40]
00000000000841f0	ldp	x22, x21, [sp, #0x30]
00000000000841f4	ldp	x24, x23, [sp, #0x20]
00000000000841f8	ldp	x26, x25, [sp, #0x10]
00000000000841fc	ldp	x28, x27, [sp], #0x60
0000000000084200	ret
```

### `CdSelection::GetActualObjectsLogicalBounds() const`

- **符号原名**：`__ZNK11CdSelection29GetActualObjectsLogicalBoundsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：72 行

```asm
0000000000081398	sub	sp, sp, #0x80
000000000008139c	stp	x22, x21, [sp, #0x50]
00000000000813a0	stp	x20, x19, [sp, #0x60]
00000000000813a4	stp	x29, x30, [sp, #0x70]
00000000000813a8	add	x29, sp, #0x70
00000000000813ac	mov	x19, x8
00000000000813b0	adrp	x8, 1529 ; 0x67a000
00000000000813b4	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000000813b8	ldr	x8, [x8]
00000000000813bc	stur	x8, [x29, #-0x28]
00000000000813c0	ldr	x8, [x0, #0x120]
00000000000813c4	cbnz	x8, 0x81440
00000000000813c8	mov	x20, x0
00000000000813cc	adrp	x8, 1534 ; 0x67f000
00000000000813d0	add	x8, x8, #0x7b8
00000000000813d4	add	x21, sp, #0x28
00000000000813d8	str	x8, [sp, #0x28]
00000000000813dc	str	x21, [sp, #0x40]
00000000000813e0	mov	x8, sp
00000000000813e4	add	x1, sp, #0x28
00000000000813e8	bl	__ZNK11CdSelection22GetActualObjectsBoundsERKNSt3__18functionIFN2cs12RectTemplateIdEERK8CDObjectEEE
00000000000813ec	ldr	x0, [sp, #0x40]
00000000000813f0	cmp	x0, x21
00000000000813f4	b.eq	0x81404
00000000000813f8	cbz	x0, 0x81418
00000000000813fc	mov	w8, #0x5
0000000000081400	b	0x8140c
0000000000081404	mov	w8, #0x4
0000000000081408	add	x0, sp, #0x28
000000000008140c	ldr	x9, [x0]
0000000000081410	ldr	x8, [x9, x8, lsl #3]
0000000000081414	blr	x8
0000000000081418	mov	w0, #0x20
000000000008141c	bl	0x5759bc ; symbol stub for: __Znwm
0000000000081420	mov	x8, x0
0000000000081424	ldp	q0, q1, [sp]
0000000000081428	stp	q0, q1, [x0]
000000000008142c	ldr	x0, [x20, #0x120]
0000000000081430	str	x8, [x20, #0x120]
0000000000081434	cbz	x0, 0x81440
0000000000081438	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008143c	ldr	x8, [x20, #0x120]
0000000000081440	ldr	q0, [x8]
0000000000081444	str	q0, [x19]
0000000000081448	ldr	q0, [x8, #0x10]
000000000008144c	str	q0, [x19, #0x10]
0000000000081450	ldur	x8, [x29, #-0x28]
0000000000081454	adrp	x9, 1529 ; 0x67a000
0000000000081458	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000008145c	ldr	x9, [x9]
0000000000081460	cmp	x9, x8
0000000000081464	b.ne	0x8147c
0000000000081468	ldp	x29, x30, [sp, #0x70]
000000000008146c	ldp	x20, x19, [sp, #0x60]
0000000000081470	ldp	x22, x21, [sp, #0x50]
0000000000081474	add	sp, sp, #0x80
0000000000081478	ret
000000000008147c	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
0000000000081480	mov	x19, x0
0000000000081484	ldr	x0, [sp, #0x40]
0000000000081488	cmp	x0, x21
000000000008148c	b.ne	0x8149c
0000000000081490	mov	w8, #0x4
0000000000081494	add	x0, sp, #0x28
0000000000081498	b	0x814a4
000000000008149c	cbz	x0, 0x814b0
00000000000814a0	mov	w8, #0x5
00000000000814a4	ldr	x9, [x0]
00000000000814a8	ldr	x8, [x9, x8, lsl #3]
00000000000814ac	blr	x8
00000000000814b0	mov	x0, x19
00000000000814b4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

