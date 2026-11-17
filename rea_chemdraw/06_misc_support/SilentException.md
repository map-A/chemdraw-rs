# 类反汇编规范：`SilentException`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SilentException::~SilentException()` | 1 | Trivial/Inline |
| `SilentException::~SilentException()` | 5 | Medium |
| `SilentException::what() const` | 3 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SilentException::~SilentException()`

- **符号原名**：`__ZN15SilentExceptionD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000001fb578	stp	x29, x30, [sp, #-0x10]!
00000000001fb57c	mov	x29, sp
00000000001fb580	bl	0x575968 ; symbol stub for: __ZNSt9exceptionD2Ev
00000000001fb584	ldp	x29, x30, [sp], #0x10
00000000001fb588	b	0x5759a4 ; symbol stub for: __ZdlPv
```

