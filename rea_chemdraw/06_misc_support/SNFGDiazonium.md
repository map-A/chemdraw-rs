# 类反汇编规范：`SNFGDiazonium`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNFGDiazonium::~SNFGDiazonium()` | 1 | Trivial/Inline |
| `SNFGDiazonium::~SNFGDiazonium()` | 1 | Trivial/Inline |
| `SNFGDiazonium::AlwaysUseKisPrefixes(SNNamedObject const&) const` | 2 | Trivial/Inline |
| `SNFGDiazonium::AllowedCharge(int, int) const` | 4 | Trivial/Inline |
| `SNFGDiazonium::GetParentSuffixName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 4 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

