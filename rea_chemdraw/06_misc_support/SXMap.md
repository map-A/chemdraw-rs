# 类反汇编规范：`SXMap`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：13

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SXMap::SXMap()` | 9 | Medium |
| `SXMap::SXMap()` | 9 | Medium |
| `SXMap::IsDefined() const` | 9 | Medium |
| `SXMap::LogicalToPhysical(double) const` | 6 | Medium |
| `SXMap::PhysicaltoLogical(double) const` | 11 | Medium |
| `SXMap::SetPhysical(double, double)` | 9 | Medium |
| `SXMap::SetLogical(double, double)` | 9 | Medium |
| `SXMap::GetTickData(double&, double&, int&, double&, int) const` | 87 | Complex |
| `SXMap::NearestSmaller125(double, double*) const` | 44 | Complex |
| `SXMap::Get125Number(double) const` | 14 | Medium |
| `SXMap::GetTickData(double&, double&, double&) const` | 25 | Medium |
| `SXMap::~SXMap()` | 1 | Trivial/Inline |
| `SXMap::~SXMap()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SXMap::GetTickData(double&, double&, int&, double&, int) const`

- **符号原名**：`__ZNK5SXMap11GetTickDataERdS0_RiS0_i`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：87 行

```asm
00000000004680b0	stp	d9, d8, [sp, #-0x50]!
00000000004680b4	stp	x24, x23, [sp, #0x10]
00000000004680b8	stp	x22, x21, [sp, #0x20]
00000000004680bc	stp	x20, x19, [sp, #0x30]
00000000004680c0	stp	x29, x30, [sp, #0x40]
00000000004680c4	add	x29, sp, #0x40
00000000004680c8	mov	x21, x4
00000000004680cc	mov	x22, x3
00000000004680d0	mov	x20, x2
00000000004680d4	mov	x19, x1
00000000004680d8	mov	x23, x0
00000000004680dc	tbz	w5, #0x1f, 0x4680f8
00000000004680e0	ldp	d0, d1, [x23, #0x8]
00000000004680e4	fabd	d0, d0, d1
00000000004680e8	adrp	x8, 294 ; 0x58e000
00000000004680ec	ldr	d1, [x8, #0xce0]
00000000004680f0	fdiv	d0, d0, d1
00000000004680f4	fcvtms	w5, d0
00000000004680f8	cmp	w5, #0x1
00000000004680fc	csinc	w8, w5, wzr, gt
0000000000468100	ldp	d0, d1, [x23, #0x18]
0000000000468104	fabd	d0, d0, d1
0000000000468108	cmp	w8, #0x1
000000000046810c	b.hi	0x468130
0000000000468110	fmov	d1, #0.50000000
0000000000468114	fmul	d0, d0, d1
0000000000468118	str	d0, [x21]
000000000046811c	mov	x1, x21
0000000000468120	bl	__ZNK5SXMap17NearestSmaller125EdPd
0000000000468124	ldr	d0, [x21]
0000000000468128	fadd	d0, d0, d0
000000000046812c	b	0x468138
0000000000468130	scvtf	d1, w8
0000000000468134	fdiv	d0, d0, d1
0000000000468138	str	d0, [x21]
000000000046813c	mov	x1, x21
0000000000468140	bl	__ZNK5SXMap17NearestSmaller125EdPd
0000000000468144	ldp	d1, d0, [x23, #0x18]
0000000000468148	fcmp	d0, d1
000000000046814c	fcsel	d9, d0, d1, mi
0000000000468150	ldr	d0, [x21]
0000000000468154	fdiv	d1, d9, d0
0000000000468158	frintp	d1, d1
000000000046815c	fmul	d0, d0, d1
0000000000468160	str	d0, [x19]
0000000000468164	ldr	d8, [x21]
0000000000468168	fmov	d0, d8
000000000046816c	bl	0x575e48 ; symbol stub for: _log10
0000000000468170	frintm	d1, d0
0000000000468174	fcvtms	w8, d0
0000000000468178	neg	w9, w8
000000000046817c	cmp	w9, #0xa
0000000000468180	mov	w9, #0xa
0000000000468184	csneg	w9, w9, w8, hs
0000000000468188	and	w8, w9, w8, asr #31
000000000046818c	str	w8, [x22]
0000000000468190	fmov	d0, d1
0000000000468194	bl	0x575a7c ; symbol stub for: ___exp10
0000000000468198	fdiv	d1, d8, d0
000000000046819c	fmov	d0, #0.50000000
00000000004681a0	fadd	d1, d1, d0
00000000004681a4	fcvtzs	x8, d1
00000000004681a8	cmp	x8, #0x2
00000000004681ac	b.eq	0x4681c8
00000000004681b0	cmp	x8, #0x5
00000000004681b4	b.ne	0x4681d4
00000000004681b8	ldr	d0, [x21]
00000000004681bc	fmov	d1, #5.00000000
00000000004681c0	fdiv	d0, d0, d1
00000000004681c4	b	0x4681e0
00000000004681c8	ldr	d1, [x21]
00000000004681cc	fmul	d0, d1, d0
00000000004681d0	b	0x4681e0
00000000004681d4	ldr	d0, [x21]
00000000004681d8	fmov	d1, #0.50000000
00000000004681dc	fmul	d0, d0, d1
00000000004681e0	str	d0, [x20]
00000000004681e4	fdiv	d1, d9, d0
00000000004681e8	frintp	d1, d1
00000000004681ec	fmul	d0, d0, d1
00000000004681f0	str	d0, [x19]
00000000004681f4	ldp	x29, x30, [sp, #0x40]
00000000004681f8	ldp	x20, x19, [sp, #0x30]
00000000004681fc	ldp	x22, x21, [sp, #0x20]
0000000000468200	ldp	x24, x23, [sp, #0x10]
0000000000468204	ldp	d9, d8, [sp], #0x50
0000000000468208	ret
```

### `SXMap::NearestSmaller125(double, double*) const`

- **符号原名**：`__ZNK5SXMap17NearestSmaller125EdPd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：44 行

```asm
000000000046820c	stp	d9, d8, [sp, #-0x30]!
0000000000468210	stp	x20, x19, [sp, #0x10]
0000000000468214	stp	x29, x30, [sp, #0x20]
0000000000468218	add	x29, sp, #0x20
000000000046821c	mov	x19, x1
0000000000468220	fmov	d8, d0
0000000000468224	fneg	d0, d0
0000000000468228	fcmp	d8, #0.0
000000000046822c	fcsel	d9, d0, d8, mi
0000000000468230	fcmp	d9, #0.0
0000000000468234	b.ne	0x468244
0000000000468238	mov	x0, #0x0
000000000046823c	str	xzr, [x19]
0000000000468240	b	0x4682ac
0000000000468244	fmov	d0, d9
0000000000468248	bl	0x575e48 ; symbol stub for: _log10
000000000046824c	frintm	d0, d0
0000000000468250	adrp	x8, 287 ; 0x587000
0000000000468254	ldr	d1, [x8, #0x6e8]
0000000000468258	fadd	d0, d0, d1
000000000046825c	fcvtzs	w20, d0
0000000000468260	scvtf	d0, w20
0000000000468264	bl	0x575a7c ; symbol stub for: ___exp10
0000000000468268	fadd	d2, d0, d0
000000000046826c	fcmp	d9, d2
0000000000468270	fmov	d1, d0
0000000000468274	b.mi	0x46829c
0000000000468278	fmov	d1, #5.00000000
000000000046827c	fmul	d3, d0, d1
0000000000468280	fcmp	d9, d3
0000000000468284	fmov	d1, d2
0000000000468288	b.mi	0x46829c
000000000046828c	fmov	d1, #10.00000000
0000000000468290	fmul	d0, d0, d1
0000000000468294	fcmp	d9, d0
0000000000468298	fcsel	d1, d3, d0, mi
000000000046829c	str	d1, [x19]
00000000004682a0	fcmp	d8, #0.0
00000000004682a4	cneg	w8, w20, mi
00000000004682a8	sxtw	x0, w8
00000000004682ac	ldp	x29, x30, [sp, #0x20]
00000000004682b0	ldp	x20, x19, [sp, #0x10]
00000000004682b4	ldp	d9, d8, [sp], #0x30
00000000004682b8	ret
```

### `SXMap::GetTickData(double&, double&, double&) const`

- **符号原名**：`__ZNK5SXMap11GetTickDataERdS0_S0_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
00000000004682f4	sub	sp, sp, #0x70
00000000004682f8	stp	x22, x21, [sp, #0x40]
00000000004682fc	stp	x20, x19, [sp, #0x50]
0000000000468300	stp	x29, x30, [sp, #0x60]
0000000000468304	add	x29, sp, #0x60
0000000000468308	mov	x19, x3
000000000046830c	mov	x20, x2
0000000000468310	mov	x21, x1
0000000000468314	mov	x22, x0
0000000000468318	add	x0, sp, #0x8
000000000046831c	bl	__ZN9NiceScaleC1Ev
0000000000468320	ldp	d0, d1, [x22, #0x18]
0000000000468324	add	x0, sp, #0x8
0000000000468328	bl	__ZN9NiceScale15SetMinMaxPointsEdd
000000000046832c	ldr	d0, [sp, #0x20]
0000000000468330	ldr	d1, [sp, #0x30]
0000000000468334	str	d0, [x20]
0000000000468338	str	d1, [x21]
000000000046833c	ldr	d0, [sp, #0x38]
0000000000468340	str	d0, [x19]
0000000000468344	ldp	x29, x30, [sp, #0x60]
0000000000468348	ldp	x20, x19, [sp, #0x50]
000000000046834c	ldp	x22, x21, [sp, #0x40]
0000000000468350	add	sp, sp, #0x70
0000000000468354	ret
```

### `SXMap::Get125Number(double) const`

- **符号原名**：`__ZNK5SXMap12Get125NumberEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
00000000004682bc	stp	d9, d8, [sp, #-0x20]!
00000000004682c0	stp	x29, x30, [sp, #0x10]
00000000004682c4	add	x29, sp, #0x10
00000000004682c8	fmov	d8, d0
00000000004682cc	bl	0x575e48 ; symbol stub for: _log10
00000000004682d0	frintm	d0, d0
00000000004682d4	bl	0x575a7c ; symbol stub for: ___exp10
00000000004682d8	fdiv	d0, d8, d0
00000000004682dc	fmov	d1, #0.50000000
00000000004682e0	fadd	d0, d0, d1
00000000004682e4	fcvtzs	x0, d0
00000000004682e8	ldp	x29, x30, [sp, #0x10]
00000000004682ec	ldp	d9, d8, [sp], #0x20
00000000004682f0	ret
```

### `SXMap::PhysicaltoLogical(double) const`

- **符号原名**：`__ZNK5SXMap17PhysicaltoLogicalEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
000000000046803c	ldr	d1, [x0, #0x28]
0000000000468040	fcmp	d1, #0.0
0000000000468044	b.eq	0x468060
0000000000468048	ldr	d2, [x0, #0x18]
000000000046804c	ldr	d3, [x0, #0x8]
0000000000468050	fsub	d0, d0, d3
0000000000468054	fdiv	d0, d0, d1
0000000000468058	fadd	d0, d2, d0
000000000046805c	ret
0000000000468060	movi	d0, #0000000000000000
0000000000468064	ret
```

### `SXMap::SXMap()`

- **符号原名**：`__ZN5SXMapC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
0000000000467fb8	adrp	x8, 577 ; 0x6a8000
0000000000467fbc	add	x8, x8, #0x858
0000000000467fc0	add	x8, x8, #0x10
0000000000467fc4	str	x8, [x0]
0000000000467fc8	movi.2d	v0, #0000000000000000
0000000000467fcc	stur	q0, [x0, #0x8]
0000000000467fd0	stur	q0, [x0, #0x18]
0000000000467fd4	str	xzr, [x0, #0x28]
0000000000467fd8	ret
```

### `SXMap::SXMap()`

- **符号原名**：`__ZN5SXMapC1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
0000000000467fdc	adrp	x8, 577 ; 0x6a8000
0000000000467fe0	add	x8, x8, #0x858
0000000000467fe4	add	x8, x8, #0x10
0000000000467fe8	str	x8, [x0]
0000000000467fec	movi.2d	v0, #0000000000000000
0000000000467ff0	stur	q0, [x0, #0x8]
0000000000467ff4	stur	q0, [x0, #0x18]
0000000000467ff8	str	xzr, [x0, #0x28]
0000000000467ffc	ret
```

### `SXMap::IsDefined() const`

- **符号原名**：`__ZNK5SXMap9IsDefinedEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
0000000000468000	ldp	d0, d1, [x0, #0x8]
0000000000468004	fcmp	d0, d1
0000000000468008	b.eq	0x46801c
000000000046800c	ldp	d0, d1, [x0, #0x18]
0000000000468010	fcmp	d0, d1
0000000000468014	cset	w0, ne
0000000000468018	ret
000000000046801c	mov	w0, #0x0
0000000000468020	ret
```

### `SXMap::SetPhysical(double, double)`

- **符号原名**：`__ZN5SXMap11SetPhysicalEdd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
0000000000468068	stp	d0, d1, [x0, #0x8]
000000000046806c	ldp	d3, d2, [x0, #0x18]
0000000000468070	fsub	d2, d2, d3
0000000000468074	fcmp	d2, #0.0
0000000000468078	b.eq	0x468088
000000000046807c	fsub	d0, d1, d0
0000000000468080	fdiv	d0, d0, d2
0000000000468084	str	d0, [x0, #0x28]
0000000000468088	ret
```

### `SXMap::SetLogical(double, double)`

- **符号原名**：`__ZN5SXMap10SetLogicalEdd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
000000000046808c	stp	d0, d1, [x0, #0x18]
0000000000468090	fsub	d0, d1, d0
0000000000468094	fcmp	d0, #0.0
0000000000468098	b.eq	0x4680ac
000000000046809c	ldp	d2, d1, [x0, #0x8]
00000000004680a0	fsub	d1, d1, d2
00000000004680a4	fdiv	d0, d1, d0
00000000004680a8	str	d0, [x0, #0x28]
00000000004680ac	ret
```

### `SXMap::LogicalToPhysical(double) const`

- **符号原名**：`__ZNK5SXMap17LogicalToPhysicalEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
0000000000468024	ldr	d1, [x0, #0x8]
0000000000468028	ldr	d2, [x0, #0x18]
000000000046802c	fsub	d0, d0, d2
0000000000468030	ldr	d2, [x0, #0x28]
0000000000468034	fmadd	d0, d0, d2, d1
0000000000468038	ret
```

