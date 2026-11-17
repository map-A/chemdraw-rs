# 类反汇编规范：`BondDrawerDative`

- **所属子系统**：`01_rendering_geometry`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `BondDrawerDative::BondDrawerDative(CDBond const&)` | 8 | Medium |
| `BondDrawerDative::BondDrawerDative(CDBond const&)` | 8 | Medium |
| `BondDrawerDative::GenerateBondPartsSelf(bool, bool) const` | 234 | Complex |
| `BondDrawerDative::~BondDrawerDative()` | 1 | Trivial/Inline |
| `BondDrawerDative::~BondDrawerDative()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `BondDrawerDative::GenerateBondPartsSelf(bool, bool) const`

- **符号原名**：`__ZNK16BondDrawerDative21GenerateBondPartsSelfEbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：234 行

```asm
000000000043e17c	stp	d9, d8, [sp, #-0x50]!
000000000043e180	stp	x24, x23, [sp, #0x10]
000000000043e184	stp	x22, x21, [sp, #0x20]
000000000043e188	stp	x20, x19, [sp, #0x30]
000000000043e18c	stp	x29, x30, [sp, #0x40]
000000000043e190	add	x29, sp, #0x40
000000000043e194	sub	sp, sp, #0x2f0
000000000043e198	mov	x21, x1
000000000043e19c	mov	x20, x0
000000000043e1a0	mov	x19, x8
000000000043e1a4	stp	xzr, xzr, [x8]
000000000043e1a8	str	xzr, [x8, #0x10]
000000000043e1ac	ldr	x8, [x0, #0x8]
000000000043e1b0	ldr	x8, [x8, #0x70]
000000000043e1b4	ldr	x1, [x8, #0x8]
000000000043e1b8	sub	x0, x29, #0x50
000000000043e1bc	bl	__ZN12UndoDisablerC1EP12DocumentBase
000000000043e1c0	ldr	x8, [x20, #0x8]
000000000043e1c4	ldr	x1, [x8, #0x70]
000000000043e1c8	add	x0, sp, #0xa0
000000000043e1cc	bl	__ZN7CDArrowC1EPK4Page
000000000043e1d0	add	x0, sp, #0xa0
000000000043e1d4	mov	w1, #0x2
000000000043e1d8	bl	__ZN7CDArrow12ApplySubtypeE9ArrowType
000000000043e1dc	ldr	x8, [x20, #0x8]
000000000043e1e0	add	x22, x8, #0x1f0
000000000043e1e4	ldrb	w9, [x8, #0x208]
000000000043e1e8	cbnz	w9, 0x43e1f8
000000000043e1ec	mov	x0, x22
000000000043e1f0	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
000000000043e1f4	ldr	x8, [x20, #0x8]
000000000043e1f8	add	x23, x8, #0x250
000000000043e1fc	ldrb	w8, [x8, #0x268]
000000000043e200	cbnz	w8, 0x43e20c
000000000043e204	mov	x0, x23
000000000043e208	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
000000000043e20c	add	x0, sp, #0xa0
000000000043e210	mov	x1, x22
000000000043e214	mov	x2, x23
000000000043e218	bl	__ZN7CDArrow14SetStartAndEndERKN2cs15PointTemplate3DIdEES4_
000000000043e21c	add	x22, sp, #0xa0
000000000043e220	ldr	x8, [x20, #0x8]
000000000043e224	ldrb	w8, [x8, #0x108]
000000000043e228	cmp	w8, #0xc
000000000043e22c	b.ne	0x43e268
000000000043e230	add	x8, sp, #0xa0
000000000043e234	add	x8, x8, #0x1b8
000000000043e238	ldr	q0, [x8]
000000000043e23c	str	q0, [sp, #0x20]
000000000043e240	ldr	d0, [sp, #0x268]
000000000043e244	ldr	d1, [sp, #0x250]
000000000043e248	str	d0, [sp, #0x30]
000000000043e24c	ldr	q0, [x22, #0x1a0]
000000000043e250	str	q0, [sp, #0x80]
000000000043e254	str	d1, [sp, #0x90]
000000000043e258	add	x0, sp, #0xa0
000000000043e25c	add	x1, sp, #0x20
000000000043e260	add	x2, sp, #0x80
000000000043e264	bl	__ZN7CDArrow14SetStartAndEndERKN2cs15PointTemplate3DIdEES4_
000000000043e268	add	x0, sp, #0xa0
000000000043e26c	bl	__ZNK7CDArrow8ValidateEv
000000000043e270	ldr	x8, [sp, #0x290]
000000000043e274	cbz	x8, 0x43e378
000000000043e278	stp	xzr, xzr, [sp, #0x60]
000000000043e27c	str	xzr, [sp, #0x70]
000000000043e280	movi.2d	v0, #0000000000000000
000000000043e284	stp	q0, q0, [sp, #0x20]
000000000043e288	str	q0, [sp, #0x40]
000000000043e28c	stur	q0, [sp, #0x49]
000000000043e290	add	x8, sp, #0x80
000000000043e294	add	x0, sp, #0xa0
000000000043e298	bl	__ZNK7CDArrow11GetHeadBaseEv
000000000043e29c	ldr	q0, [sp, #0x80]
000000000043e2a0	str	q0, [sp, #0x20]
000000000043e2a4	ldr	d0, [sp, #0x90]
000000000043e2a8	str	d0, [sp, #0x30]
000000000043e2ac	ldr	d0, [sp, #0x250]
000000000043e2b0	ldr	q1, [x22, #0x1a0]
000000000043e2b4	stur	q1, [sp, #0x38]
000000000043e2b8	str	d0, [sp, #0x48]
000000000043e2bc	ldr	x0, [x20, #0x8]
000000000043e2c0	bl	__ZNK8CDObject14GetPropLineWidEv
000000000043e2c4	add	x8, sp, #0x20
000000000043e2c8	add	x2, x8, #0x40
000000000043e2cc	fmov	d1, #8.00000000
000000000043e2d0	fmul	d0, d0, d1
000000000043e2d4	str	d0, [sp, #0x50]
000000000043e2d8	ldr	x8, [sp, #0x290]
000000000043e2dc	add	x9, x8, #0x20
000000000043e2e0	cmp	x8, #0x0
000000000043e2e4	csel	x8, xzr, x9, eq
000000000043e2e8	ldp	x0, x1, [x8]
000000000043e2ec	bl	__ZNSt3__121__unwrap_and_dispatchB8ue170006INS_10__overloadINS_11__copy_loopINS_17_ClassicAlgPolicyEEENS_14__copy_trivialEEENS_11__wrap_iterIPKN2cs15PointTemplate3DIdEEEESD_NS_20back_insert_iteratorINS_6vectorISA_NS_9allocatorISA_EEEEEELi0EEENS_4pairIT0_T2_EESL_T1_SM_
000000000043e2f0	ldp	x22, x8, [x19, #0x8]
000000000043e2f4	cmp	x22, x8
000000000043e2f8	b.eq	0x43e35c
000000000043e2fc	add	x8, sp, #0x20
000000000043e300	ldr	q0, [sp, #0x20]
000000000043e304	str	q0, [x22]
000000000043e308	ldr	q0, [sp, #0x30]
000000000043e30c	str	q0, [x22, #0x10]
000000000043e310	ldr	q0, [sp, #0x40]
000000000043e314	str	q0, [x22, #0x20]
000000000043e318	ldr	x9, [x8, #0x30]!
000000000043e31c	ldrb	w8, [x8, #0x8]
000000000043e320	strb	w8, [x22, #0x38]
000000000043e324	str	x9, [x22, #0x30]
000000000043e328	stp	xzr, xzr, [x22, #0x48]
000000000043e32c	mov	x0, x22
000000000043e330	str	xzr, [x0, #0x40]!
000000000043e334	ldp	x1, x2, [sp, #0x60]
000000000043e338	sub	x8, x2, x1
000000000043e33c	asr	x8, x8, #3
000000000043e340	mov	x9, #-0x5555555555555556
000000000043e344	movk	x9, #0xaaab
000000000043e348	mul	x3, x8, x9
000000000043e34c	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE16__init_with_sizeB8ue170006IPS3_S8_EEvT_T0_m
000000000043e350	add	x8, x22, #0x58
000000000043e354	str	x8, [x19, #0x8]
000000000043e358	b	0x43e368
000000000043e35c	add	x1, sp, #0x20
000000000043e360	mov	x0, x19
000000000043e364	bl	__ZNSt3__16vectorI8BondPartNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
000000000043e368	ldr	x0, [sp, #0x60]
000000000043e36c	cbz	x0, 0x43e378
000000000043e370	str	x0, [sp, #0x68]
000000000043e374	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000043e378	add	x8, sp, #0xa0
000000000043e37c	add	x8, x8, #0x1b8
000000000043e380	ldr	q0, [x8]
000000000043e384	str	q0, [sp, #0x80]
000000000043e388	ldr	d0, [sp, #0x268]
000000000043e38c	str	d0, [sp, #0x90]
000000000043e390	add	x8, sp, #0x8
000000000043e394	add	x0, sp, #0xa0
000000000043e398	bl	__ZNK7CDArrow11GetHeadBaseEv
000000000043e39c	ldr	x0, [x20, #0x8]
000000000043e3a0	bl	__ZNK8CDObject14GetPropLineWidEv
000000000043e3a4	fmov	d8, d0
000000000043e3a8	cbz	w21, 0x43e3d0
000000000043e3ac	fadd	d0, d8, d8
000000000043e3b0	add	x8, sp, #0x20
000000000043e3b4	add	x0, sp, #0x8
000000000043e3b8	add	x1, sp, #0x80
000000000043e3bc	bl	__ZN10BondDrawer24CalculateExtendedLineEndERKN2cs15PointTemplate3DIdEES4_d
000000000043e3c0	ldr	q0, [sp, #0x20]
000000000043e3c4	str	q0, [sp, #0x80]
000000000043e3c8	ldr	d0, [sp, #0x30]
000000000043e3cc	str	d0, [sp, #0x90]
000000000043e3d0	ldr	x0, [x20, #0x8]
000000000043e3d4	bl	__ZNK8CDObject14GetPropLineWidEv
000000000043e3d8	add	x8, sp, #0x20
000000000043e3dc	add	x1, sp, #0x80
000000000043e3e0	add	x2, sp, #0x8
000000000043e3e4	mov	x0, x20
000000000043e3e8	fmov	d1, d8
000000000043e3ec	bl	__ZNK10BondDrawer25GenerateQuadrilateralPartERKN2cs15PointTemplate3DIdEES4_dd
000000000043e3f0	ldp	x21, x8, [x19, #0x8]
000000000043e3f4	cmp	x21, x8
000000000043e3f8	b.eq	0x43e458
000000000043e3fc	ldr	q0, [sp, #0x20]
000000000043e400	str	q0, [x21]
000000000043e404	ldr	q0, [sp, #0x30]
000000000043e408	str	q0, [x21, #0x10]
000000000043e40c	ldr	q0, [sp, #0x40]
000000000043e410	str	q0, [x21, #0x20]
000000000043e414	ldr	x8, [sp, #0x50]
000000000043e418	ldrb	w9, [sp, #0x58]
000000000043e41c	strb	w9, [x21, #0x38]
000000000043e420	str	x8, [x21, #0x30]
000000000043e424	stp	xzr, xzr, [x21, #0x48]
000000000043e428	mov	x0, x21
000000000043e42c	str	xzr, [x0, #0x40]!
000000000043e430	ldp	x1, x2, [sp, #0x60]
000000000043e434	sub	x8, x2, x1
000000000043e438	asr	x8, x8, #3
000000000043e43c	mov	x9, #-0x5555555555555556
000000000043e440	movk	x9, #0xaaab
000000000043e444	mul	x3, x8, x9
000000000043e448	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE16__init_with_sizeB8ue170006IPS3_S8_EEvT_T0_m
000000000043e44c	add	x8, x21, #0x58
000000000043e450	str	x8, [x19, #0x8]
000000000043e454	b	0x43e464
000000000043e458	add	x1, sp, #0x20
000000000043e45c	mov	x0, x19
000000000043e460	bl	__ZNSt3__16vectorI8BondPartNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
000000000043e464	ldr	x0, [sp, #0x60]
000000000043e468	cbz	x0, 0x43e474
000000000043e46c	str	x0, [sp, #0x68]
000000000043e470	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000043e474	add	x0, sp, #0xa0
000000000043e478	bl	__ZN7CDArrowD1Ev
000000000043e47c	sub	x0, x29, #0x50
000000000043e480	bl	__ZN12UndoDisablerD1Ev
000000000043e484	add	sp, sp, #0x2f0
000000000043e488	ldp	x29, x30, [sp, #0x40]
000000000043e48c	ldp	x20, x19, [sp, #0x30]
000000000043e490	ldp	x22, x21, [sp, #0x20]
000000000043e494	ldp	x24, x23, [sp, #0x10]
000000000043e498	ldp	d9, d8, [sp], #0x50
000000000043e49c	ret
000000000043e4a0	b	0x43e4e0
000000000043e4a4	mov	x20, x0
000000000043e4a8	str	x22, [x19, #0x8]
000000000043e4ac	b	0x43e4e4
000000000043e4b0	b	0x43e4fc
000000000043e4b4	b	0x43e4fc
000000000043e4b8	mov	x20, x0
000000000043e4bc	str	x21, [x19, #0x8]
000000000043e4c0	b	0x43e4e4
000000000043e4c4	b	0x43e4e0
000000000043e4c8	b	0x43e4fc
000000000043e4cc	b	0x43e4fc
000000000043e4d0	mov	x20, x0
000000000043e4d4	b	0x43e508
000000000043e4d8	mov	x20, x0
000000000043e4dc	b	0x43e510
000000000043e4e0	mov	x20, x0
000000000043e4e4	ldr	x0, [sp, #0x60]
000000000043e4e8	cbz	x0, 0x43e500
000000000043e4ec	str	x0, [sp, #0x68]
000000000043e4f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000043e4f4	b	0x43e500
000000000043e4f8	b	0x43e4fc
000000000043e4fc	mov	x20, x0
000000000043e500	add	x0, sp, #0xa0
000000000043e504	bl	__ZN7CDArrowD1Ev
000000000043e508	sub	x0, x29, #0x50
000000000043e50c	bl	__ZN12UndoDisablerD1Ev
000000000043e510	str	x19, [sp, #0xa0]
000000000043e514	add	x0, sp, #0xa0
000000000043e518	bl	__ZNSt3__16vectorI8BondPartNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000043e51c	mov	x0, x20
000000000043e520	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `BondDrawerDative::BondDrawerDative(CDBond const&)`

- **符号原名**：`__ZN16BondDrawerDativeC2ERK6CDBond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
000000000043e13c	stp	x29, x30, [sp, #-0x10]!
000000000043e140	mov	x29, sp
000000000043e144	bl	__ZN10BondDrawerC2ERK6CDBond
000000000043e148	adrp	x8, 617 ; 0x6a7000
000000000043e14c	add	x8, x8, #0xcd8
000000000043e150	str	x8, [x0]
000000000043e154	ldp	x29, x30, [sp], #0x10
000000000043e158	ret
```

### `BondDrawerDative::BondDrawerDative(CDBond const&)`

- **符号原名**：`__ZN16BondDrawerDativeC1ERK6CDBond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
000000000043e15c	stp	x29, x30, [sp, #-0x10]!
000000000043e160	mov	x29, sp
000000000043e164	bl	__ZN10BondDrawerC2ERK6CDBond
000000000043e168	adrp	x8, 617 ; 0x6a7000
000000000043e16c	add	x8, x8, #0xcd8
000000000043e170	str	x8, [x0]
000000000043e174	ldp	x29, x30, [sp], #0x10
000000000043e178	ret
```

