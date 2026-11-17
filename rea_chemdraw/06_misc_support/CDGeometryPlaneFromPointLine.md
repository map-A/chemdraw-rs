# 类反汇编规范：`CDGeometryPlaneFromPointLine`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDGeometryPlaneFromPointLine::Validate() const` | 164 | Complex |
| `CDGeometryPlaneFromPointLine::~CDGeometryPlaneFromPointLine()` | 1 | Trivial/Inline |
| `CDGeometryPlaneFromPointLine::~CDGeometryPlaneFromPointLine()` | 5 | Medium |
| `CDGeometryPlaneFromPointLine::GetFeatureType() const` | 2 | Trivial/Inline |
| `CDGeometryPlaneFromPointLine::MinBasisObjects() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDGeometryPlaneFromPointLine::Validate() const`

- **符号原名**：`__ZNK28CDGeometryPlaneFromPointLine8ValidateEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：164 行

```asm
00000000001dbdd8	sub	sp, sp, #0x80
00000000001dbddc	stp	x22, x21, [sp, #0x50]
00000000001dbde0	stp	x20, x19, [sp, #0x60]
00000000001dbde4	stp	x29, x30, [sp, #0x70]
00000000001dbde8	add	x29, sp, #0x70
00000000001dbdec	ldrb	w8, [x0, #0x39]
00000000001dbdf0	cbnz	w8, 0x1dc02c
00000000001dbdf4	mov	x19, x0
00000000001dbdf8	ldp	x21, x8, [x0, #0x100]
00000000001dbdfc	sub	x8, x8, x21
00000000001dbe00	cmp	x8, #0x10
00000000001dbe04	b.ne	0x1dc024
00000000001dbe08	ldr	x0, [x21]
00000000001dbe0c	cbz	x0, 0x1dbe38
00000000001dbe10	adrp	x1, 1208 ; 0x693000
00000000001dbe14	add	x1, x1, #0x818
00000000001dbe18	adrp	x2, 1203 ; 0x68e000
00000000001dbe1c	add	x2, x2, #0xe90
00000000001dbe20	mov	x3, #0x0
00000000001dbe24	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000001dbe28	mov	x20, x0
00000000001dbe2c	add	x8, x21, #0x8
00000000001dbe30	cbnz	x0, 0x1dbe68
00000000001dbe34	b	0x1dbe3c
00000000001dbe38	add	x8, x21, #0x8
00000000001dbe3c	ldr	x0, [x8]
00000000001dbe40	cbz	x0, 0x1dc024
00000000001dbe44	adrp	x1, 1208 ; 0x693000
00000000001dbe48	add	x1, x1, #0x818
00000000001dbe4c	adrp	x2, 1203 ; 0x68e000
00000000001dbe50	add	x2, x2, #0xe90
00000000001dbe54	mov	x3, #0x0
00000000001dbe58	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000001dbe5c	mov	x20, x0
00000000001dbe60	mov	x8, x21
00000000001dbe64	cbz	x0, 0x1dc024
00000000001dbe68	ldr	x21, [x8]
00000000001dbe6c	ldr	x8, [x21]
00000000001dbe70	ldr	x8, [x8, #0xb8]
00000000001dbe74	mov	x0, x21
00000000001dbe78	blr	x8
00000000001dbe7c	ldr	x8, [x20]
00000000001dbe80	ldr	x8, [x8, #0xb8]
00000000001dbe84	mov	x0, x20
00000000001dbe88	blr	x8
00000000001dbe8c	stp	xzr, xzr, [sp, #0x38]
00000000001dbe90	str	xzr, [sp, #0x48]
00000000001dbe94	ldr	x8, [x21]
00000000001dbe98	ldr	x9, [x8, #0x1f8]
00000000001dbe9c	add	x8, sp, #0x20
00000000001dbea0	mov	x0, x21
00000000001dbea4	blr	x9
00000000001dbea8	add	x0, sp, #0x38
00000000001dbeac	add	x1, sp, #0x20
00000000001dbeb0	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
00000000001dbeb4	ldp	x9, x8, [sp, #0x40]
00000000001dbeb8	add	x1, x20, #0x118
00000000001dbebc	cmp	x9, x8
00000000001dbec0	b.eq	0x1dbee0
00000000001dbec4	ldr	q0, [x1]
00000000001dbec8	str	q0, [x9]
00000000001dbecc	ldr	d0, [x20, #0x128]
00000000001dbed0	str	d0, [x9, #0x10]
00000000001dbed4	add	x9, x9, #0x18
00000000001dbed8	str	x9, [sp, #0x40]
00000000001dbedc	b	0x1dbeec
00000000001dbee0	add	x0, sp, #0x38
00000000001dbee4	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
00000000001dbee8	ldp	x9, x8, [sp, #0x40]
00000000001dbeec	cmp	x9, x8
00000000001dbef0	b.eq	0x1dbf10
00000000001dbef4	ldr	q0, [x20, #0x130]
00000000001dbef8	str	q0, [x9]
00000000001dbefc	ldr	d0, [x20, #0x140]
00000000001dbf00	str	d0, [x9, #0x10]
00000000001dbf04	add	x8, x9, #0x18
00000000001dbf08	str	x8, [sp, #0x40]
00000000001dbf0c	b	0x1dbf1c
00000000001dbf10	add	x1, x20, #0x130
00000000001dbf14	add	x0, sp, #0x38
00000000001dbf18	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
00000000001dbf1c	stp	xzr, xzr, [sp, #0x20]
00000000001dbf20	str	xzr, [sp, #0x30]
00000000001dbf24	stp	xzr, xzr, [sp]
00000000001dbf28	str	xzr, [sp, #0x10]
00000000001dbf2c	add	x0, sp, #0x38
00000000001dbf30	add	x1, sp, #0x20
00000000001dbf34	mov	x2, sp
00000000001dbf38	bl	0x574294 ; symbol stub for: __ZN2cs15PlaneFromPointsERKNSt3__16vectorINS_15PointTemplate3DIdEENS0_9allocatorIS3_EEEERS3_S9_
00000000001dbf3c	ldr	x8, [sp, #0x38]
00000000001dbf40	ldp	d0, d1, [x8]
00000000001dbf44	ldp	d3, d2, [x8, #0x10]
00000000001dbf48	fsub	d0, d2, d0
00000000001dbf4c	ldp	d2, d4, [x8, #0x20]
00000000001dbf50	fsub	d1, d2, d1
00000000001dbf54	fsub	d2, d4, d3
00000000001dbf58	fneg	d3, d2
00000000001dbf5c	fmul	d3, d1, d3
00000000001dbf60	fmadd	d3, d1, d2, d3
00000000001dbf64	fneg	d4, d0
00000000001dbf68	fmul	d4, d2, d4
00000000001dbf6c	fmadd	d2, d2, d0, d4
00000000001dbf70	fneg	d4, d1
00000000001dbf74	fmul	d4, d0, d4
00000000001dbf78	fmadd	d4, d0, d1, d4
00000000001dbf7c	ldp	d5, d6, [sp, #0x20]
00000000001dbf80	ldr	q0, [sp]
00000000001dbf84	fadd	d7, d5, d0
00000000001dbf88	mov	d1, v0[1]
00000000001dbf8c	fadd	d16, d6, d1
00000000001dbf90	ldr	d17, [sp, #0x30]
00000000001dbf94	ldr	d1, [sp, #0x10]
00000000001dbf98	fadd	d18, d17, d1
00000000001dbf9c	fadd	d19, d5, d3
00000000001dbfa0	fadd	d20, d6, d2
00000000001dbfa4	fadd	d21, d4, d17
00000000001dbfa8	fsub	d19, d19, d7
00000000001dbfac	fsub	d20, d20, d16
00000000001dbfb0	fsub	d21, d21, d18
00000000001dbfb4	fmul	d20, d20, d20
00000000001dbfb8	fmadd	d19, d19, d19, d20
00000000001dbfbc	fmadd	d19, d21, d21, d19
00000000001dbfc0	fsub	d3, d5, d3
00000000001dbfc4	fsub	d2, d6, d2
00000000001dbfc8	fsub	d4, d17, d4
00000000001dbfcc	fsub	d3, d3, d7
00000000001dbfd0	fsub	d2, d2, d16
00000000001dbfd4	fsub	d4, d4, d18
00000000001dbfd8	fmul	d2, d2, d2
00000000001dbfdc	fmadd	d2, d3, d3, d2
00000000001dbfe0	fmadd	d2, d4, d4, d2
00000000001dbfe4	fcmp	d19, d2
00000000001dbfe8	b.le	0x1dbffc
00000000001dbfec	fneg.2d	v0, v0
00000000001dbff0	fneg	d1, d1
00000000001dbff4	str	q0, [sp]
00000000001dbff8	str	d1, [sp, #0x10]
00000000001dbffc	ldr	x8, [x19]
00000000001dc000	ldr	x8, [x8, #0x458]
00000000001dc004	add	x1, sp, #0x20
00000000001dc008	mov	x2, sp
00000000001dc00c	mov	x0, x19
00000000001dc010	blr	x8
00000000001dc014	ldr	x0, [sp, #0x38]
00000000001dc018	cbz	x0, 0x1dc024
00000000001dc01c	str	x0, [sp, #0x40]
00000000001dc020	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001dc024	mov	x0, x19
00000000001dc028	bl	__ZNK8CDObject8ValidateEv
00000000001dc02c	ldp	x29, x30, [sp, #0x70]
00000000001dc030	ldp	x20, x19, [sp, #0x60]
00000000001dc034	ldp	x22, x21, [sp, #0x50]
00000000001dc038	add	sp, sp, #0x80
00000000001dc03c	ret
00000000001dc040	b	0x1dc04c
00000000001dc044	b	0x1dc04c
00000000001dc048	b	0x1dc04c
00000000001dc04c	mov	x19, x0
00000000001dc050	ldr	x0, [sp, #0x38]
00000000001dc054	cbz	x0, 0x1dc060
00000000001dc058	str	x0, [sp, #0x40]
00000000001dc05c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001dc060	mov	x0, x19
00000000001dc064	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGeometryPlaneFromPointLine::~CDGeometryPlaneFromPointLine()`

- **符号原名**：`__ZN28CDGeometryPlaneFromPointLineD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000001dc624	stp	x29, x30, [sp, #-0x10]!
00000000001dc628	mov	x29, sp
00000000001dc62c	bl	__ZN10CDGeometryD2Ev
00000000001dc630	ldp	x29, x30, [sp], #0x10
00000000001dc634	b	0x5759a4 ; symbol stub for: __ZdlPv
```

