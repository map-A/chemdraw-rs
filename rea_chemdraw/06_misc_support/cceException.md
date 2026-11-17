# 类反汇编规范：`cceException`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase/CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `cceException::~cceException()` | 1 | Trivial/Inline |
| `cceException::~cceException()` | 5 | Medium |
| `cceException::cceException(cceErrorCode)` | 1 | Trivial/Inline |
| `cceException::~cceException()` | 1 | Trivial/Inline |
| `cceException::cceException(cceErrorCode)` | 37 | Complex |
| `cceException::~cceException()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `cceException::cceException(cceErrorCode)`

- **符号原名**：`__ZN12cceExceptionC2E12cceErrorCode`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：37 行

```asm
00000000000f6c74	sub	sp, sp, #0x40
00000000000f6c78	stp	x20, x19, [sp, #0x20]
00000000000f6c7c	stp	x29, x30, [sp, #0x30]
00000000000f6c80	add	x29, sp, #0x30
00000000000f6c84	mov	x20, x1
00000000000f6c88	mov	x19, x0
00000000000f6c8c	mov	x8, sp
00000000000f6c90	bl	__Z14GetGErrorCodesv
00000000000f6c94	ldr	x8, [sp]
00000000000f6c98	mov	w9, #0x18
00000000000f6c9c	umaddl	x1, w20, w9, x8
00000000000f6ca0	ldrsb	w8, [x1, #0x17]
00000000000f6ca4	tbz	w8, #0x1f, 0xf6cac
00000000000f6ca8	ldr	x1, [x1]
00000000000f6cac	mov	x0, x19
00000000000f6cb0	bl	0x888c50 ; symbol stub for: __ZNSt13runtime_errorC2EPKc
00000000000f6cb4	mov	x8, sp
00000000000f6cb8	str	x8, [sp, #0x18]
00000000000f6cbc	add	x0, sp, #0x18
00000000000f6cc0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000000f6cc4	adrp	x8, 2249 ; 0x9bf000
00000000000f6cc8	add	x8, x8, #0x988
00000000000f6ccc	add	x8, x8, #0x10
00000000000f6cd0	str	x8, [x19]
00000000000f6cd4	str	w20, [x19, #0x10]
00000000000f6cd8	mov	x0, x19
00000000000f6cdc	ldp	x29, x30, [sp, #0x30]
00000000000f6ce0	ldp	x20, x19, [sp, #0x20]
00000000000f6ce4	add	sp, sp, #0x40
00000000000f6ce8	ret
00000000000f6cec	mov	x19, x0
00000000000f6cf0	mov	x8, sp
00000000000f6cf4	str	x8, [sp, #0x18]
00000000000f6cf8	add	x0, sp, #0x18
00000000000f6cfc	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000000f6d00	mov	x0, x19
00000000000f6d04	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceException::~cceException()`

- **符号原名**：`__ZN12cceExceptionD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000000d3db0	stp	x29, x30, [sp, #-0x10]!
00000000000d3db4	mov	x29, sp
00000000000d3db8	bl	0x575434 ; symbol stub for: __ZNSt13runtime_errorD2Ev
00000000000d3dbc	ldp	x29, x30, [sp], #0x10
00000000000d3dc0	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `cceException::~cceException()`

- **符号原名**：`__ZN12cceExceptionD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000000f6d08	stp	x29, x30, [sp, #-0x10]!
00000000000f6d0c	mov	x29, sp
00000000000f6d10	bl	0x888c80 ; symbol stub for: __ZNSt13runtime_errorD2Ev
00000000000f6d14	ldp	x29, x30, [sp], #0x10
00000000000f6d18	b	0x889280 ; symbol stub for: __ZdlPv
```

