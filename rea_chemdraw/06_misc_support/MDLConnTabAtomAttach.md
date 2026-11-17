# 类反汇编规范：`MDLConnTabAtomAttach`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLConnTabAtomAttach::MDLConnTabAtomAttach()` | 5 | Medium |
| `MDLConnTabAtomAttach::MDLConnTabAtomAttach()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLConnTabAtomAttach::MDLConnTabAtomAttach()`

- **符号原名**：`__ZN20MDLConnTabAtomAttachC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000059edf8	movi.2d	v0, #0xffffffffffffffff
000000000059edfc	str	d0, [x0]
000000000059ee00	stp	xzr, xzr, [x0, #0x10]
000000000059ee04	str	xzr, [x0, #0x8]
000000000059ee08	ret
```

### `MDLConnTabAtomAttach::MDLConnTabAtomAttach()`

- **符号原名**：`__ZN20MDLConnTabAtomAttachC1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000059ee0c	movi.2d	v0, #0xffffffffffffffff
000000000059ee10	str	d0, [x0]
000000000059ee14	stp	xzr, xzr, [x0, #0x10]
000000000059ee18	str	xzr, [x0, #0x8]
000000000059ee1c	ret
```

