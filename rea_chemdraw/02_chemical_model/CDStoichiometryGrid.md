# 类反汇编规范：`CDStoichiometryGrid`

- **所属子系统**：`02_chemical_model`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：69

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDStoichiometryGrid::GetRowHeight() const` | 16 | Medium |
| `CDStoichiometryGrid::ShiftColumnEdge(int, int)` | 92 | Complex |
| `CDStoichiometryGrid::GetMaxComponentHeight() const` | 26 | Medium |
| `CDStoichiometryGrid::CDStoichiometryGrid(Page const*)` | 43 | Complex |
| `CDStoichiometryGrid::Init()` | 86 | Complex |
| `CDStoichiometryGrid::CDStoichiometryGrid(Page const*)` | 1 | Trivial/Inline |
| `CDStoichiometryGrid::~CDStoichiometryGrid()` | 54 | Complex |
| `CDStoichiometryGrid::~CDStoichiometryGrid()` | 1 | Trivial/Inline |
| `CDStoichiometryGrid::~CDStoichiometryGrid()` | 5 | Medium |
| `CDStoichiometryGrid::GetPos() const` | 6 | Medium |
| `CDStoichiometryGrid::SetPos(cs::PointTemplate3D<double> const&)` | 29 | Medium |
| `CDStoichiometryGrid::DrawGraphics(CwPortBase&) const` | 131 | Complex |
| `CDStoichiometryGrid::DrawGraphic(CwPortBase&) const` | 1 | Trivial/Inline |
| `CDStoichiometryGrid::DrawNonGraphic(CwPortBase&) const` | 1 | Trivial/Inline |
| `CDStoichiometryGrid::FinalizeRemovalFromPage()` | 30 | Medium |
| `CDStoichiometryGrid::Near(cs::PointTemplate3D<double> const&) const` | 33 | Complex |
| `CDStoichiometryGrid::IsSubObjectInPolygon(CwPoly const&) const` | 75 | Complex |
| `CDStoichiometryGrid::GetSubObjectsInPolygon(CwPoly const&) const` | 85 | Complex |
| `CDStoichiometryGrid::IsInPolygon(CwPoly const&) const` | 18 | Medium |
| `CDStoichiometryGrid::HighlightObject(ObjectHighlighterBase const&) const` | 120 | Complex |
| `CDStoichiometryGrid::DrawLassoOverlay(CwPortBase&) const` | 105 | Complex |
| `CDStoichiometryGrid::IsHitByTool(ToolID, short, cs::PointTemplate3D<double> const&, bool, bool) const` | 73 | Complex |
| `CDStoichiometryGrid::WillTrack(cs::PointTemplate3D<double> const&, unsigned int, bool, bool, bool, bool) const` | 37 | Complex |
| `CDStoichiometryGrid::UpdateCursor(short&, ToolID, short, cs::PointTemplate3D<double> const&, bool, bool) const` | 73 | Complex |
| `CDStoichiometryGrid::IsSubselectable(SubIndex const&) const` | 4 | Trivial/Inline |
| `CDStoichiometryGrid::GetSelectionLogicalBounds() const` | 97 | Complex |
| `CDStoichiometryGrid::GetSelectionInkBounds() const` | 3 | Trivial/Inline |
| `CDStoichiometryGrid::GetSubObjectHit(cs::PointTemplate3D<double> const&) const` | 156 | Complex |
| `CDStoichiometryGrid::Validate() const` | 14 | Medium |
| `CDStoichiometryGrid::PositionComponents() const` | 47 | Complex |
| `CDStoichiometryGrid::ValidSetting(CDXDatumID) const` | 13 | Medium |
| `CDStoichiometryGrid::Transform(cs::MatrixTemplate2D<double> const&)` | 73 | Complex |
| `CDStoichiometryGrid::SetColor(CDColor const&)` | 194 | Complex |
| `CDStoichiometryGrid::SetPaletteTool() const` | 8 | Medium |
| `CDStoichiometryGrid::CreateLabel(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 101 | Complex |
| `CDStoichiometryGrid::ParseReactionAndCreateComponents()` | 407 | Complex |
| `CDStoichiometryGrid::FindPositionInAdjacentEmptyArea(cs::RectTemplate<double> const&)` | 642 | Complex |
| `CDStoichiometryGrid::IsValidStructure(CDObject const*)` | 101 | Complex |
| `CDStoichiometryGrid::AddReactant(CDObject*, int, bool)` | 95 | Complex |
| `CDStoichiometryGrid::AddProduct(CDObject*, int, bool)` | 95 | Complex |
| `CDStoichiometryGrid::PositionComponents(cs::PointTemplate3D<double>&, double&, double&, bool) const` | 355 | Complex |
| `CDStoichiometryGrid::CalculateObjectBounds() const` | 89 | Complex |
| `CDStoichiometryGrid::CalculateLimitingMoles(bool)` | 566 | Complex |
| `CDStoichiometryGrid::PropagatePropertyValue(PropertyType const&, double, bool, bool)` | 86 | Complex |
| `CDStoichiometryGrid::SelectRow(int)` | 50 | Complex |
| `CDStoichiometryGrid::SetPropertyTypeVisibility(PropertyType const&, int, bool)` | 92 | Complex |
| `CDStoichiometryGrid::HideRow(int)` | 17 | Medium |
| `CDStoichiometryGrid::HideColumn(int)` | 8 | Medium |
| `CDStoichiometryGrid::SetColumnVisibility(int, bool)` | 112 | Complex |
| `CDStoichiometryGrid::SetLimitingReactant(int)` | 156 | Complex |
| `CDStoichiometryGrid::ShowAll()` | 75 | Complex |
| `CDStoichiometryGrid::OnMouseClick(cs::PointTemplate3D<double> const&, bool)` | 159 | Complex |
| `CDStoichiometryGrid::OnObjectTagChange(int, bool)` | 21 | Medium |
| `CDStoichiometryGrid::OnPropertyChange(int, bool)` | 280 | Complex |
| `CDStoichiometryGrid::OnTabEntered(int, int)` | 132 | Complex |
| `CDStoichiometryGrid::OnChemistryChange(CDObject const*)` | 70 | Complex |
| `CDStoichiometryGrid::GetAreaNotOverlappingObjects()` | 111 | Complex |
| `CDStoichiometryGrid::SelectLinkedObject(int)` | 37 | Complex |
| `CDStoichiometryGrid::WriteCDX(CdSelection const&, int&) const` | 237 | Complex |
| `CDStoichiometryGrid::CreateUndoDeleteObject()` | 24 | Medium |
| `CDStoichiometryGrid::CanRotate() const` | 2 | Trivial/Inline |
| `CDStoichiometryGrid::CanScale() const` | 2 | Trivial/Inline |
| `CDStoichiometryGrid::IsEditableTag(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 2 | Trivial/Inline |
| `CDStoichiometryGrid::GetOwnBounds() const` | 13 | Medium |
| `CDStoichiometryGrid::WillDrawWithGraphic() const` | 2 | Trivial/Inline |
| `CDStoichiometryGrid::WillDrawWithNonGraphic() const` | 2 | Trivial/Inline |
| `CDStoichiometryGrid::Flip(FlipType, cs::PointTemplate3D<double> const&, bool)` | 1 | Trivial/Inline |
| `CDStoichiometryGrid::Select()` | 1 | Trivial/Inline |
| `CDStoichiometryGrid::AddToPage(Page&)` | 4 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDStoichiometryGrid::FindPositionInAdjacentEmptyArea(cs::RectTemplate<double> const&)`

- **符号原名**：`__ZN19CDStoichiometryGrid31FindPositionInAdjacentEmptyAreaERKN2cs12RectTemplateIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：642 行

```asm
000000000032c9e4	stp	d11, d10, [sp, #-0x80]!
000000000032c9e8	stp	d9, d8, [sp, #0x10]
000000000032c9ec	stp	x28, x27, [sp, #0x20]
000000000032c9f0	stp	x26, x25, [sp, #0x30]
000000000032c9f4	stp	x24, x23, [sp, #0x40]
000000000032c9f8	stp	x22, x21, [sp, #0x50]
000000000032c9fc	stp	x20, x19, [sp, #0x60]
000000000032ca00	stp	x29, x30, [sp, #0x70]
000000000032ca04	add	x29, sp, #0x70
000000000032ca08	sub	sp, sp, #0x300
000000000032ca0c	mov	x19, x1
000000000032ca10	mov	x20, x0
000000000032ca14	ldr	x8, [x0]
000000000032ca18	ldr	x9, [x8, #0x1f8]
000000000032ca1c	sub	x8, x29, #0x88
000000000032ca20	blr	x9
000000000032ca24	mov	x0, x20
000000000032ca28	bl	__ZN19CDStoichiometryGrid28GetAreaNotOverlappingObjectsEv
000000000032ca2c	fmov	d8, d0
000000000032ca30	ldr	x21, [x20, #0x70]
000000000032ca34	add	x0, x21, #0x2b8
000000000032ca38	bl	__ZNK11CdSelection19RefreshCachedArrowsEv
000000000032ca3c	ldr	x8, [x21, #0x2e8]
000000000032ca40	ldr	x9, [x8, #0x10]
000000000032ca44	cmp	x9, #0x1
000000000032ca48	b.ne	0x32ca84
000000000032ca4c	ldr	x8, [x8]
000000000032ca50	ldr	x21, [x8, #0x20]
000000000032ca54	cbz	x21, 0x32cb7c
000000000032ca58	mov	x8, sp
000000000032ca5c	mov	x0, x21
000000000032ca60	bl	__ZNK7CDArrow12GetTailPointEv
000000000032ca64	add	x8, x21, #0x1a0
000000000032ca68	ldr	d0, [x21, #0x1a0]
000000000032ca6c	ldr	d1, [sp]
000000000032ca70	fsub	d0, d1, d0
000000000032ca74	ldur	q1, [x8, #0x8]
000000000032ca78	ldur	q2, [sp, #0x8]
000000000032ca7c	fsub.2d	v1, v2, v1
000000000032ca80	b	0x32cb84
000000000032ca84	ldr	x0, [x20, #0x70]
000000000032ca88	ldr	x8, [x20, #0x110]
000000000032ca8c	ldur	x8, [x8, #-0x8]
000000000032ca90	ldr	w1, [x8, #0x9c]
000000000032ca94	bl	__ZN4Page13GetObjectByIDEi
000000000032ca98	ldr	x8, [x0]
000000000032ca9c	ldr	x9, [x8, #0x1d0]
000000000032caa0	sub	x8, x29, #0xb0
000000000032caa4	blr	x9
000000000032caa8	ldp	x21, x8, [x20, #0x108]
000000000032caac	cmp	x21, x8
000000000032cab0	b.eq	0x32cb00
000000000032cab4	ldr	x9, [x21]
000000000032cab8	ldrb	w10, [x9, #0x99]
000000000032cabc	cbnz	w10, 0x32caf8
000000000032cac0	ldr	x0, [x20, #0x70]
000000000032cac4	ldr	w1, [x9, #0x9c]
000000000032cac8	bl	__ZN4Page13GetObjectByIDEi
000000000032cacc	ldr	x8, [x0]
000000000032cad0	ldr	x9, [x8, #0x1d0]
000000000032cad4	sub	x8, x29, #0xd0
000000000032cad8	blr	x9
000000000032cadc	mov	x8, sp
000000000032cae0	sub	x0, x29, #0xb0
000000000032cae4	sub	x1, x29, #0xd0
000000000032cae8	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
000000000032caec	ldp	q0, q1, [sp]
000000000032caf0	stp	q0, q1, [x29, #-0xb0]
000000000032caf4	ldr	x8, [x20, #0x110]
000000000032caf8	add	x21, x21, #0x8
000000000032cafc	b	0x32caac
000000000032cb00	ldr	x0, [x20, #0x70]
000000000032cb04	ldr	x8, [x20, #0x128]
000000000032cb08	ldur	x8, [x8, #-0x8]
000000000032cb0c	ldr	w1, [x8, #0x9c]
000000000032cb10	bl	__ZN4Page13GetObjectByIDEi
000000000032cb14	ldr	x8, [x0]
000000000032cb18	ldr	x9, [x8, #0x1d0]
000000000032cb1c	sub	x8, x29, #0xd0
000000000032cb20	blr	x9
000000000032cb24	ldp	x21, x8, [x20, #0x120]
000000000032cb28	cmp	x21, x8
000000000032cb2c	b.eq	0x32cb7c
000000000032cb30	ldr	x9, [x21]
000000000032cb34	ldrb	w10, [x9, #0x99]
000000000032cb38	cbnz	w10, 0x32cb74
000000000032cb3c	ldr	x0, [x20, #0x70]
000000000032cb40	ldr	w1, [x9, #0x9c]
000000000032cb44	bl	__ZN4Page13GetObjectByIDEi
000000000032cb48	ldr	x8, [x0]
000000000032cb4c	ldr	x9, [x8, #0x1d0]
000000000032cb50	sub	x8, x29, #0xf0
000000000032cb54	blr	x9
000000000032cb58	mov	x8, sp
000000000032cb5c	sub	x0, x29, #0xd0
000000000032cb60	sub	x1, x29, #0xf0
000000000032cb64	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
000000000032cb68	ldp	q0, q1, [sp]
000000000032cb6c	stp	q0, q1, [x29, #-0xd0]
000000000032cb70	ldr	x8, [x20, #0x128]
000000000032cb74	add	x21, x21, #0x8
000000000032cb78	b	0x32cb28
000000000032cb7c	movi.2d	v1, #0000000000000000
000000000032cb80	movi	d0, #0000000000000000
000000000032cb84	fmul.2d	v2, v1, v1
000000000032cb88	fmadd	d2, d0, d0, d2
000000000032cb8c	mov	d3, v1[1]
000000000032cb90	fmla.d	d2, d3, v1[1]
000000000032cb94	fsqrt	d2, d2
000000000032cb98	adrp	x8, 604 ; 0x588000
000000000032cb9c	ldr	d3, [x8, #0x3a0]
000000000032cba0	fcmp	d2, d3
000000000032cba4	b.le	0x32cbb8
000000000032cba8	fmov	d3, #1.00000000
000000000032cbac	fdiv	d2, d3, d2
000000000032cbb0	fmul	d0, d0, d2
000000000032cbb4	fmul	d1, d1, d2
000000000032cbb8	movi	d2, #0000000000000000
000000000032cbbc	fmul	d3, d1, d2
000000000032cbc0	fadd	d3, d0, d3
000000000032cbc4	fmadd	d0, d0, d2, d1
000000000032cbc8	fabs	d1, d3
000000000032cbcc	fabs	d2, d0
000000000032cbd0	fcmp	d1, d2
000000000032cbd4	cset	w8, ge
000000000032cbd8	fcmp	d3, #0.0
000000000032cbdc	cset	w9, ge
000000000032cbe0	and	w10, w8, w9
000000000032cbe4	cset	w9, mi
000000000032cbe8	tbnz	w10, #0x0, 0x32cc60
000000000032cbec	and	w8, w8, w9
000000000032cbf0	tbnz	w8, #0x0, 0x32cc60
000000000032cbf4	fcmp	d1, d2
000000000032cbf8	cset	w8, mi
000000000032cbfc	fcmp	d0, #0.0
000000000032cc00	cset	w9, ge
000000000032cc04	and	w10, w8, w9
000000000032cc08	cset	w9, mi
000000000032cc0c	stp	xzr, xzr, [x29, #-0xf0]
000000000032cc10	stur	xzr, [x29, #-0xe0]
000000000032cc14	tbnz	w10, #0x0, 0x32cc20
000000000032cc18	and	w8, w8, w9
000000000032cc1c	tbz	w8, #0x0, 0x32d0b0
000000000032cc20	sub	x8, x29, #0xf0
000000000032cc24	add	x21, x8, #0x10
000000000032cc28	mov	x0, x21
000000000032cc2c	mov	w1, #0x1
000000000032cc30	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIN2cs12CornerOrSideEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000032cc34	mov	x8, x0
000000000032cc38	ldp	x0, x11, [x29, #-0xf0]
000000000032cc3c	add	x9, x8, x1, lsl #2
000000000032cc40	mov	w12, #0x6
000000000032cc44	mov	x10, x8
000000000032cc48	str	w12, [x10], #0x4
000000000032cc4c	cmp	x11, x0
000000000032cc50	b.eq	0x32cd28
000000000032cc54	ldr	w12, [x11, #-0x4]!
000000000032cc58	str	w12, [x8, #-0x4]!
000000000032cc5c	b	0x32cc4c
000000000032cc60	stp	xzr, xzr, [x29, #-0xf0]
000000000032cc64	stur	xzr, [x29, #-0xe0]
000000000032cc68	sub	x8, x29, #0xf0
000000000032cc6c	add	x21, x8, #0x10
000000000032cc70	mov	x0, x21
000000000032cc74	mov	w1, #0x1
000000000032cc78	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIN2cs12CornerOrSideEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000032cc7c	mov	x8, x0
000000000032cc80	ldp	x0, x11, [x29, #-0xf0]
000000000032cc84	add	x9, x8, x1, lsl #2
000000000032cc88	mov	w12, #0x4
000000000032cc8c	mov	x10, x8
000000000032cc90	str	w12, [x10], #0x4
000000000032cc94	cmp	x11, x0
000000000032cc98	b.eq	0x32cca8
000000000032cc9c	ldr	w12, [x11, #-0x4]!
000000000032cca0	str	w12, [x8, #-0x4]!
000000000032cca4	b	0x32cc94
000000000032cca8	stp	x8, x10, [x29, #-0xf0]
000000000032ccac	stur	x9, [x29, #-0xe0]
000000000032ccb0	cbz	x0, 0x32ccbc
000000000032ccb4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000032ccb8	ldp	x10, x9, [x29, #-0xe8]
000000000032ccbc	cmp	x10, x9
000000000032ccc0	b.hs	0x32ccd8
000000000032ccc4	mov	w8, #0x8
000000000032ccc8	str	w8, [x10], #0x4
000000000032cccc	stur	x10, [x29, #-0xe8]
000000000032ccd0	mov	x11, x10
000000000032ccd4	b	0x32cde8
000000000032ccd8	ldur	x0, [x29, #-0xf0]
000000000032ccdc	sub	x8, x10, x0
000000000032cce0	asr	x22, x8, #2
000000000032cce4	add	x8, x22, #0x1
000000000032cce8	lsr	x11, x8, #62
000000000032ccec	cbnz	x11, 0x32d348
000000000032ccf0	mov	x11, #0x7ffffffffffffffc
000000000032ccf4	sub	x9, x9, x0
000000000032ccf8	asr	x12, x9, #1
000000000032ccfc	cmp	x12, x8
000000000032cd00	csel	x8, x12, x8, hi
000000000032cd04	cmp	x9, x11
000000000032cd08	mov	x9, #0x3fffffffffffffff
000000000032cd0c	csel	x1, x8, x9, lo
000000000032cd10	cbz	x1, 0x32cda8
000000000032cd14	mov	x0, x21
000000000032cd18	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIN2cs12CornerOrSideEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000032cd1c	mov	x8, x0
000000000032cd20	ldp	x0, x10, [x29, #-0xf0]
000000000032cd24	b	0x32cdac
000000000032cd28	stp	x8, x10, [x29, #-0xf0]
000000000032cd2c	stur	x9, [x29, #-0xe0]
000000000032cd30	cbz	x0, 0x32cd3c
000000000032cd34	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000032cd38	ldp	x10, x9, [x29, #-0xe8]
000000000032cd3c	cmp	x10, x9
000000000032cd40	b.hs	0x32cd58
000000000032cd44	mov	w8, #0x2
000000000032cd48	str	w8, [x10], #0x4
000000000032cd4c	stur	x10, [x29, #-0xe8]
000000000032cd50	mov	x11, x10
000000000032cd54	b	0x32cf60
000000000032cd58	ldur	x0, [x29, #-0xf0]
000000000032cd5c	sub	x8, x10, x0
000000000032cd60	asr	x22, x8, #2
000000000032cd64	add	x8, x22, #0x1
000000000032cd68	lsr	x11, x8, #62
000000000032cd6c	cbnz	x11, 0x32d36c
000000000032cd70	mov	x11, #0x7ffffffffffffffc
000000000032cd74	sub	x9, x9, x0
000000000032cd78	asr	x12, x9, #1
000000000032cd7c	cmp	x12, x8
000000000032cd80	csel	x8, x12, x8, hi
000000000032cd84	cmp	x9, x11
000000000032cd88	mov	x9, #0x3fffffffffffffff
000000000032cd8c	csel	x1, x8, x9, lo
000000000032cd90	cbz	x1, 0x32cf20
000000000032cd94	mov	x0, x21
000000000032cd98	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIN2cs12CornerOrSideEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000032cd9c	mov	x8, x0
000000000032cda0	ldp	x0, x10, [x29, #-0xf0]
000000000032cda4	b	0x32cf24
000000000032cda8	mov	x8, #0x0
000000000032cdac	add	x12, x8, x22, lsl #2
000000000032cdb0	add	x9, x8, x1, lsl #2
000000000032cdb4	mov	w8, #0x8
000000000032cdb8	mov	x11, x12
000000000032cdbc	str	w8, [x11], #0x4
000000000032cdc0	cmp	x10, x0
000000000032cdc4	b.eq	0x32cdd4
000000000032cdc8	ldr	w8, [x10, #-0x4]!
; ... (truncated 392 instructions)
```

### `CDStoichiometryGrid::CalculateLimitingMoles(bool)`

- **符号原名**：`__ZN19CDStoichiometryGrid22CalculateLimitingMolesEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：566 行

```asm
000000000032df68	sub	sp, sp, #0x1a0
000000000032df6c	stp	d13, d12, [sp, #0x110]
000000000032df70	stp	d11, d10, [sp, #0x120]
000000000032df74	stp	d9, d8, [sp, #0x130]
000000000032df78	stp	x28, x27, [sp, #0x140]
000000000032df7c	stp	x26, x25, [sp, #0x150]
000000000032df80	stp	x24, x23, [sp, #0x160]
000000000032df84	stp	x22, x21, [sp, #0x170]
000000000032df88	stp	x20, x19, [sp, #0x180]
000000000032df8c	stp	x29, x30, [sp, #0x190]
000000000032df90	add	x29, sp, #0x190
000000000032df94	mov	x20, x1
000000000032df98	ldr	x25, [x0, #0xf0]
000000000032df9c	str	x0, [sp, #0x8]
000000000032dfa0	add	x23, x0, #0xf8
000000000032dfa4	cmp	x25, x23
000000000032dfa8	b.eq	0x32e778
000000000032dfac	add	x24, sp, #0xb0
000000000032dfb0	add	x26, sp, #0x18
000000000032dfb4	adrp	x21, 845 ; 0x67a000
000000000032dfb8	ldr	x21, [x21, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032dfbc	movi	d9, #0000000000000000
000000000032dfc0	add	x27, sp, #0x68
000000000032dfc4	mov	w28, #0x6
000000000032dfc8	adrp	x8, 605 ; 0x58a000
000000000032dfcc	ldr	d12, [x8, #0xda0]
000000000032dfd0	mov	x19, x25
000000000032dfd4	ldr	x0, [x19, #0x28]!
000000000032dfd8	ldrb	w8, [x0, #0x99]
000000000032dfdc	cbz	w8, 0x32e024
000000000032dfe0	ldr	x9, [x25, #0x8]
000000000032dfe4	cbz	x9, 0x32dff8
000000000032dfe8	mov	x8, x9
000000000032dfec	ldr	x9, [x9]
000000000032dff0	cbnz	x9, 0x32dfe8
000000000032dff4	b	0x32e00c
000000000032dff8	ldr	x8, [x25, #0x10]
000000000032dffc	ldr	x9, [x8]
000000000032e000	cmp	x9, x25
000000000032e004	mov	x25, x8
000000000032e008	b.ne	0x32dff8
000000000032e00c	cmp	x8, x23
000000000032e010	b.eq	0x32e77c
000000000032e014	fcmp	d9, #0.0
000000000032e018	mov	x25, x8
000000000032e01c	b.eq	0x32dfd0
000000000032e020	b	0x32e77c
000000000032e024	ldr	x8, [x0]
000000000032e028	ldr	x8, [x8, #0x20]
000000000032e02c	blr	x8
000000000032e030	cbz	w0, 0x32e084
000000000032e034	ldr	x8, [x19]
000000000032e038	mov	w9, #0x4
000000000032e03c	str	w9, [sp, #0x18]
000000000032e040	add	x0, x8, #0x20
000000000032e044	str	x26, [sp, #0x68]
000000000032e048	add	x1, sp, #0x18
000000000032e04c	add	x3, sp, #0x68
000000000032e050	sub	x4, x29, #0x90
000000000032e054	mov	x2, x21
000000000032e058	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032e05c	ldr	x8, [x0, #0x28]
000000000032e060	add	x1, x8, #0x78
000000000032e064	add	x0, sp, #0xb0
000000000032e068	bl	__ZN9CDVariantC1ERKS_
000000000032e06c	add	x0, sp, #0xb0
000000000032e070	bl	__ZNK9CDVariant6AsBoolEv
000000000032e074	mov	x22, x0
000000000032e078	add	x0, sp, #0xb0
000000000032e07c	bl	__ZN9CDVariantD1Ev
000000000032e080	tbz	w22, #0x0, 0x32dfe0
000000000032e084	ldr	x8, [x19]
000000000032e088	str	w28, [sp, #0x68]
000000000032e08c	add	x0, x8, #0x20
000000000032e090	str	x27, [x24]
000000000032e094	add	x1, sp, #0x68
000000000032e098	add	x3, sp, #0xb0
000000000032e09c	add	x4, sp, #0x18
000000000032e0a0	mov	x2, x21
000000000032e0a4	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032e0a8	ldr	x8, [x0, #0x28]
000000000032e0ac	ldrb	w8, [x8, #0x109]
000000000032e0b0	cmp	w8, #0x0
000000000032e0b4	cset	w8, ne
000000000032e0b8	eor	w8, w8, w20
000000000032e0bc	tbnz	w8, #0x0, 0x32dfe0
000000000032e0c0	ldr	x8, [x19]
000000000032e0c4	str	w28, [sp, #0x18]
000000000032e0c8	add	x0, x8, #0x20
000000000032e0cc	str	x26, [sp, #0x68]
000000000032e0d0	add	x1, sp, #0x18
000000000032e0d4	add	x3, sp, #0x68
000000000032e0d8	sub	x4, x29, #0x90
000000000032e0dc	mov	x2, x21
000000000032e0e0	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032e0e4	ldr	x8, [x0, #0x28]
000000000032e0e8	add	x1, x8, #0x78
000000000032e0ec	add	x0, sp, #0xb0
000000000032e0f0	bl	__ZN9CDVariantC1ERKS_
000000000032e0f4	add	x0, sp, #0xb0
000000000032e0f8	bl	__ZNK9CDVariant8AsDoubleEv
000000000032e0fc	fmov	d8, d0
000000000032e100	add	x0, sp, #0xb0
000000000032e104	bl	__ZN9CDVariantD1Ev
000000000032e108	fcmp	d8, #0.0
000000000032e10c	b.le	0x32dfe0
000000000032e110	ldr	x8, [x19]
000000000032e114	mov	w9, #0x2
000000000032e118	str	w9, [sp, #0x18]
000000000032e11c	add	x0, x8, #0x20
000000000032e120	str	x26, [sp, #0x68]
000000000032e124	add	x1, sp, #0x18
000000000032e128	add	x3, sp, #0x68
000000000032e12c	sub	x4, x29, #0x90
000000000032e130	mov	x2, x21
000000000032e134	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032e138	ldr	x8, [x0, #0x28]
000000000032e13c	add	x1, x8, #0x78
000000000032e140	add	x0, sp, #0xb0
000000000032e144	bl	__ZN9CDVariantC1ERKS_
000000000032e148	add	x0, sp, #0xb0
000000000032e14c	bl	__ZNK9CDVariant8AsDoubleEv
000000000032e150	fmov	d10, d0
000000000032e154	add	x0, sp, #0xb0
000000000032e158	bl	__ZN9CDVariantD1Ev
000000000032e15c	ldr	x0, [x19]
000000000032e160	ldr	x8, [x0]
000000000032e164	ldr	x8, [x8, #0x20]
000000000032e168	blr	x8
000000000032e16c	cbz	w0, 0x32e1e8
000000000032e170	ldr	x8, [x19]
000000000032e174	mov	w9, #0xd
000000000032e178	str	w9, [sp, #0x68]
000000000032e17c	add	x0, x8, #0x20
000000000032e180	str	x27, [x24]
000000000032e184	add	x1, sp, #0x68
000000000032e188	add	x3, sp, #0xb0
000000000032e18c	add	x4, sp, #0x18
000000000032e190	mov	x2, x21
000000000032e194	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032e198	ldr	x8, [x0, #0x28]
000000000032e19c	ldrb	w8, [x8, #0x109]
000000000032e1a0	cbz	w8, 0x32e1e8
000000000032e1a4	ldr	x8, [x19]
000000000032e1a8	mov	w9, #0xd
000000000032e1ac	str	w9, [sp, #0x18]
000000000032e1b0	add	x0, x8, #0x20
000000000032e1b4	str	x26, [sp, #0x68]
000000000032e1b8	add	x1, sp, #0x18
000000000032e1bc	add	x3, sp, #0x68
000000000032e1c0	sub	x4, x29, #0x90
000000000032e1c4	mov	x2, x21
000000000032e1c8	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032e1cc	ldr	x8, [x0, #0x28]
000000000032e1d0	add	x1, x8, #0x78
000000000032e1d4	add	x0, sp, #0xb0
000000000032e1d8	bl	__ZN9CDVariantC1ERKS_
000000000032e1dc	add	x0, sp, #0xb0
000000000032e1e0	bl	__ZNK9CDVariant8AsDoubleEv
000000000032e1e4	b	0x32e674
000000000032e1e8	ldr	x0, [x19]
000000000032e1ec	ldr	x8, [x0]
000000000032e1f0	ldr	x8, [x8, #0x20]
000000000032e1f4	blr	x8
000000000032e1f8	cbz	w0, 0x32e2f8
000000000032e1fc	ldr	x8, [x19]
000000000032e200	mov	w9, #0x9
000000000032e204	str	w9, [sp, #0x68]
000000000032e208	add	x0, x8, #0x20
000000000032e20c	str	x27, [x24]
000000000032e210	add	x1, sp, #0x68
000000000032e214	add	x3, sp, #0xb0
000000000032e218	sub	x4, x29, #0x90
000000000032e21c	mov	x2, x21
000000000032e220	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032e224	ldr	x8, [x0, #0x28]
000000000032e228	ldrb	w8, [x8, #0x109]
000000000032e22c	cbz	w8, 0x32e2f8
000000000032e230	ldr	x8, [x19]
000000000032e234	mov	w9, #0xa
000000000032e238	str	w9, [sp, #0x18]
000000000032e23c	add	x0, x8, #0x20
000000000032e240	str	x26, [x24]
000000000032e244	add	x1, sp, #0x18
000000000032e248	add	x3, sp, #0xb0
000000000032e24c	sub	x4, x29, #0x90
000000000032e250	mov	x2, x21
000000000032e254	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032e258	ldr	x8, [x0, #0x28]
000000000032e25c	ldrb	w8, [x8, #0x109]
000000000032e260	cbz	w8, 0x32e2f8
000000000032e264	ldr	x8, [x19]
000000000032e268	mov	w9, #0x9
000000000032e26c	stur	w9, [x29, #-0x90]
000000000032e270	add	x0, x8, #0x20
000000000032e274	sub	x8, x29, #0x90
000000000032e278	str	x8, [sp, #0x68]
000000000032e27c	sub	x1, x29, #0x90
000000000032e280	add	x3, sp, #0x68
000000000032e284	add	x4, sp, #0x18
000000000032e288	mov	x2, x21
000000000032e28c	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032e290	ldr	x8, [x0, #0x28]
000000000032e294	add	x1, x8, #0x78
000000000032e298	add	x0, sp, #0xb0
000000000032e29c	bl	__ZN9CDVariantC1ERKS_
000000000032e2a0	add	x0, sp, #0xb0
000000000032e2a4	bl	__ZNK9CDVariant8AsDoubleEv
000000000032e2a8	fmov	d9, d0
000000000032e2ac	ldr	x8, [x19]
000000000032e2b0	mov	w9, #0xa
000000000032e2b4	str	w9, [sp, #0x64]
000000000032e2b8	add	x0, x8, #0x20
000000000032e2bc	add	x8, sp, #0x64
000000000032e2c0	str	x8, [sp, #0x18]
000000000032e2c4	add	x1, sp, #0x64
000000000032e2c8	add	x3, sp, #0x18
000000000032e2cc	add	x4, sp, #0x60
000000000032e2d0	mov	x2, x21
000000000032e2d4	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032e2d8	ldr	x8, [x0, #0x28]
000000000032e2dc	add	x1, x8, #0x78
000000000032e2e0	add	x0, sp, #0x68
000000000032e2e4	bl	__ZN9CDVariantC1ERKS_
000000000032e2e8	add	x0, sp, #0x68
000000000032e2ec	bl	__ZNK9CDVariant8AsDoubleEv
000000000032e2f0	fdiv	d1, d9, d12
000000000032e2f4	b	0x32e75c
000000000032e2f8	ldr	x0, [x19]
000000000032e2fc	ldr	x8, [x0]
000000000032e300	ldr	x8, [x8, #0x20]
000000000032e304	blr	x8
000000000032e308	cbz	w0, 0x32e390
000000000032e30c	ldr	x8, [x19]
000000000032e310	mov	w9, #0xe
000000000032e314	str	w9, [sp, #0x68]
000000000032e318	add	x0, x8, #0x20
000000000032e31c	str	x27, [x24]
000000000032e320	add	x1, sp, #0x68
000000000032e324	add	x3, sp, #0xb0
000000000032e328	add	x4, sp, #0x18
000000000032e32c	mov	x2, x21
000000000032e330	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032e334	ldr	x8, [x0, #0x28]
000000000032e338	ldrb	w8, [x8, #0x109]
000000000032e33c	cbz	w8, 0x32e390
000000000032e340	fcmp	d10, #0.0
000000000032e344	b.le	0x32e390
000000000032e348	ldr	x8, [x19]
000000000032e34c	mov	w9, #0xe
; ... (truncated 316 instructions)
```

### `CDStoichiometryGrid::ParseReactionAndCreateComponents()`

- **符号原名**：`__ZN19CDStoichiometryGrid32ParseReactionAndCreateComponentsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：407 行

```asm
000000000032c388	stp	d15, d14, [sp, #-0x80]!
000000000032c38c	stp	d13, d12, [sp, #0x10]
000000000032c390	stp	d11, d10, [sp, #0x20]
000000000032c394	stp	d9, d8, [sp, #0x30]
000000000032c398	stp	x24, x23, [sp, #0x40]
000000000032c39c	stp	x22, x21, [sp, #0x50]
000000000032c3a0	stp	x20, x19, [sp, #0x60]
000000000032c3a4	stp	x29, x30, [sp, #0x70]
000000000032c3a8	add	x29, sp, #0x70
000000000032c3ac	sub	sp, sp, #0x3a0
000000000032c3b0	mov	x19, x0
000000000032c3b4	ldr	x20, [x0, #0x70]
000000000032c3b8	add	x0, x20, #0x2b8
000000000032c3bc	ldr	x8, [x20, #0x2b8]
000000000032c3c0	ldr	x8, [x8, #0xf8]
000000000032c3c4	blr	x8
000000000032c3c8	ldr	x1, [x20, #0x310]
000000000032c3cc	sub	x0, x29, #0x98
000000000032c3d0	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000032c3d4	ldur	x8, [x29, #-0x88]
000000000032c3d8	cbz	x8, 0x32c8dc
000000000032c3dc	ldr	x1, [x19, #0x70]
000000000032c3e0	add	x0, sp, #0x120
000000000032c3e4	sub	x2, x29, #0x98
000000000032c3e8	mov	w3, #0x0
000000000032c3ec	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
000000000032c3f0	ldr	x20, [x19, #0x70]
000000000032c3f4	add	x0, x20, #0x2b8
000000000032c3f8	bl	__ZNK11CdSelection19RefreshCachedArrowsEv
000000000032c3fc	ldr	x8, [x20, #0x2e8]
000000000032c400	ldr	x8, [x8]
000000000032c404	ldr	x20, [x8, #0x20]
000000000032c408	add	x8, sp, #0x100
000000000032c40c	mov	x0, x20
000000000032c410	bl	__ZNK7CDArrow12GetTailPointEv
000000000032c414	ldp	d8, d9, [x20, #0x1a0]
000000000032c418	add	x8, sp, #0xe0
000000000032c41c	mov	x0, x20
000000000032c420	bl	__ZNK7CDArrow12GetTailPointEv
000000000032c424	add	x8, sp, #0x90
000000000032c428	mov	x0, x20
000000000032c42c	bl	__ZNK7CDArrow12GetTailPointEv
000000000032c430	ldr	d11, [sp, #0x90]
000000000032c434	add	x8, sp, #0x60
000000000032c438	mov	x0, x20
000000000032c43c	bl	__ZNK7CDArrow12GetTailPointEv
000000000032c440	ldp	d10, d12, [x20, #0x1a0]
000000000032c444	ldp	d13, d14, [sp, #0x60]
000000000032c448	add	x8, sp, #0xc0
000000000032c44c	mov	x0, x20
000000000032c450	bl	__ZNK7CDArrow12GetTailPointEv
000000000032c454	add	x22, sp, #0xc0
000000000032c458	fsub	d0, d10, d13
000000000032c45c	fsub	d1, d12, d14
000000000032c460	fmul	d1, d1, d1
000000000032c464	fmadd	d0, d0, d0, d1
000000000032c468	ldr	d10, [sp, #0xc8]
000000000032c46c	mov	x8, #0x3ff0000000000000
000000000032c470	stp	x8, xzr, [sp, #0x90]
000000000032c474	fsqrt	d0, d0
000000000032c478	stp	xzr, x8, [sp, #0xa0]
000000000032c47c	stp	xzr, xzr, [sp, #0xb0]
000000000032c480	ldr	q1, [x22, #0x40]
000000000032c484	str	q1, [sp, #0x60]
000000000032c488	stp	d8, d9, [sp, #0xc0]
000000000032c48c	ldr	q1, [x22, #0x20]
000000000032c490	str	q1, [sp, #0x40]
000000000032c494	fadd	d11, d11, d0
000000000032c498	stp	d11, d10, [sp, #0x20]
000000000032c49c	add	x0, sp, #0x90
000000000032c4a0	add	x1, sp, #0x60
000000000032c4a4	add	x2, sp, #0xc0
000000000032c4a8	add	x3, sp, #0x40
000000000032c4ac	add	x4, sp, #0x20
000000000032c4b0	bl	__ZN2cs16MatrixTemplate2DIdE10CalcMatrixERKNS_15PointTemplate2DIdEES5_S5_S5_
000000000032c4b4	ldur	x20, [x29, #-0x98]
000000000032c4b8	sub	x8, x29, #0x98
000000000032c4bc	add	x21, x8, #0x8
000000000032c4c0	cmp	x20, x21
000000000032c4c4	b.eq	0x32c514
000000000032c4c8	ldr	x0, [x20, #0x20]
000000000032c4cc	ldr	x8, [x0]
000000000032c4d0	ldr	x8, [x8, #0x2e0]
000000000032c4d4	add	x1, sp, #0x90
000000000032c4d8	blr	x8
000000000032c4dc	ldr	x9, [x20, #0x8]
000000000032c4e0	cbz	x9, 0x32c4f4
000000000032c4e4	mov	x8, x9
000000000032c4e8	ldr	x9, [x9]
000000000032c4ec	cbnz	x9, 0x32c4e4
000000000032c4f0	b	0x32c508
000000000032c4f4	ldr	x8, [x20, #0x10]
000000000032c4f8	ldr	x9, [x8]
000000000032c4fc	cmp	x9, x20
000000000032c500	mov	x20, x8
000000000032c504	b.ne	0x32c4f4
000000000032c508	mov	x20, x8
000000000032c50c	cmp	x8, x21
000000000032c510	b.ne	0x32c4c8
000000000032c514	add	x0, sp, #0x120
000000000032c518	bl	__ZNK11CdSelection17GetRxnInterpreterEv
000000000032c51c	bl	__ZNK14RxnInterpreter10GetSchemesEv
000000000032c520	mov	x20, x0
000000000032c524	mov	x8, #0x3ff0000000000000
000000000032c528	stp	x8, xzr, [sp, #0x60]
000000000032c52c	stp	xzr, x8, [sp, #0x70]
000000000032c530	stp	xzr, xzr, [sp, #0x80]
000000000032c534	ldr	q0, [x22, #0x20]
000000000032c538	str	q0, [x22]
000000000032c53c	stp	d11, d10, [sp, #0x40]
000000000032c540	ldr	q0, [x22, #0x40]
000000000032c544	str	q0, [sp, #0x20]
000000000032c548	stp	d8, d9, [sp, #0x8]
000000000032c54c	add	x0, sp, #0x60
000000000032c550	add	x1, sp, #0xc0
000000000032c554	add	x2, sp, #0x40
000000000032c558	add	x3, sp, #0x20
000000000032c55c	add	x4, sp, #0x8
000000000032c560	bl	__ZN2cs16MatrixTemplate2DIdE10CalcMatrixERKNS_15PointTemplate2DIdEES5_S5_S5_
000000000032c564	ldur	x22, [x29, #-0x98]
000000000032c568	cmp	x22, x21
000000000032c56c	b.eq	0x32c5bc
000000000032c570	ldr	x0, [x22, #0x20]
000000000032c574	ldr	x8, [x0]
000000000032c578	ldr	x8, [x8, #0x2e0]
000000000032c57c	add	x1, sp, #0x60
000000000032c580	blr	x8
000000000032c584	ldr	x9, [x22, #0x8]
000000000032c588	cbz	x9, 0x32c59c
000000000032c58c	mov	x8, x9
000000000032c590	ldr	x9, [x9]
000000000032c594	cbnz	x9, 0x32c58c
000000000032c598	b	0x32c5b0
000000000032c59c	ldr	x8, [x22, #0x10]
000000000032c5a0	ldr	x9, [x8]
000000000032c5a4	cmp	x9, x22
000000000032c5a8	mov	x22, x8
000000000032c5ac	b.ne	0x32c59c
000000000032c5b0	mov	x22, x8
000000000032c5b4	cmp	x8, x21
000000000032c5b8	b.ne	0x32c570
000000000032c5bc	ldp	x8, x9, [x20]
000000000032c5c0	sub	x9, x9, x8
000000000032c5c4	cmp	x9, #0x20
000000000032c5c8	b.ne	0x32c8b4
000000000032c5cc	ldr	x8, [x8, #0x8]
000000000032c5d0	stp	xzr, xzr, [sp, #0xc8]
000000000032c5d4	str	xzr, [sp, #0xc0]
000000000032c5d8	ldp	x1, x2, [x8]
000000000032c5dc	sub	x8, x2, x1
000000000032c5e0	asr	x3, x8, #3
000000000032c5e4	add	x0, sp, #0xc0
000000000032c5e8	bl	__ZNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
000000000032c5ec	ldr	x8, [x20]
000000000032c5f0	ldr	x8, [x8, #0x8]
000000000032c5f4	stp	xzr, xzr, [sp, #0x40]
000000000032c5f8	str	xzr, [sp, #0x50]
000000000032c5fc	ldp	x1, x2, [x8, #0x60]
000000000032c600	sub	x8, x2, x1
000000000032c604	asr	x3, x8, #3
000000000032c608	add	x0, sp, #0x40
000000000032c60c	bl	__ZNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
000000000032c610	ldp	x2, x3, [sp, #0x40]
000000000032c614	subs	x8, x3, x2
000000000032c618	b.eq	0x32c62c
000000000032c61c	asr	x4, x8, #3
000000000032c620	ldr	x1, [sp, #0xc8]
000000000032c624	add	x0, sp, #0xc0
000000000032c628	bl	__ZNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEE18__insert_with_sizeB8ue170006INS_11__wrap_iterIPS2_EES9_EES9_NS7_IPKS2_EET_T0_l
000000000032c62c	ldr	x8, [x20]
000000000032c630	ldr	x8, [x8, #0x8]
000000000032c634	stp	xzr, xzr, [sp, #0x20]
000000000032c638	str	xzr, [sp, #0x30]
000000000032c63c	ldp	x1, x2, [x8, #0x78]
000000000032c640	sub	x8, x2, x1
000000000032c644	asr	x3, x8, #3
000000000032c648	add	x0, sp, #0x20
000000000032c64c	bl	__ZNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
000000000032c650	ldp	x2, x3, [sp, #0x20]
000000000032c654	subs	x8, x3, x2
000000000032c658	b.eq	0x32c66c
000000000032c65c	asr	x4, x8, #3
000000000032c660	ldr	x1, [sp, #0xc8]
000000000032c664	add	x0, sp, #0xc0
000000000032c668	bl	__ZNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEE18__insert_with_sizeB8ue170006INS_11__wrap_iterIPS2_EES9_EES9_NS7_IPKS2_EET_T0_l
000000000032c66c	ldp	x9, x8, [sp, #0xc0]
000000000032c670	cmp	x8, x9
000000000032c674	b.eq	0x32c884
000000000032c678	mov	x0, x19
000000000032c67c	mov	x1, #0x0
000000000032c680	mov	w2, #0x1
000000000032c684	mov	w3, #0x1
000000000032c688	bl	__ZN19CDStoichiometryGrid11AddReactantEP8CDObjectib
000000000032c68c	ldp	x22, x8, [sp, #0xc0]
000000000032c690	mov	w21, #0x3
000000000032c694	cmp	x22, x8
000000000032c698	b.eq	0x32c6d0
000000000032c69c	ldr	x1, [x22]
000000000032c6a0	mov	x0, x19
000000000032c6a4	bl	__ZN19CDStoichiometryGrid16IsValidStructureEPK8CDObject
000000000032c6a8	cbz	w0, 0x32c6c4
000000000032c6ac	ldr	x1, [x22]
000000000032c6b0	mov	x0, x19
000000000032c6b4	mov	x2, x21
000000000032c6b8	mov	w3, #0x0
000000000032c6bc	bl	__ZN19CDStoichiometryGrid11AddReactantEP8CDObjectib
000000000032c6c0	add	w21, w21, #0x1
000000000032c6c4	add	x22, x22, #0x8
000000000032c6c8	ldr	x8, [sp, #0xc8]
000000000032c6cc	b	0x32c694
000000000032c6d0	mov	x8, x19
000000000032c6d4	ldr	x10, [x8, #0xf8]!
000000000032c6d8	cbz	x10, 0x32c7e8
000000000032c6dc	mov	x9, x8
000000000032c6e0	ldr	w11, [x10, #0x20]
000000000032c6e4	add	x12, x10, #0x8
000000000032c6e8	cmp	w11, #0x3
000000000032c6ec	csel	x11, x12, x10, lt
000000000032c6f0	csel	x9, x9, x10, lt
000000000032c6f4	ldr	x10, [x11]
000000000032c6f8	cbnz	x10, 0x32c6e0
000000000032c6fc	cmp	x9, x8
000000000032c700	b.eq	0x32c7e8
000000000032c704	ldr	w8, [x9, #0x20]
000000000032c708	ldr	x9, [sp, #0xc0]
000000000032c70c	cmp	w8, #0x3
000000000032c710	ccmp	x22, x9, #0x4, le
000000000032c714	b.eq	0x32c7e8
000000000032c718	mov	w8, #0x3
000000000032c71c	stur	w8, [x29, #-0x7c]
000000000032c720	add	x22, x19, #0xf0
000000000032c724	sub	x8, x29, #0x7c
000000000032c728	str	x8, [sp, #0x8]
000000000032c72c	adrp	x2, 846 ; 0x67a000
000000000032c730	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032c734	sub	x1, x29, #0x7c
000000000032c738	add	x3, sp, #0x8
000000000032c73c	sub	x4, x29, #0x78
000000000032c740	mov	x0, x22
000000000032c744	bl	__ZNSt3__16__treeINS_12__value_typeIiP18CReactionComponentEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000032c748	ldr	x0, [x0, #0x28]
000000000032c74c	mov	w8, #0x4
000000000032c750	str	w8, [sp, #0x8]
000000000032c754	add	x1, sp, #0x8
000000000032c758	mov	w2, #0x1
000000000032c75c	bl	__ZN18CReactionComponent16SetPropertyValueERK12PropertyTypeb
000000000032c760	mov	w8, #0x3
000000000032c764	stur	w8, [x29, #-0x7c]
000000000032c768	sub	x23, x29, #0x7c
000000000032c76c	str	x23, [sp, #0x8]
; ... (truncated 157 instructions)
```

### `CDStoichiometryGrid::PositionComponents(cs::PointTemplate3D<double>&, double&, double&, bool) const`

- **符号原名**：`__ZNK19CDStoichiometryGrid18PositionComponentsERN2cs15PointTemplate3DIdEERdS4_b`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：355 行

```asm
000000000032d878	sub	sp, sp, #0xb0
000000000032d87c	stp	d13, d12, [sp, #0x30]
000000000032d880	stp	d11, d10, [sp, #0x40]
000000000032d884	stp	d9, d8, [sp, #0x50]
000000000032d888	stp	x26, x25, [sp, #0x60]
000000000032d88c	stp	x24, x23, [sp, #0x70]
000000000032d890	stp	x22, x21, [sp, #0x80]
000000000032d894	stp	x20, x19, [sp, #0x90]
000000000032d898	stp	x29, x30, [sp, #0xa0]
000000000032d89c	add	x29, sp, #0xa0
000000000032d8a0	mov	x22, x4
000000000032d8a4	mov	x19, x0
000000000032d8a8	ldr	x25, [x0, #0xf0]
000000000032d8ac	add	x24, x0, #0xf8
000000000032d8b0	cmp	x25, x24
000000000032d8b4	b.eq	0x32dc6c
000000000032d8b8	mov	x21, x3
000000000032d8bc	mov	x20, x1
000000000032d8c0	mov	w26, #0x0
000000000032d8c4	ldp	d11, d9, [x1, #0x8]
000000000032d8c8	ldr	d10, [x1]
000000000032d8cc	fmov	d12, #15.00000000
000000000032d8d0	adrp	x23, 925 ; 0x6ca000
000000000032d8d4	add	x23, x23, #0xb18
000000000032d8d8	ldr	x0, [x25, #0x28]
000000000032d8dc	ldrb	w8, [x0, #0x98]
000000000032d8e0	cbz	w8, 0x32da8c
000000000032d8e4	ldr	x8, [x0]
000000000032d8e8	ldr	x8, [x8, #0x20]
000000000032d8ec	blr	x8
000000000032d8f0	cmp	w0, w22
000000000032d8f4	b.ne	0x32da8c
000000000032d8f8	ldr	x0, [x25, #0x28]
000000000032d8fc	ldr	d0, [x0, #0x50]
000000000032d900	ldr	d1, [x0, #0x40]
000000000032d904	fsub	d0, d0, d1
000000000032d908	fcvtzs	w8, d0
000000000032d90c	scvtf	d8, w8
000000000032d910	ldr	x8, [x0]
000000000032d914	ldr	x8, [x8, #0x28]
000000000032d918	blr	x8
000000000032d91c	cbz	w0, 0x32d96c
000000000032d920	ldr	x8, [x25, #0x28]
000000000032d924	ldrb	w8, [x8, #0x99]
000000000032d928	cbz	w8, 0x32d96c
000000000032d92c	ldp	x8, x9, [x19, #0x120]
000000000032d930	cmp	x8, x9
000000000032d934	b.eq	0x32d96c
000000000032d938	ldr	x10, [x8]
000000000032d93c	ldrb	w11, [x10, #0x99]
000000000032d940	cbnz	w11, 0x32d94c
000000000032d944	ldrb	w11, [x10, #0x98]
000000000032d948	cbnz	w11, 0x32d954
000000000032d94c	add	x8, x8, #0x8
000000000032d950	b	0x32d930
000000000032d954	ldr	d0, [x10, #0x50]
000000000032d958	ldr	d1, [x10, #0x40]
000000000032d95c	fsub	d0, d0, d1
000000000032d960	fcvtzs	w8, d0
000000000032d964	scvtf	d0, w8
000000000032d968	fadd	d8, d8, d0
000000000032d96c	ldrb	w8, [x19, #0x158]
000000000032d970	cbz	w8, 0x32da10
000000000032d974	ldr	d0, [x20]
000000000032d978	fadd	d0, d8, d0
000000000032d97c	ldr	d1, [x21]
000000000032d980	fcmp	d0, d1
000000000032d984	b.le	0x32da10
000000000032d988	ldr	x8, [x19]
000000000032d98c	ldr	x8, [x8, #0x50]
000000000032d990	mov	x0, x19
000000000032d994	mov	w1, #0x81d
000000000032d998	blr	x8
000000000032d99c	bl	__ZNK9CDVariant8AsDoubleEv
000000000032d9a0	ldr	d1, [x23]
000000000032d9a4	fdiv	d0, d0, d1
000000000032d9a8	fmul	d0, d0, d12
000000000032d9ac	fadd	d0, d0, d0
000000000032d9b0	ldr	d1, [x20, #0x8]
000000000032d9b4	fadd	d0, d1, d0
000000000032d9b8	str	d0, [x20, #0x8]
000000000032d9bc	ldr	x8, [x19]
000000000032d9c0	ldr	x9, [x8, #0x1f8]
000000000032d9c4	add	x8, sp, #0x10
000000000032d9c8	mov	x0, x19
000000000032d9cc	blr	x9
000000000032d9d0	ldr	d0, [sp, #0x10]
000000000032d9d4	str	d0, [x20]
000000000032d9d8	mov	x0, x19
000000000032d9dc	bl	__ZNK19CDStoichiometryGrid21GetMaxComponentHeightEv
000000000032d9e0	fmov	d8, d0
000000000032d9e4	mov	x0, x19
000000000032d9e8	bl	__ZNK8CDObject18GetInternToleranceEv
000000000032d9ec	fadd	d0, d8, d0
000000000032d9f0	ldr	d1, [x20, #0x8]
000000000032d9f4	fadd	d0, d1, d0
000000000032d9f8	str	d0, [x20, #0x8]
000000000032d9fc	tbnz	w26, #0x0, 0x32da48
000000000032da00	ldr	d10, [x20]
000000000032da04	ldr	d9, [x20, #0x10]
000000000032da08	fmov	d11, d0
000000000032da0c	b	0x32da14
000000000032da10	tbnz	w26, #0x0, 0x32da48
000000000032da14	ldr	x8, [x19]
000000000032da18	ldr	x8, [x8, #0x50]
000000000032da1c	mov	x0, x19
000000000032da20	mov	w1, #0x81d
000000000032da24	blr	x8
000000000032da28	bl	__ZNK9CDVariant8AsDoubleEv
000000000032da2c	ldr	d1, [x23]
000000000032da30	fdiv	d0, d0, d1
000000000032da34	fmul	d0, d0, d12
000000000032da38	fadd	d0, d0, d0
000000000032da3c	ldr	d1, [x20, #0x8]
000000000032da40	fadd	d0, d1, d0
000000000032da44	str	d0, [x20, #0x8]
000000000032da48	ldr	x8, [x19, #0x70]
000000000032da4c	ldr	x1, [x8, #0x8]
000000000032da50	add	x0, sp, #0x10
000000000032da54	bl	__ZN12UndoDisablerC1EP12DocumentBase
000000000032da58	ldr	x0, [x25, #0x28]
000000000032da5c	mov	x1, x20
000000000032da60	bl	__ZN18CReactionComponent6SetPosERKN2cs15PointTemplate3DIdEE
000000000032da64	add	x0, sp, #0x10
000000000032da68	bl	__ZN12UndoDisablerD1Ev
000000000032da6c	ldr	x8, [x25, #0x28]
000000000032da70	ldr	d0, [x8, #0x50]
000000000032da74	ldr	d1, [x8, #0x40]
000000000032da78	fsub	d0, d0, d1
000000000032da7c	ldr	d1, [x20]
000000000032da80	fadd	d0, d1, d0
000000000032da84	str	d0, [x20]
000000000032da88	mov	w26, #0x1
000000000032da8c	ldr	x9, [x25, #0x8]
000000000032da90	cbz	x9, 0x32daa4
000000000032da94	mov	x8, x9
000000000032da98	ldr	x9, [x9]
000000000032da9c	cbnz	x9, 0x32da94
000000000032daa0	b	0x32dab8
000000000032daa4	ldr	x8, [x25, #0x10]
000000000032daa8	ldr	x9, [x8]
000000000032daac	cmp	x9, x25
000000000032dab0	mov	x25, x8
000000000032dab4	b.ne	0x32daa4
000000000032dab8	mov	x25, x8
000000000032dabc	cmp	x8, x24
000000000032dac0	b.ne	0x32d8d8
000000000032dac4	cmp	w22, #0x0
000000000032dac8	mov	w8, #0x168
000000000032dacc	mov	w9, #0x160
000000000032dad0	csel	x8, x9, x8, ne
000000000032dad4	ldr	x21, [x19, x8]
000000000032dad8	cbz	x21, 0x32ddb8
000000000032dadc	tbz	w26, #0x0, 0x32dc84
000000000032dae0	cbz	w22, 0x32db98
000000000032dae4	ldr	d0, [x20]
000000000032dae8	fsub	d12, d0, d10
000000000032daec	ldr	x8, [x21]
000000000032daf0	ldr	x9, [x8, #0x1d0]
000000000032daf4	add	x8, sp, #0x10
000000000032daf8	mov	x0, x21
000000000032dafc	blr	x9
000000000032db00	ldr	d0, [sp, #0x28]
000000000032db04	ldr	d1, [sp, #0x18]
000000000032db08	fsub	d13, d0, d1
000000000032db0c	ldr	x8, [x19]
000000000032db10	ldr	x8, [x8, #0x50]
000000000032db14	mov	x0, x19
000000000032db18	mov	w1, #0x81d
000000000032db1c	blr	x8
000000000032db20	bl	__ZNK9CDVariant8AsDoubleEv
000000000032db24	ldr	d1, [x23]
000000000032db28	fdiv	d0, d0, d1
000000000032db2c	fmov	d8, #15.00000000
000000000032db30	fmul	d0, d0, d8
000000000032db34	fadd	d0, d0, d0
000000000032db38	fadd	d0, d13, d0
000000000032db3c	fcmp	d12, d0
000000000032db40	b.pl	0x32db98
000000000032db44	ldr	x8, [x21]
000000000032db48	ldr	x9, [x8, #0x1d0]
000000000032db4c	add	x8, sp, #0x10
000000000032db50	mov	x0, x21
000000000032db54	blr	x9
000000000032db58	ldr	d0, [sp, #0x28]
000000000032db5c	ldr	d1, [sp, #0x18]
000000000032db60	fsub	d0, d0, d1
000000000032db64	fadd	d12, d10, d0
000000000032db68	ldr	x8, [x19]
000000000032db6c	ldr	x8, [x8, #0x50]
000000000032db70	mov	x0, x19
000000000032db74	mov	w1, #0x81d
000000000032db78	blr	x8
000000000032db7c	bl	__ZNK9CDVariant8AsDoubleEv
000000000032db80	ldr	d1, [x23]
000000000032db84	fdiv	d0, d0, d1
000000000032db88	fmul	d0, d0, d8
000000000032db8c	fadd	d0, d0, d0
000000000032db90	fadd	d0, d12, d0
000000000032db94	str	d0, [x20]
000000000032db98	ldr	x8, [x19]
000000000032db9c	ldr	x8, [x8, #0x50]
000000000032dba0	mov	x0, x19
000000000032dba4	mov	w1, #0x81d
000000000032dba8	blr	x8
000000000032dbac	bl	__ZNK9CDVariant8AsDoubleEv
000000000032dbb0	ldr	d1, [x23]
000000000032dbb4	fdiv	d0, d0, d1
000000000032dbb8	fmov	d8, #15.00000000
000000000032dbbc	fmul	d0, d0, d8
000000000032dbc0	fadd	d0, d0, d0
000000000032dbc4	ldr	d1, [x20, #0x8]
000000000032dbc8	fsub	d0, d1, d0
000000000032dbcc	str	d0, [x20, #0x8]
000000000032dbd0	ldr	x8, [x19]
000000000032dbd4	ldr	x8, [x8, #0x50]
000000000032dbd8	mov	x0, x19
000000000032dbdc	mov	w1, #0x81d
000000000032dbe0	blr	x8
000000000032dbe4	bl	__ZNK9CDVariant8AsDoubleEv
000000000032dbe8	ldr	d1, [x23]
000000000032dbec	fdiv	d0, d0, d1
000000000032dbf0	fmul	d0, d0, d8
000000000032dbf4	fadd	d0, d0, d0
000000000032dbf8	fmov	d1, #0.75000000
000000000032dbfc	fmul	d8, d0, d1
000000000032dc00	ldr	x8, [x21, #0x190]
000000000032dc04	ldr	x9, [x21]
000000000032dc08	ldr	x9, [x9, #0x50]
000000000032dc0c	cmp	x8, #0x0
000000000032dc10	mov	w22, #0x823
000000000032dc14	mov	w24, #0x80c
000000000032dc18	csel	w1, w24, w22, eq
000000000032dc1c	mov	x0, x21
000000000032dc20	blr	x9
000000000032dc24	bl	__ZNK9CDVariant5AsIntEv
000000000032dc28	cmn	w0, #0x1
000000000032dc2c	b.eq	0x32dc94
000000000032dc30	ldr	x8, [x21, #0x190]
000000000032dc34	ldr	x9, [x21]
000000000032dc38	ldr	x9, [x9, #0x50]
000000000032dc3c	cmp	x8, #0x0
000000000032dc40	csel	w1, w24, w22, eq
000000000032dc44	mov	x0, x21
000000000032dc48	blr	x9
000000000032dc4c	bl	__ZNK9CDVariant5AsIntEv
000000000032dc50	cmp	w0, #0x1
000000000032dc54	b.ne	0x32dcd8
000000000032dc58	ldr	d0, [x20]
000000000032dc5c	fadd	d0, d10, d0
; ... (truncated 105 instructions)
```

### `CDStoichiometryGrid::OnPropertyChange(int, bool)`

- **符号原名**：`__ZN19CDStoichiometryGrid16OnPropertyChangeEib`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：280 行

```asm
000000000032f460	sub	sp, sp, #0x110
000000000032f464	stp	x26, x25, [sp, #0xc0]
000000000032f468	stp	x24, x23, [sp, #0xd0]
000000000032f46c	stp	x22, x21, [sp, #0xe0]
000000000032f470	stp	x20, x19, [sp, #0xf0]
000000000032f474	stp	x29, x30, [sp, #0x100]
000000000032f478	add	x29, sp, #0x100
000000000032f47c	mov	x20, x2
000000000032f480	mov	x19, x0
000000000032f484	ubfx	w8, w1, #8, #8
000000000032f488	ubfx	w9, w1, #16, #8
000000000032f48c	cmp	w1, #0x100
000000000032f490	csel	w9, wzr, w9, lt
000000000032f494	csinv	w24, w8, wzr, ge
000000000032f498	stur	w9, [x29, #-0x5c]
000000000032f49c	mov	x8, x0
000000000032f4a0	ldr	x9, [x8, #0xf8]!
000000000032f4a4	cbz	x9, 0x32f850
000000000032f4a8	mov	x22, x1
000000000032f4ac	sub	x25, x29, #0x48
000000000032f4b0	mov	x10, x8
000000000032f4b4	ldr	w11, [x9, #0x20]
000000000032f4b8	add	x12, x9, #0x8
000000000032f4bc	cmp	w11, w24
000000000032f4c0	csel	x11, x12, x9, lt
000000000032f4c4	csel	x10, x10, x9, lt
000000000032f4c8	ldr	x9, [x11]
000000000032f4cc	cbnz	x9, 0x32f4b4
000000000032f4d0	cmp	x10, x8
000000000032f4d4	b.eq	0x32f850
000000000032f4d8	ldr	w8, [x10, #0x20]
000000000032f4dc	cmp	w8, w24
000000000032f4e0	b.gt	0x32f850
000000000032f4e4	stur	w24, [x29, #-0x48]
000000000032f4e8	add	x21, x19, #0xf0
000000000032f4ec	sub	x8, x29, #0x48
000000000032f4f0	str	x8, [sp, #0x10]
000000000032f4f4	adrp	x23, 843 ; 0x67a000
000000000032f4f8	ldr	x23, [x23, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032f4fc	sub	x1, x29, #0x48
000000000032f500	add	x3, sp, #0x10
000000000032f504	sub	x4, x29, #0x58
000000000032f508	mov	x0, x21
000000000032f50c	mov	x2, x23
000000000032f510	bl	__ZNSt3__16__treeINS_12__value_typeIiP18CReactionComponentEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000032f514	ldr	x8, [x0, #0x28]
000000000032f518	add	x0, x8, #0x20
000000000032f51c	sub	x8, x29, #0x5c
000000000032f520	str	x8, [sp, #0x10]
000000000032f524	sub	x1, x29, #0x5c
000000000032f528	add	x3, sp, #0x10
000000000032f52c	sub	x4, x29, #0x48
000000000032f530	mov	x2, x23
000000000032f534	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032f538	ldr	x8, [x0, #0x28]
000000000032f53c	cbz	x8, 0x32f850
000000000032f540	cbz	w20, 0x32f6bc
000000000032f544	mov	w0, #0x78
000000000032f548	bl	0x5759bc ; symbol stub for: __Znwm
000000000032f54c	mov	x23, x0
000000000032f550	stur	w24, [x29, #-0x48]
000000000032f554	sub	x8, x29, #0x48
000000000032f558	str	x8, [sp, #0x10]
000000000032f55c	adrp	x2, 843 ; 0x67a000
000000000032f560	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032f564	sub	x1, x29, #0x48
000000000032f568	add	x3, sp, #0x10
000000000032f56c	sub	x4, x29, #0x58
000000000032f570	mov	x0, x21
000000000032f574	bl	__ZNSt3__16__treeINS_12__value_typeIiP18CReactionComponentEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000032f578	ldr	x8, [x0, #0x28]
000000000032f57c	add	x0, x8, #0x20
000000000032f580	sub	x8, x29, #0x5c
000000000032f584	str	x8, [sp, #0x10]
000000000032f588	adrp	x2, 843 ; 0x67a000
000000000032f58c	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032f590	sub	x1, x29, #0x5c
000000000032f594	add	x3, sp, #0x10
000000000032f598	sub	x4, x29, #0x48
000000000032f59c	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032f5a0	ldr	x8, [x0, #0x28]
000000000032f5a4	add	x1, x8, #0x78
000000000032f5a8	add	x0, sp, #0x58
000000000032f5ac	bl	__ZN9CDVariantC1ERKS_
000000000032f5b0	stur	w24, [x29, #-0x48]
000000000032f5b4	sub	x8, x29, #0x48
000000000032f5b8	str	x8, [sp, #0x10]
000000000032f5bc	adrp	x2, 843 ; 0x67a000
000000000032f5c0	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032f5c4	sub	x1, x29, #0x48
000000000032f5c8	add	x3, sp, #0x10
000000000032f5cc	sub	x4, x29, #0x58
000000000032f5d0	mov	x0, x21
000000000032f5d4	bl	__ZNSt3__16__treeINS_12__value_typeIiP18CReactionComponentEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000032f5d8	ldr	x8, [x0, #0x28]
000000000032f5dc	add	x0, x8, #0x20
000000000032f5e0	sub	x8, x29, #0x5c
000000000032f5e4	str	x8, [sp, #0x10]
000000000032f5e8	adrp	x2, 843 ; 0x67a000
000000000032f5ec	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032f5f0	sub	x1, x29, #0x5c
000000000032f5f4	add	x3, sp, #0x10
000000000032f5f8	sub	x4, x29, #0x48
000000000032f5fc	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032f600	ldr	x8, [x0, #0x28]
000000000032f604	ldrb	w4, [x8, #0x109]
000000000032f608	add	x3, sp, #0x58
000000000032f60c	mov	x0, x23
000000000032f610	mov	x1, x19
000000000032f614	mov	x2, x22
000000000032f618	bl	__ZN18UndoPropertyChangeC2EP19CDStoichiometryGridi9CDVariantb
000000000032f61c	ldr	x8, [x19]
000000000032f620	ldr	x8, [x8, #0x1c8]
000000000032f624	mov	x0, x19
000000000032f628	mov	x1, x23
000000000032f62c	mov	w2, #0x1
000000000032f630	blr	x8
000000000032f634	add	x0, sp, #0x58
000000000032f638	bl	__ZN9CDVariantD1Ev
000000000032f63c	stur	w24, [x29, #-0x48]
000000000032f640	sub	x8, x29, #0x48
000000000032f644	str	x8, [sp, #0x10]
000000000032f648	adrp	x22, 843 ; 0x67a000
000000000032f64c	ldr	x22, [x22, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032f650	sub	x1, x29, #0x48
000000000032f654	add	x3, sp, #0x10
000000000032f658	sub	x4, x29, #0x58
000000000032f65c	mov	x0, x21
000000000032f660	mov	x2, x22
000000000032f664	bl	__ZNSt3__16__treeINS_12__value_typeIiP18CReactionComponentEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000032f668	ldr	x8, [x0, #0x28]
000000000032f66c	add	x0, x8, #0x20
000000000032f670	sub	x8, x29, #0x5c
000000000032f674	str	x8, [sp, #0x10]
000000000032f678	sub	x1, x29, #0x5c
000000000032f67c	add	x3, sp, #0x10
000000000032f680	sub	x4, x29, #0x48
000000000032f684	mov	x2, x22
000000000032f688	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032f68c	ldr	x8, [x0, #0x28]
000000000032f690	ldr	x10, [x8, #0x18]
000000000032f694	cbz	x10, 0x32f6b4
000000000032f698	ldp	x9, x10, [x10, #0x108]
000000000032f69c	cmp	x9, #0x0
000000000032f6a0	ccmp	x9, x10, #0x4, ne
000000000032f6a4	b.eq	0x32f6b4
000000000032f6a8	ldrb	w10, [x9, #0x10]
000000000032f6ac	orr	w10, w10, #0x3
000000000032f6b0	strb	w10, [x9, #0x10]
000000000032f6b4	mov	w9, #0x1
000000000032f6b8	strb	w9, [x8, #0x109]
000000000032f6bc	stur	w24, [x29, #-0x48]
000000000032f6c0	sub	x8, x29, #0x48
000000000032f6c4	str	x8, [sp, #0x10]
000000000032f6c8	adrp	x22, 843 ; 0x67a000
000000000032f6cc	ldr	x22, [x22, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032f6d0	sub	x1, x29, #0x48
000000000032f6d4	add	x3, sp, #0x10
000000000032f6d8	sub	x4, x29, #0x58
000000000032f6dc	mov	x0, x21
000000000032f6e0	mov	x2, x22
000000000032f6e4	bl	__ZNSt3__16__treeINS_12__value_typeIiP18CReactionComponentEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000032f6e8	ldr	x8, [x0, #0x28]
000000000032f6ec	add	x0, x8, #0x20
000000000032f6f0	sub	x8, x29, #0x5c
000000000032f6f4	str	x8, [sp, #0x10]
000000000032f6f8	sub	x23, x29, #0x48
000000000032f6fc	sub	x1, x29, #0x5c
000000000032f700	add	x3, sp, #0x10
000000000032f704	sub	x4, x29, #0x48
000000000032f708	mov	x2, x22
000000000032f70c	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032f710	ldr	x0, [x0, #0x28]
000000000032f714	bl	__ZN13CPropertyData11SynchronizeEv
000000000032f718	stur	w24, [x29, #-0x48]
000000000032f71c	str	x23, [sp, #0x10]
000000000032f720	sub	x1, x29, #0x48
000000000032f724	add	x3, sp, #0x10
000000000032f728	sub	x4, x29, #0x58
000000000032f72c	mov	x0, x21
000000000032f730	mov	x2, x22
000000000032f734	bl	__ZNSt3__16__treeINS_12__value_typeIiP18CReactionComponentEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000032f738	ldr	x8, [x0, #0x28]
000000000032f73c	ldrb	w8, [x8, #0x99]
000000000032f740	cmp	w8, #0x0
000000000032f744	ccmp	w20, #0x0, #0x4, eq
000000000032f748	b.eq	0x32f850
000000000032f74c	cmp	w24, #0x2
000000000032f750	b.le	0x32f814
000000000032f754	ldp	x9, x8, [x19, #0x108]
000000000032f758	sub	x8, x8, x9
000000000032f75c	asr	x8, x8, #3
000000000032f760	add	x8, x8, #0x1
000000000032f764	cmp	x8, w24, uxtw
000000000032f768	b.lo	0x32f814
000000000032f76c	stur	w24, [x29, #-0x58]
000000000032f770	sub	x8, x29, #0x58
000000000032f774	str	x8, [x25]
000000000032f778	adrp	x22, 843 ; 0x67a000
000000000032f77c	ldr	x22, [x22, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032f780	sub	x1, x29, #0x58
000000000032f784	sub	x3, x29, #0x48
000000000032f788	sub	x4, x29, #0x50
000000000032f78c	mov	x0, x21
000000000032f790	mov	x2, x22
000000000032f794	bl	__ZNSt3__16__treeINS_12__value_typeIiP18CReactionComponentEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000032f798	ldr	x8, [x0, #0x28]
000000000032f79c	mov	w9, #0x4
000000000032f7a0	str	w9, [sp, #0xc]
000000000032f7a4	add	x0, x8, #0x20
000000000032f7a8	add	x8, sp, #0xc
000000000032f7ac	str	x8, [x25]
000000000032f7b0	add	x1, sp, #0xc
000000000032f7b4	sub	x3, x29, #0x48
000000000032f7b8	sub	x4, x29, #0x58
000000000032f7bc	mov	x2, x22
000000000032f7c0	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032f7c4	ldr	x8, [x0, #0x28]
000000000032f7c8	add	x1, x8, #0x78
000000000032f7cc	add	x0, sp, #0x10
000000000032f7d0	bl	__ZN9CDVariantC1ERKS_
000000000032f7d4	add	x0, sp, #0x10
000000000032f7d8	bl	__ZNK9CDVariant6AsBoolEv
000000000032f7dc	mov	x22, x0
000000000032f7e0	add	x0, sp, #0x10
000000000032f7e4	bl	__ZN9CDVariantD1Ev
000000000032f7e8	cbz	w22, 0x32f814
000000000032f7ec	mov	w8, #0x5
000000000032f7f0	str	w8, [sp, #0x10]
000000000032f7f4	mov	x0, x19
000000000032f7f8	mov	w1, #0x1
000000000032f7fc	bl	__ZN19CDStoichiometryGrid22CalculateLimitingMolesEb
000000000032f800	add	x1, sp, #0x10
000000000032f804	mov	x0, x19
000000000032f808	mov	w2, #0x1
000000000032f80c	mov	w3, #0x1
000000000032f810	bl	__ZN19CDStoichiometryGrid22PropagatePropertyValueERK12PropertyTypedbb
000000000032f814	stur	w24, [x29, #-0x48]
000000000032f818	sub	x8, x29, #0x48
000000000032f81c	str	x8, [sp, #0x10]
000000000032f820	adrp	x2, 843 ; 0x67a000
000000000032f824	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032f828	sub	x1, x29, #0x48
000000000032f82c	add	x3, sp, #0x10
000000000032f830	sub	x4, x29, #0x58
000000000032f834	mov	x0, x21
000000000032f838	bl	__ZNSt3__16__treeINS_12__value_typeIiP18CReactionComponentEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000032f83c	ldr	x0, [x0, #0x28]
000000000032f840	ldr	x8, [x0]
000000000032f844	ldr	x8, [x8, #0x10]
; ... (truncated 30 instructions)
```

### `CDStoichiometryGrid::WriteCDX(CdSelection const&, int&) const`

- **符号原名**：`__ZNK19CDStoichiometryGrid8WriteCDXERK11CdSelectionRi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：237 行

```asm
000000000032fe38	sub	sp, sp, #0xd0
000000000032fe3c	stp	d9, d8, [sp, #0x60]
000000000032fe40	stp	x28, x27, [sp, #0x70]
000000000032fe44	stp	x26, x25, [sp, #0x80]
000000000032fe48	stp	x24, x23, [sp, #0x90]
000000000032fe4c	stp	x22, x21, [sp, #0xa0]
000000000032fe50	stp	x20, x19, [sp, #0xb0]
000000000032fe54	stp	x29, x30, [sp, #0xc0]
000000000032fe58	add	x29, sp, #0xc0
000000000032fe5c	mov	x20, x2
000000000032fe60	mov	x21, x1
000000000032fe64	mov	x22, x0
000000000032fe68	mov	w0, #0x138
000000000032fe6c	bl	0x5759bc ; symbol stub for: __Znwm
000000000032fe70	mov	x19, x0
000000000032fe74	ldr	w1, [x22, #0x2c]
000000000032fe78	bl	0x573ebc ; symbol stub for: __ZN20CDXStoichiometryGridC1Ei
000000000032fe7c	ldr	w8, [x22, #0x28]
000000000032fe80	tbnz	w8, #0x1f, 0x32fe94
000000000032fe84	ldr	w9, [x19, #0xf0]
000000000032fe88	orr	w9, w9, #0x8
000000000032fe8c	str	w9, [x19, #0xf0]
000000000032fe90	strh	w8, [x19, #0x58]
000000000032fe94	ldr	x8, [x22]
000000000032fe98	ldr	x9, [x8, #0x1f8]
000000000032fe9c	add	x8, sp, #0x18
000000000032fea0	mov	x0, x22
000000000032fea4	blr	x9
000000000032fea8	mov	x8, #0x40f0000000000000
000000000032feac	fmov	d0, x8
000000000032feb0	ldp	d1, d2, [sp, #0x18]
000000000032feb4	fmul	d1, d1, d0
000000000032feb8	fmov	d3, #20.00000000
000000000032febc	fdiv	d1, d1, d3
000000000032fec0	fcvtzs	w8, d1
000000000032fec4	fmul	d0, d2, d0
000000000032fec8	fdiv	d0, d0, d3
000000000032fecc	fcvtzs	w9, d0
000000000032fed0	bfi	x8, x9, #32, #32
000000000032fed4	ldr	w9, [x19, #0xf0]
000000000032fed8	orr	w9, w9, #0x1
000000000032fedc	str	w9, [x19, #0xf0]
000000000032fee0	stur	x8, [x19, #0x34]
000000000032fee4	mov	x0, x21
000000000032fee8	mov	x1, x20
000000000032feec	mov	x2, x22
000000000032fef0	mov	x3, x19
000000000032fef4	bl	__Z18WriteCDObjectToCDXRK11CdSelectionRiPK8CDObjectP16CDXGraphicObject
000000000032fef8	ldr	x26, [x22, #0xf0]
000000000032fefc	add	x24, x22, #0xf8
000000000032ff00	cmp	x26, x24
000000000032ff04	b.eq	0x330114
000000000032ff08	mov	x25, #0x40f0000000000000
000000000032ff0c	fmov	d8, #20.00000000
000000000032ff10	mov	w0, #0x140
000000000032ff14	bl	0x5759bc ; symbol stub for: __Znwm
000000000032ff18	mov	x22, x0
000000000032ff1c	ldr	x8, [x26, #0x28]
000000000032ff20	ldr	w1, [x8, #0x70]
000000000032ff24	bl	0x57394c ; symbol stub for: __ZN14CDXSGComponentC1Ei
000000000032ff28	ldr	x0, [x26, #0x28]
000000000032ff2c	ldrb	w8, [x0, #0x98]
000000000032ff30	strb	w8, [x22, #0x64]
000000000032ff34	ldr	d0, [x0, #0x50]
000000000032ff38	ldr	d1, [x0, #0x40]
000000000032ff3c	fsub	d0, d0, d1
000000000032ff40	fcvtzs	w8, d0
000000000032ff44	scvtf	d0, w8
000000000032ff48	fmov	d1, x25
000000000032ff4c	fmul	d0, d0, d1
000000000032ff50	fdiv	d0, d0, d8
000000000032ff54	fcvtzs	w8, d0
000000000032ff58	str	w8, [x22, #0x138]
000000000032ff5c	ldrb	w8, [x0, #0x99]
000000000032ff60	strb	w8, [x22, #0x13d]
000000000032ff64	ldr	x8, [x0]
000000000032ff68	ldr	x8, [x8, #0x20]
000000000032ff6c	blr	x8
000000000032ff70	strb	w0, [x22, #0x13c]
000000000032ff74	ldr	x8, [x26, #0x28]
000000000032ff78	ldr	w9, [x8, #0x9c]
000000000032ff7c	strh	w9, [x22, #0x13e]
000000000032ff80	ldr	x27, [x8, #0x8]
000000000032ff84	ldr	x8, [x8, #0x10]
000000000032ff88	cmp	x27, x8
000000000032ff8c	b.eq	0x3300d0
000000000032ff90	mov	w0, #0x168
000000000032ff94	bl	0x5759bc ; symbol stub for: __Znwm
000000000032ff98	mov	x23, x0
000000000032ff9c	ldr	x8, [x27]
000000000032ffa0	ldr	w1, [x8, #0x10]
000000000032ffa4	bl	0x57343c ; symbol stub for: __ZN10CDXSGDatumC1Ei
000000000032ffa8	ldr	x8, [x27]
000000000032ffac	ldrb	w9, [x8, #0x10a]
000000000032ffb0	cbz	w9, 0x32ffbc
000000000032ffb4	mov	w9, #0x0
000000000032ffb8	b	0x32ffc8
000000000032ffbc	ldrb	w9, [x8, #0x108]
000000000032ffc0	cmp	w9, #0x0
000000000032ffc4	cset	w9, ne
000000000032ffc8	strb	w9, [x23, #0x64]
000000000032ffcc	add	x1, x8, #0x78
000000000032ffd0	add	x0, sp, #0x18
000000000032ffd4	bl	__ZN9CDVariantC1ERKS_
000000000032ffd8	ldr	w8, [sp, #0x5c]
000000000032ffdc	str	w8, [x23, #0x13c]
000000000032ffe0	add	x0, sp, #0x18
000000000032ffe4	bl	__ZN9CDVariantD1Ev
000000000032ffe8	ldr	x8, [x27]
000000000032ffec	add	x1, x8, #0x78
000000000032fff0	add	x0, sp, #0x18
000000000032fff4	bl	__ZN9CDVariantC1ERKS_
000000000032fff8	add	x0, sp, #0x18
000000000032fffc	bl	__ZNK9CDVariant8AsDoubleEv
0000000000330000	str	d0, [x23, #0x158]
0000000000330004	add	x0, sp, #0x18
0000000000330008	bl	__ZN9CDVariantD1Ev
000000000033000c	ldr	x8, [x27]
0000000000330010	add	x1, x8, #0x78
0000000000330014	add	x0, sp, #0x18
0000000000330018	bl	__ZN9CDVariantC1ERKS_
000000000033001c	mov	x8, sp
0000000000330020	add	x0, sp, #0x18
0000000000330024	bl	__ZNK9CDVariant8AsStringEv
0000000000330028	add	x28, x23, #0x140
000000000033002c	ldrsb	w8, [x23, #0x157]
0000000000330030	tbz	w8, #0x1f, 0x33003c
0000000000330034	ldr	x0, [x28]
0000000000330038	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000033003c	ldr	q0, [sp]
0000000000330040	str	q0, [x28]
0000000000330044	ldr	x8, [sp, #0x10]
0000000000330048	str	x8, [x28, #0x10]
000000000033004c	strb	wzr, [sp, #0x17]
0000000000330050	strb	wzr, [sp]
0000000000330054	add	x0, sp, #0x18
0000000000330058	bl	__ZN9CDVariantD1Ev
000000000033005c	ldr	x8, [x27]
0000000000330060	ldr	w9, [x8, #0x20]
0000000000330064	str	w9, [x23, #0x138]
0000000000330068	ldrb	w9, [x8, #0x10a]
000000000033006c	strb	w9, [x23, #0x162]
0000000000330070	ldrb	w9, [x8, #0x109]
0000000000330074	strb	w9, [x23, #0x160]
0000000000330078	ldrb	w9, [x8, #0x10b]
000000000033007c	strb	w9, [x23, #0x161]
0000000000330080	ldr	x0, [x8, #0x18]
0000000000330084	cbz	x0, 0x3300b8
0000000000330088	ldr	w8, [x20]
000000000033008c	add	w8, w8, #0x1
0000000000330090	str	w8, [x20]
0000000000330094	str	w8, [x0, #0x2c]
0000000000330098	ldr	x8, [x0]
000000000033009c	ldr	x8, [x8, #0x330]
00000000003300a0	mov	x1, x21
00000000003300a4	mov	x2, x20
00000000003300a8	blr	x8
00000000003300ac	mov	x1, x0
00000000003300b0	mov	x0, x23
00000000003300b4	bl	0x5748e8 ; symbol stub for: __ZN9CDXObject8AddChildEPS_
00000000003300b8	mov	x0, x22
00000000003300bc	mov	x1, x23
00000000003300c0	bl	0x5748e8 ; symbol stub for: __ZN9CDXObject8AddChildEPS_
00000000003300c4	add	x27, x27, #0x8
00000000003300c8	ldr	x8, [x26, #0x28]
00000000003300cc	b	0x32ff84
00000000003300d0	mov	x0, x19
00000000003300d4	mov	x1, x22
00000000003300d8	bl	0x5748e8 ; symbol stub for: __ZN9CDXObject8AddChildEPS_
00000000003300dc	ldr	x9, [x26, #0x8]
00000000003300e0	cbz	x9, 0x3300f4
00000000003300e4	mov	x8, x9
00000000003300e8	ldr	x9, [x9]
00000000003300ec	cbnz	x9, 0x3300e4
00000000003300f0	b	0x330108
00000000003300f4	ldr	x8, [x26, #0x10]
00000000003300f8	ldr	x9, [x8]
00000000003300fc	cmp	x9, x26
0000000000330100	mov	x26, x8
0000000000330104	b.ne	0x3300f4
0000000000330108	mov	x26, x8
000000000033010c	cmp	x8, x24
0000000000330110	b.ne	0x32ff10
0000000000330114	mov	x0, x19
0000000000330118	ldp	x29, x30, [sp, #0xc0]
000000000033011c	ldp	x20, x19, [sp, #0xb0]
0000000000330120	ldp	x22, x21, [sp, #0xa0]
0000000000330124	ldp	x24, x23, [sp, #0x90]
0000000000330128	ldp	x26, x25, [sp, #0x80]
000000000033012c	ldp	x28, x27, [sp, #0x70]
0000000000330130	ldp	d9, d8, [sp, #0x60]
0000000000330134	add	sp, sp, #0xd0
0000000000330138	ret
000000000033013c	b	0x33016c
0000000000330140	b	0x33016c
0000000000330144	mov	x20, x0
0000000000330148	mov	x0, x19
000000000033014c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000330150	b	0x3301e4
0000000000330154	b	0x33016c
0000000000330158	b	0x3301a8
000000000033015c	mov	x20, x0
0000000000330160	mov	x0, x22
0000000000330164	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000330168	b	0x3301d4
000000000033016c	mov	x20, x0
0000000000330170	b	0x3301d4
0000000000330174	b	0x3301a8
0000000000330178	b	0x330180
000000000033017c	b	0x3301b0
0000000000330180	mov	x20, x0
0000000000330184	add	x0, sp, #0x18
0000000000330188	bl	__ZN9CDVariantD1Ev
000000000033018c	b	0x3301b4
0000000000330190	b	0x3301b0
0000000000330194	b	0x3301b0
0000000000330198	mov	x20, x0
000000000033019c	mov	x0, x23
00000000003301a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003301a4	b	0x3301c4
00000000003301a8	mov	x20, x0
00000000003301ac	b	0x3301c4
00000000003301b0	mov	x20, x0
00000000003301b4	ldr	x8, [x23]
00000000003301b8	ldr	x8, [x8, #0x48]
00000000003301bc	mov	x0, x23
00000000003301c0	blr	x8
00000000003301c4	ldr	x8, [x22]
00000000003301c8	ldr	x8, [x8, #0x48]
00000000003301cc	mov	x0, x22
00000000003301d0	blr	x8
00000000003301d4	ldr	x8, [x19]
00000000003301d8	ldr	x8, [x8, #0x48]
00000000003301dc	mov	x0, x19
00000000003301e0	blr	x8
00000000003301e4	mov	x0, x20
00000000003301e8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDStoichiometryGrid::SetColor(CDColor const&)`

- **符号原名**：`__ZN19CDStoichiometryGrid8SetColorERK7CDColor`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：194 行

```asm
000000000032becc	sub	sp, sp, #0x70
000000000032bed0	stp	x26, x25, [sp, #0x20]
000000000032bed4	stp	x24, x23, [sp, #0x30]
000000000032bed8	stp	x22, x21, [sp, #0x40]
000000000032bedc	stp	x20, x19, [sp, #0x50]
000000000032bee0	stp	x29, x30, [sp, #0x60]
000000000032bee4	add	x29, sp, #0x60
000000000032bee8	mov	x20, x1
000000000032beec	mov	x19, x0
000000000032bef0	bl	__ZNK8CDObject9IsUndoingEv
000000000032bef4	tbnz	w0, #0x0, 0x32c12c
000000000032bef8	ldr	x8, [x19]
000000000032befc	ldr	x8, [x8, #0xd8]
000000000032bf00	mov	x0, x19
000000000032bf04	blr	x8
000000000032bf08	ldr	x8, [x0, #0x10]
000000000032bf0c	cbz	x8, 0x32c12c
000000000032bf10	ldr	x8, [x19]
000000000032bf14	ldr	x8, [x8, #0xd8]
000000000032bf18	mov	x0, x19
000000000032bf1c	blr	x8
000000000032bf20	ldr	x25, [x0]
000000000032bf24	ldr	x8, [x19]
000000000032bf28	ldr	x8, [x8, #0xd8]
000000000032bf2c	mov	x0, x19
000000000032bf30	blr	x8
000000000032bf34	add	x8, x0, #0x8
000000000032bf38	cmp	x25, x8
000000000032bf3c	b.eq	0x32c0b8
000000000032bf40	add	x23, x19, #0xf8
000000000032bf44	add	x21, x19, #0xf0
000000000032bf48	add	x24, sp, #0xc
000000000032bf4c	adrp	x22, 847 ; 0x67a000
000000000032bf50	ldr	x22, [x22, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032bf54	ldr	w8, [x25, #0x1c]
000000000032bf58	ubfx	w9, w8, #8, #8
000000000032bf5c	cmp	w8, #0x100
000000000032bf60	csinv	w26, w9, wzr, ge
000000000032bf64	ldr	x9, [x23]
000000000032bf68	cbz	x9, 0x32c06c
000000000032bf6c	mov	x8, x23
000000000032bf70	ldr	w10, [x9, #0x20]
000000000032bf74	add	x11, x9, #0x8
000000000032bf78	cmp	w10, w26
000000000032bf7c	csel	x10, x11, x9, lt
000000000032bf80	csel	x8, x8, x9, lt
000000000032bf84	ldr	x9, [x10]
000000000032bf88	cbnz	x9, 0x32bf70
000000000032bf8c	cmp	x8, x23
000000000032bf90	b.eq	0x32c06c
000000000032bf94	ldr	w8, [x8, #0x20]
000000000032bf98	cmp	w8, w26
000000000032bf9c	b.gt	0x32c06c
000000000032bfa0	str	w26, [sp, #0xc]
000000000032bfa4	str	x24, [sp, #0x18]
000000000032bfa8	add	x1, sp, #0xc
000000000032bfac	add	x3, sp, #0x18
000000000032bfb0	add	x4, sp, #0x10
000000000032bfb4	mov	x0, x21
000000000032bfb8	mov	x2, x22
000000000032bfbc	bl	__ZNSt3__16__treeINS_12__value_typeIiP18CReactionComponentEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000032bfc0	ldr	x8, [x0, #0x28]
000000000032bfc4	ldr	w9, [x25, #0x1c]
000000000032bfc8	ubfx	w10, w9, #16, #8
000000000032bfcc	cmp	w9, #0x100
000000000032bfd0	csel	w9, wzr, w10, lt
000000000032bfd4	str	w9, [sp, #0xc]
000000000032bfd8	add	x0, x8, #0x20
000000000032bfdc	str	x24, [sp, #0x18]
000000000032bfe0	add	x1, sp, #0xc
000000000032bfe4	add	x3, sp, #0x18
000000000032bfe8	add	x4, sp, #0x10
000000000032bfec	mov	x2, x22
000000000032bff0	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032bff4	ldr	x8, [x0, #0x28]
000000000032bff8	ldr	x0, [x8, #0x18]
000000000032bffc	ldr	x8, [x0]
000000000032c000	ldr	x8, [x8, #0x318]
000000000032c004	mov	x1, x20
000000000032c008	blr	x8
000000000032c00c	str	w26, [sp, #0xc]
000000000032c010	str	x24, [sp, #0x18]
000000000032c014	add	x1, sp, #0xc
000000000032c018	add	x3, sp, #0x18
000000000032c01c	add	x4, sp, #0x10
000000000032c020	mov	x0, x21
000000000032c024	mov	x2, x22
000000000032c028	bl	__ZNSt3__16__treeINS_12__value_typeIiP18CReactionComponentEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000032c02c	ldr	x8, [x0, #0x28]
000000000032c030	ldr	w9, [x25, #0x1c]
000000000032c034	ubfx	w10, w9, #16, #8
000000000032c038	cmp	w9, #0x100
000000000032c03c	csel	w9, wzr, w10, lt
000000000032c040	str	w9, [sp, #0xc]
000000000032c044	add	x0, x8, #0x20
000000000032c048	str	x24, [sp, #0x18]
000000000032c04c	add	x1, sp, #0xc
000000000032c050	add	x3, sp, #0x18
000000000032c054	add	x4, sp, #0x10
000000000032c058	mov	x2, x22
000000000032c05c	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032c060	ldr	x8, [x0, #0x28]
000000000032c064	ldr	x0, [x8, #0x18]
000000000032c068	bl	__ZNK6CDText10InvalidateEv
000000000032c06c	ldr	x8, [x25, #0x8]
000000000032c070	cbz	x8, 0x32c084
000000000032c074	mov	x26, x8
000000000032c078	ldr	x8, [x8]
000000000032c07c	cbnz	x8, 0x32c074
000000000032c080	b	0x32c098
000000000032c084	ldr	x26, [x25, #0x10]
000000000032c088	ldr	x8, [x26]
000000000032c08c	cmp	x8, x25
000000000032c090	mov	x25, x26
000000000032c094	b.ne	0x32c084
000000000032c098	ldr	x8, [x19]
000000000032c09c	ldr	x8, [x8, #0xd8]
000000000032c0a0	mov	x0, x19
000000000032c0a4	blr	x8
000000000032c0a8	add	x8, x0, #0x8
000000000032c0ac	mov	x25, x26
000000000032c0b0	cmp	x26, x8
000000000032c0b4	b.ne	0x32bf54
000000000032c0b8	ldr	x8, [x19, #0x70]
000000000032c0bc	add	x0, x8, #0xc8
000000000032c0c0	str	x19, [sp, #0x18]
000000000032c0c4	add	x1, sp, #0x18
000000000032c0c8	bl	__ZNSt3__16__treeIP8CDObject6CDlessNS_9allocatorIS2_EEE4findIS2_EENS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000032c0cc	ldr	x8, [x19, #0x70]
000000000032c0d0	add	x8, x8, #0xd0
000000000032c0d4	cmp	x8, x0
000000000032c0d8	b.eq	0x32c110
000000000032c0dc	ldr	x8, [x19]
000000000032c0e0	ldr	x8, [x8, #0x1c0]
000000000032c0e4	mov	x0, x19
000000000032c0e8	blr	x8
000000000032c0ec	ldr	x8, [x19, #0x70]
000000000032c0f0	add	x0, x8, #0x518
000000000032c0f4	bl	__ZNK12CdAllObjects18InvalidateDocumentEv
000000000032c0f8	ldr	x8, [x19, #0x70]
000000000032c0fc	add	x0, x8, #0x2b8
000000000032c100	bl	__ZNK13CdLassoedOnly18InvalidateDocumentEv
000000000032c104	ldr	x8, [x19, #0x70]
000000000032c108	add	x0, x8, #0x760
000000000032c10c	bl	__ZNK13CdStatusStyle10InvalidateEv
000000000032c110	ldp	x29, x30, [sp, #0x60]
000000000032c114	ldp	x20, x19, [sp, #0x50]
000000000032c118	ldp	x22, x21, [sp, #0x40]
000000000032c11c	ldp	x24, x23, [sp, #0x30]
000000000032c120	ldp	x26, x25, [sp, #0x20]
000000000032c124	add	sp, sp, #0x70
000000000032c128	ret
000000000032c12c	ldr	x22, [x19, #0xf0]
000000000032c130	add	x21, x19, #0xf8
000000000032c134	cmp	x22, x21
000000000032c138	b.eq	0x32c188
000000000032c13c	ldr	x0, [x22, #0x28]
000000000032c140	ldr	x8, [x0]
000000000032c144	ldr	x8, [x8, #0x18]
000000000032c148	mov	x1, x20
000000000032c14c	blr	x8
000000000032c150	ldr	x9, [x22, #0x8]
000000000032c154	cbz	x9, 0x32c168
000000000032c158	mov	x8, x9
000000000032c15c	ldr	x9, [x9]
000000000032c160	cbnz	x9, 0x32c158
000000000032c164	b	0x32c17c
000000000032c168	ldr	x8, [x22, #0x10]
000000000032c16c	ldr	x9, [x8]
000000000032c170	cmp	x9, x22
000000000032c174	mov	x22, x8
000000000032c178	b.ne	0x32c168
000000000032c17c	mov	x22, x8
000000000032c180	cmp	x8, x21
000000000032c184	b.ne	0x32c13c
000000000032c188	mov	x0, x19
000000000032c18c	mov	x1, x20
000000000032c190	bl	__ZN8CDObject8SetColorERK7CDColor
000000000032c194	ldr	x0, [x19, #0x160]
000000000032c198	ldr	x8, [x0]
000000000032c19c	ldr	x8, [x8, #0x318]
000000000032c1a0	mov	x1, x20
000000000032c1a4	blr	x8
000000000032c1a8	ldr	x0, [x19, #0x168]
000000000032c1ac	ldr	x8, [x0]
000000000032c1b0	ldr	x2, [x8, #0x318]
000000000032c1b4	mov	x1, x20
000000000032c1b8	ldp	x29, x30, [sp, #0x60]
000000000032c1bc	ldp	x20, x19, [sp, #0x50]
000000000032c1c0	ldp	x22, x21, [sp, #0x40]
000000000032c1c4	ldp	x24, x23, [sp, #0x30]
000000000032c1c8	ldp	x26, x25, [sp, #0x20]
000000000032c1cc	add	sp, sp, #0x70
000000000032c1d0	br	x2
```

### `CDStoichiometryGrid::OnMouseClick(cs::PointTemplate3D<double> const&, bool)`

- **符号原名**：`__ZN19CDStoichiometryGrid12OnMouseClickERKN2cs15PointTemplate3DIdEEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：159 行

```asm
000000000032f190	sub	sp, sp, #0x60
000000000032f194	stp	x24, x23, [sp, #0x20]
000000000032f198	stp	x22, x21, [sp, #0x30]
000000000032f19c	stp	x20, x19, [sp, #0x40]
000000000032f1a0	stp	x29, x30, [sp, #0x50]
000000000032f1a4	add	x29, sp, #0x50
000000000032f1a8	mov	x21, x2
000000000032f1ac	mov	x19, x0
000000000032f1b0	ldr	x8, [x0]
000000000032f1b4	ldr	x8, [x8, #0x2c0]
000000000032f1b8	blr	x8
000000000032f1bc	ubfx	w8, w0, #8, #8
000000000032f1c0	cmp	w0, #0x100
000000000032f1c4	csinv	w23, w8, wzr, ge
000000000032f1c8	mov	x8, x19
000000000032f1cc	ldr	x10, [x8, #0xf8]!
000000000032f1d0	cbz	x10, 0x32f208
000000000032f1d4	mov	x9, x8
000000000032f1d8	ldr	w11, [x10, #0x20]
000000000032f1dc	add	x12, x10, #0x8
000000000032f1e0	cmp	w11, w23
000000000032f1e4	csel	x11, x12, x10, lt
000000000032f1e8	csel	x9, x9, x10, lt
000000000032f1ec	ldr	x10, [x11]
000000000032f1f0	cbnz	x10, 0x32f1d8
000000000032f1f4	cmp	x9, x8
000000000032f1f8	b.eq	0x32f208
000000000032f1fc	ldr	w8, [x9, #0x20]
000000000032f200	cmp	w8, w23
000000000032f204	b.le	0x32f224
000000000032f208	mov	w0, #0x0
000000000032f20c	ldp	x29, x30, [sp, #0x50]
000000000032f210	ldp	x20, x19, [sp, #0x40]
000000000032f214	ldp	x22, x21, [sp, #0x30]
000000000032f218	ldp	x24, x23, [sp, #0x20]
000000000032f21c	add	sp, sp, #0x60
000000000032f220	ret
000000000032f224	ubfx	w8, w0, #16, #8
000000000032f228	cmp	w0, #0x100
000000000032f22c	csel	w8, wzr, w8, lt
000000000032f230	stp	w8, w23, [sp, #0x4]
000000000032f234	add	x20, x19, #0xf0
000000000032f238	add	x22, sp, #0x8
000000000032f23c	str	x22, [sp, #0x18]
000000000032f240	adrp	x2, 843 ; 0x67a000
000000000032f244	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032f248	add	x1, sp, #0x8
000000000032f24c	add	x3, sp, #0x18
000000000032f250	add	x4, sp, #0x10
000000000032f254	mov	x0, x20
000000000032f258	bl	__ZNSt3__16__treeINS_12__value_typeIiP18CReactionComponentEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000032f25c	ldr	x0, [x0, #0x28]
000000000032f260	add	x24, sp, #0x4
000000000032f264	add	x1, sp, #0x4
000000000032f268	bl	__ZN18CReactionComponent9CanSelectERK12PropertyType
000000000032f26c	cbz	w0, 0x32f20c
000000000032f270	str	w23, [sp, #0x8]
000000000032f274	str	x22, [sp, #0x18]
000000000032f278	adrp	x22, 843 ; 0x67a000
000000000032f27c	ldr	x22, [x22, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032f280	add	x1, sp, #0x8
000000000032f284	add	x3, sp, #0x18
000000000032f288	add	x4, sp, #0x10
000000000032f28c	mov	x0, x20
000000000032f290	mov	x2, x22
000000000032f294	bl	__ZNSt3__16__treeINS_12__value_typeIiP18CReactionComponentEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000032f298	ldr	x8, [x0, #0x28]
000000000032f29c	add	x0, x8, #0x20
000000000032f2a0	str	x24, [sp, #0x18]
000000000032f2a4	add	x24, sp, #0x8
000000000032f2a8	add	x1, sp, #0x4
000000000032f2ac	add	x3, sp, #0x18
000000000032f2b0	add	x4, sp, #0x8
000000000032f2b4	mov	x2, x22
000000000032f2b8	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032f2bc	ldr	x8, [x0, #0x28]
000000000032f2c0	ldrb	w8, [x8, #0x10b]
000000000032f2c4	cmp	w8, #0x0
000000000032f2c8	cset	w8, eq
000000000032f2cc	eor	w9, w21, #0x1
000000000032f2d0	orr	w22, w9, w8
000000000032f2d4	tbnz	w22, #0x0, 0x32f348
000000000032f2d8	str	w23, [sp, #0x8]
000000000032f2dc	str	x24, [sp, #0x18]
000000000032f2e0	adrp	x21, 843 ; 0x67a000
000000000032f2e4	ldr	x21, [x21, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032f2e8	add	x1, sp, #0x8
000000000032f2ec	add	x3, sp, #0x18
000000000032f2f0	add	x4, sp, #0x10
000000000032f2f4	mov	x0, x20
000000000032f2f8	mov	x2, x21
000000000032f2fc	bl	__ZNSt3__16__treeINS_12__value_typeIiP18CReactionComponentEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000032f300	ldr	x8, [x0, #0x28]
000000000032f304	add	x0, x8, #0x20
000000000032f308	add	x8, sp, #0x4
000000000032f30c	str	x8, [sp, #0x18]
000000000032f310	add	x1, sp, #0x4
000000000032f314	add	x3, sp, #0x18
000000000032f318	add	x4, sp, #0x8
000000000032f31c	mov	x2, x21
000000000032f320	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032f324	ldr	x8, [x0, #0x28]
000000000032f328	strb	wzr, [x8, #0x10b]
000000000032f32c	ldr	x0, [x8, #0x18]
000000000032f330	mov	w8, #0x1
000000000032f334	strb	w8, [sp, #0x18]
000000000032f338	ldr	x8, [x0]
000000000032f33c	ldr	x8, [x8, #0x498]
000000000032f340	add	x1, sp, #0x18
000000000032f344	blr	x8
000000000032f348	ldr	x8, [x19]
000000000032f34c	ldr	x8, [x8, #0x10]
000000000032f350	mov	x0, x19
000000000032f354	mov	w1, #0x0
000000000032f358	blr	x8
000000000032f35c	str	w23, [sp, #0x8]
000000000032f360	str	x24, [sp, #0x18]
000000000032f364	adrp	x2, 843 ; 0x67a000
000000000032f368	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032f36c	add	x1, sp, #0x8
000000000032f370	add	x3, sp, #0x18
000000000032f374	add	x4, sp, #0x10
000000000032f378	mov	x0, x20
000000000032f37c	bl	__ZNSt3__16__treeINS_12__value_typeIiP18CReactionComponentEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000032f380	ldr	x0, [x0, #0x28]
000000000032f384	add	x21, sp, #0x4
000000000032f388	add	x1, sp, #0x4
000000000032f38c	bl	__ZN18CReactionComponent6SelectERK12PropertyType
000000000032f390	tbnz	w22, #0x0, 0x32f404
000000000032f394	str	w23, [sp, #0x8]
000000000032f398	add	x8, sp, #0x8
000000000032f39c	str	x8, [sp, #0x18]
000000000032f3a0	adrp	x19, 843 ; 0x67a000
000000000032f3a4	ldr	x19, [x19, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032f3a8	add	x1, sp, #0x8
000000000032f3ac	add	x3, sp, #0x18
000000000032f3b0	add	x4, sp, #0x10
000000000032f3b4	mov	x0, x20
000000000032f3b8	mov	x2, x19
000000000032f3bc	bl	__ZNSt3__16__treeINS_12__value_typeIiP18CReactionComponentEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000032f3c0	ldr	x8, [x0, #0x28]
000000000032f3c4	add	x0, x8, #0x20
000000000032f3c8	str	x21, [sp, #0x18]
000000000032f3cc	add	x1, sp, #0x4
000000000032f3d0	add	x3, sp, #0x18
000000000032f3d4	add	x4, sp, #0x8
000000000032f3d8	mov	x2, x19
000000000032f3dc	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032f3e0	ldr	x8, [x0, #0x28]
000000000032f3e4	mov	w9, #0x1
000000000032f3e8	strb	w9, [x8, #0x10b]
000000000032f3ec	ldr	x0, [x8, #0x18]
000000000032f3f0	strb	wzr, [sp, #0x18]
000000000032f3f4	ldr	x8, [x0]
000000000032f3f8	ldr	x8, [x8, #0x498]
000000000032f3fc	add	x1, sp, #0x18
000000000032f400	blr	x8
000000000032f404	mov	w0, #0x1
000000000032f408	b	0x32f20c
```

### `CDStoichiometryGrid::GetSubObjectHit(cs::PointTemplate3D<double> const&) const`

- **符号原名**：`__ZNK19CDStoichiometryGrid15GetSubObjectHitERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：156 行

```asm
000000000032ba10	sub	sp, sp, #0x70
000000000032ba14	stp	d9, d8, [sp, #0x20]
000000000032ba18	stp	x24, x23, [sp, #0x30]
000000000032ba1c	stp	x22, x21, [sp, #0x40]
000000000032ba20	stp	x20, x19, [sp, #0x50]
000000000032ba24	stp	x29, x30, [sp, #0x60]
000000000032ba28	add	x29, sp, #0x60
000000000032ba2c	mov	x19, x1
000000000032ba30	mov	x20, x0
000000000032ba34	ldr	x8, [x0]
000000000032ba38	ldr	x9, [x8, #0x1d0]
000000000032ba3c	mov	x8, sp
000000000032ba40	blr	x9
000000000032ba44	ldr	d1, [x19]
000000000032ba48	ldr	d2, [sp, #0x8]
000000000032ba4c	adrp	x8, 605 ; 0x588000
000000000032ba50	ldr	d0, [x8, #0x3a0]
000000000032ba54	fadd	d3, d1, d0
000000000032ba58	fcmp	d2, d3
000000000032ba5c	b.hi	0x32bc3c
000000000032ba60	ldr	d2, [sp, #0x18]
000000000032ba64	fadd	d2, d2, d0
000000000032ba68	fcmp	d2, d1
000000000032ba6c	b.le	0x32bc3c
000000000032ba70	ldr	d1, [x19, #0x8]
000000000032ba74	ldr	d2, [sp]
000000000032ba78	fadd	d3, d1, d0
000000000032ba7c	fcmp	d2, d3
000000000032ba80	b.hi	0x32bc3c
000000000032ba84	ldr	d2, [sp, #0x10]
000000000032ba88	fadd	d0, d2, d0
000000000032ba8c	fcmp	d0, d1
000000000032ba90	b.le	0x32bc3c
000000000032ba94	ldr	x23, [x20, #0xf0]
000000000032ba98	add	x22, x20, #0xf8
000000000032ba9c	cmp	x23, x22
000000000032baa0	b.eq	0x32bb0c
000000000032baa4	mov	w21, #-0x1
000000000032baa8	ldr	x0, [x23, #0x28]
000000000032baac	mov	x1, x19
000000000032bab0	bl	__ZN18CReactionComponent16GetSubIndexOfHitERKN2cs15PointTemplate3DIdEE
000000000032bab4	cmn	w0, #0x1
000000000032bab8	b.eq	0x32bacc
000000000032babc	ldr	x0, [x23, #0x28]
000000000032bac0	mov	x1, x19
000000000032bac4	bl	__ZN18CReactionComponent16GetSubIndexOfHitERKN2cs15PointTemplate3DIdEE
000000000032bac8	mov	x21, x0
000000000032bacc	ldr	x9, [x23, #0x8]
000000000032bad0	cbz	x9, 0x32bae4
000000000032bad4	mov	x8, x9
000000000032bad8	ldr	x9, [x9]
000000000032badc	cbnz	x9, 0x32bad4
000000000032bae0	b	0x32baf8
000000000032bae4	ldr	x8, [x23, #0x10]
000000000032bae8	ldr	x9, [x8]
000000000032baec	cmp	x9, x23
000000000032baf0	mov	x23, x8
000000000032baf4	b.ne	0x32bae4
000000000032baf8	mov	x23, x8
000000000032bafc	cmp	x8, x22
000000000032bb00	b.ne	0x32baa8
000000000032bb04	cmn	w21, #0x1
000000000032bb08	b.ne	0x32bc40
000000000032bb0c	mov	x0, x20
000000000032bb10	bl	__ZNK8CDObject18GetInternToleranceEv
000000000032bb14	fmov	d8, d0
000000000032bb18	mov	x0, x20
000000000032bb1c	bl	__ZNK8CDObject18GetInternToleranceEv
000000000032bb20	fmul	d0, d8, d0
000000000032bb24	ldp	d5, d1, [x19]
000000000032bb28	ldp	d2, d7, [sp, #0x10]
000000000032bb2c	ldr	d17, [sp]
000000000032bb30	fsub	d18, d7, d7
000000000032bb34	fsub	d4, d2, d17
000000000032bb38	fmul	d6, d4, d4
000000000032bb3c	fmadd	d19, d18, d18, d6
000000000032bb40	adrp	x8, 605 ; 0x588000
000000000032bb44	ldr	d3, [x8, #0x530]
000000000032bb48	fcmp	d19, d3
000000000032bb4c	fsub	d20, d5, d7
000000000032bb50	fsub	d16, d1, d17
000000000032bb54	fneg	d16, d16
000000000032bb58	fmul	d18, d18, d16
000000000032bb5c	fmadd	d18, d20, d4, d18
000000000032bb60	fmul	d18, d18, d18
000000000032bb64	fdiv	d18, d18, d19
000000000032bb68	fabs	d19, d18
000000000032bb6c	fsub	d20, d7, d5
000000000032bb70	fsub	d18, d17, d1
000000000032bb74	fmul	d18, d18, d18
000000000032bb78	fmadd	d20, d20, d20, d18
000000000032bb7c	fcsel	d19, d19, d20, pl
000000000032bb80	fcmp	d19, d0
000000000032bb84	b.ls	0x32bc60
000000000032bb88	ldr	d19, [sp, #0x8]
000000000032bb8c	fsub	d7, d7, d19
000000000032bb90	fsub	d20, d17, d17
000000000032bb94	fmul	d17, d20, d20
000000000032bb98	fmadd	d21, d7, d7, d17
000000000032bb9c	fcmp	d21, d3
000000000032bba0	fsub	d17, d5, d19
000000000032bba4	fmul	d22, d7, d16
000000000032bba8	fmadd	d20, d17, d20, d22
000000000032bbac	fmul	d20, d20, d20
000000000032bbb0	fdiv	d20, d20, d21
000000000032bbb4	fabs	d20, d20
000000000032bbb8	fsub	d5, d19, d5
000000000032bbbc	fmadd	d18, d5, d5, d18
000000000032bbc0	fcsel	d20, d20, d18, pl
000000000032bbc4	fcmp	d20, d0
000000000032bbc8	b.ls	0x32bc68
000000000032bbcc	fsub	d19, d19, d19
000000000032bbd0	fmadd	d6, d19, d19, d6
000000000032bbd4	fcmp	d6, d3
000000000032bbd8	fmul	d16, d19, d16
000000000032bbdc	fmadd	d4, d17, d4, d16
000000000032bbe0	fmul	d4, d4, d4
000000000032bbe4	fdiv	d4, d4, d6
000000000032bbe8	fabs	d4, d4
000000000032bbec	fcsel	d4, d4, d18, pl
000000000032bbf0	fcmp	d4, d0
000000000032bbf4	b.ls	0x32bc70
000000000032bbf8	fsub	d4, d2, d2
000000000032bbfc	fmul	d6, d4, d4
000000000032bc00	fmadd	d6, d7, d7, d6
000000000032bc04	fcmp	d6, d3
000000000032bc08	fsub	d3, d1, d2
000000000032bc0c	fneg	d3, d3
000000000032bc10	fmul	d3, d7, d3
000000000032bc14	fmadd	d3, d17, d4, d3
000000000032bc18	fmul	d3, d3, d3
000000000032bc1c	fdiv	d3, d3, d6
000000000032bc20	fabs	d3, d3
000000000032bc24	fsub	d1, d2, d1
000000000032bc28	fmul	d1, d1, d1
000000000032bc2c	fmadd	d1, d5, d5, d1
000000000032bc30	fcsel	d1, d3, d1, pl
000000000032bc34	fcmp	d1, d0
000000000032bc38	b.ls	0x32bc78
000000000032bc3c	mov	w21, #-0x1
000000000032bc40	mov	x0, x21
000000000032bc44	ldp	x29, x30, [sp, #0x60]
000000000032bc48	ldp	x20, x19, [sp, #0x50]
000000000032bc4c	ldp	x22, x21, [sp, #0x40]
000000000032bc50	ldp	x24, x23, [sp, #0x30]
000000000032bc54	ldp	d9, d8, [sp, #0x20]
000000000032bc58	add	sp, sp, #0x70
000000000032bc5c	ret
000000000032bc60	mov	w21, #0x2
000000000032bc64	b	0x32bc40
000000000032bc68	mov	w21, #0x1
000000000032bc6c	b	0x32bc40
000000000032bc70	mov	w21, #0x8
000000000032bc74	b	0x32bc40
000000000032bc78	mov	w21, #0x4
000000000032bc7c	b	0x32bc40
```

### `CDStoichiometryGrid::SetLimitingReactant(int)`

- **符号原名**：`__ZN19CDStoichiometryGrid19SetLimitingReactantEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：156 行

```asm
000000000032edf4	sub	sp, sp, #0x70
000000000032edf8	stp	x26, x25, [sp, #0x20]
000000000032edfc	stp	x24, x23, [sp, #0x30]
000000000032ee00	stp	x22, x21, [sp, #0x40]
000000000032ee04	stp	x20, x19, [sp, #0x50]
000000000032ee08	stp	x29, x30, [sp, #0x60]
000000000032ee0c	add	x29, sp, #0x60
000000000032ee10	ubfx	w8, w1, #8, #8
000000000032ee14	cmp	w1, #0x100
000000000032ee18	csinv	w22, w8, wzr, ge
000000000032ee1c	cmp	w22, #0x3
000000000032ee20	b.lt	0x32f048
000000000032ee24	mov	x19, x0
000000000032ee28	ldp	x9, x8, [x0, #0x108]
000000000032ee2c	sub	x8, x8, x9
000000000032ee30	asr	x8, x8, #3
000000000032ee34	add	x8, x8, #0x1
000000000032ee38	cmp	x8, w22, uxtw
000000000032ee3c	b.lo	0x32f048
000000000032ee40	mov	x20, x19
000000000032ee44	ldr	x26, [x20, #0xf0]!
000000000032ee48	add	x23, x20, #0x8
000000000032ee4c	cmp	x26, x23
000000000032ee50	b.eq	0x32ef1c
000000000032ee54	mov	w24, #0x4
000000000032ee58	add	x25, sp, #0xc
000000000032ee5c	adrp	x21, 844 ; 0x67a000
000000000032ee60	ldr	x21, [x21, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032ee64	ldr	x0, [x26, #0x28]
000000000032ee68	ldrb	w8, [x0, #0x99]
000000000032ee6c	cbnz	w8, 0x32eee4
000000000032ee70	ldr	x8, [x0]
000000000032ee74	ldr	x8, [x8, #0x20]
000000000032ee78	blr	x8
000000000032ee7c	cbz	w0, 0x32eee4
000000000032ee80	ldr	x0, [x26, #0x28]
000000000032ee84	str	w24, [sp, #0x18]
000000000032ee88	add	x1, sp, #0x18
000000000032ee8c	mov	w2, #0x0
000000000032ee90	bl	__ZN18CReactionComponent16SetPropertyValueERK12PropertyTypeb
000000000032ee94	ldr	x8, [x26, #0x28]
000000000032ee98	str	w24, [sp, #0xc]
000000000032ee9c	add	x0, x8, #0x20
000000000032eea0	str	x25, [sp, #0x18]
000000000032eea4	add	x1, sp, #0xc
000000000032eea8	add	x3, sp, #0x18
000000000032eeac	add	x4, sp, #0x10
000000000032eeb0	mov	x2, x21
000000000032eeb4	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032eeb8	ldr	x8, [x0, #0x28]
000000000032eebc	ldr	x10, [x8, #0x18]
000000000032eec0	cbz	x10, 0x32eee0
000000000032eec4	ldp	x9, x10, [x10, #0x108]
000000000032eec8	cmp	x9, #0x0
000000000032eecc	ccmp	x9, x10, #0x4, ne
000000000032eed0	b.eq	0x32eee0
000000000032eed4	ldrb	w10, [x9, #0x10]
000000000032eed8	orr	w10, w10, #0x60
000000000032eedc	strb	w10, [x9, #0x10]
000000000032eee0	strb	wzr, [x8, #0x109]
000000000032eee4	ldr	x9, [x26, #0x8]
000000000032eee8	cbz	x9, 0x32eefc
000000000032eeec	mov	x8, x9
000000000032eef0	ldr	x9, [x9]
000000000032eef4	cbnz	x9, 0x32eeec
000000000032eef8	b	0x32ef10
000000000032eefc	ldr	x8, [x26, #0x10]
000000000032ef00	ldr	x9, [x8]
000000000032ef04	cmp	x9, x26
000000000032ef08	mov	x26, x8
000000000032ef0c	b.ne	0x32eefc
000000000032ef10	mov	x26, x8
000000000032ef14	cmp	x8, x23
000000000032ef18	b.ne	0x32ee64
000000000032ef1c	str	w22, [sp, #0xc]
000000000032ef20	add	x23, sp, #0xc
000000000032ef24	str	x23, [sp, #0x18]
000000000032ef28	adrp	x21, 844 ; 0x67a000
000000000032ef2c	ldr	x21, [x21, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032ef30	add	x1, sp, #0xc
000000000032ef34	add	x3, sp, #0x18
000000000032ef38	add	x4, sp, #0x10
000000000032ef3c	mov	x0, x20
000000000032ef40	mov	x2, x21
000000000032ef44	bl	__ZNSt3__16__treeINS_12__value_typeIiP18CReactionComponentEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000032ef48	ldr	x0, [x0, #0x28]
000000000032ef4c	mov	w24, #0x4
000000000032ef50	str	w24, [sp, #0x18]
000000000032ef54	mov	w25, #0x1
000000000032ef58	add	x1, sp, #0x18
000000000032ef5c	mov	w2, #0x1
000000000032ef60	bl	__ZN18CReactionComponent16SetPropertyValueERK12PropertyTypeb
000000000032ef64	str	w22, [sp, #0xc]
000000000032ef68	str	x23, [sp, #0x18]
000000000032ef6c	add	x1, sp, #0xc
000000000032ef70	add	x3, sp, #0x18
000000000032ef74	add	x4, sp, #0x10
000000000032ef78	mov	x0, x20
000000000032ef7c	mov	x2, x21
000000000032ef80	bl	__ZNSt3__16__treeINS_12__value_typeIiP18CReactionComponentEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000032ef84	ldr	x8, [x0, #0x28]
000000000032ef88	str	w24, [sp, #0xc]
000000000032ef8c	add	x0, x8, #0x20
000000000032ef90	str	x23, [sp, #0x18]
000000000032ef94	add	x1, sp, #0xc
000000000032ef98	add	x3, sp, #0x18
000000000032ef9c	add	x4, sp, #0x10
000000000032efa0	mov	x2, x21
000000000032efa4	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032efa8	ldr	x8, [x0, #0x28]
000000000032efac	ldr	x10, [x8, #0x18]
000000000032efb0	cbz	x10, 0x32efd0
000000000032efb4	ldp	x9, x10, [x10, #0x108]
000000000032efb8	cmp	x9, #0x0
000000000032efbc	ccmp	x9, x10, #0x4, ne
000000000032efc0	b.eq	0x32efd0
000000000032efc4	ldrb	w10, [x9, #0x10]
000000000032efc8	orr	w10, w10, #0x3
000000000032efcc	strb	w10, [x9, #0x10]
000000000032efd0	strb	w25, [x8, #0x109]
000000000032efd4	str	w22, [sp, #0xc]
000000000032efd8	str	x23, [sp, #0x18]
000000000032efdc	adrp	x2, 844 ; 0x67a000
000000000032efe0	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032efe4	add	x1, sp, #0xc
000000000032efe8	add	x3, sp, #0x18
000000000032efec	add	x4, sp, #0x10
000000000032eff0	mov	x0, x20
000000000032eff4	bl	__ZNSt3__16__treeINS_12__value_typeIiP18CReactionComponentEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000032eff8	ldr	x0, [x0, #0x28]
000000000032effc	str	w24, [sp, #0x18]
000000000032f000	ldr	x8, [x0]
000000000032f004	ldr	x8, [x8, #0x10]
000000000032f008	add	x1, sp, #0x18
000000000032f00c	blr	x8
000000000032f010	mov	w8, #0x5
000000000032f014	str	w8, [sp, #0x18]
000000000032f018	mov	x0, x19
000000000032f01c	mov	w1, #0x1
000000000032f020	bl	__ZN19CDStoichiometryGrid22CalculateLimitingMolesEb
000000000032f024	add	x1, sp, #0x18
000000000032f028	mov	x0, x19
000000000032f02c	mov	w2, #0x1
000000000032f030	mov	w3, #0x1
000000000032f034	bl	__ZN19CDStoichiometryGrid22PropagatePropertyValueERK12PropertyTypedbb
000000000032f038	ldr	x8, [x19]
000000000032f03c	ldr	x8, [x8, #0xb0]
000000000032f040	mov	x0, x19
000000000032f044	blr	x8
000000000032f048	ldp	x29, x30, [sp, #0x60]
000000000032f04c	ldp	x20, x19, [sp, #0x50]
000000000032f050	ldp	x22, x21, [sp, #0x40]
000000000032f054	ldp	x24, x23, [sp, #0x30]
000000000032f058	ldp	x26, x25, [sp, #0x20]
000000000032f05c	add	sp, sp, #0x70
000000000032f060	ret
```

### `CDStoichiometryGrid::OnTabEntered(int, int)`

- **符号原名**：`__ZN19CDStoichiometryGrid12OnTabEnteredEii`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：132 行

```asm
000000000032f8c0	sub	sp, sp, #0x70
000000000032f8c4	stp	x26, x25, [sp, #0x20]
000000000032f8c8	stp	x24, x23, [sp, #0x30]
000000000032f8cc	stp	x22, x21, [sp, #0x40]
000000000032f8d0	stp	x20, x19, [sp, #0x50]
000000000032f8d4	stp	x29, x30, [sp, #0x60]
000000000032f8d8	add	x29, sp, #0x60
000000000032f8dc	mov	x19, x2
000000000032f8e0	mov	x21, x1
000000000032f8e4	mov	x20, x0
000000000032f8e8	ubfx	w8, w2, #8, #8
000000000032f8ec	cmp	w2, #0x100
000000000032f8f0	csinv	w23, w8, wzr, ge
000000000032f8f4	mov	x24, x0
000000000032f8f8	ldr	x9, [x24, #0xf8]!
000000000032f8fc	cbz	x9, 0x32f9c0
000000000032f900	mov	x8, x24
000000000032f904	ldr	w10, [x9, #0x20]
000000000032f908	add	x11, x9, #0x8
000000000032f90c	cmp	w10, w23
000000000032f910	csel	x10, x11, x9, lt
000000000032f914	csel	x8, x8, x9, lt
000000000032f918	ldr	x9, [x10]
000000000032f91c	cbnz	x9, 0x32f904
000000000032f920	cmp	x8, x24
000000000032f924	b.eq	0x32f9c0
000000000032f928	ldr	w8, [x8, #0x20]
000000000032f92c	cmp	w8, w23
000000000032f930	b.gt	0x32f9c0
000000000032f934	str	w23, [sp, #0xc]
000000000032f938	add	x0, x20, #0xf0
000000000032f93c	add	x25, sp, #0xc
000000000032f940	str	x25, [sp, #0x18]
000000000032f944	adrp	x22, 843 ; 0x67a000
000000000032f948	ldr	x22, [x22, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032f94c	add	x1, sp, #0xc
000000000032f950	add	x3, sp, #0x18
000000000032f954	add	x4, sp, #0x10
000000000032f958	mov	x2, x22
000000000032f95c	bl	__ZNSt3__16__treeINS_12__value_typeIiP18CReactionComponentEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000032f960	ldr	x8, [x0, #0x28]
000000000032f964	ubfx	w9, w19, #16, #8
000000000032f968	cmp	w19, #0x100
000000000032f96c	csel	w9, wzr, w9, lt
000000000032f970	str	w9, [sp, #0xc]
000000000032f974	add	x0, x8, #0x20
000000000032f978	str	x25, [sp, #0x18]
000000000032f97c	add	x1, sp, #0xc
000000000032f980	add	x3, sp, #0x18
000000000032f984	add	x4, sp, #0x10
000000000032f988	mov	x2, x22
000000000032f98c	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032f990	ldr	x8, [x0, #0x28]
000000000032f994	ldr	x10, [x8, #0x18]
000000000032f998	cbz	x10, 0x32f9b8
000000000032f99c	ldp	x9, x10, [x10, #0x108]
000000000032f9a0	cmp	x9, #0x0
000000000032f9a4	ccmp	x9, x10, #0x4, ne
000000000032f9a8	b.eq	0x32f9b8
000000000032f9ac	ldrb	w10, [x9, #0x10]
000000000032f9b0	orr	w10, w10, #0x3
000000000032f9b4	strb	w10, [x9, #0x10]
000000000032f9b8	mov	w9, #0x1
000000000032f9bc	strb	w9, [x8, #0x109]
000000000032f9c0	ldr	x0, [x20, #0x70]
000000000032f9c4	mov	w1, #0x0
000000000032f9c8	bl	__ZN4Page10EndEditingEb
000000000032f9cc	cmp	w21, #0x1d
000000000032f9d0	b.eq	0x32fa28
000000000032f9d4	cmp	w21, #0x1c
000000000032f9d8	b.ne	0x32fab4
000000000032f9dc	ldr	x10, [x24]
000000000032f9e0	cbz	x10, 0x32fab4
000000000032f9e4	sub	w8, w23, #0x1
000000000032f9e8	mov	x9, x24
000000000032f9ec	ldr	w11, [x10, #0x20]
000000000032f9f0	add	x12, x10, #0x8
000000000032f9f4	cmp	w11, w8
000000000032f9f8	csel	x11, x12, x10, lt
000000000032f9fc	csel	x9, x9, x10, lt
000000000032fa00	ldr	x10, [x11]
000000000032fa04	cbnz	x10, 0x32f9ec
000000000032fa08	cmp	x9, x24
000000000032fa0c	b.eq	0x32fab4
000000000032fa10	ldr	w9, [x9, #0x20]
000000000032fa14	cmp	w9, w23
000000000032fa18	b.ge	0x32fab4
000000000032fa1c	str	w8, [sp, #0xc]
000000000032fa20	add	x0, x20, #0xf0
000000000032fa24	b	0x32fa78
000000000032fa28	ldr	x8, [x20, #0x100]
000000000032fa2c	cbz	x8, 0x32fab4
000000000032fa30	ldr	x9, [x24]
000000000032fa34	cbz	x9, 0x32fab4
000000000032fa38	add	w8, w23, #0x1
000000000032fa3c	add	x0, x20, #0xf0
000000000032fa40	mov	x10, x24
000000000032fa44	ldr	w11, [x9, #0x20]
000000000032fa48	add	x12, x9, #0x8
000000000032fa4c	cmp	w11, w23
000000000032fa50	csel	x11, x9, x12, gt
000000000032fa54	csel	x10, x9, x10, gt
000000000032fa58	ldr	x9, [x11]
000000000032fa5c	cbnz	x9, 0x32fa44
000000000032fa60	cmp	x10, x24
000000000032fa64	b.eq	0x32fab4
000000000032fa68	ldr	w9, [x10, #0x20]
000000000032fa6c	cmp	w9, w8
000000000032fa70	b.gt	0x32fab4
000000000032fa74	str	w8, [sp, #0xc]
000000000032fa78	add	x8, sp, #0xc
000000000032fa7c	str	x8, [sp, #0x18]
000000000032fa80	adrp	x2, 843 ; 0x67a000
000000000032fa84	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032fa88	add	x1, sp, #0xc
000000000032fa8c	add	x3, sp, #0x18
000000000032fa90	add	x4, sp, #0x10
000000000032fa94	bl	__ZNSt3__16__treeINS_12__value_typeIiP18CReactionComponentEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000032fa98	ldr	x0, [x0, #0x28]
000000000032fa9c	ubfx	w8, w19, #16, #8
000000000032faa0	cmp	w19, #0x100
000000000032faa4	csel	w8, wzr, w8, lt
000000000032faa8	str	w8, [sp, #0x18]
000000000032faac	add	x1, sp, #0x18
000000000032fab0	bl	__ZN18CReactionComponent6SelectERK12PropertyType
000000000032fab4	ldp	x29, x30, [sp, #0x60]
000000000032fab8	ldp	x20, x19, [sp, #0x50]
000000000032fabc	ldp	x22, x21, [sp, #0x40]
000000000032fac0	ldp	x24, x23, [sp, #0x30]
000000000032fac4	ldp	x26, x25, [sp, #0x20]
000000000032fac8	add	sp, sp, #0x70
000000000032facc	ret
```

### `CDStoichiometryGrid::DrawGraphics(CwPortBase&) const`

- **符号原名**：`__ZNK19CDStoichiometryGrid12DrawGraphicsER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：131 行

```asm
000000000032ac38	sub	sp, sp, #0xc0
000000000032ac3c	stp	x24, x23, [sp, #0x80]
000000000032ac40	stp	x22, x21, [sp, #0x90]
000000000032ac44	stp	x20, x19, [sp, #0xa0]
000000000032ac48	stp	x29, x30, [sp, #0xb0]
000000000032ac4c	add	x29, sp, #0xb0
000000000032ac50	ldrb	w8, [x0, #0x3c]
000000000032ac54	cbz	w8, 0x32ae00
000000000032ac58	mov	x19, x1
000000000032ac5c	mov	x20, x0
000000000032ac60	ldr	x8, [x0]
000000000032ac64	ldr	x8, [x8, #0xb8]
000000000032ac68	blr	x8
000000000032ac6c	ldr	x8, [x20]
000000000032ac70	ldr	x9, [x8, #0x378]
000000000032ac74	sub	x8, x29, #0x50
000000000032ac78	mov	x0, x20
000000000032ac7c	blr	x9
000000000032ac80	ldr	x23, [x20, #0xf0]
000000000032ac84	add	x22, x20, #0xf8
000000000032ac88	cmp	x23, x22
000000000032ac8c	b.eq	0x32ad24
000000000032ac90	adrp	x21, 747 ; 0x615000
000000000032ac94	add	x21, x21, #0x2ed ; literal pool for: "tolerance"
000000000032ac98	ldr	x8, [x23, #0x28]
000000000032ac9c	ldrb	w9, [x8, #0x98]
000000000032aca0	cbz	w9, 0x32acec
000000000032aca4	ldr	x9, [x20, #0x70]
000000000032aca8	ldr	x0, [x9, #0x2b0]
000000000032acac	add	x1, x8, #0x38
000000000032acb0	add	x8, sp, #0x50
000000000032acb4	bl	__ZNK8DocScale15InternToCurRectERKN2cs12RectTemplateIdEE
000000000032acb8	mov	x0, x21
000000000032acbc	bl	__Z14GetPrefIntegerPKc
000000000032acc0	ldr	q0, [sp, #0x50]
000000000032acc4	dup.4s	v1, w0
000000000032acc8	sub.4s	v2, v0, v1
000000000032accc	add.4s	v0, v0, v1
000000000032acd0	mov.d	v2[1], v0[1]
000000000032acd4	str	q2, [sp, #0x20]
000000000032acd8	ldr	x8, [x19]
000000000032acdc	ldr	x8, [x8, #0x1b0]
000000000032ace0	add	x1, sp, #0x20
000000000032ace4	mov	x0, x19
000000000032ace8	blr	x8
000000000032acec	ldr	x9, [x23, #0x8]
000000000032acf0	cbz	x9, 0x32ad04
000000000032acf4	mov	x8, x9
000000000032acf8	ldr	x9, [x9]
000000000032acfc	cbnz	x9, 0x32acf4
000000000032ad00	b	0x32ad18
000000000032ad04	ldr	x8, [x23, #0x10]
000000000032ad08	ldr	x9, [x8]
000000000032ad0c	cmp	x9, x23
000000000032ad10	mov	x23, x8
000000000032ad14	b.ne	0x32ad04
000000000032ad18	mov	x23, x8
000000000032ad1c	cmp	x8, x22
000000000032ad20	b.ne	0x32ac98
000000000032ad24	ldr	x0, [x20, #0x160]
000000000032ad28	str	xzr, [sp, #0x20]
000000000032ad2c	mov	w21, #0x1
000000000032ad30	strb	w21, [sp, #0x24]
000000000032ad34	mov	x8, #0x10000000000000
000000000032ad38	dup.2d	v0, x8
000000000032ad3c	str	q0, [sp, #0x10]
000000000032ad40	stur	q0, [sp, #0x28]
000000000032ad44	mov	x8, #0x7fefffffffffffff
000000000032ad48	dup.2d	v0, x8
000000000032ad4c	str	q0, [sp]
000000000032ad50	stur	q0, [sp, #0x38]
000000000032ad54	str	xzr, [sp, #0x48]
000000000032ad58	ldr	x8, [x0]
000000000032ad5c	ldr	x8, [x8, #0x238]
000000000032ad60	add	x2, sp, #0x20
000000000032ad64	mov	x1, x19
000000000032ad68	blr	x8
000000000032ad6c	ldr	x0, [x20, #0x168]
000000000032ad70	str	xzr, [sp, #0x20]
000000000032ad74	strb	w21, [sp, #0x24]
000000000032ad78	ldr	q0, [sp, #0x10]
000000000032ad7c	stur	q0, [sp, #0x28]
000000000032ad80	ldr	q0, [sp]
000000000032ad84	stur	q0, [sp, #0x38]
000000000032ad88	str	xzr, [sp, #0x48]
000000000032ad8c	ldr	x8, [x0]
000000000032ad90	ldr	x8, [x8, #0x238]
000000000032ad94	add	x2, sp, #0x20
000000000032ad98	mov	x1, x19
000000000032ad9c	blr	x8
000000000032ada0	ldr	x20, [x20, #0xf0]
000000000032ada4	cmp	x20, x22
000000000032ada8	b.eq	0x32adf0
000000000032adac	ldr	x0, [x20, #0x28]
000000000032adb0	mov	x1, x19
000000000032adb4	bl	__ZN18CReactionComponent4DrawER10CwPortBase
000000000032adb8	ldr	x9, [x20, #0x8]
000000000032adbc	cbz	x9, 0x32add0
000000000032adc0	mov	x8, x9
000000000032adc4	ldr	x9, [x9]
000000000032adc8	cbnz	x9, 0x32adc0
000000000032adcc	b	0x32ade4
000000000032add0	ldr	x8, [x20, #0x10]
000000000032add4	ldr	x9, [x8]
000000000032add8	cmp	x9, x20
000000000032addc	mov	x20, x8
000000000032ade0	b.ne	0x32add0
000000000032ade4	mov	x20, x8
000000000032ade8	cmp	x8, x22
000000000032adec	b.ne	0x32adac
000000000032adf0	ldur	x0, [x29, #-0x50]
000000000032adf4	cbz	x0, 0x32ae00
000000000032adf8	stur	x0, [x29, #-0x48]
000000000032adfc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000032ae00	ldp	x29, x30, [sp, #0xb0]
000000000032ae04	ldp	x20, x19, [sp, #0xa0]
000000000032ae08	ldp	x22, x21, [sp, #0x90]
000000000032ae0c	ldp	x24, x23, [sp, #0x80]
000000000032ae10	add	sp, sp, #0xc0
000000000032ae14	ret
000000000032ae18	b	0x32ae28
000000000032ae1c	b	0x32ae28
000000000032ae20	b	0x32ae28
000000000032ae24	b	0x32ae28
000000000032ae28	mov	x19, x0
000000000032ae2c	ldur	x0, [x29, #-0x50]
000000000032ae30	cbz	x0, 0x32ae3c
000000000032ae34	stur	x0, [x29, #-0x48]
000000000032ae38	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000032ae3c	mov	x0, x19
000000000032ae40	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDStoichiometryGrid::HighlightObject(ObjectHighlighterBase const&) const`

- **符号原名**：`__ZNK19CDStoichiometryGrid15HighlightObjectERK21ObjectHighlighterBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：120 行

```asm
000000000032b210	sub	sp, sp, #0xa0
000000000032b214	stp	x24, x23, [sp, #0x60]
000000000032b218	stp	x22, x21, [sp, #0x70]
000000000032b21c	stp	x20, x19, [sp, #0x80]
000000000032b220	stp	x29, x30, [sp, #0x90]
000000000032b224	add	x29, sp, #0x90
000000000032b228	mov	x19, x1
000000000032b22c	mov	x20, x0
000000000032b230	ldr	x8, [x0]
000000000032b234	ldr	x8, [x8, #0x70]
000000000032b238	blr	x8
000000000032b23c	and	w8, w0, #0x2
000000000032b240	cmp	w0, #0x101
000000000032b244	ccmp	w8, #0x0, #0x4, ge
000000000032b248	b.ne	0x32b2c0
000000000032b24c	ubfx	w8, w0, #8, #8
000000000032b250	cmp	w0, #0x100
000000000032b254	csinv	w23, w8, wzr, ge
000000000032b258	mov	x8, x20
000000000032b25c	ldr	x10, [x8, #0xf8]!
000000000032b260	cbz	x10, 0x32b298
000000000032b264	mov	x9, x8
000000000032b268	ldr	w11, [x10, #0x20]
000000000032b26c	add	x12, x10, #0x8
000000000032b270	cmp	w11, w23
000000000032b274	csel	x11, x12, x10, lt
000000000032b278	csel	x9, x9, x10, lt
000000000032b27c	ldr	x10, [x11]
000000000032b280	cbnz	x10, 0x32b268
000000000032b284	cmp	x9, x8
000000000032b288	b.eq	0x32b298
000000000032b28c	ldr	w8, [x9, #0x20]
000000000032b290	cmp	w8, w23
000000000032b294	b.le	0x32b2d8
000000000032b298	ldr	x8, [x20]
000000000032b29c	ldr	x9, [x8, #0x1d0]
000000000032b2a0	add	x8, sp, #0x30
000000000032b2a4	mov	x0, x20
000000000032b2a8	blr	x9
000000000032b2ac	ldr	x8, [x19]
000000000032b2b0	ldr	x8, [x8, #0x60]
000000000032b2b4	add	x1, sp, #0x30
000000000032b2b8	mov	x0, x19
000000000032b2bc	blr	x8
000000000032b2c0	ldp	x29, x30, [sp, #0x90]
000000000032b2c4	ldp	x20, x19, [sp, #0x80]
000000000032b2c8	ldp	x22, x21, [sp, #0x70]
000000000032b2cc	ldp	x24, x23, [sp, #0x60]
000000000032b2d0	add	sp, sp, #0xa0
000000000032b2d4	ret
000000000032b2d8	ubfx	w8, w0, #16, #8
000000000032b2dc	cmp	w0, #0x100
000000000032b2e0	csel	w8, wzr, w8, lt
000000000032b2e4	stur	w8, [x29, #-0x40]
000000000032b2e8	cbz	w8, 0x32b2c0
000000000032b2ec	str	w23, [sp]
000000000032b2f0	add	x21, x20, #0xf0
000000000032b2f4	mov	x8, sp
000000000032b2f8	str	x8, [sp, #0x30]
000000000032b2fc	adrp	x22, 847 ; 0x67a000
000000000032b300	ldr	x22, [x22, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032b304	mov	x1, sp
000000000032b308	add	x3, sp, #0x30
000000000032b30c	add	x4, sp, #0x20
000000000032b310	mov	x0, x21
000000000032b314	mov	x2, x22
000000000032b318	bl	__ZNSt3__16__treeINS_12__value_typeIiP18CReactionComponentEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000032b31c	ldr	x8, [x0, #0x28]
000000000032b320	add	x0, x8, #0x20
000000000032b324	sub	x8, x29, #0x40
000000000032b328	str	x8, [sp, #0x30]
000000000032b32c	sub	x1, x29, #0x40
000000000032b330	add	x3, sp, #0x30
000000000032b334	mov	x4, sp
000000000032b338	mov	x2, x22
000000000032b33c	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032b340	ldr	x8, [x0, #0x28]
000000000032b344	ldur	q0, [x8, #0x58]
000000000032b348	ldur	q1, [x8, #0x68]
000000000032b34c	stp	q0, q1, [sp, #0x30]
000000000032b350	mov	x0, x20
000000000032b354	bl	__ZNK8CDObject8GetScaleEv
000000000032b358	add	x8, sp, #0x20
000000000032b35c	add	x1, sp, #0x30
000000000032b360	bl	__ZNK8DocScale15InternToCurRectERKN2cs12RectTemplateIdEE
000000000032b364	adrp	x0, 746 ; 0x615000
000000000032b368	add	x0, x0, #0x2ed ; literal pool for: "tolerance"
000000000032b36c	bl	__Z14GetPrefIntegerPKc
000000000032b370	dup.4s	v0, w0
000000000032b374	ldr	q1, [sp, #0x20]
000000000032b378	add.4s	v2, v1, v0
000000000032b37c	sub.4s	v0, v1, v0
000000000032b380	mov.d	v2[1], v0[1]
000000000032b384	str	q2, [sp, #0x20]
000000000032b388	mov	x0, x20
000000000032b38c	bl	__ZNK8CDObject8GetScaleEv
000000000032b390	mov	x8, sp
000000000032b394	add	x1, sp, #0x20
000000000032b398	bl	__ZNK8DocScale15CurToInternRectERKN2cs12RectTemplateIiEE
000000000032b39c	ldp	q0, q1, [sp]
000000000032b3a0	stp	q0, q1, [sp, #0x30]
000000000032b3a4	stur	w23, [x29, #-0x3c]
000000000032b3a8	sub	x8, x29, #0x3c
000000000032b3ac	str	x8, [sp]
000000000032b3b0	sub	x1, x29, #0x3c
000000000032b3b4	mov	x3, sp
000000000032b3b8	sub	x4, x29, #0x38
000000000032b3bc	mov	x0, x21
000000000032b3c0	mov	x2, x22
000000000032b3c4	bl	__ZNSt3__16__treeINS_12__value_typeIiP18CReactionComponentEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000032b3c8	ldr	x0, [x0, #0x28]
000000000032b3cc	sub	x1, x29, #0x40
000000000032b3d0	bl	__ZN18CReactionComponent9CanSelectERK12PropertyType
000000000032b3d4	ldr	x8, [x19]
000000000032b3d8	cmp	w0, #0x0
000000000032b3dc	mov	w9, #0x58
000000000032b3e0	mov	w10, #0x60
000000000032b3e4	csel	x9, x10, x9, ne
000000000032b3e8	ldr	x8, [x8, x9]
000000000032b3ec	b	0x32b2b4
```

### `CDStoichiometryGrid::SetColumnVisibility(int, bool)`

- **符号原名**：`__ZN19CDStoichiometryGrid19SetColumnVisibilityEib`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：112 行

```asm
000000000032ec34	sub	sp, sp, #0x60
000000000032ec38	stp	x24, x23, [sp, #0x20]
000000000032ec3c	stp	x22, x21, [sp, #0x30]
000000000032ec40	stp	x20, x19, [sp, #0x40]
000000000032ec44	stp	x29, x30, [sp, #0x50]
000000000032ec48	add	x29, sp, #0x50
000000000032ec4c	mov	x20, x2
000000000032ec50	mov	x22, x1
000000000032ec54	mov	x19, x0
000000000032ec58	str	w1, [sp, #0xc]
000000000032ec5c	add	x21, x0, #0xf0
000000000032ec60	add	x8, sp, #0xc
000000000032ec64	str	x8, [sp, #0x18]
000000000032ec68	adrp	x2, 844 ; 0x67a000
000000000032ec6c	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032ec70	add	x1, sp, #0xc
000000000032ec74	add	x3, sp, #0x18
000000000032ec78	add	x4, sp, #0x10
000000000032ec7c	mov	x0, x21
000000000032ec80	bl	__ZNSt3__16__treeINS_12__value_typeIiP18CReactionComponentEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000032ec84	ldr	x8, [x0, #0x28]
000000000032ec88	ldrb	w8, [x8, #0x98]
000000000032ec8c	cmp	w8, #0x0
000000000032ec90	cset	w8, ne
000000000032ec94	cmp	w8, w20
000000000032ec98	b.eq	0x32edc8
000000000032ec9c	mov	w0, #0x28
000000000032eca0	bl	0x5759bc ; symbol stub for: __Znwm
000000000032eca4	mov	x23, x0
000000000032eca8	ldr	x8, [x19, #0x70]
000000000032ecac	ldr	x1, [x8, #0x8]
000000000032ecb0	mov	w2, #0xfa
000000000032ecb4	bl	__ZN11UndoCommandC2EP11DocumentMaci
000000000032ecb8	adrp	x8, 879 ; 0x69d000
000000000032ecbc	add	x8, x8, #0x6c8
000000000032ecc0	add	x8, x8, #0x10
000000000032ecc4	str	x8, [x23]
000000000032ecc8	str	x19, [x23, #0x18]
000000000032eccc	str	w22, [x23, #0x20]
000000000032ecd0	eor	w8, w20, #0x1
000000000032ecd4	strb	w8, [x23, #0x24]
000000000032ecd8	ldr	x8, [x19]
000000000032ecdc	ldr	x8, [x8, #0x1c8]
000000000032ece0	mov	x0, x19
000000000032ece4	mov	x1, x23
000000000032ece8	mov	w2, #0x1
000000000032ecec	blr	x8
000000000032ecf0	mov	x8, x19
000000000032ecf4	ldr	x9, [x8, #0xf8]!
000000000032ecf8	cbz	x9, 0x32edc8
000000000032ecfc	mov	x10, x8
000000000032ed00	ldr	w11, [x9, #0x20]
000000000032ed04	add	x12, x9, #0x8
000000000032ed08	cmp	w11, w22
000000000032ed0c	csel	x11, x12, x9, lt
000000000032ed10	csel	x10, x10, x9, lt
000000000032ed14	ldr	x9, [x11]
000000000032ed18	cbnz	x9, 0x32ed00
000000000032ed1c	cmp	x10, x8
000000000032ed20	b.eq	0x32edc8
000000000032ed24	ldr	w8, [x10, #0x20]
000000000032ed28	cmp	w8, w22
000000000032ed2c	b.gt	0x32edc8
000000000032ed30	ldr	x8, [x19]
000000000032ed34	ldr	x8, [x8, #0x1c0]
000000000032ed38	mov	x0, x19
000000000032ed3c	blr	x8
000000000032ed40	str	w22, [sp, #0xc]
000000000032ed44	add	x8, sp, #0xc
000000000032ed48	str	x8, [sp, #0x18]
000000000032ed4c	adrp	x2, 844 ; 0x67a000
000000000032ed50	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032ed54	add	x1, sp, #0xc
000000000032ed58	add	x3, sp, #0x18
000000000032ed5c	add	x4, sp, #0x10
000000000032ed60	mov	x0, x21
000000000032ed64	bl	__ZNSt3__16__treeINS_12__value_typeIiP18CReactionComponentEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000032ed68	ldr	x8, [x0, #0x28]
000000000032ed6c	ldrb	w9, [x8, #0x98]
000000000032ed70	cmp	w9, w20
000000000032ed74	b.eq	0x32ed8c
000000000032ed78	strb	w20, [x8, #0x98]
000000000032ed7c	ldr	x0, [x8, #0x90]
000000000032ed80	ldr	x8, [x0]
000000000032ed84	ldr	x8, [x8, #0xb0]
000000000032ed88	blr	x8
000000000032ed8c	ldr	x8, [x19]
000000000032ed90	ldr	x8, [x8, #0xb0]
000000000032ed94	mov	x0, x19
000000000032ed98	blr	x8
000000000032ed9c	ldr	x8, [x19]
000000000032eda0	ldr	x8, [x8, #0x1c0]
000000000032eda4	mov	x0, x19
000000000032eda8	blr	x8
000000000032edac	ldr	x8, [x19]
000000000032edb0	ldr	x8, [x8, #0x10]
000000000032edb4	mov	x0, x19
000000000032edb8	mov	w1, #0x0
000000000032edbc	blr	x8
000000000032edc0	ldr	x0, [x19, #0x70]
000000000032edc4	bl	__ZN4Page13ModifiedLassoEv
000000000032edc8	ldp	x29, x30, [sp, #0x50]
000000000032edcc	ldp	x20, x19, [sp, #0x40]
000000000032edd0	ldp	x22, x21, [sp, #0x30]
000000000032edd4	ldp	x24, x23, [sp, #0x20]
000000000032edd8	add	sp, sp, #0x60
000000000032eddc	ret
000000000032ede0	mov	x19, x0
000000000032ede4	mov	x0, x23
000000000032ede8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000032edec	mov	x0, x19
000000000032edf0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDStoichiometryGrid::GetAreaNotOverlappingObjects()`

- **符号原名**：`__ZN19CDStoichiometryGrid28GetAreaNotOverlappingObjectsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：111 行

```asm
000000000032fbe8	stp	d11, d10, [sp, #-0x50]!
000000000032fbec	stp	d9, d8, [sp, #0x10]
000000000032fbf0	stp	x22, x21, [sp, #0x20]
000000000032fbf4	stp	x20, x19, [sp, #0x30]
000000000032fbf8	stp	x29, x30, [sp, #0x40]
000000000032fbfc	add	x29, sp, #0x40
000000000032fc00	sub	sp, sp, #0x2a0
000000000032fc04	mov	x19, x0
000000000032fc08	add	x8, sp, #0x28
000000000032fc0c	add	x21, x8, #0x238
000000000032fc10	ldr	x8, [x0]
000000000032fc14	ldr	x9, [x8, #0x1d0]
000000000032fc18	sub	x8, x29, #0x60
000000000032fc1c	blr	x9
000000000032fc20	ldp	d8, d9, [x29, #-0x50]
000000000032fc24	ldp	d11, d10, [x29, #-0x60]
000000000032fc28	ldr	x20, [x19, #0x70]
000000000032fc2c	ldr	x8, [x19]
000000000032fc30	ldr	x9, [x8, #0x1d0]
000000000032fc34	mov	x8, sp
000000000032fc38	mov	x0, x19
000000000032fc3c	blr	x9
000000000032fc40	add	x0, sp, #0x28
000000000032fc44	mov	x1, x20
000000000032fc48	mov	w2, #0x0
000000000032fc4c	bl	__ZN11CdSelectionC2EPK4Pageb
000000000032fc50	ldp	q0, q1, [sp]
000000000032fc54	stp	q0, q1, [x21]
000000000032fc58	adrp	x8, 848 ; 0x67f000
000000000032fc5c	add	x8, x8, #0x5e8
000000000032fc60	add	x9, x8, #0x10
000000000032fc64	str	x9, [sp, #0x28]
000000000032fc68	ldr	x8, [x8, #0x108]
000000000032fc6c	add	x0, sp, #0x28
000000000032fc70	blr	x8
000000000032fc74	fsub	d0, d8, d11
000000000032fc78	fsub	d1, d9, d10
000000000032fc7c	fmul	d8, d0, d1
000000000032fc80	ldr	x8, [sp, #0x80]
000000000032fc84	ldr	x8, [x8, #0x10]
000000000032fc88	cbz	x8, 0x32fd5c
000000000032fc8c	ldr	x8, [sp, #0x28]
000000000032fc90	ldr	x8, [x8, #0xf8]
000000000032fc94	add	x0, sp, #0x28
000000000032fc98	blr	x8
000000000032fc9c	ldr	x8, [sp, #0x80]
000000000032fca0	ldr	x20, [x8]
000000000032fca4	ldr	x8, [sp, #0x28]
000000000032fca8	ldr	x8, [x8, #0xf8]
000000000032fcac	add	x0, sp, #0x28
000000000032fcb0	blr	x8
000000000032fcb4	ldr	x8, [sp, #0x80]
000000000032fcb8	add	x8, x8, #0x8
000000000032fcbc	cmp	x20, x8
000000000032fcc0	b.eq	0x32fd5c
000000000032fcc4	ldr	x0, [x20, #0x20]
000000000032fcc8	cmp	x0, x19
000000000032fccc	b.eq	0x32fd2c
000000000032fcd0	ldr	x8, [x0]
000000000032fcd4	ldr	x9, [x8, #0x1d0]
000000000032fcd8	mov	x8, sp
000000000032fcdc	blr	x9
000000000032fce0	ldp	d0, d1, [x29, #-0x60]
000000000032fce4	ldp	d2, d3, [sp]
000000000032fce8	fcmp	d0, d2
000000000032fcec	fcsel	d0, d0, d2, gt
000000000032fcf0	fcmp	d1, d3
000000000032fcf4	fcsel	d1, d1, d3, gt
000000000032fcf8	ldp	d2, d3, [x29, #-0x50]
000000000032fcfc	ldp	d4, d5, [sp, #0x10]
000000000032fd00	fcmp	d2, d4
000000000032fd04	fcsel	d2, d2, d4, mi
000000000032fd08	fcmp	d2, d0
000000000032fd0c	fcsel	d2, d2, d0, gt
000000000032fd10	fcmp	d3, d5
000000000032fd14	fcsel	d3, d3, d5, mi
000000000032fd18	fcmp	d3, d1
000000000032fd1c	fcsel	d3, d3, d1, gt
000000000032fd20	fsub	d0, d2, d0
000000000032fd24	fsub	d1, d3, d1
000000000032fd28	fmsub	d8, d0, d1, d8
000000000032fd2c	ldr	x8, [x20, #0x8]
000000000032fd30	cbz	x8, 0x32fd44
000000000032fd34	mov	x20, x8
000000000032fd38	ldr	x8, [x8]
000000000032fd3c	cbnz	x8, 0x32fd34
000000000032fd40	b	0x32fca4
000000000032fd44	mov	x8, x20
000000000032fd48	ldr	x20, [x20, #0x10]
000000000032fd4c	ldr	x9, [x20]
000000000032fd50	cmp	x9, x8
000000000032fd54	b.ne	0x32fd44
000000000032fd58	b	0x32fca4
000000000032fd5c	add	x0, sp, #0x28
000000000032fd60	bl	__ZN11CdSelectionD2Ev
000000000032fd64	fmov	d0, d8
000000000032fd68	add	sp, sp, #0x2a0
000000000032fd6c	ldp	x29, x30, [sp, #0x40]
000000000032fd70	ldp	x20, x19, [sp, #0x30]
000000000032fd74	ldp	x22, x21, [sp, #0x20]
000000000032fd78	ldp	d9, d8, [sp, #0x10]
000000000032fd7c	ldp	d11, d10, [sp], #0x50
000000000032fd80	ret
000000000032fd84	b	0x32fd90
000000000032fd88	b	0x32fd90
000000000032fd8c	b	0x32fd90
000000000032fd90	mov	x19, x0
000000000032fd94	add	x0, sp, #0x28
000000000032fd98	bl	__ZN11CdSelectionD2Ev
000000000032fd9c	mov	x0, x19
000000000032fda0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDStoichiometryGrid::DrawLassoOverlay(CwPortBase&) const`

- **符号原名**：`__ZNK19CDStoichiometryGrid16DrawLassoOverlayER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：105 行

```asm
000000000032b3f0	sub	sp, sp, #0xd0
000000000032b3f4	stp	x26, x25, [sp, #0x80]
000000000032b3f8	stp	x24, x23, [sp, #0x90]
000000000032b3fc	stp	x22, x21, [sp, #0xa0]
000000000032b400	stp	x20, x19, [sp, #0xb0]
000000000032b404	stp	x29, x30, [sp, #0xc0]
000000000032b408	add	x29, sp, #0xc0
000000000032b40c	mov	x2, x1
000000000032b410	mov	x19, x0
000000000032b414	ldr	x1, [x0, #0x70]
000000000032b418	add	x0, sp, #0x8
000000000032b41c	bl	__ZN16LassoHighlighterC1EP4PageP10CwPortBase
000000000032b420	ldr	x8, [x19]
000000000032b424	ldr	x8, [x8, #0xd0]
000000000032b428	mov	x0, x19
000000000032b42c	blr	x8
000000000032b430	ldr	x8, [x0, #0x10]
000000000032b434	cbz	x8, 0x32b54c
000000000032b438	ldr	x24, [x19, #0x8]
000000000032b43c	add	x21, x19, #0x10
000000000032b440	cmp	x24, x21
000000000032b444	b.eq	0x32b558
000000000032b448	add	x22, x19, #0xf8
000000000032b44c	add	x19, x19, #0xf0
000000000032b450	sub	x23, x29, #0x58
000000000032b454	adrp	x20, 847 ; 0x67a000
000000000032b458	ldr	x20, [x20, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032b45c	add	x25, sp, #0x4
000000000032b460	ldr	w9, [x24, #0x1c]
000000000032b464	ubfx	w8, w9, #8, #8
000000000032b468	cmp	w9, #0x100
000000000032b46c	csinv	w8, w8, wzr, ge
000000000032b470	ldr	x11, [x22]
000000000032b474	cbz	x11, 0x32b510
000000000032b478	mov	x10, x22
000000000032b47c	ldr	w12, [x11, #0x20]
000000000032b480	add	x13, x11, #0x8
000000000032b484	cmp	w12, w8
000000000032b488	csel	x12, x13, x11, lt
000000000032b48c	csel	x10, x10, x11, lt
000000000032b490	ldr	x11, [x12]
000000000032b494	cbnz	x11, 0x32b47c
000000000032b498	cmp	x10, x22
000000000032b49c	b.eq	0x32b510
000000000032b4a0	ldr	w10, [x10, #0x20]
000000000032b4a4	cmp	w10, w8
000000000032b4a8	b.gt	0x32b510
000000000032b4ac	ubfx	w10, w9, #16, #8
000000000032b4b0	cmp	w9, #0x100
000000000032b4b4	csel	w9, wzr, w10, lt
000000000032b4b8	str	w9, [sp, #0x4]
000000000032b4bc	cbz	w9, 0x32b510
000000000032b4c0	stur	w8, [x29, #-0x58]
000000000032b4c4	stur	x23, [x29, #-0x48]
000000000032b4c8	sub	x1, x29, #0x58
000000000032b4cc	sub	x3, x29, #0x48
000000000032b4d0	sub	x4, x29, #0x50
000000000032b4d4	mov	x0, x19
000000000032b4d8	mov	x2, x20
000000000032b4dc	bl	__ZNSt3__16__treeINS_12__value_typeIiP18CReactionComponentEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000032b4e0	ldr	x8, [x0, #0x28]
000000000032b4e4	add	x0, x8, #0x20
000000000032b4e8	stur	x25, [x29, #-0x48]
000000000032b4ec	add	x1, sp, #0x4
000000000032b4f0	sub	x3, x29, #0x48
000000000032b4f4	sub	x4, x29, #0x58
000000000032b4f8	mov	x2, x20
000000000032b4fc	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032b500	ldr	x8, [x0, #0x28]
000000000032b504	add	x1, x8, #0x58
000000000032b508	add	x0, sp, #0x8
000000000032b50c	bl	__ZNK17HitBoxHighlighter4FillERKN2cs12RectTemplateIdEE
000000000032b510	ldr	x9, [x24, #0x8]
000000000032b514	cbz	x9, 0x32b528
000000000032b518	mov	x8, x9
000000000032b51c	ldr	x9, [x9]
000000000032b520	cbnz	x9, 0x32b518
000000000032b524	b	0x32b53c
000000000032b528	ldr	x8, [x24, #0x10]
000000000032b52c	ldr	x9, [x8]
000000000032b530	cmp	x9, x24
000000000032b534	mov	x24, x8
000000000032b538	b.ne	0x32b528
000000000032b53c	mov	x24, x8
000000000032b540	cmp	x8, x21
000000000032b544	b.ne	0x32b460
000000000032b548	b	0x32b558
000000000032b54c	add	x1, sp, #0x8
000000000032b550	mov	x0, x19
000000000032b554	bl	__ZNK8CDObject15HighlightObjectERK21ObjectHighlighterBase
000000000032b558	add	x0, sp, #0x8
000000000032b55c	bl	__ZN16LassoHighlighterD1Ev
000000000032b560	ldp	x29, x30, [sp, #0xc0]
000000000032b564	ldp	x20, x19, [sp, #0xb0]
000000000032b568	ldp	x22, x21, [sp, #0xa0]
000000000032b56c	ldp	x24, x23, [sp, #0x90]
000000000032b570	ldp	x26, x25, [sp, #0x80]
000000000032b574	add	sp, sp, #0xd0
000000000032b578	ret
000000000032b57c	b	0x32b580
000000000032b580	mov	x19, x0
000000000032b584	add	x0, sp, #0x8
000000000032b588	bl	__ZN16LassoHighlighterD1Ev
000000000032b58c	mov	x0, x19
000000000032b590	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDStoichiometryGrid::CreateLabel(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN19CDStoichiometryGrid11CreateLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：101 行

```asm
000000000032c1f4	sub	sp, sp, #0x80
000000000032c1f8	stp	x24, x23, [sp, #0x40]
000000000032c1fc	stp	x22, x21, [sp, #0x50]
000000000032c200	stp	x20, x19, [sp, #0x60]
000000000032c204	stp	x29, x30, [sp, #0x70]
000000000032c208	add	x29, sp, #0x70
000000000032c20c	mov	x21, x1
000000000032c210	mov	x20, x0
000000000032c214	mov	w0, #0x210
000000000032c218	bl	0x5759bc ; symbol stub for: __Znwm
000000000032c21c	mov	x19, x0
000000000032c220	ldr	x1, [x20, #0x70]
000000000032c224	bl	__ZN6CDTextC1EP4Page
000000000032c228	add	x1, x20, #0x98
000000000032c22c	mov	x0, x19
000000000032c230	bl	__ZN8CDObject15SetDrawSettingsERKNSt3__13mapI10CDXDatumID9CDVariantNS0_4lessIS2_EENS0_9allocatorINS0_4pairIKS2_S3_EEEEEE
000000000032c234	str	wzr, [sp, #0x18]
000000000032c238	str	xzr, [sp, #0x20]
000000000032c23c	strb	wzr, [sp, #0x28]
000000000032c240	add	x8, sp, #0x18
000000000032c244	add	x22, x8, #0x14
000000000032c248	mov	x0, x22
000000000032c24c	mov	w1, #0x3
000000000032c250	bl	__ZN7CDColorC1E11ColorMethod
000000000032c254	strh	wzr, [sp, #0x18]
000000000032c258	ldr	x0, [x20, #0x70]
000000000032c25c	mov	w1, #0x81b
000000000032c260	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
000000000032c264	bl	__ZNK9CDVariant5AsIntEv
000000000032c268	strh	w0, [sp, #0x1a]
000000000032c26c	mov	w8, #0x2
000000000032c270	strb	w8, [sp, #0x28]
000000000032c274	ldr	x0, [x20, #0x70]
000000000032c278	mov	w1, #0x81d
000000000032c27c	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
000000000032c280	bl	__ZNK9CDVariant8AsDoubleEv
000000000032c284	str	d0, [sp, #0x20]
000000000032c288	ldr	x23, [x19, #0x108]
000000000032c28c	str	x23, [x19, #0x110]
000000000032c290	ldr	x8, [x19, #0x118]
000000000032c294	cmp	x23, x8
000000000032c298	b.eq	0x32c2c4
000000000032c29c	ldur	q0, [sp, #0x18]
000000000032c2a0	ldrb	w8, [sp, #0x28]
000000000032c2a4	strb	w8, [x23, #0x10]
000000000032c2a8	str	q0, [x23]
000000000032c2ac	add	x0, x23, #0x14
000000000032c2b0	mov	x1, x22
000000000032c2b4	bl	__ZN7CDColorC1ERKS_
000000000032c2b8	add	x8, x23, #0x28
000000000032c2bc	str	x8, [x19, #0x110]
000000000032c2c0	b	0x32c2d0
000000000032c2c4	add	x0, x19, #0x108
000000000032c2c8	add	x1, sp, #0x18
000000000032c2cc	bl	__ZNSt3__16vectorI19CaptionStyleElementNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
000000000032c2d0	ldr	x8, [x19]
000000000032c2d4	ldr	x8, [x8, #0x480]
000000000032c2d8	mov	x0, x19
000000000032c2dc	mov	x1, x21
000000000032c2e0	mov	w2, #0x0
000000000032c2e4	blr	x8
000000000032c2e8	ldr	x8, [x20]
000000000032c2ec	ldr	x9, [x8, #0x308]
000000000032c2f0	add	x8, sp, #0x8
000000000032c2f4	mov	x0, x20
000000000032c2f8	blr	x9
000000000032c2fc	ldr	x8, [x19]
000000000032c300	ldr	x8, [x8, #0x318]
000000000032c304	add	x1, sp, #0x8
000000000032c308	mov	x0, x19
000000000032c30c	blr	x8
000000000032c310	strb	wzr, [sp, #0x8]
000000000032c314	ldr	x8, [x19]
000000000032c318	ldr	x8, [x8, #0x498]
000000000032c31c	add	x1, sp, #0x8
000000000032c320	mov	x0, x19
000000000032c324	blr	x8
000000000032c328	mov	x0, x19
000000000032c32c	ldp	x29, x30, [sp, #0x70]
000000000032c330	ldp	x20, x19, [sp, #0x60]
000000000032c334	ldp	x22, x21, [sp, #0x50]
000000000032c338	ldp	x24, x23, [sp, #0x40]
000000000032c33c	add	sp, sp, #0x80
000000000032c340	ret
000000000032c344	mov	x20, x0
000000000032c348	str	x23, [x19, #0x110]
000000000032c34c	b	0x32c370
000000000032c350	b	0x32c36c
000000000032c354	b	0x32c36c
000000000032c358	mov	x20, x0
000000000032c35c	mov	x0, x19
000000000032c360	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000032c364	b	0x32c380
000000000032c368	b	0x32c36c
000000000032c36c	mov	x20, x0
000000000032c370	ldr	x8, [x19]
000000000032c374	ldr	x8, [x8, #0x8]
000000000032c378	mov	x0, x19
000000000032c37c	blr	x8
000000000032c380	mov	x0, x20
000000000032c384	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDStoichiometryGrid::IsValidStructure(CDObject const*)`

- **符号原名**：`__ZN19CDStoichiometryGrid16IsValidStructureEPK8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：101 行

```asm
000000000032d3ec	stp	x28, x27, [sp, #-0x30]!
000000000032d3f0	stp	x20, x19, [sp, #0x10]
000000000032d3f4	stp	x29, x30, [sp, #0x20]
000000000032d3f8	add	x29, sp, #0x20
000000000032d3fc	sub	sp, sp, #0x270
000000000032d400	mov	x19, x0
000000000032d404	sub	x8, x29, #0x38
000000000032d408	stp	xzr, xzr, [x29, #-0x30]
000000000032d40c	add	x8, x8, #0x8
000000000032d410	stur	x8, [x29, #-0x38]
000000000032d414	cbz	x1, 0x32d46c
000000000032d418	adrp	x8, 870 ; 0x693000
000000000032d41c	add	x8, x8, #0x818
000000000032d420	adrp	x2, 886 ; 0x6a3000
000000000032d424	add	x2, x2, #0xc78
000000000032d428	mov	x0, x1
000000000032d42c	mov	x1, x8
000000000032d430	mov	x3, #0x0
000000000032d434	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000032d438	cbz	x0, 0x32d46c
000000000032d43c	ldr	x1, [x19, #0x70]
000000000032d440	cbz	x1, 0x32d46c
000000000032d444	mov	x20, sp
000000000032d448	mov	x8, sp
000000000032d44c	bl	__ZN12_GLOBAL__N_133GetFragmentWithBracketsAndChargesERK16CDGroupLikeThingR4Page
000000000032d450	ldr	x1, [sp]
000000000032d454	add	x2, x20, #0x8
000000000032d458	sub	x0, x29, #0x38
000000000032d45c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
000000000032d460	ldr	x1, [sp, #0x8]
000000000032d464	mov	x0, sp
000000000032d468	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000032d46c	ldr	x1, [x19, #0x70]
000000000032d470	mov	x0, sp
000000000032d474	sub	x2, x29, #0x38
000000000032d478	mov	w3, #0x0
000000000032d47c	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
000000000032d480	mov	w0, #0x1c0
000000000032d484	bl	0x5759bc ; symbol stub for: __Znwm
000000000032d488	mov	x19, x0
000000000032d48c	mov	x1, sp
000000000032d490	mov	w2, #0x1
000000000032d494	mov	w3, #0x1
000000000032d498	mov	w4, #0x0
000000000032d49c	mov	w5, #0x0
000000000032d4a0	bl	__ZN16MoleculeAnalyzerC1ERK11CdSelection15PermitQueryFlag17ParseCaptionsFlag18ParseReactionsFlag27ConsiderExternalObjectsFlag
000000000032d4a4	mov	x0, x19
000000000032d4a8	bl	0x575050 ; symbol stub for: __ZNK2cs19csFormulaProperties11GetNumAtomsEv
000000000032d4ac	fcmp	d0, #0.0
000000000032d4b0	cset	w20, gt
000000000032d4b4	ldr	x8, [x19]
000000000032d4b8	ldr	x8, [x8, #0x8]
000000000032d4bc	mov	x0, x19
000000000032d4c0	blr	x8
000000000032d4c4	adrp	x8, 850 ; 0x67f000
000000000032d4c8	add	x8, x8, #0x120
000000000032d4cc	add	x8, x8, #0x10
000000000032d4d0	str	x8, [sp]
000000000032d4d4	mov	x8, sp
000000000032d4d8	add	x0, x8, #0x238
000000000032d4dc	ldr	x1, [sp, #0x240]
000000000032d4e0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000032d4e4	mov	x0, sp
000000000032d4e8	bl	__ZN11CdSelectionD2Ev
000000000032d4ec	ldur	x1, [x29, #-0x30]
000000000032d4f0	sub	x0, x29, #0x38
000000000032d4f4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000032d4f8	mov	x0, x20
000000000032d4fc	add	sp, sp, #0x270
000000000032d500	ldp	x29, x30, [sp, #0x20]
000000000032d504	ldp	x20, x19, [sp, #0x10]
000000000032d508	ldp	x28, x27, [sp], #0x30
000000000032d50c	ret
000000000032d510	mov	x19, x0
000000000032d514	ldr	x1, [sp, #0x8]
000000000032d518	mov	x0, sp
000000000032d51c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000032d520	b	0x32d56c
000000000032d524	b	0x32d568
000000000032d528	mov	x8, x19
000000000032d52c	mov	x19, x0
000000000032d530	ldr	x9, [x8]
000000000032d534	ldr	x9, [x9, #0x8]
000000000032d538	mov	x0, x8
000000000032d53c	blr	x9
000000000032d540	b	0x32d55c
000000000032d544	mov	x8, x19
000000000032d548	mov	x19, x0
000000000032d54c	mov	x0, x8
000000000032d550	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000032d554	b	0x32d55c
000000000032d558	mov	x19, x0
000000000032d55c	mov	x0, sp
000000000032d560	bl	__ZN14CdSetSelectionD1Ev
000000000032d564	b	0x32d56c
000000000032d568	mov	x19, x0
000000000032d56c	ldur	x1, [x29, #-0x30]
000000000032d570	sub	x0, x29, #0x38
000000000032d574	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000032d578	mov	x0, x19
000000000032d57c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDStoichiometryGrid::GetSelectionLogicalBounds() const`

- **符号原名**：`__ZNK19CDStoichiometryGrid25GetSelectionLogicalBoundsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：97 行

```asm
000000000032b880	sub	sp, sp, #0xa0
000000000032b884	stp	x26, x25, [sp, #0x50]
000000000032b888	stp	x24, x23, [sp, #0x60]
000000000032b88c	stp	x22, x21, [sp, #0x70]
000000000032b890	stp	x20, x19, [sp, #0x80]
000000000032b894	stp	x29, x30, [sp, #0x90]
000000000032b898	add	x29, sp, #0x90
000000000032b89c	mov	x20, x0
000000000032b8a0	mov	x19, x8
000000000032b8a4	ldr	x8, [x0]
000000000032b8a8	ldr	x9, [x8, #0x1d0]
000000000032b8ac	mov	x8, x19
000000000032b8b0	blr	x9
000000000032b8b4	ldr	x8, [x20]
000000000032b8b8	ldr	x8, [x8, #0xd0]
000000000032b8bc	mov	x0, x20
000000000032b8c0	blr	x8
000000000032b8c4	ldr	x8, [x0, #0x10]
000000000032b8c8	cbz	x8, 0x32b9e8
000000000032b8cc	ldr	x25, [x20, #0x8]
000000000032b8d0	add	x22, x20, #0x10
000000000032b8d4	cmp	x25, x22
000000000032b8d8	b.eq	0x32b9e8
000000000032b8dc	mov	w26, #0x0
000000000032b8e0	add	x23, x20, #0xf8
000000000032b8e4	add	x20, x20, #0xf0
000000000032b8e8	mov	x24, sp
000000000032b8ec	adrp	x21, 847 ; 0x67a000
000000000032b8f0	ldr	x21, [x21, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032b8f4	ldr	w9, [x25, #0x1c]
000000000032b8f8	ubfx	w8, w9, #8, #8
000000000032b8fc	cmp	w9, #0x100
000000000032b900	csinv	w8, w8, wzr, ge
000000000032b904	ldr	x11, [x23]
000000000032b908	cbz	x11, 0x32b9b0
000000000032b90c	mov	x10, x23
000000000032b910	ldr	w12, [x11, #0x20]
000000000032b914	add	x13, x11, #0x8
000000000032b918	cmp	w12, w8
000000000032b91c	csel	x12, x13, x11, lt
000000000032b920	csel	x10, x10, x11, lt
000000000032b924	ldr	x11, [x12]
000000000032b928	cbnz	x11, 0x32b910
000000000032b92c	cmp	x10, x23
000000000032b930	b.eq	0x32b9b0
000000000032b934	ldr	w10, [x10, #0x20]
000000000032b938	cmp	w10, w8
000000000032b93c	b.gt	0x32b9b0
000000000032b940	ubfx	w10, w9, #16, #8
000000000032b944	cmp	w9, #0x100
000000000032b948	csel	w9, wzr, w10, lt
000000000032b94c	str	w9, [sp, #0x44]
000000000032b950	cbz	w9, 0x32b9b0
000000000032b954	str	w8, [sp]
000000000032b958	str	x24, [sp, #0x20]
000000000032b95c	mov	x1, sp
000000000032b960	add	x3, sp, #0x20
000000000032b964	add	x4, sp, #0x48
000000000032b968	mov	x0, x20
000000000032b96c	mov	x2, x21
000000000032b970	bl	__ZNSt3__16__treeINS_12__value_typeIiP18CReactionComponentEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000032b974	ldr	x0, [x0, #0x28]
000000000032b978	add	x8, sp, #0x20
000000000032b97c	add	x1, sp, #0x44
000000000032b980	bl	__ZN18CReactionComponent21GetSubSelectionBoundsERK12PropertyType
000000000032b984	tbz	w26, #0x0, 0x32b99c
000000000032b988	mov	x8, sp
000000000032b98c	add	x1, sp, #0x20
000000000032b990	mov	x0, x19
000000000032b994	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
000000000032b998	b	0x32b9a4
000000000032b99c	ldp	q0, q1, [sp, #0x20]
000000000032b9a0	stp	q0, q1, [sp]
000000000032b9a4	ldp	q0, q1, [sp]
000000000032b9a8	stp	q0, q1, [x19]
000000000032b9ac	mov	w26, #0x1
000000000032b9b0	ldr	x9, [x25, #0x8]
000000000032b9b4	cbz	x9, 0x32b9c8
000000000032b9b8	mov	x8, x9
000000000032b9bc	ldr	x9, [x9]
000000000032b9c0	cbnz	x9, 0x32b9b8
000000000032b9c4	b	0x32b9dc
000000000032b9c8	ldr	x8, [x25, #0x10]
000000000032b9cc	ldr	x9, [x8]
000000000032b9d0	cmp	x9, x25
000000000032b9d4	mov	x25, x8
000000000032b9d8	b.ne	0x32b9c8
000000000032b9dc	mov	x25, x8
000000000032b9e0	cmp	x8, x22
000000000032b9e4	b.ne	0x32b8f4
000000000032b9e8	ldp	x29, x30, [sp, #0x90]
000000000032b9ec	ldp	x20, x19, [sp, #0x80]
000000000032b9f0	ldp	x22, x21, [sp, #0x70]
000000000032b9f4	ldp	x24, x23, [sp, #0x60]
000000000032b9f8	ldp	x26, x25, [sp, #0x50]
000000000032b9fc	add	sp, sp, #0xa0
000000000032ba00	ret
```

### `CDStoichiometryGrid::AddReactant(CDObject*, int, bool)`

- **符号原名**：`__ZN19CDStoichiometryGrid11AddReactantEP8CDObjectib`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：95 行

```asm
000000000032d580	sub	sp, sp, #0x50
000000000032d584	stp	x24, x23, [sp, #0x10]
000000000032d588	stp	x22, x21, [sp, #0x20]
000000000032d58c	stp	x20, x19, [sp, #0x30]
000000000032d590	stp	x29, x30, [sp, #0x40]
000000000032d594	add	x29, sp, #0x40
000000000032d598	mov	x23, x3
000000000032d59c	mov	x21, x2
000000000032d5a0	mov	x22, x1
000000000032d5a4	mov	x20, x0
000000000032d5a8	mov	w0, #0xa0
000000000032d5ac	bl	0x5759bc ; symbol stub for: __Znwm
000000000032d5b0	mov	x19, x0
000000000032d5b4	cbz	w23, 0x32d5cc
000000000032d5b8	mov	x0, x19
000000000032d5bc	mov	x1, x20
000000000032d5c0	mov	x2, x21
000000000032d5c4	bl	__ZN9CReactantC2EPK19CDStoichiometryGridi
000000000032d5c8	b	0x32d5e0
000000000032d5cc	mov	x0, x19
000000000032d5d0	mov	x1, x20
000000000032d5d4	mov	x2, x22
000000000032d5d8	mov	x3, x21
000000000032d5dc	bl	__ZN9CReactantC2EPK19CDStoichiometryGridPK8CDObjecti
000000000032d5e0	add	x0, x20, #0xf0
000000000032d5e4	ldr	w8, [x19, #0x70]
000000000032d5e8	stp	x8, x19, [sp]
000000000032d5ec	mov	x1, sp
000000000032d5f0	mov	x2, sp
000000000032d5f4	bl	__ZNSt3__16__treeINS_12__value_typeIiP18CReactionComponentEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJNS_4pairIiS3_EEEEENSD_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000032d5f8	ldp	x10, x8, [x20, #0x110]
000000000032d5fc	cmp	x10, x8
000000000032d600	b.hs	0x32d610
000000000032d604	str	x19, [x10], #0x8
000000000032d608	str	x10, [x20, #0x110]
000000000032d60c	b	0x32d6a0
000000000032d610	add	x21, x20, #0x108
000000000032d614	ldr	x9, [x21]
000000000032d618	sub	x10, x10, x9
000000000032d61c	asr	x22, x10, #3
000000000032d620	add	x10, x22, #0x1
000000000032d624	lsr	x11, x10, #61
000000000032d628	cbnz	x11, 0x32d6bc
000000000032d62c	mov	x11, #0x7ffffffffffffff8
000000000032d630	sub	x8, x8, x9
000000000032d634	asr	x9, x8, #2
000000000032d638	cmp	x9, x10
000000000032d63c	csel	x9, x9, x10, hi
000000000032d640	cmp	x8, x11
000000000032d644	mov	x8, #0x1fffffffffffffff
000000000032d648	csel	x1, x9, x8, lo
000000000032d64c	cbz	x1, 0x32d65c
000000000032d650	add	x0, x20, #0x118
000000000032d654	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP9CReactantEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000032d658	b	0x32d660
000000000032d65c	mov	x0, #0x0
000000000032d660	add	x9, x0, x22, lsl #3
000000000032d664	add	x8, x0, x1, lsl #3
000000000032d668	mov	x10, x9
000000000032d66c	str	x19, [x10], #0x8
000000000032d670	ldp	x11, x0, [x20, #0x108]
000000000032d674	cmp	x0, x11
000000000032d678	b.eq	0x32d690
000000000032d67c	ldr	x12, [x0, #-0x8]!
000000000032d680	str	x12, [x9, #-0x8]!
000000000032d684	cmp	x0, x11
000000000032d688	b.ne	0x32d67c
000000000032d68c	ldr	x0, [x21]
000000000032d690	stp	x9, x10, [x20, #0x108]
000000000032d694	str	x8, [x20, #0x118]
000000000032d698	cbz	x0, 0x32d6a0
000000000032d69c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000032d6a0	mov	x0, x19
000000000032d6a4	ldp	x29, x30, [sp, #0x40]
000000000032d6a8	ldp	x20, x19, [sp, #0x30]
000000000032d6ac	ldp	x22, x21, [sp, #0x20]
000000000032d6b0	ldp	x24, x23, [sp, #0x10]
000000000032d6b4	add	sp, sp, #0x50
000000000032d6b8	ret
000000000032d6bc	mov	x0, x21
000000000032d6c0	bl	__ZNKSt3__16vectorIP9CReactantNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
000000000032d6c4	brk	#0x1
000000000032d6c8	b	0x32d6cc
000000000032d6cc	mov	x20, x0
000000000032d6d0	mov	x0, x19
000000000032d6d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000032d6d8	b	0x32d6f4
000000000032d6dc	b	0x32d6e0
000000000032d6e0	mov	x20, x0
000000000032d6e4	ldr	x8, [x19]
000000000032d6e8	ldr	x8, [x8, #0x8]
000000000032d6ec	mov	x0, x19
000000000032d6f0	blr	x8
000000000032d6f4	mov	x0, x20
000000000032d6f8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDStoichiometryGrid::AddProduct(CDObject*, int, bool)`

- **符号原名**：`__ZN19CDStoichiometryGrid10AddProductEP8CDObjectib`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：95 行

```asm
000000000032d6fc	sub	sp, sp, #0x50
000000000032d700	stp	x24, x23, [sp, #0x10]
000000000032d704	stp	x22, x21, [sp, #0x20]
000000000032d708	stp	x20, x19, [sp, #0x30]
000000000032d70c	stp	x29, x30, [sp, #0x40]
000000000032d710	add	x29, sp, #0x40
000000000032d714	mov	x23, x3
000000000032d718	mov	x21, x2
000000000032d71c	mov	x22, x1
000000000032d720	mov	x20, x0
000000000032d724	mov	w0, #0xa0
000000000032d728	bl	0x5759bc ; symbol stub for: __Znwm
000000000032d72c	mov	x19, x0
000000000032d730	cbz	w23, 0x32d748
000000000032d734	mov	x0, x19
000000000032d738	mov	x1, x20
000000000032d73c	mov	x2, x21
000000000032d740	bl	__ZN8CProductC2EPK19CDStoichiometryGridi
000000000032d744	b	0x32d75c
000000000032d748	mov	x0, x19
000000000032d74c	mov	x1, x20
000000000032d750	mov	x2, x22
000000000032d754	mov	x3, x21
000000000032d758	bl	__ZN8CProductC2EPK19CDStoichiometryGridPK8CDObjecti
000000000032d75c	add	x0, x20, #0xf0
000000000032d760	ldr	w8, [x19, #0x70]
000000000032d764	stp	x8, x19, [sp]
000000000032d768	mov	x1, sp
000000000032d76c	mov	x2, sp
000000000032d770	bl	__ZNSt3__16__treeINS_12__value_typeIiP18CReactionComponentEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJNS_4pairIiS3_EEEEENSD_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000032d774	ldp	x10, x8, [x20, #0x128]
000000000032d778	cmp	x10, x8
000000000032d77c	b.hs	0x32d78c
000000000032d780	str	x19, [x10], #0x8
000000000032d784	str	x10, [x20, #0x128]
000000000032d788	b	0x32d81c
000000000032d78c	add	x21, x20, #0x120
000000000032d790	ldr	x9, [x21]
000000000032d794	sub	x10, x10, x9
000000000032d798	asr	x22, x10, #3
000000000032d79c	add	x10, x22, #0x1
000000000032d7a0	lsr	x11, x10, #61
000000000032d7a4	cbnz	x11, 0x32d838
000000000032d7a8	mov	x11, #0x7ffffffffffffff8
000000000032d7ac	sub	x8, x8, x9
000000000032d7b0	asr	x9, x8, #2
000000000032d7b4	cmp	x9, x10
000000000032d7b8	csel	x9, x9, x10, hi
000000000032d7bc	cmp	x8, x11
000000000032d7c0	mov	x8, #0x1fffffffffffffff
000000000032d7c4	csel	x1, x9, x8, lo
000000000032d7c8	cbz	x1, 0x32d7d8
000000000032d7cc	add	x0, x20, #0x130
000000000032d7d0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP8CProductEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000032d7d4	b	0x32d7dc
000000000032d7d8	mov	x0, #0x0
000000000032d7dc	add	x9, x0, x22, lsl #3
000000000032d7e0	add	x8, x0, x1, lsl #3
000000000032d7e4	mov	x10, x9
000000000032d7e8	str	x19, [x10], #0x8
000000000032d7ec	ldp	x11, x0, [x20, #0x120]
000000000032d7f0	cmp	x0, x11
000000000032d7f4	b.eq	0x32d80c
000000000032d7f8	ldr	x12, [x0, #-0x8]!
000000000032d7fc	str	x12, [x9, #-0x8]!
000000000032d800	cmp	x0, x11
000000000032d804	b.ne	0x32d7f8
000000000032d808	ldr	x0, [x21]
000000000032d80c	stp	x9, x10, [x20, #0x120]
000000000032d810	str	x8, [x20, #0x130]
000000000032d814	cbz	x0, 0x32d81c
000000000032d818	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000032d81c	mov	x0, x19
000000000032d820	ldp	x29, x30, [sp, #0x40]
000000000032d824	ldp	x20, x19, [sp, #0x30]
000000000032d828	ldp	x22, x21, [sp, #0x20]
000000000032d82c	ldp	x24, x23, [sp, #0x10]
000000000032d830	add	sp, sp, #0x50
000000000032d834	ret
000000000032d838	mov	x0, x21
000000000032d83c	bl	__ZNKSt3__16vectorIP8CProductNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
000000000032d840	brk	#0x1
000000000032d844	b	0x32d848
000000000032d848	mov	x20, x0
000000000032d84c	mov	x0, x19
000000000032d850	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000032d854	b	0x32d870
000000000032d858	b	0x32d85c
000000000032d85c	mov	x20, x0
000000000032d860	ldr	x8, [x19]
000000000032d864	ldr	x8, [x8, #0x8]
000000000032d868	mov	x0, x19
000000000032d86c	blr	x8
000000000032d870	mov	x0, x20
000000000032d874	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDStoichiometryGrid::ShiftColumnEdge(int, int)`

- **符号原名**：`__ZN19CDStoichiometryGrid15ShiftColumnEdgeEii`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：92 行

```asm
0000000000322d4c	sub	sp, sp, #0x70
0000000000322d50	stp	d9, d8, [sp, #0x20]
0000000000322d54	stp	x24, x23, [sp, #0x30]
0000000000322d58	stp	x22, x21, [sp, #0x40]
0000000000322d5c	stp	x20, x19, [sp, #0x50]
0000000000322d60	stp	x29, x30, [sp, #0x60]
0000000000322d64	add	x29, sp, #0x60
0000000000322d68	cmn	w1, #0x1
0000000000322d6c	b.eq	0x322ea0
0000000000322d70	mov	x20, x2
0000000000322d74	mov	x21, x1
0000000000322d78	mov	x19, x0
0000000000322d7c	bl	__ZNK8CDObject18GetInternToleranceEv
0000000000322d80	tbz	w21, #0x1, 0x322ea0
0000000000322d84	ubfx	w8, w21, #8, #8
0000000000322d88	cmp	w21, #0x100
0000000000322d8c	csinv	w22, w8, wzr, ge
0000000000322d90	mov	x8, x19
0000000000322d94	ldr	x9, [x8, #0xf8]!
0000000000322d98	cbz	x9, 0x322ea0
0000000000322d9c	fmov	d8, d0
0000000000322da0	ldr	x10, [x19, #0x70]
0000000000322da4	ldr	d0, [x10, #0x2a8]
0000000000322da8	ldr	d1, [x10, #0x298]
0000000000322dac	fsub	d0, d0, d1
0000000000322db0	fmov	d1, #0.50000000
0000000000322db4	fmul	d9, d0, d1
0000000000322db8	mov	x10, x8
0000000000322dbc	ldr	w11, [x9, #0x20]
0000000000322dc0	add	x12, x9, #0x8
0000000000322dc4	cmp	w11, w22
0000000000322dc8	csel	x11, x12, x9, lt
0000000000322dcc	csel	x10, x10, x9, lt
0000000000322dd0	ldr	x9, [x11]
0000000000322dd4	cbnz	x9, 0x322dbc
0000000000322dd8	cmp	x10, x8
0000000000322ddc	b.eq	0x322ea0
0000000000322de0	ldr	w8, [x10, #0x20]
0000000000322de4	cmp	w8, w22
0000000000322de8	b.gt	0x322ea0
0000000000322dec	str	w22, [sp, #0xc]
0000000000322df0	add	x21, x19, #0xf0
0000000000322df4	add	x23, sp, #0xc
0000000000322df8	str	x23, [sp, #0x18]
0000000000322dfc	adrp	x2, 856 ; 0x67a000
0000000000322e00	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000322e04	add	x1, sp, #0xc
0000000000322e08	add	x3, sp, #0x18
0000000000322e0c	add	x4, sp, #0x10
0000000000322e10	mov	x0, x21
0000000000322e14	bl	__ZNSt3__16__treeINS_12__value_typeIiP18CReactionComponentEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000322e18	ldr	x8, [x0, #0x28]
0000000000322e1c	ldr	d0, [x8, #0x50]
0000000000322e20	ldr	d1, [x8, #0x40]
0000000000322e24	fsub	d0, d0, d1
0000000000322e28	fcvtzs	w8, d0
0000000000322e2c	add	w20, w8, w20
0000000000322e30	scvtf	d0, w20
0000000000322e34	fcmp	d8, d0
0000000000322e38	fccmp	d9, d0, #0x4, mi
0000000000322e3c	b.le	0x322ea0
0000000000322e40	ldr	x8, [x19]
0000000000322e44	ldr	x8, [x8, #0x1c0]
0000000000322e48	mov	x0, x19
0000000000322e4c	blr	x8
0000000000322e50	str	w22, [sp, #0xc]
0000000000322e54	str	x23, [sp, #0x18]
0000000000322e58	adrp	x2, 856 ; 0x67a000
0000000000322e5c	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000322e60	add	x1, sp, #0xc
0000000000322e64	add	x3, sp, #0x18
0000000000322e68	add	x4, sp, #0x10
0000000000322e6c	mov	x0, x21
0000000000322e70	bl	__ZNSt3__16__treeINS_12__value_typeIiP18CReactionComponentEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000322e74	ldr	x0, [x0, #0x28]
0000000000322e78	mov	x1, x20
0000000000322e7c	bl	__ZN18CReactionComponent8SetWidthEi
0000000000322e80	ldr	x8, [x19]
0000000000322e84	ldr	x8, [x8, #0xb0]
0000000000322e88	mov	x0, x19
0000000000322e8c	blr	x8
0000000000322e90	ldr	x8, [x19]
0000000000322e94	ldr	x8, [x8, #0x1c0]
0000000000322e98	mov	x0, x19
0000000000322e9c	blr	x8
0000000000322ea0	ldp	x29, x30, [sp, #0x60]
0000000000322ea4	ldp	x20, x19, [sp, #0x50]
0000000000322ea8	ldp	x22, x21, [sp, #0x40]
0000000000322eac	ldp	x24, x23, [sp, #0x30]
0000000000322eb0	ldp	d9, d8, [sp, #0x20]
0000000000322eb4	add	sp, sp, #0x70
0000000000322eb8	ret
```

### `CDStoichiometryGrid::SetPropertyTypeVisibility(PropertyType const&, int, bool)`

- **符号原名**：`__ZN19CDStoichiometryGrid25SetPropertyTypeVisibilityERK12PropertyTypeib`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：92 行

```asm
000000000032ea60	sub	sp, sp, #0x60
000000000032ea64	stp	x24, x23, [sp, #0x20]
000000000032ea68	stp	x22, x21, [sp, #0x30]
000000000032ea6c	stp	x20, x19, [sp, #0x40]
000000000032ea70	stp	x29, x30, [sp, #0x50]
000000000032ea74	add	x29, sp, #0x50
000000000032ea78	mov	x20, x3
000000000032ea7c	mov	x22, x2
000000000032ea80	mov	x21, x1
000000000032ea84	mov	x19, x0
000000000032ea88	mov	w0, #0x30
000000000032ea8c	bl	0x5759bc ; symbol stub for: __Znwm
000000000032ea90	mov	x23, x0
000000000032ea94	ldr	w24, [x21]
000000000032ea98	ldr	x8, [x19, #0x70]
000000000032ea9c	ldr	x1, [x8, #0x8]
000000000032eaa0	mov	w2, #0xfa
000000000032eaa4	bl	__ZN11UndoCommandC2EP11DocumentMaci
000000000032eaa8	adrp	x8, 879 ; 0x69d000
000000000032eaac	add	x8, x8, #0x680
000000000032eab0	add	x8, x8, #0x10
000000000032eab4	str	x8, [x23]
000000000032eab8	str	x19, [x23, #0x18]
000000000032eabc	stp	w24, w22, [x23, #0x20]
000000000032eac0	eor	w8, w20, #0x1
000000000032eac4	strb	w8, [x23, #0x28]
000000000032eac8	mov	x24, x19
000000000032eacc	ldr	x8, [x24], #0xf0
000000000032ead0	ldr	x8, [x8, #0x1c8]
000000000032ead4	mov	x0, x19
000000000032ead8	mov	x1, x23
000000000032eadc	mov	w2, #0x1
000000000032eae0	blr	x8
000000000032eae4	str	w22, [sp, #0xc]
000000000032eae8	add	x8, sp, #0xc
000000000032eaec	str	x8, [sp, #0x18]
000000000032eaf0	adrp	x2, 844 ; 0x67a000
000000000032eaf4	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032eaf8	add	x1, sp, #0xc
000000000032eafc	add	x3, sp, #0x18
000000000032eb00	add	x4, sp, #0x10
000000000032eb04	mov	x0, x24
000000000032eb08	bl	__ZNSt3__16__treeINS_12__value_typeIiP18CReactionComponentEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000032eb0c	ldr	x0, [x0, #0x28]
000000000032eb10	ldr	x8, [x0]
000000000032eb14	ldr	x8, [x8, #0x20]
000000000032eb18	blr	x8
000000000032eb1c	cbz	w0, 0x32eb44
000000000032eb20	ldr	x22, [x19, #0x108]
000000000032eb24	ldr	x8, [x19, #0x110]
000000000032eb28	cmp	x22, x8
000000000032eb2c	b.eq	0x32eb68
000000000032eb30	ldr	x0, [x22], #0x8
000000000032eb34	mov	x1, x21
000000000032eb38	mov	x2, x20
000000000032eb3c	bl	__ZN18CReactionComponent25SetPropertyTypeVisibilityERK12PropertyTypeb
000000000032eb40	b	0x32eb24
000000000032eb44	ldr	x22, [x19, #0x120]
000000000032eb48	ldr	x8, [x19, #0x128]
000000000032eb4c	cmp	x22, x8
000000000032eb50	b.eq	0x32eb68
000000000032eb54	ldr	x0, [x22], #0x8
000000000032eb58	mov	x1, x21
000000000032eb5c	mov	x2, x20
000000000032eb60	bl	__ZN18CReactionComponent25SetPropertyTypeVisibilityERK12PropertyTypeb
000000000032eb64	b	0x32eb48
000000000032eb68	ldr	x8, [x19]
000000000032eb6c	ldr	x8, [x8, #0x1c0]
000000000032eb70	mov	x0, x19
000000000032eb74	blr	x8
000000000032eb78	ldr	x8, [x19]
000000000032eb7c	ldr	x8, [x8, #0xb0]
000000000032eb80	mov	x0, x19
000000000032eb84	blr	x8
000000000032eb88	ldr	x8, [x19]
000000000032eb8c	ldr	x8, [x8, #0x10]
000000000032eb90	mov	x0, x19
000000000032eb94	mov	w1, #0x0
000000000032eb98	blr	x8
000000000032eb9c	ldr	x0, [x19, #0x70]
000000000032eba0	bl	__ZN4Page13ModifiedLassoEv
000000000032eba4	ldp	x29, x30, [sp, #0x50]
000000000032eba8	ldp	x20, x19, [sp, #0x40]
000000000032ebac	ldp	x22, x21, [sp, #0x30]
000000000032ebb0	ldp	x24, x23, [sp, #0x20]
000000000032ebb4	add	sp, sp, #0x60
000000000032ebb8	ret
000000000032ebbc	mov	x19, x0
000000000032ebc0	mov	x0, x23
000000000032ebc4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000032ebc8	mov	x0, x19
000000000032ebcc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDStoichiometryGrid::CalculateObjectBounds() const`

- **符号原名**：`__ZNK19CDStoichiometryGrid21CalculateObjectBoundsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：89 行

```asm
000000000032de04	sub	sp, sp, #0x70
000000000032de08	stp	x24, x23, [sp, #0x30]
000000000032de0c	stp	x22, x21, [sp, #0x40]
000000000032de10	stp	x20, x19, [sp, #0x50]
000000000032de14	stp	x29, x30, [sp, #0x60]
000000000032de18	add	x29, sp, #0x60
000000000032de1c	mov	x19, x0
000000000032de20	ldr	x22, [x0, #0xf0]
000000000032de24	add	x21, x0, #0xf8
000000000032de28	cmp	x22, x21
000000000032de2c	b.eq	0x32dec0
000000000032de30	mov	w23, #0x0
000000000032de34	add	x20, x19, #0x138
000000000032de38	ldr	x8, [x22, #0x28]
000000000032de3c	ldrb	w9, [x8, #0x98]
000000000032de40	cbz	w9, 0x32de88
000000000032de44	ldur	q1, [x8, #0x38]
000000000032de48	stp	q1, q1, [sp]
000000000032de4c	ldur	q0, [x8, #0x48]
000000000032de50	str	q0, [sp, #0x20]
000000000032de54	mov	x0, x19
000000000032de58	bl	__ZNK19CDStoichiometryGrid21GetMaxComponentHeightEv
000000000032de5c	ldr	q1, [sp]
000000000032de60	fadd	d0, d1, d0
000000000032de64	str	d0, [sp, #0x20]
000000000032de68	tbz	w23, #0x0, 0x32de7c
000000000032de6c	add	x1, sp, #0x10
000000000032de70	mov	x0, x20
000000000032de74	bl	__ZN2cs12RectTemplateIdE5UnionERKS1_
000000000032de78	b	0x32de84
000000000032de7c	ldp	q0, q1, [sp, #0x10]
000000000032de80	stp	q0, q1, [x20]
000000000032de84	mov	w23, #0x1
000000000032de88	ldr	x9, [x22, #0x8]
000000000032de8c	cbz	x9, 0x32dea0
000000000032de90	mov	x8, x9
000000000032de94	ldr	x9, [x9]
000000000032de98	cbnz	x9, 0x32de90
000000000032de9c	b	0x32deb4
000000000032dea0	ldr	x8, [x22, #0x10]
000000000032dea4	ldr	x9, [x8]
000000000032dea8	cmp	x9, x22
000000000032deac	mov	x22, x8
000000000032deb0	b.ne	0x32dea0
000000000032deb4	mov	x22, x8
000000000032deb8	cmp	x8, x21
000000000032debc	b.ne	0x32de38
000000000032dec0	ldr	x8, [x19]
000000000032dec4	ldr	x8, [x8, #0x50]
000000000032dec8	mov	x0, x19
000000000032decc	mov	w1, #0x81d
000000000032ded0	blr	x8
000000000032ded4	bl	__ZNK9CDVariant8AsDoubleEv
000000000032ded8	adrp	x8, 925 ; 0x6ca000
000000000032dedc	add	x8, x8, #0xb18
000000000032dee0	ldr	d1, [x8]
000000000032dee4	fdiv	d0, d0, d1
000000000032dee8	fmov	d1, #-15.00000000
000000000032deec	fmul	d0, d0, d1
000000000032def0	fadd	d0, d0, d0
000000000032def4	ldr	d1, [x19, #0x138]
000000000032def8	fadd	d0, d1, d0
000000000032defc	str	d0, [x19, #0x138]
000000000032df00	ldr	x0, [x19, #0x160]
000000000032df04	ldr	x8, [x0]
000000000032df08	ldr	x9, [x8, #0x1d0]
000000000032df0c	add	x8, sp, #0x10
000000000032df10	blr	x9
000000000032df14	ldr	d0, [x19, #0x150]
000000000032df18	ldr	d1, [sp, #0x28]
000000000032df1c	fcmp	d0, d1
000000000032df20	fcsel	d0, d1, d0, mi
000000000032df24	str	d0, [x19, #0x150]
000000000032df28	ldr	x0, [x19, #0x168]
000000000032df2c	ldr	x8, [x0]
000000000032df30	ldr	x9, [x8, #0x1d0]
000000000032df34	add	x8, sp, #0x10
000000000032df38	blr	x9
000000000032df3c	ldr	d0, [x19, #0x150]
000000000032df40	ldr	d1, [sp, #0x28]
000000000032df44	fcmp	d0, d1
000000000032df48	fcsel	d0, d1, d0, mi
000000000032df4c	str	d0, [x19, #0x150]
000000000032df50	ldp	x29, x30, [sp, #0x60]
000000000032df54	ldp	x20, x19, [sp, #0x50]
000000000032df58	ldp	x22, x21, [sp, #0x40]
000000000032df5c	ldp	x24, x23, [sp, #0x30]
000000000032df60	add	sp, sp, #0x70
000000000032df64	ret
```

### `CDStoichiometryGrid::Init()`

- **符号原名**：`__ZN19CDStoichiometryGrid4InitEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：86 行

```asm
000000000032a960	sub	sp, sp, #0x70
000000000032a964	stp	d9, d8, [sp, #0x40]
000000000032a968	stp	x20, x19, [sp, #0x50]
000000000032a96c	stp	x29, x30, [sp, #0x60]
000000000032a970	add	x29, sp, #0x60
000000000032a974	mov	x19, x0
000000000032a978	bl	__ZN19CDStoichiometryGrid32ParseReactionAndCreateComponentsEv
000000000032a97c	adrp	x1, 770 ; 0x62c000
000000000032a980	add	x1, x1, #0xdc6 ; literal pool for: "R e a c t a n t s"
000000000032a984	add	x0, sp, #0x20
000000000032a988	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000032a98c	add	x1, sp, #0x20
000000000032a990	mov	x0, x19
000000000032a994	bl	__ZN19CDStoichiometryGrid11CreateLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000032a998	str	x0, [x19, #0x160]
000000000032a99c	ldrsb	w8, [sp, #0x37]
000000000032a9a0	tbz	w8, #0x1f, 0x32a9ac
000000000032a9a4	ldr	x0, [sp, #0x20]
000000000032a9a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000032a9ac	adrp	x1, 770 ; 0x62c000
000000000032a9b0	add	x1, x1, #0xdd8 ; literal pool for: "P r o d u c t s"
000000000032a9b4	add	x0, sp, #0x20
000000000032a9b8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000032a9bc	add	x1, sp, #0x20
000000000032a9c0	mov	x0, x19
000000000032a9c4	bl	__ZN19CDStoichiometryGrid11CreateLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000032a9c8	str	x0, [x19, #0x168]
000000000032a9cc	ldrsb	w8, [sp, #0x37]
000000000032a9d0	tbz	w8, #0x1f, 0x32a9dc
000000000032a9d4	ldr	x0, [sp, #0x20]
000000000032a9d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000032a9dc	ldr	x8, [x19, #0x70]
000000000032a9e0	add	x0, x8, #0x2b8
000000000032a9e4	add	x8, sp, #0x20
000000000032a9e8	bl	__ZNK13CdLassoedOnly12GetLassoRectEv
000000000032a9ec	ldr	d8, [sp, #0x30]
000000000032a9f0	mov	x0, x19
000000000032a9f4	bl	__ZNK8CDObject18GetInternToleranceEv
000000000032a9f8	fmov	d1, #3.00000000
000000000032a9fc	fmadd	d0, d0, d1, d8
000000000032aa00	str	xzr, [sp, #0x8]
000000000032aa04	str	d0, [sp, #0x10]
000000000032aa08	str	xzr, [sp, #0x18]
000000000032aa0c	ldr	x8, [x19]
000000000032aa10	ldr	x8, [x8, #0x200]
000000000032aa14	add	x1, sp, #0x8
000000000032aa18	mov	x0, x19
000000000032aa1c	blr	x8
000000000032aa20	ldr	x8, [x19]
000000000032aa24	ldr	x8, [x8, #0xb8]
000000000032aa28	mov	x0, x19
000000000032aa2c	blr	x8
000000000032aa30	ldr	d0, [sp, #0x28]
000000000032aa34	ldr	d1, [sp, #0x38]
000000000032aa38	fadd	d0, d0, d1
000000000032aa3c	fmov	d1, #0.50000000
000000000032aa40	fmul	d0, d0, d1
000000000032aa44	ldr	d2, [x19, #0x150]
000000000032aa48	ldr	d3, [x19, #0x140]
000000000032aa4c	fsub	d2, d2, d3
000000000032aa50	fmul	d1, d2, d1
000000000032aa54	fsub	d0, d0, d1
000000000032aa58	str	d0, [sp, #0x8]
000000000032aa5c	ldr	x8, [x19]
000000000032aa60	ldr	x8, [x8, #0x200]
000000000032aa64	add	x1, sp, #0x8
000000000032aa68	mov	x0, x19
000000000032aa6c	blr	x8
000000000032aa70	ldr	x8, [x19, #0x100]
000000000032aa74	cbz	x8, 0x32aa84
000000000032aa78	add	x1, sp, #0x20
000000000032aa7c	mov	x0, x19
000000000032aa80	bl	__ZN19CDStoichiometryGrid31FindPositionInAdjacentEmptyAreaERKN2cs12RectTemplateIdEE
000000000032aa84	ldp	x29, x30, [sp, #0x60]
000000000032aa88	ldp	x20, x19, [sp, #0x50]
000000000032aa8c	ldp	d9, d8, [sp, #0x40]
000000000032aa90	add	sp, sp, #0x70
000000000032aa94	ret
000000000032aa98	b	0x32aa9c
000000000032aa9c	mov	x19, x0
000000000032aaa0	ldrsb	w8, [sp, #0x37]
000000000032aaa4	tbz	w8, #0x1f, 0x32aab0
000000000032aaa8	ldr	x0, [sp, #0x20]
000000000032aaac	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000032aab0	mov	x0, x19
000000000032aab4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDStoichiometryGrid::PropagatePropertyValue(PropertyType const&, double, bool, bool)`

- **符号原名**：`__ZN19CDStoichiometryGrid22PropagatePropertyValueERK12PropertyTypedbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：86 行

```asm
000000000032e840	sub	sp, sp, #0xb0
000000000032e844	stp	d9, d8, [sp, #0x60]
000000000032e848	stp	x24, x23, [sp, #0x70]
000000000032e84c	stp	x22, x21, [sp, #0x80]
000000000032e850	stp	x20, x19, [sp, #0x90]
000000000032e854	stp	x29, x30, [sp, #0xa0]
000000000032e858	add	x29, sp, #0xa0
000000000032e85c	ldr	x24, [x0, #0xf0]
000000000032e860	add	x23, x0, #0xf8
000000000032e864	cmp	x24, x23
000000000032e868	b.eq	0x32e968
000000000032e86c	mov	x19, x3
000000000032e870	mov	x20, x2
000000000032e874	fmov	d8, d0
000000000032e878	mov	x21, x1
000000000032e87c	adrp	x22, 844 ; 0x67a000
000000000032e880	ldr	x22, [x22, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032e884	ldr	x0, [x24, #0x28]
000000000032e888	ldrb	w8, [x0, #0x99]
000000000032e88c	cbnz	w8, 0x32e930
000000000032e890	ldr	x8, [x0]
000000000032e894	ldr	x8, [x8, #0x20]
000000000032e898	blr	x8
000000000032e89c	cbz	w0, 0x32e8a4
000000000032e8a0	tbnz	w20, #0x0, 0x32e8c0
000000000032e8a4	ldr	x0, [x24, #0x28]
000000000032e8a8	ldr	x8, [x0]
000000000032e8ac	ldr	x8, [x8, #0x28]
000000000032e8b0	blr	x8
000000000032e8b4	cmp	w0, #0x0
000000000032e8b8	ccmp	w19, #0x0, #0x4, ne
000000000032e8bc	b.eq	0x32e930
000000000032e8c0	ldr	x8, [x24, #0x28]
000000000032e8c4	add	x0, x8, #0x20
000000000032e8c8	stur	x21, [x29, #-0x48]
000000000032e8cc	sub	x3, x29, #0x48
000000000032e8d0	add	x4, sp, #0x50
000000000032e8d4	mov	x1, x21
000000000032e8d8	mov	x2, x22
000000000032e8dc	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032e8e0	ldr	x8, [x0, #0x28]
000000000032e8e4	add	x1, x8, #0x78
000000000032e8e8	add	x0, sp, #0x8
000000000032e8ec	bl	__ZN9CDVariantC1ERKS_
000000000032e8f0	add	x0, sp, #0x8
000000000032e8f4	bl	__ZNK9CDVariant8AsDoubleEv
000000000032e8f8	fmov	d9, d0
000000000032e8fc	add	x0, sp, #0x8
000000000032e900	bl	__ZN9CDVariantD1Ev
000000000032e904	fcmp	d9, d8
000000000032e908	b.eq	0x32e930
000000000032e90c	ldr	x0, [x24, #0x28]
000000000032e910	mov	x1, x21
000000000032e914	fmov	d0, d8
000000000032e918	bl	__ZN18CReactionComponent16SetPropertyValueERK12PropertyTyped
000000000032e91c	ldr	x0, [x24, #0x28]
000000000032e920	ldr	x8, [x0]
000000000032e924	ldr	x8, [x8, #0x10]
000000000032e928	mov	x1, x21
000000000032e92c	blr	x8
000000000032e930	ldr	x9, [x24, #0x8]
000000000032e934	cbz	x9, 0x32e948
000000000032e938	mov	x8, x9
000000000032e93c	ldr	x9, [x9]
000000000032e940	cbnz	x9, 0x32e938
000000000032e944	b	0x32e95c
000000000032e948	ldr	x8, [x24, #0x10]
000000000032e94c	ldr	x9, [x8]
000000000032e950	cmp	x9, x24
000000000032e954	mov	x24, x8
000000000032e958	b.ne	0x32e948
000000000032e95c	mov	x24, x8
000000000032e960	cmp	x8, x23
000000000032e964	b.ne	0x32e884
000000000032e968	ldp	x29, x30, [sp, #0xa0]
000000000032e96c	ldp	x20, x19, [sp, #0x90]
000000000032e970	ldp	x22, x21, [sp, #0x80]
000000000032e974	ldp	x24, x23, [sp, #0x70]
000000000032e978	ldp	d9, d8, [sp, #0x60]
000000000032e97c	add	sp, sp, #0xb0
000000000032e980	ret
000000000032e984	mov	x19, x0
000000000032e988	add	x0, sp, #0x8
000000000032e98c	bl	__ZN9CDVariantD1Ev
000000000032e990	mov	x0, x19
000000000032e994	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDStoichiometryGrid::GetSubObjectsInPolygon(CwPoly const&) const`

- **符号原名**：`__ZNK19CDStoichiometryGrid22GetSubObjectsInPolygonERK6CwPoly`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：85 行

```asm
000000000032b074	sub	sp, sp, #0x60
000000000032b078	stp	x24, x23, [sp, #0x20]
000000000032b07c	stp	x22, x21, [sp, #0x30]
000000000032b080	stp	x20, x19, [sp, #0x40]
000000000032b084	stp	x29, x30, [sp, #0x50]
000000000032b088	add	x29, sp, #0x50
000000000032b08c	mov	x21, x1
000000000032b090	mov	x20, x0
000000000032b094	ldr	x8, [x0]
000000000032b098	ldr	x8, [x8, #0xd0]
000000000032b09c	blr	x8
000000000032b0a0	mov	x19, x0
000000000032b0a4	mov	x22, x0
000000000032b0a8	ldr	x1, [x22, #0x8]!
000000000032b0ac	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
000000000032b0b0	str	x22, [x19]
000000000032b0b4	str	xzr, [x19, #0x10]
000000000032b0b8	str	xzr, [x22]
000000000032b0bc	strb	wzr, [x19, #0x18]
000000000032b0c0	ldr	x8, [x20]
000000000032b0c4	ldr	x9, [x8, #0x1d0]
000000000032b0c8	mov	x8, sp
000000000032b0cc	mov	x0, x20
000000000032b0d0	blr	x9
000000000032b0d4	mov	x2, sp
000000000032b0d8	mov	x0, x20
000000000032b0dc	mov	x1, x21
000000000032b0e0	bl	__ZNK8CDObject11IsInPolygonERK6CwPolyRKN2cs12RectTemplateIdEE
000000000032b0e4	cbz	w0, 0x32b0f8
000000000032b0e8	ldr	w1, [x20, #0x2c]
000000000032b0ec	mov	x0, x19
000000000032b0f0	bl	__ZN8SubIndex6InsertEi
000000000032b0f4	b	0x32b1ac
000000000032b0f8	ldr	x23, [x20, #0xf0]
000000000032b0fc	add	x22, x20, #0xf8
000000000032b100	cmp	x23, x22
000000000032b104	b.eq	0x32b1ac
000000000032b108	ldr	x8, [x23, #0x28]
000000000032b10c	ldr	x24, [x8, #0x8]
000000000032b110	ldr	x8, [x8, #0x10]
000000000032b114	cmp	x24, x8
000000000032b118	b.eq	0x32b174
000000000032b11c	ldr	x8, [x24]
000000000032b120	add	x2, x8, #0x58
000000000032b124	mov	x0, x20
000000000032b128	mov	x1, x21
000000000032b12c	bl	__ZNK8CDObject11IsInPolygonERK6CwPolyRKN2cs12RectTemplateIdEE
000000000032b130	cbz	w0, 0x32b168
000000000032b134	ldr	x8, [x24]
000000000032b138	ldrb	w9, [x8, #0x10a]
000000000032b13c	cbnz	w9, 0x32b168
000000000032b140	ldrb	w9, [x8, #0x108]
000000000032b144	cbz	w9, 0x32b168
000000000032b148	ldr	w1, [x8, #0x10]
000000000032b14c	mov	x0, x19
000000000032b150	bl	__ZN8SubIndex6InsertEi
000000000032b154	ldr	x8, [x24]
000000000032b158	ldr	x8, [x8, #0x18]
000000000032b15c	ldr	w1, [x8, #0x2c]
000000000032b160	mov	x0, x19
000000000032b164	bl	__ZN8SubIndex6InsertEi
000000000032b168	add	x24, x24, #0x8
000000000032b16c	ldr	x8, [x23, #0x28]
000000000032b170	b	0x32b110
000000000032b174	ldr	x9, [x23, #0x8]
000000000032b178	cbz	x9, 0x32b18c
000000000032b17c	mov	x8, x9
000000000032b180	ldr	x9, [x9]
000000000032b184	cbnz	x9, 0x32b17c
000000000032b188	b	0x32b1a0
000000000032b18c	ldr	x8, [x23, #0x10]
000000000032b190	ldr	x9, [x8]
000000000032b194	cmp	x9, x23
000000000032b198	mov	x23, x8
000000000032b19c	b.ne	0x32b18c
000000000032b1a0	mov	x23, x8
000000000032b1a4	cmp	x8, x22
000000000032b1a8	b.ne	0x32b108
000000000032b1ac	mov	x0, x19
000000000032b1b0	ldp	x29, x30, [sp, #0x50]
000000000032b1b4	ldp	x20, x19, [sp, #0x40]
000000000032b1b8	ldp	x22, x21, [sp, #0x30]
000000000032b1bc	ldp	x24, x23, [sp, #0x20]
000000000032b1c0	add	sp, sp, #0x60
000000000032b1c4	ret
```

### `CDStoichiometryGrid::IsSubObjectInPolygon(CwPoly const&) const`

- **符号原名**：`__ZNK19CDStoichiometryGrid20IsSubObjectInPolygonERK6CwPoly`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：75 行

```asm
000000000032af48	sub	sp, sp, #0x60
000000000032af4c	stp	x24, x23, [sp, #0x20]
000000000032af50	stp	x22, x21, [sp, #0x30]
000000000032af54	stp	x20, x19, [sp, #0x40]
000000000032af58	stp	x29, x30, [sp, #0x50]
000000000032af5c	add	x29, sp, #0x50
000000000032af60	mov	x19, x1
000000000032af64	mov	x20, x0
000000000032af68	ldr	x8, [x0]
000000000032af6c	ldr	x9, [x8, #0x1d0]
000000000032af70	mov	x8, sp
000000000032af74	blr	x9
000000000032af78	mov	x2, sp
000000000032af7c	mov	x0, x20
000000000032af80	mov	x1, x19
000000000032af84	bl	__ZNK8CDObject11IsInPolygonERK6CwPolyRKN2cs12RectTemplateIdEE
000000000032af88	tbz	w0, #0x0, 0x32af94
000000000032af8c	mov	w21, #0x1
000000000032af90	b	0x32b058
000000000032af94	ldr	x23, [x20, #0xf0]
000000000032af98	add	x22, x20, #0xf8
000000000032af9c	cmp	x23, x22
000000000032afa0	b.eq	0x32b054
000000000032afa4	mov	w21, #0x0
000000000032afa8	ldr	x8, [x23, #0x28]
000000000032afac	add	x2, x8, #0x38
000000000032afb0	mov	x0, x20
000000000032afb4	mov	x1, x19
000000000032afb8	bl	__ZNK8CDObject11IsInPolygonERK6CwPolyRKN2cs12RectTemplateIdEE
000000000032afbc	ldr	x8, [x23, #0x28]
000000000032afc0	cbz	w0, 0x32afcc
000000000032afc4	ldrb	w9, [x8, #0x98]
000000000032afc8	cbnz	w9, 0x32af8c
000000000032afcc	ldr	x24, [x8, #0x8]
000000000032afd0	ldr	x8, [x8, #0x10]
000000000032afd4	cmp	x24, x8
000000000032afd8	b.eq	0x32b018
000000000032afdc	ldr	x8, [x24]
000000000032afe0	add	x2, x8, #0x58
000000000032afe4	mov	x0, x20
000000000032afe8	mov	x1, x19
000000000032afec	bl	__ZNK8CDObject11IsInPolygonERK6CwPolyRKN2cs12RectTemplateIdEE
000000000032aff0	cbz	w0, 0x32b008
000000000032aff4	ldr	x8, [x24]
000000000032aff8	ldrb	w9, [x8, #0x10a]
000000000032affc	cbnz	w9, 0x32b008
000000000032b000	ldrb	w8, [x8, #0x108]
000000000032b004	cbnz	w8, 0x32b014
000000000032b008	add	x24, x24, #0x8
000000000032b00c	ldr	x8, [x23, #0x28]
000000000032b010	b	0x32afd0
000000000032b014	mov	w21, #0x1
000000000032b018	ldr	x9, [x23, #0x8]
000000000032b01c	cbz	x9, 0x32b030
000000000032b020	mov	x8, x9
000000000032b024	ldr	x9, [x9]
000000000032b028	cbnz	x9, 0x32b020
000000000032b02c	b	0x32b044
000000000032b030	ldr	x8, [x23, #0x10]
000000000032b034	ldr	x9, [x8]
000000000032b038	cmp	x9, x23
000000000032b03c	mov	x23, x8
000000000032b040	b.ne	0x32b030
000000000032b044	mov	x23, x8
000000000032b048	cmp	x8, x22
000000000032b04c	b.ne	0x32afa8
000000000032b050	b	0x32b058
000000000032b054	mov	w21, #0x0
000000000032b058	and	w0, w21, #0x1
000000000032b05c	ldp	x29, x30, [sp, #0x50]
000000000032b060	ldp	x20, x19, [sp, #0x40]
000000000032b064	ldp	x22, x21, [sp, #0x30]
000000000032b068	ldp	x24, x23, [sp, #0x20]
000000000032b06c	add	sp, sp, #0x60
000000000032b070	ret
```

### `CDStoichiometryGrid::ShowAll()`

- **符号原名**：`__ZN19CDStoichiometryGrid7ShowAllEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：75 行

```asm
000000000032f064	sub	sp, sp, #0x50
000000000032f068	stp	x24, x23, [sp, #0x10]
000000000032f06c	stp	x22, x21, [sp, #0x20]
000000000032f070	stp	x20, x19, [sp, #0x30]
000000000032f074	stp	x29, x30, [sp, #0x40]
000000000032f078	add	x29, sp, #0x40
000000000032f07c	mov	x19, x0
000000000032f080	ldr	x22, [x0, #0xf0]
000000000032f084	add	x20, x0, #0xf8
000000000032f088	cmp	x22, x20
000000000032f08c	b.eq	0x32f13c
000000000032f090	mov	w21, #0x1
000000000032f094	ldr	x23, [x22, #0x28]
000000000032f098	ldrb	w8, [x23, #0x98]
000000000032f09c	cmp	w8, #0x1
000000000032f0a0	b.eq	0x32f0b8
000000000032f0a4	strb	w21, [x23, #0x98]
000000000032f0a8	ldr	x0, [x23, #0x90]
000000000032f0ac	ldr	x8, [x0]
000000000032f0b0	ldr	x8, [x8, #0xb0]
000000000032f0b4	blr	x8
000000000032f0b8	ldp	x24, x8, [x23, #0x8]
000000000032f0bc	cmp	x24, x8
000000000032f0c0	b.eq	0x32f104
000000000032f0c4	ldr	x9, [x24]
000000000032f0c8	ldrb	w10, [x9, #0x10a]
000000000032f0cc	cbz	w10, 0x32f0f4
000000000032f0d0	ldr	w8, [x9, #0x20]
000000000032f0d4	str	w8, [sp, #0xc]
000000000032f0d8	ldr	w2, [x23, #0x70]
000000000032f0dc	add	x1, sp, #0xc
000000000032f0e0	mov	x0, x19
000000000032f0e4	mov	w3, #0x1
000000000032f0e8	bl	__ZN19CDStoichiometryGrid25SetPropertyTypeVisibilityERK12PropertyTypeib
000000000032f0ec	ldr	x8, [x23, #0x10]
000000000032f0f0	b	0x32f0fc
000000000032f0f4	ldrb	w10, [x9, #0x108]
000000000032f0f8	cbz	w10, 0x32f0d0
000000000032f0fc	add	x24, x24, #0x8
000000000032f100	b	0x32f0bc
000000000032f104	ldr	x9, [x22, #0x8]
000000000032f108	cbz	x9, 0x32f11c
000000000032f10c	mov	x8, x9
000000000032f110	ldr	x9, [x9]
000000000032f114	cbnz	x9, 0x32f10c
000000000032f118	b	0x32f130
000000000032f11c	ldr	x8, [x22, #0x10]
000000000032f120	ldr	x9, [x8]
000000000032f124	cmp	x9, x22
000000000032f128	mov	x22, x8
000000000032f12c	b.ne	0x32f11c
000000000032f130	mov	x22, x8
000000000032f134	cmp	x8, x20
000000000032f138	b.ne	0x32f094
000000000032f13c	ldr	x8, [x19]
000000000032f140	ldr	x8, [x8, #0x10]
000000000032f144	mov	x0, x19
000000000032f148	mov	w1, #0x0
000000000032f14c	blr	x8
000000000032f150	ldr	x8, [x19]
000000000032f154	ldr	x8, [x8, #0xb0]
000000000032f158	mov	x0, x19
000000000032f15c	blr	x8
000000000032f160	ldr	x8, [x19]
000000000032f164	ldr	x8, [x8, #0x1c0]
000000000032f168	mov	x0, x19
000000000032f16c	blr	x8
000000000032f170	ldr	x0, [x19, #0x70]
000000000032f174	bl	__ZN4Page13ModifiedLassoEv
000000000032f178	ldp	x29, x30, [sp, #0x40]
000000000032f17c	ldp	x20, x19, [sp, #0x30]
000000000032f180	ldp	x22, x21, [sp, #0x20]
000000000032f184	ldp	x24, x23, [sp, #0x10]
000000000032f188	add	sp, sp, #0x50
000000000032f18c	ret
```

### `CDStoichiometryGrid::IsHitByTool(ToolID, short, cs::PointTemplate3D<double> const&, bool, bool) const`

- **符号原名**：`__ZNK19CDStoichiometryGrid11IsHitByToolE6ToolIDsRKN2cs15PointTemplate3DIdEEbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：73 行

```asm
000000000032b594	sub	sp, sp, #0x40
000000000032b598	stp	x20, x19, [sp, #0x20]
000000000032b59c	stp	x29, x30, [sp, #0x30]
000000000032b5a0	add	x29, sp, #0x30
000000000032b5a4	mov	x19, x0
000000000032b5a8	cmp	w1, #0xb
000000000032b5ac	b.eq	0x32b5b8
000000000032b5b0	cmp	w1, #0x6
000000000032b5b4	b.ne	0x32b630
000000000032b5b8	ldr	x8, [x19]
000000000032b5bc	ldr	x8, [x8, #0x2c0]
000000000032b5c0	mov	x0, x19
000000000032b5c4	mov	x1, x3
000000000032b5c8	blr	x8
000000000032b5cc	cmn	w0, #0x1
000000000032b5d0	b.eq	0x32b630
000000000032b5d4	and	w8, w0, #0x2
000000000032b5d8	cmp	w0, #0x101
000000000032b5dc	ccmp	w8, #0x0, #0x4, ge
000000000032b5e0	b.ne	0x32b638
000000000032b5e4	ubfx	w8, w0, #8, #8
000000000032b5e8	cmp	w0, #0x100
000000000032b5ec	csinv	w8, w8, wzr, ge
000000000032b5f0	mov	x9, x19
000000000032b5f4	ldr	x11, [x9, #0xf8]!
000000000032b5f8	cbz	x11, 0x32b630
000000000032b5fc	mov	x10, x9
000000000032b600	ldr	w12, [x11, #0x20]
000000000032b604	add	x13, x11, #0x8
000000000032b608	cmp	w12, w8
000000000032b60c	csel	x12, x13, x11, lt
000000000032b610	csel	x10, x10, x11, lt
000000000032b614	ldr	x11, [x12]
000000000032b618	cbnz	x11, 0x32b600
000000000032b61c	cmp	x10, x9
000000000032b620	b.eq	0x32b630
000000000032b624	ldr	w9, [x10, #0x20]
000000000032b628	cmp	w9, w8
000000000032b62c	b.le	0x32b64c
000000000032b630	mov	w0, #0x0
000000000032b634	b	0x32b63c
000000000032b638	mov	w0, #0x1
000000000032b63c	ldp	x29, x30, [sp, #0x30]
000000000032b640	ldp	x20, x19, [sp, #0x20]
000000000032b644	add	sp, sp, #0x40
000000000032b648	ret
000000000032b64c	ubfx	w9, w0, #16, #8
000000000032b650	cmp	w0, #0x100
000000000032b654	csel	w9, wzr, w9, lt
000000000032b658	stp	w9, w8, [sp, #0x4]
000000000032b65c	add	x0, x19, #0xf0
000000000032b660	add	x8, sp, #0x8
000000000032b664	str	x8, [sp, #0x18]
000000000032b668	adrp	x19, 847 ; 0x67a000
000000000032b66c	ldr	x19, [x19, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032b670	add	x1, sp, #0x8
000000000032b674	add	x3, sp, #0x18
000000000032b678	add	x4, sp, #0x10
000000000032b67c	mov	x2, x19
000000000032b680	bl	__ZNSt3__16__treeINS_12__value_typeIiP18CReactionComponentEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000032b684	ldr	x8, [x0, #0x28]
000000000032b688	add	x0, x8, #0x20
000000000032b68c	add	x8, sp, #0x4
000000000032b690	str	x8, [sp, #0x18]
000000000032b694	add	x1, sp, #0x4
000000000032b698	add	x3, sp, #0x18
000000000032b69c	add	x4, sp, #0x8
000000000032b6a0	mov	x2, x19
000000000032b6a4	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032b6a8	ldr	x8, [x0, #0x28]
000000000032b6ac	cmp	x8, #0x0
000000000032b6b0	cset	w0, ne
000000000032b6b4	b	0x32b63c
```

### `CDStoichiometryGrid::UpdateCursor(short&, ToolID, short, cs::PointTemplate3D<double> const&, bool, bool) const`

- **符号原名**：`__ZNK19CDStoichiometryGrid12UpdateCursorERs6ToolIDsRKN2cs15PointTemplate3DIdEEbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：73 行

```asm
000000000032b74c	sub	sp, sp, #0x50
000000000032b750	stp	x22, x21, [sp, #0x20]
000000000032b754	stp	x20, x19, [sp, #0x30]
000000000032b758	stp	x29, x30, [sp, #0x40]
000000000032b75c	add	x29, sp, #0x40
000000000032b760	mov	x21, x4
000000000032b764	mov	x19, x1
000000000032b768	mov	x20, x0
000000000032b76c	ldr	x8, [x0]
000000000032b770	ldr	x8, [x8, #0x2b8]
000000000032b774	mov	x1, x2
000000000032b778	mov	x2, x3
000000000032b77c	mov	x3, x4
000000000032b780	mov	x4, x5
000000000032b784	mov	x5, x6
000000000032b788	blr	x8
000000000032b78c	cbz	w0, 0x32b85c
000000000032b790	ldr	x8, [x20]
000000000032b794	ldr	x8, [x8, #0x2c0]
000000000032b798	mov	x0, x20
000000000032b79c	mov	x1, x21
000000000032b7a0	blr	x8
000000000032b7a4	cmn	w0, #0x1
000000000032b7a8	b.eq	0x32b85c
000000000032b7ac	and	w8, w0, #0x2
000000000032b7b0	cmp	w0, #0x101
000000000032b7b4	ccmp	w8, #0x0, #0x4, ge
000000000032b7b8	b.ne	0x32b854
000000000032b7bc	ubfx	w8, w0, #8, #8
000000000032b7c0	cmp	w0, #0x100
000000000032b7c4	csinv	w8, w8, wzr, ge
000000000032b7c8	mov	x9, x20
000000000032b7cc	ldr	x11, [x9, #0xf8]!
000000000032b7d0	cbz	x11, 0x32b85c
000000000032b7d4	mov	x10, x9
000000000032b7d8	ldr	w12, [x11, #0x20]
000000000032b7dc	add	x13, x11, #0x8
000000000032b7e0	cmp	w12, w8
000000000032b7e4	csel	x12, x13, x11, lt
000000000032b7e8	csel	x10, x10, x11, lt
000000000032b7ec	ldr	x11, [x12]
000000000032b7f0	cbnz	x11, 0x32b7d8
000000000032b7f4	cmp	x10, x9
000000000032b7f8	b.eq	0x32b85c
000000000032b7fc	ldr	w9, [x10, #0x20]
000000000032b800	cmp	w9, w8
000000000032b804	b.gt	0x32b85c
000000000032b808	ubfx	w9, w0, #16, #8
000000000032b80c	cmp	w0, #0x100
000000000032b810	csel	w9, wzr, w9, lt
000000000032b814	stp	w9, w8, [sp, #0x8]
000000000032b818	add	x0, x20, #0xf0
000000000032b81c	add	x8, sp, #0xc
000000000032b820	str	x8, [sp, #0x18]
000000000032b824	adrp	x2, 847 ; 0x67a000
000000000032b828	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032b82c	add	x1, sp, #0xc
000000000032b830	add	x3, sp, #0x18
000000000032b834	add	x4, sp, #0x10
000000000032b838	bl	__ZNSt3__16__treeINS_12__value_typeIiP18CReactionComponentEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000032b83c	ldr	x0, [x0, #0x28]
000000000032b840	add	x1, sp, #0x8
000000000032b844	bl	__ZN18CReactionComponent9CanSelectERK12PropertyType
000000000032b848	cbz	w0, 0x32b85c
000000000032b84c	mov	w8, #0x130
000000000032b850	b	0x32b858
000000000032b854	mov	w8, #0x137
000000000032b858	strh	w8, [x19]
000000000032b85c	ldp	x29, x30, [sp, #0x40]
000000000032b860	ldp	x20, x19, [sp, #0x30]
000000000032b864	ldp	x22, x21, [sp, #0x20]
000000000032b868	add	sp, sp, #0x50
000000000032b86c	ret
```

### `CDStoichiometryGrid::Transform(cs::MatrixTemplate2D<double> const&)`

- **符号原名**：`__ZN19CDStoichiometryGrid9TransformERKN2cs16MatrixTemplate2DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：73 行

```asm
000000000032bda8	sub	sp, sp, #0x70
000000000032bdac	stp	x22, x21, [sp, #0x40]
000000000032bdb0	stp	x20, x19, [sp, #0x50]
000000000032bdb4	stp	x29, x30, [sp, #0x60]
000000000032bdb8	add	x29, sp, #0x60
000000000032bdbc	mov	x20, x1
000000000032bdc0	mov	x19, x0
000000000032bdc4	mov	w0, #0x38
000000000032bdc8	bl	0x5759bc ; symbol stub for: __Znwm
000000000032bdcc	mov	x21, x0
000000000032bdd0	mov	x1, x19
000000000032bdd4	bl	__ZN25UndoMoveStoichiometryGridC2EP19CDStoichiometryGrid
000000000032bdd8	ldr	x8, [x19]
000000000032bddc	ldr	x8, [x8, #0x1c8]
000000000032bde0	mov	x0, x19
000000000032bde4	mov	x1, x21
000000000032bde8	mov	w2, #0x1
000000000032bdec	blr	x8
000000000032bdf0	ldr	x8, [x19]
000000000032bdf4	ldr	x8, [x8, #0xd8]
000000000032bdf8	mov	x0, x19
000000000032bdfc	blr	x8
000000000032be00	ldr	x8, [x0, #0x10]
000000000032be04	cbnz	x8, 0x32bea4
000000000032be08	ldp	d1, d0, [x20]
000000000032be0c	bl	0x575b54 ; symbol stub for: _atan2
000000000032be10	fcmp	d0, #0.0
000000000032be14	b.eq	0x32be1c
000000000032be18	strb	wzr, [x19, #0x158]
000000000032be1c	ldr	x8, [x19]
000000000032be20	ldr	x8, [x8, #0x1c0]
000000000032be24	mov	x0, x19
000000000032be28	blr	x8
000000000032be2c	mov	x0, x19
000000000032be30	mov	x1, x20
000000000032be34	bl	__ZN8CDObject9TransformERKN2cs16MatrixTemplate2DIdEE
000000000032be38	ldr	x8, [x19]
000000000032be3c	ldr	x9, [x8, #0x1f8]
000000000032be40	add	x21, sp, #0x8
000000000032be44	add	x8, sp, #0x8
000000000032be48	mov	x0, x19
000000000032be4c	blr	x9
000000000032be50	ld1r.2d	{ v0 }, [x21], #8
000000000032be54	ldr	d1, [x21]
000000000032be58	ldp	q2, q3, [x20]
000000000032be5c	fmul.2d	v1, v3, v1[0]
000000000032be60	fmla.2d	v1, v0, v2
000000000032be64	ldr	q0, [x20, #0x20]
000000000032be68	fadd.2d	v0, v0, v1
000000000032be6c	str	q0, [sp, #0x20]
000000000032be70	ldr	d0, [sp, #0x18]
000000000032be74	str	d0, [sp, #0x30]
000000000032be78	ldr	x8, [x19]
000000000032be7c	ldr	x8, [x8, #0x200]
000000000032be80	add	x1, sp, #0x20
000000000032be84	mov	x0, x19
000000000032be88	blr	x8
000000000032be8c	ldr	x8, [x19]
000000000032be90	ldr	x8, [x8, #0x1c0]
000000000032be94	mov	x0, x19
000000000032be98	blr	x8
000000000032be9c	mov	w8, #0x1
000000000032bea0	strb	w8, [x19, #0x158]
000000000032bea4	ldp	x29, x30, [sp, #0x60]
000000000032bea8	ldp	x20, x19, [sp, #0x50]
000000000032beac	ldp	x22, x21, [sp, #0x40]
000000000032beb0	add	sp, sp, #0x70
000000000032beb4	ret
000000000032beb8	mov	x19, x0
000000000032bebc	mov	x0, x21
000000000032bec0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000032bec4	mov	x0, x19
000000000032bec8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDStoichiometryGrid::OnChemistryChange(CDObject const*)`

- **符号原名**：`__ZN19CDStoichiometryGrid17OnChemistryChangeEPK8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：70 行

```asm
000000000032fad0	sub	sp, sp, #0x30
000000000032fad4	stp	x20, x19, [sp, #0x10]
000000000032fad8	stp	x29, x30, [sp, #0x20]
000000000032fadc	add	x29, sp, #0x20
000000000032fae0	ldr	x8, [x0, #0x70]
000000000032fae4	ldr	x8, [x8, #0x8]
000000000032fae8	ldrb	w8, [x8, #0x288]
000000000032faec	cbz	w8, 0x32fbd8
000000000032faf0	mov	x20, x1
000000000032faf4	mov	x19, x0
000000000032faf8	adrp	x1, 868 ; 0x693000
000000000032fafc	add	x1, x1, #0x818
000000000032fb00	adrp	x2, 870 ; 0x695000
000000000032fb04	add	x2, x2, #0xa68
000000000032fb08	mov	x0, x20
000000000032fb0c	mov	x3, #0x0
000000000032fb10	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000032fb14	cbz	x0, 0x32fb1c
000000000032fb18	ldr	x20, [x0, #0x30]
000000000032fb1c	ldr	x10, [x19, #0xf0]
000000000032fb20	add	x8, x19, #0xf8
000000000032fb24	cmp	x10, x8
000000000032fb28	b.eq	0x32fbd8
000000000032fb2c	ldr	w9, [x20, #0x2c]
000000000032fb30	ldr	x0, [x10, #0x28]
000000000032fb34	ldr	w11, [x0, #0x9c]
000000000032fb38	cmp	w11, w9
000000000032fb3c	b.eq	0x32fb7c
000000000032fb40	ldr	x12, [x10, #0x8]
000000000032fb44	cbz	x12, 0x32fb58
000000000032fb48	mov	x11, x12
000000000032fb4c	ldr	x12, [x12]
000000000032fb50	cbnz	x12, 0x32fb48
000000000032fb54	b	0x32fb6c
000000000032fb58	ldr	x11, [x10, #0x10]
000000000032fb5c	ldr	x12, [x11]
000000000032fb60	cmp	x12, x10
000000000032fb64	mov	x10, x11
000000000032fb68	b.ne	0x32fb58
000000000032fb6c	mov	x10, x11
000000000032fb70	cmp	x11, x8
000000000032fb74	b.ne	0x32fb30
000000000032fb78	b	0x32fbd8
000000000032fb7c	bl	__ZN18CReactionComponent6UpdateEv
000000000032fb80	mov	w8, #0x5
000000000032fb84	str	w8, [sp, #0xc]
000000000032fb88	mov	x0, x19
000000000032fb8c	mov	w1, #0x1
000000000032fb90	bl	__ZN19CDStoichiometryGrid22CalculateLimitingMolesEb
000000000032fb94	add	x1, sp, #0xc
000000000032fb98	mov	x0, x19
000000000032fb9c	mov	w2, #0x1
000000000032fba0	mov	w3, #0x1
000000000032fba4	bl	__ZN19CDStoichiometryGrid22PropagatePropertyValueERK12PropertyTypedbb
000000000032fba8	ldr	x8, [x19]
000000000032fbac	ldr	x8, [x8, #0x1c0]
000000000032fbb0	mov	x0, x19
000000000032fbb4	blr	x8
000000000032fbb8	ldr	x8, [x19]
000000000032fbbc	ldr	x8, [x8, #0xb0]
000000000032fbc0	mov	x0, x19
000000000032fbc4	blr	x8
000000000032fbc8	ldr	x8, [x19]
000000000032fbcc	ldr	x8, [x8, #0x1c0]
000000000032fbd0	mov	x0, x19
000000000032fbd4	blr	x8
000000000032fbd8	ldp	x29, x30, [sp, #0x20]
000000000032fbdc	ldp	x20, x19, [sp, #0x10]
000000000032fbe0	add	sp, sp, #0x30
000000000032fbe4	ret
```

### `CDStoichiometryGrid::~CDStoichiometryGrid()`

- **符号原名**：`__ZN19CDStoichiometryGridD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：54 行

```asm
000000000032aabc	stp	x22, x21, [sp, #-0x30]!
000000000032aac0	stp	x20, x19, [sp, #0x10]
000000000032aac4	stp	x29, x30, [sp, #0x20]
000000000032aac8	add	x29, sp, #0x20
000000000032aacc	mov	x19, x0
000000000032aad0	adrp	x8, 883 ; 0x69d000
000000000032aad4	add	x8, x8, #0x130
000000000032aad8	mov	x21, x0
000000000032aadc	str	x8, [x21], #0xf8
000000000032aae0	mov	x20, x0
000000000032aae4	ldr	x22, [x20, #0xf0]!
000000000032aae8	cmp	x22, x21
000000000032aaec	b.eq	0x32ab40
000000000032aaf0	ldr	x0, [x22, #0x28]
000000000032aaf4	cbz	x0, 0x32ab04
000000000032aaf8	ldr	x8, [x0]
000000000032aafc	ldr	x8, [x8, #0x8]
000000000032ab00	blr	x8
000000000032ab04	str	xzr, [x22, #0x28]
000000000032ab08	ldr	x9, [x22, #0x8]
000000000032ab0c	cbz	x9, 0x32ab20
000000000032ab10	mov	x8, x9
000000000032ab14	ldr	x9, [x9]
000000000032ab18	cbnz	x9, 0x32ab10
000000000032ab1c	b	0x32ab34
000000000032ab20	ldr	x8, [x22, #0x10]
000000000032ab24	ldr	x9, [x8]
000000000032ab28	cmp	x9, x22
000000000032ab2c	mov	x22, x8
000000000032ab30	b.ne	0x32ab20
000000000032ab34	mov	x22, x8
000000000032ab38	cmp	x8, x21
000000000032ab3c	b.ne	0x32aaf0
000000000032ab40	ldr	x1, [x19, #0xf8]
000000000032ab44	mov	x0, x20
000000000032ab48	bl	__ZNSt3__16__treeINS_12__value_typeIiP18CReactionComponentEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000032ab4c	stp	xzr, xzr, [x19, #0xf8]
000000000032ab50	str	x21, [x19, #0xf0]
000000000032ab54	ldr	x0, [x19, #0x120]
000000000032ab58	cbz	x0, 0x32ab64
000000000032ab5c	str	x0, [x19, #0x128]
000000000032ab60	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000032ab64	ldr	x0, [x19, #0x108]
000000000032ab68	cbz	x0, 0x32ab74
000000000032ab6c	str	x0, [x19, #0x110]
000000000032ab70	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000032ab74	ldr	x1, [x19, #0xf8]
000000000032ab78	mov	x0, x20
000000000032ab7c	bl	__ZNSt3__16__treeINS_12__value_typeIiP18CReactionComponentEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000032ab80	mov	x0, x19
000000000032ab84	ldp	x29, x30, [sp, #0x20]
000000000032ab88	ldp	x20, x19, [sp, #0x10]
000000000032ab8c	ldp	x22, x21, [sp], #0x30
000000000032ab90	b	__ZN8CDObjectD2Ev
```

### `CDStoichiometryGrid::SelectRow(int)`

- **符号原名**：`__ZN19CDStoichiometryGrid9SelectRowEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：50 行

```asm
000000000032e998	sub	sp, sp, #0x30
000000000032e99c	stp	x20, x19, [sp, #0x10]
000000000032e9a0	stp	x29, x30, [sp, #0x20]
000000000032e9a4	add	x29, sp, #0x20
000000000032e9a8	mov	x20, x1
000000000032e9ac	mov	x19, x0
000000000032e9b0	ldr	x8, [x0]
000000000032e9b4	ldr	x8, [x8, #0xe8]
000000000032e9b8	blr	x8
000000000032e9bc	cmn	w20, #0x1
000000000032e9c0	b.eq	0x32ea10
000000000032e9c4	ubfx	w8, w20, #16, #8
000000000032e9c8	cmp	w20, #0x100
000000000032e9cc	csel	w8, wzr, w8, lt
000000000032e9d0	str	w8, [sp, #0xc]
000000000032e9d4	ubfx	w8, w20, #8, #8
000000000032e9d8	csinv	w8, w8, wzr, ge
000000000032e9dc	cmp	w8, #0x2
000000000032e9e0	b.eq	0x32ea3c
000000000032e9e4	cmp	w8, #0x1
000000000032e9e8	b.ne	0x32ea2c
000000000032e9ec	ldr	x20, [x19, #0x108]
000000000032e9f0	ldr	x8, [x19, #0x110]
000000000032e9f4	cmp	x20, x8
000000000032e9f8	b.eq	0x32ea24
000000000032e9fc	ldr	x0, [x20], #0x8
000000000032ea00	add	x1, sp, #0xc
000000000032ea04	mov	w2, #0x1
000000000032ea08	bl	__ZN18CReactionComponent10SetLassoedERK12PropertyTypeb
000000000032ea0c	b	0x32e9f0
000000000032ea10	ldr	x8, [x19]
000000000032ea14	ldr	x8, [x8, #0x10]
000000000032ea18	mov	x0, x19
000000000032ea1c	mov	w1, #0x1
000000000032ea20	blr	x8
000000000032ea24	ldr	x0, [x19, #0x70]
000000000032ea28	bl	__ZN4Page13ModifiedLassoEv
000000000032ea2c	ldp	x29, x30, [sp, #0x20]
000000000032ea30	ldp	x20, x19, [sp, #0x10]
000000000032ea34	add	sp, sp, #0x30
000000000032ea38	ret
000000000032ea3c	ldr	x20, [x19, #0x120]
000000000032ea40	ldr	x8, [x19, #0x128]
000000000032ea44	cmp	x20, x8
000000000032ea48	b.eq	0x32ea24
000000000032ea4c	ldr	x0, [x20], #0x8
000000000032ea50	add	x1, sp, #0xc
000000000032ea54	mov	w2, #0x1
000000000032ea58	bl	__ZN18CReactionComponent10SetLassoedERK12PropertyTypeb
000000000032ea5c	b	0x32ea40
```

### `CDStoichiometryGrid::PositionComponents() const`

- **符号原名**：`__ZNK19CDStoichiometryGrid18PositionComponentsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：47 行

```asm
000000000032bcb8	sub	sp, sp, #0x40
000000000032bcbc	stp	x20, x19, [sp, #0x20]
000000000032bcc0	stp	x29, x30, [sp, #0x30]
000000000032bcc4	add	x29, sp, #0x30
000000000032bcc8	ldr	x8, [x0, #0x70]
000000000032bccc	ldr	d0, [x8, #0x2a8]
000000000032bcd0	ldr	d1, [x8, #0x298]
000000000032bcd4	fsub	d0, d0, d1
000000000032bcd8	str	d0, [sp, #0x18]
000000000032bcdc	ldr	x8, [x0, #0x100]
000000000032bce0	cbz	x8, 0x32bd64
000000000032bce4	mov	x19, x0
000000000032bce8	ldr	x8, [x0]
000000000032bcec	ldr	x9, [x8, #0x1f8]
000000000032bcf0	mov	x8, sp
000000000032bcf4	blr	x9
000000000032bcf8	mov	x1, sp
000000000032bcfc	add	x3, sp, #0x18
000000000032bd00	mov	x0, x19
000000000032bd04	mov	w4, #0x1
000000000032bd08	bl	__ZNK19CDStoichiometryGrid18PositionComponentsERN2cs15PointTemplate3DIdEERdS4_b
000000000032bd0c	mov	x0, x19
000000000032bd10	bl	__ZNK8CDObject18GetInternToleranceEv
000000000032bd14	ldr	q1, [sp]
000000000032bd18	movi.2d	v2, #0000000000000000
000000000032bd1c	mov.d	v2[0], v0[0]
000000000032bd20	fadd.2d	v0, v2, v1
000000000032bd24	str	q0, [sp]
000000000032bd28	ldr	d0, [sp, #0x10]
000000000032bd2c	movi	d1, #0000000000000000
000000000032bd30	fadd	d0, d0, d1
000000000032bd34	str	d0, [sp, #0x10]
000000000032bd38	mov	x1, sp
000000000032bd3c	add	x3, sp, #0x18
000000000032bd40	mov	x0, x19
000000000032bd44	mov	w4, #0x0
000000000032bd48	bl	__ZNK19CDStoichiometryGrid18PositionComponentsERN2cs15PointTemplate3DIdEERdS4_b
000000000032bd4c	mov	x0, x19
000000000032bd50	bl	__ZNK19CDStoichiometryGrid21CalculateObjectBoundsEv
000000000032bd54	ldr	x8, [x19]
000000000032bd58	ldr	x8, [x8, #0xb0]
000000000032bd5c	mov	x0, x19
000000000032bd60	blr	x8
000000000032bd64	ldp	x29, x30, [sp, #0x30]
000000000032bd68	ldp	x20, x19, [sp, #0x20]
000000000032bd6c	add	sp, sp, #0x40
000000000032bd70	ret
```

### `CDStoichiometryGrid::CDStoichiometryGrid(Page const*)`

- **符号原名**：`__ZN19CDStoichiometryGridC2EPK4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：43 行

```asm
000000000032a8b4	stp	x22, x21, [sp, #-0x30]!
000000000032a8b8	stp	x20, x19, [sp, #0x10]
000000000032a8bc	stp	x29, x30, [sp, #0x20]
000000000032a8c0	add	x29, sp, #0x20
000000000032a8c4	mov	x19, x0
000000000032a8c8	bl	__ZN8CDObjectC2EP4Page
000000000032a8cc	adrp	x8, 883 ; 0x69d000
000000000032a8d0	add	x8, x8, #0x130
000000000032a8d4	str	x8, [x0]
000000000032a8d8	mov	x8, x0
000000000032a8dc	str	xzr, [x8, #0xf8]!
000000000032a8e0	mov	x20, x0
000000000032a8e4	str	x8, [x20, #0xf0]!
000000000032a8e8	str	xzr, [x0, #0x100]
000000000032a8ec	add	x22, x0, #0x108
000000000032a8f0	movi.2d	v0, #0000000000000000
000000000032a8f4	stp	q0, q0, [x22]
000000000032a8f8	stp	q0, q0, [x22, #0x20]
000000000032a8fc	str	q0, [x22, #0x40]
000000000032a900	mov	w8, #0x1
000000000032a904	strb	w8, [x0, #0x158]
000000000032a908	bl	__ZN19CDStoichiometryGrid4InitEv
000000000032a90c	mov	x0, x19
000000000032a910	ldp	x29, x30, [sp, #0x20]
000000000032a914	ldp	x20, x19, [sp, #0x10]
000000000032a918	ldp	x22, x21, [sp], #0x30
000000000032a91c	ret
000000000032a920	mov	x21, x0
000000000032a924	ldr	x0, [x19, #0x120]
000000000032a928	cbz	x0, 0x32a934
000000000032a92c	str	x0, [x19, #0x128]
000000000032a930	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000032a934	ldr	x0, [x22]
000000000032a938	cbz	x0, 0x32a944
000000000032a93c	str	x0, [x19, #0x110]
000000000032a940	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000032a944	ldr	x1, [x19, #0xf8]
000000000032a948	mov	x0, x20
000000000032a94c	bl	__ZNSt3__16__treeINS_12__value_typeIiP18CReactionComponentEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000032a950	mov	x0, x19
000000000032a954	bl	__ZN8CDObjectD2Ev
000000000032a958	mov	x0, x21
000000000032a95c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDStoichiometryGrid::WillTrack(cs::PointTemplate3D<double> const&, unsigned int, bool, bool, bool, bool) const`

- **符号原名**：`__ZNK19CDStoichiometryGrid9WillTrackERKN2cs15PointTemplate3DIdEEjbbbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
000000000032b6b8	stp	x20, x19, [sp, #-0x20]!
000000000032b6bc	stp	x29, x30, [sp, #0x10]
000000000032b6c0	add	x29, sp, #0x10
000000000032b6c4	mov	x20, x6
000000000032b6c8	mov	x19, x0
000000000032b6cc	ldr	x8, [x0]
000000000032b6d0	ldr	x8, [x8, #0x2c0]
000000000032b6d4	blr	x8
000000000032b6d8	cmn	w0, #0x1
000000000032b6dc	b.eq	0x32b710
000000000032b6e0	ldr	x8, [x19, #0x18]
000000000032b6e4	cbnz	x8, 0x32b6f0
000000000032b6e8	ldrb	w8, [x19, #0x20]
000000000032b6ec	cbz	w8, 0x32b718
000000000032b6f0	ldr	x8, [x19]
000000000032b6f4	ldr	x8, [x8, #0xe0]
000000000032b6f8	mov	x0, x19
000000000032b6fc	blr	x8
000000000032b700	cmp	w0, #0x1
000000000032b704	b.lt	0x32b710
000000000032b708	bl	__Z12Mouse_IsDownv
000000000032b70c	cbz	w0, 0x32b724
000000000032b710	mov	w0, #0x0
000000000032b714	b	0x32b728
000000000032b718	bl	__Z12Mouse_IsDownv
000000000032b71c	tbnz	w0, #0x0, 0x32b734
000000000032b720	cbnz	w20, 0x32b734
000000000032b724	mov	w0, #0x1
000000000032b728	ldp	x29, x30, [sp, #0x10]
000000000032b72c	ldp	x20, x19, [sp], #0x20
000000000032b730	ret
000000000032b734	ldr	x8, [x19, #0x70]
000000000032b738	add	x0, x8, #0x2b8
000000000032b73c	bl	__ZNK11CdSelection5CountEv
000000000032b740	cmp	w0, #0x0
000000000032b744	cset	w0, eq
000000000032b748	b	0x32b728
```

### `CDStoichiometryGrid::SelectLinkedObject(int)`

- **符号原名**：`__ZN19CDStoichiometryGrid18SelectLinkedObjectEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
000000000032fda4	sub	sp, sp, #0x40
000000000032fda8	stp	x20, x19, [sp, #0x20]
000000000032fdac	stp	x29, x30, [sp, #0x30]
000000000032fdb0	add	x29, sp, #0x30
000000000032fdb4	cmn	w1, #0x1
000000000032fdb8	b.eq	0x32fe28
000000000032fdbc	mov	x19, x0
000000000032fdc0	ubfx	w8, w1, #8, #8
000000000032fdc4	cmp	w1, #0x100
000000000032fdc8	csinv	w8, w8, wzr, ge
000000000032fdcc	str	w8, [sp, #0xc]
000000000032fdd0	add	x0, x0, #0xf0
000000000032fdd4	add	x8, sp, #0xc
000000000032fdd8	str	x8, [sp, #0x18]
000000000032fddc	adrp	x2, 843 ; 0x67a000
000000000032fde0	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032fde4	add	x1, sp, #0xc
000000000032fde8	add	x3, sp, #0x18
000000000032fdec	add	x4, sp, #0x10
000000000032fdf0	bl	__ZNSt3__16__treeINS_12__value_typeIiP18CReactionComponentEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000032fdf4	ldr	x8, [x0, #0x28]
000000000032fdf8	ldr	w1, [x8, #0x9c]
000000000032fdfc	ldr	x0, [x19, #0x70]
000000000032fe00	bl	__ZN4Page13GetObjectByIDEi
000000000032fe04	cbz	x0, 0x32fe28
000000000032fe08	mov	x20, x0
000000000032fe0c	ldr	x0, [x19, #0x70]
000000000032fe10	bl	__ZN4Page14NothingLassoedEv
000000000032fe14	ldr	x8, [x20]
000000000032fe18	ldr	x8, [x8, #0x10]
000000000032fe1c	mov	x0, x20
000000000032fe20	mov	w1, #0x1
000000000032fe24	blr	x8
000000000032fe28	ldp	x29, x30, [sp, #0x30]
000000000032fe2c	ldp	x20, x19, [sp, #0x20]
000000000032fe30	add	sp, sp, #0x40
000000000032fe34	ret
```

### `CDStoichiometryGrid::Near(cs::PointTemplate3D<double> const&) const`

- **符号原名**：`__ZNK19CDStoichiometryGrid4NearERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：33 行

```asm
000000000032aec4	stp	d11, d10, [sp, #-0x40]!
000000000032aec8	stp	d9, d8, [sp, #0x10]
000000000032aecc	stp	x20, x19, [sp, #0x20]
000000000032aed0	stp	x29, x30, [sp, #0x30]
000000000032aed4	add	x29, sp, #0x30
000000000032aed8	mov	x19, x1
000000000032aedc	ldp	d9, d10, [x0, #0x138]
000000000032aee0	ldp	d8, d11, [x0, #0x148]
000000000032aee4	bl	__ZNK8CDObject18GetInternToleranceEv
000000000032aee8	fsub	d3, d10, d0
000000000032aeec	fsub	d4, d9, d0
000000000032aef0	fadd	d5, d11, d0
000000000032aef4	ldp	d6, d1, [x19]
000000000032aef8	adrp	x8, 606 ; 0x588000
000000000032aefc	ldr	d2, [x8, #0x3a0]
000000000032af00	fadd	d7, d6, d2
000000000032af04	fadd	d5, d5, d2
000000000032af08	fadd	d16, d1, d2
000000000032af0c	fcmp	d3, d7
000000000032af10	fccmp	d5, d6, #0x4, ls
000000000032af14	fccmp	d4, d16, #0x2, gt
000000000032af18	b.ls	0x32af24
000000000032af1c	mov	w0, #0x0
000000000032af20	b	0x32af34
000000000032af24	fadd	d0, d8, d0
000000000032af28	fadd	d0, d0, d2
000000000032af2c	fcmp	d0, d1
000000000032af30	cset	w0, gt
000000000032af34	ldp	x29, x30, [sp, #0x30]
000000000032af38	ldp	x20, x19, [sp, #0x20]
000000000032af3c	ldp	d9, d8, [sp, #0x10]
000000000032af40	ldp	d11, d10, [sp], #0x40
000000000032af44	ret
```

