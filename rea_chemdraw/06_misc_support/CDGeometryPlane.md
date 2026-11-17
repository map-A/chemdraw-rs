# 类反汇编规范：`CDGeometryPlane`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：10

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDGeometryPlane::GetOwnBounds() const` | 50 | Complex |
| `CDGeometryPlane::IsInPolygon(CwPoly const&) const` | 26 | Medium |
| `CDGeometryPlane::Near(cs::PointTemplate3D<double> const&) const` | 75 | Complex |
| `CDGeometryPlane::HighlightObject(ObjectHighlighterBase const&) const` | 38 | Complex |
| `CDGeometryPlane::DrawGraphic(CwPortBase&) const` | 104 | Complex |
| `CDGeometryPlane::CalcCornersFromObjects(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&) const` | 258 | Complex |
| `CDGeometryPlane::GetPos() const` | 22 | Medium |
| `CDGeometryPlane::MinBasisObjects() const` | 2 | Trivial/Inline |
| `CDGeometryPlane::~CDGeometryPlane()` | 1 | Trivial/Inline |
| `CDGeometryPlane::~CDGeometryPlane()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDGeometryPlane::CalcCornersFromObjects(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&) const`

- **符号原名**：`__ZNK15CDGeometryPlane22CalcCornersFromObjectsERKN2cs15PointTemplate3DIdEES4_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：258 行

```asm
00000000001db6e8	stp	d11, d10, [sp, #-0x70]!
00000000001db6ec	stp	d9, d8, [sp, #0x10]
00000000001db6f0	stp	x28, x27, [sp, #0x20]
00000000001db6f4	stp	x24, x23, [sp, #0x30]
00000000001db6f8	stp	x22, x21, [sp, #0x40]
00000000001db6fc	stp	x20, x19, [sp, #0x50]
00000000001db700	stp	x29, x30, [sp, #0x60]
00000000001db704	add	x29, sp, #0x60
00000000001db708	sub	sp, sp, #0x1a0
00000000001db70c	mov	x20, x2
00000000001db710	mov	x21, x1
00000000001db714	mov	x19, x0
00000000001db718	mov	x8, #0x0
00000000001db71c	sub	x22, x29, #0xe8
00000000001db720	adrp	x9, 1185 ; 0x67c000
00000000001db724	add	x9, x9, #0x728
00000000001db728	add	x9, x9, #0x10
00000000001db72c	stur	x9, [x29, #-0xe8]
00000000001db730	sub	x9, x29, #0xe8
00000000001db734	mov	x10, #0x3ff0000000000000
00000000001db738	cmp	x8, #0x2
00000000001db73c	b.hi	0x1db764
00000000001db740	mov	w11, #0x28
00000000001db744	mov	w12, #0x2
00000000001db748	str	xzr, [x9, x11]
00000000001db74c	str	xzr, [x9, x12, lsl #3]
00000000001db750	add	x12, x12, #0x1
00000000001db754	add	x13, x8, x12
00000000001db758	add	x11, x11, #0x20
00000000001db75c	cmp	x13, #0x5
00000000001db760	b.ne	0x1db748
00000000001db764	add	x11, x22, x8, lsl #5
00000000001db768	add	x11, x11, x8, lsl #3
00000000001db76c	add	x12, x8, #0x1
00000000001db770	str	x10, [x11, #0x8]
00000000001db774	add	x9, x9, #0x28
00000000001db778	mov	x8, x12
00000000001db77c	cmp	x12, #0x4
00000000001db780	b.ne	0x1db738
00000000001db784	ldr	d0, [x21, #0x10]
00000000001db788	ldr	q1, [x21]
00000000001db78c	ldur	q2, [x22, #0x68]
00000000001db790	fsub.2d	v1, v2, v1
00000000001db794	stur	q1, [x22, #0x68]
00000000001db798	ldur	d1, [x29, #-0x70]
00000000001db79c	fsub	d0, d1, d0
00000000001db7a0	stur	d0, [x29, #-0x70]
00000000001db7a4	ldp	d0, d1, [x20, #0x8]
00000000001db7a8	bl	0x575b54 ; symbol stub for: _atan2
00000000001db7ac	sub	x23, x29, #0xe8
00000000001db7b0	sub	x0, x29, #0xe8
00000000001db7b4	bl	__ZN2cs16MatrixTemplate3DIdE9RotateByXEd
00000000001db7b8	ldp	d0, d1, [x21]
00000000001db7bc	ldp	d2, d3, [x20]
00000000001db7c0	fadd	d0, d0, d2
00000000001db7c4	fadd	d1, d1, d3
00000000001db7c8	ldr	d2, [x21, #0x10]
00000000001db7cc	ldr	d3, [x20, #0x10]
00000000001db7d0	fadd	d2, d2, d3
00000000001db7d4	ldur	d3, [x29, #-0xc0]
00000000001db7d8	ldur	d4, [x29, #-0xb0]
00000000001db7dc	fmul	d3, d1, d3
00000000001db7e0	ldur	d5, [x29, #-0xe0]
00000000001db7e4	ldur	d6, [x29, #-0xd0]
00000000001db7e8	fmadd	d3, d0, d5, d3
00000000001db7ec	ldur	d5, [x29, #-0xa0]
00000000001db7f0	ldur	d7, [x29, #-0x90]
00000000001db7f4	fmadd	d3, d2, d5, d3
00000000001db7f8	fmul	d1, d1, d4
00000000001db7fc	fmadd	d1, d0, d6, d1
00000000001db800	ldur	d0, [x29, #-0x80]
00000000001db804	ldur	d4, [x29, #-0x70]
00000000001db808	fadd	d0, d0, d3
00000000001db80c	fmadd	d1, d2, d7, d1
00000000001db810	fadd	d1, d4, d1
00000000001db814	bl	0x575b54 ; symbol stub for: _atan2
00000000001db818	fneg	d0, d0
00000000001db81c	sub	x0, x29, #0xe8
00000000001db820	bl	__ZN2cs16MatrixTemplate3DIdE9RotateByYEd
00000000001db824	ldp	x21, x8, [x19, #0x100]
00000000001db828	movi.2d	v3, #0000000000000000
00000000001db82c	movi.2d	v4, #0000000000000000
00000000001db830	cmp	x21, x8
00000000001db834	b.eq	0x1db988
00000000001db838	ldr	x8, [x19, #0x100]
00000000001db83c	cmp	x21, x8
00000000001db840	b.eq	0x1db8a4
00000000001db844	ldr	x0, [x21]
00000000001db848	ldr	x8, [x0]
00000000001db84c	ldr	x9, [x8, #0x1f8]
00000000001db850	add	x8, sp, #0x78
00000000001db854	stp	q4, q3, [sp, #0x50]
00000000001db858	blr	x9
00000000001db85c	add	x8, sp, #0x78
00000000001db860	ld1r.2d	{ v0 }, [x8], #8
00000000001db864	ldr	d1, [x8]
00000000001db868	ldr	d2, [sp, #0x88]
00000000001db86c	ldur	q3, [x22, #0x8]
00000000001db870	ldur	q4, [x22, #0x28]
00000000001db874	fmul.2d	v1, v4, v1[0]
00000000001db878	fmla.2d	v1, v3, v0
00000000001db87c	ldp	q4, q3, [sp, #0x50]
00000000001db880	ldur	q0, [x22, #0x48]
00000000001db884	fmla.2d	v1, v0, v2[0]
00000000001db888	ldur	q0, [x22, #0x68]
00000000001db88c	fadd.2d	v0, v1, v0
00000000001db890	fcmgt.2d	v1, v3, v0
00000000001db894	fcmgt.2d	v2, v0, v4
00000000001db898	bif.16b	v4, v0, v2
00000000001db89c	bif.16b	v3, v0, v1
00000000001db8a0	b	0x1db97c
00000000001db8a4	ldr	x0, [x21]
00000000001db8a8	ldr	x8, [x0]
00000000001db8ac	ldr	x9, [x8, #0x1f8]
00000000001db8b0	add	x8, sp, #0x78
00000000001db8b4	blr	x9
00000000001db8b8	ldr	d1, [sp, #0x78]
00000000001db8bc	ldr	d0, [sp, #0x80]
00000000001db8c0	stp	q0, q1, [sp, #0x40]
00000000001db8c4	ldur	d1, [x29, #-0xe0]
00000000001db8c8	ldur	d2, [x29, #-0xc0]
00000000001db8cc	ldr	d0, [sp, #0x88]
00000000001db8d0	str	q0, [sp, #0x60]
00000000001db8d4	add	x8, x23, #0x10
00000000001db8d8	add	x9, x23, #0x30
00000000001db8dc	add	x24, x23, #0x50
00000000001db8e0	ld1.d	{ v2 }[1], [x9]
00000000001db8e4	ld1.d	{ v1 }[1], [x8]
00000000001db8e8	stp	q1, q2, [sp]
00000000001db8ec	ldur	d0, [x29, #-0xa0]
00000000001db8f0	ldur	d1, [x29, #-0x80]
00000000001db8f4	ld1.d	{ v0 }[1], [x24]
00000000001db8f8	ldr	x0, [x21]
00000000001db8fc	ldr	x8, [x0]
00000000001db900	ldr	x9, [x8, #0x1f8]
00000000001db904	add	x8, x23, #0x70
00000000001db908	ld1.d	{ v1 }[1], [x8]
00000000001db90c	stp	q1, q0, [sp, #0x20]
00000000001db910	add	x8, sp, #0x100
00000000001db914	blr	x9
00000000001db918	ldp	d0, d1, [sp, #0x100]
00000000001db91c	ldr	d2, [sp, #0x110]
00000000001db920	ldur	d3, [x29, #-0xa0]
00000000001db924	ldur	q4, [x22, #0x8]
00000000001db928	ldur	q5, [x22, #0x28]
00000000001db92c	ldr	q6, [sp, #0x40]
00000000001db930	mov.d	v1[1], v6[0]
00000000001db934	fmul.2d	v5, v5, v1[0]
00000000001db938	ldr	q6, [sp, #0x50]
00000000001db93c	mov.d	v0[1], v6[0]
00000000001db940	ldr	q6, [sp, #0x10]
00000000001db944	fmul.2d	v1, v6, v1[1]
00000000001db948	ldr	q6, [sp]
00000000001db94c	fmla.2d	v1, v6, v0[1]
00000000001db950	ldr	q6, [sp, #0x60]
00000000001db954	mov.d	v2[1], v6[0]
00000000001db958	ld1.d	{ v3 }[1], [x24]
00000000001db95c	fmla.2d	v5, v4, v0[0]
00000000001db960	fmla.2d	v5, v3, v2[0]
00000000001db964	ldr	q0, [sp, #0x30]
00000000001db968	fmla.2d	v1, v0, v2[1]
00000000001db96c	ldur	q0, [x22, #0x68]
00000000001db970	ldr	q2, [sp, #0x20]
00000000001db974	fadd.2d	v4, v1, v2
00000000001db978	fadd.2d	v3, v5, v0
00000000001db97c	add	x21, x21, #0x8
00000000001db980	ldr	x8, [x19, #0x108]
00000000001db984	b	0x1db830
00000000001db988	stp	q4, q3, [sp, #0x50]
00000000001db98c	ldr	x8, [x19]
00000000001db990	ldr	x8, [x8, #0x50]
00000000001db994	mov	x0, x19
00000000001db998	mov	w1, #0x808
00000000001db99c	blr	x8
00000000001db9a0	bl	__ZNK9CDVariant8AsDoubleEv
00000000001db9a4	fadd	d0, d0, d0
00000000001db9a8	ldr	q1, [sp, #0x50]
00000000001db9ac	fsub	d8, d1, d0
00000000001db9b0	mov	d1, v1[1]
00000000001db9b4	fsub	d9, d1, d0
00000000001db9b8	ldr	q1, [sp, #0x60]
00000000001db9bc	fadd	d10, d1, d0
00000000001db9c0	mov	d1, v1[1]
00000000001db9c4	fadd	d11, d1, d0
00000000001db9c8	add	x8, sp, #0x78
00000000001db9cc	sub	x0, x29, #0xe8
00000000001db9d0	bl	__ZNK2cs16MatrixTemplate3DIdE16GetInverseMatrixEv
00000000001db9d4	ldp	d0, d19, [sp, #0xa0]
00000000001db9d8	ldp	d4, d1, [sp, #0x88]
00000000001db9dc	fmul	d2, d9, d0
00000000001db9e0	ldr	d3, [sp, #0x80]
00000000001db9e4	fmadd	d5, d8, d3, d2
00000000001db9e8	movi	d6, #0000000000000000
00000000001db9ec	ldp	d7, d16, [sp, #0xc0]
00000000001db9f0	fmadd	d5, d7, d6, d5
00000000001db9f4	ldp	d17, d23, [sp, #0xe0]
00000000001db9f8	ldr	d18, [sp, #0xd0]
00000000001db9fc	fadd	d5, d17, d5
00000000001dba00	ldr	d20, [sp, #0xb0]
00000000001dba04	fmul	d21, d9, d19
00000000001dba08	fmadd	d22, d8, d4, d21
00000000001dba0c	fmadd	d22, d16, d6, d22
00000000001dba10	ldr	d24, [sp, #0xf0]
00000000001dba14	fadd	d22, d23, d22
00000000001dba18	fmul	d25, d9, d20
00000000001dba1c	fmadd	d26, d8, d1, d25
00000000001dba20	fmadd	d26, d18, d6, d26
00000000001dba24	fadd	d26, d24, d26
00000000001dba28	stp	d5, d22, [x19, #0x118]
00000000001dba2c	fmadd	d2, d10, d3, d2
00000000001dba30	fmadd	d2, d7, d6, d2
00000000001dba34	fadd	d2, d17, d2
00000000001dba38	fmadd	d5, d10, d4, d21
00000000001dba3c	fmadd	d5, d16, d6, d5
00000000001dba40	fadd	d5, d23, d5
00000000001dba44	fmadd	d21, d10, d1, d25
00000000001dba48	fmadd	d21, d18, d6, d21
00000000001dba4c	fadd	d21, d24, d21
00000000001dba50	stp	d26, d2, [x19, #0x128]
00000000001dba54	stp	d5, d21, [x19, #0x138]
00000000001dba58	fmul	d0, d11, d0
00000000001dba5c	fmadd	d2, d10, d3, d0
00000000001dba60	fmadd	d2, d7, d6, d2
00000000001dba64	fadd	d2, d17, d2
00000000001dba68	fmul	d5, d11, d19
00000000001dba6c	fmadd	d19, d10, d4, d5
00000000001dba70	fmadd	d19, d16, d6, d19
00000000001dba74	fadd	d19, d23, d19
00000000001dba78	fmul	d20, d11, d20
00000000001dba7c	fmadd	d21, d10, d1, d20
00000000001dba80	fmadd	d21, d18, d6, d21
00000000001dba84	fadd	d21, d24, d21
00000000001dba88	stp	d2, d19, [x19, #0x148]
00000000001dba8c	fmadd	d0, d8, d3, d0
00000000001dba90	fmadd	d0, d7, d6, d0
00000000001dba94	fadd	d0, d17, d0
00000000001dba98	fmadd	d2, d8, d4, d5
00000000001dba9c	fmadd	d2, d16, d6, d2
00000000001dbaa0	fadd	d2, d23, d2
00000000001dbaa4	fmadd	d1, d8, d1, d20
00000000001dbaa8	fmadd	d1, d18, d6, d1
00000000001dbaac	fadd	d1, d24, d1
00000000001dbab0	stp	d21, d0, [x19, #0x158]
00000000001dbab4	stp	d2, d1, [x19, #0x168]
00000000001dbab8	add	x8, x19, #0x178
00000000001dbabc	ldr	q0, [x20]
00000000001dbac0	str	q0, [x8]
00000000001dbac4	ldr	d0, [x20, #0x10]
00000000001dbac8	str	d0, [x19, #0x188]
00000000001dbacc	add	sp, sp, #0x1a0
; ... (truncated 8 instructions)
```

### `CDGeometryPlane::DrawGraphic(CwPortBase&) const`

- **符号原名**：`__ZNK15CDGeometryPlane11DrawGraphicER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：104 行

```asm
00000000001daad0	sub	sp, sp, #0x50
00000000001daad4	stp	x22, x21, [sp, #0x20]
00000000001daad8	stp	x20, x19, [sp, #0x30]
00000000001daadc	stp	x29, x30, [sp, #0x40]
00000000001daae0	add	x29, sp, #0x40
00000000001daae4	mov	x19, x1
00000000001daae8	mov	x21, x0
00000000001daaec	add	x20, x0, #0x118
00000000001daaf0	ldr	x8, [x0]
00000000001daaf4	ldr	x8, [x8, #0xb8]
00000000001daaf8	blr	x8
00000000001daafc	ldr	x8, [x21]
00000000001dab00	ldr	x9, [x8, #0x308]
00000000001dab04	add	x8, sp, #0x8
00000000001dab08	mov	x0, x21
00000000001dab0c	blr	x9
00000000001dab10	ldrb	w2, [x21, #0x3b]
00000000001dab14	add	x1, sp, #0x8
00000000001dab18	mov	x0, x19
00000000001dab1c	bl	__ZN10CwPortBase14ChoosePenColorERK7CDColorb
00000000001dab20	mov	x0, x21
00000000001dab24	bl	__ZNK8CDObject14GetPropLineWidEv
00000000001dab28	movi	d1, #0000000000000000
00000000001dab2c	fmov	d2, #1.00000000
00000000001dab30	mov	x0, x19
00000000001dab34	bl	__Z9MyPenSizeR10CwPortBaseddd
00000000001dab38	stp	xzr, xzr, [sp, #0x8]
00000000001dab3c	str	xzr, [sp, #0x18]
00000000001dab40	add	x0, sp, #0x8
00000000001dab44	mov	x1, x20
00000000001dab48	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
00000000001dab4c	ldp	x9, x8, [sp, #0x10]
00000000001dab50	cmp	x9, x8
00000000001dab54	b.eq	0x1dab74
00000000001dab58	ldr	q0, [x21, #0x130]
00000000001dab5c	str	q0, [x9]
00000000001dab60	ldr	d0, [x21, #0x140]
00000000001dab64	str	d0, [x9, #0x10]
00000000001dab68	add	x9, x9, #0x18
00000000001dab6c	str	x9, [sp, #0x10]
00000000001dab70	b	0x1dab84
00000000001dab74	add	x1, x21, #0x130
00000000001dab78	add	x0, sp, #0x8
00000000001dab7c	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
00000000001dab80	ldp	x9, x8, [sp, #0x10]
00000000001dab84	add	x1, x20, #0x30
00000000001dab88	cmp	x9, x8
00000000001dab8c	b.eq	0x1dabac
00000000001dab90	ldr	q0, [x1]
00000000001dab94	str	q0, [x9]
00000000001dab98	ldr	d0, [x21, #0x158]
00000000001dab9c	str	d0, [x9, #0x10]
00000000001daba0	add	x9, x9, #0x18
00000000001daba4	str	x9, [sp, #0x10]
00000000001daba8	b	0x1dabb8
00000000001dabac	add	x0, sp, #0x8
00000000001dabb0	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
00000000001dabb4	ldp	x9, x8, [sp, #0x10]
00000000001dabb8	cmp	x9, x8
00000000001dabbc	b.eq	0x1dabdc
00000000001dabc0	ldr	q0, [x21, #0x160]
00000000001dabc4	str	q0, [x9]
00000000001dabc8	ldr	d0, [x21, #0x170]
00000000001dabcc	str	d0, [x9, #0x10]
00000000001dabd0	add	x9, x9, #0x18
00000000001dabd4	str	x9, [sp, #0x10]
00000000001dabd8	b	0x1dabec
00000000001dabdc	add	x1, x21, #0x160
00000000001dabe0	add	x0, sp, #0x8
00000000001dabe4	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
00000000001dabe8	ldp	x9, x8, [sp, #0x10]
00000000001dabec	cmp	x9, x8
00000000001dabf0	b.eq	0x1dac10
00000000001dabf4	ldr	q0, [x20]
00000000001dabf8	str	q0, [x9]
00000000001dabfc	ldr	d0, [x21, #0x128]
00000000001dac00	str	d0, [x9, #0x10]
00000000001dac04	add	x8, x9, #0x18
00000000001dac08	str	x8, [sp, #0x10]
00000000001dac0c	b	0x1dac1c
00000000001dac10	add	x0, sp, #0x8
00000000001dac14	mov	x1, x20
00000000001dac18	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
00000000001dac1c	ldr	x8, [x19]
00000000001dac20	ldr	x8, [x8, #0x298]
00000000001dac24	add	x1, sp, #0x8
00000000001dac28	mov	x0, x19
00000000001dac2c	blr	x8
00000000001dac30	ldr	x0, [sp, #0x8]
00000000001dac34	cbz	x0, 0x1dac40
00000000001dac38	str	x0, [sp, #0x10]
00000000001dac3c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001dac40	ldp	x29, x30, [sp, #0x40]
00000000001dac44	ldp	x20, x19, [sp, #0x30]
00000000001dac48	ldp	x22, x21, [sp, #0x20]
00000000001dac4c	add	sp, sp, #0x50
00000000001dac50	ret
00000000001dac54	mov	x19, x0
00000000001dac58	ldr	x0, [sp, #0x8]
00000000001dac5c	cbz	x0, 0x1dac68
00000000001dac60	str	x0, [sp, #0x10]
00000000001dac64	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001dac68	mov	x0, x19
00000000001dac6c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGeometryPlane::Near(cs::PointTemplate3D<double> const&) const`

- **符号原名**：`__ZNK15CDGeometryPlane4NearERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：75 行

```asm
00000000001da90c	sub	sp, sp, #0x70
00000000001da910	stp	d9, d8, [sp, #0x20]
00000000001da914	stp	x24, x23, [sp, #0x30]
00000000001da918	stp	x22, x21, [sp, #0x40]
00000000001da91c	stp	x20, x19, [sp, #0x50]
00000000001da920	stp	x29, x30, [sp, #0x60]
00000000001da924	add	x29, sp, #0x60
00000000001da928	mov	x19, x1
00000000001da92c	mov	x20, x0
00000000001da930	bl	__ZNK8CDObject18GetInternToleranceEv
00000000001da934	fmov	d8, d0
00000000001da938	ldr	x8, [x20]
00000000001da93c	ldr	x9, [x8, #0x1d0]
00000000001da940	mov	x8, sp
00000000001da944	mov	x0, x20
00000000001da948	blr	x9
00000000001da94c	ldp	d1, d0, [sp]
00000000001da950	fsub	d2, d0, d8
00000000001da954	fsub	d3, d1, d8
00000000001da958	ldr	d0, [sp, #0x18]
00000000001da95c	fadd	d4, d8, d0
00000000001da960	ldp	d5, d0, [x19]
00000000001da964	adrp	x8, 942 ; 0x588000
00000000001da968	ldr	d1, [x8, #0x3a0]
00000000001da96c	fadd	d6, d5, d1
00000000001da970	fadd	d4, d4, d1
00000000001da974	fadd	d7, d0, d1
00000000001da978	fcmp	d2, d6
00000000001da97c	fccmp	d4, d5, #0x4, ls
00000000001da980	fccmp	d3, d7, #0x2, gt
00000000001da984	b.hi	0x1da9fc
00000000001da988	ldr	d2, [sp, #0x10]
00000000001da98c	fadd	d2, d8, d2
00000000001da990	fadd	d1, d2, d1
00000000001da994	fcmp	d1, d0
00000000001da998	b.le	0x1da9fc
00000000001da99c	add	x21, x20, #0x118
00000000001da9a0	add	x22, x20, #0x130
00000000001da9a4	mov	x0, x19
00000000001da9a8	mov	x1, x21
00000000001da9ac	mov	x2, x22
00000000001da9b0	bl	__ZN2cs19DistToLineSegment2DINS_15PointTemplate3DIdEEEEdRKT_S5_S5_
00000000001da9b4	fcmp	d0, d8
00000000001da9b8	b.mi	0x1da9f4
00000000001da9bc	add	x23, x20, #0x148
00000000001da9c0	mov	x0, x19
00000000001da9c4	mov	x1, x22
00000000001da9c8	mov	x2, x23
00000000001da9cc	bl	__ZN2cs19DistToLineSegment2DINS_15PointTemplate3DIdEEEEdRKT_S5_S5_
00000000001da9d0	fcmp	d0, d8
00000000001da9d4	b.mi	0x1da9f4
00000000001da9d8	add	x20, x20, #0x160
00000000001da9dc	mov	x0, x19
00000000001da9e0	mov	x1, x23
00000000001da9e4	mov	x2, x20
00000000001da9e8	bl	__ZN2cs19DistToLineSegment2DINS_15PointTemplate3DIdEEEEdRKT_S5_S5_
00000000001da9ec	fcmp	d0, d8
00000000001da9f0	b.pl	0x1daa1c
00000000001da9f4	mov	w0, #0x1
00000000001da9f8	b	0x1daa00
00000000001da9fc	mov	w0, #0x0
00000000001daa00	ldp	x29, x30, [sp, #0x60]
00000000001daa04	ldp	x20, x19, [sp, #0x50]
00000000001daa08	ldp	x22, x21, [sp, #0x40]
00000000001daa0c	ldp	x24, x23, [sp, #0x30]
00000000001daa10	ldp	d9, d8, [sp, #0x20]
00000000001daa14	add	sp, sp, #0x70
00000000001daa18	ret
00000000001daa1c	mov	x0, x19
00000000001daa20	mov	x1, x20
00000000001daa24	mov	x2, x21
00000000001daa28	bl	__ZN2cs19DistToLineSegment2DINS_15PointTemplate3DIdEEEEdRKT_S5_S5_
00000000001daa2c	fcmp	d0, d8
00000000001daa30	cset	w0, mi
00000000001daa34	b	0x1daa00
```

### `CDGeometryPlane::GetOwnBounds() const`

- **符号原名**：`__ZNK15CDGeometryPlane12GetOwnBoundsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：50 行

```asm
00000000001da7dc	stp	x22, x21, [sp, #-0x30]!
00000000001da7e0	stp	x20, x19, [sp, #0x10]
00000000001da7e4	stp	x29, x30, [sp, #0x20]
00000000001da7e8	add	x29, sp, #0x20
00000000001da7ec	mov	x20, x0
00000000001da7f0	mov	x19, x8
00000000001da7f4	ldp	x9, x8, [x0, #0x100]
00000000001da7f8	sub	x21, x8, x9
00000000001da7fc	ldr	x8, [x0]
00000000001da800	ldr	x8, [x8, #0x460]
00000000001da804	blr	x8
00000000001da808	sxtw	x8, w0
00000000001da80c	cmp	x8, x21, asr #3
00000000001da810	b.hi	0x1da824
00000000001da814	ldr	x8, [x20]
00000000001da818	ldr	x8, [x8, #0xb8]
00000000001da81c	mov	x0, x20
00000000001da820	blr	x8
00000000001da824	ldp	d0, d1, [x20, #0x118]
00000000001da828	ldp	d2, d3, [x20, #0x130]
00000000001da82c	fcmp	d0, d2
00000000001da830	fcsel	d4, d0, d2, gt
00000000001da834	fcsel	d0, d2, d0, gt
00000000001da838	fcmp	d1, d3
00000000001da83c	fcsel	d2, d1, d3, gt
00000000001da840	fcsel	d1, d3, d1, gt
00000000001da844	ldp	d3, d5, [x20, #0x148]
00000000001da848	fcmp	d1, d5
00000000001da84c	fcsel	d1, d1, d5, mi
00000000001da850	fcmp	d0, d3
00000000001da854	fcsel	d0, d0, d3, mi
00000000001da858	fcmp	d2, d5
00000000001da85c	fcsel	d2, d2, d5, gt
00000000001da860	fcmp	d4, d3
00000000001da864	fcsel	d3, d4, d3, gt
00000000001da868	ldp	d4, d5, [x20, #0x160]
00000000001da86c	fcmp	d1, d5
00000000001da870	fcsel	d1, d1, d5, mi
00000000001da874	fcmp	d0, d4
00000000001da878	fcsel	d0, d0, d4, mi
00000000001da87c	stp	d1, d0, [x19]
00000000001da880	fcmp	d2, d5
00000000001da884	fcsel	d0, d2, d5, gt
00000000001da888	fcmp	d3, d4
00000000001da88c	fcsel	d1, d3, d4, gt
00000000001da890	stp	d0, d1, [x19, #0x10]
00000000001da894	ldp	x29, x30, [sp, #0x20]
00000000001da898	ldp	x20, x19, [sp, #0x10]
00000000001da89c	ldp	x22, x21, [sp], #0x30
00000000001da8a0	ret
```

### `CDGeometryPlane::HighlightObject(ObjectHighlighterBase const&) const`

- **符号原名**：`__ZNK15CDGeometryPlane15HighlightObjectERK21ObjectHighlighterBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：38 行

```asm
00000000001daa38	sub	sp, sp, #0x40
00000000001daa3c	stp	x20, x19, [sp, #0x20]
00000000001daa40	stp	x29, x30, [sp, #0x30]
00000000001daa44	add	x29, sp, #0x30
00000000001daa48	mov	x19, x1
00000000001daa4c	mov	x20, x0
00000000001daa50	add	x1, x0, #0x118
00000000001daa54	ldr	x8, [x19]
00000000001daa58	ldr	x9, [x8, #0x28]
00000000001daa5c	mov	x8, sp
00000000001daa60	movi	d0, #0000000000000000
00000000001daa64	mov	x0, x19
00000000001daa68	blr	x9
00000000001daa6c	add	x1, x20, #0x130
00000000001daa70	ldr	x8, [x19]
00000000001daa74	ldr	x9, [x8, #0x28]
00000000001daa78	mov	x8, sp
00000000001daa7c	movi	d0, #0000000000000000
00000000001daa80	mov	x0, x19
00000000001daa84	blr	x9
00000000001daa88	add	x1, x20, #0x148
00000000001daa8c	ldr	x8, [x19]
00000000001daa90	ldr	x9, [x8, #0x28]
00000000001daa94	mov	x8, sp
00000000001daa98	movi	d0, #0000000000000000
00000000001daa9c	mov	x0, x19
00000000001daaa0	blr	x9
00000000001daaa4	add	x1, x20, #0x160
00000000001daaa8	ldr	x8, [x19]
00000000001daaac	ldr	x9, [x8, #0x28]
00000000001daab0	mov	x8, sp
00000000001daab4	movi	d0, #0000000000000000
00000000001daab8	mov	x0, x19
00000000001daabc	blr	x9
00000000001daac0	ldp	x29, x30, [sp, #0x30]
00000000001daac4	ldp	x20, x19, [sp, #0x20]
00000000001daac8	add	sp, sp, #0x40
00000000001daacc	ret
```

### `CDGeometryPlane::IsInPolygon(CwPoly const&) const`

- **符号原名**：`__ZNK15CDGeometryPlane11IsInPolygonERK6CwPoly`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：26 行

```asm
00000000001da8a4	stp	x20, x19, [sp, #-0x20]!
00000000001da8a8	stp	x29, x30, [sp, #0x10]
00000000001da8ac	add	x29, sp, #0x10
00000000001da8b0	mov	x19, x1
00000000001da8b4	mov	x20, x0
00000000001da8b8	ldp	d0, d1, [x0, #0x118]
00000000001da8bc	mov	x0, x1
00000000001da8c0	bl	__ZNK6CwPoly8IsInsideEdd
00000000001da8c4	cbz	w0, 0x1da8fc
00000000001da8c8	ldp	d0, d1, [x20, #0x130]
00000000001da8cc	mov	x0, x19
00000000001da8d0	bl	__ZNK6CwPoly8IsInsideEdd
00000000001da8d4	cbz	w0, 0x1da8fc
00000000001da8d8	ldp	d0, d1, [x20, #0x148]
00000000001da8dc	mov	x0, x19
00000000001da8e0	bl	__ZNK6CwPoly8IsInsideEdd
00000000001da8e4	cbz	w0, 0x1da8fc
00000000001da8e8	ldp	d0, d1, [x20, #0x160]
00000000001da8ec	mov	x0, x19
00000000001da8f0	ldp	x29, x30, [sp, #0x10]
00000000001da8f4	ldp	x20, x19, [sp], #0x20
00000000001da8f8	b	__ZNK6CwPoly8IsInsideEdd
00000000001da8fc	mov	w0, #0x0
00000000001da900	ldp	x29, x30, [sp, #0x10]
00000000001da904	ldp	x20, x19, [sp], #0x20
00000000001da908	ret
```

### `CDGeometryPlane::GetPos() const`

- **符号原名**：`__ZNK15CDGeometryPlane6GetPosEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
00000000001dc1e4	add	x9, x0, #0x118
00000000001dc1e8	ldr	d0, [x0, #0x128]
00000000001dc1ec	ldr	d1, [x0, #0x140]
00000000001dc1f0	fadd	d0, d0, d1
00000000001dc1f4	ldr	d1, [x0, #0x158]
00000000001dc1f8	fadd	d0, d0, d1
00000000001dc1fc	ldr	d1, [x0, #0x170]
00000000001dc200	fadd	d0, d0, d1
00000000001dc204	fmov	d1, #0.25000000
00000000001dc208	fmul	d0, d0, d1
00000000001dc20c	ldr	q1, [x9]
00000000001dc210	ldr	q2, [x0, #0x130]
00000000001dc214	fadd.2d	v1, v1, v2
00000000001dc218	ldr	q2, [x9, #0x30]
00000000001dc21c	fadd.2d	v1, v1, v2
00000000001dc220	ldr	q2, [x0, #0x160]
00000000001dc224	fadd.2d	v1, v1, v2
00000000001dc228	fmov.2d	v2, #0.25000000
00000000001dc22c	fmul.2d	v1, v1, v2
00000000001dc230	str	q1, [x8]
00000000001dc234	str	d0, [x8, #0x10]
00000000001dc238	ret
```

