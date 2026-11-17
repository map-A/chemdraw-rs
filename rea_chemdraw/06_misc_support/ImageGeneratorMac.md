# 类反汇编规范：`ImageGeneratorMac`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：12

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ImageGeneratorMac::GeneratePDFFromObjects(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const` | 75 | Complex |
| `ImageGeneratorMac::GeneratePDFFromDocument(CDDocument*) const` | 117 | Complex |
| `ImageGeneratorMac::GeneratePDFFromObjects(CdSelection const&) const` | 48 | Complex |
| `ImageGeneratorMac::GeneratePNGFromObjectsSelf(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const` | 61 | Complex |
| `ImageGeneratorMac::MakeGenerator() const` | 43 | Complex |
| `ImageGeneratorMac::GenerateJPEGFromObjectsSelf(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const` | 61 | Complex |
| `ImageGeneratorMac::GenerateBMPFromObjectsSelf(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const` | 61 | Complex |
| `ImageGeneratorMac::GenerateTIFFFromObjectsSelf(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const` | 9 | Medium |
| `ImageGeneratorMac::GenerateTIFFUsingNSBitmap(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const` | 140 | Complex |
| `ImageGeneratorMac::GenerateGIFFromObjectsSelf(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const` | 61 | Complex |
| `ImageGeneratorMac::~ImageGeneratorMac()` | 1 | Trivial/Inline |
| `ImageGeneratorMac::~ImageGeneratorMac()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ImageGeneratorMac::GenerateTIFFUsingNSBitmap(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const`

- **符号原名**：`__ZNK17ImageGeneratorMac25GenerateTIFFUsingNSBitmapERK11CdSelectionRNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：140 行

```asm
00000000004bb73c	sub	sp, sp, #0x60
00000000004bb740	stp	x24, x23, [sp, #0x20]
00000000004bb744	stp	x22, x21, [sp, #0x30]
00000000004bb748	stp	x20, x19, [sp, #0x40]
00000000004bb74c	stp	x29, x30, [sp, #0x50]
00000000004bb750	add	x29, sp, #0x50
00000000004bb754	mov	x21, x2
00000000004bb758	mov	x20, x1
00000000004bb75c	mov	x22, x0
00000000004bb760	adrp	x8, 447 ; 0x67a000
00000000004bb764	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000004bb768	ldr	x8, [x8]
00000000004bb76c	str	x8, [sp, #0x18]
00000000004bb770	bl	__ZNK17ImageGeneratorMac13MakeGeneratorEv
00000000004bb774	mov	x29, x29
00000000004bb778	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000004bb77c	mov	x19, x0
00000000004bb780	ldr	d0, [x22, #0x10]
00000000004bb784	mov	x8, #0x4052000000000000
00000000004bb788	fmov	d1, x8
00000000004bb78c	fdiv	d0, d1, d0
00000000004bb790	adrp	x8, 527 ; 0x6ca000
00000000004bb794	add	x8, x8, #0xb18
00000000004bb798	ldr	d1, [x8]
00000000004bb79c	fmul	d0, d0, d1
00000000004bb7a0	bl	"_objc_msgSend$setScale:"
00000000004bb7a4	ldr	w8, [x22, #0x28]
00000000004bb7a8	cmp	w8, #0x2
00000000004bb7ac	cset	w4, eq
00000000004bb7b0	adrp	x8, 445 ; 0x678000
00000000004bb7b4	ldr	x8, [x8, #0x5f8] ; literal pool symbol address: _NSDeviceRGBColorSpace
00000000004bb7b8	adrp	x9, 445 ; 0x678000
00000000004bb7bc	ldr	x9, [x9, #0x5f0] ; literal pool symbol address: _NSDeviceCMYKColorSpace
00000000004bb7c0	csel	x8, x8, x9, eq
00000000004bb7c4	ldr	x6, [x8]
00000000004bb7c8	mov	x0, x19
00000000004bb7cc	mov	x2, x20
00000000004bb7d0	mov	w3, #0x4
00000000004bb7d4	mov	w5, #0x0
00000000004bb7d8	bl	"_objc_msgSend$bitmapImageRepWithObjects:samplesPerPixel:hasAlpha:isPlanar:colorSpaceName:"
00000000004bb7dc	mov	x29, x29
00000000004bb7e0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000004bb7e4	mov	x20, x0
00000000004bb7e8	adrp	x0, 350 ; 0x619000
00000000004bb7ec	add	x0, x0, #0x43c ; literal pool for: "tiffCompression"
00000000004bb7f0	bl	__Z14GetPrefIntegerPKc
00000000004bb7f4	sub	w8, w0, #0x2
00000000004bb7f8	cmp	w8, #0x4
00000000004bb7fc	b.hs	0x4bb810
00000000004bb800	adrp	x9, 225 ; 0x59c000
00000000004bb804	add	x9, x9, #0xc98
00000000004bb808	ldr	x22, [x9, w8, sxtw #3]
00000000004bb80c	b	0x4bb814
00000000004bb810	mov	w22, #0x1
00000000004bb814	movi	d0, #0000000000000000
00000000004bb818	mov	x0, x20
00000000004bb81c	mov	x2, x22
00000000004bb820	bl	"_objc_msgSend$setCompression:factor:"
00000000004bb824	adrp	x8, 445 ; 0x678000
00000000004bb828	ldr	x8, [x8, #0x668] ; literal pool symbol address: _NSImageCompressionMethod
00000000004bb82c	ldr	x8, [x8]
00000000004bb830	str	x8, [sp, #0x8]
00000000004bb834	adrp	x8, 525 ; 0x6c8000
00000000004bb838	ldr	x0, [x8, #0x830] ; Objc class ref: bad class ref
00000000004bb83c	mov	x2, x22
00000000004bb840	bl	"_objc_msgSend$numberWithUnsignedInteger:"
00000000004bb844	mov	x29, x29
00000000004bb848	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000004bb84c	mov	x23, x0
00000000004bb850	str	x0, [sp, #0x10]
00000000004bb854	adrp	x8, 525 ; 0x6c8000
00000000004bb858	ldr	x0, [x8, #0x828] ; Objc class ref: bad class ref
00000000004bb85c	add	x2, sp, #0x10
00000000004bb860	add	x3, sp, #0x8
00000000004bb864	mov	w4, #0x1
00000000004bb868	bl	"_objc_msgSend$dictionaryWithObjects:forKeys:count:"
00000000004bb86c	mov	x29, x29
00000000004bb870	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000004bb874	mov	x22, x0
00000000004bb878	mov	x0, x23
00000000004bb87c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bb880	mov	x0, x20
00000000004bb884	mov	x2, #0x0
00000000004bb888	mov	x3, x22
00000000004bb88c	bl	"_objc_msgSend$representationUsingType:properties:"
00000000004bb890	mov	x29, x29
00000000004bb894	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000004bb898	bl	0x575fec ; symbol stub for: _objc_retainAutorelease
00000000004bb89c	mov	x23, x0
00000000004bb8a0	bl	_objc_msgSend$bytes
00000000004bb8a4	mov	x24, x0
00000000004bb8a8	mov	x0, x23
00000000004bb8ac	bl	_objc_msgSend$length
00000000004bb8b0	mov	x2, x0
00000000004bb8b4	mov	x0, x21
00000000004bb8b8	mov	x1, x24
00000000004bb8bc	bl	0x57565c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000004bb8c0	mov	x0, x23
00000000004bb8c4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bb8c8	mov	x0, x22
00000000004bb8cc	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bb8d0	mov	x0, x20
00000000004bb8d4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bb8d8	mov	x0, x19
00000000004bb8dc	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bb8e0	ldr	x8, [sp, #0x18]
00000000004bb8e4	adrp	x9, 447 ; 0x67a000
00000000004bb8e8	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000004bb8ec	ldr	x9, [x9]
00000000004bb8f0	cmp	x9, x8
00000000004bb8f4	b.ne	0x4bb910
00000000004bb8f8	ldp	x29, x30, [sp, #0x50]
00000000004bb8fc	ldp	x20, x19, [sp, #0x40]
00000000004bb900	ldp	x22, x21, [sp, #0x30]
00000000004bb904	ldp	x24, x23, [sp, #0x20]
00000000004bb908	add	sp, sp, #0x60
00000000004bb90c	ret
00000000004bb910	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000004bb914	mov	x21, x0
00000000004bb918	b	0x4bb94c
00000000004bb91c	mov	x21, x0
00000000004bb920	mov	x0, x23
00000000004bb924	b	0x4bb950
00000000004bb928	b	0x4bb938
00000000004bb92c	b	0x4bb930
00000000004bb930	mov	x21, x0
00000000004bb934	b	0x4bb95c
00000000004bb938	mov	x21, x0
00000000004bb93c	b	0x4bb954
00000000004bb940	mov	x21, x0
00000000004bb944	mov	x0, x23
00000000004bb948	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bb94c	mov	x0, x22
00000000004bb950	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bb954	mov	x0, x20
00000000004bb958	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bb95c	mov	x0, x19
00000000004bb960	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bb964	mov	x0, x21
00000000004bb968	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ImageGeneratorMac::GeneratePDFFromDocument(CDDocument*) const`

- **符号原名**：`__ZNK17ImageGeneratorMac23GeneratePDFFromDocumentEP10CDDocument`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：117 行

```asm
00000000004bb0fc	sub	sp, sp, #0x60
00000000004bb100	stp	x26, x25, [sp, #0x10]
00000000004bb104	stp	x24, x23, [sp, #0x20]
00000000004bb108	stp	x22, x21, [sp, #0x30]
00000000004bb10c	stp	x20, x19, [sp, #0x40]
00000000004bb110	stp	x29, x30, [sp, #0x50]
00000000004bb114	add	x29, sp, #0x50
00000000004bb118	mov	x21, x0
00000000004bb11c	mov	x0, x1
00000000004bb120	bl	0x575fe0 ; symbol stub for: _objc_retain
00000000004bb124	mov	x19, x0
00000000004bb128	adrp	x8, 525 ; 0x6c8000
00000000004bb12c	ldr	x0, [x8, #0x930] ; Objc class ref: bad class ref
00000000004bb130	bl	0x575ed8 ; symbol stub for: _objc_alloc
00000000004bb134	mov	x2, x19
00000000004bb138	bl	"_objc_msgSend$initWithDocument:"
00000000004bb13c	mov	x20, x0
00000000004bb140	ldrb	w2, [x21, #0x20]
00000000004bb144	bl	"_objc_msgSend$setIsPaginated:"
00000000004bb148	ldr	w2, [x21, #0x24]
00000000004bb14c	mov	x0, x20
00000000004bb150	bl	"_objc_msgSend$setBondQuality:"
00000000004bb154	str	xzr, [sp, #0x8]
00000000004bb158	add	x2, sp, #0x8
00000000004bb15c	mov	x0, x20
00000000004bb160	bl	"_objc_msgSend$generatePDFData:"
00000000004bb164	mov	x29, x29
00000000004bb168	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000004bb16c	mov	x22, x0
00000000004bb170	ldr	x0, [sp, #0x8]
00000000004bb174	bl	0x575fe0 ; symbol stub for: _objc_retain
00000000004bb178	mov	x21, x0
00000000004bb17c	cmp	x22, #0x0
00000000004bb180	ccmp	x0, #0x0, #0x4, eq
00000000004bb184	b.eq	0x4bb224
00000000004bb188	adrp	x8, 525 ; 0x6c8000
00000000004bb18c	ldr	x23, [x8, #0x778] ; Objc class ref: bad class ref
00000000004bb190	mov	x0, x21
00000000004bb194	bl	0x575fa4 ; symbol stub for: _objc_opt_class
00000000004bb198	bl	0x5730b8 ; symbol stub for: _NSStringFromClass
00000000004bb19c	mov	x29, x29
00000000004bb1a0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000004bb1a4	mov	x24, x0
00000000004bb1a8	str	x0, [sp]
00000000004bb1ac	adrp	x2, 505 ; 0x6b4000
00000000004bb1b0	add	x2, x2, #0xbb8 ; Objc cfstring ref: @"bad cfstring ref"
00000000004bb1b4	mov	x0, x23
00000000004bb1b8	bl	"_objc_msgSend$stringWithFormat:"
00000000004bb1bc	mov	x29, x29
00000000004bb1c0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000004bb1c4	mov	x23, x0
00000000004bb1c8	mov	x0, x24
00000000004bb1cc	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bb1d0	mov	x0, x21
00000000004bb1d4	bl	_objc_msgSend$localizedDescription
00000000004bb1d8	mov	x29, x29
00000000004bb1dc	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000004bb1e0	mov	x24, x0
00000000004bb1e4	adrp	x8, 525 ; 0x6c8000
00000000004bb1e8	ldr	x0, [x8, #0xc28] ; Objc class ref: bad class ref
00000000004bb1ec	mov	x2, x23
00000000004bb1f0	mov	x3, x24
00000000004bb1f4	mov	x4, #0x0
00000000004bb1f8	bl	"_objc_msgSend$exceptionWithName:reason:userInfo:"
00000000004bb1fc	mov	x29, x29
00000000004bb200	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000004bb204	mov	x25, x0
00000000004bb208	bl	_objc_msgSend$throwAsStdException
00000000004bb20c	mov	x0, x25
00000000004bb210	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bb214	mov	x0, x24
00000000004bb218	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bb21c	mov	x0, x23
00000000004bb220	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bb224	mov	x0, x21
00000000004bb228	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bb22c	mov	x0, x20
00000000004bb230	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bb234	mov	x0, x19
00000000004bb238	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bb23c	mov	x0, x22
00000000004bb240	ldp	x29, x30, [sp, #0x50]
00000000004bb244	ldp	x20, x19, [sp, #0x40]
00000000004bb248	ldp	x22, x21, [sp, #0x30]
00000000004bb24c	ldp	x24, x23, [sp, #0x20]
00000000004bb250	ldp	x26, x25, [sp, #0x10]
00000000004bb254	add	sp, sp, #0x60
00000000004bb258	b	0x575f14 ; symbol stub for: _objc_autoreleaseReturnValue
00000000004bb25c	mov	x22, x0
00000000004bb260	mov	x0, x25
00000000004bb264	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bb268	b	0x4bb270
00000000004bb26c	mov	x22, x0
00000000004bb270	mov	x0, x24
00000000004bb274	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bb278	b	0x4bb280
00000000004bb27c	mov	x22, x0
00000000004bb280	mov	x0, x23
00000000004bb284	b	0x4bb290
00000000004bb288	mov	x22, x0
00000000004bb28c	mov	x0, x24
00000000004bb290	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bb294	b	0x4bb29c
00000000004bb298	mov	x22, x0
00000000004bb29c	mov	x0, x21
00000000004bb2a0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bb2a4	b	0x4bb2b0
00000000004bb2a8	b	0x4bb2ac
00000000004bb2ac	mov	x22, x0
00000000004bb2b0	mov	x0, x20
00000000004bb2b4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bb2b8	b	0x4bb2c0
00000000004bb2bc	mov	x22, x0
00000000004bb2c0	mov	x0, x19
00000000004bb2c4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bb2c8	mov	x0, x22
00000000004bb2cc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ImageGeneratorMac::GeneratePDFFromObjects(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const`

- **符号原名**：`__ZNK17ImageGeneratorMac22GeneratePDFFromObjectsERK11CdSelectionRNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：75 行

```asm
00000000004bafd0	stp	x24, x23, [sp, #-0x40]!
00000000004bafd4	stp	x22, x21, [sp, #0x10]
00000000004bafd8	stp	x20, x19, [sp, #0x20]
00000000004bafdc	stp	x29, x30, [sp, #0x30]
00000000004bafe0	add	x29, sp, #0x30
00000000004bafe4	mov	x21, x2
00000000004bafe8	mov	x24, x1
00000000004bafec	mov	x23, x0
00000000004baff0	bl	0x575f08 ; symbol stub for: _objc_autoreleasePoolPush
00000000004baff4	mov	x19, x0
00000000004baff8	adrp	x8, 526 ; 0x6c8000
00000000004baffc	ldr	x20, [x8, #0x9a0] ; Objc class ref: bad class ref
00000000004bb000	mov	x0, x24
00000000004bb004	bl	__ZNK11CdSelection11GetDocumentEv
00000000004bb008	mov	x2, x0
00000000004bb00c	mov	x0, x20
00000000004bb010	bl	"_objc_msgSend$CDDocumentForDocument:"
00000000004bb014	mov	x29, x29
00000000004bb018	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000004bb01c	mov	x22, x0
00000000004bb020	cbz	x0, 0x4bb040
00000000004bb024	mov	x20, #0x0
00000000004bb028	mov	x0, x23
00000000004bb02c	mov	x1, x22
00000000004bb030	bl	__ZNK17ImageGeneratorMac23GeneratePDFFromDocumentEP10CDDocument
00000000004bb034	mov	x29, x29
00000000004bb038	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000004bb03c	b	0x4bb058
00000000004bb040	mov	x20, #0x0
00000000004bb044	mov	x0, x23
00000000004bb048	mov	x1, x24
00000000004bb04c	bl	__ZNK17ImageGeneratorMac22GeneratePDFFromObjectsERK11CdSelection
00000000004bb050	mov	x29, x29
00000000004bb054	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000004bb058	bl	0x575fec ; symbol stub for: _objc_retainAutorelease
00000000004bb05c	mov	x20, x0
00000000004bb060	bl	_objc_msgSend$bytes
00000000004bb064	mov	x23, x0
00000000004bb068	mov	x0, x20
00000000004bb06c	bl	_objc_msgSend$length
00000000004bb070	mov	x2, x0
00000000004bb074	mov	x0, x21
00000000004bb078	mov	x1, x23
00000000004bb07c	bl	0x57565c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000004bb080	mov	x0, x22
00000000004bb084	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bb088	mov	x0, x20
00000000004bb08c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bb090	mov	x0, x19
00000000004bb094	ldp	x29, x30, [sp, #0x30]
00000000004bb098	ldp	x20, x19, [sp, #0x20]
00000000004bb09c	ldp	x22, x21, [sp, #0x10]
00000000004bb0a0	ldp	x24, x23, [sp], #0x40
00000000004bb0a4	b	0x575efc ; symbol stub for: _objc_autoreleasePoolPop
00000000004bb0a8	mov	x23, x1
00000000004bb0ac	mov	x21, x0
00000000004bb0b0	mov	x20, #0x0
00000000004bb0b4	b	0x4bb0c8
00000000004bb0b8	mov	x23, x1
00000000004bb0bc	mov	x21, x0
00000000004bb0c0	mov	x0, x22
00000000004bb0c4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bb0c8	cmp	w23, #0x1
00000000004bb0cc	b.ne	0x4bb0ec
00000000004bb0d0	mov	x0, x21
00000000004bb0d4	bl	0x575f20 ; symbol stub for: _objc_begin_catch
00000000004bb0d8	bl	_objc_msgSend$throwAsStdException
00000000004bb0dc	bl	0x575f50 ; symbol stub for: _objc_end_catch
00000000004bb0e0	b	0x4bb088
00000000004bb0e4	mov	x21, x0
00000000004bb0e8	bl	0x575f50 ; symbol stub for: _objc_end_catch
00000000004bb0ec	mov	x0, x20
00000000004bb0f0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bb0f4	mov	x0, x21
00000000004bb0f8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ImageGeneratorMac::GeneratePNGFromObjectsSelf(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const`

- **符号原名**：`__ZNK17ImageGeneratorMac26GeneratePNGFromObjectsSelfERK11CdSelectionRNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：61 行

```asm
00000000004bb390	stp	x24, x23, [sp, #-0x40]!
00000000004bb394	stp	x22, x21, [sp, #0x10]
00000000004bb398	stp	x20, x19, [sp, #0x20]
00000000004bb39c	stp	x29, x30, [sp, #0x30]
00000000004bb3a0	add	x29, sp, #0x30
00000000004bb3a4	mov	x21, x2
00000000004bb3a8	mov	x20, x1
00000000004bb3ac	bl	__ZNK17ImageGeneratorMac13MakeGeneratorEv
00000000004bb3b0	mov	x29, x29
00000000004bb3b4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000004bb3b8	mov	x19, x0
00000000004bb3bc	adrp	x8, 445 ; 0x678000
00000000004bb3c0	ldr	x8, [x8, #0x5f8] ; literal pool symbol address: _NSDeviceRGBColorSpace
00000000004bb3c4	ldr	x6, [x8]
00000000004bb3c8	mov	x2, x20
00000000004bb3cc	mov	w3, #0x4
00000000004bb3d0	mov	w4, #0x1
00000000004bb3d4	mov	w5, #0x0
00000000004bb3d8	bl	"_objc_msgSend$bitmapImageRepWithObjects:samplesPerPixel:hasAlpha:isPlanar:colorSpaceName:"
00000000004bb3dc	mov	x29, x29
00000000004bb3e0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000004bb3e4	mov	x20, x0
00000000004bb3e8	adrp	x3, 447 ; 0x67a000
00000000004bb3ec	ldr	x3, [x3, #0xc98] ; literal pool symbol address: ___NSDictionary0__struct
00000000004bb3f0	mov	w2, #0x4
00000000004bb3f4	bl	"_objc_msgSend$representationUsingType:properties:"
00000000004bb3f8	mov	x29, x29
00000000004bb3fc	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000004bb400	bl	0x575fec ; symbol stub for: _objc_retainAutorelease
00000000004bb404	mov	x22, x0
00000000004bb408	bl	_objc_msgSend$bytes
00000000004bb40c	mov	x23, x0
00000000004bb410	mov	x0, x22
00000000004bb414	bl	_objc_msgSend$length
00000000004bb418	mov	x2, x0
00000000004bb41c	mov	x0, x21
00000000004bb420	mov	x1, x23
00000000004bb424	bl	0x57565c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000004bb428	mov	x0, x22
00000000004bb42c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bb430	mov	x0, x20
00000000004bb434	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bb438	mov	x0, x19
00000000004bb43c	ldp	x29, x30, [sp, #0x30]
00000000004bb440	ldp	x20, x19, [sp, #0x20]
00000000004bb444	ldp	x22, x21, [sp, #0x10]
00000000004bb448	ldp	x24, x23, [sp], #0x40
00000000004bb44c	b	0x575fd4 ; symbol stub for: _objc_release
00000000004bb450	mov	x21, x0
00000000004bb454	b	0x4bb46c
00000000004bb458	mov	x21, x0
00000000004bb45c	b	0x4bb474
00000000004bb460	mov	x21, x0
00000000004bb464	mov	x0, x22
00000000004bb468	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bb46c	mov	x0, x20
00000000004bb470	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bb474	mov	x0, x19
00000000004bb478	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bb47c	mov	x0, x21
00000000004bb480	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ImageGeneratorMac::GenerateJPEGFromObjectsSelf(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const`

- **符号原名**：`__ZNK17ImageGeneratorMac27GenerateJPEGFromObjectsSelfERK11CdSelectionRNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：61 行

```asm
00000000004bb530	stp	x24, x23, [sp, #-0x40]!
00000000004bb534	stp	x22, x21, [sp, #0x10]
00000000004bb538	stp	x20, x19, [sp, #0x20]
00000000004bb53c	stp	x29, x30, [sp, #0x30]
00000000004bb540	add	x29, sp, #0x30
00000000004bb544	mov	x21, x2
00000000004bb548	mov	x20, x1
00000000004bb54c	bl	__ZNK17ImageGeneratorMac13MakeGeneratorEv
00000000004bb550	mov	x29, x29
00000000004bb554	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000004bb558	mov	x19, x0
00000000004bb55c	adrp	x8, 445 ; 0x678000
00000000004bb560	ldr	x8, [x8, #0x5f8] ; literal pool symbol address: _NSDeviceRGBColorSpace
00000000004bb564	ldr	x6, [x8]
00000000004bb568	mov	x2, x20
00000000004bb56c	mov	w3, #0x4
00000000004bb570	mov	w4, #0x1
00000000004bb574	mov	w5, #0x0
00000000004bb578	bl	"_objc_msgSend$bitmapImageRepWithObjects:samplesPerPixel:hasAlpha:isPlanar:colorSpaceName:"
00000000004bb57c	mov	x29, x29
00000000004bb580	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000004bb584	mov	x20, x0
00000000004bb588	adrp	x3, 447 ; 0x67a000
00000000004bb58c	ldr	x3, [x3, #0xc98] ; literal pool symbol address: ___NSDictionary0__struct
00000000004bb590	mov	w2, #0x3
00000000004bb594	bl	"_objc_msgSend$representationUsingType:properties:"
00000000004bb598	mov	x29, x29
00000000004bb59c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000004bb5a0	bl	0x575fec ; symbol stub for: _objc_retainAutorelease
00000000004bb5a4	mov	x22, x0
00000000004bb5a8	bl	_objc_msgSend$bytes
00000000004bb5ac	mov	x23, x0
00000000004bb5b0	mov	x0, x22
00000000004bb5b4	bl	_objc_msgSend$length
00000000004bb5b8	mov	x2, x0
00000000004bb5bc	mov	x0, x21
00000000004bb5c0	mov	x1, x23
00000000004bb5c4	bl	0x57565c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000004bb5c8	mov	x0, x22
00000000004bb5cc	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bb5d0	mov	x0, x20
00000000004bb5d4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bb5d8	mov	x0, x19
00000000004bb5dc	ldp	x29, x30, [sp, #0x30]
00000000004bb5e0	ldp	x20, x19, [sp, #0x20]
00000000004bb5e4	ldp	x22, x21, [sp, #0x10]
00000000004bb5e8	ldp	x24, x23, [sp], #0x40
00000000004bb5ec	b	0x575fd4 ; symbol stub for: _objc_release
00000000004bb5f0	mov	x21, x0
00000000004bb5f4	b	0x4bb60c
00000000004bb5f8	mov	x21, x0
00000000004bb5fc	b	0x4bb614
00000000004bb600	mov	x21, x0
00000000004bb604	mov	x0, x22
00000000004bb608	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bb60c	mov	x0, x20
00000000004bb610	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bb614	mov	x0, x19
00000000004bb618	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bb61c	mov	x0, x21
00000000004bb620	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ImageGeneratorMac::GenerateBMPFromObjectsSelf(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const`

- **符号原名**：`__ZNK17ImageGeneratorMac26GenerateBMPFromObjectsSelfERK11CdSelectionRNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：61 行

```asm
00000000004bb624	stp	x24, x23, [sp, #-0x40]!
00000000004bb628	stp	x22, x21, [sp, #0x10]
00000000004bb62c	stp	x20, x19, [sp, #0x20]
00000000004bb630	stp	x29, x30, [sp, #0x30]
00000000004bb634	add	x29, sp, #0x30
00000000004bb638	mov	x21, x2
00000000004bb63c	mov	x20, x1
00000000004bb640	bl	__ZNK17ImageGeneratorMac13MakeGeneratorEv
00000000004bb644	mov	x29, x29
00000000004bb648	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000004bb64c	mov	x19, x0
00000000004bb650	adrp	x8, 445 ; 0x678000
00000000004bb654	ldr	x8, [x8, #0x5f0] ; literal pool symbol address: _NSDeviceCMYKColorSpace
00000000004bb658	ldr	x6, [x8]
00000000004bb65c	mov	x2, x20
00000000004bb660	mov	w3, #0x4
00000000004bb664	mov	w4, #0x0
00000000004bb668	mov	w5, #0x0
00000000004bb66c	bl	"_objc_msgSend$bitmapImageRepWithObjects:samplesPerPixel:hasAlpha:isPlanar:colorSpaceName:"
00000000004bb670	mov	x29, x29
00000000004bb674	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000004bb678	mov	x20, x0
00000000004bb67c	adrp	x3, 447 ; 0x67a000
00000000004bb680	ldr	x3, [x3, #0xc98] ; literal pool symbol address: ___NSDictionary0__struct
00000000004bb684	mov	w2, #0x1
00000000004bb688	bl	"_objc_msgSend$representationUsingType:properties:"
00000000004bb68c	mov	x29, x29
00000000004bb690	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000004bb694	bl	0x575fec ; symbol stub for: _objc_retainAutorelease
00000000004bb698	mov	x22, x0
00000000004bb69c	bl	_objc_msgSend$bytes
00000000004bb6a0	mov	x23, x0
00000000004bb6a4	mov	x0, x22
00000000004bb6a8	bl	_objc_msgSend$length
00000000004bb6ac	mov	x2, x0
00000000004bb6b0	mov	x0, x21
00000000004bb6b4	mov	x1, x23
00000000004bb6b8	bl	0x57565c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000004bb6bc	mov	x0, x22
00000000004bb6c0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bb6c4	mov	x0, x20
00000000004bb6c8	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bb6cc	mov	x0, x19
00000000004bb6d0	ldp	x29, x30, [sp, #0x30]
00000000004bb6d4	ldp	x20, x19, [sp, #0x20]
00000000004bb6d8	ldp	x22, x21, [sp, #0x10]
00000000004bb6dc	ldp	x24, x23, [sp], #0x40
00000000004bb6e0	b	0x575fd4 ; symbol stub for: _objc_release
00000000004bb6e4	mov	x21, x0
00000000004bb6e8	b	0x4bb700
00000000004bb6ec	mov	x21, x0
00000000004bb6f0	b	0x4bb708
00000000004bb6f4	mov	x21, x0
00000000004bb6f8	mov	x0, x22
00000000004bb6fc	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bb700	mov	x0, x20
00000000004bb704	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bb708	mov	x0, x19
00000000004bb70c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bb710	mov	x0, x21
00000000004bb714	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ImageGeneratorMac::GenerateGIFFromObjectsSelf(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const`

- **符号原名**：`__ZNK17ImageGeneratorMac26GenerateGIFFromObjectsSelfERK11CdSelectionRNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：61 行

```asm
00000000004bb96c	stp	x24, x23, [sp, #-0x40]!
00000000004bb970	stp	x22, x21, [sp, #0x10]
00000000004bb974	stp	x20, x19, [sp, #0x20]
00000000004bb978	stp	x29, x30, [sp, #0x30]
00000000004bb97c	add	x29, sp, #0x30
00000000004bb980	mov	x21, x2
00000000004bb984	mov	x20, x1
00000000004bb988	bl	__ZNK17ImageGeneratorMac13MakeGeneratorEv
00000000004bb98c	mov	x29, x29
00000000004bb990	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000004bb994	mov	x19, x0
00000000004bb998	adrp	x8, 445 ; 0x678000
00000000004bb99c	ldr	x8, [x8, #0x5f8] ; literal pool symbol address: _NSDeviceRGBColorSpace
00000000004bb9a0	ldr	x6, [x8]
00000000004bb9a4	mov	x2, x20
00000000004bb9a8	mov	w3, #0x4
00000000004bb9ac	mov	w4, #0x1
00000000004bb9b0	mov	w5, #0x0
00000000004bb9b4	bl	"_objc_msgSend$bitmapImageRepWithObjects:samplesPerPixel:hasAlpha:isPlanar:colorSpaceName:"
00000000004bb9b8	mov	x29, x29
00000000004bb9bc	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000004bb9c0	mov	x20, x0
00000000004bb9c4	adrp	x3, 447 ; 0x67a000
00000000004bb9c8	ldr	x3, [x3, #0xc98] ; literal pool symbol address: ___NSDictionary0__struct
00000000004bb9cc	mov	w2, #0x2
00000000004bb9d0	bl	"_objc_msgSend$representationUsingType:properties:"
00000000004bb9d4	mov	x29, x29
00000000004bb9d8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000004bb9dc	bl	0x575fec ; symbol stub for: _objc_retainAutorelease
00000000004bb9e0	mov	x22, x0
00000000004bb9e4	bl	_objc_msgSend$bytes
00000000004bb9e8	mov	x23, x0
00000000004bb9ec	mov	x0, x22
00000000004bb9f0	bl	_objc_msgSend$length
00000000004bb9f4	mov	x2, x0
00000000004bb9f8	mov	x0, x21
00000000004bb9fc	mov	x1, x23
00000000004bba00	bl	0x57565c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000004bba04	mov	x0, x22
00000000004bba08	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bba0c	mov	x0, x20
00000000004bba10	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bba14	mov	x0, x19
00000000004bba18	ldp	x29, x30, [sp, #0x30]
00000000004bba1c	ldp	x20, x19, [sp, #0x20]
00000000004bba20	ldp	x22, x21, [sp, #0x10]
00000000004bba24	ldp	x24, x23, [sp], #0x40
00000000004bba28	b	0x575fd4 ; symbol stub for: _objc_release
00000000004bba2c	mov	x21, x0
00000000004bba30	b	0x4bba48
00000000004bba34	mov	x21, x0
00000000004bba38	b	0x4bba50
00000000004bba3c	mov	x21, x0
00000000004bba40	mov	x0, x22
00000000004bba44	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bba48	mov	x0, x20
00000000004bba4c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bba50	mov	x0, x19
00000000004bba54	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bba58	mov	x0, x21
00000000004bba5c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ImageGeneratorMac::GeneratePDFFromObjects(CdSelection const&) const`

- **符号原名**：`__ZNK17ImageGeneratorMac22GeneratePDFFromObjectsERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：48 行

```asm
00000000004bb2d0	stp	x22, x21, [sp, #-0x30]!
00000000004bb2d4	stp	x20, x19, [sp, #0x10]
00000000004bb2d8	stp	x29, x30, [sp, #0x20]
00000000004bb2dc	add	x29, sp, #0x20
00000000004bb2e0	mov	x21, x1
00000000004bb2e4	bl	__ZNK17ImageGeneratorMac13MakeGeneratorEv
00000000004bb2e8	mov	x29, x29
00000000004bb2ec	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000004bb2f0	mov	x19, x0
00000000004bb2f4	mov	x2, x21
00000000004bb2f8	bl	"_objc_msgSend$PDFImageRepWithObjects:"
00000000004bb2fc	mov	x29, x29
00000000004bb300	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000004bb304	mov	x20, x0
00000000004bb308	adrp	x8, 525 ; 0x6c8000
00000000004bb30c	ldr	x0, [x8, #0x930] ; Objc class ref: bad class ref
00000000004bb310	mov	x2, x20
00000000004bb314	mov	x3, x21
00000000004bb318	bl	"_objc_msgSend$embedCDXMLInPDFImageRep:forObjects:"
00000000004bb31c	mov	x29, x29
00000000004bb320	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000004bb324	mov	x21, x0
00000000004bb328	mov	x0, x20
00000000004bb32c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bb330	mov	x20, x21
00000000004bb334	mov	x0, x21
00000000004bb338	bl	_objc_msgSend$PDFRepresentation
00000000004bb33c	mov	x29, x29
00000000004bb340	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000004bb344	mov	x22, x0
00000000004bb348	mov	x0, x21
00000000004bb34c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bb350	mov	x0, x19
00000000004bb354	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bb358	mov	x0, x22
00000000004bb35c	ldp	x29, x30, [sp, #0x20]
00000000004bb360	ldp	x20, x19, [sp, #0x10]
00000000004bb364	ldp	x22, x21, [sp], #0x30
00000000004bb368	b	0x575f14 ; symbol stub for: _objc_autoreleaseReturnValue
00000000004bb36c	mov	x21, x0
00000000004bb370	b	0x4bb380
00000000004bb374	mov	x21, x0
00000000004bb378	mov	x0, x20
00000000004bb37c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bb380	mov	x0, x19
00000000004bb384	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bb388	mov	x0, x21
00000000004bb38c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ImageGeneratorMac::MakeGenerator() const`

- **符号原名**：`__ZNK17ImageGeneratorMac13MakeGeneratorEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：43 行

```asm
00000000004bb484	stp	x20, x19, [sp, #-0x20]!
00000000004bb488	stp	x29, x30, [sp, #0x10]
00000000004bb48c	add	x29, sp, #0x10
00000000004bb490	mov	x20, x0
00000000004bb494	adrp	x8, 525 ; 0x6c8000
00000000004bb498	ldr	x0, [x8, #0x7e8] ; Objc class ref: bad class ref
00000000004bb49c	bl	0x575ee4 ; symbol stub for: _objc_alloc_init
00000000004bb4a0	mov	x19, x0
00000000004bb4a4	mov	x0, x20
00000000004bb4a8	bl	__ZNK23ImageGeneratorInterface22GetScaleInInternCoordsEv
00000000004bb4ac	mov	x0, x19
00000000004bb4b0	bl	"_objc_msgSend$setScale:"
00000000004bb4b4	ldrb	w8, [x20, #0x8]
00000000004bb4b8	cmp	w8, #0x0
00000000004bb4bc	cset	w2, eq
00000000004bb4c0	mov	x0, x19
00000000004bb4c4	bl	"_objc_msgSend$setDrawsBackground:"
00000000004bb4c8	ldr	d0, [x20, #0x18]
00000000004bb4cc	mov	x0, x19
00000000004bb4d0	bl	"_objc_msgSend$setBorder:"
00000000004bb4d4	ldrb	w2, [x20, #0x38]
00000000004bb4d8	mov	x0, x19
00000000004bb4dc	bl	"_objc_msgSend$setShouldAntialias:"
00000000004bb4e0	ldr	w2, [x20, #0x24]
00000000004bb4e4	mov	x0, x19
00000000004bb4e8	bl	"_objc_msgSend$setBondQuality:"
00000000004bb4ec	ldr	w2, [x20, #0x28]
00000000004bb4f0	mov	x0, x19
00000000004bb4f4	bl	"_objc_msgSend$setColorSpace:"
00000000004bb4f8	ldp	w8, w9, [x20, #0x30]
00000000004bb4fc	scvtf	d0, w8
00000000004bb500	scvtf	d1, w9
00000000004bb504	mov	x0, x19
00000000004bb508	bl	"_objc_msgSend$setFitSize:"
00000000004bb50c	mov	x0, x19
00000000004bb510	ldp	x29, x30, [sp, #0x10]
00000000004bb514	ldp	x20, x19, [sp], #0x20
00000000004bb518	b	0x575f14 ; symbol stub for: _objc_autoreleaseReturnValue
00000000004bb51c	mov	x20, x0
00000000004bb520	mov	x0, x19
00000000004bb524	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004bb528	mov	x0, x20
00000000004bb52c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ImageGeneratorMac::GenerateTIFFFromObjectsSelf(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const`

- **符号原名**：`__ZNK17ImageGeneratorMac27GenerateTIFFFromObjectsSelfERK11CdSelectionRNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
00000000004bb718	ldr	w8, [x0, #0x28]
00000000004bb71c	and	w8, w8, #0xfffffffe
00000000004bb720	cmp	w8, #0x2
00000000004bb724	b.ne	0x4bb72c
00000000004bb728	b	__ZNK17ImageGeneratorMac25GenerateTIFFUsingNSBitmapERK11CdSelectionRNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEE
00000000004bb72c	ldr	d0, [x0, #0x10]
00000000004bb730	mov	x0, x1
00000000004bb734	mov	x1, x2
00000000004bb738	b	__Z8SaveTIFFRK11CdSelectionPNSt3__113basic_ostreamIcNS2_11char_traitsIcEEEEd
```

### `ImageGeneratorMac::~ImageGeneratorMac()`

- **符号原名**：`__ZN17ImageGeneratorMacD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004bba64	stp	x29, x30, [sp, #-0x10]!
00000000004bba68	mov	x29, sp
00000000004bba6c	bl	__ZN23ImageGeneratorInterfaceD2Ev
00000000004bba70	ldp	x29, x30, [sp], #0x10
00000000004bba74	b	0x5759a4 ; symbol stub for: __ZdlPv
```

