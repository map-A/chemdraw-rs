# 类反汇编规范：`SNFGCarboxylicAcidAnion`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNFGCarboxylicAcidAnion::GetSubstituentRootName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&, bool&) const` | 4 | Trivial/Inline |
| `SNFGCarboxylicAcidAnion::~SNFGCarboxylicAcidAnion()` | 1 | Trivial/Inline |
| `SNFGCarboxylicAcidAnion::~SNFGCarboxylicAcidAnion()` | 1 | Trivial/Inline |
| `SNFGCarboxylicAcidAnion::AllowedCharge(int, int) const` | 14 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNFGCarboxylicAcidAnion::AllowedCharge(int, int) const`

- **符号原名**：`__ZNK23SNFGCarboxylicAcidAnion13AllowedChargeEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
000000000066d8a4	stp	x20, x19, [sp, #-0x20]!
000000000066d8a8	stp	x29, x30, [sp, #0x10]
000000000066d8ac	add	x29, sp, #0x10
000000000066d8b0	mov	x19, x2
000000000066d8b4	mov	x20, x1
000000000066d8b8	bl	__Z15GetChalcogenSetv
000000000066d8bc	mov	x1, x20
000000000066d8c0	bl	__ZNK5ccSet5IsMemEi
000000000066d8c4	cmn	w19, #0x1
000000000066d8c8	cset	w8, eq
000000000066d8cc	and	w0, w8, w0
000000000066d8d0	ldp	x29, x30, [sp, #0x10]
000000000066d8d4	ldp	x20, x19, [sp], #0x20
000000000066d8d8	ret
```

