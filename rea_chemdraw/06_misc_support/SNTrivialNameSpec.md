# 类反汇编规范：`SNTrivialNameSpec`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNTrivialNameSpec::SNTrivialNameSpec(SNTrivialNameSpec const&)` | 75 | Complex |
| `SNTrivialNameSpec::~SNTrivialNameSpec()` | 24 | Medium |
| `SNTrivialNameSpec::~SNTrivialNameSpec()` | 1 | Trivial/Inline |
| `SNTrivialNameSpec::~SNTrivialNameSpec()` | 5 | Medium |
| `SNTrivialNameSpec::SNTrivialNameSpec(SNQueryGroupConfig const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool const&, bool const&, bool const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 80 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNTrivialNameSpec::SNTrivialNameSpec(SNQueryGroupConfig const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool const&, bool const&, bool const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN17SNTrivialNameSpecC2ERK18SNQueryGroupConfigRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEERKbSD_SD_SB_SB_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：80 行

```asm
0000000000326eb4	stp	x26, x25, [sp, #-0x50]!
0000000000326eb8	stp	x24, x23, [sp, #0x10]
0000000000326ebc	stp	x22, x21, [sp, #0x20]
0000000000326ec0	stp	x20, x19, [sp, #0x30]
0000000000326ec4	stp	x29, x30, [sp, #0x40]
0000000000326ec8	add	x29, sp, #0x40
0000000000326ecc	mov	x23, x7
0000000000326ed0	mov	x22, x6
0000000000326ed4	mov	x20, x5
0000000000326ed8	mov	x24, x4
0000000000326edc	mov	x25, x3
0000000000326ee0	mov	x21, x2
0000000000326ee4	mov	x19, x0
0000000000326ee8	bl	__ZN18SNQueryGroupConfigC2ERKS_
0000000000326eec	adrp	x8, 1692 ; 0x9c2000
0000000000326ef0	add	x8, x8, #0x850
0000000000326ef4	add	x8, x8, #0x10
0000000000326ef8	str	x8, [x0]
0000000000326efc	ldrb	w8, [x20]
0000000000326f00	strb	w8, [x0, #0x688]
0000000000326f04	ldrb	w8, [x25]
0000000000326f08	strb	w8, [x0, #0x689]
0000000000326f0c	ldrb	w8, [x24]
0000000000326f10	strb	w8, [x0, #0x68a]
0000000000326f14	add	x20, x0, #0x690
0000000000326f18	ldrsb	w8, [x23, #0x17]
0000000000326f1c	tbnz	w8, #0x1f, 0x326f34
0000000000326f20	ldr	q0, [x23]
0000000000326f24	ldr	x8, [x23, #0x10]
0000000000326f28	str	x8, [x20, #0x10]
0000000000326f2c	str	q0, [x20]
0000000000326f30	b	0x326f40
0000000000326f34	ldp	x1, x2, [x23]
0000000000326f38	mov	x0, x20
0000000000326f3c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000326f40	add	x23, x19, #0x6a8
0000000000326f44	ldrsb	w8, [x22, #0x17]
0000000000326f48	tbnz	w8, #0x1f, 0x326f60
0000000000326f4c	ldr	q0, [x22]
0000000000326f50	ldr	x8, [x22, #0x10]
0000000000326f54	str	x8, [x23, #0x10]
0000000000326f58	str	q0, [x23]
0000000000326f5c	b	0x326f6c
0000000000326f60	ldp	x1, x2, [x22]
0000000000326f64	mov	x0, x23
0000000000326f68	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000326f6c	add	x0, x19, #0x6c0
0000000000326f70	ldrsb	w8, [x21, #0x17]
0000000000326f74	tbnz	w8, #0x1f, 0x326f8c
0000000000326f78	ldr	q0, [x21]
0000000000326f7c	ldr	x8, [x21, #0x10]
0000000000326f80	str	x8, [x0, #0x10]
0000000000326f84	str	q0, [x0]
0000000000326f88	b	0x326f94
0000000000326f8c	ldp	x1, x2, [x21]
0000000000326f90	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000326f94	mov	x0, x19
0000000000326f98	ldp	x29, x30, [sp, #0x40]
0000000000326f9c	ldp	x20, x19, [sp, #0x30]
0000000000326fa0	ldp	x22, x21, [sp, #0x20]
0000000000326fa4	ldp	x24, x23, [sp, #0x10]
0000000000326fa8	ldp	x26, x25, [sp], #0x50
0000000000326fac	ret
0000000000326fb0	mov	x21, x0
0000000000326fb4	ldrsb	w8, [x19, #0x6bf]
0000000000326fb8	tbz	w8, #0x1f, 0x326fcc
0000000000326fbc	ldr	x0, [x23]
0000000000326fc0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000326fc4	b	0x326fcc
0000000000326fc8	mov	x21, x0
0000000000326fcc	ldrsb	w8, [x19, #0x6a7]
0000000000326fd0	tbz	w8, #0x1f, 0x326fe4
0000000000326fd4	ldr	x0, [x20]
0000000000326fd8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000326fdc	b	0x326fe4
0000000000326fe0	mov	x21, x0
0000000000326fe4	mov	x0, x19
0000000000326fe8	bl	__ZN18SNQueryGroupConfigD2Ev
0000000000326fec	mov	x0, x21
0000000000326ff0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNTrivialNameSpec::SNTrivialNameSpec(SNTrivialNameSpec const&)`

- **符号原名**：`__ZN17SNTrivialNameSpecC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：75 行

```asm
00000000001cf984	stp	x22, x21, [sp, #-0x30]!
00000000001cf988	stp	x20, x19, [sp, #0x10]
00000000001cf98c	stp	x29, x30, [sp, #0x20]
00000000001cf990	add	x29, sp, #0x20
00000000001cf994	mov	x21, x1
00000000001cf998	mov	x19, x0
00000000001cf99c	bl	__ZN18SNQueryGroupConfigC2ERKS_
00000000001cf9a0	adrp	x8, 2035 ; 0x9c2000
00000000001cf9a4	add	x8, x8, #0x850
00000000001cf9a8	add	x8, x8, #0x10
00000000001cf9ac	str	x8, [x0]
00000000001cf9b0	ldrh	w8, [x21, #0x688]
00000000001cf9b4	ldrb	w9, [x21, #0x68a]
00000000001cf9b8	strb	w9, [x0, #0x68a]
00000000001cf9bc	strh	w8, [x0, #0x688]
00000000001cf9c0	add	x20, x0, #0x690
00000000001cf9c4	ldrsb	w8, [x21, #0x6a7]
00000000001cf9c8	tbnz	w8, #0x1f, 0x1cf9e4
00000000001cf9cc	add	x8, x21, #0x690
00000000001cf9d0	ldr	q0, [x8]
00000000001cf9d4	ldr	x8, [x8, #0x10]
00000000001cf9d8	str	x8, [x20, #0x10]
00000000001cf9dc	str	q0, [x20]
00000000001cf9e0	b	0x1cf9f4
00000000001cf9e4	ldr	x1, [x21, #0x690]
00000000001cf9e8	ldr	x2, [x21, #0x698]
00000000001cf9ec	mov	x0, x20
00000000001cf9f0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001cf9f4	add	x22, x19, #0x6a8
00000000001cf9f8	ldrsb	w8, [x21, #0x6bf]
00000000001cf9fc	tbnz	w8, #0x1f, 0x1cfa18
00000000001cfa00	add	x8, x21, #0x6a8
00000000001cfa04	ldr	q0, [x8]
00000000001cfa08	ldr	x8, [x8, #0x10]
00000000001cfa0c	str	x8, [x22, #0x10]
00000000001cfa10	str	q0, [x22]
00000000001cfa14	b	0x1cfa28
00000000001cfa18	ldr	x1, [x21, #0x6a8]
00000000001cfa1c	ldr	x2, [x21, #0x6b0]
00000000001cfa20	mov	x0, x22
00000000001cfa24	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001cfa28	add	x0, x19, #0x6c0
00000000001cfa2c	ldrsb	w8, [x21, #0x6d7]
00000000001cfa30	tbnz	w8, #0x1f, 0x1cfa4c
00000000001cfa34	add	x8, x21, #0x6c0
00000000001cfa38	ldr	q0, [x8]
00000000001cfa3c	ldr	x8, [x8, #0x10]
00000000001cfa40	str	x8, [x0, #0x10]
00000000001cfa44	str	q0, [x0]
00000000001cfa48	b	0x1cfa58
00000000001cfa4c	ldr	x1, [x21, #0x6c0]
00000000001cfa50	ldr	x2, [x21, #0x6c8]
00000000001cfa54	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001cfa58	mov	x0, x19
00000000001cfa5c	ldp	x29, x30, [sp, #0x20]
00000000001cfa60	ldp	x20, x19, [sp, #0x10]
00000000001cfa64	ldp	x22, x21, [sp], #0x30
00000000001cfa68	ret
00000000001cfa6c	mov	x21, x0
00000000001cfa70	ldrsb	w8, [x19, #0x6bf]
00000000001cfa74	tbz	w8, #0x1f, 0x1cfa88
00000000001cfa78	ldr	x0, [x22]
00000000001cfa7c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001cfa80	b	0x1cfa88
00000000001cfa84	mov	x21, x0
00000000001cfa88	ldrsb	w8, [x19, #0x6a7]
00000000001cfa8c	tbz	w8, #0x1f, 0x1cfaa0
00000000001cfa90	ldr	x0, [x20]
00000000001cfa94	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001cfa98	b	0x1cfaa0
00000000001cfa9c	mov	x21, x0
00000000001cfaa0	mov	x0, x19
00000000001cfaa4	bl	__ZN18SNQueryGroupConfigD2Ev
00000000001cfaa8	mov	x0, x21
00000000001cfaac	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNTrivialNameSpec::~SNTrivialNameSpec()`

- **符号原名**：`__ZN17SNTrivialNameSpecD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
00000000001cfc88	stp	x20, x19, [sp, #-0x20]!
00000000001cfc8c	stp	x29, x30, [sp, #0x10]
00000000001cfc90	add	x29, sp, #0x10
00000000001cfc94	mov	x19, x0
00000000001cfc98	adrp	x8, 2035 ; 0x9c2000
00000000001cfc9c	add	x8, x8, #0x850
00000000001cfca0	add	x8, x8, #0x10
00000000001cfca4	str	x8, [x0]
00000000001cfca8	ldrsb	w8, [x0, #0x6d7]
00000000001cfcac	tbz	w8, #0x1f, 0x1cfcb8
00000000001cfcb0	ldr	x0, [x19, #0x6c0]
00000000001cfcb4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001cfcb8	ldrsb	w8, [x19, #0x6bf]
00000000001cfcbc	tbz	w8, #0x1f, 0x1cfcc8
00000000001cfcc0	ldr	x0, [x19, #0x6a8]
00000000001cfcc4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001cfcc8	ldrsb	w8, [x19, #0x6a7]
00000000001cfccc	tbz	w8, #0x1f, 0x1cfcd8
00000000001cfcd0	ldr	x0, [x19, #0x690]
00000000001cfcd4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001cfcd8	mov	x0, x19
00000000001cfcdc	ldp	x29, x30, [sp, #0x10]
00000000001cfce0	ldp	x20, x19, [sp], #0x20
00000000001cfce4	b	__ZN18SNQueryGroupConfigD2Ev
```

### `SNTrivialNameSpec::~SNTrivialNameSpec()`

- **符号原名**：`__ZN17SNTrivialNameSpecD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000001cffc8	stp	x29, x30, [sp, #-0x10]!
00000000001cffcc	mov	x29, sp
00000000001cffd0	bl	__ZN17SNTrivialNameSpecD2Ev
00000000001cffd4	ldp	x29, x30, [sp], #0x10
00000000001cffd8	b	0x889280 ; symbol stub for: __ZdlPv
```

