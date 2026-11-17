# 类反汇编规范：`CDSpectrum`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：35

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDSpectrum::CDSpectrum(Page const*)` | 34 | Complex |
| `CDSpectrum::CDSpectrum(Page const*)` | 1 | Trivial/Inline |
| `CDSpectrum::CDSpectrum(CDSpectrum&)` | 51 | Complex |
| `CDSpectrum::CDSpectrum(CDSpectrum&)` | 1 | Trivial/Inline |
| `CDSpectrum::~CDSpectrum()` | 16 | Medium |
| `CDSpectrum::~CDSpectrum()` | 16 | Medium |
| `CDSpectrum::~CDSpectrum()` | 17 | Medium |
| `CDSpectrum::Clone() const` | 61 | Complex |
| `CDSpectrum::SetSpect(Spectrum*)` | 2 | Trivial/Inline |
| `CDSpectrum::GetSpect() const` | 3 | Trivial/Inline |
| `CDSpectrum::SetInternalRect(cs::RectTemplate<double> const&)` | 6 | Medium |
| `CDSpectrum::GetOwnBounds() const` | 8 | Medium |
| `CDSpectrum::GetSelectionLogicalBounds() const` | 5 | Medium |
| `CDSpectrum::GetSelectionInkBounds() const` | 3 | Trivial/Inline |
| `CDSpectrum::DrawLassoOverlay(CwPortBase&) const` | 99 | Complex |
| `CDSpectrum::DrawSpectrum(CwPortBase&, SXWhatToDraw) const` | 29 | Medium |
| `CDSpectrum::DrawGraphic(CwPortBase&) const` | 2 | Trivial/Inline |
| `CDSpectrum::DrawNonGraphic(CwPortBase&) const` | 2 | Trivial/Inline |
| `CDSpectrum::WillDrawWithNonGraphic() const` | 2 | Trivial/Inline |
| `CDSpectrum::WillDrawWithGraphic() const` | 2 | Trivial/Inline |
| `CDSpectrum::SetColor(CDColor const&)` | 18 | Medium |
| `CDSpectrum::ValidSetting(CDXDatumID) const` | 26 | Medium |
| `CDSpectrum::SetSelectedBySubindex(bool)` | 59 | Complex |
| `CDSpectrum::ExtractTagPairs(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>) const` | 222 | Complex |
| `CDSpectrum::IsMatchingTag(CDObjectTag const*) const` | 89 | Complex |
| `CDSpectrum::GetSelectionString() const` | 2 | Trivial/Inline |
| `CDSpectrum::GetSelectedSubobjectTags() const` | 92 | Complex |
| `CDSpectrum::DrawChildHighlightObjects(ObjectHighlighterBase const&) const` | 19 | Medium |
| `CDSpectrum::IsHitByTool(ToolID, short, cs::PointTemplate3D<double> const&, bool, bool) const` | 4 | Trivial/Inline |
| `CDSpectrum::DrawAssignmentFlag(ObjectHighlighterBase const&, std::__1::set<CDObjectTag*, std::__1::less<CDObjectTag*>, std::__1::allocator<CDObjectTag*>> const&) const` | 2 | Trivial/Inline |
| `CDSpectrum::GetSubObjectHit(cs::PointTemplate3D<double> const&) const` | 16 | Medium |
| `CDSpectrum::WillTrack(cs::PointTemplate3D<double> const&, unsigned int, bool, bool, bool, bool) const` | 14 | Medium |
| `CDSpectrum::Delete()` | 17 | Medium |
| `CDSpectrum::WriteCDX(CdSelection const&, int&) const` | 170 | Complex |
| `CDSpectrum::IsSubselectable(SubIndex const&) const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDSpectrum::ExtractTagPairs(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>) const`

- **符号原名**：`__ZNK10CDSpectrum15ExtractTagPairsENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：222 行

```asm
00000000001a880c	sub	sp, sp, #0x1d0
00000000001a8810	stp	d9, d8, [sp, #0x160]
00000000001a8814	stp	x28, x27, [sp, #0x170]
00000000001a8818	stp	x26, x25, [sp, #0x180]
00000000001a881c	stp	x24, x23, [sp, #0x190]
00000000001a8820	stp	x22, x21, [sp, #0x1a0]
00000000001a8824	stp	x20, x19, [sp, #0x1b0]
00000000001a8828	stp	x29, x30, [sp, #0x1c0]
00000000001a882c	add	x29, sp, #0x1c0
00000000001a8830	mov	x22, x1
00000000001a8834	mov	x19, x8
00000000001a8838	stp	xzr, xzr, [x8]
00000000001a883c	mov	x21, x8
00000000001a8840	str	xzr, [x21, #0x10]!
00000000001a8844	adrp	x26, 1234 ; 0x67a000
00000000001a8848	ldr	x26, [x26, #0x9e8] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000001a884c	ldr	x27, [x26]
00000000001a8850	ldr	x9, [x26, #0x18]
00000000001a8854	add	x25, sp, #0x30
00000000001a8858	add	x8, x25, #0x10
00000000001a885c	stp	x8, x9, [sp, #0x8]
00000000001a8860	add	x8, x25, #0x78
00000000001a8864	str	x8, [sp]
00000000001a8868	adrp	x8, 1234 ; 0x67a000
00000000001a886c	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000001a8870	add	x28, x8, #0x10
00000000001a8874	ldrsb	w8, [x22, #0x17]
00000000001a8878	and	x24, x8, #0xff
00000000001a887c	tbnz	w8, #0x1f, 0x1a888c
00000000001a8880	mov	x20, x22
00000000001a8884	mov	x2, x24
00000000001a8888	b	0x1a8890
00000000001a888c	ldp	x20, x2, [x22]
00000000001a8890	cmp	x2, #0x1
00000000001a8894	b.lt	0x1a8b00
00000000001a8898	add	x23, x20, x2
00000000001a889c	mov	x0, x20
00000000001a88a0	mov	w1, #0x2c
00000000001a88a4	bl	0x575e78 ; symbol stub for: _memchr
00000000001a88a8	cbz	x0, 0x1a8b00
00000000001a88ac	ldrb	w8, [x0]
00000000001a88b0	cmp	w8, #0x2c
00000000001a88b4	b.eq	0x1a88cc
00000000001a88b8	add	x0, x0, #0x1
00000000001a88bc	sub	x2, x23, x0
00000000001a88c0	cmp	x2, #0x1
00000000001a88c4	b.ge	0x1a88a0
00000000001a88c8	b	0x1a8b00
00000000001a88cc	cmp	x0, x23
00000000001a88d0	b.eq	0x1a8b00
00000000001a88d4	sub	x8, x0, x20
00000000001a88d8	cmn	x8, #0x1
00000000001a88dc	b.eq	0x1a8b00
00000000001a88e0	tbnz	w24, #0x7, 0x1a88ec
00000000001a88e4	mov	x20, x22
00000000001a88e8	b	0x1a88f0
00000000001a88ec	ldp	x20, x24, [x22]
00000000001a88f0	add	x23, x20, x24
00000000001a88f4	cmp	x24, #0x1
00000000001a88f8	b.lt	0x1a892c
00000000001a88fc	mov	x0, x20
00000000001a8900	mov	w1, #0x2c
00000000001a8904	mov	x2, x24
00000000001a8908	bl	0x575e78 ; symbol stub for: _memchr
00000000001a890c	cbz	x0, 0x1a892c
00000000001a8910	ldrb	w8, [x0]
00000000001a8914	cmp	w8, #0x2c
00000000001a8918	b.eq	0x1a8930
00000000001a891c	add	x0, x0, #0x1
00000000001a8920	sub	x24, x23, x0
00000000001a8924	cmp	x24, #0x0
00000000001a8928	b.gt	0x1a8900
00000000001a892c	mov	x0, x23
00000000001a8930	sub	x8, x0, x20
00000000001a8934	cmp	x0, x23
00000000001a8938	csinv	x3, x8, xzr, ne
00000000001a893c	sub	x0, x29, #0x80
00000000001a8940	add	x4, sp, #0x30
00000000001a8944	mov	x1, x22
00000000001a8948	mov	x2, #0x0
00000000001a894c	bl	0x575548 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000001a8950	ldrsb	w8, [x22, #0x17]
00000000001a8954	tbnz	w8, #0x1f, 0x1a8964
00000000001a8958	and	x2, x8, #0xff
00000000001a895c	mov	x20, x22
00000000001a8960	b	0x1a8968
00000000001a8964	ldp	x20, x2, [x22]
00000000001a8968	add	x23, x20, x2
00000000001a896c	cmp	x2, #0x1
00000000001a8970	b.lt	0x1a89a0
00000000001a8974	mov	x0, x20
00000000001a8978	mov	w1, #0x2c
00000000001a897c	bl	0x575e78 ; symbol stub for: _memchr
00000000001a8980	cbz	x0, 0x1a89a0
00000000001a8984	ldrb	w8, [x0]
00000000001a8988	cmp	w8, #0x2c
00000000001a898c	b.eq	0x1a89a4
00000000001a8990	add	x0, x0, #0x1
00000000001a8994	sub	x2, x23, x0
00000000001a8998	cmp	x2, #0x0
00000000001a899c	b.gt	0x1a8978
00000000001a89a0	mov	x0, x23
00000000001a89a4	sub	x8, x0, x20
00000000001a89a8	cmp	x0, x23
00000000001a89ac	csinc	x2, xzr, x8, eq
00000000001a89b0	mov	x0, x22
00000000001a89b4	mov	x1, #0x0
00000000001a89b8	bl	0x57547c ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
00000000001a89bc	add	x0, sp, #0x30
00000000001a89c0	sub	x1, x29, #0x80
00000000001a89c4	mov	w2, #0x8
00000000001a89c8	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000001a89cc	add	x0, sp, #0x30
00000000001a89d0	add	x1, sp, #0x28
00000000001a89d4	bl	0x575614 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERd
00000000001a89d8	add	x0, sp, #0x30
00000000001a89dc	add	x1, sp, #0x1f
00000000001a89e0	bl	__ZNSt3__1rsB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_istreamIT_T0_EES7_RS4_
00000000001a89e4	add	x0, sp, #0x30
00000000001a89e8	add	x1, sp, #0x20
00000000001a89ec	bl	0x575614 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERd
00000000001a89f0	ldp	d8, d9, [sp, #0x20]
00000000001a89f4	ldp	x8, x9, [x19, #0x8]
00000000001a89f8	cmp	x8, x9
00000000001a89fc	b.eq	0x1a8a0c
00000000001a8a00	stp	d9, d8, [x8], #0x10
00000000001a8a04	str	x8, [x19, #0x8]
00000000001a8a08	b	0x1a8aa8
00000000001a8a0c	ldr	x9, [x19]
00000000001a8a10	sub	x8, x8, x9
00000000001a8a14	asr	x20, x8, #4
00000000001a8a18	add	x9, x20, #0x1
00000000001a8a1c	lsr	x10, x9, #60
00000000001a8a20	cbnz	x10, 0x1a8b24
00000000001a8a24	asr	x10, x8, #3
00000000001a8a28	cmp	x10, x9
00000000001a8a2c	csel	x9, x10, x9, hi
00000000001a8a30	mov	x10, #0x7ffffffffffffff0
00000000001a8a34	cmp	x8, x10
00000000001a8a38	mov	x8, #0xfffffffffffffff
00000000001a8a3c	csel	x1, x9, x8, lo
00000000001a8a40	cbz	x1, 0x1a8a50
00000000001a8a44	mov	x0, x21
00000000001a8a48	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_4pairIddEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000001a8a4c	b	0x1a8a54
00000000001a8a50	mov	x0, #0x0
00000000001a8a54	add	x9, x0, x20, lsl #4
00000000001a8a58	stp	d9, d8, [x9]
00000000001a8a5c	ldp	x11, x8, [x19]
00000000001a8a60	mov	x10, x9
00000000001a8a64	cmp	x8, x11
00000000001a8a68	b.eq	0x1a8a8c
00000000001a8a6c	ldur	q0, [x8, #-0x10]
00000000001a8a70	stur	q0, [x10, #-0x10]
00000000001a8a74	sub	x10, x10, #0x10
00000000001a8a78	sub	x12, x8, #0x10
00000000001a8a7c	mov	x8, x12
00000000001a8a80	cmp	x12, x11
00000000001a8a84	b.ne	0x1a8a6c
00000000001a8a88	ldr	x8, [x19]
00000000001a8a8c	add	x11, x0, x1, lsl #4
00000000001a8a90	add	x9, x9, #0x10
00000000001a8a94	stp	x10, x9, [x19]
00000000001a8a98	str	x11, [x19, #0x10]
00000000001a8a9c	cbz	x8, 0x1a8aa8
00000000001a8aa0	mov	x0, x8
00000000001a8aa4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a8aa8	str	x27, [sp, #0x30]
00000000001a8aac	ldur	x8, [x27, #-0x18]
00000000001a8ab0	ldr	x9, [sp, #0x10]
00000000001a8ab4	str	x9, [x25, x8]
00000000001a8ab8	str	x28, [sp, #0x40]
00000000001a8abc	ldrsb	w8, [sp, #0x97]
00000000001a8ac0	tbz	w8, #0x1f, 0x1a8acc
00000000001a8ac4	ldr	x0, [sp, #0x80]
00000000001a8ac8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a8acc	ldr	x0, [sp, #0x8]
00000000001a8ad0	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000001a8ad4	add	x1, x26, #0x8
00000000001a8ad8	add	x0, sp, #0x30
00000000001a8adc	bl	0x575608 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
00000000001a8ae0	ldr	x0, [sp]
00000000001a8ae4	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000001a8ae8	ldursb	w8, [x29, #-0x69]
00000000001a8aec	tbz	w8, #0x1f, 0x1a8874
00000000001a8af0	sub	x8, x29, #0x80
00000000001a8af4	ldr	x0, [x8]
00000000001a8af8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a8afc	b	0x1a8874
00000000001a8b00	ldp	x29, x30, [sp, #0x1c0]
00000000001a8b04	ldp	x20, x19, [sp, #0x1b0]
00000000001a8b08	ldp	x22, x21, [sp, #0x1a0]
00000000001a8b0c	ldp	x24, x23, [sp, #0x190]
00000000001a8b10	ldp	x26, x25, [sp, #0x180]
00000000001a8b14	ldp	x28, x27, [sp, #0x170]
00000000001a8b18	ldp	d9, d8, [sp, #0x160]
00000000001a8b1c	add	sp, sp, #0x1d0
00000000001a8b20	ret
00000000001a8b24	mov	x0, x19
00000000001a8b28	bl	__ZNKSt3__16vectorINS_4pairIddEENS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
00000000001a8b2c	brk	#0x1
00000000001a8b30	b	0x1a8b4c
00000000001a8b34	b	0x1a8b4c
00000000001a8b38	b	0x1a8b3c
00000000001a8b3c	mov	x20, x0
00000000001a8b40	b	0x1a8b58
00000000001a8b44	mov	x20, x0
00000000001a8b48	b	0x1a8b6c
00000000001a8b4c	mov	x20, x0
00000000001a8b50	add	x0, sp, #0x30
00000000001a8b54	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000001a8b58	ldursb	w8, [x29, #-0x69]
00000000001a8b5c	tbz	w8, #0x1f, 0x1a8b6c
00000000001a8b60	sub	x8, x29, #0x80
00000000001a8b64	ldr	x0, [x8]
00000000001a8b68	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a8b6c	ldr	x0, [x19]
00000000001a8b70	cbz	x0, 0x1a8b7c
00000000001a8b74	str	x0, [x19, #0x8]
00000000001a8b78	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a8b7c	mov	x0, x20
00000000001a8b80	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDSpectrum::WriteCDX(CdSelection const&, int&) const`

- **符号原名**：`__ZNK10CDSpectrum8WriteCDXERK11CdSelectionRi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：170 行

```asm
00000000001a8f80	sub	sp, sp, #0x80
00000000001a8f84	stp	x26, x25, [sp, #0x30]
00000000001a8f88	stp	x24, x23, [sp, #0x40]
00000000001a8f8c	stp	x22, x21, [sp, #0x50]
00000000001a8f90	stp	x20, x19, [sp, #0x60]
00000000001a8f94	stp	x29, x30, [sp, #0x70]
00000000001a8f98	add	x29, sp, #0x70
00000000001a8f9c	mov	x20, x2
00000000001a8fa0	mov	x22, x1
00000000001a8fa4	mov	x21, x0
00000000001a8fa8	mov	w0, #0x1e0
00000000001a8fac	bl	0x5759bc ; symbol stub for: __Znwm
00000000001a8fb0	mov	x19, x0
00000000001a8fb4	ldr	w1, [x21, #0x2c]
00000000001a8fb8	bl	0x57370c ; symbol stub for: __ZN11CDXSpectrumC1Ei
00000000001a8fbc	ldr	w8, [x21, #0x28]
00000000001a8fc0	tbnz	w8, #0x1f, 0x1a8fd4
00000000001a8fc4	ldr	w9, [x19, #0xf0]
00000000001a8fc8	orr	w9, w9, #0x8
00000000001a8fcc	str	w9, [x19, #0xf0]
00000000001a8fd0	strh	w8, [x19, #0x58]
00000000001a8fd4	ldr	x8, [x21, #0x118]
00000000001a8fd8	ldr	x23, [x8, #0x8]
00000000001a8fdc	ldr	x8, [x23]
00000000001a8fe0	ldr	x8, [x8, #0x18]
00000000001a8fe4	mov	x0, x23
00000000001a8fe8	blr	x8
00000000001a8fec	str	w0, [x19, #0x150]
00000000001a8ff0	add	x8, x19, #0x138
00000000001a8ff4	ldr	q0, [x23, #0x10]
00000000001a8ff8	str	q0, [x8]
00000000001a8ffc	ldr	d0, [x23, #0x58]
00000000001a9000	rev64.2s	v0, v0
00000000001a9004	str	d0, [x19, #0x148]
00000000001a9008	ldr	x8, [x21]
00000000001a900c	ldr	x9, [x8, #0x1d0]
00000000001a9010	mov	x24, sp
00000000001a9014	mov	x8, sp
00000000001a9018	mov	x0, x21
00000000001a901c	blr	x9
00000000001a9020	add	x8, x24, #0x10
00000000001a9024	add	x9, x24, #0x18
00000000001a9028	ldr	w10, [x19, #0xf0]
00000000001a902c	orr	w10, w10, #0x4
00000000001a9030	str	w10, [x19, #0xf0]
00000000001a9034	ldp	d0, d1, [sp]
00000000001a9038	ld1.d	{ v0 }[1], [x8]
00000000001a903c	mov	x8, #0x40f0000000000000
00000000001a9040	dup.2d	v2, x8
00000000001a9044	fmul.2d	v0, v0, v2
00000000001a9048	fmov.2d	v3, #20.00000000
00000000001a904c	fdiv.2d	v0, v0, v3
00000000001a9050	fcvtzs.2d	v0, v0
00000000001a9054	ld1.d	{ v1 }[1], [x9]
00000000001a9058	fmul.2d	v1, v1, v2
00000000001a905c	fdiv.2d	v1, v1, v3
00000000001a9060	fcvtzs.2d	v1, v1
00000000001a9064	sli.2d	v0, v1, #0x20
00000000001a9068	stur	q0, [x19, #0x48]
00000000001a906c	ldr	x8, [x23]
00000000001a9070	ldr	x8, [x8, #0x40]
00000000001a9074	mov	x0, x23
00000000001a9078	blr	x8
00000000001a907c	mov	x1, x0
00000000001a9080	mov	x0, sp
00000000001a9084	bl	0x574924 ; symbol stub for: __ZN9CDXStringC1EPKc
00000000001a9088	add	x24, x19, #0x158
00000000001a908c	ldrsb	w8, [x19, #0x16f]
00000000001a9090	tbz	w8, #0x1f, 0x1a909c
00000000001a9094	ldr	x0, [x24]
00000000001a9098	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a909c	ldr	q0, [sp]
00000000001a90a0	str	q0, [x24]
00000000001a90a4	ldr	x8, [sp, #0x10]
00000000001a90a8	str	x8, [x24, #0x10]
00000000001a90ac	strb	wzr, [sp, #0x17]
00000000001a90b0	strb	wzr, [sp]
00000000001a90b4	mov	x8, sp
00000000001a90b8	add	x24, x8, #0x18
00000000001a90bc	ldr	x0, [x19, #0x170]
00000000001a90c0	cbz	x0, 0x1a90d8
00000000001a90c4	add	x25, x19, #0x170
00000000001a90c8	str	x0, [x19, #0x178]
00000000001a90cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a90d0	stp	xzr, xzr, [x25]
00000000001a90d4	str	xzr, [x25, #0x10]
00000000001a90d8	ldur	q0, [sp, #0x18]
00000000001a90dc	str	q0, [x19, #0x170]
00000000001a90e0	ldr	x8, [sp, #0x28]
00000000001a90e4	str	x8, [x19, #0x180]
00000000001a90e8	stp	xzr, xzr, [x24]
00000000001a90ec	str	xzr, [x24, #0x10]
00000000001a90f0	ldrsb	w8, [sp, #0x17]
00000000001a90f4	tbz	w8, #0x1f, 0x1a9100
00000000001a90f8	ldr	x0, [sp]
00000000001a90fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a9100	ldr	x8, [x23]
00000000001a9104	ldr	x8, [x8, #0x38]
00000000001a9108	mov	x0, x23
00000000001a910c	blr	x8
00000000001a9110	cbz	w0, 0x1a91a8
00000000001a9114	ldr	x8, [x23]
00000000001a9118	ldr	x8, [x8, #0x48]
00000000001a911c	mov	x0, x23
00000000001a9120	blr	x8
00000000001a9124	mov	x1, x0
00000000001a9128	mov	x0, sp
00000000001a912c	bl	0x574924 ; symbol stub for: __ZN9CDXStringC1EPKc
00000000001a9130	add	x24, x19, #0x188
00000000001a9134	ldrsb	w8, [x19, #0x19f]
00000000001a9138	tbz	w8, #0x1f, 0x1a9144
00000000001a913c	ldr	x0, [x24]
00000000001a9140	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a9144	ldr	q0, [sp]
00000000001a9148	str	q0, [x24]
00000000001a914c	ldr	x8, [sp, #0x10]
00000000001a9150	str	x8, [x24, #0x10]
00000000001a9154	strb	wzr, [sp, #0x17]
00000000001a9158	strb	wzr, [sp]
00000000001a915c	mov	x8, sp
00000000001a9160	add	x24, x8, #0x18
00000000001a9164	ldr	x0, [x19, #0x1a0]
00000000001a9168	cbz	x0, 0x1a9180
00000000001a916c	add	x25, x19, #0x1a0
00000000001a9170	str	x0, [x19, #0x1a8]
00000000001a9174	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a9178	stp	xzr, xzr, [x25]
00000000001a917c	str	xzr, [x25, #0x10]
00000000001a9180	ldur	q0, [sp, #0x18]
00000000001a9184	str	q0, [x19, #0x1a0]
00000000001a9188	ldr	x8, [sp, #0x28]
00000000001a918c	str	x8, [x19, #0x1b0]
00000000001a9190	stp	xzr, xzr, [x24]
00000000001a9194	str	xzr, [x24, #0x10]
00000000001a9198	ldrsb	w8, [sp, #0x17]
00000000001a919c	tbz	w8, #0x1f, 0x1a91a8
00000000001a91a0	ldr	x0, [sp]
00000000001a91a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a91a8	ldr	x0, [x23, #0x20]
00000000001a91ac	ldrsw	x8, [x23, #0x8]
00000000001a91b0	add	x2, x19, #0x1c8
00000000001a91b4	add	x1, x0, x8, lsl #3
00000000001a91b8	bl	__ZNSt3__121__unwrap_and_dispatchB8ue170006INS_10__overloadINS_11__copy_loopINS_17_ClassicAlgPolicyEEENS_14__copy_trivialEEEPKdS8_NS_20back_insert_iteratorINS_6vectorIdNS_9allocatorIdEEEEEELi0EEENS_4pairIT0_T2_EESG_T1_SH_
00000000001a91bc	mov	x0, x22
00000000001a91c0	mov	x1, x20
00000000001a91c4	mov	x2, x21
00000000001a91c8	mov	x3, x19
00000000001a91cc	bl	__Z18WriteCDObjectToCDXRK11CdSelectionRiPK8CDObjectP16CDXGraphicObject
00000000001a91d0	mov	x0, x19
00000000001a91d4	ldp	x29, x30, [sp, #0x70]
00000000001a91d8	ldp	x20, x19, [sp, #0x60]
00000000001a91dc	ldp	x22, x21, [sp, #0x50]
00000000001a91e0	ldp	x24, x23, [sp, #0x40]
00000000001a91e4	ldp	x26, x25, [sp, #0x30]
00000000001a91e8	add	sp, sp, #0x80
00000000001a91ec	ret
00000000001a91f0	b	0x1a920c
00000000001a91f4	b	0x1a920c
00000000001a91f8	mov	x20, x0
00000000001a91fc	mov	x0, x19
00000000001a9200	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a9204	b	0x1a9220
00000000001a9208	b	0x1a920c
00000000001a920c	mov	x20, x0
00000000001a9210	ldr	x8, [x19]
00000000001a9214	ldr	x8, [x8, #0x48]
00000000001a9218	mov	x0, x19
00000000001a921c	blr	x8
00000000001a9220	mov	x0, x20
00000000001a9224	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDSpectrum::DrawLassoOverlay(CwPortBase&) const`

- **符号原名**：`__ZNK10CDSpectrum16DrawLassoOverlayER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：99 行

```asm
00000000001a8450	sub	sp, sp, #0xe0
00000000001a8454	stp	x20, x19, [sp, #0xc0]
00000000001a8458	stp	x29, x30, [sp, #0xd0]
00000000001a845c	add	x29, sp, #0xd0
00000000001a8460	mov	x2, x1
00000000001a8464	mov	x19, x0
00000000001a8468	ldr	x8, [x0, #0x18]
00000000001a846c	cbz	x8, 0x1a8598
00000000001a8470	ldr	x1, [x19, #0x70]
00000000001a8474	add	x0, sp, #0x60
00000000001a8478	bl	__ZN16LassoHighlighterC1EP4PageP10CwPortBase
00000000001a847c	ldr	x8, [x19]
00000000001a8480	ldr	x8, [x8, #0xd0]
00000000001a8484	mov	x0, x19
00000000001a8488	blr	x8
00000000001a848c	ldr	x20, [x0]
00000000001a8490	ldr	x8, [x19]
00000000001a8494	ldr	x8, [x8, #0xd0]
00000000001a8498	mov	x0, x19
00000000001a849c	blr	x8
00000000001a84a0	add	x8, x0, #0x8
00000000001a84a4	cmp	x20, x8
00000000001a84a8	b.eq	0x1a8580
00000000001a84ac	ldr	x0, [x19, #0x118]
00000000001a84b0	ldr	w1, [x20, #0x1c]
00000000001a84b4	add	x8, sp, #0x40
00000000001a84b8	bl	__ZNK6SXView21GetSubselectionBoundsEi
00000000001a84bc	ldr	q0, [sp, #0x40]
00000000001a84c0	ext.16b	v0, v0, v0, #0x8
00000000001a84c4	str	q0, [sp, #0x20]
00000000001a84c8	str	xzr, [sp, #0x30]
00000000001a84cc	mov	x8, sp
00000000001a84d0	add	x0, sp, #0x60
00000000001a84d4	add	x1, sp, #0x20
00000000001a84d8	movi	d0, #0000000000000000
00000000001a84dc	bl	__ZNK17ObjectHighlighter13DrawOneHitBoxERKN2cs15PointTemplate3DIdEEd
00000000001a84e0	ldr	d0, [sp, #0x58]
00000000001a84e4	ldr	d1, [sp, #0x40]
00000000001a84e8	stp	d0, d1, [sp, #0x20]
00000000001a84ec	str	xzr, [sp, #0x30]
00000000001a84f0	mov	x8, sp
00000000001a84f4	add	x0, sp, #0x60
00000000001a84f8	add	x1, sp, #0x20
00000000001a84fc	movi	d0, #0000000000000000
00000000001a8500	bl	__ZNK17ObjectHighlighter13DrawOneHitBoxERKN2cs15PointTemplate3DIdEEd
00000000001a8504	ldur	q0, [sp, #0x48]
00000000001a8508	str	q0, [sp, #0x20]
00000000001a850c	str	xzr, [sp, #0x30]
00000000001a8510	mov	x8, sp
00000000001a8514	add	x0, sp, #0x60
00000000001a8518	add	x1, sp, #0x20
00000000001a851c	movi	d0, #0000000000000000
00000000001a8520	bl	__ZNK17ObjectHighlighter13DrawOneHitBoxERKN2cs15PointTemplate3DIdEEd
00000000001a8524	ldr	q0, [sp, #0x50]
00000000001a8528	ext.16b	v0, v0, v0, #0x8
00000000001a852c	str	q0, [sp, #0x20]
00000000001a8530	str	xzr, [sp, #0x30]
00000000001a8534	mov	x8, sp
00000000001a8538	add	x0, sp, #0x60
00000000001a853c	add	x1, sp, #0x20
00000000001a8540	movi	d0, #0000000000000000
00000000001a8544	bl	__ZNK17ObjectHighlighter13DrawOneHitBoxERKN2cs15PointTemplate3DIdEEd
00000000001a8548	ldr	x8, [x20, #0x8]
00000000001a854c	mov	x9, x20
00000000001a8550	cbz	x8, 0x1a8568
00000000001a8554	ldr	x9, [x8]
00000000001a8558	mov	x20, x8
00000000001a855c	mov	x8, x9
00000000001a8560	cbnz	x9, 0x1a8554
00000000001a8564	b	0x1a8490
00000000001a8568	ldr	x20, [x9, #0x10]
00000000001a856c	ldr	x8, [x20]
00000000001a8570	cmp	x8, x9
00000000001a8574	mov	x9, x20
00000000001a8578	b.ne	0x1a8568
00000000001a857c	b	0x1a8490
00000000001a8580	add	x0, sp, #0x60
00000000001a8584	bl	__ZN16LassoHighlighterD1Ev
00000000001a8588	ldp	x29, x30, [sp, #0xd0]
00000000001a858c	ldp	x20, x19, [sp, #0xc0]
00000000001a8590	add	sp, sp, #0xe0
00000000001a8594	ret
00000000001a8598	mov	x0, x19
00000000001a859c	mov	x1, x2
00000000001a85a0	ldp	x29, x30, [sp, #0xd0]
00000000001a85a4	ldp	x20, x19, [sp, #0xc0]
00000000001a85a8	add	sp, sp, #0xe0
00000000001a85ac	b	__ZNK8CDObject16DrawLassoOverlayER10CwPortBase
00000000001a85b0	b	0x1a85c8
00000000001a85b4	b	0x1a85c8
00000000001a85b8	b	0x1a85c8
00000000001a85bc	b	0x1a85c8
00000000001a85c0	b	0x1a85c8
00000000001a85c4	b	0x1a85c8
00000000001a85c8	mov	x19, x0
00000000001a85cc	add	x0, sp, #0x60
00000000001a85d0	bl	__ZN16LassoHighlighterD1Ev
00000000001a85d4	mov	x0, x19
00000000001a85d8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDSpectrum::GetSelectedSubobjectTags() const`

- **符号原名**：`__ZNK10CDSpectrum24GetSelectedSubobjectTagsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：92 行

```asm
00000000001a8cf0	stp	x28, x27, [sp, #-0x60]!
00000000001a8cf4	stp	x26, x25, [sp, #0x10]
00000000001a8cf8	stp	x24, x23, [sp, #0x20]
00000000001a8cfc	stp	x22, x21, [sp, #0x30]
00000000001a8d00	stp	x20, x19, [sp, #0x40]
00000000001a8d04	stp	x29, x30, [sp, #0x50]
00000000001a8d08	add	x29, sp, #0x50
00000000001a8d0c	mov	x19, x8
00000000001a8d10	str	xzr, [x8, #0x10]
00000000001a8d14	str	xzr, [x8, #0x8]!
00000000001a8d18	str	x8, [x19]
00000000001a8d1c	ldr	x26, [x0, #0xb0]
00000000001a8d20	add	x23, x0, #0xb8
00000000001a8d24	cmp	x26, x23
00000000001a8d28	b.eq	0x1a8e2c
00000000001a8d2c	mov	x20, x0
00000000001a8d30	mov	x24, #0x432f
00000000001a8d34	movk	x24, #0x2f53, lsl #16
00000000001a8d38	movk	x24, #0x4443, lsl #32
00000000001a8d3c	movk	x24, #0x612f, lsl #48
00000000001a8d40	mov	x25, #0x2f44
00000000001a8d44	movk	x25, #0x7361, lsl #16
00000000001a8d48	movk	x25, #0x6973, lsl #32
00000000001a8d4c	movk	x25, #0x6e67, lsl #48
00000000001a8d50	mov	x21, x26
00000000001a8d54	ldr	x22, [x21, #0x20]!
00000000001a8d58	ldrsb	w8, [x22, #0x25f]
00000000001a8d5c	tbnz	w8, #0x1f, 0x1a8d6c
00000000001a8d60	add	x27, x22, #0x248
00000000001a8d64	and	x8, x8, #0xff
00000000001a8d68	b	0x1a8d74
00000000001a8d6c	ldr	x27, [x22, #0x248]
00000000001a8d70	ldr	x8, [x22, #0x250]
00000000001a8d74	cmp	x8, #0xd
00000000001a8d78	b.lt	0x1a8df4
00000000001a8d7c	add	x28, x27, x8
00000000001a8d80	mov	x0, x27
00000000001a8d84	sub	x2, x8, #0xc
00000000001a8d88	mov	w1, #0x2f
00000000001a8d8c	bl	0x575e78 ; symbol stub for: _memchr
00000000001a8d90	cbz	x0, 0x1a8df4
00000000001a8d94	ldr	x8, [x0]
00000000001a8d98	eor	x8, x8, x24
00000000001a8d9c	ldur	x9, [x0, #0x5]
00000000001a8da0	eor	x9, x9, x25
00000000001a8da4	orr	x8, x8, x9
00000000001a8da8	cbz	x8, 0x1a8dc0
00000000001a8dac	add	x0, x0, #0x1
00000000001a8db0	sub	x8, x28, x0
00000000001a8db4	cmp	x8, #0xd
00000000001a8db8	b.ge	0x1a8d84
00000000001a8dbc	b	0x1a8df4
00000000001a8dc0	cmp	x0, x28
00000000001a8dc4	b.eq	0x1a8df4
00000000001a8dc8	sub	x8, x0, x27
00000000001a8dcc	cmn	x8, #0x1
00000000001a8dd0	b.eq	0x1a8df4
00000000001a8dd4	mov	x0, x20
00000000001a8dd8	mov	x1, x22
00000000001a8ddc	bl	__ZNK10CDSpectrum13IsMatchingTagEPK11CDObjectTag
00000000001a8de0	cbz	w0, 0x1a8df4
00000000001a8de4	mov	x0, x19
00000000001a8de8	mov	x1, x21
00000000001a8dec	mov	x2, x21
00000000001a8df0	bl	__ZNSt3__16__treeIP11CDObjectTagNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000001a8df4	ldr	x9, [x26, #0x8]
00000000001a8df8	cbz	x9, 0x1a8e0c
00000000001a8dfc	mov	x8, x9
00000000001a8e00	ldr	x9, [x9]
00000000001a8e04	cbnz	x9, 0x1a8dfc
00000000001a8e08	b	0x1a8e20
00000000001a8e0c	ldr	x8, [x26, #0x10]
00000000001a8e10	ldr	x9, [x8]
00000000001a8e14	cmp	x9, x26
00000000001a8e18	mov	x26, x8
00000000001a8e1c	b.ne	0x1a8e0c
00000000001a8e20	mov	x26, x8
00000000001a8e24	cmp	x8, x23
00000000001a8e28	b.ne	0x1a8d50
00000000001a8e2c	ldp	x29, x30, [sp, #0x50]
00000000001a8e30	ldp	x20, x19, [sp, #0x40]
00000000001a8e34	ldp	x22, x21, [sp, #0x30]
00000000001a8e38	ldp	x24, x23, [sp, #0x20]
00000000001a8e3c	ldp	x26, x25, [sp, #0x10]
00000000001a8e40	ldp	x28, x27, [sp], #0x60
00000000001a8e44	ret
00000000001a8e48	mov	x20, x0
00000000001a8e4c	ldr	x1, [x19, #0x8]
00000000001a8e50	mov	x0, x19
00000000001a8e54	bl	__ZNSt3__16__treeIP11CDObjectTagNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001a8e58	mov	x0, x20
00000000001a8e5c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDSpectrum::IsMatchingTag(CDObjectTag const*) const`

- **符号原名**：`__ZNK10CDSpectrum13IsMatchingTagEPK11CDObjectTag`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：89 行

```asm
00000000001a8b84	sub	sp, sp, #0x60
00000000001a8b88	stp	d9, d8, [sp, #0x30]
00000000001a8b8c	stp	x20, x19, [sp, #0x40]
00000000001a8b90	stp	x29, x30, [sp, #0x50]
00000000001a8b94	add	x29, sp, #0x50
00000000001a8b98	mov	x19, x1
00000000001a8b9c	mov	x20, x0
00000000001a8ba0	ldr	x8, [x0]
00000000001a8ba4	ldr	x8, [x8, #0x70]
00000000001a8ba8	blr	x8
00000000001a8bac	tbnz	w0, #0x1f, 0x1a8ca0
00000000001a8bb0	ldr	x8, [x20, #0x118]
00000000001a8bb4	ldr	x8, [x8, #0x8]
00000000001a8bb8	ldp	x8, x9, [x8, #0x60]
00000000001a8bbc	sub	x9, x9, x8
00000000001a8bc0	asr	x9, x9, #3
00000000001a8bc4	mov	x10, #-0x5555555555555556
00000000001a8bc8	movk	x10, #0xaaab
00000000001a8bcc	mul	x9, x9, x10
00000000001a8bd0	cmp	x9, w0, uxtw
00000000001a8bd4	b.ls	0x1a8ca0
00000000001a8bd8	mov	w9, w0
00000000001a8bdc	mov	w10, #0x18
00000000001a8be0	madd	x8, x9, x10, x8
00000000001a8be4	ldp	d8, d9, [x8, #0x8]
00000000001a8be8	mov	x0, x19
00000000001a8bec	bl	__ZNK11CDObjectTag14GetStringValueEv
00000000001a8bf0	ldrsb	w8, [x0, #0x17]
00000000001a8bf4	tbnz	w8, #0x1f, 0x1a8c0c
00000000001a8bf8	ldr	q0, [x0]
00000000001a8bfc	ldr	x8, [x0, #0x10]
00000000001a8c00	str	x8, [sp, #0x10]
00000000001a8c04	str	q0, [sp]
00000000001a8c08	b	0x1a8c18
00000000001a8c0c	ldp	x1, x2, [x0]
00000000001a8c10	mov	x0, sp
00000000001a8c14	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001a8c18	add	x8, sp, #0x18
00000000001a8c1c	mov	x1, sp
00000000001a8c20	bl	__ZNK10CDSpectrum15ExtractTagPairsENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001a8c24	ldrsb	w8, [sp, #0x17]
00000000001a8c28	tbz	w8, #0x1f, 0x1a8c34
00000000001a8c2c	ldr	x0, [sp]
00000000001a8c30	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a8c34	ldp	x0, x8, [sp, #0x18]
00000000001a8c38	cmp	x0, x8
00000000001a8c3c	b.eq	0x1a8c94
00000000001a8c40	fcmp	d9, d8
00000000001a8c44	fcsel	d0, d9, d8, mi
00000000001a8c48	fcmp	d8, d9
00000000001a8c4c	fcsel	d1, d9, d8, mi
00000000001a8c50	add	x9, x0, #0x8
00000000001a8c54	mov	x10, x9
00000000001a8c58	ldr	d2, [x10, #-0x8]!
00000000001a8c5c	ldr	d3, [x9]
00000000001a8c60	fcmp	d2, d3
00000000001a8c64	fcsel	d4, d3, d2, mi
00000000001a8c68	fcmp	d4, d0
00000000001a8c6c	b.mi	0x1a8c84
00000000001a8c70	fcmp	d3, d2
00000000001a8c74	csel	x10, x9, x10, mi
00000000001a8c78	ldr	d2, [x10]
00000000001a8c7c	fcmp	d2, d1
00000000001a8c80	b.le	0x1a8cb8
00000000001a8c84	add	x10, x9, #0x8
00000000001a8c88	add	x9, x9, #0x10
00000000001a8c8c	cmp	x10, x8
00000000001a8c90	b.ne	0x1a8c54
00000000001a8c94	cbz	x0, 0x1a8ca0
00000000001a8c98	str	x0, [sp, #0x20]
00000000001a8c9c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a8ca0	mov	w0, #0x0
00000000001a8ca4	ldp	x29, x30, [sp, #0x50]
00000000001a8ca8	ldp	x20, x19, [sp, #0x40]
00000000001a8cac	ldp	d9, d8, [sp, #0x30]
00000000001a8cb0	add	sp, sp, #0x60
00000000001a8cb4	ret
00000000001a8cb8	cbz	x0, 0x1a8cc4
00000000001a8cbc	str	x0, [sp, #0x20]
00000000001a8cc0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a8cc4	mov	w0, #0x1
00000000001a8cc8	b	0x1a8ca4
00000000001a8ccc	mov	x19, x0
00000000001a8cd0	ldrsb	w8, [sp, #0x17]
00000000001a8cd4	tbz	w8, #0x1f, 0x1a8ce0
00000000001a8cd8	ldr	x0, [sp]
00000000001a8cdc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a8ce0	mov	x0, x19
00000000001a8ce4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDSpectrum::Clone() const`

- **符号原名**：`__ZNK10CDSpectrum5CloneEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：61 行

```asm
00000000001a82f0	sub	sp, sp, #0x50
00000000001a82f4	stp	x22, x21, [sp, #0x20]
00000000001a82f8	stp	x20, x19, [sp, #0x30]
00000000001a82fc	stp	x29, x30, [sp, #0x40]
00000000001a8300	add	x29, sp, #0x40
00000000001a8304	mov	x19, x0
00000000001a8308	ldr	x0, [x0, #0x70]
00000000001a830c	adrp	x8, 1000 ; 0x590000
00000000001a8310	add	x8, x8, #0xd94
00000000001a8314	ldr	w1, [x8]
00000000001a8318	bl	__ZN4Page14MakeCDSpectrumEi
00000000001a831c	mov	x20, x0
00000000001a8320	ldr	x8, [x19]
00000000001a8324	ldr	x9, [x8, #0x1d0]
00000000001a8328	mov	x8, sp
00000000001a832c	mov	x0, x19
00000000001a8330	blr	x9
00000000001a8334	ldr	x8, [x20]
00000000001a8338	ldr	x8, [x8, #0x440]
00000000001a833c	mov	x1, sp
00000000001a8340	mov	x0, x20
00000000001a8344	blr	x8
00000000001a8348	mov	x0, x19
00000000001a834c	bl	__ZNK8CDObject14IsErrorIgnoredEv
00000000001a8350	mov	x1, x0
00000000001a8354	mov	x0, x20
00000000001a8358	bl	__ZN8CDObject15SetIgnoreErrorsEb
00000000001a835c	ldr	x0, [x20, #0x118]
00000000001a8360	cbz	x0, 0x1a8370
00000000001a8364	ldr	x8, [x0]
00000000001a8368	ldr	x8, [x8, #0x8]
00000000001a836c	blr	x8
00000000001a8370	mov	w0, #0xb8
00000000001a8374	bl	0x5759bc ; symbol stub for: __Znwm
00000000001a8378	mov	x21, x0
00000000001a837c	ldr	x2, [x19, #0x118]
00000000001a8380	mov	x1, x19
00000000001a8384	bl	__ZN6SXViewC1EP10CDSpectrumPS_
00000000001a8388	str	x21, [x20, #0x118]
00000000001a838c	ldr	x8, [x19, #0x118]
00000000001a8390	ldr	x0, [x8, #0x8]
00000000001a8394	ldr	x8, [x0]
00000000001a8398	ldr	x8, [x8, #0x10]
00000000001a839c	blr	x8
00000000001a83a0	mov	x1, x0
00000000001a83a4	mov	x0, x21
00000000001a83a8	bl	__ZN6SXView9AddObjectEP8Spectrum
00000000001a83ac	add	x1, x19, #0x98
00000000001a83b0	mov	x0, x20
00000000001a83b4	bl	__ZN8CDObject15SetDrawSettingsERKNSt3__13mapI10CDXDatumID9CDVariantNS0_4lessIS2_EENS0_9allocatorINS0_4pairIKS2_S3_EEEEEE
00000000001a83b8	mov	x0, x20
00000000001a83bc	ldp	x29, x30, [sp, #0x40]
00000000001a83c0	ldp	x20, x19, [sp, #0x30]
00000000001a83c4	ldp	x22, x21, [sp, #0x20]
00000000001a83c8	add	sp, sp, #0x50
00000000001a83cc	ret
00000000001a83d0	mov	x19, x0
00000000001a83d4	mov	x0, x21
00000000001a83d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a83dc	mov	x0, x19
00000000001a83e0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDSpectrum::SetSelectedBySubindex(bool)`

- **符号原名**：`__ZN10CDSpectrum21SetSelectedBySubindexEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
00000000001a8720	stp	x20, x19, [sp, #-0x20]!
00000000001a8724	stp	x29, x30, [sp, #0x10]
00000000001a8728	add	x29, sp, #0x10
00000000001a872c	mov	x20, x1
00000000001a8730	mov	x19, x0
00000000001a8734	ldr	x8, [x0]
00000000001a8738	ldr	x8, [x8, #0x70]
00000000001a873c	blr	x8
00000000001a8740	cmn	w0, #0x1
00000000001a8744	b.eq	0x1a8778
00000000001a8748	cbz	w20, 0x1a8794
00000000001a874c	ldr	x8, [x19]
00000000001a8750	ldr	x8, [x8, #0x70]
00000000001a8754	mov	x0, x19
00000000001a8758	blr	x8
00000000001a875c	mov	x1, x0
00000000001a8760	ldr	x8, [x19]
00000000001a8764	ldr	x2, [x8, #0xf0]
00000000001a8768	mov	x0, x19
00000000001a876c	ldp	x29, x30, [sp, #0x10]
00000000001a8770	ldp	x20, x19, [sp], #0x20
00000000001a8774	br	x2
00000000001a8778	ldr	x1, [x19, #0x10]!
00000000001a877c	sub	x0, x19, #0x8
00000000001a8780	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000001a8784	stp	x19, xzr, [x19, #-0x8]
00000000001a8788	str	xzr, [x19, #0x8]
00000000001a878c	strb	wzr, [x19, #0x10]
00000000001a8790	b	0x1a87e4
00000000001a8794	ldr	x8, [x19]
00000000001a8798	ldr	x8, [x8, #0x70]
00000000001a879c	mov	x0, x19
00000000001a87a0	blr	x8
00000000001a87a4	ldr	x9, [x19, #0x10]!
00000000001a87a8	cbz	x9, 0x1a87e4
00000000001a87ac	sub	x8, x19, #0x8
00000000001a87b0	mov	x20, x19
00000000001a87b4	ldr	w10, [x9, #0x1c]
00000000001a87b8	add	x11, x9, #0x8
00000000001a87bc	cmp	w10, w0
00000000001a87c0	csel	x10, x11, x9, lt
00000000001a87c4	csel	x20, x20, x9, lt
00000000001a87c8	ldr	x9, [x10]
00000000001a87cc	cbnz	x9, 0x1a87b4
00000000001a87d0	cmp	x20, x19
00000000001a87d4	b.eq	0x1a87e4
00000000001a87d8	ldr	w9, [x20, #0x1c]
00000000001a87dc	cmp	w0, w9
00000000001a87e0	b.ge	0x1a87f0
00000000001a87e4	ldp	x29, x30, [sp, #0x10]
00000000001a87e8	ldp	x20, x19, [sp], #0x20
00000000001a87ec	ret
00000000001a87f0	mov	x0, x8
00000000001a87f4	mov	x1, x20
00000000001a87f8	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE21__remove_node_pointerEPNS_11__tree_nodeIiPvEE
00000000001a87fc	mov	x0, x20
00000000001a8800	ldp	x29, x30, [sp, #0x10]
00000000001a8804	ldp	x20, x19, [sp], #0x20
00000000001a8808	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `CDSpectrum::CDSpectrum(CDSpectrum&)`

- **符号原名**：`__ZN10CDSpectrumC2ERS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：51 行

```asm
00000000001a815c	sub	sp, sp, #0x50
00000000001a8160	stp	x22, x21, [sp, #0x20]
00000000001a8164	stp	x20, x19, [sp, #0x30]
00000000001a8168	stp	x29, x30, [sp, #0x40]
00000000001a816c	add	x29, sp, #0x40
00000000001a8170	mov	x20, x1
00000000001a8174	mov	x19, x0
00000000001a8178	ldr	x1, [x1, #0x70]
00000000001a817c	bl	__ZN8CDObjectC2EP4Page
00000000001a8180	str	xzr, [x0, #0x110]
00000000001a8184	movi.2d	v0, #0000000000000000
00000000001a8188	stp	q0, q0, [x0, #0xf0]
00000000001a818c	adrp	x8, 1250 ; 0x68a000
00000000001a8190	add	x8, x8, #0x790
00000000001a8194	str	x8, [x0]
00000000001a8198	mov	w0, #0xb8
00000000001a819c	bl	0x5759bc ; symbol stub for: __Znwm
00000000001a81a0	mov	x21, x0
00000000001a81a4	ldr	x2, [x20, #0x118]
00000000001a81a8	mov	x1, x19
00000000001a81ac	bl	__ZN6SXViewC1EP10CDSpectrumPS_
00000000001a81b0	str	x21, [x19, #0x118]
00000000001a81b4	ldr	x8, [x20]
00000000001a81b8	ldr	x9, [x8, #0x1d0]
00000000001a81bc	mov	x8, sp
00000000001a81c0	mov	x0, x20
00000000001a81c4	blr	x9
00000000001a81c8	ldr	x8, [x19]
00000000001a81cc	ldr	x8, [x8, #0x440]
00000000001a81d0	mov	x1, sp
00000000001a81d4	mov	x0, x19
00000000001a81d8	blr	x8
00000000001a81dc	add	x1, x20, #0x98
00000000001a81e0	mov	x0, x19
00000000001a81e4	bl	__ZN8CDObject15SetDrawSettingsERKNSt3__13mapI10CDXDatumID9CDVariantNS0_4lessIS2_EENS0_9allocatorINS0_4pairIKS2_S3_EEEEEE
00000000001a81e8	mov	x0, x19
00000000001a81ec	ldp	x29, x30, [sp, #0x40]
00000000001a81f0	ldp	x20, x19, [sp, #0x30]
00000000001a81f4	ldp	x22, x21, [sp, #0x20]
00000000001a81f8	add	sp, sp, #0x50
00000000001a81fc	ret
00000000001a8200	mov	x20, x0
00000000001a8204	mov	x0, x21
00000000001a8208	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a820c	b	0x1a8218
00000000001a8210	b	0x1a8214
00000000001a8214	mov	x20, x0
00000000001a8218	mov	x0, x19
00000000001a821c	bl	__ZN8CDObjectD2Ev
00000000001a8220	mov	x0, x20
00000000001a8224	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDSpectrum::CDSpectrum(Page const*)`

- **符号原名**：`__ZN10CDSpectrumC2EPK4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
00000000001a80d0	stp	x22, x21, [sp, #-0x30]!
00000000001a80d4	stp	x20, x19, [sp, #0x10]
00000000001a80d8	stp	x29, x30, [sp, #0x20]
00000000001a80dc	add	x29, sp, #0x20
00000000001a80e0	mov	x19, x0
00000000001a80e4	bl	__ZN8CDObjectC2EP4Page
00000000001a80e8	str	xzr, [x0, #0x110]
00000000001a80ec	adrp	x8, 1250 ; 0x68a000
00000000001a80f0	add	x8, x8, #0x790
00000000001a80f4	str	x8, [x0]
00000000001a80f8	stp	xzr, xzr, [x0, #0xf0]
00000000001a80fc	adrp	x8, 999 ; 0x58f000
00000000001a8100	ldr	q0, [x8, #0x760]
00000000001a8104	str	q0, [x0, #0x100]
00000000001a8108	mov	w0, #0xb8
00000000001a810c	bl	0x5759bc ; symbol stub for: __Znwm
00000000001a8110	mov	x20, x0
00000000001a8114	mov	x1, x19
00000000001a8118	bl	__ZN6SXViewC1EP10CDSpectrum
00000000001a811c	str	x20, [x19, #0x118]
00000000001a8120	mov	x0, x19
00000000001a8124	ldp	x29, x30, [sp, #0x20]
00000000001a8128	ldp	x20, x19, [sp, #0x10]
00000000001a812c	ldp	x22, x21, [sp], #0x30
00000000001a8130	ret
00000000001a8134	mov	x21, x0
00000000001a8138	mov	x0, x20
00000000001a813c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a8140	b	0x1a8148
00000000001a8144	mov	x21, x0
00000000001a8148	mov	x0, x19
00000000001a814c	bl	__ZN8CDObjectD2Ev
00000000001a8150	mov	x0, x21
00000000001a8154	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDSpectrum::DrawSpectrum(CwPortBase&, SXWhatToDraw) const`

- **符号原名**：`__ZNK10CDSpectrum12DrawSpectrumER10CwPortBase12SXWhatToDraw`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
00000000001a85dc	sub	sp, sp, #0x40
00000000001a85e0	stp	x20, x19, [sp, #0x20]
00000000001a85e4	stp	x29, x30, [sp, #0x30]
00000000001a85e8	add	x29, sp, #0x30
00000000001a85ec	ldrb	w8, [x0, #0x3c]
00000000001a85f0	cbz	w8, 0x1a8628
00000000001a85f4	mov	x3, x2
00000000001a85f8	ldr	x0, [x0, #0x118]
00000000001a85fc	mov	x8, sp
00000000001a8600	add	x8, x8, #0x8
00000000001a8604	mov	w9, #0x1
00000000001a8608	strb	w9, [sp, #0x18]
00000000001a860c	stp	xzr, xzr, [sp, #0x8]
00000000001a8610	str	x8, [sp]
00000000001a8614	mov	x2, sp
00000000001a8618	bl	__ZN6SXView7RepaintER10CwPortBaseRK8SubIndex12SXWhatToDraw
00000000001a861c	ldr	x1, [sp, #0x8]
00000000001a8620	mov	x0, sp
00000000001a8624	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000001a8628	ldp	x29, x30, [sp, #0x30]
00000000001a862c	ldp	x20, x19, [sp, #0x20]
00000000001a8630	add	sp, sp, #0x40
00000000001a8634	ret
00000000001a8638	mov	x19, x0
00000000001a863c	ldr	x1, [sp, #0x8]
00000000001a8640	mov	x0, sp
00000000001a8644	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000001a8648	mov	x0, x19
00000000001a864c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDSpectrum::ValidSetting(CDXDatumID) const`

- **符号原名**：`__ZNK10CDSpectrum12ValidSettingE10CDXDatumID`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：26 行

```asm
00000000001a86b8	stp	x20, x19, [sp, #-0x20]!
00000000001a86bc	stp	x29, x30, [sp, #0x10]
00000000001a86c0	add	x29, sp, #0x10
00000000001a86c4	mov	x19, x1
00000000001a86c8	mov	x20, x0
00000000001a86cc	sub	w8, w1, #0x806
00000000001a86d0	cmp	w8, #0x19
00000000001a86d4	b.hs	0x1a86e8
00000000001a86d8	mov	w9, #0x3
00000000001a86dc	movk	w9, #0x150, lsl #16
00000000001a86e0	lsr	w8, w9, w8
00000000001a86e4	tbnz	w8, #0x0, 0x1a8710
00000000001a86e8	mov	x0, x20
00000000001a86ec	bl	__ZNK8CDObject9IsUndoingEv
00000000001a86f0	tbnz	w0, #0x0, 0x1a8704
00000000001a86f4	ldr	x8, [x20, #0x18]
00000000001a86f8	cbz	x8, 0x1a8704
00000000001a86fc	mov	w0, #0x0
00000000001a8700	b	0x1a8714
00000000001a8704	cmp	w19, #0x301
00000000001a8708	cset	w0, eq
00000000001a870c	b	0x1a8714
00000000001a8710	mov	w0, #0x1
00000000001a8714	ldp	x29, x30, [sp, #0x10]
00000000001a8718	ldp	x20, x19, [sp], #0x20
00000000001a871c	ret
```

### `CDSpectrum::DrawChildHighlightObjects(ObjectHighlighterBase const&) const`

- **符号原名**：`__ZNK10CDSpectrum25DrawChildHighlightObjectsERK21ObjectHighlighterBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
00000000001a8e60	stp	x20, x19, [sp, #-0x20]!
00000000001a8e64	stp	x29, x30, [sp, #0x10]
00000000001a8e68	add	x29, sp, #0x10
00000000001a8e6c	mov	x19, x1
00000000001a8e70	mov	x20, x0
00000000001a8e74	ldr	x8, [x0]
00000000001a8e78	ldr	x8, [x8, #0x70]
00000000001a8e7c	blr	x8
00000000001a8e80	cmn	w0, #0x1
00000000001a8e84	b.eq	0x1a8ea0
00000000001a8e88	ldr	x0, [x20, #0x118]
00000000001a8e8c	cbz	x0, 0x1a8ea0
00000000001a8e90	mov	x1, x19
00000000001a8e94	ldp	x29, x30, [sp, #0x10]
00000000001a8e98	ldp	x20, x19, [sp], #0x20
00000000001a8e9c	b	__ZN6SXView15HighlightObjectERK21ObjectHighlighterBase
00000000001a8ea0	ldp	x29, x30, [sp, #0x10]
00000000001a8ea4	ldp	x20, x19, [sp], #0x20
00000000001a8ea8	ret
```

### `CDSpectrum::SetColor(CDColor const&)`

- **符号原名**：`__ZN10CDSpectrum8SetColorERK7CDColor`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
00000000001a8670	stp	x20, x19, [sp, #-0x20]!
00000000001a8674	stp	x29, x30, [sp, #0x10]
00000000001a8678	add	x29, sp, #0x10
00000000001a867c	mov	x19, x1
00000000001a8680	mov	x20, x0
00000000001a8684	bl	__ZNK8CDObject9IsUndoingEv
00000000001a8688	tbnz	w0, #0x0, 0x1a86a4
00000000001a868c	ldr	x8, [x20, #0x18]
00000000001a8690	cbz	x8, 0x1a86a4
00000000001a8694	mov	w0, #0x5
00000000001a8698	ldp	x29, x30, [sp, #0x10]
00000000001a869c	ldp	x20, x19, [sp], #0x20
00000000001a86a0	b	__Z17PlayMacAlertSounds
00000000001a86a4	mov	x0, x20
00000000001a86a8	mov	x1, x19
00000000001a86ac	ldp	x29, x30, [sp, #0x10]
00000000001a86b0	ldp	x20, x19, [sp], #0x20
00000000001a86b4	b	__ZN8CDObject8SetColorERK7CDColor
```

### `CDSpectrum::~CDSpectrum()`

- **符号原名**：`__ZN10CDSpectrumD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000001a82ac	stp	x20, x19, [sp, #-0x20]!
00000000001a82b0	stp	x29, x30, [sp, #0x10]
00000000001a82b4	add	x29, sp, #0x10
00000000001a82b8	mov	x19, x0
00000000001a82bc	adrp	x8, 1250 ; 0x68a000
00000000001a82c0	add	x8, x8, #0x790
00000000001a82c4	str	x8, [x0]
00000000001a82c8	ldr	x0, [x0, #0x118]
00000000001a82cc	cbz	x0, 0x1a82dc
00000000001a82d0	ldr	x8, [x0]
00000000001a82d4	ldr	x8, [x8, #0x8]
00000000001a82d8	blr	x8
00000000001a82dc	mov	x0, x19
00000000001a82e0	bl	__ZN8CDObjectD2Ev
00000000001a82e4	ldp	x29, x30, [sp, #0x10]
00000000001a82e8	ldp	x20, x19, [sp], #0x20
00000000001a82ec	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `CDSpectrum::Delete()`

- **符号原名**：`__ZN10CDSpectrum6DeleteEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000001a8f3c	stp	x20, x19, [sp, #-0x20]!
00000000001a8f40	stp	x29, x30, [sp, #0x10]
00000000001a8f44	add	x29, sp, #0x10
00000000001a8f48	mov	x19, x0
00000000001a8f4c	ldr	x8, [x0]
00000000001a8f50	ldr	x8, [x8, #0xd8]
00000000001a8f54	blr	x8
00000000001a8f58	ldr	x8, [x0, #0x10]
00000000001a8f5c	cbz	x8, 0x1a8f70
00000000001a8f60	mov	w0, #0x5
00000000001a8f64	ldp	x29, x30, [sp, #0x10]
00000000001a8f68	ldp	x20, x19, [sp], #0x20
00000000001a8f6c	b	__Z17PlayMacAlertSounds
00000000001a8f70	mov	x0, x19
00000000001a8f74	ldp	x29, x30, [sp, #0x10]
00000000001a8f78	ldp	x20, x19, [sp], #0x20
00000000001a8f7c	b	__ZN8CDObject6DeleteEv
```

### `CDSpectrum::~CDSpectrum()`

- **符号原名**：`__ZN10CDSpectrumD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000001a822c	stp	x20, x19, [sp, #-0x20]!
00000000001a8230	stp	x29, x30, [sp, #0x10]
00000000001a8234	add	x29, sp, #0x10
00000000001a8238	mov	x19, x0
00000000001a823c	adrp	x8, 1250 ; 0x68a000
00000000001a8240	add	x8, x8, #0x790
00000000001a8244	str	x8, [x0]
00000000001a8248	ldr	x0, [x0, #0x118]
00000000001a824c	cbz	x0, 0x1a825c
00000000001a8250	ldr	x8, [x0]
00000000001a8254	ldr	x8, [x8, #0x8]
00000000001a8258	blr	x8
00000000001a825c	mov	x0, x19
00000000001a8260	ldp	x29, x30, [sp, #0x10]
00000000001a8264	ldp	x20, x19, [sp], #0x20
00000000001a8268	b	__ZN8CDObjectD2Ev
```

### `CDSpectrum::~CDSpectrum()`

- **符号原名**：`__ZN10CDSpectrumD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000001a826c	stp	x20, x19, [sp, #-0x20]!
00000000001a8270	stp	x29, x30, [sp, #0x10]
00000000001a8274	add	x29, sp, #0x10
00000000001a8278	mov	x19, x0
00000000001a827c	adrp	x8, 1250 ; 0x68a000
00000000001a8280	add	x8, x8, #0x790
00000000001a8284	str	x8, [x0]
00000000001a8288	ldr	x0, [x0, #0x118]
00000000001a828c	cbz	x0, 0x1a829c
00000000001a8290	ldr	x8, [x0]
00000000001a8294	ldr	x8, [x8, #0x8]
00000000001a8298	blr	x8
00000000001a829c	mov	x0, x19
00000000001a82a0	ldp	x29, x30, [sp, #0x10]
00000000001a82a4	ldp	x20, x19, [sp], #0x20
00000000001a82a8	b	__ZN8CDObjectD2Ev
```

### `CDSpectrum::GetSubObjectHit(cs::PointTemplate3D<double> const&) const`

- **符号原名**：`__ZNK10CDSpectrum15GetSubObjectHitERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000001a8ec4	sub	sp, sp, #0x30
00000000001a8ec8	stp	x29, x30, [sp, #0x20]
00000000001a8ecc	add	x29, sp, #0x20
00000000001a8ed0	ldr	x0, [x0, #0x118]
00000000001a8ed4	cbz	x0, 0x1a8ef4
00000000001a8ed8	ldr	q0, [x1]
00000000001a8edc	str	q0, [sp]
00000000001a8ee0	ldr	d0, [x1, #0x10]
00000000001a8ee4	str	d0, [sp, #0x10]
00000000001a8ee8	mov	x1, sp
00000000001a8eec	bl	__ZNK6SXView15GetSubObjectHitEN2cs15PointTemplate3DIdEE
00000000001a8ef0	b	0x1a8ef8
00000000001a8ef4	mov	w0, #-0x1
00000000001a8ef8	ldp	x29, x30, [sp, #0x20]
00000000001a8efc	add	sp, sp, #0x30
00000000001a8f00	ret
```

### `CDSpectrum::WillTrack(cs::PointTemplate3D<double> const&, unsigned int, bool, bool, bool, bool) const`

- **符号原名**：`__ZNK10CDSpectrum9WillTrackERKN2cs15PointTemplate3DIdEEjbbbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
00000000001a8f04	cmp	w2, #0x2
00000000001a8f08	b.lo	0x1a8f2c
00000000001a8f0c	stp	x29, x30, [sp, #-0x10]!
00000000001a8f10	mov	x29, sp
00000000001a8f14	ldr	x8, [x0]
00000000001a8f18	ldr	x8, [x8, #0x2c0]
00000000001a8f1c	blr	x8
00000000001a8f20	cmn	w0, #0x1
00000000001a8f24	ldp	x29, x30, [sp], #0x10
00000000001a8f28	b.eq	0x1a8f34
00000000001a8f2c	mov	w0, #0x0
00000000001a8f30	ret
00000000001a8f34	mov	w0, #0x1
00000000001a8f38	ret
```

### `CDSpectrum::GetOwnBounds() const`

- **符号原名**：`__ZNK10CDSpectrum12GetOwnBoundsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
00000000001a8410	mov	x9, x0
00000000001a8414	ldr	x0, [x0, #0x118]
00000000001a8418	cbz	x0, 0x1a8428
00000000001a841c	ldr	x9, [x0]
00000000001a8420	ldr	x1, [x9, #0x18]
00000000001a8424	br	x1
00000000001a8428	mov	x0, x9
00000000001a842c	b	__ZNK15CDPictLikeThing12GetOwnBoundsEv
```

### `CDSpectrum::SetInternalRect(cs::RectTemplate<double> const&)`

- **符号原名**：`__ZN10CDSpectrum15SetInternalRectERKN2cs12RectTemplateIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
00000000001a83f8	ldp	q0, q1, [x1]
00000000001a83fc	stp	q0, q1, [x0, #0xf0]
00000000001a8400	ldr	x0, [x0, #0x118]
00000000001a8404	cbz	x0, 0x1a840c
00000000001a8408	b	__ZN6SXView25RecalculateSubwindowSizesEv
00000000001a840c	ret
```

### `CDSpectrum::GetSelectionLogicalBounds() const`

- **符号原名**：`__ZNK10CDSpectrum25GetSelectionLogicalBoundsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000001a8430	ldr	x9, [x0, #0x118]
00000000001a8434	cbz	x9, 0x1a8440
00000000001a8438	mov	x0, x9
00000000001a843c	b	__ZNK6SXView21GetSubselectionBoundsEv
00000000001a8440	b	__ZNK8CDObject16GetLogicalBoundsEv
```

