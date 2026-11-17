# 类反汇编规范：`PowerScale`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `PowerScale::PowerScale()` | 31 | Medium |
| `PowerScale::PowerScale()` | 1 | Trivial/Inline |
| `PowerScale::GetTextAtPosition(double) const` | 11 | Medium |
| `PowerScale::GetUnit() const` | 4 | Trivial/Inline |
| `PowerScale::~PowerScale()` | 16 | Medium |
| `PowerScale::~PowerScale()` | 1453 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `PowerScale::~PowerScale()`

- **符号原名**：`__ZN10PowerScaleD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：1453 行

```asm
000000000041a66c	stp	x20, x19, [sp, #-0x20]!
000000000041a670	stp	x29, x30, [sp, #0x10]
000000000041a674	add	x29, sp, #0x10
000000000041a678	mov	x19, x0
000000000041a67c	adrp	x8, 649 ; 0x6a3000
000000000041a680	add	x8, x8, #0xe08
000000000041a684	add	x8, x8, #0x10
000000000041a688	str	x8, [x0]
000000000041a68c	ldrsb	w8, [x0, #0x1f]
000000000041a690	tbz	w8, #0x1f, 0x41a69c
000000000041a694	ldr	x0, [x19, #0x8]
000000000041a698	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000041a69c	mov	x0, x19
000000000041a6a0	ldp	x29, x30, [sp, #0x10]
000000000041a6a4	ldp	x20, x19, [sp], #0x20
000000000041a6a8	b	0x5759a4 ; symbol stub for: __ZdlPv
-[CDSavePanelAccessoryViewController initWithSavePanel:forSaveOperation:document:]:
000000000041a6ac	sub	sp, sp, #0x70
000000000041a6b0	stp	x26, x25, [sp, #0x20]
000000000041a6b4	stp	x24, x23, [sp, #0x30]
000000000041a6b8	stp	x22, x21, [sp, #0x40]
000000000041a6bc	stp	x20, x19, [sp, #0x50]
000000000041a6c0	stp	x29, x30, [sp, #0x60]
000000000041a6c4	add	x29, sp, #0x60
000000000041a6c8	mov	x25, x4
000000000041a6cc	mov	x24, x3
000000000041a6d0	mov	x22, x2
000000000041a6d4	mov	x20, x0
000000000041a6d8	adrp	x8, 608 ; 0x67a000
000000000041a6dc	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000041a6e0	ldr	x8, [x8]
000000000041a6e4	str	x8, [sp, #0x18]
000000000041a6e8	mov	x0, x2
000000000041a6ec	bl	0x575fe0 ; symbol stub for: _objc_retain
000000000041a6f0	mov	x19, x0
000000000041a6f4	mov	x0, x25
000000000041a6f8	bl	0x575fe0 ; symbol stub for: _objc_retain
000000000041a6fc	mov	x21, x0
000000000041a700	adrp	x8, 686 ; 0x6c8000
000000000041a704	ldr	x8, [x8, #0xdb8] ; Objc class ref: bad class ref
000000000041a708	stp	x20, x8, [sp]
000000000041a70c	adrp	x8, 684 ; 0x6c6000
000000000041a710	ldr	x1, [x8, #0x18]
000000000041a714	mov	x20, #0x0
000000000041a718	mov	x0, sp
000000000041a71c	bl	0x575f98 ; Objc message: _objc_msgSendSuper2
000000000041a720	mov	x23, x0
000000000041a724	mov	x20, x0
000000000041a728	cbz	x23, 0x41ab10
000000000041a72c	str	x24, [x20, #0x8]
000000000041a730	add	x0, x23, #0x48
000000000041a734	mov	x1, x25
000000000041a738	bl	0x576034 ; symbol stub for: _objc_storeStrong
000000000041a73c	cmp	x24, #0x2
000000000041a740	b.ne	0x41a7a0
000000000041a744	adrp	x8, 686 ; 0x6c8000
000000000041a748	ldr	x0, [x8, #0x8d0] ; Objc class ref: bad class ref
000000000041a74c	bl	_objc_msgSend$standardUserDefaults
000000000041a750	mov	x29, x29
000000000041a754	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000041a758	mov	x24, x0
000000000041a75c	adrp	x2, 666 ; 0x6b4000
000000000041a760	add	x2, x2, #0x218 ; Objc cfstring ref: @"bad cfstring ref"
000000000041a764	bl	"_objc_msgSend$stringForKey:"
000000000041a768	mov	x29, x29
000000000041a76c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000041a770	ldr	x8, [x20, #0x50]
000000000041a774	str	x0, [x20, #0x50]
000000000041a778	mov	x0, x8
000000000041a77c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000041a780	mov	x0, x24
000000000041a784	bl	0x575fd4 ; symbol stub for: _objc_release
000000000041a788	ldr	x24, [x20, #0x50]
000000000041a78c	cbnz	x24, 0x41a894
000000000041a790	adrp	x8, 663 ; 0x6b1000
000000000041a794	add	x8, x8, #0xdf8 ; Objc cfstring ref: @"bad cfstring ref"
000000000041a798	str	x8, [x20, #0x50]
000000000041a79c	b	0x41a88c
000000000041a7a0	ldr	x0, [x20, #0x50]
000000000041a7a4	adrp	x8, 663 ; 0x6b1000
000000000041a7a8	add	x8, x8, #0x9b8 ; Objc cfstring ref: @"bad cfstring ref"
000000000041a7ac	str	x8, [x20, #0x50]
000000000041a7b0	bl	0x575fd4 ; symbol stub for: _objc_release
000000000041a7b4	adrp	x0, 531 ; 0x62d000
000000000041a7b8	add	x0, x0, #0x595 ; literal pool for: "useSaveFormat"
000000000041a7bc	bl	__Z11GetPrefBoolPKc
000000000041a7c0	cbz	w0, 0x41a80c
000000000041a7c4	mov	x0, x20
000000000041a7c8	bl	_objc_msgSend$sequenceList
000000000041a7cc	mov	x29, x29
000000000041a7d0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000041a7d4	mov	x24, x0
000000000041a7d8	adrp	x0, 531 ; 0x62d000
000000000041a7dc	add	x0, x0, #0x5b3 ; literal pool for: "saveFormat"
000000000041a7e0	bl	__Z14GetPrefIntegerPKc
000000000041a7e4	sxtw	x2, w0
000000000041a7e8	mov	x0, x24
000000000041a7ec	bl	"_objc_msgSend$objectAtIndex:"
000000000041a7f0	mov	x29, x29
000000000041a7f4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000041a7f8	ldr	x8, [x20, #0x50]
000000000041a7fc	str	x0, [x20, #0x50]
000000000041a800	mov	x0, x8
000000000041a804	bl	0x575fd4 ; symbol stub for: _objc_release
000000000041a808	b	0x41a88c
000000000041a80c	mov	x0, x21
000000000041a810	bl	_objc_msgSend$fileURL
000000000041a814	mov	x29, x29
000000000041a818	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000041a81c	mov	x24, x0
000000000041a820	bl	0x575fd4 ; symbol stub for: _objc_release
000000000041a824	cbz	x24, 0x41a894
000000000041a828	mov	x0, x20
000000000041a82c	bl	_objc_msgSend$sequenceList
000000000041a830	mov	x29, x29
000000000041a834	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000041a838	mov	x24, x0
000000000041a83c	mov	x0, x21
000000000041a840	bl	_objc_msgSend$fileType
000000000041a844	mov	x29, x29
000000000041a848	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000041a84c	mov	x25, x0
000000000041a850	mov	x0, x24
000000000041a854	mov	x2, x25
000000000041a858	bl	"_objc_msgSend$containsObject:"
000000000041a85c	mov	x26, x0
000000000041a860	mov	x0, x25
000000000041a864	bl	0x575fd4 ; symbol stub for: _objc_release
000000000041a868	mov	x0, x24
000000000041a86c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000041a870	cbz	w26, 0x41a894
000000000041a874	mov	x0, x21
000000000041a878	bl	_objc_msgSend$fileType
000000000041a87c	mov	x29, x29
000000000041a880	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000041a884	ldr	x24, [x20, #0x50]
000000000041a888	str	x0, [x20, #0x50]
000000000041a88c	mov	x0, x24
000000000041a890	bl	0x575fd4 ; symbol stub for: _objc_release
000000000041a894	mov	x0, x19
000000000041a898	mov	x2, x20
000000000041a89c	bl	"_objc_msgSend$setDelegate:"
000000000041a8a0	adrp	x8, 686 ; 0x6c8000
000000000041a8a4	ldr	x0, [x8, #0x808] ; Objc class ref: bad class ref
000000000041a8a8	bl	_objc_msgSend$baseBundle
000000000041a8ac	mov	x29, x29
000000000041a8b0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000041a8b4	mov	x24, x0
000000000041a8b8	adrp	x2, 666 ; 0x6b4000
000000000041a8bc	add	x2, x2, #0x238 ; Objc cfstring ref: @"bad cfstring ref"
000000000041a8c0	mov	x3, x20
000000000041a8c4	mov	x4, #0x0
000000000041a8c8	bl	"_objc_msgSend$loadNibNamed:owner:topLevelObjects:"
000000000041a8cc	mov	x0, x24
000000000041a8d0	bl	0x575fd4 ; symbol stub for: _objc_release
000000000041a8d4	ldr	x2, [x20, #0x28]
000000000041a8d8	mov	x0, x19
000000000041a8dc	bl	"_objc_msgSend$setAccessoryView:"
000000000041a8e0	add	x0, x23, #0x40
000000000041a8e4	mov	x1, x22
000000000041a8e8	bl	0x576034 ; symbol stub for: _objc_storeStrong
000000000041a8ec	mov	x0, x20
000000000041a8f0	bl	_objc_msgSend$selectedFileType
000000000041a8f4	mov	x29, x29
000000000041a8f8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000041a8fc	mov	x23, x0
000000000041a900	str	x0, [sp, #0x10]
000000000041a904	adrp	x8, 686 ; 0x6c8000
000000000041a908	ldr	x0, [x8, #0x7d0] ; Objc class ref: bad class ref
000000000041a90c	add	x2, sp, #0x10
000000000041a910	mov	w3, #0x1
000000000041a914	bl	"_objc_msgSend$arrayWithObjects:count:"
000000000041a918	mov	x29, x29
000000000041a91c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000041a920	mov	x24, x0
000000000041a924	mov	x0, x19
000000000041a928	mov	x2, x24
000000000041a92c	bl	"_objc_msgSend$setAllowedFileTypes:"
000000000041a930	mov	x0, x24
000000000041a934	bl	0x575fd4 ; symbol stub for: _objc_release
000000000041a938	mov	x0, x23
000000000041a93c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000041a940	mov	x0, x20
000000000041a944	bl	_objc_msgSend$initFileFormatPopup
000000000041a948	adrp	x0, 508 ; 0x616000
000000000041a94c	add	x0, x0, #0xccf ; literal pool for: "textFileEOL"
000000000041a950	bl	__Z14GetPrefIntegerPKc
000000000041a954	sxtw	x2, w0
000000000041a958	mov	x0, x20
000000000041a95c	bl	"_objc_msgSend$setEndOfLineType:"
000000000041a960	adrp	x0, 525 ; 0x627000
000000000041a964	add	x0, x0, #0xdc0 ; literal pool for: "pngResolution"
000000000041a968	bl	__Z14GetPrefIntegerPKc
000000000041a96c	sxtw	x2, w0
000000000041a970	mov	x0, x20
000000000041a974	bl	"_objc_msgSend$setPngResolution:"
000000000041a978	adrp	x0, 525 ; 0x627000
000000000041a97c	add	x0, x0, #0xdce ; literal pool for: "pngTransparent"
000000000041a980	bl	__Z11GetPrefBoolPKc
000000000041a984	mov	x2, x0
000000000041a988	mov	x0, x20
000000000041a98c	bl	"_objc_msgSend$setIsPngTransparent:"
000000000041a990	adrp	x0, 525 ; 0x627000
000000000041a994	add	x0, x0, #0xddd ; literal pool for: "gifAntialiased"
000000000041a998	bl	__Z11GetPrefBoolPKc
000000000041a99c	mov	x2, x0
000000000041a9a0	mov	x0, x20
000000000041a9a4	bl	"_objc_msgSend$setIsGifAntialiased:"
000000000041a9a8	adrp	x0, 525 ; 0x627000
000000000041a9ac	add	x0, x0, #0xdec ; literal pool for: "gifTransparent"
000000000041a9b0	bl	__Z11GetPrefBoolPKc
000000000041a9b4	mov	x2, x0
000000000041a9b8	mov	x0, x20
000000000041a9bc	bl	"_objc_msgSend$setIsGifTransparent:"
000000000041a9c0	adrp	x0, 525 ; 0x627000
000000000041a9c4	add	x0, x0, #0xdfb ; literal pool for: "tiffResolution"
000000000041a9c8	bl	__Z14GetPrefIntegerPKc
000000000041a9cc	sxtw	x2, w0
000000000041a9d0	mov	x0, x20
000000000041a9d4	bl	"_objc_msgSend$setTiffResolution:"
000000000041a9d8	adrp	x0, 511 ; 0x619000
000000000041a9dc	add	x0, x0, #0x432 ; literal pool for: "tiffColor"
000000000041a9e0	bl	__Z14GetPrefIntegerPKc
000000000041a9e4	mov	x2, x0
000000000041a9e8	mov	x0, x20
000000000041a9ec	bl	"_objc_msgSend$setTiffColor:"
000000000041a9f0	adrp	x0, 511 ; 0x619000
000000000041a9f4	add	x0, x0, #0x43c ; literal pool for: "tiffCompression"
000000000041a9f8	bl	__Z14GetPrefIntegerPKc
000000000041a9fc	mov	x2, x0
000000000041aa00	mov	x0, x20
000000000041aa04	bl	"_objc_msgSend$setTiffCompression:"
000000000041aa08	adrp	x0, 508 ; 0x616000
000000000041aa0c	add	x0, x0, #0xcae ; literal pool for: "paginatePDFs"
000000000041aa10	bl	__Z11GetPrefBoolPKc
000000000041aa14	mov	x2, x0
000000000041aa18	mov	x0, x20
000000000041aa1c	bl	"_objc_msgSend$setIsPdfPaginated:"
000000000041aa20	adrp	x0, 508 ; 0x616000
000000000041aa24	add	x0, x0, #0xcbb ; literal pool for: "embedMetadataInPDFs"
000000000041aa28	bl	__Z11GetPrefBoolPKc
000000000041aa2c	mov	x2, x0
000000000041aa30	mov	x0, x20
000000000041aa34	bl	"_objc_msgSend$setIsPdfEmbeddedWithCDXML:"
000000000041aa38	adrp	x0, 525 ; 0x627000
000000000041aa3c	add	x0, x0, #0xe0a ; literal pool for: "epsResolution"
000000000041aa40	bl	__Z14GetPrefIntegerPKc
000000000041aa44	sxtw	x2, w0
000000000041aa48	mov	x0, x20
000000000041aa4c	bl	"_objc_msgSend$setEpsResolution:"
; ... (truncated 1203 instructions)
```

### `PowerScale::PowerScale()`

- **符号原名**：`__ZN10PowerScaleC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：31 行

```asm
000000000041a570	sub	sp, sp, #0x40
000000000041a574	stp	x20, x19, [sp, #0x20]
000000000041a578	stp	x29, x30, [sp, #0x30]
000000000041a57c	add	x29, sp, #0x30
000000000041a580	mov	x19, x0
000000000041a584	adrp	x1, 536 ; 0x632000
000000000041a588	add	x1, x1, #0xb72 ; literal pool for: "Mass(kDa)"
000000000041a58c	add	x0, sp, #0x8
000000000041a590	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000041a594	add	x1, sp, #0x8
000000000041a598	mov	x0, x19
000000000041a59c	bl	__ZN12NumericScaleC2ENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000041a5a0	ldrsb	w8, [sp, #0x1f]
000000000041a5a4	tbz	w8, #0x1f, 0x41a5b0
000000000041a5a8	ldr	x0, [sp, #0x8]
000000000041a5ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000041a5b0	adrp	x8, 652 ; 0x6a6000
000000000041a5b4	add	x8, x8, #0xdc8
000000000041a5b8	str	x8, [x19]
000000000041a5bc	mov	x0, x19
000000000041a5c0	ldp	x29, x30, [sp, #0x30]
000000000041a5c4	ldp	x20, x19, [sp, #0x20]
000000000041a5c8	add	sp, sp, #0x40
000000000041a5cc	ret
000000000041a5d0	mov	x19, x0
000000000041a5d4	ldrsb	w8, [sp, #0x1f]
000000000041a5d8	tbz	w8, #0x1f, 0x41a5e4
000000000041a5dc	ldr	x0, [sp, #0x8]
000000000041a5e0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000041a5e4	mov	x0, x19
000000000041a5e8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PowerScale::~PowerScale()`

- **符号原名**：`__ZN10PowerScaleD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
000000000041a62c	stp	x20, x19, [sp, #-0x20]!
000000000041a630	stp	x29, x30, [sp, #0x10]
000000000041a634	add	x29, sp, #0x10
000000000041a638	mov	x19, x0
000000000041a63c	adrp	x8, 649 ; 0x6a3000
000000000041a640	add	x8, x8, #0xe08
000000000041a644	add	x8, x8, #0x10
000000000041a648	str	x8, [x0]
000000000041a64c	ldrsb	w8, [x0, #0x1f]
000000000041a650	tbz	w8, #0x1f, 0x41a65c
000000000041a654	ldr	x0, [x19, #0x8]
000000000041a658	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000041a65c	mov	x0, x19
000000000041a660	ldp	x29, x30, [sp, #0x10]
000000000041a664	ldp	x20, x19, [sp], #0x20
000000000041a668	ret
```

### `PowerScale::GetTextAtPosition(double) const`

- **符号原名**：`__ZNK10PowerScale17GetTextAtPositionEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
000000000041a5f0	sub	sp, sp, #0x20
000000000041a5f4	stp	x29, x30, [sp, #0x10]
000000000041a5f8	add	x29, sp, #0x10
000000000041a5fc	str	d0, [sp, #0x8]
000000000041a600	adrp	x1, 536 ; 0x632000
000000000041a604	add	x1, x1, #0xb7c ; literal pool for: "%.0f"
000000000041a608	add	x0, sp, #0x8
000000000041a60c	bl	0x5743cc ; symbol stub for: __ZN2cs8NumToStrERKdPKc
000000000041a610	ldp	x29, x30, [sp, #0x10]
000000000041a614	add	sp, sp, #0x20
000000000041a618	ret
```

