# 类反汇编规范：`MDLMolFileExporter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLMolFileExporter::MDLMolFileExporter(MDLConnTabVersion)` | 8 | Medium |
| `MDLMolFileExporter::MDLMolFileExporter(MDLConnTabVersion)` | 8 | Medium |
| `MDLMolFileExporter::GetMimeTypes() const` | 87 | Complex |
| `MDLMolFileExporter::GetFileExtensions() const` | 59 | Complex |
| `MDLMolFileExporter::Export(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, FileExporter::ExportOptions const&, std::__1::function<bool (FileExporter::ExportCallbackArgs const&)>)` | 155 | Complex |
| `MDLMolFileExporter::~MDLMolFileExporter()` | 1 | Trivial/Inline |
| `MDLMolFileExporter::~MDLMolFileExporter()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLMolFileExporter::Export(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, FileExporter::ExportOptions const&, std::__1::function<bool (FileExporter::ExportCallbackArgs const&)>)`

- **符号原名**：`__ZN18MDLMolFileExporter6ExportERK11CdSelectionRNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEERKN12FileExporter13ExportOptionsENS3_8functionIFbRKNS9_18ExportCallbackArgsEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：155 行

```asm
0000000000482c4c	stp	x24, x23, [sp, #-0x40]!
0000000000482c50	stp	x22, x21, [sp, #0x10]
0000000000482c54	stp	x20, x19, [sp, #0x20]
0000000000482c58	stp	x29, x30, [sp, #0x30]
0000000000482c5c	add	x29, sp, #0x30
0000000000482c60	sub	sp, sp, #0x2e0
0000000000482c64	mov	x21, x3
0000000000482c68	mov	x20, x2
0000000000482c6c	mov	x23, x1
0000000000482c70	mov	x22, x0
0000000000482c74	ldrb	w8, [x3, #0x34]
0000000000482c78	cbz	w8, 0x482c9c
0000000000482c7c	mov	x8, sp
0000000000482c80	mov	x0, x23
0000000000482c84	bl	__ZN15MDLFileExporter25ExpandLabelsToNewDocumentERK11CdSelection
0000000000482c88	ldr	x19, [sp]
0000000000482c8c	mov	x0, x19
0000000000482c90	bl	__ZNK12DocumentBase10AllObjectsEv
0000000000482c94	mov	x23, x0
0000000000482c98	b	0x482ca0
0000000000482c9c	mov	x19, #0x0
0000000000482ca0	ldr	w8, [x22, #0x8]
0000000000482ca4	cmp	w8, #0x1
0000000000482ca8	b.ne	0x482cc8
0000000000482cac	mov	x0, x23
0000000000482cb0	bl	__ZNK11CdSelection11GetAnalyzerEv
0000000000482cb4	bl	0x575074 ; symbol stub for: __ZNK2cs19csFormulaProperties16GetNumHeavyAtomsEv
0000000000482cb8	adrp	x8, 275 ; 0x595000
0000000000482cbc	ldr	d1, [x8, #0xf30]
0000000000482cc0	fcmp	d0, d1
0000000000482cc4	b.gt	0x482d98
0000000000482cc8	sub	x0, x29, #0x50
0000000000482ccc	mov	x1, x23
0000000000482cd0	bl	__ZN26HydrogenBondFragmentMergerC1ERK11CdSelection
0000000000482cd4	mov	x0, x23
0000000000482cd8	bl	__ZNK11CdSelection20GetCDXDocumentObjectEv
0000000000482cdc	mov	x1, x0
0000000000482ce0	ldr	w2, [x21, #0x30]
0000000000482ce4	mov	x0, sp
0000000000482ce8	bl	0x573490 ; symbol stub for: __ZN10MDLMolFileC1EPK9CDXObject15MDLWriteESCMode
0000000000482cec	mov	x0, x23
0000000000482cf0	bl	__ZN12FileExporter8IsChiralERK11CdSelection
0000000000482cf4	mov	x1, x0
0000000000482cf8	mov	x0, sp
0000000000482cfc	bl	0x57346c ; symbol stub for: __ZN10MDLConnTab15SetActualChiralEb
0000000000482d00	ldr	w1, [x22, #0x8]
0000000000482d04	mov	x0, sp
0000000000482d08	bl	0x573478 ; symbol stub for: __ZN10MDLMolFile10SetVersionE17MDLConnTabVersion
0000000000482d0c	mov	x0, sp
0000000000482d10	mov	x1, x21
0000000000482d14	bl	0x573484 ; symbol stub for: __ZN10MDLMolFile7SetNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000482d18	sub	x21, x29, #0x48
0000000000482d1c	sub	x8, x29, #0x48
0000000000482d20	mov	x0, sp
0000000000482d24	mov	w1, #0x7f
0000000000482d28	bl	0x5749c0 ; symbol stub for: __ZNK10MDLMolFile3strEi
0000000000482d2c	ldurb	w8, [x29, #-0x31]
0000000000482d30	sxtb	w9, w8
0000000000482d34	ldp	x10, x11, [x29, #-0x48]
0000000000482d38	cmp	w9, #0x0
0000000000482d3c	csel	x1, x10, x21, lt
0000000000482d40	csel	x2, x11, x8, lt
0000000000482d44	mov	x0, x20
0000000000482d48	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000482d4c	ldursb	w8, [x29, #-0x31]
0000000000482d50	tbz	w8, #0x1f, 0x482d5c
0000000000482d54	ldur	x0, [x29, #-0x48]
0000000000482d58	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000482d5c	mov	x0, sp
0000000000482d60	bl	0x57349c ; symbol stub for: __ZN10MDLMolFileD1Ev
0000000000482d64	sub	x0, x29, #0x50
0000000000482d68	bl	__ZN26HydrogenBondFragmentMergerD1Ev
0000000000482d6c	cbz	x19, 0x482d80
0000000000482d70	ldr	x8, [x19]
0000000000482d74	ldr	x8, [x8, #0x8]
0000000000482d78	mov	x0, x19
0000000000482d7c	blr	x8
0000000000482d80	add	sp, sp, #0x2e0
0000000000482d84	ldp	x29, x30, [sp, #0x30]
0000000000482d88	ldp	x20, x19, [sp, #0x20]
0000000000482d8c	ldp	x22, x21, [sp, #0x10]
0000000000482d90	ldp	x24, x23, [sp], #0x40
0000000000482d94	ret
0000000000482d98	mov	w0, #0x30
0000000000482d9c	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000482da0	mov	x21, x0
0000000000482da4	adrp	x1, 434 ; 0x634000
0000000000482da8	add	x1, x1, #0xc70 ; literal pool for: "This file format can support at most 999 atoms and 999 bonds."
0000000000482dac	mov	x0, sp
0000000000482db0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000482db4	adrp	x1, 402 ; 0x614000
0000000000482db8	add	x1, x1, #0xcff ; literal pool for: ""
0000000000482dbc	sub	x0, x29, #0x48
0000000000482dc0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000482dc4	mov	w22, #0x1
0000000000482dc8	mov	x1, sp
0000000000482dcc	sub	x3, x29, #0x48
0000000000482dd0	mov	x0, x21
0000000000482dd4	mov	w2, #-0x1
0000000000482dd8	bl	__ZN11ffTextErrorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiS8_
0000000000482ddc	mov	w22, #0x0
0000000000482de0	adrp	x1, 551 ; 0x6a9000
0000000000482de4	add	x1, x1, #0x4e8
0000000000482de8	adrp	x2, 0 ; 0x482000
0000000000482dec	add	x2, x2, #0xeb8
0000000000482df0	mov	x0, x21
0000000000482df4	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000482df8	brk	#0x1
0000000000482dfc	mov	x20, x0
0000000000482e00	ldursb	w8, [x29, #-0x31]
0000000000482e04	tbz	w8, #0x1f, 0x482e10
0000000000482e08	ldur	x0, [x29, #-0x48]
0000000000482e0c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000482e10	ldrsb	w8, [sp, #0x17]
0000000000482e14	tbz	w8, #0x1f, 0x482e28
0000000000482e18	ldr	x0, [sp]
0000000000482e1c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000482e20	tbnz	w22, #0x0, 0x482e4c
0000000000482e24	b	0x482e9c
0000000000482e28	cbnz	w22, 0x482e4c
0000000000482e2c	b	0x482e9c
0000000000482e30	mov	x20, x0
0000000000482e34	ldrsb	w8, [sp, #0x17]
0000000000482e38	tbz	w8, #0x1f, 0x482e4c
0000000000482e3c	ldr	x0, [sp]
0000000000482e40	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000482e44	b	0x482e4c
0000000000482e48	mov	x20, x0
0000000000482e4c	mov	x0, x21
0000000000482e50	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000482e54	b	0x482e9c
0000000000482e58	mov	x20, x0
0000000000482e5c	ldursb	w8, [x29, #-0x31]
0000000000482e60	tbz	w8, #0x1f, 0x482e8c
0000000000482e64	ldur	x0, [x29, #-0x48]
0000000000482e68	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000482e6c	b	0x482e8c
0000000000482e70	b	0x482e88
0000000000482e74	b	0x482e78
0000000000482e78	mov	x20, x0
0000000000482e7c	b	0x482e9c
0000000000482e80	mov	x20, x0
0000000000482e84	b	0x482e94
0000000000482e88	mov	x20, x0
0000000000482e8c	mov	x0, sp
0000000000482e90	bl	0x57349c ; symbol stub for: __ZN10MDLMolFileD1Ev
0000000000482e94	sub	x0, x29, #0x50
0000000000482e98	bl	__ZN26HydrogenBondFragmentMergerD1Ev
0000000000482e9c	cbz	x19, 0x482eb0
0000000000482ea0	ldr	x8, [x19]
0000000000482ea4	ldr	x8, [x8, #0x8]
0000000000482ea8	mov	x0, x19
0000000000482eac	blr	x8
0000000000482eb0	mov	x0, x20
0000000000482eb4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MDLMolFileExporter::GetMimeTypes() const`

- **符号原名**：`__ZNK18MDLMolFileExporter12GetMimeTypesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：87 行

```asm
0000000000482a04	sub	sp, sp, #0x50
0000000000482a08	stp	x20, x19, [sp, #0x30]
0000000000482a0c	stp	x29, x30, [sp, #0x40]
0000000000482a10	add	x29, sp, #0x40
0000000000482a14	mov	x19, x8
0000000000482a18	adrp	x8, 504 ; 0x67a000
0000000000482a1c	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000482a20	ldr	x8, [x8]
0000000000482a24	stur	x8, [x29, #-0x18]
0000000000482a28	ldr	w8, [x0, #0x8]
0000000000482a2c	cmp	w8, #0x1
0000000000482a30	b.ne	0x482a88
0000000000482a34	adrp	x1, 406 ; 0x618000
0000000000482a38	add	x1, x1, #0x1f4 ; literal pool for: "chemical/x-mdl-molfile"
0000000000482a3c	add	x0, sp, #0x10
0000000000482a40	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000482a44	stp	xzr, xzr, [x19]
0000000000482a48	str	xzr, [x19, #0x10]
0000000000482a4c	str	x19, [sp]
0000000000482a50	strb	wzr, [sp, #0x8]
0000000000482a54	mov	w0, #0x18
0000000000482a58	bl	0x5759bc ; symbol stub for: __Znwm
0000000000482a5c	mov	x20, x0
0000000000482a60	stp	x0, x0, [x19]
0000000000482a64	add	x8, x0, #0x18
0000000000482a68	mov	x0, x19
0000000000482a6c	str	x8, [x0, #0x10]!
0000000000482a70	add	x8, sp, #0x10
0000000000482a74	add	x2, x8, #0x18
0000000000482a78	add	x1, sp, #0x10
0000000000482a7c	mov	x3, x20
0000000000482a80	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
0000000000482a84	b	0x482ad8
0000000000482a88	adrp	x1, 406 ; 0x618000
0000000000482a8c	add	x1, x1, #0x220 ; literal pool for: "chemical/x-mdl-molfile-v3000"
0000000000482a90	add	x0, sp, #0x10
0000000000482a94	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000482a98	stp	xzr, xzr, [x19]
0000000000482a9c	str	xzr, [x19, #0x10]
0000000000482aa0	str	x19, [sp]
0000000000482aa4	strb	wzr, [sp, #0x8]
0000000000482aa8	mov	w0, #0x18
0000000000482aac	bl	0x5759bc ; symbol stub for: __Znwm
0000000000482ab0	mov	x20, x0
0000000000482ab4	stp	x0, x0, [x19]
0000000000482ab8	add	x8, x0, #0x18
0000000000482abc	mov	x0, x19
0000000000482ac0	str	x8, [x0, #0x10]!
0000000000482ac4	add	x8, sp, #0x10
0000000000482ac8	add	x2, x8, #0x18
0000000000482acc	add	x1, sp, #0x10
0000000000482ad0	mov	x3, x20
0000000000482ad4	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
0000000000482ad8	str	x0, [x19, #0x8]
0000000000482adc	ldrsb	w8, [sp, #0x27]
0000000000482ae0	tbz	w8, #0x1f, 0x482aec
0000000000482ae4	ldr	x0, [sp, #0x10]
0000000000482ae8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000482aec	ldur	x8, [x29, #-0x18]
0000000000482af0	adrp	x9, 504 ; 0x67a000
0000000000482af4	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000482af8	ldr	x9, [x9]
0000000000482afc	cmp	x9, x8
0000000000482b00	b.ne	0x482b14
0000000000482b04	ldp	x29, x30, [sp, #0x40]
0000000000482b08	ldp	x20, x19, [sp, #0x30]
0000000000482b0c	add	sp, sp, #0x50
0000000000482b10	ret
0000000000482b14	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
0000000000482b18	b	0x482b24
0000000000482b1c	b	0x482b34
0000000000482b20	b	0x482b54
0000000000482b24	mov	x8, x20
0000000000482b28	mov	x20, x0
0000000000482b2c	str	x8, [x19, #0x8]
0000000000482b30	b	0x482b38
0000000000482b34	mov	x20, x0
0000000000482b38	mov	x0, sp
0000000000482b3c	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000482b40	ldrsb	w8, [sp, #0x27]
0000000000482b44	tbz	w8, #0x1f, 0x482b58
0000000000482b48	ldr	x0, [sp, #0x10]
0000000000482b4c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000482b50	b	0x482b58
0000000000482b54	mov	x20, x0
0000000000482b58	mov	x0, x20
0000000000482b5c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MDLMolFileExporter::GetFileExtensions() const`

- **符号原名**：`__ZNK18MDLMolFileExporter17GetFileExtensionsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
0000000000482b60	sub	sp, sp, #0x60
0000000000482b64	stp	x22, x21, [sp, #0x30]
0000000000482b68	stp	x20, x19, [sp, #0x40]
0000000000482b6c	stp	x29, x30, [sp, #0x50]
0000000000482b70	add	x29, sp, #0x50
0000000000482b74	mov	x19, x8
0000000000482b78	adrp	x8, 504 ; 0x67a000
0000000000482b7c	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000482b80	ldr	x8, [x8]
0000000000482b84	str	x8, [sp, #0x28]
0000000000482b88	adrp	x1, 406 ; 0x618000
0000000000482b8c	add	x1, x1, #0x6f3 ; literal pool for: "mol"
0000000000482b90	add	x21, sp, #0x10
0000000000482b94	add	x0, sp, #0x10
0000000000482b98	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000482b9c	stp	xzr, xzr, [x19]
0000000000482ba0	str	xzr, [x19, #0x10]
0000000000482ba4	str	x19, [sp]
0000000000482ba8	strb	wzr, [sp, #0x8]
0000000000482bac	mov	w0, #0x18
0000000000482bb0	bl	0x5759bc ; symbol stub for: __Znwm
0000000000482bb4	mov	x20, x0
0000000000482bb8	stp	x0, x0, [x19]
0000000000482bbc	add	x8, x0, #0x18
0000000000482bc0	mov	x0, x19
0000000000482bc4	str	x8, [x0, #0x10]!
0000000000482bc8	add	x2, x21, #0x18
0000000000482bcc	add	x1, sp, #0x10
0000000000482bd0	mov	x3, x20
0000000000482bd4	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
0000000000482bd8	str	x0, [x19, #0x8]
0000000000482bdc	ldrsb	w8, [sp, #0x27]
0000000000482be0	tbz	w8, #0x1f, 0x482bec
0000000000482be4	ldr	x0, [sp, #0x10]
0000000000482be8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000482bec	ldr	x8, [sp, #0x28]
0000000000482bf0	adrp	x9, 504 ; 0x67a000
0000000000482bf4	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000482bf8	ldr	x9, [x9]
0000000000482bfc	cmp	x9, x8
0000000000482c00	b.ne	0x482c18
0000000000482c04	ldp	x29, x30, [sp, #0x50]
0000000000482c08	ldp	x20, x19, [sp, #0x40]
0000000000482c0c	ldp	x22, x21, [sp, #0x30]
0000000000482c10	add	sp, sp, #0x60
0000000000482c14	ret
0000000000482c18	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
0000000000482c1c	mov	x21, x0
0000000000482c20	str	x20, [x19, #0x8]
0000000000482c24	b	0x482c2c
0000000000482c28	mov	x21, x0
0000000000482c2c	mov	x0, sp
0000000000482c30	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000482c34	ldrsb	w8, [sp, #0x27]
0000000000482c38	tbz	w8, #0x1f, 0x482c44
0000000000482c3c	ldr	x0, [sp, #0x10]
0000000000482c40	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000482c44	mov	x0, x21
0000000000482c48	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MDLMolFileExporter::MDLMolFileExporter(MDLConnTabVersion)`

- **符号原名**：`__ZN18MDLMolFileExporterC2E17MDLConnTabVersion`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
00000000004829c4	stp	x29, x30, [sp, #-0x10]!
00000000004829c8	mov	x29, sp
00000000004829cc	bl	__ZN15MDLFileExporterC2E17MDLConnTabVersion
00000000004829d0	adrp	x8, 551 ; 0x6a9000
00000000004829d4	add	x8, x8, #0x4c0
00000000004829d8	str	x8, [x0]
00000000004829dc	ldp	x29, x30, [sp], #0x10
00000000004829e0	ret
```

### `MDLMolFileExporter::MDLMolFileExporter(MDLConnTabVersion)`

- **符号原名**：`__ZN18MDLMolFileExporterC1E17MDLConnTabVersion`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
00000000004829e4	stp	x29, x30, [sp, #-0x10]!
00000000004829e8	mov	x29, sp
00000000004829ec	bl	__ZN15MDLFileExporterC2E17MDLConnTabVersion
00000000004829f0	adrp	x8, 551 ; 0x6a9000
00000000004829f4	add	x8, x8, #0x4c0
00000000004829f8	str	x8, [x0]
00000000004829fc	ldp	x29, x30, [sp], #0x10
0000000000482a00	ret
```

