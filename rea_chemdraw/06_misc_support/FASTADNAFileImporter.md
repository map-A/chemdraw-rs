# 类反汇编规范：`FASTADNAFileImporter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `FASTADNAFileImporter::GetMimeTypes() const` | 59 | Complex |
| `FASTADNAFileImporter::GetFileExtensions() const` | 59 | Complex |
| `FASTADNAFileImporter::ConvertToHELM(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 8 | Medium |
| `FASTADNAFileImporter::~FASTADNAFileImporter()` | 1 | Trivial/Inline |
| `FASTADNAFileImporter::~FASTADNAFileImporter()` | 227 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `FASTADNAFileImporter::~FASTADNAFileImporter()`

- **符号原名**：`__ZN20FASTADNAFileImporterD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：227 行

```asm
0000000000337394	stp	x29, x30, [sp, #-0x10]!
0000000000337398	mov	x29, sp
000000000033739c	bl	__ZN12FileImporterD2Ev
00000000003373a0	ldp	x29, x30, [sp], #0x10
00000000003373a4	b	0x5759a4 ; symbol stub for: __ZdlPv
-[FNELogDialogControllerMac init]:
00000000003373a8	sub	sp, sp, #0x50
00000000003373ac	stp	x20, x19, [sp, #0x30]
00000000003373b0	stp	x29, x30, [sp, #0x40]
00000000003373b4	add	x29, sp, #0x40
00000000003373b8	adrp	x8, 913 ; 0x6c8000
00000000003373bc	ldr	x8, [x8, #0xd68] ; Objc class ref: bad class ref
00000000003373c0	stp	x0, x8, [sp, #0x20]
00000000003373c4	adrp	x8, 911 ; 0x6c6000
00000000003373c8	ldr	x1, [x8, #0x1f8]
00000000003373cc	adrp	x2, 892 ; 0x6b3000
00000000003373d0	add	x2, x2, #0xdb8 ; Objc cfstring ref: @"bad cfstring ref"
00000000003373d4	add	x0, sp, #0x20
00000000003373d8	bl	0x575f98 ; Objc message: _objc_msgSendSuper2
00000000003373dc	mov	x19, x0
00000000003373e0	cbz	x0, 0x337454
00000000003373e4	adrp	x8, 914 ; 0x6c9000
00000000003373e8	ldrsw	x8, [x8, #0x34]
00000000003373ec	ldr	x0, [x19, x8]
00000000003373f0	adrp	x9, 892 ; 0x6b3000
00000000003373f4	add	x9, x9, #0xdd8 ; Objc cfstring ref: @"bad cfstring ref"
00000000003373f8	str	x9, [x19, x8]
00000000003373fc	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000337400	adrp	x8, 913 ; 0x6c8000
0000000000337404	ldr	x20, [x8, #0x778] ; Objc class ref: bad class ref
0000000000337408	add	x8, sp, #0x8
000000000033740c	mov	w0, #-0x1
0000000000337410	mov	w1, #0x0
0000000000337414	bl	__Z16FNEGetMessageLogib
0000000000337418	add	x2, sp, #0x8
000000000033741c	mov	x0, x20
0000000000337420	bl	"_objc_msgSend$stringWithStdUTF8String:"
0000000000337424	mov	x29, x29
0000000000337428	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000033742c	adrp	x8, 914 ; 0x6c9000
0000000000337430	ldrsw	x9, [x8, #0x38]
0000000000337434	ldr	x8, [x19, x9]
0000000000337438	str	x0, [x19, x9]
000000000033743c	mov	x0, x8
0000000000337440	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000337444	ldrsb	w8, [sp, #0x1f]
0000000000337448	tbz	w8, #0x1f, 0x337454
000000000033744c	ldr	x0, [sp, #0x8]
0000000000337450	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000337454	mov	x0, x19
0000000000337458	ldp	x29, x30, [sp, #0x40]
000000000033745c	ldp	x20, x19, [sp, #0x30]
0000000000337460	add	sp, sp, #0x50
0000000000337464	ret
0000000000337468	mov	x20, x0
000000000033746c	ldrsb	w8, [sp, #0x1f]
0000000000337470	tbz	w8, #0x1f, 0x337484
0000000000337474	ldr	x0, [sp, #0x8]
0000000000337478	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000033747c	b	0x337484
0000000000337480	mov	x20, x0
0000000000337484	mov	x0, x19
0000000000337488	bl	0x575fd4 ; symbol stub for: _objc_release
000000000033748c	mov	x0, x20
0000000000337490	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[FNELogDialogControllerMac windowDidLoad]:
0000000000337494	sub	sp, sp, #0x30
0000000000337498	stp	x20, x19, [sp, #0x10]
000000000033749c	stp	x29, x30, [sp, #0x20]
00000000003374a0	add	x29, sp, #0x20
00000000003374a4	mov	x19, x0
00000000003374a8	adrp	x8, 913 ; 0x6c8000
00000000003374ac	ldr	x8, [x8, #0xd68] ; Objc class ref: bad class ref
00000000003374b0	stp	x0, x8, [sp]
00000000003374b4	adrp	x8, 913 ; 0x6c8000
00000000003374b8	ldr	x1, [x8, #0x668]
00000000003374bc	mov	x0, sp
00000000003374c0	bl	0x575f98 ; Objc message: _objc_msgSendSuper2
00000000003374c4	mov	x0, x19
00000000003374c8	bl	_objc_msgSend$logTextView
00000000003374cc	mov	x29, x29
00000000003374d0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003374d4	mov	x19, x0
00000000003374d8	mov	w2, #0x0
00000000003374dc	bl	"_objc_msgSend$setEditable:"
00000000003374e0	mov	x0, x19
00000000003374e4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003374e8	ldp	x29, x30, [sp, #0x20]
00000000003374ec	ldp	x20, x19, [sp, #0x10]
00000000003374f0	add	sp, sp, #0x30
00000000003374f4	ret
00000000003374f8	mov	x20, x0
00000000003374fc	mov	x0, x19
0000000000337500	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000337504	mov	x0, x20
0000000000337508	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[FNELogDialogControllerMac dismissDialog:]:
000000000033750c	stp	x22, x21, [sp, #-0x30]!
0000000000337510	stp	x20, x19, [sp, #0x10]
0000000000337514	stp	x29, x30, [sp, #0x20]
0000000000337518	add	x29, sp, #0x20
000000000033751c	mov	x21, x0
0000000000337520	mov	x0, x2
0000000000337524	bl	0x575fe0 ; symbol stub for: _objc_retain
0000000000337528	mov	x19, x0
000000000033752c	mov	x0, x21
0000000000337530	bl	_objc_msgSend$window
0000000000337534	mov	x29, x29
0000000000337538	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000033753c	mov	x20, x0
0000000000337540	bl	_objc_msgSend$sheetParent
0000000000337544	mov	x29, x29
0000000000337548	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000033754c	mov	x22, x0
0000000000337550	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000337554	mov	x0, x20
0000000000337558	bl	0x575fd4 ; symbol stub for: _objc_release
000000000033755c	cbz	x22, 0x3375cc
0000000000337560	mov	x0, x21
0000000000337564	bl	_objc_msgSend$window
0000000000337568	mov	x29, x29
000000000033756c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000337570	mov	x20, x0
0000000000337574	bl	_objc_msgSend$sheetParent
0000000000337578	mov	x29, x29
000000000033757c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000337580	mov	x22, x0
0000000000337584	mov	x0, x21
0000000000337588	bl	_objc_msgSend$window
000000000033758c	mov	x29, x29
0000000000337590	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000337594	mov	x21, x0
0000000000337598	mov	x0, x19
000000000033759c	bl	_objc_msgSend$tag
00000000003375a0	mov	x3, x0
00000000003375a4	mov	x0, x22
00000000003375a8	mov	x2, x21
00000000003375ac	bl	"_objc_msgSend$endSheet:returnCode:"
00000000003375b0	mov	x0, x21
00000000003375b4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003375b8	mov	x0, x22
00000000003375bc	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003375c0	mov	x0, x20
00000000003375c4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003375c8	b	0x33760c
00000000003375cc	mov	x0, x21
00000000003375d0	bl	_objc_msgSend$window
00000000003375d4	mov	x29, x29
00000000003375d8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003375dc	mov	x20, x0
00000000003375e0	bl	_objc_msgSend$close
00000000003375e4	mov	x0, x20
00000000003375e8	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003375ec	adrp	x8, 833 ; 0x678000
00000000003375f0	ldr	x8, [x8, #0x5b8] ; literal pool symbol address: _NSApp
00000000003375f4	ldr	x20, [x8]
00000000003375f8	mov	x0, x19
00000000003375fc	bl	_objc_msgSend$tag
0000000000337600	mov	x2, x0
0000000000337604	mov	x0, x20
0000000000337608	bl	"_objc_msgSend$stopModalWithCode:"
000000000033760c	mov	x0, x19
0000000000337610	ldp	x29, x30, [sp, #0x20]
0000000000337614	ldp	x20, x19, [sp, #0x10]
0000000000337618	ldp	x22, x21, [sp], #0x30
000000000033761c	b	0x575fd4 ; symbol stub for: _objc_release
0000000000337620	b	0x337630
0000000000337624	mov	x21, x0
0000000000337628	b	0x337648
000000000033762c	b	0x337630
0000000000337630	mov	x21, x0
0000000000337634	b	0x337650
0000000000337638	mov	x1, x21
000000000033763c	mov	x21, x0
0000000000337640	mov	x0, x1
0000000000337644	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000337648	mov	x0, x22
000000000033764c	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000337650	mov	x0, x20
0000000000337654	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000337658	b	0x337660
000000000033765c	mov	x21, x0
0000000000337660	mov	x0, x19
0000000000337664	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000337668	mov	x0, x21
000000000033766c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[FNELogDialogControllerMac message]:
0000000000337670	adrp	x8, 914 ; 0x6c9000
0000000000337674	ldrsw	x2, [x8, #0x34]
0000000000337678	mov	w3, #0x1
000000000033767c	b	0x575f74 ; symbol stub for: _objc_getProperty
-[FNELogDialogControllerMac setMessage:]:
0000000000337680	adrp	x8, 914 ; 0x6c9000
0000000000337684	ldrsw	x3, [x8, #0x34]
0000000000337688	b	0x57601c ; symbol stub for: _objc_setProperty_atomic_copy
-[FNELogDialogControllerMac logContent]:
000000000033768c	adrp	x8, 914 ; 0x6c9000
0000000000337690	ldrsw	x2, [x8, #0x38]
0000000000337694	mov	w3, #0x1
0000000000337698	b	0x575f74 ; symbol stub for: _objc_getProperty
-[FNELogDialogControllerMac logTextView]:
000000000033769c	adrp	x8, 914 ; 0x6c9000
00000000003376a0	ldrsw	x8, [x8, #0x3c]
00000000003376a4	ldr	x0, [x0, x8]
00000000003376a8	ret
-[FNELogDialogControllerMac setLogTextView:]:
00000000003376ac	adrp	x8, 914 ; 0x6c9000
00000000003376b0	ldrsw	x8, [x8, #0x3c]
00000000003376b4	str	x2, [x0, x8]
00000000003376b8	ret
-[FNELogDialogControllerMac .cxx_destruct]:
00000000003376bc	stp	x20, x19, [sp, #-0x20]!
00000000003376c0	stp	x29, x30, [sp, #0x10]
00000000003376c4	add	x29, sp, #0x10
00000000003376c8	mov	x19, x0
00000000003376cc	adrp	x8, 914 ; 0x6c9000
00000000003376d0	ldrsw	x8, [x8, #0x38]
00000000003376d4	add	x0, x0, x8
00000000003376d8	mov	x1, #0x0
00000000003376dc	bl	0x576034 ; symbol stub for: _objc_storeStrong
00000000003376e0	adrp	x8, 914 ; 0x6c9000
00000000003376e4	ldrsw	x8, [x8, #0x34]
00000000003376e8	add	x0, x19, x8
00000000003376ec	mov	x1, #0x0
00000000003376f0	ldp	x29, x30, [sp, #0x10]
00000000003376f4	ldp	x20, x19, [sp], #0x20
00000000003376f8	b	0x576034 ; symbol stub for: _objc_storeStrong
```

### `FASTADNAFileImporter::GetMimeTypes() const`

- **符号原名**：`__ZNK20FASTADNAFileImporter12GetMimeTypesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
0000000000337198	sub	sp, sp, #0x60
000000000033719c	stp	x22, x21, [sp, #0x30]
00000000003371a0	stp	x20, x19, [sp, #0x40]
00000000003371a4	stp	x29, x30, [sp, #0x50]
00000000003371a8	add	x29, sp, #0x50
00000000003371ac	mov	x19, x8
00000000003371b0	adrp	x8, 835 ; 0x67a000
00000000003371b4	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000003371b8	ldr	x8, [x8]
00000000003371bc	str	x8, [sp, #0x28]
00000000003371c0	adrp	x1, 737 ; 0x618000
00000000003371c4	add	x1, x1, #0x663 ; literal pool for: "chemical/seq-dna-fasta"
00000000003371c8	add	x21, sp, #0x10
00000000003371cc	add	x0, sp, #0x10
00000000003371d0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003371d4	stp	xzr, xzr, [x19]
00000000003371d8	str	xzr, [x19, #0x10]
00000000003371dc	str	x19, [sp]
00000000003371e0	strb	wzr, [sp, #0x8]
00000000003371e4	mov	w0, #0x18
00000000003371e8	bl	0x5759bc ; symbol stub for: __Znwm
00000000003371ec	mov	x20, x0
00000000003371f0	stp	x0, x0, [x19]
00000000003371f4	add	x8, x0, #0x18
00000000003371f8	mov	x0, x19
00000000003371fc	str	x8, [x0, #0x10]!
0000000000337200	add	x2, x21, #0x18
0000000000337204	add	x1, sp, #0x10
0000000000337208	mov	x3, x20
000000000033720c	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
0000000000337210	str	x0, [x19, #0x8]
0000000000337214	ldrsb	w8, [sp, #0x27]
0000000000337218	tbz	w8, #0x1f, 0x337224
000000000033721c	ldr	x0, [sp, #0x10]
0000000000337220	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000337224	ldr	x8, [sp, #0x28]
0000000000337228	adrp	x9, 835 ; 0x67a000
000000000033722c	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000337230	ldr	x9, [x9]
0000000000337234	cmp	x9, x8
0000000000337238	b.ne	0x337250
000000000033723c	ldp	x29, x30, [sp, #0x50]
0000000000337240	ldp	x20, x19, [sp, #0x40]
0000000000337244	ldp	x22, x21, [sp, #0x30]
0000000000337248	add	sp, sp, #0x60
000000000033724c	ret
0000000000337250	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
0000000000337254	mov	x21, x0
0000000000337258	str	x20, [x19, #0x8]
000000000033725c	b	0x337264
0000000000337260	mov	x21, x0
0000000000337264	mov	x0, sp
0000000000337268	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000033726c	ldrsb	w8, [sp, #0x27]
0000000000337270	tbz	w8, #0x1f, 0x33727c
0000000000337274	ldr	x0, [sp, #0x10]
0000000000337278	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000033727c	mov	x0, x21
0000000000337280	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FASTADNAFileImporter::GetFileExtensions() const`

- **符号原名**：`__ZNK20FASTADNAFileImporter17GetFileExtensionsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
0000000000337284	sub	sp, sp, #0x60
0000000000337288	stp	x22, x21, [sp, #0x30]
000000000033728c	stp	x20, x19, [sp, #0x40]
0000000000337290	stp	x29, x30, [sp, #0x50]
0000000000337294	add	x29, sp, #0x50
0000000000337298	mov	x19, x8
000000000033729c	adrp	x8, 835 ; 0x67a000
00000000003372a0	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000003372a4	ldr	x8, [x8]
00000000003372a8	str	x8, [sp, #0x28]
00000000003372ac	adrp	x1, 737 ; 0x618000
00000000003372b0	add	x1, x1, #0xb22 ; literal pool for: "fna"
00000000003372b4	add	x21, sp, #0x10
00000000003372b8	add	x0, sp, #0x10
00000000003372bc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003372c0	stp	xzr, xzr, [x19]
00000000003372c4	str	xzr, [x19, #0x10]
00000000003372c8	str	x19, [sp]
00000000003372cc	strb	wzr, [sp, #0x8]
00000000003372d0	mov	w0, #0x18
00000000003372d4	bl	0x5759bc ; symbol stub for: __Znwm
00000000003372d8	mov	x20, x0
00000000003372dc	stp	x0, x0, [x19]
00000000003372e0	add	x8, x0, #0x18
00000000003372e4	mov	x0, x19
00000000003372e8	str	x8, [x0, #0x10]!
00000000003372ec	add	x2, x21, #0x18
00000000003372f0	add	x1, sp, #0x10
00000000003372f4	mov	x3, x20
00000000003372f8	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
00000000003372fc	str	x0, [x19, #0x8]
0000000000337300	ldrsb	w8, [sp, #0x27]
0000000000337304	tbz	w8, #0x1f, 0x337310
0000000000337308	ldr	x0, [sp, #0x10]
000000000033730c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000337310	ldr	x8, [sp, #0x28]
0000000000337314	adrp	x9, 835 ; 0x67a000
0000000000337318	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000033731c	ldr	x9, [x9]
0000000000337320	cmp	x9, x8
0000000000337324	b.ne	0x33733c
0000000000337328	ldp	x29, x30, [sp, #0x50]
000000000033732c	ldp	x20, x19, [sp, #0x40]
0000000000337330	ldp	x22, x21, [sp, #0x30]
0000000000337334	add	sp, sp, #0x60
0000000000337338	ret
000000000033733c	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
0000000000337340	mov	x21, x0
0000000000337344	str	x20, [x19, #0x8]
0000000000337348	b	0x337350
000000000033734c	mov	x21, x0
0000000000337350	mov	x0, sp
0000000000337354	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000337358	ldrsb	w8, [sp, #0x27]
000000000033735c	tbz	w8, #0x1f, 0x337368
0000000000337360	ldr	x0, [sp, #0x10]
0000000000337364	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000337368	mov	x0, x21
000000000033736c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FASTADNAFileImporter::ConvertToHELM(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN20FASTADNAFileImporter13ConvertToHELMERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
0000000000337370	sub	sp, sp, #0x20
0000000000337374	stp	x29, x30, [sp, #0x10]
0000000000337378	add	x29, sp, #0x10
000000000033737c	add	x0, sp, #0x8
0000000000337380	bl	__ZNK20FASTAToHELMConverter10ConvertDNAERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000337384	ldp	x29, x30, [sp, #0x10]
0000000000337388	add	sp, sp, #0x20
000000000033738c	ret
```

