# 类反汇编规范：`BondDrawerTripleQuad`

- **所属子系统**：`01_rendering_geometry`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `BondDrawerTripleQuad::BondDrawerTripleQuad(CDBond const&)` | 8 | Medium |
| `BondDrawerTripleQuad::BondDrawerTripleQuad(CDBond const&)` | 8 | Medium |
| `BondDrawerTripleQuad::GenerateBondPartsSelf(bool, bool) const` | 188 | Complex |
| `BondDrawerTripleQuad::~BondDrawerTripleQuad()` | 1 | Trivial/Inline |
| `BondDrawerTripleQuad::~BondDrawerTripleQuad()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `BondDrawerTripleQuad::GenerateBondPartsSelf(bool, bool) const`

- **符号原名**：`__ZNK20BondDrawerTripleQuad21GenerateBondPartsSelfEbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：188 行

```asm
0000000000445df8	sub	sp, sp, #0x110
0000000000445dfc	stp	d9, d8, [sp, #0xb0]
0000000000445e00	stp	x26, x25, [sp, #0xc0]
0000000000445e04	stp	x24, x23, [sp, #0xd0]
0000000000445e08	stp	x22, x21, [sp, #0xe0]
0000000000445e0c	stp	x20, x19, [sp, #0xf0]
0000000000445e10	stp	x29, x30, [sp, #0x100]
0000000000445e14	add	x29, sp, #0x100
0000000000445e18	mov	x21, x2
0000000000445e1c	mov	x22, x1
0000000000445e20	mov	x20, x0
0000000000445e24	mov	x19, x8
0000000000445e28	stp	xzr, xzr, [x8, #0x8]
0000000000445e2c	str	xzr, [x8]
0000000000445e30	ldr	x0, [x0, #0x8]
0000000000445e34	ldr	w23, [x0, #0x10c]
0000000000445e38	bl	__ZNK6CDBond12GetLineWidthEv
0000000000445e3c	fmov	d8, d0
0000000000445e40	ldr	x25, [x20, #0x8]
0000000000445e44	ldrb	w8, [x25, #0x208]
0000000000445e48	mov	x24, x25
0000000000445e4c	cbnz	w8, 0x445e5c
0000000000445e50	add	x0, x25, #0x1f0
0000000000445e54	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
0000000000445e58	ldr	x24, [x20, #0x8]
0000000000445e5c	ldr	q0, [x25, #0x1f0]
0000000000445e60	stur	q0, [x29, #-0x70]
0000000000445e64	ldr	d0, [x25, #0x200]
0000000000445e68	stur	d0, [x29, #-0x60]
0000000000445e6c	ldrb	w8, [x24, #0x268]
0000000000445e70	mov	x0, x24
0000000000445e74	cbnz	w8, 0x445e84
0000000000445e78	add	x0, x24, #0x250
0000000000445e7c	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
0000000000445e80	ldr	x0, [x20, #0x8]
0000000000445e84	ldr	q0, [x24, #0x250]
0000000000445e88	str	q0, [sp, #0x70]
0000000000445e8c	ldr	d0, [x24, #0x260]
0000000000445e90	str	d0, [sp, #0x80]
0000000000445e94	ldr	x8, [x0]
0000000000445e98	ldr	x8, [x8, #0x1b8]
0000000000445e9c	blr	x8
0000000000445ea0	fadd	d9, d0, d0
0000000000445ea4	cbz	w22, 0x445ecc
0000000000445ea8	add	x8, sp, #0x10
0000000000445eac	add	x0, sp, #0x70
0000000000445eb0	sub	x1, x29, #0x70
0000000000445eb4	fmov	d0, d9
0000000000445eb8	bl	__ZN10BondDrawer24CalculateExtendedLineEndERKN2cs15PointTemplate3DIdEES4_d
0000000000445ebc	ldr	q0, [sp, #0x10]
0000000000445ec0	stur	q0, [x29, #-0x70]
0000000000445ec4	ldr	d0, [sp, #0x20]
0000000000445ec8	stur	d0, [x29, #-0x60]
0000000000445ecc	cbz	w21, 0x445ef4
0000000000445ed0	add	x8, sp, #0x10
0000000000445ed4	sub	x0, x29, #0x70
0000000000445ed8	add	x1, sp, #0x70
0000000000445edc	fmov	d0, d9
0000000000445ee0	bl	__ZN10BondDrawer24CalculateExtendedLineEndERKN2cs15PointTemplate3DIdEES4_d
0000000000445ee4	ldr	q0, [sp, #0x10]
0000000000445ee8	str	q0, [sp, #0x70]
0000000000445eec	ldr	d0, [sp, #0x20]
0000000000445ef0	str	d0, [sp, #0x80]
0000000000445ef4	ldr	x21, [x20, #0x8]
0000000000445ef8	ldrb	w8, [x21, #0x1a8]
0000000000445efc	mov	x0, x21
0000000000445f00	cbnz	w8, 0x445f10
0000000000445f04	add	x0, x21, #0x190
0000000000445f08	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
0000000000445f0c	ldr	x0, [x20, #0x8]
0000000000445f10	ldr	q0, [x21, #0x190]
0000000000445f14	str	q0, [sp]
0000000000445f18	ldr	d9, [x21, #0x1a0]
0000000000445f1c	ldr	x8, [x0]
0000000000445f20	ldr	x8, [x8, #0x1b8]
0000000000445f24	blr	x8
0000000000445f28	ldr	q1, [sp]
0000000000445f2c	fmul.2d	v3, v1, v0[0]
0000000000445f30	fmul	d9, d9, d0
0000000000445f34	sub	w8, w23, #0x1
0000000000445f38	ucvtf	d0, w8
0000000000445f3c	fmul	d1, d9, d0
0000000000445f40	fmov	d2, #0.50000000
0000000000445f44	fmul	d1, d1, d2
0000000000445f48	str	q3, [sp]
0000000000445f4c	fmul.2d	v0, v3, v0[0]
0000000000445f50	fmov.2d	v2, #0.50000000
0000000000445f54	fmul.2d	v0, v0, v2
0000000000445f58	ldur	q2, [x29, #-0x70]
0000000000445f5c	fsub.2d	v2, v2, v0
0000000000445f60	stur	q2, [x29, #-0x70]
0000000000445f64	ldur	d2, [x29, #-0x60]
0000000000445f68	fsub	d2, d2, d1
0000000000445f6c	stur	d2, [x29, #-0x60]
0000000000445f70	ldr	q2, [sp, #0x70]
0000000000445f74	fsub.2d	v0, v2, v0
0000000000445f78	str	q0, [sp, #0x70]
0000000000445f7c	ldr	d0, [sp, #0x80]
0000000000445f80	fsub	d0, d0, d1
0000000000445f84	str	d0, [sp, #0x80]
0000000000445f88	cbz	w23, 0x446070
0000000000445f8c	add	x8, sp, #0x10
0000000000445f90	add	x21, x8, #0x30
0000000000445f94	mov	x22, #-0x5555555555555556
0000000000445f98	movk	x22, #0xaaab
0000000000445f9c	add	x8, sp, #0x10
0000000000445fa0	sub	x1, x29, #0x70
0000000000445fa4	add	x2, sp, #0x70
0000000000445fa8	mov	x0, x20
0000000000445fac	fmov	d0, d8
0000000000445fb0	fmov	d1, d8
0000000000445fb4	bl	__ZNK10BondDrawer25GenerateQuadrilateralPartERKN2cs15PointTemplate3DIdEES4_dd
0000000000445fb8	ldp	x24, x8, [x19, #0x8]
0000000000445fbc	cmp	x24, x8
0000000000445fc0	b.eq	0x446018
0000000000445fc4	ldr	q0, [sp, #0x10]
0000000000445fc8	str	q0, [x24]
0000000000445fcc	ldr	q0, [sp, #0x20]
0000000000445fd0	str	q0, [x24, #0x10]
0000000000445fd4	ldr	q0, [sp, #0x30]
0000000000445fd8	str	q0, [x24, #0x20]
0000000000445fdc	ldr	x8, [x21]
0000000000445fe0	ldrb	w9, [x21, #0x8]
0000000000445fe4	strb	w9, [x24, #0x38]
0000000000445fe8	str	x8, [x24, #0x30]
0000000000445fec	mov	x0, x24
0000000000445ff0	str	xzr, [x0, #0x40]!
0000000000445ff4	stp	xzr, xzr, [x24, #0x48]
0000000000445ff8	ldp	x1, x2, [sp, #0x50]
0000000000445ffc	sub	x8, x2, x1
0000000000446000	asr	x8, x8, #3
0000000000446004	mul	x3, x8, x22
0000000000446008	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE16__init_with_sizeB8ue170006IPS3_S8_EEvT_T0_m
000000000044600c	add	x8, x24, #0x58
0000000000446010	str	x8, [x19, #0x8]
0000000000446014	b	0x446024
0000000000446018	add	x1, sp, #0x10
000000000044601c	mov	x0, x19
0000000000446020	bl	__ZNSt3__16vectorI8BondPartNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
0000000000446024	ldur	q0, [x29, #-0x70]
0000000000446028	ldr	q1, [sp]
000000000044602c	fadd.2d	v0, v1, v0
0000000000446030	stur	q0, [x29, #-0x70]
0000000000446034	ldur	d0, [x29, #-0x60]
0000000000446038	fadd	d0, d9, d0
000000000044603c	stur	d0, [x29, #-0x60]
0000000000446040	ldr	q0, [sp, #0x70]
0000000000446044	fadd.2d	v0, v1, v0
0000000000446048	str	q0, [sp, #0x70]
000000000044604c	ldr	d0, [sp, #0x80]
0000000000446050	fadd	d0, d9, d0
0000000000446054	str	d0, [sp, #0x80]
0000000000446058	ldr	x0, [sp, #0x50]
000000000044605c	cbz	x0, 0x446068
0000000000446060	str	x0, [sp, #0x58]
0000000000446064	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000446068	subs	w23, w23, #0x1
000000000044606c	b.ne	0x445f9c
0000000000446070	ldp	x29, x30, [sp, #0x100]
0000000000446074	ldp	x20, x19, [sp, #0xf0]
0000000000446078	ldp	x22, x21, [sp, #0xe0]
000000000044607c	ldp	x24, x23, [sp, #0xd0]
0000000000446080	ldp	x26, x25, [sp, #0xc0]
0000000000446084	ldp	d9, d8, [sp, #0xb0]
0000000000446088	add	sp, sp, #0x110
000000000044608c	ret
0000000000446090	b	0x4460d0
0000000000446094	b	0x4460d0
0000000000446098	b	0x4460d0
000000000044609c	b	0x4460d0
00000000004460a0	b	0x4460d0
00000000004460a4	b	0x4460d0
00000000004460a8	b	0x4460d0
00000000004460ac	mov	x20, x0
00000000004460b0	b	0x4460bc
00000000004460b4	mov	x20, x0
00000000004460b8	str	x24, [x19, #0x8]
00000000004460bc	ldr	x0, [sp, #0x50]
00000000004460c0	cbz	x0, 0x4460d4
00000000004460c4	str	x0, [sp, #0x58]
00000000004460c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004460cc	b	0x4460d4
00000000004460d0	mov	x20, x0
00000000004460d4	str	x19, [sp, #0x10]
00000000004460d8	add	x0, sp, #0x10
00000000004460dc	bl	__ZNSt3__16vectorI8BondPartNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000004460e0	mov	x0, x20
00000000004460e4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `BondDrawerTripleQuad::BondDrawerTripleQuad(CDBond const&)`

- **符号原名**：`__ZN20BondDrawerTripleQuadC2ERK6CDBond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
0000000000445db8	stp	x29, x30, [sp, #-0x10]!
0000000000445dbc	mov	x29, sp
0000000000445dc0	bl	__ZN10BondDrawerC2ERK6CDBond
0000000000445dc4	adrp	x8, 611 ; 0x6a8000
0000000000445dc8	add	x8, x8, #0x400
0000000000445dcc	str	x8, [x0]
0000000000445dd0	ldp	x29, x30, [sp], #0x10
0000000000445dd4	ret
```

### `BondDrawerTripleQuad::BondDrawerTripleQuad(CDBond const&)`

- **符号原名**：`__ZN20BondDrawerTripleQuadC1ERK6CDBond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
0000000000445dd8	stp	x29, x30, [sp, #-0x10]!
0000000000445ddc	mov	x29, sp
0000000000445de0	bl	__ZN10BondDrawerC2ERK6CDBond
0000000000445de4	adrp	x8, 611 ; 0x6a8000
0000000000445de8	add	x8, x8, #0x400
0000000000445dec	str	x8, [x0]
0000000000445df0	ldp	x29, x30, [sp], #0x10
0000000000445df4	ret
```

