# 类反汇编规范：`CwFontMeasurerMac`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：16

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CwFontMeasurerMac::CwFontMeasurerMac(Font const&)` | 27 | Medium |
| `CwFontMeasurerMac::CalculateMetrics()` | 67 | Complex |
| `CwFontMeasurerMac::CalculateAttributes()` | 26 | Medium |
| `CwFontMeasurerMac::CwFontMeasurerMac(Font const&)` | 1 | Trivial/Inline |
| `CwFontMeasurerMac::~CwFontMeasurerMac()` | 22 | Medium |
| `CwFontMeasurerMac::~CwFontMeasurerMac()` | 1 | Trivial/Inline |
| `CwFontMeasurerMac::~CwFontMeasurerMac()` | 5 | Medium |
| `CwFontMeasurerMac::MeasureTextRectsWithTrailingSpaces(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 298 | Complex |
| `CwFontMeasurerMac::MeasureText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned int) const` | 57 | Complex |
| `CwFontMeasurerMac::UpdateLineRefForString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 120 | Complex |
| `CwFontMeasurerMac::MeasureTextBox(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 2 | Trivial/Inline |
| `CwFontMeasurerMac::GetTextWidth(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 112 | Complex |
| `CwFontMeasurerMac::GetTabWidth() const` | 33 | Complex |
| `CwFontMeasurerMac::GetTopRelativeToBaseline(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 8 | Medium |
| `CwFontMeasurerMac::GetBottomRelativeToBaseline(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 8 | Medium |
| `CwFontMeasurerMac::MeasureAboveBaselineBox(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CwFontMeasurerMac::MeasureTextRectsWithTrailingSpaces(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK17CwFontMeasurerMac34MeasureTextRectsWithTrailingSpacesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：298 行

```asm
0000000000355384	sub	sp, sp, #0x140
0000000000355388	stp	d11, d10, [sp, #0xc0]
000000000035538c	stp	d9, d8, [sp, #0xd0]
0000000000355390	stp	x28, x27, [sp, #0xe0]
0000000000355394	stp	x26, x25, [sp, #0xf0]
0000000000355398	stp	x24, x23, [sp, #0x100]
000000000035539c	stp	x22, x21, [sp, #0x110]
00000000003553a0	stp	x20, x19, [sp, #0x120]
00000000003553a4	stp	x29, x30, [sp, #0x130]
00000000003553a8	add	x29, sp, #0x130
00000000003553ac	mov	x21, x1
00000000003553b0	mov	x19, x0
00000000003553b4	mov	x20, x8
00000000003553b8	sub	x8, x29, #0x90
00000000003553bc	mov	w2, #0x3
00000000003553c0	bl	__ZNK17CwFontMeasurerMac11MeasureTextERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEj
00000000003553c4	mov	x0, x19
00000000003553c8	mov	x1, x21
00000000003553cc	bl	__ZNK17CwFontMeasurerMac22UpdateLineRefForStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003553d0	bl	0x572ed8 ; symbol stub for: _CTLineGetGlyphRuns
00000000003553d4	mov	x22, x0
00000000003553d8	bl	0x572788 ; symbol stub for: _CFArrayGetCount
00000000003553dc	mov	x23, x0
00000000003553e0	adrp	x8, 883 ; 0x6c8000
00000000003553e4	ldr	x0, [x8, #0x778] ; Objc class ref: bad class ref
00000000003553e8	mov	x2, x21
00000000003553ec	bl	"_objc_msgSend$stringWithStdUTF8String:"
00000000003553f0	mov	x29, x29
00000000003553f4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003553f8	mov	x19, x0
00000000003553fc	bl	_objc_msgSend$length
0000000000355400	mov	x1, x0
0000000000355404	add	x0, sp, #0x88
0000000000355408	bl	__ZNSt3__16vectorIN2cs12RectTemplateIdEENS_9allocatorIS3_EEEC2Em
000000000035540c	cmp	x23, #0x1
0000000000355410	b.lt	0x35551c
0000000000355414	mov	x24, #0x0
0000000000355418	ldur	d8, [x29, #-0x80]
000000000035541c	ldur	d9, [x29, #-0x90]
0000000000355420	movi	d10, #0000000000000000
0000000000355424	mov	x0, x22
0000000000355428	mov	x1, x24
000000000035542c	bl	0x572794 ; symbol stub for: _CFArrayGetValueAtIndex
0000000000355430	mov	x27, x0
0000000000355434	bl	0x572f14 ; symbol stub for: _CTRunGetGlyphCount
0000000000355438	mov	x25, x0
000000000035543c	cmp	x0, #0x1
0000000000355440	b.lt	0x355510
0000000000355444	mov	x0, x27
0000000000355448	bl	0x572f08 ; symbol stub for: _CTRunGetAdvancesPtr
000000000035544c	mov	x26, x0
0000000000355450	stp	xzr, xzr, [sp, #0x30]
0000000000355454	str	xzr, [sp, #0x40]
0000000000355458	cbnz	x0, 0x355480
000000000035545c	add	x0, sp, #0x30
0000000000355460	mov	x1, x25
0000000000355464	bl	__ZNSt3__16vectorI6CGSizeNS_9allocatorIS1_EEE6resizeEm
0000000000355468	ldr	x3, [sp, #0x30]
000000000035546c	mov	x0, x27
0000000000355470	mov	x1, #0x0
0000000000355474	mov	x2, x25
0000000000355478	bl	0x572efc ; symbol stub for: _CTRunGetAdvances
000000000035547c	ldr	x26, [sp, #0x30]
0000000000355480	mov	x0, x27
0000000000355484	bl	0x572f2c ; symbol stub for: _CTRunGetStringIndicesPtr
0000000000355488	stp	xzr, xzr, [sp]
000000000035548c	str	xzr, [sp, #0x10]
0000000000355490	cbnz	x0, 0x3554b8
0000000000355494	mov	x0, sp
0000000000355498	mov	x1, x25
000000000035549c	bl	__ZNSt3__16vectorIlNS_9allocatorIlEEE6resizeEm
00000000003554a0	ldr	x3, [sp]
00000000003554a4	mov	x0, x27
00000000003554a8	mov	x1, #0x0
00000000003554ac	mov	x2, x25
00000000003554b0	bl	0x572f20 ; symbol stub for: _CTRunGetStringIndices
00000000003554b4	ldr	x0, [sp]
00000000003554b8	ldr	x8, [x0]
00000000003554bc	ldp	x9, x10, [sp, #0x88]
00000000003554c0	sub	x10, x10, x9
00000000003554c4	cmp	x8, x10, asr #5
00000000003554c8	b.hs	0x355620
00000000003554cc	ldr	d0, [x26], #0x10
00000000003554d0	add	x8, x9, x8, lsl #5
00000000003554d4	str	d9, [x8]
00000000003554d8	fadd	d0, d0, d10
00000000003554dc	str	xzr, [x8, #0x8]
00000000003554e0	stp	d8, d0, [x8, #0x10]
00000000003554e4	add	x0, x0, #0x8
00000000003554e8	subs	x25, x25, #0x1
00000000003554ec	b.ne	0x3554b8
00000000003554f0	ldr	x0, [sp]
00000000003554f4	cbz	x0, 0x355500
00000000003554f8	str	x0, [sp, #0x8]
00000000003554fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000355500	ldr	x0, [sp, #0x30]
0000000000355504	cbz	x0, 0x355510
0000000000355508	str	x0, [sp, #0x38]
000000000035550c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000355510	add	x24, x24, #0x1
0000000000355514	cmp	x24, x23
0000000000355518	b.ne	0x355424
000000000035551c	stp	xzr, xzr, [x20]
0000000000355520	str	xzr, [x20, #0x10]
0000000000355524	add	x0, sp, #0x30
0000000000355528	mov	x1, x21
000000000035552c	bl	0x573874 ; symbol stub for: __ZN12UTF8IteratorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000355530	add	x0, sp, #0x30
0000000000355534	bl	0x574b94 ; symbol stub for: __ZNK12UTF8Iterator5AtEndEv
0000000000355538	cbnz	w0, 0x3555e0
000000000035553c	add	x0, sp, #0x30
0000000000355540	bl	0x574b70 ; symbol stub for: __ZNK12UTF8Iterator13GetUTF16IndexEv
0000000000355544	ldp	x9, x8, [sp, #0x88]
0000000000355548	sub	x8, x8, x9
000000000035554c	cmp	x0, x8, asr #5
0000000000355550	b.hs	0x355684
0000000000355554	add	x0, sp, #0x30
0000000000355558	bl	0x574b70 ; symbol stub for: __ZNK12UTF8Iterator13GetUTF16IndexEv
000000000035555c	ldr	x8, [sp, #0x88]
0000000000355560	add	x1, x8, x0, lsl #5
0000000000355564	ldp	x8, x9, [x20, #0x8]
0000000000355568	cmp	x8, x9
000000000035556c	b.eq	0x35558c
0000000000355570	ldr	q0, [x1]
0000000000355574	str	q0, [x8]
0000000000355578	ldr	q0, [x1, #0x10]
000000000035557c	str	q0, [x8, #0x10]
0000000000355580	add	x8, x8, #0x20
0000000000355584	str	x8, [x20, #0x8]
0000000000355588	b	0x355594
000000000035558c	mov	x0, x20
0000000000355590	bl	__ZNSt3__16vectorIN2cs12RectTemplateIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
0000000000355594	add	x0, sp, #0x30
0000000000355598	bl	0x574b7c ; symbol stub for: __ZNK12UTF8Iterator13GetUTF8LengthEv
000000000035559c	cmp	x0, #0x2
00000000003555a0	b.lo	0x3555cc
00000000003555a4	ldr	x21, [x20, #0x8]
00000000003555a8	add	x0, sp, #0x30
00000000003555ac	bl	0x574b7c ; symbol stub for: __ZNK12UTF8Iterator13GetUTF8LengthEv
00000000003555b0	movi.2d	v0, #0000000000000000
00000000003555b4	stp	q0, q0, [sp]
00000000003555b8	sub	x2, x0, #0x1
00000000003555bc	mov	x3, sp
00000000003555c0	mov	x0, x20
00000000003555c4	mov	x1, x21
00000000003555c8	bl	__ZNSt3__16vectorIN2cs12RectTemplateIdEENS_9allocatorIS3_EEE6insertENS_11__wrap_iterIPKS3_EEmRS8_
00000000003555cc	mov	x8, sp
00000000003555d0	add	x0, sp, #0x30
00000000003555d4	mov	w1, #0x0
00000000003555d8	bl	0x57388c ; symbol stub for: __ZN12UTF8IteratorppEi
00000000003555dc	b	0x355530
00000000003555e0	ldr	x0, [sp, #0x88]
00000000003555e4	cbz	x0, 0x3555f0
00000000003555e8	str	x0, [sp, #0x90]
00000000003555ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003555f0	mov	x0, x19
00000000003555f4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003555f8	ldp	x29, x30, [sp, #0x130]
00000000003555fc	ldp	x20, x19, [sp, #0x120]
0000000000355600	ldp	x22, x21, [sp, #0x110]
0000000000355604	ldp	x24, x23, [sp, #0x100]
0000000000355608	ldp	x26, x25, [sp, #0xf0]
000000000035560c	ldp	x28, x27, [sp, #0xe0]
0000000000355610	ldp	d9, d8, [sp, #0xd0]
0000000000355614	ldp	d11, d10, [sp, #0xc0]
0000000000355618	add	sp, sp, #0x140
000000000035561c	ret
0000000000355620	mov	w0, #0x20
0000000000355624	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000355628	mov	x20, x0
000000000035562c	adrp	x1, 729 ; 0x62e000
0000000000355630	add	x1, x1, #0x4ff ; literal pool for: "currentUTF16Index < utf16Rects.size()"
0000000000355634	add	x0, sp, #0x70
0000000000355638	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000035563c	adrp	x1, 729 ; 0x62e000
0000000000355640	add	x1, x1, #0x525 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/Mac/CwFontMeasurerMac.mm"
0000000000355644	add	x0, sp, #0x58
0000000000355648	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000035564c	mov	w22, #0x1
0000000000355650	add	x1, sp, #0x70
0000000000355654	add	x2, sp, #0x58
0000000000355658	mov	x0, x20
000000000035565c	mov	w3, #0x77
0000000000355660	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
0000000000355664	mov	w22, #0x0
0000000000355668	adrp	x1, 805 ; 0x67a000
000000000035566c	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
0000000000355670	adrp	x2, 804 ; 0x679000
0000000000355674	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
0000000000355678	mov	x0, x20
000000000035567c	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000355680	b	0x3556e4
0000000000355684	mov	w0, #0x20
0000000000355688	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000035568c	mov	x22, x0
0000000000355690	adrp	x1, 729 ; 0x62e000
0000000000355694	add	x1, x1, #0x591 ; literal pool for: "i.GetUTF16Index() < utf16Rects.size()"
0000000000355698	mov	x0, sp
000000000035569c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003556a0	adrp	x1, 729 ; 0x62e000
00000000003556a4	add	x1, x1, #0x525 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/Mac/CwFontMeasurerMac.mm"
00000000003556a8	add	x0, sp, #0x70
00000000003556ac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003556b0	mov	w23, #0x1
00000000003556b4	mov	x1, sp
00000000003556b8	add	x2, sp, #0x70
00000000003556bc	mov	x0, x22
00000000003556c0	mov	w3, #0x82
00000000003556c4	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000003556c8	mov	w23, #0x0
00000000003556cc	adrp	x1, 805 ; 0x67a000
00000000003556d0	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000003556d4	adrp	x2, 804 ; 0x679000
00000000003556d8	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000003556dc	mov	x0, x22
00000000003556e0	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000003556e4	brk	#0x1
00000000003556e8	b	0x3557cc
00000000003556ec	mov	x21, x0
00000000003556f0	b	0x35581c
00000000003556f4	mov	x21, x0
00000000003556f8	ldrsb	w8, [sp, #0x87]
00000000003556fc	tbz	w8, #0x1f, 0x355708
0000000000355700	ldr	x0, [sp, #0x70]
0000000000355704	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000355708	ldrsb	w8, [sp, #0x17]
000000000035570c	tbz	w8, #0x1f, 0x355720
0000000000355710	ldr	x0, [sp]
0000000000355714	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000355718	tbnz	w23, #0x0, 0x355760
000000000035571c	b	0x3557d0
0000000000355720	cbnz	w23, 0x355760
0000000000355724	b	0x3557d0
0000000000355728	mov	x21, x0
000000000035572c	ldrsb	w8, [sp, #0x17]
0000000000355730	tbz	w8, #0x1f, 0x355760
0000000000355734	ldr	x0, [sp]
0000000000355738	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000035573c	b	0x355760
0000000000355740	mov	x21, x0
0000000000355744	b	0x3557ec
0000000000355748	b	0x355750
000000000035574c	b	0x355774
0000000000355750	mov	x21, x0
0000000000355754	b	0x3557fc
0000000000355758	b	0x3557cc
000000000035575c	mov	x21, x0
0000000000355760	mov	x0, x22
0000000000355764	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000355768	b	0x3557d0
; ... (truncated 48 instructions)
```

### `CwFontMeasurerMac::UpdateLineRefForString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK17CwFontMeasurerMac22UpdateLineRefForStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：120 行

```asm
0000000000355910	sub	sp, sp, #0x80
0000000000355914	stp	x22, x21, [sp, #0x50]
0000000000355918	stp	x20, x19, [sp, #0x60]
000000000035591c	stp	x29, x30, [sp, #0x70]
0000000000355920	add	x29, sp, #0x70
0000000000355924	mov	x19, x1
0000000000355928	mov	x20, x0
000000000035592c	ldr	x8, [x0, #0x48]
0000000000355930	cbnz	x8, 0x3559b8
0000000000355934	ldrb	w8, [x19, #0x17]
0000000000355938	sxtb	w9, w8
000000000035593c	ldr	x10, [x19, #0x8]
0000000000355940	cmp	w9, #0x0
0000000000355944	csel	x2, x10, x8, lt
0000000000355948	ldrb	w10, [x20, #0x67]
000000000035594c	sxtb	w9, w10
0000000000355950	ldr	x11, [x20, #0x58]
0000000000355954	cmp	w9, #0x0
0000000000355958	csel	x10, x11, x10, lt
000000000035595c	cmp	x2, x10
0000000000355960	b.ne	0x3559b8
0000000000355964	mov	x10, x20
0000000000355968	ldr	x11, [x10, #0x50]!
000000000035596c	cmp	w9, #0x0
0000000000355970	csel	x1, x11, x10, lt
0000000000355974	tbnz	w8, #0x7, 0x3559ac
0000000000355978	cbz	x2, 0x3559a4
000000000035597c	sub	x8, x8, #0x1
0000000000355980	mov	x9, x19
0000000000355984	ldrb	w10, [x9], #0x1
0000000000355988	ldrb	w11, [x1], #0x1
000000000035598c	cmp	w10, w11
0000000000355990	ccmp	x8, #0x0, #0x4, eq
0000000000355994	sub	x8, x8, #0x1
0000000000355998	b.ne	0x355984
000000000035599c	cmp	w10, w11
00000000003559a0	b.ne	0x3559b8
00000000003559a4	mov	x21, #0x0
00000000003559a8	b	0x355a04
00000000003559ac	ldr	x0, [x19]
00000000003559b0	bl	0x575e84 ; symbol stub for: _memcmp
00000000003559b4	cbz	w0, 0x3559a4
00000000003559b8	ldr	x2, [x20, #0x40]
00000000003559bc	add	x0, sp, #0x38
00000000003559c0	mov	x1, x19
00000000003559c4	bl	__ZN15StCoreTextGuardC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPK14__CFDictionary
00000000003559c8	add	x0, sp, #0x38
00000000003559cc	bl	__ZNK15StCoreTextGuard15GetCoreTextLineEv
00000000003559d0	mov	x21, x0
00000000003559d4	cbz	x0, 0x355a1c
00000000003559d8	ldr	x0, [x20, #0x48]
00000000003559dc	cbz	x0, 0x3559e4
00000000003559e0	bl	0x5728c0 ; symbol stub for: _CFRelease
00000000003559e4	str	x21, [x20, #0x48]
00000000003559e8	mov	x0, x21
00000000003559ec	bl	0x5728cc ; symbol stub for: _CFRetain
00000000003559f0	add	x0, x20, #0x50
00000000003559f4	mov	x1, x19
00000000003559f8	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000003559fc	add	x0, sp, #0x38
0000000000355a00	bl	__ZN15StCoreTextGuardD1Ev
0000000000355a04	mov	x0, x21
0000000000355a08	ldp	x29, x30, [sp, #0x70]
0000000000355a0c	ldp	x20, x19, [sp, #0x60]
0000000000355a10	ldp	x22, x21, [sp, #0x50]
0000000000355a14	add	sp, sp, #0x80
0000000000355a18	ret
0000000000355a1c	mov	w0, #0x20
0000000000355a20	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000355a24	mov	x19, x0
0000000000355a28	adrp	x1, 729 ; 0x62e000
0000000000355a2c	add	x1, x1, #0x5b7 ; literal pool for: "lineRef"
0000000000355a30	add	x0, sp, #0x20
0000000000355a34	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000355a38	adrp	x1, 729 ; 0x62e000
0000000000355a3c	add	x1, x1, #0x525 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/Mac/CwFontMeasurerMac.mm"
0000000000355a40	add	x0, sp, #0x8
0000000000355a44	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000355a48	mov	w21, #0x1
0000000000355a4c	add	x1, sp, #0x20
0000000000355a50	add	x2, sp, #0x8
0000000000355a54	mov	x0, x19
0000000000355a58	mov	w3, #0x131
0000000000355a5c	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
0000000000355a60	mov	w21, #0x0
0000000000355a64	adrp	x1, 805 ; 0x67a000
0000000000355a68	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
0000000000355a6c	adrp	x2, 804 ; 0x679000
0000000000355a70	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
0000000000355a74	mov	x0, x19
0000000000355a78	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000355a7c	brk	#0x1
0000000000355a80	mov	x20, x0
0000000000355a84	ldrsb	w8, [sp, #0x1f]
0000000000355a88	tbz	w8, #0x1f, 0x355a94
0000000000355a8c	ldr	x0, [sp, #0x8]
0000000000355a90	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000355a94	ldrsb	w8, [sp, #0x37]
0000000000355a98	tbz	w8, #0x1f, 0x355aac
0000000000355a9c	ldr	x0, [sp, #0x20]
0000000000355aa0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000355aa4	tbnz	w21, #0x0, 0x355ad0
0000000000355aa8	b	0x355ae0
0000000000355aac	cbnz	w21, 0x355ad0
0000000000355ab0	b	0x355ae0
0000000000355ab4	mov	x20, x0
0000000000355ab8	ldrsb	w8, [sp, #0x37]
0000000000355abc	tbz	w8, #0x1f, 0x355ad0
0000000000355ac0	ldr	x0, [sp, #0x20]
0000000000355ac4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000355ac8	b	0x355ad0
0000000000355acc	mov	x20, x0
0000000000355ad0	mov	x0, x19
0000000000355ad4	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000355ad8	b	0x355ae0
0000000000355adc	mov	x20, x0
0000000000355ae0	add	x0, sp, #0x38
0000000000355ae4	bl	__ZN15StCoreTextGuardD1Ev
0000000000355ae8	mov	x0, x20
0000000000355aec	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwFontMeasurerMac::GetTextWidth(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK17CwFontMeasurerMac12GetTextWidthERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：112 行

```asm
0000000000355d3c	sub	sp, sp, #0x70
0000000000355d40	stp	d9, d8, [sp, #0x30]
0000000000355d44	stp	x22, x21, [sp, #0x40]
0000000000355d48	stp	x20, x19, [sp, #0x50]
0000000000355d4c	stp	x29, x30, [sp, #0x60]
0000000000355d50	add	x29, sp, #0x60
0000000000355d54	ldrb	w8, [x1, #0x17]
0000000000355d58	sxtb	w9, w8
0000000000355d5c	ldr	x10, [x1, #0x8]
0000000000355d60	cmp	w9, #0x0
0000000000355d64	csel	x8, x10, x8, lt
0000000000355d68	cbz	x8, 0x355e90
0000000000355d6c	mov	x20, x1
0000000000355d70	mov	x19, x0
0000000000355d74	adrp	x8, 891 ; 0x6d0000
0000000000355d78	add	x8, x8, #0xfd0
0000000000355d7c	ldaprb	w8, [x8]
0000000000355d80	tbz	w8, #0x0, 0x355eb0
0000000000355d84	ldrb	w8, [x20, #0x17]
0000000000355d88	sxtb	w9, w8
0000000000355d8c	ldr	x10, [x20, #0x8]
0000000000355d90	cmp	w9, #0x0
0000000000355d94	csel	x8, x10, x8, lt
0000000000355d98	cmp	x8, #0x2
0000000000355d9c	b.hi	0x355dfc
0000000000355da0	str	x20, [sp, #0x8]
0000000000355da4	adrp	x0, 891 ; 0x6d0000
0000000000355da8	add	x0, x0, #0xfb8
0000000000355dac	adrp	x21, 805 ; 0x67a000
0000000000355db0	ldr	x21, [x21, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000355db4	add	x3, sp, #0x8
0000000000355db8	add	x4, sp, #0x28
0000000000355dbc	mov	x1, x20
0000000000355dc0	mov	x2, x21
0000000000355dc4	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_3mapI4FontdNS_4lessIS9_EENS5_INS_4pairIKS9_dEEEEEEEENS_19__map_value_compareIS7_SH_NSA_IS7_EELb1EEENS5_ISH_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSR_IJEEEEEENSC_INS_15__tree_iteratorISH_PNS_11__tree_nodeISH_PvEElEEbEERKT_DpOT0_
0000000000355dc8	add	x22, x0, #0x38
0000000000355dcc	mov	x0, x19
0000000000355dd0	bl	__ZNK18CwFontMeasurerBase7GetFontEv
0000000000355dd4	mov	x1, x0
0000000000355dd8	str	x0, [sp, #0x8]
0000000000355ddc	add	x3, sp, #0x8
0000000000355de0	add	x4, sp, #0x28
0000000000355de4	mov	x0, x22
0000000000355de8	mov	x2, x21
0000000000355dec	bl	__ZNSt3__16__treeINS_12__value_typeI4FontdEENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
0000000000355df0	ldr	d8, [x0, #0x38]
0000000000355df4	fcmp	d8, #0.0
0000000000355df8	b.ne	0x355e94
0000000000355dfc	add	x8, sp, #0x8
0000000000355e00	mov	x0, x19
0000000000355e04	mov	x1, x20
0000000000355e08	mov	w2, #0x7
0000000000355e0c	bl	__ZNK17CwFontMeasurerMac11MeasureTextERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEj
0000000000355e10	ldr	d0, [sp, #0x20]
0000000000355e14	ldr	d1, [sp, #0x10]
0000000000355e18	fsub	d8, d0, d1
0000000000355e1c	ldrb	w8, [x20, #0x17]
0000000000355e20	sxtb	w9, w8
0000000000355e24	ldr	x10, [x20, #0x8]
0000000000355e28	cmp	w9, #0x0
0000000000355e2c	csel	x8, x10, x8, lt
0000000000355e30	cmp	x8, #0x2
0000000000355e34	b.hi	0x355e94
0000000000355e38	str	x20, [sp, #0x8]
0000000000355e3c	adrp	x0, 891 ; 0x6d0000
0000000000355e40	add	x0, x0, #0xfb8
0000000000355e44	adrp	x21, 805 ; 0x67a000
0000000000355e48	ldr	x21, [x21, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000355e4c	add	x3, sp, #0x8
0000000000355e50	add	x4, sp, #0x28
0000000000355e54	mov	x1, x20
0000000000355e58	mov	x2, x21
0000000000355e5c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_3mapI4FontdNS_4lessIS9_EENS5_INS_4pairIKS9_dEEEEEEEENS_19__map_value_compareIS7_SH_NSA_IS7_EELb1EEENS5_ISH_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSR_IJEEEEEENSC_INS_15__tree_iteratorISH_PNS_11__tree_nodeISH_PvEElEEbEERKT_DpOT0_
0000000000355e60	add	x20, x0, #0x38
0000000000355e64	mov	x0, x19
0000000000355e68	bl	__ZNK18CwFontMeasurerBase7GetFontEv
0000000000355e6c	mov	x1, x0
0000000000355e70	str	x0, [sp, #0x8]
0000000000355e74	add	x3, sp, #0x8
0000000000355e78	add	x4, sp, #0x28
0000000000355e7c	mov	x0, x20
0000000000355e80	mov	x2, x21
0000000000355e84	bl	__ZNSt3__16__treeINS_12__value_typeI4FontdEENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
0000000000355e88	str	d8, [x0, #0x38]
0000000000355e8c	b	0x355e94
0000000000355e90	movi	d8, #0000000000000000
0000000000355e94	fmov	d0, d8
0000000000355e98	ldp	x29, x30, [sp, #0x60]
0000000000355e9c	ldp	x20, x19, [sp, #0x50]
0000000000355ea0	ldp	x22, x21, [sp, #0x40]
0000000000355ea4	ldp	d9, d8, [sp, #0x30]
0000000000355ea8	add	sp, sp, #0x70
0000000000355eac	ret
0000000000355eb0	adrp	x0, 891 ; 0x6d0000
0000000000355eb4	add	x0, x0, #0xfd0
0000000000355eb8	bl	0x575a34 ; symbol stub for: ___cxa_guard_acquire
0000000000355ebc	cbz	w0, 0x355d84
0000000000355ec0	adrp	x1, 891 ; 0x6d0000
0000000000355ec4	add	x1, x1, #0xfb8
0000000000355ec8	str	xzr, [x1, #0x10]
0000000000355ecc	mov	x8, x1
0000000000355ed0	str	xzr, [x8, #0x8]!
0000000000355ed4	str	x8, [x1]
0000000000355ed8	adrp	x0, 0 ; 0x355000
0000000000355edc	add	x0, x0, #0xefc
0000000000355ee0	adrp	x2, -853 ; 0x0
0000000000355ee4	add	x2, x2, #0x0
0000000000355ee8	bl	0x5759e0 ; symbol stub for: ___cxa_atexit
0000000000355eec	adrp	x0, 891 ; 0x6d0000
0000000000355ef0	add	x0, x0, #0xfd0
0000000000355ef4	bl	0x575a40 ; symbol stub for: ___cxa_guard_release
0000000000355ef8	b	0x355d84
```

### `CwFontMeasurerMac::CalculateMetrics()`

- **符号原名**：`__ZN17CwFontMeasurerMac16CalculateMetricsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：67 行

```asm
000000000035519c	sub	sp, sp, #0x50
00000000003551a0	stp	d9, d8, [sp, #0x20]
00000000003551a4	stp	x20, x19, [sp, #0x30]
00000000003551a8	stp	x29, x30, [sp, #0x40]
00000000003551ac	add	x29, sp, #0x40
00000000003551b0	mov	x19, x0
00000000003551b4	bl	__ZNK18CwFontMeasurerBase7GetFontEv
00000000003551b8	ldr	d0, [x0, #0x8]
00000000003551bc	fmov	d1, #6.00000000
00000000003551c0	fcmp	d0, d1
00000000003551c4	b.pl	0x3551d8
00000000003551c8	dup.2d	v0, v0[0]
00000000003551cc	stur	q0, [x19, #0x8]
00000000003551d0	stp	xzr, xzr, [x19, #0x18]
00000000003551d4	b	0x355294
00000000003551d8	adrp	x8, 565 ; 0x58a000
00000000003551dc	ldr	d1, [x8, #0xda0]
00000000003551e0	fdiv	d2, d0, d1
00000000003551e4	fmin	d8, d0, d1
00000000003551e8	fcmp	d0, d1
00000000003551ec	fmov	d0, #1.00000000
00000000003551f0	fcsel	d9, d2, d0, gt
00000000003551f4	mov	x0, x19
00000000003551f8	bl	__ZNK18CwFontMeasurerBase7GetFontEv
00000000003551fc	add	x8, sp, #0x8
0000000000355200	fmov	d0, d8
0000000000355204	bl	__ZN4Font12FontWithSizeERKS_d
0000000000355208	add	x0, sp, #0x8
000000000035520c	bl	__ZN12_GLOBAL__N_119GetCTFontFromFontIDERK4Font
0000000000355210	mov	x20, x0
0000000000355214	cbnz	x0, 0x355254
0000000000355218	mov	x0, x19
000000000035521c	bl	__ZNK18CwFontMeasurerBase7GetFontEv
0000000000355220	ldr	b0, [x0, #0x10]
0000000000355224	ucvtf	d8, d0
0000000000355228	mov	x0, x19
000000000035522c	bl	__ZNK18CwFontMeasurerBase7GetFontEv
0000000000355230	ldr	d0, [x0, #0x8]
0000000000355234	fcvtzs	w2, d0
0000000000355238	add	x0, sp, #0x8
000000000035523c	mov	w1, #0x15
0000000000355240	fmov	d0, d8
0000000000355244	bl	__ZN4FontC1Esdh
0000000000355248	add	x0, sp, #0x8
000000000035524c	bl	__ZN12_GLOBAL__N_119GetCTFontFromFontIDERK4Font
0000000000355250	mov	x20, x0
0000000000355254	mov	x0, x20
0000000000355258	bl	0x572e6c ; symbol stub for: _CTFontGetAscent
000000000035525c	fmul	d0, d9, d0
0000000000355260	str	d0, [x19, #0x10]
0000000000355264	mov	x0, x20
0000000000355268	bl	0x572e84 ; symbol stub for: _CTFontGetDescent
000000000035526c	fmul	d0, d9, d0
0000000000355270	str	d0, [x19, #0x18]
0000000000355274	mov	x0, x20
0000000000355278	bl	0x572e90 ; symbol stub for: _CTFontGetLeading
000000000035527c	fmul	d0, d9, d0
0000000000355280	str	d0, [x19, #0x20]
0000000000355284	mov	x0, x20
0000000000355288	bl	0x572e78 ; symbol stub for: _CTFontGetCapHeight
000000000035528c	fmul	d0, d9, d0
0000000000355290	str	d0, [x19, #0x8]
0000000000355294	ldp	x29, x30, [sp, #0x40]
0000000000355298	ldp	x20, x19, [sp, #0x30]
000000000035529c	ldp	d9, d8, [sp, #0x20]
00000000003552a0	add	sp, sp, #0x50
00000000003552a4	ret
```

### `CwFontMeasurerMac::MeasureText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned int) const`

- **符号原名**：`__ZNK17CwFontMeasurerMac11MeasureTextERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEj`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：57 行

```asm
000000000035582c	sub	sp, sp, #0x70
0000000000355830	stp	d11, d10, [sp, #0x20]
0000000000355834	stp	d9, d8, [sp, #0x30]
0000000000355838	stp	x22, x21, [sp, #0x40]
000000000035583c	stp	x20, x19, [sp, #0x50]
0000000000355840	stp	x29, x30, [sp, #0x60]
0000000000355844	add	x29, sp, #0x60
0000000000355848	mov	x20, x2
000000000035584c	mov	x19, x8
0000000000355850	movi.2d	v0, #0000000000000000
0000000000355854	stp	q0, q0, [x8]
0000000000355858	bl	__ZNK17CwFontMeasurerMac22UpdateLineRefForStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000035585c	cbz	x0, 0x3558f4
0000000000355860	mov	x21, x0
0000000000355864	mov	x1, #0x0
0000000000355868	bl	0x572ecc ; symbol stub for: _CTLineGetBoundsWithOptions
000000000035586c	fmov	d8, d0
0000000000355870	fmov	d9, d1
0000000000355874	fmov	d10, d2
0000000000355878	fmov	d11, d3
000000000035587c	stp	xzr, xzr, [sp, #0x10]
0000000000355880	str	xzr, [sp, #0x8]
0000000000355884	add	x1, sp, #0x18
0000000000355888	add	x2, sp, #0x10
000000000035588c	add	x3, sp, #0x8
0000000000355890	mov	x0, x21
0000000000355894	bl	0x572ef0 ; symbol stub for: _CTLineGetTypographicBounds
0000000000355898	ldr	d0, [sp, #0x18]
000000000035589c	fadd	d1, d9, d11
00000000003558a0	fsub	d11, d0, d1
00000000003558a4	fsub	d0, d0, d9
00000000003558a8	stp	d11, d8, [x19]
00000000003558ac	fadd	d8, d8, d10
00000000003558b0	stp	d0, d8, [x19, #0x10]
00000000003558b4	tbz	w20, #0x0, 0x3558c4
00000000003558b8	tbnz	w20, #0x2, 0x3558d8
00000000003558bc	tbz	w20, #0x1, 0x3558e0
00000000003558c0	b	0x3558f4
00000000003558c4	mov	x0, x21
00000000003558c8	bl	0x572ee4 ; symbol stub for: _CTLineGetTrailingWhitespaceWidth
00000000003558cc	fsub	d0, d8, d0
00000000003558d0	str	d0, [x19, #0x18]
00000000003558d4	tbz	w20, #0x2, 0x3558bc
00000000003558d8	str	xzr, [x19, #0x8]
00000000003558dc	tbnz	w20, #0x1, 0x3558f4
00000000003558e0	ldr	d0, [sp, #0x18]
00000000003558e4	fcmp	d11, d0
00000000003558e8	b.le	0x3558f0
00000000003558ec	str	d0, [x19]
00000000003558f0	str	d0, [x19, #0x10]
00000000003558f4	ldp	x29, x30, [sp, #0x60]
00000000003558f8	ldp	x20, x19, [sp, #0x50]
00000000003558fc	ldp	x22, x21, [sp, #0x40]
0000000000355900	ldp	d9, d8, [sp, #0x30]
0000000000355904	ldp	d11, d10, [sp, #0x20]
0000000000355908	add	sp, sp, #0x70
000000000035590c	ret
```

### `CwFontMeasurerMac::GetTabWidth() const`

- **符号原名**：`__ZNK17CwFontMeasurerMac11GetTabWidthEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：33 行

```asm
0000000000355f24	sub	sp, sp, #0x50
0000000000355f28	stp	d9, d8, [sp, #0x20]
0000000000355f2c	stp	x20, x19, [sp, #0x30]
0000000000355f30	stp	x29, x30, [sp, #0x40]
0000000000355f34	add	x29, sp, #0x40
0000000000355f38	mov	x19, x0
0000000000355f3c	adrp	x1, 719 ; 0x624000
0000000000355f40	add	x1, x1, #0xf5e ; literal pool for: "K"
0000000000355f44	add	x0, sp, #0x8
0000000000355f48	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000355f4c	ldr	x8, [x19]
0000000000355f50	ldr	x8, [x8, #0x28]
0000000000355f54	add	x1, sp, #0x8
0000000000355f58	mov	x0, x19
0000000000355f5c	blr	x8
0000000000355f60	fmov	d8, d0
0000000000355f64	ldrsb	w8, [sp, #0x1f]
0000000000355f68	tbz	w8, #0x1f, 0x355f74
0000000000355f6c	ldr	x0, [sp, #0x8]
0000000000355f70	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000355f74	fmov	d0, d8
0000000000355f78	ldp	x29, x30, [sp, #0x40]
0000000000355f7c	ldp	x20, x19, [sp, #0x30]
0000000000355f80	ldp	d9, d8, [sp, #0x20]
0000000000355f84	add	sp, sp, #0x50
0000000000355f88	ret
0000000000355f8c	mov	x19, x0
0000000000355f90	ldrsb	w8, [sp, #0x1f]
0000000000355f94	tbz	w8, #0x1f, 0x355fa0
0000000000355f98	ldr	x0, [sp, #0x8]
0000000000355f9c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000355fa0	mov	x0, x19
0000000000355fa4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwFontMeasurerMac::CwFontMeasurerMac(Font const&)`

- **符号原名**：`__ZN17CwFontMeasurerMacC2ERK4Font`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
0000000000355130	stp	x20, x19, [sp, #-0x20]!
0000000000355134	stp	x29, x30, [sp, #0x10]
0000000000355138	add	x29, sp, #0x10
000000000035513c	mov	x19, x0
0000000000355140	bl	__ZN18CwFontMeasurerBaseC2ERK4Font
0000000000355144	adrp	x8, 842 ; 0x69f000
0000000000355148	add	x8, x8, #0x6f8
000000000035514c	str	x8, [x0]
0000000000355150	movi.2d	v0, #0000000000000000
0000000000355154	stp	q0, q0, [x0, #0x40]
0000000000355158	str	xzr, [x0, #0x60]
000000000035515c	bl	__ZN17CwFontMeasurerMac16CalculateMetricsEv
0000000000355160	mov	x0, x19
0000000000355164	bl	__ZN17CwFontMeasurerMac19CalculateAttributesEv
0000000000355168	mov	x0, x19
000000000035516c	ldp	x29, x30, [sp, #0x10]
0000000000355170	ldp	x20, x19, [sp], #0x20
0000000000355174	ret
0000000000355178	mov	x20, x0
000000000035517c	ldrsb	w8, [x19, #0x67]
0000000000355180	tbz	w8, #0x1f, 0x35518c
0000000000355184	ldr	x0, [x19, #0x50]
0000000000355188	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000035518c	mov	x0, x19
0000000000355190	bl	__ZN18CwFontMeasurerBaseD2Ev
0000000000355194	mov	x0, x20
0000000000355198	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwFontMeasurerMac::CalculateAttributes()`

- **符号原名**：`__ZN17CwFontMeasurerMac19CalculateAttributesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：26 行

```asm
00000000003552a8	sub	sp, sp, #0x50
00000000003552ac	stp	x20, x19, [sp, #0x30]
00000000003552b0	stp	x29, x30, [sp, #0x40]
00000000003552b4	add	x29, sp, #0x40
00000000003552b8	mov	x19, x0
00000000003552bc	add	x0, sp, #0x8
00000000003552c0	bl	__ZN22CaptionStyleElementMacC1Ev
00000000003552c4	mov	x0, x19
00000000003552c8	bl	__ZNK18CwFontMeasurerBase7GetFontEv
00000000003552cc	ldrh	w8, [x0]
00000000003552d0	strh	w8, [sp, #0xa]
00000000003552d4	mov	x0, x19
00000000003552d8	bl	__ZNK18CwFontMeasurerBase7GetFontEv
00000000003552dc	ldr	d0, [x0, #0x8]
00000000003552e0	str	d0, [sp, #0x10]
00000000003552e4	mov	x0, x19
00000000003552e8	bl	__ZNK18CwFontMeasurerBase7GetFontEv
00000000003552ec	ldrb	w8, [x0, #0x10]
00000000003552f0	strb	w8, [sp, #0x18]
00000000003552f4	add	x0, sp, #0x8
00000000003552f8	bl	__ZNK22CaptionStyleElementMac30CreateFontAttributesDictionaryEv
00000000003552fc	str	x0, [x19, #0x40]
0000000000355300	ldp	x29, x30, [sp, #0x40]
0000000000355304	ldp	x20, x19, [sp, #0x30]
0000000000355308	add	sp, sp, #0x50
000000000035530c	ret
```

### `CwFontMeasurerMac::~CwFontMeasurerMac()`

- **符号原名**：`__ZN17CwFontMeasurerMacD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
0000000000355314	stp	x20, x19, [sp, #-0x20]!
0000000000355318	stp	x29, x30, [sp, #0x10]
000000000035531c	add	x29, sp, #0x10
0000000000355320	mov	x19, x0
0000000000355324	adrp	x8, 842 ; 0x69f000
0000000000355328	add	x8, x8, #0x6f8
000000000035532c	str	x8, [x0]
0000000000355330	ldr	x0, [x0, #0x40]
0000000000355334	cbz	x0, 0x35533c
0000000000355338	bl	0x5728c0 ; symbol stub for: _CFRelease
000000000035533c	ldr	x0, [x19, #0x48]
0000000000355340	cbz	x0, 0x355348
0000000000355344	bl	0x5728c0 ; symbol stub for: _CFRelease
0000000000355348	ldrsb	w8, [x19, #0x67]
000000000035534c	tbz	w8, #0x1f, 0x355358
0000000000355350	ldr	x0, [x19, #0x50]
0000000000355354	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000355358	mov	x0, x19
000000000035535c	ldp	x29, x30, [sp, #0x10]
0000000000355360	ldp	x20, x19, [sp], #0x20
0000000000355364	b	__ZN18CwFontMeasurerBaseD2Ev
0000000000355368	bl	___clang_call_terminate
```

### `CwFontMeasurerMac::GetTopRelativeToBaseline(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK17CwFontMeasurerMac24GetTopRelativeToBaselineERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
0000000000355fa8	stp	x29, x30, [sp, #-0x10]!
0000000000355fac	mov	x29, sp
0000000000355fb0	bl	__ZNK17CwFontMeasurerMac22UpdateLineRefForStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000355fb4	mov	w1, #0x8
0000000000355fb8	bl	0x572ecc ; symbol stub for: _CTLineGetBoundsWithOptions
0000000000355fbc	fadd	d0, d3, d1
0000000000355fc0	ldp	x29, x30, [sp], #0x10
0000000000355fc4	ret
```

### `CwFontMeasurerMac::GetBottomRelativeToBaseline(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK17CwFontMeasurerMac27GetBottomRelativeToBaselineERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
0000000000355fc8	stp	x29, x30, [sp, #-0x10]!
0000000000355fcc	mov	x29, sp
0000000000355fd0	bl	__ZNK17CwFontMeasurerMac22UpdateLineRefForStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000355fd4	mov	w1, #0x8
0000000000355fd8	bl	0x572ecc ; symbol stub for: _CTLineGetBoundsWithOptions
0000000000355fdc	fmov	d0, d1
0000000000355fe0	ldp	x29, x30, [sp], #0x10
0000000000355fe4	ret
```

### `CwFontMeasurerMac::~CwFontMeasurerMac()`

- **符号原名**：`__ZN17CwFontMeasurerMacD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000355370	stp	x29, x30, [sp, #-0x10]!
0000000000355374	mov	x29, sp
0000000000355378	bl	__ZN17CwFontMeasurerMacD2Ev
000000000035537c	ldp	x29, x30, [sp], #0x10
0000000000355380	b	0x5759a4 ; symbol stub for: __ZdlPv
```

