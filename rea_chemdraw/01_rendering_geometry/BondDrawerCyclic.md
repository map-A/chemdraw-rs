# 类反汇编规范：`BondDrawerCyclic`

- **所属子系统**：`01_rendering_geometry`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `BondDrawerCyclic::BondDrawerCyclic(CDBond const&)` | 8 | Medium |
| `BondDrawerCyclic::BondDrawerCyclic(CDBond const&)` | 8 | Medium |
| `BondDrawerCyclic::GenerateBondPartsSelf(bool, bool) const` | 637 | Complex |
| `BondDrawerCyclic::~BondDrawerCyclic()` | 1 | Trivial/Inline |
| `BondDrawerCyclic::~BondDrawerCyclic()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `BondDrawerCyclic::GenerateBondPartsSelf(bool, bool) const`

- **符号原名**：`__ZNK16BondDrawerCyclic21GenerateBondPartsSelfEbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：637 行

```asm
00000000003c8d8c	sub	sp, sp, #0x160
00000000003c8d90	stp	d13, d12, [sp, #0xd0]
00000000003c8d94	stp	d11, d10, [sp, #0xe0]
00000000003c8d98	stp	d9, d8, [sp, #0xf0]
00000000003c8d9c	stp	x28, x27, [sp, #0x100]
00000000003c8da0	stp	x26, x25, [sp, #0x110]
00000000003c8da4	stp	x24, x23, [sp, #0x120]
00000000003c8da8	stp	x22, x21, [sp, #0x130]
00000000003c8dac	stp	x20, x19, [sp, #0x140]
00000000003c8db0	stp	x29, x30, [sp, #0x150]
00000000003c8db4	add	x29, sp, #0x150
00000000003c8db8	mov	x21, x2
00000000003c8dbc	mov	x23, x1
00000000003c8dc0	mov	x20, x0
00000000003c8dc4	mov	x19, x8
00000000003c8dc8	stp	xzr, xzr, [x8]
00000000003c8dcc	str	xzr, [x8, #0x10]
00000000003c8dd0	mov	x28, x0
00000000003c8dd4	ldr	x8, [x28, #0x8]!
00000000003c8dd8	ldr	x0, [x8, #0xf0]
00000000003c8ddc	ldr	x8, [x0]
00000000003c8de0	ldr	x9, [x8, #0x1f8]
00000000003c8de4	add	x8, sp, #0x58
00000000003c8de8	blr	x9
00000000003c8dec	str	x20, [sp, #0x10]
00000000003c8df0	ldr	d8, [sp, #0x58]
00000000003c8df4	ldr	x8, [x28]
00000000003c8df8	ldr	x0, [x8, #0xf8]
00000000003c8dfc	ldr	x8, [x0]
00000000003c8e00	ldr	x9, [x8, #0x1f8]
00000000003c8e04	add	x8, sp, #0x20
00000000003c8e08	blr	x9
00000000003c8e0c	ldr	d0, [sp, #0x20]
00000000003c8e10	ldr	x8, [x28]
00000000003c8e14	fcmp	d8, d0
00000000003c8e18	mov	w9, #0xf8
00000000003c8e1c	mov	w10, #0xf0
00000000003c8e20	csel	x9, x10, x9, mi
00000000003c8e24	ldr	x25, [x8, x9]
00000000003c8e28	ldp	x9, x8, [x8, #0xf0]
00000000003c8e2c	cmp	x8, x25
00000000003c8e30	csel	x10, x9, xzr, eq
00000000003c8e34	cmp	x9, x25
00000000003c8e38	csel	x22, x8, x10, eq
00000000003c8e3c	mov	x0, x25
00000000003c8e40	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000003c8e44	ldp	x9, x8, [x0]
00000000003c8e48	sub	x8, x8, x9
00000000003c8e4c	cmp	x8, #0x9
00000000003c8e50	str	w21, [sp, #0xc]
00000000003c8e54	str	w23, [sp, #0x1c]
00000000003c8e58	b.lo	0x3c8edc
00000000003c8e5c	mov	x0, x25
00000000003c8e60	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000003c8e64	ldr	x20, [x0]
00000000003c8e68	mov	x0, x25
00000000003c8e6c	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000003c8e70	ldr	x8, [x0, #0x8]
00000000003c8e74	cmp	x20, x8
00000000003c8e78	b.eq	0x3c8edc
00000000003c8e7c	ldr	x8, [x20], #0x8
00000000003c8e80	ldr	x9, [x28]
00000000003c8e84	cmp	x8, x9
00000000003c8e88	b.eq	0x3c8e68
00000000003c8e8c	ldp	x9, x8, [x8, #0xf0]
00000000003c8e90	cmp	x8, x25
00000000003c8e94	csel	x10, x9, xzr, eq
00000000003c8e98	cmp	x9, x25
00000000003c8e9c	csel	x0, x8, x10, eq
00000000003c8ea0	ldr	x8, [x0]
00000000003c8ea4	ldr	x9, [x8, #0x1f8]
00000000003c8ea8	add	x8, sp, #0x58
00000000003c8eac	blr	x9
00000000003c8eb0	ldr	d8, [sp, #0x58]
00000000003c8eb4	ldr	x8, [x25]
00000000003c8eb8	ldr	x9, [x8, #0x1f8]
00000000003c8ebc	add	x8, sp, #0x20
00000000003c8ec0	mov	x0, x25
00000000003c8ec4	blr	x9
00000000003c8ec8	ldr	d0, [sp, #0x20]
00000000003c8ecc	fcmp	d8, d0
00000000003c8ed0	b.pl	0x3c8edc
00000000003c8ed4	mov	x24, x25
00000000003c8ed8	b	0x3c8ee4
00000000003c8edc	mov	x24, x22
00000000003c8ee0	mov	x22, x25
00000000003c8ee4	ldr	x8, [x22]
00000000003c8ee8	ldr	x9, [x8, #0x1f8]
00000000003c8eec	sub	x8, x29, #0xa0
00000000003c8ef0	mov	x0, x22
00000000003c8ef4	blr	x9
00000000003c8ef8	ldr	x8, [x24]
00000000003c8efc	ldr	x9, [x8, #0x1f8]
00000000003c8f00	add	x8, sp, #0x90
00000000003c8f04	mov	x0, x24
00000000003c8f08	blr	x9
00000000003c8f0c	ldp	d9, d10, [sp, #0x90]
00000000003c8f10	ldp	d12, d11, [x29, #-0xa0]
00000000003c8f14	ldr	x0, [x28]
00000000003c8f18	ldr	x8, [x0]
00000000003c8f1c	ldr	x8, [x8, #0x50]
00000000003c8f20	mov	w1, #0x805
00000000003c8f24	blr	x8
00000000003c8f28	bl	__ZNK9CDVariant8AsDoubleEv
00000000003c8f2c	fmov	d8, d0
00000000003c8f30	ldr	x0, [x28]
00000000003c8f34	bl	__ZNK8CDObject18GetInternToleranceEv
00000000003c8f38	fsub	d1, d9, d12
00000000003c8f3c	fsub	d2, d10, d11
00000000003c8f40	fmul	d2, d2, d2
00000000003c8f44	fmadd	d1, d1, d1, d2
00000000003c8f48	fsqrt	d1, d1
00000000003c8f4c	fsub	d0, d1, d0
00000000003c8f50	fcmp	d0, d8
00000000003c8f54	b.le	0x3c8f64
00000000003c8f58	mov	x0, x22
00000000003c8f5c	bl	__ZNK8CDObject11GetFragmentEv
00000000003c8f60	cbnz	x0, 0x3c8fc4
00000000003c8f64	ldr	x8, [x28]
00000000003c8f68	ldr	x0, [x8, #0xf0]
00000000003c8f6c	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000003c8f70	mov	w21, #0x0
00000000003c8f74	ldr	x23, [x0]
00000000003c8f78	ldr	x8, [x28]
00000000003c8f7c	ldr	x0, [x8, #0xf0]
00000000003c8f80	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000003c8f84	ldr	x8, [x0, #0x8]
00000000003c8f88	cmp	x23, x8
00000000003c8f8c	b.eq	0x3c8fbc
00000000003c8f90	ldr	x8, [x23], #0x8
00000000003c8f94	ldr	x9, [x28]
00000000003c8f98	ldp	x10, x8, [x8, #0xf0]
00000000003c8f9c	ldp	x0, x9, [x9, #0xf0]
00000000003c8fa0	cmp	x8, x0
00000000003c8fa4	csel	x11, x10, xzr, eq
00000000003c8fa8	cmp	x10, x0
00000000003c8fac	csel	x8, x8, x11, eq
00000000003c8fb0	cmp	x8, x9
00000000003c8fb4	cinc	w21, w21, eq
00000000003c8fb8	b	0x3c8f80
00000000003c8fbc	cmp	w21, #0x1
00000000003c8fc0	b.ls	0x3c90e0
00000000003c8fc4	ldr	x0, [x28]
00000000003c8fc8	bl	__ZNK8CDObject17GetPropClipMarginEv
00000000003c8fcc	fmov	d9, d0
00000000003c8fd0	add	x8, sp, #0x78
00000000003c8fd4	stp	xzr, xzr, [sp, #0x80]
00000000003c8fd8	add	x8, x8, #0x8
00000000003c8fdc	str	x8, [sp, #0x78]
00000000003c8fe0	mov	x0, x22
00000000003c8fe4	bl	__ZNK8CDObject11GetFragmentEv
00000000003c8fe8	add	x1, x0, #0xf0
00000000003c8fec	add	x0, sp, #0x78
00000000003c8ff0	bl	__ZN11CDObjectSetI6CDAtomE5UnionERKS_I8CDObjectE
00000000003c8ff4	add	x8, sp, #0x58
00000000003c8ff8	add	x0, sp, #0x78
00000000003c8ffc	mov	w1, #0x0
00000000003c9000	bl	__ZNK11CDObjectSetI6CDAtomE7GetRectEb
00000000003c9004	ldr	x0, [x28]
00000000003c9008	ldr	x8, [x0]
00000000003c900c	ldr	x8, [x8, #0x50]
00000000003c9010	mov	w1, #0x809
00000000003c9014	blr	x8
00000000003c9018	bl	__ZNK9CDVariant8AsDoubleEv
00000000003c901c	mov	x0, x22
00000000003c9020	bl	__ZNK6CDAtom9IsResidueEv
00000000003c9024	fmov	d10, d8
00000000003c9028	cbz	w0, 0x3c9044
00000000003c902c	mov	x0, x24
00000000003c9030	bl	__ZNK6CDAtom9IsResidueEv
00000000003c9034	fmov	d0, #0.50000000
00000000003c9038	fmul	d0, d8, d0
00000000003c903c	cmp	w0, #0x0
00000000003c9040	fcsel	d10, d0, d8, ne
00000000003c9044	ldr	d11, [sp, #0x68]
00000000003c9048	stp	xzr, xzr, [sp, #0x40]
00000000003c904c	str	xzr, [sp, #0x50]
00000000003c9050	add	x0, sp, #0x40
00000000003c9054	mov	w1, #0x6
00000000003c9058	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE6resizeEm
00000000003c905c	ldr	x8, [sp, #0x40]
00000000003c9060	ldur	q0, [x29, #-0xa0]
00000000003c9064	stur	q0, [x8, #0x18]
00000000003c9068	ldur	d0, [x29, #-0x90]
00000000003c906c	str	d0, [x8, #0x28]
00000000003c9070	ldr	x8, [x22]
00000000003c9074	ldr	x9, [x8, #0x1d0]
00000000003c9078	add	x8, sp, #0x20
00000000003c907c	mov	x0, x22
00000000003c9080	blr	x9
00000000003c9084	ldr	d0, [sp, #0x28]
00000000003c9088	ldr	x8, [sp, #0x40]
00000000003c908c	str	d0, [x8, #0x18]
00000000003c9090	mov	x0, x22
00000000003c9094	bl	__ZNK6CDAtom9IsLabeledEv
00000000003c9098	cbz	w0, 0x3c90ac
00000000003c909c	ldr	x8, [sp, #0x40]
00000000003c90a0	ldr	d0, [x8, #0x18]
00000000003c90a4	fsub	d0, d0, d9
00000000003c90a8	str	d0, [x8, #0x18]
00000000003c90ac	mov	x0, x22
00000000003c90b0	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000003c90b4	cbz	x0, 0x3c92c4
00000000003c90b8	mov	x0, x22
00000000003c90bc	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000003c90c0	add	x0, x0, #0x10
00000000003c90c4	add	x8, sp, #0x20
00000000003c90c8	mov	w1, #0x0
00000000003c90cc	bl	0x574b28 ; symbol stub for: __ZNK11CDObjectSetI8CDObjectE7GetRectEb
00000000003c90d0	ldr	d0, [sp, #0x28]
00000000003c90d4	ldr	x2, [sp, #0x40]
00000000003c90d8	str	d0, [x2, #0x18]
00000000003c90dc	b	0x3c92c8
00000000003c90e0	ldr	x8, [x28]
00000000003c90e4	ldr	x0, [x8, #0xf0]
00000000003c90e8	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000003c90ec	ldr	x21, [x0]
00000000003c90f0	ldr	x8, [x28]
00000000003c90f4	ldr	x0, [x8, #0xf0]
00000000003c90f8	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000003c90fc	ldr	x8, [x0, #0x8]
00000000003c9100	cmp	x21, x8
00000000003c9104	b.eq	0x3c948c
00000000003c9108	ldr	x23, [x21]
00000000003c910c	ldr	x27, [x28]
00000000003c9110	ldp	x8, x9, [x23, #0xf0]
00000000003c9114	ldp	x10, x11, [x27, #0xf0]
00000000003c9118	cmp	x9, x10
00000000003c911c	csel	x12, x8, xzr, eq
00000000003c9120	cmp	x8, x10
00000000003c9124	csel	x8, x9, x12, eq
00000000003c9128	cmp	x8, x11
00000000003c912c	b.eq	0x3c92bc
00000000003c9130	add	x25, x27, #0x1f0
00000000003c9134	ldrb	w8, [x27, #0x208]
00000000003c9138	cbnz	w8, 0x3c9148
00000000003c913c	mov	x0, x25
00000000003c9140	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000003c9144	ldr	x23, [x21]
00000000003c9148	add	x26, x23, #0x1f0
00000000003c914c	ldrb	w8, [x23, #0x208]
00000000003c9150	cbnz	w8, 0x3c915c
00000000003c9154	mov	x0, x26
00000000003c9158	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000003c915c	ldr	d0, [x25]
00000000003c9160	ldr	d1, [x26]
00000000003c9164	fcmp	d0, d1
00000000003c9168	b.ne	0x3c9190
00000000003c916c	ldr	d0, [x27, #0x1f8]
00000000003c9170	ldr	d1, [x23, #0x1f8]
; ... (truncated 387 instructions)
```

### `BondDrawerCyclic::BondDrawerCyclic(CDBond const&)`

- **符号原名**：`__ZN16BondDrawerCyclicC2ERK6CDBond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
00000000003c8d4c	stp	x29, x30, [sp, #-0x10]!
00000000003c8d50	mov	x29, sp
00000000003c8d54	bl	__ZN19BondDrawerStaggeredC2ERK6CDBond
00000000003c8d58	adrp	x8, 732 ; 0x6a4000
00000000003c8d5c	add	x8, x8, #0x310
00000000003c8d60	str	x8, [x0]
00000000003c8d64	ldp	x29, x30, [sp], #0x10
00000000003c8d68	ret
```

### `BondDrawerCyclic::BondDrawerCyclic(CDBond const&)`

- **符号原名**：`__ZN16BondDrawerCyclicC1ERK6CDBond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
00000000003c8d6c	stp	x29, x30, [sp, #-0x10]!
00000000003c8d70	mov	x29, sp
00000000003c8d74	bl	__ZN19BondDrawerStaggeredC2ERK6CDBond
00000000003c8d78	adrp	x8, 732 ; 0x6a4000
00000000003c8d7c	add	x8, x8, #0x310
00000000003c8d80	str	x8, [x0]
00000000003c8d84	ldp	x29, x30, [sp], #0x10
00000000003c8d88	ret
```

