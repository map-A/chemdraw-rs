# 类反汇编规范：`CDArrowHead`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：11

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDArrowHead::CDArrowHead(CDArrow const*)` | 41 | Complex |
| `CDArrowHead::CDArrowHead(CDArrow const*)` | 1 | Trivial/Inline |
| `CDArrowHead::~CDArrowHead()` | 21 | Medium |
| `CDArrowHead::~CDArrowHead()` | 1 | Trivial/Inline |
| `CDArrowHead::~CDArrowHead()` | 5 | Medium |
| `CDArrowHead::AddToPolyAndSpline(cs::PointTemplate3D<double> const&)` | 12 | Medium |
| `CDArrowHead::AddToPolyAndSpline(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&)` | 41 | Complex |
| `CDArrowHead::Near(cs::PointTemplate3D<double> const&, double) const` | 39 | Complex |
| `CDArrowHead::Draw(CwPortBase&, CDArrow const*, double) const` | 66 | Complex |
| `CDArrowHead::Offset(cs::PointTemplate3D<double> const&)` | 33 | Complex |
| `CDArrowHead::GetBounds(CDArrow const*) const` | 29 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDArrowHead::Draw(CwPortBase&, CDArrow const*, double) const`

- **符号原名**：`__ZNK11CDArrowHead4DrawER10CwPortBasePK7CDArrowd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：66 行

```asm
00000000002913d8	sub	sp, sp, #0x70
00000000002913dc	stp	d9, d8, [sp, #0x30]
00000000002913e0	stp	x22, x21, [sp, #0x40]
00000000002913e4	stp	x20, x19, [sp, #0x50]
00000000002913e8	stp	x29, x30, [sp, #0x60]
00000000002913ec	add	x29, sp, #0x60
00000000002913f0	cbz	x2, 0x2914c8
00000000002913f4	fmov	d8, d0
00000000002913f8	mov	x21, x2
00000000002913fc	mov	x19, x1
0000000000291400	mov	x20, x0
0000000000291404	ldr	x22, [x0, #0x40]
0000000000291408	mov	x0, x2
000000000029140c	bl	__ZNK8CDObject14HasPerspectiveEv
0000000000291410	mov	x1, x0
0000000000291414	ldr	x8, [x22]
0000000000291418	ldr	x8, [x8, #0x3b8]
000000000029141c	mov	x0, x22
0000000000291420	blr	x8
0000000000291424	ldr	w8, [x21, #0x158]
0000000000291428	cmp	w8, #0x1
000000000029142c	b.ne	0x29145c
0000000000291430	ldr	x0, [x20, #0x40]
0000000000291434	mov	w21, #0x1
0000000000291438	mov	w1, #0x1
000000000029143c	bl	__ZN8CDSpline9SetClosedEb
0000000000291440	ldr	x0, [x20, #0x40]
0000000000291444	mov	w1, #0x1
0000000000291448	bl	__ZN8CDSpline9SetFilledEb
000000000029144c	ldr	x0, [x20, #0x40]
0000000000291450	str	xzr, [sp]
0000000000291454	strb	w21, [sp, #0x4]
0000000000291458	b	0x291498
000000000029145c	movi	d1, #0000000000000000
0000000000291460	fmov	d2, #1.00000000
0000000000291464	mov	x0, x19
0000000000291468	fmov	d0, d8
000000000029146c	bl	__Z9MyPenSizeR10CwPortBaseddd
0000000000291470	ldr	x0, [x20, #0x40]
0000000000291474	ldrb	w1, [x21, #0x190]
0000000000291478	bl	__ZN8CDSpline7SetBoldEb
000000000029147c	ldr	x0, [x20, #0x40]
0000000000291480	mov	w1, #0x0
0000000000291484	bl	__ZN8CDSpline9SetFilledEb
0000000000291488	ldr	x0, [x20, #0x40]
000000000029148c	str	xzr, [sp]
0000000000291490	mov	w8, #0x1
0000000000291494	strb	w8, [sp, #0x4]
0000000000291498	mov	x8, #0x10000000000000
000000000029149c	dup.2d	v0, x8
00000000002914a0	stur	q0, [sp, #0x8]
00000000002914a4	mov	x8, #0x7fefffffffffffff
00000000002914a8	dup.2d	v0, x8
00000000002914ac	stur	q0, [sp, #0x18]
00000000002914b0	str	xzr, [sp, #0x28]
00000000002914b4	ldr	x8, [x0]
00000000002914b8	ldr	x8, [x8, #0x238]
00000000002914bc	mov	x2, sp
00000000002914c0	mov	x1, x19
00000000002914c4	blr	x8
00000000002914c8	ldp	x29, x30, [sp, #0x60]
00000000002914cc	ldp	x20, x19, [sp, #0x50]
00000000002914d0	ldp	x22, x21, [sp, #0x40]
00000000002914d4	ldp	d9, d8, [sp, #0x30]
00000000002914d8	add	sp, sp, #0x70
00000000002914dc	ret
```

### `CDArrowHead::CDArrowHead(CDArrow const*)`

- **符号原名**：`__ZN11CDArrowHeadC2EPK7CDArrow`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：41 行

```asm
0000000000291154	stp	x22, x21, [sp, #-0x30]!
0000000000291158	stp	x20, x19, [sp, #0x10]
000000000029115c	stp	x29, x30, [sp, #0x20]
0000000000291160	add	x29, sp, #0x20
0000000000291164	mov	x21, x1
0000000000291168	mov	x19, x0
000000000029116c	adrp	x8, 1030 ; 0x697000
0000000000291170	add	x8, x8, #0xf00
0000000000291174	stp	x8, xzr, [x0]
0000000000291178	stp	xzr, xzr, [x0, #0x10]
000000000029117c	add	x20, x0, #0x20
0000000000291180	mov	x0, x1
0000000000291184	bl	__ZNK8CDObject8GetScaleEv
0000000000291188	mov	x1, x0
000000000029118c	mov	x0, x20
0000000000291190	bl	__ZN6CwPolyC1EPK8DocScale
0000000000291194	mov	w0, #0x1c0
0000000000291198	bl	0x5759bc ; symbol stub for: __Znwm
000000000029119c	mov	x22, x0
00000000002911a0	ldr	x1, [x21, #0x70]
00000000002911a4	bl	__ZN8CDSplineC1EPK4Page
00000000002911a8	str	x22, [x19, #0x40]
00000000002911ac	add	x1, x21, #0x98
00000000002911b0	mov	x0, x22
00000000002911b4	bl	__ZN8CDObject15SetDrawSettingsERKNSt3__13mapI10CDXDatumID9CDVariantNS0_4lessIS2_EENS0_9allocatorINS0_4pairIKS2_S3_EEEEEE
00000000002911b8	mov	x0, x19
00000000002911bc	ldp	x29, x30, [sp, #0x20]
00000000002911c0	ldp	x20, x19, [sp, #0x10]
00000000002911c4	ldp	x22, x21, [sp], #0x30
00000000002911c8	ret
00000000002911cc	mov	x21, x0
00000000002911d0	mov	x0, x22
00000000002911d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002911d8	b	0x2911e0
00000000002911dc	mov	x21, x0
00000000002911e0	ldr	x0, [x20]
00000000002911e4	cbz	x0, 0x2911f0
00000000002911e8	str	x0, [x19, #0x28]
00000000002911ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002911f0	mov	x0, x21
00000000002911f4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDArrowHead::AddToPolyAndSpline(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN11CDArrowHead18AddToPolyAndSplineERKN2cs15PointTemplate3DIdEES4_S4_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：41 行

```asm
0000000000291298	sub	sp, sp, #0x50
000000000029129c	stp	x22, x21, [sp, #0x20]
00000000002912a0	stp	x20, x19, [sp, #0x30]
00000000002912a4	stp	x29, x30, [sp, #0x40]
00000000002912a8	add	x29, sp, #0x40
00000000002912ac	mov	x19, x3
00000000002912b0	mov	x20, x2
00000000002912b4	mov	x21, x1
00000000002912b8	mov	x22, x0
00000000002912bc	add	x0, x0, #0x20
00000000002912c0	bl	__ZN6CwPoly3AddERKN2cs15PointTemplate3DIdEE
00000000002912c4	ldr	x0, [x22, #0x40]
00000000002912c8	ldr	d0, [x21, #0x10]
00000000002912cc	ldr	d1, [x20, #0x10]
00000000002912d0	fadd	d0, d0, d1
00000000002912d4	ldr	q1, [x21]
00000000002912d8	ldr	q2, [x20]
00000000002912dc	fadd.2d	v1, v1, v2
00000000002912e0	str	q1, [sp]
00000000002912e4	str	d0, [sp, #0x10]
00000000002912e8	mov	x1, sp
00000000002912ec	bl	__ZN8CDSpline11AppendPointERKN2cs15PointTemplate3DIdEE
00000000002912f0	ldr	x0, [x22, #0x40]
00000000002912f4	mov	x1, x21
00000000002912f8	bl	__ZN8CDSpline11AppendPointERKN2cs15PointTemplate3DIdEE
00000000002912fc	ldr	x0, [x22, #0x40]
0000000000291300	ldr	d0, [x21, #0x10]
0000000000291304	ldr	d1, [x19, #0x10]
0000000000291308	fadd	d0, d0, d1
000000000029130c	ldr	q1, [x21]
0000000000291310	ldr	q2, [x19]
0000000000291314	fadd.2d	v1, v1, v2
0000000000291318	str	q1, [sp]
000000000029131c	str	d0, [sp, #0x10]
0000000000291320	mov	x1, sp
0000000000291324	bl	__ZN8CDSpline11AppendPointERKN2cs15PointTemplate3DIdEE
0000000000291328	ldp	x29, x30, [sp, #0x40]
000000000029132c	ldp	x20, x19, [sp, #0x30]
0000000000291330	ldp	x22, x21, [sp, #0x20]
0000000000291334	add	sp, sp, #0x50
0000000000291338	ret
```

### `CDArrowHead::Near(cs::PointTemplate3D<double> const&, double) const`

- **符号原名**：`__ZNK11CDArrowHead4NearERKN2cs15PointTemplate3DIdEEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：39 行

```asm
000000000029133c	stp	d9, d8, [sp, #-0x50]!
0000000000291340	stp	x24, x23, [sp, #0x10]
0000000000291344	stp	x22, x21, [sp, #0x20]
0000000000291348	stp	x20, x19, [sp, #0x30]
000000000029134c	stp	x29, x30, [sp, #0x40]
0000000000291350	add	x29, sp, #0x40
0000000000291354	fmov	d8, d0
0000000000291358	mov	x19, x1
000000000029135c	mov	x20, x0
0000000000291360	add	x21, x0, #0x20
0000000000291364	ldp	d0, d1, [x1]
0000000000291368	mov	x0, x21
000000000029136c	bl	__ZNK6CwPoly8IsInsideEdd
0000000000291370	tbz	w0, #0x0, 0x29137c
0000000000291374	mov	w0, #0x1
0000000000291378	b	0x2913c0
000000000029137c	ldr	x24, [x20, #0x20]
0000000000291380	mov	x22, x24
0000000000291384	ldr	x23, [x20, #0x28]
0000000000291388	cmp	x24, x23
000000000029138c	b.eq	0x2913b8
0000000000291390	add	x24, x22, #0x18
0000000000291394	mov	x2, x24
0000000000291398	cmp	x24, x23
000000000029139c	b.ne	0x2913a4
00000000002913a0	ldr	x2, [x21]
00000000002913a4	mov	x0, x19
00000000002913a8	mov	x1, x22
00000000002913ac	bl	__ZN2cs19DistToLineSegment2DINS_15PointTemplate3DIdEEEEdRKT_S5_S5_
00000000002913b0	fcmp	d0, d8
00000000002913b4	b.hi	0x291380
00000000002913b8	cmp	x22, x23
00000000002913bc	cset	w0, ne
00000000002913c0	ldp	x29, x30, [sp, #0x40]
00000000002913c4	ldp	x20, x19, [sp, #0x30]
00000000002913c8	ldp	x22, x21, [sp, #0x20]
00000000002913cc	ldp	x24, x23, [sp, #0x10]
00000000002913d0	ldp	d9, d8, [sp], #0x50
00000000002913d4	ret
```

### `CDArrowHead::Offset(cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN11CDArrowHead6OffsetERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：33 行

```asm
00000000002914e0	sub	sp, sp, #0x50
00000000002914e4	stp	x20, x19, [sp, #0x30]
00000000002914e8	stp	x29, x30, [sp, #0x40]
00000000002914ec	add	x29, sp, #0x40
00000000002914f0	mov	x19, x1
00000000002914f4	mov	x20, x0
00000000002914f8	add	x0, x0, #0x20
00000000002914fc	ldp	d0, d1, [x1]
0000000000291500	bl	__ZN6CwPoly6OffsetEdd
0000000000291504	ldr	x0, [x20, #0x40]
0000000000291508	mov	x8, #0x3ff0000000000000
000000000029150c	stp	x8, xzr, [sp]
0000000000291510	stp	xzr, x8, [sp, #0x10]
0000000000291514	ldr	q0, [x19]
0000000000291518	movi.2d	v1, #0000000000000000
000000000029151c	fadd.2d	v0, v0, v1
0000000000291520	str	q0, [sp, #0x20]
0000000000291524	ldr	x8, [x0]
0000000000291528	ldr	x8, [x8, #0x2e0]
000000000029152c	mov	x1, sp
0000000000291530	blr	x8
0000000000291534	ldr	q0, [x19]
0000000000291538	ldur	q1, [x20, #0x8]
000000000029153c	fadd.2d	v0, v0, v1
0000000000291540	stur	q0, [x20, #0x8]
0000000000291544	ldr	d0, [x19, #0x10]
0000000000291548	ldr	d1, [x20, #0x18]
000000000029154c	fadd	d0, d0, d1
0000000000291550	str	d0, [x20, #0x18]
0000000000291554	ldp	x29, x30, [sp, #0x40]
0000000000291558	ldp	x20, x19, [sp, #0x30]
000000000029155c	add	sp, sp, #0x50
0000000000291560	ret
```

### `CDArrowHead::GetBounds(CDArrow const*) const`

- **符号原名**：`__ZNK11CDArrowHead9GetBoundsEPK7CDArrow`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
0000000000291564	sub	sp, sp, #0x40
0000000000291568	stp	x20, x19, [sp, #0x20]
000000000029156c	stp	x29, x30, [sp, #0x30]
0000000000291570	add	x29, sp, #0x30
0000000000291574	mov	x19, x8
0000000000291578	ldr	w8, [x1, #0x158]
000000000029157c	cmp	w8, #0x1
0000000000291580	b.ne	0x29159c
0000000000291584	add	x0, x0, #0x20
0000000000291588	mov	x8, x19
000000000029158c	ldp	x29, x30, [sp, #0x30]
0000000000291590	ldp	x20, x19, [sp, #0x20]
0000000000291594	add	sp, sp, #0x40
0000000000291598	b	__ZNK6CwPoly9GetBoundsEv
000000000029159c	mov	x20, x1
00000000002915a0	add	x0, x0, #0x20
00000000002915a4	mov	x8, sp
00000000002915a8	bl	__ZNK6CwPoly9GetBoundsEv
00000000002915ac	mov	x0, x20
00000000002915b0	bl	__ZNK8CDObject14GetPropLineWidEv
00000000002915b4	dup.2d	v0, v0[0]
00000000002915b8	ldp	q1, q2, [sp]
00000000002915bc	fsub.2d	v1, v1, v0
00000000002915c0	fadd.2d	v0, v0, v2
00000000002915c4	stp	q1, q0, [x19]
00000000002915c8	ldp	x29, x30, [sp, #0x30]
00000000002915cc	ldp	x20, x19, [sp, #0x20]
00000000002915d0	add	sp, sp, #0x40
00000000002915d4	ret
```

### `CDArrowHead::~CDArrowHead()`

- **符号原名**：`__ZN11CDArrowHeadD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
00000000002911fc	stp	x20, x19, [sp, #-0x20]!
0000000000291200	stp	x29, x30, [sp, #0x10]
0000000000291204	add	x29, sp, #0x10
0000000000291208	mov	x19, x0
000000000029120c	adrp	x8, 1030 ; 0x697000
0000000000291210	add	x8, x8, #0xf00
0000000000291214	str	x8, [x0]
0000000000291218	ldr	x0, [x0, #0x40]
000000000029121c	cbz	x0, 0x29122c
0000000000291220	ldr	x8, [x0]
0000000000291224	ldr	x8, [x8, #0x8]
0000000000291228	blr	x8
000000000029122c	str	xzr, [x19, #0x40]
0000000000291230	ldr	x0, [x19, #0x20]
0000000000291234	cbz	x0, 0x291240
0000000000291238	str	x0, [x19, #0x28]
000000000029123c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000291240	mov	x0, x19
0000000000291244	ldp	x29, x30, [sp, #0x10]
0000000000291248	ldp	x20, x19, [sp], #0x20
000000000029124c	ret
```

### `CDArrowHead::AddToPolyAndSpline(cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN11CDArrowHead18AddToPolyAndSplineERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
0000000000291268	stp	x20, x19, [sp, #-0x20]!
000000000029126c	stp	x29, x30, [sp, #0x10]
0000000000291270	add	x29, sp, #0x10
0000000000291274	mov	x19, x1
0000000000291278	mov	x20, x0
000000000029127c	add	x0, x0, #0x20
0000000000291280	bl	__ZN6CwPoly3AddERKN2cs15PointTemplate3DIdEE
0000000000291284	ldr	x0, [x20, #0x40]
0000000000291288	mov	x1, x19
000000000029128c	ldp	x29, x30, [sp, #0x10]
0000000000291290	ldp	x20, x19, [sp], #0x20
0000000000291294	b	__ZN8CDSpline12AppendCornerERKN2cs15PointTemplate3DIdEE
```

### `CDArrowHead::~CDArrowHead()`

- **符号原名**：`__ZN11CDArrowHeadD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000291254	stp	x29, x30, [sp, #-0x10]!
0000000000291258	mov	x29, sp
000000000029125c	bl	__ZN11CDArrowHeadD2Ev
0000000000291260	ldp	x29, x30, [sp], #0x10
0000000000291264	b	0x5759a4 ; symbol stub for: __ZdlPv
```

