# 类反汇编规范：`DocScale`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：23

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `DocScale::DocScale(DocScale const&)` | 13 | Medium |
| `DocScale::DocScale(DocScale const&)` | 13 | Medium |
| `DocScale::DocScale(DocScale const*)` | 13 | Medium |
| `DocScale::DocScale(DocScale const*)` | 13 | Medium |
| `DocScale::CurToInternYCoord(double) const` | 7 | Medium |
| `DocScale::CurToInternXCoord(double) const` | 7 | Medium |
| `DocScale::ScaledCurToInternDistance(int) const` | 28 | Medium |
| `DocScale::InternToCurYCoord(double) const` | 16 | Medium |
| `DocScale::InternToCurXCoord(double) const` | 16 | Medium |
| `DocScale::InternToPortYCoord(double) const` | 11 | Medium |
| `DocScale::InternToPortXCoord(double) const` | 11 | Medium |
| `DocScale::InternToLCurYCoord(double) const` | 14 | Medium |
| `DocScale::InternToLCurXCoord(double) const` | 14 | Medium |
| `DocScale::ScreenToCurRect(cs::RectTemplate<int> const&) const` | 33 | Complex |
| `DocScale::CurToScreenRect(cs::RectTemplate<int> const&) const` | 33 | Complex |
| `DocScale::InternToCurRect(cs::RectTemplate<double> const&) const` | 49 | Complex |
| `DocScale::InternToLCurRect(cs::RectTemplate<double> const&) const` | 48 | Complex |
| `DocScale::CurToInternRect(cs::RectTemplate<int> const&) const` | 22 | Medium |
| `DocScale::LCurToInternRect(cs::RectTemplate<int> const&) const` | 15 | Medium |
| `DocScale::CurToLCurRect(cs::RectTemplate<int> const&) const` | 38 | Complex |
| `DocScale::~DocScale()` | 1 | Trivial/Inline |
| `DocScale::~DocScale()` | 1 | Trivial/Inline |
| `DocScale::CurToInternPoint(cs::PointTemplate3D<int> const&) const` | 23 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `DocScale::InternToCurRect(cs::RectTemplate<double> const&) const`

- **符号原名**：`__ZNK8DocScale15InternToCurRectERKN2cs12RectTemplateIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：49 行

```asm
0000000000211ec4	ldr	d3, [x0, #0x8]
0000000000211ec8	ldr	d0, [x1, #0x8]
0000000000211ecc	ldr	d1, [x0, #0x20]
0000000000211ed0	fsub	d0, d0, d1
0000000000211ed4	fcmp	d3, #0.0
0000000000211ed8	b.ne	0x211f04
0000000000211edc	frintm	d0, d0
0000000000211ee0	ldr	d2, [x1]
0000000000211ee4	ldr	d3, [x0, #0x28]
0000000000211ee8	fsub	d2, d2, d3
0000000000211eec	frintm	d2, d2
0000000000211ef0	ldp	d5, d4, [x1, #0x10]
0000000000211ef4	fsub	d1, d4, d1
0000000000211ef8	frintp	d1, d1
0000000000211efc	fsub	d3, d5, d3
0000000000211f00	b	0x211f58
0000000000211f04	fdiv	d0, d0, d3
0000000000211f08	adrp	x9, 887 ; 0x588000
0000000000211f0c	ldr	d2, [x9, #0x530]
0000000000211f10	fadd	d0, d0, d2
0000000000211f14	frintm	d0, d0
0000000000211f18	ldr	d4, [x1]
0000000000211f1c	ldr	d5, [x0, #0x28]
0000000000211f20	fsub	d4, d4, d5
0000000000211f24	fdiv	d4, d4, d3
0000000000211f28	fadd	d2, d4, d2
0000000000211f2c	frintm	d2, d2
0000000000211f30	ldp	d6, d4, [x1, #0x10]
0000000000211f34	fsub	d1, d4, d1
0000000000211f38	fdiv	d1, d1, d3
0000000000211f3c	adrp	x9, 896 ; 0x591000
0000000000211f40	ldr	d4, [x9, #0x110]
0000000000211f44	fadd	d1, d1, d4
0000000000211f48	frintp	d1, d1
0000000000211f4c	fsub	d5, d6, d5
0000000000211f50	fdiv	d3, d5, d3
0000000000211f54	fadd	d3, d3, d4
0000000000211f58	fcvtzs	w9, d2
0000000000211f5c	fcvtzs	w10, d0
0000000000211f60	fcvtzs	w11, d1
0000000000211f64	fcvtps	w12, d3
0000000000211f68	ldp	w13, w14, [x0, #0x10]
0000000000211f6c	add	w10, w13, w10
0000000000211f70	add	w9, w14, w9
0000000000211f74	add	w11, w13, w11
0000000000211f78	add	w12, w14, w12
0000000000211f7c	stp	w9, w10, [x8]
0000000000211f80	stp	w12, w11, [x8, #0x8]
0000000000211f84	ret
```

### `DocScale::InternToLCurRect(cs::RectTemplate<double> const&) const`

- **符号原名**：`__ZNK8DocScale16InternToLCurRectERKN2cs12RectTemplateIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：48 行

```asm
0000000000211f88	str	xzr, [x8]
0000000000211f8c	ldr	d1, [x0, #0x8]
0000000000211f90	ldr	d2, [x1, #0x8]
0000000000211f94	ldr	d0, [x0, #0x20]
0000000000211f98	fsub	d2, d2, d0
0000000000211f9c	fcmp	d1, #0.0
0000000000211fa0	b.ne	0x211fd0
0000000000211fa4	fcvtms	w9, d2
0000000000211fa8	ldr	d1, [x1]
0000000000211fac	ldr	d2, [x0, #0x28]
0000000000211fb0	fsub	d1, d1, d2
0000000000211fb4	fcvtms	w10, d1
0000000000211fb8	stp	w10, w9, [x8]
0000000000211fbc	ldp	d3, d1, [x1, #0x10]
0000000000211fc0	fsub	d0, d1, d0
0000000000211fc4	frintp	d0, d0
0000000000211fc8	fsub	d1, d3, d2
0000000000211fcc	b	0x212038
0000000000211fd0	ldr	d3, [x1]
0000000000211fd4	ldr	d4, [x0, #0x28]
0000000000211fd8	fsub	d3, d3, d4
0000000000211fdc	mov.d	v3[1], v2[0]
0000000000211fe0	dup.2d	v2, v1[0]
0000000000211fe4	fdiv.2d	v2, v3, v2
0000000000211fe8	mov	x9, #0x147b
0000000000211fec	movk	x9, #0x47ae, lsl #16
0000000000211ff0	movk	x9, #0x7ae1, lsl #32
0000000000211ff4	movk	x9, #0x3f84, lsl #48
0000000000211ff8	dup.2d	v3, x9
0000000000211ffc	fadd.2d	v2, v2, v3
0000000000212000	frintm.2d	v2, v2
0000000000212004	fcvtzs.2d	v2, v2
0000000000212008	xtn.2s	v2, v2
000000000021200c	str	d2, [x8]
0000000000212010	ldp	d3, d2, [x1, #0x10]
0000000000212014	fsub	d0, d2, d0
0000000000212018	fdiv	d0, d0, d1
000000000021201c	adrp	x9, 895 ; 0x591000
0000000000212020	ldr	d2, [x9, #0x110]
0000000000212024	fadd	d0, d0, d2
0000000000212028	frintp	d0, d0
000000000021202c	fsub	d3, d3, d4
0000000000212030	fdiv	d1, d3, d1
0000000000212034	fadd	d1, d1, d2
0000000000212038	fcvtzs	w9, d0
000000000021203c	fcvtps	w10, d1
0000000000212040	stp	w10, w9, [x8, #0x8]
0000000000212044	ret
```

### `DocScale::CurToLCurRect(cs::RectTemplate<int> const&) const`

- **符号原名**：`__ZNK8DocScale13CurToLCurRectERKN2cs12RectTemplateIiEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：38 行

```asm
00000000002120dc	ldp	d0, d1, [x0, #0x8]
00000000002120e0	fcmp	d0, #0.0
00000000002120e4	fmov	d2, #1.00000000
00000000002120e8	fcsel	d2, d2, d0, eq
00000000002120ec	ldr	q3, [x0, #0x20]
00000000002120f0	ext.16b	v3, v3, v3, #0x8
00000000002120f4	sshll.2d	v1, v1, #0x0
00000000002120f8	scvtf.2d	v1, v1
00000000002120fc	ext.16b	v1, v1, v1, #0x8
0000000000212100	ldr	q4, [x1]
0000000000212104	sshll2.2d	v5, v4, #0x0
0000000000212108	scvtf.2d	v5, v5
000000000021210c	sshll.2d	v4, v4, #0x0
0000000000212110	scvtf.2d	v4, v4
0000000000212114	fsub.2d	v4, v4, v1
0000000000212118	fsub.2d	v1, v5, v1
000000000021211c	mov.16b	v5, v3
0000000000212120	fmla.2d	v5, v1, v0[0]
0000000000212124	mov.16b	v1, v3
0000000000212128	fmla.2d	v1, v4, v0[0]
000000000021212c	fsub.2d	v0, v1, v3
0000000000212130	fsub.2d	v1, v5, v3
0000000000212134	dup.2d	v2, v2[0]
0000000000212138	fdiv.2d	v3, v1, v2
000000000021213c	fdiv.2d	v2, v0, v2
0000000000212140	fcmge.2d	v0, v0, #0.0
0000000000212144	fcmge.2d	v1, v1, #0.0
0000000000212148	fmov.2d	v4, #-0.50000000
000000000021214c	fmov.2d	v5, #0.50000000
0000000000212150	bsl.16b	v1, v5, v4
0000000000212154	bsl.16b	v0, v5, v4
0000000000212158	fadd.2d	v0, v2, v0
000000000021215c	fadd.2d	v1, v3, v1
0000000000212160	fcvtzs.2d	v1, v1
0000000000212164	fcvtzs.2d	v0, v0
0000000000212168	uzp1.4s	v0, v0, v1
000000000021216c	str	q0, [x8]
0000000000212170	ret
```

### `DocScale::ScreenToCurRect(cs::RectTemplate<int> const&) const`

- **符号原名**：`__ZNK8DocScale15ScreenToCurRectERKN2cs12RectTemplateIiEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：33 行

```asm
0000000000211a08	str	wzr, [x8]
0000000000211a0c	ldr	d0, [x0, #0x8]
0000000000211a10	adrp	x9, 1209 ; 0x6ca000
0000000000211a14	add	x9, x9, #0xb18
0000000000211a18	ldr	d1, [x9]
0000000000211a1c	fcmp	d0, d1
0000000000211a20	b.ne	0x211a34
0000000000211a24	ldp	w10, w9, [x1]
0000000000211a28	str	w10, [x8]
0000000000211a2c	ldr	d0, [x1, #0x8]
0000000000211a30	b	0x211a80
0000000000211a34	ldp	w10, w9, [x1]
0000000000211a38	scvtf	d2, w9
0000000000211a3c	fmul	d2, d1, d2
0000000000211a40	fdiv	d2, d2, d0
0000000000211a44	fcvtms	w9, d2
0000000000211a48	scvtf	d2, w10
0000000000211a4c	fmul	d2, d1, d2
0000000000211a50	fdiv	d2, d2, d0
0000000000211a54	fcvtms	w10, d2
0000000000211a58	str	w10, [x8]
0000000000211a5c	ldr	d2, [x1, #0x8]
0000000000211a60	sshll.2d	v2, v2, #0x0
0000000000211a64	scvtf.2d	v2, v2
0000000000211a68	fmul.2d	v1, v2, v1[0]
0000000000211a6c	dup.2d	v0, v0[0]
0000000000211a70	fdiv.2d	v0, v1, v0
0000000000211a74	frintp.2d	v0, v0
0000000000211a78	fcvtzs.2d	v0, v0
0000000000211a7c	xtn.2s	v0, v0
0000000000211a80	str	w9, [x8, #0x4]
0000000000211a84	str	d0, [x8, #0x8]
0000000000211a88	ret
```

### `DocScale::CurToScreenRect(cs::RectTemplate<int> const&) const`

- **符号原名**：`__ZNK8DocScale15CurToScreenRectERKN2cs12RectTemplateIiEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：33 行

```asm
0000000000211a8c	str	wzr, [x8]
0000000000211a90	ldr	d0, [x0, #0x8]
0000000000211a94	adrp	x9, 1209 ; 0x6ca000
0000000000211a98	add	x9, x9, #0xb18
0000000000211a9c	ldr	d1, [x9]
0000000000211aa0	fcmp	d0, d1
0000000000211aa4	b.ne	0x211ab8
0000000000211aa8	ldp	w10, w9, [x1]
0000000000211aac	str	w10, [x8]
0000000000211ab0	ldr	d0, [x1, #0x8]
0000000000211ab4	b	0x211b04
0000000000211ab8	ldp	w10, w9, [x1]
0000000000211abc	scvtf	d2, w9
0000000000211ac0	fmul	d2, d0, d2
0000000000211ac4	fdiv	d2, d2, d1
0000000000211ac8	fcvtms	w9, d2
0000000000211acc	scvtf	d2, w10
0000000000211ad0	fmul	d2, d0, d2
0000000000211ad4	fdiv	d2, d2, d1
0000000000211ad8	fcvtms	w10, d2
0000000000211adc	str	w10, [x8]
0000000000211ae0	ldr	d2, [x1, #0x8]
0000000000211ae4	sshll.2d	v2, v2, #0x0
0000000000211ae8	scvtf.2d	v2, v2
0000000000211aec	fmul.2d	v0, v2, v0[0]
0000000000211af0	dup.2d	v1, v1[0]
0000000000211af4	fdiv.2d	v0, v0, v1
0000000000211af8	frintp.2d	v0, v0
0000000000211afc	fcvtzs.2d	v0, v0
0000000000211b00	xtn.2s	v0, v0
0000000000211b04	str	w9, [x8, #0x4]
0000000000211b08	str	d0, [x8, #0x8]
0000000000211b0c	ret
```

### `DocScale::ScaledCurToInternDistance(int) const`

- **符号原名**：`__ZNK8DocScale25ScaledCurToInternDistanceEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
0000000000211850	sub	sp, sp, #0x40
0000000000211854	stp	d9, d8, [sp, #0x10]
0000000000211858	stp	x20, x19, [sp, #0x20]
000000000021185c	stp	x29, x30, [sp, #0x30]
0000000000211860	add	x29, sp, #0x30
0000000000211864	mov	x19, x0
0000000000211868	adrp	x8, 1176 ; 0x6a9000
000000000021186c	add	x8, x8, #0xbf0
0000000000211870	add	x8, x8, #0x10
0000000000211874	str	x8, [sp, #0x8]
0000000000211878	scvtf	d0, w1
000000000021187c	add	x0, sp, #0x8
0000000000211880	bl	__ZNK13DisplayScreen23LogicalToPhysicalPixelsEd
0000000000211884	ldr	d1, [x19, #0x8]
0000000000211888	fmul	d8, d0, d1
000000000021188c	add	x0, sp, #0x8
0000000000211890	bl	__ZN17DisplayScreenBaseD2Ev
0000000000211894	fmov	d0, d8
0000000000211898	ldp	x29, x30, [sp, #0x30]
000000000021189c	ldp	x20, x19, [sp, #0x20]
00000000002118a0	ldp	d9, d8, [sp, #0x10]
00000000002118a4	add	sp, sp, #0x40
00000000002118a8	ret
00000000002118ac	mov	x19, x0
00000000002118b0	add	x0, sp, #0x8
00000000002118b4	bl	__ZN17DisplayScreenBaseD2Ev
00000000002118b8	mov	x0, x19
00000000002118bc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocScale::CurToInternPoint(cs::PointTemplate3D<int> const&) const`

- **符号原名**：`__ZNK8DocScale16CurToInternPointERKN2cs15PointTemplate3DIiEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
000000000039a6e0	stp	d9, d8, [sp, #-0x40]!
000000000039a6e4	stp	x22, x21, [sp, #0x10]
000000000039a6e8	stp	x20, x19, [sp, #0x20]
000000000039a6ec	stp	x29, x30, [sp, #0x30]
000000000039a6f0	add	x29, sp, #0x30
000000000039a6f4	mov	x19, x1
000000000039a6f8	mov	x20, x0
000000000039a6fc	mov	x21, x8
000000000039a700	ldr	w8, [x1]
000000000039a704	scvtf	d0, w8
000000000039a708	bl	__ZNK8DocScale17CurToInternXCoordEd
000000000039a70c	fmov	d8, d0
000000000039a710	ldr	w8, [x19, #0x4]
000000000039a714	scvtf	d0, w8
000000000039a718	mov	x0, x20
000000000039a71c	bl	__ZNK8DocScale17CurToInternYCoordEd
000000000039a720	stp	d8, d0, [x21]
000000000039a724	str	xzr, [x21, #0x10]
000000000039a728	ldp	x29, x30, [sp, #0x30]
000000000039a72c	ldp	x20, x19, [sp, #0x20]
000000000039a730	ldp	x22, x21, [sp, #0x10]
000000000039a734	ldp	d9, d8, [sp], #0x40
000000000039a738	ret
```

### `DocScale::CurToInternRect(cs::RectTemplate<int> const&) const`

- **符号原名**：`__ZNK8DocScale15CurToInternRectERKN2cs12RectTemplateIiEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
0000000000212048	ldp	w10, w9, [x1]
000000000021204c	scvtf	d0, w9
0000000000212050	ldp	w9, w11, [x0, #0x10]
0000000000212054	scvtf	d1, w9
0000000000212058	ldr	d2, [x0, #0x8]
000000000021205c	ldp	d3, d4, [x0, #0x20]
0000000000212060	fsub	d0, d0, d1
0000000000212064	fmadd	d0, d0, d2, d3
0000000000212068	scvtf	d5, w10
000000000021206c	scvtf	d6, w11
0000000000212070	fsub	d5, d5, d6
0000000000212074	fmadd	d5, d5, d2, d4
0000000000212078	stp	d5, d0, [x8]
000000000021207c	ldp	w10, w9, [x1, #0x8]
0000000000212080	scvtf	d0, w9
0000000000212084	fsub	d0, d0, d1
0000000000212088	fmadd	d0, d0, d2, d3
000000000021208c	scvtf	d1, w10
0000000000212090	fsub	d1, d1, d6
0000000000212094	fmadd	d1, d1, d2, d4
0000000000212098	stp	d1, d0, [x8, #0x10]
000000000021209c	ret
```

### `DocScale::InternToCurYCoord(double) const`

- **符号原名**：`__ZNK8DocScale17InternToCurYCoordEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000002118c0	ldr	d1, [x0, #0x28]
00000000002118c4	fsub	d0, d0, d1
00000000002118c8	ldr	d1, [x0, #0x8]
00000000002118cc	fcmp	d1, #0.0
00000000002118d0	fmov	d2, #1.00000000
00000000002118d4	fcsel	d1, d2, d1, eq
00000000002118d8	fdiv	d1, d0, d1
00000000002118dc	fcmp	d0, #0.0
00000000002118e0	fmov	d0, #-0.50000000
00000000002118e4	fmov	d2, #0.50000000
00000000002118e8	fcsel	d0, d2, d0, ge
00000000002118ec	fadd	d0, d0, d1
00000000002118f0	fcvtzs	w8, d0
00000000002118f4	ldr	w9, [x0, #0x14]
00000000002118f8	add	w0, w9, w8
00000000002118fc	ret
```

### `DocScale::InternToCurXCoord(double) const`

- **符号原名**：`__ZNK8DocScale17InternToCurXCoordEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
0000000000211900	ldr	d1, [x0, #0x20]
0000000000211904	fsub	d0, d0, d1
0000000000211908	ldr	d1, [x0, #0x8]
000000000021190c	fcmp	d1, #0.0
0000000000211910	fmov	d2, #1.00000000
0000000000211914	fcsel	d1, d2, d1, eq
0000000000211918	fdiv	d1, d0, d1
000000000021191c	fcmp	d0, #0.0
0000000000211920	fmov	d0, #-0.50000000
0000000000211924	fmov	d2, #0.50000000
0000000000211928	fcsel	d0, d2, d0, ge
000000000021192c	fadd	d0, d0, d1
0000000000211930	fcvtzs	w8, d0
0000000000211934	ldr	w9, [x0, #0x10]
0000000000211938	add	w0, w9, w8
000000000021193c	ret
```

### `DocScale::LCurToInternRect(cs::RectTemplate<int> const&) const`

- **符号原名**：`__ZNK8DocScale16LCurToInternRectERKN2cs12RectTemplateIiEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
00000000002120a0	ldp	w10, w9, [x1]
00000000002120a4	scvtf	d0, w9
00000000002120a8	ldr	d1, [x0, #0x8]
00000000002120ac	ldp	d2, d3, [x0, #0x20]
00000000002120b0	fmadd	d0, d0, d1, d2
00000000002120b4	scvtf	d4, w10
00000000002120b8	fmadd	d4, d4, d1, d3
00000000002120bc	stp	d4, d0, [x8]
00000000002120c0	ldp	w10, w9, [x1, #0x8]
00000000002120c4	scvtf	d0, w9
00000000002120c8	fmadd	d0, d0, d1, d2
00000000002120cc	scvtf	d2, w10
00000000002120d0	fmadd	d1, d2, d1, d3
00000000002120d4	stp	d1, d0, [x8, #0x10]
00000000002120d8	ret
```

### `DocScale::InternToLCurYCoord(double) const`

- **符号原名**：`__ZNK8DocScale18InternToLCurYCoordEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
0000000000211998	ldr	d1, [x0, #0x28]
000000000021199c	fsub	d0, d0, d1
00000000002119a0	ldr	d1, [x0, #0x8]
00000000002119a4	fcmp	d1, #0.0
00000000002119a8	fmov	d2, #1.00000000
00000000002119ac	fcsel	d1, d2, d1, eq
00000000002119b0	fdiv	d1, d0, d1
00000000002119b4	fcmp	d0, #0.0
00000000002119b8	fmov	d0, #-0.50000000
00000000002119bc	fmov	d2, #0.50000000
00000000002119c0	fcsel	d0, d2, d0, ge
00000000002119c4	fadd	d0, d0, d1
00000000002119c8	fcvtzs	w0, d0
00000000002119cc	ret
```

### `DocScale::InternToLCurXCoord(double) const`

- **符号原名**：`__ZNK8DocScale18InternToLCurXCoordEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
00000000002119d0	ldr	d1, [x0, #0x20]
00000000002119d4	fsub	d0, d0, d1
00000000002119d8	ldr	d1, [x0, #0x8]
00000000002119dc	fcmp	d1, #0.0
00000000002119e0	fmov	d2, #1.00000000
00000000002119e4	fcsel	d1, d2, d1, eq
00000000002119e8	fdiv	d1, d0, d1
00000000002119ec	fcmp	d0, #0.0
00000000002119f0	fmov	d0, #-0.50000000
00000000002119f4	fmov	d2, #0.50000000
00000000002119f8	fcsel	d0, d2, d0, ge
00000000002119fc	fadd	d0, d0, d1
0000000000211a00	fcvtzs	w0, d0
0000000000211a04	ret
```

### `DocScale::DocScale(DocScale const&)`

- **符号原名**：`__ZN8DocScaleC2ERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
0000000000211748	adrp	x8, 1155 ; 0x694000
000000000021174c	add	x8, x8, #0x790
0000000000211750	add	x8, x8, #0x10
0000000000211754	str	x8, [x0]
0000000000211758	ldp	d0, d1, [x1, #0x8]
000000000021175c	stp	d0, d1, [x0, #0x8]
0000000000211760	ldr	w8, [x1, #0x18]
0000000000211764	str	w8, [x0, #0x18]
0000000000211768	ldr	q0, [x1, #0x20]
000000000021176c	str	q0, [x0, #0x20]
0000000000211770	ldr	d0, [x1, #0x30]
0000000000211774	str	d0, [x0, #0x30]
0000000000211778	ret
```

### `DocScale::DocScale(DocScale const&)`

- **符号原名**：`__ZN8DocScaleC1ERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
000000000021177c	adrp	x8, 1155 ; 0x694000
0000000000211780	add	x8, x8, #0x790
0000000000211784	add	x8, x8, #0x10
0000000000211788	str	x8, [x0]
000000000021178c	ldp	d0, d1, [x1, #0x8]
0000000000211790	stp	d0, d1, [x0, #0x8]
0000000000211794	ldr	w8, [x1, #0x18]
0000000000211798	str	w8, [x0, #0x18]
000000000021179c	ldr	q0, [x1, #0x20]
00000000002117a0	str	q0, [x0, #0x20]
00000000002117a4	ldr	d0, [x1, #0x30]
00000000002117a8	str	d0, [x0, #0x30]
00000000002117ac	ret
```

### `DocScale::DocScale(DocScale const*)`

- **符号原名**：`__ZN8DocScaleC2EPKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
00000000002117b0	adrp	x8, 1155 ; 0x694000
00000000002117b4	add	x8, x8, #0x790
00000000002117b8	add	x8, x8, #0x10
00000000002117bc	str	x8, [x0]
00000000002117c0	ldp	d0, d1, [x1, #0x8]
00000000002117c4	stp	d0, d1, [x0, #0x8]
00000000002117c8	ldr	w8, [x1, #0x18]
00000000002117cc	str	w8, [x0, #0x18]
00000000002117d0	ldr	q0, [x1, #0x20]
00000000002117d4	str	q0, [x0, #0x20]
00000000002117d8	ldr	d0, [x1, #0x30]
00000000002117dc	str	d0, [x0, #0x30]
00000000002117e0	ret
```

### `DocScale::DocScale(DocScale const*)`

- **符号原名**：`__ZN8DocScaleC1EPKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
00000000002117e4	adrp	x8, 1155 ; 0x694000
00000000002117e8	add	x8, x8, #0x790
00000000002117ec	add	x8, x8, #0x10
00000000002117f0	str	x8, [x0]
00000000002117f4	ldp	d0, d1, [x1, #0x8]
00000000002117f8	stp	d0, d1, [x0, #0x8]
00000000002117fc	ldr	w8, [x1, #0x18]
0000000000211800	str	w8, [x0, #0x18]
0000000000211804	ldr	q0, [x1, #0x20]
0000000000211808	str	q0, [x0, #0x20]
000000000021180c	ldr	d0, [x1, #0x30]
0000000000211810	str	d0, [x0, #0x30]
0000000000211814	ret
```

### `DocScale::InternToPortYCoord(double) const`

- **符号原名**：`__ZNK8DocScale18InternToPortYCoordEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
0000000000211940	ldr	d1, [x0, #0x28]
0000000000211944	fsub	d0, d0, d1
0000000000211948	ldr	d1, [x0, #0x8]
000000000021194c	fcmp	d1, #0.0
0000000000211950	fmov	d2, #1.00000000
0000000000211954	fcsel	d1, d2, d1, eq
0000000000211958	fdiv	d0, d0, d1
000000000021195c	ldr	w8, [x0, #0x14]
0000000000211960	scvtf	d1, w8
0000000000211964	fadd	d0, d0, d1
0000000000211968	ret
```

### `DocScale::InternToPortXCoord(double) const`

- **符号原名**：`__ZNK8DocScale18InternToPortXCoordEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
000000000021196c	ldr	d1, [x0, #0x20]
0000000000211970	fsub	d0, d0, d1
0000000000211974	ldr	d1, [x0, #0x8]
0000000000211978	fcmp	d1, #0.0
000000000021197c	fmov	d2, #1.00000000
0000000000211980	fcsel	d1, d2, d1, eq
0000000000211984	fdiv	d0, d0, d1
0000000000211988	ldr	w8, [x0, #0x10]
000000000021198c	scvtf	d1, w8
0000000000211990	fadd	d0, d0, d1
0000000000211994	ret
```

### `DocScale::CurToInternYCoord(double) const`

- **符号原名**：`__ZNK8DocScale17CurToInternYCoordEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
0000000000211818	ldr	d1, [x0, #0x28]
000000000021181c	ldr	w8, [x0, #0x14]
0000000000211820	scvtf	d2, w8
0000000000211824	fsub	d0, d0, d2
0000000000211828	ldr	d2, [x0, #0x8]
000000000021182c	fmadd	d0, d0, d2, d1
0000000000211830	ret
```

### `DocScale::CurToInternXCoord(double) const`

- **符号原名**：`__ZNK8DocScale17CurToInternXCoordEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
0000000000211834	ldr	d1, [x0, #0x20]
0000000000211838	ldr	w8, [x0, #0x10]
000000000021183c	scvtf	d2, w8
0000000000211840	fsub	d0, d0, d2
0000000000211844	ldr	d2, [x0, #0x8]
0000000000211848	fmadd	d0, d0, d2, d1
000000000021184c	ret
```

