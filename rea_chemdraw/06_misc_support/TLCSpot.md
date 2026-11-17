# 类反汇编规范：`TLCSpot`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：20

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `TLCSpot::TLCSpot(PlateLane*, int)` | 9 | Medium |
| `TLCSpot::TLCSpot(PlateLane*, int)` | 9 | Medium |
| `TLCSpot::TLCSpot(TLCSpot const&)` | 32 | Medium |
| `TLCSpot::TLCSpot(TLCSpot const&)` | 1 | Trivial/Inline |
| `TLCSpot::SetDistanceToBase(double)` | 35 | Complex |
| `TLCSpot::Invalidate() const` | 1 | Trivial/Inline |
| `TLCSpot::Validate() const` | 472 | Complex |
| `TLCSpot::MaxTail() const` | 52 | Complex |
| `TLCSpot::CreateValueTag(Page*)` | 74 | Complex |
| `TLCSpot::FormatValueTag() const` | 48 | Complex |
| `TLCSpot::~TLCSpot()` | 1 | Trivial/Inline |
| `TLCSpot::~TLCSpot()` | 5 | Medium |
| `TLCSpot::Clone() const` | 18 | Medium |
| `TLCSpot::GetTail() const` | 2 | Trivial/Inline |
| `TLCSpot::SetTail(double)` | 2 | Trivial/Inline |
| `TLCSpot::GetValue() const` | 2 | Trivial/Inline |
| `TLCSpot::GetValueWithUnit() const` | 36 | Complex |
| `TLCSpot::IsValueValid(double) const` | 7 | Medium |
| `TLCSpot::GetUndoAddID() const` | 2 | Trivial/Inline |
| `TLCSpot::GetUndoDeleteID() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `TLCSpot::Validate() const`

- **符号原名**：`__ZNK7TLCSpot8ValidateEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：472 行

```asm
00000000003ee58c	sub	sp, sp, #0x130
00000000003ee590	stp	d13, d12, [sp, #0xd0]
00000000003ee594	stp	d11, d10, [sp, #0xe0]
00000000003ee598	stp	d9, d8, [sp, #0xf0]
00000000003ee59c	stp	x22, x21, [sp, #0x100]
00000000003ee5a0	stp	x20, x19, [sp, #0x110]
00000000003ee5a4	stp	x29, x30, [sp, #0x120]
00000000003ee5a8	add	x29, sp, #0x120
00000000003ee5ac	ldrb	w8, [x0, #0x28]
00000000003ee5b0	cbnz	w8, 0x3eec34
00000000003ee5b4	mov	x19, x0
00000000003ee5b8	bl	__ZNK13PlateItemBase8GetPlateEv
00000000003ee5bc	mov	x1, x0
00000000003ee5c0	sub	x0, x29, #0x60
00000000003ee5c4	bl	__ZN12UndoDisablerC1EPK8CDObject
00000000003ee5c8	mov	x0, x19
00000000003ee5cc	bl	__ZNK13PlateItemBase14GetActualWidthEv
00000000003ee5d0	fmov	d8, d0
00000000003ee5d4	mov	x0, x19
00000000003ee5d8	bl	__ZNK13PlateItemBase15GetActualHeightEv
00000000003ee5dc	fmov	d9, d0
00000000003ee5e0	mov	x0, x19
00000000003ee5e4	bl	__ZNK7TLCSpot7MaxTailEv
00000000003ee5e8	ldr	d1, [x19, #0x70]
00000000003ee5ec	fcmp	d0, d1
00000000003ee5f0	fcsel	d10, d0, d1, mi
00000000003ee5f4	fcmp	d10, #0.0
00000000003ee5f8	b.ne	0x3ee61c
00000000003ee5fc	fabd	d0, d9, d8
00000000003ee600	adrp	x8, 410 ; 0x588000
00000000003ee604	ldr	d1, [x8, #0x530]
00000000003ee608	fcmp	d0, d1
00000000003ee60c	b.gt	0x3ee61c
00000000003ee610	ldr	d0, [x19, #0x40]
00000000003ee614	fcmp	d0, #0.0
00000000003ee618	b.eq	0x3ee904
00000000003ee61c	ldr	x21, [x19, #0x68]
00000000003ee620	cbz	x21, 0x3ee658
00000000003ee624	adrp	x1, 677 ; 0x693000
00000000003ee628	add	x1, x1, #0x818
00000000003ee62c	adrp	x2, 690 ; 0x6a0000
00000000003ee630	add	x2, x2, #0x230
00000000003ee634	mov	x0, x21
00000000003ee638	mov	x3, #0x0
00000000003ee63c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003ee640	mov	x20, x0
00000000003ee644	cbnz	x0, 0x3ee680
00000000003ee648	ldr	x8, [x21]
00000000003ee64c	ldr	x8, [x8, #0x8]
00000000003ee650	mov	x0, x21
00000000003ee654	blr	x8
00000000003ee658	str	xzr, [x19, #0x68]
00000000003ee65c	mov	w0, #0x1c0
00000000003ee660	bl	0x5759bc ; symbol stub for: __Znwm
00000000003ee664	mov	x20, x0
00000000003ee668	mov	x0, x19
00000000003ee66c	bl	__ZNK13PlateItemBase8GetPlateEv
00000000003ee670	ldr	x1, [x0, #0x70]
00000000003ee674	mov	x0, x20
00000000003ee678	bl	__ZN8CDSplineC1EPK4Page
00000000003ee67c	str	x20, [x19, #0x68]
00000000003ee680	mov	x0, x19
00000000003ee684	bl	__ZNK13PlateItemBase8GetPlateEv
00000000003ee688	add	x1, x0, #0x98
00000000003ee68c	mov	x0, x20
00000000003ee690	bl	__ZN8CDObject15SetDrawSettingsERKNSt3__13mapI10CDXDatumID9CDVariantNS0_4lessIS2_EENS0_9allocatorINS0_4pairIKS2_S3_EEEEEE
00000000003ee694	add	x8, sp, #0x30
00000000003ee698	mov	x0, x19
00000000003ee69c	bl	__ZNK13PlateItemBase8GetColorEv
00000000003ee6a0	ldr	x8, [x20]
00000000003ee6a4	ldr	x8, [x8, #0x318]
00000000003ee6a8	add	x1, sp, #0x30
00000000003ee6ac	mov	x0, x20
00000000003ee6b0	blr	x8
00000000003ee6b4	mov	x0, x20
00000000003ee6b8	mov	w1, #0x1
00000000003ee6bc	bl	__ZN8CDSpline9SetClosedEb
00000000003ee6c0	ldrb	w1, [x19, #0x48]
00000000003ee6c4	mov	x0, x20
00000000003ee6c8	bl	__ZN8CDSpline7SetBoldEb
00000000003ee6cc	ldrb	w1, [x19, #0x49]
00000000003ee6d0	mov	x0, x20
00000000003ee6d4	bl	__ZN8CDSpline9SetDashedEb
00000000003ee6d8	ldrb	w1, [x19, #0x4a]
00000000003ee6dc	mov	x0, x20
00000000003ee6e0	bl	__ZN8CDSpline9SetFilledEb
00000000003ee6e4	ldr	d0, [x19, #0x40]
00000000003ee6e8	fcmp	d0, #0.0
00000000003ee6ec	cset	w1, ne
00000000003ee6f0	mov	x0, x20
00000000003ee6f4	bl	__ZN8CDSpline10SetDoubledEb
00000000003ee6f8	ldr	x0, [x19, #0x8]
00000000003ee6fc	sub	x8, x29, #0x80
00000000003ee700	bl	__ZNK9PlateLane12GetBasePointEv
00000000003ee704	mov	x0, x19
00000000003ee708	bl	__ZNK13PlateItemBase8GetPlateEv
00000000003ee70c	mov	x21, x0
00000000003ee710	ldr	x8, [x0]
00000000003ee714	ldr	x9, [x8, #0x480]
00000000003ee718	add	x8, sp, #0x30
00000000003ee71c	blr	x9
00000000003ee720	ldr	x8, [x21]
00000000003ee724	ldr	x9, [x8, #0x488]
00000000003ee728	add	x8, sp, #0x10
00000000003ee72c	mov	x0, x21
00000000003ee730	blr	x9
00000000003ee734	ldr	d0, [sp, #0x40]
00000000003ee738	ldr	d1, [sp, #0x20]
00000000003ee73c	fsub	d0, d0, d1
00000000003ee740	ldr	q1, [sp, #0x30]
00000000003ee744	ldr	q2, [sp, #0x10]
00000000003ee748	fsub.2d	v1, v1, v2
00000000003ee74c	ldr	d2, [x19, #0x20]
00000000003ee750	fmul.2d	v1, v1, v2[0]
00000000003ee754	fmul	d2, d0, d2
00000000003ee758	ldur	q0, [x29, #-0x80]
00000000003ee75c	fadd.2d	v0, v1, v0
00000000003ee760	ldur	d1, [x29, #-0x70]
00000000003ee764	fadd	d1, d2, d1
00000000003ee768	str	q0, [sp, #0x80]
00000000003ee76c	str	d1, [sp, #0x90]
00000000003ee770	mov	d2, v0[1]
00000000003ee774	fcmp	d10, #0.0
00000000003ee778	b.pl	0x3ee78c
00000000003ee77c	fmov	d3, #-0.50000000
00000000003ee780	fmul	d3, d10, d3
00000000003ee784	fadd	d2, d2, d3
00000000003ee788	str	d2, [sp, #0x88]
00000000003ee78c	fmov	d3, #0.50000000
00000000003ee790	fmul	d11, d9, d3
00000000003ee794	movi	d3, #0000000000000000
00000000003ee798	fadd	d0, d0, d3
00000000003ee79c	fadd	d2, d11, d2
00000000003ee7a0	fadd	d1, d1, d3
00000000003ee7a4	stp	d0, d2, [sp, #0x30]
00000000003ee7a8	str	d1, [sp, #0x40]
00000000003ee7ac	fdiv	d0, d8, d9
00000000003ee7b0	add	x1, sp, #0x80
00000000003ee7b4	add	x2, sp, #0x30
00000000003ee7b8	mov	x0, x20
00000000003ee7bc	bl	__ZN8CDSpline11ComputeOvalERKN2cs15PointTemplate3DIdEES4_d
00000000003ee7c0	str	xzr, [sp, #0x10]
00000000003ee7c4	str	d10, [sp, #0x18]
00000000003ee7c8	mov	w21, #0x3
00000000003ee7cc	str	xzr, [sp, #0x20]
00000000003ee7d0	add	x2, sp, #0x10
00000000003ee7d4	mov	x0, x20
00000000003ee7d8	mov	x1, x21
00000000003ee7dc	bl	__ZN8CDSpline11OffsetPointEiRKN2cs15PointTemplate3DIdEE
00000000003ee7e0	add	w21, w21, #0x1
00000000003ee7e4	cmp	w21, #0x6
00000000003ee7e8	b.ne	0x3ee7d0
00000000003ee7ec	fmov	d0, #-0.50000000
00000000003ee7f0	fmul	d0, d9, d0
00000000003ee7f4	fcmp	d9, #0.0
00000000003ee7f8	fccmp	d10, d0, #0x0, ne
00000000003ee7fc	b.pl	0x3eeb18
00000000003ee800	ldr	x8, [x20, #0x148]
00000000003ee804	ldr	q1, [x8, #0x30]
00000000003ee808	ldur	q0, [x8, #0x18]
00000000003ee80c	fsub.2d	v2, v1, v0
00000000003ee810	ldr	d3, [x8, #0x40]
00000000003ee814	ldr	d1, [x8, #0x28]
00000000003ee818	fsub	d3, d3, d1
00000000003ee81c	fmul.2d	v4, v2, v2
00000000003ee820	mov	d4, v4[1]
00000000003ee824	fmla.d	d4, d2, v2[0]
00000000003ee828	fmadd	d5, d3, d3, d4
00000000003ee82c	fsqrt	d5, d5
00000000003ee830	adrp	x9, 410 ; 0x588000
00000000003ee834	ldr	d6, [x9, #0x3a0]
00000000003ee838	fcmp	d5, d6
00000000003ee83c	b.le	0x3ee84c
00000000003ee840	dup.2d	v6, v5[0]
00000000003ee844	fdiv.2d	v2, v2, v6
00000000003ee848	fdiv	d3, d3, d5
00000000003ee84c	ldr	x9, [x20, #0x150]
00000000003ee850	sub	x9, x9, x8
00000000003ee854	lsr	x9, x9, #3
00000000003ee858	mov	w10, #0xaaab
00000000003ee85c	movk	w10, #0xaaaa, lsl #16
00000000003ee860	mul	w9, w9, w10
00000000003ee864	cmp	w9, #0x3
00000000003ee868	b.lt	0x3eeb18
00000000003ee86c	fneg	d5, d10
00000000003ee870	fsub	d5, d5, d11
00000000003ee874	fdiv	d5, d5, d11
00000000003ee878	fmov	d6, #1.00000000
00000000003ee87c	fsub	d5, d6, d5
00000000003ee880	fsqrt	d4, d4
00000000003ee884	fmul	d4, d5, d4
00000000003ee888	fmul.2d	v2, v2, v4[0]
00000000003ee88c	fmul	d8, d4, d3
00000000003ee890	fadd	d1, d1, d8
00000000003ee894	str	q2, [sp]
00000000003ee898	fadd.2d	v0, v0, v2
00000000003ee89c	str	q0, [x8, #0x30]
00000000003ee8a0	str	d1, [x8, #0x40]
00000000003ee8a4	ldr	x8, [x20]
00000000003ee8a8	ldr	x8, [x8, #0xb0]
00000000003ee8ac	mov	x0, x20
00000000003ee8b0	blr	x8
00000000003ee8b4	ldp	x8, x9, [x20, #0x148]
00000000003ee8b8	sub	x9, x9, x8
00000000003ee8bc	lsr	x9, x9, #3
00000000003ee8c0	mov	w10, #0xaaab
00000000003ee8c4	movk	w10, #0xaaaa, lsl #16
00000000003ee8c8	mul	w9, w9, w10
00000000003ee8cc	cmp	w9, #0x7
00000000003ee8d0	b.lt	0x3eeb18
00000000003ee8d4	ldr	d0, [x8, #0xb8]
00000000003ee8d8	fadd	d0, d8, d0
00000000003ee8dc	ldur	q1, [x8, #0xa8]
00000000003ee8e0	ldr	q2, [sp]
00000000003ee8e4	fadd.2d	v1, v2, v1
00000000003ee8e8	str	q1, [x8, #0x90]
00000000003ee8ec	str	d0, [x8, #0xa0]
00000000003ee8f0	ldr	x8, [x20]
00000000003ee8f4	ldr	x8, [x8, #0xb0]
00000000003ee8f8	mov	x0, x20
00000000003ee8fc	blr	x8
00000000003ee900	b	0x3eeb18
00000000003ee904	ldr	x21, [x19, #0x68]
00000000003ee908	cbz	x21, 0x3ee940
00000000003ee90c	adrp	x1, 677 ; 0x693000
00000000003ee910	add	x1, x1, #0x818
00000000003ee914	adrp	x2, 684 ; 0x69a000
00000000003ee918	add	x2, x2, #0x580
00000000003ee91c	mov	x0, x21
00000000003ee920	mov	x3, #0x0
00000000003ee924	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003ee928	mov	x20, x0
00000000003ee92c	cbnz	x0, 0x3ee980
00000000003ee930	ldr	x8, [x21]
00000000003ee934	ldr	x8, [x8, #0x8]
00000000003ee938	mov	x0, x21
00000000003ee93c	blr	x8
00000000003ee940	str	xzr, [x19, #0x68]
00000000003ee944	mov	w0, #0x1b8
00000000003ee948	bl	0x5759bc ; symbol stub for: __Znwm
00000000003ee94c	mov	x20, x0
00000000003ee950	mov	x0, x19
00000000003ee954	bl	__ZNK13PlateItemBase8GetPlateEv
00000000003ee958	ldr	x1, [x0, #0x70]
00000000003ee95c	mov	x0, x20
00000000003ee960	bl	__ZN9CDGraphicC2EPK4Page
00000000003ee964	adrp	x8, 683 ; 0x699000
00000000003ee968	add	x8, x8, #0xfd8
00000000003ee96c	add	x8, x8, #0x10
00000000003ee970	str	x8, [x20]
; ... (truncated 222 instructions)
```

### `TLCSpot::CreateValueTag(Page*)`

- **符号原名**：`__ZN7TLCSpot14CreateValueTagEP4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：74 行

```asm
00000000003eee18	sub	sp, sp, #0x50
00000000003eee1c	stp	x22, x21, [sp, #0x20]
00000000003eee20	stp	x20, x19, [sp, #0x30]
00000000003eee24	stp	x29, x30, [sp, #0x40]
00000000003eee28	add	x29, sp, #0x40
00000000003eee2c	mov	x21, x1
00000000003eee30	mov	x19, x0
00000000003eee34	mov	w0, #0x2b0
00000000003eee38	bl	0x5759bc ; symbol stub for: __Znwm
00000000003eee3c	mov	x20, x0
00000000003eee40	adrp	x1, 556 ; 0x61a000
00000000003eee44	add	x1, x1, #0xafd ; literal pool for: "rf"
00000000003eee48	add	x0, sp, #0x8
00000000003eee4c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003eee50	add	x2, sp, #0x8
00000000003eee54	mov	x0, x20
00000000003eee58	mov	x1, x21
00000000003eee5c	bl	__ZN11CDObjectTagC1EP4PageRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
00000000003eee60	str	x20, [x19, #0x18]
00000000003eee64	ldrsb	w8, [sp, #0x1f]
00000000003eee68	tbz	w8, #0x1f, 0x3eee78
00000000003eee6c	ldr	x0, [sp, #0x8]
00000000003eee70	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003eee74	ldr	x20, [x19, #0x18]
00000000003eee78	mov	x0, x20
00000000003eee7c	mov	w1, #0x0
00000000003eee80	bl	__ZN6CDText7SetJustEc
00000000003eee84	ldr	x0, [x19, #0x18]
00000000003eee88	str	xzr, [x0, #0x1a0]
00000000003eee8c	mov	w1, #0x0
00000000003eee90	bl	__ZN6CDText13SetLineHeightEi
00000000003eee94	mov	x0, x19
00000000003eee98	bl	__ZNK13PlateItemBase8GetPlateEv
00000000003eee9c	mov	x20, x0
00000000003eeea0	adrp	x1, 556 ; 0x61a000
00000000003eeea4	add	x1, x1, #0xafd ; literal pool for: "rf"
00000000003eeea8	add	x0, sp, #0x8
00000000003eeeac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003eeeb0	ldr	x2, [x19, #0x18]
00000000003eeeb4	ldr	x8, [x20]
00000000003eeeb8	ldr	x8, [x8, #0x150]
00000000003eeebc	add	x1, sp, #0x8
00000000003eeec0	mov	x0, x20
00000000003eeec4	mov	w3, #0x1
00000000003eeec8	blr	x8
00000000003eeecc	ldrsb	w8, [sp, #0x1f]
00000000003eeed0	tbz	w8, #0x1f, 0x3eeedc
00000000003eeed4	ldr	x0, [sp, #0x8]
00000000003eeed8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003eeedc	ldr	x8, [x19]
00000000003eeee0	ldr	x8, [x8, #0x18]
00000000003eeee4	mov	x0, x19
00000000003eeee8	blr	x8
00000000003eeeec	ldp	x29, x30, [sp, #0x40]
00000000003eeef0	ldp	x20, x19, [sp, #0x30]
00000000003eeef4	ldp	x22, x21, [sp, #0x20]
00000000003eeef8	add	sp, sp, #0x50
00000000003eeefc	ret
00000000003eef00	mov	x19, x0
00000000003eef04	ldrsb	w8, [sp, #0x1f]
00000000003eef08	tbz	w8, #0x1f, 0x3eef38
00000000003eef0c	ldr	x0, [sp, #0x8]
00000000003eef10	b	0x3eef34
00000000003eef14	mov	x19, x0
00000000003eef18	ldrsb	w8, [sp, #0x1f]
00000000003eef1c	tbz	w8, #0x1f, 0x3eef30
00000000003eef20	ldr	x0, [sp, #0x8]
00000000003eef24	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003eef28	b	0x3eef30
00000000003eef2c	mov	x19, x0
00000000003eef30	mov	x0, x20
00000000003eef34	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003eef38	mov	x0, x19
00000000003eef3c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TLCSpot::MaxTail() const`

- **符号原名**：`__ZNK7TLCSpot7MaxTailEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：52 行

```asm
00000000003eecec	sub	sp, sp, #0x60
00000000003eecf0	stp	d9, d8, [sp, #0x30]
00000000003eecf4	stp	x20, x19, [sp, #0x40]
00000000003eecf8	stp	x29, x30, [sp, #0x50]
00000000003eecfc	add	x29, sp, #0x50
00000000003eed00	mov	x19, x0
00000000003eed04	bl	__ZNK13PlateItemBase8GetPlateEv
00000000003eed08	movi	d8, #0000000000000000
00000000003eed0c	cbz	x0, 0x3eeda4
00000000003eed10	adrp	x1, 688 ; 0x69e000
00000000003eed14	add	x1, x1, #0xde8
00000000003eed18	adrp	x2, 696 ; 0x6a6000
00000000003eed1c	add	x2, x2, #0xc78
00000000003eed20	mov	x3, #0x0
00000000003eed24	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003eed28	cbz	x0, 0x3eeda4
00000000003eed2c	mov	x20, x0
00000000003eed30	bl	__ZNK11CDPlateBase9GetHeightEv
00000000003eed34	fmov	d8, d0
00000000003eed38	ldr	d9, [x20, #0x180]
00000000003eed3c	ldr	x8, [x20]
00000000003eed40	ldr	x9, [x8, #0x480]
00000000003eed44	add	x8, sp, #0x18
00000000003eed48	mov	x0, x20
00000000003eed4c	blr	x9
00000000003eed50	ldr	x8, [x20]
00000000003eed54	ldr	x9, [x8, #0x488]
00000000003eed58	mov	x8, sp
00000000003eed5c	mov	x0, x20
00000000003eed60	blr	x9
00000000003eed64	ldp	d0, d1, [sp, #0x18]
00000000003eed68	ldp	d2, d3, [sp]
00000000003eed6c	fsub	d0, d0, d2
00000000003eed70	fsub	d1, d1, d3
00000000003eed74	fmul	d1, d1, d1
00000000003eed78	fmadd	d0, d0, d0, d1
00000000003eed7c	fsqrt	d0, d0
00000000003eed80	ldr	d1, [x19, #0x20]
00000000003eed84	fmul	d0, d1, d0
00000000003eed88	fmadd	d0, d8, d9, d0
00000000003eed8c	ldr	d1, [x19, #0x38]
00000000003eed90	fmov	d2, #-0.50000000
00000000003eed94	fmul	d1, d1, d2
00000000003eed98	fadd	d0, d0, d1
00000000003eed9c	movi	d1, #0000000000000000
00000000003eeda0	fmax	d8, d0, d1
00000000003eeda4	fmov	d0, d8
00000000003eeda8	ldp	x29, x30, [sp, #0x50]
00000000003eedac	ldp	x20, x19, [sp, #0x40]
00000000003eedb0	ldp	d9, d8, [sp, #0x30]
00000000003eedb4	add	sp, sp, #0x60
00000000003eedb8	ret
```

### `TLCSpot::FormatValueTag() const`

- **符号原名**：`__ZNK7TLCSpot14FormatValueTagEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：48 行

```asm
00000000003eef40	sub	sp, sp, #0x50
00000000003eef44	stp	x20, x19, [sp, #0x30]
00000000003eef48	stp	x29, x30, [sp, #0x40]
00000000003eef4c	add	x29, sp, #0x40
00000000003eef50	mov	x19, x0
00000000003eef54	ldr	x0, [x0, #0x18]
00000000003eef58	cbz	x0, 0x3eeff0
00000000003eef5c	bl	__ZNK6CDText10IsSelectedEv
00000000003eef60	tbnz	w0, #0x0, 0x3eeff0
00000000003eef64	mov	x0, x19
00000000003eef68	bl	__ZNK13PlateItemBase14FormatValueTagEv
00000000003eef6c	ldr	x8, [x19, #0x18]
00000000003eef70	ldr	x8, [x8, #0x110]
00000000003eef74	ldurb	w9, [x8, #-0x18]
00000000003eef78	ldur	q0, [x8, #-0x28]
00000000003eef7c	str	q0, [sp]
00000000003eef80	strb	w9, [sp, #0x10]
00000000003eef84	mov	x9, sp
00000000003eef88	add	x0, x9, #0x14
00000000003eef8c	sub	x1, x8, #0x14
00000000003eef90	bl	__ZN7CDColorC1ERKS_
00000000003eef94	mov	w8, #0x1
00000000003eef98	strh	w8, [sp]
00000000003eef9c	ldrb	w8, [sp, #0x10]
00000000003eefa0	orr	w8, w8, #0x20
00000000003eefa4	strb	w8, [sp, #0x10]
00000000003eefa8	ldr	x0, [x19, #0x18]
00000000003eefac	mov	x1, sp
00000000003eefb0	mov	w2, #0xff
00000000003eefb4	bl	__ZN6CDText11InsertStyleERK19CaptionStyleElementh
00000000003eefb8	mov	w8, #0x2
00000000003eefbc	strh	w8, [sp]
00000000003eefc0	ldr	x0, [x19, #0x18]
00000000003eefc4	ldr	x8, [x0]
00000000003eefc8	ldr	x8, [x8, #0x50]
00000000003eefcc	mov	w1, #0x81e
00000000003eefd0	blr	x8
00000000003eefd4	bl	__ZNK9CDVariant5AsIntEv
00000000003eefd8	and	w8, w0, #0xffffff9f
00000000003eefdc	strb	w8, [sp, #0x10]
00000000003eefe0	ldr	x0, [x19, #0x18]
00000000003eefe4	mov	x1, sp
00000000003eefe8	mov	w2, #0xff
00000000003eefec	bl	__ZN6CDText11InsertStyleERK19CaptionStyleElementh
00000000003eeff0	ldp	x29, x30, [sp, #0x40]
00000000003eeff4	ldp	x20, x19, [sp, #0x30]
00000000003eeff8	add	sp, sp, #0x50
00000000003eeffc	ret
```

### `TLCSpot::GetValueWithUnit() const`

- **符号原名**：`__ZNK7TLCSpot16GetValueWithUnitEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
00000000003f0388	sub	sp, sp, #0x40
00000000003f038c	stp	x20, x19, [sp, #0x20]
00000000003f0390	stp	x29, x30, [sp, #0x30]
00000000003f0394	add	x29, sp, #0x30
00000000003f0398	mov	x19, x8
00000000003f039c	add	x0, x0, #0x20
00000000003f03a0	adrp	x1, 564 ; 0x624000
00000000003f03a4	add	x1, x1, #0x47c ; literal pool for: "%.2f"
00000000003f03a8	add	x8, sp, #0x8
00000000003f03ac	bl	0x5743cc ; symbol stub for: __ZN2cs8NumToStrERKdPKc
00000000003f03b0	adrp	x2, 578 ; 0x632000
00000000003f03b4	add	x2, x2, #0xa70 ; literal pool for: "Rf = "
00000000003f03b8	add	x0, sp, #0x8
00000000003f03bc	mov	x1, #0x0
00000000003f03c0	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
00000000003f03c4	ldr	q0, [x0]
00000000003f03c8	str	q0, [x19]
00000000003f03cc	ldr	x8, [x0, #0x10]
00000000003f03d0	str	x8, [x19, #0x10]
00000000003f03d4	stp	xzr, xzr, [x0, #0x8]
00000000003f03d8	str	xzr, [x0]
00000000003f03dc	ldrsb	w8, [sp, #0x1f]
00000000003f03e0	tbz	w8, #0x1f, 0x3f03ec
00000000003f03e4	ldr	x0, [sp, #0x8]
00000000003f03e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003f03ec	ldp	x29, x30, [sp, #0x30]
00000000003f03f0	ldp	x20, x19, [sp, #0x20]
00000000003f03f4	add	sp, sp, #0x40
00000000003f03f8	ret
00000000003f03fc	mov	x19, x0
00000000003f0400	ldrsb	w8, [sp, #0x1f]
00000000003f0404	tbz	w8, #0x1f, 0x3f0410
00000000003f0408	ldr	x0, [sp, #0x8]
00000000003f040c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003f0410	mov	x0, x19
00000000003f0414	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TLCSpot::SetDistanceToBase(double)`

- **符号原名**：`__ZN7TLCSpot17SetDistanceToBaseEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：35 行

```asm
00000000003ee4fc	sub	sp, sp, #0x40
00000000003ee500	stp	x20, x19, [sp, #0x20]
00000000003ee504	stp	x29, x30, [sp, #0x30]
00000000003ee508	add	x29, sp, #0x30
00000000003ee50c	fcmp	d0, #0.0
00000000003ee510	fmov	d1, #1.00000000
00000000003ee514	fccmp	d0, d1, #0x2, ge
00000000003ee518	b.ls	0x3ee55c
00000000003ee51c	adrp	x1, 580 ; 0x632000
00000000003ee520	add	x1, x1, #0xa5e ; literal pool for: "Invalid Rf value."
00000000003ee524	add	x0, sp, #0x8
00000000003ee528	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003ee52c	add	x1, sp, #0x8
00000000003ee530	mov	w0, #0x0
00000000003ee534	mov	x2, #0x0
00000000003ee538	bl	__Z11StringAlertsRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPK12DocumentBase
00000000003ee53c	ldrsb	w8, [sp, #0x1f]
00000000003ee540	tbz	w8, #0x1f, 0x3ee54c
00000000003ee544	ldr	x0, [sp, #0x8]
00000000003ee548	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ee54c	ldp	x29, x30, [sp, #0x30]
00000000003ee550	ldp	x20, x19, [sp, #0x20]
00000000003ee554	add	sp, sp, #0x40
00000000003ee558	ret
00000000003ee55c	ldp	x29, x30, [sp, #0x30]
00000000003ee560	ldp	x20, x19, [sp, #0x20]
00000000003ee564	add	sp, sp, #0x40
00000000003ee568	b	__ZN13PlateItemBase17SetDistanceToBaseEd
00000000003ee56c	mov	x19, x0
00000000003ee570	ldrsb	w8, [sp, #0x1f]
00000000003ee574	tbz	w8, #0x1f, 0x3ee580
00000000003ee578	ldr	x0, [sp, #0x8]
00000000003ee57c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ee580	mov	x0, x19
00000000003ee584	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TLCSpot::TLCSpot(TLCSpot const&)`

- **符号原名**：`__ZN7TLCSpotC2ERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
00000000003ee478	stp	x20, x19, [sp, #-0x20]!
00000000003ee47c	stp	x29, x30, [sp, #0x10]
00000000003ee480	add	x29, sp, #0x10
00000000003ee484	mov	x20, x1
00000000003ee488	mov	x19, x0
00000000003ee48c	bl	__ZN13PlateItemBaseC2ERKS_
00000000003ee490	adrp	x8, 696 ; 0x6a6000
00000000003ee494	add	x8, x8, #0x5b8
00000000003ee498	str	x8, [x0]
00000000003ee49c	ldr	x8, [x20]
00000000003ee4a0	ldr	x8, [x8, #0x30]
00000000003ee4a4	mov	x0, x20
00000000003ee4a8	blr	x8
00000000003ee4ac	str	d0, [x19, #0x70]
00000000003ee4b0	ldrb	w8, [x19, #0x59]
00000000003ee4b4	cbz	w8, 0x3ee4d4
00000000003ee4b8	mov	x0, x19
00000000003ee4bc	bl	__ZNK13PlateItemBase8GetPlateEv
00000000003ee4c0	ldr	x1, [x0, #0x70]
00000000003ee4c4	ldr	x8, [x19]
00000000003ee4c8	ldr	x8, [x8, #0x80]
00000000003ee4cc	mov	x0, x19
00000000003ee4d0	blr	x8
00000000003ee4d4	mov	x0, x19
00000000003ee4d8	ldp	x29, x30, [sp, #0x10]
00000000003ee4dc	ldp	x20, x19, [sp], #0x20
00000000003ee4e0	ret
00000000003ee4e4	mov	x20, x0
00000000003ee4e8	mov	x0, x19
00000000003ee4ec	bl	__ZN13PlateItemBaseD2Ev
00000000003ee4f0	mov	x0, x20
00000000003ee4f4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TLCSpot::Clone() const`

- **符号原名**：`__ZNK7TLCSpot5CloneEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
00000000003f0328	stp	x20, x19, [sp, #-0x20]!
00000000003f032c	stp	x29, x30, [sp, #0x10]
00000000003f0330	add	x29, sp, #0x10
00000000003f0334	mov	x20, x0
00000000003f0338	mov	w0, #0x78
00000000003f033c	bl	0x5759bc ; symbol stub for: __Znwm
00000000003f0340	mov	x19, x0
00000000003f0344	mov	x1, x20
00000000003f0348	bl	__ZN7TLCSpotC2ERKS_
00000000003f034c	mov	x0, x19
00000000003f0350	ldp	x29, x30, [sp, #0x10]
00000000003f0354	ldp	x20, x19, [sp], #0x20
00000000003f0358	ret
00000000003f035c	mov	x20, x0
00000000003f0360	mov	x0, x19
00000000003f0364	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003f0368	mov	x0, x20
00000000003f036c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TLCSpot::TLCSpot(PlateLane*, int)`

- **符号原名**：`__ZN7TLCSpotC2EP9PlateLanei`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
00000000003ee430	stp	x29, x30, [sp, #-0x10]!
00000000003ee434	mov	x29, sp
00000000003ee438	bl	__ZN13PlateItemBaseC2EP9PlateLanei
00000000003ee43c	adrp	x8, 696 ; 0x6a6000
00000000003ee440	add	x8, x8, #0x5b8
00000000003ee444	str	x8, [x0]
00000000003ee448	str	xzr, [x0, #0x70]
00000000003ee44c	ldp	x29, x30, [sp], #0x10
00000000003ee450	ret
```

### `TLCSpot::TLCSpot(PlateLane*, int)`

- **符号原名**：`__ZN7TLCSpotC1EP9PlateLanei`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
00000000003ee454	stp	x29, x30, [sp, #-0x10]!
00000000003ee458	mov	x29, sp
00000000003ee45c	bl	__ZN13PlateItemBaseC2EP9PlateLanei
00000000003ee460	adrp	x8, 696 ; 0x6a6000
00000000003ee464	add	x8, x8, #0x5b8
00000000003ee468	str	x8, [x0]
00000000003ee46c	str	xzr, [x0, #0x70]
00000000003ee470	ldp	x29, x30, [sp], #0x10
00000000003ee474	ret
```

### `TLCSpot::IsValueValid(double) const`

- **符号原名**：`__ZNK7TLCSpot12IsValueValidEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
00000000003f0418	fcmp	d0, #0.0
00000000003f041c	cset	w8, ge
00000000003f0420	fmov	d1, #1.00000000
00000000003f0424	fcmp	d0, d1
00000000003f0428	cset	w9, ls
00000000003f042c	and	w0, w8, w9
00000000003f0430	ret
```

### `TLCSpot::~TLCSpot()`

- **符号原名**：`__ZN7TLCSpotD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000003f0314	stp	x29, x30, [sp, #-0x10]!
00000000003f0318	mov	x29, sp
00000000003f031c	bl	__ZN13PlateItemBaseD2Ev
00000000003f0320	ldp	x29, x30, [sp], #0x10
00000000003f0324	b	0x5759a4 ; symbol stub for: __ZdlPv
```

