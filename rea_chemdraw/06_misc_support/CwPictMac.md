# 类反汇编规范：`CwPictMac`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：26

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CwPictMac::CwPictMac()` | 10 | Medium |
| `CwPictMac::CwPictMac()` | 10 | Medium |
| `CwPictMac::CwPictMac(CwPictMac const&)` | 22 | Medium |
| `CwPictMac::operator=(CwPictMac const&)` | 21 | Medium |
| `CwPictMac::CwPictMac(CwPictMac const&)` | 1 | Trivial/Inline |
| `CwPictMac::CwPictMac(CGImage*)` | 22 | Medium |
| `CwPictMac::CwPictMac(CGImage*)` | 1 | Trivial/Inline |
| `CwPictMac::~CwPictMac()` | 19 | Medium |
| `CwPictMac::~CwPictMac()` | 1 | Trivial/Inline |
| `CwPictMac::~CwPictMac()` | 5 | Medium |
| `CwPictMac::ProcessComments(void (*)(short, short, char**))` | 1 | Trivial/Inline |
| `CwPictMac::Draw(CwPortBase&, cs::RectTemplate<int> const&, cs::PointTemplate3D<double>, double) const` | 30 | Medium |
| `CwPictMac::GetFrame() const` | 46 | Complex |
| `CwPictMac::GetPDFDocument() const` | 18 | Medium |
| `CwPictMac::PutToClipboard() const` | 26 | Medium |
| `CwPictMac::GetPDFRepresentation() const` | 7 | Medium |
| `CwPictMac::SetPDF(__CFData const*)` | 17 | Medium |
| `CwPictMac::GetPDF() const` | 2 | Trivial/Inline |
| `CwPictMac::GetCGImageRef() const` | 2 | Trivial/Inline |
| `CwPictMac::GetPDFDataFromCGImage() const` | 38 | Complex |
| `CwPictMac::SetPDFDocumentFromFile(boost::shared_ptr<MacFileReference> const&)` | 30 | Medium |
| `CwPictMac::LoadBitmap(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cs::RectTemplate<int>&)` | 114 | Complex |
| `CwPictMac::CanDraw() const` | 8 | Medium |
| `CwPictMac::LoadPicture()` | 73 | Complex |
| `CwPictMac::GeneratePNGRepresentation() const` | 43 | Complex |
| `CwPictMac::GetBitmapData(cs::RectTemplate<int> const&, CDColor const&) const` | 208 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CwPictMac::GetBitmapData(cs::RectTemplate<int> const&, CDColor const&) const`

- **符号原名**：`__ZNK9CwPictMac13GetBitmapDataERKN2cs12RectTemplateIiEERK7CDColor`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：208 行

```asm
00000000003780a0	sub	sp, sp, #0x90
00000000003780a4	stp	d9, d8, [sp, #0x30]
00000000003780a8	stp	x26, x25, [sp, #0x40]
00000000003780ac	stp	x24, x23, [sp, #0x50]
00000000003780b0	stp	x22, x21, [sp, #0x60]
00000000003780b4	stp	x20, x19, [sp, #0x70]
00000000003780b8	stp	x29, x30, [sp, #0x80]
00000000003780bc	add	x29, sp, #0x80
00000000003780c0	mov	x19, x8
00000000003780c4	ldr	x8, [x0, #0x48]
00000000003780c8	cbz	x8, 0x3781e8
00000000003780cc	mov	x25, x2
00000000003780d0	mov	x22, x0
00000000003780d4	ldpsw	x9, x8, [x1, #0x8]
00000000003780d8	ldpsw	x11, x10, [x1]
00000000003780dc	sub	x24, x8, x10
00000000003780e0	sub	x23, x9, x11
00000000003780e4	mov	x0, x19
00000000003780e8	mov	x1, x24
00000000003780ec	mov	x2, x23
00000000003780f0	bl	__ZN10CwPictBase10BitmapDataC1Emm
00000000003780f4	bl	0x5729f8 ; symbol stub for: _CGColorSpaceCreateDeviceRGB
00000000003780f8	mov	x20, x0
00000000003780fc	cbz	x0, 0x378214
0000000000378100	mov	x0, x19
0000000000378104	bl	__ZN10CwPictBase10BitmapData12GetPixelDataEv
0000000000378108	lsl	x4, x24, #2
000000000037810c	mov	x1, x24
0000000000378110	mov	x2, x23
0000000000378114	mov	w3, #0x8
0000000000378118	mov	x5, x20
000000000037811c	mov	w6, #0x2002
0000000000378120	bl	0x5729b0 ; symbol stub for: _CGBitmapContextCreate
0000000000378124	mov	x21, x0
0000000000378128	cbz	x0, 0x378278
000000000037812c	mov	x0, x21
0000000000378130	mov	w1, #0x3
0000000000378134	bl	0x572b78 ; symbol stub for: _CGContextSetInterpolationQuality
0000000000378138	ldr	b0, [x25, #0x1]
000000000037813c	ucvtf	d0, d0
0000000000378140	adrp	x8, 531 ; 0x58b000
0000000000378144	ldr	d3, [x8, #0x630]
0000000000378148	fdiv	d0, d0, d3
000000000037814c	ldr	b1, [x25, #0x3]
0000000000378150	ucvtf	d1, d1
0000000000378154	fdiv	d1, d1, d3
0000000000378158	ldr	b2, [x25, #0x5]
000000000037815c	ucvtf	d2, d2
0000000000378160	fdiv	d2, d2, d3
0000000000378164	ldr	w8, [x25, #0xc]
0000000000378168	lsr	w8, w8, #8
000000000037816c	ucvtf	d4, w8
0000000000378170	fdiv	d3, d4, d3
0000000000378174	mov	x0, x21
0000000000378178	bl	0x572ba8 ; symbol stub for: _CGContextSetRGBFillColor
000000000037817c	ucvtf	d8, x24
0000000000378180	ucvtf	d9, x23
0000000000378184	movi	d0, #0000000000000000
0000000000378188	movi	d1, #0000000000000000
000000000037818c	mov	x0, x21
0000000000378190	fmov	d2, d8
0000000000378194	fmov	d3, d9
0000000000378198	bl	0x572ae8 ; symbol stub for: _CGContextFillRect
000000000037819c	ldr	x1, [x22, #0x48]
00000000003781a0	movi	d0, #0000000000000000
00000000003781a4	movi	d1, #0000000000000000
00000000003781a8	mov	x0, x21
00000000003781ac	fmov	d2, d8
00000000003781b0	fmov	d3, d9
00000000003781b4	bl	0x572aa0 ; symbol stub for: _CGContextDrawImage
00000000003781b8	mov	x0, x21
00000000003781bc	bl	0x5728c0 ; symbol stub for: _CFRelease
00000000003781c0	mov	x0, x20
00000000003781c4	bl	0x5728c0 ; symbol stub for: _CFRelease
00000000003781c8	ldp	x29, x30, [sp, #0x80]
00000000003781cc	ldp	x20, x19, [sp, #0x70]
00000000003781d0	ldp	x22, x21, [sp, #0x60]
00000000003781d4	ldp	x24, x23, [sp, #0x50]
00000000003781d8	ldp	x26, x25, [sp, #0x40]
00000000003781dc	ldp	d9, d8, [sp, #0x30]
00000000003781e0	add	sp, sp, #0x90
00000000003781e4	ret
00000000003781e8	mov	x0, x19
00000000003781ec	mov	x1, #0x0
00000000003781f0	mov	x2, #0x0
00000000003781f4	ldp	x29, x30, [sp, #0x80]
00000000003781f8	ldp	x20, x19, [sp, #0x70]
00000000003781fc	ldp	x22, x21, [sp, #0x60]
0000000000378200	ldp	x24, x23, [sp, #0x50]
0000000000378204	ldp	x26, x25, [sp, #0x40]
0000000000378208	ldp	d9, d8, [sp, #0x30]
000000000037820c	add	sp, sp, #0x90
0000000000378210	b	__ZN10CwPictBase10BitmapDataC1Emm
0000000000378214	mov	w0, #0x20
0000000000378218	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000037821c	mov	x21, x0
0000000000378220	adrp	x1, 694 ; 0x62e000
0000000000378224	add	x1, x1, #0x7a2 ; literal pool for: "colorSpace()"
0000000000378228	add	x0, sp, #0x18
000000000037822c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000378230	adrp	x1, 694 ; 0x62e000
0000000000378234	add	x1, x1, #0x7af ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/Mac/CwPictMac.mm"
0000000000378238	mov	x0, sp
000000000037823c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000378240	mov	w23, #0x1
0000000000378244	add	x1, sp, #0x18
0000000000378248	mov	x2, sp
000000000037824c	mov	x0, x21
0000000000378250	mov	w3, #0x1be
0000000000378254	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
0000000000378258	mov	w23, #0x0
000000000037825c	adrp	x1, 770 ; 0x67a000
0000000000378260	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
0000000000378264	adrp	x2, 769 ; 0x679000
0000000000378268	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
000000000037826c	mov	x0, x21
0000000000378270	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000378274	b	0x3782d8
0000000000378278	mov	w0, #0x20
000000000037827c	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000378280	mov	x23, x0
0000000000378284	adrp	x1, 694 ; 0x62e000
0000000000378288	add	x1, x1, #0x813 ; literal pool for: "context()"
000000000037828c	add	x0, sp, #0x18
0000000000378290	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000378294	adrp	x1, 694 ; 0x62e000
0000000000378298	add	x1, x1, #0x7af ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/Mac/CwPictMac.mm"
000000000037829c	mov	x0, sp
00000000003782a0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003782a4	mov	w24, #0x1
00000000003782a8	add	x1, sp, #0x18
00000000003782ac	mov	x2, sp
00000000003782b0	mov	x0, x23
00000000003782b4	mov	w3, #0x1cf
00000000003782b8	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000003782bc	mov	w24, #0x0
00000000003782c0	adrp	x1, 770 ; 0x67a000
00000000003782c4	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000003782c8	adrp	x2, 769 ; 0x679000
00000000003782cc	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000003782d0	mov	x0, x23
00000000003782d4	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000003782d8	brk	#0x1
00000000003782dc	mov	x22, x0
00000000003782e0	ldrsb	w8, [sp, #0x17]
00000000003782e4	tbz	w8, #0x1f, 0x3782f0
00000000003782e8	ldr	x0, [sp]
00000000003782ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003782f0	ldrsb	w8, [sp, #0x2f]
00000000003782f4	tbz	w8, #0x1f, 0x378308
00000000003782f8	ldr	x0, [sp, #0x18]
00000000003782fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000378300	tbnz	w24, #0x0, 0x378378
0000000000378304	b	0x3783b0
0000000000378308	cbnz	w24, 0x378378
000000000037830c	b	0x3783b0
0000000000378310	mov	x22, x0
0000000000378314	ldrsb	w8, [sp, #0x2f]
0000000000378318	tbz	w8, #0x1f, 0x378378
000000000037831c	ldr	x0, [sp, #0x18]
0000000000378320	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000378324	b	0x378378
0000000000378328	mov	x22, x0
000000000037832c	ldrsb	w8, [sp, #0x17]
0000000000378330	tbz	w8, #0x1f, 0x37833c
0000000000378334	ldr	x0, [sp]
0000000000378338	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037833c	ldrsb	w8, [sp, #0x2f]
0000000000378340	tbz	w8, #0x1f, 0x378354
0000000000378344	ldr	x0, [sp, #0x18]
0000000000378348	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037834c	tbnz	w23, #0x0, 0x378388
0000000000378350	b	0x3783b8
0000000000378354	cbnz	w23, 0x378388
0000000000378358	b	0x3783b8
000000000037835c	mov	x22, x0
0000000000378360	ldrsb	w8, [sp, #0x2f]
0000000000378364	tbz	w8, #0x1f, 0x378388
0000000000378368	ldr	x0, [sp, #0x18]
000000000037836c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000378370	b	0x378388
0000000000378374	mov	x22, x0
0000000000378378	mov	x0, x23
000000000037837c	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000378380	b	0x3783b0
0000000000378384	mov	x22, x0
0000000000378388	mov	x0, x21
000000000037838c	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000378390	b	0x3783b8
0000000000378394	bl	___clang_call_terminate
0000000000378398	bl	___clang_call_terminate
000000000037839c	mov	x22, x0
00000000003783a0	b	0x3783c0
00000000003783a4	mov	x22, x0
00000000003783a8	b	0x3783b8
00000000003783ac	mov	x22, x0
00000000003783b0	mov	x0, x21
00000000003783b4	bl	0x5728c0 ; symbol stub for: _CFRelease
00000000003783b8	mov	x0, x20
00000000003783bc	bl	0x5728c0 ; symbol stub for: _CFRelease
00000000003783c0	ldr	x0, [x19]
00000000003783c4	cbz	x0, 0x3783d0
00000000003783c8	str	x0, [x19, #0x8]
00000000003783cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003783d0	mov	x0, x22
00000000003783d4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
00000000003783d8	bl	___clang_call_terminate
00000000003783dc	bl	___clang_call_terminate
```

### `CwPictMac::LoadBitmap(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cs::RectTemplate<int>&)`

- **符号原名**：`__ZN9CwPictMac10LoadBitmapERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERN2cs12RectTemplateIiEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：114 行

```asm
0000000000377c48	sub	sp, sp, #0x80
0000000000377c4c	stp	x24, x23, [sp, #0x40]
0000000000377c50	stp	x22, x21, [sp, #0x50]
0000000000377c54	stp	x20, x19, [sp, #0x60]
0000000000377c58	stp	x29, x30, [sp, #0x70]
0000000000377c5c	add	x29, sp, #0x70
0000000000377c60	mov	x21, x2
0000000000377c64	mov	x23, x0
0000000000377c68	adrp	x8, 771 ; 0x67a000
0000000000377c6c	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000377c70	ldr	x8, [x8]
0000000000377c74	str	x8, [sp, #0x38]
0000000000377c78	adrp	x8, 849 ; 0x6c8000
0000000000377c7c	ldr	x0, [x8, #0x7f0] ; Objc class ref: bad class ref
0000000000377c80	ldrb	w8, [x1, #0x17]
0000000000377c84	sxtb	w9, w8
0000000000377c88	ldp	x10, x11, [x1]
0000000000377c8c	cmp	w9, #0x0
0000000000377c90	csel	x2, x10, x1, lt
0000000000377c94	csel	x3, x11, x8, lt
0000000000377c98	bl	"_objc_msgSend$dataWithBytes:length:"
0000000000377c9c	mov	x29, x29
0000000000377ca0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000377ca4	mov	x19, x0
0000000000377ca8	adrp	x8, 849 ; 0x6c8000
0000000000377cac	ldr	x0, [x8, #0x8f0] ; Objc class ref: bad class ref
0000000000377cb0	bl	0x575ed8 ; symbol stub for: _objc_alloc
0000000000377cb4	mov	x2, x19
0000000000377cb8	bl	"_objc_msgSend$initWithData:"
0000000000377cbc	mov	x20, x0
0000000000377cc0	adrp	x8, 849 ; 0x6c8000
0000000000377cc4	ldr	x0, [x8, #0x878] ; Objc class ref: bad class ref
0000000000377cc8	bl	_objc_msgSend$transform
0000000000377ccc	mov	x29, x29
0000000000377cd0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000377cd4	mov	x22, x0
0000000000377cd8	fmov	d0, #1.00000000
0000000000377cdc	bl	"_objc_msgSend$scaleBy:"
0000000000377ce0	mov	x0, x21
0000000000377ce4	bl	__ZN17CoreGraphicsUtils15CurRectToCGRectERKN2cs12RectTemplateIiEE
0000000000377ce8	stp	d0, d1, [sp, #0x8]
0000000000377cec	adrp	x8, 769 ; 0x678000
0000000000377cf0	ldr	x8, [x8, #0x670] ; literal pool symbol address: _NSImageHintCTM
0000000000377cf4	stp	d2, d3, [sp, #0x18]
0000000000377cf8	ldr	x8, [x8]
0000000000377cfc	stp	x8, x22, [sp, #0x28]
0000000000377d00	adrp	x8, 849 ; 0x6c8000
0000000000377d04	ldr	x0, [x8, #0x828] ; Objc class ref: bad class ref
0000000000377d08	add	x2, sp, #0x30
0000000000377d0c	add	x3, sp, #0x28
0000000000377d10	mov	w4, #0x1
0000000000377d14	bl	"_objc_msgSend$dictionaryWithObjects:forKeys:count:"
0000000000377d18	mov	x29, x29
0000000000377d1c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000377d20	mov	x24, x0
0000000000377d24	add	x2, sp, #0x8
0000000000377d28	mov	x0, x20
0000000000377d2c	mov	x3, #0x0
0000000000377d30	mov	x4, x24
0000000000377d34	bl	"_objc_msgSend$CGImageForProposedRect:context:hints:"
0000000000377d38	str	x0, [x23, #0x48]
0000000000377d3c	mov	x0, x24
0000000000377d40	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000377d44	ldr	x0, [x23, #0x48]
0000000000377d48	cbz	x0, 0x377d74
0000000000377d4c	bl	0x5728cc ; symbol stub for: _CFRetain
0000000000377d50	str	xzr, [x21]
0000000000377d54	ldr	x0, [x23, #0x48]
0000000000377d58	bl	0x572cbc ; symbol stub for: _CGImageGetWidth
0000000000377d5c	str	w0, [x21, #0xc]
0000000000377d60	ldr	x0, [x23, #0x48]
0000000000377d64	bl	0x572cb0 ; symbol stub for: _CGImageGetHeight
0000000000377d68	mov	w23, #0x0
0000000000377d6c	str	w0, [x21, #0x8]
0000000000377d70	b	0x377d78
0000000000377d74	mov	w23, #0xffce
0000000000377d78	mov	x0, x22
0000000000377d7c	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000377d80	mov	x0, x20
0000000000377d84	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000377d88	mov	x0, x19
0000000000377d8c	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000377d90	ldr	x8, [sp, #0x38]
0000000000377d94	adrp	x9, 771 ; 0x67a000
0000000000377d98	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000377d9c	ldr	x9, [x9]
0000000000377da0	cmp	x9, x8
0000000000377da4	b.ne	0x377dc4
0000000000377da8	sxth	w0, w23
0000000000377dac	ldp	x29, x30, [sp, #0x70]
0000000000377db0	ldp	x20, x19, [sp, #0x60]
0000000000377db4	ldp	x22, x21, [sp, #0x50]
0000000000377db8	ldp	x24, x23, [sp, #0x40]
0000000000377dbc	add	sp, sp, #0x80
0000000000377dc0	ret
0000000000377dc4	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
0000000000377dc8	mov	x21, x0
0000000000377dcc	mov	x0, x24
0000000000377dd0	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000377dd4	b	0x377df0
0000000000377dd8	b	0x377dec
0000000000377ddc	mov	x21, x0
0000000000377de0	b	0x377df8
0000000000377de4	mov	x21, x0
0000000000377de8	b	0x377e00
0000000000377dec	mov	x21, x0
0000000000377df0	mov	x0, x22
0000000000377df4	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000377df8	mov	x0, x20
0000000000377dfc	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000377e00	mov	x0, x19
0000000000377e04	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000377e08	mov	x0, x21
0000000000377e0c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwPictMac::LoadPicture()`

- **符号原名**：`__ZN9CwPictMac11LoadPictureEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：73 行

```asm
0000000000377e30	sub	sp, sp, #0x50
0000000000377e34	stp	x20, x19, [sp, #0x30]
0000000000377e38	stp	x29, x30, [sp, #0x40]
0000000000377e3c	add	x29, sp, #0x40
0000000000377e40	mov	x19, x0
0000000000377e44	adrp	x1, 673 ; 0x618000
0000000000377e48	add	x1, x1, #0x52c ; literal pool for: "application/pdf"
0000000000377e4c	add	x0, sp, #0x18
0000000000377e50	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000377e54	add	x1, sp, #0x18
0000000000377e58	mov	x0, x19
0000000000377e5c	bl	__ZNK10CwPictBase13HasFormatDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000377e60	mov	x20, x0
0000000000377e64	ldrsb	w8, [sp, #0x2f]
0000000000377e68	tbnz	w8, #0x1f, 0x377efc
0000000000377e6c	cbz	w20, 0x377f08
0000000000377e70	adrp	x1, 673 ; 0x618000
0000000000377e74	add	x1, x1, #0x52c ; literal pool for: "application/pdf"
0000000000377e78	mov	x0, sp
0000000000377e7c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000377e80	add	x8, sp, #0x18
0000000000377e84	mov	x1, sp
0000000000377e88	mov	x0, x19
0000000000377e8c	bl	__ZNK10CwPictBase13GetFormatDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000377e90	ldrsb	w8, [sp, #0x17]
0000000000377e94	tbz	w8, #0x1f, 0x377ea0
0000000000377e98	ldr	x0, [sp]
0000000000377e9c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000377ea0	adrp	x8, 771 ; 0x67a000
0000000000377ea4	ldr	x8, [x8, #0xfd8] ; literal pool symbol address: _kCFAllocatorDefault
0000000000377ea8	ldr	x0, [x8]
0000000000377eac	ldrb	w8, [sp, #0x2f]
0000000000377eb0	sxtb	w9, w8
0000000000377eb4	ldp	x10, x11, [sp, #0x18]
0000000000377eb8	cmp	w9, #0x0
0000000000377ebc	add	x9, sp, #0x18
0000000000377ec0	csel	x1, x10, x9, lt
0000000000377ec4	csel	x2, x11, x8, lt
0000000000377ec8	bl	0x5727e8 ; symbol stub for: _CFDataCreate
0000000000377ecc	mov	x20, x0
0000000000377ed0	cbz	x0, 0x377ee8
0000000000377ed4	mov	x0, x19
0000000000377ed8	mov	x1, x20
0000000000377edc	bl	__ZN9CwPictMac6SetPDFEPK8__CFData
0000000000377ee0	mov	x0, x20
0000000000377ee4	bl	0x5728c0 ; symbol stub for: _CFRelease
0000000000377ee8	ldrsb	w8, [sp, #0x2f]
0000000000377eec	tbz	w8, #0x1f, 0x377f10
0000000000377ef0	ldr	x0, [sp, #0x18]
0000000000377ef4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000377ef8	b	0x377f10
0000000000377efc	ldr	x0, [sp, #0x18]
0000000000377f00	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000377f04	cbnz	w20, 0x377e70
0000000000377f08	mov	x0, x19
0000000000377f0c	bl	__ZN10CwPictBase11LoadPictureEv
0000000000377f10	ldp	x29, x30, [sp, #0x40]
0000000000377f14	ldp	x20, x19, [sp, #0x30]
0000000000377f18	add	sp, sp, #0x50
0000000000377f1c	ret
0000000000377f20	mov	x19, x0
0000000000377f24	ldrsb	w8, [sp, #0x17]
0000000000377f28	tbz	w8, #0x1f, 0x377f4c
0000000000377f2c	ldr	x0, [sp]
0000000000377f30	b	0x377f48
0000000000377f34	b	0x377f38
0000000000377f38	mov	x19, x0
0000000000377f3c	ldrsb	w8, [sp, #0x2f]
0000000000377f40	tbz	w8, #0x1f, 0x377f4c
0000000000377f44	ldr	x0, [sp, #0x18]
0000000000377f48	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000377f4c	mov	x0, x19
0000000000377f50	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwPictMac::GetFrame() const`

- **符号原名**：`__ZNK9CwPictMac8GetFrameEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：46 行

```asm
0000000000377960	stp	d11, d10, [sp, #-0x50]!
0000000000377964	stp	d9, d8, [sp, #0x10]
0000000000377968	stp	x22, x21, [sp, #0x20]
000000000037796c	stp	x20, x19, [sp, #0x30]
0000000000377970	stp	x29, x30, [sp, #0x40]
0000000000377974	add	x29, sp, #0x40
0000000000377978	mov	x20, x0
000000000037797c	mov	x19, x8
0000000000377980	stp	xzr, xzr, [x8]
0000000000377984	bl	__ZNK9CwPictMac14GetPDFDocumentEv
0000000000377988	cbz	x0, 0x3779dc
000000000037798c	mov	x0, x20
0000000000377990	bl	__ZNK9CwPictMac14GetPDFDocumentEv
0000000000377994	mov	w1, #0x1
0000000000377998	bl	0x572d4c ; symbol stub for: _CGPDFDocumentGetPage
000000000037799c	cbz	x0, 0x377a00
00000000003779a0	mov	w1, #0x0
00000000003779a4	bl	0x572d88 ; symbol stub for: _CGPDFPageGetBoxRect
00000000003779a8	fmov	d8, d0
00000000003779ac	fmov	d9, d1
00000000003779b0	fmov	d10, d2
00000000003779b4	fmov	d11, d3
00000000003779b8	bl	0x572dc4 ; symbol stub for: _CGRectGetHeight
00000000003779bc	fcvtzs	w20, d0
00000000003779c0	fmov	d0, d8
00000000003779c4	fmov	d1, d9
00000000003779c8	fmov	d2, d10
00000000003779cc	fmov	d3, d11
00000000003779d0	bl	0x572de8 ; symbol stub for: _CGRectGetWidth
00000000003779d4	fcvtzs	w21, d0
00000000003779d8	b	0x3779f8
00000000003779dc	ldr	x0, [x20, #0x48]
00000000003779e0	cbz	x0, 0x377a00
00000000003779e4	bl	0x572cbc ; symbol stub for: _CGImageGetWidth
00000000003779e8	mov	x21, x0
00000000003779ec	ldr	x0, [x20, #0x48]
00000000003779f0	bl	0x572cb0 ; symbol stub for: _CGImageGetHeight
00000000003779f4	mov	x20, x0
00000000003779f8	str	xzr, [x19]
00000000003779fc	stp	w20, w21, [x19, #0x8]
0000000000377a00	ldp	x29, x30, [sp, #0x40]
0000000000377a04	ldp	x20, x19, [sp, #0x30]
0000000000377a08	ldp	x22, x21, [sp, #0x20]
0000000000377a0c	ldp	d9, d8, [sp, #0x10]
0000000000377a10	ldp	d11, d10, [sp], #0x50
0000000000377a14	ret
```

### `CwPictMac::GeneratePNGRepresentation() const`

- **符号原名**：`__ZNK9CwPictMac25GeneratePNGRepresentationEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：43 行

```asm
0000000000377f54	stp	x20, x19, [sp, #-0x20]!
0000000000377f58	stp	x29, x30, [sp, #0x10]
0000000000377f5c	add	x29, sp, #0x10
0000000000377f60	mov	x20, x0
0000000000377f64	mov	x19, x8
0000000000377f68	ldr	x8, [x0]
0000000000377f6c	ldr	x8, [x8, #0x18]
0000000000377f70	blr	x8
0000000000377f74	tbz	w0, #0x0, 0x377fd8
0000000000377f78	ldr	x8, [x20, #0x40]
0000000000377f7c	cbz	x8, 0x377fc0
0000000000377f80	adrp	x8, 849 ; 0x6c8000
0000000000377f84	ldr	x0, [x8, #0x888] ; Objc class ref: bad class ref
0000000000377f88	bl	0x575ed8 ; symbol stub for: _objc_alloc
0000000000377f8c	ldr	x2, [x20, #0x40]
0000000000377f90	bl	"_objc_msgSend$initWithData:"
0000000000377f94	mov	x20, x0
0000000000377f98	mov	x2, #0x0
0000000000377f9c	mov	x3, #0x0
0000000000377fa0	mov	x4, #0x0
0000000000377fa4	bl	"_objc_msgSend$CGImageForProposedRect:context:hints:"
0000000000377fa8	mov	x8, x19
0000000000377fac	bl	__ZN12_GLOBAL__N_123ConvertCGImageToPNGDataEP7CGImage
0000000000377fb0	mov	x0, x20
0000000000377fb4	ldp	x29, x30, [sp, #0x10]
0000000000377fb8	ldp	x20, x19, [sp], #0x20
0000000000377fbc	b	0x575fd4 ; symbol stub for: _objc_release
0000000000377fc0	ldr	x0, [x20, #0x48]
0000000000377fc4	cbz	x0, 0x377fd8
0000000000377fc8	mov	x8, x19
0000000000377fcc	ldp	x29, x30, [sp, #0x10]
0000000000377fd0	ldp	x20, x19, [sp], #0x20
0000000000377fd4	b	__ZN12_GLOBAL__N_123ConvertCGImageToPNGDataEP7CGImage
0000000000377fd8	stp	xzr, xzr, [x19]
0000000000377fdc	str	xzr, [x19, #0x10]
0000000000377fe0	ldp	x29, x30, [sp, #0x10]
0000000000377fe4	ldp	x20, x19, [sp], #0x20
0000000000377fe8	ret
0000000000377fec	mov	x19, x0
0000000000377ff0	mov	x0, x20
0000000000377ff4	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000377ff8	mov	x0, x19
0000000000377ffc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwPictMac::GetPDFDataFromCGImage() const`

- **符号原名**：`__ZNK9CwPictMac21GetPDFDataFromCGImageEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：38 行

```asm
0000000000377b38	stp	x22, x21, [sp, #-0x30]!
0000000000377b3c	stp	x20, x19, [sp, #0x10]
0000000000377b40	stp	x29, x30, [sp, #0x20]
0000000000377b44	add	x29, sp, #0x20
0000000000377b48	ldr	x8, [x0, #0x48]
0000000000377b4c	cbz	x8, 0x377bb8
0000000000377b50	mov	x20, x0
0000000000377b54	adrp	x8, 771 ; 0x67a000
0000000000377b58	ldr	x8, [x8, #0xfd8] ; literal pool symbol address: _kCFAllocatorDefault
0000000000377b5c	ldr	x0, [x8]
0000000000377b60	mov	x1, #0x0
0000000000377b64	bl	0x572800 ; symbol stub for: _CFDataCreateMutable
0000000000377b68	mov	x19, x0
0000000000377b6c	cbz	x0, 0x377bbc
0000000000377b70	mov	x0, x19
0000000000377b74	bl	0x5727ac ; symbol stub for: _CFAutorelease
0000000000377b78	adrp	x8, 772 ; 0x67b000
0000000000377b7c	ldr	x8, [x8, #0x50] ; literal pool symbol address: _kUTTypePDF
0000000000377b80	ldr	x1, [x8]
0000000000377b84	mov	x0, x19
0000000000377b88	mov	w2, #0x1
0000000000377b8c	mov	x3, #0x0
0000000000377b90	bl	0x572c8c ; symbol stub for: _CGImageDestinationCreateWithData
0000000000377b94	mov	x21, x0
0000000000377b98	ldr	x1, [x20, #0x48]
0000000000377b9c	mov	x2, #0x0
0000000000377ba0	bl	0x572c80 ; symbol stub for: _CGImageDestinationAddImage
0000000000377ba4	mov	x0, x21
0000000000377ba8	bl	0x572c98 ; symbol stub for: _CGImageDestinationFinalize
0000000000377bac	mov	x0, x21
0000000000377bb0	bl	0x5728c0 ; symbol stub for: _CFRelease
0000000000377bb4	b	0x377bbc
0000000000377bb8	mov	x19, #0x0
0000000000377bbc	mov	x0, x19
0000000000377bc0	ldp	x29, x30, [sp, #0x20]
0000000000377bc4	ldp	x20, x19, [sp, #0x10]
0000000000377bc8	ldp	x22, x21, [sp], #0x30
0000000000377bcc	ret
```

### `CwPictMac::Draw(CwPortBase&, cs::RectTemplate<int> const&, cs::PointTemplate3D<double>, double) const`

- **符号原名**：`__ZNK9CwPictMac4DrawER10CwPortBaseRKN2cs12RectTemplateIiEENS2_15PointTemplate3DIdEEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：30 行

```asm
00000000003778e8	sub	sp, sp, #0x60
00000000003778ec	stp	d9, d8, [sp, #0x20]
00000000003778f0	stp	x22, x21, [sp, #0x30]
00000000003778f4	stp	x20, x19, [sp, #0x40]
00000000003778f8	stp	x29, x30, [sp, #0x50]
00000000003778fc	add	x29, sp, #0x50
0000000000377900	fmov	d8, d0
0000000000377904	mov	x19, x3
0000000000377908	mov	x20, x2
000000000037790c	mov	x21, x1
0000000000377910	mov	x22, x0
0000000000377914	mov	x0, x1
0000000000377918	bl	__ZNK10CwPortBase8GetScaleEv
000000000037791c	mov	x8, sp
0000000000377920	mov	x1, x20
0000000000377924	bl	__ZNK8DocScale15CurToInternRectERKN2cs12RectTemplateIiEE
0000000000377928	ldr	x8, [x21]
000000000037792c	ldr	x8, [x8, #0x2b0]
0000000000377930	mov	x2, sp
0000000000377934	mov	x0, x21
0000000000377938	mov	x1, x22
000000000037793c	mov	x3, x19
0000000000377940	fmov	d0, d8
0000000000377944	blr	x8
0000000000377948	ldp	x29, x30, [sp, #0x50]
000000000037794c	ldp	x20, x19, [sp, #0x40]
0000000000377950	ldp	x22, x21, [sp, #0x30]
0000000000377954	ldp	d9, d8, [sp, #0x20]
0000000000377958	add	sp, sp, #0x60
000000000037795c	ret
```

### `CwPictMac::SetPDFDocumentFromFile(boost::shared_ptr<MacFileReference> const&)`

- **符号原名**：`__ZN9CwPictMac22SetPDFDocumentFromFileERKN5boost10shared_ptrI16MacFileReferenceEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：30 行

```asm
0000000000377bd0	stp	x22, x21, [sp, #-0x30]!
0000000000377bd4	stp	x20, x19, [sp, #0x10]
0000000000377bd8	stp	x29, x30, [sp, #0x20]
0000000000377bdc	add	x29, sp, #0x20
0000000000377be0	mov	x19, x0
0000000000377be4	mov	x0, x1
0000000000377be8	mov	w1, #0x0
0000000000377bec	bl	__ZN16MacFileReference12SCreateCFURLERKN5boost10shared_ptrIS_EEb
0000000000377bf0	mov	x20, x0
0000000000377bf4	ldr	x0, [x19, #0x50]
0000000000377bf8	bl	0x572d58 ; symbol stub for: _CGPDFDocumentRelease
0000000000377bfc	ldr	x0, [x19, #0x40]
0000000000377c00	cbz	x0, 0x377c08
0000000000377c04	bl	0x5728c0 ; symbol stub for: _CFRelease
0000000000377c08	mov	x0, x20
0000000000377c0c	bl	0x572c5c ; symbol stub for: _CGDataProviderCreateWithURL
0000000000377c10	cbz	x0, 0x377c34
0000000000377c14	mov	x21, x0
0000000000377c18	bl	0x572d34 ; symbol stub for: _CGPDFDocumentCreateWithProvider
0000000000377c1c	str	x0, [x19, #0x50]
0000000000377c20	mov	x0, x21
0000000000377c24	bl	0x572c38 ; symbol stub for: _CGDataProviderCopyData
0000000000377c28	str	x0, [x19, #0x40]
0000000000377c2c	mov	x0, x21
0000000000377c30	bl	0x572c68 ; symbol stub for: _CGDataProviderRelease
0000000000377c34	mov	x0, x20
0000000000377c38	ldp	x29, x30, [sp, #0x20]
0000000000377c3c	ldp	x20, x19, [sp, #0x10]
0000000000377c40	ldp	x22, x21, [sp], #0x30
0000000000377c44	b	0x5728c0 ; symbol stub for: _CFRelease
```

### `CwPictMac::PutToClipboard() const`

- **符号原名**：`__ZNK9CwPictMac14PutToClipboardEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：26 行

```asm
0000000000377a60	stp	x20, x19, [sp, #-0x20]!
0000000000377a64	stp	x29, x30, [sp, #0x10]
0000000000377a68	add	x29, sp, #0x10
0000000000377a6c	ldr	x19, [x0, #0x40]
0000000000377a70	cbz	x19, 0x377aa4
0000000000377a74	mov	x0, x19
0000000000377a78	bl	0x572818 ; symbol stub for: _CFDataGetLength
0000000000377a7c	mov	x20, x0
0000000000377a80	mov	x0, x19
0000000000377a84	bl	0x57280c ; symbol stub for: _CFDataGetBytePtr
0000000000377a88	mov	x2, x0
0000000000377a8c	mov	x0, x20
0000000000377a90	mov	w1, #0x4620
0000000000377a94	movk	w1, #0x5044, lsl #16
0000000000377a98	ldp	x29, x30, [sp, #0x10]
0000000000377a9c	ldp	x20, x19, [sp], #0x20
0000000000377aa0	b	__Z9ClpBd_Puti17ClipboardDataTypePKv
0000000000377aa4	ldr	x8, [x0, #0x48]
0000000000377aa8	cbz	x8, 0x377ab8
0000000000377aac	bl	__ZNK9CwPictMac21GetPDFDataFromCGImageEv
0000000000377ab0	mov	x19, x0
0000000000377ab4	cbnz	x0, 0x377a74
0000000000377ab8	mov	w0, #-0x32
0000000000377abc	ldp	x29, x30, [sp, #0x10]
0000000000377ac0	ldp	x20, x19, [sp], #0x20
0000000000377ac4	ret
```

### `CwPictMac::CwPictMac(CwPictMac const&)`

- **符号原名**：`__ZN9CwPictMacC2ERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
0000000000377774	stp	x20, x19, [sp, #-0x20]!
0000000000377778	stp	x29, x30, [sp, #0x10]
000000000037777c	add	x29, sp, #0x10
0000000000377780	mov	x20, x1
0000000000377784	mov	x19, x0
0000000000377788	bl	__ZN10CwPictBaseC2Ev
000000000037778c	adrp	x8, 809 ; 0x6a0000
0000000000377790	add	x8, x8, #0x258
0000000000377794	str	x8, [x0]
0000000000377798	stp	xzr, xzr, [x0, #0x48]
000000000037779c	str	xzr, [x0, #0x40]
00000000003777a0	mov	x1, x20
00000000003777a4	bl	__ZN9CwPictMacaSERKS_
00000000003777a8	mov	x0, x19
00000000003777ac	ldp	x29, x30, [sp, #0x10]
00000000003777b0	ldp	x20, x19, [sp], #0x20
00000000003777b4	ret
00000000003777b8	mov	x20, x0
00000000003777bc	mov	x0, x19
00000000003777c0	bl	__ZN10CwPictBaseD2Ev
00000000003777c4	mov	x0, x20
00000000003777c8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwPictMac::CwPictMac(CGImage*)`

- **符号原名**：`__ZN9CwPictMacC2EP7CGImage`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
0000000000377824	stp	x20, x19, [sp, #-0x20]!
0000000000377828	stp	x29, x30, [sp, #0x10]
000000000037782c	add	x29, sp, #0x10
0000000000377830	mov	x20, x1
0000000000377834	mov	x19, x0
0000000000377838	bl	__ZN10CwPictBaseC2Ev
000000000037783c	adrp	x8, 809 ; 0x6a0000
0000000000377840	add	x8, x8, #0x258
0000000000377844	str	x8, [x0]
0000000000377848	stp	xzr, x20, [x0, #0x40]
000000000037784c	str	xzr, [x0, #0x50]
0000000000377850	mov	x0, x20
0000000000377854	bl	0x572cd4 ; symbol stub for: _CGImageRetain
0000000000377858	mov	x0, x19
000000000037785c	ldp	x29, x30, [sp, #0x10]
0000000000377860	ldp	x20, x19, [sp], #0x20
0000000000377864	ret
0000000000377868	mov	x20, x0
000000000037786c	mov	x0, x19
0000000000377870	bl	__ZN10CwPictBaseD2Ev
0000000000377874	mov	x0, x20
0000000000377878	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwPictMac::operator=(CwPictMac const&)`

- **符号原名**：`__ZN9CwPictMacaSERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
00000000003777cc	stp	x20, x19, [sp, #-0x20]!
00000000003777d0	stp	x29, x30, [sp, #0x10]
00000000003777d4	add	x29, sp, #0x10
00000000003777d8	mov	x19, x0
00000000003777dc	cmp	x0, x1
00000000003777e0	b.eq	0x377810
00000000003777e4	mov	x20, x1
00000000003777e8	ldr	x0, [x1, #0x48]
00000000003777ec	bl	0x572cd4 ; symbol stub for: _CGImageRetain
00000000003777f0	mov	x8, x0
00000000003777f4	ldr	x0, [x20, #0x40]
00000000003777f8	stp	x0, x8, [x19, #0x40]
00000000003777fc	cbz	x0, 0x377804
0000000000377800	bl	0x5728cc ; symbol stub for: _CFRetain
0000000000377804	ldr	x0, [x20, #0x50]
0000000000377808	bl	0x572d64 ; symbol stub for: _CGPDFDocumentRetain
000000000037780c	str	x0, [x19, #0x50]
0000000000377810	mov	x0, x19
0000000000377814	ldp	x29, x30, [sp, #0x10]
0000000000377818	ldp	x20, x19, [sp], #0x20
000000000037781c	ret
```

### `CwPictMac::~CwPictMac()`

- **符号原名**：`__ZN9CwPictMacD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
0000000000377880	stp	x20, x19, [sp, #-0x20]!
0000000000377884	stp	x29, x30, [sp, #0x10]
0000000000377888	add	x29, sp, #0x10
000000000037788c	mov	x19, x0
0000000000377890	adrp	x8, 809 ; 0x6a0000
0000000000377894	add	x8, x8, #0x258
0000000000377898	str	x8, [x0]
000000000037789c	ldr	x0, [x0, #0x48]
00000000003778a0	bl	0x572cc8 ; symbol stub for: _CGImageRelease
00000000003778a4	ldr	x0, [x19, #0x50]
00000000003778a8	bl	0x572d58 ; symbol stub for: _CGPDFDocumentRelease
00000000003778ac	ldr	x0, [x19, #0x40]
00000000003778b0	cbz	x0, 0x3778b8
00000000003778b4	bl	0x5728c0 ; symbol stub for: _CFRelease
00000000003778b8	mov	x0, x19
00000000003778bc	ldp	x29, x30, [sp, #0x10]
00000000003778c0	ldp	x20, x19, [sp], #0x20
00000000003778c4	b	__ZN10CwPictBaseD2Ev
00000000003778c8	bl	___clang_call_terminate
```

### `CwPictMac::GetPDFDocument() const`

- **符号原名**：`__ZNK9CwPictMac14GetPDFDocumentEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
0000000000377a18	stp	x20, x19, [sp, #-0x20]!
0000000000377a1c	stp	x29, x30, [sp, #0x10]
0000000000377a20	add	x29, sp, #0x10
0000000000377a24	mov	x19, x0
0000000000377a28	ldr	x0, [x0, #0x50]
0000000000377a2c	cbnz	x0, 0x377a54
0000000000377a30	ldr	x0, [x19, #0x40]
0000000000377a34	cbz	x0, 0x377a54
0000000000377a38	bl	0x572c44 ; symbol stub for: _CGDataProviderCreateWithCFData
0000000000377a3c	mov	x20, x0
0000000000377a40	bl	0x572d34 ; symbol stub for: _CGPDFDocumentCreateWithProvider
0000000000377a44	str	x0, [x19, #0x50]
0000000000377a48	mov	x0, x20
0000000000377a4c	bl	0x572c68 ; symbol stub for: _CGDataProviderRelease
0000000000377a50	ldr	x0, [x19, #0x50]
0000000000377a54	ldp	x29, x30, [sp, #0x10]
0000000000377a58	ldp	x20, x19, [sp], #0x20
0000000000377a5c	ret
```

### `CwPictMac::SetPDF(__CFData const*)`

- **符号原名**：`__ZN9CwPictMac6SetPDFEPK8__CFData`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
0000000000377ae4	stp	x20, x19, [sp, #-0x20]!
0000000000377ae8	stp	x29, x30, [sp, #0x10]
0000000000377aec	add	x29, sp, #0x10
0000000000377af0	mov	x19, x1
0000000000377af4	mov	x20, x0
0000000000377af8	ldr	x0, [x0, #0x40]
0000000000377afc	cbz	x0, 0x377b04
0000000000377b00	bl	0x5728c0 ; symbol stub for: _CFRelease
0000000000377b04	str	x19, [x20, #0x40]
0000000000377b08	cbz	x19, 0x377b1c
0000000000377b0c	mov	x0, x19
0000000000377b10	ldp	x29, x30, [sp, #0x10]
0000000000377b14	ldp	x20, x19, [sp], #0x20
0000000000377b18	b	0x5728cc ; symbol stub for: _CFRetain
0000000000377b1c	ldp	x29, x30, [sp, #0x10]
0000000000377b20	ldp	x20, x19, [sp], #0x20
0000000000377b24	ret
```

### `CwPictMac::CwPictMac()`

- **符号原名**：`__ZN9CwPictMacC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
0000000000377724	stp	x29, x30, [sp, #-0x10]!
0000000000377728	mov	x29, sp
000000000037772c	bl	__ZN10CwPictBaseC2Ev
0000000000377730	adrp	x8, 809 ; 0x6a0000
0000000000377734	add	x8, x8, #0x258
0000000000377738	str	x8, [x0]
000000000037773c	stp	xzr, xzr, [x0, #0x48]
0000000000377740	str	xzr, [x0, #0x40]
0000000000377744	ldp	x29, x30, [sp], #0x10
0000000000377748	ret
```

### `CwPictMac::CwPictMac()`

- **符号原名**：`__ZN9CwPictMacC1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
000000000037774c	stp	x29, x30, [sp, #-0x10]!
0000000000377750	mov	x29, sp
0000000000377754	bl	__ZN10CwPictBaseC2Ev
0000000000377758	adrp	x8, 809 ; 0x6a0000
000000000037775c	add	x8, x8, #0x258
0000000000377760	str	x8, [x0]
0000000000377764	stp	xzr, xzr, [x0, #0x48]
0000000000377768	str	xzr, [x0, #0x40]
000000000037776c	ldp	x29, x30, [sp], #0x10
0000000000377770	ret
```

### `CwPictMac::CanDraw() const`

- **符号原名**：`__ZNK9CwPictMac7CanDrawEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
0000000000377e10	ldr	x8, [x0, #0x40]
0000000000377e14	cbz	x8, 0x377e20
0000000000377e18	mov	w0, #0x1
0000000000377e1c	ret
0000000000377e20	ldr	x8, [x0, #0x48]
0000000000377e24	cmp	x8, #0x0
0000000000377e28	cset	w0, ne
0000000000377e2c	ret
```

### `CwPictMac::GetPDFRepresentation() const`

- **符号原名**：`__ZNK9CwPictMac20GetPDFRepresentationEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
0000000000377ac8	ldr	x8, [x0, #0x40]
0000000000377acc	cbz	x8, 0x377ad8
0000000000377ad0	mov	x0, x8
0000000000377ad4	ret
0000000000377ad8	ldr	x8, [x0, #0x48]
0000000000377adc	cbz	x8, 0x377ad0
0000000000377ae0	b	__ZNK9CwPictMac21GetPDFDataFromCGImageEv
```

### `CwPictMac::~CwPictMac()`

- **符号原名**：`__ZN9CwPictMacD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000003778d0	stp	x29, x30, [sp, #-0x10]!
00000000003778d4	mov	x29, sp
00000000003778d8	bl	__ZN9CwPictMacD2Ev
00000000003778dc	ldp	x29, x30, [sp], #0x10
00000000003778e0	b	0x5759a4 ; symbol stub for: __ZdlPv
```

