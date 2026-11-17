# 类反汇编规范：`ffBinaryError`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ffBinaryError::~ffBinaryError()` | 1 | Trivial/Inline |
| `ffBinaryError::~ffBinaryError()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ffBinaryError::~ffBinaryError()`

- **符号原名**：`__ZN13ffBinaryErrorD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000000a3c94	stp	x29, x30, [sp, #-0x10]!
00000000000a3c98	mov	x29, sp
00000000000a3c9c	bl	0x888c80 ; symbol stub for: __ZNSt13runtime_errorD2Ev
00000000000a3ca0	ldp	x29, x30, [sp], #0x10
00000000000a3ca4	b	0x889280 ; symbol stub for: __ZdlPv
```

