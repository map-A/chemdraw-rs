# 类反汇编规范：`Coupling`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `Coupling::Coupling()` | 6 | Medium |
| `Coupling::Coupling()` | 6 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `Coupling::Coupling()`

- **符号原名**：`__ZN8CouplingC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
000000000037a5c8	movi.2d	v0, #0000000000000000
000000000037a5cc	stur	q0, [x0, #0x8]
000000000037a5d0	stur	q0, [x0, #0x18]
000000000037a5d4	mov	w8, #-0x1
000000000037a5d8	str	w8, [x0]
000000000037a5dc	ret
```

### `Coupling::Coupling()`

- **符号原名**：`__ZN8CouplingC1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
000000000037a5e0	movi.2d	v0, #0000000000000000
000000000037a5e4	stur	q0, [x0, #0x8]
000000000037a5e8	stur	q0, [x0, #0x18]
000000000037a5ec	mov	w8, #-0x1
000000000037a5f0	str	w8, [x0]
000000000037a5f4	ret
```

