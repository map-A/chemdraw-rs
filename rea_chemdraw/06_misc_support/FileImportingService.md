# 类反汇编规范：`FileImportingService`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `FileImportingService::ImportStreamToPage(std::__1::basic_istream<char, std::__1::char_traits<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, Page&, FileImporter::ImportOptions const&, std::__1::function<bool (FileImporter::ImportCallbackArgs const&)>)` | 117 | Complex |
| `FileImportingService::SupportsMimeType(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 12 | Medium |
| `FileImportingService::LegacyTryImport(std::__1::basic_istream<char, std::__1::char_traits<char>>&, FinderFileType, Page&, PastePreference, bool)` | 133 | Complex |
| `FileImportingService::RegisterImporter(std::__1::shared_ptr<FileImporter>)` | 72 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `FileImportingService::LegacyTryImport(std::__1::basic_istream<char, std::__1::char_traits<char>>&, FinderFileType, Page&, PastePreference, bool)`

- **符号原名**：`__ZN20FileImportingService15LegacyTryImportERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE14FinderFileTypeR4Page15PastePreferenceb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：133 行

```asm
0000000000059e3c	sub	sp, sp, #0xb0
0000000000059e40	stp	x24, x23, [sp, #0x70]
0000000000059e44	stp	x22, x21, [sp, #0x80]
0000000000059e48	stp	x20, x19, [sp, #0x90]
0000000000059e4c	stp	x29, x30, [sp, #0xa0]
0000000000059e50	add	x29, sp, #0xa0
0000000000059e54	mov	x23, x4
0000000000059e58	mov	x22, x3
0000000000059e5c	mov	x20, x2
0000000000059e60	mov	x19, x1
0000000000059e64	mov	x21, x0
0000000000059e68	adrp	x8, 1569 ; 0x67a000
0000000000059e6c	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000059e70	ldr	x8, [x8]
0000000000059e74	stur	x8, [x29, #-0x38]
0000000000059e78	bl	__ZN17LocatableServiceTI20FileImportingServiceE7IsBoundEv
0000000000059e7c	cbz	w0, 0x59f80
0000000000059e80	add	x8, sp, #0x30
0000000000059e84	mov	x0, x19
0000000000059e88	bl	__Z24FinderFileTypeToMimeType14FinderFileType
0000000000059e8c	bl	__ZN17LocatableServiceTI20FileImportingServiceE10GetServiceEv
0000000000059e90	mov	x19, x0
0000000000059e94	add	x0, x0, #0x8
0000000000059e98	add	x1, sp, #0x30
0000000000059e9c	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_10shared_ptrI12FileImporterEEEENS_19__map_value_compareIS7_SB_NS_4lessIS7_EELb1EEENS5_ISB_EEE4findIS7_EENS_21__tree_const_iteratorISB_PNS_11__tree_nodeISB_PvEElEERKT_
0000000000059ea0	add	x8, x19, #0x10
0000000000059ea4	cmp	x8, x0
0000000000059ea8	cset	w19, ne
0000000000059eac	b.eq	0x59fa4
0000000000059eb0	add	x0, sp, #0x18
0000000000059eb4	bl	__ZN12FileImporter13ImportOptionsC1Ev
0000000000059eb8	mov	x8, #0x4089000000000000
0000000000059ebc	fmov	d0, x8
0000000000059ec0	add	x0, sp, #0x18
0000000000059ec4	bl	__ZN12FileImporter13ImportOptions12SetTopMarginEd
0000000000059ec8	adrp	x8, 1328 ; 0x589000
0000000000059ecc	ldr	d0, [x8, #0x590]
0000000000059ed0	add	x0, sp, #0x18
0000000000059ed4	bl	__ZN12FileImporter13ImportOptions13SetLeftMarginEd
0000000000059ed8	add	x0, sp, #0x18
0000000000059edc	mov	x1, x23
0000000000059ee0	bl	__ZN12FileImporter13ImportOptions24SetSelectImportedObjectsEb
0000000000059ee4	add	x0, sp, #0x18
0000000000059ee8	mov	x1, x22
0000000000059eec	bl	__ZN12FileImporter13ImportOptions18SetPastePreferenceE15PastePreference
0000000000059ef0	adrp	x8, 1573 ; 0x67e000
0000000000059ef4	add	x8, x8, #0x8b0
0000000000059ef8	add	x8, x8, #0x10
0000000000059efc	str	x8, [sp, #0x8]
0000000000059f00	strb	wzr, [sp, #0x10]
0000000000059f04	strh	wzr, [sp, #0x12]
0000000000059f08	mov	w8, #0x1
0000000000059f0c	strb	w8, [sp, #0x7]
0000000000059f10	str	wzr, [sp]
0000000000059f14	bl	__ZN17LocatableServiceTI20FileImportingServiceE10GetServiceEv
0000000000059f18	mov	x22, x0
0000000000059f1c	str	xzr, [sp, #0x60]
0000000000059f20	mov	w0, #0x20
0000000000059f24	bl	0x5759bc ; symbol stub for: __Znwm
0000000000059f28	adrp	x8, 1573 ; 0x67e000
0000000000059f2c	add	x8, x8, #0x920
0000000000059f30	add	x9, sp, #0x7
0000000000059f34	stp	x8, x9, [x0]
0000000000059f38	add	x8, sp, #0x8
0000000000059f3c	mov	x9, sp
0000000000059f40	stp	x8, x9, [x0, #0x10]
0000000000059f44	str	x0, [sp, #0x60]
0000000000059f48	add	x23, sp, #0x48
0000000000059f4c	add	x2, sp, #0x30
0000000000059f50	add	x4, sp, #0x18
0000000000059f54	add	x5, sp, #0x48
0000000000059f58	mov	x0, x22
0000000000059f5c	mov	x1, x21
0000000000059f60	mov	x3, x20
0000000000059f64	bl	__ZN20FileImportingService18ImportStreamToPageERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEERKNS0_12basic_stringIcS3_NS0_9allocatorIcEEEER4PageRKN12FileImporter13ImportOptionsENS0_8functionIFbRKNSE_18ImportCallbackArgsEEEE
0000000000059f68	ldr	x0, [sp, #0x60]
0000000000059f6c	cmp	x0, x23
0000000000059f70	b.eq	0x59f88
0000000000059f74	cbz	x0, 0x59f9c
0000000000059f78	mov	w8, #0x5
0000000000059f7c	b	0x59f90
0000000000059f80	mov	w19, #0x0
0000000000059f84	b	0x59fb4
0000000000059f88	mov	w8, #0x4
0000000000059f8c	add	x0, sp, #0x48
0000000000059f90	ldr	x9, [x0]
0000000000059f94	ldr	x8, [x9, x8, lsl #3]
0000000000059f98	blr	x8
0000000000059f9c	add	x0, sp, #0x8
0000000000059fa0	bl	__ZN19StatusWindowHandlerD2Ev
0000000000059fa4	ldrsb	w8, [sp, #0x47]
0000000000059fa8	tbz	w8, #0x1f, 0x59fb4
0000000000059fac	ldr	x0, [sp, #0x30]
0000000000059fb0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000059fb4	ldur	x8, [x29, #-0x38]
0000000000059fb8	adrp	x9, 1569 ; 0x67a000
0000000000059fbc	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000059fc0	ldr	x9, [x9]
0000000000059fc4	cmp	x9, x8
0000000000059fc8	b.ne	0x59fe8
0000000000059fcc	mov	x0, x19
0000000000059fd0	ldp	x29, x30, [sp, #0xa0]
0000000000059fd4	ldp	x20, x19, [sp, #0x90]
0000000000059fd8	ldp	x22, x21, [sp, #0x80]
0000000000059fdc	ldp	x24, x23, [sp, #0x70]
0000000000059fe0	add	sp, sp, #0xb0
0000000000059fe4	ret
0000000000059fe8	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
0000000000059fec	mov	x19, x0
0000000000059ff0	ldr	x0, [sp, #0x60]
0000000000059ff4	cmp	x0, x23
0000000000059ff8	b.ne	0x5a008
0000000000059ffc	mov	w8, #0x4
000000000005a000	add	x0, sp, #0x48
000000000005a004	b	0x5a010
000000000005a008	cbz	x0, 0x5a024
000000000005a00c	mov	w8, #0x5
000000000005a010	ldr	x9, [x0]
000000000005a014	ldr	x8, [x9, x8, lsl #3]
000000000005a018	blr	x8
000000000005a01c	b	0x5a024
000000000005a020	mov	x19, x0
000000000005a024	add	x0, sp, #0x8
000000000005a028	bl	__ZN19StatusWindowHandlerD2Ev
000000000005a02c	b	0x5a038
000000000005a030	b	0x5a034
000000000005a034	mov	x19, x0
000000000005a038	ldrsb	w8, [sp, #0x47]
000000000005a03c	tbz	w8, #0x1f, 0x5a048
000000000005a040	ldr	x0, [sp, #0x30]
000000000005a044	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000005a048	mov	x0, x19
000000000005a04c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FileImportingService::ImportStreamToPage(std::__1::basic_istream<char, std::__1::char_traits<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, Page&, FileImporter::ImportOptions const&, std::__1::function<bool (FileImporter::ImportCallbackArgs const&)>)`

- **符号原名**：`__ZN20FileImportingService18ImportStreamToPageERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEERKNS0_12basic_stringIcS3_NS0_9allocatorIcEEEER4PageRKN12FileImporter13ImportOptionsENS0_8functionIFbRKNSE_18ImportCallbackArgsEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：117 行

```asm
0000000000059c38	sub	sp, sp, #0xa0
0000000000059c3c	stp	x26, x25, [sp, #0x50]
0000000000059c40	stp	x24, x23, [sp, #0x60]
0000000000059c44	stp	x22, x21, [sp, #0x70]
0000000000059c48	stp	x20, x19, [sp, #0x80]
0000000000059c4c	stp	x29, x30, [sp, #0x90]
0000000000059c50	add	x29, sp, #0x90
0000000000059c54	mov	x23, x5
0000000000059c58	mov	x19, x4
0000000000059c5c	mov	x20, x3
0000000000059c60	mov	x22, x2
0000000000059c64	mov	x21, x1
0000000000059c68	mov	x25, x0
0000000000059c6c	adrp	x8, 1569 ; 0x67a000
0000000000059c70	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000059c74	ldr	x8, [x8]
0000000000059c78	str	x8, [sp, #0x48]
0000000000059c7c	add	x24, x0, #0x8
0000000000059c80	mov	x0, x24
0000000000059c84	mov	x1, x2
0000000000059c88	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_10shared_ptrI12FileImporterEEEENS_19__map_value_compareIS7_SB_NS_4lessIS7_EELb1EEENS5_ISB_EEE4findIS7_EENS_21__tree_const_iteratorISB_PNS_11__tree_nodeISB_PvEElEERKT_
0000000000059c8c	add	x8, x25, #0x10
0000000000059c90	cmp	x8, x0
0000000000059c94	b.eq	0x59d4c
0000000000059c98	str	x22, [sp, #0x8]
0000000000059c9c	adrp	x2, 1569 ; 0x67a000
0000000000059ca0	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000059ca4	add	x3, sp, #0x8
0000000000059ca8	add	x4, sp, #0x20
0000000000059cac	mov	x0, x24
0000000000059cb0	mov	x1, x22
0000000000059cb4	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_10shared_ptrI12FileImporterEEEENS_19__map_value_compareIS7_SB_NS_4lessIS7_EELb1EEENS5_ISB_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSM_IJEEEEEENS_4pairINS_15__tree_iteratorISB_PNS_11__tree_nodeISB_PvEElEEbEERKT_DpOT0_
0000000000059cb8	ldr	x22, [x0, #0x38]
0000000000059cbc	add	x24, sp, #0x28
0000000000059cc0	add	x0, sp, #0x28
0000000000059cc4	mov	x1, x23
0000000000059cc8	bl	__ZNSt3__110__function12__value_funcIFbRKN12FileImporter18ImportCallbackArgsEEEC2B8ue170006ERKS7_
0000000000059ccc	ldr	x8, [x22]
0000000000059cd0	ldr	x8, [x8, #0x20]
0000000000059cd4	add	x4, sp, #0x28
0000000000059cd8	mov	x0, x22
0000000000059cdc	mov	x1, x21
0000000000059ce0	mov	x2, x20
0000000000059ce4	mov	x3, x19
0000000000059ce8	blr	x8
0000000000059cec	ldr	x0, [sp, #0x40]
0000000000059cf0	cmp	x0, x24
0000000000059cf4	b.eq	0x59d04
0000000000059cf8	cbz	x0, 0x59d18
0000000000059cfc	mov	w8, #0x5
0000000000059d00	b	0x59d0c
0000000000059d04	mov	w8, #0x4
0000000000059d08	add	x0, sp, #0x28
0000000000059d0c	ldr	x9, [x0]
0000000000059d10	ldr	x8, [x9, x8, lsl #3]
0000000000059d14	blr	x8
0000000000059d18	ldr	x8, [sp, #0x48]
0000000000059d1c	adrp	x9, 1569 ; 0x67a000
0000000000059d20	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000059d24	ldr	x9, [x9]
0000000000059d28	cmp	x9, x8
0000000000059d2c	b.ne	0x59d9c
0000000000059d30	ldp	x29, x30, [sp, #0x90]
0000000000059d34	ldp	x20, x19, [sp, #0x80]
0000000000059d38	ldp	x22, x21, [sp, #0x70]
0000000000059d3c	ldp	x24, x23, [sp, #0x60]
0000000000059d40	ldp	x26, x25, [sp, #0x50]
0000000000059d44	add	sp, sp, #0xa0
0000000000059d48	ret
0000000000059d4c	mov	w0, #0x10
0000000000059d50	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000059d54	mov	x19, x0
0000000000059d58	adrp	x0, 1469 ; 0x616000
0000000000059d5c	add	x0, x0, #0x115 ; literal pool for: "No importer is registered for MIME type: "
0000000000059d60	add	x8, sp, #0x8
0000000000059d64	mov	x1, x22
0000000000059d68	bl	0x575914 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
0000000000059d6c	mov	w21, #0x1
0000000000059d70	add	x1, sp, #0x8
0000000000059d74	mov	x0, x19
0000000000059d78	bl	0x5753f8 ; symbol stub for: __ZNSt13runtime_errorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000059d7c	mov	w21, #0x0
0000000000059d80	adrp	x1, 1569 ; 0x67a000
0000000000059d84	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
0000000000059d88	adrp	x2, 1569 ; 0x67a000
0000000000059d8c	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000059d90	mov	x0, x19
0000000000059d94	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000059d98	brk	#0x1
0000000000059d9c	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
0000000000059da0	mov	x20, x0
0000000000059da4	ldrsb	w8, [sp, #0x1f]
0000000000059da8	tbz	w8, #0x1f, 0x59dbc
0000000000059dac	ldr	x0, [sp, #0x8]
0000000000059db0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000059db4	tbnz	w21, #0x0, 0x59dc8
0000000000059db8	b	0x59e04
0000000000059dbc	cbnz	w21, 0x59dc8
0000000000059dc0	b	0x59e04
0000000000059dc4	mov	x20, x0
0000000000059dc8	mov	x0, x19
0000000000059dcc	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000059dd0	b	0x59e04
0000000000059dd4	mov	x20, x0
0000000000059dd8	ldr	x0, [sp, #0x40]
0000000000059ddc	cmp	x0, x24
0000000000059de0	b.ne	0x59df0
0000000000059de4	mov	w8, #0x4
0000000000059de8	add	x0, sp, #0x28
0000000000059dec	b	0x59df8
0000000000059df0	cbz	x0, 0x59e04
0000000000059df4	mov	w8, #0x5
0000000000059df8	ldr	x9, [x0]
0000000000059dfc	ldr	x8, [x9, x8, lsl #3]
0000000000059e00	blr	x8
0000000000059e04	mov	x0, x20
0000000000059e08	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FileImportingService::RegisterImporter(std::__1::shared_ptr<FileImporter>)`

- **符号原名**：`__ZN20FileImportingService16RegisterImporterENSt3__110shared_ptrI12FileImporterEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：72 行

```asm
000000000005a15c	sub	sp, sp, #0x90
000000000005a160	stp	x26, x25, [sp, #0x40]
000000000005a164	stp	x24, x23, [sp, #0x50]
000000000005a168	stp	x22, x21, [sp, #0x60]
000000000005a16c	stp	x20, x19, [sp, #0x70]
000000000005a170	stp	x29, x30, [sp, #0x80]
000000000005a174	add	x29, sp, #0x80
000000000005a178	mov	x19, x1
000000000005a17c	mov	x20, x0
000000000005a180	ldr	x0, [x1]
000000000005a184	ldr	x8, [x0]
000000000005a188	ldr	x9, [x8, #0x10]
000000000005a18c	add	x22, sp, #0x18
000000000005a190	add	x8, sp, #0x18
000000000005a194	blr	x9
000000000005a198	ldp	x23, x24, [sp, #0x18]
000000000005a19c	cmp	x23, x24
000000000005a1a0	b.eq	0x5a220
000000000005a1a4	add	x20, x20, #0x8
000000000005a1a8	mov	x25, sp
000000000005a1ac	adrp	x21, 1568 ; 0x67a000
000000000005a1b0	ldr	x21, [x21, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000005a1b4	ldrsb	w8, [x23, #0x17]
000000000005a1b8	tbnz	w8, #0x1f, 0x5a1d0
000000000005a1bc	ldr	q0, [x23]
000000000005a1c0	ldr	x8, [x23, #0x10]
000000000005a1c4	str	x8, [sp, #0x10]
000000000005a1c8	str	q0, [sp]
000000000005a1cc	b	0x5a1dc
000000000005a1d0	ldp	x1, x2, [x23]
000000000005a1d4	mov	x0, sp
000000000005a1d8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000005a1dc	str	x25, [sp, #0x38]
000000000005a1e0	mov	x1, sp
000000000005a1e4	add	x3, sp, #0x38
000000000005a1e8	add	x4, sp, #0x30
000000000005a1ec	mov	x0, x20
000000000005a1f0	mov	x2, x21
000000000005a1f4	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_10shared_ptrI12FileImporterEEEENS_19__map_value_compareIS7_SB_NS_4lessIS7_EELb1EEENS5_ISB_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSM_IJEEEEEENS_4pairINS_15__tree_iteratorISB_PNS_11__tree_nodeISB_PvEElEEbEERKT_DpOT0_
000000000005a1f8	add	x0, x0, #0x38
000000000005a1fc	mov	x1, x19
000000000005a200	bl	__ZNSt3__110shared_ptrI12FileImporterEaSB8ue170006ERKS2_
000000000005a204	ldrsb	w8, [sp, #0x17]
000000000005a208	tbz	w8, #0x1f, 0x5a214
000000000005a20c	ldr	x0, [sp]
000000000005a210	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000005a214	add	x23, x23, #0x18
000000000005a218	cmp	x23, x24
000000000005a21c	b.ne	0x5a1b4
000000000005a220	str	x22, [sp]
000000000005a224	mov	x0, sp
000000000005a228	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000005a22c	ldp	x29, x30, [sp, #0x80]
000000000005a230	ldp	x20, x19, [sp, #0x70]
000000000005a234	ldp	x22, x21, [sp, #0x60]
000000000005a238	ldp	x24, x23, [sp, #0x50]
000000000005a23c	ldp	x26, x25, [sp, #0x40]
000000000005a240	add	sp, sp, #0x90
000000000005a244	ret
000000000005a248	mov	x19, x0
000000000005a24c	b	0x5a264
000000000005a250	mov	x19, x0
000000000005a254	ldrsb	w8, [sp, #0x17]
000000000005a258	tbz	w8, #0x1f, 0x5a264
000000000005a25c	ldr	x0, [sp]
000000000005a260	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000005a264	add	x8, sp, #0x18
000000000005a268	str	x8, [sp]
000000000005a26c	mov	x0, sp
000000000005a270	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000005a274	mov	x0, x19
000000000005a278	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FileImportingService::SupportsMimeType(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK20FileImportingService16SupportsMimeTypeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
0000000000059e0c	stp	x20, x19, [sp, #-0x20]!
0000000000059e10	stp	x29, x30, [sp, #0x10]
0000000000059e14	add	x29, sp, #0x10
0000000000059e18	mov	x19, x0
0000000000059e1c	add	x0, x0, #0x8
0000000000059e20	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_10shared_ptrI12FileImporterEEEENS_19__map_value_compareIS7_SB_NS_4lessIS7_EELb1EEENS5_ISB_EEE4findIS7_EENS_21__tree_const_iteratorISB_PNS_11__tree_nodeISB_PvEElEERKT_
0000000000059e24	add	x8, x19, #0x10
0000000000059e28	cmp	x8, x0
0000000000059e2c	cset	w0, ne
0000000000059e30	ldp	x29, x30, [sp, #0x10]
0000000000059e34	ldp	x20, x19, [sp], #0x20
0000000000059e38	ret
```

