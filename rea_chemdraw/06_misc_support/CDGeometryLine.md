# 类反汇编规范：`CDGeometryLine`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：9

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDGeometryLine::GetOwnBounds() const` | 44 | Complex |
| `CDGeometryLine::IsInPolygon(CwPoly const&) const` | 17 | Medium |
| `CDGeometryLine::Near(cs::PointTemplate3D<double> const&) const` | 50 | Complex |
| `CDGeometryLine::HighlightObject(ObjectHighlighterBase const&) const` | 24 | Medium |
| `CDGeometryLine::DrawGraphic(CwPortBase&) const` | 38 | Complex |
| `CDGeometryLine::GetPos() const` | 14 | Medium |
| `CDGeometryLine::MinBasisObjects() const` | 2 | Trivial/Inline |
| `CDGeometryLine::~CDGeometryLine()` | 1 | Trivial/Inline |
| `CDGeometryLine::~CDGeometryLine()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDGeometryLine::Near(cs::PointTemplate3D<double> const&) const`

- **符号原名**：`__ZNK14CDGeometryLine4NearERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：50 行

```asm
00000000001da52c	stp	d9, d8, [sp, #-0x30]!
00000000001da530	stp	x20, x19, [sp, #0x10]
00000000001da534	stp	x29, x30, [sp, #0x20]
00000000001da538	add	x29, sp, #0x20
00000000001da53c	mov	x19, x1
00000000001da540	mov	x20, x0
00000000001da544	bl	__ZNK8CDObject18GetInternToleranceEv
00000000001da548	fmov	d8, d0
00000000001da54c	ldr	d0, [x19]
00000000001da550	ldr	d2, [x20, #0x118]
00000000001da554	ldr	d4, [x20, #0x130]
00000000001da558	fcmp	d2, d4
00000000001da55c	fcsel	d1, d4, d2, mi
00000000001da560	fadd	d1, d8, d1
00000000001da564	fcmp	d0, d1
00000000001da568	b.gt	0x1da5cc
00000000001da56c	ldr	d1, [x19, #0x8]
00000000001da570	ldr	d3, [x20, #0x120]
00000000001da574	ldr	d5, [x20, #0x138]
00000000001da578	fcmp	d3, d5
00000000001da57c	fcsel	d6, d5, d3, mi
00000000001da580	fadd	d6, d8, d6
00000000001da584	fcmp	d1, d6
00000000001da588	b.gt	0x1da5cc
00000000001da58c	add	x1, x20, #0x118
00000000001da590	add	x2, x20, #0x130
00000000001da594	fcmp	d4, d2
00000000001da598	csel	x8, x2, x1, mi
00000000001da59c	ldr	d2, [x8]
00000000001da5a0	fsub	d2, d2, d8
00000000001da5a4	fcmp	d0, d2
00000000001da5a8	b.mi	0x1da5cc
00000000001da5ac	add	x8, x20, #0x120
00000000001da5b0	add	x9, x20, #0x138
00000000001da5b4	fcmp	d5, d3
00000000001da5b8	csel	x8, x9, x8, mi
00000000001da5bc	ldr	d0, [x8]
00000000001da5c0	fsub	d0, d0, d8
00000000001da5c4	fcmp	d1, d0
00000000001da5c8	b.pl	0x1da5e0
00000000001da5cc	mov	w0, #0x0
00000000001da5d0	ldp	x29, x30, [sp, #0x20]
00000000001da5d4	ldp	x20, x19, [sp, #0x10]
00000000001da5d8	ldp	d9, d8, [sp], #0x30
00000000001da5dc	ret
00000000001da5e0	mov	x0, x19
00000000001da5e4	bl	__ZN2cs19DistToLineSegment2DINS_15PointTemplate3DIdEEEEdRKT_S5_S5_
00000000001da5e8	fcmp	d0, d8
00000000001da5ec	cset	w0, mi
00000000001da5f0	b	0x1da5d0
```

### `CDGeometryLine::GetOwnBounds() const`

- **符号原名**：`__ZNK14CDGeometryLine12GetOwnBoundsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：44 行

```asm
00000000001da438	stp	d11, d10, [sp, #-0x50]!
00000000001da43c	stp	d9, d8, [sp, #0x10]
00000000001da440	stp	x22, x21, [sp, #0x20]
00000000001da444	stp	x20, x19, [sp, #0x30]
00000000001da448	stp	x29, x30, [sp, #0x40]
00000000001da44c	add	x29, sp, #0x40
00000000001da450	mov	x20, x0
00000000001da454	mov	x19, x8
00000000001da458	ldp	x9, x8, [x0, #0x100]
00000000001da45c	sub	x21, x8, x9
00000000001da460	ldr	x8, [x0]
00000000001da464	ldr	x8, [x8, #0x458]
00000000001da468	blr	x8
00000000001da46c	sxtw	x8, w0
00000000001da470	cmp	x8, x21, asr #3
00000000001da474	b.hi	0x1da488
00000000001da478	ldr	x8, [x20]
00000000001da47c	ldr	x8, [x8, #0xb8]
00000000001da480	mov	x0, x20
00000000001da484	blr	x8
00000000001da488	ldp	d0, d1, [x20, #0x118]
00000000001da48c	ldp	d2, d3, [x20, #0x130]
00000000001da490	fcmp	d0, d2
00000000001da494	fcsel	d8, d2, d0, gt
00000000001da498	fcsel	d9, d0, d2, gt
00000000001da49c	fcmp	d1, d3
00000000001da4a0	fcsel	d10, d3, d1, gt
00000000001da4a4	fcsel	d11, d1, d3, gt
00000000001da4a8	mov	x0, x20
00000000001da4ac	bl	__ZNK8CDObject14GetPropLineWidEv
00000000001da4b0	fmov	d1, #0.50000000
00000000001da4b4	fmul	d0, d0, d1
00000000001da4b8	fsub	d1, d8, d0
00000000001da4bc	fsub	d2, d10, d0
00000000001da4c0	fadd	d3, d9, d0
00000000001da4c4	stp	d2, d1, [x19]
00000000001da4c8	fadd	d0, d11, d0
00000000001da4cc	stp	d0, d3, [x19, #0x10]
00000000001da4d0	ldp	x29, x30, [sp, #0x40]
00000000001da4d4	ldp	x20, x19, [sp, #0x30]
00000000001da4d8	ldp	x22, x21, [sp, #0x20]
00000000001da4dc	ldp	d9, d8, [sp, #0x10]
00000000001da4e0	ldp	d11, d10, [sp], #0x50
00000000001da4e4	ret
```

### `CDGeometryLine::DrawGraphic(CwPortBase&) const`

- **符号原名**：`__ZNK14CDGeometryLine11DrawGraphicER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：38 行

```asm
00000000001da654	sub	sp, sp, #0x30
00000000001da658	stp	x20, x19, [sp, #0x10]
00000000001da65c	stp	x29, x30, [sp, #0x20]
00000000001da660	add	x29, sp, #0x20
00000000001da664	mov	x19, x1
00000000001da668	mov	x20, x0
00000000001da66c	ldr	x8, [x0]
00000000001da670	ldr	x8, [x8, #0xb8]
00000000001da674	blr	x8
00000000001da678	ldr	x8, [x20]
00000000001da67c	ldr	x9, [x8, #0x308]
00000000001da680	mov	x8, sp
00000000001da684	mov	x0, x20
00000000001da688	blr	x9
00000000001da68c	ldrb	w2, [x20, #0x3b]
00000000001da690	mov	x1, sp
00000000001da694	mov	x0, x19
00000000001da698	bl	__ZN10CwPortBase14ChoosePenColorERK7CDColorb
00000000001da69c	mov	x0, x20
00000000001da6a0	bl	__ZNK8CDObject14GetPropLineWidEv
00000000001da6a4	movi	d1, #0000000000000000
00000000001da6a8	fmov	d2, #1.00000000
00000000001da6ac	mov	x0, x19
00000000001da6b0	bl	__Z9MyPenSizeR10CwPortBaseddd
00000000001da6b4	ldp	d0, d1, [x20, #0x118]
00000000001da6b8	ldr	x8, [x19]
00000000001da6bc	ldr	x8, [x8, #0x258]
00000000001da6c0	mov	x0, x19
00000000001da6c4	blr	x8
00000000001da6c8	ldp	d0, d1, [x20, #0x130]
00000000001da6cc	ldr	x8, [x19]
00000000001da6d0	ldr	x8, [x8, #0x268]
00000000001da6d4	mov	x0, x19
00000000001da6d8	blr	x8
00000000001da6dc	ldp	x29, x30, [sp, #0x20]
00000000001da6e0	ldp	x20, x19, [sp, #0x10]
00000000001da6e4	add	sp, sp, #0x30
00000000001da6e8	ret
```

### `CDGeometryLine::HighlightObject(ObjectHighlighterBase const&) const`

- **符号原名**：`__ZNK14CDGeometryLine15HighlightObjectERK21ObjectHighlighterBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
00000000001da5f4	sub	sp, sp, #0x40
00000000001da5f8	stp	x20, x19, [sp, #0x20]
00000000001da5fc	stp	x29, x30, [sp, #0x30]
00000000001da600	add	x29, sp, #0x30
00000000001da604	mov	x19, x1
00000000001da608	mov	x20, x0
00000000001da60c	add	x1, x0, #0x118
00000000001da610	ldr	x8, [x19]
00000000001da614	ldr	x9, [x8, #0x28]
00000000001da618	mov	x8, sp
00000000001da61c	movi	d0, #0000000000000000
00000000001da620	mov	x0, x19
00000000001da624	blr	x9
00000000001da628	add	x1, x20, #0x130
00000000001da62c	ldr	x8, [x19]
00000000001da630	ldr	x9, [x8, #0x28]
00000000001da634	mov	x8, sp
00000000001da638	movi	d0, #0000000000000000
00000000001da63c	mov	x0, x19
00000000001da640	blr	x9
00000000001da644	ldp	x29, x30, [sp, #0x30]
00000000001da648	ldp	x20, x19, [sp, #0x20]
00000000001da64c	add	sp, sp, #0x40
00000000001da650	ret
```

### `CDGeometryLine::IsInPolygon(CwPoly const&) const`

- **符号原名**：`__ZNK14CDGeometryLine11IsInPolygonERK6CwPoly`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000001da4e8	stp	x20, x19, [sp, #-0x20]!
00000000001da4ec	stp	x29, x30, [sp, #0x10]
00000000001da4f0	add	x29, sp, #0x10
00000000001da4f4	mov	x19, x1
00000000001da4f8	mov	x20, x0
00000000001da4fc	ldp	d0, d1, [x0, #0x118]
00000000001da500	mov	x0, x1
00000000001da504	bl	__ZNK6CwPoly8IsInsideEdd
00000000001da508	cbz	w0, 0x1da520
00000000001da50c	ldp	d0, d1, [x20, #0x130]
00000000001da510	mov	x0, x19
00000000001da514	ldp	x29, x30, [sp, #0x10]
00000000001da518	ldp	x20, x19, [sp], #0x20
00000000001da51c	b	__ZNK6CwPoly8IsInsideEdd
00000000001da520	ldp	x29, x30, [sp, #0x10]
00000000001da524	ldp	x20, x19, [sp], #0x20
00000000001da528	ret
```

### `CDGeometryLine::GetPos() const`

- **符号原名**：`__ZNK14CDGeometryLine6GetPosEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
00000000001dc19c	add	x9, x0, #0x118
00000000001dc1a0	ldr	d0, [x0, #0x128]
00000000001dc1a4	ldr	d1, [x0, #0x140]
00000000001dc1a8	fadd	d0, d0, d1
00000000001dc1ac	fmov	d1, #0.50000000
00000000001dc1b0	fmul	d0, d0, d1
00000000001dc1b4	ldr	q1, [x9]
00000000001dc1b8	ldr	q2, [x0, #0x130]
00000000001dc1bc	fadd.2d	v1, v1, v2
00000000001dc1c0	fmov.2d	v2, #0.50000000
00000000001dc1c4	fmul.2d	v1, v1, v2
00000000001dc1c8	str	q1, [x8]
00000000001dc1cc	str	d0, [x8, #0x10]
00000000001dc1d0	ret
```

