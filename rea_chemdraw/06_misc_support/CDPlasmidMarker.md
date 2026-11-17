# 类反汇编规范：`CDPlasmidMarker`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：12

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDPlasmidMarker::CDPlasmidMarker(Page const*, int, CDPlasmidMap*)` | 36 | Complex |
| `CDPlasmidMarker::CDPlasmidMarker(Page const*, int, CDPlasmidMap*)` | 1 | Trivial/Inline |
| `CDPlasmidMarker::IsHitByTool(ToolID, short, cs::PointTemplate3D<double> const&, bool, bool) const` | 7 | Medium |
| `CDPlasmidMarker::Overlaps() const` | 38 | Complex |
| `CDPlasmidMarker::GetParentBounds() const` | 34 | Complex |
| `CDPlasmidMarker::CreateUndoDeleteObject()` | 18 | Medium |
| `CDPlasmidMarker::IsLassoed() const` | 59 | Complex |
| `CDPlasmidMarker::SetMarkerValue(int, bool, double)` | 242 | Complex |
| `CDPlasmidMarker::WriteCDX(CdSelection const&, int&) const` | 40 | Complex |
| `CDPlasmidMarker::WriteCDX(CdSelection const&, int&, CDXGraphicObject*) const` | 64 | Complex |
| `CDPlasmidMarker::~CDPlasmidMarker()` | 1 | Trivial/Inline |
| `CDPlasmidMarker::~CDPlasmidMarker()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDPlasmidMarker::SetMarkerValue(int, bool, double)`

- **符号原名**：`__ZN15CDPlasmidMarker14SetMarkerValueEibd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：242 行

```asm
00000000003ea578	sub	sp, sp, #0xd0
00000000003ea57c	stp	d15, d14, [sp, #0x50]
00000000003ea580	stp	d13, d12, [sp, #0x60]
00000000003ea584	stp	d11, d10, [sp, #0x70]
00000000003ea588	stp	d9, d8, [sp, #0x80]
00000000003ea58c	stp	x24, x23, [sp, #0x90]
00000000003ea590	stp	x22, x21, [sp, #0xa0]
00000000003ea594	stp	x20, x19, [sp, #0xb0]
00000000003ea598	stp	x29, x30, [sp, #0xc0]
00000000003ea59c	add	x29, sp, #0xc0
00000000003ea5a0	fmov	d8, d0
00000000003ea5a4	mov	x20, x2
00000000003ea5a8	mov	x21, x1
00000000003ea5ac	mov	x19, x0
00000000003ea5b0	mov	w0, #0x60
00000000003ea5b4	bl	0x5759bc ; symbol stub for: __Znwm
00000000003ea5b8	mov	x22, x0
00000000003ea5bc	mov	x1, x19
00000000003ea5c0	bl	__ZN14UndoMoveMarkerC2EP15CDPlasmidMarker
00000000003ea5c4	ldr	x8, [x19]
00000000003ea5c8	ldr	x8, [x8, #0x1c8]
00000000003ea5cc	mov	x0, x19
00000000003ea5d0	mov	x1, x22
00000000003ea5d4	mov	w2, #0x0
00000000003ea5d8	blr	x8
00000000003ea5dc	cmp	w21, #0x1
00000000003ea5e0	csinc	w8, w21, wzr, gt
00000000003ea5e4	ldr	x9, [x19, #0x2c0]
00000000003ea5e8	ldr	w9, [x9, #0x120]
00000000003ea5ec	cmp	w8, w9
00000000003ea5f0	csel	w21, w8, w9, lt
00000000003ea5f4	mov	x0, x19
00000000003ea5f8	bl	__ZNK11CDObjectTag13GetInt32ValueEv
00000000003ea5fc	add	x8, sp, #0x38
00000000003ea600	mov	x1, #0x0
00000000003ea604	bl	0x5743d8 ; symbol stub for: __ZN2cs8NumToStrEiPKc
00000000003ea608	mov	x0, x19
00000000003ea60c	bl	__ZNK11CDObjectTag13GetInt32ValueEv
00000000003ea610	adrp	x22, 414 ; 0x588000
00000000003ea614	subs	w23, w21, w0
00000000003ea618	b.eq	0x3ea6d4
00000000003ea61c	ldr	x8, [x19, #0x2c0]
00000000003ea620	ldp	d9, d10, [x8, #0x130]
00000000003ea624	ldr	w24, [x8, #0x120]
00000000003ea628	ldr	x8, [x19]
00000000003ea62c	ldr	x9, [x8, #0x1f8]
00000000003ea630	mov	x8, sp
00000000003ea634	mov	x0, x19
00000000003ea638	blr	x9
00000000003ea63c	scvtf	d0, w23
00000000003ea640	scvtf	d1, w24
00000000003ea644	fdiv	d0, d0, d1
00000000003ea648	ldr	d1, [x22, #0x538]
00000000003ea64c	fmul	d0, d0, d1
00000000003ea650	bl	0x575aac ; symbol stub for: ___sincos_stret
00000000003ea654	movi	d2, #0000000000000000
00000000003ea658	fsub	d3, d2, d10
00000000003ea65c	fsub	d4, d2, d9
00000000003ea660	fmul	d5, d4, d0
00000000003ea664	fmadd	d5, d1, d3, d5
00000000003ea668	fadd	d5, d10, d5
00000000003ea66c	fneg	d6, d0
00000000003ea670	fmul	d3, d3, d6
00000000003ea674	fmadd	d3, d1, d4, d3
00000000003ea678	fadd	d3, d9, d3
00000000003ea67c	fmul	d4, d0, d2
00000000003ea680	fadd	d6, d1, d4
00000000003ea684	fnmsub	d7, d1, d2, d0
00000000003ea688	fmadd	d0, d1, d2, d0
00000000003ea68c	fsub	d1, d1, d4
00000000003ea690	ldp	d2, d4, [sp]
00000000003ea694	fmul	d7, d7, d4
00000000003ea698	fmadd	d1, d1, d2, d7
00000000003ea69c	fadd	d1, d3, d1
00000000003ea6a0	fmul	d3, d6, d4
00000000003ea6a4	fmadd	d0, d0, d2, d3
00000000003ea6a8	fadd	d0, d5, d0
00000000003ea6ac	stp	d1, d0, [sp, #0x20]
00000000003ea6b0	ldr	d0, [sp, #0x10]
00000000003ea6b4	str	d0, [sp, #0x30]
00000000003ea6b8	add	x1, sp, #0x20
00000000003ea6bc	mov	x0, x19
00000000003ea6c0	bl	__ZN8CDMarker21UpdateDisplayPositionERKN2cs15PointTemplate3DIdEE
00000000003ea6c4	ldr	x0, [x19, #0x2c0]
00000000003ea6c8	ldr	x8, [x0]
00000000003ea6cc	ldr	x8, [x8, #0xb0]
00000000003ea6d0	blr	x8
00000000003ea6d4	mov	x0, x19
00000000003ea6d8	bl	__ZNK11CDObjectTag13GetInt32ValueEv
00000000003ea6dc	cmp	w21, w0
00000000003ea6e0	b.eq	0x3ea6f0
00000000003ea6e4	mov	x0, x19
00000000003ea6e8	mov	x1, x21
00000000003ea6ec	bl	__ZN11CDObjectTag11SetTagValueEi
00000000003ea6f0	add	x1, sp, #0x38
00000000003ea6f4	mov	x0, x19
00000000003ea6f8	bl	__ZN8CDMarker14SetMarkerValueERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003ea6fc	ldr	x8, [x19, #0x2c0]
00000000003ea700	scvtf	d0, w21
00000000003ea704	ldr	w9, [x8, #0x120]
00000000003ea708	scvtf	d1, w9
00000000003ea70c	fdiv	d0, d0, d1
00000000003ea710	ldr	d1, [x22, #0x538]
00000000003ea714	fmul	d0, d0, d1
00000000003ea718	ldp	d14, d12, [x8, #0x128]
00000000003ea71c	ldp	d13, d11, [x8, #0x138]
00000000003ea720	bl	0x575aac ; symbol stub for: ___sincos_stret
00000000003ea724	fmov	d9, d0
00000000003ea728	fmov	d10, d1
00000000003ea72c	ldr	x8, [x19]
00000000003ea730	ldr	x9, [x8, #0x1f8]
00000000003ea734	add	x8, sp, #0x20
00000000003ea738	mov	x0, x19
00000000003ea73c	blr	x9
00000000003ea740	movi	d0, #0000000000000000
00000000003ea744	fmul	d1, d14, d0
00000000003ea748	fadd	d1, d14, d1
00000000003ea74c	fmul	d2, d1, d9
00000000003ea750	fmadd	d2, d10, d0, d2
00000000003ea754	fadd	d12, d12, d2
00000000003ea758	fmul	d0, d9, d0
00000000003ea75c	fmsub	d0, d1, d10, d0
00000000003ea760	fadd	d9, d13, d0
00000000003ea764	ldp	d0, d1, [sp, #0x20]
00000000003ea768	fsub	d10, d0, d12
00000000003ea76c	fsub	d13, d1, d9
00000000003ea770	ldr	d0, [sp, #0x30]
00000000003ea774	fsub	d14, d0, d11
00000000003ea778	fcmp	d8, #0.0
00000000003ea77c	adrp	x21, 414 ; 0x588000
00000000003ea780	b.eq	0x3ea7e0
00000000003ea784	fmul	d0, d13, d13
00000000003ea788	fmadd	d0, d10, d10, d0
00000000003ea78c	fmadd	d0, d14, d14, d0
00000000003ea790	fsqrt	d0, d0
00000000003ea794	ldr	d1, [x21, #0x3a0]
00000000003ea798	fcmp	d0, d1
00000000003ea79c	b.le	0x3ea7b0
00000000003ea7a0	fdiv	d0, d8, d0
00000000003ea7a4	fmul	d10, d10, d0
00000000003ea7a8	fmul	d13, d13, d0
00000000003ea7ac	fmul	d14, d14, d0
00000000003ea7b0	fadd	d0, d12, d10
00000000003ea7b4	fadd	d1, d9, d13
00000000003ea7b8	fadd	d2, d11, d14
00000000003ea7bc	stp	d0, d1, [sp, #0x20]
00000000003ea7c0	str	d2, [sp, #0x30]
00000000003ea7c4	add	x1, sp, #0x20
00000000003ea7c8	mov	x0, x19
00000000003ea7cc	bl	__ZN8CDMarker21UpdateDisplayPositionERKN2cs15PointTemplate3DIdEE
00000000003ea7d0	ldr	x0, [x19, #0x2c0]
00000000003ea7d4	ldr	x8, [x0]
00000000003ea7d8	ldr	x8, [x8, #0xb0]
00000000003ea7dc	blr	x8
00000000003ea7e0	cbz	w20, 0x3ea878
00000000003ea7e4	mov	w20, #0x0
00000000003ea7e8	ldr	d8, [x21, #0x3a0]
00000000003ea7ec	adrp	x8, 416 ; 0x58a000
00000000003ea7f0	ldr	d15, [x8, #0xe60]
00000000003ea7f4	ldr	x8, [x19]
00000000003ea7f8	ldr	x8, [x8, #0x4e0]
00000000003ea7fc	mov	x0, x19
00000000003ea800	blr	x8
00000000003ea804	cbz	w0, 0x3ea878
00000000003ea808	fmul	d0, d13, d13
00000000003ea80c	fmadd	d0, d10, d10, d0
00000000003ea810	fmadd	d1, d14, d14, d0
00000000003ea814	fsqrt	d1, d1
00000000003ea818	fcmp	d1, d8
00000000003ea81c	b.le	0x3ea840
00000000003ea820	ldr	x8, [x19, #0x2c0]
00000000003ea824	ldr	d2, [x8, #0x128]
00000000003ea828	fsqrt	d0, d0
00000000003ea82c	fmadd	d0, d2, d15, d0
00000000003ea830	fdiv	d0, d0, d1
00000000003ea834	fmul	d10, d10, d0
00000000003ea838	fmul	d13, d13, d0
00000000003ea83c	fmul	d14, d14, d0
00000000003ea840	fadd	d0, d12, d10
00000000003ea844	fadd	d1, d9, d13
00000000003ea848	fadd	d2, d11, d14
00000000003ea84c	stp	d0, d1, [sp, #0x20]
00000000003ea850	str	d2, [sp, #0x30]
00000000003ea854	add	x1, sp, #0x20
00000000003ea858	mov	x0, x19
00000000003ea85c	bl	__ZN8CDMarker21UpdateDisplayPositionERKN2cs15PointTemplate3DIdEE
00000000003ea860	ldr	x0, [x19, #0x2c0]
00000000003ea864	ldr	x8, [x0]
00000000003ea868	ldr	x8, [x8, #0xb0]
00000000003ea86c	mov	w20, #0x1
00000000003ea870	blr	x8
00000000003ea874	b	0x3ea7f4
00000000003ea878	ldr	x8, [x19]
00000000003ea87c	ldr	x9, [x8, #0x1f8]
00000000003ea880	mov	x8, sp
00000000003ea884	mov	x0, x19
00000000003ea888	blr	x9
00000000003ea88c	add	x0, x19, #0x210
00000000003ea890	ldr	x8, [x19, #0x2c0]
00000000003ea894	ldr	d0, [sp, #0x10]
00000000003ea898	ldr	d1, [x8, #0x140]
00000000003ea89c	fsub	d0, d0, d1
00000000003ea8a0	ldr	q1, [sp]
00000000003ea8a4	ldr	q2, [x8, #0x130]
00000000003ea8a8	fsub.2d	v1, v1, v2
00000000003ea8ac	str	q1, [sp, #0x20]
00000000003ea8b0	str	d0, [sp, #0x30]
00000000003ea8b4	add	x1, sp, #0x20
00000000003ea8b8	bl	__ZN20CDPositionableObject20SetPositioningOffsetERKN2cs15PointTemplate3DIdEE
00000000003ea8bc	ldrsb	w8, [sp, #0x4f]
00000000003ea8c0	tbz	w8, #0x1f, 0x3ea8cc
00000000003ea8c4	ldr	x0, [sp, #0x38]
00000000003ea8c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ea8cc	and	w0, w20, #0x1
00000000003ea8d0	ldp	x29, x30, [sp, #0xc0]
00000000003ea8d4	ldp	x20, x19, [sp, #0xb0]
00000000003ea8d8	ldp	x22, x21, [sp, #0xa0]
00000000003ea8dc	ldp	x24, x23, [sp, #0x90]
00000000003ea8e0	ldp	d9, d8, [sp, #0x80]
00000000003ea8e4	ldp	d11, d10, [sp, #0x70]
00000000003ea8e8	ldp	d13, d12, [sp, #0x60]
00000000003ea8ec	ldp	d15, d14, [sp, #0x50]
00000000003ea8f0	add	sp, sp, #0xd0
00000000003ea8f4	ret
00000000003ea8f8	b	0x3ea924
00000000003ea8fc	b	0x3ea924
00000000003ea900	b	0x3ea924
00000000003ea904	b	0x3ea924
00000000003ea908	b	0x3ea924
00000000003ea90c	mov	x19, x0
00000000003ea910	mov	x0, x22
00000000003ea914	b	0x3ea934
00000000003ea918	b	0x3ea924
00000000003ea91c	b	0x3ea924
00000000003ea920	b	0x3ea924
00000000003ea924	mov	x19, x0
00000000003ea928	ldrsb	w8, [sp, #0x4f]
00000000003ea92c	tbz	w8, #0x1f, 0x3ea938
00000000003ea930	ldr	x0, [sp, #0x38]
00000000003ea934	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ea938	mov	x0, x19
00000000003ea93c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPlasmidMarker::WriteCDX(CdSelection const&, int&, CDXGraphicObject*) const`

- **符号原名**：`__ZNK15CDPlasmidMarker8WriteCDXERK11CdSelectionRiP16CDXGraphicObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：64 行

```asm
00000000003eb06c	sub	sp, sp, #0x60
00000000003eb070	stp	x24, x23, [sp, #0x20]
00000000003eb074	stp	x22, x21, [sp, #0x30]
00000000003eb078	stp	x20, x19, [sp, #0x40]
00000000003eb07c	stp	x29, x30, [sp, #0x50]
00000000003eb080	add	x29, sp, #0x50
00000000003eb084	cbz	x3, 0x3eb154
00000000003eb088	mov	x19, x3
00000000003eb08c	mov	x20, x2
00000000003eb090	mov	x21, x1
00000000003eb094	mov	x22, x0
00000000003eb098	adrp	x1, 655 ; 0x67a000
00000000003eb09c	ldr	x1, [x1, #0x808] ; literal pool symbol address: __ZTI16CDXGraphicObject
00000000003eb0a0	adrp	x2, 655 ; 0x67a000
00000000003eb0a4	ldr	x2, [x2, #0x810] ; literal pool symbol address: __ZTI16CDXPlasmidMarker
00000000003eb0a8	mov	x0, x3
00000000003eb0ac	mov	x3, #0x0
00000000003eb0b0	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003eb0b4	cbz	x0, 0x3eb154
00000000003eb0b8	mov	x23, x0
00000000003eb0bc	ldr	x8, [x22]
00000000003eb0c0	ldr	x9, [x8, #0x1f8]
00000000003eb0c4	add	x8, sp, #0x8
00000000003eb0c8	mov	x0, x22
00000000003eb0cc	blr	x9
00000000003eb0d0	ldr	x8, [x22, #0x2c0]
00000000003eb0d4	ldp	d0, d1, [sp, #0x8]
00000000003eb0d8	ldp	d3, d2, [x8, #0x128]
00000000003eb0dc	fsub	d0, d2, d0
00000000003eb0e0	ldr	d2, [x8, #0x138]
00000000003eb0e4	fsub	d1, d2, d1
00000000003eb0e8	fmul	d1, d1, d1
00000000003eb0ec	fmadd	d0, d0, d0, d1
00000000003eb0f0	fsqrt	d0, d0
00000000003eb0f4	fdiv	d0, d0, d3
00000000003eb0f8	fmov	d1, #-1.00000000
00000000003eb0fc	fadd	d0, d0, d1
00000000003eb100	mov	x8, #0x40f0000000000000
00000000003eb104	fmov	d1, x8
00000000003eb108	fmul	d0, d0, d1
00000000003eb10c	fmov	d1, #20.00000000
00000000003eb110	fdiv	d0, d0, d1
00000000003eb114	fcvtzs	w8, d0
00000000003eb118	str	w8, [x23, #0x190]
00000000003eb11c	ldr	x0, [x22, #0x2b0]
00000000003eb120	ldr	x8, [x0]
00000000003eb124	ldr	x8, [x8, #0x330]
00000000003eb128	mov	x1, x21
00000000003eb12c	mov	x2, x20
00000000003eb130	blr	x8
00000000003eb134	mov	x1, x0
00000000003eb138	mov	x0, x23
00000000003eb13c	bl	0x5748e8 ; symbol stub for: __ZN9CDXObject8AddChildEPS_
00000000003eb140	mov	x0, x22
00000000003eb144	mov	x1, x21
00000000003eb148	mov	x2, x20
00000000003eb14c	mov	x3, x19
00000000003eb150	bl	__ZNK11CDObjectTag8WriteCDXERK11CdSelectionRiP16CDXGraphicObject
00000000003eb154	ldp	x29, x30, [sp, #0x50]
00000000003eb158	ldp	x20, x19, [sp, #0x40]
00000000003eb15c	ldp	x22, x21, [sp, #0x30]
00000000003eb160	ldp	x24, x23, [sp, #0x20]
00000000003eb164	add	sp, sp, #0x60
00000000003eb168	ret
```

### `CDPlasmidMarker::IsLassoed() const`

- **符号原名**：`__ZNK15CDPlasmidMarker9IsLassoedEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
00000000003e6944	stp	x22, x21, [sp, #-0x30]!
00000000003e6948	stp	x20, x19, [sp, #0x10]
00000000003e694c	stp	x29, x30, [sp, #0x20]
00000000003e6950	add	x29, sp, #0x20
00000000003e6954	mov	x19, x0
00000000003e6958	ldr	x0, [x0, #0x2c0]
00000000003e695c	cbz	x0, 0x3e6a18
00000000003e6960	ldr	x8, [x0]
00000000003e6964	ldr	x8, [x8, #0xd8]
00000000003e6968	blr	x8
00000000003e696c	ldr	x21, [x0]
00000000003e6970	ldr	x0, [x19, #0x2c0]
00000000003e6974	ldr	x8, [x0]
00000000003e6978	ldr	x8, [x8, #0xd8]
00000000003e697c	blr	x8
00000000003e6980	add	x8, x0, #0x8
00000000003e6984	cmp	x21, x8
00000000003e6988	b.eq	0x3e6a18
00000000003e698c	ldr	x0, [x19, #0x2c0]
00000000003e6990	ldp	x8, x9, [x0, #0x108]
00000000003e6994	cmp	x8, x9
00000000003e6998	b.eq	0x3e69bc
00000000003e699c	ldr	w10, [x21, #0x1c]
00000000003e69a0	ldr	x11, [x8]
00000000003e69a4	ldr	w12, [x11, #0x2c]
00000000003e69a8	cmp	w12, w10
00000000003e69ac	b.eq	0x3e69c0
00000000003e69b0	add	x8, x8, #0x8
00000000003e69b4	cmp	x8, x9
00000000003e69b8	b.ne	0x3e69a0
00000000003e69bc	mov	x11, #0x0
00000000003e69c0	cmp	x11, x19
00000000003e69c4	cset	w20, eq
00000000003e69c8	b.eq	0x3e6a1c
00000000003e69cc	ldr	x8, [x21, #0x8]
00000000003e69d0	cbz	x8, 0x3e69e4
00000000003e69d4	mov	x22, x8
00000000003e69d8	ldr	x8, [x8]
00000000003e69dc	cbnz	x8, 0x3e69d4
00000000003e69e0	b	0x3e69f8
00000000003e69e4	ldr	x22, [x21, #0x10]
00000000003e69e8	ldr	x8, [x22]
00000000003e69ec	cmp	x8, x21
00000000003e69f0	mov	x21, x22
00000000003e69f4	b.ne	0x3e69e4
00000000003e69f8	ldr	x8, [x0]
00000000003e69fc	ldr	x8, [x8, #0xd8]
00000000003e6a00	blr	x8
00000000003e6a04	add	x8, x0, #0x8
00000000003e6a08	mov	x21, x22
00000000003e6a0c	cmp	x22, x8
00000000003e6a10	b.ne	0x3e698c
00000000003e6a14	b	0x3e6a1c
00000000003e6a18	mov	w20, #0x0
00000000003e6a1c	mov	x0, x20
00000000003e6a20	ldp	x29, x30, [sp, #0x20]
00000000003e6a24	ldp	x20, x19, [sp, #0x10]
00000000003e6a28	ldp	x22, x21, [sp], #0x30
00000000003e6a2c	ret
```

### `CDPlasmidMarker::WriteCDX(CdSelection const&, int&) const`

- **符号原名**：`__ZNK15CDPlasmidMarker8WriteCDXERK11CdSelectionRi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
00000000003eafcc	stp	x22, x21, [sp, #-0x30]!
00000000003eafd0	stp	x20, x19, [sp, #0x10]
00000000003eafd4	stp	x29, x30, [sp, #0x20]
00000000003eafd8	add	x29, sp, #0x20
00000000003eafdc	mov	x20, x2
00000000003eafe0	mov	x22, x1
00000000003eafe4	mov	x21, x0
00000000003eafe8	mov	w0, #0x198
00000000003eafec	bl	0x5759bc ; symbol stub for: __Znwm
00000000003eaff0	mov	x19, x0
00000000003eaff4	ldr	w1, [x21, #0x2c]
00000000003eaff8	bl	0x573b2c ; symbol stub for: __ZN16CDXPlasmidMarkerC1Ei
00000000003eaffc	ldr	x8, [x21]
00000000003eb000	ldr	x8, [x8, #0x340]
00000000003eb004	mov	x0, x21
00000000003eb008	mov	x1, x22
00000000003eb00c	mov	x2, x20
00000000003eb010	mov	x3, x19
00000000003eb014	blr	x8
00000000003eb018	mov	x0, x22
00000000003eb01c	mov	x1, x20
00000000003eb020	mov	x2, x21
00000000003eb024	mov	x3, x19
00000000003eb028	bl	__Z18WriteCDObjectToCDXRK11CdSelectionRiPK8CDObjectP16CDXGraphicObject
00000000003eb02c	mov	x0, x19
00000000003eb030	ldp	x29, x30, [sp, #0x20]
00000000003eb034	ldp	x20, x19, [sp, #0x10]
00000000003eb038	ldp	x22, x21, [sp], #0x30
00000000003eb03c	ret
00000000003eb040	mov	x20, x0
00000000003eb044	mov	x0, x19
00000000003eb048	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003eb04c	b	0x3eb064
00000000003eb050	mov	x20, x0
00000000003eb054	ldr	x8, [x19]
00000000003eb058	ldr	x8, [x8, #0x48]
00000000003eb05c	mov	x0, x19
00000000003eb060	blr	x8
00000000003eb064	mov	x0, x20
00000000003eb068	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPlasmidMarker::Overlaps() const`

- **符号原名**：`__ZNK15CDPlasmidMarker8OverlapsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：38 行

```asm
00000000003e675c	sub	sp, sp, #0x60
00000000003e6760	stp	x20, x19, [sp, #0x40]
00000000003e6764	stp	x29, x30, [sp, #0x50]
00000000003e6768	add	x29, sp, #0x50
00000000003e676c	mov	x19, x0
00000000003e6770	mov	x8, sp
00000000003e6774	bl	__ZNK6CDText12GetOwnBoundsEv
00000000003e6778	mov	x0, x19
00000000003e677c	bl	__ZNK8CDObject18GetInternToleranceEv
00000000003e6780	dup.2d	v0, v0[0]
00000000003e6784	ldp	q1, q2, [sp]
00000000003e6788	fsub.2d	v1, v1, v0
00000000003e678c	fadd.2d	v0, v0, v2
00000000003e6790	stp	q1, q0, [sp, #0x20]
00000000003e6794	ldr	x8, [x19, #0x2c0]
00000000003e6798	ldr	x20, [x8, #0x108]
00000000003e679c	ldr	x9, [x8, #0x110]
00000000003e67a0	cmp	x20, x9
00000000003e67a4	b.eq	0x3e67d8
00000000003e67a8	ldr	x0, [x20]
00000000003e67ac	cmp	x0, x19
00000000003e67b0	b.eq	0x3e67d0
00000000003e67b4	mov	x8, sp
00000000003e67b8	bl	__ZNK6CDText12GetOwnBoundsEv
00000000003e67bc	mov	x0, sp
00000000003e67c0	add	x1, sp, #0x20
00000000003e67c4	bl	__ZNK2cs12RectTemplateIdE8OverlapsERKS1_
00000000003e67c8	tbnz	w0, #0x0, 0x3e67e0
00000000003e67cc	ldr	x8, [x19, #0x2c0]
00000000003e67d0	add	x20, x20, #0x8
00000000003e67d4	b	0x3e679c
00000000003e67d8	mov	w0, #0x0
00000000003e67dc	b	0x3e67e4
00000000003e67e0	mov	w0, #0x1
00000000003e67e4	ldp	x29, x30, [sp, #0x50]
00000000003e67e8	ldp	x20, x19, [sp, #0x40]
00000000003e67ec	add	sp, sp, #0x60
00000000003e67f0	ret
```

### `CDPlasmidMarker::CDPlasmidMarker(Page const*, int, CDPlasmidMap*)`

- **符号原名**：`__ZN15CDPlasmidMarkerC2EPK4PageiP12CDPlasmidMap`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
00000000003e66ac	sub	sp, sp, #0x30
00000000003e66b0	stp	x20, x19, [sp, #0x10]
00000000003e66b4	stp	x29, x30, [sp, #0x20]
00000000003e66b8	add	x29, sp, #0x20
00000000003e66bc	mov	x20, x3
00000000003e66c0	mov	x19, x0
00000000003e66c4	bl	__ZN8CDMarkerC2EPK4Pagei
00000000003e66c8	adrp	x8, 703 ; 0x6a5000
00000000003e66cc	add	x8, x8, #0x468
00000000003e66d0	str	x8, [x0]
00000000003e66d4	add	x8, x8, #0x518
00000000003e66d8	str	x8, [x0, #0x210]
00000000003e66dc	str	x20, [x0, #0x2c0]
00000000003e66e0	mov	x1, x20
00000000003e66e4	bl	__ZN11CDObjectTag8SetOwnerEP8CDObject
00000000003e66e8	ldr	x0, [x19, #0x2c0]
00000000003e66ec	ldr	x8, [x0]
00000000003e66f0	ldr	x9, [x8, #0x308]
00000000003e66f4	mov	x8, sp
00000000003e66f8	blr	x9
00000000003e66fc	ldr	x8, [x19]
00000000003e6700	ldr	x8, [x8, #0x318]
00000000003e6704	mov	x1, sp
00000000003e6708	mov	x0, x19
00000000003e670c	blr	x8
00000000003e6710	mov	x0, x19
00000000003e6714	ldp	x29, x30, [sp, #0x20]
00000000003e6718	ldp	x20, x19, [sp, #0x10]
00000000003e671c	add	sp, sp, #0x30
00000000003e6720	ret
00000000003e6724	b	0x3e6728
00000000003e6728	mov	x20, x0
00000000003e672c	mov	x0, x19
00000000003e6730	bl	__ZN8CDMarkerD2Ev
00000000003e6734	mov	x0, x20
00000000003e6738	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPlasmidMarker::GetParentBounds() const`

- **符号原名**：`__ZNK15CDPlasmidMarker15GetParentBoundsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
00000000003e67f4	stp	d11, d10, [sp, #-0x40]!
00000000003e67f8	stp	d9, d8, [sp, #0x10]
00000000003e67fc	stp	x20, x19, [sp, #0x20]
00000000003e6800	stp	x29, x30, [sp, #0x30]
00000000003e6804	add	x29, sp, #0x30
00000000003e6808	mov	x19, x8
00000000003e680c	ldr	x20, [x0, #0x2c0]
00000000003e6810	bl	__ZNK11CDObjectTag13GetInt32ValueEv
00000000003e6814	movi	d8, #0000000000000000
00000000003e6818	ldp	d0, d9, [x20, #0x128]
00000000003e681c	fmul	d1, d0, d8
00000000003e6820	scvtf	d2, w0
00000000003e6824	ldr	w8, [x20, #0x120]
00000000003e6828	scvtf	d3, w8
00000000003e682c	fadd	d10, d0, d1
00000000003e6830	fdiv	d0, d2, d3
00000000003e6834	adrp	x8, 418 ; 0x588000
00000000003e6838	ldr	d1, [x8, #0x538]
00000000003e683c	fmul	d0, d0, d1
00000000003e6840	ldr	d11, [x20, #0x138]
00000000003e6844	bl	0x575aac ; symbol stub for: ___sincos_stret
00000000003e6848	fmul	d2, d10, d0
00000000003e684c	fmadd	d2, d1, d8, d2
00000000003e6850	fadd	d2, d9, d2
00000000003e6854	fmul	d0, d0, d8
00000000003e6858	fmsub	d0, d10, d1, d0
00000000003e685c	fadd	d0, d11, d0
00000000003e6860	stp	d0, d2, [x19]
00000000003e6864	stp	d0, d2, [x19, #0x10]
00000000003e6868	ldp	x29, x30, [sp, #0x30]
00000000003e686c	ldp	x20, x19, [sp, #0x20]
00000000003e6870	ldp	d9, d8, [sp, #0x10]
00000000003e6874	ldp	d11, d10, [sp], #0x40
00000000003e6878	ret
```

### `CDPlasmidMarker::CreateUndoDeleteObject()`

- **符号原名**：`__ZN15CDPlasmidMarker22CreateUndoDeleteObjectEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
00000000003e68fc	stp	x20, x19, [sp, #-0x20]!
00000000003e6900	stp	x29, x30, [sp, #0x10]
00000000003e6904	add	x29, sp, #0x10
00000000003e6908	mov	x20, x0
00000000003e690c	mov	w0, #0x28
00000000003e6910	bl	0x5759bc ; symbol stub for: __Znwm
00000000003e6914	mov	x19, x0
00000000003e6918	mov	x1, x20
00000000003e691c	bl	__ZN23UndoDeletePlasmidMarkerC2EP15CDPlasmidMarker
00000000003e6920	mov	x0, x19
00000000003e6924	ldp	x29, x30, [sp, #0x10]
00000000003e6928	ldp	x20, x19, [sp], #0x20
00000000003e692c	ret
00000000003e6930	mov	x20, x0
00000000003e6934	mov	x0, x19
00000000003e6938	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003e693c	mov	x0, x20
00000000003e6940	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPlasmidMarker::IsHitByTool(ToolID, short, cs::PointTemplate3D<double> const&, bool, bool) const`

- **符号原名**：`__ZNK15CDPlasmidMarker11IsHitByToolE6ToolIDsRKN2cs15PointTemplate3DIdEEbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
00000000003e6740	cmp	w1, #0x25
00000000003e6744	cset	w8, lo
00000000003e6748	mov	x9, #0x860
00000000003e674c	movk	x9, #0x10, lsl #32
00000000003e6750	lsr	x9, x9, x1
00000000003e6754	and	w0, w8, w9
00000000003e6758	ret
```

### `CDPlasmidMarker::~CDPlasmidMarker()`

- **符号原名**：`__ZN15CDPlasmidMarkerD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000003eb70c	stp	x29, x30, [sp, #-0x10]!
00000000003eb710	mov	x29, sp
00000000003eb714	bl	__ZN8CDMarkerD2Ev
00000000003eb718	ldp	x29, x30, [sp], #0x10
00000000003eb71c	b	0x5759a4 ; symbol stub for: __ZdlPv
```

