# 类反汇编规范：`BondDrawerStaggered`

- **所属子系统**：`01_rendering_geometry`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `BondDrawerStaggered::BondDrawerStaggered(CDBond const&)` | 9 | Medium |
| `BondDrawerStaggered::BondDrawerStaggered(CDBond const&)` | 9 | Medium |
| `BondDrawerStaggered::GenerateOutlineSelf() const` | 162 | Complex |
| `BondDrawerStaggered::GenerateBondPartsSelf(bool, bool) const` | 287 | Complex |
| `BondDrawerStaggered::CalculateBondAngleVector(CDAtom const&) const` | 130 | Complex |
| `BondDrawerStaggered::~BondDrawerStaggered()` | 1 | Trivial/Inline |
| `BondDrawerStaggered::~BondDrawerStaggered()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `BondDrawerStaggered::GenerateBondPartsSelf(bool, bool) const`

- **符号原名**：`__ZNK19BondDrawerStaggered21GenerateBondPartsSelfEbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：287 行

```asm
00000000004d0258	sub	sp, sp, #0x100
00000000004d025c	stp	d13, d12, [sp, #0x80]
00000000004d0260	stp	d11, d10, [sp, #0x90]
00000000004d0264	stp	d9, d8, [sp, #0xa0]
00000000004d0268	stp	x26, x25, [sp, #0xb0]
00000000004d026c	stp	x24, x23, [sp, #0xc0]
00000000004d0270	stp	x22, x21, [sp, #0xd0]
00000000004d0274	stp	x20, x19, [sp, #0xe0]
00000000004d0278	stp	x29, x30, [sp, #0xf0]
00000000004d027c	add	x29, sp, #0xf0
00000000004d0280	mov	x19, x0
00000000004d0284	mov	x20, x8
00000000004d0288	stp	xzr, xzr, [x8]
00000000004d028c	str	xzr, [x8, #0x10]
00000000004d0290	ldr	w8, [x0, #0x10]
00000000004d0294	add	w9, w8, #0x1
00000000004d0298	str	w9, [x0, #0x10]
00000000004d029c	cbnz	w8, 0x4d0424
00000000004d02a0	mov	x21, x2
00000000004d02a4	mov	x23, x1
00000000004d02a8	ldr	x0, [x19, #0x8]
00000000004d02ac	bl	__ZNK8CDObject17GetPropClipMarginEv
00000000004d02b0	fmov	d8, d0
00000000004d02b4	ldr	x8, [x19, #0x8]
00000000004d02b8	ldr	x0, [x8, #0xf0]
00000000004d02bc	bl	__ZNK6CDAtom21GetBondToAdjacentTailEv
00000000004d02c0	ldr	x8, [x19, #0x8]
00000000004d02c4	mov	w9, #0xf0
00000000004d02c8	mov	w10, #0xf8
00000000004d02cc	cmp	x0, x8
00000000004d02d0	csel	x11, x10, x9, eq
00000000004d02d4	csel	x9, x9, x10, eq
00000000004d02d8	ldr	x24, [x8, x9]
00000000004d02dc	ldr	x22, [x8, x11]
00000000004d02e0	ldr	x8, [x24]
00000000004d02e4	ldr	x9, [x8, #0x1f8]
00000000004d02e8	add	x8, sp, #0x60
00000000004d02ec	mov	x0, x24
00000000004d02f0	blr	x9
00000000004d02f4	ldr	x8, [x22]
00000000004d02f8	ldr	x9, [x8, #0x1f8]
00000000004d02fc	add	x8, sp, #0x40
00000000004d0300	mov	x0, x22
00000000004d0304	blr	x9
00000000004d0308	ldp	d10, d11, [sp, #0x40]
00000000004d030c	ldp	d13, d12, [sp, #0x60]
00000000004d0310	ldr	x8, [x19, #0x8]
00000000004d0314	ldr	x0, [x8, #0x70]
00000000004d0318	mov	w1, #0x805
00000000004d031c	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
00000000004d0320	bl	__ZNK9CDVariant8AsDoubleEv
00000000004d0324	fmov	d9, d0
00000000004d0328	ldr	x0, [x19, #0x8]
00000000004d032c	bl	__ZNK8CDObject11GetFragmentEv
00000000004d0330	cbz	x0, 0x4d0354
00000000004d0334	ldr	x0, [x19, #0x8]
00000000004d0338	bl	__ZNK8CDObject11GetFragmentEv
00000000004d033c	add	x25, x0, #0x480
00000000004d0340	ldrb	w8, [x0, #0x488]
00000000004d0344	cbnz	w8, 0x4d0350
00000000004d0348	mov	x0, x25
00000000004d034c	bl	__ZNK9LazyValueIdE11RecalculateEv
00000000004d0350	ldr	d9, [x25]
00000000004d0354	mov	x0, x24
00000000004d0358	bl	__ZNK6CDAtom9IsLabeledEv
00000000004d035c	cbz	w0, 0x4d0390
00000000004d0360	mov	x0, x22
00000000004d0364	bl	__ZNK6CDAtom9IsLabeledEv
00000000004d0368	cbz	w0, 0x4d0390
00000000004d036c	ldr	x8, [x24, #0xf8]
00000000004d0370	ldrsh	w8, [x8, #0x198]
00000000004d0374	cmp	w8, #0x0
00000000004d0378	cneg	w8, w8, mi
00000000004d037c	and	w8, w8, #0xffff
00000000004d0380	cmp	w8, #0x14
00000000004d0384	b.ls	0x4d04d8
00000000004d0388	mov	w8, #0x1
00000000004d038c	b	0x4d0394
00000000004d0390	mov	w8, #0x0
00000000004d0394	fsub	d1, d10, d13
00000000004d0398	fsub	d0, d11, d12
00000000004d039c	fmul	d2, d0, d0
00000000004d03a0	fmadd	d1, d1, d1, d2
00000000004d03a4	fsqrt	d1, d1
00000000004d03a8	adrp	x9, 186 ; 0x58a000
00000000004d03ac	ldr	d2, [x9, #0xea8]
00000000004d03b0	fmul	d2, d9, d2
00000000004d03b4	fcmp	d1, d2
00000000004d03b8	b.le	0x4d03d8
00000000004d03bc	fabs	d0, d0
00000000004d03c0	fmov	d10, #0.50000000
00000000004d03c4	fmul	d1, d9, d10
00000000004d03c8	fcmp	d0, d1
00000000004d03cc	cset	w9, le
00000000004d03d0	orr	w8, w9, w8
00000000004d03d4	tbz	w8, #0x0, 0x4d0450
00000000004d03d8	mov	x22, sp
00000000004d03dc	mov	x8, sp
00000000004d03e0	mov	x0, x19
00000000004d03e4	mov	x1, x23
00000000004d03e8	mov	x2, x21
00000000004d03ec	bl	__ZNK10BondDrawer17GenerateSolidBondEbb
00000000004d03f0	mov	x0, x20
00000000004d03f4	bl	__ZNSt3__16vectorI8BondPartNS_9allocatorIS1_EEE13__vdeallocateEv
00000000004d03f8	ldr	q0, [sp]
00000000004d03fc	str	q0, [x20]
00000000004d0400	ldr	x8, [sp, #0x10]
00000000004d0404	str	x8, [x20, #0x10]
00000000004d0408	stp	xzr, xzr, [sp]
00000000004d040c	str	xzr, [sp, #0x10]
00000000004d0410	str	x22, [sp, #0x28]
00000000004d0414	add	x0, sp, #0x28
00000000004d0418	bl	__ZNSt3__16vectorI8BondPartNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000004d041c	ldr	w8, [x19, #0x10]
00000000004d0420	sub	w8, w8, #0x1
00000000004d0424	str	w8, [x19, #0x10]
00000000004d0428	ldp	x29, x30, [sp, #0xf0]
00000000004d042c	ldp	x20, x19, [sp, #0xe0]
00000000004d0430	ldp	x22, x21, [sp, #0xd0]
00000000004d0434	ldp	x24, x23, [sp, #0xc0]
00000000004d0438	ldp	x26, x25, [sp, #0xb0]
00000000004d043c	ldp	d9, d8, [sp, #0xa0]
00000000004d0440	ldp	d11, d10, [sp, #0x90]
00000000004d0444	ldp	d13, d12, [sp, #0x80]
00000000004d0448	add	sp, sp, #0x100
00000000004d044c	ret
00000000004d0450	ldr	d11, [sp, #0x68]
00000000004d0454	ldr	d12, [sp, #0x48]
00000000004d0458	stp	xzr, xzr, [sp, #0x28]
00000000004d045c	str	xzr, [sp, #0x38]
00000000004d0460	add	x0, sp, #0x28
00000000004d0464	mov	w1, #0x6
00000000004d0468	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE6resizeEm
00000000004d046c	ldr	x8, [sp, #0x28]
00000000004d0470	ldr	q0, [sp, #0x60]
00000000004d0474	stur	q0, [x8, #0x18]
00000000004d0478	ldr	d0, [sp, #0x70]
00000000004d047c	str	d0, [x8, #0x28]
00000000004d0480	ldr	x8, [x24]
00000000004d0484	ldr	x9, [x8, #0x1d0]
00000000004d0488	mov	x8, sp
00000000004d048c	mov	x0, x24
00000000004d0490	blr	x9
00000000004d0494	ldr	d0, [sp, #0x8]
00000000004d0498	fsub	d0, d0, d8
00000000004d049c	ldr	x8, [sp, #0x28]
00000000004d04a0	str	d0, [x8, #0x18]
00000000004d04a4	mov	x0, x24
00000000004d04a8	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000004d04ac	cbz	x0, 0x4d04f8
00000000004d04b0	mov	x0, x24
00000000004d04b4	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000004d04b8	add	x0, x0, #0x10
00000000004d04bc	mov	x8, sp
00000000004d04c0	mov	w1, #0x0
00000000004d04c4	bl	0x574b28 ; symbol stub for: __ZNK11CDObjectSetI8CDObjectE7GetRectEb
00000000004d04c8	ldr	d0, [sp, #0x8]
00000000004d04cc	ldr	x2, [sp, #0x28]
00000000004d04d0	str	d0, [x2, #0x18]
00000000004d04d4	b	0x4d04fc
00000000004d04d8	ldr	x8, [x22, #0xf8]
00000000004d04dc	ldrsh	w8, [x8, #0x198]
00000000004d04e0	cmp	w8, #0x0
00000000004d04e4	cneg	w8, w8, mi
00000000004d04e8	and	w8, w8, #0xffff
00000000004d04ec	cmp	w8, #0x14
00000000004d04f0	cset	w8, hi
00000000004d04f4	b	0x4d0394
00000000004d04f8	ldr	x2, [sp, #0x28]
00000000004d04fc	adrp	x8, 192 ; 0x590000
00000000004d0500	ldr	d0, [x8, #0x8]
00000000004d0504	fmul	d13, d9, d0
00000000004d0508	ldr	d0, [x2, #0x18]!
00000000004d050c	fsub	d0, d0, d13
00000000004d0510	str	d0, [x2]
00000000004d0514	ldr	x1, [x19, #0x8]
00000000004d0518	mov	x8, sp
00000000004d051c	mov	x0, x24
00000000004d0520	bl	__ZNK6CDAtom33GetConnectionPointForPolylineBondERK6CDBondRKN2cs15PointTemplate3DIdEE
00000000004d0524	ldr	x8, [sp, #0x28]
00000000004d0528	ldr	q0, [sp]
00000000004d052c	str	q0, [x8]
00000000004d0530	ldr	d0, [sp, #0x10]
00000000004d0534	str	d0, [x8, #0x10]
00000000004d0538	cbz	w23, 0x4d0558
00000000004d053c	ldr	x0, [x19, #0x8]
00000000004d0540	bl	__ZNK8CDObject14GetPropLineWidEv
00000000004d0544	ldr	x8, [sp, #0x28]
00000000004d0548	ldr	d1, [x8]
00000000004d054c	fmov	d2, #2.00000000
00000000004d0550	fmadd	d0, d0, d2, d1
00000000004d0554	str	d0, [x8]
00000000004d0558	fadd	d0, d11, d12
00000000004d055c	fmul	d9, d0, d10
00000000004d0560	ldr	d0, [x8, #0x18]
00000000004d0564	ldr	d1, [x8, #0x28]
00000000004d0568	stp	d9, d1, [x8, #0x38]
00000000004d056c	str	d0, [x8, #0x30]
00000000004d0570	ldr	q0, [sp, #0x40]
00000000004d0574	str	q0, [x8, #0x60]
00000000004d0578	ldr	d0, [sp, #0x50]
00000000004d057c	str	d0, [x8, #0x70]
00000000004d0580	ldr	x8, [x22]
00000000004d0584	ldr	x9, [x8, #0x1d0]
00000000004d0588	mov	x8, sp
00000000004d058c	mov	x0, x22
00000000004d0590	blr	x9
00000000004d0594	ldr	d0, [sp, #0x18]
00000000004d0598	fadd	d0, d8, d0
00000000004d059c	ldr	x8, [sp, #0x28]
00000000004d05a0	str	d0, [x8, #0x60]
00000000004d05a4	mov	x0, x22
00000000004d05a8	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000004d05ac	cbz	x0, 0x4d05d8
00000000004d05b0	mov	x0, x22
00000000004d05b4	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000004d05b8	add	x0, x0, #0x10
00000000004d05bc	mov	x8, sp
00000000004d05c0	mov	w1, #0x0
00000000004d05c4	bl	0x574b28 ; symbol stub for: __ZNK11CDObjectSetI8CDObjectE7GetRectEb
00000000004d05c8	ldr	d0, [sp, #0x18]
00000000004d05cc	ldr	x2, [sp, #0x28]
00000000004d05d0	str	d0, [x2, #0x60]
00000000004d05d4	b	0x4d05e0
00000000004d05d8	ldr	x2, [sp, #0x28]
00000000004d05dc	ldr	d0, [x2, #0x60]
00000000004d05e0	fadd	d0, d13, d0
00000000004d05e4	str	d0, [x2, #0x60]!
00000000004d05e8	ldr	x1, [x19, #0x8]
00000000004d05ec	mov	x8, sp
00000000004d05f0	mov	x0, x22
00000000004d05f4	bl	__ZNK6CDAtom33GetConnectionPointForPolylineBondERK6CDBondRKN2cs15PointTemplate3DIdEE
00000000004d05f8	ldr	x8, [sp, #0x28]
00000000004d05fc	ldr	q0, [sp]
00000000004d0600	stur	q0, [x8, #0x78]
00000000004d0604	ldr	d0, [sp, #0x10]
00000000004d0608	str	d0, [x8, #0x88]
00000000004d060c	cbz	w21, 0x4d062c
00000000004d0610	ldr	x0, [x19, #0x8]
00000000004d0614	bl	__ZNK8CDObject14GetPropLineWidEv
00000000004d0618	ldr	x8, [sp, #0x28]
00000000004d061c	ldr	d1, [x8, #0x78]
00000000004d0620	fmov	d2, #-2.00000000
00000000004d0624	fmadd	d0, d0, d2, d1
00000000004d0628	str	d0, [x8, #0x78]
00000000004d062c	ldr	d0, [x8, #0x60]
00000000004d0630	ldr	d1, [x8, #0x70]
00000000004d0634	stp	d9, d1, [x8, #0x50]
00000000004d0638	str	d0, [x8, #0x48]
00000000004d063c	add	x1, sp, #0x28
; ... (truncated 37 instructions)
```

### `BondDrawerStaggered::GenerateOutlineSelf() const`

- **符号原名**：`__ZNK19BondDrawerStaggered19GenerateOutlineSelfEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：162 行

```asm
00000000004cfd70	sub	sp, sp, #0xf0
00000000004cfd74	stp	d9, d8, [sp, #0xb0]
00000000004cfd78	stp	x22, x21, [sp, #0xc0]
00000000004cfd7c	stp	x20, x19, [sp, #0xd0]
00000000004cfd80	stp	x29, x30, [sp, #0xe0]
00000000004cfd84	add	x29, sp, #0xe0
00000000004cfd88	mov	x20, x0
00000000004cfd8c	mov	x19, x8
00000000004cfd90	ldr	x8, [x0]
00000000004cfd94	ldr	x8, [x8, #0x30]
00000000004cfd98	blr	x8
00000000004cfd9c	cbz	w0, 0x4cfdc0
00000000004cfda0	mov	x8, x19
00000000004cfda4	mov	x0, x20
00000000004cfda8	ldp	x29, x30, [sp, #0xe0]
00000000004cfdac	ldp	x20, x19, [sp, #0xd0]
00000000004cfdb0	ldp	x22, x21, [sp, #0xc0]
00000000004cfdb4	ldp	d9, d8, [sp, #0xb0]
00000000004cfdb8	add	sp, sp, #0xf0
00000000004cfdbc	b	__ZNK10BondDrawer19GenerateOutlineSelfEv
00000000004cfdc0	ldr	x8, [x20, #0x8]
00000000004cfdc4	add	x21, x8, #0x350
00000000004cfdc8	ldrb	w8, [x8, #0x368]
00000000004cfdcc	cbnz	w8, 0x4cfdd8
00000000004cfdd0	mov	x0, x21
00000000004cfdd4	bl	__ZNK9LazyValueINSt3__16vectorI8BondPartNS0_9allocatorIS2_EEEEE11RecalculateEv
00000000004cfdd8	ldr	x8, [x21]
00000000004cfddc	stp	xzr, xzr, [x29, #-0x40]
00000000004cfde0	stur	xzr, [x29, #-0x48]
00000000004cfde4	ldp	x1, x2, [x8, #0x40]
00000000004cfde8	sub	x8, x2, x1
00000000004cfdec	asr	x8, x8, #3
00000000004cfdf0	mov	x9, #-0x5555555555555556
00000000004cfdf4	movk	x9, #0xaaab
00000000004cfdf8	mul	x3, x8, x9
00000000004cfdfc	sub	x0, x29, #0x48
00000000004cfe00	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE16__init_with_sizeB8ue170006IPS3_S8_EEvT_T0_m
00000000004cfe04	ldr	x0, [x20, #0x8]
00000000004cfe08	bl	__ZNK6CDBond21CalculateOutlineWidthEv
00000000004cfe0c	fmov	d1, #0.50000000
00000000004cfe10	fmul	d8, d0, d1
00000000004cfe14	sub	x8, x29, #0x60
00000000004cfe18	sub	x0, x29, #0x48
00000000004cfe1c	fmov	d0, d8
00000000004cfe20	bl	__ZN12_GLOBAL__N_116CalculateOutlineERKNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEEd
00000000004cfe24	ldp	x0, x1, [x29, #-0x48]
00000000004cfe28	bl	__ZNSt3__19__reverseB8ue170006INS_17_ClassicAlgPolicyENS_11__wrap_iterIPN2cs15PointTemplate3DIdEEEES7_EEvT0_T1_
00000000004cfe2c	add	x8, sp, #0x68
00000000004cfe30	sub	x0, x29, #0x48
00000000004cfe34	fmov	d0, d8
00000000004cfe38	bl	__ZN12_GLOBAL__N_116CalculateOutlineERKNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEEd
00000000004cfe3c	stp	xzr, xzr, [x19]
00000000004cfe40	str	xzr, [x19, #0x10]
00000000004cfe44	sub	x1, x29, #0x60
00000000004cfe48	mov	x0, x19
00000000004cfe4c	bl	__ZN12BezierSpline3AddERKS_
00000000004cfe50	ldr	x8, [x20, #0x8]
00000000004cfe54	ldr	x21, [x8, #0xf8]
00000000004cfe58	add	x8, sp, #0x38
00000000004cfe5c	sub	x0, x29, #0x60
00000000004cfe60	bl	__ZNK12BezierSpline6GetEndEv
00000000004cfe64	add	x8, sp, #0x20
00000000004cfe68	add	x0, sp, #0x68
00000000004cfe6c	bl	__ZNK12BezierSpline8GetStartEv
00000000004cfe70	add	x8, sp, #0x50
00000000004cfe74	add	x2, sp, #0x38
00000000004cfe78	add	x3, sp, #0x20
00000000004cfe7c	mov	x0, x20
00000000004cfe80	mov	x1, x21
00000000004cfe84	fmov	d0, d8
00000000004cfe88	bl	__ZNK10BondDrawer21GenerateOutlineEndCapERK6CDAtomRKN2cs15PointTemplate3DIdEES7_d
00000000004cfe8c	add	x1, sp, #0x50
00000000004cfe90	mov	x0, x19
00000000004cfe94	bl	__ZN12BezierSpline3AddERKS_
00000000004cfe98	add	x1, sp, #0x68
00000000004cfe9c	mov	x0, x19
00000000004cfea0	bl	__ZN12BezierSpline3AddERKS_
00000000004cfea4	ldr	x8, [x20, #0x8]
00000000004cfea8	ldr	x21, [x8, #0xf0]
00000000004cfeac	add	x8, sp, #0x20
00000000004cfeb0	add	x0, sp, #0x68
00000000004cfeb4	bl	__ZNK12BezierSpline6GetEndEv
00000000004cfeb8	add	x8, sp, #0x8
00000000004cfebc	sub	x0, x29, #0x60
00000000004cfec0	bl	__ZNK12BezierSpline8GetStartEv
00000000004cfec4	add	x8, sp, #0x38
00000000004cfec8	add	x2, sp, #0x20
00000000004cfecc	add	x3, sp, #0x8
00000000004cfed0	mov	x0, x20
00000000004cfed4	mov	x1, x21
00000000004cfed8	fmov	d0, d8
00000000004cfedc	bl	__ZNK10BondDrawer21GenerateOutlineEndCapERK6CDAtomRKN2cs15PointTemplate3DIdEES7_d
00000000004cfee0	add	x1, sp, #0x38
00000000004cfee4	mov	x0, x19
00000000004cfee8	bl	__ZN12BezierSpline3AddERKS_
00000000004cfeec	ldr	x0, [sp, #0x38]
00000000004cfef0	cbz	x0, 0x4cfefc
00000000004cfef4	str	x0, [sp, #0x40]
00000000004cfef8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004cfefc	ldr	x0, [sp, #0x50]
00000000004cff00	cbz	x0, 0x4cff0c
00000000004cff04	str	x0, [sp, #0x58]
00000000004cff08	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004cff0c	ldr	x0, [sp, #0x68]
00000000004cff10	cbz	x0, 0x4cff1c
00000000004cff14	str	x0, [sp, #0x70]
00000000004cff18	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004cff1c	ldur	x0, [x29, #-0x60]
00000000004cff20	cbz	x0, 0x4cff2c
00000000004cff24	stur	x0, [x29, #-0x58]
00000000004cff28	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004cff2c	ldur	x0, [x29, #-0x48]
00000000004cff30	cbz	x0, 0x4cff3c
00000000004cff34	stur	x0, [x29, #-0x40]
00000000004cff38	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004cff3c	ldp	x29, x30, [sp, #0xe0]
00000000004cff40	ldp	x20, x19, [sp, #0xd0]
00000000004cff44	ldp	x22, x21, [sp, #0xc0]
00000000004cff48	ldp	d9, d8, [sp, #0xb0]
00000000004cff4c	add	sp, sp, #0xf0
00000000004cff50	ret
00000000004cff54	mov	x20, x0
00000000004cff58	ldr	x0, [sp, #0x38]
00000000004cff5c	cbz	x0, 0x4cff98
00000000004cff60	str	x0, [sp, #0x40]
00000000004cff64	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004cff68	b	0x4cff98
00000000004cff6c	b	0x4cff94
00000000004cff70	b	0x4cffac
00000000004cff74	b	0x4cffac
00000000004cff78	b	0x4cff7c
00000000004cff7c	mov	x20, x0
00000000004cff80	b	0x4cffd0
00000000004cff84	b	0x4cff88
00000000004cff88	mov	x20, x0
00000000004cff8c	b	0x4cffe0
00000000004cff90	b	0x4cff94
00000000004cff94	mov	x20, x0
00000000004cff98	ldr	x0, [sp, #0x50]
00000000004cff9c	cbz	x0, 0x4cffb0
00000000004cffa0	str	x0, [sp, #0x58]
00000000004cffa4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004cffa8	b	0x4cffb0
00000000004cffac	mov	x20, x0
00000000004cffb0	ldr	x0, [x19]
00000000004cffb4	cbz	x0, 0x4cffc0
00000000004cffb8	str	x0, [x19, #0x8]
00000000004cffbc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004cffc0	ldr	x0, [sp, #0x68]
00000000004cffc4	cbz	x0, 0x4cffd0
00000000004cffc8	str	x0, [sp, #0x70]
00000000004cffcc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004cffd0	ldur	x0, [x29, #-0x60]
00000000004cffd4	cbz	x0, 0x4cffe0
00000000004cffd8	stur	x0, [x29, #-0x58]
00000000004cffdc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004cffe0	ldur	x0, [x29, #-0x48]
00000000004cffe4	cbz	x0, 0x4cfff0
00000000004cffe8	stur	x0, [x29, #-0x40]
00000000004cffec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004cfff0	mov	x0, x20
00000000004cfff4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `BondDrawerStaggered::CalculateBondAngleVector(CDAtom const&) const`

- **符号原名**：`__ZNK19BondDrawerStaggered24CalculateBondAngleVectorERK6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：130 行

```asm
00000000004d06d4	sub	sp, sp, #0xb0
00000000004d06d8	stp	d13, d12, [sp, #0x50]
00000000004d06dc	stp	d11, d10, [sp, #0x60]
00000000004d06e0	stp	d9, d8, [sp, #0x70]
00000000004d06e4	stp	x22, x21, [sp, #0x80]
00000000004d06e8	stp	x20, x19, [sp, #0x90]
00000000004d06ec	stp	x29, x30, [sp, #0xa0]
00000000004d06f0	add	x29, sp, #0xa0
00000000004d06f4	mov	x20, x1
00000000004d06f8	mov	x21, x0
00000000004d06fc	mov	x19, x8
00000000004d0700	ldr	x22, [x0, #0x8]
00000000004d0704	ldrb	w8, [x22, #0x108]
00000000004d0708	cmp	w8, #0x1
00000000004d070c	b.ne	0x4d0790
00000000004d0710	ldrb	w8, [x22, #0x368]
00000000004d0714	cbnz	w8, 0x4d0720
00000000004d0718	add	x0, x22, #0x350
00000000004d071c	bl	__ZNK9LazyValueINSt3__16vectorI8BondPartNS0_9allocatorIS2_EEEEE11RecalculateEv
00000000004d0720	ldr	x8, [x22, #0x358]
00000000004d0724	ldr	x9, [x22, #0x350]
00000000004d0728	sub	x8, x8, x9
00000000004d072c	cmp	x8, #0x58
00000000004d0730	b.ne	0x4d0790
00000000004d0734	ldr	x8, [x21, #0x8]
00000000004d0738	add	x22, x8, #0x350
00000000004d073c	ldrb	w8, [x8, #0x368]
00000000004d0740	cbnz	w8, 0x4d074c
00000000004d0744	mov	x0, x22
00000000004d0748	bl	__ZNK9LazyValueINSt3__16vectorI8BondPartNS0_9allocatorIS2_EEEEE11RecalculateEv
00000000004d074c	ldr	x8, [x22]
00000000004d0750	ldp	x8, x9, [x8, #0x40]
00000000004d0754	sub	x8, x9, x8
00000000004d0758	asr	x8, x8, #3
00000000004d075c	mov	x9, #-0x5555555555555556
00000000004d0760	movk	x9, #0xaaab
00000000004d0764	mul	x8, x8, x9
00000000004d0768	cmp	x8, #0x5
00000000004d076c	b.lo	0x4d0790
00000000004d0770	ldr	x8, [x21, #0x8]
00000000004d0774	add	x22, x8, #0x350
00000000004d0778	ldrb	w8, [x8, #0x368]
00000000004d077c	cbz	w8, 0x4d07bc
00000000004d0780	ldr	x8, [x22]
00000000004d0784	ldp	d8, d10, [x8]
00000000004d0788	ldr	d9, [x8, #0x10]
00000000004d078c	b	0x4d07e8
00000000004d0790	mov	x8, x19
00000000004d0794	mov	x0, x21
00000000004d0798	mov	x1, x20
00000000004d079c	ldp	x29, x30, [sp, #0xa0]
00000000004d07a0	ldp	x20, x19, [sp, #0x90]
00000000004d07a4	ldp	x22, x21, [sp, #0x80]
00000000004d07a8	ldp	d9, d8, [sp, #0x70]
00000000004d07ac	ldp	d11, d10, [sp, #0x60]
00000000004d07b0	ldp	d13, d12, [sp, #0x50]
00000000004d07b4	add	sp, sp, #0xb0
00000000004d07b8	b	__ZNK10BondDrawer24CalculateBondAngleVectorERK6CDAtom
00000000004d07bc	mov	x0, x22
00000000004d07c0	bl	__ZNK9LazyValueINSt3__16vectorI8BondPartNS0_9allocatorIS2_EEEEE11RecalculateEv
00000000004d07c4	ldr	x8, [x21, #0x8]
00000000004d07c8	ldr	x9, [x22]
00000000004d07cc	add	x22, x8, #0x350
00000000004d07d0	ldrb	w8, [x8, #0x368]
00000000004d07d4	ldp	d8, d10, [x9]
00000000004d07d8	ldr	d9, [x9, #0x10]
00000000004d07dc	cbnz	w8, 0x4d07e8
00000000004d07e0	mov	x0, x22
00000000004d07e4	bl	__ZNK9LazyValueINSt3__16vectorI8BondPartNS0_9allocatorIS2_EEEEE11RecalculateEv
00000000004d07e8	ldr	x8, [x22]
00000000004d07ec	ldur	q0, [x8, #0x18]
00000000004d07f0	str	q0, [sp]
00000000004d07f4	ldr	d11, [x8, #0x28]
00000000004d07f8	ldr	x8, [x20]
00000000004d07fc	ldr	x9, [x8, #0x1f8]
00000000004d0800	add	x8, sp, #0x30
00000000004d0804	mov	x0, x20
00000000004d0808	blr	x9
00000000004d080c	ldp	d0, d1, [sp, #0x30]
00000000004d0810	fsub	d0, d8, d0
00000000004d0814	fsub	d1, d10, d1
00000000004d0818	fmul	d1, d1, d1
00000000004d081c	fmadd	d12, d0, d0, d1
00000000004d0820	ldr	x8, [x20]
00000000004d0824	ldr	x9, [x8, #0x1f8]
00000000004d0828	add	x8, sp, #0x18
00000000004d082c	mov	x0, x20
00000000004d0830	blr	x9
00000000004d0834	ldp	d0, d1, [sp, #0x18]
00000000004d0838	ldr	q2, [sp]
00000000004d083c	fsub	d0, d2, d0
00000000004d0840	mov	d2, v2[1]
00000000004d0844	fsub	d1, d2, d1
00000000004d0848	fmul	d1, d1, d1
00000000004d084c	fmadd	d0, d0, d0, d1
00000000004d0850	fcmp	d12, d0
00000000004d0854	b.pl	0x4d088c
00000000004d0858	ldr	x8, [x20]
00000000004d085c	ldr	x9, [x8, #0x1f8]
00000000004d0860	add	x8, sp, #0x30
00000000004d0864	mov	x0, x20
00000000004d0868	blr	x9
00000000004d086c	ldp	d0, d1, [sp, #0x30]
00000000004d0870	fsub	d0, d8, d0
00000000004d0874	fsub	d1, d10, d1
00000000004d0878	ldr	d2, [sp, #0x40]
00000000004d087c	fsub	d2, d9, d2
00000000004d0880	stp	d0, d1, [x19]
00000000004d0884	str	d2, [x19, #0x10]
00000000004d0888	b	0x4d08bc
00000000004d088c	ldr	x8, [x20]
00000000004d0890	ldr	x9, [x8, #0x1f8]
00000000004d0894	add	x8, sp, #0x30
00000000004d0898	mov	x0, x20
00000000004d089c	blr	x9
00000000004d08a0	ldr	d0, [sp, #0x40]
00000000004d08a4	fsub	d0, d11, d0
00000000004d08a8	ldr	q1, [sp, #0x30]
00000000004d08ac	ldr	q2, [sp]
00000000004d08b0	fsub.2d	v1, v2, v1
00000000004d08b4	str	q1, [x19]
00000000004d08b8	str	d0, [x19, #0x10]
00000000004d08bc	ldp	x29, x30, [sp, #0xa0]
00000000004d08c0	ldp	x20, x19, [sp, #0x90]
00000000004d08c4	ldp	x22, x21, [sp, #0x80]
00000000004d08c8	ldp	d9, d8, [sp, #0x70]
00000000004d08cc	ldp	d11, d10, [sp, #0x60]
00000000004d08d0	ldp	d13, d12, [sp, #0x50]
00000000004d08d4	add	sp, sp, #0xb0
00000000004d08d8	ret
```

### `BondDrawerStaggered::BondDrawerStaggered(CDBond const&)`

- **符号原名**：`__ZN19BondDrawerStaggeredC2ERK6CDBond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
00000000004cfd28	stp	x29, x30, [sp, #-0x10]!
00000000004cfd2c	mov	x29, sp
00000000004cfd30	bl	__ZN19BondDrawerNonLinearC2ERK6CDBond
00000000004cfd34	adrp	x8, 478 ; 0x6ad000
00000000004cfd38	add	x8, x8, #0xc90
00000000004cfd3c	str	x8, [x0]
00000000004cfd40	str	wzr, [x0, #0x10]
00000000004cfd44	ldp	x29, x30, [sp], #0x10
00000000004cfd48	ret
```

### `BondDrawerStaggered::BondDrawerStaggered(CDBond const&)`

- **符号原名**：`__ZN19BondDrawerStaggeredC1ERK6CDBond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
00000000004cfd4c	stp	x29, x30, [sp, #-0x10]!
00000000004cfd50	mov	x29, sp
00000000004cfd54	bl	__ZN19BondDrawerNonLinearC2ERK6CDBond
00000000004cfd58	adrp	x8, 478 ; 0x6ad000
00000000004cfd5c	add	x8, x8, #0xc90
00000000004cfd60	str	x8, [x0]
00000000004cfd64	str	wzr, [x0, #0x10]
00000000004cfd68	ldp	x29, x30, [sp], #0x10
00000000004cfd6c	ret
```

