# 类反汇编规范：`BILNFileImporter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `BILNFileImporter::GetMimeTypes() const` | 59 | Complex |
| `BILNFileImporter::GetFileExtensions() const` | 59 | Complex |
| `BILNFileImporter::Import(std::__1::basic_istream<char, std::__1::char_traits<char>>&, Page&, FileImporter::ImportOptions const&, std::__1::function<bool (FileImporter::ImportCallbackArgs const&)>)` | 74 | Complex |
| `BILNFileImporter::~BILNFileImporter()` | 1 | Trivial/Inline |
| `BILNFileImporter::~BILNFileImporter()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `BILNFileImporter::Import(std::__1::basic_istream<char, std::__1::char_traits<char>>&, Page&, FileImporter::ImportOptions const&, std::__1::function<bool (FileImporter::ImportCallbackArgs const&)>)`

- **符号原名**：`__ZN16BILNFileImporter6ImportERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEER4PageRKN12FileImporter13ImportOptionsENS0_8functionIFbRKNS8_18ImportCallbackArgsEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：74 行

```asm
0000000000214358	sub	sp, sp, #0xa0
000000000021435c	stp	x20, x19, [sp, #0x80]
0000000000214360	stp	x29, x30, [sp, #0x90]
0000000000214364	add	x29, sp, #0x90
0000000000214368	mov	x19, x2
000000000021436c	ldr	x8, [x1]
0000000000214370	ldur	x8, [x8, #-0x18]
0000000000214374	add	x8, x1, x8
0000000000214378	ldr	x1, [x8, #0x28]
000000000021437c	sub	x0, x29, #0x28
0000000000214380	mov	x2, #0x0
0000000000214384	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE20__init_with_sentinelB8ue170006INS_19istreambuf_iteratorIcS2_EES8_EEvT_T0_
0000000000214388	sub	x8, x29, #0x40
000000000021438c	stp	xzr, xzr, [x29, #-0x38]
0000000000214390	add	x8, x8, #0x8
0000000000214394	stur	x8, [x29, #-0x40]
0000000000214398	add	x8, sp, #0x38
000000000021439c	sub	x0, x29, #0x40
00000000002143a0	sub	x1, x29, #0x28
00000000002143a4	bl	__ZN13BILNConverter13ConvertToHELMERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002143a8	add	x0, sp, #0x8
00000000002143ac	bl	__ZN12DataImporterC1Ev
00000000002143b0	add	x0, sp, #0x8
00000000002143b4	mov	w1, #0x0
00000000002143b8	bl	__ZN12DataImporter22SetFormatDetectionModeENS_19FormatDetectionModeE
00000000002143bc	add	x0, sp, #0x8
00000000002143c0	mov	w1, #0x4c4d
00000000002143c4	movk	w1, #0x4845, lsl #16
00000000002143c8	bl	__ZN12DataImporter18SetSpecifiedFormatE14FinderFileType
00000000002143cc	add	x0, sp, #0x8
00000000002143d0	add	x1, sp, #0x38
00000000002143d4	mov	x2, x19
00000000002143d8	bl	__ZN12DataImporter6ImportERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEER4Page
00000000002143dc	ldrsb	w8, [sp, #0x1f]
00000000002143e0	tbz	w8, #0x1f, 0x2143ec
00000000002143e4	ldr	x0, [sp, #0x8]
00000000002143e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002143ec	ldrsb	w8, [sp, #0x4f]
00000000002143f0	tbz	w8, #0x1f, 0x2143fc
00000000002143f4	ldr	x0, [sp, #0x38]
00000000002143f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002143fc	ldur	x1, [x29, #-0x38]
0000000000214400	sub	x0, x29, #0x40
0000000000214404	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4pairIN13BILNConverter10ConnectionENS_8optionalISA_EEEEEENS_19__map_value_compareIS7_SE_NS_4lessIS7_EELb1EEENS5_ISE_EEE7destroyEPNS_11__tree_nodeISE_PvEE
0000000000214408	ldursb	w8, [x29, #-0x11]
000000000021440c	tbz	w8, #0x1f, 0x214418
0000000000214410	ldur	x0, [x29, #-0x28]
0000000000214414	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000214418	ldp	x29, x30, [sp, #0x90]
000000000021441c	ldp	x20, x19, [sp, #0x80]
0000000000214420	add	sp, sp, #0xa0
0000000000214424	ret
0000000000214428	mov	x19, x0
000000000021442c	b	0x21444c
0000000000214430	mov	x19, x0
0000000000214434	b	0x21445c
0000000000214438	mov	x19, x0
000000000021443c	ldrsb	w8, [sp, #0x1f]
0000000000214440	tbz	w8, #0x1f, 0x21444c
0000000000214444	ldr	x0, [sp, #0x8]
0000000000214448	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000021444c	ldrsb	w8, [sp, #0x4f]
0000000000214450	tbz	w8, #0x1f, 0x21445c
0000000000214454	ldr	x0, [sp, #0x38]
0000000000214458	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000021445c	ldur	x1, [x29, #-0x38]
0000000000214460	sub	x0, x29, #0x40
0000000000214464	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4pairIN13BILNConverter10ConnectionENS_8optionalISA_EEEEEENS_19__map_value_compareIS7_SE_NS_4lessIS7_EELb1EEENS5_ISE_EEE7destroyEPNS_11__tree_nodeISE_PvEE
0000000000214468	ldursb	w8, [x29, #-0x11]
000000000021446c	tbz	w8, #0x1f, 0x214478
0000000000214470	ldur	x0, [x29, #-0x28]
0000000000214474	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000214478	mov	x0, x19
000000000021447c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `BILNFileImporter::GetMimeTypes() const`

- **符号原名**：`__ZNK16BILNFileImporter12GetMimeTypesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
0000000000214180	sub	sp, sp, #0x60
0000000000214184	stp	x22, x21, [sp, #0x30]
0000000000214188	stp	x20, x19, [sp, #0x40]
000000000021418c	stp	x29, x30, [sp, #0x50]
0000000000214190	add	x29, sp, #0x50
0000000000214194	mov	x19, x8
0000000000214198	adrp	x8, 1126 ; 0x67a000
000000000021419c	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000002141a0	ldr	x8, [x8]
00000000002141a4	str	x8, [sp, #0x28]
00000000002141a8	adrp	x1, 1028 ; 0x618000
00000000002141ac	add	x1, x1, #0x691 ; literal pool for: "chemical/x-biln"
00000000002141b0	add	x21, sp, #0x10
00000000002141b4	add	x0, sp, #0x10
00000000002141b8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002141bc	stp	xzr, xzr, [x19]
00000000002141c0	str	xzr, [x19, #0x10]
00000000002141c4	str	x19, [sp]
00000000002141c8	strb	wzr, [sp, #0x8]
00000000002141cc	mov	w0, #0x18
00000000002141d0	bl	0x5759bc ; symbol stub for: __Znwm
00000000002141d4	mov	x20, x0
00000000002141d8	stp	x0, x0, [x19]
00000000002141dc	add	x8, x0, #0x18
00000000002141e0	mov	x0, x19
00000000002141e4	str	x8, [x0, #0x10]!
00000000002141e8	add	x2, x21, #0x18
00000000002141ec	add	x1, sp, #0x10
00000000002141f0	mov	x3, x20
00000000002141f4	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
00000000002141f8	str	x0, [x19, #0x8]
00000000002141fc	ldrsb	w8, [sp, #0x27]
0000000000214200	tbz	w8, #0x1f, 0x21420c
0000000000214204	ldr	x0, [sp, #0x10]
0000000000214208	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000021420c	ldr	x8, [sp, #0x28]
0000000000214210	adrp	x9, 1126 ; 0x67a000
0000000000214214	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000214218	ldr	x9, [x9]
000000000021421c	cmp	x9, x8
0000000000214220	b.ne	0x214238
0000000000214224	ldp	x29, x30, [sp, #0x50]
0000000000214228	ldp	x20, x19, [sp, #0x40]
000000000021422c	ldp	x22, x21, [sp, #0x30]
0000000000214230	add	sp, sp, #0x60
0000000000214234	ret
0000000000214238	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
000000000021423c	mov	x21, x0
0000000000214240	str	x20, [x19, #0x8]
0000000000214244	b	0x21424c
0000000000214248	mov	x21, x0
000000000021424c	mov	x0, sp
0000000000214250	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000214254	ldrsb	w8, [sp, #0x27]
0000000000214258	tbz	w8, #0x1f, 0x214264
000000000021425c	ldr	x0, [sp, #0x10]
0000000000214260	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000214264	mov	x0, x21
0000000000214268	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `BILNFileImporter::GetFileExtensions() const`

- **符号原名**：`__ZNK16BILNFileImporter17GetFileExtensionsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
000000000021426c	sub	sp, sp, #0x60
0000000000214270	stp	x22, x21, [sp, #0x30]
0000000000214274	stp	x20, x19, [sp, #0x40]
0000000000214278	stp	x29, x30, [sp, #0x50]
000000000021427c	add	x29, sp, #0x50
0000000000214280	mov	x19, x8
0000000000214284	adrp	x8, 1126 ; 0x67a000
0000000000214288	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000021428c	ldr	x8, [x8]
0000000000214290	str	x8, [sp, #0x28]
0000000000214294	adrp	x1, 1040 ; 0x624000
0000000000214298	add	x1, x1, #0x9ca ; literal pool for: "biln"
000000000021429c	add	x21, sp, #0x10
00000000002142a0	add	x0, sp, #0x10
00000000002142a4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002142a8	stp	xzr, xzr, [x19]
00000000002142ac	str	xzr, [x19, #0x10]
00000000002142b0	str	x19, [sp]
00000000002142b4	strb	wzr, [sp, #0x8]
00000000002142b8	mov	w0, #0x18
00000000002142bc	bl	0x5759bc ; symbol stub for: __Znwm
00000000002142c0	mov	x20, x0
00000000002142c4	stp	x0, x0, [x19]
00000000002142c8	add	x8, x0, #0x18
00000000002142cc	mov	x0, x19
00000000002142d0	str	x8, [x0, #0x10]!
00000000002142d4	add	x2, x21, #0x18
00000000002142d8	add	x1, sp, #0x10
00000000002142dc	mov	x3, x20
00000000002142e0	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
00000000002142e4	str	x0, [x19, #0x8]
00000000002142e8	ldrsb	w8, [sp, #0x27]
00000000002142ec	tbz	w8, #0x1f, 0x2142f8
00000000002142f0	ldr	x0, [sp, #0x10]
00000000002142f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002142f8	ldr	x8, [sp, #0x28]
00000000002142fc	adrp	x9, 1126 ; 0x67a000
0000000000214300	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000214304	ldr	x9, [x9]
0000000000214308	cmp	x9, x8
000000000021430c	b.ne	0x214324
0000000000214310	ldp	x29, x30, [sp, #0x50]
0000000000214314	ldp	x20, x19, [sp, #0x40]
0000000000214318	ldp	x22, x21, [sp, #0x30]
000000000021431c	add	sp, sp, #0x60
0000000000214320	ret
0000000000214324	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
0000000000214328	mov	x21, x0
000000000021432c	str	x20, [x19, #0x8]
0000000000214330	b	0x214338
0000000000214334	mov	x21, x0
0000000000214338	mov	x0, sp
000000000021433c	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000214340	ldrsb	w8, [sp, #0x27]
0000000000214344	tbz	w8, #0x1f, 0x214350
0000000000214348	ldr	x0, [sp, #0x10]
000000000021434c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000214350	mov	x0, x21
0000000000214354	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `BILNFileImporter::~BILNFileImporter()`

- **符号原名**：`__ZN16BILNFileImporterD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000214484	stp	x29, x30, [sp, #-0x10]!
0000000000214488	mov	x29, sp
000000000021448c	bl	__ZN12FileImporterD2Ev
0000000000214490	ldp	x29, x30, [sp], #0x10
0000000000214494	b	0x5759a4 ; symbol stub for: __ZdlPv
```

