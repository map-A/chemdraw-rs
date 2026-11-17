# 类反汇编规范：`CDXFileExporter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXFileExporter::GetMimeTypes() const` | 59 | Complex |
| `CDXFileExporter::GetFileExtensions() const` | 59 | Complex |
| `CDXFileExporter::Export(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, FileExporter::ExportOptions const&, std::__1::function<bool (FileExporter::ExportCallbackArgs const&)>)` | 38 | Complex |
| `CDXFileExporter::~CDXFileExporter()` | 1 | Trivial/Inline |
| `CDXFileExporter::~CDXFileExporter()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXFileExporter::GetMimeTypes() const`

- **符号原名**：`__ZNK15CDXFileExporter12GetMimeTypesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
000000000013dbc4	sub	sp, sp, #0x60
000000000013dbc8	stp	x22, x21, [sp, #0x30]
000000000013dbcc	stp	x20, x19, [sp, #0x40]
000000000013dbd0	stp	x29, x30, [sp, #0x50]
000000000013dbd4	add	x29, sp, #0x50
000000000013dbd8	mov	x19, x8
000000000013dbdc	adrp	x8, 1341 ; 0x67a000
000000000013dbe0	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000013dbe4	ldr	x8, [x8]
000000000013dbe8	str	x8, [sp, #0x28]
000000000013dbec	adrp	x1, 1243 ; 0x618000
000000000013dbf0	add	x1, x1, #0x1b6 ; literal pool for: "chemical/x-cdx"
000000000013dbf4	add	x21, sp, #0x10
000000000013dbf8	add	x0, sp, #0x10
000000000013dbfc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000013dc00	stp	xzr, xzr, [x19]
000000000013dc04	str	xzr, [x19, #0x10]
000000000013dc08	str	x19, [sp]
000000000013dc0c	strb	wzr, [sp, #0x8]
000000000013dc10	mov	w0, #0x18
000000000013dc14	bl	0x5759bc ; symbol stub for: __Znwm
000000000013dc18	mov	x20, x0
000000000013dc1c	stp	x0, x0, [x19]
000000000013dc20	add	x8, x0, #0x18
000000000013dc24	mov	x0, x19
000000000013dc28	str	x8, [x0, #0x10]!
000000000013dc2c	add	x2, x21, #0x18
000000000013dc30	add	x1, sp, #0x10
000000000013dc34	mov	x3, x20
000000000013dc38	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
000000000013dc3c	str	x0, [x19, #0x8]
000000000013dc40	ldrsb	w8, [sp, #0x27]
000000000013dc44	tbz	w8, #0x1f, 0x13dc50
000000000013dc48	ldr	x0, [sp, #0x10]
000000000013dc4c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000013dc50	ldr	x8, [sp, #0x28]
000000000013dc54	adrp	x9, 1341 ; 0x67a000
000000000013dc58	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000013dc5c	ldr	x9, [x9]
000000000013dc60	cmp	x9, x8
000000000013dc64	b.ne	0x13dc7c
000000000013dc68	ldp	x29, x30, [sp, #0x50]
000000000013dc6c	ldp	x20, x19, [sp, #0x40]
000000000013dc70	ldp	x22, x21, [sp, #0x30]
000000000013dc74	add	sp, sp, #0x60
000000000013dc78	ret
000000000013dc7c	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
000000000013dc80	mov	x21, x0
000000000013dc84	str	x20, [x19, #0x8]
000000000013dc88	b	0x13dc90
000000000013dc8c	mov	x21, x0
000000000013dc90	mov	x0, sp
000000000013dc94	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000013dc98	ldrsb	w8, [sp, #0x27]
000000000013dc9c	tbz	w8, #0x1f, 0x13dca8
000000000013dca0	ldr	x0, [sp, #0x10]
000000000013dca4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000013dca8	mov	x0, x21
000000000013dcac	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDXFileExporter::GetFileExtensions() const`

- **符号原名**：`__ZNK15CDXFileExporter17GetFileExtensionsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
000000000013dcb0	sub	sp, sp, #0x60
000000000013dcb4	stp	x22, x21, [sp, #0x30]
000000000013dcb8	stp	x20, x19, [sp, #0x40]
000000000013dcbc	stp	x29, x30, [sp, #0x50]
000000000013dcc0	add	x29, sp, #0x50
000000000013dcc4	mov	x19, x8
000000000013dcc8	adrp	x8, 1341 ; 0x67a000
000000000013dccc	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000013dcd0	ldr	x8, [x8]
000000000013dcd4	str	x8, [sp, #0x28]
000000000013dcd8	adrp	x1, 1243 ; 0x618000
000000000013dcdc	add	x1, x1, #0x6b7 ; literal pool for: "cdx"
000000000013dce0	add	x21, sp, #0x10
000000000013dce4	add	x0, sp, #0x10
000000000013dce8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000013dcec	stp	xzr, xzr, [x19]
000000000013dcf0	str	xzr, [x19, #0x10]
000000000013dcf4	str	x19, [sp]
000000000013dcf8	strb	wzr, [sp, #0x8]
000000000013dcfc	mov	w0, #0x18
000000000013dd00	bl	0x5759bc ; symbol stub for: __Znwm
000000000013dd04	mov	x20, x0
000000000013dd08	stp	x0, x0, [x19]
000000000013dd0c	add	x8, x0, #0x18
000000000013dd10	mov	x0, x19
000000000013dd14	str	x8, [x0, #0x10]!
000000000013dd18	add	x2, x21, #0x18
000000000013dd1c	add	x1, sp, #0x10
000000000013dd20	mov	x3, x20
000000000013dd24	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
000000000013dd28	str	x0, [x19, #0x8]
000000000013dd2c	ldrsb	w8, [sp, #0x27]
000000000013dd30	tbz	w8, #0x1f, 0x13dd3c
000000000013dd34	ldr	x0, [sp, #0x10]
000000000013dd38	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000013dd3c	ldr	x8, [sp, #0x28]
000000000013dd40	adrp	x9, 1341 ; 0x67a000
000000000013dd44	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000013dd48	ldr	x9, [x9]
000000000013dd4c	cmp	x9, x8
000000000013dd50	b.ne	0x13dd68
000000000013dd54	ldp	x29, x30, [sp, #0x50]
000000000013dd58	ldp	x20, x19, [sp, #0x40]
000000000013dd5c	ldp	x22, x21, [sp, #0x30]
000000000013dd60	add	sp, sp, #0x60
000000000013dd64	ret
000000000013dd68	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
000000000013dd6c	mov	x21, x0
000000000013dd70	str	x20, [x19, #0x8]
000000000013dd74	b	0x13dd7c
000000000013dd78	mov	x21, x0
000000000013dd7c	mov	x0, sp
000000000013dd80	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000013dd84	ldrsb	w8, [sp, #0x27]
000000000013dd88	tbz	w8, #0x1f, 0x13dd94
000000000013dd8c	ldr	x0, [sp, #0x10]
000000000013dd90	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000013dd94	mov	x0, x21
000000000013dd98	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDXFileExporter::Export(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, FileExporter::ExportOptions const&, std::__1::function<bool (FileExporter::ExportCallbackArgs const&)>)`

- **符号原名**：`__ZN15CDXFileExporter6ExportERK11CdSelectionRNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEERKN12FileExporter13ExportOptionsENS3_8functionIFbRKNS9_18ExportCallbackArgsEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：38 行

```asm
000000000013dd9c	sub	sp, sp, #0x40
000000000013dda0	stp	x20, x19, [sp, #0x20]
000000000013dda4	stp	x29, x30, [sp, #0x30]
000000000013dda8	add	x29, sp, #0x30
000000000013ddac	mov	x19, x2
000000000013ddb0	mov	x0, x1
000000000013ddb4	str	xzr, [sp, #0x18]
000000000013ddb8	add	x1, sp, #0x18
000000000013ddbc	mov	w2, #0x0
000000000013ddc0	bl	__Z8WriteCDXRK11CdSelectionRNSt3__110unique_ptrI11CDXDocumentNS2_14default_deleteIS4_EEEE12CDXWriteType
000000000013ddc4	bl	__ZN14OSErrException10ThrowIfErrEs
000000000013ddc8	adrp	x8, 1341 ; 0x67a000
000000000013ddcc	ldr	x8, [x8, #0xa00] ; literal pool symbol address: __ZTV10CDXostream
000000000013ddd0	add	x8, x8, #0x10
000000000013ddd4	stp	x8, x19, [sp, #0x8]
000000000013ddd8	ldr	x0, [sp, #0x18]
000000000013dddc	add	x1, sp, #0x8
000000000013dde0	bl	0x57331c ; symbol stub for: __Z20CDXWriteDocToStoragePK11CDXDocumentR11CDXDataSink
000000000013dde4	ldr	x0, [sp, #0x18]
000000000013dde8	str	xzr, [sp, #0x18]
000000000013ddec	cbz	x0, 0x13ddfc
000000000013ddf0	ldr	x8, [x0]
000000000013ddf4	ldr	x8, [x8, #0x48]
000000000013ddf8	blr	x8
000000000013ddfc	ldp	x29, x30, [sp, #0x30]
000000000013de00	ldp	x20, x19, [sp, #0x20]
000000000013de04	add	sp, sp, #0x40
000000000013de08	ret
000000000013de0c	b	0x13de10
000000000013de10	mov	x19, x0
000000000013de14	ldr	x0, [sp, #0x18]
000000000013de18	str	xzr, [sp, #0x18]
000000000013de1c	cbz	x0, 0x13de2c
000000000013de20	ldr	x8, [x0]
000000000013de24	ldr	x8, [x8, #0x48]
000000000013de28	blr	x8
000000000013de2c	mov	x0, x19
000000000013de30	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

