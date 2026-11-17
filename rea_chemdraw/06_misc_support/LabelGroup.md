# 类反汇编规范：`LabelGroup`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：21

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `LabelGroup::IsGeneric() const` | 2 | Trivial/Inline |
| `LabelGroup::AppendName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `LabelGroup::ApplyFreeSitesToAvailValence(int*, int*)` | 1 | Trivial/Inline |
| `LabelGroup::IsExpandedValence() const` | 2 | Trivial/Inline |
| `LabelGroup::GetCharge() const` | 2 | Trivial/Inline |
| `LabelGroup::GetPseudoCharge() const` | 2 | Trivial/Inline |
| `LabelGroup::GetRadical() const` | 2 | Trivial/Inline |
| `LabelGroup::GetLonePair() const` | 2 | Trivial/Inline |
| `LabelGroup::GetFreeSiteCount() const` | 2 | Trivial/Inline |
| `LabelGroup::GetHydrogensHidden() const` | 2 | Trivial/Inline |
| `LabelGroup::SetCharge(int)` | 2 | Trivial/Inline |
| `LabelGroup::SetPseudoCharge(int)` | 2 | Trivial/Inline |
| `LabelGroup::SetRadical(int)` | 2 | Trivial/Inline |
| `LabelGroup::SetLonePair(int)` | 2 | Trivial/Inline |
| `LabelGroup::SetFreeSiteCount(int)` | 2 | Trivial/Inline |
| `LabelGroup::SetHydrogensHidden(bool)` | 2 | Trivial/Inline |
| `LabelGroup::~LabelGroup()` | 1 | Trivial/Inline |
| `LabelGroup::~LabelGroup()` | 1 | Trivial/Inline |
| `LabelGroup::~LabelGroup()` | 1 | Trivial/Inline |
| `LabelGroup::RepeatGroup(int*, int)` | 2 | Trivial/Inline |
| `LabelGroup::SetRequiredOrder(int)` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

