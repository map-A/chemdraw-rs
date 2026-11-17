# 类反汇编规范：`FASTAFileExporter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `FASTAFileExporter::GetMimeTypes() const` | 59 | Complex |
| `FASTAFileExporter::GetFileExtensions() const` | 59 | Complex |
| `FASTAFileExporter::Export(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, FileExporter::ExportOptions const&, std::__1::function<bool (FileExporter::ExportCallbackArgs const&)>)` | 31 | Medium |
| `FASTAFileExporter::GetFASTAFromSelection(CdSelection const&)` | 53 | Complex |
| `FASTAFileExporter::~FASTAFileExporter()` | 1 | Trivial/Inline |
| `FASTAFileExporter::~FASTAFileExporter()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `FASTAFileExporter::GetMimeTypes() const`

- **符号原名**：`__ZNK17FASTAFileExporter12GetMimeTypesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
00000000004839f0	sub	sp, sp, #0x60
00000000004839f4	stp	x22, x21, [sp, #0x30]
00000000004839f8	stp	x20, x19, [sp, #0x40]
00000000004839fc	stp	x29, x30, [sp, #0x50]
0000000000483a00	add	x29, sp, #0x50
0000000000483a04	mov	x19, x8
0000000000483a08	adrp	x8, 503 ; 0x67a000
0000000000483a0c	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000483a10	ldr	x8, [x8]
0000000000483a14	str	x8, [sp, #0x28]
0000000000483a18	adrp	x1, 405 ; 0x618000
0000000000483a1c	add	x1, x1, #0x570 ; literal pool for: "chemical/x-fasta"
0000000000483a20	add	x21, sp, #0x10
0000000000483a24	add	x0, sp, #0x10
0000000000483a28	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000483a2c	stp	xzr, xzr, [x19]
0000000000483a30	str	xzr, [x19, #0x10]
0000000000483a34	str	x19, [sp]
0000000000483a38	strb	wzr, [sp, #0x8]
0000000000483a3c	mov	w0, #0x18
0000000000483a40	bl	0x5759bc ; symbol stub for: __Znwm
0000000000483a44	mov	x20, x0
0000000000483a48	stp	x0, x0, [x19]
0000000000483a4c	add	x8, x0, #0x18
0000000000483a50	mov	x0, x19
0000000000483a54	str	x8, [x0, #0x10]!
0000000000483a58	add	x2, x21, #0x18
0000000000483a5c	add	x1, sp, #0x10
0000000000483a60	mov	x3, x20
0000000000483a64	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
0000000000483a68	str	x0, [x19, #0x8]
0000000000483a6c	ldrsb	w8, [sp, #0x27]
0000000000483a70	tbz	w8, #0x1f, 0x483a7c
0000000000483a74	ldr	x0, [sp, #0x10]
0000000000483a78	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000483a7c	ldr	x8, [sp, #0x28]
0000000000483a80	adrp	x9, 503 ; 0x67a000
0000000000483a84	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000483a88	ldr	x9, [x9]
0000000000483a8c	cmp	x9, x8
0000000000483a90	b.ne	0x483aa8
0000000000483a94	ldp	x29, x30, [sp, #0x50]
0000000000483a98	ldp	x20, x19, [sp, #0x40]
0000000000483a9c	ldp	x22, x21, [sp, #0x30]
0000000000483aa0	add	sp, sp, #0x60
0000000000483aa4	ret
0000000000483aa8	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
0000000000483aac	mov	x21, x0
0000000000483ab0	str	x20, [x19, #0x8]
0000000000483ab4	b	0x483abc
0000000000483ab8	mov	x21, x0
0000000000483abc	mov	x0, sp
0000000000483ac0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000483ac4	ldrsb	w8, [sp, #0x27]
0000000000483ac8	tbz	w8, #0x1f, 0x483ad4
0000000000483acc	ldr	x0, [sp, #0x10]
0000000000483ad0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000483ad4	mov	x0, x21
0000000000483ad8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FASTAFileExporter::GetFileExtensions() const`

- **符号原名**：`__ZNK17FASTAFileExporter17GetFileExtensionsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
0000000000483adc	sub	sp, sp, #0x60
0000000000483ae0	stp	x22, x21, [sp, #0x30]
0000000000483ae4	stp	x20, x19, [sp, #0x40]
0000000000483ae8	stp	x29, x30, [sp, #0x50]
0000000000483aec	add	x29, sp, #0x50
0000000000483af0	mov	x19, x8
0000000000483af4	adrp	x8, 503 ; 0x67a000
0000000000483af8	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000483afc	ldr	x8, [x8]
0000000000483b00	str	x8, [sp, #0x28]
0000000000483b04	adrp	x1, 433 ; 0x634000
0000000000483b08	add	x1, x1, #0xcae ; literal pool for: "fasta"
0000000000483b0c	add	x21, sp, #0x10
0000000000483b10	add	x0, sp, #0x10
0000000000483b14	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000483b18	stp	xzr, xzr, [x19]
0000000000483b1c	str	xzr, [x19, #0x10]
0000000000483b20	str	x19, [sp]
0000000000483b24	strb	wzr, [sp, #0x8]
0000000000483b28	mov	w0, #0x18
0000000000483b2c	bl	0x5759bc ; symbol stub for: __Znwm
0000000000483b30	mov	x20, x0
0000000000483b34	stp	x0, x0, [x19]
0000000000483b38	add	x8, x0, #0x18
0000000000483b3c	mov	x0, x19
0000000000483b40	str	x8, [x0, #0x10]!
0000000000483b44	add	x2, x21, #0x18
0000000000483b48	add	x1, sp, #0x10
0000000000483b4c	mov	x3, x20
0000000000483b50	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
0000000000483b54	str	x0, [x19, #0x8]
0000000000483b58	ldrsb	w8, [sp, #0x27]
0000000000483b5c	tbz	w8, #0x1f, 0x483b68
0000000000483b60	ldr	x0, [sp, #0x10]
0000000000483b64	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000483b68	ldr	x8, [sp, #0x28]
0000000000483b6c	adrp	x9, 503 ; 0x67a000
0000000000483b70	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000483b74	ldr	x9, [x9]
0000000000483b78	cmp	x9, x8
0000000000483b7c	b.ne	0x483b94
0000000000483b80	ldp	x29, x30, [sp, #0x50]
0000000000483b84	ldp	x20, x19, [sp, #0x40]
0000000000483b88	ldp	x22, x21, [sp, #0x30]
0000000000483b8c	add	sp, sp, #0x60
0000000000483b90	ret
0000000000483b94	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
0000000000483b98	mov	x21, x0
0000000000483b9c	str	x20, [x19, #0x8]
0000000000483ba0	b	0x483ba8
0000000000483ba4	mov	x21, x0
0000000000483ba8	mov	x0, sp
0000000000483bac	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000483bb0	ldrsb	w8, [sp, #0x27]
0000000000483bb4	tbz	w8, #0x1f, 0x483bc0
0000000000483bb8	ldr	x0, [sp, #0x10]
0000000000483bbc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000483bc0	mov	x0, x21
0000000000483bc4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FASTAFileExporter::GetFASTAFromSelection(CdSelection const&)`

- **符号原名**：`__ZN17FASTAFileExporter21GetFASTAFromSelectionERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：53 行

```asm
0000000000483c44	sub	sp, sp, #0x60
0000000000483c48	stp	x22, x21, [sp, #0x30]
0000000000483c4c	stp	x20, x19, [sp, #0x40]
0000000000483c50	stp	x29, x30, [sp, #0x50]
0000000000483c54	add	x29, sp, #0x50
0000000000483c58	mov	x20, x1
0000000000483c5c	mov	x19, x8
0000000000483c60	add	x0, sp, #0x8
0000000000483c64	bl	__ZN14SequenceWriterC1Ev
0000000000483c68	add	x0, sp, #0x8
0000000000483c6c	mov	x8, x19
0000000000483c70	mov	x1, x20
0000000000483c74	bl	__ZN14SequenceWriter10WriteFASTAERK11CdSelection
0000000000483c78	add	x0, sp, #0x8
0000000000483c7c	bl	__ZNK14SequenceWriter51IsSinglePeptideOrRNASequenceWithoutCrossConnectionsEv
0000000000483c80	tbz	w0, #0x0, 0x483ca4
0000000000483c84	add	x8, sp, #0x8
0000000000483c88	add	x0, x8, #0x20
0000000000483c8c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000483c90	ldp	x29, x30, [sp, #0x50]
0000000000483c94	ldp	x20, x19, [sp, #0x40]
0000000000483c98	ldp	x22, x21, [sp, #0x30]
0000000000483c9c	add	sp, sp, #0x60
0000000000483ca0	ret
0000000000483ca4	mov	w0, #0x10
0000000000483ca8	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000483cac	mov	x21, x0
0000000000483cb0	adrp	x1, 433 ; 0x634000
0000000000483cb4	add	x1, x1, #0xcb4 ; literal pool for: "Select a single peptide, DNA or RNA sequence to copy as FASTA"
0000000000483cb8	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000483cbc	adrp	x1, 503 ; 0x67a000
0000000000483cc0	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
0000000000483cc4	adrp	x2, 503 ; 0x67a000
0000000000483cc8	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000483ccc	mov	x0, x21
0000000000483cd0	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000483cd4	brk	#0x1
0000000000483cd8	mov	x20, x0
0000000000483cdc	mov	x0, x21
0000000000483ce0	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000483ce4	b	0x483cf4
0000000000483ce8	mov	x20, x0
0000000000483cec	b	0x483d04
0000000000483cf0	mov	x20, x0
0000000000483cf4	ldrsb	w8, [x19, #0x17]
0000000000483cf8	tbz	w8, #0x1f, 0x483d04
0000000000483cfc	ldr	x0, [x19]
0000000000483d00	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000483d04	add	x8, sp, #0x8
0000000000483d08	add	x0, x8, #0x20
0000000000483d0c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000483d10	mov	x0, x20
0000000000483d14	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FASTAFileExporter::Export(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, FileExporter::ExportOptions const&, std::__1::function<bool (FileExporter::ExportCallbackArgs const&)>)`

- **符号原名**：`__ZN17FASTAFileExporter6ExportERK11CdSelectionRNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEERKN12FileExporter13ExportOptionsENS3_8functionIFbRKNS9_18ExportCallbackArgsEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：31 行

```asm
0000000000483bc8	sub	sp, sp, #0x40
0000000000483bcc	stp	x20, x19, [sp, #0x20]
0000000000483bd0	stp	x29, x30, [sp, #0x30]
0000000000483bd4	add	x29, sp, #0x30
0000000000483bd8	mov	x19, x2
0000000000483bdc	add	x20, sp, #0x8
0000000000483be0	add	x8, sp, #0x8
0000000000483be4	bl	__ZN17FASTAFileExporter21GetFASTAFromSelectionERK11CdSelection
0000000000483be8	ldrb	w8, [sp, #0x1f]
0000000000483bec	sxtb	w9, w8
0000000000483bf0	ldp	x10, x11, [sp, #0x8]
0000000000483bf4	cmp	w9, #0x0
0000000000483bf8	csel	x1, x10, x20, lt
0000000000483bfc	csel	x2, x11, x8, lt
0000000000483c00	mov	x0, x19
0000000000483c04	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000483c08	ldrsb	w8, [sp, #0x1f]
0000000000483c0c	tbz	w8, #0x1f, 0x483c18
0000000000483c10	ldr	x0, [sp, #0x8]
0000000000483c14	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000483c18	ldp	x29, x30, [sp, #0x30]
0000000000483c1c	ldp	x20, x19, [sp, #0x20]
0000000000483c20	add	sp, sp, #0x40
0000000000483c24	ret
0000000000483c28	mov	x19, x0
0000000000483c2c	ldrsb	w8, [sp, #0x1f]
0000000000483c30	tbz	w8, #0x1f, 0x483c3c
0000000000483c34	ldr	x0, [sp, #0x8]
0000000000483c38	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000483c3c	mov	x0, x19
0000000000483c40	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

