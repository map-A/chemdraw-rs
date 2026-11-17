# 类反汇编规范：`CDGeometryPointFromPointNormalDistance`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDGeometryPointFromPointNormalDistance::Validate() const` | 118 | Complex |
| `CDGeometryPointFromPointNormalDistance::~CDGeometryPointFromPointNormalDistance()` | 1 | Trivial/Inline |
| `CDGeometryPointFromPointNormalDistance::~CDGeometryPointFromPointNormalDistance()` | 5 | Medium |
| `CDGeometryPointFromPointNormalDistance::GetFeatureType() const` | 2 | Trivial/Inline |
| `CDGeometryPointFromPointNormalDistance::GetRelationValue() const` | 2 | Trivial/Inline |
| `CDGeometryPointFromPointNormalDistance::SetRelationValue(double)` | 2 | Trivial/Inline |
| `CDGeometryPointFromPointNormalDistance::MinBasisObjects() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDGeometryPointFromPointNormalDistance::Validate() const`

- **符号原名**：`__ZNK38CDGeometryPointFromPointNormalDistance8ValidateEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：118 行

```asm
00000000001daf04	sub	sp, sp, #0x80
00000000001daf08	stp	d9, d8, [sp, #0x40]
00000000001daf0c	stp	x22, x21, [sp, #0x50]
00000000001daf10	stp	x20, x19, [sp, #0x60]
00000000001daf14	stp	x29, x30, [sp, #0x70]
00000000001daf18	add	x29, sp, #0x70
00000000001daf1c	ldrb	w8, [x0, #0x39]
00000000001daf20	cbnz	w8, 0x1db0c4
00000000001daf24	mov	x19, x0
00000000001daf28	ldp	x21, x8, [x0, #0x100]
00000000001daf2c	sub	x8, x8, x21
00000000001daf30	cmp	x8, #0x9
00000000001daf34	b.lo	0x1db0bc
00000000001daf38	ldr	x0, [x21]
00000000001daf3c	cbz	x0, 0x1daf68
00000000001daf40	adrp	x1, 1209 ; 0x693000
00000000001daf44	add	x1, x1, #0x818
00000000001daf48	adrp	x2, 1204 ; 0x68e000
00000000001daf4c	add	x2, x2, #0xea8
00000000001daf50	mov	x3, #0x0
00000000001daf54	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000001daf58	mov	x20, x0
00000000001daf5c	add	x8, x21, #0x8
00000000001daf60	cbnz	x0, 0x1daf94
00000000001daf64	b	0x1daf6c
00000000001daf68	add	x8, x21, #0x8
00000000001daf6c	ldr	x0, [x8]
00000000001daf70	cbz	x0, 0x1db0bc
00000000001daf74	adrp	x1, 1209 ; 0x693000
00000000001daf78	add	x1, x1, #0x818
00000000001daf7c	adrp	x2, 1204 ; 0x68e000
00000000001daf80	add	x2, x2, #0xea8
00000000001daf84	mov	x3, #0x0
00000000001daf88	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000001daf8c	mov	x20, x0
00000000001daf90	mov	x8, x21
00000000001daf94	ldr	x21, [x8]
00000000001daf98	cmp	x20, #0x0
00000000001daf9c	ccmp	x21, #0x0, #0x4, ne
00000000001dafa0	b.eq	0x1db0bc
00000000001dafa4	ldr	x8, [x20]
00000000001dafa8	ldr	x8, [x8, #0xb8]
00000000001dafac	mov	x0, x20
00000000001dafb0	blr	x8
00000000001dafb4	ldr	x8, [x21]
00000000001dafb8	ldr	x8, [x8, #0xb8]
00000000001dafbc	mov	x0, x21
00000000001dafc0	blr	x8
00000000001dafc4	ldr	d0, [x19, #0x130]
00000000001dafc8	adrp	x8, 950 ; 0x590000
00000000001dafcc	ldr	d1, [x8, #0x298]
00000000001dafd0	ldr	x8, [x19]
00000000001dafd4	ldr	x8, [x8, #0x50]
00000000001dafd8	fdiv	d8, d0, d1
00000000001dafdc	mov	x0, x19
00000000001dafe0	mov	w1, #0x805
00000000001dafe4	blr	x8
00000000001dafe8	bl	__ZNK9CDVariant8AsDoubleEv
00000000001dafec	ldp	d1, d2, [x20, #0x130]
00000000001daff0	ldp	d4, d3, [x20, #0x118]
00000000001daff4	fcmp	d1, d4
00000000001daff8	b.ne	0x1db004
00000000001daffc	fabd	d1, d2, d3
00000000001db000	b	0x1db028
00000000001db004	fcmp	d2, d3
00000000001db008	b.ne	0x1db014
00000000001db00c	fabd	d1, d1, d4
00000000001db010	b	0x1db028
00000000001db014	fsub	d1, d4, d1
00000000001db018	fsub	d2, d3, d2
00000000001db01c	fmul	d2, d2, d2
00000000001db020	fmadd	d1, d1, d1, d2
00000000001db024	fsqrt	d1, d1
00000000001db028	fmul	d0, d8, d0
00000000001db02c	str	q0, [sp, #0x10]
00000000001db030	add	x22, x20, #0x118
00000000001db034	fcmp	d1, #0.0
00000000001db038	b.ne	0x1db058
00000000001db03c	ldr	x8, [x19]
00000000001db040	ldr	x8, [x8, #0x50]
00000000001db044	mov	x0, x19
00000000001db048	mov	w1, #0x805
00000000001db04c	blr	x8
00000000001db050	bl	__ZNK9CDVariant8AsDoubleEv
00000000001db054	fmov	d1, d0
00000000001db058	str	q1, [sp]
00000000001db05c	ldr	x8, [x21]
00000000001db060	ldr	x9, [x8, #0x1f8]
00000000001db064	add	x8, sp, #0x20
00000000001db068	mov	x0, x21
00000000001db06c	blr	x9
00000000001db070	ldr	d0, [x20, #0x128]
00000000001db074	ldr	d1, [x20, #0x140]
00000000001db078	fsub	d0, d0, d1
00000000001db07c	ldp	q4, q3, [sp]
00000000001db080	fmul	d0, d3, d0
00000000001db084	fdiv	d0, d0, d4
00000000001db088	ldr	d1, [sp, #0x30]
00000000001db08c	fadd	d0, d1, d0
00000000001db090	add	x8, x19, #0x118
00000000001db094	ldr	q1, [x22]
00000000001db098	ldr	q2, [x20, #0x130]
00000000001db09c	fsub.2d	v1, v1, v2
00000000001db0a0	dup.2d	v2, v4[0]
00000000001db0a4	fmul.2d	v1, v1, v3[0]
00000000001db0a8	fdiv.2d	v1, v1, v2
00000000001db0ac	ldr	q2, [sp, #0x20]
00000000001db0b0	fadd.2d	v1, v1, v2
00000000001db0b4	str	q1, [x8]
00000000001db0b8	str	d0, [x19, #0x128]
00000000001db0bc	mov	x0, x19
00000000001db0c0	bl	__ZNK8CDObject8ValidateEv
00000000001db0c4	ldp	x29, x30, [sp, #0x70]
00000000001db0c8	ldp	x20, x19, [sp, #0x60]
00000000001db0cc	ldp	x22, x21, [sp, #0x50]
00000000001db0d0	ldp	d9, d8, [sp, #0x40]
00000000001db0d4	add	sp, sp, #0x80
00000000001db0d8	ret
```

### `CDGeometryPointFromPointNormalDistance::~CDGeometryPointFromPointNormalDistance()`

- **符号原名**：`__ZN38CDGeometryPointFromPointNormalDistanceD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000001dc310	stp	x29, x30, [sp, #-0x10]!
00000000001dc314	mov	x29, sp
00000000001dc318	bl	__ZN10CDGeometryD2Ev
00000000001dc31c	ldp	x29, x30, [sp], #0x10
00000000001dc320	b	0x5759a4 ; symbol stub for: __ZdlPv
```

