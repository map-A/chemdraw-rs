# 类反汇编规范：`BondDrawerSingleSolid`

- **所属子系统**：`01_rendering_geometry`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `BondDrawerSingleSolid::BondDrawerSingleSolid(CDBond const&)` | 8 | Medium |
| `BondDrawerSingleSolid::BondDrawerSingleSolid(CDBond const&)` | 8 | Medium |
| `BondDrawerSingleSolid::GenerateBondPartsSelf(bool, bool) const` | 1 | Trivial/Inline |
| `BondDrawerSingleSolid::~BondDrawerSingleSolid()` | 1 | Trivial/Inline |
| `BondDrawerSingleSolid::~BondDrawerSingleSolid()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `BondDrawerSingleSolid::BondDrawerSingleSolid(CDBond const&)`

- **符号原名**：`__ZN21BondDrawerSingleSolidC2ERK6CDBond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
000000000049dfcc	stp	x29, x30, [sp, #-0x10]!
000000000049dfd0	mov	x29, sp
000000000049dfd4	bl	__ZN10BondDrawerC2ERK6CDBond
000000000049dfd8	adrp	x8, 525 ; 0x6aa000
000000000049dfdc	add	x8, x8, #0x928
000000000049dfe0	str	x8, [x0]
000000000049dfe4	ldp	x29, x30, [sp], #0x10
000000000049dfe8	ret
```

### `BondDrawerSingleSolid::BondDrawerSingleSolid(CDBond const&)`

- **符号原名**：`__ZN21BondDrawerSingleSolidC1ERK6CDBond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
000000000049dfec	stp	x29, x30, [sp, #-0x10]!
000000000049dff0	mov	x29, sp
000000000049dff4	bl	__ZN10BondDrawerC2ERK6CDBond
000000000049dff8	adrp	x8, 525 ; 0x6aa000
000000000049dffc	add	x8, x8, #0x928
000000000049e000	str	x8, [x0]
000000000049e004	ldp	x29, x30, [sp], #0x10
000000000049e008	ret
```

