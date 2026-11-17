# 类反汇编规范：`CDCrossReference`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：12

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDCrossReference::FinalizeRemovalFromPage()` | 29 | Medium |
| `CDCrossReference::GoToSequence()` | 1 | Trivial/Inline |
| `CDCrossReference::GoToCrossReference(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>)` | 1 | Trivial/Inline |
| `CDCrossReference::GetOwnBounds() const` | 18 | Medium |
| `CDCrossReference::ValidSetting(CDXDatumID) const` | 11 | Medium |
| `CDCrossReference::WriteCDX(CdSelection const&, int&) const` | 48 | Complex |
| `CDCrossReference::~CDCrossReference()` | 1 | Trivial/Inline |
| `CDCrossReference::~CDCrossReference()` | 5 | Medium |
| `CDCrossReference::AddToPage(Page&)` | 4 | Trivial/Inline |
| `CDCrossReference::IsCrossReference() const` | 2 | Trivial/Inline |
| `CDCrossReference::IsParseable() const` | 2 | Trivial/Inline |
| `CDCrossReference::~CDCrossReference()` | 27 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDCrossReference::WriteCDX(CdSelection const&, int&) const`

- **符号原名**：`__ZNK16CDCrossReference8WriteCDXERK11CdSelectionRi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：48 行

```asm
0000000000334274	stp	x22, x21, [sp, #-0x30]!
0000000000334278	stp	x20, x19, [sp, #0x10]
000000000033427c	stp	x29, x30, [sp, #0x20]
0000000000334280	add	x29, sp, #0x20
0000000000334284	mov	x20, x2
0000000000334288	mov	x22, x1
000000000033428c	mov	x21, x0
0000000000334290	mov	w0, #0x198
0000000000334294	bl	0x5759bc ; symbol stub for: __Znwm
0000000000334298	mov	x19, x0
000000000033429c	ldr	w1, [x21, #0x2c]
00000000003342a0	bl	0x573bf8 ; symbol stub for: __ZN17CDXCrossReferenceC1Ei
00000000003342a4	add	x1, x21, #0x210
00000000003342a8	add	x0, x19, #0x138
00000000003342ac	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000003342b0	add	x1, x21, #0x228
00000000003342b4	add	x0, x19, #0x150
00000000003342b8	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000003342bc	add	x1, x21, #0x240
00000000003342c0	add	x0, x19, #0x168
00000000003342c4	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000003342c8	add	x1, x21, #0x258
00000000003342cc	add	x0, x19, #0x180
00000000003342d0	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000003342d4	mov	x0, x22
00000000003342d8	mov	x1, x20
00000000003342dc	mov	x2, x21
00000000003342e0	mov	x3, #0x0
00000000003342e4	bl	__Z13WriteCDXTitleRK11CdSelectionRiPK6CDTextP7CDXText
00000000003342e8	mov	x1, x0
00000000003342ec	mov	x0, x19
00000000003342f0	bl	0x5748e8 ; symbol stub for: __ZN9CDXObject8AddChildEPS_
00000000003342f4	mov	x0, x19
00000000003342f8	ldp	x29, x30, [sp, #0x20]
00000000003342fc	ldp	x20, x19, [sp, #0x10]
0000000000334300	ldp	x22, x21, [sp], #0x30
0000000000334304	ret
0000000000334308	mov	x20, x0
000000000033430c	mov	x0, x19
0000000000334310	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000334314	b	0x33432c
0000000000334318	mov	x20, x0
000000000033431c	ldr	x8, [x19]
0000000000334320	ldr	x8, [x8, #0x48]
0000000000334324	mov	x0, x19
0000000000334328	blr	x8
000000000033432c	mov	x0, x20
0000000000334330	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDCrossReference::FinalizeRemovalFromPage()`

- **符号原名**：`__ZN16CDCrossReference23FinalizeRemovalFromPageEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
00000000003340e8	stp	x22, x21, [sp, #-0x30]!
00000000003340ec	stp	x20, x19, [sp, #0x10]
00000000003340f0	stp	x29, x30, [sp, #0x20]
00000000003340f4	add	x29, sp, #0x20
00000000003340f8	ldr	x21, [x0, #0x70]
00000000003340fc	ldp	x19, x8, [x21, #0x1c8]
0000000000334100	cmp	x19, x8
0000000000334104	b.eq	0x334124
0000000000334108	ldr	x9, [x19]
000000000033410c	cmp	x9, x0
0000000000334110	b.eq	0x334124
0000000000334114	add	x19, x19, #0x8
0000000000334118	cmp	x19, x8
000000000033411c	b.ne	0x334108
0000000000334120	mov	x19, x8
0000000000334124	cmp	x19, x8
0000000000334128	b.eq	0x33414c
000000000033412c	add	x1, x19, #0x8
0000000000334130	subs	x20, x8, x1
0000000000334134	b.eq	0x334144
0000000000334138	mov	x0, x19
000000000033413c	mov	x2, x20
0000000000334140	bl	0x575e9c ; symbol stub for: _memmove
0000000000334144	add	x8, x19, x20
0000000000334148	str	x8, [x21, #0x1d0]
000000000033414c	ldp	x29, x30, [sp, #0x20]
0000000000334150	ldp	x20, x19, [sp, #0x10]
0000000000334154	ldp	x22, x21, [sp], #0x30
0000000000334158	ret
```

### `CDCrossReference::~CDCrossReference()`

- **符号原名**：`__ZN16CDCrossReferenceD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
00000000003343e0	stp	x20, x19, [sp, #-0x20]!
00000000003343e4	stp	x29, x30, [sp, #0x10]
00000000003343e8	add	x29, sp, #0x10
00000000003343ec	mov	x19, x0
00000000003343f0	adrp	x8, 873 ; 0x69d000
00000000003343f4	add	x8, x8, #0xcc0
00000000003343f8	str	x8, [x0]
00000000003343fc	ldrsb	w8, [x0, #0x26f]
0000000000334400	tbz	w8, #0x1f, 0x33440c
0000000000334404	ldr	x0, [x19, #0x258]
0000000000334408	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000033440c	ldrsb	w8, [x19, #0x257]
0000000000334410	tbz	w8, #0x1f, 0x33441c
0000000000334414	ldr	x0, [x19, #0x240]
0000000000334418	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000033441c	ldrsb	w8, [x19, #0x23f]
0000000000334420	tbz	w8, #0x1f, 0x33442c
0000000000334424	ldr	x0, [x19, #0x228]
0000000000334428	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000033442c	ldrsb	w8, [x19, #0x227]
0000000000334430	tbz	w8, #0x1f, 0x33443c
0000000000334434	ldr	x0, [x19, #0x210]
0000000000334438	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000033443c	mov	x0, x19
0000000000334440	ldp	x29, x30, [sp, #0x10]
0000000000334444	ldp	x20, x19, [sp], #0x20
0000000000334448	b	__ZN6CDTextD2Ev
```

### `CDCrossReference::GetOwnBounds() const`

- **符号原名**：`__ZNK16CDCrossReference12GetOwnBoundsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
0000000000334164	stp	x20, x19, [sp, #-0x20]!
0000000000334168	stp	x29, x30, [sp, #0x10]
000000000033416c	add	x29, sp, #0x10
0000000000334170	mov	x19, x8
0000000000334174	bl	__ZNK6CDText12GetOwnBoundsEv
0000000000334178	ldr	q0, [x19]
000000000033417c	adrp	x8, 611 ; 0x597000
0000000000334180	ldr	q1, [x8, #0x490]
0000000000334184	fadd.2d	v0, v0, v1
0000000000334188	str	q0, [x19]
000000000033418c	ldr	d0, [x19, #0x18]
0000000000334190	mov	x8, #0x4044000000000000
0000000000334194	fmov	d1, x8
0000000000334198	fadd	d0, d0, d1
000000000033419c	str	d0, [x19, #0x18]
00000000003341a0	ldp	x29, x30, [sp, #0x10]
00000000003341a4	ldp	x20, x19, [sp], #0x20
00000000003341a8	ret
```

### `CDCrossReference::ValidSetting(CDXDatumID) const`

- **符号原名**：`__ZNK16CDCrossReference12ValidSettingE10CDXDatumID`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
00000000003341ac	stp	x20, x19, [sp, #-0x20]!
00000000003341b0	stp	x29, x30, [sp, #0x10]
00000000003341b4	add	x29, sp, #0x10
00000000003341b8	mov	x19, x1
00000000003341bc	bl	__ZNK6CDText12ValidSettingE10CDXDatumID
00000000003341c0	cmp	w19, #0x708
00000000003341c4	cset	w8, ne
00000000003341c8	and	w0, w8, w0
00000000003341cc	ldp	x29, x30, [sp, #0x10]
00000000003341d0	ldp	x20, x19, [sp], #0x20
00000000003341d4	ret
```

### `CDCrossReference::~CDCrossReference()`

- **符号原名**：`__ZN16CDCrossReferenceD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000334370	stp	x29, x30, [sp, #-0x10]!
0000000000334374	mov	x29, sp
0000000000334378	bl	__ZN16CDCrossReferenceD2Ev
000000000033437c	ldp	x29, x30, [sp], #0x10
0000000000334380	b	0x5759a4 ; symbol stub for: __ZdlPv
```

