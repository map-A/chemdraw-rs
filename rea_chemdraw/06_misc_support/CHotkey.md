# 类反汇编规范：`CHotkey`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CHotkey::CHotkey(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CHotkeyCommand*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 40 | Complex |
| `CHotkey::CHotkey(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CHotkeyCommand*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `CHotkey::GetObject() const` | 15 | Medium |
| `CHotkey::~CHotkey()` | 20 | Medium |
| `CHotkey::CHotkey(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CHotkeyCommand*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) (.cold.1)` | 16 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CHotkey::CHotkey(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CHotkeyCommand*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN7CHotkeyC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEP14CHotkeyCommandS8_S8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
000000000037f0d8	stp	x24, x23, [sp, #-0x40]!
000000000037f0dc	stp	x22, x21, [sp, #0x10]
000000000037f0e0	stp	x20, x19, [sp, #0x20]
000000000037f0e4	stp	x29, x30, [sp, #0x30]
000000000037f0e8	add	x29, sp, #0x30
000000000037f0ec	mov	x22, x4
000000000037f0f0	mov	x23, x3
000000000037f0f4	mov	x24, x2
000000000037f0f8	mov	x19, x0
000000000037f0fc	movi.2d	v0, #0000000000000000
000000000037f100	mov	x21, x0
000000000037f104	str	q0, [x21, #0x30]!
000000000037f108	str	xzr, [x0, #0x40]
000000000037f10c	stp	q0, q0, [x0, #0x10]
000000000037f110	add	x20, x0, #0x18
000000000037f114	str	q0, [x0]
000000000037f118	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000037f11c	str	x24, [x19, #0x48]
000000000037f120	mov	x0, x20
000000000037f124	mov	x1, x23
000000000037f128	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000037f12c	mov	x0, x21
000000000037f130	mov	x1, x22
000000000037f134	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000037f138	mov	x0, x19
000000000037f13c	ldp	x29, x30, [sp, #0x30]
000000000037f140	ldp	x20, x19, [sp, #0x20]
000000000037f144	ldp	x22, x21, [sp, #0x10]
000000000037f148	ldp	x24, x23, [sp], #0x40
000000000037f14c	ret
000000000037f150	mov	x22, x0
000000000037f154	ldrsb	w8, [x19, #0x47]
000000000037f158	tbz	w8, #0x1f, 0x37f164
000000000037f15c	ldr	x0, [x21]
000000000037f160	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037f164	mov	x0, x19
000000000037f168	mov	x1, x20
000000000037f16c	bl	__ZN7CHotkeyC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEP14CHotkeyCommandS8_S8_.cold.1
000000000037f170	mov	x0, x22
000000000037f174	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CHotkey::~CHotkey()`

- **符号原名**：`__ZN7CHotkeyD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
000000000038b268	stp	x20, x19, [sp, #-0x20]!
000000000038b26c	stp	x29, x30, [sp, #0x10]
000000000038b270	add	x29, sp, #0x10
000000000038b274	mov	x19, x0
000000000038b278	ldrsb	w8, [x0, #0x47]
000000000038b27c	tbz	w8, #0x1f, 0x38b288
000000000038b280	ldr	x0, [x19, #0x30]
000000000038b284	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000038b288	ldrsb	w8, [x19, #0x2f]
000000000038b28c	tbz	w8, #0x1f, 0x38b298
000000000038b290	ldr	x0, [x19, #0x18]
000000000038b294	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000038b298	ldrsb	w8, [x19, #0x17]
000000000038b29c	tbz	w8, #0x1f, 0x38b2a8
000000000038b2a0	ldr	x0, [x19]
000000000038b2a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000038b2a8	mov	x0, x19
000000000038b2ac	ldp	x29, x30, [sp, #0x10]
000000000038b2b0	ldp	x20, x19, [sp], #0x20
000000000038b2b4	ret
```

### `CHotkey::CHotkey(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CHotkeyCommand*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) (.cold.1)`

- **符号原名**：`__ZN7CHotkeyC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEP14CHotkeyCommandS8_S8_.cold.1`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000005723e8	stp	x20, x19, [sp, #-0x20]!
00000000005723ec	stp	x29, x30, [sp, #0x10]
00000000005723f0	add	x29, sp, #0x10
00000000005723f4	mov	x19, x0
00000000005723f8	ldrsb	w8, [x0, #0x2f]
00000000005723fc	tbz	w8, #0x1f, 0x572408
0000000000572400	ldr	x0, [x1]
0000000000572404	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000572408	ldrsb	w8, [x19, #0x17]
000000000057240c	tbnz	w8, #0x1f, 0x57241c
0000000000572410	ldp	x29, x30, [sp, #0x10]
0000000000572414	ldp	x20, x19, [sp], #0x20
0000000000572418	ret
000000000057241c	ldr	x0, [x19]
0000000000572420	ldp	x29, x30, [sp, #0x10]
0000000000572424	b	_OUTLINED_FUNCTION_0
```

### `CHotkey::GetObject() const`

- **符号原名**：`__ZNK7CHotkey9GetObjectEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
000000000037f17c	ldr	x9, [x0, #0x48]
000000000037f180	cbz	x9, 0x37f1a0
000000000037f184	ldrsb	w10, [x9, #0x2f]
000000000037f188	tbnz	w10, #0x1f, 0x37f1ac
000000000037f18c	ldr	q0, [x9, #0x18]!
000000000037f190	ldr	x9, [x9, #0x10]
000000000037f194	str	x9, [x8, #0x10]
000000000037f198	str	q0, [x8]
000000000037f19c	ret
000000000037f1a0	stp	xzr, xzr, [x8]
000000000037f1a4	str	xzr, [x8, #0x10]
000000000037f1a8	ret
000000000037f1ac	ldp	x1, x2, [x9, #0x18]
000000000037f1b0	mov	x0, x8
000000000037f1b4	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
```

