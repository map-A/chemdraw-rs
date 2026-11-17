# 类反汇编规范：`cceMonomerLibraryException`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `cceMonomerLibraryException::~cceMonomerLibraryException()` | 1 | Trivial/Inline |
| `cceMonomerLibraryException::cceMonomerLibraryException(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 31 | Medium |
| `cceMonomerLibraryException::~cceMonomerLibraryException()` | 5 | Medium |
| `cceMonomerLibraryException::what() const` | 109 | Complex |
| `cceMonomerLibraryException::~cceMonomerLibraryException()` | 20 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `cceMonomerLibraryException::what() const`

- **符号原名**：`__ZNK26cceMonomerLibraryException4whatEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：109 行

```asm
00000000003cf0f0	sub	sp, sp, #0x170
00000000003cf0f4	stp	x28, x27, [sp, #0x130]
00000000003cf0f8	stp	x22, x21, [sp, #0x140]
00000000003cf0fc	stp	x20, x19, [sp, #0x150]
00000000003cf100	stp	x29, x30, [sp, #0x160]
00000000003cf104	add	x29, sp, #0x160
00000000003cf108	mov	x19, x0
00000000003cf10c	add	x20, sp, #0x18
00000000003cf110	add	x0, sp, #0x18
00000000003cf114	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000003cf118	add	x20, x20, #0x10
00000000003cf11c	mov	x0, x19
00000000003cf120	bl	0x888b0c ; symbol stub for: __ZNKSt13runtime_error4whatEv
00000000003cf124	mov	x21, x0
00000000003cf128	bl	0x889ba4 ; symbol stub for: _strlen
00000000003cf12c	mov	x2, x0
00000000003cf130	mov	x0, x20
00000000003cf134	mov	x1, x21
00000000003cf138	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000003cf13c	mov	x20, x0
00000000003cf140	ldr	x8, [x0]
00000000003cf144	ldur	x8, [x8, #-0x18]
00000000003cf148	add	x0, x0, x8
00000000003cf14c	mov	x8, sp
00000000003cf150	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000003cf154	adrp	x1, 1493 ; 0x9a4000
00000000003cf158	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000003cf15c	mov	x0, sp
00000000003cf160	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000003cf164	ldr	x8, [x0]
00000000003cf168	ldr	x8, [x8, #0x38]
00000000003cf16c	mov	w1, #0xa
00000000003cf170	blr	x8
00000000003cf174	mov	x21, x0
00000000003cf178	mov	x0, sp
00000000003cf17c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000003cf180	mov	x0, x20
00000000003cf184	mov	x1, x21
00000000003cf188	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000003cf18c	mov	x0, x20
00000000003cf190	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000003cf194	adrp	x1, 1369 ; 0x928000
00000000003cf198	add	x1, x1, #0x589 ; literal pool for: "\tcceMonomerLibraryException: "
00000000003cf19c	mov	x0, x20
00000000003cf1a0	mov	w2, #0x1d
00000000003cf1a4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000003cf1a8	mov	x8, x19
00000000003cf1ac	ldr	x9, [x8, #0x18]!
00000000003cf1b0	ldrb	w10, [x8, #0x17]
00000000003cf1b4	sxtb	w11, w10
00000000003cf1b8	ldr	x12, [x8, #0x8]
00000000003cf1bc	cmp	w11, #0x0
00000000003cf1c0	csel	x1, x9, x8, lt
00000000003cf1c4	csel	x2, x12, x10, lt
00000000003cf1c8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000003cf1cc	add	x8, sp, #0x18
00000000003cf1d0	add	x21, x8, #0x18
00000000003cf1d4	mov	x8, sp
00000000003cf1d8	mov	x0, x21
00000000003cf1dc	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000003cf1e0	add	x20, x19, #0x30
00000000003cf1e4	ldrsb	w8, [x19, #0x47]
00000000003cf1e8	tbz	w8, #0x1f, 0x3cf1f4
00000000003cf1ec	ldr	x0, [x20]
00000000003cf1f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003cf1f4	ldr	q0, [sp]
00000000003cf1f8	str	q0, [x20]
00000000003cf1fc	ldr	x8, [sp, #0x10]
00000000003cf200	str	x8, [x20, #0x10]
00000000003cf204	ldrsb	w8, [x19, #0x47]
00000000003cf208	tbz	w8, #0x1f, 0x3cf210
00000000003cf20c	ldr	x20, [x20]
00000000003cf210	adrp	x19, 1545 ; 0x9d8000
00000000003cf214	add	x19, x19, #0x860
00000000003cf218	ldr	x8, [x19]
00000000003cf21c	str	x8, [sp, #0x18]
00000000003cf220	ldur	x8, [x8, #-0x18]
00000000003cf224	add	x22, sp, #0x18
00000000003cf228	ldp	x9, x10, [x19, #0x40]
00000000003cf22c	str	x9, [x22, x8]
00000000003cf230	adrp	x8, 1545 ; 0x9d8000
00000000003cf234	add	x8, x8, #0x750
00000000003cf238	add	x8, x8, #0x10
00000000003cf23c	stp	x10, x8, [sp, #0x28]
00000000003cf240	ldrsb	w8, [sp, #0x87]
00000000003cf244	tbz	w8, #0x1f, 0x3cf250
00000000003cf248	ldr	x0, [sp, #0x70]
00000000003cf24c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003cf250	mov	x0, x21
00000000003cf254	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000003cf258	add	x1, x19, #0x8
00000000003cf25c	add	x0, sp, #0x18
00000000003cf260	bl	0x88901c ; symbol stub for: __ZNSt3__114basic_iostreamIcNS_11char_traitsIcEEED2Ev
00000000003cf264	add	x0, x22, #0x80
00000000003cf268	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000003cf26c	mov	x0, x20
00000000003cf270	ldp	x29, x30, [sp, #0x160]
00000000003cf274	ldp	x20, x19, [sp, #0x150]
00000000003cf278	ldp	x22, x21, [sp, #0x140]
00000000003cf27c	ldp	x28, x27, [sp, #0x130]
00000000003cf280	add	sp, sp, #0x170
00000000003cf284	ret
00000000003cf288	mov	x19, x0
00000000003cf28c	mov	x0, sp
00000000003cf290	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000003cf294	b	0x3cf29c
00000000003cf298	mov	x19, x0
00000000003cf29c	mov	x0, x19
00000000003cf2a0	bl	___clang_call_terminate
```

### `cceMonomerLibraryException::cceMonomerLibraryException(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN26cceMonomerLibraryExceptionC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：31 行

```asm
00000000003cf060	stp	x20, x19, [sp, #-0x20]!
00000000003cf064	stp	x29, x30, [sp, #0x10]
00000000003cf068	add	x29, sp, #0x10
00000000003cf06c	mov	x20, x1
00000000003cf070	mov	x19, x0
00000000003cf074	mov	w1, #0x9
00000000003cf078	bl	__ZN12cceExceptionC2E12cceErrorCode
00000000003cf07c	adrp	x8, 1528 ; 0x9c7000
00000000003cf080	add	x8, x8, #0xf78
00000000003cf084	add	x8, x8, #0x10
00000000003cf088	str	x8, [x0], #0x18
00000000003cf08c	ldrsb	w8, [x20, #0x17]
00000000003cf090	tbnz	w8, #0x1f, 0x3cf0a8
00000000003cf094	ldr	q0, [x20]
00000000003cf098	ldr	x8, [x20, #0x10]
00000000003cf09c	str	x8, [x0, #0x10]
00000000003cf0a0	str	q0, [x0]
00000000003cf0a4	b	0x3cf0b0
00000000003cf0a8	ldp	x1, x2, [x20]
00000000003cf0ac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003cf0b0	stp	xzr, xzr, [x19, #0x30]
00000000003cf0b4	str	xzr, [x19, #0x40]
00000000003cf0b8	mov	x0, x19
00000000003cf0bc	ldp	x29, x30, [sp, #0x10]
00000000003cf0c0	ldp	x20, x19, [sp], #0x20
00000000003cf0c4	ret
00000000003cf0c8	mov	x20, x0
00000000003cf0cc	mov	x0, x19
00000000003cf0d0	bl	0x888c80 ; symbol stub for: __ZNSt13runtime_errorD2Ev
00000000003cf0d4	mov	x0, x20
00000000003cf0d8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerLibraryException::~cceMonomerLibraryException()`

- **符号原名**：`__ZN26cceMonomerLibraryExceptionD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
00000000003cf2a4	stp	x20, x19, [sp, #-0x20]!
00000000003cf2a8	stp	x29, x30, [sp, #0x10]
00000000003cf2ac	add	x29, sp, #0x10
00000000003cf2b0	mov	x19, x0
00000000003cf2b4	adrp	x8, 1528 ; 0x9c7000
00000000003cf2b8	add	x8, x8, #0xf78
00000000003cf2bc	add	x8, x8, #0x10
00000000003cf2c0	str	x8, [x0]
00000000003cf2c4	ldrsb	w8, [x0, #0x47]
00000000003cf2c8	tbz	w8, #0x1f, 0x3cf2d4
00000000003cf2cc	ldr	x0, [x19, #0x30]
00000000003cf2d0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003cf2d4	ldrsb	w8, [x19, #0x2f]
00000000003cf2d8	tbz	w8, #0x1f, 0x3cf2e4
00000000003cf2dc	ldr	x0, [x19, #0x18]
00000000003cf2e0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003cf2e4	mov	x0, x19
00000000003cf2e8	ldp	x29, x30, [sp, #0x10]
00000000003cf2ec	ldp	x20, x19, [sp], #0x20
00000000003cf2f0	b	0x888c80 ; symbol stub for: __ZNSt13runtime_errorD2Ev
```

### `cceMonomerLibraryException::~cceMonomerLibraryException()`

- **符号原名**：`__ZN26cceMonomerLibraryExceptionD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000003cf0dc	stp	x29, x30, [sp, #-0x10]!
00000000003cf0e0	mov	x29, sp
00000000003cf0e4	bl	__ZN26cceMonomerLibraryExceptionD2Ev
00000000003cf0e8	ldp	x29, x30, [sp], #0x10
00000000003cf0ec	b	0x889280 ; symbol stub for: __ZdlPv
```

