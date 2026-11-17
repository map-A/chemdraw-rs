# 类反汇编规范：`DataImporter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：18

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `DataImporter::DataImporter()` | 27 | Medium |
| `DataImporter::DataImporter()` | 1 | Trivial/Inline |
| `DataImporter::GetReadStereoMode() const` | 2 | Trivial/Inline |
| `DataImporter::SetReadStereoMode(MDLReadESCMode)` | 2 | Trivial/Inline |
| `DataImporter::GetFormatDetectionMode() const` | 2 | Trivial/Inline |
| `DataImporter::SetFormatDetectionMode(DataImporter::FormatDetectionMode)` | 2 | Trivial/Inline |
| `DataImporter::GetSpecifiedFormat() const` | 2 | Trivial/Inline |
| `DataImporter::SetSpecifiedFormat(FinderFileType)` | 2 | Trivial/Inline |
| `DataImporter::WillSelectImportedObjects() const` | 2 | Trivial/Inline |
| `DataImporter::SetSelectImportedObjects(bool)` | 2 | Trivial/Inline |
| `DataImporter::GetPastePreference() const` | 2 | Trivial/Inline |
| `DataImporter::SetPastePreference(PastePreference)` | 2 | Trivial/Inline |
| `DataImporter::WillRepositionOffPageObjects() const` | 2 | Trivial/Inline |
| `DataImporter::SetRepositionOffPageObjects(bool)` | 2 | Trivial/Inline |
| `DataImporter::Import(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, Page&)` | 49 | Complex |
| `DataImporter::Import(std::__1::basic_istream<char, std::__1::char_traits<char>>&, Page&)` | 240 | Complex |
| `DataImporter::WillIgnoreDocumentLevelCustomAnnotations() const` | 2 | Trivial/Inline |
| `DataImporter::SetIgnoreDocumentLevelCustomAnnotations(bool)` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `DataImporter::Import(std::__1::basic_istream<char, std::__1::char_traits<char>>&, Page&)`

- **符号原名**：`__ZN12DataImporter6ImportERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEER4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：240 行

```asm
00000000004394ec	stp	x28, x27, [sp, #-0x50]!
00000000004394f0	stp	x24, x23, [sp, #0x10]
00000000004394f4	stp	x22, x21, [sp, #0x20]
00000000004394f8	stp	x20, x19, [sp, #0x30]
00000000004394fc	stp	x29, x30, [sp, #0x40]
0000000000439500	add	x29, sp, #0x40
0000000000439504	sub	sp, sp, #0x2a0
0000000000439508	mov	x19, x2
000000000043950c	mov	x22, x1
0000000000439510	mov	x20, x0
0000000000439514	adrp	x8, 577 ; 0x67a000
0000000000439518	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000043951c	ldr	x8, [x8]
0000000000439520	stur	x8, [x29, #-0x48]
0000000000439524	ldr	w23, [x0, #0x18]
0000000000439528	ldr	x21, [x2, #0xd8]
000000000043952c	stp	xzr, xzr, [sp, #0x8]
0000000000439530	str	xzr, [sp, #0x18]
0000000000439534	ldr	w24, [x0, #0x28]
0000000000439538	adrp	x1, 483 ; 0x61c000
000000000043953c	add	x1, x1, #0x1b5 ; literal pool for: "IgnoreMDLChiralFlag"
0000000000439540	add	x0, sp, #0x20
0000000000439544	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000439548	cmp	w24, #0x4
000000000043954c	cset	w2, eq
0000000000439550	add	x0, sp, #0x8
0000000000439554	add	x1, sp, #0x20
0000000000439558	bl	__ZN29SaveAndRestoreBoolPreferences20AddTrackedPreferenceERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEb
000000000043955c	ldrsb	w8, [sp, #0x37]
0000000000439560	tbz	w8, #0x1f, 0x43956c
0000000000439564	ldr	x0, [sp, #0x20]
0000000000439568	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000043956c	adrp	x1, 483 ; 0x61c000
0000000000439570	add	x1, x1, #0x1f3 ; literal pool for: "showStereoflagsWhenOpeningMDLFormatFiles"
0000000000439574	add	x0, sp, #0x20
0000000000439578	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000043957c	and	w8, w24, #0xfffffffe
0000000000439580	cmp	w8, #0x2
0000000000439584	cset	w2, eq
0000000000439588	add	x0, sp, #0x8
000000000043958c	add	x1, sp, #0x20
0000000000439590	bl	__ZN29SaveAndRestoreBoolPreferences20AddTrackedPreferenceERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEb
0000000000439594	ldrsb	w8, [sp, #0x37]
0000000000439598	tbz	w8, #0x1f, 0x4395a4
000000000043959c	ldr	x0, [sp, #0x20]
00000000004395a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004395a4	adrp	x1, 483 ; 0x61c000
00000000004395a8	add	x1, x1, #0x1c9 ; literal pool for: "suppressSettingDefAbsESCForMDLFormatFiles"
00000000004395ac	add	x0, sp, #0x20
00000000004395b0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004395b4	and	w8, w24, #0xfffffffd
00000000004395b8	cmp	w8, #0x1
00000000004395bc	cset	w2, eq
00000000004395c0	add	x0, sp, #0x8
00000000004395c4	add	x1, sp, #0x20
00000000004395c8	bl	__ZN29SaveAndRestoreBoolPreferences20AddTrackedPreferenceERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEb
00000000004395cc	ldrsb	w8, [sp, #0x37]
00000000004395d0	tbz	w8, #0x1f, 0x4395dc
00000000004395d4	ldr	x0, [sp, #0x20]
00000000004395d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004395dc	stur	xzr, [x29, #-0x50]
00000000004395e0	ldrb	w8, [x20, #0x2c]
00000000004395e4	cbz	w8, 0x439640
00000000004395e8	mov	x0, x19
00000000004395ec	bl	__ZN12CDAnnotation20HasCustomAnnotationsERK4Page
00000000004395f0	cbz	w0, 0x439640
00000000004395f4	adrp	x8, 622 ; 0x6a7000
00000000004395f8	add	x8, x8, #0xbe0
00000000004395fc	add	x24, sp, #0x20
0000000000439600	str	x8, [sp, #0x20]
0000000000439604	str	x24, [sp, #0x38]
0000000000439608	add	x0, sp, #0x20
000000000043960c	sub	x1, x29, #0x68
0000000000439610	bl	__ZNSt3__110__function12__value_funcIFvRK15BeforePasteArgsEE4swapB8ue170006ERS6_
0000000000439614	ldr	x0, [sp, #0x38]
0000000000439618	cmp	x0, x24
000000000043961c	b.eq	0x43962c
0000000000439620	cbz	x0, 0x439640
0000000000439624	mov	w8, #0x5
0000000000439628	b	0x439634
000000000043962c	mov	w8, #0x4
0000000000439630	add	x0, sp, #0x20
0000000000439634	ldr	x9, [x0]
0000000000439638	ldr	x8, [x9, x8, lsl #3]
000000000043963c	blr	x8
0000000000439640	cmp	w23, #0x0
0000000000439644	cset	w6, eq
0000000000439648	ldrb	w3, [x20, #0x24]
000000000043964c	ldp	w2, w4, [x20, #0x1c]
0000000000439650	sub	x7, x29, #0x68
0000000000439654	mov	x0, x19
0000000000439658	mov	x1, x22
000000000043965c	mov	x5, #0x0
0000000000439660	bl	__Z9PasteFromP4PagePNSt3__113basic_istreamIcNS1_11char_traitsIcEEEE14FinderFileTypeb15PastePreferencePS7_bRKNS1_8functionIFvRK15BeforePasteArgsEEE
0000000000439664	bl	__ZN14OSErrException10ThrowIfErrEs
0000000000439668	ldrb	w8, [x20, #0x25]
000000000043966c	cbz	w8, 0x4396c4
0000000000439670	ldr	x3, [x19, #0xd8]
0000000000439674	add	x0, sp, #0x20
0000000000439678	mov	x1, x19
000000000043967c	mov	x2, x21
0000000000439680	mov	w4, #0x0
0000000000439684	bl	__ZN14CdSetSelectionC1EPK4Pagemmb
0000000000439688	ldr	x0, [x19, #0x8]
000000000043968c	add	x21, sp, #0x20
0000000000439690	add	x1, sp, #0x20
0000000000439694	mov	w2, #0x1
0000000000439698	mov	w3, #0x0
000000000043969c	bl	__ZN12DocumentBase29MaybeRepositionOffpageObjectsERK11CdSelectionbb
00000000004396a0	adrp	x8, 582 ; 0x67f000
00000000004396a4	add	x8, x8, #0x120
00000000004396a8	add	x8, x8, #0x10
00000000004396ac	str	x8, [sp, #0x20]
00000000004396b0	add	x0, x21, #0x238
00000000004396b4	ldr	x1, [sp, #0x260]
00000000004396b8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004396bc	add	x0, sp, #0x20
00000000004396c0	bl	__ZN11CdSelectionD2Ev
00000000004396c4	ldrb	w8, [x20, #0x2d]
00000000004396c8	cbz	w8, 0x4396e8
00000000004396cc	ldr	x1, [x19, #0x8]
00000000004396d0	add	x0, sp, #0x20
00000000004396d4	bl	__ZN15MonomerImporterC1ER12DocumentBase
00000000004396d8	mov	w8, #0x1
00000000004396dc	str	w8, [sp, #0x28]
00000000004396e0	add	x0, sp, #0x20
00000000004396e4	bl	__ZN15MonomerImporter6ImportEv
00000000004396e8	ldur	x0, [x29, #-0x50]
00000000004396ec	sub	x8, x29, #0x68
00000000004396f0	cmp	x0, x8
00000000004396f4	b.eq	0x439704
00000000004396f8	cbz	x0, 0x439718
00000000004396fc	mov	w8, #0x5
0000000000439700	b	0x43970c
0000000000439704	mov	w8, #0x4
0000000000439708	sub	x0, x29, #0x68
000000000043970c	ldr	x9, [x0]
0000000000439710	ldr	x8, [x9, x8, lsl #3]
0000000000439714	blr	x8
0000000000439718	ldr	x8, [sp, #0x10]
000000000043971c	sub	x19, x8, #0x20
0000000000439720	add	x8, x19, #0x20
0000000000439724	ldr	x9, [sp, #0x8]
0000000000439728	cmp	x8, x9
000000000043972c	b.eq	0x439750
0000000000439730	ldursb	w8, [x8, #-0x9]
0000000000439734	mov	x0, x19
0000000000439738	tbz	w8, #0x1f, 0x439740
000000000043973c	ldr	x0, [x19]
0000000000439740	ldrb	w1, [x19, #0x18]
0000000000439744	sub	x19, x19, #0x20
0000000000439748	bl	__Z11SetPrefBoolPKcb
000000000043974c	b	0x439720
0000000000439750	add	x8, sp, #0x8
0000000000439754	str	x8, [sp, #0x20]
0000000000439758	add	x0, sp, #0x20
000000000043975c	bl	__ZNSt3__16vectorINS_4pairINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEbEENS5_IS8_EEE16__destroy_vectorclB8ue170006Ev
0000000000439760	ldur	x8, [x29, #-0x48]
0000000000439764	adrp	x9, 577 ; 0x67a000
0000000000439768	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000043976c	ldr	x9, [x9]
0000000000439770	cmp	x9, x8
0000000000439774	b.ne	0x439794
0000000000439778	add	sp, sp, #0x2a0
000000000043977c	ldp	x29, x30, [sp, #0x40]
0000000000439780	ldp	x20, x19, [sp, #0x30]
0000000000439784	ldp	x22, x21, [sp, #0x20]
0000000000439788	ldp	x24, x23, [sp, #0x10]
000000000043978c	ldp	x28, x27, [sp], #0x50
0000000000439790	ret
0000000000439794	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
0000000000439798	mov	x19, x1
000000000043979c	mov	x20, x0
00000000004397a0	add	x0, sp, #0x20
00000000004397a4	bl	__ZN14CdSetSelectionD1Ev
00000000004397a8	b	0x4397f4
00000000004397ac	b	0x4397ec
00000000004397b0	b	0x4397c0
00000000004397b4	b	0x4397dc
00000000004397b8	b	0x4397c0
00000000004397bc	b	0x4397dc
00000000004397c0	mov	x19, x1
00000000004397c4	mov	x20, x0
00000000004397c8	ldrsb	w8, [sp, #0x37]
00000000004397cc	tbz	w8, #0x1f, 0x439824
00000000004397d0	ldr	x0, [sp, #0x20]
00000000004397d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004397d8	b	0x439824
00000000004397dc	mov	x19, x1
00000000004397e0	mov	x20, x0
00000000004397e4	b	0x439824
00000000004397e8	b	0x4397ec
00000000004397ec	mov	x19, x1
00000000004397f0	mov	x20, x0
00000000004397f4	ldur	x0, [x29, #-0x50]
00000000004397f8	sub	x8, x29, #0x68
00000000004397fc	cmp	x0, x8
0000000000439800	b.ne	0x439810
0000000000439804	mov	w8, #0x4
0000000000439808	sub	x0, x29, #0x68
000000000043980c	b	0x439818
0000000000439810	cbz	x0, 0x439824
0000000000439814	mov	w8, #0x5
0000000000439818	ldr	x9, [x0]
000000000043981c	ldr	x8, [x9, x8, lsl #3]
0000000000439820	blr	x8
0000000000439824	add	x0, sp, #0x8
0000000000439828	bl	__ZN29SaveAndRestoreBoolPreferencesD1Ev
000000000043982c	mov	x0, x20
0000000000439830	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
0000000000439834	cmp	w19, #0x2
0000000000439838	b.ne	0x439844
000000000043983c	bl	0x575a4c ; symbol stub for: ___cxa_rethrow
0000000000439840	b	0x439874
0000000000439844	mov	w0, #0x10
0000000000439848	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000043984c	mov	x20, x0
0000000000439850	adrp	x1, 506 ; 0x633000
0000000000439854	add	x1, x1, #0x7ff ; literal pool for: "An unexpected problem was encountered"
0000000000439858	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
000000000043985c	adrp	x1, 577 ; 0x67a000
0000000000439860	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
0000000000439864	adrp	x2, 577 ; 0x67a000
0000000000439868	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
000000000043986c	mov	x0, x20
0000000000439870	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000439874	brk	#0x1
0000000000439878	mov	x19, x0
000000000043987c	b	0x43988c
0000000000439880	mov	x19, x0
0000000000439884	mov	x0, x20
0000000000439888	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
000000000043988c	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
0000000000439890	b	0x43989c
0000000000439894	mov	x19, x0
0000000000439898	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000043989c	mov	x0, x19
00000000004398a0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
00000000004398a4	bl	___clang_call_terminate
00000000004398a8	bl	___clang_call_terminate
```

### `DataImporter::Import(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, Page&)`

- **符号原名**：`__ZN12DataImporter6ImportERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEER4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：49 行

```asm
0000000000439428	sub	sp, sp, #0x140
000000000043942c	stp	x22, x21, [sp, #0x110]
0000000000439430	stp	x20, x19, [sp, #0x120]
0000000000439434	stp	x29, x30, [sp, #0x130]
0000000000439438	add	x29, sp, #0x130
000000000043943c	mov	x19, x2
0000000000439440	mov	x20, x0
0000000000439444	mov	x21, sp
0000000000439448	mov	x0, sp
000000000043944c	mov	w2, #0x8
0000000000439450	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
0000000000439454	mov	x1, sp
0000000000439458	mov	x0, x20
000000000043945c	mov	x2, x19
0000000000439460	bl	__ZN12DataImporter6ImportERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEER4Page
0000000000439464	adrp	x20, 577 ; 0x67a000
0000000000439468	ldr	x20, [x20, #0x9e8] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000043946c	ldr	x8, [x20]
0000000000439470	str	x8, [sp]
0000000000439474	ldr	x9, [x20, #0x18]
0000000000439478	ldur	x8, [x8, #-0x18]
000000000043947c	str	x9, [x21, x8]
0000000000439480	add	x19, x21, #0x10
0000000000439484	adrp	x8, 577 ; 0x67a000
0000000000439488	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000043948c	add	x8, x8, #0x10
0000000000439490	str	x8, [sp, #0x10]
0000000000439494	ldrsb	w8, [sp, #0x67]
0000000000439498	tbz	w8, #0x1f, 0x4394a4
000000000043949c	ldr	x0, [sp, #0x50]
00000000004394a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004394a4	mov	x0, x19
00000000004394a8	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000004394ac	add	x1, x20, #0x8
00000000004394b0	mov	x19, sp
00000000004394b4	mov	x0, sp
00000000004394b8	bl	0x575608 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
00000000004394bc	add	x0, x19, #0x78
00000000004394c0	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000004394c4	ldp	x29, x30, [sp, #0x130]
00000000004394c8	ldp	x20, x19, [sp, #0x120]
00000000004394cc	ldp	x22, x21, [sp, #0x110]
00000000004394d0	add	sp, sp, #0x140
00000000004394d4	ret
00000000004394d8	mov	x19, x0
00000000004394dc	mov	x0, sp
00000000004394e0	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000004394e4	mov	x0, x19
00000000004394e8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DataImporter::DataImporter()`

- **符号原名**：`__ZN12DataImporterC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
0000000000439358	stp	x20, x19, [sp, #-0x20]!
000000000043935c	stp	x29, x30, [sp, #0x10]
0000000000439360	add	x29, sp, #0x10
0000000000439364	mov	x19, x0
0000000000439368	stp	xzr, xzr, [x0]
000000000043936c	str	xzr, [x0, #0x10]
0000000000439370	adrp	x8, 336 ; 0x589000
0000000000439374	ldr	d0, [x8, #0x540]
0000000000439378	str	d0, [x0, #0x18]
000000000043937c	str	wzr, [x0, #0x20]
0000000000439380	mov	w8, #0x101
0000000000439384	strh	w8, [x0, #0x24]
0000000000439388	bl	__ZN12FileImporter13ImportOptions36GetEnhancedStereoChemistryPreferenceEv
000000000043938c	str	w0, [x19, #0x28]
0000000000439390	mov	w8, #0x100
0000000000439394	strh	w8, [x19, #0x2c]
0000000000439398	mov	x0, x19
000000000043939c	ldp	x29, x30, [sp, #0x10]
00000000004393a0	ldp	x20, x19, [sp], #0x20
00000000004393a4	ret
00000000004393a8	mov	x20, x0
00000000004393ac	ldrsb	w8, [x19, #0x17]
00000000004393b0	tbz	w8, #0x1f, 0x4393bc
00000000004393b4	ldr	x0, [x19]
00000000004393b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004393bc	mov	x0, x20
00000000004393c0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

