# 类反汇编规范：`CHotkeyCommand`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CHotkeyCommand::CHotkeyCommand(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 38 | Complex |
| `CHotkeyCommand::CHotkeyCommand(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `CHotkeyCommand::~CHotkeyCommand()` | 20 | Medium |
| `CHotkeyCommand::CHotkeyCommand(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) (.cold.1)` | 16 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CHotkeyCommand::CHotkeyCommand(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN14CHotkeyCommandC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_S8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：38 行

```asm
000000000037f03c	stp	x24, x23, [sp, #-0x40]!
000000000037f040	stp	x22, x21, [sp, #0x10]
000000000037f044	stp	x20, x19, [sp, #0x20]
000000000037f048	stp	x29, x30, [sp, #0x30]
000000000037f04c	add	x29, sp, #0x30
000000000037f050	mov	x22, x3
000000000037f054	mov	x23, x2
000000000037f058	mov	x19, x0
000000000037f05c	movi.2d	v0, #0000000000000000
000000000037f060	mov	x21, x0
000000000037f064	str	q0, [x21, #0x30]!
000000000037f068	str	xzr, [x0, #0x40]
000000000037f06c	stp	q0, q0, [x0, #0x10]
000000000037f070	add	x20, x0, #0x18
000000000037f074	str	q0, [x0]
000000000037f078	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000037f07c	mov	x0, x20
000000000037f080	mov	x1, x23
000000000037f084	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000037f088	mov	x0, x21
000000000037f08c	mov	x1, x22
000000000037f090	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000037f094	mov	x0, x19
000000000037f098	ldp	x29, x30, [sp, #0x30]
000000000037f09c	ldp	x20, x19, [sp, #0x20]
000000000037f0a0	ldp	x22, x21, [sp, #0x10]
000000000037f0a4	ldp	x24, x23, [sp], #0x40
000000000037f0a8	ret
000000000037f0ac	mov	x22, x0
000000000037f0b0	ldrsb	w8, [x19, #0x47]
000000000037f0b4	tbz	w8, #0x1f, 0x37f0c0
000000000037f0b8	ldr	x0, [x21]
000000000037f0bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037f0c0	mov	x0, x19
000000000037f0c4	mov	x1, x20
000000000037f0c8	bl	__ZN14CHotkeyCommandC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_S8_.cold.1
000000000037f0cc	mov	x0, x22
000000000037f0d0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CHotkeyCommand::~CHotkeyCommand()`

- **符号原名**：`__ZN14CHotkeyCommandD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
000000000038b2b8	stp	x20, x19, [sp, #-0x20]!
000000000038b2bc	stp	x29, x30, [sp, #0x10]
000000000038b2c0	add	x29, sp, #0x10
000000000038b2c4	mov	x19, x0
000000000038b2c8	ldrsb	w8, [x0, #0x47]
000000000038b2cc	tbz	w8, #0x1f, 0x38b2d8
000000000038b2d0	ldr	x0, [x19, #0x30]
000000000038b2d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000038b2d8	ldrsb	w8, [x19, #0x2f]
000000000038b2dc	tbz	w8, #0x1f, 0x38b2e8
000000000038b2e0	ldr	x0, [x19, #0x18]
000000000038b2e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000038b2e8	ldrsb	w8, [x19, #0x17]
000000000038b2ec	tbz	w8, #0x1f, 0x38b2f8
000000000038b2f0	ldr	x0, [x19]
000000000038b2f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000038b2f8	mov	x0, x19
000000000038b2fc	ldp	x29, x30, [sp, #0x10]
000000000038b300	ldp	x20, x19, [sp], #0x20
000000000038b304	ret
```

### `CHotkeyCommand::CHotkeyCommand(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) (.cold.1)`

- **符号原名**：`__ZN14CHotkeyCommandC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_S8_.cold.1`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000005723a8	stp	x20, x19, [sp, #-0x20]!
00000000005723ac	stp	x29, x30, [sp, #0x10]
00000000005723b0	add	x29, sp, #0x10
00000000005723b4	mov	x19, x0
00000000005723b8	ldrsb	w8, [x0, #0x2f]
00000000005723bc	tbz	w8, #0x1f, 0x5723c8
00000000005723c0	ldr	x0, [x1]
00000000005723c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000005723c8	ldrsb	w8, [x19, #0x17]
00000000005723cc	tbnz	w8, #0x1f, 0x5723dc
00000000005723d0	ldp	x29, x30, [sp, #0x10]
00000000005723d4	ldp	x20, x19, [sp], #0x20
00000000005723d8	ret
00000000005723dc	ldr	x0, [x19]
00000000005723e0	ldp	x29, x30, [sp, #0x10]
00000000005723e4	b	_OUTLINED_FUNCTION_0
```

