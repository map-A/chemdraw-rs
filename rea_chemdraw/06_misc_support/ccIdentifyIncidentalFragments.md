# 类反汇编规范：`ccIdentifyIncidentalFragments`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：20

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccIdentifyIncidentalFragments::ccIdentifyIncidentalFragments(bool, unsigned int)` | 27 | Medium |
| `ccIdentifyIncidentalFragments::ccIdentifyIncidentalFragments(bool, unsigned int)` | 1 | Trivial/Inline |
| `ccIdentifyIncidentalFragments::~ccIdentifyIncidentalFragments()` | 16 | Medium |
| `ccIdentifyIncidentalFragments::~ccIdentifyIncidentalFragments()` | 1 | Trivial/Inline |
| `ccIdentifyIncidentalFragments::~ccIdentifyIncidentalFragments()` | 5 | Medium |
| `ccIdentifyIncidentalFragments::RegisterCustomFragment(ccMolecule const&, int, bool, bool, char const*, bool, ccErr**)` | 2 | Trivial/Inline |
| `ccIdentifyIncidentalFragments::ClearCustomFragmentList()` | 2 | Trivial/Inline |
| `ccIdentifyIncidentalFragments::PrimeWithCommonOrganicFragments()` | 2 | Trivial/Inline |
| `ccIdentifyIncidentalFragments::Identify(ccMolecule const&, unsigned int const*, ccIdentifyIncidentalFragments::FragmentClassification*) const` | 2 | Trivial/Inline |
| `ccIdentifyIncidentalFragments::GetSearchOptionsForAbas()` | 7 | Medium |
| `ccIdentifyIncidentalFragments::NumCustomFragments() const` | 3 | Trivial/Inline |
| `ccIdentifyIncidentalFragments::GetCustomFragmentInfo(int, int&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, ccIdentifyIncidentalFragments::FragmentClassification::FragmentType&, bool&, bool&, bool&)` | 2 | Trivial/Inline |
| `ccIdentifyIncidentalFragments::FragmentClassification::~FragmentClassification()` | 20 | Medium |
| `ccIdentifyIncidentalFragments::FragmentClassification::GetFragmentsOfType(ccIdentifyIncidentalFragments::FragmentClassification::FragmentType)` | 42 | Complex |
| `ccIdentifyIncidentalFragments::FragmentClassification::ReprieveFragment(int)` | 22 | Medium |
| `ccIdentifyIncidentalFragments::FragmentClassification::AssignFragment(int, ccIdentifyIncidentalFragments::FragmentClassification::FragmentType, bool, unsigned int, bool, bool)` | 16 | Medium |
| `ccIdentifyIncidentalFragments::FragmentClassification::MakeIncidental(int, bool)` | 24 | Medium |
| `ccIdentifyIncidentalFragments::FragmentClassification::FragmentType_Chars(ccIdentifyIncidentalFragments::FragmentClassification::FragmentType)` | 26 | Medium |
| `ccIdentifyIncidentalFragments::FragmentClassification::FragmentType_Char(ccIdentifyIncidentalFragments::FragmentClassification::FragmentType)` | 9 | Medium |
| `ccIdentifyIncidentalFragments::FragmentClassification::FragChars(int) const` | 64 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccIdentifyIncidentalFragments::FragmentClassification::FragChars(int) const`

- **符号原名**：`__ZNK29ccIdentifyIncidentalFragments22FragmentClassification9FragCharsEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：64 行

```asm
00000000004d9b08	stp	x22, x21, [sp, #-0x30]!
00000000004d9b0c	stp	x20, x19, [sp, #0x10]
00000000004d9b10	stp	x29, x30, [sp, #0x20]
00000000004d9b14	add	x29, sp, #0x20
00000000004d9b18	mov	x20, x1
00000000004d9b1c	mov	x21, x0
00000000004d9b20	mov	x19, x8
00000000004d9b24	stp	xzr, xzr, [x8]
00000000004d9b28	str	xzr, [x8, #0x10]
00000000004d9b2c	add	x0, x0, #0x18
00000000004d9b30	bl	__ZNK5ccSet5IsMemEi
00000000004d9b34	tbz	w0, #0x0, 0x4d9b40
00000000004d9b38	mov	w1, #0x50
00000000004d9b3c	b	0x4d9b5c
00000000004d9b40	add	x0, x21, #0x70
00000000004d9b44	mov	x1, x20
00000000004d9b48	bl	__ZNK5ccSet5IsMemEi
00000000004d9b4c	mov	w8, #0x3f
00000000004d9b50	mov	w9, #0x49
00000000004d9b54	cmp	w0, #0x0
00000000004d9b58	csel	w1, w9, w8, ne
00000000004d9b5c	mov	x0, x19
00000000004d9b60	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000004d9b64	ldr	x8, [x21]
00000000004d9b68	ldr	w8, [x8, w20, sxtw #2]
00000000004d9b6c	and	x8, x8, #0xf
00000000004d9b70	sub	x8, x8, #0x1
00000000004d9b74	cmp	w8, #0x8
00000000004d9b78	b.hi	0x4d9b8c
00000000004d9b7c	adrp	x9, 1166 ; 0x967000
00000000004d9b80	add	x9, x9, #0xad9
00000000004d9b84	ldrb	w8, [x9, x8]
00000000004d9b88	b	0x4d9b90
00000000004d9b8c	mov	w8, #0x75
00000000004d9b90	sxtb	w1, w8
00000000004d9b94	mov	x0, x19
00000000004d9b98	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000004d9b9c	add	x0, x21, #0xc8
00000000004d9ba0	mov	x1, x20
00000000004d9ba4	bl	__ZNK5ccSet5IsMemEi
00000000004d9ba8	cbz	w0, 0x4d9bbc
00000000004d9bac	adrp	x1, 1084 ; 0x915000
00000000004d9bb0	add	x1, x1, #0x4a5 ; literal pool for: "r"
00000000004d9bb4	mov	x0, x19
00000000004d9bb8	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000004d9bbc	add	x0, x21, #0x120
00000000004d9bc0	mov	x1, x20
00000000004d9bc4	bl	__ZNK5ccSet5IsMemEi
00000000004d9bc8	cbz	w0, 0x4d9bdc
00000000004d9bcc	adrp	x1, 1088 ; 0x919000
00000000004d9bd0	add	x1, x1, #0x870 ; literal pool for: "d"
00000000004d9bd4	mov	x0, x19
00000000004d9bd8	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000004d9bdc	ldp	x29, x30, [sp, #0x20]
00000000004d9be0	ldp	x20, x19, [sp, #0x10]
00000000004d9be4	ldp	x22, x21, [sp], #0x30
00000000004d9be8	ret
00000000004d9bec	mov	x20, x0
00000000004d9bf0	ldrsb	w8, [x19, #0x17]
00000000004d9bf4	tbz	w8, #0x1f, 0x4d9c00
00000000004d9bf8	ldr	x0, [x19]
00000000004d9bfc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004d9c00	mov	x0, x20
00000000004d9c04	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccIdentifyIncidentalFragments::FragmentClassification::GetFragmentsOfType(ccIdentifyIncidentalFragments::FragmentClassification::FragmentType)`

- **符号原名**：`__ZN29ccIdentifyIncidentalFragments22FragmentClassification18GetFragmentsOfTypeENS0_12FragmentTypeE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
00000000004d81d4	stp	x24, x23, [sp, #-0x40]!
00000000004d81d8	stp	x22, x21, [sp, #0x10]
00000000004d81dc	stp	x20, x19, [sp, #0x20]
00000000004d81e0	stp	x29, x30, [sp, #0x30]
00000000004d81e4	add	x29, sp, #0x30
00000000004d81e8	mov	x20, x1
00000000004d81ec	mov	x21, x0
00000000004d81f0	mov	x19, x8
00000000004d81f4	mov	x0, x8
00000000004d81f8	mov	w1, #-0x1
00000000004d81fc	bl	__ZN5ccSetC1Ei
00000000004d8200	ldp	x9, x8, [x21]
00000000004d8204	sub	x8, x8, x9
00000000004d8208	lsr	x9, x8, #2
00000000004d820c	subs	w22, w9, #0x1
00000000004d8210	b.lt	0x4d8254
00000000004d8214	ubfx	x8, x8, #2, #32
00000000004d8218	add	x23, x8, #0x1
00000000004d821c	sub	w8, w23, #0x2
00000000004d8220	ldr	x9, [x21]
00000000004d8224	ldr	w8, [x9, w8, uxtw #2]
00000000004d8228	and	w8, w8, #0xf
00000000004d822c	cmp	w8, w20
00000000004d8230	b.ne	0x4d8244
00000000004d8234	mov	x0, x19
00000000004d8238	mov	x1, x22
00000000004d823c	mov	w2, #0x1
00000000004d8240	bl	__ZN5ccSet6SetMemEib
00000000004d8244	sub	x23, x23, #0x1
00000000004d8248	sub	w22, w22, #0x1
00000000004d824c	cmp	x23, #0x1
00000000004d8250	b.hi	0x4d821c
00000000004d8254	ldp	x29, x30, [sp, #0x30]
00000000004d8258	ldp	x20, x19, [sp, #0x20]
00000000004d825c	ldp	x22, x21, [sp, #0x10]
00000000004d8260	ldp	x24, x23, [sp], #0x40
00000000004d8264	ret
00000000004d8268	mov	x20, x0
00000000004d826c	mov	x0, x19
00000000004d8270	bl	__ZN5ccSetD1Ev
00000000004d8274	mov	x0, x20
00000000004d8278	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccIdentifyIncidentalFragments::ccIdentifyIncidentalFragments(bool, unsigned int)`

- **符号原名**：`__ZN29ccIdentifyIncidentalFragmentsC2Ebj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
00000000004d56f0	stp	x22, x21, [sp, #-0x30]!
00000000004d56f4	stp	x20, x19, [sp, #0x10]
00000000004d56f8	stp	x29, x30, [sp, #0x20]
00000000004d56fc	add	x29, sp, #0x20
00000000004d5700	mov	x21, x2
00000000004d5704	mov	x22, x1
00000000004d5708	mov	x19, x0
00000000004d570c	adrp	x8, 1269 ; 0x9ca000
00000000004d5710	add	x8, x8, #0x8c0
00000000004d5714	str	x8, [x0]
00000000004d5718	mov	w0, #0x1f0
00000000004d571c	bl	0x889298 ; symbol stub for: __Znwm
00000000004d5720	mov	x20, x0
00000000004d5724	mov	x1, x22
00000000004d5728	mov	x2, x21
00000000004d572c	bl	__ZN34ccIdentifyIncidentalFragments_ImplC2Ebj
00000000004d5730	str	x20, [x19, #0x8]
00000000004d5734	mov	x0, x19
00000000004d5738	ldp	x29, x30, [sp, #0x20]
00000000004d573c	ldp	x20, x19, [sp, #0x10]
00000000004d5740	ldp	x22, x21, [sp], #0x30
00000000004d5744	ret
00000000004d5748	mov	x19, x0
00000000004d574c	mov	x0, x20
00000000004d5750	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004d5754	mov	x0, x19
00000000004d5758	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccIdentifyIncidentalFragments::FragmentClassification::FragmentType_Chars(ccIdentifyIncidentalFragments::FragmentClassification::FragmentType)`

- **符号原名**：`__ZN29ccIdentifyIncidentalFragments22FragmentClassification18FragmentType_CharsENS0_12FragmentTypeE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：26 行

```asm
00000000004d9a7c	stp	x20, x19, [sp, #-0x20]!
00000000004d9a80	stp	x29, x30, [sp, #0x10]
00000000004d9a84	add	x29, sp, #0x10
00000000004d9a88	mov	x19, x8
00000000004d9a8c	stp	xzr, xzr, [x8]
00000000004d9a90	str	xzr, [x8, #0x10]
00000000004d9a94	cmp	w0, #0xa
00000000004d9a98	b.hs	0x4d9aac
00000000004d9a9c	adrp	x8, 1265 ; 0x9ca000
00000000004d9aa0	add	x8, x8, #0xc40
00000000004d9aa4	ldr	x1, [x8, w0, sxtw #3]
00000000004d9aa8	b	0x4d9ab4
00000000004d9aac	adrp	x1, 1106 ; 0x92b000
00000000004d9ab0	add	x1, x1, #0x780 ; literal pool for: "?Unknw?"
00000000004d9ab4	mov	x0, x19
00000000004d9ab8	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000004d9abc	ldp	x29, x30, [sp, #0x10]
00000000004d9ac0	ldp	x20, x19, [sp], #0x20
00000000004d9ac4	ret
00000000004d9ac8	mov	x20, x0
00000000004d9acc	ldrsb	w8, [x19, #0x17]
00000000004d9ad0	tbz	w8, #0x1f, 0x4d9adc
00000000004d9ad4	ldr	x0, [x19]
00000000004d9ad8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004d9adc	mov	x0, x20
00000000004d9ae0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccIdentifyIncidentalFragments::FragmentClassification::MakeIncidental(int, bool)`

- **符号原名**：`__ZN29ccIdentifyIncidentalFragments22FragmentClassification14MakeIncidentalEib`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
00000000004d9a1c	stp	x22, x21, [sp, #-0x30]!
00000000004d9a20	stp	x20, x19, [sp, #0x10]
00000000004d9a24	stp	x29, x30, [sp, #0x20]
00000000004d9a28	add	x29, sp, #0x20
00000000004d9a2c	mov	x19, x2
00000000004d9a30	mov	x20, x1
00000000004d9a34	mov	x21, x0
00000000004d9a38	add	x0, x0, #0x70
00000000004d9a3c	bl	__ZN5ccSet6SetMemEib
00000000004d9a40	ldr	x8, [x21], #0x18
00000000004d9a44	ldr	w9, [x8, w20, sxtw #2]
00000000004d9a48	mov	w10, #0x10
00000000004d9a4c	cmp	w19, #0x0
00000000004d9a50	csel	w10, w10, wzr, ne
00000000004d9a54	and	w9, w9, #0xffffffef
00000000004d9a58	orr	w9, w9, w10
00000000004d9a5c	str	w9, [x8, w20, sxtw #2]
00000000004d9a60	eor	w2, w19, #0x1
00000000004d9a64	mov	x0, x21
00000000004d9a68	mov	x1, x20
00000000004d9a6c	ldp	x29, x30, [sp, #0x20]
00000000004d9a70	ldp	x20, x19, [sp, #0x10]
00000000004d9a74	ldp	x22, x21, [sp], #0x30
00000000004d9a78	b	__ZN5ccSet6SetMemEib
```

### `ccIdentifyIncidentalFragments::FragmentClassification::ReprieveFragment(int)`

- **符号原名**：`__ZN29ccIdentifyIncidentalFragments22FragmentClassification16ReprieveFragmentEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
00000000004d90c8	stp	x20, x19, [sp, #-0x20]!
00000000004d90cc	stp	x29, x30, [sp, #0x10]
00000000004d90d0	add	x29, sp, #0x10
00000000004d90d4	mov	x19, x1
00000000004d90d8	mov	x20, x0
00000000004d90dc	add	x0, x0, #0xc8
00000000004d90e0	mov	w2, #0x1
00000000004d90e4	bl	__ZN5ccSet6SetMemEib
00000000004d90e8	add	x0, x20, #0x70
00000000004d90ec	mov	x1, x19
00000000004d90f0	mov	w2, #0x0
00000000004d90f4	bl	__ZN5ccSet6SetMemEib
00000000004d90f8	ldr	x8, [x20], #0x18
00000000004d90fc	ldr	w9, [x8, w19, sxtw #2]
00000000004d9100	and	w9, w9, #0xffffffef
00000000004d9104	str	w9, [x8, w19, sxtw #2]
00000000004d9108	mov	x0, x20
00000000004d910c	mov	x1, x19
00000000004d9110	mov	w2, #0x1
00000000004d9114	ldp	x29, x30, [sp, #0x10]
00000000004d9118	ldp	x20, x19, [sp], #0x20
00000000004d911c	b	__ZN5ccSet6SetMemEib
```

### `ccIdentifyIncidentalFragments::FragmentClassification::~FragmentClassification()`

- **符号原名**：`__ZN29ccIdentifyIncidentalFragments22FragmentClassificationD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
00000000004d6f28	stp	x20, x19, [sp, #-0x20]!
00000000004d6f2c	stp	x29, x30, [sp, #0x10]
00000000004d6f30	add	x29, sp, #0x10
00000000004d6f34	mov	x19, x0
00000000004d6f38	add	x0, x0, #0x120
00000000004d6f3c	bl	__ZN5ccSetD1Ev
00000000004d6f40	add	x0, x19, #0xc8
00000000004d6f44	bl	__ZN5ccSetD1Ev
00000000004d6f48	add	x0, x19, #0x70
00000000004d6f4c	bl	__ZN5ccSetD1Ev
00000000004d6f50	add	x0, x19, #0x18
00000000004d6f54	bl	__ZN5ccSetD1Ev
00000000004d6f58	ldr	x0, [x19]
00000000004d6f5c	cbz	x0, 0x4d6f68
00000000004d6f60	str	x0, [x19, #0x8]
00000000004d6f64	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004d6f68	mov	x0, x19
00000000004d6f6c	ldp	x29, x30, [sp, #0x10]
00000000004d6f70	ldp	x20, x19, [sp], #0x20
00000000004d6f74	ret
```

### `ccIdentifyIncidentalFragments::~ccIdentifyIncidentalFragments()`

- **符号原名**：`__ZN29ccIdentifyIncidentalFragmentsD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000004d5760	stp	x20, x19, [sp, #-0x20]!
00000000004d5764	stp	x29, x30, [sp, #0x10]
00000000004d5768	add	x29, sp, #0x10
00000000004d576c	mov	x19, x0
00000000004d5770	adrp	x8, 1269 ; 0x9ca000
00000000004d5774	add	x8, x8, #0x8c0
00000000004d5778	str	x8, [x0]
00000000004d577c	ldr	x0, [x0, #0x8]
00000000004d5780	cbz	x0, 0x4d578c
00000000004d5784	bl	__ZN34ccIdentifyIncidentalFragments_ImplD2Ev
00000000004d5788	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004d578c	str	xzr, [x19, #0x8]
00000000004d5790	mov	x0, x19
00000000004d5794	ldp	x29, x30, [sp, #0x10]
00000000004d5798	ldp	x20, x19, [sp], #0x20
00000000004d579c	ret
```

### `ccIdentifyIncidentalFragments::FragmentClassification::AssignFragment(int, ccIdentifyIncidentalFragments::FragmentClassification::FragmentType, bool, unsigned int, bool, bool)`

- **符号原名**：`__ZN29ccIdentifyIncidentalFragments22FragmentClassification14AssignFragmentEiNS0_12FragmentTypeEbjbb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000004d99dc	ldr	x8, [x0]
00000000004d99e0	ldr	w9, [x8, w1, sxtw #2]
00000000004d99e4	and	w10, w2, #0xf
00000000004d99e8	and	w9, w9, #0xfffffff0
00000000004d99ec	and	w9, w9, #0x8000001f
00000000004d99f0	cmp	w2, #0x5
00000000004d99f4	cset	w11, eq
00000000004d99f8	tst	w11, w6
00000000004d99fc	mov	w11, #0x20
00000000004d9a00	csel	w11, w11, wzr, ne
00000000004d9a04	bfi	w10, w4, #6, #25
00000000004d9a08	orr	w10, w10, w11
00000000004d9a0c	orr	w9, w10, w9
00000000004d9a10	str	w9, [x8, w1, sxtw #2]
00000000004d9a14	mov	x2, x3
00000000004d9a18	b	__ZN29ccIdentifyIncidentalFragments22FragmentClassification14MakeIncidentalEib
```

### `ccIdentifyIncidentalFragments::FragmentClassification::FragmentType_Char(ccIdentifyIncidentalFragments::FragmentClassification::FragmentType)`

- **符号原名**：`__ZN29ccIdentifyIncidentalFragments22FragmentClassification17FragmentType_CharENS0_12FragmentTypeE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
00000000004d9ae4	cmp	w0, #0x9
00000000004d9ae8	b.hi	0x4d9afc
00000000004d9aec	adrp	x8, 1166 ; 0x967000
00000000004d9af0	add	x8, x8, #0xacf
00000000004d9af4	ldrb	w8, [x8, w0, sxtw]
00000000004d9af8	b	0x4d9b00
00000000004d9afc	mov	w8, #0x3f
00000000004d9b00	sxtb	w0, w8
00000000004d9b04	ret
```

### `ccIdentifyIncidentalFragments::GetSearchOptionsForAbas()`

- **符号原名**：`__ZN29ccIdentifyIncidentalFragments23GetSearchOptionsForAbasEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
00000000004d6d64	stp	x29, x30, [sp, #-0x10]!
00000000004d6d68	mov	x29, sp
00000000004d6d6c	bl	__ZN34ccIdentifyIncidentalFragments_Impl23GetSearchOptionsForAbasEv
00000000004d6d70	adrp	x0, 1311 ; 0x9f5000
00000000004d6d74	add	x0, x0, #0xc3c
00000000004d6d78	ldp	x29, x30, [sp], #0x10
00000000004d6d7c	ret
```

### `ccIdentifyIncidentalFragments::~ccIdentifyIncidentalFragments()`

- **符号原名**：`__ZN29ccIdentifyIncidentalFragmentsD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000004d57a8	stp	x29, x30, [sp, #-0x10]!
00000000004d57ac	mov	x29, sp
00000000004d57b0	bl	__ZN29ccIdentifyIncidentalFragmentsD2Ev
00000000004d57b4	ldp	x29, x30, [sp], #0x10
00000000004d57b8	b	0x889280 ; symbol stub for: __ZdlPv
```

