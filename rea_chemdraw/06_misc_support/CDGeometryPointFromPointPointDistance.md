# 类反汇编规范：`CDGeometryPointFromPointPointDistance`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDGeometryPointFromPointPointDistance::Validate() const` | 105 | Complex |
| `CDGeometryPointFromPointPointDistance::~CDGeometryPointFromPointPointDistance()` | 1 | Trivial/Inline |
| `CDGeometryPointFromPointPointDistance::~CDGeometryPointFromPointPointDistance()` | 5 | Medium |
| `CDGeometryPointFromPointPointDistance::GetFeatureType() const` | 2 | Trivial/Inline |
| `CDGeometryPointFromPointPointDistance::GetRelationValue() const` | 2 | Trivial/Inline |
| `CDGeometryPointFromPointPointDistance::SetRelationValue(double)` | 2 | Trivial/Inline |
| `CDGeometryPointFromPointPointDistance::MinBasisObjects() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDGeometryPointFromPointPointDistance::Validate() const`

- **符号原名**：`__ZNK37CDGeometryPointFromPointPointDistance8ValidateEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：105 行

```asm
00000000001dac70	sub	sp, sp, #0xb0
00000000001dac74	stp	d9, d8, [sp, #0x80]
00000000001dac78	stp	x20, x19, [sp, #0x90]
00000000001dac7c	stp	x29, x30, [sp, #0xa0]
00000000001dac80	add	x29, sp, #0xa0
00000000001dac84	ldrb	w8, [x0, #0x39]
00000000001dac88	cbnz	w8, 0x1dae00
00000000001dac8c	mov	x19, x0
00000000001dac90	ldp	x8, x9, [x0, #0x100]
00000000001dac94	sub	x9, x9, x8
00000000001dac98	cmp	x9, #0x9
00000000001dac9c	b.lo	0x1dadf8
00000000001daca0	ldr	x0, [x8]
00000000001daca4	ldr	x8, [x0]
00000000001daca8	ldr	x8, [x8, #0xb8]
00000000001dacac	blr	x8
00000000001dacb0	ldr	x8, [x19, #0x100]
00000000001dacb4	ldr	x0, [x8, #0x8]
00000000001dacb8	ldr	x8, [x0]
00000000001dacbc	ldr	x8, [x8, #0xb8]
00000000001dacc0	blr	x8
00000000001dacc4	ldr	d0, [x19, #0x130]
00000000001dacc8	adrp	x8, 950 ; 0x590000
00000000001daccc	ldr	d1, [x8, #0x298]
00000000001dacd0	ldr	x8, [x19]
00000000001dacd4	ldr	x8, [x8, #0x50]
00000000001dacd8	fdiv	d8, d0, d1
00000000001dacdc	mov	x0, x19
00000000001dace0	mov	w1, #0x805
00000000001dace4	blr	x8
00000000001dace8	bl	__ZNK9CDVariant8AsDoubleEv
00000000001dacec	fmul	d0, d8, d0
00000000001dacf0	str	q0, [sp, #0x10]
00000000001dacf4	ldr	x8, [x19, #0x100]
00000000001dacf8	ldr	x0, [x8]
00000000001dacfc	ldr	x8, [x0]
00000000001dad00	ldr	x9, [x8, #0x1f8]
00000000001dad04	sub	x8, x29, #0x40
00000000001dad08	blr	x9
00000000001dad0c	ldr	x8, [x19, #0x100]
00000000001dad10	ldr	x0, [x8, #0x8]
00000000001dad14	ldr	x8, [x0]
00000000001dad18	ldr	x9, [x8, #0x1f8]
00000000001dad1c	add	x8, sp, #0x40
00000000001dad20	blr	x9
00000000001dad24	ldp	d0, d1, [x29, #-0x40]
00000000001dad28	ldp	d3, d2, [sp, #0x40]
00000000001dad2c	fcmp	d0, d3
00000000001dad30	b.ne	0x1dad3c
00000000001dad34	fabd	d0, d1, d2
00000000001dad38	b	0x1dad60
00000000001dad3c	fcmp	d1, d2
00000000001dad40	b.ne	0x1dad4c
00000000001dad44	fabd	d0, d0, d3
00000000001dad48	b	0x1dad60
00000000001dad4c	fsub	d0, d3, d0
00000000001dad50	fsub	d1, d2, d1
00000000001dad54	fmul	d1, d1, d1
00000000001dad58	fmadd	d0, d0, d0, d1
00000000001dad5c	fsqrt	d0, d0
00000000001dad60	str	q0, [sp]
00000000001dad64	ldr	x8, [x19, #0x100]
00000000001dad68	ldr	x0, [x8]
00000000001dad6c	ldr	x8, [x0]
00000000001dad70	ldr	x9, [x8, #0x1f8]
00000000001dad74	sub	x8, x29, #0x40
00000000001dad78	blr	x9
00000000001dad7c	ldr	x8, [x19, #0x100]
00000000001dad80	ldr	x0, [x8, #0x8]
00000000001dad84	ldr	x8, [x0]
00000000001dad88	ldr	x9, [x8, #0x1f8]
00000000001dad8c	add	x8, sp, #0x40
00000000001dad90	blr	x9
00000000001dad94	ldr	x8, [x19, #0x100]
00000000001dad98	ldr	x0, [x8]
00000000001dad9c	ldr	x8, [x0]
00000000001dada0	ldr	x9, [x8, #0x1f8]
00000000001dada4	add	x8, sp, #0x20
00000000001dada8	blr	x9
00000000001dadac	ldr	d0, [sp, #0x50]
00000000001dadb0	ldr	d1, [sp, #0x30]
00000000001dadb4	fsub	d0, d0, d1
00000000001dadb8	ldp	q4, q3, [sp]
00000000001dadbc	fmul	d0, d3, d0
00000000001dadc0	fdiv	d0, d0, d4
00000000001dadc4	ldur	d1, [x29, #-0x30]
00000000001dadc8	fadd	d0, d1, d0
00000000001dadcc	add	x8, x19, #0x118
00000000001dadd0	ldr	q1, [sp, #0x40]
00000000001dadd4	ldr	q2, [sp, #0x20]
00000000001dadd8	fsub.2d	v1, v1, v2
00000000001daddc	dup.2d	v2, v4[0]
00000000001dade0	fmul.2d	v1, v1, v3[0]
00000000001dade4	fdiv.2d	v1, v1, v2
00000000001dade8	ldur	q2, [x29, #-0x40]
00000000001dadec	fadd.2d	v1, v1, v2
00000000001dadf0	str	q1, [x8]
00000000001dadf4	str	d0, [x19, #0x128]
00000000001dadf8	mov	x0, x19
00000000001dadfc	bl	__ZNK8CDObject8ValidateEv
00000000001dae00	ldp	x29, x30, [sp, #0xa0]
00000000001dae04	ldp	x20, x19, [sp, #0x90]
00000000001dae08	ldp	d9, d8, [sp, #0x80]
00000000001dae0c	add	sp, sp, #0xb0
00000000001dae10	ret
```

### `CDGeometryPointFromPointPointDistance::~CDGeometryPointFromPointPointDistance()`

- **符号原名**：`__ZN37CDGeometryPointFromPointPointDistanceD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000001dc250	stp	x29, x30, [sp, #-0x10]!
00000000001dc254	mov	x29, sp
00000000001dc258	bl	__ZN10CDGeometryD2Ev
00000000001dc25c	ldp	x29, x30, [sp], #0x10
00000000001dc260	b	0x5759a4 ; symbol stub for: __ZdlPv
```

