# 类反汇编规范：`FragmentationAnalyzer`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：44

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `FragmentationAnalyzer::GenerateFragments(CDSet<MassSpecFragment, TransparentLess<MassSpecFragment>>, CDObjectSet<CDBond>, std::__1::vector<MassSpecFragment*, std::__1::allocator<MassSpecFragment*>>&)` | 277 | Complex |
| `FragmentationAnalyzer::GetSubsets(CDSet<FragmentationLine, TransparentLess<FragmentationLine>>, std::__1::vector<CDSet<FragmentationLine, TransparentLess<FragmentationLine>>, std::__1::allocator<CDSet<FragmentationLine, TransparentLess<FragmentationLine>>>>&)` | 116 | Complex |
| `FragmentationAnalyzer::ProcessFragments()` | 333 | Complex |
| `FragmentationAnalyzer::GeneratePrimitiveFragments()` | 574 | Complex |
| `FragmentationAnalyzer::FragmentationAnalyzer(CDFragment*, CdSelection const&, FragmentationAnalyzerType)` | 67 | Complex |
| `FragmentationAnalyzer::Init(CDFragment*, CdSelection const*, FragmentationAnalyzerType, bool)` | 218 | Complex |
| `FragmentationAnalyzer::FragmentationAnalyzer(CDFragment*, CdSelection const&, FragmentationAnalyzerType)` | 1 | Trivial/Inline |
| `FragmentationAnalyzer::FragmentationAnalyzer(CDFragment*, FragmentationAnalyzerType)` | 56 | Complex |
| `FragmentationAnalyzer::FragmentationAnalyzer(CDFragment*, FragmentationAnalyzerType)` | 1 | Trivial/Inline |
| `FragmentationAnalyzer::AutoUpdate() const` | 3 | Trivial/Inline |
| `FragmentationAnalyzer::SetMode(FragmentationAnalyzerType)` | 19 | Medium |
| `FragmentationAnalyzer::FuseFragments(CDObjectSet<CDBond>, CDSet<MassSpecFragment, TransparentLess<MassSpecFragment>>)` | 270 | Complex |
| `FragmentationAnalyzer::AddFragment(std::__1::vector<MassSpecFragment*, std::__1::allocator<MassSpecFragment*>>&, MassSpecFragment*, bool)` | 95 | Complex |
| `FragmentationAnalyzer::~FragmentationAnalyzer()` | 44 | Complex |
| `FragmentationAnalyzer::~FragmentationAnalyzer()` | 1 | Trivial/Inline |
| `FragmentationAnalyzer::~FragmentationAnalyzer()` | 5 | Medium |
| `FragmentationAnalyzer::IncrementFragmentSelection(CDObject*, MassSpecFragment*)` | 60 | Complex |
| `FragmentationAnalyzer::GetPreviousFragment()` | 45 | Complex |
| `FragmentationAnalyzer::GetNextFragment()` | 45 | Complex |
| `FragmentationAnalyzer::DoHotKey(char, CDObject*)` | 63 | Complex |
| `FragmentationAnalyzer::InvalidateRect(ObjectHighlighterBase const&) const` | 22 | Medium |
| `FragmentationAnalyzer::GetHighlightedFragments() const` | 80 | Complex |
| `FragmentationAnalyzer::HighlightNone(CDObject*)` | 32 | Medium |
| `FragmentationAnalyzer::HighlightAll(CDObject*)` | 36 | Complex |
| `FragmentationAnalyzer::GetSelectedFragments() const` | 80 | Complex |
| `FragmentationAnalyzer::SelectNone(CDObject*)` | 33 | Complex |
| `FragmentationAnalyzer::UpdateSelection()` | 57 | Complex |
| `FragmentationAnalyzer::SelectAll(CDObject*)` | 33 | Complex |
| `FragmentationAnalyzer::OnMouseClick(CDObject*)` | 1 | Trivial/Inline |
| `FragmentationAnalyzer::GetAllSelectedAtomsAndBonds(CDObjectSet<CDAtom>&)` | 64 | Complex |
| `FragmentationAnalyzer::GetLabeledFragments(CDObjectSet<CDAtom>&)` | 118 | Complex |
| `FragmentationAnalyzer::GetSelectedFragments(CDObjectSet<CDAtom>&)` | 104 | Complex |
| `FragmentationAnalyzer::OnMouseDblClick(CDObject*)` | 76 | Complex |
| `FragmentationAnalyzer::HighlightFragmentPeak(MassSpecFragment*, ObjectHighlighterBase const&)` | 362 | Complex |
| `FragmentationAnalyzer::HighlightSpectrumPeaks()` | 46 | Complex |
| `FragmentationAnalyzer::HighlightCurrentFragment(ObjectHighlighterBase const&, CDObject*, MassSpecFragment*)` | 32 | Medium |
| `FragmentationAnalyzer::GetClosestBond(cs::PointTemplate3D<double>&, CDObjectSet<CDBond>&)` | 93 | Complex |
| `FragmentationAnalyzer::OnObjectEnter(ObjectHighlighterBase const&, CDObject*)` | 333 | Complex |
| `FragmentationAnalyzer::GetInvalidationRect() const` | 14 | Medium |
| `FragmentationAnalyzer::OnObjectExit(ObjectHighlighterBase const&, CDObject*)` | 57 | Complex |
| `FragmentationAnalyzer::GetFragmentAssignmentTag(std::__1::basic_ostringstream<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 59 | Complex |
| `FragmentationAnalyzer::GetSpectrumData(int, double, std::__1::map<double, double, std::__1::less<double>, std::__1::allocator<std::__1::pair<double const, double>>>&, int)` | 92 | Complex |
| `FragmentationAnalyzer::CombineMassSpectrumDataSets(int&, double*, Spectrum*)` | 123 | Complex |
| `FragmentationAnalyzer::PlotFragmentation()` | 386 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `FragmentationAnalyzer::GeneratePrimitiveFragments()`

- **符号原名**：`__ZN21FragmentationAnalyzer26GeneratePrimitiveFragmentsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：574 行

```asm
000000000044cae0	stp	x28, x27, [sp, #-0x60]!
000000000044cae4	stp	x26, x25, [sp, #0x10]
000000000044cae8	stp	x24, x23, [sp, #0x20]
000000000044caec	stp	x22, x21, [sp, #0x30]
000000000044caf0	stp	x20, x19, [sp, #0x40]
000000000044caf4	stp	x29, x30, [sp, #0x50]
000000000044caf8	add	x29, sp, #0x50
000000000044cafc	sub	sp, sp, #0x420
000000000044cb00	mov	x20, x0
000000000044cb04	ldr	x8, [x0, #0x70]
000000000044cb08	ldr	x1, [x8, #0x8]
000000000044cb0c	sub	x0, x29, #0x70
000000000044cb10	bl	__ZN12UndoDisablerC1EP12DocumentBase
000000000044cb14	sub	x8, x29, #0x88
000000000044cb18	add	x8, x8, #0x8
000000000044cb1c	stp	xzr, xzr, [x29, #-0x80]
000000000044cb20	str	x8, [sp, #0x38]
000000000044cb24	stp	xzr, x8, [x29, #-0x90]
000000000044cb28	sub	x8, x29, #0xa0
000000000044cb2c	add	x8, x8, #0x8
000000000044cb30	stp	x8, xzr, [x29, #-0xa0]
000000000044cb34	str	x8, [sp, #0x40]
000000000044cb38	ldr	x19, [x20, #0x8]
000000000044cb3c	add	x8, x20, #0x10
000000000044cb40	str	x8, [sp, #0x30]
000000000044cb44	cmp	x19, x8
000000000044cb48	b.eq	0x44cba8
000000000044cb4c	ldr	x8, [x19, #0x20]
000000000044cb50	add	x1, x8, #0x20
000000000044cb54	sub	x0, x29, #0xa0
000000000044cb58	bl	__ZN5CDSetI6CDBond16CDInstanceIDLessIS0_EE5UnionERKS3_
000000000044cb5c	ldr	x8, [x19, #0x20]
000000000044cb60	add	x1, x8, #0x8
000000000044cb64	sub	x0, x29, #0x88
000000000044cb68	bl	__ZN5CDSetI6CDAtom16CDInstanceIDLessIS0_EE5UnionERKS3_
000000000044cb6c	ldr	x9, [x19, #0x8]
000000000044cb70	cbz	x9, 0x44cb84
000000000044cb74	mov	x8, x9
000000000044cb78	ldr	x9, [x9]
000000000044cb7c	cbnz	x9, 0x44cb74
000000000044cb80	b	0x44cb98
000000000044cb84	ldr	x8, [x19, #0x10]
000000000044cb88	ldr	x9, [x8]
000000000044cb8c	cmp	x9, x19
000000000044cb90	mov	x19, x8
000000000044cb94	b.ne	0x44cb84
000000000044cb98	mov	x19, x8
000000000044cb9c	ldr	x9, [sp, #0x30]
000000000044cba0	cmp	x8, x9
000000000044cba4	b.ne	0x44cb4c
000000000044cba8	sub	x8, x29, #0xb8
000000000044cbac	stp	xzr, xzr, [x29, #-0xb0]
000000000044cbb0	add	x8, x8, #0x8
000000000044cbb4	stur	x8, [x29, #-0xb8]
000000000044cbb8	add	x1, x20, #0x20
000000000044cbbc	sub	x0, x29, #0xd0
000000000044cbc0	str	x1, [sp, #0x50]
000000000044cbc4	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000044cbc8	ldr	x1, [x20, #0x70]
000000000044cbcc	add	x0, sp, #0x148
000000000044cbd0	sub	x2, x29, #0xd0
000000000044cbd4	mov	w3, #0x0
000000000044cbd8	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
000000000044cbdc	add	x0, sp, #0x148
000000000044cbe0	bl	__ZNK11CdSelection29RefreshCachedMultiCenterNodesEv
000000000044cbe4	str	x20, [sp, #0x28]
000000000044cbe8	ldr	x28, [sp, #0x258]
000000000044cbec	add	x0, sp, #0x148
000000000044cbf0	bl	__ZNK11CdSelection19GetAromaticGraphicsEv
000000000044cbf4	ldur	x8, [x29, #-0x78]
000000000044cbf8	cbz	x8, 0x44d178
000000000044cbfc	add	x8, sp, #0x130
000000000044cc00	add	x21, x8, #0x8
000000000044cc04	add	x8, sp, #0x118
000000000044cc08	add	x9, x8, #0x8
000000000044cc0c	add	x8, sp, #0x100
000000000044cc10	add	x8, x8, #0x8
000000000044cc14	stp	x8, x9, [sp, #0x18]
000000000044cc18	add	x8, sp, #0xe8
000000000044cc1c	add	x9, x8, #0x8
000000000044cc20	add	x8, sp, #0xd0
000000000044cc24	add	x8, x8, #0x8
000000000044cc28	stp	x8, x9, [sp, #0x8]
000000000044cc2c	ldr	x9, [sp, #0x28]
000000000044cc30	add	x19, x9, #0x28
000000000044cc34	add	x8, sp, #0xb8
000000000044cc38	add	x27, x8, #0x8
000000000044cc3c	add	x8, x0, #0x8
000000000044cc40	str	x8, [sp, #0x48]
000000000044cc44	add	x8, x9, #0x50
000000000044cc48	str	x8, [sp]
000000000044cc4c	stp	xzr, xzr, [x21]
000000000044cc50	str	x21, [sp, #0x130]
000000000044cc54	ldr	x8, [sp, #0x20]
000000000044cc58	stp	xzr, xzr, [x8]
000000000044cc5c	str	x8, [sp, #0x118]
000000000044cc60	ldr	x8, [sp, #0x18]
000000000044cc64	stp	xzr, xzr, [x8]
000000000044cc68	str	x8, [sp, #0x100]
000000000044cc6c	ldr	x8, [sp, #0x10]
000000000044cc70	stp	xzr, xzr, [x8]
000000000044cc74	str	x8, [sp, #0xe8]
000000000044cc78	ldr	x8, [sp, #0x8]
000000000044cc7c	stp	xzr, xzr, [x8]
000000000044cc80	str	x8, [sp, #0xd0]
000000000044cc84	ldur	x8, [x29, #-0x88]
000000000044cc88	ldr	x8, [x8, #0x20]
000000000044cc8c	str	x8, [sp, #0xb8]
000000000044cc90	add	x0, sp, #0x118
000000000044cc94	add	x1, sp, #0xb8
000000000044cc98	add	x2, sp, #0xb8
000000000044cc9c	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000044cca0	ldr	x8, [sp, #0x128]
000000000044cca4	cbz	x8, 0x44cfb4
000000000044cca8	ldr	x8, [sp, #0x118]
000000000044ccac	ldr	x22, [x8, #0x20]
000000000044ccb0	mov	x0, x22
000000000044ccb4	bl	__ZNK6CDAtom16GetChemicalBondsEv
000000000044ccb8	ldr	x26, [x0]
000000000044ccbc	mov	x0, x22
000000000044ccc0	bl	__ZNK6CDAtom16GetChemicalBondsEv
000000000044ccc4	ldr	x8, [x0, #0x8]
000000000044ccc8	cmp	x26, x8
000000000044cccc	b.eq	0x44cf70
000000000044ccd0	ldr	x8, [x26]
000000000044ccd4	str	x8, [sp, #0xb8]
000000000044ccd8	cbz	x8, 0x44cf68
000000000044ccdc	add	x1, sp, #0xb8
000000000044cce0	ldr	x0, [sp, #0x50]
000000000044cce4	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000044cce8	cmp	x19, x0
000000000044ccec	b.eq	0x44cf68
000000000044ccf0	ldr	x25, [x26]
000000000044ccf4	ldp	x8, x9, [x25, #0xf0]
000000000044ccf8	cmp	x9, x22
000000000044ccfc	csel	x10, x8, xzr, eq
000000000044cd00	cmp	x8, x22
000000000044cd04	csel	x23, x9, x10, eq
000000000044cd08	ldr	w8, [x22, #0xf0]
000000000044cd0c	cmp	w8, #0x11
000000000044cd10	b.ne	0x44cda8
000000000044cd14	ldr	x0, [x22, #0x160]
000000000044cd18	add	x8, sp, #0xb8
000000000044cd1c	bl	__ZNK16CMultiCenterNode16GetAttachedAtomsEv
000000000044cd20	ldr	x20, [sp, #0xb8]
000000000044cd24	cmp	x20, x27
000000000044cd28	b.eq	0x44cd9c
000000000044cd2c	ldr	x8, [x20, #0x20]
000000000044cd30	str	x8, [sp, #0xa0]
000000000044cd34	cbz	x8, 0x44cd50
000000000044cd38	add	x0, sp, #0x130
000000000044cd3c	add	x1, sp, #0xa0
000000000044cd40	bl	__ZNKSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000044cd44	cmp	x21, x0
000000000044cd48	b.ne	0x44cd64
000000000044cd4c	ldr	x8, [x20, #0x20]
000000000044cd50	str	x8, [sp, #0xa0]
000000000044cd54	add	x0, sp, #0x118
000000000044cd58	add	x1, sp, #0xa0
000000000044cd5c	add	x2, sp, #0xa0
000000000044cd60	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000044cd64	ldr	x9, [x20, #0x8]
000000000044cd68	cbz	x9, 0x44cd7c
000000000044cd6c	mov	x8, x9
000000000044cd70	ldr	x9, [x9]
000000000044cd74	cbnz	x9, 0x44cd6c
000000000044cd78	b	0x44cd90
000000000044cd7c	ldr	x8, [x20, #0x10]
000000000044cd80	ldr	x9, [x8]
000000000044cd84	cmp	x9, x20
000000000044cd88	mov	x20, x8
000000000044cd8c	b.ne	0x44cd7c
000000000044cd90	mov	x20, x8
000000000044cd94	cmp	x8, x27
000000000044cd98	b.ne	0x44cd2c
000000000044cd9c	ldr	x1, [sp, #0xc0]
000000000044cda0	add	x0, sp, #0xb8
000000000044cda4	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044cda8	ldr	x20, [x28]
000000000044cdac	ldr	x8, [x28, #0x8]
000000000044cdb0	cmp	x20, x8
000000000044cdb4	b.eq	0x44ce48
000000000044cdb8	ldr	x24, [x20]
000000000044cdbc	add	x8, sp, #0xb8
000000000044cdc0	mov	x0, x24
000000000044cdc4	bl	__ZNK16CMultiCenterNode16GetAttachedAtomsEv
000000000044cdc8	ldr	x8, [sp, #0xb8]
000000000044cdcc	cmp	x8, x27
000000000044cdd0	b.eq	0x44ce34
000000000044cdd4	ldr	x9, [x8, #0x20]
000000000044cdd8	cmp	x9, x22
000000000044cddc	b.eq	0x44ce1c
000000000044cde0	ldr	x10, [x8, #0x8]
000000000044cde4	cbz	x10, 0x44cdf8
000000000044cde8	mov	x9, x10
000000000044cdec	ldr	x10, [x10]
000000000044cdf0	cbnz	x10, 0x44cde8
000000000044cdf4	b	0x44ce0c
000000000044cdf8	ldr	x9, [x8, #0x10]
000000000044cdfc	ldr	x10, [x9]
000000000044ce00	cmp	x10, x8
000000000044ce04	mov	x8, x9
000000000044ce08	b.ne	0x44cdf8
000000000044ce0c	mov	x8, x9
000000000044ce10	cmp	x9, x27
000000000044ce14	b.ne	0x44cdd4
000000000044ce18	b	0x44ce34
000000000044ce1c	ldr	x8, [x24, #0x20]
000000000044ce20	str	x8, [sp, #0xa0]
000000000044ce24	add	x0, sp, #0x118
000000000044ce28	add	x1, sp, #0xa0
000000000044ce2c	add	x2, sp, #0xa0
000000000044ce30	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000044ce34	ldr	x1, [sp, #0xc0]
000000000044ce38	add	x0, sp, #0xb8
000000000044ce3c	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044ce40	add	x20, x20, #0x8
000000000044ce44	b	0x44cdac
000000000044ce48	str	x25, [sp, #0xb8]
000000000044ce4c	cbz	x25, 0x44ce80
000000000044ce50	sub	x0, x29, #0xa0
000000000044ce54	add	x1, sp, #0xb8
000000000044ce58	bl	__ZNKSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000044ce5c	ldr	x8, [sp, #0x40]
000000000044ce60	cmp	x8, x0
000000000044ce64	b.eq	0x44ce80
000000000044ce68	str	x25, [sp, #0xb8]
000000000044ce6c	add	x0, sp, #0xe8
000000000044ce70	add	x1, sp, #0xb8
000000000044ce74	add	x2, sp, #0xb8
000000000044ce78	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000044ce7c	b	0x44cf68
000000000044ce80	str	x25, [sp, #0xb8]
000000000044ce84	add	x0, sp, #0x100
000000000044ce88	add	x1, sp, #0xb8
000000000044ce8c	add	x2, sp, #0xb8
000000000044ce90	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000044ce94	str	x23, [sp, #0xb8]
000000000044ce98	add	x0, sp, #0x100
000000000044ce9c	add	x1, sp, #0xb8
000000000044cea0	add	x2, sp, #0xb8
000000000044cea4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000044cea8	ldr	x8, [sp, #0x48]
000000000044ceac	ldr	x9, [x8]
000000000044ceb0	cbz	x9, 0x44cf04
000000000044ceb4	ldr	x8, [sp, #0x48]
000000000044ceb8	ldr	x10, [x9, #0x20]
000000000044cebc	add	x11, x9, #0x8
000000000044cec0	cmp	x10, x25
000000000044cec4	csel	x10, x11, x9, lo
; ... (truncated 324 instructions)
```

### `FragmentationAnalyzer::PlotFragmentation()`

- **符号原名**：`__ZN21FragmentationAnalyzer17PlotFragmentationEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：386 行

```asm
00000000004503d0	stp	d15, d14, [sp, #-0xa0]!
00000000004503d4	stp	d13, d12, [sp, #0x10]
00000000004503d8	stp	d11, d10, [sp, #0x20]
00000000004503dc	stp	d9, d8, [sp, #0x30]
00000000004503e0	stp	x28, x27, [sp, #0x40]
00000000004503e4	stp	x26, x25, [sp, #0x50]
00000000004503e8	stp	x24, x23, [sp, #0x60]
00000000004503ec	stp	x22, x21, [sp, #0x70]
00000000004503f0	stp	x20, x19, [sp, #0x80]
00000000004503f4	stp	x29, x30, [sp, #0x90]
00000000004503f8	add	x29, sp, #0x90
00000000004503fc	sub	sp, sp, #0x1c0
0000000000450400	mov	x23, x0
0000000000450404	stp	xzr, xzr, [x29, #-0xc0]
0000000000450408	stur	xzr, [x29, #-0xb0]
000000000045040c	ldp	x1, x2, [x0, #0x38]
0000000000450410	sub	x8, x2, x1
0000000000450414	asr	x3, x8, #3
0000000000450418	sub	x0, x29, #0xc0
000000000045041c	bl	__ZNSt3__16vectorIP16MassSpecFragmentNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
0000000000450420	ldp	x0, x8, [x29, #-0xc0]
0000000000450424	cmp	x0, x8
0000000000450428	b.eq	0x4508f8
000000000045042c	stp	xzr, xzr, [x29, #-0xd8]
0000000000450430	stur	xzr, [x29, #-0xc8]
0000000000450434	sub	x8, x29, #0xf0
0000000000450438	add	x28, x8, #0x8
000000000045043c	stp	xzr, xzr, [x29, #-0xe8]
0000000000450440	stur	x28, [x29, #-0xf0]
0000000000450444	ldr	x0, [x0]
0000000000450448	ldr	x8, [x0]
000000000045044c	ldr	x8, [x8, #0x18]
0000000000450450	blr	x8
0000000000450454	bl	__Z19ClearAssignmentTagsP8CDObject
0000000000450458	ldp	x20, x8, [x29, #-0xc0]
000000000045045c	cmp	x20, x8
0000000000450460	b.eq	0x450800
0000000000450464	mov	w21, #0x0
0000000000450468	sub	x8, x29, #0xd8
000000000045046c	add	x8, x8, #0x10
0000000000450470	str	x8, [sp, #0x8]
0000000000450474	adrp	x8, 554 ; 0x67a000
0000000000450478	ldr	x8, [x8, #0x9f0] ; literal pool symbol address: __ZTTNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000045047c	ldr	x9, [x8]
0000000000450480	ldr	x8, [x8, #0x18]
0000000000450484	stp	x8, x9, [sp, #0x28]
0000000000450488	add	x8, sp, #0x40
000000000045048c	add	x9, x8, #0x8
0000000000450490	add	x8, x8, #0x70
0000000000450494	stp	x8, x9, [sp, #0x18]
0000000000450498	adrp	x8, 323 ; 0x593000
000000000045049c	ldr	d8, [x8, #0xd20]
00000000004504a0	adrp	x8, 314 ; 0x58a000
00000000004504a4	ldr	d9, [x8, #0xe60]
00000000004504a8	adrp	x24, 453 ; 0x615000
00000000004504ac	add	x24, x24, #0x776 ; literal pool for: ","
00000000004504b0	adrp	x8, 554 ; 0x67a000
00000000004504b4	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000004504b8	add	x8, x8, #0x10
00000000004504bc	str	x8, [sp, #0x10]
00000000004504c0	fmov	d11, #10.00000000
00000000004504c4	adrp	x8, 314 ; 0x58a000
00000000004504c8	ldr	d12, [x8, #0x3d0]
00000000004504cc	add	x22, sp, #0x38
00000000004504d0	adrp	x25, 554 ; 0x67a000
00000000004504d4	ldr	x25, [x25, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004504d8	ldr	x0, [x20]
00000000004504dc	bl	__ZN16MassSpecFragment21SetChemicalPropertiesEv
00000000004504e0	ldr	x8, [x20]
00000000004504e4	ldr	w0, [x8, #0xa8]
00000000004504e8	add	x8, sp, #0x148
00000000004504ec	mov	x1, #0x0
00000000004504f0	bl	0x5743d8 ; symbol stub for: __ZN2cs8NumToStrEiPKc
00000000004504f4	ldr	x27, [x20]
00000000004504f8	ldr	d10, [x27, #0xb0]
00000000004504fc	ldr	x8, [x27, #0xf0]
0000000000450500	ldr	d13, [x8, #0x28]
0000000000450504	ldr	x8, [x27]
0000000000450508	ldr	x8, [x8, #0x18]
000000000045050c	mov	x0, x27
0000000000450510	blr	x8
0000000000450514	mov	x26, x0
0000000000450518	add	x0, sp, #0x40
000000000045051c	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
0000000000450520	fadd	d0, d10, d8
0000000000450524	add	x0, sp, #0x40
0000000000450528	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
000000000045052c	adrp	x1, 453 ; 0x615000
0000000000450530	add	x1, x1, #0x8fb ; literal pool for: "-"
0000000000450534	mov	w2, #0x1
0000000000450538	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000045053c	fadd	d0, d10, d9
0000000000450540	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
0000000000450544	mov	x1, x24
0000000000450548	mov	w2, #0x1
000000000045054c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000450550	ldr	x19, [x27, #0xf0]
0000000000450554	add	x27, x27, #0xf8
0000000000450558	cmp	x19, x27
000000000045055c	b.eq	0x4506b0
0000000000450560	ldp	d15, d0, [x19, #0x20]
0000000000450564	fdiv	d10, d0, d13
0000000000450568	fmov	d0, #0.50000000
000000000045056c	fmadd	d0, d15, d11, d0
0000000000450570	fcvtzs	w8, d0
0000000000450574	cmp	w21, w8
0000000000450578	csel	w21, w21, w8, gt
000000000045057c	fcmp	d10, d12
0000000000450580	b.le	0x4506b0
0000000000450584	scvtf	d14, w8
0000000000450588	ldur	x10, [x29, #-0xe8]
000000000045058c	cbz	x10, 0x450604
0000000000450590	mov	x11, x28
0000000000450594	mov	x8, x10
0000000000450598	mov	x9, x11
000000000045059c	ldr	d0, [x10, #0x20]
00000000004505a0	add	x10, x10, #0x8
00000000004505a4	fcmp	d0, d14
00000000004505a8	csel	x10, x10, x8, mi
00000000004505ac	csel	x11, x11, x8, mi
00000000004505b0	ldr	x10, [x10]
00000000004505b4	cbnz	x10, 0x450594
00000000004505b8	cmp	x11, x28
00000000004505bc	b.eq	0x450604
00000000004505c0	fcmp	d0, d14
00000000004505c4	csel	x8, x9, x8, mi
00000000004505c8	ldr	d0, [x8, #0x20]
00000000004505cc	fcmp	d0, d14
00000000004505d0	b.gt	0x450604
00000000004505d4	str	d14, [sp, #0x38]
00000000004505d8	stur	x22, [x29, #-0xa0]
00000000004505dc	sub	x0, x29, #0xf0
00000000004505e0	add	x1, sp, #0x38
00000000004505e4	sub	x3, x29, #0xa0
00000000004505e8	sub	x4, x29, #0xa8
00000000004505ec	mov	x2, x25
00000000004505f0	bl	__ZNSt3__16__treeINS_12__value_typeIddEENS_19__map_value_compareIdS2_NS_4lessIdEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIdJRKNS_21piecewise_construct_tENS_5tupleIJOdEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000004505f4	ldr	d0, [x0, #0x28]
00000000004505f8	fadd	d0, d10, d0
00000000004505fc	str	d0, [x0, #0x28]
0000000000450600	b	0x450628
0000000000450604	str	d14, [sp, #0x38]
0000000000450608	stur	x22, [x29, #-0xa0]
000000000045060c	sub	x0, x29, #0xf0
0000000000450610	add	x1, sp, #0x38
0000000000450614	sub	x3, x29, #0xa0
0000000000450618	sub	x4, x29, #0xa8
000000000045061c	mov	x2, x25
0000000000450620	bl	__ZNSt3__16__treeINS_12__value_typeIddEENS_19__map_value_compareIdS2_NS_4lessIdEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIdJRKNS_21piecewise_construct_tENS_5tupleIJOdEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000450624	str	d10, [x0, #0x28]
0000000000450628	fadd	d0, d15, d8
000000000045062c	add	x0, sp, #0x40
0000000000450630	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
0000000000450634	adrp	x1, 453 ; 0x615000
0000000000450638	add	x1, x1, #0x8fb ; literal pool for: "-"
000000000045063c	mov	w2, #0x1
0000000000450640	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000450644	fadd	d0, d15, d9
0000000000450648	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
000000000045064c	mov	x1, x24
0000000000450650	mov	w2, #0x1
0000000000450654	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000450658	str	d14, [sp, #0x38]
000000000045065c	stur	x22, [x29, #-0xa0]
0000000000450660	sub	x0, x29, #0xf0
0000000000450664	add	x1, sp, #0x38
0000000000450668	sub	x3, x29, #0xa0
000000000045066c	sub	x4, x29, #0xa8
0000000000450670	mov	x2, x25
0000000000450674	bl	__ZNSt3__16__treeINS_12__value_typeIddEENS_19__map_value_compareIdS2_NS_4lessIdEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIdJRKNS_21piecewise_construct_tENS_5tupleIJOdEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000450678	ldr	x9, [x19, #0x8]
000000000045067c	cbz	x9, 0x450690
0000000000450680	mov	x8, x9
0000000000450684	ldr	x9, [x9]
0000000000450688	cbnz	x9, 0x450680
000000000045068c	b	0x4506a4
0000000000450690	ldr	x8, [x19, #0x10]
0000000000450694	ldr	x9, [x8]
0000000000450698	cmp	x9, x19
000000000045069c	mov	x19, x8
00000000004506a0	b.ne	0x450690
00000000004506a4	mov	x19, x8
00000000004506a8	cmp	x8, x27
00000000004506ac	b.ne	0x450560
00000000004506b0	add	x1, sp, #0x40
00000000004506b4	mov	x0, x23
00000000004506b8	bl	__ZN21FragmentationAnalyzer24GetFragmentAssignmentTagERNSt3__119basic_ostringstreamIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004506bc	mov	x2, x0
00000000004506c0	add	x1, x0, #0x248
00000000004506c4	ldr	x8, [x26]
00000000004506c8	ldr	x8, [x8, #0x150]
00000000004506cc	mov	x0, x26
00000000004506d0	mov	w3, #0x1
00000000004506d4	blr	x8
00000000004506d8	add	x1, sp, #0x40
00000000004506dc	mov	x0, x23
00000000004506e0	bl	__ZN21FragmentationAnalyzer24GetFragmentAssignmentTagERNSt3__119basic_ostringstreamIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004506e4	mov	x26, x0
00000000004506e8	ldp	x8, x9, [x29, #-0xd0]
00000000004506ec	cmp	x8, x9
00000000004506f0	b.eq	0x450700
00000000004506f4	str	x26, [x8], #0x8
00000000004506f8	stur	x8, [x29, #-0xd0]
00000000004506fc	b	0x45078c
0000000000450700	ldur	x9, [x29, #-0xd8]
0000000000450704	sub	x8, x8, x9
0000000000450708	asr	x19, x8, #3
000000000045070c	add	x9, x19, #0x1
0000000000450710	lsr	x10, x9, #61
0000000000450714	cbnz	x10, 0x450934
0000000000450718	asr	x10, x8, #2
000000000045071c	cmp	x10, x9
0000000000450720	csel	x9, x10, x9, hi
0000000000450724	mov	x10, #0x7ffffffffffffff8
0000000000450728	cmp	x8, x10
000000000045072c	mov	x8, #0x1fffffffffffffff
0000000000450730	csel	x1, x9, x8, lo
0000000000450734	cbz	x1, 0x450744
0000000000450738	ldr	x0, [sp, #0x8]
000000000045073c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP11CDObjectTagEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000450740	b	0x450748
0000000000450744	mov	x0, #0x0
0000000000450748	add	x9, x0, x19, lsl #3
000000000045074c	mov	x10, x9
0000000000450750	str	x26, [x10], #0x8
0000000000450754	ldp	x11, x8, [x29, #-0xd8]
0000000000450758	cmp	x8, x11
000000000045075c	b.eq	0x450774
0000000000450760	ldr	x12, [x8, #-0x8]!
0000000000450764	str	x12, [x9, #-0x8]!
0000000000450768	cmp	x8, x11
000000000045076c	b.ne	0x450760
0000000000450770	ldur	x8, [x29, #-0xd8]
0000000000450774	add	x11, x0, x1, lsl #3
0000000000450778	stp	x9, x10, [x29, #-0xd8]
000000000045077c	stur	x11, [x29, #-0xc8]
0000000000450780	cbz	x8, 0x45078c
0000000000450784	mov	x0, x8
0000000000450788	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045078c	ldp	x9, x8, [sp, #0x28]
0000000000450790	str	x8, [sp, #0x40]
0000000000450794	ldur	x8, [x8, #-0x18]
0000000000450798	add	x10, sp, #0x40
000000000045079c	str	x9, [x10, x8]
00000000004507a0	ldr	x8, [sp, #0x10]
00000000004507a4	str	x8, [sp, #0x48]
00000000004507a8	ldrsb	w8, [sp, #0x9f]
00000000004507ac	tbz	w8, #0x1f, 0x4507b8
00000000004507b0	ldr	x0, [sp, #0x88]
00000000004507b4	bl	0x5759a4 ; symbol stub for: __ZdlPv
; ... (truncated 136 instructions)
```

### `FragmentationAnalyzer::HighlightFragmentPeak(MassSpecFragment*, ObjectHighlighterBase const&)`

- **符号原名**：`__ZN21FragmentationAnalyzer21HighlightFragmentPeakEP16MassSpecFragmentRK21ObjectHighlighterBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：362 行

```asm
000000000044f0e4	stp	d9, d8, [sp, #-0x70]!
000000000044f0e8	stp	x28, x27, [sp, #0x10]
000000000044f0ec	stp	x26, x25, [sp, #0x20]
000000000044f0f0	stp	x24, x23, [sp, #0x30]
000000000044f0f4	stp	x22, x21, [sp, #0x40]
000000000044f0f8	stp	x20, x19, [sp, #0x50]
000000000044f0fc	stp	x29, x30, [sp, #0x60]
000000000044f100	add	x29, sp, #0x60
000000000044f104	sub	sp, sp, #0x1e0
000000000044f108	ldr	x8, [x0, #0x70]
000000000044f10c	ldr	x8, [x8, #0x1638]
000000000044f110	cbz	x8, 0x44f598
000000000044f114	mov	x23, x1
000000000044f118	mov	x20, x0
000000000044f11c	str	x2, [sp]
000000000044f120	sub	x21, x29, #0xe8
000000000044f124	ldr	x8, [x1]
000000000044f128	ldr	x8, [x8, #0x18]
000000000044f12c	mov	x0, x1
000000000044f130	blr	x8
000000000044f134	add	x1, x0, #0xb0
000000000044f138	sub	x19, x29, #0x88
000000000044f13c	sub	x0, x29, #0x88
000000000044f140	bl	__ZNSt3__13setIP11CDObjectTagNS_4lessIS2_EENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000044f144	ldr	x8, [x23, #0xf0]
000000000044f148	ldr	d8, [x8, #0x28]
000000000044f14c	sub	x8, x29, #0xa0
000000000044f150	add	x8, x8, #0x8
000000000044f154	stp	xzr, xzr, [x21, #0x50]
000000000044f158	str	x8, [x21, #0x48]
000000000044f15c	ldr	x24, [x21, #0x60]
000000000044f160	add	x22, x19, #0x8
000000000044f164	cmp	x24, x22
000000000044f168	b.eq	0x44f580
000000000044f16c	str	x20, [sp, #0x8]
000000000044f170	str	x23, [sp, #0x18]
000000000044f174	add	x23, x23, #0xf8
000000000044f178	adrp	x8, 555 ; 0x67a000
000000000044f17c	ldr	x8, [x8, #0x9e8] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000044f180	ldr	x9, [x8]
000000000044f184	ldr	x8, [x8, #0x18]
000000000044f188	stp	x8, x9, [sp, #0x20]
000000000044f18c	add	x9, sp, #0x48
000000000044f190	add	x10, x9, #0x10
000000000044f194	add	x8, x9, #0x78
000000000044f198	stp	x10, x8, [sp, #0x30]
000000000044f19c	mov	x10, #0x432f
000000000044f1a0	movk	x10, #0x2f53, lsl #16
000000000044f1a4	movk	x10, #0x4443, lsl #32
000000000044f1a8	movk	x10, #0x612f, lsl #48
000000000044f1ac	mov	x11, #0x2f44
000000000044f1b0	movk	x11, #0x7361, lsl #16
000000000044f1b4	movk	x11, #0x6973, lsl #32
000000000044f1b8	movk	x11, #0x6e67, lsl #48
000000000044f1bc	adrp	x8, 555 ; 0x67a000
000000000044f1c0	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000044f1c4	add	x8, x8, #0x10
000000000044f1c8	str	x8, [sp, #0x10]
000000000044f1cc	adrp	x8, 315 ; 0x58a000
000000000044f1d0	ldr	d9, [x8, #0x3d0]
000000000044f1d4	mov	x27, x24
000000000044f1d8	ldr	x0, [x27, #0x20]!
000000000044f1dc	add	x8, x0, #0x248
000000000044f1e0	ldrsb	w9, [x0, #0x25f]
000000000044f1e4	tbnz	w9, #0x1f, 0x44f1f4
000000000044f1e8	cmp	w9, #0xd
000000000044f1ec	b.eq	0x44f204
000000000044f1f0	b	0x44f51c
000000000044f1f4	ldr	x9, [x0, #0x250]
000000000044f1f8	cmp	x9, #0xd
000000000044f1fc	b.ne	0x44f51c
000000000044f200	ldr	x8, [x8]
000000000044f204	ldr	x9, [x8]
000000000044f208	eor	x9, x9, x10
000000000044f20c	ldur	x8, [x8, #0x5]
000000000044f210	eor	x8, x8, x11
000000000044f214	orr	x8, x9, x8
000000000044f218	cbnz	x8, 0x44f51c
000000000044f21c	bl	__ZNK11CDObjectTag14GetStringValueEv
000000000044f220	ldrsb	w8, [x0, #0x17]
000000000044f224	tbnz	w8, #0x1f, 0x44f23c
000000000044f228	ldr	q0, [x0]
000000000044f22c	ldr	x8, [x0, #0x10]
000000000044f230	str	x8, [x21, #0x38]
000000000044f234	stur	q0, [x21, #0x28]
000000000044f238	b	0x44f248
000000000044f23c	ldp	x1, x2, [x0]
000000000044f240	sub	x0, x29, #0xc0
000000000044f244	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000044f248	ldursb	w8, [x29, #-0xa9]
000000000044f24c	and	x19, x8, #0xff
000000000044f250	lsr	w20, w8, #31
000000000044f254	cmp	w8, #0x0
000000000044f258	ldp	x25, x28, [x21, #0x28]
000000000044f25c	csel	x2, x28, x19, lt
000000000044f260	cmp	x2, #0x1
000000000044f264	b.lt	0x44f4ec
000000000044f268	cmp	w8, #0x0
000000000044f26c	sub	x8, x29, #0xc0
000000000044f270	csel	x21, x25, x8, lt
000000000044f274	add	x26, x21, x2
000000000044f278	mov	x0, x21
000000000044f27c	mov	w1, #0x2c
000000000044f280	bl	0x575e78 ; symbol stub for: _memchr
000000000044f284	cbz	x0, 0x44f4ec
000000000044f288	ldrb	w8, [x0]
000000000044f28c	cmp	w8, #0x2c
000000000044f290	b.eq	0x44f2a8
000000000044f294	add	x0, x0, #0x1
000000000044f298	sub	x2, x26, x0
000000000044f29c	cmp	x2, #0x1
000000000044f2a0	b.ge	0x44f27c
000000000044f2a4	b	0x44f4ec
000000000044f2a8	cmp	x0, x26
000000000044f2ac	b.eq	0x44f4ec
000000000044f2b0	sub	x8, x0, x21
000000000044f2b4	cmn	x8, #0x1
000000000044f2b8	b.eq	0x44f4ec
000000000044f2bc	tst	w20, #0x1
000000000044f2c0	csel	x2, x28, x19, ne
000000000044f2c4	sub	x8, x29, #0xc0
000000000044f2c8	csel	x19, x25, x8, ne
000000000044f2cc	add	x20, x19, x2
000000000044f2d0	cmp	x2, #0x1
000000000044f2d4	b.lt	0x44f310
000000000044f2d8	mov	x0, x19
000000000044f2dc	sub	x21, x29, #0xe8
000000000044f2e0	mov	w1, #0x2c
000000000044f2e4	bl	0x575e78 ; symbol stub for: _memchr
000000000044f2e8	cbz	x0, 0x44f308
000000000044f2ec	ldrb	w8, [x0]
000000000044f2f0	cmp	w8, #0x2c
000000000044f2f4	b.eq	0x44f318
000000000044f2f8	add	x0, x0, #0x1
000000000044f2fc	sub	x2, x20, x0
000000000044f300	cmp	x2, #0x0
000000000044f304	b.gt	0x44f2e0
000000000044f308	mov	x0, x20
000000000044f30c	b	0x44f318
000000000044f310	mov	x0, x20
000000000044f314	sub	x21, x29, #0xe8
000000000044f318	sub	x8, x0, x19
000000000044f31c	cmp	x0, x20
000000000044f320	csinv	x3, x8, xzr, ne
000000000044f324	sub	x0, x29, #0xe8
000000000044f328	sub	x1, x29, #0xc0
000000000044f32c	add	x4, sp, #0x48
000000000044f330	mov	x2, #0x0
000000000044f334	bl	0x575548 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000044f338	ldurb	w8, [x29, #-0xa9]
000000000044f33c	sxtb	w9, w8
000000000044f340	cmp	w9, #0x0
000000000044f344	ldp	x10, x9, [x21, #0x28]
000000000044f348	csel	x2, x9, x8, lt
000000000044f34c	sub	x8, x29, #0xc0
000000000044f350	csel	x19, x10, x8, lt
000000000044f354	add	x20, x19, x2
000000000044f358	cmp	x2, #0x1
000000000044f35c	b.lt	0x44f38c
000000000044f360	mov	x0, x19
000000000044f364	mov	w1, #0x2c
000000000044f368	bl	0x575e78 ; symbol stub for: _memchr
000000000044f36c	cbz	x0, 0x44f38c
000000000044f370	ldrb	w8, [x0]
000000000044f374	cmp	w8, #0x2c
000000000044f378	b.eq	0x44f390
000000000044f37c	add	x0, x0, #0x1
000000000044f380	sub	x2, x20, x0
000000000044f384	cmp	x2, #0x0
000000000044f388	b.gt	0x44f364
000000000044f38c	mov	x0, x20
000000000044f390	sub	x8, x0, x19
000000000044f394	cmp	x0, x20
000000000044f398	csinc	x2, xzr, x8, eq
000000000044f39c	sub	x0, x29, #0xc0
000000000044f3a0	mov	x1, #0x0
000000000044f3a4	bl	0x57547c ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
000000000044f3a8	add	x0, sp, #0x48
000000000044f3ac	sub	x1, x29, #0xe8
000000000044f3b0	mov	w2, #0x8
000000000044f3b4	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
000000000044f3b8	add	x0, sp, #0x48
000000000044f3bc	sub	x1, x29, #0xc8
000000000044f3c0	bl	0x575614 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERd
000000000044f3c4	add	x0, sp, #0x48
000000000044f3c8	add	x1, sp, #0x47
000000000044f3cc	bl	__ZNSt3__1rsB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_istreamIT_T0_EES7_RS4_
000000000044f3d0	add	x0, sp, #0x48
000000000044f3d4	sub	x1, x29, #0xd0
000000000044f3d8	bl	0x575614 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERd
000000000044f3dc	ldr	x8, [sp, #0x18]
000000000044f3e0	ldr	x19, [x8, #0xf0]
000000000044f3e4	cmp	x19, x23
000000000044f3e8	b.eq	0x44f460
000000000044f3ec	ldr	d0, [x19, #0x28]
000000000044f3f0	fdiv	d0, d0, d8
000000000044f3f4	fcmp	d0, d9
000000000044f3f8	b.le	0x44f428
000000000044f3fc	ldr	d0, [x19, #0x20]
000000000044f400	ldr	d1, [x21, #0x20]
000000000044f404	fcmp	d0, d1
000000000044f408	b.lt	0x44f428
000000000044f40c	ldr	d1, [x21, #0x18]
000000000044f410	fcmp	d0, d1
000000000044f414	b.hi	0x44f428
000000000044f418	sub	x0, x29, #0xa0
000000000044f41c	mov	x1, x27
000000000044f420	mov	x2, x27
000000000044f424	bl	__ZNSt3__16__treeIP11CDObjectTagNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000044f428	ldr	x9, [x19, #0x8]
000000000044f42c	cbz	x9, 0x44f440
000000000044f430	mov	x8, x9
000000000044f434	ldr	x9, [x9]
000000000044f438	cbnz	x9, 0x44f430
000000000044f43c	b	0x44f454
000000000044f440	ldr	x8, [x19, #0x10]
000000000044f444	ldr	x9, [x8]
000000000044f448	cmp	x9, x19
000000000044f44c	mov	x19, x8
000000000044f450	b.ne	0x44f440
000000000044f454	mov	x19, x8
000000000044f458	cmp	x8, x23
000000000044f45c	b.ne	0x44f3ec
000000000044f460	ldp	x9, x8, [sp, #0x20]
000000000044f464	str	x8, [sp, #0x48]
000000000044f468	ldur	x8, [x8, #-0x18]
000000000044f46c	add	x10, sp, #0x48
000000000044f470	str	x9, [x10, x8]
000000000044f474	ldr	x8, [sp, #0x10]
000000000044f478	str	x8, [sp, #0x58]
000000000044f47c	ldrsb	w8, [sp, #0xaf]
000000000044f480	tbz	w8, #0x1f, 0x44f48c
000000000044f484	ldr	x0, [sp, #0x98]
000000000044f488	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000044f48c	ldr	x0, [sp, #0x30]
000000000044f490	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
000000000044f494	adrp	x8, 555 ; 0x67a000
000000000044f498	ldr	x8, [x8, #0x9e8] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000044f49c	add	x1, x8, #0x8
000000000044f4a0	add	x0, sp, #0x48
000000000044f4a4	bl	0x575608 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
000000000044f4a8	ldr	x0, [sp, #0x38]
000000000044f4ac	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000044f4b0	ldursb	w8, [x29, #-0xd1]
000000000044f4b4	tbz	w8, #0x1f, 0x44f4c0
000000000044f4b8	ldr	x0, [x21]
000000000044f4bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000044f4c0	ldursb	w8, [x29, #-0xa9]
000000000044f4c4	and	x19, x8, #0xff
000000000044f4c8	cmp	w8, #0x0
; ... (truncated 112 instructions)
```

### `FragmentationAnalyzer::ProcessFragments()`

- **符号原名**：`__ZN21FragmentationAnalyzer16ProcessFragmentsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：333 行

```asm
000000000044c5ac	sub	sp, sp, #0x160
000000000044c5b0	stp	x28, x27, [sp, #0x100]
000000000044c5b4	stp	x26, x25, [sp, #0x110]
000000000044c5b8	stp	x24, x23, [sp, #0x120]
000000000044c5bc	stp	x22, x21, [sp, #0x130]
000000000044c5c0	stp	x20, x19, [sp, #0x140]
000000000044c5c4	stp	x29, x30, [sp, #0x150]
000000000044c5c8	add	x29, sp, #0x150
000000000044c5cc	mov	x20, x0
000000000044c5d0	ldr	x8, [x0, #0x70]
000000000044c5d4	ldr	x1, [x8, #0x8]
000000000044c5d8	sub	x0, x29, #0x60
000000000044c5dc	bl	__ZN12UndoDisablerC1EP12DocumentBase
000000000044c5e0	mov	x19, x20
000000000044c5e4	ldr	x8, [x19, #0x38]!
000000000044c5e8	str	x8, [x19, #0x8]
000000000044c5ec	add	x22, x19, #0x18
000000000044c5f0	mov	x23, x19
000000000044c5f4	ldr	x1, [x23, #0x20]!
000000000044c5f8	mov	x0, x22
000000000044c5fc	bl	__ZNSt3__16__treeIP16MassSpecFragment15TransparentLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044c600	str	x23, [x19, #0x18]
000000000044c604	str	xzr, [x19, #0x28]
000000000044c608	str	xzr, [x23]
000000000044c60c	sub	x21, x19, #0x18
000000000044c610	ldur	x8, [x19, #-0x8]
000000000044c614	cbnz	x8, 0x44c644
000000000044c618	ldr	x24, [x20, #0x70]
000000000044c61c	add	x0, x24, #0x518
000000000044c620	ldr	x8, [x24, #0x518]
000000000044c624	ldr	x8, [x8, #0xf8]
000000000044c628	blr	x8
000000000044c62c	ldr	x2, [x24, #0x570]
000000000044c630	cmp	x21, x2
000000000044c634	b.eq	0x44c644
000000000044c638	ldr	x1, [x2], #0x8
000000000044c63c	mov	x0, x21
000000000044c640	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
000000000044c644	mov	x0, x20
000000000044c648	bl	__ZN21FragmentationAnalyzer26GeneratePrimitiveFragmentsEv
000000000044c64c	ldr	w8, [x20, #0x80]
000000000044c650	cmp	w8, #0x1
000000000044c654	b.eq	0x44c6f4
000000000044c658	cmp	w8, #0x2
000000000044c65c	b.ne	0x44c81c
000000000044c660	ldr	x24, [x20, #0x8]
000000000044c664	add	x23, x20, #0x10
000000000044c668	cmp	x24, x23
000000000044c66c	b.eq	0x44c830
000000000044c670	sub	x0, x29, #0x78
000000000044c674	mov	x1, x22
000000000044c678	bl	__ZNSt3__13setIP16MassSpecFragment15TransparentLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000044c67c	ldr	x8, [x24, #0x20]
000000000044c680	add	x1, x8, #0x20
000000000044c684	sub	x0, x29, #0x90
000000000044c688	bl	__ZNSt3__13setIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000044c68c	sub	x1, x29, #0x78
000000000044c690	sub	x2, x29, #0x90
000000000044c694	mov	x0, x20
000000000044c698	mov	x3, x19
000000000044c69c	bl	__ZN21FragmentationAnalyzer17GenerateFragmentsE5CDSetI16MassSpecFragment15TransparentLessIS1_EE11CDObjectSetI6CDBondERNSt3__16vectorIPS1_NS8_9allocatorISA_EEEE
000000000044c6a0	ldur	x1, [x29, #-0x88]
000000000044c6a4	sub	x0, x29, #0x90
000000000044c6a8	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044c6ac	ldur	x1, [x29, #-0x70]
000000000044c6b0	sub	x0, x29, #0x78
000000000044c6b4	bl	__ZNSt3__16__treeIP16MassSpecFragment15TransparentLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044c6b8	ldr	x9, [x24, #0x8]
000000000044c6bc	cbz	x9, 0x44c6d0
000000000044c6c0	mov	x8, x9
000000000044c6c4	ldr	x9, [x9]
000000000044c6c8	cbnz	x9, 0x44c6c0
000000000044c6cc	b	0x44c6e4
000000000044c6d0	ldr	x8, [x24, #0x10]
000000000044c6d4	ldr	x9, [x8]
000000000044c6d8	cmp	x9, x24
000000000044c6dc	mov	x24, x8
000000000044c6e0	b.ne	0x44c6d0
000000000044c6e4	mov	x24, x8
000000000044c6e8	cmp	x8, x23
000000000044c6ec	b.ne	0x44c670
000000000044c6f0	b	0x44c830
000000000044c6f4	stp	xzr, xzr, [sp, #0xa8]
000000000044c6f8	add	x23, x20, #0x8
000000000044c6fc	str	xzr, [sp, #0xb8]
000000000044c700	add	x0, sp, #0xa8
000000000044c704	mov	x1, x23
000000000044c708	bl	__ZNSt3__16vectorI5CDSetI17FragmentationLine15TransparentLessIS2_EENS_9allocatorIS5_EEE9push_backB8ue170006ERKS5_
000000000044c70c	add	x0, sp, #0x90
000000000044c710	mov	x1, x23
000000000044c714	bl	__ZNSt3__13setIP17FragmentationLine15TransparentLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000044c718	add	x1, sp, #0x90
000000000044c71c	add	x2, sp, #0xa8
000000000044c720	mov	x0, x20
000000000044c724	bl	__ZN21FragmentationAnalyzer10GetSubsetsE5CDSetI17FragmentationLine15TransparentLessIS1_EERNSt3__16vectorIS4_NS5_9allocatorIS4_EEEE
000000000044c728	ldr	x1, [sp, #0x98]
000000000044c72c	add	x0, sp, #0x90
000000000044c730	bl	__ZNSt3__16__treeIP17FragmentationLine15TransparentLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044c734	ldp	x23, x8, [sp, #0xa8]
000000000044c738	cmp	x23, x8
000000000044c73c	b.eq	0x44c808
000000000044c740	add	x8, sp, #0x78
000000000044c744	add	x24, x8, #0x8
000000000044c748	stp	xzr, xzr, [x24]
000000000044c74c	str	x24, [sp, #0x78]
000000000044c750	mov	x25, x23
000000000044c754	ldr	x26, [x25], #0x8
000000000044c758	cmp	x26, x25
000000000044c75c	b.eq	0x44c7a8
000000000044c760	ldr	x8, [x26, #0x20]
000000000044c764	add	x1, x8, #0x20
000000000044c768	add	x0, sp, #0x78
000000000044c76c	bl	__ZN5CDSetI6CDBond16CDInstanceIDLessIS0_EE5UnionERKS3_
000000000044c770	ldr	x9, [x26, #0x8]
000000000044c774	cbz	x9, 0x44c788
000000000044c778	mov	x8, x9
000000000044c77c	ldr	x9, [x9]
000000000044c780	cbnz	x9, 0x44c778
000000000044c784	b	0x44c79c
000000000044c788	ldr	x8, [x26, #0x10]
000000000044c78c	ldr	x9, [x8]
000000000044c790	cmp	x9, x26
000000000044c794	mov	x26, x8
000000000044c798	b.ne	0x44c788
000000000044c79c	mov	x26, x8
000000000044c7a0	cmp	x8, x25
000000000044c7a4	b.ne	0x44c760
000000000044c7a8	add	x0, sp, #0x60
000000000044c7ac	mov	x1, x22
000000000044c7b0	bl	__ZNSt3__13setIP16MassSpecFragment15TransparentLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000044c7b4	add	x0, sp, #0x48
000000000044c7b8	add	x1, sp, #0x78
000000000044c7bc	bl	__ZNSt3__13setIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000044c7c0	add	x1, sp, #0x60
000000000044c7c4	add	x2, sp, #0x48
000000000044c7c8	mov	x0, x20
000000000044c7cc	mov	x3, x19
000000000044c7d0	bl	__ZN21FragmentationAnalyzer17GenerateFragmentsE5CDSetI16MassSpecFragment15TransparentLessIS1_EE11CDObjectSetI6CDBondERNSt3__16vectorIPS1_NS8_9allocatorISA_EEEE
000000000044c7d4	ldr	x1, [sp, #0x50]
000000000044c7d8	add	x0, sp, #0x48
000000000044c7dc	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044c7e0	ldr	x1, [sp, #0x68]
000000000044c7e4	add	x0, sp, #0x60
000000000044c7e8	bl	__ZNSt3__16__treeIP16MassSpecFragment15TransparentLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044c7ec	ldr	x1, [sp, #0x80]
000000000044c7f0	add	x0, sp, #0x78
000000000044c7f4	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044c7f8	add	x23, x23, #0x18
000000000044c7fc	ldr	x8, [sp, #0xb0]
000000000044c800	cmp	x23, x8
000000000044c804	b.ne	0x44c748
000000000044c808	add	x8, sp, #0xa8
000000000044c80c	str	x8, [sp, #0x78]
000000000044c810	add	x0, sp, #0x78
000000000044c814	bl	__ZNSt3__16vectorI5CDSetI17FragmentationLine15TransparentLessIS2_EENS_9allocatorIS5_EEE16__destroy_vectorclB8ue170006Ev
000000000044c818	b	0x44c830
000000000044c81c	ldr	x1, [x19]
000000000044c820	ldr	x2, [x22]
000000000044c824	mov	x0, x19
000000000044c828	mov	x3, x23
000000000044c82c	bl	__ZNSt3__16vectorIP16MassSpecFragmentNS_9allocatorIS2_EEE6insertINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEELi0EEENS_11__wrap_iterIPS2_EENSD_IPKS2_EET_SJ_
000000000044c830	add	x8, sp, #0xa8
000000000044c834	stp	xzr, xzr, [sp, #0xb0]
000000000044c838	add	x8, x8, #0x8
000000000044c83c	str	x8, [sp, #0xa8]
000000000044c840	mov	w0, #0x108
000000000044c844	bl	0x5759bc ; symbol stub for: __Znwm
000000000044c848	mov	x22, x0
000000000044c84c	ldr	x23, [x20, #0x70]
000000000044c850	add	x1, x20, #0x8
000000000044c854	add	x0, sp, #0x30
000000000044c858	bl	__ZNSt3__13setIP17FragmentationLine15TransparentLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000044c85c	add	x0, sp, #0x18
000000000044c860	mov	x1, x21
000000000044c864	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000044c868	mov	x0, sp
000000000044c86c	add	x1, sp, #0xa8
000000000044c870	bl	__ZNSt3__13setIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000044c874	add	x2, sp, #0x30
000000000044c878	add	x3, sp, #0x18
000000000044c87c	mov	x4, sp
000000000044c880	mov	x0, x22
000000000044c884	mov	x1, x23
000000000044c888	mov	x5, x20
000000000044c88c	bl	__ZN16MassSpecFragmentC2EP4Page5CDSetI17FragmentationLine15TransparentLessIS3_EE11CDObjectSetI8CDObjectES7_I6CDBondEPK21FragmentationAnalyzer
000000000044c890	ldr	x1, [sp, #0x8]
000000000044c894	mov	x0, sp
000000000044c898	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044c89c	ldr	x1, [sp, #0x20]
000000000044c8a0	add	x0, sp, #0x18
000000000044c8a4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044c8a8	ldr	x1, [sp, #0x38]
000000000044c8ac	add	x0, sp, #0x30
000000000044c8b0	bl	__ZNSt3__16__treeIP17FragmentationLine15TransparentLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044c8b4	mov	x0, x22
000000000044c8b8	bl	__ZN16MassSpecFragment21SetChemicalPropertiesEv
000000000044c8bc	mov	x0, x20
000000000044c8c0	ldr	x8, [x0, #0x48]!
000000000044c8c4	ldur	x1, [x0, #-0x8]
000000000044c8c8	cmp	x1, x8
000000000044c8cc	b.eq	0x44c8dc
000000000044c8d0	str	x22, [x1], #0x8
000000000044c8d4	str	x1, [x20, #0x40]
000000000044c8d8	b	0x44c964
000000000044c8dc	ldr	x8, [x19]
000000000044c8e0	sub	x8, x1, x8
000000000044c8e4	asr	x21, x8, #3
000000000044c8e8	add	x9, x21, #0x1
000000000044c8ec	lsr	x10, x9, #61
000000000044c8f0	cbnz	x10, 0x44c9c4
000000000044c8f4	asr	x10, x8, #2
000000000044c8f8	cmp	x10, x9
000000000044c8fc	csel	x9, x10, x9, hi
000000000044c900	mov	x10, #0x7ffffffffffffff8
000000000044c904	mov	x11, #0x1fffffffffffffff
000000000044c908	cmp	x8, x10
000000000044c90c	csel	x1, x9, x11, lo
000000000044c910	cbz	x1, 0x44c91c
000000000044c914	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP16MassSpecFragmentEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000044c918	b	0x44c920
000000000044c91c	mov	x0, #0x0
000000000044c920	add	x9, x0, x21, lsl #3
000000000044c924	add	x8, x0, x1, lsl #3
000000000044c928	mov	x1, x9
000000000044c92c	str	x22, [x1], #0x8
000000000044c930	ldp	x10, x0, [x20, #0x38]
000000000044c934	cmp	x0, x10
000000000044c938	b.eq	0x44c950
000000000044c93c	ldr	x11, [x0, #-0x8]!
000000000044c940	str	x11, [x9, #-0x8]!
000000000044c944	cmp	x0, x10
000000000044c948	b.ne	0x44c93c
000000000044c94c	ldr	x0, [x19]
000000000044c950	stp	x9, x1, [x20, #0x38]
000000000044c954	str	x8, [x20, #0x48]
000000000044c958	cbz	x0, 0x44c964
000000000044c95c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000044c960	ldr	x1, [x20, #0x40]
000000000044c964	ldr	x0, [x19]
000000000044c968	subs	x8, x1, x0
000000000044c96c	asr	x8, x8, #3
000000000044c970	clz	x8, x8
000000000044c974	mov	w9, #0x7e
000000000044c978	sub	x8, x9, x8, lsl #1
000000000044c97c	cmp	x1, x0
000000000044c980	csel	x3, xzr, x8, eq
000000000044c984	add	x2, sp, #0x78
000000000044c988	mov	w4, #0x1
000000000044c98c	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyER12FragmentLessPP16MassSpecFragmentLb0EEEvT1_S7_T0_NS_15iterator_traitsIS7_E15difference_typeEb
000000000044c990	ldr	x1, [sp, #0xb0]
; ... (truncated 83 instructions)
```

### `FragmentationAnalyzer::OnObjectEnter(ObjectHighlighterBase const&, CDObject*)`

- **符号原名**：`__ZN21FragmentationAnalyzer13OnObjectEnterERK21ObjectHighlighterBaseP8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：333 行

```asm
000000000044f938	sub	sp, sp, #0x120
000000000044f93c	stp	d11, d10, [sp, #0xa0]
000000000044f940	stp	d9, d8, [sp, #0xb0]
000000000044f944	stp	x28, x27, [sp, #0xc0]
000000000044f948	stp	x26, x25, [sp, #0xd0]
000000000044f94c	stp	x24, x23, [sp, #0xe0]
000000000044f950	stp	x22, x21, [sp, #0xf0]
000000000044f954	stp	x20, x19, [sp, #0x100]
000000000044f958	stp	x29, x30, [sp, #0x110]
000000000044f95c	add	x29, sp, #0x110
000000000044f960	mov	x19, x0
000000000044f964	cbz	x2, 0x44fdcc
000000000044f968	mov	x22, x2
000000000044f96c	mov	x20, x1
000000000044f970	adrp	x23, 580 ; 0x693000
000000000044f974	add	x23, x23, #0x818
000000000044f978	adrp	x2, 593 ; 0x6a0000
000000000044f97c	add	x2, x2, #0x230
000000000044f980	mov	x0, x22
000000000044f984	mov	x1, x23
000000000044f988	mov	x3, #0x0
000000000044f98c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000044f990	mov	x21, x0
000000000044f994	adrp	x2, 582 ; 0x695000
000000000044f998	add	x2, x2, #0xa68
000000000044f99c	mov	x0, x22
000000000044f9a0	mov	x1, x23
000000000044f9a4	mov	x3, #0x0
000000000044f9a8	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000044f9ac	mov	x24, x0
000000000044f9b0	adrp	x2, 585 ; 0x698000
000000000044f9b4	add	x2, x2, #0x948
000000000044f9b8	mov	x0, x22
000000000044f9bc	mov	x1, x23
000000000044f9c0	mov	x3, #0x0
000000000044f9c4	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000044f9c8	orr	x8, x24, x0
000000000044f9cc	cbz	x8, 0x44fa38
000000000044f9d0	stp	xzr, xzr, [sp, #0x28]
000000000044f9d4	str	xzr, [sp, #0x38]
000000000044f9d8	ldp	x1, x2, [x19, #0x38]
000000000044f9dc	sub	x8, x2, x1
000000000044f9e0	asr	x3, x8, #3
000000000044f9e4	add	x0, sp, #0x28
000000000044f9e8	bl	__ZNSt3__16vectorIP16MassSpecFragmentNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
000000000044f9ec	ldp	x8, x23, [sp, #0x28]
000000000044f9f0	cmp	x23, x8
000000000044f9f4	b.eq	0x44fbf8
000000000044f9f8	mov	x21, x23
000000000044f9fc	ldr	x24, [x21, #-0x8]!
000000000044fa00	ldrb	w9, [x24, #0x90]
000000000044fa04	cbz	w9, 0x44fa28
000000000044fa08	str	x22, [sp, #0x88]
000000000044fa0c	add	x0, x24, #0x10
000000000044fa10	add	x1, sp, #0x88
000000000044fa14	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000044fa18	add	x8, x24, #0x18
000000000044fa1c	cmp	x8, x0
000000000044fa20	b.ne	0x44fbf0
000000000044fa24	ldr	x8, [sp, #0x28]
000000000044fa28	mov	x23, x21
000000000044fa2c	cmp	x21, x8
000000000044fa30	b.ne	0x44f9fc
000000000044fa34	b	0x44fbf8
000000000044fa38	cbz	x21, 0x44fdcc
000000000044fa3c	ldrb	w8, [x21, #0x12e]
000000000044fa40	cbz	w8, 0x44fdcc
000000000044fa44	mov	x0, x21
000000000044fa48	bl	__ZNK8CDSpline20IsPagesCurrentSplineEv
000000000044fa4c	tbnz	w0, #0x0, 0x44fdcc
000000000044fa50	str	xzr, [x19, #0x68]
000000000044fa54	ldr	x0, [x19, #0x70]
000000000044fa58	ldr	x22, [x0, #0x2b0]
000000000044fa5c	bl	__ZNK4Page7GetPortEv
000000000044fa60	ldr	x8, [x0]
000000000044fa64	ldr	x9, [x8, #0x3a0]
000000000044fa68	add	x8, sp, #0x28
000000000044fa6c	blr	x9
000000000044fa70	ldr	w8, [sp, #0x28]
000000000044fa74	scvtf	d0, w8
000000000044fa78	mov	x0, x22
000000000044fa7c	bl	__ZNK8DocScale17CurToInternXCoordEd
000000000044fa80	fmov	d8, d0
000000000044fa84	ldr	w8, [sp, #0x2c]
000000000044fa88	scvtf	d0, w8
000000000044fa8c	mov	x0, x22
000000000044fa90	bl	__ZNK8DocScale17CurToInternYCoordEd
000000000044fa94	stp	d8, d0, [sp, #0x88]
000000000044fa98	str	xzr, [sp, #0x98]
000000000044fa9c	ldr	x8, [x19, #0x70]
000000000044faa0	add	x1, x8, #0x518
000000000044faa4	add	x8, sp, #0x70
000000000044faa8	mov	x0, x21
000000000044faac	bl	__ZNK8CDSpline16FindCrossedBondsERK11CdSelection
000000000044fab0	ldr	x8, [sp, #0x80]
000000000044fab4	cbz	x8, 0x44fdc0
000000000044fab8	add	x1, sp, #0x88
000000000044fabc	add	x2, sp, #0x70
000000000044fac0	bl	__ZN21FragmentationAnalyzer14GetClosestBondERN2cs15PointTemplate3DIdEER11CDObjectSetI6CDBondE
000000000044fac4	mov	x24, x0
000000000044fac8	cbz	x0, 0x44fdc0
000000000044facc	mov	x0, x24
000000000044fad0	bl	__ZNK8CDObject11GetFragmentEv
000000000044fad4	cbz	x0, 0x44fdc0
000000000044fad8	mov	x0, x24
000000000044fadc	bl	__ZNK8CDObject11GetFragmentEv
000000000044fae0	mov	w1, #0x1
000000000044fae4	bl	__ZN10CDFragment24GetFragmentationAnalyzerEb
000000000044fae8	cbz	x0, 0x44fdc0
000000000044faec	stp	xzr, xzr, [sp, #0x58]
000000000044faf0	str	xzr, [sp, #0x68]
000000000044faf4	ldp	x1, x2, [x0, #0x38]
000000000044faf8	sub	x8, x2, x1
000000000044fafc	asr	x3, x8, #3
000000000044fb00	add	x0, sp, #0x58
000000000044fb04	bl	__ZNSt3__16vectorIP16MassSpecFragmentNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
000000000044fb08	ldp	x25, x8, [sp, #0x58]
000000000044fb0c	cmp	x25, x8
000000000044fb10	b.eq	0x44fdb0
000000000044fb14	mov	x23, #0x0
000000000044fb18	mov	x22, #0x0
000000000044fb1c	cbz	x23, 0x44fb30
000000000044fb20	cbz	x22, 0x44fb80
000000000044fb24	cbz	x23, 0x44fbd4
000000000044fb28	cbz	x22, 0x44fbd4
000000000044fb2c	b	0x44fc58
000000000044fb30	ldr	x26, [x25]
000000000044fb34	ldr	x8, [x24, #0xf0]
000000000044fb38	str	x8, [sp, #0x28]
000000000044fb3c	cbz	x8, 0x44fb20
000000000044fb40	add	x0, x26, #0x10
000000000044fb44	add	x1, sp, #0x28
000000000044fb48	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000044fb4c	add	x8, x26, #0x18
000000000044fb50	cmp	x8, x0
000000000044fb54	b.eq	0x44fb20
000000000044fb58	ldr	x23, [x25]
000000000044fb5c	add	x0, x23, #0x78
000000000044fb60	str	x24, [sp, #0x28]
000000000044fb64	add	x1, sp, #0x28
000000000044fb68	bl	__ZNKSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000044fb6c	add	x8, x23, #0x80
000000000044fb70	cmp	x8, x0
000000000044fb74	b.eq	0x44fbe8
000000000044fb78	ldr	x23, [x25]
000000000044fb7c	b	0x44fb24
000000000044fb80	ldr	x22, [x25]
000000000044fb84	ldr	x8, [x24, #0xf8]
000000000044fb88	str	x8, [sp, #0x28]
000000000044fb8c	cbz	x8, 0x44fbd0
000000000044fb90	add	x0, x22, #0x10
000000000044fb94	add	x1, sp, #0x28
000000000044fb98	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000044fb9c	add	x8, x22, #0x18
000000000044fba0	cmp	x8, x0
000000000044fba4	b.eq	0x44fbd0
000000000044fba8	ldr	x22, [x25]
000000000044fbac	add	x0, x22, #0x78
000000000044fbb0	str	x24, [sp, #0x28]
000000000044fbb4	add	x1, sp, #0x28
000000000044fbb8	bl	__ZNKSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000044fbbc	add	x8, x22, #0x80
000000000044fbc0	cmp	x8, x0
000000000044fbc4	b.eq	0x44fbd0
000000000044fbc8	ldr	x22, [x25]
000000000044fbcc	b	0x44fb24
000000000044fbd0	mov	x22, #0x0
000000000044fbd4	add	x25, x25, #0x8
000000000044fbd8	ldr	x8, [sp, #0x60]
000000000044fbdc	cmp	x25, x8
000000000044fbe0	b.ne	0x44fb1c
000000000044fbe4	b	0x44fc58
000000000044fbe8	mov	x23, #0x0
000000000044fbec	b	0x44fbd4
000000000044fbf0	ldur	x8, [x23, #-0x8]
000000000044fbf4	str	x8, [x19, #0x68]
000000000044fbf8	ldr	x3, [x19, #0x68]
000000000044fbfc	cbz	x3, 0x44fc24
000000000044fc00	mov	x0, x19
000000000044fc04	mov	x1, x20
000000000044fc08	mov	x2, x22
000000000044fc0c	bl	__ZN21FragmentationAnalyzer24HighlightCurrentFragmentERK21ObjectHighlighterBaseP8CDObjectP16MassSpecFragment
000000000044fc10	ldr	x0, [sp, #0x28]
000000000044fc14	cbz	x0, 0x44fdcc
000000000044fc18	str	x0, [sp, #0x30]
000000000044fc1c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000044fc20	b	0x44fdcc
000000000044fc24	ldr	x21, [x19, #0x38]
000000000044fc28	ldr	x8, [x19, #0x40]
000000000044fc2c	cmp	x21, x8
000000000044fc30	b.eq	0x44fc10
000000000044fc34	ldr	x8, [x19, #0x68]
000000000044fc38	cbnz	x8, 0x44fc10
000000000044fc3c	ldr	x3, [x21]
000000000044fc40	mov	x0, x19
000000000044fc44	mov	x1, x20
000000000044fc48	mov	x2, x22
000000000044fc4c	bl	__ZN21FragmentationAnalyzer24HighlightCurrentFragmentERK21ObjectHighlighterBaseP8CDObjectP16MassSpecFragment
000000000044fc50	add	x21, x21, #0x8
000000000044fc54	b	0x44fc28
000000000044fc58	cbz	x23, 0x44fdac
000000000044fc5c	cbz	x22, 0x44fdac
000000000044fc60	ldr	x8, [x21]
000000000044fc64	ldr	x9, [x8, #0x308]
000000000044fc68	add	x8, sp, #0x48
000000000044fc6c	mov	x0, x21
000000000044fc70	blr	x9
000000000044fc74	mov	w8, #0x7f7f
000000000044fc78	str	w8, [sp, #0x54]
000000000044fc7c	add	x0, x23, #0x10
000000000044fc80	add	x8, sp, #0x28
000000000044fc84	mov	w1, #0x0
000000000044fc88	bl	0x574b28 ; symbol stub for: __ZNK11CDObjectSetI8CDObjectE7GetRectEb
000000000044fc8c	ldr	d10, [sp, #0x28]
000000000044fc90	add	x0, x22, #0x10
000000000044fc94	add	x8, sp, #0x28
000000000044fc98	mov	w1, #0x0
000000000044fc9c	bl	0x574b28 ; symbol stub for: __ZNK11CDObjectSetI8CDObjectE7GetRectEb
000000000044fca0	ldr	d11, [sp, #0x28]
000000000044fca4	ldr	d8, [x23, #0xb0]
000000000044fca8	ldr	d9, [x22, #0xb0]
000000000044fcac	fcmp	d8, d9
000000000044fcb0	b.pl	0x44fcc4
000000000044fcb4	add	x0, sp, #0x18
000000000044fcb8	add	x1, sp, #0x48
000000000044fcbc	bl	__ZN7CDColorC1ERKS_
000000000044fcc0	b	0x44fcd0
000000000044fcc4	add	x8, sp, #0x18
000000000044fcc8	add	x0, sp, #0x48
000000000044fccc	bl	__ZNK7CDColor10ComplementEv
000000000044fcd0	ldr	x8, [x20]
000000000044fcd4	ldr	x8, [x8, #0x48]
000000000044fcd8	add	x1, sp, #0x18
000000000044fcdc	mov	x0, x20
000000000044fce0	blr	x8
000000000044fce4	fcvtzs	w21, d10
000000000044fce8	fcvtzs	w24, d11
000000000044fcec	ldrb	w8, [x23, #0x90]
000000000044fcf0	cbnz	w8, 0x44fd30
000000000044fcf4	cmp	w21, w24
000000000044fcf8	mov	w8, #0x3
000000000044fcfc	cinc	w2, w8, ge
000000000044fd00	mov	x0, x23
000000000044fd04	mov	x1, x20
000000000044fd08	bl	__ZN16MassSpecFragment9HighlightERK21ObjectHighlighterBases
000000000044fd0c	ldrb	w8, [x23, #0x90]
000000000044fd10	cmp	w8, #0x1
000000000044fd14	b.eq	0x44fd20
000000000044fd18	mov	w8, #0x1
000000000044fd1c	strb	w8, [x23, #0x90]
; ... (truncated 83 instructions)
```

### `FragmentationAnalyzer::GenerateFragments(CDSet<MassSpecFragment, TransparentLess<MassSpecFragment>>, CDObjectSet<CDBond>, std::__1::vector<MassSpecFragment*, std::__1::allocator<MassSpecFragment*>>&)`

- **符号原名**：`__ZN21FragmentationAnalyzer17GenerateFragmentsE5CDSetI16MassSpecFragment15TransparentLessIS1_EE11CDObjectSetI6CDBondERNSt3__16vectorIPS1_NS8_9allocatorISA_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：277 行

```asm
000000000044b864	sub	sp, sp, #0x1b0
000000000044b868	stp	x28, x27, [sp, #0x150]
000000000044b86c	stp	x26, x25, [sp, #0x160]
000000000044b870	stp	x24, x23, [sp, #0x170]
000000000044b874	stp	x22, x21, [sp, #0x180]
000000000044b878	stp	x20, x19, [sp, #0x190]
000000000044b87c	stp	x29, x30, [sp, #0x1a0]
000000000044b880	add	x29, sp, #0x1a0
000000000044b884	stp	x3, x0, [sp, #0x18]
000000000044b888	mov	x20, x2
000000000044b88c	mov	x22, x1
000000000044b890	ldr	x8, [x0, #0x70]
000000000044b894	ldr	x1, [x8, #0x8]
000000000044b898	sub	x0, x29, #0x70
000000000044b89c	bl	__ZN12UndoDisablerC1EP12DocumentBase
000000000044b8a0	sub	x0, x29, #0x88
000000000044b8a4	mov	x1, x22
000000000044b8a8	bl	__ZNSt3__13setIP16MassSpecFragment15TransparentLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000044b8ac	ldur	x8, [x29, #-0x78]
000000000044b8b0	cbz	x8, 0x44bbb0
000000000044b8b4	sub	x8, x29, #0xa0
000000000044b8b8	add	x25, x8, #0x8
000000000044b8bc	sub	x8, x29, #0xb8
000000000044b8c0	add	x9, x8, #0x8
000000000044b8c4	add	x8, sp, #0xd0
000000000044b8c8	add	x8, x8, #0x8
000000000044b8cc	stp	x8, x9, [sp, #0x8]
000000000044b8d0	add	x8, sp, #0xb8
000000000044b8d4	add	x28, x8, #0x8
000000000044b8d8	add	x8, sp, #0xa0
000000000044b8dc	add	x19, x8, #0x8
000000000044b8e0	add	x8, sp, #0x70
000000000044b8e4	add	x21, x8, #0x8
000000000044b8e8	sub	x8, x29, #0x88
000000000044b8ec	add	x26, x8, #0x8
000000000044b8f0	stp	xzr, xzr, [x25]
000000000044b8f4	stur	x25, [x29, #-0xa0]
000000000044b8f8	ldr	x8, [sp, #0x10]
000000000044b8fc	stp	xzr, xzr, [x8]
000000000044b900	stur	x8, [x29, #-0xb8]
000000000044b904	ldr	x8, [sp, #0x8]
000000000044b908	stp	xzr, xzr, [x8]
000000000044b90c	str	x8, [sp, #0xd0]
000000000044b910	stp	xzr, xzr, [x28]
000000000044b914	str	x28, [sp, #0xb8]
000000000044b918	ldur	x8, [x29, #-0x88]
000000000044b91c	ldr	x8, [x8, #0x20]
000000000044b920	str	x8, [sp, #0xa0]
000000000044b924	sub	x0, x29, #0xb8
000000000044b928	add	x1, sp, #0xa0
000000000044b92c	add	x2, sp, #0xa0
000000000044b930	bl	__ZNSt3__16__treeIP16MassSpecFragment15TransparentLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000044b934	stp	xzr, xzr, [x19]
000000000044b938	str	x19, [sp, #0xa0]
000000000044b93c	ldur	x8, [x29, #-0xa8]
000000000044b940	cbz	x8, 0x44bb1c
000000000044b944	ldur	x8, [x29, #-0xb8]
000000000044b948	ldr	x22, [x8, #0x20]
000000000044b94c	add	x23, x22, #0x78
000000000044b950	add	x0, sp, #0x88
000000000044b954	mov	x1, x23
000000000044b958	bl	__ZNSt3__13setIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000044b95c	add	x1, x22, #0x48
000000000044b960	add	x0, sp, #0x70
000000000044b964	bl	__ZNSt3__13setIP16MassSpecFragment15TransparentLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000044b968	ldr	x27, [sp, #0x70]
000000000044b96c	cmp	x27, x21
000000000044b970	b.eq	0x44bac0
000000000044b974	ldr	x24, [x27, #0x20]
000000000044b978	add	x0, sp, #0x58
000000000044b97c	mov	x1, x23
000000000044b980	bl	__ZNSt3__13setIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000044b984	add	x1, x24, #0x78
000000000044b988	add	x0, sp, #0x58
000000000044b98c	bl	__ZN5CDSetI6CDBond16CDInstanceIDLessIS0_EE12IntersectionERKS3_
000000000044b990	add	x1, sp, #0x58
000000000044b994	mov	x0, x20
000000000044b998	bl	__ZNK5CDSetI6CDBond16CDInstanceIDLessIS0_EE10IntersectsERKS3_
000000000044b99c	tbz	w0, #0x0, 0x44b9e8
000000000044b9a0	ldr	x1, [sp, #0x60]
000000000044b9a4	add	x0, sp, #0x58
000000000044b9a8	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044b9ac	ldr	x9, [x27, #0x8]
000000000044b9b0	cbz	x9, 0x44b9c4
000000000044b9b4	mov	x8, x9
000000000044b9b8	ldr	x9, [x9]
000000000044b9bc	cbnz	x9, 0x44b9b4
000000000044b9c0	b	0x44b9d8
000000000044b9c4	ldr	x8, [x27, #0x10]
000000000044b9c8	ldr	x9, [x8]
000000000044b9cc	cmp	x9, x27
000000000044b9d0	mov	x27, x8
000000000044b9d4	b.ne	0x44b9c4
000000000044b9d8	mov	x27, x8
000000000044b9dc	cmp	x8, x21
000000000044b9e0	b.ne	0x44b974
000000000044b9e4	b	0x44bac0
000000000044b9e8	stur	x24, [x29, #-0x60]
000000000044b9ec	add	x0, sp, #0xa0
000000000044b9f0	sub	x1, x29, #0x60
000000000044b9f4	sub	x2, x29, #0x60
000000000044b9f8	bl	__ZNSt3__16__treeIP16MassSpecFragment15TransparentLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000044b9fc	cbz	x24, 0x44ba4c
000000000044ba00	ldur	x12, [x29, #-0x98]
000000000044ba04	cbz	x12, 0x44ba4c
000000000044ba08	mov	x11, x25
000000000044ba0c	mov	x8, x12
000000000044ba10	mov	x9, x11
000000000044ba14	ldr	x10, [x12, #0x20]
000000000044ba18	add	x11, x12, #0x8
000000000044ba1c	cmp	x10, x24
000000000044ba20	csel	x12, x11, x12, lo
000000000044ba24	csel	x11, x9, x8, lo
000000000044ba28	ldr	x12, [x12]
000000000044ba2c	cbnz	x12, 0x44ba0c
000000000044ba30	cmp	x11, x25
000000000044ba34	b.eq	0x44ba4c
000000000044ba38	cmp	x10, x24
000000000044ba3c	csel	x8, x9, x8, lo
000000000044ba40	ldr	x8, [x8, #0x20]
000000000044ba44	cmp	x8, x24
000000000044ba48	b.ls	0x44ba60
000000000044ba4c	stur	x24, [x29, #-0x60]
000000000044ba50	sub	x0, x29, #0xb8
000000000044ba54	sub	x1, x29, #0x60
000000000044ba58	sub	x2, x29, #0x60
000000000044ba5c	bl	__ZNSt3__16__treeIP16MassSpecFragment15TransparentLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000044ba60	cbz	x24, 0x44b9a0
000000000044ba64	ldur	x12, [x29, #-0x80]
000000000044ba68	cbz	x12, 0x44b9a0
000000000044ba6c	mov	x11, x26
000000000044ba70	mov	x8, x12
000000000044ba74	mov	x9, x11
000000000044ba78	ldr	x10, [x12, #0x20]
000000000044ba7c	add	x11, x12, #0x8
000000000044ba80	cmp	x10, x24
000000000044ba84	csel	x12, x11, x12, lo
000000000044ba88	csel	x11, x9, x8, lo
000000000044ba8c	ldr	x12, [x12]
000000000044ba90	cbnz	x12, 0x44ba70
000000000044ba94	cmp	x11, x26
000000000044ba98	b.eq	0x44b9a0
000000000044ba9c	cmp	x10, x24
000000000044baa0	csel	x8, x9, x8, lo
000000000044baa4	ldr	x8, [x8, #0x20]
000000000044baa8	cmp	x8, x24
000000000044baac	b.hi	0x44b9a0
000000000044bab0	sub	x0, x29, #0x88
000000000044bab4	mov	x1, x24
000000000044bab8	bl	__ZN5CDSetI16MassSpecFragment15TransparentLessIS0_EE6removeEPS0_
000000000044babc	b	0x44b9a0
000000000044bac0	str	x22, [sp, #0x58]
000000000044bac4	add	x0, sp, #0xa0
000000000044bac8	add	x1, sp, #0x58
000000000044bacc	add	x2, sp, #0x58
000000000044bad0	bl	__ZNSt3__16__treeIP16MassSpecFragment15TransparentLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000044bad4	sub	x0, x29, #0xb8
000000000044bad8	mov	x1, x22
000000000044badc	bl	__ZN5CDSetI16MassSpecFragment15TransparentLessIS0_EE6removeEPS0_
000000000044bae0	str	x22, [sp, #0x58]
000000000044bae4	sub	x0, x29, #0xa0
000000000044bae8	add	x1, sp, #0x58
000000000044baec	add	x2, sp, #0x58
000000000044baf0	bl	__ZNSt3__16__treeIP16MassSpecFragment15TransparentLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000044baf4	sub	x0, x29, #0x88
000000000044baf8	mov	x1, x22
000000000044bafc	bl	__ZN5CDSetI16MassSpecFragment15TransparentLessIS0_EE6removeEPS0_
000000000044bb00	ldr	x1, [sp, #0x78]
000000000044bb04	add	x0, sp, #0x70
000000000044bb08	bl	__ZNSt3__16__treeIP16MassSpecFragment15TransparentLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044bb0c	ldr	x1, [sp, #0x90]
000000000044bb10	add	x0, sp, #0x88
000000000044bb14	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044bb18	b	0x44b93c
000000000044bb1c	add	x0, sp, #0x40
000000000044bb20	mov	x1, x20
000000000044bb24	bl	__ZNSt3__13setIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000044bb28	add	x0, sp, #0x28
000000000044bb2c	add	x1, sp, #0xa0
000000000044bb30	bl	__ZNSt3__13setIP16MassSpecFragment15TransparentLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000044bb34	add	x2, sp, #0x28
000000000044bb38	ldr	x0, [sp, #0x20]
000000000044bb3c	bl	__ZN21FragmentationAnalyzer13FuseFragmentsE11CDObjectSetI6CDBondE5CDSetI16MassSpecFragment15TransparentLessIS4_EE
000000000044bb40	mov	x22, x0
000000000044bb44	ldr	x1, [sp, #0x30]
000000000044bb48	add	x0, sp, #0x28
000000000044bb4c	bl	__ZNSt3__16__treeIP16MassSpecFragment15TransparentLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044bb50	ldr	x1, [sp, #0x48]
000000000044bb54	add	x0, sp, #0x40
000000000044bb58	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044bb5c	ldr	x1, [sp, #0x18]
000000000044bb60	mov	x2, x22
000000000044bb64	mov	w3, #0x1
000000000044bb68	bl	__ZN21FragmentationAnalyzer11AddFragmentERNSt3__16vectorIP16MassSpecFragmentNS0_9allocatorIS3_EEEES3_b
000000000044bb6c	ldr	x1, [sp, #0xa8]
000000000044bb70	add	x0, sp, #0xa0
000000000044bb74	bl	__ZNSt3__16__treeIP16MassSpecFragment15TransparentLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044bb78	ldr	x1, [sp, #0xc0]
000000000044bb7c	add	x0, sp, #0xb8
000000000044bb80	bl	__ZNSt3__16__treeIP17FragmentationLineNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044bb84	ldr	x1, [sp, #0xd8]
000000000044bb88	add	x0, sp, #0xd0
000000000044bb8c	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044bb90	ldur	x1, [x29, #-0xb0]
000000000044bb94	sub	x0, x29, #0xb8
000000000044bb98	bl	__ZNSt3__16__treeIP16MassSpecFragment15TransparentLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044bb9c	ldur	x1, [x29, #-0x98]
000000000044bba0	sub	x0, x29, #0xa0
000000000044bba4	bl	__ZNSt3__16__treeIP16MassSpecFragment15TransparentLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044bba8	ldur	x8, [x29, #-0x78]
000000000044bbac	cbnz	x8, 0x44b8f0
000000000044bbb0	ldur	x1, [x29, #-0x80]
000000000044bbb4	sub	x0, x29, #0x88
000000000044bbb8	bl	__ZNSt3__16__treeIP16MassSpecFragment15TransparentLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044bbbc	sub	x0, x29, #0x70
000000000044bbc0	bl	__ZN12UndoDisablerD1Ev
000000000044bbc4	ldp	x29, x30, [sp, #0x1a0]
000000000044bbc8	ldp	x20, x19, [sp, #0x190]
000000000044bbcc	ldp	x22, x21, [sp, #0x180]
000000000044bbd0	ldp	x24, x23, [sp, #0x170]
000000000044bbd4	ldp	x26, x25, [sp, #0x160]
000000000044bbd8	ldp	x28, x27, [sp, #0x150]
000000000044bbdc	add	sp, sp, #0x1b0
000000000044bbe0	ret
000000000044bbe4	mov	x19, x0
000000000044bbe8	b	0x44bca8
000000000044bbec	mov	x19, x0
000000000044bbf0	ldr	x1, [sp, #0x30]
000000000044bbf4	add	x0, sp, #0x28
000000000044bbf8	bl	__ZNSt3__16__treeIP16MassSpecFragment15TransparentLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044bbfc	b	0x44bc04
000000000044bc00	mov	x19, x0
000000000044bc04	ldr	x1, [sp, #0x48]
000000000044bc08	add	x0, sp, #0x40
000000000044bc0c	b	0x44bc5c
000000000044bc10	mov	x19, x0
000000000044bc14	b	0x44bc6c
000000000044bc18	b	0x44bc24
000000000044bc1c	mov	x19, x0
000000000044bc20	b	0x44bc54
000000000044bc24	mov	x19, x0
000000000044bc28	b	0x44bc60
000000000044bc2c	b	0x44bc30
000000000044bc30	mov	x19, x0
000000000044bc34	b	0x44bc48
000000000044bc38	mov	x19, x0
000000000044bc3c	ldr	x1, [sp, #0x60]
000000000044bc40	add	x0, sp, #0x58
000000000044bc44	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044bc48	ldr	x1, [sp, #0x78]
; ... (truncated 27 instructions)
```

### `FragmentationAnalyzer::FuseFragments(CDObjectSet<CDBond>, CDSet<MassSpecFragment, TransparentLess<MassSpecFragment>>)`

- **符号原名**：`__ZN21FragmentationAnalyzer13FuseFragmentsE11CDObjectSetI6CDBondE5CDSetI16MassSpecFragment15TransparentLessIS4_EE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：270 行

```asm
000000000044db3c	sub	sp, sp, #0x160
000000000044db40	stp	x24, x23, [sp, #0x120]
000000000044db44	stp	x22, x21, [sp, #0x130]
000000000044db48	stp	x20, x19, [sp, #0x140]
000000000044db4c	stp	x29, x30, [sp, #0x150]
000000000044db50	add	x29, sp, #0x150
000000000044db54	mov	x19, x2
000000000044db58	ldr	x8, [x0, #0x70]
000000000044db5c	ldr	x1, [x8, #0x8]
000000000044db60	sub	x0, x29, #0x48
000000000044db64	bl	__ZN12UndoDisablerC1EP12DocumentBase
000000000044db68	ldr	x8, [x19, #0x10]
000000000044db6c	cbz	x8, 0x44db88
000000000044db70	ldr	x23, [x19]
000000000044db74	ldr	x21, [x23, #0x20]
000000000044db78	cmp	x8, #0x1
000000000044db7c	b.ne	0x44db90
000000000044db80	mov	x19, x21
000000000044db84	b	0x44de78
000000000044db88	mov	x19, #0x0
000000000044db8c	b	0x44de78
000000000044db90	sub	x8, x29, #0x60
000000000044db94	stp	xzr, xzr, [x29, #-0x58]
000000000044db98	add	x20, x8, #0x8
000000000044db9c	stp	xzr, x20, [x29, #-0x68]
000000000044dba0	sub	x8, x29, #0x78
000000000044dba4	add	x22, x8, #0x8
000000000044dba8	stp	x22, xzr, [x29, #-0x78]
000000000044dbac	sub	x8, x29, #0x90
000000000044dbb0	add	x8, x8, #0x8
000000000044dbb4	stp	xzr, xzr, [x29, #-0x88]
000000000044dbb8	stur	x8, [x29, #-0x90]
000000000044dbbc	add	x8, sp, #0xa8
000000000044dbc0	add	x8, x8, #0x8
000000000044dbc4	stp	xzr, xzr, [sp, #0xb0]
000000000044dbc8	stp	xzr, x8, [sp, #0xa0]
000000000044dbcc	add	x8, sp, #0x90
000000000044dbd0	add	x8, x8, #0x8
000000000044dbd4	add	x19, x19, #0x8
000000000044dbd8	stp	x8, xzr, [sp, #0x90]
000000000044dbdc	cmp	x23, x19
000000000044dbe0	b.eq	0x44dd3c
000000000044dbe4	ldr	x8, [x23, #0x20]
000000000044dbe8	add	x1, x8, #0x10
000000000044dbec	sub	x0, x29, #0x60
000000000044dbf0	bl	0x57367c ; symbol stub for: __ZN11CDObjectSetI8CDObjectE5UnionERKS1_
000000000044dbf4	ldr	x8, [x23, #0x20]
000000000044dbf8	add	x1, x8, #0x78
000000000044dbfc	sub	x0, x29, #0x78
000000000044dc00	bl	__ZN5CDSetI6CDBond16CDInstanceIDLessIS0_EE5UnionERKS3_
000000000044dc04	ldr	x8, [x23, #0x20]
000000000044dc08	add	x1, x8, #0x30
000000000044dc0c	add	x0, sp, #0x90
000000000044dc10	bl	__ZN5CDSetI16MassSpecFragment15TransparentLessIS0_EE5UnionERKS3_
000000000044dc14	ldr	x8, [x23, #0x20]
000000000044dc18	add	x1, x8, #0x48
000000000044dc1c	add	x0, sp, #0xa8
000000000044dc20	bl	__ZN5CDSetI16MassSpecFragment15TransparentLessIS0_EE5UnionERKS3_
000000000044dc24	ldr	x8, [x23, #0x20]
000000000044dc28	add	x1, x8, #0x60
000000000044dc2c	sub	x0, x29, #0x90
000000000044dc30	bl	__ZN5CDSetI17FragmentationLine15TransparentLessIS0_EE5UnionERKS3_
000000000044dc34	ldr	x9, [x23, #0x8]
000000000044dc38	cbz	x9, 0x44dc4c
000000000044dc3c	mov	x8, x9
000000000044dc40	ldr	x9, [x9]
000000000044dc44	cbnz	x9, 0x44dc3c
000000000044dc48	b	0x44dc60
000000000044dc4c	ldr	x8, [x23, #0x10]
000000000044dc50	ldr	x9, [x8]
000000000044dc54	cmp	x9, x23
000000000044dc58	mov	x23, x8
000000000044dc5c	b.ne	0x44dc4c
000000000044dc60	mov	x23, x8
000000000044dc64	cmp	x8, x19
000000000044dc68	b.ne	0x44dbe4
000000000044dc6c	ldur	x19, [x29, #-0x78]
000000000044dc70	add	x8, sp, #0x78
000000000044dc74	add	x8, x8, #0x8
000000000044dc78	stp	xzr, xzr, [sp, #0x80]
000000000044dc7c	str	x8, [sp, #0x78]
000000000044dc80	cmp	x19, x22
000000000044dc84	b.eq	0x44dd4c
000000000044dc88	ldr	x8, [x19, #0x20]
000000000044dc8c	ldr	x8, [x8, #0xf0]
000000000044dc90	stur	x8, [x29, #-0x38]
000000000044dc94	cbz	x8, 0x44dd00
000000000044dc98	sub	x0, x29, #0x60
000000000044dc9c	sub	x1, x29, #0x38
000000000044dca0	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000044dca4	cmp	x20, x0
000000000044dca8	b.eq	0x44dd00
000000000044dcac	ldr	x8, [x19, #0x20]
000000000044dcb0	ldr	x8, [x8, #0xf8]
000000000044dcb4	stur	x8, [x29, #-0x38]
000000000044dcb8	cbz	x8, 0x44dd00
000000000044dcbc	sub	x0, x29, #0x60
000000000044dcc0	sub	x1, x29, #0x38
000000000044dcc4	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000044dcc8	cmp	x20, x0
000000000044dccc	b.eq	0x44dd00
000000000044dcd0	ldr	x8, [x19, #0x20]
000000000044dcd4	stur	x8, [x29, #-0x38]
000000000044dcd8	sub	x0, x29, #0x60
000000000044dcdc	sub	x1, x29, #0x38
000000000044dce0	sub	x2, x29, #0x38
000000000044dce4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000044dce8	ldr	x8, [x19, #0x20]
000000000044dcec	stur	x8, [x29, #-0x38]
000000000044dcf0	add	x0, sp, #0x78
000000000044dcf4	sub	x1, x29, #0x38
000000000044dcf8	sub	x2, x29, #0x38
000000000044dcfc	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000044dd00	ldr	x9, [x19, #0x8]
000000000044dd04	cbz	x9, 0x44dd18
000000000044dd08	mov	x8, x9
000000000044dd0c	ldr	x9, [x9]
000000000044dd10	cbnz	x9, 0x44dd08
000000000044dd14	b	0x44dd2c
000000000044dd18	ldr	x8, [x19, #0x10]
000000000044dd1c	ldr	x9, [x8]
000000000044dd20	cmp	x9, x19
000000000044dd24	mov	x19, x8
000000000044dd28	b.ne	0x44dd18
000000000044dd2c	mov	x19, x8
000000000044dd30	cmp	x8, x22
000000000044dd34	b.ne	0x44dc88
000000000044dd38	b	0x44dd4c
000000000044dd3c	add	x8, sp, #0x78
000000000044dd40	stp	xzr, xzr, [sp, #0x80]
000000000044dd44	add	x8, x8, #0x8
000000000044dd48	str	x8, [sp, #0x78]
000000000044dd4c	sub	x0, x29, #0x78
000000000044dd50	add	x1, sp, #0x78
000000000044dd54	bl	__ZN5CDSetI6CDBond16CDInstanceIDLessIS0_EE8SubtractERKS3_
000000000044dd58	mov	w0, #0x108
000000000044dd5c	bl	0x5759bc ; symbol stub for: __Znwm
000000000044dd60	mov	x19, x0
000000000044dd64	ldr	x20, [x21, #0x98]
000000000044dd68	add	x0, sp, #0x60
000000000044dd6c	sub	x1, x29, #0x90
000000000044dd70	bl	__ZNSt3__13setIP17FragmentationLine15TransparentLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000044dd74	add	x0, sp, #0x48
000000000044dd78	sub	x1, x29, #0x60
000000000044dd7c	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000044dd80	add	x0, sp, #0x30
000000000044dd84	sub	x1, x29, #0x78
000000000044dd88	bl	__ZNSt3__13setIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000044dd8c	ldr	x5, [x21, #0xa0]
000000000044dd90	add	x2, sp, #0x60
000000000044dd94	add	x3, sp, #0x48
000000000044dd98	add	x4, sp, #0x30
000000000044dd9c	mov	x0, x19
000000000044dda0	mov	x1, x20
000000000044dda4	bl	__ZN16MassSpecFragmentC2EP4Page5CDSetI17FragmentationLine15TransparentLessIS3_EE11CDObjectSetI8CDObjectES7_I6CDBondEPK21FragmentationAnalyzer
000000000044dda8	ldr	x1, [sp, #0x38]
000000000044ddac	add	x0, sp, #0x30
000000000044ddb0	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044ddb4	ldr	x1, [sp, #0x50]
000000000044ddb8	add	x0, sp, #0x48
000000000044ddbc	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044ddc0	ldr	x1, [sp, #0x68]
000000000044ddc4	add	x0, sp, #0x60
000000000044ddc8	bl	__ZNSt3__16__treeIP17FragmentationLine15TransparentLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044ddcc	add	x0, sp, #0xa8
000000000044ddd0	add	x1, sp, #0x90
000000000044ddd4	bl	__ZN5CDSetI16MassSpecFragment15TransparentLessIS0_EE8SubtractERKS3_
000000000044ddd8	add	x20, sp, #0x18
000000000044dddc	add	x0, sp, #0x18
000000000044dde0	add	x1, sp, #0xa8
000000000044dde4	bl	__ZNSt3__13setIP16MassSpecFragment15TransparentLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000044dde8	add	x0, x19, #0x48
000000000044ddec	ldr	x1, [sp, #0x18]
000000000044ddf0	add	x2, x20, #0x8
000000000044ddf4	bl	__ZNSt3__16__treeIP16MassSpecFragment15TransparentLessIS1_ENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
000000000044ddf8	ldr	x1, [sp, #0x20]
000000000044ddfc	add	x0, sp, #0x18
000000000044de00	bl	__ZNSt3__16__treeIP16MassSpecFragment15TransparentLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044de04	mov	x20, sp
000000000044de08	mov	x0, sp
000000000044de0c	add	x1, sp, #0x90
000000000044de10	bl	__ZNSt3__13setIP16MassSpecFragment15TransparentLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000044de14	add	x0, x19, #0x30
000000000044de18	ldr	x1, [sp]
000000000044de1c	add	x2, x20, #0x8
000000000044de20	bl	__ZNSt3__16__treeIP16MassSpecFragment15TransparentLessIS1_ENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
000000000044de24	ldr	x1, [sp, #0x8]
000000000044de28	mov	x0, sp
000000000044de2c	bl	__ZNSt3__16__treeIP16MassSpecFragment15TransparentLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044de30	ldr	x1, [sp, #0x80]
000000000044de34	add	x0, sp, #0x78
000000000044de38	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044de3c	ldr	x1, [sp, #0x98]
000000000044de40	add	x0, sp, #0x90
000000000044de44	bl	__ZNSt3__16__treeIP16MassSpecFragment15TransparentLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044de48	ldr	x1, [sp, #0xb0]
000000000044de4c	add	x0, sp, #0xa8
000000000044de50	bl	__ZNSt3__16__treeIP16MassSpecFragment15TransparentLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044de54	ldur	x1, [x29, #-0x88]
000000000044de58	sub	x0, x29, #0x90
000000000044de5c	bl	__ZNSt3__16__treeIP17FragmentationLine15TransparentLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044de60	ldur	x1, [x29, #-0x70]
000000000044de64	sub	x0, x29, #0x78
000000000044de68	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044de6c	ldur	x1, [x29, #-0x58]
000000000044de70	sub	x0, x29, #0x60
000000000044de74	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044de78	sub	x0, x29, #0x48
000000000044de7c	bl	__ZN12UndoDisablerD1Ev
000000000044de80	mov	x0, x19
000000000044de84	ldp	x29, x30, [sp, #0x150]
000000000044de88	ldp	x20, x19, [sp, #0x140]
000000000044de8c	ldp	x22, x21, [sp, #0x130]
000000000044de90	ldp	x24, x23, [sp, #0x120]
000000000044de94	add	sp, sp, #0x160
000000000044de98	ret
000000000044de9c	mov	x20, x0
000000000044dea0	ldr	x1, [sp, #0x8]
000000000044dea4	mov	x0, sp
000000000044dea8	b	0x44deb8
000000000044deac	mov	x20, x0
000000000044deb0	ldr	x1, [sp, #0x20]
000000000044deb4	add	x0, sp, #0x18
000000000044deb8	bl	__ZNSt3__16__treeIP16MassSpecFragment15TransparentLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044debc	b	0x44df14
000000000044dec0	mov	x20, x0
000000000044dec4	ldr	x1, [sp, #0x38]
000000000044dec8	add	x0, sp, #0x30
000000000044decc	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044ded0	b	0x44ded8
000000000044ded4	mov	x20, x0
000000000044ded8	ldr	x1, [sp, #0x50]
000000000044dedc	add	x0, sp, #0x48
000000000044dee0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044dee4	b	0x44deec
000000000044dee8	mov	x20, x0
000000000044deec	ldr	x1, [sp, #0x68]
000000000044def0	add	x0, sp, #0x60
000000000044def4	bl	__ZNSt3__16__treeIP17FragmentationLine15TransparentLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044def8	b	0x44df00
000000000044defc	mov	x20, x0
000000000044df00	mov	x0, x19
000000000044df04	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000044df08	b	0x44df14
000000000044df0c	b	0x44df10
000000000044df10	mov	x20, x0
000000000044df14	ldr	x1, [sp, #0x80]
000000000044df18	add	x0, sp, #0x78
000000000044df1c	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044df20	b	0x44df28
; ... (truncated 20 instructions)
```

### `FragmentationAnalyzer::Init(CDFragment*, CdSelection const*, FragmentationAnalyzerType, bool)`

- **符号原名**：`__ZN21FragmentationAnalyzer4InitEP10CDFragmentPK11CdSelection25FragmentationAnalyzerTypeb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：218 行

```asm
000000000044d690	stp	x28, x27, [sp, #-0x60]!
000000000044d694	stp	x26, x25, [sp, #0x10]
000000000044d698	stp	x24, x23, [sp, #0x20]
000000000044d69c	stp	x22, x21, [sp, #0x30]
000000000044d6a0	stp	x20, x19, [sp, #0x40]
000000000044d6a4	stp	x29, x30, [sp, #0x50]
000000000044d6a8	add	x29, sp, #0x50
000000000044d6ac	sub	sp, sp, #0x2c0
000000000044d6b0	mov	x20, x2
000000000044d6b4	mov	x19, x0
000000000044d6b8	str	xzr, [x0, #0x68]
000000000044d6bc	str	x1, [x0, #0x78]
000000000044d6c0	cbz	x1, 0x44d6cc
000000000044d6c4	ldr	x8, [x1, #0x70]
000000000044d6c8	b	0x44d6d0
000000000044d6cc	mov	x8, #0x0
000000000044d6d0	mov	x21, x19
000000000044d6d4	ldr	x1, [x21, #0x10]!
000000000044d6d8	str	x8, [x21, #0x60]
000000000044d6dc	str	w3, [x21, #0x70]
000000000044d6e0	str	xzr, [x21, #0x78]
000000000044d6e4	str	wzr, [x21, #0x80]
000000000044d6e8	strb	w4, [x21, #0x84]
000000000044d6ec	sub	x0, x21, #0x8
000000000044d6f0	str	x0, [sp, #0x8]
000000000044d6f4	bl	__ZNSt3__16__treeIP17FragmentationLine15TransparentLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044d6f8	stp	x21, xzr, [x21, #-0x8]
000000000044d6fc	str	xzr, [x21, #0x8]
000000000044d700	ldr	x8, [x21, #0x68]
000000000044d704	cbz	x8, 0x44d950
000000000044d708	sub	x9, x29, #0x70
000000000044d70c	stp	xzr, xzr, [x29, #-0x68]
000000000044d710	add	x27, x9, #0x8
000000000044d714	stur	x27, [x29, #-0x70]
000000000044d718	cbz	x20, 0x44d780
000000000044d71c	ldr	x8, [x20]
000000000044d720	ldr	x8, [x8, #0x10]
000000000044d724	mov	x0, x20
000000000044d728	blr	x8
000000000044d72c	mov	x2, x0
000000000044d730	add	x22, x19, #0x20
000000000044d734	cmp	x22, x0
000000000044d738	b.eq	0x44d748
000000000044d73c	ldr	x1, [x2], #0x8
000000000044d740	mov	x0, x22
000000000044d744	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
000000000044d748	ldr	x8, [x19, #0x78]
000000000044d74c	add	x1, x8, #0xf0
000000000044d750	mov	x0, x22
000000000044d754	bl	0x573670 ; symbol stub for: __ZN11CDObjectSetI8CDObjectE12IntersectionERKS1_
000000000044d758	mov	x0, x20
000000000044d75c	bl	__ZNK11CdSelection20RefreshCachedSplinesEv
000000000044d760	ldr	x2, [x20, #0x50]
000000000044d764	sub	x8, x29, #0x70
000000000044d768	cmp	x8, x2
000000000044d76c	b.eq	0x44d7ac
000000000044d770	ldr	x1, [x2], #0x8
000000000044d774	sub	x0, x29, #0x70
000000000044d778	bl	__ZNSt3__16__treeIP8CDSpline16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
000000000044d77c	b	0x44d7ac
000000000044d780	add	x9, x8, #0xf0
000000000044d784	add	x0, x19, #0x20
000000000044d788	cmp	x0, x9
000000000044d78c	b.eq	0x44d7a0
000000000044d790	ldr	x1, [x8, #0xf0]
000000000044d794	add	x2, x8, #0xf8
000000000044d798	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
000000000044d79c	ldr	x8, [x19, #0x78]
000000000044d7a0	add	x1, x8, #0xf0
000000000044d7a4	sub	x0, x29, #0x70
000000000044d7a8	bl	__ZN11CDObjectSetI8CDSplineE5UnionERKS_I8CDObjectE
000000000044d7ac	ldur	x21, [x29, #-0x70]
000000000044d7b0	cmp	x21, x27
000000000044d7b4	b.eq	0x44d924
000000000044d7b8	sub	x8, x29, #0x88
000000000044d7bc	add	x28, x8, #0x8
000000000044d7c0	add	x8, sp, #0x30
000000000044d7c4	add	x22, x8, #0x8
000000000044d7c8	add	x9, x19, #0x20
000000000044d7cc	str	x9, [sp, #0x10]
000000000044d7d0	add	x9, sp, #0x18
000000000044d7d4	add	x24, x9, #0x8
000000000044d7d8	add	x25, x8, #0x238
000000000044d7dc	adrp	x8, 562 ; 0x67f000
000000000044d7e0	add	x8, x8, #0x120
000000000044d7e4	add	x23, x8, #0x10
000000000044d7e8	ldr	x0, [x21, #0x20]
000000000044d7ec	ldrb	w8, [x0, #0x12e]
000000000044d7f0	cbz	w8, 0x44d8ec
000000000044d7f4	stp	xzr, xzr, [x28]
000000000044d7f8	stur	x28, [x29, #-0x88]
000000000044d7fc	cbz	x20, 0x44d82c
000000000044d800	add	x8, sp, #0x30
000000000044d804	mov	x1, x20
000000000044d808	bl	__ZNK8CDSpline16FindCrossedBondsERK11CdSelection
000000000044d80c	ldr	x1, [sp, #0x30]
000000000044d810	sub	x0, x29, #0x88
000000000044d814	mov	x2, x22
000000000044d818	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
000000000044d81c	ldr	x1, [sp, #0x38]
000000000044d820	add	x0, sp, #0x30
000000000044d824	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044d828	b	0x44d884
000000000044d82c	ldr	x1, [x19, #0x70]
000000000044d830	add	x0, sp, #0x30
000000000044d834	ldr	x2, [sp, #0x10]
000000000044d838	mov	w3, #0x0
000000000044d83c	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
000000000044d840	ldr	x0, [x21, #0x20]
000000000044d844	add	x8, sp, #0x18
000000000044d848	add	x1, sp, #0x30
000000000044d84c	bl	__ZNK8CDSpline16FindCrossedBondsERK11CdSelection
000000000044d850	ldr	x1, [sp, #0x18]
000000000044d854	sub	x0, x29, #0x88
000000000044d858	mov	x2, x24
000000000044d85c	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
000000000044d860	ldr	x1, [sp, #0x20]
000000000044d864	add	x0, sp, #0x18
000000000044d868	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044d86c	str	x23, [sp, #0x30]
000000000044d870	ldr	x1, [sp, #0x270]
000000000044d874	mov	x0, x25
000000000044d878	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044d87c	add	x0, sp, #0x30
000000000044d880	bl	__ZN11CdSelectionD2Ev
000000000044d884	ldur	x8, [x29, #-0x78]
000000000044d888	cbz	x8, 0x44d8e0
000000000044d88c	ldur	x8, [x29, #-0x88]
000000000044d890	ldr	x0, [x8, #0x20]
000000000044d894	bl	__ZNK8CDObject11GetFragmentEv
000000000044d898	ldr	x8, [x19, #0x78]
000000000044d89c	cmp	x0, x8
000000000044d8a0	b.ne	0x44d8e0
000000000044d8a4	mov	w0, #0x40
000000000044d8a8	bl	0x5759bc ; symbol stub for: __Znwm
000000000044d8ac	mov	x26, x0
000000000044d8b0	ldr	x1, [x21, #0x20]
000000000044d8b4	bl	__ZN17FragmentationLineC2EP8CDSpline
000000000044d8b8	str	x26, [sp, #0x30]
000000000044d8bc	add	x1, sp, #0x30
000000000044d8c0	add	x2, sp, #0x30
000000000044d8c4	ldr	x0, [sp, #0x8]
000000000044d8c8	bl	__ZNSt3__16__treeIP17FragmentationLine15TransparentLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000044d8cc	ldr	x0, [x21, #0x20]
000000000044d8d0	ldr	x1, [x19, #0x78]
000000000044d8d4	ldr	x8, [x0]
000000000044d8d8	ldr	x8, [x8, #0x1a0]
000000000044d8dc	blr	x8
000000000044d8e0	ldur	x1, [x29, #-0x80]
000000000044d8e4	sub	x0, x29, #0x88
000000000044d8e8	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044d8ec	ldr	x9, [x21, #0x8]
000000000044d8f0	cbz	x9, 0x44d904
000000000044d8f4	mov	x8, x9
000000000044d8f8	ldr	x9, [x9]
000000000044d8fc	cbnz	x9, 0x44d8f4
000000000044d900	b	0x44d918
000000000044d904	ldr	x8, [x21, #0x10]
000000000044d908	ldr	x9, [x8]
000000000044d90c	cmp	x9, x21
000000000044d910	mov	x21, x8
000000000044d914	b.ne	0x44d904
000000000044d918	mov	x21, x8
000000000044d91c	cmp	x8, x27
000000000044d920	b.ne	0x44d7e8
000000000044d924	ldr	x8, [x19, #0x18]
000000000044d928	cbz	x8, 0x44d944
000000000044d92c	adrp	x0, 458 ; 0x617000
000000000044d930	add	x0, x0, #0x1b9 ; literal pool for: "fragmentationAutoUpdate"
000000000044d934	bl	__Z11GetPrefBoolPKc
000000000044d938	cbz	w0, 0x44d944
000000000044d93c	mov	x0, x19
000000000044d940	bl	__ZN21FragmentationAnalyzer16ProcessFragmentsEv
000000000044d944	ldur	x1, [x29, #-0x68]
000000000044d948	sub	x0, x29, #0x70
000000000044d94c	bl	__ZNSt3__16__treeIP8CDSpline16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044d950	add	sp, sp, #0x2c0
000000000044d954	ldp	x29, x30, [sp, #0x50]
000000000044d958	ldp	x20, x19, [sp, #0x40]
000000000044d95c	ldp	x22, x21, [sp, #0x30]
000000000044d960	ldp	x24, x23, [sp, #0x20]
000000000044d964	ldp	x26, x25, [sp, #0x10]
000000000044d968	ldp	x28, x27, [sp], #0x60
000000000044d96c	ret
000000000044d970	b	0x44d974
000000000044d974	mov	x19, x0
000000000044d978	b	0x44d9e4
000000000044d97c	mov	x19, x0
000000000044d980	mov	x0, x26
000000000044d984	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000044d988	b	0x44d9d8
000000000044d98c	b	0x44d9d4
000000000044d990	mov	x19, x0
000000000044d994	ldr	x1, [sp, #0x20]
000000000044d998	add	x0, sp, #0x18
000000000044d99c	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044d9a0	b	0x44d9a8
000000000044d9a4	mov	x19, x0
000000000044d9a8	add	x0, sp, #0x30
000000000044d9ac	bl	__ZN14CdSetSelectionD1Ev
000000000044d9b0	b	0x44d9d8
000000000044d9b4	b	0x44d9d4
000000000044d9b8	b	0x44d9d4
000000000044d9bc	b	0x44d9d4
000000000044d9c0	mov	x19, x0
000000000044d9c4	ldr	x1, [sp, #0x38]
000000000044d9c8	add	x0, sp, #0x30
000000000044d9cc	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044d9d0	b	0x44d9d8
000000000044d9d4	mov	x19, x0
000000000044d9d8	ldur	x1, [x29, #-0x80]
000000000044d9dc	sub	x0, x29, #0x88
000000000044d9e0	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044d9e4	ldur	x1, [x29, #-0x68]
000000000044d9e8	sub	x0, x29, #0x70
000000000044d9ec	bl	__ZNSt3__16__treeIP8CDSpline16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044d9f0	mov	x0, x19
000000000044d9f4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FragmentationAnalyzer::CombineMassSpectrumDataSets(int&, double*, Spectrum*)`

- **符号原名**：`__ZN21FragmentationAnalyzer27CombineMassSpectrumDataSetsERiPdP8Spectrum`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：123 行

```asm
00000000004501e4	sub	sp, sp, #0x70
00000000004501e8	stp	x24, x23, [sp, #0x30]
00000000004501ec	stp	x22, x21, [sp, #0x40]
00000000004501f0	stp	x20, x19, [sp, #0x50]
00000000004501f4	stp	x29, x30, [sp, #0x60]
00000000004501f8	add	x29, sp, #0x60
00000000004501fc	mov	x20, x3
0000000000450200	mov	x22, x2
0000000000450204	mov	x21, x1
0000000000450208	mov	x19, x0
000000000045020c	stp	xzr, xzr, [sp, #0x18]
0000000000450210	str	xzr, [sp, #0x28]
0000000000450214	ldr	x0, [x3, #0x20]
0000000000450218	ldrsw	x8, [x3, #0x8]
000000000045021c	add	x1, x0, x8, lsl #3
0000000000450220	add	x2, sp, #0x18
0000000000450224	bl	__ZNSt3__121__unwrap_and_dispatchB8ue170006INS_10__overloadINS_11__copy_loopINS_17_ClassicAlgPolicyEEENS_14__copy_trivialEEEPKdS8_NS_20back_insert_iteratorINS_6vectorIdNS_9allocatorIdEEEEEELi0EEENS_4pairIT0_T2_EESG_T1_SH_
0000000000450228	ldp	x8, x9, [sp, #0x18]
000000000045022c	cmp	x8, x9
0000000000450230	b.eq	0x450318
0000000000450234	stp	xzr, xzr, [sp]
0000000000450238	str	xzr, [sp, #0x10]
000000000045023c	ldrsw	x8, [x21]
0000000000450240	add	x1, x22, x8, lsl #3
0000000000450244	mov	x2, sp
0000000000450248	mov	x0, x22
000000000045024c	bl	__ZNSt3__121__unwrap_and_dispatchB8ue170006INS_10__overloadINS_11__copy_loopINS_17_ClassicAlgPolicyEEENS_14__copy_trivialEEEPdS7_NS_20back_insert_iteratorINS_6vectorIdNS_9allocatorIdEEEEEELi0EEENS_4pairIT0_T2_EESF_T1_SG_
0000000000450250	ldp	x9, x8, [sp, #0x18]
0000000000450254	sub	x8, x8, x9
0000000000450258	asr	x8, x8, #3
000000000045025c	ldp	x10, x9, [sp]
0000000000450260	sub	x9, x9, x10
0000000000450264	asr	x10, x9, #3
0000000000450268	cmp	x8, x9, asr #3
000000000045026c	csel	x23, x8, x10, hi
0000000000450270	ldrsw	x9, [x21]
0000000000450274	cmp	x8, x9
0000000000450278	b.ls	0x4502a0
000000000045027c	cbz	x22, 0x450288
0000000000450280	mov	x0, x22
0000000000450284	bl	0x575998 ; symbol stub for: __ZdaPv
0000000000450288	lsl	x8, x23, #32
000000000045028c	sbfiz	x9, x23, #3, #32
0000000000450290	cmp	x8, #0x0
0000000000450294	csinv	x0, x9, xzr, ge
0000000000450298	bl	0x5759b0 ; symbol stub for: __Znam
000000000045029c	mov	x22, x0
00000000004502a0	str	w23, [x21]
00000000004502a4	cmp	w23, #0x0
00000000004502a8	b.le	0x45038c
00000000004502ac	mov	x8, #0x0
00000000004502b0	ldp	x0, x9, [sp]
00000000004502b4	sub	x9, x9, x0
00000000004502b8	asr	x9, x9, #3
00000000004502bc	ldp	x10, x11, [sp, #0x18]
00000000004502c0	sub	x11, x11, x10
00000000004502c4	asr	x11, x11, #3
00000000004502c8	and	x12, x23, #0xffffffff
00000000004502cc	cmp	x9, x8
00000000004502d0	b.ls	0x4502f0
00000000004502d4	ldr	d0, [x0, x8, lsl #3]
00000000004502d8	cmp	x11, x8
00000000004502dc	b.ls	0x4502fc
00000000004502e0	ldr	d1, [x10, x8, lsl #3]
00000000004502e4	fcmp	d0, d1
00000000004502e8	fcsel	d0, d0, d1, gt
00000000004502ec	b	0x4502fc
00000000004502f0	cmp	x11, x8
00000000004502f4	b.ls	0x450300
00000000004502f8	ldr	d0, [x10, x8, lsl #3]
00000000004502fc	str	d0, [x22, x8, lsl #3]
0000000000450300	add	x8, x8, #0x1
0000000000450304	cmp	x12, x8
0000000000450308	b.ne	0x4502cc
000000000045030c	cbz	x0, 0x450318
0000000000450310	str	x0, [sp, #0x8]
0000000000450314	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000450318	ldr	w1, [x21]
000000000045031c	mov	x0, x20
0000000000450320	mov	x2, x22
0000000000450324	bl	__ZN8Spectrum7SetDataEiPd
0000000000450328	ldr	x8, [x19, #0x70]
000000000045032c	ldr	x8, [x8, #0x1638]
0000000000450330	ldr	x0, [x8, #0x118]
0000000000450334	bl	__ZN6SXView12GenerateMapsEv
0000000000450338	ldr	x8, [x19, #0x70]
000000000045033c	ldr	x0, [x8, #0x1638]
0000000000450340	bl	__ZNK10CDSpectrum8GetSpectEv
0000000000450344	ldr	x8, [x0]
0000000000450348	ldr	x8, [x8, #0x20]
000000000045034c	blr	x8
0000000000450350	ldr	x8, [x19, #0x70]
0000000000450354	ldr	x0, [x8, #0x1638]
0000000000450358	ldr	x8, [x0]
000000000045035c	ldr	x8, [x8, #0xb0]
0000000000450360	blr	x8
0000000000450364	ldr	x0, [sp, #0x18]
0000000000450368	cbz	x0, 0x450374
000000000045036c	str	x0, [sp, #0x20]
0000000000450370	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000450374	ldp	x29, x30, [sp, #0x60]
0000000000450378	ldp	x20, x19, [sp, #0x50]
000000000045037c	ldp	x22, x21, [sp, #0x40]
0000000000450380	ldp	x24, x23, [sp, #0x30]
0000000000450384	add	sp, sp, #0x70
0000000000450388	ret
000000000045038c	ldr	x0, [sp]
0000000000450390	cbnz	x0, 0x450310
0000000000450394	b	0x450318
0000000000450398	b	0x45039c
000000000045039c	mov	x19, x0
00000000004503a0	ldr	x0, [sp]
00000000004503a4	cbz	x0, 0x4503b8
00000000004503a8	str	x0, [sp, #0x8]
00000000004503ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004503b0	b	0x4503b8
00000000004503b4	mov	x19, x0
00000000004503b8	ldr	x0, [sp, #0x18]
00000000004503bc	cbz	x0, 0x4503c8
00000000004503c0	str	x0, [sp, #0x20]
00000000004503c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004503c8	mov	x0, x19
00000000004503cc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FragmentationAnalyzer::GetLabeledFragments(CDObjectSet<CDAtom>&)`

- **符号原名**：`__ZN21FragmentationAnalyzer19GetLabeledFragmentsER11CDObjectSetI6CDAtomE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：118 行

```asm
000000000044ec3c	sub	sp, sp, #0x80
000000000044ec40	stp	x26, x25, [sp, #0x30]
000000000044ec44	stp	x24, x23, [sp, #0x40]
000000000044ec48	stp	x22, x21, [sp, #0x50]
000000000044ec4c	stp	x20, x19, [sp, #0x60]
000000000044ec50	stp	x29, x30, [sp, #0x70]
000000000044ec54	add	x29, sp, #0x70
000000000044ec58	mov	x20, x1
000000000044ec5c	mov	x19, x8
000000000044ec60	stp	xzr, xzr, [x8]
000000000044ec64	str	xzr, [x8, #0x10]
000000000044ec68	stp	xzr, xzr, [sp, #0x18]
000000000044ec6c	str	xzr, [sp, #0x28]
000000000044ec70	ldp	x1, x2, [x0, #0x38]
000000000044ec74	sub	x8, x2, x1
000000000044ec78	asr	x3, x8, #3
000000000044ec7c	add	x0, sp, #0x18
000000000044ec80	bl	__ZNSt3__16vectorIP16MassSpecFragmentNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
000000000044ec84	ldp	x8, x21, [sp, #0x18]
000000000044ec88	cmp	x21, x8
000000000044ec8c	b.eq	0x44ed98
000000000044ec90	mov	x8, sp
000000000044ec94	add	x23, x8, #0x8
000000000044ec98	add	x22, x19, #0x10
000000000044ec9c	mov	x24, #0x7ffffffffffffff8
000000000044eca0	mov	x25, #0x1fffffffffffffff
000000000044eca4	stp	xzr, xzr, [x23]
000000000044eca8	str	x23, [sp]
000000000044ecac	ldr	x8, [x21, #-0x8]!
000000000044ecb0	add	x1, x8, #0x10
000000000044ecb4	mov	x0, sp
000000000044ecb8	bl	__ZN11CDObjectSetI6CDAtomE5UnionERKS_I8CDObjectE
000000000044ecbc	mov	x1, sp
000000000044ecc0	mov	x0, x20
000000000044ecc4	bl	__ZNK5CDSetI6CDAtom16CDInstanceIDLessIS0_EE8ContainsERKS3_
000000000044ecc8	cbz	w0, 0x44ed7c
000000000044eccc	ldp	x8, x9, [x19, #0x8]
000000000044ecd0	cmp	x8, x9
000000000044ecd4	b.eq	0x44ece8
000000000044ecd8	ldr	x9, [x21]
000000000044ecdc	str	x9, [x8], #0x8
000000000044ece0	str	x8, [x19, #0x8]
000000000044ece4	b	0x44ed70
000000000044ece8	ldr	x9, [x19]
000000000044ecec	sub	x8, x8, x9
000000000044ecf0	asr	x26, x8, #3
000000000044ecf4	add	x9, x26, #0x1
000000000044ecf8	lsr	x10, x9, #61
000000000044ecfc	cbnz	x10, 0x44edc4
000000000044ed00	asr	x10, x8, #2
000000000044ed04	cmp	x10, x9
000000000044ed08	csel	x9, x10, x9, hi
000000000044ed0c	cmp	x8, x24
000000000044ed10	csel	x1, x9, x25, lo
000000000044ed14	cbz	x1, 0x44ed24
000000000044ed18	mov	x0, x22
000000000044ed1c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP16MassSpecFragmentEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000044ed20	b	0x44ed28
000000000044ed24	mov	x0, #0x0
000000000044ed28	add	x9, x0, x26, lsl #3
000000000044ed2c	ldr	x8, [x21]
000000000044ed30	mov	x10, x9
000000000044ed34	str	x8, [x10], #0x8
000000000044ed38	ldp	x11, x8, [x19]
000000000044ed3c	cmp	x8, x11
000000000044ed40	b.eq	0x44ed58
000000000044ed44	ldr	x12, [x8, #-0x8]!
000000000044ed48	str	x12, [x9, #-0x8]!
000000000044ed4c	cmp	x8, x11
000000000044ed50	b.ne	0x44ed44
000000000044ed54	ldr	x8, [x19]
000000000044ed58	add	x11, x0, x1, lsl #3
000000000044ed5c	stp	x9, x10, [x19]
000000000044ed60	str	x11, [x19, #0x10]
000000000044ed64	cbz	x8, 0x44ed70
000000000044ed68	mov	x0, x8
000000000044ed6c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000044ed70	mov	x1, sp
000000000044ed74	mov	x0, x20
000000000044ed78	bl	__ZN5CDSetI6CDAtom16CDInstanceIDLessIS0_EE8SubtractERKS3_
000000000044ed7c	ldr	x1, [sp, #0x8]
000000000044ed80	mov	x0, sp
000000000044ed84	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044ed88	ldr	x8, [sp, #0x18]
000000000044ed8c	cmp	x21, x8
000000000044ed90	b.ne	0x44eca4
000000000044ed94	b	0x44ed9c
000000000044ed98	cbz	x21, 0x44eda8
000000000044ed9c	str	x21, [sp, #0x20]
000000000044eda0	mov	x0, x21
000000000044eda4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000044eda8	ldp	x29, x30, [sp, #0x70]
000000000044edac	ldp	x20, x19, [sp, #0x60]
000000000044edb0	ldp	x22, x21, [sp, #0x50]
000000000044edb4	ldp	x24, x23, [sp, #0x40]
000000000044edb8	ldp	x26, x25, [sp, #0x30]
000000000044edbc	add	sp, sp, #0x80
000000000044edc0	ret
000000000044edc4	mov	x0, x19
000000000044edc8	bl	__ZNKSt3__16vectorIP16MassSpecFragmentNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
000000000044edcc	brk	#0x1
000000000044edd0	mov	x20, x0
000000000044edd4	b	0x44edfc
000000000044edd8	b	0x44eddc
000000000044eddc	mov	x20, x0
000000000044ede0	ldr	x1, [sp, #0x8]
000000000044ede4	mov	x0, sp
000000000044ede8	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044edec	ldr	x0, [sp, #0x18]
000000000044edf0	cbz	x0, 0x44edfc
000000000044edf4	str	x0, [sp, #0x20]
000000000044edf8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000044edfc	ldr	x0, [x19]
000000000044ee00	cbz	x0, 0x44ee0c
000000000044ee04	str	x0, [x19, #0x8]
000000000044ee08	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000044ee0c	mov	x0, x20
000000000044ee10	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FragmentationAnalyzer::GetSubsets(CDSet<FragmentationLine, TransparentLess<FragmentationLine>>, std::__1::vector<CDSet<FragmentationLine, TransparentLess<FragmentationLine>>, std::__1::allocator<CDSet<FragmentationLine, TransparentLess<FragmentationLine>>>>&)`

- **符号原名**：`__ZN21FragmentationAnalyzer10GetSubsetsE5CDSetI17FragmentationLine15TransparentLessIS1_EERNSt3__16vectorIS4_NS5_9allocatorIS4_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：116 行

```asm
000000000044c254	sub	sp, sp, #0xb0
000000000044c258	stp	x28, x27, [sp, #0x50]
000000000044c25c	stp	x26, x25, [sp, #0x60]
000000000044c260	stp	x24, x23, [sp, #0x70]
000000000044c264	stp	x22, x21, [sp, #0x80]
000000000044c268	stp	x20, x19, [sp, #0x90]
000000000044c26c	stp	x29, x30, [sp, #0xa0]
000000000044c270	add	x29, sp, #0xa0
000000000044c274	ldr	x8, [x1, #0x10]
000000000044c278	cmp	x8, #0x2
000000000044c27c	b.lo	0x44c3c4
000000000044c280	mov	x20, x1
000000000044c284	mov	x22, x1
000000000044c288	ldr	x25, [x22], #0x8
000000000044c28c	cmp	x25, x22
000000000044c290	b.eq	0x44c3c4
000000000044c294	mov	x19, x2
000000000044c298	mov	x21, x0
000000000044c29c	add	x8, sp, #0x38
000000000044c2a0	add	x23, x8, #0x8
000000000044c2a4	add	x8, sp, #0x20
000000000044c2a8	add	x24, x8, #0x8
000000000044c2ac	stp	xzr, xzr, [x23]
000000000044c2b0	str	x23, [sp, #0x38]
000000000044c2b4	add	x0, sp, #0x38
000000000044c2b8	mov	x1, x20
000000000044c2bc	bl	__ZN5CDSetI17FragmentationLine15TransparentLessIS0_EE5UnionERKS3_
000000000044c2c0	ldr	x1, [x25, #0x20]
000000000044c2c4	add	x0, sp, #0x38
000000000044c2c8	bl	__ZN5CDSetI17FragmentationLine15TransparentLessIS0_EE6removeEPS0_
000000000044c2cc	ldp	x26, x8, [x19]
000000000044c2d0	cmp	x26, x8
000000000044c2d4	b.eq	0x44c34c
000000000044c2d8	ldr	x9, [sp, #0x48]
000000000044c2dc	add	x26, x26, #0x18
000000000044c2e0	ldur	x10, [x26, #-0x8]
000000000044c2e4	cmp	x10, x9
000000000044c2e8	b.eq	0x44c300
000000000044c2ec	add	x10, x26, #0x18
000000000044c2f0	cmp	x26, x8
000000000044c2f4	mov	x26, x10
000000000044c2f8	b.ne	0x44c2e0
000000000044c2fc	b	0x44c34c
000000000044c300	stp	xzr, xzr, [x24]
000000000044c304	str	x24, [sp, #0x20]
000000000044c308	add	x0, sp, #0x20
000000000044c30c	add	x1, sp, #0x38
000000000044c310	bl	__ZN5CDSetI17FragmentationLine15TransparentLessIS0_EE5UnionERKS3_
000000000044c314	sub	x1, x26, #0x18
000000000044c318	add	x0, sp, #0x20
000000000044c31c	bl	__ZN5CDSetI17FragmentationLine15TransparentLessIS0_EE5UnionERKS3_
000000000044c320	ldr	x27, [sp, #0x48]
000000000044c324	ldp	x1, x28, [sp, #0x28]
000000000044c328	add	x0, sp, #0x20
000000000044c32c	bl	__ZNSt3__16__treeIP17FragmentationLine15TransparentLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044c330	ldr	x8, [x19, #0x8]
000000000044c334	cmp	x26, x8
000000000044c338	b.eq	0x44c344
000000000044c33c	cmp	x28, x27
000000000044c340	b.ne	0x44c2d8
000000000044c344	cmp	x28, x27
000000000044c348	b.eq	0x44c380
000000000044c34c	add	x1, sp, #0x38
000000000044c350	mov	x0, x19
000000000044c354	bl	__ZNSt3__16vectorI5CDSetI17FragmentationLine15TransparentLessIS2_EENS_9allocatorIS5_EEE9push_backB8ue170006ERKS5_
000000000044c358	add	x0, sp, #0x8
000000000044c35c	add	x1, sp, #0x38
000000000044c360	bl	__ZNSt3__13setIP17FragmentationLine15TransparentLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000044c364	add	x1, sp, #0x8
000000000044c368	mov	x0, x21
000000000044c36c	mov	x2, x19
000000000044c370	bl	__ZN21FragmentationAnalyzer10GetSubsetsE5CDSetI17FragmentationLine15TransparentLessIS1_EERNSt3__16vectorIS4_NS5_9allocatorIS4_EEEE
000000000044c374	ldr	x1, [sp, #0x10]
000000000044c378	add	x0, sp, #0x8
000000000044c37c	bl	__ZNSt3__16__treeIP17FragmentationLine15TransparentLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044c380	ldr	x1, [sp, #0x40]
000000000044c384	add	x0, sp, #0x38
000000000044c388	bl	__ZNSt3__16__treeIP17FragmentationLine15TransparentLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044c38c	ldr	x9, [x25, #0x8]
000000000044c390	cbz	x9, 0x44c3a4
000000000044c394	mov	x8, x9
000000000044c398	ldr	x9, [x9]
000000000044c39c	cbnz	x9, 0x44c394
000000000044c3a0	b	0x44c3b8
000000000044c3a4	ldr	x8, [x25, #0x10]
000000000044c3a8	ldr	x9, [x8]
000000000044c3ac	cmp	x9, x25
000000000044c3b0	mov	x25, x8
000000000044c3b4	b.ne	0x44c3a4
000000000044c3b8	mov	x25, x8
000000000044c3bc	cmp	x8, x22
000000000044c3c0	b.ne	0x44c2ac
000000000044c3c4	ldp	x29, x30, [sp, #0xa0]
000000000044c3c8	ldp	x20, x19, [sp, #0x90]
000000000044c3cc	ldp	x22, x21, [sp, #0x80]
000000000044c3d0	ldp	x24, x23, [sp, #0x70]
000000000044c3d4	ldp	x26, x25, [sp, #0x60]
000000000044c3d8	ldp	x28, x27, [sp, #0x50]
000000000044c3dc	add	sp, sp, #0xb0
000000000044c3e0	ret
000000000044c3e4	mov	x19, x0
000000000044c3e8	ldr	x1, [sp, #0x10]
000000000044c3ec	add	x0, sp, #0x8
000000000044c3f0	b	0x44c400
000000000044c3f4	mov	x19, x0
000000000044c3f8	ldr	x1, [sp, #0x28]
000000000044c3fc	add	x0, sp, #0x20
000000000044c400	bl	__ZNSt3__16__treeIP17FragmentationLine15TransparentLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044c404	b	0x44c410
000000000044c408	b	0x44c40c
000000000044c40c	mov	x19, x0
000000000044c410	ldr	x1, [sp, #0x40]
000000000044c414	add	x0, sp, #0x38
000000000044c418	bl	__ZNSt3__16__treeIP17FragmentationLine15TransparentLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044c41c	mov	x0, x19
000000000044c420	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FragmentationAnalyzer::GetSelectedFragments(CDObjectSet<CDAtom>&)`

- **符号原名**：`__ZN21FragmentationAnalyzer20GetSelectedFragmentsER11CDObjectSetI6CDAtomE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：104 行

```asm
000000000044ee14	sub	sp, sp, #0x80
000000000044ee18	stp	x28, x27, [sp, #0x20]
000000000044ee1c	stp	x26, x25, [sp, #0x30]
000000000044ee20	stp	x24, x23, [sp, #0x40]
000000000044ee24	stp	x22, x21, [sp, #0x50]
000000000044ee28	stp	x20, x19, [sp, #0x60]
000000000044ee2c	stp	x29, x30, [sp, #0x70]
000000000044ee30	add	x29, sp, #0x70
000000000044ee34	mov	x19, x8
000000000044ee38	stp	xzr, xzr, [x8]
000000000044ee3c	str	xzr, [x8, #0x10]
000000000044ee40	ldp	x23, x8, [x0, #0x38]
000000000044ee44	cmp	x23, x8
000000000044ee48	b.eq	0x44ef5c
000000000044ee4c	mov	x20, x1
000000000044ee50	mov	x21, x0
000000000044ee54	add	x8, sp, #0x8
000000000044ee58	add	x24, x8, #0x8
000000000044ee5c	add	x22, x19, #0x10
000000000044ee60	mov	x25, #0x7ffffffffffffff8
000000000044ee64	mov	x26, #0x1fffffffffffffff
000000000044ee68	stp	xzr, xzr, [x24]
000000000044ee6c	str	x24, [sp, #0x8]
000000000044ee70	ldr	x8, [x23]
000000000044ee74	add	x1, x8, #0x10
000000000044ee78	add	x0, sp, #0x8
000000000044ee7c	bl	__ZN11CDObjectSetI6CDAtomE5UnionERKS_I8CDObjectE
000000000044ee80	add	x1, sp, #0x8
000000000044ee84	mov	x0, x20
000000000044ee88	bl	__ZNK5CDSetI6CDAtom16CDInstanceIDLessIS0_EE8ContainsERKS3_
000000000044ee8c	cbz	w0, 0x44ef34
000000000044ee90	ldp	x8, x9, [x19, #0x8]
000000000044ee94	cmp	x8, x9
000000000044ee98	b.eq	0x44eeac
000000000044ee9c	ldr	x9, [x23]
000000000044eea0	str	x9, [x8], #0x8
000000000044eea4	str	x8, [x19, #0x8]
000000000044eea8	b	0x44ef34
000000000044eeac	ldr	x9, [x19]
000000000044eeb0	sub	x8, x8, x9
000000000044eeb4	asr	x27, x8, #3
000000000044eeb8	add	x9, x27, #0x1
000000000044eebc	lsr	x10, x9, #61
000000000044eec0	cbnz	x10, 0x44ef7c
000000000044eec4	asr	x10, x8, #2
000000000044eec8	cmp	x10, x9
000000000044eecc	csel	x9, x10, x9, hi
000000000044eed0	cmp	x8, x25
000000000044eed4	csel	x1, x9, x26, lo
000000000044eed8	cbz	x1, 0x44eee8
000000000044eedc	mov	x0, x22
000000000044eee0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP16MassSpecFragmentEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000044eee4	b	0x44eeec
000000000044eee8	mov	x0, #0x0
000000000044eeec	add	x9, x0, x27, lsl #3
000000000044eef0	ldr	x8, [x23]
000000000044eef4	mov	x10, x9
000000000044eef8	str	x8, [x10], #0x8
000000000044eefc	ldp	x11, x8, [x19]
000000000044ef00	cmp	x8, x11
000000000044ef04	b.eq	0x44ef1c
000000000044ef08	ldr	x12, [x8, #-0x8]!
000000000044ef0c	str	x12, [x9, #-0x8]!
000000000044ef10	cmp	x8, x11
000000000044ef14	b.ne	0x44ef08
000000000044ef18	ldr	x8, [x19]
000000000044ef1c	add	x11, x0, x1, lsl #3
000000000044ef20	stp	x9, x10, [x19]
000000000044ef24	str	x11, [x19, #0x10]
000000000044ef28	cbz	x8, 0x44ef34
000000000044ef2c	mov	x0, x8
000000000044ef30	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000044ef34	ldr	x0, [x23]
000000000044ef38	mov	w1, #0x0
000000000044ef3c	bl	__ZN16MassSpecFragment11SetSelectedEb
000000000044ef40	ldr	x1, [sp, #0x10]
000000000044ef44	add	x0, sp, #0x8
000000000044ef48	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044ef4c	add	x23, x23, #0x8
000000000044ef50	ldr	x8, [x21, #0x40]
000000000044ef54	cmp	x23, x8
000000000044ef58	b.ne	0x44ee68
000000000044ef5c	ldp	x29, x30, [sp, #0x70]
000000000044ef60	ldp	x20, x19, [sp, #0x60]
000000000044ef64	ldp	x22, x21, [sp, #0x50]
000000000044ef68	ldp	x24, x23, [sp, #0x40]
000000000044ef6c	ldp	x26, x25, [sp, #0x30]
000000000044ef70	ldp	x28, x27, [sp, #0x20]
000000000044ef74	add	sp, sp, #0x80
000000000044ef78	ret
000000000044ef7c	mov	x0, x19
000000000044ef80	bl	__ZNKSt3__16vectorIP16MassSpecFragmentNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
000000000044ef84	brk	#0x1
000000000044ef88	b	0x44ef8c
000000000044ef8c	mov	x20, x0
000000000044ef90	ldr	x1, [sp, #0x10]
000000000044ef94	add	x0, sp, #0x8
000000000044ef98	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044ef9c	ldr	x0, [x19]
000000000044efa0	cbz	x0, 0x44efac
000000000044efa4	str	x0, [x19, #0x8]
000000000044efa8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000044efac	mov	x0, x20
000000000044efb0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FragmentationAnalyzer::AddFragment(std::__1::vector<MassSpecFragment*, std::__1::allocator<MassSpecFragment*>>&, MassSpecFragment*, bool)`

- **符号原名**：`__ZN21FragmentationAnalyzer11AddFragmentERNSt3__16vectorIP16MassSpecFragmentNS0_9allocatorIS3_EEEES3_b`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：95 行

```asm
000000000044dfcc	stp	x24, x23, [sp, #-0x40]!
000000000044dfd0	stp	x22, x21, [sp, #0x10]
000000000044dfd4	stp	x20, x19, [sp, #0x20]
000000000044dfd8	stp	x29, x30, [sp, #0x30]
000000000044dfdc	add	x29, sp, #0x30
000000000044dfe0	mov	x20, x2
000000000044dfe4	mov	x19, x1
000000000044dfe8	ldp	x8, x9, [x1]
000000000044dfec	cmp	x8, x9
000000000044dff0	b.eq	0x44e054
000000000044dff4	mov	x21, x3
000000000044dff8	add	x22, x20, #0x10
000000000044dffc	add	x23, x8, #0x8
000000000044e000	ldur	x8, [x23, #-0x8]
000000000044e004	cmp	x8, x20
000000000044e008	b.eq	0x44e078
000000000044e00c	ldr	x9, [x8, #0x20]
000000000044e010	ldr	x10, [x20, #0x20]
000000000044e014	cmp	x9, x10
000000000044e018	b.ne	0x44e038
000000000044e01c	add	x0, x8, #0x10
000000000044e020	mov	x1, x22
000000000044e024	bl	__ZNK5CDSetI8CDObject16CDInstanceIDLessIS0_EE8ContainsERKS3_
000000000044e028	eor	w8, w0, #0x1
000000000044e02c	tbnz	w8, #0x0, 0x44e03c
000000000044e030	cbz	w21, 0x44e03c
000000000044e034	b	0x44e0cc
000000000044e038	mov	w8, #0x1
000000000044e03c	ldr	x9, [x19, #0x8]
000000000044e040	cmp	x23, x9
000000000044e044	b.eq	0x44e050
000000000044e048	add	x23, x23, #0x8
000000000044e04c	tbnz	w8, #0x0, 0x44e000
000000000044e050	tbz	w8, #0x0, 0x44e078
000000000044e054	mov	x0, x20
000000000044e058	bl	__ZN16MassSpecFragment21SetChemicalPropertiesEv
000000000044e05c	mov	x0, x19
000000000044e060	ldr	x9, [x0, #0x10]!
000000000044e064	ldur	x8, [x0, #-0x8]
000000000044e068	cmp	x8, x9
000000000044e06c	b.eq	0x44e08c
000000000044e070	str	x20, [x8], #0x8
000000000044e074	str	x8, [x19, #0x8]
000000000044e078	ldp	x29, x30, [sp, #0x30]
000000000044e07c	ldp	x20, x19, [sp, #0x20]
000000000044e080	ldp	x22, x21, [sp, #0x10]
000000000044e084	ldp	x24, x23, [sp], #0x40
000000000044e088	ret
000000000044e08c	ldr	x9, [x19]
000000000044e090	sub	x8, x8, x9
000000000044e094	asr	x21, x8, #3
000000000044e098	add	x9, x21, #0x1
000000000044e09c	lsr	x10, x9, #61
000000000044e0a0	cbnz	x10, 0x44e140
000000000044e0a4	asr	x10, x8, #2
000000000044e0a8	cmp	x10, x9
000000000044e0ac	csel	x9, x10, x9, hi
000000000044e0b0	mov	x10, #0x7ffffffffffffff8
000000000044e0b4	mov	x11, #0x1fffffffffffffff
000000000044e0b8	cmp	x8, x10
000000000044e0bc	csel	x1, x9, x11, lo
000000000044e0c0	cbz	x1, 0x44e0ec
000000000044e0c4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP16MassSpecFragmentEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000044e0c8	b	0x44e0f0
000000000044e0cc	ldr	x8, [x20]
000000000044e0d0	ldr	x1, [x8, #0x8]
000000000044e0d4	mov	x0, x20
000000000044e0d8	ldp	x29, x30, [sp, #0x30]
000000000044e0dc	ldp	x20, x19, [sp, #0x20]
000000000044e0e0	ldp	x22, x21, [sp, #0x10]
000000000044e0e4	ldp	x24, x23, [sp], #0x40
000000000044e0e8	br	x1
000000000044e0ec	mov	x0, #0x0
000000000044e0f0	add	x9, x0, x21, lsl #3
000000000044e0f4	add	x8, x0, x1, lsl #3
000000000044e0f8	mov	x10, x9
000000000044e0fc	str	x20, [x10], #0x8
000000000044e100	ldp	x11, x0, [x19]
000000000044e104	cmp	x0, x11
000000000044e108	b.eq	0x44e120
000000000044e10c	ldr	x12, [x0, #-0x8]!
000000000044e110	str	x12, [x9, #-0x8]!
000000000044e114	cmp	x0, x11
000000000044e118	b.ne	0x44e10c
000000000044e11c	ldr	x0, [x19]
000000000044e120	stp	x9, x10, [x19]
000000000044e124	str	x8, [x19, #0x10]
000000000044e128	cbz	x0, 0x44e078
000000000044e12c	ldp	x29, x30, [sp, #0x30]
000000000044e130	ldp	x20, x19, [sp, #0x20]
000000000044e134	ldp	x22, x21, [sp, #0x10]
000000000044e138	ldp	x24, x23, [sp], #0x40
000000000044e13c	b	0x5759a4 ; symbol stub for: __ZdlPv
000000000044e140	mov	x0, x19
000000000044e144	bl	__ZNKSt3__16vectorIP16MassSpecFragmentNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
```

### `FragmentationAnalyzer::GetClosestBond(cs::PointTemplate3D<double>&, CDObjectSet<CDBond>&)`

- **符号原名**：`__ZN21FragmentationAnalyzer14GetClosestBondERN2cs15PointTemplate3DIdEER11CDObjectSetI6CDBondE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：93 行

```asm
000000000044f7c4	stp	d9, d8, [sp, #-0x50]!
000000000044f7c8	stp	x24, x23, [sp, #0x10]
000000000044f7cc	stp	x22, x21, [sp, #0x20]
000000000044f7d0	stp	x20, x19, [sp, #0x30]
000000000044f7d4	stp	x29, x30, [sp, #0x40]
000000000044f7d8	add	x29, sp, #0x40
000000000044f7dc	mov	x21, x2
000000000044f7e0	mov	x20, x1
000000000044f7e4	ldr	x8, [x2]
000000000044f7e8	ldr	x19, [x8, #0x20]
000000000044f7ec	ldr	x9, [x8, #0x8]
000000000044f7f0	cbz	x9, 0x44f804
000000000044f7f4	mov	x22, x9
000000000044f7f8	ldr	x9, [x9]
000000000044f7fc	cbnz	x9, 0x44f7f4
000000000044f800	b	0x44f818
000000000044f804	ldr	x22, [x8, #0x10]
000000000044f808	ldr	x9, [x22]
000000000044f80c	cmp	x9, x8
000000000044f810	mov	x8, x22
000000000044f814	b.ne	0x44f804
000000000044f818	ldrb	w8, [x19, #0x208]
000000000044f81c	cbnz	w8, 0x44f828
000000000044f820	add	x0, x19, #0x1f0
000000000044f824	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
000000000044f828	ldrb	w8, [x19, #0x268]
000000000044f82c	cbnz	w8, 0x44f838
000000000044f830	add	x0, x19, #0x250
000000000044f834	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
000000000044f838	add	x21, x21, #0x8
000000000044f83c	cmp	x22, x21
000000000044f840	b.eq	0x44f91c
000000000044f844	ldr	d0, [x19, #0x250]
000000000044f848	ldp	d1, d2, [x19, #0x1f0]
000000000044f84c	fadd	d0, d1, d0
000000000044f850	fmov	d8, #0.50000000
000000000044f854	fmul	d0, d0, d8
000000000044f858	ldp	d1, d3, [x20]
000000000044f85c	fsub	d0, d0, d1
000000000044f860	ldr	d1, [x19, #0x258]
000000000044f864	fadd	d1, d2, d1
000000000044f868	fmul	d1, d1, d8
000000000044f86c	fsub	d1, d1, d3
000000000044f870	fmul	d1, d1, d1
000000000044f874	fmadd	d9, d0, d0, d1
000000000044f878	ldr	x23, [x22, #0x20]
000000000044f87c	ldrb	w8, [x23, #0x208]
000000000044f880	mov	x24, x23
000000000044f884	cbnz	w8, 0x44f894
000000000044f888	add	x0, x23, #0x1f0
000000000044f88c	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
000000000044f890	ldr	x24, [x22, #0x20]
000000000044f894	ldrb	w8, [x24, #0x268]
000000000044f898	cbnz	w8, 0x44f8a4
000000000044f89c	add	x0, x24, #0x250
000000000044f8a0	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
000000000044f8a4	ldr	d0, [x24, #0x250]
000000000044f8a8	ldp	d1, d2, [x23, #0x1f0]
000000000044f8ac	fadd	d0, d1, d0
000000000044f8b0	ldr	d1, [x24, #0x258]
000000000044f8b4	fadd	d1, d2, d1
000000000044f8b8	fmul	d0, d0, d8
000000000044f8bc	ldp	d2, d3, [x20]
000000000044f8c0	fsub	d0, d0, d2
000000000044f8c4	fmul	d1, d1, d8
000000000044f8c8	fsub	d1, d1, d3
000000000044f8cc	fmul	d1, d1, d1
000000000044f8d0	fmadd	d0, d0, d0, d1
000000000044f8d4	fcmp	d0, d9
000000000044f8d8	b.pl	0x44f8e4
000000000044f8dc	ldr	x19, [x22, #0x20]
000000000044f8e0	fmov	d9, d0
000000000044f8e4	ldr	x9, [x22, #0x8]
000000000044f8e8	cbz	x9, 0x44f8fc
000000000044f8ec	mov	x8, x9
000000000044f8f0	ldr	x9, [x9]
000000000044f8f4	cbnz	x9, 0x44f8ec
000000000044f8f8	b	0x44f910
000000000044f8fc	ldr	x8, [x22, #0x10]
000000000044f900	ldr	x9, [x8]
000000000044f904	cmp	x9, x22
000000000044f908	mov	x22, x8
000000000044f90c	b.ne	0x44f8fc
000000000044f910	mov	x22, x8
000000000044f914	cmp	x8, x21
000000000044f918	b.ne	0x44f878
000000000044f91c	mov	x0, x19
000000000044f920	ldp	x29, x30, [sp, #0x40]
000000000044f924	ldp	x20, x19, [sp, #0x30]
000000000044f928	ldp	x22, x21, [sp, #0x20]
000000000044f92c	ldp	x24, x23, [sp, #0x10]
000000000044f930	ldp	d9, d8, [sp], #0x50
000000000044f934	ret
```

### `FragmentationAnalyzer::GetSpectrumData(int, double, std::__1::map<double, double, std::__1::less<double>, std::__1::allocator<std::__1::pair<double const, double>>>&, int)`

- **符号原名**：`__ZN21FragmentationAnalyzer15GetSpectrumDataEidRNSt3__13mapIddNS0_4lessIdEENS0_9allocatorINS0_4pairIKddEEEEEEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：92 行

```asm
0000000000450074	sub	sp, sp, #0xa0
0000000000450078	stp	d11, d10, [sp, #0x20]
000000000045007c	stp	d9, d8, [sp, #0x30]
0000000000450080	stp	x28, x27, [sp, #0x40]
0000000000450084	stp	x26, x25, [sp, #0x50]
0000000000450088	stp	x24, x23, [sp, #0x60]
000000000045008c	stp	x22, x21, [sp, #0x70]
0000000000450090	stp	x20, x19, [sp, #0x80]
0000000000450094	stp	x29, x30, [sp, #0x90]
0000000000450098	add	x29, sp, #0x90
000000000045009c	mov	x19, x2
00000000004500a0	fmov	d8, d0
00000000004500a4	mov	x20, x1
00000000004500a8	sbfiz	x8, x3, #3, #32
00000000004500ac	cmp	w3, #0x0
00000000004500b0	csinv	x0, x8, xzr, ge
00000000004500b4	bl	0x5759b0 ; symbol stub for: __Znam
00000000004500b8	mov	x21, x0
00000000004500bc	cmp	w20, #0x1
00000000004500c0	b.lt	0x4501b8
00000000004500c4	mov	x23, #0x0
00000000004500c8	mov	w24, #0x0
00000000004500cc	add	x25, x19, #0x8
00000000004500d0	movi	d9, #0000000000000000
00000000004500d4	fmov	d10, #1.00000000
00000000004500d8	add	x26, sp, #0x8
00000000004500dc	adrp	x22, 554 ; 0x67a000
00000000004500e0	ldr	x22, [x22, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004500e4	fmov	d11, #0.50000000
00000000004500e8	mov	x27, #0x3ff0000000000000
00000000004500ec	mov	x28, #0x3fd0000000000000
00000000004500f0	ldr	x9, [x25]
00000000004500f4	cbz	x9, 0x450194
00000000004500f8	mov	x8, x25
00000000004500fc	ldr	d0, [x9, #0x20]
0000000000450100	add	x10, x9, #0x8
0000000000450104	fcmp	d0, d9
0000000000450108	csel	x10, x10, x9, mi
000000000045010c	csel	x8, x8, x9, mi
0000000000450110	ldr	x9, [x10]
0000000000450114	cbnz	x9, 0x4500fc
0000000000450118	cmp	x8, x25
000000000045011c	b.eq	0x450194
0000000000450120	ldr	d0, [x8, #0x20]
0000000000450124	fcmp	d0, d9
0000000000450128	b.gt	0x450194
000000000045012c	str	d9, [sp, #0x8]
0000000000450130	str	x26, [sp, #0x18]
0000000000450134	add	x1, sp, #0x8
0000000000450138	add	x3, sp, #0x18
000000000045013c	add	x4, sp, #0x10
0000000000450140	mov	x0, x19
0000000000450144	mov	x2, x22
0000000000450148	bl	__ZNSt3__16__treeINS_12__value_typeIddEENS_19__map_value_compareIdS2_NS_4lessIdEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIdJRKNS_21piecewise_construct_tENS_5tupleIJOdEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000045014c	ldr	d0, [x0, #0x28]
0000000000450150	fcmp	d0, d11
0000000000450154	b.le	0x450160
0000000000450158	str	x27, [x21, x23, lsl #3]
000000000045015c	b	0x450198
0000000000450160	str	d9, [sp, #0x8]
0000000000450164	str	x26, [sp, #0x18]
0000000000450168	add	x1, sp, #0x8
000000000045016c	add	x3, sp, #0x18
0000000000450170	add	x4, sp, #0x10
0000000000450174	mov	x0, x19
0000000000450178	mov	x2, x22
000000000045017c	bl	__ZNSt3__16__treeINS_12__value_typeIddEENS_19__map_value_compareIdS2_NS_4lessIdEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIdJRKNS_21piecewise_construct_tENS_5tupleIJOdEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000450180	ldr	d0, [x0, #0x28]
0000000000450184	fcmp	d0, d8
0000000000450188	b.le	0x450194
000000000045018c	str	x28, [x21, x23, lsl #3]
0000000000450190	b	0x450198
0000000000450194	str	xzr, [x21, x23, lsl #3]
0000000000450198	lsl	x8, x23, #3
000000000045019c	orr	x8, x8, #0x8
00000000004501a0	str	xzr, [x21, x8]
00000000004501a4	add	x23, x23, #0x2
00000000004501a8	fadd	d9, d9, d10
00000000004501ac	add	w24, w24, #0x1
00000000004501b0	cmp	w24, w20
00000000004501b4	b.ne	0x4500f0
00000000004501b8	mov	x0, x21
00000000004501bc	ldp	x29, x30, [sp, #0x90]
00000000004501c0	ldp	x20, x19, [sp, #0x80]
00000000004501c4	ldp	x22, x21, [sp, #0x70]
00000000004501c8	ldp	x24, x23, [sp, #0x60]
00000000004501cc	ldp	x26, x25, [sp, #0x50]
00000000004501d0	ldp	x28, x27, [sp, #0x40]
00000000004501d4	ldp	d9, d8, [sp, #0x30]
00000000004501d8	ldp	d11, d10, [sp, #0x20]
00000000004501dc	add	sp, sp, #0xa0
00000000004501e0	ret
```

### `FragmentationAnalyzer::GetHighlightedFragments() const`

- **符号原名**：`__ZNK21FragmentationAnalyzer23GetHighlightedFragmentsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：80 行

```asm
000000000044e5bc	stp	x26, x25, [sp, #-0x50]!
000000000044e5c0	stp	x24, x23, [sp, #0x10]
000000000044e5c4	stp	x22, x21, [sp, #0x20]
000000000044e5c8	stp	x20, x19, [sp, #0x30]
000000000044e5cc	stp	x29, x30, [sp, #0x40]
000000000044e5d0	add	x29, sp, #0x40
000000000044e5d4	mov	x19, x8
000000000044e5d8	stp	xzr, xzr, [x8]
000000000044e5dc	str	xzr, [x8, #0x10]
000000000044e5e0	ldp	x22, x8, [x0, #0x38]
000000000044e5e4	cmp	x22, x8
000000000044e5e8	b.eq	0x44e6b8
000000000044e5ec	mov	x20, x0
000000000044e5f0	add	x21, x19, #0x10
000000000044e5f4	mov	x23, #0x7ffffffffffffff8
000000000044e5f8	mov	x24, #0x1fffffffffffffff
000000000044e5fc	ldr	x8, [x22]
000000000044e600	ldrb	w9, [x8, #0x90]
000000000044e604	cbz	w9, 0x44e6a8
000000000044e608	ldp	x9, x10, [x19, #0x8]
000000000044e60c	cmp	x9, x10
000000000044e610	b.eq	0x44e620
000000000044e614	str	x8, [x9], #0x8
000000000044e618	str	x9, [x19, #0x8]
000000000044e61c	b	0x44e6a8
000000000044e620	ldr	x10, [x19]
000000000044e624	sub	x9, x9, x10
000000000044e628	asr	x25, x9, #3
000000000044e62c	add	x10, x25, #0x1
000000000044e630	lsr	x11, x10, #61
000000000044e634	cbnz	x11, 0x44e6d0
000000000044e638	asr	x11, x9, #2
000000000044e63c	cmp	x11, x10
000000000044e640	csel	x10, x11, x10, hi
000000000044e644	cmp	x9, x23
000000000044e648	csel	x1, x10, x24, lo
000000000044e64c	cbz	x1, 0x44e660
000000000044e650	mov	x0, x21
000000000044e654	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP16MassSpecFragmentEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000044e658	ldr	x8, [x22]
000000000044e65c	b	0x44e664
000000000044e660	mov	x0, #0x0
000000000044e664	add	x9, x0, x25, lsl #3
000000000044e668	mov	x10, x9
000000000044e66c	str	x8, [x10], #0x8
000000000044e670	ldp	x11, x8, [x19]
000000000044e674	cmp	x8, x11
000000000044e678	b.eq	0x44e690
000000000044e67c	ldr	x12, [x8, #-0x8]!
000000000044e680	str	x12, [x9, #-0x8]!
000000000044e684	cmp	x8, x11
000000000044e688	b.ne	0x44e67c
000000000044e68c	ldr	x8, [x19]
000000000044e690	add	x11, x0, x1, lsl #3
000000000044e694	stp	x9, x10, [x19]
000000000044e698	str	x11, [x19, #0x10]
000000000044e69c	cbz	x8, 0x44e6a8
000000000044e6a0	mov	x0, x8
000000000044e6a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000044e6a8	add	x22, x22, #0x8
000000000044e6ac	ldr	x8, [x20, #0x40]
000000000044e6b0	cmp	x22, x8
000000000044e6b4	b.ne	0x44e5fc
000000000044e6b8	ldp	x29, x30, [sp, #0x40]
000000000044e6bc	ldp	x20, x19, [sp, #0x30]
000000000044e6c0	ldp	x22, x21, [sp, #0x20]
000000000044e6c4	ldp	x24, x23, [sp, #0x10]
000000000044e6c8	ldp	x26, x25, [sp], #0x50
000000000044e6cc	ret
000000000044e6d0	mov	x0, x19
000000000044e6d4	bl	__ZNKSt3__16vectorIP16MassSpecFragmentNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
000000000044e6d8	brk	#0x1
000000000044e6dc	b	0x44e6e0
000000000044e6e0	mov	x20, x0
000000000044e6e4	ldr	x0, [x19]
000000000044e6e8	cbz	x0, 0x44e6f4
000000000044e6ec	str	x0, [x19, #0x8]
000000000044e6f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000044e6f4	mov	x0, x20
000000000044e6f8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FragmentationAnalyzer::GetSelectedFragments() const`

- **符号原名**：`__ZNK21FragmentationAnalyzer20GetSelectedFragmentsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：80 行

```asm
000000000044e80c	stp	x26, x25, [sp, #-0x50]!
000000000044e810	stp	x24, x23, [sp, #0x10]
000000000044e814	stp	x22, x21, [sp, #0x20]
000000000044e818	stp	x20, x19, [sp, #0x30]
000000000044e81c	stp	x29, x30, [sp, #0x40]
000000000044e820	add	x29, sp, #0x40
000000000044e824	mov	x19, x8
000000000044e828	stp	xzr, xzr, [x8]
000000000044e82c	str	xzr, [x8, #0x10]
000000000044e830	ldp	x22, x8, [x0, #0x38]
000000000044e834	cmp	x22, x8
000000000044e838	b.eq	0x44e908
000000000044e83c	mov	x20, x0
000000000044e840	add	x21, x19, #0x10
000000000044e844	mov	x23, #0x7ffffffffffffff8
000000000044e848	mov	x24, #0x1fffffffffffffff
000000000044e84c	ldr	x8, [x22]
000000000044e850	ldrb	w9, [x8, #0x91]
000000000044e854	cbz	w9, 0x44e8f8
000000000044e858	ldp	x9, x10, [x19, #0x8]
000000000044e85c	cmp	x9, x10
000000000044e860	b.eq	0x44e870
000000000044e864	str	x8, [x9], #0x8
000000000044e868	str	x9, [x19, #0x8]
000000000044e86c	b	0x44e8f8
000000000044e870	ldr	x10, [x19]
000000000044e874	sub	x9, x9, x10
000000000044e878	asr	x25, x9, #3
000000000044e87c	add	x10, x25, #0x1
000000000044e880	lsr	x11, x10, #61
000000000044e884	cbnz	x11, 0x44e920
000000000044e888	asr	x11, x9, #2
000000000044e88c	cmp	x11, x10
000000000044e890	csel	x10, x11, x10, hi
000000000044e894	cmp	x9, x23
000000000044e898	csel	x1, x10, x24, lo
000000000044e89c	cbz	x1, 0x44e8b0
000000000044e8a0	mov	x0, x21
000000000044e8a4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP16MassSpecFragmentEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000044e8a8	ldr	x8, [x22]
000000000044e8ac	b	0x44e8b4
000000000044e8b0	mov	x0, #0x0
000000000044e8b4	add	x9, x0, x25, lsl #3
000000000044e8b8	mov	x10, x9
000000000044e8bc	str	x8, [x10], #0x8
000000000044e8c0	ldp	x11, x8, [x19]
000000000044e8c4	cmp	x8, x11
000000000044e8c8	b.eq	0x44e8e0
000000000044e8cc	ldr	x12, [x8, #-0x8]!
000000000044e8d0	str	x12, [x9, #-0x8]!
000000000044e8d4	cmp	x8, x11
000000000044e8d8	b.ne	0x44e8cc
000000000044e8dc	ldr	x8, [x19]
000000000044e8e0	add	x11, x0, x1, lsl #3
000000000044e8e4	stp	x9, x10, [x19]
000000000044e8e8	str	x11, [x19, #0x10]
000000000044e8ec	cbz	x8, 0x44e8f8
000000000044e8f0	mov	x0, x8
000000000044e8f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000044e8f8	add	x22, x22, #0x8
000000000044e8fc	ldr	x8, [x20, #0x40]
000000000044e900	cmp	x22, x8
000000000044e904	b.ne	0x44e84c
000000000044e908	ldp	x29, x30, [sp, #0x40]
000000000044e90c	ldp	x20, x19, [sp, #0x30]
000000000044e910	ldp	x22, x21, [sp, #0x20]
000000000044e914	ldp	x24, x23, [sp, #0x10]
000000000044e918	ldp	x26, x25, [sp], #0x50
000000000044e91c	ret
000000000044e920	mov	x0, x19
000000000044e924	bl	__ZNKSt3__16vectorIP16MassSpecFragmentNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
000000000044e928	brk	#0x1
000000000044e92c	b	0x44e930
000000000044e930	mov	x20, x0
000000000044e934	ldr	x0, [x19]
000000000044e938	cbz	x0, 0x44e944
000000000044e93c	str	x0, [x19, #0x8]
000000000044e940	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000044e944	mov	x0, x20
000000000044e948	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FragmentationAnalyzer::OnMouseDblClick(CDObject*)`

- **符号原名**：`__ZN21FragmentationAnalyzer15OnMouseDblClickEP8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：76 行

```asm
000000000044efb4	sub	sp, sp, #0xb0
000000000044efb8	stp	x22, x21, [sp, #0x80]
000000000044efbc	stp	x20, x19, [sp, #0x90]
000000000044efc0	stp	x29, x30, [sp, #0xa0]
000000000044efc4	add	x29, sp, #0xa0
000000000044efc8	mov	x20, x1
000000000044efcc	mov	x19, x0
000000000044efd0	sub	x8, x29, #0x38
000000000044efd4	bl	__ZNK21FragmentationAnalyzer20GetSelectedFragmentsEv
000000000044efd8	ldp	x21, x8, [x29, #-0x38]
000000000044efdc	cmp	x21, x8
000000000044efe0	b.eq	0x44f014
000000000044efe4	ldr	x22, [x21]
000000000044efe8	str	x20, [sp, #0x8]
000000000044efec	cbz	x20, 0x44f00c
000000000044eff0	add	x0, x22, #0x10
000000000044eff4	add	x1, sp, #0x8
000000000044eff8	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000044effc	add	x8, x22, #0x18
000000000044f000	cmp	x8, x0
000000000044f004	b.ne	0x44f030
000000000044f008	ldur	x8, [x29, #-0x30]
000000000044f00c	add	x21, x21, #0x8
000000000044f010	b	0x44efdc
000000000044f014	ldp	x9, x8, [x19, #0x38]
000000000044f018	cmp	x9, x8
000000000044f01c	b.eq	0x44f03c
000000000044f020	ldur	x0, [x8, #-0x8]
000000000044f024	mov	w1, #0x1
000000000044f028	bl	__ZN16MassSpecFragment11SetSelectedEb
000000000044f02c	b	0x44f03c
000000000044f030	mov	x0, x19
000000000044f034	mov	x1, #0x0
000000000044f038	bl	__ZN21FragmentationAnalyzer10SelectNoneEP8CDObject
000000000044f03c	mov	x0, x19
000000000044f040	bl	__ZN21FragmentationAnalyzer15UpdateSelectionEv
000000000044f044	str	xzr, [x19, #0x68]
000000000044f048	ldr	x0, [x19, #0x70]
000000000044f04c	bl	__ZNK4Page7GetPortEv
000000000044f050	mov	x2, x0
000000000044f054	ldr	x1, [x19, #0x70]
000000000044f058	add	x0, sp, #0x8
000000000044f05c	bl	__ZN17ObjectHighlighterC2EP4PageP10CwPortBase
000000000044f060	adrp	x8, 602 ; 0x6a9000
000000000044f064	add	x8, x8, #0xd08
000000000044f068	add	x8, x8, #0x10
000000000044f06c	str	x8, [sp, #0x8]
000000000044f070	add	x1, sp, #0x8
000000000044f074	mov	x0, x19
000000000044f078	bl	__ZNK21FragmentationAnalyzer14InvalidateRectERK21ObjectHighlighterBase
000000000044f07c	add	x0, sp, #0x8
000000000044f080	bl	__ZN17ObjectHighlighterD2Ev
000000000044f084	ldur	x0, [x29, #-0x38]
000000000044f088	cbz	x0, 0x44f094
000000000044f08c	stur	x0, [x29, #-0x30]
000000000044f090	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000044f094	ldp	x29, x30, [sp, #0xa0]
000000000044f098	ldp	x20, x19, [sp, #0x90]
000000000044f09c	ldp	x22, x21, [sp, #0x80]
000000000044f0a0	add	sp, sp, #0xb0
000000000044f0a4	ret
000000000044f0a8	b	0x44f0c8
000000000044f0ac	mov	x19, x0
000000000044f0b0	add	x0, sp, #0x8
000000000044f0b4	bl	__ZN17ObjectHighlighterD2Ev
000000000044f0b8	b	0x44f0cc
000000000044f0bc	b	0x44f0c8
000000000044f0c0	b	0x44f0c8
000000000044f0c4	b	0x44f0c8
000000000044f0c8	mov	x19, x0
000000000044f0cc	ldur	x0, [x29, #-0x38]
000000000044f0d0	cbz	x0, 0x44f0dc
000000000044f0d4	stur	x0, [x29, #-0x30]
000000000044f0d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000044f0dc	mov	x0, x19
000000000044f0e0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FragmentationAnalyzer::FragmentationAnalyzer(CDFragment*, CdSelection const&, FragmentationAnalyzerType)`

- **符号原名**：`__ZN21FragmentationAnalyzerC2EP10CDFragmentRK11CdSelection25FragmentationAnalyzerType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：67 行

```asm
000000000044d584	sub	sp, sp, #0x70
000000000044d588	stp	x28, x27, [sp, #0x10]
000000000044d58c	stp	x26, x25, [sp, #0x20]
000000000044d590	stp	x24, x23, [sp, #0x30]
000000000044d594	stp	x22, x21, [sp, #0x40]
000000000044d598	stp	x20, x19, [sp, #0x50]
000000000044d59c	stp	x29, x30, [sp, #0x60]
000000000044d5a0	add	x29, sp, #0x60
000000000044d5a4	str	w3, [sp, #0xc]
000000000044d5a8	mov	x23, x2
000000000044d5ac	mov	x24, x1
000000000044d5b0	mov	x20, x0
000000000044d5b4	mov	x26, x0
000000000044d5b8	str	xzr, [x26, #0x10]!
000000000044d5bc	adrp	x8, 603 ; 0x6a8000
000000000044d5c0	add	x8, x8, #0x5a8
000000000044d5c4	str	x8, [x0]
000000000044d5c8	mov	x19, x0
000000000044d5cc	str	x26, [x19, #0x8]!
000000000044d5d0	str	xzr, [x0, #0x18]
000000000044d5d4	mov	x27, x0
000000000044d5d8	str	xzr, [x27, #0x28]!
000000000044d5dc	mov	x21, x0
000000000044d5e0	str	x27, [x21, #0x20]!
000000000044d5e4	str	xzr, [x0, #0x30]
000000000044d5e8	mov	x28, x0
000000000044d5ec	str	xzr, [x28, #0x38]!
000000000044d5f0	stp	xzr, xzr, [x0, #0x40]
000000000044d5f4	mov	x22, x0
000000000044d5f8	str	xzr, [x22, #0x58]!
000000000044d5fc	mov	x25, x0
000000000044d600	str	x22, [x25, #0x50]!
000000000044d604	str	xzr, [x0, #0x60]
000000000044d608	adrp	x0, 458 ; 0x617000
000000000044d60c	add	x0, x0, #0x1b9 ; literal pool for: "fragmentationAutoUpdate"
000000000044d610	bl	__Z11GetPrefBoolPKc
000000000044d614	mov	x4, x0
000000000044d618	mov	x0, x20
000000000044d61c	mov	x1, x24
000000000044d620	mov	x2, x23
000000000044d624	ldr	w3, [sp, #0xc]
000000000044d628	bl	__ZN21FragmentationAnalyzer4InitEP10CDFragmentPK11CdSelection25FragmentationAnalyzerTypeb
000000000044d62c	mov	x0, x20
000000000044d630	ldp	x29, x30, [sp, #0x60]
000000000044d634	ldp	x20, x19, [sp, #0x50]
000000000044d638	ldp	x22, x21, [sp, #0x40]
000000000044d63c	ldp	x24, x23, [sp, #0x30]
000000000044d640	ldp	x26, x25, [sp, #0x20]
000000000044d644	ldp	x28, x27, [sp, #0x10]
000000000044d648	add	sp, sp, #0x70
000000000044d64c	ret
000000000044d650	mov	x23, x0
000000000044d654	ldr	x1, [x22]
000000000044d658	mov	x0, x25
000000000044d65c	bl	__ZNSt3__16__treeIP16MassSpecFragment15TransparentLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044d660	ldr	x0, [x28]
000000000044d664	cbz	x0, 0x44d670
000000000044d668	str	x0, [x20, #0x40]
000000000044d66c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000044d670	ldr	x1, [x27]
000000000044d674	mov	x0, x21
000000000044d678	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044d67c	ldr	x1, [x26]
000000000044d680	mov	x0, x19
000000000044d684	bl	__ZNSt3__16__treeIP17FragmentationLine15TransparentLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044d688	mov	x0, x23
000000000044d68c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FragmentationAnalyzer::GetAllSelectedAtomsAndBonds(CDObjectSet<CDAtom>&)`

- **符号原名**：`__ZN21FragmentationAnalyzer27GetAllSelectedAtomsAndBondsER11CDObjectSetI6CDAtomE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：64 行

```asm
000000000044eb3c	sub	sp, sp, #0x60
000000000044eb40	stp	x24, x23, [sp, #0x20]
000000000044eb44	stp	x22, x21, [sp, #0x30]
000000000044eb48	stp	x20, x19, [sp, #0x40]
000000000044eb4c	stp	x29, x30, [sp, #0x50]
000000000044eb50	add	x29, sp, #0x50
000000000044eb54	ldp	x21, x8, [x0, #0x38]
000000000044eb58	cmp	x21, x8
000000000044eb5c	b.eq	0x44ec08
000000000044eb60	mov	x19, x1
000000000044eb64	mov	x20, x0
000000000044eb68	mov	x8, sp
000000000044eb6c	add	x22, x8, #0x8
000000000044eb70	stp	xzr, xzr, [x22]
000000000044eb74	str	x22, [sp]
000000000044eb78	ldr	x8, [x21]
000000000044eb7c	add	x1, x8, #0x10
000000000044eb80	mov	x0, sp
000000000044eb84	bl	__ZN11CDObjectSetI6CDAtomE5UnionERKS_I8CDObjectE
000000000044eb88	ldr	x23, [sp]
000000000044eb8c	cmp	x23, x22
000000000044eb90	b.eq	0x44ebec
000000000044eb94	ldr	x8, [x23, #0x20]
000000000044eb98	ldrb	w9, [x8, #0x3b]
000000000044eb9c	cbz	w9, 0x44ebb4
000000000044eba0	str	x8, [sp, #0x18]
000000000044eba4	add	x1, sp, #0x18
000000000044eba8	add	x2, sp, #0x18
000000000044ebac	mov	x0, x19
000000000044ebb0	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000044ebb4	ldr	x9, [x23, #0x8]
000000000044ebb8	cbz	x9, 0x44ebcc
000000000044ebbc	mov	x8, x9
000000000044ebc0	ldr	x9, [x9]
000000000044ebc4	cbnz	x9, 0x44ebbc
000000000044ebc8	b	0x44ebe0
000000000044ebcc	ldr	x8, [x23, #0x10]
000000000044ebd0	ldr	x9, [x8]
000000000044ebd4	cmp	x9, x23
000000000044ebd8	mov	x23, x8
000000000044ebdc	b.ne	0x44ebcc
000000000044ebe0	mov	x23, x8
000000000044ebe4	cmp	x8, x22
000000000044ebe8	b.ne	0x44eb94
000000000044ebec	ldr	x1, [sp, #0x8]
000000000044ebf0	mov	x0, sp
000000000044ebf4	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044ebf8	add	x21, x21, #0x8
000000000044ebfc	ldr	x8, [x20, #0x40]
000000000044ec00	cmp	x21, x8
000000000044ec04	b.ne	0x44eb70
000000000044ec08	ldp	x29, x30, [sp, #0x50]
000000000044ec0c	ldp	x20, x19, [sp, #0x40]
000000000044ec10	ldp	x22, x21, [sp, #0x30]
000000000044ec14	ldp	x24, x23, [sp, #0x20]
000000000044ec18	add	sp, sp, #0x60
000000000044ec1c	ret
000000000044ec20	b	0x44ec24
000000000044ec24	mov	x19, x0
000000000044ec28	ldr	x1, [sp, #0x8]
000000000044ec2c	mov	x0, sp
000000000044ec30	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044ec34	mov	x0, x19
000000000044ec38	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FragmentationAnalyzer::DoHotKey(char, CDObject*)`

- **符号原名**：`__ZN21FragmentationAnalyzer8DoHotKeyEcP8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：63 行

```asm
000000000044e468	sub	sp, sp, #0x90
000000000044e46c	stp	x22, x21, [sp, #0x60]
000000000044e470	stp	x20, x19, [sp, #0x70]
000000000044e474	stp	x29, x30, [sp, #0x80]
000000000044e478	add	x29, sp, #0x80
000000000044e47c	mov	x19, x2
000000000044e480	mov	x21, x1
000000000044e484	mov	x20, x0
000000000044e488	ldr	x0, [x0, #0x70]
000000000044e48c	bl	__ZNK4Page7GetPortEv
000000000044e490	mov	x2, x0
000000000044e494	ldr	x1, [x20, #0x70]
000000000044e498	mov	x0, sp
000000000044e49c	bl	__ZN17ObjectHighlighterC2EP4PageP10CwPortBase
000000000044e4a0	adrp	x8, 603 ; 0x6a9000
000000000044e4a4	add	x8, x8, #0xd08
000000000044e4a8	add	x8, x8, #0x10
000000000044e4ac	str	x8, [sp]
000000000044e4b0	mov	x1, sp
000000000044e4b4	mov	x0, x20
000000000044e4b8	bl	__ZNK21FragmentationAnalyzer14InvalidateRectERK21ObjectHighlighterBase
000000000044e4bc	mov	x0, sp
000000000044e4c0	bl	__ZN17ObjectHighlighterD2Ev
000000000044e4c4	cbnz	x19, 0x44e4d8
000000000044e4c8	ldr	x8, [x20, #0x70]
000000000044e4cc	ldr	x0, [x8, #0x8]
000000000044e4d0	bl	__ZNK12DocumentBase15GetHotKeyObjectEv
000000000044e4d4	mov	x19, x0
000000000044e4d8	cmp	w21, #0x9
000000000044e4dc	b.eq	0x44e524
000000000044e4e0	cmp	w21, #0x7f
000000000044e4e4	b.ne	0x44e53c
000000000044e4e8	cbz	x19, 0x44e53c
000000000044e4ec	adrp	x1, 581 ; 0x693000
000000000044e4f0	add	x1, x1, #0x818
000000000044e4f4	adrp	x2, 594 ; 0x6a0000
000000000044e4f8	add	x2, x2, #0x230
000000000044e4fc	mov	x0, x19
000000000044e500	mov	x3, #0x0
000000000044e504	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000044e508	cbz	x0, 0x44e53c
000000000044e50c	ldrb	w8, [x0, #0x12e]
000000000044e510	cbz	w8, 0x44e53c
000000000044e514	ldr	x8, [x0]
000000000044e518	ldr	x8, [x8, #0x270]
000000000044e51c	blr	x8
000000000044e520	b	0x44e53c
000000000044e524	cbz	x19, 0x44e53c
000000000044e528	ldr	x2, [x20, #0x68]
000000000044e52c	cbz	x2, 0x44e53c
000000000044e530	mov	x0, x20
000000000044e534	mov	x1, x19
000000000044e538	bl	__ZN21FragmentationAnalyzer26IncrementFragmentSelectionEP8CDObjectP16MassSpecFragment
000000000044e53c	ldp	x29, x30, [sp, #0x80]
000000000044e540	ldp	x20, x19, [sp, #0x70]
000000000044e544	ldp	x22, x21, [sp, #0x60]
000000000044e548	add	sp, sp, #0x90
000000000044e54c	ret
000000000044e550	mov	x19, x0
000000000044e554	mov	x0, sp
000000000044e558	bl	__ZN17ObjectHighlighterD2Ev
000000000044e55c	mov	x0, x19
000000000044e560	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FragmentationAnalyzer::IncrementFragmentSelection(CDObject*, MassSpecFragment*)`

- **符号原名**：`__ZN21FragmentationAnalyzer26IncrementFragmentSelectionEP8CDObjectP16MassSpecFragment`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：60 行

```asm
000000000044e210	sub	sp, sp, #0x40
000000000044e214	stp	x22, x21, [sp, #0x10]
000000000044e218	stp	x20, x19, [sp, #0x20]
000000000044e21c	stp	x29, x30, [sp, #0x30]
000000000044e220	add	x29, sp, #0x30
000000000044e224	ldr	x22, [x0, #0x68]
000000000044e228	str	x1, [sp, #0x8]
000000000044e22c	cbz	x1, 0x44e2ec
000000000044e230	mov	x20, x2
000000000044e234	mov	x21, x1
000000000044e238	mov	x19, x0
000000000044e23c	add	x0, x22, #0x10
000000000044e240	add	x1, sp, #0x8
000000000044e244	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000044e248	add	x8, x22, #0x18
000000000044e24c	cmp	x8, x0
000000000044e250	b.eq	0x44e2ec
000000000044e254	mov	w0, #0x13
000000000044e258	bl	__Z14KB_TestKeyDownh
000000000044e25c	tbz	w0, #0x0, 0x44e28c
000000000044e260	mov	x0, x19
000000000044e264	bl	__ZN21FragmentationAnalyzer19GetPreviousFragmentEv
000000000044e268	mov	x22, x0
000000000044e26c	str	x21, [sp, #0x8]
000000000044e270	add	x0, x0, #0x10
000000000044e274	add	x1, sp, #0x8
000000000044e278	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000044e27c	add	x8, x22, #0x18
000000000044e280	cmp	x8, x0
000000000044e284	b.eq	0x44e260
000000000044e288	b	0x44e2b4
000000000044e28c	mov	x0, x19
000000000044e290	bl	__ZN21FragmentationAnalyzer15GetNextFragmentEv
000000000044e294	mov	x22, x0
000000000044e298	str	x21, [sp, #0x8]
000000000044e29c	add	x0, x0, #0x10
000000000044e2a0	add	x1, sp, #0x8
000000000044e2a4	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000044e2a8	add	x8, x22, #0x18
000000000044e2ac	cmp	x8, x0
000000000044e2b0	b.eq	0x44e28c
000000000044e2b4	ldr	x8, [x19, #0x68]
000000000044e2b8	ldr	x9, [x20, #0x20]
000000000044e2bc	ldr	x10, [x8, #0x20]
000000000044e2c0	cmp	x9, x10
000000000044e2c4	b.ne	0x44e2d8
000000000044e2c8	add	x1, x8, #0x10
000000000044e2cc	add	x0, x20, #0x10
000000000044e2d0	bl	__ZNK5CDSetI8CDObject16CDInstanceIDLessIS0_EE8ContainsERKS3_
000000000044e2d4	tbnz	w0, #0x0, 0x44e2ec
000000000044e2d8	ldr	x0, [x19, #0x70]
000000000044e2dc	bl	__ZNK4Page7GetPortEv
000000000044e2e0	ldr	x8, [x0]
000000000044e2e4	ldr	x8, [x8, #0xa8]
000000000044e2e8	blr	x8
000000000044e2ec	ldp	x29, x30, [sp, #0x30]
000000000044e2f0	ldp	x20, x19, [sp, #0x20]
000000000044e2f4	ldp	x22, x21, [sp, #0x10]
000000000044e2f8	add	sp, sp, #0x40
000000000044e2fc	ret
```

### `FragmentationAnalyzer::GetFragmentAssignmentTag(std::__1::basic_ostringstream<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)`

- **符号原名**：`__ZN21FragmentationAnalyzer24GetFragmentAssignmentTagERNSt3__119basic_ostringstreamIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
000000000044ff88	sub	sp, sp, #0x50
000000000044ff8c	stp	x22, x21, [sp, #0x20]
000000000044ff90	stp	x20, x19, [sp, #0x30]
000000000044ff94	stp	x29, x30, [sp, #0x40]
000000000044ff98	add	x29, sp, #0x40
000000000044ff9c	mov	x20, x1
000000000044ffa0	mov	x21, x0
000000000044ffa4	mov	w0, #0x2b0
000000000044ffa8	bl	0x5759bc ; symbol stub for: __Znwm
000000000044ffac	mov	x19, x0
000000000044ffb0	ldr	x21, [x21, #0x70]
000000000044ffb4	adrp	x1, 456 ; 0x617000
000000000044ffb8	add	x1, x1, #0x93b ; literal pool for: "/CS/CD/assign"
000000000044ffbc	add	x0, sp, #0x8
000000000044ffc0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000044ffc4	add	x2, sp, #0x8
000000000044ffc8	mov	x0, x19
000000000044ffcc	mov	x1, x21
000000000044ffd0	bl	__ZN11CDObjectTagC1EP4PageRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
000000000044ffd4	ldrsb	w8, [sp, #0x1f]
000000000044ffd8	tbz	w8, #0x1f, 0x44ffe4
000000000044ffdc	ldr	x0, [sp, #0x8]
000000000044ffe0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000044ffe4	mov	w8, #0x3
000000000044ffe8	str	w8, [x19, #0x240]
000000000044ffec	mov	w8, #0x100
000000000044fff0	strh	w8, [x19, #0x260]
000000000044fff4	add	x0, x20, #0x8
000000000044fff8	add	x8, sp, #0x8
000000000044fffc	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
0000000000450000	add	x1, sp, #0x8
0000000000450004	mov	x0, x19
0000000000450008	bl	__ZN11CDObjectTag11SetTagValueERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000045000c	ldrsb	w8, [sp, #0x1f]
0000000000450010	tbz	w8, #0x1f, 0x45001c
0000000000450014	ldr	x0, [sp, #0x8]
0000000000450018	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045001c	mov	x0, x19
0000000000450020	ldp	x29, x30, [sp, #0x40]
0000000000450024	ldp	x20, x19, [sp, #0x30]
0000000000450028	ldp	x22, x21, [sp, #0x20]
000000000045002c	add	sp, sp, #0x50
0000000000450030	ret
0000000000450034	mov	x20, x0
0000000000450038	ldrsb	w8, [sp, #0x1f]
000000000045003c	tbz	w8, #0x1f, 0x45006c
0000000000450040	ldr	x0, [sp, #0x8]
0000000000450044	b	0x450068
0000000000450048	mov	x20, x0
000000000045004c	ldrsb	w8, [sp, #0x1f]
0000000000450050	tbz	w8, #0x1f, 0x450064
0000000000450054	ldr	x0, [sp, #0x8]
0000000000450058	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045005c	b	0x450064
0000000000450060	mov	x20, x0
0000000000450064	mov	x0, x19
0000000000450068	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045006c	mov	x0, x20
0000000000450070	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FragmentationAnalyzer::UpdateSelection()`

- **符号原名**：`__ZN21FragmentationAnalyzer15UpdateSelectionEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：57 行

```asm
000000000044e9d0	sub	sp, sp, #0x70
000000000044e9d4	stp	x20, x19, [sp, #0x50]
000000000044e9d8	stp	x29, x30, [sp, #0x60]
000000000044e9dc	add	x29, sp, #0x60
000000000044e9e0	mov	x19, x0
000000000044e9e4	sub	x8, x29, #0x28
000000000044e9e8	stp	xzr, xzr, [x29, #-0x20]
000000000044e9ec	add	x8, x8, #0x8
000000000044e9f0	stur	x8, [x29, #-0x28]
000000000044e9f4	sub	x1, x29, #0x28
000000000044e9f8	bl	__ZN21FragmentationAnalyzer27GetAllSelectedAtomsAndBondsER11CDObjectSetI6CDAtomE
000000000044e9fc	add	x8, sp, #0x20
000000000044ea00	sub	x1, x29, #0x28
000000000044ea04	mov	x0, x19
000000000044ea08	bl	__ZN21FragmentationAnalyzer20GetSelectedFragmentsER11CDObjectSetI6CDAtomE
000000000044ea0c	ldr	x20, [sp, #0x20]
000000000044ea10	ldr	x8, [sp, #0x28]
000000000044ea14	cmp	x20, x8
000000000044ea18	b.eq	0x44ea30
000000000044ea1c	ldr	x0, [x20]
000000000044ea20	mov	w1, #0x1
000000000044ea24	bl	__ZN16MassSpecFragment11SetSelectedEb
000000000044ea28	add	x20, x20, #0x8
000000000044ea2c	b	0x44ea10
000000000044ea30	add	x8, sp, #0x8
000000000044ea34	sub	x1, x29, #0x28
000000000044ea38	mov	x0, x19
000000000044ea3c	bl	__ZN21FragmentationAnalyzer19GetLabeledFragmentsER11CDObjectSetI6CDAtomE
000000000044ea40	ldr	x0, [sp, #0x8]
000000000044ea44	cbz	x0, 0x44ea50
000000000044ea48	str	x0, [sp, #0x10]
000000000044ea4c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000044ea50	ldr	x0, [sp, #0x20]
000000000044ea54	cbz	x0, 0x44ea60
000000000044ea58	str	x0, [sp, #0x28]
000000000044ea5c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000044ea60	ldur	x1, [x29, #-0x20]
000000000044ea64	sub	x0, x29, #0x28
000000000044ea68	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044ea6c	ldp	x29, x30, [sp, #0x60]
000000000044ea70	ldp	x20, x19, [sp, #0x50]
000000000044ea74	add	sp, sp, #0x70
000000000044ea78	ret
000000000044ea7c	b	0x44ea8c
000000000044ea80	b	0x44ea84
000000000044ea84	mov	x19, x0
000000000044ea88	b	0x44eaa0
000000000044ea8c	mov	x19, x0
000000000044ea90	ldr	x0, [sp, #0x20]
000000000044ea94	cbz	x0, 0x44eaa0
000000000044ea98	str	x0, [sp, #0x28]
000000000044ea9c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000044eaa0	ldur	x1, [x29, #-0x20]
000000000044eaa4	sub	x0, x29, #0x28
000000000044eaa8	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044eaac	mov	x0, x19
000000000044eab0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FragmentationAnalyzer::OnObjectExit(ObjectHighlighterBase const&, CDObject*)`

- **符号原名**：`__ZN21FragmentationAnalyzer12OnObjectExitERK21ObjectHighlighterBaseP8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：57 行

```asm
000000000044fea4	sub	sp, sp, #0x70
000000000044fea8	stp	d9, d8, [sp, #0x30]
000000000044feac	stp	x22, x21, [sp, #0x40]
000000000044feb0	stp	x20, x19, [sp, #0x50]
000000000044feb4	stp	x29, x30, [sp, #0x60]
000000000044feb8	add	x29, sp, #0x60
000000000044febc	mov	x21, x2
000000000044fec0	mov	x20, x1
000000000044fec4	mov	x19, x0
000000000044fec8	ldr	x0, [x0, #0x70]
000000000044fecc	ldr	x22, [x0, #0x2b0]
000000000044fed0	bl	__ZNK4Page7GetPortEv
000000000044fed4	ldr	x8, [x0]
000000000044fed8	ldr	x9, [x8, #0x3a0]
000000000044fedc	add	x8, sp, #0x8
000000000044fee0	blr	x9
000000000044fee4	ldr	w8, [sp, #0x8]
000000000044fee8	scvtf	d0, w8
000000000044feec	mov	x0, x22
000000000044fef0	bl	__ZNK8DocScale17CurToInternXCoordEd
000000000044fef4	fmov	d8, d0
000000000044fef8	ldr	w8, [sp, #0xc]
000000000044fefc	scvtf	d0, w8
000000000044ff00	mov	x0, x22
000000000044ff04	bl	__ZNK8DocScale17CurToInternYCoordEd
000000000044ff08	stp	d8, d0, [sp, #0x18]
000000000044ff0c	str	xzr, [sp, #0x28]
000000000044ff10	ldr	x0, [x19, #0x70]
000000000044ff14	add	x1, sp, #0x18
000000000044ff18	mov	x2, #0x0
000000000044ff1c	bl	__ZNK4Page10FindObjectERKN2cs15PointTemplate3DIdEEPK8CDObject
000000000044ff20	cmp	x0, x21
000000000044ff24	b.eq	0x44ff70
000000000044ff28	ldp	x8, x9, [x19, #0x38]
000000000044ff2c	cmp	x8, x9
000000000044ff30	b.eq	0x44ff4c
000000000044ff34	ldr	x10, [x8]
000000000044ff38	ldrb	w11, [x10, #0x90]
000000000044ff3c	cbz	w11, 0x44ff44
000000000044ff40	strb	wzr, [x10, #0x90]
000000000044ff44	add	x8, x8, #0x8
000000000044ff48	b	0x44ff2c
000000000044ff4c	ldr	x0, [x19, #0x68]
000000000044ff50	cbz	x0, 0x44ff60
000000000044ff54	mov	x1, x20
000000000044ff58	bl	__ZN16MassSpecFragment11UnHighlightERK21ObjectHighlighterBase
000000000044ff5c	b	0x44ff6c
000000000044ff60	mov	x0, x19
000000000044ff64	mov	x1, x20
000000000044ff68	bl	__ZNK21FragmentationAnalyzer14InvalidateRectERK21ObjectHighlighterBase
000000000044ff6c	str	xzr, [x19, #0x68]
000000000044ff70	ldp	x29, x30, [sp, #0x60]
000000000044ff74	ldp	x20, x19, [sp, #0x50]
000000000044ff78	ldp	x22, x21, [sp, #0x40]
000000000044ff7c	ldp	d9, d8, [sp, #0x30]
000000000044ff80	add	sp, sp, #0x70
000000000044ff84	ret
```

### `FragmentationAnalyzer::FragmentationAnalyzer(CDFragment*, FragmentationAnalyzerType)`

- **符号原名**：`__ZN21FragmentationAnalyzerC2EP10CDFragment25FragmentationAnalyzerType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：56 行

```asm
000000000044d9fc	stp	x26, x25, [sp, #-0x50]!
000000000044da00	stp	x24, x23, [sp, #0x10]
000000000044da04	stp	x22, x21, [sp, #0x20]
000000000044da08	stp	x20, x19, [sp, #0x30]
000000000044da0c	stp	x29, x30, [sp, #0x40]
000000000044da10	add	x29, sp, #0x40
000000000044da14	mov	x3, x2
000000000044da18	mov	x20, x0
000000000044da1c	mov	x23, x0
000000000044da20	str	xzr, [x23, #0x10]!
000000000044da24	adrp	x8, 603 ; 0x6a8000
000000000044da28	add	x8, x8, #0x5a8
000000000044da2c	str	x8, [x0]
000000000044da30	mov	x19, x0
000000000044da34	str	x23, [x19, #0x8]!
000000000044da38	str	xzr, [x0, #0x18]
000000000044da3c	mov	x24, x0
000000000044da40	str	xzr, [x24, #0x28]!
000000000044da44	mov	x21, x0
000000000044da48	str	x24, [x21, #0x20]!
000000000044da4c	str	xzr, [x0, #0x30]
000000000044da50	mov	x25, x0
000000000044da54	str	xzr, [x25, #0x38]!
000000000044da58	stp	xzr, xzr, [x0, #0x40]
000000000044da5c	mov	x26, x0
000000000044da60	str	xzr, [x26, #0x58]!
000000000044da64	mov	x22, x0
000000000044da68	str	x26, [x22, #0x50]!
000000000044da6c	str	xzr, [x0, #0x60]
000000000044da70	mov	x2, #0x0
000000000044da74	mov	w4, #0x1
000000000044da78	bl	__ZN21FragmentationAnalyzer4InitEP10CDFragmentPK11CdSelection25FragmentationAnalyzerTypeb
000000000044da7c	mov	x0, x20
000000000044da80	ldp	x29, x30, [sp, #0x40]
000000000044da84	ldp	x20, x19, [sp, #0x30]
000000000044da88	ldp	x22, x21, [sp, #0x20]
000000000044da8c	ldp	x24, x23, [sp, #0x10]
000000000044da90	ldp	x26, x25, [sp], #0x50
000000000044da94	ret
000000000044da98	mov	x8, x22
000000000044da9c	mov	x22, x0
000000000044daa0	ldr	x1, [x26]
000000000044daa4	mov	x0, x8
000000000044daa8	bl	__ZNSt3__16__treeIP16MassSpecFragment15TransparentLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044daac	ldr	x0, [x25]
000000000044dab0	cbz	x0, 0x44dabc
000000000044dab4	str	x0, [x20, #0x40]
000000000044dab8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000044dabc	ldr	x1, [x24]
000000000044dac0	mov	x0, x21
000000000044dac4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044dac8	ldr	x1, [x23]
000000000044dacc	mov	x0, x19
000000000044dad0	bl	__ZNSt3__16__treeIP17FragmentationLine15TransparentLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044dad4	mov	x0, x22
000000000044dad8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FragmentationAnalyzer::HighlightSpectrumPeaks()`

- **符号原名**：`__ZN21FragmentationAnalyzer22HighlightSpectrumPeaksEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：46 行

```asm
000000000044f68c	sub	sp, sp, #0xb0
000000000044f690	stp	x22, x21, [sp, #0x80]
000000000044f694	stp	x20, x19, [sp, #0x90]
000000000044f698	stp	x29, x30, [sp, #0xa0]
000000000044f69c	add	x29, sp, #0xa0
000000000044f6a0	ldr	x20, [x0, #0x68]
000000000044f6a4	cbz	x20, 0x44f71c
000000000044f6a8	mov	x19, x0
000000000044f6ac	ldr	x21, [x0, #0x70]
000000000044f6b0	ldr	x8, [x21, #0x1638]
000000000044f6b4	cbz	x8, 0x44f71c
000000000044f6b8	mov	x0, x21
000000000044f6bc	bl	__ZNK4Page7GetPortEv
000000000044f6c0	mov	x2, x0
000000000044f6c4	add	x0, sp, #0x20
000000000044f6c8	mov	x1, x21
000000000044f6cc	bl	__ZN17ObjectHighlighterC2EP4PageP10CwPortBase
000000000044f6d0	adrp	x8, 602 ; 0x6a9000
000000000044f6d4	add	x8, x8, #0xd08
000000000044f6d8	add	x8, x8, #0x10
000000000044f6dc	str	x8, [sp, #0x20]
000000000044f6e0	add	x8, sp, #0x10
000000000044f6e4	mov	x0, x20
000000000044f6e8	bl	__ZNK16MassSpecFragment17GetHighlightColorEv
000000000044f6ec	mov	x0, sp
000000000044f6f0	add	x1, sp, #0x10
000000000044f6f4	bl	__ZN7CDColorC1ERKS_
000000000044f6f8	add	x0, sp, #0x20
000000000044f6fc	mov	x1, sp
000000000044f700	bl	__ZNK17ObjectHighlighter17SetHighlightColorE7CDColor
000000000044f704	add	x2, sp, #0x20
000000000044f708	mov	x0, x19
000000000044f70c	mov	x1, x20
000000000044f710	bl	__ZN21FragmentationAnalyzer21HighlightFragmentPeakEP16MassSpecFragmentRK21ObjectHighlighterBase
000000000044f714	add	x0, sp, #0x20
000000000044f718	bl	__ZN17ObjectHighlighterD2Ev
000000000044f71c	ldp	x29, x30, [sp, #0xa0]
000000000044f720	ldp	x20, x19, [sp, #0x90]
000000000044f724	ldp	x22, x21, [sp, #0x80]
000000000044f728	add	sp, sp, #0xb0
000000000044f72c	ret
000000000044f730	mov	x19, x0
000000000044f734	add	x0, sp, #0x20
000000000044f738	bl	__ZN17ObjectHighlighterD2Ev
000000000044f73c	mov	x0, x19
000000000044f740	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FragmentationAnalyzer::GetPreviousFragment()`

- **符号原名**：`__ZN21FragmentationAnalyzer19GetPreviousFragmentEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：45 行

```asm
000000000044e300	stp	x20, x19, [sp, #-0x20]!
000000000044e304	stp	x29, x30, [sp, #0x10]
000000000044e308	add	x29, sp, #0x10
000000000044e30c	ldp	x9, x8, [x0, #0x38]
000000000044e310	cmp	x9, x8
000000000044e314	b.eq	0x44e354
000000000044e318	mov	x19, x0
000000000044e31c	ldr	x20, [x0, #0x68]
000000000044e320	ldr	x0, [x9]
000000000044e324	cbz	x20, 0x44e39c
000000000044e328	ldr	x10, [x20, #0x20]
000000000044e32c	ldr	x11, [x0, #0x20]
000000000044e330	cmp	x10, x11
000000000044e334	b.ne	0x44e360
000000000044e338	add	x1, x0, #0x10
000000000044e33c	add	x0, x20, #0x10
000000000044e340	bl	__ZNK5CDSetI8CDObject16CDInstanceIDLessIS0_EE8ContainsERKS3_
000000000044e344	tbz	w0, #0x0, 0x44e35c
000000000044e348	ldr	x8, [x19, #0x40]
000000000044e34c	ldur	x0, [x8, #-0x8]
000000000044e350	b	0x44e39c
000000000044e354	mov	x0, #0x0
000000000044e358	b	0x44e3a0
000000000044e35c	ldp	x9, x8, [x19, #0x38]
000000000044e360	mov	x10, x8
000000000044e364	cmp	x9, x8
000000000044e368	b.eq	0x44e390
000000000044e36c	ldr	x10, [x9]
000000000044e370	cmp	x10, x20
000000000044e374	b.eq	0x44e38c
000000000044e378	add	x9, x9, #0x8
000000000044e37c	cmp	x9, x8
000000000044e380	b.ne	0x44e36c
000000000044e384	mov	x10, x8
000000000044e388	b	0x44e390
000000000044e38c	mov	x10, x9
000000000044e390	cmp	x10, x8
000000000044e394	b.eq	0x44e3ac
000000000044e398	ldur	x0, [x10, #-0x8]
000000000044e39c	str	x0, [x19, #0x68]
000000000044e3a0	ldp	x29, x30, [sp, #0x10]
000000000044e3a4	ldp	x20, x19, [sp], #0x20
000000000044e3a8	ret
000000000044e3ac	ldr	x0, [x19, #0x68]
000000000044e3b0	b	0x44e3a0
```

### `FragmentationAnalyzer::GetNextFragment()`

- **符号原名**：`__ZN21FragmentationAnalyzer15GetNextFragmentEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：45 行

```asm
000000000044e3b4	stp	x20, x19, [sp, #-0x20]!
000000000044e3b8	stp	x29, x30, [sp, #0x10]
000000000044e3bc	add	x29, sp, #0x10
000000000044e3c0	ldp	x8, x9, [x0, #0x38]
000000000044e3c4	cmp	x8, x9
000000000044e3c8	b.eq	0x44e408
000000000044e3cc	mov	x19, x0
000000000044e3d0	ldr	x20, [x0, #0x68]
000000000044e3d4	cbz	x20, 0x44e400
000000000044e3d8	ldur	x10, [x9, #-0x8]
000000000044e3dc	ldr	x11, [x20, #0x20]
000000000044e3e0	ldr	x12, [x10, #0x20]
000000000044e3e4	cmp	x11, x12
000000000044e3e8	b.ne	0x44e414
000000000044e3ec	add	x1, x10, #0x10
000000000044e3f0	add	x0, x20, #0x10
000000000044e3f4	bl	__ZNK5CDSetI8CDObject16CDInstanceIDLessIS0_EE8ContainsERKS3_
000000000044e3f8	ldr	x8, [x19, #0x38]
000000000044e3fc	tbz	w0, #0x0, 0x44e410
000000000044e400	ldr	x0, [x8]
000000000044e404	b	0x44e450
000000000044e408	mov	x0, #0x0
000000000044e40c	b	0x44e454
000000000044e410	ldr	x9, [x19, #0x40]
000000000044e414	mov	x10, x9
000000000044e418	cmp	x8, x9
000000000044e41c	b.eq	0x44e444
000000000044e420	ldr	x10, [x8]
000000000044e424	cmp	x10, x20
000000000044e428	b.eq	0x44e440
000000000044e42c	add	x8, x8, #0x8
000000000044e430	cmp	x8, x9
000000000044e434	b.ne	0x44e420
000000000044e438	mov	x10, x9
000000000044e43c	b	0x44e444
000000000044e440	mov	x10, x8
000000000044e444	cmp	x10, x9
000000000044e448	b.eq	0x44e460
000000000044e44c	ldr	x0, [x10, #0x8]
000000000044e450	str	x0, [x19, #0x68]
000000000044e454	ldp	x29, x30, [sp, #0x10]
000000000044e458	ldp	x20, x19, [sp], #0x20
000000000044e45c	ret
000000000044e460	ldr	x0, [x19, #0x68]
000000000044e464	b	0x44e454
```

### `FragmentationAnalyzer::~FragmentationAnalyzer()`

- **符号原名**：`__ZN21FragmentationAnalyzerD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：44 行

```asm
000000000044e148	stp	x20, x19, [sp, #-0x20]!
000000000044e14c	stp	x29, x30, [sp, #0x10]
000000000044e150	add	x29, sp, #0x10
000000000044e154	mov	x19, x0
000000000044e158	adrp	x8, 602 ; 0x6a8000
000000000044e15c	add	x8, x8, #0x5a8
000000000044e160	str	x8, [x0]
000000000044e164	ldr	x0, [x0, #0x70]
000000000044e168	bl	__ZNK4Page7GetPortEv
000000000044e16c	ldr	x8, [x0]
000000000044e170	ldr	x8, [x8, #0xa8]
000000000044e174	blr	x8
000000000044e178	ldp	x8, x20, [x19, #0x38]
000000000044e17c	cmp	x8, x20
000000000044e180	b.eq	0x44e1b0
000000000044e184	ldur	x0, [x20, #-0x8]
000000000044e188	cbz	x0, 0x44e198
000000000044e18c	ldr	x8, [x0]
000000000044e190	ldr	x8, [x8, #0x8]
000000000044e194	blr	x8
000000000044e198	stur	xzr, [x20, #-0x8]
000000000044e19c	ldp	x9, x8, [x19, #0x38]
000000000044e1a0	sub	x20, x8, #0x8
000000000044e1a4	str	x20, [x19, #0x40]
000000000044e1a8	cmp	x9, x20
000000000044e1ac	b.ne	0x44e184
000000000044e1b0	add	x0, x19, #0x50
000000000044e1b4	ldr	x1, [x19, #0x58]
000000000044e1b8	bl	__ZNSt3__16__treeIP16MassSpecFragment15TransparentLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044e1bc	ldr	x0, [x19, #0x38]
000000000044e1c0	cbz	x0, 0x44e1cc
000000000044e1c4	str	x0, [x19, #0x40]
000000000044e1c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000044e1cc	add	x0, x19, #0x20
000000000044e1d0	ldr	x1, [x19, #0x28]
000000000044e1d4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044e1d8	add	x0, x19, #0x8
000000000044e1dc	ldr	x1, [x19, #0x10]
000000000044e1e0	bl	__ZNSt3__16__treeIP17FragmentationLine15TransparentLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000044e1e4	mov	x0, x19
000000000044e1e8	ldp	x29, x30, [sp, #0x10]
000000000044e1ec	ldp	x20, x19, [sp], #0x20
000000000044e1f0	ret
000000000044e1f4	bl	___clang_call_terminate
```

### `FragmentationAnalyzer::HighlightAll(CDObject*)`

- **符号原名**：`__ZN21FragmentationAnalyzer12HighlightAllEP8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
000000000044e77c	sub	sp, sp, #0x50
000000000044e780	stp	x24, x23, [sp, #0x10]
000000000044e784	stp	x22, x21, [sp, #0x20]
000000000044e788	stp	x20, x19, [sp, #0x30]
000000000044e78c	stp	x29, x30, [sp, #0x40]
000000000044e790	add	x29, sp, #0x40
000000000044e794	ldp	x21, x8, [x0, #0x38]
000000000044e798	cmp	x21, x8
000000000044e79c	b.eq	0x44e7f4
000000000044e7a0	mov	x19, x1
000000000044e7a4	mov	x20, x0
000000000044e7a8	mov	w22, #0x1
000000000044e7ac	cbz	x19, 0x44e7d0
000000000044e7b0	ldr	x23, [x21]
000000000044e7b4	add	x0, x23, #0x10
000000000044e7b8	str	x19, [sp, #0x8]
000000000044e7bc	add	x1, sp, #0x8
000000000044e7c0	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000044e7c4	add	x8, x23, #0x18
000000000044e7c8	cmp	x8, x0
000000000044e7cc	b.eq	0x44e7e4
000000000044e7d0	ldr	x8, [x21]
000000000044e7d4	ldrb	w9, [x8, #0x90]
000000000044e7d8	cmp	w9, #0x1
000000000044e7dc	b.eq	0x44e7e4
000000000044e7e0	strb	w22, [x8, #0x90]
000000000044e7e4	add	x21, x21, #0x8
000000000044e7e8	ldr	x8, [x20, #0x40]
000000000044e7ec	cmp	x21, x8
000000000044e7f0	b.ne	0x44e7ac
000000000044e7f4	ldp	x29, x30, [sp, #0x40]
000000000044e7f8	ldp	x20, x19, [sp, #0x30]
000000000044e7fc	ldp	x22, x21, [sp, #0x20]
000000000044e800	ldp	x24, x23, [sp, #0x10]
000000000044e804	add	sp, sp, #0x50
000000000044e808	ret
```

### `FragmentationAnalyzer::SelectNone(CDObject*)`

- **符号原名**：`__ZN21FragmentationAnalyzer10SelectNoneEP8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：33 行

```asm
000000000044e94c	sub	sp, sp, #0x40
000000000044e950	stp	x22, x21, [sp, #0x10]
000000000044e954	stp	x20, x19, [sp, #0x20]
000000000044e958	stp	x29, x30, [sp, #0x30]
000000000044e95c	add	x29, sp, #0x30
000000000044e960	mov	x19, x0
000000000044e964	ldp	x21, x8, [x0, #0x38]
000000000044e968	cmp	x21, x8
000000000044e96c	b.eq	0x44e9b4
000000000044e970	mov	x20, x1
000000000044e974	cbz	x20, 0x44e998
000000000044e978	ldr	x22, [x21]
000000000044e97c	add	x0, x22, #0x10
000000000044e980	str	x20, [sp, #0x8]
000000000044e984	add	x1, sp, #0x8
000000000044e988	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000044e98c	add	x8, x22, #0x18
000000000044e990	cmp	x8, x0
000000000044e994	b.eq	0x44e9a4
000000000044e998	ldr	x0, [x21]
000000000044e99c	mov	w1, #0x0
000000000044e9a0	bl	__ZN16MassSpecFragment11SetSelectedEb
000000000044e9a4	add	x21, x21, #0x8
000000000044e9a8	ldr	x8, [x19, #0x40]
000000000044e9ac	cmp	x21, x8
000000000044e9b0	b.ne	0x44e974
000000000044e9b4	mov	x0, x19
000000000044e9b8	bl	__ZN21FragmentationAnalyzer15UpdateSelectionEv
000000000044e9bc	ldp	x29, x30, [sp, #0x30]
000000000044e9c0	ldp	x20, x19, [sp, #0x20]
000000000044e9c4	ldp	x22, x21, [sp, #0x10]
000000000044e9c8	add	sp, sp, #0x40
000000000044e9cc	ret
```

### `FragmentationAnalyzer::SelectAll(CDObject*)`

- **符号原名**：`__ZN21FragmentationAnalyzer9SelectAllEP8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：33 行

```asm
000000000044eab4	sub	sp, sp, #0x40
000000000044eab8	stp	x22, x21, [sp, #0x10]
000000000044eabc	stp	x20, x19, [sp, #0x20]
000000000044eac0	stp	x29, x30, [sp, #0x30]
000000000044eac4	add	x29, sp, #0x30
000000000044eac8	mov	x19, x0
000000000044eacc	ldp	x21, x8, [x0, #0x38]
000000000044ead0	cmp	x21, x8
000000000044ead4	b.eq	0x44eb1c
000000000044ead8	mov	x20, x1
000000000044eadc	cbz	x20, 0x44eb00
000000000044eae0	ldr	x22, [x21]
000000000044eae4	add	x0, x22, #0x10
000000000044eae8	str	x20, [sp, #0x8]
000000000044eaec	add	x1, sp, #0x8
000000000044eaf0	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000044eaf4	add	x8, x22, #0x18
000000000044eaf8	cmp	x8, x0
000000000044eafc	b.eq	0x44eb0c
000000000044eb00	ldr	x0, [x21]
000000000044eb04	mov	w1, #0x1
000000000044eb08	bl	__ZN16MassSpecFragment11SetSelectedEb
000000000044eb0c	add	x21, x21, #0x8
000000000044eb10	ldr	x8, [x19, #0x40]
000000000044eb14	cmp	x21, x8
000000000044eb18	b.ne	0x44eadc
000000000044eb1c	mov	x0, x19
000000000044eb20	bl	__ZN21FragmentationAnalyzer15UpdateSelectionEv
000000000044eb24	ldp	x29, x30, [sp, #0x30]
000000000044eb28	ldp	x20, x19, [sp, #0x20]
000000000044eb2c	ldp	x22, x21, [sp, #0x10]
000000000044eb30	add	sp, sp, #0x40
000000000044eb34	ret
```

### `FragmentationAnalyzer::HighlightNone(CDObject*)`

- **符号原名**：`__ZN21FragmentationAnalyzer13HighlightNoneEP8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
000000000044e6fc	sub	sp, sp, #0x40
000000000044e700	stp	x22, x21, [sp, #0x10]
000000000044e704	stp	x20, x19, [sp, #0x20]
000000000044e708	stp	x29, x30, [sp, #0x30]
000000000044e70c	add	x29, sp, #0x30
000000000044e710	ldp	x21, x8, [x0, #0x38]
000000000044e714	cmp	x21, x8
000000000044e718	b.eq	0x44e768
000000000044e71c	mov	x19, x1
000000000044e720	mov	x20, x0
000000000044e724	cbz	x19, 0x44e748
000000000044e728	ldr	x22, [x21]
000000000044e72c	add	x0, x22, #0x10
000000000044e730	str	x19, [sp, #0x8]
000000000044e734	add	x1, sp, #0x8
000000000044e738	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000044e73c	add	x8, x22, #0x18
000000000044e740	cmp	x8, x0
000000000044e744	b.eq	0x44e758
000000000044e748	ldr	x8, [x21]
000000000044e74c	ldrb	w9, [x8, #0x90]
000000000044e750	cbz	w9, 0x44e758
000000000044e754	strb	wzr, [x8, #0x90]
000000000044e758	add	x21, x21, #0x8
000000000044e75c	ldr	x8, [x20, #0x40]
000000000044e760	cmp	x21, x8
000000000044e764	b.ne	0x44e724
000000000044e768	ldp	x29, x30, [sp, #0x30]
000000000044e76c	ldp	x20, x19, [sp, #0x20]
000000000044e770	ldp	x22, x21, [sp, #0x10]
000000000044e774	add	sp, sp, #0x40
000000000044e778	ret
```

### `FragmentationAnalyzer::HighlightCurrentFragment(ObjectHighlighterBase const&, CDObject*, MassSpecFragment*)`

- **符号原名**：`__ZN21FragmentationAnalyzer24HighlightCurrentFragmentERK21ObjectHighlighterBaseP8CDObjectP16MassSpecFragment`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
000000000044f744	sub	sp, sp, #0x40
000000000044f748	stp	x22, x21, [sp, #0x10]
000000000044f74c	stp	x20, x19, [sp, #0x20]
000000000044f750	stp	x29, x30, [sp, #0x30]
000000000044f754	add	x29, sp, #0x30
000000000044f758	str	x2, [sp, #0x8]
000000000044f75c	cbz	x2, 0x44f7b0
000000000044f760	mov	x19, x3
000000000044f764	mov	x21, x1
000000000044f768	mov	x20, x0
000000000044f76c	add	x0, x3, #0x10
000000000044f770	add	x1, sp, #0x8
000000000044f774	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000044f778	add	x8, x19, #0x18
000000000044f77c	cmp	x8, x0
000000000044f780	b.eq	0x44f7b0
000000000044f784	ldrb	w8, [x19, #0x90]
000000000044f788	cbnz	w8, 0x44f7b0
000000000044f78c	mov	x0, x19
000000000044f790	mov	x1, x21
000000000044f794	bl	__ZN16MassSpecFragment9HighlightERK21ObjectHighlighterBase
000000000044f798	ldrb	w8, [x19, #0x90]
000000000044f79c	cmp	w8, #0x1
000000000044f7a0	b.eq	0x44f7ac
000000000044f7a4	mov	w8, #0x1
000000000044f7a8	strb	w8, [x19, #0x90]
000000000044f7ac	str	x19, [x20, #0x68]
000000000044f7b0	ldp	x29, x30, [sp, #0x30]
000000000044f7b4	ldp	x20, x19, [sp, #0x20]
000000000044f7b8	ldp	x22, x21, [sp, #0x10]
000000000044f7bc	add	sp, sp, #0x40
000000000044f7c0	ret
```

### `FragmentationAnalyzer::InvalidateRect(ObjectHighlighterBase const&) const`

- **符号原名**：`__ZNK21FragmentationAnalyzer14InvalidateRectERK21ObjectHighlighterBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
000000000044e564	sub	sp, sp, #0x30
000000000044e568	stp	x20, x19, [sp, #0x10]
000000000044e56c	stp	x29, x30, [sp, #0x20]
000000000044e570	add	x29, sp, #0x20
000000000044e574	mov	x19, x1
000000000044e578	add	x0, x0, #0x20
000000000044e57c	mov	x8, sp
000000000044e580	bl	0x574b10 ; symbol stub for: __ZNK11CDObjectSetI8CDObjectE10GetCurRectEv
000000000044e584	ldr	q0, [sp]
000000000044e588	adrp	x8, 333 ; 0x59b000
000000000044e58c	ldr	q1, [x8, #0x700]
000000000044e590	add.4s	v0, v0, v1
000000000044e594	str	q0, [sp]
000000000044e598	ldr	x8, [x19]
000000000044e59c	ldr	x8, [x8, #0x10]
000000000044e5a0	mov	x1, sp
000000000044e5a4	mov	x0, x19
000000000044e5a8	blr	x8
000000000044e5ac	ldp	x29, x30, [sp, #0x20]
000000000044e5b0	ldp	x20, x19, [sp, #0x10]
000000000044e5b4	add	sp, sp, #0x30
000000000044e5b8	ret
```

### `FragmentationAnalyzer::SetMode(FragmentationAnalyzerType)`

- **符号原名**：`__ZN21FragmentationAnalyzer7SetModeE25FragmentationAnalyzerType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
000000000044daf0	stp	x20, x19, [sp, #-0x20]!
000000000044daf4	stp	x29, x30, [sp, #0x10]
000000000044daf8	add	x29, sp, #0x10
000000000044dafc	ldr	w8, [x0, #0x80]
000000000044db00	cmp	w8, w1
000000000044db04	b.eq	0x44db30
000000000044db08	mov	x19, x0
000000000044db0c	str	w1, [x0, #0x80]
000000000044db10	adrp	x0, 458 ; 0x617000
000000000044db14	add	x0, x0, #0x1b9 ; literal pool for: "fragmentationAutoUpdate"
000000000044db18	bl	__Z11GetPrefBoolPKc
000000000044db1c	cbz	w0, 0x44db30
000000000044db20	mov	x0, x19
000000000044db24	ldp	x29, x30, [sp, #0x10]
000000000044db28	ldp	x20, x19, [sp], #0x20
000000000044db2c	b	__ZN21FragmentationAnalyzer16ProcessFragmentsEv
000000000044db30	ldp	x29, x30, [sp, #0x10]
000000000044db34	ldp	x20, x19, [sp], #0x20
000000000044db38	ret
```

### `FragmentationAnalyzer::GetInvalidationRect() const`

- **符号原名**：`__ZNK21FragmentationAnalyzer19GetInvalidationRectEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
000000000044fe6c	stp	x20, x19, [sp, #-0x20]!
000000000044fe70	stp	x29, x30, [sp, #0x10]
000000000044fe74	add	x29, sp, #0x10
000000000044fe78	mov	x19, x8
000000000044fe7c	add	x0, x0, #0x20
000000000044fe80	bl	0x574b10 ; symbol stub for: __ZNK11CDObjectSetI8CDObjectE10GetCurRectEv
000000000044fe84	ldr	q0, [x19]
000000000044fe88	adrp	x8, 332 ; 0x59b000
000000000044fe8c	ldr	q1, [x8, #0x700]
000000000044fe90	add.4s	v0, v0, v1
000000000044fe94	str	q0, [x19]
000000000044fe98	ldp	x29, x30, [sp, #0x10]
000000000044fe9c	ldp	x20, x19, [sp], #0x20
000000000044fea0	ret
```

### `FragmentationAnalyzer::~FragmentationAnalyzer()`

- **符号原名**：`__ZN21FragmentationAnalyzerD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000044e1fc	stp	x29, x30, [sp, #-0x10]!
000000000044e200	mov	x29, sp
000000000044e204	bl	__ZN21FragmentationAnalyzerD2Ev
000000000044e208	ldp	x29, x30, [sp], #0x10
000000000044e20c	b	0x5759a4 ; symbol stub for: __ZdlPv
```

