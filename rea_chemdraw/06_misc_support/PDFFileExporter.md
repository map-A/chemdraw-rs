# 类反汇编规范：`PDFFileExporter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `PDFFileExporter::GetMimeTypes() const` | 59 | Complex |
| `PDFFileExporter::GetFileExtensions() const` | 59 | Complex |
| `PDFFileExporter::Export(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, FileExporter::ExportOptions const&, std::__1::function<bool (FileExporter::ExportCallbackArgs const&)>)` | 33 | Complex |
| `PDFFileExporter::~PDFFileExporter()` | 1 | Trivial/Inline |
| `PDFFileExporter::~PDFFileExporter()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `PDFFileExporter::GetMimeTypes() const`

- **符号原名**：`__ZNK15PDFFileExporter12GetMimeTypesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
00000000000ed464	sub	sp, sp, #0x60
00000000000ed468	stp	x22, x21, [sp, #0x30]
00000000000ed46c	stp	x20, x19, [sp, #0x40]
00000000000ed470	stp	x29, x30, [sp, #0x50]
00000000000ed474	add	x29, sp, #0x50
00000000000ed478	mov	x19, x8
00000000000ed47c	adrp	x8, 1421 ; 0x67a000
00000000000ed480	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000000ed484	ldr	x8, [x8]
00000000000ed488	str	x8, [sp, #0x28]
00000000000ed48c	adrp	x1, 1323 ; 0x618000
00000000000ed490	add	x1, x1, #0x52c ; literal pool for: "application/pdf"
00000000000ed494	add	x21, sp, #0x10
00000000000ed498	add	x0, sp, #0x10
00000000000ed49c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000ed4a0	stp	xzr, xzr, [x19]
00000000000ed4a4	str	xzr, [x19, #0x10]
00000000000ed4a8	str	x19, [sp]
00000000000ed4ac	strb	wzr, [sp, #0x8]
00000000000ed4b0	mov	w0, #0x18
00000000000ed4b4	bl	0x5759bc ; symbol stub for: __Znwm
00000000000ed4b8	mov	x20, x0
00000000000ed4bc	stp	x0, x0, [x19]
00000000000ed4c0	add	x8, x0, #0x18
00000000000ed4c4	mov	x0, x19
00000000000ed4c8	str	x8, [x0, #0x10]!
00000000000ed4cc	add	x2, x21, #0x18
00000000000ed4d0	add	x1, sp, #0x10
00000000000ed4d4	mov	x3, x20
00000000000ed4d8	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
00000000000ed4dc	str	x0, [x19, #0x8]
00000000000ed4e0	ldrsb	w8, [sp, #0x27]
00000000000ed4e4	tbz	w8, #0x1f, 0xed4f0
00000000000ed4e8	ldr	x0, [sp, #0x10]
00000000000ed4ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000ed4f0	ldr	x8, [sp, #0x28]
00000000000ed4f4	adrp	x9, 1421 ; 0x67a000
00000000000ed4f8	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000000ed4fc	ldr	x9, [x9]
00000000000ed500	cmp	x9, x8
00000000000ed504	b.ne	0xed51c
00000000000ed508	ldp	x29, x30, [sp, #0x50]
00000000000ed50c	ldp	x20, x19, [sp, #0x40]
00000000000ed510	ldp	x22, x21, [sp, #0x30]
00000000000ed514	add	sp, sp, #0x60
00000000000ed518	ret
00000000000ed51c	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000000ed520	mov	x21, x0
00000000000ed524	str	x20, [x19, #0x8]
00000000000ed528	b	0xed530
00000000000ed52c	mov	x21, x0
00000000000ed530	mov	x0, sp
00000000000ed534	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000000ed538	ldrsb	w8, [sp, #0x27]
00000000000ed53c	tbz	w8, #0x1f, 0xed548
00000000000ed540	ldr	x0, [sp, #0x10]
00000000000ed544	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000ed548	mov	x0, x21
00000000000ed54c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PDFFileExporter::GetFileExtensions() const`

- **符号原名**：`__ZNK15PDFFileExporter17GetFileExtensionsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
00000000000ed550	sub	sp, sp, #0x60
00000000000ed554	stp	x22, x21, [sp, #0x30]
00000000000ed558	stp	x20, x19, [sp, #0x40]
00000000000ed55c	stp	x29, x30, [sp, #0x50]
00000000000ed560	add	x29, sp, #0x50
00000000000ed564	mov	x19, x8
00000000000ed568	adrp	x8, 1421 ; 0x67a000
00000000000ed56c	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000000ed570	ldr	x8, [x8]
00000000000ed574	str	x8, [sp, #0x28]
00000000000ed578	adrp	x1, 1323 ; 0x618000
00000000000ed57c	add	x1, x1, #0x6e3 ; literal pool for: "pdf"
00000000000ed580	add	x21, sp, #0x10
00000000000ed584	add	x0, sp, #0x10
00000000000ed588	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000ed58c	stp	xzr, xzr, [x19]
00000000000ed590	str	xzr, [x19, #0x10]
00000000000ed594	str	x19, [sp]
00000000000ed598	strb	wzr, [sp, #0x8]
00000000000ed59c	mov	w0, #0x18
00000000000ed5a0	bl	0x5759bc ; symbol stub for: __Znwm
00000000000ed5a4	mov	x20, x0
00000000000ed5a8	stp	x0, x0, [x19]
00000000000ed5ac	add	x8, x0, #0x18
00000000000ed5b0	mov	x0, x19
00000000000ed5b4	str	x8, [x0, #0x10]!
00000000000ed5b8	add	x2, x21, #0x18
00000000000ed5bc	add	x1, sp, #0x10
00000000000ed5c0	mov	x3, x20
00000000000ed5c4	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
00000000000ed5c8	str	x0, [x19, #0x8]
00000000000ed5cc	ldrsb	w8, [sp, #0x27]
00000000000ed5d0	tbz	w8, #0x1f, 0xed5dc
00000000000ed5d4	ldr	x0, [sp, #0x10]
00000000000ed5d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000ed5dc	ldr	x8, [sp, #0x28]
00000000000ed5e0	adrp	x9, 1421 ; 0x67a000
00000000000ed5e4	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000000ed5e8	ldr	x9, [x9]
00000000000ed5ec	cmp	x9, x8
00000000000ed5f0	b.ne	0xed608
00000000000ed5f4	ldp	x29, x30, [sp, #0x50]
00000000000ed5f8	ldp	x20, x19, [sp, #0x40]
00000000000ed5fc	ldp	x22, x21, [sp, #0x30]
00000000000ed600	add	sp, sp, #0x60
00000000000ed604	ret
00000000000ed608	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000000ed60c	mov	x21, x0
00000000000ed610	str	x20, [x19, #0x8]
00000000000ed614	b	0xed61c
00000000000ed618	mov	x21, x0
00000000000ed61c	mov	x0, sp
00000000000ed620	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000000ed624	ldrsb	w8, [sp, #0x27]
00000000000ed628	tbz	w8, #0x1f, 0xed634
00000000000ed62c	ldr	x0, [sp, #0x10]
00000000000ed630	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000ed634	mov	x0, x21
00000000000ed638	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PDFFileExporter::Export(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, FileExporter::ExportOptions const&, std::__1::function<bool (FileExporter::ExportCallbackArgs const&)>)`

- **符号原名**：`__ZN15PDFFileExporter6ExportERK11CdSelectionRNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEERKN12FileExporter13ExportOptionsENS3_8functionIFbRKNS9_18ExportCallbackArgsEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：33 行

```asm
00000000000ed63c	sub	sp, sp, #0x70
00000000000ed640	stp	x22, x21, [sp, #0x40]
00000000000ed644	stp	x20, x19, [sp, #0x50]
00000000000ed648	stp	x29, x30, [sp, #0x60]
00000000000ed64c	add	x29, sp, #0x60
00000000000ed650	mov	x19, x2
00000000000ed654	mov	x20, x1
00000000000ed658	mov	x21, x0
00000000000ed65c	mov	x0, sp
00000000000ed660	bl	__ZN23ImageGeneratorInterfaceC2Ev
00000000000ed664	adrp	x8, 1472 ; 0x6ad000
00000000000ed668	add	x8, x8, #0x20
00000000000ed66c	add	x8, x8, #0x10
00000000000ed670	str	x8, [sp]
00000000000ed674	mov	x1, sp
00000000000ed678	mov	x0, x21
00000000000ed67c	bl	__ZN17ImageFileExporter23ConfigureImageGeneratorER17ImageGeneratorMac
00000000000ed680	mov	x0, sp
00000000000ed684	mov	x1, x20
00000000000ed688	mov	x2, x19
00000000000ed68c	bl	__ZNK17ImageGeneratorMac22GeneratePDFFromObjectsERK11CdSelectionRNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEE
00000000000ed690	mov	x0, sp
00000000000ed694	bl	__ZN23ImageGeneratorInterfaceD2Ev
00000000000ed698	ldp	x29, x30, [sp, #0x60]
00000000000ed69c	ldp	x20, x19, [sp, #0x50]
00000000000ed6a0	ldp	x22, x21, [sp, #0x40]
00000000000ed6a4	add	sp, sp, #0x70
00000000000ed6a8	ret
00000000000ed6ac	mov	x19, x0
00000000000ed6b0	mov	x0, sp
00000000000ed6b4	bl	__ZN23ImageGeneratorInterfaceD2Ev
00000000000ed6b8	mov	x0, x19
00000000000ed6bc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

