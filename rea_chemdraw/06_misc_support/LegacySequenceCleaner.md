# 类反汇编规范：`LegacySequenceCleaner`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：37

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `LegacySequenceCleaner::LegacySequenceCleaner()` | 15 | Medium |
| `LegacySequenceCleaner::LegacySequenceCleaner()` | 15 | Medium |
| `LegacySequenceCleaner::CleanUpFragment(CDFragment&)` | 1870 | Complex |
| `LegacySequenceCleaner::DetermineSpacing(CDFragment&, double&, double&, double&) const` | 107 | Complex |
| `LegacySequenceCleaner::GetPropertiesToUpdate(std::__1::set<CDChemicalProperty*, std::__1::less<CDChemicalProperty*>, std::__1::allocator<CDChemicalProperty*>>&, CDAtom*) const` | 21 | Medium |
| `LegacySequenceCleaner::ModifySequenceDisplay(Page const&, CDObjectSet<CDObject> const&, std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>> const&, std::__1::vector<CDBond*, std::__1::allocator<CDBond*>> const&, std::__1::set<CDChemicalProperty*, std::__1::less<CDChemicalProperty*>, std::__1::allocator<CDChemicalProperty*>>&, CDObjectSet<CDBond>&) const` | 85 | Complex |
| `LegacySequenceCleaner::CleanupTerminiAndSidechains(std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>> const&) const` | 195 | Complex |
| `LegacySequenceCleaner::CleanSingleResidue(cs::PointTemplate3D<double>&, double, double, int, int&, int&, cs::PointTemplate3D<double>&, double&, CDObjectSet<CDAtom> const&, CDAtom*&, bool&, bool&, CDObjectSet<CDAtom> const&, CDAtom*) const` | 136 | Complex |
| `LegacySequenceCleaner::GetStartAndEndPoints(std::__1::vector<CDBond*, std::__1::allocator<CDBond*>> const&, std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>> const&, CDAtom*, CDAtom*, CDBond*&, CDBond*&, cs::PointTemplate3D<double>&, cs::PointTemplate3D<double>&) const` | 57 | Complex |
| `LegacySequenceCleaner::AlignResidueAlongBackbone(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, CDObjectSet<CDAtom> const&) const` | 67 | Complex |
| `LegacySequenceCleaner::AlternateResidues(cs::PointTemplate3D<double>&, cs::PointTemplate3D<double>&, CDObjectSet<CDObject> const&, CDObjectSet<CDAtom>&, CDAtom*, CDAtom*, CDBond*, CDBond*, CDAtom*, std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>> const&) const` | 352 | Complex |
| `LegacySequenceCleaner::ShiftResidueAtoms(cs::PointTemplate3D<double> const&, CDObjectSet<CDAtom> const&, CDAtom*) const` | 47 | Complex |
| `LegacySequenceCleaner::AdjustOverlaps(CDObjectSet<CDObject>, CDObjectSet<CDObject>, std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>>, CDObjectSet<CDBond>) const` | 198 | Complex |
| `LegacySequenceCleaner::CleanUpCarbonyl(CDAtom*, cs::PointTemplate3D<double> const&) const` | 130 | Complex |
| `LegacySequenceCleaner::CleanUpPhosphate(CDAtom*, cs::PointTemplate3D<double> const&, CDObjectSet<CDAtom> const&) const` | 232 | Complex |
| `LegacySequenceCleaner::SetPositionOfLabel(cs::PointTemplate3D<double>&, double&, CDObjectSet<CDAtom> const&, CDAtom*, CDAtom*) const` | 68 | Complex |
| `LegacySequenceCleaner::GetExpandedBranchedMonomers(CDAtom const&, CDObjectSet<CDAtom> const&) const` | 123 | Complex |
| `LegacySequenceCleaner::IncrementCountsAndOffsets(int, double&, cs::PointTemplate3D<double>&, int&, int&, cs::PointTemplate3D<double>&, double&, CDAtom*, bool&, CDAtom*, CDAtom*) const` | 64 | Complex |
| `LegacySequenceCleaner::OffsetLines(double const&, CDObjectSet<CDAtom> const&, cs::PointTemplate3D<double> const&, CDObjectSet<CDAtom>&, cs::PointTemplate3D<double>&) const` | 124 | Complex |
| `LegacySequenceCleaner::GetBackboneAtomsInCurrentLine(std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>> const&, CDObjectSet<CDAtom> const&) const` | 92 | Complex |
| `LegacySequenceCleaner::PositionPropertyLabels(double, std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>> const&, std::__1::map<CDAtom*, std::__1::vector<CDChemicalProperty*, std::__1::allocator<CDChemicalProperty*>>, std::__1::less<CDAtom*>, std::__1::allocator<std::__1::pair<CDAtom* const, std::__1::vector<CDChemicalProperty*, std::__1::allocator<CDChemicalProperty*>>>>>) const` | 255 | Complex |
| `LegacySequenceCleaner::ArrangeSequences(std::__1::vector<CDObjectSet<CDObject>, std::__1::allocator<CDObjectSet<CDObject>>>&) const` | 829 | Complex |
| `LegacySequenceCleaner::RepositionFragment(CDFragment&, CDAtom*, cs::PointTemplate3D<double> const&, std::__1::set<CDChemicalProperty*, std::__1::less<CDChemicalProperty*>, std::__1::allocator<CDChemicalProperty*>> const&) const` | 55 | Complex |
| `LegacySequenceCleaner::CleanUpBackboneRings(CDObjectSet<CDObject> const&, CDObjectSet<CDBond> const&, std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>> const&, cs::PointTemplate3D<double> const&) const` | 121 | Complex |
| `LegacySequenceCleaner::CleanFragments(std::__1::vector<CDFragment*, std::__1::allocator<CDFragment*>> const&)` | 17 | Medium |
| `LegacySequenceCleaner::AlignSequenceAtom(CDAtom*, CDAtom*, CDObjectSet<CDAtom> const&, CDObjectSet<CDAtom> const&, int&, bool, int&, double, double, cs::PointTemplate3D<double>&) const` | 342 | Complex |
| `LegacySequenceCleaner::GetSideChains(CDObjectSet<CDObject>&, std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>>&, CDObjectSet<CDBond>&) const` | 339 | Complex |
| `LegacySequenceCleaner::AlignResiduesAlongBackbone(std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>> const&) const` | 149 | Complex |
| `LegacySequenceCleaner::MakeSidechainsPerpendicular(std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>> const&, DerivedAtomBondTable const&, ccMolecule const*, ccRingInfo const&) const` | 341 | Complex |
| `LegacySequenceCleaner::AlignSidechainsAndCarbonyls(std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>> const&, CDObjectSet<CDAtom>&, double, DerivedAtomBondTable const&, ccMolecule const*, ccRingInfo const&) const` | 58 | Complex |
| `LegacySequenceCleaner::LabelExplicitCarbons(DerivedAtomBondTable const&, ccMolecule const*, ccRingInfo const&, CDObjectSet<CDAtom>&) const` | 143 | Complex |
| `LegacySequenceCleaner::UnlabelExplicitCarbons(CDObjectSet<CDObject> const&, DerivedAtomBondTable const&, ccMolecule const*) const` | 166 | Complex |
| `LegacySequenceCleaner::StoreAnyBondsInRings(std::__1::vector<CDBond*, std::__1::allocator<CDBond*>> const&, CDObjectSet<CDBond>&, CDObjectSet<CDBond>&, CDObjectSet<CDBond>&, DerivedAtomBondTable const&, ccMolecule const*) const` | 201 | Complex |
| `LegacySequenceCleaner::GetRingInfo(std::__1::vector<CDBond*, std::__1::allocator<CDBond*>> const&, CDObjectSet<CDBond>&, DerivedAtomBondTable const&, ccMolecule const*)` | 113 | Complex |
| `LegacySequenceCleaner::AlignFragmentRelativeToReferenceAtom(CDFragment const&, CDAtom*, cs::PointTemplate3D<double> const&, std::__1::set<CDChemicalProperty*, std::__1::less<CDChemicalProperty*>, std::__1::allocator<CDChemicalProperty*>> const&) const` | 115 | Complex |
| `LegacySequenceCleaner::~LegacySequenceCleaner()` | 1 | Trivial/Inline |
| `LegacySequenceCleaner::~LegacySequenceCleaner()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `LegacySequenceCleaner::CleanUpFragment(CDFragment&)`

- **符号原名**：`__ZN21LegacySequenceCleaner15CleanUpFragmentER10CDFragment`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：1870 行

```asm
00000000000f1940	stp	d15, d14, [sp, #-0xa0]!
00000000000f1944	stp	d13, d12, [sp, #0x10]
00000000000f1948	stp	d11, d10, [sp, #0x20]
00000000000f194c	stp	d9, d8, [sp, #0x30]
00000000000f1950	stp	x28, x27, [sp, #0x40]
00000000000f1954	stp	x26, x25, [sp, #0x50]
00000000000f1958	stp	x24, x23, [sp, #0x60]
00000000000f195c	stp	x22, x21, [sp, #0x70]
00000000000f1960	stp	x20, x19, [sp, #0x80]
00000000000f1964	stp	x29, x30, [sp, #0x90]
00000000000f1968	add	x29, sp, #0x90
00000000000f196c	sub	sp, sp, #0xc20
00000000000f1970	mov	x19, x1
00000000000f1974	str	x0, [sp, #0xa8]
00000000000f1978	mov	x0, x1
00000000000f197c	bl	__ZNK16CDGroupLikeThing10IsSequenceEv
00000000000f1980	cbz	w0, 0xf31d0
00000000000f1984	str	xzr, [sp, #0xba0]
00000000000f1988	str	xzr, [sp, #0xb98]
00000000000f198c	str	xzr, [sp, #0xba8]
00000000000f1990	add	x8, sp, #0xb80
00000000000f1994	add	x8, x8, #0x8
00000000000f1998	str	xzr, [sp, #0xb90]
00000000000f199c	str	xzr, [sp, #0xb88]
00000000000f19a0	str	x8, [sp, #0xb80]
00000000000f19a4	adrp	x27, 1563 ; 0x70c000
00000000000f19a8	add	x27, x27, #0x768
00000000000f19ac	ldrh	w8, [x27]
00000000000f19b0	add	w8, w8, #0x1
00000000000f19b4	strh	w8, [x27]
00000000000f19b8	add	x26, x19, #0xf0
00000000000f19bc	add	x0, sp, #0xb68
00000000000f19c0	mov	x1, x26
00000000000f19c4	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000000f19c8	ldr	x20, [x19, #0x70]
00000000000f19cc	add	x8, sp, #0x668
00000000000f19d0	add	x1, sp, #0xb68
00000000000f19d4	mov	x0, x20
00000000000f19d8	bl	__ZN15BracketAnalyzer31GetExtendedSelectionForBracketsER4PageRK11CDObjectSetI8CDObjectE
00000000000f19dc	add	x0, sp, #0x910
00000000000f19e0	add	x2, sp, #0x668
00000000000f19e4	mov	x1, x20
00000000000f19e8	mov	w3, #0x0
00000000000f19ec	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
00000000000f19f0	ldr	x1, [sp, #0x670]
00000000000f19f4	add	x0, sp, #0x668
00000000000f19f8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f19fc	add	x0, sp, #0x8d8
00000000000f1a00	add	x1, sp, #0x910
00000000000f1a04	bl	__ZN15BracketAnalyzerC1ERK11CdSelection
00000000000f1a08	add	x8, sp, #0x8c0
00000000000f1a0c	add	x0, sp, #0x8d8
00000000000f1a10	bl	__Z21GetBracketOrientationRK15BracketAnalyzer
00000000000f1a14	add	x0, sp, #0x668
00000000000f1a18	add	x2, sp, #0xb68
00000000000f1a1c	mov	x1, x20
00000000000f1a20	mov	w3, #0x0
00000000000f1a24	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
00000000000f1a28	str	x19, [sp, #0x80]
00000000000f1a2c	add	x8, sp, #0x650
00000000000f1a30	str	xzr, [sp, #0x660]
00000000000f1a34	add	x8, x8, #0x8
00000000000f1a38	str	xzr, [sp, #0x658]
00000000000f1a3c	str	x8, [sp, #0x650]
00000000000f1a40	add	x0, sp, #0x668
00000000000f1a44	bl	__ZNK11CdSelection21RefreshCachedGraphicsEv
00000000000f1a48	ldr	x28, [sp, #0x6a8]
00000000000f1a4c	mov	x8, x28
00000000000f1a50	ldr	x24, [x8], #0x8
00000000000f1a54	str	x8, [sp, #0xc0]
00000000000f1a58	cmp	x24, x8
00000000000f1a5c	b.eq	0xf1b0c
00000000000f1a60	add	x21, sp, #0x248
00000000000f1a64	add	x20, x21, #0x8
00000000000f1a68	add	x23, sp, #0x618
00000000000f1a6c	adrp	x22, 1417 ; 0x67a000
00000000000f1a70	ldr	x22, [x22, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000000f1a74	ldr	x0, [x24, #0x20]
00000000000f1a78	add	x8, sp, #0x248
00000000000f1a7c	add	x1, sp, #0x668
00000000000f1a80	mov	x2, #0x0
00000000000f1a84	bl	__ZNK9CDGraphic17FindAromaticBondsERK11CdSelectionPNSt3__13mapIP6CDBondP8CDObjectNS3_4lessIS6_EENS3_9allocatorINS3_4pairIKS6_S8_EEEEEE
00000000000f1a88	ldr	x8, [x24, #0x20]
00000000000f1a8c	str	x8, [sp, #0x618]
00000000000f1a90	str	x23, [sp, #0x568]
00000000000f1a94	add	x0, sp, #0x650
00000000000f1a98	add	x1, sp, #0x618
00000000000f1a9c	add	x3, sp, #0x568
00000000000f1aa0	sub	x4, x29, #0xd0
00000000000f1aa4	mov	x2, x22
00000000000f1aa8	bl	__ZNSt3__16__treeINS_12__value_typeIP8CDObject11CDObjectSetI6CDBondEEENS_19__map_value_compareIS3_S7_NS_4lessIS3_EELb1EEENS_9allocatorIS7_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS7_PNS_11__tree_nodeIS7_PvEElEEbEERKT_DpOT0_
00000000000f1aac	add	x0, x0, #0x28
00000000000f1ab0	cmp	x0, x21
00000000000f1ab4	b.eq	0xf1ac4
00000000000f1ab8	ldr	x1, [sp, #0x248]
00000000000f1abc	mov	x2, x20
00000000000f1ac0	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
00000000000f1ac4	ldr	x1, [sp, #0x250]
00000000000f1ac8	add	x0, sp, #0x248
00000000000f1acc	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f1ad0	ldr	x9, [x24, #0x8]
00000000000f1ad4	cbz	x9, 0xf1ae8
00000000000f1ad8	mov	x8, x9
00000000000f1adc	ldr	x9, [x9]
00000000000f1ae0	cbnz	x9, 0xf1ad8
00000000000f1ae4	b	0xf1afc
00000000000f1ae8	ldr	x8, [x24, #0x10]
00000000000f1aec	ldr	x9, [x8]
00000000000f1af0	cmp	x9, x24
00000000000f1af4	mov	x24, x8
00000000000f1af8	b.ne	0xf1ae8
00000000000f1afc	mov	x24, x8
00000000000f1b00	ldr	x9, [sp, #0xc0]
00000000000f1b04	cmp	x8, x9
00000000000f1b08	b.ne	0xf1a74
00000000000f1b0c	add	x0, sp, #0x668
00000000000f1b10	bl	__ZNK11CdSelection20RefreshCachedSplinesEv
00000000000f1b14	ldr	x25, [sp, #0x6b8]
00000000000f1b18	mov	x19, x25
00000000000f1b1c	ldr	x24, [x19], #0x8
00000000000f1b20	cmp	x24, x19
00000000000f1b24	b.eq	0xf1bd4
00000000000f1b28	add	x21, sp, #0x248
00000000000f1b2c	add	x20, x21, #0x8
00000000000f1b30	add	x23, sp, #0x618
00000000000f1b34	adrp	x22, 1417 ; 0x67a000
00000000000f1b38	ldr	x22, [x22, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000000f1b3c	ldr	x0, [x24, #0x20]
00000000000f1b40	add	x8, sp, #0x248
00000000000f1b44	add	x1, sp, #0x668
00000000000f1b48	mov	w2, #0x1
00000000000f1b4c	mov	x3, #0x0
00000000000f1b50	bl	__ZNK8CDSpline17FindAromaticBondsERK11CdSelectionbPNSt3__13mapIP6CDBondP8CDObjectNS3_4lessIS6_EENS3_9allocatorINS3_4pairIKS6_S8_EEEEEE
00000000000f1b54	ldr	x8, [x24, #0x20]
00000000000f1b58	str	x8, [sp, #0x618]
00000000000f1b5c	str	x23, [sp, #0x568]
00000000000f1b60	add	x0, sp, #0x650
00000000000f1b64	add	x1, sp, #0x618
00000000000f1b68	add	x3, sp, #0x568
00000000000f1b6c	sub	x4, x29, #0xd0
00000000000f1b70	mov	x2, x22
00000000000f1b74	bl	__ZNSt3__16__treeINS_12__value_typeIP8CDObject11CDObjectSetI6CDBondEEENS_19__map_value_compareIS3_S7_NS_4lessIS3_EELb1EEENS_9allocatorIS7_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS7_PNS_11__tree_nodeIS7_PvEElEEbEERKT_DpOT0_
00000000000f1b78	add	x0, x0, #0x28
00000000000f1b7c	cmp	x0, x21
00000000000f1b80	b.eq	0xf1b90
00000000000f1b84	ldr	x1, [sp, #0x248]
00000000000f1b88	mov	x2, x20
00000000000f1b8c	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
00000000000f1b90	ldr	x1, [sp, #0x250]
00000000000f1b94	add	x0, sp, #0x248
00000000000f1b98	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f1b9c	ldr	x9, [x24, #0x8]
00000000000f1ba0	cbz	x9, 0xf1bb4
00000000000f1ba4	mov	x8, x9
00000000000f1ba8	ldr	x9, [x9]
00000000000f1bac	cbnz	x9, 0xf1ba4
00000000000f1bb0	b	0xf1bc8
00000000000f1bb4	ldr	x8, [x24, #0x10]
00000000000f1bb8	ldr	x9, [x8]
00000000000f1bbc	cmp	x9, x24
00000000000f1bc0	mov	x24, x8
00000000000f1bc4	b.ne	0xf1bb4
00000000000f1bc8	mov	x24, x8
00000000000f1bcc	cmp	x8, x19
00000000000f1bd0	b.ne	0xf1b3c
00000000000f1bd4	stp	x25, x28, [sp, #0x40]
00000000000f1bd8	add	x0, sp, #0x618
00000000000f1bdc	add	x1, sp, #0x668
00000000000f1be0	bl	__ZN13ChargeEffectsC1ERK11CdSelection
00000000000f1be4	ldr	x24, [sp, #0x80]
00000000000f1be8	ldr	x8, [x24, #0x70]
00000000000f1bec	ldr	x8, [x8, #0x8]
00000000000f1bf0	str	x8, [sp, #0x90]
00000000000f1bf4	ldr	x22, [x24, #0xf0]
00000000000f1bf8	add	x20, x24, #0xf8
00000000000f1bfc	adrp	x28, 1422 ; 0x67f000
00000000000f1c00	add	x28, x28, #0x120
00000000000f1c04	cmp	x22, x20
00000000000f1c08	b.eq	0xf1d60
00000000000f1c0c	mov	x21, #0x0
00000000000f1c10	add	x27, sp, #0x4a0
00000000000f1c14	ldr	x0, [x22, #0x20]
00000000000f1c18	cbz	x0, 0xf1c2c
00000000000f1c1c	ldr	x8, [x0]
00000000000f1c20	ldr	x8, [x8, #0xc0]
00000000000f1c24	blr	x8
00000000000f1c28	add	x21, x21, w0, uxtw
00000000000f1c2c	ldr	x9, [x22, #0x8]
00000000000f1c30	cbz	x9, 0xf1c44
00000000000f1c34	mov	x8, x9
00000000000f1c38	ldr	x9, [x9]
00000000000f1c3c	cbnz	x9, 0xf1c34
00000000000f1c40	b	0xf1c58
00000000000f1c44	ldr	x8, [x22, #0x10]
00000000000f1c48	ldr	x9, [x8]
00000000000f1c4c	cmp	x9, x22
00000000000f1c50	mov	x22, x8
00000000000f1c54	b.ne	0xf1c44
00000000000f1c58	mov	x22, x8
00000000000f1c5c	cmp	x8, x20
00000000000f1c60	b.ne	0xf1c14
00000000000f1c64	cmp	x21, #0x2
00000000000f1c68	b.ls	0xf1d60
00000000000f1c6c	add	x2, sp, #0x610
00000000000f1c70	add	x3, sp, #0x608
00000000000f1c74	add	x4, sp, #0x600
00000000000f1c78	mov	x1, x24
00000000000f1c7c	bl	__ZNK21LegacySequenceCleaner16DetermineSpacingER10CDFragmentRdS2_S2_
00000000000f1c80	add	x8, sp, #0x5e8
00000000000f1c84	add	x8, x8, #0x8
00000000000f1c88	str	xzr, [sp, #0x5f8]
00000000000f1c8c	str	xzr, [sp, #0x5f0]
00000000000f1c90	str	x8, [sp, #0x5e8]
00000000000f1c94	add	x8, sp, #0x5d0
00000000000f1c98	add	x20, x8, #0x8
00000000000f1c9c	str	xzr, [sp, #0x5e0]
00000000000f1ca0	str	xzr, [sp, #0x5d8]
00000000000f1ca4	str	x20, [sp, #0x5d0]
00000000000f1ca8	add	x0, sp, #0x5d0
00000000000f1cac	mov	x1, x26
00000000000f1cb0	bl	__ZN11CDObjectSetI6CDBondE5UnionERKS_I8CDObjectE
00000000000f1cb4	ldr	x21, [sp, #0x5d0]
00000000000f1cb8	cmp	x21, x20
00000000000f1cbc	b.eq	0xf1d30
00000000000f1cc0	ldr	x0, [x21, #0x20]
00000000000f1cc4	bl	__ZNK6CDBond15GetConnectivityEv
00000000000f1cc8	cmp	w0, #0x2
00000000000f1ccc	b.eq	0xf1ce0
00000000000f1cd0	ldr	x0, [x21, #0x20]
00000000000f1cd4	bl	__ZNK6CDBond15GetConnectivityEv
00000000000f1cd8	cmp	w0, #0x4
00000000000f1cdc	b.ne	0xf1cf8
00000000000f1ce0	ldr	x8, [x21, #0x20]
00000000000f1ce4	str	x8, [sp, #0x248]
00000000000f1ce8	add	x0, sp, #0x5e8
00000000000f1cec	add	x1, sp, #0x248
00000000000f1cf0	add	x2, sp, #0x248
00000000000f1cf4	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000f1cf8	ldr	x9, [x21, #0x8]
00000000000f1cfc	cbz	x9, 0xf1d10
00000000000f1d00	mov	x8, x9
00000000000f1d04	ldr	x9, [x9]
00000000000f1d08	cbnz	x9, 0xf1d00
00000000000f1d0c	b	0xf1d24
00000000000f1d10	ldr	x8, [x21, #0x10]
00000000000f1d14	ldr	x9, [x8]
00000000000f1d18	cmp	x9, x21
00000000000f1d1c	mov	x21, x8
00000000000f1d20	b.ne	0xf1d10
00000000000f1d24	mov	x21, x8
; ... (truncated 1620 instructions)
```

### `LegacySequenceCleaner::ArrangeSequences(std::__1::vector<CDObjectSet<CDObject>, std::__1::allocator<CDObjectSet<CDObject>>>&) const`

- **符号原名**：`__ZNK21LegacySequenceCleaner16ArrangeSequencesERNSt3__16vectorI11CDObjectSetI8CDObjectENS0_9allocatorIS4_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：829 行

```asm
00000000000f5b3c	stp	d15, d14, [sp, #-0xa0]!
00000000000f5b40	stp	d13, d12, [sp, #0x10]
00000000000f5b44	stp	d11, d10, [sp, #0x20]
00000000000f5b48	stp	d9, d8, [sp, #0x30]
00000000000f5b4c	stp	x28, x27, [sp, #0x40]
00000000000f5b50	stp	x26, x25, [sp, #0x50]
00000000000f5b54	stp	x24, x23, [sp, #0x60]
00000000000f5b58	stp	x22, x21, [sp, #0x70]
00000000000f5b5c	stp	x20, x19, [sp, #0x80]
00000000000f5b60	stp	x29, x30, [sp, #0x90]
00000000000f5b64	add	x29, sp, #0x90
00000000000f5b68	sub	sp, sp, #0x170
00000000000f5b6c	sub	x8, x29, #0xb0
00000000000f5b70	stp	x8, x8, [x29, #-0xb0]
00000000000f5b74	stur	xzr, [x29, #-0xa0]
00000000000f5b78	ldp	x19, x21, [x1]
00000000000f5b7c	cmp	x19, x21
00000000000f5b80	b.eq	0xf5ba8
00000000000f5b84	mov	x20, x1
00000000000f5b88	sub	x0, x29, #0xb0
00000000000f5b8c	mov	x1, x19
00000000000f5b90	bl	__ZNSt3__14listI11CDObjectSetI8CDObjectENS_9allocatorIS3_EEE9push_backERKS3_
00000000000f5b94	add	x19, x19, #0x18
00000000000f5b98	cmp	x19, x21
00000000000f5b9c	b.ne	0xf5b88
00000000000f5ba0	ldp	x19, x8, [x20]
00000000000f5ba4	b	0xf5bac
00000000000f5ba8	mov	x8, x19
00000000000f5bac	stp	xzr, xzr, [sp, #0x98]
00000000000f5bb0	str	xzr, [sp, #0xa8]
00000000000f5bb4	sub	x8, x8, x19
00000000000f5bb8	asr	x8, x8, #3
00000000000f5bbc	mov	x9, #-0x5555555555555556
00000000000f5bc0	movk	x9, #0xaaab
00000000000f5bc4	mul	x1, x8, x9
00000000000f5bc8	add	x0, sp, #0x98
00000000000f5bcc	bl	__ZNSt3__16vectorI11CDObjectSetI8CDObjectENS_9allocatorIS3_EEE7reserveEm
00000000000f5bd0	ldur	x8, [x29, #-0xa0]
00000000000f5bd4	cbz	x8, 0xf6308
00000000000f5bd8	add	x8, sp, #0xb0
00000000000f5bdc	add	x9, x8, #0x8
00000000000f5be0	add	x8, sp, #0xc8
00000000000f5be4	add	x26, x8, #0x8
00000000000f5be8	add	x8, sp, #0x18
00000000000f5bec	add	x19, x8, #0x8
00000000000f5bf0	add	x8, sp, #0xe0
00000000000f5bf4	add	x8, x8, #0x10
00000000000f5bf8	stp	x8, x9, [sp]
00000000000f5bfc	adrp	x21, 1438 ; 0x693000
00000000000f5c00	add	x21, x21, #0x818
00000000000f5c04	adrp	x22, 1443 ; 0x698000
00000000000f5c08	add	x22, x22, #0x948
00000000000f5c0c	adrp	x8, 1171 ; 0x588000
00000000000f5c10	ldr	d11, [x8, #0x560]
00000000000f5c14	adrp	x8, 1173 ; 0x58a000
00000000000f5c18	ldr	d8, [x8, #0xa90]
00000000000f5c1c	ldur	x8, [x29, #-0xa8]
00000000000f5c20	add	x1, x8, #0x10
00000000000f5c24	add	x0, sp, #0xc8
00000000000f5c28	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000000f5c2c	ldur	x23, [x29, #-0xa8]
00000000000f5c30	ldp	x9, x8, [x23]
00000000000f5c34	str	x8, [x9, #0x8]
00000000000f5c38	ldr	x8, [x23, #0x8]
00000000000f5c3c	str	x9, [x8]
00000000000f5c40	ldur	x8, [x29, #-0xa0]
00000000000f5c44	sub	x8, x8, #0x1
00000000000f5c48	stur	x8, [x29, #-0xa0]
00000000000f5c4c	add	x0, x23, #0x10
00000000000f5c50	ldr	x1, [x23, #0x18]
00000000000f5c54	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f5c58	mov	x0, x23
00000000000f5c5c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000f5c60	add	x0, sp, #0x98
00000000000f5c64	add	x1, sp, #0xc8
00000000000f5c68	bl	__ZNSt3__16vectorI11CDObjectSetI8CDObjectENS_9allocatorIS3_EEE9push_backB8ue170006ERKS3_
00000000000f5c6c	ldr	x8, [sp, #0x8]
00000000000f5c70	stp	xzr, xzr, [x8]
00000000000f5c74	str	x8, [sp, #0xb0]
00000000000f5c78	ldr	x27, [sp, #0xc8]
00000000000f5c7c	cmp	x27, x26
00000000000f5c80	b.eq	0xf62ec
00000000000f5c84	ldr	x0, [x27, #0x20]
00000000000f5c88	cbz	x0, 0xf5ea0
00000000000f5c8c	mov	x1, x21
00000000000f5c90	mov	x2, x22
00000000000f5c94	mov	x3, #0x0
00000000000f5c98	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000000f5c9c	cbz	x0, 0xf5ea0
00000000000f5ca0	mov	x23, x0
00000000000f5ca4	sub	x8, x29, #0xd0
00000000000f5ca8	sub	x1, x29, #0xb0
00000000000f5cac	bl	__ZN12_GLOBAL__N_120GetConnectedSequenceER6CDBondRKNSt3__14listI11CDObjectSetI8CDObjectENS2_9allocatorIS6_EEEE
00000000000f5cb0	ldur	x8, [x29, #-0xc0]
00000000000f5cb4	cbz	x8, 0xf5e94
00000000000f5cb8	str	x23, [sp, #0x18]
00000000000f5cbc	sub	x1, x29, #0xd0
00000000000f5cc0	mov	x0, x19
00000000000f5cc4	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000000f5cc8	ldr	x8, [sp, #0xb8]
00000000000f5ccc	ldr	x25, [sp, #0x8]
00000000000f5cd0	mov	x28, x25
00000000000f5cd4	cbz	x8, 0xf5e10
00000000000f5cd8	ldr	x28, [sp, #0x8]
00000000000f5cdc	mov	x25, x8
00000000000f5ce0	ldr	x8, [sp, #0x18]
00000000000f5ce4	add	x23, x8, #0x1f0
00000000000f5ce8	ldrb	w9, [x8, #0x208]
00000000000f5cec	cbnz	w9, 0xf5cfc
00000000000f5cf0	mov	x0, x23
00000000000f5cf4	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000000f5cf8	ldr	x8, [sp, #0x18]
00000000000f5cfc	add	x24, x8, #0x250
00000000000f5d00	ldrb	w8, [x8, #0x268]
00000000000f5d04	cbnz	w8, 0xf5d10
00000000000f5d08	mov	x0, x24
00000000000f5d0c	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000000f5d10	mov	x0, x23
00000000000f5d14	mov	x1, x24
00000000000f5d18	bl	__ZN2cs10Distance3DINS_15PointTemplate3DIdEEEEdRKT_S5_
00000000000f5d1c	fmov	d9, d0
00000000000f5d20	ldr	x8, [x25, #0x20]
00000000000f5d24	add	x23, x8, #0x1f0
00000000000f5d28	ldrb	w9, [x8, #0x208]
00000000000f5d2c	cbnz	w9, 0xf5d3c
00000000000f5d30	mov	x0, x23
00000000000f5d34	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000000f5d38	ldr	x8, [x25, #0x20]
00000000000f5d3c	add	x24, x8, #0x250
00000000000f5d40	ldrb	w8, [x8, #0x268]
00000000000f5d44	cbnz	w8, 0xf5d50
00000000000f5d48	mov	x0, x24
00000000000f5d4c	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000000f5d50	mov	x0, x23
00000000000f5d54	mov	x1, x24
00000000000f5d58	bl	__ZN2cs10Distance3DINS_15PointTemplate3DIdEEEEdRKT_S5_
00000000000f5d5c	fcmp	d9, d0
00000000000f5d60	b.pl	0xf5d74
00000000000f5d64	ldr	x8, [x25]
00000000000f5d68	mov	x28, x25
00000000000f5d6c	cbnz	x8, 0xf5cdc
00000000000f5d70	b	0xf5e10
00000000000f5d74	ldr	x8, [x25, #0x20]
00000000000f5d78	add	x23, x8, #0x1f0
00000000000f5d7c	ldrb	w9, [x8, #0x208]
00000000000f5d80	cbnz	w9, 0xf5d90
00000000000f5d84	mov	x0, x23
00000000000f5d88	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000000f5d8c	ldr	x8, [x25, #0x20]
00000000000f5d90	add	x24, x8, #0x250
00000000000f5d94	ldrb	w8, [x8, #0x268]
00000000000f5d98	cbnz	w8, 0xf5da4
00000000000f5d9c	mov	x0, x24
00000000000f5da0	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000000f5da4	mov	x0, x23
00000000000f5da8	mov	x1, x24
00000000000f5dac	bl	__ZN2cs10Distance3DINS_15PointTemplate3DIdEEEEdRKT_S5_
00000000000f5db0	fmov	d9, d0
00000000000f5db4	ldr	x8, [sp, #0x18]
00000000000f5db8	add	x23, x8, #0x1f0
00000000000f5dbc	ldrb	w9, [x8, #0x208]
00000000000f5dc0	cbnz	w9, 0xf5dd0
00000000000f5dc4	mov	x0, x23
00000000000f5dc8	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000000f5dcc	ldr	x8, [sp, #0x18]
00000000000f5dd0	add	x24, x8, #0x250
00000000000f5dd4	ldrb	w8, [x8, #0x268]
00000000000f5dd8	cbnz	w8, 0xf5de4
00000000000f5ddc	mov	x0, x24
00000000000f5de0	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000000f5de4	mov	x0, x23
00000000000f5de8	mov	x1, x24
00000000000f5dec	bl	__ZN2cs10Distance3DINS_15PointTemplate3DIdEEEEdRKT_S5_
00000000000f5df0	fcmp	d9, d0
00000000000f5df4	b.pl	0xf5e08
00000000000f5df8	mov	x28, x25
00000000000f5dfc	ldr	x8, [x28, #0x8]!
00000000000f5e00	cbnz	x8, 0xf5cdc
00000000000f5e04	b	0xf5e10
00000000000f5e08	ldr	x8, [x28]
00000000000f5e0c	cbnz	x8, 0xf5e88
00000000000f5e10	mov	w0, #0x40
00000000000f5e14	bl	0x5759bc ; symbol stub for: __Znwm
00000000000f5e18	mov	x23, x0
00000000000f5e1c	ldr	x8, [sp, #0x8]
00000000000f5e20	stp	x0, x8, [sp, #0xe0]
00000000000f5e24	strb	wzr, [sp, #0xf0]
00000000000f5e28	ldr	x8, [sp, #0x18]
00000000000f5e2c	str	x8, [x0, #0x20]
00000000000f5e30	add	x0, x0, #0x28
00000000000f5e34	mov	x1, x19
00000000000f5e38	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000000f5e3c	mov	w8, #0x1
00000000000f5e40	strb	w8, [sp, #0xf0]
00000000000f5e44	stp	xzr, xzr, [x23]
00000000000f5e48	str	x25, [x23, #0x10]
00000000000f5e4c	str	x23, [x28]
00000000000f5e50	ldr	x8, [sp, #0xb0]
00000000000f5e54	ldr	x8, [x8]
00000000000f5e58	cbz	x8, 0xf5e64
00000000000f5e5c	str	x8, [sp, #0xb0]
00000000000f5e60	ldr	x23, [x28]
00000000000f5e64	ldr	x0, [sp, #0xb8]
00000000000f5e68	mov	x1, x23
00000000000f5e6c	bl	__ZNSt3__127__tree_balance_after_insertB8ue170006IPNS_16__tree_node_baseIPvEEEEvT_S5_
00000000000f5e70	ldr	x8, [sp, #0xc0]
00000000000f5e74	add	x8, x8, #0x1
00000000000f5e78	str	x8, [sp, #0xc0]
00000000000f5e7c	str	xzr, [sp, #0xe0]
00000000000f5e80	add	x0, sp, #0xe0
00000000000f5e84	bl	__ZNSt3__110unique_ptrINS_11__tree_nodeIN12_GLOBAL__N_114BondToSequenceEPvEENS_22__tree_node_destructorINS_9allocatorIS5_EEEEED1B8ue170006Ev
00000000000f5e88	ldr	x1, [sp, #0x28]
00000000000f5e8c	mov	x0, x19
00000000000f5e90	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f5e94	ldur	x1, [x29, #-0xc8]
00000000000f5e98	sub	x0, x29, #0xd0
00000000000f5e9c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f5ea0	ldr	x9, [x27, #0x8]
00000000000f5ea4	cbz	x9, 0xf5eb8
00000000000f5ea8	mov	x8, x9
00000000000f5eac	ldr	x9, [x9]
00000000000f5eb0	cbnz	x9, 0xf5ea8
00000000000f5eb4	b	0xf5ecc
00000000000f5eb8	ldr	x8, [x27, #0x10]
00000000000f5ebc	ldr	x9, [x8]
00000000000f5ec0	cmp	x9, x27
00000000000f5ec4	mov	x27, x8
00000000000f5ec8	b.ne	0xf5eb8
00000000000f5ecc	mov	x27, x8
00000000000f5ed0	cmp	x8, x26
00000000000f5ed4	b.ne	0xf5c84
00000000000f5ed8	ldr	x28, [sp, #0xb0]
00000000000f5edc	ldr	x8, [sp, #0x8]
00000000000f5ee0	cmp	x28, x8
00000000000f5ee4	b.eq	0xf62ec
00000000000f5ee8	add	x23, x28, #0x28
00000000000f5eec	sub	x0, x29, #0xb0
00000000000f5ef0	mov	x1, x23
00000000000f5ef4	bl	__ZNSt3__14listI11CDObjectSetI8CDObjectENS_9allocatorIS3_EEE6removeERKS3_
00000000000f5ef8	sub	x0, x29, #0xb0
00000000000f5efc	mov	x1, x23
00000000000f5f00	bl	__ZNSt3__14listI11CDObjectSetI8CDObjectENS_9allocatorIS3_EEE10push_frontERKS3_
00000000000f5f04	stp	xzr, xzr, [sp, #0xe0]
00000000000f5f08	str	xzr, [sp, #0xf0]
00000000000f5f0c	ldr	x25, [x28, #0x28]
00000000000f5f10	add	x27, x28, #0x30
00000000000f5f14	cmp	x25, x27
00000000000f5f18	b.eq	0xf621c
00000000000f5f1c	ldr	x0, [x25, #0x20]
00000000000f5f20	cbz	x0, 0xf6048
; ... (truncated 579 instructions)
```

### `LegacySequenceCleaner::AlternateResidues(cs::PointTemplate3D<double>&, cs::PointTemplate3D<double>&, CDObjectSet<CDObject> const&, CDObjectSet<CDAtom>&, CDAtom*, CDAtom*, CDBond*, CDBond*, CDAtom*, std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>> const&) const`

- **符号原名**：`__ZNK21LegacySequenceCleaner17AlternateResiduesERN2cs15PointTemplate3DIdEES3_RK11CDObjectSetI8CDObjectERS4_I6CDAtomEPS9_SC_P6CDBondSE_SC_RKNSt3__16vectorISC_NSF_9allocatorISC_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：352 行

```asm
00000000000f40e8	stp	d11, d10, [sp, #-0x80]!
00000000000f40ec	stp	d9, d8, [sp, #0x10]
00000000000f40f0	stp	x28, x27, [sp, #0x20]
00000000000f40f4	stp	x26, x25, [sp, #0x30]
00000000000f40f8	stp	x24, x23, [sp, #0x40]
00000000000f40fc	stp	x22, x21, [sp, #0x50]
00000000000f4100	stp	x20, x19, [sp, #0x60]
00000000000f4104	stp	x29, x30, [sp, #0x70]
00000000000f4108	add	x29, sp, #0x70
00000000000f410c	sub	sp, sp, #0x180
00000000000f4110	mov	x23, x7
00000000000f4114	mov	x21, x6
00000000000f4118	mov	x22, x5
00000000000f411c	mov	x19, x4
00000000000f4120	mov	x24, x3
00000000000f4124	mov	x20, x2
00000000000f4128	mov	x25, x1
00000000000f412c	mov	x0, x5
00000000000f4130	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000000f4134	cbz	x0, 0xf41c4
00000000000f4138	mov	x0, x22
00000000000f413c	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000000f4140	cbz	x0, 0xf41c4
00000000000f4144	add	x26, x0, #0xe8
00000000000f4148	adrp	x1, 1314 ; 0x616000
00000000000f414c	add	x1, x1, #0x2f ; literal pool for: "RNA"
00000000000f4150	add	x0, sp, #0xa8
00000000000f4154	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000f4158	add	x1, sp, #0xa8
00000000000f415c	mov	x0, x26
00000000000f4160	mov	w2, #0x1
00000000000f4164	bl	0x574240 ; symbol stub for: __ZN2cs12str_containsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_NS_11csMatchCaseE
00000000000f4168	tbz	w0, #0x0, 0xf4174
00000000000f416c	mov	w26, #0x1
00000000000f4170	b	0xf41a8
00000000000f4174	adrp	x1, 1316 ; 0x618000
00000000000f4178	add	x1, x1, #0x81d ; literal pool for: "DNA"
00000000000f417c	sub	x0, x29, #0x90
00000000000f4180	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000f4184	sub	x1, x29, #0x90
00000000000f4188	mov	x0, x26
00000000000f418c	mov	w2, #0x1
00000000000f4190	bl	0x574240 ; symbol stub for: __ZN2cs12str_containsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_NS_11csMatchCaseE
00000000000f4194	mov	x26, x0
00000000000f4198	ldursb	w8, [x29, #-0x79]
00000000000f419c	tbz	w8, #0x1f, 0xf41a8
00000000000f41a0	ldur	x0, [x29, #-0x90]
00000000000f41a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000f41a8	ldrsb	w8, [sp, #0xbf]
00000000000f41ac	tbnz	w8, #0x1f, 0xf41b8
00000000000f41b0	tbz	w26, #0x0, 0xf41c4
00000000000f41b4	b	0xf45b8
00000000000f41b8	ldr	x0, [sp, #0xa8]
00000000000f41bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000f41c0	tbnz	w26, #0x0, 0xf45b8
00000000000f41c4	ldr	x27, [x29, #0x20]
00000000000f41c8	ldp	x9, x8, [x27]
00000000000f41cc	sub	x8, x8, x9
00000000000f41d0	cmp	x8, #0x8
00000000000f41d4	b.eq	0xf45b8
00000000000f41d8	ldr	x0, [x29, #0x18]
00000000000f41dc	ldr	x8, [x0]
00000000000f41e0	ldr	x9, [x8, #0x1f8]
00000000000f41e4	sub	x8, x29, #0x90
00000000000f41e8	blr	x9
00000000000f41ec	ldr	x8, [x22]
00000000000f41f0	ldr	x9, [x8, #0x1f8]
00000000000f41f4	sub	x8, x29, #0xa8
00000000000f41f8	mov	x0, x22
00000000000f41fc	blr	x9
00000000000f4200	ldr	d8, [x25, #0x8]
00000000000f4204	ldur	d9, [x29, #-0x88]
00000000000f4208	ldur	d10, [x29, #-0xa0]
00000000000f420c	sub	x8, x29, #0xc0
00000000000f4210	add	x26, x8, #0x8
00000000000f4214	stp	xzr, xzr, [x29, #-0xb8]
00000000000f4218	stur	x26, [x29, #-0xc0]
00000000000f421c	ldp	x25, x27, [x27]
00000000000f4220	stp	x8, x26, [sp, #0xa8]
00000000000f4224	cmp	x25, x27
00000000000f4228	b.eq	0xf4240
00000000000f422c	add	x0, sp, #0xa8
00000000000f4230	mov	x1, x25
00000000000f4234	bl	__ZNSt3__115insert_iteratorINS_3setIP6CDAtom16CDInstanceIDLessIS2_ENS_9allocatorIS3_EEEEEaSB8ue170006ERKS3_
00000000000f4238	add	x25, x25, #0x8
00000000000f423c	b	0xf4224
00000000000f4240	fsub	d0, d8, d10
00000000000f4244	fsub	d1, d8, d9
00000000000f4248	fmul	d0, d1, d0
00000000000f424c	fcmp	d0, #0.0
00000000000f4250	b.le	0xf45ac
00000000000f4254	mov	x8, #0x0
00000000000f4258	adrp	x9, 1416 ; 0x67c000
00000000000f425c	add	x9, x9, #0x728
00000000000f4260	ldr	x25, [x29, #0x10]
00000000000f4264	add	x9, x9, #0x10
00000000000f4268	str	x9, [sp, #0xa8]
00000000000f426c	add	x9, sp, #0xa8
00000000000f4270	mov	x10, #0x3ff0000000000000
00000000000f4274	add	x11, sp, #0xa8
00000000000f4278	cmp	x8, #0x2
00000000000f427c	b.hi	0xf42a4
00000000000f4280	mov	w12, #0x28
00000000000f4284	mov	w13, #0x2
00000000000f4288	str	xzr, [x11, x12]
00000000000f428c	str	xzr, [x11, x13, lsl #3]
00000000000f4290	add	x13, x13, #0x1
00000000000f4294	add	x14, x8, x13
00000000000f4298	add	x12, x12, #0x20
00000000000f429c	cmp	x14, #0x5
00000000000f42a0	b.ne	0xf4288
00000000000f42a4	add	x12, x9, x8, lsl #5
00000000000f42a8	add	x12, x12, x8, lsl #3
00000000000f42ac	add	x13, x8, #0x1
00000000000f42b0	str	x10, [x12, #0x8]
00000000000f42b4	add	x11, x11, #0x28
00000000000f42b8	mov	x8, x13
00000000000f42bc	cmp	x13, #0x4
00000000000f42c0	b.ne	0xf4278
00000000000f42c4	adrp	x8, 1174 ; 0x58a000
00000000000f42c8	ldr	d0, [x8, #0xa90]
00000000000f42cc	add	x0, sp, #0xa8
00000000000f42d0	bl	__ZN2cs16MatrixTemplate3DIdE9RotateByXEd
00000000000f42d4	mov	x27, x19
00000000000f42d8	ldr	x28, [x27], #0x8
00000000000f42dc	cmp	x28, x27
00000000000f42e0	b.eq	0xf4330
00000000000f42e4	ldr	x0, [x28, #0x20]
00000000000f42e8	ldr	x8, [x0]
00000000000f42ec	ldr	x8, [x8, #0x2e8]
00000000000f42f0	add	x1, sp, #0xa8
00000000000f42f4	blr	x8
00000000000f42f8	ldr	x9, [x28, #0x8]
00000000000f42fc	cbz	x9, 0xf4310
00000000000f4300	mov	x8, x9
00000000000f4304	ldr	x9, [x9]
00000000000f4308	cbnz	x9, 0xf4300
00000000000f430c	b	0xf4324
00000000000f4310	ldr	x8, [x28, #0x10]
00000000000f4314	ldr	x9, [x8]
00000000000f4318	cmp	x9, x28
00000000000f431c	mov	x28, x8
00000000000f4320	b.ne	0xf4310
00000000000f4324	mov	x28, x8
00000000000f4328	cmp	x8, x27
00000000000f432c	b.ne	0xf42e4
00000000000f4330	add	x8, sp, #0x90
00000000000f4334	stp	xzr, xzr, [sp, #0x98]
00000000000f4338	add	x27, x8, #0x8
00000000000f433c	str	x27, [sp, #0x90]
00000000000f4340	add	x0, sp, #0x90
00000000000f4344	mov	x1, x24
00000000000f4348	bl	__ZN11CDObjectSetI6CDBondE5UnionERKS_I8CDObjectE
00000000000f434c	ldr	x28, [sp, #0x90]
00000000000f4350	cmp	x28, x27
00000000000f4354	b.eq	0xf4484
00000000000f4358	ldr	x8, [x28, #0x20]
00000000000f435c	ldrb	w9, [x8, #0x108]
00000000000f4360	cmp	w9, #0x5
00000000000f4364	b.ne	0xf43ac
00000000000f4368	ldr	x8, [x8, #0xf0]
00000000000f436c	str	x8, [sp, #0x70]
00000000000f4370	cbz	x8, 0xf43ac
00000000000f4374	sub	x0, x29, #0xc0
00000000000f4378	add	x1, sp, #0x70
00000000000f437c	bl	__ZNKSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000000f4380	cmp	x26, x0
00000000000f4384	b.eq	0xf43ac
00000000000f4388	ldr	x0, [x28, #0x20]
00000000000f438c	ldr	x8, [x0, #0xf8]
00000000000f4390	str	x8, [sp, #0x70]
00000000000f4394	cbz	x8, 0xf4410
00000000000f4398	sub	x0, x29, #0xc0
00000000000f439c	add	x1, sp, #0x70
00000000000f43a0	bl	__ZNKSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000000f43a4	cmp	x26, x0
00000000000f43a8	b.eq	0xf440c
00000000000f43ac	ldr	x8, [x28, #0x20]
00000000000f43b0	ldrb	w9, [x8, #0x108]
00000000000f43b4	cmp	w9, #0x4
00000000000f43b8	b.ne	0xf4418
00000000000f43bc	ldr	x8, [x8, #0xf8]
00000000000f43c0	str	x8, [sp, #0x70]
00000000000f43c4	cbz	x8, 0xf4418
00000000000f43c8	sub	x0, x29, #0xc0
00000000000f43cc	add	x1, sp, #0x70
00000000000f43d0	bl	__ZNKSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000000f43d4	cmp	x26, x0
00000000000f43d8	b.eq	0xf4418
00000000000f43dc	ldr	x0, [x28, #0x20]
00000000000f43e0	ldr	x8, [x0, #0xf0]
00000000000f43e4	str	x8, [sp, #0x70]
00000000000f43e8	cbz	x8, 0xf4404
00000000000f43ec	sub	x0, x29, #0xc0
00000000000f43f0	add	x1, sp, #0x70
00000000000f43f4	bl	__ZNKSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000000f43f8	cmp	x26, x0
00000000000f43fc	b.ne	0xf4418
00000000000f4400	ldr	x0, [x28, #0x20]
00000000000f4404	mov	w1, #0x5
00000000000f4408	b	0xf4414
00000000000f440c	ldr	x0, [x28, #0x20]
00000000000f4410	mov	w1, #0x4
00000000000f4414	bl	__ZN6CDBond11SetBondTypeEa
00000000000f4418	ldr	x24, [x28, #0x20]
00000000000f441c	ldr	x8, [x24]
00000000000f4420	ldr	x9, [x8, #0x1f8]
00000000000f4424	add	x8, sp, #0x70
00000000000f4428	mov	x0, x24
00000000000f442c	blr	x9
00000000000f4430	ldr	x8, [x24]
00000000000f4434	ldr	x8, [x8, #0x2d0]
00000000000f4438	add	x2, sp, #0x70
00000000000f443c	mov	x0, x24
00000000000f4440	mov	w1, #0x1
00000000000f4444	mov	w3, #0x1
00000000000f4448	blr	x8
00000000000f444c	ldr	x9, [x28, #0x8]
00000000000f4450	cbz	x9, 0xf4464
00000000000f4454	mov	x8, x9
00000000000f4458	ldr	x9, [x9]
00000000000f445c	cbnz	x9, 0xf4454
00000000000f4460	b	0xf4478
00000000000f4464	ldr	x8, [x28, #0x10]
00000000000f4468	ldr	x9, [x8]
00000000000f446c	cmp	x9, x28
00000000000f4470	mov	x28, x8
00000000000f4474	b.ne	0xf4464
00000000000f4478	mov	x28, x8
00000000000f447c	cmp	x8, x27
00000000000f4480	b.ne	0xf4358
00000000000f4484	ldr	x8, [x22]
00000000000f4488	ldr	x9, [x8, #0x1f8]
00000000000f448c	add	x8, sp, #0x70
00000000000f4490	mov	x0, x22
00000000000f4494	blr	x9
00000000000f4498	fmov.2d	v0, #0.50000000
00000000000f449c	str	q0, [sp]
00000000000f44a0	cbz	x23, 0xf450c
00000000000f44a4	ldr	x8, [x22]
00000000000f44a8	ldr	x9, [x8, #0x1f8]
00000000000f44ac	add	x8, sp, #0x50
00000000000f44b0	mov	x0, x22
00000000000f44b4	blr	x9
00000000000f44b8	ldp	x8, x9, [x23, #0xf0]
00000000000f44bc	cmp	x9, x22
00000000000f44c0	csel	x10, x8, xzr, eq
00000000000f44c4	cmp	x8, x22
00000000000f44c8	csel	x0, x9, x10, eq
00000000000f44cc	ldr	x8, [x0]
; ... (truncated 102 instructions)
```

### `LegacySequenceCleaner::AlignSequenceAtom(CDAtom*, CDAtom*, CDObjectSet<CDAtom> const&, CDObjectSet<CDAtom> const&, int&, bool, int&, double, double, cs::PointTemplate3D<double>&) const`

- **符号原名**：`__ZNK21LegacySequenceCleaner17AlignSequenceAtomEP6CDAtomS1_RK11CDObjectSetIS0_ES5_RibS6_ddRN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：342 行

```asm
00000000000f6ba4	sub	sp, sp, #0x120
00000000000f6ba8	stp	d11, d10, [sp, #0xa0]
00000000000f6bac	stp	d9, d8, [sp, #0xb0]
00000000000f6bb0	stp	x28, x27, [sp, #0xc0]
00000000000f6bb4	stp	x26, x25, [sp, #0xd0]
00000000000f6bb8	stp	x24, x23, [sp, #0xe0]
00000000000f6bbc	stp	x22, x21, [sp, #0xf0]
00000000000f6bc0	stp	x20, x19, [sp, #0x100]
00000000000f6bc4	stp	x29, x30, [sp, #0x110]
00000000000f6bc8	add	x29, sp, #0x110
00000000000f6bcc	fmov	d8, d1
00000000000f6bd0	fmov	d9, d0
00000000000f6bd4	mov	x22, x7
00000000000f6bd8	mov	x24, x6
00000000000f6bdc	mov	x25, x5
00000000000f6be0	mov	x23, x4
00000000000f6be4	mov	x19, x3
00000000000f6be8	mov	x21, x2
00000000000f6bec	mov	x20, x1
00000000000f6bf0	mov	x0, x1
00000000000f6bf4	bl	__ZNK6CDAtom10IsTerminusEv
00000000000f6bf8	mov	x26, x0
00000000000f6bfc	cbz	x21, 0xf6c10
00000000000f6c00	mov	x0, x21
00000000000f6c04	bl	__ZNK6CDAtom10IsTerminusEv
00000000000f6c08	mov	x27, x0
00000000000f6c0c	b	0xf6c14
00000000000f6c10	mov	w27, #0x0
00000000000f6c14	mov	x0, x20
00000000000f6c18	bl	__ZNK6CDAtom9IsLabeledEv
00000000000f6c1c	cbz	w0, 0xf6c28
00000000000f6c20	ldr	x8, [x20, #0xf8]
00000000000f6c24	strh	wzr, [x8, #0x198]
00000000000f6c28	ldr	x28, [x29, #0x10]
00000000000f6c2c	mov	x0, x20
00000000000f6c30	bl	__ZNK6CDAtom9IsResidueEv
00000000000f6c34	cbz	w0, 0xf6c44
00000000000f6c38	ldr	w8, [x25]
00000000000f6c3c	add	w8, w8, #0x1
00000000000f6c40	str	w8, [x25]
00000000000f6c44	mov	x0, x20
00000000000f6c48	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000000f6c4c	ldp	x9, x8, [x0]
00000000000f6c50	sub	x8, x8, x9
00000000000f6c54	cmp	x8, #0x8
00000000000f6c58	ldr	w8, [x25]
00000000000f6c5c	ccmp	w8, #0x1, #0x8, eq
00000000000f6c60	cset	w8, lt
00000000000f6c64	and	w24, w8, w24
00000000000f6c68	cbz	x21, 0xf6dc4
00000000000f6c6c	orr	w8, w26, w27
00000000000f6c70	adrp	x9, 1173 ; 0x58b000
00000000000f6c74	ldr	d10, [x9, #0x568]
00000000000f6c78	fmul	d0, d8, d10
00000000000f6c7c	cmp	w8, #0x0
00000000000f6c80	fcsel	d9, d9, d0, ne
00000000000f6c84	mov	x0, x21
00000000000f6c88	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000000f6c8c	cmp	x0, #0x0
00000000000f6c90	cset	w25, ne
00000000000f6c94	fcsel	d9, d8, d9, ne
00000000000f6c98	cbz	x20, 0xf6d08
00000000000f6c9c	mov	x0, x20
00000000000f6ca0	bl	__ZNK6CDAtom12IsRNAMonomerEv
00000000000f6ca4	cbz	w0, 0xf6d08
00000000000f6ca8	mov	x0, x21
00000000000f6cac	bl	__ZNK6CDAtom12IsRNAMonomerEv
00000000000f6cb0	cbz	w0, 0xf6d08
00000000000f6cb4	mov	x0, x19
00000000000f6cb8	bl	__ZN12_GLOBAL__N_128AreAllHELMMonomersContractedERK11CDObjectSetI6CDAtomE
00000000000f6cbc	cbz	w0, 0xf6d08
00000000000f6cc0	mov	x0, x23
00000000000f6cc4	bl	__ZN12_GLOBAL__N_128AreAllHELMMonomersContractedERK11CDObjectSetI6CDAtomE
00000000000f6cc8	cbz	w0, 0xf6d08
00000000000f6ccc	ldr	x8, [x19, #0x10]
00000000000f6cd0	ldr	x9, [x23, #0x10]
00000000000f6cd4	add	x8, x9, x8
00000000000f6cd8	cmp	x8, #0x3
00000000000f6cdc	b.lo	0xf6d08
00000000000f6ce0	mov	x0, x19
00000000000f6ce4	bl	__ZN12_GLOBAL__N_121GetMaxWidthOfMonomersERK11CDObjectSetI6CDAtomE
00000000000f6ce8	fmov	d9, #0.50000000
00000000000f6cec	fmul	d0, d0, d9
00000000000f6cf0	fmadd	d8, d8, d10, d0
00000000000f6cf4	mov	x0, x23
00000000000f6cf8	bl	__ZN12_GLOBAL__N_121GetMaxWidthOfMonomersERK11CDObjectSetI6CDAtomE
00000000000f6cfc	fmul	d0, d0, d9
00000000000f6d00	fadd	d9, d8, d0
00000000000f6d04	mov	w25, #0x1
00000000000f6d08	tbnz	w24, #0x0, 0xf6dc8
00000000000f6d0c	ldr	x8, [x21]
00000000000f6d10	ldr	x9, [x8, #0x1f8]
00000000000f6d14	add	x8, sp, #0x50
00000000000f6d18	mov	x0, x21
00000000000f6d1c	blr	x9
00000000000f6d20	ldr	d0, [sp, #0x50]
00000000000f6d24	fadd	d0, d9, d0
00000000000f6d28	str	d0, [sp, #0x50]
00000000000f6d2c	tbz	w25, #0x0, 0xf6f34
00000000000f6d30	mov	x8, #0x3ff0000000000000
00000000000f6d34	stp	x8, xzr, [sp, #0x68]
00000000000f6d38	stp	xzr, x8, [sp, #0x78]
00000000000f6d3c	ldr	x8, [x20]
00000000000f6d40	ldr	x9, [x8, #0x1f8]
00000000000f6d44	mov	x8, sp
00000000000f6d48	mov	x0, x20
00000000000f6d4c	blr	x9
00000000000f6d50	ldr	q0, [sp, #0x50]
00000000000f6d54	ldr	q1, [sp]
00000000000f6d58	fsub.2d	v0, v0, v1
00000000000f6d5c	movi.2d	v1, #0000000000000000
00000000000f6d60	fadd.2d	v0, v0, v1
00000000000f6d64	stur	q0, [sp, #0x88]
00000000000f6d68	ldr	x20, [x19], #0x8
00000000000f6d6c	cmp	x20, x19
00000000000f6d70	b.eq	0xf6e78
00000000000f6d74	ldr	x0, [x20, #0x20]
00000000000f6d78	ldr	x8, [x0]
00000000000f6d7c	ldr	x8, [x8, #0x2e0]
00000000000f6d80	add	x1, sp, #0x68
00000000000f6d84	blr	x8
00000000000f6d88	ldr	x9, [x20, #0x8]
00000000000f6d8c	cbz	x9, 0xf6da0
00000000000f6d90	mov	x8, x9
00000000000f6d94	ldr	x9, [x9]
00000000000f6d98	cbnz	x9, 0xf6d90
00000000000f6d9c	b	0xf6db4
00000000000f6da0	ldr	x8, [x20, #0x10]
00000000000f6da4	ldr	x9, [x8]
00000000000f6da8	cmp	x9, x20
00000000000f6dac	mov	x20, x8
00000000000f6db0	b.ne	0xf6da0
00000000000f6db4	mov	x20, x8
00000000000f6db8	cmp	x8, x19
00000000000f6dbc	b.ne	0xf6d74
00000000000f6dc0	b	0xf6e78
00000000000f6dc4	cbz	w24, 0xf6ea0
00000000000f6dc8	ldr	d0, [x28, #0x8]
00000000000f6dcc	adrp	x8, 1172 ; 0x58a000
00000000000f6dd0	ldr	d1, [x8, #0xda0]
00000000000f6dd4	fadd	d0, d0, d1
00000000000f6dd8	str	d0, [x28, #0x8]
00000000000f6ddc	mov	x8, #0x3ff0000000000000
00000000000f6de0	stp	x8, xzr, [sp, #0x68]
00000000000f6de4	stp	xzr, x8, [sp, #0x78]
00000000000f6de8	ldr	x8, [x20]
00000000000f6dec	ldr	x9, [x8, #0x1f8]
00000000000f6df0	mov	x8, sp
00000000000f6df4	mov	x0, x20
00000000000f6df8	blr	x9
00000000000f6dfc	ldr	q0, [x28]
00000000000f6e00	ldr	q1, [sp]
00000000000f6e04	fsub.2d	v0, v0, v1
00000000000f6e08	movi.2d	v1, #0000000000000000
00000000000f6e0c	fadd.2d	v0, v0, v1
00000000000f6e10	stur	q0, [sp, #0x88]
00000000000f6e14	ldr	x20, [x19], #0x8
00000000000f6e18	cmp	x20, x19
00000000000f6e1c	b.eq	0xf6e6c
00000000000f6e20	ldr	x0, [x20, #0x20]
00000000000f6e24	ldr	x8, [x0]
00000000000f6e28	ldr	x8, [x8, #0x2e0]
00000000000f6e2c	add	x1, sp, #0x68
00000000000f6e30	blr	x8
00000000000f6e34	ldr	x9, [x20, #0x8]
00000000000f6e38	cbz	x9, 0xf6e4c
00000000000f6e3c	mov	x8, x9
00000000000f6e40	ldr	x9, [x9]
00000000000f6e44	cbnz	x9, 0xf6e3c
00000000000f6e48	b	0xf6e60
00000000000f6e4c	ldr	x8, [x20, #0x10]
00000000000f6e50	ldr	x9, [x8]
00000000000f6e54	cmp	x9, x20
00000000000f6e58	mov	x20, x8
00000000000f6e5c	b.ne	0xf6e4c
00000000000f6e60	mov	x20, x8
00000000000f6e64	cmp	x8, x19
00000000000f6e68	b.ne	0xf6e20
00000000000f6e6c	ldr	w8, [x22]
00000000000f6e70	add	w8, w8, #0x1
00000000000f6e74	str	w8, [x22]
00000000000f6e78	ldp	x29, x30, [sp, #0x110]
00000000000f6e7c	ldp	x20, x19, [sp, #0x100]
00000000000f6e80	ldp	x22, x21, [sp, #0xf0]
00000000000f6e84	ldp	x24, x23, [sp, #0xe0]
00000000000f6e88	ldp	x26, x25, [sp, #0xd0]
00000000000f6e8c	ldp	x28, x27, [sp, #0xc0]
00000000000f6e90	ldp	d9, d8, [sp, #0xb0]
00000000000f6e94	ldp	d11, d10, [sp, #0xa0]
00000000000f6e98	add	sp, sp, #0x120
00000000000f6e9c	ret
00000000000f6ea0	mov	x8, #0x3ff0000000000000
00000000000f6ea4	stp	x8, xzr, [sp, #0x68]
00000000000f6ea8	stp	xzr, x8, [sp, #0x78]
00000000000f6eac	ldr	x8, [x20]
00000000000f6eb0	ldr	x9, [x8, #0x1f8]
00000000000f6eb4	mov	x8, sp
00000000000f6eb8	mov	x0, x20
00000000000f6ebc	blr	x9
00000000000f6ec0	ldr	q0, [x28]
00000000000f6ec4	ldr	q1, [sp]
00000000000f6ec8	fsub.2d	v0, v0, v1
00000000000f6ecc	movi.2d	v1, #0000000000000000
00000000000f6ed0	fadd.2d	v0, v0, v1
00000000000f6ed4	stur	q0, [sp, #0x88]
00000000000f6ed8	ldr	x20, [x19], #0x8
00000000000f6edc	cmp	x20, x19
00000000000f6ee0	b.eq	0xf6e78
00000000000f6ee4	ldr	x0, [x20, #0x20]
00000000000f6ee8	ldr	x8, [x0]
00000000000f6eec	ldr	x8, [x8, #0x2e0]
00000000000f6ef0	add	x1, sp, #0x68
00000000000f6ef4	blr	x8
00000000000f6ef8	ldr	x9, [x20, #0x8]
00000000000f6efc	cbz	x9, 0xf6f10
00000000000f6f00	mov	x8, x9
00000000000f6f04	ldr	x9, [x9]
00000000000f6f08	cbnz	x9, 0xf6f00
00000000000f6f0c	b	0xf6f24
00000000000f6f10	ldr	x8, [x20, #0x10]
00000000000f6f14	ldr	x9, [x8]
00000000000f6f18	cmp	x9, x20
00000000000f6f1c	mov	x20, x8
00000000000f6f20	b.ne	0xf6f10
00000000000f6f24	mov	x20, x8
00000000000f6f28	cmp	x8, x19
00000000000f6f2c	b.ne	0xf6ee4
00000000000f6f30	b	0xf6e78
00000000000f6f34	ldr	x8, [x21]
00000000000f6f38	ldr	x9, [x8, #0x1d0]
00000000000f6f3c	add	x8, sp, #0x68
00000000000f6f40	mov	x0, x21
00000000000f6f44	blr	x9
00000000000f6f48	ldr	d0, [sp, #0x80]
00000000000f6f4c	ldr	d1, [sp, #0x70]
00000000000f6f50	fsub	d0, d0, d1
00000000000f6f54	ldr	d1, [sp, #0x50]
00000000000f6f58	fadd	d0, d1, d0
00000000000f6f5c	str	d0, [sp, #0x50]
00000000000f6f60	mov	x8, #0x3ff0000000000000
00000000000f6f64	stp	x8, xzr, [sp, #0x68]
00000000000f6f68	stp	xzr, x8, [sp, #0x78]
00000000000f6f6c	ldr	x8, [x20]
00000000000f6f70	ldr	x9, [x8, #0x1f8]
00000000000f6f74	mov	x8, sp
00000000000f6f78	mov	x0, x20
00000000000f6f7c	blr	x9
00000000000f6f80	ldr	q0, [sp, #0x50]
00000000000f6f84	ldr	q1, [sp]
00000000000f6f88	fsub.2d	v0, v0, v1
; ... (truncated 92 instructions)
```

### `LegacySequenceCleaner::MakeSidechainsPerpendicular(std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>> const&, DerivedAtomBondTable const&, ccMolecule const*, ccRingInfo const&) const`

- **符号原名**：`__ZNK21LegacySequenceCleaner27MakeSidechainsPerpendicularERKNSt3__16vectorIP6CDAtomNS0_9allocatorIS3_EEEERK20DerivedAtomBondTablePK10ccMoleculeRK10ccRingInfo`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：341 行

```asm
00000000000f7acc	sub	sp, sp, #0x1d0
00000000000f7ad0	stp	d9, d8, [sp, #0x160]
00000000000f7ad4	stp	x28, x27, [sp, #0x170]
00000000000f7ad8	stp	x26, x25, [sp, #0x180]
00000000000f7adc	stp	x24, x23, [sp, #0x190]
00000000000f7ae0	stp	x22, x21, [sp, #0x1a0]
00000000000f7ae4	stp	x20, x19, [sp, #0x1b0]
00000000000f7ae8	stp	x29, x30, [sp, #0x1c0]
00000000000f7aec	add	x29, sp, #0x1c0
00000000000f7af0	mov	x22, x4
00000000000f7af4	str	x3, [sp, #0x8]
00000000000f7af8	mov	x21, x2
00000000000f7afc	sub	x8, x29, #0x80
00000000000f7b00	add	x26, x8, #0x8
00000000000f7b04	stp	xzr, xzr, [x29, #-0x78]
00000000000f7b08	stur	x26, [x29, #-0x80]
00000000000f7b0c	ldp	x23, x19, [x1]
00000000000f7b10	str	x1, [sp, #0x18]
00000000000f7b14	stp	x8, x26, [sp, #0xc0]
00000000000f7b18	cmp	x23, x19
00000000000f7b1c	b.eq	0xf7b40
00000000000f7b20	add	x0, sp, #0xc0
00000000000f7b24	mov	x1, x23
00000000000f7b28	bl	__ZNSt3__115insert_iteratorINS_3setIP6CDAtom16CDInstanceIDLessIS2_ENS_9allocatorIS3_EEEEEaSB8ue170006ERKS3_
00000000000f7b2c	add	x23, x23, #0x8
00000000000f7b30	cmp	x23, x19
00000000000f7b34	b.ne	0xf7b20
00000000000f7b38	ldur	x8, [x29, #-0x80]
00000000000f7b3c	b	0xf7b44
00000000000f7b40	mov	x8, x26
00000000000f7b44	ldr	x0, [x8, #0x20]
00000000000f7b48	bl	__ZNK8CDObject11GetFragmentEv
00000000000f7b4c	add	x23, x0, #0x480
00000000000f7b50	ldrb	w8, [x0, #0x488]
00000000000f7b54	cbnz	w8, 0xf7b60
00000000000f7b58	mov	x0, x23
00000000000f7b5c	bl	__ZNK9LazyValueIdE11RecalculateEv
00000000000f7b60	ldr	x8, [sp, #0x18]
00000000000f7b64	ldp	x27, x8, [x8]
00000000000f7b68	cmp	x27, x8
00000000000f7b6c	b.eq	0xf7f70
00000000000f7b70	add	x8, x21, #0x30
00000000000f7b74	str	x8, [sp, #0x10]
00000000000f7b78	add	x8, x22, #0x468
00000000000f7b7c	str	x8, [sp]
00000000000f7b80	ldr	d8, [x23]
00000000000f7b84	sub	x8, x29, #0x98
00000000000f7b88	add	x23, x8, #0x10
00000000000f7b8c	sub	x8, x29, #0xb0
00000000000f7b90	add	x28, x8, #0x8
00000000000f7b94	add	x8, sp, #0xc0
00000000000f7b98	add	x22, x8, #0x8
00000000000f7b9c	add	x21, x8, #0x20
00000000000f7ba0	mov	x20, #0x3ff0000000000000
00000000000f7ba4	ldr	x24, [x27]
00000000000f7ba8	ldr	x0, [sp, #0x10]
00000000000f7bac	mov	x1, x24
00000000000f7bb0	bl	0x574f18 ; symbol stub for: __ZNK20DerivedAtomBondTable20GraphObjectTwoWayMapIPK6CDAtomEixES3_
00000000000f7bb4	mov	x25, x0
00000000000f7bb8	tbnz	w0, #0x1f, 0xf7be4
00000000000f7bbc	ldr	x0, [sp, #0x8]
00000000000f7bc0	ldr	x8, [x0]
00000000000f7bc4	ldr	x8, [x8, #0x130]
00000000000f7bc8	blr	x8
00000000000f7bcc	cmp	w0, w25
00000000000f7bd0	b.le	0xf7be4
00000000000f7bd4	ldr	x0, [sp]
00000000000f7bd8	mov	x1, x25
00000000000f7bdc	bl	0x57517c ; symbol stub for: __ZNK5ccSet5IsMemEi
00000000000f7be0	tbnz	w0, #0x0, 0xf7f5c
00000000000f7be4	mov	x0, x24
00000000000f7be8	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000000f7bec	ldp	x9, x8, [x0]
00000000000f7bf0	sub	x8, x8, x9
00000000000f7bf4	cmp	x8, #0x11
00000000000f7bf8	b.lo	0xf7f5c
00000000000f7bfc	stp	xzr, xzr, [x29, #-0x98]
00000000000f7c00	stur	xzr, [x29, #-0x88]
00000000000f7c04	mov	x0, x24
00000000000f7c08	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000000f7c0c	ldr	x25, [x0]
00000000000f7c10	fmov	d9, d8
00000000000f7c14	mov	x0, x24
00000000000f7c18	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000000f7c1c	ldr	x8, [x0, #0x8]
00000000000f7c20	cmp	x25, x8
00000000000f7c24	b.eq	0xf7e00
00000000000f7c28	ldr	x8, [x25]
00000000000f7c2c	ldp	x9, x8, [x8, #0xf0]
00000000000f7c30	cmp	x8, x24
00000000000f7c34	csel	x10, x9, xzr, eq
00000000000f7c38	cmp	x9, x24
00000000000f7c3c	csel	x8, x8, x10, eq
00000000000f7c40	stur	x8, [x29, #-0xb0]
00000000000f7c44	str	x8, [sp, #0xc0]
00000000000f7c48	cbz	x8, 0xf7c60
00000000000f7c4c	sub	x0, x29, #0x80
00000000000f7c50	add	x1, sp, #0xc0
00000000000f7c54	bl	__ZNKSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000000f7c58	cmp	x26, x0
00000000000f7c5c	b.ne	0xf7da8
00000000000f7c60	ldr	x8, [x25]
00000000000f7c64	ldr	w8, [x8, #0x10c]
00000000000f7c68	cmp	w8, #0x2
00000000000f7c6c	b.ne	0xf7c8c
00000000000f7c70	ldp	x8, x9, [x29, #-0x90]
00000000000f7c74	cmp	x8, x9
00000000000f7c78	b.eq	0xf7cd0
00000000000f7c7c	ldur	x9, [x29, #-0xb0]
00000000000f7c80	str	x9, [x8], #0x8
00000000000f7c84	stur	x8, [x29, #-0x90]
00000000000f7c88	b	0xf7da4
00000000000f7c8c	ldur	x0, [x29, #-0xb0]
00000000000f7c90	mov	w1, #0x1
00000000000f7c94	mov	w2, #0x1
00000000000f7c98	bl	__ZNK6CDAtom9IsElementEib
00000000000f7c9c	cbz	w0, 0xf7cbc
00000000000f7ca0	ldp	x8, x9, [x29, #-0x90]
00000000000f7ca4	cmp	x8, x9
00000000000f7ca8	b.eq	0xf7d14
00000000000f7cac	ldur	x9, [x29, #-0xb0]
00000000000f7cb0	str	x9, [x8], #0x8
00000000000f7cb4	stur	x8, [x29, #-0x90]
00000000000f7cb8	b	0xf7da8
00000000000f7cbc	ldur	x1, [x29, #-0x98]
00000000000f7cc0	sub	x0, x29, #0x98
00000000000f7cc4	sub	x2, x29, #0xb0
00000000000f7cc8	bl	__ZNSt3__16vectorIP6CDAtomNS_9allocatorIS2_EEE6insertENS_11__wrap_iterIPKS2_EERS7_
00000000000f7ccc	b	0xf7da8
00000000000f7cd0	ldur	x9, [x29, #-0x98]
00000000000f7cd4	sub	x8, x8, x9
00000000000f7cd8	asr	x19, x8, #3
00000000000f7cdc	add	x9, x19, #0x1
00000000000f7ce0	lsr	x10, x9, #61
00000000000f7ce4	cbnz	x10, 0xf7fa0
00000000000f7ce8	asr	x10, x8, #2
00000000000f7cec	cmp	x10, x9
00000000000f7cf0	csel	x9, x10, x9, hi
00000000000f7cf4	mov	x10, #0x7ffffffffffffff8
00000000000f7cf8	cmp	x8, x10
00000000000f7cfc	mov	x8, #0x1fffffffffffffff
00000000000f7d00	csel	x1, x9, x8, lo
00000000000f7d04	cbz	x1, 0xf7d58
00000000000f7d08	mov	x0, x23
00000000000f7d0c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP6CDAtomEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000000f7d10	b	0xf7d5c
00000000000f7d14	ldur	x9, [x29, #-0x98]
00000000000f7d18	sub	x8, x8, x9
00000000000f7d1c	asr	x19, x8, #3
00000000000f7d20	add	x9, x19, #0x1
00000000000f7d24	lsr	x10, x9, #61
00000000000f7d28	cbnz	x10, 0xf7fa0
00000000000f7d2c	asr	x10, x8, #2
00000000000f7d30	cmp	x10, x9
00000000000f7d34	csel	x9, x10, x9, hi
00000000000f7d38	mov	x10, #0x7ffffffffffffff8
00000000000f7d3c	cmp	x8, x10
00000000000f7d40	mov	x8, #0x1fffffffffffffff
00000000000f7d44	csel	x1, x9, x8, lo
00000000000f7d48	cbz	x1, 0xf7db0
00000000000f7d4c	mov	x0, x23
00000000000f7d50	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP6CDAtomEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000000f7d54	b	0xf7db4
00000000000f7d58	mov	x0, #0x0
00000000000f7d5c	add	x9, x0, x19, lsl #3
00000000000f7d60	ldur	x8, [x29, #-0xb0]
00000000000f7d64	mov	x10, x9
00000000000f7d68	str	x8, [x10], #0x8
00000000000f7d6c	ldp	x11, x8, [x29, #-0x98]
00000000000f7d70	cmp	x8, x11
00000000000f7d74	b.eq	0xf7d8c
00000000000f7d78	ldr	x12, [x8, #-0x8]!
00000000000f7d7c	str	x12, [x9, #-0x8]!
00000000000f7d80	cmp	x8, x11
00000000000f7d84	b.ne	0xf7d78
00000000000f7d88	ldur	x8, [x29, #-0x98]
00000000000f7d8c	add	x11, x0, x1, lsl #3
00000000000f7d90	stp	x9, x10, [x29, #-0x98]
00000000000f7d94	stur	x11, [x29, #-0x88]
00000000000f7d98	cbz	x8, 0xf7da4
00000000000f7d9c	mov	x0, x8
00000000000f7da0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000f7da4	fneg	d9, d9
00000000000f7da8	add	x25, x25, #0x8
00000000000f7dac	b	0xf7c14
00000000000f7db0	mov	x0, #0x0
00000000000f7db4	add	x9, x0, x19, lsl #3
00000000000f7db8	ldur	x8, [x29, #-0xb0]
00000000000f7dbc	mov	x10, x9
00000000000f7dc0	str	x8, [x10], #0x8
00000000000f7dc4	ldp	x11, x8, [x29, #-0x98]
00000000000f7dc8	cmp	x8, x11
00000000000f7dcc	b.eq	0xf7de4
00000000000f7dd0	ldr	x12, [x8, #-0x8]!
00000000000f7dd4	str	x12, [x9, #-0x8]!
00000000000f7dd8	cmp	x8, x11
00000000000f7ddc	b.ne	0xf7dd0
00000000000f7de0	ldur	x8, [x29, #-0x98]
00000000000f7de4	add	x11, x0, x1, lsl #3
00000000000f7de8	stp	x9, x10, [x29, #-0x98]
00000000000f7dec	stur	x11, [x29, #-0x88]
00000000000f7df0	cbz	x8, 0xf7da8
00000000000f7df4	mov	x0, x8
00000000000f7df8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000f7dfc	b	0xf7da8
00000000000f7e00	ldp	x25, x8, [x29, #-0x98]
00000000000f7e04	cmp	x25, x8
00000000000f7e08	b.eq	0xf7f4c
00000000000f7e0c	stp	xzr, xzr, [x28]
00000000000f7e10	stur	x28, [x29, #-0xb0]
00000000000f7e14	ldr	x0, [x25]
00000000000f7e18	sub	x1, x29, #0xb0
00000000000f7e1c	sub	x2, x29, #0x80
00000000000f7e20	mov	x3, #0x0
00000000000f7e24	mov	w4, #0x1
00000000000f7e28	bl	__ZNK6CDAtom19GetAtomsConnectedToEP11CDObjectSetIS_EPKS1_PKS0_I6CDBondEb
00000000000f7e2c	ldr	x8, [x24]
00000000000f7e30	ldr	x9, [x8, #0x1f8]
00000000000f7e34	sub	x8, x29, #0xd0
00000000000f7e38	mov	x0, x24
00000000000f7e3c	blr	x9
00000000000f7e40	ldur	d0, [x29, #-0xc8]
00000000000f7e44	fadd	d0, d9, d0
00000000000f7e48	stur	d0, [x29, #-0xc8]
00000000000f7e4c	stp	xzr, xzr, [x22]
00000000000f7e50	str	x20, [sp, #0xc0]
00000000000f7e54	str	x20, [sp, #0xd8]
00000000000f7e58	stp	xzr, xzr, [x21]
00000000000f7e5c	ldr	x8, [x24]
00000000000f7e60	ldr	x9, [x8, #0x1f8]
00000000000f7e64	add	x8, sp, #0x90
00000000000f7e68	mov	x0, x24
00000000000f7e6c	blr	x9
00000000000f7e70	ldr	q0, [sp, #0x90]
00000000000f7e74	str	q0, [sp, #0xb0]
00000000000f7e78	ldr	x0, [x25]
00000000000f7e7c	ldr	x8, [x0]
00000000000f7e80	ldr	x9, [x8, #0x1f8]
00000000000f7e84	add	x8, sp, #0x60
00000000000f7e88	blr	x9
00000000000f7e8c	ldr	q0, [sp, #0x60]
00000000000f7e90	str	q0, [sp, #0x80]
00000000000f7e94	ldr	x8, [x24]
00000000000f7e98	ldr	x9, [x8, #0x1f8]
00000000000f7e9c	add	x8, sp, #0x30
00000000000f7ea0	mov	x0, x24
00000000000f7ea4	blr	x9
00000000000f7ea8	ldr	q0, [sp, #0x30]
00000000000f7eac	str	q0, [sp, #0x50]
00000000000f7eb0	ldur	q0, [x29, #-0xd0]
; ... (truncated 91 instructions)
```

### `LegacySequenceCleaner::GetSideChains(CDObjectSet<CDObject>&, std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>>&, CDObjectSet<CDBond>&) const`

- **符号原名**：`__ZNK21LegacySequenceCleaner13GetSideChainsER11CDObjectSetI8CDObjectERNSt3__16vectorIP6CDAtomNS4_9allocatorIS7_EEEERS0_I6CDBondE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：339 行

```asm
00000000000f7218	sub	sp, sp, #0x110
00000000000f721c	stp	x28, x27, [sp, #0xb0]
00000000000f7220	stp	x26, x25, [sp, #0xc0]
00000000000f7224	stp	x24, x23, [sp, #0xd0]
00000000000f7228	stp	x22, x21, [sp, #0xe0]
00000000000f722c	stp	x20, x19, [sp, #0xf0]
00000000000f7230	stp	x29, x30, [sp, #0x100]
00000000000f7234	add	x29, sp, #0x100
00000000000f7238	stp	xzr, xzr, [x8]
00000000000f723c	str	xzr, [x8, #0x10]
00000000000f7240	ldp	x23, x19, [x2]
00000000000f7244	cmp	x23, x19
00000000000f7248	b.eq	0xf7688
00000000000f724c	mov	x22, x3
00000000000f7250	mov	x20, x2
00000000000f7254	mov	x21, x1
00000000000f7258	mov	x28, x8
00000000000f725c	sub	x8, x29, #0x78
00000000000f7260	stp	xzr, xzr, [x29, #-0x70]
00000000000f7264	add	x25, x8, #0x8
00000000000f7268	stur	x25, [x29, #-0x78]
00000000000f726c	stp	x8, x25, [sp, #0x70]
00000000000f7270	add	x0, sp, #0x70
00000000000f7274	mov	x1, x23
00000000000f7278	bl	__ZNSt3__115insert_iteratorINS_3setIP6CDAtom16CDInstanceIDLessIS2_ENS_9allocatorIS3_EEEEEaSB8ue170006ERKS3_
00000000000f727c	add	x23, x23, #0x8
00000000000f7280	cmp	x23, x19
00000000000f7284	b.ne	0xf7270
00000000000f7288	add	x8, sp, #0x70
00000000000f728c	add	x26, x8, #0x8
00000000000f7290	stp	xzr, xzr, [sp, #0x78]
00000000000f7294	str	x26, [sp, #0x70]
00000000000f7298	ldr	x23, [x22], #0x8
00000000000f729c	cmp	x23, x22
00000000000f72a0	b.eq	0xf7314
00000000000f72a4	ldr	x8, [x23, #0x20]
00000000000f72a8	ldr	x8, [x8, #0xf0]
00000000000f72ac	str	x8, [sp, #0x58]
00000000000f72b0	add	x0, sp, #0x70
00000000000f72b4	add	x1, sp, #0x58
00000000000f72b8	add	x2, sp, #0x58
00000000000f72bc	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000f72c0	ldr	x8, [x23, #0x20]
00000000000f72c4	ldr	x8, [x8, #0xf8]
00000000000f72c8	str	x8, [sp, #0x58]
00000000000f72cc	add	x0, sp, #0x70
00000000000f72d0	add	x1, sp, #0x58
00000000000f72d4	add	x2, sp, #0x58
00000000000f72d8	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000f72dc	ldr	x9, [x23, #0x8]
00000000000f72e0	cbz	x9, 0xf72f4
00000000000f72e4	mov	x8, x9
00000000000f72e8	ldr	x9, [x9]
00000000000f72ec	cbnz	x9, 0xf72e4
00000000000f72f0	b	0xf7308
00000000000f72f4	ldr	x8, [x23, #0x10]
00000000000f72f8	ldr	x9, [x8]
00000000000f72fc	cmp	x9, x23
00000000000f7300	mov	x23, x8
00000000000f7304	b.ne	0xf72f4
00000000000f7308	mov	x23, x8
00000000000f730c	cmp	x8, x22
00000000000f7310	b.ne	0xf72a4
00000000000f7314	sub	x0, x29, #0x78
00000000000f7318	add	x1, sp, #0x70
00000000000f731c	bl	__ZN5CDSetI6CDAtom16CDInstanceIDLessIS0_EE5UnionERKS3_
00000000000f7320	add	x8, sp, #0x58
00000000000f7324	add	x24, x8, #0x8
00000000000f7328	stp	xzr, xzr, [sp, #0x60]
00000000000f732c	stp	xzr, x24, [sp, #0x50]
00000000000f7330	stp	xzr, xzr, [sp, #0x40]
00000000000f7334	ldp	x27, x8, [x20]
00000000000f7338	cmp	x27, x8
00000000000f733c	b.eq	0xf7664
00000000000f7340	str	x28, [sp]
00000000000f7344	add	x28, x21, #0x8
00000000000f7348	add	x8, sp, #0x40
00000000000f734c	add	x8, x8, #0x10
00000000000f7350	str	x8, [sp, #0x8]
00000000000f7354	ldr	x0, [x27]
00000000000f7358	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000000f735c	ldp	x9, x8, [x0]
00000000000f7360	sub	x8, x8, x9
00000000000f7364	cmp	x8, #0x11
00000000000f7368	b.lo	0xf738c
00000000000f736c	ldr	x8, [x27]
00000000000f7370	str	x8, [sp, #0x28]
00000000000f7374	cbz	x8, 0xf73a0
00000000000f7378	add	x0, sp, #0x70
00000000000f737c	add	x1, sp, #0x28
00000000000f7380	bl	__ZNKSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000000f7384	cmp	x26, x0
00000000000f7388	b.eq	0xf73a0
00000000000f738c	add	x27, x27, #0x8
00000000000f7390	ldr	x8, [x20, #0x8]
00000000000f7394	cmp	x27, x8
00000000000f7398	b.ne	0xf7354
00000000000f739c	b	0xf74fc
00000000000f73a0	ldr	x0, [x27]
00000000000f73a4	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000000f73a8	ldr	x22, [x0]
00000000000f73ac	ldr	x0, [x27]
00000000000f73b0	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000000f73b4	ldr	x8, [x0, #0x8]
00000000000f73b8	cmp	x22, x8
00000000000f73bc	b.eq	0xf738c
00000000000f73c0	ldr	x8, [x22]
00000000000f73c4	str	x8, [sp, #0x28]
00000000000f73c8	add	x0, sp, #0x58
00000000000f73cc	add	x1, sp, #0x28
00000000000f73d0	add	x2, sp, #0x28
00000000000f73d4	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000f73d8	ldr	x8, [x22]
00000000000f73dc	ldr	w9, [x8, #0x10c]
00000000000f73e0	cmp	w9, #0x1
00000000000f73e4	b.ne	0xf7434
00000000000f73e8	ldr	x9, [x27]
00000000000f73ec	ldp	x10, x8, [x8, #0xf0]
00000000000f73f0	cmp	x8, x9
00000000000f73f4	csel	x11, x10, xzr, eq
00000000000f73f8	cmp	x10, x9
00000000000f73fc	csel	x23, x8, x11, eq
00000000000f7400	mov	x0, x23
00000000000f7404	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000000f7408	ldp	x9, x8, [x0]
00000000000f740c	sub	x8, x8, x9
00000000000f7410	cmp	x8, #0x9
00000000000f7414	b.lo	0xf7434
00000000000f7418	str	x23, [sp, #0x28]
00000000000f741c	cbz	x23, 0xf7434
00000000000f7420	sub	x0, x29, #0x78
00000000000f7424	add	x1, sp, #0x28
00000000000f7428	bl	__ZNKSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000000f742c	cmp	x25, x0
00000000000f7430	b.eq	0xf743c
00000000000f7434	add	x22, x22, #0x8
00000000000f7438	b	0xf73ac
00000000000f743c	str	x23, [sp, #0x28]
00000000000f7440	add	x1, sp, #0x28
00000000000f7444	mov	x0, x21
00000000000f7448	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000000f744c	cmp	x28, x0
00000000000f7450	b.eq	0xf7434
00000000000f7454	ldp	x8, x9, [sp, #0x48]
00000000000f7458	cmp	x8, x9
00000000000f745c	b.eq	0xf746c
00000000000f7460	str	x23, [x8], #0x8
00000000000f7464	str	x8, [sp, #0x48]
00000000000f7468	b	0xf7434
00000000000f746c	ldr	x9, [sp, #0x40]
00000000000f7470	sub	x8, x8, x9
00000000000f7474	asr	x19, x8, #3
00000000000f7478	add	x9, x19, #0x1
00000000000f747c	lsr	x10, x9, #61
00000000000f7480	cbnz	x10, 0xf76a8
00000000000f7484	asr	x10, x8, #2
00000000000f7488	cmp	x10, x9
00000000000f748c	csel	x9, x10, x9, hi
00000000000f7490	mov	x10, #0x7ffffffffffffff8
00000000000f7494	cmp	x8, x10
00000000000f7498	mov	x8, #0x1fffffffffffffff
00000000000f749c	csel	x1, x9, x8, lo
00000000000f74a0	cbz	x1, 0xf74b0
00000000000f74a4	ldr	x0, [sp, #0x8]
00000000000f74a8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP6CDAtomEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000000f74ac	b	0xf74b4
00000000000f74b0	mov	x0, #0x0
00000000000f74b4	add	x9, x0, x19, lsl #3
00000000000f74b8	mov	x10, x9
00000000000f74bc	str	x23, [x10], #0x8
00000000000f74c0	ldp	x11, x8, [sp, #0x40]
00000000000f74c4	cmp	x8, x11
00000000000f74c8	b.eq	0xf74e0
00000000000f74cc	ldr	x12, [x8, #-0x8]!
00000000000f74d0	str	x12, [x9, #-0x8]!
00000000000f74d4	cmp	x8, x11
00000000000f74d8	b.ne	0xf74cc
00000000000f74dc	ldr	x8, [sp, #0x40]
00000000000f74e0	add	x11, x0, x1, lsl #3
00000000000f74e4	stp	x9, x10, [sp, #0x40]
00000000000f74e8	str	x11, [sp, #0x50]
00000000000f74ec	cbz	x8, 0xf7434
00000000000f74f0	mov	x0, x8
00000000000f74f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000f74f8	b	0xf7434
00000000000f74fc	ldp	x20, x0, [sp, #0x40]
00000000000f7500	cmp	x20, x0
00000000000f7504	ldr	x28, [sp]
00000000000f7508	b.eq	0xf7658
00000000000f750c	add	x8, sp, #0x28
00000000000f7510	add	x21, x8, #0x8
00000000000f7514	add	x8, sp, #0x10
00000000000f7518	add	x22, x8, #0x8
00000000000f751c	stp	xzr, xzr, [x21]
00000000000f7520	str	x21, [sp, #0x28]
00000000000f7524	ldr	x0, [x20]
00000000000f7528	add	x1, sp, #0x28
00000000000f752c	sub	x2, x29, #0x78
00000000000f7530	add	x3, sp, #0x58
00000000000f7534	mov	w4, #0x1
00000000000f7538	bl	__ZNK6CDAtom19GetAtomsConnectedToEP11CDObjectSetIS_EPKS1_PKS0_I6CDBondEb
00000000000f753c	ldr	x8, [sp, #0x38]
00000000000f7540	cmp	x8, #0x2
00000000000f7544	b.lo	0xf762c
00000000000f7548	stp	xzr, xzr, [x22]
00000000000f754c	str	x22, [sp, #0x10]
00000000000f7550	ldr	x23, [sp, #0x28]
00000000000f7554	cmp	x23, x21
00000000000f7558	b.eq	0xf7620
00000000000f755c	ldr	x8, [x23, #0x20]
00000000000f7560	stur	x8, [x29, #-0x60]
00000000000f7564	add	x0, sp, #0x10
00000000000f7568	sub	x1, x29, #0x60
00000000000f756c	sub	x2, x29, #0x60
00000000000f7570	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000f7574	ldr	x0, [x23, #0x20]
00000000000f7578	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000000f757c	ldr	x25, [x0]
00000000000f7580	ldr	x0, [x23, #0x20]
00000000000f7584	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000000f7588	ldr	x8, [x0, #0x8]
00000000000f758c	cmp	x25, x8
00000000000f7590	b.eq	0xf75d4
00000000000f7594	ldr	x8, [x25]
00000000000f7598	stur	x8, [x29, #-0x60]
00000000000f759c	cbz	x8, 0xf75b4
00000000000f75a0	add	x0, sp, #0x58
00000000000f75a4	sub	x1, x29, #0x60
00000000000f75a8	bl	__ZNKSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000000f75ac	cmp	x24, x0
00000000000f75b0	b.ne	0xf75cc
00000000000f75b4	ldr	x8, [x25]
00000000000f75b8	stur	x8, [x29, #-0x60]
00000000000f75bc	add	x0, sp, #0x10
00000000000f75c0	sub	x1, x29, #0x60
00000000000f75c4	sub	x2, x29, #0x60
00000000000f75c8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000f75cc	add	x25, x25, #0x8
00000000000f75d0	b	0xf7580
00000000000f75d4	ldr	x9, [x23, #0x8]
00000000000f75d8	cbz	x9, 0xf75ec
00000000000f75dc	mov	x8, x9
00000000000f75e0	ldr	x9, [x9]
00000000000f75e4	cbnz	x9, 0xf75dc
00000000000f75e8	b	0xf7600
00000000000f75ec	ldr	x8, [x23, #0x10]
00000000000f75f0	ldr	x9, [x8]
00000000000f75f4	cmp	x9, x23
00000000000f75f8	mov	x23, x8
00000000000f75fc	b.ne	0xf75ec
; ... (truncated 89 instructions)
```

### `LegacySequenceCleaner::PositionPropertyLabels(double, std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>> const&, std::__1::map<CDAtom*, std::__1::vector<CDChemicalProperty*, std::__1::allocator<CDChemicalProperty*>>, std::__1::less<CDAtom*>, std::__1::allocator<std::__1::pair<CDAtom* const, std::__1::vector<CDChemicalProperty*, std::__1::allocator<CDChemicalProperty*>>>>>) const`

- **符号原名**：`__ZNK21LegacySequenceCleaner22PositionPropertyLabelsEdRKNSt3__16vectorIP6CDAtomNS0_9allocatorIS3_EEEENS0_3mapIS3_NS1_IP18CDChemicalPropertyNS4_ISB_EEEENS0_4lessIS3_EENS4_INS0_4pairIKS3_SD_EEEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：255 行

```asm
00000000000f5740	sub	sp, sp, #0xf0
00000000000f5744	stp	d11, d10, [sp, #0x80]
00000000000f5748	stp	d9, d8, [sp, #0x90]
00000000000f574c	stp	x26, x25, [sp, #0xa0]
00000000000f5750	stp	x24, x23, [sp, #0xb0]
00000000000f5754	stp	x22, x21, [sp, #0xc0]
00000000000f5758	stp	x20, x19, [sp, #0xd0]
00000000000f575c	stp	x29, x30, [sp, #0xe0]
00000000000f5760	add	x29, sp, #0xe0
00000000000f5764	stp	xzr, xzr, [sp, #0x68]
00000000000f5768	str	xzr, [sp, #0x78]
00000000000f576c	ldp	x25, x8, [x1]
00000000000f5770	cmp	x25, x8
00000000000f5774	b.eq	0xf5a84
00000000000f5778	mov	x19, x2
00000000000f577c	mov	x20, x1
00000000000f5780	fmov	d8, d0
00000000000f5784	mov	x23, #0x0
00000000000f5788	add	x8, sp, #0x10
00000000000f578c	add	x21, x8, #0x8
00000000000f5790	add	x8, sp, #0x50
00000000000f5794	add	x26, x8, #0x8
00000000000f5798	fmov.2d	v0, #0.50000000
00000000000f579c	str	q0, [sp]
00000000000f57a0	ldr	x22, [x25]
00000000000f57a4	mov	x0, x22
00000000000f57a8	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000000f57ac	cbz	x0, 0xf5884
00000000000f57b0	mov	x0, x22
00000000000f57b4	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000000f57b8	mov	x22, x0
00000000000f57bc	cmp	x0, x23
00000000000f57c0	b.eq	0xf58ec
00000000000f57c4	ldrb	w8, [x22, #0xa0]
00000000000f57c8	cbnz	w8, 0xf58ec
00000000000f57cc	ldr	x0, [x22, #0xe0]
00000000000f57d0	ldr	x8, [x0]
00000000000f57d4	ldr	x9, [x8, #0x1f8]
00000000000f57d8	add	x8, sp, #0x50
00000000000f57dc	blr	x9
00000000000f57e0	str	d8, [sp, #0x58]
00000000000f57e4	ldr	x0, [x22, #0xe0]
00000000000f57e8	ldr	x8, [x0]
00000000000f57ec	ldr	x8, [x8, #0x200]
00000000000f57f0	add	x1, sp, #0x50
00000000000f57f4	blr	x8
00000000000f57f8	add	x24, x22, #0x28
00000000000f57fc	mov	x0, x24
00000000000f5800	mov	w1, #0x2
00000000000f5804	bl	__ZN20CDPositionableObject14SetPositioningE15PositioningType
00000000000f5808	add	x23, x22, #0x10
00000000000f580c	add	x8, sp, #0x10
00000000000f5810	mov	x0, x23
00000000000f5814	mov	w1, #0x0
00000000000f5818	bl	0x574b28 ; symbol stub for: __ZNK11CDObjectSetI8CDObjectE7GetRectEb
00000000000f581c	ldr	d0, [sp, #0x60]
00000000000f5820	ldp	q1, q2, [sp, #0x10]
00000000000f5824	fadd.2d	v1, v1, v2
00000000000f5828	ldr	q2, [sp]
00000000000f582c	fmul.2d	v1, v1, v2
00000000000f5830	ext.16b	v1, v1, v1, #0x8
00000000000f5834	ldr	q2, [sp, #0x50]
00000000000f5838	fsub.2d	v1, v2, v1
00000000000f583c	str	q1, [sp, #0x30]
00000000000f5840	str	d0, [sp, #0x40]
00000000000f5844	add	x1, sp, #0x30
00000000000f5848	mov	x0, x24
00000000000f584c	bl	__ZN20CDPositionableObject20SetPositioningOffsetERKN2cs15PointTemplate3DIdEE
00000000000f5850	ldr	d0, [sp, #0x50]
00000000000f5854	str	d0, [sp, #0x10]
00000000000f5858	mov	x0, x21
00000000000f585c	mov	x1, x23
00000000000f5860	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000000f5864	add	x0, sp, #0x68
00000000000f5868	add	x1, sp, #0x10
00000000000f586c	bl	__ZNSt3__16vectorINS_4pairId11CDObjectSetI8CDObjectEEENS_9allocatorIS5_EEE9push_backB8ue170006EOS5_
00000000000f5870	ldr	x1, [sp, #0x20]
00000000000f5874	mov	x0, x21
00000000000f5878	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f587c	mov	x23, x22
00000000000f5880	b	0xf58ec
00000000000f5884	stp	xzr, xzr, [x26]
00000000000f5888	str	x26, [sp, #0x50]
00000000000f588c	str	x22, [sp, #0x30]
00000000000f5890	add	x0, sp, #0x50
00000000000f5894	add	x1, sp, #0x30
00000000000f5898	add	x2, sp, #0x30
00000000000f589c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000f58a0	ldr	x8, [x22]
00000000000f58a4	ldr	x9, [x8, #0x1f8]
00000000000f58a8	add	x8, sp, #0x30
00000000000f58ac	mov	x0, x22
00000000000f58b0	blr	x9
00000000000f58b4	ldr	d0, [sp, #0x30]
00000000000f58b8	str	d0, [sp, #0x10]
00000000000f58bc	add	x1, sp, #0x50
00000000000f58c0	mov	x0, x21
00000000000f58c4	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000000f58c8	add	x0, sp, #0x68
00000000000f58cc	add	x1, sp, #0x10
00000000000f58d0	bl	__ZNSt3__16vectorINS_4pairId11CDObjectSetI8CDObjectEEENS_9allocatorIS5_EEE9push_backB8ue170006EOS5_
00000000000f58d4	ldr	x1, [sp, #0x20]
00000000000f58d8	mov	x0, x21
00000000000f58dc	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f58e0	ldr	x1, [sp, #0x58]
00000000000f58e4	add	x0, sp, #0x50
00000000000f58e8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f58ec	add	x25, x25, #0x8
00000000000f58f0	ldr	x8, [x20, #0x8]
00000000000f58f4	cmp	x25, x8
00000000000f58f8	b.ne	0xf57a0
00000000000f58fc	ldp	x23, x8, [sp, #0x68]
00000000000f5900	cmp	x23, x8
00000000000f5904	b.eq	0xf5a84
00000000000f5908	add	x21, x19, #0x8
00000000000f590c	adrp	x8, 1173 ; 0x58a000
00000000000f5910	ldr	d9, [x8, #0xda0]
00000000000f5914	ldr	x24, [x19]
00000000000f5918	cmp	x24, x21
00000000000f591c	b.eq	0xf5980
00000000000f5920	add	x20, x23, #0x8
00000000000f5924	add	x22, x23, #0x10
00000000000f5928	ldr	x8, [x24, #0x20]
00000000000f592c	str	x8, [sp, #0x50]
00000000000f5930	cbz	x8, 0xf5948
00000000000f5934	add	x1, sp, #0x50
00000000000f5938	mov	x0, x20
00000000000f593c	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000000f5940	cmp	x22, x0
00000000000f5944	b.ne	0xf598c
00000000000f5948	ldr	x9, [x24, #0x8]
00000000000f594c	cbz	x9, 0xf5960
00000000000f5950	mov	x8, x9
00000000000f5954	ldr	x9, [x9]
00000000000f5958	cbnz	x9, 0xf5950
00000000000f595c	b	0xf5974
00000000000f5960	ldr	x8, [x24, #0x10]
00000000000f5964	ldr	x9, [x8]
00000000000f5968	cmp	x9, x24
00000000000f596c	mov	x24, x8
00000000000f5970	b.ne	0xf5960
00000000000f5974	mov	x24, x8
00000000000f5978	cmp	x8, x21
00000000000f597c	b.ne	0xf5928
00000000000f5980	mov	x22, #0x0
00000000000f5984	mov	x20, #0x0
00000000000f5988	b	0xf5998
00000000000f598c	ldp	x20, x22, [x24, #0x28]
00000000000f5990	stp	xzr, xzr, [x24, #0x28]
00000000000f5994	str	xzr, [x24, #0x38]
00000000000f5998	add	x24, x23, #0x20
00000000000f599c	ldr	d0, [x23]
00000000000f59a0	stp	d0, d8, [sp, #0x50]
00000000000f59a4	str	xzr, [sp, #0x60]
00000000000f59a8	ldr	x8, [sp, #0x70]
00000000000f59ac	fmov	d10, d9
00000000000f59b0	cmp	x24, x8
00000000000f59b4	b.eq	0xf59d4
00000000000f59b8	ldr	d1, [x24]
00000000000f59bc	fsub	d0, d1, d0
00000000000f59c0	sub	x8, x22, x20
00000000000f59c4	asr	x8, x8, #3
00000000000f59c8	add	x8, x8, #0x1
00000000000f59cc	ucvtf	d1, x8
00000000000f59d0	fdiv	d10, d0, d1
00000000000f59d4	mov	x23, x20
00000000000f59d8	cmp	x20, x22
00000000000f59dc	b.eq	0xf5a68
00000000000f59e0	ldr	d0, [sp, #0x50]
00000000000f59e4	fadd	d0, d10, d0
00000000000f59e8	str	d0, [sp, #0x50]
00000000000f59ec	ldr	x8, [x23]
00000000000f59f0	ldr	x0, [x8, #0xe0]
00000000000f59f4	ldr	x8, [x0]
00000000000f59f8	ldr	x8, [x8, #0x200]
00000000000f59fc	add	x1, sp, #0x50
00000000000f5a00	blr	x8
00000000000f5a04	ldr	x8, [x23]
00000000000f5a08	add	x0, x8, #0x28
00000000000f5a0c	mov	w1, #0x2
00000000000f5a10	bl	__ZN20CDPositionableObject14SetPositioningE15PositioningType
00000000000f5a14	ldr	x25, [x23]
00000000000f5a18	add	x0, x25, #0x10
00000000000f5a1c	add	x8, sp, #0x10
00000000000f5a20	mov	w1, #0x0
00000000000f5a24	bl	0x574b28 ; symbol stub for: __ZNK11CDObjectSetI8CDObjectE7GetRectEb
00000000000f5a28	add	x0, x25, #0x28
00000000000f5a2c	ldr	d0, [sp, #0x60]
00000000000f5a30	ldp	q1, q2, [sp, #0x10]
00000000000f5a34	fadd.2d	v1, v1, v2
00000000000f5a38	ldr	q2, [sp]
00000000000f5a3c	fmul.2d	v1, v1, v2
00000000000f5a40	ext.16b	v1, v1, v1, #0x8
00000000000f5a44	ldr	q2, [sp, #0x50]
00000000000f5a48	fsub.2d	v1, v2, v1
00000000000f5a4c	str	q1, [sp, #0x30]
00000000000f5a50	str	d0, [sp, #0x40]
00000000000f5a54	add	x1, sp, #0x30
00000000000f5a58	bl	__ZN20CDPositionableObject20SetPositioningOffsetERKN2cs15PointTemplate3DIdEE
00000000000f5a5c	add	x23, x23, #0x8
00000000000f5a60	cmp	x23, x22
00000000000f5a64	b.ne	0xf59e0
00000000000f5a68	cbz	x20, 0xf5a74
00000000000f5a6c	mov	x0, x20
00000000000f5a70	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000f5a74	ldr	x8, [sp, #0x70]
00000000000f5a78	mov	x23, x24
00000000000f5a7c	cmp	x24, x8
00000000000f5a80	b.ne	0xf5914
00000000000f5a84	add	x8, sp, #0x68
00000000000f5a88	str	x8, [sp, #0x10]
00000000000f5a8c	add	x0, sp, #0x10
00000000000f5a90	bl	__ZNSt3__16vectorINS_4pairId11CDObjectSetI8CDObjectEEENS_9allocatorIS5_EEE16__destroy_vectorclB8ue170006Ev
00000000000f5a94	ldp	x29, x30, [sp, #0xe0]
00000000000f5a98	ldp	x20, x19, [sp, #0xd0]
00000000000f5a9c	ldp	x22, x21, [sp, #0xc0]
00000000000f5aa0	ldp	x24, x23, [sp, #0xb0]
00000000000f5aa4	ldp	x26, x25, [sp, #0xa0]
00000000000f5aa8	ldp	d9, d8, [sp, #0x90]
00000000000f5aac	ldp	d11, d10, [sp, #0x80]
00000000000f5ab0	add	sp, sp, #0xf0
00000000000f5ab4	ret
00000000000f5ab8	mov	x19, x0
00000000000f5abc	ldr	x1, [sp, #0x20]
00000000000f5ac0	mov	x0, x21
00000000000f5ac4	b	0xf5afc
00000000000f5ac8	b	0xf5b08
00000000000f5acc	b	0xf5b08
00000000000f5ad0	mov	x19, x0
00000000000f5ad4	ldr	x1, [sp, #0x20]
00000000000f5ad8	mov	x0, x21
00000000000f5adc	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f5ae0	b	0xf5af4
00000000000f5ae4	b	0xf5af0
00000000000f5ae8	b	0xf5b08
00000000000f5aec	b	0xf5b08
00000000000f5af0	mov	x19, x0
00000000000f5af4	ldr	x1, [sp, #0x58]
00000000000f5af8	add	x0, sp, #0x50
00000000000f5afc	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f5b00	b	0xf5b24
00000000000f5b04	b	0xf5b08
00000000000f5b08	mov	x19, x0
00000000000f5b0c	b	0xf5b24
00000000000f5b10	b	0xf5b14
00000000000f5b14	mov	x19, x0
00000000000f5b18	cbz	x20, 0xf5b24
00000000000f5b1c	mov	x0, x20
00000000000f5b20	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000f5b24	add	x8, sp, #0x68
; ... (truncated 5 instructions)
```

### `LegacySequenceCleaner::CleanUpPhosphate(CDAtom*, cs::PointTemplate3D<double> const&, CDObjectSet<CDAtom> const&) const`

- **符号原名**：`__ZNK21LegacySequenceCleaner16CleanUpPhosphateEP6CDAtomRKN2cs15PointTemplate3DIdEERK11CDObjectSetIS0_E`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：232 行

```asm
00000000000f4c44	sub	sp, sp, #0xd0
00000000000f4c48	stp	d15, d14, [sp, #0x30]
00000000000f4c4c	stp	d13, d12, [sp, #0x40]
00000000000f4c50	stp	d11, d10, [sp, #0x50]
00000000000f4c54	stp	d9, d8, [sp, #0x60]
00000000000f4c58	stp	x28, x27, [sp, #0x70]
00000000000f4c5c	stp	x26, x25, [sp, #0x80]
00000000000f4c60	stp	x24, x23, [sp, #0x90]
00000000000f4c64	stp	x22, x21, [sp, #0xa0]
00000000000f4c68	stp	x20, x19, [sp, #0xb0]
00000000000f4c6c	stp	x29, x30, [sp, #0xc0]
00000000000f4c70	add	x29, sp, #0xc0
00000000000f4c74	mov	x22, x3
00000000000f4c78	mov	x19, x1
00000000000f4c7c	mov	x0, x1
00000000000f4c80	bl	__ZNK6CDAtom9IsLabeledEv
00000000000f4c84	cbz	w0, 0xf4fb4
00000000000f4c88	ldr	x9, [x19, #0xf8]
00000000000f4c8c	add	x8, x9, #0xf0
00000000000f4c90	ldrsb	w10, [x9, #0x107]
00000000000f4c94	tbnz	w10, #0x1f, 0xf4ca4
00000000000f4c98	cmp	w10, #0x1
00000000000f4c9c	b.eq	0xf4cb4
00000000000f4ca0	b	0xf4fb4
00000000000f4ca4	ldr	x9, [x9, #0xf8]
00000000000f4ca8	cmp	x9, #0x1
00000000000f4cac	b.ne	0xf4fb4
00000000000f4cb0	ldr	x8, [x8]
00000000000f4cb4	ldrb	w8, [x8]
00000000000f4cb8	cmp	w8, #0x50
00000000000f4cbc	b.ne	0xf4fb4
00000000000f4cc0	mov	x0, x19
00000000000f4cc4	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000000f4cc8	ldp	x9, x8, [x0]
00000000000f4ccc	sub	x8, x8, x9
00000000000f4cd0	cmp	x8, #0x20
00000000000f4cd4	b.ne	0xf4fb4
00000000000f4cd8	mov	x0, x19
00000000000f4cdc	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000000f4ce0	ldr	x26, [x0]
00000000000f4ce4	mov	x0, x19
00000000000f4ce8	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000000f4cec	ldr	x8, [x0, #0x8]
00000000000f4cf0	cmp	x26, x8
00000000000f4cf4	b.eq	0xf4e0c
00000000000f4cf8	mov	x21, #0x0
00000000000f4cfc	mov	x24, #0x0
00000000000f4d00	mov	x23, #0x0
00000000000f4d04	mov	x20, #0x0
00000000000f4d08	add	x27, x22, #0x8
00000000000f4d0c	ldr	x8, [x26]
00000000000f4d10	ldp	x9, x10, [x8, #0xf0]
00000000000f4d14	cmp	x10, x19
00000000000f4d18	csel	x11, x9, xzr, eq
00000000000f4d1c	cmp	x9, x19
00000000000f4d20	csel	x25, x10, x11, eq
00000000000f4d24	ldr	w8, [x8, #0x10c]
00000000000f4d28	cmp	w8, #0x2
00000000000f4d2c	b.ne	0xf4d8c
00000000000f4d30	str	x25, [sp, #0x18]
00000000000f4d34	cbz	x25, 0xf4d74
00000000000f4d38	add	x1, sp, #0x18
00000000000f4d3c	mov	x0, x22
00000000000f4d40	bl	__ZNKSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000000f4d44	cmp	x27, x0
00000000000f4d48	b.eq	0xf4d84
00000000000f4d4c	mov	x0, x25
00000000000f4d50	bl	__ZNK6CDAtom9IsLabeledEv
00000000000f4d54	cbz	w0, 0xf4df0
00000000000f4d58	mov	x0, x25
00000000000f4d5c	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000000f4d60	ldp	x9, x8, [x0]
00000000000f4d64	sub	x8, x8, x9
00000000000f4d68	cmp	x8, #0x8
00000000000f4d6c	csel	x21, x25, x21, eq
00000000000f4d70	b	0xf4df0
00000000000f4d74	ldr	x8, [x26]
00000000000f4d78	ldr	w8, [x8, #0x10c]
00000000000f4d7c	cmp	w8, #0x1
00000000000f4d80	b	0xf4de4
00000000000f4d84	ldr	x8, [x26]
00000000000f4d88	ldr	w8, [x8, #0x10c]
00000000000f4d8c	cmp	w8, #0x1
00000000000f4d90	b.ne	0xf4ddc
00000000000f4d94	str	x25, [sp, #0x18]
00000000000f4d98	cbz	x25, 0xf4de4
00000000000f4d9c	add	x1, sp, #0x18
00000000000f4da0	mov	x0, x22
00000000000f4da4	bl	__ZNKSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000000f4da8	cmp	x27, x0
00000000000f4dac	b.eq	0xf4ddc
00000000000f4db0	mov	x0, x25
00000000000f4db4	bl	__ZNK6CDAtom9IsLabeledEv
00000000000f4db8	cbz	w0, 0xf4dec
00000000000f4dbc	mov	x0, x25
00000000000f4dc0	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000000f4dc4	ldp	x9, x8, [x0]
00000000000f4dc8	sub	x8, x8, x9
00000000000f4dcc	cmp	x8, #0x8
00000000000f4dd0	b.ne	0xf4dec
00000000000f4dd4	mov	x20, x25
00000000000f4dd8	b	0xf4df0
00000000000f4ddc	mov	x24, x25
00000000000f4de0	b	0xf4df0
00000000000f4de4	mov	x24, #0x0
00000000000f4de8	b	0xf4df0
00000000000f4dec	mov	x23, x25
00000000000f4df0	add	x26, x26, #0x8
00000000000f4df4	mov	x0, x19
00000000000f4df8	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000000f4dfc	ldr	x8, [x0, #0x8]
00000000000f4e00	cmp	x26, x8
00000000000f4e04	b.ne	0xf4d0c
00000000000f4e08	b	0xf4e1c
00000000000f4e0c	mov	x20, #0x0
00000000000f4e10	mov	x23, #0x0
00000000000f4e14	mov	x24, #0x0
00000000000f4e18	mov	x21, #0x0
00000000000f4e1c	cbz	x21, 0xf4fb4
00000000000f4e20	cbz	x20, 0xf4fb4
00000000000f4e24	cbz	x23, 0xf4fb4
00000000000f4e28	cbz	x24, 0xf4fb4
00000000000f4e2c	ldr	x8, [x21]
00000000000f4e30	ldr	x9, [x8, #0x1f8]
00000000000f4e34	add	x8, sp, #0x18
00000000000f4e38	mov	x0, x21
00000000000f4e3c	blr	x9
00000000000f4e40	ldr	x8, [x19]
00000000000f4e44	ldr	x9, [x8, #0x1f8]
00000000000f4e48	mov	x8, sp
00000000000f4e4c	mov	x0, x19
00000000000f4e50	blr	x9
00000000000f4e54	ldp	d11, d12, [sp, #0x18]
00000000000f4e58	ldp	d14, d13, [sp]
00000000000f4e5c	ldr	x8, [x23]
00000000000f4e60	ldr	x9, [x8, #0x1f8]
00000000000f4e64	add	x8, sp, #0x18
00000000000f4e68	mov	x0, x23
00000000000f4e6c	blr	x9
00000000000f4e70	ldr	x8, [x24]
00000000000f4e74	ldr	x9, [x8, #0x1f8]
00000000000f4e78	mov	x8, sp
00000000000f4e7c	mov	x0, x24
00000000000f4e80	blr	x9
00000000000f4e84	ldp	d0, d1, [sp, #0x18]
00000000000f4e88	ldp	d2, d3, [sp]
00000000000f4e8c	fadd	d0, d0, d2
00000000000f4e90	fadd	d1, d1, d3
00000000000f4e94	ldr	d2, [sp, #0x28]
00000000000f4e98	ldr	d3, [sp, #0x10]
00000000000f4e9c	fadd	d2, d2, d3
00000000000f4ea0	fmov	d3, #0.50000000
00000000000f4ea4	fmul	d8, d0, d3
00000000000f4ea8	fmul	d9, d1, d3
00000000000f4eac	fmul	d10, d2, d3
00000000000f4eb0	ldr	x8, [x19]
00000000000f4eb4	ldr	x9, [x8, #0x1f8]
00000000000f4eb8	add	x8, sp, #0x18
00000000000f4ebc	mov	x0, x19
00000000000f4ec0	blr	x9
00000000000f4ec4	ldp	d0, d1, [sp, #0x18]
00000000000f4ec8	fsub	d8, d0, d8
00000000000f4ecc	fsub	d9, d1, d9
00000000000f4ed0	ldr	d0, [sp, #0x28]
00000000000f4ed4	fsub	d10, d0, d10
00000000000f4ed8	fmul	d0, d9, d9
00000000000f4edc	fmadd	d0, d8, d8, d0
00000000000f4ee0	fmadd	d0, d10, d10, d0
00000000000f4ee4	fsqrt	d0, d0
00000000000f4ee8	adrp	x8, 1172 ; 0x588000
00000000000f4eec	ldr	d1, [x8, #0x3a0]
00000000000f4ef0	fcmp	d0, d1
00000000000f4ef4	b.le	0xf4f1c
00000000000f4ef8	fsub	d1, d11, d14
00000000000f4efc	fsub	d2, d12, d13
00000000000f4f00	fmul	d2, d2, d2
00000000000f4f04	fmadd	d1, d1, d1, d2
00000000000f4f08	fsqrt	d1, d1
00000000000f4f0c	fdiv	d0, d1, d0
00000000000f4f10	fmul	d8, d8, d0
00000000000f4f14	fmul	d9, d9, d0
00000000000f4f18	fmul	d10, d10, d0
00000000000f4f1c	ldr	x8, [x19]
00000000000f4f20	ldr	x9, [x8, #0x1f8]
00000000000f4f24	mov	x8, sp
00000000000f4f28	mov	x0, x19
00000000000f4f2c	blr	x9
00000000000f4f30	ldp	d0, d1, [sp]
00000000000f4f34	fadd	d0, d8, d0
00000000000f4f38	fadd	d1, d9, d1
00000000000f4f3c	ldr	d2, [sp, #0x10]
00000000000f4f40	fadd	d2, d10, d2
00000000000f4f44	stp	d0, d1, [sp, #0x18]
00000000000f4f48	str	d2, [sp, #0x28]
00000000000f4f4c	ldr	x8, [x21]
00000000000f4f50	ldr	x8, [x8, #0x200]
00000000000f4f54	add	x1, sp, #0x18
00000000000f4f58	mov	x0, x21
00000000000f4f5c	blr	x8
00000000000f4f60	mov	x0, x21
00000000000f4f64	bl	__ZN6CDAtom8ModifiedEv
00000000000f4f68	ldr	x8, [x19]
00000000000f4f6c	ldr	x9, [x8, #0x1f8]
00000000000f4f70	mov	x8, sp
00000000000f4f74	mov	x0, x19
00000000000f4f78	blr	x9
00000000000f4f7c	ldp	d0, d1, [sp]
00000000000f4f80	fsub	d0, d0, d8
00000000000f4f84	fsub	d1, d1, d9
00000000000f4f88	ldr	d2, [sp, #0x10]
00000000000f4f8c	fsub	d2, d2, d10
00000000000f4f90	stp	d0, d1, [sp, #0x18]
00000000000f4f94	str	d2, [sp, #0x28]
00000000000f4f98	ldr	x8, [x20]
00000000000f4f9c	ldr	x8, [x8, #0x200]
00000000000f4fa0	add	x1, sp, #0x18
00000000000f4fa4	mov	x0, x20
00000000000f4fa8	blr	x8
00000000000f4fac	mov	x0, x20
00000000000f4fb0	bl	__ZN6CDAtom8ModifiedEv
00000000000f4fb4	ldp	x29, x30, [sp, #0xc0]
00000000000f4fb8	ldp	x20, x19, [sp, #0xb0]
00000000000f4fbc	ldp	x22, x21, [sp, #0xa0]
00000000000f4fc0	ldp	x24, x23, [sp, #0x90]
00000000000f4fc4	ldp	x26, x25, [sp, #0x80]
00000000000f4fc8	ldp	x28, x27, [sp, #0x70]
00000000000f4fcc	ldp	d9, d8, [sp, #0x60]
00000000000f4fd0	ldp	d11, d10, [sp, #0x50]
00000000000f4fd4	ldp	d13, d12, [sp, #0x40]
00000000000f4fd8	ldp	d15, d14, [sp, #0x30]
00000000000f4fdc	add	sp, sp, #0xd0
00000000000f4fe0	ret
```

### `LegacySequenceCleaner::StoreAnyBondsInRings(std::__1::vector<CDBond*, std::__1::allocator<CDBond*>> const&, CDObjectSet<CDBond>&, CDObjectSet<CDBond>&, CDObjectSet<CDBond>&, DerivedAtomBondTable const&, ccMolecule const*) const`

- **符号原名**：`__ZNK21LegacySequenceCleaner20StoreAnyBondsInRingsERKNSt3__16vectorIP6CDBondNS0_9allocatorIS3_EEEER11CDObjectSetIS2_ESB_SB_RK20DerivedAtomBondTablePK10ccMolecule`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：201 行

```asm
00000000000f85dc	sub	sp, sp, #0x1c0
00000000000f85e0	stp	x28, x27, [sp, #0x160]
00000000000f85e4	stp	x26, x25, [sp, #0x170]
00000000000f85e8	stp	x24, x23, [sp, #0x180]
00000000000f85ec	stp	x22, x21, [sp, #0x190]
00000000000f85f0	stp	x20, x19, [sp, #0x1a0]
00000000000f85f4	stp	x29, x30, [sp, #0x1b0]
00000000000f85f8	add	x29, sp, #0x1b0
00000000000f85fc	mov	x19, x6
00000000000f8600	mov	x23, x5
00000000000f8604	mov	x20, x4
00000000000f8608	mov	x21, x3
00000000000f860c	mov	x22, x2
00000000000f8610	mov	x25, x1
00000000000f8614	mov	x0, x6
00000000000f8618	mov	w1, #0x0
00000000000f861c	bl	0x574a14 ; symbol stub for: __ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000000f8620	mov	x24, x0
00000000000f8624	sub	x0, x29, #0xc0
00000000000f8628	mov	w1, #-0x1
00000000000f862c	bl	0x5746e4 ; symbol stub for: __ZN5ccSetC1Ei
00000000000f8630	add	x8, sp, #0xd8
00000000000f8634	add	x26, x8, #0x8
00000000000f8638	stp	xzr, xzr, [sp, #0xe0]
00000000000f863c	str	x26, [sp, #0xd8]
00000000000f8640	ldp	x27, x28, [x25]
00000000000f8644	cmp	x27, x28
00000000000f8648	b.eq	0xf868c
00000000000f864c	add	x25, x23, #0x60
00000000000f8650	ldr	x1, [x27]
00000000000f8654	str	x1, [sp, #0x80]
00000000000f8658	mov	x0, x25
00000000000f865c	bl	0x574f30 ; symbol stub for: __ZNK20DerivedAtomBondTable20GraphObjectTwoWayMapIPK6CDBondEixES3_
00000000000f8660	mov	x1, x0
00000000000f8664	sub	x0, x29, #0xc0
00000000000f8668	mov	w2, #0x1
00000000000f866c	bl	0x5746c0 ; symbol stub for: __ZN5ccSet6SetMemEib
00000000000f8670	add	x0, sp, #0xd8
00000000000f8674	add	x1, sp, #0x80
00000000000f8678	add	x2, sp, #0x80
00000000000f867c	bl	__ZNSt3__16__treeIP6CDBondNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000f8680	add	x27, x27, #0x8
00000000000f8684	cmp	x27, x28
00000000000f8688	b.ne	0xf8650
00000000000f868c	add	x8, sp, #0x80
00000000000f8690	sub	x1, x29, #0xc0
00000000000f8694	mov	x0, x24
00000000000f8698	mov	w2, #0x0
00000000000f869c	mov	w3, #0x4
00000000000f86a0	bl	0x574abc ; symbol stub for: __ZNK10ccRingInfo13GetBondsRingsERK5ccSetNS_16FindRingBondTypeENS_8RingTypeE
00000000000f86a4	add	x8, sp, #0x28
00000000000f86a8	add	x1, sp, #0x80
00000000000f86ac	mov	x0, x24
00000000000f86b0	bl	0x574ad4 ; symbol stub for: __ZNK10ccRingInfo8GetBondsERK5ccSet
00000000000f86b4	add	x8, sp, #0x10
00000000000f86b8	add	x8, x8, #0x8
00000000000f86bc	stp	xzr, xzr, [sp, #0x18]
00000000000f86c0	str	x8, [sp, #0x10]
00000000000f86c4	ldr	x28, [x21], #0x8
00000000000f86c8	cmp	x28, x21
00000000000f86cc	b.eq	0xf8828
00000000000f86d0	add	x23, x23, #0x60
00000000000f86d4	add	x27, sp, #0x8
00000000000f86d8	adrp	x24, 1410 ; 0x67a000
00000000000f86dc	ldr	x24, [x24, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000000f86e0	ldr	x8, [x28, #0x20]
00000000000f86e4	str	x8, [sp, #0x8]
00000000000f86e8	ldrb	w25, [x8, #0x108]
00000000000f86ec	stur	x27, [x29, #-0x60]
00000000000f86f0	add	x0, sp, #0x10
00000000000f86f4	add	x1, sp, #0x8
00000000000f86f8	sub	x3, x29, #0x60
00000000000f86fc	sub	x4, x29, #0x68
00000000000f8700	mov	x2, x24
00000000000f8704	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDBondaEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000000f8708	strb	w25, [x0, #0x28]
00000000000f870c	ldr	x1, [sp, #0x8]
00000000000f8710	mov	x0, x23
00000000000f8714	bl	0x574f30 ; symbol stub for: __ZNK20DerivedAtomBondTable20GraphObjectTwoWayMapIPK6CDBondEixES3_
00000000000f8718	ldr	x12, [sp, #0xe0]
00000000000f871c	cbz	x12, 0xf87b0
00000000000f8720	mov	x25, x0
00000000000f8724	ldr	x8, [sp, #0x8]
00000000000f8728	mov	x13, x26
00000000000f872c	mov	x9, x12
00000000000f8730	mov	x10, x13
00000000000f8734	ldr	x11, [x12, #0x20]
00000000000f8738	add	x12, x12, #0x8
00000000000f873c	cmp	x11, x8
00000000000f8740	csel	x12, x12, x9, lo
00000000000f8744	csel	x13, x13, x9, lo
00000000000f8748	ldr	x12, [x12]
00000000000f874c	cbnz	x12, 0xf872c
00000000000f8750	cmp	x13, x26
00000000000f8754	b.eq	0xf87b0
00000000000f8758	cmp	x11, x8
00000000000f875c	csel	x9, x10, x9, lo
00000000000f8760	ldr	x9, [x9, #0x20]
00000000000f8764	cmp	x8, x9
00000000000f8768	b.lo	0xf87b0
00000000000f876c	tbnz	w25, #0x1f, 0xf87b0
00000000000f8770	ldr	x8, [x19]
00000000000f8774	ldr	x8, [x8, #0x138]
00000000000f8778	mov	x0, x19
00000000000f877c	blr	x8
00000000000f8780	cmp	w0, w25
00000000000f8784	b.le	0xf87b0
00000000000f8788	add	x0, sp, #0x28
00000000000f878c	mov	x1, x25
00000000000f8790	bl	0x57517c ; symbol stub for: __ZNK5ccSet5IsMemEi
00000000000f8794	cbz	w0, 0xf87b0
00000000000f8798	ldr	x8, [sp, #0x8]
00000000000f879c	stur	x8, [x29, #-0x60]
00000000000f87a0	sub	x1, x29, #0x60
00000000000f87a4	sub	x2, x29, #0x60
00000000000f87a8	mov	x0, x22
00000000000f87ac	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000f87b0	ldr	x0, [sp, #0x8]
00000000000f87b4	bl	__ZNK6CDBond15GetConnectivityEv
00000000000f87b8	cmp	w0, #0x2
00000000000f87bc	b.eq	0xf87d0
00000000000f87c0	ldr	x0, [sp, #0x8]
00000000000f87c4	bl	__ZNK6CDBond15GetConnectivityEv
00000000000f87c8	cmp	w0, #0x4
00000000000f87cc	b.ne	0xf87e8
00000000000f87d0	ldr	x8, [sp, #0x8]
00000000000f87d4	stur	x8, [x29, #-0x60]
00000000000f87d8	sub	x1, x29, #0x60
00000000000f87dc	sub	x2, x29, #0x60
00000000000f87e0	mov	x0, x20
00000000000f87e4	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000f87e8	ldr	x9, [x28, #0x8]
00000000000f87ec	cbz	x9, 0xf8800
00000000000f87f0	mov	x8, x9
00000000000f87f4	ldr	x9, [x9]
00000000000f87f8	cbnz	x9, 0xf87f0
00000000000f87fc	b	0xf8814
00000000000f8800	ldr	x8, [x28, #0x10]
00000000000f8804	ldr	x9, [x8]
00000000000f8808	cmp	x9, x28
00000000000f880c	mov	x28, x8
00000000000f8810	b.ne	0xf8800
00000000000f8814	mov	x28, x8
00000000000f8818	cmp	x8, x21
00000000000f881c	b.ne	0xf86e0
00000000000f8820	ldr	x1, [sp, #0x18]
00000000000f8824	b	0xf882c
00000000000f8828	mov	x1, #0x0
00000000000f882c	add	x0, sp, #0x10
00000000000f8830	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDBondaEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000000f8834	add	x0, sp, #0x28
00000000000f8838	bl	0x5746f0 ; symbol stub for: __ZN5ccSetD1Ev
00000000000f883c	add	x0, sp, #0x80
00000000000f8840	bl	0x5746f0 ; symbol stub for: __ZN5ccSetD1Ev
00000000000f8844	ldr	x1, [sp, #0xe0]
00000000000f8848	add	x0, sp, #0xd8
00000000000f884c	bl	__ZNSt3__16__treeIP6CDBondNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f8850	sub	x0, x29, #0xc0
00000000000f8854	bl	0x5746f0 ; symbol stub for: __ZN5ccSetD1Ev
00000000000f8858	ldp	x29, x30, [sp, #0x1b0]
00000000000f885c	ldp	x20, x19, [sp, #0x1a0]
00000000000f8860	ldp	x22, x21, [sp, #0x190]
00000000000f8864	ldp	x24, x23, [sp, #0x180]
00000000000f8868	ldp	x26, x25, [sp, #0x170]
00000000000f886c	ldp	x28, x27, [sp, #0x160]
00000000000f8870	add	sp, sp, #0x1c0
00000000000f8874	ret
00000000000f8878	mov	x19, x1
00000000000f887c	mov	x20, x0
00000000000f8880	b	0xf88bc
00000000000f8884	b	0xf88c8
00000000000f8888	b	0xf888c
00000000000f888c	mov	x19, x1
00000000000f8890	mov	x20, x0
00000000000f8894	b	0xf88e4
00000000000f8898	b	0xf88a0
00000000000f889c	b	0xf88a0
00000000000f88a0	mov	x19, x1
00000000000f88a4	mov	x20, x0
00000000000f88a8	ldr	x1, [sp, #0x18]
00000000000f88ac	add	x0, sp, #0x10
00000000000f88b0	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDBondaEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000000f88b4	add	x0, sp, #0x28
00000000000f88b8	bl	0x5746f0 ; symbol stub for: __ZN5ccSetD1Ev
00000000000f88bc	add	x0, sp, #0x80
00000000000f88c0	bl	0x5746f0 ; symbol stub for: __ZN5ccSetD1Ev
00000000000f88c4	b	0xf88d0
00000000000f88c8	mov	x19, x1
00000000000f88cc	mov	x20, x0
00000000000f88d0	ldr	x1, [sp, #0xe0]
00000000000f88d4	add	x0, sp, #0xd8
00000000000f88d8	bl	__ZNSt3__16__treeIP6CDBondNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f88dc	sub	x0, x29, #0xc0
00000000000f88e0	bl	0x5746f0 ; symbol stub for: __ZN5ccSetD1Ev
00000000000f88e4	mov	x0, x20
00000000000f88e8	cmp	w19, #0x1
00000000000f88ec	b.ne	0xf88fc
00000000000f88f0	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
00000000000f88f4	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
00000000000f88f8	b	0xf8858
00000000000f88fc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LegacySequenceCleaner::AdjustOverlaps(CDObjectSet<CDObject>, CDObjectSet<CDObject>, std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>>, CDObjectSet<CDBond>) const`

- **符号原名**：`__ZNK21LegacySequenceCleaner14AdjustOverlapsE11CDObjectSetI8CDObjectES2_NSt3__16vectorIP6CDAtomNS3_9allocatorIS6_EEEES0_I6CDBondE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：198 行

```asm
00000000000f4724	stp	d13, d12, [sp, #-0x80]!
00000000000f4728	stp	d11, d10, [sp, #0x10]
00000000000f472c	stp	d9, d8, [sp, #0x20]
00000000000f4730	stp	x28, x27, [sp, #0x30]
00000000000f4734	stp	x24, x23, [sp, #0x40]
00000000000f4738	stp	x22, x21, [sp, #0x50]
00000000000f473c	stp	x20, x19, [sp, #0x60]
00000000000f4740	stp	x29, x30, [sp, #0x70]
00000000000f4744	add	x29, sp, #0x70
00000000000f4748	sub	sp, sp, #0x330
00000000000f474c	ldr	x8, [x2, #0x10]
00000000000f4750	cmp	x8, #0x4
00000000000f4754	b.lo	0xf49d0
00000000000f4758	mov	x20, x4
00000000000f475c	mov	x21, x3
00000000000f4760	mov	x23, x2
00000000000f4764	mov	x22, x1
00000000000f4768	ldr	x8, [x1]
00000000000f476c	ldr	x0, [x8, #0x20]
00000000000f4770	ldr	x8, [x0, #0x70]
00000000000f4774	ldr	x19, [x8, #0x8]
00000000000f4778	bl	__ZNK8CDObject11GetFragmentEv
00000000000f477c	add	x24, x0, #0x480
00000000000f4780	ldrb	w8, [x0, #0x488]
00000000000f4784	cbnz	w8, 0xf4790
00000000000f4788	mov	x0, x24
00000000000f478c	bl	__ZNK9LazyValueIdE11RecalculateEv
00000000000f4790	ldr	d0, [x24]
00000000000f4794	fmov	d1, #0.50000000
00000000000f4798	fmul	d0, d0, d1
00000000000f479c	str	q0, [sp]
00000000000f47a0	add	x8, sp, #0x30
00000000000f47a4	mov	x0, x22
00000000000f47a8	mov	w1, #0x0
00000000000f47ac	bl	0x574b28 ; symbol stub for: __ZNK11CDObjectSetI8CDObjectE7GetRectEb
00000000000f47b0	ldr	q0, [sp]
00000000000f47b4	dup.2d	v2, v0[0]
00000000000f47b8	str	q2, [sp]
00000000000f47bc	ldp	q0, q1, [sp, #0x30]
00000000000f47c0	fsub.2d	v0, v0, v2
00000000000f47c4	fadd.2d	v1, v2, v1
00000000000f47c8	stp	q0, q1, [x29, #-0x90]
00000000000f47cc	add	x8, sp, #0x30
00000000000f47d0	mov	x0, x23
00000000000f47d4	mov	w1, #0x0
00000000000f47d8	bl	0x574b28 ; symbol stub for: __ZNK11CDObjectSetI8CDObjectE7GetRectEb
00000000000f47dc	ldp	q0, q1, [sp, #0x30]
00000000000f47e0	ldr	q2, [sp]
00000000000f47e4	fsub.2d	v0, v0, v2
00000000000f47e8	fadd.2d	v1, v2, v1
00000000000f47ec	stp	q0, q1, [x29, #-0xb0]
00000000000f47f0	sub	x0, x29, #0x90
00000000000f47f4	sub	x1, x29, #0xb0
00000000000f47f8	bl	__ZNK2cs12RectTemplateIdE8OverlapsERKS1_
00000000000f47fc	cbz	w0, 0xf49d0
00000000000f4800	sub	x23, x29, #0xc8
00000000000f4804	sub	x8, x29, #0xc8
00000000000f4808	mov	x1, x22
00000000000f480c	mov	x2, x21
00000000000f4810	mov	x3, x20
00000000000f4814	bl	__ZNK21LegacySequenceCleaner13GetSideChainsER11CDObjectSetI8CDObjectERNSt3__16vectorIP6CDAtomNS4_9allocatorIS7_EEEERS0_I6CDBondE
00000000000f4818	ldp	x20, x8, [x29, #-0xc8]
00000000000f481c	cmp	x20, x8
00000000000f4820	b.eq	0xf499c
00000000000f4824	add	x8, sp, #0x30
00000000000f4828	add	x21, x8, #0x238
00000000000f482c	adrp	x8, 1172 ; 0x588000
00000000000f4830	ldr	d8, [x8, #0x3a0]
00000000000f4834	adrp	x22, 1419 ; 0x67f000
00000000000f4838	add	x22, x22, #0x120
00000000000f483c	add	x24, x22, #0x10
00000000000f4840	add	x8, sp, #0x30
00000000000f4844	mov	x0, x20
00000000000f4848	mov	w1, #0x0
00000000000f484c	bl	0x574b28 ; symbol stub for: __ZNK11CDObjectSetI8CDObjectE7GetRectEb
00000000000f4850	ldp	q0, q1, [sp, #0x30]
00000000000f4854	ldr	q2, [sp]
00000000000f4858	fsub.2d	v0, v0, v2
00000000000f485c	fadd.2d	v1, v2, v1
00000000000f4860	stp	q0, q1, [x29, #-0xf0]
00000000000f4864	sub	x0, x29, #0xf0
00000000000f4868	sub	x1, x29, #0xb0
00000000000f486c	bl	__ZNK2cs12RectTemplateIdE8OverlapsERKS1_
00000000000f4870	cbz	w0, 0xf498c
00000000000f4874	ldp	q0, q1, [x29, #-0xf0]
00000000000f4878	stp	q0, q1, [sp, #0x290]
00000000000f487c	add	x0, sp, #0x290
00000000000f4880	sub	x1, x29, #0xf0
00000000000f4884	sub	x2, x29, #0xb0
00000000000f4888	bl	__ZN2cs12RectTemplateIdE12IntersectionERKS1_S3_
00000000000f488c	ldr	d9, [sp, #0x2a0]
00000000000f4890	ldr	d10, [sp, #0x2a8]
00000000000f4894	ldr	d12, [sp, #0x290]
00000000000f4898	ldr	d11, [sp, #0x298]
00000000000f489c	mov	x0, x19
00000000000f48a0	bl	__ZN12DocumentBase11GetMainPageEv
00000000000f48a4	mov	x1, x0
00000000000f48a8	add	x0, sp, #0x30
00000000000f48ac	mov	x2, x20
00000000000f48b0	mov	w3, #0x0
00000000000f48b4	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
00000000000f48b8	add	x0, sp, #0x30
00000000000f48bc	bl	__ZNK11CdSelection12IsContiguousEv
00000000000f48c0	tbz	w0, #0x0, 0xf49a4
00000000000f48c4	add	x0, sp, #0x30
00000000000f48c8	mov	w1, #0xf1
00000000000f48cc	bl	__Z4FlipRK11CdSelectionj
00000000000f48d0	add	x8, sp, #0x10
00000000000f48d4	mov	x0, x20
00000000000f48d8	mov	w1, #0x0
00000000000f48dc	bl	0x574b28 ; symbol stub for: __ZNK11CDObjectSetI8CDObjectE7GetRectEb
00000000000f48e0	ldp	q0, q1, [sp, #0x10]
00000000000f48e4	ldr	q2, [sp]
00000000000f48e8	fsub.2d	v0, v0, v2
00000000000f48ec	fadd.2d	v1, v2, v1
00000000000f48f0	stp	q0, q1, [sp, #0x10]
00000000000f48f4	ldp	q1, q0, [sp, #0x10]
00000000000f48f8	stp	q1, q0, [x29, #-0xf0]
00000000000f48fc	ldp	q0, q1, [x29, #-0xf0]
00000000000f4900	stp	q0, q1, [sp, #0x10]
00000000000f4904	add	x0, sp, #0x10
00000000000f4908	sub	x1, x29, #0xf0
00000000000f490c	sub	x2, x29, #0xb0
00000000000f4910	bl	__ZN2cs12RectTemplateIdE12IntersectionERKS1_S3_
00000000000f4914	ldr	d0, [sp, #0x28]
00000000000f4918	ldr	d1, [sp, #0x18]
00000000000f491c	fsub	d0, d0, d1
00000000000f4920	fneg	d1, d0
00000000000f4924	fcmp	d0, #0.0
00000000000f4928	fcsel	d1, d1, d0, mi
00000000000f492c	fcmp	d1, d8
00000000000f4930	b.ls	0xf4974
00000000000f4934	fsub	d1, d9, d12
00000000000f4938	fsub	d2, d10, d11
00000000000f493c	fmul	d1, d1, d2
00000000000f4940	ldr	d2, [sp, #0x20]
00000000000f4944	ldr	d3, [sp, #0x10]
00000000000f4948	fsub	d2, d2, d3
00000000000f494c	fneg	d3, d2
00000000000f4950	fcmp	d2, #0.0
00000000000f4954	fcsel	d3, d3, d2, mi
00000000000f4958	fmul	d0, d0, d2
00000000000f495c	fcmp	d3, d8
00000000000f4960	fccmp	d0, d1, #0x4, hi
00000000000f4964	b.le	0xf4974
00000000000f4968	add	x0, sp, #0x30
00000000000f496c	mov	w1, #0xf1
00000000000f4970	bl	__Z4FlipRK11CdSelectionj
00000000000f4974	str	x24, [sp, #0x30]
00000000000f4978	ldr	x1, [sp, #0x270]
00000000000f497c	mov	x0, x21
00000000000f4980	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f4984	add	x0, sp, #0x30
00000000000f4988	bl	__ZN11CdSelectionD2Ev
00000000000f498c	add	x20, x20, #0x18
00000000000f4990	ldur	x8, [x29, #-0xc0]
00000000000f4994	cmp	x20, x8
00000000000f4998	b.ne	0xf4840
00000000000f499c	str	x23, [sp, #0x30]
00000000000f49a0	b	0xf49c8
00000000000f49a4	add	x8, x22, #0x10
00000000000f49a8	str	x8, [sp, #0x30]
00000000000f49ac	ldr	x1, [sp, #0x270]
00000000000f49b0	mov	x0, x21
00000000000f49b4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f49b8	add	x0, sp, #0x30
00000000000f49bc	bl	__ZN11CdSelectionD2Ev
00000000000f49c0	sub	x8, x29, #0xc8
00000000000f49c4	str	x8, [sp, #0x30]
00000000000f49c8	add	x0, sp, #0x30
00000000000f49cc	bl	__ZNSt3__16vectorI11CDObjectSetI8CDObjectENS_9allocatorIS3_EEE16__destroy_vectorclB8ue170006Ev
00000000000f49d0	add	sp, sp, #0x330
00000000000f49d4	ldp	x29, x30, [sp, #0x70]
00000000000f49d8	ldp	x20, x19, [sp, #0x60]
00000000000f49dc	ldp	x22, x21, [sp, #0x50]
00000000000f49e0	ldp	x24, x23, [sp, #0x40]
00000000000f49e4	ldp	x28, x27, [sp, #0x30]
00000000000f49e8	ldp	d9, d8, [sp, #0x20]
00000000000f49ec	ldp	d11, d10, [sp, #0x10]
00000000000f49f0	ldp	d13, d12, [sp], #0x80
00000000000f49f4	ret
00000000000f49f8	b	0xf4a08
00000000000f49fc	b	0xf4a08
00000000000f4a00	b	0xf4a08
00000000000f4a04	b	0xf4a20
00000000000f4a08	mov	x19, x0
00000000000f4a0c	add	x0, sp, #0x30
00000000000f4a10	bl	__ZN14CdSetSelectionD1Ev
00000000000f4a14	b	0xf4a24
00000000000f4a18	b	0xf4a20
00000000000f4a1c	b	0xf4a20
00000000000f4a20	mov	x19, x0
00000000000f4a24	sub	x8, x29, #0xc8
00000000000f4a28	str	x8, [sp, #0x30]
00000000000f4a2c	add	x0, sp, #0x30
00000000000f4a30	bl	__ZNSt3__16vectorI11CDObjectSetI8CDObjectENS_9allocatorIS3_EEE16__destroy_vectorclB8ue170006Ev
00000000000f4a34	mov	x0, x19
00000000000f4a38	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LegacySequenceCleaner::CleanupTerminiAndSidechains(std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>> const&) const`

- **符号原名**：`__ZNK21LegacySequenceCleaner27CleanupTerminiAndSidechainsERKNSt3__16vectorIP6CDAtomNS0_9allocatorIS3_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：195 行

```asm
00000000000f39cc	sub	sp, sp, #0xd0
00000000000f39d0	stp	x26, x25, [sp, #0x80]
00000000000f39d4	stp	x24, x23, [sp, #0x90]
00000000000f39d8	stp	x22, x21, [sp, #0xa0]
00000000000f39dc	stp	x20, x19, [sp, #0xb0]
00000000000f39e0	stp	x29, x30, [sp, #0xc0]
00000000000f39e4	add	x29, sp, #0xc0
00000000000f39e8	stp	xzr, xzr, [sp, #0x38]
00000000000f39ec	str	xzr, [sp, #0x48]
00000000000f39f0	add	x8, sp, #0x20
00000000000f39f4	add	x22, x8, #0x8
00000000000f39f8	stp	xzr, xzr, [sp, #0x28]
00000000000f39fc	str	x22, [sp, #0x20]
00000000000f3a00	ldp	x8, x9, [x1]
00000000000f3a04	cmp	x8, x9
00000000000f3a08	b.eq	0xf3c14
00000000000f3a0c	mov	x19, x1
00000000000f3a10	ldr	x1, [x8]
00000000000f3a14	sub	x8, x29, #0x58
00000000000f3a18	mov	x0, x19
00000000000f3a1c	bl	__ZN14SequenceHelper31GetObjectsInResidueAndShrubberyERKNSt3__16vectorIP6CDAtomNS0_9allocatorIS3_EEEERS2_
00000000000f3a20	sub	x1, x29, #0x58
00000000000f3a24	add	x2, sp, #0x20
00000000000f3a28	add	x3, sp, #0x38
00000000000f3a2c	mov	x0, x19
00000000000f3a30	bl	__ZN14SequenceHelper29GetBackboneAtomsWithinResidueERKNSt3__16vectorIP6CDAtomNS0_9allocatorIS3_EEEERK11CDObjectSetI8CDObjectERS9_IS2_ERS6_
00000000000f3a34	sub	x0, x29, #0x58
00000000000f3a38	add	x1, sp, #0x20
00000000000f3a3c	bl	__ZN12_GLOBAL__N_119AdjustTerminalAtomsERK11CDObjectSetI8CDObjectERKS0_I6CDAtomE
00000000000f3a40	ldr	x1, [sp, #0x28]
00000000000f3a44	add	x0, sp, #0x20
00000000000f3a48	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f3a4c	stp	xzr, xzr, [sp, #0x28]
00000000000f3a50	str	x22, [sp, #0x20]
00000000000f3a54	ldr	x8, [sp, #0x38]
00000000000f3a58	str	x8, [sp, #0x40]
00000000000f3a5c	ldr	x8, [x19, #0x8]
00000000000f3a60	ldur	x1, [x8, #-0x8]
00000000000f3a64	add	x20, sp, #0x50
00000000000f3a68	add	x8, sp, #0x50
00000000000f3a6c	mov	x0, x19
00000000000f3a70	bl	__ZN14SequenceHelper31GetObjectsInResidueAndShrubberyERKNSt3__16vectorIP6CDAtomNS0_9allocatorIS3_EEEERS2_
00000000000f3a74	ldr	x1, [sp, #0x50]
00000000000f3a78	add	x2, x20, #0x8
00000000000f3a7c	sub	x0, x29, #0x58
00000000000f3a80	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
00000000000f3a84	ldr	x1, [sp, #0x58]
00000000000f3a88	add	x0, sp, #0x50
00000000000f3a8c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f3a90	sub	x1, x29, #0x58
00000000000f3a94	add	x2, sp, #0x20
00000000000f3a98	add	x3, sp, #0x38
00000000000f3a9c	mov	x0, x19
00000000000f3aa0	bl	__ZN14SequenceHelper29GetBackboneAtomsWithinResidueERKNSt3__16vectorIP6CDAtomNS0_9allocatorIS3_EEEERK11CDObjectSetI8CDObjectERS9_IS2_ERS6_
00000000000f3aa4	sub	x0, x29, #0x58
00000000000f3aa8	add	x1, sp, #0x20
00000000000f3aac	bl	__ZN12_GLOBAL__N_119AdjustTerminalAtomsERK11CDObjectSetI8CDObjectERKS0_I6CDAtomE
00000000000f3ab0	ldur	x1, [x29, #-0x50]
00000000000f3ab4	sub	x20, x29, #0x58
00000000000f3ab8	sub	x0, x29, #0x58
00000000000f3abc	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f3ac0	ldp	x23, x8, [x19]
00000000000f3ac4	cmp	x23, x8
00000000000f3ac8	b.eq	0xf3c14
00000000000f3acc	add	x24, x20, #0x8
00000000000f3ad0	add	x8, sp, #0x50
00000000000f3ad4	add	x25, x8, #0x8
00000000000f3ad8	ldr	x20, [x23]
00000000000f3adc	ldr	x1, [sp, #0x28]
00000000000f3ae0	add	x0, sp, #0x20
00000000000f3ae4	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f3ae8	stp	xzr, xzr, [sp, #0x28]
00000000000f3aec	str	x22, [sp, #0x20]
00000000000f3af0	ldr	x8, [sp, #0x38]
00000000000f3af4	str	x8, [sp, #0x40]
00000000000f3af8	add	x8, sp, #0x8
00000000000f3afc	mov	x0, x19
00000000000f3b00	mov	x1, x20
00000000000f3b04	bl	__ZN14SequenceHelper31GetObjectsInResidueAndShrubberyERKNSt3__16vectorIP6CDAtomNS0_9allocatorIS3_EEEERS2_
00000000000f3b08	add	x1, sp, #0x8
00000000000f3b0c	add	x2, sp, #0x20
00000000000f3b10	add	x3, sp, #0x38
00000000000f3b14	mov	x0, x19
00000000000f3b18	bl	__ZN14SequenceHelper29GetBackboneAtomsWithinResidueERKNSt3__16vectorIP6CDAtomNS0_9allocatorIS3_EEEERK11CDObjectSetI8CDObjectERS9_IS2_ERS6_
00000000000f3b1c	ldp	x9, x8, [sp, #0x38]
00000000000f3b20	sub	x8, x8, x9
00000000000f3b24	asr	x8, x8, #3
00000000000f3b28	ldr	x9, [sp, #0x30]
00000000000f3b2c	cmp	x9, #0x3
00000000000f3b30	ccmp	x8, x9, #0x0, hs
00000000000f3b34	b.eq	0xf3bcc
00000000000f3b38	stp	xzr, xzr, [x24]
00000000000f3b3c	stur	x24, [x29, #-0x58]
00000000000f3b40	stp	xzr, xzr, [x25]
00000000000f3b44	str	x25, [sp, #0x50]
00000000000f3b48	mov	x0, x20
00000000000f3b4c	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000000f3b50	mov	x21, x0
00000000000f3b54	cbz	x0, 0xf3b74
00000000000f3b58	add	x0, sp, #0x50
00000000000f3b5c	add	x1, sp, #0x8
00000000000f3b60	bl	0x57367c ; symbol stub for: __ZN11CDObjectSetI8CDObjectE5UnionERKS1_
00000000000f3b64	add	x1, x21, #0x10
00000000000f3b68	add	x0, sp, #0x50
00000000000f3b6c	bl	0x573688 ; symbol stub for: __ZN11CDObjectSetI8CDObjectE8SubtractERKS1_
00000000000f3b70	b	0xf3b98
00000000000f3b74	mov	x0, x20
00000000000f3b78	bl	__ZNK6CDAtom9IsResidueEv
00000000000f3b7c	cbz	w0, 0xf3b98
00000000000f3b80	add	x0, sp, #0x50
00000000000f3b84	add	x1, sp, #0x8
00000000000f3b88	bl	0x57367c ; symbol stub for: __ZN11CDObjectSetI8CDObjectE5UnionERKS1_
00000000000f3b8c	add	x0, sp, #0x50
00000000000f3b90	mov	x1, x20
00000000000f3b94	bl	__ZN5CDSetI8CDObject16CDInstanceIDLessIS0_EE6removeEPS0_
00000000000f3b98	ldr	x8, [sp, #0x60]
00000000000f3b9c	cbz	x8, 0xf3ba8
00000000000f3ba0	add	x0, sp, #0x50
00000000000f3ba4	bl	__ZN12_GLOBAL__N_125TransformSidechainObjectsERK11CDObjectSetI8CDObjectE
00000000000f3ba8	ldr	x1, [sp, #0x58]
00000000000f3bac	add	x0, sp, #0x50
00000000000f3bb0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f3bb4	ldur	x1, [x29, #-0x50]
00000000000f3bb8	sub	x0, x29, #0x58
00000000000f3bbc	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f3bc0	ldp	x9, x8, [sp, #0x38]
00000000000f3bc4	sub	x8, x8, x9
00000000000f3bc8	asr	x8, x8, #3
00000000000f3bcc	ldp	x10, x9, [x19]
00000000000f3bd0	sub	x10, x9, x10
00000000000f3bd4	cmp	x8, x10, asr #3
00000000000f3bd8	b.eq	0xf3c08
00000000000f3bdc	sub	x9, x9, x23
00000000000f3be0	cmp	x8, x9, asr #3
00000000000f3be4	b.hi	0xf3c08
00000000000f3be8	add	x23, x23, x8, lsl #3
00000000000f3bec	ldr	x1, [sp, #0x10]
00000000000f3bf0	add	x0, sp, #0x8
00000000000f3bf4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f3bf8	ldr	x8, [x19, #0x8]
00000000000f3bfc	cmp	x23, x8
00000000000f3c00	b.ne	0xf3ad8
00000000000f3c04	b	0xf3c14
00000000000f3c08	ldr	x1, [sp, #0x10]
00000000000f3c0c	add	x0, sp, #0x8
00000000000f3c10	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f3c14	ldr	x1, [sp, #0x28]
00000000000f3c18	add	x0, sp, #0x20
00000000000f3c1c	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f3c20	ldr	x0, [sp, #0x38]
00000000000f3c24	cbz	x0, 0xf3c30
00000000000f3c28	str	x0, [sp, #0x40]
00000000000f3c2c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000f3c30	ldp	x29, x30, [sp, #0xc0]
00000000000f3c34	ldp	x20, x19, [sp, #0xb0]
00000000000f3c38	ldp	x22, x21, [sp, #0xa0]
00000000000f3c3c	ldp	x24, x23, [sp, #0x90]
00000000000f3c40	ldp	x26, x25, [sp, #0x80]
00000000000f3c44	add	sp, sp, #0xd0
00000000000f3c48	ret
00000000000f3c4c	mov	x19, x0
00000000000f3c50	ldr	x1, [sp, #0x58]
00000000000f3c54	add	x0, sp, #0x50
00000000000f3c58	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f3c5c	b	0xf3c6c
00000000000f3c60	b	0xf3c68
00000000000f3c64	b	0xf3c84
00000000000f3c68	mov	x19, x0
00000000000f3c6c	ldur	x1, [x29, #-0x50]
00000000000f3c70	sub	x0, x29, #0x58
00000000000f3c74	b	0xf3cb0
00000000000f3c78	b	0xf3c8c
00000000000f3c7c	mov	x19, x0
00000000000f3c80	b	0xf3ca8
00000000000f3c84	mov	x19, x0
00000000000f3c88	b	0xf3cb4
00000000000f3c8c	mov	x19, x0
00000000000f3c90	ldr	x1, [sp, #0x58]
00000000000f3c94	add	x0, sp, #0x50
00000000000f3c98	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f3c9c	ldur	x1, [x29, #-0x50]
00000000000f3ca0	sub	x0, x29, #0x58
00000000000f3ca4	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f3ca8	ldr	x1, [sp, #0x10]
00000000000f3cac	add	x0, sp, #0x8
00000000000f3cb0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f3cb4	ldr	x1, [sp, #0x28]
00000000000f3cb8	add	x0, sp, #0x20
00000000000f3cbc	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f3cc0	ldr	x0, [sp, #0x38]
00000000000f3cc4	cbz	x0, 0xf3cd0
00000000000f3cc8	str	x0, [sp, #0x40]
00000000000f3ccc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000f3cd0	mov	x0, x19
00000000000f3cd4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LegacySequenceCleaner::UnlabelExplicitCarbons(CDObjectSet<CDObject> const&, DerivedAtomBondTable const&, ccMolecule const*) const`

- **符号原名**：`__ZNK21LegacySequenceCleaner22UnlabelExplicitCarbonsERK11CDObjectSetI8CDObjectERK20DerivedAtomBondTablePK10ccMolecule`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：166 行

```asm
00000000000f8344	sub	sp, sp, #0xb0
00000000000f8348	stp	x28, x27, [sp, #0x50]
00000000000f834c	stp	x26, x25, [sp, #0x60]
00000000000f8350	stp	x24, x23, [sp, #0x70]
00000000000f8354	stp	x22, x21, [sp, #0x80]
00000000000f8358	stp	x20, x19, [sp, #0x90]
00000000000f835c	stp	x29, x30, [sp, #0xa0]
00000000000f8360	add	x29, sp, #0xa0
00000000000f8364	mov	x19, x3
00000000000f8368	mov	x20, x2
00000000000f836c	add	x8, sp, #0x38
00000000000f8370	stp	xzr, xzr, [sp, #0x40]
00000000000f8374	add	x24, x8, #0x8
00000000000f8378	str	x24, [sp, #0x38]
00000000000f837c	add	x0, sp, #0x38
00000000000f8380	bl	__ZN11CDObjectSetI6CDAtomE5UnionERKS_I8CDObjectE
00000000000f8384	stp	xzr, xzr, [sp, #0x20]
00000000000f8388	str	xzr, [sp, #0x30]
00000000000f838c	ldr	x27, [sp, #0x38]
00000000000f8390	cmp	x27, x24
00000000000f8394	b.eq	0xf8548
00000000000f8398	add	x20, x20, #0x30
00000000000f839c	add	x8, sp, #0x20
00000000000f83a0	add	x21, x8, #0x10
00000000000f83a4	mov	x25, #0x7ffffffffffffff8
00000000000f83a8	mov	x26, #0x1fffffffffffffff
00000000000f83ac	ldr	x22, [x27, #0x20]
00000000000f83b0	mov	x0, x22
00000000000f83b4	bl	__ZNK6CDAtom9IsLabeledEv
00000000000f83b8	cbz	w0, 0xf84b0
00000000000f83bc	ldr	x8, [x22, #0xf8]
00000000000f83c0	ldr	x0, [x8, #0x1b0]
00000000000f83c4	cbz	x0, 0xf84b0
00000000000f83c8	ldr	x8, [x0]
00000000000f83cc	ldr	x8, [x8, #0x20]
00000000000f83d0	blr	x8
00000000000f83d4	cmp	w0, #0x1
00000000000f83d8	b.ne	0xf84b0
00000000000f83dc	mov	x0, x20
00000000000f83e0	mov	x1, x22
00000000000f83e4	bl	0x574f18 ; symbol stub for: __ZNK20DerivedAtomBondTable20GraphObjectTwoWayMapIPK6CDAtomEixES3_
00000000000f83e8	mov	x1, x0
00000000000f83ec	ldr	x8, [x19]
00000000000f83f0	ldr	x8, [x8, #0x198]
00000000000f83f4	mov	x0, x19
00000000000f83f8	blr	x8
00000000000f83fc	mov	x23, x0
00000000000f8400	bl	0x5751e8 ; symbol stub for: __ZNK6ccAtom8IsSimpleEv
00000000000f8404	cbz	w0, 0xf84b0
00000000000f8408	ldr	w8, [x23, #0x14]
00000000000f840c	cmp	w8, #0x6
00000000000f8410	b.ne	0xf84b0
00000000000f8414	ldp	x8, x9, [sp, #0x28]
00000000000f8418	cmp	x8, x9
00000000000f841c	b.eq	0xf842c
00000000000f8420	str	x22, [x8], #0x8
00000000000f8424	str	x8, [sp, #0x28]
00000000000f8428	b	0xf84b0
00000000000f842c	ldr	x9, [sp, #0x20]
00000000000f8430	sub	x8, x8, x9
00000000000f8434	asr	x23, x8, #3
00000000000f8438	add	x9, x23, #0x1
00000000000f843c	lsr	x10, x9, #61
00000000000f8440	cbnz	x10, 0xf8574
00000000000f8444	asr	x10, x8, #2
00000000000f8448	cmp	x10, x9
00000000000f844c	csel	x9, x10, x9, hi
00000000000f8450	cmp	x8, x25
00000000000f8454	csel	x1, x9, x26, lo
00000000000f8458	cbz	x1, 0xf8468
00000000000f845c	mov	x0, x21
00000000000f8460	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP6CDAtomEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000000f8464	b	0xf846c
00000000000f8468	mov	x0, #0x0
00000000000f846c	add	x9, x0, x23, lsl #3
00000000000f8470	mov	x10, x9
00000000000f8474	str	x22, [x10], #0x8
00000000000f8478	ldp	x11, x8, [sp, #0x20]
00000000000f847c	cmp	x8, x11
00000000000f8480	b.eq	0xf8498
00000000000f8484	ldr	x12, [x8, #-0x8]!
00000000000f8488	str	x12, [x9, #-0x8]!
00000000000f848c	cmp	x8, x11
00000000000f8490	b.ne	0xf8484
00000000000f8494	ldr	x8, [sp, #0x20]
00000000000f8498	add	x11, x0, x1, lsl #3
00000000000f849c	stp	x9, x10, [sp, #0x20]
00000000000f84a0	str	x11, [sp, #0x30]
00000000000f84a4	cbz	x8, 0xf84b0
00000000000f84a8	mov	x0, x8
00000000000f84ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000f84b0	ldr	x9, [x27, #0x8]
00000000000f84b4	cbz	x9, 0xf84c8
00000000000f84b8	mov	x8, x9
00000000000f84bc	ldr	x9, [x9]
00000000000f84c0	cbnz	x9, 0xf84b8
00000000000f84c4	b	0xf84dc
00000000000f84c8	ldr	x8, [x27, #0x10]
00000000000f84cc	ldr	x9, [x8]
00000000000f84d0	cmp	x9, x27
00000000000f84d4	mov	x27, x8
00000000000f84d8	b.ne	0xf84c8
00000000000f84dc	mov	x27, x8
00000000000f84e0	cmp	x8, x24
00000000000f84e4	b.ne	0xf83ac
00000000000f84e8	ldp	x21, x0, [sp, #0x20]
00000000000f84ec	cmp	x21, x0
00000000000f84f0	b.eq	0xf853c
00000000000f84f4	adrp	x19, 1308 ; 0x614000
00000000000f84f8	add	x19, x19, #0xcff ; literal pool for: ""
00000000000f84fc	ldr	x20, [x21]
00000000000f8500	add	x0, sp, #0x8
00000000000f8504	mov	x1, x19
00000000000f8508	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000f850c	add	x1, sp, #0x8
00000000000f8510	mov	x0, x20
00000000000f8514	bl	__Z19Hotkey_SetAtomLabelP6CDAtomRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000000f8518	ldrsb	w8, [sp, #0x1f]
00000000000f851c	tbz	w8, #0x1f, 0xf8528
00000000000f8520	ldr	x0, [sp, #0x8]
00000000000f8524	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000f8528	add	x21, x21, #0x8
00000000000f852c	ldr	x8, [sp, #0x28]
00000000000f8530	cmp	x21, x8
00000000000f8534	b.ne	0xf84fc
00000000000f8538	ldr	x0, [sp, #0x20]
00000000000f853c	cbz	x0, 0xf8548
00000000000f8540	str	x0, [sp, #0x28]
00000000000f8544	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000f8548	ldr	x1, [sp, #0x40]
00000000000f854c	add	x0, sp, #0x38
00000000000f8550	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f8554	ldp	x29, x30, [sp, #0xa0]
00000000000f8558	ldp	x20, x19, [sp, #0x90]
00000000000f855c	ldp	x22, x21, [sp, #0x80]
00000000000f8560	ldp	x24, x23, [sp, #0x70]
00000000000f8564	ldp	x26, x25, [sp, #0x60]
00000000000f8568	ldp	x28, x27, [sp, #0x50]
00000000000f856c	add	sp, sp, #0xb0
00000000000f8570	ret
00000000000f8574	add	x0, sp, #0x20
00000000000f8578	bl	__ZNKSt3__16vectorIP6CDAtomNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
00000000000f857c	brk	#0x1
00000000000f8580	b	0xf85b4
00000000000f8584	mov	x19, x0
00000000000f8588	b	0xf85c8
00000000000f858c	b	0xf85b4
00000000000f8590	b	0xf85b4
00000000000f8594	b	0xf85b4
00000000000f8598	b	0xf85b4
00000000000f859c	mov	x19, x0
00000000000f85a0	ldrsb	w8, [sp, #0x1f]
00000000000f85a4	tbz	w8, #0x1f, 0xf85b8
00000000000f85a8	ldr	x0, [sp, #0x8]
00000000000f85ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000f85b0	b	0xf85b8
00000000000f85b4	mov	x19, x0
00000000000f85b8	ldr	x0, [sp, #0x20]
00000000000f85bc	cbz	x0, 0xf85c8
00000000000f85c0	str	x0, [sp, #0x28]
00000000000f85c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000f85c8	ldr	x1, [sp, #0x40]
00000000000f85cc	add	x0, sp, #0x38
00000000000f85d0	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f85d4	mov	x0, x19
00000000000f85d8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LegacySequenceCleaner::AlignResiduesAlongBackbone(std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>> const&) const`

- **符号原名**：`__ZNK21LegacySequenceCleaner26AlignResiduesAlongBackboneERKNSt3__16vectorIP6CDAtomNS0_9allocatorIS3_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：149 行

```asm
00000000000f7878	sub	sp, sp, #0xe0
00000000000f787c	stp	d9, d8, [sp, #0x80]
00000000000f7880	stp	x26, x25, [sp, #0x90]
00000000000f7884	stp	x24, x23, [sp, #0xa0]
00000000000f7888	stp	x22, x21, [sp, #0xb0]
00000000000f788c	stp	x20, x19, [sp, #0xc0]
00000000000f7890	stp	x29, x30, [sp, #0xd0]
00000000000f7894	add	x29, sp, #0xd0
00000000000f7898	mov	x19, x1
00000000000f789c	mov	x1, #0x0
00000000000f78a0	add	x8, sp, #0x68
00000000000f78a4	add	x8, x8, #0x8
00000000000f78a8	stp	xzr, xzr, [sp, #0x70]
00000000000f78ac	str	x8, [sp, #0x68]
00000000000f78b0	ldp	x8, x9, [x19]
00000000000f78b4	sub	x9, x9, x8
00000000000f78b8	cmp	x9, #0x8
00000000000f78bc	b.eq	0xf7a44
00000000000f78c0	mov	x22, #0x0
00000000000f78c4	mov	x23, #0x0
00000000000f78c8	add	x9, sp, #0x50
00000000000f78cc	add	x24, x9, #0x8
00000000000f78d0	add	x9, sp, #0x38
00000000000f78d4	add	x25, x9, #0x8
00000000000f78d8	add	x9, sp, #0x20
00000000000f78dc	adrp	x10, 1171 ; 0x58a000
00000000000f78e0	ldr	d8, [x10, #0xdb8]
00000000000f78e4	add	x26, x9, #0x8
00000000000f78e8	add	x8, x8, x23, lsl #3
00000000000f78ec	ldp	x20, x21, [x8]
00000000000f78f0	ldr	x8, [x20]
00000000000f78f4	ldr	x9, [x8, #0x1f8]
00000000000f78f8	add	x8, sp, #0x50
00000000000f78fc	mov	x0, x20
00000000000f7900	blr	x9
00000000000f7904	ldr	d9, [sp, #0x58]
00000000000f7908	ldr	x8, [x21]
00000000000f790c	ldr	x9, [x8, #0x1f8]
00000000000f7910	add	x8, sp, #0x50
00000000000f7914	mov	x0, x21
00000000000f7918	blr	x9
00000000000f791c	ldr	d0, [sp, #0x58]
00000000000f7920	fabd	d0, d9, d0
00000000000f7924	fcmp	d0, d8
00000000000f7928	b.le	0xf7a0c
00000000000f792c	stp	xzr, xzr, [x24]
00000000000f7930	str	x24, [sp, #0x50]
00000000000f7934	add	x1, sp, #0x50
00000000000f7938	add	x2, sp, #0x68
00000000000f793c	mov	x0, x20
00000000000f7940	mov	x3, #0x0
00000000000f7944	mov	w4, #0x1
00000000000f7948	bl	__ZNK6CDAtom19GetAtomsConnectedToEP11CDObjectSetIS_EPKS1_PKS0_I6CDBondEb
00000000000f794c	cbz	x22, 0xf79b0
00000000000f7950	stp	xzr, xzr, [x25]
00000000000f7954	str	x25, [sp, #0x38]
00000000000f7958	stp	xzr, xzr, [x26]
00000000000f795c	str	x26, [sp, #0x20]
00000000000f7960	str	x20, [sp, #0x8]
00000000000f7964	add	x0, sp, #0x20
00000000000f7968	add	x1, sp, #0x8
00000000000f796c	add	x2, sp, #0x8
00000000000f7970	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000f7974	add	x1, sp, #0x38
00000000000f7978	add	x2, sp, #0x20
00000000000f797c	mov	x0, x22
00000000000f7980	mov	x3, #0x0
00000000000f7984	mov	w4, #0x1
00000000000f7988	bl	__ZNK6CDAtom19GetAtomsConnectedToEP11CDObjectSetIS_EPKS1_PKS0_I6CDBondEb
00000000000f798c	add	x0, sp, #0x50
00000000000f7990	add	x1, sp, #0x38
00000000000f7994	bl	__ZN5CDSetI6CDAtom16CDInstanceIDLessIS0_EE8SubtractERKS3_
00000000000f7998	ldr	x1, [sp, #0x28]
00000000000f799c	add	x0, sp, #0x20
00000000000f79a0	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f79a4	ldr	x1, [sp, #0x40]
00000000000f79a8	add	x0, sp, #0x38
00000000000f79ac	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f79b0	ldr	x8, [x20]
00000000000f79b4	ldr	x9, [x8, #0x1f8]
00000000000f79b8	add	x8, sp, #0x38
00000000000f79bc	mov	x0, x20
00000000000f79c0	blr	x9
00000000000f79c4	ldr	x8, [x21]
00000000000f79c8	ldr	x9, [x8, #0x1f8]
00000000000f79cc	add	x8, sp, #0x20
00000000000f79d0	mov	x0, x21
00000000000f79d4	blr	x9
00000000000f79d8	ldr	x8, [x20]
00000000000f79dc	ldr	x9, [x8, #0x1f8]
00000000000f79e0	add	x8, sp, #0x8
00000000000f79e4	mov	x0, x20
00000000000f79e8	blr	x9
00000000000f79ec	add	x1, sp, #0x38
00000000000f79f0	add	x2, sp, #0x20
00000000000f79f4	add	x3, sp, #0x8
00000000000f79f8	add	x4, sp, #0x50
00000000000f79fc	bl	__ZNK21LegacySequenceCleaner25AlignResidueAlongBackboneERKN2cs15PointTemplate3DIdEES4_S4_RK11CDObjectSetI6CDAtomE
00000000000f7a00	ldr	x1, [sp, #0x58]
00000000000f7a04	add	x0, sp, #0x50
00000000000f7a08	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f7a0c	str	x20, [sp, #0x50]
00000000000f7a10	add	x0, sp, #0x68
00000000000f7a14	add	x1, sp, #0x50
00000000000f7a18	add	x2, sp, #0x50
00000000000f7a1c	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000f7a20	add	x23, x23, #0x1
00000000000f7a24	ldp	x8, x9, [x19]
00000000000f7a28	sub	x9, x9, x8
00000000000f7a2c	asr	x9, x9, #3
00000000000f7a30	sub	x9, x9, #0x1
00000000000f7a34	mov	x22, x20
00000000000f7a38	cmp	x23, x9
00000000000f7a3c	b.lo	0xf78e8
00000000000f7a40	ldr	x1, [sp, #0x70]
00000000000f7a44	add	x0, sp, #0x68
00000000000f7a48	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f7a4c	ldp	x29, x30, [sp, #0xd0]
00000000000f7a50	ldp	x20, x19, [sp, #0xc0]
00000000000f7a54	ldp	x22, x21, [sp, #0xb0]
00000000000f7a58	ldp	x24, x23, [sp, #0xa0]
00000000000f7a5c	ldp	x26, x25, [sp, #0x90]
00000000000f7a60	ldp	d9, d8, [sp, #0x80]
00000000000f7a64	add	sp, sp, #0xe0
00000000000f7a68	ret
00000000000f7a6c	b	0xf7a9c
00000000000f7a70	b	0xf7a9c
00000000000f7a74	b	0xf7a9c
00000000000f7a78	mov	x19, x0
00000000000f7a7c	ldr	x1, [sp, #0x28]
00000000000f7a80	add	x0, sp, #0x20
00000000000f7a84	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f7a88	ldr	x1, [sp, #0x40]
00000000000f7a8c	add	x0, sp, #0x38
00000000000f7a90	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f7a94	b	0xf7aa0
00000000000f7a98	b	0xf7ab4
00000000000f7a9c	mov	x19, x0
00000000000f7aa0	ldr	x1, [sp, #0x58]
00000000000f7aa4	add	x0, sp, #0x50
00000000000f7aa8	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f7aac	b	0xf7ab8
00000000000f7ab0	b	0xf7ab4
00000000000f7ab4	mov	x19, x0
00000000000f7ab8	ldr	x1, [sp, #0x70]
00000000000f7abc	add	x0, sp, #0x68
00000000000f7ac0	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f7ac4	mov	x0, x19
00000000000f7ac8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LegacySequenceCleaner::LabelExplicitCarbons(DerivedAtomBondTable const&, ccMolecule const*, ccRingInfo const&, CDObjectSet<CDAtom>&) const`

- **符号原名**：`__ZNK21LegacySequenceCleaner20LabelExplicitCarbonsERK20DerivedAtomBondTablePK10ccMoleculeRK10ccRingInfoR11CDObjectSetI6CDAtomE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：143 行

```asm
00000000000f8108	sub	sp, sp, #0x90
00000000000f810c	stp	x28, x27, [sp, #0x30]
00000000000f8110	stp	x26, x25, [sp, #0x40]
00000000000f8114	stp	x24, x23, [sp, #0x50]
00000000000f8118	stp	x22, x21, [sp, #0x60]
00000000000f811c	stp	x20, x19, [sp, #0x70]
00000000000f8120	stp	x29, x30, [sp, #0x80]
00000000000f8124	add	x29, sp, #0x80
00000000000f8128	mov	x19, x4
00000000000f812c	stp	xzr, xzr, [sp, #0x18]
00000000000f8130	str	xzr, [sp, #0x28]
00000000000f8134	ldr	x26, [x19], #0x8
00000000000f8138	cmp	x26, x19
00000000000f813c	b.eq	0xf82dc
00000000000f8140	mov	x20, x2
00000000000f8144	add	x21, x1, #0x30
00000000000f8148	add	x22, x3, #0x468
00000000000f814c	add	x8, sp, #0x18
00000000000f8150	add	x23, x8, #0x10
00000000000f8154	mov	x27, #0x7ffffffffffffff8
00000000000f8158	mov	x28, #0x1fffffffffffffff
00000000000f815c	ldr	x24, [x26, #0x20]
00000000000f8160	mov	x0, x21
00000000000f8164	mov	x1, x24
00000000000f8168	bl	0x574f18 ; symbol stub for: __ZNK20DerivedAtomBondTable20GraphObjectTwoWayMapIPK6CDAtomEixES3_
00000000000f816c	mov	x25, x0
00000000000f8170	tbnz	w0, #0x1f, 0xf8244
00000000000f8174	ldr	x8, [x20]
00000000000f8178	ldr	x8, [x8, #0x130]
00000000000f817c	mov	x0, x20
00000000000f8180	blr	x8
00000000000f8184	cmp	w0, w25
00000000000f8188	b.le	0xf8244
00000000000f818c	mov	x0, x22
00000000000f8190	mov	x1, x25
00000000000f8194	bl	0x57517c ; symbol stub for: __ZNK5ccSet5IsMemEi
00000000000f8198	tbnz	w0, #0x0, 0xf8244
00000000000f819c	mov	x0, x24
00000000000f81a0	bl	__ZNK6CDAtom9IsLabeledEv
00000000000f81a4	tbnz	w0, #0x0, 0xf8244
00000000000f81a8	ldp	x8, x9, [sp, #0x20]
00000000000f81ac	cmp	x8, x9
00000000000f81b0	b.eq	0xf81c0
00000000000f81b4	str	x24, [x8], #0x8
00000000000f81b8	str	x8, [sp, #0x20]
00000000000f81bc	b	0xf8244
00000000000f81c0	ldr	x9, [sp, #0x18]
00000000000f81c4	sub	x8, x8, x9
00000000000f81c8	asr	x25, x8, #3
00000000000f81cc	add	x9, x25, #0x1
00000000000f81d0	lsr	x10, x9, #61
00000000000f81d4	cbnz	x10, 0xf82fc
00000000000f81d8	asr	x10, x8, #2
00000000000f81dc	cmp	x10, x9
00000000000f81e0	csel	x9, x10, x9, hi
00000000000f81e4	cmp	x8, x27
00000000000f81e8	csel	x1, x9, x28, lo
00000000000f81ec	cbz	x1, 0xf81fc
00000000000f81f0	mov	x0, x23
00000000000f81f4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP6CDAtomEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000000f81f8	b	0xf8200
00000000000f81fc	mov	x0, #0x0
00000000000f8200	add	x9, x0, x25, lsl #3
00000000000f8204	mov	x10, x9
00000000000f8208	str	x24, [x10], #0x8
00000000000f820c	ldp	x11, x8, [sp, #0x18]
00000000000f8210	cmp	x8, x11
00000000000f8214	b.eq	0xf822c
00000000000f8218	ldr	x12, [x8, #-0x8]!
00000000000f821c	str	x12, [x9, #-0x8]!
00000000000f8220	cmp	x8, x11
00000000000f8224	b.ne	0xf8218
00000000000f8228	ldr	x8, [sp, #0x18]
00000000000f822c	add	x11, x0, x1, lsl #3
00000000000f8230	stp	x9, x10, [sp, #0x18]
00000000000f8234	str	x11, [sp, #0x28]
00000000000f8238	cbz	x8, 0xf8244
00000000000f823c	mov	x0, x8
00000000000f8240	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000f8244	ldr	x9, [x26, #0x8]
00000000000f8248	cbz	x9, 0xf825c
00000000000f824c	mov	x8, x9
00000000000f8250	ldr	x9, [x9]
00000000000f8254	cbnz	x9, 0xf824c
00000000000f8258	b	0xf8270
00000000000f825c	ldr	x8, [x26, #0x10]
00000000000f8260	ldr	x9, [x8]
00000000000f8264	cmp	x9, x26
00000000000f8268	mov	x26, x8
00000000000f826c	b.ne	0xf825c
00000000000f8270	mov	x26, x8
00000000000f8274	cmp	x8, x19
00000000000f8278	b.ne	0xf815c
00000000000f827c	ldp	x21, x0, [sp, #0x18]
00000000000f8280	cmp	x21, x0
00000000000f8284	b.eq	0xf82d0
00000000000f8288	adrp	x19, 1309 ; 0x615000
00000000000f828c	add	x19, x19, #0x989 ; literal pool for: "C"
00000000000f8290	ldr	x20, [x21]
00000000000f8294	mov	x0, sp
00000000000f8298	mov	x1, x19
00000000000f829c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000f82a0	mov	x1, sp
00000000000f82a4	mov	x0, x20
00000000000f82a8	bl	__Z19Hotkey_SetAtomLabelP6CDAtomRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000000f82ac	ldrsb	w8, [sp, #0x17]
00000000000f82b0	tbz	w8, #0x1f, 0xf82bc
00000000000f82b4	ldr	x0, [sp]
00000000000f82b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000f82bc	add	x21, x21, #0x8
00000000000f82c0	ldr	x8, [sp, #0x20]
00000000000f82c4	cmp	x21, x8
00000000000f82c8	b.ne	0xf8290
00000000000f82cc	ldr	x0, [sp, #0x18]
00000000000f82d0	cbz	x0, 0xf82dc
00000000000f82d4	str	x0, [sp, #0x20]
00000000000f82d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000f82dc	ldp	x29, x30, [sp, #0x80]
00000000000f82e0	ldp	x20, x19, [sp, #0x70]
00000000000f82e4	ldp	x22, x21, [sp, #0x60]
00000000000f82e8	ldp	x24, x23, [sp, #0x50]
00000000000f82ec	ldp	x26, x25, [sp, #0x40]
00000000000f82f0	ldp	x28, x27, [sp, #0x30]
00000000000f82f4	add	sp, sp, #0x90
00000000000f82f8	ret
00000000000f82fc	add	x0, sp, #0x18
00000000000f8300	bl	__ZNKSt3__16vectorIP6CDAtomNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
00000000000f8304	brk	#0x1
00000000000f8308	b	0xf8328
00000000000f830c	b	0xf8328
00000000000f8310	mov	x19, x0
00000000000f8314	ldrsb	w8, [sp, #0x17]
00000000000f8318	tbz	w8, #0x1f, 0xf832c
00000000000f831c	ldr	x0, [sp]
00000000000f8320	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000f8324	b	0xf832c
00000000000f8328	mov	x19, x0
00000000000f832c	ldr	x0, [sp, #0x18]
00000000000f8330	cbz	x0, 0xf833c
00000000000f8334	str	x0, [sp, #0x20]
00000000000f8338	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000f833c	mov	x0, x19
00000000000f8340	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LegacySequenceCleaner::CleanSingleResidue(cs::PointTemplate3D<double>&, double, double, int, int&, int&, cs::PointTemplate3D<double>&, double&, CDObjectSet<CDAtom> const&, CDAtom*&, bool&, bool&, CDObjectSet<CDAtom> const&, CDAtom*) const`

- **符号原名**：`__ZNK21LegacySequenceCleaner18CleanSingleResidueERN2cs15PointTemplate3DIdEEddiRiS4_S3_RdRK11CDObjectSetI6CDAtomERPS7_RbSD_SA_SB_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：136 行

```asm
00000000000f3cd8	sub	sp, sp, #0xb0
00000000000f3cdc	stp	d9, d8, [sp, #0x40]
00000000000f3ce0	stp	x28, x27, [sp, #0x50]
00000000000f3ce4	stp	x26, x25, [sp, #0x60]
00000000000f3ce8	stp	x24, x23, [sp, #0x70]
00000000000f3cec	stp	x22, x21, [sp, #0x80]
00000000000f3cf0	stp	x20, x19, [sp, #0x90]
00000000000f3cf4	stp	x29, x30, [sp, #0xa0]
00000000000f3cf8	add	x29, sp, #0xa0
00000000000f3cfc	mov	x27, x7
00000000000f3d00	stp	x6, x5, [sp, #0x10]
00000000000f3d04	mov	x26, x4
00000000000f3d08	mov	x23, x3
00000000000f3d0c	mov	x24, x2
00000000000f3d10	fmov	d8, d1
00000000000f3d14	fmov	d9, d0
00000000000f3d18	mov	x25, x1
00000000000f3d1c	mov	x22, x0
00000000000f3d20	ldp	x28, x21, [x29, #0x28]
00000000000f3d24	ldp	x20, x19, [x29, #0x10]
00000000000f3d28	ldrb	w8, [x19]
00000000000f3d2c	cbz	w8, 0xf3d68
00000000000f3d30	mov	x0, x21
00000000000f3d34	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000000f3d38	ldp	x9, x8, [x0]
00000000000f3d3c	sub	x8, x8, x9
00000000000f3d40	cmp	x8, #0x9
00000000000f3d44	b.lo	0xf3d68
00000000000f3d48	ldr	x0, [x20]
00000000000f3d4c	mov	x1, x21
00000000000f3d50	mov	w2, #-0x1
00000000000f3d54	mov	w3, #-0x1
00000000000f3d58	bl	__Z11BondBetweenPK6CDAtomS1_aa
00000000000f3d5c	cbz	x0, 0xf3d68
00000000000f3d60	mov	w1, #0x3
00000000000f3d64	bl	__ZN6CDBond15SetConnectivityE15CDXConnectivity
00000000000f3d68	ldr	x2, [x20]
00000000000f3d6c	ldrb	w6, [x19]
00000000000f3d70	str	x25, [sp]
00000000000f3d74	mov	x1, x21
00000000000f3d78	mov	x3, x28
00000000000f3d7c	mov	x4, x27
00000000000f3d80	mov	x5, x23
00000000000f3d84	mov	x7, x26
00000000000f3d88	fmov	d0, d8
00000000000f3d8c	fmov	d1, d9
00000000000f3d90	bl	__ZNK21LegacySequenceCleaner17AlignSequenceAtomEP6CDAtomS1_RK11CDObjectSetIS0_ES5_RibS6_ddRN2cs15PointTemplate3DIdEE
00000000000f3d94	strb	wzr, [x19]
00000000000f3d98	ldr	w8, [x23]
00000000000f3d9c	cmp	w8, #0x1
00000000000f3da0	b.ne	0xf3e04
00000000000f3da4	mov	x0, x21
00000000000f3da8	bl	__ZNK6CDAtom21IsRNAPhosphateMonomerEv
00000000000f3dac	cbz	w0, 0xf3de0
00000000000f3db0	mov	x0, x21
00000000000f3db4	bl	__ZNK6CDAtom21GetBondToAdjacentTailEv
00000000000f3db8	cbz	x0, 0xf3de0
00000000000f3dbc	mov	x0, x21
00000000000f3dc0	bl	__ZNK6CDAtom21GetBondToAdjacentTailEv
00000000000f3dc4	ldp	x8, x9, [x0, #0xf0]
00000000000f3dc8	cmp	x9, x21
00000000000f3dcc	csel	x10, x8, xzr, eq
00000000000f3dd0	cmp	x8, x21
00000000000f3dd4	csel	x0, x9, x10, eq
00000000000f3dd8	bl	__ZNK6CDAtom18IsRNARiboseMonomerEv
00000000000f3ddc	tbnz	w0, #0x0, 0xf3e04
00000000000f3de0	ldr	x8, [x21]
00000000000f3de4	ldr	x9, [x8, #0x1f8]
00000000000f3de8	add	x8, sp, #0x20
00000000000f3dec	mov	x0, x21
00000000000f3df0	blr	x9
00000000000f3df4	ldr	q0, [sp, #0x20]
00000000000f3df8	str	q0, [x25]
00000000000f3dfc	ldr	d0, [sp, #0x30]
00000000000f3e00	str	d0, [x25, #0x10]
00000000000f3e04	mov	x0, x21
00000000000f3e08	bl	__ZNK6CDAtom18IsRNARiboseMonomerEv
00000000000f3e0c	cbz	w0, 0xf3e50
00000000000f3e10	mov	x0, x21
00000000000f3e14	bl	__ZNK6CDAtom21GetBondToAdjacentHeadEv
00000000000f3e18	cbz	x0, 0xf3e50
00000000000f3e1c	mov	x0, x21
00000000000f3e20	bl	__ZNK6CDAtom21GetBondToAdjacentHeadEv
00000000000f3e24	ldp	x8, x9, [x0, #0xf0]
00000000000f3e28	cmp	x9, x21
00000000000f3e2c	csel	x10, x8, xzr, eq
00000000000f3e30	cmp	x8, x21
00000000000f3e34	csel	x0, x9, x10, eq
00000000000f3e38	bl	__ZNK6CDAtom21IsRNAPhosphateMonomerEv
00000000000f3e3c	cbz	w0, 0xf3e50
00000000000f3e40	ldr	w8, [x23]
00000000000f3e44	sub	w8, w8, #0x1
00000000000f3e48	str	w8, [x23]
00000000000f3e4c	b	0xf3ea0
00000000000f3e50	ldr	w8, [x23]
00000000000f3e54	sdiv	w9, w8, w24
00000000000f3e58	msub	w8, w9, w24, w8
00000000000f3e5c	cbnz	w8, 0xf3e78
00000000000f3e60	mov	x0, x21
00000000000f3e64	bl	__ZNK6CDAtom9IsResidueEv
00000000000f3e68	cbz	w0, 0xf3e78
00000000000f3e6c	mov	w8, #0x1
00000000000f3e70	strb	w8, [x19]
00000000000f3e74	b	0xf3e80
00000000000f3e78	ldrb	w8, [x19]
00000000000f3e7c	cbz	w8, 0xf3ea0
00000000000f3e80	add	x22, x22, #0x10
00000000000f3e84	mov	x0, x21
00000000000f3e88	bl	__ZNK8CDObject11GetFragmentEv
00000000000f3e8c	mov	x1, x0
00000000000f3e90	mov	x0, x22
00000000000f3e94	bl	__ZNK28ComplementaryFragmentNetwork8ContainsERK10CDFragment
00000000000f3e98	cbz	w0, 0xf3ea0
00000000000f3e9c	strb	wzr, [x19]
00000000000f3ea0	str	x21, [x20]
00000000000f3ea4	ldr	x8, [sp, #0x10]
00000000000f3ea8	str	d8, [x8]
00000000000f3eac	ldr	x8, [x21]
00000000000f3eb0	ldr	x9, [x8, #0x1f8]
00000000000f3eb4	add	x8, sp, #0x20
00000000000f3eb8	mov	x0, x21
00000000000f3ebc	blr	x9
00000000000f3ec0	ldr	q0, [sp, #0x20]
00000000000f3ec4	ldr	x8, [sp, #0x18]
00000000000f3ec8	str	q0, [x8]
00000000000f3ecc	ldr	d0, [sp, #0x30]
00000000000f3ed0	str	d0, [x8, #0x10]
00000000000f3ed4	ldp	x29, x30, [sp, #0xa0]
00000000000f3ed8	ldp	x20, x19, [sp, #0x90]
00000000000f3edc	ldp	x22, x21, [sp, #0x80]
00000000000f3ee0	ldp	x24, x23, [sp, #0x70]
00000000000f3ee4	ldp	x26, x25, [sp, #0x60]
00000000000f3ee8	ldp	x28, x27, [sp, #0x50]
00000000000f3eec	ldp	d9, d8, [sp, #0x40]
00000000000f3ef0	add	sp, sp, #0xb0
00000000000f3ef4	ret
```

### `LegacySequenceCleaner::CleanUpCarbonyl(CDAtom*, cs::PointTemplate3D<double> const&) const`

- **符号原名**：`__ZNK21LegacySequenceCleaner15CleanUpCarbonylEP6CDAtomRKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：130 行

```asm
00000000000f4a3c	sub	sp, sp, #0x90
00000000000f4a40	stp	d13, d12, [sp, #0x30]
00000000000f4a44	stp	d11, d10, [sp, #0x40]
00000000000f4a48	stp	d9, d8, [sp, #0x50]
00000000000f4a4c	stp	x22, x21, [sp, #0x60]
00000000000f4a50	stp	x20, x19, [sp, #0x70]
00000000000f4a54	stp	x29, x30, [sp, #0x80]
00000000000f4a58	add	x29, sp, #0x80
00000000000f4a5c	mov	x19, x1
00000000000f4a60	ldr	d8, [x2, #0x8]
00000000000f4a64	ldr	x8, [x1]
00000000000f4a68	ldr	x9, [x8, #0x1f8]
00000000000f4a6c	add	x8, sp, #0x18
00000000000f4a70	mov	x0, x1
00000000000f4a74	blr	x9
00000000000f4a78	ldr	d9, [sp, #0x20]
00000000000f4a7c	mov	x0, x19
00000000000f4a80	bl	__ZNK6CDAtom9IsLabeledEv
00000000000f4a84	cbz	w0, 0xf4ac0
00000000000f4a88	ldr	x9, [x19, #0xf8]
00000000000f4a8c	add	x8, x9, #0xf0
00000000000f4a90	ldrsb	w10, [x9, #0x107]
00000000000f4a94	tbnz	w10, #0x1f, 0xf4aa4
00000000000f4a98	cmp	w10, #0x1
00000000000f4a9c	b.eq	0xf4ab4
00000000000f4aa0	b	0xf4c24
00000000000f4aa4	ldr	x9, [x9, #0xf8]
00000000000f4aa8	cmp	x9, #0x1
00000000000f4aac	b.ne	0xf4c24
00000000000f4ab0	ldr	x8, [x8]
00000000000f4ab4	ldrb	w8, [x8]
00000000000f4ab8	cmp	w8, #0x43
00000000000f4abc	b.ne	0xf4c24
00000000000f4ac0	mov	x0, x19
00000000000f4ac4	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000000f4ac8	ldr	x21, [x0]
00000000000f4acc	mov	x0, x19
00000000000f4ad0	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000000f4ad4	ldr	x8, [x0, #0x8]
00000000000f4ad8	cmp	x21, x8
00000000000f4adc	b.eq	0xf4c24
00000000000f4ae0	fsub	d8, d8, d9
00000000000f4ae4	ldr	x8, [x21]
00000000000f4ae8	ldr	w9, [x8, #0x10c]
00000000000f4aec	cmp	w9, #0x2
00000000000f4af0	b.ne	0xf4c0c
00000000000f4af4	ldp	x9, x8, [x8, #0xf0]
00000000000f4af8	cmp	x8, x19
00000000000f4afc	csel	x10, x9, xzr, eq
00000000000f4b00	cmp	x9, x19
00000000000f4b04	csel	x20, x8, x10, eq
00000000000f4b08	mov	x0, x20
00000000000f4b0c	mov	w1, #0x8
00000000000f4b10	mov	w2, #0x1
00000000000f4b14	bl	__ZNK6CDAtom9IsElementEib
00000000000f4b18	cbz	w0, 0xf4c0c
00000000000f4b1c	ldr	x8, [x20]
00000000000f4b20	ldr	x9, [x8, #0x1f8]
00000000000f4b24	add	x8, sp, #0x18
00000000000f4b28	mov	x0, x20
00000000000f4b2c	blr	x9
00000000000f4b30	ldr	x8, [x19]
00000000000f4b34	ldr	x9, [x8, #0x1f8]
00000000000f4b38	mov	x8, sp
00000000000f4b3c	mov	x0, x19
00000000000f4b40	blr	x9
00000000000f4b44	ldp	d9, d10, [sp, #0x18]
00000000000f4b48	fcmp	d8, #0.0
00000000000f4b4c	ldp	d12, d11, [sp]
00000000000f4b50	b.ne	0xf4b88
00000000000f4b54	ldr	x8, [x19]
00000000000f4b58	ldr	x9, [x8, #0x1f8]
00000000000f4b5c	add	x8, sp, #0x18
00000000000f4b60	mov	x0, x19
00000000000f4b64	blr	x9
00000000000f4b68	ldr	d8, [sp, #0x20]
00000000000f4b6c	ldr	x8, [x20]
00000000000f4b70	ldr	x9, [x8, #0x1f8]
00000000000f4b74	mov	x8, sp
00000000000f4b78	mov	x0, x20
00000000000f4b7c	blr	x9
00000000000f4b80	ldr	d0, [sp, #0x8]
00000000000f4b84	fsub	d8, d8, d0
00000000000f4b88	fsub	d9, d9, d12
00000000000f4b8c	fsub	d10, d10, d11
00000000000f4b90	fcmp	d8, #0.0
00000000000f4b94	b.le	0xf4bc4
00000000000f4b98	ldr	x8, [x19]
00000000000f4b9c	ldr	x9, [x8, #0x1f8]
00000000000f4ba0	add	x8, sp, #0x18
00000000000f4ba4	mov	x0, x19
00000000000f4ba8	blr	x9
00000000000f4bac	fmul	d0, d10, d10
00000000000f4bb0	fmadd	d0, d9, d9, d0
00000000000f4bb4	fsqrt	d0, d0
00000000000f4bb8	ldr	d1, [sp, #0x20]
00000000000f4bbc	fsub	d0, d1, d0
00000000000f4bc0	b	0xf4bec
00000000000f4bc4	ldr	x8, [x19]
00000000000f4bc8	ldr	x9, [x8, #0x1f8]
00000000000f4bcc	add	x8, sp, #0x18
00000000000f4bd0	mov	x0, x19
00000000000f4bd4	blr	x9
00000000000f4bd8	fmul	d0, d10, d10
00000000000f4bdc	fmadd	d0, d9, d9, d0
00000000000f4be0	fsqrt	d0, d0
00000000000f4be4	ldr	d1, [sp, #0x20]
00000000000f4be8	fadd	d0, d0, d1
00000000000f4bec	str	d0, [sp, #0x20]
00000000000f4bf0	ldr	x8, [x20]
00000000000f4bf4	ldr	x8, [x8, #0x200]
00000000000f4bf8	add	x1, sp, #0x18
00000000000f4bfc	mov	x0, x20
00000000000f4c00	blr	x8
00000000000f4c04	mov	x0, x20
00000000000f4c08	bl	__ZN6CDAtom8ModifiedEv
00000000000f4c0c	add	x21, x21, #0x8
00000000000f4c10	mov	x0, x19
00000000000f4c14	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000000f4c18	ldr	x8, [x0, #0x8]
00000000000f4c1c	cmp	x21, x8
00000000000f4c20	b.ne	0xf4ae4
00000000000f4c24	ldp	x29, x30, [sp, #0x80]
00000000000f4c28	ldp	x20, x19, [sp, #0x70]
00000000000f4c2c	ldp	x22, x21, [sp, #0x60]
00000000000f4c30	ldp	d9, d8, [sp, #0x50]
00000000000f4c34	ldp	d11, d10, [sp, #0x40]
00000000000f4c38	ldp	d13, d12, [sp, #0x30]
00000000000f4c3c	add	sp, sp, #0x90
00000000000f4c40	ret
```

### `LegacySequenceCleaner::OffsetLines(double const&, CDObjectSet<CDAtom> const&, cs::PointTemplate3D<double> const&, CDObjectSet<CDAtom>&, cs::PointTemplate3D<double>&) const`

- **符号原名**：`__ZNK21LegacySequenceCleaner11OffsetLinesERKdRK11CDObjectSetI6CDAtomERKN2cs15PointTemplate3DIdEERS4_RS9_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：124 行

```asm
00000000000f53e0	sub	sp, sp, #0xc0
00000000000f53e4	stp	d11, d10, [sp, #0x60]
00000000000f53e8	stp	d9, d8, [sp, #0x70]
00000000000f53ec	stp	x24, x23, [sp, #0x80]
00000000000f53f0	stp	x22, x21, [sp, #0x90]
00000000000f53f4	stp	x20, x19, [sp, #0xa0]
00000000000f53f8	stp	x29, x30, [sp, #0xb0]
00000000000f53fc	add	x29, sp, #0xb0
00000000000f5400	ldr	x8, [x2, #0x10]
00000000000f5404	cbz	x8, 0xf55b0
00000000000f5408	mov	x20, x4
00000000000f540c	ldr	x8, [x4, #0x10]
00000000000f5410	cbz	x8, 0xf55b0
00000000000f5414	mov	x19, x5
00000000000f5418	mov	x24, x3
00000000000f541c	mov	x23, x2
00000000000f5420	mov	x22, x1
00000000000f5424	cmp	x8, #0x1
00000000000f5428	b.ne	0xf54bc
00000000000f542c	ldr	x8, [x20]
00000000000f5430	ldr	x21, [x8, #0x20]
00000000000f5434	mov	x0, x21
00000000000f5438	bl	__ZNK6CDAtom10IsTerminusEv
00000000000f543c	cbz	w0, 0xf54bc
00000000000f5440	ldr	x8, [x21]
00000000000f5444	ldr	x9, [x8, #0x1f8]
00000000000f5448	add	x8, sp, #0x18
00000000000f544c	mov	x0, x21
00000000000f5450	blr	x9
00000000000f5454	mov	x0, x21
00000000000f5458	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000000f545c	ldp	x9, x8, [x0]
00000000000f5460	cmp	x8, x9
00000000000f5464	b.eq	0xf54a4
00000000000f5468	mov	x0, x21
00000000000f546c	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000000f5470	ldr	x8, [x0]
00000000000f5474	ldr	x8, [x8]
00000000000f5478	ldp	x9, x8, [x8, #0xf0]
00000000000f547c	cmp	x8, x21
00000000000f5480	csel	x10, x9, xzr, eq
00000000000f5484	cmp	x9, x21
00000000000f5488	csel	x0, x8, x10, eq
00000000000f548c	ldr	x8, [x0]
00000000000f5490	ldr	x9, [x8, #0x1f8]
00000000000f5494	add	x8, sp, #0x48
00000000000f5498	blr	x9
00000000000f549c	ldr	d0, [sp, #0x50]
00000000000f54a0	str	d0, [sp, #0x20]
00000000000f54a4	ldr	x8, [x21]
00000000000f54a8	ldr	x8, [x8, #0x200]
00000000000f54ac	add	x1, sp, #0x18
00000000000f54b0	mov	x0, x21
00000000000f54b4	blr	x8
00000000000f54b8	b	0xf55b0
00000000000f54bc	ldr	d8, [x24, #0x8]
00000000000f54c0	ldr	d9, [x19, #0x8]
00000000000f54c4	add	x8, sp, #0x18
00000000000f54c8	mov	x0, x23
00000000000f54cc	mov	w1, #0x0
00000000000f54d0	bl	__ZNK11CDObjectSetI6CDAtomE7GetRectEb
00000000000f54d4	ldr	d10, [sp, #0x28]
00000000000f54d8	add	x8, sp, #0x18
00000000000f54dc	mov	x0, x20
00000000000f54e0	mov	w1, #0x0
00000000000f54e4	bl	__ZNK11CDObjectSetI6CDAtomE7GetRectEb
00000000000f54e8	ldr	d0, [sp, #0x18]
00000000000f54ec	fabd	d1, d10, d8
00000000000f54f0	fabd	d0, d9, d0
00000000000f54f4	fcmp	d1, d0
00000000000f54f8	fcsel	d0, d0, d1, mi
00000000000f54fc	fmov	d1, #2.00000000
00000000000f5500	fmadd	d0, d0, d1, d8
00000000000f5504	ldr	d1, [x22]
00000000000f5508	fmov	d2, #0.50000000
00000000000f550c	fmadd	d0, d1, d2, d0
00000000000f5510	fsub	d0, d0, d9
00000000000f5514	mov	x8, #0x3ff0000000000000
00000000000f5518	stp	x8, xzr, [sp, #0x18]
00000000000f551c	stp	xzr, x8, [sp, #0x28]
00000000000f5520	movi	d8, #0000000000000000
00000000000f5524	str	q0, [sp]
00000000000f5528	fadd	d0, d0, d8
00000000000f552c	str	xzr, [sp, #0x38]
00000000000f5530	str	d0, [sp, #0x40]
00000000000f5534	ldr	x21, [x20], #0x8
00000000000f5538	cmp	x21, x20
00000000000f553c	b.eq	0xf558c
00000000000f5540	ldr	x0, [x21, #0x20]
00000000000f5544	ldr	x8, [x0]
00000000000f5548	ldr	x8, [x8, #0x2e0]
00000000000f554c	add	x1, sp, #0x18
00000000000f5550	blr	x8
00000000000f5554	ldr	x9, [x21, #0x8]
00000000000f5558	cbz	x9, 0xf556c
00000000000f555c	mov	x8, x9
00000000000f5560	ldr	x9, [x9]
00000000000f5564	cbnz	x9, 0xf555c
00000000000f5568	b	0xf5580
00000000000f556c	ldr	x8, [x21, #0x10]
00000000000f5570	ldr	x9, [x8]
00000000000f5574	cmp	x9, x21
00000000000f5578	mov	x21, x8
00000000000f557c	b.ne	0xf556c
00000000000f5580	mov	x21, x8
00000000000f5584	cmp	x8, x20
00000000000f5588	b.ne	0xf5540
00000000000f558c	movi.2d	v0, #0000000000000000
00000000000f5590	ldr	q1, [sp]
00000000000f5594	mov.d	v0[1], v1[0]
00000000000f5598	ldr	q1, [x19]
00000000000f559c	fadd.2d	v0, v0, v1
00000000000f55a0	str	q0, [x19]
00000000000f55a4	ldr	d0, [x19, #0x10]
00000000000f55a8	fadd	d0, d0, d8
00000000000f55ac	str	d0, [x19, #0x10]
00000000000f55b0	ldp	x29, x30, [sp, #0xb0]
00000000000f55b4	ldp	x20, x19, [sp, #0xa0]
00000000000f55b8	ldp	x22, x21, [sp, #0x90]
00000000000f55bc	ldp	x24, x23, [sp, #0x80]
00000000000f55c0	ldp	d9, d8, [sp, #0x70]
00000000000f55c4	ldp	d11, d10, [sp, #0x60]
00000000000f55c8	add	sp, sp, #0xc0
00000000000f55cc	ret
```

### `LegacySequenceCleaner::GetExpandedBranchedMonomers(CDAtom const&, CDObjectSet<CDAtom> const&) const`

- **符号原名**：`__ZNK21LegacySequenceCleaner27GetExpandedBranchedMonomersERK6CDAtomRK11CDObjectSetIS0_E`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：123 行

```asm
00000000000f50f4	stp	x28, x27, [sp, #-0x60]!
00000000000f50f8	stp	x26, x25, [sp, #0x10]
00000000000f50fc	stp	x24, x23, [sp, #0x20]
00000000000f5100	stp	x22, x21, [sp, #0x30]
00000000000f5104	stp	x20, x19, [sp, #0x40]
00000000000f5108	stp	x29, x30, [sp, #0x50]
00000000000f510c	add	x29, sp, #0x50
00000000000f5110	mov	x20, x2
00000000000f5114	mov	x21, x1
00000000000f5118	mov	x19, x8
00000000000f511c	stp	xzr, xzr, [x8]
00000000000f5120	str	xzr, [x8, #0x10]
00000000000f5124	mov	x0, x1
00000000000f5128	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000000f512c	ldr	x27, [x20], #0x8
00000000000f5130	cmp	x27, x20
00000000000f5134	b.eq	0xf528c
00000000000f5138	mov	x22, x0
00000000000f513c	add	x23, x19, #0x10
00000000000f5140	mov	x25, #0x7ffffffffffffff8
00000000000f5144	mov	x26, #0x1fffffffffffffff
00000000000f5148	ldr	x0, [x27, #0x20]
00000000000f514c	cmp	x0, x21
00000000000f5150	b.eq	0xf5254
00000000000f5154	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000000f5158	cbz	x0, 0xf5254
00000000000f515c	ldr	x0, [x27, #0x20]
00000000000f5160	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000000f5164	cmp	x0, x22
00000000000f5168	b.eq	0xf5254
00000000000f516c	ldp	x24, x28, [x19]
00000000000f5170	ldr	x0, [x27, #0x20]
00000000000f5174	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000000f5178	cmp	x24, x28
00000000000f517c	b.eq	0xf519c
00000000000f5180	ldr	x8, [x24]
00000000000f5184	cmp	x8, x0
00000000000f5188	b.eq	0xf519c
00000000000f518c	add	x24, x24, #0x8
00000000000f5190	cmp	x24, x28
00000000000f5194	b.ne	0xf5180
00000000000f5198	mov	x24, x28
00000000000f519c	ldr	x8, [x19, #0x8]
00000000000f51a0	cmp	x24, x8
00000000000f51a4	b.ne	0xf5254
00000000000f51a8	ldr	x0, [x27, #0x20]
00000000000f51ac	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000000f51b0	mov	x24, x0
00000000000f51b4	ldp	x9, x8, [x19, #0x8]
00000000000f51b8	cmp	x9, x8
00000000000f51bc	b.hs	0xf51cc
00000000000f51c0	str	x24, [x9], #0x8
00000000000f51c4	str	x9, [x19, #0x8]
00000000000f51c8	b	0xf5254
00000000000f51cc	ldr	x10, [x19]
00000000000f51d0	sub	x9, x9, x10
00000000000f51d4	asr	x28, x9, #3
00000000000f51d8	add	x9, x28, #0x1
00000000000f51dc	lsr	x11, x9, #61
00000000000f51e0	cbnz	x11, 0xf52a8
00000000000f51e4	sub	x8, x8, x10
00000000000f51e8	asr	x10, x8, #2
00000000000f51ec	cmp	x10, x9
00000000000f51f0	csel	x9, x10, x9, hi
00000000000f51f4	cmp	x8, x25
00000000000f51f8	csel	x1, x9, x26, lo
00000000000f51fc	cbz	x1, 0xf520c
00000000000f5200	mov	x0, x23
00000000000f5204	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP18CDChemicalPropertyEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000000f5208	b	0xf5210
00000000000f520c	mov	x0, #0x0
00000000000f5210	add	x9, x0, x28, lsl #3
00000000000f5214	mov	x10, x9
00000000000f5218	str	x24, [x10], #0x8
00000000000f521c	ldp	x11, x8, [x19]
00000000000f5220	cmp	x8, x11
00000000000f5224	b.eq	0xf523c
00000000000f5228	ldr	x12, [x8, #-0x8]!
00000000000f522c	str	x12, [x9, #-0x8]!
00000000000f5230	cmp	x8, x11
00000000000f5234	b.ne	0xf5228
00000000000f5238	ldr	x8, [x19]
00000000000f523c	add	x11, x0, x1, lsl #3
00000000000f5240	stp	x9, x10, [x19]
00000000000f5244	str	x11, [x19, #0x10]
00000000000f5248	cbz	x8, 0xf5254
00000000000f524c	mov	x0, x8
00000000000f5250	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000f5254	ldr	x9, [x27, #0x8]
00000000000f5258	cbz	x9, 0xf526c
00000000000f525c	mov	x8, x9
00000000000f5260	ldr	x9, [x9]
00000000000f5264	cbnz	x9, 0xf525c
00000000000f5268	b	0xf5280
00000000000f526c	ldr	x8, [x27, #0x10]
00000000000f5270	ldr	x9, [x8]
00000000000f5274	cmp	x9, x27
00000000000f5278	mov	x27, x8
00000000000f527c	b.ne	0xf526c
00000000000f5280	mov	x27, x8
00000000000f5284	cmp	x8, x20
00000000000f5288	b.ne	0xf5148
00000000000f528c	ldp	x29, x30, [sp, #0x50]
00000000000f5290	ldp	x20, x19, [sp, #0x40]
00000000000f5294	ldp	x22, x21, [sp, #0x30]
00000000000f5298	ldp	x24, x23, [sp, #0x20]
00000000000f529c	ldp	x26, x25, [sp, #0x10]
00000000000f52a0	ldp	x28, x27, [sp], #0x60
00000000000f52a4	ret
00000000000f52a8	mov	x0, x19
00000000000f52ac	bl	__ZNKSt3__16vectorIP18CDChemicalPropertyNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
00000000000f52b0	brk	#0x1
00000000000f52b4	b	0xf52c4
00000000000f52b8	b	0xf52c4
00000000000f52bc	b	0xf52c4
00000000000f52c0	b	0xf52c4
00000000000f52c4	mov	x20, x0
00000000000f52c8	ldr	x0, [x19]
00000000000f52cc	cbz	x0, 0xf52d8
00000000000f52d0	str	x0, [x19, #0x8]
00000000000f52d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000f52d8	mov	x0, x20
00000000000f52dc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LegacySequenceCleaner::CleanUpBackboneRings(CDObjectSet<CDObject> const&, CDObjectSet<CDBond> const&, std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>> const&, cs::PointTemplate3D<double> const&) const`

- **符号原名**：`__ZNK21LegacySequenceCleaner20CleanUpBackboneRingsERK11CDObjectSetI8CDObjectERKS0_I6CDBondERKNSt3__16vectorIP6CDAtomNS9_9allocatorISC_EEEERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：121 行

```asm
00000000000f690c	sub	sp, sp, #0xf0
00000000000f6910	stp	x28, x27, [sp, #0x90]
00000000000f6914	stp	x26, x25, [sp, #0xa0]
00000000000f6918	stp	x24, x23, [sp, #0xb0]
00000000000f691c	stp	x22, x21, [sp, #0xc0]
00000000000f6920	stp	x20, x19, [sp, #0xd0]
00000000000f6924	stp	x29, x30, [sp, #0xe0]
00000000000f6928	add	x29, sp, #0xe0
00000000000f692c	mov	x19, x4
00000000000f6930	mov	x20, x3
00000000000f6934	mov	x21, x2
00000000000f6938	sub	x8, x29, #0x68
00000000000f693c	stp	xzr, xzr, [x29, #-0x60]
00000000000f6940	add	x22, x8, #0x8
00000000000f6944	stur	x22, [x29, #-0x68]
00000000000f6948	sub	x0, x29, #0x68
00000000000f694c	bl	__ZN11CDObjectSetI6CDBondE5UnionERKS_I8CDObjectE
00000000000f6950	sub	x0, x29, #0x68
00000000000f6954	mov	x1, x21
00000000000f6958	bl	__ZN5CDSetI6CDBond16CDInstanceIDLessIS0_EE12IntersectionERKS3_
00000000000f695c	ldur	x8, [x29, #-0x58]
00000000000f6960	cbz	x8, 0xf6a7c
00000000000f6964	ldur	x26, [x29, #-0x68]
00000000000f6968	cmp	x26, x22
00000000000f696c	b.eq	0xf6a7c
00000000000f6970	add	x8, sp, #0x60
00000000000f6974	add	x23, x8, #0x8
00000000000f6978	add	x24, sp, #0x48
00000000000f697c	add	x25, x24, #0x8
00000000000f6980	ldr	x27, [x26, #0x20]
00000000000f6984	stp	xzr, xzr, [x23]
00000000000f6988	str	x23, [sp, #0x60]
00000000000f698c	stp	xzr, xzr, [x25]
00000000000f6990	str	x25, [sp, #0x48]
00000000000f6994	ldp	x21, x28, [x20]
00000000000f6998	stp	x24, x25, [sp, #0x30]
00000000000f699c	cmp	x21, x28
00000000000f69a0	b.eq	0xf69b8
00000000000f69a4	add	x0, sp, #0x30
00000000000f69a8	mov	x1, x21
00000000000f69ac	bl	__ZNSt3__115insert_iteratorINS_3setIP6CDAtom16CDInstanceIDLessIS2_ENS_9allocatorIS3_EEEEEaSB8ue170006ERKS3_
00000000000f69b0	add	x21, x21, #0x8
00000000000f69b4	b	0xf699c
00000000000f69b8	ldr	x1, [x27, #0xf8]
00000000000f69bc	add	x0, sp, #0x48
00000000000f69c0	bl	__ZN5CDSetI6CDAtom16CDInstanceIDLessIS0_EE6removeEPS0_
00000000000f69c4	ldr	x0, [x27, #0xf0]
00000000000f69c8	add	x1, sp, #0x60
00000000000f69cc	add	x2, sp, #0x48
00000000000f69d0	mov	x3, #0x0
00000000000f69d4	mov	w4, #0x1
00000000000f69d8	bl	__ZNK6CDAtom19GetAtomsConnectedToEP11CDObjectSetIS_EPKS1_PKS0_I6CDBondEb
00000000000f69dc	ldr	x0, [x27, #0xf0]
00000000000f69e0	ldr	x8, [x0]
00000000000f69e4	ldr	x9, [x8, #0x1f8]
00000000000f69e8	add	x8, sp, #0x30
00000000000f69ec	blr	x9
00000000000f69f0	ldr	x0, [x27, #0xf8]
00000000000f69f4	ldr	x8, [x0]
00000000000f69f8	ldr	x9, [x8, #0x1f8]
00000000000f69fc	add	x8, sp, #0x18
00000000000f6a00	blr	x9
00000000000f6a04	ldr	d0, [sp, #0x30]
00000000000f6a08	ldr	d2, [sp, #0x40]
00000000000f6a0c	ldr	d1, [x19, #0x8]
00000000000f6a10	str	d0, [sp]
00000000000f6a14	stp	d1, d2, [sp, #0x8]
00000000000f6a18	add	x1, sp, #0x30
00000000000f6a1c	add	x2, sp, #0x18
00000000000f6a20	mov	x3, sp
00000000000f6a24	add	x4, sp, #0x60
00000000000f6a28	bl	__ZNK21LegacySequenceCleaner25AlignResidueAlongBackboneERKN2cs15PointTemplate3DIdEES4_S4_RK11CDObjectSetI6CDAtomE
00000000000f6a2c	ldr	x1, [sp, #0x50]
00000000000f6a30	add	x0, sp, #0x48
00000000000f6a34	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f6a38	ldr	x1, [sp, #0x68]
00000000000f6a3c	add	x0, sp, #0x60
00000000000f6a40	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f6a44	ldr	x9, [x26, #0x8]
00000000000f6a48	cbz	x9, 0xf6a5c
00000000000f6a4c	mov	x8, x9
00000000000f6a50	ldr	x9, [x9]
00000000000f6a54	cbnz	x9, 0xf6a4c
00000000000f6a58	b	0xf6a70
00000000000f6a5c	ldr	x8, [x26, #0x10]
00000000000f6a60	ldr	x9, [x8]
00000000000f6a64	cmp	x9, x26
00000000000f6a68	mov	x26, x8
00000000000f6a6c	b.ne	0xf6a5c
00000000000f6a70	mov	x26, x8
00000000000f6a74	cmp	x8, x22
00000000000f6a78	b.ne	0xf6980
00000000000f6a7c	ldur	x1, [x29, #-0x60]
00000000000f6a80	sub	x0, x29, #0x68
00000000000f6a84	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f6a88	ldp	x29, x30, [sp, #0xe0]
00000000000f6a8c	ldp	x20, x19, [sp, #0xd0]
00000000000f6a90	ldp	x22, x21, [sp, #0xc0]
00000000000f6a94	ldp	x24, x23, [sp, #0xb0]
00000000000f6a98	ldp	x26, x25, [sp, #0xa0]
00000000000f6a9c	ldp	x28, x27, [sp, #0x90]
00000000000f6aa0	add	sp, sp, #0xf0
00000000000f6aa4	ret
00000000000f6aa8	mov	x19, x0
00000000000f6aac	b	0xf6adc
00000000000f6ab0	b	0xf6ac0
00000000000f6ab4	b	0xf6ac0
00000000000f6ab8	b	0xf6ac0
00000000000f6abc	b	0xf6ac0
00000000000f6ac0	mov	x19, x0
00000000000f6ac4	ldr	x1, [sp, #0x50]
00000000000f6ac8	add	x0, sp, #0x48
00000000000f6acc	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f6ad0	ldr	x1, [sp, #0x68]
00000000000f6ad4	add	x0, sp, #0x60
00000000000f6ad8	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f6adc	ldur	x1, [x29, #-0x60]
00000000000f6ae0	sub	x0, x29, #0x68
00000000000f6ae4	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f6ae8	mov	x0, x19
00000000000f6aec	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LegacySequenceCleaner::AlignFragmentRelativeToReferenceAtom(CDFragment const&, CDAtom*, cs::PointTemplate3D<double> const&, std::__1::set<CDChemicalProperty*, std::__1::less<CDChemicalProperty*>, std::__1::allocator<CDChemicalProperty*>> const&) const`

- **符号原名**：`__ZNK21LegacySequenceCleaner36AlignFragmentRelativeToReferenceAtomERK10CDFragmentP6CDAtomRKN2cs15PointTemplate3DIdEERKNSt3__13setIP18CDChemicalPropertyNSA_4lessISD_EENSA_9allocatorISD_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：115 行

```asm
00000000000f9054	stp	x24, x23, [sp, #-0x40]!
00000000000f9058	stp	x22, x21, [sp, #0x10]
00000000000f905c	stp	x20, x19, [sp, #0x20]
00000000000f9060	stp	x29, x30, [sp, #0x30]
00000000000f9064	add	x29, sp, #0x30
00000000000f9068	sub	sp, sp, #0x2c0
00000000000f906c	cbz	x2, 0xf91d8
00000000000f9070	mov	x19, x4
00000000000f9074	mov	x21, x3
00000000000f9078	mov	x20, x1
00000000000f907c	ldr	x8, [x2]
00000000000f9080	ldr	x9, [x8, #0x1f8]
00000000000f9084	add	x8, sp, #0x20
00000000000f9088	mov	x0, x2
00000000000f908c	blr	x9
00000000000f9090	ldr	q1, [x21]
00000000000f9094	ldr	q0, [sp, #0x20]
00000000000f9098	stp	q0, q1, [sp]
00000000000f909c	sub	x8, x29, #0x48
00000000000f90a0	add	x22, x8, #0x8
00000000000f90a4	stp	xzr, xzr, [x29, #-0x40]
00000000000f90a8	stur	x22, [x29, #-0x48]
00000000000f90ac	add	x21, x20, #0xf0
00000000000f90b0	sub	x0, x29, #0x48
00000000000f90b4	mov	x1, x21
00000000000f90b8	bl	__ZN11CDObjectSetI6CDAtomE5UnionERKS_I8CDObjectE
00000000000f90bc	ldp	q1, q0, [sp]
00000000000f90c0	fsub.2d	v0, v0, v1
00000000000f90c4	mov	x8, #0x3ff0000000000000
00000000000f90c8	stp	x8, xzr, [x29, #-0x78]
00000000000f90cc	stp	xzr, x8, [x29, #-0x68]
00000000000f90d0	movi.2d	v1, #0000000000000000
00000000000f90d4	fadd.2d	v0, v0, v1
00000000000f90d8	stur	q0, [x29, #-0x58]
00000000000f90dc	ldur	x23, [x29, #-0x48]
00000000000f90e0	cmp	x23, x22
00000000000f90e4	b.eq	0xf9134
00000000000f90e8	ldr	x0, [x23, #0x20]
00000000000f90ec	ldr	x8, [x0]
00000000000f90f0	ldr	x8, [x8, #0x2e0]
00000000000f90f4	sub	x1, x29, #0x78
00000000000f90f8	blr	x8
00000000000f90fc	ldr	x9, [x23, #0x8]
00000000000f9100	cbz	x9, 0xf9114
00000000000f9104	mov	x8, x9
00000000000f9108	ldr	x9, [x9]
00000000000f910c	cbnz	x9, 0xf9104
00000000000f9110	b	0xf9128
00000000000f9114	ldr	x8, [x23, #0x10]
00000000000f9118	ldr	x9, [x8]
00000000000f911c	cmp	x9, x23
00000000000f9120	mov	x23, x8
00000000000f9124	b.ne	0xf9114
00000000000f9128	mov	x23, x8
00000000000f912c	cmp	x8, x22
00000000000f9130	b.ne	0xf90e8
00000000000f9134	ldr	x1, [x20, #0x70]
00000000000f9138	add	x0, sp, #0x20
00000000000f913c	mov	x2, x21
00000000000f9140	mov	w3, #0x0
00000000000f9144	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
00000000000f9148	ldr	x21, [x19], #0x8
00000000000f914c	cmp	x21, x19
00000000000f9150	b.eq	0xf91a4
00000000000f9154	ldr	x20, [x21, #0x20]
00000000000f9158	mov	x0, x20
00000000000f915c	bl	__ZN18CDChemicalProperty8ActivateEv
00000000000f9160	add	x1, sp, #0x20
00000000000f9164	mov	x0, x20
00000000000f9168	bl	__ZN18CDChemicalProperty12UpdateOnMoveERK11CdSelection
00000000000f916c	ldr	x9, [x21, #0x8]
00000000000f9170	cbz	x9, 0xf9184
00000000000f9174	mov	x8, x9
00000000000f9178	ldr	x9, [x9]
00000000000f917c	cbnz	x9, 0xf9174
00000000000f9180	b	0xf9198
00000000000f9184	ldr	x8, [x21, #0x10]
00000000000f9188	ldr	x9, [x8]
00000000000f918c	cmp	x9, x21
00000000000f9190	mov	x21, x8
00000000000f9194	b.ne	0xf9184
00000000000f9198	mov	x21, x8
00000000000f919c	cmp	x8, x19
00000000000f91a0	b.ne	0xf9154
00000000000f91a4	adrp	x8, 1414 ; 0x67f000
00000000000f91a8	add	x8, x8, #0x120
00000000000f91ac	add	x8, x8, #0x10
00000000000f91b0	str	x8, [sp, #0x20]
00000000000f91b4	add	x8, sp, #0x20
00000000000f91b8	add	x0, x8, #0x238
00000000000f91bc	ldr	x1, [sp, #0x260]
00000000000f91c0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f91c4	add	x0, sp, #0x20
00000000000f91c8	bl	__ZN11CdSelectionD2Ev
00000000000f91cc	ldur	x1, [x29, #-0x40]
00000000000f91d0	sub	x0, x29, #0x48
00000000000f91d4	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f91d8	add	sp, sp, #0x2c0
00000000000f91dc	ldp	x29, x30, [sp, #0x30]
00000000000f91e0	ldp	x20, x19, [sp, #0x20]
00000000000f91e4	ldp	x22, x21, [sp, #0x10]
00000000000f91e8	ldp	x24, x23, [sp], #0x40
00000000000f91ec	ret
00000000000f91f0	b	0xf91f8
00000000000f91f4	b	0xf91f8
00000000000f91f8	mov	x19, x0
00000000000f91fc	b	0xf920c
00000000000f9200	mov	x19, x0
00000000000f9204	add	x0, sp, #0x20
00000000000f9208	bl	__ZN14CdSetSelectionD1Ev
00000000000f920c	ldur	x1, [x29, #-0x40]
00000000000f9210	sub	x0, x29, #0x48
00000000000f9214	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f9218	mov	x0, x19
00000000000f921c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LegacySequenceCleaner::GetRingInfo(std::__1::vector<CDBond*, std::__1::allocator<CDBond*>> const&, CDObjectSet<CDBond>&, DerivedAtomBondTable const&, ccMolecule const*)`

- **符号原名**：`__ZN21LegacySequenceCleaner11GetRingInfoERKNSt3__16vectorIP6CDBondNS0_9allocatorIS3_EEEER11CDObjectSetIS2_ERK20DerivedAtomBondTablePK10ccMolecule`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：113 行

```asm
00000000000f8900	sub	sp, sp, #0xa0
00000000000f8904	stp	x28, x27, [sp, #0x40]
00000000000f8908	stp	x26, x25, [sp, #0x50]
00000000000f890c	stp	x24, x23, [sp, #0x60]
00000000000f8910	stp	x22, x21, [sp, #0x70]
00000000000f8914	stp	x20, x19, [sp, #0x80]
00000000000f8918	stp	x29, x30, [sp, #0x90]
00000000000f891c	add	x29, sp, #0x90
00000000000f8920	mov	x19, x4
00000000000f8924	mov	x22, x3
00000000000f8928	mov	x20, x2
00000000000f892c	mov	x21, x1
00000000000f8930	add	x8, sp, #0x20
00000000000f8934	stp	xzr, xzr, [sp, #0x28]
00000000000f8938	add	x8, x8, #0x8
00000000000f893c	str	x8, [sp, #0x20]
00000000000f8940	mov	x0, x4
00000000000f8944	mov	w1, #0x0
00000000000f8948	bl	0x574a14 ; symbol stub for: __ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000000f894c	mov	x23, x0
00000000000f8950	mov	x24, x20
00000000000f8954	ldr	x1, [x24, #0x8]!
00000000000f8958	mov	x0, x20
00000000000f895c	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f8960	str	x24, [x20]
00000000000f8964	str	xzr, [x20, #0x10]
00000000000f8968	str	xzr, [x24]
00000000000f896c	add	x8, sp, #0x8
00000000000f8970	add	x26, x8, #0x8
00000000000f8974	stp	xzr, xzr, [sp, #0x10]
00000000000f8978	str	x26, [sp, #0x8]
00000000000f897c	add	x0, sp, #0x8
00000000000f8980	add	x1, sp, #0x20
00000000000f8984	bl	__ZN11CDObjectSetI6CDBondE5UnionERKS_I8CDObjectE
00000000000f8988	ldr	x27, [sp, #0x8]
00000000000f898c	cmp	x27, x26
00000000000f8990	b.eq	0xf8a58
00000000000f8994	add	x22, x22, #0x60
00000000000f8998	add	x23, x23, #0x4c0
00000000000f899c	ldr	x24, [x27, #0x20]
00000000000f89a0	mov	x0, x22
00000000000f89a4	mov	x1, x24
00000000000f89a8	bl	0x574f30 ; symbol stub for: __ZNK20DerivedAtomBondTable20GraphObjectTwoWayMapIPK6CDBondEixES3_
00000000000f89ac	mov	x25, x0
00000000000f89b0	ldp	x9, x8, [x21]
00000000000f89b4	cmp	x9, x8
00000000000f89b8	b.eq	0xf89d8
00000000000f89bc	ldr	x10, [x9]
00000000000f89c0	cmp	x10, x24
00000000000f89c4	b.eq	0xf89d8
00000000000f89c8	add	x9, x9, #0x8
00000000000f89cc	cmp	x9, x8
00000000000f89d0	b.ne	0xf89bc
00000000000f89d4	mov	x9, x8
00000000000f89d8	cmp	x9, x8
00000000000f89dc	b.eq	0xf8a20
00000000000f89e0	tbnz	w25, #0x1f, 0xf8a20
00000000000f89e4	ldr	x8, [x19]
00000000000f89e8	ldr	x8, [x8, #0x138]
00000000000f89ec	mov	x0, x19
00000000000f89f0	blr	x8
00000000000f89f4	cmp	w0, w25
00000000000f89f8	b.le	0xf8a20
00000000000f89fc	mov	x0, x23
00000000000f8a00	mov	x1, x25
00000000000f8a04	bl	0x57517c ; symbol stub for: __ZNK5ccSet5IsMemEi
00000000000f8a08	cbz	w0, 0xf8a20
00000000000f8a0c	str	x24, [sp, #0x38]
00000000000f8a10	add	x1, sp, #0x38
00000000000f8a14	add	x2, sp, #0x38
00000000000f8a18	mov	x0, x20
00000000000f8a1c	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000f8a20	ldr	x9, [x27, #0x8]
00000000000f8a24	cbz	x9, 0xf8a38
00000000000f8a28	mov	x8, x9
00000000000f8a2c	ldr	x9, [x9]
00000000000f8a30	cbnz	x9, 0xf8a28
00000000000f8a34	b	0xf8a4c
00000000000f8a38	ldr	x8, [x27, #0x10]
00000000000f8a3c	ldr	x9, [x8]
00000000000f8a40	cmp	x9, x27
00000000000f8a44	mov	x27, x8
00000000000f8a48	b.ne	0xf8a38
00000000000f8a4c	mov	x27, x8
00000000000f8a50	cmp	x8, x26
00000000000f8a54	b.ne	0xf899c
00000000000f8a58	ldr	x1, [sp, #0x10]
00000000000f8a5c	add	x0, sp, #0x8
00000000000f8a60	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f8a64	ldr	x1, [sp, #0x28]
00000000000f8a68	add	x0, sp, #0x20
00000000000f8a6c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f8a70	ldp	x29, x30, [sp, #0x90]
00000000000f8a74	ldp	x20, x19, [sp, #0x80]
00000000000f8a78	ldp	x22, x21, [sp, #0x70]
00000000000f8a7c	ldp	x24, x23, [sp, #0x60]
00000000000f8a80	ldp	x26, x25, [sp, #0x50]
00000000000f8a84	ldp	x28, x27, [sp, #0x40]
00000000000f8a88	add	sp, sp, #0xa0
00000000000f8a8c	ret
00000000000f8a90	b	0xf8aa0
00000000000f8a94	mov	x19, x0
00000000000f8a98	b	0xf8ab0
00000000000f8a9c	b	0xf8aa0
00000000000f8aa0	mov	x19, x0
00000000000f8aa4	ldr	x1, [sp, #0x10]
00000000000f8aa8	add	x0, sp, #0x8
00000000000f8aac	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f8ab0	ldr	x1, [sp, #0x28]
00000000000f8ab4	add	x0, sp, #0x20
00000000000f8ab8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f8abc	mov	x0, x19
00000000000f8ac0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LegacySequenceCleaner::DetermineSpacing(CDFragment&, double&, double&, double&) const`

- **符号原名**：`__ZNK21LegacySequenceCleaner16DetermineSpacingER10CDFragmentRdS2_S2_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：107 行

```asm
00000000000f3678	sub	sp, sp, #0x90
00000000000f367c	stp	d9, d8, [sp, #0x40]
00000000000f3680	stp	x24, x23, [sp, #0x50]
00000000000f3684	stp	x22, x21, [sp, #0x60]
00000000000f3688	stp	x20, x19, [sp, #0x70]
00000000000f368c	stp	x29, x30, [sp, #0x80]
00000000000f3690	add	x29, sp, #0x80
00000000000f3694	mov	x20, x4
00000000000f3698	mov	x19, x3
00000000000f369c	mov	x21, x2
00000000000f36a0	mov	x23, x1
00000000000f36a4	ldr	x8, [x1, #0x70]
00000000000f36a8	ldr	x22, [x8, #0x8]
00000000000f36ac	mov	x0, x22
00000000000f36b0	mov	w1, #0x81c
00000000000f36b4	bl	__ZNK12DocumentBase14GetDrawSettingE10CDXDatumID
00000000000f36b8	bl	__ZNK9CDVariant8AsDoubleEv
00000000000f36bc	fmov	d8, d0
00000000000f36c0	mov	x0, x22
00000000000f36c4	mov	w1, #0x81a
00000000000f36c8	bl	__ZNK12DocumentBase14GetDrawSettingE10CDXDatumID
00000000000f36cc	bl	__ZNK9CDVariant5AsIntEv
00000000000f36d0	mov	x24, x0
00000000000f36d4	mov	x0, x22
00000000000f36d8	mov	w1, #0x81e
00000000000f36dc	bl	__ZNK12DocumentBase14GetDrawSettingE10CDXDatumID
00000000000f36e0	bl	__ZNK9CDVariant5AsIntEv
00000000000f36e4	mov	w8, #0x9f
00000000000f36e8	and	w2, w0, w8
00000000000f36ec	sxth	w1, w24
00000000000f36f0	add	x0, sp, #0x28
00000000000f36f4	fmov	d0, d8
00000000000f36f8	bl	__ZN4FontC1Esdh
00000000000f36fc	bl	__ZN17LocatableServiceTI11FontServiceE10GetServiceEv
00000000000f3700	add	x8, sp, #0x18
00000000000f3704	add	x1, sp, #0x28
00000000000f3708	bl	__ZN11FontService11GetMeasurerERK4Font
00000000000f370c	ldr	x24, [sp, #0x18]
00000000000f3710	adrp	x1, 1317 ; 0x618000
00000000000f3714	add	x1, x1, #0x81b ; literal pool for: "W"
00000000000f3718	mov	x0, sp
00000000000f371c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000f3720	ldr	x8, [x24]
00000000000f3724	ldr	x8, [x8, #0x28]
00000000000f3728	mov	x1, sp
00000000000f372c	mov	x0, x24
00000000000f3730	blr	x8
00000000000f3734	fmov	d8, d0
00000000000f3738	ldrsb	w8, [sp, #0x17]
00000000000f373c	tbz	w8, #0x1f, 0xf3748
00000000000f3740	ldr	x0, [sp]
00000000000f3744	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000f3748	add	x24, x23, #0x480
00000000000f374c	ldrb	w8, [x23, #0x488]
00000000000f3750	cbnz	w8, 0xf375c
00000000000f3754	mov	x0, x24
00000000000f3758	bl	__ZNK9LazyValueIdE11RecalculateEv
00000000000f375c	ldr	d0, [x24]
00000000000f3760	str	d0, [x21]
00000000000f3764	mov	x0, x22
00000000000f3768	mov	w1, #0x808
00000000000f376c	bl	__ZNK12DocumentBase14GetDrawSettingE10CDXDatumID
00000000000f3770	bl	__ZNK9CDVariant8AsDoubleEv
00000000000f3774	ldr	d1, [x21]
00000000000f3778	adrp	x8, 1176 ; 0x58b000
00000000000f377c	ldr	d2, [x8, #0x560]
00000000000f3780	fmul	d1, d1, d2
00000000000f3784	str	d1, [x19]
00000000000f3788	ldr	d2, [x21]
00000000000f378c	fadd	d1, d1, d2
00000000000f3790	str	d1, [x20]
00000000000f3794	adrp	x8, 1495 ; 0x6ca000
00000000000f3798	add	x8, x8, #0xb18
00000000000f379c	ldr	d1, [x8]
00000000000f37a0	fdiv	d1, d8, d1
00000000000f37a4	fmov	d2, #15.00000000
00000000000f37a8	fmul	d1, d1, d2
00000000000f37ac	fmov	d2, #4.00000000
00000000000f37b0	fmadd	d0, d0, d2, d1
00000000000f37b4	ldr	d1, [x19]
00000000000f37b8	fcmp	d0, d1
00000000000f37bc	fcsel	d0, d1, d0, mi
00000000000f37c0	str	d0, [x19]
00000000000f37c4	add	x8, sp, #0x18
00000000000f37c8	add	x0, x8, #0x8
00000000000f37cc	bl	__ZN5boost6detail12shared_countD2Ev
00000000000f37d0	ldp	x29, x30, [sp, #0x80]
00000000000f37d4	ldp	x20, x19, [sp, #0x70]
00000000000f37d8	ldp	x22, x21, [sp, #0x60]
00000000000f37dc	ldp	x24, x23, [sp, #0x50]
00000000000f37e0	ldp	d9, d8, [sp, #0x40]
00000000000f37e4	add	sp, sp, #0x90
00000000000f37e8	ret
00000000000f37ec	b	0xf380c
00000000000f37f0	mov	x19, x0
00000000000f37f4	ldrsb	w8, [sp, #0x17]
00000000000f37f8	tbz	w8, #0x1f, 0xf3810
00000000000f37fc	ldr	x0, [sp]
00000000000f3800	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000f3804	b	0xf3810
00000000000f3808	b	0xf380c
00000000000f380c	mov	x19, x0
00000000000f3810	add	x8, sp, #0x18
00000000000f3814	add	x0, x8, #0x8
00000000000f3818	bl	__ZN5boost6detail12shared_countD2Ev
00000000000f381c	mov	x0, x19
00000000000f3820	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LegacySequenceCleaner::GetBackboneAtomsInCurrentLine(std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>> const&, CDObjectSet<CDAtom> const&) const`

- **符号原名**：`__ZNK21LegacySequenceCleaner29GetBackboneAtomsInCurrentLineERKNSt3__16vectorIP6CDAtomNS0_9allocatorIS3_EEEERK11CDObjectSetIS2_E`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：92 行

```asm
00000000000f55d0	sub	sp, sp, #0x70
00000000000f55d4	stp	x28, x27, [sp, #0x10]
00000000000f55d8	stp	x26, x25, [sp, #0x20]
00000000000f55dc	stp	x24, x23, [sp, #0x30]
00000000000f55e0	stp	x22, x21, [sp, #0x40]
00000000000f55e4	stp	x20, x19, [sp, #0x50]
00000000000f55e8	stp	x29, x30, [sp, #0x60]
00000000000f55ec	add	x29, sp, #0x60
00000000000f55f0	mov	x19, x8
00000000000f55f4	stp	xzr, xzr, [x8]
00000000000f55f8	str	xzr, [x8, #0x10]
00000000000f55fc	ldp	x23, x8, [x1]
00000000000f5600	cmp	x23, x8
00000000000f5604	b.eq	0xf56f4
00000000000f5608	mov	x20, x2
00000000000f560c	mov	x21, x1
00000000000f5610	add	x24, x2, #0x8
00000000000f5614	add	x22, x19, #0x10
00000000000f5618	mov	x25, #0x7ffffffffffffff8
00000000000f561c	mov	x26, #0x1fffffffffffffff
00000000000f5620	ldr	x8, [x23]
00000000000f5624	str	x8, [sp, #0x8]
00000000000f5628	cbz	x8, 0xf56e4
00000000000f562c	add	x1, sp, #0x8
00000000000f5630	mov	x0, x20
00000000000f5634	bl	__ZNKSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000000f5638	cmp	x24, x0
00000000000f563c	b.eq	0xf56e4
00000000000f5640	ldp	x8, x9, [x19, #0x8]
00000000000f5644	cmp	x8, x9
00000000000f5648	b.eq	0xf565c
00000000000f564c	ldr	x9, [x23]
00000000000f5650	str	x9, [x8], #0x8
00000000000f5654	str	x8, [x19, #0x8]
00000000000f5658	b	0xf56e4
00000000000f565c	ldr	x9, [x19]
00000000000f5660	sub	x8, x8, x9
00000000000f5664	asr	x27, x8, #3
00000000000f5668	add	x9, x27, #0x1
00000000000f566c	lsr	x10, x9, #61
00000000000f5670	cbnz	x10, 0xf5714
00000000000f5674	asr	x10, x8, #2
00000000000f5678	cmp	x10, x9
00000000000f567c	csel	x9, x10, x9, hi
00000000000f5680	cmp	x8, x25
00000000000f5684	csel	x1, x9, x26, lo
00000000000f5688	cbz	x1, 0xf5698
00000000000f568c	mov	x0, x22
00000000000f5690	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP6CDAtomEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000000f5694	b	0xf569c
00000000000f5698	mov	x0, #0x0
00000000000f569c	add	x9, x0, x27, lsl #3
00000000000f56a0	ldr	x8, [x23]
00000000000f56a4	mov	x10, x9
00000000000f56a8	str	x8, [x10], #0x8
00000000000f56ac	ldp	x11, x8, [x19]
00000000000f56b0	cmp	x8, x11
00000000000f56b4	b.eq	0xf56cc
00000000000f56b8	ldr	x12, [x8, #-0x8]!
00000000000f56bc	str	x12, [x9, #-0x8]!
00000000000f56c0	cmp	x8, x11
00000000000f56c4	b.ne	0xf56b8
00000000000f56c8	ldr	x8, [x19]
00000000000f56cc	add	x11, x0, x1, lsl #3
00000000000f56d0	stp	x9, x10, [x19]
00000000000f56d4	str	x11, [x19, #0x10]
00000000000f56d8	cbz	x8, 0xf56e4
00000000000f56dc	mov	x0, x8
00000000000f56e0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000f56e4	add	x23, x23, #0x8
00000000000f56e8	ldr	x8, [x21, #0x8]
00000000000f56ec	cmp	x23, x8
00000000000f56f0	b.ne	0xf5620
00000000000f56f4	ldp	x29, x30, [sp, #0x60]
00000000000f56f8	ldp	x20, x19, [sp, #0x50]
00000000000f56fc	ldp	x22, x21, [sp, #0x40]
00000000000f5700	ldp	x24, x23, [sp, #0x30]
00000000000f5704	ldp	x26, x25, [sp, #0x20]
00000000000f5708	ldp	x28, x27, [sp, #0x10]
00000000000f570c	add	sp, sp, #0x70
00000000000f5710	ret
00000000000f5714	mov	x0, x19
00000000000f5718	bl	__ZNKSt3__16vectorIP6CDAtomNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
00000000000f571c	brk	#0x1
00000000000f5720	b	0xf5724
00000000000f5724	mov	x20, x0
00000000000f5728	ldr	x0, [x19]
00000000000f572c	cbz	x0, 0xf5738
00000000000f5730	str	x0, [x19, #0x8]
00000000000f5734	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000f5738	mov	x0, x20
00000000000f573c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LegacySequenceCleaner::ModifySequenceDisplay(Page const&, CDObjectSet<CDObject> const&, std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>> const&, std::__1::vector<CDBond*, std::__1::allocator<CDBond*>> const&, std::__1::set<CDChemicalProperty*, std::__1::less<CDChemicalProperty*>, std::__1::allocator<CDChemicalProperty*>>&, CDObjectSet<CDBond>&) const`

- **符号原名**：`__ZNK21LegacySequenceCleaner21ModifySequenceDisplayERK4PageRK11CDObjectSetI8CDObjectERKNSt3__16vectorIP6CDAtomNS8_9allocatorISB_EEEERKNS9_IP6CDBondNSC_ISI_EEEERNS8_3setIP18CDChemicalPropertyNS8_4lessISP_EENSC_ISP_EEEERS3_ISH_E`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：85 行

```asm
00000000000f3878	stp	x24, x23, [sp, #-0x40]!
00000000000f387c	stp	x22, x21, [sp, #0x10]
00000000000f3880	stp	x20, x19, [sp, #0x20]
00000000000f3884	stp	x29, x30, [sp, #0x30]
00000000000f3888	add	x29, sp, #0x30
00000000000f388c	sub	sp, sp, #0x290
00000000000f3890	ldr	x8, [x5, #0x10]
00000000000f3894	cbz	x8, 0xf3974
00000000000f3898	mov	x20, x6
00000000000f389c	mov	x21, x4
00000000000f38a0	mov	x19, x2
00000000000f38a4	mov	x22, x1
00000000000f38a8	sub	x8, x29, #0x48
00000000000f38ac	stp	xzr, xzr, [x29, #-0x40]
00000000000f38b0	add	x8, x8, #0x8
00000000000f38b4	stur	x8, [x29, #-0x48]
00000000000f38b8	sub	x0, x29, #0x48
00000000000f38bc	mov	x1, x2
00000000000f38c0	bl	__ZN11CDObjectSetI6CDBondE5UnionERKS_I8CDObjectE
00000000000f38c4	sub	x8, x29, #0x60
00000000000f38c8	stp	xzr, xzr, [x29, #-0x58]
00000000000f38cc	add	x8, x8, #0x8
00000000000f38d0	stur	x8, [x29, #-0x60]
00000000000f38d4	add	x0, sp, #0x8
00000000000f38d8	mov	x1, x22
00000000000f38dc	mov	x2, x19
00000000000f38e0	mov	w3, #0x0
00000000000f38e4	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
00000000000f38e8	add	x0, sp, #0x8
00000000000f38ec	bl	__ZNK11CdSelection23GetDerivedAtomBondTableEv
00000000000f38f0	mov	x22, x0
00000000000f38f4	add	x0, sp, #0x8
00000000000f38f8	mov	x1, #0x0
00000000000f38fc	bl	__ZNK11CdSelection13GetCcMoleculeEP20DerivedAtomBondTable
00000000000f3900	mov	x23, x0
00000000000f3904	cbz	x0, 0xf3934
00000000000f3908	sub	x3, x29, #0x48
00000000000f390c	sub	x4, x29, #0x60
00000000000f3910	mov	x1, x21
00000000000f3914	mov	x2, x20
00000000000f3918	mov	x5, x22
00000000000f391c	mov	x6, x23
00000000000f3920	bl	__ZNK21LegacySequenceCleaner20StoreAnyBondsInRingsERKNSt3__16vectorIP6CDBondNS0_9allocatorIS3_EEEER11CDObjectSetIS2_ESB_SB_RK20DerivedAtomBondTablePK10ccMolecule
00000000000f3924	mov	x1, x19
00000000000f3928	mov	x2, x22
00000000000f392c	mov	x3, x23
00000000000f3930	bl	__ZNK21LegacySequenceCleaner22UnlabelExplicitCarbonsERK11CDObjectSetI8CDObjectERK20DerivedAtomBondTablePK10ccMolecule
00000000000f3934	adrp	x8, 1420 ; 0x67f000
00000000000f3938	add	x8, x8, #0x120
00000000000f393c	add	x8, x8, #0x10
00000000000f3940	str	x8, [sp, #0x8]
00000000000f3944	add	x8, sp, #0x8
00000000000f3948	add	x0, x8, #0x238
00000000000f394c	ldr	x1, [sp, #0x248]
00000000000f3950	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f3954	add	x0, sp, #0x8
00000000000f3958	bl	__ZN11CdSelectionD2Ev
00000000000f395c	ldur	x1, [x29, #-0x58]
00000000000f3960	sub	x0, x29, #0x60
00000000000f3964	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f3968	ldur	x1, [x29, #-0x40]
00000000000f396c	sub	x0, x29, #0x48
00000000000f3970	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f3974	add	sp, sp, #0x290
00000000000f3978	ldp	x29, x30, [sp, #0x30]
00000000000f397c	ldp	x20, x19, [sp, #0x20]
00000000000f3980	ldp	x22, x21, [sp, #0x10]
00000000000f3984	ldp	x24, x23, [sp], #0x40
00000000000f3988	ret
00000000000f398c	b	0xf39a0
00000000000f3990	mov	x19, x0
00000000000f3994	b	0xf39ac
00000000000f3998	mov	x19, x0
00000000000f399c	b	0xf39b8
00000000000f39a0	mov	x19, x0
00000000000f39a4	add	x0, sp, #0x8
00000000000f39a8	bl	__ZN14CdSetSelectionD1Ev
00000000000f39ac	ldur	x1, [x29, #-0x58]
00000000000f39b0	sub	x0, x29, #0x60
00000000000f39b4	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f39b8	ldur	x1, [x29, #-0x40]
00000000000f39bc	sub	x0, x29, #0x48
00000000000f39c0	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000f39c4	mov	x0, x19
00000000000f39c8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LegacySequenceCleaner::SetPositionOfLabel(cs::PointTemplate3D<double>&, double&, CDObjectSet<CDAtom> const&, CDAtom*, CDAtom*) const`

- **符号原名**：`__ZNK21LegacySequenceCleaner18SetPositionOfLabelERN2cs15PointTemplate3DIdEERdRK11CDObjectSetI6CDAtomEPS6_SA_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：68 行

```asm
00000000000f4fe4	sub	sp, sp, #0xc0
00000000000f4fe8	stp	x22, x21, [sp, #0x90]
00000000000f4fec	stp	x20, x19, [sp, #0xa0]
00000000000f4ff0	stp	x29, x30, [sp, #0xb0]
00000000000f4ff4	add	x29, sp, #0xb0
00000000000f4ff8	mov	x21, x5
00000000000f4ffc	mov	x20, x4
00000000000f5000	mov	x22, x3
00000000000f5004	mov	x0, x5
00000000000f5008	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000000f500c	cbz	x0, 0xf50e0
00000000000f5010	mov	x19, x0
00000000000f5014	sub	x8, x29, #0x40
00000000000f5018	mov	x0, x22
00000000000f501c	mov	w1, #0x0
00000000000f5020	bl	__ZNK11CDObjectSetI6CDAtomE7GetRectEb
00000000000f5024	ldr	x8, [x21]
00000000000f5028	ldr	x9, [x8, #0x1f8]
00000000000f502c	add	x8, sp, #0x30
00000000000f5030	mov	x0, x21
00000000000f5034	blr	x9
00000000000f5038	ldr	x8, [x20]
00000000000f503c	ldr	x9, [x8, #0x1f8]
00000000000f5040	add	x8, sp, #0x10
00000000000f5044	mov	x0, x20
00000000000f5048	blr	x9
00000000000f504c	ldr	d0, [sp, #0x40]
00000000000f5050	ldr	d1, [sp, #0x20]
00000000000f5054	fadd	d0, d0, d1
00000000000f5058	fmov	d1, #0.50000000
00000000000f505c	fmul	d0, d0, d1
00000000000f5060	ldr	q1, [sp, #0x30]
00000000000f5064	ldr	q2, [sp, #0x10]
00000000000f5068	fadd.2d	v1, v1, v2
00000000000f506c	fmov.2d	v2, #0.50000000
00000000000f5070	str	q2, [sp]
00000000000f5074	fmul.2d	v1, v1, v2
00000000000f5078	str	q1, [sp, #0x50]
00000000000f507c	str	d0, [sp, #0x60]
00000000000f5080	ldr	x0, [x19, #0xe0]
00000000000f5084	ldr	x8, [x0]
00000000000f5088	ldr	x8, [x8, #0x200]
00000000000f508c	add	x1, sp, #0x50
00000000000f5090	blr	x8
00000000000f5094	add	x20, x19, #0x28
00000000000f5098	mov	x0, x20
00000000000f509c	mov	w1, #0x2
00000000000f50a0	bl	__ZN20CDPositionableObject14SetPositioningE15PositioningType
00000000000f50a4	ldr	d0, [sp, #0x60]
00000000000f50a8	ldp	q1, q2, [x29, #-0x40]
00000000000f50ac	fadd.2d	v1, v1, v2
00000000000f50b0	ldr	q2, [sp]
00000000000f50b4	fmul.2d	v1, v1, v2
00000000000f50b8	ext.16b	v1, v1, v1, #0x8
00000000000f50bc	ldr	q2, [sp, #0x50]
00000000000f50c0	fsub.2d	v1, v2, v1
00000000000f50c4	str	q1, [sp, #0x30]
00000000000f50c8	str	d0, [sp, #0x40]
00000000000f50cc	add	x1, sp, #0x30
00000000000f50d0	mov	x0, x20
00000000000f50d4	bl	__ZN20CDPositionableObject20SetPositioningOffsetERKN2cs15PointTemplate3DIdEE
00000000000f50d8	mov	x0, x19
00000000000f50dc	bl	__ZN18CDChemicalProperty10DeactivateEv
00000000000f50e0	ldp	x29, x30, [sp, #0xb0]
00000000000f50e4	ldp	x20, x19, [sp, #0xa0]
00000000000f50e8	ldp	x22, x21, [sp, #0x90]
00000000000f50ec	add	sp, sp, #0xc0
00000000000f50f0	ret
```

### `LegacySequenceCleaner::AlignResidueAlongBackbone(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, CDObjectSet<CDAtom> const&) const`

- **符号原名**：`__ZNK21LegacySequenceCleaner25AlignResidueAlongBackboneERKN2cs15PointTemplate3DIdEES4_S4_RK11CDObjectSetI6CDAtomE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：67 行

```asm
00000000000f3fdc	sub	sp, sp, #0x90
00000000000f3fe0	stp	x20, x19, [sp, #0x70]
00000000000f3fe4	stp	x29, x30, [sp, #0x80]
00000000000f3fe8	add	x29, sp, #0x80
00000000000f3fec	mov	x19, x4
00000000000f3ff0	mov	x8, #0x3ff0000000000000
00000000000f3ff4	stp	x8, xzr, [sp, #0x40]
00000000000f3ff8	stp	xzr, x8, [sp, #0x50]
00000000000f3ffc	stp	xzr, xzr, [sp, #0x60]
00000000000f4000	ldp	d0, d2, [x2]
00000000000f4004	ldp	d3, d1, [x1]
00000000000f4008	fsub	d4, d0, d3
00000000000f400c	fsub	d5, d2, d1
00000000000f4010	fmul	d5, d5, d5
00000000000f4014	fmadd	d4, d4, d4, d5
00000000000f4018	fsqrt	d5, d4
00000000000f401c	ldr	d4, [x3]
00000000000f4020	mov	x8, #0x10000000000000
00000000000f4024	fmov	d6, x8
00000000000f4028	fcmp	d5, d6
00000000000f402c	b.pl	0xf4050
00000000000f4030	fsub	d0, d4, d3
00000000000f4034	ldr	d2, [x3, #0x8]
00000000000f4038	fsub	d1, d2, d1
00000000000f403c	movi	d2, #0000000000000000
00000000000f4040	fadd	d0, d0, d2
00000000000f4044	fadd	d1, d1, d2
00000000000f4048	stp	d0, d1, [sp, #0x60]
00000000000f404c	b	0xf4080
00000000000f4050	ldr	d6, [x3, #0x8]
00000000000f4054	fadd	d5, d5, d4
00000000000f4058	stp	d3, d1, [sp, #0x30]
00000000000f405c	stp	d0, d2, [sp, #0x20]
00000000000f4060	stp	d4, d6, [sp, #0x10]
00000000000f4064	stp	d5, d6, [sp]
00000000000f4068	add	x0, sp, #0x40
00000000000f406c	add	x1, sp, #0x30
00000000000f4070	add	x2, sp, #0x20
00000000000f4074	add	x3, sp, #0x10
00000000000f4078	mov	x4, sp
00000000000f407c	bl	__ZN2cs16MatrixTemplate2DIdE10CalcMatrixERKNS_15PointTemplate2DIdEES5_S5_S5_
00000000000f4080	ldr	x20, [x19], #0x8
00000000000f4084	cmp	x20, x19
00000000000f4088	b.eq	0xf40d8
00000000000f408c	ldr	x0, [x20, #0x20]
00000000000f4090	ldr	x8, [x0]
00000000000f4094	ldr	x8, [x8, #0x2e0]
00000000000f4098	add	x1, sp, #0x40
00000000000f409c	blr	x8
00000000000f40a0	ldr	x9, [x20, #0x8]
00000000000f40a4	cbz	x9, 0xf40b8
00000000000f40a8	mov	x8, x9
00000000000f40ac	ldr	x9, [x9]
00000000000f40b0	cbnz	x9, 0xf40a8
00000000000f40b4	b	0xf40cc
00000000000f40b8	ldr	x8, [x20, #0x10]
00000000000f40bc	ldr	x9, [x8]
00000000000f40c0	cmp	x9, x20
00000000000f40c4	mov	x20, x8
00000000000f40c8	b.ne	0xf40b8
00000000000f40cc	mov	x20, x8
00000000000f40d0	cmp	x8, x19
00000000000f40d4	b.ne	0xf408c
00000000000f40d8	ldp	x29, x30, [sp, #0x80]
00000000000f40dc	ldp	x20, x19, [sp, #0x70]
00000000000f40e0	add	sp, sp, #0x90
00000000000f40e4	ret
```

### `LegacySequenceCleaner::IncrementCountsAndOffsets(int, double&, cs::PointTemplate3D<double>&, int&, int&, cs::PointTemplate3D<double>&, double&, CDAtom*, bool&, CDAtom*, CDAtom*) const`

- **符号原名**：`__ZNK21LegacySequenceCleaner25IncrementCountsAndOffsetsEiRdRN2cs15PointTemplate3DIdEERiS5_S4_S0_P6CDAtomRbS7_S7_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：64 行

```asm
00000000000f52e0	sub	sp, sp, #0x70
00000000000f52e4	stp	x26, x25, [sp, #0x20]
00000000000f52e8	stp	x24, x23, [sp, #0x30]
00000000000f52ec	stp	x22, x21, [sp, #0x40]
00000000000f52f0	stp	x20, x19, [sp, #0x50]
00000000000f52f4	stp	x29, x30, [sp, #0x60]
00000000000f52f8	add	x29, sp, #0x60
00000000000f52fc	mov	x19, x7
00000000000f5300	mov	x25, x6
00000000000f5304	mov	x22, x4
00000000000f5308	mov	x23, x3
00000000000f530c	mov	x20, x2
00000000000f5310	mov	x21, x1
00000000000f5314	ldp	x26, x24, [x29, #0x18]
00000000000f5318	ldr	x0, [x29, #0x28]
00000000000f531c	ldr	x8, [x0]
00000000000f5320	ldr	x9, [x8, #0x1f8]
00000000000f5324	add	x8, sp, #0x8
00000000000f5328	blr	x9
00000000000f532c	ldr	d0, [sp, #0x8]
00000000000f5330	str	d0, [x25]
00000000000f5334	ldur	q0, [sp, #0x10]
00000000000f5338	stur	q0, [x25, #0x8]
00000000000f533c	ldr	d0, [x23, #0x8]
00000000000f5340	str	d0, [x25, #0x8]
00000000000f5344	ldr	w8, [x22]
00000000000f5348	add	w8, w8, #0x1
00000000000f534c	str	w8, [x22]
00000000000f5350	ldrb	w9, [x26]
00000000000f5354	cbz	w9, 0xf537c
00000000000f5358	ldr	x0, [x29, #0x10]
00000000000f535c	mov	x1, x24
00000000000f5360	mov	w2, #-0x1
00000000000f5364	mov	w3, #-0x1
00000000000f5368	bl	__Z11BondBetweenPK6CDAtomS1_aa
00000000000f536c	cbz	x0, 0xf5378
00000000000f5370	mov	w1, #0x3
00000000000f5374	bl	__ZN6CDBond15SetConnectivityE15CDXConnectivity
00000000000f5378	ldr	w8, [x22]
00000000000f537c	cmp	w8, #0x1
00000000000f5380	b.ne	0xf53a4
00000000000f5384	ldr	x8, [x24]
00000000000f5388	ldr	x9, [x8, #0x1f8]
00000000000f538c	add	x8, sp, #0x8
00000000000f5390	mov	x0, x24
00000000000f5394	blr	x9
00000000000f5398	ldr	d0, [sp, #0x8]
00000000000f539c	str	d0, [x23]
00000000000f53a0	ldr	w8, [x22]
00000000000f53a4	sdiv	w9, w8, w21
00000000000f53a8	msub	w8, w9, w21, w8
00000000000f53ac	cmp	w8, #0x0
00000000000f53b0	cset	w8, eq
00000000000f53b4	strb	w8, [x26]
00000000000f53b8	ldr	d0, [x20]
00000000000f53bc	fadd	d0, d0, d0
00000000000f53c0	str	d0, [x19]
00000000000f53c4	ldp	x29, x30, [sp, #0x60]
00000000000f53c8	ldp	x20, x19, [sp, #0x50]
00000000000f53cc	ldp	x22, x21, [sp, #0x40]
00000000000f53d0	ldp	x24, x23, [sp, #0x30]
00000000000f53d4	ldp	x26, x25, [sp, #0x20]
00000000000f53d8	add	sp, sp, #0x70
00000000000f53dc	ret
```

### `LegacySequenceCleaner::AlignSidechainsAndCarbonyls(std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>> const&, CDObjectSet<CDAtom>&, double, DerivedAtomBondTable const&, ccMolecule const*, ccRingInfo const&) const`

- **符号原名**：`__ZNK21LegacySequenceCleaner27AlignSidechainsAndCarbonylsERKNSt3__16vectorIP6CDAtomNS0_9allocatorIS3_EEEER11CDObjectSetIS2_EdRK20DerivedAtomBondTablePK10ccMoleculeRK10ccRingInfo`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：58 行

```asm
00000000000f8020	sub	sp, sp, #0x70
00000000000f8024	stp	d9, d8, [sp, #0x20]
00000000000f8028	stp	x24, x23, [sp, #0x30]
00000000000f802c	stp	x22, x21, [sp, #0x40]
00000000000f8030	stp	x20, x19, [sp, #0x50]
00000000000f8034	stp	x29, x30, [sp, #0x60]
00000000000f8038	add	x29, sp, #0x60
00000000000f803c	mov	x19, x5
00000000000f8040	mov	x20, x4
00000000000f8044	mov	x21, x3
00000000000f8048	mov	x23, x2
00000000000f804c	mov	x22, x1
00000000000f8050	ldr	x24, [x23], #0x8
00000000000f8054	cmp	x24, x23
00000000000f8058	b.eq	0xf80d8
00000000000f805c	fmov	d8, d0
00000000000f8060	ldr	x0, [x24, #0x20]
00000000000f8064	ldr	x8, [x0]
00000000000f8068	ldr	x9, [x8, #0x1f8]
00000000000f806c	add	x8, sp, #0x8
00000000000f8070	blr	x9
00000000000f8074	ldr	d0, [sp, #0x10]
00000000000f8078	fsub	d0, d8, d0
00000000000f807c	fcmp	d0, #0.0
00000000000f8080	b.le	0xf80a0
00000000000f8084	fadd	d0, d0, d8
00000000000f8088	str	d0, [sp, #0x10]
00000000000f808c	ldr	x0, [x24, #0x20]
00000000000f8090	ldr	x8, [x0]
00000000000f8094	ldr	x8, [x8, #0x200]
00000000000f8098	add	x1, sp, #0x8
00000000000f809c	blr	x8
00000000000f80a0	ldr	x9, [x24, #0x8]
00000000000f80a4	cbz	x9, 0xf80b8
00000000000f80a8	mov	x8, x9
00000000000f80ac	ldr	x9, [x9]
00000000000f80b0	cbnz	x9, 0xf80a8
00000000000f80b4	b	0xf80cc
00000000000f80b8	ldr	x8, [x24, #0x10]
00000000000f80bc	ldr	x9, [x8]
00000000000f80c0	cmp	x9, x24
00000000000f80c4	mov	x24, x8
00000000000f80c8	b.ne	0xf80b8
00000000000f80cc	mov	x24, x8
00000000000f80d0	cmp	x8, x23
00000000000f80d4	b.ne	0xf8060
00000000000f80d8	mov	x1, x22
00000000000f80dc	mov	x2, x21
00000000000f80e0	mov	x3, x20
00000000000f80e4	mov	x4, x19
00000000000f80e8	bl	__ZNK21LegacySequenceCleaner27MakeSidechainsPerpendicularERKNSt3__16vectorIP6CDAtomNS0_9allocatorIS3_EEEERK20DerivedAtomBondTablePK10ccMoleculeRK10ccRingInfo
00000000000f80ec	ldp	x29, x30, [sp, #0x60]
00000000000f80f0	ldp	x20, x19, [sp, #0x50]
00000000000f80f4	ldp	x22, x21, [sp, #0x40]
00000000000f80f8	ldp	x24, x23, [sp, #0x30]
00000000000f80fc	ldp	d9, d8, [sp, #0x20]
00000000000f8100	add	sp, sp, #0x70
00000000000f8104	ret
```

### `LegacySequenceCleaner::GetStartAndEndPoints(std::__1::vector<CDBond*, std::__1::allocator<CDBond*>> const&, std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>> const&, CDAtom*, CDAtom*, CDBond*&, CDBond*&, cs::PointTemplate3D<double>&, cs::PointTemplate3D<double>&) const`

- **符号原名**：`__ZNK21LegacySequenceCleaner20GetStartAndEndPointsERKNSt3__16vectorIP6CDBondNS0_9allocatorIS3_EEEERKNS1_IP6CDAtomNS4_ISA_EEEESA_SA_RS3_SF_RN2cs15PointTemplate3DIdEESJ_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：57 行

```asm
00000000000f3ef8	sub	sp, sp, #0x60
00000000000f3efc	stp	x24, x23, [sp, #0x20]
00000000000f3f00	stp	x22, x21, [sp, #0x30]
00000000000f3f04	stp	x20, x19, [sp, #0x40]
00000000000f3f08	stp	x29, x30, [sp, #0x50]
00000000000f3f0c	add	x29, sp, #0x50
00000000000f3f10	mov	x19, x7
00000000000f3f14	mov	x20, x6
00000000000f3f18	mov	x21, x2
00000000000f3f1c	ldr	x24, [x29, #0x10]
00000000000f3f20	ldp	x9, x8, [x2]
00000000000f3f24	sub	x8, x8, x9
00000000000f3f28	cmp	x8, #0x8
00000000000f3f2c	b.ne	0xf3f6c
00000000000f3f30	str	xzr, [x5]
00000000000f3f34	str	xzr, [x20]
00000000000f3f38	ldr	x8, [x21]
00000000000f3f3c	ldr	x0, [x8]
00000000000f3f40	ldr	x8, [x0]
00000000000f3f44	ldr	x9, [x8, #0x1f8]
00000000000f3f48	mov	x8, sp
00000000000f3f4c	blr	x9
00000000000f3f50	ldp	d0, d1, [sp]
00000000000f3f54	stp	d0, d1, [x24]
00000000000f3f58	ldr	d2, [sp, #0x10]
00000000000f3f5c	str	d2, [x24, #0x10]
00000000000f3f60	stp	d0, d1, [x19]
00000000000f3f64	str	d2, [x19, #0x10]
00000000000f3f68	b	0xf3fc4
00000000000f3f6c	mov	x22, x4
00000000000f3f70	mov	x23, x1
00000000000f3f74	mov	x8, sp
00000000000f3f78	mov	x0, x1
00000000000f3f7c	mov	x1, x21
00000000000f3f80	mov	x2, x3
00000000000f3f84	mov	x3, x5
00000000000f3f88	bl	__ZN12_GLOBAL__N_125GetMidPointOfInteriorBondERKNSt3__16vectorIP6CDBondNS0_9allocatorIS3_EEEERKNS1_IP6CDAtomNS4_ISA_EEEESA_RS3_
00000000000f3f8c	ldr	q0, [sp]
00000000000f3f90	str	q0, [x19]
00000000000f3f94	ldr	d0, [sp, #0x10]
00000000000f3f98	str	d0, [x19, #0x10]
00000000000f3f9c	mov	x8, sp
00000000000f3fa0	mov	x0, x23
00000000000f3fa4	mov	x1, x21
00000000000f3fa8	mov	x2, x22
00000000000f3fac	mov	x3, x20
00000000000f3fb0	bl	__ZN12_GLOBAL__N_125GetMidPointOfInteriorBondERKNSt3__16vectorIP6CDBondNS0_9allocatorIS3_EEEERKNS1_IP6CDAtomNS4_ISA_EEEESA_RS3_
00000000000f3fb4	ldr	q0, [sp]
00000000000f3fb8	str	q0, [x24]
00000000000f3fbc	ldr	d0, [sp, #0x10]
00000000000f3fc0	str	d0, [x24, #0x10]
00000000000f3fc4	ldp	x29, x30, [sp, #0x50]
00000000000f3fc8	ldp	x20, x19, [sp, #0x40]
00000000000f3fcc	ldp	x22, x21, [sp, #0x30]
00000000000f3fd0	ldp	x24, x23, [sp, #0x20]
00000000000f3fd4	add	sp, sp, #0x60
00000000000f3fd8	ret
```

### `LegacySequenceCleaner::RepositionFragment(CDFragment&, CDAtom*, cs::PointTemplate3D<double> const&, std::__1::set<CDChemicalProperty*, std::__1::less<CDChemicalProperty*>, std::__1::allocator<CDChemicalProperty*>> const&) const`

- **符号原名**：`__ZNK21LegacySequenceCleaner18RepositionFragmentER10CDFragmentP6CDAtomRKN2cs15PointTemplate3DIdEERKNSt3__13setIP18CDChemicalPropertyNS9_4lessISC_EENS9_9allocatorISC_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：55 行

```asm
00000000000f6830	sub	sp, sp, #0x90
00000000000f6834	stp	x22, x21, [sp, #0x60]
00000000000f6838	stp	x20, x19, [sp, #0x70]
00000000000f683c	stp	x29, x30, [sp, #0x80]
00000000000f6840	add	x29, sp, #0x80
00000000000f6844	mov	x19, x1
00000000000f6848	mov	x21, x0
00000000000f684c	bl	__ZNK21LegacySequenceCleaner36AlignFragmentRelativeToReferenceAtomERK10CDFragmentP6CDAtomRKN2cs15PointTemplate3DIdEERKNSt3__13setIP18CDChemicalPropertyNSA_4lessISD_EENSA_9allocatorISD_EEEE
00000000000f6850	ldr	x8, [x19, #0x70]
00000000000f6854	ldr	x20, [x8, #0x8]
00000000000f6858	ldrb	w8, [x21, #0x8]
00000000000f685c	cbz	w8, 0xf68d4
00000000000f6860	ldr	x8, [x19]
00000000000f6864	ldr	x9, [x8, #0x1d0]
00000000000f6868	add	x8, sp, #0x20
00000000000f686c	mov	x0, x19
00000000000f6870	blr	x9
00000000000f6874	ldp	q0, q1, [sp, #0x20]
00000000000f6878	stp	q0, q1, [sp]
00000000000f687c	ldp	q0, q1, [x20, #0x240]
00000000000f6880	stp	q0, q1, [sp, #0x40]
00000000000f6884	mov	x0, sp
00000000000f6888	add	x1, sp, #0x40
00000000000f688c	bl	__ZNK2cs12RectTemplateIdE8IsWithinES1_
00000000000f6890	tbnz	w0, #0x0, 0xf68d4
00000000000f6894	mov	x8, #0x400000000000
00000000000f6898	movk	x8, #0xc07f, lsl #48
00000000000f689c	dup.2d	v0, x8
00000000000f68a0	ldp	q1, q2, [sp, #0x20]
00000000000f68a4	fadd.2d	v0, v1, v0
00000000000f68a8	mov	x8, #0x400000000000
00000000000f68ac	movk	x8, #0x407f, lsl #48
00000000000f68b0	dup.2d	v1, x8
00000000000f68b4	fadd.2d	v1, v2, v1
00000000000f68b8	stp	q0, q1, [sp, #0x20]
00000000000f68bc	ext.16b	v0, v1, v1, #0x8
00000000000f68c0	str	q0, [sp, #0x40]
00000000000f68c4	str	xzr, [sp, #0x50]
00000000000f68c8	add	x1, sp, #0x40
00000000000f68cc	mov	x0, x20
00000000000f68d0	bl	__ZN12DocumentBase11ExpandToFitERKN2cs15PointTemplate3DIdEE
00000000000f68d4	mov	x0, x19
00000000000f68d8	bl	__ZN14SequenceHelper20UpdateFragmentBoundsEP10CDFragment
00000000000f68dc	ldr	x8, [x19]
00000000000f68e0	ldr	x8, [x8, #0x348]
00000000000f68e4	mov	x0, x19
00000000000f68e8	blr	x8
00000000000f68ec	mov	x0, x20
00000000000f68f0	bl	__ZN12DocumentBase11GetMainPageEv
00000000000f68f4	bl	__ZN4Page13ModifiedLassoEv
00000000000f68f8	ldp	x29, x30, [sp, #0x80]
00000000000f68fc	ldp	x20, x19, [sp, #0x70]
00000000000f6900	ldp	x22, x21, [sp, #0x60]
00000000000f6904	add	sp, sp, #0x90
00000000000f6908	ret
```

### `LegacySequenceCleaner::ShiftResidueAtoms(cs::PointTemplate3D<double> const&, CDObjectSet<CDAtom> const&, CDAtom*) const`

- **符号原名**：`__ZNK21LegacySequenceCleaner17ShiftResidueAtomsERKN2cs15PointTemplate3DIdEERK11CDObjectSetI6CDAtomEPS6_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：47 行

```asm
00000000000f4668	sub	sp, sp, #0x70
00000000000f466c	stp	x20, x19, [sp, #0x50]
00000000000f4670	stp	x29, x30, [sp, #0x60]
00000000000f4674	add	x29, sp, #0x60
00000000000f4678	mov	x0, x3
00000000000f467c	mov	x19, x2
00000000000f4680	mov	x20, x1
00000000000f4684	ldr	x8, [x3]
00000000000f4688	ldr	x9, [x8, #0x1f8]
00000000000f468c	sub	x8, x29, #0x28
00000000000f4690	blr	x9
00000000000f4694	ldur	d0, [x29, #-0x28]
00000000000f4698	ldr	d1, [x20]
00000000000f469c	mov	x8, #0x3ff0000000000000
00000000000f46a0	stp	x8, xzr, [sp, #0x8]
00000000000f46a4	stp	xzr, x8, [sp, #0x18]
00000000000f46a8	fsub	d0, d1, d0
00000000000f46ac	movi	d1, #0000000000000000
00000000000f46b0	fadd	d0, d0, d1
00000000000f46b4	str	d0, [sp, #0x28]
00000000000f46b8	str	xzr, [sp, #0x30]
00000000000f46bc	ldr	x20, [x19], #0x8
00000000000f46c0	cmp	x20, x19
00000000000f46c4	b.eq	0xf4714
00000000000f46c8	ldr	x0, [x20, #0x20]
00000000000f46cc	ldr	x8, [x0]
00000000000f46d0	ldr	x8, [x8, #0x2e0]
00000000000f46d4	add	x1, sp, #0x8
00000000000f46d8	blr	x8
00000000000f46dc	ldr	x9, [x20, #0x8]
00000000000f46e0	cbz	x9, 0xf46f4
00000000000f46e4	mov	x8, x9
00000000000f46e8	ldr	x9, [x9]
00000000000f46ec	cbnz	x9, 0xf46e4
00000000000f46f0	b	0xf4708
00000000000f46f4	ldr	x8, [x20, #0x10]
00000000000f46f8	ldr	x9, [x8]
00000000000f46fc	cmp	x9, x20
00000000000f4700	mov	x20, x8
00000000000f4704	b.ne	0xf46f4
00000000000f4708	mov	x20, x8
00000000000f470c	cmp	x8, x19
00000000000f4710	b.ne	0xf46c8
00000000000f4714	ldp	x29, x30, [sp, #0x60]
00000000000f4718	ldp	x20, x19, [sp, #0x50]
00000000000f471c	add	sp, sp, #0x70
00000000000f4720	ret
```

### `LegacySequenceCleaner::GetPropertiesToUpdate(std::__1::set<CDChemicalProperty*, std::__1::less<CDChemicalProperty*>, std::__1::allocator<CDChemicalProperty*>>&, CDAtom*) const`

- **符号原名**：`__ZNK21LegacySequenceCleaner21GetPropertiesToUpdateERNSt3__13setIP18CDChemicalPropertyNS0_4lessIS3_EENS0_9allocatorIS3_EEEEP6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
00000000000f3824	sub	sp, sp, #0x30
00000000000f3828	stp	x20, x19, [sp, #0x10]
00000000000f382c	stp	x29, x30, [sp, #0x20]
00000000000f3830	add	x29, sp, #0x20
00000000000f3834	mov	x20, x2
00000000000f3838	mov	x19, x1
00000000000f383c	mov	x0, x2
00000000000f3840	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000000f3844	cbz	x0, 0xf3868
00000000000f3848	mov	x0, x20
00000000000f384c	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000000f3850	str	x0, [sp, #0x8]
00000000000f3854	bl	__ZN18CDChemicalProperty10DeactivateEv
00000000000f3858	add	x1, sp, #0x8
00000000000f385c	add	x2, sp, #0x8
00000000000f3860	mov	x0, x19
00000000000f3864	bl	__ZNSt3__16__treeIP18CDChemicalPropertyNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000f3868	ldp	x29, x30, [sp, #0x20]
00000000000f386c	ldp	x20, x19, [sp, #0x10]
00000000000f3870	add	sp, sp, #0x30
00000000000f3874	ret
```

### `LegacySequenceCleaner::CleanFragments(std::__1::vector<CDFragment*, std::__1::allocator<CDFragment*>> const&)`

- **符号原名**：`__ZN21LegacySequenceCleaner14CleanFragmentsERKNSt3__16vectorIP10CDFragmentNS0_9allocatorIS3_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000000f6af0	stp	x22, x21, [sp, #-0x30]!
00000000000f6af4	stp	x20, x19, [sp, #0x10]
00000000000f6af8	stp	x29, x30, [sp, #0x20]
00000000000f6afc	add	x29, sp, #0x20
00000000000f6b00	ldp	x20, x21, [x1]
00000000000f6b04	cmp	x20, x21
00000000000f6b08	b.eq	0xf6b24
00000000000f6b0c	mov	x19, x0
00000000000f6b10	ldr	x1, [x20], #0x8
00000000000f6b14	mov	x0, x19
00000000000f6b18	bl	__ZN21LegacySequenceCleaner15CleanUpFragmentER10CDFragment
00000000000f6b1c	cmp	x20, x21
00000000000f6b20	b.ne	0xf6b10
00000000000f6b24	ldp	x29, x30, [sp, #0x20]
00000000000f6b28	ldp	x20, x19, [sp, #0x10]
00000000000f6b2c	ldp	x22, x21, [sp], #0x30
00000000000f6b30	ret
```

### `LegacySequenceCleaner::LegacySequenceCleaner()`

- **符号原名**：`__ZN21LegacySequenceCleanerC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
00000000000f18c8	movi.2d	v0, #0000000000000000
00000000000f18cc	stp	q0, q0, [x0, #0x20]
00000000000f18d0	str	q0, [x0, #0x10]
00000000000f18d4	mov	x8, x0
00000000000f18d8	str	xzr, [x8, #0x48]!
00000000000f18dc	str	x8, [x0, #0x40]
00000000000f18e0	str	xzr, [x0, #0x68]
00000000000f18e4	mov	x8, x0
00000000000f18e8	str	xzr, [x8, #0x60]!
00000000000f18ec	stp	xzr, x8, [x0, #0x50]
00000000000f18f0	adrp	x8, 1426 ; 0x683000
00000000000f18f4	add	x8, x8, #0x7d8
00000000000f18f8	str	x8, [x0]
00000000000f18fc	strb	wzr, [x0, #0x8]
00000000000f1900	ret
```

### `LegacySequenceCleaner::LegacySequenceCleaner()`

- **符号原名**：`__ZN21LegacySequenceCleanerC1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
00000000000f1904	movi.2d	v0, #0000000000000000
00000000000f1908	stp	q0, q0, [x0, #0x20]
00000000000f190c	str	q0, [x0, #0x10]
00000000000f1910	mov	x8, x0
00000000000f1914	str	xzr, [x8, #0x48]!
00000000000f1918	str	x8, [x0, #0x40]
00000000000f191c	str	xzr, [x0, #0x68]
00000000000f1920	mov	x8, x0
00000000000f1924	str	xzr, [x8, #0x60]!
00000000000f1928	stp	xzr, x8, [x0, #0x50]
00000000000f192c	adrp	x8, 1426 ; 0x683000
00000000000f1930	add	x8, x8, #0x7d8
00000000000f1934	str	x8, [x0]
00000000000f1938	strb	wzr, [x0, #0x8]
00000000000f193c	ret
```

### `LegacySequenceCleaner::~LegacySequenceCleaner()`

- **符号原名**：`__ZN21LegacySequenceCleanerD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000000f9224	stp	x29, x30, [sp, #-0x10]!
00000000000f9228	mov	x29, sp
00000000000f922c	bl	__ZN15SequenceCleanerD2Ev
00000000000f9230	ldp	x29, x30, [sp], #0x10
00000000000f9234	b	0x5759a4 ; symbol stub for: __ZdlPv
```

