# 类反汇编规范：`MDLSketchString`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLSketchString::MDLSketchString(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 78 | Complex |
| `MDLSketchString::MDLSketchString(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `MDLSketchString::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 32 | Medium |
| `MDLSketchString::~MDLSketchString()` | 15 | Medium |
| `MDLSketchString::~MDLSketchString()` | 16 | Medium |
| `MDLSketchString::MDLSketchString(bool, MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 29 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLSketchString::MDLSketchString(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN15MDLSketchStringC2E11MDLSketchIDRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：78 行

```asm
00000000000a1d38	sub	sp, sp, #0x170
00000000000a1d3c	stp	x28, x27, [sp, #0x130]
00000000000a1d40	stp	x22, x21, [sp, #0x140]
00000000000a1d44	stp	x20, x19, [sp, #0x150]
00000000000a1d48	stp	x29, x30, [sp, #0x160]
00000000000a1d4c	add	x29, sp, #0x160
00000000000a1d50	mov	x19, x0
00000000000a1d54	str	w1, [x0, #0x8]
00000000000a1d58	stp	xzr, xzr, [x0, #0x18]
00000000000a1d5c	str	xzr, [x0, #0x10]
00000000000a1d60	str	wzr, [x0, #0x28]
00000000000a1d64	adrp	x8, 2358 ; 0x9d7000
00000000000a1d68	add	x8, x8, #0x7b0
00000000000a1d6c	add	x8, x8, #0x10
00000000000a1d70	str	x8, [x0]
00000000000a1d74	mov	x21, x0
00000000000a1d78	str	xzr, [x21, #0x30]!
00000000000a1d7c	stp	xzr, xzr, [x0, #0x38]
00000000000a1d80	add	x0, sp, #0x20
00000000000a1d84	mov	x1, x2
00000000000a1d88	mov	w2, #0x8
00000000000a1d8c	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000000a1d90	add	x8, sp, #0x8
00000000000a1d94	add	x1, sp, #0x20
00000000000a1d98	mov	x0, x19
00000000000a1d9c	bl	__ZN12MDLSketchObj9GetStringERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a1da0	ldrsb	w8, [x19, #0x47]
00000000000a1da4	tbz	w8, #0x1f, 0xa1db0
00000000000a1da8	ldr	x0, [x21]
00000000000a1dac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a1db0	ldur	q0, [sp, #0x8]
00000000000a1db4	str	q0, [x21]
00000000000a1db8	ldr	x8, [sp, #0x18]
00000000000a1dbc	str	x8, [x21, #0x10]
00000000000a1dc0	adrp	x21, 2307 ; 0x9a4000
00000000000a1dc4	ldr	x21, [x21, #0xa08] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000000a1dc8	ldr	x8, [x21]
00000000000a1dcc	str	x8, [sp, #0x20]
00000000000a1dd0	ldr	x9, [x21, #0x18]
00000000000a1dd4	ldur	x8, [x8, #-0x18]
00000000000a1dd8	add	x22, sp, #0x20
00000000000a1ddc	str	x9, [x22, x8]
00000000000a1de0	add	x20, x22, #0x10
00000000000a1de4	adrp	x8, 2359 ; 0x9d8000
00000000000a1de8	add	x8, x8, #0x750
00000000000a1dec	add	x8, x8, #0x10
00000000000a1df0	str	x8, [sp, #0x30]
00000000000a1df4	ldrsb	w8, [sp, #0x87]
00000000000a1df8	tbz	w8, #0x1f, 0xa1e04
00000000000a1dfc	ldr	x0, [sp, #0x70]
00000000000a1e00	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a1e04	mov	x0, x20
00000000000a1e08	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000000a1e0c	add	x1, x21, #0x8
00000000000a1e10	add	x0, sp, #0x20
00000000000a1e14	bl	0x888e84 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
00000000000a1e18	add	x0, x22, #0x78
00000000000a1e1c	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000000a1e20	mov	x0, x19
00000000000a1e24	ldp	x29, x30, [sp, #0x160]
00000000000a1e28	ldp	x20, x19, [sp, #0x150]
00000000000a1e2c	ldp	x22, x21, [sp, #0x140]
00000000000a1e30	ldp	x28, x27, [sp, #0x130]
00000000000a1e34	add	sp, sp, #0x170
00000000000a1e38	ret
00000000000a1e3c	mov	x20, x0
00000000000a1e40	add	x0, sp, #0x20
00000000000a1e44	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000000a1e48	b	0xa1e50
00000000000a1e4c	mov	x20, x0
00000000000a1e50	ldrsb	w8, [x19, #0x47]
00000000000a1e54	tbz	w8, #0x1f, 0xa1e60
00000000000a1e58	ldr	x0, [x21]
00000000000a1e5c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a1e60	mov	x0, x19
00000000000a1e64	bl	__ZN12MDLSketchObjD2Ev
00000000000a1e68	mov	x0, x20
00000000000a1e6c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLSketchString::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK15MDLSketchString5WriteE15MDLSketchFormatRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
0000000000753b5c	sub	sp, sp, #0x50
0000000000753b60	stp	x22, x21, [sp, #0x20]
0000000000753b64	stp	x20, x19, [sp, #0x30]
0000000000753b68	stp	x29, x30, [sp, #0x40]
0000000000753b6c	add	x29, sp, #0x40
0000000000753b70	mov	x19, x1
0000000000753b74	mov	x20, x0
0000000000753b78	mov	x21, x8
0000000000753b7c	add	x2, x0, #0x30
0000000000753b80	add	x8, sp, #0x8
0000000000753b84	bl	__ZNK12MDLSketchObj11WriteStringE15MDLSketchFormatRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
0000000000753b88	add	x2, sp, #0x8
0000000000753b8c	mov	x8, x21
0000000000753b90	mov	x0, x20
0000000000753b94	mov	x1, x19
0000000000753b98	bl	__ZNK12MDLSketchObj5WriteE15MDLSketchFormatRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
0000000000753b9c	ldrsb	w8, [sp, #0x1f]
0000000000753ba0	tbz	w8, #0x1f, 0x753bac
0000000000753ba4	ldr	x0, [sp, #0x8]
0000000000753ba8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000753bac	ldp	x29, x30, [sp, #0x40]
0000000000753bb0	ldp	x20, x19, [sp, #0x30]
0000000000753bb4	ldp	x22, x21, [sp, #0x20]
0000000000753bb8	add	sp, sp, #0x50
0000000000753bbc	ret
0000000000753bc0	mov	x19, x0
0000000000753bc4	ldrsb	w8, [sp, #0x1f]
0000000000753bc8	tbz	w8, #0x1f, 0x753bd4
0000000000753bcc	ldr	x0, [sp, #0x8]
0000000000753bd0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000753bd4	mov	x0, x19
0000000000753bd8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLSketchString::MDLSketchString(bool, MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN15MDLSketchStringC2Eb11MDLSketchIDRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
00000000007596a8	stp	x20, x19, [sp, #-0x20]!
00000000007596ac	stp	x29, x30, [sp, #0x10]
00000000007596b0	add	x29, sp, #0x10
00000000007596b4	mov	x19, x0
00000000007596b8	str	w2, [x0, #0x8]
00000000007596bc	stp	xzr, xzr, [x0, #0x18]
00000000007596c0	str	xzr, [x0, #0x10]
00000000007596c4	str	wzr, [x0, #0x28]
00000000007596c8	adrp	x8, 638 ; 0x9d7000
00000000007596cc	add	x8, x8, #0x7c0
00000000007596d0	str	x8, [x0], #0x30
00000000007596d4	ldrsb	w8, [x3, #0x17]
00000000007596d8	tbnz	w8, #0x1f, 0x7596f0
00000000007596dc	ldr	q0, [x3]
00000000007596e0	ldr	x8, [x3, #0x10]
00000000007596e4	str	x8, [x0, #0x10]
00000000007596e8	str	q0, [x0]
00000000007596ec	b	0x7596f8
00000000007596f0	ldp	x1, x2, [x3]
00000000007596f4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000007596f8	mov	x0, x19
00000000007596fc	ldp	x29, x30, [sp, #0x10]
0000000000759700	ldp	x20, x19, [sp], #0x20
0000000000759704	ret
0000000000759708	mov	x20, x0
000000000075970c	mov	x0, x19
0000000000759710	bl	__ZN12MDLSketchObjD2Ev
0000000000759714	mov	x0, x20
0000000000759718	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLSketchString::~MDLSketchString()`

- **符号原名**：`__ZN15MDLSketchStringD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
000000000075908c	stp	x20, x19, [sp, #-0x20]!
0000000000759090	stp	x29, x30, [sp, #0x10]
0000000000759094	add	x29, sp, #0x10
0000000000759098	mov	x19, x0
000000000075909c	adrp	x8, 638 ; 0x9d7000
00000000007590a0	add	x8, x8, #0x7c0
00000000007590a4	str	x8, [x0]
00000000007590a8	ldrsb	w8, [x0, #0x47]
00000000007590ac	tbz	w8, #0x1f, 0x7590b8
00000000007590b0	ldr	x0, [x19, #0x30]
00000000007590b4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007590b8	mov	x0, x19
00000000007590bc	bl	__ZN12MDLSketchObjD2Ev
00000000007590c0	ldp	x29, x30, [sp, #0x10]
00000000007590c4	ldp	x20, x19, [sp], #0x20
00000000007590c8	b	0x889280 ; symbol stub for: __ZdlPv
```

### `MDLSketchString::~MDLSketchString()`

- **符号原名**：`__ZN15MDLSketchStringD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
0000000000759050	stp	x20, x19, [sp, #-0x20]!
0000000000759054	stp	x29, x30, [sp, #0x10]
0000000000759058	add	x29, sp, #0x10
000000000075905c	mov	x19, x0
0000000000759060	adrp	x8, 638 ; 0x9d7000
0000000000759064	add	x8, x8, #0x7c0
0000000000759068	str	x8, [x0]
000000000075906c	ldrsb	w8, [x0, #0x47]
0000000000759070	tbz	w8, #0x1f, 0x75907c
0000000000759074	ldr	x0, [x19, #0x30]
0000000000759078	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075907c	mov	x0, x19
0000000000759080	ldp	x29, x30, [sp, #0x10]
0000000000759084	ldp	x20, x19, [sp], #0x20
0000000000759088	b	__ZN12MDLSketchObjD2Ev
```

