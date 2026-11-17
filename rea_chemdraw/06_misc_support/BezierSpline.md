# 类反汇编规范：`BezierSpline`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：9

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `BezierSpline::Add(BezierSpline::BezierCurve const&)` | 23 | Medium |
| `BezierSpline::Add(BezierSpline const&)` | 9 | Medium |
| `BezierSpline::GetCurves() const` | 1 | Trivial/Inline |
| `BezierSpline::IsValid() const` | 43 | Complex |
| `BezierSpline::CalculateBounds() const` | 238 | Complex |
| `BezierSpline::GetStart() const` | 66 | Complex |
| `BezierSpline::GetEnd() const` | 66 | Complex |
| `BezierSpline::Offset(double, double) const` | 147 | Complex |
| `BezierSpline::Reverse() const` | 46 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `BezierSpline::CalculateBounds() const`

- **符号原名**：`__ZNK12BezierSpline15CalculateBoundsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：238 行

```asm
00000000000dee50	sub	sp, sp, #0x170
00000000000dee54	stp	d15, d14, [sp, #0xe0]
00000000000dee58	stp	d13, d12, [sp, #0xf0]
00000000000dee5c	stp	d11, d10, [sp, #0x100]
00000000000dee60	stp	d9, d8, [sp, #0x110]
00000000000dee64	stp	x28, x27, [sp, #0x120]
00000000000dee68	stp	x24, x23, [sp, #0x130]
00000000000dee6c	stp	x22, x21, [sp, #0x140]
00000000000dee70	stp	x20, x19, [sp, #0x150]
00000000000dee74	stp	x29, x30, [sp, #0x160]
00000000000dee78	add	x29, sp, #0x160
00000000000dee7c	mov	x19, x8
00000000000dee80	adrp	x8, 1436 ; 0x67a000
00000000000dee84	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000000dee88	ldr	x8, [x8]
00000000000dee8c	stur	x8, [x29, #-0x88]
00000000000dee90	movi.2d	v0, #0000000000000000
00000000000dee94	stp	q0, q0, [x19]
00000000000dee98	ldp	x20, x21, [x0]
00000000000dee9c	cmp	x20, x21
00000000000deea0	b.eq	0xdf170
00000000000deea4	add	x22, sp, #0xa8
00000000000deea8	fmov	d11, #3.00000000
00000000000deeac	fmov	d15, #1.00000000
00000000000deeb0	ldr	d13, [x20]
00000000000deeb4	ldur	q7, [x20, #0x8]
00000000000deeb8	ldp	d14, d8, [x20, #0x18]
00000000000deebc	ldp	d9, d10, [x20, #0x30]
00000000000deec0	ldr	d12, [x20, #0x48]
00000000000deec4	ldr	q16, [x20, #0x50]
00000000000deec8	fnmsub	d0, d14, d11, d13
00000000000deecc	fmov	d4, #-3.00000000
00000000000deed0	fmadd	d0, d9, d4, d0
00000000000deed4	fadd	d0, d0, d12
00000000000deed8	fmul	d0, d0, d11
00000000000deedc	fmov	d5, #-2.00000000
00000000000deee0	fmadd	d1, d14, d5, d13
00000000000deee4	fadd	d1, d1, d9
00000000000deee8	fmov	d6, #6.00000000
00000000000deeec	fmul	d1, d1, d6
00000000000deef0	fsub	d2, d14, d13
00000000000deef4	fmul	d2, d2, d11
00000000000deef8	fnmsub	d3, d8, d11, d7
00000000000deefc	fmadd	d3, d10, d4, d3
00000000000def00	stp	q16, q7, [sp, #0x20]
00000000000def04	fadd	d3, d3, d16
00000000000def08	fmul	d4, d3, d11
00000000000def0c	fmadd	d3, d8, d5, d7
00000000000def10	fadd	d3, d3, d10
00000000000def14	fmul	d3, d3, d6
00000000000def18	stp	d3, d4, [sp, #0x10]
00000000000def1c	fsub	d3, d8, d7
00000000000def20	fmul	d3, d3, d11
00000000000def24	str	d3, [sp, #0x8]
00000000000def28	add	x8, sp, #0x90
00000000000def2c	bl	__ZN12_GLOBAL__N_114SolveQuadraticEddd
00000000000def30	add	x8, sp, #0x78
00000000000def34	ldp	d1, d0, [sp, #0x10]
00000000000def38	ldr	d2, [sp, #0x8]
00000000000def3c	bl	__ZN12_GLOBAL__N_114SolveQuadraticEddd
00000000000def40	str	d13, [sp, #0xa8]
00000000000def44	ldr	q0, [sp, #0x30]
00000000000def48	stur	q0, [sp, #0xb0]
00000000000def4c	str	d12, [sp, #0xc0]
00000000000def50	ldr	q0, [sp, #0x20]
00000000000def54	str	q0, [x22, #0x20]
00000000000def58	mov	w0, #0x30
00000000000def5c	bl	0x5759bc ; symbol stub for: __Znwm
00000000000def60	add	x8, x0, #0x30
00000000000def64	stp	x8, x8, [sp, #0x68]
00000000000def68	ldur	q0, [sp, #0xa8]
00000000000def6c	ldur	q1, [sp, #0xb8]
00000000000def70	ldr	q2, [x22, #0x20]
00000000000def74	stp	q1, q2, [x0, #0x10]
00000000000def78	str	q0, [x0]
00000000000def7c	str	x0, [sp, #0x60]
00000000000def80	ldp	x23, x24, [sp, #0x90]
00000000000def84	cmp	x23, x24
00000000000def88	b.eq	0xdf028
00000000000def8c	ldr	d0, [x23]
00000000000def90	fminnm	d0, d0, d15
00000000000def94	movi	d1, #0000000000000000
00000000000def98	fmaxnm	d0, d0, d1
00000000000def9c	fsub	d1, d15, d0
00000000000defa0	fmul	d2, d1, d1
00000000000defa4	fmul	d2, d1, d2
00000000000defa8	fmul	d3, d1, d11
00000000000defac	fmul	d1, d1, d3
00000000000defb0	fmul	d1, d0, d1
00000000000defb4	fmul	d3, d0, d3
00000000000defb8	fmul	d3, d0, d3
00000000000defbc	fmul	d4, d0, d0
00000000000defc0	fmul	d4, d0, d4
00000000000defc4	fmul	d0, d14, d1
00000000000defc8	fmadd	d0, d2, d13, d0
00000000000defcc	fmadd	d0, d3, d9, d0
00000000000defd0	fmadd	d0, d4, d12, d0
00000000000defd4	fmul	d1, d8, d1
00000000000defd8	ldr	q5, [sp, #0x30]
00000000000defdc	fmadd	d1, d2, d5, d1
00000000000defe0	fmadd	d1, d3, d10, d1
00000000000defe4	ldr	q2, [sp, #0x20]
00000000000defe8	fmadd	d1, d4, d2, d1
00000000000defec	stp	d0, d1, [sp, #0xa8]
00000000000deff0	str	xzr, [sp, #0xb8]
00000000000deff4	ldp	x8, x9, [sp, #0x68]
00000000000deff8	cmp	x8, x9
00000000000deffc	b.hs	0xdf014
00000000000df000	stp	d0, d1, [x8]
00000000000df004	str	xzr, [x8, #0x10]
00000000000df008	add	x8, x8, #0x18
00000000000df00c	str	x8, [sp, #0x68]
00000000000df010	b	0xdf020
00000000000df014	add	x0, sp, #0x60
00000000000df018	add	x1, sp, #0xa8
00000000000df01c	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
00000000000df020	add	x23, x23, #0x8
00000000000df024	b	0xdef84
00000000000df028	ldp	x23, x24, [sp, #0x78]
00000000000df02c	cmp	x23, x24
00000000000df030	b.eq	0xdf0d0
00000000000df034	ldr	d0, [x23]
00000000000df038	fminnm	d0, d0, d15
00000000000df03c	movi	d1, #0000000000000000
00000000000df040	fmaxnm	d0, d0, d1
00000000000df044	fsub	d1, d15, d0
00000000000df048	fmul	d2, d1, d1
00000000000df04c	fmul	d2, d1, d2
00000000000df050	fmul	d3, d1, d11
00000000000df054	fmul	d1, d1, d3
00000000000df058	fmul	d1, d0, d1
00000000000df05c	fmul	d3, d0, d3
00000000000df060	fmul	d3, d0, d3
00000000000df064	fmul	d4, d0, d0
00000000000df068	fmul	d4, d0, d4
00000000000df06c	fmul	d0, d14, d1
00000000000df070	fmadd	d0, d2, d13, d0
00000000000df074	fmadd	d0, d3, d9, d0
00000000000df078	fmadd	d0, d4, d12, d0
00000000000df07c	fmul	d1, d8, d1
00000000000df080	ldr	q5, [sp, #0x30]
00000000000df084	fmadd	d1, d2, d5, d1
00000000000df088	fmadd	d1, d3, d10, d1
00000000000df08c	ldr	q2, [sp, #0x20]
00000000000df090	fmadd	d1, d4, d2, d1
00000000000df094	stp	d0, d1, [sp, #0xa8]
00000000000df098	str	xzr, [sp, #0xb8]
00000000000df09c	ldp	x8, x9, [sp, #0x68]
00000000000df0a0	cmp	x8, x9
00000000000df0a4	b.hs	0xdf0bc
00000000000df0a8	stp	d0, d1, [x8]
00000000000df0ac	str	xzr, [x8, #0x10]
00000000000df0b0	add	x8, x8, #0x18
00000000000df0b4	str	x8, [sp, #0x68]
00000000000df0b8	b	0xdf0c8
00000000000df0bc	add	x0, sp, #0x60
00000000000df0c0	add	x1, sp, #0xa8
00000000000df0c4	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
00000000000df0c8	add	x23, x23, #0x8
00000000000df0cc	b	0xdf02c
00000000000df0d0	ldp	x0, x8, [sp, #0x60]
00000000000df0d4	ldp	d0, d1, [x0]
00000000000df0d8	mov	x9, x0
00000000000df0dc	fmov	d2, d1
00000000000df0e0	fmov	d3, d0
00000000000df0e4	cmp	x0, x8
00000000000df0e8	b.eq	0xdf118
00000000000df0ec	ldp	d5, d4, [x9], #0x18
00000000000df0f0	fcmp	d4, d1
00000000000df0f4	fcsel	d1, d4, d1, mi
00000000000df0f8	fcmp	d5, d0
00000000000df0fc	fcsel	d0, d5, d0, mi
00000000000df100	fcmp	d2, d4
00000000000df104	fcsel	d2, d4, d2, mi
00000000000df108	fcmp	d3, d5
00000000000df10c	fcsel	d3, d5, d3, mi
00000000000df110	cmp	x9, x8
00000000000df114	b.ne	0xdf0ec
00000000000df118	stp	d1, d0, [sp, #0x40]
00000000000df11c	stp	d2, d3, [sp, #0x50]
00000000000df120	str	x0, [sp, #0x68]
00000000000df124	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000df128	ldr	x0, [sp, #0x78]
00000000000df12c	cbz	x0, 0xdf138
00000000000df130	str	x0, [sp, #0x80]
00000000000df134	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000df138	ldr	x0, [sp, #0x90]
00000000000df13c	cbz	x0, 0xdf148
00000000000df140	str	x0, [sp, #0x98]
00000000000df144	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000df148	add	x8, sp, #0xa8
00000000000df14c	add	x1, sp, #0x40
00000000000df150	mov	x0, x19
00000000000df154	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
00000000000df158	ldur	q0, [sp, #0xa8]
00000000000df15c	ldur	q1, [sp, #0xb8]
00000000000df160	stp	q0, q1, [x19]
00000000000df164	add	x20, x20, #0x60
00000000000df168	cmp	x20, x21
00000000000df16c	b.ne	0xdeeb0
00000000000df170	ldur	x8, [x29, #-0x88]
00000000000df174	adrp	x9, 1435 ; 0x67a000
00000000000df178	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000000df17c	ldr	x9, [x9]
00000000000df180	cmp	x9, x8
00000000000df184	b.ne	0xdf1b4
00000000000df188	ldp	x29, x30, [sp, #0x160]
00000000000df18c	ldp	x20, x19, [sp, #0x150]
00000000000df190	ldp	x22, x21, [sp, #0x140]
00000000000df194	ldp	x24, x23, [sp, #0x130]
00000000000df198	ldp	x28, x27, [sp, #0x120]
00000000000df19c	ldp	d9, d8, [sp, #0x110]
00000000000df1a0	ldp	d11, d10, [sp, #0x100]
00000000000df1a4	ldp	d13, d12, [sp, #0xf0]
00000000000df1a8	ldp	d15, d14, [sp, #0xe0]
00000000000df1ac	add	sp, sp, #0x170
00000000000df1b0	ret
00000000000df1b4	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000000df1b8	mov	x19, x0
00000000000df1bc	b	0xdf1e0
00000000000df1c0	mov	x19, x0
00000000000df1c4	b	0xdf1f0
00000000000df1c8	b	0xdf1cc
00000000000df1cc	mov	x19, x0
00000000000df1d0	ldr	x0, [sp, #0x60]
00000000000df1d4	cbz	x0, 0xdf1e0
00000000000df1d8	str	x0, [sp, #0x68]
00000000000df1dc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000df1e0	ldr	x0, [sp, #0x78]
00000000000df1e4	cbz	x0, 0xdf1f0
00000000000df1e8	str	x0, [sp, #0x80]
00000000000df1ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000df1f0	ldr	x0, [sp, #0x90]
00000000000df1f4	cbz	x0, 0xdf200
00000000000df1f8	str	x0, [sp, #0x98]
00000000000df1fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000df200	mov	x0, x19
00000000000df204	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `BezierSpline::Offset(double, double) const`

- **符号原名**：`__ZNK12BezierSpline6OffsetEdd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：147 行

```asm
00000000000df418	sub	sp, sp, #0x70
00000000000df41c	stp	d9, d8, [sp, #0x30]
00000000000df420	stp	x22, x21, [sp, #0x40]
00000000000df424	stp	x20, x19, [sp, #0x50]
00000000000df428	stp	x29, x30, [sp, #0x60]
00000000000df42c	add	x29, sp, #0x60
00000000000df430	fmov	d9, d0
00000000000df434	mov	x19, x8
00000000000df438	adrp	x8, 1195 ; 0x58a000
00000000000df43c	ldr	d0, [x8, #0x3d8]
00000000000df440	fcmp	d1, d0
00000000000df444	b.le	0xdf574
00000000000df448	ldp	x20, x21, [x0]
00000000000df44c	stp	xzr, xzr, [x19, #0x8]
00000000000df450	str	xzr, [x19]
00000000000df454	cmp	x20, x21
00000000000df458	b.eq	0xdf53c
00000000000df45c	fmov	d8, d1
00000000000df460	fabs	d1, d9
00000000000df464	fcmp	d1, d0
00000000000df468	b.mi	0xdf53c
00000000000df46c	stp	xzr, xzr, [sp, #0x18]
00000000000df470	str	xzr, [sp, #0x28]
00000000000df474	add	x2, sp, #0x18
00000000000df478	mov	x0, x20
00000000000df47c	fmov	d0, d9
00000000000df480	fmov	d1, d8
00000000000df484	mov	w1, #0x0
00000000000df488	bl	__ZN12_GLOBAL__N_119AdaptiveOffsetCurveERKN12BezierSpline11BezierCurveEddiRNSt3__16vectorIS1_NS4_9allocatorIS1_EEEE
00000000000df48c	add	x20, x20, #0x60
00000000000df490	cmp	x20, x21
00000000000df494	b.ne	0xdf474
00000000000df498	ldp	x21, x20, [sp, #0x18]
00000000000df49c	sub	x8, x20, x21
00000000000df4a0	asr	x8, x8, #5
00000000000df4a4	mov	x9, #-0x5555555555555556
00000000000df4a8	movk	x9, #0xaaab
00000000000df4ac	mul	x8, x8, x9
00000000000df4b0	cmp	x8, #0x2
00000000000df4b4	b.lo	0xdf4f0
00000000000df4b8	sub	x8, x8, #0x1
00000000000df4bc	add	x9, x21, #0x48
00000000000df4c0	fmov.2d	v0, #0.50000000
00000000000df4c4	ldr	q1, [x9]
00000000000df4c8	ldur	q2, [x9, #0x18]
00000000000df4cc	fadd.2d	v1, v1, v2
00000000000df4d0	fmul.2d	v1, v1, v0
00000000000df4d4	str	q1, [x9]
00000000000df4d8	str	xzr, [x9, #0x10]
00000000000df4dc	stur	q1, [x9, #0x18]
00000000000df4e0	str	xzr, [x9, #0x28]
00000000000df4e4	add	x9, x9, #0x60
00000000000df4e8	subs	x8, x8, #0x1
00000000000df4ec	b.ne	0xdf4c4
00000000000df4f0	cmp	x21, x20
00000000000df4f4	b.eq	0xdf514
00000000000df4f8	mov	x0, x19
00000000000df4fc	mov	x1, x21
00000000000df500	bl	__ZN12BezierSpline3AddERKNS_11BezierCurveE
00000000000df504	add	x21, x21, #0x60
00000000000df508	cmp	x21, x20
00000000000df50c	b.ne	0xdf4f8
00000000000df510	ldr	x20, [sp, #0x18]
00000000000df514	cbz	x20, 0xdf524
00000000000df518	str	x20, [sp, #0x20]
00000000000df51c	mov	x0, x20
00000000000df520	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000df524	ldp	x29, x30, [sp, #0x60]
00000000000df528	ldp	x20, x19, [sp, #0x50]
00000000000df52c	ldp	x22, x21, [sp, #0x40]
00000000000df530	ldp	d9, d8, [sp, #0x30]
00000000000df534	add	sp, sp, #0x70
00000000000df538	ret
00000000000df53c	sub	x8, x21, x20
00000000000df540	asr	x8, x8, #5
00000000000df544	mov	x9, #-0x5555555555555556
00000000000df548	movk	x9, #0xaaab
00000000000df54c	mul	x3, x8, x9
00000000000df550	mov	x0, x19
00000000000df554	mov	x1, x20
00000000000df558	mov	x2, x21
00000000000df55c	ldp	x29, x30, [sp, #0x60]
00000000000df560	ldp	x20, x19, [sp, #0x50]
00000000000df564	ldp	x22, x21, [sp, #0x40]
00000000000df568	ldp	d9, d8, [sp, #0x30]
00000000000df56c	add	sp, sp, #0x70
00000000000df570	b	__ZNSt3__16vectorIN12BezierSpline11BezierCurveENS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
00000000000df574	mov	w0, #0x20
00000000000df578	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000000df57c	mov	x19, x0
00000000000df580	adrp	x1, 1337 ; 0x618000
00000000000df584	add	x1, x1, #0xda ; literal pool for: "maxError > kEpsilon"
00000000000df588	add	x0, sp, #0x18
00000000000df58c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000df590	adrp	x1, 1337 ; 0x618000
00000000000df594	add	x1, x1, #0x6b ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/BezierSpline.cpp"
00000000000df598	mov	x0, sp
00000000000df59c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000df5a0	mov	w21, #0x1
00000000000df5a4	add	x1, sp, #0x18
00000000000df5a8	mov	x2, sp
00000000000df5ac	mov	x0, x19
00000000000df5b0	mov	w3, #0x203
00000000000df5b4	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000000df5b8	mov	w21, #0x0
00000000000df5bc	adrp	x1, 1435 ; 0x67a000
00000000000df5c0	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000000df5c4	adrp	x2, 1434 ; 0x679000
00000000000df5c8	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000000df5cc	mov	x0, x19
00000000000df5d0	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000000df5d4	brk	#0x1
00000000000df5d8	mov	x20, x0
00000000000df5dc	ldrsb	w8, [sp, #0x17]
00000000000df5e0	tbz	w8, #0x1f, 0xdf5ec
00000000000df5e4	ldr	x0, [sp]
00000000000df5e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000df5ec	ldrsb	w8, [sp, #0x2f]
00000000000df5f0	tbz	w8, #0x1f, 0xdf604
00000000000df5f4	ldr	x0, [sp, #0x18]
00000000000df5f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000df5fc	tbnz	w21, #0x0, 0xdf628
00000000000df600	b	0xdf65c
00000000000df604	cbnz	w21, 0xdf628
00000000000df608	b	0xdf65c
00000000000df60c	mov	x20, x0
00000000000df610	ldrsb	w8, [sp, #0x2f]
00000000000df614	tbz	w8, #0x1f, 0xdf628
00000000000df618	ldr	x0, [sp, #0x18]
00000000000df61c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000df620	b	0xdf628
00000000000df624	mov	x20, x0
00000000000df628	mov	x0, x19
00000000000df62c	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000000df630	b	0xdf65c
00000000000df634	b	0xdf638
00000000000df638	mov	x20, x0
00000000000df63c	ldr	x0, [sp, #0x18]
00000000000df640	cbz	x0, 0xdf64c
00000000000df644	str	x0, [sp, #0x20]
00000000000df648	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000df64c	ldr	x0, [x19]
00000000000df650	cbz	x0, 0xdf65c
00000000000df654	str	x0, [x19, #0x8]
00000000000df658	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000df65c	mov	x0, x20
00000000000df660	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `BezierSpline::GetStart() const`

- **符号原名**：`__ZNK12BezierSpline8GetStartEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：66 行

```asm
00000000000df208	sub	sp, sp, #0x60
00000000000df20c	stp	x22, x21, [sp, #0x30]
00000000000df210	stp	x20, x19, [sp, #0x40]
00000000000df214	stp	x29, x30, [sp, #0x50]
00000000000df218	add	x29, sp, #0x50
00000000000df21c	ldp	x9, x10, [x0]
00000000000df220	cmp	x9, x10
00000000000df224	b.eq	0xdf24c
00000000000df228	ldr	q0, [x9]
00000000000df22c	str	q0, [x8]
00000000000df230	ldr	d0, [x9, #0x10]
00000000000df234	str	d0, [x8, #0x10]
00000000000df238	ldp	x29, x30, [sp, #0x50]
00000000000df23c	ldp	x20, x19, [sp, #0x40]
00000000000df240	ldp	x22, x21, [sp, #0x30]
00000000000df244	add	sp, sp, #0x60
00000000000df248	ret
00000000000df24c	mov	w0, #0x20
00000000000df250	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000000df254	mov	x19, x0
00000000000df258	adrp	x1, 1337 ; 0x618000
00000000000df25c	add	x1, x1, #0x5b ; literal pool for: "!curves.empty()"
00000000000df260	add	x0, sp, #0x18
00000000000df264	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000df268	adrp	x1, 1337 ; 0x618000
00000000000df26c	add	x1, x1, #0x6b ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/BezierSpline.cpp"
00000000000df270	mov	x0, sp
00000000000df274	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000df278	mov	w21, #0x1
00000000000df27c	add	x1, sp, #0x18
00000000000df280	mov	x2, sp
00000000000df284	mov	x0, x19
00000000000df288	mov	w3, #0x1e7
00000000000df28c	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000000df290	mov	w21, #0x0
00000000000df294	adrp	x1, 1435 ; 0x67a000
00000000000df298	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000000df29c	adrp	x2, 1434 ; 0x679000
00000000000df2a0	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000000df2a4	mov	x0, x19
00000000000df2a8	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000000df2ac	brk	#0x1
00000000000df2b0	mov	x20, x0
00000000000df2b4	ldrsb	w8, [sp, #0x17]
00000000000df2b8	tbz	w8, #0x1f, 0xdf2c4
00000000000df2bc	ldr	x0, [sp]
00000000000df2c0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000df2c4	ldrsb	w8, [sp, #0x2f]
00000000000df2c8	tbz	w8, #0x1f, 0xdf2dc
00000000000df2cc	ldr	x0, [sp, #0x18]
00000000000df2d0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000df2d4	tbnz	w21, #0x0, 0xdf300
00000000000df2d8	b	0xdf308
00000000000df2dc	cbnz	w21, 0xdf300
00000000000df2e0	b	0xdf308
00000000000df2e4	mov	x20, x0
00000000000df2e8	ldrsb	w8, [sp, #0x2f]
00000000000df2ec	tbz	w8, #0x1f, 0xdf300
00000000000df2f0	ldr	x0, [sp, #0x18]
00000000000df2f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000df2f8	b	0xdf300
00000000000df2fc	mov	x20, x0
00000000000df300	mov	x0, x19
00000000000df304	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000000df308	mov	x0, x20
00000000000df30c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `BezierSpline::GetEnd() const`

- **符号原名**：`__ZNK12BezierSpline6GetEndEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：66 行

```asm
00000000000df310	sub	sp, sp, #0x60
00000000000df314	stp	x22, x21, [sp, #0x30]
00000000000df318	stp	x20, x19, [sp, #0x40]
00000000000df31c	stp	x29, x30, [sp, #0x50]
00000000000df320	add	x29, sp, #0x50
00000000000df324	ldp	x10, x9, [x0]
00000000000df328	cmp	x10, x9
00000000000df32c	b.eq	0xdf354
00000000000df330	ldur	q0, [x9, #-0x18]
00000000000df334	str	q0, [x8]
00000000000df338	ldur	d0, [x9, #-0x8]
00000000000df33c	str	d0, [x8, #0x10]
00000000000df340	ldp	x29, x30, [sp, #0x50]
00000000000df344	ldp	x20, x19, [sp, #0x40]
00000000000df348	ldp	x22, x21, [sp, #0x30]
00000000000df34c	add	sp, sp, #0x60
00000000000df350	ret
00000000000df354	mov	w0, #0x20
00000000000df358	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000000df35c	mov	x19, x0
00000000000df360	adrp	x1, 1337 ; 0x618000
00000000000df364	add	x1, x1, #0x5b ; literal pool for: "!curves.empty()"
00000000000df368	add	x0, sp, #0x18
00000000000df36c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000df370	adrp	x1, 1337 ; 0x618000
00000000000df374	add	x1, x1, #0x6b ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/BezierSpline.cpp"
00000000000df378	mov	x0, sp
00000000000df37c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000df380	mov	w21, #0x1
00000000000df384	add	x1, sp, #0x18
00000000000df388	mov	x2, sp
00000000000df38c	mov	x0, x19
00000000000df390	mov	w3, #0x1f0
00000000000df394	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000000df398	mov	w21, #0x0
00000000000df39c	adrp	x1, 1435 ; 0x67a000
00000000000df3a0	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000000df3a4	adrp	x2, 1434 ; 0x679000
00000000000df3a8	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000000df3ac	mov	x0, x19
00000000000df3b0	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000000df3b4	brk	#0x1
00000000000df3b8	mov	x20, x0
00000000000df3bc	ldrsb	w8, [sp, #0x17]
00000000000df3c0	tbz	w8, #0x1f, 0xdf3cc
00000000000df3c4	ldr	x0, [sp]
00000000000df3c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000df3cc	ldrsb	w8, [sp, #0x2f]
00000000000df3d0	tbz	w8, #0x1f, 0xdf3e4
00000000000df3d4	ldr	x0, [sp, #0x18]
00000000000df3d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000df3dc	tbnz	w21, #0x0, 0xdf408
00000000000df3e0	b	0xdf410
00000000000df3e4	cbnz	w21, 0xdf408
00000000000df3e8	b	0xdf410
00000000000df3ec	mov	x20, x0
00000000000df3f0	ldrsb	w8, [sp, #0x2f]
00000000000df3f4	tbz	w8, #0x1f, 0xdf408
00000000000df3f8	ldr	x0, [sp, #0x18]
00000000000df3fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000df400	b	0xdf408
00000000000df404	mov	x20, x0
00000000000df408	mov	x0, x19
00000000000df40c	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000000df410	mov	x0, x20
00000000000df414	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `BezierSpline::Reverse() const`

- **符号原名**：`__ZNK12BezierSpline7ReverseEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：46 行

```asm
00000000000dfbc4	sub	sp, sp, #0x90
00000000000dfbc8	stp	x22, x21, [sp, #0x60]
00000000000dfbcc	stp	x20, x19, [sp, #0x70]
00000000000dfbd0	stp	x29, x30, [sp, #0x80]
00000000000dfbd4	add	x29, sp, #0x80
00000000000dfbd8	mov	x19, x8
00000000000dfbdc	stp	xzr, xzr, [x8]
00000000000dfbe0	str	xzr, [x8, #0x10]
00000000000dfbe4	ldp	x8, x21, [x0]
00000000000dfbe8	cmp	x21, x8
00000000000dfbec	b.eq	0xdfc4c
00000000000dfbf0	mov	x20, x0
00000000000dfbf4	ldur	q0, [x21, #-0x18]
00000000000dfbf8	str	q0, [sp]
00000000000dfbfc	ldur	d0, [x21, #-0x8]
00000000000dfc00	str	d0, [sp, #0x10]
00000000000dfc04	ldur	q0, [x21, #-0x30]
00000000000dfc08	stur	q0, [sp, #0x18]
00000000000dfc0c	ldur	d0, [x21, #-0x20]
00000000000dfc10	str	d0, [sp, #0x28]
00000000000dfc14	ldur	q0, [x21, #-0x48]
00000000000dfc18	str	q0, [sp, #0x30]
00000000000dfc1c	ldur	d0, [x21, #-0x38]
00000000000dfc20	str	d0, [sp, #0x40]
00000000000dfc24	ldr	q0, [x21, #-0x60]!
00000000000dfc28	stur	q0, [sp, #0x48]
00000000000dfc2c	ldr	d0, [x21, #0x10]
00000000000dfc30	str	d0, [sp, #0x58]
00000000000dfc34	mov	x1, sp
00000000000dfc38	mov	x0, x19
00000000000dfc3c	bl	__ZN12BezierSpline3AddERKNS_11BezierCurveE
00000000000dfc40	ldr	x8, [x20]
00000000000dfc44	cmp	x21, x8
00000000000dfc48	b.ne	0xdfbf4
00000000000dfc4c	ldp	x29, x30, [sp, #0x80]
00000000000dfc50	ldp	x20, x19, [sp, #0x70]
00000000000dfc54	ldp	x22, x21, [sp, #0x60]
00000000000dfc58	add	sp, sp, #0x90
00000000000dfc5c	ret
00000000000dfc60	mov	x20, x0
00000000000dfc64	ldr	x0, [x19]
00000000000dfc68	cbz	x0, 0xdfc74
00000000000dfc6c	str	x0, [x19, #0x8]
00000000000dfc70	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000dfc74	mov	x0, x20
00000000000dfc78	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `BezierSpline::IsValid() const`

- **符号原名**：`__ZNK12BezierSpline7IsValidEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：43 行

```asm
00000000000deda4	ldp	x9, x8, [x0]
00000000000deda8	sub	x8, x8, x9
00000000000dedac	asr	x8, x8, #5
00000000000dedb0	mov	x10, #-0x5555555555555556
00000000000dedb4	movk	x10, #0xaaab
00000000000dedb8	mul	x8, x8, x10
00000000000dedbc	cbz	x8, 0xdedf0
00000000000dedc0	cmp	x8, #0x1
00000000000dedc4	b.eq	0xdedf0
00000000000dedc8	cmp	x8, #0x2
00000000000dedcc	b.lo	0xdede8
00000000000dedd0	ldr	d0, [x9, #0x60]
00000000000dedd4	ldr	d1, [x9, #0x48]
00000000000dedd8	fcmp	d0, d1
00000000000deddc	b.eq	0xdedf8
00000000000dede0	mov	w9, #0x1
00000000000dede4	b	0xdedec
00000000000dede8	mov	w9, #0x0
00000000000dedec	eor	w8, w9, #0x1
00000000000dedf0	and	w0, w8, #0x1
00000000000dedf4	ret
00000000000dedf8	add	x10, x9, #0x68
00000000000dedfc	mov	w9, #0x1
00000000000dee00	mov	w11, #0x2
00000000000dee04	ldr	d0, [x10]
00000000000dee08	ldur	d1, [x10, #-0x18]
00000000000dee0c	fcmp	d0, d1
00000000000dee10	b.ne	0xdedec
00000000000dee14	ldr	d0, [x10, #0x8]
00000000000dee18	ldur	d1, [x10, #-0x10]
00000000000dee1c	fcmp	d0, d1
00000000000dee20	b.ne	0xdedec
00000000000dee24	cmp	x11, x8
00000000000dee28	cset	w9, lo
00000000000dee2c	cmp	x8, x11
00000000000dee30	b.eq	0xdedec
00000000000dee34	ldr	d0, [x10, #0x58]
00000000000dee38	ldr	d1, [x10, #0x40]
00000000000dee3c	add	x11, x11, #0x1
00000000000dee40	add	x10, x10, #0x60
00000000000dee44	fcmp	d0, d1
00000000000dee48	b.eq	0xdee04
00000000000dee4c	b	0xdedec
```

### `BezierSpline::Add(BezierSpline::BezierCurve const&)`

- **符号原名**：`__ZN12BezierSpline3AddERKNS_11BezierCurveE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
00000000000ded20	stp	x20, x19, [sp, #-0x20]!
00000000000ded24	stp	x29, x30, [sp, #0x10]
00000000000ded28	add	x29, sp, #0x10
00000000000ded2c	mov	x2, x1
00000000000ded30	mov	x19, x0
00000000000ded34	ldr	x8, [x0, #0x10]!
00000000000ded38	ldur	x20, [x0, #-0x8]
00000000000ded3c	cmp	x20, x8
00000000000ded40	b.eq	0xded60
00000000000ded44	mov	x1, x20
00000000000ded48	bl	__ZNSt3__19allocatorIN12BezierSpline11BezierCurveEE9constructB8ue170006IS2_JRKS2_EEEvPT_DpOT0_
00000000000ded4c	add	x8, x20, #0x60
00000000000ded50	str	x8, [x19, #0x8]
00000000000ded54	ldp	x29, x30, [sp, #0x10]
00000000000ded58	ldp	x20, x19, [sp], #0x20
00000000000ded5c	ret
00000000000ded60	mov	x0, x19
00000000000ded64	mov	x1, x2
00000000000ded68	ldp	x29, x30, [sp, #0x10]
00000000000ded6c	ldp	x20, x19, [sp], #0x20
00000000000ded70	b	__ZNSt3__16vectorIN12BezierSpline11BezierCurveENS_9allocatorIS2_EEE21__push_back_slow_pathIRKS2_EEvOT_
00000000000ded74	str	x20, [x19, #0x8]
00000000000ded78	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `BezierSpline::Add(BezierSpline const&)`

- **符号原名**：`__ZN12BezierSpline3AddERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
00000000000ded7c	ldr	x8, [x0, #0x8]
00000000000ded80	ldp	x2, x3, [x1]
00000000000ded84	sub	x9, x3, x2
00000000000ded88	asr	x9, x9, #5
00000000000ded8c	mov	x10, #-0x5555555555555556
00000000000ded90	movk	x10, #0xaaab
00000000000ded94	mul	x4, x9, x10
00000000000ded98	mov	x1, x8
00000000000ded9c	b	__ZNSt3__16vectorIN12BezierSpline11BezierCurveENS_9allocatorIS2_EEE18__insert_with_sizeB8ue170006INS_11__wrap_iterIPKS2_EESA_EENS7_IPS2_EESA_T_T0_l
```

