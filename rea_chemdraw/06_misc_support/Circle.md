# 类反汇编规范：`Circle`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `Circle::Circle(cs::PointTemplate3D<double> const&, double)` | 5 | Medium |
| `Circle::Circle(cs::PointTemplate3D<double> const&, double)` | 5 | Medium |
| `Circle::Atan2OfPoint(cs::PointTemplate3D<double> const&) const` | 5 | Medium |
| `Circle::PolygonRadiusFromPerimeter(double, unsigned long)` | 74 | Complex |
| `Circle::CalcShapePassingThroughPoints(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, DirectionOfRotation, double)` | 54 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `Circle::PolygonRadiusFromPerimeter(double, unsigned long)`

- **符号原名**：`__ZN6Circle26PolygonRadiusFromPerimeterEdm`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：74 行

```asm
00000000000bfce4	sub	sp, sp, #0x70
00000000000bfce8	stp	d9, d8, [sp, #0x30]
00000000000bfcec	stp	x22, x21, [sp, #0x40]
00000000000bfcf0	stp	x20, x19, [sp, #0x50]
00000000000bfcf4	stp	x29, x30, [sp, #0x60]
00000000000bfcf8	add	x29, sp, #0x60
00000000000bfcfc	cmp	x0, #0x1
00000000000bfd00	b.ls	0xbfd48
00000000000bfd04	ucvtf	d1, x0
00000000000bfd08	adrp	x8, 1227 ; 0x58a000
00000000000bfd0c	ldr	d2, [x8, #0xa90]
00000000000bfd10	fdiv	d1, d2, d1
00000000000bfd14	adrp	x8, 1225 ; 0x588000
00000000000bfd18	ldr	d2, [x8, #0x538]
00000000000bfd1c	fdiv	d0, d0, d2
00000000000bfd20	fmul	d8, d0, d1
00000000000bfd24	fmov	d0, d1
00000000000bfd28	bl	0x576238 ; symbol stub for: _sin
00000000000bfd2c	fdiv	d0, d8, d0
00000000000bfd30	ldp	x29, x30, [sp, #0x60]
00000000000bfd34	ldp	x20, x19, [sp, #0x50]
00000000000bfd38	ldp	x22, x21, [sp, #0x40]
00000000000bfd3c	ldp	d9, d8, [sp, #0x30]
00000000000bfd40	add	sp, sp, #0x70
00000000000bfd44	ret
00000000000bfd48	mov	w0, #0x20
00000000000bfd4c	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000000bfd50	mov	x19, x0
00000000000bfd54	adrp	x1, 1368 ; 0x617000
00000000000bfd58	add	x1, x1, #0x6aa ; literal pool for: "numberOfSides > 1"
00000000000bfd5c	add	x0, sp, #0x18
00000000000bfd60	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000bfd64	adrp	x1, 1368 ; 0x617000
00000000000bfd68	add	x1, x1, #0x6bc ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/Circle.cpp"
00000000000bfd6c	mov	x0, sp
00000000000bfd70	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000bfd74	mov	w21, #0x1
00000000000bfd78	add	x1, sp, #0x18
00000000000bfd7c	mov	x2, sp
00000000000bfd80	mov	x0, x19
00000000000bfd84	mov	w3, #0x35
00000000000bfd88	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000000bfd8c	mov	w21, #0x0
00000000000bfd90	adrp	x1, 1467 ; 0x67a000
00000000000bfd94	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000000bfd98	adrp	x2, 1466 ; 0x679000
00000000000bfd9c	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000000bfda0	mov	x0, x19
00000000000bfda4	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000000bfda8	brk	#0x1
00000000000bfdac	mov	x20, x0
00000000000bfdb0	ldrsb	w8, [sp, #0x17]
00000000000bfdb4	tbz	w8, #0x1f, 0xbfdc0
00000000000bfdb8	ldr	x0, [sp]
00000000000bfdbc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000bfdc0	ldrsb	w8, [sp, #0x2f]
00000000000bfdc4	tbz	w8, #0x1f, 0xbfdd8
00000000000bfdc8	ldr	x0, [sp, #0x18]
00000000000bfdcc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000bfdd0	tbnz	w21, #0x0, 0xbfdfc
00000000000bfdd4	b	0xbfe04
00000000000bfdd8	cbnz	w21, 0xbfdfc
00000000000bfddc	b	0xbfe04
00000000000bfde0	mov	x20, x0
00000000000bfde4	ldrsb	w8, [sp, #0x2f]
00000000000bfde8	tbz	w8, #0x1f, 0xbfdfc
00000000000bfdec	ldr	x0, [sp, #0x18]
00000000000bfdf0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000bfdf4	b	0xbfdfc
00000000000bfdf8	mov	x20, x0
00000000000bfdfc	mov	x0, x19
00000000000bfe00	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000000bfe04	mov	x0, x20
00000000000bfe08	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `Circle::CalcShapePassingThroughPoints(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, DirectionOfRotation, double)`

- **符号原名**：`__ZN6Circle29CalcShapePassingThroughPointsERKN2cs15PointTemplate3DIdEES4_19DirectionOfRotationd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：54 行

```asm
00000000000bfe0c	ldr	d2, [x1]
00000000000bfe10	ldr	d3, [x0]
00000000000bfe14	fsub	d17, d2, d3
00000000000bfe18	ldur	q4, [x1, #0x8]
00000000000bfe1c	ldur	q5, [x0, #0x8]
00000000000bfe20	fsub.2d	v1, v4, v5
00000000000bfe24	fmul.2d	v6, v1, v1
00000000000bfe28	fmadd	d18, d17, d17, d6
00000000000bfe2c	fsqrt	d6, d18
00000000000bfe30	fmov	d7, #0.50000000
00000000000bfe34	fmul	d16, d6, d7
00000000000bfe38	fcmp	d16, d0
00000000000bfe3c	fcsel	d0, d16, d0, gt
00000000000bfe40	mov	d19, v1[1]
00000000000bfe44	fmla.d	d18, d19, v1[1]
00000000000bfe48	fsqrt	d18, d18
00000000000bfe4c	adrp	x9, 1225 ; 0x588000
00000000000bfe50	ldr	d19, [x9, #0x3a0]
00000000000bfe54	fcmp	d18, d19
00000000000bfe58	b.ls	0xbfe68
00000000000bfe5c	dup.2d	v20, v18[0]
00000000000bfe60	fdiv.2d	v1, v1, v20
00000000000bfe64	fdiv	d17, d17, d18
00000000000bfe68	scvtf	d20, w2
00000000000bfe6c	fmul.d	d18, d20, v1[0]
00000000000bfe70	fneg	d17, d17
00000000000bfe74	fmul	d20, d20, d17
00000000000bfe78	fmul	d17, d20, d20
00000000000bfe7c	fmadd	d17, d18, d18, d17
00000000000bfe80	mov	d21, v1[1]
00000000000bfe84	fmla.d	d17, d21, v1[1]
00000000000bfe88	fsqrt	d17, d17
00000000000bfe8c	mov.d	v1[0], v20[0]
00000000000bfe90	fcmp	d17, d19
00000000000bfe94	b.le	0xbfeb4
00000000000bfe98	fnmul	d6, d6, d7
00000000000bfe9c	fmul	d6, d16, d6
00000000000bfea0	fmadd	d6, d0, d0, d6
00000000000bfea4	fsqrt	d6, d6
00000000000bfea8	fdiv	d6, d6, d17
00000000000bfeac	fmul	d18, d18, d6
00000000000bfeb0	fmul.2d	v1, v1, v6[0]
00000000000bfeb4	fadd.2d	v4, v4, v5
00000000000bfeb8	fadd	d2, d2, d3
00000000000bfebc	fmov	d3, #0.50000000
00000000000bfec0	fmul	d2, d2, d3
00000000000bfec4	fadd	d2, d2, d18
00000000000bfec8	str	d2, [x8]
00000000000bfecc	fmov.2d	v2, #0.50000000
00000000000bfed0	fmul.2d	v2, v4, v2
00000000000bfed4	fadd.2d	v1, v2, v1
00000000000bfed8	stur	q1, [x8, #0x8]
00000000000bfedc	str	d0, [x8, #0x18]
00000000000bfee0	ret
```

### `Circle::Circle(cs::PointTemplate3D<double> const&, double)`

- **符号原名**：`__ZN6CircleC2ERKN2cs15PointTemplate3DIdEEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000000bfca8	ldr	q1, [x1]
00000000000bfcac	str	q1, [x0]
00000000000bfcb0	ldr	d1, [x1, #0x10]
00000000000bfcb4	stp	d1, d0, [x0, #0x10]
00000000000bfcb8	ret
```

### `Circle::Circle(cs::PointTemplate3D<double> const&, double)`

- **符号原名**：`__ZN6CircleC1ERKN2cs15PointTemplate3DIdEEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000000bfcbc	ldr	q1, [x1]
00000000000bfcc0	str	q1, [x0]
00000000000bfcc4	ldr	d1, [x1, #0x10]
00000000000bfcc8	stp	d1, d0, [x0, #0x10]
00000000000bfccc	ret
```

### `Circle::Atan2OfPoint(cs::PointTemplate3D<double> const&) const`

- **符号原名**：`__ZNK6Circle12Atan2OfPointERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000000bfcd0	ldp	d0, d2, [x1]
00000000000bfcd4	ldp	d1, d3, [x0]
00000000000bfcd8	fsub	d1, d0, d1
00000000000bfcdc	fsub	d0, d2, d3
00000000000bfce0	b	0x575b54 ; symbol stub for: _atan2
```

