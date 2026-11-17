# 类反汇编规范：`BondDrawer`

- **所属子系统**：`01_rendering_geometry`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：22

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `BondDrawer::BondDrawer(CDBond const&)` | 4 | Trivial/Inline |
| `BondDrawer::AddOutlineToPath(CwPortBase&) const` | 33 | Complex |
| `BondDrawer::GetBoundsOfBondParts() const` | 118 | Complex |
| `BondDrawer::GenerateBondParts() const` | 23 | Medium |
| `BondDrawer::CalculateBondAngle(CDAtom const&) const` | 82 | Complex |
| `BondDrawer::GetOutlineBounds() const` | 27 | Medium |
| `BondDrawer::GenerateOutlineSelf() const` | 150 | Complex |
| `BondDrawer::GenerateOutlineEndCap(CDAtom const&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, double) const` | 179 | Complex |
| `BondDrawer::GetDrawOutlineEndCaps() const` | 2 | Trivial/Inline |
| `BondDrawer::GenerateMiteredStartEndcap(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, double, double) const` | 104 | Complex |
| `BondDrawer::CalculateDelta(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, double)` | 7 | Medium |
| `BondDrawer::GenerateMiteredEndEndcap(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, double, double) const` | 104 | Complex |
| `BondDrawer::GenerateQuadrilateralPart(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, double, double) const` | 89 | Complex |
| `BondDrawer::GenerateDashedLine(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, double, double) const` | 235 | Complex |
| `BondDrawer::GenerateSolidBond(bool, bool) const` | 98 | Complex |
| `BondDrawer::CalculateExtendedLineEnd(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, double)` | 23 | Medium |
| `BondDrawer::GetDashedBondSpacing() const` | 9 | Medium |
| `BondDrawer::GetDottedBondSpacing() const` | 8 | Medium |
| `BondDrawer::CalculateBondAngleVector(CDAtom const&) const` | 33 | Complex |
| `BondDrawer::AddBondPart(std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&, std::__1::vector<BondPart, std::__1::allocator<BondPart>>&) const` | 134 | Complex |
| `BondDrawer::~BondDrawer()` | 1 | Trivial/Inline |
| `BondDrawer::~BondDrawer()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `BondDrawer::GenerateDashedLine(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, double, double) const`

- **符号原名**：`__ZNK10BondDrawer18GenerateDashedLineERKN2cs15PointTemplate3DIdEES4_dd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：235 行

```asm
00000000000a0da8	sub	sp, sp, #0x140
00000000000a0dac	stp	d11, d10, [sp, #0xc0]
00000000000a0db0	stp	d9, d8, [sp, #0xd0]
00000000000a0db4	stp	x28, x27, [sp, #0xe0]
00000000000a0db8	stp	x26, x25, [sp, #0xf0]
00000000000a0dbc	stp	x24, x23, [sp, #0x100]
00000000000a0dc0	stp	x22, x21, [sp, #0x110]
00000000000a0dc4	stp	x20, x19, [sp, #0x120]
00000000000a0dc8	stp	x29, x30, [sp, #0x130]
00000000000a0dcc	add	x29, sp, #0x130
00000000000a0dd0	fmov	d8, d0
00000000000a0dd4	mov	x22, x0
00000000000a0dd8	mov	x19, x8
00000000000a0ddc	stp	xzr, xzr, [x8]
00000000000a0de0	str	xzr, [x8, #0x10]
00000000000a0de4	ldp	d0, d2, [x1]
00000000000a0de8	stp	x2, x1, [sp, #0x8]
00000000000a0dec	ldp	d4, d3, [x2]
00000000000a0df0	fcmp	d0, d4
00000000000a0df4	b.ne	0xa0e00
00000000000a0df8	fabd	d5, d2, d3
00000000000a0dfc	b	0xa0e24
00000000000a0e00	fcmp	d2, d3
00000000000a0e04	b.ne	0xa0e10
00000000000a0e08	fabd	d5, d0, d4
00000000000a0e0c	b	0xa0e24
00000000000a0e10	fsub	d5, d4, d0
00000000000a0e14	fsub	d6, d3, d2
00000000000a0e18	fmul	d6, d6, d6
00000000000a0e1c	fmadd	d5, d5, d5, d6
00000000000a0e20	fsqrt	d5, d5
00000000000a0e24	fcmp	d5, #0.0
00000000000a0e28	b.le	0xa0e5c
00000000000a0e2c	fadd	d6, d5, d1
00000000000a0e30	fadd	d1, d1, d1
00000000000a0e34	fdiv	d1, d6, d1
00000000000a0e38	fmov	d6, #0.50000000
00000000000a0e3c	fadd	d1, d1, d6
00000000000a0e40	fcvtzs	w28, d1
00000000000a0e44	lsl	w8, w28, #1
00000000000a0e48	sub	w8, w8, #0x1
00000000000a0e4c	scvtf	d1, w8
00000000000a0e50	fdiv	d1, d5, d1
00000000000a0e54	fdiv	d1, d1, d5
00000000000a0e58	b	0xa0e64
00000000000a0e5c	fmov	d1, #1.00000000
00000000000a0e60	mov	w28, #0x1
00000000000a0e64	stp	d0, d2, [x29, #-0x90]
00000000000a0e68	ldr	x8, [sp, #0x10]
00000000000a0e6c	ldr	d5, [x8, #0x10]
00000000000a0e70	stur	d5, [x29, #-0x80]
00000000000a0e74	fsub	d4, d4, d0
00000000000a0e78	fsub	d6, d3, d2
00000000000a0e7c	ldr	x8, [sp, #0x8]
00000000000a0e80	ldr	d3, [x8, #0x10]
00000000000a0e84	fsub	d7, d3, d5
00000000000a0e88	fmul	d3, d4, d1
00000000000a0e8c	fmul	d4, d6, d1
00000000000a0e90	fmul	d1, d1, d7
00000000000a0e94	fadd	d0, d0, d3
00000000000a0e98	fadd	d2, d2, d4
00000000000a0e9c	fadd	d5, d5, d1
00000000000a0ea0	stp	d0, d2, [sp, #0x80]
00000000000a0ea4	str	d5, [sp, #0x90]
00000000000a0ea8	cmp	w28, #0x1
00000000000a0eac	b.lt	0xa10b0
00000000000a0eb0	mov	w20, #0x0
00000000000a0eb4	add	x8, sp, #0x20
00000000000a0eb8	add	x24, x8, #0x40
00000000000a0ebc	add	x8, x8, #0x30
00000000000a0ec0	str	x8, [sp, #0x18]
00000000000a0ec4	fadd	d9, d3, d3
00000000000a0ec8	fadd	d10, d4, d4
00000000000a0ecc	fadd	d11, d1, d1
00000000000a0ed0	mov	x21, #-0x5555555555555556
00000000000a0ed4	movk	x21, #0xaaab
00000000000a0ed8	cbz	w20, 0xa0efc
00000000000a0edc	add	x8, sp, #0x20
00000000000a0ee0	sub	x1, x29, #0x90
00000000000a0ee4	add	x2, sp, #0x80
00000000000a0ee8	mov	x0, x22
00000000000a0eec	fmov	d0, d8
00000000000a0ef0	fmov	d1, d8
00000000000a0ef4	bl	__ZNK10BondDrawer26GenerateMiteredStartEndcapERKN2cs15PointTemplate3DIdEES4_dd
00000000000a0ef8	b	0xa0f18
00000000000a0efc	add	x8, sp, #0x20
00000000000a0f00	sub	x1, x29, #0x90
00000000000a0f04	mov	x0, x22
00000000000a0f08	ldr	x2, [sp, #0x8]
00000000000a0f0c	fmov	d0, d8
00000000000a0f10	fmov	d1, d8
00000000000a0f14	bl	__ZNK10BondDrawer26GenerateMiteredStartEndcapERKN2cs15PointTemplate3DIdEES4_dd
00000000000a0f18	ldp	x23, x26, [sp, #0x20]
00000000000a0f1c	add	w8, w28, w20
00000000000a0f20	cmp	w8, #0x1
00000000000a0f24	b.ne	0xa0f48
00000000000a0f28	add	x8, sp, #0x20
00000000000a0f2c	add	x2, sp, #0x80
00000000000a0f30	mov	x0, x22
00000000000a0f34	ldr	x1, [sp, #0x10]
00000000000a0f38	fmov	d0, d8
00000000000a0f3c	fmov	d1, d8
00000000000a0f40	bl	__ZNK10BondDrawer24GenerateMiteredEndEndcapERKN2cs15PointTemplate3DIdEES4_dd
00000000000a0f44	b	0xa0f64
00000000000a0f48	add	x8, sp, #0x20
00000000000a0f4c	sub	x1, x29, #0x90
00000000000a0f50	add	x2, sp, #0x80
00000000000a0f54	mov	x0, x22
00000000000a0f58	fmov	d0, d8
00000000000a0f5c	fmov	d1, d8
00000000000a0f60	bl	__ZNK10BondDrawer24GenerateMiteredEndEndcapERKN2cs15PointTemplate3DIdEES4_dd
00000000000a0f64	ldp	x25, x27, [sp, #0x20]
00000000000a0f68	stp	xzr, xzr, [x24]
00000000000a0f6c	str	xzr, [x24, #0x10]
00000000000a0f70	strb	wzr, [sp, #0x58]
00000000000a0f74	ldur	q0, [x29, #-0x90]
00000000000a0f78	str	q0, [sp, #0x20]
00000000000a0f7c	ldur	d0, [x29, #-0x80]
00000000000a0f80	str	d0, [sp, #0x30]
00000000000a0f84	ldr	q0, [sp, #0x80]
00000000000a0f88	stur	q0, [sp, #0x38]
00000000000a0f8c	ldr	d0, [sp, #0x90]
00000000000a0f90	sub	x8, x26, x23
00000000000a0f94	asr	x8, x8, #3
00000000000a0f98	mul	x4, x8, x21
00000000000a0f9c	stp	d0, d8, [sp, #0x48]
00000000000a0fa0	mov	x0, x24
00000000000a0fa4	mov	x1, #0x0
00000000000a0fa8	mov	x2, x23
00000000000a0fac	mov	x3, x26
00000000000a0fb0	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE18__insert_with_sizeB8ue170006INS_11__wrap_iterIPS3_EESA_EESA_NS8_IPKS3_EET_T0_l
00000000000a0fb4	ldr	x1, [sp, #0x68]
00000000000a0fb8	sub	x8, x27, x25
00000000000a0fbc	asr	x8, x8, #3
00000000000a0fc0	mul	x4, x8, x21
00000000000a0fc4	mov	x0, x24
00000000000a0fc8	mov	x2, x25
00000000000a0fcc	mov	x3, x27
00000000000a0fd0	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE18__insert_with_sizeB8ue170006INS_11__wrap_iterIPS3_EESA_EESA_NS8_IPKS3_EET_T0_l
00000000000a0fd4	ldp	x26, x8, [x19, #0x8]
00000000000a0fd8	cmp	x26, x8
00000000000a0fdc	b.eq	0xa1038
00000000000a0fe0	ldr	q0, [sp, #0x20]
00000000000a0fe4	str	q0, [x26]
00000000000a0fe8	ldr	q0, [sp, #0x30]
00000000000a0fec	str	q0, [x26, #0x10]
00000000000a0ff0	ldr	q0, [sp, #0x40]
00000000000a0ff4	str	q0, [x26, #0x20]
00000000000a0ff8	ldr	x9, [sp, #0x18]
00000000000a0ffc	ldr	x8, [x9]
00000000000a1000	ldrb	w9, [x9, #0x8]
00000000000a1004	strb	w9, [x26, #0x38]
00000000000a1008	str	x8, [x26, #0x30]
00000000000a100c	mov	x0, x26
00000000000a1010	str	xzr, [x0, #0x40]!
00000000000a1014	stp	xzr, xzr, [x26, #0x48]
00000000000a1018	ldp	x1, x2, [sp, #0x60]
00000000000a101c	sub	x8, x2, x1
00000000000a1020	asr	x8, x8, #3
00000000000a1024	mul	x3, x8, x21
00000000000a1028	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE16__init_with_sizeB8ue170006IPS3_S8_EEvT_T0_m
00000000000a102c	add	x8, x26, #0x58
00000000000a1030	str	x8, [x19, #0x8]
00000000000a1034	b	0xa1044
00000000000a1038	add	x1, sp, #0x20
00000000000a103c	mov	x0, x19
00000000000a1040	bl	__ZNSt3__16vectorI8BondPartNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
00000000000a1044	ldp	d0, d1, [x29, #-0x90]
00000000000a1048	fadd	d0, d9, d0
00000000000a104c	fadd	d1, d10, d1
00000000000a1050	stp	d0, d1, [x29, #-0x90]
00000000000a1054	ldur	d0, [x29, #-0x80]
00000000000a1058	fadd	d0, d11, d0
00000000000a105c	stur	d0, [x29, #-0x80]
00000000000a1060	ldp	d0, d1, [sp, #0x80]
00000000000a1064	fadd	d0, d9, d0
00000000000a1068	fadd	d1, d10, d1
00000000000a106c	stp	d0, d1, [sp, #0x80]
00000000000a1070	ldr	d0, [sp, #0x90]
00000000000a1074	fadd	d0, d11, d0
00000000000a1078	str	d0, [sp, #0x90]
00000000000a107c	ldr	x0, [sp, #0x60]
00000000000a1080	cbz	x0, 0xa108c
00000000000a1084	str	x0, [sp, #0x68]
00000000000a1088	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a108c	cbz	x25, 0xa1098
00000000000a1090	mov	x0, x25
00000000000a1094	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a1098	cbz	x23, 0xa10a4
00000000000a109c	mov	x0, x23
00000000000a10a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a10a4	sub	w20, w20, #0x1
00000000000a10a8	cmn	w28, w20
00000000000a10ac	b.ne	0xa0ed8
00000000000a10b0	ldp	x29, x30, [sp, #0x130]
00000000000a10b4	ldp	x20, x19, [sp, #0x120]
00000000000a10b8	ldp	x22, x21, [sp, #0x110]
00000000000a10bc	ldp	x24, x23, [sp, #0x100]
00000000000a10c0	ldp	x26, x25, [sp, #0xf0]
00000000000a10c4	ldp	x28, x27, [sp, #0xe0]
00000000000a10c8	ldp	d9, d8, [sp, #0xd0]
00000000000a10cc	ldp	d11, d10, [sp, #0xc0]
00000000000a10d0	add	sp, sp, #0x140
00000000000a10d4	ret
00000000000a10d8	b	0xa1108
00000000000a10dc	b	0xa10fc
00000000000a10e0	b	0xa10e4
00000000000a10e4	mov	x20, x0
00000000000a10e8	cbnz	x23, 0xa111c
00000000000a10ec	b	0xa1124
00000000000a10f0	mov	x20, x0
00000000000a10f4	str	x26, [x19, #0x8]
00000000000a10f8	b	0xa110c
00000000000a10fc	mov	x20, x0
00000000000a1100	b	0xa1124
00000000000a1104	b	0xa1108
00000000000a1108	mov	x20, x0
00000000000a110c	ldr	x0, [sp, #0x60]
00000000000a1110	cbnz	x0, 0xa1138
00000000000a1114	cbnz	x25, 0xa1144
00000000000a1118	cbz	x23, 0xa1124
00000000000a111c	mov	x0, x23
00000000000a1120	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a1124	str	x19, [sp, #0x20]
00000000000a1128	add	x0, sp, #0x20
00000000000a112c	bl	__ZNSt3__16vectorI8BondPartNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000a1130	mov	x0, x20
00000000000a1134	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
00000000000a1138	str	x0, [sp, #0x68]
00000000000a113c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a1140	cbz	x25, 0xa1118
00000000000a1144	mov	x0, x25
00000000000a1148	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a114c	cbnz	x23, 0xa111c
00000000000a1150	b	0xa1124
```

### `BondDrawer::GenerateOutlineEndCap(CDAtom const&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, double) const`

- **符号原名**：`__ZNK10BondDrawer21GenerateOutlineEndCapERK6CDAtomRKN2cs15PointTemplate3DIdEES7_d`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：179 行

```asm
00000000000a0614	sub	sp, sp, #0x190
00000000000a0618	stp	d13, d12, [sp, #0x130]
00000000000a061c	stp	d11, d10, [sp, #0x140]
00000000000a0620	stp	d9, d8, [sp, #0x150]
00000000000a0624	stp	x22, x21, [sp, #0x160]
00000000000a0628	stp	x20, x19, [sp, #0x170]
00000000000a062c	stp	x29, x30, [sp, #0x180]
00000000000a0630	add	x29, sp, #0x180
00000000000a0634	fmov	d8, d0
00000000000a0638	mov	x20, x3
00000000000a063c	mov	x21, x2
00000000000a0640	mov	x0, x1
00000000000a0644	mov	x19, x8
00000000000a0648	ldr	x8, [x1]
00000000000a064c	ldr	x8, [x8, #0x440]
00000000000a0650	blr	x8
00000000000a0654	cbz	w0, 0xa076c
00000000000a0658	stp	xzr, xzr, [x19]
00000000000a065c	str	xzr, [x19, #0x10]
00000000000a0660	ldp	d2, d4, [x20]
00000000000a0664	ldp	d1, d0, [x21]
00000000000a0668	fsub	d3, d2, d1
00000000000a066c	fsub	d4, d4, d0
00000000000a0670	ldr	d5, [x20, #0x10]
00000000000a0674	ldr	d2, [x21, #0x10]
00000000000a0678	fsub	d5, d5, d2
00000000000a067c	fmul	d6, d4, d4
00000000000a0680	fmadd	d6, d3, d3, d6
00000000000a0684	fmadd	d5, d5, d5, d6
00000000000a0688	fsqrt	d5, d5
00000000000a068c	adrp	x8, 1256 ; 0x588000
00000000000a0690	ldr	d6, [x8, #0x3a0]
00000000000a0694	fcmp	d5, d6
00000000000a0698	b.le	0xa06a4
00000000000a069c	fdiv	d3, d3, d5
00000000000a06a0	fdiv	d4, d4, d5
00000000000a06a4	fmul	d9, d4, d8
00000000000a06a8	fneg	d3, d3
00000000000a06ac	fmul	d3, d3, d8
00000000000a06b0	stp	d1, d0, [x29, #-0xb0]
00000000000a06b4	stp	d2, d1, [x29, #-0xa0]
00000000000a06b8	stp	d0, d2, [x29, #-0x90]
00000000000a06bc	stp	d1, d0, [x29, #-0x80]
00000000000a06c0	fadd	d1, d1, d9
00000000000a06c4	str	q3, [sp]
00000000000a06c8	fadd	d0, d0, d3
00000000000a06cc	movi	d3, #0000000000000000
00000000000a06d0	fadd	d3, d2, d3
00000000000a06d4	stp	d2, d1, [x29, #-0x70]
00000000000a06d8	stp	d0, d3, [x29, #-0x60]
00000000000a06dc	sub	x1, x29, #0xb0
00000000000a06e0	mov	x0, x19
00000000000a06e4	bl	__ZN12BezierSpline3AddERKNS_11BezierCurveE
00000000000a06e8	ldp	d0, d1, [x29, #-0x68]
00000000000a06ec	stp	d0, d1, [sp, #0x70]
00000000000a06f0	ldur	d2, [x29, #-0x58]
00000000000a06f4	stp	d2, d0, [sp, #0x80]
00000000000a06f8	stp	d1, d2, [sp, #0x90]
00000000000a06fc	stp	d0, d1, [sp, #0xa0]
00000000000a0700	ldr	d0, [x20]
00000000000a0704	fadd	d0, d9, d0
00000000000a0708	stp	d2, d0, [sp, #0xb0]
00000000000a070c	ldur	q0, [x20, #0x8]
00000000000a0710	movi.2d	v1, #0000000000000000
00000000000a0714	ldr	q2, [sp]
00000000000a0718	mov.d	v1[0], v2[0]
00000000000a071c	fadd.2d	v0, v1, v0
00000000000a0720	str	q0, [sp, #0xc0]
00000000000a0724	add	x1, sp, #0x70
00000000000a0728	mov	x0, x19
00000000000a072c	bl	__ZN12BezierSpline3AddERKNS_11BezierCurveE
00000000000a0730	ldp	d0, d1, [sp, #0xb8]
00000000000a0734	stp	d0, d1, [sp, #0x10]
00000000000a0738	ldr	d2, [sp, #0xc8]
00000000000a073c	stp	d2, d0, [sp, #0x20]
00000000000a0740	stp	d1, d2, [sp, #0x30]
00000000000a0744	stp	d0, d1, [sp, #0x40]
00000000000a0748	str	d2, [sp, #0x50]
00000000000a074c	ldr	q0, [x20]
00000000000a0750	stur	q0, [sp, #0x58]
00000000000a0754	ldr	d0, [x20, #0x10]
00000000000a0758	str	d0, [sp, #0x68]
00000000000a075c	add	x1, sp, #0x10
00000000000a0760	mov	x0, x19
00000000000a0764	bl	__ZN12BezierSpline3AddERKNS_11BezierCurveE
00000000000a0768	b	0xa0894
00000000000a076c	stp	xzr, xzr, [x19]
00000000000a0770	str	xzr, [x19, #0x10]
00000000000a0774	ldp	d3, d4, [x20]
00000000000a0778	ldp	d1, d0, [x21]
00000000000a077c	fsub	d5, d3, d1
00000000000a0780	fsub	d6, d4, d0
00000000000a0784	ldr	d7, [x20, #0x10]
00000000000a0788	ldr	d2, [x21, #0x10]
00000000000a078c	fsub	d7, d7, d2
00000000000a0790	fmul	d16, d6, d6
00000000000a0794	fmadd	d16, d5, d5, d16
00000000000a0798	fmadd	d7, d7, d7, d16
00000000000a079c	fsqrt	d7, d7
00000000000a07a0	adrp	x8, 1256 ; 0x588000
00000000000a07a4	ldr	d16, [x8, #0x3a0]
00000000000a07a8	fcmp	d7, d16
00000000000a07ac	b.le	0xa07b8
00000000000a07b0	fdiv	d5, d5, d7
00000000000a07b4	fdiv	d6, d6, d7
00000000000a07b8	fmul	d6, d6, d8
00000000000a07bc	fneg	d5, d5
00000000000a07c0	fmul	d5, d5, d8
00000000000a07c4	fadd	d3, d3, d1
00000000000a07c8	fmov	d7, #0.50000000
00000000000a07cc	fmul	d3, d3, d7
00000000000a07d0	fadd	d4, d4, d0
00000000000a07d4	fmul	d4, d4, d7
00000000000a07d8	fadd	d9, d3, d6
00000000000a07dc	fadd	d10, d4, d5
00000000000a07e0	adrp	x8, 1258 ; 0x58a000
00000000000a07e4	ldr	d7, [x8, #0x398]
00000000000a07e8	fmul	d8, d6, d7
00000000000a07ec	fmul	d5, d5, d7
00000000000a07f0	fsub	d3, d1, d3
00000000000a07f4	fsub	d4, d0, d4
00000000000a07f8	fmul	d11, d3, d7
00000000000a07fc	fmul	d12, d4, d7
00000000000a0800	stp	d1, d0, [x29, #-0xb0]
00000000000a0804	fadd	d1, d1, d8
00000000000a0808	str	q5, [sp]
00000000000a080c	fadd	d0, d0, d5
00000000000a0810	movi	d3, #0000000000000000
00000000000a0814	fadd	d3, d2, d3
00000000000a0818	stp	d2, d1, [x29, #-0xa0]
00000000000a081c	stp	d0, d3, [x29, #-0x90]
00000000000a0820	fadd	d0, d11, d9
00000000000a0824	fadd	d1, d12, d10
00000000000a0828	stp	d0, d1, [x29, #-0x80]
00000000000a082c	stur	xzr, [x29, #-0x70]
00000000000a0830	stp	d9, d10, [x29, #-0x68]
00000000000a0834	stur	xzr, [x29, #-0x58]
00000000000a0838	sub	x1, x29, #0xb0
00000000000a083c	mov	x0, x19
00000000000a0840	bl	__ZN12BezierSpline3AddERKNS_11BezierCurveE
00000000000a0844	stp	d9, d10, [sp, #0x70]
00000000000a0848	str	xzr, [sp, #0x80]
00000000000a084c	fsub	d0, d9, d11
00000000000a0850	fsub	d1, d10, d12
00000000000a0854	stp	d0, d1, [sp, #0x88]
00000000000a0858	str	xzr, [sp, #0x98]
00000000000a085c	ldr	d0, [x20]
00000000000a0860	fadd	d1, d8, d0
00000000000a0864	str	d1, [sp, #0xa0]
00000000000a0868	ldur	q1, [x20, #0x8]
00000000000a086c	movi.2d	v2, #0000000000000000
00000000000a0870	ldr	q3, [sp]
00000000000a0874	mov.d	v2[0], v3[0]
00000000000a0878	fadd.2d	v2, v2, v1
00000000000a087c	stur	q2, [sp, #0xa8]
00000000000a0880	str	d0, [sp, #0xb8]
00000000000a0884	str	q1, [sp, #0xc0]
00000000000a0888	add	x1, sp, #0x70
00000000000a088c	mov	x0, x19
00000000000a0890	bl	__ZN12BezierSpline3AddERKNS_11BezierCurveE
00000000000a0894	ldp	x29, x30, [sp, #0x180]
00000000000a0898	ldp	x20, x19, [sp, #0x170]
00000000000a089c	ldp	x22, x21, [sp, #0x160]
00000000000a08a0	ldp	d9, d8, [sp, #0x150]
00000000000a08a4	ldp	d11, d10, [sp, #0x140]
00000000000a08a8	ldp	d13, d12, [sp, #0x130]
00000000000a08ac	add	sp, sp, #0x190
00000000000a08b0	ret
00000000000a08b4	b	0xa08c4
00000000000a08b8	b	0xa08c4
00000000000a08bc	b	0xa08c4
00000000000a08c0	b	0xa08c4
00000000000a08c4	mov	x20, x0
00000000000a08c8	ldr	x0, [x19]
00000000000a08cc	cbz	x0, 0xa08d8
00000000000a08d0	str	x0, [x19, #0x8]
00000000000a08d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a08d8	mov	x0, x20
00000000000a08dc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `BondDrawer::GenerateOutlineSelf() const`

- **符号原名**：`__ZNK10BondDrawer19GenerateOutlineSelfEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：150 行

```asm
00000000000a03bc	sub	sp, sp, #0x1e0
00000000000a03c0	stp	d15, d14, [sp, #0x160]
00000000000a03c4	stp	d13, d12, [sp, #0x170]
00000000000a03c8	stp	d11, d10, [sp, #0x180]
00000000000a03cc	stp	d9, d8, [sp, #0x190]
00000000000a03d0	stp	x28, x27, [sp, #0x1a0]
00000000000a03d4	stp	x22, x21, [sp, #0x1b0]
00000000000a03d8	stp	x20, x19, [sp, #0x1c0]
00000000000a03dc	stp	x29, x30, [sp, #0x1d0]
00000000000a03e0	add	x29, sp, #0x1d0
00000000000a03e4	mov	x20, x0
00000000000a03e8	mov	x19, x8
00000000000a03ec	ldr	x22, [x0, #0x8]
00000000000a03f0	ldrb	w8, [x22, #0x208]
00000000000a03f4	mov	x21, x22
00000000000a03f8	cbnz	w8, 0xa0408
00000000000a03fc	add	x0, x22, #0x1f0
00000000000a0400	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000000a0404	ldr	x21, [x20, #0x8]
00000000000a0408	ldp	d15, d13, [x22, #0x1f0]
00000000000a040c	ldr	d8, [x22, #0x200]
00000000000a0410	ldrb	w8, [x21, #0x268]
00000000000a0414	cbnz	w8, 0xa0420
00000000000a0418	add	x0, x21, #0x250
00000000000a041c	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000000a0420	ldr	d11, [x21, #0x250]
00000000000a0424	ldr	d12, [x21, #0x258]
00000000000a0428	ldr	d10, [x21, #0x260]
00000000000a042c	fsub	d14, d11, d15
00000000000a0430	fsub	d9, d12, d13
00000000000a0434	fsub	d0, d10, d8
00000000000a0438	fmul	d1, d9, d9
00000000000a043c	fmadd	d1, d14, d14, d1
00000000000a0440	fmadd	d0, d0, d0, d1
00000000000a0444	fsqrt	d0, d0
00000000000a0448	adrp	x8, 1256 ; 0x588000
00000000000a044c	ldr	d1, [x8, #0x3a0]
00000000000a0450	fcmp	d0, d1
00000000000a0454	str	d8, [sp, #0x8]
00000000000a0458	b.le	0xa0464
00000000000a045c	fdiv	d14, d14, d0
00000000000a0460	fdiv	d9, d9, d0
00000000000a0464	ldr	x0, [x20, #0x8]
00000000000a0468	bl	__ZNK6CDBond21CalculateOutlineWidthEv
00000000000a046c	fmov	d1, #0.50000000
00000000000a0470	fmul	d8, d0, d1
00000000000a0474	fmul	d0, d9, d8
00000000000a0478	fneg	d1, d14
00000000000a047c	fmul	d1, d8, d1
00000000000a0480	fadd	d2, d11, d0
00000000000a0484	fadd	d3, d12, d1
00000000000a0488	stp	d2, d3, [x29, #-0x88]
00000000000a048c	movi	d4, #0000000000000000
00000000000a0490	fadd	d5, d10, d4
00000000000a0494	stur	d5, [x29, #-0x78]
00000000000a0498	fsub	d11, d11, d0
00000000000a049c	fsub	d12, d12, d1
00000000000a04a0	stp	d11, d12, [x29, #-0xa0]
00000000000a04a4	stur	d10, [x29, #-0x90]
00000000000a04a8	fsub	d9, d15, d0
00000000000a04ac	fsub	d14, d13, d1
00000000000a04b0	stp	d9, d14, [x29, #-0xb8]
00000000000a04b4	ldr	d6, [sp, #0x8]
00000000000a04b8	stur	d6, [x29, #-0xa8]
00000000000a04bc	fadd	d0, d15, d0
00000000000a04c0	fadd	d1, d13, d1
00000000000a04c4	fadd	d4, d6, d4
00000000000a04c8	stp	d0, d1, [x29, #-0xd0]
00000000000a04cc	stur	d4, [x29, #-0xc0]
00000000000a04d0	stp	xzr, xzr, [x19, #0x8]
00000000000a04d4	str	xzr, [x19]
00000000000a04d8	stp	d0, d1, [sp, #0xa0]
00000000000a04dc	stp	d4, d0, [sp, #0xb0]
00000000000a04e0	stp	d1, d4, [sp, #0xc0]
00000000000a04e4	stp	d0, d1, [sp, #0xd0]
00000000000a04e8	stp	d4, d2, [sp, #0xe0]
00000000000a04ec	stp	d3, d5, [sp, #0xf0]
00000000000a04f0	add	x1, sp, #0xa0
00000000000a04f4	mov	x0, x19
00000000000a04f8	bl	__ZN12BezierSpline3AddERKNS_11BezierCurveE
00000000000a04fc	ldr	x8, [x20, #0x8]
00000000000a0500	ldr	x1, [x8, #0xf8]
00000000000a0504	add	x8, sp, #0x88
00000000000a0508	sub	x2, x29, #0x88
00000000000a050c	sub	x3, x29, #0xa0
00000000000a0510	fmov	d0, d8
00000000000a0514	bl	__ZNK10BondDrawer21GenerateOutlineEndCapERK6CDAtomRKN2cs15PointTemplate3DIdEES7_d
00000000000a0518	add	x1, sp, #0x88
00000000000a051c	mov	x0, x19
00000000000a0520	bl	__ZN12BezierSpline3AddERKS_
00000000000a0524	stp	d11, d12, [sp, #0x28]
00000000000a0528	stp	d10, d11, [sp, #0x38]
00000000000a052c	stp	d12, d10, [sp, #0x48]
00000000000a0530	stp	d11, d12, [sp, #0x58]
00000000000a0534	stp	d10, d9, [sp, #0x68]
00000000000a0538	ldr	d0, [sp, #0x8]
00000000000a053c	stp	d14, d0, [sp, #0x78]
00000000000a0540	add	x1, sp, #0x28
00000000000a0544	mov	x0, x19
00000000000a0548	bl	__ZN12BezierSpline3AddERKNS_11BezierCurveE
00000000000a054c	ldr	x8, [x20, #0x8]
00000000000a0550	ldr	x1, [x8, #0xf0]
00000000000a0554	add	x8, sp, #0x10
00000000000a0558	sub	x2, x29, #0xb8
00000000000a055c	sub	x3, x29, #0xd0
00000000000a0560	fmov	d0, d8
00000000000a0564	bl	__ZNK10BondDrawer21GenerateOutlineEndCapERK6CDAtomRKN2cs15PointTemplate3DIdEES7_d
00000000000a0568	add	x1, sp, #0x10
00000000000a056c	mov	x0, x19
00000000000a0570	bl	__ZN12BezierSpline3AddERKS_
00000000000a0574	ldr	x0, [sp, #0x10]
00000000000a0578	cbz	x0, 0xa0584
00000000000a057c	str	x0, [sp, #0x18]
00000000000a0580	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a0584	ldr	x0, [sp, #0x88]
00000000000a0588	cbz	x0, 0xa0594
00000000000a058c	str	x0, [sp, #0x90]
00000000000a0590	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a0594	ldp	x29, x30, [sp, #0x1d0]
00000000000a0598	ldp	x20, x19, [sp, #0x1c0]
00000000000a059c	ldp	x22, x21, [sp, #0x1b0]
00000000000a05a0	ldp	x28, x27, [sp, #0x1a0]
00000000000a05a4	ldp	d9, d8, [sp, #0x190]
00000000000a05a8	ldp	d11, d10, [sp, #0x180]
00000000000a05ac	ldp	d13, d12, [sp, #0x170]
00000000000a05b0	ldp	d15, d14, [sp, #0x160]
00000000000a05b4	add	sp, sp, #0x1e0
00000000000a05b8	ret
00000000000a05bc	mov	x20, x0
00000000000a05c0	ldr	x0, [sp, #0x10]
00000000000a05c4	cbz	x0, 0xa05e0
00000000000a05c8	str	x0, [sp, #0x18]
00000000000a05cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a05d0	b	0xa05e0
00000000000a05d4	b	0xa05dc
00000000000a05d8	b	0xa05dc
00000000000a05dc	mov	x20, x0
00000000000a05e0	ldr	x0, [sp, #0x88]
00000000000a05e4	cbz	x0, 0xa05fc
00000000000a05e8	str	x0, [sp, #0x90]
00000000000a05ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a05f0	b	0xa05fc
00000000000a05f4	b	0xa05f8
00000000000a05f8	mov	x20, x0
00000000000a05fc	ldr	x0, [x19]
00000000000a0600	cbz	x0, 0xa060c
00000000000a0604	str	x0, [x19, #0x8]
00000000000a0608	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a060c	mov	x0, x20
00000000000a0610	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `BondDrawer::AddBondPart(std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&, std::__1::vector<BondPart, std::__1::allocator<BondPart>>&) const`

- **符号原名**：`__ZNK10BondDrawer11AddBondPartERKNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEERNS1_I8BondPartNS5_ISA_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：134 行

```asm
00000000000a1400	sub	sp, sp, #0xa0
00000000000a1404	stp	x24, x23, [sp, #0x60]
00000000000a1408	stp	x22, x21, [sp, #0x70]
00000000000a140c	stp	x20, x19, [sp, #0x80]
00000000000a1410	stp	x29, x30, [sp, #0x90]
00000000000a1414	add	x29, sp, #0x90
00000000000a1418	mov	x19, x2
00000000000a141c	mov	x23, sp
00000000000a1420	add	x20, x23, #0x40
00000000000a1424	stp	xzr, xzr, [sp, #0x48]
00000000000a1428	str	xzr, [sp, #0x40]
00000000000a142c	ldp	x21, x22, [x1]
00000000000a1430	ldr	q0, [x21]
00000000000a1434	str	q0, [sp]
00000000000a1438	ldr	d0, [x21, #0x10]
00000000000a143c	str	d0, [sp, #0x10]
00000000000a1440	ldur	q0, [x22, #-0x18]
00000000000a1444	stur	q0, [sp, #0x18]
00000000000a1448	ldur	d0, [x22, #-0x8]
00000000000a144c	str	d0, [sp, #0x28]
00000000000a1450	mov	x8, #0x4059000000000000
00000000000a1454	str	x8, [sp, #0x30]
00000000000a1458	mov	w8, #0x1
00000000000a145c	strb	w8, [sp, #0x38]
00000000000a1460	ldr	x8, [x0, #0x8]
00000000000a1464	ldrb	w8, [x8, #0x128]
00000000000a1468	cbz	w8, 0xa1544
00000000000a146c	sub	x8, x22, x21
00000000000a1470	asr	x8, x8, #3
00000000000a1474	mov	x9, #-0x5555555555555556
00000000000a1478	movk	x9, #0xaaab
00000000000a147c	mul	x3, x8, x9
00000000000a1480	cmp	x3, #0x3
00000000000a1484	b.lo	0xa1544
00000000000a1488	cmp	x20, x1
00000000000a148c	b.eq	0xa154c
00000000000a1490	mov	x0, x20
00000000000a1494	mov	x1, x21
00000000000a1498	mov	x2, x22
00000000000a149c	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE18__assign_with_sizeB8ue170006IPS3_S8_EEvT_T0_l
00000000000a14a0	b	0xa154c
00000000000a14a4	ldp	x9, x8, [sp, #0x48]
00000000000a14a8	cmp	x9, x8
00000000000a14ac	b.eq	0xa14cc
00000000000a14b0	ldr	q0, [x21]
00000000000a14b4	str	q0, [x9]
00000000000a14b8	ldr	d0, [x21, #0x10]
00000000000a14bc	str	d0, [x9, #0x10]
00000000000a14c0	add	x9, x9, #0x18
00000000000a14c4	str	x9, [sp, #0x48]
00000000000a14c8	b	0xa14dc
00000000000a14cc	mov	x0, x20
00000000000a14d0	mov	x1, x21
00000000000a14d4	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
00000000000a14d8	ldp	x9, x8, [sp, #0x48]
00000000000a14dc	cmp	x9, x8
00000000000a14e0	b.eq	0xa1500
00000000000a14e4	ldr	q0, [x21]
00000000000a14e8	str	q0, [x9]
00000000000a14ec	ldr	d0, [x21, #0x10]
00000000000a14f0	str	d0, [x9, #0x10]
00000000000a14f4	add	x9, x9, #0x18
00000000000a14f8	str	x9, [sp, #0x48]
00000000000a14fc	b	0xa1510
00000000000a1500	mov	x0, x20
00000000000a1504	mov	x1, x21
00000000000a1508	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
00000000000a150c	ldp	x9, x8, [sp, #0x48]
00000000000a1510	cmp	x9, x8
00000000000a1514	b.eq	0xa1534
00000000000a1518	ldr	q0, [x21]
00000000000a151c	str	q0, [x9]
00000000000a1520	ldr	d0, [x21, #0x10]
00000000000a1524	str	d0, [x9, #0x10]
00000000000a1528	add	x8, x9, #0x18
00000000000a152c	str	x8, [sp, #0x48]
00000000000a1530	b	0xa1540
00000000000a1534	mov	x0, x20
00000000000a1538	mov	x1, x21
00000000000a153c	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
00000000000a1540	add	x21, x21, #0x18
00000000000a1544	cmp	x21, x22
00000000000a1548	b.ne	0xa14a4
00000000000a154c	ldp	x21, x8, [x19, #0x8]
00000000000a1550	cmp	x21, x8
00000000000a1554	b.eq	0xa15b8
00000000000a1558	add	x8, x23, #0x30
00000000000a155c	ldr	q0, [sp]
00000000000a1560	str	q0, [x21]
00000000000a1564	ldr	q0, [sp, #0x10]
00000000000a1568	str	q0, [x21, #0x10]
00000000000a156c	ldr	q0, [sp, #0x20]
00000000000a1570	str	q0, [x21, #0x20]
00000000000a1574	ldr	x9, [x8]
00000000000a1578	ldrb	w8, [x8, #0x8]
00000000000a157c	strb	w8, [x21, #0x38]
00000000000a1580	str	x9, [x21, #0x30]
00000000000a1584	stp	xzr, xzr, [x21, #0x48]
00000000000a1588	mov	x0, x21
00000000000a158c	str	xzr, [x0, #0x40]!
00000000000a1590	ldp	x1, x2, [sp, #0x40]
00000000000a1594	sub	x8, x2, x1
00000000000a1598	asr	x8, x8, #3
00000000000a159c	mov	x9, #-0x5555555555555556
00000000000a15a0	movk	x9, #0xaaab
00000000000a15a4	mul	x3, x8, x9
00000000000a15a8	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE16__init_with_sizeB8ue170006IPS3_S8_EEvT_T0_m
00000000000a15ac	add	x8, x21, #0x58
00000000000a15b0	str	x8, [x19, #0x8]
00000000000a15b4	b	0xa15c4
00000000000a15b8	mov	x1, sp
00000000000a15bc	mov	x0, x19
00000000000a15c0	bl	__ZNSt3__16vectorI8BondPartNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
00000000000a15c4	ldr	x0, [sp, #0x40]
00000000000a15c8	cbz	x0, 0xa15d4
00000000000a15cc	str	x0, [sp, #0x48]
00000000000a15d0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a15d4	ldp	x29, x30, [sp, #0x90]
00000000000a15d8	ldp	x20, x19, [sp, #0x80]
00000000000a15dc	ldp	x22, x21, [sp, #0x70]
00000000000a15e0	ldp	x24, x23, [sp, #0x60]
00000000000a15e4	add	sp, sp, #0xa0
00000000000a15e8	ret
00000000000a15ec	b	0xa15fc
00000000000a15f0	mov	x20, x0
00000000000a15f4	str	x21, [x19, #0x8]
00000000000a15f8	b	0xa1600
00000000000a15fc	mov	x20, x0
00000000000a1600	ldr	x0, [sp, #0x40]
00000000000a1604	cbz	x0, 0xa1610
00000000000a1608	str	x0, [sp, #0x48]
00000000000a160c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a1610	mov	x0, x20
00000000000a1614	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `BondDrawer::GetBoundsOfBondParts() const`

- **符号原名**：`__ZNK10BondDrawer20GetBoundsOfBondPartsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：118 行

```asm
000000000009ffd4	sub	sp, sp, #0xc0
000000000009ffd8	stp	d13, d12, [sp, #0x50]
000000000009ffdc	stp	d11, d10, [sp, #0x60]
000000000009ffe0	stp	d9, d8, [sp, #0x70]
000000000009ffe4	stp	x24, x23, [sp, #0x80]
000000000009ffe8	stp	x22, x21, [sp, #0x90]
000000000009ffec	stp	x20, x19, [sp, #0xa0]
000000000009fff0	stp	x29, x30, [sp, #0xb0]
000000000009fff4	add	x29, sp, #0xb0
000000000009fff8	mov	x20, x0
000000000009fffc	mov	x19, x8
00000000000a0000	ldr	x8, [x0]
00000000000a0004	ldr	x9, [x8, #0x20]
00000000000a0008	add	x8, sp, #0x38
00000000000a000c	mov	w1, #0x0
00000000000a0010	mov	w2, #0x0
00000000000a0014	blr	x9
00000000000a0018	movi.2d	v0, #0000000000000000
00000000000a001c	stp	q0, q0, [x19]
00000000000a0020	ldp	x21, x22, [sp, #0x38]
00000000000a0024	cmp	x21, x22
00000000000a0028	b.eq	0xa00f4
00000000000a002c	mov	w23, #0x0
00000000000a0030	movi	d9, #0000000000000000
00000000000a0034	fmov	d8, #0.50000000
00000000000a0038	movi	d10, #0000000000000000
00000000000a003c	movi	d11, #0000000000000000
00000000000a0040	movi	d12, #0000000000000000
00000000000a0044	ldp	x8, x9, [x21, #0x40]
00000000000a0048	cmp	x8, x9
00000000000a004c	b.eq	0xa00b4
00000000000a0050	ldp	d0, d1, [x8]
00000000000a0054	tbz	w23, #0x0, 0xa0084
00000000000a0058	fcmp	d12, d1
00000000000a005c	fcsel	d12, d12, d1, mi
00000000000a0060	fcmp	d11, d0
00000000000a0064	fcsel	d11, d11, d0, mi
00000000000a0068	stp	d12, d11, [x19]
00000000000a006c	fcmp	d10, d1
00000000000a0070	fcsel	d10, d10, d1, gt
00000000000a0074	str	d10, [x19, #0x10]
00000000000a0078	fcmp	d9, d0
00000000000a007c	fcsel	d9, d9, d0, gt
00000000000a0080	b	0xa009c
00000000000a0084	stp	d1, d0, [x19]
00000000000a0088	fmov	d9, d0
00000000000a008c	fmov	d10, d1
00000000000a0090	fmov	d11, d0
00000000000a0094	fmov	d12, d1
00000000000a0098	str	d1, [x19, #0x10]
00000000000a009c	add	x8, x8, #0x18
00000000000a00a0	mov	w23, #0x1
00000000000a00a4	cmp	x8, x9
00000000000a00a8	b.ne	0xa0050
00000000000a00ac	str	d9, [x19, #0x18]
00000000000a00b0	mov	w23, #0x1
00000000000a00b4	tbz	w23, #0x0, 0xa00e4
00000000000a00b8	ldrb	w8, [x21, #0x38]
00000000000a00bc	cbz	w8, 0xa00e4
00000000000a00c0	ldr	x0, [x20, #0x8]
00000000000a00c4	bl	__ZNK8CDObject14GetPropLineWidEv
00000000000a00c8	fmul	d0, d0, d8
00000000000a00cc	fsub	d11, d11, d0
00000000000a00d0	fsub	d12, d12, d0
00000000000a00d4	stp	d12, d11, [x19]
00000000000a00d8	fadd	d9, d0, d9
00000000000a00dc	fadd	d10, d0, d10
00000000000a00e0	stp	d10, d9, [x19, #0x10]
00000000000a00e4	add	x21, x21, #0x58
00000000000a00e8	cmp	x21, x22
00000000000a00ec	b.ne	0xa0044
00000000000a00f0	tbnz	w23, #0x0, 0xa0154
00000000000a00f4	ldr	x8, [x20, #0x8]
00000000000a00f8	ldr	x0, [x8, #0xf0]
00000000000a00fc	ldr	x8, [x0]
00000000000a0100	ldr	x9, [x8, #0x1f8]
00000000000a0104	add	x8, sp, #0x20
00000000000a0108	blr	x9
00000000000a010c	ldp	d9, d8, [sp, #0x20]
00000000000a0110	ldr	x8, [x20, #0x8]
00000000000a0114	ldr	x0, [x8, #0xf8]
00000000000a0118	ldr	x8, [x0]
00000000000a011c	ldr	x9, [x8, #0x1f8]
00000000000a0120	add	x8, sp, #0x8
00000000000a0124	blr	x9
00000000000a0128	ldp	d1, d0, [sp, #0x8]
00000000000a012c	stp	d8, d9, [x19]
00000000000a0130	stp	d0, d1, [x19, #0x10]
00000000000a0134	fcmp	d9, d1
00000000000a0138	b.le	0xa0144
00000000000a013c	str	d1, [x19, #0x8]
00000000000a0140	str	d9, [x19, #0x18]
00000000000a0144	fcmp	d8, d0
00000000000a0148	b.le	0xa0154
00000000000a014c	str	d0, [x19]
00000000000a0150	str	d8, [x19, #0x10]
00000000000a0154	add	x8, sp, #0x38
00000000000a0158	str	x8, [sp, #0x20]
00000000000a015c	add	x0, sp, #0x20
00000000000a0160	bl	__ZNSt3__16vectorI8BondPartNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000a0164	ldp	x29, x30, [sp, #0xb0]
00000000000a0168	ldp	x20, x19, [sp, #0xa0]
00000000000a016c	ldp	x22, x21, [sp, #0x90]
00000000000a0170	ldp	x24, x23, [sp, #0x80]
00000000000a0174	ldp	d9, d8, [sp, #0x70]
00000000000a0178	ldp	d11, d10, [sp, #0x60]
00000000000a017c	ldp	d13, d12, [sp, #0x50]
00000000000a0180	add	sp, sp, #0xc0
00000000000a0184	ret
00000000000a0188	b	0xa0190
00000000000a018c	b	0xa0190
00000000000a0190	mov	x19, x0
00000000000a0194	add	x8, sp, #0x38
00000000000a0198	str	x8, [sp, #0x20]
00000000000a019c	add	x0, sp, #0x20
00000000000a01a0	bl	__ZNSt3__16vectorI8BondPartNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000a01a4	mov	x0, x19
00000000000a01a8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `BondDrawer::GenerateMiteredStartEndcap(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, double, double) const`

- **符号原名**：`__ZNK10BondDrawer26GenerateMiteredStartEndcapERKN2cs15PointTemplate3DIdEES4_dd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：104 行

```asm
00000000000a08e8	sub	sp, sp, #0xc0
00000000000a08ec	stp	d9, d8, [sp, #0x80]
00000000000a08f0	stp	x22, x21, [sp, #0x90]
00000000000a08f4	stp	x20, x19, [sp, #0xa0]
00000000000a08f8	stp	x29, x30, [sp, #0xb0]
00000000000a08fc	add	x29, sp, #0xb0
00000000000a0900	fmov	d8, d1
00000000000a0904	fmov	d4, d0
00000000000a0908	mov	x22, x2
00000000000a090c	mov	x20, x1
00000000000a0910	mov	x21, x0
00000000000a0914	mov	x19, x8
00000000000a0918	stp	xzr, xzr, [x29, #-0x48]
00000000000a091c	stur	xzr, [x29, #-0x38]
00000000000a0920	ldp	d0, d1, [x1]
00000000000a0924	ldp	d2, d3, [x2]
00000000000a0928	sub	x0, x29, #0x48
00000000000a092c	bl	__Z9LineDeltadddddPN2cs15PointTemplate3DIdEE
00000000000a0930	stp	xzr, xzr, [sp, #0x50]
00000000000a0934	str	xzr, [sp, #0x60]
00000000000a0938	ldp	d0, d1, [x20]
00000000000a093c	ldp	d2, d3, [x22]
00000000000a0940	add	x0, sp, #0x50
00000000000a0944	fmov	d4, d8
00000000000a0948	bl	__Z9LineDeltadddddPN2cs15PointTemplate3DIdEE
00000000000a094c	stp	xzr, xzr, [sp, #0x38]
00000000000a0950	str	xzr, [sp, #0x48]
00000000000a0954	stp	xzr, xzr, [sp, #0x20]
00000000000a0958	str	xzr, [sp, #0x30]
00000000000a095c	ldr	x8, [x21, #0x8]
00000000000a0960	ldp	x0, x1, [x8, #0xf0]
00000000000a0964	sub	x4, x29, #0x48
00000000000a0968	add	x5, sp, #0x50
00000000000a096c	add	x6, sp, #0x38
00000000000a0970	add	x7, sp, #0x20
00000000000a0974	mov	x2, x20
00000000000a0978	mov	x3, x22
00000000000a097c	bl	__Z10FindDeltasRK6CDAtomS1_RKN2cs15PointTemplate3DIdEES6_S6_S6_RS4_S7_
00000000000a0980	cbz	w0, 0xa09d0
00000000000a0984	ldr	x8, [x21, #0x8]
00000000000a0988	ldr	x0, [x8, #0xf0]
00000000000a098c	ldr	x8, [x0]
00000000000a0990	ldr	x9, [x8, #0x1f8]
00000000000a0994	add	x8, sp, #0x8
00000000000a0998	blr	x9
00000000000a099c	ldr	d0, [sp, #0x8]
00000000000a09a0	ldr	d1, [x20]
00000000000a09a4	fcmp	d0, d1
00000000000a09a8	b.ne	0xa09d0
00000000000a09ac	ldr	d0, [sp, #0x10]
00000000000a09b0	ldr	d1, [x20, #0x8]
00000000000a09b4	fcmp	d0, d1
00000000000a09b8	b.ne	0xa09d0
00000000000a09bc	ldr	d0, [sp, #0x18]
00000000000a09c0	ldr	d1, [x20, #0x10]
00000000000a09c4	fcmp	d0, d1
00000000000a09c8	cset	w21, eq
00000000000a09cc	b	0xa09d4
00000000000a09d0	mov	w21, #0x0
00000000000a09d4	stp	xzr, xzr, [x19]
00000000000a09d8	str	xzr, [x19, #0x10]
00000000000a09dc	add	x1, sp, #0x38
00000000000a09e0	mov	x0, x19
00000000000a09e4	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
00000000000a09e8	cbz	w21, 0xa0a20
00000000000a09ec	ldp	x8, x9, [x19, #0x8]
00000000000a09f0	cmp	x8, x9
00000000000a09f4	b.eq	0xa0a14
00000000000a09f8	ldr	q0, [x20]
00000000000a09fc	str	q0, [x8]
00000000000a0a00	ldr	d0, [x20, #0x10]
00000000000a0a04	str	d0, [x8, #0x10]
00000000000a0a08	add	x8, x8, #0x18
00000000000a0a0c	str	x8, [x19, #0x8]
00000000000a0a10	b	0xa0a20
00000000000a0a14	mov	x0, x19
00000000000a0a18	mov	x1, x20
00000000000a0a1c	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
00000000000a0a20	ldp	x8, x9, [x19, #0x8]
00000000000a0a24	cmp	x8, x9
00000000000a0a28	b.eq	0xa0a48
00000000000a0a2c	ldr	q0, [sp, #0x20]
00000000000a0a30	str	q0, [x8]
00000000000a0a34	ldr	d0, [sp, #0x30]
00000000000a0a38	str	d0, [x8, #0x10]
00000000000a0a3c	add	x8, x8, #0x18
00000000000a0a40	str	x8, [x19, #0x8]
00000000000a0a44	b	0xa0a54
00000000000a0a48	add	x1, sp, #0x20
00000000000a0a4c	mov	x0, x19
00000000000a0a50	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
00000000000a0a54	ldp	x29, x30, [sp, #0xb0]
00000000000a0a58	ldp	x20, x19, [sp, #0xa0]
00000000000a0a5c	ldp	x22, x21, [sp, #0x90]
00000000000a0a60	ldp	d9, d8, [sp, #0x80]
00000000000a0a64	add	sp, sp, #0xc0
00000000000a0a68	ret
00000000000a0a6c	mov	x20, x0
00000000000a0a70	ldr	x0, [x19]
00000000000a0a74	cbz	x0, 0xa0a80
00000000000a0a78	str	x0, [x19, #0x8]
00000000000a0a7c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a0a80	mov	x0, x20
00000000000a0a84	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `BondDrawer::GenerateMiteredEndEndcap(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, double, double) const`

- **符号原名**：`__ZNK10BondDrawer24GenerateMiteredEndEndcapERKN2cs15PointTemplate3DIdEES4_dd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：104 行

```asm
00000000000a0aa4	sub	sp, sp, #0xc0
00000000000a0aa8	stp	d9, d8, [sp, #0x80]
00000000000a0aac	stp	x22, x21, [sp, #0x90]
00000000000a0ab0	stp	x20, x19, [sp, #0xa0]
00000000000a0ab4	stp	x29, x30, [sp, #0xb0]
00000000000a0ab8	add	x29, sp, #0xb0
00000000000a0abc	fmov	d8, d1
00000000000a0ac0	fmov	d4, d0
00000000000a0ac4	mov	x20, x2
00000000000a0ac8	mov	x22, x1
00000000000a0acc	mov	x21, x0
00000000000a0ad0	mov	x19, x8
00000000000a0ad4	stp	xzr, xzr, [x29, #-0x48]
00000000000a0ad8	stur	xzr, [x29, #-0x38]
00000000000a0adc	ldp	d0, d1, [x1]
00000000000a0ae0	ldp	d2, d3, [x2]
00000000000a0ae4	sub	x0, x29, #0x48
00000000000a0ae8	bl	__Z9LineDeltadddddPN2cs15PointTemplate3DIdEE
00000000000a0aec	stp	xzr, xzr, [sp, #0x50]
00000000000a0af0	str	xzr, [sp, #0x60]
00000000000a0af4	ldp	d0, d1, [x22]
00000000000a0af8	ldp	d2, d3, [x20]
00000000000a0afc	add	x0, sp, #0x50
00000000000a0b00	fmov	d4, d8
00000000000a0b04	bl	__Z9LineDeltadddddPN2cs15PointTemplate3DIdEE
00000000000a0b08	stp	xzr, xzr, [sp, #0x38]
00000000000a0b0c	str	xzr, [sp, #0x48]
00000000000a0b10	stp	xzr, xzr, [sp, #0x20]
00000000000a0b14	str	xzr, [sp, #0x30]
00000000000a0b18	ldr	x8, [x21, #0x8]
00000000000a0b1c	ldp	x1, x0, [x8, #0xf0]
00000000000a0b20	add	x4, sp, #0x50
00000000000a0b24	sub	x5, x29, #0x48
00000000000a0b28	add	x6, sp, #0x38
00000000000a0b2c	add	x7, sp, #0x20
00000000000a0b30	mov	x2, x20
00000000000a0b34	mov	x3, x22
00000000000a0b38	bl	__Z10FindDeltasRK6CDAtomS1_RKN2cs15PointTemplate3DIdEES6_S6_S6_RS4_S7_
00000000000a0b3c	cbz	w0, 0xa0b8c
00000000000a0b40	ldr	x8, [x21, #0x8]
00000000000a0b44	ldr	x0, [x8, #0xf8]
00000000000a0b48	ldr	x8, [x0]
00000000000a0b4c	ldr	x9, [x8, #0x1f8]
00000000000a0b50	add	x8, sp, #0x8
00000000000a0b54	blr	x9
00000000000a0b58	ldr	d0, [sp, #0x8]
00000000000a0b5c	ldr	d1, [x20]
00000000000a0b60	fcmp	d0, d1
00000000000a0b64	b.ne	0xa0b8c
00000000000a0b68	ldr	d0, [sp, #0x10]
00000000000a0b6c	ldr	d1, [x20, #0x8]
00000000000a0b70	fcmp	d0, d1
00000000000a0b74	b.ne	0xa0b8c
00000000000a0b78	ldr	d0, [sp, #0x18]
00000000000a0b7c	ldr	d1, [x20, #0x10]
00000000000a0b80	fcmp	d0, d1
00000000000a0b84	cset	w21, eq
00000000000a0b88	b	0xa0b90
00000000000a0b8c	mov	w21, #0x0
00000000000a0b90	stp	xzr, xzr, [x19]
00000000000a0b94	str	xzr, [x19, #0x10]
00000000000a0b98	add	x1, sp, #0x38
00000000000a0b9c	mov	x0, x19
00000000000a0ba0	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
00000000000a0ba4	cbz	w21, 0xa0bdc
00000000000a0ba8	ldp	x8, x9, [x19, #0x8]
00000000000a0bac	cmp	x8, x9
00000000000a0bb0	b.eq	0xa0bd0
00000000000a0bb4	ldr	q0, [x20]
00000000000a0bb8	str	q0, [x8]
00000000000a0bbc	ldr	d0, [x20, #0x10]
00000000000a0bc0	str	d0, [x8, #0x10]
00000000000a0bc4	add	x8, x8, #0x18
00000000000a0bc8	str	x8, [x19, #0x8]
00000000000a0bcc	b	0xa0bdc
00000000000a0bd0	mov	x0, x19
00000000000a0bd4	mov	x1, x20
00000000000a0bd8	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
00000000000a0bdc	ldp	x8, x9, [x19, #0x8]
00000000000a0be0	cmp	x8, x9
00000000000a0be4	b.eq	0xa0c04
00000000000a0be8	ldr	q0, [sp, #0x20]
00000000000a0bec	str	q0, [x8]
00000000000a0bf0	ldr	d0, [sp, #0x30]
00000000000a0bf4	str	d0, [x8, #0x10]
00000000000a0bf8	add	x8, x8, #0x18
00000000000a0bfc	str	x8, [x19, #0x8]
00000000000a0c00	b	0xa0c10
00000000000a0c04	add	x1, sp, #0x20
00000000000a0c08	mov	x0, x19
00000000000a0c0c	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
00000000000a0c10	ldp	x29, x30, [sp, #0xb0]
00000000000a0c14	ldp	x20, x19, [sp, #0xa0]
00000000000a0c18	ldp	x22, x21, [sp, #0x90]
00000000000a0c1c	ldp	d9, d8, [sp, #0x80]
00000000000a0c20	add	sp, sp, #0xc0
00000000000a0c24	ret
00000000000a0c28	mov	x20, x0
00000000000a0c2c	ldr	x0, [x19]
00000000000a0c30	cbz	x0, 0xa0c3c
00000000000a0c34	str	x0, [x19, #0x8]
00000000000a0c38	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a0c3c	mov	x0, x20
00000000000a0c40	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `BondDrawer::GenerateSolidBond(bool, bool) const`

- **符号原名**：`__ZNK10BondDrawer17GenerateSolidBondEbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：98 行

```asm
00000000000a1154	sub	sp, sp, #0xf0
00000000000a1158	stp	d9, d8, [sp, #0xa0]
00000000000a115c	stp	x24, x23, [sp, #0xb0]
00000000000a1160	stp	x22, x21, [sp, #0xc0]
00000000000a1164	stp	x20, x19, [sp, #0xd0]
00000000000a1168	stp	x29, x30, [sp, #0xe0]
00000000000a116c	add	x29, sp, #0xe0
00000000000a1170	mov	x21, x2
00000000000a1174	mov	x22, x1
00000000000a1178	mov	x20, x0
00000000000a117c	mov	x19, x8
00000000000a1180	stp	xzr, xzr, [x8]
00000000000a1184	str	xzr, [x8, #0x10]
00000000000a1188	ldr	x24, [x0, #0x8]
00000000000a118c	ldrb	w8, [x24, #0x208]
00000000000a1190	mov	x23, x24
00000000000a1194	cbnz	w8, 0xa11a4
00000000000a1198	add	x0, x24, #0x1f0
00000000000a119c	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000000a11a0	ldr	x23, [x20, #0x8]
00000000000a11a4	ldr	q0, [x24, #0x1f0]
00000000000a11a8	stur	q0, [x29, #-0x60]
00000000000a11ac	ldr	d0, [x24, #0x200]
00000000000a11b0	stur	d0, [x29, #-0x50]
00000000000a11b4	ldrb	w9, [x23, #0x268]
00000000000a11b8	mov	x8, x23
00000000000a11bc	cbnz	w9, 0xa11cc
00000000000a11c0	add	x0, x23, #0x250
00000000000a11c4	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000000a11c8	ldr	x8, [x20, #0x8]
00000000000a11cc	ldr	q0, [x23, #0x250]
00000000000a11d0	str	q0, [sp, #0x60]
00000000000a11d4	ldr	d0, [x23, #0x260]
00000000000a11d8	str	d0, [sp, #0x70]
00000000000a11dc	add	x23, x8, #0x2b0
00000000000a11e0	ldrb	w8, [x8, #0x2b8]
00000000000a11e4	cbnz	w8, 0xa11f0
00000000000a11e8	mov	x0, x23
00000000000a11ec	bl	__ZNK9LazyValueIdE11RecalculateEv
00000000000a11f0	ldr	d8, [x23]
00000000000a11f4	cbz	w22, 0xa121c
00000000000a11f8	fadd	d0, d8, d8
00000000000a11fc	mov	x8, sp
00000000000a1200	add	x0, sp, #0x60
00000000000a1204	sub	x1, x29, #0x60
00000000000a1208	bl	__ZN10BondDrawer24CalculateExtendedLineEndERKN2cs15PointTemplate3DIdEES4_d
00000000000a120c	ldr	q0, [sp]
00000000000a1210	stur	q0, [x29, #-0x60]
00000000000a1214	ldr	d0, [sp, #0x10]
00000000000a1218	stur	d0, [x29, #-0x50]
00000000000a121c	cbz	w21, 0xa1244
00000000000a1220	fadd	d0, d8, d8
00000000000a1224	mov	x8, sp
00000000000a1228	sub	x0, x29, #0x60
00000000000a122c	add	x1, sp, #0x60
00000000000a1230	bl	__ZN10BondDrawer24CalculateExtendedLineEndERKN2cs15PointTemplate3DIdEES4_d
00000000000a1234	ldr	q0, [sp]
00000000000a1238	str	q0, [sp, #0x60]
00000000000a123c	ldr	d0, [sp, #0x10]
00000000000a1240	str	d0, [sp, #0x70]
00000000000a1244	mov	x8, sp
00000000000a1248	sub	x1, x29, #0x60
00000000000a124c	add	x2, sp, #0x60
00000000000a1250	mov	x0, x20
00000000000a1254	fmov	d0, d8
00000000000a1258	fmov	d1, d8
00000000000a125c	bl	__ZNK10BondDrawer25GenerateQuadrilateralPartERKN2cs15PointTemplate3DIdEES4_dd
00000000000a1260	mov	x1, sp
00000000000a1264	mov	x0, x19
00000000000a1268	bl	__ZNSt3__16vectorI8BondPartNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
00000000000a126c	ldr	x0, [sp, #0x40]
00000000000a1270	cbz	x0, 0xa127c
00000000000a1274	str	x0, [sp, #0x48]
00000000000a1278	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a127c	ldp	x29, x30, [sp, #0xe0]
00000000000a1280	ldp	x20, x19, [sp, #0xd0]
00000000000a1284	ldp	x22, x21, [sp, #0xc0]
00000000000a1288	ldp	x24, x23, [sp, #0xb0]
00000000000a128c	ldp	d9, d8, [sp, #0xa0]
00000000000a1290	add	sp, sp, #0xf0
00000000000a1294	ret
00000000000a1298	b	0xa12c4
00000000000a129c	b	0xa12c4
00000000000a12a0	b	0xa12c4
00000000000a12a4	b	0xa12c4
00000000000a12a8	b	0xa12c4
00000000000a12ac	mov	x20, x0
00000000000a12b0	ldr	x0, [sp, #0x40]
00000000000a12b4	cbz	x0, 0xa12c8
00000000000a12b8	str	x0, [sp, #0x48]
00000000000a12bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a12c0	b	0xa12c8
00000000000a12c4	mov	x20, x0
00000000000a12c8	str	x19, [sp]
00000000000a12cc	mov	x0, sp
00000000000a12d0	bl	__ZNSt3__16vectorI8BondPartNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000a12d4	mov	x0, x20
00000000000a12d8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `BondDrawer::GenerateQuadrilateralPart(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, double, double) const`

- **符号原名**：`__ZNK10BondDrawer25GenerateQuadrilateralPartERKN2cs15PointTemplate3DIdEES4_dd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：89 行

```asm
00000000000a0c44	sub	sp, sp, #0x80
00000000000a0c48	stp	d9, d8, [sp, #0x30]
00000000000a0c4c	stp	x24, x23, [sp, #0x40]
00000000000a0c50	stp	x22, x21, [sp, #0x50]
00000000000a0c54	stp	x20, x19, [sp, #0x60]
00000000000a0c58	stp	x29, x30, [sp, #0x70]
00000000000a0c5c	add	x29, sp, #0x70
00000000000a0c60	mov	x21, x2
00000000000a0c64	mov	x22, x1
00000000000a0c68	fmov	d8, d1
00000000000a0c6c	fmov	d9, d0
00000000000a0c70	mov	x23, x0
00000000000a0c74	mov	x19, x8
00000000000a0c78	mov	x20, x8
00000000000a0c7c	str	xzr, [x20, #0x40]!
00000000000a0c80	stp	xzr, xzr, [x8, #0x48]
00000000000a0c84	strb	wzr, [x8, #0x38]
00000000000a0c88	ldr	q0, [x1]
00000000000a0c8c	str	q0, [x8]
00000000000a0c90	ldr	d0, [x1, #0x10]
00000000000a0c94	str	d0, [x8, #0x10]
00000000000a0c98	ldr	q0, [x2]
00000000000a0c9c	stur	q0, [x8, #0x18]
00000000000a0ca0	ldr	d0, [x2, #0x10]
00000000000a0ca4	fcmp	d9, d1
00000000000a0ca8	fcsel	d1, d1, d9, mi
00000000000a0cac	stp	d0, d1, [x8, #0x28]
00000000000a0cb0	add	x8, sp, #0x18
00000000000a0cb4	fmov	d0, d9
00000000000a0cb8	fmov	d1, d8
00000000000a0cbc	bl	__ZNK10BondDrawer26GenerateMiteredStartEndcapERKN2cs15PointTemplate3DIdEES4_dd
00000000000a0cc0	mov	x8, sp
00000000000a0cc4	mov	x0, x23
00000000000a0cc8	mov	x1, x22
00000000000a0ccc	mov	x2, x21
00000000000a0cd0	fmov	d0, d9
00000000000a0cd4	fmov	d1, d8
00000000000a0cd8	bl	__ZNK10BondDrawer24GenerateMiteredEndEndcapERKN2cs15PointTemplate3DIdEES4_dd
00000000000a0cdc	ldp	x2, x3, [sp, #0x18]
00000000000a0ce0	sub	x8, x3, x2
00000000000a0ce4	asr	x8, x8, #3
00000000000a0ce8	mov	x21, #-0x5555555555555556
00000000000a0cec	movk	x21, #0xaaab
00000000000a0cf0	mul	x4, x8, x21
00000000000a0cf4	mov	x0, x20
00000000000a0cf8	mov	x1, #0x0
00000000000a0cfc	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE18__insert_with_sizeB8ue170006INS_11__wrap_iterIPS3_EESA_EESA_NS8_IPKS3_EET_T0_l
00000000000a0d00	ldr	x1, [x19, #0x48]
00000000000a0d04	ldp	x2, x3, [sp]
00000000000a0d08	sub	x8, x3, x2
00000000000a0d0c	asr	x8, x8, #3
00000000000a0d10	mul	x4, x8, x21
00000000000a0d14	mov	x0, x20
00000000000a0d18	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE18__insert_with_sizeB8ue170006INS_11__wrap_iterIPS3_EESA_EESA_NS8_IPKS3_EET_T0_l
00000000000a0d1c	ldr	x0, [sp]
00000000000a0d20	cbz	x0, 0xa0d2c
00000000000a0d24	str	x0, [sp, #0x8]
00000000000a0d28	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a0d2c	ldr	x0, [sp, #0x18]
00000000000a0d30	cbz	x0, 0xa0d3c
00000000000a0d34	str	x0, [sp, #0x20]
00000000000a0d38	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a0d3c	ldp	x29, x30, [sp, #0x70]
00000000000a0d40	ldp	x20, x19, [sp, #0x60]
00000000000a0d44	ldp	x22, x21, [sp, #0x50]
00000000000a0d48	ldp	x24, x23, [sp, #0x40]
00000000000a0d4c	ldp	d9, d8, [sp, #0x30]
00000000000a0d50	add	sp, sp, #0x80
00000000000a0d54	ret
00000000000a0d58	b	0xa0d5c
00000000000a0d5c	mov	x21, x0
00000000000a0d60	ldr	x0, [sp]
00000000000a0d64	cbz	x0, 0xa0d78
00000000000a0d68	str	x0, [sp, #0x8]
00000000000a0d6c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a0d70	b	0xa0d78
00000000000a0d74	mov	x21, x0
00000000000a0d78	ldr	x0, [sp, #0x18]
00000000000a0d7c	cbz	x0, 0xa0d90
00000000000a0d80	str	x0, [sp, #0x20]
00000000000a0d84	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a0d88	b	0xa0d90
00000000000a0d8c	mov	x21, x0
00000000000a0d90	ldr	x0, [x20]
00000000000a0d94	cbz	x0, 0xa0da0
00000000000a0d98	str	x0, [x19, #0x48]
00000000000a0d9c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a0da0	mov	x0, x21
00000000000a0da4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `BondDrawer::CalculateBondAngle(CDAtom const&) const`

- **符号原名**：`__ZNK10BondDrawer18CalculateBondAngleERK6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：82 行

```asm
00000000000a0208	sub	sp, sp, #0x60
00000000000a020c	stp	x22, x21, [sp, #0x30]
00000000000a0210	stp	x20, x19, [sp, #0x40]
00000000000a0214	stp	x29, x30, [sp, #0x50]
00000000000a0218	add	x29, sp, #0x50
00000000000a021c	ldr	x8, [x0, #0x8]
00000000000a0220	ldr	x9, [x8, #0xf0]
00000000000a0224	cmp	x9, x1
00000000000a0228	b.eq	0xa0238
00000000000a022c	ldr	x8, [x8, #0xf8]
00000000000a0230	cmp	x8, x1
00000000000a0234	b.ne	0xa028c
00000000000a0238	ldr	x8, [x0]
00000000000a023c	ldr	x9, [x8, #0x38]
00000000000a0240	add	x8, sp, #0x18
00000000000a0244	blr	x9
00000000000a0248	ldp	d1, d0, [sp, #0x18]
00000000000a024c	fcmp	d1, #0.0
00000000000a0250	b.ne	0xa0274
00000000000a0254	fcmp	d0, #0.0
00000000000a0258	b.ne	0xa0274
00000000000a025c	ldr	d2, [sp, #0x28]
00000000000a0260	fcmp	d2, #0.0
00000000000a0264	b.ne	0xa0274
00000000000a0268	mov	x8, #0x7ff8000000000000
00000000000a026c	fmov	d0, x8
00000000000a0270	b	0xa0278
00000000000a0274	bl	0x575b54 ; symbol stub for: _atan2
00000000000a0278	ldp	x29, x30, [sp, #0x50]
00000000000a027c	ldp	x20, x19, [sp, #0x40]
00000000000a0280	ldp	x22, x21, [sp, #0x30]
00000000000a0284	add	sp, sp, #0x60
00000000000a0288	ret
00000000000a028c	mov	w0, #0x20
00000000000a0290	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000000a0294	mov	x19, x0
00000000000a0298	adrp	x1, 1399 ; 0x617000
00000000000a029c	add	x1, x1, #0x104 ; literal pool for: "(bond.GetAtom1() == &atom) || (bond.GetAtom2() == &atom)"
00000000000a02a0	add	x0, sp, #0x18
00000000000a02a4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000a02a8	adrp	x1, 1399 ; 0x617000
00000000000a02ac	add	x1, x1, #0x13d ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/BondDrawer.cpp"
00000000000a02b0	mov	x0, sp
00000000000a02b4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000a02b8	mov	w21, #0x1
00000000000a02bc	add	x1, sp, #0x18
00000000000a02c0	mov	x2, sp
00000000000a02c4	mov	x0, x19
00000000000a02c8	mov	w3, #0xce
00000000000a02cc	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000000a02d0	mov	w21, #0x0
00000000000a02d4	adrp	x1, 1498 ; 0x67a000
00000000000a02d8	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000000a02dc	adrp	x2, 1497 ; 0x679000
00000000000a02e0	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000000a02e4	mov	x0, x19
00000000000a02e8	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000000a02ec	brk	#0x1
00000000000a02f0	mov	x20, x0
00000000000a02f4	ldrsb	w8, [sp, #0x17]
00000000000a02f8	tbz	w8, #0x1f, 0xa0304
00000000000a02fc	ldr	x0, [sp]
00000000000a0300	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a0304	ldrsb	w8, [sp, #0x2f]
00000000000a0308	tbz	w8, #0x1f, 0xa031c
00000000000a030c	ldr	x0, [sp, #0x18]
00000000000a0310	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a0314	tbnz	w21, #0x0, 0xa0340
00000000000a0318	b	0xa0348
00000000000a031c	cbnz	w21, 0xa0340
00000000000a0320	b	0xa0348
00000000000a0324	mov	x20, x0
00000000000a0328	ldrsb	w8, [sp, #0x2f]
00000000000a032c	tbz	w8, #0x1f, 0xa0340
00000000000a0330	ldr	x0, [sp, #0x18]
00000000000a0334	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a0338	b	0xa0340
00000000000a033c	mov	x20, x0
00000000000a0340	mov	x0, x19
00000000000a0344	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000000a0348	mov	x0, x20
00000000000a034c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `BondDrawer::AddOutlineToPath(CwPortBase&) const`

- **符号原名**：`__ZNK10BondDrawer16AddOutlineToPathER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：33 行

```asm
000000000009ff50	sub	sp, sp, #0x40
000000000009ff54	stp	x20, x19, [sp, #0x20]
000000000009ff58	stp	x29, x30, [sp, #0x30]
000000000009ff5c	add	x29, sp, #0x30
000000000009ff60	mov	x19, x1
000000000009ff64	ldr	x8, [x0]
000000000009ff68	ldr	x9, [x8, #0x28]
000000000009ff6c	add	x8, sp, #0x8
000000000009ff70	blr	x9
000000000009ff74	ldr	x8, [x19]
000000000009ff78	ldr	x8, [x8, #0x90]
000000000009ff7c	add	x1, sp, #0x8
000000000009ff80	mov	x0, x19
000000000009ff84	blr	x8
000000000009ff88	ldr	x8, [x19]
000000000009ff8c	ldr	x8, [x8, #0x70]
000000000009ff90	mov	x0, x19
000000000009ff94	blr	x8
000000000009ff98	ldr	x0, [sp, #0x8]
000000000009ff9c	cbz	x0, 0x9ffa8
000000000009ffa0	str	x0, [sp, #0x10]
000000000009ffa4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000009ffa8	ldp	x29, x30, [sp, #0x30]
000000000009ffac	ldp	x20, x19, [sp, #0x20]
000000000009ffb0	add	sp, sp, #0x40
000000000009ffb4	ret
000000000009ffb8	mov	x19, x0
000000000009ffbc	ldr	x0, [sp, #0x8]
000000000009ffc0	cbz	x0, 0x9ffcc
000000000009ffc4	str	x0, [sp, #0x10]
000000000009ffc8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000009ffcc	mov	x0, x19
000000000009ffd0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `BondDrawer::CalculateBondAngleVector(CDAtom const&) const`

- **符号原名**：`__ZNK10BondDrawer24CalculateBondAngleVectorERK6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：33 行

```asm
00000000000a137c	sub	sp, sp, #0x60
00000000000a1380	stp	x20, x19, [sp, #0x40]
00000000000a1384	stp	x29, x30, [sp, #0x50]
00000000000a1388	add	x29, sp, #0x50
00000000000a138c	mov	x19, x1
00000000000a1390	mov	x20, x8
00000000000a1394	ldr	x8, [x0, #0x8]
00000000000a1398	ldp	x9, x8, [x8, #0xf0]
00000000000a139c	cmp	x8, x1
00000000000a13a0	csel	x10, x9, xzr, eq
00000000000a13a4	cmp	x9, x1
00000000000a13a8	csel	x0, x8, x10, eq
00000000000a13ac	ldr	x8, [x0]
00000000000a13b0	ldr	x9, [x8, #0x1f8]
00000000000a13b4	add	x8, sp, #0x20
00000000000a13b8	blr	x9
00000000000a13bc	ldr	x8, [x19]
00000000000a13c0	ldr	x9, [x8, #0x1f8]
00000000000a13c4	mov	x8, sp
00000000000a13c8	mov	x0, x19
00000000000a13cc	blr	x9
00000000000a13d0	ldr	d0, [sp, #0x30]
00000000000a13d4	ldr	d1, [sp, #0x10]
00000000000a13d8	fsub	d0, d0, d1
00000000000a13dc	ldr	q1, [sp, #0x20]
00000000000a13e0	ldr	q2, [sp]
00000000000a13e4	fsub.2d	v1, v1, v2
00000000000a13e8	str	q1, [x20]
00000000000a13ec	str	d0, [x20, #0x10]
00000000000a13f0	ldp	x29, x30, [sp, #0x50]
00000000000a13f4	ldp	x20, x19, [sp, #0x40]
00000000000a13f8	add	sp, sp, #0x60
00000000000a13fc	ret
```

### `BondDrawer::GetOutlineBounds() const`

- **符号原名**：`__ZNK10BondDrawer16GetOutlineBoundsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
00000000000a0350	sub	sp, sp, #0x40
00000000000a0354	stp	x20, x19, [sp, #0x20]
00000000000a0358	stp	x29, x30, [sp, #0x30]
00000000000a035c	add	x29, sp, #0x30
00000000000a0360	mov	x19, x8
00000000000a0364	ldr	x8, [x0]
00000000000a0368	ldr	x9, [x8, #0x28]
00000000000a036c	add	x8, sp, #0x8
00000000000a0370	blr	x9
00000000000a0374	add	x0, sp, #0x8
00000000000a0378	mov	x8, x19
00000000000a037c	bl	__ZNK12BezierSpline15CalculateBoundsEv
00000000000a0380	ldr	x0, [sp, #0x8]
00000000000a0384	cbz	x0, 0xa0390
00000000000a0388	str	x0, [sp, #0x10]
00000000000a038c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a0390	ldp	x29, x30, [sp, #0x30]
00000000000a0394	ldp	x20, x19, [sp, #0x20]
00000000000a0398	add	sp, sp, #0x40
00000000000a039c	ret
00000000000a03a0	mov	x19, x0
00000000000a03a4	ldr	x0, [sp, #0x8]
00000000000a03a8	cbz	x0, 0xa03b4
00000000000a03ac	str	x0, [sp, #0x10]
00000000000a03b0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000a03b4	mov	x0, x19
00000000000a03b8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `BondDrawer::GenerateBondParts() const`

- **符号原名**：`__ZNK10BondDrawer17GenerateBondPartsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
00000000000a01ac	stp	x22, x21, [sp, #-0x30]!
00000000000a01b0	stp	x20, x19, [sp, #0x10]
00000000000a01b4	stp	x29, x30, [sp, #0x20]
00000000000a01b8	add	x29, sp, #0x20
00000000000a01bc	mov	x19, x0
00000000000a01c0	mov	x20, x8
00000000000a01c4	ldr	x8, [x0, #0x8]
00000000000a01c8	ldr	x0, [x8, #0xf0]
00000000000a01cc	bl	__ZNK6CDAtom13WillClipBondsEv
00000000000a01d0	mov	x21, x0
00000000000a01d4	ldr	x8, [x19, #0x8]
00000000000a01d8	ldr	x0, [x8, #0xf8]
00000000000a01dc	bl	__ZNK6CDAtom13WillClipBondsEv
00000000000a01e0	mov	x2, x0
00000000000a01e4	ldr	x8, [x19]
00000000000a01e8	ldr	x3, [x8, #0x20]
00000000000a01ec	mov	x8, x20
00000000000a01f0	mov	x0, x19
00000000000a01f4	mov	x1, x21
00000000000a01f8	ldp	x29, x30, [sp, #0x20]
00000000000a01fc	ldp	x20, x19, [sp, #0x10]
00000000000a0200	ldp	x22, x21, [sp], #0x30
00000000000a0204	br	x3
```

### `BondDrawer::CalculateExtendedLineEnd(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, double)`

- **符号原名**：`__ZN10BondDrawer24CalculateExtendedLineEndERKN2cs15PointTemplate3DIdEES4_d`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
00000000000a12dc	mov	x9, x0
00000000000a12e0	mov	x0, x8
00000000000a12e4	ldp	d3, d4, [x9]
00000000000a12e8	ldp	d2, d1, [x1]
00000000000a12ec	fcmp	d3, d2
00000000000a12f0	b.ne	0xa12fc
00000000000a12f4	fabd	d3, d4, d1
00000000000a12f8	b	0xa1320
00000000000a12fc	fcmp	d4, d1
00000000000a1300	b.ne	0xa130c
00000000000a1304	fabd	d3, d3, d2
00000000000a1308	b	0xa1320
00000000000a130c	fsub	d3, d2, d3
00000000000a1310	fsub	d4, d1, d4
00000000000a1314	fmul	d4, d4, d4
00000000000a1318	fmadd	d3, d3, d3, d4
00000000000a131c	fsqrt	d3, d3
00000000000a1320	fadd	d0, d3, d0
00000000000a1324	stp	d2, d1, [x0]
00000000000a1328	ldr	d1, [x1, #0x10]
00000000000a132c	str	d1, [x0, #0x10]
00000000000a1330	mov	x1, x9
00000000000a1334	b	__ZN2cs12FixedScale2DINS_15PointTemplate3DIdEEdEEvPT_RKS3_T0_
```

### `BondDrawer::GetDashedBondSpacing() const`

- **符号原名**：`__ZNK10BondDrawer20GetDashedBondSpacingEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
00000000000a1338	stp	x29, x30, [sp, #-0x10]!
00000000000a133c	mov	x29, sp
00000000000a1340	ldr	x0, [x0, #0x8]
00000000000a1344	bl	__ZNK8CDObject18GetPropHashSpacingEv
00000000000a1348	adrp	x8, 1257 ; 0x58a000
00000000000a134c	ldr	d1, [x8, #0x3a0]
00000000000a1350	fmul	d0, d0, d1
00000000000a1354	ldp	x29, x30, [sp], #0x10
00000000000a1358	ret
```

### `BondDrawer::GetDottedBondSpacing() const`

- **符号原名**：`__ZNK10BondDrawer20GetDottedBondSpacingEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
00000000000a135c	stp	x29, x30, [sp, #-0x10]!
00000000000a1360	mov	x29, sp
00000000000a1364	ldr	x0, [x0, #0x8]
00000000000a1368	bl	__ZNK8CDObject18GetPropHashSpacingEv
00000000000a136c	fmov	d1, #0.50000000
00000000000a1370	fmul	d0, d0, d1
00000000000a1374	ldp	x29, x30, [sp], #0x10
00000000000a1378	ret
```

### `BondDrawer::CalculateDelta(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, double)`

- **符号原名**：`__ZN10BondDrawer14CalculateDeltaERKN2cs15PointTemplate3DIdEES4_d`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
00000000000a0a88	fmov	d4, d0
00000000000a0a8c	stp	xzr, xzr, [x8]
00000000000a0a90	str	xzr, [x8, #0x10]
00000000000a0a94	ldp	d0, d1, [x0]
00000000000a0a98	ldp	d2, d3, [x1]
00000000000a0a9c	mov	x0, x8
00000000000a0aa0	b	__Z9LineDeltadddddPN2cs15PointTemplate3DIdEE
```

