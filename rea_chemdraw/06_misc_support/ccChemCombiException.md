# 类反汇编规范：`ccChemCombiException`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccChemCombiException::~ccChemCombiException()` | 1 | Trivial/Inline |
| `ccChemCombiException::~ccChemCombiException()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccChemCombiException::~ccChemCombiException()`

- **符号原名**：`__ZN20ccChemCombiExceptionD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000009cffc	stp	x29, x30, [sp, #-0x10]!
000000000009d000	mov	x29, sp
000000000009d004	bl	0x888c80 ; symbol stub for: __ZNSt13runtime_errorD2Ev
000000000009d008	ldp	x29, x30, [sp], #0x10
000000000009d00c	b	0x889280 ; symbol stub for: __ZdlPv
```

