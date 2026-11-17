# 类反汇编规范：`CwPopupTipMac`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CwPopupTipMac::CwPopupTipMac(CwPortBase&, cs::RectTemplate<int> const&, CDObjectDescription const&)` | 1 | Trivial/Inline |
| `CwPopupTipMac::CwPopupTipMac(CwPortBase&, cs::RectTemplate<int> const&, CDObjectDescription const&)` | 155 | Complex |
| `CwPopupTipMac::~CwPopupTipMac()` | 24 | Medium |
| `CwPopupTipMac::~CwPopupTipMac()` | 1 | Trivial/Inline |
| `CwPopupTipMac::~CwPopupTipMac()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CwPopupTipMac::CwPopupTipMac(CwPortBase&, cs::RectTemplate<int> const&, CDObjectDescription const&)`

- **符号原名**：`__ZN13CwPopupTipMacC2ER10CwPortBaseRKN2cs12RectTemplateIiEERK19CDObjectDescription`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：155 行

```asm
0000000000032560	sub	sp, sp, #0xb0
0000000000032564	stp	d11, d10, [sp, #0x30]
0000000000032568	stp	d9, d8, [sp, #0x40]
000000000003256c	stp	x28, x27, [sp, #0x50]
0000000000032570	stp	x26, x25, [sp, #0x60]
0000000000032574	stp	x24, x23, [sp, #0x70]
0000000000032578	stp	x22, x21, [sp, #0x80]
000000000003257c	stp	x20, x19, [sp, #0x90]
0000000000032580	stp	x29, x30, [sp, #0xa0]
0000000000032584	add	x29, sp, #0xa0
0000000000032588	mov	x21, x1
000000000003258c	mov	x19, x0
0000000000032590	movi.2d	v0, #0000000000000000
0000000000032594	mov	x24, x0
0000000000032598	str	q0, [x24, #0x8]!
000000000003259c	stur	q0, [x0, #0x18]
00000000000325a0	adrp	x8, 1610 ; 0x67c000
00000000000325a4	add	x8, x8, #0x768
00000000000325a8	str	x8, [x0]
00000000000325ac	add	x8, sp, #0x18
00000000000325b0	mov	x0, x3
00000000000325b4	bl	__ZNK19CDObjectDescription16GetTextOnlyLinesEv
00000000000325b8	ldp	x25, x26, [sp, #0x18]
00000000000325bc	cmp	x25, x26
00000000000325c0	b.eq	0x32674
00000000000325c4	mov	x20, #0x0
00000000000325c8	adrp	x27, 1686 ; 0x6c8000
00000000000325cc	adrp	x28, 1686 ; 0x6c8000
00000000000325d0	adrp	x22, 1662 ; 0x6b0000
00000000000325d4	add	x22, x22, #0xfd8 ; Objc cfstring ref: @"bad cfstring ref"
00000000000325d8	ldrsb	w8, [x25, #0x17]
00000000000325dc	tbnz	w8, #0x1f, 0x325f4
00000000000325e0	ldr	q0, [x25]
00000000000325e4	ldr	x8, [x25, #0x10]
00000000000325e8	str	x8, [sp, #0x10]
00000000000325ec	str	q0, [sp]
00000000000325f0	b	0x32600
00000000000325f4	ldp	x1, x2, [x25]
00000000000325f8	mov	x0, sp
00000000000325fc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000032600	cbz	x20, 0x32614
0000000000032604	mov	x0, x20
0000000000032608	mov	x2, x22
000000000003260c	bl	"_objc_msgSend$appendString:"
0000000000032610	b	0x32628
0000000000032614	ldr	x0, [x27, #0x7d8]
0000000000032618	bl	_objc_msgSend$string
000000000003261c	mov	x29, x29
0000000000032620	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000032624	mov	x20, x0
0000000000032628	ldr	x0, [x28, #0x778]
000000000003262c	mov	x2, sp
0000000000032630	bl	"_objc_msgSend$stringWithStdUTF8String:"
0000000000032634	mov	x29, x29
0000000000032638	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000003263c	mov	x23, x0
0000000000032640	mov	x0, x20
0000000000032644	mov	x2, x23
0000000000032648	bl	"_objc_msgSend$appendString:"
000000000003264c	mov	x0, x23
0000000000032650	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000032654	ldrsb	w8, [sp, #0x17]
0000000000032658	tbz	w8, #0x1f, 0x32664
000000000003265c	ldr	x0, [sp]
0000000000032660	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000032664	add	x25, x25, #0x18
0000000000032668	cmp	x25, x26
000000000003266c	b.ne	0x325d8
0000000000032670	b	0x32678
0000000000032674	mov	x20, #0x0
0000000000032678	add	x8, sp, #0x18
000000000003267c	str	x8, [sp]
0000000000032680	mov	x0, sp
0000000000032684	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000032688	adrp	x1, 1617 ; 0x683000
000000000003268c	add	x1, x1, #0x6f0
0000000000032690	adrp	x2, 1623 ; 0x689000
0000000000032694	add	x2, x2, #0xcb8
0000000000032698	mov	x0, x21
000000000003269c	mov	x3, #0x0
00000000000326a0	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000000326a4	cbz	x20, 0x3270c
00000000000326a8	cbz	x0, 0x3270c
00000000000326ac	add	x0, x0, #0xe8
00000000000326b0	bl	0x575f8c ; symbol stub for: _objc_loadWeakRetained
00000000000326b4	mov	x22, x0
00000000000326b8	bl	_objc_msgSend$bounds
00000000000326bc	fmov	d8, d0
00000000000326c0	fmov	d9, d1
00000000000326c4	fmov	d10, d2
00000000000326c8	fmov	d11, d3
00000000000326cc	adrp	x8, 1686 ; 0x6c8000
00000000000326d0	ldr	x0, [x8, #0x7e0] ; Objc class ref: bad class ref
00000000000326d4	bl	0x575ed8 ; symbol stub for: _objc_alloc
00000000000326d8	mov	x2, x22
00000000000326dc	fmov	d0, d8
00000000000326e0	fmov	d1, d9
00000000000326e4	fmov	d2, d10
00000000000326e8	fmov	d3, d11
00000000000326ec	mov	x3, x20
00000000000326f0	bl	"_objc_msgSend$initWithView:rect:text:"
00000000000326f4	ldr	x8, [x19, #0x20]
00000000000326f8	str	x0, [x19, #0x20]
00000000000326fc	mov	x0, x8
0000000000032700	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000032704	mov	x0, x22
0000000000032708	bl	0x575fd4 ; symbol stub for: _objc_release
000000000003270c	mov	x0, x20
0000000000032710	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000032714	mov	x0, x19
0000000000032718	ldp	x29, x30, [sp, #0xa0]
000000000003271c	ldp	x20, x19, [sp, #0x90]
0000000000032720	ldp	x22, x21, [sp, #0x80]
0000000000032724	ldp	x24, x23, [sp, #0x70]
0000000000032728	ldp	x26, x25, [sp, #0x60]
000000000003272c	ldp	x28, x27, [sp, #0x50]
0000000000032730	ldp	d9, d8, [sp, #0x40]
0000000000032734	ldp	d11, d10, [sp, #0x30]
0000000000032738	add	sp, sp, #0xb0
000000000003273c	ret
0000000000032740	mov	x21, x0
0000000000032744	b	0x3279c
0000000000032748	mov	x21, x0
000000000003274c	mov	x0, x22
0000000000032750	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000032754	b	0x32794
0000000000032758	mov	x21, x0
000000000003275c	b	0x32784
0000000000032760	mov	x21, x0
0000000000032764	mov	x0, x23
0000000000032768	bl	0x575fd4 ; symbol stub for: _objc_release
000000000003276c	b	0x32774
0000000000032770	mov	x21, x0
0000000000032774	ldrsb	w8, [sp, #0x17]
0000000000032778	tbz	w8, #0x1f, 0x32784
000000000003277c	ldr	x0, [sp]
0000000000032780	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000032784	add	x8, sp, #0x18
0000000000032788	str	x8, [sp]
000000000003278c	mov	x0, sp
0000000000032790	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000032794	mov	x0, x20
0000000000032798	bl	0x575fd4 ; symbol stub for: _objc_release
000000000003279c	ldr	x0, [x19, #0x20]
00000000000327a0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000000327a4	adrp	x8, 1610 ; 0x67c000
00000000000327a8	add	x8, x8, #0x7a0
00000000000327ac	add	x8, x8, #0x10
00000000000327b0	str	x8, [x19]
00000000000327b4	ldrsb	w8, [x19, #0x1f]
00000000000327b8	tbz	w8, #0x1f, 0x327c4
00000000000327bc	ldr	x0, [x24]
00000000000327c0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000327c4	mov	x0, x21
00000000000327c8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwPopupTipMac::~CwPopupTipMac()`

- **符号原名**：`__ZN13CwPopupTipMacD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
00000000000327cc	stp	x20, x19, [sp, #-0x20]!
00000000000327d0	stp	x29, x30, [sp, #0x10]
00000000000327d4	add	x29, sp, #0x10
00000000000327d8	mov	x19, x0
00000000000327dc	adrp	x8, 1610 ; 0x67c000
00000000000327e0	add	x8, x8, #0x768
00000000000327e4	str	x8, [x0]
00000000000327e8	ldr	x0, [x0, #0x20]
00000000000327ec	str	xzr, [x19, #0x20]
00000000000327f0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000000327f4	ldr	x0, [x19, #0x20]
00000000000327f8	bl	0x575fd4 ; symbol stub for: _objc_release
00000000000327fc	adrp	x8, 1610 ; 0x67c000
0000000000032800	add	x8, x8, #0x7a0
0000000000032804	add	x8, x8, #0x10
0000000000032808	str	x8, [x19]
000000000003280c	ldrsb	w8, [x19, #0x1f]
0000000000032810	tbz	w8, #0x1f, 0x3281c
0000000000032814	ldr	x0, [x19, #0x8]
0000000000032818	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003281c	mov	x0, x19
0000000000032820	ldp	x29, x30, [sp, #0x10]
0000000000032824	ldp	x20, x19, [sp], #0x20
0000000000032828	ret
```

### `CwPopupTipMac::~CwPopupTipMac()`

- **符号原名**：`__ZN13CwPopupTipMacD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000032830	stp	x29, x30, [sp, #-0x10]!
0000000000032834	mov	x29, sp
0000000000032838	bl	__ZN13CwPopupTipMacD2Ev
000000000003283c	ldp	x29, x30, [sp], #0x10
0000000000032840	b	0x5759a4 ; symbol stub for: __ZdlPv
```

