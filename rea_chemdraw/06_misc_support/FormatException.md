# 类反汇编规范：`FormatException`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `FormatException::~FormatException()` | 1 | Trivial/Inline |
| `FormatException::FormatException(int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 28 | Medium |
| `FormatException::~FormatException()` | 5 | Medium |
| `FormatException::what() const` | 7 | Medium |
| `FormatException::~FormatException()` | 16 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `FormatException::FormatException(int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN15FormatExceptionC2EiRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
0000000000413c6c	stp	x20, x19, [sp, #-0x20]!
0000000000413c70	stp	x29, x30, [sp, #0x10]
0000000000413c74	add	x29, sp, #0x10
0000000000413c78	mov	x19, x0
0000000000413c7c	adrp	x8, 659 ; 0x6a6000
0000000000413c80	add	x8, x8, #0xd90
0000000000413c84	add	x8, x8, #0x10
0000000000413c88	str	x8, [x0]
0000000000413c8c	str	w1, [x0, #0x8]
0000000000413c90	add	x0, x0, #0x10
0000000000413c94	ldrsb	w8, [x2, #0x17]
0000000000413c98	tbnz	w8, #0x1f, 0x413cb0
0000000000413c9c	ldr	q0, [x2]
0000000000413ca0	ldr	x8, [x2, #0x10]
0000000000413ca4	str	x8, [x0, #0x10]
0000000000413ca8	str	q0, [x0]
0000000000413cac	b	0x413cb8
0000000000413cb0	ldp	x1, x2, [x2]
0000000000413cb4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000413cb8	mov	x0, x19
0000000000413cbc	ldp	x29, x30, [sp, #0x10]
0000000000413cc0	ldp	x20, x19, [sp], #0x20
0000000000413cc4	ret
0000000000413cc8	mov	x20, x0
0000000000413ccc	mov	x0, x19
0000000000413cd0	bl	0x575968 ; symbol stub for: __ZNSt9exceptionD2Ev
0000000000413cd4	mov	x0, x20
0000000000413cd8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FormatException::~FormatException()`

- **符号原名**：`__ZN15FormatExceptionD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
0000000000413d0c	stp	x20, x19, [sp, #-0x20]!
0000000000413d10	stp	x29, x30, [sp, #0x10]
0000000000413d14	add	x29, sp, #0x10
0000000000413d18	mov	x19, x0
0000000000413d1c	adrp	x8, 659 ; 0x6a6000
0000000000413d20	add	x8, x8, #0xd90
0000000000413d24	add	x8, x8, #0x10
0000000000413d28	str	x8, [x0]
0000000000413d2c	ldrsb	w8, [x0, #0x27]
0000000000413d30	tbz	w8, #0x1f, 0x413d3c
0000000000413d34	ldr	x0, [x19, #0x10]
0000000000413d38	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000413d3c	mov	x0, x19
0000000000413d40	ldp	x29, x30, [sp, #0x10]
0000000000413d44	ldp	x20, x19, [sp], #0x20
0000000000413d48	b	0x575968 ; symbol stub for: __ZNSt9exceptionD2Ev
```

### `FormatException::what() const`

- **符号原名**：`__ZNK15FormatException4whatEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
0000000000413cf0	mov	x8, x0
0000000000413cf4	add	x0, x0, #0x10
0000000000413cf8	ldrsb	w8, [x8, #0x27]
0000000000413cfc	tbnz	w8, #0x1f, 0x413d04
0000000000413d00	ret
0000000000413d04	ldr	x0, [x0]
0000000000413d08	ret
```

### `FormatException::~FormatException()`

- **符号原名**：`__ZN15FormatExceptionD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000413cdc	stp	x29, x30, [sp, #-0x10]!
0000000000413ce0	mov	x29, sp
0000000000413ce4	bl	__ZN15FormatExceptionD2Ev
0000000000413ce8	ldp	x29, x30, [sp], #0x10
0000000000413cec	b	0x5759a4 ; symbol stub for: __ZdlPv
```

