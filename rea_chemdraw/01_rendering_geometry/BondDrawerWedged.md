# 类反汇编规范：`BondDrawerWedged`

- **所属子系统**：`01_rendering_geometry`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `BondDrawerWedged::BondDrawerWedged(CDBond const&)` | 8 | Medium |
| `BondDrawerWedged::BondDrawerWedged(CDBond const&)` | 8 | Medium |
| `BondDrawerWedged::GenerateBondPartsSelf(bool, bool) const` | 176 | Complex |
| `BondDrawerWedged::~BondDrawerWedged()` | 1 | Trivial/Inline |
| `BondDrawerWedged::~BondDrawerWedged()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `BondDrawerWedged::GenerateBondPartsSelf(bool, bool) const`

- **符号原名**：`__ZNK16BondDrawerWedged21GenerateBondPartsSelfEbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：176 行

```asm
00000000000c19d0	sub	sp, sp, #0x110
00000000000c19d4	stp	d11, d10, [sp, #0xa0]
00000000000c19d8	stp	d9, d8, [sp, #0xb0]
00000000000c19dc	stp	x28, x27, [sp, #0xc0]
00000000000c19e0	stp	x24, x23, [sp, #0xd0]
00000000000c19e4	stp	x22, x21, [sp, #0xe0]
00000000000c19e8	stp	x20, x19, [sp, #0xf0]
00000000000c19ec	stp	x29, x30, [sp, #0x100]
00000000000c19f0	add	x29, sp, #0x100
00000000000c19f4	mov	x21, x2
00000000000c19f8	mov	x22, x1
00000000000c19fc	mov	x20, x0
00000000000c1a00	mov	x19, x8
00000000000c1a04	stp	xzr, xzr, [x8]
00000000000c1a08	str	xzr, [x8, #0x10]
00000000000c1a0c	ldr	x24, [x0, #0x8]
00000000000c1a10	ldrb	w8, [x24, #0x208]
00000000000c1a14	mov	x23, x24
00000000000c1a18	cbnz	w8, 0xc1a28
00000000000c1a1c	add	x0, x24, #0x1f0
00000000000c1a20	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000000c1a24	ldr	x23, [x20, #0x8]
00000000000c1a28	ldr	q0, [x24, #0x1f0]
00000000000c1a2c	str	q0, [sp, #0x80]
00000000000c1a30	ldr	d0, [x24, #0x200]
00000000000c1a34	str	d0, [sp, #0x90]
00000000000c1a38	ldrb	w8, [x23, #0x268]
00000000000c1a3c	mov	x24, x23
00000000000c1a40	cbnz	w8, 0xc1a50
00000000000c1a44	add	x0, x23, #0x250
00000000000c1a48	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000000c1a4c	ldr	x24, [x20, #0x8]
00000000000c1a50	ldr	q0, [x23, #0x250]
00000000000c1a54	str	q0, [sp, #0x60]
00000000000c1a58	ldr	d0, [x23, #0x260]
00000000000c1a5c	str	d0, [sp, #0x70]
00000000000c1a60	ldrb	w9, [x24, #0x2b8]
00000000000c1a64	mov	x8, x24
00000000000c1a68	cbnz	w9, 0xc1a78
00000000000c1a6c	add	x0, x24, #0x2b0
00000000000c1a70	bl	__ZNK9LazyValueIdE11RecalculateEv
00000000000c1a74	ldr	x8, [x20, #0x8]
00000000000c1a78	ldr	d8, [x24, #0x2b0]
00000000000c1a7c	add	x23, x8, #0x300
00000000000c1a80	ldrb	w8, [x8, #0x308]
00000000000c1a84	cbnz	w8, 0xc1a90
00000000000c1a88	mov	x0, x23
00000000000c1a8c	bl	__ZNK9LazyValueIdE11RecalculateEv
00000000000c1a90	ldr	d9, [x23]
00000000000c1a94	cbz	w22, 0xc1b40
00000000000c1a98	fcmp	d8, d9
00000000000c1a9c	b.le	0xc1b40
00000000000c1aa0	ldp	d0, d1, [sp, #0x80]
00000000000c1aa4	ldp	d3, d2, [sp, #0x60]
00000000000c1aa8	fcmp	d0, d3
00000000000c1aac	b.ne	0xc1ab8
00000000000c1ab0	fabd	d10, d1, d2
00000000000c1ab4	b	0xc1adc
00000000000c1ab8	fcmp	d1, d2
00000000000c1abc	b.ne	0xc1ac8
00000000000c1ac0	fabd	d10, d0, d3
00000000000c1ac4	b	0xc1adc
00000000000c1ac8	fsub	d0, d3, d0
00000000000c1acc	fsub	d1, d2, d1
00000000000c1ad0	fmul	d1, d1, d1
00000000000c1ad4	fmadd	d0, d0, d0, d1
00000000000c1ad8	fsqrt	d10, d0
00000000000c1adc	fadd	d0, d8, d8
00000000000c1ae0	add	x8, sp, #0x8
00000000000c1ae4	add	x0, sp, #0x60
00000000000c1ae8	add	x1, sp, #0x80
00000000000c1aec	bl	__ZN10BondDrawer24CalculateExtendedLineEndERKN2cs15PointTemplate3DIdEES4_d
00000000000c1af0	ldr	d0, [sp, #0x8]
00000000000c1af4	str	d0, [sp, #0x80]
00000000000c1af8	ldur	q1, [sp, #0x10]
00000000000c1afc	stur	q1, [sp, #0x88]
00000000000c1b00	ldp	d2, d3, [sp, #0x60]
00000000000c1b04	fcmp	d0, d2
00000000000c1b08	b.ne	0xc1b14
00000000000c1b0c	fabd	d0, d1, d3
00000000000c1b10	b	0xc1b38
00000000000c1b14	fcmp	d1, d3
00000000000c1b18	b.ne	0xc1b24
00000000000c1b1c	fabd	d0, d0, d2
00000000000c1b20	b	0xc1b38
00000000000c1b24	fsub	d0, d2, d0
00000000000c1b28	fsub	d1, d3, d1
00000000000c1b2c	fmul	d1, d1, d1
00000000000c1b30	fmadd	d0, d0, d0, d1
00000000000c1b34	fsqrt	d0, d0
00000000000c1b38	fdiv	d0, d0, d10
00000000000c1b3c	fmul	d8, d8, d0
00000000000c1b40	cbz	w21, 0xc1bec
00000000000c1b44	fcmp	d9, d8
00000000000c1b48	b.le	0xc1bec
00000000000c1b4c	ldp	d0, d1, [sp, #0x80]
00000000000c1b50	ldp	d3, d2, [sp, #0x60]
00000000000c1b54	fcmp	d0, d3
00000000000c1b58	b.ne	0xc1b64
00000000000c1b5c	fabd	d10, d1, d2
00000000000c1b60	b	0xc1b88
00000000000c1b64	fcmp	d1, d2
00000000000c1b68	b.ne	0xc1b74
00000000000c1b6c	fabd	d10, d0, d3
00000000000c1b70	b	0xc1b88
00000000000c1b74	fsub	d0, d3, d0
00000000000c1b78	fsub	d1, d2, d1
00000000000c1b7c	fmul	d1, d1, d1
00000000000c1b80	fmadd	d0, d0, d0, d1
00000000000c1b84	fsqrt	d10, d0
00000000000c1b88	fadd	d0, d9, d9
00000000000c1b8c	add	x8, sp, #0x8
00000000000c1b90	add	x0, sp, #0x80
00000000000c1b94	add	x1, sp, #0x60
00000000000c1b98	bl	__ZN10BondDrawer24CalculateExtendedLineEndERKN2cs15PointTemplate3DIdEES4_d
00000000000c1b9c	ldr	d0, [sp, #0x8]
00000000000c1ba0	str	d0, [sp, #0x60]
00000000000c1ba4	ldur	q1, [sp, #0x10]
00000000000c1ba8	stur	q1, [sp, #0x68]
00000000000c1bac	ldp	d2, d3, [sp, #0x80]
00000000000c1bb0	fcmp	d2, d0
00000000000c1bb4	b.ne	0xc1bc0
00000000000c1bb8	fabd	d0, d3, d1
00000000000c1bbc	b	0xc1be4
00000000000c1bc0	fcmp	d3, d1
00000000000c1bc4	b.ne	0xc1bd0
00000000000c1bc8	fabd	d0, d2, d0
00000000000c1bcc	b	0xc1be4
00000000000c1bd0	fsub	d0, d0, d2
00000000000c1bd4	fsub	d1, d1, d3
00000000000c1bd8	fmul	d1, d1, d1
00000000000c1bdc	fmadd	d0, d0, d0, d1
00000000000c1be0	fsqrt	d0, d0
00000000000c1be4	fdiv	d0, d0, d10
00000000000c1be8	fmul	d9, d9, d0
00000000000c1bec	add	x8, sp, #0x8
00000000000c1bf0	add	x1, sp, #0x80
00000000000c1bf4	add	x2, sp, #0x60
00000000000c1bf8	mov	x0, x20
00000000000c1bfc	fmov	d0, d8
00000000000c1c00	fmov	d1, d9
00000000000c1c04	bl	__ZNK10BondDrawer25GenerateQuadrilateralPartERKN2cs15PointTemplate3DIdEES4_dd
00000000000c1c08	add	x1, sp, #0x8
00000000000c1c0c	mov	x0, x19
00000000000c1c10	bl	__ZNSt3__16vectorI8BondPartNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
00000000000c1c14	ldr	x0, [sp, #0x48]
00000000000c1c18	cbz	x0, 0xc1c24
00000000000c1c1c	str	x0, [sp, #0x50]
00000000000c1c20	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c1c24	ldp	x29, x30, [sp, #0x100]
00000000000c1c28	ldp	x20, x19, [sp, #0xf0]
00000000000c1c2c	ldp	x22, x21, [sp, #0xe0]
00000000000c1c30	ldp	x24, x23, [sp, #0xd0]
00000000000c1c34	ldp	x28, x27, [sp, #0xc0]
00000000000c1c38	ldp	d9, d8, [sp, #0xb0]
00000000000c1c3c	ldp	d11, d10, [sp, #0xa0]
00000000000c1c40	add	sp, sp, #0x110
00000000000c1c44	ret
00000000000c1c48	b	0xc1c78
00000000000c1c4c	b	0xc1c78
00000000000c1c50	b	0xc1c78
00000000000c1c54	b	0xc1c78
00000000000c1c58	b	0xc1c78
00000000000c1c5c	b	0xc1c78
00000000000c1c60	mov	x20, x0
00000000000c1c64	ldr	x0, [sp, #0x48]
00000000000c1c68	cbz	x0, 0xc1c7c
00000000000c1c6c	str	x0, [sp, #0x50]
00000000000c1c70	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c1c74	b	0xc1c7c
00000000000c1c78	mov	x20, x0
00000000000c1c7c	str	x19, [sp, #0x8]
00000000000c1c80	add	x0, sp, #0x8
00000000000c1c84	bl	__ZNSt3__16vectorI8BondPartNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000c1c88	mov	x0, x20
00000000000c1c8c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `BondDrawerWedged::BondDrawerWedged(CDBond const&)`

- **符号原名**：`__ZN16BondDrawerWedgedC2ERK6CDBond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
00000000000c1990	stp	x29, x30, [sp, #-0x10]!
00000000000c1994	mov	x29, sp
00000000000c1998	bl	__ZN10BondDrawerC2ERK6CDBond
00000000000c199c	adrp	x8, 1473 ; 0x682000
00000000000c19a0	add	x8, x8, #0x1a0
00000000000c19a4	str	x8, [x0]
00000000000c19a8	ldp	x29, x30, [sp], #0x10
00000000000c19ac	ret
```

### `BondDrawerWedged::BondDrawerWedged(CDBond const&)`

- **符号原名**：`__ZN16BondDrawerWedgedC1ERK6CDBond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
00000000000c19b0	stp	x29, x30, [sp, #-0x10]!
00000000000c19b4	mov	x29, sp
00000000000c19b8	bl	__ZN10BondDrawerC2ERK6CDBond
00000000000c19bc	adrp	x8, 1473 ; 0x682000
00000000000c19c0	add	x8, x8, #0x1a0
00000000000c19c4	str	x8, [x0]
00000000000c19c8	ldp	x29, x30, [sp], #0x10
00000000000c19cc	ret
```

