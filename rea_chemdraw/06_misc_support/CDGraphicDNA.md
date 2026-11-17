# 类反汇编规范：`CDGraphicDNA`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：28

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDGraphicDNA::CDGraphicDNA(Page const*, CDXBioShapeType)` | 147 | Complex |
| `CDGraphicDNA::CDGraphicDNA(Page const*, CDXBioShapeType)` | 1 | Trivial/Inline |
| `CDGraphicDNA::IsSubselectable(SubIndex const&) const` | 4 | Trivial/Inline |
| `CDGraphicDNA::GetSubObjectsInPolygon(CwPoly const&) const` | 66 | Complex |
| `CDGraphicDNA::IsSubObjectInPolygon(CwPoly const&) const` | 43 | Complex |
| `CDGraphicDNA::GetStrandBounds(int) const` | 49 | Complex |
| `CDGraphicDNA::GetSelectionLogicalBounds() const` | 25 | Medium |
| `CDGraphicDNA::GetSelectionInkBounds() const` | 3 | Trivial/Inline |
| `CDGraphicDNA::DrawLassoOverlay(CwPortBase&) const` | 43 | Complex |
| `CDGraphicDNA::~CDGraphicDNA()` | 28 | Medium |
| `CDGraphicDNA::~CDGraphicDNA()` | 1 | Trivial/Inline |
| `CDGraphicDNA::~CDGraphicDNA()` | 5 | Medium |
| `CDGraphicDNA::Near(cs::PointTemplate3D<double> const&) const` | 32 | Medium |
| `CDGraphicDNA::SetColor(CDColor const&)` | 94 | Complex |
| `CDGraphicDNA::SetHelixColor(int, CDColor const&)` | 20 | Medium |
| `CDGraphicDNA::UpdateCursor(short&, ToolID, short, cs::PointTemplate3D<double> const&, bool, bool) const` | 76 | Complex |
| `CDGraphicDNA::GetStrandNumber(int) const` | 14 | Medium |
| `CDGraphicDNA::GetSelectedColorSet() const` | 69 | Complex |
| `CDGraphicDNA::GetHelixColor(int) const` | 12 | Medium |
| `CDGraphicDNA::WillTrack(cs::PointTemplate3D<double> const&, unsigned int, bool, bool, bool, bool) const` | 44 | Complex |
| `CDGraphicDNA::IsControlPointSubSelected(int) const` | 3 | Trivial/Inline |
| `CDGraphicDNA::CalcSplines() const` | 330 | Complex |
| `CDGraphicDNA::Transform(cs::MatrixTemplate2D<double> const&)` | 49 | Complex |
| `CDGraphicDNA::DrawShapes(CwPortBase&) const` | 160 | Complex |
| `CDGraphicDNA::GetPaletteTool() const` | 2 | Trivial/Inline |
| `CDGraphicDNA::GetSubObjectHit(cs::PointTemplate3D<double> const&) const` | 102 | Complex |
| `CDGraphicDNA::ControlPointChanged(int, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&)` | 2 | Trivial/Inline |
| `CDGraphicDNA::CtrlPtSelectsWholeObject() const` | 22 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDGraphicDNA::CalcSplines() const`

- **符号原名**：`__ZNK12CDGraphicDNA11CalcSplinesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：330 行

```asm
00000000001cc188	sub	sp, sp, #0x1b0
00000000001cc18c	stp	d15, d14, [sp, #0x130]
00000000001cc190	stp	d13, d12, [sp, #0x140]
00000000001cc194	stp	d11, d10, [sp, #0x150]
00000000001cc198	stp	d9, d8, [sp, #0x160]
00000000001cc19c	stp	x24, x23, [sp, #0x170]
00000000001cc1a0	stp	x22, x21, [sp, #0x180]
00000000001cc1a4	stp	x20, x19, [sp, #0x190]
00000000001cc1a8	stp	x29, x30, [sp, #0x1a0]
00000000001cc1ac	add	x29, sp, #0x1a0
00000000001cc1b0	mov	x19, x0
00000000001cc1b4	stp	xzr, xzr, [x29, #-0x88]
00000000001cc1b8	stur	xzr, [x29, #-0x78]
00000000001cc1bc	adrp	x1, 1105 ; 0x61d000
00000000001cc1c0	add	x1, x1, #0xd51 ; literal pool for: "1350 h 900 l 225 d 300 f "
00000000001cc1c4	sub	x0, x29, #0x88
00000000001cc1c8	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000001cc1cc	adrp	x1, 1105 ; 0x61d000
00000000001cc1d0	add	x1, x1, #0xd6b ; literal pool for: "1 f h 2 control  2 l h 0 control  3 l d add h 0 control  4 f h 2 div 0 control "
00000000001cc1d4	sub	x0, x29, #0x88
00000000001cc1d8	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cc1dc	adrp	x1, 1105 ; 0x61d000
00000000001cc1e0	add	x1, x1, #0xdbb ; literal pool for: "0 0 moveto l 2 div 0 l 2 div h l h curve d hline l 2 div neg 0 l 2 div neg h neg l neg h neg curve d neg hline"
00000000001cc1e4	sub	x0, x29, #0x88
00000000001cc1e8	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cc1ec	stp	xzr, xzr, [x29, #-0xa0]
00000000001cc1f0	stur	xzr, [x29, #-0x90]
00000000001cc1f4	add	x20, x19, #0x1a8
00000000001cc1f8	ldp	x22, x8, [x19, #0x1a8]
00000000001cc1fc	cmp	x8, x22
00000000001cc200	b.eq	0x1cc228
00000000001cc204	sub	x21, x8, #0x30
00000000001cc208	mov	x23, x21
00000000001cc20c	ldr	x8, [x23], #-0x30
00000000001cc210	ldr	x8, [x8]
00000000001cc214	mov	x0, x21
00000000001cc218	blr	x8
00000000001cc21c	cmp	x21, x22
00000000001cc220	mov	x21, x23
00000000001cc224	b.ne	0x1cc20c
00000000001cc228	str	x22, [x19, #0x1b0]
00000000001cc22c	ldursb	w8, [x29, #-0x71]
00000000001cc230	ldur	x9, [x29, #-0x88]
00000000001cc234	cmp	w8, #0x0
00000000001cc238	sub	x8, x29, #0x88
00000000001cc23c	csel	x0, x9, x8, lt
00000000001cc240	add	x21, x19, #0x1c0
00000000001cc244	ldr	x4, [x19, #0x1d8]
00000000001cc248	sub	x2, x29, #0xa0
00000000001cc24c	mov	x1, x21
00000000001cc250	mov	x3, x20
00000000001cc254	bl	__ZL16ProcessAlgorithmPKcRKNSt3__16vectorI8CDPParamNS1_9allocatorIS3_EEEERNS2_I10ShapeDescrNS4_IS9_EEEERNS2_I10CDPControlNS4_ISD_EEEEP13ParamProvider
00000000001cc258	ldur	x20, [x29, #-0xa0]
00000000001cc25c	mov	x0, x19
00000000001cc260	bl	__ZNK14CDBioShapeBase12ClearSplinesEv
00000000001cc264	ldr	x8, [x19]
00000000001cc268	ldr	x9, [x8, #0x458]
00000000001cc26c	add	x8, sp, #0xb0
00000000001cc270	mov	x0, x19
00000000001cc274	blr	x9
00000000001cc278	ldr	x8, [x19]
00000000001cc27c	ldr	x9, [x8, #0x1f8]
00000000001cc280	sub	x8, x29, #0xc0
00000000001cc284	mov	x0, x19
00000000001cc288	blr	x9
00000000001cc28c	ldp	d0, d1, [x29, #-0xc0]
00000000001cc290	ldp	d2, d3, [sp, #0xb0]
00000000001cc294	fsub	d0, d0, d2
00000000001cc298	fsub	d1, d1, d3
00000000001cc29c	fmul	d1, d1, d1
00000000001cc2a0	fmadd	d0, d0, d0, d1
00000000001cc2a4	fsqrt	d0, d0
00000000001cc2a8	fadd	d0, d0, d0
00000000001cc2ac	ldr	x8, [x19, #0x1c0]
00000000001cc2b0	ldr	d1, [x8, #0x28]
00000000001cc2b4	str	q1, [sp, #0x30]
00000000001cc2b8	fdiv	d0, d0, d1
00000000001cc2bc	fabs	d0, d0
00000000001cc2c0	fcvtzs	w8, d0
00000000001cc2c4	cmp	w8, #0x1
00000000001cc2c8	csinc	w22, w8, wzr, gt
00000000001cc2cc	stp	xzr, xzr, [sp, #0xd0]
00000000001cc2d0	ldr	x8, [x19]
00000000001cc2d4	ldr	x9, [x8, #0x458]
00000000001cc2d8	sub	x8, x29, #0xc0
00000000001cc2dc	mov	x0, x19
00000000001cc2e0	blr	x9
00000000001cc2e4	ldur	d8, [x29, #-0xb8]
00000000001cc2e8	ldr	x8, [x19]
00000000001cc2ec	ldr	x9, [x8, #0x1f8]
00000000001cc2f0	add	x8, sp, #0x90
00000000001cc2f4	mov	x0, x19
00000000001cc2f8	blr	x9
00000000001cc2fc	ldr	d9, [sp, #0x98]
00000000001cc300	ldr	x8, [x19]
00000000001cc304	ldr	x9, [x8, #0x458]
00000000001cc308	add	x8, sp, #0x70
00000000001cc30c	mov	x0, x19
00000000001cc310	blr	x9
00000000001cc314	ldr	d10, [sp, #0x70]
00000000001cc318	ldr	x8, [x19]
00000000001cc31c	ldr	x9, [x8, #0x1f8]
00000000001cc320	add	x8, sp, #0x58
00000000001cc324	mov	x0, x19
00000000001cc328	blr	x9
00000000001cc32c	fsub	d0, d8, d9
00000000001cc330	ldr	d1, [sp, #0x58]
00000000001cc334	fsub	d1, d10, d1
00000000001cc338	bl	0x575b54 ; symbol stub for: _atan2
00000000001cc33c	bl	0x575aac ; symbol stub for: ___sincos_stret
00000000001cc340	movi	d2, #0000000000000000
00000000001cc344	fmadd	d8, d1, d2, d0
00000000001cc348	fnmsub	d9, d1, d2, d0
00000000001cc34c	adrp	x8, 959 ; 0x58b000
00000000001cc350	ldr	q2, [x8, #0xf00]
00000000001cc354	fmul.2d	v0, v2, v0[0]
00000000001cc358	str	q0, [sp, #0x20]
00000000001cc35c	mov	d0, v0[1]
00000000001cc360	fsub	d10, d1, d0
00000000001cc364	stp	d10, d8, [sp, #0xb0]
00000000001cc368	str	q1, [sp, #0x40]
00000000001cc36c	fadd	d11, d1, d0
00000000001cc370	stp	d9, d11, [sp, #0xc0]
00000000001cc374	ldr	x8, [x19]
00000000001cc378	ldr	x9, [x8, #0x1f8]
00000000001cc37c	sub	x8, x29, #0xc0
00000000001cc380	mov	x0, x19
00000000001cc384	blr	x9
00000000001cc388	ldr	x8, [x19]
00000000001cc38c	ldr	x9, [x8, #0x448]
00000000001cc390	add	x8, sp, #0x90
00000000001cc394	mov	x0, x19
00000000001cc398	blr	x9
00000000001cc39c	ldur	q1, [x29, #-0xc0]
00000000001cc3a0	ldr	q0, [sp, #0x90]
00000000001cc3a4	stp	q0, q1, [sp]
00000000001cc3a8	ldr	x8, [x19]
00000000001cc3ac	ldr	x9, [x8, #0x450]
00000000001cc3b0	add	x8, sp, #0x70
00000000001cc3b4	mov	x0, x19
00000000001cc3b8	blr	x9
00000000001cc3bc	mov	w23, #0x0
00000000001cc3c0	movi.2d	v0, #0000000000000000
00000000001cc3c4	ldr	q1, [sp, #0x40]
00000000001cc3c8	ldr	q2, [sp, #0x20]
00000000001cc3cc	fmla.2d	v2, v0, v1[0]
00000000001cc3d0	ldp	q1, q0, [sp]
00000000001cc3d4	fsub.2d	v0, v0, v1
00000000001cc3d8	ldr	q1, [sp, #0x70]
00000000001cc3dc	fadd.2d	v0, v0, v1
00000000001cc3e0	fadd.2d	v0, v2, v0
00000000001cc3e4	str	q0, [sp, #0x20]
00000000001cc3e8	str	q0, [sp, #0xd0]
00000000001cc3ec	ldr	x8, [x21]
00000000001cc3f0	ldr	d12, [x8, #0x68]
00000000001cc3f4	fneg	d13, d12
00000000001cc3f8	ldp	x8, x9, [x20, #0x8]
00000000001cc3fc	movi.2d	v1, #0000000000000000
00000000001cc400	ldr	q0, [sp, #0x30]
00000000001cc404	mov.d	v1[0], v0[0]
00000000001cc408	str	q1, [sp, #0x40]
00000000001cc40c	movi	d14, #0000000000000000
00000000001cc410	cmp	w23, #0x0
00000000001cc414	fcsel	d0, d14, d13, eq
00000000001cc418	tst	w23, #0x1
00000000001cc41c	fcsel	d1, d0, d12, eq
00000000001cc420	cmp	x8, x9
00000000001cc424	b.eq	0x1cc454
00000000001cc428	movi.2d	v0, #0000000000000000
00000000001cc42c	mov.d	v0[0], v1[0]
00000000001cc430	ldr	q1, [x8]
00000000001cc434	fadd.2d	v1, v0, v1
00000000001cc438	str	q1, [x8]
00000000001cc43c	ldr	d1, [x8, #0x10]
00000000001cc440	fadd	d1, d1, d14
00000000001cc444	str	d1, [x8, #0x10]
00000000001cc448	add	x8, x8, #0x18
00000000001cc44c	cmp	x8, x9
00000000001cc450	b.ne	0x1cc430
00000000001cc454	add	x2, sp, #0xb0
00000000001cc458	mov	x0, x19
00000000001cc45c	mov	x1, x20
00000000001cc460	mov	w3, #0x0
00000000001cc464	bl	__ZNK14CDBioShapeBase8AddShapeERK10ShapeDescrRKN2cs16MatrixTemplate2DIdEEb
00000000001cc468	ldp	x8, x9, [x20, #0x8]
00000000001cc46c	cmp	x8, x9
00000000001cc470	ldr	q1, [sp, #0x40]
00000000001cc474	b.eq	0x1cc4a0
00000000001cc478	mov	x10, x8
00000000001cc47c	ldr	q0, [x10]
00000000001cc480	fadd.2d	v0, v1, v0
00000000001cc484	str	q0, [x10]
00000000001cc488	ldr	d0, [x10, #0x10]
00000000001cc48c	fadd	d0, d0, d14
00000000001cc490	str	d0, [x10, #0x10]
00000000001cc494	add	x10, x10, #0x18
00000000001cc498	cmp	x10, x9
00000000001cc49c	b.ne	0x1cc47c
00000000001cc4a0	add	w23, w23, #0x1
00000000001cc4a4	cmp	w23, w22
00000000001cc4a8	b.ne	0x1cc410
00000000001cc4ac	neg	w10, w22
00000000001cc4b0	scvtf	d0, w10
00000000001cc4b4	ldr	q2, [sp, #0x30]
00000000001cc4b8	fmul	d1, d2, d0
00000000001cc4bc	fmadd	d0, d0, d2, d13
00000000001cc4c0	tst	w22, #0x1
00000000001cc4c4	fcsel	d1, d0, d1, eq
00000000001cc4c8	cmp	x8, x9
00000000001cc4cc	b.eq	0x1cc500
00000000001cc4d0	movi.2d	v0, #0000000000000000
00000000001cc4d4	mov.d	v0[0], v1[0]
00000000001cc4d8	movi	d1, #0000000000000000
00000000001cc4dc	ldr	q2, [x8]
00000000001cc4e0	fadd.2d	v2, v0, v2
00000000001cc4e4	str	q2, [x8]
00000000001cc4e8	ldr	d2, [x8, #0x10]
00000000001cc4ec	fadd	d2, d2, d1
00000000001cc4f0	str	d2, [x8, #0x10]
00000000001cc4f4	add	x8, x8, #0x18
00000000001cc4f8	cmp	x8, x9
00000000001cc4fc	b.ne	0x1cc4dc
00000000001cc500	mov	x0, x20
00000000001cc504	mov	w1, #0x0
00000000001cc508	mov	w2, #0x1
00000000001cc50c	bl	__ZN10ShapeDescr4FlipEbb
00000000001cc510	mov	w21, #0x0
00000000001cc514	ldp	x8, x9, [x20, #0x8]
00000000001cc518	movi.2d	v1, #0000000000000000
00000000001cc51c	ldr	q0, [sp, #0x30]
00000000001cc520	mov.d	v1[0], v0[0]
00000000001cc524	str	q1, [sp, #0x40]
00000000001cc528	movi	d14, #0000000000000000
00000000001cc52c	tst	w21, #0x1
00000000001cc530	fcsel	d1, d12, d13, eq
00000000001cc534	cmp	x8, x9
00000000001cc538	b.eq	0x1cc568
00000000001cc53c	movi.2d	v0, #0000000000000000
00000000001cc540	mov.d	v0[0], v1[0]
00000000001cc544	ldr	q1, [x8]
00000000001cc548	fadd.2d	v1, v0, v1
00000000001cc54c	str	q1, [x8]
00000000001cc550	ldr	d1, [x8, #0x10]
00000000001cc554	fadd	d1, d1, d14
00000000001cc558	str	d1, [x8, #0x10]
00000000001cc55c	add	x8, x8, #0x18
00000000001cc560	cmp	x8, x9
00000000001cc564	b.ne	0x1cc544
00000000001cc568	add	x2, sp, #0xb0
00000000001cc56c	mov	x0, x19
; ... (truncated 80 instructions)
```

### `CDGraphicDNA::DrawShapes(CwPortBase&) const`

- **符号原名**：`__ZNK12CDGraphicDNA10DrawShapesER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：160 行

```asm
00000000001ce000	sub	sp, sp, #0x70
00000000001ce004	stp	x28, x27, [sp, #0x10]
00000000001ce008	stp	x26, x25, [sp, #0x20]
00000000001ce00c	stp	x24, x23, [sp, #0x30]
00000000001ce010	stp	x22, x21, [sp, #0x40]
00000000001ce014	stp	x20, x19, [sp, #0x50]
00000000001ce018	stp	x29, x30, [sp, #0x60]
00000000001ce01c	add	x29, sp, #0x60
00000000001ce020	ldrb	w8, [x0, #0x3c]
00000000001ce024	cbz	w8, 0x1ce260
00000000001ce028	mov	x19, x1
00000000001ce02c	mov	x20, x0
00000000001ce030	ldr	x8, [x0]
00000000001ce034	ldr	x8, [x8, #0xb8]
00000000001ce038	blr	x8
00000000001ce03c	ldp	x24, x8, [x20, #0x170]
00000000001ce040	cmp	x24, x8
00000000001ce044	b.eq	0x1ce260
00000000001ce048	lsl	x25, x24, #29
00000000001ce04c	mov	x26, #0x100000000
00000000001ce050	mov	x27, x24
00000000001ce054	ldr	x9, [x20, #0x170]
00000000001ce058	sub	x10, x24, x9
00000000001ce05c	asr	x28, x10, #3
00000000001ce060	sub	x8, x8, x9
00000000001ce064	asr	x8, x8, #3
00000000001ce068	lsr	x21, x8, #1
00000000001ce06c	ldr	x22, [x27]
00000000001ce070	sub	x8, x25, x9, lsl #29
00000000001ce074	ldrsw	x9, [x20, #0x1f8]
00000000001ce078	udiv	x10, x21, x9
00000000001ce07c	msub	x10, x10, x9, x21
00000000001ce080	cmp	x10, #0x0
00000000001ce084	cinc	w10, w28, eq
00000000001ce088	cmp	x21, x8, asr #32
00000000001ce08c	csel	w8, w28, w10, hi
00000000001ce090	sdiv	w10, w8, w9
00000000001ce094	msub	w8, w10, w9, w8
00000000001ce098	lsl	w8, w8, #16
00000000001ce09c	str	w8, [x22, #0x2c]
00000000001ce0a0	mov	x0, x22
00000000001ce0a4	mov	w1, #0x1
00000000001ce0a8	bl	__ZN8CDSpline9SetClosedEb
00000000001ce0ac	ldr	x8, [x20]
00000000001ce0b0	ldr	x8, [x8, #0x500]
00000000001ce0b4	mov	x0, x20
00000000001ce0b8	blr	x8
00000000001ce0bc	mov	x1, x0
00000000001ce0c0	mov	x0, x22
00000000001ce0c4	bl	__ZN8CDSpline9SetDashedEb
00000000001ce0c8	ldr	x8, [x20]
00000000001ce0cc	ldr	x8, [x8, #0x4f8]
00000000001ce0d0	mov	x0, x20
00000000001ce0d4	blr	x8
00000000001ce0d8	mov	x1, x0
00000000001ce0dc	mov	x0, x22
00000000001ce0e0	bl	__ZN8CDSpline7SetBoldEb
00000000001ce0e4	ldr	x8, [x20]
00000000001ce0e8	ldr	x8, [x8, #0x508]
00000000001ce0ec	mov	x0, x20
00000000001ce0f0	blr	x8
00000000001ce0f4	mov	x1, x0
00000000001ce0f8	mov	x0, x22
00000000001ce0fc	bl	__ZN8CDSpline9SetFilledEb
00000000001ce100	ldr	x8, [x20]
00000000001ce104	ldr	x8, [x8, #0x510]
00000000001ce108	mov	x0, x20
00000000001ce10c	blr	x8
00000000001ce110	mov	x1, x0
00000000001ce114	mov	x0, x22
00000000001ce118	bl	__ZN8CDSpline9SetShadedEb
00000000001ce11c	ldrsh	w1, [x22, #0x2e]
00000000001ce120	mov	x8, sp
00000000001ce124	mov	x0, x20
00000000001ce128	bl	__ZNK12CDGraphicDNA13GetHelixColorEi
00000000001ce12c	ldr	x8, [x22]
00000000001ce130	ldr	x8, [x8, #0x318]
00000000001ce134	mov	x1, sp
00000000001ce138	mov	x0, x22
00000000001ce13c	blr	x8
00000000001ce140	ldr	x8, [x20]
00000000001ce144	ldr	x8, [x8, #0x518]
00000000001ce148	mov	x0, x20
00000000001ce14c	blr	x8
00000000001ce150	cbz	w0, 0x1ce1b0
00000000001ce154	cmp	x28, x21
00000000001ce158	b.hs	0x1ce174
00000000001ce15c	ldrsh	w1, [x22, #0x2e]
00000000001ce160	mov	x8, sp
00000000001ce164	mov	x0, x20
00000000001ce168	bl	__ZNK12CDGraphicDNA13GetHelixColorEi
00000000001ce16c	mov	w23, #0x1e
00000000001ce170	b	0x1ce188
00000000001ce174	mov	x0, sp
00000000001ce178	adrp	x1, 962 ; 0x590000
00000000001ce17c	add	x1, x1, #0xfe
00000000001ce180	bl	__ZN7CDColorC1ERK8RGBColor
00000000001ce184	mov	w23, #0x64
00000000001ce188	ldr	x8, [x22]
00000000001ce18c	ldr	x8, [x8, #0x318]
00000000001ce190	mov	x1, sp
00000000001ce194	mov	x0, x22
00000000001ce198	blr	x8
00000000001ce19c	mov	x0, x22
00000000001ce1a0	mov	x1, x23
00000000001ce1a4	bl	__ZN8CDSpline14SetFadePercentEi
00000000001ce1a8	cmp	x28, x21
00000000001ce1ac	b.hs	0x1ce1c8
00000000001ce1b0	ldr	x8, [x22]
00000000001ce1b4	ldr	x8, [x8, #0x240]
00000000001ce1b8	mov	x0, x22
00000000001ce1bc	mov	x1, x19
00000000001ce1c0	blr	x8
00000000001ce1c4	b	0x1ce248
00000000001ce1c8	mov	x0, x22
00000000001ce1cc	mov	w1, #0x1
00000000001ce1d0	bl	__ZN8CDSpline9SetFilledEb
00000000001ce1d4	ldr	x8, [x22]
00000000001ce1d8	ldr	x8, [x8, #0x240]
00000000001ce1dc	mov	x0, x22
00000000001ce1e0	mov	x1, x19
00000000001ce1e4	blr	x8
00000000001ce1e8	mov	x0, x22
00000000001ce1ec	mov	w1, #0x0
00000000001ce1f0	bl	__ZN8CDSpline9SetFilledEb
00000000001ce1f4	ldrsh	w1, [x22, #0x2e]
00000000001ce1f8	mov	x8, sp
00000000001ce1fc	mov	x0, x20
00000000001ce200	bl	__ZNK12CDGraphicDNA13GetHelixColorEi
00000000001ce204	ldr	x8, [x22]
00000000001ce208	ldr	x8, [x8, #0x318]
00000000001ce20c	mov	x1, sp
00000000001ce210	mov	x0, x22
00000000001ce214	blr	x8
00000000001ce218	ldr	x8, [x22]
00000000001ce21c	ldr	x8, [x8, #0x240]
00000000001ce220	mov	x0, x22
00000000001ce224	mov	x1, x19
00000000001ce228	blr	x8
00000000001ce22c	ldr	x8, [x20]
00000000001ce230	ldr	x8, [x8, #0x508]
00000000001ce234	mov	x0, x20
00000000001ce238	blr	x8
00000000001ce23c	mov	x1, x0
00000000001ce240	mov	x0, x22
00000000001ce244	bl	__ZN8CDSpline9SetFilledEb
00000000001ce248	add	x27, x27, #0x8
00000000001ce24c	ldr	x8, [x20, #0x178]
00000000001ce250	add	x25, x25, x26
00000000001ce254	add	x24, x24, #0x8
00000000001ce258	cmp	x27, x8
00000000001ce25c	b.ne	0x1ce054
00000000001ce260	ldp	x29, x30, [sp, #0x60]
00000000001ce264	ldp	x20, x19, [sp, #0x50]
00000000001ce268	ldp	x22, x21, [sp, #0x40]
00000000001ce26c	ldp	x24, x23, [sp, #0x30]
00000000001ce270	ldp	x26, x25, [sp, #0x20]
00000000001ce274	ldp	x28, x27, [sp, #0x10]
00000000001ce278	add	sp, sp, #0x70
00000000001ce27c	ret
```

### `CDGraphicDNA::CDGraphicDNA(Page const*, CDXBioShapeType)`

- **符号原名**：`__ZN12CDGraphicDNAC2EPK4Page15CDXBioShapeType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：147 行

```asm
00000000001cb0ec	stp	x26, x25, [sp, #-0x50]!
00000000001cb0f0	stp	x24, x23, [sp, #0x10]
00000000001cb0f4	stp	x22, x21, [sp, #0x20]
00000000001cb0f8	stp	x20, x19, [sp, #0x30]
00000000001cb0fc	stp	x29, x30, [sp, #0x40]
00000000001cb100	add	x29, sp, #0x40
00000000001cb104	mov	x19, x0
00000000001cb108	bl	__ZN14CDBioShapeBaseC2EPK4Page15CDXBioShapeType
00000000001cb10c	adrp	x8, 1217 ; 0x68c000
00000000001cb110	add	x8, x8, #0x378
00000000001cb114	str	x8, [x0]
00000000001cb118	add	x20, x0, #0x1e0
00000000001cb11c	stp	xzr, xzr, [x0, #0x1e8]
00000000001cb120	str	xzr, [x0, #0x1e0]
00000000001cb124	add	x21, x0, #0x1c0
00000000001cb128	mov	x0, x21
00000000001cb12c	mov	w1, #0x4
00000000001cb130	bl	__ZNSt3__16vectorI8CDPParamNS_9allocatorIS1_EEE6resizeEm
00000000001cb134	ldr	x8, [x19]
00000000001cb138	ldr	x8, [x8, #0x50]
00000000001cb13c	mov	x0, x19
00000000001cb140	mov	w1, #0x805
00000000001cb144	blr	x8
00000000001cb148	bl	__ZNK9CDVariant8AsDoubleEv
00000000001cb14c	ldr	x8, [x21]
00000000001cb150	adrp	x9, 956 ; 0x587000
00000000001cb154	ldr	d1, [x9, #0x6e8]
00000000001cb158	fmul	d1, d0, d1
00000000001cb15c	str	d1, [x8, #0x10]
00000000001cb160	str	d1, [x8, #0x30]
00000000001cb164	str	d1, [x8, #0x50]
00000000001cb168	fcmp	d1, d0
00000000001cb16c	fmov	d2, d1
00000000001cb170	b.gt	0x1cb180
00000000001cb174	ldr	d2, [x8, #0x18]
00000000001cb178	fcmp	d2, d0
00000000001cb17c	fcsel	d2, d2, d0, mi
00000000001cb180	str	d2, [x8, #0x8]
00000000001cb184	adrp	x9, 965 ; 0x590000
00000000001cb188	ldr	d2, [x9]
00000000001cb18c	fmul	d2, d0, d2
00000000001cb190	fcmp	d1, d2
00000000001cb194	fmov	d3, d1
00000000001cb198	b.gt	0x1cb1a8
00000000001cb19c	ldr	d3, [x8, #0x38]
00000000001cb1a0	fcmp	d3, d2
00000000001cb1a4	fcsel	d3, d3, d2, mi
00000000001cb1a8	str	d3, [x8, #0x28]
00000000001cb1ac	fmov	d2, #0.25000000
00000000001cb1b0	fmul	d0, d0, d2
00000000001cb1b4	fcmp	d1, d0
00000000001cb1b8	b.gt	0x1cb1c8
00000000001cb1bc	ldr	d1, [x8, #0x58]
00000000001cb1c0	fcmp	d1, d0
00000000001cb1c4	fcsel	d1, d1, d0, mi
00000000001cb1c8	str	d1, [x8, #0x48]
00000000001cb1cc	ldr	d1, [x8, #0x70]
00000000001cb1d0	fcmp	d1, d0
00000000001cb1d4	b.gt	0x1cb1e4
00000000001cb1d8	ldr	d1, [x8, #0x78]
00000000001cb1dc	fcmp	d1, d0
00000000001cb1e0	fcsel	d1, d1, d0, mi
00000000001cb1e4	str	d1, [x8, #0x68]
00000000001cb1e8	mov	w8, #0x2
00000000001cb1ec	str	w8, [x19, #0x1f8]
00000000001cb1f0	add	x21, x19, #0x1f0
00000000001cb1f4	mov	x23, #0x7ffffffffffffff8
00000000001cb1f8	mov	x24, #0x1fffffffffffffff
00000000001cb1fc	ldp	x9, x8, [x19, #0x1e0]
00000000001cb200	sub	x8, x8, x9
00000000001cb204	ldrsw	x9, [x19, #0x1f8]
00000000001cb208	cmp	x9, x8, asr #3
00000000001cb20c	b.ls	0x1cb2d0
00000000001cb210	mov	w0, #0x1c0
00000000001cb214	bl	0x5759bc ; symbol stub for: __Znwm
00000000001cb218	mov	x22, x0
00000000001cb21c	ldr	x1, [x19, #0x70]
00000000001cb220	bl	__ZN8CDSplineC1EPK4Page
00000000001cb224	ldp	x8, x9, [x19, #0x1e8]
00000000001cb228	cmp	x8, x9
00000000001cb22c	b.eq	0x1cb23c
00000000001cb230	str	x22, [x8], #0x8
00000000001cb234	str	x8, [x19, #0x1e8]
00000000001cb238	b	0x1cb2c0
00000000001cb23c	ldr	x9, [x20]
00000000001cb240	sub	x8, x8, x9
00000000001cb244	asr	x25, x8, #3
00000000001cb248	add	x9, x25, #0x1
00000000001cb24c	lsr	x10, x9, #61
00000000001cb250	cbnz	x10, 0x1cb2ec
00000000001cb254	asr	x10, x8, #2
00000000001cb258	cmp	x10, x9
00000000001cb25c	csel	x9, x10, x9, hi
00000000001cb260	cmp	x8, x23
00000000001cb264	csel	x1, x9, x24, lo
00000000001cb268	cbz	x1, 0x1cb278
00000000001cb26c	mov	x0, x21
00000000001cb270	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP8CDSplineEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000001cb274	b	0x1cb27c
00000000001cb278	mov	x0, #0x0
00000000001cb27c	add	x9, x0, x25, lsl #3
00000000001cb280	mov	x10, x9
00000000001cb284	str	x22, [x10], #0x8
00000000001cb288	ldp	x11, x8, [x19, #0x1e0]
00000000001cb28c	cmp	x8, x11
00000000001cb290	b.eq	0x1cb2a8
00000000001cb294	ldr	x12, [x8, #-0x8]!
00000000001cb298	str	x12, [x9, #-0x8]!
00000000001cb29c	cmp	x8, x11
00000000001cb2a0	b.ne	0x1cb294
00000000001cb2a4	ldr	x8, [x20]
00000000001cb2a8	add	x11, x0, x1, lsl #3
00000000001cb2ac	stp	x9, x10, [x19, #0x1e0]
00000000001cb2b0	str	x11, [x19, #0x1f0]
00000000001cb2b4	cbz	x8, 0x1cb2c0
00000000001cb2b8	mov	x0, x8
00000000001cb2bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001cb2c0	mov	x0, x22
00000000001cb2c4	mov	x1, x19
00000000001cb2c8	bl	__ZN8CDObject9SetParentEPS_
00000000001cb2cc	b	0x1cb1fc
00000000001cb2d0	mov	x0, x19
00000000001cb2d4	ldp	x29, x30, [sp, #0x40]
00000000001cb2d8	ldp	x20, x19, [sp, #0x30]
00000000001cb2dc	ldp	x22, x21, [sp, #0x20]
00000000001cb2e0	ldp	x24, x23, [sp, #0x10]
00000000001cb2e4	ldp	x26, x25, [sp], #0x50
00000000001cb2e8	ret
00000000001cb2ec	mov	x0, x20
00000000001cb2f0	bl	__ZNKSt3__16vectorIP8CDSplineNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
00000000001cb2f4	brk	#0x1
00000000001cb2f8	b	0x1cb314
00000000001cb2fc	b	0x1cb314
00000000001cb300	b	0x1cb314
00000000001cb304	mov	x21, x0
00000000001cb308	mov	x0, x22
00000000001cb30c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001cb310	b	0x1cb318
00000000001cb314	mov	x21, x0
00000000001cb318	ldr	x0, [x20]
00000000001cb31c	cbz	x0, 0x1cb328
00000000001cb320	str	x0, [x19, #0x1e8]
00000000001cb324	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001cb328	mov	x0, x19
00000000001cb32c	bl	__ZN14CDBioShapeBaseD2Ev
00000000001cb330	mov	x0, x21
00000000001cb334	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGraphicDNA::GetSubObjectHit(cs::PointTemplate3D<double> const&) const`

- **符号原名**：`__ZNK12CDGraphicDNA15GetSubObjectHitERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：102 行

```asm
00000000001ce288	sub	sp, sp, #0x60
00000000001ce28c	stp	d9, d8, [sp, #0x20]
00000000001ce290	stp	x22, x21, [sp, #0x30]
00000000001ce294	stp	x20, x19, [sp, #0x40]
00000000001ce298	stp	x29, x30, [sp, #0x50]
00000000001ce29c	add	x29, sp, #0x50
00000000001ce2a0	mov	x19, x1
00000000001ce2a4	mov	x20, x0
00000000001ce2a8	bl	__ZNK14CDBioShapeBase15GetSubObjectHitERKN2cs15PointTemplate3DIdEE
00000000001ce2ac	mov	x21, x0
00000000001ce2b0	cbnz	w0, 0x1ce3e8
00000000001ce2b4	ldr	x8, [x20]
00000000001ce2b8	ldr	x9, [x8, #0x1d0]
00000000001ce2bc	mov	x8, sp
00000000001ce2c0	mov	x0, x20
00000000001ce2c4	blr	x9
00000000001ce2c8	ldr	d0, [x19]
00000000001ce2cc	ldr	d1, [sp, #0x8]
00000000001ce2d0	adrp	x8, 954 ; 0x588000
00000000001ce2d4	ldr	d8, [x8, #0x3a0]
00000000001ce2d8	fadd	d2, d0, d8
00000000001ce2dc	fcmp	d1, d2
00000000001ce2e0	b.hi	0x1ce3e4
00000000001ce2e4	ldr	d1, [sp, #0x18]
00000000001ce2e8	fadd	d1, d1, d8
00000000001ce2ec	fcmp	d1, d0
00000000001ce2f0	b.le	0x1ce3e4
00000000001ce2f4	ldr	d0, [x19, #0x8]
00000000001ce2f8	ldr	d1, [sp]
00000000001ce2fc	fadd	d2, d0, d8
00000000001ce300	fcmp	d1, d2
00000000001ce304	b.hi	0x1ce3e4
00000000001ce308	ldr	d1, [sp, #0x10]
00000000001ce30c	fadd	d1, d1, d8
00000000001ce310	fcmp	d1, d0
00000000001ce314	b.le	0x1ce3e4
00000000001ce318	ldp	x22, x8, [x20, #0x170]
00000000001ce31c	cmp	x22, x8
00000000001ce320	b.eq	0x1ce3e4
00000000001ce324	mov	w21, #0x0
00000000001ce328	ldr	x0, [x22]
00000000001ce32c	ldr	x8, [x0]
00000000001ce330	ldr	x9, [x8, #0x1d0]
00000000001ce334	mov	x8, sp
00000000001ce338	blr	x9
00000000001ce33c	ldr	d0, [x19]
00000000001ce340	ldr	d1, [sp, #0x8]
00000000001ce344	fadd	d2, d0, d8
00000000001ce348	fcmp	d1, d2
00000000001ce34c	b.hi	0x1ce3d0
00000000001ce350	ldr	d1, [sp, #0x18]
00000000001ce354	fadd	d1, d1, d8
00000000001ce358	fcmp	d1, d0
00000000001ce35c	b.le	0x1ce3d0
00000000001ce360	ldr	d0, [x19, #0x8]
00000000001ce364	ldr	d1, [sp]
00000000001ce368	fadd	d2, d0, d8
00000000001ce36c	fcmp	d1, d2
00000000001ce370	b.hi	0x1ce3d0
00000000001ce374	ldr	d1, [sp, #0x10]
00000000001ce378	fadd	d1, d1, d8
00000000001ce37c	fcmp	d1, d0
00000000001ce380	b.le	0x1ce3d0
00000000001ce384	mov	x0, x20
00000000001ce388	bl	__ZNK8CDObject8GetScaleEv
00000000001ce38c	mov	x1, x0
00000000001ce390	mov	x0, sp
00000000001ce394	bl	__ZN6CwPolyC1EPK8DocScale
00000000001ce398	ldr	x0, [x22]
00000000001ce39c	mov	x1, sp
00000000001ce3a0	bl	__ZNK8CDSpline6AsPolyER6CwPoly
00000000001ce3a4	ldp	d0, d1, [x19]
00000000001ce3a8	mov	x0, sp
00000000001ce3ac	bl	__ZNK6CwPoly8IsInsideEdd
00000000001ce3b0	cbz	w0, 0x1ce3c0
00000000001ce3b4	ldr	x8, [x22]
00000000001ce3b8	ldr	w8, [x8, #0x2c]
00000000001ce3bc	orr	w21, w8, w21
00000000001ce3c0	ldr	x0, [sp]
00000000001ce3c4	cbz	x0, 0x1ce3d0
00000000001ce3c8	str	x0, [sp, #0x8]
00000000001ce3cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ce3d0	add	x22, x22, #0x8
00000000001ce3d4	ldr	x8, [x20, #0x178]
00000000001ce3d8	cmp	x22, x8
00000000001ce3dc	b.ne	0x1ce328
00000000001ce3e0	b	0x1ce3e8
00000000001ce3e4	mov	w21, #0x0
00000000001ce3e8	mov	x0, x21
00000000001ce3ec	ldp	x29, x30, [sp, #0x50]
00000000001ce3f0	ldp	x20, x19, [sp, #0x40]
00000000001ce3f4	ldp	x22, x21, [sp, #0x30]
00000000001ce3f8	ldp	d9, d8, [sp, #0x20]
00000000001ce3fc	add	sp, sp, #0x60
00000000001ce400	ret
00000000001ce404	mov	x19, x0
00000000001ce408	ldr	x0, [sp]
00000000001ce40c	cbz	x0, 0x1ce418
00000000001ce410	str	x0, [sp, #0x8]
00000000001ce414	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ce418	mov	x0, x19
00000000001ce41c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGraphicDNA::SetColor(CDColor const&)`

- **符号原名**：`__ZN12CDGraphicDNA8SetColorERK7CDColor`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：94 行

```asm
00000000001cb870	sub	sp, sp, #0x40
00000000001cb874	stp	x22, x21, [sp, #0x10]
00000000001cb878	stp	x20, x19, [sp, #0x20]
00000000001cb87c	stp	x29, x30, [sp, #0x30]
00000000001cb880	add	x29, sp, #0x30
00000000001cb884	mov	x20, x1
00000000001cb888	mov	x19, x0
00000000001cb88c	bl	__ZNK8CDObject9IsUndoingEv
00000000001cb890	tbnz	w0, #0x0, 0x1cb994
00000000001cb894	ldr	x8, [x19]
00000000001cb898	ldr	x8, [x8, #0xd8]
00000000001cb89c	mov	x0, x19
00000000001cb8a0	blr	x8
00000000001cb8a4	ldr	x8, [x0, #0x10]
00000000001cb8a8	cbz	x8, 0x1cb994
00000000001cb8ac	ldr	x8, [x19]
00000000001cb8b0	ldr	x8, [x8, #0xd8]
00000000001cb8b4	mov	x0, x19
00000000001cb8b8	blr	x8
00000000001cb8bc	ldr	x21, [x0]
00000000001cb8c0	ldr	x8, [x19]
00000000001cb8c4	ldr	x8, [x8, #0xd8]
00000000001cb8c8	mov	x0, x19
00000000001cb8cc	blr	x8
00000000001cb8d0	add	x8, x0, #0x8
00000000001cb8d4	cmp	x21, x8
00000000001cb8d8	b.eq	0x1cb938
00000000001cb8dc	ldrsh	w1, [x21, #0x1e]
00000000001cb8e0	mov	x0, x19
00000000001cb8e4	mov	x2, x20
00000000001cb8e8	bl	__ZN12CDGraphicDNA13SetHelixColorEiRK7CDColor
00000000001cb8ec	ldr	x8, [x21, #0x8]
00000000001cb8f0	cbz	x8, 0x1cb904
00000000001cb8f4	mov	x22, x8
00000000001cb8f8	ldr	x8, [x8]
00000000001cb8fc	cbnz	x8, 0x1cb8f4
00000000001cb900	b	0x1cb918
00000000001cb904	ldr	x22, [x21, #0x10]
00000000001cb908	ldr	x8, [x22]
00000000001cb90c	cmp	x8, x21
00000000001cb910	mov	x21, x22
00000000001cb914	b.ne	0x1cb904
00000000001cb918	ldr	x8, [x19]
00000000001cb91c	ldr	x8, [x8, #0xd8]
00000000001cb920	mov	x0, x19
00000000001cb924	blr	x8
00000000001cb928	add	x8, x0, #0x8
00000000001cb92c	mov	x21, x22
00000000001cb930	cmp	x22, x8
00000000001cb934	b.ne	0x1cb8dc
00000000001cb938	ldr	x8, [x19, #0x70]
00000000001cb93c	add	x0, x8, #0xc8
00000000001cb940	str	x19, [sp, #0x8]
00000000001cb944	add	x1, sp, #0x8
00000000001cb948	bl	__ZNSt3__16__treeIP8CDObject6CDlessNS_9allocatorIS2_EEE4findIS2_EENS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000001cb94c	ldr	x8, [x19, #0x70]
00000000001cb950	add	x8, x8, #0xd0
00000000001cb954	cmp	x8, x0
00000000001cb958	b.eq	0x1cb9d4
00000000001cb95c	ldr	x8, [x19]
00000000001cb960	ldr	x8, [x8, #0x1c0]
00000000001cb964	mov	x0, x19
00000000001cb968	blr	x8
00000000001cb96c	ldr	x8, [x19, #0x70]
00000000001cb970	add	x0, x8, #0x518
00000000001cb974	bl	__ZNK12CdAllObjects18InvalidateDocumentEv
00000000001cb978	ldr	x8, [x19, #0x70]
00000000001cb97c	add	x0, x8, #0x2b8
00000000001cb980	bl	__ZNK13CdLassoedOnly18InvalidateDocumentEv
00000000001cb984	ldr	x8, [x19, #0x70]
00000000001cb988	add	x0, x8, #0x760
00000000001cb98c	bl	__ZNK13CdStatusStyle10InvalidateEv
00000000001cb990	b	0x1cb9d4
00000000001cb994	mov	x0, x19
00000000001cb998	mov	x1, x20
00000000001cb99c	bl	__ZN8CDObject8SetColorERK7CDColor
00000000001cb9a0	ldp	x9, x8, [x19, #0x1e0]
00000000001cb9a4	cmp	x8, x9
00000000001cb9a8	b.eq	0x1cb9d4
00000000001cb9ac	mov	x21, #0x0
00000000001cb9b0	mov	x0, x19
00000000001cb9b4	mov	x1, x21
00000000001cb9b8	mov	x2, x20
00000000001cb9bc	bl	__ZN12CDGraphicDNA13SetHelixColorEiRK7CDColor
00000000001cb9c0	add	x21, x21, #0x1
00000000001cb9c4	ldp	x9, x8, [x19, #0x1e0]
00000000001cb9c8	sub	x8, x8, x9
00000000001cb9cc	cmp	x21, x8, asr #3
00000000001cb9d0	b.lo	0x1cb9b0
00000000001cb9d4	ldp	x29, x30, [sp, #0x30]
00000000001cb9d8	ldp	x20, x19, [sp, #0x20]
00000000001cb9dc	ldp	x22, x21, [sp, #0x10]
00000000001cb9e0	add	sp, sp, #0x40
00000000001cb9e4	ret
```

### `CDGraphicDNA::UpdateCursor(short&, ToolID, short, cs::PointTemplate3D<double> const&, bool, bool) const`

- **符号原名**：`__ZNK12CDGraphicDNA12UpdateCursorERs6ToolIDsRKN2cs15PointTemplate3DIdEEbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：76 行

```asm
00000000001cba38	sub	sp, sp, #0x60
00000000001cba3c	stp	x22, x21, [sp, #0x30]
00000000001cba40	stp	x20, x19, [sp, #0x40]
00000000001cba44	stp	x29, x30, [sp, #0x50]
00000000001cba48	add	x29, sp, #0x50
00000000001cba4c	mov	x19, x1
00000000001cba50	mov	x20, x0
00000000001cba54	ldr	x8, [x0]
00000000001cba58	ldr	x8, [x8, #0x2c0]
00000000001cba5c	mov	x1, x4
00000000001cba60	blr	x8
00000000001cba64	and	x21, x0, #0xffff
00000000001cba68	cbz	w21, 0x1cbb44
00000000001cba6c	ldr	x8, [x20]
00000000001cba70	ldr	x9, [x8, #0x1f8]
00000000001cba74	add	x8, sp, #0x18
00000000001cba78	mov	x0, x20
00000000001cba7c	blr	x9
00000000001cba80	ldr	x8, [x20]
00000000001cba84	ldr	x8, [x8, #0x5a8]
00000000001cba88	mov	x0, x20
00000000001cba8c	blr	x8
00000000001cba90	ldr	x8, [x20]
00000000001cba94	cmp	w0, #0x0
00000000001cba98	mov	w9, #0x460
00000000001cba9c	mov	w10, #0x458
00000000001cbaa0	csel	x9, x10, x9, ne
00000000001cbaa4	ldr	x9, [x8, x9]
00000000001cbaa8	mov	x8, sp
00000000001cbaac	mov	x0, x20
00000000001cbab0	blr	x9
00000000001cbab4	ldr	x8, [x20, #0x1a8]
00000000001cbab8	mov	w9, #0x30
00000000001cbabc	smaddl	x8, w21, w9, x8
00000000001cbac0	ldur	w20, [x8, #-0x68]
00000000001cbac4	ldp	d1, d0, [sp]
00000000001cbac8	ldp	d3, d2, [sp, #0x18]
00000000001cbacc	fsub	d0, d0, d2
00000000001cbad0	fsub	d1, d1, d3
00000000001cbad4	bl	0x575b54 ; symbol stub for: _atan2
00000000001cbad8	fneg	d1, d0
00000000001cbadc	adrp	x8, 957 ; 0x588000
00000000001cbae0	ldr	d2, [x8, #0x538]
00000000001cbae4	fsub	d3, d2, d0
00000000001cbae8	fcmp	d0, #0.0
00000000001cbaec	fcsel	d0, d3, d1, gt
00000000001cbaf0	adrp	x8, 957 ; 0x588000
00000000001cbaf4	ldr	d1, [x8, #0x548]
00000000001cbaf8	fadd	d0, d0, d1
00000000001cbafc	fadd	d1, d0, d2
00000000001cbb00	fcmp	d0, #0.0
00000000001cbb04	fcsel	d0, d1, d0, mi
00000000001cbb08	adrp	x8, 957 ; 0x588000
00000000001cbb0c	ldr	d1, [x8, #0x558]
00000000001cbb10	fdiv	d0, d0, d1
00000000001cbb14	fcvtzs	w8, d0
00000000001cbb18	add	w8, w20, w8
00000000001cbb1c	negs	w9, w8
00000000001cbb20	and	w8, w8, #0x7
00000000001cbb24	and	w9, w9, #0x7
00000000001cbb28	csneg	w8, w8, w9, mi
00000000001cbb2c	cmp	w8, #0x7
00000000001cbb30	b.hi	0x1cbb4c
00000000001cbb34	adrp	x9, 965 ; 0x590000
00000000001cbb38	add	x9, x9, #0xa0
00000000001cbb3c	ldrh	w8, [x9, w8, sxtw #1]
00000000001cbb40	b	0x1cbb50
00000000001cbb44	mov	w8, #0x2
00000000001cbb48	b	0x1cbb50
00000000001cbb4c	mov	w8, #0x13d
00000000001cbb50	strh	w8, [x19]
00000000001cbb54	ldp	x29, x30, [sp, #0x50]
00000000001cbb58	ldp	x20, x19, [sp, #0x40]
00000000001cbb5c	ldp	x22, x21, [sp, #0x30]
00000000001cbb60	add	sp, sp, #0x60
00000000001cbb64	ret
```

### `CDGraphicDNA::GetSelectedColorSet() const`

- **符号原名**：`__ZNK12CDGraphicDNA19GetSelectedColorSetEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：69 行

```asm
00000000001cbba0	sub	sp, sp, #0x50
00000000001cbba4	stp	x22, x21, [sp, #0x20]
00000000001cbba8	stp	x20, x19, [sp, #0x30]
00000000001cbbac	stp	x29, x30, [sp, #0x40]
00000000001cbbb0	add	x29, sp, #0x40
00000000001cbbb4	mov	x20, x0
00000000001cbbb8	mov	x19, x8
00000000001cbbbc	str	xzr, [x8, #0x10]
00000000001cbbc0	str	xzr, [x8, #0x8]!
00000000001cbbc4	str	x8, [x19]
00000000001cbbc8	ldp	x21, x8, [x0, #0x170]
00000000001cbbcc	cmp	x21, x8
00000000001cbbd0	b.eq	0x1cbc40
00000000001cbbd4	ldr	x8, [x21]
00000000001cbbd8	ldr	w1, [x8, #0x2c]
00000000001cbbdc	ldr	x8, [x20]
00000000001cbbe0	ldr	x8, [x8, #0x80]
00000000001cbbe4	mov	x0, x20
00000000001cbbe8	blr	x8
00000000001cbbec	tbnz	w0, #0x0, 0x1cbc08
00000000001cbbf0	ldr	x8, [x20]
00000000001cbbf4	ldr	x8, [x8, #0xd0]
00000000001cbbf8	mov	x0, x20
00000000001cbbfc	blr	x8
00000000001cbc00	ldr	x8, [x0, #0x10]
00000000001cbc04	cbnz	x8, 0x1cbc2c
00000000001cbc08	ldr	x8, [x21]
00000000001cbc0c	ldrsh	w1, [x8, #0x2e]
00000000001cbc10	add	x8, sp, #0x8
00000000001cbc14	mov	x0, x20
00000000001cbc18	bl	__ZNK12CDGraphicDNA13GetHelixColorEi
00000000001cbc1c	add	x1, sp, #0x8
00000000001cbc20	add	x2, sp, #0x8
00000000001cbc24	mov	x0, x19
00000000001cbc28	bl	__ZNSt3__16__treeI7CDColorNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000001cbc2c	add	x21, x21, #0x8
00000000001cbc30	ldr	x8, [x20, #0x178]
00000000001cbc34	cmp	x21, x8
00000000001cbc38	b.ne	0x1cbbd4
00000000001cbc3c	b	0x1cbc6c
00000000001cbc40	add	x21, sp, #0x8
00000000001cbc44	add	x8, sp, #0x8
00000000001cbc48	mov	x0, x20
00000000001cbc4c	bl	__ZNK8CDObject19GetSelectedColorSetEv
00000000001cbc50	ldr	x1, [sp, #0x8]
00000000001cbc54	add	x2, x21, #0x8
00000000001cbc58	mov	x0, x19
00000000001cbc5c	bl	__ZNSt3__13setI7CDColorNS_4lessIS1_EENS_9allocatorIS1_EEE6insertB8ue170006INS_21__tree_const_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEEEvT_SE_
00000000001cbc60	ldr	x1, [sp, #0x10]
00000000001cbc64	add	x0, sp, #0x8
00000000001cbc68	bl	__ZNSt3__16__treeI7CDColorNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
00000000001cbc6c	ldp	x29, x30, [sp, #0x40]
00000000001cbc70	ldp	x20, x19, [sp, #0x30]
00000000001cbc74	ldp	x22, x21, [sp, #0x20]
00000000001cbc78	add	sp, sp, #0x50
00000000001cbc7c	ret
00000000001cbc80	mov	x20, x0
00000000001cbc84	ldr	x1, [sp, #0x10]
00000000001cbc88	add	x0, sp, #0x8
00000000001cbc8c	bl	__ZNSt3__16__treeI7CDColorNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
00000000001cbc90	b	0x1cbca0
00000000001cbc94	b	0x1cbc9c
00000000001cbc98	b	0x1cbc9c
00000000001cbc9c	mov	x20, x0
00000000001cbca0	ldr	x1, [x19, #0x8]
00000000001cbca4	mov	x0, x19
00000000001cbca8	bl	__ZNSt3__16__treeI7CDColorNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
00000000001cbcac	mov	x0, x20
00000000001cbcb0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGraphicDNA::GetSubObjectsInPolygon(CwPoly const&) const`

- **符号原名**：`__ZNK12CDGraphicDNA22GetSubObjectsInPolygonERK6CwPoly`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：66 行

```asm
00000000001cb3d4	sub	sp, sp, #0x60
00000000001cb3d8	stp	x24, x23, [sp, #0x20]
00000000001cb3dc	stp	x22, x21, [sp, #0x30]
00000000001cb3e0	stp	x20, x19, [sp, #0x40]
00000000001cb3e4	stp	x29, x30, [sp, #0x50]
00000000001cb3e8	add	x29, sp, #0x50
00000000001cb3ec	mov	x21, x1
00000000001cb3f0	mov	x20, x0
00000000001cb3f4	ldr	x8, [x0]
00000000001cb3f8	ldr	x8, [x8, #0xd0]
00000000001cb3fc	blr	x8
00000000001cb400	mov	x19, x0
00000000001cb404	mov	x22, x0
00000000001cb408	ldr	x1, [x22, #0x8]!
00000000001cb40c	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000001cb410	str	x22, [x19]
00000000001cb414	str	xzr, [x19, #0x10]
00000000001cb418	str	xzr, [x22]
00000000001cb41c	strb	wzr, [x19, #0x18]
00000000001cb420	ldr	x8, [x20]
00000000001cb424	ldr	x9, [x8, #0x1d0]
00000000001cb428	mov	x8, sp
00000000001cb42c	mov	x0, x20
00000000001cb430	blr	x9
00000000001cb434	mov	x2, sp
00000000001cb438	mov	x0, x20
00000000001cb43c	mov	x1, x21
00000000001cb440	bl	__ZNK8CDObject11IsInPolygonERK6CwPolyRKN2cs12RectTemplateIdEE
00000000001cb444	tbnz	w0, #0x0, 0x1cb4c0
00000000001cb448	ldr	x23, [x20, #0x170]
00000000001cb44c	ldr	x8, [x20, #0x178]
00000000001cb450	cmp	x23, x8
00000000001cb454	b.eq	0x1cb498
00000000001cb458	ldr	x0, [x23]
00000000001cb45c	ldr	x8, [x0]
00000000001cb460	ldr	x9, [x8, #0x1d0]
00000000001cb464	mov	x8, sp
00000000001cb468	blr	x9
00000000001cb46c	mov	x2, sp
00000000001cb470	mov	x0, x20
00000000001cb474	mov	x1, x21
00000000001cb478	bl	__ZNK8CDObject11IsInPolygonERK6CwPolyRKN2cs12RectTemplateIdEE
00000000001cb47c	cbz	w0, 0x1cb490
00000000001cb480	ldr	x8, [x23]
00000000001cb484	ldr	w1, [x8, #0x2c]
00000000001cb488	mov	x0, x19
00000000001cb48c	bl	__ZN8SubIndex6InsertEi
00000000001cb490	add	x23, x23, #0x8
00000000001cb494	b	0x1cb44c
00000000001cb498	ldr	w8, [x19, #0x10]
00000000001cb49c	ldr	w9, [x20, #0x1f8]
00000000001cb4a0	cmp	w9, w8
00000000001cb4a4	b.ne	0x1cb4c0
00000000001cb4a8	ldr	x1, [x19, #0x8]
00000000001cb4ac	mov	x0, x19
00000000001cb4b0	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000001cb4b4	stp	xzr, xzr, [x19, #0x8]
00000000001cb4b8	str	x22, [x19]
00000000001cb4bc	strb	wzr, [x19, #0x18]
00000000001cb4c0	mov	x0, x19
00000000001cb4c4	ldp	x29, x30, [sp, #0x50]
00000000001cb4c8	ldp	x20, x19, [sp, #0x40]
00000000001cb4cc	ldp	x22, x21, [sp, #0x30]
00000000001cb4d0	ldp	x24, x23, [sp, #0x20]
00000000001cb4d4	add	sp, sp, #0x60
00000000001cb4d8	ret
```

### `CDGraphicDNA::GetStrandBounds(int) const`

- **符号原名**：`__ZNK12CDGraphicDNA15GetStrandBoundsEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：49 行

```asm
00000000001cb588	sub	sp, sp, #0x80
00000000001cb58c	stp	x24, x23, [sp, #0x40]
00000000001cb590	stp	x22, x21, [sp, #0x50]
00000000001cb594	stp	x20, x19, [sp, #0x60]
00000000001cb598	stp	x29, x30, [sp, #0x70]
00000000001cb59c	add	x29, sp, #0x70
00000000001cb5a0	mov	x21, x8
00000000001cb5a4	movi.2d	v0, #0000000000000000
00000000001cb5a8	stp	q0, q0, [x8]
00000000001cb5ac	ldp	x22, x8, [x0, #0x170]
00000000001cb5b0	cmp	x22, x8
00000000001cb5b4	b.eq	0x1cb634
00000000001cb5b8	mov	x19, x1
00000000001cb5bc	mov	x20, x0
00000000001cb5c0	mov	w23, #0x0
00000000001cb5c4	ldr	x9, [x22]
00000000001cb5c8	ldrsh	w9, [x9, #0x2e]
00000000001cb5cc	cmp	w9, w19
00000000001cb5d0	b.ne	0x1cb628
00000000001cb5d4	movi.2d	v0, #0000000000000000
00000000001cb5d8	stp	q0, q0, [sp, #0x20]
00000000001cb5dc	ldr	x0, [x22]
00000000001cb5e0	ldr	x8, [x0]
00000000001cb5e4	ldr	x9, [x8, #0x1d0]
00000000001cb5e8	mov	x8, sp
00000000001cb5ec	blr	x9
00000000001cb5f0	ldp	q0, q1, [sp]
00000000001cb5f4	stp	q0, q1, [sp, #0x20]
00000000001cb5f8	tbz	w23, #0x0, 0x1cb610
00000000001cb5fc	mov	x8, sp
00000000001cb600	add	x1, sp, #0x20
00000000001cb604	mov	x0, x21
00000000001cb608	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
00000000001cb60c	b	0x1cb618
00000000001cb610	ldp	q0, q1, [sp, #0x20]
00000000001cb614	stp	q0, q1, [sp]
00000000001cb618	ldp	q0, q1, [sp]
00000000001cb61c	stp	q0, q1, [x21]
00000000001cb620	ldr	x8, [x20, #0x178]
00000000001cb624	mov	w23, #0x1
00000000001cb628	add	x22, x22, #0x8
00000000001cb62c	cmp	x22, x8
00000000001cb630	b.ne	0x1cb5c4
00000000001cb634	ldp	x29, x30, [sp, #0x70]
00000000001cb638	ldp	x20, x19, [sp, #0x60]
00000000001cb63c	ldp	x22, x21, [sp, #0x50]
00000000001cb640	ldp	x24, x23, [sp, #0x40]
00000000001cb644	add	sp, sp, #0x80
00000000001cb648	ret
```

### `CDGraphicDNA::Transform(cs::MatrixTemplate2D<double> const&)`

- **符号原名**：`__ZN12CDGraphicDNA9TransformERKN2cs16MatrixTemplate2DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：49 行

```asm
00000000001cdf3c	stp	x22, x21, [sp, #-0x30]!
00000000001cdf40	stp	x20, x19, [sp, #0x10]
00000000001cdf44	stp	x29, x30, [sp, #0x20]
00000000001cdf48	add	x29, sp, #0x20
00000000001cdf4c	mov	x20, x1
00000000001cdf50	mov	x19, x0
00000000001cdf54	bl	__ZN14CDPlanarObject9TransformERKN2cs16MatrixTemplate2DIdEE
00000000001cdf58	mov	w0, #0x38
00000000001cdf5c	bl	0x5759bc ; symbol stub for: __Znwm
00000000001cdf60	mov	x21, x0
00000000001cdf64	mov	x1, x19
00000000001cdf68	bl	__ZN20UndoMoveBioShapeBaseC2EP14CDBioShapeBase
00000000001cdf6c	ldr	x8, [x19]
00000000001cdf70	ldr	x8, [x8, #0x1c8]
00000000001cdf74	mov	x0, x19
00000000001cdf78	mov	x1, x21
00000000001cdf7c	mov	w2, #0x1
00000000001cdf80	blr	x8
00000000001cdf84	ldp	x8, x9, [x19, #0x1c0]
00000000001cdf88	cmp	x8, x9
00000000001cdf8c	b.eq	0x1cdfd0
00000000001cdf90	ldr	d0, [x20]
00000000001cdf94	ldr	d1, [x20, #0x10]
00000000001cdf98	fmul	d1, d1, d1
00000000001cdf9c	fmadd	d0, d0, d0, d1
00000000001cdfa0	fsqrt	d0, d0
00000000001cdfa4	ldp	d2, d1, [x8, #0x8]
00000000001cdfa8	fmul	d2, d0, d2
00000000001cdfac	fcmp	d1, d2
00000000001cdfb0	b.gt	0x1cdfc0
00000000001cdfb4	ldr	d1, [x8, #0x18]
00000000001cdfb8	fcmp	d1, d2
00000000001cdfbc	fcsel	d1, d1, d2, mi
00000000001cdfc0	str	d1, [x8, #0x8]
00000000001cdfc4	add	x8, x8, #0x20
00000000001cdfc8	cmp	x8, x9
00000000001cdfcc	b.ne	0x1cdfa4
00000000001cdfd0	ldr	x8, [x19]
00000000001cdfd4	ldr	x1, [x8, #0xb0]
00000000001cdfd8	mov	x0, x19
00000000001cdfdc	ldp	x29, x30, [sp, #0x20]
00000000001cdfe0	ldp	x20, x19, [sp, #0x10]
00000000001cdfe4	ldp	x22, x21, [sp], #0x30
00000000001cdfe8	br	x1
00000000001cdfec	mov	x19, x0
00000000001cdff0	mov	x0, x21
00000000001cdff4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001cdff8	mov	x0, x19
00000000001cdffc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGraphicDNA::WillTrack(cs::PointTemplate3D<double> const&, unsigned int, bool, bool, bool, bool) const`

- **符号原名**：`__ZNK12CDGraphicDNA9WillTrackERKN2cs15PointTemplate3DIdEEjbbbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：44 行

```asm
00000000001cbce4	stp	x24, x23, [sp, #-0x40]!
00000000001cbce8	stp	x22, x21, [sp, #0x10]
00000000001cbcec	stp	x20, x19, [sp, #0x20]
00000000001cbcf0	stp	x29, x30, [sp, #0x30]
00000000001cbcf4	add	x29, sp, #0x30
00000000001cbcf8	mov	x21, x4
00000000001cbcfc	mov	x22, x3
00000000001cbd00	mov	x19, x1
00000000001cbd04	mov	x20, x0
00000000001cbd08	bl	__Z14GetCurrentToolv
00000000001cbd0c	mov	x23, x0
00000000001cbd10	bl	__Z21GetCurrentToolSubTypev
00000000001cbd14	mov	x2, x0
00000000001cbd18	ldr	x8, [x20]
00000000001cbd1c	ldr	x8, [x8, #0x2b8]
00000000001cbd20	mov	x0, x20
00000000001cbd24	mov	x1, x23
00000000001cbd28	mov	x3, x19
00000000001cbd2c	mov	x4, x22
00000000001cbd30	mov	x5, x21
00000000001cbd34	blr	x8
00000000001cbd38	cbz	w0, 0x1cbd80
00000000001cbd3c	bl	__Z14GetCurrentToolv
00000000001cbd40	cmp	w0, #0x5
00000000001cbd44	b.eq	0x1cbd74
00000000001cbd48	bl	__Z14GetCurrentToolv
00000000001cbd4c	cmp	w0, #0x6
00000000001cbd50	b.ne	0x1cbd7c
00000000001cbd54	ldr	x8, [x20]
00000000001cbd58	ldr	x8, [x8, #0x2c0]
00000000001cbd5c	mov	x0, x20
00000000001cbd60	mov	x1, x19
00000000001cbd64	blr	x8
00000000001cbd68	and	w8, w0, #0xffff
00000000001cbd6c	cmp	w8, #0x3
00000000001cbd70	b.hs	0x1cbd7c
00000000001cbd74	mov	w0, #0x0
00000000001cbd78	b	0x1cbd80
00000000001cbd7c	mov	w0, #0x1
00000000001cbd80	ldp	x29, x30, [sp, #0x30]
00000000001cbd84	ldp	x20, x19, [sp, #0x20]
00000000001cbd88	ldp	x22, x21, [sp, #0x10]
00000000001cbd8c	ldp	x24, x23, [sp], #0x40
00000000001cbd90	ret
```

### `CDGraphicDNA::IsSubObjectInPolygon(CwPoly const&) const`

- **符号原名**：`__ZNK12CDGraphicDNA20IsSubObjectInPolygonERK6CwPoly`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：43 行

```asm
00000000001cb4dc	sub	sp, sp, #0x50
00000000001cb4e0	stp	x22, x21, [sp, #0x20]
00000000001cb4e4	stp	x20, x19, [sp, #0x30]
00000000001cb4e8	stp	x29, x30, [sp, #0x40]
00000000001cb4ec	add	x29, sp, #0x40
00000000001cb4f0	mov	x19, x1
00000000001cb4f4	mov	x20, x0
00000000001cb4f8	ldr	x8, [x0]
00000000001cb4fc	ldr	x9, [x8, #0x1d0]
00000000001cb500	mov	x8, sp
00000000001cb504	blr	x9
00000000001cb508	mov	x2, sp
00000000001cb50c	mov	x0, x20
00000000001cb510	mov	x1, x19
00000000001cb514	bl	__ZNK8CDObject11IsInPolygonERK6CwPolyRKN2cs12RectTemplateIdEE
00000000001cb518	tbz	w0, #0x0, 0x1cb524
00000000001cb51c	mov	w22, #0x1
00000000001cb520	b	0x1cb570
00000000001cb524	ldp	x21, x8, [x20, #0x170]
00000000001cb528	cmp	x21, x8
00000000001cb52c	b.eq	0x1cb56c
00000000001cb530	mov	w22, #0x0
00000000001cb534	ldr	x0, [x21], #0x8
00000000001cb538	ldr	x8, [x0]
00000000001cb53c	ldr	x9, [x8, #0x1d0]
00000000001cb540	mov	x8, sp
00000000001cb544	blr	x9
00000000001cb548	mov	x2, sp
00000000001cb54c	mov	x0, x20
00000000001cb550	mov	x1, x19
00000000001cb554	bl	__ZNK8CDObject11IsInPolygonERK6CwPolyRKN2cs12RectTemplateIdEE
00000000001cb558	orr	w22, w0, w22
00000000001cb55c	ldr	x8, [x20, #0x178]
00000000001cb560	cmp	x21, x8
00000000001cb564	b.ne	0x1cb534
00000000001cb568	b	0x1cb570
00000000001cb56c	mov	w22, #0x0
00000000001cb570	and	w0, w22, #0x1
00000000001cb574	ldp	x29, x30, [sp, #0x40]
00000000001cb578	ldp	x20, x19, [sp, #0x30]
00000000001cb57c	ldp	x22, x21, [sp, #0x20]
00000000001cb580	add	sp, sp, #0x50
00000000001cb584	ret
```

### `CDGraphicDNA::DrawLassoOverlay(CwPortBase&) const`

- **符号原名**：`__ZNK12CDGraphicDNA16DrawLassoOverlayER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：43 行

```asm
00000000001cb6bc	sub	sp, sp, #0xa0
00000000001cb6c0	stp	x20, x19, [sp, #0x80]
00000000001cb6c4	stp	x29, x30, [sp, #0x90]
00000000001cb6c8	add	x29, sp, #0x90
00000000001cb6cc	mov	x20, x1
00000000001cb6d0	mov	x19, x0
00000000001cb6d4	ldr	x8, [x0]
00000000001cb6d8	ldr	x8, [x8, #0xd0]
00000000001cb6dc	blr	x8
00000000001cb6e0	ldr	x8, [x0, #0x10]
00000000001cb6e4	cbz	x8, 0x1cb73c
00000000001cb6e8	ldr	x8, [x19, #0x18]
00000000001cb6ec	cmp	x8, #0x1
00000000001cb6f0	b.ne	0x1cb72c
00000000001cb6f4	ldr	x1, [x19, #0x70]
00000000001cb6f8	add	x0, sp, #0x20
00000000001cb6fc	mov	x2, x20
00000000001cb700	bl	__ZN16LassoHighlighterC1EP4PageP10CwPortBase
00000000001cb704	ldr	x8, [x19, #0x8]
00000000001cb708	ldrsh	w1, [x8, #0x1e]
00000000001cb70c	mov	x8, sp
00000000001cb710	mov	x0, x19
00000000001cb714	bl	__ZNK12CDGraphicDNA15GetStrandBoundsEi
00000000001cb718	add	x0, sp, #0x20
00000000001cb71c	mov	x1, sp
00000000001cb720	bl	__ZNK17HitBoxHighlighter5FrameERKN2cs12RectTemplateIdEE
00000000001cb724	add	x0, sp, #0x20
00000000001cb728	bl	__ZN16LassoHighlighterD1Ev
00000000001cb72c	ldp	x29, x30, [sp, #0x90]
00000000001cb730	ldp	x20, x19, [sp, #0x80]
00000000001cb734	add	sp, sp, #0xa0
00000000001cb738	ret
00000000001cb73c	mov	x0, x19
00000000001cb740	mov	x1, x20
00000000001cb744	ldp	x29, x30, [sp, #0x90]
00000000001cb748	ldp	x20, x19, [sp, #0x80]
00000000001cb74c	add	sp, sp, #0xa0
00000000001cb750	b	__ZNK8CDObject16DrawLassoOverlayER10CwPortBase
00000000001cb754	mov	x19, x0
00000000001cb758	add	x0, sp, #0x20
00000000001cb75c	bl	__ZN16LassoHighlighterD1Ev
00000000001cb760	mov	x0, x19
00000000001cb764	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGraphicDNA::Near(cs::PointTemplate3D<double> const&) const`

- **符号原名**：`__ZNK12CDGraphicDNA4NearERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
00000000001cb7f0	stp	x22, x21, [sp, #-0x30]!
00000000001cb7f4	stp	x20, x19, [sp, #0x10]
00000000001cb7f8	stp	x29, x30, [sp, #0x20]
00000000001cb7fc	add	x29, sp, #0x20
00000000001cb800	mov	x19, x1
00000000001cb804	mov	x20, x0
00000000001cb808	ldr	x8, [x0]
00000000001cb80c	ldr	x8, [x8, #0x2c0]
00000000001cb810	blr	x8
00000000001cb814	tst	w0, #0xffff
00000000001cb818	b.eq	0x1cb830
00000000001cb81c	mov	w0, #0x1
00000000001cb820	ldp	x29, x30, [sp, #0x20]
00000000001cb824	ldp	x20, x19, [sp, #0x10]
00000000001cb828	ldp	x22, x21, [sp], #0x30
00000000001cb82c	ret
00000000001cb830	ldp	x21, x8, [x20, #0x170]
00000000001cb834	cmp	x21, x8
00000000001cb838	b.eq	0x1cb868
00000000001cb83c	ldr	x0, [x21]
00000000001cb840	ldr	x8, [x0]
00000000001cb844	ldr	x8, [x8, #0x280]
00000000001cb848	mov	x1, x19
00000000001cb84c	blr	x8
00000000001cb850	cbnz	w0, 0x1cb820
00000000001cb854	add	x21, x21, #0x8
00000000001cb858	ldr	x8, [x20, #0x178]
00000000001cb85c	cmp	x21, x8
00000000001cb860	b.ne	0x1cb83c
00000000001cb864	b	0x1cb820
00000000001cb868	mov	w0, #0x0
00000000001cb86c	b	0x1cb820
```

### `CDGraphicDNA::~CDGraphicDNA()`

- **符号原名**：`__ZN12CDGraphicDNAD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
00000000001cb768	stp	x20, x19, [sp, #-0x20]!
00000000001cb76c	stp	x29, x30, [sp, #0x10]
00000000001cb770	add	x29, sp, #0x10
00000000001cb774	mov	x19, x0
00000000001cb778	adrp	x8, 1217 ; 0x68c000
00000000001cb77c	add	x8, x8, #0x378
00000000001cb780	str	x8, [x0]
00000000001cb784	ldp	x20, x8, [x0, #0x1e0]
00000000001cb788	cmp	x20, x8
00000000001cb78c	b.eq	0x1cb7b8
00000000001cb790	ldr	x0, [x20]
00000000001cb794	cbz	x0, 0x1cb7a8
00000000001cb798	ldr	x8, [x0]
00000000001cb79c	ldr	x8, [x8, #0x8]
00000000001cb7a0	blr	x8
00000000001cb7a4	ldr	x8, [x19, #0x1e8]
00000000001cb7a8	add	x20, x20, #0x8
00000000001cb7ac	cmp	x20, x8
00000000001cb7b0	b.ne	0x1cb790
00000000001cb7b4	ldr	x20, [x19, #0x1e0]
00000000001cb7b8	str	x20, [x19, #0x1e8]
00000000001cb7bc	cbz	x20, 0x1cb7c8
00000000001cb7c0	mov	x0, x20
00000000001cb7c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001cb7c8	mov	x0, x19
00000000001cb7cc	ldp	x29, x30, [sp, #0x10]
00000000001cb7d0	ldp	x20, x19, [sp], #0x20
00000000001cb7d4	b	__ZN14CDBioShapeBaseD2Ev
```

### `CDGraphicDNA::GetSelectionLogicalBounds() const`

- **符号原名**：`__ZNK12CDGraphicDNA25GetSelectionLogicalBoundsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
00000000001cb64c	sub	sp, sp, #0x40
00000000001cb650	stp	x20, x19, [sp, #0x20]
00000000001cb654	stp	x29, x30, [sp, #0x30]
00000000001cb658	add	x29, sp, #0x30
00000000001cb65c	mov	x19, x8
00000000001cb660	movi.2d	v0, #0000000000000000
00000000001cb664	stp	q0, q0, [x8]
00000000001cb668	ldr	x8, [x0, #0x18]
00000000001cb66c	cmp	x8, #0x1
00000000001cb670	b.ne	0x1cb688
00000000001cb674	ldr	x8, [x0, #0x8]
00000000001cb678	ldrsh	w1, [x8, #0x1e]
00000000001cb67c	mov	x8, sp
00000000001cb680	bl	__ZNK12CDGraphicDNA15GetStrandBoundsEi
00000000001cb684	b	0x1cb698
00000000001cb688	ldr	x8, [x0]
00000000001cb68c	ldr	x9, [x8, #0x1d0]
00000000001cb690	mov	x8, sp
00000000001cb694	blr	x9
00000000001cb698	ldp	q0, q1, [sp]
00000000001cb69c	stp	q0, q1, [x19]
00000000001cb6a0	ldp	x29, x30, [sp, #0x30]
00000000001cb6a4	ldp	x20, x19, [sp, #0x20]
00000000001cb6a8	add	sp, sp, #0x40
00000000001cb6ac	ret
```

### `CDGraphicDNA::CtrlPtSelectsWholeObject() const`

- **符号原名**：`__ZNK12CDGraphicDNA24CtrlPtSelectsWholeObjectEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
00000000001d5b88	stp	x20, x19, [sp, #-0x20]!
00000000001d5b8c	stp	x29, x30, [sp, #0x10]
00000000001d5b90	add	x29, sp, #0x10
00000000001d5b94	mov	x19, x0
00000000001d5b98	ldr	x8, [x0]
00000000001d5b9c	ldr	x8, [x8, #0xd0]
00000000001d5ba0	blr	x8
00000000001d5ba4	ldr	x8, [x0, #0x10]
00000000001d5ba8	cbz	x8, 0x1d5bd0
00000000001d5bac	ldr	x8, [x19]
00000000001d5bb0	ldr	x8, [x8, #0xd0]
00000000001d5bb4	mov	x0, x19
00000000001d5bb8	blr	x8
00000000001d5bbc	ldr	x8, [x0]
00000000001d5bc0	ldrh	w8, [x8, #0x1c]
00000000001d5bc4	cmp	w8, #0x0
00000000001d5bc8	cset	w0, ne
00000000001d5bcc	b	0x1d5bd4
00000000001d5bd0	mov	w0, #0x0
00000000001d5bd4	ldp	x29, x30, [sp, #0x10]
00000000001d5bd8	ldp	x20, x19, [sp], #0x20
00000000001d5bdc	ret
```

### `CDGraphicDNA::SetHelixColor(int, CDColor const&)`

- **符号原名**：`__ZN12CDGraphicDNA13SetHelixColorEiRK7CDColor`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
00000000001cb9e8	stp	x29, x30, [sp, #-0x10]!
00000000001cb9ec	mov	x29, sp
00000000001cb9f0	ldr	w8, [x0, #0x1f8]
00000000001cb9f4	cmp	w8, w1
00000000001cb9f8	b.le	0x1cba28
00000000001cb9fc	sxtw	x8, w1
00000000001cba00	ldp	x9, x10, [x0, #0x1e0]
00000000001cba04	sub	x10, x10, x9
00000000001cba08	cmp	x8, x10, asr #3
00000000001cba0c	b.hs	0x1cba30
00000000001cba10	ldr	x0, [x9, x8, lsl #3]
00000000001cba14	ldr	x8, [x0]
00000000001cba18	ldr	x3, [x8, #0x318]
00000000001cba1c	mov	x1, x2
00000000001cba20	ldp	x29, x30, [sp], #0x10
00000000001cba24	br	x3
00000000001cba28	ldp	x29, x30, [sp], #0x10
00000000001cba2c	ret
00000000001cba30	add	x0, x0, #0x1e0
00000000001cba34	bl	__ZNKSt3__16vectorIP8CDSplineNS_9allocatorIS2_EEE20__throw_out_of_rangeB8ue170006Ev
```

### `CDGraphicDNA::GetStrandNumber(int) const`

- **符号原名**：`__ZNK12CDGraphicDNA15GetStrandNumberEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
00000000001cbb68	ldp	x9, x8, [x0, #0x170]
00000000001cbb6c	sub	x8, x8, x9
00000000001cbb70	asr	x8, x8, #3
00000000001cbb74	lsr	x9, x8, #1
00000000001cbb78	ldrsw	x8, [x0, #0x1f8]
00000000001cbb7c	cmp	x9, w1, sxtw
00000000001cbb80	b.hi	0x1cbb94
00000000001cbb84	udiv	x10, x9, x8
00000000001cbb88	msub	x9, x10, x8, x9
00000000001cbb8c	cmp	x9, #0x0
00000000001cbb90	cinc	w1, w1, eq
00000000001cbb94	sdiv	w9, w1, w8
00000000001cbb98	msub	w0, w9, w8, w1
00000000001cbb9c	ret
```

### `CDGraphicDNA::GetHelixColor(int) const`

- **符号原名**：`__ZNK12CDGraphicDNA13GetHelixColorEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
00000000001cbcb4	sxtw	x9, w1
00000000001cbcb8	ldp	x10, x11, [x0, #0x1e0]
00000000001cbcbc	sub	x11, x11, x10
00000000001cbcc0	cmp	x9, x11, asr #3
00000000001cbcc4	b.hs	0x1cbcd8
00000000001cbcc8	ldr	x0, [x10, x9, lsl #3]
00000000001cbccc	ldr	x9, [x0]
00000000001cbcd0	ldr	x1, [x9, #0x308]
00000000001cbcd4	br	x1
00000000001cbcd8	ldr	x9, [x0, #0x70]
00000000001cbcdc	ldr	x0, [x9, #0x8]
00000000001cbce0	b	__ZNK12DocumentBase18GetForegroundColorEv
```

### `CDGraphicDNA::~CDGraphicDNA()`

- **符号原名**：`__ZN12CDGraphicDNAD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000001cb7dc	stp	x29, x30, [sp, #-0x10]!
00000000001cb7e0	mov	x29, sp
00000000001cb7e4	bl	__ZN12CDGraphicDNAD2Ev
00000000001cb7e8	ldp	x29, x30, [sp], #0x10
00000000001cb7ec	b	0x5759a4 ; symbol stub for: __ZdlPv
```

