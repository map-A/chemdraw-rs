# 类反汇编规范：`SNFGCarbonAcidAnion`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNFGCarbonAcidAnion::~SNFGCarbonAcidAnion()` | 1 | Trivial/Inline |
| `SNFGCarbonAcidAnion::~SNFGCarbonAcidAnion()` | 1 | Trivial/Inline |
| `SNFGCarbonAcidAnion::AllowedCharge(int, int) const` | 14 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNFGCarbonAcidAnion::AllowedCharge(int, int) const`

- **符号原名**：`__ZNK19SNFGCarbonAcidAnion13AllowedChargeEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
000000000066dbb8	stp	x20, x19, [sp, #-0x20]!
000000000066dbbc	stp	x29, x30, [sp, #0x10]
000000000066dbc0	add	x29, sp, #0x10
000000000066dbc4	mov	x19, x2
000000000066dbc8	mov	x20, x1
000000000066dbcc	bl	__Z15GetChalcogenSetv
000000000066dbd0	mov	x1, x20
000000000066dbd4	bl	__ZNK5ccSet5IsMemEi
000000000066dbd8	cmn	w19, #0x1
000000000066dbdc	cset	w8, eq
000000000066dbe0	and	w0, w8, w0
000000000066dbe4	ldp	x29, x30, [sp, #0x10]
000000000066dbe8	ldp	x20, x19, [sp], #0x20
000000000066dbec	ret
```

