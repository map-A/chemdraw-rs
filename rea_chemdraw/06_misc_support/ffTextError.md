# 类反汇编规范：`ffTextError`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase/CoreChemistry`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ffTextError::~ffTextError()` | 1 | Trivial/Inline |
| `ffTextError::ffTextError(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 33 | Complex |
| `ffTextError::~ffTextError()` | 5 | Medium |
| `ffTextError::~ffTextError()` | 16 | Medium |
| `ffTextError::~ffTextError()` | 1 | Trivial/Inline |
| `ffTextError::ffTextError(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 33 | Complex |
| `ffTextError::~ffTextError()` | 5 | Medium |
| `ffTextError::~ffTextError()` | 16 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ffTextError::ffTextError(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN11ffTextErrorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiS8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：33 行

```asm
0000000000482ec4	stp	x22, x21, [sp, #-0x30]!
0000000000482ec8	stp	x20, x19, [sp, #0x10]
0000000000482ecc	stp	x29, x30, [sp, #0x20]
0000000000482ed0	add	x29, sp, #0x20
0000000000482ed4	mov	x20, x3
0000000000482ed8	mov	x21, x2
0000000000482edc	mov	x19, x0
0000000000482ee0	bl	0x575410 ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000482ee4	adrp	x8, 551 ; 0x6a9000
0000000000482ee8	add	x8, x8, #0x518
0000000000482eec	add	x8, x8, #0x10
0000000000482ef0	str	x8, [x0]
0000000000482ef4	str	w21, [x0, #0x10]
0000000000482ef8	add	x0, x0, #0x18
0000000000482efc	ldrsb	w8, [x20, #0x17]
0000000000482f00	tbnz	w8, #0x1f, 0x482f18
0000000000482f04	ldr	q0, [x20]
0000000000482f08	ldr	x8, [x20, #0x10]
0000000000482f0c	str	x8, [x0, #0x10]
0000000000482f10	str	q0, [x0]
0000000000482f14	b	0x482f20
0000000000482f18	ldp	x1, x2, [x20]
0000000000482f1c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000482f20	mov	x0, x19
0000000000482f24	ldp	x29, x30, [sp, #0x20]
0000000000482f28	ldp	x20, x19, [sp, #0x10]
0000000000482f2c	ldp	x22, x21, [sp], #0x30
0000000000482f30	ret
0000000000482f34	mov	x20, x0
0000000000482f38	mov	x0, x19
0000000000482f3c	bl	0x575434 ; symbol stub for: __ZNSt13runtime_errorD2Ev
0000000000482f40	mov	x0, x20
0000000000482f44	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ffTextError::ffTextError(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN11ffTextErrorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiS8_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：33 行

```asm
000000000011c240	stp	x22, x21, [sp, #-0x30]!
000000000011c244	stp	x20, x19, [sp, #0x10]
000000000011c248	stp	x29, x30, [sp, #0x20]
000000000011c24c	add	x29, sp, #0x20
000000000011c250	mov	x20, x3
000000000011c254	mov	x21, x2
000000000011c258	mov	x19, x0
000000000011c25c	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000011c260	adrp	x8, 2212 ; 0x9c0000
000000000011c264	add	x8, x8, #0xae8
000000000011c268	add	x8, x8, #0x10
000000000011c26c	str	x8, [x0]
000000000011c270	str	w21, [x0, #0x10]
000000000011c274	add	x0, x0, #0x18
000000000011c278	ldrsb	w8, [x20, #0x17]
000000000011c27c	tbnz	w8, #0x1f, 0x11c294
000000000011c280	ldr	q0, [x20]
000000000011c284	ldr	x8, [x20, #0x10]
000000000011c288	str	x8, [x0, #0x10]
000000000011c28c	str	q0, [x0]
000000000011c290	b	0x11c29c
000000000011c294	ldp	x1, x2, [x20]
000000000011c298	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000011c29c	mov	x0, x19
000000000011c2a0	ldp	x29, x30, [sp, #0x20]
000000000011c2a4	ldp	x20, x19, [sp, #0x10]
000000000011c2a8	ldp	x22, x21, [sp], #0x30
000000000011c2ac	ret
000000000011c2b0	mov	x20, x0
000000000011c2b4	mov	x0, x19
000000000011c2b8	bl	0x888c80 ; symbol stub for: __ZNSt13runtime_errorD2Ev
000000000011c2bc	mov	x0, x20
000000000011c2c0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ffTextError::~ffTextError()`

- **符号原名**：`__ZN11ffTextErrorD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
0000000000482f5c	stp	x20, x19, [sp, #-0x20]!
0000000000482f60	stp	x29, x30, [sp, #0x10]
0000000000482f64	add	x29, sp, #0x10
0000000000482f68	mov	x19, x0
0000000000482f6c	adrp	x8, 551 ; 0x6a9000
0000000000482f70	add	x8, x8, #0x518
0000000000482f74	add	x8, x8, #0x10
0000000000482f78	str	x8, [x0]
0000000000482f7c	ldrsb	w8, [x0, #0x2f]
0000000000482f80	tbz	w8, #0x1f, 0x482f8c
0000000000482f84	ldr	x0, [x19, #0x18]
0000000000482f88	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000482f8c	mov	x0, x19
0000000000482f90	ldp	x29, x30, [sp, #0x10]
0000000000482f94	ldp	x20, x19, [sp], #0x20
0000000000482f98	b	0x575434 ; symbol stub for: __ZNSt13runtime_errorD2Ev
```

### `ffTextError::~ffTextError()`

- **符号原名**：`__ZN11ffTextErrorD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
000000000011c2d8	stp	x20, x19, [sp, #-0x20]!
000000000011c2dc	stp	x29, x30, [sp, #0x10]
000000000011c2e0	add	x29, sp, #0x10
000000000011c2e4	mov	x19, x0
000000000011c2e8	adrp	x8, 2212 ; 0x9c0000
000000000011c2ec	add	x8, x8, #0xae8
000000000011c2f0	add	x8, x8, #0x10
000000000011c2f4	str	x8, [x0]
000000000011c2f8	ldrsb	w8, [x0, #0x2f]
000000000011c2fc	tbz	w8, #0x1f, 0x11c308
000000000011c300	ldr	x0, [x19, #0x18]
000000000011c304	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011c308	mov	x0, x19
000000000011c30c	ldp	x29, x30, [sp, #0x10]
000000000011c310	ldp	x20, x19, [sp], #0x20
000000000011c314	b	0x888c80 ; symbol stub for: __ZNSt13runtime_errorD2Ev
```

### `ffTextError::~ffTextError()`

- **符号原名**：`__ZN11ffTextErrorD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000482f48	stp	x29, x30, [sp, #-0x10]!
0000000000482f4c	mov	x29, sp
0000000000482f50	bl	__ZN11ffTextErrorD2Ev
0000000000482f54	ldp	x29, x30, [sp], #0x10
0000000000482f58	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `ffTextError::~ffTextError()`

- **符号原名**：`__ZN11ffTextErrorD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000011c2c4	stp	x29, x30, [sp, #-0x10]!
000000000011c2c8	mov	x29, sp
000000000011c2cc	bl	__ZN11ffTextErrorD2Ev
000000000011c2d0	ldp	x29, x30, [sp], #0x10
000000000011c2d4	b	0x889280 ; symbol stub for: __ZdlPv
```

