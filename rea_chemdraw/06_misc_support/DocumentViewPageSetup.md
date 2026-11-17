# 类反汇编规范：`DocumentViewPageSetup`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `DocumentViewPageSetup::DocumentViewPageSetup(CDDocumentView*, bool)` | 1 | Trivial/Inline |
| `DocumentViewPageSetup::~DocumentViewPageSetup()` | 1419 | Complex |
| `DocumentViewPageSetup::DocumentViewPageSetup(CDDocumentView*, bool)` | 122 | Complex |
| `DocumentViewPageSetup::SetupDocumentPage(cs::RectTemplate<double> const&, bool, short, short)` | 40 | Complex |
| `DocumentViewPageSetup::~DocumentViewPageSetup()` | 18 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `DocumentViewPageSetup::~DocumentViewPageSetup()`

- **符号原名**：`__ZN21DocumentViewPageSetupD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：1419 行

```asm
000000000048cfc0	b	__ZN21DocumentViewPageSetupD2Ev
-[CDDocumentView docScale]:
000000000048cfc4	sub	sp, sp, #0x80
000000000048cfc8	stp	d9, d8, [sp, #0x30]
000000000048cfcc	stp	x24, x23, [sp, #0x40]
000000000048cfd0	stp	x22, x21, [sp, #0x50]
000000000048cfd4	stp	x20, x19, [sp, #0x60]
000000000048cfd8	stp	x29, x30, [sp, #0x70]
000000000048cfdc	add	x29, sp, #0x70
000000000048cfe0	mov	x20, x0
000000000048cfe4	mov	x19, x8
000000000048cfe8	adrp	x8, 573 ; 0x6c9000
000000000048cfec	ldrsw	x23, [x8, #0x128]
000000000048cff0	ldr	x0, [x0, x23]
000000000048cff4	cbz	x0, 0x48d084
000000000048cff8	adrp	x8, 520 ; 0x694000
000000000048cffc	add	x8, x8, #0x790
000000000048d000	add	x8, x8, #0x10
000000000048d004	str	x8, [x19]
000000000048d008	adrp	x8, 573 ; 0x6ca000
000000000048d00c	add	x8, x8, #0xb18
000000000048d010	ldr	d8, [x8]
000000000048d014	str	d8, [x19, #0x8]
000000000048d018	str	xzr, [x19, #0x10]
000000000048d01c	str	wzr, [x19, #0x18]
000000000048d020	stp	xzr, xzr, [x19, #0x28]
000000000048d024	str	xzr, [x19, #0x20]
000000000048d028	bl	_objc_msgSend$mainPage
000000000048d02c	ldr	x8, [x0, #0x2b0]
000000000048d030	ldr	d0, [x8, #0x8]
000000000048d034	fdiv	d1, d0, d8
000000000048d038	movi	d2, #0000000000000000
000000000048d03c	fmul	d1, d1, d2
000000000048d040	stp	d1, d1, [x19, #0x20]
000000000048d044	str	d1, [x19, #0x30]
000000000048d048	str	d0, [x19, #0x8]
000000000048d04c	add	x8, sp, #0x10
000000000048d050	mov	x0, x20
000000000048d054	bl	_objc_msgSend$pageInternContentOffset
000000000048d058	ldr	q0, [sp, #0x10]
000000000048d05c	str	q0, [x19, #0x20]
000000000048d060	ldr	d0, [sp, #0x20]
000000000048d064	str	d0, [x19, #0x30]
000000000048d068	ldp	x29, x30, [sp, #0x70]
000000000048d06c	ldp	x20, x19, [sp, #0x60]
000000000048d070	ldp	x22, x21, [sp, #0x50]
000000000048d074	ldp	x24, x23, [sp, #0x40]
000000000048d078	ldp	d9, d8, [sp, #0x30]
000000000048d07c	add	sp, sp, #0x80
000000000048d080	ret
000000000048d084	mov	x21, x1
000000000048d088	adrp	x8, 571 ; 0x6c8000
000000000048d08c	ldr	x0, [x8, #0x860] ; Objc class ref: bad class ref
000000000048d090	bl	_objc_msgSend$currentHandler
000000000048d094	mov	x29, x29
000000000048d098	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000048d09c	mov	x22, x0
000000000048d0a0	adrp	x8, 551 ; 0x6b4000
000000000048d0a4	add	x8, x8, #0x798 ; Objc cfstring ref: @"bad cfstring ref"
000000000048d0a8	str	x8, [sp]
000000000048d0ac	adrp	x4, 551 ; 0x6b4000
000000000048d0b0	add	x4, x4, #0x778 ; Objc cfstring ref: @"bad cfstring ref"
000000000048d0b4	adrp	x6, 548 ; 0x6b1000
000000000048d0b8	add	x6, x6, #0x4b8 ; Objc cfstring ref: @"bad cfstring ref"
000000000048d0bc	mov	x2, x21
000000000048d0c0	mov	x3, x20
000000000048d0c4	mov	w5, #0x277
000000000048d0c8	bl	"_objc_msgSend$handleFailureInMethod:object:file:lineNumber:description:"
000000000048d0cc	mov	x0, x22
000000000048d0d0	bl	0x575fd4 ; symbol stub for: _objc_release
000000000048d0d4	ldr	x0, [x20, x23]
000000000048d0d8	b	0x48cff8
000000000048d0dc	mov	x19, x0
000000000048d0e0	mov	x0, x22
000000000048d0e4	bl	0x575fd4 ; symbol stub for: _objc_release
000000000048d0e8	mov	x0, x19
000000000048d0ec	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[CDDocumentView showErrorHighlightingOnObjects:]:
000000000048d0f0	stp	x22, x21, [sp, #-0x30]!
000000000048d0f4	stp	x20, x19, [sp, #0x10]
000000000048d0f8	stp	x29, x30, [sp, #0x20]
000000000048d0fc	add	x29, sp, #0x20
000000000048d100	ldp	x8, x9, [x2]
000000000048d104	cmp	x8, x9
000000000048d108	b.eq	0x48d164
000000000048d10c	mov	x19, x2
000000000048d110	adrp	x0, 416 ; 0x62d000
000000000048d114	add	x0, x0, #0x4cd ; literal pool for: "showChemicalWarnings"
000000000048d118	bl	__Z11GetPrefBoolPKc
000000000048d11c	cbz	w0, 0x48d164
000000000048d120	adrp	x20, 639 ; 0x70c000
000000000048d124	add	x20, x20, #0x768
000000000048d128	ldrh	w8, [x20]
000000000048d12c	add	w9, w8, #0x1
000000000048d130	strh	w9, [x20]
000000000048d134	ldp	x21, x19, [x19]
000000000048d138	cmp	x21, x19
000000000048d13c	b.eq	0x48d160
000000000048d140	ldr	x0, [x21]
000000000048d144	mov	w1, #0x0
000000000048d148	bl	__ZN8CDObject15SetIgnoreErrorsEb
000000000048d14c	add	x21, x21, #0x8
000000000048d150	cmp	x21, x19
000000000048d154	b.ne	0x48d140
000000000048d158	ldrh	w8, [x20]
000000000048d15c	sub	w8, w8, #0x1
000000000048d160	strh	w8, [x20]
000000000048d164	ldp	x29, x30, [sp, #0x20]
000000000048d168	ldp	x20, x19, [sp, #0x10]
000000000048d16c	ldp	x22, x21, [sp], #0x30
000000000048d170	ret
000000000048d174	ldrh	w8, [x20]
000000000048d178	sub	w8, w8, #0x1
000000000048d17c	strh	w8, [x20]
000000000048d180	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[CDDocumentView hideErrorHighlightingOnObjects:]:
000000000048d184	stp	x28, x27, [sp, #-0x60]!
000000000048d188	stp	x26, x25, [sp, #0x10]
000000000048d18c	stp	x24, x23, [sp, #0x20]
000000000048d190	stp	x22, x21, [sp, #0x30]
000000000048d194	stp	x20, x19, [sp, #0x40]
000000000048d198	stp	x29, x30, [sp, #0x50]
000000000048d19c	add	x29, sp, #0x50
000000000048d1a0	mov	x19, x8
000000000048d1a4	stp	xzr, xzr, [x8]
000000000048d1a8	str	xzr, [x8, #0x10]
000000000048d1ac	ldr	x8, [x2, #0x10]
000000000048d1b0	cbz	x8, 0x48d2f0
000000000048d1b4	mov	x20, x2
000000000048d1b8	adrp	x0, 416 ; 0x62d000
000000000048d1bc	add	x0, x0, #0x4cd ; literal pool for: "showChemicalWarnings"
000000000048d1c0	bl	__Z11GetPrefBoolPKc
000000000048d1c4	cbz	w0, 0x48d2f0
000000000048d1c8	adrp	x23, 639 ; 0x70c000
000000000048d1cc	add	x23, x23, #0x768
000000000048d1d0	ldrh	w8, [x23]
000000000048d1d4	add	w9, w8, #0x1
000000000048d1d8	strh	w9, [x23]
000000000048d1dc	ldr	x26, [x20], #0x8
000000000048d1e0	cmp	x26, x20
000000000048d1e4	b.eq	0x48d2ec
000000000048d1e8	add	x21, x19, #0x10
000000000048d1ec	mov	x24, #0x7ffffffffffffff8
000000000048d1f0	mov	x25, #0x1fffffffffffffff
000000000048d1f4	ldr	x22, [x26, #0x20]
000000000048d1f8	mov	x0, x22
000000000048d1fc	bl	__ZNK8CDObject14IsErrorIgnoredEv
000000000048d200	tbnz	w0, #0x0, 0x48d2ac
000000000048d204	ldp	x8, x9, [x19, #0x8]
000000000048d208	cmp	x8, x9
000000000048d20c	b.eq	0x48d21c
000000000048d210	str	x22, [x8], #0x8
000000000048d214	str	x8, [x19, #0x8]
000000000048d218	b	0x48d2a0
000000000048d21c	ldr	x9, [x19]
000000000048d220	sub	x8, x8, x9
000000000048d224	asr	x27, x8, #3
000000000048d228	add	x9, x27, #0x1
000000000048d22c	lsr	x10, x9, #61
000000000048d230	cbnz	x10, 0x48d30c
000000000048d234	asr	x10, x8, #2
000000000048d238	cmp	x10, x9
000000000048d23c	csel	x9, x10, x9, hi
000000000048d240	cmp	x8, x24
000000000048d244	csel	x1, x9, x25, lo
000000000048d248	cbz	x1, 0x48d258
000000000048d24c	mov	x0, x21
000000000048d250	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP8CDObjectEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000048d254	b	0x48d25c
000000000048d258	mov	x0, #0x0
000000000048d25c	add	x9, x0, x27, lsl #3
000000000048d260	mov	x10, x9
000000000048d264	str	x22, [x10], #0x8
000000000048d268	ldp	x11, x8, [x19]
000000000048d26c	cmp	x8, x11
000000000048d270	b.eq	0x48d288
000000000048d274	ldr	x12, [x8, #-0x8]!
000000000048d278	str	x12, [x9, #-0x8]!
000000000048d27c	cmp	x8, x11
000000000048d280	b.ne	0x48d274
000000000048d284	ldr	x8, [x19]
000000000048d288	add	x11, x0, x1, lsl #3
000000000048d28c	stp	x9, x10, [x19]
000000000048d290	str	x11, [x19, #0x10]
000000000048d294	cbz	x8, 0x48d2a0
000000000048d298	mov	x0, x8
000000000048d29c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000048d2a0	mov	x0, x22
000000000048d2a4	mov	w1, #0x1
000000000048d2a8	bl	__ZN8CDObject15SetIgnoreErrorsEb
000000000048d2ac	ldr	x9, [x26, #0x8]
000000000048d2b0	cbz	x9, 0x48d2c4
000000000048d2b4	mov	x8, x9
000000000048d2b8	ldr	x9, [x9]
000000000048d2bc	cbnz	x9, 0x48d2b4
000000000048d2c0	b	0x48d2d8
000000000048d2c4	ldr	x8, [x26, #0x10]
000000000048d2c8	ldr	x9, [x8]
000000000048d2cc	cmp	x9, x26
000000000048d2d0	mov	x26, x8
000000000048d2d4	b.ne	0x48d2c4
000000000048d2d8	mov	x26, x8
000000000048d2dc	cmp	x8, x20
000000000048d2e0	b.ne	0x48d1f4
000000000048d2e4	ldrh	w8, [x23]
000000000048d2e8	sub	w8, w8, #0x1
000000000048d2ec	strh	w8, [x23]
000000000048d2f0	ldp	x29, x30, [sp, #0x50]
000000000048d2f4	ldp	x20, x19, [sp, #0x40]
000000000048d2f8	ldp	x22, x21, [sp, #0x30]
000000000048d2fc	ldp	x24, x23, [sp, #0x20]
000000000048d300	ldp	x26, x25, [sp, #0x10]
000000000048d304	ldp	x28, x27, [sp], #0x60
000000000048d308	ret
000000000048d30c	mov	x0, x19
000000000048d310	bl	__ZNKSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
000000000048d314	brk	#0x1
000000000048d318	mov	x20, x0
000000000048d31c	b	0x48d334
000000000048d320	b	0x48d324
000000000048d324	mov	x20, x0
000000000048d328	ldrh	w8, [x23]
000000000048d32c	sub	w8, w8, #0x1
000000000048d330	strh	w8, [x23]
000000000048d334	ldr	x0, [x19]
000000000048d338	cbz	x0, 0x48d344
000000000048d33c	str	x0, [x19, #0x8]
000000000048d340	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000048d344	mov	x0, x20
000000000048d348	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[CDDocumentView internPointWithPoint:fromView:]:
000000000048d34c	stp	x20, x19, [sp, #-0x20]!
000000000048d350	stp	x29, x30, [sp, #0x10]
000000000048d354	add	x29, sp, #0x10
000000000048d358	mov	x19, x0
000000000048d35c	mov	x20, x8
000000000048d360	bl	"_objc_msgSend$convertPoint:fromView:"
000000000048d364	mov	x8, x20
000000000048d368	mov	x0, x19
000000000048d36c	ldp	x29, x30, [sp, #0x10]
000000000048d370	ldp	x20, x19, [sp], #0x20
000000000048d374	b	"_objc_msgSend$internPointWithLocalPoint:"
-[CDDocumentView internPointWithLocalPoint:]:
000000000048d378	sub	sp, sp, #0x70
000000000048d37c	stp	d9, d8, [sp, #0x40]
000000000048d380	stp	x20, x19, [sp, #0x50]
000000000048d384	stp	x29, x30, [sp, #0x60]
000000000048d388	add	x29, sp, #0x60
000000000048d38c	fmov	d8, d1
000000000048d390	fmov	d9, d0
; ... (truncated 1169 instructions)
```

### `DocumentViewPageSetup::DocumentViewPageSetup(CDDocumentView*, bool)`

- **符号原名**：`__ZN21DocumentViewPageSetupC2EP14CDDocumentViewb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：122 行

```asm
000000000048e5d0	sub	sp, sp, #0x80
000000000048e5d4	stp	d11, d10, [sp, #0x20]
000000000048e5d8	stp	d9, d8, [sp, #0x30]
000000000048e5dc	stp	x24, x23, [sp, #0x40]
000000000048e5e0	stp	x22, x21, [sp, #0x50]
000000000048e5e4	stp	x20, x19, [sp, #0x60]
000000000048e5e8	stp	x29, x30, [sp, #0x70]
000000000048e5ec	add	x29, sp, #0x70
000000000048e5f0	mov	x21, x2
000000000048e5f4	mov	x20, x0
000000000048e5f8	mov	x0, x1
000000000048e5fc	bl	0x575fe0 ; symbol stub for: _objc_retain
000000000048e600	mov	x19, x0
000000000048e604	bl	_objc_msgSend$document
000000000048e608	mov	x29, x29
000000000048e60c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000048e610	mov	x22, x0
000000000048e614	bl	_objc_msgSend$documentModel
000000000048e618	mov	x23, x0
000000000048e61c	mov	x0, x22
000000000048e620	bl	0x575fd4 ; symbol stub for: _objc_release
000000000048e624	str	x23, [x20]
000000000048e628	strb	w21, [x20, #0x8]
000000000048e62c	mov	x0, x19
000000000048e630	bl	_objc_msgSend$mode
000000000048e634	str	x0, [x20, #0x10]
000000000048e638	mov	x0, x19
000000000048e63c	bl	_objc_msgSend$document
000000000048e640	mov	x29, x29
000000000048e644	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000048e648	mov	x21, x0
000000000048e64c	bl	_objc_msgSend$mainPage
000000000048e650	ldr	q0, [x0, #0x290]
000000000048e654	stur	q0, [x20, #0x18]
000000000048e658	ldr	q0, [x0, #0x2a0]
000000000048e65c	stur	q0, [x20, #0x28]
000000000048e660	mov	x0, x21
000000000048e664	bl	0x575fd4 ; symbol stub for: _objc_release
000000000048e668	mov	x0, x19
000000000048e66c	bl	_objc_msgSend$document
000000000048e670	mov	x29, x29
000000000048e674	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000048e678	mov	x21, x0
000000000048e67c	bl	_objc_msgSend$documentModel
000000000048e680	bl	__ZNK12DocumentBase13IsSizeInPagesEv
000000000048e684	mov	x22, x0
000000000048e688	mov	x0, x21
000000000048e68c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000048e690	strb	w22, [x20, #0x38]
000000000048e694	mov	x0, x19
000000000048e698	bl	_objc_msgSend$document
000000000048e69c	mov	x29, x29
000000000048e6a0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000048e6a4	mov	x21, x0
000000000048e6a8	bl	_objc_msgSend$documentModel
000000000048e6ac	ldr	w22, [x0, #0x220]
000000000048e6b0	mov	x0, x21
000000000048e6b4	bl	0x575fd4 ; symbol stub for: _objc_release
000000000048e6b8	strh	w22, [x20, #0x3a]
000000000048e6bc	mov	x0, x19
000000000048e6c0	bl	_objc_msgSend$document
000000000048e6c4	mov	x29, x29
000000000048e6c8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000048e6cc	mov	x21, x0
000000000048e6d0	bl	_objc_msgSend$documentModel
000000000048e6d4	ldr	w22, [x0, #0x21c]
000000000048e6d8	mov	x0, x21
000000000048e6dc	bl	0x575fd4 ; symbol stub for: _objc_release
000000000048e6e0	strh	w22, [x20, #0x3c]
000000000048e6e4	ldr	x8, [x20, #0x10]
000000000048e6e8	cmp	x8, #0x2
000000000048e6ec	b.ne	0x48e748
000000000048e6f0	mov	x0, x19
000000000048e6f4	bl	_objc_msgSend$intrinsicContentSize
000000000048e6f8	fmov	d9, d0
000000000048e6fc	fmov	d8, d1
000000000048e700	ldr	x0, [x20]
000000000048e704	bl	__ZN12DocumentBase11GetMainPageEv
000000000048e708	ldr	x8, [x0, #0x2b0]
000000000048e70c	ldr	d10, [x8, #0x8]
000000000048e710	ldr	x0, [x20]
000000000048e714	bl	__ZN12DocumentBase11GetMainPageEv
000000000048e718	fmul	d0, d9, d10
000000000048e71c	ldr	x8, [x0, #0x2b0]
000000000048e720	ldr	d1, [x8, #0x8]
000000000048e724	fmul	d1, d8, d1
000000000048e728	stp	xzr, xzr, [sp]
000000000048e72c	stp	d1, d0, [sp, #0x10]
000000000048e730	mov	x1, sp
000000000048e734	mov	x0, x20
000000000048e738	mov	w2, #0x0
000000000048e73c	mov	w3, #0x1
000000000048e740	mov	w4, #0x1
000000000048e744	bl	__ZN21DocumentViewPageSetup17SetupDocumentPageERKN2cs12RectTemplateIdEEbss
000000000048e748	mov	x0, x19
000000000048e74c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000048e750	mov	x0, x20
000000000048e754	ldp	x29, x30, [sp, #0x70]
000000000048e758	ldp	x20, x19, [sp, #0x60]
000000000048e75c	ldp	x22, x21, [sp, #0x50]
000000000048e760	ldp	x24, x23, [sp, #0x40]
000000000048e764	ldp	d9, d8, [sp, #0x30]
000000000048e768	ldp	d11, d10, [sp, #0x20]
000000000048e76c	add	sp, sp, #0x80
000000000048e770	ret
000000000048e774	b	0x48e7a4
000000000048e778	b	0x48e794
000000000048e77c	b	0x48e794
000000000048e780	b	0x48e794
000000000048e784	mov	x20, x0
000000000048e788	mov	x0, x22
000000000048e78c	b	0x48e79c
000000000048e790	b	0x48e7a4
000000000048e794	mov	x20, x0
000000000048e798	mov	x0, x21
000000000048e79c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000048e7a0	b	0x48e7a8
000000000048e7a4	mov	x20, x0
000000000048e7a8	mov	x0, x19
000000000048e7ac	bl	0x575fd4 ; symbol stub for: _objc_release
000000000048e7b0	mov	x0, x20
000000000048e7b4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentViewPageSetup::SetupDocumentPage(cs::RectTemplate<double> const&, bool, short, short)`

- **符号原名**：`__ZN21DocumentViewPageSetup17SetupDocumentPageERKN2cs12RectTemplateIdEEbss`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
000000000048e7b8	sub	sp, sp, #0x40
000000000048e7bc	stp	x22, x21, [sp, #0x10]
000000000048e7c0	stp	x20, x19, [sp, #0x20]
000000000048e7c4	stp	x29, x30, [sp, #0x30]
000000000048e7c8	add	x29, sp, #0x30
000000000048e7cc	mov	x19, x4
000000000048e7d0	mov	x20, x3
000000000048e7d4	mov	x22, x1
000000000048e7d8	mov	x21, x0
000000000048e7dc	ldrb	w8, [x0, #0x8]
000000000048e7e0	ldr	x0, [x0]
000000000048e7e4	cbz	w8, 0x48e7f4
000000000048e7e8	mov	x1, x22
000000000048e7ec	bl	__ZN12DocumentBase11SetPageRectERKN2cs12RectTemplateIdEE
000000000048e7f0	b	0x48e80c
000000000048e7f4	ldp	q0, q1, [x22]
000000000048e7f8	stp	q0, q1, [x0, #0x240]
000000000048e7fc	ldr	x0, [x21]
000000000048e800	bl	__ZN12DocumentBase11GetMainPageEv
000000000048e804	ldp	q1, q0, [x22]
000000000048e808	stp	q1, q0, [x0, #0x290]
000000000048e80c	ldr	x1, [x21]
000000000048e810	mov	x0, sp
000000000048e814	bl	__ZN12UndoDisablerC1EP12DocumentBase
000000000048e818	ldr	x0, [x21]
000000000048e81c	mov	x1, x20
000000000048e820	mov	x2, x19
000000000048e824	bl	__ZN12DocumentBase14SetSizeInPagesEjj
000000000048e828	mov	x0, sp
000000000048e82c	bl	__ZN12UndoDisablerD1Ev
000000000048e830	ldp	x29, x30, [sp, #0x30]
000000000048e834	ldp	x20, x19, [sp, #0x20]
000000000048e838	ldp	x22, x21, [sp, #0x10]
000000000048e83c	add	sp, sp, #0x40
000000000048e840	ret
000000000048e844	mov	x19, x0
000000000048e848	mov	x0, sp
000000000048e84c	bl	__ZN12UndoDisablerD1Ev
000000000048e850	mov	x0, x19
000000000048e854	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentViewPageSetup::~DocumentViewPageSetup()`

- **符号原名**：`__ZN21DocumentViewPageSetupD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
000000000048e858	stp	x20, x19, [sp, #-0x20]!
000000000048e85c	stp	x29, x30, [sp, #0x10]
000000000048e860	add	x29, sp, #0x10
000000000048e864	mov	x19, x0
000000000048e868	ldr	x8, [x0, #0x10]
000000000048e86c	cmp	x8, #0x2
000000000048e870	b.ne	0x48e88c
000000000048e874	add	x1, x19, #0x18
000000000048e878	ldrsh	w3, [x19, #0x3a]
000000000048e87c	ldrsh	w4, [x19, #0x3c]
000000000048e880	mov	x0, x19
000000000048e884	mov	w2, #0x0
000000000048e888	bl	__ZN21DocumentViewPageSetup17SetupDocumentPageERKN2cs12RectTemplateIdEEbss
000000000048e88c	mov	x0, x19
000000000048e890	ldp	x29, x30, [sp, #0x10]
000000000048e894	ldp	x20, x19, [sp], #0x20
000000000048e898	ret
000000000048e89c	bl	___clang_call_terminate
```

