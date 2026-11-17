# 类反汇编规范：`CDPlanarObject`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：25

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDPlanarObject::CanBeFlattened() const` | 12 | Medium |
| `CDPlanarObject::GetPos() const` | 5 | Medium |
| `CDPlanarObject::SetPos(cs::PointTemplate3D<double> const&)` | 3 | Trivial/Inline |
| `CDPlanarObject::GetCenter() const` | 5 | Medium |
| `CDPlanarObject::GetMajorAxis() const` | 6 | Medium |
| `CDPlanarObject::GetMinorAxis() const` | 5 | Medium |
| `CDPlanarObject::GetMajorAxisEnd() const` | 10 | Medium |
| `CDPlanarObject::GetMinorAxisEnd() const` | 9 | Medium |
| `CDPlanarObject::SetMajorAxisEnd(cs::PointTemplate3D<double> const&)` | 18 | Medium |
| `CDPlanarObject::SetMinorAxisEnd(cs::PointTemplate3D<double> const&)` | 18 | Medium |
| `CDPlanarObject::MakeSquareWhenTransforming() const` | 2 | Trivial/Inline |
| `CDPlanarObject::CDPlanarObject(Page const*)` | 15 | Medium |
| `CDPlanarObject::~CDPlanarObject()` | 21 | Medium |
| `CDPlanarObject::~CDPlanarObject()` | 1 | Trivial/Inline |
| `CDPlanarObject::~CDPlanarObject()` | 1 | Trivial/Inline |
| `CDPlanarObject::Invalidate() const` | 3 | Trivial/Inline |
| `CDPlanarObject::CalculateMatrixes() const` | 363 | Complex |
| `CDPlanarObject::SetCenter(cs::PointTemplate3D<double> const&)` | 49 | Complex |
| `CDPlanarObject::SetMajorAxis(cs::PointTemplate3D<double> const&)` | 51 | Complex |
| `CDPlanarObject::SetMinorAxis(cs::PointTemplate3D<double> const&)` | 50 | Complex |
| `CDPlanarObject::Flip(FlipType, cs::PointTemplate3D<double> const&, bool)` | 74 | Complex |
| `CDPlanarObject::Flatten()` | 41 | Complex |
| `CDPlanarObject::Transform(cs::MatrixTemplate2D<double> const&)` | 71 | Complex |
| `CDPlanarObject::Transform(cs::MatrixTemplate3D<double> const&)` | 92 | Complex |
| `CDPlanarObject::PointToObjectPlane(cs::PointTemplate3D<double> const&) const` | 111 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDPlanarObject::CalculateMatrixes() const`

- **符号原名**：`__ZNK14CDPlanarObject17CalculateMatrixesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：363 行

```asm
000000000020bd44	sub	sp, sp, #0x190
000000000020bd48	stp	d9, d8, [sp, #0x140]
000000000020bd4c	stp	x28, x27, [sp, #0x150]
000000000020bd50	stp	x22, x21, [sp, #0x160]
000000000020bd54	stp	x20, x19, [sp, #0x170]
000000000020bd58	stp	x29, x30, [sp, #0x180]
000000000020bd5c	add	x29, sp, #0x180
000000000020bd60	ldrb	w8, [x0, #0x138]
000000000020bd64	cbz	w8, 0x20c294
000000000020bd68	mov	x19, x0
000000000020bd6c	add	x21, sp, #0xb8
000000000020bd70	ldr	x8, [x0]
000000000020bd74	ldr	x8, [x8, #0xb8]
000000000020bd78	blr	x8
000000000020bd7c	mov	x8, #0x0
000000000020bd80	adrp	x20, 1137 ; 0x67c000
000000000020bd84	add	x20, x20, #0x728
000000000020bd88	add	x9, x20, #0x10
000000000020bd8c	str	x9, [sp, #0xb8]
000000000020bd90	mov	x9, #0x3ff0000000000000
000000000020bd94	add	x10, sp, #0xb8
000000000020bd98	cmp	x8, #0x2
000000000020bd9c	b.hi	0x20bdc4
000000000020bda0	mov	w11, #0x28
000000000020bda4	mov	w12, #0x2
000000000020bda8	str	xzr, [x10, x11]
000000000020bdac	str	xzr, [x10, x12, lsl #3]
000000000020bdb0	add	x12, x12, #0x1
000000000020bdb4	add	x13, x8, x12
000000000020bdb8	add	x11, x11, #0x20
000000000020bdbc	cmp	x13, #0x5
000000000020bdc0	b.ne	0x20bda8
000000000020bdc4	add	x11, x21, x8, lsl #5
000000000020bdc8	add	x11, x11, x8, lsl #3
000000000020bdcc	add	x12, x8, #0x1
000000000020bdd0	str	x9, [x11, #0x8]
000000000020bdd4	add	x10, x10, #0x28
000000000020bdd8	mov	x8, x12
000000000020bddc	cmp	x12, #0x4
000000000020bde0	b.ne	0x20bd98
000000000020bde4	ldr	x8, [x19]
000000000020bde8	ldr	x9, [x8, #0x440]
000000000020bdec	add	x8, sp, #0x10
000000000020bdf0	mov	x0, x19
000000000020bdf4	blr	x9
000000000020bdf8	ldr	d0, [sp, #0x20]
000000000020bdfc	ldr	q1, [sp, #0x10]
000000000020be00	ldur	q2, [x21, #0x68]
000000000020be04	fsub.2d	v1, v2, v1
000000000020be08	stur	q1, [x21, #0x68]
000000000020be0c	ldr	d1, [sp, #0x130]
000000000020be10	fsub	d0, d1, d0
000000000020be14	str	d0, [sp, #0x130]
000000000020be18	ldr	x8, [x19]
000000000020be1c	ldr	x9, [x8, #0x448]
000000000020be20	add	x8, sp, #0x10
000000000020be24	mov	x0, x19
000000000020be28	blr	x9
000000000020be2c	ldr	d0, [sp, #0x18]
000000000020be30	fcmp	d0, #0.0
000000000020be34	b.ne	0x20be58
000000000020be38	ldr	x8, [x19]
000000000020be3c	ldr	x9, [x8, #0x448]
000000000020be40	add	x8, sp, #0xa0
000000000020be44	mov	x0, x19
000000000020be48	blr	x9
000000000020be4c	ldr	d0, [sp, #0xb0]
000000000020be50	fcmp	d0, #0.0
000000000020be54	b.eq	0x20bf30
000000000020be58	ldr	x8, [x19]
000000000020be5c	ldr	x9, [x8, #0x448]
000000000020be60	add	x8, sp, #0x10
000000000020be64	mov	x0, x19
000000000020be68	blr	x9
000000000020be6c	ldr	d0, [sp, #0x20]
000000000020be70	fcmp	d0, #0.0
000000000020be74	b.eq	0x20bebc
000000000020be78	ldr	x8, [x19]
000000000020be7c	ldr	x9, [x8, #0x448]
000000000020be80	add	x8, sp, #0x10
000000000020be84	mov	x0, x19
000000000020be88	blr	x9
000000000020be8c	ldr	d8, [sp, #0x20]
000000000020be90	ldr	x8, [x19]
000000000020be94	ldr	x9, [x8, #0x448]
000000000020be98	add	x8, sp, #0xa0
000000000020be9c	mov	x0, x19
000000000020bea0	blr	x9
000000000020bea4	ldr	d1, [sp, #0xa8]
000000000020bea8	fmov	d0, d8
000000000020beac	bl	0x575b54 ; symbol stub for: _atan2
000000000020beb0	fneg	d0, d0
000000000020beb4	add	x0, sp, #0xb8
000000000020beb8	bl	__ZN2cs16MatrixTemplate3DIdE9RotateByXEd
000000000020bebc	ldr	x8, [x19]
000000000020bec0	ldr	x9, [x8, #0x458]
000000000020bec4	add	x8, sp, #0x10
000000000020bec8	mov	x0, x19
000000000020becc	blr	x9
000000000020bed0	ldp	d1, d3, [sp, #0x10]
000000000020bed4	ldr	d2, [sp, #0x20]
000000000020bed8	ldr	d0, [sp, #0xc8]
000000000020bedc	ldr	d4, [sp, #0xe8]
000000000020bee0	fmul	d4, d3, d4
000000000020bee4	fmadd	d0, d1, d0, d4
000000000020bee8	ldr	d4, [sp, #0x108]
000000000020beec	ldr	d5, [sp, #0x128]
000000000020bef0	fmadd	d0, d2, d4, d0
000000000020bef4	fadd	d0, d5, d0
000000000020bef8	fcmp	d0, #0.0
000000000020befc	b.eq	0x20bf30
000000000020bf00	ldr	d4, [sp, #0xc0]
000000000020bf04	ldr	d5, [sp, #0xe0]
000000000020bf08	ldr	d6, [sp, #0x100]
000000000020bf0c	ldr	d7, [sp, #0x120]
000000000020bf10	fmul	d3, d3, d5
000000000020bf14	fmadd	d1, d1, d4, d3
000000000020bf18	fmadd	d1, d2, d6, d1
000000000020bf1c	fadd	d1, d1, d7
000000000020bf20	bl	0x575b54 ; symbol stub for: _atan2
000000000020bf24	fneg	d0, d0
000000000020bf28	add	x0, sp, #0xb8
000000000020bf2c	bl	__ZN2cs16MatrixTemplate3DIdE9RotateByZEd
000000000020bf30	ldr	x8, [x19]
000000000020bf34	ldr	x9, [x8, #0x460]
000000000020bf38	add	x8, sp, #0x10
000000000020bf3c	mov	x0, x19
000000000020bf40	blr	x9
000000000020bf44	ldp	d1, d3, [sp, #0x10]
000000000020bf48	ldr	d2, [sp, #0x20]
000000000020bf4c	ldr	d0, [sp, #0xd0]
000000000020bf50	ldr	d4, [sp, #0xf0]
000000000020bf54	fmul	d4, d3, d4
000000000020bf58	fmadd	d0, d1, d0, d4
000000000020bf5c	ldr	d4, [sp, #0x110]
000000000020bf60	ldr	d5, [sp, #0x130]
000000000020bf64	fmadd	d0, d2, d4, d0
000000000020bf68	fadd	d0, d5, d0
000000000020bf6c	fcmp	d0, #0.0
000000000020bf70	b.eq	0x20bfa4
000000000020bf74	ldr	d4, [sp, #0xc8]
000000000020bf78	ldr	d5, [sp, #0xe8]
000000000020bf7c	ldr	d6, [sp, #0x108]
000000000020bf80	ldr	d7, [sp, #0x128]
000000000020bf84	fmul	d3, d3, d5
000000000020bf88	fmadd	d1, d1, d4, d3
000000000020bf8c	fmadd	d1, d2, d6, d1
000000000020bf90	fadd	d1, d7, d1
000000000020bf94	bl	0x575b54 ; symbol stub for: _atan2
000000000020bf98	fneg	d0, d0
000000000020bf9c	add	x0, sp, #0xb8
000000000020bfa0	bl	__ZN2cs16MatrixTemplate3DIdE9RotateByXEd
000000000020bfa4	ldr	x8, [x19]
000000000020bfa8	ldr	x9, [x8, #0x440]
000000000020bfac	add	x8, sp, #0x10
000000000020bfb0	mov	x0, x19
000000000020bfb4	blr	x9
000000000020bfb8	ldr	x8, [x19]
000000000020bfbc	ldr	x9, [x8, #0x450]
000000000020bfc0	add	x8, sp, #0xa0
000000000020bfc4	mov	x0, x19
000000000020bfc8	blr	x9
000000000020bfcc	ldp	d0, d2, [sp, #0x10]
000000000020bfd0	ldp	d1, d3, [sp, #0xa0]
000000000020bfd4	fadd	d1, d0, d1
000000000020bfd8	fadd	d2, d2, d3
000000000020bfdc	ldr	d0, [sp, #0x20]
000000000020bfe0	ldr	d3, [sp, #0xb0]
000000000020bfe4	fadd	d3, d0, d3
000000000020bfe8	ldr	d0, [sp, #0xc0]
000000000020bfec	ldr	d4, [sp, #0xe0]
000000000020bff0	fmul	d4, d2, d4
000000000020bff4	fmadd	d0, d1, d0, d4
000000000020bff8	ldr	d4, [sp, #0x100]
000000000020bffc	ldr	d5, [sp, #0x120]
000000000020c000	fmadd	d0, d3, d4, d0
000000000020c004	fadd	d0, d5, d0
000000000020c008	fcmp	d0, #0.0
000000000020c00c	b.eq	0x20c044
000000000020c010	ldr	d4, [sp, #0xc8]
000000000020c014	ldr	d5, [sp, #0xe8]
000000000020c018	ldr	d6, [sp, #0x108]
000000000020c01c	ldr	d7, [sp, #0x128]
000000000020c020	fmul	d2, d2, d5
000000000020c024	fmadd	d1, d1, d4, d2
000000000020c028	fmadd	d1, d3, d6, d1
000000000020c02c	fadd	d1, d7, d1
000000000020c030	bl	0x575b54 ; symbol stub for: _atan2
000000000020c034	fneg	d0, d0
000000000020c038	add	x0, sp, #0xb8
000000000020c03c	movi	d1, #0000000000000000
000000000020c040	bl	__ZN2cs16MatrixTemplate3DIdE7SkewByYEdd
000000000020c044	ldr	x8, [x19]
000000000020c048	ldr	x8, [x8, #0x490]
000000000020c04c	mov	x0, x19
000000000020c050	blr	x8
000000000020c054	cbz	w0, 0x20c140
000000000020c058	ldr	x8, [x19]
000000000020c05c	ldr	x9, [x8, #0x440]
000000000020c060	add	x8, sp, #0x10
000000000020c064	mov	x0, x19
000000000020c068	blr	x9
000000000020c06c	ldr	x8, [x19]
000000000020c070	ldr	x9, [x8, #0x450]
000000000020c074	add	x8, sp, #0xa0
000000000020c078	mov	x0, x19
000000000020c07c	blr	x9
000000000020c080	ldp	d0, d1, [sp, #0x10]
000000000020c084	ldp	d2, d3, [sp, #0xa0]
000000000020c088	fadd	d0, d0, d2
000000000020c08c	fadd	d1, d1, d3
000000000020c090	ldr	d2, [sp, #0x20]
000000000020c094	ldr	d3, [sp, #0xb0]
000000000020c098	fadd	d2, d2, d3
000000000020c09c	ldp	d3, d4, [sp, #0xe0]
000000000020c0a0	fmul	d3, d1, d3
000000000020c0a4	ldp	d5, d6, [sp, #0xc0]
000000000020c0a8	fmadd	d3, d0, d5, d3
000000000020c0ac	ldp	d5, d7, [sp, #0x100]
000000000020c0b0	fmadd	d3, d2, d5, d3
000000000020c0b4	fmul	d1, d1, d4
000000000020c0b8	fmadd	d0, d0, d6, d1
000000000020c0bc	ldp	d1, d4, [sp, #0x120]
000000000020c0c0	fadd	d1, d1, d3
000000000020c0c4	fmadd	d0, d2, d7, d0
000000000020c0c8	fadd	d0, d4, d0
000000000020c0cc	fmul	d0, d0, d0
000000000020c0d0	fmadd	d0, d1, d1, d0
000000000020c0d4	fsqrt	d8, d0
000000000020c0d8	fcmp	d8, #0.0
000000000020c0dc	b.eq	0x20c140
000000000020c0e0	ldr	x8, [x19]
000000000020c0e4	ldr	x9, [x8, #0x448]
000000000020c0e8	add	x8, sp, #0x10
000000000020c0ec	mov	x0, x19
000000000020c0f0	blr	x9
000000000020c0f4	ldp	d0, d1, [sp, #0x10]
000000000020c0f8	fmul	d1, d1, d1
000000000020c0fc	fmadd	d0, d0, d0, d1
000000000020c100	ldr	d1, [sp, #0x20]
000000000020c104	fmadd	d0, d1, d1, d0
000000000020c108	fsqrt	d0, d0
000000000020c10c	fdiv	d0, d0, d8
000000000020c110	ldr	d1, [sp, #0xc8]
000000000020c114	ldr	d2, [sp, #0xe8]
000000000020c118	fmul	d1, d1, d0
000000000020c11c	fmul	d2, d2, d0
000000000020c120	str	d1, [sp, #0xc8]
000000000020c124	str	d2, [sp, #0xe8]
000000000020c128	ldr	d1, [sp, #0x108]
; ... (truncated 113 instructions)
```

### `CDPlanarObject::PointToObjectPlane(cs::PointTemplate3D<double> const&) const`

- **符号原名**：`__ZNK14CDPlanarObject18PointToObjectPlaneERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：111 行

```asm
000000000020cc4c	sub	sp, sp, #0xc0
000000000020cc50	stp	d9, d8, [sp, #0x80]
000000000020cc54	stp	x22, x21, [sp, #0x90]
000000000020cc58	stp	x20, x19, [sp, #0xa0]
000000000020cc5c	stp	x29, x30, [sp, #0xb0]
000000000020cc60	add	x29, sp, #0xb0
000000000020cc64	mov	x21, x1
000000000020cc68	mov	x20, x0
000000000020cc6c	mov	x19, x8
000000000020cc70	ldr	x8, [x0]
000000000020cc74	ldr	x9, [x8, #0x440]
000000000020cc78	sub	x8, x29, #0x50
000000000020cc7c	blr	x9
000000000020cc80	ldur	d0, [x29, #-0x40]
000000000020cc84	ldr	d1, [x21, #0x10]
000000000020cc88	fcmp	d0, d1
000000000020cc8c	b.ne	0x20cd34
000000000020cc90	ldr	x8, [x20]
000000000020cc94	ldr	x9, [x8, #0x448]
000000000020cc98	add	x8, sp, #0x48
000000000020cc9c	mov	x0, x20
000000000020cca0	blr	x9
000000000020cca4	ldr	d0, [sp, #0x58]
000000000020cca8	fcmp	d0, #0.0
000000000020ccac	b.ne	0x20cd34
000000000020ccb0	ldr	x8, [x20]
000000000020ccb4	ldr	x9, [x8, #0x450]
000000000020ccb8	add	x8, sp, #0x30
000000000020ccbc	mov	x0, x20
000000000020ccc0	blr	x9
000000000020ccc4	ldr	d0, [sp, #0x40]
000000000020ccc8	fcmp	d0, #0.0
000000000020cccc	b.ne	0x20cd34
000000000020ccd0	ldr	x8, [x20]
000000000020ccd4	ldr	x9, [x8, #0x448]
000000000020ccd8	add	x8, sp, #0x18
000000000020ccdc	mov	x0, x20
000000000020cce0	blr	x9
000000000020cce4	ldp	d0, d1, [sp, #0x18]
000000000020cce8	fmul	d1, d1, d1
000000000020ccec	fmadd	d0, d0, d0, d1
000000000020ccf0	fsqrt	d8, d0
000000000020ccf4	ldr	x8, [x20]
000000000020ccf8	ldr	x9, [x8, #0x450]
000000000020ccfc	mov	x8, sp
000000000020cd00	mov	x0, x20
000000000020cd04	blr	x9
000000000020cd08	ldp	d0, d1, [sp]
000000000020cd0c	fmul	d1, d1, d1
000000000020cd10	fmadd	d0, d0, d0, d1
000000000020cd14	fsqrt	d0, d0
000000000020cd18	fcmp	d8, d0
000000000020cd1c	b.ne	0x20cd34
000000000020cd20	ldr	q0, [x21]
000000000020cd24	str	q0, [x19]
000000000020cd28	ldr	d0, [x21, #0x10]
000000000020cd2c	str	d0, [x19, #0x10]
000000000020cd30	b	0x20cdf0
000000000020cd34	ldr	x8, [x20]
000000000020cd38	ldr	x8, [x8, #0xb8]
000000000020cd3c	mov	x0, x20
000000000020cd40	blr	x8
000000000020cd44	ldr	d0, [x21, #0x10]
000000000020cd48	mov	x8, #0x4059000000000000
000000000020cd4c	fmov	d1, x8
000000000020cd50	fadd	d0, d0, d1
000000000020cd54	ldr	q1, [x21]
000000000020cd58	stur	q1, [x29, #-0x50]
000000000020cd5c	stur	d0, [x29, #-0x40]
000000000020cd60	mov	x0, x20
000000000020cd64	bl	__ZNK14CDPlanarObject17CalculateMatrixesEv
000000000020cd68	ldr	x0, [x20, #0x148]
000000000020cd6c	add	x8, sp, #0x48
000000000020cd70	mov	x1, x21
000000000020cd74	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
000000000020cd78	mov	x0, x20
000000000020cd7c	bl	__ZNK14CDPlanarObject17CalculateMatrixesEv
000000000020cd80	ldr	x0, [x20, #0x148]
000000000020cd84	add	x8, sp, #0x30
000000000020cd88	sub	x1, x29, #0x50
000000000020cd8c	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
000000000020cd90	ldp	d1, d2, [sp, #0x30]
000000000020cd94	ldp	d3, d0, [sp, #0x48]
000000000020cd98	fsub	d5, d1, d3
000000000020cd9c	fsub	d2, d2, d0
000000000020cda0	ldr	d4, [sp, #0x40]
000000000020cda4	ldr	d1, [sp, #0x58]
000000000020cda8	fsub	d4, d4, d1
000000000020cdac	fcmp	d4, #0.0
000000000020cdb0	b.eq	0x20cdc4
000000000020cdb4	fdiv	d6, d1, d4
000000000020cdb8	fmul	d5, d5, d6
000000000020cdbc	fmul	d2, d2, d6
000000000020cdc0	fmul	d4, d4, d6
000000000020cdc4	fsub	d3, d3, d5
000000000020cdc8	fsub	d0, d0, d2
000000000020cdcc	stp	d3, d0, [sp, #0x48]
000000000020cdd0	fsub	d0, d1, d4
000000000020cdd4	str	d0, [sp, #0x58]
000000000020cdd8	mov	x0, x20
000000000020cddc	bl	__ZNK14CDPlanarObject17CalculateMatrixesEv
000000000020cde0	ldr	x0, [x20, #0x140]
000000000020cde4	add	x1, sp, #0x48
000000000020cde8	mov	x8, x19
000000000020cdec	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
000000000020cdf0	ldp	x29, x30, [sp, #0xb0]
000000000020cdf4	ldp	x20, x19, [sp, #0xa0]
000000000020cdf8	ldp	x22, x21, [sp, #0x90]
000000000020cdfc	ldp	d9, d8, [sp, #0x80]
000000000020ce00	add	sp, sp, #0xc0
000000000020ce04	ret
```

### `CDPlanarObject::Transform(cs::MatrixTemplate3D<double> const&)`

- **符号原名**：`__ZN14CDPlanarObject9TransformERKN2cs16MatrixTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：92 行

```asm
000000000020cadc	sub	sp, sp, #0x90
000000000020cae0	stp	d11, d10, [sp, #0x40]
000000000020cae4	stp	d9, d8, [sp, #0x50]
000000000020cae8	stp	x22, x21, [sp, #0x60]
000000000020caec	stp	x20, x19, [sp, #0x70]
000000000020caf0	stp	x29, x30, [sp, #0x80]
000000000020caf4	add	x29, sp, #0x80
000000000020caf8	mov	x20, x1
000000000020cafc	mov	x19, x0
000000000020cb00	bl	__ZN8CDObject9TransformERKN2cs16MatrixTemplate3DIdEE
000000000020cb04	mov	w0, #0x68
000000000020cb08	bl	0x5759bc ; symbol stub for: __Znwm
000000000020cb0c	mov	x21, x0
000000000020cb10	mov	x1, x19
000000000020cb14	mov	w2, #0xcb
000000000020cb18	bl	__ZN20UndoMovePlanarObjectC2EP14CDPlanarObjecti
000000000020cb1c	ldr	x8, [x19]
000000000020cb20	ldr	x8, [x8, #0x1c8]
000000000020cb24	mov	x0, x19
000000000020cb28	mov	x1, x21
000000000020cb2c	mov	w2, #0x0
000000000020cb30	blr	x8
000000000020cb34	ldr	x8, [x19]
000000000020cb38	ldr	x8, [x8, #0xb0]
000000000020cb3c	mov	x0, x19
000000000020cb40	blr	x8
000000000020cb44	mov	x21, x19
000000000020cb48	ldr	d8, [x21, #0xf0]!
000000000020cb4c	ldp	d9, d10, [x19, #0xf8]
000000000020cb50	add	x8, sp, #0x20
000000000020cb54	mov	x0, x20
000000000020cb58	mov	x1, x21
000000000020cb5c	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
000000000020cb60	ldr	q0, [sp, #0x20]
000000000020cb64	str	q0, [x21]
000000000020cb68	ldr	d0, [sp, #0x30]
000000000020cb6c	str	d0, [x19, #0x100]
000000000020cb70	add	x22, x19, #0x108
000000000020cb74	ldp	d0, d1, [x19, #0x108]
000000000020cb78	fadd	d0, d8, d0
000000000020cb7c	fadd	d1, d9, d1
000000000020cb80	ldr	d2, [x19, #0x118]
000000000020cb84	fadd	d2, d10, d2
000000000020cb88	stp	d0, d1, [sp, #0x8]
000000000020cb8c	str	d2, [sp, #0x18]
000000000020cb90	add	x8, sp, #0x20
000000000020cb94	add	x1, sp, #0x8
000000000020cb98	mov	x0, x20
000000000020cb9c	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
000000000020cba0	ldr	d0, [sp, #0x30]
000000000020cba4	ldr	d1, [x19, #0x100]
000000000020cba8	fsub	d0, d0, d1
000000000020cbac	ldr	q1, [sp, #0x20]
000000000020cbb0	ldr	q2, [x21]
000000000020cbb4	fsub.2d	v1, v1, v2
000000000020cbb8	str	q1, [x22]
000000000020cbbc	str	d0, [x19, #0x118]
000000000020cbc0	ldp	d0, d1, [x19, #0x120]
000000000020cbc4	fadd	d0, d8, d0
000000000020cbc8	fadd	d1, d9, d1
000000000020cbcc	ldr	d2, [x19, #0x130]
000000000020cbd0	fadd	d2, d10, d2
000000000020cbd4	stp	d0, d1, [sp, #0x8]
000000000020cbd8	str	d2, [sp, #0x18]
000000000020cbdc	add	x8, sp, #0x20
000000000020cbe0	add	x1, sp, #0x8
000000000020cbe4	mov	x0, x20
000000000020cbe8	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
000000000020cbec	ldr	d0, [sp, #0x30]
000000000020cbf0	ldr	d1, [x19, #0x100]
000000000020cbf4	fsub	d0, d0, d1
000000000020cbf8	ldr	q1, [sp, #0x20]
000000000020cbfc	ldr	q2, [x21]
000000000020cc00	fsub.2d	v1, v1, v2
000000000020cc04	str	q1, [x19, #0x120]
000000000020cc08	str	d0, [x19, #0x130]
000000000020cc0c	ldr	x8, [x19]
000000000020cc10	ldr	x8, [x8, #0xb0]
000000000020cc14	mov	x0, x19
000000000020cc18	blr	x8
000000000020cc1c	ldp	x29, x30, [sp, #0x80]
000000000020cc20	ldp	x20, x19, [sp, #0x70]
000000000020cc24	ldp	x22, x21, [sp, #0x60]
000000000020cc28	ldp	d9, d8, [sp, #0x50]
000000000020cc2c	ldp	d11, d10, [sp, #0x40]
000000000020cc30	add	sp, sp, #0x90
000000000020cc34	ret
000000000020cc38	mov	x19, x0
000000000020cc3c	mov	x0, x21
000000000020cc40	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020cc44	mov	x0, x19
000000000020cc48	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPlanarObject::Flip(FlipType, cs::PointTemplate3D<double> const&, bool)`

- **符号原名**：`__ZN14CDPlanarObject4FlipE8FlipTypeRKN2cs15PointTemplate3DIdEEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：74 行

```asm
000000000020c7f4	stp	x24, x23, [sp, #-0x40]!
000000000020c7f8	stp	x22, x21, [sp, #0x10]
000000000020c7fc	stp	x20, x19, [sp, #0x20]
000000000020c800	stp	x29, x30, [sp, #0x30]
000000000020c804	add	x29, sp, #0x30
000000000020c808	mov	x20, x3
000000000020c80c	mov	x21, x2
000000000020c810	mov	x22, x1
000000000020c814	mov	x19, x0
000000000020c818	mov	w0, #0x68
000000000020c81c	bl	0x5759bc ; symbol stub for: __Znwm
000000000020c820	mov	x23, x0
000000000020c824	mov	x1, x19
000000000020c828	mov	w2, #0xda
000000000020c82c	bl	__ZN20UndoMovePlanarObjectC2EP14CDPlanarObjecti
000000000020c830	ldr	x8, [x19]
000000000020c834	ldr	x8, [x8, #0x1c8]
000000000020c838	mov	x0, x19
000000000020c83c	mov	x1, x23
000000000020c840	mov	w2, #0x0
000000000020c844	blr	x8
000000000020c848	cbz	w22, 0x20c874
000000000020c84c	ldr	d0, [x21, #0x8]
000000000020c850	ldr	d1, [x19, #0xf8]
000000000020c854	fmov	d2, #2.00000000
000000000020c858	fnmsub	d0, d0, d2, d1
000000000020c85c	str	d0, [x19, #0xf8]
000000000020c860	ldr	d0, [x19, #0x110]
000000000020c864	fneg	d0, d0
000000000020c868	str	d0, [x19, #0x110]
000000000020c86c	add	x8, x19, #0x128
000000000020c870	b	0x20c898
000000000020c874	ldr	d0, [x21]
000000000020c878	ldr	d1, [x19, #0xf0]
000000000020c87c	fmov	d2, #2.00000000
000000000020c880	fnmsub	d0, d0, d2, d1
000000000020c884	str	d0, [x19, #0xf0]
000000000020c888	ldr	d0, [x19, #0x108]
000000000020c88c	fneg	d0, d0
000000000020c890	str	d0, [x19, #0x108]
000000000020c894	add	x8, x19, #0x120
000000000020c898	ldr	d0, [x8]
000000000020c89c	fneg	d0, d0
000000000020c8a0	str	d0, [x8]
000000000020c8a4	cbz	w20, 0x20c8d4
000000000020c8a8	ldr	d0, [x21, #0x10]
000000000020c8ac	ldr	d1, [x19, #0x100]
000000000020c8b0	fmov	d2, #2.00000000
000000000020c8b4	fnmsub	d0, d0, d2, d1
000000000020c8b8	str	d0, [x19, #0x100]
000000000020c8bc	ldr	d0, [x19, #0x118]
000000000020c8c0	fneg	d0, d0
000000000020c8c4	str	d0, [x19, #0x118]
000000000020c8c8	ldr	d0, [x19, #0x130]
000000000020c8cc	fneg	d0, d0
000000000020c8d0	str	d0, [x19, #0x130]
000000000020c8d4	mov	x0, x19
000000000020c8d8	mov	x1, x22
000000000020c8dc	mov	x2, x21
000000000020c8e0	mov	x3, x20
000000000020c8e4	bl	__ZN8CDObject4FlipE8FlipTypeRKN2cs15PointTemplate3DIdEEb
000000000020c8e8	ldr	x8, [x19]
000000000020c8ec	ldr	x1, [x8, #0xb0]
000000000020c8f0	mov	x0, x19
000000000020c8f4	ldp	x29, x30, [sp, #0x30]
000000000020c8f8	ldp	x20, x19, [sp, #0x20]
000000000020c8fc	ldp	x22, x21, [sp, #0x10]
000000000020c900	ldp	x24, x23, [sp], #0x40
000000000020c904	br	x1
000000000020c908	mov	x19, x0
000000000020c90c	mov	x0, x23
000000000020c910	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020c914	mov	x0, x19
000000000020c918	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPlanarObject::Transform(cs::MatrixTemplate2D<double> const&)`

- **符号原名**：`__ZN14CDPlanarObject9TransformERKN2cs16MatrixTemplate2DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：71 行

```asm
000000000020c9c0	stp	x22, x21, [sp, #-0x30]!
000000000020c9c4	stp	x20, x19, [sp, #0x10]
000000000020c9c8	stp	x29, x30, [sp, #0x20]
000000000020c9cc	add	x29, sp, #0x20
000000000020c9d0	mov	x20, x1
000000000020c9d4	mov	x19, x0
000000000020c9d8	bl	__ZN8CDObject9TransformERKN2cs16MatrixTemplate2DIdEE
000000000020c9dc	mov	w0, #0x68
000000000020c9e0	bl	0x5759bc ; symbol stub for: __Znwm
000000000020c9e4	mov	x21, x0
000000000020c9e8	mov	x1, x19
000000000020c9ec	mov	w2, #0xcb
000000000020c9f0	bl	__ZN20UndoMovePlanarObjectC2EP14CDPlanarObjecti
000000000020c9f4	ldr	x8, [x19]
000000000020c9f8	ldr	x8, [x8, #0x1c8]
000000000020c9fc	mov	x0, x19
000000000020ca00	mov	x1, x21
000000000020ca04	mov	w2, #0x0
000000000020ca08	blr	x8
000000000020ca0c	ldr	x8, [x19]
000000000020ca10	ldr	x8, [x8, #0xb0]
000000000020ca14	mov	x0, x19
000000000020ca18	blr	x8
000000000020ca1c	ldp	d0, d1, [x19, #0xf0]
000000000020ca20	ldp	q2, q3, [x20]
000000000020ca24	fmul.2d	v3, v3, v1[0]
000000000020ca28	fmla.2d	v3, v2, v0[0]
000000000020ca2c	ldr	q2, [x20, #0x20]
000000000020ca30	fadd.2d	v2, v2, v3
000000000020ca34	str	q2, [x19, #0xf0]
000000000020ca38	add	x8, x19, #0x108
000000000020ca3c	ldp	d3, d4, [x19, #0x100]
000000000020ca40	fadd	d4, d0, d4
000000000020ca44	ldp	d5, d6, [x19, #0x110]
000000000020ca48	fadd	d5, d1, d5
000000000020ca4c	fadd	d6, d3, d6
000000000020ca50	fsub	d6, d6, d3
000000000020ca54	ldp	q7, q16, [x20]
000000000020ca58	fmul.2d	v5, v16, v5[0]
000000000020ca5c	fmla.2d	v5, v7, v4[0]
000000000020ca60	ldr	q4, [x20, #0x20]
000000000020ca64	fadd.2d	v4, v4, v5
000000000020ca68	fsub.2d	v4, v4, v2
000000000020ca6c	str	q4, [x8]
000000000020ca70	str	d6, [x19, #0x118]
000000000020ca74	ldp	d4, d5, [x19, #0x120]
000000000020ca78	fadd	d0, d0, d4
000000000020ca7c	fadd	d1, d1, d5
000000000020ca80	ldr	d4, [x19, #0x130]
000000000020ca84	fadd	d4, d3, d4
000000000020ca88	fsub	d3, d4, d3
000000000020ca8c	ldp	q4, q5, [x20]
000000000020ca90	fmul.2d	v1, v5, v1[0]
000000000020ca94	fmla.2d	v1, v4, v0[0]
000000000020ca98	ldr	q0, [x20, #0x20]
000000000020ca9c	fadd.2d	v0, v0, v1
000000000020caa0	fsub.2d	v0, v0, v2
000000000020caa4	str	q0, [x19, #0x120]
000000000020caa8	str	d3, [x19, #0x130]
000000000020caac	ldr	x8, [x19]
000000000020cab0	ldr	x1, [x8, #0xb0]
000000000020cab4	mov	x0, x19
000000000020cab8	ldp	x29, x30, [sp, #0x20]
000000000020cabc	ldp	x20, x19, [sp, #0x10]
000000000020cac0	ldp	x22, x21, [sp], #0x30
000000000020cac4	br	x1
000000000020cac8	mov	x19, x0
000000000020cacc	mov	x0, x21
000000000020cad0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020cad4	mov	x0, x19
000000000020cad8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPlanarObject::SetMajorAxis(cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN14CDPlanarObject12SetMajorAxisERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：51 行

```asm
000000000020c660	stp	x22, x21, [sp, #-0x30]!
000000000020c664	stp	x20, x19, [sp, #0x10]
000000000020c668	stp	x29, x30, [sp, #0x20]
000000000020c66c	add	x29, sp, #0x20
000000000020c670	mov	x20, x1
000000000020c674	mov	x19, x0
000000000020c678	ldr	d0, [x1]
000000000020c67c	ldr	d1, [x0, #0x108]
000000000020c680	fcmp	d0, d1
000000000020c684	b.ne	0x20c6a8
000000000020c688	ldr	d0, [x20, #0x8]
000000000020c68c	ldr	d1, [x19, #0x110]
000000000020c690	fcmp	d0, d1
000000000020c694	b.ne	0x20c6a8
000000000020c698	ldr	d0, [x20, #0x10]
000000000020c69c	ldr	d1, [x19, #0x118]
000000000020c6a0	fcmp	d0, d1
000000000020c6a4	b.eq	0x20c708
000000000020c6a8	mov	w0, #0x68
000000000020c6ac	bl	0x5759bc ; symbol stub for: __Znwm
000000000020c6b0	mov	x21, x0
000000000020c6b4	mov	x1, x19
000000000020c6b8	mov	w2, #0xcb
000000000020c6bc	bl	__ZN20UndoMovePlanarObjectC2EP14CDPlanarObjecti
000000000020c6c0	add	x22, x19, #0x108
000000000020c6c4	ldr	x8, [x19]
000000000020c6c8	ldr	x8, [x8, #0x1c8]
000000000020c6cc	mov	x0, x19
000000000020c6d0	mov	x1, x21
000000000020c6d4	mov	w2, #0x0
000000000020c6d8	blr	x8
000000000020c6dc	ldr	q0, [x20]
000000000020c6e0	str	q0, [x22]
000000000020c6e4	ldr	d0, [x20, #0x10]
000000000020c6e8	str	d0, [x19, #0x118]
000000000020c6ec	ldr	x8, [x19]
000000000020c6f0	ldr	x1, [x8, #0xb0]
000000000020c6f4	mov	x0, x19
000000000020c6f8	ldp	x29, x30, [sp, #0x20]
000000000020c6fc	ldp	x20, x19, [sp, #0x10]
000000000020c700	ldp	x22, x21, [sp], #0x30
000000000020c704	br	x1
000000000020c708	ldp	x29, x30, [sp, #0x20]
000000000020c70c	ldp	x20, x19, [sp, #0x10]
000000000020c710	ldp	x22, x21, [sp], #0x30
000000000020c714	ret
000000000020c718	mov	x19, x0
000000000020c71c	mov	x0, x21
000000000020c720	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020c724	mov	x0, x19
000000000020c728	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPlanarObject::SetMinorAxis(cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN14CDPlanarObject12SetMinorAxisERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：50 行

```asm
000000000020c72c	stp	x22, x21, [sp, #-0x30]!
000000000020c730	stp	x20, x19, [sp, #0x10]
000000000020c734	stp	x29, x30, [sp, #0x20]
000000000020c738	add	x29, sp, #0x20
000000000020c73c	mov	x20, x1
000000000020c740	mov	x19, x0
000000000020c744	ldr	d0, [x1]
000000000020c748	ldr	d1, [x0, #0x120]
000000000020c74c	fcmp	d0, d1
000000000020c750	b.ne	0x20c774
000000000020c754	ldr	d0, [x20, #0x8]
000000000020c758	ldr	d1, [x19, #0x128]
000000000020c75c	fcmp	d0, d1
000000000020c760	b.ne	0x20c774
000000000020c764	ldr	d0, [x20, #0x10]
000000000020c768	ldr	d1, [x19, #0x130]
000000000020c76c	fcmp	d0, d1
000000000020c770	b.eq	0x20c7d0
000000000020c774	mov	w0, #0x68
000000000020c778	bl	0x5759bc ; symbol stub for: __Znwm
000000000020c77c	mov	x21, x0
000000000020c780	mov	x1, x19
000000000020c784	mov	w2, #0xcb
000000000020c788	bl	__ZN20UndoMovePlanarObjectC2EP14CDPlanarObjecti
000000000020c78c	ldr	x8, [x19]
000000000020c790	ldr	x8, [x8, #0x1c8]
000000000020c794	mov	x0, x19
000000000020c798	mov	x1, x21
000000000020c79c	mov	w2, #0x0
000000000020c7a0	blr	x8
000000000020c7a4	ldr	q0, [x20]
000000000020c7a8	str	q0, [x19, #0x120]
000000000020c7ac	ldr	d0, [x20, #0x10]
000000000020c7b0	str	d0, [x19, #0x130]
000000000020c7b4	ldr	x8, [x19]
000000000020c7b8	ldr	x1, [x8, #0xb0]
000000000020c7bc	mov	x0, x19
000000000020c7c0	ldp	x29, x30, [sp, #0x20]
000000000020c7c4	ldp	x20, x19, [sp, #0x10]
000000000020c7c8	ldp	x22, x21, [sp], #0x30
000000000020c7cc	br	x1
000000000020c7d0	ldp	x29, x30, [sp, #0x20]
000000000020c7d4	ldp	x20, x19, [sp, #0x10]
000000000020c7d8	ldp	x22, x21, [sp], #0x30
000000000020c7dc	ret
000000000020c7e0	mov	x19, x0
000000000020c7e4	mov	x0, x21
000000000020c7e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020c7ec	mov	x0, x19
000000000020c7f0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPlanarObject::SetCenter(cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN14CDPlanarObject9SetCenterERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：49 行

```asm
000000000020c458	stp	x22, x21, [sp, #-0x30]!
000000000020c45c	stp	x20, x19, [sp, #0x10]
000000000020c460	stp	x29, x30, [sp, #0x20]
000000000020c464	add	x29, sp, #0x20
000000000020c468	mov	x20, x1
000000000020c46c	mov	x19, x0
000000000020c470	ldr	d0, [x1]
000000000020c474	ldr	d1, [x0, #0xf0]
000000000020c478	fcmp	d0, d1
000000000020c47c	b.ne	0x20c4a0
000000000020c480	ldr	d0, [x20, #0x8]
000000000020c484	ldr	d1, [x19, #0xf8]
000000000020c488	fcmp	d0, d1
000000000020c48c	b.ne	0x20c4a0
000000000020c490	ldr	d0, [x20, #0x10]
000000000020c494	ldr	d1, [x19, #0x100]
000000000020c498	fcmp	d0, d1
000000000020c49c	b.eq	0x20c4f8
000000000020c4a0	mov	w0, #0x38
000000000020c4a4	bl	0x5759bc ; symbol stub for: __Znwm
000000000020c4a8	mov	x21, x0
000000000020c4ac	mov	x1, x19
000000000020c4b0	bl	__ZN14UndoMoveObjectC1EP8CDObject
000000000020c4b4	ldr	x8, [x19]
000000000020c4b8	ldr	x8, [x8, #0x1c8]
000000000020c4bc	mov	x0, x19
000000000020c4c0	mov	x1, x21
000000000020c4c4	mov	w2, #0x0
000000000020c4c8	blr	x8
000000000020c4cc	ldr	q0, [x20]
000000000020c4d0	str	q0, [x19, #0xf0]
000000000020c4d4	ldr	d0, [x20, #0x10]
000000000020c4d8	str	d0, [x19, #0x100]
000000000020c4dc	ldr	x8, [x19]
000000000020c4e0	ldr	x1, [x8, #0xb0]
000000000020c4e4	mov	x0, x19
000000000020c4e8	ldp	x29, x30, [sp, #0x20]
000000000020c4ec	ldp	x20, x19, [sp, #0x10]
000000000020c4f0	ldp	x22, x21, [sp], #0x30
000000000020c4f4	br	x1
000000000020c4f8	ldp	x29, x30, [sp, #0x20]
000000000020c4fc	ldp	x20, x19, [sp, #0x10]
000000000020c500	ldp	x22, x21, [sp], #0x30
000000000020c504	ret
000000000020c508	mov	x19, x0
000000000020c50c	mov	x0, x21
000000000020c510	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020c514	mov	x0, x19
000000000020c518	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPlanarObject::Flatten()`

- **符号原名**：`__ZN14CDPlanarObject7FlattenEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：41 行

```asm
000000000020c91c	sub	sp, sp, #0x70
000000000020c920	stp	x20, x19, [sp, #0x50]
000000000020c924	stp	x29, x30, [sp, #0x60]
000000000020c928	add	x29, sp, #0x60
000000000020c92c	mov	x19, x0
000000000020c930	ldr	x8, [x0]
000000000020c934	ldr	x9, [x8, #0x440]
000000000020c938	sub	x8, x29, #0x28
000000000020c93c	blr	x9
000000000020c940	stur	xzr, [x29, #-0x18]
000000000020c944	ldr	x8, [x19]
000000000020c948	ldr	x9, [x8, #0x448]
000000000020c94c	add	x8, sp, #0x20
000000000020c950	mov	x0, x19
000000000020c954	blr	x9
000000000020c958	str	xzr, [sp, #0x30]
000000000020c95c	ldr	x8, [x19]
000000000020c960	ldr	x9, [x8, #0x450]
000000000020c964	add	x8, sp, #0x8
000000000020c968	mov	x0, x19
000000000020c96c	blr	x9
000000000020c970	str	xzr, [sp, #0x18]
000000000020c974	ldr	x8, [x19]
000000000020c978	ldr	x8, [x8, #0x468]
000000000020c97c	sub	x1, x29, #0x28
000000000020c980	mov	x0, x19
000000000020c984	blr	x8
000000000020c988	ldr	x8, [x19]
000000000020c98c	ldr	x8, [x8, #0x470]
000000000020c990	add	x1, sp, #0x20
000000000020c994	mov	x0, x19
000000000020c998	blr	x8
000000000020c99c	ldr	x8, [x19]
000000000020c9a0	ldr	x8, [x8, #0x478]
000000000020c9a4	add	x1, sp, #0x8
000000000020c9a8	mov	x0, x19
000000000020c9ac	blr	x8
000000000020c9b0	ldp	x29, x30, [sp, #0x60]
000000000020c9b4	ldp	x20, x19, [sp, #0x50]
000000000020c9b8	add	sp, sp, #0x70
000000000020c9bc	ret
```

### `CDPlanarObject::~CDPlanarObject()`

- **符号原名**：`__ZN14CDPlanarObjectD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
000000000020bcdc	stp	x20, x19, [sp, #-0x20]!
000000000020bce0	stp	x29, x30, [sp, #0x10]
000000000020bce4	add	x29, sp, #0x10
000000000020bce8	mov	x19, x0
000000000020bcec	adrp	x8, 1160 ; 0x693000
000000000020bcf0	add	x8, x8, #0xe28
000000000020bcf4	str	x8, [x0]
000000000020bcf8	ldr	x0, [x0, #0x140]
000000000020bcfc	cbz	x0, 0x20bd0c
000000000020bd00	ldr	x8, [x0]
000000000020bd04	ldr	x8, [x8, #0x8]
000000000020bd08	blr	x8
000000000020bd0c	ldr	x0, [x19, #0x148]
000000000020bd10	cbz	x0, 0x20bd20
000000000020bd14	ldr	x8, [x0]
000000000020bd18	ldr	x8, [x8, #0x8]
000000000020bd1c	blr	x8
000000000020bd20	mov	x0, x19
000000000020bd24	ldp	x29, x30, [sp, #0x10]
000000000020bd28	ldp	x20, x19, [sp], #0x20
000000000020bd2c	b	__ZN8CDObjectD2Ev
```

### `CDPlanarObject::SetMajorAxisEnd(cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN14CDPlanarObject15SetMajorAxisEndERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
00000000001d5954	sub	sp, sp, #0x30
00000000001d5958	stp	x29, x30, [sp, #0x20]
00000000001d595c	add	x29, sp, #0x20
00000000001d5960	ldr	d0, [x1, #0x10]
00000000001d5964	ldr	d1, [x0, #0x100]
00000000001d5968	fsub	d0, d0, d1
00000000001d596c	ldr	q1, [x1]
00000000001d5970	ldr	q2, [x0, #0xf0]
00000000001d5974	fsub.2d	v1, v1, v2
00000000001d5978	str	q1, [sp]
00000000001d597c	str	d0, [sp, #0x10]
00000000001d5980	ldr	x8, [x0]
00000000001d5984	ldr	x8, [x8, #0x470]
00000000001d5988	mov	x1, sp
00000000001d598c	blr	x8
00000000001d5990	ldp	x29, x30, [sp, #0x20]
00000000001d5994	add	sp, sp, #0x30
00000000001d5998	ret
```

### `CDPlanarObject::SetMinorAxisEnd(cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN14CDPlanarObject15SetMinorAxisEndERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
00000000001d599c	sub	sp, sp, #0x30
00000000001d59a0	stp	x29, x30, [sp, #0x20]
00000000001d59a4	add	x29, sp, #0x20
00000000001d59a8	ldr	d0, [x1, #0x10]
00000000001d59ac	ldr	d1, [x0, #0x100]
00000000001d59b0	fsub	d0, d0, d1
00000000001d59b4	ldr	q1, [x1]
00000000001d59b8	ldr	q2, [x0, #0xf0]
00000000001d59bc	fsub.2d	v1, v1, v2
00000000001d59c0	str	q1, [sp]
00000000001d59c4	str	d0, [sp, #0x10]
00000000001d59c8	ldr	x8, [x0]
00000000001d59cc	ldr	x8, [x8, #0x478]
00000000001d59d0	mov	x1, sp
00000000001d59d4	blr	x8
00000000001d59d8	ldp	x29, x30, [sp, #0x20]
00000000001d59dc	add	sp, sp, #0x30
00000000001d59e0	ret
```

### `CDPlanarObject::CDPlanarObject(Page const*)`

- **符号原名**：`__ZN14CDPlanarObjectC2EPK4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
000000000020bca0	stp	x29, x30, [sp, #-0x10]!
000000000020bca4	mov	x29, sp
000000000020bca8	bl	__ZN8CDObjectC2EP4Page
000000000020bcac	adrp	x8, 1160 ; 0x693000
000000000020bcb0	add	x8, x8, #0xe28
000000000020bcb4	str	x8, [x0]
000000000020bcb8	movi.2d	v0, #0000000000000000
000000000020bcbc	stp	q0, q0, [x0, #0xf0]
000000000020bcc0	stp	q0, q0, [x0, #0x110]
000000000020bcc4	str	xzr, [x0, #0x130]
000000000020bcc8	mov	w8, #0x1
000000000020bccc	strb	w8, [x0, #0x138]
000000000020bcd0	stp	xzr, xzr, [x0, #0x140]
000000000020bcd4	ldp	x29, x30, [sp], #0x10
000000000020bcd8	ret
```

### `CDPlanarObject::CanBeFlattened() const`

- **符号原名**：`__ZNK14CDPlanarObject14CanBeFlattenedEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
00000000001d585c	ldr	d0, [x0, #0x118]
00000000001d5860	fcmp	d0, #0.0
00000000001d5864	b.ne	0x1d5874
00000000001d5868	ldr	d0, [x0, #0x130]
00000000001d586c	fcmp	d0, #0.0
00000000001d5870	b.eq	0x1d587c
00000000001d5874	mov	w0, #0x1
00000000001d5878	ret
00000000001d587c	ldr	d0, [x0, #0x100]
00000000001d5880	fcmp	d0, #0.0
00000000001d5884	cset	w0, ne
00000000001d5888	ret
```

### `CDPlanarObject::GetMajorAxisEnd() const`

- **符号原名**：`__ZNK14CDPlanarObject15GetMajorAxisEndEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
00000000001d5908	add	x9, x0, #0x108
00000000001d590c	ldr	d0, [x0, #0x100]
00000000001d5910	ldr	d1, [x0, #0x118]
00000000001d5914	fadd	d0, d0, d1
00000000001d5918	ldr	q1, [x0, #0xf0]
00000000001d591c	ldr	q2, [x9]
00000000001d5920	fadd.2d	v1, v1, v2
00000000001d5924	str	q1, [x8]
00000000001d5928	str	d0, [x8, #0x10]
00000000001d592c	ret
```

### `CDPlanarObject::GetMinorAxisEnd() const`

- **符号原名**：`__ZNK14CDPlanarObject15GetMinorAxisEndEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
00000000001d5930	ldr	d0, [x0, #0x100]
00000000001d5934	ldr	d1, [x0, #0x130]
00000000001d5938	fadd	d0, d0, d1
00000000001d593c	ldr	q1, [x0, #0xf0]
00000000001d5940	ldr	q2, [x0, #0x120]
00000000001d5944	fadd.2d	v1, v1, v2
00000000001d5948	str	q1, [x8]
00000000001d594c	str	d0, [x8, #0x10]
00000000001d5950	ret
```

### `CDPlanarObject::GetMajorAxis() const`

- **符号原名**：`__ZNK14CDPlanarObject12GetMajorAxisEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
00000000001d58dc	add	x9, x0, #0x108
00000000001d58e0	ldr	q0, [x9]
00000000001d58e4	str	q0, [x8]
00000000001d58e8	ldr	d0, [x0, #0x118]
00000000001d58ec	str	d0, [x8, #0x10]
00000000001d58f0	ret
```

### `CDPlanarObject::GetPos() const`

- **符号原名**：`__ZNK14CDPlanarObject6GetPosEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000001d588c	ldr	q0, [x0, #0xf0]
00000000001d5890	str	q0, [x8]
00000000001d5894	ldr	d0, [x0, #0x100]
00000000001d5898	str	d0, [x8, #0x10]
00000000001d589c	ret
```

### `CDPlanarObject::GetCenter() const`

- **符号原名**：`__ZNK14CDPlanarObject9GetCenterEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000001d58c8	ldr	q0, [x0, #0xf0]
00000000001d58cc	str	q0, [x8]
00000000001d58d0	ldr	d0, [x0, #0x100]
00000000001d58d4	str	d0, [x8, #0x10]
00000000001d58d8	ret
```

### `CDPlanarObject::GetMinorAxis() const`

- **符号原名**：`__ZNK14CDPlanarObject12GetMinorAxisEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000001d58f4	ldr	q0, [x0, #0x120]
00000000001d58f8	str	q0, [x8]
00000000001d58fc	ldr	d0, [x0, #0x130]
00000000001d5900	str	d0, [x8, #0x10]
00000000001d5904	ret
```

