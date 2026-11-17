# 类反汇编规范：`CIFFileImporter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CIFFileImporter::Import(std::__1::basic_istream<char, std::__1::char_traits<char>>&, Page&, FileImporter::ImportOptions const&, std::__1::function<bool (FileImporter::ImportCallbackArgs const&)>)` | 307 | Complex |
| `CIFFileImporter::~CIFFileImporter()` | 1 | Trivial/Inline |
| `CIFFileImporter::~CIFFileImporter()` | 5 | Medium |
| `CIFFileImporter::GetMimeTypes() const` | 59 | Complex |
| `CIFFileImporter::GetFileExtensions() const` | 59 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CIFFileImporter::Import(std::__1::basic_istream<char, std::__1::char_traits<char>>&, Page&, FileImporter::ImportOptions const&, std::__1::function<bool (FileImporter::ImportCallbackArgs const&)>)`

- **符号原名**：`__ZN15CIFFileImporter6ImportERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEER4PageRKN12FileImporter13ImportOptionsENS0_8functionIFbRKNS8_18ImportCallbackArgsEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：307 行

```asm
00000000004bc130	stp	x28, x27, [sp, #-0x40]!
00000000004bc134	stp	x22, x21, [sp, #0x10]
00000000004bc138	stp	x20, x19, [sp, #0x20]
00000000004bc13c	stp	x29, x30, [sp, #0x30]
00000000004bc140	add	x29, sp, #0x30
00000000004bc144	sub	sp, sp, #0x520
00000000004bc148	mov	x20, x3
00000000004bc14c	mov	x19, x2
00000000004bc150	mov	x22, x1
00000000004bc154	mov	x21, x0
00000000004bc158	adrp	x8, 446 ; 0x67a000
00000000004bc15c	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000004bc160	ldr	x8, [x8]
00000000004bc164	stur	x8, [x29, #-0x38]
00000000004bc168	mov	w0, #0x55
00000000004bc16c	bl	__Z18IsFeatureAvailable7Feature
00000000004bc170	tbz	w0, #0x0, 0x4bc4ec
00000000004bc174	ldr	x0, [x19, #0x8]
00000000004bc178	bl	__ZN12DocumentBase15ClearNewObjectsEv
00000000004bc17c	add	x0, sp, #0x3d8
00000000004bc180	bl	0x573574 ; symbol stub for: __ZN10ccMoleculeC1Ev
00000000004bc184	strb	wzr, [sp, #0x4f0]
00000000004bc188	add	x0, sp, #0x3d8
00000000004bc18c	mov	x1, x22
00000000004bc190	bl	0x57493c ; symbol stub for: __ZN9CIFReader4ReadERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000004bc194	add	x0, sp, #0x3d8
00000000004bc198	bl	0x5752a8 ; symbol stub for: __ZNK9CIFReader11GetMoleculeEv
00000000004bc19c	mov	x1, x0
00000000004bc1a0	add	x0, sp, #0x2c0
00000000004bc1a4	bl	0x57355c ; symbol stub for: __ZN10ccMoleculeC1ERKS_
00000000004bc1a8	add	x0, sp, #0x2c0
00000000004bc1ac	mov	x1, #0x0
00000000004bc1b0	mov	x2, #0x0
00000000004bc1b4	mov	x3, #0x0
00000000004bc1b8	mov	w4, #0x0
00000000004bc1bc	mov	w5, #0x0
00000000004bc1c0	mov	x6, #0x0
00000000004bc1c4	mov	x7, #0x0
00000000004bc1c8	bl	0x573280 ; symbol stub for: __Z15CcMoleculeToCdxRK20ccMoleculeOrReactionPKcPNSt3__13mapIPK10ccMoleculeNS4_6vectorIiNS4_9allocatorIiEEEENS4_4lessIS8_EENSA_INS4_4pairIKS8_SC_EEEEEESK_jbPK8ccRect2DPK17ccDrawingSettings
00000000004bc1cc	mov	x1, x0
00000000004bc1d0	add	x0, sp, #0x2b0
00000000004bc1d4	bl	__ZNSt3__110shared_ptrI11CDXDocumentEC2B8ue170006IS1_vEEPT_
00000000004bc1d8	str	xzr, [sp, #0x2a0]
00000000004bc1dc	str	xzr, [sp, #0x298]
00000000004bc1e0	str	xzr, [sp, #0x2a8]
00000000004bc1e4	add	x8, sp, #0x280
00000000004bc1e8	add	x8, x8, #0x8
00000000004bc1ec	str	xzr, [sp, #0x290]
00000000004bc1f0	str	xzr, [sp, #0x288]
00000000004bc1f4	str	x8, [sp, #0x280]
00000000004bc1f8	ldr	x9, [sp, #0x2b0]
00000000004bc1fc	ldr	x8, [sp, #0x2b8]
00000000004bc200	str	x9, [sp, #0x270]
00000000004bc204	str	x8, [sp, #0x278]
00000000004bc208	cbz	x8, 0x4bc218
00000000004bc20c	add	x8, x8, #0x8
00000000004bc210	mov	w9, #0x1
00000000004bc214	ldadd	x9, x8, [x8]
00000000004bc218	mov	x0, sp
00000000004bc21c	add	x1, sp, #0x270
00000000004bc220	add	x2, sp, #0x280
00000000004bc224	bl	__ZN16FileReaderWriter22FileReaderWriterRecordC2ENSt3__110shared_ptrI9CDXObjectEERKNS1_3mapINS1_12basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEESB_NS1_4lessISB_EENS9_INS1_4pairIKSB_SB_EEEEEE
00000000004bc228	ldr	x8, [sp, #0x2a0]
00000000004bc22c	ldr	x9, [sp, #0x2a8]
00000000004bc230	cmp	x8, x9
00000000004bc234	b.hs	0x4bc284
00000000004bc238	ldr	x9, [sp]
00000000004bc23c	str	x9, [x8]
00000000004bc240	ldr	x9, [sp, #0x8]
00000000004bc244	str	x9, [x8, #0x8]
00000000004bc248	stp	xzr, xzr, [sp]
00000000004bc24c	ldr	x9, [sp, #0x10]
00000000004bc250	str	x9, [x8, #0x10]
00000000004bc254	ldr	x10, [sp, #0x18]
00000000004bc258	mov	x9, x8
00000000004bc25c	str	x10, [x9, #0x18]!
00000000004bc260	ldr	x11, [sp, #0x20]
00000000004bc264	str	x11, [x9, #0x8]
00000000004bc268	cbz	x11, 0x4bc294
00000000004bc26c	mov	x11, sp
00000000004bc270	str	x9, [x10, #0x10]
00000000004bc274	add	x9, x11, #0x18
00000000004bc278	str	x9, [sp, #0x10]
00000000004bc27c	stp	xzr, xzr, [x9]
00000000004bc280	b	0x4bc298
00000000004bc284	add	x0, sp, #0x298
00000000004bc288	mov	x1, sp
00000000004bc28c	bl	__ZNSt3__16vectorIN16FileReaderWriter22FileReaderWriterRecordENS_9allocatorIS2_EEE21__push_back_slow_pathIS2_EEvOT_
00000000004bc290	b	0x4bc2a0
00000000004bc294	str	x9, [x8, #0x10]
00000000004bc298	add	x8, x8, #0x28
00000000004bc29c	str	x8, [sp, #0x2a0]
00000000004bc2a0	mov	x8, sp
00000000004bc2a4	add	x0, x8, #0x10
00000000004bc2a8	ldr	x1, [sp, #0x18]
00000000004bc2ac	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000004bc2b0	ldr	x22, [sp, #0x8]
00000000004bc2b4	cbz	x22, 0x4bc2e0
00000000004bc2b8	add	x8, x22, #0x8
00000000004bc2bc	mov	x9, #-0x1
00000000004bc2c0	ldaddal	x9, x8, [x8]
00000000004bc2c4	cbnz	x8, 0x4bc2e0
00000000004bc2c8	ldr	x8, [x22]
00000000004bc2cc	ldr	x8, [x8, #0x10]
00000000004bc2d0	mov	x0, x22
00000000004bc2d4	blr	x8
00000000004bc2d8	mov	x0, x22
00000000004bc2dc	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
00000000004bc2e0	ldr	x22, [sp, #0x278]
00000000004bc2e4	cbz	x22, 0x4bc310
00000000004bc2e8	add	x8, x22, #0x8
00000000004bc2ec	mov	x9, #-0x1
00000000004bc2f0	ldaddal	x9, x8, [x8]
00000000004bc2f4	cbnz	x8, 0x4bc310
00000000004bc2f8	ldr	x8, [x22]
00000000004bc2fc	ldr	x8, [x8, #0x10]
00000000004bc300	mov	x0, x22
00000000004bc304	blr	x8
00000000004bc308	mov	x0, x22
00000000004bc30c	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
00000000004bc310	stur	xzr, [x29, #-0x40]
00000000004bc314	sub	x22, x29, #0x58
00000000004bc318	add	x1, sp, #0x298
00000000004bc31c	sub	x4, x29, #0x58
00000000004bc320	mov	x0, x21
00000000004bc324	mov	x2, x19
00000000004bc328	mov	x3, x20
00000000004bc32c	bl	__ZN12FileImporter13ImportRecordsERKNSt3__16vectorIN16FileReaderWriter22FileReaderWriterRecordENS0_9allocatorIS3_EEEER4PageRKNS_13ImportOptionsENS0_8functionIFbRKNS_18ImportCallbackArgsEEEE
00000000004bc330	ldur	x0, [x29, #-0x40]
00000000004bc334	cmp	x0, x22
00000000004bc338	b.eq	0x4bc348
00000000004bc33c	cbz	x0, 0x4bc35c
00000000004bc340	mov	w8, #0x5
00000000004bc344	b	0x4bc350
00000000004bc348	mov	w8, #0x4
00000000004bc34c	sub	x0, x29, #0x58
00000000004bc350	ldr	x9, [x0]
00000000004bc354	ldr	x8, [x9, x8, lsl #3]
00000000004bc358	blr	x8
00000000004bc35c	add	x8, sp, #0x258
00000000004bc360	add	x8, x8, #0x8
00000000004bc364	str	xzr, [sp, #0x268]
00000000004bc368	str	xzr, [sp, #0x260]
00000000004bc36c	str	x8, [sp, #0x258]
00000000004bc370	ldr	x8, [x19, #0x8]
00000000004bc374	ldr	x21, [x8, #0x200]
00000000004bc378	add	x20, x8, #0x208
00000000004bc37c	cmp	x21, x20
00000000004bc380	b.eq	0x4bc448
00000000004bc384	ldr	x0, [x21, #0x20]
00000000004bc388	bl	__ZNK8CDObject11GetFragmentEv
00000000004bc38c	str	x0, [sp]
00000000004bc390	add	x0, sp, #0x258
00000000004bc394	mov	x1, sp
00000000004bc398	mov	x2, sp
00000000004bc39c	bl	__ZNSt3__16__treeIP10CDFragmentNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000004bc3a0	ldr	x9, [x21, #0x8]
00000000004bc3a4	cbz	x9, 0x4bc3b8
00000000004bc3a8	mov	x8, x9
00000000004bc3ac	ldr	x9, [x9]
00000000004bc3b0	cbnz	x9, 0x4bc3a8
00000000004bc3b4	b	0x4bc3cc
00000000004bc3b8	ldr	x8, [x21, #0x10]
00000000004bc3bc	ldr	x9, [x8]
00000000004bc3c0	cmp	x9, x21
00000000004bc3c4	mov	x21, x8
00000000004bc3c8	b.ne	0x4bc3b8
00000000004bc3cc	mov	x21, x8
00000000004bc3d0	cmp	x8, x20
00000000004bc3d4	b.ne	0x4bc384
00000000004bc3d8	ldr	x8, [sp, #0x268]
00000000004bc3dc	cmp	x8, #0x1
00000000004bc3e0	b.ls	0x4bc448
00000000004bc3e4	ldr	x8, [x19, #0x8]
00000000004bc3e8	add	x2, x8, #0x200
00000000004bc3ec	mov	x0, sp
00000000004bc3f0	mov	x1, x19
00000000004bc3f4	mov	w3, #0x0
00000000004bc3f8	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
00000000004bc3fc	adrp	x8, 212 ; 0x590000
00000000004bc400	add	x8, x8, #0xd94
00000000004bc404	ldr	w1, [x8]
00000000004bc408	mov	x0, x19
00000000004bc40c	bl	__ZN4Page11MakeCDGroupEi
00000000004bc410	mov	x1, x0
00000000004bc414	cbz	x1, 0x4bc420
00000000004bc418	mov	x0, sp
00000000004bc41c	bl	__Z11SetGroupingRK11CdSelectionP7CDGroup
00000000004bc420	adrp	x8, 451 ; 0x67f000
00000000004bc424	add	x8, x8, #0x120
00000000004bc428	add	x8, x8, #0x10
00000000004bc42c	str	x8, [sp]
00000000004bc430	mov	x8, sp
00000000004bc434	add	x0, x8, #0x238
00000000004bc438	ldr	x1, [sp, #0x240]
00000000004bc43c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004bc440	mov	x0, sp
00000000004bc444	bl	__ZN11CdSelectionD2Ev
00000000004bc448	add	x1, x19, #0x518
00000000004bc44c	mov	x0, sp
00000000004bc450	bl	__ZN15ObjectCleaner3D11StandardizeERK11CdSelection
00000000004bc454	ldr	x1, [sp, #0x260]
00000000004bc458	add	x0, sp, #0x258
00000000004bc45c	bl	__ZNSt3__16__treeIP10CDFragmentNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004bc460	ldr	x1, [sp, #0x288]
00000000004bc464	add	x0, sp, #0x280
00000000004bc468	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000004bc46c	add	x8, sp, #0x298
00000000004bc470	str	x8, [sp]
00000000004bc474	mov	x0, sp
00000000004bc478	bl	__ZNSt3__16vectorIN16FileReaderWriter22FileReaderWriterRecordENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
00000000004bc47c	ldr	x19, [sp, #0x2b8]
00000000004bc480	cbz	x19, 0x4bc4ac
00000000004bc484	add	x8, x19, #0x8
00000000004bc488	mov	x9, #-0x1
00000000004bc48c	ldaddal	x9, x8, [x8]
00000000004bc490	cbnz	x8, 0x4bc4ac
00000000004bc494	ldr	x8, [x19]
00000000004bc498	ldr	x8, [x8, #0x10]
00000000004bc49c	mov	x0, x19
00000000004bc4a0	blr	x8
00000000004bc4a4	mov	x0, x19
00000000004bc4a8	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
00000000004bc4ac	add	x0, sp, #0x2c0
00000000004bc4b0	bl	0x573580 ; symbol stub for: __ZN10ccMoleculeD1Ev
00000000004bc4b4	add	x0, sp, #0x3d8
00000000004bc4b8	bl	0x573580 ; symbol stub for: __ZN10ccMoleculeD1Ev
00000000004bc4bc	ldur	x8, [x29, #-0x38]
00000000004bc4c0	adrp	x9, 446 ; 0x67a000
00000000004bc4c4	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000004bc4c8	ldr	x9, [x9]
00000000004bc4cc	cmp	x9, x8
00000000004bc4d0	b.ne	0x4bc51c
00000000004bc4d4	add	sp, sp, #0x520
00000000004bc4d8	ldp	x29, x30, [sp, #0x30]
00000000004bc4dc	ldp	x20, x19, [sp, #0x20]
00000000004bc4e0	ldp	x22, x21, [sp, #0x10]
00000000004bc4e4	ldp	x28, x27, [sp], #0x40
00000000004bc4e8	ret
00000000004bc4ec	mov	w0, #0x10
00000000004bc4f0	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000004bc4f4	mov	x20, x0
00000000004bc4f8	adrp	x1, 382 ; 0x63a000
00000000004bc4fc	add	x1, x1, #0x53d ; literal pool for: "CIF file support is not available"
00000000004bc500	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000004bc504	adrp	x1, 446 ; 0x67a000
00000000004bc508	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
00000000004bc50c	adrp	x2, 446 ; 0x67a000
00000000004bc510	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000004bc514	mov	x0, x20
; ... (truncated 57 instructions)
```

### `CIFFileImporter::GetMimeTypes() const`

- **符号原名**：`__ZNK15CIFFileImporter12GetMimeTypesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
00000000004bc614	sub	sp, sp, #0x60
00000000004bc618	stp	x22, x21, [sp, #0x30]
00000000004bc61c	stp	x20, x19, [sp, #0x40]
00000000004bc620	stp	x29, x30, [sp, #0x50]
00000000004bc624	add	x29, sp, #0x50
00000000004bc628	mov	x19, x8
00000000004bc62c	adrp	x8, 446 ; 0x67a000
00000000004bc630	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000004bc634	ldr	x8, [x8]
00000000004bc638	str	x8, [sp, #0x28]
00000000004bc63c	adrp	x1, 348 ; 0x618000
00000000004bc640	add	x1, x1, #0x63e ; literal pool for: "chemical/x-cif"
00000000004bc644	add	x21, sp, #0x10
00000000004bc648	add	x0, sp, #0x10
00000000004bc64c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004bc650	stp	xzr, xzr, [x19]
00000000004bc654	str	xzr, [x19, #0x10]
00000000004bc658	str	x19, [sp]
00000000004bc65c	strb	wzr, [sp, #0x8]
00000000004bc660	mov	w0, #0x18
00000000004bc664	bl	0x5759bc ; symbol stub for: __Znwm
00000000004bc668	mov	x20, x0
00000000004bc66c	stp	x0, x0, [x19]
00000000004bc670	add	x8, x0, #0x18
00000000004bc674	mov	x0, x19
00000000004bc678	str	x8, [x0, #0x10]!
00000000004bc67c	add	x2, x21, #0x18
00000000004bc680	add	x1, sp, #0x10
00000000004bc684	mov	x3, x20
00000000004bc688	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
00000000004bc68c	str	x0, [x19, #0x8]
00000000004bc690	ldrsb	w8, [sp, #0x27]
00000000004bc694	tbz	w8, #0x1f, 0x4bc6a0
00000000004bc698	ldr	x0, [sp, #0x10]
00000000004bc69c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004bc6a0	ldr	x8, [sp, #0x28]
00000000004bc6a4	adrp	x9, 446 ; 0x67a000
00000000004bc6a8	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000004bc6ac	ldr	x9, [x9]
00000000004bc6b0	cmp	x9, x8
00000000004bc6b4	b.ne	0x4bc6cc
00000000004bc6b8	ldp	x29, x30, [sp, #0x50]
00000000004bc6bc	ldp	x20, x19, [sp, #0x40]
00000000004bc6c0	ldp	x22, x21, [sp, #0x30]
00000000004bc6c4	add	sp, sp, #0x60
00000000004bc6c8	ret
00000000004bc6cc	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000004bc6d0	mov	x21, x0
00000000004bc6d4	str	x20, [x19, #0x8]
00000000004bc6d8	b	0x4bc6e0
00000000004bc6dc	mov	x21, x0
00000000004bc6e0	mov	x0, sp
00000000004bc6e4	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000004bc6e8	ldrsb	w8, [sp, #0x27]
00000000004bc6ec	tbz	w8, #0x1f, 0x4bc6f8
00000000004bc6f0	ldr	x0, [sp, #0x10]
00000000004bc6f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004bc6f8	mov	x0, x21
00000000004bc6fc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CIFFileImporter::GetFileExtensions() const`

- **符号原名**：`__ZNK15CIFFileImporter17GetFileExtensionsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
00000000004bc700	sub	sp, sp, #0x60
00000000004bc704	stp	x22, x21, [sp, #0x30]
00000000004bc708	stp	x20, x19, [sp, #0x40]
00000000004bc70c	stp	x29, x30, [sp, #0x50]
00000000004bc710	add	x29, sp, #0x50
00000000004bc714	mov	x19, x8
00000000004bc718	adrp	x8, 446 ; 0x67a000
00000000004bc71c	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000004bc720	ldr	x8, [x8]
00000000004bc724	str	x8, [sp, #0x28]
00000000004bc728	adrp	x1, 382 ; 0x63a000
00000000004bc72c	add	x1, x1, #0x55f ; literal pool for: ".cif"
00000000004bc730	add	x21, sp, #0x10
00000000004bc734	add	x0, sp, #0x10
00000000004bc738	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004bc73c	stp	xzr, xzr, [x19]
00000000004bc740	str	xzr, [x19, #0x10]
00000000004bc744	str	x19, [sp]
00000000004bc748	strb	wzr, [sp, #0x8]
00000000004bc74c	mov	w0, #0x18
00000000004bc750	bl	0x5759bc ; symbol stub for: __Znwm
00000000004bc754	mov	x20, x0
00000000004bc758	stp	x0, x0, [x19]
00000000004bc75c	add	x8, x0, #0x18
00000000004bc760	mov	x0, x19
00000000004bc764	str	x8, [x0, #0x10]!
00000000004bc768	add	x2, x21, #0x18
00000000004bc76c	add	x1, sp, #0x10
00000000004bc770	mov	x3, x20
00000000004bc774	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
00000000004bc778	str	x0, [x19, #0x8]
00000000004bc77c	ldrsb	w8, [sp, #0x27]
00000000004bc780	tbz	w8, #0x1f, 0x4bc78c
00000000004bc784	ldr	x0, [sp, #0x10]
00000000004bc788	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004bc78c	ldr	x8, [sp, #0x28]
00000000004bc790	adrp	x9, 446 ; 0x67a000
00000000004bc794	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000004bc798	ldr	x9, [x9]
00000000004bc79c	cmp	x9, x8
00000000004bc7a0	b.ne	0x4bc7b8
00000000004bc7a4	ldp	x29, x30, [sp, #0x50]
00000000004bc7a8	ldp	x20, x19, [sp, #0x40]
00000000004bc7ac	ldp	x22, x21, [sp, #0x30]
00000000004bc7b0	add	sp, sp, #0x60
00000000004bc7b4	ret
00000000004bc7b8	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000004bc7bc	mov	x21, x0
00000000004bc7c0	str	x20, [x19, #0x8]
00000000004bc7c4	b	0x4bc7cc
00000000004bc7c8	mov	x21, x0
00000000004bc7cc	mov	x0, sp
00000000004bc7d0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000004bc7d4	ldrsb	w8, [sp, #0x27]
00000000004bc7d8	tbz	w8, #0x1f, 0x4bc7e4
00000000004bc7dc	ldr	x0, [sp, #0x10]
00000000004bc7e0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004bc7e4	mov	x0, x21
00000000004bc7e8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CIFFileImporter::~CIFFileImporter()`

- **符号原名**：`__ZN15CIFFileImporterD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004bc600	stp	x29, x30, [sp, #-0x10]!
00000000004bc604	mov	x29, sp
00000000004bc608	bl	__ZN12FileImporterD2Ev
00000000004bc60c	ldp	x29, x30, [sp], #0x10
00000000004bc610	b	0x5759a4 ; symbol stub for: __ZdlPv
```

