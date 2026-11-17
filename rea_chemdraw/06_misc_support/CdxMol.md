# 类反汇编规范：`CdxMol`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：45

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CdxMol::CdxMol()` | 1 | Trivial/Inline |
| `CdxMol::~CdxMol()` | 1 | Trivial/Inline |
| `CdxMol::CdxMol()` | 43 | Complex |
| `CdxMol::CdxMol(CdxMol const&, TransferOwnership)` | 54 | Complex |
| `CdxMol::TransferTo(CdxMol&)` | 56 | Complex |
| `CdxMol::operator=(CdxMol const&)` | 251 | Complex |
| `CdxMol::CdxMol(CdxMol const&, TransferOwnership)` | 1 | Trivial/Inline |
| `CdxMol::CdxMol(ccMoleculeOrReaction const*, TransferOwnership)` | 51 | Complex |
| `CdxMol::SetMolPart(ccMoleculeOrReaction const*, TransferOwnership, CdxMol::CcMapAction)` | 240 | Complex |
| `CdxMol::CdxMol(ccMoleculeOrReaction const*, TransferOwnership)` | 1 | Trivial/Inline |
| `CdxMol::CdxMol(CDXDocument const*, TransferOwnership, int)` | 56 | Complex |
| `CdxMol::SetCdxPart(CDXDocument const*, TransferOwnership, CdxMol::CdxMapAction)` | 69 | Complex |
| `CdxMol::CdxMol(CDXDocument const*, TransferOwnership, int)` | 1 | Trivial/Inline |
| `CdxMol::~CdxMol()` | 39 | Complex |
| `CdxMol::~CdxMol()` | 5 | Medium |
| `CdxMol::Mol(bool, ccErr**, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>*)` | 20 | Medium |
| `CdxMol::CreateMolFromCdx(ccErr**, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>*)` | 217 | Complex |
| `CdxMol::Cdx(bool, int)` | 19 | Medium |
| `CdxMol::CreateCdxFromMol(int)` | 24 | Medium |
| `CdxMol::SetTargetRect(ccRect2D const&)` | 13 | Medium |
| `CdxMol::SetDrawingSettings(ccDrawingSettings const&)` | 21 | Medium |
| `CdxMol::ClearMap()` | 12 | Medium |
| `CdxMol::DeleteMapFromCdx()` | 22 | Medium |
| `CdxMol::Name() const` | 77 | Complex |
| `CdxMol::Name(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 39 | Complex |
| `CdxMol::Empty()` | 27 | Medium |
| `CdxMol::GetFirstPage(bool) const` | 32 | Medium |
| `CdxMol::HasAtoms() const` | 57 | Complex |
| `CdxMol::IsReaction() const` | 34 | Complex |
| `CdxMol::LacksChemistry() const` | 19 | Medium |
| `CdxMol::LacksChemistryAndGraphics() const` | 46 | Complex |
| `CdxMol::ExtractMapFromCdx()` | 104 | Complex |
| `CdxMol::TakeOwnershipOfMol(bool)` | 28 | Medium |
| `CdxMol::TakeOwnershipOfCdx(bool)` | 27 | Medium |
| `CdxMol::InsertMapIntoCdx(bool)` | 54 | Complex |
| `CdxMol::IsMapStoredInsideCdx(unsigned short*, CDXObjectTag const**, std::__1::vector<unsigned char, std::__1::allocator<unsigned char>>*) const` | 137 | Complex |
| `CdxMol::CreateMapIfMissing() const` | 39 | Complex |
| `CdxMol::FindOrAddCdxColor(unsigned int)` | 35 | Complex |
| `CdxMol::SetCdxObjectsColor(CDXGraphicObject*, unsigned int)` | 279 | Complex |
| `CdxMol::Remap(std::__1::map<ccMolecule*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule*>, std::__1::allocator<std::__1::pair<ccMolecule* const, std::__1::vector<int, std::__1::allocator<int>>>>> const&, std::__1::map<ccMolecule*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule*>, std::__1::allocator<std::__1::pair<ccMolecule* const, std::__1::vector<int, std::__1::allocator<int>>>>> const&)` | 264 | Complex |
| `CdxMol::OnAlterMolpart(ccMoleculeOrReaction const*, TransferOwnership, std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<int, std::__1::allocator<int>> const&, ccSet const&, ccSet const&)` | 26 | Medium |
| `CdxMol::RandomizeAB()` | 140 | Complex |
| `CdxMol::ProvideCdxColoring(unsigned int, std::__1::map<ccMolecule const*, std::__1::vector<unsigned int, std::__1::allocator<unsigned int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<unsigned int, std::__1::allocator<unsigned int>>>>>*, std::__1::map<ccMolecule const*, std::__1::vector<unsigned int, std::__1::allocator<unsigned int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<unsigned int, std::__1::allocator<unsigned int>>>>>*, Tristate, Tristate, Tristate, Tristate)` | 407 | Complex |
| `CdxMol::WriteToDisk(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, char const*, ccErr**) const` | 361 | Complex |
| `CdxMol::IsValid() const` | 316 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CdxMol::ProvideCdxColoring(unsigned int, std::__1::map<ccMolecule const*, std::__1::vector<unsigned int, std::__1::allocator<unsigned int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<unsigned int, std::__1::allocator<unsigned int>>>>>*, std::__1::map<ccMolecule const*, std::__1::vector<unsigned int, std::__1::allocator<unsigned int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<unsigned int, std::__1::allocator<unsigned int>>>>>*, Tristate, Tristate, Tristate, Tristate)`

- **符号原名**：`__ZN6CdxMol18ProvideCdxColoringEjPNSt3__13mapIPK10ccMoleculeNS0_6vectorIjNS0_9allocatorIjEEEENS0_4lessIS4_EENS6_INS0_4pairIKS4_S8_EEEEEESG_8TristateSH_SH_SH_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：407 行

```asm
00000000003dd63c	sub	sp, sp, #0x130
00000000003dd640	stp	x28, x27, [sp, #0xd0]
00000000003dd644	stp	x26, x25, [sp, #0xe0]
00000000003dd648	stp	x24, x23, [sp, #0xf0]
00000000003dd64c	stp	x22, x21, [sp, #0x100]
00000000003dd650	stp	x20, x19, [sp, #0x110]
00000000003dd654	stp	x29, x30, [sp, #0x120]
00000000003dd658	add	x29, sp, #0x120
00000000003dd65c	mov	x21, x7
00000000003dd660	mov	x26, x6
00000000003dd664	mov	x28, x4
00000000003dd668	mov	x22, x3
00000000003dd66c	mov	x23, x2
00000000003dd670	str	w1, [sp, #0x24]
00000000003dd674	mov	x24, x0
00000000003dd678	bl	__ZNK6CdxMol8HasAtomsEv
00000000003dd67c	cbz	w0, 0x3ddbe8
00000000003dd680	ldr	x20, [x24, #0x20]
00000000003dd684	cbz	x20, 0x3dd6a8
00000000003dd688	ldr	x8, [x24, #0x18]
00000000003dd68c	adrp	x19, 1560 ; 0x9f5000
00000000003dd690	add	x19, x19, #0xdc8
00000000003dd694	cbz	x8, 0x3dd6c8
00000000003dd698	ldr	w8, [x19, #0x28]
00000000003dd69c	str	w8, [sp, #0x4c]
00000000003dd6a0	cbnz	w26, 0x3dd704
00000000003dd6a4	b	0x3dd71c
00000000003dd6a8	ldr	x8, [x24, #0x18]
00000000003dd6ac	cbz	x8, 0x3ddbe8
00000000003dd6b0	mov	x0, x24
00000000003dd6b4	mov	w1, #0x0
00000000003dd6b8	bl	__ZN6CdxMol16CreateCdxFromMolEi
00000000003dd6bc	ldr	x20, [x24, #0x20]
00000000003dd6c0	cbnz	x20, 0x3dd688
00000000003dd6c4	b	0x3ddbe8
00000000003dd6c8	mov	x0, x24
00000000003dd6cc	mov	x1, #0x0
00000000003dd6d0	mov	x2, #0x0
00000000003dd6d4	bl	__ZN6CdxMol16CreateMolFromCdxEPP5ccErrPNSt3__16vectorINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEENS8_ISA_EEEE
00000000003dd6d8	ldr	x20, [x24, #0x20]
00000000003dd6dc	ldr	w8, [x19, #0x28]
00000000003dd6e0	str	w8, [sp, #0x4c]
00000000003dd6e4	cbnz	x20, 0x3dd700
00000000003dd6e8	ldr	x8, [x24, #0x18]
00000000003dd6ec	cbz	x8, 0x3ddc08
00000000003dd6f0	mov	x0, x24
00000000003dd6f4	mov	w1, #0x0
00000000003dd6f8	bl	__ZN6CdxMol16CreateCdxFromMolEi
00000000003dd6fc	ldr	x20, [x24, #0x20]
00000000003dd700	cbz	w26, 0x3dd71c
00000000003dd704	ldr	w8, [x20, #0x228]
00000000003dd708	orr	w8, w8, #0x1000000
00000000003dd70c	str	w8, [x20, #0x228]
00000000003dd710	cmp	w26, #0x1
00000000003dd714	cset	w8, eq
00000000003dd718	strb	w8, [x20, #0xfc]
00000000003dd71c	cbz	w21, 0x3dd738
00000000003dd720	ldr	w8, [x20, #0x228]
00000000003dd724	orr	w8, w8, #0x8000000
00000000003dd728	str	w8, [x20, #0x228]
00000000003dd72c	cmp	w21, #0x1
00000000003dd730	cset	w8, eq
00000000003dd734	strb	w8, [x20, #0x102]
00000000003dd738	sub	x8, x29, #0x80
00000000003dd73c	stp	xzr, xzr, [x29, #-0x78]
00000000003dd740	add	x19, x8, #0x8
00000000003dd744	stur	x19, [x29, #-0x80]
00000000003dd748	mov	x0, x24
00000000003dd74c	bl	__ZNK6CdxMol18CreateMapIfMissingEv
00000000003dd750	ldr	x1, [x24, #0x20]
00000000003dd754	cbnz	x1, 0x3dd778
00000000003dd758	ldr	x8, [x24, #0x18]
00000000003dd75c	cbz	x8, 0x3dd774
00000000003dd760	mov	x0, x24
00000000003dd764	mov	w1, #0x0
00000000003dd768	bl	__ZN6CdxMol16CreateCdxFromMolEi
00000000003dd76c	ldr	x1, [x24, #0x20]
00000000003dd770	b	0x3dd778
00000000003dd774	mov	x1, #0x0
00000000003dd778	add	x25, x24, #0x30
00000000003dd77c	mov	x0, x25
00000000003dd780	bl	__ZNK10CdxMol_Map16GetCdxObjectListEPK9CDXObject
00000000003dd784	str	x20, [sp, #0x10]
00000000003dd788	ldr	x27, [x0], #0x8
00000000003dd78c	cmp	x27, x0
00000000003dd790	b.eq	0x3ddaac
00000000003dd794	str	x0, [sp, #0x28]
00000000003dd798	str	x19, [sp, #0x8]
00000000003dd79c	add	x8, sp, #0x50
00000000003dd7a0	add	x19, x8, #0x8
00000000003dd7a4	add	x8, sp, #0x80
00000000003dd7a8	add	x20, x8, #0x8
00000000003dd7ac	stp	w28, w26, [sp, #0x1c]
00000000003dd7b0	orr	w8, w26, w28
00000000003dd7b4	str	w8, [sp, #0x48]
00000000003dd7b8	adrp	x28, 1479 ; 0x9a4000
00000000003dd7bc	ldr	x28, [x28, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003dd7c0	str	w21, [sp, #0x3c]
00000000003dd7c4	str	x24, [sp, #0x40]
00000000003dd7c8	str	x25, [sp, #0x30]
00000000003dd7cc	ldr	x8, [x27, #0x28]
00000000003dd7d0	stur	x8, [x29, #-0x88]
00000000003dd7d4	cbz	x8, 0x3ddbdc
00000000003dd7d8	sub	x0, x29, #0x80
00000000003dd7dc	sub	x1, x29, #0x88
00000000003dd7e0	sub	x2, x29, #0x88
00000000003dd7e4	bl	__ZNSt3__16__treeIP16CDXGraphicObjectNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000003dd7e8	ldur	x1, [x29, #-0x88]
00000000003dd7ec	add	x8, sp, #0x50
00000000003dd7f0	mov	x0, x25
00000000003dd7f4	bl	__ZNK10CdxMol_Map29AtomsCorrespondingToCdxObjectEPK16CDXGraphicObject
00000000003dd7f8	ldur	x1, [x29, #-0x88]
00000000003dd7fc	add	x8, sp, #0x80
00000000003dd800	mov	x0, x25
00000000003dd804	bl	__ZNK10CdxMol_Map29BondsCorrespondingToCdxObjectEPK16CDXGraphicObject
00000000003dd808	ldr	x26, [sp, #0x50]
00000000003dd80c	cmp	x26, x19
00000000003dd810	b.eq	0x3dd8b4
00000000003dd814	mov	w21, #0x0
00000000003dd818	mov	w25, #0x7888
00000000003dd81c	movk	w25, #0xba, lsl #16
00000000003dd820	add	x24, x26, #0x20
00000000003dd824	mov	x0, x24
00000000003dd828	bl	__ZNK15ccComponentAtom7GetAtomEv
00000000003dd82c	ldrb	w8, [x0, #0x48]
00000000003dd830	tbnz	w8, #0x1, 0x3dd8bc
00000000003dd834	cbz	x23, 0x3dd878
00000000003dd838	stur	x24, [x29, #-0x60]
00000000003dd83c	sub	x3, x29, #0x60
00000000003dd840	sub	x4, x29, #0x68
00000000003dd844	mov	x0, x23
00000000003dd848	mov	x1, x24
00000000003dd84c	mov	x2, x28
00000000003dd850	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIjNS_9allocatorIjEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
00000000003dd854	ldrsw	x8, [x26, #0x28]
00000000003dd858	ldr	x9, [x0, #0x28]
00000000003dd85c	ldr	w8, [x9, x8, lsl #2]
00000000003dd860	cbz	w21, 0x3dd870
00000000003dd864	cmp	w8, w25
00000000003dd868	cinc	w21, w21, ne
00000000003dd86c	b	0x3dd878
00000000003dd870	mov	w21, #0x1
00000000003dd874	mov	x25, x8
00000000003dd878	ldr	x9, [x26, #0x8]
00000000003dd87c	cbz	x9, 0x3dd890
00000000003dd880	mov	x8, x9
00000000003dd884	ldr	x9, [x9]
00000000003dd888	cbnz	x9, 0x3dd880
00000000003dd88c	b	0x3dd8a4
00000000003dd890	ldr	x8, [x26, #0x10]
00000000003dd894	ldr	x9, [x8]
00000000003dd898	cmp	x9, x26
00000000003dd89c	mov	x26, x8
00000000003dd8a0	b.ne	0x3dd890
00000000003dd8a4	mov	x26, x8
00000000003dd8a8	cmp	x8, x19
00000000003dd8ac	b.ne	0x3dd820
00000000003dd8b0	b	0x3dd8c0
00000000003dd8b4	mov	w21, #0x0
00000000003dd8b8	b	0x3dd8d0
00000000003dd8bc	ldr	w25, [sp, #0x24]
00000000003dd8c0	mov	w8, #0x7888
00000000003dd8c4	movk	w8, #0xba, lsl #16
00000000003dd8c8	cmp	w25, w8
00000000003dd8cc	b.ne	0x3dd97c
00000000003dd8d0	ldr	x26, [sp, #0x80]
00000000003dd8d4	mov	w25, #0x7888
00000000003dd8d8	movk	w25, #0xba, lsl #16
00000000003dd8dc	cmp	x26, x20
00000000003dd8e0	b.eq	0x3dd97c
00000000003dd8e4	add	x24, x26, #0x20
00000000003dd8e8	mov	x0, x24
00000000003dd8ec	bl	__ZNK15ccComponentBond7GetBondEv
00000000003dd8f0	ldrb	w8, [x0, #0x28]
00000000003dd8f4	tbnz	w8, #0x1, 0x3dd978
00000000003dd8f8	cbz	x22, 0x3dd93c
00000000003dd8fc	stur	x24, [x29, #-0x60]
00000000003dd900	sub	x3, x29, #0x60
00000000003dd904	sub	x4, x29, #0x68
00000000003dd908	mov	x0, x22
00000000003dd90c	mov	x1, x24
00000000003dd910	mov	x2, x28
00000000003dd914	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIjNS_9allocatorIjEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
00000000003dd918	ldrsw	x8, [x26, #0x28]
00000000003dd91c	ldr	x9, [x0, #0x28]
00000000003dd920	ldr	w8, [x9, x8, lsl #2]
00000000003dd924	cbz	w21, 0x3dd934
00000000003dd928	cmp	w8, w25
00000000003dd92c	cinc	w21, w21, ne
00000000003dd930	b	0x3dd93c
00000000003dd934	mov	w21, #0x1
00000000003dd938	mov	x25, x8
00000000003dd93c	ldr	x9, [x26, #0x8]
00000000003dd940	cbz	x9, 0x3dd954
00000000003dd944	mov	x8, x9
00000000003dd948	ldr	x9, [x9]
00000000003dd94c	cbnz	x9, 0x3dd944
00000000003dd950	b	0x3dd968
00000000003dd954	ldr	x8, [x26, #0x10]
00000000003dd958	ldr	x9, [x8]
00000000003dd95c	cmp	x9, x26
00000000003dd960	mov	x26, x8
00000000003dd964	b.ne	0x3dd954
00000000003dd968	mov	x26, x8
00000000003dd96c	cmp	x8, x20
00000000003dd970	b.ne	0x3dd8e4
00000000003dd974	b	0x3dd97c
00000000003dd978	ldr	w25, [sp, #0x24]
00000000003dd97c	cmp	w21, #0x1
00000000003dd980	ldr	w9, [sp, #0x4c]
00000000003dd984	csel	w8, w9, w25, gt
00000000003dd988	cmp	w8, w9
00000000003dd98c	mov	w9, #0x7888
00000000003dd990	movk	w9, #0xba, lsl #16
00000000003dd994	csel	w2, w9, w8, eq
00000000003dd998	ldur	x1, [x29, #-0x88]
00000000003dd99c	ldr	x0, [sp, #0x40]
00000000003dd9a0	bl	__ZN6CdxMol18SetCdxObjectsColorEP16CDXGraphicObjectj
00000000003dd9a4	ldr	w21, [sp, #0x3c]
00000000003dd9a8	ldr	x25, [sp, #0x30]
00000000003dd9ac	ldr	w8, [sp, #0x48]
00000000003dd9b0	cbz	w8, 0x3dda00
00000000003dd9b4	ldur	x0, [x29, #-0x88]
00000000003dd9b8	cbz	x0, 0x3dda00
00000000003dd9bc	adrp	x1, 1514 ; 0x9c7000
00000000003dd9c0	add	x1, x1, #0x258
00000000003dd9c4	adrp	x2, 1505 ; 0x9be000
00000000003dd9c8	add	x2, x2, #0xc00
00000000003dd9cc	mov	x3, #0x0
00000000003dd9d0	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003dd9d4	cbz	x0, 0x3dda00
00000000003dd9d8	ldr	x8, [sp, #0x60]
00000000003dd9dc	cmp	x8, #0x1
00000000003dd9e0	b.ne	0x3dd9f4
00000000003dd9e4	ldr	x8, [sp, #0x50]
00000000003dd9e8	ldr	w8, [x8, #0x28]
00000000003dd9ec	add	w1, w8, #0x1
00000000003dd9f0	b	0x3dd9f8
00000000003dd9f4	mov	w1, #-0x1
00000000003dd9f8	ldp	w2, w3, [sp, #0x1c]
00000000003dd9fc	bl	__ZL12SetNodeStateP7CDXNodei8TristateS1_
00000000003dda00	cbz	w21, 0x3dda48
00000000003dda04	ldur	x0, [x29, #-0x88]
00000000003dda08	cbz	x0, 0x3dda48
00000000003dda0c	adrp	x1, 1514 ; 0x9c7000
00000000003dda10	add	x1, x1, #0x258
00000000003dda14	adrp	x2, 1528 ; 0x9d5000
00000000003dda18	add	x2, x2, #0x4f8
00000000003dda1c	mov	x3, #0x0
00000000003dda20	bl	0x889340 ; symbol stub for: ___dynamic_cast
; ... (truncated 157 instructions)
```

### `CdxMol::WriteToDisk(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, char const*, ccErr**) const`

- **符号原名**：`__ZNK6CdxMol11WriteToDiskERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPKcPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：361 行

```asm
00000000003ddd80	stp	x24, x23, [sp, #-0x40]!
00000000003ddd84	stp	x22, x21, [sp, #0x10]
00000000003ddd88	stp	x20, x19, [sp, #0x20]
00000000003ddd8c	stp	x29, x30, [sp, #0x30]
00000000003ddd90	add	x29, sp, #0x30
00000000003ddd94	mov	w9, #0x14d0
00000000003ddd98	adrp	x16, 1479 ; 0x9a4000
00000000003ddd9c	ldr	x16, [x16, #0xb50] ; literal pool symbol address: ___chkstk_darwin
00000000003ddda0	blr	x16
00000000003ddda4	sub	sp, sp, #0x1, lsl #12
00000000003ddda8	sub	sp, sp, #0x4d0
00000000003dddac	mov	x21, x2
00000000003dddb0	mov	x20, x1
00000000003dddb4	mov	x19, x0
00000000003dddb8	adrp	x8, 1479 ; 0x9a4000
00000000003dddbc	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003dddc0	ldr	x8, [x8]
00000000003dddc4	stur	x8, [x29, #-0x38]
00000000003dddc8	ldr	x8, [x0, #0x18]
00000000003dddcc	cbnz	x8, 0x3dddd8
00000000003dddd0	ldr	x8, [x19, #0x20]
00000000003dddd4	cbz	x8, 0x3ddf88
00000000003dddd8	ldrb	w8, [x20, #0x17]
00000000003ddddc	sxtb	w9, w8
00000000003ddde0	ldr	x10, [x20, #0x8]
00000000003ddde4	cmp	w9, #0x0
00000000003ddde8	csel	x22, x10, x8, lt
00000000003dddec	adrp	x8, 1555 ; 0x9f0000
00000000003dddf0	add	x8, x8, #0xf0
00000000003dddf4	ldaprb	w8, [x8]
00000000003dddf8	tbz	w8, #0x0, 0x3de1fc
00000000003dddfc	adrp	x8, 1555 ; 0x9f0000
00000000003dde00	ldrsb	w9, [x8, #0xef]
00000000003dde04	adrp	x8, 1555 ; 0x9f0000
00000000003dde08	add	x8, x8, #0xd8
00000000003dde0c	tbnz	w9, #0x1f, 0x3dde28
00000000003dde10	ldr	q0, [x8]
00000000003dde14	str	q0, [sp, #0xa0]
00000000003dde18	ldr	x8, [x8, #0x10]
00000000003dde1c	str	x8, [sp, #0xb0]
00000000003dde20	cbnz	x22, 0x3ddec0
00000000003dde24	b	0x3dde38
00000000003dde28	ldp	x1, x2, [x8]
00000000003dde2c	add	x0, sp, #0xa0
00000000003dde30	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003dde34	cbnz	x22, 0x3ddec0
00000000003dde38	bl	__Z6ccGlobv
00000000003dde3c	bl	__ZNK9ccGlobals11InteractiveEv
00000000003dde40	cbz	w0, 0x3ddec0
00000000003dde44	adrp	x8, 1560 ; 0x9f5000
00000000003dde48	add	x8, x8, #0xfc0
00000000003dde4c	ldr	x8, [x8]
00000000003dde50	cbz	x8, 0x3ddee4
00000000003dde54	add	x0, sp, #0xb8
00000000003dde58	mov	x1, x21
00000000003dde5c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003dde60	adrp	x1, 1355 ; 0x928000
00000000003dde64	add	x1, x1, #0x601 ; literal pool for: "File"
00000000003dde68	add	x0, sp, #0x20
00000000003dde6c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003dde70	add	x0, sp, #0xb8
00000000003dde74	add	x1, sp, #0x20
00000000003dde78	add	x2, sp, #0xa0
00000000003dde7c	bl	__ZN2cs13csInputStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_RS6_
00000000003dde80	cbz	w0, 0x3de1d0
00000000003dde84	ldrb	w8, [sp, #0xb7]
00000000003dde88	sxtb	w9, w8
00000000003dde8c	ldr	x10, [sp, #0xa8]
00000000003dde90	cmp	w9, #0x0
00000000003dde94	csel	x20, x10, x8, lt
00000000003dde98	ldrsb	w8, [sp, #0x37]
00000000003dde9c	tbz	w8, #0x1f, 0x3ddea8
00000000003ddea0	ldr	x0, [sp, #0x20]
00000000003ddea4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003ddea8	ldrsb	w8, [sp, #0xcf]
00000000003ddeac	tbz	w8, #0x1f, 0x3ddeb8
00000000003ddeb0	ldr	x0, [sp, #0xb8]
00000000003ddeb4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003ddeb8	cbnz	x20, 0x3ddee4
00000000003ddebc	b	0x3de1f0
00000000003ddec0	ldrb	w8, [x20, #0x17]
00000000003ddec4	sxtb	w9, w8
00000000003ddec8	ldr	x10, [x20, #0x8]
00000000003ddecc	cmp	w9, #0x0
00000000003dded0	csel	x8, x10, x8, lt
00000000003dded4	cbz	x8, 0x3ddee4
00000000003dded8	add	x0, sp, #0xa0
00000000003ddedc	mov	x1, x20
00000000003ddee0	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000003ddee4	adrp	x0, 1555 ; 0x9f0000
00000000003ddee8	add	x0, x0, #0xd8
00000000003ddeec	add	x22, sp, #0xa0
00000000003ddef0	add	x1, sp, #0xa0
00000000003ddef4	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000003ddef8	adrp	x8, 1480 ; 0x9a5000
00000000003ddefc	add	x8, x8, #0xc00
00000000003ddf00	add	x8, x8, #0x10
00000000003ddf04	str	x8, [sp, #0xb8]
00000000003ddf08	add	x21, sp, #0xb8
00000000003ddf0c	add	x20, x21, #0x8
00000000003ddf10	ldrsb	w8, [sp, #0xb7]
00000000003ddf14	ldr	x9, [sp, #0xa0]
00000000003ddf18	cmp	w8, #0x0
00000000003ddf1c	csel	x1, x9, x22, lt
00000000003ddf20	mov	w8, #0x1
00000000003ddf24	strh	w8, [sp, #0xc0]
00000000003ddf28	mov	w8, #0x1009
00000000003ddf2c	strb	wzr, [x21, x8]
00000000003ddf30	strb	wzr, [sp, #0xcc1]
00000000003ddf34	strb	wzr, [sp, #0x8c1]
00000000003ddf38	strb	wzr, [sp, #0x4c1]
00000000003ddf3c	mov	x0, x20
00000000003ddf40	bl	__ZN7DosPath4PathEPKc
00000000003ddf44	add	x21, x21, #0x9
00000000003ddf48	ldr	x8, [x19, #0x20]
00000000003ddf4c	cbz	x8, 0x3de074
00000000003ddf50	adrp	x2, 1355 ; 0x928000
00000000003ddf54	add	x2, x2, #0x606 ; literal pool for: ".cdx"
00000000003ddf58	mov	x0, x20
00000000003ddf5c	mov	w1, #0x4
00000000003ddf60	bl	__ZN7DosPath3SetENS_4PartEPKc
00000000003ddf64	ldr	x22, [x19, #0x20]
00000000003ddf68	cbnz	x22, 0x3ddfc0
00000000003ddf6c	ldr	x8, [x19, #0x18]
00000000003ddf70	cbz	x8, 0x3ddfbc
00000000003ddf74	mov	x0, x19
00000000003ddf78	mov	w1, #0x0
00000000003ddf7c	bl	__ZN6CdxMol16CreateCdxFromMolEi
00000000003ddf80	ldr	x22, [x19, #0x20]
00000000003ddf84	b	0x3ddfc0
00000000003ddf88	mov	x22, x3
00000000003ddf8c	adrp	x1, 1355 ; 0x928000
00000000003ddf90	add	x1, x1, #0x5e6 ; literal pool for: "Empty structure"
00000000003ddf94	add	x0, sp, #0xb8
00000000003ddf98	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003ddf9c	add	x1, sp, #0xb8
00000000003ddfa0	mov	x0, x22
00000000003ddfa4	bl	__Z6SetFREPP5ccErrRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
00000000003ddfa8	mov	x19, x0
00000000003ddfac	ldrsb	w8, [sp, #0xcf]
00000000003ddfb0	tbz	w8, #0x1f, 0x3de198
00000000003ddfb4	ldr	x0, [sp, #0xb8]
00000000003ddfb8	b	0x3de194
00000000003ddfbc	mov	x22, #0x0
00000000003ddfc0	add	x23, sp, #0x20
00000000003ddfc4	add	x0, sp, #0x20
00000000003ddfc8	mov	x1, x21
00000000003ddfcc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003ddfd0	ldrsb	w8, [sp, #0x37]
00000000003ddfd4	ldr	x9, [sp, #0x20]
00000000003ddfd8	cmp	w8, #0x0
00000000003ddfdc	csel	x1, x9, x23, lt
00000000003ddfe0	mov	x0, x22
00000000003ddfe4	mov	x2, #0x0
00000000003ddfe8	bl	__Z16WriteCdxDiskFilePK11CDXDocumentPKcPNSt3__112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEE
00000000003ddfec	ldrsb	w8, [sp, #0x37]
00000000003ddff0	tbz	w8, #0x1f, 0x3ddffc
00000000003ddff4	ldr	x0, [sp, #0x20]
00000000003ddff8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003ddffc	adrp	x2, 1355 ; 0x928000
00000000003de000	add	x2, x2, #0x60b ; literal pool for: ".xml"
00000000003de004	mov	x0, x20
00000000003de008	mov	w1, #0x4
00000000003de00c	bl	__ZN7DosPath3SetENS_4PartEPKc
00000000003de010	ldr	x22, [x19, #0x20]
00000000003de014	cbnz	x22, 0x3de038
00000000003de018	ldr	x8, [x19, #0x18]
00000000003de01c	cbz	x8, 0x3de034
00000000003de020	mov	x0, x19
00000000003de024	mov	w1, #0x0
00000000003de028	bl	__ZN6CdxMol16CreateCdxFromMolEi
00000000003de02c	ldr	x22, [x19, #0x20]
00000000003de030	b	0x3de038
00000000003de034	mov	x22, #0x0
00000000003de038	add	x23, sp, #0x20
00000000003de03c	add	x0, sp, #0x20
00000000003de040	mov	x1, x21
00000000003de044	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003de048	ldrsb	w8, [sp, #0x37]
00000000003de04c	ldr	x9, [sp, #0x20]
00000000003de050	cmp	w8, #0x0
00000000003de054	csel	x1, x9, x23, lt
00000000003de058	mov	x0, x22
00000000003de05c	mov	x2, #0x0
00000000003de060	bl	__Z18WriteCdxmlDiskFilePK11CDXDocumentPKcPNSt3__112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEE
00000000003de064	ldrsb	w8, [sp, #0x37]
00000000003de068	tbz	w8, #0x1f, 0x3de074
00000000003de06c	ldr	x0, [sp, #0x20]
00000000003de070	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003de074	ldr	x8, [x19, #0x18]
00000000003de078	cbz	x8, 0x3de184
00000000003de07c	adrp	x2, 1354 ; 0x928000
00000000003de080	add	x2, x2, #0x610 ; literal pool for: ".ccStr"
00000000003de084	mov	x0, x20
00000000003de088	mov	w1, #0x4
00000000003de08c	bl	__ZN7DosPath3SetENS_4PartEPKc
00000000003de090	add	x20, sp, #0x8
00000000003de094	add	x0, sp, #0x8
00000000003de098	mov	x1, x21
00000000003de09c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003de0a0	ldrsb	w8, [sp, #0x1f]
00000000003de0a4	ldr	x9, [sp, #0x8]
00000000003de0a8	cmp	w8, #0x0
00000000003de0ac	csel	x2, x9, x20, lt
00000000003de0b0	adrp	x20, 1559 ; 0x9f5000
00000000003de0b4	add	x20, x20, #0x968
00000000003de0b8	add	x0, sp, #0x20
00000000003de0bc	mov	x1, x20
00000000003de0c0	mov	w3, #0x0
00000000003de0c4	bl	__ZN14ccDivertOutputC1ER8ccOutputPKcNS0_10AppendModeE
00000000003de0c8	ldrsb	w8, [sp, #0x1f]
00000000003de0cc	tbz	w8, #0x1f, 0x3de0d8
00000000003de0d0	ldr	x0, [sp, #0x8]
00000000003de0d4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003de0d8	ldr	w8, [x20, #0x74]
00000000003de0dc	cbnz	w8, 0x3de14c
00000000003de0e0	add	x0, x20, #0x78
00000000003de0e4	bl	__Z6ccTIMERNSt3__113basic_ostreamIcNS_11char_traitsIcEEEE
00000000003de0e8	ldr	w8, [x20, #0x74]
00000000003de0ec	cbnz	w8, 0x3de14c
00000000003de0f0	mov	x8, x20
00000000003de0f4	ldr	x9, [x8, #0x78]!
00000000003de0f8	ldur	x9, [x9, #-0x18]
00000000003de0fc	add	x0, x8, x9
00000000003de100	add	x8, sp, #0x8
00000000003de104	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000003de108	adrp	x1, 1478 ; 0x9a4000
00000000003de10c	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000003de110	add	x0, sp, #0x8
00000000003de114	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000003de118	ldr	x8, [x0]
00000000003de11c	ldr	x8, [x8, #0x38]
00000000003de120	mov	w1, #0xa
00000000003de124	blr	x8
00000000003de128	mov	x21, x0
00000000003de12c	add	x0, sp, #0x8
00000000003de130	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000003de134	add	x20, x20, #0x78
00000000003de138	mov	x0, x20
00000000003de13c	mov	x1, x21
00000000003de140	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000003de144	mov	x0, x20
00000000003de148	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000003de14c	ldr	x0, [x19, #0x18]
00000000003de150	cbnz	x0, 0x3de168
00000000003de154	mov	x0, x19
00000000003de158	mov	x1, #0x0
00000000003de15c	mov	x2, #0x0
00000000003de160	bl	__ZN6CdxMol16CreateMolFromCdxEPP5ccErrPNSt3__16vectorINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEENS8_ISA_EEEE
00000000003de164	ldr	x0, [x19, #0x18]
; ... (truncated 111 instructions)
```

### `CdxMol::IsValid() const`

- **符号原名**：`__ZNK6CdxMol7IsValidEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：316 行

```asm
00000000003de324	sub	sp, sp, #0x90
00000000003de328	stp	x26, x25, [sp, #0x40]
00000000003de32c	stp	x24, x23, [sp, #0x50]
00000000003de330	stp	x22, x21, [sp, #0x60]
00000000003de334	stp	x20, x19, [sp, #0x70]
00000000003de338	stp	x29, x30, [sp, #0x80]
00000000003de33c	add	x29, sp, #0x80
00000000003de340	mov	x19, x0
00000000003de344	ldr	x0, [x0, #0x18]
00000000003de348	cbz	x0, 0x3de35c
00000000003de34c	ldr	x8, [x0]
00000000003de350	ldr	x8, [x8, #0x10]
00000000003de354	blr	x8
00000000003de358	cbz	w0, 0x3de3a8
00000000003de35c	add	x8, sp, #0x28
00000000003de360	add	x8, x8, #0x8
00000000003de364	stp	xzr, xzr, [sp, #0x30]
00000000003de368	str	x8, [sp, #0x28]
00000000003de36c	ldr	x0, [x19, #0x20]
00000000003de370	cbz	x0, 0x3de380
00000000003de374	add	x1, sp, #0x28
00000000003de378	bl	__Z10CDXIsValidPK9CDXObjectPNSt3__13setIS1_NS2_4lessIS1_EENS2_9allocatorIS1_EEEE
00000000003de37c	tbz	w0, #0x0, 0x3de7a0
00000000003de380	ldr	w8, [x19, #0x28]
00000000003de384	cmp	w8, #0x2
00000000003de388	b.eq	0x3de3b0
00000000003de38c	cmp	w8, #0x1
00000000003de390	b.ne	0x3de3b8
00000000003de394	ldr	x8, [x19, #0x18]
00000000003de398	cbnz	x8, 0x3de3b8
00000000003de39c	ldr	x8, [x19, #0x20]
00000000003de3a0	cbnz	x8, 0x3de7a0
00000000003de3a4	b	0x3de3b8
00000000003de3a8	mov	w19, #0x0
00000000003de3ac	b	0x3de7b0
00000000003de3b0	ldr	x8, [x19, #0x20]
00000000003de3b4	cbz	x8, 0x3de4f0
00000000003de3b8	ldr	x8, [x19, #0x40]
00000000003de3bc	cbz	x8, 0x3de78c
00000000003de3c0	ldr	x0, [x19, #0x18]
00000000003de3c4	cbz	x0, 0x3de7a0
00000000003de3c8	ldr	x8, [x19, #0x20]
00000000003de3cc	cbz	x8, 0x3de7a0
00000000003de3d0	add	x8, sp, #0x10
00000000003de3d4	add	x23, x8, #0x8
00000000003de3d8	stp	xzr, xzr, [sp, #0x18]
00000000003de3dc	str	x23, [sp, #0x10]
00000000003de3e0	ldr	x8, [x0]
00000000003de3e4	ldr	x8, [x8, #0xd0]
00000000003de3e8	mov	x1, #0x0
00000000003de3ec	blr	x8
00000000003de3f0	str	x0, [sp, #0x8]
00000000003de3f4	cbz	x0, 0x3de438
00000000003de3f8	add	x0, sp, #0x10
00000000003de3fc	add	x1, sp, #0x8
00000000003de400	add	x2, sp, #0x8
00000000003de404	bl	__ZNSt3__16__treeIPK10ccMoleculeNS_4lessIS3_EENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS3_JRKS3_EEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
00000000003de408	ldr	x0, [x19, #0x18]
00000000003de40c	cbnz	x0, 0x3de424
00000000003de410	mov	x0, x19
00000000003de414	mov	x1, #0x0
00000000003de418	mov	x2, #0x0
00000000003de41c	bl	__ZN6CdxMol16CreateMolFromCdxEPP5ccErrPNSt3__16vectorINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEENS8_ISA_EEEE
00000000003de420	ldr	x0, [x19, #0x18]
00000000003de424	ldr	x1, [sp, #0x8]
00000000003de428	ldr	x8, [x0]
00000000003de42c	ldr	x8, [x8, #0xd0]
00000000003de430	blr	x8
00000000003de434	b	0x3de3f0
00000000003de438	mov	x20, x19
00000000003de43c	ldr	x9, [x20, #0x30]!
00000000003de440	add	x21, x20, #0x8
00000000003de444	cmp	x9, x21
00000000003de448	b.eq	0x3de4fc
00000000003de44c	ldr	x8, [sp, #0x18]
00000000003de450	cbz	x8, 0x3de794
00000000003de454	mov	w22, #0x0
00000000003de458	ldr	x10, [x9, #0x20]
00000000003de45c	mov	x14, x23
00000000003de460	mov	x15, x8
00000000003de464	mov	x11, x15
00000000003de468	mov	x12, x14
00000000003de46c	ldr	x13, [x15, #0x20]
00000000003de470	add	x14, x15, #0x8
00000000003de474	cmp	x13, x10
00000000003de478	csel	x15, x14, x15, lo
00000000003de47c	csel	x14, x12, x11, lo
00000000003de480	ldr	x15, [x15]
00000000003de484	cbnz	x15, 0x3de464
00000000003de488	cmp	x14, x23
00000000003de48c	b.eq	0x3de794
00000000003de490	cmp	x13, x10
00000000003de494	csel	x11, x12, x11, lo
00000000003de498	ldr	x11, [x11, #0x20]
00000000003de49c	cmp	x10, x11
00000000003de4a0	b.lo	0x3de794
00000000003de4a4	ldp	x11, x10, [x9, #0x28]
00000000003de4a8	sub	x10, x10, x11
00000000003de4ac	ldr	x12, [x9, #0x8]
00000000003de4b0	cbz	x12, 0x3de4c4
00000000003de4b4	mov	x11, x12
00000000003de4b8	ldr	x12, [x12]
00000000003de4bc	cbnz	x12, 0x3de4b4
00000000003de4c0	b	0x3de4d8
00000000003de4c4	ldr	x11, [x9, #0x10]
00000000003de4c8	ldr	x12, [x11]
00000000003de4cc	cmp	x12, x9
00000000003de4d0	mov	x9, x11
00000000003de4d4	b.ne	0x3de4c4
00000000003de4d8	lsr	x9, x10, #2
00000000003de4dc	add	w22, w22, w9
00000000003de4e0	mov	x9, x11
00000000003de4e4	cmp	x11, x21
00000000003de4e8	b.ne	0x3de458
00000000003de4ec	b	0x3de500
00000000003de4f0	ldr	x8, [x19, #0x18]
00000000003de4f4	cbnz	x8, 0x3de7a0
00000000003de4f8	b	0x3de3b8
00000000003de4fc	mov	w22, #0x0
00000000003de500	ldr	x0, [x19, #0x18]
00000000003de504	cbnz	x0, 0x3de51c
00000000003de508	mov	x0, x19
00000000003de50c	mov	x1, #0x0
00000000003de510	mov	x2, #0x0
00000000003de514	bl	__ZN6CdxMol16CreateMolFromCdxEPP5ccErrPNSt3__16vectorINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEENS8_ISA_EEEE
00000000003de518	ldr	x0, [x19, #0x18]
00000000003de51c	ldr	x8, [x0]
00000000003de520	ldr	x8, [x8, #0x130]
00000000003de524	blr	x8
00000000003de528	cmp	w0, w22
00000000003de52c	b.ne	0x3de794
00000000003de530	ldr	x9, [x19, #0x48]
00000000003de534	add	x22, x19, #0x50
00000000003de538	cmp	x9, x22
00000000003de53c	b.eq	0x3de5e4
00000000003de540	ldr	x8, [sp, #0x18]
00000000003de544	cbz	x8, 0x3de794
00000000003de548	mov	w24, #0x0
00000000003de54c	ldr	x10, [x9, #0x20]
00000000003de550	mov	x14, x23
00000000003de554	mov	x15, x8
00000000003de558	mov	x11, x15
00000000003de55c	mov	x12, x14
00000000003de560	ldr	x13, [x15, #0x20]
00000000003de564	add	x14, x15, #0x8
00000000003de568	cmp	x13, x10
00000000003de56c	csel	x15, x14, x15, lo
00000000003de570	csel	x14, x12, x11, lo
00000000003de574	ldr	x15, [x15]
00000000003de578	cbnz	x15, 0x3de558
00000000003de57c	cmp	x14, x23
00000000003de580	b.eq	0x3de794
00000000003de584	cmp	x13, x10
00000000003de588	csel	x11, x12, x11, lo
00000000003de58c	ldr	x11, [x11, #0x20]
00000000003de590	cmp	x10, x11
00000000003de594	b.lo	0x3de794
00000000003de598	ldp	x11, x10, [x9, #0x28]
00000000003de59c	sub	x10, x10, x11
00000000003de5a0	ldr	x12, [x9, #0x8]
00000000003de5a4	cbz	x12, 0x3de5b8
00000000003de5a8	mov	x11, x12
00000000003de5ac	ldr	x12, [x12]
00000000003de5b0	cbnz	x12, 0x3de5a8
00000000003de5b4	b	0x3de5cc
00000000003de5b8	ldr	x11, [x9, #0x10]
00000000003de5bc	ldr	x12, [x11]
00000000003de5c0	cmp	x12, x9
00000000003de5c4	mov	x9, x11
00000000003de5c8	b.ne	0x3de5b8
00000000003de5cc	lsr	x9, x10, #2
00000000003de5d0	add	w24, w24, w9
00000000003de5d4	mov	x9, x11
00000000003de5d8	cmp	x11, x22
00000000003de5dc	b.ne	0x3de54c
00000000003de5e0	b	0x3de5e8
00000000003de5e4	mov	w24, #0x0
00000000003de5e8	ldr	x0, [x19, #0x18]
00000000003de5ec	cbnz	x0, 0x3de604
00000000003de5f0	mov	x0, x19
00000000003de5f4	mov	x1, #0x0
00000000003de5f8	mov	x2, #0x0
00000000003de5fc	bl	__ZN6CdxMol16CreateMolFromCdxEPP5ccErrPNSt3__16vectorINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEENS8_ISA_EEEE
00000000003de600	ldr	x0, [x19, #0x18]
00000000003de604	ldr	x8, [x0]
00000000003de608	ldr	x8, [x8, #0x138]
00000000003de60c	blr	x8
00000000003de610	cmp	w0, w24
00000000003de614	b.ne	0x3de794
00000000003de618	ldr	x1, [x19, #0x20]
00000000003de61c	cbnz	x1, 0x3de640
00000000003de620	ldr	x8, [x19, #0x18]
00000000003de624	cbz	x8, 0x3de63c
00000000003de628	mov	x0, x19
00000000003de62c	mov	w1, #0x0
00000000003de630	bl	__ZN6CdxMol16CreateCdxFromMolEi
00000000003de634	ldr	x1, [x19, #0x20]
00000000003de638	b	0x3de640
00000000003de63c	mov	x1, #0x0
00000000003de640	mov	x0, x20
00000000003de644	bl	__ZNK10CdxMol_Map16GetCdxObjectListEPK9CDXObject
00000000003de648	ldr	x23, [x20]
00000000003de64c	cmp	x23, x21
00000000003de650	b.eq	0x3de6e4
00000000003de654	ldp	x24, x8, [x23, #0x28]
00000000003de658	cmp	x24, x8
00000000003de65c	b.eq	0x3de6ac
00000000003de660	mov	w25, #0x0
00000000003de664	ldr	x0, [x23, #0x20]
00000000003de668	ldr	x8, [x0]
00000000003de66c	ldr	x8, [x8, #0x130]
00000000003de670	blr	x8
00000000003de674	cmp	w0, w25
00000000003de678	b.le	0x3de794
00000000003de67c	ldr	w1, [x24]
00000000003de680	mov	x0, x20
00000000003de684	bl	__ZNK10CdxMol_Map19GetCDXGraphicObjectEi
00000000003de688	cbz	x0, 0x3de698
00000000003de68c	add	x1, sp, #0x28
00000000003de690	bl	__Z10CDXIsValidPK9CDXObjectPNSt3__13setIS1_NS2_4lessIS1_EENS2_9allocatorIS1_EEEE
00000000003de694	tbz	w0, #0x0, 0x3de794
00000000003de698	add	x24, x24, #0x4
00000000003de69c	add	w25, w25, #0x1
00000000003de6a0	ldr	x8, [x23, #0x30]
00000000003de6a4	cmp	x24, x8
00000000003de6a8	b.ne	0x3de664
00000000003de6ac	ldr	x9, [x23, #0x8]
00000000003de6b0	cbz	x9, 0x3de6c4
00000000003de6b4	mov	x8, x9
00000000003de6b8	ldr	x9, [x9]
00000000003de6bc	cbnz	x9, 0x3de6b4
00000000003de6c0	b	0x3de6d8
00000000003de6c4	ldr	x8, [x23, #0x10]
00000000003de6c8	ldr	x9, [x8]
00000000003de6cc	cmp	x9, x23
00000000003de6d0	mov	x23, x8
00000000003de6d4	b.ne	0x3de6c4
00000000003de6d8	mov	x23, x8
00000000003de6dc	cmp	x8, x21
00000000003de6e0	b.ne	0x3de654
00000000003de6e4	ldr	x19, [x19, #0x48]
00000000003de6e8	cmp	x19, x22
00000000003de6ec	b.eq	0x3de780
00000000003de6f0	ldp	x21, x8, [x19, #0x28]
00000000003de6f4	cmp	x21, x8
00000000003de6f8	b.eq	0x3de748
00000000003de6fc	mov	w23, #0x0
00000000003de700	ldr	x0, [x19, #0x20]
00000000003de704	ldr	x8, [x0]
00000000003de708	ldr	x8, [x8, #0x138]
; ... (truncated 66 instructions)
```

### `CdxMol::SetCdxObjectsColor(CDXGraphicObject*, unsigned int)`

- **符号原名**：`__ZN6CdxMol18SetCdxObjectsColorEP16CDXGraphicObjectj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：279 行

```asm
00000000003dc9f4	sub	sp, sp, #0xc0
00000000003dc9f8	stp	x28, x27, [sp, #0x60]
00000000003dc9fc	stp	x26, x25, [sp, #0x70]
00000000003dca00	stp	x24, x23, [sp, #0x80]
00000000003dca04	stp	x22, x21, [sp, #0x90]
00000000003dca08	stp	x20, x19, [sp, #0xa0]
00000000003dca0c	stp	x29, x30, [sp, #0xb0]
00000000003dca10	add	x29, sp, #0xb0
00000000003dca14	cbz	x1, 0x3dcdfc
00000000003dca18	mov	x19, x2
00000000003dca1c	mov	x21, x1
00000000003dca20	mov	w8, #0x7888
00000000003dca24	movk	w8, #0xba, lsl #16
00000000003dca28	cmp	w2, w8
00000000003dca2c	b.ne	0x3dca44
00000000003dca30	mov	w20, #0x0
00000000003dca34	ldr	w8, [x21, #0xf0]
00000000003dca38	and	w8, w8, #0xffffffef
00000000003dca3c	str	w8, [x21, #0xf0]
00000000003dca40	b	0x3dca60
00000000003dca44	mov	x1, x19
00000000003dca48	bl	__ZN6CdxMol17FindOrAddCdxColorEj
00000000003dca4c	mov	x20, x0
00000000003dca50	ldr	w8, [x21, #0xf0]
00000000003dca54	orr	w8, w8, #0x10
00000000003dca58	str	w8, [x21, #0xf0]
00000000003dca5c	strh	w0, [x21, #0x5a]
00000000003dca60	str	x21, [sp, #0x8]
00000000003dca64	mov	x0, x21
00000000003dca68	mov	w1, #0x8006
00000000003dca6c	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
00000000003dca70	cmp	x0, x1
00000000003dca74	b.eq	0x3dcc04
00000000003dca78	mov	x24, x0
00000000003dca7c	mov	x22, x1
00000000003dca80	add	x8, sp, #0x30
00000000003dca84	add	x23, x8, #0x18
00000000003dca88	mov	w28, #0x7888
00000000003dca8c	movk	w28, #0xba, lsl #16
00000000003dca90	mov	x27, #0x6db7
00000000003dca94	movk	x27, #0xb6db, lsl #16
00000000003dca98	movk	x27, #0xdb6d, lsl #32
00000000003dca9c	movk	x27, #0x6db6, lsl #48
00000000003dcaa0	mov	x21, #0x4925
00000000003dcaa4	movk	x21, #0x2492, lsl #16
00000000003dcaa8	movk	x21, #0x9249, lsl #32
00000000003dcaac	movk	x21, #0x4924, lsl #48
00000000003dcab0	adrp	x8, 1404 ; 0x958000
00000000003dcab4	ldr	q1, [x8, #0x5c0]
00000000003dcab8	mov	w8, #0x2
00000000003dcabc	dup.2d	v0, x8
00000000003dcac0	stp	q1, q0, [sp, #0x10]
00000000003dcac4	ldr	x25, [x24, #0x28]
00000000003dcac8	cmp	w19, w28
00000000003dcacc	b.eq	0x3dcae0
00000000003dcad0	ldr	w8, [x25, #0xf0]
00000000003dcad4	orr	w8, w8, #0x10
00000000003dcad8	str	w8, [x25, #0xf0]
00000000003dcadc	strh	w20, [x25, #0x5a]
00000000003dcae0	mov	x0, x25
00000000003dcae4	bl	__ZNK7CDXText7GetTextEv
00000000003dcae8	mov	x26, x0
00000000003dcaec	ldrsb	w8, [x0, #0x17]
00000000003dcaf0	tbnz	w8, #0x1f, 0x3dcb08
00000000003dcaf4	ldr	q0, [x26]
00000000003dcaf8	ldr	x8, [x26, #0x10]
00000000003dcafc	str	x8, [sp, #0x40]
00000000003dcb00	str	q0, [sp, #0x30]
00000000003dcb04	b	0x3dcb14
00000000003dcb08	ldp	x1, x2, [x26]
00000000003dcb0c	add	x0, sp, #0x30
00000000003dcb10	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003dcb14	stp	xzr, xzr, [x23, #0x8]
00000000003dcb18	str	xzr, [x23]
00000000003dcb1c	ldp	x1, x2, [x26, #0x18]
00000000003dcb20	sub	x8, x2, x1
00000000003dcb24	asr	x8, x8, #1
00000000003dcb28	mul	x3, x8, x27
00000000003dcb2c	mov	x0, x23
00000000003dcb30	bl	__ZNSt3__16vectorI8CDXStyleNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
00000000003dcb34	ldp	x9, x8, [sp, #0x48]
00000000003dcb38	subs	x8, x8, x9
00000000003dcb3c	b.eq	0x3dcba0
00000000003dcb40	smulh	x8, x8, x21
00000000003dcb44	asr	x10, x8, #2
00000000003dcb48	add	x8, x10, x8, lsr #63
00000000003dcb4c	cmp	x8, #0x1
00000000003dcb50	csinc	x10, x8, xzr, hi
00000000003dcb54	add	x8, x10, #0x1
00000000003dcb58	and	x8, x8, #0xfffffffffffffffe
00000000003dcb5c	sub	x10, x10, #0x1
00000000003dcb60	dup.2d	v0, x10
00000000003dcb64	add	x9, x9, #0x16
00000000003dcb68	ldr	q1, [sp, #0x10]
00000000003dcb6c	cmhs.2d	v2, v0, v1
00000000003dcb70	xtn.2s	v2, v2
00000000003dcb74	fmov	w10, s2
00000000003dcb78	tbz	w10, #0x0, 0x3dcb80
00000000003dcb7c	sturh	w20, [x9, #-0xe]
00000000003dcb80	mov.s	w10, v2[1]
00000000003dcb84	tbz	w10, #0x0, 0x3dcb8c
00000000003dcb88	strh	w20, [x9]
00000000003dcb8c	ldr	q2, [sp, #0x20]
00000000003dcb90	add.2d	v1, v1, v2
00000000003dcb94	add	x9, x9, #0x1c
00000000003dcb98	subs	x8, x8, #0x2
00000000003dcb9c	b.ne	0x3dcb6c
00000000003dcba0	add	x1, sp, #0x30
00000000003dcba4	mov	x0, x25
00000000003dcba8	bl	__ZN7CDXText7SetTextERK9CDXString
00000000003dcbac	ldr	x0, [sp, #0x48]
00000000003dcbb0	cbz	x0, 0x3dcbbc
00000000003dcbb4	str	x0, [sp, #0x50]
00000000003dcbb8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003dcbbc	ldrsb	w8, [sp, #0x47]
00000000003dcbc0	tbz	w8, #0x1f, 0x3dcbcc
00000000003dcbc4	ldr	x0, [sp, #0x30]
00000000003dcbc8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003dcbcc	ldr	x9, [x24, #0x8]
00000000003dcbd0	cbz	x9, 0x3dcbe4
00000000003dcbd4	mov	x8, x9
00000000003dcbd8	ldr	x9, [x9]
00000000003dcbdc	cbnz	x9, 0x3dcbd4
00000000003dcbe0	b	0x3dcbf8
00000000003dcbe4	ldr	x8, [x24, #0x10]
00000000003dcbe8	ldr	x9, [x8]
00000000003dcbec	cmp	x9, x24
00000000003dcbf0	mov	x24, x8
00000000003dcbf4	b.ne	0x3dcbe4
00000000003dcbf8	mov	x24, x8
00000000003dcbfc	cmp	x8, x22
00000000003dcc00	b.ne	0x3dcac4
00000000003dcc04	ldr	x0, [sp, #0x8]
00000000003dcc08	mov	w1, #0x8011
00000000003dcc0c	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
00000000003dcc10	str	x1, [sp, #0x8]
00000000003dcc14	cmp	x0, x1
00000000003dcc18	b.eq	0x3dcdfc
00000000003dcc1c	mov	x23, x0
00000000003dcc20	add	x8, sp, #0x30
00000000003dcc24	add	x22, x8, #0x18
00000000003dcc28	mov	w28, #0x7888
00000000003dcc2c	movk	w28, #0xba, lsl #16
00000000003dcc30	mov	x21, #0x6db7
00000000003dcc34	movk	x21, #0xb6db, lsl #16
00000000003dcc38	movk	x21, #0xdb6d, lsl #32
00000000003dcc3c	movk	x21, #0x6db6, lsl #48
00000000003dcc40	adrp	x8, 1404 ; 0x958000
00000000003dcc44	ldr	q1, [x8, #0x5c0]
00000000003dcc48	mov	w8, #0x2
00000000003dcc4c	dup.2d	v0, x8
00000000003dcc50	stp	q1, q0, [sp, #0x10]
00000000003dcc54	ldr	x0, [x23, #0x28]
00000000003dcc58	mov	w1, #0x8006
00000000003dcc5c	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
00000000003dcc60	cmp	x0, x1
00000000003dcc64	b.eq	0x3dcdc0
00000000003dcc68	mov	x25, x0
00000000003dcc6c	mov	x24, x1
00000000003dcc70	ldr	x26, [x25, #0x28]
00000000003dcc74	cmp	w19, w28
00000000003dcc78	b.eq	0x3dcc8c
00000000003dcc7c	ldr	w8, [x26, #0xf0]
00000000003dcc80	orr	w8, w8, #0x10
00000000003dcc84	str	w8, [x26, #0xf0]
00000000003dcc88	strh	w20, [x26, #0x5a]
00000000003dcc8c	mov	x0, x26
00000000003dcc90	bl	__ZNK7CDXText7GetTextEv
00000000003dcc94	mov	x27, x0
00000000003dcc98	ldrsb	w8, [x0, #0x17]
00000000003dcc9c	tbnz	w8, #0x1f, 0x3dccb4
00000000003dcca0	ldr	q0, [x27]
00000000003dcca4	ldr	x8, [x27, #0x10]
00000000003dcca8	str	x8, [sp, #0x40]
00000000003dccac	str	q0, [sp, #0x30]
00000000003dccb0	b	0x3dccc0
00000000003dccb4	ldp	x1, x2, [x27]
00000000003dccb8	add	x0, sp, #0x30
00000000003dccbc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003dccc0	stp	xzr, xzr, [x22, #0x8]
00000000003dccc4	str	xzr, [x22]
00000000003dccc8	ldp	x1, x2, [x27, #0x18]
00000000003dcccc	sub	x8, x2, x1
00000000003dccd0	asr	x8, x8, #1
00000000003dccd4	mul	x3, x8, x21
00000000003dccd8	mov	x0, x22
00000000003dccdc	bl	__ZNSt3__16vectorI8CDXStyleNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
00000000003dcce0	ldp	x9, x8, [sp, #0x48]
00000000003dcce4	subs	x8, x8, x9
00000000003dcce8	b.eq	0x3dcd5c
00000000003dccec	mov	x10, #0x4925
00000000003dccf0	movk	x10, #0x2492, lsl #16
00000000003dccf4	movk	x10, #0x9249, lsl #32
00000000003dccf8	movk	x10, #0x4924, lsl #48
00000000003dccfc	smulh	x8, x8, x10
00000000003dcd00	asr	x10, x8, #2
00000000003dcd04	add	x8, x10, x8, lsr #63
00000000003dcd08	cmp	x8, #0x1
00000000003dcd0c	csinc	x10, x8, xzr, hi
00000000003dcd10	add	x8, x10, #0x1
00000000003dcd14	and	x8, x8, #0xfffffffffffffffe
00000000003dcd18	sub	x10, x10, #0x1
00000000003dcd1c	dup.2d	v0, x10
00000000003dcd20	add	x9, x9, #0x16
00000000003dcd24	ldr	q1, [sp, #0x10]
00000000003dcd28	cmhs.2d	v2, v0, v1
00000000003dcd2c	xtn.2s	v2, v2
00000000003dcd30	fmov	w10, s2
00000000003dcd34	tbz	w10, #0x0, 0x3dcd3c
00000000003dcd38	sturh	w20, [x9, #-0xe]
00000000003dcd3c	mov.s	w10, v2[1]
00000000003dcd40	tbz	w10, #0x0, 0x3dcd48
00000000003dcd44	strh	w20, [x9]
00000000003dcd48	ldr	q2, [sp, #0x20]
00000000003dcd4c	add.2d	v1, v1, v2
00000000003dcd50	add	x9, x9, #0x1c
00000000003dcd54	subs	x8, x8, #0x2
00000000003dcd58	b.ne	0x3dcd28
00000000003dcd5c	add	x1, sp, #0x30
00000000003dcd60	mov	x0, x26
00000000003dcd64	bl	__ZN7CDXText7SetTextERK9CDXString
00000000003dcd68	ldr	x0, [sp, #0x48]
00000000003dcd6c	cbz	x0, 0x3dcd78
00000000003dcd70	str	x0, [sp, #0x50]
00000000003dcd74	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003dcd78	ldrsb	w8, [sp, #0x47]
00000000003dcd7c	tbz	w8, #0x1f, 0x3dcd88
00000000003dcd80	ldr	x0, [sp, #0x30]
00000000003dcd84	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003dcd88	ldr	x9, [x25, #0x8]
00000000003dcd8c	cbz	x9, 0x3dcda0
00000000003dcd90	mov	x8, x9
00000000003dcd94	ldr	x9, [x9]
00000000003dcd98	cbnz	x9, 0x3dcd90
00000000003dcd9c	b	0x3dcdb4
00000000003dcda0	ldr	x8, [x25, #0x10]
00000000003dcda4	ldr	x9, [x8]
00000000003dcda8	cmp	x9, x25
00000000003dcdac	mov	x25, x8
00000000003dcdb0	b.ne	0x3dcda0
00000000003dcdb4	mov	x25, x8
00000000003dcdb8	cmp	x8, x24
00000000003dcdbc	b.ne	0x3dcc70
00000000003dcdc0	ldr	x9, [x23, #0x8]
00000000003dcdc4	cbz	x9, 0x3dcdd8
00000000003dcdc8	mov	x8, x9
00000000003dcdcc	ldr	x9, [x9]
00000000003dcdd0	cbnz	x9, 0x3dcdc8
00000000003dcdd4	b	0x3dcdec
00000000003dcdd8	ldr	x8, [x23, #0x10]
; ... (truncated 29 instructions)
```

### `CdxMol::Remap(std::__1::map<ccMolecule*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule*>, std::__1::allocator<std::__1::pair<ccMolecule* const, std::__1::vector<int, std::__1::allocator<int>>>>> const&, std::__1::map<ccMolecule*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule*>, std::__1::allocator<std::__1::pair<ccMolecule* const, std::__1::vector<int, std::__1::allocator<int>>>>> const&)`

- **符号原名**：`__ZN6CdxMol5RemapERKNSt3__13mapIP10ccMoleculeNS0_6vectorIiNS0_9allocatorIiEEEENS0_4lessIS3_EENS5_INS0_4pairIKS3_S7_EEEEEESG_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：264 行

```asm
00000000003dce50	sub	sp, sp, #0x80
00000000003dce54	stp	x28, x27, [sp, #0x20]
00000000003dce58	stp	x26, x25, [sp, #0x30]
00000000003dce5c	stp	x24, x23, [sp, #0x40]
00000000003dce60	stp	x22, x21, [sp, #0x50]
00000000003dce64	stp	x20, x19, [sp, #0x60]
00000000003dce68	stp	x29, x30, [sp, #0x70]
00000000003dce6c	add	x29, sp, #0x70
00000000003dce70	ldr	x8, [x1, #0x10]
00000000003dce74	ldr	x9, [x2, #0x10]
00000000003dce78	orr	x8, x8, x9
00000000003dce7c	cbz	x8, 0x3dd250
00000000003dce80	mov	x19, x0
00000000003dce84	ldr	x8, [x0, #0x40]
00000000003dce88	cbz	x8, 0x3dd250
00000000003dce8c	str	x2, [sp]
00000000003dce90	mov	x21, x19
00000000003dce94	ldr	x23, [x21, #0x30]!
00000000003dce98	add	x27, x21, #0x8
00000000003dce9c	cmp	x23, x27
00000000003dcea0	b.eq	0x3dd068
00000000003dcea4	add	x28, x1, #0x8
00000000003dcea8	add	x25, sp, #0x8
00000000003dceac	adrp	x22, 1480 ; 0x9a4000
00000000003dceb0	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003dceb4	adrp	x24, 1512 ; 0x9c4000
00000000003dceb8	add	x24, x24, #0x78
00000000003dcebc	ldr	x26, [x23, #0x20]
00000000003dcec0	str	x26, [sp, #0x8]
00000000003dcec4	ldr	x0, [x19, #0x18]
00000000003dcec8	cbz	x0, 0x3dcf14
00000000003dcecc	adrp	x1, 1510 ; 0x9c2000
00000000003dced0	add	x1, x1, #0x98
00000000003dced4	mov	x2, x24
00000000003dced8	mov	x3, #0x0
00000000003dcedc	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003dcee0	cbz	x0, 0x3dcf14
00000000003dcee4	ldp	x9, x8, [x0, #0xb8]
00000000003dcee8	cmp	x9, x8
00000000003dceec	b.eq	0x3dcf0c
00000000003dcef0	ldr	x10, [x9]
00000000003dcef4	cmp	x10, x26
00000000003dcef8	b.eq	0x3dcf0c
00000000003dcefc	add	x9, x9, #0x8
00000000003dcf00	cmp	x9, x8
00000000003dcf04	b.ne	0x3dcef0
00000000003dcf08	mov	x9, x8
00000000003dcf0c	cmp	x9, x8
00000000003dcf10	b.eq	0x3dcff4
00000000003dcf14	ldr	x8, [x28]
00000000003dcf18	cbz	x8, 0x3dcf74
00000000003dcf1c	mov	x1, x28
00000000003dcf20	ldr	x9, [x8, #0x20]
00000000003dcf24	add	x10, x8, #0x8
00000000003dcf28	cmp	x9, x26
00000000003dcf2c	csel	x9, x10, x8, lo
00000000003dcf30	csel	x1, x1, x8, lo
00000000003dcf34	ldr	x8, [x9]
00000000003dcf38	cbnz	x8, 0x3dcf20
00000000003dcf3c	cmp	x1, x28
00000000003dcf40	b.eq	0x3dcf74
00000000003dcf44	ldr	x8, [x1, #0x20]
00000000003dcf48	cmp	x26, x8
00000000003dcf4c	b.lo	0x3dcf74
00000000003dcf50	ldp	x8, x9, [x1, #0x28]!
00000000003dcf54	cmp	x8, x9
00000000003dcf58	b.eq	0x3dcf74
00000000003dcf5c	add	x0, x23, #0x28
00000000003dcf60	adrp	x2, 1417 ; 0x965000
00000000003dcf64	add	x2, x2, #0xb7c
00000000003dcf68	mov	w3, #0x1
00000000003dcf6c	mov	w4, #0x1
00000000003dcf70	bl	__Z13ccRemap_Key_VIiiEvRNSt3__16vectorIT_NS0_9allocatorIS2_EEEERKNS1_IT0_NS3_IS7_EEEERKS2_bb
00000000003dcf74	str	x25, [sp, #0x18]
00000000003dcf78	add	x1, sp, #0x8
00000000003dcf7c	add	x3, sp, #0x18
00000000003dcf80	add	x4, sp, #0x10
00000000003dcf84	mov	x0, x21
00000000003dcf88	mov	x2, x22
00000000003dcf8c	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
00000000003dcf90	add	x26, x0, #0x28
00000000003dcf94	ldr	x0, [sp, #0x8]
00000000003dcf98	ldr	x8, [x0]
00000000003dcf9c	ldr	x8, [x8, #0x130]
00000000003dcfa0	blr	x8
00000000003dcfa4	sxtw	x1, w0
00000000003dcfa8	str	wzr, [sp, #0x18]
00000000003dcfac	add	x2, sp, #0x18
00000000003dcfb0	mov	x0, x26
00000000003dcfb4	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEmRKi
00000000003dcfb8	ldr	x8, [x23, #0x8]
00000000003dcfbc	cbz	x8, 0x3dcfd0
00000000003dcfc0	mov	x20, x8
00000000003dcfc4	ldr	x8, [x8]
00000000003dcfc8	cbnz	x8, 0x3dcfc0
00000000003dcfcc	b	0x3dcfe4
00000000003dcfd0	ldr	x20, [x23, #0x10]
00000000003dcfd4	ldr	x8, [x20]
00000000003dcfd8	cmp	x8, x23
00000000003dcfdc	mov	x23, x20
00000000003dcfe0	b.ne	0x3dcfd0
00000000003dcfe4	mov	x23, x20
00000000003dcfe8	cmp	x20, x27
00000000003dcfec	b.ne	0x3dcebc
00000000003dcff0	b	0x3dd068
00000000003dcff4	ldr	x8, [x23, #0x8]
00000000003dcff8	cbz	x8, 0x3dd00c
00000000003dcffc	mov	x20, x8
00000000003dd000	ldr	x8, [x8]
00000000003dd004	cbnz	x8, 0x3dcffc
00000000003dd008	b	0x3dd020
00000000003dd00c	ldr	x20, [x23, #0x10]
00000000003dd010	ldr	x8, [x20]
00000000003dd014	cmp	x8, x23
00000000003dd018	mov	x23, x20
00000000003dd01c	b.ne	0x3dd00c
00000000003dd020	ldr	x8, [x27]
00000000003dd024	cbz	x8, 0x3dcfe4
00000000003dd028	mov	x1, x27
00000000003dd02c	ldr	x9, [x8, #0x20]
00000000003dd030	add	x10, x8, #0x8
00000000003dd034	cmp	x9, x26
00000000003dd038	csel	x9, x10, x8, lo
00000000003dd03c	csel	x1, x1, x8, lo
00000000003dd040	ldr	x8, [x9]
00000000003dd044	cbnz	x8, 0x3dd02c
00000000003dd048	cmp	x1, x27
00000000003dd04c	b.eq	0x3dcfe4
00000000003dd050	ldr	x8, [x1, #0x20]
00000000003dd054	cmp	x26, x8
00000000003dd058	b.lo	0x3dcfe4
00000000003dd05c	mov	x0, x21
00000000003dd060	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE5eraseENS_21__tree_const_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEE
00000000003dd064	b	0x3dcfe4
00000000003dd068	mov	x21, x19
00000000003dd06c	ldr	x22, [x21, #0x48]!
00000000003dd070	add	x26, x21, #0x8
00000000003dd074	cmp	x22, x26
00000000003dd078	b.eq	0x3dd244
00000000003dd07c	ldr	x8, [sp]
00000000003dd080	add	x27, x8, #0x8
00000000003dd084	add	x28, sp, #0x8
00000000003dd088	adrp	x20, 1479 ; 0x9a4000
00000000003dd08c	ldr	x20, [x20, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003dd090	adrp	x23, 1511 ; 0x9c4000
00000000003dd094	add	x23, x23, #0x78
00000000003dd098	ldr	x25, [x22, #0x20]
00000000003dd09c	str	x25, [sp, #0x8]
00000000003dd0a0	ldr	x0, [x19, #0x18]
00000000003dd0a4	cbz	x0, 0x3dd0f0
00000000003dd0a8	adrp	x1, 1509 ; 0x9c2000
00000000003dd0ac	add	x1, x1, #0x98
00000000003dd0b0	mov	x2, x23
00000000003dd0b4	mov	x3, #0x0
00000000003dd0b8	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003dd0bc	cbz	x0, 0x3dd0f0
00000000003dd0c0	ldp	x9, x8, [x0, #0xb8]
00000000003dd0c4	cmp	x9, x8
00000000003dd0c8	b.eq	0x3dd0e8
00000000003dd0cc	ldr	x10, [x9]
00000000003dd0d0	cmp	x10, x25
00000000003dd0d4	b.eq	0x3dd0e8
00000000003dd0d8	add	x9, x9, #0x8
00000000003dd0dc	cmp	x9, x8
00000000003dd0e0	b.ne	0x3dd0cc
00000000003dd0e4	mov	x9, x8
00000000003dd0e8	cmp	x9, x8
00000000003dd0ec	b.eq	0x3dd1d0
00000000003dd0f0	ldr	x8, [x27]
00000000003dd0f4	cbz	x8, 0x3dd150
00000000003dd0f8	mov	x1, x27
00000000003dd0fc	ldr	x9, [x8, #0x20]
00000000003dd100	add	x10, x8, #0x8
00000000003dd104	cmp	x9, x25
00000000003dd108	csel	x9, x10, x8, lo
00000000003dd10c	csel	x1, x1, x8, lo
00000000003dd110	ldr	x8, [x9]
00000000003dd114	cbnz	x8, 0x3dd0fc
00000000003dd118	cmp	x1, x27
00000000003dd11c	b.eq	0x3dd150
00000000003dd120	ldr	x8, [x1, #0x20]
00000000003dd124	cmp	x25, x8
00000000003dd128	b.lo	0x3dd150
00000000003dd12c	ldp	x8, x9, [x1, #0x28]!
00000000003dd130	cmp	x8, x9
00000000003dd134	b.eq	0x3dd150
00000000003dd138	add	x0, x22, #0x28
00000000003dd13c	adrp	x2, 1416 ; 0x965000
00000000003dd140	add	x2, x2, #0xb7c
00000000003dd144	mov	w3, #0x1
00000000003dd148	mov	w4, #0x1
00000000003dd14c	bl	__Z13ccRemap_Key_VIiiEvRNSt3__16vectorIT_NS0_9allocatorIS2_EEEERKNS1_IT0_NS3_IS7_EEEERKS2_bb
00000000003dd150	str	x28, [sp, #0x18]
00000000003dd154	add	x1, sp, #0x8
00000000003dd158	add	x3, sp, #0x18
00000000003dd15c	add	x4, sp, #0x10
00000000003dd160	mov	x0, x21
00000000003dd164	mov	x2, x20
00000000003dd168	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
00000000003dd16c	add	x25, x0, #0x28
00000000003dd170	ldr	x0, [sp, #0x8]
00000000003dd174	ldr	x8, [x0]
00000000003dd178	ldr	x8, [x8, #0x138]
00000000003dd17c	blr	x8
00000000003dd180	sxtw	x1, w0
00000000003dd184	str	wzr, [sp, #0x18]
00000000003dd188	add	x2, sp, #0x18
00000000003dd18c	mov	x0, x25
00000000003dd190	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEmRKi
00000000003dd194	ldr	x8, [x22, #0x8]
00000000003dd198	cbz	x8, 0x3dd1ac
00000000003dd19c	mov	x24, x8
00000000003dd1a0	ldr	x8, [x8]
00000000003dd1a4	cbnz	x8, 0x3dd19c
00000000003dd1a8	b	0x3dd1c0
00000000003dd1ac	ldr	x24, [x22, #0x10]
00000000003dd1b0	ldr	x8, [x24]
00000000003dd1b4	cmp	x8, x22
00000000003dd1b8	mov	x22, x24
00000000003dd1bc	b.ne	0x3dd1ac
00000000003dd1c0	mov	x22, x24
00000000003dd1c4	cmp	x24, x26
00000000003dd1c8	b.ne	0x3dd098
00000000003dd1cc	b	0x3dd244
00000000003dd1d0	ldr	x8, [x22, #0x8]
00000000003dd1d4	cbz	x8, 0x3dd1e8
00000000003dd1d8	mov	x24, x8
00000000003dd1dc	ldr	x8, [x8]
00000000003dd1e0	cbnz	x8, 0x3dd1d8
00000000003dd1e4	b	0x3dd1fc
00000000003dd1e8	ldr	x24, [x22, #0x10]
00000000003dd1ec	ldr	x8, [x24]
00000000003dd1f0	cmp	x8, x22
00000000003dd1f4	mov	x22, x24
00000000003dd1f8	b.ne	0x3dd1e8
00000000003dd1fc	ldr	x8, [x26]
00000000003dd200	cbz	x8, 0x3dd1c0
00000000003dd204	mov	x1, x26
00000000003dd208	ldr	x9, [x8, #0x20]
00000000003dd20c	add	x10, x8, #0x8
00000000003dd210	cmp	x9, x25
00000000003dd214	csel	x9, x10, x8, lo
00000000003dd218	csel	x1, x1, x8, lo
00000000003dd21c	ldr	x8, [x9]
00000000003dd220	cbnz	x8, 0x3dd208
00000000003dd224	cmp	x1, x26
00000000003dd228	b.eq	0x3dd1c0
00000000003dd22c	ldr	x8, [x1, #0x20]
00000000003dd230	cmp	x25, x8
00000000003dd234	b.lo	0x3dd1c0
; ... (truncated 14 instructions)
```

### `CdxMol::operator=(CdxMol const&)`

- **符号原名**：`__ZN6CdxMolaSERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：251 行

```asm
00000000003dac8c	sub	sp, sp, #0xb0
00000000003dac90	stp	x26, x25, [sp, #0x60]
00000000003dac94	stp	x24, x23, [sp, #0x70]
00000000003dac98	stp	x22, x21, [sp, #0x80]
00000000003dac9c	stp	x20, x19, [sp, #0x90]
00000000003daca0	stp	x29, x30, [sp, #0xa0]
00000000003daca4	add	x29, sp, #0xa0
00000000003daca8	mov	x19, x0
00000000003dacac	cmp	x1, x0
00000000003dacb0	b.eq	0x3daff4
00000000003dacb4	mov	x20, x1
00000000003dacb8	ldr	w8, [x1, #0x28]
00000000003dacbc	str	w8, [x19, #0x28]
00000000003dacc0	ldr	x1, [x1, #0x18]
00000000003dacc4	mov	x0, x19
00000000003dacc8	mov	w2, #0x0
00000000003daccc	mov	w3, #0x1
00000000003dacd0	bl	__ZN6CdxMol10SetMolPartEPK20ccMoleculeOrReaction17TransferOwnershipNS_11CcMapActionE
00000000003dacd4	ldr	x1, [x20, #0x20]
00000000003dacd8	mov	x0, x19
00000000003dacdc	mov	w2, #0x0
00000000003dace0	mov	w3, #0x0
00000000003dace4	bl	__ZN6CdxMol10SetCdxPartEPK11CDXDocument17TransferOwnershipNS_12CdxMapActionE
00000000003dace8	ldr	x8, [x20, #0x40]
00000000003dacec	ldr	x0, [x20, #0x18]
00000000003dacf0	cmp	x8, #0x0
00000000003dacf4	ccmp	x0, #0x0, #0x4, ne
00000000003dacf8	b.eq	0x3dadb4
00000000003dacfc	ldr	x8, [x19, #0x18]
00000000003dad00	cbz	x8, 0x3dadb4
00000000003dad04	add	x8, sp, #0x38
00000000003dad08	add	x8, x8, #0x8
00000000003dad0c	stp	xzr, xzr, [sp, #0x40]
00000000003dad10	str	x8, [sp, #0x38]
00000000003dad14	ldr	x8, [x0]
00000000003dad18	ldr	x8, [x8, #0xc8]
00000000003dad1c	mov	x1, #0x0
00000000003dad20	blr	x8
00000000003dad24	str	x0, [sp, #0x8]
00000000003dad28	ldr	x0, [x19, #0x18]
00000000003dad2c	ldr	x8, [x0]
00000000003dad30	ldr	x8, [x8, #0xc8]
00000000003dad34	mov	x1, #0x0
00000000003dad38	blr	x8
00000000003dad3c	mov	x21, x0
00000000003dad40	add	x22, x20, #0x30
00000000003dad44	add	x24, sp, #0x8
00000000003dad48	adrp	x23, 1482 ; 0x9a4000
00000000003dad4c	ldr	x23, [x23, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003dad50	ldr	x8, [sp, #0x8]
00000000003dad54	cmp	x8, #0x0
00000000003dad58	ccmp	x21, #0x0, #0x4, ne
00000000003dad5c	b.eq	0x3dadc0
00000000003dad60	str	x24, [sp, #0x20]
00000000003dad64	add	x0, sp, #0x38
00000000003dad68	add	x1, sp, #0x8
00000000003dad6c	add	x3, sp, #0x20
00000000003dad70	sub	x4, x29, #0x48
00000000003dad74	mov	x2, x23
00000000003dad78	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculePS2_EENS_19__map_value_compareIS4_S6_NS_4lessIS4_EELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
00000000003dad7c	str	x21, [x0, #0x28]
00000000003dad80	ldr	x0, [x20, #0x18]
00000000003dad84	ldr	x1, [sp, #0x8]
00000000003dad88	ldr	x8, [x0]
00000000003dad8c	ldr	x8, [x8, #0xc8]
00000000003dad90	blr	x8
00000000003dad94	str	x0, [sp, #0x8]
00000000003dad98	ldr	x0, [x19, #0x18]
00000000003dad9c	ldr	x8, [x0]
00000000003dada0	ldr	x8, [x8, #0xc8]
00000000003dada4	mov	x1, x21
00000000003dada8	blr	x8
00000000003dadac	mov	x21, x0
00000000003dadb0	b	0x3dad50
00000000003dadb4	add	x0, x19, #0x30
00000000003dadb8	bl	__ZN10CdxMol_Map5ClearEv
00000000003dadbc	b	0x3daf90
00000000003dadc0	add	x21, x19, #0x30
00000000003dadc4	mov	x0, x21
00000000003dadc8	mov	x1, x22
00000000003dadcc	bl	__ZN10CdxMol_MapaSERKS_
00000000003dadd0	add	x24, sp, #0x20
00000000003dadd4	add	x22, x24, #0x8
00000000003dadd8	stp	xzr, xzr, [sp, #0x28]
00000000003daddc	str	x22, [sp, #0x20]
00000000003dade0	ldr	x26, [x19, #0x30]
00000000003dade4	add	x25, x19, #0x38
00000000003dade8	cmp	x26, x25
00000000003dadec	b.eq	0x3dae84
00000000003dadf0	adrp	x23, 1482 ; 0x9a4000
00000000003dadf4	ldr	x23, [x23, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003dadf8	add	x1, x26, #0x20
00000000003dadfc	str	x1, [sp, #0x8]
00000000003dae00	add	x0, sp, #0x38
00000000003dae04	add	x3, sp, #0x8
00000000003dae08	sub	x4, x29, #0x48
00000000003dae0c	mov	x2, x23
00000000003dae10	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculePS2_EENS_19__map_value_compareIS4_S6_NS_4lessIS4_EELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
00000000003dae14	add	x1, x0, #0x28
00000000003dae18	str	x1, [sp, #0x8]
00000000003dae1c	add	x0, sp, #0x20
00000000003dae20	add	x3, sp, #0x8
00000000003dae24	sub	x4, x29, #0x48
00000000003dae28	mov	x2, x23
00000000003dae2c	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
00000000003dae30	cmp	x26, x0
00000000003dae34	b.eq	0x3dae4c
00000000003dae38	add	x0, x0, #0x28
00000000003dae3c	ldp	x1, x2, [x26, #0x28]
00000000003dae40	sub	x8, x2, x1
00000000003dae44	asr	x3, x8, #2
00000000003dae48	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
00000000003dae4c	ldr	x9, [x26, #0x8]
00000000003dae50	cbz	x9, 0x3dae64
00000000003dae54	mov	x8, x9
00000000003dae58	ldr	x9, [x9]
00000000003dae5c	cbnz	x9, 0x3dae54
00000000003dae60	b	0x3dae78
00000000003dae64	ldr	x8, [x26, #0x10]
00000000003dae68	ldr	x9, [x8]
00000000003dae6c	cmp	x9, x26
00000000003dae70	mov	x26, x8
00000000003dae74	b.ne	0x3dae64
00000000003dae78	mov	x26, x8
00000000003dae7c	cmp	x8, x25
00000000003dae80	b.ne	0x3dadf8
00000000003dae84	cmp	x21, x24
00000000003dae88	b.eq	0x3dae9c
00000000003dae8c	ldr	x1, [sp, #0x20]
00000000003dae90	mov	x0, x21
00000000003dae94	mov	x2, x22
00000000003dae98	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE14__assign_multiINS_21__tree_const_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEEEvT_SN_
00000000003dae9c	add	x24, sp, #0x8
00000000003daea0	add	x21, x24, #0x8
00000000003daea4	stp	xzr, xzr, [sp, #0x10]
00000000003daea8	str	x21, [sp, #0x8]
00000000003daeac	mov	x22, x19
00000000003daeb0	ldr	x26, [x22, #0x48]!
00000000003daeb4	add	x25, x22, #0x8
00000000003daeb8	cmp	x26, x25
00000000003daebc	b.eq	0x3daf54
00000000003daec0	adrp	x23, 1482 ; 0x9a4000
00000000003daec4	ldr	x23, [x23, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003daec8	add	x1, x26, #0x20
00000000003daecc	stur	x1, [x29, #-0x48]
00000000003daed0	add	x0, sp, #0x38
00000000003daed4	sub	x3, x29, #0x48
00000000003daed8	add	x4, sp, #0x50
00000000003daedc	mov	x2, x23
00000000003daee0	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculePS2_EENS_19__map_value_compareIS4_S6_NS_4lessIS4_EELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
00000000003daee4	add	x1, x0, #0x28
00000000003daee8	stur	x1, [x29, #-0x48]
00000000003daeec	add	x0, sp, #0x8
00000000003daef0	sub	x3, x29, #0x48
00000000003daef4	add	x4, sp, #0x50
00000000003daef8	mov	x2, x23
00000000003daefc	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
00000000003daf00	cmp	x26, x0
00000000003daf04	b.eq	0x3daf1c
00000000003daf08	add	x0, x0, #0x28
00000000003daf0c	ldp	x1, x2, [x26, #0x28]
00000000003daf10	sub	x8, x2, x1
00000000003daf14	asr	x3, x8, #2
00000000003daf18	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
00000000003daf1c	ldr	x9, [x26, #0x8]
00000000003daf20	cbz	x9, 0x3daf34
00000000003daf24	mov	x8, x9
00000000003daf28	ldr	x9, [x9]
00000000003daf2c	cbnz	x9, 0x3daf24
00000000003daf30	b	0x3daf48
00000000003daf34	ldr	x8, [x26, #0x10]
00000000003daf38	ldr	x9, [x8]
00000000003daf3c	cmp	x9, x26
00000000003daf40	mov	x26, x8
00000000003daf44	b.ne	0x3daf34
00000000003daf48	mov	x26, x8
00000000003daf4c	cmp	x8, x25
00000000003daf50	b.ne	0x3daec8
00000000003daf54	cmp	x22, x24
00000000003daf58	b.eq	0x3daf6c
00000000003daf5c	ldr	x1, [sp, #0x8]
00000000003daf60	mov	x0, x22
00000000003daf64	mov	x2, x21
00000000003daf68	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE14__assign_multiINS_21__tree_const_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEEEvT_SN_
00000000003daf6c	ldr	x1, [sp, #0x10]
00000000003daf70	add	x0, sp, #0x8
00000000003daf74	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
00000000003daf78	ldr	x1, [sp, #0x28]
00000000003daf7c	add	x0, sp, #0x20
00000000003daf80	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
00000000003daf84	ldr	x1, [sp, #0x40]
00000000003daf88	add	x0, sp, #0x38
00000000003daf8c	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculePS2_EENS_19__map_value_compareIS4_S6_NS_4lessIS4_EELb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000003daf90	ldr	x21, [x20, #0x80]
00000000003daf94	cbz	x21, 0x3dafb4
00000000003daf98	mov	w0, #0x20
00000000003daf9c	bl	0x889298 ; symbol stub for: __Znwm
00000000003dafa0	ldr	q0, [x21]
00000000003dafa4	str	q0, [x0]
00000000003dafa8	ldr	q0, [x21, #0x10]
00000000003dafac	str	q0, [x0, #0x10]
00000000003dafb0	b	0x3dafb8
00000000003dafb4	mov	x0, #0x0
00000000003dafb8	str	x0, [x19, #0x80]
00000000003dafbc	ldr	x22, [x20, #0x88]
00000000003dafc0	cbz	x22, 0x3dafdc
00000000003dafc4	mov	w0, #0x68
00000000003dafc8	bl	0x889298 ; symbol stub for: __Znwm
00000000003dafcc	mov	x21, x0
00000000003dafd0	mov	x1, x22
00000000003dafd4	bl	__ZN17ccDrawingSettingsC1ERKS_
00000000003dafd8	b	0x3dafe0
00000000003dafdc	mov	x21, #0x0
00000000003dafe0	str	x21, [x19, #0x88]
00000000003dafe4	ldrb	w8, [x20, #0x90]
00000000003dafe8	strb	w8, [x19, #0x90]
00000000003dafec	ldr	w8, [x20, #0x28]
00000000003daff0	str	w8, [x19, #0x28]
00000000003daff4	mov	x0, x19
00000000003daff8	ldp	x29, x30, [sp, #0xa0]
00000000003daffc	ldp	x20, x19, [sp, #0x90]
00000000003db000	ldp	x22, x21, [sp, #0x80]
00000000003db004	ldp	x24, x23, [sp, #0x70]
00000000003db008	ldp	x26, x25, [sp, #0x60]
00000000003db00c	add	sp, sp, #0xb0
00000000003db010	ret
00000000003db014	b	0x3db038
00000000003db018	b	0x3db04c
00000000003db01c	b	0x3db060
00000000003db020	b	0x3db060
00000000003db024	b	0x3db060
00000000003db028	mov	x19, x0
00000000003db02c	mov	x0, x21
00000000003db030	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003db034	b	0x3db070
00000000003db038	mov	x19, x0
00000000003db03c	ldr	x1, [sp, #0x10]
00000000003db040	add	x0, sp, #0x8
00000000003db044	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
00000000003db048	b	0x3db050
00000000003db04c	mov	x19, x0
00000000003db050	ldr	x1, [sp, #0x28]
00000000003db054	add	x0, sp, #0x20
00000000003db058	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
00000000003db05c	b	0x3db064
00000000003db060	mov	x19, x0
00000000003db064	ldr	x1, [sp, #0x40]
00000000003db068	add	x0, sp, #0x38
00000000003db06c	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculePS2_EENS_19__map_value_compareIS4_S6_NS_4lessIS4_EELb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000003db070	mov	x0, x19
; ... (truncated 1 instructions)
```

### `CdxMol::SetMolPart(ccMoleculeOrReaction const*, TransferOwnership, CdxMol::CcMapAction)`

- **符号原名**：`__ZN6CdxMol10SetMolPartEPK20ccMoleculeOrReaction17TransferOwnershipNS_11CcMapActionE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：240 行

```asm
00000000003db148	sub	sp, sp, #0xc0
00000000003db14c	stp	x28, x27, [sp, #0x60]
00000000003db150	stp	x26, x25, [sp, #0x70]
00000000003db154	stp	x24, x23, [sp, #0x80]
00000000003db158	stp	x22, x21, [sp, #0x90]
00000000003db15c	stp	x20, x19, [sp, #0xa0]
00000000003db160	stp	x29, x30, [sp, #0xb0]
00000000003db164	add	x29, sp, #0xb0
00000000003db168	mov	x20, x3
00000000003db16c	mov	x22, x2
00000000003db170	mov	x21, x1
00000000003db174	mov	x19, x0
00000000003db178	cbz	w3, 0x3db1b8
00000000003db17c	cmp	w20, #0x1
00000000003db180	b.ne	0x3db43c
00000000003db184	add	x0, x19, #0x30
00000000003db188	bl	__ZN10CdxMol_Map5ClearEv
00000000003db18c	mov	x0, x19
00000000003db190	bl	__ZN6CdxMol16DeleteMapFromCdxEv
00000000003db194	strb	wzr, [x19, #0x90]
00000000003db198	ldr	x0, [x19, #0x80]
00000000003db19c	cbz	x0, 0x3db1a4
00000000003db1a0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003db1a4	str	xzr, [x19, #0x80]
00000000003db1a8	add	x0, x19, #0x88
00000000003db1ac	bl	__Z13DeleteAndNullI17ccDrawingSettingsEvRPT_
00000000003db1b0	strb	wzr, [x19, #0x90]
00000000003db1b4	b	0x3db43c
00000000003db1b8	cbz	x21, 0x3db43c
00000000003db1bc	ldr	x8, [x19, #0x40]
00000000003db1c0	cbz	x8, 0x3db43c
00000000003db1c4	ldr	x0, [x19, #0x18]
00000000003db1c8	cbz	x0, 0x3db43c
00000000003db1cc	add	x8, sp, #0x38
00000000003db1d0	add	x8, x8, #0x8
00000000003db1d4	stp	xzr, xzr, [sp, #0x40]
00000000003db1d8	str	x8, [sp, #0x38]
00000000003db1dc	ldr	x8, [x0]
00000000003db1e0	ldr	x8, [x8, #0xc8]
00000000003db1e4	mov	x1, #0x0
00000000003db1e8	blr	x8
00000000003db1ec	str	x0, [sp, #0x8]
00000000003db1f0	ldr	x8, [x21]
00000000003db1f4	ldr	x8, [x8, #0xd0]
00000000003db1f8	mov	x0, x21
00000000003db1fc	mov	x1, #0x0
00000000003db200	blr	x8
00000000003db204	mov	x24, x0
00000000003db208	add	x23, x19, #0x30
00000000003db20c	add	x26, sp, #0x8
00000000003db210	adrp	x25, 1481 ; 0x9a4000
00000000003db214	ldr	x25, [x25, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003db218	ldr	x8, [sp, #0x8]
00000000003db21c	cmp	x8, #0x0
00000000003db220	ccmp	x24, #0x0, #0x4, ne
00000000003db224	b.eq	0x3db27c
00000000003db228	str	x26, [sp, #0x20]
00000000003db22c	add	x0, sp, #0x38
00000000003db230	add	x1, sp, #0x8
00000000003db234	add	x3, sp, #0x20
00000000003db238	add	x4, sp, #0x58
00000000003db23c	mov	x2, x25
00000000003db240	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeS4_EENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000003db244	str	x24, [x0, #0x28]
00000000003db248	ldr	x0, [x19, #0x18]
00000000003db24c	ldr	x1, [sp, #0x8]
00000000003db250	ldr	x8, [x0]
00000000003db254	ldr	x8, [x8, #0xd0]
00000000003db258	blr	x8
00000000003db25c	str	x0, [sp, #0x8]
00000000003db260	ldr	x8, [x21]
00000000003db264	ldr	x8, [x8, #0xd0]
00000000003db268	mov	x0, x21
00000000003db26c	mov	x1, x24
00000000003db270	blr	x8
00000000003db274	mov	x24, x0
00000000003db278	b	0x3db218
00000000003db27c	add	x26, sp, #0x20
00000000003db280	add	x24, x26, #0x8
00000000003db284	stp	xzr, xzr, [sp, #0x28]
00000000003db288	str	x24, [sp, #0x20]
00000000003db28c	ldr	x28, [x19, #0x30]
00000000003db290	add	x27, x19, #0x38
00000000003db294	cmp	x28, x27
00000000003db298	b.eq	0x3db330
00000000003db29c	adrp	x25, 1481 ; 0x9a4000
00000000003db2a0	ldr	x25, [x25, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003db2a4	add	x1, x28, #0x20
00000000003db2a8	str	x1, [sp, #0x8]
00000000003db2ac	add	x0, sp, #0x38
00000000003db2b0	add	x3, sp, #0x8
00000000003db2b4	add	x4, sp, #0x58
00000000003db2b8	mov	x2, x25
00000000003db2bc	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeS4_EENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000003db2c0	add	x1, x0, #0x28
00000000003db2c4	str	x1, [sp, #0x8]
00000000003db2c8	add	x0, sp, #0x20
00000000003db2cc	add	x3, sp, #0x8
00000000003db2d0	add	x4, sp, #0x58
00000000003db2d4	mov	x2, x25
00000000003db2d8	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
00000000003db2dc	cmp	x28, x0
00000000003db2e0	b.eq	0x3db2f8
00000000003db2e4	add	x0, x0, #0x28
00000000003db2e8	ldp	x1, x2, [x28, #0x28]
00000000003db2ec	sub	x8, x2, x1
00000000003db2f0	asr	x3, x8, #2
00000000003db2f4	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
00000000003db2f8	ldr	x9, [x28, #0x8]
00000000003db2fc	cbz	x9, 0x3db310
00000000003db300	mov	x8, x9
00000000003db304	ldr	x9, [x9]
00000000003db308	cbnz	x9, 0x3db300
00000000003db30c	b	0x3db324
00000000003db310	ldr	x8, [x28, #0x10]
00000000003db314	ldr	x9, [x8]
00000000003db318	cmp	x9, x28
00000000003db31c	mov	x28, x8
00000000003db320	b.ne	0x3db310
00000000003db324	mov	x28, x8
00000000003db328	cmp	x8, x27
00000000003db32c	b.ne	0x3db2a4
00000000003db330	cmp	x23, x26
00000000003db334	b.eq	0x3db348
00000000003db338	ldr	x1, [sp, #0x20]
00000000003db33c	mov	x0, x23
00000000003db340	mov	x2, x24
00000000003db344	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE14__assign_multiINS_21__tree_const_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEEEvT_SN_
00000000003db348	add	x26, sp, #0x8
00000000003db34c	add	x23, x26, #0x8
00000000003db350	stp	xzr, xzr, [sp, #0x10]
00000000003db354	str	x23, [sp, #0x8]
00000000003db358	mov	x24, x19
00000000003db35c	ldr	x28, [x24, #0x48]!
00000000003db360	add	x27, x24, #0x8
00000000003db364	cmp	x28, x27
00000000003db368	b.eq	0x3db400
00000000003db36c	adrp	x25, 1481 ; 0x9a4000
00000000003db370	ldr	x25, [x25, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003db374	add	x1, x28, #0x20
00000000003db378	str	x1, [sp, #0x58]
00000000003db37c	add	x0, sp, #0x38
00000000003db380	add	x3, sp, #0x58
00000000003db384	add	x4, sp, #0x50
00000000003db388	mov	x2, x25
00000000003db38c	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeS4_EENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000003db390	add	x1, x0, #0x28
00000000003db394	str	x1, [sp, #0x58]
00000000003db398	add	x0, sp, #0x8
00000000003db39c	add	x3, sp, #0x58
00000000003db3a0	add	x4, sp, #0x50
00000000003db3a4	mov	x2, x25
00000000003db3a8	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
00000000003db3ac	cmp	x28, x0
00000000003db3b0	b.eq	0x3db3c8
00000000003db3b4	add	x0, x0, #0x28
00000000003db3b8	ldp	x1, x2, [x28, #0x28]
00000000003db3bc	sub	x8, x2, x1
00000000003db3c0	asr	x3, x8, #2
00000000003db3c4	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
00000000003db3c8	ldr	x9, [x28, #0x8]
00000000003db3cc	cbz	x9, 0x3db3e0
00000000003db3d0	mov	x8, x9
00000000003db3d4	ldr	x9, [x9]
00000000003db3d8	cbnz	x9, 0x3db3d0
00000000003db3dc	b	0x3db3f4
00000000003db3e0	ldr	x8, [x28, #0x10]
00000000003db3e4	ldr	x9, [x8]
00000000003db3e8	cmp	x9, x28
00000000003db3ec	mov	x28, x8
00000000003db3f0	b.ne	0x3db3e0
00000000003db3f4	mov	x28, x8
00000000003db3f8	cmp	x8, x27
00000000003db3fc	b.ne	0x3db374
00000000003db400	cmp	x24, x26
00000000003db404	b.eq	0x3db418
00000000003db408	ldr	x1, [sp, #0x8]
00000000003db40c	mov	x0, x24
00000000003db410	mov	x2, x23
00000000003db414	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE14__assign_multiINS_21__tree_const_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEEEvT_SN_
00000000003db418	ldr	x1, [sp, #0x10]
00000000003db41c	add	x0, sp, #0x8
00000000003db420	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
00000000003db424	ldr	x1, [sp, #0x28]
00000000003db428	add	x0, sp, #0x20
00000000003db42c	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
00000000003db430	ldr	x1, [sp, #0x40]
00000000003db434	add	x0, sp, #0x38
00000000003db438	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeS4_EENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
00000000003db43c	ldr	x0, [x19, #0x18]
00000000003db440	cmp	x0, x21
00000000003db444	b.eq	0x3db45c
00000000003db448	cbz	x0, 0x3db458
00000000003db44c	ldr	x8, [x0]
00000000003db450	ldr	x8, [x8, #0x8]
00000000003db454	blr	x8
00000000003db458	str	xzr, [x19, #0x18]
00000000003db45c	cbz	x21, 0x3db498
00000000003db460	cbnz	w22, 0x3db474
00000000003db464	mov	x0, x21
00000000003db468	mov	w1, #0x0
00000000003db46c	bl	__ZNK20ccMoleculeOrReaction5CloneEj
00000000003db470	mov	x21, x0
00000000003db474	str	x21, [x19, #0x18]
00000000003db478	cmp	w20, #0x2
00000000003db47c	b.ne	0x3db498
00000000003db480	ldr	x8, [x19, #0x20]
00000000003db484	cbz	x8, 0x3db498
00000000003db488	ldr	x8, [x19, #0x40]
00000000003db48c	cbnz	x8, 0x3db498
00000000003db490	mov	x0, x19
00000000003db494	bl	__ZN6CdxMol17ExtractMapFromCdxEv
00000000003db498	ldp	x29, x30, [sp, #0xb0]
00000000003db49c	ldp	x20, x19, [sp, #0xa0]
00000000003db4a0	ldp	x22, x21, [sp, #0x90]
00000000003db4a4	ldp	x24, x23, [sp, #0x80]
00000000003db4a8	ldp	x26, x25, [sp, #0x70]
00000000003db4ac	ldp	x28, x27, [sp, #0x60]
00000000003db4b0	add	sp, sp, #0xc0
00000000003db4b4	ret
00000000003db4b8	b	0x3db4c8
00000000003db4bc	b	0x3db4dc
00000000003db4c0	b	0x3db4f0
00000000003db4c4	b	0x3db4f0
00000000003db4c8	mov	x19, x0
00000000003db4cc	ldr	x1, [sp, #0x10]
00000000003db4d0	add	x0, sp, #0x8
00000000003db4d4	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
00000000003db4d8	b	0x3db4e0
00000000003db4dc	mov	x19, x0
00000000003db4e0	ldr	x1, [sp, #0x28]
00000000003db4e4	add	x0, sp, #0x20
00000000003db4e8	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
00000000003db4ec	b	0x3db4f4
00000000003db4f0	mov	x19, x0
00000000003db4f4	ldr	x1, [sp, #0x40]
00000000003db4f8	add	x0, sp, #0x38
00000000003db4fc	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeS4_EENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
00000000003db500	mov	x0, x19
00000000003db504	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CdxMol::CreateMolFromCdx(ccErr**, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>*)`

- **符号原名**：`__ZN6CdxMol16CreateMolFromCdxEPP5ccErrPNSt3__16vectorINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEENS8_ISA_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：217 行

```asm
00000000003db840	sub	sp, sp, #0xb0
00000000003db844	stp	x28, x27, [sp, #0x50]
00000000003db848	stp	x26, x25, [sp, #0x60]
00000000003db84c	stp	x24, x23, [sp, #0x70]
00000000003db850	stp	x22, x21, [sp, #0x80]
00000000003db854	stp	x20, x19, [sp, #0x90]
00000000003db858	stp	x29, x30, [sp, #0xa0]
00000000003db85c	add	x29, sp, #0xa0
00000000003db860	mov	x19, x0
00000000003db864	ldr	x0, [x0, #0x20]
00000000003db868	cbz	x0, 0x3dbaf4
00000000003db86c	mov	x4, x2
00000000003db870	mov	x5, x1
00000000003db874	add	x8, sp, #0x28
00000000003db878	add	x26, x8, #0x8
00000000003db87c	stp	xzr, xzr, [sp, #0x30]
00000000003db880	stp	xzr, x26, [sp, #0x20]
00000000003db884	add	x8, sp, #0x10
00000000003db888	add	x25, x8, #0x8
00000000003db88c	stp	x25, xzr, [sp, #0x10]
00000000003db890	ldr	w3, [x19, #0x78]
00000000003db894	add	x8, sp, #0x48
00000000003db898	add	x1, sp, #0x28
00000000003db89c	add	x2, sp, #0x10
00000000003db8a0	bl	__Z15CdxToCcMoleculePK11CDXDocumentPNSt3__18multimapIi15ccComponentAtomNS2_4lessIiEENS2_9allocatorINS2_4pairIKiS4_EEEEEEPNS3_Ii15ccComponentBondS6_NS7_INS8_IS9_SE_EEEEEEjPNS2_6vectorINS2_12basic_stringIcNS2_11char_traitsIcEENS7_IcEEEENS7_ISO_EEEEPP5ccErr
00000000003db8a4	ldr	x20, [sp, #0x48]
00000000003db8a8	str	x20, [x19, #0x18]
00000000003db8ac	strb	wzr, [x19, #0x90]
00000000003db8b0	cbz	x20, 0x3dbafc
00000000003db8b4	ldr	x8, [x20]
00000000003db8b8	ldr	x8, [x8, #0xc8]
00000000003db8bc	mov	x0, x20
00000000003db8c0	mov	x1, #0x0
00000000003db8c4	blr	x8
00000000003db8c8	add	x22, x19, #0x30
00000000003db8cc	add	x21, x19, #0x48
00000000003db8d0	add	x27, sp, #0x8
00000000003db8d4	adrp	x23, 1481 ; 0x9a4000
00000000003db8d8	ldr	x23, [x23, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003db8dc	str	x0, [sp, #0x8]
00000000003db8e0	cbz	x0, 0x3db98c
00000000003db8e4	ldr	x8, [sp, #0x38]
00000000003db8e8	cbz	x8, 0x3db92c
00000000003db8ec	str	x27, [sp, #0x48]
00000000003db8f0	add	x1, sp, #0x8
00000000003db8f4	add	x3, sp, #0x48
00000000003db8f8	add	x4, sp, #0x40
00000000003db8fc	mov	x0, x22
00000000003db900	mov	x2, x23
00000000003db904	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
00000000003db908	mov	x24, x0
00000000003db90c	ldr	x0, [sp, #0x8]
00000000003db910	ldr	x8, [x0]
00000000003db914	ldr	x8, [x8, #0x130]
00000000003db918	blr	x8
00000000003db91c	add	x8, x24, #0x28
00000000003db920	sxtw	x1, w0
00000000003db924	mov	x0, x8
00000000003db928	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEm
00000000003db92c	ldr	x8, [sp, #0x20]
00000000003db930	cbz	x8, 0x3db974
00000000003db934	str	x27, [sp, #0x48]
00000000003db938	add	x1, sp, #0x8
00000000003db93c	add	x3, sp, #0x48
00000000003db940	add	x4, sp, #0x40
00000000003db944	mov	x0, x21
00000000003db948	mov	x2, x23
00000000003db94c	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
00000000003db950	mov	x24, x0
00000000003db954	ldr	x0, [sp, #0x8]
00000000003db958	ldr	x8, [x0]
00000000003db95c	ldr	x8, [x8, #0x138]
00000000003db960	blr	x8
00000000003db964	add	x8, x24, #0x28
00000000003db968	sxtw	x1, w0
00000000003db96c	mov	x0, x8
00000000003db970	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEm
00000000003db974	ldr	x0, [x19, #0x18]
00000000003db978	ldr	x1, [sp, #0x8]
00000000003db97c	ldr	x8, [x0]
00000000003db980	ldr	x8, [x8, #0xc8]
00000000003db984	blr	x8
00000000003db988	b	0x3db8dc
00000000003db98c	ldr	x27, [sp, #0x28]
00000000003db990	cmp	x27, x26
00000000003db994	b.eq	0x3dba38
00000000003db998	adrp	x23, 1481 ; 0x9a4000
00000000003db99c	ldr	x23, [x23, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003db9a0	add	x24, x27, #0x28
00000000003db9a4	ldrsw	x28, [x27, #0x30]
00000000003db9a8	str	x24, [sp, #0x48]
00000000003db9ac	add	x3, sp, #0x48
00000000003db9b0	add	x4, sp, #0x8
00000000003db9b4	mov	x0, x22
00000000003db9b8	mov	x1, x24
00000000003db9bc	mov	x2, x23
00000000003db9c0	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
00000000003db9c4	ldp	x9, x8, [x0, #0x28]
00000000003db9c8	sub	x8, x8, x9
00000000003db9cc	cmp	x28, x8, asr #2
00000000003db9d0	b.hs	0x3dba00
00000000003db9d4	ldr	w28, [x27, #0x20]
00000000003db9d8	str	x24, [sp, #0x48]
00000000003db9dc	add	x3, sp, #0x48
00000000003db9e0	add	x4, sp, #0x8
00000000003db9e4	mov	x0, x22
00000000003db9e8	mov	x1, x24
00000000003db9ec	mov	x2, x23
00000000003db9f0	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
00000000003db9f4	ldrsw	x8, [x27, #0x30]
00000000003db9f8	ldr	x9, [x0, #0x28]
00000000003db9fc	str	w28, [x9, x8, lsl #2]
00000000003dba00	ldr	x9, [x27, #0x8]
00000000003dba04	cbz	x9, 0x3dba18
00000000003dba08	mov	x8, x9
00000000003dba0c	ldr	x9, [x9]
00000000003dba10	cbnz	x9, 0x3dba08
00000000003dba14	b	0x3dba2c
00000000003dba18	ldr	x8, [x27, #0x10]
00000000003dba1c	ldr	x9, [x8]
00000000003dba20	cmp	x9, x27
00000000003dba24	mov	x27, x8
00000000003dba28	b.ne	0x3dba18
00000000003dba2c	mov	x27, x8
00000000003dba30	cmp	x8, x26
00000000003dba34	b.ne	0x3db9a0
00000000003dba38	ldr	x24, [sp, #0x10]
00000000003dba3c	cmp	x24, x25
00000000003dba40	b.eq	0x3dbae4
00000000003dba44	adrp	x22, 1481 ; 0x9a4000
00000000003dba48	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003dba4c	add	x23, x24, #0x28
00000000003dba50	ldrsw	x26, [x24, #0x30]
00000000003dba54	str	x23, [sp, #0x48]
00000000003dba58	add	x3, sp, #0x48
00000000003dba5c	add	x4, sp, #0x8
00000000003dba60	mov	x0, x21
00000000003dba64	mov	x1, x23
00000000003dba68	mov	x2, x22
00000000003dba6c	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
00000000003dba70	ldp	x9, x8, [x0, #0x28]
00000000003dba74	sub	x8, x8, x9
00000000003dba78	cmp	x26, x8, asr #2
00000000003dba7c	b.hs	0x3dbaac
00000000003dba80	ldr	w26, [x24, #0x20]
00000000003dba84	str	x23, [sp, #0x48]
00000000003dba88	add	x3, sp, #0x48
00000000003dba8c	add	x4, sp, #0x8
00000000003dba90	mov	x0, x21
00000000003dba94	mov	x1, x23
00000000003dba98	mov	x2, x22
00000000003dba9c	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
00000000003dbaa0	ldrsw	x8, [x24, #0x30]
00000000003dbaa4	ldr	x9, [x0, #0x28]
00000000003dbaa8	str	w26, [x9, x8, lsl #2]
00000000003dbaac	ldr	x9, [x24, #0x8]
00000000003dbab0	cbz	x9, 0x3dbac4
00000000003dbab4	mov	x8, x9
00000000003dbab8	ldr	x9, [x9]
00000000003dbabc	cbnz	x9, 0x3dbab4
00000000003dbac0	b	0x3dbad8
00000000003dbac4	ldr	x8, [x24, #0x10]
00000000003dbac8	ldr	x9, [x8]
00000000003dbacc	cmp	x9, x24
00000000003dbad0	mov	x24, x8
00000000003dbad4	b.ne	0x3dbac4
00000000003dbad8	mov	x24, x8
00000000003dbadc	cmp	x8, x25
00000000003dbae0	b.ne	0x3dba4c
00000000003dbae4	mov	x0, x19
00000000003dbae8	mov	w1, #0x1
00000000003dbaec	bl	__ZN6CdxMol16InsertMapIntoCdxEb
00000000003dbaf0	b	0x3dbb18
00000000003dbaf4	mov	w19, #0x1
00000000003dbaf8	b	0x3dbb38
00000000003dbafc	mov	w0, #0x118
00000000003dbb00	bl	0x889298 ; symbol stub for: __Znwm
00000000003dbb04	mov	x21, x0
00000000003dbb08	bl	__ZN10ccMoleculeC1Ev
00000000003dbb0c	str	x21, [x19, #0x18]
00000000003dbb10	add	x0, x19, #0x30
00000000003dbb14	bl	__ZN10CdxMol_Map5ClearEv
00000000003dbb18	cmp	x20, #0x0
00000000003dbb1c	cset	w19, ne
00000000003dbb20	ldr	x1, [sp, #0x18]
00000000003dbb24	add	x0, sp, #0x10
00000000003dbb28	bl	__ZNSt3__16__treeINS_12__value_typeIi15ccComponentBondEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000003dbb2c	ldr	x1, [sp, #0x30]
00000000003dbb30	add	x0, sp, #0x28
00000000003dbb34	bl	__ZNSt3__16__treeINS_12__value_typeIi15ccComponentAtomEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000003dbb38	mov	x0, x19
00000000003dbb3c	ldp	x29, x30, [sp, #0xa0]
00000000003dbb40	ldp	x20, x19, [sp, #0x90]
00000000003dbb44	ldp	x22, x21, [sp, #0x80]
00000000003dbb48	ldp	x24, x23, [sp, #0x70]
00000000003dbb4c	ldp	x26, x25, [sp, #0x60]
00000000003dbb50	ldp	x28, x27, [sp, #0x50]
00000000003dbb54	add	sp, sp, #0xb0
00000000003dbb58	ret
00000000003dbb5c	mov	x19, x0
00000000003dbb60	mov	x0, x21
00000000003dbb64	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003dbb68	b	0x3dbb84
00000000003dbb6c	b	0x3dbb80
00000000003dbb70	b	0x3dbb80
00000000003dbb74	b	0x3dbb80
00000000003dbb78	b	0x3dbb80
00000000003dbb7c	b	0x3dbb80
00000000003dbb80	mov	x19, x0
00000000003dbb84	ldr	x1, [sp, #0x18]
00000000003dbb88	add	x0, sp, #0x10
00000000003dbb8c	bl	__ZNSt3__16__treeINS_12__value_typeIi15ccComponentBondEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000003dbb90	ldr	x1, [sp, #0x30]
00000000003dbb94	add	x0, sp, #0x28
00000000003dbb98	bl	__ZNSt3__16__treeINS_12__value_typeIi15ccComponentAtomEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000003dbb9c	mov	x0, x19
00000000003dbba0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CdxMol::RandomizeAB()`

- **符号原名**：`__ZN6CdxMol11RandomizeABEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：140 行

```asm
00000000003dd40c	sub	sp, sp, #0x110
00000000003dd410	stp	d9, d8, [sp, #0xc0]
00000000003dd414	stp	x24, x23, [sp, #0xd0]
00000000003dd418	stp	x22, x21, [sp, #0xe0]
00000000003dd41c	stp	x20, x19, [sp, #0xf0]
00000000003dd420	stp	x29, x30, [sp, #0x100]
00000000003dd424	add	x29, sp, #0x100
00000000003dd428	mov	x19, x0
00000000003dd42c	ldr	x0, [x0, #0x18]
00000000003dd430	cbz	x0, 0x3dd5d8
00000000003dd434	sub	x8, x29, #0x70
00000000003dd438	add	x8, x8, #0x8
00000000003dd43c	stp	xzr, xzr, [x29, #-0x68]
00000000003dd440	stur	x8, [x29, #-0x70]
00000000003dd444	add	x8, sp, #0x78
00000000003dd448	add	x8, x8, #0x8
00000000003dd44c	stp	xzr, xzr, [sp, #0x80]
00000000003dd450	str	x8, [sp, #0x78]
00000000003dd454	ldr	x8, [x0]
00000000003dd458	ldr	x8, [x8, #0xc8]
00000000003dd45c	mov	x1, #0x0
00000000003dd460	blr	x8
00000000003dd464	mov	x1, x0
00000000003dd468	mov	x21, sp
00000000003dd46c	add	x22, x21, #0x18
00000000003dd470	adrp	x8, 1403 ; 0x958000
00000000003dd474	ldr	d8, [x8, #0x8c0]
00000000003dd478	add	x23, sp, #0x70
00000000003dd47c	adrp	x20, 1479 ; 0x9a4000
00000000003dd480	ldr	x20, [x20, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003dd484	str	x1, [sp, #0x70]
00000000003dd488	cbz	x1, 0x3dd594
00000000003dd48c	mov	x0, sp
00000000003dd490	bl	__ZN13ccRandomizeABC1ER10ccMolecule
00000000003dd494	mov	x0, #0x0
00000000003dd498	bl	0x889c4c ; symbol stub for: _time
00000000003dd49c	stur	d8, [x29, #-0x54]
00000000003dd4a0	stur	w0, [x29, #-0x58]
00000000003dd4a4	mov	x0, sp
00000000003dd4a8	sub	x1, x29, #0x58
00000000003dd4ac	bl	__ZN13ccRandomizeAB7ExecuteER8csRandom
00000000003dd4b0	stur	x23, [x29, #-0x58]
00000000003dd4b4	sub	x0, x29, #0x70
00000000003dd4b8	add	x1, sp, #0x70
00000000003dd4bc	sub	x3, x29, #0x58
00000000003dd4c0	sub	x4, x29, #0x48
00000000003dd4c4	mov	x2, x20
00000000003dd4c8	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS3_S8_NS_4lessIS3_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000003dd4cc	add	x0, x0, #0x28
00000000003dd4d0	cmp	x0, x21
00000000003dd4d4	b.eq	0x3dd4e8
00000000003dd4d8	ldp	x1, x2, [sp]
00000000003dd4dc	sub	x8, x2, x1
00000000003dd4e0	asr	x3, x8, #2
00000000003dd4e4	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
00000000003dd4e8	stur	x23, [x29, #-0x58]
00000000003dd4ec	add	x0, sp, #0x78
00000000003dd4f0	add	x1, sp, #0x70
00000000003dd4f4	sub	x3, x29, #0x58
00000000003dd4f8	sub	x4, x29, #0x48
00000000003dd4fc	mov	x2, x20
00000000003dd500	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS3_S8_NS_4lessIS3_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000003dd504	add	x0, x0, #0x28
00000000003dd508	cmp	x0, x22
00000000003dd50c	b.eq	0x3dd520
00000000003dd510	ldp	x1, x2, [sp, #0x18]
00000000003dd514	sub	x8, x2, x1
00000000003dd518	asr	x3, x8, #2
00000000003dd51c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
00000000003dd520	ldr	x0, [sp, #0x58]
00000000003dd524	cbz	x0, 0x3dd530
00000000003dd528	str	x0, [sp, #0x60]
00000000003dd52c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003dd530	ldr	x0, [sp, #0x40]
00000000003dd534	cbz	x0, 0x3dd540
00000000003dd538	str	x0, [sp, #0x48]
00000000003dd53c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003dd540	ldr	x0, [sp, #0x18]
00000000003dd544	cbz	x0, 0x3dd550
00000000003dd548	str	x0, [sp, #0x20]
00000000003dd54c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003dd550	ldr	x0, [sp]
00000000003dd554	cbz	x0, 0x3dd560
00000000003dd558	str	x0, [sp, #0x8]
00000000003dd55c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003dd560	ldr	x0, [x19, #0x18]
00000000003dd564	cbnz	x0, 0x3dd57c
00000000003dd568	mov	x0, x19
00000000003dd56c	mov	x1, #0x0
00000000003dd570	mov	x2, #0x0
00000000003dd574	bl	__ZN6CdxMol16CreateMolFromCdxEPP5ccErrPNSt3__16vectorINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEENS8_ISA_EEEE
00000000003dd578	ldr	x0, [x19, #0x18]
00000000003dd57c	ldr	x1, [sp, #0x70]
00000000003dd580	ldr	x8, [x0]
00000000003dd584	ldr	x8, [x8, #0xc8]
00000000003dd588	blr	x8
00000000003dd58c	mov	x1, x0
00000000003dd590	b	0x3dd484
00000000003dd594	sub	x1, x29, #0x70
00000000003dd598	add	x2, sp, #0x78
00000000003dd59c	mov	x0, x19
00000000003dd5a0	bl	__ZN6CdxMol5RemapERKNSt3__13mapIP10ccMoleculeNS0_6vectorIiNS0_9allocatorIiEEEENS0_4lessIS3_EENS5_INS0_4pairIKS3_S7_EEEEEESG_
00000000003dd5a4	ldr	x1, [sp, #0x80]
00000000003dd5a8	add	x0, sp, #0x78
00000000003dd5ac	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS3_S8_NS_4lessIS3_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000003dd5b0	ldur	x1, [x29, #-0x68]
00000000003dd5b4	sub	x0, x29, #0x70
00000000003dd5b8	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS3_S8_NS_4lessIS3_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000003dd5bc	ldp	x29, x30, [sp, #0x100]
00000000003dd5c0	ldp	x20, x19, [sp, #0xf0]
00000000003dd5c4	ldp	x22, x21, [sp, #0xe0]
00000000003dd5c8	ldp	x24, x23, [sp, #0xd0]
00000000003dd5cc	ldp	d9, d8, [sp, #0xc0]
00000000003dd5d0	add	sp, sp, #0x110
00000000003dd5d4	ret
00000000003dd5d8	ldr	x8, [x19, #0x20]
00000000003dd5dc	cbz	x8, 0x3dd5bc
00000000003dd5e0	mov	x0, x19
00000000003dd5e4	mov	x1, #0x0
00000000003dd5e8	mov	x2, #0x0
00000000003dd5ec	bl	__ZN6CdxMol16CreateMolFromCdxEPP5ccErrPNSt3__16vectorINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEENS8_ISA_EEEE
00000000003dd5f0	ldr	x0, [x19, #0x18]
00000000003dd5f4	cbnz	x0, 0x3dd434
00000000003dd5f8	b	0x3dd5bc
00000000003dd5fc	b	0x3dd608
00000000003dd600	b	0x3dd608
00000000003dd604	b	0x3dd608
00000000003dd608	mov	x19, x0
00000000003dd60c	b	0x3dd61c
00000000003dd610	mov	x19, x0
00000000003dd614	mov	x0, sp
00000000003dd618	bl	__ZN13ccRandomizeABD1Ev
00000000003dd61c	ldr	x1, [sp, #0x80]
00000000003dd620	add	x0, sp, #0x78
00000000003dd624	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS3_S8_NS_4lessIS3_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000003dd628	ldur	x1, [x29, #-0x68]
00000000003dd62c	sub	x0, x29, #0x70
00000000003dd630	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS3_S8_NS_4lessIS3_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000003dd634	mov	x0, x19
00000000003dd638	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CdxMol::IsMapStoredInsideCdx(unsigned short*, CDXObjectTag const**, std::__1::vector<unsigned char, std::__1::allocator<unsigned char>>*) const`

- **符号原名**：`__ZNK6CdxMol20IsMapStoredInsideCdxEPtPPK12CDXObjectTagPNSt3__16vectorIhNS5_9allocatorIhEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：137 行

```asm
00000000003dc650	stp	x28, x27, [sp, #-0x60]!
00000000003dc654	stp	x26, x25, [sp, #0x10]
00000000003dc658	stp	x24, x23, [sp, #0x20]
00000000003dc65c	stp	x22, x21, [sp, #0x30]
00000000003dc660	stp	x20, x19, [sp, #0x40]
00000000003dc664	stp	x29, x30, [sp, #0x50]
00000000003dc668	add	x29, sp, #0x50
00000000003dc66c	mov	x19, x3
00000000003dc670	mov	x21, x2
00000000003dc674	mov	x20, x1
00000000003dc678	mov	x22, x0
00000000003dc67c	cbz	x2, 0x3dc684
00000000003dc680	str	xzr, [x21]
00000000003dc684	cbz	x19, 0x3dc690
00000000003dc688	ldr	x8, [x19]
00000000003dc68c	str	x8, [x19, #0x8]
00000000003dc690	ldr	x0, [x22, #0x20]
00000000003dc694	cbz	x0, 0x3dc7cc
00000000003dc698	mov	w1, #0x8011
00000000003dc69c	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
00000000003dc6a0	cmp	x0, x1
00000000003dc6a4	b.eq	0x3dc75c
00000000003dc6a8	mov	x27, x0
00000000003dc6ac	mov	x24, x1
00000000003dc6b0	adrp	x25, 1529 ; 0x9d5000
00000000003dc6b4	add	x25, x25, #0x3e0
00000000003dc6b8	adrp	x26, 1530 ; 0x9d6000
00000000003dc6bc	add	x26, x26, #0x8b0
00000000003dc6c0	mov	x28, #0x6363
00000000003dc6c4	movk	x28, #0x6f4d, lsl #16
00000000003dc6c8	movk	x28, #0x4d6c, lsl #32
00000000003dc6cc	movk	x28, #0x7061, lsl #48
00000000003dc6d0	ldr	x0, [x27, #0x28]
00000000003dc6d4	cbz	x0, 0x3dc724
00000000003dc6d8	mov	x1, x25
00000000003dc6dc	mov	x2, x26
00000000003dc6e0	mov	x3, #0x0
00000000003dc6e4	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003dc6e8	cbz	x0, 0x3dc724
00000000003dc6ec	mov	x23, x0
00000000003dc6f0	add	x8, x0, #0x140
00000000003dc6f4	ldrsb	w9, [x0, #0x157]
00000000003dc6f8	tbnz	w9, #0x1f, 0x3dc708
00000000003dc6fc	cmp	w9, #0x8
00000000003dc700	b.eq	0x3dc718
00000000003dc704	b	0x3dc724
00000000003dc708	ldr	x9, [x23, #0x148]
00000000003dc70c	cmp	x9, #0x8
00000000003dc710	b.ne	0x3dc724
00000000003dc714	ldr	x8, [x8]
00000000003dc718	ldr	x8, [x8]
00000000003dc71c	cmp	x8, x28
00000000003dc720	b.eq	0x3dc7e8
00000000003dc724	ldr	x9, [x27, #0x8]
00000000003dc728	cbz	x9, 0x3dc73c
00000000003dc72c	mov	x8, x9
00000000003dc730	ldr	x9, [x9]
00000000003dc734	cbnz	x9, 0x3dc72c
00000000003dc738	b	0x3dc750
00000000003dc73c	ldr	x8, [x27, #0x10]
00000000003dc740	ldr	x9, [x8]
00000000003dc744	cmp	x9, x27
00000000003dc748	mov	x27, x8
00000000003dc74c	b.ne	0x3dc73c
00000000003dc750	mov	x27, x8
00000000003dc754	cmp	x8, x24
00000000003dc758	b.ne	0x3dc6d0
00000000003dc75c	ldr	x0, [x22, #0x20]
00000000003dc760	mov	w1, #0x4000
00000000003dc764	bl	__ZNK9CDXObject12GetAttributeE10CDXDatumID
00000000003dc768	mov	x21, x0
00000000003dc76c	cbz	x0, 0x3dc7c4
00000000003dc770	cbz	x20, 0x3dc77c
00000000003dc774	mov	w8, #0x4000
00000000003dc778	strh	w8, [x20]
00000000003dc77c	cbz	x19, 0x3dc7c4
00000000003dc780	ldp	x22, x20, [x21]
00000000003dc784	ldp	x8, x9, [x19]
00000000003dc788	sub	x10, x9, x8
00000000003dc78c	subs	x1, x20, x10
00000000003dc790	b.ls	0x3dc7a4
00000000003dc794	mov	x0, x19
00000000003dc798	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEE8__appendEm
00000000003dc79c	ldp	x8, x9, [x19]
00000000003dc7a0	b	0x3dc7b0
00000000003dc7a4	b.hs	0x3dc7b0
00000000003dc7a8	add	x9, x8, x20
00000000003dc7ac	str	x9, [x19, #0x8]
00000000003dc7b0	cmp	x8, x9
00000000003dc7b4	csel	x0, xzr, x8, eq
00000000003dc7b8	mov	x1, x22
00000000003dc7bc	mov	x2, x20
00000000003dc7c0	bl	0x889688 ; symbol stub for: _memcpy
00000000003dc7c4	cmp	x21, #0x0
00000000003dc7c8	cset	w0, ne
00000000003dc7cc	ldp	x29, x30, [sp, #0x50]
00000000003dc7d0	ldp	x20, x19, [sp, #0x40]
00000000003dc7d4	ldp	x22, x21, [sp, #0x30]
00000000003dc7d8	ldp	x24, x23, [sp, #0x20]
00000000003dc7dc	ldp	x26, x25, [sp, #0x10]
00000000003dc7e0	ldp	x28, x27, [sp], #0x60
00000000003dc7e4	ret
00000000003dc7e8	cbz	x20, 0x3dc7f4
00000000003dc7ec	mov	w8, #0x8011
00000000003dc7f0	strh	w8, [x20]
00000000003dc7f4	cbz	x21, 0x3dc7fc
00000000003dc7f8	str	x23, [x21]
00000000003dc7fc	cbz	x19, 0x3dc86c
00000000003dc800	ldrsb	w8, [x23, #0x17f]
00000000003dc804	tbnz	w8, #0x1f, 0x3dc814
00000000003dc808	and	x10, x8, #0xff
00000000003dc80c	cbnz	w10, 0x3dc81c
00000000003dc810	b	0x3dc86c
00000000003dc814	ldr	x10, [x23, #0x170]
00000000003dc818	cbz	x10, 0x3dc86c
00000000003dc81c	ldp	x8, x9, [x19]
00000000003dc820	sub	x11, x9, x8
00000000003dc824	subs	x1, x10, x11
00000000003dc828	b.ls	0x3dc83c
00000000003dc82c	mov	x0, x19
00000000003dc830	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEE8__appendEm
00000000003dc834	ldp	x8, x9, [x19]
00000000003dc838	b	0x3dc848
00000000003dc83c	b.hs	0x3dc848
00000000003dc840	add	x9, x8, x10
00000000003dc844	str	x9, [x19, #0x8]
00000000003dc848	cmp	x8, x9
00000000003dc84c	csel	x0, xzr, x8, eq
00000000003dc850	ldrsb	w8, [x23, #0x17f]
00000000003dc854	tbnz	w8, #0x1f, 0x3dc864
00000000003dc858	add	x1, x23, #0x168
00000000003dc85c	and	x2, x8, #0xff
00000000003dc860	b	0x3dc868
00000000003dc864	ldp	x1, x2, [x23, #0x168]
00000000003dc868	bl	0x889688 ; symbol stub for: _memcpy
00000000003dc86c	mov	w0, #0x1
00000000003dc870	b	0x3dc7cc
```

### `CdxMol::ExtractMapFromCdx()`

- **符号原名**：`__ZN6CdxMol17ExtractMapFromCdxEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：104 行

```asm
00000000003dc2fc	sub	sp, sp, #0x180
00000000003dc300	stp	x22, x21, [sp, #0x150]
00000000003dc304	stp	x20, x19, [sp, #0x160]
00000000003dc308	stp	x29, x30, [sp, #0x170]
00000000003dc30c	add	x29, sp, #0x170
00000000003dc310	mov	x20, x0
00000000003dc314	add	x19, x0, #0x30
00000000003dc318	mov	x0, x19
00000000003dc31c	bl	__ZN10CdxMol_Map5ClearEv
00000000003dc320	ldr	x8, [x20, #0x18]
00000000003dc324	cbz	x8, 0x3dc410
00000000003dc328	stp	xzr, xzr, [x29, #-0x48]
00000000003dc32c	stur	xzr, [x29, #-0x38]
00000000003dc330	sub	x1, x29, #0x22
00000000003dc334	sub	x2, x29, #0x30
00000000003dc338	sub	x3, x29, #0x48
00000000003dc33c	mov	x0, x20
00000000003dc340	bl	__ZNK6CdxMol20IsMapStoredInsideCdxEPtPPK12CDXObjectTagPNSt3__16vectorIhNS5_9allocatorIhEEEE
00000000003dc344	cbz	w0, 0x3dc418
00000000003dc348	ldp	x1, x8, [x29, #-0x48]
00000000003dc34c	cmp	x1, x8
00000000003dc350	b.eq	0x3dc448
00000000003dc354	sub	x2, x8, x1
00000000003dc358	sub	x0, x29, #0x60
00000000003dc35c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006EPKcm
00000000003dc360	mov	x0, sp
00000000003dc364	sub	x1, x29, #0x60
00000000003dc368	mov	w2, #0x8
00000000003dc36c	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000003dc370	ldr	x2, [x20, #0x18]
00000000003dc374	cbnz	x2, 0x3dc388
00000000003dc378	mov	x0, x20
00000000003dc37c	mov	x1, #0x0
00000000003dc380	bl	__ZN6CdxMol16CreateMolFromCdxEPP5ccErrPNSt3__16vectorINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEENS8_ISA_EEEE
00000000003dc384	ldr	x2, [x20, #0x18]
00000000003dc388	mov	x20, sp
00000000003dc38c	mov	x1, sp
00000000003dc390	mov	x0, x19
00000000003dc394	bl	__ZN10CdxMol_Map12Serialize_InERNSt3__119basic_istringstreamIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK20ccMoleculeOrReactionPK11CDXDocumentPP5ccErr
00000000003dc398	mov	x19, x0
00000000003dc39c	adrp	x21, 1480 ; 0x9a4000
00000000003dc3a0	ldr	x21, [x21, #0xa08] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000003dc3a4	ldr	x8, [x21]
00000000003dc3a8	str	x8, [sp]
00000000003dc3ac	ldr	x9, [x21, #0x18]
00000000003dc3b0	ldur	x8, [x8, #-0x18]
00000000003dc3b4	str	x9, [x20, x8]
00000000003dc3b8	add	x20, x20, #0x10
00000000003dc3bc	adrp	x8, 1532 ; 0x9d8000
00000000003dc3c0	add	x8, x8, #0x750
00000000003dc3c4	add	x8, x8, #0x10
00000000003dc3c8	str	x8, [sp, #0x10]
00000000003dc3cc	ldrsb	w8, [sp, #0x67]
00000000003dc3d0	tbz	w8, #0x1f, 0x3dc3dc
00000000003dc3d4	ldr	x0, [sp, #0x50]
00000000003dc3d8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003dc3dc	mov	x0, x20
00000000003dc3e0	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000003dc3e4	add	x1, x21, #0x8
00000000003dc3e8	mov	x20, sp
00000000003dc3ec	mov	x0, sp
00000000003dc3f0	bl	0x888e84 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
00000000003dc3f4	add	x0, x20, #0x78
00000000003dc3f8	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000003dc3fc	ldursb	w8, [x29, #-0x49]
00000000003dc400	tbz	w8, #0x1f, 0x3dc41c
00000000003dc404	ldur	x0, [x29, #-0x60]
00000000003dc408	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003dc40c	b	0x3dc41c
00000000003dc410	mov	w19, #0x1
00000000003dc414	b	0x3dc430
00000000003dc418	mov	w19, #0x0
00000000003dc41c	ldur	x1, [x29, #-0x48]
00000000003dc420	cbz	x1, 0x3dc430
00000000003dc424	stur	x1, [x29, #-0x40]
00000000003dc428	mov	x0, x1
00000000003dc42c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003dc430	mov	x0, x19
00000000003dc434	ldp	x29, x30, [sp, #0x170]
00000000003dc438	ldp	x20, x19, [sp, #0x160]
00000000003dc43c	ldp	x22, x21, [sp, #0x150]
00000000003dc440	add	sp, sp, #0x180
00000000003dc444	ret
00000000003dc448	mov	w19, #0x0
00000000003dc44c	cbnz	x1, 0x3dc424
00000000003dc450	b	0x3dc430
00000000003dc454	mov	x19, x0
00000000003dc458	b	0x3dc46c
00000000003dc45c	b	0x3dc480
00000000003dc460	mov	x19, x0
00000000003dc464	mov	x0, sp
00000000003dc468	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000003dc46c	ldursb	w8, [x29, #-0x49]
00000000003dc470	tbz	w8, #0x1f, 0x3dc484
00000000003dc474	ldur	x0, [x29, #-0x60]
00000000003dc478	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003dc47c	b	0x3dc484
00000000003dc480	mov	x19, x0
00000000003dc484	ldur	x0, [x29, #-0x48]
00000000003dc488	cbz	x0, 0x3dc494
00000000003dc48c	stur	x0, [x29, #-0x40]
00000000003dc490	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003dc494	mov	x0, x19
00000000003dc498	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CdxMol::Name() const`

- **符号原名**：`__ZNK6CdxMol4NameEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：77 行

```asm
00000000003dbd60	sub	sp, sp, #0x60
00000000003dbd64	stp	x22, x21, [sp, #0x30]
00000000003dbd68	stp	x20, x19, [sp, #0x40]
00000000003dbd6c	stp	x29, x30, [sp, #0x50]
00000000003dbd70	add	x29, sp, #0x50
00000000003dbd74	mov	x9, x0
00000000003dbd78	mov	x19, x8
00000000003dbd7c	stp	xzr, xzr, [x8]
00000000003dbd80	str	xzr, [x8, #0x10]
00000000003dbd84	ldr	x0, [x0, #0x20]
00000000003dbd88	ldr	x20, [x9, #0x18]
00000000003dbd8c	cbz	x0, 0x3dbdcc
00000000003dbd90	mov	x21, sp
00000000003dbd94	mov	x8, sp
00000000003dbd98	bl	__ZNK11CDXDocument4NameEv
00000000003dbd9c	ldrsb	w8, [sp, #0x17]
00000000003dbda0	ldr	x9, [sp]
00000000003dbda4	cmp	w8, #0x0
00000000003dbda8	csel	x1, x9, x21, lt
00000000003dbdac	mov	x0, x19
00000000003dbdb0	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000003dbdb4	ldr	x0, [sp, #0x18]
00000000003dbdb8	cbz	x0, 0x3dbdc4
00000000003dbdbc	str	x0, [sp, #0x20]
00000000003dbdc0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003dbdc4	ldrsb	w8, [sp, #0x17]
00000000003dbdc8	tbnz	w8, #0x1f, 0x3dbe44
00000000003dbdcc	cbz	x20, 0x3dbe50
00000000003dbdd0	ldrb	w8, [x19, #0x17]
00000000003dbdd4	sxtb	w9, w8
00000000003dbdd8	ldr	x10, [x19, #0x8]
00000000003dbddc	cmp	w9, #0x0
00000000003dbde0	csel	x8, x10, x8, lt
00000000003dbde4	cbnz	x8, 0x3dbe50
00000000003dbde8	add	x1, x20, #0x18
00000000003dbdec	mov	x0, x19
00000000003dbdf0	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000003dbdf4	ldrb	w8, [x19, #0x17]
00000000003dbdf8	sxtb	w9, w8
00000000003dbdfc	ldr	x10, [x19, #0x8]
00000000003dbe00	cmp	w9, #0x0
00000000003dbe04	csel	x8, x10, x8, lt
00000000003dbe08	cbnz	x8, 0x3dbe50
00000000003dbe0c	ldr	x8, [x20]
00000000003dbe10	ldr	x8, [x8, #0x128]
00000000003dbe14	mov	x0, x20
00000000003dbe18	blr	x8
00000000003dbe1c	tbnz	w0, #0x0, 0x3dbe50
00000000003dbe20	ldr	x8, [x20]
00000000003dbe24	ldr	x8, [x8, #0x110]
00000000003dbe28	mov	x0, x20
00000000003dbe2c	mov	x1, #0x0
00000000003dbe30	blr	x8
00000000003dbe34	mov	x1, x0
00000000003dbe38	mov	x0, x19
00000000003dbe3c	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000003dbe40	b	0x3dbe50
00000000003dbe44	ldr	x0, [sp]
00000000003dbe48	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003dbe4c	cbnz	x20, 0x3dbdd0
00000000003dbe50	ldp	x29, x30, [sp, #0x50]
00000000003dbe54	ldp	x20, x19, [sp, #0x40]
00000000003dbe58	ldp	x22, x21, [sp, #0x30]
00000000003dbe5c	add	sp, sp, #0x60
00000000003dbe60	ret
00000000003dbe64	b	0x3dbe78
00000000003dbe68	mov	x20, x0
00000000003dbe6c	mov	x0, sp
00000000003dbe70	bl	__ZN9CDXStringD1Ev
00000000003dbe74	b	0x3dbe7c
00000000003dbe78	mov	x20, x0
00000000003dbe7c	ldrsb	w8, [x19, #0x17]
00000000003dbe80	tbz	w8, #0x1f, 0x3dbe8c
00000000003dbe84	ldr	x0, [x19]
00000000003dbe88	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003dbe8c	mov	x0, x20
00000000003dbe90	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CdxMol::SetCdxPart(CDXDocument const*, TransferOwnership, CdxMol::CdxMapAction)`

- **符号原名**：`__ZN6CdxMol10SetCdxPartEPK11CDXDocument17TransferOwnershipNS_12CdxMapActionE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：69 行

```asm
00000000003db5ec	stp	x22, x21, [sp, #-0x30]!
00000000003db5f0	stp	x20, x19, [sp, #0x10]
00000000003db5f4	stp	x29, x30, [sp, #0x20]
00000000003db5f8	add	x29, sp, #0x20
00000000003db5fc	mov	x20, x3
00000000003db600	mov	x22, x2
00000000003db604	mov	x21, x1
00000000003db608	mov	x19, x0
00000000003db60c	ldr	x0, [x0, #0x20]
00000000003db610	cmp	x0, x1
00000000003db614	b.eq	0x3db62c
00000000003db618	cbz	x0, 0x3db628
00000000003db61c	ldr	x8, [x0]
00000000003db620	ldr	x8, [x8, #0x48]
00000000003db624	blr	x8
00000000003db628	str	xzr, [x19, #0x20]
00000000003db62c	cmp	w20, #0x1
00000000003db630	b.ne	0x3db64c
00000000003db634	add	x0, x19, #0x30
00000000003db638	bl	__ZN10CdxMol_Map5ClearEv
00000000003db63c	mov	x0, x19
00000000003db640	bl	__ZN6CdxMol16DeleteMapFromCdxEv
00000000003db644	strb	wzr, [x19, #0x90]
00000000003db648	b	0x3db664
00000000003db64c	cbz	w20, 0x3db680
00000000003db650	cmp	w20, #0x2
00000000003db654	b.ne	0x3db664
00000000003db658	cbnz	x21, 0x3db664
00000000003db65c	add	x0, x19, #0x30
00000000003db660	bl	__ZN10CdxMol_Map5ClearEv
00000000003db664	ldr	x0, [x19, #0x80]
00000000003db668	cbz	x0, 0x3db670
00000000003db66c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003db670	str	xzr, [x19, #0x80]
00000000003db674	add	x0, x19, #0x88
00000000003db678	bl	__Z13DeleteAndNullI17ccDrawingSettingsEvRPT_
00000000003db67c	strb	wzr, [x19, #0x90]
00000000003db680	cbz	x21, 0x3db6dc
00000000003db684	cbnz	w22, 0x3db6a0
00000000003db688	mov	w0, #0x2b8
00000000003db68c	bl	0x889298 ; symbol stub for: __Znwm
00000000003db690	mov	x22, x0
00000000003db694	mov	x1, x21
00000000003db698	bl	__ZN11CDXDocumentC1ERKS_
00000000003db69c	mov	x21, x22
00000000003db6a0	str	x21, [x19, #0x20]
00000000003db6a4	cmp	w20, #0x1
00000000003db6a8	b.ne	0x3db6c0
00000000003db6ac	mov	x0, x19
00000000003db6b0	ldp	x29, x30, [sp, #0x20]
00000000003db6b4	ldp	x20, x19, [sp, #0x10]
00000000003db6b8	ldp	x22, x21, [sp], #0x30
00000000003db6bc	b	__ZN6CdxMol16DeleteMapFromCdxEv
00000000003db6c0	cmp	w20, #0x2
00000000003db6c4	b.ne	0x3db6dc
00000000003db6c8	mov	x0, x19
00000000003db6cc	ldp	x29, x30, [sp, #0x20]
00000000003db6d0	ldp	x20, x19, [sp, #0x10]
00000000003db6d4	ldp	x22, x21, [sp], #0x30
00000000003db6d8	b	__ZN6CdxMol17ExtractMapFromCdxEv
00000000003db6dc	ldp	x29, x30, [sp, #0x20]
00000000003db6e0	ldp	x20, x19, [sp, #0x10]
00000000003db6e4	ldp	x22, x21, [sp], #0x30
00000000003db6e8	ret
00000000003db6ec	mov	x19, x0
00000000003db6f0	mov	x0, x22
00000000003db6f4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003db6f8	mov	x0, x19
00000000003db6fc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CdxMol::HasAtoms() const`

- **符号原名**：`__ZNK6CdxMol8HasAtomsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：57 行

```asm
00000000003dc08c	sub	sp, sp, #0x60
00000000003dc090	stp	x22, x21, [sp, #0x30]
00000000003dc094	stp	x20, x19, [sp, #0x40]
00000000003dc098	stp	x29, x30, [sp, #0x50]
00000000003dc09c	add	x29, sp, #0x50
00000000003dc0a0	ldr	x8, [x0, #0x18]
00000000003dc0a4	cbz	x8, 0x3dc0d8
00000000003dc0a8	ldr	x9, [x8]
00000000003dc0ac	ldr	x9, [x9, #0x130]
00000000003dc0b0	mov	x0, x8
00000000003dc0b4	blr	x9
00000000003dc0b8	cmp	w0, #0x0
00000000003dc0bc	cset	w19, gt
00000000003dc0c0	mov	x0, x19
00000000003dc0c4	ldp	x29, x30, [sp, #0x50]
00000000003dc0c8	ldp	x20, x19, [sp, #0x40]
00000000003dc0cc	ldp	x22, x21, [sp, #0x30]
00000000003dc0d0	add	sp, sp, #0x60
00000000003dc0d4	ret
00000000003dc0d8	ldr	x8, [x0, #0x20]
00000000003dc0dc	cbz	x8, 0x3dc14c
00000000003dc0e0	mov	w1, #0x1
00000000003dc0e4	bl	__ZNK6CdxMol12GetFirstPageEb
00000000003dc0e8	mov	x1, x0
00000000003dc0ec	mov	x0, sp
00000000003dc0f0	mov	w2, #0x8003
00000000003dc0f4	bl	__ZN28CdxGetChildrenIgnoringGroupsC1EPK9CDXObjectt
00000000003dc0f8	adrp	x19, 1529 ; 0x9d5000
00000000003dc0fc	add	x19, x19, #0x3e0
00000000003dc100	adrp	x20, 1529 ; 0x9d5000
00000000003dc104	add	x20, x20, #0x1e0
00000000003dc108	mov	x0, sp
00000000003dc10c	bl	__ZN28CdxGetChildrenIgnoringGroups9NextChildEv
00000000003dc110	mov	x21, x0
00000000003dc114	cbz	x0, 0x3dc130
00000000003dc118	mov	x0, x21
00000000003dc11c	mov	x1, x19
00000000003dc120	mov	x2, x20
00000000003dc124	mov	x3, #0x0
00000000003dc128	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003dc12c	cbz	x0, 0x3dc108
00000000003dc130	cmp	x21, #0x0
00000000003dc134	cset	w19, ne
00000000003dc138	ldr	x0, [sp, #0x10]
00000000003dc13c	cbz	x0, 0x3dc0c0
00000000003dc140	str	x0, [sp, #0x18]
00000000003dc144	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003dc148	b	0x3dc0c0
00000000003dc14c	mov	w19, #0x0
00000000003dc150	b	0x3dc0c0
00000000003dc154	mov	x19, x0
00000000003dc158	ldr	x0, [sp, #0x10]
00000000003dc15c	cbz	x0, 0x3dc168
00000000003dc160	str	x0, [sp, #0x18]
00000000003dc164	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003dc168	mov	x0, x19
00000000003dc16c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CdxMol::TransferTo(CdxMol&)`

- **符号原名**：`__ZN6CdxMol10TransferToERS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：56 行

```asm
00000000003dabac	stp	x22, x21, [sp, #-0x30]!
00000000003dabb0	stp	x20, x19, [sp, #0x10]
00000000003dabb4	stp	x29, x30, [sp, #0x20]
00000000003dabb8	add	x29, sp, #0x20
00000000003dabbc	mov	x20, x1
00000000003dabc0	mov	x19, x0
00000000003dabc4	mov	x22, x0
00000000003dabc8	ldr	x1, [x22, #0x18]!
00000000003dabcc	mov	x0, x20
00000000003dabd0	mov	w2, #0x1
00000000003dabd4	mov	w3, #0x0
00000000003dabd8	bl	__ZN6CdxMol10SetMolPartEPK20ccMoleculeOrReaction17TransferOwnershipNS_11CcMapActionE
00000000003dabdc	ldr	x21, [x22, #0x8]
00000000003dabe0	ldr	x0, [x20, #0x20]
00000000003dabe4	cmp	x0, x21
00000000003dabe8	b.eq	0x3dac00
00000000003dabec	cbz	x0, 0x3dabfc
00000000003dabf0	ldr	x8, [x0]
00000000003dabf4	ldr	x8, [x8, #0x48]
00000000003dabf8	blr	x8
00000000003dabfc	str	xzr, [x20, #0x20]
00000000003dac00	cbz	x21, 0x3dac08
00000000003dac04	str	x21, [x20, #0x20]
00000000003dac08	add	x21, x19, #0x30
00000000003dac0c	add	x0, x20, #0x30
00000000003dac10	mov	x1, x21
00000000003dac14	bl	__ZN10CdxMol_MapaSERKS_
00000000003dac18	stp	xzr, xzr, [x22]
00000000003dac1c	ldr	x8, [x20, #0x80]
00000000003dac20	ldr	x9, [x19, #0x80]
00000000003dac24	str	x9, [x20, #0x80]
00000000003dac28	str	x8, [x19, #0x80]
00000000003dac2c	mov	x22, x19
00000000003dac30	ldr	x8, [x22, #0x88]!
00000000003dac34	ldr	x9, [x20, #0x88]
00000000003dac38	str	x8, [x20, #0x88]
00000000003dac3c	str	x9, [x22]
00000000003dac40	ldr	x0, [x19, #0x80]
00000000003dac44	cbz	x0, 0x3dac4c
00000000003dac48	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003dac4c	str	xzr, [x19, #0x80]
00000000003dac50	mov	x0, x22
00000000003dac54	bl	__Z13DeleteAndNullI17ccDrawingSettingsEvRPT_
00000000003dac58	ldrb	w8, [x19, #0x90]
00000000003dac5c	strb	w8, [x20, #0x90]
00000000003dac60	ldr	w8, [x19, #0x28]
00000000003dac64	str	w8, [x20, #0x28]
00000000003dac68	mov	x0, x21
00000000003dac6c	bl	__ZN10CdxMol_Map5ClearEv
00000000003dac70	mov	x0, x19
00000000003dac74	bl	__ZN6CdxMol16DeleteMapFromCdxEv
00000000003dac78	strb	wzr, [x19, #0x90]
00000000003dac7c	ldp	x29, x30, [sp, #0x20]
00000000003dac80	ldp	x20, x19, [sp, #0x10]
00000000003dac84	ldp	x22, x21, [sp], #0x30
00000000003dac88	ret
```

### `CdxMol::CdxMol(CDXDocument const*, TransferOwnership, int)`

- **符号原名**：`__ZN6CdxMolC2EPK11CDXDocument17TransferOwnershipi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：56 行

```asm
00000000003db50c	stp	x24, x23, [sp, #-0x40]!
00000000003db510	stp	x22, x21, [sp, #0x10]
00000000003db514	stp	x20, x19, [sp, #0x20]
00000000003db518	stp	x29, x30, [sp, #0x30]
00000000003db51c	add	x29, sp, #0x30
00000000003db520	mov	x23, x3
00000000003db524	mov	x20, x2
00000000003db528	mov	x21, x1
00000000003db52c	mov	x19, x0
00000000003db530	bl	__ZN8ccObjectC2Ev
00000000003db534	adrp	x8, 1517 ; 0x9c8000
00000000003db538	add	x8, x8, #0x4b8
00000000003db53c	str	x8, [x0]
00000000003db540	stp	xzr, xzr, [x0, #0x18]
00000000003db544	mov	w8, #0x2
00000000003db548	str	w8, [x0, #0x28]
00000000003db54c	mov	x8, x0
00000000003db550	str	xzr, [x8, #0x38]!
00000000003db554	mov	x22, x0
00000000003db558	str	x8, [x22, #0x30]!
00000000003db55c	mov	x8, x0
00000000003db560	str	xzr, [x8, #0x50]!
00000000003db564	stp	xzr, x8, [x0, #0x40]
00000000003db568	str	xzr, [x0, #0x70]
00000000003db56c	mov	x8, x0
00000000003db570	str	xzr, [x8, #0x68]!
00000000003db574	stp	xzr, x8, [x0, #0x58]
00000000003db578	cmp	w23, #0xff
00000000003db57c	b.ne	0x3db598
00000000003db580	bl	__Z6ccGlobv
00000000003db584	ldrb	w8, [x0, #0x2db]
00000000003db588	mov	w9, #0x8
00000000003db58c	mov	w10, #0x4
00000000003db590	cmp	w8, #0x0
00000000003db594	csel	w23, w10, w9, eq
00000000003db598	str	w23, [x19, #0x78]
00000000003db59c	stp	xzr, xzr, [x19, #0x80]
00000000003db5a0	strb	wzr, [x19, #0x90]
00000000003db5a4	mov	x0, x19
00000000003db5a8	mov	x1, x21
00000000003db5ac	mov	x2, x20
00000000003db5b0	mov	w3, #0x0
00000000003db5b4	bl	__ZN6CdxMol10SetCdxPartEPK11CDXDocument17TransferOwnershipNS_12CdxMapActionE
00000000003db5b8	mov	x0, x19
00000000003db5bc	ldp	x29, x30, [sp, #0x30]
00000000003db5c0	ldp	x20, x19, [sp, #0x20]
00000000003db5c4	ldp	x22, x21, [sp, #0x10]
00000000003db5c8	ldp	x24, x23, [sp], #0x40
00000000003db5cc	ret
00000000003db5d0	mov	x20, x0
00000000003db5d4	mov	x0, x22
00000000003db5d8	bl	__ZN10CdxMol_MapD1Ev
00000000003db5dc	mov	x0, x19
00000000003db5e0	bl	__ZN8ccObjectD2Ev
00000000003db5e4	mov	x0, x20
00000000003db5e8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CdxMol::CdxMol(CdxMol const&, TransferOwnership)`

- **符号原名**：`__ZN6CdxMolC2ERKS_17TransferOwnership`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：54 行

```asm
00000000003daad4	stp	x22, x21, [sp, #-0x30]!
00000000003daad8	stp	x20, x19, [sp, #0x10]
00000000003daadc	stp	x29, x30, [sp, #0x20]
00000000003daae0	add	x29, sp, #0x20
00000000003daae4	mov	x22, x2
00000000003daae8	mov	x20, x1
00000000003daaec	mov	x19, x0
00000000003daaf0	bl	__ZN8ccObjectC2Ev
00000000003daaf4	adrp	x8, 1518 ; 0x9c8000
00000000003daaf8	add	x8, x8, #0x4b8
00000000003daafc	str	x8, [x0]
00000000003dab00	stp	xzr, xzr, [x0, #0x18]
00000000003dab04	ldr	w8, [x20, #0x28]
00000000003dab08	mov	x9, x0
00000000003dab0c	str	xzr, [x9, #0x38]!
00000000003dab10	mov	x21, x0
00000000003dab14	str	x9, [x21, #0x30]!
00000000003dab18	str	w8, [x0, #0x28]
00000000003dab1c	mov	x8, x0
00000000003dab20	str	xzr, [x8, #0x50]!
00000000003dab24	stp	xzr, x8, [x0, #0x40]
00000000003dab28	str	xzr, [x0, #0x70]
00000000003dab2c	mov	x8, x0
00000000003dab30	str	xzr, [x8, #0x68]!
00000000003dab34	stp	xzr, x8, [x0, #0x58]
00000000003dab38	bl	__Z6ccGlobv
00000000003dab3c	ldrb	w8, [x0, #0x2db]
00000000003dab40	mov	w9, #0x8
00000000003dab44	mov	w10, #0x4
00000000003dab48	cmp	w8, #0x0
00000000003dab4c	csel	w8, w10, w9, eq
00000000003dab50	str	w8, [x19, #0x78]
00000000003dab54	stp	xzr, xzr, [x19, #0x80]
00000000003dab58	strb	wzr, [x19, #0x90]
00000000003dab5c	cbz	w22, 0x3dab70
00000000003dab60	mov	x0, x20
00000000003dab64	mov	x1, x19
00000000003dab68	bl	__ZN6CdxMol10TransferToERS_
00000000003dab6c	b	0x3dab7c
00000000003dab70	mov	x0, x19
00000000003dab74	mov	x1, x20
00000000003dab78	bl	__ZN6CdxMolaSERKS_
00000000003dab7c	mov	x0, x19
00000000003dab80	ldp	x29, x30, [sp, #0x20]
00000000003dab84	ldp	x20, x19, [sp, #0x10]
00000000003dab88	ldp	x22, x21, [sp], #0x30
00000000003dab8c	ret
00000000003dab90	mov	x20, x0
00000000003dab94	mov	x0, x21
00000000003dab98	bl	__ZN10CdxMol_MapD1Ev
00000000003dab9c	mov	x0, x19
00000000003daba0	bl	__ZN8ccObjectD2Ev
00000000003daba4	mov	x0, x20
00000000003daba8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CdxMol::InsertMapIntoCdx(bool)`

- **符号原名**：`__ZN6CdxMol16InsertMapIntoCdxEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：54 行

```asm
00000000003dc578	sub	sp, sp, #0x50
00000000003dc57c	stp	x22, x21, [sp, #0x20]
00000000003dc580	stp	x20, x19, [sp, #0x30]
00000000003dc584	stp	x29, x30, [sp, #0x40]
00000000003dc588	add	x29, sp, #0x40
00000000003dc58c	mov	x20, x1
00000000003dc590	mov	x19, x0
00000000003dc594	mov	x1, #0x0
00000000003dc598	mov	x2, #0x0
00000000003dc59c	mov	x3, #0x0
00000000003dc5a0	bl	__ZNK6CdxMol20IsMapStoredInsideCdxEPtPPK12CDXObjectTagPNSt3__16vectorIhNS5_9allocatorIhEEEE
00000000003dc5a4	cbz	w0, 0x3dc5b4
00000000003dc5a8	cbz	w20, 0x3dc61c
00000000003dc5ac	mov	x0, x19
00000000003dc5b0	bl	__ZN6CdxMol16DeleteMapFromCdxEv
00000000003dc5b4	stp	xzr, xzr, [sp, #0x8]
00000000003dc5b8	str	xzr, [sp, #0x18]
00000000003dc5bc	add	x0, x19, #0x30
00000000003dc5c0	ldr	x2, [x19, #0x18]
00000000003dc5c4	add	x1, sp, #0x8
00000000003dc5c8	bl	__ZNK10CdxMol_Map13Serialize_OutERNSt3__16vectorIhNS0_9allocatorIhEEEERK20ccMoleculeOrReactionPK11CDXDocument
00000000003dc5cc	ldp	x20, x8, [sp, #0x8]
00000000003dc5d0	cmp	x20, x8
00000000003dc5d4	b.eq	0x3dc60c
00000000003dc5d8	sub	x21, x8, x20
00000000003dc5dc	mov	x0, x21
00000000003dc5e0	bl	0x88928c ; symbol stub for: __Znam
00000000003dc5e4	mov	x22, x0
00000000003dc5e8	mov	x1, x20
00000000003dc5ec	mov	x2, x21
00000000003dc5f0	bl	0x889688 ; symbol stub for: _memcpy
00000000003dc5f4	ldr	x0, [x19, #0x20]
00000000003dc5f8	mov	w1, #0x4000
00000000003dc5fc	mov	x2, x22
00000000003dc600	mov	x3, x21
00000000003dc604	bl	__ZN9CDXObject12AddAttributeEtPvm
00000000003dc608	ldr	x20, [sp, #0x8]
00000000003dc60c	cbz	x20, 0x3dc61c
00000000003dc610	str	x20, [sp, #0x10]
00000000003dc614	mov	x0, x20
00000000003dc618	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003dc61c	ldp	x29, x30, [sp, #0x40]
00000000003dc620	ldp	x20, x19, [sp, #0x30]
00000000003dc624	ldp	x22, x21, [sp, #0x20]
00000000003dc628	add	sp, sp, #0x50
00000000003dc62c	ret
00000000003dc630	b	0x3dc634
00000000003dc634	mov	x19, x0
00000000003dc638	ldr	x0, [sp, #0x8]
00000000003dc63c	cbz	x0, 0x3dc648
00000000003dc640	str	x0, [sp, #0x10]
00000000003dc644	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003dc648	mov	x0, x19
00000000003dc64c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CdxMol::CdxMol(ccMoleculeOrReaction const*, TransferOwnership)`

- **符号原名**：`__ZN6CdxMolC2EPK20ccMoleculeOrReaction17TransferOwnership`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：51 行

```asm
00000000003db07c	stp	x22, x21, [sp, #-0x30]!
00000000003db080	stp	x20, x19, [sp, #0x10]
00000000003db084	stp	x29, x30, [sp, #0x20]
00000000003db088	add	x29, sp, #0x20
00000000003db08c	mov	x20, x2
00000000003db090	mov	x21, x1
00000000003db094	mov	x19, x0
00000000003db098	bl	__ZN8ccObjectC2Ev
00000000003db09c	adrp	x8, 1517 ; 0x9c8000
00000000003db0a0	add	x8, x8, #0x4b8
00000000003db0a4	str	x8, [x0]
00000000003db0a8	stp	xzr, xzr, [x0, #0x18]
00000000003db0ac	mov	x8, x0
00000000003db0b0	str	xzr, [x8, #0x38]!
00000000003db0b4	mov	x22, x0
00000000003db0b8	str	x8, [x22, #0x30]!
00000000003db0bc	mov	w8, #0x1
00000000003db0c0	str	w8, [x0, #0x28]
00000000003db0c4	mov	x8, x0
00000000003db0c8	str	xzr, [x8, #0x50]!
00000000003db0cc	stp	xzr, x8, [x0, #0x40]
00000000003db0d0	str	xzr, [x0, #0x70]
00000000003db0d4	mov	x8, x0
00000000003db0d8	str	xzr, [x8, #0x68]!
00000000003db0dc	stp	xzr, x8, [x0, #0x58]
00000000003db0e0	bl	__Z6ccGlobv
00000000003db0e4	ldrb	w8, [x0, #0x2db]
00000000003db0e8	mov	w9, #0x8
00000000003db0ec	mov	w10, #0x4
00000000003db0f0	cmp	w8, #0x0
00000000003db0f4	csel	w8, w10, w9, eq
00000000003db0f8	str	w8, [x19, #0x78]
00000000003db0fc	stp	xzr, xzr, [x19, #0x80]
00000000003db100	strb	wzr, [x19, #0x90]
00000000003db104	mov	x0, x19
00000000003db108	mov	x1, x21
00000000003db10c	mov	x2, x20
00000000003db110	mov	w3, #0x1
00000000003db114	bl	__ZN6CdxMol10SetMolPartEPK20ccMoleculeOrReaction17TransferOwnershipNS_11CcMapActionE
00000000003db118	mov	x0, x19
00000000003db11c	ldp	x29, x30, [sp, #0x20]
00000000003db120	ldp	x20, x19, [sp, #0x10]
00000000003db124	ldp	x22, x21, [sp], #0x30
00000000003db128	ret
00000000003db12c	mov	x20, x0
00000000003db130	mov	x0, x22
00000000003db134	bl	__ZN10CdxMol_MapD1Ev
00000000003db138	mov	x0, x19
00000000003db13c	bl	__ZN8ccObjectD2Ev
00000000003db140	mov	x0, x20
00000000003db144	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CdxMol::LacksChemistryAndGraphics() const`

- **符号原名**：`__ZNK6CdxMol25LacksChemistryAndGraphicsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：46 行

```asm
00000000003dc244	stp	x20, x19, [sp, #-0x20]!
00000000003dc248	stp	x29, x30, [sp, #0x10]
00000000003dc24c	add	x29, sp, #0x10
00000000003dc250	mov	x19, x0
00000000003dc254	ldr	x0, [x0, #0x18]
00000000003dc258	cbz	x0, 0x3dc278
00000000003dc25c	ldr	x8, [x0]
00000000003dc260	ldr	x8, [x8, #0x128]
00000000003dc264	blr	x8
00000000003dc268	cbz	w0, 0x3dc2c8
00000000003dc26c	mov	x0, x19
00000000003dc270	bl	__ZNK6CdxMol10IsReactionEv
00000000003dc274	tbnz	w0, #0x0, 0x3dc2c8
00000000003dc278	ldr	x8, [x19, #0x20]
00000000003dc27c	cbz	x8, 0x3dc2d0
00000000003dc280	mov	x0, x19
00000000003dc284	bl	__ZNK6CdxMol8HasAtomsEv
00000000003dc288	tbnz	w0, #0x0, 0x3dc2c8
00000000003dc28c	mov	w20, #0x1
00000000003dc290	mov	x0, x19
00000000003dc294	mov	w1, #0x1
00000000003dc298	bl	__ZNK6CdxMol12GetFirstPageEb
00000000003dc29c	cbz	x0, 0x3dc2d4
00000000003dc2a0	mov	x19, x0
00000000003dc2a4	mov	w1, #0x8003
00000000003dc2a8	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
00000000003dc2ac	cmp	x0, x1
00000000003dc2b0	b.ne	0x3dc2c8
00000000003dc2b4	mov	x0, x19
00000000003dc2b8	mov	w1, #0x8007
00000000003dc2bc	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
00000000003dc2c0	cmp	x0, x1
00000000003dc2c4	b.eq	0x3dc2e4
00000000003dc2c8	mov	w20, #0x0
00000000003dc2cc	b	0x3dc2d4
00000000003dc2d0	mov	w20, #0x1
00000000003dc2d4	mov	x0, x20
00000000003dc2d8	ldp	x29, x30, [sp, #0x10]
00000000003dc2dc	ldp	x20, x19, [sp], #0x20
00000000003dc2e0	ret
00000000003dc2e4	mov	x0, x19
00000000003dc2e8	mov	w1, #0x8025
00000000003dc2ec	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
00000000003dc2f0	cmp	x0, x1
00000000003dc2f4	cset	w20, eq
00000000003dc2f8	b	0x3dc2d4
```

### `CdxMol::CdxMol()`

- **符号原名**：`__ZN6CdxMolC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：43 行

```asm
00000000003da9e4	stp	x22, x21, [sp, #-0x30]!
00000000003da9e8	stp	x20, x19, [sp, #0x10]
00000000003da9ec	stp	x29, x30, [sp, #0x20]
00000000003da9f0	add	x29, sp, #0x20
00000000003da9f4	mov	x19, x0
00000000003da9f8	bl	__ZN8ccObjectC2Ev
00000000003da9fc	mov	x8, x0
00000000003daa00	str	xzr, [x8, #0x38]!
00000000003daa04	adrp	x9, 1518 ; 0x9c8000
00000000003daa08	add	x9, x9, #0x4b8
00000000003daa0c	str	x9, [x0]
00000000003daa10	mov	x20, x0
00000000003daa14	str	x8, [x20, #0x30]!
00000000003daa18	stp	xzr, xzr, [x0, #0x18]
00000000003daa1c	str	wzr, [x0, #0x28]
00000000003daa20	mov	x8, x0
00000000003daa24	str	xzr, [x8, #0x50]!
00000000003daa28	stp	xzr, x8, [x0, #0x40]
00000000003daa2c	str	xzr, [x0, #0x70]
00000000003daa30	mov	x8, x0
00000000003daa34	str	xzr, [x8, #0x68]!
00000000003daa38	stp	xzr, x8, [x0, #0x58]
00000000003daa3c	bl	__Z6ccGlobv
00000000003daa40	ldrb	w8, [x0, #0x2db]
00000000003daa44	mov	w9, #0x8
00000000003daa48	mov	w10, #0x4
00000000003daa4c	cmp	w8, #0x0
00000000003daa50	csel	w8, w10, w9, eq
00000000003daa54	str	w8, [x19, #0x78]
00000000003daa58	stp	xzr, xzr, [x19, #0x80]
00000000003daa5c	strb	wzr, [x19, #0x90]
00000000003daa60	mov	x0, x19
00000000003daa64	ldp	x29, x30, [sp, #0x20]
00000000003daa68	ldp	x20, x19, [sp, #0x10]
00000000003daa6c	ldp	x22, x21, [sp], #0x30
00000000003daa70	ret
00000000003daa74	mov	x21, x0
00000000003daa78	mov	x0, x20
00000000003daa7c	bl	__ZN10CdxMol_MapD1Ev
00000000003daa80	mov	x0, x19
00000000003daa84	bl	__ZN8ccObjectD2Ev
00000000003daa88	mov	x0, x21
00000000003daa8c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CdxMol::~CdxMol()`

- **符号原名**：`__ZN6CdxMolD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：39 行

```asm
00000000003db704	stp	x20, x19, [sp, #-0x20]!
00000000003db708	stp	x29, x30, [sp, #0x10]
00000000003db70c	add	x29, sp, #0x10
00000000003db710	mov	x19, x0
00000000003db714	adrp	x8, 1517 ; 0x9c8000
00000000003db718	add	x8, x8, #0x4b8
00000000003db71c	str	x8, [x0]
00000000003db720	ldr	x0, [x0, #0x18]
00000000003db724	cbz	x0, 0x3db734
00000000003db728	ldr	x8, [x0]
00000000003db72c	ldr	x8, [x8, #0x8]
00000000003db730	blr	x8
00000000003db734	str	xzr, [x19, #0x18]
00000000003db738	ldr	x0, [x19, #0x20]
00000000003db73c	cbz	x0, 0x3db74c
00000000003db740	ldr	x8, [x0]
00000000003db744	ldr	x8, [x8, #0x48]
00000000003db748	blr	x8
00000000003db74c	str	xzr, [x19, #0x20]
00000000003db750	ldr	x0, [x19, #0x80]
00000000003db754	cbz	x0, 0x3db75c
00000000003db758	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003db75c	str	xzr, [x19, #0x80]
00000000003db760	add	x0, x19, #0x88
00000000003db764	bl	__Z13DeleteAndNullI17ccDrawingSettingsEvRPT_
00000000003db768	add	x20, x19, #0x30
00000000003db76c	add	x0, x19, #0x60
00000000003db770	ldr	x1, [x19, #0x68]
00000000003db774	bl	__ZNSt3__16__treeINS_12__value_typeIiP16CDXGraphicObjectEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000003db778	add	x0, x19, #0x48
00000000003db77c	ldr	x1, [x19, #0x50]
00000000003db780	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
00000000003db784	ldr	x1, [x19, #0x38]
00000000003db788	mov	x0, x20
00000000003db78c	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
00000000003db790	mov	x0, x19
00000000003db794	ldp	x29, x30, [sp, #0x10]
00000000003db798	ldp	x20, x19, [sp], #0x20
00000000003db79c	b	__ZN8ccObjectD2Ev
```

### `CdxMol::Name(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN6CdxMol4NameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：39 行

```asm
00000000003dbe94	sub	sp, sp, #0x60
00000000003dbe98	stp	x22, x21, [sp, #0x30]
00000000003dbe9c	stp	x20, x19, [sp, #0x40]
00000000003dbea0	stp	x29, x30, [sp, #0x50]
00000000003dbea4	add	x29, sp, #0x50
00000000003dbea8	mov	x19, x1
00000000003dbeac	ldp	x21, x20, [x0, #0x18]
00000000003dbeb0	cbz	x20, 0x3dbef8
00000000003dbeb4	ldrsb	w8, [x19, #0x17]
00000000003dbeb8	ldr	x9, [x19]
00000000003dbebc	cmp	w8, #0x0
00000000003dbec0	csel	x1, x9, x19, lt
00000000003dbec4	mov	x0, sp
00000000003dbec8	bl	__ZN9CDXStringC1EPKc
00000000003dbecc	mov	x1, sp
00000000003dbed0	mov	x0, x20
00000000003dbed4	bl	__ZN11CDXDocument4NameERK9CDXString
00000000003dbed8	ldr	x0, [sp, #0x18]
00000000003dbedc	cbz	x0, 0x3dbee8
00000000003dbee0	str	x0, [sp, #0x20]
00000000003dbee4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003dbee8	ldrsb	w8, [sp, #0x17]
00000000003dbeec	tbz	w8, #0x1f, 0x3dbef8
00000000003dbef0	ldr	x0, [sp]
00000000003dbef4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003dbef8	cbz	x21, 0x3dbf08
00000000003dbefc	add	x0, x21, #0x18
00000000003dbf00	mov	x1, x19
00000000003dbf04	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000003dbf08	ldp	x29, x30, [sp, #0x50]
00000000003dbf0c	ldp	x20, x19, [sp, #0x40]
00000000003dbf10	ldp	x22, x21, [sp, #0x30]
00000000003dbf14	add	sp, sp, #0x60
00000000003dbf18	ret
00000000003dbf1c	mov	x19, x0
00000000003dbf20	mov	x0, sp
00000000003dbf24	bl	__ZN9CDXStringD1Ev
00000000003dbf28	mov	x0, x19
00000000003dbf2c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CdxMol::CreateMapIfMissing() const`

- **符号原名**：`__ZNK6CdxMol18CreateMapIfMissingEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：39 行

```asm
00000000003dc8cc	stp	x20, x19, [sp, #-0x20]!
00000000003dc8d0	stp	x29, x30, [sp, #0x10]
00000000003dc8d4	add	x29, sp, #0x10
00000000003dc8d8	mov	x19, x0
00000000003dc8dc	ldr	x8, [x0, #0x18]
00000000003dc8e0	cbnz	x8, 0x3dc8fc
00000000003dc8e4	ldr	x8, [x19, #0x20]
00000000003dc8e8	cbz	x8, 0x3dc8fc
00000000003dc8ec	mov	x0, x19
00000000003dc8f0	mov	x1, #0x0
00000000003dc8f4	mov	x2, #0x0
00000000003dc8f8	bl	__ZN6CdxMol16CreateMolFromCdxEPP5ccErrPNSt3__16vectorINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEENS8_ISA_EEEE
00000000003dc8fc	ldr	x8, [x19, #0x20]
00000000003dc900	cbnz	x8, 0x3dc918
00000000003dc904	ldr	x8, [x19, #0x18]
00000000003dc908	cbz	x8, 0x3dc918
00000000003dc90c	mov	x0, x19
00000000003dc910	mov	w1, #0x0
00000000003dc914	bl	__ZN6CdxMol16CreateCdxFromMolEi
00000000003dc918	ldr	x8, [x19, #0x40]
00000000003dc91c	cbz	x8, 0x3dc928
00000000003dc920	mov	w0, #0x1
00000000003dc924	b	0x3dc95c
00000000003dc928	add	x0, x19, #0x30
00000000003dc92c	bl	__ZN10CdxMol_Map5ClearEv
00000000003dc930	ldr	x8, [x19, #0x18]
00000000003dc934	cbz	x8, 0x3dc958
00000000003dc938	ldr	x8, [x19, #0x40]
00000000003dc93c	cbnz	x8, 0x3dc94c
00000000003dc940	mov	x0, x19
00000000003dc944	bl	__ZN6CdxMol17ExtractMapFromCdxEv
00000000003dc948	ldr	x8, [x19, #0x40]
00000000003dc94c	cmp	x8, #0x0
00000000003dc950	cset	w0, ne
00000000003dc954	b	0x3dc95c
00000000003dc958	mov	w0, #0x0
00000000003dc95c	ldp	x29, x30, [sp, #0x10]
00000000003dc960	ldp	x20, x19, [sp], #0x20
00000000003dc964	ret
```

### `CdxMol::FindOrAddCdxColor(unsigned int)`

- **符号原名**：`__ZN6CdxMol17FindOrAddCdxColorEj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
00000000003dc968	sub	sp, sp, #0x30
00000000003dc96c	stp	x20, x19, [sp, #0x10]
00000000003dc970	stp	x29, x30, [sp, #0x20]
00000000003dc974	add	x29, sp, #0x20
00000000003dc978	mov	x19, x1
00000000003dc97c	ldr	x8, [x0, #0x20]
00000000003dc980	cbnz	x8, 0x3dc9a0
00000000003dc984	mov	x20, x0
00000000003dc988	ldr	x8, [x0, #0x18]
00000000003dc98c	cbz	x8, 0x3dc9a0
00000000003dc990	mov	x0, x20
00000000003dc994	mov	w1, #0x0
00000000003dc998	bl	__ZN6CdxMol16CreateCdxFromMolEi
00000000003dc99c	ldr	x8, [x20, #0x20]
00000000003dc9a0	add	x0, x8, #0x178
00000000003dc9a4	mov	w8, #0xff
00000000003dc9a8	bfi	w8, w19, #8, #24
00000000003dc9ac	tst	w19, #0xff
00000000003dc9b0	csel	w8, wzr, w8, eq
00000000003dc9b4	orr	w9, w19, #0xff
00000000003dc9b8	tst	w19, #0xff00
00000000003dc9bc	csel	w9, wzr, w9, eq
00000000003dc9c0	lsr	w10, w19, #8
00000000003dc9c4	orr	w10, w10, #0xff
00000000003dc9c8	tst	w19, #0xff0000
00000000003dc9cc	strh	w8, [sp, #0x8]
00000000003dc9d0	csel	w8, wzr, w10, eq
00000000003dc9d4	strh	w9, [sp, #0xa]
00000000003dc9d8	strh	w8, [sp, #0xc]
00000000003dc9dc	add	x1, sp, #0x8
00000000003dc9e0	bl	__ZN13CDXColorTable14FindOrAddColorERK8CDXColor
00000000003dc9e4	ldp	x29, x30, [sp, #0x20]
00000000003dc9e8	ldp	x20, x19, [sp, #0x10]
00000000003dc9ec	add	sp, sp, #0x30
00000000003dc9f0	ret
```

### `CdxMol::IsReaction() const`

- **符号原名**：`__ZNK6CdxMol10IsReactionEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：34 行

```asm
00000000003dc170	sub	sp, sp, #0x30
00000000003dc174	stp	x20, x19, [sp, #0x10]
00000000003dc178	stp	x29, x30, [sp, #0x20]
00000000003dc17c	add	x29, sp, #0x20
00000000003dc180	mov	x19, x0
00000000003dc184	ldr	x0, [x0, #0x18]
00000000003dc188	cbz	x0, 0x3dc1b0
00000000003dc18c	adrp	x1, 1510 ; 0x9c2000
00000000003dc190	add	x1, x1, #0x98
00000000003dc194	adrp	x2, 1512 ; 0x9c4000
00000000003dc198	add	x2, x2, #0x78
00000000003dc19c	mov	x3, #0x0
00000000003dc1a0	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003dc1a4	cbz	x0, 0x3dc1b0
00000000003dc1a8	mov	w0, #0x1
00000000003dc1ac	b	0x3dc1e8
00000000003dc1b0	ldr	x8, [x19, #0x20]
00000000003dc1b4	cbz	x8, 0x3dc1e4
00000000003dc1b8	mov	x0, x19
00000000003dc1bc	mov	w1, #0x1
00000000003dc1c0	bl	__ZNK6CdxMol12GetFirstPageEb
00000000003dc1c4	mov	w1, #0x800d
00000000003dc1c8	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
00000000003dc1cc	stp	x0, x1, [sp]
00000000003dc1d0	mov	x0, sp
00000000003dc1d4	bl	__ZNK15CDXObjectsRange4sizeEv
00000000003dc1d8	cmp	w0, #0x0
00000000003dc1dc	cset	w0, gt
00000000003dc1e0	b	0x3dc1e8
00000000003dc1e4	mov	w0, #0x0
00000000003dc1e8	ldp	x29, x30, [sp, #0x20]
00000000003dc1ec	ldp	x20, x19, [sp, #0x10]
00000000003dc1f0	add	sp, sp, #0x30
00000000003dc1f4	ret
```

### `CdxMol::GetFirstPage(bool) const`

- **符号原名**：`__ZNK6CdxMol12GetFirstPageEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
00000000003dc00c	sub	sp, sp, #0x30
00000000003dc010	stp	x20, x19, [sp, #0x10]
00000000003dc014	stp	x29, x30, [sp, #0x20]
00000000003dc018	add	x29, sp, #0x20
00000000003dc01c	mov	x19, x0
00000000003dc020	ldr	x0, [x0, #0x20]
00000000003dc024	cmp	x0, #0x0
00000000003dc028	ccmp	w1, #0x0, #0x0, eq
00000000003dc02c	b.eq	0x3dc078
00000000003dc030	cbz	x0, 0x3dc058
00000000003dc034	mov	w1, #0x8001
00000000003dc038	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
00000000003dc03c	stp	x0, x1, [sp]
00000000003dc040	mov	x0, sp
00000000003dc044	bl	__ZNK15CDXObjectsRange4sizeEv
00000000003dc048	cbz	w0, 0x3dc078
00000000003dc04c	ldr	x8, [sp]
00000000003dc050	ldr	x0, [x8, #0x28]
00000000003dc054	b	0x3dc07c
00000000003dc058	ldr	x8, [x19, #0x18]
00000000003dc05c	cbz	x8, 0x3dc078
00000000003dc060	mov	x0, x19
00000000003dc064	mov	w1, #0x0
00000000003dc068	bl	__ZN6CdxMol16CreateCdxFromMolEi
00000000003dc06c	ldr	x0, [x19, #0x20]
00000000003dc070	cbnz	x0, 0x3dc034
00000000003dc074	b	0x3dc07c
00000000003dc078	mov	x0, #0x0
00000000003dc07c	ldp	x29, x30, [sp, #0x20]
00000000003dc080	ldp	x20, x19, [sp, #0x10]
00000000003dc084	add	sp, sp, #0x30
00000000003dc088	ret
```

### `CdxMol::TakeOwnershipOfMol(bool)`

- **符号原名**：`__ZN6CdxMol18TakeOwnershipOfMolEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
00000000003dc49c	stp	x20, x19, [sp, #-0x20]!
00000000003dc4a0	stp	x29, x30, [sp, #0x10]
00000000003dc4a4	add	x29, sp, #0x10
00000000003dc4a8	mov	x19, x0
00000000003dc4ac	cbz	w1, 0x3dc4d0
00000000003dc4b0	ldr	x8, [x19, #0x18]
00000000003dc4b4	cbnz	x8, 0x3dc4d0
00000000003dc4b8	ldr	x8, [x19, #0x20]
00000000003dc4bc	cbz	x8, 0x3dc4d0
00000000003dc4c0	mov	x0, x19
00000000003dc4c4	mov	x1, #0x0
00000000003dc4c8	mov	x2, #0x0
00000000003dc4cc	bl	__ZN6CdxMol16CreateMolFromCdxEPP5ccErrPNSt3__16vectorINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEENS8_ISA_EEEE
00000000003dc4d0	ldr	x20, [x19, #0x18]
00000000003dc4d4	str	xzr, [x19, #0x18]
00000000003dc4d8	ldr	w8, [x19, #0x28]
00000000003dc4dc	cmp	w8, #0x1
00000000003dc4e0	b.ne	0x3dc4e8
00000000003dc4e4	str	wzr, [x19, #0x28]
00000000003dc4e8	add	x0, x19, #0x30
00000000003dc4ec	bl	__ZN10CdxMol_Map5ClearEv
00000000003dc4f0	mov	x0, x19
00000000003dc4f4	bl	__ZN6CdxMol16DeleteMapFromCdxEv
00000000003dc4f8	strb	wzr, [x19, #0x90]
00000000003dc4fc	mov	x0, x20
00000000003dc500	ldp	x29, x30, [sp, #0x10]
00000000003dc504	ldp	x20, x19, [sp], #0x20
00000000003dc508	ret
```

### `CdxMol::Empty()`

- **符号原名**：`__ZN6CdxMol5EmptyEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
00000000003dbfa0	stp	x20, x19, [sp, #-0x20]!
00000000003dbfa4	stp	x29, x30, [sp, #0x10]
00000000003dbfa8	add	x29, sp, #0x10
00000000003dbfac	mov	x19, x0
00000000003dbfb0	ldr	x0, [x0, #0x18]
00000000003dbfb4	cbz	x0, 0x3dbfc4
00000000003dbfb8	ldr	x8, [x0]
00000000003dbfbc	ldr	x8, [x8, #0x8]
00000000003dbfc0	blr	x8
00000000003dbfc4	str	xzr, [x19, #0x18]
00000000003dbfc8	ldr	x0, [x19, #0x20]
00000000003dbfcc	cbz	x0, 0x3dbfdc
00000000003dbfd0	ldr	x8, [x0]
00000000003dbfd4	ldr	x8, [x8, #0x48]
00000000003dbfd8	blr	x8
00000000003dbfdc	str	xzr, [x19, #0x20]
00000000003dbfe0	ldr	x0, [x19, #0x80]
00000000003dbfe4	cbz	x0, 0x3dbfec
00000000003dbfe8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003dbfec	str	xzr, [x19, #0x80]
00000000003dbff0	add	x0, x19, #0x88
00000000003dbff4	bl	__Z13DeleteAndNullI17ccDrawingSettingsEvRPT_
00000000003dbff8	str	wzr, [x19, #0x28]
00000000003dbffc	add	x0, x19, #0x30
00000000003dc000	ldp	x29, x30, [sp, #0x10]
00000000003dc004	ldp	x20, x19, [sp], #0x20
00000000003dc008	b	__ZN10CdxMol_Map5ClearEv
```

### `CdxMol::TakeOwnershipOfCdx(bool)`

- **符号原名**：`__ZN6CdxMol18TakeOwnershipOfCdxEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
00000000003dc50c	stp	x20, x19, [sp, #-0x20]!
00000000003dc510	stp	x29, x30, [sp, #0x10]
00000000003dc514	add	x29, sp, #0x10
00000000003dc518	mov	x19, x0
00000000003dc51c	cbz	w1, 0x3dc53c
00000000003dc520	ldr	x8, [x19, #0x20]
00000000003dc524	cbnz	x8, 0x3dc53c
00000000003dc528	ldr	x8, [x19, #0x18]
00000000003dc52c	cbz	x8, 0x3dc53c
00000000003dc530	mov	x0, x19
00000000003dc534	mov	w1, #0x0
00000000003dc538	bl	__ZN6CdxMol16CreateCdxFromMolEi
00000000003dc53c	ldr	x20, [x19, #0x20]
00000000003dc540	str	xzr, [x19, #0x20]
00000000003dc544	ldr	w8, [x19, #0x28]
00000000003dc548	cmp	w8, #0x2
00000000003dc54c	b.ne	0x3dc554
00000000003dc550	str	wzr, [x19, #0x28]
00000000003dc554	add	x0, x19, #0x30
00000000003dc558	bl	__ZN10CdxMol_Map5ClearEv
00000000003dc55c	mov	x0, x19
00000000003dc560	bl	__ZN6CdxMol16DeleteMapFromCdxEv
00000000003dc564	strb	wzr, [x19, #0x90]
00000000003dc568	mov	x0, x20
00000000003dc56c	ldp	x29, x30, [sp, #0x10]
00000000003dc570	ldp	x20, x19, [sp], #0x20
00000000003dc574	ret
```

### `CdxMol::OnAlterMolpart(ccMoleculeOrReaction const*, TransferOwnership, std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<int, std::__1::allocator<int>> const&, ccSet const&, ccSet const&)`

- **符号原名**：`__ZN6CdxMol14OnAlterMolpartEPK20ccMoleculeOrReaction17TransferOwnershipRKNSt3__16vectorIiNS4_9allocatorIiEEEESA_RK5ccSetSD_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：26 行

```asm
00000000003dd3a4	stp	x20, x19, [sp, #-0x20]!
00000000003dd3a8	stp	x29, x30, [sp, #0x10]
00000000003dd3ac	add	x29, sp, #0x10
00000000003dd3b0	mov	x19, x0
00000000003dd3b4	ldr	x8, [x0, #0x20]
00000000003dd3b8	cbz	x8, 0x3dd3e8
00000000003dd3bc	cbz	x1, 0x3dd3cc
00000000003dd3c0	mov	x0, x19
00000000003dd3c4	mov	w3, #0x1
00000000003dd3c8	bl	__ZN6CdxMol10SetMolPartEPK20ccMoleculeOrReaction17TransferOwnershipNS_11CcMapActionE
00000000003dd3cc	mov	x0, x19
00000000003dd3d0	mov	x1, #0x0
00000000003dd3d4	mov	w2, #0x1
00000000003dd3d8	mov	w3, #0x1
00000000003dd3dc	ldp	x29, x30, [sp, #0x10]
00000000003dd3e0	ldp	x20, x19, [sp], #0x20
00000000003dd3e4	b	__ZN6CdxMol10SetCdxPartEPK11CDXDocument17TransferOwnershipNS_12CdxMapActionE
00000000003dd3e8	cbz	x1, 0x3dd400
00000000003dd3ec	mov	x0, x19
00000000003dd3f0	mov	w3, #0x1
00000000003dd3f4	ldp	x29, x30, [sp, #0x10]
00000000003dd3f8	ldp	x20, x19, [sp], #0x20
00000000003dd3fc	b	__ZN6CdxMol10SetMolPartEPK20ccMoleculeOrReaction17TransferOwnershipNS_11CcMapActionE
00000000003dd400	ldp	x29, x30, [sp, #0x10]
00000000003dd404	ldp	x20, x19, [sp], #0x20
00000000003dd408	ret
```

### `CdxMol::CreateCdxFromMol(int)`

- **符号原名**：`__ZN6CdxMol16CreateCdxFromMolEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
00000000003dbbf0	stp	x20, x19, [sp, #-0x20]!
00000000003dbbf4	stp	x29, x30, [sp, #0x10]
00000000003dbbf8	add	x29, sp, #0x10
00000000003dbbfc	mov	x19, x0
00000000003dbc00	ldr	x0, [x0, #0x18]
00000000003dbc04	cbz	x0, 0x3dbc44
00000000003dbc08	mov	x4, x1
00000000003dbc0c	strb	wzr, [x19, #0x90]
00000000003dbc10	add	x2, x19, #0x30
00000000003dbc14	add	x3, x19, #0x48
00000000003dbc18	ldp	x6, x7, [x19, #0x80]
00000000003dbc1c	mov	x1, #0x0
00000000003dbc20	mov	w5, #0x0
00000000003dbc24	bl	__Z15CcMoleculeToCdxRK20ccMoleculeOrReactionPKcPNSt3__13mapIPK10ccMoleculeNS4_6vectorIiNS4_9allocatorIiEEEENS4_4lessIS8_EENSA_INS4_4pairIKS8_SC_EEEEEESK_jbPK8ccRect2DPK17ccDrawingSettings
00000000003dbc28	str	x0, [x19, #0x20]
00000000003dbc2c	cbz	x0, 0x3dbc44
00000000003dbc30	mov	x0, x19
00000000003dbc34	mov	w1, #0x1
00000000003dbc38	ldp	x29, x30, [sp, #0x10]
00000000003dbc3c	ldp	x20, x19, [sp], #0x20
00000000003dbc40	b	__ZN6CdxMol16InsertMapIntoCdxEb
00000000003dbc44	ldp	x29, x30, [sp, #0x10]
00000000003dbc48	ldp	x20, x19, [sp], #0x20
00000000003dbc4c	ret
```

### `CdxMol::DeleteMapFromCdx()`

- **符号原名**：`__ZN6CdxMol16DeleteMapFromCdxEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
00000000003dbd08	sub	sp, sp, #0x30
00000000003dbd0c	stp	x20, x19, [sp, #0x10]
00000000003dbd10	stp	x29, x30, [sp, #0x20]
00000000003dbd14	add	x29, sp, #0x20
00000000003dbd18	mov	x19, x0
00000000003dbd1c	add	x1, sp, #0xe
00000000003dbd20	mov	x2, sp
00000000003dbd24	mov	x3, #0x0
00000000003dbd28	bl	__ZNK6CdxMol20IsMapStoredInsideCdxEPtPPK12CDXObjectTagPNSt3__16vectorIhNS5_9allocatorIhEEEE
00000000003dbd2c	cbz	w0, 0x3dbd50
00000000003dbd30	ldr	x1, [sp]
00000000003dbd34	ldr	x0, [x19, #0x20]
00000000003dbd38	cbz	x1, 0x3dbd48
00000000003dbd3c	mov	w2, #0x1
00000000003dbd40	bl	__ZN9CDXObject11RemoveChildEPS_b
00000000003dbd44	b	0x3dbd50
00000000003dbd48	ldrh	w1, [sp, #0xe]
00000000003dbd4c	bl	__ZN9CDXObject15RemoveAttributeE10CDXDatumID
00000000003dbd50	ldp	x29, x30, [sp, #0x20]
00000000003dbd54	ldp	x20, x19, [sp, #0x10]
00000000003dbd58	add	sp, sp, #0x30
00000000003dbd5c	ret
```

### `CdxMol::SetDrawingSettings(ccDrawingSettings const&)`

- **符号原名**：`__ZN6CdxMol18SetDrawingSettingsERK17ccDrawingSettings`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
00000000003dbc84	stp	x22, x21, [sp, #-0x30]!
00000000003dbc88	stp	x20, x19, [sp, #0x10]
00000000003dbc8c	stp	x29, x30, [sp, #0x20]
00000000003dbc90	add	x29, sp, #0x20
00000000003dbc94	mov	x21, x1
00000000003dbc98	mov	x19, x0
00000000003dbc9c	mov	w0, #0x68
00000000003dbca0	bl	0x889298 ; symbol stub for: __Znwm
00000000003dbca4	mov	x20, x0
00000000003dbca8	mov	x1, x21
00000000003dbcac	bl	__ZN17ccDrawingSettingsC1ERKS_
00000000003dbcb0	str	x20, [x19, #0x88]
00000000003dbcb4	ldp	x29, x30, [sp, #0x20]
00000000003dbcb8	ldp	x20, x19, [sp, #0x10]
00000000003dbcbc	ldp	x22, x21, [sp], #0x30
00000000003dbcc0	ret
00000000003dbcc4	mov	x19, x0
00000000003dbcc8	mov	x0, x20
00000000003dbccc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003dbcd0	mov	x0, x19
00000000003dbcd4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CdxMol::Mol(bool, ccErr**, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>*)`

- **符号原名**：`__ZN6CdxMol3MolEbPP5ccErrPNSt3__16vectorINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEENS8_ISA_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
00000000003db7f0	stp	x20, x19, [sp, #-0x20]!
00000000003db7f4	stp	x29, x30, [sp, #0x10]
00000000003db7f8	add	x29, sp, #0x10
00000000003db7fc	mov	x19, x0
00000000003db800	ldr	x0, [x0, #0x18]
00000000003db804	cbnz	x0, 0x3db834
00000000003db808	ldr	x8, [x19, #0x20]
00000000003db80c	cmp	x8, #0x0
00000000003db810	ccmp	w1, #0x0, #0x4, ne
00000000003db814	b.ne	0x3db820
00000000003db818	mov	x0, #0x0
00000000003db81c	b	0x3db834
00000000003db820	mov	x0, x19
00000000003db824	mov	x1, x2
00000000003db828	mov	x2, x3
00000000003db82c	bl	__ZN6CdxMol16CreateMolFromCdxEPP5ccErrPNSt3__16vectorINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEENS8_ISA_EEEE
00000000003db830	ldr	x0, [x19, #0x18]
00000000003db834	ldp	x29, x30, [sp, #0x10]
00000000003db838	ldp	x20, x19, [sp], #0x20
00000000003db83c	ret
```

### `CdxMol::Cdx(bool, int)`

- **符号原名**：`__ZN6CdxMol3CdxEbi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
00000000003dbba4	stp	x20, x19, [sp, #-0x20]!
00000000003dbba8	stp	x29, x30, [sp, #0x10]
00000000003dbbac	add	x29, sp, #0x10
00000000003dbbb0	mov	x19, x0
00000000003dbbb4	ldr	x0, [x0, #0x20]
00000000003dbbb8	cbnz	x0, 0x3dbbe4
00000000003dbbbc	ldr	x8, [x19, #0x18]
00000000003dbbc0	cmp	x8, #0x0
00000000003dbbc4	ccmp	w1, #0x0, #0x4, ne
00000000003dbbc8	b.ne	0x3dbbd4
00000000003dbbcc	mov	x0, #0x0
00000000003dbbd0	b	0x3dbbe4
00000000003dbbd4	mov	x0, x19
00000000003dbbd8	mov	x1, x2
00000000003dbbdc	bl	__ZN6CdxMol16CreateCdxFromMolEi
00000000003dbbe0	ldr	x0, [x19, #0x20]
00000000003dbbe4	ldp	x29, x30, [sp, #0x10]
00000000003dbbe8	ldp	x20, x19, [sp], #0x20
00000000003dbbec	ret
```

### `CdxMol::LacksChemistry() const`

- **符号原名**：`__ZNK6CdxMol14LacksChemistryEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
00000000003dc1f8	stp	x20, x19, [sp, #-0x20]!
00000000003dc1fc	stp	x29, x30, [sp, #0x10]
00000000003dc200	add	x29, sp, #0x10
00000000003dc204	mov	x19, x0
00000000003dc208	ldr	x0, [x0, #0x18]
00000000003dc20c	cbz	x0, 0x3dc22c
00000000003dc210	ldr	x8, [x0]
00000000003dc214	ldr	x8, [x8, #0x128]
00000000003dc218	blr	x8
00000000003dc21c	cbz	w0, 0x3dc238
00000000003dc220	mov	x0, x19
00000000003dc224	bl	__ZNK6CdxMol10IsReactionEv
00000000003dc228	b	0x3dc234
00000000003dc22c	mov	x0, x19
00000000003dc230	bl	__ZNK6CdxMol8HasAtomsEv
00000000003dc234	eor	w0, w0, #0x1
00000000003dc238	ldp	x29, x30, [sp, #0x10]
00000000003dc23c	ldp	x20, x19, [sp], #0x20
00000000003dc240	ret
```

### `CdxMol::SetTargetRect(ccRect2D const&)`

- **符号原名**：`__ZN6CdxMol13SetTargetRectERK8ccRect2D`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
00000000003dbc50	stp	x20, x19, [sp, #-0x20]!
00000000003dbc54	stp	x29, x30, [sp, #0x10]
00000000003dbc58	add	x29, sp, #0x10
00000000003dbc5c	mov	x19, x1
00000000003dbc60	mov	x20, x0
00000000003dbc64	mov	w0, #0x20
00000000003dbc68	bl	0x889298 ; symbol stub for: __Znwm
00000000003dbc6c	ldp	q0, q1, [x19]
00000000003dbc70	stp	q0, q1, [x0]
00000000003dbc74	str	x0, [x20, #0x80]
00000000003dbc78	ldp	x29, x30, [sp, #0x10]
00000000003dbc7c	ldp	x20, x19, [sp], #0x20
00000000003dbc80	ret
```

### `CdxMol::ClearMap()`

- **符号原名**：`__ZN6CdxMol8ClearMapEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
00000000003dbcd8	stp	x20, x19, [sp, #-0x20]!
00000000003dbcdc	stp	x29, x30, [sp, #0x10]
00000000003dbce0	add	x29, sp, #0x10
00000000003dbce4	mov	x19, x0
00000000003dbce8	add	x0, x0, #0x30
00000000003dbcec	bl	__ZN10CdxMol_Map5ClearEv
00000000003dbcf0	mov	x0, x19
00000000003dbcf4	bl	__ZN6CdxMol16DeleteMapFromCdxEv
00000000003dbcf8	strb	wzr, [x19, #0x90]
00000000003dbcfc	ldp	x29, x30, [sp, #0x10]
00000000003dbd00	ldp	x20, x19, [sp], #0x20
00000000003dbd04	ret
```

### `CdxMol::~CdxMol()`

- **符号原名**：`__ZN6CdxMolD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000003db7dc	stp	x29, x30, [sp, #-0x10]!
00000000003db7e0	mov	x29, sp
00000000003db7e4	bl	__ZN6CdxMolD2Ev
00000000003db7e8	ldp	x29, x30, [sp], #0x10
00000000003db7ec	b	0x889280 ; symbol stub for: __ZdlPv
```

