# 类反汇编规范：`RDFileExporter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `RDFileExporter::RDFileExporter(MDLConnTabVersion)` | 8 | Medium |
| `RDFileExporter::RDFileExporter(MDLConnTabVersion)` | 8 | Medium |
| `RDFileExporter::GetMimeTypes() const` | 41 | Complex |
| `RDFileExporter::GetFileExtensions() const` | 29 | Medium |
| `RDFileExporter::Export(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, FileExporter::ExportOptions const&, std::__1::function<bool (FileExporter::ExportCallbackArgs const&)>)` | 352 | Complex |
| `RDFileExporter::~RDFileExporter()` | 1 | Trivial/Inline |
| `RDFileExporter::~RDFileExporter()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `RDFileExporter::Export(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, FileExporter::ExportOptions const&, std::__1::function<bool (FileExporter::ExportCallbackArgs const&)>)`

- **符号原名**：`__ZN14RDFileExporter6ExportERK11CdSelectionRNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEERKN12FileExporter13ExportOptionsENS3_8functionIFbRKNS9_18ExportCallbackArgsEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：352 行

```asm
00000000004a14bc	stp	x28, x27, [sp, #-0x60]!
00000000004a14c0	stp	x26, x25, [sp, #0x10]
00000000004a14c4	stp	x24, x23, [sp, #0x20]
00000000004a14c8	stp	x22, x21, [sp, #0x30]
00000000004a14cc	stp	x20, x19, [sp, #0x40]
00000000004a14d0	stp	x29, x30, [sp, #0x50]
00000000004a14d4	add	x29, sp, #0x50
00000000004a14d8	sub	sp, sp, #0x380
00000000004a14dc	str	x4, [sp, #0x28]
00000000004a14e0	mov	x20, x3
00000000004a14e4	mov	x19, x2
00000000004a14e8	mov	x23, x1
00000000004a14ec	mov	x21, x0
00000000004a14f0	adrp	x8, 473 ; 0x67a000
00000000004a14f4	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000004a14f8	ldr	x8, [x8]
00000000004a14fc	stur	x8, [x29, #-0x60]
00000000004a1500	mov	w0, #0x50
00000000004a1504	bl	__Z18IsFeatureAvailable7Feature
00000000004a1508	tbz	w0, #0x0, 0x4a1914
00000000004a150c	sub	x0, x29, #0x90
00000000004a1510	mov	x1, x23
00000000004a1514	bl	__ZN26HydrogenBondFragmentMergerC1ERK11CdSelection
00000000004a1518	sub	x0, x29, #0xb8
00000000004a151c	mov	x1, x23
00000000004a1520	bl	__ZN17SelectionAnalyzerC1ERK11CdSelection
00000000004a1524	stp	x21, x20, [sp, #0x8]
00000000004a1528	str	x19, [sp]
00000000004a152c	sub	x8, x29, #0xd0
00000000004a1530	sub	x0, x29, #0xb8
00000000004a1534	mov	x1, x23
00000000004a1538	bl	__ZN17SelectionAnalyzer26GetOrderedListOfStructuresERK11CdSelection
00000000004a153c	stp	xzr, xzr, [x29, #-0xe8]
00000000004a1540	stur	xzr, [x29, #-0xd8]
00000000004a1544	ldp	x24, x28, [x29, #-0xd0]
00000000004a1548	cmp	x24, x28
00000000004a154c	b.eq	0x4a1810
00000000004a1550	add	x8, sp, #0x50
00000000004a1554	add	x19, x8, #0x8
00000000004a1558	add	x9, sp, #0x78
00000000004a155c	add	x9, x9, #0x8
00000000004a1560	add	x25, x8, #0x10
00000000004a1564	add	x8, x8, #0x18
00000000004a1568	stp	x8, x9, [sp, #0x18]
00000000004a156c	add	x8, sp, #0x90
00000000004a1570	add	x26, x8, #0x238
00000000004a1574	mov	w21, #0x1
00000000004a1578	adrp	x8, 478 ; 0x67f000
00000000004a157c	add	x8, x8, #0x120
00000000004a1580	add	x22, x8, #0x10
00000000004a1584	mov	x20, #-0x1
00000000004a1588	ldr	x1, [x23, #0x10]
00000000004a158c	add	x0, sp, #0x90
00000000004a1590	mov	x2, x24
00000000004a1594	mov	w3, #0x0
00000000004a1598	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
00000000004a159c	stp	xzr, xzr, [x19]
00000000004a15a0	str	x19, [sp, #0x50]
00000000004a15a4	add	x0, sp, #0x90
00000000004a15a8	bl	__ZNK11CdSelection19RefreshCachedGroupsEv
00000000004a15ac	ldr	x8, [sp, #0x128]
00000000004a15b0	ldr	x9, [x8], #0x8
00000000004a15b4	cmp	x9, x8
00000000004a15b8	b.eq	0x4a1600
00000000004a15bc	ldr	x10, [x9, #0x20]
00000000004a15c0	ldr	x11, [x10, #0x30]
00000000004a15c4	cbz	x11, 0x4a162c
00000000004a15c8	ldr	x11, [x9, #0x8]
00000000004a15cc	cbz	x11, 0x4a15e0
00000000004a15d0	mov	x10, x11
00000000004a15d4	ldr	x11, [x11]
00000000004a15d8	cbnz	x11, 0x4a15d0
00000000004a15dc	b	0x4a15f4
00000000004a15e0	ldr	x10, [x9, #0x10]
00000000004a15e4	ldr	x11, [x10]
00000000004a15e8	cmp	x11, x9
00000000004a15ec	mov	x9, x10
00000000004a15f0	b.ne	0x4a15e0
00000000004a15f4	mov	x9, x10
00000000004a15f8	cmp	x10, x8
00000000004a15fc	b.ne	0x4a15bc
00000000004a1600	ldp	x8, x1, [sp, #0x50]
00000000004a1604	stp	x8, x1, [sp, #0x78]
00000000004a1608	ldr	x8, [sp, #0x60]
00000000004a160c	str	x8, [sp, #0x88]
00000000004a1610	cbz	x8, 0x4a1640
00000000004a1614	ldr	x8, [sp, #0x20]
00000000004a1618	str	x8, [x1, #0x10]
00000000004a161c	str	x19, [sp, #0x50]
00000000004a1620	stp	xzr, xzr, [x19]
00000000004a1624	mov	x1, #0x0
00000000004a1628	b	0x4a1648
00000000004a162c	add	x1, x10, #0xc8
00000000004a1630	add	x0, sp, #0x78
00000000004a1634	bl	__ZNSt3__13mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES6_NS_4lessIS6_EENS4_INS_4pairIKS6_S6_EEEEEC2B8ue170006ERKSD_
00000000004a1638	ldr	x1, [sp, #0x58]
00000000004a163c	b	0x4a1648
00000000004a1640	ldr	x8, [sp, #0x20]
00000000004a1644	str	x8, [sp, #0x78]
00000000004a1648	add	x0, sp, #0x50
00000000004a164c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000004a1650	add	x0, sp, #0x90
00000000004a1654	bl	__ZNK11CdSelection20GetCDXDocumentObjectEv
00000000004a1658	mov	x1, x0
00000000004a165c	add	x8, sp, #0x30
00000000004a1660	sub	x0, x29, #0x88
00000000004a1664	bl	__ZNSt3__115allocate_sharedB8ue170006I11CDXDocumentNS_9allocatorIS1_EEJRKS1_EvEENS_10shared_ptrIT_EERKT0_DpOT1_
00000000004a1668	ldp	x8, x9, [sp, #0x30]
00000000004a166c	stp	x8, x9, [sp, #0x40]
00000000004a1670	stp	xzr, xzr, [sp, #0x30]
00000000004a1674	add	x0, sp, #0x50
00000000004a1678	add	x1, sp, #0x40
00000000004a167c	add	x2, sp, #0x78
00000000004a1680	bl	__ZN16FileReaderWriter22FileReaderWriterRecordC2ENSt3__110shared_ptrI9CDXObjectEERKNS1_3mapINS1_12basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEESB_NS1_4lessISB_EENS9_INS1_4pairIKSB_SB_EEEEEE
00000000004a1684	ldp	x8, x9, [x29, #-0xe0]
00000000004a1688	cmp	x8, x9
00000000004a168c	b.hs	0x4a16d8
00000000004a1690	ldr	x9, [sp, #0x50]
00000000004a1694	str	x9, [x8]
00000000004a1698	ldr	x9, [sp, #0x58]
00000000004a169c	str	x9, [x8, #0x8]
00000000004a16a0	stp	xzr, xzr, [sp, #0x50]
00000000004a16a4	ldr	x9, [sp, #0x60]
00000000004a16a8	str	x9, [x8, #0x10]
00000000004a16ac	ldr	x10, [sp, #0x68]
00000000004a16b0	mov	x9, x8
00000000004a16b4	str	x10, [x9, #0x18]!
00000000004a16b8	ldr	x11, [sp, #0x70]
00000000004a16bc	str	x11, [x9, #0x8]
00000000004a16c0	cbz	x11, 0x4a16e8
00000000004a16c4	str	x9, [x10, #0x10]
00000000004a16c8	ldr	x9, [sp, #0x18]
00000000004a16cc	str	x9, [sp, #0x60]
00000000004a16d0	stp	xzr, xzr, [x9]
00000000004a16d4	b	0x4a16ec
00000000004a16d8	sub	x0, x29, #0xe8
00000000004a16dc	add	x1, sp, #0x50
00000000004a16e0	bl	__ZNSt3__16vectorIN16FileReaderWriter22FileReaderWriterRecordENS_9allocatorIS2_EEE21__push_back_slow_pathIS2_EEvOT_
00000000004a16e4	b	0x4a16f4
00000000004a16e8	str	x9, [x8, #0x10]
00000000004a16ec	add	x8, x8, #0x28
00000000004a16f0	stur	x8, [x29, #-0xe0]
00000000004a16f4	ldr	x1, [sp, #0x68]
00000000004a16f8	mov	x0, x25
00000000004a16fc	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000004a1700	ldr	x27, [sp, #0x58]
00000000004a1704	cbz	x27, 0x4a172c
00000000004a1708	add	x8, x27, #0x8
00000000004a170c	ldaddal	x20, x8, [x8]
00000000004a1710	cbnz	x8, 0x4a172c
00000000004a1714	ldr	x8, [x27]
00000000004a1718	ldr	x8, [x8, #0x10]
00000000004a171c	mov	x0, x27
00000000004a1720	blr	x8
00000000004a1724	mov	x0, x27
00000000004a1728	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
00000000004a172c	ldr	x27, [sp, #0x48]
00000000004a1730	cbz	x27, 0x4a1758
00000000004a1734	add	x8, x27, #0x8
00000000004a1738	ldaddal	x20, x8, [x8]
00000000004a173c	cbnz	x8, 0x4a1758
00000000004a1740	ldr	x8, [x27]
00000000004a1744	ldr	x8, [x8, #0x10]
00000000004a1748	mov	x0, x27
00000000004a174c	blr	x8
00000000004a1750	mov	x0, x27
00000000004a1754	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
00000000004a1758	ldr	x27, [sp, #0x38]
00000000004a175c	cbz	x27, 0x4a1784
00000000004a1760	add	x8, x27, #0x8
00000000004a1764	ldaddal	x20, x8, [x8]
00000000004a1768	cbnz	x8, 0x4a1784
00000000004a176c	ldr	x8, [x27]
00000000004a1770	ldr	x8, [x8, #0x10]
00000000004a1774	mov	x0, x27
00000000004a1778	blr	x8
00000000004a177c	mov	x0, x27
00000000004a1780	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
00000000004a1784	ldr	x8, [sp, #0x28]
00000000004a1788	ldr	x0, [x8, #0x18]
00000000004a178c	cbz	x0, 0x4a17cc
00000000004a1790	mov	w8, #0x64
00000000004a1794	mul	x8, x21, x8
00000000004a1798	ldp	x10, x9, [x29, #-0xd0]
00000000004a179c	sub	x9, x9, x10
00000000004a17a0	asr	x9, x9, #3
00000000004a17a4	mov	x10, #-0x5555555555555556
00000000004a17a8	movk	x10, #0xaaab
00000000004a17ac	mul	x9, x9, x10
00000000004a17b0	udiv	x8, x8, x9
00000000004a17b4	str	w8, [sp, #0x50]
00000000004a17b8	ldr	x8, [x0]
00000000004a17bc	ldr	x8, [x8, #0x30]
00000000004a17c0	add	x1, sp, #0x50
00000000004a17c4	blr	x8
00000000004a17c8	tbz	w0, #0x0, 0x4a17d8
00000000004a17cc	mov	w27, #0x0
00000000004a17d0	add	x21, x21, #0x1
00000000004a17d4	b	0x4a17dc
00000000004a17d8	mov	w27, #0x1
00000000004a17dc	ldr	x1, [sp, #0x80]
00000000004a17e0	add	x0, sp, #0x78
00000000004a17e4	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000004a17e8	str	x22, [sp, #0x90]
00000000004a17ec	ldr	x1, [sp, #0x2d0]
00000000004a17f0	mov	x0, x26
00000000004a17f4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004a17f8	add	x0, sp, #0x90
00000000004a17fc	bl	__ZN11CdSelectionD2Ev
00000000004a1800	tbnz	w27, #0x0, 0x4a1810
00000000004a1804	add	x24, x24, #0x18
00000000004a1808	cmp	x24, x28
00000000004a180c	b.ne	0x4a1588
00000000004a1810	add	x0, sp, #0x90
00000000004a1814	bl	0x573a78 ; symbol stub for: __ZN15MDLRDFileWriterC1Ev
00000000004a1818	add	x0, sp, #0x90
00000000004a181c	ldr	x19, [sp, #0x10]
00000000004a1820	mov	x1, x19
00000000004a1824	bl	0x573a48 ; symbol stub for: __ZN15MDLRDFileWriter15SetDocumentNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004a1828	ldr	x8, [sp, #0x8]
00000000004a182c	ldr	w1, [x8, #0x8]
00000000004a1830	add	x0, sp, #0x90
00000000004a1834	bl	0x573a54 ; symbol stub for: __ZN15MDLRDFileWriter25SetConnectionTableVersionE17MDLConnTabVersion
00000000004a1838	ldr	w1, [x19, #0x30]
00000000004a183c	add	x0, sp, #0x90
00000000004a1840	bl	0x573a60 ; symbol stub for: __ZN15MDLRDFileWriter30SetEnhancedStereochemistryModeE15MDLWriteESCMode
00000000004a1844	stur	xzr, [x29, #-0x68]
00000000004a1848	sub	x20, x29, #0x80
00000000004a184c	add	x0, sp, #0x90
00000000004a1850	sub	x1, x29, #0xe8
00000000004a1854	sub	x3, x29, #0x80
00000000004a1858	ldr	x2, [sp]
00000000004a185c	bl	0x573a6c ; symbol stub for: __ZN15MDLRDFileWriter5WriteERKNSt3__16vectorIN16FileReaderWriter22FileReaderWriterRecordENS0_9allocatorIS3_EEEERNS0_13basic_ostreamIcNS0_11char_traitsIcEEEENS0_8functionIFbiEEE
00000000004a1860	ldur	x0, [x29, #-0x68]
00000000004a1864	cmp	x0, x20
00000000004a1868	b.eq	0x4a1878
00000000004a186c	cbz	x0, 0x4a188c
00000000004a1870	mov	w8, #0x5
00000000004a1874	b	0x4a1880
00000000004a1878	mov	w8, #0x4
00000000004a187c	sub	x0, x29, #0x80
00000000004a1880	ldr	x9, [x0]
00000000004a1884	ldr	x8, [x9, x8, lsl #3]
00000000004a1888	blr	x8
00000000004a188c	adrp	x8, 473 ; 0x67a000
00000000004a1890	ldr	x8, [x8, #0xa28] ; literal pool symbol address: __ZTV15MDLRDFileWriter
00000000004a1894	add	x8, x8, #0x10
00000000004a1898	str	x8, [sp, #0x90]
00000000004a189c	ldrsb	w8, [sp, #0xaf]
00000000004a18a0	tbz	w8, #0x1f, 0x4a18ac
; ... (truncated 102 instructions)
```

### `RDFileExporter::GetMimeTypes() const`

- **符号原名**：`__ZNK14RDFileExporter12GetMimeTypesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：41 行

```asm
00000000004a121c	sub	sp, sp, #0x40
00000000004a1220	stp	x20, x19, [sp, #0x20]
00000000004a1224	stp	x29, x30, [sp, #0x30]
00000000004a1228	add	x29, sp, #0x30
00000000004a122c	mov	x19, x8
00000000004a1230	ldr	w8, [x0, #0x8]
00000000004a1234	cmp	w8, #0x1
00000000004a1238	b.ne	0x4a1260
00000000004a123c	adrp	x1, 375 ; 0x618000
00000000004a1240	add	x1, x1, #0x5af ; literal pool for: "chemical/x-mdl-rdf"
00000000004a1244	add	x0, sp, #0x8
00000000004a1248	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004a124c	add	x2, sp, #0x8
00000000004a1250	mov	x0, x19
00000000004a1254	mov	w1, #0x1
00000000004a1258	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEEC2EmRKS6_
00000000004a125c	b	0x4a1280
00000000004a1260	adrp	x1, 375 ; 0x618000
00000000004a1264	add	x1, x1, #0x5c2 ; literal pool for: "chemical/x-mdl-rdf-v3000"
00000000004a1268	add	x0, sp, #0x8
00000000004a126c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004a1270	add	x2, sp, #0x8
00000000004a1274	mov	x0, x19
00000000004a1278	mov	w1, #0x1
00000000004a127c	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEEC2EmRKS6_
00000000004a1280	ldrsb	w8, [sp, #0x1f]
00000000004a1284	tbz	w8, #0x1f, 0x4a1290
00000000004a1288	ldr	x0, [sp, #0x8]
00000000004a128c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004a1290	ldp	x29, x30, [sp, #0x30]
00000000004a1294	ldp	x20, x19, [sp, #0x20]
00000000004a1298	add	sp, sp, #0x40
00000000004a129c	ret
00000000004a12a0	b	0x4a12a4
00000000004a12a4	mov	x19, x0
00000000004a12a8	ldrsb	w8, [sp, #0x1f]
00000000004a12ac	tbz	w8, #0x1f, 0x4a12b8
00000000004a12b0	ldr	x0, [sp, #0x8]
00000000004a12b4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004a12b8	mov	x0, x19
00000000004a12bc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `RDFileExporter::GetFileExtensions() const`

- **符号原名**：`__ZNK14RDFileExporter17GetFileExtensionsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
00000000004a12c0	sub	sp, sp, #0x50
00000000004a12c4	stp	x20, x19, [sp, #0x30]
00000000004a12c8	stp	x29, x30, [sp, #0x40]
00000000004a12cc	add	x29, sp, #0x40
00000000004a12d0	mov	x19, x8
00000000004a12d4	add	x0, sp, #0x8
00000000004a12d8	bl	0x573a78 ; symbol stub for: __ZN15MDLRDFileWriterC1Ev
00000000004a12dc	add	x0, sp, #0x8
00000000004a12e0	mov	x8, x19
00000000004a12e4	bl	__ZNK15MDLRDFileWriter17GetFileExtensionsEv
00000000004a12e8	adrp	x8, 473 ; 0x67a000
00000000004a12ec	ldr	x8, [x8, #0xa28] ; literal pool symbol address: __ZTV15MDLRDFileWriter
00000000004a12f0	add	x8, x8, #0x10
00000000004a12f4	str	x8, [sp, #0x8]
00000000004a12f8	ldrsb	w8, [sp, #0x27]
00000000004a12fc	tbz	w8, #0x1f, 0x4a1308
00000000004a1300	ldr	x0, [sp, #0x10]
00000000004a1304	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004a1308	add	x0, sp, #0x8
00000000004a130c	bl	0x573b50 ; symbol stub for: __ZN16FileReaderWriterD2Ev
00000000004a1310	ldp	x29, x30, [sp, #0x40]
00000000004a1314	ldp	x20, x19, [sp, #0x30]
00000000004a1318	add	sp, sp, #0x50
00000000004a131c	ret
00000000004a1320	mov	x19, x0
00000000004a1324	add	x0, sp, #0x8
00000000004a1328	bl	__ZN15MDLRDFileWriterD1Ev
00000000004a132c	mov	x0, x19
00000000004a1330	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `RDFileExporter::RDFileExporter(MDLConnTabVersion)`

- **符号原名**：`__ZN14RDFileExporterC2E17MDLConnTabVersion`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
00000000004a11dc	stp	x29, x30, [sp, #-0x10]!
00000000004a11e0	mov	x29, sp
00000000004a11e4	bl	__ZN15MDLFileExporterC2E17MDLConnTabVersion
00000000004a11e8	adrp	x8, 521 ; 0x6aa000
00000000004a11ec	add	x8, x8, #0xf58
00000000004a11f0	str	x8, [x0]
00000000004a11f4	ldp	x29, x30, [sp], #0x10
00000000004a11f8	ret
```

### `RDFileExporter::RDFileExporter(MDLConnTabVersion)`

- **符号原名**：`__ZN14RDFileExporterC1E17MDLConnTabVersion`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
00000000004a11fc	stp	x29, x30, [sp, #-0x10]!
00000000004a1200	mov	x29, sp
00000000004a1204	bl	__ZN15MDLFileExporterC2E17MDLConnTabVersion
00000000004a1208	adrp	x8, 521 ; 0x6aa000
00000000004a120c	add	x8, x8, #0xf58
00000000004a1210	str	x8, [x0]
00000000004a1214	ldp	x29, x30, [sp], #0x10
00000000004a1218	ret
```

