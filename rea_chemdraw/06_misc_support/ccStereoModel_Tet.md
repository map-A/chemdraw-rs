# 类反汇编规范：`ccStereoModel_Tet`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：14

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccStereoModel_Tet::~ccStereoModel_Tet()` | 21 | Medium |
| `ccStereoModel_Tet::~ccStereoModel_Tet()` | 1 | Trivial/Inline |
| `ccStereoModel_Tet::~ccStereoModel_Tet()` | 1 | Trivial/Inline |
| `ccStereoModel_Tet::IsSubstitUpDown(ccMolecule const&, int, bool)` | 36 | Complex |
| `ccStereoModel_Tet::Swap(int, int)` | 23 | Medium |
| `ccStereoModel_Tet::Cycle(int, int)` | 12 | Medium |
| `ccStereoModel_Tet::Alpha_AA() const` | 29 | Medium |
| `ccStereoModel_Tet::Alpha_AB() const` | 29 | Medium |
| `ccStereoModel_Tet::GraphicalEnvironment()` | 42 | Complex |
| `ccStereoModel_Tet::CheckHydrogenSymmetry(int, ccMolecule const&, ccVal const&)` | 83 | Complex |
| `ccStereoModel_Tet::CheckBondTypes(ccMolecule const&)` | 43 | Complex |
| `ccStereoModel_Tet::IsValid() const` | 2 | Trivial/Inline |
| `ccStereoModel_Tet::Dump() const` | 1 | Trivial/Inline |
| `ccStereoModel_Tet::IsCumulene() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccStereoModel_Tet::CheckHydrogenSymmetry(int, ccMolecule const&, ccVal const&)`

- **符号原名**：`__ZN17ccStereoModel_Tet21CheckHydrogenSymmetryEiRK10ccMoleculeRK5ccVal`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：83 行

```asm
0000000000137d2c	sub	sp, sp, #0x60
0000000000137d30	stp	x24, x23, [sp, #0x20]
0000000000137d34	stp	x22, x21, [sp, #0x30]
0000000000137d38	stp	x20, x19, [sp, #0x40]
0000000000137d3c	stp	x29, x30, [sp, #0x50]
0000000000137d40	add	x29, sp, #0x50
0000000000137d44	adrp	x8, 2157 ; 0x9a4000
0000000000137d48	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000137d4c	ldr	x8, [x8]
0000000000137d50	str	x8, [sp, #0x18]
0000000000137d54	ldr	x8, [x3, #0x60]
0000000000137d58	ldrb	w8, [x8, w1, sxtw]
0000000000137d5c	and	w9, w8, #0xf
0000000000137d60	add	w8, w9, w8, lsr #4
0000000000137d64	cmp	w8, #0x2
0000000000137d68	b.lo	0x137e44
0000000000137d6c	mov	x21, x3
0000000000137d70	mov	x20, x2
0000000000137d74	mov	x22, x1
0000000000137d78	mov	x19, x0
0000000000137d7c	mov	x0, x3
0000000000137d80	bl	__ZNK5ccVal27AtomHasIndeterminateValenceEi
0000000000137d84	cbz	w0, 0x137d90
0000000000137d88	stp	xzr, xzr, [sp, #0x8]
0000000000137d8c	b	0x137dc0
0000000000137d90	sxtw	x8, w22
0000000000137d94	ldr	x9, [x21, #0x60]
0000000000137d98	ldrb	w8, [x9, x8]
0000000000137d9c	lsr	w9, w8, #4
0000000000137da0	stp	w9, wzr, [sp, #0x8]
0000000000137da4	str	xzr, [sp, #0x10]
0000000000137da8	cmp	w8, #0x1f
0000000000137dac	b.ls	0x137dc0
0000000000137db0	mov	w8, #0x1
0000000000137db4	strb	w8, [x19, #0x30]
0000000000137db8	str	wzr, [x19, #0x20]
0000000000137dbc	b	0x137e44
0000000000137dc0	mov	x21, #0x0
0000000000137dc4	add	x22, x19, #0x8
0000000000137dc8	add	x23, sp, #0x8
0000000000137dcc	ldr	w1, [x22, x21]
0000000000137dd0	cmn	w1, #0x1
0000000000137dd4	b.eq	0x137e18
0000000000137dd8	ldr	x8, [x20]
0000000000137ddc	ldr	x8, [x8, #0x198]
0000000000137de0	mov	x0, x20
0000000000137de4	blr	x8
0000000000137de8	ldr	w8, [x0, #0x14]
0000000000137dec	cmp	w8, #0x1
0000000000137df0	b.ne	0x137e18
0000000000137df4	ldr	w9, [x0, #0x38]
0000000000137df8	and	x8, x9, #0xffff
0000000000137dfc	ubfx	x9, x9, #16, #16
0000000000137e00	cmp	w9, #0x0
0000000000137e04	ccmp	w8, #0x3, #0x2, eq
0000000000137e08	b.hi	0x137e18
0000000000137e0c	ldr	w9, [x23, x8, lsl #2]
0000000000137e10	add	w9, w9, #0x1
0000000000137e14	str	w9, [x23, x8, lsl #2]
0000000000137e18	add	x21, x21, #0x4
0000000000137e1c	cmp	x21, #0x10
0000000000137e20	b.ne	0x137dcc
0000000000137e24	mov	x8, #0x0
0000000000137e28	add	x9, sp, #0x8
0000000000137e2c	ldr	w10, [x9, x8]
0000000000137e30	cmp	w10, #0x2
0000000000137e34	b.ge	0x137db0
0000000000137e38	add	x8, x8, #0x4
0000000000137e3c	cmp	x8, #0x10
0000000000137e40	b.ne	0x137e2c
0000000000137e44	ldr	x8, [sp, #0x18]
0000000000137e48	adrp	x9, 2157 ; 0x9a4000
0000000000137e4c	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000137e50	ldr	x9, [x9]
0000000000137e54	cmp	x9, x8
0000000000137e58	b.ne	0x137e74
0000000000137e5c	ldp	x29, x30, [sp, #0x50]
0000000000137e60	ldp	x20, x19, [sp, #0x40]
0000000000137e64	ldp	x22, x21, [sp, #0x30]
0000000000137e68	ldp	x24, x23, [sp, #0x20]
0000000000137e6c	add	sp, sp, #0x60
0000000000137e70	ret
0000000000137e74	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
```

### `ccStereoModel_Tet::CheckBondTypes(ccMolecule const&)`

- **符号原名**：`__ZN17ccStereoModel_Tet14CheckBondTypesERK10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：43 行

```asm
0000000000137e78	stp	x24, x23, [sp, #-0x40]!
0000000000137e7c	stp	x22, x21, [sp, #0x10]
0000000000137e80	stp	x20, x19, [sp, #0x20]
0000000000137e84	stp	x29, x30, [sp, #0x30]
0000000000137e88	add	x29, sp, #0x30
0000000000137e8c	mov	x19, x1
0000000000137e90	mov	x20, x0
0000000000137e94	mov	x21, #0x0
0000000000137e98	add	x22, x0, #0x48
0000000000137e9c	mov	w23, #0x1
0000000000137ea0	mov	w24, #0x309
0000000000137ea4	ldr	w1, [x22, x21]
0000000000137ea8	cmn	w1, #0x1
0000000000137eac	b.eq	0x137ef8
0000000000137eb0	ldr	x8, [x19]
0000000000137eb4	ldr	x8, [x8, #0x1a8]
0000000000137eb8	mov	x0, x19
0000000000137ebc	blr	x8
0000000000137ec0	ldr	w8, [x0, #0x1c]
0000000000137ec4	orr	w8, w8, #0x4
0000000000137ec8	cmp	w8, #0x6
0000000000137ecc	b.ne	0x137ee0
0000000000137ed0	ldr	w8, [x20, #0x74]
0000000000137ed4	add	w8, w8, #0x1
0000000000137ed8	str	w8, [x20, #0x74]
0000000000137edc	b	0x137ef8
0000000000137ee0	ldr	w8, [x0, #0x20]
0000000000137ee4	cmp	w8, #0x9
0000000000137ee8	lsl	w8, w23, w8
0000000000137eec	and	w8, w8, w24
0000000000137ef0	ccmp	w8, #0x0, #0x4, ls
0000000000137ef4	b.eq	0x137f08
0000000000137ef8	add	x21, x21, #0x4
0000000000137efc	cmp	x21, #0x10
0000000000137f00	b.ne	0x137ea4
0000000000137f04	b	0x137f10
0000000000137f08	strb	w23, [x20, #0x70]
0000000000137f0c	b	0x137ef8
0000000000137f10	ldp	x29, x30, [sp, #0x30]
0000000000137f14	ldp	x20, x19, [sp, #0x20]
0000000000137f18	ldp	x22, x21, [sp, #0x10]
0000000000137f1c	ldp	x24, x23, [sp], #0x40
0000000000137f20	ret
```

### `ccStereoModel_Tet::GraphicalEnvironment()`

- **符号原名**：`__ZN17ccStereoModel_Tet20GraphicalEnvironmentEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
0000000000136e7c	stp	x24, x23, [sp, #-0x40]!
0000000000136e80	stp	x22, x21, [sp, #0x10]
0000000000136e84	stp	x20, x19, [sp, #0x20]
0000000000136e88	stp	x29, x30, [sp, #0x30]
0000000000136e8c	add	x29, sp, #0x30
0000000000136e90	ldr	x19, [x0, #0x68]
0000000000136e94	cbnz	x19, 0x136ef8
0000000000136e98	mov	x20, x0
0000000000136e9c	mov	w0, #0x230
0000000000136ea0	bl	0x889298 ; symbol stub for: __Znwm
0000000000136ea4	mov	x19, x0
0000000000136ea8	ldr	x21, [x20, #0x28]
0000000000136eac	ldr	x8, [x20]
0000000000136eb0	ldr	x8, [x8, #0x58]
0000000000136eb4	mov	x0, x20
0000000000136eb8	blr	x8
0000000000136ebc	mov	x22, x0
0000000000136ec0	ldr	x23, [x20, #0x38]
0000000000136ec4	ldr	x8, [x20]
0000000000136ec8	ldr	x8, [x8, #0x40]
0000000000136ecc	mov	x0, x20
0000000000136ed0	blr	x8
0000000000136ed4	add	x2, x20, #0x58
0000000000136ed8	add	x4, x20, #0x48
0000000000136edc	mov	x0, x19
0000000000136ee0	mov	x1, x21
0000000000136ee4	mov	x5, x22
0000000000136ee8	mov	x6, x23
0000000000136eec	mov	w7, #0x0
0000000000136ef0	bl	__ZN31ccSp3GraphicalStereoEnvironmentC2ERK10ccMoleculePiS3_S3_bPK10ccRingInfob
0000000000136ef4	str	x19, [x20, #0x68]
0000000000136ef8	mov	x0, x19
0000000000136efc	ldp	x29, x30, [sp, #0x30]
0000000000136f00	ldp	x20, x19, [sp, #0x20]
0000000000136f04	ldp	x22, x21, [sp, #0x10]
0000000000136f08	ldp	x24, x23, [sp], #0x40
0000000000136f0c	ret
0000000000136f10	mov	x20, x0
0000000000136f14	mov	x0, x19
0000000000136f18	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000136f1c	mov	x0, x20
0000000000136f20	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccStereoModel_Tet::IsSubstitUpDown(ccMolecule const&, int, bool)`

- **符号原名**：`__ZN17ccStereoModel_Tet15IsSubstitUpDownERK10ccMoleculeib`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
00000000001361f4	sub	sp, sp, #0x40
00000000001361f8	stp	x22, x21, [sp, #0x10]
00000000001361fc	stp	x20, x19, [sp, #0x20]
0000000000136200	stp	x29, x30, [sp, #0x30]
0000000000136204	add	x29, sp, #0x30
0000000000136208	mov	x19, x3
000000000013620c	mov	x20, x2
0000000000136210	mov	x21, x0
0000000000136214	mov	w8, #0x3
0000000000136218	str	w8, [sp, #0xc]
000000000013621c	strb	wzr, [sp, #0xb]
0000000000136220	mov	x0, x1
0000000000136224	mov	w1, #0x0
0000000000136228	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000013622c	mov	x1, x0
0000000000136230	ldr	x8, [x21]
0000000000136234	ldr	x8, [x8, #0x48]
0000000000136238	add	x2, sp, #0xc
000000000013623c	add	x3, sp, #0xb
0000000000136240	mov	x0, x21
0000000000136244	mov	w4, #0x0
0000000000136248	mov	x5, x20
000000000013624c	mov	x6, x19
0000000000136250	blr	x8
0000000000136254	ldr	w8, [sp, #0xc]
0000000000136258	ldr	w9, [x21, #0x20]
000000000013625c	ldrb	w10, [sp, #0xb]
0000000000136260	tst	w10, #0x1
0000000000136264	ccmp	w8, w9, #0x0, eq
0000000000136268	mov	w8, #0x1
000000000013626c	cinc	w0, w8, ne
0000000000136270	ldp	x29, x30, [sp, #0x30]
0000000000136274	ldp	x20, x19, [sp, #0x20]
0000000000136278	ldp	x22, x21, [sp, #0x10]
000000000013627c	add	sp, sp, #0x40
0000000000136280	ret
```

### `ccStereoModel_Tet::Alpha_AA() const`

- **符号原名**：`__ZNK17ccStereoModel_Tet8Alpha_AAEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
0000000000136568	stp	x22, x21, [sp, #-0x30]!
000000000013656c	stp	x20, x19, [sp, #0x10]
0000000000136570	stp	x29, x30, [sp, #0x20]
0000000000136574	add	x29, sp, #0x20
0000000000136578	mov	x20, x0
000000000013657c	mov	x19, x8
0000000000136580	mov	x0, x8
0000000000136584	mov	w1, #-0x1
0000000000136588	bl	__ZN5ccSetC1Ei
000000000013658c	mov	x21, #0x0
0000000000136590	add	x20, x20, #0x8
0000000000136594	ldr	w1, [x20, x21]
0000000000136598	cmn	w1, #0x1
000000000013659c	b.eq	0x1365ac
00000000001365a0	mov	x0, x19
00000000001365a4	mov	w2, #0x1
00000000001365a8	bl	__ZN5ccSet6SetMemEib
00000000001365ac	add	x21, x21, #0x4
00000000001365b0	cmp	x21, #0x10
00000000001365b4	b.ne	0x136594
00000000001365b8	ldp	x29, x30, [sp, #0x20]
00000000001365bc	ldp	x20, x19, [sp, #0x10]
00000000001365c0	ldp	x22, x21, [sp], #0x30
00000000001365c4	ret
00000000001365c8	mov	x20, x0
00000000001365cc	mov	x0, x19
00000000001365d0	bl	__ZN5ccSetD1Ev
00000000001365d4	mov	x0, x20
00000000001365d8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccStereoModel_Tet::Alpha_AB() const`

- **符号原名**：`__ZNK17ccStereoModel_Tet8Alpha_ABEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
00000000001365dc	stp	x22, x21, [sp, #-0x30]!
00000000001365e0	stp	x20, x19, [sp, #0x10]
00000000001365e4	stp	x29, x30, [sp, #0x20]
00000000001365e8	add	x29, sp, #0x20
00000000001365ec	mov	x20, x0
00000000001365f0	mov	x19, x8
00000000001365f4	mov	x0, x8
00000000001365f8	mov	w1, #-0x1
00000000001365fc	bl	__ZN5ccSetC1Ei
0000000000136600	mov	x21, #0x0
0000000000136604	add	x20, x20, #0x48
0000000000136608	ldr	w1, [x20, x21]
000000000013660c	cmn	w1, #0x1
0000000000136610	b.eq	0x136620
0000000000136614	mov	x0, x19
0000000000136618	mov	w2, #0x1
000000000013661c	bl	__ZN5ccSet6SetMemEib
0000000000136620	add	x21, x21, #0x4
0000000000136624	cmp	x21, #0x10
0000000000136628	b.ne	0x136608
000000000013662c	ldp	x29, x30, [sp, #0x20]
0000000000136630	ldp	x20, x19, [sp, #0x10]
0000000000136634	ldp	x22, x21, [sp], #0x30
0000000000136638	ret
000000000013663c	mov	x20, x0
0000000000136640	mov	x0, x19
0000000000136644	bl	__ZN5ccSetD1Ev
0000000000136648	mov	x0, x20
000000000013664c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccStereoModel_Tet::Swap(int, int)`

- **符号原名**：`__ZN17ccStereoModel_Tet4SwapEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
0000000000136284	cmp	w1, w2
0000000000136288	b.eq	0x1362dc
000000000013628c	add	x8, x0, #0x58
0000000000136290	ldr	w9, [x8, w1, sxtw #2]
0000000000136294	ldr	w10, [x8, w2, sxtw #2]
0000000000136298	str	w10, [x8, w1, sxtw #2]
000000000013629c	str	w9, [x8, w2, sxtw #2]
00000000001362a0	add	x8, x0, #0x8
00000000001362a4	ldr	w9, [x8, w1, sxtw #2]
00000000001362a8	ldr	w10, [x8, w2, sxtw #2]
00000000001362ac	str	w10, [x8, w1, sxtw #2]
00000000001362b0	str	w9, [x8, w2, sxtw #2]
00000000001362b4	add	x8, x0, #0x48
00000000001362b8	ldr	w9, [x8, w1, sxtw #2]
00000000001362bc	ldr	w10, [x8, w2, sxtw #2]
00000000001362c0	str	w10, [x8, w1, sxtw #2]
00000000001362c4	str	w9, [x8, w2, sxtw #2]
00000000001362c8	ldr	w8, [x0, #0x20]
00000000001362cc	cmp	w8, #0x1
00000000001362d0	mov	w8, #0x1
00000000001362d4	cinc	w8, w8, eq
00000000001362d8	str	w8, [x0, #0x20]
00000000001362dc	ret
```

### `ccStereoModel_Tet::~ccStereoModel_Tet()`

- **符号原名**：`__ZN17ccStereoModel_TetD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
0000000000136124	stp	x20, x19, [sp, #-0x20]!
0000000000136128	stp	x29, x30, [sp, #0x10]
000000000013612c	add	x29, sp, #0x10
0000000000136130	mov	x19, x0
0000000000136134	adrp	x8, 2187 ; 0x9c1000
0000000000136138	add	x8, x8, #0x2b0
000000000013613c	str	x8, [x0], #0x68
0000000000136140	bl	__Z13DeleteAndNullI31ccSp3GraphicalStereoEnvironmentEvRPT_
0000000000136144	adrp	x8, 2187 ; 0x9c1000
0000000000136148	add	x8, x8, #0x320
000000000013614c	str	x8, [x19]
0000000000136150	ldr	x0, [x19, #0x40]
0000000000136154	cbz	x0, 0x136164
0000000000136158	ldr	x8, [x0]
000000000013615c	ldr	x8, [x8, #0x8]
0000000000136160	blr	x8
0000000000136164	str	xzr, [x19, #0x40]
0000000000136168	mov	x0, x19
000000000013616c	ldp	x29, x30, [sp, #0x10]
0000000000136170	ldp	x20, x19, [sp], #0x20
0000000000136174	ret
```

### `ccStereoModel_Tet::Cycle(int, int)`

- **符号原名**：`__ZN17ccStereoModel_Tet5CycleEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
0000000000136538	mov	x8, x2
000000000013653c	mov	x2, #0x0
0000000000136540	add	x9, x0, x2, lsl #2
0000000000136544	ldr	w9, [x9, #0x8]
0000000000136548	cmp	w9, w8
000000000013654c	b.eq	0x13655c
0000000000136550	add	x2, x2, #0x1
0000000000136554	cmp	x2, #0x4
0000000000136558	b.ne	0x136540
000000000013655c	ldr	x8, [x0]
0000000000136560	ldr	x3, [x8, #0x10]
0000000000136564	br	x3
```

