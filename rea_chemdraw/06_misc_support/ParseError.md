# 类反汇编规范：`ParseError`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ParseError::ParseError(char const*, ParseResult, int, int)` | 26 | Medium |
| `ParseError::~ParseError()` | 16 | Medium |
| `ParseError::~ParseError()` | 16 | Medium |
| `ParseError::ParseError(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned long, ParseResult, int, int)` | 33 | Complex |
| `ParseError::ParseError(ParseError const&)` | 27 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ParseError::ParseError(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned long, ParseResult, int, int)`

- **符号原名**：`__ZN10ParseErrorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEm11ParseResultii`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：33 行

```asm
000000000004c3ec	stp	x24, x23, [sp, #-0x40]!
000000000004c3f0	stp	x22, x21, [sp, #0x10]
000000000004c3f4	stp	x20, x19, [sp, #0x20]
000000000004c3f8	stp	x29, x30, [sp, #0x30]
000000000004c3fc	add	x29, sp, #0x30
000000000004c400	mov	x19, x5
000000000004c404	mov	x20, x4
000000000004c408	mov	x22, x3
000000000004c40c	mov	x23, x2
000000000004c410	mov	x21, x0
000000000004c414	adrp	x8, 1585 ; 0x67d000
000000000004c418	add	x8, x8, #0xd78
000000000004c41c	add	x8, x8, #0x10
000000000004c420	str	x8, [x0], #0x8
000000000004c424	ldrsb	w8, [x1, #0x17]
000000000004c428	tbnz	w8, #0x1f, 0x4c440
000000000004c42c	ldr	q0, [x1]
000000000004c430	ldr	x8, [x1, #0x10]
000000000004c434	str	x8, [x0, #0x10]
000000000004c438	str	q0, [x0]
000000000004c43c	b	0x4c44c
000000000004c440	ldp	x8, x2, [x1]
000000000004c444	mov	x1, x8
000000000004c448	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000004c44c	str	x23, [x21, #0x20]
000000000004c450	stp	w22, w20, [x21, #0x28]
000000000004c454	str	w19, [x21, #0x30]
000000000004c458	mov	x0, x21
000000000004c45c	ldp	x29, x30, [sp, #0x30]
000000000004c460	ldp	x20, x19, [sp, #0x20]
000000000004c464	ldp	x22, x21, [sp, #0x10]
000000000004c468	ldp	x24, x23, [sp], #0x40
000000000004c46c	ret
```

### `ParseError::ParseError(ParseError const&)`

- **符号原名**：`__ZN10ParseErrorC1ERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
0000000000309e2c	stp	x20, x19, [sp, #-0x20]!
0000000000309e30	stp	x29, x30, [sp, #0x10]
0000000000309e34	add	x29, sp, #0x10
0000000000309e38	mov	x20, x1
0000000000309e3c	mov	x19, x0
0000000000309e40	adrp	x8, 884 ; 0x67d000
0000000000309e44	add	x8, x8, #0xd78
0000000000309e48	add	x8, x8, #0x10
0000000000309e4c	str	x8, [x0], #0x8
0000000000309e50	ldrsb	w8, [x1, #0x1f]
0000000000309e54	tbnz	w8, #0x1f, 0x309e70
0000000000309e58	add	x8, x20, #0x8
0000000000309e5c	ldr	q0, [x8]
0000000000309e60	ldr	x8, [x8, #0x10]
0000000000309e64	str	x8, [x0, #0x10]
0000000000309e68	str	q0, [x0]
0000000000309e6c	b	0x309e78
0000000000309e70	ldp	x1, x2, [x20, #0x8]
0000000000309e74	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000309e78	ldr	q0, [x20, #0x20]
0000000000309e7c	ldr	w8, [x20, #0x30]
0000000000309e80	str	w8, [x19, #0x30]
0000000000309e84	str	q0, [x19, #0x20]
0000000000309e88	mov	x0, x19
0000000000309e8c	ldp	x29, x30, [sp, #0x10]
0000000000309e90	ldp	x20, x19, [sp], #0x20
0000000000309e94	ret
```

### `ParseError::ParseError(char const*, ParseResult, int, int)`

- **符号原名**：`__ZN10ParseErrorC1EPKc11ParseResultii`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：26 行

```asm
000000000004a84c	stp	x22, x21, [sp, #-0x30]!
000000000004a850	stp	x20, x19, [sp, #0x10]
000000000004a854	stp	x29, x30, [sp, #0x20]
000000000004a858	add	x29, sp, #0x20
000000000004a85c	mov	x19, x4
000000000004a860	mov	x20, x3
000000000004a864	mov	x21, x2
000000000004a868	mov	x22, x0
000000000004a86c	add	x0, x0, #0x8
000000000004a870	adrp	x8, 1587 ; 0x67d000
000000000004a874	add	x8, x8, #0xd78
000000000004a878	add	x8, x8, #0x10
000000000004a87c	str	x8, [x22]
000000000004a880	adrp	x8, 1482 ; 0x614000
000000000004a884	add	x8, x8, #0xcff ; literal pool for: ""
000000000004a888	cmp	x1, #0x0
000000000004a88c	csel	x1, x8, x1, eq
000000000004a890	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000004a894	str	xzr, [x22, #0x20]
000000000004a898	stp	w21, w20, [x22, #0x28]
000000000004a89c	str	w19, [x22, #0x30]
000000000004a8a0	mov	x0, x22
000000000004a8a4	ldp	x29, x30, [sp, #0x20]
000000000004a8a8	ldp	x20, x19, [sp, #0x10]
000000000004a8ac	ldp	x22, x21, [sp], #0x30
000000000004a8b0	ret
```

### `ParseError::~ParseError()`

- **符号原名**：`__ZN10ParseErrorD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
000000000004a8b4	stp	x20, x19, [sp, #-0x20]!
000000000004a8b8	stp	x29, x30, [sp, #0x10]
000000000004a8bc	add	x29, sp, #0x10
000000000004a8c0	mov	x19, x0
000000000004a8c4	adrp	x8, 1587 ; 0x67d000
000000000004a8c8	add	x8, x8, #0xd78
000000000004a8cc	add	x8, x8, #0x10
000000000004a8d0	str	x8, [x0]
000000000004a8d4	ldrsb	w8, [x0, #0x1f]
000000000004a8d8	tbz	w8, #0x1f, 0x4a8e4
000000000004a8dc	ldr	x0, [x19, #0x8]
000000000004a8e0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000004a8e4	mov	x0, x19
000000000004a8e8	ldp	x29, x30, [sp, #0x10]
000000000004a8ec	ldp	x20, x19, [sp], #0x20
000000000004a8f0	ret
```

### `ParseError::~ParseError()`

- **符号原名**：`__ZN10ParseErrorD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
000000000004c3ac	stp	x20, x19, [sp, #-0x20]!
000000000004c3b0	stp	x29, x30, [sp, #0x10]
000000000004c3b4	add	x29, sp, #0x10
000000000004c3b8	mov	x19, x0
000000000004c3bc	adrp	x8, 1585 ; 0x67d000
000000000004c3c0	add	x8, x8, #0xd78
000000000004c3c4	add	x8, x8, #0x10
000000000004c3c8	str	x8, [x0]
000000000004c3cc	ldrsb	w8, [x0, #0x1f]
000000000004c3d0	tbz	w8, #0x1f, 0x4c3dc
000000000004c3d4	ldr	x0, [x19, #0x8]
000000000004c3d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000004c3dc	mov	x0, x19
000000000004c3e0	ldp	x29, x30, [sp, #0x10]
000000000004c3e4	ldp	x20, x19, [sp], #0x20
000000000004c3e8	b	0x5759a4 ; symbol stub for: __ZdlPv
```

