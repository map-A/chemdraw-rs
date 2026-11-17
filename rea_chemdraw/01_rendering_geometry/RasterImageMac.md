# 类反汇编规范：`RasterImageMac`

- **所属子系统**：`01_rendering_geometry`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：10

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `RasterImageMac::RasterImageMac(cs::RectTemplate<int> const&)` | 93 | Complex |
| `RasterImageMac::RasterImageMac(cs::RectTemplate<int> const&)` | 1 | Trivial/Inline |
| `RasterImageMac::Clone() const` | 59 | Complex |
| `RasterImageMac::GetPort() const` | 7 | Medium |
| `RasterImageMac::GetBitsRows()` | 7 | Medium |
| `RasterImageMac::GetRowPixels(int) const` | 26 | Medium |
| `RasterImageMac::DrawIntoPort(CwPortBase&, cs::RectTemplate<int> const&, cs::RectTemplate<int> const&) const` | 42 | Complex |
| `RasterImageMac::GetMaxClipMargin(double, double, double, cs::RectTemplate<double> const&, cs::PointTemplate3D<double> const&, double, double, CDColor const&)` | 73 | Complex |
| `RasterImageMac::~RasterImageMac()` | 12 | Medium |
| `RasterImageMac::~RasterImageMac()` | 12 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `RasterImageMac::RasterImageMac(cs::RectTemplate<int> const&)`

- **符号原名**：`__ZN14RasterImageMacC2ERKN2cs12RectTemplateIiEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：93 行

```asm
0000000000428274	sub	sp, sp, #0x60
0000000000428278	stp	x24, x23, [sp, #0x20]
000000000042827c	stp	x22, x21, [sp, #0x30]
0000000000428280	stp	x20, x19, [sp, #0x40]
0000000000428284	stp	x29, x30, [sp, #0x50]
0000000000428288	add	x29, sp, #0x50
000000000042828c	mov	x20, x1
0000000000428290	mov	x19, x0
0000000000428294	adrp	x8, 639 ; 0x6a7000
0000000000428298	add	x8, x8, #0x190
000000000042829c	add	x8, x8, #0x10
00000000004282a0	str	x8, [x0]
00000000004282a4	movi.2d	v0, #0000000000000000
00000000004282a8	stur	q0, [x0, #0x8]
00000000004282ac	stur	q0, [x0, #0x18]
00000000004282b0	stur	q0, [x0, #0x28]
00000000004282b4	ldr	q0, [x1]
00000000004282b8	stur	q0, [x0, #0x8]
00000000004282bc	adrp	x8, 639 ; 0x6a7000
00000000004282c0	add	x8, x8, #0x128
00000000004282c4	str	x8, [x0]
00000000004282c8	stp	xzr, xzr, [x0, #0x38]
00000000004282cc	bl	0x5729f8 ; symbol stub for: _CGColorSpaceCreateDeviceRGB
00000000004282d0	mov	x22, x0
00000000004282d4	ldpsw	x9, x8, [x20, #0x8]
00000000004282d8	ldpsw	x11, x10, [x20]
00000000004282dc	sub	x1, x8, x10
00000000004282e0	sub	x2, x9, x11
00000000004282e4	mov	x0, #0x0
00000000004282e8	mov	w3, #0x8
00000000004282ec	mov	x4, #0x0
00000000004282f0	mov	x5, x22
00000000004282f4	mov	w6, #0x1
00000000004282f8	bl	0x5729b0 ; symbol stub for: _CGBitmapContextCreate
00000000004282fc	mov	x21, x0
0000000000428300	mov	x0, x22
0000000000428304	bl	0x572a10 ; symbol stub for: _CGColorSpaceRelease
0000000000428308	ldr	w8, [x20, #0x8]
000000000042830c	ldr	w9, [x20]
0000000000428310	sub	w8, w8, w9
0000000000428314	scvtf	d1, w8
0000000000428318	movi	d0, #0000000000000000
000000000042831c	mov	x0, x21
0000000000428320	bl	0x572c14 ; symbol stub for: _CGContextTranslateCTM
0000000000428324	fmov	d0, #1.00000000
0000000000428328	fmov	d1, #-1.00000000
000000000042832c	mov	x0, x21
0000000000428330	bl	0x572b60 ; symbol stub for: _CGContextScaleCTM
0000000000428334	mov	w0, #0xe8
0000000000428338	bl	0x5759bc ; symbol stub for: __Znwm
000000000042833c	mov	x22, x0
0000000000428340	mov	x1, x21
0000000000428344	bl	__ZN18CwCoreGraphicsPortC1EP9CGContext
0000000000428348	mov	x23, sp
000000000042834c	mov	x0, sp
0000000000428350	mov	x1, x22
0000000000428354	bl	__ZN5boost10shared_ptrI18CwCoreGraphicsPortEC2IS1_EEPT_
0000000000428358	add	x8, sp, #0x10
000000000042835c	add	x0, x8, #0x8
0000000000428360	add	x22, x23, #0x8
0000000000428364	ldp	x8, x9, [sp]
0000000000428368	stp	xzr, xzr, [sp]
000000000042836c	ldp	x10, x11, [x19, #0x38]
0000000000428370	stp	x8, x9, [x19, #0x38]
0000000000428374	stp	x10, x11, [sp, #0x10]
0000000000428378	bl	__ZN5boost6detail12shared_countD2Ev
000000000042837c	mov	x0, x22
0000000000428380	bl	__ZN5boost6detail12shared_countD2Ev
0000000000428384	ldr	x0, [x19, #0x38]
0000000000428388	ldp	w2, w1, [x20]
000000000042838c	ldr	x8, [x0]
0000000000428390	ldr	x8, [x8, #0xd0]
0000000000428394	blr	x8
0000000000428398	mov	x0, x21
000000000042839c	bl	0x572b24 ; symbol stub for: _CGContextRelease
00000000004283a0	mov	x0, x19
00000000004283a4	ldp	x29, x30, [sp, #0x50]
00000000004283a8	ldp	x20, x19, [sp, #0x40]
00000000004283ac	ldp	x22, x21, [sp, #0x30]
00000000004283b0	ldp	x24, x23, [sp, #0x20]
00000000004283b4	add	sp, sp, #0x60
00000000004283b8	ret
00000000004283bc	mov	x20, x0
00000000004283c0	mov	x0, x22
00000000004283c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004283c8	b	0x4283d8
00000000004283cc	b	0x4283d4
00000000004283d0	b	0x4283d4
00000000004283d4	mov	x20, x0
00000000004283d8	add	x0, x19, #0x40
00000000004283dc	bl	__ZN5boost6detail12shared_countD2Ev
00000000004283e0	mov	x0, x20
00000000004283e4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `RasterImageMac::GetMaxClipMargin(double, double, double, cs::RectTemplate<double> const&, cs::PointTemplate3D<double> const&, double, double, CDColor const&)`

- **符号原名**：`__ZN14RasterImageMac16GetMaxClipMarginEdddRKN2cs12RectTemplateIdEERKNS0_15PointTemplate3DIdEEddRK7CDColor`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：73 行

```asm
00000000004287f8	stp	d13, d12, [sp, #-0x70]!
00000000004287fc	stp	d11, d10, [sp, #0x10]
0000000000428800	stp	d9, d8, [sp, #0x20]
0000000000428804	stp	x24, x23, [sp, #0x30]
0000000000428808	stp	x22, x21, [sp, #0x40]
000000000042880c	stp	x20, x19, [sp, #0x50]
0000000000428810	stp	x29, x30, [sp, #0x60]
0000000000428814	add	x29, sp, #0x60
0000000000428818	fmov	d8, d4
000000000042881c	fmov	d12, d3
0000000000428820	mov	x22, x2
0000000000428824	mov	x23, x1
0000000000428828	fmov	d9, d2
000000000042882c	fmov	d10, d1
0000000000428830	fmov	d11, d0
0000000000428834	mov	x24, x0
0000000000428838	ldr	x0, [x0, #0x38]
000000000042883c	bl	__ZNK18CwCoreGraphicsPort16GetQuartzContextEv
0000000000428840	bl	0x5729ec ; symbol stub for: _CGBitmapContextGetWidth
0000000000428844	mov	x19, x0
0000000000428848	ldr	x0, [x24, #0x38]
000000000042884c	bl	__ZNK18CwCoreGraphicsPort16GetQuartzContextEv
0000000000428850	bl	0x5729e0 ; symbol stub for: _CGBitmapContextGetHeight
0000000000428854	mov	x20, x0
0000000000428858	ldr	x0, [x24, #0x38]
000000000042885c	bl	__ZNK18CwCoreGraphicsPort16GetQuartzContextEv
0000000000428860	bl	0x5729c8 ; symbol stub for: _CGBitmapContextGetBytesPerRow
0000000000428864	mov	x21, x0
0000000000428868	ldr	x0, [x24, #0x38]
000000000042886c	bl	__ZNK18CwCoreGraphicsPort16GetQuartzContextEv
0000000000428870	bl	0x5729d4 ; symbol stub for: _CGBitmapContextGetData
0000000000428874	cbz	x20, 0x4288f8
0000000000428878	mov	x8, #0x0
000000000042887c	fmul	d1, d12, d12
0000000000428880	ldp	d3, d0, [x23]
0000000000428884	ldp	d2, d4, [x22]
0000000000428888	fsub	d2, d0, d2
000000000042888c	fsub	d3, d3, d4
0000000000428890	movi	d0, #0000000000000000
0000000000428894	cbz	x19, 0x4288e4
0000000000428898	fmul	d4, d3, d10
000000000042889c	fmul	d5, d3, d3
00000000004288a0	madd	x9, x8, x21, x0
00000000004288a4	mov	x10, x19
00000000004288a8	fmov	d6, d2
00000000004288ac	ldrb	w11, [x9, #0x3]
00000000004288b0	cbz	w11, 0x4288d4
00000000004288b4	fmadd	d7, d6, d11, d4
00000000004288b8	fdiv	d7, d7, d8
00000000004288bc	fcmp	d7, d0
00000000004288c0	b.le	0x4288d4
00000000004288c4	fmadd	d16, d6, d6, d5
00000000004288c8	fmsub	d16, d7, d7, d16
00000000004288cc	fcmp	d16, d1
00000000004288d0	fcsel	d0, d7, d0, mi
00000000004288d4	add	x9, x9, #0x4
00000000004288d8	fadd	d6, d6, d9
00000000004288dc	subs	x10, x10, #0x1
00000000004288e0	b.ne	0x4288ac
00000000004288e4	add	x8, x8, #0x1
00000000004288e8	fadd	d3, d3, d9
00000000004288ec	cmp	x8, x20
00000000004288f0	b.ne	0x428894
00000000004288f4	b	0x4288fc
00000000004288f8	movi	d0, #0000000000000000
00000000004288fc	ldp	x29, x30, [sp, #0x60]
0000000000428900	ldp	x20, x19, [sp, #0x50]
0000000000428904	ldp	x22, x21, [sp, #0x40]
0000000000428908	ldp	x24, x23, [sp, #0x30]
000000000042890c	ldp	d9, d8, [sp, #0x20]
0000000000428910	ldp	d11, d10, [sp, #0x10]
0000000000428914	ldp	d13, d12, [sp], #0x70
0000000000428918	ret
```

### `RasterImageMac::Clone() const`

- **符号原名**：`__ZNK14RasterImageMac5CloneEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
00000000004283ec	sub	sp, sp, #0x50
00000000004283f0	stp	x24, x23, [sp, #0x10]
00000000004283f4	stp	x22, x21, [sp, #0x20]
00000000004283f8	stp	x20, x19, [sp, #0x30]
00000000004283fc	stp	x29, x30, [sp, #0x40]
0000000000428400	add	x29, sp, #0x40
0000000000428404	mov	x20, x0
0000000000428408	mov	x19, x8
000000000042840c	ldur	q0, [x0, #0x8]
0000000000428410	str	q0, [sp]
0000000000428414	mov	w0, #0x48
0000000000428418	bl	0x5759bc ; symbol stub for: __Znwm
000000000042841c	mov	x21, x0
0000000000428420	mov	x1, sp
0000000000428424	bl	__ZN14RasterImageMacC2ERKN2cs12RectTemplateIiEE
0000000000428428	mov	x0, x19
000000000042842c	mov	x1, x21
0000000000428430	bl	__ZN5boost10shared_ptrI11RasterImageEC2I14RasterImageMacEEPT_
0000000000428434	ldr	x0, [x20, #0x38]
0000000000428438	bl	__ZNK18CwCoreGraphicsPort16GetQuartzContextEv
000000000042843c	bl	0x5729e0 ; symbol stub for: _CGBitmapContextGetHeight
0000000000428440	mov	x22, x0
0000000000428444	ldr	x0, [x20, #0x38]
0000000000428448	bl	__ZNK18CwCoreGraphicsPort16GetQuartzContextEv
000000000042844c	bl	0x5729c8 ; symbol stub for: _CGBitmapContextGetBytesPerRow
0000000000428450	mov	x23, x0
0000000000428454	ldr	x0, [x20, #0x38]
0000000000428458	bl	__ZNK18CwCoreGraphicsPort16GetQuartzContextEv
000000000042845c	bl	0x5729d4 ; symbol stub for: _CGBitmapContextGetData
0000000000428460	mov	x24, x0
0000000000428464	ldr	x0, [x21, #0x38]
0000000000428468	bl	__ZNK18CwCoreGraphicsPort16GetQuartzContextEv
000000000042846c	bl	0x5729d4 ; symbol stub for: _CGBitmapContextGetData
0000000000428470	mul	x2, x23, x22
0000000000428474	mov	x1, x24
0000000000428478	bl	0x575e90 ; symbol stub for: _memcpy
000000000042847c	ldr	x8, [x19]
0000000000428480	ldur	q0, [x20, #0x28]
0000000000428484	ldur	q1, [x20, #0x18]
0000000000428488	stur	q1, [x8, #0x18]
000000000042848c	stur	q0, [x8, #0x28]
0000000000428490	ldp	x29, x30, [sp, #0x40]
0000000000428494	ldp	x20, x19, [sp, #0x30]
0000000000428498	ldp	x22, x21, [sp, #0x20]
000000000042849c	ldp	x24, x23, [sp, #0x10]
00000000004284a0	add	sp, sp, #0x50
00000000004284a4	ret
00000000004284a8	mov	x20, x0
00000000004284ac	mov	x0, x21
00000000004284b0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004284b4	b	0x4284d0
00000000004284b8	b	0x4284c4
00000000004284bc	b	0x4284c4
00000000004284c0	b	0x4284c4
00000000004284c4	mov	x20, x0
00000000004284c8	add	x0, x19, #0x8
00000000004284cc	bl	__ZN5boost6detail12shared_countD2Ev
00000000004284d0	mov	x0, x20
00000000004284d4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `RasterImageMac::DrawIntoPort(CwPortBase&, cs::RectTemplate<int> const&, cs::RectTemplate<int> const&) const`

- **符号原名**：`__ZNK14RasterImageMac12DrawIntoPortER10CwPortBaseRKN2cs12RectTemplateIiEES6_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：42 行

```asm
0000000000428750	sub	sp, sp, #0x70
0000000000428754	stp	x22, x21, [sp, #0x40]
0000000000428758	stp	x20, x19, [sp, #0x50]
000000000042875c	stp	x29, x30, [sp, #0x60]
0000000000428760	add	x29, sp, #0x60
0000000000428764	mov	x20, x3
0000000000428768	mov	x21, x2
000000000042876c	mov	x0, x1
0000000000428770	adrp	x1, 603 ; 0x683000
0000000000428774	add	x1, x1, #0x6f0
0000000000428778	adrp	x2, 623 ; 0x697000
000000000042877c	add	x2, x2, #0xed8
0000000000428780	mov	x3, #0x0
0000000000428784	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000428788	mov	x19, x0
000000000042878c	bl	__ZNK18CwCoreGraphicsPort16GetQuartzContextEv
0000000000428790	cbz	x0, 0x4287e4
0000000000428794	mov	x0, x19
0000000000428798	bl	__ZNK18CwCoreGraphicsPort16GetQuartzContextEv
000000000042879c	bl	0x5729bc ; symbol stub for: _CGBitmapContextCreateImage
00000000004287a0	mov	x22, x0
00000000004287a4	mov	x0, x21
00000000004287a8	bl	__ZN17CoreGraphicsUtils15CurRectToCGRectERKN2cs12RectTemplateIiEE
00000000004287ac	stp	d0, d1, [sp, #0x20]
00000000004287b0	stp	d2, d3, [sp, #0x30]
00000000004287b4	mov	x0, x20
00000000004287b8	bl	__ZN17CoreGraphicsUtils15CurRectToCGRectERKN2cs12RectTemplateIiEE
00000000004287bc	stp	d0, d1, [sp]
00000000004287c0	stp	d2, d3, [sp, #0x10]
00000000004287c4	add	x2, sp, #0x20
00000000004287c8	mov	x3, sp
00000000004287cc	movi	d0, #0000000000000000
00000000004287d0	mov	x0, x19
00000000004287d4	mov	x1, x22
00000000004287d8	bl	__ZN18CwCoreGraphicsPort11DrawCGImageEP7CGImageRK6CGRectS4_d
00000000004287dc	mov	x0, x22
00000000004287e0	bl	0x572cc8 ; symbol stub for: _CGImageRelease
00000000004287e4	ldp	x29, x30, [sp, #0x60]
00000000004287e8	ldp	x20, x19, [sp, #0x50]
00000000004287ec	ldp	x22, x21, [sp, #0x40]
00000000004287f0	add	sp, sp, #0x70
00000000004287f4	ret
```

### `RasterImageMac::GetRowPixels(int) const`

- **符号原名**：`__ZNK14RasterImageMac12GetRowPixelsEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：26 行

```asm
00000000004286e8	stp	x22, x21, [sp, #-0x30]!
00000000004286ec	stp	x20, x19, [sp, #0x10]
00000000004286f0	stp	x29, x30, [sp, #0x20]
00000000004286f4	add	x29, sp, #0x20
00000000004286f8	mov	x20, x0
00000000004286fc	mov	x0, #0x0
0000000000428700	tbnz	w1, #0x1f, 0x428740
0000000000428704	mov	x19, x1
0000000000428708	ldr	w8, [x20, #0x8]
000000000042870c	ldr	w9, [x20, #0x10]
0000000000428710	sub	w8, w9, w8
0000000000428714	cmp	w8, w1
0000000000428718	b.le	0x428740
000000000042871c	ldr	x0, [x20, #0x38]
0000000000428720	bl	__ZNK18CwCoreGraphicsPort16GetQuartzContextEv
0000000000428724	bl	0x5729c8 ; symbol stub for: _CGBitmapContextGetBytesPerRow
0000000000428728	mov	x21, x0
000000000042872c	ldr	x0, [x20, #0x38]
0000000000428730	bl	__ZNK18CwCoreGraphicsPort16GetQuartzContextEv
0000000000428734	bl	0x5729d4 ; symbol stub for: _CGBitmapContextGetData
0000000000428738	mov	w8, w19
000000000042873c	madd	x0, x21, x8, x0
0000000000428740	ldp	x29, x30, [sp, #0x20]
0000000000428744	ldp	x20, x19, [sp, #0x10]
0000000000428748	ldp	x22, x21, [sp], #0x30
000000000042874c	ret
```

### `RasterImageMac::~RasterImageMac()`

- **符号原名**：`__ZN14RasterImageMacD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
000000000042891c	stp	x20, x19, [sp, #-0x20]!
0000000000428920	stp	x29, x30, [sp, #0x10]
0000000000428924	add	x29, sp, #0x10
0000000000428928	mov	x19, x0
000000000042892c	adrp	x8, 639 ; 0x6a7000
0000000000428930	add	x8, x8, #0x128
0000000000428934	str	x8, [x0], #0x40
0000000000428938	bl	__ZN5boost6detail12shared_countD2Ev
000000000042893c	mov	x0, x19
0000000000428940	ldp	x29, x30, [sp, #0x10]
0000000000428944	ldp	x20, x19, [sp], #0x20
0000000000428948	ret
```

### `RasterImageMac::~RasterImageMac()`

- **符号原名**：`__ZN14RasterImageMacD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
000000000042894c	stp	x20, x19, [sp, #-0x20]!
0000000000428950	stp	x29, x30, [sp, #0x10]
0000000000428954	add	x29, sp, #0x10
0000000000428958	mov	x19, x0
000000000042895c	adrp	x8, 639 ; 0x6a7000
0000000000428960	add	x8, x8, #0x128
0000000000428964	str	x8, [x0], #0x40
0000000000428968	bl	__ZN5boost6detail12shared_countD2Ev
000000000042896c	mov	x0, x19
0000000000428970	ldp	x29, x30, [sp, #0x10]
0000000000428974	ldp	x20, x19, [sp], #0x20
0000000000428978	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `RasterImageMac::GetPort() const`

- **符号原名**：`__ZNK14RasterImageMac7GetPortEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
00000000004284d8	ldp	x10, x9, [x0, #0x38]
00000000004284dc	stp	x10, x9, [x8]
00000000004284e0	cbz	x9, 0x4284f0
00000000004284e4	add	x8, x9, #0x8
00000000004284e8	mov	w9, #0x1
00000000004284ec	ldadd	w9, w8, [x8]
00000000004284f0	ret
```

### `RasterImageMac::GetBitsRows()`

- **符号原名**：`__ZN14RasterImageMac11GetBitsRowsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
00000000004286cc	stp	x29, x30, [sp, #-0x10]!
00000000004286d0	mov	x29, sp
00000000004286d4	ldr	x0, [x0, #0x38]
00000000004286d8	bl	__ZNK18CwCoreGraphicsPort16GetQuartzContextEv
00000000004286dc	bl	0x5729e0 ; symbol stub for: _CGBitmapContextGetHeight
00000000004286e0	ldp	x29, x30, [sp], #0x10
00000000004286e4	ret
```

