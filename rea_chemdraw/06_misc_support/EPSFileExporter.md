# 类反汇编规范：`EPSFileExporter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `EPSFileExporter::GetMimeTypes() const` | 59 | Complex |
| `EPSFileExporter::GetFileExtensions() const` | 59 | Complex |
| `EPSFileExporter::Export(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, FileExporter::ExportOptions const&, std::__1::function<bool (FileExporter::ExportCallbackArgs const&)>)` | 33 | Complex |
| `EPSFileExporter::~EPSFileExporter()` | 1 | Trivial/Inline |
| `EPSFileExporter::~EPSFileExporter()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `EPSFileExporter::GetMimeTypes() const`

- **符号原名**：`__ZNK15EPSFileExporter12GetMimeTypesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
000000000018955c	sub	sp, sp, #0x60
0000000000189560	stp	x22, x21, [sp, #0x30]
0000000000189564	stp	x20, x19, [sp, #0x40]
0000000000189568	stp	x29, x30, [sp, #0x50]
000000000018956c	add	x29, sp, #0x50
0000000000189570	mov	x19, x8
0000000000189574	adrp	x8, 1265 ; 0x67a000
0000000000189578	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000018957c	ldr	x8, [x8]
0000000000189580	str	x8, [sp, #0x28]
0000000000189584	adrp	x1, 1167 ; 0x618000
0000000000189588	add	x1, x1, #0x4f4 ; literal pool for: "application/postscript"
000000000018958c	add	x21, sp, #0x10
0000000000189590	add	x0, sp, #0x10
0000000000189594	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000189598	stp	xzr, xzr, [x19]
000000000018959c	str	xzr, [x19, #0x10]
00000000001895a0	str	x19, [sp]
00000000001895a4	strb	wzr, [sp, #0x8]
00000000001895a8	mov	w0, #0x18
00000000001895ac	bl	0x5759bc ; symbol stub for: __Znwm
00000000001895b0	mov	x20, x0
00000000001895b4	stp	x0, x0, [x19]
00000000001895b8	add	x8, x0, #0x18
00000000001895bc	mov	x0, x19
00000000001895c0	str	x8, [x0, #0x10]!
00000000001895c4	add	x2, x21, #0x18
00000000001895c8	add	x1, sp, #0x10
00000000001895cc	mov	x3, x20
00000000001895d0	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
00000000001895d4	str	x0, [x19, #0x8]
00000000001895d8	ldrsb	w8, [sp, #0x27]
00000000001895dc	tbz	w8, #0x1f, 0x1895e8
00000000001895e0	ldr	x0, [sp, #0x10]
00000000001895e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001895e8	ldr	x8, [sp, #0x28]
00000000001895ec	adrp	x9, 1265 ; 0x67a000
00000000001895f0	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000001895f4	ldr	x9, [x9]
00000000001895f8	cmp	x9, x8
00000000001895fc	b.ne	0x189614
0000000000189600	ldp	x29, x30, [sp, #0x50]
0000000000189604	ldp	x20, x19, [sp, #0x40]
0000000000189608	ldp	x22, x21, [sp, #0x30]
000000000018960c	add	sp, sp, #0x60
0000000000189610	ret
0000000000189614	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
0000000000189618	mov	x21, x0
000000000018961c	str	x20, [x19, #0x8]
0000000000189620	b	0x189628
0000000000189624	mov	x21, x0
0000000000189628	mov	x0, sp
000000000018962c	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000189630	ldrsb	w8, [sp, #0x27]
0000000000189634	tbz	w8, #0x1f, 0x189640
0000000000189638	ldr	x0, [sp, #0x10]
000000000018963c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000189640	mov	x0, x21
0000000000189644	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `EPSFileExporter::GetFileExtensions() const`

- **符号原名**：`__ZNK15EPSFileExporter17GetFileExtensionsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
0000000000189648	sub	sp, sp, #0x60
000000000018964c	stp	x22, x21, [sp, #0x30]
0000000000189650	stp	x20, x19, [sp, #0x40]
0000000000189654	stp	x29, x30, [sp, #0x50]
0000000000189658	add	x29, sp, #0x50
000000000018965c	mov	x19, x8
0000000000189660	adrp	x8, 1265 ; 0x67a000
0000000000189664	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000189668	ldr	x8, [x8]
000000000018966c	str	x8, [sp, #0x28]
0000000000189670	adrp	x1, 1167 ; 0x618000
0000000000189674	add	x1, x1, #0x6d1 ; literal pool for: "eps"
0000000000189678	add	x21, sp, #0x10
000000000018967c	add	x0, sp, #0x10
0000000000189680	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000189684	stp	xzr, xzr, [x19]
0000000000189688	str	xzr, [x19, #0x10]
000000000018968c	str	x19, [sp]
0000000000189690	strb	wzr, [sp, #0x8]
0000000000189694	mov	w0, #0x18
0000000000189698	bl	0x5759bc ; symbol stub for: __Znwm
000000000018969c	mov	x20, x0
00000000001896a0	stp	x0, x0, [x19]
00000000001896a4	add	x8, x0, #0x18
00000000001896a8	mov	x0, x19
00000000001896ac	str	x8, [x0, #0x10]!
00000000001896b0	add	x2, x21, #0x18
00000000001896b4	add	x1, sp, #0x10
00000000001896b8	mov	x3, x20
00000000001896bc	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
00000000001896c0	str	x0, [x19, #0x8]
00000000001896c4	ldrsb	w8, [sp, #0x27]
00000000001896c8	tbz	w8, #0x1f, 0x1896d4
00000000001896cc	ldr	x0, [sp, #0x10]
00000000001896d0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001896d4	ldr	x8, [sp, #0x28]
00000000001896d8	adrp	x9, 1265 ; 0x67a000
00000000001896dc	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000001896e0	ldr	x9, [x9]
00000000001896e4	cmp	x9, x8
00000000001896e8	b.ne	0x189700
00000000001896ec	ldp	x29, x30, [sp, #0x50]
00000000001896f0	ldp	x20, x19, [sp, #0x40]
00000000001896f4	ldp	x22, x21, [sp, #0x30]
00000000001896f8	add	sp, sp, #0x60
00000000001896fc	ret
0000000000189700	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
0000000000189704	mov	x21, x0
0000000000189708	str	x20, [x19, #0x8]
000000000018970c	b	0x189714
0000000000189710	mov	x21, x0
0000000000189714	mov	x0, sp
0000000000189718	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000018971c	ldrsb	w8, [sp, #0x27]
0000000000189720	tbz	w8, #0x1f, 0x18972c
0000000000189724	ldr	x0, [sp, #0x10]
0000000000189728	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000018972c	mov	x0, x21
0000000000189730	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `EPSFileExporter::Export(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, FileExporter::ExportOptions const&, std::__1::function<bool (FileExporter::ExportCallbackArgs const&)>)`

- **符号原名**：`__ZN15EPSFileExporter6ExportERK11CdSelectionRNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEERKN12FileExporter13ExportOptionsENS3_8functionIFbRKNS9_18ExportCallbackArgsEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：33 行

```asm
0000000000189734	sub	sp, sp, #0x70
0000000000189738	stp	x22, x21, [sp, #0x40]
000000000018973c	stp	x20, x19, [sp, #0x50]
0000000000189740	stp	x29, x30, [sp, #0x60]
0000000000189744	add	x29, sp, #0x60
0000000000189748	mov	x19, x2
000000000018974c	mov	x20, x1
0000000000189750	mov	x21, x0
0000000000189754	mov	x0, sp
0000000000189758	bl	__ZN23ImageGeneratorInterfaceC2Ev
000000000018975c	adrp	x8, 1316 ; 0x6ad000
0000000000189760	add	x8, x8, #0x20
0000000000189764	add	x8, x8, #0x10
0000000000189768	str	x8, [sp]
000000000018976c	mov	x1, sp
0000000000189770	mov	x0, x21
0000000000189774	bl	__ZN17ImageFileExporter23ConfigureImageGeneratorER17ImageGeneratorMac
0000000000189778	mov	x0, sp
000000000018977c	mov	x1, x20
0000000000189780	mov	x2, x19
0000000000189784	bl	__ZNK23ImageGeneratorInterface22GenerateEPSFromObjectsERK11CdSelectionRNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEE
0000000000189788	mov	x0, sp
000000000018978c	bl	__ZN23ImageGeneratorInterfaceD2Ev
0000000000189790	ldp	x29, x30, [sp, #0x60]
0000000000189794	ldp	x20, x19, [sp, #0x50]
0000000000189798	ldp	x22, x21, [sp, #0x40]
000000000018979c	add	sp, sp, #0x70
00000000001897a0	ret
00000000001897a4	mov	x19, x0
00000000001897a8	mov	x0, sp
00000000001897ac	bl	__ZN23ImageGeneratorInterfaceD2Ev
00000000001897b0	mov	x0, x19
00000000001897b4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

