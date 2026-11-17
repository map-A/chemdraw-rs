# 类反汇编规范：`BandMarker`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：13

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `BandMarker::BandMarker(Page const*, int, PlateItemBase*)` | 49 | Complex |
| `BandMarker::BandMarker(Page const*, int, PlateItemBase*)` | 1 | Trivial/Inline |
| `BandMarker::HighlightObject(ObjectHighlighterBase const&) const` | 24 | Medium |
| `BandMarker::Overlaps() const` | 2 | Trivial/Inline |
| `BandMarker::SetMarkerValue(int, bool, double)` | 101 | Complex |
| `BandMarker::ReadCDX(CDXGraphicObject const*, FontConversionTable&)` | 24 | Medium |
| `BandMarker::WriteCDX(CdSelection const&, int&) const` | 40 | Complex |
| `BandMarker::WriteCDX(CdSelection const&, int&, CDXGraphicObject*) const` | 42 | Complex |
| `BandMarker::GetParentBounds() const` | 25 | Medium |
| `BandMarker::CreateUndoDeleteObject()` | 18 | Medium |
| `BandMarker::~BandMarker()` | 1 | Trivial/Inline |
| `BandMarker::~BandMarker()` | 5 | Medium |
| `BandMarker::IsLassoed() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `BandMarker::SetMarkerValue(int, bool, double)`

- **符号原名**：`__ZN10BandMarker14SetMarkerValueEibd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：101 行

```asm
000000000013d79c	sub	sp, sp, #0xa0
000000000013d7a0	stp	d11, d10, [sp, #0x50]
000000000013d7a4	stp	d9, d8, [sp, #0x60]
000000000013d7a8	stp	x22, x21, [sp, #0x70]
000000000013d7ac	stp	x20, x19, [sp, #0x80]
000000000013d7b0	stp	x29, x30, [sp, #0x90]
000000000013d7b4	add	x29, sp, #0x90
000000000013d7b8	mov	x20, x2
000000000013d7bc	mov	x21, x1
000000000013d7c0	mov	x19, x0
000000000013d7c4	bl	__ZNK11CDObjectTag13GetInt32ValueEv
000000000013d7c8	add	x8, sp, #0x38
000000000013d7cc	mov	x1, #0x0
000000000013d7d0	bl	0x5743d8 ; symbol stub for: __ZN2cs8NumToStrEiPKc
000000000013d7d4	mov	x0, x19
000000000013d7d8	bl	__ZNK11CDObjectTag13GetInt32ValueEv
000000000013d7dc	cmp	w0, w21
000000000013d7e0	b.eq	0x13d7f0
000000000013d7e4	mov	x0, x19
000000000013d7e8	mov	x1, x21
000000000013d7ec	bl	__ZN11CDObjectTag11SetTagValueEi
000000000013d7f0	ldr	x0, [x19, #0x2c0]
000000000013d7f4	add	x8, sp, #0x20
000000000013d7f8	bl	__ZNK13PlateItemBase13GetItemCenterEv
000000000013d7fc	ldr	x8, [x19, #0x2c0]
000000000013d800	add	x8, x8, #0x38
000000000013d804	ldr	d0, [sp, #0x20]
000000000013d808	movi	d1, #0000000000000000
000000000013d80c	fadd	d0, d0, d1
000000000013d810	str	d0, [sp, #0x20]
000000000013d814	ldur	q0, [sp, #0x28]
000000000013d818	movi.2d	v1, #0000000000000000
000000000013d81c	ld1.d	{ v1 }[0], [x8]
000000000013d820	movi.2d	v2, #0000000000000000
000000000013d824	fsub.2d	v1, v0, v1
000000000013d828	fadd.2d	v0, v0, v2
000000000013d82c	mov.d	v1[1], v0[1]
000000000013d830	stur	q1, [sp, #0x28]
000000000013d834	add	x1, sp, #0x20
000000000013d838	mov	x0, x19
000000000013d83c	bl	__ZN8CDMarker21UpdateDisplayPositionERKN2cs15PointTemplate3DIdEE
000000000013d840	cbz	w20, 0x13d8c8
000000000013d844	mov	w20, #0x0
000000000013d848	fmov	d8, #1.00000000
000000000013d84c	movi	d9, #0000000000000000
000000000013d850	adrp	x8, 1101 ; 0x58a000
000000000013d854	ldr	d10, [x8, #0xe60]
000000000013d858	fmov	d11, #1.00000000
000000000013d85c	ldr	x8, [x19]
000000000013d860	ldr	x8, [x8, #0x4e0]
000000000013d864	mov	x0, x19
000000000013d868	blr	x8
000000000013d86c	fcmp	d11, d8
000000000013d870	cset	w8, eq
000000000013d874	orr	w8, w0, w8
000000000013d878	cmp	w8, #0x1
000000000013d87c	b.ne	0x13d8c8
000000000013d880	ldr	x0, [x19, #0x2c0]
000000000013d884	add	x8, sp, #0x8
000000000013d888	bl	__ZNK13PlateItemBase13GetItemCenterEv
000000000013d88c	ldp	d0, d1, [sp, #0x8]
000000000013d890	ldr	d2, [sp, #0x18]
000000000013d894	ldr	x8, [x19, #0x2c0]
000000000013d898	ldr	d3, [x8, #0x38]
000000000013d89c	fadd	d0, d0, d9
000000000013d8a0	fsub	d1, d1, d3
000000000013d8a4	stp	d0, d1, [sp, #0x20]
000000000013d8a8	fadd	d0, d2, d9
000000000013d8ac	str	d0, [sp, #0x30]
000000000013d8b0	add	x1, sp, #0x20
000000000013d8b4	mov	x0, x19
000000000013d8b8	bl	__ZN8CDMarker21UpdateDisplayPositionERKN2cs15PointTemplate3DIdEE
000000000013d8bc	fadd	d11, d11, d10
000000000013d8c0	mov	w20, #0x1
000000000013d8c4	b	0x13d85c
000000000013d8c8	add	x1, sp, #0x38
000000000013d8cc	mov	x0, x19
000000000013d8d0	bl	__ZN8CDMarker14SetMarkerValueERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000013d8d4	ldrsb	w8, [sp, #0x4f]
000000000013d8d8	tbz	w8, #0x1f, 0x13d8e4
000000000013d8dc	ldr	x0, [sp, #0x38]
000000000013d8e0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000013d8e4	and	w0, w20, #0x1
000000000013d8e8	ldp	x29, x30, [sp, #0x90]
000000000013d8ec	ldp	x20, x19, [sp, #0x80]
000000000013d8f0	ldp	x22, x21, [sp, #0x70]
000000000013d8f4	ldp	d9, d8, [sp, #0x60]
000000000013d8f8	ldp	d11, d10, [sp, #0x50]
000000000013d8fc	add	sp, sp, #0xa0
000000000013d900	ret
000000000013d904	b	0x13d914
000000000013d908	b	0x13d914
000000000013d90c	b	0x13d914
000000000013d910	b	0x13d914
000000000013d914	mov	x19, x0
000000000013d918	ldrsb	w8, [sp, #0x4f]
000000000013d91c	tbz	w8, #0x1f, 0x13d928
000000000013d920	ldr	x0, [sp, #0x38]
000000000013d924	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000013d928	mov	x0, x19
000000000013d92c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `BandMarker::BandMarker(Page const*, int, PlateItemBase*)`

- **符号原名**：`__ZN10BandMarkerC2EPK4PageiP13PlateItemBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：49 行

```asm
000000000013d66c	sub	sp, sp, #0x40
000000000013d670	stp	x20, x19, [sp, #0x20]
000000000013d674	stp	x29, x30, [sp, #0x30]
000000000013d678	add	x29, sp, #0x30
000000000013d67c	mov	x20, x3
000000000013d680	mov	x19, x0
000000000013d684	bl	__ZN8CDMarkerC2EPK4Pagei
000000000013d688	adrp	x8, 1352 ; 0x685000
000000000013d68c	add	x8, x8, #0x230
000000000013d690	str	x8, [x0]
000000000013d694	add	x0, x0, #0x210
000000000013d698	add	x8, x8, #0x518
000000000013d69c	str	x8, [x19, #0x210]
000000000013d6a0	str	x20, [x19, #0x2c0]
000000000013d6a4	mov	w1, #0x0
000000000013d6a8	bl	__ZN20CDPositionableObject14SetPositioningE15PositioningType
000000000013d6ac	mov	x0, x20
000000000013d6b0	bl	__ZNK13PlateItemBase8GetPlateEv
000000000013d6b4	mov	x1, x0
000000000013d6b8	mov	x0, x19
000000000013d6bc	bl	__ZN11CDObjectTag8SetOwnerEP8CDObject
000000000013d6c0	add	x0, sp, #0x10
000000000013d6c4	mov	x1, x19
000000000013d6c8	bl	__ZN12UndoDisablerC1EPK8CDObject
000000000013d6cc	mov	x8, sp
000000000013d6d0	mov	x0, x20
000000000013d6d4	bl	__ZNK13PlateItemBase8GetColorEv
000000000013d6d8	ldr	x8, [x19]
000000000013d6dc	ldr	x8, [x8, #0x318]
000000000013d6e0	mov	x1, sp
000000000013d6e4	mov	x0, x19
000000000013d6e8	blr	x8
000000000013d6ec	add	x0, sp, #0x10
000000000013d6f0	bl	__ZN12UndoDisablerD1Ev
000000000013d6f4	mov	x0, x19
000000000013d6f8	ldp	x29, x30, [sp, #0x30]
000000000013d6fc	ldp	x20, x19, [sp, #0x20]
000000000013d700	add	sp, sp, #0x40
000000000013d704	ret
000000000013d708	b	0x13d71c
000000000013d70c	mov	x20, x0
000000000013d710	add	x0, sp, #0x10
000000000013d714	bl	__ZN12UndoDisablerD1Ev
000000000013d718	b	0x13d720
000000000013d71c	mov	x20, x0
000000000013d720	mov	x0, x19
000000000013d724	bl	__ZN8CDMarkerD2Ev
000000000013d728	mov	x0, x20
000000000013d72c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `BandMarker::WriteCDX(CdSelection const&, int&, CDXGraphicObject*) const`

- **符号原名**：`__ZNK10BandMarker8WriteCDXERK11CdSelectionRiP16CDXGraphicObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：42 行

```asm
000000000013da30	stp	x24, x23, [sp, #-0x40]!
000000000013da34	stp	x22, x21, [sp, #0x10]
000000000013da38	stp	x20, x19, [sp, #0x20]
000000000013da3c	stp	x29, x30, [sp, #0x30]
000000000013da40	add	x29, sp, #0x30
000000000013da44	cbz	x3, 0x13dac4
000000000013da48	mov	x19, x3
000000000013da4c	mov	x20, x2
000000000013da50	mov	x21, x1
000000000013da54	mov	x22, x0
000000000013da58	adrp	x1, 1341 ; 0x67a000
000000000013da5c	ldr	x1, [x1, #0x808] ; literal pool symbol address: __ZTI16CDXGraphicObject
000000000013da60	adrp	x2, 1341 ; 0x67a000
000000000013da64	ldr	x2, [x2, #0x7b0] ; literal pool symbol address: __ZTI13CDXBandMarker
000000000013da68	mov	x0, x3
000000000013da6c	mov	x3, #0x0
000000000013da70	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000013da74	cbz	x0, 0x13dac4
000000000013da78	mov	x23, x0
000000000013da7c	ldr	x0, [x22, #0x2b0]
000000000013da80	ldr	x8, [x0]
000000000013da84	ldr	x8, [x8, #0x330]
000000000013da88	mov	x1, x21
000000000013da8c	mov	x2, x20
000000000013da90	blr	x8
000000000013da94	mov	x1, x0
000000000013da98	mov	x0, x23
000000000013da9c	bl	0x5748e8 ; symbol stub for: __ZN9CDXObject8AddChildEPS_
000000000013daa0	mov	x0, x22
000000000013daa4	mov	x1, x21
000000000013daa8	mov	x2, x20
000000000013daac	mov	x3, x19
000000000013dab0	ldp	x29, x30, [sp, #0x30]
000000000013dab4	ldp	x20, x19, [sp, #0x20]
000000000013dab8	ldp	x22, x21, [sp, #0x10]
000000000013dabc	ldp	x24, x23, [sp], #0x40
000000000013dac0	b	__ZNK11CDObjectTag8WriteCDXERK11CdSelectionRiP16CDXGraphicObject
000000000013dac4	ldp	x29, x30, [sp, #0x30]
000000000013dac8	ldp	x20, x19, [sp, #0x20]
000000000013dacc	ldp	x22, x21, [sp, #0x10]
000000000013dad0	ldp	x24, x23, [sp], #0x40
000000000013dad4	ret
```

### `BandMarker::WriteCDX(CdSelection const&, int&) const`

- **符号原名**：`__ZNK10BandMarker8WriteCDXERK11CdSelectionRi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
000000000013d990	stp	x22, x21, [sp, #-0x30]!
000000000013d994	stp	x20, x19, [sp, #0x10]
000000000013d998	stp	x29, x30, [sp, #0x20]
000000000013d99c	add	x29, sp, #0x20
000000000013d9a0	mov	x20, x2
000000000013d9a4	mov	x22, x1
000000000013d9a8	mov	x21, x0
000000000013d9ac	mov	w0, #0x190
000000000013d9b0	bl	0x5759bc ; symbol stub for: __Znwm
000000000013d9b4	mov	x19, x0
000000000013d9b8	ldr	w1, [x21, #0x2c]
000000000013d9bc	bl	0x5738bc ; symbol stub for: __ZN13CDXBandMarkerC1Ei
000000000013d9c0	ldr	x8, [x21]
000000000013d9c4	ldr	x8, [x8, #0x340]
000000000013d9c8	mov	x0, x21
000000000013d9cc	mov	x1, x22
000000000013d9d0	mov	x2, x20
000000000013d9d4	mov	x3, x19
000000000013d9d8	blr	x8
000000000013d9dc	mov	x0, x22
000000000013d9e0	mov	x1, x20
000000000013d9e4	mov	x2, x21
000000000013d9e8	mov	x3, x19
000000000013d9ec	bl	__Z18WriteCDObjectToCDXRK11CdSelectionRiPK8CDObjectP16CDXGraphicObject
000000000013d9f0	mov	x0, x19
000000000013d9f4	ldp	x29, x30, [sp, #0x20]
000000000013d9f8	ldp	x20, x19, [sp, #0x10]
000000000013d9fc	ldp	x22, x21, [sp], #0x30
000000000013da00	ret
000000000013da04	mov	x20, x0
000000000013da08	mov	x0, x19
000000000013da0c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000013da10	b	0x13da28
000000000013da14	mov	x20, x0
000000000013da18	ldr	x8, [x19]
000000000013da1c	ldr	x8, [x8, #0x48]
000000000013da20	mov	x0, x19
000000000013da24	blr	x8
000000000013da28	mov	x0, x20
000000000013da2c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `BandMarker::GetParentBounds() const`

- **符号原名**：`__ZNK10BandMarker15GetParentBoundsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
000000000013dad8	stp	x20, x19, [sp, #-0x20]!
000000000013dadc	stp	x29, x30, [sp, #0x10]
000000000013dae0	add	x29, sp, #0x10
000000000013dae4	mov	x20, x0
000000000013dae8	mov	x19, x8
000000000013daec	ldr	x0, [x0, #0x2c0]
000000000013daf0	ldr	x8, [x0]
000000000013daf4	ldr	x8, [x8, #0x20]
000000000013daf8	blr	x8
000000000013dafc	ldr	x0, [x20, #0x2c0]
000000000013db00	bl	__ZNK13PlateItemBase22GetCustomPictOrDisplayEv
000000000013db04	cbz	x0, 0x13db28
000000000013db08	ldr	x0, [x20, #0x2c0]
000000000013db0c	bl	__ZNK13PlateItemBase22GetCustomPictOrDisplayEv
000000000013db10	ldr	x8, [x0]
000000000013db14	ldr	x1, [x8, #0x1d0]
000000000013db18	mov	x8, x19
000000000013db1c	ldp	x29, x30, [sp, #0x10]
000000000013db20	ldp	x20, x19, [sp], #0x20
000000000013db24	br	x1
000000000013db28	movi.2d	v0, #0000000000000000
000000000013db2c	stp	q0, q0, [x19]
000000000013db30	ldp	x29, x30, [sp, #0x10]
000000000013db34	ldp	x20, x19, [sp], #0x20
000000000013db38	ret
```

### `BandMarker::HighlightObject(ObjectHighlighterBase const&) const`

- **符号原名**：`__ZNK10BandMarker15HighlightObjectERK21ObjectHighlighterBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
000000000013d734	sub	sp, sp, #0x40
000000000013d738	stp	x20, x19, [sp, #0x20]
000000000013d73c	stp	x29, x30, [sp, #0x30]
000000000013d740	add	x29, sp, #0x30
000000000013d744	mov	x19, x1
000000000013d748	mov	x20, x0
000000000013d74c	mov	x8, sp
000000000013d750	bl	__ZNK6CDText12GetOwnBoundsEv
000000000013d754	mov	x0, x20
000000000013d758	bl	__ZNK8CDObject18GetInternToleranceEv
000000000013d75c	dup.2d	v0, v0[0]
000000000013d760	ldp	q1, q2, [sp]
000000000013d764	fsub.2d	v1, v1, v0
000000000013d768	fadd.2d	v0, v0, v2
000000000013d76c	stp	q1, q0, [sp]
000000000013d770	ldr	x8, [x19]
000000000013d774	ldr	x8, [x8, #0x60]
000000000013d778	mov	x1, sp
000000000013d77c	mov	x0, x19
000000000013d780	blr	x8
000000000013d784	ldp	x29, x30, [sp, #0x30]
000000000013d788	ldp	x20, x19, [sp, #0x20]
000000000013d78c	add	sp, sp, #0x40
000000000013d790	ret
```

### `BandMarker::ReadCDX(CDXGraphicObject const*, FontConversionTable&)`

- **符号原名**：`__ZN10BandMarker7ReadCDXEPK16CDXGraphicObjectR19FontConversionTable`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
000000000013d930	stp	x20, x19, [sp, #-0x20]!
000000000013d934	stp	x29, x30, [sp, #0x10]
000000000013d938	add	x29, sp, #0x10
000000000013d93c	cbz	x1, 0x13d984
000000000013d940	mov	x19, x2
000000000013d944	mov	x20, x0
000000000013d948	adrp	x8, 1341 ; 0x67a000
000000000013d94c	ldr	x8, [x8, #0x808] ; literal pool symbol address: __ZTI16CDXGraphicObject
000000000013d950	adrp	x2, 1341 ; 0x67a000
000000000013d954	ldr	x2, [x2, #0x7b0] ; literal pool symbol address: __ZTI13CDXBandMarker
000000000013d958	mov	x0, x1
000000000013d95c	mov	x1, x8
000000000013d960	mov	x3, #0x0
000000000013d964	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000013d968	cbz	x0, 0x13d984
000000000013d96c	mov	x1, x0
000000000013d970	mov	x0, x20
000000000013d974	mov	x2, x19
000000000013d978	ldp	x29, x30, [sp, #0x10]
000000000013d97c	ldp	x20, x19, [sp], #0x20
000000000013d980	b	__ZN11CDObjectTag7ReadCDXEPK16CDXGraphicObjectR19FontConversionTable
000000000013d984	ldp	x29, x30, [sp, #0x10]
000000000013d988	ldp	x20, x19, [sp], #0x20
000000000013d98c	ret
```

### `BandMarker::CreateUndoDeleteObject()`

- **符号原名**：`__ZN10BandMarker22CreateUndoDeleteObjectEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
000000000013db3c	stp	x20, x19, [sp, #-0x20]!
000000000013db40	stp	x29, x30, [sp, #0x10]
000000000013db44	add	x29, sp, #0x10
000000000013db48	mov	x20, x0
000000000013db4c	mov	w0, #0x28
000000000013db50	bl	0x5759bc ; symbol stub for: __Znwm
000000000013db54	mov	x19, x0
000000000013db58	mov	x1, x20
000000000013db5c	bl	__ZN20UndoDeleteBandMarkerC1EP10BandMarker
000000000013db60	mov	x0, x19
000000000013db64	ldp	x29, x30, [sp, #0x10]
000000000013db68	ldp	x20, x19, [sp], #0x20
000000000013db6c	ret
000000000013db70	mov	x20, x0
000000000013db74	mov	x0, x19
000000000013db78	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000013db7c	mov	x0, x20
000000000013db80	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `BandMarker::~BandMarker()`

- **符号原名**：`__ZN10BandMarkerD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000013db88	stp	x29, x30, [sp, #-0x10]!
000000000013db8c	mov	x29, sp
000000000013db90	bl	__ZN8CDMarkerD2Ev
000000000013db94	ldp	x29, x30, [sp], #0x10
000000000013db98	b	0x5759a4 ; symbol stub for: __ZdlPv
```

