# 类反汇编规范：`CcMDLMolFile`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CcMDLMolFile::ShowWarning(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 144 | Complex |
| `CcMDLMolFile::~CcMDLMolFile()` | 15 | Medium |
| `CcMDLMolFile::~CcMDLMolFile()` | 16 | Medium |
| `CcMDLMolFile::LabelCumulenes() const` | 2 | Trivial/Inline |
| `CcMDLMolFile::CcMDLMolFile(std::__1::basic_istream<char, std::__1::char_traits<char>>&, bool, char, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, MDLReadESCMode)` | 30 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CcMDLMolFile::ShowWarning(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK12CcMDLMolFile11ShowWarningERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiS8_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：144 行

```asm
00000000006ec9e8	sub	sp, sp, #0x70
00000000006ec9ec	stp	x22, x21, [sp, #0x40]
00000000006ec9f0	stp	x20, x19, [sp, #0x50]
00000000006ec9f4	stp	x29, x30, [sp, #0x60]
00000000006ec9f8	add	x29, sp, #0x60
00000000006ec9fc	mov	x20, x3
00000000006eca00	mov	x19, x1
00000000006eca04	cmn	w2, #0x1
00000000006eca08	b.eq	0x6eca30
00000000006eca0c	mov	x21, x2
00000000006eca10	ldrsb	w8, [x0, #0x2d7]
00000000006eca14	tbnz	w8, #0x1f, 0x6eca44
00000000006eca18	add	x8, x0, #0x2c0
00000000006eca1c	ldr	q0, [x8]
00000000006eca20	str	q0, [sp, #0x20]
00000000006eca24	ldr	x8, [x8, #0x10]
00000000006eca28	str	x8, [sp, #0x30]
00000000006eca2c	b	0x6eca54
00000000006eca30	mov	w0, #0x60
00000000006eca34	bl	0x889298 ; symbol stub for: __Znwm
00000000006eca38	mov	x22, x0
00000000006eca3c	bl	__ZN5ccErrC2Ev
00000000006eca40	b	0x6ecb34
00000000006eca44	ldr	x1, [x0, #0x2c0]
00000000006eca48	ldr	x2, [x0, #0x2c8]
00000000006eca4c	add	x0, sp, #0x20
00000000006eca50	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000006eca54	ldrsb	w8, [sp, #0x37]
00000000006eca58	tbnz	w8, #0x1f, 0x6eca9c
00000000006eca5c	and	x8, x8, #0xff
00000000006eca60	cbz	w8, 0x6ecaa4
00000000006eca64	sub	x2, x8, #0x1
00000000006eca68	add	x0, sp, #0x8
00000000006eca6c	add	x1, sp, #0x20
00000000006eca70	sub	x4, x29, #0x28
00000000006eca74	mov	x3, #-0x1
00000000006eca78	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000006eca7c	ldrsb	w8, [sp, #0x1f]
00000000006eca80	tbnz	w8, #0x1f, 0x6ecab8
00000000006eca84	cmp	w8, #0x1
00000000006eca88	b.ne	0x6ecadc
00000000006eca8c	ldrb	w8, [sp, #0x8]
00000000006eca90	cmp	w8, #0x20
00000000006eca94	b.ne	0x6ecadc
00000000006eca98	b	0x6ecaec
00000000006eca9c	ldr	x8, [sp, #0x28]
00000000006ecaa0	cbnz	x8, 0x6eca64
00000000006ecaa4	adrp	x1, 611 ; 0x94f000
00000000006ecaa8	add	x1, x1, #0x627 ; literal pool for: "Error at line %d"
00000000006ecaac	add	x0, sp, #0x20
00000000006ecab0	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000006ecab4	b	0x6ecafc
00000000006ecab8	ldp	x0, x8, [sp, #0x8]
00000000006ecabc	cmp	x8, #0x1
00000000006ecac0	b.ne	0x6ecad8
00000000006ecac4	ldrb	w22, [x0]
00000000006ecac8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006ecacc	cmp	w22, #0x20
00000000006ecad0	b.ne	0x6ecadc
00000000006ecad4	b	0x6ecaec
00000000006ecad8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006ecadc	adrp	x1, 553 ; 0x915000
00000000006ecae0	add	x1, x1, #0x6c1 ; literal pool for: " "
00000000006ecae4	add	x0, sp, #0x20
00000000006ecae8	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000006ecaec	adrp	x1, 555 ; 0x917000
00000000006ecaf0	add	x1, x1, #0x83b ; literal pool for: "%d"
00000000006ecaf4	add	x0, sp, #0x20
00000000006ecaf8	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000006ecafc	mov	w0, #0x60
00000000006ecb00	bl	0x889298 ; symbol stub for: __Znwm
00000000006ecb04	mov	x22, x0
00000000006ecb08	ldrsb	w8, [sp, #0x37]
00000000006ecb0c	ldr	x9, [sp, #0x20]
00000000006ecb10	cmp	w8, #0x0
00000000006ecb14	add	x8, sp, #0x20
00000000006ecb18	csel	x1, x9, x8, lt
00000000006ecb1c	str	x21, [sp]
00000000006ecb20	bl	__ZN5ccErrC1EPKcz
00000000006ecb24	ldrsb	w8, [sp, #0x37]
00000000006ecb28	tbz	w8, #0x1f, 0x6ecb34
00000000006ecb2c	ldr	x0, [sp, #0x20]
00000000006ecb30	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006ecb34	mov	x0, x22
00000000006ecb38	mov	w1, #0x0
00000000006ecb3c	mov	w2, #-0x1
00000000006ecb40	bl	__ZN5ccErr13SetKeyMessageEb8Tristate
00000000006ecb44	ldrb	w8, [x20, #0x17]
00000000006ecb48	sxtb	w9, w8
00000000006ecb4c	ldr	x10, [x20, #0x8]
00000000006ecb50	cmp	w9, #0x0
00000000006ecb54	csel	x8, x10, x8, lt
00000000006ecb58	cbz	x8, 0x6ecbb0
00000000006ecb5c	add	x21, sp, #0x20
00000000006ecb60	add	x8, sp, #0x20
00000000006ecb64	mov	x0, x20
00000000006ecb68	bl	__ZN2cs19TrimWhitespaceRightERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006ecb6c	ldrsb	w8, [sp, #0x37]
00000000006ecb70	ldr	x9, [sp, #0x20]
00000000006ecb74	cmp	w8, #0x0
00000000006ecb78	csel	x8, x9, x21, lt
00000000006ecb7c	str	x8, [sp]
00000000006ecb80	adrp	x1, 611 ; 0x94f000
00000000006ecb84	add	x1, x1, #0x638 ; literal pool for: "Source line: \"%s\""
00000000006ecb88	mov	x0, x22
00000000006ecb8c	bl	__ZN5ccErr5ChainEPKcz
00000000006ecb90	mov	x22, x0
00000000006ecb94	mov	w1, #0x0
00000000006ecb98	mov	w2, #-0x1
00000000006ecb9c	bl	__ZN5ccErr13SetKeyMessageEb8Tristate
00000000006ecba0	ldrsb	w8, [sp, #0x37]
00000000006ecba4	tbz	w8, #0x1f, 0x6ecbb0
00000000006ecba8	ldr	x0, [sp, #0x20]
00000000006ecbac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006ecbb0	ldrsb	w8, [x19, #0x17]
00000000006ecbb4	ldr	x9, [x19]
00000000006ecbb8	cmp	w8, #0x0
00000000006ecbbc	csel	x1, x9, x19, lt
00000000006ecbc0	mov	x0, x22
00000000006ecbc4	bl	__ZN5ccErr5ChainEPKcz
00000000006ecbc8	mov	w1, #0xa
00000000006ecbcc	mov	w2, #0x0
00000000006ecbd0	bl	__Z15ccShowAndDeleteP5ccErrj10ccFlowType
00000000006ecbd4	ldp	x29, x30, [sp, #0x60]
00000000006ecbd8	ldp	x20, x19, [sp, #0x50]
00000000006ecbdc	ldp	x22, x21, [sp, #0x40]
00000000006ecbe0	add	sp, sp, #0x70
00000000006ecbe4	ret
00000000006ecbe8	b	0x6ecc0c
00000000006ecbec	mov	x19, x0
00000000006ecbf0	mov	x0, x22
00000000006ecbf4	b	0x6ecc1c
00000000006ecbf8	mov	x19, x0
00000000006ecbfc	mov	x0, x22
00000000006ecc00	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006ecc04	b	0x6ecc10
00000000006ecc08	b	0x6ecc0c
00000000006ecc0c	mov	x19, x0
00000000006ecc10	ldrsb	w8, [sp, #0x37]
00000000006ecc14	tbz	w8, #0x1f, 0x6ecc20
00000000006ecc18	ldr	x0, [sp, #0x20]
00000000006ecc1c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006ecc20	mov	x0, x19
00000000006ecc24	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CcMDLMolFile::CcMDLMolFile(std::__1::basic_istream<char, std::__1::char_traits<char>>&, bool, char, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, MDLReadESCMode)`

- **符号原名**：`__ZN12CcMDLMolFileC2ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEEbcNS0_12basic_stringIcS3_NS0_9allocatorIcEEEE14MDLReadESCMode`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
00000000006f5fb8	stp	x20, x19, [sp, #-0x20]!
00000000006f5fbc	stp	x29, x30, [sp, #0x10]
00000000006f5fc0	add	x29, sp, #0x10
00000000006f5fc4	mov	x20, x4
00000000006f5fc8	mov	x19, x0
00000000006f5fcc	mov	x4, x5
00000000006f5fd0	mov	x5, #0x0
00000000006f5fd4	bl	__ZN10MDLMolFileC2ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEEbc14MDLReadESCModePKNS0_6vectorINS0_12basic_stringIcS3_NS0_9allocatorIcEEEENS9_ISB_EEEE
00000000006f5fd8	adrp	x8, 737 ; 0x9d6000
00000000006f5fdc	add	x8, x8, #0x998
00000000006f5fe0	str	x8, [x0]
00000000006f5fe4	add	x0, x0, #0x2c0
00000000006f5fe8	ldrsb	w8, [x20, #0x17]
00000000006f5fec	tbnz	w8, #0x1f, 0x6f6004
00000000006f5ff0	ldr	q0, [x20]
00000000006f5ff4	ldr	x8, [x20, #0x10]
00000000006f5ff8	str	x8, [x0, #0x10]
00000000006f5ffc	str	q0, [x0]
00000000006f6000	b	0x6f600c
00000000006f6004	ldp	x1, x2, [x20]
00000000006f6008	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000006f600c	mov	x0, x19
00000000006f6010	ldp	x29, x30, [sp, #0x10]
00000000006f6014	ldp	x20, x19, [sp], #0x20
00000000006f6018	ret
00000000006f601c	mov	x20, x0
00000000006f6020	mov	x0, x19
00000000006f6024	bl	__ZN10MDLMolFileD2Ev
00000000006f6028	mov	x0, x20
00000000006f602c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CcMDLMolFile::~CcMDLMolFile()`

- **符号原名**：`__ZN12CcMDLMolFileD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000006f5de4	stp	x20, x19, [sp, #-0x20]!
00000000006f5de8	stp	x29, x30, [sp, #0x10]
00000000006f5dec	add	x29, sp, #0x10
00000000006f5df0	mov	x19, x0
00000000006f5df4	adrp	x8, 737 ; 0x9d6000
00000000006f5df8	add	x8, x8, #0x998
00000000006f5dfc	str	x8, [x0]
00000000006f5e00	ldrsb	w8, [x0, #0x2d7]
00000000006f5e04	tbz	w8, #0x1f, 0x6f5e10
00000000006f5e08	ldr	x0, [x19, #0x2c0]
00000000006f5e0c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f5e10	mov	x0, x19
00000000006f5e14	bl	__ZN10MDLMolFileD2Ev
00000000006f5e18	ldp	x29, x30, [sp, #0x10]
00000000006f5e1c	ldp	x20, x19, [sp], #0x20
00000000006f5e20	b	0x889280 ; symbol stub for: __ZdlPv
```

### `CcMDLMolFile::~CcMDLMolFile()`

- **符号原名**：`__ZN12CcMDLMolFileD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
00000000006f140c	stp	x20, x19, [sp, #-0x20]!
00000000006f1410	stp	x29, x30, [sp, #0x10]
00000000006f1414	add	x29, sp, #0x10
00000000006f1418	mov	x19, x0
00000000006f141c	adrp	x8, 741 ; 0x9d6000
00000000006f1420	add	x8, x8, #0x998
00000000006f1424	str	x8, [x0]
00000000006f1428	ldrsb	w8, [x0, #0x2d7]
00000000006f142c	tbz	w8, #0x1f, 0x6f1438
00000000006f1430	ldr	x0, [x19, #0x2c0]
00000000006f1434	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f1438	mov	x0, x19
00000000006f143c	ldp	x29, x30, [sp, #0x10]
00000000006f1440	ldp	x20, x19, [sp], #0x20
00000000006f1444	b	__ZN10MDLMolFileD2Ev
```

