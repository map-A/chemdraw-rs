# 类反汇编规范：`CDPictDesc`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：12

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDPictDesc::WriteCDX(CdSelection const&, int&) const` | 198 | Complex |
| `CDPictDesc::CDPictDesc(Page const*)` | 12 | Medium |
| `CDPictDesc::CDPictDesc(Page const*)` | 12 | Medium |
| `CDPictDesc::CDPictDesc(CDPictDesc const&)` | 39 | Complex |
| `CDPictDesc::CDPictDesc(CDPictDesc const&)` | 1 | Trivial/Inline |
| `CDPictDesc::~CDPictDesc()` | 16 | Medium |
| `CDPictDesc::~CDPictDesc()` | 16 | Medium |
| `CDPictDesc::~CDPictDesc()` | 17 | Medium |
| `CDPictDesc::DrawNonGraphic(CwPortBase&) const` | 46 | Complex |
| `CDPictDesc::WillTrack(cs::PointTemplate3D<double> const&, unsigned int, bool, bool, bool, bool) const` | 2 | Trivial/Inline |
| `CDPictDesc::CanRotate() const` | 4 | Trivial/Inline |
| `CDPictDesc::WillDrawWithNonGraphic() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDPictDesc::WriteCDX(CdSelection const&, int&) const`

- **符号原名**：`__ZNK10CDPictDesc8WriteCDXERK11CdSelectionRi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：198 行

```asm
000000000041282c	sub	sp, sp, #0x90
0000000000412830	stp	x26, x25, [sp, #0x40]
0000000000412834	stp	x24, x23, [sp, #0x50]
0000000000412838	stp	x22, x21, [sp, #0x60]
000000000041283c	stp	x20, x19, [sp, #0x70]
0000000000412840	stp	x29, x30, [sp, #0x80]
0000000000412844	add	x29, sp, #0x80
0000000000412848	mov	x20, x2
000000000041284c	mov	x22, x1
0000000000412850	mov	x21, x0
0000000000412854	mov	w0, #0x1
0000000000412858	bl	__Z13TickStatusBarl
000000000041285c	mov	w0, #0x158
0000000000412860	bl	0x5759bc ; symbol stub for: __Znwm
0000000000412864	mov	x19, x0
0000000000412868	ldr	w1, [x21, #0x2c]
000000000041286c	bl	0x573c1c ; symbol stub for: __ZN17CDXEmbeddedObjectC1Ei
0000000000412870	ldr	w8, [x21, #0x28]
0000000000412874	tbnz	w8, #0x1f, 0x412888
0000000000412878	ldr	w9, [x19, #0xf0]
000000000041287c	orr	w9, w9, #0x8
0000000000412880	str	w9, [x19, #0xf0]
0000000000412884	strh	w8, [x19, #0x58]
0000000000412888	ldr	x23, [x21, #0x118]
000000000041288c	add	x8, sp, #0x8
0000000000412890	mov	x0, x23
0000000000412894	bl	__ZNK10CwPictBase19GetAvailableFormatsEv
0000000000412898	ldp	x24, x25, [sp, #0x8]
000000000041289c	cmp	x24, x25
00000000004128a0	b.eq	0x4128fc
00000000004128a4	add	x8, sp, #0x28
00000000004128a8	mov	x0, x23
00000000004128ac	mov	x1, x24
00000000004128b0	bl	__ZNK10CwPictBase13GetFormatDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004128b4	add	x2, sp, #0x28
00000000004128b8	mov	x0, x19
00000000004128bc	mov	x1, x24
00000000004128c0	bl	0x573c04 ; symbol stub for: __ZN17CDXEmbeddedObject13SetFormatDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000004128c4	ldrsb	w8, [sp, #0x3f]
00000000004128c8	tbz	w8, #0x1f, 0x4128d4
00000000004128cc	ldr	x0, [sp, #0x28]
00000000004128d0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004128d4	mov	x0, x23
00000000004128d8	mov	x1, x24
00000000004128dc	bl	__ZNK10CwPictBase25GetFormatUncompressedSizeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004128e0	str	w0, [sp, #0x28]
00000000004128e4	add	x2, sp, #0x28
00000000004128e8	mov	x0, x19
00000000004128ec	mov	x1, x24
00000000004128f0	bl	0x573c10 ; symbol stub for: __ZN17CDXEmbeddedObject25SetFormatUncompressedSizeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKj
00000000004128f4	add	x24, x24, #0x18
00000000004128f8	b	0x41289c
00000000004128fc	add	x8, sp, #0x8
0000000000412900	str	x8, [sp, #0x28]
0000000000412904	add	x0, sp, #0x28
0000000000412908	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000041290c	adrp	x1, 518 ; 0x618000
0000000000412910	add	x1, x1, #0x4ea ; literal pool for: "image/png"
0000000000412914	add	x0, sp, #0x8
0000000000412918	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000041291c	add	x1, sp, #0x8
0000000000412920	mov	x0, x19
0000000000412924	bl	0x574cc0 ; symbol stub for: __ZNK17CDXEmbeddedObject13HasFormatDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000412928	mov	x24, x0
000000000041292c	ldrsb	w8, [sp, #0x1f]
0000000000412930	tbnz	w8, #0x1f, 0x41293c
0000000000412934	tbz	w24, #0x0, 0x412948
0000000000412938	b	0x41299c
000000000041293c	ldr	x0, [sp, #0x8]
0000000000412940	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000412944	tbnz	w24, #0x0, 0x41299c
0000000000412948	ldr	x8, [x23]
000000000041294c	ldr	x9, [x8, #0x28]
0000000000412950	add	x8, sp, #0x8
0000000000412954	mov	x0, x23
0000000000412958	blr	x9
000000000041295c	adrp	x1, 518 ; 0x618000
0000000000412960	add	x1, x1, #0x4ea ; literal pool for: "image/png"
0000000000412964	add	x0, sp, #0x28
0000000000412968	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000041296c	add	x1, sp, #0x28
0000000000412970	add	x2, sp, #0x8
0000000000412974	mov	x0, x19
0000000000412978	bl	0x573c04 ; symbol stub for: __ZN17CDXEmbeddedObject13SetFormatDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
000000000041297c	ldrsb	w8, [sp, #0x3f]
0000000000412980	tbz	w8, #0x1f, 0x41298c
0000000000412984	ldr	x0, [sp, #0x28]
0000000000412988	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000041298c	ldrsb	w8, [sp, #0x1f]
0000000000412990	tbz	w8, #0x1f, 0x41299c
0000000000412994	ldr	x0, [sp, #0x8]
0000000000412998	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000041299c	mov	x0, x23
00000000004129a0	mov	x1, x19
00000000004129a4	mov	w2, #0x86a0
00000000004129a8	movk	w2, #0x1, lsl #16
00000000004129ac	bl	__Z18AssignOtherFormatsPK9CwPictMacP17CDXEmbeddedObjectl
00000000004129b0	ldr	x8, [x21]
00000000004129b4	ldr	x9, [x8, #0x448]
00000000004129b8	add	x23, sp, #0x8
00000000004129bc	add	x8, sp, #0x8
00000000004129c0	mov	x0, x21
00000000004129c4	blr	x9
00000000004129c8	add	x8, x23, #0x10
00000000004129cc	add	x9, x23, #0x18
00000000004129d0	ldr	w10, [x19, #0xf0]
00000000004129d4	orr	w10, w10, #0x4
00000000004129d8	str	w10, [x19, #0xf0]
00000000004129dc	ldp	d0, d1, [sp, #0x8]
00000000004129e0	ld1.d	{ v0 }[1], [x8]
00000000004129e4	mov	x8, #0x40f0000000000000
00000000004129e8	dup.2d	v2, x8
00000000004129ec	fmul.2d	v0, v0, v2
00000000004129f0	fmov.2d	v3, #20.00000000
00000000004129f4	fdiv.2d	v0, v0, v3
00000000004129f8	fcvtzs.2d	v0, v0
00000000004129fc	ld1.d	{ v1 }[1], [x9]
0000000000412a00	fmul.2d	v1, v1, v2
0000000000412a04	fdiv.2d	v1, v1, v3
0000000000412a08	fcvtzs.2d	v1, v1
0000000000412a0c	sli.2d	v0, v1, #0x20
0000000000412a10	stur	q0, [x19, #0x48]
0000000000412a14	ldr	d0, [x21, #0x110]
0000000000412a18	adrp	x8, 374 ; 0x588000
0000000000412a1c	ldr	d1, [x8, #0x578]
0000000000412a20	fmul	d1, d0, d1
0000000000412a24	fcmp	d1, #0.0
0000000000412a28	fmov	d2, #-0.50000000
0000000000412a2c	fmov	d0, #0.50000000
0000000000412a30	fcsel	d2, d0, d2, gt
0000000000412a34	fadd	d1, d1, d2
0000000000412a38	fcvtzs	w8, d1
0000000000412a3c	scvtf	d1, w8
0000000000412a40	tbz	w8, #0x1f, 0x412a58
0000000000412a44	adrp	x8, 374 ; 0x588000
0000000000412a48	ldr	d2, [x8, #0xc68]
0000000000412a4c	fadd	d1, d1, d2
0000000000412a50	fcmp	d1, #0.0
0000000000412a54	b.mi	0x412a4c
0000000000412a58	mov	x8, #0x40f0000000000000
0000000000412a5c	fmov	d2, x8
0000000000412a60	fmadd	d0, d1, d2, d0
0000000000412a64	fcvtzs	w8, d0
0000000000412a68	str	w8, [x19, #0x138]
0000000000412a6c	mov	x0, x22
0000000000412a70	mov	x1, x20
0000000000412a74	mov	x2, x21
0000000000412a78	mov	x3, x19
0000000000412a7c	bl	__Z18WriteCDObjectToCDXRK11CdSelectionRiPK8CDObjectP16CDXGraphicObject
0000000000412a80	mov	x0, x19
0000000000412a84	ldp	x29, x30, [sp, #0x80]
0000000000412a88	ldp	x20, x19, [sp, #0x70]
0000000000412a8c	ldp	x22, x21, [sp, #0x60]
0000000000412a90	ldp	x24, x23, [sp, #0x50]
0000000000412a94	ldp	x26, x25, [sp, #0x40]
0000000000412a98	add	sp, sp, #0x90
0000000000412a9c	ret
0000000000412aa0	mov	x20, x0
0000000000412aa4	ldrsb	w8, [sp, #0x3f]
0000000000412aa8	tbz	w8, #0x1f, 0x412ac8
0000000000412aac	ldr	x0, [sp, #0x28]
0000000000412ab0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000412ab4	b	0x412ac8
0000000000412ab8	b	0x412ac4
0000000000412abc	b	0x412af4
0000000000412ac0	b	0x412af4
0000000000412ac4	mov	x20, x0
0000000000412ac8	ldrsb	w8, [sp, #0x1f]
0000000000412acc	tbz	w8, #0x1f, 0x412b2c
0000000000412ad0	ldr	x0, [sp, #0x8]
0000000000412ad4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000412ad8	b	0x412b2c
0000000000412adc	b	0x412af4
0000000000412ae0	b	0x412af4
0000000000412ae4	mov	x20, x0
0000000000412ae8	mov	x0, x19
0000000000412aec	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000412af0	b	0x412b3c
0000000000412af4	mov	x20, x0
0000000000412af8	b	0x412b2c
0000000000412afc	mov	x20, x0
0000000000412b00	ldrsb	w8, [sp, #0x3f]
0000000000412b04	tbz	w8, #0x1f, 0x412b1c
0000000000412b08	ldr	x0, [sp, #0x28]
0000000000412b0c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000412b10	b	0x412b1c
0000000000412b14	b	0x412b18
0000000000412b18	mov	x20, x0
0000000000412b1c	add	x8, sp, #0x8
0000000000412b20	str	x8, [sp, #0x28]
0000000000412b24	add	x0, sp, #0x28
0000000000412b28	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000412b2c	ldr	x8, [x19]
0000000000412b30	ldr	x8, [x8, #0x48]
0000000000412b34	mov	x0, x19
0000000000412b38	blr	x8
0000000000412b3c	mov	x0, x20
0000000000412b40	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPictDesc::DrawNonGraphic(CwPortBase&) const`

- **符号原名**：`__ZNK10CDPictDesc14DrawNonGraphicER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：46 行

```asm
00000000004431f8	sub	sp, sp, #0xa0
00000000004431fc	stp	x22, x21, [sp, #0x70]
0000000000443200	stp	x20, x19, [sp, #0x80]
0000000000443204	stp	x29, x30, [sp, #0x90]
0000000000443208	add	x29, sp, #0x90
000000000044320c	ldrb	w8, [x0, #0x3c]
0000000000443210	cbz	w8, 0x44329c
0000000000443214	mov	x21, x0
0000000000443218	ldr	x20, [x0, #0x118]
000000000044321c	cbz	x20, 0x44329c
0000000000443220	mov	x19, x1
0000000000443224	mov	x0, x21
0000000000443228	bl	__ZNK8CDObject8GetScaleEv
000000000044322c	mov	x22, x0
0000000000443230	ldr	x8, [x21]
0000000000443234	ldr	x9, [x8, #0x448]
0000000000443238	add	x8, sp, #0x40
000000000044323c	mov	x0, x21
0000000000443240	blr	x9
0000000000443244	sub	x8, x29, #0x30
0000000000443248	add	x1, sp, #0x40
000000000044324c	mov	x0, x22
0000000000443250	bl	__ZNK8DocScale15InternToCurRectERKN2cs12RectTemplateIdEE
0000000000443254	ldr	x8, [x21]
0000000000443258	ldr	x9, [x8, #0x448]
000000000044325c	mov	x8, sp
0000000000443260	mov	x0, x21
0000000000443264	blr	x9
0000000000443268	ldp	q0, q1, [sp]
000000000044326c	fadd.2d	v0, v0, v1
0000000000443270	fmov.2d	v1, #0.50000000
0000000000443274	fmul.2d	v0, v0, v1
0000000000443278	ext.16b	v0, v0, v0, #0x8
000000000044327c	str	q0, [sp, #0x20]
0000000000443280	str	xzr, [sp, #0x30]
0000000000443284	ldr	d0, [x21, #0x110]
0000000000443288	sub	x2, x29, #0x30
000000000044328c	add	x3, sp, #0x20
0000000000443290	mov	x0, x20
0000000000443294	mov	x1, x19
0000000000443298	bl	__ZNK9CwPictMac4DrawER10CwPortBaseRKN2cs12RectTemplateIiEENS2_15PointTemplate3DIdEEd
000000000044329c	ldp	x29, x30, [sp, #0x90]
00000000004432a0	ldp	x20, x19, [sp, #0x80]
00000000004432a4	ldp	x22, x21, [sp, #0x70]
00000000004432a8	add	sp, sp, #0xa0
00000000004432ac	ret
```

### `CDPictDesc::CDPictDesc(CDPictDesc const&)`

- **符号原名**：`__ZN10CDPictDescC2ERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：39 行

```asm
0000000000443094	stp	x22, x21, [sp, #-0x30]!
0000000000443098	stp	x20, x19, [sp, #0x10]
000000000044309c	stp	x29, x30, [sp, #0x20]
00000000004430a0	add	x29, sp, #0x20
00000000004430a4	mov	x20, x1
00000000004430a8	mov	x19, x0
00000000004430ac	ldr	x1, [x1, #0x70]
00000000004430b0	bl	__ZN8CDObjectC2EP4Page
00000000004430b4	str	xzr, [x0, #0x110]
00000000004430b8	movi.2d	v0, #0000000000000000
00000000004430bc	stp	q0, q0, [x0, #0xf0]
00000000004430c0	adrp	x8, 612 ; 0x6a7000
00000000004430c4	add	x8, x8, #0xdf8
00000000004430c8	str	x8, [x0]
00000000004430cc	ldr	x21, [x20, #0x118]
00000000004430d0	cbz	x21, 0x4430ec
00000000004430d4	mov	w0, #0x58
00000000004430d8	bl	0x5759bc ; symbol stub for: __Znwm
00000000004430dc	mov	x20, x0
00000000004430e0	mov	x1, x21
00000000004430e4	bl	__ZN9CwPictMacC1ERKS_
00000000004430e8	b	0x4430f0
00000000004430ec	mov	x20, #0x0
00000000004430f0	str	x20, [x19, #0x118]
00000000004430f4	strh	wzr, [x19, #0x120]
00000000004430f8	mov	x0, x19
00000000004430fc	ldp	x29, x30, [sp, #0x20]
0000000000443100	ldp	x20, x19, [sp, #0x10]
0000000000443104	ldp	x22, x21, [sp], #0x30
0000000000443108	ret
000000000044310c	mov	x21, x0
0000000000443110	mov	x0, x20
0000000000443114	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000443118	b	0x443120
000000000044311c	mov	x21, x0
0000000000443120	mov	x0, x19
0000000000443124	bl	__ZN8CDObjectD2Ev
0000000000443128	mov	x0, x21
000000000044312c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPictDesc::~CDPictDesc()`

- **符号原名**：`__ZN10CDPictDescD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000004431b4	stp	x20, x19, [sp, #-0x20]!
00000000004431b8	stp	x29, x30, [sp, #0x10]
00000000004431bc	add	x29, sp, #0x10
00000000004431c0	mov	x19, x0
00000000004431c4	adrp	x8, 612 ; 0x6a7000
00000000004431c8	add	x8, x8, #0xdf8
00000000004431cc	str	x8, [x0]
00000000004431d0	ldr	x0, [x0, #0x118]
00000000004431d4	cbz	x0, 0x4431e4
00000000004431d8	ldr	x8, [x0]
00000000004431dc	ldr	x8, [x8, #0x8]
00000000004431e0	blr	x8
00000000004431e4	mov	x0, x19
00000000004431e8	bl	__ZN8CDObjectD2Ev
00000000004431ec	ldp	x29, x30, [sp, #0x10]
00000000004431f0	ldp	x20, x19, [sp], #0x20
00000000004431f4	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `CDPictDesc::~CDPictDesc()`

- **符号原名**：`__ZN10CDPictDescD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
0000000000443134	stp	x20, x19, [sp, #-0x20]!
0000000000443138	stp	x29, x30, [sp, #0x10]
000000000044313c	add	x29, sp, #0x10
0000000000443140	mov	x19, x0
0000000000443144	adrp	x8, 612 ; 0x6a7000
0000000000443148	add	x8, x8, #0xdf8
000000000044314c	str	x8, [x0]
0000000000443150	ldr	x0, [x0, #0x118]
0000000000443154	cbz	x0, 0x443164
0000000000443158	ldr	x8, [x0]
000000000044315c	ldr	x8, [x8, #0x8]
0000000000443160	blr	x8
0000000000443164	mov	x0, x19
0000000000443168	ldp	x29, x30, [sp, #0x10]
000000000044316c	ldp	x20, x19, [sp], #0x20
0000000000443170	b	__ZN8CDObjectD2Ev
```

### `CDPictDesc::~CDPictDesc()`

- **符号原名**：`__ZN10CDPictDescD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
0000000000443174	stp	x20, x19, [sp, #-0x20]!
0000000000443178	stp	x29, x30, [sp, #0x10]
000000000044317c	add	x29, sp, #0x10
0000000000443180	mov	x19, x0
0000000000443184	adrp	x8, 612 ; 0x6a7000
0000000000443188	add	x8, x8, #0xdf8
000000000044318c	str	x8, [x0]
0000000000443190	ldr	x0, [x0, #0x118]
0000000000443194	cbz	x0, 0x4431a4
0000000000443198	ldr	x8, [x0]
000000000044319c	ldr	x8, [x8, #0x8]
00000000004431a0	blr	x8
00000000004431a4	mov	x0, x19
00000000004431a8	ldp	x29, x30, [sp, #0x10]
00000000004431ac	ldp	x20, x19, [sp], #0x20
00000000004431b0	b	__ZN8CDObjectD2Ev
```

### `CDPictDesc::CDPictDesc(Page const*)`

- **符号原名**：`__ZN10CDPictDescC2EPK4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
0000000000443034	stp	x29, x30, [sp, #-0x10]!
0000000000443038	mov	x29, sp
000000000044303c	bl	__ZN8CDObjectC2EP4Page
0000000000443040	stp	xzr, xzr, [x0, #0x110]
0000000000443044	movi.2d	v0, #0000000000000000
0000000000443048	stp	q0, q0, [x0, #0xf0]
000000000044304c	adrp	x8, 612 ; 0x6a7000
0000000000443050	add	x8, x8, #0xdf8
0000000000443054	str	x8, [x0]
0000000000443058	strh	wzr, [x0, #0x120]
000000000044305c	ldp	x29, x30, [sp], #0x10
0000000000443060	ret
```

### `CDPictDesc::CDPictDesc(Page const*)`

- **符号原名**：`__ZN10CDPictDescC1EPK4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
0000000000443064	stp	x29, x30, [sp, #-0x10]!
0000000000443068	mov	x29, sp
000000000044306c	bl	__ZN8CDObjectC2EP4Page
0000000000443070	stp	xzr, xzr, [x0, #0x110]
0000000000443074	movi.2d	v0, #0000000000000000
0000000000443078	stp	q0, q0, [x0, #0xf0]
000000000044307c	adrp	x8, 612 ; 0x6a7000
0000000000443080	add	x8, x8, #0xdf8
0000000000443084	str	x8, [x0]
0000000000443088	strh	wzr, [x0, #0x120]
000000000044308c	ldp	x29, x30, [sp], #0x10
0000000000443090	ret
```

