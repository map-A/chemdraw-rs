# 类反汇编规范：`MolDBException`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MolDBException::MolDBException(int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int)` | 1 | Trivial/Inline |
| `MolDBException::~MolDBException()` | 1 | Trivial/Inline |
| `MolDBException::MolDBException(int, char const*, int)` | 22 | Medium |
| `MolDBException::MolDBException(int, char const*, int)` | 22 | Medium |
| `MolDBException::MolDBException(int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int)` | 25 | Medium |
| `MolDBException::ReportError()` | 45 | Complex |
| `MolDBException::~MolDBException()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MolDBException::ReportError()`

- **符号原名**：`__ZN14MolDBException11ReportErrorEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：45 行

```asm
000000000063ec88	stp	x20, x19, [sp, #-0x20]!
000000000063ec8c	stp	x29, x30, [sp, #0x10]
000000000063ec90	add	x29, sp, #0x10
000000000063ec94	ldr	w8, [x0, #0x18]
000000000063ec98	cmp	w8, #0xb7c
000000000063ec9c	b.eq	0x63ece8
000000000063eca0	mov	x19, x0
000000000063eca4	ldr	x8, [x0]
000000000063eca8	ldr	x8, [x8, #0x10]
000000000063ecac	blr	x8
000000000063ecb0	cbz	x0, 0x63ece8
000000000063ecb4	ldr	x8, [x19]
000000000063ecb8	ldr	x8, [x8, #0x10]
000000000063ecbc	mov	x0, x19
000000000063ecc0	blr	x8
000000000063ecc4	ldrb	w8, [x0]
000000000063ecc8	cbz	w8, 0x63ece8
000000000063eccc	ldr	x0, [x19, #0x10]
000000000063ecd0	mov	w1, #0x12
000000000063ecd4	mov	w2, #0x10
000000000063ecd8	mov	x3, #0x0
000000000063ecdc	bl	__ZN5ccErr5AlertEj10ccFlowTypePb
000000000063ece0	cmp	w0, #0x1
000000000063ece4	b.eq	0x63ecf4
000000000063ece8	ldp	x29, x30, [sp, #0x10]
000000000063ecec	ldp	x20, x19, [sp], #0x20
000000000063ecf0	ret
000000000063ecf4	ldr	x20, [x19, #0x10]
000000000063ecf8	str	xzr, [x19, #0x10]
000000000063ecfc	mov	w0, #0x18
000000000063ed00	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000063ed04	mov	x19, x0
000000000063ed08	mov	x1, x20
000000000063ed0c	bl	__ZN6ccErr2C1EP5ccErr
000000000063ed10	adrp	x1, 870 ; 0x9a4000
000000000063ed14	ldr	x1, [x1, #0x928]
000000000063ed18	adrp	x2, -810 ; 0x314000
000000000063ed1c	add	x2, x2, #0x948
000000000063ed20	mov	x0, x19
000000000063ed24	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000063ed28	mov	x20, x0
000000000063ed2c	mov	x0, x19
000000000063ed30	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000063ed34	mov	x0, x20
000000000063ed38	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolDBException::MolDBException(int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int)`

- **符号原名**：`__ZN14MolDBExceptionC2EiRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
000000000063ec24	stp	x20, x19, [sp, #-0x20]!
000000000063ec28	stp	x29, x30, [sp, #0x10]
000000000063ec2c	add	x29, sp, #0x10
000000000063ec30	mov	x19, x1
000000000063ec34	mov	x20, x0
000000000063ec38	ldrsb	w8, [x2, #0x17]
000000000063ec3c	ldr	x9, [x2]
000000000063ec40	cmp	w8, #0x0
000000000063ec44	csel	x1, x9, x2, lt
000000000063ec48	mov	x0, x19
000000000063ec4c	mov	x2, x3
000000000063ec50	bl	__ZL9MakeErroriPKci
000000000063ec54	mov	x1, x0
000000000063ec58	mov	x0, x20
000000000063ec5c	bl	__ZN6ccErr2C2EP5ccErr
000000000063ec60	adrp	x8, 912 ; 0x9ce000
000000000063ec64	add	x8, x8, #0xb28
000000000063ec68	add	x8, x8, #0x10
000000000063ec6c	str	x8, [x20]
000000000063ec70	str	w19, [x20, #0x18]
000000000063ec74	ldr	x8, [x20, #0x10]
000000000063ec78	str	w19, [x8, #0x48]
000000000063ec7c	ldp	x29, x30, [sp, #0x10]
000000000063ec80	ldp	x20, x19, [sp], #0x20
000000000063ec84	ret
```

### `MolDBException::MolDBException(int, char const*, int)`

- **符号原名**：`__ZN14MolDBExceptionC2EiPKci`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
000000000063ea48	stp	x20, x19, [sp, #-0x20]!
000000000063ea4c	stp	x29, x30, [sp, #0x10]
000000000063ea50	add	x29, sp, #0x10
000000000063ea54	mov	x19, x1
000000000063ea58	mov	x20, x0
000000000063ea5c	mov	x0, x1
000000000063ea60	mov	x1, x2
000000000063ea64	mov	x2, x3
000000000063ea68	bl	__ZL9MakeErroriPKci
000000000063ea6c	mov	x1, x0
000000000063ea70	mov	x0, x20
000000000063ea74	bl	__ZN6ccErr2C2EP5ccErr
000000000063ea78	adrp	x8, 912 ; 0x9ce000
000000000063ea7c	add	x8, x8, #0xb28
000000000063ea80	add	x8, x8, #0x10
000000000063ea84	str	x8, [x20]
000000000063ea88	str	w19, [x20, #0x18]
000000000063ea8c	ldr	x8, [x20, #0x10]
000000000063ea90	str	w19, [x8, #0x48]
000000000063ea94	ldp	x29, x30, [sp, #0x10]
000000000063ea98	ldp	x20, x19, [sp], #0x20
000000000063ea9c	ret
```

### `MolDBException::MolDBException(int, char const*, int)`

- **符号原名**：`__ZN14MolDBExceptionC1EiPKci`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
000000000063ebcc	stp	x20, x19, [sp, #-0x20]!
000000000063ebd0	stp	x29, x30, [sp, #0x10]
000000000063ebd4	add	x29, sp, #0x10
000000000063ebd8	mov	x19, x1
000000000063ebdc	mov	x20, x0
000000000063ebe0	mov	x0, x1
000000000063ebe4	mov	x1, x2
000000000063ebe8	mov	x2, x3
000000000063ebec	bl	__ZL9MakeErroriPKci
000000000063ebf0	mov	x1, x0
000000000063ebf4	mov	x0, x20
000000000063ebf8	bl	__ZN6ccErr2C2EP5ccErr
000000000063ebfc	adrp	x8, 912 ; 0x9ce000
000000000063ec00	add	x8, x8, #0xb28
000000000063ec04	add	x8, x8, #0x10
000000000063ec08	str	x8, [x20]
000000000063ec0c	str	w19, [x20, #0x18]
000000000063ec10	ldr	x8, [x20, #0x10]
000000000063ec14	str	w19, [x8, #0x48]
000000000063ec18	ldp	x29, x30, [sp, #0x10]
000000000063ec1c	ldp	x20, x19, [sp], #0x20
000000000063ec20	ret
```

### `MolDBException::~MolDBException()`

- **符号原名**：`__ZN14MolDBExceptionD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000063ef9c	stp	x29, x30, [sp, #-0x10]!
000000000063efa0	mov	x29, sp
000000000063efa4	bl	__ZN6ccErr2D2Ev
000000000063efa8	ldp	x29, x30, [sp], #0x10
000000000063efac	b	0x889280 ; symbol stub for: __ZdlPv
```

