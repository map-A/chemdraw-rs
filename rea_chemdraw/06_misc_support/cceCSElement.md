# 类反汇编规范：`cceCSElement`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：32

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `cceCSElement::cceCSElement()` | 7 | Medium |
| `cceCSElement::cceCSElement()` | 7 | Medium |
| `cceCSElement::cceCSElement(cs::csElement*, bool)` | 15 | Medium |
| `cceCSElement::Init(cs::csElement*, bool)` | 45 | Complex |
| `cceCSElement::cceCSElement(cs::csElement*, bool)` | 15 | Medium |
| `cceCSElement::cceCSElement(unsigned char)` | 24 | Medium |
| `cceCSElement::InitFromPeriodic(unsigned char)` | 59 | Complex |
| `cceCSElement::cceCSElement(unsigned char)` | 1 | Trivial/Inline |
| `cceCSElement::~cceCSElement()` | 47 | Complex |
| `cceCSElement::~cceCSElement()` | 1 | Trivial/Inline |
| `cceCSElement::~cceCSElement()` | 5 | Medium |
| `cceCSElement::checkValid() const` | 25 | Medium |
| `cceCSElement::GetAtomicNum() const` | 10 | Medium |
| `cceCSElement::SetAtomicNum(unsigned char)` | 1 | Trivial/Inline |
| `cceCSElement::GetMass() const` | 11 | Medium |
| `cceCSElement::SetMass(unsigned short)` | 23 | Medium |
| `cceCSElement::GetName() const` | 10 | Medium |
| `cceCSElement::SetName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 2 | Trivial/Inline |
| `cceCSElement::GetSymbol() const` | 10 | Medium |
| `cceCSElement::SetSymbol(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 2 | Trivial/Inline |
| `cceCSElement::GetWeight() const` | 11 | Medium |
| `cceCSElement::SetWeight(float)` | 23 | Medium |
| `cceCSElement::GetElectroegativity() const` | 11 | Medium |
| `cceCSElement::SetElectroegativity(float)` | 23 | Medium |
| `cceCSElement::GetDensity() const` | 11 | Medium |
| `cceCSElement::SetDensity(float)` | 23 | Medium |
| `cceCSElement::GetMeltingPoint() const` | 11 | Medium |
| `cceCSElement::SetMeltingPoint(float)` | 23 | Medium |
| `cceCSElement::GetBoilingPoint() const` | 11 | Medium |
| `cceCSElement::SetBoilingPoint(float)` | 23 | Medium |
| `cceCSElement::GetValenceCap() const` | 32 | Medium |
| `cceCSElement::SetValenceCap(std::__1::vector<int, std::__1::allocator<int>> const&)` | 31 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `cceCSElement::InitFromPeriodic(unsigned char)`

- **符号原名**：`__ZN12cceCSElement16InitFromPeriodicEh`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：59 行

```asm
00000000002bb2d4	sub	sp, sp, #0x40
00000000002bb2d8	stp	x22, x21, [sp, #0x10]
00000000002bb2dc	stp	x20, x19, [sp, #0x20]
00000000002bb2e0	stp	x29, x30, [sp, #0x30]
00000000002bb2e4	add	x29, sp, #0x30
00000000002bb2e8	mov	x20, x1
00000000002bb2ec	mov	x19, x0
00000000002bb2f0	ldrb	w8, [x0, #0x10]
00000000002bb2f4	cbz	w8, 0x2bb368
00000000002bb2f8	ldr	x21, [x19, #0x8]
00000000002bb2fc	cbz	x21, 0x2bb368
00000000002bb300	ldrsb	w8, [x21, #0x117]
00000000002bb304	tbz	w8, #0x1f, 0x2bb310
00000000002bb308	ldr	x0, [x21, #0x100]
00000000002bb30c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bb310	ldrsb	w8, [x21, #0xff]
00000000002bb314	tbz	w8, #0x1f, 0x2bb320
00000000002bb318	ldr	x0, [x21, #0xe8]
00000000002bb31c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bb320	ldrsb	w8, [x21, #0x87]
00000000002bb324	tbz	w8, #0x1f, 0x2bb330
00000000002bb328	ldr	x0, [x21, #0x70]
00000000002bb32c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bb330	ldr	x0, [x21, #0x50]
00000000002bb334	cbz	x0, 0x2bb340
00000000002bb338	str	x0, [x21, #0x58]
00000000002bb33c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bb340	ldrsb	w8, [x21, #0x4f]
00000000002bb344	tbz	w8, #0x1f, 0x2bb350
00000000002bb348	ldr	x0, [x21, #0x38]
00000000002bb34c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bb350	add	x8, x21, #0x18
00000000002bb354	str	x8, [sp, #0x8]
00000000002bb358	add	x0, sp, #0x8
00000000002bb35c	bl	__ZNSt3__16vectorIN2cs9csIsotopeENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
00000000002bb360	mov	x0, x21
00000000002bb364	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bb368	mov	w22, #0x118
00000000002bb36c	mov	w0, #0x118
00000000002bb370	bl	0x889298 ; symbol stub for: __Znwm
00000000002bb374	mov	x21, x0
00000000002bb378	bl	__Z11csGetPTablev
00000000002bb37c	ldr	x8, [x0, #0x8]
00000000002bb380	umaddl	x1, w20, w22, x8
00000000002bb384	mov	x0, x21
00000000002bb388	bl	__ZN2cs9csElementC2ERKS0_
00000000002bb38c	str	x21, [x19, #0x8]
00000000002bb390	mov	w8, #0x1
00000000002bb394	strb	w8, [x19, #0x10]
00000000002bb398	ldp	x29, x30, [sp, #0x30]
00000000002bb39c	ldp	x20, x19, [sp, #0x20]
00000000002bb3a0	ldp	x22, x21, [sp, #0x10]
00000000002bb3a4	add	sp, sp, #0x40
00000000002bb3a8	ret
00000000002bb3ac	mov	x19, x0
00000000002bb3b0	mov	x0, x21
00000000002bb3b4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bb3b8	mov	x0, x19
00000000002bb3bc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceCSElement::~cceCSElement()`

- **符号原名**：`__ZN12cceCSElementD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：47 行

```asm
00000000002bb3c4	sub	sp, sp, #0x30
00000000002bb3c8	stp	x20, x19, [sp, #0x10]
00000000002bb3cc	stp	x29, x30, [sp, #0x20]
00000000002bb3d0	add	x29, sp, #0x20
00000000002bb3d4	mov	x19, x0
00000000002bb3d8	adrp	x8, 1800 ; 0x9c3000
00000000002bb3dc	add	x8, x8, #0xc00
00000000002bb3e0	str	x8, [x0]
00000000002bb3e4	ldrb	w8, [x0, #0x10]
00000000002bb3e8	cbz	w8, 0x2bb45c
00000000002bb3ec	ldr	x20, [x19, #0x8]
00000000002bb3f0	cbz	x20, 0x2bb45c
00000000002bb3f4	ldrsb	w8, [x20, #0x117]
00000000002bb3f8	tbz	w8, #0x1f, 0x2bb404
00000000002bb3fc	ldr	x0, [x20, #0x100]
00000000002bb400	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bb404	ldrsb	w8, [x20, #0xff]
00000000002bb408	tbz	w8, #0x1f, 0x2bb414
00000000002bb40c	ldr	x0, [x20, #0xe8]
00000000002bb410	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bb414	ldrsb	w8, [x20, #0x87]
00000000002bb418	tbz	w8, #0x1f, 0x2bb424
00000000002bb41c	ldr	x0, [x20, #0x70]
00000000002bb420	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bb424	ldr	x0, [x20, #0x50]
00000000002bb428	cbz	x0, 0x2bb434
00000000002bb42c	str	x0, [x20, #0x58]
00000000002bb430	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bb434	ldrsb	w8, [x20, #0x4f]
00000000002bb438	tbz	w8, #0x1f, 0x2bb444
00000000002bb43c	ldr	x0, [x20, #0x38]
00000000002bb440	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bb444	add	x8, x20, #0x18
00000000002bb448	str	x8, [sp, #0x8]
00000000002bb44c	add	x0, sp, #0x8
00000000002bb450	bl	__ZNSt3__16vectorIN2cs9csIsotopeENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
00000000002bb454	mov	x0, x20
00000000002bb458	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bb45c	ldr	x0, [x19, #0x18]
00000000002bb460	cbz	x0, 0x2bb46c
00000000002bb464	str	x0, [x19, #0x20]
00000000002bb468	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bb46c	mov	x0, x19
00000000002bb470	ldp	x29, x30, [sp, #0x20]
00000000002bb474	ldp	x20, x19, [sp, #0x10]
00000000002bb478	add	sp, sp, #0x30
00000000002bb47c	ret
```

### `cceCSElement::Init(cs::csElement*, bool)`

- **符号原名**：`__ZN12cceCSElement4InitEPN2cs9csElementEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：45 行

```asm
00000000002bb184	sub	sp, sp, #0x40
00000000002bb188	stp	x22, x21, [sp, #0x10]
00000000002bb18c	stp	x20, x19, [sp, #0x20]
00000000002bb190	stp	x29, x30, [sp, #0x30]
00000000002bb194	add	x29, sp, #0x30
00000000002bb198	mov	x19, x2
00000000002bb19c	mov	x21, x1
00000000002bb1a0	mov	x20, x0
00000000002bb1a4	ldrb	w8, [x0, #0x10]
00000000002bb1a8	cbz	w8, 0x2bb21c
00000000002bb1ac	ldr	x22, [x20, #0x8]
00000000002bb1b0	cbz	x22, 0x2bb21c
00000000002bb1b4	ldrsb	w8, [x22, #0x117]
00000000002bb1b8	tbz	w8, #0x1f, 0x2bb1c4
00000000002bb1bc	ldr	x0, [x22, #0x100]
00000000002bb1c0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bb1c4	ldrsb	w8, [x22, #0xff]
00000000002bb1c8	tbz	w8, #0x1f, 0x2bb1d4
00000000002bb1cc	ldr	x0, [x22, #0xe8]
00000000002bb1d0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bb1d4	ldrsb	w8, [x22, #0x87]
00000000002bb1d8	tbz	w8, #0x1f, 0x2bb1e4
00000000002bb1dc	ldr	x0, [x22, #0x70]
00000000002bb1e0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bb1e4	ldr	x0, [x22, #0x50]
00000000002bb1e8	cbz	x0, 0x2bb1f4
00000000002bb1ec	str	x0, [x22, #0x58]
00000000002bb1f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bb1f4	ldrsb	w8, [x22, #0x4f]
00000000002bb1f8	tbz	w8, #0x1f, 0x2bb204
00000000002bb1fc	ldr	x0, [x22, #0x38]
00000000002bb200	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bb204	add	x8, x22, #0x18
00000000002bb208	str	x8, [sp, #0x8]
00000000002bb20c	add	x0, sp, #0x8
00000000002bb210	bl	__ZNSt3__16vectorIN2cs9csIsotopeENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
00000000002bb214	mov	x0, x22
00000000002bb218	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bb21c	str	x21, [x20, #0x8]
00000000002bb220	strb	w19, [x20, #0x10]
00000000002bb224	ldp	x29, x30, [sp, #0x30]
00000000002bb228	ldp	x20, x19, [sp, #0x20]
00000000002bb22c	ldp	x22, x21, [sp, #0x10]
00000000002bb230	add	sp, sp, #0x40
00000000002bb234	ret
```

### `cceCSElement::GetValenceCap() const`

- **符号原名**：`__ZNK12cceCSElement13GetValenceCapEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
00000000002bba40	sub	sp, sp, #0x40
00000000002bba44	stp	x20, x19, [sp, #0x20]
00000000002bba48	stp	x29, x30, [sp, #0x30]
00000000002bba4c	add	x29, sp, #0x30
00000000002bba50	mov	x19, x0
00000000002bba54	bl	__ZNK12cceCSElement10checkValidEv
00000000002bba58	ldr	x0, [x19, #0x8]
00000000002bba5c	mov	w1, #0x0
00000000002bba60	bl	__ZNK2cs9csElement11GetValencesEi
00000000002bba64	stp	xzr, xzr, [sp, #0x10]
00000000002bba68	str	xzr, [sp, #0x8]
00000000002bba6c	ldp	x1, x2, [x0]
00000000002bba70	sub	x8, x2, x1
00000000002bba74	asr	x3, x8, #2
00000000002bba78	add	x0, sp, #0x8
00000000002bba7c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
00000000002bba80	ldr	x0, [x19, #0x18]!
00000000002bba84	ldur	q0, [sp, #0x8]
00000000002bba88	str	q0, [x19]
00000000002bba8c	ldr	x8, [x19, #0x10]
00000000002bba90	ldr	x9, [sp, #0x18]
00000000002bba94	str	x9, [x19, #0x10]
00000000002bba98	str	x0, [sp, #0x8]
00000000002bba9c	str	x8, [sp, #0x18]
00000000002bbaa0	cbz	x0, 0x2bbaac
00000000002bbaa4	str	x0, [sp, #0x10]
00000000002bbaa8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bbaac	mov	x0, x19
00000000002bbab0	ldp	x29, x30, [sp, #0x30]
00000000002bbab4	ldp	x20, x19, [sp, #0x20]
00000000002bbab8	add	sp, sp, #0x40
00000000002bbabc	ret
```

### `cceCSElement::SetValenceCap(std::__1::vector<int, std::__1::allocator<int>> const&)`

- **符号原名**：`__ZN12cceCSElement13SetValenceCapERKNSt3__16vectorIiNS0_9allocatorIiEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：31 行

```asm
00000000002bbac0	sub	sp, sp, #0x40
00000000002bbac4	stp	x20, x19, [sp, #0x20]
00000000002bbac8	stp	x29, x30, [sp, #0x30]
00000000002bbacc	add	x29, sp, #0x30
00000000002bbad0	ldr	x19, [x0, #0x8]
00000000002bbad4	stp	xzr, xzr, [sp, #0x10]
00000000002bbad8	str	xzr, [sp, #0x8]
00000000002bbadc	ldp	x8, x2, [x1]
00000000002bbae0	sub	x9, x2, x8
00000000002bbae4	asr	x3, x9, #2
00000000002bbae8	add	x0, sp, #0x8
00000000002bbaec	mov	x1, x8
00000000002bbaf0	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
00000000002bbaf4	add	x1, sp, #0x8
00000000002bbaf8	mov	x0, x19
00000000002bbafc	bl	__ZN2cs9csElement11SetValencesENSt3__16vectorIiNS1_9allocatorIiEEEE
00000000002bbb00	ldr	x0, [sp, #0x8]
00000000002bbb04	cbz	x0, 0x2bbb10
00000000002bbb08	str	x0, [sp, #0x10]
00000000002bbb0c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bbb10	ldp	x29, x30, [sp, #0x30]
00000000002bbb14	ldp	x20, x19, [sp, #0x20]
00000000002bbb18	add	sp, sp, #0x40
00000000002bbb1c	ret
00000000002bbb20	mov	x19, x0
00000000002bbb24	ldr	x0, [sp, #0x8]
00000000002bbb28	cbz	x0, 0x2bbb34
00000000002bbb2c	str	x0, [sp, #0x10]
00000000002bbb30	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bbb34	mov	x0, x19
00000000002bbb38	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceCSElement::checkValid() const`

- **符号原名**：`__ZNK12cceCSElement10checkValidEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
00000000002bb498	stp	x20, x19, [sp, #-0x20]!
00000000002bb49c	stp	x29, x30, [sp, #0x10]
00000000002bb4a0	add	x29, sp, #0x10
00000000002bb4a4	ldr	x8, [x0, #0x8]
00000000002bb4a8	cbz	x8, 0x2bb4b8
00000000002bb4ac	ldp	x29, x30, [sp, #0x10]
00000000002bb4b0	ldp	x20, x19, [sp], #0x20
00000000002bb4b4	ret
00000000002bb4b8	mov	w0, #0x10
00000000002bb4bc	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000002bb4c0	mov	x19, x0
00000000002bb4c4	adrp	x1, 1637 ; 0x920000
00000000002bb4c8	add	x1, x1, #0x8fd ; literal pool for: "This element is not ready."
00000000002bb4cc	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000002bb4d0	adrp	x1, 1769 ; 0x9a4000
00000000002bb4d4	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
00000000002bb4d8	adrp	x2, 1769 ; 0x9a4000
00000000002bb4dc	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000002bb4e0	mov	x0, x19
00000000002bb4e4	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000002bb4e8	mov	x20, x0
00000000002bb4ec	mov	x0, x19
00000000002bb4f0	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000002bb4f4	mov	x0, x20
00000000002bb4f8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceCSElement::cceCSElement(unsigned char)`

- **符号原名**：`__ZN12cceCSElementC2Eh`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
00000000002bb274	stp	x20, x19, [sp, #-0x20]!
00000000002bb278	stp	x29, x30, [sp, #0x10]
00000000002bb27c	add	x29, sp, #0x10
00000000002bb280	mov	x19, x0
00000000002bb284	adrp	x8, 1800 ; 0x9c3000
00000000002bb288	add	x8, x8, #0xc00
00000000002bb28c	stp	x8, xzr, [x0]
00000000002bb290	strb	wzr, [x0, #0x10]
00000000002bb294	mov	x20, x0
00000000002bb298	str	xzr, [x20, #0x18]!
00000000002bb29c	stp	xzr, xzr, [x0, #0x20]
00000000002bb2a0	bl	__ZN12cceCSElement16InitFromPeriodicEh
00000000002bb2a4	mov	x0, x19
00000000002bb2a8	ldp	x29, x30, [sp, #0x10]
00000000002bb2ac	ldp	x20, x19, [sp], #0x20
00000000002bb2b0	ret
00000000002bb2b4	mov	x8, x20
00000000002bb2b8	mov	x20, x0
00000000002bb2bc	ldr	x0, [x8]
00000000002bb2c0	cbz	x0, 0x2bb2cc
00000000002bb2c4	str	x0, [x19, #0x20]
00000000002bb2c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bb2cc	mov	x0, x20
00000000002bb2d0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceCSElement::SetMass(unsigned short)`

- **符号原名**：`__ZN12cceCSElement7SetMassEt`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
00000000002bb554	sub	sp, sp, #0x40
00000000002bb558	stp	x20, x19, [sp, #0x20]
00000000002bb55c	stp	x29, x30, [sp, #0x30]
00000000002bb560	add	x29, sp, #0x30
00000000002bb564	ldr	x20, [x0, #0x8]
00000000002bb568	ucvtf	d0, w1
00000000002bb56c	mov	x0, sp
00000000002bb570	bl	__ZN9csRealNumC1Ed
00000000002bb574	ldp	d0, d1, [sp]
00000000002bb578	stp	d0, d1, [sp, #0x10]
00000000002bb57c	add	x19, x20, #0x8
00000000002bb580	add	x0, sp, #0x10
00000000002bb584	mov	x1, x19
00000000002bb588	bl	__ZNK9csRealNumeqERKS_
00000000002bb58c	tbnz	w0, #0x0, 0x2bb5a0
00000000002bb590	mov	w8, #0x1
00000000002bb594	strb	w8, [x20]
00000000002bb598	ldr	q0, [sp, #0x10]
00000000002bb59c	str	q0, [x19]
00000000002bb5a0	ldp	x29, x30, [sp, #0x30]
00000000002bb5a4	ldp	x20, x19, [sp, #0x20]
00000000002bb5a8	add	sp, sp, #0x40
00000000002bb5ac	ret
```

### `cceCSElement::SetWeight(float)`

- **符号原名**：`__ZN12cceCSElement9SetWeightEf`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
00000000002bb7c4	sub	sp, sp, #0x40
00000000002bb7c8	stp	x20, x19, [sp, #0x20]
00000000002bb7cc	stp	x29, x30, [sp, #0x30]
00000000002bb7d0	add	x29, sp, #0x30
00000000002bb7d4	ldr	x20, [x0, #0x8]
00000000002bb7d8	fcvt	d0, s0
00000000002bb7dc	mov	x0, sp
00000000002bb7e0	bl	__ZN9csRealNumC1Ed
00000000002bb7e4	ldp	d0, d1, [sp]
00000000002bb7e8	stp	d0, d1, [sp, #0x10]
00000000002bb7ec	add	x19, x20, #0x8
00000000002bb7f0	add	x0, sp, #0x10
00000000002bb7f4	mov	x1, x19
00000000002bb7f8	bl	__ZNK9csRealNumeqERKS_
00000000002bb7fc	tbnz	w0, #0x0, 0x2bb810
00000000002bb800	mov	w8, #0x1
00000000002bb804	strb	w8, [x20]
00000000002bb808	ldr	q0, [sp, #0x10]
00000000002bb80c	str	q0, [x19]
00000000002bb810	ldp	x29, x30, [sp, #0x30]
00000000002bb814	ldp	x20, x19, [sp, #0x20]
00000000002bb818	add	sp, sp, #0x40
00000000002bb81c	ret
```

### `cceCSElement::SetElectroegativity(float)`

- **符号原名**：`__ZN12cceCSElement19SetElectroegativityEf`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
00000000002bb84c	sub	sp, sp, #0x40
00000000002bb850	stp	x20, x19, [sp, #0x20]
00000000002bb854	stp	x29, x30, [sp, #0x30]
00000000002bb858	add	x29, sp, #0x30
00000000002bb85c	ldr	x20, [x0, #0x8]
00000000002bb860	fcvt	d0, s0
00000000002bb864	mov	x0, sp
00000000002bb868	bl	__ZN9csRealNumC1Ed
00000000002bb86c	ldp	d0, d1, [sp]
00000000002bb870	stp	d0, d1, [sp, #0x10]
00000000002bb874	add	x19, x20, #0xc8
00000000002bb878	add	x0, sp, #0x10
00000000002bb87c	mov	x1, x19
00000000002bb880	bl	__ZNK9csRealNumeqERKS_
00000000002bb884	tbnz	w0, #0x0, 0x2bb898
00000000002bb888	mov	w8, #0x1
00000000002bb88c	strb	w8, [x20]
00000000002bb890	ldr	q0, [sp, #0x10]
00000000002bb894	str	q0, [x19]
00000000002bb898	ldp	x29, x30, [sp, #0x30]
00000000002bb89c	ldp	x20, x19, [sp, #0x20]
00000000002bb8a0	add	sp, sp, #0x40
00000000002bb8a4	ret
```

### `cceCSElement::SetDensity(float)`

- **符号原名**：`__ZN12cceCSElement10SetDensityEf`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
00000000002bb8d4	sub	sp, sp, #0x40
00000000002bb8d8	stp	x20, x19, [sp, #0x20]
00000000002bb8dc	stp	x29, x30, [sp, #0x30]
00000000002bb8e0	add	x29, sp, #0x30
00000000002bb8e4	ldr	x20, [x0, #0x8]
00000000002bb8e8	fcvt	d0, s0
00000000002bb8ec	mov	x0, sp
00000000002bb8f0	bl	__ZN9csRealNumC1Ed
00000000002bb8f4	ldp	d0, d1, [sp]
00000000002bb8f8	stp	d0, d1, [sp, #0x10]
00000000002bb8fc	add	x19, x20, #0x88
00000000002bb900	add	x0, sp, #0x10
00000000002bb904	mov	x1, x19
00000000002bb908	bl	__ZNK9csRealNumeqERKS_
00000000002bb90c	tbnz	w0, #0x0, 0x2bb920
00000000002bb910	mov	w8, #0x1
00000000002bb914	strb	w8, [x20]
00000000002bb918	ldr	q0, [sp, #0x10]
00000000002bb91c	str	q0, [x19]
00000000002bb920	ldp	x29, x30, [sp, #0x30]
00000000002bb924	ldp	x20, x19, [sp, #0x20]
00000000002bb928	add	sp, sp, #0x40
00000000002bb92c	ret
```

### `cceCSElement::SetMeltingPoint(float)`

- **符号原名**：`__ZN12cceCSElement15SetMeltingPointEf`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
00000000002bb95c	sub	sp, sp, #0x40
00000000002bb960	stp	x20, x19, [sp, #0x20]
00000000002bb964	stp	x29, x30, [sp, #0x30]
00000000002bb968	add	x29, sp, #0x30
00000000002bb96c	ldr	x20, [x0, #0x8]
00000000002bb970	fcvt	d0, s0
00000000002bb974	mov	x0, sp
00000000002bb978	bl	__ZN9csRealNumC1Ed
00000000002bb97c	ldp	d0, d1, [sp]
00000000002bb980	stp	d0, d1, [sp, #0x10]
00000000002bb984	add	x19, x20, #0x98
00000000002bb988	add	x0, sp, #0x10
00000000002bb98c	mov	x1, x19
00000000002bb990	bl	__ZNK9csRealNumeqERKS_
00000000002bb994	tbnz	w0, #0x0, 0x2bb9a8
00000000002bb998	mov	w8, #0x1
00000000002bb99c	strb	w8, [x20]
00000000002bb9a0	ldr	q0, [sp, #0x10]
00000000002bb9a4	str	q0, [x19]
00000000002bb9a8	ldp	x29, x30, [sp, #0x30]
00000000002bb9ac	ldp	x20, x19, [sp, #0x20]
00000000002bb9b0	add	sp, sp, #0x40
00000000002bb9b4	ret
```

### `cceCSElement::SetBoilingPoint(float)`

- **符号原名**：`__ZN12cceCSElement15SetBoilingPointEf`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
00000000002bb9e4	sub	sp, sp, #0x40
00000000002bb9e8	stp	x20, x19, [sp, #0x20]
00000000002bb9ec	stp	x29, x30, [sp, #0x30]
00000000002bb9f0	add	x29, sp, #0x30
00000000002bb9f4	ldr	x20, [x0, #0x8]
00000000002bb9f8	fcvt	d0, s0
00000000002bb9fc	mov	x0, sp
00000000002bba00	bl	__ZN9csRealNumC1Ed
00000000002bba04	ldp	d0, d1, [sp]
00000000002bba08	stp	d0, d1, [sp, #0x10]
00000000002bba0c	add	x19, x20, #0xa8
00000000002bba10	add	x0, sp, #0x10
00000000002bba14	mov	x1, x19
00000000002bba18	bl	__ZNK9csRealNumeqERKS_
00000000002bba1c	tbnz	w0, #0x0, 0x2bba30
00000000002bba20	mov	w8, #0x1
00000000002bba24	strb	w8, [x20]
00000000002bba28	ldr	q0, [sp, #0x10]
00000000002bba2c	str	q0, [x19]
00000000002bba30	ldp	x29, x30, [sp, #0x30]
00000000002bba34	ldp	x20, x19, [sp, #0x20]
00000000002bba38	add	sp, sp, #0x40
00000000002bba3c	ret
```

### `cceCSElement::cceCSElement(cs::csElement*, bool)`

- **符号原名**：`__ZN12cceCSElementC2EPN2cs9csElementEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
00000000002bb148	stp	x20, x19, [sp, #-0x20]!
00000000002bb14c	stp	x29, x30, [sp, #0x10]
00000000002bb150	add	x29, sp, #0x10
00000000002bb154	mov	x19, x0
00000000002bb158	adrp	x8, 1800 ; 0x9c3000
00000000002bb15c	add	x8, x8, #0xc00
00000000002bb160	stp	x8, xzr, [x0]
00000000002bb164	strb	w2, [x0, #0x10]
00000000002bb168	stp	xzr, xzr, [x0, #0x20]
00000000002bb16c	str	xzr, [x0, #0x18]
00000000002bb170	bl	__ZN12cceCSElement4InitEPN2cs9csElementEb
00000000002bb174	mov	x0, x19
00000000002bb178	ldp	x29, x30, [sp, #0x10]
00000000002bb17c	ldp	x20, x19, [sp], #0x20
00000000002bb180	ret
```

### `cceCSElement::cceCSElement(cs::csElement*, bool)`

- **符号原名**：`__ZN12cceCSElementC1EPN2cs9csElementEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
00000000002bb238	stp	x20, x19, [sp, #-0x20]!
00000000002bb23c	stp	x29, x30, [sp, #0x10]
00000000002bb240	add	x29, sp, #0x10
00000000002bb244	mov	x19, x0
00000000002bb248	adrp	x8, 1800 ; 0x9c3000
00000000002bb24c	add	x8, x8, #0xc00
00000000002bb250	stp	x8, xzr, [x0]
00000000002bb254	strb	w2, [x0, #0x10]
00000000002bb258	stp	xzr, xzr, [x0, #0x20]
00000000002bb25c	str	xzr, [x0, #0x18]
00000000002bb260	bl	__ZN12cceCSElement4InitEPN2cs9csElementEb
00000000002bb264	mov	x0, x19
00000000002bb268	ldp	x29, x30, [sp, #0x10]
00000000002bb26c	ldp	x20, x19, [sp], #0x20
00000000002bb270	ret
```

### `cceCSElement::GetMass() const`

- **符号原名**：`__ZNK12cceCSElement7GetMassEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
00000000002bb528	stp	x20, x19, [sp, #-0x20]!
00000000002bb52c	stp	x29, x30, [sp, #0x10]
00000000002bb530	add	x29, sp, #0x10
00000000002bb534	mov	x19, x0
00000000002bb538	bl	__ZNK12cceCSElement10checkValidEv
00000000002bb53c	ldr	x8, [x19, #0x8]
00000000002bb540	ldr	d0, [x8, #0x8]
00000000002bb544	fcvtzs	w0, d0
00000000002bb548	ldp	x29, x30, [sp, #0x10]
00000000002bb54c	ldp	x20, x19, [sp], #0x20
00000000002bb550	ret
```

### `cceCSElement::GetWeight() const`

- **符号原名**：`__ZNK12cceCSElement9GetWeightEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
00000000002bb798	stp	x20, x19, [sp, #-0x20]!
00000000002bb79c	stp	x29, x30, [sp, #0x10]
00000000002bb7a0	add	x29, sp, #0x10
00000000002bb7a4	mov	x19, x0
00000000002bb7a8	bl	__ZNK12cceCSElement10checkValidEv
00000000002bb7ac	ldr	x8, [x19, #0x8]
00000000002bb7b0	ldr	d0, [x8, #0x8]
00000000002bb7b4	fcvt	s0, d0
00000000002bb7b8	ldp	x29, x30, [sp, #0x10]
00000000002bb7bc	ldp	x20, x19, [sp], #0x20
00000000002bb7c0	ret
```

### `cceCSElement::GetElectroegativity() const`

- **符号原名**：`__ZNK12cceCSElement19GetElectroegativityEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
00000000002bb820	stp	x20, x19, [sp, #-0x20]!
00000000002bb824	stp	x29, x30, [sp, #0x10]
00000000002bb828	add	x29, sp, #0x10
00000000002bb82c	mov	x19, x0
00000000002bb830	bl	__ZNK12cceCSElement10checkValidEv
00000000002bb834	ldr	x8, [x19, #0x8]
00000000002bb838	ldr	d0, [x8, #0xc8]
00000000002bb83c	fcvt	s0, d0
00000000002bb840	ldp	x29, x30, [sp, #0x10]
00000000002bb844	ldp	x20, x19, [sp], #0x20
00000000002bb848	ret
```

### `cceCSElement::GetDensity() const`

- **符号原名**：`__ZNK12cceCSElement10GetDensityEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
00000000002bb8a8	stp	x20, x19, [sp, #-0x20]!
00000000002bb8ac	stp	x29, x30, [sp, #0x10]
00000000002bb8b0	add	x29, sp, #0x10
00000000002bb8b4	mov	x19, x0
00000000002bb8b8	bl	__ZNK12cceCSElement10checkValidEv
00000000002bb8bc	ldr	x8, [x19, #0x8]
00000000002bb8c0	ldr	d0, [x8, #0x88]
00000000002bb8c4	fcvt	s0, d0
00000000002bb8c8	ldp	x29, x30, [sp, #0x10]
00000000002bb8cc	ldp	x20, x19, [sp], #0x20
00000000002bb8d0	ret
```

### `cceCSElement::GetMeltingPoint() const`

- **符号原名**：`__ZNK12cceCSElement15GetMeltingPointEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
00000000002bb930	stp	x20, x19, [sp, #-0x20]!
00000000002bb934	stp	x29, x30, [sp, #0x10]
00000000002bb938	add	x29, sp, #0x10
00000000002bb93c	mov	x19, x0
00000000002bb940	bl	__ZNK12cceCSElement10checkValidEv
00000000002bb944	ldr	x8, [x19, #0x8]
00000000002bb948	ldr	d0, [x8, #0x98]
00000000002bb94c	fcvt	s0, d0
00000000002bb950	ldp	x29, x30, [sp, #0x10]
00000000002bb954	ldp	x20, x19, [sp], #0x20
00000000002bb958	ret
```

### `cceCSElement::GetBoilingPoint() const`

- **符号原名**：`__ZNK12cceCSElement15GetBoilingPointEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
00000000002bb9b8	stp	x20, x19, [sp, #-0x20]!
00000000002bb9bc	stp	x29, x30, [sp, #0x10]
00000000002bb9c0	add	x29, sp, #0x10
00000000002bb9c4	mov	x19, x0
00000000002bb9c8	bl	__ZNK12cceCSElement10checkValidEv
00000000002bb9cc	ldr	x8, [x19, #0x8]
00000000002bb9d0	ldr	d0, [x8, #0xa8]
00000000002bb9d4	fcvt	s0, d0
00000000002bb9d8	ldp	x29, x30, [sp, #0x10]
00000000002bb9dc	ldp	x20, x19, [sp], #0x20
00000000002bb9e0	ret
```

### `cceCSElement::GetAtomicNum() const`

- **符号原名**：`__ZNK12cceCSElement12GetAtomicNumEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
00000000002bb4fc	stp	x20, x19, [sp, #-0x20]!
00000000002bb500	stp	x29, x30, [sp, #0x10]
00000000002bb504	add	x29, sp, #0x10
00000000002bb508	mov	x19, x0
00000000002bb50c	bl	__ZNK12cceCSElement10checkValidEv
00000000002bb510	ldr	x8, [x19, #0x8]
00000000002bb514	ldrb	w0, [x8, #0x30]
00000000002bb518	ldp	x29, x30, [sp, #0x10]
00000000002bb51c	ldp	x20, x19, [sp], #0x20
00000000002bb520	ret
```

### `cceCSElement::GetName() const`

- **符号原名**：`__ZNK12cceCSElement7GetNameEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
00000000002bb5b0	stp	x20, x19, [sp, #-0x20]!
00000000002bb5b4	stp	x29, x30, [sp, #0x10]
00000000002bb5b8	add	x29, sp, #0x10
00000000002bb5bc	mov	x19, x0
00000000002bb5c0	bl	__ZNK12cceCSElement10checkValidEv
00000000002bb5c4	ldr	x8, [x19, #0x8]
00000000002bb5c8	add	x0, x8, #0x70
00000000002bb5cc	ldp	x29, x30, [sp, #0x10]
00000000002bb5d0	ldp	x20, x19, [sp], #0x20
00000000002bb5d4	ret
```

### `cceCSElement::GetSymbol() const`

- **符号原名**：`__ZNK12cceCSElement9GetSymbolEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
00000000002bb6a4	stp	x20, x19, [sp, #-0x20]!
00000000002bb6a8	stp	x29, x30, [sp, #0x10]
00000000002bb6ac	add	x29, sp, #0x10
00000000002bb6b0	mov	x19, x0
00000000002bb6b4	bl	__ZNK12cceCSElement10checkValidEv
00000000002bb6b8	ldr	x8, [x19, #0x8]
00000000002bb6bc	add	x0, x8, #0x38
00000000002bb6c0	ldp	x29, x30, [sp, #0x10]
00000000002bb6c4	ldp	x20, x19, [sp], #0x20
00000000002bb6c8	ret
```

### `cceCSElement::cceCSElement()`

- **符号原名**：`__ZN12cceCSElementC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
00000000002bb110	adrp	x8, 1800 ; 0x9c3000
00000000002bb114	add	x8, x8, #0xc00
00000000002bb118	stp	x8, xzr, [x0]
00000000002bb11c	strb	wzr, [x0, #0x10]
00000000002bb120	stp	xzr, xzr, [x0, #0x20]
00000000002bb124	str	xzr, [x0, #0x18]
00000000002bb128	ret
```

### `cceCSElement::cceCSElement()`

- **符号原名**：`__ZN12cceCSElementC1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
00000000002bb12c	adrp	x8, 1800 ; 0x9c3000
00000000002bb130	add	x8, x8, #0xc00
00000000002bb134	stp	x8, xzr, [x0]
00000000002bb138	strb	wzr, [x0, #0x10]
00000000002bb13c	stp	xzr, xzr, [x0, #0x20]
00000000002bb140	str	xzr, [x0, #0x18]
00000000002bb144	ret
```

### `cceCSElement::~cceCSElement()`

- **符号原名**：`__ZN12cceCSElementD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000002bb484	stp	x29, x30, [sp, #-0x10]!
00000000002bb488	mov	x29, sp
00000000002bb48c	bl	__ZN12cceCSElementD2Ev
00000000002bb490	ldp	x29, x30, [sp], #0x10
00000000002bb494	b	0x889280 ; symbol stub for: __ZdlPv
```

