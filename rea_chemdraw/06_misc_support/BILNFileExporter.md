# 类反汇编规范：`BILNFileExporter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `BILNFileExporter::GetMimeTypes() const` | 59 | Complex |
| `BILNFileExporter::GetFileExtensions() const` | 59 | Complex |
| `BILNFileExporter::Export(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, FileExporter::ExportOptions const&, std::__1::function<bool (FileExporter::ExportCallbackArgs const&)>)` | 69 | Complex |
| `BILNFileExporter::~BILNFileExporter()` | 1 | Trivial/Inline |
| `BILNFileExporter::~BILNFileExporter()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `BILNFileExporter::Export(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, FileExporter::ExportOptions const&, std::__1::function<bool (FileExporter::ExportCallbackArgs const&)>)`

- **符号原名**：`__ZN16BILNFileExporter6ExportERK11CdSelectionRNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEERKN12FileExporter13ExportOptionsENS3_8functionIFbRKNS9_18ExportCallbackArgsEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：69 行

```asm
000000000022fb20	sub	sp, sp, #0x90
000000000022fb24	stp	x22, x21, [sp, #0x60]
000000000022fb28	stp	x20, x19, [sp, #0x70]
000000000022fb2c	stp	x29, x30, [sp, #0x80]
000000000022fb30	add	x29, sp, #0x80
000000000022fb34	mov	x19, x2
000000000022fb38	mov	x20, x1
000000000022fb3c	add	x21, sp, #0x20
000000000022fb40	add	x0, sp, #0x20
000000000022fb44	bl	__ZN14SequenceWriterC1Ev
000000000022fb48	sub	x8, x29, #0x38
000000000022fb4c	add	x0, sp, #0x20
000000000022fb50	mov	x1, x20
000000000022fb54	bl	__ZN14SequenceWriter9WriteHELMERK11CdSelection
000000000022fb58	add	x0, x21, #0x20
000000000022fb5c	bl	__ZN5boost6detail12shared_countD2Ev
000000000022fb60	add	x8, sp, #0x8
000000000022fb64	stp	xzr, xzr, [sp, #0x10]
000000000022fb68	add	x8, x8, #0x8
000000000022fb6c	str	x8, [sp, #0x8]
000000000022fb70	add	x20, sp, #0x20
000000000022fb74	add	x8, sp, #0x20
000000000022fb78	add	x0, sp, #0x8
000000000022fb7c	sub	x1, x29, #0x38
000000000022fb80	bl	__ZN13BILNConverter13ConvertToBILNERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000022fb84	ldrb	w8, [sp, #0x37]
000000000022fb88	sxtb	w9, w8
000000000022fb8c	ldp	x10, x11, [sp, #0x20]
000000000022fb90	cmp	w9, #0x0
000000000022fb94	csel	x1, x10, x20, lt
000000000022fb98	csel	x2, x11, x8, lt
000000000022fb9c	mov	x0, x19
000000000022fba0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000022fba4	ldrsb	w8, [sp, #0x37]
000000000022fba8	tbz	w8, #0x1f, 0x22fbb4
000000000022fbac	ldr	x0, [sp, #0x20]
000000000022fbb0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000022fbb4	ldr	x1, [sp, #0x10]
000000000022fbb8	add	x0, sp, #0x8
000000000022fbbc	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4pairIN13BILNConverter10ConnectionENS_8optionalISA_EEEEEENS_19__map_value_compareIS7_SE_NS_4lessIS7_EELb1EEENS5_ISE_EEE7destroyEPNS_11__tree_nodeISE_PvEE
000000000022fbc0	ldursb	w8, [x29, #-0x21]
000000000022fbc4	tbz	w8, #0x1f, 0x22fbd0
000000000022fbc8	ldur	x0, [x29, #-0x38]
000000000022fbcc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000022fbd0	ldp	x29, x30, [sp, #0x80]
000000000022fbd4	ldp	x20, x19, [sp, #0x70]
000000000022fbd8	ldp	x22, x21, [sp, #0x60]
000000000022fbdc	add	sp, sp, #0x90
000000000022fbe0	ret
000000000022fbe4	mov	x19, x0
000000000022fbe8	ldrsb	w8, [sp, #0x37]
000000000022fbec	tbz	w8, #0x1f, 0x22fc00
000000000022fbf0	ldr	x0, [sp, #0x20]
000000000022fbf4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000022fbf8	b	0x22fc00
000000000022fbfc	mov	x19, x0
000000000022fc00	ldr	x1, [sp, #0x10]
000000000022fc04	add	x0, sp, #0x8
000000000022fc08	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4pairIN13BILNConverter10ConnectionENS_8optionalISA_EEEEEENS_19__map_value_compareIS7_SE_NS_4lessIS7_EELb1EEENS5_ISE_EEE7destroyEPNS_11__tree_nodeISE_PvEE
000000000022fc0c	ldursb	w8, [x29, #-0x21]
000000000022fc10	tbz	w8, #0x1f, 0x22fc2c
000000000022fc14	ldur	x0, [x29, #-0x38]
000000000022fc18	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000022fc1c	b	0x22fc2c
000000000022fc20	mov	x19, x0
000000000022fc24	add	x0, x21, #0x20
000000000022fc28	bl	__ZN5boost6detail12shared_countD2Ev
000000000022fc2c	mov	x0, x19
000000000022fc30	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `BILNFileExporter::GetMimeTypes() const`

- **符号原名**：`__ZNK16BILNFileExporter12GetMimeTypesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
000000000022f948	sub	sp, sp, #0x60
000000000022f94c	stp	x22, x21, [sp, #0x30]
000000000022f950	stp	x20, x19, [sp, #0x40]
000000000022f954	stp	x29, x30, [sp, #0x50]
000000000022f958	add	x29, sp, #0x50
000000000022f95c	mov	x19, x8
000000000022f960	adrp	x8, 1099 ; 0x67a000
000000000022f964	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000022f968	ldr	x8, [x8]
000000000022f96c	str	x8, [sp, #0x28]
000000000022f970	adrp	x1, 1001 ; 0x618000
000000000022f974	add	x1, x1, #0x691 ; literal pool for: "chemical/x-biln"
000000000022f978	add	x21, sp, #0x10
000000000022f97c	add	x0, sp, #0x10
000000000022f980	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000022f984	stp	xzr, xzr, [x19]
000000000022f988	str	xzr, [x19, #0x10]
000000000022f98c	str	x19, [sp]
000000000022f990	strb	wzr, [sp, #0x8]
000000000022f994	mov	w0, #0x18
000000000022f998	bl	0x5759bc ; symbol stub for: __Znwm
000000000022f99c	mov	x20, x0
000000000022f9a0	stp	x0, x0, [x19]
000000000022f9a4	add	x8, x0, #0x18
000000000022f9a8	mov	x0, x19
000000000022f9ac	str	x8, [x0, #0x10]!
000000000022f9b0	add	x2, x21, #0x18
000000000022f9b4	add	x1, sp, #0x10
000000000022f9b8	mov	x3, x20
000000000022f9bc	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
000000000022f9c0	str	x0, [x19, #0x8]
000000000022f9c4	ldrsb	w8, [sp, #0x27]
000000000022f9c8	tbz	w8, #0x1f, 0x22f9d4
000000000022f9cc	ldr	x0, [sp, #0x10]
000000000022f9d0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000022f9d4	ldr	x8, [sp, #0x28]
000000000022f9d8	adrp	x9, 1099 ; 0x67a000
000000000022f9dc	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000022f9e0	ldr	x9, [x9]
000000000022f9e4	cmp	x9, x8
000000000022f9e8	b.ne	0x22fa00
000000000022f9ec	ldp	x29, x30, [sp, #0x50]
000000000022f9f0	ldp	x20, x19, [sp, #0x40]
000000000022f9f4	ldp	x22, x21, [sp, #0x30]
000000000022f9f8	add	sp, sp, #0x60
000000000022f9fc	ret
000000000022fa00	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
000000000022fa04	mov	x21, x0
000000000022fa08	str	x20, [x19, #0x8]
000000000022fa0c	b	0x22fa14
000000000022fa10	mov	x21, x0
000000000022fa14	mov	x0, sp
000000000022fa18	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000022fa1c	ldrsb	w8, [sp, #0x27]
000000000022fa20	tbz	w8, #0x1f, 0x22fa2c
000000000022fa24	ldr	x0, [sp, #0x10]
000000000022fa28	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000022fa2c	mov	x0, x21
000000000022fa30	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `BILNFileExporter::GetFileExtensions() const`

- **符号原名**：`__ZNK16BILNFileExporter17GetFileExtensionsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
000000000022fa34	sub	sp, sp, #0x60
000000000022fa38	stp	x22, x21, [sp, #0x30]
000000000022fa3c	stp	x20, x19, [sp, #0x40]
000000000022fa40	stp	x29, x30, [sp, #0x50]
000000000022fa44	add	x29, sp, #0x50
000000000022fa48	mov	x19, x8
000000000022fa4c	adrp	x8, 1099 ; 0x67a000
000000000022fa50	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000022fa54	ldr	x8, [x8]
000000000022fa58	str	x8, [sp, #0x28]
000000000022fa5c	adrp	x1, 1013 ; 0x624000
000000000022fa60	add	x1, x1, #0x9ca ; literal pool for: "biln"
000000000022fa64	add	x21, sp, #0x10
000000000022fa68	add	x0, sp, #0x10
000000000022fa6c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000022fa70	stp	xzr, xzr, [x19]
000000000022fa74	str	xzr, [x19, #0x10]
000000000022fa78	str	x19, [sp]
000000000022fa7c	strb	wzr, [sp, #0x8]
000000000022fa80	mov	w0, #0x18
000000000022fa84	bl	0x5759bc ; symbol stub for: __Znwm
000000000022fa88	mov	x20, x0
000000000022fa8c	stp	x0, x0, [x19]
000000000022fa90	add	x8, x0, #0x18
000000000022fa94	mov	x0, x19
000000000022fa98	str	x8, [x0, #0x10]!
000000000022fa9c	add	x2, x21, #0x18
000000000022faa0	add	x1, sp, #0x10
000000000022faa4	mov	x3, x20
000000000022faa8	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
000000000022faac	str	x0, [x19, #0x8]
000000000022fab0	ldrsb	w8, [sp, #0x27]
000000000022fab4	tbz	w8, #0x1f, 0x22fac0
000000000022fab8	ldr	x0, [sp, #0x10]
000000000022fabc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000022fac0	ldr	x8, [sp, #0x28]
000000000022fac4	adrp	x9, 1099 ; 0x67a000
000000000022fac8	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000022facc	ldr	x9, [x9]
000000000022fad0	cmp	x9, x8
000000000022fad4	b.ne	0x22faec
000000000022fad8	ldp	x29, x30, [sp, #0x50]
000000000022fadc	ldp	x20, x19, [sp, #0x40]
000000000022fae0	ldp	x22, x21, [sp, #0x30]
000000000022fae4	add	sp, sp, #0x60
000000000022fae8	ret
000000000022faec	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
000000000022faf0	mov	x21, x0
000000000022faf4	str	x20, [x19, #0x8]
000000000022faf8	b	0x22fb00
000000000022fafc	mov	x21, x0
000000000022fb00	mov	x0, sp
000000000022fb04	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000022fb08	ldrsb	w8, [sp, #0x27]
000000000022fb0c	tbz	w8, #0x1f, 0x22fb18
000000000022fb10	ldr	x0, [sp, #0x10]
000000000022fb14	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000022fb18	mov	x0, x21
000000000022fb1c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

