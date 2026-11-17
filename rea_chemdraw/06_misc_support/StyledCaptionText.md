# 类反汇编规范：`StyledCaptionText`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：27

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `StyledCaptionText::~StyledCaptionText()` | 16 | Medium |
| `StyledCaptionText::StyledCaptionText()` | 4 | Trivial/Inline |
| `StyledCaptionText::StyledCaptionText()` | 4 | Trivial/Inline |
| `StyledCaptionText::StyledCaptionText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 64 | Complex |
| `StyledCaptionText::StyledCaptionText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `StyledCaptionText::StyledCaptionText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CaptionStyleElement const&)` | 39 | Complex |
| `StyledCaptionText::StyledCaptionText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CaptionStyleElement const&)` | 1 | Trivial/Inline |
| `StyledCaptionText::StyledCaptionText(StyledString<char> const&)` | 37 | Complex |
| `StyledCaptionText::SetCaptionStyles(std::__1::vector<CaptionStyleElement, std::__1::allocator<CaptionStyleElement>> const&)` | 19 | Medium |
| `StyledCaptionText::StyledCaptionText(StyledString<char> const&)` | 1 | Trivial/Inline |
| `StyledCaptionText::SetCaptionText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::vector<CaptionStyleElement, std::__1::allocator<CaptionStyleElement>> const&)` | 20 | Medium |
| `StyledCaptionText::SetScrapText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::vector<ScrapTextStyle, std::__1::allocator<ScrapTextStyle>> const&)` | 72 | Complex |
| `StyledCaptionText::GetText() const` | 10 | Medium |
| `StyledCaptionText::GetLength() const` | 6 | Medium |
| `StyledCaptionText::GetCaptionStyles() const` | 10 | Medium |
| `StyledCaptionText::GetNumberOfCaptionStyles() const` | 7 | Medium |
| `StyledCaptionText::GetSubString(Range const&) const` | 154 | Complex |
| `StyledCaptionText::GetCaptionStyleForTextLocation(unsigned long) const` | 20 | Medium |
| `StyledCaptionText::ApplyCaptionStyle(CaptionStyleElement const&, Range const&)` | 149 | Complex |
| `StyledCaptionText::RangeForCaptionStyleAt(std::__1::__wrap_iter<CaptionStyleElement const*> const&) const` | 41 | Complex |
| `StyledCaptionText::InsertCaptionStyle(std::__1::__wrap_iter<CaptionStyleElement*>, CaptionStyleElement const&, Range const&)` | 84 | Complex |
| `StyledCaptionText::MergeCaptionStyle(CaptionStyleElement const&)` | 44 | Complex |
| `StyledCaptionText::EnumerateCaptionStylesForTextRange(Range const&, boost::function<void (CaptionStyleElement, Range const&, Range const&)> const&) const` | 95 | Complex |
| `StyledCaptionText::operator+=(StyledCaptionText const&)` | 119 | Complex |
| `StyledCaptionText::ProcessHTMLTextString()` | 116 | Complex |
| `StyledCaptionText::StyledCaptionText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CaptionStyleElement const&) (.cold.1)` | 4 | Trivial/Inline |
| `StyledCaptionText::StyledCaptionText(StyledString<char> const&) (.cold.1)` | 4 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `StyledCaptionText::GetSubString(Range const&) const`

- **符号原名**：`__ZNK17StyledCaptionText12GetSubStringERK5Range`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：154 行

```asm
00000000003c5710	sub	sp, sp, #0xa0
00000000003c5714	stp	x24, x23, [sp, #0x60]
00000000003c5718	stp	x22, x21, [sp, #0x70]
00000000003c571c	stp	x20, x19, [sp, #0x80]
00000000003c5720	stp	x29, x30, [sp, #0x90]
00000000003c5724	add	x29, sp, #0x90
00000000003c5728	mov	x20, x0
00000000003c572c	mov	x19, x8
00000000003c5730	ldr	q0, [x1]
00000000003c5734	str	q0, [sp, #0x40]
00000000003c5738	ldr	x8, [sp, #0x40]
00000000003c573c	ldrsb	w9, [x0, #0x17]
00000000003c5740	tbnz	w9, #0x1f, 0x3c574c
00000000003c5744	and	x2, x9, #0xff
00000000003c5748	b	0x3c5750
00000000003c574c	ldr	x2, [x20, #0x8]
00000000003c5750	cmp	x8, x2
00000000003c5754	b.hs	0x3c5778
00000000003c5758	stp	xzr, x2, [sp]
00000000003c575c	add	x0, sp, #0x40
00000000003c5760	mov	x1, sp
00000000003c5764	bl	__ZNK5Range12IntersectionERKS_
00000000003c5768	mov	x2, x0
00000000003c576c	mov	x3, x1
00000000003c5770	stp	x0, x1, [sp, #0x40]
00000000003c5774	b	0x3c5780
00000000003c5778	mov	x3, #0x0
00000000003c577c	stp	x2, xzr, [sp, #0x40]
00000000003c5780	stp	xzr, xzr, [sp, #0x28]
00000000003c5784	str	xzr, [sp, #0x38]
00000000003c5788	ldp	x8, x9, [x20, #0x18]
00000000003c578c	cmp	x8, x9
00000000003c5790	b.eq	0x3c58c8
00000000003c5794	mov	x10, sp
00000000003c5798	add	x21, x10, #0x14
00000000003c579c	mov	x22, x8
00000000003c57a0	ldrsh	x10, [x22], #0x28
00000000003c57a4	ldr	x2, [sp, #0x40]
00000000003c57a8	cmp	x2, x10
00000000003c57ac	b.lo	0x3c5810
00000000003c57b0	cmp	x22, x9
00000000003c57b4	b.eq	0x3c57c4
00000000003c57b8	ldrsh	x9, [x22]
00000000003c57bc	cmp	x2, x9
00000000003c57c0	b.hs	0x3c5810
00000000003c57c4	ldr	q0, [x8]
00000000003c57c8	ldrb	w9, [x8, #0x10]
00000000003c57cc	strb	w9, [sp, #0x10]
00000000003c57d0	str	q0, [sp]
00000000003c57d4	add	x1, x8, #0x14
00000000003c57d8	mov	x0, x21
00000000003c57dc	bl	__ZN7CDColorC1ERKS_
00000000003c57e0	strh	wzr, [sp]
00000000003c57e4	ldp	x23, x8, [sp, #0x30]
00000000003c57e8	cmp	x23, x8
00000000003c57ec	b.eq	0x3c58a4
00000000003c57f0	ldr	q0, [sp]
00000000003c57f4	ldrb	w8, [sp, #0x10]
00000000003c57f8	strb	w8, [x23, #0x10]
00000000003c57fc	str	q0, [x23]
00000000003c5800	add	x0, x23, #0x14
00000000003c5804	mov	x1, x21
00000000003c5808	bl	__ZN7CDColorC1ERKS_
00000000003c580c	b	0x3c5888
00000000003c5810	ldp	x9, x11, [sp, #0x28]
00000000003c5814	cmp	x9, x11
00000000003c5818	b.eq	0x3c58b0
00000000003c581c	cmp	x2, x10
00000000003c5820	b.hi	0x3c58c4
00000000003c5824	ldr	x9, [sp, #0x48]
00000000003c5828	sub	x10, x10, x2
00000000003c582c	cmp	x10, x9
00000000003c5830	b.hs	0x3c58c4
00000000003c5834	ldr	q0, [x8]
00000000003c5838	ldrb	w9, [x8, #0x10]
00000000003c583c	strb	w9, [sp, #0x10]
00000000003c5840	str	q0, [sp]
00000000003c5844	add	x1, x8, #0x14
00000000003c5848	mov	x0, x21
00000000003c584c	bl	__ZN7CDColorC1ERKS_
00000000003c5850	ldrh	w8, [sp, #0x40]
00000000003c5854	ldrh	w9, [sp]
00000000003c5858	sub	w8, w9, w8
00000000003c585c	strh	w8, [sp]
00000000003c5860	ldp	x23, x8, [sp, #0x30]
00000000003c5864	cmp	x23, x8
00000000003c5868	b.eq	0x3c5894
00000000003c586c	ldr	q0, [sp]
00000000003c5870	ldrb	w8, [sp, #0x10]
00000000003c5874	strb	w8, [x23, #0x10]
00000000003c5878	str	q0, [x23]
00000000003c587c	add	x0, x23, #0x14
00000000003c5880	mov	x1, x21
00000000003c5884	bl	__ZN7CDColorC1ERKS_
00000000003c5888	add	x8, x23, #0x28
00000000003c588c	str	x8, [sp, #0x30]
00000000003c5890	b	0x3c58b0
00000000003c5894	add	x0, sp, #0x28
00000000003c5898	mov	x1, sp
00000000003c589c	bl	__ZNSt3__16vectorI19CaptionStyleElementNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
00000000003c58a0	b	0x3c58b0
00000000003c58a4	add	x0, sp, #0x28
00000000003c58a8	mov	x1, sp
00000000003c58ac	bl	__ZNSt3__16vectorI19CaptionStyleElementNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
00000000003c58b0	ldr	x9, [x20, #0x20]
00000000003c58b4	mov	x8, x22
00000000003c58b8	cmp	x22, x9
00000000003c58bc	b.ne	0x3c57a0
00000000003c58c0	ldr	x2, [sp, #0x40]
00000000003c58c4	ldr	x3, [sp, #0x48]
00000000003c58c8	mov	x0, sp
00000000003c58cc	sub	x4, x29, #0x38
00000000003c58d0	mov	x1, x20
00000000003c58d4	bl	0x575548 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000003c58d8	movi.2d	v0, #0000000000000000
00000000003c58dc	stp	q0, q0, [x19, #0x10]
00000000003c58e0	str	q0, [x19]
00000000003c58e4	mov	x1, sp
00000000003c58e8	add	x2, sp, #0x28
00000000003c58ec	mov	x0, x19
00000000003c58f0	bl	__ZN17StyledCaptionText14SetCaptionTextERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKNS0_6vectorI19CaptionStyleElementNS4_ISA_EEEE
00000000003c58f4	ldrsb	w8, [sp, #0x17]
00000000003c58f8	tbz	w8, #0x1f, 0x3c5904
00000000003c58fc	ldr	x0, [sp]
00000000003c5900	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c5904	ldr	x0, [sp, #0x28]
00000000003c5908	cbz	x0, 0x3c5914
00000000003c590c	str	x0, [sp, #0x30]
00000000003c5910	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c5914	ldp	x29, x30, [sp, #0x90]
00000000003c5918	ldp	x20, x19, [sp, #0x80]
00000000003c591c	ldp	x22, x21, [sp, #0x70]
00000000003c5920	ldp	x24, x23, [sp, #0x60]
00000000003c5924	add	sp, sp, #0xa0
00000000003c5928	ret
00000000003c592c	mov	x20, x0
00000000003c5930	mov	x0, x19
00000000003c5934	bl	__ZN17StyledCaptionTextD1Ev
00000000003c5938	ldrsb	w8, [sp, #0x17]
00000000003c593c	tbz	w8, #0x1f, 0x3c5960
00000000003c5940	ldr	x0, [sp]
00000000003c5944	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c5948	b	0x3c5960
00000000003c594c	b	0x3c595c
00000000003c5950	b	0x3c595c
00000000003c5954	b	0x3c595c
00000000003c5958	b	0x3c595c
00000000003c595c	mov	x20, x0
00000000003c5960	ldr	x0, [sp, #0x28]
00000000003c5964	cbz	x0, 0x3c5970
00000000003c5968	str	x0, [sp, #0x30]
00000000003c596c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c5970	mov	x0, x20
00000000003c5974	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `StyledCaptionText::ApplyCaptionStyle(CaptionStyleElement const&, Range const&)`

- **符号原名**：`__ZN17StyledCaptionText17ApplyCaptionStyleERK19CaptionStyleElementRK5Range`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：149 行

```asm
00000000003c59c8	sub	sp, sp, #0xb0
00000000003c59cc	stp	x24, x23, [sp, #0x70]
00000000003c59d0	stp	x22, x21, [sp, #0x80]
00000000003c59d4	stp	x20, x19, [sp, #0x90]
00000000003c59d8	stp	x29, x30, [sp, #0xa0]
00000000003c59dc	add	x29, sp, #0xa0
00000000003c59e0	mov	x21, x2
00000000003c59e4	mov	x20, x1
00000000003c59e8	mov	x19, x0
00000000003c59ec	ldr	x8, [x2]
00000000003c59f0	cbnz	x8, 0x3c5a48
00000000003c59f4	ldr	x22, [x21, #0x8]
00000000003c59f8	ldrsb	w8, [x19, #0x17]
00000000003c59fc	tbnz	w8, #0x1f, 0x3c5a14
00000000003c5a00	ldr	q0, [x19]
00000000003c5a04	str	q0, [sp, #0x40]
00000000003c5a08	ldr	x8, [x19, #0x10]
00000000003c5a0c	str	x8, [sp, #0x50]
00000000003c5a10	b	0x3c5a20
00000000003c5a14	ldp	x1, x2, [x19]
00000000003c5a18	add	x0, sp, #0x40
00000000003c5a1c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003c5a20	ldrsb	w8, [sp, #0x57]
00000000003c5a24	ldr	x9, [sp, #0x48]
00000000003c5a28	and	x10, x8, #0xff
00000000003c5a2c	cmp	w8, #0x0
00000000003c5a30	csel	x23, x9, x10, lt
00000000003c5a34	tbz	w8, #0x1f, 0x3c5a40
00000000003c5a38	ldr	x0, [sp, #0x40]
00000000003c5a3c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c5a40	cmp	x22, x23
00000000003c5a44	b.hs	0x3c5bc8
00000000003c5a48	stp	xzr, xzr, [sp]
00000000003c5a4c	ldr	x22, [x19, #0x18]
00000000003c5a50	ldr	x8, [x19, #0x20]
00000000003c5a54	cmp	x22, x8
00000000003c5a58	b.eq	0x3c5ad8
00000000003c5a5c	str	x22, [sp, #0x10]
00000000003c5a60	add	x1, sp, #0x10
00000000003c5a64	mov	x0, x19
00000000003c5a68	bl	__ZNK17StyledCaptionText22RangeForCaptionStyleAtERKNSt3__111__wrap_iterIPK19CaptionStyleElementEE
00000000003c5a6c	stp	x0, x1, [sp, #0x40]
00000000003c5a70	add	x1, sp, #0x40
00000000003c5a74	mov	x0, x21
00000000003c5a78	bl	__ZNK5Range12IntersectionERKS_
00000000003c5a7c	stp	x0, x1, [sp]
00000000003c5a80	cbnz	x1, 0x3c5ab8
00000000003c5a84	add	x22, x22, #0x28
00000000003c5a88	b	0x3c5a50
00000000003c5a8c	mov	x22, x0
00000000003c5a90	str	x0, [sp, #0x10]
00000000003c5a94	add	x1, sp, #0x10
00000000003c5a98	mov	x0, x19
00000000003c5a9c	bl	__ZNK17StyledCaptionText22RangeForCaptionStyleAtERKNSt3__111__wrap_iterIPK19CaptionStyleElementEE
00000000003c5aa0	stp	x0, x1, [sp, #0x40]
00000000003c5aa4	add	x1, sp, #0x40
00000000003c5aa8	mov	x0, x21
00000000003c5aac	bl	__ZNK5Range12IntersectionERKS_
00000000003c5ab0	stp	x0, x1, [sp]
00000000003c5ab4	cbz	x1, 0x3c5ad8
00000000003c5ab8	mov	x3, sp
00000000003c5abc	mov	x0, x19
00000000003c5ac0	mov	x1, x22
00000000003c5ac4	mov	x2, x20
00000000003c5ac8	bl	__ZN17StyledCaptionText18InsertCaptionStyleENSt3__111__wrap_iterIP19CaptionStyleElementEERKS2_RK5Range
00000000003c5acc	ldr	x8, [x19, #0x20]
00000000003c5ad0	cmp	x8, x0
00000000003c5ad4	b.ne	0x3c5a8c
00000000003c5ad8	ldr	x8, [x19, #0x18]
00000000003c5adc	ldrb	w9, [x8, #0x10]
00000000003c5ae0	ldr	q0, [x8]
00000000003c5ae4	str	q0, [sp, #0x40]
00000000003c5ae8	strb	w9, [sp, #0x50]
00000000003c5aec	add	x9, sp, #0x40
00000000003c5af0	add	x0, x9, #0x14
00000000003c5af4	add	x1, x8, #0x14
00000000003c5af8	bl	__ZN7CDColorC1ERKS_
00000000003c5afc	ldp	x8, x9, [x19, #0x18]
00000000003c5b00	add	x21, x8, #0x28
00000000003c5b04	cmp	x21, x9
00000000003c5b08	b.eq	0x3c5bb0
00000000003c5b0c	add	x8, sp, #0x10
00000000003c5b10	add	x20, x8, #0x14
00000000003c5b14	ldr	q0, [x21]
00000000003c5b18	ldrb	w8, [x21, #0x10]
00000000003c5b1c	strb	w8, [sp, #0x20]
00000000003c5b20	str	q0, [sp, #0x10]
00000000003c5b24	add	x1, x21, #0x14
00000000003c5b28	mov	x0, x20
00000000003c5b2c	bl	__ZN7CDColorC1ERKS_
00000000003c5b30	ldrh	w8, [sp, #0x40]
00000000003c5b34	strh	w8, [sp, #0x10]
00000000003c5b38	add	x0, sp, #0x10
00000000003c5b3c	add	x1, sp, #0x40
00000000003c5b40	bl	__ZNK19CaptionStyleElementeqERKS_
00000000003c5b44	cbz	w0, 0x3c5b90
00000000003c5b48	add	x10, x21, #0x28
00000000003c5b4c	ldr	x9, [x19, #0x20]
00000000003c5b50	mov	x8, x21
00000000003c5b54	cmp	x10, x9
00000000003c5b58	b.eq	0x3c5b88
00000000003c5b5c	mov	x10, x21
00000000003c5b60	add	x8, x10, #0x28
00000000003c5b64	ldur	q0, [x10, #0x28]
00000000003c5b68	ldur	q1, [x10, #0x38]
00000000003c5b6c	stp	q0, q1, [x10]
00000000003c5b70	ldr	w11, [x10, #0x48]
00000000003c5b74	str	w11, [x10, #0x20]
00000000003c5b78	add	x11, x10, #0x50
00000000003c5b7c	mov	x10, x8
00000000003c5b80	cmp	x11, x9
00000000003c5b84	b.ne	0x3c5b60
00000000003c5b88	str	x8, [x19, #0x20]
00000000003c5b8c	b	0x3c5ba8
00000000003c5b90	ldp	q0, q1, [x21]
00000000003c5b94	ldr	w8, [x21, #0x20]
00000000003c5b98	str	w8, [sp, #0x60]
00000000003c5b9c	stp	q0, q1, [sp, #0x40]
00000000003c5ba0	add	x21, x21, #0x28
00000000003c5ba4	ldr	x8, [x19, #0x20]
00000000003c5ba8	cmp	x21, x8
00000000003c5bac	b.ne	0x3c5b14
00000000003c5bb0	ldp	x29, x30, [sp, #0xa0]
00000000003c5bb4	ldp	x20, x19, [sp, #0x90]
00000000003c5bb8	ldp	x22, x21, [sp, #0x80]
00000000003c5bbc	ldp	x24, x23, [sp, #0x70]
00000000003c5bc0	add	sp, sp, #0xb0
00000000003c5bc4	ret
00000000003c5bc8	mov	x0, x19
00000000003c5bcc	ldr	x21, [x0, #0x18]!
00000000003c5bd0	str	x21, [x0, #0x8]
00000000003c5bd4	ldr	x8, [x0, #0x10]
00000000003c5bd8	cmp	x21, x8
00000000003c5bdc	b.eq	0x3c5c08
00000000003c5be0	ldr	q0, [x20]
00000000003c5be4	ldrb	w8, [x20, #0x10]
00000000003c5be8	strb	w8, [x21, #0x10]
00000000003c5bec	str	q0, [x21]
00000000003c5bf0	add	x0, x21, #0x14
00000000003c5bf4	add	x1, x20, #0x14
00000000003c5bf8	bl	__ZN7CDColorC1ERKS_
00000000003c5bfc	add	x8, x21, #0x28
00000000003c5c00	str	x8, [x19, #0x20]
00000000003c5c04	b	0x3c5bb0
00000000003c5c08	mov	x1, x20
00000000003c5c0c	bl	__ZNSt3__16vectorI19CaptionStyleElementNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
00000000003c5c10	b	0x3c5bb0
00000000003c5c14	str	x21, [x19, #0x20]
00000000003c5c18	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `StyledCaptionText::operator+=(StyledCaptionText const&)`

- **符号原名**：`__ZN17StyledCaptionTextpLERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：119 行

```asm
00000000003c60f4	sub	sp, sp, #0x60
00000000003c60f8	stp	x22, x21, [sp, #0x30]
00000000003c60fc	stp	x20, x19, [sp, #0x40]
00000000003c6100	stp	x29, x30, [sp, #0x50]
00000000003c6104	add	x29, sp, #0x50
00000000003c6108	mov	x21, x1
00000000003c610c	mov	x19, x0
00000000003c6110	stp	xzr, xzr, [sp, #0x18]
00000000003c6114	str	xzr, [sp, #0x28]
00000000003c6118	ldr	x1, [x1, #0x18]
00000000003c611c	ldr	x2, [x21, #0x20]
00000000003c6120	sub	x8, x2, x1
00000000003c6124	asr	x8, x8, #3
00000000003c6128	mov	x9, #-0x3333333333333334
00000000003c612c	movk	x9, #0xcccd
00000000003c6130	mul	x3, x8, x9
00000000003c6134	add	x0, sp, #0x18
00000000003c6138	bl	__ZNSt3__16vectorI19CaptionStyleElementNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
00000000003c613c	mov	x20, x19
00000000003c6140	ldp	x8, x9, [x20, #0x18]!
00000000003c6144	cmp	x8, x9
00000000003c6148	b.eq	0x3c61c0
00000000003c614c	ldrsb	w10, [x19, #0x17]
00000000003c6150	tbnz	w10, #0x1f, 0x3c615c
00000000003c6154	and	x10, x10, #0xff
00000000003c6158	b	0x3c6160
00000000003c615c	ldr	x10, [x19, #0x8]
00000000003c6160	ldrsh	x11, [x8]
00000000003c6164	add	x11, x11, #0x1
00000000003c6168	cmp	x11, x10
00000000003c616c	b.ls	0x3c61b8
00000000003c6170	add	x11, x8, #0x28
00000000003c6174	mov	x10, x8
00000000003c6178	cmp	x11, x9
00000000003c617c	b.eq	0x3c61ac
00000000003c6180	mov	x11, x8
00000000003c6184	add	x10, x11, #0x28
00000000003c6188	ldur	q0, [x11, #0x28]
00000000003c618c	ldur	q1, [x11, #0x38]
00000000003c6190	stp	q0, q1, [x11]
00000000003c6194	ldr	w12, [x11, #0x48]
00000000003c6198	str	w12, [x11, #0x20]
00000000003c619c	add	x12, x11, #0x50
00000000003c61a0	mov	x11, x10
00000000003c61a4	cmp	x12, x9
00000000003c61a8	b.ne	0x3c6184
00000000003c61ac	str	x10, [x19, #0x20]
00000000003c61b0	mov	x9, x10
00000000003c61b4	b	0x3c6144
00000000003c61b8	add	x8, x8, #0x28
00000000003c61bc	b	0x3c6144
00000000003c61c0	ldrsb	w8, [x19, #0x17]
00000000003c61c4	tbnz	w8, #0x1f, 0x3c61d0
00000000003c61c8	and	x8, x8, #0xff
00000000003c61cc	b	0x3c61d4
00000000003c61d0	ldr	x8, [x19, #0x8]
00000000003c61d4	ldp	x9, x10, [sp, #0x18]
00000000003c61d8	cmp	x9, x10
00000000003c61dc	b.eq	0x3c61f0
00000000003c61e0	ldrh	w11, [x9]
00000000003c61e4	add	w11, w11, w8
00000000003c61e8	strh	w11, [x9], #0x28
00000000003c61ec	b	0x3c61d8
00000000003c61f0	ldrsb	w8, [x21, #0x17]
00000000003c61f4	tbnz	w8, #0x1f, 0x3c620c
00000000003c61f8	ldr	q0, [x21]
00000000003c61fc	str	q0, [sp]
00000000003c6200	ldr	x8, [x21, #0x10]
00000000003c6204	str	x8, [sp, #0x10]
00000000003c6208	b	0x3c6218
00000000003c620c	ldp	x1, x2, [x21]
00000000003c6210	mov	x0, sp
00000000003c6214	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003c6218	ldrb	w8, [sp, #0x17]
00000000003c621c	sxtb	w9, w8
00000000003c6220	ldp	x10, x11, [sp]
00000000003c6224	cmp	w9, #0x0
00000000003c6228	mov	x9, sp
00000000003c622c	csel	x1, x10, x9, lt
00000000003c6230	csel	x2, x11, x8, lt
00000000003c6234	mov	x0, x19
00000000003c6238	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000003c623c	ldrsb	w8, [sp, #0x17]
00000000003c6240	tbz	w8, #0x1f, 0x3c624c
00000000003c6244	ldr	x0, [sp]
00000000003c6248	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c624c	ldr	x1, [x19, #0x20]
00000000003c6250	ldp	x2, x3, [sp, #0x18]
00000000003c6254	sub	x8, x3, x2
00000000003c6258	asr	x8, x8, #3
00000000003c625c	mov	x9, #-0x3333333333333334
00000000003c6260	movk	x9, #0xcccd
00000000003c6264	mul	x4, x8, x9
00000000003c6268	mov	x0, x20
00000000003c626c	bl	__ZNSt3__16vectorI19CaptionStyleElementNS_9allocatorIS1_EEE18__insert_with_sizeB8ue170006INS_11__wrap_iterIPS1_EES8_EES8_NS6_IPKS1_EET_T0_l
00000000003c6270	ldr	x0, [sp, #0x18]
00000000003c6274	cbz	x0, 0x3c6280
00000000003c6278	str	x0, [sp, #0x20]
00000000003c627c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c6280	mov	x0, x19
00000000003c6284	ldp	x29, x30, [sp, #0x50]
00000000003c6288	ldp	x20, x19, [sp, #0x40]
00000000003c628c	ldp	x22, x21, [sp, #0x30]
00000000003c6290	add	sp, sp, #0x60
00000000003c6294	ret
00000000003c6298	b	0x3c629c
00000000003c629c	mov	x19, x0
00000000003c62a0	b	0x3c62b8
00000000003c62a4	mov	x19, x0
00000000003c62a8	ldrsb	w8, [sp, #0x17]
00000000003c62ac	tbz	w8, #0x1f, 0x3c62b8
00000000003c62b0	ldr	x0, [sp]
00000000003c62b4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c62b8	ldr	x0, [sp, #0x18]
00000000003c62bc	cbz	x0, 0x3c62c8
00000000003c62c0	str	x0, [sp, #0x20]
00000000003c62c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c62c8	mov	x0, x19
00000000003c62cc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `StyledCaptionText::ProcessHTMLTextString()`

- **符号原名**：`__ZN17StyledCaptionText21ProcessHTMLTextStringEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：116 行

```asm
00000000003c62d0	sub	sp, sp, #0x50
00000000003c62d4	stp	x20, x19, [sp, #0x30]
00000000003c62d8	stp	x29, x30, [sp, #0x40]
00000000003c62dc	add	x29, sp, #0x40
00000000003c62e0	mov	x19, x0
00000000003c62e4	adrp	x1, 617 ; 0x62f000
00000000003c62e8	add	x1, x1, #0x8dd ; literal pool for: "<i>"
00000000003c62ec	add	x0, sp, #0x18
00000000003c62f0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003c62f4	adrp	x1, 617 ; 0x62f000
00000000003c62f8	add	x1, x1, #0x8ea ; literal pool for: "</i>"
00000000003c62fc	mov	x0, sp
00000000003c6300	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003c6304	add	x1, sp, #0x18
00000000003c6308	mov	x2, sp
00000000003c630c	mov	x0, x19
00000000003c6310	mov	w3, #0x2
00000000003c6314	mov	w4, #-0x1
00000000003c6318	bl	__ZN12_GLOBAL__N_125FindAndReplaceHTMLElementER17StyledCaptionTextRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEESA_hs
00000000003c631c	ldrsb	w8, [sp, #0x17]
00000000003c6320	tbz	w8, #0x1f, 0x3c632c
00000000003c6324	ldr	x0, [sp]
00000000003c6328	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c632c	ldrsb	w8, [sp, #0x2f]
00000000003c6330	tbz	w8, #0x1f, 0x3c633c
00000000003c6334	ldr	x0, [sp, #0x18]
00000000003c6338	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c633c	adrp	x1, 606 ; 0x624000
00000000003c6340	add	x1, x1, #0x67e ; literal pool for: "<sup>"
00000000003c6344	add	x0, sp, #0x18
00000000003c6348	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003c634c	adrp	x1, 606 ; 0x624000
00000000003c6350	add	x1, x1, #0x68b ; literal pool for: "</sup>"
00000000003c6354	mov	x0, sp
00000000003c6358	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003c635c	add	x1, sp, #0x18
00000000003c6360	mov	x2, sp
00000000003c6364	mov	x0, x19
00000000003c6368	mov	w3, #0x40
00000000003c636c	mov	w4, #-0x1
00000000003c6370	bl	__ZN12_GLOBAL__N_125FindAndReplaceHTMLElementER17StyledCaptionTextRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEESA_hs
00000000003c6374	ldrsb	w8, [sp, #0x17]
00000000003c6378	tbz	w8, #0x1f, 0x3c6384
00000000003c637c	ldr	x0, [sp]
00000000003c6380	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c6384	ldrsb	w8, [sp, #0x2f]
00000000003c6388	tbz	w8, #0x1f, 0x3c6394
00000000003c638c	ldr	x0, [sp, #0x18]
00000000003c6390	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c6394	adrp	x1, 606 ; 0x624000
00000000003c6398	add	x1, x1, #0x678 ; literal pool for: "<sub>"
00000000003c639c	add	x0, sp, #0x18
00000000003c63a0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003c63a4	adrp	x1, 606 ; 0x624000
00000000003c63a8	add	x1, x1, #0x684 ; literal pool for: "</sub>"
00000000003c63ac	mov	x0, sp
00000000003c63b0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003c63b4	add	x1, sp, #0x18
00000000003c63b8	mov	x2, sp
00000000003c63bc	mov	x0, x19
00000000003c63c0	mov	w3, #0x20
00000000003c63c4	mov	w4, #-0x1
00000000003c63c8	bl	__ZN12_GLOBAL__N_125FindAndReplaceHTMLElementER17StyledCaptionTextRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEESA_hs
00000000003c63cc	ldrsb	w8, [sp, #0x17]
00000000003c63d0	tbz	w8, #0x1f, 0x3c63dc
00000000003c63d4	ldr	x0, [sp]
00000000003c63d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c63dc	ldrsb	w8, [sp, #0x2f]
00000000003c63e0	tbz	w8, #0x1f, 0x3c63ec
00000000003c63e4	ldr	x0, [sp, #0x18]
00000000003c63e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c63ec	adrp	x1, 620 ; 0x632000
00000000003c63f0	add	x1, x1, #0x392 ; literal pool for: "<font face=\"Symbol\">"
00000000003c63f4	add	x0, sp, #0x18
00000000003c63f8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003c63fc	adrp	x1, 620 ; 0x632000
00000000003c6400	add	x1, x1, #0x3a7 ; literal pool for: "</font>"
00000000003c6404	mov	x0, sp
00000000003c6408	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003c640c	add	x1, sp, #0x18
00000000003c6410	mov	x2, sp
00000000003c6414	mov	x0, x19
00000000003c6418	mov	w3, #0xff
00000000003c641c	mov	w4, #0x17
00000000003c6420	bl	__ZN12_GLOBAL__N_125FindAndReplaceHTMLElementER17StyledCaptionTextRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEESA_hs
00000000003c6424	ldrsb	w8, [sp, #0x17]
00000000003c6428	tbz	w8, #0x1f, 0x3c6434
00000000003c642c	ldr	x0, [sp]
00000000003c6430	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c6434	ldrsb	w8, [sp, #0x2f]
00000000003c6438	tbz	w8, #0x1f, 0x3c6444
00000000003c643c	ldr	x0, [sp, #0x18]
00000000003c6440	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c6444	ldp	x29, x30, [sp, #0x40]
00000000003c6448	ldp	x20, x19, [sp, #0x30]
00000000003c644c	add	sp, sp, #0x50
00000000003c6450	ret
00000000003c6454	b	0x3c646c
00000000003c6458	b	0x3c6484
00000000003c645c	b	0x3c646c
00000000003c6460	b	0x3c6484
00000000003c6464	b	0x3c646c
00000000003c6468	b	0x3c6484
00000000003c646c	mov	x19, x0
00000000003c6470	ldrsb	w8, [sp, #0x17]
00000000003c6474	tbz	w8, #0x1f, 0x3c6488
00000000003c6478	ldr	x0, [sp]
00000000003c647c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c6480	b	0x3c6488
00000000003c6484	mov	x19, x0
00000000003c6488	ldrsb	w8, [sp, #0x2f]
00000000003c648c	tbz	w8, #0x1f, 0x3c6498
00000000003c6490	ldr	x0, [sp, #0x18]
00000000003c6494	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c6498	mov	x0, x19
00000000003c649c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `StyledCaptionText::EnumerateCaptionStylesForTextRange(Range const&, boost::function<void (CaptionStyleElement, Range const&, Range const&)> const&) const`

- **符号原名**：`__ZNK17StyledCaptionText34EnumerateCaptionStylesForTextRangeERK5RangeRKN5boost8functionIFv19CaptionStyleElementS2_S2_EEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：95 行

```asm
00000000003c5ec0	sub	sp, sp, #0xc0
00000000003c5ec4	stp	x24, x23, [sp, #0x80]
00000000003c5ec8	stp	x22, x21, [sp, #0x90]
00000000003c5ecc	stp	x20, x19, [sp, #0xa0]
00000000003c5ed0	stp	x29, x30, [sp, #0xb0]
00000000003c5ed4	add	x29, sp, #0xb0
00000000003c5ed8	mov	x19, x2
00000000003c5edc	mov	x20, x1
00000000003c5ee0	mov	x21, x0
00000000003c5ee4	ldrsb	w8, [x0, #0x17]
00000000003c5ee8	tbnz	w8, #0x1f, 0x3c5f00
00000000003c5eec	ldr	q0, [x21]
00000000003c5ef0	stur	q0, [x29, #-0x50]
00000000003c5ef4	ldr	x8, [x21, #0x10]
00000000003c5ef8	stur	x8, [x29, #-0x40]
00000000003c5efc	b	0x3c5f0c
00000000003c5f00	ldp	x1, x2, [x21]
00000000003c5f04	sub	x0, x29, #0x50
00000000003c5f08	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003c5f0c	stp	xzr, xzr, [sp, #0x48]
00000000003c5f10	str	xzr, [sp, #0x58]
00000000003c5f14	ldp	x1, x2, [x21, #0x18]
00000000003c5f18	sub	x8, x2, x1
00000000003c5f1c	asr	x8, x8, #3
00000000003c5f20	mov	x9, #-0x3333333333333334
00000000003c5f24	movk	x9, #0xcccd
00000000003c5f28	mul	x3, x8, x9
00000000003c5f2c	add	x0, sp, #0x48
00000000003c5f30	bl	__ZNSt3__16vectorI19CaptionStyleElementNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
00000000003c5f34	ldp	x22, x8, [sp, #0x48]
00000000003c5f38	cmp	x22, x8
00000000003c5f3c	b.eq	0x3c5fd0
00000000003c5f40	mov	x9, sp
00000000003c5f44	add	x21, x9, #0x14
00000000003c5f48	mov	x23, x22
00000000003c5f4c	ldrsh	x9, [x23], #0x28
00000000003c5f50	ldurb	w10, [x29, #-0x39]
00000000003c5f54	sxtb	w11, w10
00000000003c5f58	ldur	x12, [x29, #-0x48]
00000000003c5f5c	cmp	w11, #0x0
00000000003c5f60	csel	x10, x12, x10, lt
00000000003c5f64	cmp	x23, x8
00000000003c5f68	b.eq	0x3c5f74
00000000003c5f6c	ldrsh	x8, [x23]
00000000003c5f70	sub	x10, x8, x9
00000000003c5f74	stp	x9, x10, [sp, #0x38]
00000000003c5f78	add	x1, sp, #0x38
00000000003c5f7c	mov	x0, x20
00000000003c5f80	bl	__ZNK5Range12IntersectionERKS_
00000000003c5f84	stp	x0, x1, [sp, #0x28]
00000000003c5f88	cbz	x1, 0x3c5fbc
00000000003c5f8c	ldr	q0, [x22]
00000000003c5f90	ldrb	w8, [x22, #0x10]
00000000003c5f94	strb	w8, [sp, #0x10]
00000000003c5f98	str	q0, [sp]
00000000003c5f9c	add	x1, x22, #0x14
00000000003c5fa0	mov	x0, x21
00000000003c5fa4	bl	__ZN7CDColorC1ERKS_
00000000003c5fa8	mov	x1, sp
00000000003c5fac	add	x2, sp, #0x38
00000000003c5fb0	add	x3, sp, #0x28
00000000003c5fb4	mov	x0, x19
00000000003c5fb8	bl	__ZNK5boost10function_nIvJ19CaptionStyleElementRK5RangeS4_EEclES1_S4_S4_
00000000003c5fbc	ldr	x8, [sp, #0x50]
00000000003c5fc0	mov	x22, x23
00000000003c5fc4	cmp	x23, x8
00000000003c5fc8	b.ne	0x3c5f4c
00000000003c5fcc	ldr	x22, [sp, #0x48]
00000000003c5fd0	cbz	x22, 0x3c5fe0
00000000003c5fd4	str	x22, [sp, #0x50]
00000000003c5fd8	mov	x0, x22
00000000003c5fdc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c5fe0	ldursb	w8, [x29, #-0x39]
00000000003c5fe4	tbz	w8, #0x1f, 0x3c5ff0
00000000003c5fe8	ldur	x0, [x29, #-0x50]
00000000003c5fec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c5ff0	ldp	x29, x30, [sp, #0xb0]
00000000003c5ff4	ldp	x20, x19, [sp, #0xa0]
00000000003c5ff8	ldp	x22, x21, [sp, #0x90]
00000000003c5ffc	ldp	x24, x23, [sp, #0x80]
00000000003c6000	add	sp, sp, #0xc0
00000000003c6004	ret
00000000003c6008	mov	x19, x0
00000000003c600c	b	0x3c6024
00000000003c6010	mov	x19, x0
00000000003c6014	ldr	x0, [sp, #0x48]
00000000003c6018	cbz	x0, 0x3c6024
00000000003c601c	str	x0, [sp, #0x50]
00000000003c6020	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c6024	ldursb	w8, [x29, #-0x39]
00000000003c6028	tbz	w8, #0x1f, 0x3c6034
00000000003c602c	ldur	x0, [x29, #-0x50]
00000000003c6030	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c6034	mov	x0, x19
00000000003c6038	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `StyledCaptionText::InsertCaptionStyle(std::__1::__wrap_iter<CaptionStyleElement*>, CaptionStyleElement const&, Range const&)`

- **符号原名**：`__ZN17StyledCaptionText18InsertCaptionStyleENSt3__111__wrap_iterIP19CaptionStyleElementEERKS2_RK5Range`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：84 行

```asm
00000000003c5cc0	sub	sp, sp, #0xb0
00000000003c5cc4	stp	x24, x23, [sp, #0x70]
00000000003c5cc8	stp	x22, x21, [sp, #0x80]
00000000003c5ccc	stp	x20, x19, [sp, #0x90]
00000000003c5cd0	stp	x29, x30, [sp, #0xa0]
00000000003c5cd4	add	x29, sp, #0xa0
00000000003c5cd8	mov	x21, x3
00000000003c5cdc	mov	x22, x2
00000000003c5ce0	mov	x19, x1
00000000003c5ce4	mov	x20, x0
00000000003c5ce8	str	x1, [sp, #0x30]
00000000003c5cec	add	x23, sp, #0x30
00000000003c5cf0	add	x1, sp, #0x30
00000000003c5cf4	bl	__ZNK17StyledCaptionText22RangeForCaptionStyleAtERKNSt3__111__wrap_iterIPK19CaptionStyleElementEE
00000000003c5cf8	stp	x0, x1, [x29, #-0x40]
00000000003c5cfc	ldr	q0, [x22]
00000000003c5d00	str	q0, [sp, #0x30]
00000000003c5d04	ldrb	w8, [x22, #0x10]
00000000003c5d08	strb	w8, [sp, #0x40]
00000000003c5d0c	add	x0, x23, #0x14
00000000003c5d10	add	x1, x22, #0x14
00000000003c5d14	bl	__ZN7CDColorC1ERKS_
00000000003c5d18	ldr	x8, [x21]
00000000003c5d1c	strh	w8, [sp, #0x30]
00000000003c5d20	sub	x0, x29, #0x40
00000000003c5d24	mov	x1, x21
00000000003c5d28	bl	__ZeqRK5RangeS1_
00000000003c5d2c	cbz	w0, 0x3c5d44
00000000003c5d30	ldp	q0, q1, [sp, #0x30]
00000000003c5d34	ldr	w8, [sp, #0x50]
00000000003c5d38	str	w8, [x19, #0x20]
00000000003c5d3c	stp	q0, q1, [x19]
00000000003c5d40	b	0x3c5df4
00000000003c5d44	ldur	x9, [x29, #-0x40]
00000000003c5d48	ldp	x10, x8, [x21]
00000000003c5d4c	cmp	x10, x9
00000000003c5d50	b.ne	0x3c5d78
00000000003c5d54	ldrh	w9, [x19]
00000000003c5d58	add	w8, w9, w8
00000000003c5d5c	strh	w8, [x19]
00000000003c5d60	add	x0, x20, #0x18
00000000003c5d64	add	x2, sp, #0x30
00000000003c5d68	mov	x1, x19
00000000003c5d6c	bl	__ZNSt3__16vectorI19CaptionStyleElementNS_9allocatorIS1_EEE6insertENS_11__wrap_iterIPKS1_EERS6_
00000000003c5d70	add	x19, x0, #0x28
00000000003c5d74	b	0x3c5df4
00000000003c5d78	add	x8, x8, x10
00000000003c5d7c	ldur	x10, [x29, #-0x38]
00000000003c5d80	add	x9, x10, x9
00000000003c5d84	cmp	x8, x9
00000000003c5d88	b.ne	0x3c5d9c
00000000003c5d8c	add	x0, x20, #0x18
00000000003c5d90	add	x1, x19, #0x28
00000000003c5d94	add	x2, sp, #0x30
00000000003c5d98	b	0x3c5dec
00000000003c5d9c	ldr	q0, [x19]
00000000003c5da0	ldrb	w8, [x19, #0x10]
00000000003c5da4	strb	w8, [sp, #0x10]
00000000003c5da8	str	q0, [sp]
00000000003c5dac	mov	x8, sp
00000000003c5db0	add	x0, x8, #0x14
00000000003c5db4	add	x1, x19, #0x14
00000000003c5db8	bl	__ZN7CDColorC1ERKS_
00000000003c5dbc	ldr	w8, [x21]
00000000003c5dc0	ldr	w9, [x21, #0x8]
00000000003c5dc4	add	w8, w9, w8
00000000003c5dc8	strh	w8, [sp]
00000000003c5dcc	add	x20, x20, #0x18
00000000003c5dd0	add	x1, x19, #0x28
00000000003c5dd4	add	x2, sp, #0x30
00000000003c5dd8	mov	x0, x20
00000000003c5ddc	bl	__ZNSt3__16vectorI19CaptionStyleElementNS_9allocatorIS1_EEE6insertENS_11__wrap_iterIPKS1_EERS6_
00000000003c5de0	add	x1, x0, #0x28
00000000003c5de4	mov	x2, sp
00000000003c5de8	mov	x0, x20
00000000003c5dec	bl	__ZNSt3__16vectorI19CaptionStyleElementNS_9allocatorIS1_EEE6insertENS_11__wrap_iterIPKS1_EERS6_
00000000003c5df0	mov	x19, x0
00000000003c5df4	add	x0, x19, #0x28
00000000003c5df8	ldp	x29, x30, [sp, #0xa0]
00000000003c5dfc	ldp	x20, x19, [sp, #0x90]
00000000003c5e00	ldp	x22, x21, [sp, #0x80]
00000000003c5e04	ldp	x24, x23, [sp, #0x70]
00000000003c5e08	add	sp, sp, #0xb0
00000000003c5e0c	ret
```

### `StyledCaptionText::SetScrapText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::vector<ScrapTextStyle, std::__1::allocator<ScrapTextStyle>> const&)`

- **符号原名**：`__ZN17StyledCaptionText12SetScrapTextERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKNS0_6vectorI14ScrapTextStyleNS4_ISA_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：72 行

```asm
00000000003c5480	sub	sp, sp, #0x70
00000000003c5484	stp	x24, x23, [sp, #0x30]
00000000003c5488	stp	x22, x21, [sp, #0x40]
00000000003c548c	stp	x20, x19, [sp, #0x50]
00000000003c5490	stp	x29, x30, [sp, #0x60]
00000000003c5494	add	x29, sp, #0x60
00000000003c5498	mov	x20, x2
00000000003c549c	mov	x19, x0
00000000003c54a0	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000003c54a4	mov	x21, x19
00000000003c54a8	ldr	x8, [x21, #0x18]!
00000000003c54ac	str	x8, [x21, #0x8]
00000000003c54b0	ldp	x9, x8, [x20]
00000000003c54b4	sub	x8, x8, x9
00000000003c54b8	asr	x8, x8, #3
00000000003c54bc	mov	x9, #0x6db7
00000000003c54c0	movk	x9, #0xb6db, lsl #16
00000000003c54c4	movk	x9, #0xdb6d, lsl #32
00000000003c54c8	movk	x9, #0x6db6, lsl #48
00000000003c54cc	mul	x1, x8, x9
00000000003c54d0	mov	x0, x21
00000000003c54d4	bl	__ZNSt3__16vectorI19CaptionStyleElementNS_9allocatorIS1_EEE7reserveEm
00000000003c54d8	ldp	x23, x8, [x20]
00000000003c54dc	cmp	x23, x8
00000000003c54e0	b.eq	0x3c557c
00000000003c54e4	add	x8, sp, #0x8
00000000003c54e8	add	x22, x8, #0x14
00000000003c54ec	str	wzr, [sp, #0x8]
00000000003c54f0	str	xzr, [sp, #0x10]
00000000003c54f4	strb	wzr, [sp, #0x18]
00000000003c54f8	mov	x0, x22
00000000003c54fc	mov	w1, #0x3
00000000003c5500	bl	__ZN7CDColorC1E11ColorMethod
00000000003c5504	ldr	w8, [x23, #0x8]
00000000003c5508	strh	w8, [sp, #0x8]
00000000003c550c	ldrh	w8, [x23, #0x18]
00000000003c5510	strh	w8, [sp, #0xa]
00000000003c5514	ldr	d0, [x23, #0x20]
00000000003c5518	str	d0, [sp, #0x10]
00000000003c551c	ldrb	w8, [x23, #0x1a]
00000000003c5520	strb	w8, [sp, #0x18]
00000000003c5524	ldur	q0, [x23, #0x28]
00000000003c5528	str	q0, [x22]
00000000003c552c	ldp	x24, x8, [x19, #0x20]
00000000003c5530	cmp	x24, x8
00000000003c5534	b.hs	0x3c5560
00000000003c5538	ldur	q0, [sp, #0x8]
00000000003c553c	ldrb	w8, [sp, #0x18]
00000000003c5540	strb	w8, [x24, #0x10]
00000000003c5544	str	q0, [x24]
00000000003c5548	add	x0, x24, #0x14
00000000003c554c	mov	x1, x22
00000000003c5550	bl	__ZN7CDColorC1ERKS_
00000000003c5554	add	x8, x24, #0x28
00000000003c5558	str	x8, [x19, #0x20]
00000000003c555c	b	0x3c556c
00000000003c5560	add	x1, sp, #0x8
00000000003c5564	mov	x0, x21
00000000003c5568	bl	__ZNSt3__16vectorI19CaptionStyleElementNS_9allocatorIS1_EEE21__push_back_slow_pathIS1_EEvOT_
00000000003c556c	add	x23, x23, #0x38
00000000003c5570	ldr	x8, [x20, #0x8]
00000000003c5574	cmp	x23, x8
00000000003c5578	b.ne	0x3c54ec
00000000003c557c	mov	x0, x19
00000000003c5580	ldp	x29, x30, [sp, #0x60]
00000000003c5584	ldp	x20, x19, [sp, #0x50]
00000000003c5588	ldp	x22, x21, [sp, #0x40]
00000000003c558c	ldp	x24, x23, [sp, #0x30]
00000000003c5590	add	sp, sp, #0x70
00000000003c5594	ret
00000000003c5598	str	x24, [x19, #0x20]
00000000003c559c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `StyledCaptionText::StyledCaptionText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN17StyledCaptionTextC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：64 行

```asm
00000000003c51a8	sub	sp, sp, #0x60
00000000003c51ac	stp	x22, x21, [sp, #0x30]
00000000003c51b0	stp	x20, x19, [sp, #0x40]
00000000003c51b4	stp	x29, x30, [sp, #0x50]
00000000003c51b8	add	x29, sp, #0x50
00000000003c51bc	mov	x19, x0
00000000003c51c0	ldrsb	w8, [x1, #0x17]
00000000003c51c4	tbnz	w8, #0x1f, 0x3c51dc
00000000003c51c8	ldr	q0, [x1]
00000000003c51cc	ldr	x8, [x1, #0x10]
00000000003c51d0	str	x8, [x19, #0x10]
00000000003c51d4	str	q0, [x19]
00000000003c51d8	b	0x3c51ec
00000000003c51dc	ldp	x8, x2, [x1]
00000000003c51e0	mov	x0, x19
00000000003c51e4	mov	x1, x8
00000000003c51e8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003c51ec	mov	x20, x19
00000000003c51f0	stp	xzr, xzr, [x20, #0x18]!
00000000003c51f4	str	xzr, [x20, #0x10]
00000000003c51f8	str	wzr, [sp, #0x8]
00000000003c51fc	str	xzr, [sp, #0x10]
00000000003c5200	strb	wzr, [sp, #0x18]
00000000003c5204	add	x8, sp, #0x8
00000000003c5208	add	x21, x8, #0x14
00000000003c520c	mov	x0, x21
00000000003c5210	mov	w1, #0x3
00000000003c5214	bl	__ZN7CDColorC1E11ColorMethod
00000000003c5218	ldp	x22, x8, [x19, #0x20]
00000000003c521c	cmp	x22, x8
00000000003c5220	b.hs	0x3c524c
00000000003c5224	ldur	q0, [sp, #0x8]
00000000003c5228	ldrb	w8, [sp, #0x18]
00000000003c522c	strb	w8, [x22, #0x10]
00000000003c5230	str	q0, [x22]
00000000003c5234	add	x0, x22, #0x14
00000000003c5238	mov	x1, x21
00000000003c523c	bl	__ZN7CDColorC1ERKS_
00000000003c5240	add	x8, x22, #0x28
00000000003c5244	str	x8, [x19, #0x20]
00000000003c5248	b	0x3c5258
00000000003c524c	add	x1, sp, #0x8
00000000003c5250	mov	x0, x20
00000000003c5254	bl	__ZNSt3__16vectorI19CaptionStyleElementNS_9allocatorIS1_EEE21__push_back_slow_pathIS1_EEvOT_
00000000003c5258	mov	x0, x19
00000000003c525c	ldp	x29, x30, [sp, #0x50]
00000000003c5260	ldp	x20, x19, [sp, #0x40]
00000000003c5264	ldp	x22, x21, [sp, #0x30]
00000000003c5268	add	sp, sp, #0x60
00000000003c526c	ret
00000000003c5270	mov	x21, x0
00000000003c5274	str	x22, [x19, #0x20]
00000000003c5278	b	0x3c5280
00000000003c527c	mov	x21, x0
00000000003c5280	ldr	x0, [x20]
00000000003c5284	cbz	x0, 0x3c5290
00000000003c5288	str	x0, [x19, #0x20]
00000000003c528c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c5290	ldrsb	w8, [x19, #0x17]
00000000003c5294	tbz	w8, #0x1f, 0x3c52a0
00000000003c5298	ldr	x0, [x19]
00000000003c529c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c52a0	mov	x0, x21
00000000003c52a4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `StyledCaptionText::MergeCaptionStyle(CaptionStyleElement const&)`

- **符号原名**：`__ZN17StyledCaptionText17MergeCaptionStyleERK19CaptionStyleElement`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：44 行

```asm
00000000003c5e10	sub	sp, sp, #0x40
00000000003c5e14	stp	x22, x21, [sp, #0x10]
00000000003c5e18	stp	x20, x19, [sp, #0x20]
00000000003c5e1c	stp	x29, x30, [sp, #0x30]
00000000003c5e20	add	x29, sp, #0x30
00000000003c5e24	ldp	x8, x9, [x0, #0x18]
00000000003c5e28	cmp	x8, x9
00000000003c5e2c	b.eq	0x3c5eac
00000000003c5e30	mov	x19, x1
00000000003c5e34	mov	x20, x0
00000000003c5e38	add	x22, x1, #0x14
00000000003c5e3c	add	x21, x8, #0x14
00000000003c5e40	ldurh	w8, [x21, #-0x12]
00000000003c5e44	cbnz	w8, 0x3c5e50
00000000003c5e48	ldrh	w8, [x19, #0x2]
00000000003c5e4c	sturh	w8, [x21, #-0x12]
00000000003c5e50	ldur	d0, [x21, #-0xc]
00000000003c5e54	fcmp	d0, #0.0
00000000003c5e58	b.ne	0x3c5e64
00000000003c5e5c	ldr	d0, [x19, #0x8]
00000000003c5e60	stur	d0, [x21, #-0xc]
00000000003c5e64	ldurb	w8, [x21, #-0x4]
00000000003c5e68	cbnz	w8, 0x3c5e74
00000000003c5e6c	ldrb	w8, [x19, #0x10]
00000000003c5e70	sturb	w8, [x21, #-0x4]
00000000003c5e74	mov	x0, sp
00000000003c5e78	mov	w1, #0x0
00000000003c5e7c	bl	__ZN7CDColorC1E11ColorMethod
00000000003c5e80	mov	x1, sp
00000000003c5e84	mov	x0, x21
00000000003c5e88	bl	__ZNK7CDColoreqERKS_
00000000003c5e8c	cbz	w0, 0x3c5e98
00000000003c5e90	ldr	q0, [x22]
00000000003c5e94	str	q0, [x21]
00000000003c5e98	ldr	x8, [x20, #0x20]
00000000003c5e9c	add	x9, x21, #0x14
00000000003c5ea0	add	x21, x21, #0x28
00000000003c5ea4	cmp	x9, x8
00000000003c5ea8	b.ne	0x3c5e40
00000000003c5eac	ldp	x29, x30, [sp, #0x30]
00000000003c5eb0	ldp	x20, x19, [sp, #0x20]
00000000003c5eb4	ldp	x22, x21, [sp, #0x10]
00000000003c5eb8	add	sp, sp, #0x40
00000000003c5ebc	ret
```

### `StyledCaptionText::RangeForCaptionStyleAt(std::__1::__wrap_iter<CaptionStyleElement const*> const&) const`

- **符号原名**：`__ZNK17StyledCaptionText22RangeForCaptionStyleAtERKNSt3__111__wrap_iterIPK19CaptionStyleElementEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：41 行

```asm
00000000003c5c1c	sub	sp, sp, #0x40
00000000003c5c20	stp	x20, x19, [sp, #0x20]
00000000003c5c24	stp	x29, x30, [sp, #0x30]
00000000003c5c28	add	x29, sp, #0x30
00000000003c5c2c	ldr	x8, [x1]
00000000003c5c30	ldrsh	x19, [x8], #0x28
00000000003c5c34	ldr	x9, [x0, #0x20]
00000000003c5c38	cmp	x8, x9
00000000003c5c3c	b.eq	0x3c5c4c
00000000003c5c40	ldrsh	x8, [x8]
00000000003c5c44	sub	x20, x8, x19
00000000003c5c48	b	0x3c5ca8
00000000003c5c4c	mov	x20, x1
00000000003c5c50	ldrsb	w8, [x0, #0x17]
00000000003c5c54	tbnz	w8, #0x1f, 0x3c5c6c
00000000003c5c58	ldr	q0, [x0]
00000000003c5c5c	str	q0, [sp]
00000000003c5c60	ldr	x8, [x0, #0x10]
00000000003c5c64	str	x8, [sp, #0x10]
00000000003c5c68	b	0x3c5c78
00000000003c5c6c	ldp	x1, x2, [x0]
00000000003c5c70	mov	x0, sp
00000000003c5c74	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003c5c78	ldrsb	w8, [sp, #0x17]
00000000003c5c7c	tbnz	w8, #0x1f, 0x3c5c94
00000000003c5c80	and	x8, x8, #0xff
00000000003c5c84	ldr	x9, [x20]
00000000003c5c88	ldrsh	x9, [x9]
00000000003c5c8c	sub	x20, x8, x9
00000000003c5c90	b	0x3c5ca8
00000000003c5c94	ldr	x8, [x20]
00000000003c5c98	ldrsh	x8, [x8]
00000000003c5c9c	ldp	x0, x9, [sp]
00000000003c5ca0	sub	x20, x9, x8
00000000003c5ca4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c5ca8	mov	x0, x19
00000000003c5cac	mov	x1, x20
00000000003c5cb0	ldp	x29, x30, [sp, #0x30]
00000000003c5cb4	ldp	x20, x19, [sp, #0x20]
00000000003c5cb8	add	sp, sp, #0x40
00000000003c5cbc	ret
```

### `StyledCaptionText::StyledCaptionText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CaptionStyleElement const&)`

- **符号原名**：`__ZN17StyledCaptionTextC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK19CaptionStyleElement`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：39 行

```asm
00000000003c52ac	stp	x22, x21, [sp, #-0x30]!
00000000003c52b0	stp	x20, x19, [sp, #0x10]
00000000003c52b4	stp	x29, x30, [sp, #0x20]
00000000003c52b8	add	x29, sp, #0x20
00000000003c52bc	mov	x20, x2
00000000003c52c0	mov	x19, x0
00000000003c52c4	ldrsb	w8, [x1, #0x17]
00000000003c52c8	tbnz	w8, #0x1f, 0x3c52e0
00000000003c52cc	ldr	q0, [x1]
00000000003c52d0	ldr	x8, [x1, #0x10]
00000000003c52d4	str	x8, [x19, #0x10]
00000000003c52d8	str	q0, [x19]
00000000003c52dc	b	0x3c52f0
00000000003c52e0	ldp	x8, x2, [x1]
00000000003c52e4	mov	x0, x19
00000000003c52e8	mov	x1, x8
00000000003c52ec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003c52f0	mov	x21, x19
00000000003c52f4	stp	xzr, xzr, [x21, #0x18]!
00000000003c52f8	str	xzr, [x21, #0x10]
00000000003c52fc	mov	x0, x21
00000000003c5300	mov	x1, x20
00000000003c5304	bl	__ZNSt3__16vectorI19CaptionStyleElementNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
00000000003c5308	ldr	x8, [x19, #0x18]
00000000003c530c	strh	wzr, [x8]
00000000003c5310	mov	x0, x19
00000000003c5314	ldp	x29, x30, [sp, #0x20]
00000000003c5318	ldp	x20, x19, [sp, #0x10]
00000000003c531c	ldp	x22, x21, [sp], #0x30
00000000003c5320	ret
00000000003c5324	mov	x20, x0
00000000003c5328	ldr	x0, [x21]
00000000003c532c	cbz	x0, 0x3c5338
00000000003c5330	str	x0, [x19, #0x20]
00000000003c5334	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c5338	mov	x0, x19
00000000003c533c	bl	__ZN17StyledCaptionTextC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK19CaptionStyleElement.cold.1
00000000003c5340	mov	x0, x20
00000000003c5344	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `StyledCaptionText::StyledCaptionText(StyledString<char> const&)`

- **符号原名**：`__ZN17StyledCaptionTextC2ERK12StyledStringIcE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
00000000003c534c	stp	x22, x21, [sp, #-0x30]!
00000000003c5350	stp	x20, x19, [sp, #0x10]
00000000003c5354	stp	x29, x30, [sp, #0x20]
00000000003c5358	add	x29, sp, #0x20
00000000003c535c	mov	x21, x1
00000000003c5360	mov	x19, x0
00000000003c5364	movi.2d	v0, #0000000000000000
00000000003c5368	stp	q0, q0, [x0, #0x10]
00000000003c536c	add	x20, x0, #0x18
00000000003c5370	add	x1, x1, #0x8
00000000003c5374	str	q0, [x0]
00000000003c5378	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000003c537c	add	x8, x21, #0x20
00000000003c5380	cmp	x20, x8
00000000003c5384	b.eq	0x3c53a8
00000000003c5388	ldp	x1, x2, [x21, #0x20]
00000000003c538c	sub	x8, x2, x1
00000000003c5390	asr	x8, x8, #3
00000000003c5394	mov	x9, #-0x3333333333333334
00000000003c5398	movk	x9, #0xcccd
00000000003c539c	mul	x3, x8, x9
00000000003c53a0	mov	x0, x20
00000000003c53a4	bl	__ZNSt3__16vectorI19CaptionStyleElementNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
00000000003c53a8	mov	x0, x19
00000000003c53ac	ldp	x29, x30, [sp, #0x20]
00000000003c53b0	ldp	x20, x19, [sp, #0x10]
00000000003c53b4	ldp	x22, x21, [sp], #0x30
00000000003c53b8	ret
00000000003c53bc	mov	x21, x0
00000000003c53c0	ldr	x0, [x20]
00000000003c53c4	cbz	x0, 0x3c53d0
00000000003c53c8	str	x0, [x19, #0x20]
00000000003c53cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c53d0	mov	x0, x19
00000000003c53d4	bl	__ZN17StyledCaptionTextC2ERK12StyledStringIcE.cold.1
00000000003c53d8	mov	x0, x21
00000000003c53dc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `StyledCaptionText::SetCaptionText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::vector<CaptionStyleElement, std::__1::allocator<CaptionStyleElement>> const&)`

- **符号原名**：`__ZN17StyledCaptionText14SetCaptionTextERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKNS0_6vectorI19CaptionStyleElementNS4_ISA_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
00000000003c5430	stp	x20, x19, [sp, #-0x20]!
00000000003c5434	stp	x29, x30, [sp, #0x10]
00000000003c5438	add	x29, sp, #0x10
00000000003c543c	mov	x20, x2
00000000003c5440	mov	x19, x0
00000000003c5444	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000003c5448	add	x0, x19, #0x18
00000000003c544c	cmp	x0, x20
00000000003c5450	b.eq	0x3c5470
00000000003c5454	ldp	x1, x2, [x20]
00000000003c5458	sub	x8, x2, x1
00000000003c545c	asr	x8, x8, #3
00000000003c5460	mov	x9, #-0x3333333333333334
00000000003c5464	movk	x9, #0xcccd
00000000003c5468	mul	x3, x8, x9
00000000003c546c	bl	__ZNSt3__16vectorI19CaptionStyleElementNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
00000000003c5470	mov	x0, x19
00000000003c5474	ldp	x29, x30, [sp, #0x10]
00000000003c5478	ldp	x20, x19, [sp], #0x20
00000000003c547c	ret
```

### `StyledCaptionText::GetCaptionStyleForTextLocation(unsigned long) const`

- **符号原名**：`__ZNK17StyledCaptionText30GetCaptionStyleForTextLocationEm`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
00000000003c5978	ldp	x10, x9, [x0, #0x18]
00000000003c597c	cmp	x9, x10
00000000003c5980	b.eq	0x3c59ac
00000000003c5984	ldrsh	x11, [x9, #-0x28]!
00000000003c5988	cmp	x11, x1
00000000003c598c	b.hi	0x3c597c
00000000003c5990	ldr	q0, [x9]
00000000003c5994	ldrb	w10, [x9, #0x10]
00000000003c5998	strb	w10, [x8, #0x10]
00000000003c599c	str	q0, [x8]
00000000003c59a0	add	x0, x8, #0x14
00000000003c59a4	add	x1, x9, #0x14
00000000003c59a8	b	__ZN7CDColorC1ERKS_
00000000003c59ac	ldr	q0, [x10]
00000000003c59b0	ldrb	w9, [x10, #0x10]
00000000003c59b4	strb	w9, [x8, #0x10]
00000000003c59b8	str	q0, [x8]
00000000003c59bc	add	x0, x8, #0x14
00000000003c59c0	add	x1, x10, #0x14
00000000003c59c4	b	__ZN7CDColorC1ERKS_
```

### `StyledCaptionText::SetCaptionStyles(std::__1::vector<CaptionStyleElement, std::__1::allocator<CaptionStyleElement>> const&)`

- **符号原名**：`__ZN17StyledCaptionText16SetCaptionStylesERKNSt3__16vectorI19CaptionStyleElementNS0_9allocatorIS2_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
00000000003c53e0	stp	x20, x19, [sp, #-0x20]!
00000000003c53e4	stp	x29, x30, [sp, #0x10]
00000000003c53e8	add	x29, sp, #0x10
00000000003c53ec	mov	x19, x0
00000000003c53f0	add	x0, x0, #0x18
00000000003c53f4	cmp	x0, x1
00000000003c53f8	b.eq	0x3c541c
00000000003c53fc	ldp	x8, x2, [x1]
00000000003c5400	sub	x9, x2, x8
00000000003c5404	asr	x9, x9, #3
00000000003c5408	mov	x10, #-0x3333333333333334
00000000003c540c	movk	x10, #0xcccd
00000000003c5410	mul	x3, x9, x10
00000000003c5414	mov	x1, x8
00000000003c5418	bl	__ZNSt3__16vectorI19CaptionStyleElementNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
00000000003c541c	mov	x0, x19
00000000003c5420	ldp	x29, x30, [sp, #0x10]
00000000003c5424	ldp	x20, x19, [sp], #0x20
00000000003c5428	ret
```

### `StyledCaptionText::~StyledCaptionText()`

- **符号原名**：`__ZN17StyledCaptionTextD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
0000000000057eb8	stp	x20, x19, [sp, #-0x20]!
0000000000057ebc	stp	x29, x30, [sp, #0x10]
0000000000057ec0	add	x29, sp, #0x10
0000000000057ec4	mov	x19, x0
0000000000057ec8	ldr	x0, [x0, #0x18]
0000000000057ecc	cbz	x0, 0x57ed8
0000000000057ed0	str	x0, [x19, #0x20]
0000000000057ed4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000057ed8	ldrsb	w8, [x19, #0x17]
0000000000057edc	tbz	w8, #0x1f, 0x57ee8
0000000000057ee0	ldr	x0, [x19]
0000000000057ee4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000057ee8	mov	x0, x19
0000000000057eec	ldp	x29, x30, [sp, #0x10]
0000000000057ef0	ldp	x20, x19, [sp], #0x20
0000000000057ef4	ret
```

### `StyledCaptionText::GetText() const`

- **符号原名**：`__ZNK17StyledCaptionText7GetTextEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
00000000003c568c	ldrsb	w9, [x0, #0x17]
00000000003c5690	tbnz	w9, #0x1f, 0x3c56a8
00000000003c5694	ldr	q0, [x0]
00000000003c5698	str	q0, [x8]
00000000003c569c	ldr	x9, [x0, #0x10]
00000000003c56a0	str	x9, [x8, #0x10]
00000000003c56a4	ret
00000000003c56a8	ldp	x1, x2, [x0]
00000000003c56ac	mov	x0, x8
00000000003c56b0	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
```

### `StyledCaptionText::GetCaptionStyles() const`

- **符号原名**：`__ZNK17StyledCaptionText16GetCaptionStylesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
00000000003c56cc	stp	xzr, xzr, [x8]
00000000003c56d0	str	xzr, [x8, #0x10]
00000000003c56d4	ldp	x1, x2, [x0, #0x18]
00000000003c56d8	sub	x9, x2, x1
00000000003c56dc	asr	x9, x9, #3
00000000003c56e0	mov	x10, #-0x3333333333333334
00000000003c56e4	movk	x10, #0xcccd
00000000003c56e8	mul	x3, x9, x10
00000000003c56ec	mov	x0, x8
00000000003c56f0	b	__ZNSt3__16vectorI19CaptionStyleElementNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
```

### `StyledCaptionText::GetNumberOfCaptionStyles() const`

- **符号原名**：`__ZNK17StyledCaptionText24GetNumberOfCaptionStylesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
00000000003c56f4	ldp	x9, x8, [x0, #0x18]
00000000003c56f8	sub	x8, x8, x9
00000000003c56fc	asr	x8, x8, #3
00000000003c5700	mov	x9, #-0x3333333333333334
00000000003c5704	movk	x9, #0xcccd
00000000003c5708	mul	x0, x8, x9
00000000003c570c	ret
```

### `StyledCaptionText::GetLength() const`

- **符号原名**：`__ZNK17StyledCaptionText9GetLengthEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
00000000003c56b4	ldrsb	w8, [x0, #0x17]
00000000003c56b8	tbnz	w8, #0x1f, 0x3c56c4
00000000003c56bc	and	x0, x8, #0xff
00000000003c56c0	ret
00000000003c56c4	ldr	x0, [x0, #0x8]
00000000003c56c8	ret
```

