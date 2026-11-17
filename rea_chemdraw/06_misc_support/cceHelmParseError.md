# 类反汇编规范：`cceHelmParseError`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `cceHelmParseError::~cceHelmParseError()` | 1 | Trivial/Inline |
| `cceHelmParseError::cceHelmParseError(char const*)` | 9 | Medium |
| `cceHelmParseError::~cceHelmParseError()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `cceHelmParseError::cceHelmParseError(char const*)`

- **符号原名**：`__ZN17cceHelmParseErrorC1EPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
000000000035a708	stp	x29, x30, [sp, #-0x10]!
000000000035a70c	mov	x29, sp
000000000035a710	bl	0x888c50 ; symbol stub for: __ZNSt13runtime_errorC2EPKc
000000000035a714	adrp	x8, 1644 ; 0x9c6000
000000000035a718	add	x8, x8, #0xa98
000000000035a71c	add	x8, x8, #0x10
000000000035a720	str	x8, [x0]
000000000035a724	ldp	x29, x30, [sp], #0x10
000000000035a728	ret
```

### `cceHelmParseError::~cceHelmParseError()`

- **符号原名**：`__ZN17cceHelmParseErrorD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000035e3fc	stp	x29, x30, [sp, #-0x10]!
000000000035e400	mov	x29, sp
000000000035e404	bl	0x888c80 ; symbol stub for: __ZNSt13runtime_errorD2Ev
000000000035e408	ldp	x29, x30, [sp], #0x10
000000000035e40c	b	0x889280 ; symbol stub for: __ZdlPv
```

