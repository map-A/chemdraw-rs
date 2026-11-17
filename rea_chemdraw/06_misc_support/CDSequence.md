# 类反汇编规范：`CDSequence`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：10

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDSequence::FinalizeRemovalFromPage()` | 29 | Medium |
| `CDSequence::IsLegalTextWithExplanation(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 60 | Complex |
| `CDSequence::ValidSetting(CDXDatumID) const` | 11 | Medium |
| `CDSequence::WriteCDX(CdSelection const&, int&) const` | 39 | Complex |
| `CDSequence::~CDSequence()` | 1 | Trivial/Inline |
| `CDSequence::~CDSequence()` | 5 | Medium |
| `CDSequence::AddToPage(Page&)` | 4 | Trivial/Inline |
| `CDSequence::IsSequence() const` | 2 | Trivial/Inline |
| `CDSequence::IsParseable() const` | 2 | Trivial/Inline |
| `CDSequence::~CDSequence()` | 15 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDSequence::IsLegalTextWithExplanation(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK10CDSequence26IsLegalTextWithExplanationERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：60 行

```asm
0000000000333fcc	stp	x22, x21, [sp, #-0x30]!
0000000000333fd0	stp	x20, x19, [sp, #0x10]
0000000000333fd4	stp	x29, x30, [sp, #0x20]
0000000000333fd8	add	x29, sp, #0x20
0000000000333fdc	mov	x19, x8
0000000000333fe0	mov	w8, #0x1
0000000000333fe4	strb	w8, [x19]
0000000000333fe8	mov	x20, x19
0000000000333fec	str	xzr, [x20, #0x8]!
0000000000333ff0	stp	xzr, xzr, [x19, #0x10]
0000000000333ff4	ldrb	w9, [x1, #0x17]
0000000000333ff8	sxtb	w10, w9
0000000000333ffc	ldp	x11, x12, [x1]
0000000000334000	cmp	w10, #0x0
0000000000334004	csel	x10, x11, x1, lt
0000000000334008	csel	x9, x12, x9, lt
000000000033400c	cbz	x9, 0x33408c
0000000000334010	add	x12, x10, x9
0000000000334014	adrp	x13, 760 ; 0x62c000
0000000000334018	add	x13, x13, #0xe15 ; literal pool for: "\n\015"
000000000033401c	mov	x11, x10
0000000000334020	mov	x14, #0x0
0000000000334024	ldrb	w15, [x11]
0000000000334028	ldrb	w16, [x13, x14]
000000000033402c	cmp	w15, w16
0000000000334030	b.eq	0x334050
0000000000334034	add	x14, x14, #0x1
0000000000334038	cmp	x14, #0x2
000000000033403c	b.ne	0x334028
0000000000334040	add	x11, x11, #0x1
0000000000334044	cmp	x11, x12
0000000000334048	b.ne	0x334020
000000000033404c	b	0x33408c
0000000000334050	cmp	x11, x12
0000000000334054	b.eq	0x33408c
0000000000334058	sub	x10, x11, x10
000000000033405c	cmn	x10, #0x1
0000000000334060	b.eq	0x33408c
0000000000334064	sub	x8, x9, #0x1
0000000000334068	cmp	x10, x8
000000000033406c	cset	w8, eq
0000000000334070	strb	w8, [x19]
0000000000334074	b.eq	0x334090
0000000000334078	adrp	x1, 924 ; 0x6d0000
000000000033407c	add	x1, x1, #0xf18
0000000000334080	mov	x0, x20
0000000000334084	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000334088	b	0x334090
000000000033408c	strb	w8, [x19]
0000000000334090	ldp	x29, x30, [sp, #0x20]
0000000000334094	ldp	x20, x19, [sp, #0x10]
0000000000334098	ldp	x22, x21, [sp], #0x30
000000000033409c	ret
00000000003340a0	mov	x21, x0
00000000003340a4	ldrsb	w8, [x19, #0x1f]
00000000003340a8	tbz	w8, #0x1f, 0x3340b4
00000000003340ac	ldr	x0, [x20]
00000000003340b0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003340b4	mov	x0, x21
00000000003340b8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDSequence::WriteCDX(CdSelection const&, int&) const`

- **符号原名**：`__ZNK10CDSequence8WriteCDXERK11CdSelectionRi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：39 行

```asm
00000000003341d8	stp	x22, x21, [sp, #-0x30]!
00000000003341dc	stp	x20, x19, [sp, #0x10]
00000000003341e0	stp	x29, x30, [sp, #0x20]
00000000003341e4	add	x29, sp, #0x20
00000000003341e8	mov	x20, x2
00000000003341ec	mov	x22, x1
00000000003341f0	mov	x21, x0
00000000003341f4	mov	w0, #0x150
00000000003341f8	bl	0x5759bc ; symbol stub for: __Znwm
00000000003341fc	mov	x19, x0
0000000000334200	ldr	w1, [x21, #0x2c]
0000000000334204	bl	0x573700 ; symbol stub for: __ZN11CDXSequenceC1Ei
0000000000334208	add	x1, x21, #0x210
000000000033420c	add	x0, x19, #0x138
0000000000334210	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000334214	mov	x0, x22
0000000000334218	mov	x1, x20
000000000033421c	mov	x2, x21
0000000000334220	mov	x3, #0x0
0000000000334224	bl	__Z13WriteCDXTitleRK11CdSelectionRiPK6CDTextP7CDXText
0000000000334228	mov	x1, x0
000000000033422c	mov	x0, x19
0000000000334230	bl	0x5748e8 ; symbol stub for: __ZN9CDXObject8AddChildEPS_
0000000000334234	mov	x0, x19
0000000000334238	ldp	x29, x30, [sp, #0x20]
000000000033423c	ldp	x20, x19, [sp, #0x10]
0000000000334240	ldp	x22, x21, [sp], #0x30
0000000000334244	ret
0000000000334248	mov	x20, x0
000000000033424c	mov	x0, x19
0000000000334250	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000334254	b	0x33426c
0000000000334258	mov	x20, x0
000000000033425c	ldr	x8, [x19]
0000000000334260	ldr	x8, [x8, #0x48]
0000000000334264	mov	x0, x19
0000000000334268	blr	x8
000000000033426c	mov	x0, x20
0000000000334270	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDSequence::FinalizeRemovalFromPage()`

- **符号原名**：`__ZN10CDSequence23FinalizeRemovalFromPageEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
0000000000333f58	stp	x22, x21, [sp, #-0x30]!
0000000000333f5c	stp	x20, x19, [sp, #0x10]
0000000000333f60	stp	x29, x30, [sp, #0x20]
0000000000333f64	add	x29, sp, #0x20
0000000000333f68	ldr	x21, [x0, #0x70]
0000000000333f6c	ldp	x19, x8, [x21, #0x1b0]
0000000000333f70	cmp	x19, x8
0000000000333f74	b.eq	0x333f94
0000000000333f78	ldr	x9, [x19]
0000000000333f7c	cmp	x9, x0
0000000000333f80	b.eq	0x333f94
0000000000333f84	add	x19, x19, #0x8
0000000000333f88	cmp	x19, x8
0000000000333f8c	b.ne	0x333f78
0000000000333f90	mov	x19, x8
0000000000333f94	cmp	x19, x8
0000000000333f98	b.eq	0x333fbc
0000000000333f9c	add	x1, x19, #0x8
0000000000333fa0	subs	x20, x8, x1
0000000000333fa4	b.eq	0x333fb4
0000000000333fa8	mov	x0, x19
0000000000333fac	mov	x2, x20
0000000000333fb0	bl	0x575e9c ; symbol stub for: _memmove
0000000000333fb4	add	x8, x19, x20
0000000000333fb8	str	x8, [x21, #0x1b8]
0000000000333fbc	ldp	x29, x30, [sp, #0x20]
0000000000333fc0	ldp	x20, x19, [sp, #0x10]
0000000000333fc4	ldp	x22, x21, [sp], #0x30
0000000000333fc8	ret
```

### `CDSequence::~CDSequence()`

- **符号原名**：`__ZN10CDSequenceD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
00000000003343a4	stp	x20, x19, [sp, #-0x20]!
00000000003343a8	stp	x29, x30, [sp, #0x10]
00000000003343ac	add	x29, sp, #0x10
00000000003343b0	mov	x19, x0
00000000003343b4	adrp	x8, 873 ; 0x69d000
00000000003343b8	add	x8, x8, #0x7d0
00000000003343bc	str	x8, [x0]
00000000003343c0	ldrsb	w8, [x0, #0x227]
00000000003343c4	tbz	w8, #0x1f, 0x3343d0
00000000003343c8	ldr	x0, [x19, #0x210]
00000000003343cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003343d0	mov	x0, x19
00000000003343d4	ldp	x29, x30, [sp, #0x10]
00000000003343d8	ldp	x20, x19, [sp], #0x20
00000000003343dc	b	__ZN6CDTextD2Ev
```

### `CDSequence::ValidSetting(CDXDatumID) const`

- **符号原名**：`__ZNK10CDSequence12ValidSettingE10CDXDatumID`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
00000000003340bc	stp	x20, x19, [sp, #-0x20]!
00000000003340c0	stp	x29, x30, [sp, #0x10]
00000000003340c4	add	x29, sp, #0x10
00000000003340c8	mov	x19, x1
00000000003340cc	bl	__ZNK6CDText12ValidSettingE10CDXDatumID
00000000003340d0	cmp	w19, #0x708
00000000003340d4	cset	w8, ne
00000000003340d8	and	w0, w8, w0
00000000003340dc	ldp	x29, x30, [sp, #0x10]
00000000003340e0	ldp	x20, x19, [sp], #0x20
00000000003340e4	ret
```

### `CDSequence::~CDSequence()`

- **符号原名**：`__ZN10CDSequenceD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000334338	stp	x29, x30, [sp, #-0x10]!
000000000033433c	mov	x29, sp
0000000000334340	bl	__ZN10CDSequenceD2Ev
0000000000334344	ldp	x29, x30, [sp], #0x10
0000000000334348	b	0x5759a4 ; symbol stub for: __ZdlPv
```

