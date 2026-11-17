# 类反汇编规范：`CDBioShapeBase`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：28

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDBioShapeBase::CDBioShapeBase(Page const*, CDXBioShapeType)` | 38 | Complex |
| `CDBioShapeBase::~CDBioShapeBase()` | 27 | Medium |
| `CDBioShapeBase::~CDBioShapeBase()` | 1 | Trivial/Inline |
| `CDBioShapeBase::~CDBioShapeBase()` | 1 | Trivial/Inline |
| `CDBioShapeBase::DrawGraphic(CwPortBase&) const` | 6 | Medium |
| `CDBioShapeBase::DrawSpline(CDSpline*, CwPortBase&) const` | 5 | Medium |
| `CDBioShapeBase::Near(cs::PointTemplate3D<double> const&) const` | 31 | Medium |
| `CDBioShapeBase::IsInPolygon(CwPoly const&) const` | 25 | Medium |
| `CDBioShapeBase::GetSubObjectHit(cs::PointTemplate3D<double> const&) const` | 61 | Complex |
| `CDBioShapeBase::GetAdjustmentPoints(bool, bool, std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>>&) const` | 35 | Complex |
| `CDBioShapeBase::AddShape(ShapeDescr const&, cs::MatrixTemplate2D<double> const&, bool) const` | 179 | Complex |
| `CDBioShapeBase::ClearSplines() const` | 27 | Medium |
| `CDBioShapeBase::TransformControls(cs::MatrixTemplate2D<double> const&) const` | 14 | Medium |
| `CDBioShapeBase::UpdateCursor(short&, ToolID, short, cs::PointTemplate3D<double> const&, bool, bool) const` | 76 | Complex |
| `CDBioShapeBase::IsHitByTool(ToolID, short, cs::PointTemplate3D<double> const&, bool, bool) const` | 14 | Medium |
| `CDBioShapeBase::Validate() const` | 54 | Complex |
| `CDBioShapeBase::Flip(FlipType, cs::PointTemplate3D<double> const&, bool)` | 54 | Complex |
| `CDBioShapeBase::TransformShapesToSplines(std::__1::vector<ShapeDescr, std::__1::allocator<ShapeDescr>> const&, bool) const` | 250 | Complex |
| `CDBioShapeBase::SetParams(std::__1::vector<CDPParam, std::__1::allocator<CDPParam>> const&)` | 18 | Medium |
| `CDBioShapeBase::ControlPointChanged(int, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&)` | 59 | Complex |
| `CDBioShapeBase::WillTrack(cs::PointTemplate3D<double> const&, unsigned int, bool, bool, bool, bool) const` | 43 | Complex |
| `CDBioShapeBase::WriteCDX(CdSelection const&, int&) const` | 498 | Complex |
| `CDBioShapeBase::CanFlip() const` | 2 | Trivial/Inline |
| `CDBioShapeBase::GetSubtype() const` | 2 | Trivial/Inline |
| `CDBioShapeBase::IsBioDraw() const` | 2 | Trivial/Inline |
| `CDBioShapeBase::UseMinorAxis() const` | 2 | Trivial/Inline |
| `CDBioShapeBase::CanDistort() const` | 2 | Trivial/Inline |
| `CDBioShapeBase::SwapCoordinatesWhenCreated() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDBioShapeBase::WriteCDX(CdSelection const&, int&) const`

- **符号原名**：`__ZNK14CDBioShapeBase8WriteCDXERK11CdSelectionRi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：498 行

```asm
00000000001d506c	sub	sp, sp, #0xc0
00000000001d5070	stp	d9, d8, [sp, #0x70]
00000000001d5074	stp	x24, x23, [sp, #0x80]
00000000001d5078	stp	x22, x21, [sp, #0x90]
00000000001d507c	stp	x20, x19, [sp, #0xa0]
00000000001d5080	stp	x29, x30, [sp, #0xb0]
00000000001d5084	add	x29, sp, #0xb0
00000000001d5088	cbz	x0, 0x1d52c8
00000000001d508c	mov	x20, x2
00000000001d5090	mov	x22, x1
00000000001d5094	mov	x21, x0
00000000001d5098	mov	w0, #0x198
00000000001d509c	bl	0x5759bc ; symbol stub for: __Znwm
00000000001d50a0	mov	x19, x0
00000000001d50a4	ldr	w1, [x21, #0x2c]
00000000001d50a8	bl	0x573694 ; symbol stub for: __ZN11CDXBioShapeC1Ei
00000000001d50ac	ldr	w8, [x21, #0x28]
00000000001d50b0	tbnz	w8, #0x1f, 0x1d50c4
00000000001d50b4	ldr	w9, [x19, #0xf0]
00000000001d50b8	orr	w9, w9, #0x8
00000000001d50bc	str	w9, [x19, #0xf0]
00000000001d50c0	strh	w8, [x19, #0x58]
00000000001d50c4	ldr	x8, [x21]
00000000001d50c8	ldr	x9, [x8, #0x1f8]
00000000001d50cc	add	x8, sp, #0x20
00000000001d50d0	mov	x0, x21
00000000001d50d4	blr	x9
00000000001d50d8	ldr	d8, [sp, #0x20]
00000000001d50dc	ldr	x8, [x21]
00000000001d50e0	ldr	x9, [x8, #0x1f8]
00000000001d50e4	add	x8, sp, #0x58
00000000001d50e8	mov	x0, x21
00000000001d50ec	blr	x9
00000000001d50f0	ldr	d9, [sp, #0x60]
00000000001d50f4	ldr	x8, [x21]
00000000001d50f8	ldr	x9, [x8, #0x1f8]
00000000001d50fc	add	x8, sp, #0x40
00000000001d5100	mov	x0, x21
00000000001d5104	blr	x9
00000000001d5108	mov	x8, #0x40f0000000000000
00000000001d510c	fmov	d0, x8
00000000001d5110	fmul	d0, d8, d0
00000000001d5114	fmov	d1, #20.00000000
00000000001d5118	fdiv	d0, d0, d1
00000000001d511c	fcvtzs	w8, d0
00000000001d5120	mov	x9, #0x40f0000000000000
00000000001d5124	fmov	d0, x9
00000000001d5128	fmul	d1, d9, d0
00000000001d512c	fmov	d8, #20.00000000
00000000001d5130	fdiv	d1, d1, d8
00000000001d5134	fcvtzs	w9, d1
00000000001d5138	ldr	d1, [sp, #0x50]
00000000001d513c	fmul	d0, d1, d0
00000000001d5140	fdiv	d0, d0, d8
00000000001d5144	fcvtzs	w10, d0
00000000001d5148	bfi	x8, x9, #32, #32
00000000001d514c	ldr	w9, [x19, #0xf0]
00000000001d5150	orr	w9, w9, #0x2
00000000001d5154	str	w9, [x19, #0xf0]
00000000001d5158	stur	x8, [x19, #0x3c]
00000000001d515c	str	w10, [x19, #0x44]
00000000001d5160	ldr	x8, [x21]
00000000001d5164	ldr	x9, [x8, #0x458]
00000000001d5168	add	x8, sp, #0x20
00000000001d516c	mov	x0, x21
00000000001d5170	blr	x9
00000000001d5174	ldr	d9, [sp, #0x20]
00000000001d5178	ldr	x8, [x21]
00000000001d517c	ldr	x9, [x8, #0x458]
00000000001d5180	add	x8, sp, #0x58
00000000001d5184	mov	x0, x21
00000000001d5188	blr	x9
00000000001d518c	ldr	d0, [sp, #0x60]
00000000001d5190	str	q0, [sp, #0x10]
00000000001d5194	ldr	x8, [x21]
00000000001d5198	ldr	x9, [x8, #0x458]
00000000001d519c	add	x23, sp, #0x40
00000000001d51a0	add	x8, sp, #0x40
00000000001d51a4	mov	x0, x21
00000000001d51a8	blr	x9
00000000001d51ac	mov	x8, #0x40f0000000000000
00000000001d51b0	fmov	d0, x8
00000000001d51b4	fmul	d0, d9, d0
00000000001d51b8	fdiv	d0, d0, d8
00000000001d51bc	fcvtzs	w8, d0
00000000001d51c0	add	x9, x23, #0x10
00000000001d51c4	ldr	q1, [sp, #0x10]
00000000001d51c8	ld1.d	{ v1 }[1], [x9]
00000000001d51cc	mov	x9, #0x40f0000000000000
00000000001d51d0	dup.2d	v0, x9
00000000001d51d4	str	w8, [x19, #0x13c]
00000000001d51d8	fmul.2d	v0, v1, v0
00000000001d51dc	fmov.2d	v1, #20.00000000
00000000001d51e0	str	q1, [sp, #0x10]
00000000001d51e4	fdiv.2d	v0, v0, v1
00000000001d51e8	fcvtzs.2d	v0, v0
00000000001d51ec	xtn.2s	v0, v0
00000000001d51f0	str	d0, [x19, #0x140]
00000000001d51f4	ldr	w8, [x19, #0x194]
00000000001d51f8	orr	w8, w8, #0x1
00000000001d51fc	str	w8, [x19, #0x194]
00000000001d5200	ldr	x8, [x21]
00000000001d5204	ldr	x9, [x8, #0x460]
00000000001d5208	add	x8, sp, #0x20
00000000001d520c	mov	x0, x21
00000000001d5210	blr	x9
00000000001d5214	ldr	d8, [sp, #0x20]
00000000001d5218	ldr	x8, [x21]
00000000001d521c	ldr	x9, [x8, #0x460]
00000000001d5220	add	x8, sp, #0x58
00000000001d5224	mov	x0, x21
00000000001d5228	blr	x9
00000000001d522c	ldr	d0, [sp, #0x60]
00000000001d5230	str	q0, [sp]
00000000001d5234	ldr	x8, [x21]
00000000001d5238	ldr	x9, [x8, #0x460]
00000000001d523c	add	x23, sp, #0x40
00000000001d5240	add	x8, sp, #0x40
00000000001d5244	mov	x0, x21
00000000001d5248	blr	x9
00000000001d524c	mov	x8, #0x40f0000000000000
00000000001d5250	fmov	d0, x8
00000000001d5254	fmul	d0, d8, d0
00000000001d5258	fmov	d1, #20.00000000
00000000001d525c	fdiv	d0, d0, d1
00000000001d5260	fcvtzs	w8, d0
00000000001d5264	add	x9, x23, #0x10
00000000001d5268	add	x10, x19, #0x148
00000000001d526c	str	w8, [x19, #0x148]
00000000001d5270	ldr	q1, [sp]
00000000001d5274	ld1.d	{ v1 }[1], [x9]
00000000001d5278	mov	x8, #0x40f0000000000000
00000000001d527c	dup.2d	v0, x8
00000000001d5280	fmul.2d	v0, v1, v0
00000000001d5284	ldr	q1, [sp, #0x10]
00000000001d5288	fdiv.2d	v0, v0, v1
00000000001d528c	fcvtzs.2d	v0, v0
00000000001d5290	xtn.2s	v0, v0
00000000001d5294	stur	d0, [x10, #0x4]
00000000001d5298	ldr	w8, [x19, #0x194]
00000000001d529c	orr	w8, w8, #0x2
00000000001d52a0	str	w8, [x19, #0x194]
00000000001d52a4	ldr	w8, [x21, #0x1a4]
00000000001d52a8	str	w8, [x19, #0x138]
00000000001d52ac	ldr	x8, [x21]
00000000001d52b0	ldr	x8, [x8, #0x510]
00000000001d52b4	mov	x0, x21
00000000001d52b8	blr	x8
00000000001d52bc	tbz	w0, #0x0, 0x1d52d0
00000000001d52c0	mov	w8, #0x4
00000000001d52c4	b	0x1d52ec
00000000001d52c8	mov	x19, #0x0
00000000001d52cc	b	0x1d5668
00000000001d52d0	ldr	x8, [x21]
00000000001d52d4	ldr	x8, [x8, #0x508]
00000000001d52d8	mov	x0, x21
00000000001d52dc	blr	x8
00000000001d52e0	cmp	w0, #0x0
00000000001d52e4	mov	w8, #0x1
00000000001d52e8	cinc	w8, w8, ne
00000000001d52ec	str	w8, [x19, #0xec]
00000000001d52f0	ldr	x8, [x21]
00000000001d52f4	ldr	x8, [x8, #0x528]
00000000001d52f8	mov	x0, x21
00000000001d52fc	blr	x8
00000000001d5300	fmov	d1, #10.00000000
00000000001d5304	fmul	d0, d0, d1
00000000001d5308	fcvtzs	w8, d0
00000000001d530c	strh	w8, [x19, #0x154]
00000000001d5310	ldr	w8, [x19, #0x194]
00000000001d5314	orr	w8, w8, #0x800000
00000000001d5318	str	w8, [x19, #0x194]
00000000001d531c	str	wzr, [x19, #0xe8]
00000000001d5320	ldr	x8, [x21]
00000000001d5324	ldr	x8, [x8, #0x500]
00000000001d5328	mov	x0, x21
00000000001d532c	blr	x8
00000000001d5330	cbz	w0, 0x1d5344
00000000001d5334	ldr	w8, [x19, #0xe8]
00000000001d5338	and	w8, w8, #0xfffe
00000000001d533c	orr	w8, w8, #0x1
00000000001d5340	str	w8, [x19, #0xe8]
00000000001d5344	ldr	x8, [x21]
00000000001d5348	ldr	x8, [x8, #0x4f8]
00000000001d534c	mov	x0, x21
00000000001d5350	blr	x8
00000000001d5354	cbz	w0, 0x1d5368
00000000001d5358	ldr	w8, [x19, #0xe8]
00000000001d535c	and	w8, w8, #0xffff
00000000001d5360	orr	w8, w8, #0x2
00000000001d5364	str	w8, [x19, #0xe8]
00000000001d5368	ldr	w8, [x21, #0x1a4]
00000000001d536c	sub	w8, w8, #0x1
00000000001d5370	cmp	w8, #0xf
00000000001d5374	b.hi	0x1d55f0
00000000001d5378	adrp	x9, 955 ; 0x590000
00000000001d537c	add	x9, x9, #0xee
00000000001d5380	adr	x10, #16
00000000001d5384	ldrb	w11, [x9, x8]
00000000001d5388	add	x10, x10, x11, lsl #2
00000000001d538c	br	x10
00000000001d5390	ldr	w8, [x19, #0x194]
00000000001d5394	orr	w8, w8, #0x200
00000000001d5398	str	w8, [x19, #0x194]
00000000001d539c	ldr	x8, [x21, #0x1c0]
00000000001d53a0	ldr	d0, [x8, #0x8]
00000000001d53a4	mov	x8, #0x40f0000000000000
00000000001d53a8	fmov	d1, x8
00000000001d53ac	fmul	d0, d0, d1
00000000001d53b0	fmov	d1, #20.00000000
00000000001d53b4	fdiv	d0, d0, d1
00000000001d53b8	fcvtzs	w8, d0
00000000001d53bc	str	w8, [x19, #0x164]
00000000001d53c0	b	0x1d55f0
00000000001d53c4	ldr	w8, [x19, #0x194]
00000000001d53c8	orr	w8, w8, #0x4
00000000001d53cc	str	w8, [x19, #0x194]
00000000001d53d0	ldr	x8, [x21, #0x1c0]
00000000001d53d4	ldr	d0, [x8, #0x8]
00000000001d53d8	mov	x8, #0x40f0000000000000
00000000001d53dc	fmov	d1, x8
00000000001d53e0	fmul	d0, d0, d1
00000000001d53e4	fmov	d1, #20.00000000
00000000001d53e8	fdiv	d0, d0, d1
00000000001d53ec	fcvtzs	w8, d0
00000000001d53f0	str	w8, [x19, #0x158]
00000000001d53f4	b	0x1d55f0
00000000001d53f8	ldr	w8, [x19, #0x194]
00000000001d53fc	orr	w8, w8, #0x8
00000000001d5400	str	w8, [x19, #0x194]
00000000001d5404	ldr	x8, [x21, #0x1c0]
00000000001d5408	ldr	d0, [x8, #0x28]
00000000001d540c	mov	x8, #0x40f0000000000000
00000000001d5410	fmov	d1, x8
00000000001d5414	fmul	d0, d0, d1
00000000001d5418	fmov	d1, #20.00000000
00000000001d541c	fdiv	d0, d0, d1
00000000001d5420	fcvtzs	w8, d0
00000000001d5424	str	w8, [x19, #0x15c]
00000000001d5428	b	0x1d55f0
00000000001d542c	ldr	w8, [x19, #0x194]
00000000001d5430	orr	w8, w8, #0x40
00000000001d5434	str	w8, [x19, #0x194]
00000000001d5438	ldr	x8, [x21, #0x1c0]
00000000001d543c	ldr	d0, [x8, #0x8]
00000000001d5440	mov	x8, #0x40f0000000000000
00000000001d5444	fmov	d1, x8
00000000001d5448	fmul	d0, d0, d1
00000000001d544c	fmov	d1, #20.00000000
00000000001d5450	fdiv	d0, d0, d1
; ... (truncated 248 instructions)
```

### `CDBioShapeBase::TransformShapesToSplines(std::__1::vector<ShapeDescr, std::__1::allocator<ShapeDescr>> const&, bool) const`

- **符号原名**：`__ZNK14CDBioShapeBase24TransformShapesToSplinesERKNSt3__16vectorI10ShapeDescrNS0_9allocatorIS2_EEEEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：250 行

```asm
00000000001cbda0	sub	sp, sp, #0x180
00000000001cbda4	stp	d15, d14, [sp, #0x100]
00000000001cbda8	stp	d13, d12, [sp, #0x110]
00000000001cbdac	stp	d11, d10, [sp, #0x120]
00000000001cbdb0	stp	d9, d8, [sp, #0x130]
00000000001cbdb4	stp	x28, x27, [sp, #0x140]
00000000001cbdb8	stp	x22, x21, [sp, #0x150]
00000000001cbdbc	stp	x20, x19, [sp, #0x160]
00000000001cbdc0	stp	x29, x30, [sp, #0x170]
00000000001cbdc4	add	x29, sp, #0x170
00000000001cbdc8	mov	x20, x2
00000000001cbdcc	mov	x21, x1
00000000001cbdd0	mov	x19, x0
00000000001cbdd4	mov	x8, #0x4034000000000000
00000000001cbdd8	stp	x8, xzr, [sp, #0xb0]
00000000001cbddc	stp	xzr, x8, [sp, #0xc0]
00000000001cbde0	stp	xzr, xzr, [sp, #0xd0]
00000000001cbde4	bl	__ZNK14CDBioShapeBase12ClearSplinesEv
00000000001cbde8	ldr	x22, [x21]
00000000001cbdec	ldr	x8, [x21, #0x8]
00000000001cbdf0	cmp	x22, x8
00000000001cbdf4	b.eq	0x1cbe14
00000000001cbdf8	add	x2, sp, #0xb0
00000000001cbdfc	mov	x0, x19
00000000001cbe00	mov	x1, x22
00000000001cbe04	mov	w3, #0x0
00000000001cbe08	bl	__ZNK14CDBioShapeBase8AddShapeERK10ShapeDescrRKN2cs16MatrixTemplate2DIdEEb
00000000001cbe0c	add	x22, x22, #0x20
00000000001cbe10	b	0x1cbdec
00000000001cbe14	mov	x0, x19
00000000001cbe18	bl	__ZNK8CDObject14GetPropLineWidEv
00000000001cbe1c	fmov	d8, d0
00000000001cbe20	mov	x0, x19
00000000001cbe24	bl	__ZNK8CDObject8GetScaleEv
00000000001cbe28	ldr	d0, [x0, #0x8]
00000000001cbe2c	movi.2d	v1, #0000000000000000
00000000001cbe30	stp	q1, q1, [sp, #0x90]
00000000001cbe34	ldp	x22, x8, [x19, #0x170]
00000000001cbe38	cmp	x22, x8
00000000001cbe3c	b.eq	0x1cbec4
00000000001cbe40	fmov	d1, #0.50000000
00000000001cbe44	fmul	d1, d8, d1
00000000001cbe48	fadd	d0, d1, d0
00000000001cbe4c	dup.2d	v0, v0[0]
00000000001cbe50	str	q0, [sp]
00000000001cbe54	ldr	x0, [x22]
00000000001cbe58	ldr	x8, [x0]
00000000001cbe5c	ldr	x9, [x8, #0x1d0]
00000000001cbe60	add	x8, sp, #0x70
00000000001cbe64	blr	x9
00000000001cbe68	ldp	q0, q1, [sp, #0x70]
00000000001cbe6c	ldr	q2, [sp]
00000000001cbe70	fadd.2d	v0, v2, v0
00000000001cbe74	fsub.2d	v1, v1, v2
00000000001cbe78	stp	q0, q1, [sp, #0x70]
00000000001cbe7c	ldr	x8, [x19, #0x170]
00000000001cbe80	cmp	x22, x8
00000000001cbe84	b.eq	0x1cbea0
00000000001cbe88	sub	x8, x29, #0x90
00000000001cbe8c	add	x0, sp, #0x90
00000000001cbe90	add	x1, sp, #0x70
00000000001cbe94	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
00000000001cbe98	ldp	q0, q1, [x29, #-0x90]
00000000001cbe9c	b	0x1cbea4
00000000001cbea0	ldp	q0, q1, [sp, #0x70]
00000000001cbea4	stp	q0, q1, [sp, #0x90]
00000000001cbea8	add	x22, x22, #0x8
00000000001cbeac	ldr	x8, [x19, #0x178]
00000000001cbeb0	cmp	x22, x8
00000000001cbeb4	b.ne	0x1cbe54
00000000001cbeb8	ldp	d8, d9, [sp, #0x90]
00000000001cbebc	ldp	d10, d11, [sp, #0xa0]
00000000001cbec0	b	0x1cbed4
00000000001cbec4	movi	d10, #0000000000000000
00000000001cbec8	movi	d11, #0000000000000000
00000000001cbecc	movi	d8, #0000000000000000
00000000001cbed0	movi	d9, #0000000000000000
00000000001cbed4	ldr	x8, [x19]
00000000001cbed8	ldr	x9, [x8, #0x1f8]
00000000001cbedc	sub	x8, x29, #0x90
00000000001cbee0	mov	x0, x19
00000000001cbee4	blr	x9
00000000001cbee8	ldr	x8, [x19]
00000000001cbeec	ldr	x9, [x8, #0x460]
00000000001cbef0	add	x8, sp, #0x70
00000000001cbef4	mov	x0, x19
00000000001cbef8	blr	x9
00000000001cbefc	ldr	x8, [x19]
00000000001cbf00	ldr	x9, [x8, #0x458]
00000000001cbf04	add	x8, sp, #0x58
00000000001cbf08	mov	x0, x19
00000000001cbf0c	blr	x9
00000000001cbf10	ldp	d0, d1, [sp, #0x58]
00000000001cbf14	ldp	d2, d3, [x29, #-0x90]
00000000001cbf18	fsub	d0, d0, d2
00000000001cbf1c	fsub	d1, d1, d3
00000000001cbf20	fmul	d1, d1, d1
00000000001cbf24	fmadd	d0, d0, d0, d1
00000000001cbf28	ldp	d1, d4, [sp, #0x70]
00000000001cbf2c	fsub	d1, d1, d2
00000000001cbf30	fsqrt	d0, d0
00000000001cbf34	fadd	d12, d0, d0
00000000001cbf38	fsub	d0, d4, d3
00000000001cbf3c	fmul	d0, d0, d0
00000000001cbf40	fmadd	d0, d1, d1, d0
00000000001cbf44	fsqrt	d0, d0
00000000001cbf48	fadd	d13, d0, d0
00000000001cbf4c	ldr	x8, [x19]
00000000001cbf50	ldr	x8, [x8, #0x5a8]
00000000001cbf54	mov	x0, x19
00000000001cbf58	blr	x8
00000000001cbf5c	tbz	w0, #0x0, 0x1cc01c
00000000001cbf60	fsub	d0, d10, d8
00000000001cbf64	fsub	d1, d11, d9
00000000001cbf68	fneg	d2, d9
00000000001cbf6c	fmov	d3, #0.50000000
00000000001cbf70	fmul	d4, d1, d3
00000000001cbf74	fsub	d2, d2, d4
00000000001cbf78	fneg	d4, d8
00000000001cbf7c	fmul	d3, d0, d3
00000000001cbf80	fsub	d3, d4, d3
00000000001cbf84	movi	d4, #0000000000000000
00000000001cbf88	fadd	d2, d2, d4
00000000001cbf8c	fadd	d3, d3, d4
00000000001cbf90	fdiv	d1, d12, d1
00000000001cbf94	fdiv	d0, d13, d0
00000000001cbf98	fmov	d5, #20.00000000
00000000001cbf9c	fmul	d9, d1, d5
00000000001cbfa0	fmul	d10, d0, d4
00000000001cbfa4	fmul	d11, d1, d4
00000000001cbfa8	fmul	d12, d0, d5
00000000001cbfac	fmul	d1, d1, d2
00000000001cbfb0	str	d1, [sp]
00000000001cbfb4	fmul	d14, d0, d3
00000000001cbfb8	ldp	d1, d0, [sp, #0x58]
00000000001cbfbc	ldp	d13, d15, [x29, #-0x90]
00000000001cbfc0	fsub	d0, d0, d15
00000000001cbfc4	fsub	d1, d1, d13
00000000001cbfc8	bl	0x575b54 ; symbol stub for: _atan2
00000000001cbfcc	bl	0x575aac ; symbol stub for: ___sincos_stret
00000000001cbfd0	fneg	d2, d0
00000000001cbfd4	fmul	d3, d10, d2
00000000001cbfd8	fmadd	d8, d1, d9, d3
00000000001cbfdc	fmul	d3, d9, d0
00000000001cbfe0	fmadd	d9, d1, d10, d3
00000000001cbfe4	stp	d8, d9, [sp, #0xb0]
00000000001cbfe8	fmul	d3, d12, d2
00000000001cbfec	fmadd	d10, d1, d11, d3
00000000001cbff0	fmul	d3, d11, d0
00000000001cbff4	fmadd	d11, d1, d12, d3
00000000001cbff8	stp	d10, d11, [sp, #0xc0]
00000000001cbffc	fmul	d2, d14, d2
00000000001cc000	ldr	d3, [sp]
00000000001cc004	fmadd	d2, d1, d3, d2
00000000001cc008	fmul	d0, d3, d0
00000000001cc00c	fmadd	d0, d1, d14, d0
00000000001cc010	fadd	d12, d13, d2
00000000001cc014	fadd	d13, d15, d0
00000000001cc018	b	0x1cc0f0
00000000001cc01c	fmul	d0, d13, d13
00000000001cc020	fmadd	d0, d12, d12, d0
00000000001cc024	fsqrt	d0, d0
00000000001cc028	adrp	x8, 958 ; 0x58a000
00000000001cc02c	ldr	d1, [x8, #0xda0]
00000000001cc030	fdiv	d0, d0, d1
00000000001cc034	fmov	d1, #20.00000000
00000000001cc038	fmul	d11, d0, d1
00000000001cc03c	movi	d1, #0000000000000000
00000000001cc040	fmul	d12, d0, d1
00000000001cc044	ldp	d1, d0, [sp, #0x58]
00000000001cc048	ldp	d3, d2, [sp, #0x70]
00000000001cc04c	fsub	d0, d0, d2
00000000001cc050	fsub	d1, d1, d3
00000000001cc054	bl	0x575b54 ; symbol stub for: _atan2
00000000001cc058	bl	0x575aac ; symbol stub for: ___sincos_stret
00000000001cc05c	fneg	d2, d0
00000000001cc060	fmul	d3, d12, d2
00000000001cc064	fmadd	d8, d1, d11, d3
00000000001cc068	fmul	d4, d11, d0
00000000001cc06c	fmadd	d9, d1, d12, d4
00000000001cc070	stp	d8, d9, [sp, #0xb0]
00000000001cc074	fmul	d2, d11, d2
00000000001cc078	fmadd	d10, d1, d12, d2
00000000001cc07c	fmul	d0, d12, d0
00000000001cc080	fmadd	d11, d1, d11, d0
00000000001cc084	stp	d10, d11, [sp, #0xc0]
00000000001cc088	fmadd	d13, d1, d12, d3
00000000001cc08c	fmadd	d14, d1, d12, d0
00000000001cc090	ldr	x8, [x19]
00000000001cc094	ldr	x9, [x8, #0x1f8]
00000000001cc098	add	x8, sp, #0x40
00000000001cc09c	mov	x0, x19
00000000001cc0a0	blr	x9
00000000001cc0a4	ldr	x8, [x19]
00000000001cc0a8	ldr	x9, [x8, #0x448]
00000000001cc0ac	add	x8, sp, #0x28
00000000001cc0b0	mov	x0, x19
00000000001cc0b4	blr	x9
00000000001cc0b8	ldp	d0, d1, [sp, #0x40]
00000000001cc0bc	ldp	d2, d3, [sp, #0x28]
00000000001cc0c0	fsub	d12, d0, d2
00000000001cc0c4	fsub	d15, d1, d3
00000000001cc0c8	ldr	x8, [x19]
00000000001cc0cc	ldr	x9, [x8, #0x450]
00000000001cc0d0	add	x8, sp, #0x10
00000000001cc0d4	mov	x0, x19
00000000001cc0d8	blr	x9
00000000001cc0dc	ldp	d0, d1, [sp, #0x10]
00000000001cc0e0	fadd	d0, d12, d0
00000000001cc0e4	fadd	d1, d15, d1
00000000001cc0e8	fadd	d12, d13, d0
00000000001cc0ec	fadd	d13, d14, d1
00000000001cc0f0	stp	d12, d13, [sp, #0xd0]
00000000001cc0f4	mov	x0, x19
00000000001cc0f8	bl	__ZNK14CDBioShapeBase12ClearSplinesEv
00000000001cc0fc	ldr	x22, [x21]
00000000001cc100	ldr	x8, [x21, #0x8]
00000000001cc104	cmp	x22, x8
00000000001cc108	b.eq	0x1cc128
00000000001cc10c	add	x2, sp, #0xb0
00000000001cc110	mov	x0, x19
00000000001cc114	mov	x1, x22
00000000001cc118	mov	x3, x20
00000000001cc11c	bl	__ZNK14CDBioShapeBase8AddShapeERK10ShapeDescrRKN2cs16MatrixTemplate2DIdEEb
00000000001cc120	add	x22, x22, #0x20
00000000001cc124	b	0x1cc100
00000000001cc128	ldp	x8, x9, [x19, #0x1a8]
00000000001cc12c	cmp	x8, x9
00000000001cc130	b.eq	0x1cc160
00000000001cc134	ldp	d0, d1, [x8, #0x10]
00000000001cc138	fneg	d1, d1
00000000001cc13c	fmul	d2, d10, d1
00000000001cc140	fmadd	d2, d8, d0, d2
00000000001cc144	fadd	d2, d12, d2
00000000001cc148	fmul	d1, d11, d1
00000000001cc14c	fmadd	d0, d9, d0, d1
00000000001cc150	fadd	d0, d13, d0
00000000001cc154	stp	d2, d0, [x8, #0x10]
00000000001cc158	add	x8, x8, #0x30
00000000001cc15c	b	0x1cc12c
00000000001cc160	ldp	x29, x30, [sp, #0x170]
00000000001cc164	ldp	x20, x19, [sp, #0x160]
00000000001cc168	ldp	x22, x21, [sp, #0x150]
00000000001cc16c	ldp	x28, x27, [sp, #0x140]
00000000001cc170	ldp	d9, d8, [sp, #0x130]
00000000001cc174	ldp	d11, d10, [sp, #0x120]
00000000001cc178	ldp	d13, d12, [sp, #0x110]
00000000001cc17c	ldp	d15, d14, [sp, #0x100]
00000000001cc180	add	sp, sp, #0x180
00000000001cc184	ret
```

### `CDBioShapeBase::AddShape(ShapeDescr const&, cs::MatrixTemplate2D<double> const&, bool) const`

- **符号原名**：`__ZNK14CDBioShapeBase8AddShapeERK10ShapeDescrRKN2cs16MatrixTemplate2DIdEEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：179 行

```asm
00000000001ca8c8	sub	sp, sp, #0x80
00000000001ca8cc	stp	x24, x23, [sp, #0x40]
00000000001ca8d0	stp	x22, x21, [sp, #0x50]
00000000001ca8d4	stp	x20, x19, [sp, #0x60]
00000000001ca8d8	stp	x29, x30, [sp, #0x70]
00000000001ca8dc	add	x29, sp, #0x70
00000000001ca8e0	mov	x23, x3
00000000001ca8e4	mov	x20, x2
00000000001ca8e8	mov	x21, x1
00000000001ca8ec	mov	x22, x0
00000000001ca8f0	mov	w0, #0x1c0
00000000001ca8f4	bl	0x5759bc ; symbol stub for: __Znwm
00000000001ca8f8	mov	x19, x0
00000000001ca8fc	ldr	x1, [x22, #0x70]
00000000001ca900	bl	__ZN8CDSplineC1EPK4Page
00000000001ca904	strb	w23, [x19, #0x1a0]
00000000001ca908	ldp	x8, x9, [x22, #0x178]
00000000001ca90c	cmp	x8, x9
00000000001ca910	b.eq	0x1ca920
00000000001ca914	str	x19, [x8], #0x8
00000000001ca918	str	x8, [x22, #0x178]
00000000001ca91c	b	0x1ca9ac
00000000001ca920	add	x23, x22, #0x170
00000000001ca924	ldr	x9, [x23]
00000000001ca928	sub	x8, x8, x9
00000000001ca92c	asr	x24, x8, #3
00000000001ca930	add	x9, x24, #0x1
00000000001ca934	lsr	x10, x9, #61
00000000001ca938	cbnz	x10, 0x1cab4c
00000000001ca93c	asr	x10, x8, #2
00000000001ca940	cmp	x10, x9
00000000001ca944	csel	x9, x10, x9, hi
00000000001ca948	mov	x10, #0x7ffffffffffffff8
00000000001ca94c	mov	x11, #0x1fffffffffffffff
00000000001ca950	cmp	x8, x10
00000000001ca954	csel	x1, x9, x11, lo
00000000001ca958	cbz	x1, 0x1ca968
00000000001ca95c	add	x0, x22, #0x180
00000000001ca960	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP8CDSplineEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000001ca964	b	0x1ca96c
00000000001ca968	mov	x0, #0x0
00000000001ca96c	add	x9, x0, x24, lsl #3
00000000001ca970	add	x8, x0, x1, lsl #3
00000000001ca974	mov	x10, x9
00000000001ca978	str	x19, [x10], #0x8
00000000001ca97c	ldp	x11, x0, [x22, #0x170]
00000000001ca980	cmp	x0, x11
00000000001ca984	b.eq	0x1ca99c
00000000001ca988	ldr	x12, [x0, #-0x8]!
00000000001ca98c	str	x12, [x9, #-0x8]!
00000000001ca990	cmp	x0, x11
00000000001ca994	b.ne	0x1ca988
00000000001ca998	ldr	x0, [x23]
00000000001ca99c	stp	x9, x10, [x22, #0x170]
00000000001ca9a0	str	x8, [x22, #0x180]
00000000001ca9a4	cbz	x0, 0x1ca9ac
00000000001ca9a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ca9ac	add	x0, sp, #0x30
00000000001ca9b0	mov	x1, x19
00000000001ca9b4	bl	__ZN12UndoDisablerC1EPK8CDObject
00000000001ca9b8	stp	xzr, xzr, [sp, #0x18]
00000000001ca9bc	str	xzr, [sp, #0x28]
00000000001ca9c0	ldp	x9, x8, [x21, #0x8]
00000000001ca9c4	sub	x8, x8, x9
00000000001ca9c8	asr	x8, x8, #3
00000000001ca9cc	mov	x9, #-0x5555555555555556
00000000001ca9d0	movk	x9, #0xaaab
00000000001ca9d4	mov	x10, #0x2
00000000001ca9d8	madd	x1, x8, x9, x10
00000000001ca9dc	add	x0, sp, #0x18
00000000001ca9e0	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE7reserveEm
00000000001ca9e4	ldr	x22, [x21, #0x8]
00000000001ca9e8	mov	x8, x22
00000000001ca9ec	ld1r.2d	{ v0 }, [x8], #8
00000000001ca9f0	ldr	d1, [x8]
00000000001ca9f4	fneg	d1, d1
00000000001ca9f8	ldp	q2, q3, [x20]
00000000001ca9fc	fmul.2d	v1, v3, v1[0]
00000000001caa00	fmla.2d	v1, v0, v2
00000000001caa04	ldr	q0, [x20, #0x20]
00000000001caa08	fadd.2d	v0, v0, v1
00000000001caa0c	str	q0, [sp]
00000000001caa10	str	xzr, [sp, #0x10]
00000000001caa14	ldp	x8, x9, [sp, #0x20]
00000000001caa18	cmp	x8, x9
00000000001caa1c	b.hs	0x1caa34
00000000001caa20	str	q0, [x8]
00000000001caa24	str	xzr, [x8, #0x10]
00000000001caa28	add	x8, x8, #0x18
00000000001caa2c	str	x8, [sp, #0x20]
00000000001caa30	b	0x1caa44
00000000001caa34	add	x0, sp, #0x18
00000000001caa38	mov	x1, sp
00000000001caa3c	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
00000000001caa40	ldr	x22, [x21, #0x8]
00000000001caa44	ldr	x8, [x21, #0x10]
00000000001caa48	cmp	x22, x8
00000000001caa4c	b.eq	0x1caabc
00000000001caa50	mov	x9, x22
00000000001caa54	ld1r.2d	{ v0 }, [x9], #8
00000000001caa58	ldr	d1, [x9]
00000000001caa5c	fneg	d1, d1
00000000001caa60	ldp	q2, q3, [x20]
00000000001caa64	fmul.2d	v1, v3, v1[0]
00000000001caa68	fmla.2d	v1, v0, v2
00000000001caa6c	ldr	q0, [x20, #0x20]
00000000001caa70	fadd.2d	v0, v0, v1
00000000001caa74	str	q0, [sp]
00000000001caa78	str	xzr, [sp, #0x10]
00000000001caa7c	ldp	x9, x10, [sp, #0x20]
00000000001caa80	cmp	x9, x10
00000000001caa84	b.hs	0x1caa9c
00000000001caa88	str	q0, [x9]
00000000001caa8c	str	xzr, [x9, #0x10]
00000000001caa90	add	x9, x9, #0x18
00000000001caa94	str	x9, [sp, #0x20]
00000000001caa98	b	0x1caaac
00000000001caa9c	add	x0, sp, #0x18
00000000001caaa0	mov	x1, sp
00000000001caaa4	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
00000000001caaa8	ldr	x8, [x21, #0x10]
00000000001caaac	add	x22, x22, #0x18
00000000001caab0	cmp	x22, x8
00000000001caab4	b.ne	0x1caa50
00000000001caab8	b	0x1caac0
00000000001caabc	mov	x8, x22
00000000001caac0	ldp	d0, d1, [x8, #-0x18]
00000000001caac4	fneg	d1, d1
00000000001caac8	ldp	q2, q3, [x20]
00000000001caacc	fmul.2d	v1, v3, v1[0]
00000000001caad0	fmla.2d	v1, v2, v0[0]
00000000001caad4	ldr	q0, [x20, #0x20]
00000000001caad8	fadd.2d	v0, v0, v1
00000000001caadc	str	q0, [sp]
00000000001caae0	str	xzr, [sp, #0x10]
00000000001caae4	ldp	x8, x9, [sp, #0x20]
00000000001caae8	cmp	x8, x9
00000000001caaec	b.hs	0x1cab04
00000000001caaf0	str	q0, [x8]
00000000001caaf4	str	xzr, [x8, #0x10]
00000000001caaf8	add	x8, x8, #0x18
00000000001caafc	str	x8, [sp, #0x20]
00000000001cab00	b	0x1cab10
00000000001cab04	add	x0, sp, #0x18
00000000001cab08	mov	x1, sp
00000000001cab0c	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
00000000001cab10	add	x1, sp, #0x18
00000000001cab14	mov	x0, x19
00000000001cab18	bl	__ZN8CDSpline9SetPointsERKNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEE
00000000001cab1c	ldr	x0, [sp, #0x18]
00000000001cab20	cbz	x0, 0x1cab2c
00000000001cab24	str	x0, [sp, #0x20]
00000000001cab28	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001cab2c	add	x0, sp, #0x30
00000000001cab30	bl	__ZN12UndoDisablerD1Ev
00000000001cab34	ldp	x29, x30, [sp, #0x70]
00000000001cab38	ldp	x20, x19, [sp, #0x60]
00000000001cab3c	ldp	x22, x21, [sp, #0x50]
00000000001cab40	ldp	x24, x23, [sp, #0x40]
00000000001cab44	add	sp, sp, #0x80
00000000001cab48	ret
00000000001cab4c	mov	x0, x23
00000000001cab50	bl	__ZNKSt3__16vectorIP8CDSplineNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
00000000001cab54	b	0x1cab70
00000000001cab58	b	0x1cab70
00000000001cab5c	mov	x20, x0
00000000001cab60	mov	x0, x19
00000000001cab64	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001cab68	b	0x1cab8c
00000000001cab6c	b	0x1cab70
00000000001cab70	mov	x20, x0
00000000001cab74	ldr	x0, [sp, #0x18]
00000000001cab78	cbz	x0, 0x1cab84
00000000001cab7c	str	x0, [sp, #0x20]
00000000001cab80	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001cab84	add	x0, sp, #0x30
00000000001cab88	bl	__ZN12UndoDisablerD1Ev
00000000001cab8c	mov	x0, x20
00000000001cab90	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDBioShapeBase::UpdateCursor(short&, ToolID, short, cs::PointTemplate3D<double> const&, bool, bool) const`

- **符号原名**：`__ZNK14CDBioShapeBase12UpdateCursorERs6ToolIDsRKN2cs15PointTemplate3DIdEEbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：76 行

```asm
00000000001cad50	sub	sp, sp, #0x60
00000000001cad54	stp	x22, x21, [sp, #0x30]
00000000001cad58	stp	x20, x19, [sp, #0x40]
00000000001cad5c	stp	x29, x30, [sp, #0x50]
00000000001cad60	add	x29, sp, #0x50
00000000001cad64	mov	x19, x1
00000000001cad68	mov	x20, x0
00000000001cad6c	ldr	x8, [x0]
00000000001cad70	ldr	x8, [x8, #0x2c0]
00000000001cad74	mov	x1, x4
00000000001cad78	blr	x8
00000000001cad7c	cbz	w0, 0x1cae5c
00000000001cad80	mov	x21, x0
00000000001cad84	ldr	x8, [x20]
00000000001cad88	ldr	x9, [x8, #0x1f8]
00000000001cad8c	add	x8, sp, #0x18
00000000001cad90	mov	x0, x20
00000000001cad94	blr	x9
00000000001cad98	ldr	x8, [x20]
00000000001cad9c	ldr	x8, [x8, #0x5a8]
00000000001cada0	mov	x0, x20
00000000001cada4	blr	x8
00000000001cada8	ldr	x8, [x20]
00000000001cadac	cmp	w0, #0x0
00000000001cadb0	mov	w9, #0x460
00000000001cadb4	mov	w10, #0x458
00000000001cadb8	csel	x9, x10, x9, ne
00000000001cadbc	ldr	x9, [x8, x9]
00000000001cadc0	mov	x8, sp
00000000001cadc4	mov	x0, x20
00000000001cadc8	blr	x9
00000000001cadcc	ldr	x8, [x20, #0x1a8]
00000000001cadd0	mov	w9, #0x30
00000000001cadd4	smaddl	x8, w21, w9, x8
00000000001cadd8	ldur	w20, [x8, #-0x68]
00000000001caddc	ldp	d1, d0, [sp]
00000000001cade0	ldp	d3, d2, [sp, #0x18]
00000000001cade4	fsub	d0, d0, d2
00000000001cade8	fsub	d1, d1, d3
00000000001cadec	bl	0x575b54 ; symbol stub for: _atan2
00000000001cadf0	fneg	d1, d0
00000000001cadf4	adrp	x8, 958 ; 0x588000
00000000001cadf8	ldr	d2, [x8, #0x538]
00000000001cadfc	fsub	d3, d2, d0
00000000001cae00	fcmp	d0, #0.0
00000000001cae04	fcsel	d0, d3, d1, gt
00000000001cae08	adrp	x8, 958 ; 0x588000
00000000001cae0c	ldr	d1, [x8, #0x548]
00000000001cae10	fadd	d0, d0, d1
00000000001cae14	fadd	d1, d0, d2
00000000001cae18	fcmp	d0, #0.0
00000000001cae1c	fcsel	d0, d1, d0, mi
00000000001cae20	adrp	x8, 958 ; 0x588000
00000000001cae24	ldr	d1, [x8, #0x558]
00000000001cae28	fdiv	d0, d0, d1
00000000001cae2c	fcvtzs	w8, d0
00000000001cae30	add	w8, w20, w8
00000000001cae34	negs	w9, w8
00000000001cae38	and	w8, w8, #0x7
00000000001cae3c	and	w9, w9, #0x7
00000000001cae40	csneg	w8, w8, w9, mi
00000000001cae44	cmp	w8, #0x7
00000000001cae48	b.hi	0x1cae64
00000000001cae4c	adrp	x9, 966 ; 0x590000
00000000001cae50	add	x9, x9, #0xa0
00000000001cae54	ldrh	w8, [x9, w8, sxtw #1]
00000000001cae58	b	0x1cae68
00000000001cae5c	mov	w8, #0x2
00000000001cae60	b	0x1cae68
00000000001cae64	mov	w8, #0x13d
00000000001cae68	strh	w8, [x19]
00000000001cae6c	ldp	x29, x30, [sp, #0x50]
00000000001cae70	ldp	x20, x19, [sp, #0x40]
00000000001cae74	ldp	x22, x21, [sp, #0x30]
00000000001cae78	add	sp, sp, #0x60
00000000001cae7c	ret
```

### `CDBioShapeBase::GetSubObjectHit(cs::PointTemplate3D<double> const&) const`

- **符号原名**：`__ZNK14CDBioShapeBase15GetSubObjectHitERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：61 行

```asm
00000000001ca71c	sub	sp, sp, #0x50
00000000001ca720	stp	d9, d8, [sp, #0x20]
00000000001ca724	stp	x20, x19, [sp, #0x30]
00000000001ca728	stp	x29, x30, [sp, #0x40]
00000000001ca72c	add	x29, sp, #0x40
00000000001ca730	mov	x19, x1
00000000001ca734	mov	x20, x0
00000000001ca738	ldr	x8, [x0]
00000000001ca73c	ldr	x9, [x8, #0x448]
00000000001ca740	add	x8, sp, #0x8
00000000001ca744	blr	x9
00000000001ca748	ldr	d0, [sp, #0x8]
00000000001ca74c	fcmp	d0, #0.0
00000000001ca750	b.ne	0x1ca76c
00000000001ca754	ldr	d0, [sp, #0x10]
00000000001ca758	fcmp	d0, #0.0
00000000001ca75c	b.ne	0x1ca76c
00000000001ca760	ldr	d0, [sp, #0x18]
00000000001ca764	fcmp	d0, #0.0
00000000001ca768	b.eq	0x1ca7f8
00000000001ca76c	mov	x0, x20
00000000001ca770	bl	__ZNK8CDObject18GetInternToleranceEv
00000000001ca774	fmov	d8, d0
00000000001ca778	mov	x0, x20
00000000001ca77c	bl	__ZNK8CDObject8GetScaleEv
00000000001ca780	mov	x8, #0x0
00000000001ca784	ldr	d0, [x0, #0x8]
00000000001ca788	fadd	d0, d8, d0
00000000001ca78c	ldp	x9, x10, [x20, #0x1a8]
00000000001ca790	fneg	d1, d0
00000000001ca794	ldp	d2, d3, [x19]
00000000001ca798	mov	w11, #0xaaab
00000000001ca79c	movk	w11, #0xaaaa, lsl #16
00000000001ca7a0	mov	w12, #0x3
00000000001ca7a4	add	x13, x9, x8
00000000001ca7a8	cmp	x13, x10
00000000001ca7ac	b.eq	0x1ca7f8
00000000001ca7b0	ldr	d4, [x13, #0x10]
00000000001ca7b4	fsub	d4, d2, d4
00000000001ca7b8	fcmp	d4, d0
00000000001ca7bc	fccmp	d4, d1, #0x4, mi
00000000001ca7c0	b.le	0x1ca7dc
00000000001ca7c4	add	x13, x9, x8
00000000001ca7c8	ldr	d4, [x13, #0x18]
00000000001ca7cc	fsub	d4, d3, d4
00000000001ca7d0	fcmp	d4, d0
00000000001ca7d4	fccmp	d4, d1, #0x4, mi
00000000001ca7d8	b.gt	0x1ca7e4
00000000001ca7dc	mov	w0, #0x0
00000000001ca7e0	b	0x1ca7ec
00000000001ca7e4	lsr	x13, x8, #4
00000000001ca7e8	madd	w0, w13, w11, w12
00000000001ca7ec	add	x8, x8, #0x30
00000000001ca7f0	cbz	w0, 0x1ca7a4
00000000001ca7f4	b	0x1ca7fc
00000000001ca7f8	mov	w0, #0x0
00000000001ca7fc	ldp	x29, x30, [sp, #0x40]
00000000001ca800	ldp	x20, x19, [sp, #0x30]
00000000001ca804	ldp	d9, d8, [sp, #0x20]
00000000001ca808	add	sp, sp, #0x50
00000000001ca80c	ret
```

### `CDBioShapeBase::ControlPointChanged(int, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN14CDBioShapeBase19ControlPointChangedEiRKN2cs15PointTemplate3DIdEES4_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
00000000001ce420	sub	sp, sp, #0x90
00000000001ce424	stp	d9, d8, [sp, #0x30]
00000000001ce428	stp	x26, x25, [sp, #0x40]
00000000001ce42c	stp	x24, x23, [sp, #0x50]
00000000001ce430	stp	x22, x21, [sp, #0x60]
00000000001ce434	stp	x20, x19, [sp, #0x70]
00000000001ce438	stp	x29, x30, [sp, #0x80]
00000000001ce43c	add	x29, sp, #0x80
00000000001ce440	subs	w24, w1, #0x3
00000000001ce444	b.lt	0x1ce4ec
00000000001ce448	mov	x20, x3
00000000001ce44c	mov	x21, x2
00000000001ce450	mov	x19, x0
00000000001ce454	ldr	x8, [x0, #0x1a8]
00000000001ce458	mov	w25, #0x30
00000000001ce45c	umaddl	x8, w24, w25, x8
00000000001ce460	ldrsw	x8, [x8, #0x8]
00000000001ce464	sub	x8, x8, #0x1
00000000001ce468	ldr	x9, [x0, #0x1c0]
00000000001ce46c	add	x23, x9, x8, lsl #5
00000000001ce470	mov	x22, x23
00000000001ce474	ldr	d8, [x22, #0x8]!
00000000001ce478	ldr	x8, [x0]
00000000001ce47c	ldr	x9, [x8, #0x1f8]
00000000001ce480	add	x8, sp, #0x18
00000000001ce484	blr	x9
00000000001ce488	ldr	x8, [x19]
00000000001ce48c	ldr	x9, [x8, #0x458]
00000000001ce490	mov	x8, sp
00000000001ce494	mov	x0, x19
00000000001ce498	blr	x9
00000000001ce49c	ldr	x8, [x19, #0x1a8]
00000000001ce4a0	umaddl	x8, w24, w25, x8
00000000001ce4a4	ldr	w2, [x8, #0x28]
00000000001ce4a8	add	x0, sp, #0x18
00000000001ce4ac	mov	x1, sp
00000000001ce4b0	mov	x3, x21
00000000001ce4b4	mov	x4, x20
00000000001ce4b8	bl	__ZL11ParamChangeRKN2cs15PointTemplate3DIdEES3_iS3_S3_
00000000001ce4bc	fadd	d0, d8, d0
00000000001ce4c0	ldr	d1, [x22, #0x8]
00000000001ce4c4	fcmp	d1, d0
00000000001ce4c8	b.gt	0x1ce4d8
00000000001ce4cc	ldr	d1, [x23, #0x18]
00000000001ce4d0	fcmp	d1, d0
00000000001ce4d4	fcsel	d1, d1, d0, mi
00000000001ce4d8	str	d1, [x22]
00000000001ce4dc	ldr	x8, [x19]
00000000001ce4e0	ldr	x8, [x8, #0xb0]
00000000001ce4e4	mov	x0, x19
00000000001ce4e8	blr	x8
00000000001ce4ec	ldp	x29, x30, [sp, #0x80]
00000000001ce4f0	ldp	x20, x19, [sp, #0x70]
00000000001ce4f4	ldp	x22, x21, [sp, #0x60]
00000000001ce4f8	ldp	x24, x23, [sp, #0x50]
00000000001ce4fc	ldp	x26, x25, [sp, #0x40]
00000000001ce500	ldp	d9, d8, [sp, #0x30]
00000000001ce504	add	sp, sp, #0x90
00000000001ce508	ret
```

### `CDBioShapeBase::Validate() const`

- **符号原名**：`__ZNK14CDBioShapeBase8ValidateEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：54 行

```asm
00000000001caf3c	sub	sp, sp, #0x70
00000000001caf40	stp	x22, x21, [sp, #0x40]
00000000001caf44	stp	x20, x19, [sp, #0x50]
00000000001caf48	stp	x29, x30, [sp, #0x60]
00000000001caf4c	add	x29, sp, #0x60
00000000001caf50	ldrb	w8, [x0, #0x39]
00000000001caf54	cbnz	w8, 0x1cb000
00000000001caf58	mov	x19, x0
00000000001caf5c	bl	__ZNK9CDGraphic8ValidateEv
00000000001caf60	ldp	x21, x8, [x19, #0x170]
00000000001caf64	cmp	x21, x8
00000000001caf68	b.eq	0x1cafc0
00000000001caf6c	add	x20, x19, #0x150
00000000001caf70	ldr	x0, [x21]
00000000001caf74	ldr	x8, [x0]
00000000001caf78	ldr	x9, [x8, #0x1d0]
00000000001caf7c	mov	x8, sp
00000000001caf80	blr	x9
00000000001caf84	ldr	x8, [x19, #0x170]
00000000001caf88	cmp	x21, x8
00000000001caf8c	b.eq	0x1cafa8
00000000001caf90	add	x8, sp, #0x20
00000000001caf94	mov	x1, sp
00000000001caf98	mov	x0, x20
00000000001caf9c	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
00000000001cafa0	ldp	q0, q1, [sp, #0x20]
00000000001cafa4	b	0x1cafac
00000000001cafa8	ldp	q0, q1, [sp]
00000000001cafac	stp	q0, q1, [x20]
00000000001cafb0	add	x21, x21, #0x8
00000000001cafb4	ldr	x8, [x19, #0x178]
00000000001cafb8	cmp	x21, x8
00000000001cafbc	b.ne	0x1caf70
00000000001cafc0	ldr	x8, [x19]
00000000001cafc4	ldr	x8, [x8, #0x4f8]
00000000001cafc8	mov	x0, x19
00000000001cafcc	blr	x8
00000000001cafd0	tbz	w0, #0x0, 0x1cb000
00000000001cafd4	ldr	x8, [x19]
00000000001cafd8	ldr	x8, [x8, #0x50]
00000000001cafdc	mov	x0, x19
00000000001cafe0	mov	w1, #0x806
00000000001cafe4	blr	x8
00000000001cafe8	bl	__ZNK9CDVariant8AsDoubleEv
00000000001cafec	dup.2d	v0, v0[0]
00000000001caff0	ldp	q1, q2, [x19, #0x150]
00000000001caff4	fsub.2d	v1, v1, v0
00000000001caff8	fadd.2d	v0, v0, v2
00000000001caffc	stp	q1, q0, [x19, #0x150]
00000000001cb000	ldp	x29, x30, [sp, #0x60]
00000000001cb004	ldp	x20, x19, [sp, #0x50]
00000000001cb008	ldp	x22, x21, [sp, #0x40]
00000000001cb00c	add	sp, sp, #0x70
00000000001cb010	ret
```

### `CDBioShapeBase::Flip(FlipType, cs::PointTemplate3D<double> const&, bool)`

- **符号原名**：`__ZN14CDBioShapeBase4FlipE8FlipTypeRKN2cs15PointTemplate3DIdEEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：54 行

```asm
00000000001cb014	sub	sp, sp, #0x60
00000000001cb018	stp	x22, x21, [sp, #0x30]
00000000001cb01c	stp	x20, x19, [sp, #0x40]
00000000001cb020	stp	x29, x30, [sp, #0x50]
00000000001cb024	add	x29, sp, #0x50
00000000001cb028	mov	x20, x3
00000000001cb02c	mov	x21, x2
00000000001cb030	mov	x22, x1
00000000001cb034	mov	x19, x0
00000000001cb038	ldp	d1, d0, [x0, #0x150]
00000000001cb03c	ldp	d3, d2, [x0, #0x160]
00000000001cb040	fadd	d0, d0, d2
00000000001cb044	fmov	d2, #0.50000000
00000000001cb048	fmul	d0, d0, d2
00000000001cb04c	fadd	d1, d1, d3
00000000001cb050	fmul	d1, d1, d2
00000000001cb054	cbz	w1, 0x1cb06c
00000000001cb058	ldr	d2, [x21, #0x8]
00000000001cb05c	fmov	d3, #2.00000000
00000000001cb060	fnmsub	d3, d2, d3, d1
00000000001cb064	fmov	d2, d0
00000000001cb068	b	0x1cb07c
00000000001cb06c	ldr	d2, [x21]
00000000001cb070	fmov	d3, #2.00000000
00000000001cb074	fnmsub	d2, d2, d3, d0
00000000001cb078	fmov	d3, d1
00000000001cb07c	mov	x8, #0x3ff0000000000000
00000000001cb080	stp	x8, xzr, [sp]
00000000001cb084	stp	xzr, x8, [sp, #0x10]
00000000001cb088	fsub	d0, d2, d0
00000000001cb08c	fsub	d1, d3, d1
00000000001cb090	movi	d2, #0000000000000000
00000000001cb094	fadd	d0, d0, d2
00000000001cb098	fadd	d1, d1, d2
00000000001cb09c	stp	d0, d1, [sp, #0x20]
00000000001cb0a0	ldr	x8, [x19]
00000000001cb0a4	ldr	x8, [x8, #0x2e0]
00000000001cb0a8	mov	x1, sp
00000000001cb0ac	mov	x0, x19
00000000001cb0b0	blr	x8
00000000001cb0b4	mov	x0, x19
00000000001cb0b8	mov	x1, x22
00000000001cb0bc	mov	x2, x21
00000000001cb0c0	mov	x3, x20
00000000001cb0c4	bl	__ZN8CDObject4FlipE8FlipTypeRKN2cs15PointTemplate3DIdEEb
00000000001cb0c8	ldr	x8, [x19]
00000000001cb0cc	ldr	x8, [x8, #0xb0]
00000000001cb0d0	mov	x0, x19
00000000001cb0d4	blr	x8
00000000001cb0d8	ldp	x29, x30, [sp, #0x50]
00000000001cb0dc	ldp	x20, x19, [sp, #0x40]
00000000001cb0e0	ldp	x22, x21, [sp, #0x30]
00000000001cb0e4	add	sp, sp, #0x60
00000000001cb0e8	ret
```

### `CDBioShapeBase::WillTrack(cs::PointTemplate3D<double> const&, unsigned int, bool, bool, bool, bool) const`

- **符号原名**：`__ZNK14CDBioShapeBase9WillTrackERKN2cs15PointTemplate3DIdEEjbbbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：43 行

```asm
00000000001d4f6c	stp	x24, x23, [sp, #-0x40]!
00000000001d4f70	stp	x22, x21, [sp, #0x10]
00000000001d4f74	stp	x20, x19, [sp, #0x20]
00000000001d4f78	stp	x29, x30, [sp, #0x30]
00000000001d4f7c	add	x29, sp, #0x30
00000000001d4f80	mov	x21, x4
00000000001d4f84	mov	x22, x3
00000000001d4f88	mov	x19, x1
00000000001d4f8c	mov	x20, x0
00000000001d4f90	bl	__Z14GetCurrentToolv
00000000001d4f94	mov	x23, x0
00000000001d4f98	bl	__Z21GetCurrentToolSubTypev
00000000001d4f9c	mov	x2, x0
00000000001d4fa0	ldr	x8, [x20]
00000000001d4fa4	ldr	x8, [x8, #0x2b8]
00000000001d4fa8	mov	x0, x20
00000000001d4fac	mov	x1, x23
00000000001d4fb0	mov	x3, x19
00000000001d4fb4	mov	x4, x22
00000000001d4fb8	mov	x5, x21
00000000001d4fbc	blr	x8
00000000001d4fc0	cbz	w0, 0x1d5004
00000000001d4fc4	bl	__Z14GetCurrentToolv
00000000001d4fc8	cmp	w0, #0x5
00000000001d4fcc	b.eq	0x1d4ff8
00000000001d4fd0	bl	__Z14GetCurrentToolv
00000000001d4fd4	cmp	w0, #0x6
00000000001d4fd8	b.ne	0x1d5000
00000000001d4fdc	ldr	x8, [x20]
00000000001d4fe0	ldr	x8, [x8, #0x2c0]
00000000001d4fe4	mov	x0, x20
00000000001d4fe8	mov	x1, x19
00000000001d4fec	blr	x8
00000000001d4ff0	cmp	w0, #0x3
00000000001d4ff4	b.ge	0x1d5000
00000000001d4ff8	mov	w0, #0x0
00000000001d4ffc	b	0x1d5004
00000000001d5000	mov	w0, #0x1
00000000001d5004	ldp	x29, x30, [sp, #0x30]
00000000001d5008	ldp	x20, x19, [sp, #0x20]
00000000001d500c	ldp	x22, x21, [sp, #0x10]
00000000001d5010	ldp	x24, x23, [sp], #0x40
00000000001d5014	ret
```

### `CDBioShapeBase::CDBioShapeBase(Page const*, CDXBioShapeType)`

- **符号原名**：`__ZN14CDBioShapeBaseC2EPK4Page15CDXBioShapeType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：38 行

```asm
00000000001ca504	sub	sp, sp, #0x40
00000000001ca508	stp	x22, x21, [sp, #0x10]
00000000001ca50c	stp	x20, x19, [sp, #0x20]
00000000001ca510	stp	x29, x30, [sp, #0x30]
00000000001ca514	add	x29, sp, #0x30
00000000001ca518	mov	x20, x2
00000000001ca51c	mov	x19, x0
00000000001ca520	bl	__ZN9CDGraphicC2EPK4Page
00000000001ca524	adrp	x8, 1217 ; 0x68b000
00000000001ca528	add	x8, x8, #0xdb0
00000000001ca52c	str	x8, [x0]
00000000001ca530	str	w20, [x0, #0x1a4]
00000000001ca534	add	x20, x0, #0x1a8
00000000001ca538	movi.2d	v0, #0000000000000000
00000000001ca53c	stp	q0, q0, [x20]
00000000001ca540	str	q0, [x20, #0x20]
00000000001ca544	str	xzr, [x0, #0x1d8]
00000000001ca548	fmov	d0, #30.00000000
00000000001ca54c	bl	__ZN9CDGraphic14SetFadePercentEd
00000000001ca550	mov	x0, x19
00000000001ca554	ldp	x29, x30, [sp, #0x30]
00000000001ca558	ldp	x20, x19, [sp, #0x20]
00000000001ca55c	ldp	x22, x21, [sp, #0x10]
00000000001ca560	add	sp, sp, #0x40
00000000001ca564	ret
00000000001ca568	mov	x21, x20
00000000001ca56c	mov	x20, x0
00000000001ca570	add	x8, x19, #0x1c0
00000000001ca574	str	x8, [sp, #0x8]
00000000001ca578	add	x0, sp, #0x8
00000000001ca57c	bl	__ZNSt3__16vectorI8CDPParamNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000001ca580	str	x21, [sp, #0x8]
00000000001ca584	add	x0, sp, #0x8
00000000001ca588	bl	__ZNSt3__16vectorI10CDPControlNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000001ca58c	mov	x0, x19
00000000001ca590	bl	__ZN9CDGraphicD2Ev
00000000001ca594	mov	x0, x20
00000000001ca598	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDBioShapeBase::GetAdjustmentPoints(bool, bool, std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>>&) const`

- **符号原名**：`__ZNK14CDBioShapeBase19GetAdjustmentPointsEbbRNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：35 行

```asm
00000000001ca810	stp	x22, x21, [sp, #-0x30]!
00000000001ca814	stp	x20, x19, [sp, #0x10]
00000000001ca818	stp	x29, x30, [sp, #0x20]
00000000001ca81c	add	x29, sp, #0x20
00000000001ca820	mov	x19, x3
00000000001ca824	mov	x20, x0
00000000001ca828	mov	w0, #0x31
00000000001ca82c	bl	__Z18IsFeatureAvailable7Feature
00000000001ca830	cbz	w0, 0x1ca88c
00000000001ca834	ldp	x9, x8, [x20, #0x1a8]
00000000001ca838	cmp	x9, x8
00000000001ca83c	b.eq	0x1ca88c
00000000001ca840	add	x21, x9, #0x10
00000000001ca844	ldp	x9, x10, [x19, #0x8]
00000000001ca848	cmp	x9, x10
00000000001ca84c	b.eq	0x1ca86c
00000000001ca850	ldr	q0, [x21]
00000000001ca854	str	q0, [x9]
00000000001ca858	ldr	d0, [x21, #0x10]
00000000001ca85c	str	d0, [x9, #0x10]
00000000001ca860	add	x9, x9, #0x18
00000000001ca864	str	x9, [x19, #0x8]
00000000001ca868	b	0x1ca87c
00000000001ca86c	mov	x0, x19
00000000001ca870	mov	x1, x21
00000000001ca874	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
00000000001ca878	ldr	x8, [x20, #0x1b0]
00000000001ca87c	add	x9, x21, #0x20
00000000001ca880	add	x21, x21, #0x30
00000000001ca884	cmp	x9, x8
00000000001ca888	b.ne	0x1ca844
00000000001ca88c	ldp	x29, x30, [sp, #0x20]
00000000001ca890	ldp	x20, x19, [sp, #0x10]
00000000001ca894	ldp	x22, x21, [sp], #0x30
00000000001ca898	ret
```

### `CDBioShapeBase::Near(cs::PointTemplate3D<double> const&) const`

- **符号原名**：`__ZNK14CDBioShapeBase4NearERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：31 行

```asm
00000000001ca63c	stp	x22, x21, [sp, #-0x30]!
00000000001ca640	stp	x20, x19, [sp, #0x10]
00000000001ca644	stp	x29, x30, [sp, #0x20]
00000000001ca648	add	x29, sp, #0x20
00000000001ca64c	mov	x19, x1
00000000001ca650	mov	x20, x0
00000000001ca654	ldr	x8, [x0]
00000000001ca658	ldr	x8, [x8, #0x2c0]
00000000001ca65c	blr	x8
00000000001ca660	cbz	w0, 0x1ca678
00000000001ca664	mov	w0, #0x1
00000000001ca668	ldp	x29, x30, [sp, #0x20]
00000000001ca66c	ldp	x20, x19, [sp, #0x10]
00000000001ca670	ldp	x22, x21, [sp], #0x30
00000000001ca674	ret
00000000001ca678	ldp	x21, x8, [x20, #0x170]
00000000001ca67c	cmp	x21, x8
00000000001ca680	b.eq	0x1ca6b0
00000000001ca684	ldr	x0, [x21]
00000000001ca688	ldr	x8, [x0]
00000000001ca68c	ldr	x8, [x8, #0x280]
00000000001ca690	mov	x1, x19
00000000001ca694	blr	x8
00000000001ca698	cbnz	w0, 0x1ca668
00000000001ca69c	add	x21, x21, #0x8
00000000001ca6a0	ldr	x8, [x20, #0x178]
00000000001ca6a4	cmp	x21, x8
00000000001ca6a8	b.ne	0x1ca684
00000000001ca6ac	b	0x1ca668
00000000001ca6b0	mov	w0, #0x0
00000000001ca6b4	b	0x1ca668
```

### `CDBioShapeBase::~CDBioShapeBase()`

- **符号原名**：`__ZN14CDBioShapeBaseD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
00000000001ca59c	sub	sp, sp, #0x30
00000000001ca5a0	stp	x20, x19, [sp, #0x10]
00000000001ca5a4	stp	x29, x30, [sp, #0x20]
00000000001ca5a8	add	x29, sp, #0x20
00000000001ca5ac	mov	x19, x0
00000000001ca5b0	adrp	x8, 1217 ; 0x68b000
00000000001ca5b4	add	x8, x8, #0xdb0
00000000001ca5b8	str	x8, [x0]
00000000001ca5bc	ldr	x0, [x0, #0x1d8]
00000000001ca5c0	cbz	x0, 0x1ca5d0
00000000001ca5c4	ldr	x8, [x0]
00000000001ca5c8	ldr	x8, [x8, #0x8]
00000000001ca5cc	blr	x8
00000000001ca5d0	add	x8, x19, #0x1c0
00000000001ca5d4	str	x8, [sp, #0x8]
00000000001ca5d8	add	x0, sp, #0x8
00000000001ca5dc	bl	__ZNSt3__16vectorI8CDPParamNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000001ca5e0	add	x8, x19, #0x1a8
00000000001ca5e4	str	x8, [sp, #0x8]
00000000001ca5e8	add	x0, sp, #0x8
00000000001ca5ec	bl	__ZNSt3__16vectorI10CDPControlNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000001ca5f0	mov	x0, x19
00000000001ca5f4	bl	__ZN9CDGraphicD2Ev
00000000001ca5f8	ldp	x29, x30, [sp, #0x20]
00000000001ca5fc	ldp	x20, x19, [sp, #0x10]
00000000001ca600	add	sp, sp, #0x30
00000000001ca604	ret
```

### `CDBioShapeBase::ClearSplines() const`

- **符号原名**：`__ZNK14CDBioShapeBase12ClearSplinesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
00000000001cacac	sub	sp, sp, #0x30
00000000001cacb0	stp	x20, x19, [sp, #0x10]
00000000001cacb4	stp	x29, x30, [sp, #0x20]
00000000001cacb8	add	x29, sp, #0x20
00000000001cacbc	mov	x19, x0
00000000001cacc0	ldr	x8, [x0, #0x70]
00000000001cacc4	ldr	x1, [x8, #0x8]
00000000001cacc8	mov	x0, sp
00000000001caccc	bl	__ZN12UndoDisablerC1EP12DocumentBase
00000000001cacd0	ldp	x9, x8, [x19, #0x170]
00000000001cacd4	cmp	x9, x8
00000000001cacd8	b.eq	0x1cad00
00000000001cacdc	ldur	x0, [x8, #-0x8]
00000000001cace0	cbz	x0, 0x1cacf4
00000000001cace4	ldr	x8, [x0]
00000000001cace8	ldr	x8, [x8, #0x8]
00000000001cacec	blr	x8
00000000001cacf0	ldp	x9, x8, [x19, #0x170]
00000000001cacf4	sub	x8, x8, #0x8
00000000001cacf8	str	x8, [x19, #0x178]
00000000001cacfc	b	0x1cacd4
00000000001cad00	mov	x0, sp
00000000001cad04	bl	__ZN12UndoDisablerD1Ev
00000000001cad08	ldp	x29, x30, [sp, #0x20]
00000000001cad0c	ldp	x20, x19, [sp, #0x10]
00000000001cad10	add	sp, sp, #0x30
00000000001cad14	ret
```

### `CDBioShapeBase::IsInPolygon(CwPoly const&) const`

- **符号原名**：`__ZNK14CDBioShapeBase11IsInPolygonERK6CwPoly`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
00000000001ca6b8	stp	x22, x21, [sp, #-0x30]!
00000000001ca6bc	stp	x20, x19, [sp, #0x10]
00000000001ca6c0	stp	x29, x30, [sp, #0x20]
00000000001ca6c4	add	x29, sp, #0x20
00000000001ca6c8	ldp	x21, x8, [x0, #0x170]
00000000001ca6cc	cmp	x21, x8
00000000001ca6d0	b.eq	0x1ca708
00000000001ca6d4	mov	x19, x1
00000000001ca6d8	mov	x20, x0
00000000001ca6dc	ldr	x0, [x21]
00000000001ca6e0	ldr	x8, [x0]
00000000001ca6e4	ldr	x8, [x8, #0x288]
00000000001ca6e8	mov	x1, x19
00000000001ca6ec	blr	x8
00000000001ca6f0	tbz	w0, #0x0, 0x1ca70c
00000000001ca6f4	add	x21, x21, #0x8
00000000001ca6f8	ldr	x8, [x20, #0x178]
00000000001ca6fc	cmp	x21, x8
00000000001ca700	b.ne	0x1ca6dc
00000000001ca704	b	0x1ca70c
00000000001ca708	mov	w0, #0x1
00000000001ca70c	ldp	x29, x30, [sp, #0x20]
00000000001ca710	ldp	x20, x19, [sp, #0x10]
00000000001ca714	ldp	x22, x21, [sp], #0x30
00000000001ca718	ret
```

### `CDBioShapeBase::SetParams(std::__1::vector<CDPParam, std::__1::allocator<CDPParam>> const&)`

- **符号原名**：`__ZN14CDBioShapeBase9SetParamsERKNSt3__16vectorI8CDPParamNS0_9allocatorIS2_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
00000000001cdef4	stp	x20, x19, [sp, #-0x20]!
00000000001cdef8	stp	x29, x30, [sp, #0x10]
00000000001cdefc	add	x29, sp, #0x10
00000000001cdf00	mov	x19, x0
00000000001cdf04	add	x0, x0, #0x1c0
00000000001cdf08	cmp	x0, x1
00000000001cdf0c	b.eq	0x1cdf24
00000000001cdf10	ldp	x8, x2, [x1]
00000000001cdf14	sub	x9, x2, x8
00000000001cdf18	asr	x3, x9, #5
00000000001cdf1c	mov	x1, x8
00000000001cdf20	bl	__ZNSt3__16vectorI8CDPParamNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
00000000001cdf24	ldr	x8, [x19]
00000000001cdf28	ldr	x1, [x8, #0xb0]
00000000001cdf2c	mov	x0, x19
00000000001cdf30	ldp	x29, x30, [sp, #0x10]
00000000001cdf34	ldp	x20, x19, [sp], #0x20
00000000001cdf38	br	x1
```

### `CDBioShapeBase::TransformControls(cs::MatrixTemplate2D<double> const&) const`

- **符号原名**：`__ZNK14CDBioShapeBase17TransformControlsERKN2cs16MatrixTemplate2DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
00000000001cad18	ldp	x8, x9, [x0, #0x1a8]
00000000001cad1c	cmp	x8, x9
00000000001cad20	b.eq	0x1cad4c
00000000001cad24	ldp	d0, d1, [x8, #0x10]
00000000001cad28	fneg	d1, d1
00000000001cad2c	ldp	q2, q3, [x1]
00000000001cad30	fmul.2d	v1, v3, v1[0]
00000000001cad34	fmla.2d	v1, v2, v0[0]
00000000001cad38	ldr	q0, [x1, #0x20]
00000000001cad3c	fadd.2d	v0, v0, v1
00000000001cad40	str	q0, [x8, #0x10]
00000000001cad44	add	x8, x8, #0x30
00000000001cad48	b	0x1cad1c
00000000001cad4c	ret
```

### `CDBioShapeBase::IsHitByTool(ToolID, short, cs::PointTemplate3D<double> const&, bool, bool) const`

- **符号原名**：`__ZNK14CDBioShapeBase11IsHitByToolE6ToolIDsRKN2cs15PointTemplate3DIdEEbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
00000000001caf04	stp	x20, x19, [sp, #-0x20]!
00000000001caf08	stp	x29, x30, [sp, #0x10]
00000000001caf0c	add	x29, sp, #0x10
00000000001caf10	mov	x19, x1
00000000001caf14	ldr	x8, [x0]
00000000001caf18	ldr	x8, [x8, #0x498]
00000000001caf1c	blr	x8
00000000001caf20	sub	w8, w19, #0x5
00000000001caf24	cmp	w8, #0x2
00000000001caf28	ccmp	w0, w19, #0x4, hs
00000000001caf2c	cset	w0, eq
00000000001caf30	ldp	x29, x30, [sp, #0x10]
00000000001caf34	ldp	x20, x19, [sp], #0x20
00000000001caf38	ret
```

### `CDBioShapeBase::DrawGraphic(CwPortBase&) const`

- **符号原名**：`__ZNK14CDBioShapeBase11DrawGraphicER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
00000000001ca610	ldrb	w8, [x0, #0x3c]
00000000001ca614	cbz	w8, 0x1ca624
00000000001ca618	ldr	x8, [x0]
00000000001ca61c	ldr	x2, [x8, #0x598]
00000000001ca620	br	x2
00000000001ca624	ret
```

### `CDBioShapeBase::DrawSpline(CDSpline*, CwPortBase&) const`

- **符号原名**：`__ZNK14CDBioShapeBase10DrawSplineEP8CDSplineR10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000001ca628	mov	x0, x1
00000000001ca62c	ldr	x8, [x1]
00000000001ca630	ldr	x3, [x8, #0x240]
00000000001ca634	mov	x1, x2
00000000001ca638	br	x3
```

