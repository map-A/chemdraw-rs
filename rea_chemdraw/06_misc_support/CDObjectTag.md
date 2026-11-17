# 类反汇编规范：`CDObjectTag`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：57

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDObjectTag::CanCopy() const` | 2 | Trivial/Inline |
| `CDObjectTag::CanRotate() const` | 4 | Trivial/Inline |
| `CDObjectTag::CanScale() const` | 4 | Trivial/Inline |
| `CDObjectTag::CanBeInFragment() const` | 2 | Trivial/Inline |
| `CDObjectTag::IsObjectTag() const` | 2 | Trivial/Inline |
| `CDObjectTag::InvalidateDisplay() const` | 3 | Trivial/Inline |
| `CDObjectTag::GetDisplayPage()` | 2 | Trivial/Inline |
| `CDObjectTag::UndoByObject(UndoCommand*, bool)` | 8 | Medium |
| `CDObjectTag::CDObjectTag(Page*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 60 | Complex |
| `CDObjectTag::Init()` | 22 | Medium |
| `CDObjectTag::CDObjectTag(Page*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `CDObjectTag::Delete()` | 357 | Complex |
| `CDObjectTag::GetInt32Value() const` | 2 | Trivial/Inline |
| `CDObjectTag::SetOwner(CDObject*)` | 28 | Medium |
| `CDObjectTag::CreateUndoDeleteObject()` | 24 | Medium |
| `CDObjectTag::ValidSetting(CDXDatumID) const` | 11 | Medium |
| `CDObjectTag::ReadCDX(CDXGraphicObject const*, FontConversionTable&)` | 120 | Complex |
| `CDObjectTag::SetTagValue(double)` | 13 | Medium |
| `CDObjectTag::SetTagValue(int)` | 13 | Medium |
| `CDObjectTag::SetTagValue(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 15 | Medium |
| `CDObjectTag::WriteCDX(CdSelection const&, int&) const` | 35 | Complex |
| `CDObjectTag::InitValue()` | 11 | Medium |
| `CDObjectTag::GetStringValue() const` | 2 | Trivial/Inline |
| `CDObjectTag::GetDoubleValue() const` | 2 | Trivial/Inline |
| `CDObjectTag::~CDObjectTag()` | 25 | Medium |
| `CDObjectTag::~CDObjectTag()` | 1 | Trivial/Inline |
| `CDObjectTag::~CDObjectTag()` | 5 | Medium |
| `CDObjectTag::UpdateOnMove(CdSelection const&)` | 61 | Complex |
| `CDObjectTag::IsEditable() const` | 72 | Complex |
| `CDObjectTag::NeedsChemicalInvalidationOnTextChange() const` | 1 | Trivial/Inline |
| `CDObjectTag::IsLegalTextWithExplanation(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 10 | Medium |
| `CDObjectTag::ValueMatches(CDObjectTag const&) const` | 65 | Complex |
| `CDObjectTag::SetPos(cs::PointTemplate3D<double> const&)` | 29 | Medium |
| `CDObjectTag::TransformedParent(cs::MatrixTemplate2D<double> const&)` | 78 | Complex |
| `CDObjectTag::TransformedParent(cs::MatrixTemplate3D<double> const&)` | 61 | Complex |
| `CDObjectTag::FlippedParent(FlipType)` | 35 | Complex |
| `CDObjectTag::SetDrawSetting(CDXDatumID, CDVariant const&)` | 87 | Complex |
| `CDObjectTag::ChemistryChanged()` | 6 | Medium |
| `CDObjectTag::GetDefaultLabelStyle() const` | 18 | Medium |
| `CDObjectTag::Invalidate() const` | 15 | Medium |
| `CDObjectTag::SetValidationError(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 50 | Complex |
| `CDObjectTag::GetValidationError() const` | 12 | Medium |
| `CDObjectTag::HasExternalError() const` | 14 | Medium |
| `CDObjectTag::BeginDrag() const` | 22 | Medium |
| `CDObjectTag::GetDescription() const` | 24 | Medium |
| `CDObjectTag::IsHitByTool(ToolID, short, cs::PointTemplate3D<double> const&, bool, bool) const` | 27 | Medium |
| `CDObjectTag::SetText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool)` | 17 | Medium |
| `CDObjectTag::SetText(StyledCaptionText const&)` | 17 | Medium |
| `CDObjectTag::RelatesToParameterizedBracket() const` | 90 | Complex |
| `CDObjectTag::IsAttachedToParameterizedBracket() const` | 18 | Medium |
| `CDObjectTag::ShouldStore() const` | 50 | Complex |
| `CDObjectTag::IsVisibleOnStore() const` | 38 | Complex |
| `CDObjectTag::GetHashString() const` | 101 | Complex |
| `CDObjectTag::GetDrawStyles() const` | 68 | Complex |
| `CDObjectTag::ApplySettings(DocSettings const&)` | 86 | Complex |
| `CDObjectTag::Clone() const` | 65 | Complex |
| `CDObjectTag::WriteCDX(CdSelection const&, int&, CDXGraphicObject*) const` | 125 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDObjectTag::Delete()`

- **符号原名**：`__ZN11CDObjectTag6DeleteEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：357 行

```asm
000000000027ef3c	sub	sp, sp, #0xb0
000000000027ef40	stp	x28, x27, [sp, #0x50]
000000000027ef44	stp	x26, x25, [sp, #0x60]
000000000027ef48	stp	x24, x23, [sp, #0x70]
000000000027ef4c	stp	x22, x21, [sp, #0x80]
000000000027ef50	stp	x20, x19, [sp, #0x90]
000000000027ef54	stp	x29, x30, [sp, #0xa0]
000000000027ef58	add	x29, sp, #0xa0
000000000027ef5c	ldrb	w8, [x0, #0x38]
000000000027ef60	cbnz	w8, 0x27f404
000000000027ef64	mov	x19, x0
000000000027ef68	bl	__ZNK8CDObject14IsUndoDisabledEv
000000000027ef6c	mov	x20, x0
000000000027ef70	mov	x0, x19
000000000027ef74	bl	__ZNK8CDObject9IsUndoingEv
000000000027ef78	tbnz	w0, #0x0, 0x27ef8c
000000000027ef7c	ldr	x8, [x19]
000000000027ef80	ldr	x8, [x8, #0x1c0]
000000000027ef84	mov	x0, x19
000000000027ef88	blr	x8
000000000027ef8c	mov	x0, x19
000000000027ef90	mov	w1, #0x1
000000000027ef94	bl	__ZN8CDObject10SetDeletedEb
000000000027ef98	ldr	x21, [x19, #0x2a0]
000000000027ef9c	cbz	x21, 0x27f068
000000000027efa0	mov	x8, x21
000000000027efa4	ldr	x9, [x8, #0xb8]!
000000000027efa8	cbz	x9, 0x27f3bc
000000000027efac	mov	x26, x8
000000000027efb0	ldr	x10, [x9, #0x20]
000000000027efb4	add	x11, x9, #0x8
000000000027efb8	cmp	x10, x19
000000000027efbc	csel	x10, x11, x9, lo
000000000027efc0	csel	x26, x26, x9, lo
000000000027efc4	ldr	x9, [x10]
000000000027efc8	cbnz	x9, 0x27efb0
000000000027efcc	cmp	x26, x8
000000000027efd0	b.eq	0x27f3bc
000000000027efd4	ldr	x27, [x26, #0x20]
000000000027efd8	cmp	x27, x19
000000000027efdc	b.hi	0x27f3bc
000000000027efe0	add	x22, x27, #0x248
000000000027efe4	adrp	x24, 1045 ; 0x693000
000000000027efe8	add	x24, x24, #0x818
000000000027efec	adrp	x2, 1047 ; 0x695000
000000000027eff0	add	x2, x2, #0xa68
000000000027eff4	mov	x0, x21
000000000027eff8	mov	x1, x24
000000000027effc	mov	x3, #0x0
000000000027f000	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000027f004	mov	x25, x0
000000000027f008	adrp	x2, 1049 ; 0x698000
000000000027f00c	add	x2, x2, #0x948
000000000027f010	mov	x0, x21
000000000027f014	mov	x1, x24
000000000027f018	mov	x3, #0x0
000000000027f01c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000027f020	mov	x23, x0
000000000027f024	adrp	x2, 1036 ; 0x68b000
000000000027f028	add	x2, x2, #0x170
000000000027f02c	mov	x0, x21
000000000027f030	mov	x1, x24
000000000027f034	mov	x3, #0x0
000000000027f038	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000027f03c	mov	x24, x0
000000000027f040	cbz	x25, 0x27f1c0
000000000027f044	ldrsb	w8, [x27, #0x25f]
000000000027f048	tbnz	w8, #0x1f, 0x27f098
000000000027f04c	and	w9, w8, #0xff
000000000027f050	cmp	w9, #0x6
000000000027f054	b.eq	0x27f12c
000000000027f058	mov	x8, x22
000000000027f05c	cmp	w9, #0x9
000000000027f060	b.eq	0x27f0d8
000000000027f064	b	0x27f150
000000000027f068	tbnz	w20, #0x0, 0x27f3bc
000000000027f06c	ldr	x8, [x19]
000000000027f070	ldr	x8, [x8, #0x438]
000000000027f074	mov	x0, x19
000000000027f078	blr	x8
000000000027f07c	mov	x1, x0
000000000027f080	ldr	x8, [x19]
000000000027f084	ldr	x8, [x8, #0x1c8]
000000000027f088	mov	x0, x19
000000000027f08c	mov	w2, #0x1
000000000027f090	blr	x8
000000000027f094	b	0x27f3bc
000000000027f098	ldr	x8, [x27, #0x250]
000000000027f09c	cmp	x8, #0x6
000000000027f0a0	b.ne	0x27f0cc
000000000027f0a4	ldr	x9, [x22]
000000000027f0a8	ldr	w10, [x9]
000000000027f0ac	mov	w11, #0x756e
000000000027f0b0	movk	w11, #0x626d, lsl #16
000000000027f0b4	eor	w10, w10, w11
000000000027f0b8	ldrh	w9, [x9, #0x4]
000000000027f0bc	mov	w11, #0x7265
000000000027f0c0	eor	w9, w9, w11
000000000027f0c4	orr	w9, w10, w9
000000000027f0c8	cbz	w9, 0x27f31c
000000000027f0cc	cmp	x8, #0x9
000000000027f0d0	b.ne	0x27f150
000000000027f0d4	ldr	x8, [x22]
000000000027f0d8	ldr	x9, [x8]
000000000027f0dc	mov	x10, #0x6572
000000000027f0e0	movk	x10, #0x6973, lsl #16
000000000027f0e4	movk	x10, #0x7564, lsl #32
000000000027f0e8	movk	x10, #0x4965, lsl #48
000000000027f0ec	eor	x9, x9, x10
000000000027f0f0	ldrb	w8, [x8, #0x8]
000000000027f0f4	mov	w10, #0x44
000000000027f0f8	eor	x8, x8, x10
000000000027f0fc	orr	x8, x9, x8
000000000027f100	cbnz	x8, 0x27f150
000000000027f104	add	x0, sp, #0x8
000000000027f108	mov	w1, #0x0
000000000027f10c	bl	__ZN9CDVariantC1Eb
000000000027f110	ldr	x8, [x25]
000000000027f114	ldr	x8, [x8, #0x58]
000000000027f118	add	x2, sp, #0x8
000000000027f11c	mov	x0, x25
000000000027f120	mov	w1, #0x44a
000000000027f124	blr	x8
000000000027f128	b	0x27f39c
000000000027f12c	ldr	w8, [x22]
000000000027f130	mov	w9, #0x756e
000000000027f134	movk	w9, #0x626d, lsl #16
000000000027f138	eor	w8, w8, w9
000000000027f13c	ldrh	w9, [x22, #0x4]
000000000027f140	mov	w10, #0x7265
000000000027f144	eor	w9, w9, w10
000000000027f148	orr	w8, w8, w9
000000000027f14c	cbz	w8, 0x27f31c
000000000027f150	adrp	x1, 935 ; 0x626000
000000000027f154	add	x1, x1, #0x129 ; literal pool for: "query"
000000000027f158	mov	x0, x22
000000000027f15c	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
000000000027f160	tbnz	w0, #0x0, 0x27f178
000000000027f164	adrp	x1, 935 ; 0x626000
000000000027f168	add	x1, x1, #0x136 ; literal pool for: "enhancedstereo"
000000000027f16c	mov	x0, x22
000000000027f170	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
000000000027f174	cbz	w0, 0x27f1c0
000000000027f178	mov	w0, #0x78
000000000027f17c	bl	0x5759bc ; symbol stub for: __Znwm
000000000027f180	mov	x22, x0
000000000027f184	mov	x1, x25
000000000027f188	bl	__ZN18UndoAtomPropertiesC1EP6CDAtom
000000000027f18c	ldr	x8, [x19]
000000000027f190	ldr	x8, [x8, #0x1c8]
000000000027f194	mov	x0, x19
000000000027f198	mov	x1, x22
000000000027f19c	mov	w2, #0x1
000000000027f1a0	blr	x8
000000000027f1a4	mov	x0, x25
000000000027f1a8	bl	__ZN6CDAtom20SetDefaultPropertiesEv
000000000027f1ac	ldr	x8, [x25]
000000000027f1b0	ldr	x8, [x8, #0x348]
000000000027f1b4	mov	x0, x25
000000000027f1b8	blr	x8
000000000027f1bc	b	0x27f3a4
000000000027f1c0	ldrb	w8, [x27, #0x25f]
000000000027f1c4	cbz	x23, 0x27f268
000000000027f1c8	tbnz	w8, #0x7, 0x27f1f0
000000000027f1cc	cmp	w8, #0x5
000000000027f1d0	b.eq	0x27f424
000000000027f1d4	mov	x9, x22
000000000027f1d8	cmp	w8, #0x6
000000000027f1dc	b.eq	0x27f28c
000000000027f1e0	mov	x9, x22
000000000027f1e4	cmp	w8, #0xe
000000000027f1e8	b.eq	0x27f230
000000000027f1ec	b	0x27f2b4
000000000027f1f0	ldr	x9, [x27, #0x250]
000000000027f1f4	cmp	x9, #0x5
000000000027f1f8	b.ne	0x27f224
000000000027f1fc	ldr	x10, [x22]
000000000027f200	ldr	w11, [x10]
000000000027f204	mov	w12, #0x7571
000000000027f208	movk	w12, #0x7265, lsl #16
000000000027f20c	eor	w11, w11, w12
000000000027f210	ldrb	w10, [x10, #0x4]
000000000027f214	mov	w12, #0x79
000000000027f218	eor	w10, w10, w12
000000000027f21c	orr	w10, w11, w10
000000000027f220	cbz	w10, 0x27f448
000000000027f224	cmp	x9, #0xe
000000000027f228	b.ne	0x27f27c
000000000027f22c	ldr	x9, [x22]
000000000027f230	ldr	x10, [x9]
000000000027f234	mov	x11, #0x6e65
000000000027f238	movk	x11, #0x6168, lsl #16
000000000027f23c	movk	x11, #0x636e, lsl #32
000000000027f240	movk	x11, #0x6465, lsl #48
000000000027f244	eor	x10, x10, x11
000000000027f248	ldur	x9, [x9, #0x6]
000000000027f24c	mov	x11, #0x6465
000000000027f250	movk	x11, #0x7473, lsl #16
000000000027f254	movk	x11, #0x7265, lsl #32
000000000027f258	movk	x11, #0x6f65, lsl #48
000000000027f25c	eor	x9, x9, x11
000000000027f260	orr	x9, x10, x9
000000000027f264	cbz	x9, 0x27f448
000000000027f268	tbnz	w8, #0x7, 0x27f27c
000000000027f26c	mov	x9, x22
000000000027f270	cmp	w8, #0x6
000000000027f274	b.eq	0x27f28c
000000000027f278	b	0x27f2b4
000000000027f27c	ldr	x8, [x27, #0x250]
000000000027f280	cmp	x8, #0x6
000000000027f284	b.ne	0x27f2b4
000000000027f288	ldr	x9, [x22]
000000000027f28c	ldr	w8, [x9]
000000000027f290	mov	w10, #0x7571
000000000027f294	movk	w10, #0x7265, lsl #16
000000000027f298	sub	w10, w10, #0xfe
000000000027f29c	eor	w8, w8, w10
000000000027f2a0	ldrh	w9, [x9, #0x4]
000000000027f2a4	mov	w10, #0x6f65
000000000027f2a8	eor	w9, w9, w10
000000000027f2ac	orr	w8, w8, w9
000000000027f2b0	cbz	w8, 0x27f34c
000000000027f2b4	cbz	x24, 0x27f2d0
000000000027f2b8	ldr	x8, [x24]
000000000027f2bc	ldr	x8, [x8, #0x158]
000000000027f2c0	mov	x0, x24
000000000027f2c4	mov	x1, x19
000000000027f2c8	blr	x8
000000000027f2cc	b	0x27f3a4
000000000027f2d0	adrp	x1, 931 ; 0x622000
000000000027f2d4	add	x1, x1, #0xc13 ; literal pool for: "attachedData"
000000000027f2d8	mov	x0, x22
000000000027f2dc	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
000000000027f2e0	cbz	w0, 0x27f3a4
000000000027f2e4	ldr	x8, [x26, #0x20]
000000000027f2e8	ldr	w9, [x8, #0x240]
000000000027f2ec	cmp	w9, #0x2
000000000027f2f0	b.ne	0x27f3a4
000000000027f2f4	ldr	w1, [x8, #0x264]
000000000027f2f8	ldr	x0, [x19, #0x70]
000000000027f2fc	bl	__ZNK4Page15GetPropertyByIDEi
000000000027f300	cbz	x0, 0x27f3a4
000000000027f304	ldrb	w8, [x0, #0xa1]
000000000027f308	cbnz	w8, 0x27f3a4
000000000027f30c	ldr	x8, [x0]
000000000027f310	ldr	x8, [x8, #0x48]
000000000027f314	mov	x1, x21
000000000027f318	b	0x27f2c8
000000000027f31c	adrp	x1, 917 ; 0x614000
000000000027f320	add	x1, x1, #0xcff ; literal pool for: ""
; ... (truncated 107 instructions)
```

### `CDObjectTag::WriteCDX(CdSelection const&, int&, CDXGraphicObject*) const`

- **符号原名**：`__ZNK11CDObjectTag8WriteCDXERK11CdSelectionRiP16CDXGraphicObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：125 行

```asm
0000000000412c24	sub	sp, sp, #0x60
0000000000412c28	stp	x24, x23, [sp, #0x20]
0000000000412c2c	stp	x22, x21, [sp, #0x30]
0000000000412c30	stp	x20, x19, [sp, #0x40]
0000000000412c34	stp	x29, x30, [sp, #0x50]
0000000000412c38	add	x29, sp, #0x50
0000000000412c3c	cbz	x3, 0x412dc8
0000000000412c40	mov	x20, x2
0000000000412c44	mov	x21, x1
0000000000412c48	mov	x22, x0
0000000000412c4c	adrp	x1, 616 ; 0x67a000
0000000000412c50	ldr	x1, [x1, #0x808] ; literal pool symbol address: __ZTI16CDXGraphicObject
0000000000412c54	adrp	x2, 616 ; 0x67a000
0000000000412c58	ldr	x2, [x2, #0x788] ; literal pool symbol address: __ZTI12CDXObjectTag
0000000000412c5c	mov	x0, x3
0000000000412c60	mov	x3, #0x0
0000000000412c64	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000412c68	cbz	x0, 0x412dc8
0000000000412c6c	mov	x19, x0
0000000000412c70	add	x1, x22, #0x248
0000000000412c74	add	x0, x0, #0x140
0000000000412c78	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000412c7c	ldr	w8, [x22, #0x240]
0000000000412c80	str	w8, [x19, #0x138]
0000000000412c84	ldrh	w8, [x22, #0x260]
0000000000412c88	strh	w8, [x19, #0x158]
0000000000412c8c	ldr	x8, [x22]
0000000000412c90	ldr	x8, [x8, #0x390]
0000000000412c94	mov	x0, x22
0000000000412c98	blr	x8
0000000000412c9c	strb	w0, [x19, #0x64]
0000000000412ca0	ldr	w8, [x22, #0x240]
0000000000412ca4	cmp	w8, #0x3
0000000000412ca8	b.eq	0x412cc8
0000000000412cac	cmp	w8, #0x2
0000000000412cb0	b.eq	0x412cd8
0000000000412cb4	cmp	w8, #0x1
0000000000412cb8	b.ne	0x412ce0
0000000000412cbc	ldr	d0, [x22, #0x268]
0000000000412cc0	str	d0, [x19, #0x160]
0000000000412cc4	b	0x412ce0
0000000000412cc8	add	x1, x22, #0x270
0000000000412ccc	add	x0, x19, #0x168
0000000000412cd0	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000412cd4	b	0x412ce0
0000000000412cd8	ldr	w8, [x22, #0x264]
0000000000412cdc	str	w8, [x19, #0x15c]
0000000000412ce0	ldr	w8, [x22, #0x218]
0000000000412ce4	str	w8, [x19, #0x180]
0000000000412ce8	ldr	d0, [x22, #0x220]
0000000000412cec	adrp	x8, 376 ; 0x58a000
0000000000412cf0	ldr	d1, [x8, #0xa90]
0000000000412cf4	fdiv	d0, d0, d1
0000000000412cf8	adrp	x8, 374 ; 0x588000
0000000000412cfc	ldr	d1, [x8, #0x580]
0000000000412d00	fmul	d0, d0, d1
0000000000412d04	fcvtzu	w8, d0, #0x10
0000000000412d08	str	w8, [x19, #0x184]
0000000000412d0c	ldr	d0, [x22, #0x228]
0000000000412d10	ldr	d1, [x22, #0x230]
0000000000412d14	mov	x8, #0x40f0000000000000
0000000000412d18	fmov	d2, x8
0000000000412d1c	fmul	d0, d0, d2
0000000000412d20	fmov	d3, #20.00000000
0000000000412d24	fdiv	d0, d0, d3
0000000000412d28	fcvtzs	w8, d0
0000000000412d2c	fmul	d0, d1, d2
0000000000412d30	fdiv	d0, d0, d3
0000000000412d34	fcvtzs	w9, d0
0000000000412d38	bfi	x8, x9, #32, #32
0000000000412d3c	str	x8, [x19, #0x188]
0000000000412d40	ldrsb	w8, [x22, #0x107]
0000000000412d44	tbnz	w8, #0x1f, 0x412d54
0000000000412d48	and	x8, x8, #0xff
0000000000412d4c	cbnz	x8, 0x412d5c
0000000000412d50	b	0x412dc8
0000000000412d54	ldr	x8, [x22, #0xf8]
0000000000412d58	cbz	x8, 0x412dc8
0000000000412d5c	mov	w0, #0x1b8
0000000000412d60	bl	0x5759bc ; symbol stub for: __Znwm
0000000000412d64	mov	x23, x0
0000000000412d68	adrp	x1, 514 ; 0x614000
0000000000412d6c	add	x1, x1, #0xcff ; literal pool for: ""
0000000000412d70	add	x0, sp, #0x8
0000000000412d74	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000412d78	mov	w24, #0x1
0000000000412d7c	add	x2, sp, #0x8
0000000000412d80	mov	x0, x23
0000000000412d84	mov	w1, #0x0
0000000000412d88	bl	0x5747c8 ; symbol stub for: __ZN7CDXTextC1EiRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000412d8c	mov	w24, #0x0
0000000000412d90	mov	x0, x21
0000000000412d94	mov	x1, x20
0000000000412d98	mov	x2, x22
0000000000412d9c	mov	x3, x23
0000000000412da0	bl	__Z13WriteCDXTitleRK11CdSelectionRiPK6CDTextP7CDXText
0000000000412da4	mov	x20, x0
0000000000412da8	ldrsb	w8, [sp, #0x1f]
0000000000412dac	tbz	w8, #0x1f, 0x412db8
0000000000412db0	ldr	x0, [sp, #0x8]
0000000000412db4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000412db8	cbz	x20, 0x412dc8
0000000000412dbc	mov	x0, x19
0000000000412dc0	mov	x1, x20
0000000000412dc4	bl	0x5748e8 ; symbol stub for: __ZN9CDXObject8AddChildEPS_
0000000000412dc8	ldp	x29, x30, [sp, #0x50]
0000000000412dcc	ldp	x20, x19, [sp, #0x40]
0000000000412dd0	ldp	x22, x21, [sp, #0x30]
0000000000412dd4	ldp	x24, x23, [sp, #0x20]
0000000000412dd8	add	sp, sp, #0x60
0000000000412ddc	ret
0000000000412de0	mov	x19, x0
0000000000412de4	b	0x412e00
0000000000412de8	mov	x19, x0
0000000000412dec	ldrsb	w8, [sp, #0x1f]
0000000000412df0	tbz	w8, #0x1f, 0x412e10
0000000000412df4	ldr	x0, [sp, #0x8]
0000000000412df8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000412dfc	tbz	w24, #0x0, 0x412e08
0000000000412e00	mov	x0, x23
0000000000412e04	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000412e08	mov	x0, x19
0000000000412e0c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
0000000000412e10	cbnz	w24, 0x412e00
0000000000412e14	b	0x412e08
```

### `CDObjectTag::ReadCDX(CDXGraphicObject const*, FontConversionTable&)`

- **符号原名**：`__ZN11CDObjectTag7ReadCDXEPK16CDXGraphicObjectR19FontConversionTable`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：120 行

```asm
000000000027f5d4	sub	sp, sp, #0x50
000000000027f5d8	stp	x22, x21, [sp, #0x20]
000000000027f5dc	stp	x20, x19, [sp, #0x30]
000000000027f5e0	stp	x29, x30, [sp, #0x40]
000000000027f5e4	add	x29, sp, #0x40
000000000027f5e8	cbz	x1, 0x27f784
000000000027f5ec	mov	x19, x0
000000000027f5f0	adrp	x8, 1019 ; 0x67a000
000000000027f5f4	ldr	x8, [x8, #0x808] ; literal pool symbol address: __ZTI16CDXGraphicObject
000000000027f5f8	adrp	x2, 1019 ; 0x67a000
000000000027f5fc	ldr	x2, [x2, #0x788] ; literal pool symbol address: __ZTI12CDXObjectTag
000000000027f600	mov	x0, x1
000000000027f604	mov	x1, x8
000000000027f608	mov	x3, #0x0
000000000027f60c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000027f610	cbz	x0, 0x27f784
000000000027f614	mov	x20, x0
000000000027f618	ldrb	w8, [x0, #0x159]
000000000027f61c	cbz	w8, 0x27f784
000000000027f620	adrp	x1, 933 ; 0x624000
000000000027f624	add	x1, x1, #0x6ad ; literal pool for: "unknown"
000000000027f628	add	x0, sp, #0x8
000000000027f62c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000027f630	ldrsb	w8, [x20, #0x157]
000000000027f634	tbnz	w8, #0x1f, 0x27f644
000000000027f638	and	x8, x8, #0xff
000000000027f63c	cbnz	x8, 0x27f64c
000000000027f640	b	0x27f658
000000000027f644	ldr	x8, [x20, #0x148]
000000000027f648	cbz	x8, 0x27f658
000000000027f64c	add	x1, x20, #0x140
000000000027f650	add	x0, sp, #0x8
000000000027f654	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000027f658	add	x21, x19, #0x210
000000000027f65c	ldr	w1, [x20, #0x180]
000000000027f660	mov	x0, x21
000000000027f664	bl	__ZN20CDPositionableObject14SetPositioningE15PositioningType
000000000027f668	ldr	s0, [x20, #0x184]
000000000027f66c	ucvtf	d0, d0
000000000027f670	adrp	x8, 779 ; 0x58a000
000000000027f674	ldr	d1, [x8, #0xa90]
000000000027f678	fmul	d0, d0, d1
000000000027f67c	adrp	x8, 777 ; 0x588000
000000000027f680	ldr	d1, [x8, #0x580]
000000000027f684	fdiv	d0, d0, d1
000000000027f688	mov	x8, #0x3ef0000000000000
000000000027f68c	fmov	d1, x8
000000000027f690	fmul	d0, d0, d1
000000000027f694	mov	x0, x21
000000000027f698	bl	__ZN20CDPositionableObject19SetPositioningAngleEd
000000000027f69c	ldr	w8, [x20, #0x138]
000000000027f6a0	str	w8, [x19, #0x240]
000000000027f6a4	ldrh	w8, [x20, #0x158]
000000000027f6a8	strh	w8, [x19, #0x260]
000000000027f6ac	ldrb	w1, [x20, #0x64]
000000000027f6b0	ldr	x8, [x19]
000000000027f6b4	ldr	x8, [x8, #0x28]
000000000027f6b8	mov	x0, x19
000000000027f6bc	blr	x8
000000000027f6c0	mov	x0, x20
000000000027f6c4	bl	0x574c9c ; symbol stub for: __ZNK16CDXGraphicObject18GetShowPerspectiveEv
000000000027f6c8	mov	x1, x0
000000000027f6cc	ldr	x8, [x19]
000000000027f6d0	ldr	x8, [x8, #0x3b8]
000000000027f6d4	mov	x0, x19
000000000027f6d8	blr	x8
000000000027f6dc	ldr	w8, [x19, #0x240]
000000000027f6e0	cmp	w8, #0x3
000000000027f6e4	b.eq	0x27f714
000000000027f6e8	cmp	w8, #0x2
000000000027f6ec	b.eq	0x27f724
000000000027f6f0	cmp	w8, #0x1
000000000027f6f4	b.ne	0x27f774
000000000027f6f8	ldr	d0, [x20, #0x160]
000000000027f6fc	str	wzr, [x19, #0x264]
000000000027f700	ldrsb	w8, [x19, #0x287]
000000000027f704	tbnz	w8, #0x1f, 0x27f740
000000000027f708	strb	wzr, [x19, #0x270]
000000000027f70c	strb	wzr, [x19, #0x287]
000000000027f710	b	0x27f74c
000000000027f714	add	x1, x20, #0x168
000000000027f718	mov	x0, x19
000000000027f71c	bl	__ZN11CDObjectTag11SetTagValueERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000027f720	b	0x27f774
000000000027f724	ldr	w8, [x20, #0x15c]
000000000027f728	str	xzr, [x19, #0x268]
000000000027f72c	ldrsb	w9, [x19, #0x287]
000000000027f730	tbnz	w9, #0x1f, 0x27f75c
000000000027f734	strb	wzr, [x19, #0x270]
000000000027f738	strb	wzr, [x19, #0x287]
000000000027f73c	b	0x27f768
000000000027f740	ldr	x8, [x19, #0x270]
000000000027f744	strb	wzr, [x8]
000000000027f748	str	xzr, [x19, #0x278]
000000000027f74c	mov	w8, #0x1
000000000027f750	str	w8, [x19, #0x240]
000000000027f754	str	d0, [x19, #0x268]
000000000027f758	b	0x27f774
000000000027f75c	ldr	x9, [x19, #0x270]
000000000027f760	strb	wzr, [x9]
000000000027f764	str	xzr, [x19, #0x278]
000000000027f768	mov	w9, #0x2
000000000027f76c	str	w9, [x19, #0x240]
000000000027f770	str	w8, [x19, #0x264]
000000000027f774	ldrsb	w8, [sp, #0x1f]
000000000027f778	tbz	w8, #0x1f, 0x27f784
000000000027f77c	ldr	x0, [sp, #0x8]
000000000027f780	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000027f784	ldp	x29, x30, [sp, #0x40]
000000000027f788	ldp	x20, x19, [sp, #0x30]
000000000027f78c	ldp	x22, x21, [sp, #0x20]
000000000027f790	add	sp, sp, #0x50
000000000027f794	ret
000000000027f798	mov	x19, x0
000000000027f79c	ldrsb	w8, [sp, #0x1f]
000000000027f7a0	tbz	w8, #0x1f, 0x27f7ac
000000000027f7a4	ldr	x0, [sp, #0x8]
000000000027f7a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000027f7ac	mov	x0, x19
000000000027f7b0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDObjectTag::GetHashString() const`

- **符号原名**：`__ZNK11CDObjectTag13GetHashStringEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：101 行

```asm
0000000000280aac	sub	sp, sp, #0x140
0000000000280ab0	stp	x22, x21, [sp, #0x110]
0000000000280ab4	stp	x20, x19, [sp, #0x120]
0000000000280ab8	stp	x29, x30, [sp, #0x130]
0000000000280abc	add	x29, sp, #0x130
0000000000280ac0	mov	x20, x0
0000000000280ac4	mov	x19, x8
0000000000280ac8	add	x0, sp, #0x8
0000000000280acc	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
0000000000280ad0	adrp	x1, 936 ; 0x628000
0000000000280ad4	add	x1, x1, #0x31e ; literal pool for: "cdobjecttag\n"
0000000000280ad8	add	x0, sp, #0x8
0000000000280adc	mov	w2, #0xc
0000000000280ae0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000280ae4	add	x8, x20, #0x248
0000000000280ae8	ldrb	w9, [x20, #0x25f]
0000000000280aec	sxtb	w10, w9
0000000000280af0	ldr	x11, [x20, #0x248]
0000000000280af4	ldr	x12, [x20, #0x250]
0000000000280af8	cmp	w10, #0x0
0000000000280afc	csel	x1, x11, x8, lt
0000000000280b00	csel	x2, x12, x9, lt
0000000000280b04	add	x0, sp, #0x8
0000000000280b08	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000280b0c	adrp	x1, 917 ; 0x615000
0000000000280b10	add	x1, x1, #0x98b ; literal pool for: "\n"
0000000000280b14	mov	w2, #0x1
0000000000280b18	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000280b1c	ldr	w1, [x20, #0x240]
0000000000280b20	add	x0, sp, #0x8
0000000000280b24	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
0000000000280b28	adrp	x1, 917 ; 0x615000
0000000000280b2c	add	x1, x1, #0x98b ; literal pool for: "\n"
0000000000280b30	mov	w2, #0x1
0000000000280b34	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000280b38	ldr	w1, [x20, #0x264]
0000000000280b3c	add	x0, sp, #0x8
0000000000280b40	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
0000000000280b44	adrp	x1, 917 ; 0x615000
0000000000280b48	add	x1, x1, #0x98b ; literal pool for: "\n"
0000000000280b4c	mov	w2, #0x1
0000000000280b50	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000280b54	ldr	d0, [x20, #0x268]
0000000000280b58	add	x0, sp, #0x8
0000000000280b5c	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
0000000000280b60	adrp	x1, 917 ; 0x615000
0000000000280b64	add	x1, x1, #0x98b ; literal pool for: "\n"
0000000000280b68	mov	w2, #0x1
0000000000280b6c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000280b70	add	x8, x20, #0x270
0000000000280b74	ldrb	w9, [x20, #0x287]
0000000000280b78	sxtb	w10, w9
0000000000280b7c	ldr	x11, [x20, #0x270]
0000000000280b80	ldr	x12, [x20, #0x278]
0000000000280b84	cmp	w10, #0x0
0000000000280b88	csel	x1, x11, x8, lt
0000000000280b8c	csel	x2, x12, x9, lt
0000000000280b90	add	x0, sp, #0x8
0000000000280b94	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000280b98	adrp	x1, 917 ; 0x615000
0000000000280b9c	add	x1, x1, #0x98b ; literal pool for: "\n"
0000000000280ba0	mov	w2, #0x1
0000000000280ba4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000280ba8	add	x21, sp, #0x8
0000000000280bac	add	x20, x21, #0x8
0000000000280bb0	mov	x8, x19
0000000000280bb4	mov	x0, x20
0000000000280bb8	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
0000000000280bbc	adrp	x19, 1018 ; 0x67a000
0000000000280bc0	ldr	x19, [x19, #0x9f0] ; literal pool symbol address: __ZTTNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
0000000000280bc4	ldr	x8, [x19]
0000000000280bc8	str	x8, [sp, #0x8]
0000000000280bcc	ldr	x9, [x19, #0x18]
0000000000280bd0	ldur	x8, [x8, #-0x18]
0000000000280bd4	str	x9, [x21, x8]
0000000000280bd8	adrp	x8, 1018 ; 0x67a000
0000000000280bdc	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
0000000000280be0	add	x8, x8, #0x10
0000000000280be4	str	x8, [sp, #0x10]
0000000000280be8	ldrsb	w8, [sp, #0x67]
0000000000280bec	tbz	w8, #0x1f, 0x280bf8
0000000000280bf0	ldr	x0, [sp, #0x50]
0000000000280bf4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000280bf8	mov	x0, x20
0000000000280bfc	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
0000000000280c00	add	x1, x19, #0x8
0000000000280c04	add	x19, sp, #0x8
0000000000280c08	add	x0, sp, #0x8
0000000000280c0c	bl	0x57568c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
0000000000280c10	add	x0, x19, #0x70
0000000000280c14	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
0000000000280c18	ldp	x29, x30, [sp, #0x130]
0000000000280c1c	ldp	x20, x19, [sp, #0x120]
0000000000280c20	ldp	x22, x21, [sp, #0x110]
0000000000280c24	add	sp, sp, #0x140
0000000000280c28	ret
0000000000280c2c	mov	x19, x0
0000000000280c30	add	x0, sp, #0x8
0000000000280c34	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
0000000000280c38	mov	x0, x19
0000000000280c3c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDObjectTag::RelatesToParameterizedBracket() const`

- **符号原名**：`__ZNK11CDObjectTag29RelatesToParameterizedBracketEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：90 行

```asm
000000000028079c	add	x8, x0, #0x248
00000000002807a0	ldrsb	w9, [x0, #0x25f]
00000000002807a4	tbnz	w9, #0x1f, 0x280818
00000000002807a8	and	w9, w9, #0xff
00000000002807ac	cmp	w9, #0x17
00000000002807b0	b.eq	0x28089c
00000000002807b4	cmp	w9, #0x19
00000000002807b8	b.ne	0x2808f4
00000000002807bc	mov	x9, #0x6170
00000000002807c0	movk	x9, #0x6172, lsl #16
00000000002807c4	movk	x9, #0x656d, lsl #32
00000000002807c8	movk	x9, #0x6574, lsl #48
00000000002807cc	ldp	x10, x11, [x8]
00000000002807d0	eor	x9, x10, x9
00000000002807d4	mov	x10, #0x6972
00000000002807d8	movk	x10, #0x657a, lsl #16
00000000002807dc	movk	x10, #0x4264, lsl #32
00000000002807e0	movk	x10, #0x6172, lsl #48
00000000002807e4	eor	x10, x11, x10
00000000002807e8	ldr	x11, [x8, #0x10]
00000000002807ec	mov	x12, #0x6b63
00000000002807f0	movk	x12, #0x7465, lsl #16
00000000002807f4	movk	x12, #0x614c, lsl #32
00000000002807f8	movk	x12, #0x6562, lsl #48
00000000002807fc	eor	x11, x11, x12
0000000000280800	ldrb	w8, [x8, #0x18]
0000000000280804	mov	w12, #0x6c
0000000000280808	eor	x8, x8, x12
000000000028080c	orr	x9, x9, x10
0000000000280810	orr	x8, x11, x8
0000000000280814	b	0x2808e4
0000000000280818	ldr	x9, [x0, #0x250]
000000000028081c	cmp	x9, #0x17
0000000000280820	b.eq	0x280898
0000000000280824	cmp	x9, #0x19
0000000000280828	b.ne	0x2808f4
000000000028082c	ldr	x10, [x8]
0000000000280830	mov	x11, #0x6170
0000000000280834	movk	x11, #0x6172, lsl #16
0000000000280838	movk	x11, #0x656d, lsl #32
000000000028083c	movk	x11, #0x6574, lsl #48
0000000000280840	ldp	x12, x13, [x10]
0000000000280844	eor	x11, x12, x11
0000000000280848	mov	x12, #0x6972
000000000028084c	movk	x12, #0x657a, lsl #16
0000000000280850	movk	x12, #0x4264, lsl #32
0000000000280854	movk	x12, #0x6172, lsl #48
0000000000280858	eor	x12, x13, x12
000000000028085c	ldr	x13, [x10, #0x10]
0000000000280860	mov	x14, #0x6b63
0000000000280864	movk	x14, #0x7465, lsl #16
0000000000280868	movk	x14, #0x614c, lsl #32
000000000028086c	movk	x14, #0x6562, lsl #48
0000000000280870	eor	x13, x13, x14
0000000000280874	ldrb	w10, [x10, #0x18]
0000000000280878	mov	w14, #0x6c
000000000028087c	eor	x10, x10, x14
0000000000280880	orr	x11, x11, x12
0000000000280884	orr	x10, x13, x10
0000000000280888	orr	x10, x11, x10
000000000028088c	cbz	x10, 0x2808fc
0000000000280890	cmp	x9, #0x17
0000000000280894	b.ne	0x2808f4
0000000000280898	ldr	x8, [x8]
000000000028089c	mov	x9, #0x6f6d
00000000002808a0	movk	x9, #0x656c, lsl #16
00000000002808a4	movk	x9, #0x7563, lsl #32
00000000002808a8	movk	x9, #0x616c, lsl #48
00000000002808ac	ldp	x10, x11, [x8]
00000000002808b0	eor	x9, x10, x9
00000000002808b4	mov	x10, #0x5772
00000000002808b8	movk	x10, #0x6965, lsl #16
00000000002808bc	movk	x10, #0x6867, lsl #32
00000000002808c0	movk	x10, #0x4f74, lsl #48
00000000002808c4	eor	x10, x11, x10
00000000002808c8	ldur	x8, [x8, #0xf]
00000000002808cc	mov	x11, #0x764f
00000000002808d0	movk	x11, #0x7265, lsl #16
00000000002808d4	movk	x11, #0x6972, lsl #32
00000000002808d8	movk	x11, #0x6564, lsl #48
00000000002808dc	eor	x8, x8, x11
00000000002808e0	orr	x9, x9, x10
00000000002808e4	orr	x8, x9, x8
00000000002808e8	cmp	x8, #0x0
00000000002808ec	cset	w0, eq
00000000002808f0	ret
00000000002808f4	mov	w0, #0x0
00000000002808f8	ret
00000000002808fc	mov	w0, #0x1
0000000000280900	ret
```

### `CDObjectTag::SetDrawSetting(CDXDatumID, CDVariant const&)`

- **符号原名**：`__ZN11CDObjectTag14SetDrawSettingE10CDXDatumIDRK9CDVariant`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：87 行

```asm
00000000002802c8	stp	d9, d8, [sp, #-0x50]!
00000000002802cc	stp	x24, x23, [sp, #0x10]
00000000002802d0	stp	x22, x21, [sp, #0x20]
00000000002802d4	stp	x20, x19, [sp, #0x30]
00000000002802d8	stp	x29, x30, [sp, #0x40]
00000000002802dc	add	x29, sp, #0x40
00000000002802e0	mov	x19, x2
00000000002802e4	mov	x20, x1
00000000002802e8	mov	x21, x0
00000000002802ec	ldr	x8, [x0]
00000000002802f0	ldr	x8, [x8, #0x50]
00000000002802f4	blr	x8
00000000002802f8	mov	x1, x19
00000000002802fc	bl	__ZNK9CDVarianteqERKS_
0000000000280300	tbz	w0, #0x0, 0x28031c
0000000000280304	ldp	x29, x30, [sp, #0x40]
0000000000280308	ldp	x20, x19, [sp, #0x30]
000000000028030c	ldp	x22, x21, [sp, #0x20]
0000000000280310	ldp	x24, x23, [sp, #0x10]
0000000000280314	ldp	d9, d8, [sp], #0x50
0000000000280318	ret
000000000028031c	cmp	w20, #0x706
0000000000280320	b.eq	0x28038c
0000000000280324	cmp	w20, #0x81c
0000000000280328	b.eq	0x2803bc
000000000028032c	cmp	w20, #0x81a
0000000000280330	b.ne	0x2803e8
0000000000280334	ldp	x8, x9, [x21, #0x108]
0000000000280338	cmp	x8, x9
000000000028033c	b.eq	0x2803e8
0000000000280340	mov	w0, #0x38
0000000000280344	bl	0x5759bc ; symbol stub for: __Znwm
0000000000280348	mov	x22, x0
000000000028034c	mov	x1, x21
0000000000280350	bl	__ZN14UndoTitleStyleC1EP6CDText
0000000000280354	ldr	x8, [x21]
0000000000280358	ldr	x8, [x8, #0x1c8]
000000000028035c	mov	x0, x21
0000000000280360	mov	x1, x22
0000000000280364	mov	w2, #0x0
0000000000280368	blr	x8
000000000028036c	ldp	x22, x23, [x21, #0x108]
0000000000280370	cmp	x22, x23
0000000000280374	b.eq	0x2803e8
0000000000280378	mov	x0, x19
000000000028037c	bl	__ZNK9CDVariant5AsIntEv
0000000000280380	strh	w0, [x22, #0x2]
0000000000280384	add	x22, x22, #0x28
0000000000280388	b	0x280370
000000000028038c	mov	w0, #0x28
0000000000280390	bl	0x5759bc ; symbol stub for: __Znwm
0000000000280394	mov	x22, x0
0000000000280398	mov	x1, x21
000000000028039c	bl	__ZN14UndoLineHeightC1EP6CDText
00000000002803a0	ldr	x8, [x21]
00000000002803a4	ldr	x8, [x8, #0x1c8]
00000000002803a8	mov	x0, x21
00000000002803ac	mov	x1, x22
00000000002803b0	mov	w2, #0x0
00000000002803b4	blr	x8
00000000002803b8	b	0x2803e8
00000000002803bc	ldp	x22, x23, [x21, #0x108]
00000000002803c0	cmp	x22, x23
00000000002803c4	b.eq	0x2803e8
00000000002803c8	fmov	d8, #0.75000000
00000000002803cc	mov	x0, x19
00000000002803d0	bl	__ZNK9CDVariant8AsDoubleEv
00000000002803d4	fmul	d0, d0, d8
00000000002803d8	str	d0, [x22, #0x8]
00000000002803dc	add	x22, x22, #0x28
00000000002803e0	cmp	x22, x23
00000000002803e4	b.ne	0x2803cc
00000000002803e8	mov	x0, x21
00000000002803ec	mov	x1, x20
00000000002803f0	mov	x2, x19
00000000002803f4	ldp	x29, x30, [sp, #0x40]
00000000002803f8	ldp	x20, x19, [sp, #0x30]
00000000002803fc	ldp	x22, x21, [sp, #0x20]
0000000000280400	ldp	x24, x23, [sp, #0x10]
0000000000280404	ldp	d9, d8, [sp], #0x50
0000000000280408	b	__ZN8CDObject14SetDrawSettingE10CDXDatumIDRK9CDVariant
000000000028040c	b	0x280410
0000000000280410	mov	x19, x0
0000000000280414	mov	x0, x22
0000000000280418	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000028041c	mov	x0, x19
0000000000280420	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDObjectTag::ApplySettings(DocSettings const&)`

- **符号原名**：`__ZN11CDObjectTag13ApplySettingsERK11DocSettings`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：86 行

```asm
0000000000280d50	sub	sp, sp, #0xd0
0000000000280d54	stp	x20, x19, [sp, #0xb0]
0000000000280d58	stp	x29, x30, [sp, #0xc0]
0000000000280d5c	add	x29, sp, #0xc0
0000000000280d60	mov	x20, x1
0000000000280d64	mov	x19, x0
0000000000280d68	ldr	x8, [x0, #0x70]
0000000000280d6c	ldr	x0, [x8, #0x8]
0000000000280d70	bl	__ZNK12DocumentBase10AllObjectsEv
0000000000280d74	bl	__ZNK11CdSelection19GetTitleBeingEditedEv
0000000000280d78	cmp	x0, x19
0000000000280d7c	b.eq	0x280d90
0000000000280d80	ldrsb	w8, [x19, #0x107]
0000000000280d84	tbnz	w8, #0x1f, 0x280e5c
0000000000280d88	and	x8, x8, #0xff
0000000000280d8c	cbz	x8, 0x280e64
0000000000280d90	add	x0, sp, #0x48
0000000000280d94	mov	x1, x20
0000000000280d98	bl	__ZN11DocSettingsC2ERKS_
0000000000280d9c	add	x0, sp, #0x48
0000000000280da0	mov	w1, #0x60
0000000000280da4	bl	__ZN11DocSettings21SetLabelStyleFaceMaskEh
0000000000280da8	add	x0, sp, #0x48
0000000000280dac	mov	w1, #0x81c
0000000000280db0	bl	__ZNK11DocSettings10HasSettingE10CDXDatumID
0000000000280db4	cbz	w0, 0x280df0
0000000000280db8	add	x0, sp, #0x48
0000000000280dbc	mov	w1, #0x81c
0000000000280dc0	bl	__ZNK11DocSettings10GetSettingE10CDXDatumID
0000000000280dc4	bl	__ZNK9CDVariant8AsDoubleEv
0000000000280dc8	fmov	d1, #0.75000000
0000000000280dcc	fmul	d0, d0, d1
0000000000280dd0	mov	x0, sp
0000000000280dd4	bl	__ZN9CDVariantC1Ed
0000000000280dd8	add	x0, sp, #0x48
0000000000280ddc	mov	x2, sp
0000000000280de0	mov	w1, #0x81c
0000000000280de4	bl	__ZN11DocSettings10SetSettingE10CDXDatumIDRK9CDVariant
0000000000280de8	mov	x0, sp
0000000000280dec	bl	__ZN9CDVariantD1Ev
0000000000280df0	add	x20, sp, #0x48
0000000000280df4	add	x1, sp, #0x48
0000000000280df8	mov	x0, x19
0000000000280dfc	bl	__ZN6CDText13ApplySettingsERK11DocSettings
0000000000280e00	add	x8, x20, #0x48
0000000000280e04	str	x8, [sp]
0000000000280e08	mov	x0, sp
0000000000280e0c	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000280e10	add	x0, x20, #0x30
0000000000280e14	ldr	x1, [sp, #0x80]
0000000000280e18	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000280e1c	ldr	x19, [sp, #0x50]
0000000000280e20	cbz	x19, 0x280e4c
0000000000280e24	add	x8, x19, #0x8
0000000000280e28	mov	x9, #-0x1
0000000000280e2c	ldaddal	x9, x8, [x8]
0000000000280e30	cbnz	x8, 0x280e4c
0000000000280e34	ldr	x8, [x19]
0000000000280e38	ldr	x8, [x8, #0x10]
0000000000280e3c	mov	x0, x19
0000000000280e40	blr	x8
0000000000280e44	mov	x0, x19
0000000000280e48	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
0000000000280e4c	ldp	x29, x30, [sp, #0xc0]
0000000000280e50	ldp	x20, x19, [sp, #0xb0]
0000000000280e54	add	sp, sp, #0xd0
0000000000280e58	ret
0000000000280e5c	ldr	x8, [x19, #0xf8]
0000000000280e60	cbnz	x8, 0x280d90
0000000000280e64	mov	x0, x19
0000000000280e68	mov	x1, x20
0000000000280e6c	ldp	x29, x30, [sp, #0xc0]
0000000000280e70	ldp	x20, x19, [sp, #0xb0]
0000000000280e74	add	sp, sp, #0xd0
0000000000280e78	b	__ZN8CDObject13ApplySettingsERK11DocSettings
0000000000280e7c	mov	x19, x0
0000000000280e80	mov	x0, sp
0000000000280e84	bl	__ZN9CDVariantD1Ev
0000000000280e88	b	0x280e98
0000000000280e8c	b	0x280e94
0000000000280e90	b	0x280e94
0000000000280e94	mov	x19, x0
0000000000280e98	add	x0, sp, #0x48
0000000000280e9c	bl	__ZN11DocSettingsD1Ev
0000000000280ea0	mov	x0, x19
0000000000280ea4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDObjectTag::TransformedParent(cs::MatrixTemplate2D<double> const&)`

- **符号原名**：`__ZN11CDObjectTag17TransformedParentERKN2cs16MatrixTemplate2DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：78 行

```asm
000000000027ffc4	sub	sp, sp, #0x70
000000000027ffc8	stp	x22, x21, [sp, #0x40]
000000000027ffcc	stp	x20, x19, [sp, #0x50]
000000000027ffd0	stp	x29, x30, [sp, #0x60]
000000000027ffd4	add	x29, sp, #0x60
000000000027ffd8	mov	x19, x1
000000000027ffdc	mov	x20, x0
000000000027ffe0	add	x21, x0, #0x210
000000000027ffe4	ldr	w8, [x0, #0x218]
000000000027ffe8	cmp	w8, #0x2
000000000027ffec	b.eq	0x28001c
000000000027fff0	cmp	w8, #0x1
000000000027fff4	b.ne	0x28007c
000000000027fff8	ldp	d1, d0, [x19]
000000000027fffc	bl	0x575b54 ; symbol stub for: _atan2
0000000000280000	fcmp	d0, #0.0
0000000000280004	b.eq	0x28007c
0000000000280008	ldr	d1, [x20, #0x220]
000000000028000c	fadd	d0, d0, d1
0000000000280010	mov	x0, x21
0000000000280014	bl	__ZN20CDPositionableObject19SetPositioningAngleEd
0000000000280018	b	0x28007c
000000000028001c	ldp	q1, q0, [x19]
0000000000280020	fmul.2d	v0, v0, v0
0000000000280024	fmla.2d	v0, v1, v1
0000000000280028	mov	d2, v0[1]
000000000028002c	fmov	d1, #-1.00000000
0000000000280030	fadd	d2, d2, d1
0000000000280034	fabs	d3, d2
0000000000280038	adrp	x8, 778 ; 0x58a000
000000000028003c	ldr	d2, [x8, #0x3d8]
0000000000280040	fcmp	d3, d2
0000000000280044	b.gt	0x280058
0000000000280048	fadd	d1, d0, d1
000000000028004c	fabs	d1, d1
0000000000280050	fcmp	d1, d2
0000000000280054	b.le	0x28007c
0000000000280058	fsqrt.2d	v0, v0
000000000028005c	add	x8, x20, #0x228
0000000000280060	ldr	q1, [x8]
0000000000280064	fmul.2d	v0, v1, v0
0000000000280068	str	q0, [sp, #0x20]
000000000028006c	str	xzr, [sp, #0x30]
0000000000280070	add	x1, sp, #0x20
0000000000280074	mov	x0, x21
0000000000280078	bl	__ZN20CDPositionableObject20SetPositioningOffsetERKN2cs15PointTemplate3DIdEE
000000000028007c	ldr	x8, [x20]
0000000000280080	ldr	x9, [x8, #0x1f8]
0000000000280084	add	x21, sp, #0x8
0000000000280088	add	x8, sp, #0x8
000000000028008c	mov	x0, x20
0000000000280090	blr	x9
0000000000280094	ld1r.2d	{ v0 }, [x21], #8
0000000000280098	ldr	d1, [x21]
000000000028009c	ldp	q2, q3, [x19]
00000000002800a0	fmul.2d	v1, v3, v1[0]
00000000002800a4	fmla.2d	v1, v0, v2
00000000002800a8	ldr	q0, [x19, #0x20]
00000000002800ac	fadd.2d	v0, v0, v1
00000000002800b0	str	q0, [sp, #0x20]
00000000002800b4	ldr	d0, [sp, #0x18]
00000000002800b8	str	d0, [sp, #0x30]
00000000002800bc	add	x1, sp, #0x20
00000000002800c0	mov	x0, x20
00000000002800c4	bl	__ZN12_GLOBAL__N_121SyncOffsetTagPositionER11CDObjectTagRKN2cs15PointTemplate3DIdEE
00000000002800c8	adrp	x8, 1164 ; 0x70c000
00000000002800cc	add	x8, x8, #0x782
00000000002800d0	ldrb	w8, [x8]
00000000002800d4	cbz	w8, 0x2800e8
00000000002800d8	mov	x0, x20
00000000002800dc	mov	x1, x19
00000000002800e0	mov	x2, #0x0
00000000002800e4	bl	__ZN6CDText16ResizeOneCaptionERKN2cs16MatrixTemplate2DIdEEPS3_
00000000002800e8	ldp	x29, x30, [sp, #0x60]
00000000002800ec	ldp	x20, x19, [sp, #0x50]
00000000002800f0	ldp	x22, x21, [sp, #0x40]
00000000002800f4	add	sp, sp, #0x70
00000000002800f8	ret
```

### `CDObjectTag::IsEditable() const`

- **符号原名**：`__ZNK11CDObjectTag10IsEditableEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：72 行

```asm
000000000027fd00	add	x1, x0, #0x248
000000000027fd04	ldrsb	w8, [x0, #0x25f]
000000000027fd08	tbnz	w8, #0x1f, 0x27fd28
000000000027fd0c	and	w9, w8, #0xff
000000000027fd10	cmp	w9, #0x6
000000000027fd14	b.eq	0x27fdbc
000000000027fd18	mov	x8, x1
000000000027fd1c	cmp	w9, #0x7
000000000027fd20	b.eq	0x27fd90
000000000027fd24	b	0x27fe04
000000000027fd28	ldr	x8, [x0, #0x250]
000000000027fd2c	cmp	x8, #0x6
000000000027fd30	b.ne	0x27fd84
000000000027fd34	ldr	x8, [x1]
000000000027fd38	ldr	w9, [x8]
000000000027fd3c	mov	w10, #0x756e
000000000027fd40	movk	w10, #0x626d, lsl #16
000000000027fd44	eor	w9, w9, w10
000000000027fd48	ldrh	w10, [x8, #0x4]
000000000027fd4c	mov	w11, #0x7265
000000000027fd50	eor	w10, w10, w11
000000000027fd54	orr	w9, w9, w10
000000000027fd58	cbz	w9, 0x27fe18
000000000027fd5c	ldr	w9, [x8]
000000000027fd60	mov	w10, #0x6469
000000000027fd64	movk	w10, #0x6574, lsl #16
000000000027fd68	eor	w9, w9, w10
000000000027fd6c	ldrh	w8, [x8, #0x4]
000000000027fd70	mov	w10, #0x6d72
000000000027fd74	eor	w8, w8, w10
000000000027fd78	orr	w8, w9, w8
000000000027fd7c	cbz	w8, 0x27fe18
000000000027fd80	ldr	x8, [x0, #0x250]
000000000027fd84	cmp	x8, #0x7
000000000027fd88	b.ne	0x27fe04
000000000027fd8c	ldr	x8, [x1]
000000000027fd90	ldr	w9, [x8]
000000000027fd94	mov	w10, #0x6568
000000000027fd98	movk	w10, #0x6461, lsl #16
000000000027fd9c	eor	w9, w9, w10
000000000027fda0	ldur	w8, [x8, #0x3]
000000000027fda4	mov	w10, #0x6964
000000000027fda8	movk	w10, #0x676e, lsl #16
000000000027fdac	eor	w8, w8, w10
000000000027fdb0	orr	w8, w9, w8
000000000027fdb4	cbnz	w8, 0x27fe04
000000000027fdb8	b	0x27fe18
000000000027fdbc	ldr	w8, [x1]
000000000027fdc0	mov	w9, #0x756e
000000000027fdc4	movk	w9, #0x626d, lsl #16
000000000027fdc8	eor	w8, w8, w9
000000000027fdcc	ldrh	w9, [x1, #0x4]
000000000027fdd0	mov	w10, #0x7265
000000000027fdd4	eor	w9, w9, w10
000000000027fdd8	orr	w8, w8, w9
000000000027fddc	cbz	w8, 0x27fe18
000000000027fde0	ldr	w8, [x1]
000000000027fde4	mov	w9, #0x6469
000000000027fde8	movk	w9, #0x6574, lsl #16
000000000027fdec	eor	w8, w8, w9
000000000027fdf0	ldrh	w9, [x1, #0x4]
000000000027fdf4	mov	w10, #0x6d72
000000000027fdf8	eor	w9, w9, w10
000000000027fdfc	orr	w8, w8, w9
000000000027fe00	cbz	w8, 0x27fe18
000000000027fe04	ldr	x0, [x0, #0x2a0]
000000000027fe08	cbz	x0, 0x27fe1c
000000000027fe0c	ldr	x8, [x0]
000000000027fe10	ldr	x2, [x8, #0x188]
000000000027fe14	br	x2
000000000027fe18	mov	w0, #0x1
000000000027fe1c	ret
```

### `CDObjectTag::GetDrawStyles() const`

- **符号原名**：`__ZNK11CDObjectTag13GetDrawStylesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：68 行

```asm
0000000000280c40	sub	sp, sp, #0x80
0000000000280c44	stp	x24, x23, [sp, #0x40]
0000000000280c48	stp	x22, x21, [sp, #0x50]
0000000000280c4c	stp	x20, x19, [sp, #0x60]
0000000000280c50	stp	x29, x30, [sp, #0x70]
0000000000280c54	add	x29, sp, #0x70
0000000000280c58	mov	x20, x0
0000000000280c5c	mov	x19, x8
0000000000280c60	ldr	x0, [x0, #0x2a0]
0000000000280c64	cbz	x0, 0x280d10
0000000000280c68	bl	__ZNK8CDObject14HasPerspectiveEv
0000000000280c6c	cbz	w0, 0x280d10
0000000000280c70	stp	xzr, xzr, [x19]
0000000000280c74	str	xzr, [x19, #0x10]
0000000000280c78	ldp	x1, x2, [x20, #0x108]
0000000000280c7c	sub	x8, x2, x1
0000000000280c80	asr	x8, x8, #3
0000000000280c84	mov	x9, #-0x3333333333333334
0000000000280c88	movk	x9, #0xcccd
0000000000280c8c	mul	x3, x8, x9
0000000000280c90	mov	x0, x19
0000000000280c94	bl	__ZNSt3__16vectorI19CaptionStyleElementNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
0000000000280c98	ldp	x8, x23, [x19]
0000000000280c9c	cmp	x8, x23
0000000000280ca0	b.eq	0x280cf8
0000000000280ca4	add	x21, x8, #0x14
0000000000280ca8	ldr	x22, [x20, #0x70]
0000000000280cac	add	x0, sp, #0x20
0000000000280cb0	mov	x1, x21
0000000000280cb4	bl	__ZN7CDColorC1ERKS_
0000000000280cb8	ldr	x0, [x20, #0x2a0]
0000000000280cbc	ldr	x8, [x0]
0000000000280cc0	ldr	x9, [x8, #0x1f8]
0000000000280cc4	add	x8, sp, #0x8
0000000000280cc8	blr	x9
0000000000280ccc	ldr	d0, [sp, #0x18]
0000000000280cd0	add	x8, sp, #0x30
0000000000280cd4	add	x1, sp, #0x20
0000000000280cd8	mov	x0, x22
0000000000280cdc	bl	__ZNK4Page25CalculateDepthFadedColourE7CDColord
0000000000280ce0	ldr	q0, [sp, #0x30]
0000000000280ce4	str	q0, [x21]
0000000000280ce8	add	x8, x21, #0x14
0000000000280cec	add	x21, x21, #0x28
0000000000280cf0	cmp	x8, x23
0000000000280cf4	b.ne	0x280ca8
0000000000280cf8	ldp	x29, x30, [sp, #0x70]
0000000000280cfc	ldp	x20, x19, [sp, #0x60]
0000000000280d00	ldp	x22, x21, [sp, #0x50]
0000000000280d04	ldp	x24, x23, [sp, #0x40]
0000000000280d08	add	sp, sp, #0x80
0000000000280d0c	ret
0000000000280d10	mov	x8, x19
0000000000280d14	mov	x0, x20
0000000000280d18	ldp	x29, x30, [sp, #0x70]
0000000000280d1c	ldp	x20, x19, [sp, #0x60]
0000000000280d20	ldp	x22, x21, [sp, #0x50]
0000000000280d24	ldp	x24, x23, [sp, #0x40]
0000000000280d28	add	sp, sp, #0x80
0000000000280d2c	b	__ZNK6CDText13GetDrawStylesEv
0000000000280d30	b	0x280d34
0000000000280d34	mov	x20, x0
0000000000280d38	ldr	x0, [x19]
0000000000280d3c	cbz	x0, 0x280d48
0000000000280d40	str	x0, [x19, #0x8]
0000000000280d44	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000280d48	mov	x0, x20
0000000000280d4c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDObjectTag::ValueMatches(CDObjectTag const&) const`

- **符号原名**：`__ZNK11CDObjectTag12ValueMatchesERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：65 行

```asm
000000000027fe4c	stp	x29, x30, [sp, #-0x10]!
000000000027fe50	mov	x29, sp
000000000027fe54	ldr	w8, [x0, #0x240]
000000000027fe58	ldr	w9, [x1, #0x240]
000000000027fe5c	cmp	w8, w9
000000000027fe60	b.ne	0x27ff2c
000000000027fe64	cmp	w8, #0x3
000000000027fe68	b.eq	0x27fe8c
000000000027fe6c	cmp	w8, #0x2
000000000027fe70	b.eq	0x27fea4
000000000027fe74	cmp	w8, #0x1
000000000027fe78	b.ne	0x27ff2c
000000000027fe7c	ldr	d0, [x0, #0x268]
000000000027fe80	ldr	d1, [x1, #0x268]
000000000027fe84	fcmp	d0, d1
000000000027fe88	b	0x27feb0
000000000027fe8c	ldrsb	w9, [x0, #0x287]
000000000027fe90	and	x8, x9, #0xff
000000000027fe94	tbnz	w9, #0x1f, 0x27feb8
000000000027fe98	mov	x9, x8
000000000027fe9c	cbnz	x9, 0x27fec0
000000000027fea0	b	0x27ff2c
000000000027fea4	ldr	w8, [x0, #0x264]
000000000027fea8	ldr	w9, [x1, #0x264]
000000000027feac	cmp	w8, w9
000000000027feb0	cset	w0, eq
000000000027feb4	b	0x27ff30
000000000027feb8	ldr	x9, [x0, #0x278]
000000000027febc	cbz	x9, 0x27ff2c
000000000027fec0	sxtb	w9, w8
000000000027fec4	ldr	x10, [x0, #0x278]
000000000027fec8	cmp	w9, #0x0
000000000027fecc	csel	x2, x10, x8, lt
000000000027fed0	ldrb	w9, [x1, #0x287]
000000000027fed4	sxtb	w10, w9
000000000027fed8	ldr	x11, [x1, #0x278]
000000000027fedc	cmp	w10, #0x0
000000000027fee0	csel	x9, x11, x9, lt
000000000027fee4	cmp	x2, x9
000000000027fee8	b.ne	0x27ff2c
000000000027feec	add	x9, x0, #0x270
000000000027fef0	add	x11, x1, #0x270
000000000027fef4	ldr	x12, [x1, #0x270]
000000000027fef8	cmp	w10, #0x0
000000000027fefc	csel	x1, x12, x11, lt
000000000027ff00	tbnz	w8, #0x7, 0x27ff38
000000000027ff04	cbz	x2, 0x27ff48
000000000027ff08	sub	x8, x8, #0x1
000000000027ff0c	ldrb	w10, [x9], #0x1
000000000027ff10	ldrb	w11, [x1], #0x1
000000000027ff14	cmp	w10, w11
000000000027ff18	cset	w0, eq
000000000027ff1c	ccmp	x8, #0x0, #0x4, eq
000000000027ff20	sub	x8, x8, #0x1
000000000027ff24	b.ne	0x27ff0c
000000000027ff28	b	0x27ff30
000000000027ff2c	mov	w0, #0x0
000000000027ff30	ldp	x29, x30, [sp], #0x10
000000000027ff34	ret
000000000027ff38	ldr	x0, [x9]
000000000027ff3c	bl	0x575e84 ; symbol stub for: _memcmp
000000000027ff40	cmp	w0, #0x0
000000000027ff44	b	0x27feb0
000000000027ff48	mov	w0, #0x1
000000000027ff4c	b	0x27ff30
```

### `CDObjectTag::Clone() const`

- **符号原名**：`__ZNK11CDObjectTag5CloneEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：65 行

```asm
0000000000280ea8	stp	x22, x21, [sp, #-0x30]!
0000000000280eac	stp	x20, x19, [sp, #0x10]
0000000000280eb0	stp	x29, x30, [sp, #0x20]
0000000000280eb4	add	x29, sp, #0x20
0000000000280eb8	mov	x20, x0
0000000000280ebc	mov	w0, #0x2b0
0000000000280ec0	bl	0x5759bc ; symbol stub for: __Znwm
0000000000280ec4	mov	x19, x0
0000000000280ec8	ldr	x1, [x20, #0x70]
0000000000280ecc	add	x21, x20, #0x248
0000000000280ed0	mov	x2, x21
0000000000280ed4	bl	__ZN11CDObjectTagC2EP4PageRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
0000000000280ed8	ldr	w8, [x20, #0x240]
0000000000280edc	str	w8, [x19, #0x240]
0000000000280ee0	add	x0, x19, #0x248
0000000000280ee4	mov	x1, x21
0000000000280ee8	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000280eec	ldrh	w8, [x20, #0x260]
0000000000280ef0	strh	w8, [x19, #0x260]
0000000000280ef4	ldr	w8, [x20, #0x264]
0000000000280ef8	str	w8, [x19, #0x264]
0000000000280efc	ldr	d0, [x20, #0x268]
0000000000280f00	str	d0, [x19, #0x268]
0000000000280f04	add	x1, x20, #0x270
0000000000280f08	add	x0, x19, #0x270
0000000000280f0c	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000280f10	add	x1, x20, #0x288
0000000000280f14	add	x0, x19, #0x288
0000000000280f18	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000280f1c	ldr	x8, [x20, #0x2a0]
0000000000280f20	str	x8, [x19, #0x2a0]
0000000000280f24	ldrb	w8, [x20, #0x2a8]
0000000000280f28	strb	w8, [x19, #0x2a8]
0000000000280f2c	ldrsb	w8, [x20, #0x107]
0000000000280f30	tbnz	w8, #0x1f, 0x280f40
0000000000280f34	and	x8, x8, #0xff
0000000000280f38	cbnz	x8, 0x280f48
0000000000280f3c	b	0x280f6c
0000000000280f40	ldr	x8, [x20, #0xf8]
0000000000280f44	cbz	x8, 0x280f6c
0000000000280f48	add	x1, x20, #0x108
0000000000280f4c	mov	x0, x19
0000000000280f50	bl	__ZN6CDText9SetStylesERKNSt3__16vectorI19CaptionStyleElementNS0_9allocatorIS2_EEEE
0000000000280f54	add	x1, x20, #0xf0
0000000000280f58	ldr	x8, [x19]
0000000000280f5c	ldr	x8, [x8, #0x480]
0000000000280f60	mov	x0, x19
0000000000280f64	mov	w2, #0x0
0000000000280f68	blr	x8
0000000000280f6c	mov	x0, x19
0000000000280f70	ldp	x29, x30, [sp, #0x20]
0000000000280f74	ldp	x20, x19, [sp, #0x10]
0000000000280f78	ldp	x22, x21, [sp], #0x30
0000000000280f7c	ret
0000000000280f80	mov	x20, x0
0000000000280f84	mov	x0, x19
0000000000280f88	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000280f8c	b	0x280fa4
0000000000280f90	mov	x20, x0
0000000000280f94	ldr	x8, [x19]
0000000000280f98	ldr	x8, [x8, #0x8]
0000000000280f9c	mov	x0, x19
0000000000280fa0	blr	x8
0000000000280fa4	mov	x0, x20
0000000000280fa8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDObjectTag::UpdateOnMove(CdSelection const&)`

- **符号原名**：`__ZN11CDObjectTag12UpdateOnMoveERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：61 行

```asm
000000000027fc0c	sub	sp, sp, #0x80
000000000027fc10	stp	x20, x19, [sp, #0x60]
000000000027fc14	stp	x29, x30, [sp, #0x70]
000000000027fc18	add	x29, sp, #0x70
000000000027fc1c	mov	x19, x0
000000000027fc20	ldr	x0, [x0, #0x2a0]
000000000027fc24	cbz	x0, 0x27fcf0
000000000027fc28	ldr	x8, [x0]
000000000027fc2c	ldr	x8, [x8, #0x1c0]
000000000027fc30	blr	x8
000000000027fc34	add	x20, x19, #0x210
000000000027fc38	ldr	w8, [x19, #0x218]
000000000027fc3c	cmp	w8, #0x3
000000000027fc40	b.ne	0x27fc5c
000000000027fc44	ldr	x8, [x19]
000000000027fc48	ldr	x9, [x8, #0x1f8]
000000000027fc4c	sub	x8, x29, #0x30
000000000027fc50	mov	x0, x19
000000000027fc54	blr	x9
000000000027fc58	b	0x27fcb4
000000000027fc5c	mov	x0, x20
000000000027fc60	mov	w1, #0x2
000000000027fc64	bl	__ZN20CDPositionableObject14SetPositioningE15PositioningType
000000000027fc68	ldr	x8, [x19]
000000000027fc6c	ldr	x9, [x8, #0x1f8]
000000000027fc70	add	x8, sp, #0x20
000000000027fc74	mov	x0, x19
000000000027fc78	blr	x9
000000000027fc7c	ldr	x0, [x19, #0x2a0]
000000000027fc80	ldr	x8, [x0]
000000000027fc84	ldr	x9, [x8, #0x178]
000000000027fc88	mov	x8, sp
000000000027fc8c	mov	x1, x19
000000000027fc90	blr	x9
000000000027fc94	ldr	d0, [sp, #0x30]
000000000027fc98	ldr	d1, [sp, #0x10]
000000000027fc9c	fsub	d0, d0, d1
000000000027fca0	ldr	q1, [sp, #0x20]
000000000027fca4	ldr	q2, [sp]
000000000027fca8	fsub.2d	v1, v1, v2
000000000027fcac	stur	q1, [x29, #-0x30]
000000000027fcb0	stur	d0, [x29, #-0x20]
000000000027fcb4	sub	x1, x29, #0x30
000000000027fcb8	mov	x0, x20
000000000027fcbc	bl	__ZN20CDPositionableObject20SetPositioningOffsetERKN2cs15PointTemplate3DIdEE
000000000027fcc0	ldr	x8, [x19]
000000000027fcc4	ldr	x8, [x8, #0xb0]
000000000027fcc8	mov	x0, x19
000000000027fccc	blr	x8
000000000027fcd0	ldr	x0, [x19, #0x2a0]
000000000027fcd4	ldr	x8, [x0]
000000000027fcd8	ldr	x8, [x8, #0xb0]
000000000027fcdc	blr	x8
000000000027fce0	ldr	x0, [x19, #0x2a0]
000000000027fce4	ldr	x8, [x0]
000000000027fce8	ldr	x8, [x8, #0x1c0]
000000000027fcec	blr	x8
000000000027fcf0	ldp	x29, x30, [sp, #0x70]
000000000027fcf4	ldp	x20, x19, [sp, #0x60]
000000000027fcf8	add	sp, sp, #0x80
000000000027fcfc	ret
```

### `CDObjectTag::TransformedParent(cs::MatrixTemplate3D<double> const&)`

- **符号原名**：`__ZN11CDObjectTag17TransformedParentERKN2cs16MatrixTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：61 行

```asm
0000000000280148	sub	sp, sp, #0x80
000000000028014c	stp	x20, x19, [sp, #0x60]
0000000000280150	stp	x29, x30, [sp, #0x70]
0000000000280154	add	x29, sp, #0x70
0000000000280158	mov	x20, x1
000000000028015c	mov	x19, x0
0000000000280160	ldur	q0, [x1, #0x8]
0000000000280164	ldur	q1, [x1, #0x28]
0000000000280168	fmul.2d	v1, v1, v1
000000000028016c	fmla.2d	v1, v0, v0
0000000000280170	ldur	q0, [x1, #0x48]
0000000000280174	fmla.2d	v1, v0, v0
0000000000280178	fsqrt.2d	v0, v1
000000000028017c	str	q0, [sp]
0000000000280180	ldr	w8, [x0, #0x218]
0000000000280184	cmp	w8, #0x2
0000000000280188	b.ne	0x2801bc
000000000028018c	mov	x0, x20
0000000000280190	bl	__ZNK2cs16MatrixTemplate3DIdE9IsScalingEv
0000000000280194	cbz	w0, 0x2801bc
0000000000280198	add	x0, x19, #0x210
000000000028019c	add	x8, x19, #0x228
00000000002801a0	ldr	q0, [x8]
00000000002801a4	ldr	q1, [sp]
00000000002801a8	fmul.2d	v0, v1, v0
00000000002801ac	str	q0, [sp, #0x10]
00000000002801b0	str	xzr, [sp, #0x20]
00000000002801b4	add	x1, sp, #0x10
00000000002801b8	bl	__ZN20CDPositionableObject20SetPositioningOffsetERKN2cs15PointTemplate3DIdEE
00000000002801bc	ldr	x8, [x19]
00000000002801c0	ldr	x9, [x8, #0x1f8]
00000000002801c4	sub	x8, x29, #0x28
00000000002801c8	mov	x0, x19
00000000002801cc	blr	x9
00000000002801d0	add	x8, sp, #0x10
00000000002801d4	sub	x1, x29, #0x28
00000000002801d8	mov	x0, x20
00000000002801dc	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
00000000002801e0	add	x1, sp, #0x10
00000000002801e4	mov	x0, x19
00000000002801e8	bl	__ZN12_GLOBAL__N_121SyncOffsetTagPositionER11CDObjectTagRKN2cs15PointTemplate3DIdEE
00000000002801ec	adrp	x8, 1164 ; 0x70c000
00000000002801f0	add	x8, x8, #0x782
00000000002801f4	ldrb	w8, [x8]
00000000002801f8	cbz	w8, 0x28022c
00000000002801fc	movi.2d	v0, #0000000000000000
0000000000280200	ldr	q2, [sp]
0000000000280204	fmul.2d	v0, v2, v0
0000000000280208	mov.16b	v1, v0
000000000028020c	mov.d	v1[1], v2[1]
0000000000280210	mov.d	v2[1], v0[1]
0000000000280214	stp	q2, q1, [sp, #0x10]
0000000000280218	str	q0, [sp, #0x30]
000000000028021c	add	x1, sp, #0x10
0000000000280220	mov	x0, x19
0000000000280224	mov	x2, #0x0
0000000000280228	bl	__ZN6CDText16ResizeOneCaptionERKN2cs16MatrixTemplate2DIdEEPS3_
000000000028022c	ldp	x29, x30, [sp, #0x70]
0000000000280230	ldp	x20, x19, [sp, #0x60]
0000000000280234	add	sp, sp, #0x80
0000000000280238	ret
```

### `CDObjectTag::CDObjectTag(Page*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN11CDObjectTagC2EP4PageRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：60 行

```asm
000000000027edf0	stp	x22, x21, [sp, #-0x30]!
000000000027edf4	stp	x20, x19, [sp, #0x10]
000000000027edf8	stp	x29, x30, [sp, #0x20]
000000000027edfc	add	x29, sp, #0x20
000000000027ee00	mov	x21, x2
000000000027ee04	mov	x19, x0
000000000027ee08	bl	__ZN6CDTextC2EP4Page
000000000027ee0c	str	wzr, [x0, #0x218]
000000000027ee10	movi.2d	v0, #0000000000000000
000000000027ee14	stp	q0, q0, [x0, #0x220]
000000000027ee18	adrp	x8, 1049 ; 0x697000
000000000027ee1c	add	x8, x8, #0x40
000000000027ee20	str	x8, [x0]
000000000027ee24	add	x8, x8, #0x4f0
000000000027ee28	str	x8, [x0, #0x210]
000000000027ee2c	str	wzr, [x0, #0x240]
000000000027ee30	add	x20, x0, #0x248
000000000027ee34	ldrsb	w8, [x21, #0x17]
000000000027ee38	tbnz	w8, #0x1f, 0x27ee50
000000000027ee3c	ldr	q0, [x21]
000000000027ee40	ldr	x8, [x21, #0x10]
000000000027ee44	str	x8, [x20, #0x10]
000000000027ee48	str	q0, [x20]
000000000027ee4c	b	0x27ee5c
000000000027ee50	ldp	x1, x2, [x21]
000000000027ee54	mov	x0, x20
000000000027ee58	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000027ee5c	mov	w8, #0x100
000000000027ee60	strh	w8, [x19, #0x260]
000000000027ee64	add	x8, x19, #0x264
000000000027ee68	movi.2d	v0, #0000000000000000
000000000027ee6c	stp	q0, q0, [x8]
000000000027ee70	stp	q0, q0, [x8, #0x20]
000000000027ee74	stur	xzr, [x8, #0x3d]
000000000027ee78	mov	x0, x19
000000000027ee7c	bl	__ZN11CDObjectTag4InitEv
000000000027ee80	mov	x0, x19
000000000027ee84	ldp	x29, x30, [sp, #0x20]
000000000027ee88	ldp	x20, x19, [sp, #0x10]
000000000027ee8c	ldp	x22, x21, [sp], #0x30
000000000027ee90	ret
000000000027ee94	mov	x21, x0
000000000027ee98	b	0x27eed0
000000000027ee9c	mov	x21, x0
000000000027eea0	ldrsb	w8, [x19, #0x29f]
000000000027eea4	tbz	w8, #0x1f, 0x27eeb0
000000000027eea8	ldr	x0, [x19, #0x288]
000000000027eeac	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000027eeb0	ldrsb	w8, [x19, #0x287]
000000000027eeb4	tbz	w8, #0x1f, 0x27eec0
000000000027eeb8	ldr	x0, [x19, #0x270]
000000000027eebc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000027eec0	ldrsb	w8, [x19, #0x25f]
000000000027eec4	tbz	w8, #0x1f, 0x27eed0
000000000027eec8	ldr	x0, [x20]
000000000027eecc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000027eed0	mov	x0, x19
000000000027eed4	bl	__ZN6CDTextD2Ev
000000000027eed8	mov	x0, x21
000000000027eedc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDObjectTag::SetValidationError(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN11CDObjectTag18SetValidationErrorERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：50 行

```asm
00000000002804c0	stp	x22, x21, [sp, #-0x30]!
00000000002804c4	stp	x20, x19, [sp, #0x10]
00000000002804c8	stp	x29, x30, [sp, #0x20]
00000000002804cc	add	x29, sp, #0x20
00000000002804d0	mov	x20, x1
00000000002804d4	mov	x19, x0
00000000002804d8	add	x21, x0, #0x288
00000000002804dc	ldrb	w8, [x1, #0x17]
00000000002804e0	sxtb	w9, w8
00000000002804e4	ldr	x10, [x1, #0x8]
00000000002804e8	cmp	w9, #0x0
00000000002804ec	csel	x2, x10, x8, lt
00000000002804f0	ldrb	w10, [x0, #0x29f]
00000000002804f4	sxtb	w9, w10
00000000002804f8	ldr	x11, [x0, #0x290]
00000000002804fc	cmp	w9, #0x0
0000000000280500	csel	x10, x11, x10, lt
0000000000280504	cmp	x2, x10
0000000000280508	b.ne	0x280564
000000000028050c	ldr	x10, [x21]
0000000000280510	cmp	w9, #0x0
0000000000280514	csel	x1, x10, x21, lt
0000000000280518	tbnz	w8, #0x7, 0x280558
000000000028051c	cbz	x2, 0x280548
0000000000280520	sub	x8, x8, #0x1
0000000000280524	mov	x9, x20
0000000000280528	ldrb	w10, [x9], #0x1
000000000028052c	ldrb	w11, [x1], #0x1
0000000000280530	cmp	w10, w11
0000000000280534	ccmp	x8, #0x0, #0x4, eq
0000000000280538	sub	x8, x8, #0x1
000000000028053c	b.ne	0x280528
0000000000280540	cmp	w10, w11
0000000000280544	b.ne	0x280564
0000000000280548	ldp	x29, x30, [sp, #0x20]
000000000028054c	ldp	x20, x19, [sp, #0x10]
0000000000280550	ldp	x22, x21, [sp], #0x30
0000000000280554	ret
0000000000280558	ldr	x0, [x20]
000000000028055c	bl	0x575e84 ; symbol stub for: _memcmp
0000000000280560	cbz	w0, 0x280548
0000000000280564	mov	x0, x21
0000000000280568	mov	x1, x20
000000000028056c	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000280570	ldr	x0, [x19, #0x70]
0000000000280574	mov	w1, #0x1
0000000000280578	ldp	x29, x30, [sp, #0x20]
000000000028057c	ldp	x20, x19, [sp, #0x10]
0000000000280580	ldp	x22, x21, [sp], #0x30
0000000000280584	b	__ZN4Page23SetTimeToCheckForErrorsEb
```

### `CDObjectTag::ShouldStore() const`

- **符号原名**：`__ZNK11CDObjectTag11ShouldStoreEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：50 行

```asm
000000000028094c	stp	x20, x19, [sp, #-0x20]!
0000000000280950	stp	x29, x30, [sp, #0x10]
0000000000280954	add	x29, sp, #0x10
0000000000280958	mov	x19, x0
000000000028095c	add	x8, x0, #0x248
0000000000280960	ldrsb	w9, [x0, #0x25f]
0000000000280964	tbnz	w9, #0x1f, 0x280974
0000000000280968	cmp	w9, #0x2
000000000028096c	b.eq	0x280984
0000000000280970	b	0x280994
0000000000280974	ldr	x9, [x19, #0x250]
0000000000280978	cmp	x9, #0x2
000000000028097c	b.ne	0x280994
0000000000280980	ldr	x8, [x8]
0000000000280984	ldrh	w8, [x8]
0000000000280988	mov	w9, #0x6672
000000000028098c	cmp	w8, w9
0000000000280990	b.eq	0x280a04
0000000000280994	ldr	x20, [x19, #0x2a0]
0000000000280998	cbz	x20, 0x2809dc
000000000028099c	adrp	x1, 1043 ; 0x693000
00000000002809a0	add	x1, x1, #0x818
00000000002809a4	adrp	x2, 1053 ; 0x69d000
00000000002809a8	add	x2, x2, #0x620
00000000002809ac	mov	x0, x20
00000000002809b0	mov	x3, #0x0
00000000002809b4	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000002809b8	cbnz	x0, 0x280a04
00000000002809bc	adrp	x1, 1043 ; 0x693000
00000000002809c0	add	x1, x1, #0x818
00000000002809c4	adrp	x2, 1062 ; 0x6a6000
00000000002809c8	add	x2, x2, #0x388
00000000002809cc	mov	x0, x20
00000000002809d0	mov	x3, #0x0
00000000002809d4	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000002809d8	cbnz	x0, 0x280a04
00000000002809dc	mov	x0, x19
00000000002809e0	bl	__ZNK11CDObjectTag29RelatesToParameterizedBracketEv
00000000002809e4	cbz	w0, 0x2809fc
00000000002809e8	mov	x0, x19
00000000002809ec	bl	__ZNK11CDObjectTag32IsAttachedToParameterizedBracketEv
00000000002809f0	cbz	w0, 0x280a08
00000000002809f4	ldrb	w8, [x19, #0x3c]
00000000002809f8	cbz	w8, 0x280a04
00000000002809fc	mov	w0, #0x1
0000000000280a00	b	0x280a08
0000000000280a04	mov	w0, #0x0
0000000000280a08	ldp	x29, x30, [sp, #0x10]
0000000000280a0c	ldp	x20, x19, [sp], #0x20
0000000000280a10	ret
```

### `CDObjectTag::IsVisibleOnStore() const`

- **符号原名**：`__ZNK11CDObjectTag16IsVisibleOnStoreEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：38 行

```asm
0000000000280a14	stp	x20, x19, [sp, #-0x20]!
0000000000280a18	stp	x29, x30, [sp, #0x10]
0000000000280a1c	add	x29, sp, #0x10
0000000000280a20	mov	x19, x0
0000000000280a24	bl	__ZNK11CDObjectTag29RelatesToParameterizedBracketEv
0000000000280a28	tbz	w0, #0x0, 0x280a34
0000000000280a2c	mov	w0, #0x0
0000000000280a30	b	0x280aa0
0000000000280a34	add	x8, x19, #0x248
0000000000280a38	ldrsb	w9, [x19, #0x25f]
0000000000280a3c	tbnz	w9, #0x1f, 0x280a4c
0000000000280a40	cmp	w9, #0xc
0000000000280a44	b.eq	0x280a5c
0000000000280a48	b	0x280a8c
0000000000280a4c	ldr	x9, [x19, #0x250]
0000000000280a50	cmp	x9, #0xc
0000000000280a54	b.ne	0x280a8c
0000000000280a58	ldr	x8, [x8]
0000000000280a5c	ldr	x9, [x8]
0000000000280a60	mov	x10, #0x7262
0000000000280a64	movk	x10, #0x6361, lsl #16
0000000000280a68	movk	x10, #0x656b, lsl #32
0000000000280a6c	movk	x10, #0x7574, lsl #48
0000000000280a70	eor	x9, x9, x10
0000000000280a74	ldr	w8, [x8, #0x8]
0000000000280a78	mov	w10, #0x6173
0000000000280a7c	movk	w10, #0x6567, lsl #16
0000000000280a80	eor	x8, x8, x10
0000000000280a84	orr	x8, x9, x8
0000000000280a88	cbz	x8, 0x280a9c
0000000000280a8c	ldrb	w8, [x19, #0x3c]
0000000000280a90	cmp	w8, #0x0
0000000000280a94	cset	w0, ne
0000000000280a98	b	0x280aa0
0000000000280a9c	mov	w0, #0x1
0000000000280aa0	ldp	x29, x30, [sp, #0x10]
0000000000280aa4	ldp	x20, x19, [sp], #0x20
0000000000280aa8	ret
```

### `CDObjectTag::WriteCDX(CdSelection const&, int&) const`

- **符号原名**：`__ZNK11CDObjectTag8WriteCDXERK11CdSelectionRi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：35 行

```asm
000000000027f960	stp	x22, x21, [sp, #-0x30]!
000000000027f964	stp	x20, x19, [sp, #0x10]
000000000027f968	stp	x29, x30, [sp, #0x20]
000000000027f96c	add	x29, sp, #0x20
000000000027f970	mov	x20, x2
000000000027f974	mov	x21, x1
000000000027f978	mov	x22, x0
000000000027f97c	mov	w0, #0x190
000000000027f980	bl	0x5759bc ; symbol stub for: __Znwm
000000000027f984	mov	x19, x0
000000000027f988	ldr	w1, [x22, #0x2c]
000000000027f98c	bl	0x573784 ; symbol stub for: __ZN12CDXObjectTagC1Ei
000000000027f990	ldr	x8, [x22]
000000000027f994	ldr	x8, [x8, #0x340]
000000000027f998	mov	x0, x22
000000000027f99c	mov	x1, x21
000000000027f9a0	mov	x2, x20
000000000027f9a4	mov	x3, x19
000000000027f9a8	blr	x8
000000000027f9ac	mov	x0, x19
000000000027f9b0	ldp	x29, x30, [sp, #0x20]
000000000027f9b4	ldp	x20, x19, [sp, #0x10]
000000000027f9b8	ldp	x22, x21, [sp], #0x30
000000000027f9bc	ret
000000000027f9c0	mov	x20, x0
000000000027f9c4	ldr	x8, [x19]
000000000027f9c8	ldr	x8, [x8, #0x48]
000000000027f9cc	mov	x0, x19
000000000027f9d0	blr	x8
000000000027f9d4	b	0x27f9e4
000000000027f9d8	mov	x20, x0
000000000027f9dc	mov	x0, x19
000000000027f9e0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000027f9e4	mov	x0, x20
000000000027f9e8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDObjectTag::FlippedParent(FlipType)`

- **符号原名**：`__ZN11CDObjectTag13FlippedParentE8FlipType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：35 行

```asm
000000000028023c	sub	sp, sp, #0x30
0000000000280240	stp	x29, x30, [sp, #0x20]
0000000000280244	add	x29, sp, #0x20
0000000000280248	mov	x8, x0
000000000028024c	add	x0, x0, #0x210
0000000000280250	ldr	w9, [x8, #0x218]
0000000000280254	cmp	w9, #0x2
0000000000280258	b.eq	0x280274
000000000028025c	cmp	w9, #0x1
0000000000280260	b.ne	0x2802bc
0000000000280264	ldr	d0, [x8, #0x220]
0000000000280268	cbz	w1, 0x280288
000000000028026c	fneg	d0, d0
0000000000280270	b	0x280294
0000000000280274	cbz	w1, 0x2802a0
0000000000280278	ldr	d0, [x8, #0x228]
000000000028027c	ldr	d1, [x8, #0x230]
0000000000280280	fneg	d1, d1
0000000000280284	b	0x2802ac
0000000000280288	adrp	x8, 779 ; 0x58b000
000000000028028c	ldr	d1, [x8, #0x6f8]
0000000000280290	fsub	d0, d1, d0
0000000000280294	ldp	x29, x30, [sp, #0x20]
0000000000280298	add	sp, sp, #0x30
000000000028029c	b	__ZN20CDPositionableObject19SetPositioningAngleEd
00000000002802a0	ldr	d0, [x8, #0x228]
00000000002802a4	fneg	d0, d0
00000000002802a8	ldr	d1, [x8, #0x230]
00000000002802ac	stp	d0, d1, [sp, #0x8]
00000000002802b0	str	xzr, [sp, #0x18]
00000000002802b4	add	x1, sp, #0x8
00000000002802b8	bl	__ZN20CDPositionableObject20SetPositioningOffsetERKN2cs15PointTemplate3DIdEE
00000000002802bc	ldp	x29, x30, [sp, #0x20]
00000000002802c0	add	sp, sp, #0x30
00000000002802c4	ret
```

### `CDObjectTag::SetPos(cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN11CDObjectTag6SetPosERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
000000000027ff50	sub	sp, sp, #0x40
000000000027ff54	stp	x20, x19, [sp, #0x20]
000000000027ff58	stp	x29, x30, [sp, #0x30]
000000000027ff5c	add	x29, sp, #0x30
000000000027ff60	mov	x19, x1
000000000027ff64	mov	x20, x0
000000000027ff68	ldr	x8, [x0]
000000000027ff6c	ldr	x9, [x8, #0x1f8]
000000000027ff70	add	x8, sp, #0x8
000000000027ff74	blr	x9
000000000027ff78	ldr	d0, [x19]
000000000027ff7c	ldr	d1, [sp, #0x8]
000000000027ff80	fcmp	d0, d1
000000000027ff84	b.ne	0x27ffa8
000000000027ff88	ldr	d0, [x19, #0x8]
000000000027ff8c	ldr	d1, [sp, #0x10]
000000000027ff90	fcmp	d0, d1
000000000027ff94	b.ne	0x27ffa8
000000000027ff98	ldr	d0, [x19, #0x10]
000000000027ff9c	ldr	d1, [sp, #0x18]
000000000027ffa0	fcmp	d0, d1
000000000027ffa4	b.eq	0x27ffb4
000000000027ffa8	mov	x0, x20
000000000027ffac	mov	x1, x19
000000000027ffb0	bl	__ZN6CDText6SetPosERKN2cs15PointTemplate3DIdEE
000000000027ffb4	ldp	x29, x30, [sp, #0x30]
000000000027ffb8	ldp	x20, x19, [sp, #0x20]
000000000027ffbc	add	sp, sp, #0x40
000000000027ffc0	ret
```

### `CDObjectTag::SetOwner(CDObject*)`

- **符号原名**：`__ZN11CDObjectTag8SetOwnerEP8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
000000000027f4d8	stp	x20, x19, [sp, #-0x20]!
000000000027f4dc	stp	x29, x30, [sp, #0x10]
000000000027f4e0	add	x29, sp, #0x10
000000000027f4e4	str	x1, [x0, #0x2a0]
000000000027f4e8	cbz	x1, 0x27f53c
000000000027f4ec	mov	x19, x0
000000000027f4f0	adrp	x8, 1044 ; 0x693000
000000000027f4f4	add	x8, x8, #0x818
000000000027f4f8	adrp	x2, 1036 ; 0x68b000
000000000027f4fc	add	x2, x2, #0x170
000000000027f500	mov	x0, x1
000000000027f504	mov	x1, x8
000000000027f508	mov	x3, #0x0
000000000027f50c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000027f510	cbz	x0, 0x27f53c
000000000027f514	mov	x20, x0
000000000027f518	mov	x0, x19
000000000027f51c	bl	__ZNK11CDObjectTag29RelatesToParameterizedBracketEv
000000000027f520	cbz	w0, 0x27f53c
000000000027f524	ldr	x8, [x20]
000000000027f528	ldr	x1, [x8, #0x348]
000000000027f52c	mov	x0, x20
000000000027f530	ldp	x29, x30, [sp, #0x10]
000000000027f534	ldp	x20, x19, [sp], #0x20
000000000027f538	br	x1
000000000027f53c	ldp	x29, x30, [sp, #0x10]
000000000027f540	ldp	x20, x19, [sp], #0x20
000000000027f544	ret
```

### `CDObjectTag::IsHitByTool(ToolID, short, cs::PointTemplate3D<double> const&, bool, bool) const`

- **符号原名**：`__ZNK11CDObjectTag11IsHitByToolE6ToolIDsRKN2cs15PointTemplate3DIdEEbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
00000000002806a8	stp	x24, x23, [sp, #-0x40]!
00000000002806ac	stp	x22, x21, [sp, #0x10]
00000000002806b0	stp	x20, x19, [sp, #0x20]
00000000002806b4	stp	x29, x30, [sp, #0x30]
00000000002806b8	add	x29, sp, #0x30
00000000002806bc	mov	x19, x5
00000000002806c0	mov	x20, x4
00000000002806c4	mov	x21, x3
00000000002806c8	mov	x22, x2
00000000002806cc	mov	x23, x1
00000000002806d0	mov	x24, x0
00000000002806d4	ldr	x8, [x0]
00000000002806d8	ldr	x8, [x8, #0x358]
00000000002806dc	blr	x8
00000000002806e0	mov	w8, #0xb
00000000002806e4	cmp	w0, #0x0
00000000002806e8	csel	w1, w8, w23, ne
00000000002806ec	mov	x0, x24
00000000002806f0	mov	x2, x22
00000000002806f4	mov	x3, x21
00000000002806f8	mov	x4, x20
00000000002806fc	mov	x5, x19
0000000000280700	ldp	x29, x30, [sp, #0x30]
0000000000280704	ldp	x20, x19, [sp, #0x20]
0000000000280708	ldp	x22, x21, [sp, #0x10]
000000000028070c	ldp	x24, x23, [sp], #0x40
0000000000280710	b	__ZNK6CDText11IsHitByToolE6ToolIDsRKN2cs15PointTemplate3DIdEEbb
```

### `CDObjectTag::~CDObjectTag()`

- **符号原名**：`__ZN11CDObjectTagD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
000000000027fa28	stp	x20, x19, [sp, #-0x20]!
000000000027fa2c	stp	x29, x30, [sp, #0x10]
000000000027fa30	add	x29, sp, #0x10
000000000027fa34	mov	x19, x0
000000000027fa38	adrp	x8, 1048 ; 0x697000
000000000027fa3c	add	x8, x8, #0x40
000000000027fa40	str	x8, [x0]
000000000027fa44	add	x8, x8, #0x4f0
000000000027fa48	str	x8, [x0, #0x210]
000000000027fa4c	ldrsb	w8, [x0, #0x29f]
000000000027fa50	tbz	w8, #0x1f, 0x27fa5c
000000000027fa54	ldr	x0, [x19, #0x288]
000000000027fa58	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000027fa5c	ldrsb	w8, [x19, #0x287]
000000000027fa60	tbz	w8, #0x1f, 0x27fa6c
000000000027fa64	ldr	x0, [x19, #0x270]
000000000027fa68	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000027fa6c	ldrsb	w8, [x19, #0x25f]
000000000027fa70	tbz	w8, #0x1f, 0x27fa7c
000000000027fa74	ldr	x0, [x19, #0x248]
000000000027fa78	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000027fa7c	mov	x0, x19
000000000027fa80	ldp	x29, x30, [sp, #0x10]
000000000027fa84	ldp	x20, x19, [sp], #0x20
000000000027fa88	b	__ZN6CDTextD2Ev
```

### `CDObjectTag::CreateUndoDeleteObject()`

- **符号原名**：`__ZN11CDObjectTag22CreateUndoDeleteObjectEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
000000000027f548	stp	x20, x19, [sp, #-0x20]!
000000000027f54c	stp	x29, x30, [sp, #0x10]
000000000027f550	add	x29, sp, #0x10
000000000027f554	mov	x19, x0
000000000027f558	mov	w0, #0x20
000000000027f55c	bl	0x5759bc ; symbol stub for: __Znwm
000000000027f560	mov	x20, x0
000000000027f564	ldr	x8, [x19, #0x70]
000000000027f568	ldr	x1, [x8, #0x8]
000000000027f56c	mov	w2, #0xfb
000000000027f570	bl	__ZN11UndoCommandC2EP11DocumentMaci
000000000027f574	adrp	x8, 1048 ; 0x697000
000000000027f578	add	x8, x8, #0x560
000000000027f57c	str	x8, [x20]
000000000027f580	str	x19, [x20, #0x18]
000000000027f584	mov	x0, x20
000000000027f588	ldp	x29, x30, [sp, #0x10]
000000000027f58c	ldp	x20, x19, [sp], #0x20
000000000027f590	ret
000000000027f594	mov	x19, x0
000000000027f598	mov	x0, x20
000000000027f59c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000027f5a0	mov	x0, x19
000000000027f5a4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDObjectTag::GetDescription() const`

- **符号原名**：`__ZNK11CDObjectTag14GetDescriptionEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
0000000000280648	stp	x20, x19, [sp, #-0x20]!
000000000028064c	stp	x29, x30, [sp, #0x10]
0000000000280650	add	x29, sp, #0x10
0000000000280654	mov	x20, x0
0000000000280658	mov	x19, x8
000000000028065c	bl	__ZNK8CDObject14GetDescriptionEv
0000000000280660	ldrsb	w8, [x20, #0x29f]
0000000000280664	tbnz	w8, #0x1f, 0x280674
0000000000280668	and	x8, x8, #0xff
000000000028066c	cbnz	x8, 0x28067c
0000000000280670	b	0x280688
0000000000280674	ldr	x8, [x20, #0x290]
0000000000280678	cbz	x8, 0x280688
000000000028067c	add	x1, x20, #0x288
0000000000280680	mov	x0, x19
0000000000280684	bl	__ZN19CDObjectDescription15AddTextOnlyLineERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000280688	ldp	x29, x30, [sp, #0x10]
000000000028068c	ldp	x20, x19, [sp], #0x20
0000000000280690	ret
0000000000280694	mov	x20, x0
0000000000280698	mov	x0, x19
000000000028069c	bl	__ZN19CDObjectDescriptionD1Ev
00000000002806a0	mov	x0, x20
00000000002806a4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDObjectTag::Init()`

- **符号原名**：`__ZN11CDObjectTag4InitEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
000000000027eee0	stp	x20, x19, [sp, #-0x20]!
000000000027eee4	stp	x29, x30, [sp, #0x10]
000000000027eee8	add	x29, sp, #0x10
000000000027eeec	str	xzr, [x0, #0x268]
000000000027eef0	str	wzr, [x0, #0x264]
000000000027eef4	ldrsb	w8, [x0, #0x287]
000000000027eef8	tbnz	w8, #0x1f, 0x27ef08
000000000027eefc	strb	wzr, [x0, #0x270]
000000000027ef00	strb	wzr, [x0, #0x287]
000000000027ef04	b	0x27ef14
000000000027ef08	ldr	x8, [x0, #0x270]
000000000027ef0c	strb	wzr, [x8]
000000000027ef10	str	xzr, [x0, #0x278]
000000000027ef14	add	x19, x0, #0x210
000000000027ef18	mov	x0, x19
000000000027ef1c	mov	w1, #0x0
000000000027ef20	bl	__ZN20CDPositionableObject14SetPositioningE15PositioningType
000000000027ef24	movi	d0, #0000000000000000
000000000027ef28	mov	x0, x19
000000000027ef2c	ldp	x29, x30, [sp, #0x10]
000000000027ef30	ldp	x20, x19, [sp], #0x20
000000000027ef34	b	__ZN20CDPositionableObject19SetPositioningAngleEd
```

### `CDObjectTag::BeginDrag() const`

- **符号原名**：`__ZNK11CDObjectTag9BeginDragEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
00000000002805f0	stp	x20, x19, [sp, #-0x20]!
00000000002805f4	stp	x29, x30, [sp, #0x10]
00000000002805f8	add	x29, sp, #0x10
00000000002805fc	mov	x19, x0
0000000000280600	ldr	x8, [x0]
0000000000280604	ldr	x8, [x8, #0x358]
0000000000280608	blr	x8
000000000028060c	cbz	w0, 0x28063c
0000000000280610	ldr	x8, [x19]
0000000000280614	ldr	x8, [x8, #0xb0]
0000000000280618	mov	x0, x19
000000000028061c	blr	x8
0000000000280620	mov	x0, x19
0000000000280624	bl	__ZNK8CDObject22InvalidateHighlightingEv
0000000000280628	ldr	x0, [x19, #0x70]
000000000028062c	mov	w1, #0x1
0000000000280630	ldp	x29, x30, [sp, #0x10]
0000000000280634	ldp	x20, x19, [sp], #0x20
0000000000280638	b	__ZN4Page23SetTimeToCheckForErrorsEb
000000000028063c	ldp	x29, x30, [sp, #0x10]
0000000000280640	ldp	x20, x19, [sp], #0x20
0000000000280644	ret
```

### `CDObjectTag::GetDefaultLabelStyle() const`

- **符号原名**：`__ZNK11CDObjectTag20GetDefaultLabelStyleEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
000000000028043c	sub	sp, sp, #0x30
0000000000280440	stp	x20, x19, [sp, #0x10]
0000000000280444	stp	x29, x30, [sp, #0x20]
0000000000280448	add	x29, sp, #0x20
000000000028044c	mov	x19, x0
0000000000280450	mov	x20, x8
0000000000280454	bl	__ZNK6CDText20GetDefaultLabelStyleEv
0000000000280458	ldr	x0, [x19, #0x2a0]
000000000028045c	ldr	x8, [x0]
0000000000280460	ldr	x9, [x8, #0x308]
0000000000280464	mov	x8, sp
0000000000280468	blr	x9
000000000028046c	ldr	q0, [sp]
0000000000280470	stur	q0, [x20, #0x14]
0000000000280474	ldp	x29, x30, [sp, #0x20]
0000000000280478	ldp	x20, x19, [sp, #0x10]
000000000028047c	add	sp, sp, #0x30
0000000000280480	ret
```

### `CDObjectTag::IsAttachedToParameterizedBracket() const`

- **符号原名**：`__ZNK11CDObjectTag32IsAttachedToParameterizedBracketEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
0000000000280904	stp	x29, x30, [sp, #-0x10]!
0000000000280908	mov	x29, sp
000000000028090c	ldr	x0, [x0, #0x2a0]
0000000000280910	cbz	x0, 0x280940
0000000000280914	adrp	x1, 1043 ; 0x693000
0000000000280918	add	x1, x1, #0x818
000000000028091c	adrp	x2, 1035 ; 0x68b000
0000000000280920	add	x2, x2, #0x170
0000000000280924	mov	x3, #0x0
0000000000280928	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000028092c	cbz	x0, 0x280940
0000000000280930	bl	__ZNK9CDBracket25IsMolecularWeightOverrideEv
0000000000280934	tbz	w0, #0x0, 0x280940
0000000000280938	mov	w0, #0x1
000000000028093c	b	0x280944
0000000000280940	mov	w0, #0x0
0000000000280944	ldp	x29, x30, [sp], #0x10
0000000000280948	ret
```

### `CDObjectTag::SetText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool)`

- **符号原名**：`__ZN11CDObjectTag7SetTextERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
0000000000280714	stp	x20, x19, [sp, #-0x20]!
0000000000280718	stp	x29, x30, [sp, #0x10]
000000000028071c	add	x29, sp, #0x10
0000000000280720	mov	x19, x0
0000000000280724	bl	__ZN6CDText7SetTextERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEb
0000000000280728	mov	x0, x19
000000000028072c	bl	__ZNK11CDObjectTag29RelatesToParameterizedBracketEv
0000000000280730	cbz	w0, 0x28074c
0000000000280734	ldr	x8, [x19]
0000000000280738	ldr	x1, [x8, #0x348]
000000000028073c	mov	x0, x19
0000000000280740	ldp	x29, x30, [sp, #0x10]
0000000000280744	ldp	x20, x19, [sp], #0x20
0000000000280748	br	x1
000000000028074c	ldp	x29, x30, [sp, #0x10]
0000000000280750	ldp	x20, x19, [sp], #0x20
0000000000280754	ret
```

### `CDObjectTag::SetText(StyledCaptionText const&)`

- **符号原名**：`__ZN11CDObjectTag7SetTextERK17StyledCaptionText`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
0000000000280758	stp	x20, x19, [sp, #-0x20]!
000000000028075c	stp	x29, x30, [sp, #0x10]
0000000000280760	add	x29, sp, #0x10
0000000000280764	mov	x19, x0
0000000000280768	bl	__ZN6CDText7SetTextERK17StyledCaptionText
000000000028076c	mov	x0, x19
0000000000280770	bl	__ZNK11CDObjectTag29RelatesToParameterizedBracketEv
0000000000280774	cbz	w0, 0x280790
0000000000280778	ldr	x8, [x19]
000000000028077c	ldr	x1, [x8, #0x348]
0000000000280780	mov	x0, x19
0000000000280784	ldp	x29, x30, [sp, #0x10]
0000000000280788	ldp	x20, x19, [sp], #0x20
000000000028078c	br	x1
0000000000280790	ldp	x29, x30, [sp, #0x10]
0000000000280794	ldp	x20, x19, [sp], #0x20
0000000000280798	ret
```

### `CDObjectTag::SetTagValue(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN11CDObjectTag11SetTagValueERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
000000000027f924	str	xzr, [x0, #0x268]
000000000027f928	str	wzr, [x0, #0x264]
000000000027f92c	add	x8, x0, #0x270
000000000027f930	ldrsb	w9, [x0, #0x287]
000000000027f934	tbnz	w9, #0x1f, 0x27f944
000000000027f938	strb	wzr, [x0, #0x270]
000000000027f93c	strb	wzr, [x0, #0x287]
000000000027f940	b	0x27f950
000000000027f944	ldr	x9, [x0, #0x270]
000000000027f948	strb	wzr, [x9]
000000000027f94c	str	xzr, [x0, #0x278]
000000000027f950	mov	w9, #0x3
000000000027f954	str	w9, [x0, #0x240]
000000000027f958	mov	x0, x8
000000000027f95c	b	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
```

### `CDObjectTag::Invalidate() const`

- **符号原名**：`__ZNK11CDObjectTag10InvalidateEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
0000000000280484	stp	x20, x19, [sp, #-0x20]!
0000000000280488	stp	x29, x30, [sp, #0x10]
000000000028048c	add	x29, sp, #0x10
0000000000280490	mov	x19, x0
0000000000280494	bl	__ZNK6CDText10InvalidateEv
0000000000280498	ldr	x0, [x19, #0x2a0]
000000000028049c	cbz	x0, 0x2804b4
00000000002804a0	ldr	x8, [x0]
00000000002804a4	ldr	x1, [x8, #0xb0]
00000000002804a8	ldp	x29, x30, [sp, #0x10]
00000000002804ac	ldp	x20, x19, [sp], #0x20
00000000002804b0	br	x1
00000000002804b4	ldp	x29, x30, [sp, #0x10]
00000000002804b8	ldp	x20, x19, [sp], #0x20
00000000002804bc	ret
```

### `CDObjectTag::HasExternalError() const`

- **符号原名**：`__ZNK11CDObjectTag16HasExternalErrorEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
00000000002805b8	stp	x29, x30, [sp, #-0x10]!
00000000002805bc	mov	x29, sp
00000000002805c0	ldrsb	w8, [x0, #0x29f]
00000000002805c4	tbnz	w8, #0x1f, 0x2805dc
00000000002805c8	and	x8, x8, #0xff
00000000002805cc	cbz	x8, 0x2805e4
00000000002805d0	bl	__ZNK8CDObject14IsErrorIgnoredEv
00000000002805d4	eor	w0, w0, #0x1
00000000002805d8	b	0x2805e8
00000000002805dc	ldr	x8, [x0, #0x290]
00000000002805e0	cbnz	x8, 0x2805d0
00000000002805e4	mov	w0, #0x0
00000000002805e8	ldp	x29, x30, [sp], #0x10
00000000002805ec	ret
```

### `CDObjectTag::SetTagValue(double)`

- **符号原名**：`__ZN11CDObjectTag11SetTagValueEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
000000000027f8bc	str	wzr, [x0, #0x264]
000000000027f8c0	ldrsb	w8, [x0, #0x287]
000000000027f8c4	tbnz	w8, #0x1f, 0x27f8d4
000000000027f8c8	strb	wzr, [x0, #0x270]
000000000027f8cc	strb	wzr, [x0, #0x287]
000000000027f8d0	b	0x27f8e0
000000000027f8d4	ldr	x8, [x0, #0x270]
000000000027f8d8	strb	wzr, [x8]
000000000027f8dc	str	xzr, [x0, #0x278]
000000000027f8e0	mov	w8, #0x1
000000000027f8e4	str	w8, [x0, #0x240]
000000000027f8e8	str	d0, [x0, #0x268]
000000000027f8ec	ret
```

### `CDObjectTag::SetTagValue(int)`

- **符号原名**：`__ZN11CDObjectTag11SetTagValueEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
000000000027f8f0	str	xzr, [x0, #0x268]
000000000027f8f4	ldrsb	w8, [x0, #0x287]
000000000027f8f8	tbnz	w8, #0x1f, 0x27f908
000000000027f8fc	strb	wzr, [x0, #0x270]
000000000027f900	strb	wzr, [x0, #0x287]
000000000027f904	b	0x27f914
000000000027f908	ldr	x8, [x0, #0x270]
000000000027f90c	strb	wzr, [x8]
000000000027f910	str	xzr, [x0, #0x278]
000000000027f914	mov	w8, #0x2
000000000027f918	str	w8, [x0, #0x240]
000000000027f91c	str	w1, [x0, #0x264]
000000000027f920	ret
```

### `CDObjectTag::GetValidationError() const`

- **符号原名**：`__ZNK11CDObjectTag18GetValidationErrorEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
0000000000280588	ldrsb	w9, [x0, #0x29f]
000000000028058c	tbnz	w9, #0x1f, 0x2805a8
0000000000280590	add	x9, x0, #0x288
0000000000280594	ldr	q0, [x9]
0000000000280598	str	q0, [x8]
000000000028059c	ldr	x9, [x9, #0x10]
00000000002805a0	str	x9, [x8, #0x10]
00000000002805a4	ret
00000000002805a8	ldr	x1, [x0, #0x288]
00000000002805ac	ldr	x2, [x0, #0x290]
00000000002805b0	mov	x0, x8
00000000002805b4	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
```

### `CDObjectTag::ValidSetting(CDXDatumID) const`

- **符号原名**：`__ZNK11CDObjectTag12ValidSettingE10CDXDatumID`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
000000000027f5a8	stp	x20, x19, [sp, #-0x20]!
000000000027f5ac	stp	x29, x30, [sp, #0x10]
000000000027f5b0	add	x29, sp, #0x10
000000000027f5b4	mov	x19, x1
000000000027f5b8	bl	__ZNK6CDText12ValidSettingE10CDXDatumID
000000000027f5bc	cmp	w19, #0x708
000000000027f5c0	cset	w8, ne
000000000027f5c4	and	w0, w8, w0
000000000027f5c8	ldp	x29, x30, [sp, #0x10]
000000000027f5cc	ldp	x20, x19, [sp], #0x20
000000000027f5d0	ret
```

### `CDObjectTag::InitValue()`

- **符号原名**：`__ZN11CDObjectTag9InitValueEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
000000000027f9ec	str	xzr, [x0, #0x268]
000000000027f9f0	str	wzr, [x0, #0x264]
000000000027f9f4	ldrsb	w8, [x0, #0x287]
000000000027f9f8	tbnz	w8, #0x1f, 0x27fa08
000000000027f9fc	strb	wzr, [x0, #0x270]
000000000027fa00	strb	wzr, [x0, #0x287]
000000000027fa04	ret
000000000027fa08	ldr	x8, [x0, #0x270]
000000000027fa0c	strb	wzr, [x8]
000000000027fa10	str	xzr, [x0, #0x278]
000000000027fa14	ret
```

