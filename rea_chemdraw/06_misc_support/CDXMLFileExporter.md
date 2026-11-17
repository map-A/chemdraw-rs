# 类反汇编规范：`CDXMLFileExporter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXMLFileExporter::GetMimeTypes() const` | 82 | Complex |
| `CDXMLFileExporter::GetFileExtensions() const` | 59 | Complex |
| `CDXMLFileExporter::Export(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, FileExporter::ExportOptions const&, std::__1::function<bool (FileExporter::ExportCallbackArgs const&)>)` | 92 | Complex |
| `CDXMLFileExporter::~CDXMLFileExporter()` | 1 | Trivial/Inline |
| `CDXMLFileExporter::~CDXMLFileExporter()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXMLFileExporter::Export(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, FileExporter::ExportOptions const&, std::__1::function<bool (FileExporter::ExportCallbackArgs const&)>)`

- **符号原名**：`__ZN17CDXMLFileExporter6ExportERK11CdSelectionRNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEERKN12FileExporter13ExportOptionsENS3_8functionIFbRKNS9_18ExportCallbackArgsEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：92 行

```asm
00000000002b1c60	sub	sp, sp, #0x70
00000000002b1c64	stp	x22, x21, [sp, #0x40]
00000000002b1c68	stp	x20, x19, [sp, #0x50]
00000000002b1c6c	stp	x29, x30, [sp, #0x60]
00000000002b1c70	add	x29, sp, #0x60
00000000002b1c74	mov	x19, x2
00000000002b1c78	mov	x0, x1
00000000002b1c7c	stur	xzr, [x29, #-0x28]
00000000002b1c80	sub	x1, x29, #0x28
00000000002b1c84	mov	w2, #0x0
00000000002b1c88	bl	__Z8WriteCDXRK11CdSelectionRNSt3__110unique_ptrI11CDXDocumentNS2_14default_deleteIS4_EEEE12CDXWriteType
00000000002b1c8c	bl	__ZN14OSErrException10ThrowIfErrEs
00000000002b1c90	adrp	x1, 868 ; 0x615000
00000000002b1c94	add	x1, x1, #0x99a ; literal pool for: "<?xml version=\"1.0\" encoding=\"UTF-8\" ?>"
00000000002b1c98	mov	x0, x19
00000000002b1c9c	mov	w2, #0x27
00000000002b1ca0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002b1ca4	mov	x20, x0
00000000002b1ca8	add	x21, sp, #0x20
00000000002b1cac	add	x8, sp, #0x20
00000000002b1cb0	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000002b1cb4	ldrb	w8, [sp, #0x37]
00000000002b1cb8	sxtb	w9, w8
00000000002b1cbc	ldp	x10, x11, [sp, #0x20]
00000000002b1cc0	cmp	w9, #0x0
00000000002b1cc4	csel	x1, x10, x21, lt
00000000002b1cc8	csel	x2, x11, x8, lt
00000000002b1ccc	mov	x0, x20
00000000002b1cd0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002b1cd4	adrp	x1, 868 ; 0x615000
00000000002b1cd8	add	x1, x1, #0x9c2 ; literal pool for: "<!DOCTYPE CDXML SYSTEM \"https://static.chemistry.revvitycloud.com/cdxml/CDXML.dtd\" >"
00000000002b1cdc	mov	w2, #0x54
00000000002b1ce0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002b1ce4	mov	x20, x0
00000000002b1ce8	add	x21, sp, #0x8
00000000002b1cec	add	x8, sp, #0x8
00000000002b1cf0	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000002b1cf4	ldrb	w8, [sp, #0x1f]
00000000002b1cf8	sxtb	w9, w8
00000000002b1cfc	ldp	x10, x11, [sp, #0x8]
00000000002b1d00	cmp	w9, #0x0
00000000002b1d04	csel	x1, x10, x21, lt
00000000002b1d08	csel	x2, x11, x8, lt
00000000002b1d0c	mov	x0, x20
00000000002b1d10	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002b1d14	ldrsb	w8, [sp, #0x1f]
00000000002b1d18	tbz	w8, #0x1f, 0x2b1d24
00000000002b1d1c	ldr	x0, [sp, #0x8]
00000000002b1d20	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002b1d24	ldrsb	w8, [sp, #0x37]
00000000002b1d28	tbz	w8, #0x1f, 0x2b1d34
00000000002b1d2c	ldr	x0, [sp, #0x20]
00000000002b1d30	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002b1d34	str	x19, [sp, #0x20]
00000000002b1d38	ldur	x0, [x29, #-0x28]
00000000002b1d3c	add	x1, sp, #0x20
00000000002b1d40	bl	0x57529c ; symbol stub for: __ZNK9CDXObject8XMLWriteER11XMLDataSink
00000000002b1d44	ldur	x0, [x29, #-0x28]
00000000002b1d48	stur	xzr, [x29, #-0x28]
00000000002b1d4c	cbz	x0, 0x2b1d5c
00000000002b1d50	ldr	x8, [x0]
00000000002b1d54	ldr	x8, [x8, #0x48]
00000000002b1d58	blr	x8
00000000002b1d5c	ldp	x29, x30, [sp, #0x60]
00000000002b1d60	ldp	x20, x19, [sp, #0x50]
00000000002b1d64	ldp	x22, x21, [sp, #0x40]
00000000002b1d68	add	sp, sp, #0x70
00000000002b1d6c	ret
00000000002b1d70	b	0x2b1dac
00000000002b1d74	mov	x19, x0
00000000002b1d78	ldrsb	w8, [sp, #0x1f]
00000000002b1d7c	tbz	w8, #0x1f, 0x2b1d98
00000000002b1d80	ldr	x0, [sp, #0x8]
00000000002b1d84	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002b1d88	b	0x2b1d98
00000000002b1d8c	b	0x2b1d94
00000000002b1d90	b	0x2b1dac
00000000002b1d94	mov	x19, x0
00000000002b1d98	ldrsb	w8, [sp, #0x37]
00000000002b1d9c	tbz	w8, #0x1f, 0x2b1db0
00000000002b1da0	ldr	x0, [sp, #0x20]
00000000002b1da4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002b1da8	b	0x2b1db0
00000000002b1dac	mov	x19, x0
00000000002b1db0	ldur	x0, [x29, #-0x28]
00000000002b1db4	stur	xzr, [x29, #-0x28]
00000000002b1db8	cbz	x0, 0x2b1dc8
00000000002b1dbc	ldr	x8, [x0]
00000000002b1dc0	ldr	x8, [x8, #0x48]
00000000002b1dc4	blr	x8
00000000002b1dc8	mov	x0, x19
00000000002b1dcc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDXMLFileExporter::GetMimeTypes() const`

- **符号原名**：`__ZNK17CDXMLFileExporter12GetMimeTypesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：82 行

```asm
00000000002b1a2c	sub	sp, sp, #0x80
00000000002b1a30	stp	x22, x21, [sp, #0x50]
00000000002b1a34	stp	x20, x19, [sp, #0x60]
00000000002b1a38	stp	x29, x30, [sp, #0x70]
00000000002b1a3c	add	x29, sp, #0x70
00000000002b1a40	mov	x19, x8
00000000002b1a44	adrp	x8, 969 ; 0x67a000
00000000002b1a48	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000002b1a4c	ldr	x8, [x8]
00000000002b1a50	stur	x8, [x29, #-0x28]
00000000002b1a54	adrp	x1, 868 ; 0x615000
00000000002b1a58	add	x1, x1, #0xd3d ; literal pool for: "chemical/x-cdxml"
00000000002b1a5c	add	x20, sp, #0x18
00000000002b1a60	add	x0, sp, #0x18
00000000002b1a64	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002b1a68	add	x0, x20, #0x18
00000000002b1a6c	adrp	x1, 868 ; 0x615000
00000000002b1a70	add	x1, x1, #0x6c ; literal pool for: "text/xml"
00000000002b1a74	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002b1a78	stp	xzr, xzr, [x19]
00000000002b1a7c	str	xzr, [x19, #0x10]
00000000002b1a80	str	x19, [sp, #0x8]
00000000002b1a84	strb	wzr, [sp, #0x10]
00000000002b1a88	mov	w0, #0x30
00000000002b1a8c	bl	0x5759bc ; symbol stub for: __Znwm
00000000002b1a90	mov	x20, x0
00000000002b1a94	stp	x0, x0, [x19]
00000000002b1a98	add	x8, x0, #0x30
00000000002b1a9c	mov	x0, x19
00000000002b1aa0	str	x8, [x0, #0x10]!
00000000002b1aa4	add	x21, sp, #0x18
00000000002b1aa8	add	x2, x21, #0x30
00000000002b1aac	add	x1, sp, #0x18
00000000002b1ab0	mov	x3, x20
00000000002b1ab4	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
00000000002b1ab8	mov	x20, #0x0
00000000002b1abc	str	x0, [x19, #0x8]
00000000002b1ac0	add	x8, x21, x20
00000000002b1ac4	ldrsb	w9, [x8, #0x2f]
00000000002b1ac8	tbz	w9, #0x1f, 0x2b1ad4
00000000002b1acc	ldr	x0, [x8, #0x18]
00000000002b1ad0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002b1ad4	sub	x20, x20, #0x18
00000000002b1ad8	cmn	x20, #0x30
00000000002b1adc	b.ne	0x2b1ac0
00000000002b1ae0	ldur	x8, [x29, #-0x28]
00000000002b1ae4	adrp	x9, 969 ; 0x67a000
00000000002b1ae8	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000002b1aec	ldr	x9, [x9]
00000000002b1af0	cmp	x9, x8
00000000002b1af4	b.ne	0x2b1b0c
00000000002b1af8	ldp	x29, x30, [sp, #0x70]
00000000002b1afc	ldp	x20, x19, [sp, #0x60]
00000000002b1b00	ldp	x22, x21, [sp, #0x50]
00000000002b1b04	add	sp, sp, #0x80
00000000002b1b08	ret
00000000002b1b0c	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000002b1b10	mov	x8, x20
00000000002b1b14	mov	x20, x0
00000000002b1b18	str	x8, [x19, #0x8]
00000000002b1b1c	b	0x2b1b24
00000000002b1b20	mov	x20, x0
00000000002b1b24	add	x0, sp, #0x8
00000000002b1b28	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000002b1b2c	mov	x19, #0x0
00000000002b1b30	add	x21, sp, #0x18
00000000002b1b34	add	x8, x21, x19
00000000002b1b38	ldrsb	w9, [x8, #0x2f]
00000000002b1b3c	tbz	w9, #0x1f, 0x2b1b48
00000000002b1b40	ldr	x0, [x8, #0x18]
00000000002b1b44	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002b1b48	sub	x19, x19, #0x18
00000000002b1b4c	cmn	x19, #0x30
00000000002b1b50	b.ne	0x2b1b34
00000000002b1b54	b	0x2b1b6c
00000000002b1b58	mov	x20, x0
00000000002b1b5c	ldrsb	w8, [sp, #0x2f]
00000000002b1b60	tbz	w8, #0x1f, 0x2b1b6c
00000000002b1b64	ldr	x0, [sp, #0x18]
00000000002b1b68	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002b1b6c	mov	x0, x20
00000000002b1b70	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDXMLFileExporter::GetFileExtensions() const`

- **符号原名**：`__ZNK17CDXMLFileExporter17GetFileExtensionsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
00000000002b1b74	sub	sp, sp, #0x60
00000000002b1b78	stp	x22, x21, [sp, #0x30]
00000000002b1b7c	stp	x20, x19, [sp, #0x40]
00000000002b1b80	stp	x29, x30, [sp, #0x50]
00000000002b1b84	add	x29, sp, #0x50
00000000002b1b88	mov	x19, x8
00000000002b1b8c	adrp	x8, 969 ; 0x67a000
00000000002b1b90	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000002b1b94	ldr	x8, [x8]
00000000002b1b98	str	x8, [sp, #0x28]
00000000002b1b9c	adrp	x1, 871 ; 0x618000
00000000002b1ba0	add	x1, x1, #0x6bb ; literal pool for: "cdxml"
00000000002b1ba4	add	x21, sp, #0x10
00000000002b1ba8	add	x0, sp, #0x10
00000000002b1bac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002b1bb0	stp	xzr, xzr, [x19]
00000000002b1bb4	str	xzr, [x19, #0x10]
00000000002b1bb8	str	x19, [sp]
00000000002b1bbc	strb	wzr, [sp, #0x8]
00000000002b1bc0	mov	w0, #0x18
00000000002b1bc4	bl	0x5759bc ; symbol stub for: __Znwm
00000000002b1bc8	mov	x20, x0
00000000002b1bcc	stp	x0, x0, [x19]
00000000002b1bd0	add	x8, x0, #0x18
00000000002b1bd4	mov	x0, x19
00000000002b1bd8	str	x8, [x0, #0x10]!
00000000002b1bdc	add	x2, x21, #0x18
00000000002b1be0	add	x1, sp, #0x10
00000000002b1be4	mov	x3, x20
00000000002b1be8	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
00000000002b1bec	str	x0, [x19, #0x8]
00000000002b1bf0	ldrsb	w8, [sp, #0x27]
00000000002b1bf4	tbz	w8, #0x1f, 0x2b1c00
00000000002b1bf8	ldr	x0, [sp, #0x10]
00000000002b1bfc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002b1c00	ldr	x8, [sp, #0x28]
00000000002b1c04	adrp	x9, 969 ; 0x67a000
00000000002b1c08	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000002b1c0c	ldr	x9, [x9]
00000000002b1c10	cmp	x9, x8
00000000002b1c14	b.ne	0x2b1c2c
00000000002b1c18	ldp	x29, x30, [sp, #0x50]
00000000002b1c1c	ldp	x20, x19, [sp, #0x40]
00000000002b1c20	ldp	x22, x21, [sp, #0x30]
00000000002b1c24	add	sp, sp, #0x60
00000000002b1c28	ret
00000000002b1c2c	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000002b1c30	mov	x21, x0
00000000002b1c34	str	x20, [x19, #0x8]
00000000002b1c38	b	0x2b1c40
00000000002b1c3c	mov	x21, x0
00000000002b1c40	mov	x0, sp
00000000002b1c44	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000002b1c48	ldrsb	w8, [sp, #0x27]
00000000002b1c4c	tbz	w8, #0x1f, 0x2b1c58
00000000002b1c50	ldr	x0, [sp, #0x10]
00000000002b1c54	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002b1c58	mov	x0, x21
00000000002b1c5c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

