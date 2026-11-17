# 类反汇编规范：`ccStructureMechanic_NoGui`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccStructureMechanic_NoGui::~ccStructureMechanic_NoGui()` | 1 | Trivial/Inline |
| `ccStructureMechanic_NoGui::~ccStructureMechanic_NoGui()` | 5 | Medium |
| `ccStructureMechanic_NoGui::FlashAtomsAndBonds(ccMoleculeOrReaction const&, ccSetPerMolecule const&, ccSetPerMolecule const&, int) const` | 2 | Trivial/Inline |
| `ccStructureMechanic_NoGui::FetchAndDisplayRecord() const` | 1 | Trivial/Inline |
| `ccStructureMechanic_NoGui::DisplayChangedRecord() const` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccStructureMechanic_NoGui::~ccStructureMechanic_NoGui()`

- **符号原名**：`__ZN25ccStructureMechanic_NoGuiD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000721b48	stp	x29, x30, [sp, #-0x10]!
0000000000721b4c	mov	x29, sp
0000000000721b50	bl	__ZN19ccStructureMechanicD2Ev
0000000000721b54	ldp	x29, x30, [sp], #0x10
0000000000721b58	b	0x889280 ; symbol stub for: __ZdlPv
```

