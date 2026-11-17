# 类反汇编规范：`csTimer`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase/CoreChemistry`
- **方法总数**：10

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `csTimer::~csTimer()` | 1 | Trivial/Inline |
| `csTimer::~csTimer()` | 1 | Trivial/Inline |
| `csTimer::MeasuringRealTime() const` | 2 | Trivial/Inline |
| `csTimer::MeasuringCpuTime() const` | 2 | Trivial/Inline |
| `csTimer::~csTimer()` | 1 | Trivial/Inline |
| `csTimer::~csTimer()` | 1 | Trivial/Inline |
| `csTimer::MeasuringRealTime() const` | 2 | Trivial/Inline |
| `csTimer::MeasuringCpuTime() const` | 2 | Trivial/Inline |
| `csTimer::Timeout::~Timeout()` | 1 | Trivial/Inline |
| `csTimer::Timeout::~Timeout()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `csTimer::Timeout::~Timeout()`

- **符号原名**：`__ZN7csTimer7TimeoutD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000103fc8	stp	x29, x30, [sp, #-0x10]!
0000000000103fcc	mov	x29, sp
0000000000103fd0	bl	0x888c80 ; symbol stub for: __ZNSt13runtime_errorD2Ev
0000000000103fd4	ldp	x29, x30, [sp], #0x10
0000000000103fd8	b	0x889280 ; symbol stub for: __ZdlPv
```

