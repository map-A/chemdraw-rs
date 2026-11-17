# 类反汇编规范：`RD_BridgeCongestionEnvironment`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `RD_BridgeCongestionEnvironment::RD_BridgeCongestionEnvironment(SDG&, int, ccRingTransit&, int, int, ccSet const&, ccSet const&, double, double)` | 208 | Complex |
| `RD_BridgeCongestionEnvironment::RD_BridgeCongestionEnvironment(SDG&, int, ccRingTransit&, int, int, ccSet const&, ccSet const&, double, double)` | 1 | Trivial/Inline |
| `RD_BridgeCongestionEnvironment::ComputeCongestion(int&)` | 94 | Complex |
| `RD_BridgeCongestionEnvironment::IsSymmetric() const` | 123 | Complex |
| `RD_BridgeCongestionEnvironment::~RD_BridgeCongestionEnvironment()` | 18 | Medium |
| `RD_BridgeCongestionEnvironment::IsCongested() const` | 41 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `RD_BridgeCongestionEnvironment::RD_BridgeCongestionEnvironment(SDG&, int, ccRingTransit&, int, int, ccSet const&, ccSet const&, double, double)`

- **符号原名**：`__ZN30RD_BridgeCongestionEnvironmentC2ER3SDGiR13ccRingTransitiiRK5ccSetS6_dd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：208 行

```asm
00000000001f2800	sub	sp, sp, #0x100
00000000001f2804	stp	d9, d8, [sp, #0x90]
00000000001f2808	stp	x28, x27, [sp, #0xa0]
00000000001f280c	stp	x26, x25, [sp, #0xb0]
00000000001f2810	stp	x24, x23, [sp, #0xc0]
00000000001f2814	stp	x22, x21, [sp, #0xd0]
00000000001f2818	stp	x20, x19, [sp, #0xe0]
00000000001f281c	stp	x29, x30, [sp, #0xf0]
00000000001f2820	add	x29, sp, #0xf0
00000000001f2824	mov	x22, x7
00000000001f2828	mov	x20, x6
00000000001f282c	mov	x25, x5
00000000001f2830	str	w4, [sp, #0x2c]
00000000001f2834	mov	x23, x2
00000000001f2838	fmov	d8, d1
00000000001f283c	fmov	d9, d0
00000000001f2840	mov	x28, x1
00000000001f2844	mov	x19, x0
00000000001f2848	str	w2, [x0]
00000000001f284c	str	x3, [x0, #0x8]
00000000001f2850	movi.2d	v0, #0000000000000000
00000000001f2854	mov	x26, x0
00000000001f2858	str	q0, [x26, #0x10]!
00000000001f285c	mov	x27, x0
00000000001f2860	str	q0, [x27, #0x20]!
00000000001f2864	add	x24, x0, #0x30
00000000001f2868	ldr	x8, [x1, #0x58]
00000000001f286c	ldr	x8, [x8, #0x420]
00000000001f2870	ldr	x21, [x8, w2, sxtw #3]
00000000001f2874	ldr	w0, [x21, #0x54]
00000000001f2878	tbz	w0, #0x1f, 0x1f2888
00000000001f287c	mov	x0, x21
00000000001f2880	bl	__ZNK5ccSet14CountTotalBitsEv
00000000001f2884	str	w0, [x21, #0x54]
00000000001f2888	sxtw	x1, w0
00000000001f288c	mov	x0, x24
00000000001f2890	bl	__ZNSt3__16vectorI9ccPoint2DNS_9allocatorIS1_EEEC2Em
00000000001f2894	ldr	w0, [x20, #0x54]
00000000001f2898	str	x24, [sp, #0x20]
00000000001f289c	tbz	w0, #0x1f, 0x1f28ac
00000000001f28a0	mov	x0, x20
00000000001f28a4	bl	__ZNK5ccSet14CountTotalBitsEv
00000000001f28a8	str	w0, [x20, #0x54]
00000000001f28ac	add	w8, w0, #0x2
00000000001f28b0	str	w8, [x19, #0x48]
00000000001f28b4	str	d9, [x19, #0x50]
00000000001f28b8	str	x20, [x19, #0x58]
00000000001f28bc	add	x21, x19, #0x60
00000000001f28c0	mov	x0, x21
00000000001f28c4	mov	x1, x22
00000000001f28c8	bl	__ZN5ccSetC1ERKS_
00000000001f28cc	ldr	w8, [sp, #0x2c]
00000000001f28d0	stp	w8, w25, [x19, #0xb8]
00000000001f28d4	str	xzr, [x19, #0xc0]
00000000001f28d8	str	wzr, [x19, #0xc8]
00000000001f28dc	add	x8, sp, #0x30
00000000001f28e0	mov	x0, x20
00000000001f28e4	mov	x1, x22
00000000001f28e8	bl	__ZNK5ccSetorERKS_
00000000001f28ec	add	x0, sp, #0x30
00000000001f28f0	bl	__ZNK5ccSet7LastMemEv
00000000001f28f4	add	x22, x19, #0xd0
00000000001f28f8	add	w8, w0, #0x1
00000000001f28fc	sxtw	x1, w8
00000000001f2900	mov	x0, x22
00000000001f2904	bl	__ZNSt3__16vectorI9ccPoint2DNS_9allocatorIS1_EEEC2Em
00000000001f2908	add	x0, sp, #0x30
00000000001f290c	bl	__ZN5ccSetD1Ev
00000000001f2910	adrp	x8, 1901 ; 0x95f000
00000000001f2914	ldr	q0, [x8, #0x410]
00000000001f2918	mov	x20, x19
00000000001f291c	str	q0, [x20, #0xe8]!
00000000001f2920	stp	xzr, xzr, [x20, #0x10]
00000000001f2924	mov	x8, #0x3ff0000000000000
00000000001f2928	str	x8, [x20, #0x20]
00000000001f292c	mov	x24, x20
00000000001f2930	str	xzr, [x24, #0x28]!
00000000001f2934	stp	xzr, x28, [x20, #0x30]
00000000001f2938	ldur	w1, [x20, #-0x30]
00000000001f293c	add	x8, sp, #0x30
00000000001f2940	mov	x0, x28
00000000001f2944	bl	__ZNK3SDG6GetVXYEi
00000000001f2948	ldr	q0, [sp, #0x30]
00000000001f294c	str	q0, [x26]
00000000001f2950	ldr	x0, [x19, #0x120]
00000000001f2954	ldr	w1, [x19, #0xbc]
00000000001f2958	add	x8, sp, #0x30
00000000001f295c	bl	__ZNK3SDG6GetVXYEi
00000000001f2960	ldr	q0, [sp, #0x30]
00000000001f2964	str	q0, [x27]
00000000001f2968	fcmp	d8, #0.0
00000000001f296c	b.eq	0x1f29c0
00000000001f2970	add	x0, x20, #0x8
00000000001f2974	ldr	q0, [x26]
00000000001f2978	ldr	q1, [x27]
00000000001f297c	fadd.2d	v0, v0, v1
00000000001f2980	fmov.2d	v1, #0.50000000
00000000001f2984	str	q1, [sp, #0x10]
00000000001f2988	fmul.2d	v0, v0, v1
00000000001f298c	ldr	q1, [x24]
00000000001f2990	fsub.2d	v0, v1, v0
00000000001f2994	str	q0, [x24]
00000000001f2998	fmov	d0, d8
00000000001f299c	bl	__ZN2cs16MatrixTemplate2DIdE6RotateEd
00000000001f29a0	ldr	q0, [x26]
00000000001f29a4	ldr	q1, [x27]
00000000001f29a8	fadd.2d	v0, v0, v1
00000000001f29ac	ldr	q1, [sp, #0x10]
00000000001f29b0	fmul.2d	v0, v0, v1
00000000001f29b4	ldr	q1, [x24]
00000000001f29b8	fadd.2d	v0, v0, v1
00000000001f29bc	str	q0, [x24]
00000000001f29c0	ldr	x0, [x19, #0x120]
00000000001f29c4	ldr	w3, [x19, #0x48]
00000000001f29c8	ldr	d0, [x19, #0x50]
00000000001f29cc	ldr	w8, [sp, #0x2c]
00000000001f29d0	stp	w8, w25, [sp, #0x8]
00000000001f29d4	stp	w23, w3, [sp]
00000000001f29d8	mov	x1, x26
00000000001f29dc	mov	x2, x27
00000000001f29e0	mov	w4, #0x2
00000000001f29e4	ldr	x5, [sp, #0x20]
00000000001f29e8	mov	x6, x20
00000000001f29ec	mov	x7, #0x0
00000000001f29f0	bl	__ZN3SDG14RD_OpenPolygonERK9ccPoint2DS2_idN2cs8CW_SenseERNSt3__16vectorIS0_NS5_9allocatorIS0_EEEEPdPNS6_I8ccSectorNS7_ISC_EEEEiiii
00000000001f29f4	ldr	x0, [x19, #0x8]
00000000001f29f8	ldr	w1, [x19, #0xbc]
00000000001f29fc	bl	__ZN13ccRingTransit6MoveToEi
00000000001f2a00	ldr	w8, [x19, #0x48]
00000000001f2a04	cmp	w8, #0x3
00000000001f2a08	b.lt	0x1f2a60
00000000001f2a0c	mov	x20, #0x0
00000000001f2a10	mov	w23, #0x2
00000000001f2a14	ldr	x0, [x19, #0x8]
00000000001f2a18	bl	__ZN13ccRingTransit7AdvanceEv
00000000001f2a1c	ldr	x8, [x19, #0x30]
00000000001f2a20	add	x8, x8, x20
00000000001f2a24	ldp	d0, d1, [x8, #0x20]
00000000001f2a28	ldr	x8, [x19, #0x8]
00000000001f2a2c	ldrsw	x8, [x8, #0x14]
00000000001f2a30	ldr	x9, [x19, #0xd0]
00000000001f2a34	ldp	q2, q3, [x19, #0xf0]
00000000001f2a38	fmul.2d	v1, v3, v1[0]
00000000001f2a3c	fmla.2d	v1, v2, v0[0]
00000000001f2a40	ldr	q0, [x19, #0x110]
00000000001f2a44	fadd.2d	v0, v0, v1
00000000001f2a48	str	q0, [x9, x8, lsl #4]
00000000001f2a4c	add	x23, x23, #0x1
00000000001f2a50	ldrsw	x8, [x19, #0x48]
00000000001f2a54	add	x20, x20, #0x10
00000000001f2a58	cmp	x23, x8
00000000001f2a5c	b.lt	0x1f2a14
00000000001f2a60	mov	x0, x21
00000000001f2a64	mov	w1, #-0x1
00000000001f2a68	bl	__ZNK5ccSet7NextMemEi
00000000001f2a6c	mov	x20, x0
00000000001f2a70	cmn	w20, #0x1
00000000001f2a74	b.eq	0x1f2aa8
00000000001f2a78	ldr	x0, [x19, #0x120]
00000000001f2a7c	add	x8, sp, #0x30
00000000001f2a80	mov	x1, x20
00000000001f2a84	bl	__ZNK3SDG6GetVXYEi
00000000001f2a88	ldr	x8, [x22]
00000000001f2a8c	ldr	q0, [sp, #0x30]
00000000001f2a90	str	q0, [x8, w20, sxtw #4]
00000000001f2a94	mov	x0, x21
00000000001f2a98	mov	x1, x20
00000000001f2a9c	bl	__ZNK5ccSet7NextMemEi
00000000001f2aa0	mov	x20, x0
00000000001f2aa4	b	0x1f2a70
00000000001f2aa8	mov	x0, x19
00000000001f2aac	ldp	x29, x30, [sp, #0xf0]
00000000001f2ab0	ldp	x20, x19, [sp, #0xe0]
00000000001f2ab4	ldp	x22, x21, [sp, #0xd0]
00000000001f2ab8	ldp	x24, x23, [sp, #0xc0]
00000000001f2abc	ldp	x26, x25, [sp, #0xb0]
00000000001f2ac0	ldp	x28, x27, [sp, #0xa0]
00000000001f2ac4	ldp	d9, d8, [sp, #0x90]
00000000001f2ac8	add	sp, sp, #0x100
00000000001f2acc	ret
00000000001f2ad0	b	0x1f2b08
00000000001f2ad4	b	0x1f2b08
00000000001f2ad8	b	0x1f2b08
00000000001f2adc	mov	x20, x0
00000000001f2ae0	b	0x1f2b1c
00000000001f2ae4	mov	x20, x0
00000000001f2ae8	b	0x1f2b24
00000000001f2aec	b	0x1f2b08
00000000001f2af0	mov	x20, x0
00000000001f2af4	add	x0, sp, #0x30
00000000001f2af8	bl	__ZN5ccSetD1Ev
00000000001f2afc	b	0x1f2b1c
00000000001f2b00	b	0x1f2b08
00000000001f2b04	b	0x1f2b08
00000000001f2b08	mov	x20, x0
00000000001f2b0c	ldr	x0, [x22]
00000000001f2b10	cbz	x0, 0x1f2b1c
00000000001f2b14	str	x0, [x19, #0xd8]
00000000001f2b18	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001f2b1c	mov	x0, x21
00000000001f2b20	bl	__ZN5ccSetD1Ev
00000000001f2b24	ldr	x8, [sp, #0x20]
00000000001f2b28	ldr	x0, [x8]
00000000001f2b2c	cbz	x0, 0x1f2b38
00000000001f2b30	str	x0, [x19, #0x38]
00000000001f2b34	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001f2b38	mov	x0, x20
00000000001f2b3c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `RD_BridgeCongestionEnvironment::IsSymmetric() const`

- **符号原名**：`__ZNK30RD_BridgeCongestionEnvironment11IsSymmetricEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：123 行

```asm
00000000001f2d2c	sub	sp, sp, #0x60
00000000001f2d30	stp	d9, d8, [sp, #0x20]
00000000001f2d34	stp	x22, x21, [sp, #0x30]
00000000001f2d38	stp	x20, x19, [sp, #0x40]
00000000001f2d3c	stp	x29, x30, [sp, #0x50]
00000000001f2d40	add	x29, sp, #0x50
00000000001f2d44	mov	x19, x0
00000000001f2d48	ldr	x8, [x0, #0x120]
00000000001f2d4c	ldr	x0, [x8, #0x28]
00000000001f2d50	ldp	w1, w2, [x19, #0xb8]
00000000001f2d54	bl	__Z10ccFindBondRK10ccMoleculeii
00000000001f2d58	cmn	w0, #0x1
00000000001f2d5c	b.eq	0x1f2d68
00000000001f2d60	mov	w0, #0x1
00000000001f2d64	b	0x1f2ee8
00000000001f2d68	ldr	x0, [x19, #0x8]
00000000001f2d6c	ldr	w21, [x0, #0x14]
00000000001f2d70	ldr	w1, [x19, #0xb8]
00000000001f2d74	bl	__ZN13ccRingTransit6MoveToEi
00000000001f2d78	ldr	x0, [x19, #0x8]
00000000001f2d7c	ldr	w22, [x0, #0x18]
00000000001f2d80	ldr	w1, [x19, #0xbc]
00000000001f2d84	bl	__ZN13ccRingTransit6MoveToEi
00000000001f2d88	ldr	x0, [x19, #0x8]
00000000001f2d8c	ldr	w20, [x0, #0x10]
00000000001f2d90	mov	x1, x21
00000000001f2d94	bl	__ZN13ccRingTransit6MoveToEi
00000000001f2d98	ldr	x0, [x19, #0x120]
00000000001f2d9c	ldr	w2, [x19, #0xb8]
00000000001f2da0	mov	x1, x22
00000000001f2da4	bl	__ZNK3SDG11AtoA_AngleVEii
00000000001f2da8	adrp	x8, 1894 ; 0x958000
00000000001f2dac	ldr	d8, [x8, #0x3c8]
00000000001f2db0	fcmp	d0, d8
00000000001f2db4	b.lt	0x1f2dd4
00000000001f2db8	adrp	x8, 1894 ; 0x958000
00000000001f2dbc	ldr	d1, [x8, #0x3d8]
00000000001f2dc0	fadd	d0, d0, d1
00000000001f2dc4	fcmp	d0, d8
00000000001f2dc8	b.ge	0x1f2dc0
00000000001f2dcc	b	0x1f2dd4
00000000001f2dd0	fadd	d0, d0, d8
00000000001f2dd4	fcmp	d0, #0.0
00000000001f2dd8	b.mi	0x1f2dd0
00000000001f2ddc	str	d0, [sp, #0x10]
00000000001f2de0	ldr	x0, [x19, #0x120]
00000000001f2de4	ldp	w1, w2, [x19, #0xb8]
00000000001f2de8	bl	__ZNK3SDG11AtoA_AngleVEii
00000000001f2dec	fcmp	d0, d8
00000000001f2df0	b.lt	0x1f2e10
00000000001f2df4	adrp	x8, 1894 ; 0x958000
00000000001f2df8	ldr	d1, [x8, #0x3d8]
00000000001f2dfc	fadd	d0, d0, d1
00000000001f2e00	fcmp	d0, d8
00000000001f2e04	b.ge	0x1f2dfc
00000000001f2e08	b	0x1f2e10
00000000001f2e0c	fadd	d0, d0, d8
00000000001f2e10	fcmp	d0, #0.0
00000000001f2e14	b.mi	0x1f2e0c
00000000001f2e18	str	d0, [sp, #0x8]
00000000001f2e1c	add	x8, sp, #0x18
00000000001f2e20	add	x0, sp, #0x10
00000000001f2e24	add	x1, sp, #0x8
00000000001f2e28	mov	x2, #0x0
00000000001f2e2c	bl	__ZN7ccAngle10SeparationERKS_S1_Pb
00000000001f2e30	ldr	x0, [x19, #0x120]
00000000001f2e34	ldp	w2, w1, [x19, #0xb8]
00000000001f2e38	bl	__ZNK3SDG11AtoA_AngleVEii
00000000001f2e3c	fcmp	d0, d8
00000000001f2e40	b.lt	0x1f2e60
00000000001f2e44	adrp	x8, 1894 ; 0x958000
00000000001f2e48	ldr	d1, [x8, #0x3d8]
00000000001f2e4c	fadd	d0, d0, d1
00000000001f2e50	fcmp	d0, d8
00000000001f2e54	b.ge	0x1f2e4c
00000000001f2e58	b	0x1f2e60
00000000001f2e5c	fadd	d0, d0, d8
00000000001f2e60	fcmp	d0, #0.0
00000000001f2e64	b.mi	0x1f2e5c
00000000001f2e68	str	d0, [sp, #0x8]
00000000001f2e6c	ldr	x0, [x19, #0x120]
00000000001f2e70	ldr	w2, [x19, #0xbc]
00000000001f2e74	mov	x1, x20
00000000001f2e78	bl	__ZNK3SDG11AtoA_AngleVEii
00000000001f2e7c	fcmp	d0, d8
00000000001f2e80	b.lt	0x1f2ea0
00000000001f2e84	adrp	x8, 1894 ; 0x958000
00000000001f2e88	ldr	d1, [x8, #0x3d8]
00000000001f2e8c	fadd	d0, d0, d1
00000000001f2e90	fcmp	d0, d8
00000000001f2e94	b.ge	0x1f2e8c
00000000001f2e98	b	0x1f2ea0
00000000001f2e9c	fadd	d0, d0, d8
00000000001f2ea0	fcmp	d0, #0.0
00000000001f2ea4	b.mi	0x1f2e9c
00000000001f2ea8	str	d0, [sp]
00000000001f2eac	add	x8, sp, #0x10
00000000001f2eb0	add	x0, sp, #0x8
00000000001f2eb4	mov	x1, sp
00000000001f2eb8	mov	x2, #0x0
00000000001f2ebc	bl	__ZN7ccAngle10SeparationERKS_S1_Pb
00000000001f2ec0	add	x8, sp, #0x8
00000000001f2ec4	add	x0, sp, #0x18
00000000001f2ec8	add	x1, sp, #0x10
00000000001f2ecc	mov	x2, #0x0
00000000001f2ed0	bl	__ZN7ccAngle10SeparationERKS_S1_Pb
00000000001f2ed4	ldr	d0, [sp, #0x8]
00000000001f2ed8	adrp	x8, 1901 ; 0x95f000
00000000001f2edc	ldr	d1, [x8, #0x3f8]
00000000001f2ee0	fcmp	d0, d1
00000000001f2ee4	cset	w0, mi
00000000001f2ee8	ldp	x29, x30, [sp, #0x50]
00000000001f2eec	ldp	x20, x19, [sp, #0x40]
00000000001f2ef0	ldp	x22, x21, [sp, #0x30]
00000000001f2ef4	ldp	d9, d8, [sp, #0x20]
00000000001f2ef8	add	sp, sp, #0x60
00000000001f2efc	ret
00000000001f2f00	bl	0x888b00 ; symbol stub for: __Unwind_Resume
00000000001f2f04	bl	0x888b00 ; symbol stub for: __Unwind_Resume
00000000001f2f08	bl	0x888b00 ; symbol stub for: __Unwind_Resume
00000000001f2f0c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
00000000001f2f10	bl	0x888b00 ; symbol stub for: __Unwind_Resume
00000000001f2f14	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `RD_BridgeCongestionEnvironment::ComputeCongestion(int&)`

- **符号原名**：`__ZN30RD_BridgeCongestionEnvironment17ComputeCongestionERi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：94 行

```asm
00000000001f2bb4	stp	d9, d8, [sp, #-0x40]!
00000000001f2bb8	stp	x22, x21, [sp, #0x10]
00000000001f2bbc	stp	x20, x19, [sp, #0x20]
00000000001f2bc0	stp	x29, x30, [sp, #0x30]
00000000001f2bc4	add	x29, sp, #0x30
00000000001f2bc8	sub	sp, sp, #0x210
00000000001f2bcc	mov	x19, x1
00000000001f2bd0	mov	x20, x0
00000000001f2bd4	ldr	w0, [x0, #0xb8]
00000000001f2bd8	ldr	w1, [x20, #0xbc]
00000000001f2bdc	sub	x8, x29, #0x88
00000000001f2be0	bl	__Z9ccMakeSetii
00000000001f2be4	add	x21, x20, #0x60
00000000001f2be8	sub	x8, x29, #0xe0
00000000001f2bec	sub	x1, x29, #0x88
00000000001f2bf0	mov	x0, x21
00000000001f2bf4	bl	__ZNK5ccSetmiERKS_
00000000001f2bf8	ldr	x8, [x20, #0x120]
00000000001f2bfc	ldr	x0, [x8, #0x30]
00000000001f2c00	add	x8, sp, #0x108
00000000001f2c04	mov	x1, x21
00000000001f2c08	bl	__ZNK5ccAdj12JoiningBondsERK5ccSet
00000000001f2c0c	ldr	x8, [x20, #0x120]
00000000001f2c10	ldr	x21, [x8, #0x30]
00000000001f2c14	ldr	x0, [x20, #0x58]
00000000001f2c18	mov	x8, sp
00000000001f2c1c	sub	x1, x29, #0x88
00000000001f2c20	bl	__ZNK5ccSetorERKS_
00000000001f2c24	add	x8, sp, #0x58
00000000001f2c28	mov	x1, sp
00000000001f2c2c	mov	x0, x21
00000000001f2c30	bl	__ZNK5ccAdj12JoiningBondsERK5ccSet
00000000001f2c34	add	x8, sp, #0xb0
00000000001f2c38	add	x0, sp, #0x58
00000000001f2c3c	add	x1, sp, #0x108
00000000001f2c40	bl	__ZNK5ccSetmiERKS_
00000000001f2c44	add	x0, sp, #0x58
00000000001f2c48	bl	__ZN5ccSetD1Ev
00000000001f2c4c	mov	x0, sp
00000000001f2c50	bl	__ZN5ccSetD1Ev
00000000001f2c54	mov	x5, x20
00000000001f2c58	str	wzr, [x5, #0xc8]!
00000000001f2c5c	ldr	x0, [x5, #0x58]
00000000001f2c60	add	x2, x5, #0x8
00000000001f2c64	add	x1, sp, #0xb0
00000000001f2c68	add	x3, sp, #0x108
00000000001f2c6c	fmov	d0, #3.00000000
00000000001f2c70	mov	x4, x2
00000000001f2c74	mov	x6, #0x0
00000000001f2c78	mov	w7, #0x1
00000000001f2c7c	bl	__ZNK3SDG12Potential_BBERK5ccSetRKNSt3__16vectorI9ccPoint2DNS3_9allocatorIS5_EEEES2_SA_dRiPNS4_I13OverlapPacketNS6_ISC_EEEEb
00000000001f2c80	fmov	d8, d0
00000000001f2c84	str	d0, [x20, #0xc0]
00000000001f2c88	ldr	w8, [x20, #0xc8]
00000000001f2c8c	str	w8, [x19]
00000000001f2c90	add	x0, sp, #0xb0
00000000001f2c94	bl	__ZN5ccSetD1Ev
00000000001f2c98	add	x0, sp, #0x108
00000000001f2c9c	bl	__ZN5ccSetD1Ev
00000000001f2ca0	sub	x0, x29, #0xe0
00000000001f2ca4	bl	__ZN5ccSetD1Ev
00000000001f2ca8	sub	x0, x29, #0x88
00000000001f2cac	bl	__ZN5ccSetD1Ev
00000000001f2cb0	fmov	d0, d8
00000000001f2cb4	add	sp, sp, #0x210
00000000001f2cb8	ldp	x29, x30, [sp, #0x30]
00000000001f2cbc	ldp	x20, x19, [sp, #0x20]
00000000001f2cc0	ldp	x22, x21, [sp, #0x10]
00000000001f2cc4	ldp	d9, d8, [sp], #0x40
00000000001f2cc8	ret
00000000001f2ccc	mov	x19, x0
00000000001f2cd0	add	x0, sp, #0xb0
00000000001f2cd4	b	0x1f2cf0
00000000001f2cd8	mov	x19, x0
00000000001f2cdc	add	x0, sp, #0x58
00000000001f2ce0	bl	__ZN5ccSetD1Ev
00000000001f2ce4	b	0x1f2cec
00000000001f2ce8	mov	x19, x0
00000000001f2cec	mov	x0, sp
00000000001f2cf0	bl	__ZN5ccSetD1Ev
00000000001f2cf4	b	0x1f2cfc
00000000001f2cf8	mov	x19, x0
00000000001f2cfc	add	x0, sp, #0x108
00000000001f2d00	bl	__ZN5ccSetD1Ev
00000000001f2d04	b	0x1f2d0c
00000000001f2d08	mov	x19, x0
00000000001f2d0c	sub	x0, x29, #0xe0
00000000001f2d10	bl	__ZN5ccSetD1Ev
00000000001f2d14	sub	x0, x29, #0x88
00000000001f2d18	bl	__ZN5ccSetD1Ev
00000000001f2d1c	mov	x0, x19
00000000001f2d20	bl	0x888b00 ; symbol stub for: __Unwind_Resume
00000000001f2d24	mov	x19, x0
00000000001f2d28	b	0x1f2d14
```

### `RD_BridgeCongestionEnvironment::IsCongested() const`

- **符号原名**：`__ZNK30RD_BridgeCongestionEnvironment11IsCongestedEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：41 行

```asm
00000000001f410c	stp	x20, x19, [sp, #-0x20]!
00000000001f4110	stp	x29, x30, [sp, #0x10]
00000000001f4114	add	x29, sp, #0x10
00000000001f4118	ldr	d0, [x0, #0xc0]
00000000001f411c	fmov	d1, #20.00000000
00000000001f4120	fcmp	d0, d1
00000000001f4124	b.le	0x1f4198
00000000001f4128	mov	x19, x0
00000000001f412c	ldr	w8, [x0, #0x48]
00000000001f4130	cmp	w8, #0x7
00000000001f4134	b.lt	0x1f41a0
00000000001f4138	ldr	x8, [x19, #0x120]
00000000001f413c	ldr	x9, [x8, #0x58]
00000000001f4140	ldrsw	x10, [x19]
00000000001f4144	ldr	x9, [x9, #0x420]
00000000001f4148	ldr	x20, [x9, x10, lsl #3]
00000000001f414c	ldr	w0, [x20, #0x54]
00000000001f4150	tbz	w0, #0x1f, 0x1f4164
00000000001f4154	mov	x0, x20
00000000001f4158	bl	__ZNK5ccSet14CountTotalBitsEv
00000000001f415c	str	w0, [x20, #0x54]
00000000001f4160	ldr	x8, [x19, #0x120]
00000000001f4164	mov	w9, #0x11e0
00000000001f4168	ldrb	w8, [x8, x9]
00000000001f416c	mov	w9, #0x869f
00000000001f4170	movk	w9, #0x1, lsl #16
00000000001f4174	mov	w10, #0x8
00000000001f4178	cmp	w8, #0x0
00000000001f417c	csel	w8, w10, w9, eq
00000000001f4180	cmp	w0, w8
00000000001f4184	b.le	0x1f41a0
00000000001f4188	ldr	w8, [x19, #0xc8]
00000000001f418c	cmp	w8, #0x0
00000000001f4190	cset	w0, gt
00000000001f4194	b	0x1f41a4
00000000001f4198	mov	w0, #0x0
00000000001f419c	b	0x1f41a4
00000000001f41a0	mov	w0, #0x1
00000000001f41a4	ldp	x29, x30, [sp, #0x10]
00000000001f41a8	ldp	x20, x19, [sp], #0x20
00000000001f41ac	ret
```

### `RD_BridgeCongestionEnvironment::~RD_BridgeCongestionEnvironment()`

- **符号原名**：`__ZN30RD_BridgeCongestionEnvironmentD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
00000000001f3e78	stp	x20, x19, [sp, #-0x20]!
00000000001f3e7c	stp	x29, x30, [sp, #0x10]
00000000001f3e80	add	x29, sp, #0x10
00000000001f3e84	mov	x19, x0
00000000001f3e88	ldr	x0, [x0, #0xd0]
00000000001f3e8c	cbz	x0, 0x1f3e98
00000000001f3e90	str	x0, [x19, #0xd8]
00000000001f3e94	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001f3e98	add	x0, x19, #0x60
00000000001f3e9c	bl	__ZN5ccSetD1Ev
00000000001f3ea0	ldr	x0, [x19, #0x30]
00000000001f3ea4	cbz	x0, 0x1f3eb0
00000000001f3ea8	str	x0, [x19, #0x38]
00000000001f3eac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001f3eb0	mov	x0, x19
00000000001f3eb4	ldp	x29, x30, [sp, #0x10]
00000000001f3eb8	ldp	x20, x19, [sp], #0x20
00000000001f3ebc	ret
```

