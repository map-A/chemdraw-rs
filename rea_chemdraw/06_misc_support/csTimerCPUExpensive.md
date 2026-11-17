# 类反汇编规范：`csTimerCPUExpensive`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `csTimerCPUExpensive::Reset()` | 15 | Medium |
| `csTimerCPUExpensive::~csTimerCPUExpensive()` | 1 | Trivial/Inline |
| `csTimerCPUExpensive::~csTimerCPUExpensive()` | 1 | Trivial/Inline |
| `csTimerCPUExpensive::MeasuringRealTime() const` | 2 | Trivial/Inline |
| `csTimerCPUExpensive::MeasuringCpuTime() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `csTimerCPUExpensive::Reset()`

- **符号原名**：`__ZN19csTimerCPUExpensive5ResetEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
000000000048d074	stp	x20, x19, [sp, #-0x20]!
000000000048d078	stp	x29, x30, [sp, #0x10]
000000000048d07c	add	x29, sp, #0x10
000000000048d080	mov	x19, x0
000000000048d084	ldr	x8, [x0]
000000000048d088	ldr	x8, [x8, #0x10]
000000000048d08c	blr	x8
000000000048d090	cbz	w0, 0x48d098
000000000048d094	bl	__Z16csGetRealTime_msv
000000000048d098	str	w0, [x19, #0x8]
000000000048d09c	bl	__Z16csGetRealTime_msv
000000000048d0a0	str	w0, [x19, #0xc]
000000000048d0a4	ldp	x29, x30, [sp, #0x10]
000000000048d0a8	ldp	x20, x19, [sp], #0x20
000000000048d0ac	ret
```

