# 类反汇编规范：`SVGCanvas`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：44

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SVGCanvas::SVGCanvas()` | 58 | Complex |
| `SVGCanvas::SVGState::SVGState()` | 6 | Medium |
| `SVGCanvas::SVGCanvas()` | 1 | Trivial/Inline |
| `SVGCanvas::GetSVG() const` | 828 | Complex |
| `SVGCanvas::AddForeignObject(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 157 | Complex |
| `SVGCanvas::SetSize(unsigned int, unsigned int)` | 2 | Trivial/Inline |
| `SVGCanvas::GetWidth() const` | 2 | Trivial/Inline |
| `SVGCanvas::GetHeight() const` | 2 | Trivial/Inline |
| `SVGCanvas::SaveGraphicsState()` | 4 | Trivial/Inline |
| `SVGCanvas::RestoreGraphicsState()` | 89 | Complex |
| `SVGCanvas::CloseClipPathGroups()` | 60 | Complex |
| `SVGCanvas::SetLineWidth(double)` | 2 | Trivial/Inline |
| `SVGCanvas::SetLineDash(double)` | 2 | Trivial/Inline |
| `SVGCanvas::SetFont(Font const&)` | 6 | Medium |
| `SVGCanvas::Clear()` | 29 | Medium |
| `SVGCanvas::BeginPath()` | 21 | Medium |
| `SVGCanvas::ClosePath()` | 72 | Complex |
| `SVGCanvas::PathCommand::~PathCommand()` | 28 | Medium |
| `SVGCanvas::AddRect(cs::RectTemplate<double> const&)` | 94 | Complex |
| `SVGCanvas::AddRoundedRect(cs::RectTemplate<double> const&, cs::PointTemplate3D<double> const&)` | 103 | Complex |
| `SVGCanvas::AddEllipseInRect(cs::RectTemplate<double> const&)` | 94 | Complex |
| `SVGCanvas::AddArc(cs::RectTemplate<double> const&, double, double)` | 99 | Complex |
| `SVGCanvas::AddLineToPoint(cs::PointTemplate3D<double> const&)` | 98 | Complex |
| `SVGCanvas::AddCurveToPoint(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&)` | 114 | Complex |
| `SVGCanvas::MoveToPoint(cs::PointTemplate3D<double> const&)` | 98 | Complex |
| `SVGCanvas::StrokePath()` | 485 | Complex |
| `SVGCanvas::FillPath()` | 408 | Complex |
| `SVGCanvas::Clip()` | 27 | Medium |
| `SVGCanvas::Clip(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 456 | Complex |
| `SVGCanvas::EvenOddClip()` | 27 | Medium |
| `SVGCanvas::SetBackgroundColor(CDColor const&)` | 3 | Trivial/Inline |
| `SVGCanvas::SetFillColor(CDColor const&)` | 3 | Trivial/Inline |
| `SVGCanvas::SetStrokeColor(CDColor const&)` | 3 | Trivial/Inline |
| `SVGCanvas::ConcatTransform(double, double, double, double, double, double)` | 60 | Complex |
| `SVGCanvas::GetCurrentTransform() const` | 3 | Trivial/Inline |
| `SVGCanvas::SetCurrentTransform(ccMatrix const&)` | 2 | Trivial/Inline |
| `SVGCanvas::SetShadow(double, CDColor const&)` | 348 | Complex |
| `SVGCanvas::StrokeText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cs::PointTemplate3D<double> const&)` | 730 | Complex |
| `SVGCanvas::FillText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cs::PointTemplate3D<double> const&)` | 652 | Complex |
| `SVGCanvas::DrawImage(CwPictBase const&, cs::RectTemplate<double> const&)` | 585 | Complex |
| `SVGCanvas::SVGState::SVGState()` | 6 | Medium |
| `SVGCanvas::~SVGCanvas()` | 1 | Trivial/Inline |
| `SVGCanvas::~SVGCanvas()` | 5 | Medium |
| `SVGCanvas::~SVGCanvas()` | 77 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SVGCanvas::GetSVG() const`

- **符号原名**：`__ZNK9SVGCanvas6GetSVGEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：828 行

```asm
000000000019c354	stp	x28, x27, [sp, #-0x50]!
000000000019c358	stp	x24, x23, [sp, #0x10]
000000000019c35c	stp	x22, x21, [sp, #0x20]
000000000019c360	stp	x20, x19, [sp, #0x30]
000000000019c364	stp	x29, x30, [sp, #0x40]
000000000019c368	add	x29, sp, #0x40
000000000019c36c	sub	sp, sp, #0x1f0
000000000019c370	mov	x21, x0
000000000019c374	mov	x19, x8
000000000019c378	add	x20, sp, #0xd8
000000000019c37c	add	x0, sp, #0xd8
000000000019c380	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
000000000019c384	add	x20, x20, #0x10
000000000019c388	adrp	x1, 1152 ; 0x61c000
000000000019c38c	add	x1, x1, #0x365 ; literal pool for: "<?xml "
000000000019c390	mov	x0, x20
000000000019c394	mov	w2, #0x6
000000000019c398	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000019c39c	mov	x22, x0
000000000019c3a0	adrp	x1, 1149 ; 0x619000
000000000019c3a4	add	x1, x1, #0xf6d ; literal pool for: "version"
000000000019c3a8	add	x0, sp, #0xa8
000000000019c3ac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019c3b0	adrp	x1, 1144 ; 0x614000
000000000019c3b4	add	x1, x1, #0xcff ; literal pool for: ""
000000000019c3b8	add	x0, sp, #0x90
000000000019c3bc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019c3c0	adrp	x1, 1152 ; 0x61c000
000000000019c3c4	add	x1, x1, #0x36c ; literal pool for: "1.0"
000000000019c3c8	add	x23, sp, #0xc0
000000000019c3cc	add	x8, sp, #0xc0
000000000019c3d0	add	x0, sp, #0xa8
000000000019c3d4	add	x2, sp, #0x90
000000000019c3d8	bl	__ZN3SVG9AttributeIA4_cEENSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEERKS8_RKT_SA_
000000000019c3dc	ldrb	w8, [sp, #0xd7]
000000000019c3e0	sxtb	w9, w8
000000000019c3e4	ldp	x10, x11, [sp, #0xc0]
000000000019c3e8	cmp	w9, #0x0
000000000019c3ec	csel	x1, x10, x23, lt
000000000019c3f0	csel	x2, x11, x8, lt
000000000019c3f4	mov	x0, x22
000000000019c3f8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000019c3fc	mov	x22, x0
000000000019c400	adrp	x1, 1152 ; 0x61c000
000000000019c404	add	x1, x1, #0x370 ; literal pool for: "standalone"
000000000019c408	add	x0, sp, #0x50
000000000019c40c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019c410	adrp	x1, 1144 ; 0x614000
000000000019c414	add	x1, x1, #0xcff ; literal pool for: ""
000000000019c418	add	x0, sp, #0x38
000000000019c41c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019c420	adrp	x1, 1152 ; 0x61c000
000000000019c424	add	x1, x1, #0x37b ; literal pool for: "no"
000000000019c428	add	x23, sp, #0x70
000000000019c42c	add	x8, sp, #0x70
000000000019c430	add	x0, sp, #0x50
000000000019c434	add	x2, sp, #0x38
000000000019c438	bl	__ZN3SVG9AttributeIA3_cEENSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEERKS8_RKT_SA_
000000000019c43c	ldrb	w8, [sp, #0x87]
000000000019c440	sxtb	w9, w8
000000000019c444	ldp	x10, x11, [sp, #0x70]
000000000019c448	cmp	w9, #0x0
000000000019c44c	csel	x1, x10, x23, lt
000000000019c450	csel	x2, x11, x8, lt
000000000019c454	mov	x0, x22
000000000019c458	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000019c45c	ldrsb	w8, [sp, #0x87]
000000000019c460	tbz	w8, #0x1f, 0x19c46c
000000000019c464	ldr	x0, [sp, #0x70]
000000000019c468	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019c46c	ldrsb	w8, [sp, #0x4f]
000000000019c470	tbz	w8, #0x1f, 0x19c47c
000000000019c474	ldr	x0, [sp, #0x38]
000000000019c478	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019c47c	ldrsb	w8, [sp, #0x67]
000000000019c480	tbz	w8, #0x1f, 0x19c48c
000000000019c484	ldr	x0, [sp, #0x50]
000000000019c488	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019c48c	ldrsb	w8, [sp, #0xd7]
000000000019c490	tbz	w8, #0x1f, 0x19c49c
000000000019c494	ldr	x0, [sp, #0xc0]
000000000019c498	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019c49c	ldrsb	w8, [sp, #0xa7]
000000000019c4a0	tbz	w8, #0x1f, 0x19c4ac
000000000019c4a4	ldr	x0, [sp, #0x90]
000000000019c4a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019c4ac	ldrsb	w8, [sp, #0xbf]
000000000019c4b0	tbz	w8, #0x1f, 0x19c4bc
000000000019c4b4	ldr	x0, [sp, #0xa8]
000000000019c4b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019c4bc	adrp	x1, 1152 ; 0x61c000
000000000019c4c0	add	x1, x1, #0x37e ; literal pool for: "?>"
000000000019c4c4	mov	x0, x20
000000000019c4c8	mov	w2, #0x2
000000000019c4cc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000019c4d0	mov	x22, x0
000000000019c4d4	add	x23, sp, #0xc0
000000000019c4d8	add	x8, sp, #0xc0
000000000019c4dc	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
000000000019c4e0	ldrb	w8, [sp, #0xd7]
000000000019c4e4	sxtb	w9, w8
000000000019c4e8	ldp	x10, x11, [sp, #0xc0]
000000000019c4ec	cmp	w9, #0x0
000000000019c4f0	csel	x1, x10, x23, lt
000000000019c4f4	csel	x2, x11, x8, lt
000000000019c4f8	mov	x0, x22
000000000019c4fc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000019c500	adrp	x1, 1152 ; 0x61c000
000000000019c504	add	x1, x1, #0x381 ; literal pool for: "<!DOCTYPE svg PUBLIC \"-//W3C//DTD SVG 1.1//EN\" "
000000000019c508	mov	w2, #0x2f
000000000019c50c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000019c510	ldrsb	w8, [sp, #0xd7]
000000000019c514	tbz	w8, #0x1f, 0x19c520
000000000019c518	ldr	x0, [sp, #0xc0]
000000000019c51c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019c520	adrp	x1, 1152 ; 0x61c000
000000000019c524	add	x1, x1, #0x3b1 ; literal pool for: "\"http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd\">"
000000000019c528	mov	x0, x20
000000000019c52c	mov	w2, #0x33
000000000019c530	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000019c534	mov	x22, x0
000000000019c538	add	x23, sp, #0xc0
000000000019c53c	add	x8, sp, #0xc0
000000000019c540	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
000000000019c544	ldrb	w8, [sp, #0xd7]
000000000019c548	sxtb	w9, w8
000000000019c54c	ldp	x10, x11, [sp, #0xc0]
000000000019c550	cmp	w9, #0x0
000000000019c554	csel	x1, x10, x23, lt
000000000019c558	csel	x2, x11, x8, lt
000000000019c55c	mov	x0, x22
000000000019c560	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000019c564	adrp	x1, 1152 ; 0x61c000
000000000019c568	add	x1, x1, #0x3e5 ; literal pool for: "<svg "
000000000019c56c	mov	w2, #0x5
000000000019c570	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000019c574	ldrsb	w8, [sp, #0xd7]
000000000019c578	tbz	w8, #0x1f, 0x19c584
000000000019c57c	ldr	x0, [sp, #0xc0]
000000000019c580	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019c584	adrp	x1, 1152 ; 0x61c000
000000000019c588	add	x1, x1, #0x3eb ; literal pool for: "width"
000000000019c58c	add	x0, sp, #0xa8
000000000019c590	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019c594	adrp	x1, 1152 ; 0x61c000
000000000019c598	add	x1, x1, #0x3f1 ; literal pool for: "px"
000000000019c59c	add	x0, sp, #0x90
000000000019c5a0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019c5a4	add	x22, x21, #0x8
000000000019c5a8	add	x23, sp, #0xc0
000000000019c5ac	add	x8, sp, #0xc0
000000000019c5b0	add	x0, sp, #0xa8
000000000019c5b4	add	x2, sp, #0x90
000000000019c5b8	mov	x1, x22
000000000019c5bc	bl	__ZN3SVG9AttributeIjEENSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERKS7_RKT_S9_
000000000019c5c0	ldrb	w8, [sp, #0xd7]
000000000019c5c4	sxtb	w9, w8
000000000019c5c8	ldp	x10, x11, [sp, #0xc0]
000000000019c5cc	cmp	w9, #0x0
000000000019c5d0	csel	x1, x10, x23, lt
000000000019c5d4	csel	x2, x11, x8, lt
000000000019c5d8	mov	x0, x20
000000000019c5dc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000019c5e0	ldrsb	w8, [sp, #0xd7]
000000000019c5e4	tbz	w8, #0x1f, 0x19c5f0
000000000019c5e8	ldr	x0, [sp, #0xc0]
000000000019c5ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019c5f0	ldrsb	w8, [sp, #0xa7]
000000000019c5f4	tbz	w8, #0x1f, 0x19c600
000000000019c5f8	ldr	x0, [sp, #0x90]
000000000019c5fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019c600	ldrsb	w8, [sp, #0xbf]
000000000019c604	tbz	w8, #0x1f, 0x19c610
000000000019c608	ldr	x0, [sp, #0xa8]
000000000019c60c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019c610	adrp	x1, 1152 ; 0x61c000
000000000019c614	add	x1, x1, #0x3f4 ; literal pool for: "height"
000000000019c618	add	x0, sp, #0xa8
000000000019c61c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019c620	adrp	x1, 1152 ; 0x61c000
000000000019c624	add	x1, x1, #0x3f1 ; literal pool for: "px"
000000000019c628	add	x0, sp, #0x90
000000000019c62c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019c630	add	x23, x21, #0xc
000000000019c634	add	x24, sp, #0xc0
000000000019c638	add	x8, sp, #0xc0
000000000019c63c	add	x0, sp, #0xa8
000000000019c640	add	x2, sp, #0x90
000000000019c644	mov	x1, x23
000000000019c648	bl	__ZN3SVG9AttributeIjEENSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERKS7_RKT_S9_
000000000019c64c	ldrb	w8, [sp, #0xd7]
000000000019c650	sxtb	w9, w8
000000000019c654	ldp	x10, x11, [sp, #0xc0]
000000000019c658	cmp	w9, #0x0
000000000019c65c	csel	x1, x10, x24, lt
000000000019c660	csel	x2, x11, x8, lt
000000000019c664	mov	x0, x20
000000000019c668	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000019c66c	ldrsb	w8, [sp, #0xd7]
000000000019c670	tbz	w8, #0x1f, 0x19c67c
000000000019c674	ldr	x0, [sp, #0xc0]
000000000019c678	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019c67c	ldrsb	w8, [sp, #0xa7]
000000000019c680	tbz	w8, #0x1f, 0x19c68c
000000000019c684	ldr	x0, [sp, #0x90]
000000000019c688	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019c68c	ldrsb	w8, [sp, #0xbf]
000000000019c690	tbz	w8, #0x1f, 0x19c69c
000000000019c694	ldr	x0, [sp, #0xa8]
000000000019c698	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019c69c	adrp	x1, 1152 ; 0x61c000
000000000019c6a0	add	x1, x1, #0x3fb ; literal pool for: "viewBox"
000000000019c6a4	add	x0, sp, #0xa8
000000000019c6a8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019c6ac	ldr	w0, [x22]
000000000019c6b0	add	x8, sp, #0x38
000000000019c6b4	bl	0x5758fc ; symbol stub for: __ZNSt3__19to_stringEj
000000000019c6b8	adrp	x2, 1152 ; 0x61c000
000000000019c6bc	add	x2, x2, #0x403 ; literal pool for: "0 0 "
000000000019c6c0	add	x0, sp, #0x38
000000000019c6c4	mov	x1, #0x0
000000000019c6c8	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
000000000019c6cc	ldr	q0, [x0]
000000000019c6d0	ldr	x8, [x0, #0x10]
000000000019c6d4	str	x8, [sp, #0x60]
000000000019c6d8	str	q0, [sp, #0x50]
000000000019c6dc	stp	xzr, xzr, [x0, #0x8]
000000000019c6e0	str	xzr, [x0]
000000000019c6e4	adrp	x1, 1145 ; 0x615000
000000000019c6e8	add	x1, x1, #0x774 ; literal pool for: " "
000000000019c6ec	add	x0, sp, #0x50
000000000019c6f0	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000019c6f4	ldr	q0, [x0]
000000000019c6f8	ldr	x8, [x0, #0x10]
000000000019c6fc	str	x8, [sp, #0x80]
000000000019c700	str	q0, [sp, #0x70]
000000000019c704	stp	xzr, xzr, [x0, #0x8]
000000000019c708	str	xzr, [x0]
000000000019c70c	ldr	w0, [x23]
000000000019c710	add	x22, sp, #0x20
000000000019c714	add	x8, sp, #0x20
000000000019c718	bl	0x5758fc ; symbol stub for: __ZNSt3__19to_stringEj
000000000019c71c	ldrb	w8, [sp, #0x37]
000000000019c720	sxtb	w9, w8
000000000019c724	ldp	x10, x11, [sp, #0x20]
000000000019c728	cmp	w9, #0x0
000000000019c72c	csel	x1, x10, x22, lt
000000000019c730	csel	x2, x11, x8, lt
000000000019c734	add	x0, sp, #0x70
000000000019c738	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
; ... (truncated 578 instructions)
```

### `SVGCanvas::StrokeText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN9SVGCanvas10StrokeTextERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：730 行

```asm
00000000001a0a60	sub	sp, sp, #0x100
00000000001a0a64	stp	d9, d8, [sp, #0xb0]
00000000001a0a68	stp	x24, x23, [sp, #0xc0]
00000000001a0a6c	stp	x22, x21, [sp, #0xd0]
00000000001a0a70	stp	x20, x19, [sp, #0xe0]
00000000001a0a74	stp	x29, x30, [sp, #0xf0]
00000000001a0a78	add	x29, sp, #0xf0
00000000001a0a7c	mov	x22, x2
00000000001a0a80	mov	x20, x1
00000000001a0a84	mov	x21, x0
00000000001a0a88	adrp	x1, 1148 ; 0x61c000
00000000001a0a8c	add	x1, x1, #0x514 ; literal pool for: "text"
00000000001a0a90	sub	x0, x29, #0x58
00000000001a0a94	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001a0a98	add	x23, sp, #0x18
00000000001a0a9c	add	x8, sp, #0x18
00000000001a0aa0	sub	x0, x29, #0x58
00000000001a0aa4	bl	__ZN3SVG12StartElementERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001a0aa8	add	x19, x21, #0x30
00000000001a0aac	ldrb	w8, [sp, #0x2f]
00000000001a0ab0	sxtb	w9, w8
00000000001a0ab4	ldp	x10, x11, [sp, #0x18]
00000000001a0ab8	cmp	w9, #0x0
00000000001a0abc	csel	x1, x10, x23, lt
00000000001a0ac0	csel	x2, x11, x8, lt
00000000001a0ac4	mov	x0, x19
00000000001a0ac8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001a0acc	ldrsb	w8, [sp, #0x2f]
00000000001a0ad0	tbz	w8, #0x1f, 0x1a0adc
00000000001a0ad4	ldr	x0, [sp, #0x18]
00000000001a0ad8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a0adc	ldursb	w8, [x29, #-0x41]
00000000001a0ae0	tbz	w8, #0x1f, 0x1a0aec
00000000001a0ae4	ldur	x0, [x29, #-0x58]
00000000001a0ae8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a0aec	adrp	x1, 1148 ; 0x61c000
00000000001a0af0	add	x1, x1, #0x519 ; literal pool for: "x"
00000000001a0af4	sub	x0, x29, #0x58
00000000001a0af8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001a0afc	adrp	x1, 1140 ; 0x614000
00000000001a0b00	add	x1, x1, #0xcff ; literal pool for: ""
00000000001a0b04	sub	x0, x29, #0x70
00000000001a0b08	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001a0b0c	add	x23, sp, #0x18
00000000001a0b10	add	x8, sp, #0x18
00000000001a0b14	sub	x0, x29, #0x58
00000000001a0b18	sub	x2, x29, #0x70
00000000001a0b1c	mov	x1, x22
00000000001a0b20	bl	__ZN3SVG9AttributeIdEENSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERKS7_RKT_S9_
00000000001a0b24	ldrb	w8, [sp, #0x2f]
00000000001a0b28	sxtb	w9, w8
00000000001a0b2c	ldp	x10, x11, [sp, #0x18]
00000000001a0b30	cmp	w9, #0x0
00000000001a0b34	csel	x1, x10, x23, lt
00000000001a0b38	csel	x2, x11, x8, lt
00000000001a0b3c	mov	x0, x19
00000000001a0b40	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001a0b44	ldrsb	w8, [sp, #0x2f]
00000000001a0b48	tbz	w8, #0x1f, 0x1a0b54
00000000001a0b4c	ldr	x0, [sp, #0x18]
00000000001a0b50	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a0b54	ldursb	w8, [x29, #-0x59]
00000000001a0b58	tbz	w8, #0x1f, 0x1a0b64
00000000001a0b5c	ldur	x0, [x29, #-0x70]
00000000001a0b60	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a0b64	ldursb	w8, [x29, #-0x41]
00000000001a0b68	tbz	w8, #0x1f, 0x1a0b74
00000000001a0b6c	ldur	x0, [x29, #-0x58]
00000000001a0b70	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a0b74	adrp	x1, 1148 ; 0x61c000
00000000001a0b78	add	x1, x1, #0x51b ; literal pool for: "y"
00000000001a0b7c	sub	x0, x29, #0x58
00000000001a0b80	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001a0b84	adrp	x1, 1140 ; 0x614000
00000000001a0b88	add	x1, x1, #0xcff ; literal pool for: ""
00000000001a0b8c	sub	x0, x29, #0x70
00000000001a0b90	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001a0b94	add	x1, x22, #0x8
00000000001a0b98	add	x22, sp, #0x18
00000000001a0b9c	add	x8, sp, #0x18
00000000001a0ba0	sub	x0, x29, #0x58
00000000001a0ba4	sub	x2, x29, #0x70
00000000001a0ba8	bl	__ZN3SVG9AttributeIdEENSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERKS7_RKT_S9_
00000000001a0bac	ldrb	w8, [sp, #0x2f]
00000000001a0bb0	sxtb	w9, w8
00000000001a0bb4	ldp	x10, x11, [sp, #0x18]
00000000001a0bb8	cmp	w9, #0x0
00000000001a0bbc	csel	x1, x10, x22, lt
00000000001a0bc0	csel	x2, x11, x8, lt
00000000001a0bc4	mov	x0, x19
00000000001a0bc8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001a0bcc	ldrsb	w8, [sp, #0x2f]
00000000001a0bd0	tbz	w8, #0x1f, 0x1a0bdc
00000000001a0bd4	ldr	x0, [sp, #0x18]
00000000001a0bd8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a0bdc	ldursb	w8, [x29, #-0x59]
00000000001a0be0	tbz	w8, #0x1f, 0x1a0bec
00000000001a0be4	ldur	x0, [x29, #-0x70]
00000000001a0be8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a0bec	ldursb	w8, [x29, #-0x41]
00000000001a0bf0	tbz	w8, #0x1f, 0x1a0bfc
00000000001a0bf4	ldur	x0, [x29, #-0x58]
00000000001a0bf8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a0bfc	adrp	x1, 1148 ; 0x61c000
00000000001a0c00	add	x1, x1, #0x48a ; literal pool for: "stroke"
00000000001a0c04	sub	x0, x29, #0x58
00000000001a0c08	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001a0c0c	add	x0, x21, #0x2b0
00000000001a0c10	sub	x8, x29, #0x70
00000000001a0c14	bl	__ZNK7CDColor9GetHexRGBEv
00000000001a0c18	adrp	x1, 1140 ; 0x614000
00000000001a0c1c	add	x1, x1, #0xcff ; literal pool for: ""
00000000001a0c20	add	x0, sp, #0x68
00000000001a0c24	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001a0c28	add	x22, sp, #0x18
00000000001a0c2c	add	x8, sp, #0x18
00000000001a0c30	sub	x0, x29, #0x58
00000000001a0c34	sub	x1, x29, #0x70
00000000001a0c38	add	x2, sp, #0x68
00000000001a0c3c	bl	__ZN3SVG9AttributeINSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEEES7_RKS7_RKT_S9_
00000000001a0c40	ldrb	w8, [sp, #0x2f]
00000000001a0c44	sxtb	w9, w8
00000000001a0c48	ldp	x10, x11, [sp, #0x18]
00000000001a0c4c	cmp	w9, #0x0
00000000001a0c50	csel	x1, x10, x22, lt
00000000001a0c54	csel	x2, x11, x8, lt
00000000001a0c58	mov	x0, x19
00000000001a0c5c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001a0c60	ldrsb	w8, [sp, #0x2f]
00000000001a0c64	tbz	w8, #0x1f, 0x1a0c70
00000000001a0c68	ldr	x0, [sp, #0x18]
00000000001a0c6c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a0c70	ldrsb	w8, [sp, #0x7f]
00000000001a0c74	tbz	w8, #0x1f, 0x1a0c80
00000000001a0c78	ldr	x0, [sp, #0x68]
00000000001a0c7c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a0c80	ldursb	w8, [x29, #-0x59]
00000000001a0c84	tbz	w8, #0x1f, 0x1a0c90
00000000001a0c88	ldur	x0, [x29, #-0x70]
00000000001a0c8c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a0c90	ldursb	w8, [x29, #-0x41]
00000000001a0c94	tbz	w8, #0x1f, 0x1a0ca0
00000000001a0c98	ldur	x0, [x29, #-0x58]
00000000001a0c9c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a0ca0	adrp	x1, 1148 ; 0x61c000
00000000001a0ca4	add	x1, x1, #0x491 ; literal pool for: "stroke-width"
00000000001a0ca8	sub	x0, x29, #0x58
00000000001a0cac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001a0cb0	adrp	x1, 1140 ; 0x614000
00000000001a0cb4	add	x1, x1, #0xcff ; literal pool for: ""
00000000001a0cb8	sub	x0, x29, #0x70
00000000001a0cbc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001a0cc0	add	x1, x21, #0x2c0
00000000001a0cc4	add	x22, sp, #0x18
00000000001a0cc8	add	x8, sp, #0x18
00000000001a0ccc	sub	x0, x29, #0x58
00000000001a0cd0	sub	x2, x29, #0x70
00000000001a0cd4	bl	__ZN3SVG9AttributeIdEENSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERKS7_RKT_S9_
00000000001a0cd8	ldrb	w8, [sp, #0x2f]
00000000001a0cdc	sxtb	w9, w8
00000000001a0ce0	ldp	x10, x11, [sp, #0x18]
00000000001a0ce4	cmp	w9, #0x0
00000000001a0ce8	csel	x1, x10, x22, lt
00000000001a0cec	csel	x2, x11, x8, lt
00000000001a0cf0	mov	x0, x19
00000000001a0cf4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001a0cf8	ldrsb	w8, [sp, #0x2f]
00000000001a0cfc	tbz	w8, #0x1f, 0x1a0d08
00000000001a0d00	ldr	x0, [sp, #0x18]
00000000001a0d04	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a0d08	ldursb	w8, [x29, #-0x59]
00000000001a0d0c	tbz	w8, #0x1f, 0x1a0d18
00000000001a0d10	ldur	x0, [x29, #-0x70]
00000000001a0d14	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a0d18	ldursb	w8, [x29, #-0x41]
00000000001a0d1c	tbz	w8, #0x1f, 0x1a0d28
00000000001a0d20	ldur	x0, [x29, #-0x58]
00000000001a0d24	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a0d28	adrp	x1, 1148 ; 0x61c000
00000000001a0d2c	add	x1, x1, #0x49e ; literal pool for: "fill"
00000000001a0d30	sub	x0, x29, #0x58
00000000001a0d34	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001a0d38	adrp	x1, 1140 ; 0x614000
00000000001a0d3c	add	x1, x1, #0xcff ; literal pool for: ""
00000000001a0d40	sub	x0, x29, #0x70
00000000001a0d44	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001a0d48	adrp	x1, 1148 ; 0x61c000
00000000001a0d4c	add	x1, x1, #0x4a3 ; literal pool for: "none"
00000000001a0d50	add	x22, sp, #0x18
00000000001a0d54	add	x8, sp, #0x18
00000000001a0d58	sub	x0, x29, #0x58
00000000001a0d5c	sub	x2, x29, #0x70
00000000001a0d60	bl	__ZN3SVG9AttributeIA5_cEENSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEERKS8_RKT_SA_
00000000001a0d64	ldrb	w8, [sp, #0x2f]
00000000001a0d68	sxtb	w9, w8
00000000001a0d6c	ldp	x10, x11, [sp, #0x18]
00000000001a0d70	cmp	w9, #0x0
00000000001a0d74	csel	x1, x10, x22, lt
00000000001a0d78	csel	x2, x11, x8, lt
00000000001a0d7c	mov	x0, x19
00000000001a0d80	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001a0d84	ldrsb	w8, [sp, #0x2f]
00000000001a0d88	tbz	w8, #0x1f, 0x1a0d94
00000000001a0d8c	ldr	x0, [sp, #0x18]
00000000001a0d90	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a0d94	ldursb	w8, [x29, #-0x59]
00000000001a0d98	tbz	w8, #0x1f, 0x1a0da4
00000000001a0d9c	ldur	x0, [x29, #-0x70]
00000000001a0da0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a0da4	ldursb	w8, [x29, #-0x41]
00000000001a0da8	tbz	w8, #0x1f, 0x1a0db4
00000000001a0dac	ldur	x0, [x29, #-0x58]
00000000001a0db0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a0db4	adrp	x1, 1148 ; 0x61c000
00000000001a0db8	add	x1, x1, #0x4a8 ; literal pool for: "transform"
00000000001a0dbc	sub	x0, x29, #0x58
00000000001a0dc0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001a0dc4	add	x0, x21, #0x2e8
00000000001a0dc8	sub	x8, x29, #0x70
00000000001a0dcc	bl	__ZN3SVG9TransformERK8ccMatrix
00000000001a0dd0	adrp	x1, 1140 ; 0x614000
00000000001a0dd4	add	x1, x1, #0xcff ; literal pool for: ""
00000000001a0dd8	add	x0, sp, #0x68
00000000001a0ddc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001a0de0	add	x22, sp, #0x18
00000000001a0de4	add	x8, sp, #0x18
00000000001a0de8	sub	x0, x29, #0x58
00000000001a0dec	sub	x1, x29, #0x70
00000000001a0df0	add	x2, sp, #0x68
00000000001a0df4	bl	__ZN3SVG9AttributeINSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEEES7_RKS7_RKT_S9_
00000000001a0df8	ldrb	w8, [sp, #0x2f]
00000000001a0dfc	sxtb	w9, w8
00000000001a0e00	ldp	x10, x11, [sp, #0x18]
00000000001a0e04	cmp	w9, #0x0
00000000001a0e08	csel	x1, x10, x22, lt
00000000001a0e0c	csel	x2, x11, x8, lt
00000000001a0e10	mov	x0, x19
00000000001a0e14	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001a0e18	ldrsb	w8, [sp, #0x2f]
00000000001a0e1c	tbz	w8, #0x1f, 0x1a0e28
00000000001a0e20	ldr	x0, [sp, #0x18]
00000000001a0e24	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a0e28	ldrsb	w8, [sp, #0x7f]
00000000001a0e2c	tbz	w8, #0x1f, 0x1a0e38
00000000001a0e30	ldr	x0, [sp, #0x68]
00000000001a0e34	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a0e38	add	x22, x21, #0x288
00000000001a0e3c	ldursb	w8, [x29, #-0x59]
00000000001a0e40	tbz	w8, #0x1f, 0x1a0e4c
00000000001a0e44	ldur	x0, [x29, #-0x70]
; ... (truncated 480 instructions)
```

### `SVGCanvas::FillText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN9SVGCanvas8FillTextERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：652 行

```asm
00000000001a1618	sub	sp, sp, #0x100
00000000001a161c	stp	d9, d8, [sp, #0xb0]
00000000001a1620	stp	x24, x23, [sp, #0xc0]
00000000001a1624	stp	x22, x21, [sp, #0xd0]
00000000001a1628	stp	x20, x19, [sp, #0xe0]
00000000001a162c	stp	x29, x30, [sp, #0xf0]
00000000001a1630	add	x29, sp, #0xf0
00000000001a1634	mov	x22, x2
00000000001a1638	mov	x20, x1
00000000001a163c	mov	x21, x0
00000000001a1640	adrp	x1, 1147 ; 0x61c000
00000000001a1644	add	x1, x1, #0x514 ; literal pool for: "text"
00000000001a1648	sub	x0, x29, #0x58
00000000001a164c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001a1650	add	x23, sp, #0x18
00000000001a1654	add	x8, sp, #0x18
00000000001a1658	sub	x0, x29, #0x58
00000000001a165c	bl	__ZN3SVG12StartElementERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001a1660	add	x19, x21, #0x30
00000000001a1664	ldrb	w8, [sp, #0x2f]
00000000001a1668	sxtb	w9, w8
00000000001a166c	ldp	x10, x11, [sp, #0x18]
00000000001a1670	cmp	w9, #0x0
00000000001a1674	csel	x1, x10, x23, lt
00000000001a1678	csel	x2, x11, x8, lt
00000000001a167c	mov	x0, x19
00000000001a1680	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001a1684	ldrsb	w8, [sp, #0x2f]
00000000001a1688	tbz	w8, #0x1f, 0x1a1694
00000000001a168c	ldr	x0, [sp, #0x18]
00000000001a1690	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a1694	ldursb	w8, [x29, #-0x41]
00000000001a1698	tbz	w8, #0x1f, 0x1a16a4
00000000001a169c	ldur	x0, [x29, #-0x58]
00000000001a16a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a16a4	adrp	x1, 1147 ; 0x61c000
00000000001a16a8	add	x1, x1, #0x519 ; literal pool for: "x"
00000000001a16ac	sub	x0, x29, #0x58
00000000001a16b0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001a16b4	adrp	x1, 1139 ; 0x614000
00000000001a16b8	add	x1, x1, #0xcff ; literal pool for: ""
00000000001a16bc	sub	x0, x29, #0x70
00000000001a16c0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001a16c4	add	x23, sp, #0x18
00000000001a16c8	add	x8, sp, #0x18
00000000001a16cc	sub	x0, x29, #0x58
00000000001a16d0	sub	x2, x29, #0x70
00000000001a16d4	mov	x1, x22
00000000001a16d8	bl	__ZN3SVG9AttributeIdEENSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERKS7_RKT_S9_
00000000001a16dc	ldrb	w8, [sp, #0x2f]
00000000001a16e0	sxtb	w9, w8
00000000001a16e4	ldp	x10, x11, [sp, #0x18]
00000000001a16e8	cmp	w9, #0x0
00000000001a16ec	csel	x1, x10, x23, lt
00000000001a16f0	csel	x2, x11, x8, lt
00000000001a16f4	mov	x0, x19
00000000001a16f8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001a16fc	ldrsb	w8, [sp, #0x2f]
00000000001a1700	tbz	w8, #0x1f, 0x1a170c
00000000001a1704	ldr	x0, [sp, #0x18]
00000000001a1708	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a170c	ldursb	w8, [x29, #-0x59]
00000000001a1710	tbz	w8, #0x1f, 0x1a171c
00000000001a1714	ldur	x0, [x29, #-0x70]
00000000001a1718	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a171c	ldursb	w8, [x29, #-0x41]
00000000001a1720	tbz	w8, #0x1f, 0x1a172c
00000000001a1724	ldur	x0, [x29, #-0x58]
00000000001a1728	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a172c	adrp	x1, 1147 ; 0x61c000
00000000001a1730	add	x1, x1, #0x51b ; literal pool for: "y"
00000000001a1734	sub	x0, x29, #0x58
00000000001a1738	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001a173c	adrp	x1, 1139 ; 0x614000
00000000001a1740	add	x1, x1, #0xcff ; literal pool for: ""
00000000001a1744	sub	x0, x29, #0x70
00000000001a1748	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001a174c	add	x1, x22, #0x8
00000000001a1750	add	x22, sp, #0x18
00000000001a1754	add	x8, sp, #0x18
00000000001a1758	sub	x0, x29, #0x58
00000000001a175c	sub	x2, x29, #0x70
00000000001a1760	bl	__ZN3SVG9AttributeIdEENSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERKS7_RKT_S9_
00000000001a1764	ldrb	w8, [sp, #0x2f]
00000000001a1768	sxtb	w9, w8
00000000001a176c	ldp	x10, x11, [sp, #0x18]
00000000001a1770	cmp	w9, #0x0
00000000001a1774	csel	x1, x10, x22, lt
00000000001a1778	csel	x2, x11, x8, lt
00000000001a177c	mov	x0, x19
00000000001a1780	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001a1784	ldrsb	w8, [sp, #0x2f]
00000000001a1788	tbz	w8, #0x1f, 0x1a1794
00000000001a178c	ldr	x0, [sp, #0x18]
00000000001a1790	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a1794	ldursb	w8, [x29, #-0x59]
00000000001a1798	tbz	w8, #0x1f, 0x1a17a4
00000000001a179c	ldur	x0, [x29, #-0x70]
00000000001a17a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a17a4	ldursb	w8, [x29, #-0x41]
00000000001a17a8	tbz	w8, #0x1f, 0x1a17b4
00000000001a17ac	ldur	x0, [x29, #-0x58]
00000000001a17b0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a17b4	adrp	x1, 1147 ; 0x61c000
00000000001a17b8	add	x1, x1, #0x48a ; literal pool for: "stroke"
00000000001a17bc	sub	x0, x29, #0x58
00000000001a17c0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001a17c4	adrp	x1, 1139 ; 0x614000
00000000001a17c8	add	x1, x1, #0xcff ; literal pool for: ""
00000000001a17cc	sub	x0, x29, #0x70
00000000001a17d0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001a17d4	adrp	x1, 1147 ; 0x61c000
00000000001a17d8	add	x1, x1, #0x4a3 ; literal pool for: "none"
00000000001a17dc	add	x22, sp, #0x18
00000000001a17e0	add	x8, sp, #0x18
00000000001a17e4	sub	x0, x29, #0x58
00000000001a17e8	sub	x2, x29, #0x70
00000000001a17ec	bl	__ZN3SVG9AttributeIA5_cEENSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEERKS8_RKT_SA_
00000000001a17f0	ldrb	w8, [sp, #0x2f]
00000000001a17f4	sxtb	w9, w8
00000000001a17f8	ldp	x10, x11, [sp, #0x18]
00000000001a17fc	cmp	w9, #0x0
00000000001a1800	csel	x1, x10, x22, lt
00000000001a1804	csel	x2, x11, x8, lt
00000000001a1808	mov	x0, x19
00000000001a180c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001a1810	ldrsb	w8, [sp, #0x2f]
00000000001a1814	tbz	w8, #0x1f, 0x1a1820
00000000001a1818	ldr	x0, [sp, #0x18]
00000000001a181c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a1820	ldursb	w8, [x29, #-0x59]
00000000001a1824	tbz	w8, #0x1f, 0x1a1830
00000000001a1828	ldur	x0, [x29, #-0x70]
00000000001a182c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a1830	ldursb	w8, [x29, #-0x41]
00000000001a1834	tbz	w8, #0x1f, 0x1a1840
00000000001a1838	ldur	x0, [x29, #-0x58]
00000000001a183c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a1840	adrp	x1, 1147 ; 0x61c000
00000000001a1844	add	x1, x1, #0x49e ; literal pool for: "fill"
00000000001a1848	sub	x0, x29, #0x58
00000000001a184c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001a1850	add	x0, x21, #0x2a0
00000000001a1854	sub	x8, x29, #0x70
00000000001a1858	bl	__ZNK7CDColor9GetHexRGBEv
00000000001a185c	adrp	x1, 1139 ; 0x614000
00000000001a1860	add	x1, x1, #0xcff ; literal pool for: ""
00000000001a1864	add	x0, sp, #0x68
00000000001a1868	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001a186c	add	x22, sp, #0x18
00000000001a1870	add	x8, sp, #0x18
00000000001a1874	sub	x0, x29, #0x58
00000000001a1878	sub	x1, x29, #0x70
00000000001a187c	add	x2, sp, #0x68
00000000001a1880	bl	__ZN3SVG9AttributeINSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEEES7_RKS7_RKT_S9_
00000000001a1884	ldrb	w8, [sp, #0x2f]
00000000001a1888	sxtb	w9, w8
00000000001a188c	ldp	x10, x11, [sp, #0x18]
00000000001a1890	cmp	w9, #0x0
00000000001a1894	csel	x1, x10, x22, lt
00000000001a1898	csel	x2, x11, x8, lt
00000000001a189c	mov	x0, x19
00000000001a18a0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001a18a4	ldrsb	w8, [sp, #0x2f]
00000000001a18a8	tbz	w8, #0x1f, 0x1a18b4
00000000001a18ac	ldr	x0, [sp, #0x18]
00000000001a18b0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a18b4	ldrsb	w8, [sp, #0x7f]
00000000001a18b8	tbz	w8, #0x1f, 0x1a18c4
00000000001a18bc	ldr	x0, [sp, #0x68]
00000000001a18c0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a18c4	ldursb	w8, [x29, #-0x59]
00000000001a18c8	tbz	w8, #0x1f, 0x1a18d4
00000000001a18cc	ldur	x0, [x29, #-0x70]
00000000001a18d0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a18d4	ldursb	w8, [x29, #-0x41]
00000000001a18d8	tbz	w8, #0x1f, 0x1a18e4
00000000001a18dc	ldur	x0, [x29, #-0x58]
00000000001a18e0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a18e4	adrp	x1, 1147 ; 0x61c000
00000000001a18e8	add	x1, x1, #0x4a8 ; literal pool for: "transform"
00000000001a18ec	sub	x0, x29, #0x58
00000000001a18f0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001a18f4	add	x0, x21, #0x2e8
00000000001a18f8	sub	x8, x29, #0x70
00000000001a18fc	bl	__ZN3SVG9TransformERK8ccMatrix
00000000001a1900	adrp	x1, 1139 ; 0x614000
00000000001a1904	add	x1, x1, #0xcff ; literal pool for: ""
00000000001a1908	add	x0, sp, #0x68
00000000001a190c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001a1910	add	x22, sp, #0x18
00000000001a1914	add	x8, sp, #0x18
00000000001a1918	sub	x0, x29, #0x58
00000000001a191c	sub	x1, x29, #0x70
00000000001a1920	add	x2, sp, #0x68
00000000001a1924	bl	__ZN3SVG9AttributeINSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEEES7_RKS7_RKT_S9_
00000000001a1928	ldrb	w8, [sp, #0x2f]
00000000001a192c	sxtb	w9, w8
00000000001a1930	ldp	x10, x11, [sp, #0x18]
00000000001a1934	cmp	w9, #0x0
00000000001a1938	csel	x1, x10, x22, lt
00000000001a193c	csel	x2, x11, x8, lt
00000000001a1940	mov	x0, x19
00000000001a1944	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001a1948	ldrsb	w8, [sp, #0x2f]
00000000001a194c	tbz	w8, #0x1f, 0x1a1958
00000000001a1950	ldr	x0, [sp, #0x18]
00000000001a1954	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a1958	ldrsb	w8, [sp, #0x7f]
00000000001a195c	tbz	w8, #0x1f, 0x1a1968
00000000001a1960	ldr	x0, [sp, #0x68]
00000000001a1964	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a1968	add	x22, x21, #0x288
00000000001a196c	ldursb	w8, [x29, #-0x59]
00000000001a1970	tbz	w8, #0x1f, 0x1a197c
00000000001a1974	ldur	x0, [x29, #-0x70]
00000000001a1978	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a197c	ldursb	w8, [x29, #-0x41]
00000000001a1980	tbz	w8, #0x1f, 0x1a198c
00000000001a1984	ldur	x0, [x29, #-0x58]
00000000001a1988	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a198c	add	x23, sp, #0x18
00000000001a1990	add	x0, sp, #0x18
00000000001a1994	fmov	d0, #1.00000000
00000000001a1998	mov	x1, x22
00000000001a199c	bl	__ZN17WebFontAttributesC1ERK4Fontd
00000000001a19a0	adrp	x1, 1147 ; 0x61c000
00000000001a19a4	add	x1, x1, #0x51d ; literal pool for: "font-style"
00000000001a19a8	sub	x0, x29, #0x70
00000000001a19ac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001a19b0	adrp	x1, 1139 ; 0x614000
00000000001a19b4	add	x1, x1, #0xcff ; literal pool for: ""
00000000001a19b8	add	x0, sp, #0x68
00000000001a19bc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001a19c0	add	x1, x23, #0x20
00000000001a19c4	sub	x22, x29, #0x58
00000000001a19c8	sub	x8, x29, #0x58
00000000001a19cc	sub	x0, x29, #0x70
00000000001a19d0	add	x2, sp, #0x68
00000000001a19d4	bl	__ZN3SVG9AttributeINSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEEES7_RKS7_RKT_S9_
00000000001a19d8	ldurb	w8, [x29, #-0x41]
00000000001a19dc	sxtb	w9, w8
00000000001a19e0	ldp	x10, x11, [x29, #-0x58]
00000000001a19e4	cmp	w9, #0x0
00000000001a19e8	csel	x1, x10, x22, lt
00000000001a19ec	csel	x2, x11, x8, lt
00000000001a19f0	mov	x0, x19
00000000001a19f4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001a19f8	ldursb	w8, [x29, #-0x41]
00000000001a19fc	tbz	w8, #0x1f, 0x1a1a08
; ... (truncated 402 instructions)
```

### `SVGCanvas::DrawImage(CwPictBase const&, cs::RectTemplate<double> const&)`

- **符号原名**：`__ZN9SVGCanvas9DrawImageERK10CwPictBaseRKN2cs12RectTemplateIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：585 行

```asm
00000000001a2048	sub	sp, sp, #0x140
00000000001a204c	stp	x24, x23, [sp, #0x100]
00000000001a2050	stp	x22, x21, [sp, #0x110]
00000000001a2054	stp	x20, x19, [sp, #0x120]
00000000001a2058	stp	x29, x30, [sp, #0x130]
00000000001a205c	add	x29, sp, #0x130
00000000001a2060	mov	x20, x2
00000000001a2064	mov	x19, x1
00000000001a2068	mov	x21, x0
00000000001a206c	stp	xzr, xzr, [x29, #-0x50]
00000000001a2070	stur	xzr, [x29, #-0x40]
00000000001a2074	adrp	x1, 1142 ; 0x618000
00000000001a2078	add	x1, x1, #0x4ea ; literal pool for: "image/png"
00000000001a207c	sub	x0, x29, #0x68
00000000001a2080	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001a2084	adrp	x1, 1142 ; 0x618000
00000000001a2088	add	x1, x1, #0x4ea ; literal pool for: "image/png"
00000000001a208c	sub	x0, x29, #0x80
00000000001a2090	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001a2094	sub	x1, x29, #0x80
00000000001a2098	mov	x0, x19
00000000001a209c	bl	__ZNK10CwPictBase13HasFormatDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001a20a0	mov	x22, x0
00000000001a20a4	ldursb	w8, [x29, #-0x69]
00000000001a20a8	tbz	w8, #0x1f, 0x1a20b4
00000000001a20ac	ldur	x0, [x29, #-0x80]
00000000001a20b0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a20b4	sub	x23, x29, #0x80
00000000001a20b8	cbz	w22, 0x1a2118
00000000001a20bc	adrp	x1, 1142 ; 0x618000
00000000001a20c0	add	x1, x1, #0x4ea ; literal pool for: "image/png"
00000000001a20c4	add	x0, sp, #0x98
00000000001a20c8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001a20cc	sub	x8, x29, #0x80
00000000001a20d0	add	x1, sp, #0x98
00000000001a20d4	mov	x0, x19
00000000001a20d8	bl	__ZNK10CwPictBase13GetFormatDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001a20dc	ldursb	w8, [x29, #-0x39]
00000000001a20e0	tbz	w8, #0x1f, 0x1a20ec
00000000001a20e4	ldur	x0, [x29, #-0x50]
00000000001a20e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a20ec	ldr	q0, [x23]
00000000001a20f0	str	q0, [x23, #0x30]
00000000001a20f4	ldur	x8, [x29, #-0x70]
00000000001a20f8	stur	x8, [x29, #-0x40]
00000000001a20fc	sturb	wzr, [x29, #-0x69]
00000000001a2100	sturb	wzr, [x29, #-0x80]
00000000001a2104	ldrsb	w8, [sp, #0xaf]
00000000001a2108	tbz	w8, #0x1f, 0x1a2208
00000000001a210c	ldr	x0, [sp, #0x98]
00000000001a2110	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a2114	b	0x1a2208
00000000001a2118	adrp	x1, 1142 ; 0x618000
00000000001a211c	add	x1, x1, #0x4d3 ; literal pool for: "image/jpeg"
00000000001a2120	sub	x0, x29, #0x80
00000000001a2124	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001a2128	sub	x1, x29, #0x80
00000000001a212c	mov	x0, x19
00000000001a2130	bl	__ZNK10CwPictBase13HasFormatDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001a2134	mov	x22, x0
00000000001a2138	ldursb	w8, [x29, #-0x69]
00000000001a213c	tbnz	w8, #0x1f, 0x1a21b0
00000000001a2140	cbz	w22, 0x1a21bc
00000000001a2144	adrp	x1, 1142 ; 0x618000
00000000001a2148	add	x1, x1, #0x4d3 ; literal pool for: "image/jpeg"
00000000001a214c	add	x0, sp, #0x98
00000000001a2150	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001a2154	sub	x8, x29, #0x80
00000000001a2158	add	x1, sp, #0x98
00000000001a215c	mov	x0, x19
00000000001a2160	bl	__ZNK10CwPictBase13GetFormatDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001a2164	ldursb	w8, [x29, #-0x39]
00000000001a2168	tbz	w8, #0x1f, 0x1a2174
00000000001a216c	ldur	x0, [x29, #-0x50]
00000000001a2170	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a2174	ldr	q0, [x23]
00000000001a2178	str	q0, [x23, #0x30]
00000000001a217c	ldur	x8, [x29, #-0x70]
00000000001a2180	stur	x8, [x29, #-0x40]
00000000001a2184	sturb	wzr, [x29, #-0x69]
00000000001a2188	sturb	wzr, [x29, #-0x80]
00000000001a218c	ldrsb	w8, [sp, #0xaf]
00000000001a2190	tbz	w8, #0x1f, 0x1a219c
00000000001a2194	ldr	x0, [sp, #0x98]
00000000001a2198	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a219c	adrp	x1, 1142 ; 0x618000
00000000001a21a0	add	x1, x1, #0x4d3 ; literal pool for: "image/jpeg"
00000000001a21a4	sub	x0, x29, #0x68
00000000001a21a8	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000001a21ac	b	0x1a2208
00000000001a21b0	ldur	x0, [x29, #-0x80]
00000000001a21b4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a21b8	cbnz	w22, 0x1a2144
00000000001a21bc	ldr	x8, [x19]
00000000001a21c0	ldr	x9, [x8, #0x28]
00000000001a21c4	sub	x8, x29, #0x80
00000000001a21c8	mov	x0, x19
00000000001a21cc	blr	x9
00000000001a21d0	ldursb	w8, [x29, #-0x39]
00000000001a21d4	tbz	w8, #0x1f, 0x1a21e0
00000000001a21d8	ldur	x0, [x29, #-0x50]
00000000001a21dc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a21e0	ldur	x8, [x29, #-0x70]
00000000001a21e4	stur	x8, [x29, #-0x40]
00000000001a21e8	ldr	q0, [x23]
00000000001a21ec	str	q0, [x23, #0x30]
00000000001a21f0	lsr	x8, x8, #56
00000000001a21f4	sxtb	w9, w8
00000000001a21f8	ldur	x10, [x29, #-0x48]
00000000001a21fc	cmp	w9, #0x0
00000000001a2200	csel	x8, x10, x8, lt
00000000001a2204	cbz	x8, 0x1a273c
00000000001a2208	adrp	x1, 1146 ; 0x61c000
00000000001a220c	add	x1, x1, #0x54a ; literal pool for: "image"
00000000001a2210	add	x0, sp, #0x98
00000000001a2214	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001a2218	sub	x22, x29, #0x80
00000000001a221c	sub	x8, x29, #0x80
00000000001a2220	add	x0, sp, #0x98
00000000001a2224	bl	__ZN3SVG12StartElementERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001a2228	add	x19, x21, #0x30
00000000001a222c	ldurb	w8, [x29, #-0x69]
00000000001a2230	sxtb	w9, w8
00000000001a2234	ldp	x10, x11, [x29, #-0x80]
00000000001a2238	cmp	w9, #0x0
00000000001a223c	csel	x1, x10, x22, lt
00000000001a2240	csel	x2, x11, x8, lt
00000000001a2244	mov	x0, x19
00000000001a2248	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001a224c	ldursb	w8, [x29, #-0x69]
00000000001a2250	tbz	w8, #0x1f, 0x1a225c
00000000001a2254	ldur	x0, [x29, #-0x80]
00000000001a2258	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a225c	ldrsb	w8, [sp, #0xaf]
00000000001a2260	tbz	w8, #0x1f, 0x1a226c
00000000001a2264	ldr	x0, [sp, #0x98]
00000000001a2268	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a226c	adrp	x1, 1146 ; 0x61c000
00000000001a2270	add	x1, x1, #0x4a8 ; literal pool for: "transform"
00000000001a2274	add	x0, sp, #0x98
00000000001a2278	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001a227c	add	x0, x21, #0x2e8
00000000001a2280	add	x8, sp, #0x80
00000000001a2284	bl	__ZN3SVG9TransformERK8ccMatrix
00000000001a2288	adrp	x1, 1138 ; 0x614000
00000000001a228c	add	x1, x1, #0xcff ; literal pool for: ""
00000000001a2290	add	x0, sp, #0x60
00000000001a2294	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001a2298	sub	x21, x29, #0x80
00000000001a229c	sub	x8, x29, #0x80
00000000001a22a0	add	x0, sp, #0x98
00000000001a22a4	add	x1, sp, #0x80
00000000001a22a8	add	x2, sp, #0x60
00000000001a22ac	bl	__ZN3SVG9AttributeINSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEEES7_RKS7_RKT_S9_
00000000001a22b0	ldurb	w8, [x29, #-0x69]
00000000001a22b4	sxtb	w9, w8
00000000001a22b8	ldp	x10, x11, [x29, #-0x80]
00000000001a22bc	cmp	w9, #0x0
00000000001a22c0	csel	x1, x10, x21, lt
00000000001a22c4	csel	x2, x11, x8, lt
00000000001a22c8	mov	x0, x19
00000000001a22cc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001a22d0	ldursb	w8, [x29, #-0x69]
00000000001a22d4	tbz	w8, #0x1f, 0x1a22e0
00000000001a22d8	ldur	x0, [x29, #-0x80]
00000000001a22dc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a22e0	ldrsb	w8, [sp, #0x77]
00000000001a22e4	tbz	w8, #0x1f, 0x1a22f0
00000000001a22e8	ldr	x0, [sp, #0x60]
00000000001a22ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a22f0	ldrsb	w8, [sp, #0x97]
00000000001a22f4	tbz	w8, #0x1f, 0x1a2300
00000000001a22f8	ldr	x0, [sp, #0x80]
00000000001a22fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a2300	ldrsb	w8, [sp, #0xaf]
00000000001a2304	tbz	w8, #0x1f, 0x1a2310
00000000001a2308	ldr	x0, [sp, #0x98]
00000000001a230c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a2310	adrp	x1, 1146 ; 0x61c000
00000000001a2314	add	x1, x1, #0x519 ; literal pool for: "x"
00000000001a2318	add	x0, sp, #0x98
00000000001a231c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001a2320	ldr	q0, [x20]
00000000001a2324	ext.16b	v0, v0, v0, #0x8
00000000001a2328	str	q0, [sp, #0x60]
00000000001a232c	adrp	x1, 1138 ; 0x614000
00000000001a2330	add	x1, x1, #0xcff ; literal pool for: ""
00000000001a2334	add	x0, sp, #0x80
00000000001a2338	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001a233c	sub	x21, x29, #0x80
00000000001a2340	sub	x8, x29, #0x80
00000000001a2344	add	x0, sp, #0x98
00000000001a2348	add	x1, sp, #0x60
00000000001a234c	add	x2, sp, #0x80
00000000001a2350	bl	__ZN3SVG9AttributeIdEENSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERKS7_RKT_S9_
00000000001a2354	ldurb	w8, [x29, #-0x69]
00000000001a2358	sxtb	w9, w8
00000000001a235c	ldp	x10, x11, [x29, #-0x80]
00000000001a2360	cmp	w9, #0x0
00000000001a2364	csel	x1, x10, x21, lt
00000000001a2368	csel	x2, x11, x8, lt
00000000001a236c	mov	x0, x19
00000000001a2370	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001a2374	ldursb	w8, [x29, #-0x69]
00000000001a2378	tbz	w8, #0x1f, 0x1a2384
00000000001a237c	ldur	x0, [x29, #-0x80]
00000000001a2380	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a2384	ldrsb	w8, [sp, #0x97]
00000000001a2388	tbz	w8, #0x1f, 0x1a2394
00000000001a238c	ldr	x0, [sp, #0x80]
00000000001a2390	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a2394	ldrsb	w8, [sp, #0xaf]
00000000001a2398	tbz	w8, #0x1f, 0x1a23a4
00000000001a239c	ldr	x0, [sp, #0x98]
00000000001a23a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a23a4	adrp	x1, 1146 ; 0x61c000
00000000001a23a8	add	x1, x1, #0x51b ; literal pool for: "y"
00000000001a23ac	add	x0, sp, #0x98
00000000001a23b0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001a23b4	ldr	q0, [x20]
00000000001a23b8	ext.16b	v0, v0, v0, #0x8
00000000001a23bc	str	q0, [sp, #0x60]
00000000001a23c0	adrp	x1, 1138 ; 0x614000
00000000001a23c4	add	x1, x1, #0xcff ; literal pool for: ""
00000000001a23c8	add	x0, sp, #0x80
00000000001a23cc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001a23d0	add	x8, sp, #0x60
00000000001a23d4	orr	x1, x8, #0x8
00000000001a23d8	sub	x21, x29, #0x80
00000000001a23dc	sub	x8, x29, #0x80
00000000001a23e0	add	x0, sp, #0x98
00000000001a23e4	add	x2, sp, #0x80
00000000001a23e8	bl	__ZN3SVG9AttributeIdEENSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERKS7_RKT_S9_
00000000001a23ec	ldurb	w8, [x29, #-0x69]
00000000001a23f0	sxtb	w9, w8
00000000001a23f4	ldp	x10, x11, [x29, #-0x80]
00000000001a23f8	cmp	w9, #0x0
00000000001a23fc	csel	x1, x10, x21, lt
00000000001a2400	csel	x2, x11, x8, lt
00000000001a2404	mov	x0, x19
00000000001a2408	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001a240c	ldursb	w8, [x29, #-0x69]
00000000001a2410	tbz	w8, #0x1f, 0x1a241c
00000000001a2414	ldur	x0, [x29, #-0x80]
00000000001a2418	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a241c	ldrsb	w8, [sp, #0x97]
00000000001a2420	tbz	w8, #0x1f, 0x1a242c
00000000001a2424	ldr	x0, [sp, #0x80]
00000000001a2428	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a242c	ldrsb	w8, [sp, #0xaf]
; ... (truncated 335 instructions)
```

### `SVGCanvas::StrokePath()`

- **符号原名**：`__ZN9SVGCanvas10StrokePathEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：485 行

```asm
000000000019eb60	sub	sp, sp, #0x1f0
000000000019eb64	stp	d9, d8, [sp, #0x1b0]
000000000019eb68	stp	x22, x21, [sp, #0x1c0]
000000000019eb6c	stp	x20, x19, [sp, #0x1d0]
000000000019eb70	stp	x29, x30, [sp, #0x1e0]
000000000019eb74	add	x29, sp, #0x1e0
000000000019eb78	mov	x20, x0
000000000019eb7c	adrp	x1, 1150 ; 0x61c000
000000000019eb80	add	x1, x1, #0x485 ; literal pool for: "path"
000000000019eb84	add	x0, sp, #0x30
000000000019eb88	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019eb8c	add	x21, sp, #0x68
000000000019eb90	add	x8, sp, #0x68
000000000019eb94	add	x0, sp, #0x30
000000000019eb98	bl	__ZN3SVG12StartElementERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000019eb9c	add	x19, x20, #0x30
000000000019eba0	ldrb	w8, [sp, #0x7f]
000000000019eba4	sxtb	w9, w8
000000000019eba8	ldp	x10, x11, [sp, #0x68]
000000000019ebac	cmp	w9, #0x0
000000000019ebb0	csel	x1, x10, x21, lt
000000000019ebb4	csel	x2, x11, x8, lt
000000000019ebb8	mov	x0, x19
000000000019ebbc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000019ebc0	ldrsb	w8, [sp, #0x7f]
000000000019ebc4	tbz	w8, #0x1f, 0x19ebd0
000000000019ebc8	ldr	x0, [sp, #0x68]
000000000019ebcc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019ebd0	ldrsb	w8, [sp, #0x47]
000000000019ebd4	tbz	w8, #0x1f, 0x19ebe0
000000000019ebd8	ldr	x0, [sp, #0x30]
000000000019ebdc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019ebe0	adrp	x1, 1150 ; 0x61c000
000000000019ebe4	add	x1, x1, #0x48a ; literal pool for: "stroke"
000000000019ebe8	add	x0, sp, #0x30
000000000019ebec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019ebf0	add	x0, x20, #0x2b0
000000000019ebf4	sub	x8, x29, #0x48
000000000019ebf8	bl	__ZNK7CDColor9GetHexRGBEv
000000000019ebfc	adrp	x1, 1142 ; 0x614000
000000000019ec00	add	x1, x1, #0xcff ; literal pool for: ""
000000000019ec04	sub	x0, x29, #0x60
000000000019ec08	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019ec0c	add	x21, sp, #0x68
000000000019ec10	add	x8, sp, #0x68
000000000019ec14	add	x0, sp, #0x30
000000000019ec18	sub	x1, x29, #0x48
000000000019ec1c	sub	x2, x29, #0x60
000000000019ec20	bl	__ZN3SVG9AttributeINSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEEES7_RKS7_RKT_S9_
000000000019ec24	ldrb	w8, [sp, #0x7f]
000000000019ec28	sxtb	w9, w8
000000000019ec2c	ldp	x10, x11, [sp, #0x68]
000000000019ec30	cmp	w9, #0x0
000000000019ec34	csel	x1, x10, x21, lt
000000000019ec38	csel	x2, x11, x8, lt
000000000019ec3c	mov	x0, x19
000000000019ec40	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000019ec44	ldrsb	w8, [sp, #0x7f]
000000000019ec48	tbz	w8, #0x1f, 0x19ec54
000000000019ec4c	ldr	x0, [sp, #0x68]
000000000019ec50	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019ec54	ldursb	w8, [x29, #-0x49]
000000000019ec58	tbz	w8, #0x1f, 0x19ec64
000000000019ec5c	ldur	x0, [x29, #-0x60]
000000000019ec60	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019ec64	ldursb	w8, [x29, #-0x31]
000000000019ec68	tbz	w8, #0x1f, 0x19ec74
000000000019ec6c	ldur	x0, [x29, #-0x48]
000000000019ec70	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019ec74	ldrsb	w8, [sp, #0x47]
000000000019ec78	tbz	w8, #0x1f, 0x19ec84
000000000019ec7c	ldr	x0, [sp, #0x30]
000000000019ec80	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019ec84	adrp	x1, 1150 ; 0x61c000
000000000019ec88	add	x1, x1, #0x491 ; literal pool for: "stroke-width"
000000000019ec8c	add	x0, sp, #0x30
000000000019ec90	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019ec94	adrp	x1, 1142 ; 0x614000
000000000019ec98	add	x1, x1, #0xcff ; literal pool for: ""
000000000019ec9c	sub	x0, x29, #0x48
000000000019eca0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019eca4	add	x1, x20, #0x2c0
000000000019eca8	add	x21, sp, #0x68
000000000019ecac	add	x8, sp, #0x68
000000000019ecb0	add	x0, sp, #0x30
000000000019ecb4	sub	x2, x29, #0x48
000000000019ecb8	bl	__ZN3SVG9AttributeIdEENSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERKS7_RKT_S9_
000000000019ecbc	ldrb	w8, [sp, #0x7f]
000000000019ecc0	sxtb	w9, w8
000000000019ecc4	ldp	x10, x11, [sp, #0x68]
000000000019ecc8	cmp	w9, #0x0
000000000019eccc	csel	x1, x10, x21, lt
000000000019ecd0	csel	x2, x11, x8, lt
000000000019ecd4	mov	x0, x19
000000000019ecd8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000019ecdc	ldrsb	w8, [sp, #0x7f]
000000000019ece0	tbz	w8, #0x1f, 0x19ecec
000000000019ece4	ldr	x0, [sp, #0x68]
000000000019ece8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019ecec	ldursb	w8, [x29, #-0x31]
000000000019ecf0	tbz	w8, #0x1f, 0x19ecfc
000000000019ecf4	ldur	x0, [x29, #-0x48]
000000000019ecf8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019ecfc	ldrsb	w8, [sp, #0x47]
000000000019ed00	tbz	w8, #0x1f, 0x19ed0c
000000000019ed04	ldr	x0, [sp, #0x30]
000000000019ed08	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019ed0c	adrp	x1, 1150 ; 0x61c000
000000000019ed10	add	x1, x1, #0x49e ; literal pool for: "fill"
000000000019ed14	add	x0, sp, #0x30
000000000019ed18	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019ed1c	adrp	x1, 1142 ; 0x614000
000000000019ed20	add	x1, x1, #0xcff ; literal pool for: ""
000000000019ed24	sub	x0, x29, #0x48
000000000019ed28	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019ed2c	adrp	x1, 1150 ; 0x61c000
000000000019ed30	add	x1, x1, #0x4a3 ; literal pool for: "none"
000000000019ed34	add	x21, sp, #0x68
000000000019ed38	add	x8, sp, #0x68
000000000019ed3c	add	x0, sp, #0x30
000000000019ed40	sub	x2, x29, #0x48
000000000019ed44	bl	__ZN3SVG9AttributeIA5_cEENSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEERKS8_RKT_SA_
000000000019ed48	ldrb	w8, [sp, #0x7f]
000000000019ed4c	sxtb	w9, w8
000000000019ed50	ldp	x10, x11, [sp, #0x68]
000000000019ed54	cmp	w9, #0x0
000000000019ed58	csel	x1, x10, x21, lt
000000000019ed5c	csel	x2, x11, x8, lt
000000000019ed60	mov	x0, x19
000000000019ed64	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000019ed68	ldrsb	w8, [sp, #0x7f]
000000000019ed6c	tbz	w8, #0x1f, 0x19ed78
000000000019ed70	ldr	x0, [sp, #0x68]
000000000019ed74	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019ed78	ldursb	w8, [x29, #-0x31]
000000000019ed7c	tbz	w8, #0x1f, 0x19ed88
000000000019ed80	ldur	x0, [x29, #-0x48]
000000000019ed84	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019ed88	ldrsb	w8, [sp, #0x47]
000000000019ed8c	tbz	w8, #0x1f, 0x19ed98
000000000019ed90	ldr	x0, [sp, #0x30]
000000000019ed94	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019ed98	adrp	x1, 1150 ; 0x61c000
000000000019ed9c	add	x1, x1, #0x4a8 ; literal pool for: "transform"
000000000019eda0	add	x0, sp, #0x30
000000000019eda4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019eda8	add	x0, x20, #0x2e8
000000000019edac	sub	x8, x29, #0x48
000000000019edb0	bl	__ZN3SVG9TransformERK8ccMatrix
000000000019edb4	adrp	x1, 1142 ; 0x614000
000000000019edb8	add	x1, x1, #0xcff ; literal pool for: ""
000000000019edbc	sub	x0, x29, #0x60
000000000019edc0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019edc4	add	x21, sp, #0x68
000000000019edc8	add	x8, sp, #0x68
000000000019edcc	add	x0, sp, #0x30
000000000019edd0	sub	x1, x29, #0x48
000000000019edd4	sub	x2, x29, #0x60
000000000019edd8	bl	__ZN3SVG9AttributeINSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEEES7_RKS7_RKT_S9_
000000000019eddc	ldrb	w8, [sp, #0x7f]
000000000019ede0	sxtb	w9, w8
000000000019ede4	ldp	x10, x11, [sp, #0x68]
000000000019ede8	cmp	w9, #0x0
000000000019edec	csel	x1, x10, x21, lt
000000000019edf0	csel	x2, x11, x8, lt
000000000019edf4	mov	x0, x19
000000000019edf8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000019edfc	ldrsb	w8, [sp, #0x7f]
000000000019ee00	tbz	w8, #0x1f, 0x19ee0c
000000000019ee04	ldr	x0, [sp, #0x68]
000000000019ee08	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019ee0c	ldursb	w8, [x29, #-0x49]
000000000019ee10	tbz	w8, #0x1f, 0x19ee1c
000000000019ee14	ldur	x0, [x29, #-0x60]
000000000019ee18	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019ee1c	ldursb	w8, [x29, #-0x31]
000000000019ee20	tbz	w8, #0x1f, 0x19ee2c
000000000019ee24	ldur	x0, [x29, #-0x48]
000000000019ee28	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019ee2c	ldrsb	w8, [sp, #0x47]
000000000019ee30	tbz	w8, #0x1f, 0x19ee3c
000000000019ee34	ldr	x0, [sp, #0x30]
000000000019ee38	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019ee3c	ldr	w8, [x20, #0x2bc]
000000000019ee40	lsr	w8, w8, #8
000000000019ee44	ucvtf	d0, w8
000000000019ee48	adrp	x8, 1005 ; 0x58b000
000000000019ee4c	ldr	d8, [x8, #0x630]
000000000019ee50	fdiv	d0, d0, d8
000000000019ee54	fmov	d1, #1.00000000
000000000019ee58	fcmp	d0, d1
000000000019ee5c	b.eq	0x19eefc
000000000019ee60	adrp	x1, 1150 ; 0x61c000
000000000019ee64	add	x1, x1, #0x4b2 ; literal pool for: "stroke-opacity"
000000000019ee68	add	x0, sp, #0x30
000000000019ee6c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019ee70	ldr	w8, [x20, #0x2bc]
000000000019ee74	lsr	w8, w8, #8
000000000019ee78	ucvtf	d0, w8
000000000019ee7c	fdiv	d0, d0, d8
000000000019ee80	stur	d0, [x29, #-0x60]
000000000019ee84	adrp	x1, 1142 ; 0x614000
000000000019ee88	add	x1, x1, #0xcff ; literal pool for: ""
000000000019ee8c	sub	x0, x29, #0x48
000000000019ee90	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019ee94	add	x21, sp, #0x68
000000000019ee98	add	x8, sp, #0x68
000000000019ee9c	add	x0, sp, #0x30
000000000019eea0	sub	x1, x29, #0x60
000000000019eea4	sub	x2, x29, #0x48
000000000019eea8	bl	__ZN3SVG9AttributeIdEENSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERKS7_RKT_S9_
000000000019eeac	ldrb	w8, [sp, #0x7f]
000000000019eeb0	sxtb	w9, w8
000000000019eeb4	ldp	x10, x11, [sp, #0x68]
000000000019eeb8	cmp	w9, #0x0
000000000019eebc	csel	x1, x10, x21, lt
000000000019eec0	csel	x2, x11, x8, lt
000000000019eec4	mov	x0, x19
000000000019eec8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000019eecc	ldrsb	w8, [sp, #0x7f]
000000000019eed0	tbz	w8, #0x1f, 0x19eedc
000000000019eed4	ldr	x0, [sp, #0x68]
000000000019eed8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019eedc	ldursb	w8, [x29, #-0x31]
000000000019eee0	tbz	w8, #0x1f, 0x19eeec
000000000019eee4	ldur	x0, [x29, #-0x48]
000000000019eee8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019eeec	ldrsb	w8, [sp, #0x47]
000000000019eef0	tbz	w8, #0x1f, 0x19eefc
000000000019eef4	ldr	x0, [sp, #0x30]
000000000019eef8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019eefc	ldr	d0, [x20, #0x2c8]
000000000019ef00	fcmp	d0, #0.0
000000000019ef04	b.eq	0x19ef90
000000000019ef08	adrp	x1, 1150 ; 0x61c000
000000000019ef0c	add	x1, x1, #0x4c1 ; literal pool for: "stroke-dasharray"
000000000019ef10	add	x0, sp, #0x30
000000000019ef14	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019ef18	adrp	x1, 1142 ; 0x614000
000000000019ef1c	add	x1, x1, #0xcff ; literal pool for: ""
000000000019ef20	sub	x0, x29, #0x48
000000000019ef24	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019ef28	add	x1, x20, #0x2c8
000000000019ef2c	add	x21, sp, #0x68
000000000019ef30	add	x8, sp, #0x68
000000000019ef34	add	x0, sp, #0x30
000000000019ef38	sub	x2, x29, #0x48
000000000019ef3c	bl	__ZN3SVG9AttributeIdEENSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERKS7_RKT_S9_
000000000019ef40	ldrb	w8, [sp, #0x7f]
000000000019ef44	sxtb	w9, w8
; ... (truncated 235 instructions)
```

### `SVGCanvas::Clip(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN9SVGCanvas4ClipERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：456 行

```asm
000000000019fc3c	sub	sp, sp, #0x1c0
000000000019fc40	stp	x24, x23, [sp, #0x180]
000000000019fc44	stp	x22, x21, [sp, #0x190]
000000000019fc48	stp	x20, x19, [sp, #0x1a0]
000000000019fc4c	stp	x29, x30, [sp, #0x1b0]
000000000019fc50	add	x29, sp, #0x1b0
000000000019fc54	mov	x21, x1
000000000019fc58	mov	x19, x0
000000000019fc5c	adrp	x1, 1149 ; 0x61c000
000000000019fc60	add	x1, x1, #0x56a ; literal pool for: "clipPath"
000000000019fc64	sub	x0, x29, #0x48
000000000019fc68	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019fc6c	add	x22, sp, #0x38
000000000019fc70	add	x8, sp, #0x38
000000000019fc74	sub	x0, x29, #0x48
000000000019fc78	bl	__ZN3SVG12StartElementERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000019fc7c	add	x20, x19, #0x30
000000000019fc80	ldrb	w8, [sp, #0x4f]
000000000019fc84	sxtb	w9, w8
000000000019fc88	ldp	x10, x11, [sp, #0x38]
000000000019fc8c	cmp	w9, #0x0
000000000019fc90	csel	x1, x10, x22, lt
000000000019fc94	csel	x2, x11, x8, lt
000000000019fc98	mov	x0, x20
000000000019fc9c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000019fca0	ldrsb	w8, [sp, #0x4f]
000000000019fca4	tbz	w8, #0x1f, 0x19fcb0
000000000019fca8	ldr	x0, [sp, #0x38]
000000000019fcac	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019fcb0	ldursb	w8, [x29, #-0x31]
000000000019fcb4	tbz	w8, #0x1f, 0x19fcc0
000000000019fcb8	ldur	x0, [x29, #-0x48]
000000000019fcbc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019fcc0	adrp	x1, 1149 ; 0x61c000
000000000019fcc4	add	x1, x1, #0x482 ; literal pool for: "id"
000000000019fcc8	sub	x0, x29, #0x48
000000000019fccc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019fcd0	adrp	x1, 1141 ; 0x614000
000000000019fcd4	add	x1, x1, #0xcff ; literal pool for: ""
000000000019fcd8	sub	x0, x29, #0x60
000000000019fcdc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019fce0	add	x1, x19, #0x280
000000000019fce4	add	x22, sp, #0x38
000000000019fce8	add	x8, sp, #0x38
000000000019fcec	sub	x0, x29, #0x48
000000000019fcf0	sub	x2, x29, #0x60
000000000019fcf4	bl	__ZN3SVG9AttributeIjEENSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERKS7_RKT_S9_
000000000019fcf8	ldrb	w8, [sp, #0x4f]
000000000019fcfc	sxtb	w9, w8
000000000019fd00	ldp	x10, x11, [sp, #0x38]
000000000019fd04	cmp	w9, #0x0
000000000019fd08	csel	x1, x10, x22, lt
000000000019fd0c	csel	x2, x11, x8, lt
000000000019fd10	mov	x0, x20
000000000019fd14	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000019fd18	ldrsb	w8, [sp, #0x4f]
000000000019fd1c	tbz	w8, #0x1f, 0x19fd28
000000000019fd20	ldr	x0, [sp, #0x38]
000000000019fd24	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019fd28	ldursb	w8, [x29, #-0x49]
000000000019fd2c	tbz	w8, #0x1f, 0x19fd38
000000000019fd30	ldur	x0, [x29, #-0x60]
000000000019fd34	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019fd38	ldursb	w8, [x29, #-0x31]
000000000019fd3c	tbz	w8, #0x1f, 0x19fd48
000000000019fd40	ldur	x0, [x29, #-0x48]
000000000019fd44	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019fd48	adrp	x1, 1146 ; 0x619000
000000000019fd4c	add	x1, x1, #0xfae ; literal pool for: ">"
000000000019fd50	mov	x0, x20
000000000019fd54	mov	w2, #0x1
000000000019fd58	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000019fd5c	mov	x22, x0
000000000019fd60	add	x23, sp, #0x38
000000000019fd64	add	x8, sp, #0x38
000000000019fd68	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
000000000019fd6c	ldrb	w8, [sp, #0x4f]
000000000019fd70	sxtb	w9, w8
000000000019fd74	ldp	x10, x11, [sp, #0x38]
000000000019fd78	cmp	w9, #0x0
000000000019fd7c	csel	x1, x10, x23, lt
000000000019fd80	csel	x2, x11, x8, lt
000000000019fd84	mov	x0, x22
000000000019fd88	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000019fd8c	ldrsb	w8, [sp, #0x4f]
000000000019fd90	tbz	w8, #0x1f, 0x19fd9c
000000000019fd94	ldr	x0, [sp, #0x38]
000000000019fd98	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019fd9c	adrp	x1, 1149 ; 0x61c000
000000000019fda0	add	x1, x1, #0x485 ; literal pool for: "path"
000000000019fda4	sub	x0, x29, #0x48
000000000019fda8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019fdac	add	x22, sp, #0x38
000000000019fdb0	add	x8, sp, #0x38
000000000019fdb4	sub	x0, x29, #0x48
000000000019fdb8	bl	__ZN3SVG12StartElementERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000019fdbc	ldrb	w8, [sp, #0x4f]
000000000019fdc0	sxtb	w9, w8
000000000019fdc4	ldp	x10, x11, [sp, #0x38]
000000000019fdc8	cmp	w9, #0x0
000000000019fdcc	csel	x1, x10, x22, lt
000000000019fdd0	csel	x2, x11, x8, lt
000000000019fdd4	mov	x0, x20
000000000019fdd8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000019fddc	ldrsb	w8, [sp, #0x4f]
000000000019fde0	tbz	w8, #0x1f, 0x19fdec
000000000019fde4	ldr	x0, [sp, #0x38]
000000000019fde8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019fdec	ldursb	w8, [x29, #-0x31]
000000000019fdf0	tbz	w8, #0x1f, 0x19fdfc
000000000019fdf4	ldur	x0, [x29, #-0x48]
000000000019fdf8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019fdfc	adrp	x1, 1149 ; 0x61c000
000000000019fe00	add	x1, x1, #0x573 ; literal pool for: "clip-rule"
000000000019fe04	sub	x0, x29, #0x48
000000000019fe08	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019fe0c	adrp	x1, 1141 ; 0x614000
000000000019fe10	add	x1, x1, #0xcff ; literal pool for: ""
000000000019fe14	sub	x0, x29, #0x60
000000000019fe18	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019fe1c	add	x22, sp, #0x38
000000000019fe20	add	x8, sp, #0x38
000000000019fe24	sub	x0, x29, #0x48
000000000019fe28	sub	x2, x29, #0x60
000000000019fe2c	mov	x1, x21
000000000019fe30	bl	__ZN3SVG9AttributeINSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEEES7_RKS7_RKT_S9_
000000000019fe34	ldrb	w8, [sp, #0x4f]
000000000019fe38	sxtb	w9, w8
000000000019fe3c	ldp	x10, x11, [sp, #0x38]
000000000019fe40	cmp	w9, #0x0
000000000019fe44	csel	x1, x10, x22, lt
000000000019fe48	csel	x2, x11, x8, lt
000000000019fe4c	mov	x0, x20
000000000019fe50	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000019fe54	ldrsb	w8, [sp, #0x4f]
000000000019fe58	tbz	w8, #0x1f, 0x19fe64
000000000019fe5c	ldr	x0, [sp, #0x38]
000000000019fe60	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019fe64	ldursb	w8, [x29, #-0x49]
000000000019fe68	tbz	w8, #0x1f, 0x19fe74
000000000019fe6c	ldur	x0, [x29, #-0x60]
000000000019fe70	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019fe74	ldursb	w8, [x29, #-0x31]
000000000019fe78	tbz	w8, #0x1f, 0x19fe84
000000000019fe7c	ldur	x0, [x29, #-0x48]
000000000019fe80	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019fe84	add	x0, sp, #0x38
000000000019fe88	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
000000000019fe8c	ldr	x21, [x19, #0x250]
000000000019fe90	ldr	x22, [x19, #0x258]
000000000019fe94	cmp	x21, x22
000000000019fe98	b.eq	0x19fec0
000000000019fe9c	ldr	x0, [x21, #0x50]
000000000019fea0	cbz	x0, 0x1a01f0
000000000019fea4	ldr	x8, [x0]
000000000019fea8	ldr	x8, [x8, #0x30]
000000000019feac	add	x1, sp, #0x38
000000000019feb0	mov	x2, x21
000000000019feb4	blr	x8
000000000019feb8	add	x21, x21, #0x58
000000000019febc	b	0x19fe94
000000000019fec0	adrp	x1, 1149 ; 0x61c000
000000000019fec4	add	x1, x1, #0x4d2 ; literal pool for: "d"
000000000019fec8	sub	x0, x29, #0x60
000000000019fecc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019fed0	add	x8, sp, #0x38
000000000019fed4	add	x21, x8, #0x18
000000000019fed8	add	x8, sp, #0x20
000000000019fedc	mov	x0, x21
000000000019fee0	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
000000000019fee4	adrp	x1, 1141 ; 0x614000
000000000019fee8	add	x1, x1, #0xcff ; literal pool for: ""
000000000019feec	add	x0, sp, #0x8
000000000019fef0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019fef4	sub	x22, x29, #0x48
000000000019fef8	sub	x8, x29, #0x48
000000000019fefc	sub	x0, x29, #0x60
000000000019ff00	add	x1, sp, #0x20
000000000019ff04	add	x2, sp, #0x8
000000000019ff08	bl	__ZN3SVG9AttributeINSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEEES7_RKS7_RKT_S9_
000000000019ff0c	ldurb	w8, [x29, #-0x31]
000000000019ff10	sxtb	w9, w8
000000000019ff14	ldp	x10, x11, [x29, #-0x48]
000000000019ff18	cmp	w9, #0x0
000000000019ff1c	csel	x1, x10, x22, lt
000000000019ff20	csel	x2, x11, x8, lt
000000000019ff24	mov	x0, x20
000000000019ff28	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000019ff2c	ldursb	w8, [x29, #-0x31]
000000000019ff30	tbz	w8, #0x1f, 0x19ff3c
000000000019ff34	ldur	x0, [x29, #-0x48]
000000000019ff38	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019ff3c	ldrsb	w8, [sp, #0x1f]
000000000019ff40	tbz	w8, #0x1f, 0x19ff4c
000000000019ff44	ldr	x0, [sp, #0x8]
000000000019ff48	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019ff4c	ldrsb	w8, [sp, #0x37]
000000000019ff50	tbz	w8, #0x1f, 0x19ff5c
000000000019ff54	ldr	x0, [sp, #0x20]
000000000019ff58	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019ff5c	ldursb	w8, [x29, #-0x49]
000000000019ff60	tbz	w8, #0x1f, 0x19ff6c
000000000019ff64	ldur	x0, [x29, #-0x60]
000000000019ff68	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019ff6c	sub	x22, x29, #0x48
000000000019ff70	sub	x8, x29, #0x48
000000000019ff74	bl	__ZN3SVG15EndEmptyElementEv
000000000019ff78	ldurb	w8, [x29, #-0x31]
000000000019ff7c	sxtb	w9, w8
000000000019ff80	ldp	x10, x11, [x29, #-0x48]
000000000019ff84	cmp	w9, #0x0
000000000019ff88	csel	x1, x10, x22, lt
000000000019ff8c	csel	x2, x11, x8, lt
000000000019ff90	mov	x0, x20
000000000019ff94	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000019ff98	ldursb	w8, [x29, #-0x31]
000000000019ff9c	tbz	w8, #0x1f, 0x19ffa8
000000000019ffa0	ldur	x0, [x29, #-0x48]
000000000019ffa4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019ffa8	adrp	x1, 1149 ; 0x61c000
000000000019ffac	add	x1, x1, #0x56a ; literal pool for: "clipPath"
000000000019ffb0	sub	x0, x29, #0x60
000000000019ffb4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019ffb8	sub	x22, x29, #0x48
000000000019ffbc	sub	x8, x29, #0x48
000000000019ffc0	sub	x0, x29, #0x60
000000000019ffc4	bl	__ZN3SVG10EndElementERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000019ffc8	ldurb	w8, [x29, #-0x31]
000000000019ffcc	sxtb	w9, w8
000000000019ffd0	ldp	x10, x11, [x29, #-0x48]
000000000019ffd4	cmp	w9, #0x0
000000000019ffd8	csel	x1, x10, x22, lt
000000000019ffdc	csel	x2, x11, x8, lt
000000000019ffe0	mov	x0, x20
000000000019ffe4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000019ffe8	ldursb	w8, [x29, #-0x31]
000000000019ffec	tbz	w8, #0x1f, 0x19fff8
000000000019fff0	ldur	x0, [x29, #-0x48]
000000000019fff4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019fff8	ldursb	w8, [x29, #-0x49]
000000000019fffc	tbz	w8, #0x1f, 0x1a0008
00000000001a0000	ldur	x0, [x29, #-0x60]
00000000001a0004	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a0008	ldr	w8, [x19, #0x280]
00000000001a000c	add	w9, w8, #0x1
00000000001a0010	str	w9, [x19, #0x280]
00000000001a0014	str	w8, [x19, #0x324]
00000000001a0018	adrp	x1, 1148 ; 0x61c000
00000000001a001c	add	x1, x1, #0x57d ; literal pool for: "g"
00000000001a0020	sub	x0, x29, #0x60
; ... (truncated 206 instructions)
```

### `SVGCanvas::FillPath()`

- **符号原名**：`__ZN9SVGCanvas8FillPathEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：408 行

```asm
000000000019f570	sub	sp, sp, #0x1f0
000000000019f574	stp	d9, d8, [sp, #0x1b0]
000000000019f578	stp	x22, x21, [sp, #0x1c0]
000000000019f57c	stp	x20, x19, [sp, #0x1d0]
000000000019f580	stp	x29, x30, [sp, #0x1e0]
000000000019f584	add	x29, sp, #0x1e0
000000000019f588	mov	x20, x0
000000000019f58c	adrp	x1, 1149 ; 0x61c000
000000000019f590	add	x1, x1, #0x485 ; literal pool for: "path"
000000000019f594	add	x0, sp, #0x30
000000000019f598	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019f59c	add	x21, sp, #0x68
000000000019f5a0	add	x8, sp, #0x68
000000000019f5a4	add	x0, sp, #0x30
000000000019f5a8	bl	__ZN3SVG12StartElementERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000019f5ac	add	x19, x20, #0x30
000000000019f5b0	ldrb	w8, [sp, #0x7f]
000000000019f5b4	sxtb	w9, w8
000000000019f5b8	ldp	x10, x11, [sp, #0x68]
000000000019f5bc	cmp	w9, #0x0
000000000019f5c0	csel	x1, x10, x21, lt
000000000019f5c4	csel	x2, x11, x8, lt
000000000019f5c8	mov	x0, x19
000000000019f5cc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000019f5d0	ldrsb	w8, [sp, #0x7f]
000000000019f5d4	tbz	w8, #0x1f, 0x19f5e0
000000000019f5d8	ldr	x0, [sp, #0x68]
000000000019f5dc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019f5e0	ldrsb	w8, [sp, #0x47]
000000000019f5e4	tbz	w8, #0x1f, 0x19f5f0
000000000019f5e8	ldr	x0, [sp, #0x30]
000000000019f5ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019f5f0	adrp	x1, 1149 ; 0x61c000
000000000019f5f4	add	x1, x1, #0x48a ; literal pool for: "stroke"
000000000019f5f8	add	x0, sp, #0x30
000000000019f5fc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019f600	adrp	x1, 1141 ; 0x614000
000000000019f604	add	x1, x1, #0xcff ; literal pool for: ""
000000000019f608	sub	x0, x29, #0x48
000000000019f60c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019f610	adrp	x1, 1149 ; 0x61c000
000000000019f614	add	x1, x1, #0x4a3 ; literal pool for: "none"
000000000019f618	add	x21, sp, #0x68
000000000019f61c	add	x8, sp, #0x68
000000000019f620	add	x0, sp, #0x30
000000000019f624	sub	x2, x29, #0x48
000000000019f628	bl	__ZN3SVG9AttributeIA5_cEENSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEERKS8_RKT_SA_
000000000019f62c	ldrb	w8, [sp, #0x7f]
000000000019f630	sxtb	w9, w8
000000000019f634	ldp	x10, x11, [sp, #0x68]
000000000019f638	cmp	w9, #0x0
000000000019f63c	csel	x1, x10, x21, lt
000000000019f640	csel	x2, x11, x8, lt
000000000019f644	mov	x0, x19
000000000019f648	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000019f64c	ldrsb	w8, [sp, #0x7f]
000000000019f650	tbz	w8, #0x1f, 0x19f65c
000000000019f654	ldr	x0, [sp, #0x68]
000000000019f658	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019f65c	ldursb	w8, [x29, #-0x31]
000000000019f660	tbz	w8, #0x1f, 0x19f66c
000000000019f664	ldur	x0, [x29, #-0x48]
000000000019f668	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019f66c	ldrsb	w8, [sp, #0x47]
000000000019f670	tbz	w8, #0x1f, 0x19f67c
000000000019f674	ldr	x0, [sp, #0x30]
000000000019f678	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019f67c	adrp	x1, 1149 ; 0x61c000
000000000019f680	add	x1, x1, #0x49e ; literal pool for: "fill"
000000000019f684	add	x0, sp, #0x30
000000000019f688	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019f68c	add	x0, x20, #0x2a0
000000000019f690	sub	x8, x29, #0x48
000000000019f694	bl	__ZNK7CDColor9GetHexRGBEv
000000000019f698	adrp	x1, 1141 ; 0x614000
000000000019f69c	add	x1, x1, #0xcff ; literal pool for: ""
000000000019f6a0	sub	x0, x29, #0x60
000000000019f6a4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019f6a8	add	x21, sp, #0x68
000000000019f6ac	add	x8, sp, #0x68
000000000019f6b0	add	x0, sp, #0x30
000000000019f6b4	sub	x1, x29, #0x48
000000000019f6b8	sub	x2, x29, #0x60
000000000019f6bc	bl	__ZN3SVG9AttributeINSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEEES7_RKS7_RKT_S9_
000000000019f6c0	ldrb	w8, [sp, #0x7f]
000000000019f6c4	sxtb	w9, w8
000000000019f6c8	ldp	x10, x11, [sp, #0x68]
000000000019f6cc	cmp	w9, #0x0
000000000019f6d0	csel	x1, x10, x21, lt
000000000019f6d4	csel	x2, x11, x8, lt
000000000019f6d8	mov	x0, x19
000000000019f6dc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000019f6e0	ldrsb	w8, [sp, #0x7f]
000000000019f6e4	tbz	w8, #0x1f, 0x19f6f0
000000000019f6e8	ldr	x0, [sp, #0x68]
000000000019f6ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019f6f0	ldursb	w8, [x29, #-0x49]
000000000019f6f4	tbz	w8, #0x1f, 0x19f700
000000000019f6f8	ldur	x0, [x29, #-0x60]
000000000019f6fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019f700	ldursb	w8, [x29, #-0x31]
000000000019f704	tbz	w8, #0x1f, 0x19f710
000000000019f708	ldur	x0, [x29, #-0x48]
000000000019f70c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019f710	ldrsb	w8, [sp, #0x47]
000000000019f714	tbz	w8, #0x1f, 0x19f720
000000000019f718	ldr	x0, [sp, #0x30]
000000000019f71c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019f720	adrp	x1, 1149 ; 0x61c000
000000000019f724	add	x1, x1, #0x4a8 ; literal pool for: "transform"
000000000019f728	add	x0, sp, #0x30
000000000019f72c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019f730	add	x0, x20, #0x2e8
000000000019f734	sub	x8, x29, #0x48
000000000019f738	bl	__ZN3SVG9TransformERK8ccMatrix
000000000019f73c	adrp	x1, 1141 ; 0x614000
000000000019f740	add	x1, x1, #0xcff ; literal pool for: ""
000000000019f744	sub	x0, x29, #0x60
000000000019f748	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019f74c	add	x21, sp, #0x68
000000000019f750	add	x8, sp, #0x68
000000000019f754	add	x0, sp, #0x30
000000000019f758	sub	x1, x29, #0x48
000000000019f75c	sub	x2, x29, #0x60
000000000019f760	bl	__ZN3SVG9AttributeINSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEEES7_RKS7_RKT_S9_
000000000019f764	ldrb	w8, [sp, #0x7f]
000000000019f768	sxtb	w9, w8
000000000019f76c	ldp	x10, x11, [sp, #0x68]
000000000019f770	cmp	w9, #0x0
000000000019f774	csel	x1, x10, x21, lt
000000000019f778	csel	x2, x11, x8, lt
000000000019f77c	mov	x0, x19
000000000019f780	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000019f784	ldrsb	w8, [sp, #0x7f]
000000000019f788	tbz	w8, #0x1f, 0x19f794
000000000019f78c	ldr	x0, [sp, #0x68]
000000000019f790	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019f794	ldursb	w8, [x29, #-0x49]
000000000019f798	tbz	w8, #0x1f, 0x19f7a4
000000000019f79c	ldur	x0, [x29, #-0x60]
000000000019f7a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019f7a4	ldursb	w8, [x29, #-0x31]
000000000019f7a8	tbz	w8, #0x1f, 0x19f7b4
000000000019f7ac	ldur	x0, [x29, #-0x48]
000000000019f7b0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019f7b4	ldrsb	w8, [sp, #0x47]
000000000019f7b8	tbz	w8, #0x1f, 0x19f7c4
000000000019f7bc	ldr	x0, [sp, #0x30]
000000000019f7c0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019f7c4	ldr	w8, [x20, #0x2ac]
000000000019f7c8	lsr	w8, w8, #8
000000000019f7cc	ucvtf	d0, w8
000000000019f7d0	adrp	x8, 1004 ; 0x58b000
000000000019f7d4	ldr	d8, [x8, #0x630]
000000000019f7d8	fdiv	d0, d0, d8
000000000019f7dc	fmov	d1, #1.00000000
000000000019f7e0	fcmp	d0, d1
000000000019f7e4	b.eq	0x19f884
000000000019f7e8	adrp	x1, 1149 ; 0x61c000
000000000019f7ec	add	x1, x1, #0x4d4 ; literal pool for: "fill-opacity"
000000000019f7f0	add	x0, sp, #0x30
000000000019f7f4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019f7f8	ldr	w8, [x20, #0x2ac]
000000000019f7fc	lsr	w8, w8, #8
000000000019f800	ucvtf	d0, w8
000000000019f804	fdiv	d0, d0, d8
000000000019f808	stur	d0, [x29, #-0x60]
000000000019f80c	adrp	x1, 1141 ; 0x614000
000000000019f810	add	x1, x1, #0xcff ; literal pool for: ""
000000000019f814	sub	x0, x29, #0x48
000000000019f818	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019f81c	add	x21, sp, #0x68
000000000019f820	add	x8, sp, #0x68
000000000019f824	add	x0, sp, #0x30
000000000019f828	sub	x1, x29, #0x60
000000000019f82c	sub	x2, x29, #0x48
000000000019f830	bl	__ZN3SVG9AttributeIdEENSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERKS7_RKT_S9_
000000000019f834	ldrb	w8, [sp, #0x7f]
000000000019f838	sxtb	w9, w8
000000000019f83c	ldp	x10, x11, [sp, #0x68]
000000000019f840	cmp	w9, #0x0
000000000019f844	csel	x1, x10, x21, lt
000000000019f848	csel	x2, x11, x8, lt
000000000019f84c	mov	x0, x19
000000000019f850	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000019f854	ldrsb	w8, [sp, #0x7f]
000000000019f858	tbz	w8, #0x1f, 0x19f864
000000000019f85c	ldr	x0, [sp, #0x68]
000000000019f860	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019f864	ldursb	w8, [x29, #-0x31]
000000000019f868	tbz	w8, #0x1f, 0x19f874
000000000019f86c	ldur	x0, [x29, #-0x48]
000000000019f870	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019f874	ldrsb	w8, [sp, #0x47]
000000000019f878	tbz	w8, #0x1f, 0x19f884
000000000019f87c	ldr	x0, [sp, #0x30]
000000000019f880	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019f884	add	x0, sp, #0x68
000000000019f888	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
000000000019f88c	add	x0, sp, #0x30
000000000019f890	mov	w1, #0x3
000000000019f894	mov	w2, #0x3
000000000019f898	bl	0x574888 ; symbol stub for: __ZN8ccMatrixC1Eii
000000000019f89c	add	x0, sp, #0x30
000000000019f8a0	mov	w1, #-0x1
000000000019f8a4	bl	0x574870 ; symbol stub for: __ZN8ccMatrix14MakeUnitMatrixEi
000000000019f8a8	ldr	x21, [x20, #0x250]
000000000019f8ac	ldr	x20, [x20, #0x258]
000000000019f8b0	cmp	x21, x20
000000000019f8b4	b.eq	0x19f8dc
000000000019f8b8	ldr	x0, [x21, #0x50]
000000000019f8bc	cbz	x0, 0x19fa58
000000000019f8c0	ldr	x8, [x0]
000000000019f8c4	ldr	x8, [x8, #0x30]
000000000019f8c8	add	x1, sp, #0x68
000000000019f8cc	add	x2, sp, #0x30
000000000019f8d0	blr	x8
000000000019f8d4	add	x21, x21, #0x58
000000000019f8d8	b	0x19f8b0
000000000019f8dc	adrp	x1, 1149 ; 0x61c000
000000000019f8e0	add	x1, x1, #0x4d2 ; literal pool for: "d"
000000000019f8e4	sub	x0, x29, #0x60
000000000019f8e8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019f8ec	add	x8, sp, #0x68
000000000019f8f0	add	x20, x8, #0x18
000000000019f8f4	add	x8, sp, #0x18
000000000019f8f8	mov	x0, x20
000000000019f8fc	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
000000000019f900	adrp	x1, 1141 ; 0x614000
000000000019f904	add	x1, x1, #0xcff ; literal pool for: ""
000000000019f908	mov	x0, sp
000000000019f90c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019f910	sub	x21, x29, #0x48
000000000019f914	sub	x8, x29, #0x48
000000000019f918	sub	x0, x29, #0x60
000000000019f91c	add	x1, sp, #0x18
000000000019f920	mov	x2, sp
000000000019f924	bl	__ZN3SVG9AttributeINSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEEES7_RKS7_RKT_S9_
000000000019f928	ldurb	w8, [x29, #-0x31]
000000000019f92c	sxtb	w9, w8
000000000019f930	ldp	x10, x11, [x29, #-0x48]
000000000019f934	cmp	w9, #0x0
000000000019f938	csel	x1, x10, x21, lt
000000000019f93c	csel	x2, x11, x8, lt
000000000019f940	mov	x0, x19
000000000019f944	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000019f948	ldursb	w8, [x29, #-0x31]
000000000019f94c	tbz	w8, #0x1f, 0x19f958
000000000019f950	ldur	x0, [x29, #-0x48]
000000000019f954	bl	0x5759a4 ; symbol stub for: __ZdlPv
; ... (truncated 158 instructions)
```

### `SVGCanvas::SetShadow(double, CDColor const&)`

- **符号原名**：`__ZN9SVGCanvas9SetShadowEdRK7CDColor`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：348 行

```asm
00000000001a04f0	sub	sp, sp, #0xb0
00000000001a04f4	stp	d9, d8, [sp, #0x60]
00000000001a04f8	stp	x24, x23, [sp, #0x70]
00000000001a04fc	stp	x22, x21, [sp, #0x80]
00000000001a0500	stp	x20, x19, [sp, #0x90]
00000000001a0504	stp	x29, x30, [sp, #0xa0]
00000000001a0508	add	x29, sp, #0xa0
00000000001a050c	mov	x21, x1
00000000001a0510	fmov	d8, d0
00000000001a0514	mov	x19, x0
00000000001a0518	ldr	d0, [x0, #0x2d0]
00000000001a051c	fcmp	d0, d8
00000000001a0520	b.ne	0x1a0534
00000000001a0524	add	x1, x19, #0x2d8
00000000001a0528	mov	x0, x21
00000000001a052c	bl	__ZNK7CDColoreqERKS_
00000000001a0530	tbnz	w0, #0x0, 0x1a096c
00000000001a0534	str	d8, [x19, #0x2d0]
00000000001a0538	add	x8, x19, #0x2d8
00000000001a053c	ldr	q0, [x21]
00000000001a0540	str	q0, [x8]
00000000001a0544	adrp	x1, 1148 ; 0x61c000
00000000001a0548	add	x1, x1, #0x4f1 ; literal pool for: "filter"
00000000001a054c	add	x0, sp, #0x30
00000000001a0550	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001a0554	add	x22, sp, #0x48
00000000001a0558	add	x8, sp, #0x48
00000000001a055c	add	x0, sp, #0x30
00000000001a0560	bl	__ZN3SVG12StartElementERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001a0564	add	x20, x19, #0x148
00000000001a0568	ldrb	w8, [sp, #0x5f]
00000000001a056c	sxtb	w9, w8
00000000001a0570	ldp	x10, x11, [sp, #0x48]
00000000001a0574	cmp	w9, #0x0
00000000001a0578	csel	x1, x10, x22, lt
00000000001a057c	csel	x2, x11, x8, lt
00000000001a0580	mov	x0, x20
00000000001a0584	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001a0588	ldrsb	w8, [sp, #0x5f]
00000000001a058c	tbz	w8, #0x1f, 0x1a0598
00000000001a0590	ldr	x0, [sp, #0x48]
00000000001a0594	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a0598	ldrsb	w8, [sp, #0x47]
00000000001a059c	tbz	w8, #0x1f, 0x1a05a8
00000000001a05a0	ldr	x0, [sp, #0x30]
00000000001a05a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a05a8	adrp	x1, 1148 ; 0x61c000
00000000001a05ac	add	x1, x1, #0x482 ; literal pool for: "id"
00000000001a05b0	add	x0, sp, #0x30
00000000001a05b4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001a05b8	adrp	x1, 1140 ; 0x614000
00000000001a05bc	add	x1, x1, #0xcff ; literal pool for: ""
00000000001a05c0	add	x0, sp, #0x18
00000000001a05c4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001a05c8	add	x1, x19, #0x280
00000000001a05cc	add	x22, sp, #0x48
00000000001a05d0	add	x8, sp, #0x48
00000000001a05d4	add	x0, sp, #0x30
00000000001a05d8	add	x2, sp, #0x18
00000000001a05dc	bl	__ZN3SVG9AttributeIjEENSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERKS7_RKT_S9_
00000000001a05e0	ldrb	w8, [sp, #0x5f]
00000000001a05e4	sxtb	w9, w8
00000000001a05e8	ldp	x10, x11, [sp, #0x48]
00000000001a05ec	cmp	w9, #0x0
00000000001a05f0	csel	x1, x10, x22, lt
00000000001a05f4	csel	x2, x11, x8, lt
00000000001a05f8	mov	x0, x20
00000000001a05fc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001a0600	ldrsb	w8, [sp, #0x5f]
00000000001a0604	tbz	w8, #0x1f, 0x1a0610
00000000001a0608	ldr	x0, [sp, #0x48]
00000000001a060c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a0610	ldrsb	w8, [sp, #0x2f]
00000000001a0614	tbz	w8, #0x1f, 0x1a0620
00000000001a0618	ldr	x0, [sp, #0x18]
00000000001a061c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a0620	ldrsb	w8, [sp, #0x47]
00000000001a0624	tbz	w8, #0x1f, 0x1a0630
00000000001a0628	ldr	x0, [sp, #0x30]
00000000001a062c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a0630	adrp	x1, 1145 ; 0x619000
00000000001a0634	add	x1, x1, #0xfae ; literal pool for: ">"
00000000001a0638	mov	x0, x20
00000000001a063c	mov	w2, #0x1
00000000001a0640	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001a0644	mov	x22, x0
00000000001a0648	add	x23, sp, #0x48
00000000001a064c	add	x8, sp, #0x48
00000000001a0650	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001a0654	ldrb	w8, [sp, #0x5f]
00000000001a0658	sxtb	w9, w8
00000000001a065c	ldp	x10, x11, [sp, #0x48]
00000000001a0660	cmp	w9, #0x0
00000000001a0664	csel	x1, x10, x23, lt
00000000001a0668	csel	x2, x11, x8, lt
00000000001a066c	mov	x0, x22
00000000001a0670	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001a0674	ldrsb	w8, [sp, #0x5f]
00000000001a0678	tbz	w8, #0x1f, 0x1a0684
00000000001a067c	ldr	x0, [sp, #0x48]
00000000001a0680	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a0684	adrp	x1, 1148 ; 0x61c000
00000000001a0688	add	x1, x1, #0x4f8 ; literal pool for: "feDropShadow"
00000000001a068c	add	x0, sp, #0x30
00000000001a0690	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001a0694	add	x22, sp, #0x48
00000000001a0698	add	x8, sp, #0x48
00000000001a069c	add	x0, sp, #0x30
00000000001a06a0	bl	__ZN3SVG12StartElementERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001a06a4	ldrb	w8, [sp, #0x5f]
00000000001a06a8	sxtb	w9, w8
00000000001a06ac	ldp	x10, x11, [sp, #0x48]
00000000001a06b0	cmp	w9, #0x0
00000000001a06b4	csel	x1, x10, x22, lt
00000000001a06b8	csel	x2, x11, x8, lt
00000000001a06bc	mov	x0, x20
00000000001a06c0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001a06c4	ldrsb	w8, [sp, #0x5f]
00000000001a06c8	tbz	w8, #0x1f, 0x1a06d4
00000000001a06cc	ldr	x0, [sp, #0x48]
00000000001a06d0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a06d4	ldrsb	w8, [sp, #0x47]
00000000001a06d8	tbz	w8, #0x1f, 0x1a06e4
00000000001a06dc	ldr	x0, [sp, #0x30]
00000000001a06e0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a06e4	adrp	x1, 1144 ; 0x618000
00000000001a06e8	add	x1, x1, #0x74c ; literal pool for: "dx"
00000000001a06ec	add	x0, sp, #0x30
00000000001a06f0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001a06f4	ldr	x8, [x19, #0x2f0]
00000000001a06f8	ldr	d0, [x8]
00000000001a06fc	fdiv	d0, d8, d0
00000000001a0700	str	d0, [sp]
00000000001a0704	adrp	x1, 1140 ; 0x614000
00000000001a0708	add	x1, x1, #0xcff ; literal pool for: ""
00000000001a070c	add	x0, sp, #0x18
00000000001a0710	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001a0714	add	x22, sp, #0x48
00000000001a0718	add	x8, sp, #0x48
00000000001a071c	add	x0, sp, #0x30
00000000001a0720	mov	x1, sp
00000000001a0724	add	x2, sp, #0x18
00000000001a0728	bl	__ZN3SVG9AttributeIdEENSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERKS7_RKT_S9_
00000000001a072c	ldrb	w8, [sp, #0x5f]
00000000001a0730	sxtb	w9, w8
00000000001a0734	ldp	x10, x11, [sp, #0x48]
00000000001a0738	cmp	w9, #0x0
00000000001a073c	csel	x1, x10, x22, lt
00000000001a0740	csel	x2, x11, x8, lt
00000000001a0744	mov	x0, x20
00000000001a0748	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001a074c	ldrsb	w8, [sp, #0x5f]
00000000001a0750	tbz	w8, #0x1f, 0x1a075c
00000000001a0754	ldr	x0, [sp, #0x48]
00000000001a0758	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a075c	ldrsb	w8, [sp, #0x2f]
00000000001a0760	tbz	w8, #0x1f, 0x1a076c
00000000001a0764	ldr	x0, [sp, #0x18]
00000000001a0768	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a076c	ldrsb	w8, [sp, #0x47]
00000000001a0770	tbz	w8, #0x1f, 0x1a077c
00000000001a0774	ldr	x0, [sp, #0x30]
00000000001a0778	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a077c	adrp	x1, 1148 ; 0x61c000
00000000001a0780	add	x1, x1, #0x505 ; literal pool for: "dy"
00000000001a0784	add	x0, sp, #0x30
00000000001a0788	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001a078c	ldrsw	x8, [x19, #0x30c]
00000000001a0790	ldr	x9, [x19, #0x2f0]
00000000001a0794	add	x8, x9, x8, lsl #3
00000000001a0798	ldr	d0, [x8, #0x8]
00000000001a079c	fdiv	d0, d8, d0
00000000001a07a0	str	d0, [sp]
00000000001a07a4	adrp	x1, 1140 ; 0x614000
00000000001a07a8	add	x1, x1, #0xcff ; literal pool for: ""
00000000001a07ac	add	x0, sp, #0x18
00000000001a07b0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001a07b4	add	x22, sp, #0x48
00000000001a07b8	add	x8, sp, #0x48
00000000001a07bc	add	x0, sp, #0x30
00000000001a07c0	mov	x1, sp
00000000001a07c4	add	x2, sp, #0x18
00000000001a07c8	bl	__ZN3SVG9AttributeIdEENSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERKS7_RKT_S9_
00000000001a07cc	ldrb	w8, [sp, #0x5f]
00000000001a07d0	sxtb	w9, w8
00000000001a07d4	ldp	x10, x11, [sp, #0x48]
00000000001a07d8	cmp	w9, #0x0
00000000001a07dc	csel	x1, x10, x22, lt
00000000001a07e0	csel	x2, x11, x8, lt
00000000001a07e4	mov	x0, x20
00000000001a07e8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001a07ec	ldrsb	w8, [sp, #0x5f]
00000000001a07f0	tbz	w8, #0x1f, 0x1a07fc
00000000001a07f4	ldr	x0, [sp, #0x48]
00000000001a07f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a07fc	ldrsb	w8, [sp, #0x2f]
00000000001a0800	tbz	w8, #0x1f, 0x1a080c
00000000001a0804	ldr	x0, [sp, #0x18]
00000000001a0808	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a080c	ldrsb	w8, [sp, #0x47]
00000000001a0810	tbz	w8, #0x1f, 0x1a081c
00000000001a0814	ldr	x0, [sp, #0x30]
00000000001a0818	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a081c	adrp	x1, 1148 ; 0x61c000
00000000001a0820	add	x1, x1, #0x508 ; literal pool for: "flood-color"
00000000001a0824	add	x0, sp, #0x30
00000000001a0828	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001a082c	add	x8, sp, #0x18
00000000001a0830	mov	x0, x21
00000000001a0834	bl	__ZNK7CDColor9GetHexRGBEv
00000000001a0838	adrp	x1, 1140 ; 0x614000
00000000001a083c	add	x1, x1, #0xcff ; literal pool for: ""
00000000001a0840	mov	x0, sp
00000000001a0844	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001a0848	add	x21, sp, #0x48
00000000001a084c	add	x8, sp, #0x48
00000000001a0850	add	x0, sp, #0x30
00000000001a0854	add	x1, sp, #0x18
00000000001a0858	mov	x2, sp
00000000001a085c	bl	__ZN3SVG9AttributeINSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEEES7_RKS7_RKT_S9_
00000000001a0860	ldrb	w8, [sp, #0x5f]
00000000001a0864	sxtb	w9, w8
00000000001a0868	ldp	x10, x11, [sp, #0x48]
00000000001a086c	cmp	w9, #0x0
00000000001a0870	csel	x1, x10, x21, lt
00000000001a0874	csel	x2, x11, x8, lt
00000000001a0878	mov	x0, x20
00000000001a087c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001a0880	ldrsb	w8, [sp, #0x5f]
00000000001a0884	tbz	w8, #0x1f, 0x1a0890
00000000001a0888	ldr	x0, [sp, #0x48]
00000000001a088c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a0890	ldrsb	w8, [sp, #0x17]
00000000001a0894	tbz	w8, #0x1f, 0x1a08a0
00000000001a0898	ldr	x0, [sp]
00000000001a089c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a08a0	ldrsb	w8, [sp, #0x2f]
00000000001a08a4	tbz	w8, #0x1f, 0x1a08b0
00000000001a08a8	ldr	x0, [sp, #0x18]
00000000001a08ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a08b0	ldrsb	w8, [sp, #0x47]
00000000001a08b4	tbz	w8, #0x1f, 0x1a08c0
00000000001a08b8	ldr	x0, [sp, #0x30]
00000000001a08bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a08c0	add	x21, sp, #0x48
00000000001a08c4	add	x8, sp, #0x48
00000000001a08c8	bl	__ZN3SVG15EndEmptyElementEv
00000000001a08cc	ldrb	w8, [sp, #0x5f]
00000000001a08d0	sxtb	w9, w8
00000000001a08d4	ldp	x10, x11, [sp, #0x48]
; ... (truncated 98 instructions)
```

### `SVGCanvas::AddForeignObject(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN9SVGCanvas16AddForeignObjectERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：157 行

```asm
000000000019d7e0	sub	sp, sp, #0x80
000000000019d7e4	stp	x22, x21, [sp, #0x50]
000000000019d7e8	stp	x20, x19, [sp, #0x60]
000000000019d7ec	stp	x29, x30, [sp, #0x70]
000000000019d7f0	add	x29, sp, #0x70
000000000019d7f4	mov	x20, x2
000000000019d7f8	mov	x21, x1
000000000019d7fc	mov	x19, x0
000000000019d800	adrp	x1, 1151 ; 0x61c000
000000000019d804	add	x1, x1, #0x474 ; literal pool for: "foreignObject"
000000000019d808	add	x0, sp, #0x20
000000000019d80c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019d810	add	x22, sp, #0x38
000000000019d814	add	x8, sp, #0x38
000000000019d818	add	x0, sp, #0x20
000000000019d81c	bl	__ZN3SVG12StartElementERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000019d820	add	x19, x19, #0x30
000000000019d824	ldrb	w8, [sp, #0x4f]
000000000019d828	sxtb	w9, w8
000000000019d82c	ldp	x10, x11, [sp, #0x38]
000000000019d830	cmp	w9, #0x0
000000000019d834	csel	x1, x10, x22, lt
000000000019d838	csel	x2, x11, x8, lt
000000000019d83c	mov	x0, x19
000000000019d840	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000019d844	ldrsb	w8, [sp, #0x4f]
000000000019d848	tbz	w8, #0x1f, 0x19d854
000000000019d84c	ldr	x0, [sp, #0x38]
000000000019d850	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019d854	ldrsb	w8, [sp, #0x37]
000000000019d858	tbz	w8, #0x1f, 0x19d864
000000000019d85c	ldr	x0, [sp, #0x20]
000000000019d860	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019d864	adrp	x1, 1151 ; 0x61c000
000000000019d868	add	x1, x1, #0x482 ; literal pool for: "id"
000000000019d86c	add	x0, sp, #0x20
000000000019d870	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019d874	adrp	x1, 1143 ; 0x614000
000000000019d878	add	x1, x1, #0xcff ; literal pool for: ""
000000000019d87c	add	x0, sp, #0x8
000000000019d880	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019d884	add	x22, sp, #0x38
000000000019d888	add	x8, sp, #0x38
000000000019d88c	add	x0, sp, #0x20
000000000019d890	add	x2, sp, #0x8
000000000019d894	mov	x1, x21
000000000019d898	bl	__ZN3SVG9AttributeINSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEEES7_RKS7_RKT_S9_
000000000019d89c	ldrb	w8, [sp, #0x4f]
000000000019d8a0	sxtb	w9, w8
000000000019d8a4	ldp	x10, x11, [sp, #0x38]
000000000019d8a8	cmp	w9, #0x0
000000000019d8ac	csel	x1, x10, x22, lt
000000000019d8b0	csel	x2, x11, x8, lt
000000000019d8b4	mov	x0, x19
000000000019d8b8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000019d8bc	ldrsb	w8, [sp, #0x4f]
000000000019d8c0	tbz	w8, #0x1f, 0x19d8cc
000000000019d8c4	ldr	x0, [sp, #0x38]
000000000019d8c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019d8cc	ldrsb	w8, [sp, #0x1f]
000000000019d8d0	tbz	w8, #0x1f, 0x19d8dc
000000000019d8d4	ldr	x0, [sp, #0x8]
000000000019d8d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019d8dc	ldrsb	w8, [sp, #0x37]
000000000019d8e0	tbz	w8, #0x1f, 0x19d8ec
000000000019d8e4	ldr	x0, [sp, #0x20]
000000000019d8e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019d8ec	adrp	x1, 1148 ; 0x619000
000000000019d8f0	add	x1, x1, #0xfae ; literal pool for: ">"
000000000019d8f4	mov	x0, x19
000000000019d8f8	mov	w2, #0x1
000000000019d8fc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000019d900	mov	x21, x0
000000000019d904	add	x22, sp, #0x38
000000000019d908	add	x8, sp, #0x38
000000000019d90c	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
000000000019d910	ldrb	w8, [sp, #0x4f]
000000000019d914	sxtb	w9, w8
000000000019d918	ldp	x10, x11, [sp, #0x38]
000000000019d91c	cmp	w9, #0x0
000000000019d920	csel	x1, x10, x22, lt
000000000019d924	csel	x2, x11, x8, lt
000000000019d928	mov	x0, x21
000000000019d92c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000019d930	ldrsb	w8, [sp, #0x4f]
000000000019d934	tbz	w8, #0x1f, 0x19d940
000000000019d938	ldr	x0, [sp, #0x38]
000000000019d93c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019d940	ldrb	w8, [x20, #0x17]
000000000019d944	sxtb	w9, w8
000000000019d948	ldp	x10, x11, [x20]
000000000019d94c	cmp	w9, #0x0
000000000019d950	csel	x1, x10, x20, lt
000000000019d954	csel	x2, x11, x8, lt
000000000019d958	mov	x0, x19
000000000019d95c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000019d960	adrp	x1, 1151 ; 0x61c000
000000000019d964	add	x1, x1, #0x474 ; literal pool for: "foreignObject"
000000000019d968	add	x0, sp, #0x20
000000000019d96c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019d970	add	x20, sp, #0x38
000000000019d974	add	x8, sp, #0x38
000000000019d978	add	x0, sp, #0x20
000000000019d97c	bl	__ZN3SVG10EndElementERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000019d980	ldrb	w8, [sp, #0x4f]
000000000019d984	sxtb	w9, w8
000000000019d988	ldp	x10, x11, [sp, #0x38]
000000000019d98c	cmp	w9, #0x0
000000000019d990	csel	x1, x10, x20, lt
000000000019d994	csel	x2, x11, x8, lt
000000000019d998	mov	x0, x19
000000000019d99c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000019d9a0	ldrsb	w8, [sp, #0x4f]
000000000019d9a4	tbz	w8, #0x1f, 0x19d9b0
000000000019d9a8	ldr	x0, [sp, #0x38]
000000000019d9ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019d9b0	ldrsb	w8, [sp, #0x37]
000000000019d9b4	tbz	w8, #0x1f, 0x19d9c0
000000000019d9b8	ldr	x0, [sp, #0x20]
000000000019d9bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019d9c0	ldp	x29, x30, [sp, #0x70]
000000000019d9c4	ldp	x20, x19, [sp, #0x60]
000000000019d9c8	ldp	x22, x21, [sp, #0x50]
000000000019d9cc	add	sp, sp, #0x80
000000000019d9d0	ret
000000000019d9d4	b	0x19da20
000000000019d9d8	b	0x19da38
000000000019d9dc	mov	x19, x0
000000000019d9e0	ldrsb	w8, [sp, #0x4f]
000000000019d9e4	tbz	w8, #0x1f, 0x19da4c
000000000019d9e8	ldr	x0, [sp, #0x38]
000000000019d9ec	b	0x19da48
000000000019d9f0	mov	x19, x0
000000000019d9f4	ldrsb	w8, [sp, #0x4f]
000000000019d9f8	tbz	w8, #0x1f, 0x19da0c
000000000019d9fc	ldr	x0, [sp, #0x38]
000000000019da00	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019da04	b	0x19da0c
000000000019da08	mov	x19, x0
000000000019da0c	ldrsb	w8, [sp, #0x1f]
000000000019da10	tbz	w8, #0x1f, 0x19da3c
000000000019da14	ldr	x0, [sp, #0x8]
000000000019da18	b	0x19da30
000000000019da1c	b	0x19da38
000000000019da20	mov	x19, x0
000000000019da24	ldrsb	w8, [sp, #0x4f]
000000000019da28	tbz	w8, #0x1f, 0x19da3c
000000000019da2c	ldr	x0, [sp, #0x38]
000000000019da30	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019da34	b	0x19da3c
000000000019da38	mov	x19, x0
000000000019da3c	ldrsb	w8, [sp, #0x37]
000000000019da40	tbz	w8, #0x1f, 0x19da4c
000000000019da44	ldr	x0, [sp, #0x20]
000000000019da48	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019da4c	mov	x0, x19
000000000019da50	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SVGCanvas::AddCurveToPoint(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN9SVGCanvas15AddCurveToPointERKN2cs15PointTemplate3DIdEES4_S4_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：114 行

```asm
000000000019e810	sub	sp, sp, #0xf0
000000000019e814	stp	d13, d12, [sp, #0x80]
000000000019e818	stp	d11, d10, [sp, #0x90]
000000000019e81c	stp	d9, d8, [sp, #0xa0]
000000000019e820	stp	x24, x23, [sp, #0xb0]
000000000019e824	stp	x22, x21, [sp, #0xc0]
000000000019e828	stp	x20, x19, [sp, #0xd0]
000000000019e82c	stp	x29, x30, [sp, #0xe0]
000000000019e830	add	x29, sp, #0xe0
000000000019e834	mov	x20, x3
000000000019e838	mov	x21, x2
000000000019e83c	mov	x22, x1
000000000019e840	mov	x19, x0
000000000019e844	adrp	x8, 1244 ; 0x67a000
000000000019e848	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000019e84c	ldr	x8, [x8]
000000000019e850	stur	x8, [x29, #-0x68]
000000000019e854	add	x1, x0, #0x2e8
000000000019e858	add	x23, sp, #0x20
000000000019e85c	add	x0, sp, #0x20
000000000019e860	bl	0x57487c ; symbol stub for: __ZN8ccMatrixC1ERKS_
000000000019e864	ldr	q1, [x22]
000000000019e868	ldr	d11, [x22, #0x10]
000000000019e86c	ldr	q0, [x21]
000000000019e870	stp	q0, q1, [sp]
000000000019e874	ldr	d12, [x21, #0x10]
000000000019e878	ldp	d8, d9, [x20]
000000000019e87c	ldr	d10, [x20, #0x10]
000000000019e880	str	xzr, [sp, #0x70]
000000000019e884	mov	w0, #0x50
000000000019e888	bl	0x5759bc ; symbol stub for: __Znwm
000000000019e88c	adrp	x8, 1260 ; 0x68a000
000000000019e890	add	x8, x8, #0x2e8
000000000019e894	str	x8, [x0]
000000000019e898	ldr	q0, [sp, #0x10]
000000000019e89c	stur	q0, [x0, #0x8]
000000000019e8a0	str	d11, [x0, #0x18]
000000000019e8a4	ldr	q0, [sp]
000000000019e8a8	str	q0, [x0, #0x20]
000000000019e8ac	stp	d12, d8, [x0, #0x30]
000000000019e8b0	stp	d9, d10, [x0, #0x40]
000000000019e8b4	str	x0, [sp, #0x70]
000000000019e8b8	str	d8, [x19, #0x268]
000000000019e8bc	str	d9, [x19, #0x270]
000000000019e8c0	str	d10, [x19, #0x278]
000000000019e8c4	ldr	x20, [x19, #0x258]
000000000019e8c8	ldr	x8, [x19, #0x260]
000000000019e8cc	cmp	x20, x8
000000000019e8d0	b.eq	0x19e8f0
000000000019e8d4	add	x0, x19, #0x260
000000000019e8d8	add	x2, sp, #0x20
000000000019e8dc	mov	x1, x20
000000000019e8e0	bl	__ZNSt3__19allocatorIN9SVGCanvas11PathCommandEE9constructB8ue170006IS2_JRKS2_EEEvPT_DpOT0_
000000000019e8e4	add	x8, x20, #0x58
000000000019e8e8	str	x8, [x19, #0x258]
000000000019e8ec	b	0x19e8fc
000000000019e8f0	add	x0, x19, #0x250
000000000019e8f4	add	x1, sp, #0x20
000000000019e8f8	bl	__ZNSt3__16vectorIN9SVGCanvas11PathCommandENS_9allocatorIS2_EEE21__push_back_slow_pathIRKS2_EEvOT_
000000000019e8fc	add	x9, x23, #0x38
000000000019e900	ldr	x0, [sp, #0x70]
000000000019e904	cmp	x0, x9
000000000019e908	b.eq	0x19e918
000000000019e90c	cbz	x0, 0x19e92c
000000000019e910	mov	w8, #0x5
000000000019e914	b	0x19e920
000000000019e918	mov	w8, #0x4
000000000019e91c	mov	x0, x9
000000000019e920	ldr	x9, [x0]
000000000019e924	ldr	x8, [x9, x8, lsl #3]
000000000019e928	blr	x8
000000000019e92c	adrp	x8, 1253 ; 0x683000
000000000019e930	add	x8, x8, #0xc48
000000000019e934	add	x8, x8, #0x10
000000000019e938	str	x8, [sp, #0x20]
000000000019e93c	ldr	x0, [sp, #0x28]
000000000019e940	cbz	x0, 0x19e94c
000000000019e944	str	x0, [sp, #0x30]
000000000019e948	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019e94c	ldur	x8, [x29, #-0x68]
000000000019e950	adrp	x9, 1244 ; 0x67a000
000000000019e954	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000019e958	ldr	x9, [x9]
000000000019e95c	cmp	x9, x8
000000000019e960	b.ne	0x19e988
000000000019e964	ldp	x29, x30, [sp, #0xe0]
000000000019e968	ldp	x20, x19, [sp, #0xd0]
000000000019e96c	ldp	x22, x21, [sp, #0xc0]
000000000019e970	ldp	x24, x23, [sp, #0xb0]
000000000019e974	ldp	d9, d8, [sp, #0xa0]
000000000019e978	ldp	d11, d10, [sp, #0x90]
000000000019e97c	ldp	d13, d12, [sp, #0x80]
000000000019e980	add	sp, sp, #0xf0
000000000019e984	ret
000000000019e988	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
000000000019e98c	mov	x20, x0
000000000019e990	b	0x19e9a0
000000000019e994	mov	x8, x20
000000000019e998	mov	x20, x0
000000000019e99c	str	x8, [x19, #0x258]
000000000019e9a0	add	x0, sp, #0x20
000000000019e9a4	bl	__ZN9SVGCanvas11PathCommandD1Ev
000000000019e9a8	b	0x19e9d0
000000000019e9ac	mov	x20, x0
000000000019e9b0	adrp	x8, 1253 ; 0x683000
000000000019e9b4	add	x8, x8, #0xc48
000000000019e9b8	add	x8, x8, #0x10
000000000019e9bc	str	x8, [sp, #0x20]
000000000019e9c0	ldr	x0, [sp, #0x28]
000000000019e9c4	cbz	x0, 0x19e9d0
000000000019e9c8	str	x0, [sp, #0x30]
000000000019e9cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019e9d0	mov	x0, x20
000000000019e9d4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SVGCanvas::AddRoundedRect(cs::RectTemplate<double> const&, cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN9SVGCanvas14AddRoundedRectERKN2cs12RectTemplateIdEERKNS0_15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：103 行

```asm
000000000019e1e8	sub	sp, sp, #0xd0
000000000019e1ec	stp	d9, d8, [sp, #0x90]
000000000019e1f0	stp	x22, x21, [sp, #0xa0]
000000000019e1f4	stp	x20, x19, [sp, #0xb0]
000000000019e1f8	stp	x29, x30, [sp, #0xc0]
000000000019e1fc	add	x29, sp, #0xc0
000000000019e200	mov	x20, x2
000000000019e204	mov	x21, x1
000000000019e208	mov	x19, x0
000000000019e20c	adrp	x8, 1244 ; 0x67a000
000000000019e210	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000019e214	ldr	x8, [x8]
000000000019e218	stur	x8, [x29, #-0x38]
000000000019e21c	add	x1, x0, #0x2e8
000000000019e220	add	x22, sp, #0x30
000000000019e224	add	x0, sp, #0x30
000000000019e228	bl	0x57487c ; symbol stub for: __ZN8ccMatrixC1ERKS_
000000000019e22c	ldr	q1, [x21]
000000000019e230	ldr	q0, [x21, #0x10]
000000000019e234	stp	q0, q1, [sp, #0x10]
000000000019e238	ldr	q0, [x20]
000000000019e23c	str	q0, [sp]
000000000019e240	ldr	d8, [x20, #0x10]
000000000019e244	str	xzr, [sp, #0x80]
000000000019e248	mov	w0, #0x40
000000000019e24c	bl	0x5759bc ; symbol stub for: __Znwm
000000000019e250	adrp	x8, 1260 ; 0x68a000
000000000019e254	add	x8, x8, #0xe8
000000000019e258	str	x8, [x0]
000000000019e25c	ldr	q0, [sp, #0x20]
000000000019e260	stur	q0, [x0, #0x8]
000000000019e264	ldr	q0, [sp, #0x10]
000000000019e268	stur	q0, [x0, #0x18]
000000000019e26c	ldr	q0, [sp]
000000000019e270	stur	q0, [x0, #0x28]
000000000019e274	str	d8, [x0, #0x38]
000000000019e278	str	x0, [sp, #0x80]
000000000019e27c	ldr	x20, [x19, #0x258]
000000000019e280	ldr	x8, [x19, #0x260]
000000000019e284	cmp	x20, x8
000000000019e288	b.eq	0x19e2a8
000000000019e28c	add	x0, x19, #0x260
000000000019e290	add	x2, sp, #0x30
000000000019e294	mov	x1, x20
000000000019e298	bl	__ZNSt3__19allocatorIN9SVGCanvas11PathCommandEE9constructB8ue170006IS2_JRKS2_EEEvPT_DpOT0_
000000000019e29c	add	x8, x20, #0x58
000000000019e2a0	str	x8, [x19, #0x258]
000000000019e2a4	b	0x19e2b4
000000000019e2a8	add	x0, x19, #0x250
000000000019e2ac	add	x1, sp, #0x30
000000000019e2b0	bl	__ZNSt3__16vectorIN9SVGCanvas11PathCommandENS_9allocatorIS2_EEE21__push_back_slow_pathIRKS2_EEvOT_
000000000019e2b4	add	x9, x22, #0x38
000000000019e2b8	ldr	x0, [sp, #0x80]
000000000019e2bc	cmp	x0, x9
000000000019e2c0	b.eq	0x19e2d0
000000000019e2c4	cbz	x0, 0x19e2e4
000000000019e2c8	mov	w8, #0x5
000000000019e2cc	b	0x19e2d8
000000000019e2d0	mov	w8, #0x4
000000000019e2d4	mov	x0, x9
000000000019e2d8	ldr	x9, [x0]
000000000019e2dc	ldr	x8, [x9, x8, lsl #3]
000000000019e2e0	blr	x8
000000000019e2e4	adrp	x8, 1253 ; 0x683000
000000000019e2e8	add	x8, x8, #0xc48
000000000019e2ec	add	x8, x8, #0x10
000000000019e2f0	str	x8, [sp, #0x30]
000000000019e2f4	ldr	x0, [sp, #0x38]
000000000019e2f8	cbz	x0, 0x19e304
000000000019e2fc	str	x0, [sp, #0x40]
000000000019e300	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019e304	ldur	x8, [x29, #-0x38]
000000000019e308	adrp	x9, 1244 ; 0x67a000
000000000019e30c	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000019e310	ldr	x9, [x9]
000000000019e314	cmp	x9, x8
000000000019e318	b.ne	0x19e334
000000000019e31c	ldp	x29, x30, [sp, #0xc0]
000000000019e320	ldp	x20, x19, [sp, #0xb0]
000000000019e324	ldp	x22, x21, [sp, #0xa0]
000000000019e328	ldp	d9, d8, [sp, #0x90]
000000000019e32c	add	sp, sp, #0xd0
000000000019e330	ret
000000000019e334	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
000000000019e338	mov	x20, x0
000000000019e33c	b	0x19e34c
000000000019e340	mov	x8, x20
000000000019e344	mov	x20, x0
000000000019e348	str	x8, [x19, #0x258]
000000000019e34c	add	x0, sp, #0x30
000000000019e350	bl	__ZN9SVGCanvas11PathCommandD1Ev
000000000019e354	b	0x19e37c
000000000019e358	mov	x20, x0
000000000019e35c	adrp	x8, 1253 ; 0x683000
000000000019e360	add	x8, x8, #0xc48
000000000019e364	add	x8, x8, #0x10
000000000019e368	str	x8, [sp, #0x30]
000000000019e36c	ldr	x0, [sp, #0x38]
000000000019e370	cbz	x0, 0x19e37c
000000000019e374	str	x0, [sp, #0x40]
000000000019e378	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019e37c	mov	x0, x20
000000000019e380	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SVGCanvas::AddArc(cs::RectTemplate<double> const&, double, double)`

- **符号原名**：`__ZN9SVGCanvas6AddArcERKN2cs12RectTemplateIdEEdd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：99 行

```asm
000000000019e4fc	sub	sp, sp, #0xc0
000000000019e500	stp	d9, d8, [sp, #0x80]
000000000019e504	stp	x22, x21, [sp, #0x90]
000000000019e508	stp	x20, x19, [sp, #0xa0]
000000000019e50c	stp	x29, x30, [sp, #0xb0]
000000000019e510	add	x29, sp, #0xb0
000000000019e514	fmov	d9, d1
000000000019e518	fmov	d8, d0
000000000019e51c	mov	x20, x1
000000000019e520	mov	x19, x0
000000000019e524	adrp	x8, 1244 ; 0x67a000
000000000019e528	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000019e52c	ldr	x8, [x8]
000000000019e530	stur	x8, [x29, #-0x38]
000000000019e534	add	x1, x0, #0x2e8
000000000019e538	add	x21, sp, #0x20
000000000019e53c	add	x0, sp, #0x20
000000000019e540	bl	0x57487c ; symbol stub for: __ZN8ccMatrixC1ERKS_
000000000019e544	ldr	q2, [x20]
000000000019e548	ldr	q0, [x20, #0x10]
000000000019e54c	stp	q0, q2, [sp]
000000000019e550	str	xzr, [sp, #0x70]
000000000019e554	mov	w0, #0x38
000000000019e558	bl	0x5759bc ; symbol stub for: __Znwm
000000000019e55c	adrp	x8, 1260 ; 0x68a000
000000000019e560	add	x8, x8, #0x1e8
000000000019e564	str	x8, [x0]
000000000019e568	ldr	q0, [sp, #0x10]
000000000019e56c	stur	q0, [x0, #0x8]
000000000019e570	ldr	q0, [sp]
000000000019e574	stur	q0, [x0, #0x18]
000000000019e578	stp	d9, d8, [x0, #0x28]
000000000019e57c	str	x0, [sp, #0x70]
000000000019e580	ldr	x20, [x19, #0x258]
000000000019e584	ldr	x8, [x19, #0x260]
000000000019e588	cmp	x20, x8
000000000019e58c	b.eq	0x19e5ac
000000000019e590	add	x0, x19, #0x260
000000000019e594	add	x2, sp, #0x20
000000000019e598	mov	x1, x20
000000000019e59c	bl	__ZNSt3__19allocatorIN9SVGCanvas11PathCommandEE9constructB8ue170006IS2_JRKS2_EEEvPT_DpOT0_
000000000019e5a0	add	x8, x20, #0x58
000000000019e5a4	str	x8, [x19, #0x258]
000000000019e5a8	b	0x19e5b8
000000000019e5ac	add	x0, x19, #0x250
000000000019e5b0	add	x1, sp, #0x20
000000000019e5b4	bl	__ZNSt3__16vectorIN9SVGCanvas11PathCommandENS_9allocatorIS2_EEE21__push_back_slow_pathIRKS2_EEvOT_
000000000019e5b8	add	x9, x21, #0x38
000000000019e5bc	ldr	x0, [sp, #0x70]
000000000019e5c0	cmp	x0, x9
000000000019e5c4	b.eq	0x19e5d4
000000000019e5c8	cbz	x0, 0x19e5e8
000000000019e5cc	mov	w8, #0x5
000000000019e5d0	b	0x19e5dc
000000000019e5d4	mov	w8, #0x4
000000000019e5d8	mov	x0, x9
000000000019e5dc	ldr	x9, [x0]
000000000019e5e0	ldr	x8, [x9, x8, lsl #3]
000000000019e5e4	blr	x8
000000000019e5e8	adrp	x8, 1253 ; 0x683000
000000000019e5ec	add	x8, x8, #0xc48
000000000019e5f0	add	x8, x8, #0x10
000000000019e5f4	str	x8, [sp, #0x20]
000000000019e5f8	ldr	x0, [sp, #0x28]
000000000019e5fc	cbz	x0, 0x19e608
000000000019e600	str	x0, [sp, #0x30]
000000000019e604	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019e608	ldur	x8, [x29, #-0x38]
000000000019e60c	adrp	x9, 1244 ; 0x67a000
000000000019e610	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000019e614	ldr	x9, [x9]
000000000019e618	cmp	x9, x8
000000000019e61c	b.ne	0x19e638
000000000019e620	ldp	x29, x30, [sp, #0xb0]
000000000019e624	ldp	x20, x19, [sp, #0xa0]
000000000019e628	ldp	x22, x21, [sp, #0x90]
000000000019e62c	ldp	d9, d8, [sp, #0x80]
000000000019e630	add	sp, sp, #0xc0
000000000019e634	ret
000000000019e638	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
000000000019e63c	mov	x20, x0
000000000019e640	b	0x19e650
000000000019e644	mov	x8, x20
000000000019e648	mov	x20, x0
000000000019e64c	str	x8, [x19, #0x258]
000000000019e650	add	x0, sp, #0x20
000000000019e654	bl	__ZN9SVGCanvas11PathCommandD1Ev
000000000019e658	b	0x19e680
000000000019e65c	mov	x20, x0
000000000019e660	adrp	x8, 1253 ; 0x683000
000000000019e664	add	x8, x8, #0xc48
000000000019e668	add	x8, x8, #0x10
000000000019e66c	str	x8, [sp, #0x20]
000000000019e670	ldr	x0, [sp, #0x28]
000000000019e674	cbz	x0, 0x19e680
000000000019e678	str	x0, [sp, #0x30]
000000000019e67c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019e680	mov	x0, x20
000000000019e684	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SVGCanvas::AddLineToPoint(cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN9SVGCanvas14AddLineToPointERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：98 行

```asm
000000000019e688	sub	sp, sp, #0xb0
000000000019e68c	stp	d11, d10, [sp, #0x60]
000000000019e690	stp	d9, d8, [sp, #0x70]
000000000019e694	stp	x22, x21, [sp, #0x80]
000000000019e698	stp	x20, x19, [sp, #0x90]
000000000019e69c	stp	x29, x30, [sp, #0xa0]
000000000019e6a0	add	x29, sp, #0xa0
000000000019e6a4	mov	x20, x1
000000000019e6a8	mov	x19, x0
000000000019e6ac	adrp	x8, 1244 ; 0x67a000
000000000019e6b0	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000019e6b4	ldr	x8, [x8]
000000000019e6b8	stur	x8, [x29, #-0x48]
000000000019e6bc	add	x1, x0, #0x2e8
000000000019e6c0	mov	x21, sp
000000000019e6c4	mov	x0, sp
000000000019e6c8	bl	0x57487c ; symbol stub for: __ZN8ccMatrixC1ERKS_
000000000019e6cc	ldp	d8, d9, [x20]
000000000019e6d0	ldr	d10, [x20, #0x10]
000000000019e6d4	str	xzr, [sp, #0x50]
000000000019e6d8	mov	w0, #0x20
000000000019e6dc	bl	0x5759bc ; symbol stub for: __Znwm
000000000019e6e0	adrp	x8, 1260 ; 0x68a000
000000000019e6e4	add	x8, x8, #0x268
000000000019e6e8	str	x8, [x0]
000000000019e6ec	stp	d8, d9, [x0, #0x8]
000000000019e6f0	str	d10, [x0, #0x18]
000000000019e6f4	str	x0, [sp, #0x50]
000000000019e6f8	str	d8, [x19, #0x268]
000000000019e6fc	str	d9, [x19, #0x270]
000000000019e700	str	d10, [x19, #0x278]
000000000019e704	ldr	x20, [x19, #0x258]
000000000019e708	ldr	x8, [x19, #0x260]
000000000019e70c	cmp	x20, x8
000000000019e710	b.eq	0x19e730
000000000019e714	add	x0, x19, #0x260
000000000019e718	mov	x2, sp
000000000019e71c	mov	x1, x20
000000000019e720	bl	__ZNSt3__19allocatorIN9SVGCanvas11PathCommandEE9constructB8ue170006IS2_JRKS2_EEEvPT_DpOT0_
000000000019e724	add	x8, x20, #0x58
000000000019e728	str	x8, [x19, #0x258]
000000000019e72c	b	0x19e73c
000000000019e730	add	x0, x19, #0x250
000000000019e734	mov	x1, sp
000000000019e738	bl	__ZNSt3__16vectorIN9SVGCanvas11PathCommandENS_9allocatorIS2_EEE21__push_back_slow_pathIRKS2_EEvOT_
000000000019e73c	add	x9, x21, #0x38
000000000019e740	ldr	x0, [sp, #0x50]
000000000019e744	cmp	x0, x9
000000000019e748	b.eq	0x19e758
000000000019e74c	cbz	x0, 0x19e76c
000000000019e750	mov	w8, #0x5
000000000019e754	b	0x19e760
000000000019e758	mov	w8, #0x4
000000000019e75c	mov	x0, x9
000000000019e760	ldr	x9, [x0]
000000000019e764	ldr	x8, [x9, x8, lsl #3]
000000000019e768	blr	x8
000000000019e76c	adrp	x8, 1253 ; 0x683000
000000000019e770	add	x8, x8, #0xc48
000000000019e774	add	x8, x8, #0x10
000000000019e778	str	x8, [sp]
000000000019e77c	ldr	x0, [sp, #0x8]
000000000019e780	cbz	x0, 0x19e78c
000000000019e784	str	x0, [sp, #0x10]
000000000019e788	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019e78c	ldur	x8, [x29, #-0x48]
000000000019e790	adrp	x9, 1244 ; 0x67a000
000000000019e794	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000019e798	ldr	x9, [x9]
000000000019e79c	cmp	x9, x8
000000000019e7a0	b.ne	0x19e7c0
000000000019e7a4	ldp	x29, x30, [sp, #0xa0]
000000000019e7a8	ldp	x20, x19, [sp, #0x90]
000000000019e7ac	ldp	x22, x21, [sp, #0x80]
000000000019e7b0	ldp	d9, d8, [sp, #0x70]
000000000019e7b4	ldp	d11, d10, [sp, #0x60]
000000000019e7b8	add	sp, sp, #0xb0
000000000019e7bc	ret
000000000019e7c0	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
000000000019e7c4	mov	x20, x0
000000000019e7c8	b	0x19e7d8
000000000019e7cc	mov	x8, x20
000000000019e7d0	mov	x20, x0
000000000019e7d4	str	x8, [x19, #0x258]
000000000019e7d8	mov	x0, sp
000000000019e7dc	bl	__ZN9SVGCanvas11PathCommandD1Ev
000000000019e7e0	b	0x19e808
000000000019e7e4	mov	x20, x0
000000000019e7e8	adrp	x8, 1253 ; 0x683000
000000000019e7ec	add	x8, x8, #0xc48
000000000019e7f0	add	x8, x8, #0x10
000000000019e7f4	str	x8, [sp]
000000000019e7f8	ldr	x0, [sp, #0x8]
000000000019e7fc	cbz	x0, 0x19e808
000000000019e800	str	x0, [sp, #0x10]
000000000019e804	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019e808	mov	x0, x20
000000000019e80c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SVGCanvas::MoveToPoint(cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN9SVGCanvas11MoveToPointERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：98 行

```asm
000000000019e9d8	sub	sp, sp, #0xb0
000000000019e9dc	stp	d11, d10, [sp, #0x60]
000000000019e9e0	stp	d9, d8, [sp, #0x70]
000000000019e9e4	stp	x22, x21, [sp, #0x80]
000000000019e9e8	stp	x20, x19, [sp, #0x90]
000000000019e9ec	stp	x29, x30, [sp, #0xa0]
000000000019e9f0	add	x29, sp, #0xa0
000000000019e9f4	mov	x20, x1
000000000019e9f8	mov	x19, x0
000000000019e9fc	adrp	x8, 1244 ; 0x67a000
000000000019ea00	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000019ea04	ldr	x8, [x8]
000000000019ea08	stur	x8, [x29, #-0x48]
000000000019ea0c	add	x1, x0, #0x2e8
000000000019ea10	mov	x21, sp
000000000019ea14	mov	x0, sp
000000000019ea18	bl	0x57487c ; symbol stub for: __ZN8ccMatrixC1ERKS_
000000000019ea1c	ldp	d8, d9, [x20]
000000000019ea20	ldr	d10, [x20, #0x10]
000000000019ea24	str	xzr, [sp, #0x50]
000000000019ea28	mov	w0, #0x20
000000000019ea2c	bl	0x5759bc ; symbol stub for: __Znwm
000000000019ea30	adrp	x8, 1260 ; 0x68a000
000000000019ea34	add	x8, x8, #0x368
000000000019ea38	str	x8, [x0]
000000000019ea3c	stp	d8, d9, [x0, #0x8]
000000000019ea40	str	d10, [x0, #0x18]
000000000019ea44	str	x0, [sp, #0x50]
000000000019ea48	str	d8, [x19, #0x268]
000000000019ea4c	str	d9, [x19, #0x270]
000000000019ea50	str	d10, [x19, #0x278]
000000000019ea54	ldr	x20, [x19, #0x258]
000000000019ea58	ldr	x8, [x19, #0x260]
000000000019ea5c	cmp	x20, x8
000000000019ea60	b.eq	0x19ea80
000000000019ea64	add	x0, x19, #0x260
000000000019ea68	mov	x2, sp
000000000019ea6c	mov	x1, x20
000000000019ea70	bl	__ZNSt3__19allocatorIN9SVGCanvas11PathCommandEE9constructB8ue170006IS2_JRKS2_EEEvPT_DpOT0_
000000000019ea74	add	x8, x20, #0x58
000000000019ea78	str	x8, [x19, #0x258]
000000000019ea7c	b	0x19ea8c
000000000019ea80	add	x0, x19, #0x250
000000000019ea84	mov	x1, sp
000000000019ea88	bl	__ZNSt3__16vectorIN9SVGCanvas11PathCommandENS_9allocatorIS2_EEE21__push_back_slow_pathIRKS2_EEvOT_
000000000019ea8c	add	x9, x21, #0x38
000000000019ea90	ldr	x0, [sp, #0x50]
000000000019ea94	cmp	x0, x9
000000000019ea98	b.eq	0x19eaa8
000000000019ea9c	cbz	x0, 0x19eabc
000000000019eaa0	mov	w8, #0x5
000000000019eaa4	b	0x19eab0
000000000019eaa8	mov	w8, #0x4
000000000019eaac	mov	x0, x9
000000000019eab0	ldr	x9, [x0]
000000000019eab4	ldr	x8, [x9, x8, lsl #3]
000000000019eab8	blr	x8
000000000019eabc	adrp	x8, 1253 ; 0x683000
000000000019eac0	add	x8, x8, #0xc48
000000000019eac4	add	x8, x8, #0x10
000000000019eac8	str	x8, [sp]
000000000019eacc	ldr	x0, [sp, #0x8]
000000000019ead0	cbz	x0, 0x19eadc
000000000019ead4	str	x0, [sp, #0x10]
000000000019ead8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019eadc	ldur	x8, [x29, #-0x48]
000000000019eae0	adrp	x9, 1244 ; 0x67a000
000000000019eae4	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000019eae8	ldr	x9, [x9]
000000000019eaec	cmp	x9, x8
000000000019eaf0	b.ne	0x19eb10
000000000019eaf4	ldp	x29, x30, [sp, #0xa0]
000000000019eaf8	ldp	x20, x19, [sp, #0x90]
000000000019eafc	ldp	x22, x21, [sp, #0x80]
000000000019eb00	ldp	d9, d8, [sp, #0x70]
000000000019eb04	ldp	d11, d10, [sp, #0x60]
000000000019eb08	add	sp, sp, #0xb0
000000000019eb0c	ret
000000000019eb10	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
000000000019eb14	mov	x20, x0
000000000019eb18	b	0x19eb28
000000000019eb1c	mov	x8, x20
000000000019eb20	mov	x20, x0
000000000019eb24	str	x8, [x19, #0x258]
000000000019eb28	mov	x0, sp
000000000019eb2c	bl	__ZN9SVGCanvas11PathCommandD1Ev
000000000019eb30	b	0x19eb58
000000000019eb34	mov	x20, x0
000000000019eb38	adrp	x8, 1253 ; 0x683000
000000000019eb3c	add	x8, x8, #0xc48
000000000019eb40	add	x8, x8, #0x10
000000000019eb44	str	x8, [sp]
000000000019eb48	ldr	x0, [sp, #0x8]
000000000019eb4c	cbz	x0, 0x19eb58
000000000019eb50	str	x0, [sp, #0x10]
000000000019eb54	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019eb58	mov	x0, x20
000000000019eb5c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SVGCanvas::AddRect(cs::RectTemplate<double> const&)`

- **符号原名**：`__ZN9SVGCanvas7AddRectERKN2cs12RectTemplateIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：94 行

```asm
000000000019e070	sub	sp, sp, #0xb0
000000000019e074	stp	x22, x21, [sp, #0x80]
000000000019e078	stp	x20, x19, [sp, #0x90]
000000000019e07c	stp	x29, x30, [sp, #0xa0]
000000000019e080	add	x29, sp, #0xa0
000000000019e084	mov	x20, x1
000000000019e088	mov	x19, x0
000000000019e08c	adrp	x8, 1244 ; 0x67a000
000000000019e090	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000019e094	ldr	x8, [x8]
000000000019e098	stur	x8, [x29, #-0x28]
000000000019e09c	add	x1, x0, #0x2e8
000000000019e0a0	add	x21, sp, #0x20
000000000019e0a4	add	x0, sp, #0x20
000000000019e0a8	bl	0x57487c ; symbol stub for: __ZN8ccMatrixC1ERKS_
000000000019e0ac	ldr	q1, [x20]
000000000019e0b0	ldr	q0, [x20, #0x10]
000000000019e0b4	stp	q0, q1, [sp]
000000000019e0b8	str	xzr, [sp, #0x70]
000000000019e0bc	mov	w0, #0x28
000000000019e0c0	bl	0x5759bc ; symbol stub for: __Znwm
000000000019e0c4	adrp	x8, 1260 ; 0x68a000
000000000019e0c8	add	x8, x8, #0x68
000000000019e0cc	str	x8, [x0]
000000000019e0d0	ldr	q0, [sp, #0x10]
000000000019e0d4	stur	q0, [x0, #0x8]
000000000019e0d8	ldr	q0, [sp]
000000000019e0dc	stur	q0, [x0, #0x18]
000000000019e0e0	str	x0, [sp, #0x70]
000000000019e0e4	ldr	x20, [x19, #0x258]
000000000019e0e8	ldr	x8, [x19, #0x260]
000000000019e0ec	cmp	x20, x8
000000000019e0f0	b.eq	0x19e110
000000000019e0f4	add	x0, x19, #0x260
000000000019e0f8	add	x2, sp, #0x20
000000000019e0fc	mov	x1, x20
000000000019e100	bl	__ZNSt3__19allocatorIN9SVGCanvas11PathCommandEE9constructB8ue170006IS2_JRKS2_EEEvPT_DpOT0_
000000000019e104	add	x8, x20, #0x58
000000000019e108	str	x8, [x19, #0x258]
000000000019e10c	b	0x19e11c
000000000019e110	add	x0, x19, #0x250
000000000019e114	add	x1, sp, #0x20
000000000019e118	bl	__ZNSt3__16vectorIN9SVGCanvas11PathCommandENS_9allocatorIS2_EEE21__push_back_slow_pathIRKS2_EEvOT_
000000000019e11c	add	x9, x21, #0x38
000000000019e120	ldr	x0, [sp, #0x70]
000000000019e124	cmp	x0, x9
000000000019e128	b.eq	0x19e138
000000000019e12c	cbz	x0, 0x19e14c
000000000019e130	mov	w8, #0x5
000000000019e134	b	0x19e140
000000000019e138	mov	w8, #0x4
000000000019e13c	mov	x0, x9
000000000019e140	ldr	x9, [x0]
000000000019e144	ldr	x8, [x9, x8, lsl #3]
000000000019e148	blr	x8
000000000019e14c	adrp	x8, 1253 ; 0x683000
000000000019e150	add	x8, x8, #0xc48
000000000019e154	add	x8, x8, #0x10
000000000019e158	str	x8, [sp, #0x20]
000000000019e15c	ldr	x0, [sp, #0x28]
000000000019e160	cbz	x0, 0x19e16c
000000000019e164	str	x0, [sp, #0x30]
000000000019e168	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019e16c	ldur	x8, [x29, #-0x28]
000000000019e170	adrp	x9, 1244 ; 0x67a000
000000000019e174	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000019e178	ldr	x9, [x9]
000000000019e17c	cmp	x9, x8
000000000019e180	b.ne	0x19e198
000000000019e184	ldp	x29, x30, [sp, #0xa0]
000000000019e188	ldp	x20, x19, [sp, #0x90]
000000000019e18c	ldp	x22, x21, [sp, #0x80]
000000000019e190	add	sp, sp, #0xb0
000000000019e194	ret
000000000019e198	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
000000000019e19c	mov	x20, x0
000000000019e1a0	b	0x19e1b0
000000000019e1a4	mov	x8, x20
000000000019e1a8	mov	x20, x0
000000000019e1ac	str	x8, [x19, #0x258]
000000000019e1b0	add	x0, sp, #0x20
000000000019e1b4	bl	__ZN9SVGCanvas11PathCommandD1Ev
000000000019e1b8	b	0x19e1e0
000000000019e1bc	mov	x20, x0
000000000019e1c0	adrp	x8, 1253 ; 0x683000
000000000019e1c4	add	x8, x8, #0xc48
000000000019e1c8	add	x8, x8, #0x10
000000000019e1cc	str	x8, [sp, #0x20]
000000000019e1d0	ldr	x0, [sp, #0x28]
000000000019e1d4	cbz	x0, 0x19e1e0
000000000019e1d8	str	x0, [sp, #0x30]
000000000019e1dc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019e1e0	mov	x0, x20
000000000019e1e4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SVGCanvas::AddEllipseInRect(cs::RectTemplate<double> const&)`

- **符号原名**：`__ZN9SVGCanvas16AddEllipseInRectERKN2cs12RectTemplateIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：94 行

```asm
000000000019e384	sub	sp, sp, #0xb0
000000000019e388	stp	x22, x21, [sp, #0x80]
000000000019e38c	stp	x20, x19, [sp, #0x90]
000000000019e390	stp	x29, x30, [sp, #0xa0]
000000000019e394	add	x29, sp, #0xa0
000000000019e398	mov	x20, x1
000000000019e39c	mov	x19, x0
000000000019e3a0	adrp	x8, 1244 ; 0x67a000
000000000019e3a4	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000019e3a8	ldr	x8, [x8]
000000000019e3ac	stur	x8, [x29, #-0x28]
000000000019e3b0	add	x1, x0, #0x2e8
000000000019e3b4	add	x21, sp, #0x20
000000000019e3b8	add	x0, sp, #0x20
000000000019e3bc	bl	0x57487c ; symbol stub for: __ZN8ccMatrixC1ERKS_
000000000019e3c0	ldr	q1, [x20]
000000000019e3c4	ldr	q0, [x20, #0x10]
000000000019e3c8	stp	q0, q1, [sp]
000000000019e3cc	str	xzr, [sp, #0x70]
000000000019e3d0	mov	w0, #0x28
000000000019e3d4	bl	0x5759bc ; symbol stub for: __Znwm
000000000019e3d8	adrp	x8, 1260 ; 0x68a000
000000000019e3dc	add	x8, x8, #0x168
000000000019e3e0	str	x8, [x0]
000000000019e3e4	ldr	q0, [sp, #0x10]
000000000019e3e8	stur	q0, [x0, #0x8]
000000000019e3ec	ldr	q0, [sp]
000000000019e3f0	stur	q0, [x0, #0x18]
000000000019e3f4	str	x0, [sp, #0x70]
000000000019e3f8	ldr	x20, [x19, #0x258]
000000000019e3fc	ldr	x8, [x19, #0x260]
000000000019e400	cmp	x20, x8
000000000019e404	b.eq	0x19e424
000000000019e408	add	x0, x19, #0x260
000000000019e40c	add	x2, sp, #0x20
000000000019e410	mov	x1, x20
000000000019e414	bl	__ZNSt3__19allocatorIN9SVGCanvas11PathCommandEE9constructB8ue170006IS2_JRKS2_EEEvPT_DpOT0_
000000000019e418	add	x8, x20, #0x58
000000000019e41c	str	x8, [x19, #0x258]
000000000019e420	b	0x19e430
000000000019e424	add	x0, x19, #0x250
000000000019e428	add	x1, sp, #0x20
000000000019e42c	bl	__ZNSt3__16vectorIN9SVGCanvas11PathCommandENS_9allocatorIS2_EEE21__push_back_slow_pathIRKS2_EEvOT_
000000000019e430	add	x9, x21, #0x38
000000000019e434	ldr	x0, [sp, #0x70]
000000000019e438	cmp	x0, x9
000000000019e43c	b.eq	0x19e44c
000000000019e440	cbz	x0, 0x19e460
000000000019e444	mov	w8, #0x5
000000000019e448	b	0x19e454
000000000019e44c	mov	w8, #0x4
000000000019e450	mov	x0, x9
000000000019e454	ldr	x9, [x0]
000000000019e458	ldr	x8, [x9, x8, lsl #3]
000000000019e45c	blr	x8
000000000019e460	adrp	x8, 1253 ; 0x683000
000000000019e464	add	x8, x8, #0xc48
000000000019e468	add	x8, x8, #0x10
000000000019e46c	str	x8, [sp, #0x20]
000000000019e470	ldr	x0, [sp, #0x28]
000000000019e474	cbz	x0, 0x19e480
000000000019e478	str	x0, [sp, #0x30]
000000000019e47c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019e480	ldur	x8, [x29, #-0x28]
000000000019e484	adrp	x9, 1244 ; 0x67a000
000000000019e488	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000019e48c	ldr	x9, [x9]
000000000019e490	cmp	x9, x8
000000000019e494	b.ne	0x19e4ac
000000000019e498	ldp	x29, x30, [sp, #0xa0]
000000000019e49c	ldp	x20, x19, [sp, #0x90]
000000000019e4a0	ldp	x22, x21, [sp, #0x80]
000000000019e4a4	add	sp, sp, #0xb0
000000000019e4a8	ret
000000000019e4ac	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
000000000019e4b0	mov	x20, x0
000000000019e4b4	b	0x19e4c4
000000000019e4b8	mov	x8, x20
000000000019e4bc	mov	x20, x0
000000000019e4c0	str	x8, [x19, #0x258]
000000000019e4c4	add	x0, sp, #0x20
000000000019e4c8	bl	__ZN9SVGCanvas11PathCommandD1Ev
000000000019e4cc	b	0x19e4f4
000000000019e4d0	mov	x20, x0
000000000019e4d4	adrp	x8, 1253 ; 0x683000
000000000019e4d8	add	x8, x8, #0xc48
000000000019e4dc	add	x8, x8, #0x10
000000000019e4e0	str	x8, [sp, #0x20]
000000000019e4e4	ldr	x0, [sp, #0x28]
000000000019e4e8	cbz	x0, 0x19e4f4
000000000019e4ec	str	x0, [sp, #0x30]
000000000019e4f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019e4f4	mov	x0, x20
000000000019e4f8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SVGCanvas::RestoreGraphicsState()`

- **符号原名**：`__ZN9SVGCanvas20RestoreGraphicsStateEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：89 行

```asm
000000000019db18	sub	sp, sp, #0xe0
000000000019db1c	stp	x22, x21, [sp, #0xb0]
000000000019db20	stp	x20, x19, [sp, #0xc0]
000000000019db24	stp	x29, x30, [sp, #0xd0]
000000000019db28	add	x29, sp, #0xd0
000000000019db2c	mov	x19, x0
000000000019db30	ldr	x8, [x0, #0x338]
000000000019db34	ldr	x9, [x0, #0x350]
000000000019db38	mov	x10, #-0x5555555555555556
000000000019db3c	movk	x10, #0xaaab
000000000019db40	umulh	x10, x9, x10
000000000019db44	lsr	x10, x10, #4
000000000019db48	ldr	x8, [x8, x10, lsl #3]
000000000019db4c	mov	w11, #0x18
000000000019db50	msub	x9, x10, x11, x9
000000000019db54	mov	w10, #0xa8
000000000019db58	madd	x22, x9, x10, x8
000000000019db5c	ldr	x8, [x22, #0x10]
000000000019db60	ldr	q0, [x22]
000000000019db64	mov	x21, sp
000000000019db68	str	q0, [sp]
000000000019db6c	str	x8, [sp, #0x10]
000000000019db70	add	x0, x21, #0x18
000000000019db74	add	x1, x22, #0x18
000000000019db78	bl	__ZN7CDColorC1ERKS_
000000000019db7c	add	x0, x21, #0x28
000000000019db80	add	x1, x22, #0x28
000000000019db84	bl	__ZN7CDColorC1ERKS_
000000000019db88	ldur	q0, [x22, #0x38]
000000000019db8c	ldr	x8, [x22, #0x48]
000000000019db90	str	x8, [sp, #0x48]
000000000019db94	stur	q0, [sp, #0x38]
000000000019db98	add	x0, x21, #0x50
000000000019db9c	add	x1, x22, #0x50
000000000019dba0	bl	__ZN7CDColorC1ERKS_
000000000019dba4	add	x20, x21, #0x60
000000000019dba8	add	x1, x22, #0x60
000000000019dbac	mov	x0, x20
000000000019dbb0	bl	0x57487c ; symbol stub for: __ZN8ccMatrixC1ERKS_
000000000019dbb4	ldrb	w8, [x22, #0x98]
000000000019dbb8	strb	w8, [sp, #0x98]
000000000019dbbc	ldur	x8, [x22, #0x9c]
000000000019dbc0	stur	x8, [x21, #0x9c]
000000000019dbc4	ldr	w9, [x19, #0x324]
000000000019dbc8	cmp	w9, w8
000000000019dbcc	b.eq	0x19dbd8
000000000019dbd0	mov	x0, x19
000000000019dbd4	bl	__ZN9SVGCanvas19CloseClipPathGroupsEv
000000000019dbd8	add	x0, x19, #0x330
000000000019dbdc	bl	__ZNSt3__15dequeIN9SVGCanvas8SVGStateENS_9allocatorIS2_EEE9pop_frontEv
000000000019dbe0	add	x8, x19, #0x288
000000000019dbe4	ldp	q0, q1, [sp, #0x20]
000000000019dbe8	stp	q0, q1, [x8, #0x20]
000000000019dbec	ldp	q0, q1, [sp, #0x40]
000000000019dbf0	stp	q0, q1, [x8, #0x40]
000000000019dbf4	ldp	q0, q1, [sp]
000000000019dbf8	add	x0, x19, #0x2e8
000000000019dbfc	stp	q0, q1, [x8]
000000000019dc00	mov	x1, x20
000000000019dc04	bl	0x574894 ; symbol stub for: __ZN8ccMatrixaSERKS_
000000000019dc08	add	x8, x19, #0x324
000000000019dc0c	ldrb	w9, [sp, #0x98]
000000000019dc10	strb	w9, [x19, #0x320]
000000000019dc14	ldur	x9, [x21, #0x9c]
000000000019dc18	str	x9, [x8]
000000000019dc1c	adrp	x8, 1254 ; 0x683000
000000000019dc20	add	x8, x8, #0xc48
000000000019dc24	add	x8, x8, #0x10
000000000019dc28	str	x8, [sp, #0x60]
000000000019dc2c	ldr	x0, [sp, #0x68]
000000000019dc30	cbz	x0, 0x19dc3c
000000000019dc34	str	x0, [sp, #0x70]
000000000019dc38	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019dc3c	ldp	x29, x30, [sp, #0xd0]
000000000019dc40	ldp	x20, x19, [sp, #0xc0]
000000000019dc44	ldp	x22, x21, [sp, #0xb0]
000000000019dc48	add	sp, sp, #0xe0
000000000019dc4c	ret
000000000019dc50	mov	x19, x0
000000000019dc54	adrp	x8, 1254 ; 0x683000
000000000019dc58	add	x8, x8, #0xc48
000000000019dc5c	add	x8, x8, #0x10
000000000019dc60	str	x8, [sp, #0x60]
000000000019dc64	ldr	x0, [sp, #0x68]
000000000019dc68	cbz	x0, 0x19dc74
000000000019dc6c	str	x0, [sp, #0x70]
000000000019dc70	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019dc74	mov	x0, x19
000000000019dc78	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SVGCanvas::~SVGCanvas()`

- **符号原名**：`__ZN9SVGCanvasD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：77 行

```asm
00000000001a299c	sub	sp, sp, #0x60
00000000001a29a0	stp	x26, x25, [sp, #0x10]
00000000001a29a4	stp	x24, x23, [sp, #0x20]
00000000001a29a8	stp	x22, x21, [sp, #0x30]
00000000001a29ac	stp	x20, x19, [sp, #0x40]
00000000001a29b0	stp	x29, x30, [sp, #0x50]
00000000001a29b4	add	x29, sp, #0x50
00000000001a29b8	mov	x19, x0
00000000001a29bc	adrp	x8, 1255 ; 0x689000
00000000001a29c0	add	x8, x8, #0xe60
00000000001a29c4	str	x8, [x0]
00000000001a29c8	add	x0, x0, #0x330
00000000001a29cc	bl	__ZNSt3__15dequeIN9SVGCanvas8SVGStateENS_9allocatorIS2_EEED2B8ue170006Ev
00000000001a29d0	adrp	x8, 1249 ; 0x683000
00000000001a29d4	add	x8, x8, #0xc48
00000000001a29d8	add	x8, x8, #0x10
00000000001a29dc	str	x8, [x19, #0x2e8]
00000000001a29e0	ldr	x0, [x19, #0x2f0]
00000000001a29e4	cbz	x0, 0x1a29f0
00000000001a29e8	str	x0, [x19, #0x2f8]
00000000001a29ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a29f0	add	x8, x19, #0x250
00000000001a29f4	str	x8, [sp, #0x8]
00000000001a29f8	add	x0, sp, #0x8
00000000001a29fc	bl	__ZNSt3__16vectorIN9SVGCanvas11PathCommandENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
00000000001a2a00	add	x21, x19, #0x138
00000000001a2a04	adrp	x26, 1240 ; 0x67a000
00000000001a2a08	ldr	x26, [x26, #0x9e0] ; literal pool symbol address: __ZTTNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000001a2a0c	ldr	x22, [x26]
00000000001a2a10	str	x22, [x19, #0x138]
00000000001a2a14	ldur	x8, [x22, #-0x18]
00000000001a2a18	ldp	x24, x23, [x26, #0x40]
00000000001a2a1c	str	x24, [x21, x8]
00000000001a2a20	add	x20, x19, #0x150
00000000001a2a24	adrp	x8, 1240 ; 0x67a000
00000000001a2a28	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000001a2a2c	add	x25, x8, #0x10
00000000001a2a30	stp	x23, x25, [x19, #0x148]
00000000001a2a34	ldrsb	w8, [x19, #0x1a7]
00000000001a2a38	tbz	w8, #0x1f, 0x1a2a44
00000000001a2a3c	ldr	x0, [x19, #0x190]
00000000001a2a40	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a2a44	mov	x0, x20
00000000001a2a48	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000001a2a4c	add	x20, x26, #0x8
00000000001a2a50	mov	x0, x21
00000000001a2a54	mov	x1, x20
00000000001a2a58	bl	0x575710 ; symbol stub for: __ZNSt3__114basic_iostreamIcNS_11char_traitsIcEEED2Ev
00000000001a2a5c	add	x0, x19, #0x1b8
00000000001a2a60	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000001a2a64	mov	x21, x19
00000000001a2a68	str	x22, [x21, #0x20]!
00000000001a2a6c	ldur	x8, [x22, #-0x18]
00000000001a2a70	str	x24, [x21, x8]
00000000001a2a74	mov	x22, x19
00000000001a2a78	str	x25, [x22, #0x38]!
00000000001a2a7c	stur	x23, [x22, #-0x8]
00000000001a2a80	ldrsb	w8, [x22, #0x57]
00000000001a2a84	tbz	w8, #0x1f, 0x1a2a90
00000000001a2a88	ldr	x0, [x19, #0x78]
00000000001a2a8c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a2a90	mov	x0, x22
00000000001a2a94	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000001a2a98	mov	x0, x21
00000000001a2a9c	mov	x1, x20
00000000001a2aa0	bl	0x575710 ; symbol stub for: __ZNSt3__114basic_iostreamIcNS_11char_traitsIcEEED2Ev
00000000001a2aa4	add	x0, x19, #0xa0
00000000001a2aa8	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000001a2aac	mov	x0, x19
00000000001a2ab0	bl	__ZN13DrawingCanvasD2Ev
00000000001a2ab4	ldp	x29, x30, [sp, #0x50]
00000000001a2ab8	ldp	x20, x19, [sp, #0x40]
00000000001a2abc	ldp	x22, x21, [sp, #0x30]
00000000001a2ac0	ldp	x24, x23, [sp, #0x20]
00000000001a2ac4	ldp	x26, x25, [sp, #0x10]
00000000001a2ac8	add	sp, sp, #0x60
00000000001a2acc	ret
```

### `SVGCanvas::ClosePath()`

- **符号原名**：`__ZN9SVGCanvas9ClosePathEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：72 行

```asm
000000000019dee0	sub	sp, sp, #0x90
000000000019dee4	stp	x22, x21, [sp, #0x60]
000000000019dee8	stp	x20, x19, [sp, #0x70]
000000000019deec	stp	x29, x30, [sp, #0x80]
000000000019def0	add	x29, sp, #0x80
000000000019def4	mov	x19, x0
000000000019def8	adrp	x8, 1245 ; 0x67a000
000000000019defc	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000019df00	ldr	x8, [x8]
000000000019df04	stur	x8, [x29, #-0x28]
000000000019df08	add	x1, x0, #0x2e8
000000000019df0c	mov	x20, sp
000000000019df10	mov	x0, sp
000000000019df14	bl	0x57487c ; symbol stub for: __ZN8ccMatrixC1ERKS_
000000000019df18	adrp	x8, 1260 ; 0x689000
000000000019df1c	add	x8, x8, #0xfd8
000000000019df20	add	x21, x20, #0x38
000000000019df24	str	x8, [sp, #0x38]
000000000019df28	str	x21, [sp, #0x50]
000000000019df2c	ldr	x20, [x19, #0x258]
000000000019df30	ldr	x8, [x19, #0x260]
000000000019df34	cmp	x20, x8
000000000019df38	b.eq	0x19df58
000000000019df3c	add	x0, x19, #0x260
000000000019df40	mov	x2, sp
000000000019df44	mov	x1, x20
000000000019df48	bl	__ZNSt3__19allocatorIN9SVGCanvas11PathCommandEE9constructB8ue170006IS2_JRKS2_EEEvPT_DpOT0_
000000000019df4c	add	x8, x20, #0x58
000000000019df50	str	x8, [x19, #0x258]
000000000019df54	b	0x19df64
000000000019df58	add	x0, x19, #0x250
000000000019df5c	mov	x1, sp
000000000019df60	bl	__ZNSt3__16vectorIN9SVGCanvas11PathCommandENS_9allocatorIS2_EEE21__push_back_slow_pathIRKS2_EEvOT_
000000000019df64	ldr	x0, [sp, #0x50]
000000000019df68	cmp	x0, x21
000000000019df6c	b.eq	0x19df7c
000000000019df70	cbz	x0, 0x19df90
000000000019df74	mov	w8, #0x5
000000000019df78	b	0x19df84
000000000019df7c	mov	w8, #0x4
000000000019df80	mov	x0, x21
000000000019df84	ldr	x9, [x0]
000000000019df88	ldr	x8, [x9, x8, lsl #3]
000000000019df8c	blr	x8
000000000019df90	adrp	x8, 1254 ; 0x683000
000000000019df94	add	x8, x8, #0xc48
000000000019df98	add	x8, x8, #0x10
000000000019df9c	str	x8, [sp]
000000000019dfa0	ldr	x0, [sp, #0x8]
000000000019dfa4	cbz	x0, 0x19dfb0
000000000019dfa8	str	x0, [sp, #0x10]
000000000019dfac	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019dfb0	ldur	x8, [x29, #-0x28]
000000000019dfb4	adrp	x9, 1245 ; 0x67a000
000000000019dfb8	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000019dfbc	ldr	x9, [x9]
000000000019dfc0	cmp	x9, x8
000000000019dfc4	b.ne	0x19dfdc
000000000019dfc8	ldp	x29, x30, [sp, #0x80]
000000000019dfcc	ldp	x20, x19, [sp, #0x70]
000000000019dfd0	ldp	x22, x21, [sp, #0x60]
000000000019dfd4	add	sp, sp, #0x90
000000000019dfd8	ret
000000000019dfdc	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
000000000019dfe0	mov	x21, x0
000000000019dfe4	b	0x19dff0
000000000019dfe8	mov	x21, x0
000000000019dfec	str	x20, [x19, #0x258]
000000000019dff0	mov	x0, sp
000000000019dff4	bl	__ZN9SVGCanvas11PathCommandD1Ev
000000000019dff8	mov	x0, x21
000000000019dffc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SVGCanvas::CloseClipPathGroups()`

- **符号原名**：`__ZN9SVGCanvas19CloseClipPathGroupsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：60 行

```asm
000000000019dc7c	sub	sp, sp, #0x70
000000000019dc80	stp	x24, x23, [sp, #0x30]
000000000019dc84	stp	x22, x21, [sp, #0x40]
000000000019dc88	stp	x20, x19, [sp, #0x50]
000000000019dc8c	stp	x29, x30, [sp, #0x60]
000000000019dc90	add	x29, sp, #0x60
000000000019dc94	mov	x19, x0
000000000019dc98	ldr	w8, [x0, #0x284]
000000000019dc9c	cbz	w8, 0x19dd1c
000000000019dca0	mov	w22, #0x0
000000000019dca4	add	x20, x19, #0x30
000000000019dca8	add	x23, sp, #0x18
000000000019dcac	adrp	x21, 1151 ; 0x61c000
000000000019dcb0	add	x21, x21, #0x57d ; literal pool for: "g"
000000000019dcb4	mov	x0, sp
000000000019dcb8	mov	x1, x21
000000000019dcbc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019dcc0	add	x8, sp, #0x18
000000000019dcc4	mov	x0, sp
000000000019dcc8	bl	__ZN3SVG10EndElementERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000019dccc	ldrb	w8, [sp, #0x2f]
000000000019dcd0	sxtb	w9, w8
000000000019dcd4	ldp	x10, x11, [sp, #0x18]
000000000019dcd8	cmp	w9, #0x0
000000000019dcdc	csel	x1, x10, x23, lt
000000000019dce0	csel	x2, x11, x8, lt
000000000019dce4	mov	x0, x20
000000000019dce8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000019dcec	ldrsb	w8, [sp, #0x2f]
000000000019dcf0	tbz	w8, #0x1f, 0x19dcfc
000000000019dcf4	ldr	x0, [sp, #0x18]
000000000019dcf8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019dcfc	ldrsb	w8, [sp, #0x17]
000000000019dd00	tbz	w8, #0x1f, 0x19dd0c
000000000019dd04	ldr	x0, [sp]
000000000019dd08	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019dd0c	add	w22, w22, #0x1
000000000019dd10	ldr	w8, [x19, #0x284]
000000000019dd14	cmp	w22, w8
000000000019dd18	b.lo	0x19dcb4
000000000019dd1c	str	wzr, [x19, #0x284]
000000000019dd20	ldp	x29, x30, [sp, #0x60]
000000000019dd24	ldp	x20, x19, [sp, #0x50]
000000000019dd28	ldp	x22, x21, [sp, #0x40]
000000000019dd2c	ldp	x24, x23, [sp, #0x30]
000000000019dd30	add	sp, sp, #0x70
000000000019dd34	ret
000000000019dd38	mov	x19, x0
000000000019dd3c	ldrsb	w8, [sp, #0x2f]
000000000019dd40	tbz	w8, #0x1f, 0x19dd54
000000000019dd44	ldr	x0, [sp, #0x18]
000000000019dd48	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019dd4c	b	0x19dd54
000000000019dd50	mov	x19, x0
000000000019dd54	ldrsb	w8, [sp, #0x17]
000000000019dd58	tbz	w8, #0x1f, 0x19dd64
000000000019dd5c	ldr	x0, [sp]
000000000019dd60	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019dd64	mov	x0, x19
000000000019dd68	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SVGCanvas::ConcatTransform(double, double, double, double, double, double)`

- **符号原名**：`__ZN9SVGCanvas15ConcatTransformEdddddd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：60 行

```asm
00000000001a03ec	sub	sp, sp, #0x90
00000000001a03f0	stp	d13, d12, [sp, #0x40]
00000000001a03f4	stp	d11, d10, [sp, #0x50]
00000000001a03f8	stp	d9, d8, [sp, #0x60]
00000000001a03fc	stp	x20, x19, [sp, #0x70]
00000000001a0400	stp	x29, x30, [sp, #0x80]
00000000001a0404	add	x29, sp, #0x80
00000000001a0408	fmov	d8, d5
00000000001a040c	fmov	d9, d4
00000000001a0410	fmov	d10, d3
00000000001a0414	fmov	d11, d2
00000000001a0418	fmov	d12, d1
00000000001a041c	fmov	d13, d0
00000000001a0420	mov	x19, x0
00000000001a0424	add	x0, sp, #0x8
00000000001a0428	mov	w1, #0x3
00000000001a042c	mov	w2, #0x3
00000000001a0430	bl	0x574888 ; symbol stub for: __ZN8ccMatrixC1Eii
00000000001a0434	ldr	x8, [sp, #0x10]
00000000001a0438	stp	d13, d12, [x8]
00000000001a043c	ldrsw	x9, [sp, #0x2c]
00000000001a0440	str	d11, [x8, x9, lsl #3]
00000000001a0444	add	w10, w9, #0x1
00000000001a0448	str	d10, [x8, w10, sxtw #3]
00000000001a044c	str	d9, [x8, #0x10]
00000000001a0450	add	w10, w9, #0x2
00000000001a0454	str	d8, [x8, w10, sxtw #3]
00000000001a0458	lsl	w9, w9, #1
00000000001a045c	add	w9, w9, #0x2
00000000001a0460	mov	x10, #0x3ff0000000000000
00000000001a0464	str	x10, [x8, w9, sxtw #3]
00000000001a0468	add	x0, x19, #0x2e8
00000000001a046c	add	x1, sp, #0x8
00000000001a0470	bl	0x5748a0 ; symbol stub for: __ZN8ccMatrixmLERKS_
00000000001a0474	adrp	x8, 1251 ; 0x683000
00000000001a0478	add	x8, x8, #0xc48
00000000001a047c	add	x8, x8, #0x10
00000000001a0480	str	x8, [sp, #0x8]
00000000001a0484	ldr	x0, [sp, #0x10]
00000000001a0488	cbz	x0, 0x1a0494
00000000001a048c	str	x0, [sp, #0x18]
00000000001a0490	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a0494	ldp	x29, x30, [sp, #0x80]
00000000001a0498	ldp	x20, x19, [sp, #0x70]
00000000001a049c	ldp	d9, d8, [sp, #0x60]
00000000001a04a0	ldp	d11, d10, [sp, #0x50]
00000000001a04a4	ldp	d13, d12, [sp, #0x40]
00000000001a04a8	add	sp, sp, #0x90
00000000001a04ac	ret
00000000001a04b0	mov	x19, x0
00000000001a04b4	adrp	x8, 1251 ; 0x683000
00000000001a04b8	add	x8, x8, #0xc48
00000000001a04bc	add	x8, x8, #0x10
00000000001a04c0	str	x8, [sp, #0x8]
00000000001a04c4	ldr	x0, [sp, #0x10]
00000000001a04c8	cbz	x0, 0x1a04d4
00000000001a04cc	str	x0, [sp, #0x18]
00000000001a04d0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a04d4	mov	x0, x19
00000000001a04d8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SVGCanvas::SVGCanvas()`

- **符号原名**：`__ZN9SVGCanvasC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：58 行

```asm
000000000019c250	sub	sp, sp, #0x40
000000000019c254	stp	x22, x21, [sp, #0x10]
000000000019c258	stp	x20, x19, [sp, #0x20]
000000000019c25c	stp	x29, x30, [sp, #0x30]
000000000019c260	add	x29, sp, #0x30
000000000019c264	mov	x19, x0
000000000019c268	bl	__ZN13DrawingCanvasC2Ev
000000000019c26c	adrp	x8, 1261 ; 0x689000
000000000019c270	add	x8, x8, #0xe60
000000000019c274	stp	x8, xzr, [x0], #0x10
000000000019c278	fmov	d0, #1.00000000
000000000019c27c	fmov	d1, #1.00000000
000000000019c280	fmov	d2, #1.00000000
000000000019c284	movi	d3, #0000000000000000
000000000019c288	bl	__ZN7CDColorC1Edddd
000000000019c28c	add	x20, x19, #0x20
000000000019c290	mov	x0, x20
000000000019c294	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
000000000019c298	add	x21, x19, #0x138
000000000019c29c	mov	x0, x21
000000000019c2a0	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
000000000019c2a4	add	x22, x19, #0x250
000000000019c2a8	movi.2d	v0, #0000000000000000
000000000019c2ac	stp	q0, q0, [x19, #0x260]
000000000019c2b0	str	q0, [x19, #0x250]
000000000019c2b4	adrp	x8, 1005 ; 0x589000
000000000019c2b8	ldr	d0, [x8, #0x540]
000000000019c2bc	str	d0, [x19, #0x280]
000000000019c2c0	add	x0, x19, #0x288
000000000019c2c4	bl	__ZN13DrawingCanvas5StateC2Ev
000000000019c2c8	str	wzr, [x19, #0x328]
000000000019c2cc	str	wzr, [x19, #0x324]
000000000019c2d0	movi.2d	v0, #0000000000000000
000000000019c2d4	stp	q0, q0, [x19, #0x330]
000000000019c2d8	str	q0, [x19, #0x350]
000000000019c2dc	mov	x0, x19
000000000019c2e0	ldp	x29, x30, [sp, #0x30]
000000000019c2e4	ldp	x20, x19, [sp, #0x20]
000000000019c2e8	ldp	x22, x21, [sp, #0x10]
000000000019c2ec	add	sp, sp, #0x40
000000000019c2f0	ret
000000000019c2f4	mov	x8, x22
000000000019c2f8	mov	x22, x0
000000000019c2fc	str	x8, [sp, #0x8]
000000000019c300	add	x0, sp, #0x8
000000000019c304	bl	__ZNSt3__16vectorIN9SVGCanvas11PathCommandENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
000000000019c308	mov	x0, x21
000000000019c30c	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
000000000019c310	b	0x19c318
000000000019c314	mov	x22, x0
000000000019c318	mov	x0, x20
000000000019c31c	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
000000000019c320	b	0x19c328
000000000019c324	mov	x22, x0
000000000019c328	mov	x0, x19
000000000019c32c	bl	__ZN13DrawingCanvasD2Ev
000000000019c330	mov	x0, x22
000000000019c334	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SVGCanvas::Clear()`

- **符号原名**：`__ZN9SVGCanvas5ClearEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
000000000019de18	sub	sp, sp, #0x40
000000000019de1c	stp	x20, x19, [sp, #0x20]
000000000019de20	stp	x29, x30, [sp, #0x30]
000000000019de24	add	x29, sp, #0x30
000000000019de28	mov	x19, x0
000000000019de2c	adrp	x1, 1143 ; 0x614000
000000000019de30	add	x1, x1, #0xcff ; literal pool for: ""
000000000019de34	add	x0, sp, #0x8
000000000019de38	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019de3c	add	x0, x19, #0x78
000000000019de40	add	x1, sp, #0x8
000000000019de44	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000019de48	add	x0, x19, #0x38
000000000019de4c	bl	__ZNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE15__init_buf_ptrsB8ue170006Ev
000000000019de50	ldrsb	w8, [sp, #0x1f]
000000000019de54	tbz	w8, #0x1f, 0x19de60
000000000019de58	ldr	x0, [sp, #0x8]
000000000019de5c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019de60	ldp	x29, x30, [sp, #0x30]
000000000019de64	ldp	x20, x19, [sp, #0x20]
000000000019de68	add	sp, sp, #0x40
000000000019de6c	ret
000000000019de70	mov	x19, x0
000000000019de74	ldrsb	w8, [sp, #0x1f]
000000000019de78	tbz	w8, #0x1f, 0x19de84
000000000019de7c	ldr	x0, [sp, #0x8]
000000000019de80	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019de84	mov	x0, x19
000000000019de88	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SVGCanvas::PathCommand::~PathCommand()`

- **符号原名**：`__ZN9SVGCanvas11PathCommandD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
000000000019e000	stp	x20, x19, [sp, #-0x20]!
000000000019e004	stp	x29, x30, [sp, #0x10]
000000000019e008	add	x29, sp, #0x10
000000000019e00c	mov	x19, x0
000000000019e010	add	x9, x0, #0x38
000000000019e014	ldr	x0, [x0, #0x50]
000000000019e018	cmp	x0, x9
000000000019e01c	b.eq	0x19e02c
000000000019e020	cbz	x0, 0x19e040
000000000019e024	mov	w8, #0x5
000000000019e028	b	0x19e034
000000000019e02c	mov	w8, #0x4
000000000019e030	mov	x0, x9
000000000019e034	ldr	x9, [x0]
000000000019e038	ldr	x8, [x9, x8, lsl #3]
000000000019e03c	blr	x8
000000000019e040	adrp	x8, 1253 ; 0x683000
000000000019e044	add	x8, x8, #0xc48
000000000019e048	add	x8, x8, #0x10
000000000019e04c	str	x8, [x19]
000000000019e050	ldr	x0, [x19, #0x8]
000000000019e054	cbz	x0, 0x19e060
000000000019e058	str	x0, [x19, #0x10]
000000000019e05c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019e060	mov	x0, x19
000000000019e064	ldp	x29, x30, [sp, #0x10]
000000000019e068	ldp	x20, x19, [sp], #0x20
000000000019e06c	ret
```

### `SVGCanvas::Clip()`

- **符号原名**：`__ZN9SVGCanvas4ClipEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
000000000019fbd0	sub	sp, sp, #0x40
000000000019fbd4	stp	x20, x19, [sp, #0x20]
000000000019fbd8	stp	x29, x30, [sp, #0x30]
000000000019fbdc	add	x29, sp, #0x30
000000000019fbe0	mov	x19, x0
000000000019fbe4	adrp	x1, 1149 ; 0x61c000
000000000019fbe8	add	x1, x1, #0x4e1 ; literal pool for: "nonzero"
000000000019fbec	add	x0, sp, #0x8
000000000019fbf0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019fbf4	add	x1, sp, #0x8
000000000019fbf8	mov	x0, x19
000000000019fbfc	bl	__ZN9SVGCanvas4ClipERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000019fc00	ldrsb	w8, [sp, #0x1f]
000000000019fc04	tbz	w8, #0x1f, 0x19fc10
000000000019fc08	ldr	x0, [sp, #0x8]
000000000019fc0c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019fc10	ldp	x29, x30, [sp, #0x30]
000000000019fc14	ldp	x20, x19, [sp, #0x20]
000000000019fc18	add	sp, sp, #0x40
000000000019fc1c	ret
000000000019fc20	mov	x19, x0
000000000019fc24	ldrsb	w8, [sp, #0x1f]
000000000019fc28	tbz	w8, #0x1f, 0x19fc34
000000000019fc2c	ldr	x0, [sp, #0x8]
000000000019fc30	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019fc34	mov	x0, x19
000000000019fc38	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SVGCanvas::EvenOddClip()`

- **符号原名**：`__ZN9SVGCanvas11EvenOddClipEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
00000000001a035c	sub	sp, sp, #0x40
00000000001a0360	stp	x20, x19, [sp, #0x20]
00000000001a0364	stp	x29, x30, [sp, #0x30]
00000000001a0368	add	x29, sp, #0x30
00000000001a036c	mov	x19, x0
00000000001a0370	adrp	x1, 1148 ; 0x61c000
00000000001a0374	add	x1, x1, #0x4e9 ; literal pool for: "evenodd"
00000000001a0378	add	x0, sp, #0x8
00000000001a037c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001a0380	add	x1, sp, #0x8
00000000001a0384	mov	x0, x19
00000000001a0388	bl	__ZN9SVGCanvas4ClipERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001a038c	ldrsb	w8, [sp, #0x1f]
00000000001a0390	tbz	w8, #0x1f, 0x1a039c
00000000001a0394	ldr	x0, [sp, #0x8]
00000000001a0398	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a039c	ldp	x29, x30, [sp, #0x30]
00000000001a03a0	ldp	x20, x19, [sp, #0x20]
00000000001a03a4	add	sp, sp, #0x40
00000000001a03a8	ret
00000000001a03ac	mov	x19, x0
00000000001a03b0	ldrsb	w8, [sp, #0x1f]
00000000001a03b4	tbz	w8, #0x1f, 0x1a03c0
00000000001a03b8	ldr	x0, [sp, #0x8]
00000000001a03bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a03c0	mov	x0, x19
00000000001a03c4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SVGCanvas::BeginPath()`

- **符号原名**：`__ZN9SVGCanvas9BeginPathEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
000000000019de8c	stp	x22, x21, [sp, #-0x30]!
000000000019de90	stp	x20, x19, [sp, #0x10]
000000000019de94	stp	x29, x30, [sp, #0x20]
000000000019de98	add	x29, sp, #0x20
000000000019de9c	mov	x19, x0
000000000019dea0	ldr	x20, [x0, #0x258]
000000000019dea4	ldr	x22, [x0, #0x250]
000000000019dea8	cmp	x20, x22
000000000019deac	b.eq	0x19decc
000000000019deb0	add	x21, x19, #0x260
000000000019deb4	sub	x20, x20, #0x58
000000000019deb8	mov	x0, x21
000000000019debc	mov	x1, x20
000000000019dec0	bl	__ZNSt3__19allocatorIN9SVGCanvas11PathCommandEE7destroyB8ue170006EPS2_
000000000019dec4	cmp	x20, x22
000000000019dec8	b.ne	0x19deb4
000000000019decc	str	x22, [x19, #0x258]
000000000019ded0	ldp	x29, x30, [sp, #0x20]
000000000019ded4	ldp	x20, x19, [sp, #0x10]
000000000019ded8	ldp	x22, x21, [sp], #0x30
000000000019dedc	ret
```

### `SVGCanvas::SVGState::SVGState()`

- **符号原名**：`__ZN9SVGCanvas8SVGStateC1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
000000000019c338	stp	x29, x30, [sp, #-0x10]!
000000000019c33c	mov	x29, sp
000000000019c340	bl	__ZN13DrawingCanvas5StateC2Ev
000000000019c344	stp	wzr, wzr, [x0, #0x9c]
000000000019c348	ldp	x29, x30, [sp], #0x10
000000000019c34c	ret
```

### `SVGCanvas::SetFont(Font const&)`

- **符号原名**：`__ZN9SVGCanvas7SetFontERK4Font`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
000000000019de00	add	x8, x0, #0x288
000000000019de04	ldr	q0, [x1]
000000000019de08	ldrb	w9, [x1, #0x10]
000000000019de0c	strb	w9, [x0, #0x298]
000000000019de10	str	q0, [x8]
000000000019de14	ret
```

### `SVGCanvas::SVGState::SVGState()`

- **符号原名**：`__ZN9SVGCanvas8SVGStateC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
00000000001a296c	stp	x29, x30, [sp, #-0x10]!
00000000001a2970	mov	x29, sp
00000000001a2974	bl	__ZN13DrawingCanvas5StateC2Ev
00000000001a2978	stp	wzr, wzr, [x0, #0x9c]
00000000001a297c	ldp	x29, x30, [sp], #0x10
00000000001a2980	ret
```

### `SVGCanvas::~SVGCanvas()`

- **符号原名**：`__ZN9SVGCanvasD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000001a2988	stp	x29, x30, [sp, #-0x10]!
00000000001a298c	mov	x29, sp
00000000001a2990	bl	__ZN9SVGCanvasD2Ev
00000000001a2994	ldp	x29, x30, [sp], #0x10
00000000001a2998	b	0x5759a4 ; symbol stub for: __ZdlPv
```

