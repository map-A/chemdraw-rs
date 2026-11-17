# 类反汇编规范：`LabelParserContracted`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：29

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `LabelParserContracted::LabelParserContracted(CDObjectSet<CDObject> const*, AtomBondTable const&, std::__1::map<CDAtom*, CDBond*, CDless, std::__1::allocator<std::__1::pair<CDAtom* const, CDBond*>>>*, ParseResult)` | 174 | Complex |
| `LabelParserContracted::LabelParserContracted(CDObjectSet<CDObject> const*, AtomBondTable const&, std::__1::map<CDAtom*, CDBond*, CDless, std::__1::allocator<std::__1::pair<CDAtom* const, CDBond*>>>*, ParseResult)` | 1 | Trivial/Inline |
| `LabelParserContracted::~LabelParserContracted()` | 86 | Complex |
| `LabelParserContracted::GetObjects() const` | 36 | Complex |
| `LabelParserContracted::~LabelParserContracted()` | 1 | Trivial/Inline |
| `LabelParserContracted::~LabelParserContracted()` | 5 | Medium |
| `LabelParserContracted::GetAttachmentPoints() const` | 125 | Complex |
| `LabelParserContracted::GetLeavingGroups() const` | 92 | Complex |
| `LabelParserContracted::HasLeavingGroups() const` | 34 | Complex |
| `LabelParserContracted::SetObjects(CDObjectSet<CDObject> const&, bool, bool)` | 139 | Complex |
| `LabelParserContracted::SetECMap(std::__1::map<CDAtom*, CDBond*, CDless, std::__1::allocator<std::__1::pair<CDAtom* const, CDBond*>>> const&)` | 2 | Trivial/Inline |
| `LabelParserContracted::SetECMaps(std::__1::map<CDAtom*, CDBond*, CDless, std::__1::allocator<std::__1::pair<CDAtom* const, CDBond*>>> const&, std::__1::map<CDAtom*, CDBond*, CDless, std::__1::allocator<std::__1::pair<CDAtom* const, CDBond*>>> const&)` | 202 | Complex |
| `LabelParserContracted::GetHydrogenBondConnectionMap()` | 2 | Trivial/Inline |
| `LabelParserContracted::SetHydrogenBondConnectionMap(std::__1::map<CDAtom*, CDBond*, CDless, std::__1::allocator<std::__1::pair<CDAtom* const, CDBond*>>> const&)` | 3 | Trivial/Inline |
| `LabelParserContracted::TransferHydrogenBondsFromAtomsToLabel(CDAtom&)` | 131 | Complex |
| `LabelParserContracted::TransferHydrogenBondsFromLabelToAtoms(CDAtom&)` | 89 | Complex |
| `LabelParserContracted::Transform(cs::MatrixTemplate2D<double> const&)` | 48 | Complex |
| `LabelParserContracted::Transform(cs::MatrixTemplate3D<double> const&)` | 48 | Complex |
| `LabelParserContracted::ResizeCaptions(cs::MatrixTemplate2D<double> const&, cs::MatrixTemplate2D<double> const*)` | 52 | Complex |
| `LabelParserContracted::IsBlobMonomer() const` | 57 | Complex |
| `LabelParserContracted::GetCCMol() const` | 53 | Complex |
| `LabelParserContracted::GetDerivedAtomBondTable() const` | 167 | Complex |
| `LabelParserContracted::Flip(FlipType, cs::PointTemplate3D<double> const&, bool)` | 30 | Medium |
| `LabelParserContracted::GetNumConnections()` | 17 | Medium |
| `LabelParserContracted::IsValid() const` | 2 | Trivial/Inline |
| `LabelParserContracted::Parse()` | 2 | Trivial/Inline |
| `LabelParserContracted::MarkChargeObjects(CDObjectSet<CDObject>&, bool) const` | 1 | Trivial/Inline |
| `LabelParserContracted::Classify()` | 2 | Trivial/Inline |
| `LabelParserContracted::IsContracted() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `LabelParserContracted::SetECMaps(std::__1::map<CDAtom*, CDBond*, CDless, std::__1::allocator<std::__1::pair<CDAtom* const, CDBond*>>> const&, std::__1::map<CDAtom*, CDBond*, CDless, std::__1::allocator<std::__1::pair<CDAtom* const, CDBond*>>> const&)`

- **符号原名**：`__ZN21LabelParserContracted9SetECMapsERKNSt3__13mapIP6CDAtomP6CDBond6CDlessNS0_9allocatorINS0_4pairIKS3_S5_EEEEEESE_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：202 行

```asm
000000000030c360	stp	x24, x23, [sp, #-0x40]!
000000000030c364	stp	x22, x21, [sp, #0x10]
000000000030c368	stp	x20, x19, [sp, #0x20]
000000000030c36c	stp	x29, x30, [sp, #0x30]
000000000030c370	add	x29, sp, #0x30
000000000030c374	sub	sp, sp, #0x310
000000000030c378	mov	x21, x2
000000000030c37c	mov	x20, x1
000000000030c380	mov	x19, x0
000000000030c384	ldr	x8, [x1, #0x10]
000000000030c388	cbz	x8, 0x30c398
000000000030c38c	ldr	x8, [x20]
000000000030c390	add	x8, x8, #0x28
000000000030c394	b	0x30c3a4
000000000030c398	ldp	x8, x9, [x19, #0x78]
000000000030c39c	cmp	x8, x9
000000000030c3a0	b.eq	0x30c3dc
000000000030c3a4	ldr	x8, [x8]
000000000030c3a8	ldr	x8, [x8, #0x70]
000000000030c3ac	ldr	x22, [x8, #0x8]
000000000030c3b0	cbz	x22, 0x30c3dc
000000000030c3b4	mov	w0, #0x50
000000000030c3b8	bl	0x5759bc ; symbol stub for: __Znwm
000000000030c3bc	mov	x23, x0
000000000030c3c0	mov	x1, x22
000000000030c3c4	mov	x2, x19
000000000030c3c8	bl	__ZN18UndoSetECMapParserC2EP11DocumentMacP21LabelParserContracted
000000000030c3cc	mov	x0, x22
000000000030c3d0	mov	x1, x23
000000000030c3d4	mov	w2, #0x1
000000000030c3d8	bl	__ZN12DocumentBase12UndoByObjectEP11UndoCommandb
000000000030c3dc	add	x0, x19, #0x48
000000000030c3e0	cmp	x0, x20
000000000030c3e4	b.eq	0x30c3f4
000000000030c3e8	mov	x2, x20
000000000030c3ec	ldr	x1, [x2], #0x8
000000000030c3f0	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtomP6CDBondEENS_19__map_value_compareIS3_S6_6CDlessLb1EEENS_9allocatorIS6_EEE14__assign_multiINS_21__tree_const_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEEEvT_SK_
000000000030c3f4	mov	w8, #0x1
000000000030c3f8	strb	w8, [x19, #0xa0]
000000000030c3fc	add	x0, x19, #0x60
000000000030c400	cmp	x0, x21
000000000030c404	b.eq	0x30c414
000000000030c408	ldr	x1, [x21], #0x8
000000000030c40c	mov	x2, x21
000000000030c410	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtomP6CDBondEENS_19__map_value_compareIS3_S6_6CDlessLb1EEENS_9allocatorIS6_EEE14__assign_multiINS_21__tree_const_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEEEvT_SK_
000000000030c414	ldr	x8, [x20, #0x10]
000000000030c418	cbz	x8, 0x30c564
000000000030c41c	ldr	x8, [x20]
000000000030c420	ldr	x8, [x8, #0x28]
000000000030c424	ldr	x20, [x8, #0x70]
000000000030c428	cbz	x20, 0x30c57c
000000000030c42c	sub	x8, x29, #0x50
000000000030c430	add	x9, x8, #0x8
000000000030c434	stp	xzr, xzr, [x29, #-0x48]
000000000030c438	stur	x9, [x29, #-0x50]
000000000030c43c	ldp	x21, x22, [x19, #0x78]
000000000030c440	stp	x8, x9, [sp, #0x98]
000000000030c444	cmp	x21, x22
000000000030c448	b.eq	0x30c460
000000000030c44c	add	x0, sp, #0x98
000000000030c450	mov	x1, x21
000000000030c454	bl	__ZNSt3__115insert_iteratorINS_3setIP8CDObject16CDInstanceIDLessIS2_ENS_9allocatorIS3_EEEEEaSB8ue170006ERKS3_
000000000030c458	add	x21, x21, #0x8
000000000030c45c	b	0x30c444
000000000030c460	add	x0, sp, #0x98
000000000030c464	sub	x2, x29, #0x50
000000000030c468	mov	x1, x20
000000000030c46c	mov	w3, #0x1
000000000030c470	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
000000000030c474	add	x20, sp, #0x8
000000000030c478	add	x0, sp, #0x8
000000000030c47c	add	x1, sp, #0x98
000000000030c480	mov	w2, #0x1
000000000030c484	bl	__ZN20DerivedAtomBondTableC1ERK11CdSelectioni
000000000030c488	add	x0, x19, #0x8
000000000030c48c	cmp	x0, x20
000000000030c490	b.eq	0x30c4d8
000000000030c494	ldp	x1, x2, [sp, #0x8]
000000000030c498	sub	x8, x2, x1
000000000030c49c	asr	x8, x8, #4
000000000030c4a0	mov	x9, #0x4ec5
000000000030c4a4	movk	x9, #0xc4ec, lsl #16
000000000030c4a8	movk	x9, #0xec4e, lsl #32
000000000030c4ac	movk	x9, #0x4ec4, lsl #48
000000000030c4b0	mul	x3, x8, x9
000000000030c4b4	bl	__ZNSt3__16vectorI12AtomTabEntryNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
000000000030c4b8	add	x0, x19, #0x20
000000000030c4bc	ldp	x1, x2, [sp, #0x20]
000000000030c4c0	sub	x8, x2, x1
000000000030c4c4	asr	x8, x8, #1
000000000030c4c8	mov	x9, #-0x5555555555555556
000000000030c4cc	movk	x9, #0xaaab
000000000030c4d0	mul	x3, x8, x9
000000000030c4d4	bl	__ZNSt3__16vectorI12BondTabEntryNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
000000000030c4d8	add	x20, sp, #0x8
000000000030c4dc	add	x19, x20, #0x60
000000000030c4e0	add	x0, x20, #0x78
000000000030c4e4	ldr	x1, [sp, #0x88]
000000000030c4e8	bl	__ZNSt3__16__treeINS_12__value_typeIiPK6CDBondEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000030c4ec	ldr	x1, [sp, #0x70]
000000000030c4f0	mov	x0, x19
000000000030c4f4	bl	__ZNSt3__16__treeINS_12__value_typeIPK6CDBondiEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000030c4f8	add	x19, x20, #0x30
000000000030c4fc	add	x0, x20, #0x48
000000000030c500	ldr	x1, [sp, #0x58]
000000000030c504	bl	__ZNSt3__16__treeINS_12__value_typeIiPK6CDAtomEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000030c508	ldr	x1, [sp, #0x40]
000000000030c50c	mov	x0, x19
000000000030c510	bl	__ZNSt3__16__treeINS_12__value_typeIPK6CDAtomiEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000030c514	ldr	x0, [sp, #0x20]
000000000030c518	cbz	x0, 0x30c524
000000000030c51c	str	x0, [sp, #0x28]
000000000030c520	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000030c524	stur	x20, [x29, #-0x38]
000000000030c528	sub	x0, x29, #0x38
000000000030c52c	bl	__ZNSt3__16vectorI12AtomTabEntryNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000030c530	adrp	x8, 883 ; 0x67f000
000000000030c534	add	x8, x8, #0x120
000000000030c538	add	x8, x8, #0x10
000000000030c53c	str	x8, [sp, #0x98]
000000000030c540	add	x8, sp, #0x98
000000000030c544	add	x0, x8, #0x238
000000000030c548	ldr	x1, [sp, #0x2d8]
000000000030c54c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000030c550	add	x0, sp, #0x98
000000000030c554	bl	__ZN11CdSelectionD2Ev
000000000030c558	ldur	x1, [x29, #-0x48]
000000000030c55c	sub	x0, x29, #0x50
000000000030c560	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000030c564	add	sp, sp, #0x310
000000000030c568	ldp	x29, x30, [sp, #0x30]
000000000030c56c	ldp	x20, x19, [sp, #0x20]
000000000030c570	ldp	x22, x21, [sp, #0x10]
000000000030c574	ldp	x24, x23, [sp], #0x40
000000000030c578	ret
000000000030c57c	mov	w0, #0x20
000000000030c580	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000030c584	mov	x19, x0
000000000030c588	adrp	x1, 800 ; 0x62c000
000000000030c58c	add	x1, x1, #0x5ee ; literal pool for: "pg"
000000000030c590	add	x0, sp, #0x98
000000000030c594	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000030c598	adrp	x1, 800 ; 0x62c000
000000000030c59c	add	x1, x1, #0x5f1 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/ParseLbl.cpp"
000000000030c5a0	add	x0, sp, #0x8
000000000030c5a4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000030c5a8	mov	w21, #0x1
000000000030c5ac	add	x1, sp, #0x98
000000000030c5b0	add	x2, sp, #0x8
000000000030c5b4	mov	x0, x19
000000000030c5b8	mov	w3, #0xce2
000000000030c5bc	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
000000000030c5c0	mov	w21, #0x0
000000000030c5c4	adrp	x1, 878 ; 0x67a000
000000000030c5c8	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
000000000030c5cc	adrp	x2, 877 ; 0x679000
000000000030c5d0	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
000000000030c5d4	mov	x0, x19
000000000030c5d8	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000030c5dc	brk	#0x1
000000000030c5e0	mov	x20, x0
000000000030c5e4	ldrsb	w8, [sp, #0x1f]
000000000030c5e8	tbz	w8, #0x1f, 0x30c5f4
000000000030c5ec	ldr	x0, [sp, #0x8]
000000000030c5f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000030c5f4	ldrsb	w8, [sp, #0xaf]
000000000030c5f8	tbz	w8, #0x1f, 0x30c60c
000000000030c5fc	ldr	x0, [sp, #0x98]
000000000030c600	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000030c604	tbnz	w21, #0x0, 0x30c630
000000000030c608	b	0x30c680
000000000030c60c	cbnz	w21, 0x30c630
000000000030c610	b	0x30c680
000000000030c614	mov	x20, x0
000000000030c618	ldrsb	w8, [sp, #0xaf]
000000000030c61c	tbz	w8, #0x1f, 0x30c630
000000000030c620	ldr	x0, [sp, #0x98]
000000000030c624	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000030c628	b	0x30c630
000000000030c62c	mov	x20, x0
000000000030c630	mov	x0, x19
000000000030c634	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
000000000030c638	b	0x30c680
000000000030c63c	mov	x20, x0
000000000030c640	mov	x0, x23
000000000030c644	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000030c648	b	0x30c680
000000000030c64c	mov	x20, x0
000000000030c650	b	0x30c664
000000000030c654	b	0x30c670
000000000030c658	mov	x20, x0
000000000030c65c	add	x0, sp, #0x8
000000000030c660	bl	__ZN20DerivedAtomBondTableD1Ev
000000000030c664	add	x0, sp, #0x98
000000000030c668	bl	__ZN14CdSetSelectionD1Ev
000000000030c66c	b	0x30c674
000000000030c670	mov	x20, x0
000000000030c674	ldur	x1, [x29, #-0x48]
000000000030c678	sub	x0, x29, #0x50
000000000030c67c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000030c680	mov	x0, x20
000000000030c684	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LabelParserContracted::LabelParserContracted(CDObjectSet<CDObject> const*, AtomBondTable const&, std::__1::map<CDAtom*, CDBond*, CDless, std::__1::allocator<std::__1::pair<CDAtom* const, CDBond*>>>*, ParseResult)`

- **符号原名**：`__ZN21LabelParserContractedC2EPK11CDObjectSetI8CDObjectERK13AtomBondTablePNSt3__13mapIP6CDAtomP6CDBond6CDlessNS8_9allocatorINS8_4pairIKSB_SD_EEEEEE11ParseResult`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：174 行

```asm
000000000030b884	stp	x28, x27, [sp, #-0x60]!
000000000030b888	stp	x26, x25, [sp, #0x10]
000000000030b88c	stp	x24, x23, [sp, #0x20]
000000000030b890	stp	x22, x21, [sp, #0x30]
000000000030b894	stp	x20, x19, [sp, #0x40]
000000000030b898	stp	x29, x30, [sp, #0x50]
000000000030b89c	add	x29, sp, #0x50
000000000030b8a0	mov	x25, x4
000000000030b8a4	mov	x24, x3
000000000030b8a8	mov	x23, x1
000000000030b8ac	mov	x19, x0
000000000030b8b0	movi.2d	v0, #0000000000000000
000000000030b8b4	str	q0, [x0, #0x8]!
000000000030b8b8	strb	wzr, [x19, #0x38]
000000000030b8bc	stur	q0, [x19, #0x28]
000000000030b8c0	stur	q0, [x19, #0x18]
000000000030b8c4	mov	w8, #0x2
000000000030b8c8	str	w8, [x19, #0x3c]
000000000030b8cc	strb	wzr, [x19, #0x40]
000000000030b8d0	str	wzr, [x19, #0x44]
000000000030b8d4	adrp	x8, 913 ; 0x69c000
000000000030b8d8	add	x8, x8, #0x440
000000000030b8dc	mov	x9, x19
000000000030b8e0	str	xzr, [x9, #0x50]!
000000000030b8e4	str	x8, [x19]
000000000030b8e8	mov	x20, x19
000000000030b8ec	str	x9, [x20, #0x48]!
000000000030b8f0	str	xzr, [x19, #0x58]
000000000030b8f4	mov	x8, x19
000000000030b8f8	str	xzr, [x8, #0x68]!
000000000030b8fc	mov	x21, x19
000000000030b900	str	x8, [x21, #0x60]!
000000000030b904	str	xzr, [x19, #0x70]
000000000030b908	mov	x22, x19
000000000030b90c	str	q0, [x22, #0x78]!
000000000030b910	stur	q0, [x19, #0x88]
000000000030b914	stur	q0, [x19, #0x91]
000000000030b918	cmp	x0, x2
000000000030b91c	b.eq	0x30b968
000000000030b920	mov	x26, x2
000000000030b924	ldp	x1, x2, [x2]
000000000030b928	sub	x8, x2, x1
000000000030b92c	asr	x8, x8, #4
000000000030b930	mov	x9, #0x4ec5
000000000030b934	movk	x9, #0xc4ec, lsl #16
000000000030b938	movk	x9, #0xec4e, lsl #32
000000000030b93c	movk	x9, #0x4ec4, lsl #48
000000000030b940	mul	x3, x8, x9
000000000030b944	bl	__ZNSt3__16vectorI12AtomTabEntryNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
000000000030b948	add	x0, x19, #0x20
000000000030b94c	ldp	x1, x2, [x26, #0x18]
000000000030b950	sub	x8, x2, x1
000000000030b954	asr	x8, x8, #1
000000000030b958	mov	x9, #-0x5555555555555556
000000000030b95c	movk	x9, #0xaaab
000000000030b960	mul	x3, x8, x9
000000000030b964	bl	__ZNSt3__16vectorI12BondTabEntryNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
000000000030b968	mov	w8, #0x1
000000000030b96c	strb	w8, [x19, #0x38]
000000000030b970	mov	w8, #0x5
000000000030b974	str	w8, [x19, #0x44]
000000000030b978	str	w25, [x19, #0x3c]
000000000030b97c	cbz	x24, 0x30b9a0
000000000030b980	cmp	x20, x24
000000000030b984	b.eq	0x30b998
000000000030b988	ldr	x1, [x24], #0x8
000000000030b98c	mov	x0, x20
000000000030b990	mov	x2, x24
000000000030b994	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtomP6CDBondEENS_19__map_value_compareIS3_S6_6CDlessLb1EEENS_9allocatorIS6_EEE14__assign_multiINS_21__tree_const_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEEEvT_SK_
000000000030b998	mov	w8, #0x1
000000000030b99c	strb	w8, [x19, #0xa0]
000000000030b9a0	cbz	x23, 0x30baa0
000000000030b9a4	ldr	x27, [x23], #0x8
000000000030b9a8	cmp	x27, x23
000000000030b9ac	b.eq	0x30baa0
000000000030b9b0	add	x24, x19, #0x88
000000000030b9b4	mov	x25, #0x7ffffffffffffff8
000000000030b9b8	mov	x26, #0x1fffffffffffffff
000000000030b9bc	ldr	x8, [x27, #0x20]
000000000030b9c0	ldrb	w9, [x8, #0x38]
000000000030b9c4	cbnz	w9, 0x30ba68
000000000030b9c8	ldp	x9, x10, [x19, #0x80]
000000000030b9cc	cmp	x9, x10
000000000030b9d0	b.eq	0x30b9e0
000000000030b9d4	str	x8, [x9], #0x8
000000000030b9d8	str	x9, [x19, #0x80]
000000000030b9dc	b	0x30ba68
000000000030b9e0	ldr	x10, [x22]
000000000030b9e4	sub	x9, x9, x10
000000000030b9e8	asr	x28, x9, #3
000000000030b9ec	add	x10, x28, #0x1
000000000030b9f0	lsr	x11, x10, #61
000000000030b9f4	cbnz	x11, 0x30bac0
000000000030b9f8	asr	x11, x9, #2
000000000030b9fc	cmp	x11, x10
000000000030ba00	csel	x10, x11, x10, hi
000000000030ba04	cmp	x9, x25
000000000030ba08	csel	x1, x10, x26, lo
000000000030ba0c	cbz	x1, 0x30ba20
000000000030ba10	mov	x0, x24
000000000030ba14	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP8CDObjectEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000030ba18	ldr	x8, [x27, #0x20]
000000000030ba1c	b	0x30ba24
000000000030ba20	mov	x0, #0x0
000000000030ba24	add	x9, x0, x28, lsl #3
000000000030ba28	mov	x10, x9
000000000030ba2c	str	x8, [x10], #0x8
000000000030ba30	ldp	x11, x8, [x19, #0x78]
000000000030ba34	cmp	x8, x11
000000000030ba38	b.eq	0x30ba50
000000000030ba3c	ldr	x12, [x8, #-0x8]!
000000000030ba40	str	x12, [x9, #-0x8]!
000000000030ba44	cmp	x8, x11
000000000030ba48	b.ne	0x30ba3c
000000000030ba4c	ldr	x8, [x22]
000000000030ba50	add	x11, x0, x1, lsl #3
000000000030ba54	stp	x9, x10, [x19, #0x78]
000000000030ba58	str	x11, [x19, #0x88]
000000000030ba5c	cbz	x8, 0x30ba68
000000000030ba60	mov	x0, x8
000000000030ba64	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000030ba68	ldr	x9, [x27, #0x8]
000000000030ba6c	cbz	x9, 0x30ba80
000000000030ba70	mov	x8, x9
000000000030ba74	ldr	x9, [x9]
000000000030ba78	cbnz	x9, 0x30ba70
000000000030ba7c	b	0x30ba94
000000000030ba80	ldr	x8, [x27, #0x10]
000000000030ba84	ldr	x9, [x8]
000000000030ba88	cmp	x9, x27
000000000030ba8c	mov	x27, x8
000000000030ba90	b.ne	0x30ba80
000000000030ba94	mov	x27, x8
000000000030ba98	cmp	x8, x23
000000000030ba9c	b.ne	0x30b9bc
000000000030baa0	mov	x0, x19
000000000030baa4	ldp	x29, x30, [sp, #0x50]
000000000030baa8	ldp	x20, x19, [sp, #0x40]
000000000030baac	ldp	x22, x21, [sp, #0x30]
000000000030bab0	ldp	x24, x23, [sp, #0x20]
000000000030bab4	ldp	x26, x25, [sp, #0x10]
000000000030bab8	ldp	x28, x27, [sp], #0x60
000000000030babc	ret
000000000030bac0	mov	x0, x22
000000000030bac4	bl	__ZNKSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
000000000030bac8	brk	#0x1
000000000030bacc	b	0x30bad4
000000000030bad0	b	0x30bad4
000000000030bad4	mov	x23, x0
000000000030bad8	add	x0, x19, #0x98
000000000030badc	ldr	x1, [x0]
000000000030bae0	str	xzr, [x0]
000000000030bae4	cbz	x1, 0x30baec
000000000030bae8	bl	__ZNKSt3__114default_deleteI20DerivedAtomBondTableEclB8ue170006EPS1_
000000000030baec	ldr	x0, [x19, #0x90]
000000000030baf0	str	xzr, [x19, #0x90]
000000000030baf4	cbz	x0, 0x30bb04
000000000030baf8	ldr	x8, [x0]
000000000030bafc	ldr	x8, [x8, #0x8]
000000000030bb00	blr	x8
000000000030bb04	ldr	x0, [x22]
000000000030bb08	cbz	x0, 0x30bb14
000000000030bb0c	str	x0, [x19, #0x80]
000000000030bb10	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000030bb14	ldr	x1, [x19, #0x68]
000000000030bb18	mov	x0, x21
000000000030bb1c	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtomP6CDBondEENS_19__map_value_compareIS3_S6_6CDlessLb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
000000000030bb20	ldr	x1, [x19, #0x50]
000000000030bb24	mov	x0, x20
000000000030bb28	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtomP6CDBondEENS_19__map_value_compareIS3_S6_6CDlessLb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
000000000030bb2c	mov	x0, x19
000000000030bb30	bl	__ZN11LabelParserD2Ev
000000000030bb34	mov	x0, x23
000000000030bb38	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LabelParserContracted::GetDerivedAtomBondTable() const`

- **符号原名**：`__ZNK21LabelParserContracted23GetDerivedAtomBondTableEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：167 行

```asm
000000000030cfc0	stp	x24, x23, [sp, #-0x40]!
000000000030cfc4	stp	x22, x21, [sp, #0x10]
000000000030cfc8	stp	x20, x19, [sp, #0x20]
000000000030cfcc	stp	x29, x30, [sp, #0x30]
000000000030cfd0	add	x29, sp, #0x30
000000000030cfd4	sub	sp, sp, #0x310
000000000030cfd8	mov	x19, x0
000000000030cfdc	ldr	x8, [x19, #0x98]!
000000000030cfe0	cbnz	x8, 0x30d204
000000000030cfe4	ldp	x20, x22, [x0, #0x78]
000000000030cfe8	ldr	x8, [x20]
000000000030cfec	ldr	x21, [x8, #0x70]
000000000030cff0	sub	x8, x29, #0x50
000000000030cff4	add	x9, x8, #0x8
000000000030cff8	stp	xzr, xzr, [x29, #-0x48]
000000000030cffc	stur	x9, [x29, #-0x50]
000000000030d000	stp	x8, x9, [sp, #0x98]
000000000030d004	cmp	x20, x22
000000000030d008	b.eq	0x30d020
000000000030d00c	add	x0, sp, #0x98
000000000030d010	mov	x1, x20
000000000030d014	bl	__ZNSt3__115insert_iteratorINS_3setIP8CDObject16CDInstanceIDLessIS2_ENS_9allocatorIS3_EEEEEaSB8ue170006ERKS3_
000000000030d018	add	x20, x20, #0x8
000000000030d01c	b	0x30d004
000000000030d020	add	x0, sp, #0x98
000000000030d024	sub	x2, x29, #0x50
000000000030d028	mov	x1, x21
000000000030d02c	mov	w3, #0x0
000000000030d030	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
000000000030d034	add	x0, sp, #0x8
000000000030d038	add	x1, sp, #0x98
000000000030d03c	mov	w2, #0xf
000000000030d040	bl	__ZN20DerivedAtomBondTableC1ERK11CdSelectioni
000000000030d044	mov	w0, #0x90
000000000030d048	bl	0x5759bc ; symbol stub for: __Znwm
000000000030d04c	ldur	q0, [sp, #0x8]
000000000030d050	str	q0, [x0]
000000000030d054	ldr	x8, [sp, #0x18]
000000000030d058	str	x8, [x0, #0x10]
000000000030d05c	stp	xzr, xzr, [sp, #0x8]
000000000030d060	ldur	q0, [sp, #0x20]
000000000030d064	stp	xzr, xzr, [sp, #0x18]
000000000030d068	stur	q0, [x0, #0x18]
000000000030d06c	ldp	x9, x10, [sp, #0x30]
000000000030d070	stp	xzr, xzr, [sp, #0x28]
000000000030d074	add	x8, sp, #0x8
000000000030d078	stp	x9, x10, [x0, #0x28]
000000000030d07c	mov	x9, x0
000000000030d080	ldp	x10, x11, [sp, #0x40]
000000000030d084	str	x10, [x9, #0x38]!
000000000030d088	str	x11, [x0, #0x40]
000000000030d08c	cbz	x11, 0x30d0a4
000000000030d090	add	x11, x8, #0x38
000000000030d094	str	x9, [x10, #0x10]
000000000030d098	str	x11, [sp, #0x38]
000000000030d09c	stp	xzr, xzr, [x11]
000000000030d0a0	b	0x30d0a8
000000000030d0a4	str	x9, [x0, #0x30]
000000000030d0a8	add	x9, sp, #0x8
000000000030d0ac	ldp	x12, x11, [sp, #0x50]
000000000030d0b0	mov	x10, x0
000000000030d0b4	str	x11, [x10, #0x50]!
000000000030d0b8	stur	x12, [x10, #-0x8]
000000000030d0bc	ldr	x12, [sp, #0x60]
000000000030d0c0	str	x12, [x10, #0x8]
000000000030d0c4	cbz	x12, 0x30d0dc
000000000030d0c8	add	x12, x9, #0x50
000000000030d0cc	str	x10, [x11, #0x10]
000000000030d0d0	str	x12, [sp, #0x50]
000000000030d0d4	stp	xzr, xzr, [x12]
000000000030d0d8	b	0x30d0e0
000000000030d0dc	str	x10, [x0, #0x48]
000000000030d0e0	add	x10, sp, #0x8
000000000030d0e4	ldp	x13, x12, [sp, #0x68]
000000000030d0e8	mov	x11, x0
000000000030d0ec	str	x12, [x11, #0x68]!
000000000030d0f0	stur	x13, [x11, #-0x8]
000000000030d0f4	ldr	x13, [sp, #0x78]
000000000030d0f8	str	x13, [x11, #0x8]
000000000030d0fc	cbz	x13, 0x30d114
000000000030d100	add	x13, x10, #0x68
000000000030d104	str	x11, [x12, #0x10]
000000000030d108	str	x13, [sp, #0x68]
000000000030d10c	stp	xzr, xzr, [x13]
000000000030d110	b	0x30d118
000000000030d114	str	x11, [x0, #0x60]
000000000030d118	add	x20, x8, #0x30
000000000030d11c	add	x21, x9, #0x48
000000000030d120	add	x22, x10, #0x60
000000000030d124	add	x9, sp, #0x8
000000000030d128	add	x23, x9, #0x78
000000000030d12c	ldp	x10, x1, [sp, #0x80]
000000000030d130	mov	x8, x0
000000000030d134	str	x1, [x8, #0x80]!
000000000030d138	stur	x10, [x8, #-0x8]
000000000030d13c	ldr	x10, [sp, #0x90]
000000000030d140	str	x10, [x8, #0x8]
000000000030d144	cbz	x10, 0x30d160
000000000030d148	add	x9, x9, #0x80
000000000030d14c	str	x8, [x1, #0x10]
000000000030d150	str	x9, [sp, #0x80]
000000000030d154	stp	xzr, xzr, [x9]
000000000030d158	mov	x1, #0x0
000000000030d15c	b	0x30d164
000000000030d160	str	x8, [x0, #0x78]
000000000030d164	ldr	x8, [x19]
000000000030d168	str	x0, [x19]
000000000030d16c	cbz	x8, 0x30d180
000000000030d170	mov	x0, x19
000000000030d174	mov	x1, x8
000000000030d178	bl	__ZNKSt3__114default_deleteI20DerivedAtomBondTableEclB8ue170006EPS1_
000000000030d17c	ldr	x1, [sp, #0x88]
000000000030d180	mov	x0, x23
000000000030d184	bl	__ZNSt3__16__treeINS_12__value_typeIiPK6CDBondEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000030d188	ldr	x1, [sp, #0x70]
000000000030d18c	mov	x0, x22
000000000030d190	bl	__ZNSt3__16__treeINS_12__value_typeIPK6CDBondiEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000030d194	ldr	x1, [sp, #0x58]
000000000030d198	mov	x0, x21
000000000030d19c	bl	__ZNSt3__16__treeINS_12__value_typeIiPK6CDAtomEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000030d1a0	ldr	x1, [sp, #0x40]
000000000030d1a4	mov	x0, x20
000000000030d1a8	bl	__ZNSt3__16__treeINS_12__value_typeIPK6CDAtomiEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000030d1ac	ldr	x0, [sp, #0x20]
000000000030d1b0	cbz	x0, 0x30d1bc
000000000030d1b4	str	x0, [sp, #0x28]
000000000030d1b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000030d1bc	add	x8, sp, #0x8
000000000030d1c0	stur	x8, [x29, #-0x38]
000000000030d1c4	sub	x0, x29, #0x38
000000000030d1c8	bl	__ZNSt3__16vectorI12AtomTabEntryNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000030d1cc	adrp	x8, 882 ; 0x67f000
000000000030d1d0	add	x8, x8, #0x120
000000000030d1d4	add	x8, x8, #0x10
000000000030d1d8	str	x8, [sp, #0x98]
000000000030d1dc	add	x8, sp, #0x98
000000000030d1e0	add	x0, x8, #0x238
000000000030d1e4	ldr	x1, [sp, #0x2d8]
000000000030d1e8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000030d1ec	add	x0, sp, #0x98
000000000030d1f0	bl	__ZN11CdSelectionD2Ev
000000000030d1f4	ldur	x1, [x29, #-0x48]
000000000030d1f8	sub	x0, x29, #0x50
000000000030d1fc	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000030d200	ldr	x8, [x19]
000000000030d204	mov	x0, x8
000000000030d208	add	sp, sp, #0x310
000000000030d20c	ldp	x29, x30, [sp, #0x30]
000000000030d210	ldp	x20, x19, [sp, #0x20]
000000000030d214	ldp	x22, x21, [sp, #0x10]
000000000030d218	ldp	x24, x23, [sp], #0x40
000000000030d21c	ret
000000000030d220	mov	x19, x0
000000000030d224	add	x0, sp, #0x8
000000000030d228	bl	__ZN20DerivedAtomBondTableD1Ev
000000000030d22c	b	0x30d234
000000000030d230	mov	x19, x0
000000000030d234	add	x0, sp, #0x98
000000000030d238	bl	__ZN14CdSetSelectionD1Ev
000000000030d23c	b	0x30d248
000000000030d240	b	0x30d244
000000000030d244	mov	x19, x0
000000000030d248	ldur	x1, [x29, #-0x48]
000000000030d24c	sub	x0, x29, #0x50
000000000030d250	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000030d254	mov	x0, x19
000000000030d258	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LabelParserContracted::SetObjects(CDObjectSet<CDObject> const&, bool, bool)`

- **符号原名**：`__ZN21LabelParserContracted10SetObjectsERK11CDObjectSetI8CDObjectEbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：139 行

```asm
000000000030c12c	stp	x28, x27, [sp, #-0x50]!
000000000030c130	stp	x24, x23, [sp, #0x10]
000000000030c134	stp	x22, x21, [sp, #0x20]
000000000030c138	stp	x20, x19, [sp, #0x30]
000000000030c13c	stp	x29, x30, [sp, #0x40]
000000000030c140	add	x29, sp, #0x40
000000000030c144	sub	sp, sp, #0x2f0
000000000030c148	mov	x21, x2
000000000030c14c	mov	x20, x1
000000000030c150	mov	x19, x0
000000000030c154	cbz	w3, 0x30c1d4
000000000030c158	ldr	x8, [x20, #0x10]
000000000030c15c	cbz	x8, 0x30c18c
000000000030c160	ldr	x24, [x20]
000000000030c164	ldr	x22, [x24, #0x20]
000000000030c168	mov	w0, #0x38
000000000030c16c	bl	0x5759bc ; symbol stub for: __Znwm
000000000030c170	mov	x23, x0
000000000030c174	ldr	x8, [x24, #0x20]
000000000030c178	ldr	x8, [x8, #0x70]
000000000030c17c	ldr	x1, [x8, #0x8]
000000000030c180	mov	x2, x19
000000000030c184	bl	__ZN20UndoSetObjectsParserC2EP11DocumentMacP21LabelParserContracted
000000000030c188	b	0x30c1bc
000000000030c18c	ldp	x24, x8, [x19, #0x78]
000000000030c190	cmp	x24, x8
000000000030c194	b.eq	0x30c1d4
000000000030c198	ldr	x22, [x24]
000000000030c19c	mov	w0, #0x38
000000000030c1a0	bl	0x5759bc ; symbol stub for: __Znwm
000000000030c1a4	mov	x23, x0
000000000030c1a8	ldr	x8, [x24]
000000000030c1ac	ldr	x8, [x8, #0x70]
000000000030c1b0	ldr	x1, [x8, #0x8]
000000000030c1b4	mov	x2, x19
000000000030c1b8	bl	__ZN20UndoSetObjectsParserC2EP11DocumentMacP21LabelParserContracted
000000000030c1bc	ldr	x8, [x22]
000000000030c1c0	ldr	x8, [x8, #0x1c8]
000000000030c1c4	mov	x0, x22
000000000030c1c8	mov	x1, x23
000000000030c1cc	mov	w2, #0x1
000000000030c1d0	blr	x8
000000000030c1d4	mov	x22, x19
000000000030c1d8	ldr	x8, [x22, #0x78]!
000000000030c1dc	str	x8, [x22, #0x8]
000000000030c1e0	mov	x2, x20
000000000030c1e4	ldr	x1, [x2], #0x8
000000000030c1e8	add	x0, sp, #0x90
000000000030c1ec	mov	x3, x22
000000000030c1f0	bl	__ZNKSt3__111__copy_loopINS_17_ClassicAlgPolicyEEclB8ue170006INS_21__tree_const_iteratorIP8CDObjectPNS_11__tree_nodeIS6_PvEElEESB_NS_20back_insert_iteratorINS_6vectorIS6_NS_9allocatorIS6_EEEEEEEENS_4pairIT_T1_EESJ_T0_SK_
000000000030c1f4	ldp	x8, x9, [x22]
000000000030c1f8	cmp	x8, x9
000000000030c1fc	ccmp	w21, #0x0, #0x4, ne
000000000030c200	b.eq	0x30c304
000000000030c204	ldr	x8, [x8]
000000000030c208	ldr	x1, [x8, #0x70]
000000000030c20c	cbz	x1, 0x30c304
000000000030c210	add	x0, sp, #0x90
000000000030c214	mov	x2, x20
000000000030c218	mov	w3, #0x1
000000000030c21c	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
000000000030c220	mov	x20, sp
000000000030c224	mov	x0, sp
000000000030c228	add	x1, sp, #0x90
000000000030c22c	mov	w2, #0x1
000000000030c230	bl	__ZN20DerivedAtomBondTableC1ERK11CdSelectioni
000000000030c234	add	x0, x19, #0x8
000000000030c238	cmp	x0, x20
000000000030c23c	b.eq	0x30c284
000000000030c240	ldp	x1, x2, [sp]
000000000030c244	sub	x8, x2, x1
000000000030c248	asr	x8, x8, #4
000000000030c24c	mov	x9, #0x4ec5
000000000030c250	movk	x9, #0xc4ec, lsl #16
000000000030c254	movk	x9, #0xec4e, lsl #32
000000000030c258	movk	x9, #0x4ec4, lsl #48
000000000030c25c	mul	x3, x8, x9
000000000030c260	bl	__ZNSt3__16vectorI12AtomTabEntryNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
000000000030c264	add	x0, x19, #0x20
000000000030c268	ldp	x1, x2, [sp, #0x18]
000000000030c26c	sub	x8, x2, x1
000000000030c270	asr	x8, x8, #1
000000000030c274	mov	x9, #-0x5555555555555556
000000000030c278	movk	x9, #0xaaab
000000000030c27c	mul	x3, x8, x9
000000000030c280	bl	__ZNSt3__16vectorI12BondTabEntryNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
000000000030c284	mov	x20, sp
000000000030c288	add	x19, x20, #0x60
000000000030c28c	add	x0, x20, #0x78
000000000030c290	ldr	x1, [sp, #0x80]
000000000030c294	bl	__ZNSt3__16__treeINS_12__value_typeIiPK6CDBondEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000030c298	ldr	x1, [sp, #0x68]
000000000030c29c	mov	x0, x19
000000000030c2a0	bl	__ZNSt3__16__treeINS_12__value_typeIPK6CDBondiEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000030c2a4	add	x19, x20, #0x30
000000000030c2a8	add	x0, x20, #0x48
000000000030c2ac	ldr	x1, [sp, #0x50]
000000000030c2b0	bl	__ZNSt3__16__treeINS_12__value_typeIiPK6CDAtomEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000030c2b4	ldr	x1, [sp, #0x38]
000000000030c2b8	mov	x0, x19
000000000030c2bc	bl	__ZNSt3__16__treeINS_12__value_typeIPK6CDAtomiEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000030c2c0	ldr	x0, [sp, #0x18]
000000000030c2c4	cbz	x0, 0x30c2d0
000000000030c2c8	str	x0, [sp, #0x20]
000000000030c2cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000030c2d0	stur	x20, [x29, #-0x48]
000000000030c2d4	sub	x0, x29, #0x48
000000000030c2d8	bl	__ZNSt3__16vectorI12AtomTabEntryNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000030c2dc	adrp	x8, 883 ; 0x67f000
000000000030c2e0	add	x8, x8, #0x120
000000000030c2e4	add	x8, x8, #0x10
000000000030c2e8	str	x8, [sp, #0x90]
000000000030c2ec	add	x8, sp, #0x90
000000000030c2f0	add	x0, x8, #0x238
000000000030c2f4	ldr	x1, [sp, #0x2d0]
000000000030c2f8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000030c2fc	add	x0, sp, #0x90
000000000030c300	bl	__ZN11CdSelectionD2Ev
000000000030c304	add	sp, sp, #0x2f0
000000000030c308	ldp	x29, x30, [sp, #0x40]
000000000030c30c	ldp	x20, x19, [sp, #0x30]
000000000030c310	ldp	x22, x21, [sp, #0x20]
000000000030c314	ldp	x24, x23, [sp, #0x10]
000000000030c318	ldp	x28, x27, [sp], #0x50
000000000030c31c	ret
000000000030c320	b	0x30c32c
000000000030c324	mov	x19, x0
000000000030c328	b	0x30c348
000000000030c32c	mov	x19, x0
000000000030c330	mov	x0, x23
000000000030c334	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000030c338	b	0x30c350
000000000030c33c	mov	x19, x0
000000000030c340	mov	x0, sp
000000000030c344	bl	__ZN20DerivedAtomBondTableD1Ev
000000000030c348	add	x0, sp, #0x90
000000000030c34c	bl	__ZN14CdSetSelectionD1Ev
000000000030c350	mov	x0, x19
000000000030c354	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LabelParserContracted::TransferHydrogenBondsFromAtomsToLabel(CDAtom&)`

- **符号原名**：`__ZN21LabelParserContracted37TransferHydrogenBondsFromAtomsToLabelER6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：131 行

```asm
000000000030c69c	sub	sp, sp, #0xd0
000000000030c6a0	stp	x28, x27, [sp, #0x70]
000000000030c6a4	stp	x26, x25, [sp, #0x80]
000000000030c6a8	stp	x24, x23, [sp, #0x90]
000000000030c6ac	stp	x22, x21, [sp, #0xa0]
000000000030c6b0	stp	x20, x19, [sp, #0xb0]
000000000030c6b4	stp	x29, x30, [sp, #0xc0]
000000000030c6b8	add	x29, sp, #0xc0
000000000030c6bc	mov	x20, x1
000000000030c6c0	mov	x19, x0
000000000030c6c4	add	x1, x0, #0x60
000000000030c6c8	add	x0, sp, #0x50
000000000030c6cc	bl	__ZNSt3__13mapIP6CDAtomP6CDBond6CDlessNS_9allocatorINS_4pairIKS2_S4_EEEEEC2B8ue170006ERKSB_
000000000030c6d0	ldp	x26, x8, [x19, #0x78]
000000000030c6d4	str	x8, [sp, #0x8]
000000000030c6d8	cmp	x26, x8
000000000030c6dc	b.eq	0x30c81c
000000000030c6e0	add	x8, sp, #0x30
000000000030c6e4	add	x28, x8, #0x8
000000000030c6e8	add	x8, sp, #0x18
000000000030c6ec	add	x8, x8, #0x8
000000000030c6f0	str	x8, [sp, #0x10]
000000000030c6f4	add	x22, sp, #0x48
000000000030c6f8	adrp	x23, 878 ; 0x67a000
000000000030c6fc	ldr	x23, [x23, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000030c700	ldr	x0, [x26]
000000000030c704	cbz	x0, 0x30c80c
000000000030c708	adrp	x1, 903 ; 0x693000
000000000030c70c	add	x1, x1, #0x818
000000000030c710	adrp	x2, 905 ; 0x695000
000000000030c714	add	x2, x2, #0xa68
000000000030c718	mov	x3, #0x0
000000000030c71c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000030c720	str	x0, [sp, #0x48]
000000000030c724	cbz	x0, 0x30c80c
000000000030c728	bl	__ZNK6CDAtom16GetHydrogenBondsEv
000000000030c72c	ldp	x27, x21, [x0]
000000000030c730	cmp	x27, x21
000000000030c734	b.eq	0x30c80c
000000000030c738	ldr	x24, [x27]
000000000030c73c	add	x8, sp, #0x30
000000000030c740	mov	x0, x19
000000000030c744	bl	__ZNK21LabelParserContracted10GetObjectsEv
000000000030c748	ldr	x8, [x24, #0xf0]
000000000030c74c	str	x8, [sp, #0x18]
000000000030c750	cbz	x8, 0x30c7c4
000000000030c754	add	x0, sp, #0x30
000000000030c758	add	x1, sp, #0x18
000000000030c75c	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000030c760	cmp	x28, x0
000000000030c764	b.eq	0x30c7c4
000000000030c768	add	x8, sp, #0x18
000000000030c76c	mov	x0, x19
000000000030c770	bl	__ZNK21LabelParserContracted10GetObjectsEv
000000000030c774	ldr	x8, [x24, #0xf8]
000000000030c778	stur	x8, [x29, #-0x58]
000000000030c77c	cbz	x8, 0x30c7b8
000000000030c780	add	x0, sp, #0x18
000000000030c784	sub	x1, x29, #0x58
000000000030c788	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000030c78c	mov	x25, x0
000000000030c790	ldr	x1, [sp, #0x20]
000000000030c794	add	x0, sp, #0x18
000000000030c798	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000030c79c	ldr	x1, [sp, #0x38]
000000000030c7a0	add	x0, sp, #0x30
000000000030c7a4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000030c7a8	ldr	x8, [sp, #0x10]
000000000030c7ac	cmp	x8, x25
000000000030c7b0	b.ne	0x30c804
000000000030c7b4	b	0x30c7d0
000000000030c7b8	ldr	x1, [sp, #0x20]
000000000030c7bc	add	x0, sp, #0x18
000000000030c7c0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000030c7c4	ldr	x1, [sp, #0x38]
000000000030c7c8	add	x0, sp, #0x30
000000000030c7cc	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000030c7d0	str	x22, [sp, #0x30]
000000000030c7d4	add	x0, sp, #0x50
000000000030c7d8	add	x1, sp, #0x48
000000000030c7dc	add	x3, sp, #0x30
000000000030c7e0	add	x4, sp, #0x18
000000000030c7e4	mov	x2, x23
000000000030c7e8	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtomP6CDBondEENS_19__map_value_compareIS3_S6_6CDlessLb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
000000000030c7ec	str	x24, [x0, #0x28]
000000000030c7f0	ldr	x1, [sp, #0x48]
000000000030c7f4	mov	x0, x24
000000000030c7f8	mov	x2, x20
000000000030c7fc	mov	x3, #0x0
000000000030c800	bl	__ZN6CDBond18TransferConnectionEP6CDAtomS1_PS_
000000000030c804	add	x27, x27, #0x8
000000000030c808	b	0x30c730
000000000030c80c	add	x26, x26, #0x8
000000000030c810	ldr	x8, [sp, #0x8]
000000000030c814	cmp	x26, x8
000000000030c818	b.ne	0x30c700
000000000030c81c	add	x1, x19, #0x48
000000000030c820	add	x2, sp, #0x50
000000000030c824	mov	x0, x19
000000000030c828	bl	__ZN21LabelParserContracted9SetECMapsERKNSt3__13mapIP6CDAtomP6CDBond6CDlessNS0_9allocatorINS0_4pairIKS3_S5_EEEEEESE_
000000000030c82c	ldr	x1, [sp, #0x58]
000000000030c830	add	x0, sp, #0x50
000000000030c834	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtomP6CDBondEENS_19__map_value_compareIS3_S6_6CDlessLb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
000000000030c838	ldp	x29, x30, [sp, #0xc0]
000000000030c83c	ldp	x20, x19, [sp, #0xb0]
000000000030c840	ldp	x22, x21, [sp, #0xa0]
000000000030c844	ldp	x24, x23, [sp, #0x90]
000000000030c848	ldp	x26, x25, [sp, #0x80]
000000000030c84c	ldp	x28, x27, [sp, #0x70]
000000000030c850	add	sp, sp, #0xd0
000000000030c854	ret
000000000030c858	b	0x30c890
000000000030c85c	b	0x30c890
000000000030c860	mov	x19, x0
000000000030c864	ldr	x1, [sp, #0x20]
000000000030c868	add	x0, sp, #0x18
000000000030c86c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000030c870	b	0x30c87c
000000000030c874	b	0x30c878
000000000030c878	mov	x19, x0
000000000030c87c	ldr	x1, [sp, #0x38]
000000000030c880	add	x0, sp, #0x30
000000000030c884	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000030c888	b	0x30c894
000000000030c88c	b	0x30c890
000000000030c890	mov	x19, x0
000000000030c894	ldr	x1, [sp, #0x58]
000000000030c898	add	x0, sp, #0x50
000000000030c89c	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtomP6CDBondEENS_19__map_value_compareIS3_S6_6CDlessLb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
000000000030c8a0	mov	x0, x19
000000000030c8a4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LabelParserContracted::GetAttachmentPoints() const`

- **符号原名**：`__ZNK21LabelParserContracted19GetAttachmentPointsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：125 行

```asm
000000000030bd40	sub	sp, sp, #0x80
000000000030bd44	stp	x28, x27, [sp, #0x20]
000000000030bd48	stp	x26, x25, [sp, #0x30]
000000000030bd4c	stp	x24, x23, [sp, #0x40]
000000000030bd50	stp	x22, x21, [sp, #0x50]
000000000030bd54	stp	x20, x19, [sp, #0x60]
000000000030bd58	stp	x29, x30, [sp, #0x70]
000000000030bd5c	add	x29, sp, #0x70
000000000030bd60	mov	x19, x8
000000000030bd64	stp	xzr, xzr, [x8]
000000000030bd68	str	xzr, [x8, #0x10]
000000000030bd6c	ldp	x1, x2, [x0, #0x78]
000000000030bd70	add	x20, sp, #0x8
000000000030bd74	add	x0, sp, #0x8
000000000030bd78	mov	x3, sp
000000000030bd7c	bl	__ZNSt3__13setIP8CDObject6CDlessNS_9allocatorIS2_EEEC2B8ue170006INS_11__wrap_iterIPKS2_EEEET_SC_RKS3_
000000000030bd80	ldr	x27, [sp, #0x8]
000000000030bd84	add	x24, x20, #0x8
000000000030bd88	cmp	x27, x24
000000000030bd8c	b.eq	0x30bed0
000000000030bd90	add	x20, x19, #0x10
000000000030bd94	adrp	x21, 904 ; 0x693000
000000000030bd98	add	x21, x21, #0x818
000000000030bd9c	adrp	x22, 906 ; 0x695000
000000000030bda0	add	x22, x22, #0xa68
000000000030bda4	mov	x25, #0x7ffffffffffffff8
000000000030bda8	mov	x26, #0x1fffffffffffffff
000000000030bdac	ldr	x0, [x27, #0x20]
000000000030bdb0	cbz	x0, 0x30be98
000000000030bdb4	mov	x1, x21
000000000030bdb8	mov	x2, x22
000000000030bdbc	mov	x3, #0x0
000000000030bdc0	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000030bdc4	cbz	x0, 0x30be98
000000000030bdc8	mov	x23, x0
000000000030bdcc	ldr	w8, [x0, #0xf0]
000000000030bdd0	cmp	w8, #0x10
000000000030bdd4	b.ne	0x30be98
000000000030bdd8	ldr	w8, [x23, #0x138]
000000000030bddc	cmp	w8, #0x4
000000000030bde0	ccmp	w8, #0x3, #0x4, ls
000000000030bde4	b.eq	0x30be98
000000000030bde8	mov	x0, x23
000000000030bdec	bl	__ZNK6CDAtom16GetChemicalBondsEv
000000000030bdf0	ldp	x8, x9, [x0]
000000000030bdf4	cmp	x8, x9
000000000030bdf8	b.eq	0x30be98
000000000030bdfc	ldp	x8, x9, [x19, #0x8]
000000000030be00	cmp	x8, x9
000000000030be04	b.eq	0x30be14
000000000030be08	str	x23, [x8], #0x8
000000000030be0c	str	x8, [x19, #0x8]
000000000030be10	b	0x30be98
000000000030be14	ldr	x9, [x19]
000000000030be18	sub	x8, x8, x9
000000000030be1c	asr	x28, x8, #3
000000000030be20	add	x9, x28, #0x1
000000000030be24	lsr	x10, x9, #61
000000000030be28	cbnz	x10, 0x30befc
000000000030be2c	asr	x10, x8, #2
000000000030be30	cmp	x10, x9
000000000030be34	csel	x9, x10, x9, hi
000000000030be38	cmp	x8, x25
000000000030be3c	csel	x1, x9, x26, lo
000000000030be40	cbz	x1, 0x30be50
000000000030be44	mov	x0, x20
000000000030be48	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP6CDAtomEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000030be4c	b	0x30be54
000000000030be50	mov	x0, #0x0
000000000030be54	add	x9, x0, x28, lsl #3
000000000030be58	mov	x10, x9
000000000030be5c	str	x23, [x10], #0x8
000000000030be60	ldp	x11, x8, [x19]
000000000030be64	cmp	x8, x11
000000000030be68	b.eq	0x30be80
000000000030be6c	ldr	x12, [x8, #-0x8]!
000000000030be70	str	x12, [x9, #-0x8]!
000000000030be74	cmp	x8, x11
000000000030be78	b.ne	0x30be6c
000000000030be7c	ldr	x8, [x19]
000000000030be80	add	x11, x0, x1, lsl #3
000000000030be84	stp	x9, x10, [x19]
000000000030be88	str	x11, [x19, #0x10]
000000000030be8c	cbz	x8, 0x30be98
000000000030be90	mov	x0, x8
000000000030be94	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000030be98	ldr	x9, [x27, #0x8]
000000000030be9c	cbz	x9, 0x30beb0
000000000030bea0	mov	x8, x9
000000000030bea4	ldr	x9, [x9]
000000000030bea8	cbnz	x9, 0x30bea0
000000000030beac	b	0x30bec4
000000000030beb0	ldr	x8, [x27, #0x10]
000000000030beb4	ldr	x9, [x8]
000000000030beb8	cmp	x9, x27
000000000030bebc	mov	x27, x8
000000000030bec0	b.ne	0x30beb0
000000000030bec4	mov	x27, x8
000000000030bec8	cmp	x8, x24
000000000030becc	b.ne	0x30bdac
000000000030bed0	ldr	x1, [sp, #0x10]
000000000030bed4	add	x0, sp, #0x8
000000000030bed8	bl	__ZNSt3__16__treeIP8CDObject6CDlessNS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000030bedc	ldp	x29, x30, [sp, #0x70]
000000000030bee0	ldp	x20, x19, [sp, #0x60]
000000000030bee4	ldp	x22, x21, [sp, #0x50]
000000000030bee8	ldp	x24, x23, [sp, #0x40]
000000000030beec	ldp	x26, x25, [sp, #0x30]
000000000030bef0	ldp	x28, x27, [sp, #0x20]
000000000030bef4	add	sp, sp, #0x80
000000000030bef8	ret
000000000030befc	mov	x0, x19
000000000030bf00	bl	__ZNKSt3__16vectorIP6CDAtomNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
000000000030bf04	brk	#0x1
000000000030bf08	b	0x30bf0c
000000000030bf0c	mov	x20, x0
000000000030bf10	ldr	x1, [sp, #0x10]
000000000030bf14	add	x0, sp, #0x8
000000000030bf18	bl	__ZNSt3__16__treeIP8CDObject6CDlessNS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000030bf1c	ldr	x0, [x19]
000000000030bf20	cbz	x0, 0x30bf2c
000000000030bf24	str	x0, [x19, #0x8]
000000000030bf28	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000030bf2c	mov	x0, x20
000000000030bf30	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LabelParserContracted::GetLeavingGroups() const`

- **符号原名**：`__ZNK21LabelParserContracted16GetLeavingGroupsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：92 行

```asm
000000000030bf34	stp	x28, x27, [sp, #-0x60]!
000000000030bf38	stp	x26, x25, [sp, #0x10]
000000000030bf3c	stp	x24, x23, [sp, #0x20]
000000000030bf40	stp	x22, x21, [sp, #0x30]
000000000030bf44	stp	x20, x19, [sp, #0x40]
000000000030bf48	stp	x29, x30, [sp, #0x50]
000000000030bf4c	add	x29, sp, #0x50
000000000030bf50	mov	x19, x8
000000000030bf54	stp	xzr, xzr, [x8]
000000000030bf58	str	xzr, [x8, #0x10]
000000000030bf5c	ldp	x25, x8, [x0, #0x78]
000000000030bf60	cmp	x25, x8
000000000030bf64	b.eq	0x30c05c
000000000030bf68	mov	x20, x0
000000000030bf6c	add	x21, x19, #0x10
000000000030bf70	adrp	x22, 904 ; 0x693000
000000000030bf74	add	x22, x22, #0x818
000000000030bf78	adrp	x23, 906 ; 0x695000
000000000030bf7c	add	x23, x23, #0xa68
000000000030bf80	mov	x26, #0x7ffffffffffffff8
000000000030bf84	mov	x27, #0x1fffffffffffffff
000000000030bf88	ldr	x0, [x25]
000000000030bf8c	cbz	x0, 0x30c04c
000000000030bf90	mov	x1, x22
000000000030bf94	mov	x2, x23
000000000030bf98	mov	x3, #0x0
000000000030bf9c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000030bfa0	cbz	x0, 0x30c04c
000000000030bfa4	mov	x24, x0
000000000030bfa8	bl	__ZNK6CDAtom14IsLeavingGroupEv
000000000030bfac	cbz	w0, 0x30c04c
000000000030bfb0	ldp	x8, x9, [x19, #0x8]
000000000030bfb4	cmp	x8, x9
000000000030bfb8	b.eq	0x30bfc8
000000000030bfbc	str	x24, [x8], #0x8
000000000030bfc0	str	x8, [x19, #0x8]
000000000030bfc4	b	0x30c04c
000000000030bfc8	ldr	x9, [x19]
000000000030bfcc	sub	x8, x8, x9
000000000030bfd0	asr	x28, x8, #3
000000000030bfd4	add	x9, x28, #0x1
000000000030bfd8	lsr	x10, x9, #61
000000000030bfdc	cbnz	x10, 0x30c078
000000000030bfe0	asr	x10, x8, #2
000000000030bfe4	cmp	x10, x9
000000000030bfe8	csel	x9, x10, x9, hi
000000000030bfec	cmp	x8, x26
000000000030bff0	csel	x1, x9, x27, lo
000000000030bff4	cbz	x1, 0x30c004
000000000030bff8	mov	x0, x21
000000000030bffc	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP6CDAtomEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000030c000	b	0x30c008
000000000030c004	mov	x0, #0x0
000000000030c008	add	x9, x0, x28, lsl #3
000000000030c00c	mov	x10, x9
000000000030c010	str	x24, [x10], #0x8
000000000030c014	ldp	x11, x8, [x19]
000000000030c018	cmp	x8, x11
000000000030c01c	b.eq	0x30c034
000000000030c020	ldr	x12, [x8, #-0x8]!
000000000030c024	str	x12, [x9, #-0x8]!
000000000030c028	cmp	x8, x11
000000000030c02c	b.ne	0x30c020
000000000030c030	ldr	x8, [x19]
000000000030c034	add	x11, x0, x1, lsl #3
000000000030c038	stp	x9, x10, [x19]
000000000030c03c	str	x11, [x19, #0x10]
000000000030c040	cbz	x8, 0x30c04c
000000000030c044	mov	x0, x8
000000000030c048	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000030c04c	add	x25, x25, #0x8
000000000030c050	ldr	x8, [x20, #0x80]
000000000030c054	cmp	x25, x8
000000000030c058	b.ne	0x30bf88
000000000030c05c	ldp	x29, x30, [sp, #0x50]
000000000030c060	ldp	x20, x19, [sp, #0x40]
000000000030c064	ldp	x22, x21, [sp, #0x30]
000000000030c068	ldp	x24, x23, [sp, #0x20]
000000000030c06c	ldp	x26, x25, [sp, #0x10]
000000000030c070	ldp	x28, x27, [sp], #0x60
000000000030c074	ret
000000000030c078	mov	x0, x19
000000000030c07c	bl	__ZNKSt3__16vectorIP6CDAtomNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
000000000030c080	brk	#0x1
000000000030c084	b	0x30c088
000000000030c088	mov	x20, x0
000000000030c08c	ldr	x0, [x19]
000000000030c090	cbz	x0, 0x30c09c
000000000030c094	str	x0, [x19, #0x8]
000000000030c098	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000030c09c	mov	x0, x20
000000000030c0a0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LabelParserContracted::TransferHydrogenBondsFromLabelToAtoms(CDAtom&)`

- **符号原名**：`__ZN21LabelParserContracted37TransferHydrogenBondsFromLabelToAtomsER6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：89 行

```asm
000000000030c8a8	sub	sp, sp, #0x60
000000000030c8ac	stp	x22, x21, [sp, #0x30]
000000000030c8b0	stp	x20, x19, [sp, #0x40]
000000000030c8b4	stp	x29, x30, [sp, #0x50]
000000000030c8b8	add	x29, sp, #0x50
000000000030c8bc	ldr	x21, [x0, #0x60]
000000000030c8c0	add	x20, x0, #0x68
000000000030c8c4	cmp	x21, x20
000000000030c8c8	b.eq	0x30c934
000000000030c8cc	mov	x19, x1
000000000030c8d0	ldr	x0, [x21, #0x28]
000000000030c8d4	ldr	x8, [x0, #0xf0]
000000000030c8d8	cmp	x8, x19
000000000030c8dc	b.eq	0x30c8ec
000000000030c8e0	ldr	x8, [x0, #0xf8]
000000000030c8e4	cmp	x8, x19
000000000030c8e8	b.ne	0x30c948
000000000030c8ec	ldr	x2, [x21, #0x20]
000000000030c8f0	mov	x1, x19
000000000030c8f4	mov	x3, #0x0
000000000030c8f8	bl	__ZN6CDBond18TransferConnectionEP6CDAtomS1_PS_
000000000030c8fc	ldr	x9, [x21, #0x8]
000000000030c900	cbz	x9, 0x30c914
000000000030c904	mov	x8, x9
000000000030c908	ldr	x9, [x9]
000000000030c90c	cbnz	x9, 0x30c904
000000000030c910	b	0x30c928
000000000030c914	ldr	x8, [x21, #0x10]
000000000030c918	ldr	x9, [x8]
000000000030c91c	cmp	x9, x21
000000000030c920	mov	x21, x8
000000000030c924	b.ne	0x30c914
000000000030c928	mov	x21, x8
000000000030c92c	cmp	x8, x20
000000000030c930	b.ne	0x30c8d0
000000000030c934	ldp	x29, x30, [sp, #0x50]
000000000030c938	ldp	x20, x19, [sp, #0x40]
000000000030c93c	ldp	x22, x21, [sp, #0x30]
000000000030c940	add	sp, sp, #0x60
000000000030c944	ret
000000000030c948	mov	w0, #0x20
000000000030c94c	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000030c950	mov	x19, x0
000000000030c954	adrp	x1, 800 ; 0x62c000
000000000030c958	add	x1, x1, #0x65c ; literal pool for: "replacedAtom"
000000000030c95c	add	x0, sp, #0x18
000000000030c960	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000030c964	adrp	x1, 800 ; 0x62c000
000000000030c968	add	x1, x1, #0x5f1 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/ParseLbl.cpp"
000000000030c96c	mov	x0, sp
000000000030c970	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000030c974	mov	w21, #0x1
000000000030c978	add	x1, sp, #0x18
000000000030c97c	mov	x2, sp
000000000030c980	mov	x0, x19
000000000030c984	mov	w3, #0xd24
000000000030c988	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
000000000030c98c	mov	w21, #0x0
000000000030c990	adrp	x1, 878 ; 0x67a000
000000000030c994	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
000000000030c998	adrp	x2, 877 ; 0x679000
000000000030c99c	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
000000000030c9a0	mov	x0, x19
000000000030c9a4	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000030c9a8	brk	#0x1
000000000030c9ac	mov	x20, x0
000000000030c9b0	ldrsb	w8, [sp, #0x17]
000000000030c9b4	tbz	w8, #0x1f, 0x30c9c0
000000000030c9b8	ldr	x0, [sp]
000000000030c9bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000030c9c0	ldrsb	w8, [sp, #0x2f]
000000000030c9c4	tbz	w8, #0x1f, 0x30c9d8
000000000030c9c8	ldr	x0, [sp, #0x18]
000000000030c9cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000030c9d0	tbnz	w21, #0x0, 0x30c9fc
000000000030c9d4	b	0x30ca04
000000000030c9d8	cbnz	w21, 0x30c9fc
000000000030c9dc	b	0x30ca04
000000000030c9e0	mov	x20, x0
000000000030c9e4	ldrsb	w8, [sp, #0x2f]
000000000030c9e8	tbz	w8, #0x1f, 0x30c9fc
000000000030c9ec	ldr	x0, [sp, #0x18]
000000000030c9f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000030c9f4	b	0x30c9fc
000000000030c9f8	mov	x20, x0
000000000030c9fc	mov	x0, x19
000000000030ca00	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
000000000030ca04	mov	x0, x20
000000000030ca08	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LabelParserContracted::~LabelParserContracted()`

- **符号原名**：`__ZN21LabelParserContractedD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：86 行

```asm
000000000030bb40	sub	sp, sp, #0x50
000000000030bb44	stp	x22, x21, [sp, #0x20]
000000000030bb48	stp	x20, x19, [sp, #0x30]
000000000030bb4c	stp	x29, x30, [sp, #0x40]
000000000030bb50	add	x29, sp, #0x40
000000000030bb54	mov	x19, x0
000000000030bb58	adrp	x8, 913 ; 0x69c000
000000000030bb5c	add	x8, x8, #0x440
000000000030bb60	str	x8, [x0]
000000000030bb64	add	x20, sp, #0x8
000000000030bb68	add	x8, sp, #0x8
000000000030bb6c	bl	__ZNK21LabelParserContracted10GetObjectsEv
000000000030bb70	ldr	x22, [sp, #0x8]
000000000030bb74	add	x21, x20, #0x8
000000000030bb78	cmp	x22, x21
000000000030bb7c	b.eq	0x30bc14
000000000030bb80	ldr	x0, [x22, #0x20]
000000000030bb84	str	x0, [sp]
000000000030bb88	ldr	x8, [x0, #0x70]
000000000030bb8c	cbz	x8, 0x30bbd0
000000000030bb90	add	x0, x8, #0xc8
000000000030bb94	mov	x1, sp
000000000030bb98	bl	__ZNSt3__16__treeIP8CDObject6CDlessNS_9allocatorIS2_EEE4findIS2_EENS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000030bb9c	mov	x20, x0
000000000030bba0	ldr	x0, [sp]
000000000030bba4	ldr	x8, [x0, #0x70]
000000000030bba8	add	x9, x8, #0xd0
000000000030bbac	cmp	x9, x20
000000000030bbb0	b.eq	0x30bbd0
000000000030bbb4	add	x0, x8, #0xc8
000000000030bbb8	mov	x1, x20
000000000030bbbc	bl	__ZNSt3__16__treeIP8CDObject6CDlessNS_9allocatorIS2_EEE21__remove_node_pointerEPNS_11__tree_nodeIS2_PvEE
000000000030bbc0	mov	x0, x20
000000000030bbc4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000030bbc8	ldr	x0, [sp]
000000000030bbcc	cbz	x0, 0x30bbdc
000000000030bbd0	ldr	x8, [x0]
000000000030bbd4	ldr	x8, [x8, #0x8]
000000000030bbd8	blr	x8
000000000030bbdc	ldr	x9, [x22, #0x8]
000000000030bbe0	cbz	x9, 0x30bbf4
000000000030bbe4	mov	x8, x9
000000000030bbe8	ldr	x9, [x9]
000000000030bbec	cbnz	x9, 0x30bbe4
000000000030bbf0	b	0x30bc08
000000000030bbf4	ldr	x8, [x22, #0x10]
000000000030bbf8	ldr	x9, [x8]
000000000030bbfc	cmp	x9, x22
000000000030bc00	mov	x22, x8
000000000030bc04	b.ne	0x30bbf4
000000000030bc08	mov	x22, x8
000000000030bc0c	cmp	x8, x21
000000000030bc10	b.ne	0x30bb80
000000000030bc14	ldr	x1, [sp, #0x10]
000000000030bc18	add	x0, sp, #0x8
000000000030bc1c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000030bc20	mov	x0, x19
000000000030bc24	ldr	x1, [x0, #0x98]!
000000000030bc28	str	xzr, [x0]
000000000030bc2c	cbz	x1, 0x30bc34
000000000030bc30	bl	__ZNKSt3__114default_deleteI20DerivedAtomBondTableEclB8ue170006EPS1_
000000000030bc34	ldr	x0, [x19, #0x90]
000000000030bc38	str	xzr, [x19, #0x90]
000000000030bc3c	cbz	x0, 0x30bc4c
000000000030bc40	ldr	x8, [x0]
000000000030bc44	ldr	x8, [x8, #0x8]
000000000030bc48	blr	x8
000000000030bc4c	ldr	x0, [x19, #0x78]
000000000030bc50	cbz	x0, 0x30bc5c
000000000030bc54	str	x0, [x19, #0x80]
000000000030bc58	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000030bc5c	add	x0, x19, #0x60
000000000030bc60	ldr	x1, [x19, #0x68]
000000000030bc64	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtomP6CDBondEENS_19__map_value_compareIS3_S6_6CDlessLb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
000000000030bc68	add	x0, x19, #0x48
000000000030bc6c	ldr	x1, [x19, #0x50]
000000000030bc70	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtomP6CDBondEENS_19__map_value_compareIS3_S6_6CDlessLb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
000000000030bc74	mov	x0, x19
000000000030bc78	bl	__ZN11LabelParserD2Ev
000000000030bc7c	ldp	x29, x30, [sp, #0x40]
000000000030bc80	ldp	x20, x19, [sp, #0x30]
000000000030bc84	ldp	x22, x21, [sp, #0x20]
000000000030bc88	add	sp, sp, #0x50
000000000030bc8c	ret
000000000030bc90	bl	___clang_call_terminate
000000000030bc94	bl	___clang_call_terminate
```

### `LabelParserContracted::IsBlobMonomer() const`

- **符号原名**：`__ZNK21LabelParserContracted13IsBlobMonomerEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：57 行

```asm
000000000030ce08	sub	sp, sp, #0x50
000000000030ce0c	stp	x22, x21, [sp, #0x20]
000000000030ce10	stp	x20, x19, [sp, #0x30]
000000000030ce14	stp	x29, x30, [sp, #0x40]
000000000030ce18	add	x29, sp, #0x40
000000000030ce1c	add	x19, sp, #0x8
000000000030ce20	add	x8, sp, #0x8
000000000030ce24	bl	__ZNK21LabelParserContracted10GetObjectsEv
000000000030ce28	ldr	x22, [sp, #0x8]
000000000030ce2c	add	x21, x19, #0x8
000000000030ce30	cmp	x22, x21
000000000030ce34	b.eq	0x30cea4
000000000030ce38	adrp	x19, 903 ; 0x693000
000000000030ce3c	add	x19, x19, #0x818
000000000030ce40	adrp	x20, 905 ; 0x695000
000000000030ce44	add	x20, x20, #0xa68
000000000030ce48	ldr	x0, [x22, #0x20]
000000000030ce4c	cbz	x0, 0x30ce6c
000000000030ce50	mov	x1, x19
000000000030ce54	mov	x2, x20
000000000030ce58	mov	x3, #0x0
000000000030ce5c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000030ce60	cbz	x0, 0x30ce6c
000000000030ce64	bl	__ZNK6CDAtom9IsAnyAtomEv
000000000030ce68	tbnz	w0, #0x0, 0x30cecc
000000000030ce6c	ldr	x9, [x22, #0x8]
000000000030ce70	cbz	x9, 0x30ce84
000000000030ce74	mov	x8, x9
000000000030ce78	ldr	x9, [x9]
000000000030ce7c	cbnz	x9, 0x30ce74
000000000030ce80	b	0x30ce98
000000000030ce84	ldr	x8, [x22, #0x10]
000000000030ce88	ldr	x9, [x8]
000000000030ce8c	cmp	x9, x22
000000000030ce90	mov	x22, x8
000000000030ce94	b.ne	0x30ce84
000000000030ce98	mov	x22, x8
000000000030ce9c	cmp	x8, x21
000000000030cea0	b.ne	0x30ce48
000000000030cea4	mov	w19, #0x0
000000000030cea8	ldr	x1, [sp, #0x10]
000000000030ceac	add	x0, sp, #0x8
000000000030ceb0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000030ceb4	mov	x0, x19
000000000030ceb8	ldp	x29, x30, [sp, #0x40]
000000000030cebc	ldp	x20, x19, [sp, #0x30]
000000000030cec0	ldp	x22, x21, [sp, #0x20]
000000000030cec4	add	sp, sp, #0x50
000000000030cec8	ret
000000000030cecc	mov	w19, #0x1
000000000030ced0	b	0x30cea8
000000000030ced4	mov	x19, x0
000000000030ced8	ldr	x1, [sp, #0x10]
000000000030cedc	add	x0, sp, #0x8
000000000030cee0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000030cee4	mov	x0, x19
000000000030cee8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LabelParserContracted::GetCCMol() const`

- **符号原名**：`__ZNK21LabelParserContracted8GetCCMolEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：53 行

```asm
000000000030ceec	sub	sp, sp, #0x180
000000000030cef0	stp	x28, x27, [sp, #0x150]
000000000030cef4	stp	x20, x19, [sp, #0x160]
000000000030cef8	stp	x29, x30, [sp, #0x170]
000000000030cefc	add	x29, sp, #0x170
000000000030cf00	mov	x19, x0
000000000030cf04	ldr	x8, [x0, #0x90]
000000000030cf08	cbnz	x8, 0x30cf84
000000000030cf0c	add	x0, sp, #0x38
000000000030cf10	bl	0x573574 ; symbol stub for: __ZN10ccMoleculeC1Ev
000000000030cf14	mov	w0, #0x118
000000000030cf18	bl	0x5759bc ; symbol stub for: __Znwm
000000000030cf1c	mov	x20, x0
000000000030cf20	add	x1, sp, #0x38
000000000030cf24	bl	0x57355c ; symbol stub for: __ZN10ccMoleculeC1ERKS_
000000000030cf28	ldr	x0, [x19, #0x90]
000000000030cf2c	str	x20, [x19, #0x90]
000000000030cf30	cbz	x0, 0x30cf40
000000000030cf34	ldr	x8, [x0]
000000000030cf38	ldr	x8, [x8, #0x8]
000000000030cf3c	blr	x8
000000000030cf40	add	x0, sp, #0x38
000000000030cf44	bl	0x573580 ; symbol stub for: __ZN10ccMoleculeD1Ev
000000000030cf48	mov	x0, x19
000000000030cf4c	bl	__ZNK21LabelParserContracted23GetDerivedAtomBondTableEv
000000000030cf50	ldr	x1, [x19, #0x90]
000000000030cf54	add	x8, sp, #0x8
000000000030cf58	mov	x2, #0x0
000000000030cf5c	mov	w3, #0x0
000000000030cf60	bl	__Z9Abt2ccMolRK13AtomBondTableR10ccMoleculeP9SdgStylesb
000000000030cf64	ldr	x0, [sp, #0x20]
000000000030cf68	cbz	x0, 0x30cf74
000000000030cf6c	str	x0, [sp, #0x28]
000000000030cf70	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000030cf74	ldr	x0, [sp, #0x8]
000000000030cf78	cbz	x0, 0x30cf84
000000000030cf7c	str	x0, [sp, #0x10]
000000000030cf80	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000030cf84	ldr	x0, [x19, #0x90]
000000000030cf88	ldp	x29, x30, [sp, #0x170]
000000000030cf8c	ldp	x20, x19, [sp, #0x160]
000000000030cf90	ldp	x28, x27, [sp, #0x150]
000000000030cf94	add	sp, sp, #0x180
000000000030cf98	ret
000000000030cf9c	mov	x19, x0
000000000030cfa0	mov	x0, x20
000000000030cfa4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000030cfa8	b	0x30cfb0
000000000030cfac	mov	x19, x0
000000000030cfb0	add	x0, sp, #0x38
000000000030cfb4	bl	0x573580 ; symbol stub for: __ZN10ccMoleculeD1Ev
000000000030cfb8	mov	x0, x19
000000000030cfbc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LabelParserContracted::ResizeCaptions(cs::MatrixTemplate2D<double> const&, cs::MatrixTemplate2D<double> const*)`

- **符号原名**：`__ZN21LabelParserContracted14ResizeCaptionsERKN2cs16MatrixTemplate2DIdEEPS3_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：52 行

```asm
000000000030cd34	stp	x28, x27, [sp, #-0x60]!
000000000030cd38	stp	x26, x25, [sp, #0x10]
000000000030cd3c	stp	x24, x23, [sp, #0x20]
000000000030cd40	stp	x22, x21, [sp, #0x30]
000000000030cd44	stp	x20, x19, [sp, #0x40]
000000000030cd48	stp	x29, x30, [sp, #0x50]
000000000030cd4c	add	x29, sp, #0x50
000000000030cd50	ldp	x27, x8, [x0, #0x78]
000000000030cd54	cmp	x27, x8
000000000030cd58	b.eq	0x30cde8
000000000030cd5c	mov	x19, x2
000000000030cd60	mov	x20, x1
000000000030cd64	mov	x21, x0
000000000030cd68	adrp	x22, 903 ; 0x693000
000000000030cd6c	add	x22, x22, #0x818
000000000030cd70	adrp	x23, 905 ; 0x695000
000000000030cd74	add	x23, x23, #0xa68
000000000030cd78	adrp	x24, 885 ; 0x681000
000000000030cd7c	add	x24, x24, #0xf18
000000000030cd80	ldr	x25, [x27]
000000000030cd84	cbz	x25, 0x30cdd8
000000000030cd88	mov	x0, x25
000000000030cd8c	mov	x1, x22
000000000030cd90	mov	x2, x23
000000000030cd94	mov	x3, #0x0
000000000030cd98	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000030cd9c	cbz	x0, 0x30cdb4
000000000030cda0	mov	x26, x0
000000000030cda4	bl	__ZNK6CDAtom9IsLabeledEv
000000000030cda8	cbz	w0, 0x30cdd8
000000000030cdac	ldr	x0, [x26, #0xf8]
000000000030cdb0	b	0x30cdcc
000000000030cdb4	mov	x0, x25
000000000030cdb8	mov	x1, x22
000000000030cdbc	mov	x2, x24
000000000030cdc0	mov	x3, #0x0
000000000030cdc4	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000030cdc8	cbz	x0, 0x30cdd8
000000000030cdcc	mov	x1, x20
000000000030cdd0	mov	x2, x19
000000000030cdd4	bl	__ZN6CDText16ResizeOneCaptionERKN2cs16MatrixTemplate2DIdEEPS3_
000000000030cdd8	add	x27, x27, #0x8
000000000030cddc	ldr	x8, [x21, #0x80]
000000000030cde0	cmp	x27, x8
000000000030cde4	b.ne	0x30cd80
000000000030cde8	ldp	x29, x30, [sp, #0x50]
000000000030cdec	ldp	x20, x19, [sp, #0x40]
000000000030cdf0	ldp	x22, x21, [sp, #0x30]
000000000030cdf4	ldp	x24, x23, [sp, #0x20]
000000000030cdf8	ldp	x26, x25, [sp, #0x10]
000000000030cdfc	ldp	x28, x27, [sp], #0x60
000000000030ce00	ret
```

### `LabelParserContracted::Transform(cs::MatrixTemplate2D<double> const&)`

- **符号原名**：`__ZN21LabelParserContracted9TransformERKN2cs16MatrixTemplate2DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：48 行

```asm
000000000030cbb4	stp	x24, x23, [sp, #-0x40]!
000000000030cbb8	stp	x22, x21, [sp, #0x10]
000000000030cbbc	stp	x20, x19, [sp, #0x20]
000000000030cbc0	stp	x29, x30, [sp, #0x30]
000000000030cbc4	add	x29, sp, #0x30
000000000030cbc8	mov	x19, x1
000000000030cbcc	mov	x20, x0
000000000030cbd0	ldp	x21, x8, [x0, #0x78]
000000000030cbd4	cmp	x21, x8
000000000030cbd8	b.eq	0x30cc44
000000000030cbdc	ldr	x0, [x21], #0x8
000000000030cbe0	ldr	x8, [x0]
000000000030cbe4	ldr	x8, [x8, #0x2e0]
000000000030cbe8	mov	x1, x19
000000000030cbec	blr	x8
000000000030cbf0	ldr	x8, [x20, #0x80]
000000000030cbf4	cmp	x21, x8
000000000030cbf8	b.ne	0x30cbdc
000000000030cbfc	ldr	x23, [x20, #0x78]
000000000030cc00	cmp	x21, x23
000000000030cc04	b.eq	0x30cc44
000000000030cc08	ldr	x21, [x23]
000000000030cc0c	mov	w0, #0x50
000000000030cc10	bl	0x5759bc ; symbol stub for: __Znwm
000000000030cc14	mov	x22, x0
000000000030cc18	ldr	x8, [x23]
000000000030cc1c	ldr	x8, [x8, #0x70]
000000000030cc20	ldr	x1, [x8, #0x8]
000000000030cc24	mov	x2, x20
000000000030cc28	bl	__ZN19UndoTransformParserC2EP12DocumentBaseP11LabelParser
000000000030cc2c	ldr	x8, [x21]
000000000030cc30	ldr	x8, [x8, #0x1c8]
000000000030cc34	mov	x0, x21
000000000030cc38	mov	x1, x22
000000000030cc3c	mov	w2, #0x1
000000000030cc40	blr	x8
000000000030cc44	mov	x0, x20
000000000030cc48	mov	x1, x19
000000000030cc4c	ldp	x29, x30, [sp, #0x30]
000000000030cc50	ldp	x20, x19, [sp, #0x20]
000000000030cc54	ldp	x22, x21, [sp, #0x10]
000000000030cc58	ldp	x24, x23, [sp], #0x40
000000000030cc5c	b	__ZN11LabelParser9TransformERKN2cs16MatrixTemplate2DIdEE
000000000030cc60	mov	x19, x0
000000000030cc64	mov	x0, x22
000000000030cc68	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000030cc6c	mov	x0, x19
000000000030cc70	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LabelParserContracted::Transform(cs::MatrixTemplate3D<double> const&)`

- **符号原名**：`__ZN21LabelParserContracted9TransformERKN2cs16MatrixTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：48 行

```asm
000000000030cc74	stp	x24, x23, [sp, #-0x40]!
000000000030cc78	stp	x22, x21, [sp, #0x10]
000000000030cc7c	stp	x20, x19, [sp, #0x20]
000000000030cc80	stp	x29, x30, [sp, #0x30]
000000000030cc84	add	x29, sp, #0x30
000000000030cc88	mov	x19, x1
000000000030cc8c	mov	x20, x0
000000000030cc90	ldp	x21, x8, [x0, #0x78]
000000000030cc94	cmp	x21, x8
000000000030cc98	b.eq	0x30cd04
000000000030cc9c	ldr	x0, [x21], #0x8
000000000030cca0	ldr	x8, [x0]
000000000030cca4	ldr	x8, [x8, #0x2e8]
000000000030cca8	mov	x1, x19
000000000030ccac	blr	x8
000000000030ccb0	ldr	x8, [x20, #0x80]
000000000030ccb4	cmp	x21, x8
000000000030ccb8	b.ne	0x30cc9c
000000000030ccbc	ldr	x23, [x20, #0x78]
000000000030ccc0	cmp	x21, x23
000000000030ccc4	b.eq	0x30cd04
000000000030ccc8	ldr	x21, [x23]
000000000030cccc	mov	w0, #0x50
000000000030ccd0	bl	0x5759bc ; symbol stub for: __Znwm
000000000030ccd4	mov	x22, x0
000000000030ccd8	ldr	x8, [x23]
000000000030ccdc	ldr	x8, [x8, #0x70]
000000000030cce0	ldr	x1, [x8, #0x8]
000000000030cce4	mov	x2, x20
000000000030cce8	bl	__ZN19UndoTransformParserC2EP12DocumentBaseP11LabelParser
000000000030ccec	ldr	x8, [x21]
000000000030ccf0	ldr	x8, [x8, #0x1c8]
000000000030ccf4	mov	x0, x21
000000000030ccf8	mov	x1, x22
000000000030ccfc	mov	w2, #0x1
000000000030cd00	blr	x8
000000000030cd04	mov	x0, x20
000000000030cd08	mov	x1, x19
000000000030cd0c	ldp	x29, x30, [sp, #0x30]
000000000030cd10	ldp	x20, x19, [sp, #0x20]
000000000030cd14	ldp	x22, x21, [sp, #0x10]
000000000030cd18	ldp	x24, x23, [sp], #0x40
000000000030cd1c	b	__ZN11LabelParser9TransformERKN2cs16MatrixTemplate3DIdEE
000000000030cd20	mov	x19, x0
000000000030cd24	mov	x0, x22
000000000030cd28	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000030cd2c	mov	x0, x19
000000000030cd30	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LabelParserContracted::GetObjects() const`

- **符号原名**：`__ZNK21LabelParserContracted10GetObjectsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
000000000030bc98	sub	sp, sp, #0x40
000000000030bc9c	stp	x22, x21, [sp, #0x10]
000000000030bca0	stp	x20, x19, [sp, #0x20]
000000000030bca4	stp	x29, x30, [sp, #0x30]
000000000030bca8	add	x29, sp, #0x30
000000000030bcac	mov	x19, x8
000000000030bcb0	str	xzr, [x8, #0x10]
000000000030bcb4	str	xzr, [x8, #0x8]!
000000000030bcb8	str	x8, [x19]
000000000030bcbc	ldp	x21, x8, [x0, #0x78]
000000000030bcc0	cmp	x21, x8
000000000030bcc4	b.eq	0x30bcfc
000000000030bcc8	mov	x20, x0
000000000030bccc	ldr	x9, [x21]
000000000030bcd0	ldrb	w10, [x9, #0x38]
000000000030bcd4	cbnz	w10, 0x30bcf0
000000000030bcd8	str	x9, [sp, #0x8]
000000000030bcdc	add	x1, sp, #0x8
000000000030bce0	add	x2, sp, #0x8
000000000030bce4	mov	x0, x19
000000000030bce8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000030bcec	ldr	x8, [x20, #0x80]
000000000030bcf0	add	x21, x21, #0x8
000000000030bcf4	cmp	x21, x8
000000000030bcf8	b.ne	0x30bccc
000000000030bcfc	ldp	x29, x30, [sp, #0x30]
000000000030bd00	ldp	x20, x19, [sp, #0x20]
000000000030bd04	ldp	x22, x21, [sp, #0x10]
000000000030bd08	add	sp, sp, #0x40
000000000030bd0c	ret
000000000030bd10	mov	x20, x0
000000000030bd14	ldr	x1, [x19, #0x8]
000000000030bd18	mov	x0, x19
000000000030bd1c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000030bd20	mov	x0, x20
000000000030bd24	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LabelParserContracted::HasLeavingGroups() const`

- **符号原名**：`__ZNK21LabelParserContracted16HasLeavingGroupsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
000000000030c0a4	stp	x24, x23, [sp, #-0x40]!
000000000030c0a8	stp	x22, x21, [sp, #0x10]
000000000030c0ac	stp	x20, x19, [sp, #0x20]
000000000030c0b0	stp	x29, x30, [sp, #0x30]
000000000030c0b4	add	x29, sp, #0x30
000000000030c0b8	ldp	x22, x23, [x0, #0x78]
000000000030c0bc	cmp	x22, x23
000000000030c0c0	b.eq	0x30c10c
000000000030c0c4	mov	x19, x0
000000000030c0c8	adrp	x20, 903 ; 0x693000
000000000030c0cc	add	x20, x20, #0x818
000000000030c0d0	adrp	x21, 905 ; 0x695000
000000000030c0d4	add	x21, x21, #0xa68
000000000030c0d8	ldr	x0, [x22]
000000000030c0dc	cbz	x0, 0x30c100
000000000030c0e0	mov	x1, x20
000000000030c0e4	mov	x2, x21
000000000030c0e8	mov	x3, #0x0
000000000030c0ec	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000030c0f0	cbz	x0, 0x30c100
000000000030c0f4	bl	__ZNK6CDAtom14IsLeavingGroupEv
000000000030c0f8	tbnz	w0, #0x0, 0x30c124
000000000030c0fc	ldr	x23, [x19, #0x80]
000000000030c100	add	x22, x22, #0x8
000000000030c104	cmp	x22, x23
000000000030c108	b.ne	0x30c0d8
000000000030c10c	mov	w0, #0x0
000000000030c110	ldp	x29, x30, [sp, #0x30]
000000000030c114	ldp	x20, x19, [sp, #0x20]
000000000030c118	ldp	x22, x21, [sp, #0x10]
000000000030c11c	ldp	x24, x23, [sp], #0x40
000000000030c120	ret
000000000030c124	mov	w0, #0x1
000000000030c128	b	0x30c110
```

### `LabelParserContracted::Flip(FlipType, cs::PointTemplate3D<double> const&, bool)`

- **符号原名**：`__ZN21LabelParserContracted4FlipE8FlipTypeRKN2cs15PointTemplate3DIdEEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：30 行

```asm
000000000030d63c	stp	x24, x23, [sp, #-0x40]!
000000000030d640	stp	x22, x21, [sp, #0x10]
000000000030d644	stp	x20, x19, [sp, #0x20]
000000000030d648	stp	x29, x30, [sp, #0x30]
000000000030d64c	add	x29, sp, #0x30
000000000030d650	mov	x19, x3
000000000030d654	mov	x20, x2
000000000030d658	mov	x21, x1
000000000030d65c	mov	x22, x0
000000000030d660	ldp	x23, x8, [x0, #0x78]
000000000030d664	cmp	x23, x8
000000000030d668	b.eq	0x30d690
000000000030d66c	ldr	x0, [x23], #0x8
000000000030d670	ldr	x8, [x0]
000000000030d674	ldr	x8, [x8, #0x2d0]
000000000030d678	mov	x1, x21
000000000030d67c	mov	x2, x20
000000000030d680	mov	x3, x19
000000000030d684	blr	x8
000000000030d688	ldr	x8, [x22, #0x80]
000000000030d68c	b	0x30d664
000000000030d690	mov	x0, x22
000000000030d694	mov	x1, x21
000000000030d698	mov	x2, x20
000000000030d69c	mov	x3, x19
000000000030d6a0	ldp	x29, x30, [sp, #0x30]
000000000030d6a4	ldp	x20, x19, [sp, #0x20]
000000000030d6a8	ldp	x22, x21, [sp, #0x10]
000000000030d6ac	ldp	x24, x23, [sp], #0x40
000000000030d6b0	b	__ZN11LabelParser4FlipE8FlipTypeRKN2cs15PointTemplate3DIdEEb
```

### `LabelParserContracted::GetNumConnections()`

- **符号原名**：`__ZN21LabelParserContracted17GetNumConnectionsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
000000000030d734	sub	sp, sp, #0x40
000000000030d738	stp	x20, x19, [sp, #0x20]
000000000030d73c	stp	x29, x30, [sp, #0x30]
000000000030d740	add	x29, sp, #0x30
000000000030d744	add	x8, sp, #0x8
000000000030d748	bl	__ZNK21LabelParserContracted19GetAttachmentPointsEv
000000000030d74c	ldp	x19, x20, [sp, #0x8]
000000000030d750	cbz	x19, 0x30d760
000000000030d754	str	x19, [sp, #0x10]
000000000030d758	mov	x0, x19
000000000030d75c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000030d760	sub	x8, x20, x19
000000000030d764	lsr	x0, x8, #3
000000000030d768	ldp	x29, x30, [sp, #0x30]
000000000030d76c	ldp	x20, x19, [sp, #0x20]
000000000030d770	add	sp, sp, #0x40
000000000030d774	ret
```

### `LabelParserContracted::~LabelParserContracted()`

- **符号原名**：`__ZN21LabelParserContractedD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000030bd2c	stp	x29, x30, [sp, #-0x10]!
000000000030bd30	mov	x29, sp
000000000030bd34	bl	__ZN21LabelParserContractedD2Ev
000000000030bd38	ldp	x29, x30, [sp], #0x10
000000000030bd3c	b	0x5759a4 ; symbol stub for: __ZdlPv
```

