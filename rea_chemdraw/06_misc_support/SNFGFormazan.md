# 类反汇编规范：`SNFGFormazan`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNFGFormazan::~SNFGFormazan()` | 1 | Trivial/Inline |
| `SNFGFormazan::~SNFGFormazan()` | 1 | Trivial/Inline |
| `SNFGFormazan::ExcludeBaseAtomFromChain() const` | 2 | Trivial/Inline |
| `SNFGFormazan::AllowFunctionalAtomChainConnections() const` | 2 | Trivial/Inline |
| `SNFGFormazan::UsesBaseChains(SNNamedObject const&, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>> const&) const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

