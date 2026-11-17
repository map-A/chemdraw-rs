# 类反汇编规范：`MDLSketchFileExporter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLSketchFileExporter::MDLSketchFileExporter(MDLSketchFormat)` | 5 | Medium |
| `MDLSketchFileExporter::MDLSketchFileExporter(MDLSketchFormat)` | 5 | Medium |
| `MDLSketchFileExporter::GetMimeTypes() const` | 87 | Complex |
| `MDLSketchFileExporter::GetFileExtensions() const` | 87 | Complex |
| `MDLSketchFileExporter::Export(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, FileExporter::ExportOptions const&, std::__1::function<bool (FileExporter::ExportCallbackArgs const&)>)` | 92 | Complex |
| `MDLSketchFileExporter::~MDLSketchFileExporter()` | 1 | Trivial/Inline |
| `MDLSketchFileExporter::~MDLSketchFileExporter()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLSketchFileExporter::Export(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, FileExporter::ExportOptions const&, std::__1::function<bool (FileExporter::ExportCallbackArgs const&)>)`

- **符号原名**：`__ZN21MDLSketchFileExporter6ExportERK11CdSelectionRNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEERKN12FileExporter13ExportOptionsENS3_8functionIFbRKNS9_18ExportCallbackArgsEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：92 行

```asm
000000000036ce08	sub	sp, sp, #0xa0
000000000036ce0c	stp	x24, x23, [sp, #0x60]
000000000036ce10	stp	x22, x21, [sp, #0x70]
000000000036ce14	stp	x20, x19, [sp, #0x80]
000000000036ce18	stp	x29, x30, [sp, #0x90]
000000000036ce1c	add	x29, sp, #0x90
000000000036ce20	mov	x23, x3
000000000036ce24	mov	x19, x2
000000000036ce28	mov	x21, x1
000000000036ce2c	mov	x20, x0
000000000036ce30	mov	w0, #0x7
000000000036ce34	bl	__Z18IsFeatureAvailable7Feature
000000000036ce38	tbz	w0, #0x0, 0x36cef8
000000000036ce3c	sub	x0, x29, #0x38
000000000036ce40	mov	x1, x21
000000000036ce44	bl	__ZN26HydrogenBondFragmentMergerC1ERK11CdSelection
000000000036ce48	mov	x0, x21
000000000036ce4c	bl	__ZN12FileExporter8IsChiralERK11CdSelection
000000000036ce50	mov	x22, x0
000000000036ce54	ldr	w24, [x23, #0x30]
000000000036ce58	adrp	x0, 706 ; 0x62e000
000000000036ce5c	add	x0, x0, #0x336 ; literal pool for: "useESCWhenSavingToSKCFileFormat"
000000000036ce60	bl	__Z11GetPrefBoolPKc
000000000036ce64	mov	x23, x0
000000000036ce68	mov	x0, x21
000000000036ce6c	bl	__ZNK11CdSelection20GetCDXDocumentObjectEv
000000000036ce70	mov	x1, x0
000000000036ce74	tst	w23, w22
000000000036ce78	mov	w8, #0x2
000000000036ce7c	csel	w2, w24, w8, ne
000000000036ce80	add	x0, sp, #0x20
000000000036ce84	mov	x3, x22
000000000036ce88	bl	0x573910 ; symbol stub for: __ZN13MDLSketchFileC1EPK9CDXObject15MDLWriteESCModeb
000000000036ce8c	ldr	w1, [x20, #0x8]
000000000036ce90	add	x20, sp, #0x8
000000000036ce94	add	x8, sp, #0x8
000000000036ce98	add	x0, sp, #0x20
000000000036ce9c	bl	0x574bc4 ; symbol stub for: __ZNK13MDLSketchFile3strE15MDLSketchFormat
000000000036cea0	ldrb	w8, [sp, #0x1f]
000000000036cea4	sxtb	w9, w8
000000000036cea8	ldp	x10, x11, [sp, #0x8]
000000000036ceac	cmp	w9, #0x0
000000000036ceb0	csel	x1, x10, x20, lt
000000000036ceb4	csel	x2, x11, x8, lt
000000000036ceb8	mov	x0, x19
000000000036cebc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000036cec0	ldrsb	w8, [sp, #0x1f]
000000000036cec4	tbz	w8, #0x1f, 0x36ced0
000000000036cec8	ldr	x0, [sp, #0x8]
000000000036cecc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000036ced0	add	x0, sp, #0x20
000000000036ced4	bl	0x573790 ; symbol stub for: __ZN12MDLSketchObjD2Ev
000000000036ced8	sub	x0, x29, #0x38
000000000036cedc	bl	__ZN26HydrogenBondFragmentMergerD1Ev
000000000036cee0	ldp	x29, x30, [sp, #0x90]
000000000036cee4	ldp	x20, x19, [sp, #0x80]
000000000036cee8	ldp	x22, x21, [sp, #0x70]
000000000036ceec	ldp	x24, x23, [sp, #0x60]
000000000036cef0	add	sp, sp, #0xa0
000000000036cef4	ret
000000000036cef8	mov	w0, #0x28
000000000036cefc	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000036cf00	mov	x20, x0
000000000036cf04	mov	w1, #0x3c0
000000000036cf08	bl	__ZN14OSErrExceptionC1Es
000000000036cf0c	adrp	x1, 783 ; 0x67b000
000000000036cf10	add	x1, x1, #0x480
000000000036cf14	adrp	x2, -871 ; 0x5000
000000000036cf18	add	x2, x2, #0x68c
000000000036cf1c	mov	x0, x20
000000000036cf20	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000036cf24	mov	x19, x0
000000000036cf28	mov	x0, x20
000000000036cf2c	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
000000000036cf30	b	0x36cf70
000000000036cf34	mov	x19, x0
000000000036cf38	ldrsb	w8, [sp, #0x1f]
000000000036cf3c	tbz	w8, #0x1f, 0x36cf50
000000000036cf40	ldr	x0, [sp, #0x8]
000000000036cf44	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000036cf48	b	0x36cf50
000000000036cf4c	mov	x19, x0
000000000036cf50	add	x0, sp, #0x20
000000000036cf54	bl	0x573790 ; symbol stub for: __ZN12MDLSketchObjD2Ev
000000000036cf58	b	0x36cf68
000000000036cf5c	b	0x36cf64
000000000036cf60	b	0x36cf64
000000000036cf64	mov	x19, x0
000000000036cf68	sub	x0, x29, #0x38
000000000036cf6c	bl	__ZN26HydrogenBondFragmentMergerD1Ev
000000000036cf70	mov	x0, x19
000000000036cf74	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MDLSketchFileExporter::GetMimeTypes() const`

- **符号原名**：`__ZNK21MDLSketchFileExporter12GetMimeTypesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：87 行

```asm
000000000036cb50	sub	sp, sp, #0x50
000000000036cb54	stp	x20, x19, [sp, #0x30]
000000000036cb58	stp	x29, x30, [sp, #0x40]
000000000036cb5c	add	x29, sp, #0x40
000000000036cb60	mov	x19, x8
000000000036cb64	adrp	x8, 782 ; 0x67a000
000000000036cb68	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000036cb6c	ldr	x8, [x8]
000000000036cb70	stur	x8, [x29, #-0x18]
000000000036cb74	ldr	w8, [x0, #0x8]
000000000036cb78	cmp	w8, #0x2
000000000036cb7c	b.ne	0x36cbd4
000000000036cb80	adrp	x1, 684 ; 0x618000
000000000036cb84	add	x1, x1, #0x258 ; literal pool for: "chemical/x-mdl-tgf"
000000000036cb88	add	x0, sp, #0x10
000000000036cb8c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000036cb90	stp	xzr, xzr, [x19]
000000000036cb94	str	xzr, [x19, #0x10]
000000000036cb98	str	x19, [sp]
000000000036cb9c	strb	wzr, [sp, #0x8]
000000000036cba0	mov	w0, #0x18
000000000036cba4	bl	0x5759bc ; symbol stub for: __Znwm
000000000036cba8	mov	x20, x0
000000000036cbac	stp	x0, x0, [x19]
000000000036cbb0	add	x8, x0, #0x18
000000000036cbb4	mov	x0, x19
000000000036cbb8	str	x8, [x0, #0x10]!
000000000036cbbc	add	x8, sp, #0x10
000000000036cbc0	add	x2, x8, #0x18
000000000036cbc4	add	x1, sp, #0x10
000000000036cbc8	mov	x3, x20
000000000036cbcc	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
000000000036cbd0	b	0x36cc24
000000000036cbd4	adrp	x1, 684 ; 0x618000
000000000036cbd8	add	x1, x1, #0x36c ; literal pool for: "chemical/x-mdl-isis"
000000000036cbdc	add	x0, sp, #0x10
000000000036cbe0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000036cbe4	stp	xzr, xzr, [x19]
000000000036cbe8	str	xzr, [x19, #0x10]
000000000036cbec	str	x19, [sp]
000000000036cbf0	strb	wzr, [sp, #0x8]
000000000036cbf4	mov	w0, #0x18
000000000036cbf8	bl	0x5759bc ; symbol stub for: __Znwm
000000000036cbfc	mov	x20, x0
000000000036cc00	stp	x0, x0, [x19]
000000000036cc04	add	x8, x0, #0x18
000000000036cc08	mov	x0, x19
000000000036cc0c	str	x8, [x0, #0x10]!
000000000036cc10	add	x8, sp, #0x10
000000000036cc14	add	x2, x8, #0x18
000000000036cc18	add	x1, sp, #0x10
000000000036cc1c	mov	x3, x20
000000000036cc20	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
000000000036cc24	str	x0, [x19, #0x8]
000000000036cc28	ldrsb	w8, [sp, #0x27]
000000000036cc2c	tbz	w8, #0x1f, 0x36cc38
000000000036cc30	ldr	x0, [sp, #0x10]
000000000036cc34	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000036cc38	ldur	x8, [x29, #-0x18]
000000000036cc3c	adrp	x9, 782 ; 0x67a000
000000000036cc40	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000036cc44	ldr	x9, [x9]
000000000036cc48	cmp	x9, x8
000000000036cc4c	b.ne	0x36cc60
000000000036cc50	ldp	x29, x30, [sp, #0x40]
000000000036cc54	ldp	x20, x19, [sp, #0x30]
000000000036cc58	add	sp, sp, #0x50
000000000036cc5c	ret
000000000036cc60	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
000000000036cc64	b	0x36cc70
000000000036cc68	b	0x36cc80
000000000036cc6c	b	0x36cca0
000000000036cc70	mov	x8, x20
000000000036cc74	mov	x20, x0
000000000036cc78	str	x8, [x19, #0x8]
000000000036cc7c	b	0x36cc84
000000000036cc80	mov	x20, x0
000000000036cc84	mov	x0, sp
000000000036cc88	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000036cc8c	ldrsb	w8, [sp, #0x27]
000000000036cc90	tbz	w8, #0x1f, 0x36cca4
000000000036cc94	ldr	x0, [sp, #0x10]
000000000036cc98	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000036cc9c	b	0x36cca4
000000000036cca0	mov	x20, x0
000000000036cca4	mov	x0, x20
000000000036cca8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MDLSketchFileExporter::GetFileExtensions() const`

- **符号原名**：`__ZNK21MDLSketchFileExporter17GetFileExtensionsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：87 行

```asm
000000000036ccac	sub	sp, sp, #0x50
000000000036ccb0	stp	x20, x19, [sp, #0x30]
000000000036ccb4	stp	x29, x30, [sp, #0x40]
000000000036ccb8	add	x29, sp, #0x40
000000000036ccbc	mov	x19, x8
000000000036ccc0	adrp	x8, 782 ; 0x67a000
000000000036ccc4	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000036ccc8	ldr	x8, [x8]
000000000036cccc	stur	x8, [x29, #-0x18]
000000000036ccd0	ldr	w8, [x0, #0x8]
000000000036ccd4	cmp	w8, #0x2
000000000036ccd8	b.ne	0x36cd30
000000000036ccdc	adrp	x1, 684 ; 0x618000
000000000036cce0	add	x1, x1, #0x734 ; literal pool for: "tgf"
000000000036cce4	add	x0, sp, #0x10
000000000036cce8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000036ccec	stp	xzr, xzr, [x19]
000000000036ccf0	str	xzr, [x19, #0x10]
000000000036ccf4	str	x19, [sp]
000000000036ccf8	strb	wzr, [sp, #0x8]
000000000036ccfc	mov	w0, #0x18
000000000036cd00	bl	0x5759bc ; symbol stub for: __Znwm
000000000036cd04	mov	x20, x0
000000000036cd08	stp	x0, x0, [x19]
000000000036cd0c	add	x8, x0, #0x18
000000000036cd10	mov	x0, x19
000000000036cd14	str	x8, [x0, #0x10]!
000000000036cd18	add	x8, sp, #0x10
000000000036cd1c	add	x2, x8, #0x18
000000000036cd20	add	x1, sp, #0x10
000000000036cd24	mov	x3, x20
000000000036cd28	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
000000000036cd2c	b	0x36cd80
000000000036cd30	adrp	x1, 684 ; 0x618000
000000000036cd34	add	x1, x1, #0x738 ; literal pool for: "skc"
000000000036cd38	add	x0, sp, #0x10
000000000036cd3c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000036cd40	stp	xzr, xzr, [x19]
000000000036cd44	str	xzr, [x19, #0x10]
000000000036cd48	str	x19, [sp]
000000000036cd4c	strb	wzr, [sp, #0x8]
000000000036cd50	mov	w0, #0x18
000000000036cd54	bl	0x5759bc ; symbol stub for: __Znwm
000000000036cd58	mov	x20, x0
000000000036cd5c	stp	x0, x0, [x19]
000000000036cd60	add	x8, x0, #0x18
000000000036cd64	mov	x0, x19
000000000036cd68	str	x8, [x0, #0x10]!
000000000036cd6c	add	x8, sp, #0x10
000000000036cd70	add	x2, x8, #0x18
000000000036cd74	add	x1, sp, #0x10
000000000036cd78	mov	x3, x20
000000000036cd7c	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
000000000036cd80	str	x0, [x19, #0x8]
000000000036cd84	ldrsb	w8, [sp, #0x27]
000000000036cd88	tbz	w8, #0x1f, 0x36cd94
000000000036cd8c	ldr	x0, [sp, #0x10]
000000000036cd90	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000036cd94	ldur	x8, [x29, #-0x18]
000000000036cd98	adrp	x9, 782 ; 0x67a000
000000000036cd9c	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000036cda0	ldr	x9, [x9]
000000000036cda4	cmp	x9, x8
000000000036cda8	b.ne	0x36cdbc
000000000036cdac	ldp	x29, x30, [sp, #0x40]
000000000036cdb0	ldp	x20, x19, [sp, #0x30]
000000000036cdb4	add	sp, sp, #0x50
000000000036cdb8	ret
000000000036cdbc	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
000000000036cdc0	b	0x36cdcc
000000000036cdc4	b	0x36cddc
000000000036cdc8	b	0x36cdfc
000000000036cdcc	mov	x8, x20
000000000036cdd0	mov	x20, x0
000000000036cdd4	str	x8, [x19, #0x8]
000000000036cdd8	b	0x36cde0
000000000036cddc	mov	x20, x0
000000000036cde0	mov	x0, sp
000000000036cde4	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000036cde8	ldrsb	w8, [sp, #0x27]
000000000036cdec	tbz	w8, #0x1f, 0x36ce00
000000000036cdf0	ldr	x0, [sp, #0x10]
000000000036cdf4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000036cdf8	b	0x36ce00
000000000036cdfc	mov	x20, x0
000000000036ce00	mov	x0, x20
000000000036ce04	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MDLSketchFileExporter::MDLSketchFileExporter(MDLSketchFormat)`

- **符号原名**：`__ZN21MDLSketchFileExporterC2E15MDLSketchFormat`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000036cb28	adrp	x8, 819 ; 0x69f000
000000000036cb2c	add	x8, x8, #0xce8
000000000036cb30	str	x8, [x0]
000000000036cb34	str	w1, [x0, #0x8]
000000000036cb38	ret
```

### `MDLSketchFileExporter::MDLSketchFileExporter(MDLSketchFormat)`

- **符号原名**：`__ZN21MDLSketchFileExporterC1E15MDLSketchFormat`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000036cb3c	adrp	x8, 819 ; 0x69f000
000000000036cb40	add	x8, x8, #0xce8
000000000036cb44	str	x8, [x0]
000000000036cb48	str	w1, [x0, #0x8]
000000000036cb4c	ret
```

