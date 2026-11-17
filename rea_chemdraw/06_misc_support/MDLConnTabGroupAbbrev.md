# 类反汇编规范：`MDLConnTabGroupAbbrev`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLConnTabGroupAbbrev::MDLConnTabGroupAbbrev()` | 5 | Medium |
| `MDLConnTabGroupAbbrev::MDLConnTabGroupAbbrev()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLConnTabGroupAbbrev::MDLConnTabGroupAbbrev()`

- **符号原名**：`__ZN21MDLConnTabGroupAbbrevC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000059edb0	movi.2d	v0, #0xffffffffffffffff
000000000059edb4	str	d0, [x0]
000000000059edb8	stp	xzr, xzr, [x0, #0x10]
000000000059edbc	str	xzr, [x0, #0x8]
000000000059edc0	ret
```

### `MDLConnTabGroupAbbrev::MDLConnTabGroupAbbrev()`

- **符号原名**：`__ZN21MDLConnTabGroupAbbrevC1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000059edc4	movi.2d	v0, #0xffffffffffffffff
000000000059edc8	str	d0, [x0]
000000000059edcc	stp	xzr, xzr, [x0, #0x10]
000000000059edd0	str	xzr, [x0, #0x8]
000000000059edd4	ret
```

