# 类反汇编规范：`CDTable`

- **所属子系统**：`02_chemical_model`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：78

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDTable::CDTable(Page const*)` | 388 | Complex |
| `CDTable::DebugRenumberPages()` | 1 | Trivial/Inline |
| `CDTable::UpdatePageBoundingBoxes(bool)` | 52 | Complex |
| `CDTable::CDTable(Page const*)` | 1 | Trivial/Inline |
| `CDTable::~CDTable()` | 48 | Complex |
| `CDTable::~CDTable()` | 1 | Trivial/Inline |
| `CDTable::~CDTable()` | 5 | Medium |
| `CDTable::GetOwnBounds() const` | 113 | Complex |
| `CDTable::GetSelectionLogicalBounds() const` | 78 | Complex |
| `CDTable::GetSelectionInkBounds() const` | 3 | Trivial/Inline |
| `CDTable::DrawLassoOverlay(CwPortBase&) const` | 57 | Complex |
| `CDTable::Draw(CwPortBase&, DrawOptions const&) const` | 280 | Complex |
| `CDTable::Delete()` | 273 | Complex |
| `CDTable::ClearContents()` | 191 | Complex |
| `CDTable::DeleteRow(int)` | 120 | Complex |
| `CDTable::DeleteCol(int)` | 151 | Complex |
| `CDTable::GetColor() const` | 8 | Medium |
| `CDTable::GetSelectedColorSet() const` | 99 | Complex |
| `CDTable::SetColor(CDColor const&)` | 230 | Complex |
| `CDTable::SetCellBoundaryStyle(int, WhichBorder, BorderLineType)` | 111 | Complex |
| `CDTable::ValidSetting(CDXDatumID) const` | 13 | Medium |
| `CDTable::SetCellPage(int, int, Page*)` | 12 | Medium |
| `CDTable::FinalizeRemovalFromPage()` | 29 | Medium |
| `CDTable::Near(cs::PointTemplate3D<double> const&) const` | 38 | Complex |
| `CDTable::IsSubObjectInPolygon(CwPoly const&) const` | 77 | Complex |
| `CDTable::GetSubObjectsInPolygon(CwPoly const&) const` | 91 | Complex |
| `CDTable::IsInPolygon(CwPoly const&) const` | 18 | Medium |
| `CDTable::HighlightObject(ObjectHighlighterBase const&) const` | 67 | Complex |
| `CDTable::HittingRowLine(cs::PointTemplate3D<double> const&) const` | 45 | Complex |
| `CDTable::HittingColLine(cs::PointTemplate3D<double> const&) const` | 45 | Complex |
| `CDTable::IsHitByTool(ToolID, short, cs::PointTemplate3D<double> const&, bool, bool) const` | 5 | Medium |
| `CDTable::UpdateCursor(short&, ToolID, short, cs::PointTemplate3D<double> const&, bool, bool) const` | 94 | Complex |
| `CDTable::Flip(FlipType, cs::PointTemplate3D<double> const&, bool)` | 372 | Complex |
| `CDTable::GetSubObjectHit(cs::PointTemplate3D<double> const&) const` | 1 | Trivial/Inline |
| `CDTable::HittingCell(cs::PointTemplate3D<double> const&) const` | 68 | Complex |
| `CDTable::Transform(cs::MatrixTemplate2D<double> const&)` | 94 | Complex |
| `CDTable::Rescale(cs::RectTemplate<double> const&)` | 71 | Complex |
| `CDTable::Select()` | 1 | Trivial/Inline |
| `CDTable::SetPaletteTool() const` | 8 | Medium |
| `CDTable::SelectRow(int, bool, bool)` | 276 | Complex |
| `CDTable::SelectCol(int, bool, bool)` | 297 | Complex |
| `CDTable::CanJoin(CDTable*, bool)` | 907 | Complex |
| `CDTable::AddCol(int, int)` | 11 | Medium |
| `CDTable::AddRow(int, int)` | 11 | Medium |
| `CDTable::GetCellBoundaryStyle(int, WhichBorder) const` | 74 | Complex |
| `CDTable::AddCol(int, int, std::__1::vector<Page*, std::__1::allocator<Page*>>&, double)` | 803 | Complex |
| `CDTable::SetCellBoundaryStyle(int, int, WhichBorder, BorderLineType)` | 35 | Complex |
| `CDTable::AddRow(int, int, std::__1::vector<Page*, std::__1::allocator<Page*>>&, double)` | 706 | Complex |
| `CDTable::GetRowHeight(int) const` | 13 | Medium |
| `CDTable::GetColumnWidth(int) const` | 13 | Medium |
| `CDTable::IsCellSelected(cs::PointTemplate3D<int>) const` | 56 | Complex |
| `CDTable::GetAdjacentCellIndex(int, int, WhichBorder) const` | 41 | Complex |
| `CDTable::ScaleBorders(double)` | 47 | Complex |
| `CDTable::Align()` | 193 | Complex |
| `CDTable::SIsAlignmentHorizontal(int)` | 6 | Medium |
| `CDTable::SIsAlignmentVertical(int)` | 5 | Medium |
| `CDTable::SetAlign(int)` | 215 | Complex |
| `CDTable::GetRowAlignment(int, int) const` | 28 | Medium |
| `CDTable::GetCellHAlignment(int, int) const` | 29 | Medium |
| `CDTable::GetCellVAlignment(int, int) const` | 29 | Medium |
| `CDTable::GetColAlignment(int, int) const` | 31 | Medium |
| `CDTable::ChangeScale(double)` | 19 | Medium |
| `CDTable::HittingRow(cs::PointTemplate3D<double> const&, bool) const` | 123 | Complex |
| `CDTable::HittingCol(cs::PointTemplate3D<double> const&, bool) const` | 126 | Complex |
| `CDTable::ClearPages()` | 21 | Medium |
| `CDTable::ContainsPage(Page const*) const` | 13 | Medium |
| `CDTable::GetCellCoord(int) const` | 16 | Medium |
| `CDTable::GetCellCoord(int, int) const` | 11 | Medium |
| `CDTable::ConvertToCellCoords(int, cs::PointTemplate3D<double> const&) const` | 63 | Complex |
| `CDTable::NothingLassoed()` | 15 | Medium |
| `CDTable::SizeToFit()` | 286 | Complex |
| `CDTable::WriteCDX(CdSelection const&, int&) const` | 88 | Complex |
| `CDTable::CreateUndoDeleteObject()` | 24 | Medium |
| `CDTable::IsSubselectable(SubIndex const&) const` | 4 | Trivial/Inline |
| `CDTable::CanRotate() const` | 2 | Trivial/Inline |
| `CDTable::GetPos() const` | 6 | Medium |
| `CDTable::SetPos(cs::PointTemplate3D<double> const&)` | 7 | Medium |
| `CDTable::AddToPage(Page&)` | 4 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDTable::CanJoin(CDTable*, bool)`

- **符号原名**：`__ZN7CDTable7CanJoinEPS_b`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：907 行

```asm
000000000042ebc4	stp	d9, d8, [sp, #-0x70]!
000000000042ebc8	stp	x28, x27, [sp, #0x10]
000000000042ebcc	stp	x26, x25, [sp, #0x20]
000000000042ebd0	stp	x24, x23, [sp, #0x30]
000000000042ebd4	stp	x22, x21, [sp, #0x40]
000000000042ebd8	stp	x20, x19, [sp, #0x50]
000000000042ebdc	stp	x29, x30, [sp, #0x60]
000000000042ebe0	add	x29, sp, #0x60
000000000042ebe4	sub	sp, sp, #0x340
000000000042ebe8	mov	w22, #0x0
000000000042ebec	cmp	x0, x1
000000000042ebf0	b.eq	0x42f8e8
000000000042ebf4	mov	x20, x0
000000000042ebf8	cbz	x0, 0x42f8e8
000000000042ebfc	mov	x19, x1
000000000042ec00	cbz	x1, 0x42f8e8
000000000042ec04	mov	x21, x2
000000000042ec08	ldp	x9, x8, [x20, #0x108]
000000000042ec0c	sub	x8, x8, x9
000000000042ec10	lsr	x8, x8, #3
000000000042ec14	ldp	x10, x9, [x19, #0x108]
000000000042ec18	sub	x9, x9, x10
000000000042ec1c	lsr	x9, x9, #3
000000000042ec20	cmp	w8, w9
000000000042ec24	b.eq	0x42ec48
000000000042ec28	ldp	x9, x8, [x20, #0xf0]
000000000042ec2c	sub	x8, x8, x9
000000000042ec30	lsr	x8, x8, #3
000000000042ec34	ldp	x10, x9, [x19, #0xf0]
000000000042ec38	sub	x9, x9, x10
000000000042ec3c	lsr	x9, x9, #3
000000000042ec40	cmp	w8, w9
000000000042ec44	b.ne	0x42f584
000000000042ec48	sub	x8, x29, #0xa8
000000000042ec4c	add	x24, x8, #0x8
000000000042ec50	stp	xzr, xzr, [x29, #-0xa0]
000000000042ec54	stur	x24, [x29, #-0xa8]
000000000042ec58	ldr	x8, [x20]
000000000042ec5c	ldr	x9, [x8, #0x1d8]
000000000042ec60	sub	x8, x29, #0xd0
000000000042ec64	mov	x0, x20
000000000042ec68	blr	x9
000000000042ec6c	ldr	x8, [x19]
000000000042ec70	ldr	x9, [x8, #0x1d8]
000000000042ec74	sub	x8, x29, #0xf0
000000000042ec78	mov	x0, x19
000000000042ec7c	blr	x9
000000000042ec80	mov	x0, x20
000000000042ec84	bl	__ZNK8CDObject18GetInternToleranceEv
000000000042ec88	fmov	d8, d0
000000000042ec8c	add	x22, sp, #0xe0
000000000042ec90	ldur	d0, [x29, #-0xb8]
000000000042ec94	ldur	d1, [x29, #-0xd0]
000000000042ec98	str	d0, [sp, #0x298]
000000000042ec9c	str	d1, [sp, #0x2a0]
000000000042eca0	str	xzr, [sp, #0x2a8]
000000000042eca4	ldr	q0, [x22, #0x1d0]
000000000042eca8	ext.16b	v0, v0, v0, #0x8
000000000042ecac	str	q0, [x22, #0x1a0]
000000000042ecb0	str	xzr, [sp, #0x290]
000000000042ecb4	add	x0, sp, #0x298
000000000042ecb8	add	x1, sp, #0x280
000000000042ecbc	fmov	d0, d8
000000000042ecc0	bl	__Z4NearN2cs15PointTemplate3DIdEES1_d
000000000042ecc4	sub	x23, x29, #0xf0
000000000042ecc8	cbz	w0, 0x42eeec
000000000042eccc	ldr	q0, [x23, #0x30]
000000000042ecd0	ext.16b	v0, v0, v0, #0x8
000000000042ecd4	str	q0, [x22, #0x180]
000000000042ecd8	str	xzr, [sp, #0x270]
000000000042ecdc	ldur	q0, [x23, #0x8]
000000000042ece0	str	q0, [x22, #0x160]
000000000042ece4	str	xzr, [sp, #0x250]
000000000042ece8	add	x0, sp, #0x260
000000000042ecec	add	x1, sp, #0x240
000000000042ecf0	fmov	d0, d8
000000000042ecf4	bl	__Z4NearN2cs15PointTemplate3DIdEES1_d
000000000042ecf8	cbz	w0, 0x42eeec
000000000042ecfc	ldp	x9, x8, [x20, #0x108]
000000000042ed00	sub	x11, x8, x9
000000000042ed04	lsr	x12, x11, #3
000000000042ed08	cmp	w12, #0x1
000000000042ed0c	b.lt	0x42ed40
000000000042ed10	ldr	x10, [x19, #0x108]
000000000042ed14	ubfx	x11, x11, #3, #32
000000000042ed18	mov	x13, x9
000000000042ed1c	ldr	d0, [x13]
000000000042ed20	ldr	d1, [x10]
000000000042ed24	fabd	d0, d0, d1
000000000042ed28	fcmp	d0, d8
000000000042ed2c	b.gt	0x42f57c
000000000042ed30	add	x13, x13, #0x8
000000000042ed34	add	x10, x10, #0x8
000000000042ed38	subs	x11, x11, #0x1
000000000042ed3c	b.ne	0x42ed1c
000000000042ed40	cbz	w21, 0x42f8d8
000000000042ed44	ldp	x23, x22, [x20, #0xf0]
000000000042ed48	ldp	x11, x10, [x19, #0xf0]
000000000042ed4c	sub	x13, x10, x11
000000000042ed50	lsr	x13, x13, #3
000000000042ed54	cmp	w13, #0x2
000000000042ed58	b.lt	0x42edb4
000000000042ed5c	mov	w25, #0x0
000000000042ed60	ldp	x9, x8, [x20, #0xf0]
000000000042ed64	sub	x8, x8, x9
000000000042ed68	lsr	x8, x8, #3
000000000042ed6c	sub	w1, w8, #0x1
000000000042ed70	stp	xzr, xzr, [x29, #-0x88]
000000000042ed74	stur	xzr, [x29, #-0x78]
000000000042ed78	sub	x3, x29, #0x88
000000000042ed7c	fmov	d0, #-1.00000000
000000000042ed80	mov	x0, x20
000000000042ed84	mov	x2, x1
000000000042ed88	bl	__ZN7CDTable6AddColEiiRNSt3__16vectorIP4PageNS0_9allocatorIS3_EEEEd
000000000042ed8c	add	w25, w25, #0x1
000000000042ed90	ldp	x11, x10, [x19, #0xf0]
000000000042ed94	sub	x8, x10, x11
000000000042ed98	lsr	x8, x8, #3
000000000042ed9c	sub	w8, w8, #0x1
000000000042eda0	cmp	w25, w8
000000000042eda4	b.lt	0x42ed60
000000000042eda8	ldp	x9, x8, [x20, #0x108]
000000000042edac	sub	x12, x8, x9
000000000042edb0	lsr	x12, x12, #3
000000000042edb4	sub	x13, x22, x23
000000000042edb8	lsr	x13, x13, #3
000000000042edbc	sub	w23, w13, #0x1
000000000042edc0	cmp	w12, #0x2
000000000042edc4	b.lt	0x42ee68
000000000042edc8	mov	w25, #0x0
000000000042edcc	add	x26, sp, #0x1b8
000000000042edd0	adrp	x22, 588 ; 0x67a000
000000000042edd4	ldr	x22, [x22, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000042edd8	sub	x12, x10, x11
000000000042eddc	lsr	x12, x12, #3
000000000042ede0	cmp	w12, #0x2
000000000042ede4	b.lt	0x42ee50
000000000042ede8	mov	w27, #0x0
000000000042edec	sub	w28, w12, #0x1
000000000042edf0	ldp	x9, x8, [x20, #0xf0]
000000000042edf4	sub	x8, x8, x9
000000000042edf8	lsr	x8, x8, #3
000000000042edfc	sub	w8, w8, #0x1
000000000042ee00	add	w9, w23, w27
000000000042ee04	madd	w8, w25, w8, w9
000000000042ee08	str	w8, [sp, #0x1b8]
000000000042ee0c	stur	x26, [x29, #-0x88]
000000000042ee10	sub	x0, x29, #0xa8
000000000042ee14	add	x1, sp, #0x1b8
000000000042ee18	sub	x3, x29, #0x88
000000000042ee1c	add	x4, sp, #0x1b0
000000000042ee20	mov	x2, x22
000000000042ee24	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000042ee28	madd	w8, w25, w28, w27
000000000042ee2c	str	w8, [x0, #0x20]
000000000042ee30	add	w27, w27, #0x1
000000000042ee34	ldp	x11, x10, [x19, #0xf0]
000000000042ee38	sub	x8, x10, x11
000000000042ee3c	lsr	x8, x8, #3
000000000042ee40	sub	w28, w8, #0x1
000000000042ee44	cmp	w27, w28
000000000042ee48	b.lt	0x42edf0
000000000042ee4c	ldp	x9, x8, [x20, #0x108]
000000000042ee50	add	w25, w25, #0x1
000000000042ee54	sub	x12, x8, x9
000000000042ee58	lsr	x12, x12, #3
000000000042ee5c	sub	w12, w12, #0x1
000000000042ee60	cmp	w25, w12
000000000042ee64	b.lt	0x42edd8
000000000042ee68	mov	w0, #0x78
000000000042ee6c	bl	0x5759bc ; symbol stub for: __Znwm
000000000042ee70	mov	x22, x0
000000000042ee74	mov	x1, x20
000000000042ee78	bl	__ZN18UndoTransformTableC2EP7CDTable
000000000042ee7c	ldr	x8, [x20]
000000000042ee80	ldr	x8, [x8, #0x1c8]
000000000042ee84	mov	x0, x20
000000000042ee88	mov	x1, x22
000000000042ee8c	mov	w2, #0x1
000000000042ee90	blr	x8
000000000042ee94	ldp	x8, x9, [x19, #0xf0]
000000000042ee98	sub	x9, x9, x8
000000000042ee9c	cmp	x9, #0x9
000000000042eea0	b.lo	0x42f6a4
000000000042eea4	asr	x11, x9, #3
000000000042eea8	sxtw	x9, w23
000000000042eeac	ldr	x10, [x20, #0xf0]
000000000042eeb0	mov	w12, #0x2
000000000042eeb4	cmp	x11, #0x2
000000000042eeb8	csel	x11, x11, x12, hi
000000000042eebc	add	x12, x10, w23, sxtw #3
000000000042eec0	mov	w13, #0x1
000000000042eec4	ldr	d0, [x10, x9, lsl #3]
000000000042eec8	ldr	d1, [x8, x13, lsl #3]
000000000042eecc	fadd	d0, d0, d1
000000000042eed0	ldr	d1, [x8]
000000000042eed4	fsub	d0, d0, d1
000000000042eed8	str	d0, [x12, x13, lsl #3]
000000000042eedc	add	x13, x13, #0x1
000000000042eee0	cmp	x11, x13
000000000042eee4	b.ne	0x42eec4
000000000042eee8	b	0x42f6a4
000000000042eeec	ldr	q0, [x23, #0x20]
000000000042eef0	ext.16b	v0, v0, v0, #0x8
000000000042eef4	str	q0, [x22, #0x140]
000000000042eef8	str	xzr, [sp, #0x230]
000000000042eefc	ldur	d0, [x29, #-0xd8]
000000000042ef00	ldur	d1, [x29, #-0xf0]
000000000042ef04	str	d0, [sp, #0x208]
000000000042ef08	str	d1, [sp, #0x210]
000000000042ef0c	str	xzr, [sp, #0x218]
000000000042ef10	add	x0, sp, #0x220
000000000042ef14	add	x1, sp, #0x208
000000000042ef18	fmov	d0, d8
000000000042ef1c	bl	__Z4NearN2cs15PointTemplate3DIdEES1_d
000000000042ef20	cbz	w0, 0x42f1a4
000000000042ef24	ldur	q0, [x23, #0x28]
000000000042ef28	str	q0, [x22, #0x110]
000000000042ef2c	str	xzr, [sp, #0x200]
000000000042ef30	ldr	q0, [x23, #0x10]
000000000042ef34	ext.16b	v0, v0, v0, #0x8
000000000042ef38	str	q0, [x22, #0xf0]
000000000042ef3c	str	xzr, [sp, #0x1e0]
000000000042ef40	add	x0, sp, #0x1f0
000000000042ef44	add	x1, sp, #0x1d0
000000000042ef48	fmov	d0, d8
000000000042ef4c	bl	__Z4NearN2cs15PointTemplate3DIdEES1_d
000000000042ef50	cbz	w0, 0x42f1a4
000000000042ef54	ldp	x8, x9, [x20, #0x108]
000000000042ef58	sub	x10, x9, x8
000000000042ef5c	lsr	x9, x10, #3
000000000042ef60	cmp	w9, #0x1
000000000042ef64	b.lt	0x42ef94
000000000042ef68	ldr	x9, [x19, #0x108]
000000000042ef6c	ubfx	x10, x10, #3, #32
000000000042ef70	ldr	d0, [x8]
000000000042ef74	ldr	d1, [x9]
000000000042ef78	fabd	d0, d0, d1
000000000042ef7c	fcmp	d0, d8
000000000042ef80	b.gt	0x42f57c
000000000042ef84	add	x8, x8, #0x8
000000000042ef88	add	x9, x9, #0x8
000000000042ef8c	subs	x10, x10, #0x1
000000000042ef90	b.ne	0x42ef70
000000000042ef94	cbz	w21, 0x42f8d8
000000000042ef98	stp	xzr, xzr, [sp, #0x1b8]
000000000042ef9c	str	xzr, [sp, #0x1c8]
000000000042efa0	ldp	x1, x2, [x20, #0xf0]
000000000042efa4	sub	x8, x2, x1
000000000042efa8	asr	x3, x8, #3
; ... (truncated 657 instructions)
```

### `CDTable::AddCol(int, int, std::__1::vector<Page*, std::__1::allocator<Page*>>&, double)`

- **符号原名**：`__ZN7CDTable6AddColEiiRNSt3__16vectorIP4PageNS0_9allocatorIS3_EEEEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：803 行

```asm
000000000042fb70	sub	sp, sp, #0x1e0
000000000042fb74	stp	d9, d8, [sp, #0x170]
000000000042fb78	stp	x28, x27, [sp, #0x180]
000000000042fb7c	stp	x26, x25, [sp, #0x190]
000000000042fb80	stp	x24, x23, [sp, #0x1a0]
000000000042fb84	stp	x22, x21, [sp, #0x1b0]
000000000042fb88	stp	x20, x19, [sp, #0x1c0]
000000000042fb8c	stp	x29, x30, [sp, #0x1d0]
000000000042fb90	add	x29, sp, #0x1d0
000000000042fb94	fmov	d8, d0
000000000042fb98	str	x3, [sp, #0x10]
000000000042fb9c	mov	x20, x2
000000000042fba0	mov	x21, x1
000000000042fba4	mov	x19, x0
000000000042fba8	bl	__ZNK8CDObject14IsUndoDisabledEv
000000000042fbac	tbnz	w0, #0x0, 0x42fbfc
000000000042fbb0	mov	w0, #0x28
000000000042fbb4	bl	0x5759bc ; symbol stub for: __Znwm
000000000042fbb8	mov	x23, x0
000000000042fbbc	ldr	x8, [x19, #0x70]
000000000042fbc0	ldr	x1, [x8, #0x8]
000000000042fbc4	mov	w2, #0xef
000000000042fbc8	bl	__ZN11UndoCommandC2EP11DocumentMaci
000000000042fbcc	adrp	x8, 632 ; 0x6a7000
000000000042fbd0	add	x8, x8, #0x930
000000000042fbd4	add	x8, x8, #0x10
000000000042fbd8	str	x8, [x23]
000000000042fbdc	str	x19, [x23, #0x18]
000000000042fbe0	str	w21, [x23, #0x20]
000000000042fbe4	ldr	x8, [x19]
000000000042fbe8	ldr	x8, [x8, #0x1c8]
000000000042fbec	mov	x0, x19
000000000042fbf0	mov	x1, x23
000000000042fbf4	mov	w2, #0x1
000000000042fbf8	blr	x8
000000000042fbfc	str	w20, [sp, #0xc]
000000000042fc00	fcmp	d8, #0.0
000000000042fc04	b.hi	0x42fc2c
000000000042fc08	ldp	x9, x8, [x19, #0xf0]
000000000042fc0c	ldur	d0, [x8, #-0x8]
000000000042fc10	ldr	d1, [x9]
000000000042fc14	fsub	d0, d0, d1
000000000042fc18	sub	x8, x8, x9
000000000042fc1c	lsr	x8, x8, #3
000000000042fc20	sub	w8, w8, #0x1
000000000042fc24	scvtf	d1, w8
000000000042fc28	fdiv	d8, d0, d1
000000000042fc2c	stp	xzr, xzr, [x29, #-0x80]
000000000042fc30	stur	xzr, [x29, #-0x70]
000000000042fc34	ldr	x8, [sp, #0x10]
000000000042fc38	ldp	x24, x8, [x8]
000000000042fc3c	cmp	x24, x8
000000000042fc40	b.eq	0x42fef4
000000000042fc44	mov	w25, #0x0
000000000042fc48	sub	x8, x29, #0x80
000000000042fc4c	add	x23, x8, #0x10
000000000042fc50	mov	x27, #0x1fffffffffffffff
000000000042fc54	ldr	x28, [x24]
000000000042fc58	ldr	x20, [x28, #0x2b0]
000000000042fc5c	mov	x0, x19
000000000042fc60	bl	__ZNK8CDObject8GetScaleEv
000000000042fc64	ldr	d0, [x0, #0x8]
000000000042fc68	ldr	d1, [x20, #0x8]
000000000042fc6c	fdiv	d1, d0, d1
000000000042fc70	ldr	q2, [x20, #0x20]
000000000042fc74	fmul.2d	v2, v2, v1[0]
000000000042fc78	str	q2, [x20, #0x20]
000000000042fc7c	ldr	d2, [x20, #0x30]
000000000042fc80	fmul	d1, d1, d2
000000000042fc84	str	d1, [x20, #0x30]
000000000042fc88	str	d0, [x20, #0x8]
000000000042fc8c	ldp	x9, x8, [x19, #0xf0]
000000000042fc90	sub	x8, x8, x9
000000000042fc94	lsr	x9, x8, #3
000000000042fc98	sub	w8, w9, #0x1
000000000042fc9c	cmp	w9, #0x2
000000000042fca0	b.lt	0x42fe30
000000000042fca4	mov	w20, #0x0
000000000042fca8	madd	w8, w8, w25, w20
000000000042fcac	tbnz	w8, #0x1f, 0x42fcc8
000000000042fcb0	ldp	x9, x10, [x19, #0x120]
000000000042fcb4	sub	x10, x10, x9
000000000042fcb8	cmp	x8, x10, asr #3
000000000042fcbc	b.hs	0x42fcc8
000000000042fcc0	ldr	x22, [x9, x8, lsl #3]
000000000042fcc4	b	0x42fccc
000000000042fcc8	mov	x22, #0x0
000000000042fccc	cmp	w20, w21
000000000042fcd0	b.ne	0x42fd74
000000000042fcd4	ldp	x8, x9, [x29, #-0x78]
000000000042fcd8	cmp	x8, x9
000000000042fcdc	b.eq	0x42fcec
000000000042fce0	str	x28, [x8], #0x8
000000000042fce4	stur	x8, [x29, #-0x78]
000000000042fce8	b	0x42fd74
000000000042fcec	ldur	x9, [x29, #-0x80]
000000000042fcf0	sub	x8, x8, x9
000000000042fcf4	asr	x26, x8, #3
000000000042fcf8	add	x9, x26, #0x1
000000000042fcfc	lsr	x10, x9, #61
000000000042fd00	cbnz	x10, 0x4306f8
000000000042fd04	asr	x10, x8, #2
000000000042fd08	cmp	x10, x9
000000000042fd0c	csel	x9, x10, x9, hi
000000000042fd10	mov	x10, #0x7ffffffffffffff8
000000000042fd14	cmp	x8, x10
000000000042fd18	csel	x1, x9, x27, lo
000000000042fd1c	cbz	x1, 0x42fd2c
000000000042fd20	mov	x0, x23
000000000042fd24	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP4PageEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000042fd28	b	0x42fd30
000000000042fd2c	mov	x0, #0x0
000000000042fd30	add	x9, x0, x26, lsl #3
000000000042fd34	mov	x10, x9
000000000042fd38	str	x28, [x10], #0x8
000000000042fd3c	ldp	x11, x8, [x29, #-0x80]
000000000042fd40	cmp	x8, x11
000000000042fd44	b.eq	0x42fd5c
000000000042fd48	ldr	x12, [x8, #-0x8]!
000000000042fd4c	str	x12, [x9, #-0x8]!
000000000042fd50	cmp	x8, x11
000000000042fd54	b.ne	0x42fd48
000000000042fd58	ldur	x8, [x29, #-0x80]
000000000042fd5c	add	x11, x0, x1, lsl #3
000000000042fd60	stp	x9, x10, [x29, #-0x80]
000000000042fd64	stur	x11, [x29, #-0x70]
000000000042fd68	cbz	x8, 0x42fd74
000000000042fd6c	mov	x0, x8
000000000042fd70	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000042fd74	ldp	x8, x9, [x29, #-0x78]
000000000042fd78	cmp	x8, x9
000000000042fd7c	b.eq	0x42fd8c
000000000042fd80	str	x22, [x8], #0x8
000000000042fd84	stur	x8, [x29, #-0x78]
000000000042fd88	b	0x42fe14
000000000042fd8c	ldur	x9, [x29, #-0x80]
000000000042fd90	sub	x8, x8, x9
000000000042fd94	asr	x26, x8, #3
000000000042fd98	add	x9, x26, #0x1
000000000042fd9c	lsr	x10, x9, #61
000000000042fda0	cbnz	x10, 0x4306f8
000000000042fda4	asr	x10, x8, #2
000000000042fda8	cmp	x10, x9
000000000042fdac	csel	x9, x10, x9, hi
000000000042fdb0	mov	x10, #0x7ffffffffffffff8
000000000042fdb4	cmp	x8, x10
000000000042fdb8	csel	x1, x9, x27, lo
000000000042fdbc	cbz	x1, 0x42fdcc
000000000042fdc0	mov	x0, x23
000000000042fdc4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP4PageEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000042fdc8	b	0x42fdd0
000000000042fdcc	mov	x0, #0x0
000000000042fdd0	add	x9, x0, x26, lsl #3
000000000042fdd4	mov	x10, x9
000000000042fdd8	str	x22, [x10], #0x8
000000000042fddc	ldp	x11, x8, [x29, #-0x80]
000000000042fde0	cmp	x8, x11
000000000042fde4	b.eq	0x42fdfc
000000000042fde8	ldr	x12, [x8, #-0x8]!
000000000042fdec	str	x12, [x9, #-0x8]!
000000000042fdf0	cmp	x8, x11
000000000042fdf4	b.ne	0x42fde8
000000000042fdf8	ldur	x8, [x29, #-0x80]
000000000042fdfc	add	x11, x0, x1, lsl #3
000000000042fe00	stp	x9, x10, [x29, #-0x80]
000000000042fe04	stur	x11, [x29, #-0x70]
000000000042fe08	cbz	x8, 0x42fe14
000000000042fe0c	mov	x0, x8
000000000042fe10	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000042fe14	add	w20, w20, #0x1
000000000042fe18	ldp	x9, x8, [x19, #0xf0]
000000000042fe1c	sub	x8, x8, x9
000000000042fe20	lsr	x8, x8, #3
000000000042fe24	sub	w8, w8, #0x1
000000000042fe28	cmp	w20, w8
000000000042fe2c	b.lt	0x42fca8
000000000042fe30	cmp	w8, w21
000000000042fe34	b.ne	0x42fed8
000000000042fe38	ldp	x8, x9, [x29, #-0x78]
000000000042fe3c	cmp	x8, x9
000000000042fe40	b.eq	0x42fe50
000000000042fe44	str	x28, [x8], #0x8
000000000042fe48	stur	x8, [x29, #-0x78]
000000000042fe4c	b	0x42fed8
000000000042fe50	ldur	x9, [x29, #-0x80]
000000000042fe54	sub	x8, x8, x9
000000000042fe58	asr	x20, x8, #3
000000000042fe5c	add	x9, x20, #0x1
000000000042fe60	lsr	x10, x9, #61
000000000042fe64	cbnz	x10, 0x430734
000000000042fe68	asr	x10, x8, #2
000000000042fe6c	cmp	x10, x9
000000000042fe70	csel	x9, x10, x9, hi
000000000042fe74	mov	x10, #0x7ffffffffffffff8
000000000042fe78	cmp	x8, x10
000000000042fe7c	csel	x1, x9, x27, lo
000000000042fe80	cbz	x1, 0x42fe90
000000000042fe84	mov	x0, x23
000000000042fe88	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP4PageEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000042fe8c	b	0x42fe94
000000000042fe90	mov	x0, #0x0
000000000042fe94	add	x9, x0, x20, lsl #3
000000000042fe98	mov	x10, x9
000000000042fe9c	str	x28, [x10], #0x8
000000000042fea0	ldp	x11, x8, [x29, #-0x80]
000000000042fea4	cmp	x8, x11
000000000042fea8	b.eq	0x42fec0
000000000042feac	ldr	x12, [x8, #-0x8]!
000000000042feb0	str	x12, [x9, #-0x8]!
000000000042feb4	cmp	x8, x11
000000000042feb8	b.ne	0x42feac
000000000042febc	ldur	x8, [x29, #-0x80]
000000000042fec0	add	x11, x0, x1, lsl #3
000000000042fec4	stp	x9, x10, [x29, #-0x80]
000000000042fec8	stur	x11, [x29, #-0x70]
000000000042fecc	cbz	x8, 0x42fed8
000000000042fed0	mov	x0, x8
000000000042fed4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000042fed8	add	x24, x24, #0x8
000000000042fedc	add	w25, w25, #0x1
000000000042fee0	ldr	x8, [sp, #0x10]
000000000042fee4	ldr	x8, [x8, #0x8]
000000000042fee8	cmp	x24, x8
000000000042feec	b.ne	0x42fc54
000000000042fef0	b	0x430230
000000000042fef4	ldp	x9, x8, [x19, #0x108]
000000000042fef8	sub	x8, x8, x9
000000000042fefc	lsr	x8, x8, #3
000000000042ff00	cmp	w8, #0x2
000000000042ff04	b.lt	0x430230
000000000042ff08	mov	w24, #0x0
000000000042ff0c	sub	x8, x29, #0x80
000000000042ff10	add	x22, x8, #0x10
000000000042ff14	mov	x25, #0x7ffffffffffffff8
000000000042ff18	mov	x26, #0x1fffffffffffffff
000000000042ff1c	ldp	x9, x8, [x19, #0xf0]
000000000042ff20	sub	x8, x8, x9
000000000042ff24	lsr	x8, x8, #3
000000000042ff28	cmp	w8, #0x2
000000000042ff2c	b.lt	0x43011c
000000000042ff30	mov	w27, #0x0
000000000042ff34	cmp	w27, w21
000000000042ff38	b.ne	0x430028
000000000042ff3c	mov	w0, #0x1758
000000000042ff40	bl	0x5759bc ; symbol stub for: __Znwm
000000000042ff44	mov	x23, x0
000000000042ff48	ldr	x8, [x19, #0x70]
000000000042ff4c	ldr	x1, [x8, #0x8]
000000000042ff50	mov	x2, x19
000000000042ff54	bl	__ZN4PageC1EP11DocumentMacP7CDTable
; ... (truncated 553 instructions)
```

### `CDTable::AddRow(int, int, std::__1::vector<Page*, std::__1::allocator<Page*>>&, double)`

- **符号原名**：`__ZN7CDTable6AddRowEiiRNSt3__16vectorIP4PageNS0_9allocatorIS3_EEEEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：706 行

```asm
0000000000430888	sub	sp, sp, #0x1d0
000000000043088c	stp	d9, d8, [sp, #0x160]
0000000000430890	stp	x28, x27, [sp, #0x170]
0000000000430894	stp	x26, x25, [sp, #0x180]
0000000000430898	stp	x24, x23, [sp, #0x190]
000000000043089c	stp	x22, x21, [sp, #0x1a0]
00000000004308a0	stp	x20, x19, [sp, #0x1b0]
00000000004308a4	stp	x29, x30, [sp, #0x1c0]
00000000004308a8	add	x29, sp, #0x1c0
00000000004308ac	fmov	d8, d0
00000000004308b0	mov	x22, x3
00000000004308b4	mov	x20, x2
00000000004308b8	mov	x21, x1
00000000004308bc	mov	x19, x0
00000000004308c0	bl	__ZNK8CDObject14IsUndoDisabledEv
00000000004308c4	tbnz	w0, #0x0, 0x430914
00000000004308c8	mov	w0, #0x28
00000000004308cc	bl	0x5759bc ; symbol stub for: __Znwm
00000000004308d0	mov	x23, x0
00000000004308d4	ldr	x8, [x19, #0x70]
00000000004308d8	ldr	x1, [x8, #0x8]
00000000004308dc	mov	w2, #0xed
00000000004308e0	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000004308e4	adrp	x8, 631 ; 0x6a7000
00000000004308e8	add	x8, x8, #0x978
00000000004308ec	add	x8, x8, #0x10
00000000004308f0	str	x8, [x23]
00000000004308f4	str	x19, [x23, #0x18]
00000000004308f8	str	w21, [x23, #0x20]
00000000004308fc	ldr	x8, [x19]
0000000000430900	ldr	x8, [x8, #0x1c8]
0000000000430904	mov	x0, x19
0000000000430908	mov	x1, x23
000000000043090c	mov	w2, #0x1
0000000000430910	blr	x8
0000000000430914	str	w20, [sp, #0x4]
0000000000430918	fcmp	d8, #0.0
000000000043091c	b.hi	0x430944
0000000000430920	ldp	x9, x8, [x19, #0x108]
0000000000430924	ldur	d0, [x8, #-0x8]
0000000000430928	ldr	d1, [x9]
000000000043092c	fsub	d0, d0, d1
0000000000430930	sub	x8, x8, x9
0000000000430934	lsr	x8, x8, #3
0000000000430938	sub	w8, w8, #0x1
000000000043093c	scvtf	d1, w8
0000000000430940	fdiv	d8, d0, d1
0000000000430944	stp	xzr, xzr, [x29, #-0x80]
0000000000430948	stur	xzr, [x29, #-0x70]
000000000043094c	cmp	w21, #0x1
0000000000430950	b.lt	0x430a70
0000000000430954	mov	w24, #0x0
0000000000430958	sub	x8, x29, #0x80
000000000043095c	add	x23, x8, #0x10
0000000000430960	ldp	x9, x8, [x19, #0xf0]
0000000000430964	mov	x25, #0x7ffffffffffffff8
0000000000430968	mov	x26, #0x1fffffffffffffff
000000000043096c	sub	x10, x8, x9
0000000000430970	lsr	x10, x10, #3
0000000000430974	cmp	w10, #0x2
0000000000430978	b.lt	0x430a64
000000000043097c	mov	w27, #0x0
0000000000430980	sub	w10, w10, #0x1
0000000000430984	madd	w8, w10, w24, w27
0000000000430988	tbnz	w8, #0x1f, 0x4309a4
000000000043098c	ldp	x9, x10, [x19, #0x120]
0000000000430990	sub	x10, x10, x9
0000000000430994	cmp	x8, x10, asr #3
0000000000430998	b.hs	0x4309a4
000000000043099c	ldr	x28, [x9, x8, lsl #3]
00000000004309a0	b	0x4309a8
00000000004309a4	mov	x28, #0x0
00000000004309a8	ldp	x9, x8, [x29, #-0x78]
00000000004309ac	cmp	x9, x8
00000000004309b0	b.hs	0x4309c0
00000000004309b4	str	x28, [x9], #0x8
00000000004309b8	stur	x9, [x29, #-0x78]
00000000004309bc	b	0x430a48
00000000004309c0	ldur	x10, [x29, #-0x80]
00000000004309c4	sub	x9, x9, x10
00000000004309c8	asr	x20, x9, #3
00000000004309cc	add	x9, x20, #0x1
00000000004309d0	lsr	x11, x9, #61
00000000004309d4	cbnz	x11, 0x4312a4
00000000004309d8	sub	x8, x8, x10
00000000004309dc	asr	x10, x8, #2
00000000004309e0	cmp	x10, x9
00000000004309e4	csel	x9, x10, x9, hi
00000000004309e8	cmp	x8, x25
00000000004309ec	csel	x1, x9, x26, lo
00000000004309f0	cbz	x1, 0x430a00
00000000004309f4	mov	x0, x23
00000000004309f8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP4PageEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000004309fc	b	0x430a04
0000000000430a00	mov	x0, #0x0
0000000000430a04	add	x9, x0, x20, lsl #3
0000000000430a08	mov	x10, x9
0000000000430a0c	str	x28, [x10], #0x8
0000000000430a10	ldp	x11, x8, [x29, #-0x80]
0000000000430a14	cmp	x8, x11
0000000000430a18	b.eq	0x430a30
0000000000430a1c	ldr	x12, [x8, #-0x8]!
0000000000430a20	str	x12, [x9, #-0x8]!
0000000000430a24	cmp	x8, x11
0000000000430a28	b.ne	0x430a1c
0000000000430a2c	ldur	x8, [x29, #-0x80]
0000000000430a30	add	x11, x0, x1, lsl #3
0000000000430a34	stp	x9, x10, [x29, #-0x80]
0000000000430a38	stur	x11, [x29, #-0x70]
0000000000430a3c	cbz	x8, 0x430a48
0000000000430a40	mov	x0, x8
0000000000430a44	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000430a48	add	w27, w27, #0x1
0000000000430a4c	ldp	x9, x8, [x19, #0xf0]
0000000000430a50	sub	x10, x8, x9
0000000000430a54	lsr	x10, x10, #3
0000000000430a58	sub	w10, w10, #0x1
0000000000430a5c	cmp	w27, w10
0000000000430a60	b.lt	0x430984
0000000000430a64	add	w24, w24, #0x1
0000000000430a68	cmp	w24, w21
0000000000430a6c	b.ne	0x43096c
0000000000430a70	ldp	x24, x8, [x22]
0000000000430a74	cmp	x24, x8
0000000000430a78	b.eq	0x430b74
0000000000430a7c	sub	x8, x29, #0x80
0000000000430a80	add	x23, x8, #0x10
0000000000430a84	mov	x25, #0x7ffffffffffffff8
0000000000430a88	mov	x26, #0x1fffffffffffffff
0000000000430a8c	ldr	x27, [x24]
0000000000430a90	ldr	x20, [x27, #0x2b0]
0000000000430a94	mov	x0, x19
0000000000430a98	bl	__ZNK8CDObject8GetScaleEv
0000000000430a9c	ldr	d0, [x0, #0x8]
0000000000430aa0	ldr	d1, [x20, #0x8]
0000000000430aa4	fdiv	d1, d0, d1
0000000000430aa8	ldr	q2, [x20, #0x20]
0000000000430aac	fmul.2d	v2, v2, v1[0]
0000000000430ab0	str	q2, [x20, #0x20]
0000000000430ab4	ldr	d2, [x20, #0x30]
0000000000430ab8	fmul	d1, d1, d2
0000000000430abc	str	d1, [x20, #0x30]
0000000000430ac0	str	d0, [x20, #0x8]
0000000000430ac4	ldp	x8, x9, [x29, #-0x78]
0000000000430ac8	cmp	x8, x9
0000000000430acc	b.eq	0x430adc
0000000000430ad0	str	x27, [x8], #0x8
0000000000430ad4	stur	x8, [x29, #-0x78]
0000000000430ad8	b	0x430b60
0000000000430adc	ldur	x9, [x29, #-0x80]
0000000000430ae0	sub	x8, x8, x9
0000000000430ae4	asr	x20, x8, #3
0000000000430ae8	add	x9, x20, #0x1
0000000000430aec	lsr	x10, x9, #61
0000000000430af0	cbnz	x10, 0x4312c8
0000000000430af4	asr	x10, x8, #2
0000000000430af8	cmp	x10, x9
0000000000430afc	csel	x9, x10, x9, hi
0000000000430b00	cmp	x8, x25
0000000000430b04	csel	x1, x9, x26, lo
0000000000430b08	cbz	x1, 0x430b18
0000000000430b0c	mov	x0, x23
0000000000430b10	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP4PageEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000430b14	b	0x430b1c
0000000000430b18	mov	x0, #0x0
0000000000430b1c	add	x9, x0, x20, lsl #3
0000000000430b20	mov	x10, x9
0000000000430b24	str	x27, [x10], #0x8
0000000000430b28	ldp	x11, x8, [x29, #-0x80]
0000000000430b2c	cmp	x8, x11
0000000000430b30	b.eq	0x430b48
0000000000430b34	ldr	x12, [x8, #-0x8]!
0000000000430b38	str	x12, [x9, #-0x8]!
0000000000430b3c	cmp	x8, x11
0000000000430b40	b.ne	0x430b34
0000000000430b44	ldur	x8, [x29, #-0x80]
0000000000430b48	add	x11, x0, x1, lsl #3
0000000000430b4c	stp	x9, x10, [x29, #-0x80]
0000000000430b50	stur	x11, [x29, #-0x70]
0000000000430b54	cbz	x8, 0x430b60
0000000000430b58	mov	x0, x8
0000000000430b5c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000430b60	add	x24, x24, #0x8
0000000000430b64	ldr	x8, [x22, #0x8]
0000000000430b68	cmp	x24, x8
0000000000430b6c	b.ne	0x430a8c
0000000000430b70	b	0x430ca4
0000000000430b74	ldp	x9, x8, [x19, #0xf0]
0000000000430b78	sub	x8, x8, x9
0000000000430b7c	lsr	x8, x8, #3
0000000000430b80	cmp	w8, #0x2
0000000000430b84	b.lt	0x430ca4
0000000000430b88	mov	w24, #0x0
0000000000430b8c	sub	x8, x29, #0x80
0000000000430b90	add	x22, x8, #0x10
0000000000430b94	mov	x25, #0x7ffffffffffffff8
0000000000430b98	mov	x26, #0x1fffffffffffffff
0000000000430b9c	mov	w0, #0x1758
0000000000430ba0	bl	0x5759bc ; symbol stub for: __Znwm
0000000000430ba4	mov	x23, x0
0000000000430ba8	ldr	x8, [x19, #0x70]
0000000000430bac	ldr	x1, [x8, #0x8]
0000000000430bb0	mov	x2, x19
0000000000430bb4	bl	__ZN4PageC1EP11DocumentMacP7CDTable
0000000000430bb8	ldr	x20, [x23, #0x2b0]
0000000000430bbc	mov	x0, x19
0000000000430bc0	bl	__ZNK8CDObject8GetScaleEv
0000000000430bc4	ldr	d0, [x0, #0x8]
0000000000430bc8	ldr	d1, [x20, #0x8]
0000000000430bcc	fdiv	d1, d0, d1
0000000000430bd0	ldr	q2, [x20, #0x20]
0000000000430bd4	fmul.2d	v2, v2, v1[0]
0000000000430bd8	str	q2, [x20, #0x20]
0000000000430bdc	ldr	d2, [x20, #0x30]
0000000000430be0	fmul	d1, d1, d2
0000000000430be4	str	d1, [x20, #0x30]
0000000000430be8	str	d0, [x20, #0x8]
0000000000430bec	ldp	x8, x9, [x29, #-0x78]
0000000000430bf0	cmp	x8, x9
0000000000430bf4	b.eq	0x430c04
0000000000430bf8	str	x23, [x8], #0x8
0000000000430bfc	stur	x8, [x29, #-0x78]
0000000000430c00	b	0x430c88
0000000000430c04	ldur	x9, [x29, #-0x80]
0000000000430c08	sub	x8, x8, x9
0000000000430c0c	asr	x20, x8, #3
0000000000430c10	add	x9, x20, #0x1
0000000000430c14	lsr	x10, x9, #61
0000000000430c18	cbnz	x10, 0x4312e0
0000000000430c1c	asr	x10, x8, #2
0000000000430c20	cmp	x10, x9
0000000000430c24	csel	x9, x10, x9, hi
0000000000430c28	cmp	x8, x25
0000000000430c2c	csel	x1, x9, x26, lo
0000000000430c30	cbz	x1, 0x430c40
0000000000430c34	mov	x0, x22
0000000000430c38	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP4PageEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000430c3c	b	0x430c44
0000000000430c40	mov	x0, #0x0
0000000000430c44	add	x9, x0, x20, lsl #3
0000000000430c48	mov	x10, x9
0000000000430c4c	str	x23, [x10], #0x8
0000000000430c50	ldp	x11, x8, [x29, #-0x80]
0000000000430c54	cmp	x8, x11
0000000000430c58	b.eq	0x430c70
0000000000430c5c	ldr	x12, [x8, #-0x8]!
0000000000430c60	str	x12, [x9, #-0x8]!
0000000000430c64	cmp	x8, x11
0000000000430c68	b.ne	0x430c5c
0000000000430c6c	ldur	x8, [x29, #-0x80]
; ... (truncated 456 instructions)
```

### `CDTable::CDTable(Page const*)`

- **符号原名**：`__ZN7CDTableC2EPK4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：388 行

```asm
000000000042a8a0	sub	sp, sp, #0x70
000000000042a8a4	stp	x28, x27, [sp, #0x10]
000000000042a8a8	stp	x26, x25, [sp, #0x20]
000000000042a8ac	stp	x24, x23, [sp, #0x30]
000000000042a8b0	stp	x22, x21, [sp, #0x40]
000000000042a8b4	stp	x20, x19, [sp, #0x50]
000000000042a8b8	stp	x29, x30, [sp, #0x60]
000000000042a8bc	add	x29, sp, #0x60
000000000042a8c0	mov	x19, x0
000000000042a8c4	bl	__ZN8CDObjectC2EP4Page
000000000042a8c8	adrp	x8, 637 ; 0x6a7000
000000000042a8cc	add	x8, x8, #0x2f8
000000000042a8d0	str	x8, [x0]
000000000042a8d4	movi.2d	v0, #0000000000000000
000000000042a8d8	mov	x20, x0
000000000042a8dc	str	q0, [x20, #0xf0]!
000000000042a8e0	add	x21, x0, #0x108
000000000042a8e4	add	x22, x0, #0x120
000000000042a8e8	stp	q0, q0, [x0, #0x100]
000000000042a8ec	stp	q0, q0, [x0, #0x120]
000000000042a8f0	mov	w8, #0x1
000000000042a8f4	strb	w8, [x0, #0x150]
000000000042a8f8	add	x23, x0, #0x118
000000000042a8fc	str	q0, [x0, #0x140]
000000000042a900	mov	x0, x23
000000000042a904	mov	w1, #0x1
000000000042a908	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIdEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000042a90c	mov	x8, x0
000000000042a910	ldp	x0, x11, [x19, #0x108]
000000000042a914	add	x9, x8, x1, lsl #3
000000000042a918	mov	x10, x8
000000000042a91c	str	xzr, [x10], #0x8
000000000042a920	cmp	x11, x0
000000000042a924	b.eq	0x42a934
000000000042a928	ldr	d0, [x11, #-0x8]!
000000000042a92c	str	d0, [x8, #-0x8]!
000000000042a930	b	0x42a920
000000000042a934	stp	x8, x10, [x19, #0x108]
000000000042a938	str	x9, [x19, #0x118]
000000000042a93c	cbz	x0, 0x42a948
000000000042a940	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000042a944	ldp	x10, x9, [x19, #0x110]
000000000042a948	cmp	x10, x9
000000000042a94c	b.hs	0x42a964
000000000042a950	mov	x8, #0x3ff0000000000000
000000000042a954	str	x8, [x10], #0x8
000000000042a958	str	x10, [x19, #0x110]
000000000042a95c	mov	x11, x10
000000000042a960	b	0x42a9f4
000000000042a964	ldr	x0, [x21]
000000000042a968	sub	x8, x10, x0
000000000042a96c	asr	x24, x8, #3
000000000042a970	add	x8, x24, #0x1
000000000042a974	lsr	x11, x8, #61
000000000042a978	cbnz	x11, 0x42adfc
000000000042a97c	mov	x11, #0x7ffffffffffffff8
000000000042a980	sub	x9, x9, x0
000000000042a984	asr	x12, x9, #2
000000000042a988	cmp	x12, x8
000000000042a98c	csel	x8, x12, x8, hi
000000000042a990	cmp	x9, x11
000000000042a994	mov	x9, #0x1fffffffffffffff
000000000042a998	csel	x1, x8, x9, lo
000000000042a99c	cbz	x1, 0x42a9b4
000000000042a9a0	mov	x0, x23
000000000042a9a4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIdEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000042a9a8	mov	x8, x0
000000000042a9ac	ldp	x0, x10, [x19, #0x108]
000000000042a9b0	b	0x42a9b8
000000000042a9b4	mov	x8, #0x0
000000000042a9b8	add	x12, x8, x24, lsl #3
000000000042a9bc	add	x9, x8, x1, lsl #3
000000000042a9c0	mov	x8, #0x3ff0000000000000
000000000042a9c4	mov	x11, x12
000000000042a9c8	str	x8, [x11], #0x8
000000000042a9cc	cmp	x10, x0
000000000042a9d0	b.eq	0x42a9e0
000000000042a9d4	ldr	d0, [x10, #-0x8]!
000000000042a9d8	str	d0, [x12, #-0x8]!
000000000042a9dc	b	0x42a9cc
000000000042a9e0	stp	x12, x11, [x19, #0x108]
000000000042a9e4	str	x9, [x19, #0x118]
000000000042a9e8	cbz	x0, 0x42a9f4
000000000042a9ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000042a9f0	ldp	x11, x9, [x19, #0x110]
000000000042a9f4	cmp	x11, x9
000000000042a9f8	b.hs	0x42aa0c
000000000042a9fc	mov	x8, #0x4000000000000000
000000000042aa00	str	x8, [x11], #0x8
000000000042aa04	str	x11, [x19, #0x110]
000000000042aa08	b	0x42aa98
000000000042aa0c	ldr	x0, [x21]
000000000042aa10	sub	x8, x11, x0
000000000042aa14	asr	x24, x8, #3
000000000042aa18	add	x8, x24, #0x1
000000000042aa1c	lsr	x10, x8, #61
000000000042aa20	cbnz	x10, 0x42ae08
000000000042aa24	mov	x10, #0x7ffffffffffffff8
000000000042aa28	sub	x9, x9, x0
000000000042aa2c	asr	x12, x9, #2
000000000042aa30	cmp	x12, x8
000000000042aa34	csel	x8, x12, x8, hi
000000000042aa38	cmp	x9, x10
000000000042aa3c	mov	x9, #0x1fffffffffffffff
000000000042aa40	csel	x1, x8, x9, lo
000000000042aa44	cbz	x1, 0x42aa5c
000000000042aa48	mov	x0, x23
000000000042aa4c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIdEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000042aa50	mov	x8, x0
000000000042aa54	ldp	x0, x11, [x19, #0x108]
000000000042aa58	b	0x42aa60
000000000042aa5c	mov	x8, #0x0
000000000042aa60	add	x9, x8, x24, lsl #3
000000000042aa64	add	x8, x8, x1, lsl #3
000000000042aa68	mov	x12, #0x4000000000000000
000000000042aa6c	mov	x10, x9
000000000042aa70	str	x12, [x10], #0x8
000000000042aa74	cmp	x11, x0
000000000042aa78	b.eq	0x42aa88
000000000042aa7c	ldr	d0, [x11, #-0x8]!
000000000042aa80	str	d0, [x9, #-0x8]!
000000000042aa84	b	0x42aa74
000000000042aa88	stp	x9, x10, [x19, #0x108]
000000000042aa8c	str	x8, [x19, #0x118]
000000000042aa90	cbz	x0, 0x42aa98
000000000042aa94	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000042aa98	add	x23, x19, #0x100
000000000042aa9c	ldp	x10, x8, [x19, #0xf8]
000000000042aaa0	cmp	x10, x8
000000000042aaa4	b.hs	0x42aab8
000000000042aaa8	str	xzr, [x10], #0x8
000000000042aaac	str	x10, [x19, #0xf8]
000000000042aab0	mov	x9, x10
000000000042aab4	b	0x42ab44
000000000042aab8	ldr	x0, [x20]
000000000042aabc	sub	x9, x10, x0
000000000042aac0	asr	x24, x9, #3
000000000042aac4	add	x9, x24, #0x1
000000000042aac8	lsr	x11, x9, #61
000000000042aacc	cbnz	x11, 0x42ae14
000000000042aad0	mov	x11, #0x7ffffffffffffff8
000000000042aad4	sub	x8, x8, x0
000000000042aad8	asr	x12, x8, #2
000000000042aadc	cmp	x12, x9
000000000042aae0	csel	x9, x12, x9, hi
000000000042aae4	cmp	x8, x11
000000000042aae8	mov	x8, #0x1fffffffffffffff
000000000042aaec	csel	x1, x9, x8, lo
000000000042aaf0	cbz	x1, 0x42ab08
000000000042aaf4	mov	x0, x23
000000000042aaf8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIdEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000042aafc	mov	x8, x0
000000000042ab00	ldp	x0, x10, [x19, #0xf0]
000000000042ab04	b	0x42ab0c
000000000042ab08	mov	x8, #0x0
000000000042ab0c	add	x11, x8, x24, lsl #3
000000000042ab10	add	x8, x8, x1, lsl #3
000000000042ab14	mov	x9, x11
000000000042ab18	str	xzr, [x9], #0x8
000000000042ab1c	cmp	x10, x0
000000000042ab20	b.eq	0x42ab30
000000000042ab24	ldr	d0, [x10, #-0x8]!
000000000042ab28	str	d0, [x11, #-0x8]!
000000000042ab2c	b	0x42ab1c
000000000042ab30	stp	x11, x9, [x19, #0xf0]
000000000042ab34	str	x8, [x19, #0x100]
000000000042ab38	cbz	x0, 0x42ab44
000000000042ab3c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000042ab40	ldp	x9, x8, [x19, #0xf8]
000000000042ab44	cmp	x9, x8
000000000042ab48	b.hs	0x42ab60
000000000042ab4c	mov	x10, #0x3ff0000000000000
000000000042ab50	str	x10, [x9], #0x8
000000000042ab54	str	x9, [x19, #0xf8]
000000000042ab58	mov	x10, x9
000000000042ab5c	b	0x42abf0
000000000042ab60	ldr	x0, [x20]
000000000042ab64	sub	x10, x9, x0
000000000042ab68	asr	x24, x10, #3
000000000042ab6c	add	x10, x24, #0x1
000000000042ab70	lsr	x11, x10, #61
000000000042ab74	cbnz	x11, 0x42ae20
000000000042ab78	mov	x11, #0x7ffffffffffffff8
000000000042ab7c	sub	x8, x8, x0
000000000042ab80	asr	x12, x8, #2
000000000042ab84	cmp	x12, x10
000000000042ab88	csel	x10, x12, x10, hi
000000000042ab8c	cmp	x8, x11
000000000042ab90	mov	x8, #0x1fffffffffffffff
000000000042ab94	csel	x1, x10, x8, lo
000000000042ab98	cbz	x1, 0x42abb0
000000000042ab9c	mov	x0, x23
000000000042aba0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIdEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000042aba4	mov	x8, x0
000000000042aba8	ldp	x0, x9, [x19, #0xf0]
000000000042abac	b	0x42abb4
000000000042abb0	mov	x8, #0x0
000000000042abb4	add	x11, x8, x24, lsl #3
000000000042abb8	add	x8, x8, x1, lsl #3
000000000042abbc	mov	x12, #0x3ff0000000000000
000000000042abc0	mov	x10, x11
000000000042abc4	str	x12, [x10], #0x8
000000000042abc8	cmp	x9, x0
000000000042abcc	b.eq	0x42abdc
000000000042abd0	ldr	d0, [x9, #-0x8]!
000000000042abd4	str	d0, [x11, #-0x8]!
000000000042abd8	b	0x42abc8
000000000042abdc	stp	x11, x10, [x19, #0xf0]
000000000042abe0	str	x8, [x19, #0x100]
000000000042abe4	cbz	x0, 0x42abf0
000000000042abe8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000042abec	ldp	x10, x8, [x19, #0xf8]
000000000042abf0	cmp	x10, x8
000000000042abf4	b.hs	0x42ac08
000000000042abf8	mov	x8, #0x4000000000000000
000000000042abfc	str	x8, [x10], #0x8
000000000042ac00	str	x10, [x19, #0xf8]
000000000042ac04	b	0x42ac94
000000000042ac08	ldr	x0, [x20]
000000000042ac0c	sub	x9, x10, x0
000000000042ac10	asr	x24, x9, #3
000000000042ac14	add	x9, x24, #0x1
000000000042ac18	lsr	x11, x9, #61
000000000042ac1c	cbnz	x11, 0x42ae2c
000000000042ac20	mov	x11, #0x7ffffffffffffff8
000000000042ac24	sub	x8, x8, x0
000000000042ac28	asr	x12, x8, #2
000000000042ac2c	cmp	x12, x9
000000000042ac30	csel	x9, x12, x9, hi
000000000042ac34	cmp	x8, x11
000000000042ac38	mov	x8, #0x1fffffffffffffff
000000000042ac3c	csel	x1, x9, x8, lo
000000000042ac40	cbz	x1, 0x42ac58
000000000042ac44	mov	x0, x23
000000000042ac48	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIdEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000042ac4c	mov	x8, x0
000000000042ac50	ldp	x0, x10, [x19, #0xf0]
000000000042ac54	b	0x42ac5c
000000000042ac58	mov	x8, #0x0
000000000042ac5c	add	x9, x8, x24, lsl #3
000000000042ac60	add	x8, x8, x1, lsl #3
000000000042ac64	mov	x12, #0x4000000000000000
000000000042ac68	mov	x11, x9
000000000042ac6c	str	x12, [x11], #0x8
000000000042ac70	cmp	x10, x0
000000000042ac74	b.eq	0x42ac84
000000000042ac78	ldr	d0, [x10, #-0x8]!
000000000042ac7c	str	d0, [x9, #-0x8]!
000000000042ac80	b	0x42ac70
000000000042ac84	stp	x9, x11, [x19, #0xf0]
; ... (truncated 138 instructions)
```

### `CDTable::Flip(FlipType, cs::PointTemplate3D<double> const&, bool)`

- **符号原名**：`__ZN7CDTable4FlipE8FlipTypeRKN2cs15PointTemplate3DIdEEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：372 行

```asm
000000000042d930	sub	sp, sp, #0xb0
000000000042d934	stp	d9, d8, [sp, #0x40]
000000000042d938	stp	x28, x27, [sp, #0x50]
000000000042d93c	stp	x26, x25, [sp, #0x60]
000000000042d940	stp	x24, x23, [sp, #0x70]
000000000042d944	stp	x22, x21, [sp, #0x80]
000000000042d948	stp	x20, x19, [sp, #0x90]
000000000042d94c	stp	x29, x30, [sp, #0xa0]
000000000042d950	add	x29, sp, #0xa0
000000000042d954	mov	x19, x3
000000000042d958	mov	x20, x2
000000000042d95c	mov	x21, x1
000000000042d960	mov	x22, x0
000000000042d964	cbz	w1, 0x42da54
000000000042d968	stp	xzr, xzr, [sp, #0x20]
000000000042d96c	str	xzr, [sp, #0x30]
000000000042d970	ldp	x8, x9, [x22, #0x108]
000000000042d974	sub	x10, x9, x8
000000000042d978	cmp	x10, #0x9
000000000042d97c	b.lo	0x42db40
000000000042d980	add	x9, sp, #0x20
000000000042d984	add	x23, x9, #0x10
000000000042d988	mov	w24, #0x1
000000000042d98c	mov	x25, #0x7ffffffffffffff8
000000000042d990	mov	x26, #0x1fffffffffffffff
000000000042d994	add	x8, x8, x24, lsl #3
000000000042d998	ldp	d1, d0, [x8, #-0x8]
000000000042d99c	fsub	d8, d0, d1
000000000042d9a0	ldp	x9, x8, [sp, #0x28]
000000000042d9a4	cmp	x9, x8
000000000042d9a8	b.hs	0x42d9b8
000000000042d9ac	str	d8, [x9], #0x8
000000000042d9b0	str	x9, [sp, #0x28]
000000000042d9b4	b	0x42da38
000000000042d9b8	ldr	x0, [sp, #0x20]
000000000042d9bc	sub	x10, x9, x0
000000000042d9c0	asr	x27, x10, #3
000000000042d9c4	add	x10, x27, #0x1
000000000042d9c8	lsr	x11, x10, #61
000000000042d9cc	cbnz	x11, 0x42dec0
000000000042d9d0	sub	x8, x8, x0
000000000042d9d4	asr	x11, x8, #2
000000000042d9d8	cmp	x11, x10
000000000042d9dc	csel	x10, x11, x10, hi
000000000042d9e0	cmp	x8, x25
000000000042d9e4	csel	x1, x10, x26, lo
000000000042d9e8	cbz	x1, 0x42da00
000000000042d9ec	mov	x0, x23
000000000042d9f0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIdEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000042d9f4	mov	x8, x0
000000000042d9f8	ldp	x0, x9, [sp, #0x20]
000000000042d9fc	b	0x42da04
000000000042da00	mov	x8, #0x0
000000000042da04	add	x10, x8, x27, lsl #3
000000000042da08	mov	x11, x10
000000000042da0c	str	d8, [x11], #0x8
000000000042da10	cmp	x9, x0
000000000042da14	b.eq	0x42da24
000000000042da18	ldr	d0, [x9, #-0x8]!
000000000042da1c	str	d0, [x10, #-0x8]!
000000000042da20	b	0x42da10
000000000042da24	add	x8, x8, x1, lsl #3
000000000042da28	stp	x10, x11, [sp, #0x20]
000000000042da2c	str	x8, [sp, #0x30]
000000000042da30	cbz	x0, 0x42da38
000000000042da34	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000042da38	add	x24, x24, #0x1
000000000042da3c	ldp	x8, x9, [x22, #0x108]
000000000042da40	sub	x10, x9, x8
000000000042da44	asr	x10, x10, #3
000000000042da48	cmp	x10, x24
000000000042da4c	b.hi	0x42d994
000000000042da50	b	0x42db44
000000000042da54	stp	xzr, xzr, [sp, #0x20]
000000000042da58	str	xzr, [sp, #0x30]
000000000042da5c	ldp	x8, x9, [x22, #0xf0]
000000000042da60	sub	x10, x9, x8
000000000042da64	cmp	x10, #0x9
000000000042da68	b.lo	0x42dcbc
000000000042da6c	add	x9, sp, #0x20
000000000042da70	add	x23, x9, #0x10
000000000042da74	mov	w24, #0x1
000000000042da78	mov	x25, #0x7ffffffffffffff8
000000000042da7c	mov	x26, #0x1fffffffffffffff
000000000042da80	add	x8, x8, x24, lsl #3
000000000042da84	ldp	d1, d0, [x8, #-0x8]
000000000042da88	fsub	d8, d0, d1
000000000042da8c	ldp	x9, x8, [sp, #0x28]
000000000042da90	cmp	x9, x8
000000000042da94	b.hs	0x42daa4
000000000042da98	str	d8, [x9], #0x8
000000000042da9c	str	x9, [sp, #0x28]
000000000042daa0	b	0x42db24
000000000042daa4	ldr	x0, [sp, #0x20]
000000000042daa8	sub	x10, x9, x0
000000000042daac	asr	x27, x10, #3
000000000042dab0	add	x10, x27, #0x1
000000000042dab4	lsr	x11, x10, #61
000000000042dab8	cbnz	x11, 0x42decc
000000000042dabc	sub	x8, x8, x0
000000000042dac0	asr	x11, x8, #2
000000000042dac4	cmp	x11, x10
000000000042dac8	csel	x10, x11, x10, hi
000000000042dacc	cmp	x8, x25
000000000042dad0	csel	x1, x10, x26, lo
000000000042dad4	cbz	x1, 0x42daec
000000000042dad8	mov	x0, x23
000000000042dadc	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIdEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000042dae0	mov	x8, x0
000000000042dae4	ldp	x0, x9, [sp, #0x20]
000000000042dae8	b	0x42daf0
000000000042daec	mov	x8, #0x0
000000000042daf0	add	x10, x8, x27, lsl #3
000000000042daf4	mov	x11, x10
000000000042daf8	str	d8, [x11], #0x8
000000000042dafc	cmp	x9, x0
000000000042db00	b.eq	0x42db10
000000000042db04	ldr	d0, [x9, #-0x8]!
000000000042db08	str	d0, [x10, #-0x8]!
000000000042db0c	b	0x42dafc
000000000042db10	add	x8, x8, x1, lsl #3
000000000042db14	stp	x10, x11, [sp, #0x20]
000000000042db18	str	x8, [sp, #0x30]
000000000042db1c	cbz	x0, 0x42db24
000000000042db20	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000042db24	add	x24, x24, #0x1
000000000042db28	ldp	x8, x9, [x22, #0xf0]
000000000042db2c	sub	x10, x9, x8
000000000042db30	asr	x10, x10, #3
000000000042db34	cmp	x10, x24
000000000042db38	b.hi	0x42da80
000000000042db3c	b	0x42dcc0
000000000042db40	asr	x10, x10, #3
000000000042db44	cmp	x10, #0x2
000000000042db48	b.lo	0x42db74
000000000042db4c	ldr	x12, [sp, #0x28]
000000000042db50	mov	x11, x8
000000000042db54	ldr	d0, [x11], #0x8
000000000042db58	sub	x12, x12, #0x8
000000000042db5c	sub	x10, x10, #0x1
000000000042db60	ldr	d1, [x12], #-0x8
000000000042db64	fadd	d0, d0, d1
000000000042db68	str	d0, [x11], #0x8
000000000042db6c	subs	x10, x10, #0x1
000000000042db70	b.ne	0x42db60
000000000042db74	ldp	x12, x11, [x22, #0xf0]
000000000042db78	sub	x10, x11, x12
000000000042db7c	lsr	x10, x10, #3
000000000042db80	cmp	w10, #0x2
000000000042db84	b.lt	0x42de1c
000000000042db88	mov	w10, #0x0
000000000042db8c	sub	x13, x9, x8
000000000042db90	lsr	x13, x13, #3
000000000042db94	cmp	w13, #0x3
000000000042db98	b.lt	0x42dca0
000000000042db9c	mov	w11, #0x0
000000000042dba0	sub	w15, w13, #0x1
000000000042dba4	mov	w12, #-0x2
000000000042dba8	ldp	x14, x13, [x22, #0xf0]
000000000042dbac	sub	x13, x13, x14
000000000042dbb0	lsr	x13, x13, #3
000000000042dbb4	sub	w14, w13, #0x1
000000000042dbb8	madd	w16, w14, w11, w10
000000000042dbbc	tbnz	w16, #0x1f, 0x42dbd8
000000000042dbc0	ldp	x13, x17, [x22, #0x120]
000000000042dbc4	sub	x17, x17, x13
000000000042dbc8	cmp	x16, x17, asr #3
000000000042dbcc	b.hs	0x42dbd8
000000000042dbd0	ldr	x13, [x13, x16, lsl #3]
000000000042dbd4	b	0x42dbdc
000000000042dbd8	mov	x13, #0x0
000000000042dbdc	add	w15, w15, w12
000000000042dbe0	madd	w15, w14, w15, w14
000000000042dbe4	adds	w17, w15, w10
000000000042dbe8	b.mi	0x42dc08
000000000042dbec	ldp	x15, x0, [x22, #0x120]
000000000042dbf0	sub	x0, x0, x15
000000000042dbf4	cmp	x17, x0, asr #3
000000000042dbf8	b.hs	0x42dc18
000000000042dbfc	ldr	x17, [x15, x17, lsl #3]
000000000042dc00	tbz	w16, #0x1f, 0x42dc20
000000000042dc04	b	0x42dc4c
000000000042dc08	mov	x17, #0x0
000000000042dc0c	ldr	x15, [x22, #0x120]
000000000042dc10	tbz	w16, #0x1f, 0x42dc20
000000000042dc14	b	0x42dc4c
000000000042dc18	mov	x17, #0x0
000000000042dc1c	tbnz	w16, #0x1f, 0x42dc4c
000000000042dc20	ldr	x0, [x22, #0x128]
000000000042dc24	sub	x0, x0, x15
000000000042dc28	cmp	x16, x0, asr #3
000000000042dc2c	b.hs	0x42dc4c
000000000042dc30	str	x17, [x15, x16, lsl #3]
000000000042dc34	ldp	x8, x9, [x22, #0x108]
000000000042dc38	ldp	x16, x14, [x22, #0xf0]
000000000042dc3c	ldr	x15, [x22, #0x120]
000000000042dc40	sub	x14, x14, x16
000000000042dc44	lsr	x14, x14, #3
000000000042dc48	sub	w14, w14, #0x1
000000000042dc4c	sub	x16, x9, x8
000000000042dc50	lsr	x16, x16, #3
000000000042dc54	add	w16, w12, w16
000000000042dc58	madd	w14, w14, w16, w10
000000000042dc5c	tbnz	w14, #0x1f, 0x42dc78
000000000042dc60	ldr	x16, [x22, #0x128]
000000000042dc64	sub	x16, x16, x15
000000000042dc68	cmp	x14, x16, asr #3
000000000042dc6c	b.hs	0x42dc78
000000000042dc70	str	x13, [x15, x14, lsl #3]
000000000042dc74	ldp	x8, x9, [x22, #0x108]
000000000042dc78	add	w11, w11, #0x1
000000000042dc7c	sub	x13, x9, x8
000000000042dc80	lsr	x13, x13, #3
000000000042dc84	sub	w15, w13, #0x1
000000000042dc88	cmp	w15, #0x0
000000000042dc8c	csel	w13, w13, w15, lt
000000000042dc90	sub	w12, w12, #0x1
000000000042dc94	cmp	w11, w13, asr #1
000000000042dc98	b.lt	0x42dba8
000000000042dc9c	ldp	x12, x11, [x22, #0xf0]
000000000042dca0	add	w10, w10, #0x1
000000000042dca4	sub	x13, x11, x12
000000000042dca8	lsr	x13, x13, #3
000000000042dcac	sub	w13, w13, #0x1
000000000042dcb0	cmp	w10, w13
000000000042dcb4	b.lt	0x42db8c
000000000042dcb8	b	0x42de1c
000000000042dcbc	asr	x10, x10, #3
000000000042dcc0	cmp	x10, #0x2
000000000042dcc4	b.lo	0x42dcf0
000000000042dcc8	ldr	x12, [sp, #0x28]
000000000042dccc	mov	x11, x8
000000000042dcd0	ldr	d0, [x11], #0x8
000000000042dcd4	sub	x12, x12, #0x8
000000000042dcd8	sub	x10, x10, #0x1
000000000042dcdc	ldr	d1, [x12], #-0x8
000000000042dce0	fadd	d0, d0, d1
000000000042dce4	str	d0, [x11], #0x8
000000000042dce8	subs	x10, x10, #0x1
000000000042dcec	b.ne	0x42dcdc
000000000042dcf0	ldp	x13, x12, [x22, #0x108]
000000000042dcf4	sub	x10, x12, x13
000000000042dcf8	lsr	x10, x10, #3
000000000042dcfc	cmp	w10, #0x2
000000000042dd00	b.lt	0x42de1c
000000000042dd04	mov	w10, #0x0
000000000042dd08	mov	w11, #0x1
000000000042dd0c	sub	x14, x9, x8
000000000042dd10	lsr	x14, x14, #3
000000000042dd14	cmp	w14, #0x3
; ... (truncated 122 instructions)
```

### `CDTable::SelectCol(int, bool, bool)`

- **符号原名**：`__ZN7CDTable9SelectColEibb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：297 行

```asm
000000000042e720	stp	x24, x23, [sp, #-0x40]!
000000000042e724	stp	x22, x21, [sp, #0x10]
000000000042e728	stp	x20, x19, [sp, #0x20]
000000000042e72c	stp	x29, x30, [sp, #0x30]
000000000042e730	add	x29, sp, #0x30
000000000042e734	mov	x21, x3
000000000042e738	mov	x22, x2
000000000042e73c	mov	x20, x1
000000000042e740	mov	x19, x0
000000000042e744	ldr	x8, [x0, #0x70]
000000000042e748	ldr	x0, [x8, #0x8]
000000000042e74c	bl	__ZNK12DocumentBase11LassoedOnlyEv
000000000042e750	bl	__ZNK13CdLassoedOnly14GetPageOfLassoEv
000000000042e754	cbz	x0, 0x42e76c
000000000042e758	ldr	x8, [x19, #0x70]
000000000042e75c	cmp	x0, x8
000000000042e760	b.eq	0x42e76c
000000000042e764	ldr	x0, [x8, #0x8]
000000000042e768	bl	__ZN12DocumentBase14NothingLassoedEv
000000000042e76c	tbnz	w22, #0x0, 0x42e780
000000000042e770	tbnz	w21, #0x0, 0x42e780
000000000042e774	ldr	x8, [x19, #0x70]
000000000042e778	ldr	x0, [x8, #0x8]
000000000042e77c	bl	__ZN12DocumentBase14NothingLassoedEv
000000000042e780	ldp	x9, x8, [x19, #0x108]
000000000042e784	sub	x10, x8, x9
000000000042e788	lsr	x10, x10, #3
000000000042e78c	cmp	w10, #0x2
000000000042e790	b.lt	0x42e9dc
000000000042e794	mov	w24, #0x1
000000000042e798	sub	w8, w24, #0x1
000000000042e79c	ldp	x10, x9, [x19, #0xf0]
000000000042e7a0	sub	x9, x9, x10
000000000042e7a4	lsr	x9, x9, #3
000000000042e7a8	sub	w9, w9, #0x1
000000000042e7ac	madd	w1, w9, w8, w20
000000000042e7b0	ldr	x8, [x19]
000000000042e7b4	ldr	x8, [x8, #0x80]
000000000042e7b8	mov	x0, x19
000000000042e7bc	blr	x8
000000000042e7c0	mov	x23, x0
000000000042e7c4	ldp	x9, x8, [x19, #0x108]
000000000042e7c8	sub	x10, x8, x9
000000000042e7cc	lsr	x10, x10, #3
000000000042e7d0	sub	w10, w10, #0x1
000000000042e7d4	cmp	w24, w10
000000000042e7d8	b.ge	0x42e7e4
000000000042e7dc	add	w24, w24, #0x1
000000000042e7e0	tbnz	w23, #0x0, 0x42e798
000000000042e7e4	cbz	w22, 0x42e9e4
000000000042e7e8	cmp	w20, #0x1
000000000042e7ec	b.lt	0x42e878
000000000042e7f0	mov	w21, #0x0
000000000042e7f4	mov	w22, #0x0
000000000042e7f8	sub	x10, x8, x9
000000000042e7fc	lsr	x11, x10, #3
000000000042e800	eor	w10, w21, #0x1
000000000042e804	cmp	w11, #0x2
000000000042e808	b.lt	0x42e864
000000000042e80c	tbz	w10, #0x0, 0x42e864
000000000042e810	mov	w23, #0x1
000000000042e814	sub	w8, w23, #0x1
000000000042e818	ldp	x10, x9, [x19, #0xf0]
000000000042e81c	sub	x9, x9, x10
000000000042e820	lsr	x9, x9, #3
000000000042e824	sub	w9, w9, #0x1
000000000042e828	madd	w1, w9, w8, w22
000000000042e82c	ldr	x8, [x19]
000000000042e830	ldr	x8, [x8, #0x80]
000000000042e834	mov	x0, x19
000000000042e838	blr	x8
000000000042e83c	orr	w21, w0, w21
000000000042e840	ldp	x9, x8, [x19, #0x108]
000000000042e844	sub	x10, x8, x9
000000000042e848	lsr	x10, x10, #3
000000000042e84c	sub	w11, w10, #0x1
000000000042e850	eor	w10, w21, #0x1
000000000042e854	cmp	w23, w11
000000000042e858	b.ge	0x42e864
000000000042e85c	add	w23, w23, #0x1
000000000042e860	tbnz	w10, #0x0, 0x42e814
000000000042e864	add	w22, w22, #0x1
000000000042e868	cmp	w22, w20
000000000042e86c	b.ge	0x42e874
000000000042e870	tbnz	w10, #0x0, 0x42e7f8
000000000042e874	tbnz	w21, #0x0, 0x42ea88
000000000042e878	add	w21, w20, #0x1
000000000042e87c	ldp	x11, x10, [x19, #0xf0]
000000000042e880	sub	x12, x10, x11
000000000042e884	lsr	x12, x12, #3
000000000042e888	sub	w12, w12, #0x1
000000000042e88c	cmp	w21, w12
000000000042e890	b.ge	0x42ea88
000000000042e894	mov	w22, #0x0
000000000042e898	sub	x12, x8, x9
000000000042e89c	lsr	x13, x12, #3
000000000042e8a0	eor	w12, w22, #0x1
000000000042e8a4	cmp	w13, #0x2
000000000042e8a8	b.lt	0x42e908
000000000042e8ac	tbz	w12, #0x0, 0x42e908
000000000042e8b0	mov	w23, #0x1
000000000042e8b4	sub	w8, w23, #0x1
000000000042e8b8	ldp	x10, x9, [x19, #0xf0]
000000000042e8bc	sub	x9, x9, x10
000000000042e8c0	lsr	x9, x9, #3
000000000042e8c4	sub	w9, w9, #0x1
000000000042e8c8	madd	w1, w9, w8, w21
000000000042e8cc	ldr	x8, [x19]
000000000042e8d0	ldr	x8, [x8, #0x80]
000000000042e8d4	mov	x0, x19
000000000042e8d8	blr	x8
000000000042e8dc	orr	w22, w0, w22
000000000042e8e0	ldp	x9, x8, [x19, #0x108]
000000000042e8e4	sub	x10, x8, x9
000000000042e8e8	lsr	x10, x10, #3
000000000042e8ec	sub	w10, w10, #0x1
000000000042e8f0	eor	w12, w22, #0x1
000000000042e8f4	cmp	w23, w10
000000000042e8f8	b.ge	0x42e904
000000000042e8fc	add	w23, w23, #0x1
000000000042e900	tbnz	w12, #0x0, 0x42e8b4
000000000042e904	ldp	x11, x10, [x19, #0xf0]
000000000042e908	add	w21, w21, #0x1
000000000042e90c	sub	x13, x10, x11
000000000042e910	lsr	x13, x13, #3
000000000042e914	sub	w13, w13, #0x1
000000000042e918	cmp	w21, w13
000000000042e91c	b.ge	0x42e924
000000000042e920	tbnz	w12, #0x0, 0x42e898
000000000042e924	tbz	w22, #0x0, 0x42ea88
000000000042e928	cmp	w13, w20
000000000042e92c	b.le	0x42ebac
000000000042e930	mov	w21, #0x0
000000000042e934	sub	x12, x8, x9
000000000042e938	lsr	x12, x12, #3
000000000042e93c	cmp	w12, #0x2
000000000042e940	b.lt	0x42e9bc
000000000042e944	mov	w22, #0x0
000000000042e948	ldp	x9, x8, [x19, #0xf0]
000000000042e94c	sub	x8, x8, x9
000000000042e950	lsr	x8, x8, #3
000000000042e954	sub	w8, w8, #0x1
000000000042e958	madd	w1, w8, w22, w20
000000000042e95c	ldr	x8, [x19]
000000000042e960	ldr	x8, [x8, #0x80]
000000000042e964	mov	x0, x19
000000000042e968	blr	x8
000000000042e96c	tbz	w0, #0x0, 0x42e978
000000000042e970	mov	w21, #0x1
000000000042e974	b	0x42e99c
000000000042e978	ldp	x9, x8, [x19, #0xf0]
000000000042e97c	sub	x8, x8, x9
000000000042e980	lsr	x8, x8, #3
000000000042e984	sub	w8, w8, #0x1
000000000042e988	madd	w1, w8, w22, w20
000000000042e98c	ldr	x8, [x19]
000000000042e990	ldr	x8, [x8, #0xf0]
000000000042e994	mov	x0, x19
000000000042e998	blr	x8
000000000042e99c	add	w22, w22, #0x1
000000000042e9a0	ldp	x9, x8, [x19, #0x108]
000000000042e9a4	sub	x10, x8, x9
000000000042e9a8	lsr	x10, x10, #3
000000000042e9ac	sub	w10, w10, #0x1
000000000042e9b0	cmp	w22, w10
000000000042e9b4	b.lt	0x42e948
000000000042e9b8	ldp	x11, x10, [x19, #0xf0]
000000000042e9bc	add	w20, w20, #0x1
000000000042e9c0	sub	x12, x10, x11
000000000042e9c4	lsr	x12, x12, #3
000000000042e9c8	sub	w12, w12, #0x1
000000000042e9cc	cmp	w20, w12
000000000042e9d0	b.ge	0x42ebac
000000000042e9d4	tbz	w21, #0x0, 0x42e934
000000000042e9d8	b	0x42ebac
000000000042e9dc	mov	w23, #0x1
000000000042e9e0	cbnz	w22, 0x42e7e8
000000000042e9e4	cbz	w21, 0x42eb24
000000000042e9e8	sub	x8, x8, x9
000000000042e9ec	lsr	x8, x8, #3
000000000042e9f0	cmp	w8, #0x2
000000000042e9f4	b.lt	0x42ebac
000000000042e9f8	mov	w21, #0x0
000000000042e9fc	mov	w22, #0xf0
000000000042ea00	mov	w24, #0xf8
000000000042ea04	ldp	x9, x8, [x19, #0xf0]
000000000042ea08	sub	x8, x8, x9
000000000042ea0c	lsr	x8, x8, #3
000000000042ea10	sub	w8, w8, #0x1
000000000042ea14	madd	w1, w8, w21, w20
000000000042ea18	ldr	x8, [x19]
000000000042ea1c	ldr	x8, [x8, #0x80]
000000000042ea20	mov	x0, x19
000000000042ea24	blr	x8
000000000042ea28	orr	w8, w0, w23
000000000042ea2c	eor	w9, w8, #0x1
000000000042ea30	orr	w9, w9, w23
000000000042ea34	cmp	w9, #0x1
000000000042ea38	b.ne	0x42ea68
000000000042ea3c	cmp	w8, #0x0
000000000042ea40	csel	x8, x24, x22, ne
000000000042ea44	ldp	x10, x9, [x19, #0xf0]
000000000042ea48	sub	x9, x9, x10
000000000042ea4c	lsr	x9, x9, #3
000000000042ea50	sub	w9, w9, #0x1
000000000042ea54	madd	w1, w9, w21, w20
000000000042ea58	ldr	x9, [x19]
000000000042ea5c	ldr	x8, [x9, x8]
000000000042ea60	mov	x0, x19
000000000042ea64	blr	x8
000000000042ea68	add	w21, w21, #0x1
000000000042ea6c	ldp	x9, x8, [x19, #0x108]
000000000042ea70	sub	x8, x8, x9
000000000042ea74	lsr	x8, x8, #3
000000000042ea78	sub	w8, w8, #0x1
000000000042ea7c	cmp	w21, w8
000000000042ea80	b.lt	0x42ea04
000000000042ea84	b	0x42ebac
000000000042ea88	tbnz	w20, #0x1f, 0x42ebac
000000000042ea8c	mov	w21, #0x0
000000000042ea90	sub	x10, x8, x9
000000000042ea94	lsr	x10, x10, #3
000000000042ea98	cmp	w10, #0x2
000000000042ea9c	b.lt	0x42eb14
000000000042eaa0	mov	w22, #0x0
000000000042eaa4	ldp	x9, x8, [x19, #0xf0]
000000000042eaa8	sub	x8, x8, x9
000000000042eaac	lsr	x8, x8, #3
000000000042eab0	sub	w8, w8, #0x1
000000000042eab4	madd	w1, w8, w22, w20
000000000042eab8	ldr	x8, [x19]
000000000042eabc	ldr	x8, [x8, #0x80]
000000000042eac0	mov	x0, x19
000000000042eac4	blr	x8
000000000042eac8	tbz	w0, #0x0, 0x42ead4
000000000042eacc	mov	w21, #0x1
000000000042ead0	b	0x42eaf8
000000000042ead4	ldp	x9, x8, [x19, #0xf0]
000000000042ead8	sub	x8, x8, x9
000000000042eadc	lsr	x8, x8, #3
000000000042eae0	sub	w8, w8, #0x1
000000000042eae4	madd	w1, w8, w22, w20
000000000042eae8	ldr	x8, [x19]
000000000042eaec	ldr	x8, [x8, #0xf0]
000000000042eaf0	mov	x0, x19
000000000042eaf4	blr	x8
000000000042eaf8	add	w22, w22, #0x1
000000000042eafc	ldp	x9, x8, [x19, #0x108]
000000000042eb00	sub	x10, x8, x9
000000000042eb04	lsr	x10, x10, #3
; ... (truncated 47 instructions)
```

### `CDTable::SizeToFit()`

- **符号原名**：`__ZN7CDTable9SizeToFitEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：286 行

```asm
0000000000432eac	sub	sp, sp, #0xe0
0000000000432eb0	stp	d11, d10, [sp, #0x70]
0000000000432eb4	stp	d9, d8, [sp, #0x80]
0000000000432eb8	stp	x26, x25, [sp, #0x90]
0000000000432ebc	stp	x24, x23, [sp, #0xa0]
0000000000432ec0	stp	x22, x21, [sp, #0xb0]
0000000000432ec4	stp	x20, x19, [sp, #0xc0]
0000000000432ec8	stp	x29, x30, [sp, #0xd0]
0000000000432ecc	add	x29, sp, #0xd0
0000000000432ed0	mov	x19, x0
0000000000432ed4	ldr	x0, [x0, #0x70]
0000000000432ed8	bl	__ZN4Page13ModifiedLassoEv
0000000000432edc	stp	xzr, xzr, [sp, #0x58]
0000000000432ee0	str	xzr, [sp, #0x68]
0000000000432ee4	stp	xzr, xzr, [sp, #0x40]
0000000000432ee8	str	xzr, [sp, #0x50]
0000000000432eec	ldp	x9, x8, [x19, #0xf0]
0000000000432ef0	sub	x8, x8, x9
0000000000432ef4	mov	x20, #-0x100000000
0000000000432ef8	add	x8, x20, x8, lsl #29
0000000000432efc	asr	x2, x8, #32
0000000000432f00	str	xzr, [sp, #0x20]
0000000000432f04	add	x0, sp, #0x58
0000000000432f08	add	x3, sp, #0x20
0000000000432f0c	mov	x1, #0x0
0000000000432f10	bl	__ZNSt3__16vectorIdNS_9allocatorIdEEE6insertENS_11__wrap_iterIPKdEEmRS5_
0000000000432f14	ldp	x9, x8, [x19, #0x108]
0000000000432f18	sub	x8, x8, x9
0000000000432f1c	add	x8, x20, x8, lsl #29
0000000000432f20	asr	x2, x8, #32
0000000000432f24	str	xzr, [sp, #0x20]
0000000000432f28	add	x0, sp, #0x40
0000000000432f2c	add	x3, sp, #0x20
0000000000432f30	mov	x1, #0x0
0000000000432f34	bl	__ZNSt3__16vectorIdNS_9allocatorIdEEE6insertENS_11__wrap_iterIPKdEEmRS5_
0000000000432f38	ldr	x8, [x19]
0000000000432f3c	ldr	x8, [x8, #0xd8]
0000000000432f40	mov	x0, x19
0000000000432f44	blr	x8
0000000000432f48	mov	x1, x0
0000000000432f4c	add	x0, sp, #0x20
0000000000432f50	bl	__ZN8SubIndexC2ERKS_
0000000000432f54	mov	x0, x19
0000000000432f58	bl	__ZNK8CDObject17GetPropClipMarginEv
0000000000432f5c	ldp	x10, x8, [x19, #0x108]
0000000000432f60	sub	x9, x8, x10
0000000000432f64	lsr	x9, x9, #3
0000000000432f68	cmp	w9, #0x2
0000000000432f6c	b.lt	0x433180
0000000000432f70	mov	x20, #0x0
0000000000432f74	fmov	d1, #4.00000000
0000000000432f78	fmul	d8, d0, d1
0000000000432f7c	add	x9, sp, #0x20
0000000000432f80	add	x21, x9, #0x8
0000000000432f84	ldp	x11, x9, [x19, #0xf0]
0000000000432f88	fmov	d9, #2.00000000
0000000000432f8c	mov	w22, #0xb1
0000000000432f90	mov	w23, #0xb4
0000000000432f94	mov	x24, #-0x100000000
0000000000432f98	sub	x12, x9, x11
0000000000432f9c	lsr	x12, x12, #3
0000000000432fa0	cmp	w12, #0x2
0000000000432fa4	b.lt	0x43316c
0000000000432fa8	mov	x25, #0x0
0000000000432fac	sub	w8, w12, #0x1
0000000000432fb0	ldrb	w9, [sp, #0x38]
0000000000432fb4	madd	w8, w8, w20, w25
0000000000432fb8	cbz	w9, 0x432fe0
0000000000432fbc	tbnz	w8, #0x1f, 0x433048
0000000000432fc0	ldr	x9, [x19, #0x120]
0000000000432fc4	ldr	x8, [x9, w8, uxtw #3]
0000000000432fc8	ldr	w9, [x8, #0x288]
0000000000432fcc	sub	w9, w9, #0xb3
0000000000432fd0	cmp	w9, #0x3
0000000000432fd4	b.lo	0x43304c
0000000000432fd8	str	w23, [x8, #0x288]
0000000000432fdc	b	0x43304c
0000000000432fe0	ldr	x12, [sp, #0x28]
0000000000432fe4	cbz	x12, 0x43302c
0000000000432fe8	mov	x13, x21
0000000000432fec	mov	x9, x12
0000000000432ff0	mov	x10, x13
0000000000432ff4	ldr	w11, [x12, #0x1c]
0000000000432ff8	add	x12, x12, #0x8
0000000000432ffc	cmp	w11, w8
0000000000433000	csel	x12, x12, x9, lt
0000000000433004	csel	x13, x13, x9, lt
0000000000433008	ldr	x12, [x12]
000000000043300c	cbnz	x12, 0x432fec
0000000000433010	cmp	x13, x21
0000000000433014	b.eq	0x43302c
0000000000433018	cmp	w11, w8
000000000043301c	csel	x9, x10, x9, lt
0000000000433020	ldr	w9, [x9, #0x1c]
0000000000433024	cmp	w9, w8
0000000000433028	b.le	0x432fbc
000000000043302c	tbnz	w8, #0x1f, 0x4330c4
0000000000433030	ldp	x9, x10, [x19, #0x120]
0000000000433034	sub	x10, x10, x9
0000000000433038	cmp	x8, x10, asr #3
000000000043303c	b.hs	0x4330c4
0000000000433040	ldr	x0, [x9, x8, lsl #3]
0000000000433044	b	0x4330c8
0000000000433048	mov	x8, #0x0
000000000043304c	add	x0, x8, #0x518
0000000000433050	mov	x8, sp
0000000000433054	bl	__ZNK11CdSelection23GetObjectsLogicalBoundsEv
0000000000433058	ldp	x9, x8, [x19, #0xf0]
000000000043305c	sub	x8, x8, x9
0000000000433060	lsr	x8, x8, #3
0000000000433064	sub	w8, w8, #0x1
0000000000433068	madd	w8, w8, w20, w25
000000000043306c	tbnz	w8, #0x1f, 0x433090
0000000000433070	ldr	x9, [x19, #0x120]
0000000000433074	ldr	x8, [x9, w8, uxtw #3]
0000000000433078	ldr	w9, [x8, #0x28c]
000000000043307c	sub	w9, w9, #0xb0
0000000000433080	cmp	w9, #0x3
0000000000433084	b.lo	0x433094
0000000000433088	str	w22, [x8, #0x28c]
000000000043308c	b	0x433094
0000000000433090	mov	x8, #0x0
0000000000433094	ldr	d10, [sp, #0x10]
0000000000433098	ldr	d11, [sp]
000000000043309c	add	x0, x8, #0x518
00000000004330a0	mov	x8, sp
00000000004330a4	bl	__ZNK11CdSelection23GetObjectsLogicalBoundsEv
00000000004330a8	fsub	d0, d10, d11
00000000004330ac	fmadd	d0, d8, d9, d0
00000000004330b0	ldr	d1, [sp, #0x18]
00000000004330b4	ldr	d2, [sp, #0x8]
00000000004330b8	fsub	d1, d1, d2
00000000004330bc	fmadd	d1, d8, d9, d1
00000000004330c0	b	0x433124
00000000004330c4	mov	x0, #0x0
00000000004330c8	mov	x8, sp
00000000004330cc	bl	__ZNK4Page28GetPageInternRectInOwnCoordsEv
00000000004330d0	ldp	x9, x8, [x19, #0xf0]
00000000004330d4	sub	x8, x8, x9
00000000004330d8	lsr	x8, x8, #3
00000000004330dc	sub	w8, w8, #0x1
00000000004330e0	madd	w8, w8, w20, w25
00000000004330e4	tbnz	w8, #0x1f, 0x433100
00000000004330e8	ldp	x9, x10, [x19, #0x120]
00000000004330ec	sub	x10, x10, x9
00000000004330f0	cmp	x8, x10, asr #3
00000000004330f4	b.hs	0x433100
00000000004330f8	ldr	x0, [x9, x8, lsl #3]
00000000004330fc	b	0x433104
0000000000433100	mov	x0, #0x0
0000000000433104	ldr	d10, [sp, #0x10]
0000000000433108	ldr	d11, [sp]
000000000043310c	mov	x8, sp
0000000000433110	bl	__ZNK4Page28GetPageInternRectInOwnCoordsEv
0000000000433114	fsub	d0, d10, d11
0000000000433118	ldr	d1, [sp, #0x18]
000000000043311c	ldr	d2, [sp, #0x8]
0000000000433120	fsub	d1, d1, d2
0000000000433124	ldr	x8, [sp, #0x40]
0000000000433128	ldr	d2, [x8, x20, lsl #3]
000000000043312c	fcmp	d2, d0
0000000000433130	fcsel	d0, d0, d2, mi
0000000000433134	str	d0, [x8, x20, lsl #3]
0000000000433138	ldr	x8, [sp, #0x58]
000000000043313c	ldr	d0, [x8, x25, lsl #3]
0000000000433140	fcmp	d0, d1
0000000000433144	fcsel	d0, d1, d0, mi
0000000000433148	str	d0, [x8, x25, lsl #3]
000000000043314c	add	x25, x25, #0x1
0000000000433150	ldp	x11, x9, [x19, #0xf0]
0000000000433154	sub	x8, x9, x11
0000000000433158	lsr	x8, x8, #3
000000000043315c	sub	w8, w8, #0x1
0000000000433160	cmp	x25, w8, sxtw
0000000000433164	b.lt	0x432fb0
0000000000433168	ldp	x10, x8, [x19, #0x108]
000000000043316c	add	x20, x20, #0x1
0000000000433170	sub	x12, x8, x10
0000000000433174	add	x12, x24, x12, lsl #29
0000000000433178	cmp	x20, x12, asr #32
000000000043317c	b.lt	0x432f98
0000000000433180	mov	w0, #0x78
0000000000433184	bl	0x5759bc ; symbol stub for: __Znwm
0000000000433188	mov	x20, x0
000000000043318c	mov	x1, x19
0000000000433190	bl	__ZN18UndoTransformTableC2EP7CDTable
0000000000433194	ldr	x8, [x19]
0000000000433198	ldr	x8, [x8, #0x1c8]
000000000043319c	mov	x0, x19
00000000004331a0	mov	x1, x20
00000000004331a4	mov	w2, #0x1
00000000004331a8	blr	x8
00000000004331ac	ldp	x8, x9, [x19, #0x108]
00000000004331b0	sub	x9, x9, x8
00000000004331b4	lsr	x9, x9, #3
00000000004331b8	cmp	w9, #0x2
00000000004331bc	b.lt	0x4331e0
00000000004331c0	sub	w9, w9, #0x1
00000000004331c4	ldr	x10, [sp, #0x40]
00000000004331c8	ldr	d0, [x8], #0x8
00000000004331cc	ldr	d1, [x10], #0x8
00000000004331d0	fadd	d0, d0, d1
00000000004331d4	str	d0, [x8], #0x8
00000000004331d8	subs	x9, x9, #0x1
00000000004331dc	b.ne	0x4331cc
00000000004331e0	ldp	x8, x9, [x19, #0xf0]
00000000004331e4	sub	x9, x9, x8
00000000004331e8	lsr	x9, x9, #3
00000000004331ec	cmp	w9, #0x2
00000000004331f0	b.lt	0x433214
00000000004331f4	sub	w9, w9, #0x1
00000000004331f8	ldr	x10, [sp, #0x58]
00000000004331fc	ldr	d0, [x8], #0x8
0000000000433200	ldr	d1, [x10], #0x8
0000000000433204	fadd	d0, d0, d1
0000000000433208	str	d0, [x8], #0x8
000000000043320c	subs	x9, x9, #0x1
0000000000433210	b.ne	0x433200
0000000000433214	mov	x0, x19
0000000000433218	mov	w1, #0x0
000000000043321c	bl	__ZN7CDTable23UpdatePageBoundingBoxesEb
0000000000433220	ldr	x8, [x19]
0000000000433224	ldr	x8, [x8, #0xb0]
0000000000433228	mov	x0, x19
000000000043322c	blr	x8
0000000000433230	ldr	x0, [x19, #0x70]
0000000000433234	bl	__ZN4Page13ModifiedLassoEv
0000000000433238	ldr	x8, [x19, #0x70]
000000000043323c	ldr	x0, [x8, #0x8]
0000000000433240	ldr	x8, [x0]
0000000000433244	ldr	x8, [x8, #0xe0]
0000000000433248	blr	x8
000000000043324c	ldr	x8, [x19, #0x70]
0000000000433250	ldr	x0, [x8, #0x8]
0000000000433254	ldr	x8, [x0]
0000000000433258	ldr	x8, [x8, #0x120]
000000000043325c	blr	x8
0000000000433260	ldr	x8, [x19, #0x70]
0000000000433264	add	x0, x8, #0x518
0000000000433268	bl	__ZNK12CdAllObjects10InvalidateEv
000000000043326c	ldr	x1, [sp, #0x28]
0000000000433270	add	x0, sp, #0x20
0000000000433274	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
0000000000433278	ldr	x0, [sp, #0x40]
000000000043327c	cbz	x0, 0x433288
0000000000433280	str	x0, [sp, #0x48]
0000000000433284	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000433288	ldr	x0, [sp, #0x58]
000000000043328c	cbz	x0, 0x433298
0000000000433290	str	x0, [sp, #0x60]
; ... (truncated 36 instructions)
```

### `CDTable::Draw(CwPortBase&, DrawOptions const&) const`

- **符号原名**：`__ZNK7CDTable4DrawER10CwPortBaseRK11DrawOptions`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：280 行

```asm
000000000042b44c	sub	sp, sp, #0xe0
000000000042b450	stp	d13, d12, [sp, #0x60]
000000000042b454	stp	d11, d10, [sp, #0x70]
000000000042b458	stp	d9, d8, [sp, #0x80]
000000000042b45c	stp	x26, x25, [sp, #0x90]
000000000042b460	stp	x24, x23, [sp, #0xa0]
000000000042b464	stp	x22, x21, [sp, #0xb0]
000000000042b468	stp	x20, x19, [sp, #0xc0]
000000000042b46c	stp	x29, x30, [sp, #0xd0]
000000000042b470	add	x29, sp, #0xd0
000000000042b474	mov	x21, x2
000000000042b478	mov	x19, x1
000000000042b47c	mov	x20, x0
000000000042b480	ldr	x8, [x0]
000000000042b484	ldr	x8, [x8, #0xc0]
000000000042b488	blr	x8
000000000042b48c	cbz	w0, 0x42b81c
000000000042b490	ldp	x9, x8, [x20, #0x108]
000000000042b494	sub	x10, x8, x9
000000000042b498	cmp	x10, #0x8
000000000042b49c	b.eq	0x42b81c
000000000042b4a0	mov	x24, #0x0
000000000042b4a4	ldp	x11, x10, [x20, #0xf0]
000000000042b4a8	sub	x12, x10, x11
000000000042b4ac	cmp	x12, #0x8
000000000042b4b0	b.eq	0x42b640
000000000042b4b4	mov	x25, #0x0
000000000042b4b8	sub	x8, x10, x11
000000000042b4bc	lsr	x8, x8, #3
000000000042b4c0	sub	w8, w8, #0x1
000000000042b4c4	mul	w8, w24, w8
000000000042b4c8	add	x8, x25, x8
000000000042b4cc	tbnz	w8, #0x1f, 0x42b4ec
000000000042b4d0	and	x8, x8, #0xffffffff
000000000042b4d4	ldp	x9, x10, [x20, #0x120]
000000000042b4d8	sub	x10, x10, x9
000000000042b4dc	cmp	x8, x10, asr #3
000000000042b4e0	b.hs	0x42b4ec
000000000042b4e4	ldr	x23, [x9, x8, lsl #3]
000000000042b4e8	b	0x42b4f0
000000000042b4ec	mov	x23, #0x0
000000000042b4f0	add	x8, sp, #0x8
000000000042b4f4	mov	x0, x23
000000000042b4f8	bl	__ZNK4Page10GetCurRectEv
000000000042b4fc	mov	w0, #0x8
000000000042b500	bl	0x5759bc ; symbol stub for: __Znwm
000000000042b504	mov	x22, x0
000000000042b508	mov	x1, x19
000000000042b50c	bl	__ZN17ClipRegionRestoreC1EP10CwPortBase
000000000042b510	ldr	x8, [x19]
000000000042b514	ldr	x9, [x8, #0x48]
000000000042b518	add	x8, sp, #0x50
000000000042b51c	mov	x0, x19
000000000042b520	blr	x9
000000000042b524	ldr	w8, [sp, #0x5c]
000000000042b528	ldr	w9, [sp, #0x54]
000000000042b52c	cmp	w8, w9
000000000042b530	b.eq	0x42b568
000000000042b534	ldr	w10, [sp, #0x58]
000000000042b538	ldr	w11, [sp, #0x50]
000000000042b53c	cmp	w10, w11
000000000042b540	b.eq	0x42b568
000000000042b544	fmov	s0, w11
000000000042b548	mov.s	v0[1], w9
000000000042b54c	ldp	d1, d2, [sp, #0x8]
000000000042b550	smax.2s	v0, v1, v0
000000000042b554	fmov	s1, w10
000000000042b558	mov.s	v1[1], w8
000000000042b55c	smin.2s	v1, v2, v1
000000000042b560	smax.2s	v1, v1, v0
000000000042b564	stp	d0, d1, [sp, #0x8]
000000000042b568	ldr	w8, [sp, #0x14]
000000000042b56c	ldr	w9, [sp, #0xc]
000000000042b570	cmp	w8, w9
000000000042b574	b.eq	0x42b614
000000000042b578	ldr	w8, [sp, #0x10]
000000000042b57c	ldr	w9, [sp, #0x8]
000000000042b580	cmp	w8, w9
000000000042b584	b.eq	0x42b614
000000000042b588	ldr	x8, [x19]
000000000042b58c	ldr	x8, [x8, #0x58]
000000000042b590	add	x1, sp, #0x8
000000000042b594	mov	x0, x19
000000000042b598	blr	x8
000000000042b59c	add	x0, sp, #0x30
000000000042b5a0	mov	x1, x19
000000000042b5a4	bl	__ZN15PenStateRestoreC1EP10CwPortBase
000000000042b5a8	add	x1, x23, #0xcc8
000000000042b5ac	ldr	x8, [x19]
000000000042b5b0	ldr	x8, [x8, #0x180]
000000000042b5b4	mov	x0, x19
000000000042b5b8	blr	x8
000000000042b5bc	add	x8, sp, #0x20
000000000042b5c0	mov	x0, x23
000000000042b5c4	bl	__ZNK4Page10GetCurRectEv
000000000042b5c8	ldr	x8, [x19]
000000000042b5cc	ldr	x8, [x8, #0x1b0]
000000000042b5d0	add	x1, sp, #0x20
000000000042b5d4	mov	x0, x19
000000000042b5d8	blr	x8
000000000042b5dc	ldr	x26, [x23, #0x2b0]
000000000042b5e0	add	x8, sp, #0x20
000000000042b5e4	mov	x0, x23
000000000042b5e8	bl	__ZNK4Page15GetPagePositionEv
000000000042b5ec	ldr	d0, [sp, #0x20]
000000000042b5f0	str	d0, [x26, #0x10]
000000000042b5f4	ldr	w8, [sp, #0x28]
000000000042b5f8	str	w8, [x26, #0x18]
000000000042b5fc	mov	x0, x23
000000000042b600	mov	x1, x19
000000000042b604	mov	x2, x21
000000000042b608	bl	__ZN4Page14DrawAllObjectsER10CwPortBaseRK11DrawOptions
000000000042b60c	add	x0, sp, #0x30
000000000042b610	bl	__ZN15PenStateRestoreD1Ev
000000000042b614	mov	x0, x22
000000000042b618	bl	__ZN17ClipRegionRestoreD1Ev
000000000042b61c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000042b620	add	x25, x25, #0x1
000000000042b624	ldp	x11, x10, [x20, #0xf0]
000000000042b628	sub	x8, x10, x11
000000000042b62c	asr	x8, x8, #3
000000000042b630	sub	x8, x8, #0x1
000000000042b634	cmp	x8, x25
000000000042b638	b.hi	0x42b4b8
000000000042b63c	ldp	x9, x8, [x20, #0x108]
000000000042b640	add	x24, x24, #0x1
000000000042b644	sub	x12, x8, x9
000000000042b648	asr	x13, x12, #3
000000000042b64c	sub	x13, x13, #0x1
000000000042b650	cmp	x13, x24
000000000042b654	b.hi	0x42b4a8
000000000042b658	cmp	x12, #0x8
000000000042b65c	b.eq	0x42b81c
000000000042b660	mov	x22, #0x0
000000000042b664	ldp	x11, x10, [x20, #0xf0]
000000000042b668	sub	x12, x10, x11
000000000042b66c	add	x23, x22, #0x1
000000000042b670	cmp	x12, #0x8
000000000042b674	b.eq	0x42b804
000000000042b678	mov	x24, #0x0
000000000042b67c	mov	w0, #0x20
000000000042b680	bl	0x5759bc ; symbol stub for: __Znwm
000000000042b684	mov	x21, x0
000000000042b688	mov	x1, x19
000000000042b68c	bl	__ZN15PenStateRestoreC1EP10CwPortBase
000000000042b690	ldp	x8, x9, [x20, #0xf0]
000000000042b694	add	x10, x8, x24, lsl #3
000000000042b698	ldp	d0, d1, [x20, #0x138]
000000000042b69c	ldp	d11, d12, [x10]
000000000042b6a0	fadd	d8, d11, d0
000000000042b6a4	ldr	x10, [x20, #0x108]
000000000042b6a8	ldr	d0, [x10, x22, lsl #3]
000000000042b6ac	fadd	d9, d0, d1
000000000042b6b0	ldr	d1, [x10, x23, lsl #3]
000000000042b6b4	stp	d8, d9, [sp, #0x30]
000000000042b6b8	str	xzr, [sp, #0x40]
000000000042b6bc	str	d8, [sp, #0x8]
000000000042b6c0	str	xzr, [sp, #0x18]
000000000042b6c4	sub	x8, x9, x8
000000000042b6c8	lsr	x8, x8, #3
000000000042b6cc	sub	w8, w8, #0x1
000000000042b6d0	mul	w8, w22, w8
000000000042b6d4	add	x8, x24, x8
000000000042b6d8	tbnz	w8, #0x1f, 0x42b6f8
000000000042b6dc	and	x8, x8, #0xffffffff
000000000042b6e0	ldp	x9, x10, [x20, #0x120]
000000000042b6e4	sub	x10, x10, x9
000000000042b6e8	cmp	x8, x10, asr #3
000000000042b6ec	b.hs	0x42b6f8
000000000042b6f0	ldr	x25, [x9, x8, lsl #3]
000000000042b6f4	b	0x42b6fc
000000000042b6f8	mov	x25, #0x0
000000000042b6fc	fsub	d0, d1, d0
000000000042b700	fadd	d10, d9, d0
000000000042b704	str	d10, [sp, #0x10]
000000000042b708	ldr	d0, [x25, #0xce8]
000000000042b70c	fcmp	d0, #0.0
000000000042b710	b.le	0x42b734
000000000042b714	add	x4, x25, #0xcd8
000000000042b718	ldr	x0, [x20, #0x70]
000000000042b71c	ldr	d0, [x25, #0xd18]
000000000042b720	ldr	d1, [x25, #0xd78]
000000000042b724	add	x2, sp, #0x30
000000000042b728	add	x3, sp, #0x8
000000000042b72c	mov	x1, x19
000000000042b730	bl	__ZL15DrawTableLineToP4PageR10CwPortBaseRKN2cs15PointTemplate3DIdEEdS7_dRK14BorderLineType
000000000042b734	fsub	d0, d12, d11
000000000042b738	fadd	d0, d8, d0
000000000042b73c	str	d0, [sp, #0x30]
000000000042b740	str	d0, [sp, #0x8]
000000000042b744	ldr	d0, [x25, #0xd48]
000000000042b748	fcmp	d0, #0.0
000000000042b74c	b.le	0x42b770
000000000042b750	add	x4, x25, #0xd38
000000000042b754	ldr	x0, [x20, #0x70]
000000000042b758	ldr	d0, [x25, #0xd18]
000000000042b75c	ldr	d1, [x25, #0xd78]
000000000042b760	add	x2, sp, #0x30
000000000042b764	add	x3, sp, #0x8
000000000042b768	mov	x1, x19
000000000042b76c	bl	__ZL15DrawTableLineToP4PageR10CwPortBaseRKN2cs15PointTemplate3DIdEEdS7_dRK14BorderLineType
000000000042b770	str	d8, [sp, #0x30]
000000000042b774	str	d9, [sp, #0x10]
000000000042b778	ldr	d0, [x25, #0xd18]
000000000042b77c	fcmp	d0, #0.0
000000000042b780	b.le	0x42b7a4
000000000042b784	add	x4, x25, #0xd08
000000000042b788	ldr	x0, [x20, #0x70]
000000000042b78c	ldr	d0, [x25, #0xce8]
000000000042b790	ldr	d1, [x25, #0xd48]
000000000042b794	add	x2, sp, #0x30
000000000042b798	add	x3, sp, #0x8
000000000042b79c	mov	x1, x19
000000000042b7a0	bl	__ZL15DrawTableLineToP4PageR10CwPortBaseRKN2cs15PointTemplate3DIdEEdS7_dRK14BorderLineType
000000000042b7a4	str	d10, [sp, #0x38]
000000000042b7a8	str	d10, [sp, #0x10]
000000000042b7ac	ldr	d0, [x25, #0xd78]
000000000042b7b0	fcmp	d0, #0.0
000000000042b7b4	b.le	0x42b7d8
000000000042b7b8	add	x4, x25, #0xd68
000000000042b7bc	ldr	x0, [x20, #0x70]
000000000042b7c0	ldr	d0, [x25, #0xce8]
000000000042b7c4	ldr	d1, [x25, #0xd48]
000000000042b7c8	add	x2, sp, #0x30
000000000042b7cc	add	x3, sp, #0x8
000000000042b7d0	mov	x1, x19
000000000042b7d4	bl	__ZL15DrawTableLineToP4PageR10CwPortBaseRKN2cs15PointTemplate3DIdEEdS7_dRK14BorderLineType
000000000042b7d8	add	x24, x24, #0x1
000000000042b7dc	mov	x0, x21
000000000042b7e0	bl	__ZN15PenStateRestoreD1Ev
000000000042b7e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000042b7e8	ldp	x11, x10, [x20, #0xf0]
000000000042b7ec	sub	x8, x10, x11
000000000042b7f0	asr	x8, x8, #3
000000000042b7f4	sub	x8, x8, #0x1
000000000042b7f8	cmp	x8, x24
000000000042b7fc	b.hi	0x42b67c
000000000042b800	ldp	x9, x8, [x20, #0x108]
000000000042b804	sub	x12, x8, x9
000000000042b808	asr	x12, x12, #3
000000000042b80c	sub	x12, x12, #0x1
000000000042b810	mov	x22, x23
000000000042b814	cmp	x12, x23
000000000042b818	b.hi	0x42b668
000000000042b81c	ldp	x29, x30, [sp, #0xd0]
000000000042b820	ldp	x20, x19, [sp, #0xc0]
000000000042b824	ldp	x22, x21, [sp, #0xb0]
000000000042b828	ldp	x24, x23, [sp, #0xa0]
000000000042b82c	ldp	x26, x25, [sp, #0x90]
000000000042b830	ldp	d9, d8, [sp, #0x80]
; ... (truncated 30 instructions)
```

### `CDTable::SelectRow(int, bool, bool)`

- **符号原名**：`__ZN7CDTable9SelectRowEibb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：276 行

```asm
000000000042e2d0	stp	x24, x23, [sp, #-0x40]!
000000000042e2d4	stp	x22, x21, [sp, #0x10]
000000000042e2d8	stp	x20, x19, [sp, #0x20]
000000000042e2dc	stp	x29, x30, [sp, #0x30]
000000000042e2e0	add	x29, sp, #0x30
000000000042e2e4	mov	x21, x3
000000000042e2e8	mov	x22, x2
000000000042e2ec	mov	x20, x1
000000000042e2f0	mov	x19, x0
000000000042e2f4	ldr	x8, [x0, #0x70]
000000000042e2f8	ldr	x0, [x8, #0x8]
000000000042e2fc	bl	__ZNK12DocumentBase11LassoedOnlyEv
000000000042e300	bl	__ZNK13CdLassoedOnly14GetPageOfLassoEv
000000000042e304	cbz	x0, 0x42e31c
000000000042e308	ldr	x8, [x19, #0x70]
000000000042e30c	cmp	x0, x8
000000000042e310	b.eq	0x42e31c
000000000042e314	ldr	x0, [x8, #0x8]
000000000042e318	bl	__ZN12DocumentBase14NothingLassoedEv
000000000042e31c	tbnz	w22, #0x0, 0x42e330
000000000042e320	tbnz	w21, #0x0, 0x42e330
000000000042e324	ldr	x8, [x19, #0x70]
000000000042e328	ldr	x0, [x8, #0x8]
000000000042e32c	bl	__ZN12DocumentBase14NothingLassoedEv
000000000042e330	ldp	x9, x8, [x19, #0xf0]
000000000042e334	sub	x10, x8, x9
000000000042e338	lsr	x10, x10, #3
000000000042e33c	cmp	w10, #0x2
000000000042e340	b.lt	0x42e55c
000000000042e344	sub	w10, w10, #0x1
000000000042e348	mov	w24, #0x1
000000000042e34c	madd	w8, w10, w20, w24
000000000042e350	sub	w1, w8, #0x1
000000000042e354	ldr	x8, [x19]
000000000042e358	ldr	x8, [x8, #0x80]
000000000042e35c	mov	x0, x19
000000000042e360	blr	x8
000000000042e364	mov	x23, x0
000000000042e368	ldp	x9, x8, [x19, #0xf0]
000000000042e36c	sub	x10, x8, x9
000000000042e370	lsr	x10, x10, #3
000000000042e374	sub	w10, w10, #0x1
000000000042e378	cmp	w24, w10
000000000042e37c	b.ge	0x42e388
000000000042e380	add	w24, w24, #0x1
000000000042e384	tbnz	w23, #0x0, 0x42e34c
000000000042e388	cbz	w22, 0x42e564
000000000042e38c	cmp	w20, #0x1
000000000042e390	b.lt	0x42e410
000000000042e394	mov	w21, #0x0
000000000042e398	mov	w22, #0x0
000000000042e39c	sub	x10, x8, x9
000000000042e3a0	lsr	x11, x10, #3
000000000042e3a4	eor	w10, w21, #0x1
000000000042e3a8	cmp	w11, #0x2
000000000042e3ac	b.lt	0x42e3fc
000000000042e3b0	tbz	w10, #0x0, 0x42e3fc
000000000042e3b4	sub	w11, w11, #0x1
000000000042e3b8	mov	w23, #0x1
000000000042e3bc	madd	w8, w22, w11, w23
000000000042e3c0	sub	w1, w8, #0x1
000000000042e3c4	ldr	x8, [x19]
000000000042e3c8	ldr	x8, [x8, #0x80]
000000000042e3cc	mov	x0, x19
000000000042e3d0	blr	x8
000000000042e3d4	orr	w21, w0, w21
000000000042e3d8	ldp	x9, x8, [x19, #0xf0]
000000000042e3dc	sub	x10, x8, x9
000000000042e3e0	lsr	x10, x10, #3
000000000042e3e4	sub	w11, w10, #0x1
000000000042e3e8	eor	w10, w21, #0x1
000000000042e3ec	cmp	w23, w11
000000000042e3f0	b.ge	0x42e3fc
000000000042e3f4	add	w23, w23, #0x1
000000000042e3f8	tbnz	w10, #0x0, 0x42e3bc
000000000042e3fc	add	w22, w22, #0x1
000000000042e400	cmp	w22, w20
000000000042e404	b.ge	0x42e40c
000000000042e408	tbnz	w10, #0x0, 0x42e39c
000000000042e40c	tbnz	w21, #0x0, 0x42e5fc
000000000042e410	add	w21, w20, #0x1
000000000042e414	ldp	x11, x10, [x19, #0x108]
000000000042e418	sub	x12, x10, x11
000000000042e41c	lsr	x12, x12, #3
000000000042e420	sub	w12, w12, #0x1
000000000042e424	cmp	w21, w12
000000000042e428	b.ge	0x42e5fc
000000000042e42c	mov	w22, #0x0
000000000042e430	sub	x12, x8, x9
000000000042e434	lsr	x13, x12, #3
000000000042e438	eor	w12, w22, #0x1
000000000042e43c	cmp	w13, #0x2
000000000042e440	b.lt	0x42e494
000000000042e444	tbz	w12, #0x0, 0x42e494
000000000042e448	sub	w10, w13, #0x1
000000000042e44c	mov	w23, #0x1
000000000042e450	madd	w8, w21, w10, w23
000000000042e454	sub	w1, w8, #0x1
000000000042e458	ldr	x8, [x19]
000000000042e45c	ldr	x8, [x8, #0x80]
000000000042e460	mov	x0, x19
000000000042e464	blr	x8
000000000042e468	orr	w22, w0, w22
000000000042e46c	ldp	x9, x8, [x19, #0xf0]
000000000042e470	sub	x10, x8, x9
000000000042e474	lsr	x10, x10, #3
000000000042e478	sub	w10, w10, #0x1
000000000042e47c	eor	w12, w22, #0x1
000000000042e480	cmp	w23, w10
000000000042e484	b.ge	0x42e490
000000000042e488	add	w23, w23, #0x1
000000000042e48c	tbnz	w12, #0x0, 0x42e450
000000000042e490	ldp	x11, x10, [x19, #0x108]
000000000042e494	add	w21, w21, #0x1
000000000042e498	sub	x13, x10, x11
000000000042e49c	lsr	x13, x13, #3
000000000042e4a0	sub	w13, w13, #0x1
000000000042e4a4	cmp	w21, w13
000000000042e4a8	b.ge	0x42e4b0
000000000042e4ac	tbnz	w12, #0x0, 0x42e430
000000000042e4b0	tbz	w22, #0x0, 0x42e5fc
000000000042e4b4	cmp	w13, w20
000000000042e4b8	b.le	0x42e708
000000000042e4bc	mov	w21, #0x0
000000000042e4c0	sub	x12, x8, x9
000000000042e4c4	lsr	x12, x12, #3
000000000042e4c8	cmp	w12, #0x2
000000000042e4cc	b.lt	0x42e53c
000000000042e4d0	mov	w22, #0x0
000000000042e4d4	sub	w10, w12, #0x1
000000000042e4d8	madd	w1, w20, w10, w22
000000000042e4dc	ldr	x8, [x19]
000000000042e4e0	ldr	x8, [x8, #0x80]
000000000042e4e4	mov	x0, x19
000000000042e4e8	blr	x8
000000000042e4ec	tbz	w0, #0x0, 0x42e4f8
000000000042e4f0	mov	w21, #0x1
000000000042e4f4	b	0x42e51c
000000000042e4f8	ldp	x9, x8, [x19, #0xf0]
000000000042e4fc	sub	x8, x8, x9
000000000042e500	lsr	x8, x8, #3
000000000042e504	sub	w8, w8, #0x1
000000000042e508	madd	w1, w20, w8, w22
000000000042e50c	ldr	x8, [x19]
000000000042e510	ldr	x8, [x8, #0xf0]
000000000042e514	mov	x0, x19
000000000042e518	blr	x8
000000000042e51c	add	w22, w22, #0x1
000000000042e520	ldp	x9, x8, [x19, #0xf0]
000000000042e524	sub	x10, x8, x9
000000000042e528	lsr	x10, x10, #3
000000000042e52c	sub	w10, w10, #0x1
000000000042e530	cmp	w22, w10
000000000042e534	b.lt	0x42e4d8
000000000042e538	ldp	x11, x10, [x19, #0x108]
000000000042e53c	add	w20, w20, #0x1
000000000042e540	sub	x12, x10, x11
000000000042e544	lsr	x12, x12, #3
000000000042e548	sub	w12, w12, #0x1
000000000042e54c	cmp	w20, w12
000000000042e550	b.ge	0x42e708
000000000042e554	tbz	w21, #0x0, 0x42e4c0
000000000042e558	b	0x42e708
000000000042e55c	mov	w23, #0x1
000000000042e560	cbnz	w22, 0x42e38c
000000000042e564	cbz	w21, 0x42e68c
000000000042e568	sub	x8, x8, x9
000000000042e56c	lsr	x8, x8, #3
000000000042e570	cmp	w8, #0x2
000000000042e574	b.lt	0x42e708
000000000042e578	mov	w21, #0x0
000000000042e57c	sub	w8, w8, #0x1
000000000042e580	mov	w22, #0xf0
000000000042e584	mov	w24, #0xf8
000000000042e588	madd	w1, w8, w20, w21
000000000042e58c	ldr	x8, [x19]
000000000042e590	ldr	x8, [x8, #0x80]
000000000042e594	mov	x0, x19
000000000042e598	blr	x8
000000000042e59c	orr	w8, w0, w23
000000000042e5a0	eor	w9, w8, #0x1
000000000042e5a4	orr	w9, w9, w23
000000000042e5a8	cmp	w9, #0x1
000000000042e5ac	b.ne	0x42e5dc
000000000042e5b0	cmp	w8, #0x0
000000000042e5b4	csel	x8, x24, x22, ne
000000000042e5b8	ldp	x10, x9, [x19, #0xf0]
000000000042e5bc	sub	x9, x9, x10
000000000042e5c0	lsr	x9, x9, #3
000000000042e5c4	sub	w9, w9, #0x1
000000000042e5c8	madd	w1, w9, w20, w21
000000000042e5cc	ldr	x9, [x19]
000000000042e5d0	ldr	x8, [x9, x8]
000000000042e5d4	mov	x0, x19
000000000042e5d8	blr	x8
000000000042e5dc	add	w21, w21, #0x1
000000000042e5e0	ldp	x9, x8, [x19, #0xf0]
000000000042e5e4	sub	x8, x8, x9
000000000042e5e8	lsr	x8, x8, #3
000000000042e5ec	sub	w8, w8, #0x1
000000000042e5f0	cmp	w21, w8
000000000042e5f4	b.lt	0x42e588
000000000042e5f8	b	0x42e708
000000000042e5fc	tbnz	w20, #0x1f, 0x42e708
000000000042e600	mov	w21, #0x0
000000000042e604	sub	x10, x8, x9
000000000042e608	lsr	x10, x10, #3
000000000042e60c	cmp	w10, #0x2
000000000042e610	b.lt	0x42e67c
000000000042e614	mov	w22, #0x0
000000000042e618	sub	w10, w10, #0x1
000000000042e61c	madd	w1, w20, w10, w22
000000000042e620	ldr	x8, [x19]
000000000042e624	ldr	x8, [x8, #0x80]
000000000042e628	mov	x0, x19
000000000042e62c	blr	x8
000000000042e630	tbz	w0, #0x0, 0x42e63c
000000000042e634	mov	w21, #0x1
000000000042e638	b	0x42e660
000000000042e63c	ldp	x9, x8, [x19, #0xf0]
000000000042e640	sub	x8, x8, x9
000000000042e644	lsr	x8, x8, #3
000000000042e648	sub	w8, w8, #0x1
000000000042e64c	madd	w1, w20, w8, w22
000000000042e650	ldr	x8, [x19]
000000000042e654	ldr	x8, [x8, #0xf0]
000000000042e658	mov	x0, x19
000000000042e65c	blr	x8
000000000042e660	add	w22, w22, #0x1
000000000042e664	ldp	x9, x8, [x19, #0xf0]
000000000042e668	sub	x10, x8, x9
000000000042e66c	lsr	x10, x10, #3
000000000042e670	sub	w10, w10, #0x1
000000000042e674	cmp	w22, w10
000000000042e678	b.lt	0x42e61c
000000000042e67c	subs	w20, w20, #0x1
000000000042e680	b.lt	0x42e708
000000000042e684	tbz	w21, #0x0, 0x42e604
000000000042e688	b	0x42e708
000000000042e68c	ldr	x8, [x19]
000000000042e690	ldr	x8, [x8, #0xd8]
000000000042e694	mov	x0, x19
000000000042e698	blr	x8
000000000042e69c	mov	x21, x0
000000000042e6a0	mov	x22, x0
000000000042e6a4	ldr	x1, [x22, #0x8]!
000000000042e6a8	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
000000000042e6ac	str	x22, [x21]
000000000042e6b0	str	xzr, [x21, #0x10]
000000000042e6b4	str	xzr, [x22]
; ... (truncated 26 instructions)
```

### `CDTable::Delete()`

- **符号原名**：`__ZN7CDTable6DeleteEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：273 行

```asm
000000000042bc8c	sub	sp, sp, #0x80
000000000042bc90	stp	x24, x23, [sp, #0x40]
000000000042bc94	stp	x22, x21, [sp, #0x50]
000000000042bc98	stp	x20, x19, [sp, #0x60]
000000000042bc9c	stp	x29, x30, [sp, #0x70]
000000000042bca0	add	x29, sp, #0x70
000000000042bca4	mov	x19, x0
000000000042bca8	mov	w0, #0x13
000000000042bcac	bl	__Z14KB_TestKeyDownh
000000000042bcb0	mov	x20, x0
000000000042bcb4	ldr	x8, [x19]
000000000042bcb8	ldr	x8, [x8, #0xd8]
000000000042bcbc	mov	x0, x19
000000000042bcc0	blr	x8
000000000042bcc4	ldr	x8, [x0, #0x10]
000000000042bcc8	cbz	x8, 0x42bcf8
000000000042bccc	add	x8, sp, #0x20
000000000042bcd0	add	x22, x8, #0x8
000000000042bcd4	stp	xzr, xzr, [sp, #0x28]
000000000042bcd8	stp	xzr, x22, [sp, #0x18]
000000000042bcdc	add	x8, sp, #0x8
000000000042bce0	add	x21, x8, #0x8
000000000042bce4	stp	x21, xzr, [sp, #0x8]
000000000042bce8	tbz	w20, #0x0, 0x42bd14
000000000042bcec	mov	x0, x19
000000000042bcf0	bl	__ZN7CDTable13ClearContentsEv
000000000042bcf4	b	0x42c05c
000000000042bcf8	mov	x0, x19
000000000042bcfc	ldp	x29, x30, [sp, #0x70]
000000000042bd00	ldp	x20, x19, [sp, #0x60]
000000000042bd04	ldp	x22, x21, [sp, #0x50]
000000000042bd08	ldp	x24, x23, [sp, #0x40]
000000000042bd0c	add	sp, sp, #0x80
000000000042bd10	b	__ZN8CDObject6DeleteEv
000000000042bd14	ldp	x9, x8, [x19, #0x108]
000000000042bd18	sub	x8, x8, x9
000000000042bd1c	lsr	x8, x8, #3
000000000042bd20	subs	w8, w8, #0x2
000000000042bd24	stur	w8, [x29, #-0x34]
000000000042bd28	b.lt	0x42be0c
000000000042bd2c	ldp	x9, x8, [x19, #0xf0]
000000000042bd30	sub	x8, x8, x9
000000000042bd34	lsr	x8, x8, #3
000000000042bd38	cmp	w8, #0x1
000000000042bd3c	b.le	0x42bdf0
000000000042bd40	mov	w23, #0x0
000000000042bd44	mov	w20, #0x1
000000000042bd48	ldr	x8, [x19]
000000000042bd4c	ldr	x8, [x8, #0xd8]
000000000042bd50	mov	x0, x19
000000000042bd54	blr	x8
000000000042bd58	ldr	x8, [x0, #0x8]!
000000000042bd5c	cbz	x8, 0x42bdac
000000000042bd60	ldur	w9, [x29, #-0x34]
000000000042bd64	ldp	x11, x10, [x19, #0xf0]
000000000042bd68	sub	x10, x10, x11
000000000042bd6c	lsr	x10, x10, #3
000000000042bd70	sub	w10, w10, #0x1
000000000042bd74	madd	w9, w10, w9, w23
000000000042bd78	mov	x24, x0
000000000042bd7c	ldr	w10, [x8, #0x1c]
000000000042bd80	add	x11, x8, #0x8
000000000042bd84	cmp	w10, w9
000000000042bd88	csel	x10, x11, x8, lt
000000000042bd8c	csel	x24, x24, x8, lt
000000000042bd90	ldr	x8, [x10]
000000000042bd94	cbnz	x8, 0x42bd7c
000000000042bd98	cmp	x24, x0
000000000042bd9c	b.eq	0x42bdac
000000000042bda0	ldr	w8, [x24, #0x1c]
000000000042bda4	cmp	w9, w8
000000000042bda8	b.ge	0x42bdb0
000000000042bdac	mov	x24, x0
000000000042bdb0	ldr	x8, [x19]
000000000042bdb4	ldr	x8, [x8, #0xd8]
000000000042bdb8	mov	x0, x19
000000000042bdbc	blr	x8
000000000042bdc0	add	x8, x0, #0x8
000000000042bdc4	cmp	x24, x8
000000000042bdc8	cset	w8, ne
000000000042bdcc	and	w20, w8, w20
000000000042bdd0	add	w23, w23, #0x1
000000000042bdd4	ldp	x9, x8, [x19, #0xf0]
000000000042bdd8	sub	x8, x8, x9
000000000042bddc	lsr	x8, x8, #3
000000000042bde0	sub	w8, w8, #0x1
000000000042bde4	cmp	w23, w8
000000000042bde8	b.lt	0x42bd48
000000000042bdec	cbz	w20, 0x42be00
000000000042bdf0	add	x0, sp, #0x20
000000000042bdf4	sub	x1, x29, #0x34
000000000042bdf8	sub	x2, x29, #0x34
000000000042bdfc	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
000000000042be00	ldur	w8, [x29, #-0x34]
000000000042be04	subs	w8, w8, #0x1
000000000042be08	b	0x42bd24
000000000042be0c	ldp	x9, x8, [x19, #0xf0]
000000000042be10	sub	x8, x8, x9
000000000042be14	lsr	x8, x8, #3
000000000042be18	subs	w8, w8, #0x2
000000000042be1c	stur	w8, [x29, #-0x34]
000000000042be20	b.lt	0x42bf04
000000000042be24	ldp	x9, x8, [x19, #0x108]
000000000042be28	sub	x8, x8, x9
000000000042be2c	lsr	x8, x8, #3
000000000042be30	cmp	w8, #0x1
000000000042be34	b.le	0x42bee8
000000000042be38	mov	w23, #0x0
000000000042be3c	mov	w20, #0x1
000000000042be40	ldr	x8, [x19]
000000000042be44	ldr	x8, [x8, #0xd8]
000000000042be48	mov	x0, x19
000000000042be4c	blr	x8
000000000042be50	ldr	x8, [x0, #0x8]!
000000000042be54	cbz	x8, 0x42bea4
000000000042be58	ldur	w9, [x29, #-0x34]
000000000042be5c	ldp	x11, x10, [x19, #0xf0]
000000000042be60	sub	x10, x10, x11
000000000042be64	lsr	x10, x10, #3
000000000042be68	sub	w10, w10, #0x1
000000000042be6c	madd	w9, w10, w23, w9
000000000042be70	mov	x24, x0
000000000042be74	ldr	w10, [x8, #0x1c]
000000000042be78	add	x11, x8, #0x8
000000000042be7c	cmp	w10, w9
000000000042be80	csel	x10, x11, x8, lt
000000000042be84	csel	x24, x24, x8, lt
000000000042be88	ldr	x8, [x10]
000000000042be8c	cbnz	x8, 0x42be74
000000000042be90	cmp	x24, x0
000000000042be94	b.eq	0x42bea4
000000000042be98	ldr	w8, [x24, #0x1c]
000000000042be9c	cmp	w9, w8
000000000042bea0	b.ge	0x42bea8
000000000042bea4	mov	x24, x0
000000000042bea8	ldr	x8, [x19]
000000000042beac	ldr	x8, [x8, #0xd8]
000000000042beb0	mov	x0, x19
000000000042beb4	blr	x8
000000000042beb8	add	x8, x0, #0x8
000000000042bebc	cmp	x24, x8
000000000042bec0	cset	w8, ne
000000000042bec4	and	w20, w8, w20
000000000042bec8	add	w23, w23, #0x1
000000000042becc	ldp	x9, x8, [x19, #0x108]
000000000042bed0	sub	x8, x8, x9
000000000042bed4	lsr	x8, x8, #3
000000000042bed8	sub	w8, w8, #0x1
000000000042bedc	cmp	w23, w8
000000000042bee0	b.lt	0x42be40
000000000042bee4	cbz	w20, 0x42bef8
000000000042bee8	add	x0, sp, #0x8
000000000042beec	sub	x1, x29, #0x34
000000000042bef0	sub	x2, x29, #0x34
000000000042bef4	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
000000000042bef8	ldur	w8, [x29, #-0x34]
000000000042befc	subs	w8, w8, #0x1
000000000042bf00	b	0x42be1c
000000000042bf04	ldr	x9, [sp, #0x30]
000000000042bf08	ldr	x8, [sp, #0x18]
000000000042bf0c	orr	x10, x9, x8
000000000042bf10	cbz	x10, 0x42c05c
000000000042bf14	ldp	x11, x10, [x19, #0x108]
000000000042bf18	sub	x11, x10, x11
000000000042bf1c	mov	x10, #-0x100000000
000000000042bf20	add	x11, x10, x11, lsl #29
000000000042bf24	cmp	x9, x11, asr #32
000000000042bf28	b.hi	0x42c05c
000000000042bf2c	ldp	x11, x9, [x19, #0xf0]
000000000042bf30	sub	x9, x9, x11
000000000042bf34	add	x9, x10, x9, lsl #29
000000000042bf38	cmp	x8, x9, asr #32
000000000042bf3c	b.hi	0x42c05c
000000000042bf40	ldr	x8, [sp, #0x20]
000000000042bf44	cmp	x22, x8
000000000042bf48	b.eq	0x42bfc4
000000000042bf4c	ldr	x9, [x22]
000000000042bf50	mov	x10, x22
000000000042bf54	cbz	x9, 0x42bf68
000000000042bf58	mov	x8, x9
000000000042bf5c	ldr	x9, [x9, #0x8]
000000000042bf60	cbnz	x9, 0x42bf58
000000000042bf64	b	0x42bf7c
000000000042bf68	ldr	x8, [x10, #0x10]
000000000042bf6c	ldr	x9, [x8]
000000000042bf70	cmp	x9, x10
000000000042bf74	mov	x10, x8
000000000042bf78	b.eq	0x42bf68
000000000042bf7c	ldr	w1, [x8, #0x1c]
000000000042bf80	mov	x0, x19
000000000042bf84	bl	__ZN7CDTable9DeleteRowEi
000000000042bf88	ldr	x9, [x22]
000000000042bf8c	cbz	x9, 0x42bfa0
000000000042bf90	mov	x8, x9
000000000042bf94	ldr	x9, [x9, #0x8]
000000000042bf98	cbnz	x9, 0x42bf90
000000000042bf9c	b	0x42bfb4
000000000042bfa0	ldr	x8, [x22, #0x10]
000000000042bfa4	ldr	x9, [x8]
000000000042bfa8	cmp	x9, x22
000000000042bfac	mov	x22, x8
000000000042bfb0	b.eq	0x42bfa0
000000000042bfb4	ldr	x9, [sp, #0x20]
000000000042bfb8	mov	x22, x8
000000000042bfbc	cmp	x8, x9
000000000042bfc0	b.ne	0x42bf4c
000000000042bfc4	ldr	x8, [sp, #0x8]
000000000042bfc8	cmp	x21, x8
000000000042bfcc	b.eq	0x42c048
000000000042bfd0	ldr	x9, [x21]
000000000042bfd4	mov	x10, x21
000000000042bfd8	cbz	x9, 0x42bfec
000000000042bfdc	mov	x8, x9
000000000042bfe0	ldr	x9, [x9, #0x8]
000000000042bfe4	cbnz	x9, 0x42bfdc
000000000042bfe8	b	0x42c000
000000000042bfec	ldr	x8, [x10, #0x10]
000000000042bff0	ldr	x9, [x8]
000000000042bff4	cmp	x9, x10
000000000042bff8	mov	x10, x8
000000000042bffc	b.eq	0x42bfec
000000000042c000	ldr	w1, [x8, #0x1c]
000000000042c004	mov	x0, x19
000000000042c008	bl	__ZN7CDTable9DeleteColEi
000000000042c00c	ldr	x9, [x21]
000000000042c010	cbz	x9, 0x42c024
000000000042c014	mov	x8, x9
000000000042c018	ldr	x9, [x9, #0x8]
000000000042c01c	cbnz	x9, 0x42c014
000000000042c020	b	0x42c038
000000000042c024	ldr	x8, [x21, #0x10]
000000000042c028	ldr	x9, [x8]
000000000042c02c	cmp	x9, x21
000000000042c030	mov	x21, x8
000000000042c034	b.eq	0x42c024
000000000042c038	ldr	x9, [sp, #0x8]
000000000042c03c	mov	x21, x8
000000000042c040	cmp	x8, x9
000000000042c044	b.ne	0x42bfd0
000000000042c048	ldr	x8, [x19]
000000000042c04c	ldr	x8, [x8, #0x10]
000000000042c050	mov	x0, x19
000000000042c054	mov	w1, #0x0
000000000042c058	blr	x8
000000000042c05c	ldr	x1, [sp, #0x10]
000000000042c060	add	x0, sp, #0x8
000000000042c064	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
000000000042c068	ldr	x1, [sp, #0x28]
000000000042c06c	add	x0, sp, #0x20
000000000042c070	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
; ... (truncated 23 instructions)
```

### `CDTable::SetColor(CDColor const&)`

- **符号原名**：`__ZN7CDTable8SetColorERK7CDColor`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：230 行

```asm
000000000042cb84	sub	sp, sp, #0x160
000000000042cb88	stp	x28, x27, [sp, #0x100]
000000000042cb8c	stp	x26, x25, [sp, #0x110]
000000000042cb90	stp	x24, x23, [sp, #0x120]
000000000042cb94	stp	x22, x21, [sp, #0x130]
000000000042cb98	stp	x20, x19, [sp, #0x140]
000000000042cb9c	stp	x29, x30, [sp, #0x150]
000000000042cba0	add	x29, sp, #0x150
000000000042cba4	mov	x20, x1
000000000042cba8	mov	x19, x0
000000000042cbac	bl	__ZNK8CDObject9IsUndoingEv
000000000042cbb0	tbnz	w0, #0x0, 0x42cbbc
000000000042cbb4	ldr	x8, [x19, #0x18]
000000000042cbb8	cbnz	x8, 0x42cbc8
000000000042cbbc	mov	x0, x19
000000000042cbc0	mov	x1, x20
000000000042cbc4	bl	__ZN8CDObject8SetColorERK7CDColor
000000000042cbc8	ldp	x27, x8, [x19, #0x120]
000000000042cbcc	cmp	x27, x8
000000000042cbd0	b.eq	0x42ce90
000000000042cbd4	add	x10, x19, #0x10
000000000042cbd8	sub	x8, x29, #0x88
000000000042cbdc	add	x9, x8, #0x8
000000000042cbe0	stp	x9, x10, [sp, #0x20]
000000000042cbe4	add	x10, x8, #0x18
000000000042cbe8	add	x8, sp, #0x98
000000000042cbec	add	x9, x8, #0x8
000000000042cbf0	stp	x9, x10, [sp, #0x10]
000000000042cbf4	add	x22, x8, #0x18
000000000042cbf8	add	x8, sp, #0x68
000000000042cbfc	add	x9, x8, #0x8
000000000042cc00	str	x9, [sp, #0x8]
000000000042cc04	add	x23, x8, #0x18
000000000042cc08	add	x8, sp, #0x38
000000000042cc0c	add	x21, x8, #0x8
000000000042cc10	add	x24, x8, #0x18
000000000042cc14	adrp	x8, 635 ; 0x6a7000
000000000042cc18	add	x8, x8, #0x828
000000000042cc1c	add	x28, x8, #0x10
000000000042cc20	ldr	x8, [x19, #0x120]
000000000042cc24	sub	x8, x27, x8
000000000042cc28	lsr	x25, x8, #3
000000000042cc2c	mov	x0, x19
000000000042cc30	bl	__ZNK8CDObject9IsUndoingEv
000000000042cc34	tbnz	w0, #0x0, 0x42cc84
000000000042cc38	ldr	x8, [x19, #0x18]
000000000042cc3c	cbz	x8, 0x42cc84
000000000042cc40	ldr	x8, [sp, #0x28]
000000000042cc44	ldr	x9, [x8]
000000000042cc48	cbz	x9, 0x42ce80
000000000042cc4c	ldr	x8, [sp, #0x28]
000000000042cc50	ldr	w10, [x9, #0x1c]
000000000042cc54	add	x11, x9, #0x8
000000000042cc58	cmp	w10, w25
000000000042cc5c	csel	x10, x11, x9, lt
000000000042cc60	csel	x8, x8, x9, lt
000000000042cc64	ldr	x9, [x10]
000000000042cc68	cbnz	x9, 0x42cc50
000000000042cc6c	ldr	x9, [sp, #0x28]
000000000042cc70	cmp	x8, x9
000000000042cc74	b.eq	0x42ce80
000000000042cc78	ldr	w8, [x8, #0x1c]
000000000042cc7c	cmp	w8, w25
000000000042cc80	b.gt	0x42ce80
000000000042cc84	ldr	x8, [x27]
000000000042cc88	add	x0, x8, #0xcf0
000000000042cc8c	mov	x1, x20
000000000042cc90	bl	__ZNK7CDColorneERKS_
000000000042cc94	tbnz	w0, #0x0, 0x42ccd4
000000000042cc98	ldr	x8, [x27]
000000000042cc9c	add	x0, x8, #0xd20
000000000042cca0	mov	x1, x20
000000000042cca4	bl	__ZNK7CDColorneERKS_
000000000042cca8	tbnz	w0, #0x0, 0x42ccd4
000000000042ccac	ldr	x8, [x27]
000000000042ccb0	add	x0, x8, #0xd50
000000000042ccb4	mov	x1, x20
000000000042ccb8	bl	__ZNK7CDColorneERKS_
000000000042ccbc	tbnz	w0, #0x0, 0x42ccd4
000000000042ccc0	ldr	x8, [x27]
000000000042ccc4	add	x0, x8, #0xd80
000000000042ccc8	mov	x1, x20
000000000042cccc	bl	__ZNK7CDColorneERKS_
000000000042ccd0	cbz	w0, 0x42ce18
000000000042ccd4	mov	w0, #0xe0
000000000042ccd8	bl	0x5759bc ; symbol stub for: __Znwm
000000000042ccdc	mov	x26, x0
000000000042cce0	ldr	x1, [x27]
000000000042cce4	bl	__ZN16UndoChangeBorderC2EP4Page
000000000042cce8	ldr	x8, [x19]
000000000042ccec	ldr	x8, [x8, #0x1c8]
000000000042ccf0	mov	x0, x19
000000000042ccf4	mov	x1, x26
000000000042ccf8	mov	w2, #0x1
000000000042ccfc	blr	x8
000000000042cd00	ldr	x8, [x27]
000000000042cd04	ldr	q0, [x20]
000000000042cd08	str	q0, [x8, #0xcf0]
000000000042cd0c	ldr	x26, [x27]
000000000042cd10	stur	x28, [x29, #-0x88]
000000000042cd14	ldr	q0, [x26, #0xce0]
000000000042cd18	ldp	x0, x8, [sp, #0x18]
000000000042cd1c	str	q0, [x8]
000000000042cd20	add	x1, x26, #0xcf0
000000000042cd24	bl	__ZN7CDColorC1ERKS_
000000000042cd28	ldrb	w8, [x26, #0xd00]
000000000042cd2c	sturb	w8, [x29, #-0x60]
000000000042cd30	sub	x3, x29, #0x88
000000000042cd34	mov	x0, x19
000000000042cd38	mov	x1, x25
000000000042cd3c	mov	w2, #0x1
000000000042cd40	bl	__ZN7CDTable20SetCellBoundaryStyleEi11WhichBorder14BorderLineType
000000000042cd44	ldr	x8, [x27]
000000000042cd48	ldr	q0, [x20]
000000000042cd4c	str	q0, [x8, #0xd20]
000000000042cd50	ldr	x26, [x27]
000000000042cd54	str	x28, [sp, #0x98]
000000000042cd58	ldr	q0, [x26, #0xd10]
000000000042cd5c	ldr	x8, [sp, #0x10]
000000000042cd60	str	q0, [x8]
000000000042cd64	add	x1, x26, #0xd20
000000000042cd68	mov	x0, x22
000000000042cd6c	bl	__ZN7CDColorC1ERKS_
000000000042cd70	ldrb	w8, [x26, #0xd30]
000000000042cd74	strb	w8, [sp, #0xc0]
000000000042cd78	add	x3, sp, #0x98
000000000042cd7c	mov	x0, x19
000000000042cd80	mov	x1, x25
000000000042cd84	mov	w2, #0x0
000000000042cd88	bl	__ZN7CDTable20SetCellBoundaryStyleEi11WhichBorder14BorderLineType
000000000042cd8c	ldr	x8, [x27]
000000000042cd90	ldr	q0, [x20]
000000000042cd94	str	q0, [x8, #0xd50]
000000000042cd98	ldr	x26, [x27]
000000000042cd9c	str	x28, [sp, #0x68]
000000000042cda0	ldr	q0, [x26, #0xd40]
000000000042cda4	ldr	x8, [sp, #0x8]
000000000042cda8	str	q0, [x8]
000000000042cdac	add	x1, x26, #0xd50
000000000042cdb0	mov	x0, x23
000000000042cdb4	bl	__ZN7CDColorC1ERKS_
000000000042cdb8	ldrb	w8, [x26, #0xd60]
000000000042cdbc	strb	w8, [sp, #0x90]
000000000042cdc0	add	x3, sp, #0x68
000000000042cdc4	mov	x0, x19
000000000042cdc8	mov	x1, x25
000000000042cdcc	mov	w2, #0x3
000000000042cdd0	bl	__ZN7CDTable20SetCellBoundaryStyleEi11WhichBorder14BorderLineType
000000000042cdd4	ldr	x8, [x27]
000000000042cdd8	ldr	q0, [x20]
000000000042cddc	str	q0, [x8, #0xd80]
000000000042cde0	ldr	x26, [x27]
000000000042cde4	str	x28, [sp, #0x38]
000000000042cde8	ldr	q0, [x26, #0xd70]
000000000042cdec	str	q0, [x21]
000000000042cdf0	add	x1, x26, #0xd80
000000000042cdf4	mov	x0, x24
000000000042cdf8	bl	__ZN7CDColorC1ERKS_
000000000042cdfc	ldrb	w8, [x26, #0xd90]
000000000042ce00	strb	w8, [sp, #0x60]
000000000042ce04	add	x3, sp, #0x38
000000000042ce08	mov	x0, x19
000000000042ce0c	mov	x1, x25
000000000042ce10	mov	w2, #0x2
000000000042ce14	bl	__ZN7CDTable20SetCellBoundaryStyleEi11WhichBorder14BorderLineType
000000000042ce18	ldr	x8, [x27]
000000000042ce1c	ldr	x25, [x8, #0xc8]
000000000042ce20	add	x8, x8, #0xd0
000000000042ce24	cmp	x25, x8
000000000042ce28	b.eq	0x42ce80
000000000042ce2c	ldr	x0, [x25, #0x20]
000000000042ce30	ldr	x8, [x0]
000000000042ce34	ldr	x8, [x8, #0x318]
000000000042ce38	mov	x1, x20
000000000042ce3c	blr	x8
000000000042ce40	ldr	x9, [x25, #0x8]
000000000042ce44	cbz	x9, 0x42ce58
000000000042ce48	mov	x8, x9
000000000042ce4c	ldr	x9, [x9]
000000000042ce50	cbnz	x9, 0x42ce48
000000000042ce54	b	0x42ce6c
000000000042ce58	ldr	x8, [x25, #0x10]
000000000042ce5c	ldr	x9, [x8]
000000000042ce60	cmp	x9, x25
000000000042ce64	mov	x25, x8
000000000042ce68	b.ne	0x42ce58
000000000042ce6c	ldr	x9, [x27]
000000000042ce70	add	x9, x9, #0xd0
000000000042ce74	mov	x25, x8
000000000042ce78	cmp	x8, x9
000000000042ce7c	b.ne	0x42ce2c
000000000042ce80	add	x27, x27, #0x8
000000000042ce84	ldr	x8, [x19, #0x128]
000000000042ce88	cmp	x27, x8
000000000042ce8c	b.ne	0x42cc20
000000000042ce90	ldr	x8, [x19, #0x70]
000000000042ce94	add	x0, x8, #0xc8
000000000042ce98	str	x19, [sp, #0x30]
000000000042ce9c	add	x1, sp, #0x30
000000000042cea0	bl	__ZNSt3__16__treeIP8CDObject6CDlessNS_9allocatorIS2_EEE4findIS2_EENS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000042cea4	ldr	x8, [x19, #0x70]
000000000042cea8	add	x8, x8, #0xd0
000000000042ceac	cmp	x8, x0
000000000042ceb0	b.eq	0x42cee8
000000000042ceb4	ldr	x8, [x19]
000000000042ceb8	ldr	x8, [x8, #0x1c0]
000000000042cebc	mov	x0, x19
000000000042cec0	blr	x8
000000000042cec4	ldr	x8, [x19, #0x70]
000000000042cec8	add	x0, x8, #0x518
000000000042cecc	bl	__ZNK12CdAllObjects18InvalidateDocumentEv
000000000042ced0	ldr	x8, [x19, #0x70]
000000000042ced4	add	x0, x8, #0x2b8
000000000042ced8	bl	__ZNK13CdLassoedOnly18InvalidateDocumentEv
000000000042cedc	ldr	x8, [x19, #0x70]
000000000042cee0	add	x0, x8, #0x760
000000000042cee4	bl	__ZNK13CdStatusStyle10InvalidateEv
000000000042cee8	ldp	x29, x30, [sp, #0x150]
000000000042ceec	ldp	x20, x19, [sp, #0x140]
000000000042cef0	ldp	x22, x21, [sp, #0x130]
000000000042cef4	ldp	x24, x23, [sp, #0x120]
000000000042cef8	ldp	x26, x25, [sp, #0x110]
000000000042cefc	ldp	x28, x27, [sp, #0x100]
000000000042cf00	add	sp, sp, #0x160
000000000042cf04	ret
000000000042cf08	mov	x19, x0
000000000042cf0c	mov	x0, x26
000000000042cf10	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000042cf14	mov	x0, x19
000000000042cf18	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDTable::SetAlign(int)`

- **符号原名**：`__ZN7CDTable8SetAlignEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：215 行

```asm
0000000000432320	sub	sp, sp, #0x80
0000000000432324	stp	x28, x27, [sp, #0x20]
0000000000432328	stp	x26, x25, [sp, #0x30]
000000000043232c	stp	x24, x23, [sp, #0x40]
0000000000432330	stp	x22, x21, [sp, #0x50]
0000000000432334	stp	x20, x19, [sp, #0x60]
0000000000432338	stp	x29, x30, [sp, #0x70]
000000000043233c	add	x29, sp, #0x70
0000000000432340	mov	x19, x1
0000000000432344	mov	x20, x0
0000000000432348	bl	__ZNK8CDObject14IsUndoDisabledEv
000000000043234c	tbnz	w0, #0x0, 0x43237c
0000000000432350	mov	w0, #0x50
0000000000432354	bl	0x5759bc ; symbol stub for: __Znwm
0000000000432358	mov	x21, x0
000000000043235c	mov	x1, x20
0000000000432360	bl	__ZN14UndoAlignTableC2EP7CDTable
0000000000432364	ldr	x8, [x20]
0000000000432368	ldr	x8, [x8, #0x1c8]
000000000043236c	mov	x0, x20
0000000000432370	mov	x1, x21
0000000000432374	mov	w2, #0x1
0000000000432378	blr	x8
000000000043237c	stp	xzr, xzr, [sp, #0x8]
0000000000432380	str	xzr, [sp, #0x18]
0000000000432384	ldr	x8, [x20]
0000000000432388	ldr	x8, [x8, #0xd8]
000000000043238c	mov	x0, x20
0000000000432390	blr	x8
0000000000432394	ldr	x8, [x0, #0x10]
0000000000432398	cbz	x8, 0x43248c
000000000043239c	ldr	x8, [x20]
00000000004323a0	ldr	x8, [x8, #0xd8]
00000000004323a4	mov	x0, x20
00000000004323a8	blr	x8
00000000004323ac	mov	x21, x0
00000000004323b0	ldrb	w8, [x0, #0x18]
00000000004323b4	cbz	w8, 0x4324b4
00000000004323b8	ldp	x22, x8, [x20, #0x120]
00000000004323bc	cmp	x22, x8
00000000004323c0	b.eq	0x4325b4
00000000004323c4	add	x8, sp, #0x8
00000000004323c8	add	x21, x8, #0x10
00000000004323cc	mov	x23, #0x7ffffffffffffff8
00000000004323d0	mov	x24, #0x1fffffffffffffff
00000000004323d4	ldp	x8, x9, [sp, #0x10]
00000000004323d8	cmp	x8, x9
00000000004323dc	b.eq	0x4323f0
00000000004323e0	ldr	x9, [x22]
00000000004323e4	str	x9, [x8], #0x8
00000000004323e8	str	x8, [sp, #0x10]
00000000004323ec	b	0x432478
00000000004323f0	ldr	x9, [sp, #0x8]
00000000004323f4	sub	x8, x8, x9
00000000004323f8	asr	x25, x8, #3
00000000004323fc	add	x9, x25, #0x1
0000000000432400	lsr	x10, x9, #61
0000000000432404	cbnz	x10, 0x43262c
0000000000432408	asr	x10, x8, #2
000000000043240c	cmp	x10, x9
0000000000432410	csel	x9, x10, x9, hi
0000000000432414	cmp	x8, x23
0000000000432418	csel	x1, x9, x24, lo
000000000043241c	cbz	x1, 0x43242c
0000000000432420	mov	x0, x21
0000000000432424	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP4PageEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000432428	b	0x432430
000000000043242c	mov	x0, #0x0
0000000000432430	add	x9, x0, x25, lsl #3
0000000000432434	ldr	x8, [x22]
0000000000432438	mov	x10, x9
000000000043243c	str	x8, [x10], #0x8
0000000000432440	ldp	x11, x8, [sp, #0x8]
0000000000432444	cmp	x8, x11
0000000000432448	b.eq	0x432460
000000000043244c	ldr	x12, [x8, #-0x8]!
0000000000432450	str	x12, [x9, #-0x8]!
0000000000432454	cmp	x8, x11
0000000000432458	b.ne	0x43244c
000000000043245c	ldr	x8, [sp, #0x8]
0000000000432460	add	x11, x0, x1, lsl #3
0000000000432464	stp	x9, x10, [sp, #0x8]
0000000000432468	str	x11, [sp, #0x18]
000000000043246c	cbz	x8, 0x432478
0000000000432470	mov	x0, x8
0000000000432474	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000432478	add	x22, x22, #0x8
000000000043247c	ldr	x8, [x20, #0x128]
0000000000432480	cmp	x22, x8
0000000000432484	b.ne	0x4323d4
0000000000432488	b	0x4325b4
000000000043248c	add	x8, x20, #0x120
0000000000432490	add	x9, sp, #0x8
0000000000432494	cmp	x9, x8
0000000000432498	b.eq	0x4325b4
000000000043249c	ldp	x1, x2, [x20, #0x120]
00000000004324a0	sub	x8, x2, x1
00000000004324a4	asr	x3, x8, #3
00000000004324a8	add	x0, sp, #0x8
00000000004324ac	bl	__ZNSt3__16vectorIP4PageNS_9allocatorIS2_EEE18__assign_with_sizeB8ue170006IPS2_S7_EEvT_T0_l
00000000004324b0	b	0x4325b4
00000000004324b4	ldr	x25, [x21], #0x8
00000000004324b8	cmp	x25, x21
00000000004324bc	b.eq	0x4325b4
00000000004324c0	add	x8, sp, #0x8
00000000004324c4	add	x22, x8, #0x10
00000000004324c8	mov	x23, #0x7ffffffffffffff8
00000000004324cc	mov	x24, #0x1fffffffffffffff
00000000004324d0	ldrsw	x26, [x25, #0x1c]
00000000004324d4	ldr	x27, [x20, #0x120]
00000000004324d8	ldp	x8, x9, [sp, #0x10]
00000000004324dc	cmp	x8, x9
00000000004324e0	b.eq	0x4324f4
00000000004324e4	ldr	x9, [x27, x26, lsl #3]
00000000004324e8	str	x9, [x8], #0x8
00000000004324ec	str	x8, [sp, #0x10]
00000000004324f0	b	0x43257c
00000000004324f4	ldr	x9, [sp, #0x8]
00000000004324f8	sub	x8, x8, x9
00000000004324fc	asr	x28, x8, #3
0000000000432500	add	x9, x28, #0x1
0000000000432504	lsr	x10, x9, #61
0000000000432508	cbnz	x10, 0x432638
000000000043250c	asr	x10, x8, #2
0000000000432510	cmp	x10, x9
0000000000432514	csel	x9, x10, x9, hi
0000000000432518	cmp	x8, x23
000000000043251c	csel	x1, x9, x24, lo
0000000000432520	cbz	x1, 0x432530
0000000000432524	mov	x0, x22
0000000000432528	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP4PageEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000043252c	b	0x432534
0000000000432530	mov	x0, #0x0
0000000000432534	add	x9, x0, x28, lsl #3
0000000000432538	ldr	x8, [x27, x26, lsl #3]
000000000043253c	mov	x10, x9
0000000000432540	str	x8, [x10], #0x8
0000000000432544	ldp	x11, x8, [sp, #0x8]
0000000000432548	cmp	x8, x11
000000000043254c	b.eq	0x432564
0000000000432550	ldr	x12, [x8, #-0x8]!
0000000000432554	str	x12, [x9, #-0x8]!
0000000000432558	cmp	x8, x11
000000000043255c	b.ne	0x432550
0000000000432560	ldr	x8, [sp, #0x8]
0000000000432564	add	x11, x0, x1, lsl #3
0000000000432568	stp	x9, x10, [sp, #0x8]
000000000043256c	str	x11, [sp, #0x18]
0000000000432570	cbz	x8, 0x43257c
0000000000432574	mov	x0, x8
0000000000432578	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000043257c	ldr	x9, [x25, #0x8]
0000000000432580	cbz	x9, 0x432594
0000000000432584	mov	x8, x9
0000000000432588	ldr	x9, [x9]
000000000043258c	cbnz	x9, 0x432584
0000000000432590	b	0x4325a8
0000000000432594	ldr	x8, [x25, #0x10]
0000000000432598	ldr	x9, [x8]
000000000043259c	cmp	x9, x25
00000000004325a0	mov	x25, x8
00000000004325a4	b.ne	0x432594
00000000004325a8	mov	x25, x8
00000000004325ac	cmp	x8, x21
00000000004325b0	b.ne	0x4324d0
00000000004325b4	ldp	x0, x8, [sp, #0x8]
00000000004325b8	cmp	x0, x8
00000000004325bc	b.eq	0x432600
00000000004325c0	sub	w9, w19, #0xb0
00000000004325c4	sub	w10, w19, #0xb3
00000000004325c8	mov	x11, x0
00000000004325cc	cmp	w9, #0x3
00000000004325d0	b.lo	0x4325e0
00000000004325d4	cmp	w10, #0x3
00000000004325d8	b.lo	0x4325ec
00000000004325dc	cbnz	w19, 0x4325f4
00000000004325e0	ldr	x12, [x11]
00000000004325e4	str	w19, [x12, #0x28c]
00000000004325e8	cbnz	w19, 0x4325f4
00000000004325ec	ldr	x12, [x11]
00000000004325f0	str	w19, [x12, #0x288]
00000000004325f4	add	x11, x11, #0x8
00000000004325f8	cmp	x11, x8
00000000004325fc	b.ne	0x4325cc
0000000000432600	cbz	x0, 0x43260c
0000000000432604	str	x0, [sp, #0x10]
0000000000432608	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000043260c	ldp	x29, x30, [sp, #0x70]
0000000000432610	ldp	x20, x19, [sp, #0x60]
0000000000432614	ldp	x22, x21, [sp, #0x50]
0000000000432618	ldp	x24, x23, [sp, #0x40]
000000000043261c	ldp	x26, x25, [sp, #0x30]
0000000000432620	ldp	x28, x27, [sp, #0x20]
0000000000432624	add	sp, sp, #0x80
0000000000432628	ret
000000000043262c	add	x0, sp, #0x8
0000000000432630	bl	__ZNKSt3__16vectorIP4PageNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
0000000000432634	b	0x432640
0000000000432638	add	x0, sp, #0x8
000000000043263c	bl	__ZNKSt3__16vectorIP4PageNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
0000000000432640	brk	#0x1
0000000000432644	mov	x19, x0
0000000000432648	mov	x0, x21
000000000043264c	b	0x432670
0000000000432650	b	0x432660
0000000000432654	b	0x432660
0000000000432658	b	0x432660
000000000043265c	b	0x432660
0000000000432660	mov	x19, x0
0000000000432664	ldr	x0, [sp, #0x8]
0000000000432668	cbz	x0, 0x432674
000000000043266c	str	x0, [sp, #0x10]
0000000000432670	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000432674	mov	x0, x19
0000000000432678	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDTable::Align()`

- **符号原名**：`__ZN7CDTable5AlignEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：193 行

```asm
0000000000431d10	sub	sp, sp, #0x80
0000000000431d14	stp	x28, x27, [sp, #0x20]
0000000000431d18	stp	x26, x25, [sp, #0x30]
0000000000431d1c	stp	x24, x23, [sp, #0x40]
0000000000431d20	stp	x22, x21, [sp, #0x50]
0000000000431d24	stp	x20, x19, [sp, #0x60]
0000000000431d28	stp	x29, x30, [sp, #0x70]
0000000000431d2c	add	x29, sp, #0x70
0000000000431d30	mov	x19, x0
0000000000431d34	stp	xzr, xzr, [sp, #0x8]
0000000000431d38	str	xzr, [sp, #0x18]
0000000000431d3c	ldr	x8, [x0]
0000000000431d40	ldr	x8, [x8, #0xd8]
0000000000431d44	blr	x8
0000000000431d48	ldr	x8, [x0, #0x10]
0000000000431d4c	cbz	x8, 0x431e40
0000000000431d50	ldr	x8, [x19]
0000000000431d54	ldr	x8, [x8, #0xd8]
0000000000431d58	mov	x0, x19
0000000000431d5c	blr	x8
0000000000431d60	mov	x20, x0
0000000000431d64	ldrb	w8, [x0, #0x18]
0000000000431d68	cbz	w8, 0x431e68
0000000000431d6c	ldp	x21, x8, [x19, #0x120]
0000000000431d70	cmp	x21, x8
0000000000431d74	b.eq	0x431f68
0000000000431d78	add	x8, sp, #0x8
0000000000431d7c	add	x20, x8, #0x10
0000000000431d80	mov	x22, #0x7ffffffffffffff8
0000000000431d84	mov	x23, #0x1fffffffffffffff
0000000000431d88	ldp	x8, x9, [sp, #0x10]
0000000000431d8c	cmp	x8, x9
0000000000431d90	b.eq	0x431da4
0000000000431d94	ldr	x9, [x21]
0000000000431d98	str	x9, [x8], #0x8
0000000000431d9c	str	x8, [sp, #0x10]
0000000000431da0	b	0x431e2c
0000000000431da4	ldr	x9, [sp, #0x8]
0000000000431da8	sub	x8, x8, x9
0000000000431dac	asr	x24, x8, #3
0000000000431db0	add	x9, x24, #0x1
0000000000431db4	lsr	x10, x9, #61
0000000000431db8	cbnz	x10, 0x431fcc
0000000000431dbc	asr	x10, x8, #2
0000000000431dc0	cmp	x10, x9
0000000000431dc4	csel	x9, x10, x9, hi
0000000000431dc8	cmp	x8, x22
0000000000431dcc	csel	x1, x9, x23, lo
0000000000431dd0	cbz	x1, 0x431de0
0000000000431dd4	mov	x0, x20
0000000000431dd8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP4PageEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000431ddc	b	0x431de4
0000000000431de0	mov	x0, #0x0
0000000000431de4	add	x9, x0, x24, lsl #3
0000000000431de8	ldr	x8, [x21]
0000000000431dec	mov	x10, x9
0000000000431df0	str	x8, [x10], #0x8
0000000000431df4	ldp	x11, x8, [sp, #0x8]
0000000000431df8	cmp	x8, x11
0000000000431dfc	b.eq	0x431e14
0000000000431e00	ldr	x12, [x8, #-0x8]!
0000000000431e04	str	x12, [x9, #-0x8]!
0000000000431e08	cmp	x8, x11
0000000000431e0c	b.ne	0x431e00
0000000000431e10	ldr	x8, [sp, #0x8]
0000000000431e14	add	x11, x0, x1, lsl #3
0000000000431e18	stp	x9, x10, [sp, #0x8]
0000000000431e1c	str	x11, [sp, #0x18]
0000000000431e20	cbz	x8, 0x431e2c
0000000000431e24	mov	x0, x8
0000000000431e28	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000431e2c	add	x21, x21, #0x8
0000000000431e30	ldr	x8, [x19, #0x128]
0000000000431e34	cmp	x21, x8
0000000000431e38	b.ne	0x431d88
0000000000431e3c	b	0x431f68
0000000000431e40	add	x8, x19, #0x120
0000000000431e44	add	x9, sp, #0x8
0000000000431e48	cmp	x9, x8
0000000000431e4c	b.eq	0x431f68
0000000000431e50	ldp	x1, x2, [x19, #0x120]
0000000000431e54	sub	x8, x2, x1
0000000000431e58	asr	x3, x8, #3
0000000000431e5c	add	x0, sp, #0x8
0000000000431e60	bl	__ZNSt3__16vectorIP4PageNS_9allocatorIS2_EEE18__assign_with_sizeB8ue170006IPS2_S7_EEvT_T0_l
0000000000431e64	b	0x431f68
0000000000431e68	ldr	x24, [x20], #0x8
0000000000431e6c	cmp	x24, x20
0000000000431e70	b.eq	0x431f68
0000000000431e74	add	x8, sp, #0x8
0000000000431e78	add	x21, x8, #0x10
0000000000431e7c	mov	x22, #0x7ffffffffffffff8
0000000000431e80	mov	x23, #0x1fffffffffffffff
0000000000431e84	ldrsw	x25, [x24, #0x1c]
0000000000431e88	ldr	x26, [x19, #0x120]
0000000000431e8c	ldp	x8, x9, [sp, #0x10]
0000000000431e90	cmp	x8, x9
0000000000431e94	b.eq	0x431ea8
0000000000431e98	ldr	x9, [x26, x25, lsl #3]
0000000000431e9c	str	x9, [x8], #0x8
0000000000431ea0	str	x8, [sp, #0x10]
0000000000431ea4	b	0x431f30
0000000000431ea8	ldr	x9, [sp, #0x8]
0000000000431eac	sub	x8, x8, x9
0000000000431eb0	asr	x27, x8, #3
0000000000431eb4	add	x9, x27, #0x1
0000000000431eb8	lsr	x10, x9, #61
0000000000431ebc	cbnz	x10, 0x431fd8
0000000000431ec0	asr	x10, x8, #2
0000000000431ec4	cmp	x10, x9
0000000000431ec8	csel	x9, x10, x9, hi
0000000000431ecc	cmp	x8, x22
0000000000431ed0	csel	x1, x9, x23, lo
0000000000431ed4	cbz	x1, 0x431ee4
0000000000431ed8	mov	x0, x21
0000000000431edc	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP4PageEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000431ee0	b	0x431ee8
0000000000431ee4	mov	x0, #0x0
0000000000431ee8	add	x9, x0, x27, lsl #3
0000000000431eec	ldr	x8, [x26, x25, lsl #3]
0000000000431ef0	mov	x10, x9
0000000000431ef4	str	x8, [x10], #0x8
0000000000431ef8	ldp	x11, x8, [sp, #0x8]
0000000000431efc	cmp	x8, x11
0000000000431f00	b.eq	0x431f18
0000000000431f04	ldr	x12, [x8, #-0x8]!
0000000000431f08	str	x12, [x9, #-0x8]!
0000000000431f0c	cmp	x8, x11
0000000000431f10	b.ne	0x431f04
0000000000431f14	ldr	x8, [sp, #0x8]
0000000000431f18	add	x11, x0, x1, lsl #3
0000000000431f1c	stp	x9, x10, [sp, #0x8]
0000000000431f20	str	x11, [sp, #0x18]
0000000000431f24	cbz	x8, 0x431f30
0000000000431f28	mov	x0, x8
0000000000431f2c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000431f30	ldr	x9, [x24, #0x8]
0000000000431f34	cbz	x9, 0x431f48
0000000000431f38	mov	x8, x9
0000000000431f3c	ldr	x9, [x9]
0000000000431f40	cbnz	x9, 0x431f38
0000000000431f44	b	0x431f5c
0000000000431f48	ldr	x8, [x24, #0x10]
0000000000431f4c	ldr	x9, [x8]
0000000000431f50	cmp	x9, x24
0000000000431f54	mov	x24, x8
0000000000431f58	b.ne	0x431f48
0000000000431f5c	mov	x24, x8
0000000000431f60	cmp	x8, x20
0000000000431f64	b.ne	0x431e84
0000000000431f68	mov	x0, x19
0000000000431f6c	bl	__ZNK8CDObject9IsUndoingEv
0000000000431f70	tbnz	w0, #0x0, 0x431f98
0000000000431f74	ldp	x19, x8, [sp, #0x8]
0000000000431f78	cmp	x19, x8
0000000000431f7c	b.eq	0x431f9c
0000000000431f80	ldr	x0, [x19]
0000000000431f84	bl	__ZN4Page12AlignObjectsEv
0000000000431f88	add	x19, x19, #0x8
0000000000431f8c	ldr	x8, [sp, #0x10]
0000000000431f90	cmp	x19, x8
0000000000431f94	b.ne	0x431f80
0000000000431f98	ldr	x19, [sp, #0x8]
0000000000431f9c	cbz	x19, 0x431fac
0000000000431fa0	str	x19, [sp, #0x10]
0000000000431fa4	mov	x0, x19
0000000000431fa8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000431fac	ldp	x29, x30, [sp, #0x70]
0000000000431fb0	ldp	x20, x19, [sp, #0x60]
0000000000431fb4	ldp	x22, x21, [sp, #0x50]
0000000000431fb8	ldp	x24, x23, [sp, #0x40]
0000000000431fbc	ldp	x26, x25, [sp, #0x30]
0000000000431fc0	ldp	x28, x27, [sp, #0x20]
0000000000431fc4	add	sp, sp, #0x80
0000000000431fc8	ret
0000000000431fcc	add	x0, sp, #0x8
0000000000431fd0	bl	__ZNKSt3__16vectorIP4PageNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
0000000000431fd4	b	0x431fe0
0000000000431fd8	add	x0, sp, #0x8
0000000000431fdc	bl	__ZNKSt3__16vectorIP4PageNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
0000000000431fe0	brk	#0x1
0000000000431fe4	b	0x431ff8
0000000000431fe8	b	0x431ff8
0000000000431fec	b	0x431ff8
0000000000431ff0	b	0x431ff8
0000000000431ff4	b	0x431ff8
0000000000431ff8	mov	x19, x0
0000000000431ffc	ldr	x0, [sp, #0x8]
0000000000432000	cbz	x0, 0x43200c
0000000000432004	str	x0, [sp, #0x10]
0000000000432008	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000043200c	mov	x0, x19
0000000000432010	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDTable::ClearContents()`

- **符号原名**：`__ZN7CDTable13ClearContentsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：191 行

```asm
000000000042c0d0	sub	sp, sp, #0x80
000000000042c0d4	stp	x28, x27, [sp, #0x20]
000000000042c0d8	stp	x26, x25, [sp, #0x30]
000000000042c0dc	stp	x24, x23, [sp, #0x40]
000000000042c0e0	stp	x22, x21, [sp, #0x50]
000000000042c0e4	stp	x20, x19, [sp, #0x60]
000000000042c0e8	stp	x29, x30, [sp, #0x70]
000000000042c0ec	add	x29, sp, #0x70
000000000042c0f0	mov	x19, x0
000000000042c0f4	stp	xzr, xzr, [sp, #0x8]
000000000042c0f8	str	xzr, [sp, #0x18]
000000000042c0fc	ldr	x8, [x0]
000000000042c100	ldr	x8, [x8, #0xd8]
000000000042c104	blr	x8
000000000042c108	ldr	x8, [x0, #0x10]
000000000042c10c	cbz	x8, 0x42c200
000000000042c110	ldr	x8, [x19]
000000000042c114	ldr	x8, [x8, #0xd8]
000000000042c118	mov	x0, x19
000000000042c11c	blr	x8
000000000042c120	mov	x20, x0
000000000042c124	ldrb	w8, [x0, #0x18]
000000000042c128	cbz	w8, 0x42c228
000000000042c12c	ldp	x21, x8, [x19, #0x120]
000000000042c130	cmp	x21, x8
000000000042c134	b.eq	0x42c328
000000000042c138	add	x8, sp, #0x8
000000000042c13c	add	x20, x8, #0x10
000000000042c140	mov	x22, #0x7ffffffffffffff8
000000000042c144	mov	x23, #0x1fffffffffffffff
000000000042c148	ldp	x8, x9, [sp, #0x10]
000000000042c14c	cmp	x8, x9
000000000042c150	b.eq	0x42c164
000000000042c154	ldr	x9, [x21]
000000000042c158	str	x9, [x8], #0x8
000000000042c15c	str	x8, [sp, #0x10]
000000000042c160	b	0x42c1ec
000000000042c164	ldr	x9, [sp, #0x8]
000000000042c168	sub	x8, x8, x9
000000000042c16c	asr	x24, x8, #3
000000000042c170	add	x9, x24, #0x1
000000000042c174	lsr	x10, x9, #61
000000000042c178	cbnz	x10, 0x42c384
000000000042c17c	asr	x10, x8, #2
000000000042c180	cmp	x10, x9
000000000042c184	csel	x9, x10, x9, hi
000000000042c188	cmp	x8, x22
000000000042c18c	csel	x1, x9, x23, lo
000000000042c190	cbz	x1, 0x42c1a0
000000000042c194	mov	x0, x20
000000000042c198	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP4PageEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000042c19c	b	0x42c1a4
000000000042c1a0	mov	x0, #0x0
000000000042c1a4	add	x9, x0, x24, lsl #3
000000000042c1a8	ldr	x8, [x21]
000000000042c1ac	mov	x10, x9
000000000042c1b0	str	x8, [x10], #0x8
000000000042c1b4	ldp	x11, x8, [sp, #0x8]
000000000042c1b8	cmp	x8, x11
000000000042c1bc	b.eq	0x42c1d4
000000000042c1c0	ldr	x12, [x8, #-0x8]!
000000000042c1c4	str	x12, [x9, #-0x8]!
000000000042c1c8	cmp	x8, x11
000000000042c1cc	b.ne	0x42c1c0
000000000042c1d0	ldr	x8, [sp, #0x8]
000000000042c1d4	add	x11, x0, x1, lsl #3
000000000042c1d8	stp	x9, x10, [sp, #0x8]
000000000042c1dc	str	x11, [sp, #0x18]
000000000042c1e0	cbz	x8, 0x42c1ec
000000000042c1e4	mov	x0, x8
000000000042c1e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000042c1ec	add	x21, x21, #0x8
000000000042c1f0	ldr	x8, [x19, #0x128]
000000000042c1f4	cmp	x21, x8
000000000042c1f8	b.ne	0x42c148
000000000042c1fc	b	0x42c328
000000000042c200	add	x8, x19, #0x120
000000000042c204	add	x9, sp, #0x8
000000000042c208	cmp	x9, x8
000000000042c20c	b.eq	0x42c328
000000000042c210	ldp	x1, x2, [x19, #0x120]
000000000042c214	sub	x8, x2, x1
000000000042c218	asr	x3, x8, #3
000000000042c21c	add	x0, sp, #0x8
000000000042c220	bl	__ZNSt3__16vectorIP4PageNS_9allocatorIS2_EEE18__assign_with_sizeB8ue170006IPS2_S7_EEvT_T0_l
000000000042c224	b	0x42c328
000000000042c228	ldr	x24, [x20], #0x8
000000000042c22c	cmp	x24, x20
000000000042c230	b.eq	0x42c328
000000000042c234	add	x8, sp, #0x8
000000000042c238	add	x21, x8, #0x10
000000000042c23c	mov	x22, #0x7ffffffffffffff8
000000000042c240	mov	x23, #0x1fffffffffffffff
000000000042c244	ldrsw	x25, [x24, #0x1c]
000000000042c248	ldr	x26, [x19, #0x120]
000000000042c24c	ldp	x8, x9, [sp, #0x10]
000000000042c250	cmp	x8, x9
000000000042c254	b.eq	0x42c268
000000000042c258	ldr	x9, [x26, x25, lsl #3]
000000000042c25c	str	x9, [x8], #0x8
000000000042c260	str	x8, [sp, #0x10]
000000000042c264	b	0x42c2f0
000000000042c268	ldr	x9, [sp, #0x8]
000000000042c26c	sub	x8, x8, x9
000000000042c270	asr	x27, x8, #3
000000000042c274	add	x9, x27, #0x1
000000000042c278	lsr	x10, x9, #61
000000000042c27c	cbnz	x10, 0x42c390
000000000042c280	asr	x10, x8, #2
000000000042c284	cmp	x10, x9
000000000042c288	csel	x9, x10, x9, hi
000000000042c28c	cmp	x8, x22
000000000042c290	csel	x1, x9, x23, lo
000000000042c294	cbz	x1, 0x42c2a4
000000000042c298	mov	x0, x21
000000000042c29c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP4PageEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000042c2a0	b	0x42c2a8
000000000042c2a4	mov	x0, #0x0
000000000042c2a8	add	x9, x0, x27, lsl #3
000000000042c2ac	ldr	x8, [x26, x25, lsl #3]
000000000042c2b0	mov	x10, x9
000000000042c2b4	str	x8, [x10], #0x8
000000000042c2b8	ldp	x11, x8, [sp, #0x8]
000000000042c2bc	cmp	x8, x11
000000000042c2c0	b.eq	0x42c2d8
000000000042c2c4	ldr	x12, [x8, #-0x8]!
000000000042c2c8	str	x12, [x9, #-0x8]!
000000000042c2cc	cmp	x8, x11
000000000042c2d0	b.ne	0x42c2c4
000000000042c2d4	ldr	x8, [sp, #0x8]
000000000042c2d8	add	x11, x0, x1, lsl #3
000000000042c2dc	stp	x9, x10, [sp, #0x8]
000000000042c2e0	str	x11, [sp, #0x18]
000000000042c2e4	cbz	x8, 0x42c2f0
000000000042c2e8	mov	x0, x8
000000000042c2ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000042c2f0	ldr	x9, [x24, #0x8]
000000000042c2f4	cbz	x9, 0x42c308
000000000042c2f8	mov	x8, x9
000000000042c2fc	ldr	x9, [x9]
000000000042c300	cbnz	x9, 0x42c2f8
000000000042c304	b	0x42c31c
000000000042c308	ldr	x8, [x24, #0x10]
000000000042c30c	ldr	x9, [x8]
000000000042c310	cmp	x9, x24
000000000042c314	mov	x24, x8
000000000042c318	b.ne	0x42c308
000000000042c31c	mov	x24, x8
000000000042c320	cmp	x8, x20
000000000042c324	b.ne	0x42c244
000000000042c328	ldp	x19, x8, [sp, #0x8]
000000000042c32c	cmp	x19, x8
000000000042c330	b.eq	0x42c354
000000000042c334	ldr	x8, [x19]
000000000042c338	add	x0, x8, #0x518
000000000042c33c	bl	__ZNK11CdSelection5ClearEv
000000000042c340	add	x19, x19, #0x8
000000000042c344	ldr	x8, [sp, #0x10]
000000000042c348	cmp	x19, x8
000000000042c34c	b.ne	0x42c334
000000000042c350	ldr	x19, [sp, #0x8]
000000000042c354	cbz	x19, 0x42c364
000000000042c358	str	x19, [sp, #0x10]
000000000042c35c	mov	x0, x19
000000000042c360	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000042c364	ldp	x29, x30, [sp, #0x70]
000000000042c368	ldp	x20, x19, [sp, #0x60]
000000000042c36c	ldp	x22, x21, [sp, #0x50]
000000000042c370	ldp	x24, x23, [sp, #0x40]
000000000042c374	ldp	x26, x25, [sp, #0x30]
000000000042c378	ldp	x28, x27, [sp, #0x20]
000000000042c37c	add	sp, sp, #0x80
000000000042c380	ret
000000000042c384	add	x0, sp, #0x8
000000000042c388	bl	__ZNKSt3__16vectorIP4PageNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
000000000042c38c	b	0x42c398
000000000042c390	add	x0, sp, #0x8
000000000042c394	bl	__ZNKSt3__16vectorIP4PageNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
000000000042c398	brk	#0x1
000000000042c39c	b	0x42c3b0
000000000042c3a0	b	0x42c3b0
000000000042c3a4	b	0x42c3b0
000000000042c3a8	b	0x42c3b0
000000000042c3ac	b	0x42c3b0
000000000042c3b0	mov	x19, x0
000000000042c3b4	ldr	x0, [sp, #0x8]
000000000042c3b8	cbz	x0, 0x42c3c4
000000000042c3bc	str	x0, [sp, #0x10]
000000000042c3c0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000042c3c4	mov	x0, x19
000000000042c3c8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDTable::DeleteCol(int)`

- **符号原名**：`__ZN7CDTable9DeleteColEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：151 行

```asm
000000000042c5ac	stp	d9, d8, [sp, #-0x50]!
000000000042c5b0	stp	x24, x23, [sp, #0x10]
000000000042c5b4	stp	x22, x21, [sp, #0x20]
000000000042c5b8	stp	x20, x19, [sp, #0x30]
000000000042c5bc	stp	x29, x30, [sp, #0x40]
000000000042c5c0	add	x29, sp, #0x40
000000000042c5c4	mov	x20, x1
000000000042c5c8	mov	x19, x0
000000000042c5cc	bl	__ZNK8CDObject14IsUndoDisabledEv
000000000042c5d0	tbz	w0, #0x0, 0x42c628
000000000042c5d4	ldp	x9, x8, [x19, #0x108]
000000000042c5d8	sub	x8, x8, x9
000000000042c5dc	lsr	x8, x8, #3
000000000042c5e0	cmp	w8, #0x2
000000000042c5e4	b.lt	0x42c680
000000000042c5e8	sub	w21, w8, #0x1
000000000042c5ec	sub	w21, w21, #0x1
000000000042c5f0	ldp	x9, x8, [x19, #0xf0]
000000000042c5f4	sub	x8, x8, x9
000000000042c5f8	lsr	x8, x8, #3
000000000042c5fc	sub	w8, w8, #0x1
000000000042c600	madd	w8, w8, w21, w20
000000000042c604	ldr	x9, [x19, #0x120]
000000000042c608	ldr	x0, [x9, w8, sxtw #3]
000000000042c60c	cbz	x0, 0x42c61c
000000000042c610	ldr	x8, [x0]
000000000042c614	ldr	x8, [x8, #0x8]
000000000042c618	blr	x8
000000000042c61c	cmp	w21, #0x0
000000000042c620	b.gt	0x42c5ec
000000000042c624	b	0x42c680
000000000042c628	mov	x0, x19
000000000042c62c	bl	__ZNK8CDObject9IsUndoingEv
000000000042c630	tbnz	w0, #0x0, 0x42c650
000000000042c634	ldr	x8, [x19, #0x70]
000000000042c638	ldr	x0, [x8, #0x8]
000000000042c63c	ldr	x8, [x0, #0x100]
000000000042c640	cbnz	x8, 0x42c650
000000000042c644	ldr	x8, [x0]
000000000042c648	ldr	x8, [x8, #0xa0]
000000000042c64c	blr	x8
000000000042c650	mov	w0, #0x48
000000000042c654	bl	0x5759bc ; symbol stub for: __Znwm
000000000042c658	mov	x21, x0
000000000042c65c	mov	x1, x19
000000000042c660	mov	x2, x20
000000000042c664	bl	__ZN18UndoDeleteTableColC2EP7CDTablei
000000000042c668	ldr	x8, [x19]
000000000042c66c	ldr	x8, [x8, #0x1c8]
000000000042c670	mov	x0, x19
000000000042c674	mov	x1, x21
000000000042c678	mov	w2, #0x1
000000000042c67c	blr	x8
000000000042c680	ldp	x9, x8, [x19, #0x108]
000000000042c684	sub	x8, x8, x9
000000000042c688	lsr	x23, x8, #3
000000000042c68c	cmp	w23, #0x2
000000000042c690	b.lt	0x42c6e4
000000000042c694	ldr	x8, [x19, #0x128]
000000000042c698	sub	w9, w23, #0x2
000000000042c69c	ldr	x10, [x19, #0x120]
000000000042c6a0	ldp	x12, x11, [x19, #0xf0]
000000000042c6a4	sub	x11, x11, x12
000000000042c6a8	lsr	x11, x11, #3
000000000042c6ac	sub	w11, w11, #0x1
000000000042c6b0	madd	w9, w11, w9, w20
000000000042c6b4	add	x21, x10, w9, sxtw #3
000000000042c6b8	add	x1, x21, #0x8
000000000042c6bc	subs	x22, x8, x1
000000000042c6c0	b.eq	0x42c6d0
000000000042c6c4	mov	x0, x21
000000000042c6c8	mov	x2, x22
000000000042c6cc	bl	0x575e9c ; symbol stub for: _memmove
000000000042c6d0	add	x8, x21, x22
000000000042c6d4	str	x8, [x19, #0x128]
000000000042c6d8	sub	w23, w23, #0x1
000000000042c6dc	cmp	w23, #0x1
000000000042c6e0	b.hi	0x42c698
000000000042c6e4	ldr	x8, [x19]
000000000042c6e8	ldr	x8, [x8, #0x10]
000000000042c6ec	mov	x0, x19
000000000042c6f0	mov	w1, #0x0
000000000042c6f4	blr	x8
000000000042c6f8	tbnz	w20, #0x1f, 0x42c728
000000000042c6fc	ldp	x8, x9, [x19, #0xf0]
000000000042c700	sub	x10, x9, x8
000000000042c704	lsr	x10, x10, #3
000000000042c708	sub	w10, w10, #0x1
000000000042c70c	cmp	w10, w20
000000000042c710	b.le	0x42c72c
000000000042c714	add	w10, w20, #0x1
000000000042c718	ldr	d0, [x8, w10, uxtw #3]
000000000042c71c	ldr	d1, [x8, w20, uxtw #3]
000000000042c720	fsub	d8, d0, d1
000000000042c724	b	0x42c730
000000000042c728	ldp	x8, x9, [x19, #0xf0]
000000000042c72c	movi	d8, #0000000000000000
000000000042c730	add	x10, x8, w20, sxtw #3
000000000042c734	add	x21, x10, #0x8
000000000042c738	add	x1, x10, #0x10
000000000042c73c	sub	x22, x9, x1
000000000042c740	cmp	x9, x1
000000000042c744	b.eq	0x42c758
000000000042c748	mov	x0, x21
000000000042c74c	mov	x2, x22
000000000042c750	bl	0x575e9c ; symbol stub for: _memmove
000000000042c754	ldr	x8, [x19, #0xf0]
000000000042c758	add	x9, x21, x22
000000000042c75c	sub	x10, x9, x8
000000000042c760	str	x9, [x19, #0xf8]
000000000042c764	asr	x9, x10, #3
000000000042c768	add	w10, w20, #0x1
000000000042c76c	cmp	x9, w10, sxtw
000000000042c770	b.ls	0x42c790
000000000042c774	sxtw	x10, w10
000000000042c778	ldr	d0, [x8, x10, lsl #3]
000000000042c77c	fsub	d0, d0, d8
000000000042c780	str	d0, [x8, x10, lsl #3]
000000000042c784	add	x10, x10, #0x1
000000000042c788	cmp	x9, x10
000000000042c78c	b.hi	0x42c778
000000000042c790	mov	x0, x19
000000000042c794	mov	w1, #0x0
000000000042c798	bl	__ZN7CDTable23UpdatePageBoundingBoxesEb
000000000042c79c	ldr	x8, [x19]
000000000042c7a0	ldr	x8, [x8, #0xb0]
000000000042c7a4	mov	x0, x19
000000000042c7a8	blr	x8
000000000042c7ac	ldr	x0, [x19, #0x70]
000000000042c7b0	bl	__ZN4Page13ModifiedLassoEv
000000000042c7b4	ldr	x8, [x19, #0x70]
000000000042c7b8	ldr	x0, [x8, #0x8]
000000000042c7bc	ldr	x8, [x0]
000000000042c7c0	ldr	x8, [x8, #0x120]
000000000042c7c4	blr	x8
000000000042c7c8	ldr	x8, [x19, #0x70]
000000000042c7cc	add	x0, x8, #0x518
000000000042c7d0	bl	__ZNK12CdAllObjects10InvalidateEv
000000000042c7d4	ldr	x8, [x19, #0x70]
000000000042c7d8	add	x0, x8, #0x2b8
000000000042c7dc	ldp	x29, x30, [sp, #0x40]
000000000042c7e0	ldp	x20, x19, [sp, #0x30]
000000000042c7e4	ldp	x22, x21, [sp, #0x20]
000000000042c7e8	ldp	x24, x23, [sp, #0x10]
000000000042c7ec	ldp	d9, d8, [sp], #0x50
000000000042c7f0	b	__ZNK13CdLassoedOnly10InvalidateEv
000000000042c7f4	mov	x19, x0
000000000042c7f8	mov	x0, x21
000000000042c7fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000042c800	mov	x0, x19
000000000042c804	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDTable::HittingCol(cs::PointTemplate3D<double> const&, bool) const`

- **符号原名**：`__ZNK7CDTable10HittingColERKN2cs15PointTemplate3DIdEEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：126 行

```asm
0000000000432a88	stp	d9, d8, [sp, #-0x40]!
0000000000432a8c	stp	x22, x21, [sp, #0x10]
0000000000432a90	stp	x20, x19, [sp, #0x20]
0000000000432a94	stp	x29, x30, [sp, #0x30]
0000000000432a98	add	x29, sp, #0x30
0000000000432a9c	mov	x19, x1
0000000000432aa0	mov	x20, x0
0000000000432aa4	cbz	w2, 0x432c08
0000000000432aa8	ldr	x8, [x20]
0000000000432aac	ldr	x8, [x8, #0xd0]
0000000000432ab0	mov	x0, x20
0000000000432ab4	blr	x8
0000000000432ab8	ldr	x8, [x0, #0x10]
0000000000432abc	cbz	x8, 0x432c08
0000000000432ac0	mov	x0, x20
0000000000432ac4	mov	x1, x19
0000000000432ac8	bl	__ZNK7CDTable11HittingCellERKN2cs15PointTemplate3DIdEE
0000000000432acc	cmn	w0, #0x1
0000000000432ad0	b.eq	0x432c08
0000000000432ad4	ldp	x9, x8, [x20, #0xf0]
0000000000432ad8	sub	x8, x8, x9
0000000000432adc	lsr	x8, x8, #3
0000000000432ae0	sub	w8, w8, #0x1
0000000000432ae4	sdiv	w9, w0, w8
0000000000432ae8	msub	w19, w9, w8, w0
0000000000432aec	ldp	x10, x9, [x20, #0x108]
0000000000432af0	sub	x9, x9, x10
0000000000432af4	lsr	x9, x9, #3
0000000000432af8	sub	w9, w9, #0x1
0000000000432afc	mul	w9, w8, w9
0000000000432b00	cmp	w9, #0x1
0000000000432b04	b.lt	0x432c68
0000000000432b08	mov	w21, #0x0
0000000000432b0c	sdiv	w9, w21, w8
0000000000432b10	msub	w8, w9, w8, w21
0000000000432b14	cmp	w8, w19
0000000000432b18	b.eq	0x432b68
0000000000432b1c	ldr	x8, [x20]
0000000000432b20	ldr	x8, [x8, #0xd0]
0000000000432b24	mov	x0, x20
0000000000432b28	blr	x8
0000000000432b2c	ldr	x9, [x0, #0x8]!
0000000000432b30	cbz	x9, 0x432b68
0000000000432b34	mov	x8, x0
0000000000432b38	ldr	w10, [x9, #0x1c]
0000000000432b3c	add	x11, x9, #0x8
0000000000432b40	cmp	w10, w21
0000000000432b44	csel	x10, x11, x9, lt
0000000000432b48	csel	x8, x8, x9, lt
0000000000432b4c	ldr	x9, [x10]
0000000000432b50	cbnz	x9, 0x432b38
0000000000432b54	cmp	x8, x0
0000000000432b58	b.eq	0x432b68
0000000000432b5c	ldr	w8, [x8, #0x1c]
0000000000432b60	cmp	w8, w21
0000000000432b64	b.le	0x432c64
0000000000432b68	ldp	x9, x8, [x20, #0xf0]
0000000000432b6c	sub	x8, x8, x9
0000000000432b70	lsr	x8, x8, #3
0000000000432b74	sub	w8, w8, #0x1
0000000000432b78	sdiv	w9, w21, w8
0000000000432b7c	msub	w9, w9, w8, w21
0000000000432b80	cmp	w9, w19
0000000000432b84	b.ne	0x432be4
0000000000432b88	ldr	x8, [x20]
0000000000432b8c	ldr	x8, [x8, #0xd0]
0000000000432b90	mov	x0, x20
0000000000432b94	blr	x8
0000000000432b98	ldr	x9, [x0, #0x8]!
0000000000432b9c	cbz	x9, 0x432c64
0000000000432ba0	mov	x8, x0
0000000000432ba4	ldr	w10, [x9, #0x1c]
0000000000432ba8	add	x11, x9, #0x8
0000000000432bac	cmp	w10, w21
0000000000432bb0	csel	x10, x11, x9, lt
0000000000432bb4	csel	x8, x8, x9, lt
0000000000432bb8	ldr	x9, [x10]
0000000000432bbc	cbnz	x9, 0x432ba4
0000000000432bc0	cmp	x8, x0
0000000000432bc4	b.eq	0x432c64
0000000000432bc8	ldr	w8, [x8, #0x1c]
0000000000432bcc	cmp	w8, w21
0000000000432bd0	b.gt	0x432c64
0000000000432bd4	ldp	x9, x8, [x20, #0xf0]
0000000000432bd8	sub	x8, x8, x9
0000000000432bdc	lsr	x8, x8, #3
0000000000432be0	sub	w8, w8, #0x1
0000000000432be4	add	w21, w21, #0x1
0000000000432be8	ldp	x10, x9, [x20, #0x108]
0000000000432bec	sub	x9, x9, x10
0000000000432bf0	lsr	x9, x9, #3
0000000000432bf4	sub	w9, w9, #0x1
0000000000432bf8	mul	w9, w8, w9
0000000000432bfc	cmp	w21, w9
0000000000432c00	b.lt	0x432b0c
0000000000432c04	b	0x432c68
0000000000432c08	ldr	d0, [x20, #0x140]
0000000000432c0c	ldr	d1, [x19, #0x8]
0000000000432c10	fabd	d8, d0, d1
0000000000432c14	mov	x0, x20
0000000000432c18	bl	__ZNK8CDObject18GetInternToleranceEv
0000000000432c1c	fmov	d1, #1.50000000
0000000000432c20	fmul	d0, d0, d1
0000000000432c24	fcmp	d8, d0
0000000000432c28	b.hi	0x432c64
0000000000432c2c	ldp	x8, x9, [x20, #0xf0]
0000000000432c30	cmp	x8, x9
0000000000432c34	b.eq	0x432c64
0000000000432c38	ldr	d0, [x19]
0000000000432c3c	ldr	d1, [x20, #0x138]
0000000000432c40	fsub	d0, d0, d1
0000000000432c44	mov	w19, #-0x1
0000000000432c48	ldr	d1, [x8]
0000000000432c4c	fcmp	d0, d1
0000000000432c50	b.mi	0x432c68
0000000000432c54	add	x8, x8, #0x8
0000000000432c58	add	w19, w19, #0x1
0000000000432c5c	cmp	x8, x9
0000000000432c60	b.ne	0x432c48
0000000000432c64	mov	w19, #-0x1
0000000000432c68	mov	x0, x19
0000000000432c6c	ldp	x29, x30, [sp, #0x30]
0000000000432c70	ldp	x20, x19, [sp, #0x20]
0000000000432c74	ldp	x22, x21, [sp, #0x10]
0000000000432c78	ldp	d9, d8, [sp], #0x40
0000000000432c7c	ret
```

### `CDTable::HittingRow(cs::PointTemplate3D<double> const&, bool) const`

- **符号原名**：`__ZNK7CDTable10HittingRowERKN2cs15PointTemplate3DIdEEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：123 行

```asm
000000000043289c	stp	d9, d8, [sp, #-0x40]!
00000000004328a0	stp	x22, x21, [sp, #0x10]
00000000004328a4	stp	x20, x19, [sp, #0x20]
00000000004328a8	stp	x29, x30, [sp, #0x30]
00000000004328ac	add	x29, sp, #0x30
00000000004328b0	mov	x19, x1
00000000004328b4	mov	x20, x0
00000000004328b8	cbz	w2, 0x432a10
00000000004328bc	ldr	x8, [x20]
00000000004328c0	ldr	x8, [x8, #0xd0]
00000000004328c4	mov	x0, x20
00000000004328c8	blr	x8
00000000004328cc	ldr	x8, [x0, #0x10]
00000000004328d0	cbz	x8, 0x432a10
00000000004328d4	mov	x0, x20
00000000004328d8	mov	x1, x19
00000000004328dc	bl	__ZNK7CDTable11HittingCellERKN2cs15PointTemplate3DIdEE
00000000004328e0	cmn	w0, #0x1
00000000004328e4	b.eq	0x432a10
00000000004328e8	ldp	x9, x8, [x20, #0xf0]
00000000004328ec	sub	x8, x8, x9
00000000004328f0	lsr	x8, x8, #3
00000000004328f4	sub	w8, w8, #0x1
00000000004328f8	sdiv	w19, w0, w8
00000000004328fc	ldp	x10, x9, [x20, #0x108]
0000000000432900	sub	x9, x9, x10
0000000000432904	lsr	x9, x9, #3
0000000000432908	sub	w9, w9, #0x1
000000000043290c	mul	w9, w8, w9
0000000000432910	cmp	w9, #0x1
0000000000432914	b.lt	0x432a70
0000000000432918	mov	w21, #0x0
000000000043291c	sdiv	w8, w21, w8
0000000000432920	cmp	w8, w19
0000000000432924	b.eq	0x432974
0000000000432928	ldr	x8, [x20]
000000000043292c	ldr	x8, [x8, #0xd0]
0000000000432930	mov	x0, x20
0000000000432934	blr	x8
0000000000432938	ldr	x9, [x0, #0x8]!
000000000043293c	cbz	x9, 0x432974
0000000000432940	mov	x8, x0
0000000000432944	ldr	w10, [x9, #0x1c]
0000000000432948	add	x11, x9, #0x8
000000000043294c	cmp	w10, w21
0000000000432950	csel	x10, x11, x9, lt
0000000000432954	csel	x8, x8, x9, lt
0000000000432958	ldr	x9, [x10]
000000000043295c	cbnz	x9, 0x432944
0000000000432960	cmp	x8, x0
0000000000432964	b.eq	0x432974
0000000000432968	ldr	w8, [x8, #0x1c]
000000000043296c	cmp	w8, w21
0000000000432970	b.le	0x432a6c
0000000000432974	ldp	x9, x8, [x20, #0xf0]
0000000000432978	sub	x8, x8, x9
000000000043297c	lsr	x8, x8, #3
0000000000432980	sub	w8, w8, #0x1
0000000000432984	sdiv	w9, w21, w8
0000000000432988	cmp	w9, w19
000000000043298c	b.ne	0x4329ec
0000000000432990	ldr	x8, [x20]
0000000000432994	ldr	x8, [x8, #0xd0]
0000000000432998	mov	x0, x20
000000000043299c	blr	x8
00000000004329a0	ldr	x9, [x0, #0x8]!
00000000004329a4	cbz	x9, 0x432a6c
00000000004329a8	mov	x8, x0
00000000004329ac	ldr	w10, [x9, #0x1c]
00000000004329b0	add	x11, x9, #0x8
00000000004329b4	cmp	w10, w21
00000000004329b8	csel	x10, x11, x9, lt
00000000004329bc	csel	x8, x8, x9, lt
00000000004329c0	ldr	x9, [x10]
00000000004329c4	cbnz	x9, 0x4329ac
00000000004329c8	cmp	x8, x0
00000000004329cc	b.eq	0x432a6c
00000000004329d0	ldr	w8, [x8, #0x1c]
00000000004329d4	cmp	w8, w21
00000000004329d8	b.gt	0x432a6c
00000000004329dc	ldp	x9, x8, [x20, #0xf0]
00000000004329e0	sub	x8, x8, x9
00000000004329e4	lsr	x8, x8, #3
00000000004329e8	sub	w8, w8, #0x1
00000000004329ec	add	w21, w21, #0x1
00000000004329f0	ldp	x10, x9, [x20, #0x108]
00000000004329f4	sub	x9, x9, x10
00000000004329f8	lsr	x9, x9, #3
00000000004329fc	sub	w9, w9, #0x1
0000000000432a00	mul	w9, w8, w9
0000000000432a04	cmp	w21, w9
0000000000432a08	b.lt	0x43291c
0000000000432a0c	b	0x432a70
0000000000432a10	ldr	d0, [x20, #0x138]
0000000000432a14	ldr	d1, [x19]
0000000000432a18	fabd	d8, d0, d1
0000000000432a1c	mov	x0, x20
0000000000432a20	bl	__ZNK8CDObject18GetInternToleranceEv
0000000000432a24	fmov	d1, #1.50000000
0000000000432a28	fmul	d0, d0, d1
0000000000432a2c	fcmp	d8, d0
0000000000432a30	b.hi	0x432a6c
0000000000432a34	ldp	x8, x9, [x20, #0x108]
0000000000432a38	cmp	x8, x9
0000000000432a3c	b.eq	0x432a6c
0000000000432a40	ldr	d0, [x19, #0x8]
0000000000432a44	ldr	d1, [x20, #0x140]
0000000000432a48	fsub	d0, d0, d1
0000000000432a4c	mov	w19, #-0x1
0000000000432a50	ldr	d1, [x8]
0000000000432a54	fcmp	d0, d1
0000000000432a58	b.mi	0x432a70
0000000000432a5c	add	x8, x8, #0x8
0000000000432a60	add	w19, w19, #0x1
0000000000432a64	cmp	x8, x9
0000000000432a68	b.ne	0x432a50
0000000000432a6c	mov	w19, #-0x1
0000000000432a70	mov	x0, x19
0000000000432a74	ldp	x29, x30, [sp, #0x30]
0000000000432a78	ldp	x20, x19, [sp, #0x20]
0000000000432a7c	ldp	x22, x21, [sp, #0x10]
0000000000432a80	ldp	d9, d8, [sp], #0x40
0000000000432a84	ret
```

### `CDTable::DeleteRow(int)`

- **符号原名**：`__ZN7CDTable9DeleteRowEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：120 行

```asm
000000000042c3cc	stp	d9, d8, [sp, #-0x40]!
000000000042c3d0	stp	x22, x21, [sp, #0x10]
000000000042c3d4	stp	x20, x19, [sp, #0x20]
000000000042c3d8	stp	x29, x30, [sp, #0x30]
000000000042c3dc	add	x29, sp, #0x30
000000000042c3e0	mov	x20, x1
000000000042c3e4	mov	x19, x0
000000000042c3e8	bl	__ZNK8CDObject14IsUndoDisabledEv
000000000042c3ec	tbnz	w0, #0x0, 0x42c448
000000000042c3f0	mov	x0, x19
000000000042c3f4	bl	__ZNK8CDObject9IsUndoingEv
000000000042c3f8	tbnz	w0, #0x0, 0x42c418
000000000042c3fc	ldr	x8, [x19, #0x70]
000000000042c400	ldr	x0, [x8, #0x8]
000000000042c404	ldr	x8, [x0, #0x100]
000000000042c408	cbnz	x8, 0x42c418
000000000042c40c	ldr	x8, [x0]
000000000042c410	ldr	x8, [x8, #0xa0]
000000000042c414	blr	x8
000000000042c418	mov	w0, #0x48
000000000042c41c	bl	0x5759bc ; symbol stub for: __Znwm
000000000042c420	mov	x21, x0
000000000042c424	mov	x1, x19
000000000042c428	mov	x2, x20
000000000042c42c	bl	__ZN18UndoDeleteTableRowC2EP7CDTablei
000000000042c430	ldr	x8, [x19]
000000000042c434	ldr	x8, [x8, #0x1c8]
000000000042c438	mov	x0, x19
000000000042c43c	mov	x1, x21
000000000042c440	mov	w2, #0x1
000000000042c444	blr	x8
000000000042c448	ldp	x9, x8, [x19, #0xf0]
000000000042c44c	sub	x8, x8, x9
000000000042c450	lsr	x8, x8, #3
000000000042c454	subs	w8, w8, #0x1
000000000042c458	b.eq	0x42c48c
000000000042c45c	mul	w9, w8, w20
000000000042c460	ldp	x10, x11, [x19, #0x120]
000000000042c464	add	x21, x10, w9, sxtw #3
000000000042c468	add	w8, w9, w8
000000000042c46c	add	x1, x10, w8, sxtw #3
000000000042c470	subs	x22, x11, x1
000000000042c474	b.eq	0x42c484
000000000042c478	mov	x0, x21
000000000042c47c	mov	x2, x22
000000000042c480	bl	0x575e9c ; symbol stub for: _memmove
000000000042c484	add	x8, x21, x22
000000000042c488	str	x8, [x19, #0x128]
000000000042c48c	ldr	x8, [x19]
000000000042c490	ldr	x8, [x8, #0x10]
000000000042c494	mov	x0, x19
000000000042c498	mov	w1, #0x0
000000000042c49c	blr	x8
000000000042c4a0	tbnz	w20, #0x1f, 0x42c4d0
000000000042c4a4	ldp	x8, x9, [x19, #0x108]
000000000042c4a8	sub	x10, x9, x8
000000000042c4ac	lsr	x10, x10, #3
000000000042c4b0	sub	w10, w10, #0x1
000000000042c4b4	cmp	w10, w20
000000000042c4b8	b.le	0x42c4d4
000000000042c4bc	add	w10, w20, #0x1
000000000042c4c0	ldr	d0, [x8, w10, uxtw #3]
000000000042c4c4	ldr	d1, [x8, w20, uxtw #3]
000000000042c4c8	fsub	d8, d0, d1
000000000042c4cc	b	0x42c4d8
000000000042c4d0	ldp	x8, x9, [x19, #0x108]
000000000042c4d4	movi	d8, #0000000000000000
000000000042c4d8	add	x10, x8, w20, sxtw #3
000000000042c4dc	add	x21, x10, #0x8
000000000042c4e0	add	x1, x10, #0x10
000000000042c4e4	sub	x22, x9, x1
000000000042c4e8	cmp	x9, x1
000000000042c4ec	b.eq	0x42c500
000000000042c4f0	mov	x0, x21
000000000042c4f4	mov	x2, x22
000000000042c4f8	bl	0x575e9c ; symbol stub for: _memmove
000000000042c4fc	ldr	x8, [x19, #0x108]
000000000042c500	add	x9, x21, x22
000000000042c504	sub	x10, x9, x8
000000000042c508	str	x9, [x19, #0x110]
000000000042c50c	asr	x9, x10, #3
000000000042c510	add	w10, w20, #0x1
000000000042c514	cmp	x9, w10, sxtw
000000000042c518	b.ls	0x42c538
000000000042c51c	sxtw	x10, w10
000000000042c520	ldr	d0, [x8, x10, lsl #3]
000000000042c524	fsub	d0, d0, d8
000000000042c528	str	d0, [x8, x10, lsl #3]
000000000042c52c	add	x10, x10, #0x1
000000000042c530	cmp	x9, x10
000000000042c534	b.hi	0x42c520
000000000042c538	mov	x0, x19
000000000042c53c	mov	w1, #0x0
000000000042c540	bl	__ZN7CDTable23UpdatePageBoundingBoxesEb
000000000042c544	ldr	x8, [x19]
000000000042c548	ldr	x8, [x8, #0xb0]
000000000042c54c	mov	x0, x19
000000000042c550	blr	x8
000000000042c554	ldr	x0, [x19, #0x70]
000000000042c558	bl	__ZN4Page13ModifiedLassoEv
000000000042c55c	ldr	x8, [x19, #0x70]
000000000042c560	ldr	x0, [x8, #0x8]
000000000042c564	ldr	x8, [x0]
000000000042c568	ldr	x8, [x8, #0x120]
000000000042c56c	blr	x8
000000000042c570	ldr	x8, [x19, #0x70]
000000000042c574	add	x0, x8, #0x518
000000000042c578	bl	__ZNK12CdAllObjects10InvalidateEv
000000000042c57c	ldr	x8, [x19, #0x70]
000000000042c580	add	x0, x8, #0x2b8
000000000042c584	ldp	x29, x30, [sp, #0x30]
000000000042c588	ldp	x20, x19, [sp, #0x20]
000000000042c58c	ldp	x22, x21, [sp, #0x10]
000000000042c590	ldp	d9, d8, [sp], #0x40
000000000042c594	b	__ZNK13CdLassoedOnly10InvalidateEv
000000000042c598	mov	x19, x0
000000000042c59c	mov	x0, x21
000000000042c5a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000042c5a4	mov	x0, x19
000000000042c5a8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDTable::GetOwnBounds() const`

- **符号原名**：`__ZNK7CDTable12GetOwnBoundsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：113 行

```asm
000000000042b060	sub	sp, sp, #0x90
000000000042b064	stp	d9, d8, [sp, #0x40]
000000000042b068	stp	x24, x23, [sp, #0x50]
000000000042b06c	stp	x22, x21, [sp, #0x60]
000000000042b070	stp	x20, x19, [sp, #0x70]
000000000042b074	stp	x29, x30, [sp, #0x80]
000000000042b078	add	x29, sp, #0x80
000000000042b07c	mov	x20, x0
000000000042b080	mov	x19, x8
000000000042b084	movi.2d	v4, #0000000000000000
000000000042b088	stp	q4, q4, [x8]
000000000042b08c	ldp	x11, x10, [x0, #0x108]
000000000042b090	sub	x8, x10, x11
000000000042b094	cmp	x8, #0x8
000000000042b098	b.eq	0x42b1ec
000000000042b09c	mov	x22, #0x0
000000000042b0a0	mov	w21, #0x0
000000000042b0a4	ldp	x9, x8, [x20, #0xf0]
000000000042b0a8	fmov	d8, #0.50000000
000000000042b0ac	sub	x12, x8, x9
000000000042b0b0	cmp	x12, #0x8
000000000042b0b4	b.eq	0x42b1c0
000000000042b0b8	mov	x10, #0x0
000000000042b0bc	mov	w23, #0x0
000000000042b0c0	add	w11, w21, #0x1
000000000042b0c4	sxtw	x24, w11
000000000042b0c8	stp	q4, q4, [sp]
000000000042b0cc	sub	x11, x8, x9
000000000042b0d0	lsr	x11, x11, #3
000000000042b0d4	sub	w11, w11, #0x1
000000000042b0d8	madd	w11, w11, w21, w23
000000000042b0dc	ldr	x12, [x20, #0x120]
000000000042b0e0	ldr	x11, [x12, w11, uxtw #3]
000000000042b0e4	ldr	x12, [x20, #0x108]
000000000042b0e8	ldr	d0, [x12, x22, lsl #3]
000000000042b0ec	ldp	d2, d1, [x20, #0x138]
000000000042b0f0	fadd	d0, d0, d1
000000000042b0f4	ldr	d3, [x11, #0xd18]
000000000042b0f8	fmul	d3, d3, d8
000000000042b0fc	fsub	d0, d0, d3
000000000042b100	str	d0, [sp]
000000000042b104	ldr	d0, [x9, x10, lsl #3]
000000000042b108	fadd	d0, d0, d2
000000000042b10c	ldr	d3, [x11, #0xce8]
000000000042b110	fmul	d3, d3, d8
000000000042b114	fsub	d0, d0, d3
000000000042b118	str	d0, [sp, #0x8]
000000000042b11c	ldr	d0, [x12, x24, lsl #3]
000000000042b120	fadd	d0, d1, d0
000000000042b124	ldr	d1, [x11, #0xd78]
000000000042b128	fmul	d1, d1, d8
000000000042b12c	fadd	d0, d0, d1
000000000042b130	fadd	d0, d0, d8
000000000042b134	str	d0, [sp, #0x10]
000000000042b138	add	w10, w23, #0x1
000000000042b13c	ldr	d0, [x9, w10, sxtw #3]
000000000042b140	fadd	d0, d2, d0
000000000042b144	ldr	d1, [x11, #0xd48]
000000000042b148	fmul	d1, d1, d8
000000000042b14c	fadd	d0, d0, d1
000000000042b150	fadd	d0, d0, d8
000000000042b154	str	d0, [sp, #0x18]
000000000042b158	orr	w10, w21, w23
000000000042b15c	cbnz	w10, 0x42b16c
000000000042b160	ldp	q0, q1, [sp]
000000000042b164	stp	q0, q1, [x19]
000000000042b168	b	0x42b18c
000000000042b16c	add	x8, sp, #0x20
000000000042b170	mov	x1, sp
000000000042b174	mov	x0, x19
000000000042b178	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
000000000042b17c	movi.2d	v4, #0000000000000000
000000000042b180	ldp	q0, q1, [sp, #0x20]
000000000042b184	stp	q0, q1, [x19]
000000000042b188	ldp	x9, x8, [x20, #0xf0]
000000000042b18c	sub	x10, x8, x9
000000000042b190	cmp	x10, #0x18
000000000042b194	b.lo	0x42b1bc
000000000042b198	lsr	x10, x10, #3
000000000042b19c	add	w10, w23, w10
000000000042b1a0	sub	w23, w10, #0x2
000000000042b1a4	sxtw	x10, w23
000000000042b1a8	sub	x11, x8, x9
000000000042b1ac	asr	x11, x11, #3
000000000042b1b0	sub	x11, x11, #0x1
000000000042b1b4	cmp	x11, w23, sxtw
000000000042b1b8	b.hi	0x42b0c8
000000000042b1bc	ldp	x11, x10, [x20, #0x108]
000000000042b1c0	sub	x12, x10, x11
000000000042b1c4	cmp	x12, #0x18
000000000042b1c8	b.lo	0x42b1ec
000000000042b1cc	lsr	x13, x12, #3
000000000042b1d0	add	w13, w21, w13
000000000042b1d4	sub	w21, w13, #0x2
000000000042b1d8	sxtw	x22, w21
000000000042b1dc	asr	x12, x12, #3
000000000042b1e0	sub	x12, x12, #0x1
000000000042b1e4	cmp	x12, w21, sxtw
000000000042b1e8	b.hi	0x42b0ac
000000000042b1ec	mov	x0, x20
000000000042b1f0	bl	__ZNK8CDObject14GetPropLineWidEv
000000000042b1f4	dup.2d	v0, v0[0]
000000000042b1f8	ldp	q1, q2, [x19]
000000000042b1fc	fsub.2d	v1, v1, v0
000000000042b200	fadd.2d	v0, v0, v2
000000000042b204	stp	q1, q0, [x19]
000000000042b208	ldp	x29, x30, [sp, #0x80]
000000000042b20c	ldp	x20, x19, [sp, #0x70]
000000000042b210	ldp	x22, x21, [sp, #0x60]
000000000042b214	ldp	x24, x23, [sp, #0x50]
000000000042b218	ldp	d9, d8, [sp, #0x40]
000000000042b21c	add	sp, sp, #0x90
000000000042b220	ret
```

### `CDTable::SetCellBoundaryStyle(int, WhichBorder, BorderLineType)`

- **符号原名**：`__ZN7CDTable20SetCellBoundaryStyleEi11WhichBorder14BorderLineType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：111 行

```asm
000000000042cf1c	stp	x24, x23, [sp, #-0x40]!
000000000042cf20	stp	x22, x21, [sp, #0x10]
000000000042cf24	stp	x20, x19, [sp, #0x20]
000000000042cf28	stp	x29, x30, [sp, #0x30]
000000000042cf2c	add	x29, sp, #0x30
000000000042cf30	mov	x19, x3
000000000042cf34	mov	x20, x2
000000000042cf38	mov	x23, x1
000000000042cf3c	mov	x22, x0
000000000042cf40	tbnz	w1, #0x1f, 0x42cf60
000000000042cf44	mov	w8, w23
000000000042cf48	ldp	x9, x10, [x22, #0x120]
000000000042cf4c	sub	x10, x10, x9
000000000042cf50	cmp	x8, x10, asr #3
000000000042cf54	b.hs	0x42cf60
000000000042cf58	ldr	x21, [x9, x8, lsl #3]
000000000042cf5c	b	0x42cf64
000000000042cf60	mov	x21, #0x0
000000000042cf64	mov	w0, #0xe0
000000000042cf68	bl	0x5759bc ; symbol stub for: __Znwm
000000000042cf6c	mov	x24, x0
000000000042cf70	mov	x1, x21
000000000042cf74	bl	__ZN16UndoChangeBorderC2EP4Page
000000000042cf78	ldr	x8, [x22]
000000000042cf7c	ldr	x8, [x8, #0x1c8]
000000000042cf80	mov	x0, x22
000000000042cf84	mov	x1, x24
000000000042cf88	mov	w2, #0x1
000000000042cf8c	blr	x8
000000000042cf90	ldp	x9, x8, [x22, #0xf0]
000000000042cf94	sub	x8, x8, x9
000000000042cf98	lsr	x8, x8, #3
000000000042cf9c	sub	w8, w8, #0x1
000000000042cfa0	sdiv	w1, w23, w8
000000000042cfa4	msub	w2, w1, w8, w23
000000000042cfa8	mov	x0, x22
000000000042cfac	mov	x3, x20
000000000042cfb0	bl	__ZNK7CDTable20GetAdjacentCellIndexEii11WhichBorder
000000000042cfb4	cmn	w0, #0x1
000000000042cfb8	b.eq	0x42d010
000000000042cfbc	tbnz	w0, #0x1f, 0x42cfdc
000000000042cfc0	mov	w8, w0
000000000042cfc4	ldp	x9, x10, [x22, #0x120]
000000000042cfc8	sub	x10, x10, x9
000000000042cfcc	cmp	x8, x10, asr #3
000000000042cfd0	b.hs	0x42cfdc
000000000042cfd4	ldr	x23, [x9, x8, lsl #3]
000000000042cfd8	b	0x42cfe0
000000000042cfdc	mov	x23, #0x0
000000000042cfe0	mov	w0, #0xe0
000000000042cfe4	bl	0x5759bc ; symbol stub for: __Znwm
000000000042cfe8	mov	x24, x0
000000000042cfec	mov	x1, x23
000000000042cff0	bl	__ZN16UndoChangeBorderC2EP4Page
000000000042cff4	ldr	x8, [x22]
000000000042cff8	ldr	x8, [x8, #0x1c8]
000000000042cffc	mov	x0, x22
000000000042d000	mov	x1, x24
000000000042d004	mov	w2, #0x1
000000000042d008	blr	x8
000000000042d00c	b	0x42d014
000000000042d010	mov	x23, #0x0
000000000042d014	cmp	w20, #0x3
000000000042d018	b.hi	0x42d0ac
000000000042d01c	mov	w8, w20
000000000042d020	adrp	x9, 365 ; 0x59a000
000000000042d024	add	x9, x9, #0xb5f
000000000042d028	adr	x10, #16
000000000042d02c	ldrb	w11, [x9, x8]
000000000042d030	add	x10, x10, x11, lsl #2
000000000042d034	br	x10
000000000042d038	add	x0, x21, #0xd08
000000000042d03c	mov	x1, x19
000000000042d040	bl	__ZN14BorderLineType6UpdateERKS_
000000000042d044	cbz	x23, 0x42d0ac
000000000042d048	add	x0, x23, #0xd68
000000000042d04c	b	0x42d094
000000000042d050	add	x0, x21, #0xcd8
000000000042d054	mov	x1, x19
000000000042d058	bl	__ZN14BorderLineType6UpdateERKS_
000000000042d05c	cbz	x23, 0x42d0ac
000000000042d060	add	x0, x23, #0xd38
000000000042d064	b	0x42d094
000000000042d068	add	x0, x21, #0xd68
000000000042d06c	mov	x1, x19
000000000042d070	bl	__ZN14BorderLineType6UpdateERKS_
000000000042d074	cbz	x23, 0x42d0ac
000000000042d078	add	x0, x23, #0xd08
000000000042d07c	b	0x42d094
000000000042d080	add	x0, x21, #0xd38
000000000042d084	mov	x1, x19
000000000042d088	bl	__ZN14BorderLineType6UpdateERKS_
000000000042d08c	cbz	x23, 0x42d0ac
000000000042d090	add	x0, x23, #0xcd8
000000000042d094	mov	x1, x19
000000000042d098	ldp	x29, x30, [sp, #0x30]
000000000042d09c	ldp	x20, x19, [sp, #0x20]
000000000042d0a0	ldp	x22, x21, [sp, #0x10]
000000000042d0a4	ldp	x24, x23, [sp], #0x40
000000000042d0a8	b	__ZN14BorderLineType6UpdateERKS_
000000000042d0ac	ldp	x29, x30, [sp, #0x30]
000000000042d0b0	ldp	x20, x19, [sp, #0x20]
000000000042d0b4	ldp	x22, x21, [sp, #0x10]
000000000042d0b8	ldp	x24, x23, [sp], #0x40
000000000042d0bc	ret
000000000042d0c0	b	0x42d0c4
000000000042d0c4	mov	x19, x0
000000000042d0c8	mov	x0, x24
000000000042d0cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000042d0d0	mov	x0, x19
000000000042d0d4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDTable::GetSelectedColorSet() const`

- **符号原名**：`__ZNK7CDTable19GetSelectedColorSetEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：99 行

```asm
000000000042c9f8	sub	sp, sp, #0x60
000000000042c9fc	stp	x24, x23, [sp, #0x20]
000000000042ca00	stp	x22, x21, [sp, #0x30]
000000000042ca04	stp	x20, x19, [sp, #0x40]
000000000042ca08	stp	x29, x30, [sp, #0x50]
000000000042ca0c	add	x29, sp, #0x50
000000000042ca10	mov	x19, x8
000000000042ca14	str	xzr, [x8, #0x10]
000000000042ca18	str	xzr, [x8, #0x8]!
000000000042ca1c	str	x8, [x19]
000000000042ca20	ldp	x22, x8, [x0, #0x120]
000000000042ca24	cmp	x22, x8
000000000042ca28	b.eq	0x42cb3c
000000000042ca2c	mov	x20, x0
000000000042ca30	add	x8, sp, #0x8
000000000042ca34	add	x21, x8, #0x8
000000000042ca38	ldr	x23, [x22]
000000000042ca3c	ldr	x24, [x20, #0x120]
000000000042ca40	ldr	x8, [x20]
000000000042ca44	ldr	x8, [x8, #0xd0]
000000000042ca48	mov	x0, x20
000000000042ca4c	blr	x8
000000000042ca50	ldr	x8, [x0, #0x10]
000000000042ca54	cbz	x8, 0x42ca74
000000000042ca58	sub	x8, x22, x24
000000000042ca5c	lsr	x1, x8, #3
000000000042ca60	ldr	x8, [x20]
000000000042ca64	ldr	x8, [x8, #0x80]
000000000042ca68	mov	x0, x20
000000000042ca6c	blr	x8
000000000042ca70	cbz	w0, 0x42cb2c
000000000042ca74	add	x1, x23, #0xd20
000000000042ca78	mov	x0, x19
000000000042ca7c	mov	x2, x1
000000000042ca80	bl	__ZNSt3__16__treeI7CDColorNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JRKS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
000000000042ca84	add	x1, x23, #0xcf0
000000000042ca88	mov	x0, x19
000000000042ca8c	mov	x2, x1
000000000042ca90	bl	__ZNSt3__16__treeI7CDColorNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JRKS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
000000000042ca94	add	x1, x23, #0xd80
000000000042ca98	mov	x0, x19
000000000042ca9c	mov	x2, x1
000000000042caa0	bl	__ZNSt3__16__treeI7CDColorNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JRKS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
000000000042caa4	add	x1, x23, #0xd50
000000000042caa8	mov	x0, x19
000000000042caac	mov	x2, x1
000000000042cab0	bl	__ZNSt3__16__treeI7CDColorNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JRKS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
000000000042cab4	ldr	x24, [x23, #0xc8]
000000000042cab8	add	x23, x23, #0xd0
000000000042cabc	cmp	x24, x23
000000000042cac0	b.eq	0x42cb2c
000000000042cac4	ldr	x0, [x24, #0x20]
000000000042cac8	ldr	x8, [x0]
000000000042cacc	ldr	x9, [x8, #0x310]
000000000042cad0	add	x8, sp, #0x8
000000000042cad4	blr	x9
000000000042cad8	ldr	x1, [sp, #0x8]
000000000042cadc	mov	x0, x19
000000000042cae0	mov	x2, x21
000000000042cae4	bl	__ZNSt3__13setI7CDColorNS_4lessIS1_EENS_9allocatorIS1_EEE6insertB8ue170006INS_21__tree_const_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEEEvT_SE_
000000000042cae8	ldr	x1, [sp, #0x10]
000000000042caec	add	x0, sp, #0x8
000000000042caf0	bl	__ZNSt3__16__treeI7CDColorNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
000000000042caf4	ldr	x9, [x24, #0x8]
000000000042caf8	cbz	x9, 0x42cb0c
000000000042cafc	mov	x8, x9
000000000042cb00	ldr	x9, [x9]
000000000042cb04	cbnz	x9, 0x42cafc
000000000042cb08	b	0x42cb20
000000000042cb0c	ldr	x8, [x24, #0x10]
000000000042cb10	ldr	x9, [x8]
000000000042cb14	cmp	x9, x24
000000000042cb18	mov	x24, x8
000000000042cb1c	b.ne	0x42cb0c
000000000042cb20	mov	x24, x8
000000000042cb24	cmp	x8, x23
000000000042cb28	b.ne	0x42cac4
000000000042cb2c	add	x22, x22, #0x8
000000000042cb30	ldr	x8, [x20, #0x128]
000000000042cb34	cmp	x22, x8
000000000042cb38	b.ne	0x42ca38
000000000042cb3c	ldp	x29, x30, [sp, #0x50]
000000000042cb40	ldp	x20, x19, [sp, #0x40]
000000000042cb44	ldp	x22, x21, [sp, #0x30]
000000000042cb48	ldp	x24, x23, [sp, #0x20]
000000000042cb4c	add	sp, sp, #0x60
000000000042cb50	ret
000000000042cb54	b	0x42cb6c
000000000042cb58	mov	x20, x0
000000000042cb5c	ldr	x1, [sp, #0x10]
000000000042cb60	add	x0, sp, #0x8
000000000042cb64	bl	__ZNSt3__16__treeI7CDColorNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
000000000042cb68	b	0x42cb70
000000000042cb6c	mov	x20, x0
000000000042cb70	ldr	x1, [x19, #0x8]
000000000042cb74	mov	x0, x19
000000000042cb78	bl	__ZNSt3__16__treeI7CDColorNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
000000000042cb7c	mov	x0, x20
000000000042cb80	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDTable::UpdateCursor(short&, ToolID, short, cs::PointTemplate3D<double> const&, bool, bool) const`

- **符号原名**：`__ZNK7CDTable12UpdateCursorERs6ToolIDsRKN2cs15PointTemplate3DIdEEbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：94 行

```asm
000000000042d7b8	cmp	w2, #0xf
000000000042d7bc	b.ne	0x42d8dc
000000000042d7c0	stp	x22, x21, [sp, #-0x30]!
000000000042d7c4	stp	x20, x19, [sp, #0x10]
000000000042d7c8	stp	x29, x30, [sp, #0x20]
000000000042d7cc	add	x29, sp, #0x20
000000000042d7d0	mov	x22, x4
000000000042d7d4	mov	x19, x1
000000000042d7d8	mov	x21, x0
000000000042d7dc	mov	x1, x4
000000000042d7e0	bl	__ZNK7CDTable14HittingRowLineERKN2cs15PointTemplate3DIdEE
000000000042d7e4	mov	x20, x0
000000000042d7e8	mov	x0, x21
000000000042d7ec	mov	x1, x22
000000000042d7f0	bl	__ZNK7CDTable14HittingColLineERKN2cs15PointTemplate3DIdEE
000000000042d7f4	cbz	w20, 0x42d810
000000000042d7f8	ldp	x9, x8, [x21, #0x108]
000000000042d7fc	sub	x8, x8, x9
000000000042d800	lsr	x8, x8, #3
000000000042d804	sub	w8, w8, #0x1
000000000042d808	cmp	w20, w8
000000000042d80c	b.ne	0x42d81c
000000000042d810	tbz	w0, #0x1f, 0x42d81c
000000000042d814	mov	w11, #0x138
000000000042d818	b	0x42d8cc
000000000042d81c	ldp	x9, x8, [x21, #0xf0]
000000000042d820	sub	x8, x8, x9
000000000042d824	lsr	x9, x8, #3
000000000042d828	sub	w11, w9, #0x1
000000000042d82c	cmp	w0, w11
000000000042d830	ccmp	w20, #0x0, #0x4, eq
000000000042d834	b.gt	0x42d84c
000000000042d838	ldp	x10, x9, [x21, #0x108]
000000000042d83c	sub	x9, x9, x10
000000000042d840	lsr	x10, x9, #3
000000000042d844	sub	w12, w10, #0x1
000000000042d848	b	0x42d864
000000000042d84c	ldp	x10, x9, [x21, #0x108]
000000000042d850	sub	x9, x9, x10
000000000042d854	lsr	x10, x9, #3
000000000042d858	sub	w12, w10, #0x1
000000000042d85c	cmp	w20, w12
000000000042d860	b.ne	0x42d8c8
000000000042d864	cmp	w20, w12
000000000042d868	ccmp	w0, #0x1, #0x8, eq
000000000042d86c	b.ge	0x42d880
000000000042d870	cbnz	w0, 0x42d888
000000000042d874	mov	w10, #0x1
000000000042d878	cbnz	w20, 0x42d898
000000000042d87c	b	0x42d8f8
000000000042d880	cmp	w0, w11
000000000042d884	b.ne	0x42d8c8
000000000042d888	mov	w10, #0x0
000000000042d88c	cmp	w0, w11
000000000042d890	b.ne	0x42d8a0
000000000042d894	cbz	w20, 0x42d8a0
000000000042d898	cmp	w20, w12
000000000042d89c	b.ne	0x42d8c0
000000000042d8a0	cmn	w20, #0x1
000000000042d8a4	b.eq	0x42d8b0
000000000042d8a8	cmn	w0, #0x1
000000000042d8ac	b.eq	0x42d814
000000000042d8b0	cmn	w20, #0x1
000000000042d8b4	b.ne	0x42d8e0
000000000042d8b8	cmn	w0, #0x1
000000000042d8bc	b.eq	0x42d8e0
000000000042d8c0	mov	w11, #0x137
000000000042d8c4	b	0x42d8cc
000000000042d8c8	mov	w11, #0x139
000000000042d8cc	strh	w11, [x19]
000000000042d8d0	ldp	x29, x30, [sp, #0x20]
000000000042d8d4	ldp	x20, x19, [sp, #0x10]
000000000042d8d8	ldp	x22, x21, [sp], #0x30
000000000042d8dc	ret
000000000042d8e0	mov	w11, #0x2
000000000042d8e4	cmn	w20, #0x1
000000000042d8e8	b.eq	0x42d8cc
000000000042d8ec	cmn	w0, #0x1
000000000042d8f0	b.eq	0x42d8cc
000000000042d8f4	cbnz	w20, 0x42d910
000000000042d8f8	asr	x8, x8, #3
000000000042d8fc	sub	x8, x8, #0x1
000000000042d900	cmp	x8, w0, sxtw
000000000042d904	b.ne	0x42d910
000000000042d908	mov	w11, #0x13a
000000000042d90c	b	0x42d8cc
000000000042d910	asr	x8, x9, #3
000000000042d914	sub	x8, x8, #0x1
000000000042d918	cmp	x8, w20, sxtw
000000000042d91c	cset	w8, eq
000000000042d920	tst	w10, w8
000000000042d924	mov	w8, #0x139
000000000042d928	cinc	w11, w8, ne
000000000042d92c	b	0x42d8cc
```

### `CDTable::Transform(cs::MatrixTemplate2D<double> const&)`

- **符号原名**：`__ZN7CDTable9TransformERKN2cs16MatrixTemplate2DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：94 行

```asm
000000000042e014	sub	sp, sp, #0x80
000000000042e018	stp	d9, d8, [sp, #0x40]
000000000042e01c	stp	x22, x21, [sp, #0x50]
000000000042e020	stp	x20, x19, [sp, #0x60]
000000000042e024	stp	x29, x30, [sp, #0x70]
000000000042e028	add	x29, sp, #0x70
000000000042e02c	mov	x20, x1
000000000042e030	mov	x19, x0
000000000042e034	bl	__ZNK8CDObject14IsUndoDisabledEv
000000000042e038	tbnz	w0, #0x0, 0x42e068
000000000042e03c	mov	w0, #0x78
000000000042e040	bl	0x5759bc ; symbol stub for: __Znwm
000000000042e044	mov	x21, x0
000000000042e048	mov	x1, x19
000000000042e04c	bl	__ZN18UndoTransformTableC2EP7CDTable
000000000042e050	ldr	x8, [x19]
000000000042e054	ldr	x8, [x8, #0x1c8]
000000000042e058	mov	x0, x19
000000000042e05c	mov	x1, x21
000000000042e060	mov	w2, #0x1
000000000042e064	blr	x8
000000000042e068	ldr	x8, [x19]
000000000042e06c	ldr	x8, [x8, #0xb0]
000000000042e070	mov	x0, x19
000000000042e074	blr	x8
000000000042e078	mov	x0, x19
000000000042e07c	mov	x1, x20
000000000042e080	bl	__ZN8CDObject9TransformERKN2cs16MatrixTemplate2DIdEE
000000000042e084	ldr	x8, [x19]
000000000042e088	ldr	x9, [x8, #0x1f8]
000000000042e08c	add	x21, sp, #0x28
000000000042e090	add	x8, sp, #0x28
000000000042e094	mov	x0, x19
000000000042e098	blr	x9
000000000042e09c	ld1r.2d	{ v0 }, [x21], #8
000000000042e0a0	ldr	d1, [x21]
000000000042e0a4	ldp	q2, q3, [x20]
000000000042e0a8	fmul.2d	v1, v3, v1[0]
000000000042e0ac	fmla.2d	v1, v0, v2
000000000042e0b0	ldr	q0, [x20, #0x20]
000000000042e0b4	fadd.2d	v0, v0, v1
000000000042e0b8	str	q0, [sp]
000000000042e0bc	ldr	d0, [sp, #0x38]
000000000042e0c0	str	d0, [sp, #0x10]
000000000042e0c4	ldr	x8, [x19]
000000000042e0c8	ldr	x8, [x8, #0x200]
000000000042e0cc	mov	x1, sp
000000000042e0d0	mov	x0, x19
000000000042e0d4	blr	x8
000000000042e0d8	ldp	d3, d0, [x20, #0x10]
000000000042e0dc	fmul	d0, d0, d0
000000000042e0e0	ldp	d4, d1, [x20]
000000000042e0e4	fmadd	d1, d1, d1, d0
000000000042e0e8	fmov	d2, #-1.00000000
000000000042e0ec	fadd	d0, d1, d2
000000000042e0f0	fabs	d5, d0
000000000042e0f4	fmul	d0, d3, d3
000000000042e0f8	fmadd	d0, d4, d4, d0
000000000042e0fc	adrp	x8, 348 ; 0x58a000
000000000042e100	ldr	d3, [x8, #0x3d8]
000000000042e104	fcmp	d5, d3
000000000042e108	b.gt	0x42e11c
000000000042e10c	fadd	d2, d0, d2
000000000042e110	fabs	d2, d2
000000000042e114	fcmp	d2, d3
000000000042e118	b.le	0x42e160
000000000042e11c	fsqrt	d8, d1
000000000042e120	ldr	x8, [x19]
000000000042e124	ldr	x9, [x8, #0x1d0]
000000000042e128	fsqrt	d9, d0
000000000042e12c	mov	x8, sp
000000000042e130	mov	x0, x19
000000000042e134	blr	x9
000000000042e138	ldp	d0, d1, [sp]
000000000042e13c	ldp	d2, d3, [sp, #0x10]
000000000042e140	fsub	d2, d2, d0
000000000042e144	fmadd	d0, d2, d8, d0
000000000042e148	fsub	d2, d3, d1
000000000042e14c	fmadd	d1, d2, d9, d1
000000000042e150	stp	d0, d1, [sp, #0x10]
000000000042e154	mov	x1, sp
000000000042e158	mov	x0, x19
000000000042e15c	bl	__ZN7CDTable7RescaleERKN2cs12RectTemplateIdEE
000000000042e160	ldp	x29, x30, [sp, #0x70]
000000000042e164	ldp	x20, x19, [sp, #0x60]
000000000042e168	ldp	x22, x21, [sp, #0x50]
000000000042e16c	ldp	d9, d8, [sp, #0x40]
000000000042e170	add	sp, sp, #0x80
000000000042e174	ret
000000000042e178	mov	x19, x0
000000000042e17c	mov	x0, x21
000000000042e180	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000042e184	mov	x0, x19
000000000042e188	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDTable::GetSubObjectsInPolygon(CwPoly const&) const`

- **符号原名**：`__ZNK7CDTable22GetSubObjectsInPolygonERK6CwPoly`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：91 行

```asm
000000000042d37c	sub	sp, sp, #0x60
000000000042d380	stp	x24, x23, [sp, #0x20]
000000000042d384	stp	x22, x21, [sp, #0x30]
000000000042d388	stp	x20, x19, [sp, #0x40]
000000000042d38c	stp	x29, x30, [sp, #0x50]
000000000042d390	add	x29, sp, #0x50
000000000042d394	mov	x21, x1
000000000042d398	mov	x20, x0
000000000042d39c	ldr	x8, [x0]
000000000042d3a0	ldr	x8, [x8, #0xd0]
000000000042d3a4	blr	x8
000000000042d3a8	mov	x19, x0
000000000042d3ac	mov	x22, x0
000000000042d3b0	ldr	x1, [x22, #0x8]!
000000000042d3b4	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
000000000042d3b8	str	x22, [x19]
000000000042d3bc	str	xzr, [x19, #0x10]
000000000042d3c0	str	xzr, [x22]
000000000042d3c4	strb	wzr, [x19, #0x18]
000000000042d3c8	ldr	x8, [x20]
000000000042d3cc	ldr	x9, [x8, #0x1d0]
000000000042d3d0	mov	x8, sp
000000000042d3d4	mov	x0, x20
000000000042d3d8	blr	x9
000000000042d3dc	mov	x2, sp
000000000042d3e0	mov	x0, x20
000000000042d3e4	mov	x1, x21
000000000042d3e8	bl	__ZNK8CDObject11IsInPolygonERK6CwPolyRKN2cs12RectTemplateIdEE
000000000042d3ec	tbz	w0, #0x0, 0x42d400
000000000042d3f0	ldr	w1, [x20, #0x2c]
000000000042d3f4	mov	x0, x19
000000000042d3f8	bl	__ZN8SubIndex6InsertEi
000000000042d3fc	b	0x42d4cc
000000000042d400	ldp	x11, x10, [x20, #0x108]
000000000042d404	sub	x8, x10, x11
000000000042d408	cmp	x8, #0x8
000000000042d40c	b.eq	0x42d4cc
000000000042d410	mov	x22, #0x0
000000000042d414	ldp	x9, x8, [x20, #0xf0]
000000000042d418	sub	x12, x8, x9
000000000042d41c	cmp	x12, #0x8
000000000042d420	b.eq	0x42d4b4
000000000042d424	mov	x23, #0x0
000000000042d428	sub	x10, x8, x9
000000000042d42c	lsr	x10, x10, #3
000000000042d430	sub	w10, w10, #0x1
000000000042d434	mul	w10, w22, w10
000000000042d438	add	x10, x23, x10
000000000042d43c	tbnz	w10, #0x1f, 0x42d498
000000000042d440	and	x10, x10, #0xffffffff
000000000042d444	ldp	x11, x12, [x20, #0x120]
000000000042d448	sub	x12, x12, x11
000000000042d44c	cmp	x10, x12, asr #3
000000000042d450	b.hs	0x42d498
000000000042d454	ldr	x0, [x11, x10, lsl #3]
000000000042d458	cbz	x0, 0x42d498
000000000042d45c	mov	x8, sp
000000000042d460	bl	__ZNK4Page35GetPageInternRectInContainingCoordsEv
000000000042d464	mov	x2, sp
000000000042d468	mov	x0, x20
000000000042d46c	mov	x1, x21
000000000042d470	bl	__ZNK8CDObject11IsInPolygonERK6CwPolyRKN2cs12RectTemplateIdEE
000000000042d474	cbz	w0, 0x42d494
000000000042d478	ldp	x9, x8, [x20, #0xf0]
000000000042d47c	sub	x8, x8, x9
000000000042d480	lsr	x8, x8, #3
000000000042d484	sub	w8, w8, #0x1
000000000042d488	madd	w1, w22, w8, w23
000000000042d48c	mov	x0, x19
000000000042d490	bl	__ZN8SubIndex6InsertEi
000000000042d494	ldp	x9, x8, [x20, #0xf0]
000000000042d498	add	x23, x23, #0x1
000000000042d49c	sub	x10, x8, x9
000000000042d4a0	asr	x10, x10, #3
000000000042d4a4	sub	x10, x10, #0x1
000000000042d4a8	cmp	x10, x23
000000000042d4ac	b.hi	0x42d428
000000000042d4b0	ldp	x11, x10, [x20, #0x108]
000000000042d4b4	add	x22, x22, #0x1
000000000042d4b8	sub	x12, x10, x11
000000000042d4bc	asr	x12, x12, #3
000000000042d4c0	sub	x12, x12, #0x1
000000000042d4c4	cmp	x12, x22
000000000042d4c8	b.hi	0x42d418
000000000042d4cc	mov	x0, x19
000000000042d4d0	ldp	x29, x30, [sp, #0x50]
000000000042d4d4	ldp	x20, x19, [sp, #0x40]
000000000042d4d8	ldp	x22, x21, [sp, #0x30]
000000000042d4dc	ldp	x24, x23, [sp, #0x20]
000000000042d4e0	add	sp, sp, #0x60
000000000042d4e4	ret
```

### `CDTable::WriteCDX(CdSelection const&, int&) const`

- **符号原名**：`__ZNK7CDTable8WriteCDXERK11CdSelectionRi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：88 行

```asm
0000000000433544	sub	sp, sp, #0x60
0000000000433548	stp	x24, x23, [sp, #0x20]
000000000043354c	stp	x22, x21, [sp, #0x30]
0000000000433550	stp	x20, x19, [sp, #0x40]
0000000000433554	stp	x29, x30, [sp, #0x50]
0000000000433558	add	x29, sp, #0x50
000000000043355c	mov	x20, x2
0000000000433560	mov	x22, x1
0000000000433564	mov	x21, x0
0000000000433568	mov	w0, #0x138
000000000043356c	bl	0x5759bc ; symbol stub for: __Znwm
0000000000433570	mov	x19, x0
0000000000433574	ldr	w1, [x21, #0x2c]
0000000000433578	bl	0x574858 ; symbol stub for: __ZN8CDXTableC1Ei
000000000043357c	ldr	w8, [x21, #0x28]
0000000000433580	tbnz	w8, #0x1f, 0x433594
0000000000433584	ldr	w9, [x19, #0xf0]
0000000000433588	orr	w9, w9, #0x8
000000000043358c	str	w9, [x19, #0xf0]
0000000000433590	strh	w8, [x19, #0x58]
0000000000433594	ldr	x8, [x21]
0000000000433598	ldr	x9, [x8, #0x1d0]
000000000043359c	mov	x23, sp
00000000004335a0	mov	x8, sp
00000000004335a4	mov	x0, x21
00000000004335a8	blr	x9
00000000004335ac	add	x8, x23, #0x10
00000000004335b0	add	x9, x23, #0x18
00000000004335b4	ldr	w10, [x19, #0xf0]
00000000004335b8	orr	w10, w10, #0x4
00000000004335bc	ldp	d0, d1, [sp]
00000000004335c0	ld1.d	{ v0 }[1], [x8]
00000000004335c4	str	w10, [x19, #0xf0]
00000000004335c8	mov	x8, #0x40f0000000000000
00000000004335cc	dup.2d	v2, x8
00000000004335d0	fmul.2d	v0, v0, v2
00000000004335d4	fmov.2d	v3, #20.00000000
00000000004335d8	fdiv.2d	v0, v0, v3
00000000004335dc	fcvtzs.2d	v0, v0
00000000004335e0	ld1.d	{ v1 }[1], [x9]
00000000004335e4	fmul.2d	v1, v1, v2
00000000004335e8	fdiv.2d	v1, v1, v3
00000000004335ec	fcvtzs.2d	v1, v1
00000000004335f0	sli.2d	v0, v1, #0x20
00000000004335f4	stur	q0, [x19, #0x48]
00000000004335f8	ldr	x23, [x21, #0x120]
00000000004335fc	ldr	x8, [x21, #0x128]
0000000000433600	cmp	x23, x8
0000000000433604	b.eq	0x433640
0000000000433608	ldr	x0, [x23]
000000000043360c	mov	x8, sp
0000000000433610	bl	__ZNK4Page35GetPageInternRectInContainingCoordsEv
0000000000433614	ldr	x8, [x23]
0000000000433618	add	x0, x8, #0x518
000000000043361c	mov	x2, sp
0000000000433620	mov	x1, x20
0000000000433624	mov	w3, #0x0
0000000000433628	bl	__Z12WriteCDXPageRK11CdSelectionRiPN2cs12RectTemplateIdEEb
000000000043362c	mov	x1, x0
0000000000433630	mov	x0, x19
0000000000433634	bl	0x5748e8 ; symbol stub for: __ZN9CDXObject8AddChildEPS_
0000000000433638	add	x23, x23, #0x8
000000000043363c	b	0x4335fc
0000000000433640	mov	x0, x22
0000000000433644	mov	x1, x20
0000000000433648	mov	x2, x21
000000000043364c	mov	x3, x19
0000000000433650	bl	__Z18WriteCDObjectToCDXRK11CdSelectionRiPK8CDObjectP16CDXGraphicObject
0000000000433654	mov	x0, x19
0000000000433658	ldp	x29, x30, [sp, #0x50]
000000000043365c	ldp	x20, x19, [sp, #0x40]
0000000000433660	ldp	x22, x21, [sp, #0x30]
0000000000433664	ldp	x24, x23, [sp, #0x20]
0000000000433668	add	sp, sp, #0x60
000000000043366c	ret
0000000000433670	b	0x433688
0000000000433674	b	0x433688
0000000000433678	mov	x20, x0
000000000043367c	mov	x0, x19
0000000000433680	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000433684	b	0x43369c
0000000000433688	mov	x20, x0
000000000043368c	ldr	x8, [x19]
0000000000433690	ldr	x8, [x8, #0x48]
0000000000433694	mov	x0, x19
0000000000433698	blr	x8
000000000043369c	mov	x0, x20
00000000004336a0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDTable::GetSelectionLogicalBounds() const`

- **符号原名**：`__ZNK7CDTable25GetSelectionLogicalBoundsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：78 行

```asm
000000000042b224	sub	sp, sp, #0x90
000000000042b228	stp	x24, x23, [sp, #0x50]
000000000042b22c	stp	x22, x21, [sp, #0x60]
000000000042b230	stp	x20, x19, [sp, #0x70]
000000000042b234	stp	x29, x30, [sp, #0x80]
000000000042b238	add	x29, sp, #0x80
000000000042b23c	mov	x19, x0
000000000042b240	mov	x20, x8
000000000042b244	ldr	x8, [x0, #0x18]
000000000042b248	cbz	x8, 0x42b334
000000000042b24c	movi.2d	v0, #0000000000000000
000000000042b250	stp	q0, q0, [x20]
000000000042b254	ldr	x23, [x19, #0x8]
000000000042b258	add	x22, x19, #0x10
000000000042b25c	cmp	x23, x22
000000000042b260	b.eq	0x42b31c
000000000042b264	mov	w24, #0x0
000000000042b268	fmov.2d	v0, #0.50000000
000000000042b26c	str	q0, [sp]
000000000042b270	ldrsw	x8, [x23, #0x1c]
000000000042b274	ldr	x9, [x19, #0x120]
000000000042b278	ldr	x21, [x9, x8, lsl #3]
000000000042b27c	add	x8, sp, #0x10
000000000042b280	mov	x0, x21
000000000042b284	bl	__ZNK4Page35GetPageInternRectInContainingCoordsEv
000000000042b288	add	x8, x21, #0xce8
000000000042b28c	ldr	d0, [x21, #0xd18]
000000000042b290	ld1.d	{ v0 }[1], [x8]
000000000042b294	ldp	q3, q1, [sp]
000000000042b298	fmul.2d	v0, v0, v3
000000000042b29c	ldr	q2, [sp, #0x20]
000000000042b2a0	fsub.2d	v0, v1, v0
000000000042b2a4	add	x8, x21, #0xd48
000000000042b2a8	ldr	d1, [x21, #0xd78]
000000000042b2ac	ld1.d	{ v1 }[1], [x8]
000000000042b2b0	fmul.2d	v1, v1, v3
000000000042b2b4	fadd.2d	v1, v2, v1
000000000042b2b8	stp	q0, q1, [sp, #0x10]
000000000042b2bc	tbz	w24, #0x0, 0x42b2d8
000000000042b2c0	add	x8, sp, #0x30
000000000042b2c4	add	x1, sp, #0x10
000000000042b2c8	mov	x0, x20
000000000042b2cc	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
000000000042b2d0	ldp	q0, q1, [sp, #0x30]
000000000042b2d4	b	0x42b2dc
000000000042b2d8	ldp	q0, q1, [sp, #0x10]
000000000042b2dc	stp	q0, q1, [x20]
000000000042b2e0	ldr	x9, [x23, #0x8]
000000000042b2e4	cbz	x9, 0x42b2f8
000000000042b2e8	mov	x8, x9
000000000042b2ec	ldr	x9, [x9]
000000000042b2f0	cbnz	x9, 0x42b2e8
000000000042b2f4	b	0x42b30c
000000000042b2f8	ldr	x8, [x23, #0x10]
000000000042b2fc	ldr	x9, [x8]
000000000042b300	cmp	x9, x23
000000000042b304	mov	x23, x8
000000000042b308	b.ne	0x42b2f8
000000000042b30c	mov	w24, #0x1
000000000042b310	mov	x23, x8
000000000042b314	cmp	x8, x22
000000000042b318	b.ne	0x42b270
000000000042b31c	ldp	x29, x30, [sp, #0x80]
000000000042b320	ldp	x20, x19, [sp, #0x70]
000000000042b324	ldp	x22, x21, [sp, #0x60]
000000000042b328	ldp	x24, x23, [sp, #0x50]
000000000042b32c	add	sp, sp, #0x90
000000000042b330	ret
000000000042b334	ldr	x8, [x19]
000000000042b338	ldr	x1, [x8, #0x1d0]
000000000042b33c	mov	x8, x20
000000000042b340	mov	x0, x19
000000000042b344	ldp	x29, x30, [sp, #0x80]
000000000042b348	ldp	x20, x19, [sp, #0x70]
000000000042b34c	ldp	x22, x21, [sp, #0x60]
000000000042b350	ldp	x24, x23, [sp, #0x50]
000000000042b354	add	sp, sp, #0x90
000000000042b358	br	x1
```

### `CDTable::IsSubObjectInPolygon(CwPoly const&) const`

- **符号原名**：`__ZNK7CDTable20IsSubObjectInPolygonERK6CwPoly`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：77 行

```asm
000000000042d248	sub	sp, sp, #0x60
000000000042d24c	stp	x24, x23, [sp, #0x20]
000000000042d250	stp	x22, x21, [sp, #0x30]
000000000042d254	stp	x20, x19, [sp, #0x40]
000000000042d258	stp	x29, x30, [sp, #0x50]
000000000042d25c	add	x29, sp, #0x50
000000000042d260	mov	x19, x1
000000000042d264	mov	x20, x0
000000000042d268	ldr	x8, [x0]
000000000042d26c	ldr	x9, [x8, #0x1d0]
000000000042d270	mov	x8, sp
000000000042d274	blr	x9
000000000042d278	mov	x2, sp
000000000042d27c	mov	x0, x20
000000000042d280	mov	x1, x19
000000000042d284	bl	__ZNK8CDObject11IsInPolygonERK6CwPolyRKN2cs12RectTemplateIdEE
000000000042d288	tbz	w0, #0x0, 0x42d294
000000000042d28c	mov	w21, #0x1
000000000042d290	b	0x42d2a8
000000000042d294	ldp	x11, x10, [x20, #0x108]
000000000042d298	sub	x8, x10, x11
000000000042d29c	cmp	x8, #0x8
000000000042d2a0	b.ne	0x42d2c4
000000000042d2a4	mov	w21, #0x0
000000000042d2a8	and	w0, w21, #0x1
000000000042d2ac	ldp	x29, x30, [sp, #0x50]
000000000042d2b0	ldp	x20, x19, [sp, #0x40]
000000000042d2b4	ldp	x22, x21, [sp, #0x30]
000000000042d2b8	ldp	x24, x23, [sp, #0x20]
000000000042d2bc	add	sp, sp, #0x60
000000000042d2c0	ret
000000000042d2c4	mov	w22, #0x0
000000000042d2c8	mov	x23, #0x0
000000000042d2cc	mov	w21, #0x0
000000000042d2d0	ldp	x9, x8, [x20, #0xf0]
000000000042d2d4	sub	x12, x8, x9
000000000042d2d8	cmp	x12, #0x8
000000000042d2dc	b.eq	0x42d354
000000000042d2e0	mov	x24, #0x0
000000000042d2e4	sub	x10, x8, x9
000000000042d2e8	lsr	x10, x10, #3
000000000042d2ec	sub	w10, w10, #0x1
000000000042d2f0	mul	w10, w22, w10
000000000042d2f4	add	x10, x24, x10
000000000042d2f8	tbnz	w10, #0x1f, 0x42d338
000000000042d2fc	and	x10, x10, #0xffffffff
000000000042d300	ldp	x11, x12, [x20, #0x120]
000000000042d304	sub	x12, x12, x11
000000000042d308	cmp	x10, x12, asr #3
000000000042d30c	b.hs	0x42d338
000000000042d310	ldr	x0, [x11, x10, lsl #3]
000000000042d314	cbz	x0, 0x42d338
000000000042d318	mov	x8, sp
000000000042d31c	bl	__ZNK4Page35GetPageInternRectInContainingCoordsEv
000000000042d320	mov	x2, sp
000000000042d324	mov	x0, x20
000000000042d328	mov	x1, x19
000000000042d32c	bl	__ZNK8CDObject11IsInPolygonERK6CwPolyRKN2cs12RectTemplateIdEE
000000000042d330	tbnz	w0, #0x0, 0x42d374
000000000042d334	ldp	x9, x8, [x20, #0xf0]
000000000042d338	add	x24, x24, #0x1
000000000042d33c	sub	x10, x8, x9
000000000042d340	asr	x10, x10, #3
000000000042d344	sub	x10, x10, #0x1
000000000042d348	cmp	x10, x24
000000000042d34c	b.hi	0x42d2e4
000000000042d350	ldp	x11, x10, [x20, #0x108]
000000000042d354	add	x23, x23, #0x1
000000000042d358	sub	x8, x10, x11
000000000042d35c	asr	x8, x8, #3
000000000042d360	sub	x8, x8, #0x1
000000000042d364	add	w22, w22, #0x1
000000000042d368	cmp	x8, x23
000000000042d36c	b.hi	0x42d2d0
000000000042d370	b	0x42d2a8
000000000042d374	mov	w21, #0x1
000000000042d378	b	0x42d350
```

### `CDTable::GetCellBoundaryStyle(int, WhichBorder) const`

- **符号原名**：`__ZNK7CDTable20GetCellBoundaryStyleEi11WhichBorder`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：74 行

```asm
000000000042fa48	stp	x20, x19, [sp, #-0x20]!
000000000042fa4c	stp	x29, x30, [sp, #0x10]
000000000042fa50	add	x29, sp, #0x10
000000000042fa54	mov	x19, x8
000000000042fa58	tbnz	w1, #0x1f, 0x42fa78
000000000042fa5c	mov	w8, w1
000000000042fa60	ldp	x9, x10, [x0, #0x120]
000000000042fa64	sub	x10, x10, x9
000000000042fa68	cmp	x8, x10, asr #3
000000000042fa6c	b.hs	0x42fa78
000000000042fa70	ldr	x20, [x9, x8, lsl #3]
000000000042fa74	b	0x42fa7c
000000000042fa78	mov	x20, #0x0
000000000042fa7c	cmp	w2, #0x3
000000000042fa80	b.hi	0x42facc
000000000042fa84	mov	w8, w2
000000000042fa88	adrp	x9, 363 ; 0x59a000
000000000042fa8c	add	x9, x9, #0xb63
000000000042fa90	adr	x10, #16
000000000042fa94	ldrb	w11, [x9, x8]
000000000042fa98	add	x10, x10, x11, lsl #2
000000000042fa9c	br	x10
000000000042faa0	adrp	x8, 632 ; 0x6a7000
000000000042faa4	add	x8, x8, #0x828
000000000042faa8	add	x8, x8, #0x10
000000000042faac	str	x8, [x19]
000000000042fab0	ldr	q0, [x20, #0xd10]
000000000042fab4	stur	q0, [x19, #0x8]
000000000042fab8	add	x0, x19, #0x18
000000000042fabc	add	x1, x20, #0xd20
000000000042fac0	bl	__ZN7CDColorC1ERKS_
000000000042fac4	ldrb	w8, [x20, #0xd30]
000000000042fac8	b	0x42fb60
000000000042facc	mov	x0, x19
000000000042fad0	mov	x1, x20
000000000042fad4	ldp	x29, x30, [sp, #0x10]
000000000042fad8	ldp	x20, x19, [sp], #0x20
000000000042fadc	b	__ZN14BorderLineTypeC2EPK4Page
000000000042fae0	adrp	x8, 632 ; 0x6a7000
000000000042fae4	add	x8, x8, #0x828
000000000042fae8	add	x8, x8, #0x10
000000000042faec	str	x8, [x19]
000000000042faf0	ldr	q0, [x20, #0xce0]
000000000042faf4	stur	q0, [x19, #0x8]
000000000042faf8	add	x0, x19, #0x18
000000000042fafc	add	x1, x20, #0xcf0
000000000042fb00	bl	__ZN7CDColorC1ERKS_
000000000042fb04	ldrb	w8, [x20, #0xd00]
000000000042fb08	b	0x42fb60
000000000042fb0c	adrp	x8, 632 ; 0x6a7000
000000000042fb10	add	x8, x8, #0x828
000000000042fb14	add	x8, x8, #0x10
000000000042fb18	str	x8, [x19]
000000000042fb1c	ldr	q0, [x20, #0xd70]
000000000042fb20	stur	q0, [x19, #0x8]
000000000042fb24	add	x0, x19, #0x18
000000000042fb28	add	x1, x20, #0xd80
000000000042fb2c	bl	__ZN7CDColorC1ERKS_
000000000042fb30	ldrb	w8, [x20, #0xd90]
000000000042fb34	b	0x42fb60
000000000042fb38	adrp	x8, 632 ; 0x6a7000
000000000042fb3c	add	x8, x8, #0x828
000000000042fb40	add	x8, x8, #0x10
000000000042fb44	str	x8, [x19]
000000000042fb48	ldr	q0, [x20, #0xd40]
000000000042fb4c	stur	q0, [x19, #0x8]
000000000042fb50	add	x0, x19, #0x18
000000000042fb54	add	x1, x20, #0xd50
000000000042fb58	bl	__ZN7CDColorC1ERKS_
000000000042fb5c	ldrb	w8, [x20, #0xd60]
000000000042fb60	strb	w8, [x19, #0x28]
000000000042fb64	ldp	x29, x30, [sp, #0x10]
000000000042fb68	ldp	x20, x19, [sp], #0x20
000000000042fb6c	ret
```

### `CDTable::Rescale(cs::RectTemplate<double> const&)`

- **符号原名**：`__ZN7CDTable7RescaleERKN2cs12RectTemplateIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：71 行

```asm
000000000042e190	sub	sp, sp, #0x40
000000000042e194	stp	x20, x19, [sp, #0x20]
000000000042e198	stp	x29, x30, [sp, #0x30]
000000000042e19c	add	x29, sp, #0x30
000000000042e1a0	mov	x20, x1
000000000042e1a4	mov	x19, x0
000000000042e1a8	ldr	x8, [x0]
000000000042e1ac	ldr	x9, [x8, #0x1d0]
000000000042e1b0	mov	x8, sp
000000000042e1b4	blr	x9
000000000042e1b8	ldp	x8, x9, [x19, #0x108]
000000000042e1bc	subs	x9, x9, x8
000000000042e1c0	b.eq	0x42e200
000000000042e1c4	ldr	d0, [x20, #0x10]
000000000042e1c8	ldr	d1, [x20]
000000000042e1cc	fsub	d0, d0, d1
000000000042e1d0	ldr	d1, [sp, #0x10]
000000000042e1d4	ldr	d2, [sp]
000000000042e1d8	fsub	d1, d1, d2
000000000042e1dc	fdiv	d0, d0, d1
000000000042e1e0	asr	x9, x9, #3
000000000042e1e4	cmp	x9, #0x1
000000000042e1e8	csinc	x9, x9, xzr, hi
000000000042e1ec	ldr	d1, [x8]
000000000042e1f0	fmul	d1, d0, d1
000000000042e1f4	str	d1, [x8], #0x8
000000000042e1f8	subs	x9, x9, #0x1
000000000042e1fc	b.ne	0x42e1ec
000000000042e200	ldr	d1, [x20, #0x8]
000000000042e204	ldr	d0, [sp, #0x8]
000000000042e208	ldp	x8, x9, [x19, #0xf0]
000000000042e20c	subs	x9, x9, x8
000000000042e210	b.eq	0x42e250
000000000042e214	ldr	d2, [x20, #0x18]
000000000042e218	fsub	d1, d2, d1
000000000042e21c	ldr	d2, [sp, #0x18]
000000000042e220	fsub	d0, d2, d0
000000000042e224	fdiv	d0, d1, d0
000000000042e228	asr	x9, x9, #3
000000000042e22c	cmp	x9, #0x1
000000000042e230	csinc	x9, x9, xzr, hi
000000000042e234	ldr	d1, [x8]
000000000042e238	fmul	d1, d0, d1
000000000042e23c	str	d1, [x8], #0x8
000000000042e240	subs	x9, x9, #0x1
000000000042e244	b.ne	0x42e234
000000000042e248	ldr	d1, [x20, #0x8]
000000000042e24c	ldr	d0, [sp, #0x8]
000000000042e250	ldr	d2, [x20]
000000000042e254	ldr	d3, [sp]
000000000042e258	fsub	d0, d1, d0
000000000042e25c	fsub	d1, d2, d3
000000000042e260	ldr	d2, [x19, #0x138]
000000000042e264	fadd	d0, d0, d2
000000000042e268	str	d0, [x19, #0x138]
000000000042e26c	ldr	q0, [x19, #0x140]
000000000042e270	movi.2d	v2, #0000000000000000
000000000042e274	mov.d	v2[0], v1[0]
000000000042e278	fadd.2d	v0, v2, v0
000000000042e27c	str	q0, [x19, #0x140]
000000000042e280	mov	x0, x19
000000000042e284	mov	w1, #0x0
000000000042e288	bl	__ZN7CDTable23UpdatePageBoundingBoxesEb
000000000042e28c	ldr	x8, [x19]
000000000042e290	ldr	x8, [x8, #0xb0]
000000000042e294	mov	x0, x19
000000000042e298	blr	x8
000000000042e29c	ldp	x29, x30, [sp, #0x30]
000000000042e2a0	ldp	x20, x19, [sp, #0x20]
000000000042e2a4	add	sp, sp, #0x40
000000000042e2a8	ret
```

### `CDTable::HittingCell(cs::PointTemplate3D<double> const&) const`

- **符号原名**：`__ZNK7CDTable11HittingCellERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：68 行

```asm
000000000042df04	ldr	d2, [x1, #0x8]
000000000042df08	ldr	x9, [x0, #0x108]
000000000042df0c	ldr	d0, [x9]
000000000042df10	ldr	d3, [x0, #0x140]
000000000042df14	fadd	d0, d0, d3
000000000042df18	fcmp	d2, d0
000000000042df1c	b.mi	0x42df64
000000000042df20	ldr	x11, [x0, #0x110]
000000000042df24	ldur	d0, [x11, #-0x8]
000000000042df28	fadd	d0, d3, d0
000000000042df2c	fcmp	d2, d0
000000000042df30	b.gt	0x42df64
000000000042df34	ldr	d0, [x1]
000000000042df38	ldr	x8, [x0, #0xf0]
000000000042df3c	ldr	d4, [x8]
000000000042df40	ldr	d1, [x0, #0x138]
000000000042df44	fadd	d4, d4, d1
000000000042df48	fcmp	d0, d4
000000000042df4c	b.mi	0x42df64
000000000042df50	ldr	x10, [x0, #0xf8]
000000000042df54	ldur	d4, [x10, #-0x8]
000000000042df58	fadd	d4, d1, d4
000000000042df5c	fcmp	d0, d4
000000000042df60	b.le	0x42df6c
000000000042df64	mov	w0, #-0x1
000000000042df68	ret
000000000042df6c	sub	x11, x11, x9
000000000042df70	cmp	x11, #0x9
000000000042df74	b.lo	0x42dfb4
000000000042df78	asr	x11, x11, #3
000000000042df7c	mov	w12, #0x2
000000000042df80	cmp	x11, #0x2
000000000042df84	csel	x12, x11, x12, hi
000000000042df88	mov	w11, #0x1
000000000042df8c	ldr	d4, [x9, x11, lsl #3]
000000000042df90	fadd	d4, d3, d4
000000000042df94	fcmp	d2, d4
000000000042df98	b.ls	0x42dfac
000000000042df9c	add	x11, x11, #0x1
000000000042dfa0	cmp	x12, x11
000000000042dfa4	b.ne	0x42df8c
000000000042dfa8	mov	x11, x12
000000000042dfac	sub	w9, w11, #0x1
000000000042dfb0	b	0x42dfb8
000000000042dfb4	mov	w9, #0x0
000000000042dfb8	sub	x10, x10, x8
000000000042dfbc	cmp	x10, #0x9
000000000042dfc0	b.lo	0x42dffc
000000000042dfc4	asr	x11, x10, #3
000000000042dfc8	mov	w12, #0x2
000000000042dfcc	cmp	x11, #0x2
000000000042dfd0	csel	x12, x11, x12, hi
000000000042dfd4	mov	w11, #0x1
000000000042dfd8	ldr	d2, [x8, x11, lsl #3]
000000000042dfdc	fadd	d2, d1, d2
000000000042dfe0	fcmp	d0, d2
000000000042dfe4	b.ls	0x42e000
000000000042dfe8	add	x11, x11, #0x1
000000000042dfec	cmp	x12, x11
000000000042dff0	b.ne	0x42dfd8
000000000042dff4	mov	x11, x12
000000000042dff8	b	0x42e000
000000000042dffc	mov	w11, #0x1
000000000042e000	lsr	x8, x10, #3
000000000042e004	sub	w8, w8, #0x1
000000000042e008	madd	w8, w9, w8, w11
000000000042e00c	sub	w0, w8, #0x1
000000000042e010	ret
```

### `CDTable::HighlightObject(ObjectHighlighterBase const&) const`

- **符号原名**：`__ZNK7CDTable15HighlightObjectERK21ObjectHighlighterBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：67 行

```asm
000000000042d530	sub	sp, sp, #0x80
000000000042d534	stp	d9, d8, [sp, #0x40]
000000000042d538	stp	x22, x21, [sp, #0x50]
000000000042d53c	stp	x20, x19, [sp, #0x60]
000000000042d540	stp	x29, x30, [sp, #0x70]
000000000042d544	add	x29, sp, #0x70
000000000042d548	mov	x19, x1
000000000042d54c	mov	x20, x0
000000000042d550	ldr	x8, [x0]
000000000042d554	ldr	x8, [x8, #0x70]
000000000042d558	blr	x8
000000000042d55c	cmn	w0, #0x1
000000000042d560	b.eq	0x42d61c
000000000042d564	mov	x21, x0
000000000042d568	bl	__Z14GetCurrentToolv
000000000042d56c	cmp	w0, #0x6
000000000042d570	b.ne	0x42d604
000000000042d574	ldr	x0, [x20, #0x70]
000000000042d578	ldr	x22, [x0, #0x2b0]
000000000042d57c	bl	__ZNK4Page7GetPortEv
000000000042d580	ldr	x8, [x0]
000000000042d584	ldr	x9, [x8, #0x3a0]
000000000042d588	add	x8, sp, #0x8
000000000042d58c	blr	x9
000000000042d590	ldr	w8, [sp, #0x8]
000000000042d594	scvtf	d0, w8
000000000042d598	mov	x0, x22
000000000042d59c	bl	__ZNK8DocScale17CurToInternXCoordEd
000000000042d5a0	fmov	d8, d0
000000000042d5a4	ldr	w8, [sp, #0xc]
000000000042d5a8	scvtf	d0, w8
000000000042d5ac	mov	x0, x22
000000000042d5b0	bl	__ZNK8DocScale17CurToInternYCoordEd
000000000042d5b4	stp	d8, d0, [sp, #0x28]
000000000042d5b8	str	xzr, [sp, #0x38]
000000000042d5bc	add	x1, sp, #0x28
000000000042d5c0	mov	x0, x20
000000000042d5c4	bl	__ZNK7CDTable14HittingRowLineERKN2cs15PointTemplate3DIdEE
000000000042d5c8	mov	x22, x0
000000000042d5cc	add	x1, sp, #0x28
000000000042d5d0	mov	x0, x20
000000000042d5d4	bl	__ZNK7CDTable14HittingColLineERKN2cs15PointTemplate3DIdEE
000000000042d5d8	cbz	w22, 0x42d604
000000000042d5dc	cbz	w0, 0x42d604
000000000042d5e0	ldr	x8, [x20, #0x120]
000000000042d5e4	ldr	x0, [x8, w21, sxtw #3]
000000000042d5e8	add	x8, sp, #0x8
000000000042d5ec	bl	__ZNK4Page35GetPageInternRectInContainingCoordsEv
000000000042d5f0	ldr	x8, [x19]
000000000042d5f4	ldr	x8, [x8, #0x60]
000000000042d5f8	add	x1, sp, #0x8
000000000042d5fc	mov	x0, x19
000000000042d600	blr	x8
000000000042d604	ldp	x29, x30, [sp, #0x70]
000000000042d608	ldp	x20, x19, [sp, #0x60]
000000000042d60c	ldp	x22, x21, [sp, #0x50]
000000000042d610	ldp	d9, d8, [sp, #0x40]
000000000042d614	add	sp, sp, #0x80
000000000042d618	ret
000000000042d61c	mov	x0, x20
000000000042d620	mov	x1, x19
000000000042d624	ldp	x29, x30, [sp, #0x70]
000000000042d628	ldp	x20, x19, [sp, #0x60]
000000000042d62c	ldp	x22, x21, [sp, #0x50]
000000000042d630	ldp	d9, d8, [sp, #0x40]
000000000042d634	add	sp, sp, #0x80
000000000042d638	b	__ZNK8CDObject15HighlightObjectERK21ObjectHighlighterBase
```

### `CDTable::ConvertToCellCoords(int, cs::PointTemplate3D<double> const&) const`

- **符号原名**：`__ZNK7CDTable19ConvertToCellCoordsEiRKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：63 行

```asm
0000000000432d74	stp	d9, d8, [sp, #-0x60]!
0000000000432d78	stp	x26, x25, [sp, #0x10]
0000000000432d7c	stp	x24, x23, [sp, #0x20]
0000000000432d80	stp	x22, x21, [sp, #0x30]
0000000000432d84	stp	x20, x19, [sp, #0x40]
0000000000432d88	stp	x29, x30, [sp, #0x50]
0000000000432d8c	add	x29, sp, #0x50
0000000000432d90	mov	x20, x1
0000000000432d94	mov	x21, x0
0000000000432d98	mov	x19, x8
0000000000432d9c	ldp	x9, x8, [x0, #0xf0]
0000000000432da0	sub	x8, x8, x9
0000000000432da4	lsr	x8, x8, #3
0000000000432da8	sub	w8, w8, #0x1
0000000000432dac	sdiv	w10, w1, w8
0000000000432db0	msub	w8, w10, w8, w1
0000000000432db4	ldr	d0, [x9, w8, sxtw #3]
0000000000432db8	ldp	d1, d2, [x0, #0x138]
0000000000432dbc	fadd	d0, d1, d0
0000000000432dc0	ldr	x8, [x0, #0x108]
0000000000432dc4	ldr	d1, [x8, w10, sxtw #3]
0000000000432dc8	fadd	d1, d2, d1
0000000000432dcc	ldp	d2, d3, [x2]
0000000000432dd0	fsub	d0, d2, d0
0000000000432dd4	fsub	d8, d3, d1
0000000000432dd8	ldr	x8, [x0, #0x70]
0000000000432ddc	ldr	x22, [x8, #0x2b0]
0000000000432de0	mov	x0, x22
0000000000432de4	bl	__ZNK8DocScale18InternToLCurXCoordEd
0000000000432de8	mov	x23, x0
0000000000432dec	mov	x0, x22
0000000000432df0	fmov	d0, d8
0000000000432df4	bl	__ZNK8DocScale18InternToLCurYCoordEd
0000000000432df8	mov	x22, x0
0000000000432dfc	ldr	x8, [x21, #0x70]
0000000000432e00	ldr	x24, [x8, #0x2b0]
0000000000432e04	movi	d0, #0000000000000000
0000000000432e08	mov	x0, x24
0000000000432e0c	bl	__ZNK8DocScale18InternToLCurXCoordEd
0000000000432e10	mov	x25, x0
0000000000432e14	movi	d0, #0000000000000000
0000000000432e18	mov	x0, x24
0000000000432e1c	bl	__ZNK8DocScale18InternToLCurYCoordEd
0000000000432e20	sub	w8, w23, w25
0000000000432e24	sub	w9, w22, w0
0000000000432e28	ldr	x10, [x21, #0x120]
0000000000432e2c	ldr	x10, [x10, w20, uxtw #3]
0000000000432e30	ldr	x10, [x10, #0x2b0]
0000000000432e34	scvtf	d0, w8
0000000000432e38	ldr	d1, [x10, #0x8]
0000000000432e3c	ldp	d2, d3, [x10, #0x20]
0000000000432e40	fmadd	d0, d0, d1, d2
0000000000432e44	scvtf	d2, w9
0000000000432e48	fmadd	d1, d2, d1, d3
0000000000432e4c	stp	d0, d1, [x19]
0000000000432e50	str	xzr, [x19, #0x10]
0000000000432e54	ldp	x29, x30, [sp, #0x50]
0000000000432e58	ldp	x20, x19, [sp, #0x40]
0000000000432e5c	ldp	x22, x21, [sp, #0x30]
0000000000432e60	ldp	x24, x23, [sp, #0x20]
0000000000432e64	ldp	x26, x25, [sp, #0x10]
0000000000432e68	ldp	d9, d8, [sp], #0x60
0000000000432e6c	ret
```

### `CDTable::DrawLassoOverlay(CwPortBase&) const`

- **符号原名**：`__ZNK7CDTable16DrawLassoOverlayER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：57 行

```asm
000000000042b368	sub	sp, sp, #0xb0
000000000042b36c	stp	x22, x21, [sp, #0x80]
000000000042b370	stp	x20, x19, [sp, #0x90]
000000000042b374	stp	x29, x30, [sp, #0xa0]
000000000042b378	add	x29, sp, #0xa0
000000000042b37c	mov	x2, x1
000000000042b380	mov	x19, x0
000000000042b384	ldr	x8, [x0, #0x18]
000000000042b388	cbz	x8, 0x42b41c
000000000042b38c	ldr	x1, [x19, #0x70]
000000000042b390	add	x0, sp, #0x20
000000000042b394	bl	__ZN16LassoHighlighterC1EP4PageP10CwPortBase
000000000042b398	ldr	x21, [x19, #0x8]
000000000042b39c	add	x20, x19, #0x10
000000000042b3a0	cmp	x21, x20
000000000042b3a4	b.eq	0x42b400
000000000042b3a8	ldrsw	x8, [x21, #0x1c]
000000000042b3ac	ldr	x9, [x19, #0x120]
000000000042b3b0	ldr	x0, [x9, x8, lsl #3]
000000000042b3b4	mov	x8, sp
000000000042b3b8	bl	__ZNK4Page35GetPageInternRectInContainingCoordsEv
000000000042b3bc	add	x0, sp, #0x20
000000000042b3c0	mov	x1, sp
000000000042b3c4	bl	__ZNK17HitBoxHighlighter4FillERKN2cs12RectTemplateIdEE
000000000042b3c8	ldr	x9, [x21, #0x8]
000000000042b3cc	cbz	x9, 0x42b3e0
000000000042b3d0	mov	x8, x9
000000000042b3d4	ldr	x9, [x9]
000000000042b3d8	cbnz	x9, 0x42b3d0
000000000042b3dc	b	0x42b3f4
000000000042b3e0	ldr	x8, [x21, #0x10]
000000000042b3e4	ldr	x9, [x8]
000000000042b3e8	cmp	x9, x21
000000000042b3ec	mov	x21, x8
000000000042b3f0	b.ne	0x42b3e0
000000000042b3f4	mov	x21, x8
000000000042b3f8	cmp	x8, x20
000000000042b3fc	b.ne	0x42b3a8
000000000042b400	add	x0, sp, #0x20
000000000042b404	bl	__ZN16LassoHighlighterD1Ev
000000000042b408	ldp	x29, x30, [sp, #0xa0]
000000000042b40c	ldp	x20, x19, [sp, #0x90]
000000000042b410	ldp	x22, x21, [sp, #0x80]
000000000042b414	add	sp, sp, #0xb0
000000000042b418	ret
000000000042b41c	mov	x0, x19
000000000042b420	mov	x1, x2
000000000042b424	ldp	x29, x30, [sp, #0xa0]
000000000042b428	ldp	x20, x19, [sp, #0x90]
000000000042b42c	ldp	x22, x21, [sp, #0x80]
000000000042b430	add	sp, sp, #0xb0
000000000042b434	b	__ZNK8CDObject16DrawLassoOverlayER10CwPortBase
000000000042b438	mov	x19, x0
000000000042b43c	add	x0, sp, #0x20
000000000042b440	bl	__ZN16LassoHighlighterD1Ev
000000000042b444	mov	x0, x19
000000000042b448	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDTable::IsCellSelected(cs::PointTemplate3D<int>) const`

- **符号原名**：`__ZNK7CDTable14IsCellSelectedEN2cs15PointTemplate3DIiEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：56 行

```asm
0000000000431a3c	sub	sp, sp, #0x60
0000000000431a40	stp	d9, d8, [sp, #0x20]
0000000000431a44	stp	x22, x21, [sp, #0x30]
0000000000431a48	stp	x20, x19, [sp, #0x40]
0000000000431a4c	stp	x29, x30, [sp, #0x50]
0000000000431a50	add	x29, sp, #0x50
0000000000431a54	ldrb	w8, [x0, #0x20]
0000000000431a58	cbz	w8, 0x431a64
0000000000431a5c	mov	w0, #0x1
0000000000431a60	b	0x431b04
0000000000431a64	mov	x20, x1
0000000000431a68	mov	x19, x0
0000000000431a6c	ldr	x8, [x0, #0x70]
0000000000431a70	ldr	x21, [x8, #0x2b0]
0000000000431a74	ldr	w8, [x1]
0000000000431a78	scvtf	d0, w8
0000000000431a7c	mov	x0, x21
0000000000431a80	bl	__ZNK8DocScale17CurToInternXCoordEd
0000000000431a84	fmov	d8, d0
0000000000431a88	ldr	w8, [x20, #0x4]
0000000000431a8c	scvtf	d0, w8
0000000000431a90	mov	x0, x21
0000000000431a94	bl	__ZNK8DocScale17CurToInternYCoordEd
0000000000431a98	stp	d8, d0, [sp, #0x8]
0000000000431a9c	str	xzr, [sp, #0x18]
0000000000431aa0	add	x1, sp, #0x8
0000000000431aa4	mov	x0, x19
0000000000431aa8	bl	__ZNK7CDTable11HittingCellERKN2cs15PointTemplate3DIdEE
0000000000431aac	cmn	w0, #0x1
0000000000431ab0	b.eq	0x431b00
0000000000431ab4	ldr	x9, [x19, #0x10]!
0000000000431ab8	cbz	x9, 0x431af0
0000000000431abc	mov	x8, x19
0000000000431ac0	ldr	w10, [x9, #0x1c]
0000000000431ac4	add	x11, x9, #0x8
0000000000431ac8	cmp	w10, w0
0000000000431acc	csel	x10, x11, x9, lt
0000000000431ad0	csel	x8, x8, x9, lt
0000000000431ad4	ldr	x9, [x10]
0000000000431ad8	cbnz	x9, 0x431ac0
0000000000431adc	cmp	x8, x19
0000000000431ae0	b.eq	0x431af0
0000000000431ae4	ldr	w9, [x8, #0x1c]
0000000000431ae8	cmp	w9, w0
0000000000431aec	b.le	0x431af4
0000000000431af0	mov	x8, x19
0000000000431af4	cmp	x8, x19
0000000000431af8	cset	w0, ne
0000000000431afc	b	0x431b04
0000000000431b00	mov	w0, #0x0
0000000000431b04	ldp	x29, x30, [sp, #0x50]
0000000000431b08	ldp	x20, x19, [sp, #0x40]
0000000000431b0c	ldp	x22, x21, [sp, #0x30]
0000000000431b10	ldp	d9, d8, [sp, #0x20]
0000000000431b14	add	sp, sp, #0x60
0000000000431b18	ret
```

### `CDTable::UpdatePageBoundingBoxes(bool)`

- **符号原名**：`__ZN7CDTable23UpdatePageBoundingBoxesEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：52 行

```asm
000000000042aeb4	sub	sp, sp, #0x40
000000000042aeb8	stp	x20, x19, [sp, #0x20]
000000000042aebc	stp	x29, x30, [sp, #0x30]
000000000042aec0	add	x29, sp, #0x30
000000000042aec4	ldp	x9, x8, [x0, #0xf0]
000000000042aec8	sub	x8, x8, x9
000000000042aecc	and	x8, x8, #0x7fffffff8
000000000042aed0	cmp	x8, #0x8
000000000042aed4	b.eq	0x42af74
000000000042aed8	mov	x19, x0
000000000042aedc	ldp	x8, x9, [x0, #0x120]
000000000042aee0	cmp	x9, x8
000000000042aee4	b.eq	0x42af6c
000000000042aee8	mov	x20, #0x0
000000000042aeec	ldp	x10, x9, [x19, #0xf0]
000000000042aef0	sub	x9, x9, x10
000000000042aef4	lsr	x9, x9, #3
000000000042aef8	sub	w9, w9, #0x1
000000000042aefc	sdiv	w11, w20, w9
000000000042af00	msub	w9, w11, w9, w20
000000000042af04	movi.2d	v0, #0000000000000000
000000000042af08	stp	q0, q0, [sp]
000000000042af0c	ldr	d0, [x10, w9, uxtw #3]
000000000042af10	ldp	d1, d2, [x19, #0x138]
000000000042af14	fadd	d0, d1, d0
000000000042af18	str	d0, [sp, #0x8]
000000000042af1c	ldr	x12, [x19, #0x108]
000000000042af20	add	x11, x12, w11, sxtw #3
000000000042af24	ldr	d0, [x11]
000000000042af28	fadd	d0, d2, d0
000000000042af2c	str	d0, [sp]
000000000042af30	add	w9, w9, #0x1
000000000042af34	ldr	d0, [x10, w9, uxtw #3]
000000000042af38	fadd	d0, d1, d0
000000000042af3c	str	d0, [sp, #0x18]
000000000042af40	ldr	d0, [x11, #0x8]
000000000042af44	fadd	d0, d2, d0
000000000042af48	str	d0, [sp, #0x10]
000000000042af4c	ldr	x0, [x8, x20, lsl #3]
000000000042af50	mov	x1, sp
000000000042af54	bl	__ZN4Page13SetInternRectERKN2cs12RectTemplateIdEE
000000000042af58	add	x20, x20, #0x1
000000000042af5c	ldp	x8, x9, [x19, #0x120]
000000000042af60	sub	x9, x9, x8
000000000042af64	cmp	x20, x9, asr #3
000000000042af68	b.lo	0x42aeec
000000000042af6c	mov	x0, x19
000000000042af70	bl	__ZN7CDTable5AlignEv
000000000042af74	ldp	x29, x30, [sp, #0x30]
000000000042af78	ldp	x20, x19, [sp, #0x20]
000000000042af7c	add	sp, sp, #0x40
000000000042af80	ret
```

### `CDTable::~CDTable()`

- **符号原名**：`__ZN7CDTableD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：48 行

```asm
000000000042af88	stp	x22, x21, [sp, #-0x30]!
000000000042af8c	stp	x20, x19, [sp, #0x10]
000000000042af90	stp	x29, x30, [sp, #0x20]
000000000042af94	add	x29, sp, #0x20
000000000042af98	mov	x19, x0
000000000042af9c	adrp	x8, 637 ; 0x6a7000
000000000042afa0	add	x8, x8, #0x2f8
000000000042afa4	str	x8, [x0]
000000000042afa8	ldp	x20, x8, [x0, #0x120]
000000000042afac	cmp	x20, x8
000000000042afb0	b.eq	0x42b000
000000000042afb4	mov	w21, #0x1
000000000042afb8	ldr	x0, [x20]
000000000042afbc	bl	__ZN4Page14KillAllObjectsEv
000000000042afc0	ldr	x8, [x20]
000000000042afc4	str	xzr, [x8, #0x10]
000000000042afc8	ldr	x0, [x20]
000000000042afcc	strb	w21, [x0, #0xdd8]
000000000042afd0	ldr	x8, [x0, #0x108]
000000000042afd4	cmp	x0, #0x0
000000000042afd8	ccmp	x8, #0x0, #0x0, ne
000000000042afdc	b.ne	0x42afec
000000000042afe0	ldr	x8, [x0]
000000000042afe4	ldr	x8, [x8, #0x8]
000000000042afe8	blr	x8
000000000042afec	add	x20, x20, #0x8
000000000042aff0	ldr	x8, [x19, #0x128]
000000000042aff4	cmp	x20, x8
000000000042aff8	b.ne	0x42afb8
000000000042affc	ldr	x20, [x19, #0x120]
000000000042b000	cbz	x20, 0x42b010
000000000042b004	str	x20, [x19, #0x128]
000000000042b008	mov	x0, x20
000000000042b00c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000042b010	ldr	x0, [x19, #0x108]
000000000042b014	cbz	x0, 0x42b020
000000000042b018	str	x0, [x19, #0x110]
000000000042b01c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000042b020	ldr	x0, [x19, #0xf0]
000000000042b024	cbz	x0, 0x42b030
000000000042b028	str	x0, [x19, #0xf8]
000000000042b02c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000042b030	mov	x0, x19
000000000042b034	ldp	x29, x30, [sp, #0x20]
000000000042b038	ldp	x20, x19, [sp, #0x10]
000000000042b03c	ldp	x22, x21, [sp], #0x30
000000000042b040	b	__ZN8CDObjectD2Ev
000000000042b044	bl	___clang_call_terminate
```

### `CDTable::ScaleBorders(double)`

- **符号原名**：`__ZN7CDTable12ScaleBordersEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：47 行

```asm
0000000000431bc0	stp	d9, d8, [sp, #-0x40]!
0000000000431bc4	stp	x22, x21, [sp, #0x10]
0000000000431bc8	stp	x20, x19, [sp, #0x20]
0000000000431bcc	stp	x29, x30, [sp, #0x30]
0000000000431bd0	add	x29, sp, #0x30
0000000000431bd4	ldp	x21, x8, [x0, #0x120]
0000000000431bd8	cmp	x21, x8
0000000000431bdc	b.eq	0x431c54
0000000000431be0	fmov	d8, d0
0000000000431be4	mov	x19, x0
0000000000431be8	mov	w0, #0xe0
0000000000431bec	bl	0x5759bc ; symbol stub for: __Znwm
0000000000431bf0	mov	x20, x0
0000000000431bf4	ldr	x1, [x21]
0000000000431bf8	bl	__ZN16UndoChangeBorderC2EP4Page
0000000000431bfc	ldr	x8, [x19]
0000000000431c00	ldr	x8, [x8, #0x1c8]
0000000000431c04	mov	x0, x19
0000000000431c08	mov	x1, x20
0000000000431c0c	mov	w2, #0x1
0000000000431c10	blr	x8
0000000000431c14	ldr	x8, [x21], #0x8
0000000000431c18	ldr	d0, [x8, #0xd18]
0000000000431c1c	fmul	d0, d0, d8
0000000000431c20	str	d0, [x8, #0xd18]
0000000000431c24	ldr	d0, [x8, #0xce8]
0000000000431c28	fmul	d0, d0, d8
0000000000431c2c	str	d0, [x8, #0xce8]
0000000000431c30	ldr	d0, [x8, #0xd78]
0000000000431c34	fmul	d0, d0, d8
0000000000431c38	str	d0, [x8, #0xd78]
0000000000431c3c	ldr	d0, [x8, #0xd48]
0000000000431c40	fmul	d0, d0, d8
0000000000431c44	str	d0, [x8, #0xd48]
0000000000431c48	ldr	x8, [x19, #0x128]
0000000000431c4c	cmp	x21, x8
0000000000431c50	b.ne	0x431be8
0000000000431c54	ldp	x29, x30, [sp, #0x30]
0000000000431c58	ldp	x20, x19, [sp, #0x20]
0000000000431c5c	ldp	x22, x21, [sp, #0x10]
0000000000431c60	ldp	d9, d8, [sp], #0x40
0000000000431c64	ret
0000000000431c68	mov	x19, x0
0000000000431c6c	mov	x0, x20
0000000000431c70	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000431c74	mov	x0, x19
0000000000431c78	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDTable::HittingRowLine(cs::PointTemplate3D<double> const&) const`

- **符号原名**：`__ZNK7CDTable14HittingRowLineERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：45 行

```asm
000000000042d63c	stp	d9, d8, [sp, #-0x50]!
000000000042d640	stp	x24, x23, [sp, #0x10]
000000000042d644	stp	x22, x21, [sp, #0x20]
000000000042d648	stp	x20, x19, [sp, #0x30]
000000000042d64c	stp	x29, x30, [sp, #0x40]
000000000042d650	add	x29, sp, #0x40
000000000042d654	ldp	x9, x8, [x0, #0x108]
000000000042d658	subs	x8, x8, x9
000000000042d65c	b.eq	0x42d6d0
000000000042d660	mov	x19, x1
000000000042d664	mov	x20, x0
000000000042d668	mov	x22, #0x0
000000000042d66c	asr	x8, x8, #3
000000000042d670	cmp	x8, #0x1
000000000042d674	csinc	x23, x8, xzr, hi
000000000042d678	mov	w21, #-0x1
000000000042d67c	adrp	x8, 358 ; 0x593000
000000000042d680	ldr	d8, [x8, #0xd28]
000000000042d684	ldr	x8, [x20, #0x108]
000000000042d688	ldr	d0, [x8, x22, lsl #3]
000000000042d68c	ldr	d1, [x20, #0x140]
000000000042d690	fadd	d0, d0, d1
000000000042d694	ldr	d1, [x19, #0x8]
000000000042d698	fabd	d9, d0, d1
000000000042d69c	mov	x0, x20
000000000042d6a0	bl	__ZNK8CDObject18GetInternToleranceEv
000000000042d6a4	fcmp	d9, d0
000000000042d6a8	cset	w8, mi
000000000042d6ac	fcmp	d9, d8
000000000042d6b0	cset	w9, mi
000000000042d6b4	tst	w8, w9
000000000042d6b8	csel	w21, w22, w21, ne
000000000042d6bc	fcsel	d8, d9, d8, ne
000000000042d6c0	add	x22, x22, #0x1
000000000042d6c4	cmp	x23, x22
000000000042d6c8	b.ne	0x42d684
000000000042d6cc	b	0x42d6d4
000000000042d6d0	mov	w21, #-0x1
000000000042d6d4	mov	x0, x21
000000000042d6d8	ldp	x29, x30, [sp, #0x40]
000000000042d6dc	ldp	x20, x19, [sp, #0x30]
000000000042d6e0	ldp	x22, x21, [sp, #0x20]
000000000042d6e4	ldp	x24, x23, [sp, #0x10]
000000000042d6e8	ldp	d9, d8, [sp], #0x50
000000000042d6ec	ret
```

### `CDTable::HittingColLine(cs::PointTemplate3D<double> const&) const`

- **符号原名**：`__ZNK7CDTable14HittingColLineERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：45 行

```asm
000000000042d6f0	stp	d9, d8, [sp, #-0x50]!
000000000042d6f4	stp	x24, x23, [sp, #0x10]
000000000042d6f8	stp	x22, x21, [sp, #0x20]
000000000042d6fc	stp	x20, x19, [sp, #0x30]
000000000042d700	stp	x29, x30, [sp, #0x40]
000000000042d704	add	x29, sp, #0x40
000000000042d708	ldp	x9, x8, [x0, #0xf0]
000000000042d70c	subs	x8, x8, x9
000000000042d710	b.eq	0x42d784
000000000042d714	mov	x19, x1
000000000042d718	mov	x20, x0
000000000042d71c	mov	x22, #0x0
000000000042d720	asr	x8, x8, #3
000000000042d724	cmp	x8, #0x1
000000000042d728	csinc	x23, x8, xzr, hi
000000000042d72c	mov	w21, #-0x1
000000000042d730	adrp	x8, 365 ; 0x59a000
000000000042d734	ldr	d8, [x8, #0xc20]
000000000042d738	ldr	x8, [x20, #0xf0]
000000000042d73c	ldr	d0, [x8, x22, lsl #3]
000000000042d740	ldr	d1, [x20, #0x138]
000000000042d744	fadd	d0, d0, d1
000000000042d748	ldr	d1, [x19]
000000000042d74c	fabd	d9, d0, d1
000000000042d750	mov	x0, x20
000000000042d754	bl	__ZNK8CDObject18GetInternToleranceEv
000000000042d758	fcmp	d9, d0
000000000042d75c	cset	w8, mi
000000000042d760	fcmp	d9, d8
000000000042d764	cset	w9, mi
000000000042d768	tst	w8, w9
000000000042d76c	csel	w21, w22, w21, ne
000000000042d770	fcsel	d8, d9, d8, ne
000000000042d774	add	x22, x22, #0x1
000000000042d778	cmp	x23, x22
000000000042d77c	b.ne	0x42d738
000000000042d780	b	0x42d788
000000000042d784	mov	w21, #-0x1
000000000042d788	mov	x0, x21
000000000042d78c	ldp	x29, x30, [sp, #0x40]
000000000042d790	ldp	x20, x19, [sp, #0x30]
000000000042d794	ldp	x22, x21, [sp, #0x20]
000000000042d798	ldp	x24, x23, [sp, #0x10]
000000000042d79c	ldp	d9, d8, [sp], #0x50
000000000042d7a0	ret
```

### `CDTable::GetAdjacentCellIndex(int, int, WhichBorder) const`

- **符号原名**：`__ZNK7CDTable20GetAdjacentCellIndexEii11WhichBorder`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：41 行

```asm
0000000000431b1c	cmp	w3, #0x3
0000000000431b20	b.hi	0x431ba0
0000000000431b24	mov	w8, w3
0000000000431b28	adrp	x9, 361 ; 0x59a000
0000000000431b2c	add	x9, x9, #0xb67
0000000000431b30	adr	x10, #16
0000000000431b34	ldrb	w11, [x9, x8]
0000000000431b38	add	x10, x10, x11, lsl #2
0000000000431b3c	br	x10
0000000000431b40	subs	w8, w1, #0x1
0000000000431b44	csinv	w1, w8, wzr, ge
0000000000431b48	b	0x431b94
0000000000431b4c	subs	w8, w2, #0x1
0000000000431b50	csinv	w2, w8, wzr, ge
0000000000431b54	b	0x431b94
0000000000431b58	ldp	x9, x8, [x0, #0x108]
0000000000431b5c	sub	x8, x8, x9
0000000000431b60	lsr	x8, x8, #3
0000000000431b64	sub	w8, w8, #0x2
0000000000431b68	cmp	w8, w1
0000000000431b6c	mov	w8, #-0x1
0000000000431b70	csinc	w1, w8, w1, le
0000000000431b74	b	0x431b94
0000000000431b78	ldp	x9, x8, [x0, #0xf0]
0000000000431b7c	sub	x8, x8, x9
0000000000431b80	lsr	x8, x8, #3
0000000000431b84	sub	w8, w8, #0x2
0000000000431b88	cmp	w8, w2
0000000000431b8c	mov	w8, #-0x1
0000000000431b90	csinc	w2, w8, w2, le
0000000000431b94	cmn	w1, #0x1
0000000000431b98	ccmn	w2, #0x1, #0x4, ne
0000000000431b9c	b.ne	0x431ba8
0000000000431ba0	mov	w0, #-0x1
0000000000431ba4	ret
0000000000431ba8	ldp	x9, x8, [x0, #0xf0]
0000000000431bac	sub	x8, x8, x9
0000000000431bb0	lsr	x8, x8, #3
0000000000431bb4	sub	w8, w8, #0x1
0000000000431bb8	madd	w0, w8, w1, w2
0000000000431bbc	ret
```

