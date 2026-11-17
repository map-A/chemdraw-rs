# 类反汇编规范：`CDGeometryNormalFromPointPlane`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDGeometryNormalFromPointPlane::DrawGraphic(CwPortBase&) const` | 60 | Complex |
| `CDGeometryNormalFromPointPlane::Validate() const` | 122 | Complex |
| `CDGeometryNormalFromPointPlane::~CDGeometryNormalFromPointPlane()` | 1 | Trivial/Inline |
| `CDGeometryNormalFromPointPlane::~CDGeometryNormalFromPointPlane()` | 5 | Medium |
| `CDGeometryNormalFromPointPlane::GetFeatureType() const` | 2 | Trivial/Inline |
| `CDGeometryNormalFromPointPlane::MinBasisObjects() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDGeometryNormalFromPointPlane::Validate() const`

- **符号原名**：`__ZNK30CDGeometryNormalFromPointPlane8ValidateEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：122 行

```asm
00000000001db500	sub	sp, sp, #0xa0
00000000001db504	stp	d11, d10, [sp, #0x50]
00000000001db508	stp	d9, d8, [sp, #0x60]
00000000001db50c	stp	x22, x21, [sp, #0x70]
00000000001db510	stp	x20, x19, [sp, #0x80]
00000000001db514	stp	x29, x30, [sp, #0x90]
00000000001db518	add	x29, sp, #0x90
00000000001db51c	ldrb	w8, [x0, #0x39]
00000000001db520	cbnz	w8, 0x1db6cc
00000000001db524	mov	x19, x0
00000000001db528	bl	__ZNK8CDObject8ValidateEv
00000000001db52c	ldp	x21, x8, [x19, #0x100]
00000000001db530	sub	x8, x8, x21
00000000001db534	cmp	x8, #0x9
00000000001db538	b.lo	0x1db6cc
00000000001db53c	ldr	x0, [x21]
00000000001db540	cbz	x0, 0x1db56c
00000000001db544	adrp	x1, 1208 ; 0x693000
00000000001db548	add	x1, x1, #0x818
00000000001db54c	adrp	x2, 1204 ; 0x68f000
00000000001db550	add	x2, x2, #0xdf8
00000000001db554	mov	x3, #0x0
00000000001db558	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000001db55c	mov	x20, x0
00000000001db560	add	x8, x21, #0x8
00000000001db564	cbnz	x0, 0x1db59c
00000000001db568	b	0x1db570
00000000001db56c	add	x8, x21, #0x8
00000000001db570	ldr	x0, [x8]
00000000001db574	cbz	x0, 0x1db6cc
00000000001db578	adrp	x1, 1208 ; 0x693000
00000000001db57c	add	x1, x1, #0x818
00000000001db580	adrp	x2, 1204 ; 0x68f000
00000000001db584	add	x2, x2, #0xdf8
00000000001db588	mov	x3, #0x0
00000000001db58c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000001db590	mov	x20, x0
00000000001db594	mov	x8, x21
00000000001db598	cbz	x0, 0x1db6cc
00000000001db59c	ldr	x21, [x8]
00000000001db5a0	ldr	x8, [x20]
00000000001db5a4	ldr	x8, [x8, #0xb8]
00000000001db5a8	mov	x0, x20
00000000001db5ac	blr	x8
00000000001db5b0	ldr	x8, [x21]
00000000001db5b4	ldr	x8, [x8, #0xb8]
00000000001db5b8	mov	x0, x21
00000000001db5bc	blr	x8
00000000001db5c0	add	x22, x20, #0x178
00000000001db5c4	ldr	q0, [x22]
00000000001db5c8	str	q0, [sp]
00000000001db5cc	ldr	d8, [x20, #0x188]
00000000001db5d0	ldr	x8, [x21]
00000000001db5d4	ldr	x9, [x8, #0x1f8]
00000000001db5d8	add	x8, sp, #0x10
00000000001db5dc	mov	x0, x21
00000000001db5e0	blr	x9
00000000001db5e4	add	x1, x20, #0x118
00000000001db5e8	add	x8, sp, #0x30
00000000001db5ec	add	x0, sp, #0x10
00000000001db5f0	mov	x2, x22
00000000001db5f4	bl	0x574228 ; symbol stub for: __ZN2cs12PointToPlaneERKNS_15PointTemplate3DIdEES3_S3_
00000000001db5f8	ldr	x8, [x21]
00000000001db5fc	ldr	x9, [x8, #0x1f8]
00000000001db600	add	x8, sp, #0x10
00000000001db604	mov	x0, x21
00000000001db608	blr	x9
00000000001db60c	ldr	d1, [sp, #0x20]
00000000001db610	ldr	d0, [sp, #0x40]
00000000001db614	fsub	d2, d1, d0
00000000001db618	ldr	q3, [sp, #0x10]
00000000001db61c	ldr	q1, [sp, #0x30]
00000000001db620	fsub.2d	v3, v3, v1
00000000001db624	str	q3, [x19, #0x130]
00000000001db628	str	d2, [x19, #0x140]
00000000001db62c	mov	d2, v1[1]
00000000001db630	fmul.d	d3, d2, v1[1]
00000000001db634	fmla.d	d3, d1, v1[0]
00000000001db638	fmadd	d3, d0, d0, d3
00000000001db63c	fsqrt	d3, d3
00000000001db640	fmov	d4, #1.00000000
00000000001db644	fcmp	d3, d4
00000000001db648	b.pl	0x1db664
00000000001db64c	ldr	q0, [sp]
00000000001db650	fneg.2d	v1, v0
00000000001db654	fneg	d0, d8
00000000001db658	str	q1, [sp, #0x30]
00000000001db65c	mov	d2, v1[1]
00000000001db660	b	0x1db684
00000000001db664	adrp	x8, 941 ; 0x588000
00000000001db668	ldr	d4, [x8, #0x3a0]
00000000001db66c	fcmp	d3, d4
00000000001db670	b.le	0x1db688
00000000001db674	fdiv	d1, d1, d3
00000000001db678	fdiv	d2, d2, d3
00000000001db67c	stp	d1, d2, [sp, #0x30]
00000000001db680	fdiv	d0, d0, d3
00000000001db684	str	d0, [sp, #0x40]
00000000001db688	mov	x8, #0x4049000000000000
00000000001db68c	fmov	d3, x8
00000000001db690	fmul	d8, d1, d3
00000000001db694	fmul	d9, d2, d3
00000000001db698	fmul	d10, d0, d3
00000000001db69c	mov	x0, x19
00000000001db6a0	bl	__ZNK8CDObject14GetPropLineWidEv
00000000001db6a4	fmul	d1, d8, d0
00000000001db6a8	fmul	d2, d9, d0
00000000001db6ac	fmul	d0, d10, d0
00000000001db6b0	ldp	d3, d4, [x19, #0x130]
00000000001db6b4	fsub	d1, d3, d1
00000000001db6b8	fsub	d2, d4, d2
00000000001db6bc	ldr	d3, [x19, #0x140]
00000000001db6c0	fsub	d0, d3, d0
00000000001db6c4	stp	d1, d2, [x19, #0x118]
00000000001db6c8	str	d0, [x19, #0x128]
00000000001db6cc	ldp	x29, x30, [sp, #0x90]
00000000001db6d0	ldp	x20, x19, [sp, #0x80]
00000000001db6d4	ldp	x22, x21, [sp, #0x70]
00000000001db6d8	ldp	d9, d8, [sp, #0x60]
00000000001db6dc	ldp	d11, d10, [sp, #0x50]
00000000001db6e0	add	sp, sp, #0xa0
00000000001db6e4	ret
```

### `CDGeometryNormalFromPointPlane::DrawGraphic(CwPortBase&) const`

- **符号原名**：`__ZNK30CDGeometryNormalFromPointPlane11DrawGraphicER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：60 行

```asm
00000000001da6ec	sub	sp, sp, #0x40
00000000001da6f0	stp	x22, x21, [sp, #0x10]
00000000001da6f4	stp	x20, x19, [sp, #0x20]
00000000001da6f8	stp	x29, x30, [sp, #0x30]
00000000001da6fc	add	x29, sp, #0x30
00000000001da700	mov	x19, x1
00000000001da704	mov	x21, x0
00000000001da708	ldr	x8, [x0]
00000000001da70c	ldr	x8, [x8, #0xb8]
00000000001da710	blr	x8
00000000001da714	ldr	x8, [x21, #0x70]
00000000001da718	ldr	x1, [x8, #0x8]
00000000001da71c	mov	x0, sp
00000000001da720	bl	__ZN12UndoDisablerC1EP12DocumentBase
00000000001da724	mov	w0, #0x240
00000000001da728	bl	0x5759bc ; symbol stub for: __Znwm
00000000001da72c	mov	x20, x0
00000000001da730	ldr	x1, [x21, #0x70]
00000000001da734	bl	__ZN7CDArrowC1EPK4Page
00000000001da738	mov	x0, x20
00000000001da73c	mov	w1, #0x14
00000000001da740	bl	__ZN7CDArrow12ApplySubtypeE9ArrowType
00000000001da744	add	x1, x21, #0x118
00000000001da748	add	x2, x21, #0x130
00000000001da74c	mov	x0, x20
00000000001da750	bl	__ZN7CDArrow14SetStartAndEndERKN2cs15PointTemplate3DIdEES4_
00000000001da754	add	x1, x21, #0x98
00000000001da758	mov	x0, x20
00000000001da75c	bl	__ZN8CDObject15SetDrawSettingsERKNSt3__13mapI10CDXDatumID9CDVariantNS0_4lessIS2_EENS0_9allocatorINS0_4pairIKS2_S3_EEEEEE
00000000001da760	ldr	x8, [x20]
00000000001da764	ldr	x8, [x8, #0x240]
00000000001da768	mov	x0, x20
00000000001da76c	mov	x1, x19
00000000001da770	blr	x8
00000000001da774	ldr	x8, [x20]
00000000001da778	ldr	x8, [x8, #0x8]
00000000001da77c	mov	x0, x20
00000000001da780	blr	x8
00000000001da784	mov	x0, sp
00000000001da788	bl	__ZN12UndoDisablerD1Ev
00000000001da78c	ldp	x29, x30, [sp, #0x30]
00000000001da790	ldp	x20, x19, [sp, #0x20]
00000000001da794	ldp	x22, x21, [sp, #0x10]
00000000001da798	add	sp, sp, #0x40
00000000001da79c	ret
00000000001da7a0	mov	x19, x0
00000000001da7a4	mov	x0, x20
00000000001da7a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001da7ac	b	0x1da7cc
00000000001da7b0	mov	x19, x0
00000000001da7b4	b	0x1da7cc
00000000001da7b8	mov	x19, x0
00000000001da7bc	ldr	x8, [x20]
00000000001da7c0	ldr	x8, [x8, #0x8]
00000000001da7c4	mov	x0, x20
00000000001da7c8	blr	x8
00000000001da7cc	mov	x0, sp
00000000001da7d0	bl	__ZN12UndoDisablerD1Ev
00000000001da7d4	mov	x0, x19
00000000001da7d8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGeometryNormalFromPointPlane::~CDGeometryNormalFromPointPlane()`

- **符号原名**：`__ZN30CDGeometryNormalFromPointPlaneD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000001dc480	stp	x29, x30, [sp, #-0x10]!
00000000001dc484	mov	x29, sp
00000000001dc488	bl	__ZN10CDGeometryD2Ev
00000000001dc48c	ldp	x29, x30, [sp], #0x10
00000000001dc490	b	0x5759a4 ; symbol stub for: __ZdlPv
```

