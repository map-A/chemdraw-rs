# 类反汇编规范：`CDGEPPlate`

- **所属子系统**：`02_chemical_model`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：84

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDGEPPlate::GetItemScale() const` | 2 | Trivial/Inline |
| `CDGEPPlate::DefaultItemCount() const` | 2 | Trivial/Inline |
| `CDGEPPlate::GetMinimumLaneWidth() const` | 3 | Trivial/Inline |
| `CDGEPPlate::GetMinimumHeight() const` | 3 | Trivial/Inline |
| `CDGEPPlate::CDGEPPlate(Page const*)` | 48 | Complex |
| `CDGEPPlate::InitializeScalesMap()` | 76 | Complex |
| `CDGEPPlate::CDGEPPlate(Page const*)` | 1 | Trivial/Inline |
| `CDGEPPlate::~CDGEPPlate()` | 22 | Medium |
| `CDGEPPlate::~CDGEPPlate()` | 1 | Trivial/Inline |
| `CDGEPPlate::~CDGEPPlate()` | 5 | Medium |
| `CDGEPPlate::DrawGraphics(CwPortBase&) const` | 114 | Complex |
| `CDGEPPlate::CalculateBorderPoly() const` | 247 | Complex |
| `CDGEPPlate::DrawGraphic(CwPortBase&) const` | 13 | Medium |
| `CDGEPPlate::IsHitByTool(ToolID, short, cs::PointTemplate3D<double> const&, bool, bool) const` | 7 | Medium |
| `CDGEPPlate::WillTrack(cs::PointTemplate3D<double> const&, unsigned int, bool, bool, bool, bool) const` | 38 | Complex |
| `CDGEPPlate::IsLaneLabelHit(cs::PointTemplate3D<double> const&, int*) const` | 49 | Complex |
| `CDGEPPlate::GetPlateToolID() const` | 2 | Trivial/Inline |
| `CDGEPPlate::CreateItem(PlateLane*, int)` | 22 | Medium |
| `CDGEPPlate::GetScaleByUnit(PlateUnit) const` | 19 | Medium |
| `CDGEPPlate::UpdateScales(double, double)` | 34 | Complex |
| `CDGEPPlate::CreateCDXPlate(int) const` | 18 | Medium |
| `CDGEPPlate::CreateCDXItem(int) const` | 18 | Medium |
| `CDGEPPlate::WriteCDX(CdSelection const&, int&) const` | 152 | Complex |
| `CDGEPPlate::SetScaleUnit(PlateUnit)` | 83 | Complex |
| `CDGEPPlate::RepositionBands()` | 54 | Complex |
| `CDGEPPlate::AskForRange()` | 101 | Complex |
| `CDGEPPlate::SetRange(double, double)` | 27 | Medium |
| `CDGEPPlate::GetRange(double&, double&) const` | 11 | Medium |
| `CDGEPPlate::GetScaleByCurrentUnit() const` | 20 | Medium |
| `CDGEPPlate::CreateUndoMoveObject(int)` | 22 | Medium |
| `CDGEPPlate::TopMarginLeft() const` | 26 | Medium |
| `CDGEPPlate::BottomMarginLeft() const` | 38 | Complex |
| `CDGEPPlate::TopMarginRight() const` | 28 | Medium |
| `CDGEPPlate::BottomMarginRight() const` | 40 | Complex |
| `CDGEPPlate::GetSelectedColorSet() const` | 69 | Complex |
| `CDGEPPlate::Validate() const` | 14 | Medium |
| `CDGEPPlate::Invalidate() const` | 12 | Medium |
| `CDGEPPlate::FinalizeRemovalFromPage()` | 29 | Medium |
| `CDGEPPlate::CreateUndoDeleteObject()` | 25 | Medium |
| `CDGEPPlate::GetOwnBounds() const` | 95 | Complex |
| `CDGEPPlate::GetSubObjectHit(cs::PointTemplate3D<double> const&) const` | 21 | Medium |
| `CDGEPPlate::GetBandById(int)` | 23 | Medium |
| `CDGEPPlate::IsEditableTag(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 54 | Complex |
| `CDGEPPlate::SetShowLaneLabels(bool, int)` | 47 | Complex |
| `CDGEPPlate::CreateLane(int)` | 22 | Medium |
| `CDGEPPlate::DuplicateLane(int, int)` | 103 | Complex |
| `CDGEPPlate::UpdateAutoLabels()` | 171 | Complex |
| `CDGEPPlate::InsertLane(PlateLane*, int)` | 28 | Medium |
| `CDGEPPlate::GetShowLaneLabels() const` | 34 | Complex |
| `CDGEPPlate::RemoveLane(PlateLane*)` | 9 | Medium |
| `CDGEPPlate::SetLanes(std::__1::vector<PlateLane*, std::__1::allocator<PlateLane*>> const&)` | 23 | Medium |
| `CDGEPPlate::Transform(cs::MatrixTemplate3D<double> const&)` | 59 | Complex |
| `CDGEPPlate::CreateUndoMoveItem(PlateItemBase*)` | 31 | Medium |
| `CDGEPPlate::CreateUndoResizeItem(PlateItemBase*)` | 31 | Medium |
| `CDGEPPlate::GetLogScaleMaximum()` | 13 | Medium |
| `CDGEPPlate::GetLogScaleMinimum()` | 12 | Medium |
| `CDGEPPlate::SetShowScale(bool)` | 70 | Complex |
| `CDGEPPlate::GetViewRect() const` | 77 | Complex |
| `CDGEPPlate::RotateLaneLabels(int)` | 79 | Complex |
| `CDGEPPlate::GetLaneLabelFromSubIndex(int) const` | 37 | Complex |
| `CDGEPPlate::IsLaneLabel(int) const` | 5 | Medium |
| `CDGEPPlate::GetDisplayObjectFromSubIndex(int) const` | 39 | Complex |
| `CDGEPPlate::DeleteLaneLabel(int)` | 24 | Medium |
| `CDGEPPlate::Delete()` | 34 | Complex |
| `CDGEPPlate::GetItemNumberFromSubIndex(int) const` | 6 | Medium |
| `CDGEPPlate::HighlightObject(ObjectHighlighterBase const&) const` | 34 | Complex |
| `CDGEPPlate::GetBoundsAsPoly() const` | 18 | Medium |
| `CDGEPPlate::DrawLassoOverlay(CwPortBase&) const` | 29 | Medium |
| `CDGEPPlate::OnMouseClick(int, cs::PointTemplate3D<double> const&, bool)` | 55 | Complex |
| `CDGEPPlate::GetLaneNumFromSubIndex(int) const` | 2 | Trivial/Inline |
| `CDGEPPlate::GetLaneFromSubIndex(int) const` | 31 | Medium |
| `CDGEPPlate::CanRotate() const` | 33 | Complex |
| `CDGEPPlate::SetColor(CDColor const&)` | 140 | Complex |
| `CDGEPPlate::IsSubselectable(SubIndex const&) const` | 14 | Medium |
| `CDGEPPlate::IsPlateItem(SubIndex&) const` | 14 | Medium |
| `CDGEPPlate::RemoveLaneLabel(CDText*)` | 37 | Complex |
| `CDGEPPlate::AddToPage(Page&)` | 4 | Trivial/Inline |
| `CDGEPPlate::GetViewOrigin() const` | 3 | Trivial/Inline |
| `CDGEPPlate::GetViewXAxis() const` | 27 | Medium |
| `CDGEPPlate::GetViewYAxis() const` | 27 | Medium |
| `CDGEPPlate::GetTopMarginFraction() const` | 3 | Trivial/Inline |
| `CDGEPPlate::GetBottomMarginFraction() const` | 3 | Trivial/Inline |
| `CDGEPPlate::GetBottomMarginDistance() const` | 8 | Medium |
| `CDGEPPlate::GetDistanceOnPlateAboveLane() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDGEPPlate::CalculateBorderPoly() const`

- **符号原名**：`__ZNK10CDGEPPlate19CalculateBorderPolyEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：247 行

```asm
0000000000337c50	sub	sp, sp, #0x120
0000000000337c54	stp	d15, d14, [sp, #0xb0]
0000000000337c58	stp	d13, d12, [sp, #0xc0]
0000000000337c5c	stp	d11, d10, [sp, #0xd0]
0000000000337c60	stp	d9, d8, [sp, #0xe0]
0000000000337c64	stp	x22, x21, [sp, #0xf0]
0000000000337c68	stp	x20, x19, [sp, #0x100]
0000000000337c6c	stp	x29, x30, [sp, #0x110]
0000000000337c70	add	x29, sp, #0x110
0000000000337c74	mov	x19, x0
0000000000337c78	ldr	x8, [x0]
0000000000337c7c	ldr	x9, [x8, #0x480]
0000000000337c80	sub	x8, x29, #0x78
0000000000337c84	blr	x9
0000000000337c88	ldr	x8, [x19]
0000000000337c8c	ldr	x9, [x8, #0x488]
0000000000337c90	add	x8, sp, #0x80
0000000000337c94	mov	x0, x19
0000000000337c98	blr	x9
0000000000337c9c	ldp	d0, d1, [x29, #-0x78]
0000000000337ca0	ldp	d2, d3, [sp, #0x80]
0000000000337ca4	fsub	d8, d0, d2
0000000000337ca8	fsub	d9, d1, d3
0000000000337cac	ldur	d0, [x29, #-0x68]
0000000000337cb0	ldr	d1, [sp, #0x90]
0000000000337cb4	fsub	d10, d0, d1
0000000000337cb8	fmul	d0, d9, d9
0000000000337cbc	fmadd	d0, d8, d8, d0
0000000000337cc0	fmadd	d0, d10, d10, d0
0000000000337cc4	fsqrt	d0, d0
0000000000337cc8	adrp	x8, 593 ; 0x588000
0000000000337ccc	ldr	d14, [x8, #0x3a0]
0000000000337cd0	fcmp	d0, d14
0000000000337cd4	b.le	0x337cf0
0000000000337cd8	adrp	x8, 593 ; 0x588000
0000000000337cdc	ldr	d1, [x8, #0xd28]
0000000000337ce0	fdiv	d0, d1, d0
0000000000337ce4	fmul	d8, d8, d0
0000000000337ce8	fmul	d9, d9, d0
0000000000337cec	fmul	d10, d10, d0
0000000000337cf0	sub	x8, x29, #0x78
0000000000337cf4	mov	x0, x19
0000000000337cf8	bl	__ZNK11CDPlateBase9LaneDeltaEv
0000000000337cfc	ldp	d11, d12, [x29, #-0x78]
0000000000337d00	fmul	d0, d12, d12
0000000000337d04	fmadd	d0, d11, d11, d0
0000000000337d08	ldur	d13, [x29, #-0x68]
0000000000337d0c	fmadd	d0, d13, d13, d0
0000000000337d10	fsqrt	d0, d0
0000000000337d14	fcmp	d0, d14
0000000000337d18	b.le	0x337d34
0000000000337d1c	mov	x8, #0x4059000000000000
0000000000337d20	fmov	d1, x8
0000000000337d24	fdiv	d0, d1, d0
0000000000337d28	fmul	d11, d11, d0
0000000000337d2c	fmul	d12, d12, d0
0000000000337d30	fmul	d13, d13, d0
0000000000337d34	sub	x8, x29, #0x78
0000000000337d38	mov	x0, x19
0000000000337d3c	bl	__ZNK11CDPlateBase9LaneDeltaEv
0000000000337d40	ldp	d2, d3, [x29, #-0x78]
0000000000337d44	fmul	d0, d3, d3
0000000000337d48	fmadd	d0, d2, d2, d0
0000000000337d4c	ldur	d4, [x29, #-0x68]
0000000000337d50	fmadd	d0, d4, d4, d0
0000000000337d54	fsqrt	d0, d0
0000000000337d58	fcmp	d0, d14
0000000000337d5c	b.le	0x337d88
0000000000337d60	adrp	x8, 594 ; 0x589000
0000000000337d64	ldr	d1, [x8, #0x590]
0000000000337d68	fdiv	d0, d1, d0
0000000000337d6c	fmul	d2, d2, d0
0000000000337d70	fmul	d3, d3, d0
0000000000337d74	stp	d3, d2, [sp, #0x40]
0000000000337d78	stp	d2, d3, [x29, #-0x78]
0000000000337d7c	fmul	d4, d4, d0
0000000000337d80	str	d4, [sp, #0x38]
0000000000337d84	b	0x337d90
0000000000337d88	stp	d4, d3, [sp, #0x38]
0000000000337d8c	str	d2, [sp, #0x48]
0000000000337d90	sub	x8, x29, #0x78
0000000000337d94	mov	x0, x19
0000000000337d98	bl	__ZNK11CDPlateBase9LaneDeltaEv
0000000000337d9c	add	x21, x19, #0x110
0000000000337da0	ldur	d0, [x29, #-0x78]
0000000000337da4	str	d0, [sp, #0x18]
0000000000337da8	ldr	d15, [x19, #0x110]
0000000000337dac	ldur	q0, [x29, #-0x70]
0000000000337db0	str	q0, [sp, #0x50]
0000000000337db4	ldur	q0, [x21, #0x8]
0000000000337db8	str	q0, [sp, #0x20]
0000000000337dbc	add	x8, sp, #0x80
0000000000337dc0	mov	x0, x19
0000000000337dc4	bl	__ZNK11CDPlateBase14GetPlateBorderEv
0000000000337dc8	ldr	d14, [sp, #0x80]
0000000000337dcc	ldur	q0, [sp, #0x88]
0000000000337dd0	str	q0, [sp]
0000000000337dd4	stp	xzr, xzr, [sp, #0x80]
0000000000337dd8	str	xzr, [sp, #0x90]
0000000000337ddc	ldp	x1, x2, [x19, #0xf8]
0000000000337de0	sub	x8, x2, x1
0000000000337de4	asr	x3, x8, #3
0000000000337de8	add	x0, sp, #0x80
0000000000337dec	bl	__ZNSt3__16vectorIP9PlateLaneNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
0000000000337df0	add	x20, x19, #0x178
0000000000337df4	ldr	x8, [x19, #0x178]
0000000000337df8	str	x8, [x19, #0x180]
0000000000337dfc	mov	x0, x20
0000000000337e00	mov	x1, x21
0000000000337e04	bl	__ZN6CwPoly3AddERKN2cs15PointTemplate3DIdEE
0000000000337e08	ldp	x21, x8, [sp, #0x80]
0000000000337e0c	cmp	x21, x8
0000000000337e10	ldp	d2, d1, [sp, #0x40]
0000000000337e14	ldr	d3, [sp, #0x38]
0000000000337e18	b.eq	0x337fa0
0000000000337e1c	fmov	d0, #0.50000000
0000000000337e20	ldr	d4, [sp, #0x18]
0000000000337e24	fmul	d0, d4, d0
0000000000337e28	fadd	d0, d0, d15
0000000000337e2c	fadd	d14, d0, d14
0000000000337e30	fmov.2d	v0, #0.50000000
0000000000337e34	ldr	q4, [sp, #0x50]
0000000000337e38	fmul.2d	v0, v4, v0
0000000000337e3c	ldr	q4, [sp, #0x20]
0000000000337e40	fadd.2d	v0, v0, v4
0000000000337e44	ldr	q4, [sp]
0000000000337e48	fadd.2d	v4, v0, v4
0000000000337e4c	fadd	d5, d1, d1
0000000000337e50	fadd	d0, d2, d2
0000000000337e54	stp	d0, d5, [sp, #0x18]
0000000000337e58	fadd	d15, d3, d3
0000000000337e5c	fsub	d0, d14, d1
0000000000337e60	fsub	d1, d4, d2
0000000000337e64	str	q4, [sp, #0x50]
0000000000337e68	mov	d2, v4[1]
0000000000337e6c	fsub	d2, d2, d3
0000000000337e70	fsub	d0, d0, d11
0000000000337e74	fsub	d1, d1, d12
0000000000337e78	fsub	d2, d2, d13
0000000000337e7c	stp	d0, d1, [sp, #0x68]
0000000000337e80	str	d2, [sp, #0x78]
0000000000337e84	add	x1, sp, #0x68
0000000000337e88	mov	x0, x20
0000000000337e8c	bl	__ZN6CwPoly3AddERKN2cs15PointTemplate3DIdEE
0000000000337e90	ldr	x8, [x19, #0x180]
0000000000337e94	ldp	d0, d1, [x8, #-0x18]
0000000000337e98	fadd	d0, d11, d0
0000000000337e9c	fadd	d1, d12, d1
0000000000337ea0	ldur	d2, [x8, #-0x8]
0000000000337ea4	fadd	d2, d13, d2
0000000000337ea8	stp	d0, d1, [sp, #0x68]
0000000000337eac	str	d2, [sp, #0x78]
0000000000337eb0	add	x1, sp, #0x68
0000000000337eb4	mov	x0, x20
0000000000337eb8	bl	__ZN6CwPoly3AddERKN2cs15PointTemplate3DIdEE
0000000000337ebc	ldr	x8, [x19, #0x180]
0000000000337ec0	ldp	d0, d1, [x8, #-0x18]
0000000000337ec4	fsub	d0, d0, d8
0000000000337ec8	fsub	d1, d1, d9
0000000000337ecc	ldur	d2, [x8, #-0x8]
0000000000337ed0	fsub	d2, d2, d10
0000000000337ed4	stp	d0, d1, [sp, #0x68]
0000000000337ed8	str	d2, [sp, #0x78]
0000000000337edc	add	x1, sp, #0x68
0000000000337ee0	mov	x0, x20
0000000000337ee4	bl	__ZN6CwPoly3AddERKN2cs15PointTemplate3DIdEE
0000000000337ee8	ldr	x8, [x19, #0x180]
0000000000337eec	ldp	d0, d1, [x8, #-0x18]
0000000000337ef0	ldr	d2, [sp, #0x20]
0000000000337ef4	fadd	d0, d2, d0
0000000000337ef8	ldr	d2, [sp, #0x18]
0000000000337efc	fadd	d1, d2, d1
0000000000337f00	ldur	d2, [x8, #-0x8]
0000000000337f04	fadd	d2, d15, d2
0000000000337f08	stp	d0, d1, [sp, #0x68]
0000000000337f0c	str	d2, [sp, #0x78]
0000000000337f10	add	x1, sp, #0x68
0000000000337f14	mov	x0, x20
0000000000337f18	bl	__ZN6CwPoly3AddERKN2cs15PointTemplate3DIdEE
0000000000337f1c	ldr	x8, [x19, #0x180]
0000000000337f20	ldp	d0, d1, [x8, #-0x18]
0000000000337f24	fadd	d0, d8, d0
0000000000337f28	fadd	d1, d9, d1
0000000000337f2c	ldur	d2, [x8, #-0x8]
0000000000337f30	fadd	d2, d10, d2
0000000000337f34	stp	d0, d1, [sp, #0x68]
0000000000337f38	str	d2, [sp, #0x78]
0000000000337f3c	add	x1, sp, #0x68
0000000000337f40	mov	x0, x20
0000000000337f44	bl	__ZN6CwPoly3AddERKN2cs15PointTemplate3DIdEE
0000000000337f48	ldr	x8, [x19, #0x180]
0000000000337f4c	ldp	d0, d1, [x8, #-0x18]
0000000000337f50	fadd	d0, d11, d0
0000000000337f54	fadd	d1, d12, d1
0000000000337f58	ldur	d2, [x8, #-0x8]
0000000000337f5c	fadd	d2, d13, d2
0000000000337f60	stp	d0, d1, [sp, #0x68]
0000000000337f64	str	d2, [sp, #0x78]
0000000000337f68	add	x1, sp, #0x68
0000000000337f6c	mov	x0, x20
0000000000337f70	bl	__ZN6CwPoly3AddERKN2cs15PointTemplate3DIdEE
0000000000337f74	add	x21, x21, #0x8
0000000000337f78	ldur	d0, [x29, #-0x78]
0000000000337f7c	fadd	d14, d14, d0
0000000000337f80	ldur	q0, [x29, #-0x70]
0000000000337f84	ldr	q4, [sp, #0x50]
0000000000337f88	fadd.2d	v4, v4, v0
0000000000337f8c	ldr	x8, [sp, #0x88]
0000000000337f90	cmp	x21, x8
0000000000337f94	ldp	d2, d1, [sp, #0x40]
0000000000337f98	ldr	d3, [sp, #0x38]
0000000000337f9c	b.ne	0x337e5c
0000000000337fa0	add	x1, x19, #0x128
0000000000337fa4	mov	x0, x20
0000000000337fa8	bl	__ZN6CwPoly3AddERKN2cs15PointTemplate3DIdEE
0000000000337fac	add	x1, x19, #0x140
0000000000337fb0	mov	x0, x20
0000000000337fb4	bl	__ZN6CwPoly3AddERKN2cs15PointTemplate3DIdEE
0000000000337fb8	add	x1, x19, #0x158
0000000000337fbc	mov	x0, x20
0000000000337fc0	bl	__ZN6CwPoly3AddERKN2cs15PointTemplate3DIdEE
0000000000337fc4	ldr	x0, [sp, #0x80]
0000000000337fc8	cbz	x0, 0x337fd4
0000000000337fcc	str	x0, [sp, #0x88]
0000000000337fd0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000337fd4	ldp	x29, x30, [sp, #0x110]
0000000000337fd8	ldp	x20, x19, [sp, #0x100]
0000000000337fdc	ldp	x22, x21, [sp, #0xf0]
0000000000337fe0	ldp	d9, d8, [sp, #0xe0]
0000000000337fe4	ldp	d11, d10, [sp, #0xd0]
0000000000337fe8	ldp	d13, d12, [sp, #0xc0]
0000000000337fec	ldp	d15, d14, [sp, #0xb0]
0000000000337ff0	add	sp, sp, #0x120
0000000000337ff4	ret
0000000000337ff8	b	0x338010
0000000000337ffc	b	0x338010
0000000000338000	b	0x338010
0000000000338004	b	0x338010
0000000000338008	b	0x338010
000000000033800c	b	0x338010
0000000000338010	mov	x19, x0
0000000000338014	ldr	x0, [sp, #0x80]
0000000000338018	cbz	x0, 0x338024
000000000033801c	str	x0, [sp, #0x88]
0000000000338020	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000338024	mov	x0, x19
0000000000338028	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGEPPlate::UpdateAutoLabels()`

- **符号原名**：`__ZN10CDGEPPlate16UpdateAutoLabelsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：171 行

```asm
000000000033950c	sub	sp, sp, #0xc0
0000000000339510	stp	x28, x27, [sp, #0x60]
0000000000339514	stp	x26, x25, [sp, #0x70]
0000000000339518	stp	x24, x23, [sp, #0x80]
000000000033951c	stp	x22, x21, [sp, #0x90]
0000000000339520	stp	x20, x19, [sp, #0xa0]
0000000000339524	stp	x29, x30, [sp, #0xb0]
0000000000339528	add	x29, sp, #0xb0
000000000033952c	ldp	x24, x27, [x0, #0xf8]
0000000000339530	cmp	x24, x27
0000000000339534	b.eq	0x339750
0000000000339538	mov	x19, x0
000000000033953c	adrp	x20, 845 ; 0x686000
0000000000339540	add	x20, x20, #0xf88
0000000000339544	adrp	x21, 848 ; 0x689000
0000000000339548	add	x21, x21, #0x498
000000000033954c	add	x25, sp, #0x40
0000000000339550	mov	w26, #0x614c
0000000000339554	movk	w26, #0x656e, lsl #16
0000000000339558	ldr	x0, [x24]
000000000033955c	cbz	x0, 0x339744
0000000000339560	mov	x1, x20
0000000000339564	mov	x2, x21
0000000000339568	mov	x3, #0x0
000000000033956c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000339570	cbz	x0, 0x339744
0000000000339574	mov	x23, x0
0000000000339578	ldr	x8, [x0, #0x38]
000000000033957c	cbz	x8, 0x339744
0000000000339580	ldrsb	w9, [x8, #0x107]
0000000000339584	tbnz	w9, #0x1f, 0x33959c
0000000000339588	ldr	q0, [x8, #0xf0]!
000000000033958c	str	q0, [sp, #0x40]
0000000000339590	ldr	x8, [x8, #0x10]
0000000000339594	str	x8, [sp, #0x50]
0000000000339598	b	0x3395a8
000000000033959c	ldp	x1, x2, [x8, #0xf0]
00000000003395a0	add	x0, sp, #0x40
00000000003395a4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003395a8	ldrb	w8, [sp, #0x57]
00000000003395ac	sxtb	w27, w8
00000000003395b0	cmp	w27, #0x0
00000000003395b4	ldp	x10, x9, [sp, #0x40]
00000000003395b8	csel	x8, x9, x8, lt
00000000003395bc	csel	x28, x10, x25, lt
00000000003395c0	cmp	x8, #0x5
00000000003395c4	b.lt	0x339734
00000000003395c8	add	x22, x28, x8
00000000003395cc	mov	x0, x28
00000000003395d0	sub	x2, x8, #0x4
00000000003395d4	mov	w1, #0x4c
00000000003395d8	bl	0x575e78 ; symbol stub for: _memchr
00000000003395dc	cbz	x0, 0x339734
00000000003395e0	ldr	w8, [x0]
00000000003395e4	eor	w8, w8, w26
00000000003395e8	ldrb	w9, [x0, #0x4]
00000000003395ec	eor	w9, w9, #0x20
00000000003395f0	orr	w8, w8, w9
00000000003395f4	cbz	w8, 0x33960c
00000000003395f8	add	x0, x0, #0x1
00000000003395fc	sub	x8, x22, x0
0000000000339600	cmp	x8, #0x5
0000000000339604	b.ge	0x3395d0
0000000000339608	b	0x339734
000000000033960c	cmp	x0, x22
0000000000339610	b.eq	0x339734
0000000000339614	sub	x8, x0, x28
0000000000339618	cmn	x8, #0x1
000000000033961c	b.eq	0x339734
0000000000339620	mov	x0, x19
0000000000339624	mov	x1, x23
0000000000339628	bl	__ZNK11CDPlateBase10GetLaneNumEPK9PlateLane
000000000033962c	add	w0, w0, #0x1
0000000000339630	add	x8, sp, #0x8
0000000000339634	mov	x1, #0x0
0000000000339638	bl	0x5743d8 ; symbol stub for: __ZN2cs8NumToStrEiPKc
000000000033963c	add	x0, sp, #0x8
0000000000339640	mov	x1, #0x0
0000000000339644	adrp	x2, 738 ; 0x61b000
0000000000339648	add	x2, x2, #0xdc4 ; literal pool for: "Lane "
000000000033964c	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
0000000000339650	ldr	q0, [x0]
0000000000339654	ldr	x8, [x0, #0x10]
0000000000339658	str	x8, [sp, #0x30]
000000000033965c	str	q0, [sp, #0x20]
0000000000339660	stp	xzr, xzr, [x0, #0x8]
0000000000339664	str	xzr, [x0]
0000000000339668	ldrsb	w8, [sp, #0x1f]
000000000033966c	tbz	w8, #0x1f, 0x339678
0000000000339670	ldr	x0, [sp, #0x8]
0000000000339674	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000339678	ldrb	w9, [sp, #0x37]
000000000033967c	sxtb	w8, w9
0000000000339680	ldr	x10, [sp, #0x28]
0000000000339684	cmp	w8, #0x0
0000000000339688	csel	x2, x10, x9, lt
000000000033968c	ldrb	w11, [sp, #0x57]
0000000000339690	sxtb	w10, w11
0000000000339694	ldr	x12, [sp, #0x48]
0000000000339698	cmp	w10, #0x0
000000000033969c	csel	x11, x12, x11, lt
00000000003396a0	cmp	x2, x11
00000000003396a4	b.ne	0x3396f8
00000000003396a8	ldr	x11, [sp, #0x40]
00000000003396ac	cmp	w10, #0x0
00000000003396b0	csel	x1, x11, x25, lt
00000000003396b4	tbnz	w8, #0x1f, 0x3396ec
00000000003396b8	cbz	x2, 0x339730
00000000003396bc	sub	x9, x9, #0x1
00000000003396c0	add	x10, sp, #0x20
00000000003396c4	ldrb	w11, [x10], #0x1
00000000003396c8	ldrb	w12, [x1], #0x1
00000000003396cc	cmp	w11, w12
00000000003396d0	ccmp	x9, #0x0, #0x4, eq
00000000003396d4	sub	x9, x9, #0x1
00000000003396d8	b.ne	0x3396c4
00000000003396dc	cmp	w11, w12
00000000003396e0	b.ne	0x3396f8
00000000003396e4	tbz	w8, #0x7, 0x339730
00000000003396e8	b	0x339728
00000000003396ec	ldr	x0, [sp, #0x20]
00000000003396f0	bl	0x575e84 ; symbol stub for: _memcmp
00000000003396f4	cbz	w0, 0x339728
00000000003396f8	ldr	x0, [x23, #0x38]
00000000003396fc	ldr	x8, [x0]
0000000000339700	ldr	x8, [x8, #0x480]
0000000000339704	add	x1, sp, #0x20
0000000000339708	mov	w2, #0x0
000000000033970c	blr	x8
0000000000339710	ldr	x8, [x23]
0000000000339714	ldr	x8, [x8, #0x10]
0000000000339718	mov	x0, x23
000000000033971c	blr	x8
0000000000339720	ldrb	w8, [sp, #0x37]
0000000000339724	tbz	w8, #0x7, 0x339730
0000000000339728	ldr	x0, [sp, #0x20]
000000000033972c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000339730	ldrb	w27, [sp, #0x57]
0000000000339734	tbz	w27, #0x7, 0x339740
0000000000339738	ldr	x0, [sp, #0x40]
000000000033973c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000339740	ldr	x27, [x19, #0x100]
0000000000339744	add	x24, x24, #0x8
0000000000339748	cmp	x24, x27
000000000033974c	b.ne	0x339558
0000000000339750	ldp	x29, x30, [sp, #0xb0]
0000000000339754	ldp	x20, x19, [sp, #0xa0]
0000000000339758	ldp	x22, x21, [sp, #0x90]
000000000033975c	ldp	x24, x23, [sp, #0x80]
0000000000339760	ldp	x26, x25, [sp, #0x70]
0000000000339764	ldp	x28, x27, [sp, #0x60]
0000000000339768	add	sp, sp, #0xc0
000000000033976c	ret
0000000000339770	mov	x19, x0
0000000000339774	ldrsb	w8, [sp, #0x1f]
0000000000339778	tbz	w8, #0x1f, 0x3397a0
000000000033977c	ldr	x0, [sp, #0x8]
0000000000339780	b	0x339794
0000000000339784	mov	x19, x0
0000000000339788	ldrsb	w8, [sp, #0x37]
000000000033978c	tbz	w8, #0x1f, 0x3397a0
0000000000339790	ldr	x0, [sp, #0x20]
0000000000339794	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000339798	b	0x3397a0
000000000033979c	mov	x19, x0
00000000003397a0	ldrsb	w8, [sp, #0x57]
00000000003397a4	tbz	w8, #0x1f, 0x3397b0
00000000003397a8	ldr	x0, [sp, #0x40]
00000000003397ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003397b0	mov	x0, x19
00000000003397b4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGEPPlate::WriteCDX(CdSelection const&, int&) const`

- **符号原名**：`__ZNK10CDGEPPlate8WriteCDXERK11CdSelectionRi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：152 行

```asm
000000000033839c	stp	x28, x27, [sp, #-0x60]!
00000000003383a0	stp	x26, x25, [sp, #0x10]
00000000003383a4	stp	x24, x23, [sp, #0x20]
00000000003383a8	stp	x22, x21, [sp, #0x30]
00000000003383ac	stp	x20, x19, [sp, #0x40]
00000000003383b0	stp	x29, x30, [sp, #0x50]
00000000003383b4	add	x29, sp, #0x50
00000000003383b8	mov	x19, x2
00000000003383bc	mov	x20, x1
00000000003383c0	mov	x21, x0
00000000003383c4	bl	__ZNK11CDPlateBase8WriteCDXERK11CdSelectionRi
00000000003383c8	cbz	x0, 0x33857c
00000000003383cc	adrp	x1, 834 ; 0x67a000
00000000003383d0	ldr	x1, [x1, #0x808] ; literal pool symbol address: __ZTI16CDXGraphicObject
00000000003383d4	adrp	x2, 834 ; 0x67a000
00000000003383d8	ldr	x2, [x2, #0x758] ; literal pool symbol address: __ZTI11CDXGEPPlate
00000000003383dc	mov	x3, #0x0
00000000003383e0	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003383e4	mov	x22, x0
00000000003383e8	cbz	x0, 0x338580
00000000003383ec	ldr	x8, [x21]
00000000003383f0	ldr	x8, [x8, #0x558]
00000000003383f4	mov	x0, x21
00000000003383f8	blr	x8
00000000003383fc	strb	w0, [x22, #0x160]
0000000000338400	ldr	w8, [x21, #0x1b8]
0000000000338404	str	w8, [x22, #0x15c]
0000000000338408	ldp	d1, d0, [x21, #0x1c0]
000000000033840c	fcmp	d1, d0
0000000000338410	b.pl	0x338424
0000000000338414	fcvtzs	w8, d1
0000000000338418	str	w8, [x22, #0x164]
000000000033841c	fcvtzs	w8, d0
0000000000338420	str	w8, [x22, #0x168]
0000000000338424	ldr	x0, [x21, #0xf0]
0000000000338428	cbz	x0, 0x338434
000000000033842c	bl	__ZNK11SXPlateView12GetAxisWidthEv
0000000000338430	str	d0, [x22, #0x170]
0000000000338434	ldr	w8, [x21, #0x1bc]
0000000000338438	str	w8, [x22, #0x16c]
000000000033843c	ldp	x26, x8, [x21, #0xf8]
0000000000338440	cmp	x26, x8
0000000000338444	b.eq	0x338580
0000000000338448	adrp	x24, 849 ; 0x689000
000000000033844c	add	x24, x24, #0x2f8
0000000000338450	adrp	x25, 872 ; 0x6a0000
0000000000338454	add	x25, x25, #0xde8
0000000000338458	ldr	x0, [x26]
000000000033845c	cbz	x0, 0x338480
0000000000338460	adrp	x1, 846 ; 0x686000
0000000000338464	add	x1, x1, #0xf88
0000000000338468	adrp	x2, 849 ; 0x689000
000000000033846c	add	x2, x2, #0x498
0000000000338470	mov	x3, #0x0
0000000000338474	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000338478	mov	x28, x0
000000000033847c	b	0x338484
0000000000338480	mov	x28, #0x0
0000000000338484	mov	w0, #0x138
0000000000338488	bl	0x5759bc ; symbol stub for: __Znwm
000000000033848c	mov	x23, x0
0000000000338490	ldr	x8, [x26]
0000000000338494	ldr	w1, [x8, #0x8]
0000000000338498	bl	0x573424 ; symbol stub for: __ZN10CDXGEPLaneC1Ei
000000000033849c	ldr	x8, [x26]
00000000003384a0	ldrb	w8, [x8, #0x28]
00000000003384a4	strb	w8, [x22, #0x64]
00000000003384a8	cbz	x28, 0x3384dc
00000000003384ac	mov	x0, x28
00000000003384b0	bl	__ZNK7GEPLane12GetShowLabelEv
00000000003384b4	cbz	w0, 0x3384dc
00000000003384b8	ldr	x0, [x28, #0x38]
00000000003384bc	ldr	x8, [x0]
00000000003384c0	ldr	x8, [x8, #0x330]
00000000003384c4	mov	x1, x20
00000000003384c8	mov	x2, x19
00000000003384cc	blr	x8
00000000003384d0	mov	x1, x0
00000000003384d4	mov	x0, x23
00000000003384d8	bl	0x5748e8 ; symbol stub for: __ZN9CDXObject8AddChildEPS_
00000000003384dc	ldr	x8, [x26]
00000000003384e0	ldr	x27, [x8, #0x10]
00000000003384e4	ldr	x8, [x8, #0x18]
00000000003384e8	cmp	x27, x8
00000000003384ec	b.eq	0x33855c
00000000003384f0	mov	w0, #0x150
00000000003384f4	bl	0x5759bc ; symbol stub for: __Znwm
00000000003384f8	mov	x28, x0
00000000003384fc	ldr	x8, [x27]
0000000000338500	ldr	w1, [x8, #0x10]
0000000000338504	bl	0x573418 ; symbol stub for: __ZN10CDXGEPBandC1Ei
0000000000338508	ldr	x3, [x27]
000000000033850c	mov	x0, x21
0000000000338510	mov	x1, x20
0000000000338514	mov	x2, x28
0000000000338518	mov	x4, x19
000000000033851c	bl	__ZNK11CDPlateBase22SetPlateItemPropertiesERK11CdSelectionP16CDXPlateItemBasePK13PlateItemBaseRi
0000000000338520	ldr	x0, [x27]
0000000000338524	cbz	x0, 0x338544
0000000000338528	mov	x1, x24
000000000033852c	mov	x2, x25
0000000000338530	mov	x3, #0x0
0000000000338534	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000338538	cbz	x0, 0x338544
000000000033853c	ldr	w8, [x0, #0x70]
0000000000338540	str	w8, [x28, #0x14c]
0000000000338544	mov	x0, x23
0000000000338548	mov	x1, x28
000000000033854c	bl	0x5748e8 ; symbol stub for: __ZN9CDXObject8AddChildEPS_
0000000000338550	add	x27, x27, #0x8
0000000000338554	ldr	x8, [x26]
0000000000338558	b	0x3384e4
000000000033855c	mov	x0, x22
0000000000338560	mov	x1, x23
0000000000338564	bl	0x5748e8 ; symbol stub for: __ZN9CDXObject8AddChildEPS_
0000000000338568	add	x26, x26, #0x8
000000000033856c	ldr	x8, [x21, #0x100]
0000000000338570	cmp	x26, x8
0000000000338574	b.ne	0x338458
0000000000338578	b	0x338580
000000000033857c	mov	x22, #0x0
0000000000338580	mov	x0, x22
0000000000338584	ldp	x29, x30, [sp, #0x50]
0000000000338588	ldp	x20, x19, [sp, #0x40]
000000000033858c	ldp	x22, x21, [sp, #0x30]
0000000000338590	ldp	x24, x23, [sp, #0x20]
0000000000338594	ldp	x26, x25, [sp, #0x10]
0000000000338598	ldp	x28, x27, [sp], #0x60
000000000033859c	ret
00000000003385a0	mov	x19, x0
00000000003385a4	mov	x0, x23
00000000003385a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003385ac	b	0x3385f4
00000000003385b0	b	0x3385e0
00000000003385b4	b	0x3385e0
00000000003385b8	mov	x19, x0
00000000003385bc	ldr	x8, [x28]
00000000003385c0	ldr	x8, [x8, #0x48]
00000000003385c4	mov	x0, x28
00000000003385c8	blr	x8
00000000003385cc	b	0x3385e4
00000000003385d0	mov	x19, x0
00000000003385d4	mov	x0, x28
00000000003385d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003385dc	b	0x3385e4
00000000003385e0	mov	x19, x0
00000000003385e4	ldr	x8, [x23]
00000000003385e8	ldr	x8, [x8, #0x48]
00000000003385ec	mov	x0, x23
00000000003385f0	blr	x8
00000000003385f4	mov	x0, x19
00000000003385f8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGEPPlate::SetColor(CDColor const&)`

- **符号原名**：`__ZN10CDGEPPlate8SetColorERK7CDColor`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：140 行

```asm
000000000033a4b4	sub	sp, sp, #0x50
000000000033a4b8	stp	x24, x23, [sp, #0x10]
000000000033a4bc	stp	x22, x21, [sp, #0x20]
000000000033a4c0	stp	x20, x19, [sp, #0x30]
000000000033a4c4	stp	x29, x30, [sp, #0x40]
000000000033a4c8	add	x29, sp, #0x40
000000000033a4cc	mov	x20, x1
000000000033a4d0	mov	x19, x0
000000000033a4d4	bl	__ZNK8CDObject9IsUndoingEv
000000000033a4d8	tbnz	w0, #0x0, 0x33a65c
000000000033a4dc	ldr	x8, [x19]
000000000033a4e0	ldr	x8, [x8, #0xd8]
000000000033a4e4	mov	x0, x19
000000000033a4e8	blr	x8
000000000033a4ec	ldr	x8, [x0, #0x10]
000000000033a4f0	cbz	x8, 0x33a65c
000000000033a4f4	ldr	x8, [x19]
000000000033a4f8	ldr	x8, [x8, #0xd8]
000000000033a4fc	mov	x0, x19
000000000033a500	blr	x8
000000000033a504	ldr	x22, [x0]
000000000033a508	ldr	x8, [x19]
000000000033a50c	ldr	x8, [x8, #0xd8]
000000000033a510	mov	x0, x19
000000000033a514	blr	x8
000000000033a518	add	x8, x0, #0x8
000000000033a51c	cmp	x22, x8
000000000033a520	b.eq	0x33a6c4
000000000033a524	mov	w21, #0x0
000000000033a528	ldr	w1, [x22, #0x1c]
000000000033a52c	and	w9, w1, #0x8000
000000000033a530	ldr	x8, [x19]
000000000033a534	cmn	w1, #0x1
000000000033a538	ccmp	w9, #0x0, #0x4, ne
000000000033a53c	b.ne	0x33a578
000000000033a540	ldr	x8, [x8, #0x4e8]
000000000033a544	mov	x0, x19
000000000033a548	blr	x8
000000000033a54c	cmn	w0, #0x1
000000000033a550	b.ne	0x33a59c
000000000033a554	ldr	w1, [x22, #0x1c]
000000000033a558	ldr	x8, [x19]
000000000033a55c	ldr	x8, [x8, #0x590]
000000000033a560	mov	x0, x19
000000000033a564	blr	x8
000000000033a568	cbz	x0, 0x33a59c
000000000033a56c	ldr	x0, [x0, #0x38]
000000000033a570	cbnz	x0, 0x33a58c
000000000033a574	b	0x33a59c
000000000033a578	ldr	x8, [x8, #0x598]
000000000033a57c	mov	x0, x19
000000000033a580	blr	x8
000000000033a584	cbz	x0, 0x33a59c
000000000033a588	mov	w21, #0x1
000000000033a58c	ldr	x8, [x0]
000000000033a590	ldr	x8, [x8, #0x318]
000000000033a594	mov	x1, x20
000000000033a598	blr	x8
000000000033a59c	ldr	x8, [x22, #0x8]
000000000033a5a0	cbz	x8, 0x33a5b4
000000000033a5a4	mov	x23, x8
000000000033a5a8	ldr	x8, [x8]
000000000033a5ac	cbnz	x8, 0x33a5a4
000000000033a5b0	b	0x33a5c8
000000000033a5b4	ldr	x23, [x22, #0x10]
000000000033a5b8	ldr	x8, [x23]
000000000033a5bc	cmp	x8, x22
000000000033a5c0	mov	x22, x23
000000000033a5c4	b.ne	0x33a5b4
000000000033a5c8	ldr	x8, [x19]
000000000033a5cc	ldr	x8, [x8, #0xd8]
000000000033a5d0	mov	x0, x19
000000000033a5d4	blr	x8
000000000033a5d8	add	x8, x0, #0x8
000000000033a5dc	mov	x22, x23
000000000033a5e0	cmp	x23, x8
000000000033a5e4	b.ne	0x33a528
000000000033a5e8	tbz	w21, #0x0, 0x33a6c4
000000000033a5ec	ldr	x8, [x19, #0x70]
000000000033a5f0	add	x0, x8, #0xc8
000000000033a5f4	str	x19, [sp, #0x8]
000000000033a5f8	add	x1, sp, #0x8
000000000033a5fc	bl	__ZNSt3__16__treeIP8CDObject6CDlessNS_9allocatorIS2_EEE4findIS2_EENS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000033a600	ldr	x8, [x19, #0x70]
000000000033a604	add	x8, x8, #0xd0
000000000033a608	cmp	x8, x0
000000000033a60c	b.eq	0x33a644
000000000033a610	ldr	x8, [x19]
000000000033a614	ldr	x8, [x8, #0x1c0]
000000000033a618	mov	x0, x19
000000000033a61c	blr	x8
000000000033a620	ldr	x8, [x19, #0x70]
000000000033a624	add	x0, x8, #0x518
000000000033a628	bl	__ZNK12CdAllObjects18InvalidateDocumentEv
000000000033a62c	ldr	x8, [x19, #0x70]
000000000033a630	add	x0, x8, #0x2b8
000000000033a634	bl	__ZNK13CdLassoedOnly18InvalidateDocumentEv
000000000033a638	ldr	x8, [x19, #0x70]
000000000033a63c	add	x0, x8, #0x760
000000000033a640	bl	__ZNK13CdStatusStyle10InvalidateEv
000000000033a644	ldp	x29, x30, [sp, #0x40]
000000000033a648	ldp	x20, x19, [sp, #0x30]
000000000033a64c	ldp	x22, x21, [sp, #0x20]
000000000033a650	ldp	x24, x23, [sp, #0x10]
000000000033a654	add	sp, sp, #0x50
000000000033a658	ret
000000000033a65c	ldp	x24, x8, [x19, #0xf8]
000000000033a660	cmp	x24, x8
000000000033a664	b.eq	0x33a6c4
000000000033a668	adrp	x21, 844 ; 0x686000
000000000033a66c	add	x21, x21, #0xf88
000000000033a670	adrp	x22, 847 ; 0x689000
000000000033a674	add	x22, x22, #0x498
000000000033a678	ldr	x0, [x24]
000000000033a67c	cbz	x0, 0x33a6b4
000000000033a680	mov	x1, x21
000000000033a684	mov	x2, x22
000000000033a688	mov	x3, #0x0
000000000033a68c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000033a690	cbz	x0, 0x33a6b4
000000000033a694	mov	x23, x0
000000000033a698	bl	__ZNK7GEPLane12GetShowLabelEv
000000000033a69c	cbz	w0, 0x33a6b4
000000000033a6a0	ldr	x0, [x23, #0x38]
000000000033a6a4	ldr	x8, [x0]
000000000033a6a8	ldr	x8, [x8, #0x318]
000000000033a6ac	mov	x1, x20
000000000033a6b0	blr	x8
000000000033a6b4	add	x24, x24, #0x8
000000000033a6b8	ldr	x8, [x19, #0x100]
000000000033a6bc	cmp	x24, x8
000000000033a6c0	b.ne	0x33a678
000000000033a6c4	mov	x0, x19
000000000033a6c8	mov	x1, x20
000000000033a6cc	ldp	x29, x30, [sp, #0x40]
000000000033a6d0	ldp	x20, x19, [sp, #0x30]
000000000033a6d4	ldp	x22, x21, [sp, #0x20]
000000000033a6d8	ldp	x24, x23, [sp, #0x10]
000000000033a6dc	add	sp, sp, #0x50
000000000033a6e0	b	__ZN11CDPlateBase8SetColorERK7CDColor
```

### `CDGEPPlate::DrawGraphics(CwPortBase&) const`

- **符号原名**：`__ZNK10CDGEPPlate12DrawGraphicsER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：114 行

```asm
0000000000337a88	sub	sp, sp, #0x80
0000000000337a8c	stp	x20, x19, [sp, #0x60]
0000000000337a90	stp	x29, x30, [sp, #0x70]
0000000000337a94	add	x29, sp, #0x70
0000000000337a98	ldrb	w8, [x0, #0x3c]
0000000000337a9c	cbz	w8, 0x337c10
0000000000337aa0	mov	x19, x1
0000000000337aa4	mov	x20, x0
0000000000337aa8	ldr	x8, [x0]
0000000000337aac	ldr	x8, [x8, #0xb8]
0000000000337ab0	blr	x8
0000000000337ab4	mov	x0, x20
0000000000337ab8	bl	__ZNK8CDObject14GetPropLineWidEv
0000000000337abc	ldp	d1, d2, [x20, #0x110]
0000000000337ac0	ldp	d3, d4, [x20, #0x158]
0000000000337ac4	fsub	d1, d1, d3
0000000000337ac8	fsub	d2, d2, d4
0000000000337acc	mov	x0, x19
0000000000337ad0	bl	__Z9MyPenSizeR10CwPortBaseddd
0000000000337ad4	ldr	x8, [x20]
0000000000337ad8	ldr	x9, [x8, #0x308]
0000000000337adc	sub	x8, x29, #0x30
0000000000337ae0	mov	x0, x20
0000000000337ae4	blr	x9
0000000000337ae8	ldrb	w2, [x20, #0x3b]
0000000000337aec	sub	x1, x29, #0x30
0000000000337af0	mov	x0, x19
0000000000337af4	bl	__ZN10CwPortBase14ChoosePenColorERK7CDColorb
0000000000337af8	ldrb	w8, [x20, #0x170]
0000000000337afc	cbz	w8, 0x337b20
0000000000337b00	ldrb	w8, [x20, #0x171]
0000000000337b04	cbnz	w8, 0x337b14
0000000000337b08	add	x1, x20, #0x178
0000000000337b0c	mov	x0, x19
0000000000337b10	bl	__ZN10CwPortBase9ErasePolyERK6CwPoly
0000000000337b14	add	x1, x20, #0x178
0000000000337b18	mov	x0, x19
0000000000337b1c	bl	__ZN10CwPortBase9FramePolyERK6CwPoly
0000000000337b20	ldr	x8, [x20]
0000000000337b24	ldr	x8, [x8, #0x558]
0000000000337b28	mov	x0, x20
0000000000337b2c	blr	x8
0000000000337b30	cbz	w0, 0x337b70
0000000000337b34	ldr	x0, [x20, #0xf0]
0000000000337b38	cbz	x0, 0x337b70
0000000000337b3c	sub	x8, x29, #0x30
0000000000337b40	mov	w9, #0x1
0000000000337b44	sturb	w9, [x29, #-0x18]
0000000000337b48	add	x8, x8, #0x8
0000000000337b4c	stp	xzr, xzr, [x29, #-0x28]
0000000000337b50	stur	x8, [x29, #-0x30]
0000000000337b54	sub	x2, x29, #0x30
0000000000337b58	mov	x1, x19
0000000000337b5c	mov	w3, #0x2
0000000000337b60	bl	__ZN11SXPlateView7RepaintER10CwPortBaseRK8SubIndex12SXWhatToDraw
0000000000337b64	ldur	x1, [x29, #-0x28]
0000000000337b68	sub	x0, x29, #0x30
0000000000337b6c	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
0000000000337b70	sub	x8, x29, #0x30
0000000000337b74	mov	x0, x20
0000000000337b78	bl	__ZNK11CDPlateBase9LaneDeltaEv
0000000000337b7c	add	x8, sp, #0x20
0000000000337b80	mov	x0, x20
0000000000337b84	mov	w1, #0x0
0000000000337b88	bl	__ZNK11CDPlateBase11GetLaneBaseEi
0000000000337b8c	stp	xzr, xzr, [sp, #0x8]
0000000000337b90	str	xzr, [sp, #0x18]
0000000000337b94	ldp	x1, x2, [x20, #0xf8]
0000000000337b98	sub	x8, x2, x1
0000000000337b9c	asr	x3, x8, #3
0000000000337ba0	add	x0, sp, #0x8
0000000000337ba4	bl	__ZNSt3__16vectorIP9PlateLaneNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
0000000000337ba8	ldp	x20, x8, [sp, #0x8]
0000000000337bac	cmp	x20, x8
0000000000337bb0	b.eq	0x337c00
0000000000337bb4	ldr	x0, [x20]
0000000000337bb8	ldr	x8, [x0]
0000000000337bbc	ldr	x8, [x8, #0x20]
0000000000337bc0	add	x2, sp, #0x20
0000000000337bc4	mov	x1, x19
0000000000337bc8	blr	x8
0000000000337bcc	add	x20, x20, #0x8
0000000000337bd0	ldur	q0, [x29, #-0x30]
0000000000337bd4	ldr	q1, [sp, #0x20]
0000000000337bd8	fadd.2d	v0, v0, v1
0000000000337bdc	str	q0, [sp, #0x20]
0000000000337be0	ldur	d0, [x29, #-0x20]
0000000000337be4	ldr	d1, [sp, #0x30]
0000000000337be8	fadd	d0, d0, d1
0000000000337bec	str	d0, [sp, #0x30]
0000000000337bf0	ldr	x8, [sp, #0x10]
0000000000337bf4	cmp	x20, x8
0000000000337bf8	b.ne	0x337bb4
0000000000337bfc	ldr	x20, [sp, #0x8]
0000000000337c00	cbz	x20, 0x337c10
0000000000337c04	str	x20, [sp, #0x10]
0000000000337c08	mov	x0, x20
0000000000337c0c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000337c10	ldp	x29, x30, [sp, #0x70]
0000000000337c14	ldp	x20, x19, [sp, #0x60]
0000000000337c18	add	sp, sp, #0x80
0000000000337c1c	ret
0000000000337c20	mov	x19, x0
0000000000337c24	ldur	x1, [x29, #-0x28]
0000000000337c28	sub	x0, x29, #0x30
0000000000337c2c	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
0000000000337c30	b	0x337c48
0000000000337c34	mov	x19, x0
0000000000337c38	ldr	x0, [sp, #0x8]
0000000000337c3c	cbz	x0, 0x337c48
0000000000337c40	str	x0, [sp, #0x10]
0000000000337c44	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000337c48	mov	x0, x19
0000000000337c4c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGEPPlate::DuplicateLane(int, int)`

- **符号原名**：`__ZN10CDGEPPlate13DuplicateLaneEii`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：103 行

```asm
0000000000339370	sub	sp, sp, #0x50
0000000000339374	stp	x22, x21, [sp, #0x20]
0000000000339378	stp	x20, x19, [sp, #0x30]
000000000033937c	stp	x29, x30, [sp, #0x40]
0000000000339380	add	x29, sp, #0x40
0000000000339384	ldp	x8, x9, [x0, #0xf8]
0000000000339388	cmp	x8, x9
000000000033938c	b.eq	0x3394e4
0000000000339390	mov	x20, x1
0000000000339394	tbnz	w1, #0x1f, 0x3394e4
0000000000339398	sub	x8, x9, x8
000000000033939c	lsr	x8, x8, #3
00000000003393a0	cmp	w8, w20
00000000003393a4	b.le	0x3394e4
00000000003393a8	mov	x19, x0
00000000003393ac	mov	x8, sp
00000000003393b0	bl	__ZNK11CDPlateBase9LaneDeltaEv
00000000003393b4	ldr	d0, [sp]
00000000003393b8	fcmp	d0, #0.0
00000000003393bc	b.ne	0x3393d8
00000000003393c0	ldr	d0, [sp, #0x8]
00000000003393c4	fcmp	d0, #0.0
00000000003393c8	b.ne	0x3393d8
00000000003393cc	ldr	d0, [sp, #0x10]
00000000003393d0	fcmp	d0, #0.0
00000000003393d4	b.eq	0x3394dc
00000000003393d8	mov	x0, x19
00000000003393dc	bl	__ZNK8CDObject14IsUndoDisabledEv
00000000003393e0	tbnz	w0, #0x0, 0x339410
00000000003393e4	ldr	x8, [x19]
00000000003393e8	ldr	x8, [x8, #0x570]
00000000003393ec	mov	x0, x19
00000000003393f0	mov	w1, #0x107
00000000003393f4	blr	x8
00000000003393f8	mov	x1, x0
00000000003393fc	ldr	x8, [x19]
0000000000339400	ldr	x8, [x8, #0x1c8]
0000000000339404	mov	x0, x19
0000000000339408	mov	w2, #0x1
000000000033940c	blr	x8
0000000000339410	ldp	x8, x9, [x19, #0xf8]
0000000000339414	cmp	x8, x9
0000000000339418	b.eq	0x3394dc
000000000033941c	sub	x9, x9, x8
0000000000339420	lsr	x9, x9, #3
0000000000339424	cmp	w9, w20
0000000000339428	b.le	0x3394dc
000000000033942c	ldr	x0, [x8, w20, uxtw #3]
0000000000339430	cbz	x0, 0x3394dc
0000000000339434	adrp	x1, 845 ; 0x686000
0000000000339438	add	x1, x1, #0xf88
000000000033943c	adrp	x2, 848 ; 0x689000
0000000000339440	add	x2, x2, #0x498
0000000000339444	mov	x3, #0x0
0000000000339448	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000033944c	cbz	x0, 0x3394dc
0000000000339450	mov	x20, x0
0000000000339454	mov	w0, #0x40
0000000000339458	bl	0x5759bc ; symbol stub for: __Znwm
000000000033945c	mov	x21, x0
0000000000339460	mov	x1, x20
0000000000339464	bl	__ZN7GEPLaneC1ERKS_
0000000000339468	add	x8, x19, #0x128
000000000033946c	ldr	d0, [x19, #0x138]
0000000000339470	ldr	d1, [sp, #0x10]
0000000000339474	fadd	d0, d0, d1
0000000000339478	ldr	q1, [x8]
000000000033947c	ldr	q2, [sp]
0000000000339480	fadd.2d	v1, v1, v2
0000000000339484	str	q1, [x8]
0000000000339488	str	d0, [x19, #0x138]
000000000033948c	ldr	x8, [x19]
0000000000339490	ldr	x8, [x8, #0xb0]
0000000000339494	mov	x0, x19
0000000000339498	blr	x8
000000000033949c	ldr	d0, [x19, #0x150]
00000000003394a0	ldr	d1, [sp, #0x10]
00000000003394a4	fadd	d0, d0, d1
00000000003394a8	ldr	q1, [x19, #0x140]
00000000003394ac	ldr	q2, [sp]
00000000003394b0	fadd.2d	v1, v1, v2
00000000003394b4	str	q1, [x19, #0x140]
00000000003394b8	str	d0, [x19, #0x150]
00000000003394bc	ldr	x8, [x19]
00000000003394c0	ldr	x8, [x8, #0xb0]
00000000003394c4	mov	x0, x19
00000000003394c8	blr	x8
00000000003394cc	ldr	x8, [x19]
00000000003394d0	ldr	x8, [x8, #0x1c0]
00000000003394d4	mov	x0, x19
00000000003394d8	blr	x8
00000000003394dc	mov	x0, x19
00000000003394e0	bl	__ZN10CDGEPPlate16UpdateAutoLabelsEv
00000000003394e4	ldp	x29, x30, [sp, #0x40]
00000000003394e8	ldp	x20, x19, [sp, #0x30]
00000000003394ec	ldp	x22, x21, [sp, #0x20]
00000000003394f0	add	sp, sp, #0x50
00000000003394f4	ret
00000000003394f8	mov	x19, x0
00000000003394fc	mov	x0, x21
0000000000339500	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000339504	mov	x0, x19
0000000000339508	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGEPPlate::AskForRange()`

- **符号原名**：`__ZN10CDGEPPlate11AskForRangeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：101 行

```asm
0000000000338820	sub	sp, sp, #0x70
0000000000338824	stp	x22, x21, [sp, #0x40]
0000000000338828	stp	x20, x19, [sp, #0x50]
000000000033882c	stp	x29, x30, [sp, #0x60]
0000000000338830	add	x29, sp, #0x60
0000000000338834	mov	x19, x0
0000000000338838	ldp	d0, d1, [x0, #0x1c0]
000000000033883c	stur	d0, [x29, #-0x28]
0000000000338840	str	d1, [sp, #0x30]
0000000000338844	adrp	x1, 756 ; 0x62c000
0000000000338848	add	x1, x1, #0xfae ; literal pool for: "Insert the desired MW range in kDa"
000000000033884c	add	x0, sp, #0x18
0000000000338850	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000338854	adrp	x1, 756 ; 0x62c000
0000000000338858	add	x1, x1, #0xfd1 ; literal pool for: "kDa"
000000000033885c	mov	x0, sp
0000000000338860	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000338864	sub	x0, x29, #0x28
0000000000338868	add	x1, sp, #0x30
000000000033886c	add	x2, sp, #0x18
0000000000338870	mov	x3, sp
0000000000338874	bl	__Z15GetNumericRangeRdS_RKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
0000000000338878	mov	x20, x0
000000000033887c	ldrsb	w8, [sp, #0x17]
0000000000338880	tbz	w8, #0x1f, 0x33888c
0000000000338884	ldr	x0, [sp]
0000000000338888	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000033888c	ldrsb	w8, [sp, #0x2f]
0000000000338890	tbnz	w8, #0x1f, 0x33889c
0000000000338894	cbnz	w20, 0x338960
0000000000338898	b	0x3388a8
000000000033889c	ldr	x0, [sp, #0x18]
00000000003388a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003388a4	cbnz	w20, 0x338960
00000000003388a8	ldr	x8, [x19]
00000000003388ac	ldr	x8, [x8, #0x558]
00000000003388b0	mov	x0, x19
00000000003388b4	blr	x8
00000000003388b8	tbz	w0, #0x0, 0x33893c
00000000003388bc	mov	w0, #0x48
00000000003388c0	bl	0x5759bc ; symbol stub for: __Znwm
00000000003388c4	mov	x20, x0
00000000003388c8	ldr	x8, [x19]
00000000003388cc	ldr	x8, [x8, #0x558]
00000000003388d0	mov	x0, x19
00000000003388d4	blr	x8
00000000003388d8	mov	x21, x0
00000000003388dc	ldr	w22, [x19, #0x1b8]
00000000003388e0	ldr	x8, [x19, #0x70]
00000000003388e4	ldr	x1, [x8, #0x8]
00000000003388e8	mov	x0, x20
00000000003388ec	mov	w2, #0x115
00000000003388f0	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000003388f4	adrp	x8, 870 ; 0x69e000
00000000003388f8	add	x8, x8, #0x7c0
00000000003388fc	add	x8, x8, #0x10
0000000000338900	str	x8, [x20]
0000000000338904	ldr	x8, [x19, #0xf0]
0000000000338908	stp	x19, x8, [x20, #0x18]
000000000033890c	strb	w21, [x20, #0x28]
0000000000338910	str	w22, [x20, #0x2c]
0000000000338914	strb	wzr, [x20, #0x30]
0000000000338918	ldr	q0, [x19, #0x1c0]
000000000033891c	stur	q0, [x20, #0x38]
0000000000338920	ldr	x8, [x19]
0000000000338924	ldr	x8, [x8, #0x1c8]
0000000000338928	mov	x0, x19
000000000033892c	mov	x1, x20
0000000000338930	mov	w2, #0x1
0000000000338934	blr	x8
0000000000338938	b	0x338950
000000000033893c	ldr	x8, [x19]
0000000000338940	ldr	x8, [x8, #0x550]
0000000000338944	mov	x0, x19
0000000000338948	mov	w1, #0x1
000000000033894c	blr	x8
0000000000338950	ldur	d0, [x29, #-0x28]
0000000000338954	ldr	d1, [sp, #0x30]
0000000000338958	mov	x0, x19
000000000033895c	bl	__ZN10CDGEPPlate8SetRangeEdd
0000000000338960	ldp	x29, x30, [sp, #0x60]
0000000000338964	ldp	x20, x19, [sp, #0x50]
0000000000338968	ldp	x22, x21, [sp, #0x40]
000000000033896c	add	sp, sp, #0x70
0000000000338970	ret
0000000000338974	mov	x19, x0
0000000000338978	mov	x0, x20
000000000033897c	b	0x3389a8
0000000000338980	mov	x19, x0
0000000000338984	ldrsb	w8, [sp, #0x17]
0000000000338988	tbz	w8, #0x1f, 0x33899c
000000000033898c	ldr	x0, [sp]
0000000000338990	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000338994	b	0x33899c
0000000000338998	mov	x19, x0
000000000033899c	ldrsb	w8, [sp, #0x2f]
00000000003389a0	tbz	w8, #0x1f, 0x3389ac
00000000003389a4	ldr	x0, [sp, #0x18]
00000000003389a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003389ac	mov	x0, x19
00000000003389b0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGEPPlate::GetOwnBounds() const`

- **符号原名**：`__ZNK10CDGEPPlate12GetOwnBoundsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：95 行

```asm
0000000000338f58	sub	sp, sp, #0xa0
0000000000338f5c	stp	d9, d8, [sp, #0x50]
0000000000338f60	stp	x24, x23, [sp, #0x60]
0000000000338f64	stp	x22, x21, [sp, #0x70]
0000000000338f68	stp	x20, x19, [sp, #0x80]
0000000000338f6c	stp	x29, x30, [sp, #0x90]
0000000000338f70	add	x29, sp, #0x90
0000000000338f74	mov	x20, x0
0000000000338f78	mov	x19, x8
0000000000338f7c	bl	__ZNK11CDPlateBase12GetOwnBoundsEv
0000000000338f80	ldp	x24, x8, [x20, #0xf8]
0000000000338f84	cmp	x24, x8
0000000000338f88	b.eq	0x339000
0000000000338f8c	adrp	x21, 846 ; 0x686000
0000000000338f90	add	x21, x21, #0xf88
0000000000338f94	adrp	x22, 849 ; 0x689000
0000000000338f98	add	x22, x22, #0x498
0000000000338f9c	ldr	x0, [x24]
0000000000338fa0	cbz	x0, 0x338ff0
0000000000338fa4	mov	x1, x21
0000000000338fa8	mov	x2, x22
0000000000338fac	mov	x3, #0x0
0000000000338fb0	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000338fb4	cbz	x0, 0x338ff0
0000000000338fb8	mov	x23, x0
0000000000338fbc	bl	__ZNK7GEPLane12GetShowLabelEv
0000000000338fc0	cbz	w0, 0x338ff0
0000000000338fc4	ldr	x0, [x23, #0x38]
0000000000338fc8	ldr	x8, [x0]
0000000000338fcc	ldr	x9, [x8, #0x1d0]
0000000000338fd0	add	x8, sp, #0x10
0000000000338fd4	blr	x9
0000000000338fd8	add	x8, sp, #0x30
0000000000338fdc	add	x1, sp, #0x10
0000000000338fe0	mov	x0, x19
0000000000338fe4	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
0000000000338fe8	ldp	q0, q1, [sp, #0x30]
0000000000338fec	stp	q0, q1, [x19]
0000000000338ff0	add	x24, x24, #0x8
0000000000338ff4	ldr	x8, [x20, #0x100]
0000000000338ff8	cmp	x24, x8
0000000000338ffc	b.ne	0x338f9c
0000000000339000	ldr	x8, [x20]
0000000000339004	ldr	x8, [x8, #0x558]
0000000000339008	mov	x0, x20
000000000033900c	blr	x8
0000000000339010	tbz	w0, #0x0, 0x3390b8
0000000000339014	ldr	x0, [x20, #0xf0]
0000000000339018	cbz	x0, 0x3390b8
000000000033901c	add	x21, x20, #0x128
0000000000339020	ldr	q0, [x20, #0x110]
0000000000339024	ldr	q1, [x21]
0000000000339028	fsub.2d	v0, v0, v1
000000000033902c	str	q0, [sp]
0000000000339030	ldr	d0, [x20, #0x120]
0000000000339034	ldr	d1, [x20, #0x138]
0000000000339038	fsub	d8, d0, d1
000000000033903c	bl	__ZNK11SXPlateView12GetAxisWidthEv
0000000000339040	ldr	q4, [sp]
0000000000339044	fmul.2d	v1, v4, v4
0000000000339048	mov	d1, v1[1]
000000000033904c	fmla.d	d1, d4, v4[0]
0000000000339050	fmadd	d1, d8, d8, d1
0000000000339054	fsqrt	d1, d1
0000000000339058	adrp	x8, 591 ; 0x588000
000000000033905c	ldr	d2, [x8, #0x3a0]
0000000000339060	fcmp	d1, d2
0000000000339064	b.le	0x339070
0000000000339068	fdiv	d0, d0, d1
000000000033906c	fmul.2d	v4, v4, v0[0]
0000000000339070	ldr	q0, [x20, #0x110]
0000000000339074	fadd.2d	v0, v4, v0
0000000000339078	ldp	q1, q2, [x19]
000000000033907c	ext.16b	v1, v1, v1, #0x8
0000000000339080	fcmgt.2d	v3, v0, v1
0000000000339084	bif.16b	v1, v0, v3
0000000000339088	ext.16b	v2, v2, v2, #0x8
000000000033908c	fcmgt.2d	v3, v2, v0
0000000000339090	bit.16b	v0, v2, v3
0000000000339094	ldr	q2, [x21, #0x30]
0000000000339098	fadd.2d	v2, v4, v2
000000000033909c	fcmgt.2d	v3, v2, v1
00000000003390a0	bif.16b	v1, v2, v3
00000000003390a4	ext.16b	v1, v1, v1, #0x8
00000000003390a8	fcmgt.2d	v3, v0, v2
00000000003390ac	bif.16b	v0, v2, v3
00000000003390b0	ext.16b	v0, v0, v0, #0x8
00000000003390b4	stp	q1, q0, [x19]
00000000003390b8	ldp	x29, x30, [sp, #0x90]
00000000003390bc	ldp	x20, x19, [sp, #0x80]
00000000003390c0	ldp	x22, x21, [sp, #0x70]
00000000003390c4	ldp	x24, x23, [sp, #0x60]
00000000003390c8	ldp	d9, d8, [sp, #0x50]
00000000003390cc	add	sp, sp, #0xa0
00000000003390d0	ret
```

### `CDGEPPlate::SetScaleUnit(PlateUnit)`

- **符号原名**：`__ZN10CDGEPPlate12SetScaleUnitE9PlateUnit`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：83 行

```asm
00000000003385fc	stp	x24, x23, [sp, #-0x40]!
0000000000338600	stp	x22, x21, [sp, #0x10]
0000000000338604	stp	x20, x19, [sp, #0x20]
0000000000338608	stp	x29, x30, [sp, #0x30]
000000000033860c	add	x29, sp, #0x30
0000000000338610	cmp	w1, #0x1
0000000000338614	b.lt	0x338720
0000000000338618	mov	x20, x1
000000000033861c	mov	x19, x0
0000000000338620	ldr	w8, [x0, #0x1b8]
0000000000338624	cmp	w8, w1
0000000000338628	b.eq	0x338720
000000000033862c	mov	w0, #0x48
0000000000338630	bl	0x5759bc ; symbol stub for: __Znwm
0000000000338634	mov	x21, x0
0000000000338638	ldr	x8, [x19]
000000000033863c	ldr	x8, [x8, #0x558]
0000000000338640	mov	x0, x19
0000000000338644	blr	x8
0000000000338648	mov	x22, x0
000000000033864c	ldr	w23, [x19, #0x1b8]
0000000000338650	ldr	x8, [x19, #0x70]
0000000000338654	ldr	x1, [x8, #0x8]
0000000000338658	mov	x0, x21
000000000033865c	mov	w2, #0x115
0000000000338660	bl	__ZN11UndoCommandC2EP11DocumentMaci
0000000000338664	adrp	x8, 870 ; 0x69e000
0000000000338668	add	x8, x8, #0x7c0
000000000033866c	add	x8, x8, #0x10
0000000000338670	str	x8, [x21]
0000000000338674	ldr	x8, [x19, #0xf0]
0000000000338678	stp	x19, x8, [x21, #0x18]
000000000033867c	strb	w22, [x21, #0x28]
0000000000338680	str	w23, [x21, #0x2c]
0000000000338684	strb	wzr, [x21, #0x30]
0000000000338688	ldr	q0, [x19, #0x1c0]
000000000033868c	stur	q0, [x21, #0x38]
0000000000338690	ldr	x8, [x19]
0000000000338694	ldr	x8, [x8, #0x1c8]
0000000000338698	mov	x0, x19
000000000033869c	mov	x1, x21
00000000003386a0	mov	w2, #0x1
00000000003386a4	blr	x8
00000000003386a8	str	w20, [x19, #0x1b8]
00000000003386ac	ldr	x0, [x19, #0xf0]
00000000003386b0	cbz	x0, 0x338700
00000000003386b4	ldr	x9, [x19, #0x1a8]
00000000003386b8	cbz	x9, 0x3386f4
00000000003386bc	add	x10, x19, #0x1a8
00000000003386c0	mov	x8, x10
00000000003386c4	ldr	w11, [x9, #0x20]
00000000003386c8	add	x12, x9, #0x8
00000000003386cc	cmp	w11, w20
00000000003386d0	csel	x11, x12, x9, lt
00000000003386d4	csel	x8, x8, x9, lt
00000000003386d8	ldr	x9, [x11]
00000000003386dc	cbnz	x9, 0x3386c4
00000000003386e0	cmp	x8, x10
00000000003386e4	b.eq	0x3386f4
00000000003386e8	ldr	w9, [x8, #0x20]
00000000003386ec	cmp	w9, w20
00000000003386f0	b.le	0x3386f8
00000000003386f4	ldr	x8, [x19, #0x1a0]
00000000003386f8	ldr	x1, [x8, #0x28]
00000000003386fc	bl	__ZN11SXPlateView11ChangeScaleEP12NumericScale
0000000000338700	ldr	x8, [x19]
0000000000338704	ldr	x1, [x8, #0xb0]
0000000000338708	mov	x0, x19
000000000033870c	ldp	x29, x30, [sp, #0x30]
0000000000338710	ldp	x20, x19, [sp, #0x20]
0000000000338714	ldp	x22, x21, [sp, #0x10]
0000000000338718	ldp	x24, x23, [sp], #0x40
000000000033871c	br	x1
0000000000338720	ldp	x29, x30, [sp, #0x30]
0000000000338724	ldp	x20, x19, [sp, #0x20]
0000000000338728	ldp	x22, x21, [sp, #0x10]
000000000033872c	ldp	x24, x23, [sp], #0x40
0000000000338730	ret
0000000000338734	mov	x19, x0
0000000000338738	mov	x0, x21
000000000033873c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000338740	mov	x0, x19
0000000000338744	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGEPPlate::RotateLaneLabels(int)`

- **符号原名**：`__ZN10CDGEPPlate16RotateLaneLabelsEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：79 行

```asm
0000000000339e0c	stp	x26, x25, [sp, #-0x50]!
0000000000339e10	stp	x24, x23, [sp, #0x10]
0000000000339e14	stp	x22, x21, [sp, #0x20]
0000000000339e18	stp	x20, x19, [sp, #0x30]
0000000000339e1c	stp	x29, x30, [sp, #0x40]
0000000000339e20	add	x29, sp, #0x40
0000000000339e24	ldr	w8, [x0, #0x1bc]
0000000000339e28	cmp	w8, w1
0000000000339e2c	b.eq	0x339f18
0000000000339e30	mov	x19, x1
0000000000339e34	mov	x20, x0
0000000000339e38	mov	w0, #0x28
0000000000339e3c	bl	0x5759bc ; symbol stub for: __Znwm
0000000000339e40	mov	x23, x0
0000000000339e44	mov	x1, x20
0000000000339e48	bl	__ZN19UndoRotateLaneLabelC1EP10CDGEPPlate
0000000000339e4c	ldr	x8, [x20]
0000000000339e50	ldr	x8, [x8, #0x1c8]
0000000000339e54	mov	x0, x20
0000000000339e58	mov	x1, x23
0000000000339e5c	mov	w2, #0x1
0000000000339e60	blr	x8
0000000000339e64	str	w19, [x20, #0x1bc]
0000000000339e68	ldp	x25, x23, [x20, #0xf8]
0000000000339e6c	cmp	x25, x23
0000000000339e70	b.eq	0x339f18
0000000000339e74	adrp	x21, 845 ; 0x686000
0000000000339e78	add	x21, x21, #0xf88
0000000000339e7c	adrp	x22, 848 ; 0x689000
0000000000339e80	add	x22, x22, #0x498
0000000000339e84	ldr	x0, [x25]
0000000000339e88	cbz	x0, 0x339f0c
0000000000339e8c	mov	x1, x21
0000000000339e90	mov	x2, x22
0000000000339e94	mov	x3, #0x0
0000000000339e98	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000339e9c	cbz	x0, 0x339f0c
0000000000339ea0	ldr	x24, [x0, #0x38]
0000000000339ea4	cbz	x24, 0x339f0c
0000000000339ea8	ldr	x8, [x24]
0000000000339eac	ldr	x8, [x8, #0x1c0]
0000000000339eb0	mov	x0, x24
0000000000339eb4	blr	x8
0000000000339eb8	mov	w0, #0x28
0000000000339ebc	bl	0x5759bc ; symbol stub for: __Znwm
0000000000339ec0	mov	x23, x0
0000000000339ec4	mov	x1, x24
0000000000339ec8	bl	__ZN14UndoRotateTextC1EP6CDText
0000000000339ecc	ldr	x8, [x24]
0000000000339ed0	ldr	x8, [x8, #0x1c8]
0000000000339ed4	mov	x0, x24
0000000000339ed8	mov	x1, x23
0000000000339edc	mov	w2, #0x1
0000000000339ee0	blr	x8
0000000000339ee4	strh	w19, [x24, #0x198]
0000000000339ee8	ldr	x8, [x24]
0000000000339eec	ldr	x8, [x8, #0xb0]
0000000000339ef0	mov	x0, x24
0000000000339ef4	blr	x8
0000000000339ef8	ldr	x8, [x24]
0000000000339efc	ldr	x8, [x8, #0x1c0]
0000000000339f00	mov	x0, x24
0000000000339f04	blr	x8
0000000000339f08	ldr	x23, [x20, #0x100]
0000000000339f0c	add	x25, x25, #0x8
0000000000339f10	cmp	x25, x23
0000000000339f14	b.ne	0x339e84
0000000000339f18	ldp	x29, x30, [sp, #0x40]
0000000000339f1c	ldp	x20, x19, [sp, #0x30]
0000000000339f20	ldp	x22, x21, [sp, #0x20]
0000000000339f24	ldp	x24, x23, [sp, #0x10]
0000000000339f28	ldp	x26, x25, [sp], #0x50
0000000000339f2c	ret
0000000000339f30	b	0x339f34
0000000000339f34	mov	x19, x0
0000000000339f38	mov	x0, x23
0000000000339f3c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000339f40	mov	x0, x19
0000000000339f44	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGEPPlate::GetViewRect() const`

- **符号原名**：`__ZNK10CDGEPPlate11GetViewRectEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：77 行

```asm
0000000000339cd8	sub	sp, sp, #0x80
0000000000339cdc	stp	d13, d12, [sp, #0x30]
0000000000339ce0	stp	d11, d10, [sp, #0x40]
0000000000339ce4	stp	d9, d8, [sp, #0x50]
0000000000339ce8	stp	x20, x19, [sp, #0x60]
0000000000339cec	stp	x29, x30, [sp, #0x70]
0000000000339cf0	add	x29, sp, #0x70
0000000000339cf4	mov	x20, x0
0000000000339cf8	mov	x19, x8
0000000000339cfc	ldr	x8, [x0]
0000000000339d00	ldr	x9, [x8, #0x480]
0000000000339d04	add	x8, sp, #0x18
0000000000339d08	blr	x9
0000000000339d0c	ldp	d12, d11, [sp, #0x18]
0000000000339d10	ldr	x8, [x20]
0000000000339d14	ldr	x9, [x8, #0x490]
0000000000339d18	mov	x8, sp
0000000000339d1c	mov	x0, x20
0000000000339d20	blr	x9
0000000000339d24	ldp	d8, d9, [sp]
0000000000339d28	stp	d11, d12, [x19]
0000000000339d2c	stp	d9, d8, [x19, #0x10]
0000000000339d30	fcmp	d12, d8
0000000000339d34	b.le	0x339d48
0000000000339d38	str	d8, [x19, #0x8]
0000000000339d3c	str	d12, [x19, #0x18]
0000000000339d40	fmov	d10, d12
0000000000339d44	b	0x339d50
0000000000339d48	fmov	d10, d8
0000000000339d4c	fmov	d8, d12
0000000000339d50	fcmp	d11, d9
0000000000339d54	b.le	0x339d68
0000000000339d58	str	d9, [x19]
0000000000339d5c	str	d11, [x19, #0x10]
0000000000339d60	fmov	d12, d11
0000000000339d64	b	0x339d70
0000000000339d68	fmov	d12, d9
0000000000339d6c	fmov	d9, d11
0000000000339d70	ldr	x8, [x20]
0000000000339d74	ldr	x9, [x8, #0x498]
0000000000339d78	add	x8, sp, #0x18
0000000000339d7c	mov	x0, x20
0000000000339d80	blr	x9
0000000000339d84	ldp	d0, d1, [sp, #0x18]
0000000000339d88	fcmp	d9, d1
0000000000339d8c	fcsel	d9, d9, d1, mi
0000000000339d90	fcmp	d8, d0
0000000000339d94	fcsel	d8, d8, d0, mi
0000000000339d98	stp	d9, d8, [x19]
0000000000339d9c	fcmp	d12, d1
0000000000339da0	fcsel	d11, d12, d1, gt
0000000000339da4	fcmp	d10, d0
0000000000339da8	fcsel	d10, d10, d0, gt
0000000000339dac	stp	d11, d10, [x19, #0x10]
0000000000339db0	ldr	x8, [x20]
0000000000339db4	ldr	x9, [x8, #0x488]
0000000000339db8	add	x8, sp, #0x18
0000000000339dbc	mov	x0, x20
0000000000339dc0	blr	x9
0000000000339dc4	ldp	d0, d1, [sp, #0x18]
0000000000339dc8	fcmp	d9, d1
0000000000339dcc	fcsel	d2, d9, d1, mi
0000000000339dd0	fcmp	d8, d0
0000000000339dd4	fcsel	d3, d8, d0, mi
0000000000339dd8	stp	d2, d3, [x19]
0000000000339ddc	fcmp	d11, d1
0000000000339de0	fcsel	d1, d11, d1, gt
0000000000339de4	fcmp	d10, d0
0000000000339de8	fcsel	d0, d10, d0, gt
0000000000339dec	stp	d1, d0, [x19, #0x10]
0000000000339df0	ldp	x29, x30, [sp, #0x70]
0000000000339df4	ldp	x20, x19, [sp, #0x60]
0000000000339df8	ldp	d9, d8, [sp, #0x50]
0000000000339dfc	ldp	d11, d10, [sp, #0x40]
0000000000339e00	ldp	d13, d12, [sp, #0x30]
0000000000339e04	add	sp, sp, #0x80
0000000000339e08	ret
```

### `CDGEPPlate::InitializeScalesMap()`

- **符号原名**：`__ZN10CDGEPPlate19InitializeScalesMapEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：76 行

```asm
0000000000337850	sub	sp, sp, #0x50
0000000000337854	stp	x22, x21, [sp, #0x20]
0000000000337858	stp	x20, x19, [sp, #0x30]
000000000033785c	stp	x29, x30, [sp, #0x40]
0000000000337860	add	x29, sp, #0x40
0000000000337864	ldr	x8, [x0, #0x1b0]
0000000000337868	cbnz	x8, 0x337950
000000000033786c	mov	x19, x0
0000000000337870	mov	w0, #0x48
0000000000337874	bl	0x5759bc ; symbol stub for: __Znwm
0000000000337878	mov	x21, x0
000000000033787c	bl	__ZN11LinearScaleC1Ev
0000000000337880	add	x20, x19, #0x1a0
0000000000337884	mov	w8, #0x1
0000000000337888	str	w8, [sp, #0xc]
000000000033788c	add	x22, sp, #0xc
0000000000337890	str	x22, [sp, #0x18]
0000000000337894	adrp	x2, 835 ; 0x67a000
0000000000337898	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000033789c	add	x1, sp, #0xc
00000000003378a0	add	x3, sp, #0x18
00000000003378a4	add	x4, sp, #0x10
00000000003378a8	mov	x0, x20
00000000003378ac	bl	__ZNSt3__16__treeINS_12__value_typeI9PlateUnitP12NumericScaleEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJOS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000003378b0	str	x21, [x0, #0x28]
00000000003378b4	mov	w0, #0x48
00000000003378b8	bl	0x5759bc ; symbol stub for: __Znwm
00000000003378bc	mov	x21, x0
00000000003378c0	bl	__ZN10PowerScaleC1Ev
00000000003378c4	mov	w8, #0x2
00000000003378c8	str	w8, [sp, #0xc]
00000000003378cc	str	x22, [sp, #0x18]
00000000003378d0	adrp	x2, 835 ; 0x67a000
00000000003378d4	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003378d8	add	x1, sp, #0xc
00000000003378dc	add	x3, sp, #0x18
00000000003378e0	add	x4, sp, #0x10
00000000003378e4	mov	x0, x20
00000000003378e8	bl	__ZNSt3__16__treeINS_12__value_typeI9PlateUnitP12NumericScaleEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJOS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000003378ec	str	x21, [x0, #0x28]
00000000003378f0	mov	w0, #0x48
00000000003378f4	bl	0x5759bc ; symbol stub for: __Znwm
00000000003378f8	mov	x21, x0
00000000003378fc	bl	__ZN13FractionScaleC1Ev
0000000000337900	mov	w8, #0x3
0000000000337904	str	w8, [sp, #0xc]
0000000000337908	add	x8, sp, #0xc
000000000033790c	str	x8, [sp, #0x18]
0000000000337910	adrp	x2, 835 ; 0x67a000
0000000000337914	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000337918	add	x1, sp, #0xc
000000000033791c	add	x3, sp, #0x18
0000000000337920	add	x4, sp, #0x10
0000000000337924	mov	x0, x20
0000000000337928	bl	__ZNSt3__16__treeINS_12__value_typeI9PlateUnitP12NumericScaleEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJOS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000033792c	str	x21, [x0, #0x28]
0000000000337930	adrp	x8, 606 ; 0x595000
0000000000337934	ldr	d1, [x8, #0x830]
0000000000337938	fmov	d0, #10.00000000
000000000033793c	mov	x0, x19
0000000000337940	bl	__ZN10CDGEPPlate12UpdateScalesEdd
0000000000337944	ldr	x0, [x19, #0xf0]
0000000000337948	cbz	x0, 0x337950
000000000033794c	bl	__ZN11SXPlateView12GenerateMapsEv
0000000000337950	ldp	x29, x30, [sp, #0x40]
0000000000337954	ldp	x20, x19, [sp, #0x30]
0000000000337958	ldp	x22, x21, [sp, #0x20]
000000000033795c	add	sp, sp, #0x50
0000000000337960	ret
0000000000337964	b	0x33796c
0000000000337968	b	0x33796c
000000000033796c	mov	x19, x0
0000000000337970	mov	x0, x21
0000000000337974	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000337978	mov	x0, x19
000000000033797c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGEPPlate::SetShowScale(bool)`

- **符号原名**：`__ZN10CDGEPPlate12SetShowScaleEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：70 行

```asm
0000000000339bc0	sub	sp, sp, #0x50
0000000000339bc4	stp	x24, x23, [sp, #0x10]
0000000000339bc8	stp	x22, x21, [sp, #0x20]
0000000000339bcc	stp	x20, x19, [sp, #0x30]
0000000000339bd0	stp	x29, x30, [sp, #0x40]
0000000000339bd4	add	x29, sp, #0x40
0000000000339bd8	mov	x19, x1
0000000000339bdc	mov	x20, x0
0000000000339be0	ldr	x8, [x0]
0000000000339be4	ldr	x8, [x8, #0x558]
0000000000339be8	blr	x8
0000000000339bec	cmp	w0, w19
0000000000339bf0	b.eq	0x339cac
0000000000339bf4	mov	w0, #0x48
0000000000339bf8	bl	0x5759bc ; symbol stub for: __Znwm
0000000000339bfc	mov	x21, x0
0000000000339c00	ldr	x8, [x20]
0000000000339c04	ldr	x8, [x8, #0x558]
0000000000339c08	mov	x0, x20
0000000000339c0c	blr	x8
0000000000339c10	mov	x22, x0
0000000000339c14	ldr	w23, [x20, #0x1b8]
0000000000339c18	ldr	x8, [x20, #0x70]
0000000000339c1c	ldr	x1, [x8, #0x8]
0000000000339c20	mov	x0, x21
0000000000339c24	mov	w2, #0x115
0000000000339c28	bl	__ZN11UndoCommandC2EP11DocumentMaci
0000000000339c2c	eor	w8, w19, #0x1
0000000000339c30	adrp	x9, 869 ; 0x69e000
0000000000339c34	add	x9, x9, #0x7c0
0000000000339c38	add	x9, x9, #0x10
0000000000339c3c	str	x9, [x21]
0000000000339c40	ldr	x9, [x20, #0xf0]
0000000000339c44	stp	x20, x9, [x21, #0x18]
0000000000339c48	strb	w22, [x21, #0x28]
0000000000339c4c	str	w23, [x21, #0x2c]
0000000000339c50	strb	w8, [x21, #0x30]
0000000000339c54	ldr	q0, [x20, #0x1c0]
0000000000339c58	stur	q0, [x21, #0x38]
0000000000339c5c	ldr	x8, [x20]
0000000000339c60	ldr	x8, [x8, #0x1c8]
0000000000339c64	mov	x0, x20
0000000000339c68	mov	x1, x21
0000000000339c6c	mov	w2, #0x1
0000000000339c70	blr	x8
0000000000339c74	mov	x0, x20
0000000000339c78	bl	__ZNK10CDGEPPlate21GetScaleByCurrentUnitEv
0000000000339c7c	mov	x2, x0
0000000000339c80	strb	wzr, [sp]
0000000000339c84	adrp	x8, 591 ; 0x588000
0000000000339c88	ldr	d0, [x8, #0x530]
0000000000339c8c	mov	x0, x20
0000000000339c90	mov	x1, x19
0000000000339c94	mov	w3, #0x0
0000000000339c98	mov	w4, #0x0
0000000000339c9c	mov	w5, #-0x1
0000000000339ca0	mov	w6, #0x1
0000000000339ca4	mov	w7, #0x1
0000000000339ca8	bl	__ZN11CDPlateBase12SetShowScaleEbP12NumericScalebdbiibb
0000000000339cac	ldp	x29, x30, [sp, #0x40]
0000000000339cb0	ldp	x20, x19, [sp, #0x30]
0000000000339cb4	ldp	x22, x21, [sp, #0x20]
0000000000339cb8	ldp	x24, x23, [sp, #0x10]
0000000000339cbc	add	sp, sp, #0x50
0000000000339cc0	ret
0000000000339cc4	mov	x19, x0
0000000000339cc8	mov	x0, x21
0000000000339ccc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000339cd0	mov	x0, x19
0000000000339cd4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGEPPlate::GetSelectedColorSet() const`

- **符号原名**：`__ZNK10CDGEPPlate19GetSelectedColorSetEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：69 行

```asm
0000000000338d04	sub	sp, sp, #0x40
0000000000338d08	stp	x22, x21, [sp, #0x10]
0000000000338d0c	stp	x20, x19, [sp, #0x20]
0000000000338d10	stp	x29, x30, [sp, #0x30]
0000000000338d14	add	x29, sp, #0x30
0000000000338d18	mov	x20, x0
0000000000338d1c	mov	x19, x8
0000000000338d20	bl	__ZNK11CDPlateBase19GetSelectedColorSetEv
0000000000338d24	ldr	x8, [x20]
0000000000338d28	ldr	x8, [x8, #0xd0]
0000000000338d2c	mov	x0, x20
0000000000338d30	blr	x8
0000000000338d34	ldr	x8, [x0, #0x10]
0000000000338d38	cbz	x8, 0x338ddc
0000000000338d3c	ldr	x8, [x20]
0000000000338d40	ldr	x8, [x8, #0xd0]
0000000000338d44	mov	x0, x20
0000000000338d48	blr	x8
0000000000338d4c	ldr	x21, [x0]
0000000000338d50	ldr	x8, [x20]
0000000000338d54	ldr	x8, [x8, #0xd0]
0000000000338d58	mov	x0, x20
0000000000338d5c	blr	x8
0000000000338d60	add	x8, x0, #0x8
0000000000338d64	cmp	x21, x8
0000000000338d68	b.eq	0x338ddc
0000000000338d6c	ldr	w1, [x21, #0x1c]
0000000000338d70	ldr	x8, [x20]
0000000000338d74	ldr	x8, [x8, #0x598]
0000000000338d78	mov	x0, x20
0000000000338d7c	blr	x8
0000000000338d80	cbz	x0, 0x338da4
0000000000338d84	ldr	x8, [x0]
0000000000338d88	ldr	x9, [x8, #0x308]
0000000000338d8c	mov	x8, sp
0000000000338d90	blr	x9
0000000000338d94	mov	x1, sp
0000000000338d98	mov	x2, sp
0000000000338d9c	mov	x0, x19
0000000000338da0	bl	__ZNSt3__16__treeI7CDColorNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
0000000000338da4	ldr	x8, [x21, #0x8]
0000000000338da8	mov	x9, x21
0000000000338dac	cbz	x8, 0x338dc4
0000000000338db0	ldr	x9, [x8]
0000000000338db4	mov	x21, x8
0000000000338db8	mov	x8, x9
0000000000338dbc	cbnz	x9, 0x338db0
0000000000338dc0	b	0x338d50
0000000000338dc4	ldr	x21, [x9, #0x10]
0000000000338dc8	ldr	x8, [x21]
0000000000338dcc	cmp	x8, x9
0000000000338dd0	mov	x9, x21
0000000000338dd4	b.ne	0x338dc4
0000000000338dd8	b	0x338d50
0000000000338ddc	ldp	x29, x30, [sp, #0x30]
0000000000338de0	ldp	x20, x19, [sp, #0x20]
0000000000338de4	ldp	x22, x21, [sp, #0x10]
0000000000338de8	add	sp, sp, #0x40
0000000000338dec	ret
0000000000338df0	b	0x338e00
0000000000338df4	b	0x338e00
0000000000338df8	b	0x338e00
0000000000338dfc	b	0x338e00
0000000000338e00	mov	x20, x0
0000000000338e04	ldr	x1, [x19, #0x8]
0000000000338e08	mov	x0, x19
0000000000338e0c	bl	__ZNSt3__16__treeI7CDColorNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
0000000000338e10	mov	x0, x20
0000000000338e14	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGEPPlate::Transform(cs::MatrixTemplate3D<double> const&)`

- **符号原名**：`__ZN10CDGEPPlate9TransformERKN2cs16MatrixTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
0000000000339978	sub	sp, sp, #0x50
000000000033997c	stp	x20, x19, [sp, #0x30]
0000000000339980	stp	x29, x30, [sp, #0x40]
0000000000339984	add	x29, sp, #0x40
0000000000339988	mov	x19, x1
000000000033998c	mov	x20, x0
0000000000339990	ldr	x8, [x0]
0000000000339994	ldr	x8, [x8, #0xd8]
0000000000339998	blr	x8
000000000033999c	ldr	x8, [x0, #0x10]
00000000003399a0	cbz	x8, 0x339a4c
00000000003399a4	ldr	x8, [x20]
00000000003399a8	ldr	x8, [x8, #0xd8]
00000000003399ac	mov	x0, x20
00000000003399b0	blr	x8
00000000003399b4	ldr	x8, [x0, #0x10]
00000000003399b8	ldrb	w9, [x0, #0x18]
00000000003399bc	cmp	x8, #0x0
00000000003399c0	ccmp	w9, #0x0, #0x0, ne
00000000003399c4	b.eq	0x3399d0
00000000003399c8	mov	w1, #-0x1
00000000003399cc	b	0x3399d8
00000000003399d0	ldr	x8, [x0]
00000000003399d4	ldr	w1, [x8, #0x1c]
00000000003399d8	ldr	x8, [x20]
00000000003399dc	ldr	x8, [x8, #0x598]
00000000003399e0	mov	x0, x20
00000000003399e4	blr	x8
00000000003399e8	cbz	x0, 0x339a4c
00000000003399ec	ldp	d0, d1, [x19, #0x28]
00000000003399f0	fmul	d0, d0, d0
00000000003399f4	ldp	d2, d3, [x19, #0x8]
00000000003399f8	fmadd	d0, d2, d2, d0
00000000003399fc	ldp	d2, d4, [x19, #0x48]
0000000000339a00	fmadd	d0, d2, d2, d0
0000000000339a04	fsqrt	d0, d0
0000000000339a08	fmul	d1, d1, d1
0000000000339a0c	fmadd	d1, d3, d3, d1
0000000000339a10	fmadd	d1, d4, d4, d1
0000000000339a14	fsqrt	d1, d1
0000000000339a18	movi	d2, #0000000000000000
0000000000339a1c	fmul	d3, d1, d2
0000000000339a20	stp	d0, d3, [sp]
0000000000339a24	fmul	d0, d0, d2
0000000000339a28	stp	d0, d1, [sp, #0x10]
0000000000339a2c	stp	d0, d3, [sp, #0x20]
0000000000339a30	mov	x1, sp
0000000000339a34	mov	x2, #0x0
0000000000339a38	bl	__ZN6CDText16ResizeOneCaptionERKN2cs16MatrixTemplate2DIdEEPS3_
0000000000339a3c	ldp	x29, x30, [sp, #0x40]
0000000000339a40	ldp	x20, x19, [sp, #0x30]
0000000000339a44	add	sp, sp, #0x50
0000000000339a48	ret
0000000000339a4c	mov	x0, x20
0000000000339a50	mov	x1, x19
0000000000339a54	ldp	x29, x30, [sp, #0x40]
0000000000339a58	ldp	x20, x19, [sp, #0x30]
0000000000339a5c	add	sp, sp, #0x50
0000000000339a60	b	__ZN11CDPlateBase9TransformERKN2cs16MatrixTemplate3DIdEE
```

### `CDGEPPlate::OnMouseClick(int, cs::PointTemplate3D<double> const&, bool)`

- **符号原名**：`__ZN10CDGEPPlate12OnMouseClickEiRKN2cs15PointTemplate3DIdEEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：55 行

```asm
000000000033a2d0	sub	sp, sp, #0x50
000000000033a2d4	stp	x24, x23, [sp, #0x10]
000000000033a2d8	stp	x22, x21, [sp, #0x20]
000000000033a2dc	stp	x20, x19, [sp, #0x30]
000000000033a2e0	stp	x29, x30, [sp, #0x40]
000000000033a2e4	add	x29, sp, #0x40
000000000033a2e8	cmn	w1, #0x1
000000000033a2ec	b.eq	0x33a364
000000000033a2f0	mov	x20, x3
000000000033a2f4	mov	x22, x2
000000000033a2f8	mov	x23, x1
000000000033a2fc	mov	x21, x0
000000000033a300	ldr	x8, [x0]
000000000033a304	ldr	x8, [x8, #0x598]
000000000033a308	blr	x8
000000000033a30c	cbz	x0, 0x33a384
000000000033a310	mov	x19, x0
000000000033a314	ldr	x8, [x21]
000000000033a318	ldr	x8, [x8, #0xe8]
000000000033a31c	mov	x0, x21
000000000033a320	blr	x8
000000000033a324	ldr	x8, [x19]
000000000033a328	ldr	x8, [x8, #0xb0]
000000000033a32c	mov	x0, x19
000000000033a330	blr	x8
000000000033a334	mov	w20, #0x1
000000000033a338	strb	w20, [sp, #0xf]
000000000033a33c	ldr	x8, [x19]
000000000033a340	ldr	x8, [x8, #0x498]
000000000033a344	add	x1, sp, #0xf
000000000033a348	mov	x0, x19
000000000033a34c	blr	x8
000000000033a350	ldr	x8, [x19]
000000000033a354	ldr	x8, [x8, #0x320]
000000000033a358	mov	x0, x19
000000000033a35c	blr	x8
000000000033a360	b	0x33a368
000000000033a364	mov	w20, #0x0
000000000033a368	mov	x0, x20
000000000033a36c	ldp	x29, x30, [sp, #0x40]
000000000033a370	ldp	x20, x19, [sp, #0x30]
000000000033a374	ldp	x22, x21, [sp, #0x20]
000000000033a378	ldp	x24, x23, [sp, #0x10]
000000000033a37c	add	sp, sp, #0x50
000000000033a380	ret
000000000033a384	mov	x0, x21
000000000033a388	mov	x1, x23
000000000033a38c	mov	x2, x22
000000000033a390	mov	x3, x20
000000000033a394	ldp	x29, x30, [sp, #0x40]
000000000033a398	ldp	x20, x19, [sp, #0x30]
000000000033a39c	ldp	x22, x21, [sp, #0x20]
000000000033a3a0	ldp	x24, x23, [sp, #0x10]
000000000033a3a4	add	sp, sp, #0x50
000000000033a3a8	b	__ZN11CDPlateBase12OnMouseClickEiRKN2cs15PointTemplate3DIdEEb
```

### `CDGEPPlate::RepositionBands()`

- **符号原名**：`__ZN10CDGEPPlate15RepositionBandsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：54 行

```asm
0000000000338748	stp	d9, d8, [sp, #-0x60]!
000000000033874c	stp	x26, x25, [sp, #0x10]
0000000000338750	stp	x24, x23, [sp, #0x20]
0000000000338754	stp	x22, x21, [sp, #0x30]
0000000000338758	stp	x20, x19, [sp, #0x40]
000000000033875c	stp	x29, x30, [sp, #0x50]
0000000000338760	add	x29, sp, #0x50
0000000000338764	ldp	x23, x8, [x0, #0xf8]
0000000000338768	cmp	x23, x8
000000000033876c	b.eq	0x338804
0000000000338770	mov	x19, x0
0000000000338774	adrp	x20, 849 ; 0x689000
0000000000338778	add	x20, x20, #0x2f8
000000000033877c	adrp	x21, 872 ; 0x6a0000
0000000000338780	add	x21, x21, #0xde8
0000000000338784	fmov	d8, #1.00000000
0000000000338788	ldr	x24, [x23]
000000000033878c	ldp	x25, x9, [x24, #0x10]
0000000000338790	cmp	x25, x9
0000000000338794	b.eq	0x3387f8
0000000000338798	ldr	x0, [x25]
000000000033879c	cbz	x0, 0x3387e4
00000000003387a0	mov	x1, x20
00000000003387a4	mov	x2, x21
00000000003387a8	mov	x3, #0x0
00000000003387ac	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003387b0	cbz	x0, 0x3387e4
00000000003387b4	mov	x22, x0
00000000003387b8	bl	__ZN7GEPBand25RecalculateDistanceToBaseEv
00000000003387bc	ldrb	w8, [x22, #0x59]
00000000003387c0	cbz	w8, 0x3387e4
00000000003387c4	ldr	d0, [x22, #0x20]
00000000003387c8	fcmp	d0, #0.0
00000000003387cc	cset	w8, ge
00000000003387d0	fcmp	d0, d8
00000000003387d4	cset	w9, ls
00000000003387d8	and	w1, w8, w9
00000000003387dc	mov	x0, x22
00000000003387e0	bl	__ZNK7GEPBand16ToggleShowMarkerEb
00000000003387e4	add	x25, x25, #0x8
00000000003387e8	ldr	x8, [x24, #0x18]
00000000003387ec	cmp	x25, x8
00000000003387f0	b.ne	0x338798
00000000003387f4	ldr	x8, [x19, #0x100]
00000000003387f8	add	x23, x23, #0x8
00000000003387fc	cmp	x23, x8
0000000000338800	b.ne	0x338788
0000000000338804	ldp	x29, x30, [sp, #0x50]
0000000000338808	ldp	x20, x19, [sp, #0x40]
000000000033880c	ldp	x22, x21, [sp, #0x30]
0000000000338810	ldp	x24, x23, [sp, #0x20]
0000000000338814	ldp	x26, x25, [sp, #0x10]
0000000000338818	ldp	d9, d8, [sp], #0x60
000000000033881c	ret
```

### `CDGEPPlate::IsEditableTag(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK10CDGEPPlate13IsEditableTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：54 行

```asm
0000000000339184	ldrsb	w8, [x1, #0x17]
0000000000339188	tbnz	w8, #0x1f, 0x3391d0
000000000033918c	and	w8, w8, #0xff
0000000000339190	cmp	w8, #0x6
0000000000339194	b.eq	0x339220
0000000000339198	cmp	w8, #0x9
000000000033919c	b.ne	0x33924c
00000000003391a0	ldr	x8, [x1]
00000000003391a4	mov	x9, #0x616c
00000000003391a8	movk	x9, #0x656e, lsl #16
00000000003391ac	movk	x9, #0x616c, lsl #32
00000000003391b0	movk	x9, #0x6562, lsl #48
00000000003391b4	eor	x8, x8, x9
00000000003391b8	ldrb	w9, [x1, #0x8]
00000000003391bc	mov	w10, #0x6c
00000000003391c0	eor	x9, x9, x10
00000000003391c4	orr	x8, x8, x9
00000000003391c8	cmp	x8, #0x0
00000000003391cc	b	0x339244
00000000003391d0	ldr	x8, [x1, #0x8]
00000000003391d4	cmp	x8, #0x6
00000000003391d8	b.eq	0x33921c
00000000003391dc	cmp	x8, #0x9
00000000003391e0	b.ne	0x33924c
00000000003391e4	ldr	x9, [x1]
00000000003391e8	ldr	x10, [x9]
00000000003391ec	mov	x11, #0x616c
00000000003391f0	movk	x11, #0x656e, lsl #16
00000000003391f4	movk	x11, #0x616c, lsl #32
00000000003391f8	movk	x11, #0x6562, lsl #48
00000000003391fc	eor	x10, x10, x11
0000000000339200	ldrb	w9, [x9, #0x8]
0000000000339204	mov	w11, #0x6c
0000000000339208	eor	x9, x9, x11
000000000033920c	orr	x9, x10, x9
0000000000339210	cbz	x9, 0x339254
0000000000339214	cmp	x8, #0x6
0000000000339218	b.ne	0x33924c
000000000033921c	ldr	x1, [x1]
0000000000339220	ldr	w8, [x1]
0000000000339224	mov	w9, #0x616d
0000000000339228	movk	w9, #0x6b72, lsl #16
000000000033922c	eor	w8, w8, w9
0000000000339230	ldrh	w9, [x1, #0x4]
0000000000339234	mov	w10, #0x7265
0000000000339238	eor	w9, w9, w10
000000000033923c	orr	w8, w8, w9
0000000000339240	cmp	w8, #0x0
0000000000339244	cset	w0, eq
0000000000339248	ret
000000000033924c	mov	w0, #0x0
0000000000339250	ret
0000000000339254	mov	w0, #0x1
0000000000339258	ret
```

### `CDGEPPlate::IsLaneLabelHit(cs::PointTemplate3D<double> const&, int*) const`

- **符号原名**：`__ZNK10CDGEPPlate14IsLaneLabelHitERKN2cs15PointTemplate3DIdEEPi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：49 行

```asm
0000000000338114	stp	x26, x25, [sp, #-0x50]!
0000000000338118	stp	x24, x23, [sp, #0x10]
000000000033811c	stp	x22, x21, [sp, #0x20]
0000000000338120	stp	x20, x19, [sp, #0x30]
0000000000338124	stp	x29, x30, [sp, #0x40]
0000000000338128	add	x29, sp, #0x40
000000000033812c	ldp	x25, x8, [x0, #0xf8]
0000000000338130	cmp	x25, x8
0000000000338134	b.eq	0x3381ac
0000000000338138	mov	x19, x2
000000000033813c	mov	x20, x1
0000000000338140	mov	x21, x0
0000000000338144	mov	w26, #0x100
0000000000338148	adrp	x22, 846 ; 0x686000
000000000033814c	add	x22, x22, #0xf88
0000000000338150	adrp	x23, 849 ; 0x689000
0000000000338154	add	x23, x23, #0x498
0000000000338158	ldr	x0, [x25]
000000000033815c	cbz	x0, 0x338198
0000000000338160	mov	x1, x22
0000000000338164	mov	x2, x23
0000000000338168	mov	x3, #0x0
000000000033816c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000338170	cbz	x0, 0x338198
0000000000338174	mov	x24, x0
0000000000338178	bl	__ZNK7GEPLane12GetShowLabelEv
000000000033817c	cbz	w0, 0x338198
0000000000338180	ldr	x0, [x24, #0x38]
0000000000338184	ldr	x8, [x0]
0000000000338188	ldr	x8, [x8, #0x280]
000000000033818c	mov	x1, x20
0000000000338190	blr	x8
0000000000338194	cbnz	w0, 0x3381c8
0000000000338198	add	x25, x25, #0x8
000000000033819c	ldr	x8, [x21, #0x100]
00000000003381a0	add	w26, w26, #0x100
00000000003381a4	cmp	x25, x8
00000000003381a8	b.ne	0x338158
00000000003381ac	mov	w0, #0x0
00000000003381b0	ldp	x29, x30, [sp, #0x40]
00000000003381b4	ldp	x20, x19, [sp, #0x30]
00000000003381b8	ldp	x22, x21, [sp, #0x20]
00000000003381bc	ldp	x24, x23, [sp, #0x10]
00000000003381c0	ldp	x26, x25, [sp], #0x50
00000000003381c4	ret
00000000003381c8	cbz	x19, 0x3381d0
00000000003381cc	str	w26, [x19]
00000000003381d0	mov	w0, #0x1
00000000003381d4	b	0x3381b0
```

### `CDGEPPlate::CDGEPPlate(Page const*)`

- **符号原名**：`__ZN10CDGEPPlateC2EPK4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：48 行

```asm
0000000000337790	stp	x22, x21, [sp, #-0x30]!
0000000000337794	stp	x20, x19, [sp, #0x10]
0000000000337798	stp	x29, x30, [sp, #0x20]
000000000033779c	add	x29, sp, #0x20
00000000003377a0	mov	x21, x1
00000000003377a4	mov	x19, x0
00000000003377a8	bl	__ZN11CDPlateBaseC2EPK4Page
00000000003377ac	adrp	x8, 871 ; 0x69e000
00000000003377b0	add	x8, x8, #0x208
00000000003377b4	str	x8, [x0]
00000000003377b8	add	x20, x0, #0x178
00000000003377bc	ldr	x1, [x21, #0x2b0]
00000000003377c0	mov	x0, x20
00000000003377c4	bl	__ZN6CwPolyC1EPK8DocScale
00000000003377c8	mov	w8, #0x1
00000000003377cc	strb	w8, [x19, #0x198]
00000000003377d0	add	x21, x19, #0x1a0
00000000003377d4	add	x22, x19, #0x1a8
00000000003377d8	stp	xzr, xzr, [x19, #0x1a8]
00000000003377dc	str	x22, [x19, #0x1a0]
00000000003377e0	adrp	x8, 608 ; 0x597000
00000000003377e4	ldr	d0, [x8, #0x4e8]
00000000003377e8	str	d0, [x19, #0x1b8]
00000000003377ec	adrp	x8, 608 ; 0x597000
00000000003377f0	ldr	q0, [x8, #0x4f0]
00000000003377f4	str	q0, [x19, #0x1c0]
00000000003377f8	mov	x0, x19
00000000003377fc	bl	__ZN10CDGEPPlate19InitializeScalesMapEv
0000000000337800	mov	x0, x19
0000000000337804	ldp	x29, x30, [sp, #0x20]
0000000000337808	ldp	x20, x19, [sp, #0x10]
000000000033780c	ldp	x22, x21, [sp], #0x30
0000000000337810	ret
0000000000337814	mov	x8, x21
0000000000337818	mov	x21, x0
000000000033781c	ldr	x1, [x22]
0000000000337820	mov	x0, x8
0000000000337824	bl	__ZNSt3__16__treeINS_12__value_typeI9PlateUnitP12NumericScaleEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
0000000000337828	ldr	x0, [x20]
000000000033782c	cbz	x0, 0x337840
0000000000337830	str	x0, [x19, #0x180]
0000000000337834	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000337838	b	0x337840
000000000033783c	mov	x21, x0
0000000000337840	mov	x0, x19
0000000000337844	bl	__ZN11CDPlateBaseD2Ev
0000000000337848	mov	x0, x21
000000000033784c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGEPPlate::SetShowLaneLabels(bool, int)`

- **符号原名**：`__ZN10CDGEPPlate17SetShowLaneLabelsEbi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：47 行

```asm
000000000033925c	stp	x26, x25, [sp, #-0x50]!
0000000000339260	stp	x24, x23, [sp, #0x10]
0000000000339264	stp	x22, x21, [sp, #0x20]
0000000000339268	stp	x20, x19, [sp, #0x30]
000000000033926c	stp	x29, x30, [sp, #0x40]
0000000000339270	add	x29, sp, #0x40
0000000000339274	ldp	x25, x8, [x0, #0xf8]
0000000000339278	cmp	x25, x8
000000000033927c	b.eq	0x339300
0000000000339280	mov	x19, x2
0000000000339284	mov	x20, x1
0000000000339288	mov	x21, x0
000000000033928c	adrp	x22, 845 ; 0x686000
0000000000339290	add	x22, x22, #0xf88
0000000000339294	adrp	x23, 848 ; 0x689000
0000000000339298	add	x23, x23, #0x498
000000000033929c	ldr	x0, [x25]
00000000003392a0	cbz	x0, 0x3392f0
00000000003392a4	mov	x1, x22
00000000003392a8	mov	x2, x23
00000000003392ac	mov	x3, #0x0
00000000003392b0	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003392b4	cbz	x0, 0x3392f0
00000000003392b8	mov	x24, x0
00000000003392bc	bl	__ZNK7GEPLane12GetShowLabelEv
00000000003392c0	cmp	w0, w20
00000000003392c4	b.eq	0x3392f0
00000000003392c8	mov	x0, x24
00000000003392cc	mov	x1, x20
00000000003392d0	bl	__ZN7GEPLane12SetShowLabelEb
00000000003392d4	cbz	w20, 0x3392f0
00000000003392d8	ldr	w8, [x21, #0x1bc]
00000000003392dc	cmp	w8, #0x0
00000000003392e0	csel	w19, w19, w8, eq
00000000003392e4	ldr	x8, [x24, #0x38]
00000000003392e8	cbz	x8, 0x3392f0
00000000003392ec	strh	w19, [x8, #0x198]
00000000003392f0	add	x25, x25, #0x8
00000000003392f4	ldr	x8, [x21, #0x100]
00000000003392f8	cmp	x25, x8
00000000003392fc	b.ne	0x33929c
0000000000339300	ldp	x29, x30, [sp, #0x40]
0000000000339304	ldp	x20, x19, [sp, #0x30]
0000000000339308	ldp	x22, x21, [sp, #0x20]
000000000033930c	ldp	x24, x23, [sp, #0x10]
0000000000339310	ldp	x26, x25, [sp], #0x50
0000000000339314	ret
```

### `CDGEPPlate::BottomMarginRight() const`

- **符号原名**：`__ZNK10CDGEPPlate17BottomMarginRightEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
0000000000338c64	add	x9, x0, #0x158
0000000000338c68	ldr	q0, [x0, #0x110]
0000000000338c6c	ldr	q1, [x9]
0000000000338c70	fsub.2d	v0, v0, v1
0000000000338c74	ldr	d1, [x0, #0x120]
0000000000338c78	ldr	d2, [x0, #0x168]
0000000000338c7c	fsub	d1, d1, d2
0000000000338c80	fmul.2d	v2, v0, v0
0000000000338c84	mov	d2, v2[1]
0000000000338c88	fmla.d	d2, d0, v0[0]
0000000000338c8c	fsqrt	d3, d2
0000000000338c90	adrp	x9, 591 ; 0x587000
0000000000338c94	ldr	d4, [x9, #0x6e8]
0000000000338c98	fmul	d3, d3, d4
0000000000338c9c	fmadd	d2, d1, d1, d2
0000000000338ca0	fsqrt	d2, d2
0000000000338ca4	mov	x9, #0x4069000000000000
0000000000338ca8	fmov	d4, x9
0000000000338cac	adrp	x9, 592 ; 0x588000
0000000000338cb0	fcmp	d3, d4
0000000000338cb4	b.le	0x338cd0
0000000000338cb8	ldr	d3, [x9, #0x3a0]
0000000000338cbc	fcmp	d2, d3
0000000000338cc0	b.le	0x338ce8
0000000000338cc4	mov	x9, #0x4069000000000000
0000000000338cc8	fmov	d3, x9
0000000000338ccc	b	0x338cdc
0000000000338cd0	ldr	d4, [x9, #0x3a0]
0000000000338cd4	fcmp	d2, d4
0000000000338cd8	b.le	0x338ce8
0000000000338cdc	fdiv	d2, d3, d2
0000000000338ce0	fmul.2d	v0, v0, v2[0]
0000000000338ce4	fmul	d1, d1, d2
0000000000338ce8	ldr	d2, [x0, #0x150]
0000000000338cec	fadd	d1, d1, d2
0000000000338cf0	ldr	q2, [x0, #0x140]
0000000000338cf4	fadd.2d	v0, v0, v2
0000000000338cf8	str	q0, [x8]
0000000000338cfc	str	d1, [x8, #0x10]
0000000000338d00	ret
```

### `CDGEPPlate::GetDisplayObjectFromSubIndex(int) const`

- **符号原名**：`__ZNK10CDGEPPlate28GetDisplayObjectFromSubIndexEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：39 行

```asm
0000000000339ff0	stp	x20, x19, [sp, #-0x20]!
0000000000339ff4	stp	x29, x30, [sp, #0x10]
0000000000339ff8	add	x29, sp, #0x10
0000000000339ffc	mov	x19, x1
000000000033a000	mov	x20, x0
000000000033a004	cmn	w1, #0x1
000000000033a008	b.eq	0x33a078
000000000033a00c	tbz	w19, #0xf, 0x33a078
000000000033a010	ldr	x8, [x20]
000000000033a014	ldr	x8, [x8, #0x4e0]
000000000033a018	mov	x0, x20
000000000033a01c	mov	x1, x19
000000000033a020	blr	x8
000000000033a024	ldp	x8, x9, [x20, #0xf8]
000000000033a028	cmp	x8, x9
000000000033a02c	b.eq	0x33a078
000000000033a030	tbnz	w0, #0x1f, 0x33a078
000000000033a034	sub	x9, x9, x8
000000000033a038	lsr	x9, x9, #3
000000000033a03c	cmp	w0, w9
000000000033a040	b.ge	0x33a078
000000000033a044	ldr	x0, [x8, w0, uxtw #3]
000000000033a048	cbz	x0, 0x33a078
000000000033a04c	adrp	x1, 844 ; 0x686000
000000000033a050	add	x1, x1, #0xf88
000000000033a054	adrp	x2, 847 ; 0x689000
000000000033a058	add	x2, x2, #0x498
000000000033a05c	mov	x3, #0x0
000000000033a060	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000033a064	cbz	x0, 0x33a078
000000000033a068	ldr	x0, [x0, #0x38]
000000000033a06c	ldp	x29, x30, [sp, #0x10]
000000000033a070	ldp	x20, x19, [sp], #0x20
000000000033a074	ret
000000000033a078	mov	x0, x20
000000000033a07c	mov	x1, x19
000000000033a080	ldp	x29, x30, [sp, #0x10]
000000000033a084	ldp	x20, x19, [sp], #0x20
000000000033a088	b	__ZNK11CDPlateBase28GetDisplayObjectFromSubIndexEi
```

### `CDGEPPlate::WillTrack(cs::PointTemplate3D<double> const&, unsigned int, bool, bool, bool, bool) const`

- **符号原名**：`__ZNK10CDGEPPlate9WillTrackERKN2cs15PointTemplate3DIdEEjbbbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：38 行

```asm
000000000033807c	stp	x26, x25, [sp, #-0x50]!
0000000000338080	stp	x24, x23, [sp, #0x10]
0000000000338084	stp	x22, x21, [sp, #0x20]
0000000000338088	stp	x20, x19, [sp, #0x30]
000000000033808c	stp	x29, x30, [sp, #0x40]
0000000000338090	add	x29, sp, #0x40
0000000000338094	mov	x19, x6
0000000000338098	mov	x20, x5
000000000033809c	mov	x21, x4
00000000003380a0	mov	x22, x3
00000000003380a4	mov	x24, x2
00000000003380a8	mov	x23, x1
00000000003380ac	mov	x25, x0
00000000003380b0	bl	__Z14GetCurrentToolv
00000000003380b4	cmp	w0, #0xb
00000000003380b8	b.ne	0x3380e0
00000000003380bc	mov	x0, x25
00000000003380c0	mov	x1, x23
00000000003380c4	mov	x2, #0x0
00000000003380c8	ldp	x29, x30, [sp, #0x40]
00000000003380cc	ldp	x20, x19, [sp, #0x30]
00000000003380d0	ldp	x22, x21, [sp, #0x20]
00000000003380d4	ldp	x24, x23, [sp, #0x10]
00000000003380d8	ldp	x26, x25, [sp], #0x50
00000000003380dc	b	__ZNK10CDGEPPlate14IsLaneLabelHitERKN2cs15PointTemplate3DIdEEPi
00000000003380e0	mov	x0, x25
00000000003380e4	mov	x1, x23
00000000003380e8	mov	x2, x24
00000000003380ec	mov	x3, x22
00000000003380f0	mov	x4, x21
00000000003380f4	mov	x5, x20
00000000003380f8	mov	x6, x19
00000000003380fc	ldp	x29, x30, [sp, #0x40]
0000000000338100	ldp	x20, x19, [sp, #0x30]
0000000000338104	ldp	x22, x21, [sp, #0x20]
0000000000338108	ldp	x24, x23, [sp, #0x10]
000000000033810c	ldp	x26, x25, [sp], #0x50
0000000000338110	b	__ZNK11CDPlateBase9WillTrackERKN2cs15PointTemplate3DIdEEjbbbb
```

### `CDGEPPlate::BottomMarginLeft() const`

- **符号原名**：`__ZNK10CDGEPPlate16BottomMarginLeftEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：38 行

```asm
0000000000338b5c	add	x9, x0, #0x158
0000000000338b60	ldr	q1, [x0, #0x110]
0000000000338b64	ldr	q0, [x9]
0000000000338b68	fsub.2d	v1, v1, v0
0000000000338b6c	ldr	d3, [x0, #0x120]
0000000000338b70	ldr	d2, [x0, #0x168]
0000000000338b74	fsub	d3, d3, d2
0000000000338b78	fmul.2d	v4, v1, v1
0000000000338b7c	mov	d4, v4[1]
0000000000338b80	fmla.d	d4, d1, v1[0]
0000000000338b84	fsqrt	d5, d4
0000000000338b88	adrp	x9, 591 ; 0x587000
0000000000338b8c	ldr	d6, [x9, #0x6e8]
0000000000338b90	fmul	d5, d5, d6
0000000000338b94	fmadd	d4, d3, d3, d4
0000000000338b98	fsqrt	d4, d4
0000000000338b9c	mov	x9, #0x4069000000000000
0000000000338ba0	fmov	d6, x9
0000000000338ba4	adrp	x9, 592 ; 0x588000
0000000000338ba8	fcmp	d5, d6
0000000000338bac	b.le	0x338bc8
0000000000338bb0	ldr	d5, [x9, #0x3a0]
0000000000338bb4	fcmp	d4, d5
0000000000338bb8	b.le	0x338be0
0000000000338bbc	mov	x9, #0x4069000000000000
0000000000338bc0	fmov	d5, x9
0000000000338bc4	b	0x338bd4
0000000000338bc8	ldr	d6, [x9, #0x3a0]
0000000000338bcc	fcmp	d4, d6
0000000000338bd0	b.le	0x338be0
0000000000338bd4	fdiv	d4, d5, d4
0000000000338bd8	fmul.2d	v1, v1, v4[0]
0000000000338bdc	fmul	d3, d3, d4
0000000000338be0	fadd.2d	v0, v0, v1
0000000000338be4	fadd	d1, d2, d3
0000000000338be8	str	q0, [x8]
0000000000338bec	str	d1, [x8, #0x10]
0000000000338bf0	ret
```

### `CDGEPPlate::GetLaneLabelFromSubIndex(int) const`

- **符号原名**：`__ZNK10CDGEPPlate24GetLaneLabelFromSubIndexEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
0000000000339f48	stp	x20, x19, [sp, #-0x20]!
0000000000339f4c	stp	x29, x30, [sp, #0x10]
0000000000339f50	add	x29, sp, #0x10
0000000000339f54	mov	x19, x0
0000000000339f58	mov	x0, #0x0
0000000000339f5c	cmn	w1, #0x1
0000000000339f60	b.eq	0x339fd0
0000000000339f64	tbz	w1, #0xf, 0x339fd0
0000000000339f68	ldr	x8, [x19]
0000000000339f6c	ldr	x8, [x8, #0x4e0]
0000000000339f70	mov	x0, x19
0000000000339f74	blr	x8
0000000000339f78	ldp	x9, x10, [x19, #0xf8]
0000000000339f7c	cmp	x9, x10
0000000000339f80	b.eq	0x339fcc
0000000000339f84	mov	x8, x0
0000000000339f88	mov	x0, #0x0
0000000000339f8c	tbnz	w8, #0x1f, 0x339fd0
0000000000339f90	sub	x10, x10, x9
0000000000339f94	lsr	x10, x10, #3
0000000000339f98	cmp	w8, w10
0000000000339f9c	b.ge	0x339fd0
0000000000339fa0	ldr	x0, [x9, w8, uxtw #3]
0000000000339fa4	cbz	x0, 0x339fd0
0000000000339fa8	adrp	x1, 845 ; 0x686000
0000000000339fac	add	x1, x1, #0xf88
0000000000339fb0	adrp	x2, 848 ; 0x689000
0000000000339fb4	add	x2, x2, #0x498
0000000000339fb8	mov	x3, #0x0
0000000000339fbc	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000339fc0	cbz	x0, 0x339fd0
0000000000339fc4	ldr	x0, [x0, #0x38]
0000000000339fc8	b	0x339fd0
0000000000339fcc	mov	x0, #0x0
0000000000339fd0	ldp	x29, x30, [sp, #0x10]
0000000000339fd4	ldp	x20, x19, [sp], #0x20
0000000000339fd8	ret
```

### `CDGEPPlate::RemoveLaneLabel(CDText*)`

- **符号原名**：`__ZN10CDGEPPlate15RemoveLaneLabelEP6CDText`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
000000000033a754	stp	x24, x23, [sp, #-0x40]!
000000000033a758	stp	x22, x21, [sp, #0x10]
000000000033a75c	stp	x20, x19, [sp, #0x20]
000000000033a760	stp	x29, x30, [sp, #0x30]
000000000033a764	add	x29, sp, #0x30
000000000033a768	ldp	x22, x23, [x0, #0xf8]
000000000033a76c	cmp	x22, x23
000000000033a770	b.eq	0x33a7bc
000000000033a774	mov	x19, x1
000000000033a778	adrp	x20, 844 ; 0x686000
000000000033a77c	add	x20, x20, #0xf88
000000000033a780	adrp	x21, 847 ; 0x689000
000000000033a784	add	x21, x21, #0x498
000000000033a788	ldr	x0, [x22]
000000000033a78c	cbz	x0, 0x33a7b0
000000000033a790	mov	x1, x20
000000000033a794	mov	x2, x21
000000000033a798	mov	x3, #0x0
000000000033a79c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000033a7a0	cbz	x0, 0x33a7b0
000000000033a7a4	ldr	x8, [x0, #0x38]
000000000033a7a8	cmp	x8, x19
000000000033a7ac	b.eq	0x33a7d0
000000000033a7b0	add	x22, x22, #0x8
000000000033a7b4	cmp	x22, x23
000000000033a7b8	b.ne	0x33a788
000000000033a7bc	ldp	x29, x30, [sp, #0x30]
000000000033a7c0	ldp	x20, x19, [sp, #0x20]
000000000033a7c4	ldp	x22, x21, [sp, #0x10]
000000000033a7c8	ldp	x24, x23, [sp], #0x40
000000000033a7cc	ret
000000000033a7d0	mov	w1, #0x0
000000000033a7d4	ldp	x29, x30, [sp, #0x30]
000000000033a7d8	ldp	x20, x19, [sp, #0x20]
000000000033a7dc	ldp	x22, x21, [sp, #0x10]
000000000033a7e0	ldp	x24, x23, [sp], #0x40
000000000033a7e4	b	__ZN7GEPLane12SetShowLabelEb
```

### `CDGEPPlate::UpdateScales(double, double)`

- **符号原名**：`__ZN10CDGEPPlate12UpdateScalesEdd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
0000000000338284	stp	d9, d8, [sp, #-0x30]!
0000000000338288	stp	x20, x19, [sp, #0x10]
000000000033828c	stp	x29, x30, [sp, #0x20]
0000000000338290	add	x29, sp, #0x20
0000000000338294	ldr	x20, [x0, #0x1a0]
0000000000338298	add	x19, x0, #0x1a8
000000000033829c	cmp	x20, x19
00000000003382a0	b.eq	0x3382fc
00000000003382a4	fmov	d8, d1
00000000003382a8	fmov	d9, d0
00000000003382ac	ldr	x0, [x20, #0x28]
00000000003382b0	ldr	x8, [x0]
00000000003382b4	ldr	x8, [x8, #0x28]
00000000003382b8	fmov	d0, d9
00000000003382bc	fmov	d1, d8
00000000003382c0	blr	x8
00000000003382c4	ldr	x9, [x20, #0x8]
00000000003382c8	cbz	x9, 0x3382dc
00000000003382cc	mov	x8, x9
00000000003382d0	ldr	x9, [x9]
00000000003382d4	cbnz	x9, 0x3382cc
00000000003382d8	b	0x3382f0
00000000003382dc	ldr	x8, [x20, #0x10]
00000000003382e0	ldr	x9, [x8]
00000000003382e4	cmp	x9, x20
00000000003382e8	mov	x20, x8
00000000003382ec	b.ne	0x3382dc
00000000003382f0	mov	x20, x8
00000000003382f4	cmp	x8, x19
00000000003382f8	b.ne	0x3382ac
00000000003382fc	ldp	x29, x30, [sp, #0x20]
0000000000338300	ldp	x20, x19, [sp, #0x10]
0000000000338304	ldp	d9, d8, [sp], #0x30
0000000000338308	ret
```

### `CDGEPPlate::GetShowLaneLabels() const`

- **符号原名**：`__ZNK10CDGEPPlate17GetShowLaneLabelsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
0000000000339828	stp	x24, x23, [sp, #-0x40]!
000000000033982c	stp	x22, x21, [sp, #0x10]
0000000000339830	stp	x20, x19, [sp, #0x20]
0000000000339834	stp	x29, x30, [sp, #0x30]
0000000000339838	add	x29, sp, #0x30
000000000033983c	ldp	x22, x23, [x0, #0xf8]
0000000000339840	cmp	x22, x23
0000000000339844	b.eq	0x339890
0000000000339848	mov	x19, x0
000000000033984c	adrp	x20, 845 ; 0x686000
0000000000339850	add	x20, x20, #0xf88
0000000000339854	adrp	x21, 848 ; 0x689000
0000000000339858	add	x21, x21, #0x498
000000000033985c	ldr	x0, [x22]
0000000000339860	cbz	x0, 0x339884
0000000000339864	mov	x1, x20
0000000000339868	mov	x2, x21
000000000033986c	mov	x3, #0x0
0000000000339870	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000339874	cbz	x0, 0x339884
0000000000339878	bl	__ZNK7GEPLane12GetShowLabelEv
000000000033987c	tbnz	w0, #0x0, 0x3398a8
0000000000339880	ldr	x23, [x19, #0x100]
0000000000339884	add	x22, x22, #0x8
0000000000339888	cmp	x22, x23
000000000033988c	b.ne	0x33985c
0000000000339890	mov	w0, #0x0
0000000000339894	ldp	x29, x30, [sp, #0x30]
0000000000339898	ldp	x20, x19, [sp, #0x20]
000000000033989c	ldp	x22, x21, [sp, #0x10]
00000000003398a0	ldp	x24, x23, [sp], #0x40
00000000003398a4	ret
00000000003398a8	mov	w0, #0x1
00000000003398ac	b	0x339894
```

### `CDGEPPlate::Delete()`

- **符号原名**：`__ZN10CDGEPPlate6DeleteEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
000000000033a0ec	stp	x20, x19, [sp, #-0x20]!
000000000033a0f0	stp	x29, x30, [sp, #0x10]
000000000033a0f4	add	x29, sp, #0x10
000000000033a0f8	mov	x19, x0
000000000033a0fc	ldr	x8, [x0]
000000000033a100	ldr	x8, [x8, #0x70]
000000000033a104	blr	x8
000000000033a108	mov	x20, x0
000000000033a10c	mov	x0, x19
000000000033a110	bl	__ZNK8CDObject9IsUndoingEv
000000000033a114	tbnz	w0, #0x0, 0x33a128
000000000033a118	and	w8, w20, #0x8000
000000000033a11c	cmn	w20, #0x1
000000000033a120	ccmp	w8, #0x0, #0x4, ne
000000000033a124	b.ne	0x33a138
000000000033a128	mov	x0, x19
000000000033a12c	ldp	x29, x30, [sp, #0x10]
000000000033a130	ldp	x20, x19, [sp], #0x20
000000000033a134	b	__ZN11CDPlateBase6DeleteEv
000000000033a138	ldr	x8, [x19]
000000000033a13c	ldr	x8, [x8, #0x4e0]
000000000033a140	mov	x0, x19
000000000033a144	mov	x1, x20
000000000033a148	blr	x8
000000000033a14c	mov	x1, x0
000000000033a150	mov	x0, x19
000000000033a154	bl	__ZN10CDGEPPlate15DeleteLaneLabelEi
000000000033a158	ldr	x8, [x19]
000000000033a15c	ldr	x2, [x8, #0x10]
000000000033a160	mov	x0, x19
000000000033a164	mov	w1, #0x0
000000000033a168	ldp	x29, x30, [sp, #0x10]
000000000033a16c	ldp	x20, x19, [sp], #0x20
000000000033a170	br	x2
```

### `CDGEPPlate::HighlightObject(ObjectHighlighterBase const&) const`

- **符号原名**：`__ZNK10CDGEPPlate15HighlightObjectERK21ObjectHighlighterBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
000000000033a18c	sub	sp, sp, #0x40
000000000033a190	stp	x20, x19, [sp, #0x20]
000000000033a194	stp	x29, x30, [sp, #0x30]
000000000033a198	add	x29, sp, #0x30
000000000033a19c	mov	x19, x1
000000000033a1a0	mov	x20, x0
000000000033a1a4	ldr	x8, [x0]
000000000033a1a8	ldr	x8, [x8, #0x70]
000000000033a1ac	blr	x8
000000000033a1b0	mov	x1, x0
000000000033a1b4	ldr	x8, [x20]
000000000033a1b8	ldr	x8, [x8, #0x598]
000000000033a1bc	mov	x0, x20
000000000033a1c0	blr	x8
000000000033a1c4	cbz	x0, 0x33a1fc
000000000033a1c8	ldr	x8, [x0]
000000000033a1cc	ldr	x9, [x8, #0x1d0]
000000000033a1d0	mov	x8, sp
000000000033a1d4	blr	x9
000000000033a1d8	ldr	x8, [x19]
000000000033a1dc	ldr	x8, [x8, #0x60]
000000000033a1e0	mov	x1, sp
000000000033a1e4	mov	x0, x19
000000000033a1e8	blr	x8
000000000033a1ec	ldp	x29, x30, [sp, #0x30]
000000000033a1f0	ldp	x20, x19, [sp, #0x20]
000000000033a1f4	add	sp, sp, #0x40
000000000033a1f8	ret
000000000033a1fc	mov	x0, x20
000000000033a200	mov	x1, x19
000000000033a204	ldp	x29, x30, [sp, #0x30]
000000000033a208	ldp	x20, x19, [sp, #0x20]
000000000033a20c	add	sp, sp, #0x40
000000000033a210	b	__ZNK11CDPlateBase15HighlightObjectERK21ObjectHighlighterBase
```

### `CDGEPPlate::CanRotate() const`

- **符号原名**：`__ZNK10CDGEPPlate9CanRotateEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：33 行

```asm
000000000033a430	stp	x20, x19, [sp, #-0x20]!
000000000033a434	stp	x29, x30, [sp, #0x10]
000000000033a438	add	x29, sp, #0x10
000000000033a43c	mov	x19, x0
000000000033a440	ldr	x8, [x0]
000000000033a444	ldr	x8, [x8, #0xd0]
000000000033a448	blr	x8
000000000033a44c	ldr	x8, [x0, #0x10]
000000000033a450	cbz	x8, 0x33a480
000000000033a454	ldr	x8, [x19]
000000000033a458	ldr	x8, [x8, #0xd0]
000000000033a45c	mov	x0, x19
000000000033a460	blr	x8
000000000033a464	ldr	x8, [x0, #0x10]
000000000033a468	ldrb	w9, [x0, #0x18]
000000000033a46c	cmp	x8, #0x0
000000000033a470	ccmp	w9, #0x0, #0x0, ne
000000000033a474	b.eq	0x33a488
000000000033a478	mov	w1, #-0x1
000000000033a47c	b	0x33a490
000000000033a480	mov	w0, #0x1
000000000033a484	b	0x33a4a8
000000000033a488	ldr	x8, [x0]
000000000033a48c	ldr	w1, [x8, #0x1c]
000000000033a490	ldr	x8, [x19]
000000000033a494	ldr	x8, [x8, #0x598]
000000000033a498	mov	x0, x19
000000000033a49c	blr	x8
000000000033a4a0	cmp	x0, #0x0
000000000033a4a4	cset	w0, ne
000000000033a4a8	ldp	x29, x30, [sp, #0x10]
000000000033a4ac	ldp	x20, x19, [sp], #0x20
000000000033a4b0	ret
```

### `CDGEPPlate::CreateUndoMoveItem(PlateItemBase*)`

- **符号原名**：`__ZN10CDGEPPlate18CreateUndoMoveItemEP13PlateItemBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：31 行

```asm
0000000000339a64	stp	x20, x19, [sp, #-0x20]!
0000000000339a68	stp	x29, x30, [sp, #0x10]
0000000000339a6c	add	x29, sp, #0x10
0000000000339a70	cbz	x1, 0x339ab8
0000000000339a74	adrp	x8, 848 ; 0x689000
0000000000339a78	add	x8, x8, #0x2f8
0000000000339a7c	adrp	x2, 871 ; 0x6a0000
0000000000339a80	add	x2, x2, #0xde8
0000000000339a84	mov	x0, x1
0000000000339a88	mov	x1, x8
0000000000339a8c	mov	x3, #0x0
0000000000339a90	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000339a94	cbz	x0, 0x339ab8
0000000000339a98	mov	x20, x0
0000000000339a9c	mov	w0, #0x38
0000000000339aa0	bl	0x5759bc ; symbol stub for: __Znwm
0000000000339aa4	mov	x19, x0
0000000000339aa8	mov	x1, x20
0000000000339aac	mov	w2, #0x109
0000000000339ab0	bl	__ZN15UndoMoveGEPBandC1EP7GEPBandi
0000000000339ab4	b	0x339abc
0000000000339ab8	mov	x19, #0x0
0000000000339abc	mov	x0, x19
0000000000339ac0	ldp	x29, x30, [sp, #0x10]
0000000000339ac4	ldp	x20, x19, [sp], #0x20
0000000000339ac8	ret
0000000000339acc	mov	x20, x0
0000000000339ad0	mov	x0, x19
0000000000339ad4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000339ad8	mov	x0, x20
0000000000339adc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGEPPlate::CreateUndoResizeItem(PlateItemBase*)`

- **符号原名**：`__ZN10CDGEPPlate20CreateUndoResizeItemEP13PlateItemBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：31 行

```asm
0000000000339ae0	stp	x20, x19, [sp, #-0x20]!
0000000000339ae4	stp	x29, x30, [sp, #0x10]
0000000000339ae8	add	x29, sp, #0x10
0000000000339aec	cbz	x1, 0x339b34
0000000000339af0	adrp	x8, 848 ; 0x689000
0000000000339af4	add	x8, x8, #0x2f8
0000000000339af8	adrp	x2, 871 ; 0x6a0000
0000000000339afc	add	x2, x2, #0xde8
0000000000339b00	mov	x0, x1
0000000000339b04	mov	x1, x8
0000000000339b08	mov	x3, #0x0
0000000000339b0c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000339b10	cbz	x0, 0x339b34
0000000000339b14	mov	x20, x0
0000000000339b18	mov	w0, #0x38
0000000000339b1c	bl	0x5759bc ; symbol stub for: __Znwm
0000000000339b20	mov	x19, x0
0000000000339b24	mov	x1, x20
0000000000339b28	mov	w2, #0x10a
0000000000339b2c	bl	__ZN15UndoMoveGEPBandC1EP7GEPBandi
0000000000339b30	b	0x339b38
0000000000339b34	mov	x19, #0x0
0000000000339b38	mov	x0, x19
0000000000339b3c	ldp	x29, x30, [sp, #0x10]
0000000000339b40	ldp	x20, x19, [sp], #0x20
0000000000339b44	ret
0000000000339b48	mov	x20, x0
0000000000339b4c	mov	x0, x19
0000000000339b50	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000339b54	mov	x0, x20
0000000000339b58	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGEPPlate::GetLaneFromSubIndex(int) const`

- **符号原名**：`__ZNK10CDGEPPlate19GetLaneFromSubIndexEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：31 行

```asm
000000000033a3b4	stp	x20, x19, [sp, #-0x20]!
000000000033a3b8	stp	x29, x30, [sp, #0x10]
000000000033a3bc	add	x29, sp, #0x10
000000000033a3c0	mov	x19, x0
000000000033a3c4	ldr	x8, [x0]
000000000033a3c8	ldr	x8, [x8, #0x4e0]
000000000033a3cc	blr	x8
000000000033a3d0	cmn	w0, #0x1
000000000033a3d4	b.eq	0x33a420
000000000033a3d8	ldp	x8, x9, [x19, #0xf8]
000000000033a3dc	cmp	x8, x9
000000000033a3e0	b.eq	0x33a420
000000000033a3e4	tbnz	w0, #0x1f, 0x33a420
000000000033a3e8	sub	x9, x9, x8
000000000033a3ec	lsr	x9, x9, #3
000000000033a3f0	cmp	w0, w9
000000000033a3f4	b.ge	0x33a420
000000000033a3f8	ldr	x0, [x8, w0, uxtw #3]
000000000033a3fc	cbz	x0, 0x33a420
000000000033a400	adrp	x1, 844 ; 0x686000
000000000033a404	add	x1, x1, #0xf88
000000000033a408	adrp	x2, 847 ; 0x689000
000000000033a40c	add	x2, x2, #0x498
000000000033a410	mov	x3, #0x0
000000000033a414	ldp	x29, x30, [sp, #0x10]
000000000033a418	ldp	x20, x19, [sp], #0x20
000000000033a41c	b	0x575a64 ; symbol stub for: ___dynamic_cast
000000000033a420	mov	x0, #0x0
000000000033a424	ldp	x29, x30, [sp, #0x10]
000000000033a428	ldp	x20, x19, [sp], #0x20
000000000033a42c	ret
```

### `CDGEPPlate::FinalizeRemovalFromPage()`

- **符号原名**：`__ZN10CDGEPPlate23FinalizeRemovalFromPageEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
0000000000338e80	stp	x22, x21, [sp, #-0x30]!
0000000000338e84	stp	x20, x19, [sp, #0x10]
0000000000338e88	stp	x29, x30, [sp, #0x20]
0000000000338e8c	add	x29, sp, #0x20
0000000000338e90	ldr	x21, [x0, #0x70]
0000000000338e94	ldp	x19, x8, [x21, #0x198]
0000000000338e98	cmp	x19, x8
0000000000338e9c	b.eq	0x338ebc
0000000000338ea0	ldr	x9, [x19]
0000000000338ea4	cmp	x9, x0
0000000000338ea8	b.eq	0x338ebc
0000000000338eac	add	x19, x19, #0x8
0000000000338eb0	cmp	x19, x8
0000000000338eb4	b.ne	0x338ea0
0000000000338eb8	mov	x19, x8
0000000000338ebc	cmp	x19, x8
0000000000338ec0	b.eq	0x338ee4
0000000000338ec4	add	x1, x19, #0x8
0000000000338ec8	subs	x20, x8, x1
0000000000338ecc	b.eq	0x338edc
0000000000338ed0	mov	x0, x19
0000000000338ed4	mov	x2, x20
0000000000338ed8	bl	0x575e9c ; symbol stub for: _memmove
0000000000338edc	add	x8, x19, x20
0000000000338ee0	str	x8, [x21, #0x1a0]
0000000000338ee4	ldp	x29, x30, [sp, #0x20]
0000000000338ee8	ldp	x20, x19, [sp, #0x10]
0000000000338eec	ldp	x22, x21, [sp], #0x30
0000000000338ef0	ret
```

### `CDGEPPlate::DrawLassoOverlay(CwPortBase&) const`

- **符号原名**：`__ZNK10CDGEPPlate16DrawLassoOverlayER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
000000000033a25c	stp	x20, x19, [sp, #-0x20]!
000000000033a260	stp	x29, x30, [sp, #0x10]
000000000033a264	add	x29, sp, #0x10
000000000033a268	mov	x19, x1
000000000033a26c	mov	x20, x0
000000000033a270	ldr	x8, [x0, #0x18]
000000000033a274	cbz	x8, 0x33a280
000000000033a278	ldrb	w8, [x20, #0x20]
000000000033a27c	cbz	w8, 0x33a288
000000000033a280	mov	w1, #-0x1
000000000033a284	b	0x33a290
000000000033a288	ldr	x8, [x20, #0x8]
000000000033a28c	ldr	w1, [x8, #0x1c]
000000000033a290	ldr	x8, [x20]
000000000033a294	ldr	x8, [x8, #0x598]
000000000033a298	mov	x0, x20
000000000033a29c	blr	x8
000000000033a2a0	cbz	x0, 0x33a2bc
000000000033a2a4	ldr	x8, [x0]
000000000033a2a8	ldr	x2, [x8, #0x250]
000000000033a2ac	mov	x1, x19
000000000033a2b0	ldp	x29, x30, [sp, #0x10]
000000000033a2b4	ldp	x20, x19, [sp], #0x20
000000000033a2b8	br	x2
000000000033a2bc	mov	x0, x20
000000000033a2c0	mov	x1, x19
000000000033a2c4	ldp	x29, x30, [sp, #0x10]
000000000033a2c8	ldp	x20, x19, [sp], #0x20
000000000033a2cc	b	__ZNK11CDPlateBase16DrawLassoOverlayER10CwPortBase
```

### `CDGEPPlate::TopMarginRight() const`

- **符号原名**：`__ZNK10CDGEPPlate14TopMarginRightEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
0000000000338bf4	add	x9, x0, #0x128
0000000000338bf8	ldr	q0, [x9, #0x30]
0000000000338bfc	ldr	q1, [x0, #0x110]
0000000000338c00	fsub.2d	v0, v0, v1
0000000000338c04	ldr	d1, [x0, #0x168]
0000000000338c08	ldr	d2, [x0, #0x120]
0000000000338c0c	fsub	d1, d1, d2
0000000000338c10	fmul.2d	v2, v0, v0
0000000000338c14	mov	d2, v2[1]
0000000000338c18	fmla.d	d2, d0, v0[0]
0000000000338c1c	fmadd	d2, d1, d1, d2
0000000000338c20	fsqrt	d2, d2
0000000000338c24	adrp	x10, 592 ; 0x588000
0000000000338c28	ldr	d3, [x10, #0x3a0]
0000000000338c2c	fcmp	d2, d3
0000000000338c30	b.le	0x338c48
0000000000338c34	adrp	x10, 592 ; 0x588000
0000000000338c38	ldr	d3, [x10, #0xd28]
0000000000338c3c	fdiv	d2, d3, d2
0000000000338c40	fmul.2d	v0, v0, v2[0]
0000000000338c44	fmul	d1, d1, d2
0000000000338c48	ldr	d2, [x0, #0x138]
0000000000338c4c	fadd	d1, d1, d2
0000000000338c50	ldr	q2, [x9]
0000000000338c54	fadd.2d	v0, v0, v2
0000000000338c58	str	q0, [x8]
0000000000338c5c	str	d1, [x8, #0x10]
0000000000338c60	ret
```

### `CDGEPPlate::InsertLane(PlateLane*, int)`

- **符号原名**：`__ZN10CDGEPPlate10InsertLaneEP9PlateLanei`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
00000000003397b8	stp	x20, x19, [sp, #-0x20]!
00000000003397bc	stp	x29, x30, [sp, #0x10]
00000000003397c0	add	x29, sp, #0x10
00000000003397c4	mov	x20, x1
00000000003397c8	mov	x19, x0
00000000003397cc	bl	__ZN11CDPlateBase10InsertLaneEP9PlateLanei
00000000003397d0	mov	x0, x19
00000000003397d4	bl	__ZNK10CDGEPPlate17GetShowLaneLabelsEv
00000000003397d8	cbz	x20, 0x339818
00000000003397dc	cbz	w0, 0x339818
00000000003397e0	adrp	x1, 845 ; 0x686000
00000000003397e4	add	x1, x1, #0xf88
00000000003397e8	adrp	x2, 848 ; 0x689000
00000000003397ec	add	x2, x2, #0x498
00000000003397f0	mov	x0, x20
00000000003397f4	mov	x3, #0x0
00000000003397f8	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003397fc	cbz	x0, 0x339818
0000000000339800	mov	x20, x0
0000000000339804	mov	w1, #0x1
0000000000339808	bl	__ZN7GEPLane12SetShowLabelEb
000000000033980c	ldr	x8, [x20, #0x38]
0000000000339810	ldr	w9, [x19, #0x1bc]
0000000000339814	strh	w9, [x8, #0x198]
0000000000339818	mov	x0, x19
000000000033981c	ldp	x29, x30, [sp, #0x10]
0000000000339820	ldp	x20, x19, [sp], #0x20
0000000000339824	b	__ZN10CDGEPPlate16UpdateAutoLabelsEv
```

### `CDGEPPlate::SetRange(double, double)`

- **符号原名**：`__ZN10CDGEPPlate8SetRangeEdd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
00000000003389b4	stp	d9, d8, [sp, #-0x30]!
00000000003389b8	stp	x20, x19, [sp, #0x10]
00000000003389bc	stp	x29, x30, [sp, #0x20]
00000000003389c0	add	x29, sp, #0x20
00000000003389c4	fmov	d8, d1
00000000003389c8	fmov	d9, d0
00000000003389cc	mov	x19, x0
00000000003389d0	ldr	x8, [x0]
00000000003389d4	ldr	x8, [x8, #0x1c0]
00000000003389d8	blr	x8
00000000003389dc	stp	d9, d8, [x19, #0x1c0]
00000000003389e0	mov	x0, x19
00000000003389e4	bl	__ZN10CDGEPPlate15RepositionBandsEv
00000000003389e8	mov	x0, x19
00000000003389ec	fmov	d0, d9
00000000003389f0	fmov	d1, d8
00000000003389f4	bl	__ZN10CDGEPPlate12UpdateScalesEdd
00000000003389f8	ldr	x0, [x19, #0xf0]
00000000003389fc	cbz	x0, 0x338a04
0000000000338a00	bl	__ZN11SXPlateView12GenerateMapsEv
0000000000338a04	ldr	x8, [x19]
0000000000338a08	ldr	x1, [x8, #0x1c0]
0000000000338a0c	mov	x0, x19
0000000000338a10	ldp	x29, x30, [sp, #0x20]
0000000000338a14	ldp	x20, x19, [sp, #0x10]
0000000000338a18	ldp	d9, d8, [sp], #0x30
0000000000338a1c	br	x1
```

