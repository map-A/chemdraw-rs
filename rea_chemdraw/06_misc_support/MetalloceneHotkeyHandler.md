# 类反汇编规范：`MetalloceneHotkeyHandler`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MetalloceneHotkeyHandler::MetalloceneHotkeyHandler(CDAtom&, std::__1::vector<CDBond*, std::__1::allocator<CDBond*>>&)` | 39 | Complex |
| `MetalloceneHotkeyHandler::MetalloceneHotkeyHandler(CDAtom&, std::__1::vector<CDBond*, std::__1::allocator<CDBond*>>&)` | 1 | Trivial/Inline |
| `MetalloceneHotkeyHandler::SproutStructure(MetalloceneHotkeyHandler::SproutStructureType)` | 472 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MetalloceneHotkeyHandler::SproutStructure(MetalloceneHotkeyHandler::SproutStructureType)`

- **符号原名**：`__ZN24MetalloceneHotkeyHandler15SproutStructureENS_19SproutStructureTypeE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：472 行

```asm
00000000003b6694	stp	d13, d12, [sp, #-0x80]!
00000000003b6698	stp	d11, d10, [sp, #0x10]
00000000003b669c	stp	d9, d8, [sp, #0x20]
00000000003b66a0	stp	x26, x25, [sp, #0x30]
00000000003b66a4	stp	x24, x23, [sp, #0x40]
00000000003b66a8	stp	x22, x21, [sp, #0x50]
00000000003b66ac	stp	x20, x19, [sp, #0x60]
00000000003b66b0	stp	x29, x30, [sp, #0x70]
00000000003b66b4	add	x29, sp, #0x70
00000000003b66b8	sub	sp, sp, #0x530
00000000003b66bc	ldrb	w8, [x0, #0x11]
00000000003b66c0	cbz	w8, 0x3b6b68
00000000003b66c4	mov	x22, x1
00000000003b66c8	mov	x21, x0
00000000003b66cc	ldr	x20, [x0]
00000000003b66d0	ldr	x19, [x20, #0x70]
00000000003b66d4	stp	xzr, xzr, [x29, #-0x88]
00000000003b66d8	stur	xzr, [x29, #-0x78]
00000000003b66dc	cmp	w1, #0x1
00000000003b66e0	b.ne	0x3b66f0
00000000003b66e4	adrp	x1, 634 ; 0x630000
00000000003b66e8	add	x1, x1, #0x2c9 ; literal pool for: "<CDXML BoundingBox=\"239.68 268.28 298.32 297.34\" WindowPosition=\"0 0\" WindowSize=\"0 0\" FractionalWidths=\"yes\" InterpretChemically=\"yes\" ShowAtomQuery=\"yes\" ShowAtomStereo=\"no\" ShowAtomEnhancedStereo=\"yes\" ShowAtomNumber=\"no\" ShowResidueID=\"no\" ShowBondQuery=\"yes\" ShowBondRxn=\"yes\" ShowBondStereo=\"no\" ShowTerminalCarbonLabels=\"no\" ShowNonTerminalCarbonLabels=\"no\" HideImplicitHydrogens=\"no\" LabelFont=\"21\" LabelSize=\"10\" LabelFace=\"96\" CaptionFont=\"20\" CaptionSize=\"12\" HashSpacing=\"2.70\" MarginWidth=\"2\" LineWidth=\"1\" BoldWidth=\"4\" BondLength=\"30\" BondSpacing=\"12\" ChainAngle=\"120\" LabelJustification=\"Auto\" CaptionJustification=\"Left\" AminoAcidTermini=\"HOH\" ShowSequenceTermini=\"yes\" ShowSequenceBonds=\"yes\" ShowSequenceUnlinkedBranches=\"no\" ResidueWrapCount=\"40\" ResidueBlockCount=\"10\" ResidueZigZag=\"yes\" NumberResidueBlocks=\"no\" color=\"0\" bgcolor=\"1\"><colortable><color r=\"1\" g=\"1\" b=\"1\"/><color r=\"0\" g=\"0\" b=\"0\"/></colortable><page id=\"16\" BoundingBox=\"0 0 523 770\" HeaderPosition=\"36\" FooterPosition=\"36\" PrintTrimMarks=\"yes\" HeightPages=\"1\" WidthPages=\"1\"><fragment id=\"14\" BoundingBox=\"239.68 268.28 298.32 297.34\" Z=\"2\"><n id=\"2\" p=\"251.45 268.78\" Z=\"3\" IgnoreWarnings=\"yes\" AS=\"N\" /><n id=\"3\" p=\"240.45 284.53\" Z=\"4\" IgnoreWarnings=\"yes\" AS=\"N\" /><n id=\"4\" p=\"269.13 294.09\" Z=\"5\" IgnoreWarnings=\"yes\" AS=\"N\" /><n id=\"5\" p=\"297.56 284.53\" Z=\"6\" IgnoreWarnings=\"yes\" AS=\"N\" /><n id=\"6\" p=\"286.72 268.78\" Z=\"7\" IgnoreWarnings=\"yes\" AS=\"N\" /><b id=\"7\" Z=\"8\" IgnoreWarnings=\"yes\" B=\"2\" E=\"3\" Order=\"1.5\" BS=\"N\" /><b id=\"8\" Z=\"9\" IgnoreWarnings=\"yes\" B=\"3\" E=\"4\" Order=\"1.5\" Display=\"WedgeBegin\" BS=\"N\" /><b id=\"9\" Z=\"10\" IgnoreWarnings=\"yes\" B=\"4\" E=\"5\" Order=\"1.5\" Display=\"WedgeEnd\" BS=\"N\" /><b id=\"10\" Z=\"11\" IgnoreWarnings=\"yes\" B=\"5\" E=\"6\" Order=\"1.5\" BS=\"N\" /><b id=\"11\" Z=\"12\" IgnoreWarnings=\"yes\" B=\"2\" E=\"6\" Order=\"1.5\" BS=\"N\" /><curve id=\"12\" Z=\"13\" IgnoreWarnings=\"yes\" CurveType=\"1\" ArrowheadType=\"Solid\" Closed=\"yes\" CurvePoints=\"258.84 286.22 269.13 286.22 279.41 286.22 287.68 282.84 287.68 278.74 287.68 274.64 279.41 271.27 269.13 271.27 258.84 271.27 250.57 274.64 250.57 278.74 250.57 282.84\" /></fragment></page></CDXML>"
00000000003b66ec	b	0x3b66fc
00000000003b66f0	cbnz	w22, 0x3b6704
00000000003b66f4	adrp	x1, 634 ; 0x630000
00000000003b66f8	add	x1, x1, #0xb2f ; literal pool for: "<CDXML BoundingBox=\"228.22 528.83 289.59 558.91\" WindowPosition=\"0 0\" WindowSize=\"0 0\" FractionalWidths=\"yes\" InterpretChemically=\"yes\" ShowAtomQuery=\"yes\" ShowAtomStereo=\"no\" ShowAtomEnhancedStereo=\"yes\" ShowAtomNumber=\"no\" ShowResidueID=\"no\" ShowBondQuery=\"yes\" ShowBondRxn=\"yes\" ShowBondStereo=\"no\" ShowTerminalCarbonLabels=\"no\" ShowNonTerminalCarbonLabels=\"no\" HideImplicitHydrogens=\"no\" LabelFont=\"21\" LabelSize=\"10\" LabelFace=\"96\" CaptionFont=\"20\" CaptionSize=\"12\" HashSpacing=\"2.70\" MarginWidth=\"2\" LineWidth=\"1\" BoldWidth=\"4\" BondLength=\"30\" BondSpacing=\"12\" ChainAngle=\"120\" LabelJustification=\"Auto\" CaptionJustification=\"Left\" AminoAcidTermini=\"HOH\" ShowSequenceTermini=\"yes\" ShowSequenceBonds=\"yes\" ShowSequenceUnlinkedBranches=\"no\" ResidueWrapCount=\"40\" ResidueBlockCount=\"10\" ResidueZigZag=\"yes\" NumberResidueBlocks=\"no\" color=\"0\" bgcolor=\"1\" RxnAutonumberStart=\"1\" RxnAutonumberConditions=\"no\" RxnAutonumberStyle=\"Roman\" RxnAutonumberFormat=\"(#)\"><colortable><color r=\"1\" g=\"1\" b=\"1\"/><color r=\"0\" g=\"0\" b=\"0\"/></colortable><page id=\"471\" BoundingBox=\"0 0 523 770\" HeaderPosition=\"36\" FooterPosition=\"36\" PrintTrimMarks=\"yes\" HeightPages=\"1\" WidthPages=\"1\"><fragment id=\"456\" BoundingBox=\"228.22 528.83 289.59 558.91\" Z=\"17\"><n id=\"457\" p=\"243.49 529.37\" Z=\"15\" IgnoreWarnings=\"yes\" AS=\"N\" /><n id=\"458\" p=\"228.91 543.16\" Z=\"16\" IgnoreWarnings=\"yes\" AS=\"N\" /><n id=\"459\" p=\"244.31 556.91\" Z=\"18\" IgnoreWarnings=\"yes\" AS=\"N\" /><n id=\"460\" p=\"274.31 556.87\" Z=\"19\" IgnoreWarnings=\"yes\" AS=\"N\" /><n id=\"461\" p=\"288.90 543.08\" Z=\"20\" IgnoreWarnings=\"yes\" AS=\"N\" /><n id=\"462\" p=\"273.49 529.33\" Z=\"21\" IgnoreWarnings=\"yes\" AS=\"N\" /><b id=\"463\" Z=\"22\" IgnoreWarnings=\"yes\" B=\"457\" E=\"458\" Order=\"1.5\" BS=\"N\" /><b id=\"464\" Z=\"23\" IgnoreWarnings=\"yes\" B=\"458\" E=\"459\" Order=\"1.5\" Display=\"WedgeBegin\" BS=\"N\" /><b id=\"465\" Z=\"24\" IgnoreWarnings=\"yes\" B=\"459\" E=\"460\" Order=\"1.5\" Display=\"Bold\" BS=\"N\" /><b id=\"466\" Z=\"25\" IgnoreWarnings=\"yes\" B=\"460\" E=\"461\" Order=\"1.5\" Display=\"WedgeEnd\" BS=\"N\" /><b id=\"467\" Z=\"26\" IgnoreWarnings=\"yes\" B=\"461\" E=\"462\" Order=\"1.5\" BS=\"N\" /><b id=\"468\" Z=\"27\" IgnoreWarnings=\"yes\" B=\"462\" E=\"457\" Order=\"1.5\" BS=\"N\" /><graphic id=\"469\" BoundingBox=\"276.89 548.51 258.88 543.07\" Z=\"28\" IgnoreWarnings=\"yes\" GraphicType=\"Oval\" OvalType=\"\" Center3D=\"258.88 543.07 0\" MajorAxisEnd3D=\"276.89 548.51 0\" MinorAxisEnd3D=\"248.85 552.55 0\" /></fragment></page></CDXML>"
00000000003b66fc	sub	x0, x29, #0x88
00000000003b6700	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000003b6704	ldurb	w8, [x29, #-0x71]
00000000003b6708	sxtb	w9, w8
00000000003b670c	ldur	x10, [x29, #-0x80]
00000000003b6710	cmp	w9, #0x0
00000000003b6714	csel	x8, x10, x8, lt
00000000003b6718	cbz	x8, 0x3b6b90
00000000003b671c	ldrb	w8, [x21, #0x10]
00000000003b6720	cbz	w8, 0x3b6830
00000000003b6724	ldr	x23, [x21, #0x8]
00000000003b6728	ldr	x21, [x20, #0x70]
00000000003b672c	ldr	x8, [x20]
00000000003b6730	ldr	x9, [x8, #0x1f8]
00000000003b6734	add	x8, sp, #0x2c0
00000000003b6738	mov	x0, x20
00000000003b673c	blr	x9
00000000003b6740	add	x2, sp, #0x2c0
00000000003b6744	mov	x0, x21
00000000003b6748	mov	x1, x20
00000000003b674c	mov	w3, #0x1
00000000003b6750	bl	__Z8DropBondP4PageP6CDAtomRKN2cs15PointTemplate3DIdEEb
00000000003b6754	mov	x21, x0
00000000003b6758	mov	x0, x23
00000000003b675c	ldr	x9, [x0, #0x10]!
00000000003b6760	ldur	x8, [x0, #-0x8]
00000000003b6764	cmp	x8, x9
00000000003b6768	b.eq	0x3b6778
00000000003b676c	str	x21, [x8], #0x8
00000000003b6770	str	x8, [x23, #0x8]
00000000003b6774	b	0x3b67fc
00000000003b6778	ldr	x9, [x23]
00000000003b677c	sub	x8, x8, x9
00000000003b6780	asr	x24, x8, #3
00000000003b6784	add	x9, x24, #0x1
00000000003b6788	lsr	x10, x9, #61
00000000003b678c	cbnz	x10, 0x3b6cbc
00000000003b6790	asr	x10, x8, #2
00000000003b6794	cmp	x10, x9
00000000003b6798	csel	x9, x10, x9, hi
00000000003b679c	mov	x10, #0x7ffffffffffffff8
00000000003b67a0	mov	x11, #0x1fffffffffffffff
00000000003b67a4	cmp	x8, x10
00000000003b67a8	csel	x1, x9, x11, lo
00000000003b67ac	cbz	x1, 0x3b67b8
00000000003b67b0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP6CDBondEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000003b67b4	b	0x3b67bc
00000000003b67b8	mov	x0, #0x0
00000000003b67bc	add	x9, x0, x24, lsl #3
00000000003b67c0	add	x8, x0, x1, lsl #3
00000000003b67c4	mov	x10, x9
00000000003b67c8	str	x21, [x10], #0x8
00000000003b67cc	ldp	x11, x0, [x23]
00000000003b67d0	cmp	x0, x11
00000000003b67d4	b.eq	0x3b67ec
00000000003b67d8	ldr	x12, [x0, #-0x8]!
00000000003b67dc	str	x12, [x9, #-0x8]!
00000000003b67e0	cmp	x0, x11
00000000003b67e4	b.ne	0x3b67d8
00000000003b67e8	ldr	x0, [x23]
00000000003b67ec	stp	x9, x10, [x23]
00000000003b67f0	str	x8, [x23, #0x10]
00000000003b67f4	cbz	x0, 0x3b67fc
00000000003b67f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003b67fc	ldr	x8, [x20, #0x70]
00000000003b6800	ldr	x0, [x8, #0x8]
00000000003b6804	ldp	x8, x9, [x21, #0xf0]
00000000003b6808	cmp	x9, x20
00000000003b680c	csel	x10, x8, xzr, eq
00000000003b6810	cmp	x8, x20
00000000003b6814	csel	x1, x9, x10, eq
00000000003b6818	bl	__ZN12DocumentBase15SetHotKeyObjectEP8CDObject
00000000003b681c	ldp	x8, x9, [x21, #0xf0]
00000000003b6820	cmp	x9, x20
00000000003b6824	csel	x10, x8, xzr, eq
00000000003b6828	cmp	x8, x20
00000000003b682c	csel	x20, x9, x10, eq
00000000003b6830	mov	x0, x20
00000000003b6834	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000003b6838	ldp	x9, x8, [x0]
00000000003b683c	sub	x8, x8, x9
00000000003b6840	cmp	x8, #0x8
00000000003b6844	b.ne	0x3b6bf4
00000000003b6848	mov	x0, x20
00000000003b684c	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000003b6850	ldr	x8, [x0]
00000000003b6854	ldr	x23, [x8]
00000000003b6858	ldp	x8, x9, [x23, #0xf0]
00000000003b685c	cmp	x9, x20
00000000003b6860	csel	x10, x8, xzr, eq
00000000003b6864	cmp	x8, x20
00000000003b6868	csel	x21, x9, x10, eq
00000000003b686c	b.eq	0x3b68c4
00000000003b6870	add	x25, x23, #0x250
00000000003b6874	ldrb	w8, [x23, #0x268]
00000000003b6878	cbnz	w8, 0x3b6884
00000000003b687c	mov	x0, x25
00000000003b6880	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000003b6884	ldr	d8, [x23, #0x258]
00000000003b6888	add	x24, x23, #0x1f0
00000000003b688c	ldrb	w8, [x23, #0x208]
00000000003b6890	cbnz	w8, 0x3b689c
00000000003b6894	mov	x0, x24
00000000003b6898	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000003b689c	ldr	d9, [x23, #0x1f8]
00000000003b68a0	ldrb	w8, [x23, #0x268]
00000000003b68a4	cbnz	w8, 0x3b68b0
00000000003b68a8	mov	x0, x25
00000000003b68ac	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000003b68b0	fsub	d8, d8, d9
00000000003b68b4	ldr	d9, [x23, #0x250]
00000000003b68b8	ldrb	w8, [x23, #0x208]
00000000003b68bc	cbnz	w8, 0x3b691c
00000000003b68c0	b	0x3b6914
00000000003b68c4	add	x25, x23, #0x1f0
00000000003b68c8	ldrb	w8, [x23, #0x208]
00000000003b68cc	cbnz	w8, 0x3b68d8
00000000003b68d0	mov	x0, x25
00000000003b68d4	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000003b68d8	ldr	d8, [x23, #0x1f8]
00000000003b68dc	add	x24, x23, #0x250
00000000003b68e0	ldrb	w8, [x23, #0x268]
00000000003b68e4	cbnz	w8, 0x3b68f0
00000000003b68e8	mov	x0, x24
00000000003b68ec	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000003b68f0	ldr	d9, [x23, #0x258]
00000000003b68f4	ldrb	w8, [x23, #0x208]
00000000003b68f8	cbnz	w8, 0x3b6904
00000000003b68fc	mov	x0, x25
00000000003b6900	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000003b6904	fsub	d8, d8, d9
00000000003b6908	ldr	d9, [x23, #0x1f0]
00000000003b690c	ldrb	w8, [x23, #0x268]
00000000003b6910	cbnz	w8, 0x3b691c
00000000003b6914	mov	x0, x24
00000000003b6918	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000003b691c	ldr	d0, [x24]
00000000003b6920	fsub	d1, d9, d0
00000000003b6924	fmov	d0, d8
00000000003b6928	bl	0x575b54 ; symbol stub for: _atan2
00000000003b692c	fmov	d8, d0
00000000003b6930	ldr	x0, [x19, #0x8]
00000000003b6934	bl	__ZN12DocumentBase15ClearNewObjectsEv
00000000003b6938	cmp	w22, #0x1
00000000003b693c	b.ne	0x3b6958
00000000003b6940	fcmp	d8, #0.0
00000000003b6944	b.hi	0x3b6958
00000000003b6948	adrp	x1, 635 ; 0x631000
00000000003b694c	add	x1, x1, #0x555 ; literal pool for: "<CDXML \306\222BoundingBox=\"209.86 188.64 270.14 211.94\" WindowPosition=\"0 0\" WindowSize=\"0 0\" FractionalWidths=\"yes\" InterpretChemically=\"yes\" ShowAtomQuery=\"yes\" ShowAtomStereo=\"no\" ShowAtomEnhancedStereo=\"yes\" ShowAtomNumber=\"no\" ShowResidueID=\"no\" ShowBondQuery=\"yes\" ShowBondRxn=\"yes\" ShowBondStereo=\"no\" ShowTerminalCarbonLabels=\"no\" ShowNonTerminalCarbonLabels=\"no\" HideImplicitHydrogens=\"no\" LabelFont=\"21\" LabelSize=\"10\" LabelFace=\"96\" CaptionFont=\"20\" CaptionSize=\"12\" HashSpacing=\"2.70\" MarginWidth=\"2\" LineWidth=\"1\" BoldWidth=\"4\" BondLength=\"30\" BondSpacing=\"12\" ChainAngle=\"120\" LabelJustification=\"Auto\" CaptionJustification=\"Left\" AminoAcidTermini=\"HOH\" ShowSequenceTermini=\"yes\" ShowSequenceBonds=\"yes\" ShowSequenceUnlinkedBranches=\"no\" ResidueWrapCount=\"40\" ResidueBlockCount=\"10\" ResidueZigZag=\"yes\" NumberResidueBlocks=\"no\" color=\"0\" bgcolor=\"1\"><colortable><color r=\"1\" g=\"1\" b=\"1\"/><color r=\"0\" g=\"0\" b=\"0\"/></colortable><page id=\"229\" BoundingBox=\"0 0 523 770\" HeaderPosition=\"36\" FooterPosition=\"36\" PrintTrimMarks=\"yes\" HeightPages=\"1\" WidthPages=\"1\"><fragment id=\"216\" BoundingBox=\"209.86 188.64 270.14 211.94\" Z=\"36\"><n id=\"217\" p=\"210.63 196.89\" Z=\"37\" IgnoreWarnings=\"yes\" AS=\"N\" /><n id=\"218\" p=\"221.27 209.94\" Z=\"38\" IgnoreWarnings=\"yes\" AS=\"N\" /><n id=\"219\" p=\"257.60 209.94\" Z=\"39\" IgnoreWarnings=\"yes\" AS=\"N\" /><n id=\"220\" p=\"269.33 197.30\" Z=\"40\" IgnoreWarnings=\"yes\" AS=\"N\" /><n id=\"221\" p=\"240.46 189.16\" Z=\"41\" IgnoreWarnings=\"yes\" AS=\"N\" /><b id=\"222\" Z=\"42\" IgnoreWarnings=\"yes\" B=\"217\" E=\"218\" Order=\"1.5\" Display=\"WedgeBegin\" BS=\"N\" /><b id=\"223\" Z=\"43\" IgnoreWarnings=\"yes\" B=\"218\" E=\"219\" Order=\"1.5\" Display=\"Bold\" BS=\"N\" /><b id=\"224\" Z=\"44\" IgnoreWarnings=\"yes\" B=\"219\" E=\"220\" Order=\"1.5\" Display=\"WedgeEnd\" BS=\"N\" /><b id=\"225\" Z=\"45\" IgnoreWarnings=\"yes\" B=\"220\" E=\"221\" Order=\"1.5\" BS=\"N\" /><b id=\"226\" Z=\"46\" IgnoreWarnings=\"yes\" B=\"217\" E=\"221\" Order=\"1.5\" BS=\"N\" /><curve id=\"227\" Z=\"47\" IgnoreWarnings=\"yes\" CurveType=\"1\" ArrowheadType=\"Solid\" Closed=\"yes\" CurvePoints=\"229.37 205.94 239.91 205.94 250.46 205.94 259.15 203.08 259.15 199.62 259.15 196.12 250.46 193.25 239.91 193.25 229.37 193.25 220.73 196.12 220.73 199.62 220.73 203.08\" /></fragment></page></CDXML>"
00000000003b6950	sub	x0, x29, #0x88
00000000003b6954	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000003b6958	sub	x1, x29, #0x88
00000000003b695c	mov	x0, x19
00000000003b6960	mov	w2, #0x784d
00000000003b6964	movk	w2, #0x4364, lsl #16
00000000003b6968	mov	w3, #0x0
00000000003b696c	mov	w4, #0x4
00000000003b6970	mov	x5, #0x0
00000000003b6974	mov	w6, #0x0
00000000003b6978	bl	__Z9PasteFromP4PageRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE14FinderFileTypeb15PastePreferencePSA_b
00000000003b697c	ldr	x8, [x19, #0x8]
00000000003b6980	add	x2, x8, #0x200
00000000003b6984	add	x0, sp, #0x2c0
00000000003b6988	mov	x1, x19
00000000003b698c	mov	w3, #0x0
00000000003b6990	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
00000000003b6994	fcmp	d8, #0.0
00000000003b6998	b.hi	0x3b69ac
00000000003b699c	adrp	x8, 466 ; 0x588000
00000000003b69a0	ldr	d0, [x8, #0x580]
00000000003b69a4	add	x0, sp, #0x2c0
00000000003b69a8	bl	__ZNK11CdSelection6RotateEd
00000000003b69ac	add	x0, sp, #0x2c0
00000000003b69b0	mov	w1, #0x0
00000000003b69b4	bl	__ZN16CMultiCenterNode19CreateWithSelectionERK11CdSelection15MultiCenterType
00000000003b69b8	ldr	x22, [x0, #0x20]
00000000003b69bc	cbz	x22, 0x3b6c58
00000000003b69c0	ldr	x8, [x19, #0x8]
00000000003b69c4	add	x2, x8, #0x200
00000000003b69c8	add	x0, sp, #0x68
00000000003b69cc	mov	x1, x19
00000000003b69d0	mov	w3, #0x0
00000000003b69d4	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
00000000003b69d8	adrp	x8, 466 ; 0x588000
00000000003b69dc	ldr	d0, [x8, #0x578]
00000000003b69e0	fmul	d0, d8, d0
00000000003b69e4	fcmp	d0, #0.0
00000000003b69e8	fmov	d1, #-0.50000000
00000000003b69ec	fmov	d2, #0.50000000
00000000003b69f0	fcsel	d1, d2, d1, gt
00000000003b69f4	fadd	d0, d0, d1
00000000003b69f8	fcvtzs	w8, d0
00000000003b69fc	sub	w8, w8, #0x5a
00000000003b6a00	scvtf	d0, w8
00000000003b6a04	add	x0, sp, #0x68
00000000003b6a08	bl	__ZNK11CdSelection6RotateEd
00000000003b6a0c	ldr	x8, [x20]
00000000003b6a10	ldr	x9, [x8, #0x1f8]
00000000003b6a14	add	x8, sp, #0x20
00000000003b6a18	mov	x0, x20
00000000003b6a1c	blr	x9
00000000003b6a20	ldr	d9, [sp, #0x20]
00000000003b6a24	add	x0, sp, #0x68
00000000003b6a28	bl	__ZNK11CdSelection36GetAllSelectableObjectsLogicalBoundsEv
00000000003b6a2c	ldr	d10, [x0, #0x8]
00000000003b6a30	ldr	d11, [x0, #0x18]
00000000003b6a34	ldr	x8, [x20]
00000000003b6a38	ldr	x9, [x8, #0x1f8]
00000000003b6a3c	add	x8, sp, #0x8
00000000003b6a40	mov	x0, x20
00000000003b6a44	blr	x9
00000000003b6a48	ldr	d12, [sp, #0x10]
00000000003b6a4c	add	x0, sp, #0x68
00000000003b6a50	bl	__ZNK11CdSelection36GetAllSelectableObjectsLogicalBoundsEv
00000000003b6a54	fadd	d0, d10, d11
00000000003b6a58	fmov	d1, #-0.50000000
00000000003b6a5c	fmul	d0, d0, d1
00000000003b6a60	fadd	d0, d9, d0
00000000003b6a64	ldr	d1, [x0]
00000000003b6a68	ldr	d2, [x0, #0x10]
00000000003b6a6c	fadd	d1, d1, d2
00000000003b6a70	fmov	d2, #-0.50000000
00000000003b6a74	fmul	d1, d1, d2
00000000003b6a78	fadd	d1, d12, d1
; ... (truncated 222 instructions)
```

### `MetalloceneHotkeyHandler::MetalloceneHotkeyHandler(CDAtom&, std::__1::vector<CDBond*, std::__1::allocator<CDBond*>>&)`

- **符号原名**：`__ZN24MetalloceneHotkeyHandlerC2ER6CDAtomRNSt3__16vectorIP6CDBondNS2_9allocatorIS5_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：39 行

```asm
00000000003b65f4	stp	x20, x19, [sp, #-0x20]!
00000000003b65f8	stp	x29, x30, [sp, #0x10]
00000000003b65fc	add	x29, sp, #0x10
00000000003b6600	mov	x19, x0
00000000003b6604	stp	x1, x2, [x0]
00000000003b6608	strh	wzr, [x0, #0x10]
00000000003b660c	mov	x0, x1
00000000003b6610	bl	__ZNK6CDAtom7IsMetalEv
00000000003b6614	mov	x20, x0
00000000003b6618	strb	w0, [x19, #0x10]
00000000003b661c	ldr	x0, [x19]
00000000003b6620	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000003b6624	ldp	x9, x8, [x0]
00000000003b6628	sub	x8, x8, x9
00000000003b662c	cbz	w20, 0x3b6640
00000000003b6630	cmp	x8, #0x10
00000000003b6634	cset	w8, lo
00000000003b6638	strb	w8, [x19, #0x11]
00000000003b663c	b	0x3b6678
00000000003b6640	cmp	x8, #0x8
00000000003b6644	b.ne	0x3b6678
00000000003b6648	ldr	x0, [x19]
00000000003b664c	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000003b6650	ldr	x8, [x0]
00000000003b6654	ldr	x8, [x8]
00000000003b6658	ldr	w8, [x8, #0x10c]
00000000003b665c	cmp	w8, #0x1
00000000003b6660	b.ne	0x3b6678
00000000003b6664	ldr	x8, [x19]
00000000003b6668	ldr	w8, [x8, #0xf0]
00000000003b666c	and	w8, w8, #0xfffffffe
00000000003b6670	cmp	w8, #0x10
00000000003b6674	b.ne	0x3b6688
00000000003b6678	mov	x0, x19
00000000003b667c	ldp	x29, x30, [sp, #0x10]
00000000003b6680	ldp	x20, x19, [sp], #0x20
00000000003b6684	ret
00000000003b6688	mov	w8, #0x1
00000000003b668c	b	0x3b6638
```

