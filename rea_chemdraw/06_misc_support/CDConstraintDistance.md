# 类反汇编规范：`CDConstraintDistance`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：16

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDConstraintDistance::GetTagRect(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, double, double*, std::__1::vector<double, std::__1::allocator<double>>*, std::__1::vector<CDText*, std::__1::allocator<CDText*>>*) const` | 55 | Complex |
| `CDConstraintDistance::CalcTags() const` | 337 | Complex |
| `CDConstraintDistance::IsLegalRange(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 101 | Complex |
| `CDConstraintDistance::Validate() const` | 64 | Complex |
| `CDConstraintDistance::GetOwnBounds() const` | 44 | Complex |
| `CDConstraintDistance::DrawGraphic(CwPortBase&) const` | 108 | Complex |
| `CDConstraintDistance::IsInPolygon(CwPoly const&) const` | 17 | Medium |
| `CDConstraintDistance::Near(cs::PointTemplate3D<double> const&) const` | 50 | Complex |
| `CDConstraintDistance::HighlightObject(ObjectHighlighterBase const&) const` | 24 | Medium |
| `CDConstraintDistance::IsLegalTagTextWithExplanation(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 33 | Complex |
| `CDConstraintDistance::~CDConstraintDistance()` | 1 | Trivial/Inline |
| `CDConstraintDistance::~CDConstraintDistance()` | 5 | Medium |
| `CDConstraintDistance::IsEditableTag(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 19 | Medium |
| `CDConstraintDistance::GetPos() const` | 14 | Medium |
| `CDConstraintDistance::GetConstraintType() const` | 2 | Trivial/Inline |
| `CDConstraintDistance::MinBasisObjects() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDConstraintDistance::CalcTags() const`

- **符号原名**：`__ZNK20CDConstraintDistance8CalcTagsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：337 行

```asm
0000000000065540	sub	sp, sp, #0xe0
0000000000065544	stp	d11, d10, [sp, #0x70]
0000000000065548	stp	d9, d8, [sp, #0x80]
000000000006554c	stp	x26, x25, [sp, #0x90]
0000000000065550	stp	x24, x23, [sp, #0xa0]
0000000000065554	stp	x22, x21, [sp, #0xb0]
0000000000065558	stp	x20, x19, [sp, #0xc0]
000000000006555c	stp	x29, x30, [sp, #0xd0]
0000000000065560	add	x29, sp, #0xd0
0000000000065564	ldp	x9, x8, [x0, #0x100]
0000000000065568	sub	x8, x8, x9
000000000006556c	cmp	x8, #0x10
0000000000065570	b.ne	0x659ac
0000000000065574	mov	x19, x0
0000000000065578	add	x0, sp, #0x60
000000000006557c	mov	x1, x19
0000000000065580	bl	__ZN12UndoDisablerC1EPK8CDObject
0000000000065584	adrp	x1, 1457 ; 0x616000
0000000000065588	add	x1, x1, #0x3b8 ; literal pool for: "distance"
000000000006558c	add	x0, sp, #0x48
0000000000065590	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000065594	add	x1, sp, #0x48
0000000000065598	mov	x0, x19
000000000006559c	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000655a0	mov	x20, x0
00000000000655a4	ldrsb	w8, [sp, #0x5f]
00000000000655a8	tbz	w8, #0x1f, 0x655b4
00000000000655ac	ldr	x0, [sp, #0x48]
00000000000655b0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000655b4	ldp	d8, d9, [x19, #0x118]
00000000000655b8	adrp	x8, 1556 ; 0x679000
00000000000655bc	ldr	x8, [x8, #0x570] ; literal pool symbol address: __ZN2cs15kSymbolAngstromE
00000000000655c0	ldr	x1, [x8]
00000000000655c4	add	x0, sp, #0x30
00000000000655c8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000655cc	add	x8, sp, #0x48
00000000000655d0	add	x0, sp, #0x30
00000000000655d4	fmov	d0, d8
00000000000655d8	fmov	d1, d9
00000000000655dc	bl	0x5742d0 ; symbol stub for: __ZN2cs17BuildNumericRangeEddRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000655e0	ldrsb	w8, [sp, #0x47]
00000000000655e4	tbz	w8, #0x1f, 0x655f0
00000000000655e8	ldr	x0, [sp, #0x30]
00000000000655ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000655f0	add	x1, sp, #0x48
00000000000655f4	mov	x0, x20
00000000000655f8	bl	__Z16NewTagTextNeededP11CDObjectTagRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000000655fc	cbz	w0, 0x65638
0000000000065600	adrp	x1, 1457 ; 0x616000
0000000000065604	add	x1, x1, #0x3b8 ; literal pool for: "distance"
0000000000065608	add	x0, sp, #0x30
000000000006560c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000065610	add	x2, sp, #0x30
0000000000065614	add	x3, sp, #0x48
0000000000065618	mov	x0, x19
000000000006561c	mov	x1, x20
0000000000065620	bl	__Z10NewTagTextPK8CDObjectP11CDObjectTagRKNSt3__112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEESC_
0000000000065624	mov	x20, x0
0000000000065628	ldrsb	w8, [sp, #0x47]
000000000006562c	tbz	w8, #0x1f, 0x65638
0000000000065630	ldr	x0, [sp, #0x30]
0000000000065634	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000065638	stp	xzr, xzr, [sp, #0x30]
000000000006563c	str	xzr, [sp, #0x40]
0000000000065640	cbz	x20, 0x6569c
0000000000065644	ldrb	w8, [x20, #0x3c]
0000000000065648	cbz	w8, 0x6569c
000000000006564c	add	x8, sp, #0x30
0000000000065650	add	x0, x8, #0x10
0000000000065654	mov	w1, #0x1
0000000000065658	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP11CDObjectTagEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000006565c	add	x9, x0, x1, lsl #3
0000000000065660	mov	x10, x0
0000000000065664	str	x20, [x10], #0x8
0000000000065668	ldp	x11, x8, [sp, #0x30]
000000000006566c	cmp	x8, x11
0000000000065670	b.eq	0x65688
0000000000065674	ldr	x12, [x8, #-0x8]!
0000000000065678	str	x12, [x0, #-0x8]!
000000000006567c	cmp	x8, x11
0000000000065680	b.ne	0x65674
0000000000065684	ldr	x8, [sp, #0x30]
0000000000065688	stp	x0, x10, [sp, #0x30]
000000000006568c	str	x9, [sp, #0x40]
0000000000065690	cbz	x8, 0x6569c
0000000000065694	mov	x0, x8
0000000000065698	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000006569c	ldr	x25, [x19, #0xb0]
00000000000656a0	add	x21, x19, #0xb8
00000000000656a4	cmp	x25, x21
00000000000656a8	b.eq	0x657e4
00000000000656ac	add	x8, sp, #0x30
00000000000656b0	add	x20, x8, #0x10
00000000000656b4	mov	x22, #0x6964
00000000000656b8	movk	x22, #0x7473, lsl #16
00000000000656bc	movk	x22, #0x6e61, lsl #32
00000000000656c0	movk	x22, #0x6563, lsl #48
00000000000656c4	mov	x23, #0x7ffffffffffffff8
00000000000656c8	mov	x24, #0x1fffffffffffffff
00000000000656cc	ldr	x8, [x25, #0x20]
00000000000656d0	ldrb	w9, [x8, #0x3c]
00000000000656d4	cbz	w9, 0x657ac
00000000000656d8	add	x9, x8, #0x248
00000000000656dc	ldrsb	w10, [x8, #0x25f]
00000000000656e0	tbnz	w10, #0x1f, 0x656f0
00000000000656e4	cmp	w10, #0x8
00000000000656e8	b.eq	0x65700
00000000000656ec	b	0x6570c
00000000000656f0	ldr	x10, [x8, #0x250]
00000000000656f4	cmp	x10, #0x8
00000000000656f8	b.ne	0x6570c
00000000000656fc	ldr	x9, [x9]
0000000000065700	ldr	x9, [x9]
0000000000065704	cmp	x9, x22
0000000000065708	b.eq	0x657ac
000000000006570c	ldp	x9, x10, [sp, #0x38]
0000000000065710	cmp	x9, x10
0000000000065714	b.eq	0x65724
0000000000065718	str	x8, [x9], #0x8
000000000006571c	str	x9, [sp, #0x38]
0000000000065720	b	0x657ac
0000000000065724	ldr	x10, [sp, #0x30]
0000000000065728	sub	x9, x9, x10
000000000006572c	asr	x26, x9, #3
0000000000065730	add	x10, x26, #0x1
0000000000065734	lsr	x11, x10, #61
0000000000065738	cbnz	x11, 0x659d0
000000000006573c	asr	x11, x9, #2
0000000000065740	cmp	x11, x10
0000000000065744	csel	x10, x11, x10, hi
0000000000065748	cmp	x9, x23
000000000006574c	csel	x1, x10, x24, lo
0000000000065750	cbz	x1, 0x65764
0000000000065754	mov	x0, x20
0000000000065758	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP11CDObjectTagEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000006575c	ldr	x8, [x25, #0x20]
0000000000065760	b	0x65768
0000000000065764	mov	x0, #0x0
0000000000065768	add	x9, x0, x26, lsl #3
000000000006576c	mov	x10, x9
0000000000065770	str	x8, [x10], #0x8
0000000000065774	ldp	x11, x8, [sp, #0x30]
0000000000065778	cmp	x8, x11
000000000006577c	b.eq	0x65794
0000000000065780	ldr	x12, [x8, #-0x8]!
0000000000065784	str	x12, [x9, #-0x8]!
0000000000065788	cmp	x8, x11
000000000006578c	b.ne	0x65780
0000000000065790	ldr	x8, [sp, #0x30]
0000000000065794	add	x11, x0, x1, lsl #3
0000000000065798	stp	x9, x10, [sp, #0x30]
000000000006579c	str	x11, [sp, #0x40]
00000000000657a0	cbz	x8, 0x657ac
00000000000657a4	mov	x0, x8
00000000000657a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000657ac	ldr	x9, [x25, #0x8]
00000000000657b0	cbz	x9, 0x657c4
00000000000657b4	mov	x8, x9
00000000000657b8	ldr	x9, [x9]
00000000000657bc	cbnz	x9, 0x657b4
00000000000657c0	b	0x657d8
00000000000657c4	ldr	x8, [x25, #0x10]
00000000000657c8	ldr	x9, [x8]
00000000000657cc	cmp	x9, x25
00000000000657d0	mov	x25, x8
00000000000657d4	b.ne	0x657c4
00000000000657d8	mov	x25, x8
00000000000657dc	cmp	x8, x21
00000000000657e0	b.ne	0x656cc
00000000000657e4	ldrb	w8, [sp, #0x5f]
00000000000657e8	sxtb	w9, w8
00000000000657ec	ldr	x10, [sp, #0x50]
00000000000657f0	cmp	w9, #0x0
00000000000657f4	csel	x8, x10, x8, lt
00000000000657f8	cbnz	x8, 0x65808
00000000000657fc	ldp	x0, x8, [sp, #0x30]
0000000000065800	cmp	x0, x8
0000000000065804	b.eq	0x65988
0000000000065808	stp	xzr, xzr, [sp, #0x18]
000000000006580c	str	xzr, [sp, #0x28]
0000000000065810	add	x8, sp, #0x18
0000000000065814	add	x20, x8, #0x10
0000000000065818	ldp	d9, d8, [x19, #0x140]
000000000006581c	ldp	d10, d11, [x19, #0x158]
0000000000065820	mov	x0, x20
0000000000065824	mov	w1, #0x1
0000000000065828	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIdEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000006582c	mov	x21, x0
0000000000065830	mov	x22, x1
0000000000065834	fsub	d0, d8, d11
0000000000065838	fsub	d1, d9, d10
000000000006583c	bl	0x575b54 ; symbol stub for: _atan2
0000000000065840	ldp	x0, x8, [sp, #0x18]
0000000000065844	add	x23, x21, x22, lsl #3
0000000000065848	mov	x22, x21
000000000006584c	str	d0, [x22], #0x8
0000000000065850	cmp	x8, x0
0000000000065854	b.eq	0x65864
0000000000065858	ldr	d0, [x8, #-0x8]!
000000000006585c	str	d0, [x21, #-0x8]!
0000000000065860	b	0x65850
0000000000065864	stp	x21, x22, [sp, #0x18]
0000000000065868	str	x23, [sp, #0x28]
000000000006586c	cbz	x0, 0x65878
0000000000065870	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000065874	ldp	x22, x23, [sp, #0x20]
0000000000065878	ldp	d1, d0, [x19, #0x158]
000000000006587c	ldp	d3, d2, [x19, #0x140]
0000000000065880	fsub	d0, d0, d2
0000000000065884	fsub	d1, d1, d3
0000000000065888	bl	0x575b54 ; symbol stub for: _atan2
000000000006588c	fmov	d8, d0
0000000000065890	cmp	x22, x23
0000000000065894	b.hs	0x658a4
0000000000065898	str	d8, [x22], #0x8
000000000006589c	str	x22, [sp, #0x20]
00000000000658a0	b	0x6592c
00000000000658a4	ldr	x0, [sp, #0x18]
00000000000658a8	sub	x8, x22, x0
00000000000658ac	asr	x21, x8, #3
00000000000658b0	add	x8, x21, #0x1
00000000000658b4	lsr	x9, x8, #61
00000000000658b8	cbnz	x9, 0x659dc
00000000000658bc	mov	x9, #0x7ffffffffffffff8
00000000000658c0	sub	x10, x23, x0
00000000000658c4	asr	x11, x10, #2
00000000000658c8	cmp	x11, x8
00000000000658cc	csel	x8, x11, x8, hi
00000000000658d0	cmp	x10, x9
00000000000658d4	mov	x9, #0x1fffffffffffffff
00000000000658d8	csel	x1, x8, x9, lo
00000000000658dc	cbz	x1, 0x658f4
00000000000658e0	mov	x0, x20
00000000000658e4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIdEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000000658e8	mov	x8, x0
00000000000658ec	ldp	x0, x22, [sp, #0x18]
00000000000658f0	b	0x658f8
00000000000658f4	mov	x8, #0x0
00000000000658f8	add	x9, x8, x21, lsl #3
00000000000658fc	add	x8, x8, x1, lsl #3
0000000000065900	mov	x10, x9
0000000000065904	str	d8, [x10], #0x8
0000000000065908	cmp	x22, x0
000000000006590c	b.eq	0x6591c
0000000000065910	ldr	d0, [x22, #-0x8]!
0000000000065914	str	d0, [x9, #-0x8]!
0000000000065918	b	0x65908
000000000006591c	stp	x9, x10, [sp, #0x18]
0000000000065920	str	x8, [sp, #0x28]
0000000000065924	cbz	x0, 0x6592c
; ... (truncated 87 instructions)
```

### `CDConstraintDistance::DrawGraphic(CwPortBase&) const`

- **符号原名**：`__ZNK20CDConstraintDistance11DrawGraphicER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：108 行

```asm
000000000017e0dc	sub	sp, sp, #0x50
000000000017e0e0	stp	x24, x23, [sp, #0x10]
000000000017e0e4	stp	x22, x21, [sp, #0x20]
000000000017e0e8	stp	x20, x19, [sp, #0x30]
000000000017e0ec	stp	x29, x30, [sp, #0x40]
000000000017e0f0	add	x29, sp, #0x40
000000000017e0f4	mov	x19, x1
000000000017e0f8	mov	x21, x0
000000000017e0fc	ldr	x8, [x0]
000000000017e100	ldr	x8, [x8, #0xb8]
000000000017e104	blr	x8
000000000017e108	ldr	x8, [x21, #0x70]
000000000017e10c	ldr	x1, [x8, #0x8]
000000000017e110	mov	x0, sp
000000000017e114	bl	__ZN12UndoDisablerC1EP12DocumentBase
000000000017e118	mov	w0, #0x240
000000000017e11c	bl	0x5759bc ; symbol stub for: __Znwm
000000000017e120	mov	x20, x0
000000000017e124	ldr	x1, [x21, #0x70]
000000000017e128	bl	__ZN7CDArrowC1EPK4Page
000000000017e12c	ldr	x8, [x20]
000000000017e130	ldr	x8, [x8, #0x4a8]
000000000017e134	mov	x0, x20
000000000017e138	mov	w1, #0x1
000000000017e13c	blr	x8
000000000017e140	add	x1, x21, #0x98
000000000017e144	mov	x0, x20
000000000017e148	bl	__ZN8CDObject15SetDrawSettingsERKNSt3__13mapI10CDXDatumID9CDVariantNS0_4lessIS2_EENS0_9allocatorINS0_4pairIKS2_S3_EEEEEE
000000000017e14c	add	x23, x21, #0x140
000000000017e150	add	x22, x21, #0x158
000000000017e154	mov	x0, x20
000000000017e158	mov	x1, x23
000000000017e15c	mov	x2, x22
000000000017e160	bl	__ZN7CDArrow14SetStartAndEndERKN2cs15PointTemplate3DIdEES4_
000000000017e164	ldr	x8, [x20]
000000000017e168	ldr	x8, [x8, #0x240]
000000000017e16c	mov	x0, x20
000000000017e170	mov	x1, x19
000000000017e174	blr	x8
000000000017e178	ldr	d0, [x21, #0x128]
000000000017e17c	ldr	d1, [x21, #0x140]
000000000017e180	fcmp	d0, d1
000000000017e184	b.ne	0x17e1a8
000000000017e188	ldr	d0, [x21, #0x130]
000000000017e18c	ldr	d1, [x21, #0x148]
000000000017e190	fcmp	d0, d1
000000000017e194	b.ne	0x17e1a8
000000000017e198	ldr	d0, [x21, #0x138]
000000000017e19c	ldr	d1, [x21, #0x150]
000000000017e1a0	fcmp	d0, d1
000000000017e1a4	b.eq	0x17e1cc
000000000017e1a8	add	x1, x21, #0x128
000000000017e1ac	mov	x0, x20
000000000017e1b0	mov	x2, x23
000000000017e1b4	bl	__ZN7CDArrow14SetStartAndEndERKN2cs15PointTemplate3DIdEES4_
000000000017e1b8	ldr	x8, [x20]
000000000017e1bc	ldr	x8, [x8, #0x240]
000000000017e1c0	mov	x0, x20
000000000017e1c4	mov	x1, x19
000000000017e1c8	blr	x8
000000000017e1cc	ldr	d0, [x21, #0x170]
000000000017e1d0	ldr	d1, [x21, #0x158]
000000000017e1d4	fcmp	d0, d1
000000000017e1d8	b.ne	0x17e1fc
000000000017e1dc	ldr	d0, [x21, #0x178]
000000000017e1e0	ldr	d1, [x21, #0x160]
000000000017e1e4	fcmp	d0, d1
000000000017e1e8	b.ne	0x17e1fc
000000000017e1ec	ldr	d0, [x21, #0x180]
000000000017e1f0	ldr	d1, [x21, #0x168]
000000000017e1f4	fcmp	d0, d1
000000000017e1f8	b.eq	0x17e220
000000000017e1fc	add	x2, x21, #0x170
000000000017e200	mov	x0, x20
000000000017e204	mov	x1, x22
000000000017e208	bl	__ZN7CDArrow14SetStartAndEndERKN2cs15PointTemplate3DIdEES4_
000000000017e20c	ldr	x8, [x20]
000000000017e210	ldr	x8, [x8, #0x240]
000000000017e214	mov	x0, x20
000000000017e218	mov	x1, x19
000000000017e21c	blr	x8
000000000017e220	ldr	x8, [x20]
000000000017e224	ldr	x8, [x8, #0x8]
000000000017e228	mov	x0, x20
000000000017e22c	blr	x8
000000000017e230	mov	x0, sp
000000000017e234	bl	__ZN12UndoDisablerD1Ev
000000000017e238	ldp	x29, x30, [sp, #0x40]
000000000017e23c	ldp	x20, x19, [sp, #0x30]
000000000017e240	ldp	x22, x21, [sp, #0x20]
000000000017e244	ldp	x24, x23, [sp, #0x10]
000000000017e248	add	sp, sp, #0x50
000000000017e24c	ret
000000000017e250	mov	x19, x0
000000000017e254	mov	x0, x20
000000000017e258	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000017e25c	b	0x17e27c
000000000017e260	mov	x19, x0
000000000017e264	b	0x17e27c
000000000017e268	mov	x19, x0
000000000017e26c	ldr	x8, [x20]
000000000017e270	ldr	x8, [x8, #0x8]
000000000017e274	mov	x0, x20
000000000017e278	blr	x8
000000000017e27c	mov	x0, sp
000000000017e280	bl	__ZN12UndoDisablerD1Ev
000000000017e284	mov	x0, x19
000000000017e288	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDConstraintDistance::IsLegalRange(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN20CDConstraintDistance12IsLegalRangeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：101 行

```asm
000000000017d73c	sub	sp, sp, #0x50
000000000017d740	stp	x20, x19, [sp, #0x30]
000000000017d744	stp	x29, x30, [sp, #0x40]
000000000017d748	add	x29, sp, #0x40
000000000017d74c	ldrb	w8, [x0, #0x17]
000000000017d750	sxtb	w9, w8
000000000017d754	ldr	x10, [x0, #0x8]
000000000017d758	cmp	w9, #0x0
000000000017d75c	csel	x8, x10, x8, lt
000000000017d760	cbz	x8, 0x17d7b0
000000000017d764	stp	xzr, xzr, [sp, #0x8]
000000000017d768	str	xzr, [sp, #0x18]
000000000017d76c	sub	x1, x29, #0x18
000000000017d770	add	x2, sp, #0x20
000000000017d774	add	x3, sp, #0x8
000000000017d778	mov	x4, #0x0
000000000017d77c	bl	0x5742dc ; symbol stub for: __ZN2cs17ParseNumericRangeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPdS9_PS6_Pb
000000000017d780	tst	w0, #0xfffffffd
000000000017d784	b.ne	0x17d798
000000000017d788	ldr	d0, [sp, #0x20]
000000000017d78c	ldur	d1, [x29, #-0x18]
000000000017d790	fcmp	d0, d1
000000000017d794	b.pl	0x17d7c8
000000000017d798	mov	w19, #0x0
000000000017d79c	ldrsb	w8, [sp, #0x1f]
000000000017d7a0	tbz	w8, #0x1f, 0x17d7b4
000000000017d7a4	ldr	x0, [sp, #0x8]
000000000017d7a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000017d7ac	b	0x17d7b4
000000000017d7b0	mov	w19, #0x0
000000000017d7b4	mov	x0, x19
000000000017d7b8	ldp	x29, x30, [sp, #0x40]
000000000017d7bc	ldp	x20, x19, [sp, #0x30]
000000000017d7c0	add	sp, sp, #0x50
000000000017d7c4	ret
000000000017d7c8	ldrb	w9, [sp, #0x1f]
000000000017d7cc	sxtb	w8, w9
000000000017d7d0	ldr	x10, [sp, #0x10]
000000000017d7d4	cmp	w8, #0x0
000000000017d7d8	csel	x9, x10, x9, lt
000000000017d7dc	cbz	x9, 0x17d890
000000000017d7e0	adrp	x9, 1276 ; 0x679000
000000000017d7e4	ldr	x9, [x9, #0x570] ; literal pool symbol address: __ZN2cs15kSymbolAngstromE
000000000017d7e8	ldr	x1, [x9]
000000000017d7ec	ldr	x9, [sp, #0x8]
000000000017d7f0	cmp	w8, #0x0
000000000017d7f4	add	x8, sp, #0x8
000000000017d7f8	csel	x0, x9, x8, lt
000000000017d7fc	mov	w2, #0x1
000000000017d800	bl	0x57427c ; symbol stub for: __ZN2cs14str_startsWithEPKcS1_NS_11csMatchCaseE
000000000017d804	tbnz	w0, #0x0, 0x17d890
000000000017d808	ldrb	w8, [sp, #0x1f]
000000000017d80c	sxtb	w9, w8
000000000017d810	ldp	x10, x11, [sp, #0x8]
000000000017d814	add	x11, x10, x11
000000000017d818	add	x12, sp, #0x8
000000000017d81c	add	x13, x12, x8
000000000017d820	cmp	w9, #0x0
000000000017d824	csel	x19, x11, x13, lt
000000000017d828	csel	x20, x10, x12, lt
000000000017d82c	cmp	x20, x19
000000000017d830	b.eq	0x17d84c
000000000017d834	ldrsb	w0, [x20]
000000000017d838	bl	0x575ae8 ; symbol stub for: ___tolower
000000000017d83c	strb	w0, [x20], #0x1
000000000017d840	cmp	x20, x19
000000000017d844	b.ne	0x17d834
000000000017d848	ldrb	w8, [sp, #0x1f]
000000000017d84c	tbnz	w8, #0x7, 0x17d860
000000000017d850	cmp	w8, #0x1
000000000017d854	b.ne	0x17d87c
000000000017d858	add	x8, sp, #0x8
000000000017d85c	b	0x17d870
000000000017d860	ldr	x8, [sp, #0x10]
000000000017d864	cmp	x8, #0x1
000000000017d868	b.ne	0x17d87c
000000000017d86c	ldr	x8, [sp, #0x8]
000000000017d870	ldrb	w8, [x8]
000000000017d874	cmp	w8, #0x61
000000000017d878	b.eq	0x17d890
000000000017d87c	adrp	x1, 1182 ; 0x61b000
000000000017d880	add	x1, x1, #0xb80 ; literal pool for: "angstroms"
000000000017d884	add	x0, sp, #0x8
000000000017d888	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
000000000017d88c	tbz	w0, #0x0, 0x17d898
000000000017d890	mov	w19, #0x1
000000000017d894	b	0x17d79c
000000000017d898	adrp	x1, 1182 ; 0x61b000
000000000017d89c	add	x1, x1, #0xb8a ; literal pool for: "angstrom"
000000000017d8a0	add	x0, sp, #0x8
000000000017d8a4	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
000000000017d8a8	mov	x19, x0
000000000017d8ac	b	0x17d79c
000000000017d8b0	b	0x17d8b4
000000000017d8b4	mov	x19, x0
000000000017d8b8	ldrsb	w8, [sp, #0x1f]
000000000017d8bc	tbz	w8, #0x1f, 0x17d8c8
000000000017d8c0	ldr	x0, [sp, #0x8]
000000000017d8c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000017d8c8	mov	x0, x19
000000000017d8cc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDConstraintDistance::Validate() const`

- **符号原名**：`__ZNK20CDConstraintDistance8ValidateEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：64 行

```asm
000000000017df2c	sub	sp, sp, #0x70
000000000017df30	stp	d13, d12, [sp, #0x20]
000000000017df34	stp	d11, d10, [sp, #0x30]
000000000017df38	stp	d9, d8, [sp, #0x40]
000000000017df3c	stp	x20, x19, [sp, #0x50]
000000000017df40	stp	x29, x30, [sp, #0x60]
000000000017df44	add	x29, sp, #0x60
000000000017df48	ldrb	w8, [x0, #0x39]
000000000017df4c	cbnz	w8, 0x17e010
000000000017df50	mov	x19, x0
000000000017df54	ldp	x9, x8, [x0, #0x100]
000000000017df58	sub	x8, x8, x9
000000000017df5c	cmp	x8, #0x10
000000000017df60	b.ne	0x17e008
000000000017df64	add	x0, x19, #0x100
000000000017df68	add	x2, x19, #0x140
000000000017df6c	ldp	d13, d12, [x19, #0x140]
000000000017df70	add	x20, x19, #0x158
000000000017df74	ldp	d11, d10, [x19, #0x150]
000000000017df78	add	x1, x19, #0x128
000000000017df7c	add	x4, x19, #0x170
000000000017df80	ldp	d9, d8, [x19, #0x160]
000000000017df84	mov	x3, x20
000000000017df88	bl	__Z24CalcPointsFromGeometriesRKNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEEERN2cs15PointTemplate3DIdEESB_SB_SB_
000000000017df8c	ldr	d0, [x19, #0x140]
000000000017df90	fcmp	d0, d13
000000000017df94	b.ne	0x17dfd4
000000000017df98	ldr	d0, [x19, #0x148]
000000000017df9c	fcmp	d0, d12
000000000017dfa0	b.ne	0x17dfd4
000000000017dfa4	ldr	d0, [x19, #0x150]
000000000017dfa8	fcmp	d0, d11
000000000017dfac	b.ne	0x17dfd4
000000000017dfb0	ldr	d0, [x20]
000000000017dfb4	fcmp	d0, d10
000000000017dfb8	b.ne	0x17dfd4
000000000017dfbc	ldr	d0, [x19, #0x160]
000000000017dfc0	fcmp	d0, d9
000000000017dfc4	b.ne	0x17dfd4
000000000017dfc8	ldr	d0, [x19, #0x168]
000000000017dfcc	fcmp	d0, d8
000000000017dfd0	b.eq	0x17dff8
000000000017dfd4	ldr	x20, [x19, #0x70]
000000000017dfd8	ldr	x8, [x19]
000000000017dfdc	ldr	x9, [x8, #0x1d0]
000000000017dfe0	mov	x8, sp
000000000017dfe4	mov	x0, x19
000000000017dfe8	blr	x9
000000000017dfec	mov	x1, sp
000000000017dff0	mov	x0, x20
000000000017dff4	bl	__ZNK4Page11InvalWindowERKN2cs12RectTemplateIdEE
000000000017dff8	ldr	x8, [x19]
000000000017dffc	ldr	x8, [x8, #0x450]
000000000017e000	mov	x0, x19
000000000017e004	blr	x8
000000000017e008	mov	x0, x19
000000000017e00c	bl	__ZNK8CDObject8ValidateEv
000000000017e010	ldp	x29, x30, [sp, #0x60]
000000000017e014	ldp	x20, x19, [sp, #0x50]
000000000017e018	ldp	d9, d8, [sp, #0x40]
000000000017e01c	ldp	d11, d10, [sp, #0x30]
000000000017e020	ldp	d13, d12, [sp, #0x20]
000000000017e024	add	sp, sp, #0x70
000000000017e028	ret
```

### `CDConstraintDistance::GetTagRect(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, double, double*, std::__1::vector<double, std::__1::allocator<double>>*, std::__1::vector<CDText*, std::__1::allocator<CDText*>>*) const`

- **符号原名**：`__ZNK20CDConstraintDistance10GetTagRectERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEdPdPNS0_6vectorIdNS4_IdEEEEPNSA_IP6CDTextNS4_ISF_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：55 行

```asm
000000000006425c	sub	sp, sp, #0x90
0000000000064260	stp	d11, d10, [sp, #0x50]
0000000000064264	stp	d9, d8, [sp, #0x60]
0000000000064268	stp	x20, x19, [sp, #0x70]
000000000006426c	stp	x29, x30, [sp, #0x80]
0000000000064270	add	x29, sp, #0x80
0000000000064274	mov	x1, x2
0000000000064278	fmov	d8, d0
000000000006427c	mov	x19, x0
0000000000064280	mov	x20, x8
0000000000064284	add	x8, x0, #0x158
0000000000064288	ldr	d0, [x0, #0x150]
000000000006428c	ldr	d1, [x0, #0x168]
0000000000064290	fadd	d0, d0, d1
0000000000064294	fmov	d1, #0.50000000
0000000000064298	fmul	d0, d0, d1
000000000006429c	ldr	q1, [x0, #0x140]
00000000000642a0	ldr	q2, [x8]
00000000000642a4	fadd.2d	v1, v1, v2
00000000000642a8	fmov.2d	v2, #0.50000000
00000000000642ac	fmul.2d	v1, v1, v2
00000000000642b0	str	q1, [sp]
00000000000642b4	str	q1, [sp, #0x30]
00000000000642b8	str	d0, [sp, #0x40]
00000000000642bc	add	x0, sp, #0x30
00000000000642c0	mov	x2, x3
00000000000642c4	mov	x3, x4
00000000000642c8	bl	__Z11GetTagThetaRKN2cs15PointTemplate3DIdEEPdPNSt3__16vectorIdNS5_9allocatorIdEEEEPNS6_IP6CDTextNS7_ISC_EEEE
00000000000642cc	fmov	d9, d0
00000000000642d0	mov	x0, x19
00000000000642d4	bl	__ZNK8CDObject18GetInternToleranceEv
00000000000642d8	fmov	d10, d0
00000000000642dc	mov	x0, x19
00000000000642e0	bl	__ZNK8CDObject14GetPropLineWidEv
00000000000642e4	fcmp	d10, d0
00000000000642e8	fcsel	d0, d0, d10, mi
00000000000642ec	dup.2d	v0, v0[0]
00000000000642f0	ldr	q2, [sp]
00000000000642f4	fsub.2d	v1, v2, v0
00000000000642f8	ext.16b	v1, v1, v1, #0x8
00000000000642fc	fadd.2d	v0, v0, v2
0000000000064300	ext.16b	v0, v0, v0, #0x8
0000000000064304	stp	q1, q0, [sp, #0x10]
0000000000064308	add	x1, sp, #0x10
000000000006430c	mov	x8, x20
0000000000064310	mov	x0, x19
0000000000064314	fmov	d0, d8
0000000000064318	fmov	d1, d9
000000000006431c	bl	__ZNK8CDObject10GetTagRectEdRKN2cs12RectTemplateIdEEd
0000000000064320	ldp	x29, x30, [sp, #0x80]
0000000000064324	ldp	x20, x19, [sp, #0x70]
0000000000064328	ldp	d9, d8, [sp, #0x60]
000000000006432c	ldp	d11, d10, [sp, #0x50]
0000000000064330	add	sp, sp, #0x90
0000000000064334	ret
```

### `CDConstraintDistance::Near(cs::PointTemplate3D<double> const&) const`

- **符号原名**：`__ZNK20CDConstraintDistance4NearERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：50 行

```asm
000000000017e2d0	stp	d9, d8, [sp, #-0x30]!
000000000017e2d4	stp	x20, x19, [sp, #0x10]
000000000017e2d8	stp	x29, x30, [sp, #0x20]
000000000017e2dc	add	x29, sp, #0x20
000000000017e2e0	mov	x19, x1
000000000017e2e4	mov	x20, x0
000000000017e2e8	bl	__ZNK8CDObject18GetInternToleranceEv
000000000017e2ec	fmov	d8, d0
000000000017e2f0	ldr	d0, [x19]
000000000017e2f4	ldr	d2, [x20, #0x140]
000000000017e2f8	ldr	d4, [x20, #0x158]
000000000017e2fc	fcmp	d2, d4
000000000017e300	fcsel	d1, d4, d2, mi
000000000017e304	fadd	d1, d8, d1
000000000017e308	fcmp	d0, d1
000000000017e30c	b.gt	0x17e370
000000000017e310	ldr	d1, [x19, #0x8]
000000000017e314	ldr	d3, [x20, #0x148]
000000000017e318	ldr	d5, [x20, #0x160]
000000000017e31c	fcmp	d3, d5
000000000017e320	fcsel	d6, d5, d3, mi
000000000017e324	fadd	d6, d8, d6
000000000017e328	fcmp	d1, d6
000000000017e32c	b.gt	0x17e370
000000000017e330	add	x1, x20, #0x140
000000000017e334	add	x2, x20, #0x158
000000000017e338	fcmp	d4, d2
000000000017e33c	csel	x8, x2, x1, mi
000000000017e340	ldr	d2, [x8]
000000000017e344	fsub	d2, d2, d8
000000000017e348	fcmp	d0, d2
000000000017e34c	b.mi	0x17e370
000000000017e350	add	x8, x20, #0x148
000000000017e354	add	x9, x20, #0x160
000000000017e358	fcmp	d5, d3
000000000017e35c	csel	x8, x9, x8, mi
000000000017e360	ldr	d0, [x8]
000000000017e364	fsub	d0, d0, d8
000000000017e368	fcmp	d1, d0
000000000017e36c	b.pl	0x17e384
000000000017e370	mov	w0, #0x0
000000000017e374	ldp	x29, x30, [sp, #0x20]
000000000017e378	ldp	x20, x19, [sp, #0x10]
000000000017e37c	ldp	d9, d8, [sp], #0x30
000000000017e380	ret
000000000017e384	mov	x0, x19
000000000017e388	bl	__ZN2cs19DistToLineSegment2DINS_15PointTemplate3DIdEEEEdRKT_S5_S5_
000000000017e38c	fcmp	d0, d8
000000000017e390	cset	w0, mi
000000000017e394	b	0x17e374
```

### `CDConstraintDistance::GetOwnBounds() const`

- **符号原名**：`__ZNK20CDConstraintDistance12GetOwnBoundsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：44 行

```asm
000000000017e02c	stp	d11, d10, [sp, #-0x50]!
000000000017e030	stp	d9, d8, [sp, #0x10]
000000000017e034	stp	x22, x21, [sp, #0x20]
000000000017e038	stp	x20, x19, [sp, #0x30]
000000000017e03c	stp	x29, x30, [sp, #0x40]
000000000017e040	add	x29, sp, #0x40
000000000017e044	mov	x20, x0
000000000017e048	mov	x19, x8
000000000017e04c	ldp	x9, x8, [x0, #0x100]
000000000017e050	sub	x21, x8, x9
000000000017e054	ldr	x8, [x0]
000000000017e058	ldr	x8, [x8, #0x448]
000000000017e05c	blr	x8
000000000017e060	sxtw	x8, w0
000000000017e064	cmp	x8, x21, asr #3
000000000017e068	b.hi	0x17e07c
000000000017e06c	ldr	x8, [x20]
000000000017e070	ldr	x8, [x8, #0xb8]
000000000017e074	mov	x0, x20
000000000017e078	blr	x8
000000000017e07c	ldp	d0, d1, [x20, #0x140]
000000000017e080	ldp	d2, d3, [x20, #0x158]
000000000017e084	fcmp	d0, d2
000000000017e088	fcsel	d8, d2, d0, gt
000000000017e08c	fcsel	d9, d0, d2, gt
000000000017e090	fcmp	d1, d3
000000000017e094	fcsel	d10, d3, d1, gt
000000000017e098	fcsel	d11, d1, d3, gt
000000000017e09c	mov	x0, x20
000000000017e0a0	bl	__ZNK8CDObject14GetPropLineWidEv
000000000017e0a4	fmov	d1, #0.50000000
000000000017e0a8	fmul	d0, d0, d1
000000000017e0ac	fsub	d1, d8, d0
000000000017e0b0	fsub	d2, d10, d0
000000000017e0b4	fadd	d3, d9, d0
000000000017e0b8	stp	d2, d1, [x19]
000000000017e0bc	fadd	d0, d11, d0
000000000017e0c0	stp	d0, d3, [x19, #0x10]
000000000017e0c4	ldp	x29, x30, [sp, #0x40]
000000000017e0c8	ldp	x20, x19, [sp, #0x30]
000000000017e0cc	ldp	x22, x21, [sp, #0x20]
000000000017e0d0	ldp	d9, d8, [sp, #0x10]
000000000017e0d4	ldp	d11, d10, [sp], #0x50
000000000017e0d8	ret
```

### `CDConstraintDistance::IsLegalTagTextWithExplanation(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK20CDConstraintDistance29IsLegalTagTextWithExplanationERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：33 行

```asm
000000000017feec	stp	x20, x19, [sp, #-0x20]!
000000000017fef0	stp	x29, x30, [sp, #0x10]
000000000017fef4	add	x29, sp, #0x10
000000000017fef8	mov	x19, x8
000000000017fefc	ldrsb	w9, [x1, #0x17]
000000000017ff00	tbnz	w9, #0x1f, 0x17ff14
000000000017ff04	mov	x8, x1
000000000017ff08	cmp	w9, #0x8
000000000017ff0c	b.eq	0x17ff24
000000000017ff10	b	0x17ff40
000000000017ff14	ldr	x8, [x1, #0x8]
000000000017ff18	cmp	x8, #0x8
000000000017ff1c	b.ne	0x17ff40
000000000017ff20	ldr	x8, [x1]
000000000017ff24	ldr	x8, [x8]
000000000017ff28	mov	x9, #0x6964
000000000017ff2c	movk	x9, #0x7473, lsl #16
000000000017ff30	movk	x9, #0x6e61, lsl #32
000000000017ff34	movk	x9, #0x6563, lsl #48
000000000017ff38	cmp	x8, x9
000000000017ff3c	b.eq	0x17ff50
000000000017ff40	mov	x8, x19
000000000017ff44	ldp	x29, x30, [sp, #0x10]
000000000017ff48	ldp	x20, x19, [sp], #0x20
000000000017ff4c	b	__ZNK8CDObject29IsLegalTagTextWithExplanationERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
000000000017ff50	mov	x0, x2
000000000017ff54	bl	__ZN20CDConstraintDistance12IsLegalRangeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000017ff58	strb	w0, [x19]
000000000017ff5c	stp	xzr, xzr, [x19, #0x10]
000000000017ff60	str	xzr, [x19, #0x8]
000000000017ff64	ldp	x29, x30, [sp, #0x10]
000000000017ff68	ldp	x20, x19, [sp], #0x20
000000000017ff6c	ret
```

### `CDConstraintDistance::HighlightObject(ObjectHighlighterBase const&) const`

- **符号原名**：`__ZNK20CDConstraintDistance15HighlightObjectERK21ObjectHighlighterBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
000000000017e398	sub	sp, sp, #0x40
000000000017e39c	stp	x20, x19, [sp, #0x20]
000000000017e3a0	stp	x29, x30, [sp, #0x30]
000000000017e3a4	add	x29, sp, #0x30
000000000017e3a8	mov	x19, x1
000000000017e3ac	mov	x20, x0
000000000017e3b0	add	x1, x0, #0x140
000000000017e3b4	ldr	x8, [x19]
000000000017e3b8	ldr	x9, [x8, #0x28]
000000000017e3bc	mov	x8, sp
000000000017e3c0	movi	d0, #0000000000000000
000000000017e3c4	mov	x0, x19
000000000017e3c8	blr	x9
000000000017e3cc	add	x1, x20, #0x158
000000000017e3d0	ldr	x8, [x19]
000000000017e3d4	ldr	x9, [x8, #0x28]
000000000017e3d8	mov	x8, sp
000000000017e3dc	movi	d0, #0000000000000000
000000000017e3e0	mov	x0, x19
000000000017e3e4	blr	x9
000000000017e3e8	ldp	x29, x30, [sp, #0x30]
000000000017e3ec	ldp	x20, x19, [sp, #0x20]
000000000017e3f0	add	sp, sp, #0x40
000000000017e3f4	ret
```

### `CDConstraintDistance::IsEditableTag(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK20CDConstraintDistance13IsEditableTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
0000000000180a5c	ldrsb	w8, [x1, #0x17]
0000000000180a60	tbnz	w8, #0x1f, 0x180a70
0000000000180a64	cmp	w8, #0x8
0000000000180a68	b.eq	0x180a80
0000000000180a6c	b	0x180aa0
0000000000180a70	ldr	x8, [x1, #0x8]
0000000000180a74	cmp	x8, #0x8
0000000000180a78	b.ne	0x180aa0
0000000000180a7c	ldr	x1, [x1]
0000000000180a80	ldr	x8, [x1]
0000000000180a84	mov	x9, #0x6964
0000000000180a88	movk	x9, #0x7473, lsl #16
0000000000180a8c	movk	x9, #0x6e61, lsl #32
0000000000180a90	movk	x9, #0x6563, lsl #48
0000000000180a94	cmp	x8, x9
0000000000180a98	cset	w0, eq
0000000000180a9c	ret
0000000000180aa0	mov	w0, #0x0
0000000000180aa4	ret
```

### `CDConstraintDistance::IsInPolygon(CwPoly const&) const`

- **符号原名**：`__ZNK20CDConstraintDistance11IsInPolygonERK6CwPoly`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
000000000017e28c	stp	x20, x19, [sp, #-0x20]!
000000000017e290	stp	x29, x30, [sp, #0x10]
000000000017e294	add	x29, sp, #0x10
000000000017e298	mov	x19, x1
000000000017e29c	mov	x20, x0
000000000017e2a0	ldp	d0, d1, [x0, #0x140]
000000000017e2a4	mov	x0, x1
000000000017e2a8	bl	__ZNK6CwPoly8IsInsideEdd
000000000017e2ac	cbz	w0, 0x17e2c4
000000000017e2b0	ldp	d0, d1, [x20, #0x158]
000000000017e2b4	mov	x0, x19
000000000017e2b8	ldp	x29, x30, [sp, #0x10]
000000000017e2bc	ldp	x20, x19, [sp], #0x20
000000000017e2c0	b	__ZNK6CwPoly8IsInsideEdd
000000000017e2c4	ldp	x29, x30, [sp, #0x10]
000000000017e2c8	ldp	x20, x19, [sp], #0x20
000000000017e2cc	ret
```

### `CDConstraintDistance::GetPos() const`

- **符号原名**：`__ZNK20CDConstraintDistance6GetPosEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
0000000000180aac	add	x9, x0, #0x158
0000000000180ab0	ldr	d0, [x0, #0x150]
0000000000180ab4	ldr	d1, [x0, #0x168]
0000000000180ab8	fadd	d0, d0, d1
0000000000180abc	fmov	d1, #0.50000000
0000000000180ac0	fmul	d0, d0, d1
0000000000180ac4	ldr	q1, [x0, #0x140]
0000000000180ac8	ldr	q2, [x9]
0000000000180acc	fadd.2d	v1, v1, v2
0000000000180ad0	fmov.2d	v2, #0.50000000
0000000000180ad4	fmul.2d	v1, v1, v2
0000000000180ad8	str	q1, [x8]
0000000000180adc	str	d0, [x8, #0x10]
0000000000180ae0	ret
```

### `CDConstraintDistance::~CDConstraintDistance()`

- **符号原名**：`__ZN20CDConstraintDistanceD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000180a30	stp	x29, x30, [sp, #-0x10]!
0000000000180a34	mov	x29, sp
0000000000180a38	bl	__ZN12CDConstraintD2Ev
0000000000180a3c	ldp	x29, x30, [sp], #0x10
0000000000180a40	b	0x5759a4 ; symbol stub for: __ZdlPv
```

