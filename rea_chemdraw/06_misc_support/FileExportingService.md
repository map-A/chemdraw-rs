# 类反汇编规范：`FileExportingService`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `FileExportingService::FileExportingService()` | 517 | Complex |
| `FileExportingService::RegisterExporter(std::__1::shared_ptr<FileExporter>)` | 72 | Complex |
| `FileExportingService::FileExportingService()` | 1 | Trivial/Inline |
| `FileExportingService::ExportSelectionToStream(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, FileExporter::ExportOptions const&, std::__1::function<bool (FileExporter::ExportCallbackArgs const&)>)` | 111 | Complex |
| `FileExportingService::SupportsMimeType(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 12 | Medium |
| `FileExportingService::LegacyTryExport(FinderFileType, CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>*, FileExporter::ExportOptions const&)` | 98 | Complex |
| `FileExportingService::~FileExportingService()` | 14 | Medium |
| `FileExportingService::~FileExportingService()` | 14 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `FileExportingService::FileExportingService()`

- **符号原名**：`__ZN20FileExportingServiceC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：517 行

```asm
000000000013de3c	sub	sp, sp, #0x110
000000000013de40	stp	x28, x27, [sp, #0xd0]
000000000013de44	stp	x22, x21, [sp, #0xe0]
000000000013de48	stp	x20, x19, [sp, #0xf0]
000000000013de4c	stp	x29, x30, [sp, #0x100]
000000000013de50	add	x29, sp, #0x100
000000000013de54	mov	x20, x0
000000000013de58	adrp	x8, 1352 ; 0x685000
000000000013de5c	add	x8, x8, #0x7d0
000000000013de60	add	x8, x8, #0x10
000000000013de64	str	x8, [x0]
000000000013de68	mov	x22, x0
000000000013de6c	str	xzr, [x22, #0x10]!
000000000013de70	mov	x19, x0
000000000013de74	str	x22, [x19, #0x8]!
000000000013de78	str	xzr, [x0, #0x18]
000000000013de7c	mov	w0, #0x20
000000000013de80	bl	0x5759bc ; symbol stub for: __Znwm
000000000013de84	str	xzr, [x0, #0x10]
000000000013de88	adrp	x8, 1352 ; 0x685000
000000000013de8c	add	x8, x8, #0x828
000000000013de90	add	x8, x8, #0x10
000000000013de94	stp	x8, xzr, [x0]
000000000013de98	adrp	x8, 1352 ; 0x685000
000000000013de9c	add	x8, x8, #0x780
000000000013dea0	add	x8, x8, #0x10
000000000013dea4	mov	x9, x0
000000000013dea8	str	x8, [x9, #0x18]!
000000000013deac	stp	x9, x0, [x29, #-0x48]
000000000013deb0	stp	xzr, xzr, [x29, #-0x58]
000000000013deb4	sub	x1, x29, #0x48
000000000013deb8	mov	x0, x20
000000000013debc	bl	__ZN20FileExportingService16RegisterExporterENSt3__110shared_ptrI12FileExporterEE
000000000013dec0	ldur	x21, [x29, #-0x40]
000000000013dec4	cbz	x21, 0x13def0
000000000013dec8	add	x8, x21, #0x8
000000000013decc	mov	x9, #-0x1
000000000013ded0	ldaddal	x9, x8, [x8]
000000000013ded4	cbnz	x8, 0x13def0
000000000013ded8	ldr	x8, [x21]
000000000013dedc	ldr	x8, [x8, #0x10]
000000000013dee0	mov	x0, x21
000000000013dee4	blr	x8
000000000013dee8	mov	x0, x21
000000000013deec	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
000000000013def0	ldur	x21, [x29, #-0x50]
000000000013def4	cbz	x21, 0x13df20
000000000013def8	add	x8, x21, #0x8
000000000013defc	mov	x9, #-0x1
000000000013df00	ldaddal	x9, x8, [x8]
000000000013df04	cbnz	x8, 0x13df20
000000000013df08	ldr	x8, [x21]
000000000013df0c	ldr	x8, [x8, #0x10]
000000000013df10	mov	x0, x21
000000000013df14	blr	x8
000000000013df18	mov	x0, x21
000000000013df1c	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
000000000013df20	mov	w0, #0x20
000000000013df24	bl	0x5759bc ; symbol stub for: __Znwm
000000000013df28	str	xzr, [x0, #0x10]
000000000013df2c	adrp	x8, 1352 ; 0x685000
000000000013df30	add	x8, x8, #0x878
000000000013df34	add	x8, x8, #0x10
000000000013df38	stp	x8, xzr, [x0]
000000000013df3c	adrp	x8, 1372 ; 0x699000
000000000013df40	add	x8, x8, #0x3a8
000000000013df44	add	x8, x8, #0x10
000000000013df48	mov	x9, x0
000000000013df4c	str	x8, [x9, #0x18]!
000000000013df50	stp	x9, x0, [x29, #-0x68]
000000000013df54	stp	xzr, xzr, [x29, #-0x58]
000000000013df58	sub	x1, x29, #0x68
000000000013df5c	mov	x0, x20
000000000013df60	bl	__ZN20FileExportingService16RegisterExporterENSt3__110shared_ptrI12FileExporterEE
000000000013df64	ldur	x21, [x29, #-0x60]
000000000013df68	cbz	x21, 0x13df94
000000000013df6c	add	x8, x21, #0x8
000000000013df70	mov	x9, #-0x1
000000000013df74	ldaddal	x9, x8, [x8]
000000000013df78	cbnz	x8, 0x13df94
000000000013df7c	ldr	x8, [x21]
000000000013df80	ldr	x8, [x8, #0x10]
000000000013df84	mov	x0, x21
000000000013df88	blr	x8
000000000013df8c	mov	x0, x21
000000000013df90	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
000000000013df94	ldur	x21, [x29, #-0x50]
000000000013df98	cbz	x21, 0x13dfc4
000000000013df9c	add	x8, x21, #0x8
000000000013dfa0	mov	x9, #-0x1
000000000013dfa4	ldaddal	x9, x8, [x8]
000000000013dfa8	cbnz	x8, 0x13dfc4
000000000013dfac	ldr	x8, [x21]
000000000013dfb0	ldr	x8, [x8, #0x10]
000000000013dfb4	mov	x0, x21
000000000013dfb8	blr	x8
000000000013dfbc	mov	x0, x21
000000000013dfc0	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
000000000013dfc4	mov	w0, #0x20
000000000013dfc8	bl	0x5759bc ; symbol stub for: __Znwm
000000000013dfcc	str	xzr, [x0, #0x10]
000000000013dfd0	adrp	x8, 1352 ; 0x685000
000000000013dfd4	add	x8, x8, #0x8c8
000000000013dfd8	add	x8, x8, #0x10
000000000013dfdc	stp	x8, xzr, [x0]
000000000013dfe0	adrp	x8, 1387 ; 0x6a8000
000000000013dfe4	add	x8, x8, #0x268
000000000013dfe8	add	x8, x8, #0x10
000000000013dfec	mov	x9, x0
000000000013dff0	str	x8, [x9, #0x18]!
000000000013dff4	stp	x9, x0, [x29, #-0x78]
000000000013dff8	stp	xzr, xzr, [x29, #-0x58]
000000000013dffc	sub	x1, x29, #0x78
000000000013e000	mov	x0, x20
000000000013e004	bl	__ZN20FileExportingService16RegisterExporterENSt3__110shared_ptrI12FileExporterEE
000000000013e008	ldur	x21, [x29, #-0x70]
000000000013e00c	cbz	x21, 0x13e038
000000000013e010	add	x8, x21, #0x8
000000000013e014	mov	x9, #-0x1
000000000013e018	ldaddal	x9, x8, [x8]
000000000013e01c	cbnz	x8, 0x13e038
000000000013e020	ldr	x8, [x21]
000000000013e024	ldr	x8, [x8, #0x10]
000000000013e028	mov	x0, x21
000000000013e02c	blr	x8
000000000013e030	mov	x0, x21
000000000013e034	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
000000000013e038	ldur	x21, [x29, #-0x50]
000000000013e03c	cbz	x21, 0x13e068
000000000013e040	add	x8, x21, #0x8
000000000013e044	mov	x9, #-0x1
000000000013e048	ldaddal	x9, x8, [x8]
000000000013e04c	cbnz	x8, 0x13e068
000000000013e050	ldr	x8, [x21]
000000000013e054	ldr	x8, [x8, #0x10]
000000000013e058	mov	x0, x21
000000000013e05c	blr	x8
000000000013e060	mov	x0, x21
000000000013e064	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
000000000013e068	mov	w0, #0x20
000000000013e06c	bl	0x5759bc ; symbol stub for: __Znwm
000000000013e070	str	xzr, [x0, #0x10]
000000000013e074	adrp	x8, 1351 ; 0x685000
000000000013e078	add	x8, x8, #0x918
000000000013e07c	add	x8, x8, #0x10
000000000013e080	stp	x8, xzr, [x0]
000000000013e084	adrp	x8, 1368 ; 0x696000
000000000013e088	add	x8, x8, #0xb78
000000000013e08c	add	x8, x8, #0x10
000000000013e090	mov	x9, x0
000000000013e094	str	x8, [x9, #0x18]!
000000000013e098	stp	x9, x0, [sp, #0x78]
000000000013e09c	stp	xzr, xzr, [x29, #-0x58]
000000000013e0a0	add	x1, sp, #0x78
000000000013e0a4	mov	x0, x20
000000000013e0a8	bl	__ZN20FileExportingService16RegisterExporterENSt3__110shared_ptrI12FileExporterEE
000000000013e0ac	ldr	x21, [sp, #0x80]
000000000013e0b0	cbz	x21, 0x13e0dc
000000000013e0b4	add	x8, x21, #0x8
000000000013e0b8	mov	x9, #-0x1
000000000013e0bc	ldaddal	x9, x8, [x8]
000000000013e0c0	cbnz	x8, 0x13e0dc
000000000013e0c4	ldr	x8, [x21]
000000000013e0c8	ldr	x8, [x8, #0x10]
000000000013e0cc	mov	x0, x21
000000000013e0d0	blr	x8
000000000013e0d4	mov	x0, x21
000000000013e0d8	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
000000000013e0dc	ldur	x21, [x29, #-0x50]
000000000013e0e0	cbz	x21, 0x13e10c
000000000013e0e4	add	x8, x21, #0x8
000000000013e0e8	mov	x9, #-0x1
000000000013e0ec	ldaddal	x9, x8, [x8]
000000000013e0f0	cbnz	x8, 0x13e10c
000000000013e0f4	ldr	x8, [x21]
000000000013e0f8	ldr	x8, [x8, #0x10]
000000000013e0fc	mov	x0, x21
000000000013e100	blr	x8
000000000013e104	mov	x0, x21
000000000013e108	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
000000000013e10c	mov	w0, #0x20
000000000013e110	bl	0x5759bc ; symbol stub for: __Znwm
000000000013e114	str	xzr, [x0, #0x10]
000000000013e118	adrp	x8, 1351 ; 0x685000
000000000013e11c	add	x8, x8, #0x968
000000000013e120	add	x8, x8, #0x10
000000000013e124	stp	x8, xzr, [x0]
000000000013e128	adrp	x8, 1349 ; 0x683000
000000000013e12c	add	x8, x8, #0x778
000000000013e130	add	x8, x8, #0x10
000000000013e134	mov	x9, x0
000000000013e138	str	x8, [x9, #0x18]!
000000000013e13c	stp	x9, x0, [sp, #0x68]
000000000013e140	stp	xzr, xzr, [x29, #-0x58]
000000000013e144	add	x1, sp, #0x68
000000000013e148	mov	x0, x20
000000000013e14c	bl	__ZN20FileExportingService16RegisterExporterENSt3__110shared_ptrI12FileExporterEE
000000000013e150	ldr	x21, [sp, #0x70]
000000000013e154	cbz	x21, 0x13e180
000000000013e158	add	x8, x21, #0x8
000000000013e15c	mov	x9, #-0x1
000000000013e160	ldaddal	x9, x8, [x8]
000000000013e164	cbnz	x8, 0x13e180
000000000013e168	ldr	x8, [x21]
000000000013e16c	ldr	x8, [x8, #0x10]
000000000013e170	mov	x0, x21
000000000013e174	blr	x8
000000000013e178	mov	x0, x21
000000000013e17c	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
000000000013e180	ldur	x21, [x29, #-0x50]
000000000013e184	cbz	x21, 0x13e1b0
000000000013e188	add	x8, x21, #0x8
000000000013e18c	mov	x9, #-0x1
000000000013e190	ldaddal	x9, x8, [x8]
000000000013e194	cbnz	x8, 0x13e1b0
000000000013e198	ldr	x8, [x21]
000000000013e19c	ldr	x8, [x8, #0x10]
000000000013e1a0	mov	x0, x21
000000000013e1a4	blr	x8
000000000013e1a8	mov	x0, x21
000000000013e1ac	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
000000000013e1b0	mov	w8, #0x1
000000000013e1b4	str	w8, [sp, #0x54]
000000000013e1b8	sub	x8, x29, #0x58
000000000013e1bc	sub	x0, x29, #0x38
000000000013e1c0	add	x1, sp, #0x54
000000000013e1c4	bl	__ZNSt3__115allocate_sharedB8ue170006I18MDLMolFileExporterNS_9allocatorIS1_EEJ17MDLConnTabVersionEvEENS_10shared_ptrIT_EERKT0_DpOT1_
000000000013e1c8	ldp	x8, x9, [x29, #-0x58]
000000000013e1cc	stp	x8, x9, [sp, #0x58]
000000000013e1d0	stp	xzr, xzr, [x29, #-0x58]
000000000013e1d4	add	x1, sp, #0x58
000000000013e1d8	mov	x0, x20
000000000013e1dc	bl	__ZN20FileExportingService16RegisterExporterENSt3__110shared_ptrI12FileExporterEE
000000000013e1e0	ldr	x21, [sp, #0x60]
000000000013e1e4	cbz	x21, 0x13e210
000000000013e1e8	add	x8, x21, #0x8
000000000013e1ec	mov	x9, #-0x1
000000000013e1f0	ldaddal	x9, x8, [x8]
000000000013e1f4	cbnz	x8, 0x13e210
000000000013e1f8	ldr	x8, [x21]
000000000013e1fc	ldr	x8, [x8, #0x10]
000000000013e200	mov	x0, x21
000000000013e204	blr	x8
000000000013e208	mov	x0, x21
000000000013e20c	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
000000000013e210	ldur	x21, [x29, #-0x50]
000000000013e214	cbz	x21, 0x13e240
000000000013e218	add	x8, x21, #0x8
000000000013e21c	mov	x9, #-0x1
000000000013e220	ldaddal	x9, x8, [x8]
; ... (truncated 267 instructions)
```

### `FileExportingService::ExportSelectionToStream(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, FileExporter::ExportOptions const&, std::__1::function<bool (FileExporter::ExportCallbackArgs const&)>)`

- **符号原名**：`__ZN20FileExportingService23ExportSelectionToStreamERK11CdSelectionRNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEERKNS3_12basic_stringIcS6_NS3_9allocatorIcEEEERKN12FileExporter13ExportOptionsENS3_8functionIFbRKNSF_18ExportCallbackArgsEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：111 行

```asm
000000000013e7dc	sub	sp, sp, #0x90
000000000013e7e0	stp	x24, x23, [sp, #0x50]
000000000013e7e4	stp	x22, x21, [sp, #0x60]
000000000013e7e8	stp	x20, x19, [sp, #0x70]
000000000013e7ec	stp	x29, x30, [sp, #0x80]
000000000013e7f0	add	x29, sp, #0x80
000000000013e7f4	mov	x19, x4
000000000013e7f8	mov	x20, x3
000000000013e7fc	mov	x21, x2
000000000013e800	mov	x22, x1
000000000013e804	mov	x24, x0
000000000013e808	adrp	x8, 1340 ; 0x67a000
000000000013e80c	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000013e810	ldr	x8, [x8]
000000000013e814	stur	x8, [x29, #-0x38]
000000000013e818	add	x23, x0, #0x8
000000000013e81c	mov	x0, x23
000000000013e820	mov	x1, x3
000000000013e824	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_10shared_ptrI12FileExporterEEEENS_19__map_value_compareIS7_SB_NS_4lessIS7_EELb1EEENS5_ISB_EEE4findIS7_EENS_21__tree_const_iteratorISB_PNS_11__tree_nodeISB_PvEElEERKT_
000000000013e828	add	x8, x24, #0x10
000000000013e82c	cmp	x8, x0
000000000013e830	b.eq	0x13e8d8
000000000013e834	str	x20, [sp, #0x8]
000000000013e838	adrp	x2, 1340 ; 0x67a000
000000000013e83c	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000013e840	add	x3, sp, #0x8
000000000013e844	add	x4, sp, #0x20
000000000013e848	mov	x0, x23
000000000013e84c	mov	x1, x20
000000000013e850	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_10shared_ptrI12FileExporterEEEENS_19__map_value_compareIS7_SB_NS_4lessIS7_EELb1EEENS5_ISB_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSM_IJEEEEEENS_4pairINS_15__tree_iteratorISB_PNS_11__tree_nodeISB_PvEElEEbEERKT_DpOT0_
000000000013e854	ldr	x0, [x0, #0x38]
000000000013e858	str	xzr, [sp, #0x40]
000000000013e85c	ldr	x8, [x0]
000000000013e860	ldr	x8, [x8, #0x20]
000000000013e864	add	x23, sp, #0x28
000000000013e868	add	x4, sp, #0x28
000000000013e86c	mov	x1, x22
000000000013e870	mov	x2, x21
000000000013e874	mov	x3, x19
000000000013e878	blr	x8
000000000013e87c	ldr	x0, [sp, #0x40]
000000000013e880	cmp	x0, x23
000000000013e884	b.eq	0x13e894
000000000013e888	cbz	x0, 0x13e8a8
000000000013e88c	mov	w8, #0x5
000000000013e890	b	0x13e89c
000000000013e894	mov	w8, #0x4
000000000013e898	add	x0, sp, #0x28
000000000013e89c	ldr	x9, [x0]
000000000013e8a0	ldr	x8, [x9, x8, lsl #3]
000000000013e8a4	blr	x8
000000000013e8a8	ldur	x8, [x29, #-0x38]
000000000013e8ac	adrp	x9, 1340 ; 0x67a000
000000000013e8b0	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000013e8b4	ldr	x9, [x9]
000000000013e8b8	cmp	x9, x8
000000000013e8bc	b.ne	0x13e928
000000000013e8c0	ldp	x29, x30, [sp, #0x80]
000000000013e8c4	ldp	x20, x19, [sp, #0x70]
000000000013e8c8	ldp	x22, x21, [sp, #0x60]
000000000013e8cc	ldp	x24, x23, [sp, #0x50]
000000000013e8d0	add	sp, sp, #0x90
000000000013e8d4	ret
000000000013e8d8	mov	w0, #0x10
000000000013e8dc	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000013e8e0	mov	x19, x0
000000000013e8e4	adrp	x0, 1243 ; 0x619000
000000000013e8e8	add	x0, x0, #0x5a2 ; literal pool for: "No exporter is registered for MIME type: "
000000000013e8ec	add	x8, sp, #0x8
000000000013e8f0	mov	x1, x20
000000000013e8f4	bl	0x575914 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
000000000013e8f8	mov	w21, #0x1
000000000013e8fc	add	x1, sp, #0x8
000000000013e900	mov	x0, x19
000000000013e904	bl	0x5753f8 ; symbol stub for: __ZNSt13runtime_errorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000013e908	mov	w21, #0x0
000000000013e90c	adrp	x1, 1340 ; 0x67a000
000000000013e910	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
000000000013e914	adrp	x2, 1340 ; 0x67a000
000000000013e918	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
000000000013e91c	mov	x0, x19
000000000013e920	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000013e924	brk	#0x1
000000000013e928	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
000000000013e92c	mov	x20, x0
000000000013e930	ldrsb	w8, [sp, #0x1f]
000000000013e934	tbz	w8, #0x1f, 0x13e948
000000000013e938	ldr	x0, [sp, #0x8]
000000000013e93c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000013e940	tbnz	w21, #0x0, 0x13e954
000000000013e944	b	0x13e990
000000000013e948	cbnz	w21, 0x13e954
000000000013e94c	b	0x13e990
000000000013e950	mov	x20, x0
000000000013e954	mov	x0, x19
000000000013e958	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
000000000013e95c	b	0x13e990
000000000013e960	mov	x20, x0
000000000013e964	ldr	x0, [sp, #0x40]
000000000013e968	cmp	x0, x23
000000000013e96c	b.ne	0x13e97c
000000000013e970	mov	w8, #0x4
000000000013e974	add	x0, sp, #0x28
000000000013e978	b	0x13e984
000000000013e97c	cbz	x0, 0x13e990
000000000013e980	mov	w8, #0x5
000000000013e984	ldr	x9, [x0]
000000000013e988	ldr	x8, [x9, x8, lsl #3]
000000000013e98c	blr	x8
000000000013e990	mov	x0, x20
000000000013e994	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FileExportingService::LegacyTryExport(FinderFileType, CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>*, FileExporter::ExportOptions const&)`

- **符号原名**：`__ZN20FileExportingService15LegacyTryExportE14FinderFileTypeRK11CdSelectionPNSt3__113basic_ostreamIcNS4_11char_traitsIcEEEERKN12FileExporter13ExportOptionsE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：98 行

```asm
000000000013e9c8	sub	sp, sp, #0x60
000000000013e9cc	stp	x22, x21, [sp, #0x30]
000000000013e9d0	stp	x20, x19, [sp, #0x40]
000000000013e9d4	stp	x29, x30, [sp, #0x50]
000000000013e9d8	add	x29, sp, #0x50
000000000013e9dc	mov	x19, x3
000000000013e9e0	mov	x20, x2
000000000013e9e4	mov	x21, x1
000000000013e9e8	mov	x22, x0
000000000013e9ec	bl	__ZN17LocatableServiceTI20FileExportingServiceE7IsBoundEv
000000000013e9f0	cbz	w0, 0x13ea54
000000000013e9f4	cbz	x20, 0x13ea70
000000000013e9f8	add	x8, sp, #0x18
000000000013e9fc	mov	x0, x22
000000000013ea00	bl	__Z24FinderFileTypeToMimeType14FinderFileType
000000000013ea04	bl	__ZN17LocatableServiceTI20FileExportingServiceE10GetServiceEv
000000000013ea08	mov	x22, x0
000000000013ea0c	add	x0, x0, #0x8
000000000013ea10	add	x1, sp, #0x18
000000000013ea14	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_10shared_ptrI12FileExporterEEEENS_19__map_value_compareIS7_SB_NS_4lessIS7_EELb1EEENS5_ISB_EEE4findIS7_EENS_21__tree_const_iteratorISB_PNS_11__tree_nodeISB_PvEElEERKT_
000000000013ea18	add	x8, x22, #0x10
000000000013ea1c	cmp	x8, x0
000000000013ea20	cset	w22, ne
000000000013ea24	b.eq	0x13ea40
000000000013ea28	bl	__ZN17LocatableServiceTI20FileExportingServiceE10GetServiceEv
000000000013ea2c	add	x3, sp, #0x18
000000000013ea30	mov	x1, x21
000000000013ea34	mov	x2, x20
000000000013ea38	mov	x4, x19
000000000013ea3c	bl	__ZN20FileExportingService23ExportSelectionToStreamERK11CdSelectionRNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEERKNS3_12basic_stringIcS6_NS3_9allocatorIcEEEERKN12FileExporter13ExportOptionsENS3_8functionIFbRKNSF_18ExportCallbackArgsEEEE
000000000013ea40	ldrsb	w8, [sp, #0x2f]
000000000013ea44	tbz	w8, #0x1f, 0x13ea58
000000000013ea48	ldr	x0, [sp, #0x18]
000000000013ea4c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000013ea50	b	0x13ea58
000000000013ea54	mov	w22, #0x0
000000000013ea58	mov	x0, x22
000000000013ea5c	ldp	x29, x30, [sp, #0x50]
000000000013ea60	ldp	x20, x19, [sp, #0x40]
000000000013ea64	ldp	x22, x21, [sp, #0x30]
000000000013ea68	add	sp, sp, #0x60
000000000013ea6c	ret
000000000013ea70	mov	w0, #0x20
000000000013ea74	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000013ea78	mov	x19, x0
000000000013ea7c	adrp	x1, 1243 ; 0x619000
000000000013ea80	add	x1, x1, #0x5cc ; literal pool for: "outStream"
000000000013ea84	add	x0, sp, #0x18
000000000013ea88	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000013ea8c	adrp	x1, 1243 ; 0x619000
000000000013ea90	add	x1, x1, #0x5d6 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/FileExportingService.cpp"
000000000013ea94	mov	x0, sp
000000000013ea98	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000013ea9c	mov	w21, #0x1
000000000013eaa0	add	x1, sp, #0x18
000000000013eaa4	mov	x2, sp
000000000013eaa8	mov	x0, x19
000000000013eaac	mov	w3, #0x69
000000000013eab0	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
000000000013eab4	mov	w21, #0x0
000000000013eab8	adrp	x1, 1340 ; 0x67a000
000000000013eabc	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
000000000013eac0	adrp	x2, 1339 ; 0x679000
000000000013eac4	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
000000000013eac8	mov	x0, x19
000000000013eacc	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000013ead0	brk	#0x1
000000000013ead4	mov	x20, x0
000000000013ead8	ldrsb	w8, [sp, #0x17]
000000000013eadc	tbz	w8, #0x1f, 0x13eae8
000000000013eae0	ldr	x0, [sp]
000000000013eae4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000013eae8	ldrsb	w8, [sp, #0x2f]
000000000013eaec	tbz	w8, #0x1f, 0x13eb00
000000000013eaf0	ldr	x0, [sp, #0x18]
000000000013eaf4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000013eaf8	tbnz	w21, #0x0, 0x13eb24
000000000013eafc	b	0x13eb48
000000000013eb00	cbnz	w21, 0x13eb24
000000000013eb04	b	0x13eb48
000000000013eb08	mov	x20, x0
000000000013eb0c	ldrsb	w8, [sp, #0x2f]
000000000013eb10	tbz	w8, #0x1f, 0x13eb24
000000000013eb14	ldr	x0, [sp, #0x18]
000000000013eb18	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000013eb1c	b	0x13eb24
000000000013eb20	mov	x20, x0
000000000013eb24	mov	x0, x19
000000000013eb28	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
000000000013eb2c	b	0x13eb48
000000000013eb30	b	0x13eb34
000000000013eb34	mov	x20, x0
000000000013eb38	ldrsb	w8, [sp, #0x2f]
000000000013eb3c	tbz	w8, #0x1f, 0x13eb48
000000000013eb40	ldr	x0, [sp, #0x18]
000000000013eb44	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000013eb48	mov	x0, x20
000000000013eb4c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FileExportingService::RegisterExporter(std::__1::shared_ptr<FileExporter>)`

- **符号原名**：`__ZN20FileExportingService16RegisterExporterENSt3__110shared_ptrI12FileExporterEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：72 行

```asm
000000000013e650	sub	sp, sp, #0x90
000000000013e654	stp	x26, x25, [sp, #0x40]
000000000013e658	stp	x24, x23, [sp, #0x50]
000000000013e65c	stp	x22, x21, [sp, #0x60]
000000000013e660	stp	x20, x19, [sp, #0x70]
000000000013e664	stp	x29, x30, [sp, #0x80]
000000000013e668	add	x29, sp, #0x80
000000000013e66c	mov	x19, x1
000000000013e670	mov	x20, x0
000000000013e674	ldr	x0, [x1]
000000000013e678	ldr	x8, [x0]
000000000013e67c	ldr	x9, [x8, #0x10]
000000000013e680	add	x22, sp, #0x18
000000000013e684	add	x8, sp, #0x18
000000000013e688	blr	x9
000000000013e68c	ldp	x23, x24, [sp, #0x18]
000000000013e690	cmp	x23, x24
000000000013e694	b.eq	0x13e714
000000000013e698	add	x20, x20, #0x8
000000000013e69c	mov	x25, sp
000000000013e6a0	adrp	x21, 1340 ; 0x67a000
000000000013e6a4	ldr	x21, [x21, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000013e6a8	ldrsb	w8, [x23, #0x17]
000000000013e6ac	tbnz	w8, #0x1f, 0x13e6c4
000000000013e6b0	ldr	q0, [x23]
000000000013e6b4	ldr	x8, [x23, #0x10]
000000000013e6b8	str	x8, [sp, #0x10]
000000000013e6bc	str	q0, [sp]
000000000013e6c0	b	0x13e6d0
000000000013e6c4	ldp	x1, x2, [x23]
000000000013e6c8	mov	x0, sp
000000000013e6cc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000013e6d0	str	x25, [sp, #0x38]
000000000013e6d4	mov	x1, sp
000000000013e6d8	add	x3, sp, #0x38
000000000013e6dc	add	x4, sp, #0x30
000000000013e6e0	mov	x0, x20
000000000013e6e4	mov	x2, x21
000000000013e6e8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_10shared_ptrI12FileExporterEEEENS_19__map_value_compareIS7_SB_NS_4lessIS7_EELb1EEENS5_ISB_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSM_IJEEEEEENS_4pairINS_15__tree_iteratorISB_PNS_11__tree_nodeISB_PvEElEEbEERKT_DpOT0_
000000000013e6ec	add	x0, x0, #0x38
000000000013e6f0	mov	x1, x19
000000000013e6f4	bl	__ZNSt3__110shared_ptrI12FileExporterEaSB8ue170006ERKS2_
000000000013e6f8	ldrsb	w8, [sp, #0x17]
000000000013e6fc	tbz	w8, #0x1f, 0x13e708
000000000013e700	ldr	x0, [sp]
000000000013e704	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000013e708	add	x23, x23, #0x18
000000000013e70c	cmp	x23, x24
000000000013e710	b.ne	0x13e6a8
000000000013e714	str	x22, [sp]
000000000013e718	mov	x0, sp
000000000013e71c	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000013e720	ldp	x29, x30, [sp, #0x80]
000000000013e724	ldp	x20, x19, [sp, #0x70]
000000000013e728	ldp	x22, x21, [sp, #0x60]
000000000013e72c	ldp	x24, x23, [sp, #0x50]
000000000013e730	ldp	x26, x25, [sp, #0x40]
000000000013e734	add	sp, sp, #0x90
000000000013e738	ret
000000000013e73c	mov	x19, x0
000000000013e740	b	0x13e758
000000000013e744	mov	x19, x0
000000000013e748	ldrsb	w8, [sp, #0x17]
000000000013e74c	tbz	w8, #0x1f, 0x13e758
000000000013e750	ldr	x0, [sp]
000000000013e754	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000013e758	add	x8, sp, #0x18
000000000013e75c	str	x8, [sp]
000000000013e760	mov	x0, sp
000000000013e764	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000013e768	mov	x0, x19
000000000013e76c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FileExportingService::~FileExportingService()`

- **符号原名**：`__ZN20FileExportingServiceD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
000000000013ec58	stp	x20, x19, [sp, #-0x20]!
000000000013ec5c	stp	x29, x30, [sp, #0x10]
000000000013ec60	add	x29, sp, #0x10
000000000013ec64	mov	x19, x0
000000000013ec68	adrp	x8, 1351 ; 0x685000
000000000013ec6c	add	x8, x8, #0x7d0
000000000013ec70	add	x8, x8, #0x10
000000000013ec74	str	x8, [x0], #0x8
000000000013ec78	ldr	x1, [x19, #0x10]
000000000013ec7c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_10shared_ptrI12FileExporterEEEENS_19__map_value_compareIS7_SB_NS_4lessIS7_EELb1EEENS5_ISB_EEE7destroyEPNS_11__tree_nodeISB_PvEE
000000000013ec80	mov	x0, x19
000000000013ec84	ldp	x29, x30, [sp, #0x10]
000000000013ec88	ldp	x20, x19, [sp], #0x20
000000000013ec8c	ret
```

### `FileExportingService::~FileExportingService()`

- **符号原名**：`__ZN20FileExportingServiceD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
000000000013ec90	stp	x20, x19, [sp, #-0x20]!
000000000013ec94	stp	x29, x30, [sp, #0x10]
000000000013ec98	add	x29, sp, #0x10
000000000013ec9c	mov	x19, x0
000000000013eca0	adrp	x8, 1351 ; 0x685000
000000000013eca4	add	x8, x8, #0x7d0
000000000013eca8	add	x8, x8, #0x10
000000000013ecac	str	x8, [x0], #0x8
000000000013ecb0	ldr	x1, [x19, #0x10]
000000000013ecb4	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_10shared_ptrI12FileExporterEEEENS_19__map_value_compareIS7_SB_NS_4lessIS7_EELb1EEENS5_ISB_EEE7destroyEPNS_11__tree_nodeISB_PvEE
000000000013ecb8	mov	x0, x19
000000000013ecbc	ldp	x29, x30, [sp, #0x10]
000000000013ecc0	ldp	x20, x19, [sp], #0x20
000000000013ecc4	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `FileExportingService::SupportsMimeType(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK20FileExportingService16SupportsMimeTypeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
000000000013e998	stp	x20, x19, [sp, #-0x20]!
000000000013e99c	stp	x29, x30, [sp, #0x10]
000000000013e9a0	add	x29, sp, #0x10
000000000013e9a4	mov	x19, x0
000000000013e9a8	add	x0, x0, #0x8
000000000013e9ac	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_10shared_ptrI12FileExporterEEEENS_19__map_value_compareIS7_SB_NS_4lessIS7_EELb1EEENS5_ISB_EEE4findIS7_EENS_21__tree_const_iteratorISB_PNS_11__tree_nodeISB_PvEElEERKT_
000000000013e9b0	add	x8, x19, #0x10
000000000013e9b4	cmp	x8, x0
000000000013e9b8	cset	w0, ne
000000000013e9bc	ldp	x29, x30, [sp, #0x10]
000000000013e9c0	ldp	x20, x19, [sp], #0x20
000000000013e9c4	ret
```

