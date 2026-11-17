# 类反汇编规范：`BondDrawerHydrogen`

- **所属子系统**：`01_rendering_geometry`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `BondDrawerHydrogen::BondDrawerHydrogen(CDBond const&)` | 8 | Medium |
| `BondDrawerHydrogen::BondDrawerHydrogen(CDBond const&)` | 8 | Medium |
| `BondDrawerHydrogen::GenerateBondPartsSelf(bool, bool) const` | 1 | Trivial/Inline |
| `BondDrawerHydrogen::~BondDrawerHydrogen()` | 1 | Trivial/Inline |
| `BondDrawerHydrogen::~BondDrawerHydrogen()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `BondDrawerHydrogen::BondDrawerHydrogen(CDBond const&)`

- **符号原名**：`__ZN18BondDrawerHydrogenC2ERK6CDBond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
0000000000393364	stp	x29, x30, [sp, #-0x10]!
0000000000393368	mov	x29, sp
000000000039336c	bl	__ZN10BondDrawerC2ERK6CDBond
0000000000393370	adrp	x8, 781 ; 0x6a0000
0000000000393374	add	x8, x8, #0xe10
0000000000393378	str	x8, [x0]
000000000039337c	ldp	x29, x30, [sp], #0x10
0000000000393380	ret
```

### `BondDrawerHydrogen::BondDrawerHydrogen(CDBond const&)`

- **符号原名**：`__ZN18BondDrawerHydrogenC1ERK6CDBond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
0000000000393384	stp	x29, x30, [sp, #-0x10]!
0000000000393388	mov	x29, sp
000000000039338c	bl	__ZN10BondDrawerC2ERK6CDBond
0000000000393390	adrp	x8, 781 ; 0x6a0000
0000000000393394	add	x8, x8, #0xe10
0000000000393398	str	x8, [x0]
000000000039339c	ldp	x29, x30, [sp], #0x10
00000000003933a0	ret
```

