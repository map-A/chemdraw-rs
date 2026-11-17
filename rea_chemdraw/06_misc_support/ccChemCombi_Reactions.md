# 类反汇编规范：`ccChemCombi_Reactions`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：48

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccChemCombi_Reactions::ccChemCombi_Reactions()` | 22 | Medium |
| `ccChemCombi_Reactions::ccChemCombi_Reactions()` | 1 | Trivial/Inline |
| `ccChemCombi_Reactions::~ccChemCombi_Reactions()` | 15 | Medium |
| `ccChemCombi_Reactions::~ccChemCombi_Reactions()` | 1 | Trivial/Inline |
| `ccChemCombi_Reactions::~ccChemCombi_Reactions()` | 5 | Medium |
| `ccChemCombi_Reactions::SetReaction(ccReaction const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, bool)` | 2 | Trivial/Inline |
| `ccChemCombi_Reactions::SetTraceOutput(bool)` | 3 | Trivial/Inline |
| `ccChemCombi_Reactions::IsTraceOutputOn() const` | 3 | Trivial/Inline |
| `ccChemCombi_Reactions::GetGenericReaction()` | 3 | Trivial/Inline |
| `ccChemCombi_Reactions::GetQueryRxnComponent(ccMolecule*) const` | 2 | Trivial/Inline |
| `ccChemCombi_Reactions::SetSearchParameters(ccSearchOptions const&)` | 2 | Trivial/Inline |
| `ccChemCombi_Reactions::GetSearchParameters() const` | 3 | Trivial/Inline |
| `ccChemCombi_Reactions::PrepareToClip(int, int, unsigned int, csTimeout_Base*)` | 2 | Trivial/Inline |
| `ccChemCombi_Reactions::ClipOneTarget(ccMolecule*, ccMolecule const&, unsigned int)` | 2 | Trivial/Inline |
| `ccChemCombi_Reactions::SuppressExceededDialogs(bool)` | 3 | Trivial/Inline |
| `ccChemCombi_Reactions::GetHitlist(ccMolecule*) const` | 2 | Trivial/Inline |
| `ccChemCombi_Reactions::GetListOfTags(ccMolecule*, bool) const` | 2 | Trivial/Inline |
| `ccChemCombi_Reactions::NumSubstituentsForComponent(ccMolecule*) const` | 2 | Trivial/Inline |
| `ccChemCombi_Reactions::CumulativeNumPermutations(ccMolecule*) const` | 2 | Trivial/Inline |
| `ccChemCombi_Reactions::NumClipsForTarget(ccMolecule*, unsigned int) const` | 2 | Trivial/Inline |
| `ccChemCombi_Reactions::GetTags(ccMolecule*) const` | 2 | Trivial/Inline |
| `ccChemCombi_Reactions::GetHighlightedClip(ccMolecule*, unsigned int, int, ccMolecule&) const` | 2 | Trivial/Inline |
| `ccChemCombi_Reactions::DeleteClip(ccMolecule*, unsigned int, int)` | 2 | Trivial/Inline |
| `ccChemCombi_Reactions::GetMapping(ccMolecule*, unsigned int, int) const` | 2 | Trivial/Inline |
| `ccChemCombi_Reactions::NumPermutations(int) const` | 2 | Trivial/Inline |
| `ccChemCombi_Reactions::ResetPermutations()` | 2 | Trivial/Inline |
| `ccChemCombi_Reactions::SetOffset(unsigned long)` | 2 | Trivial/Inline |
| `ccChemCombi_Reactions::NextPermutation(ccReaction&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>*, bool*)` | 2 | Trivial/Inline |
| `ccChemCombi_Reactions::GetTagNumbersUsed(std::__1::vector<unsigned int, std::__1::allocator<unsigned int>>&) const` | 2 | Trivial/Inline |
| `ccChemCombi_Reactions::GetCurrentConstituents() const` | 2 | Trivial/Inline |
| `ccChemCombi_Reactions::ClearClipsAndReagents()` | 2 | Trivial/Inline |
| `ccChemCombi_Reactions::ClearTargetsForComponent(ccMolecule*)` | 2 | Trivial/Inline |
| `ccChemCombi_Reactions::GetCurrentComponent()` | 3 | Trivial/Inline |
| `ccChemCombi_Reactions::SetCurrentComponent(ccMolecule*)` | 3 | Trivial/Inline |
| `ccChemCombi_Reactions::GetTimeOut()` | 3 | Trivial/Inline |
| `ccChemCombi_Reactions::GetSearchHitCallback()` | 3 | Trivial/Inline |
| `ccChemCombi_Reactions::GetPImpl()` | 2 | Trivial/Inline |
| `ccChemCombi_Reactions::GetSuppressDuplicates() const` | 3 | Trivial/Inline |
| `ccChemCombi_Reactions::SetSuppressDuplicates(bool)` | 3 | Trivial/Inline |
| `ccChemCombi_Reactions::GetMergeMultipleMappings() const` | 3 | Trivial/Inline |
| `ccChemCombi_Reactions::SetMergeMultipleMappings(bool)` | 3 | Trivial/Inline |
| `ccChemCombi_Reactions::GetSuppressBystanderProducts() const` | 3 | Trivial/Inline |
| `ccChemCombi_Reactions::SetSuppressBystanderProducts(bool)` | 3 | Trivial/Inline |
| `ccChemCombi_Reactions::GetReverseEnumerationOrder() const` | 3 | Trivial/Inline |
| `ccChemCombi_Reactions::SetReverseEnumerationOrder(bool)` | 8 | Medium |
| `ccChemCombi_Reactions::IsSearchingDatabase() const` | 2 | Trivial/Inline |
| `ccChemCombi_Reactions::GetCurrentSearchID() const` | 2 | Trivial/Inline |
| `ccChemCombi_Reactions::GetCurrentDatabaseTarget(unsigned int)` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccChemCombi_Reactions::ccChemCombi_Reactions()`

- **符号原名**：`__ZN21ccChemCombi_ReactionsC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
000000000029d0a4	stp	x20, x19, [sp, #-0x20]!
000000000029d0a8	stp	x29, x30, [sp, #0x10]
000000000029d0ac	add	x29, sp, #0x10
000000000029d0b0	mov	x19, x0
000000000029d0b4	adrp	x8, 1830 ; 0x9c3000
000000000029d0b8	add	x8, x8, #0x638
000000000029d0bc	str	x8, [x0]
000000000029d0c0	mov	w0, #0x178
000000000029d0c4	bl	0x889298 ; symbol stub for: __Znwm
000000000029d0c8	mov	x20, x0
000000000029d0cc	mov	x1, x19
000000000029d0d0	bl	__ZN14ChemCombi_ImplC2EP21ccChemCombi_Reactions
000000000029d0d4	str	x20, [x19, #0x8]
000000000029d0d8	mov	x0, x19
000000000029d0dc	ldp	x29, x30, [sp, #0x10]
000000000029d0e0	ldp	x20, x19, [sp], #0x20
000000000029d0e4	ret
000000000029d0e8	mov	x19, x0
000000000029d0ec	mov	x0, x20
000000000029d0f0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000029d0f4	mov	x0, x19
000000000029d0f8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccChemCombi_Reactions::~ccChemCombi_Reactions()`

- **符号原名**：`__ZN21ccChemCombi_ReactionsD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
000000000029d100	stp	x20, x19, [sp, #-0x20]!
000000000029d104	stp	x29, x30, [sp, #0x10]
000000000029d108	add	x29, sp, #0x10
000000000029d10c	mov	x19, x0
000000000029d110	adrp	x8, 1830 ; 0x9c3000
000000000029d114	add	x8, x8, #0x638
000000000029d118	str	x8, [x0]
000000000029d11c	ldr	x0, [x0, #0x8]
000000000029d120	cbz	x0, 0x29d12c
000000000029d124	bl	__ZN14ChemCombi_ImplD2Ev
000000000029d128	bl	0x889280 ; symbol stub for: __ZdlPv
000000000029d12c	mov	x0, x19
000000000029d130	ldp	x29, x30, [sp, #0x10]
000000000029d134	ldp	x20, x19, [sp], #0x20
000000000029d138	ret
```

### `ccChemCombi_Reactions::SetReverseEnumerationOrder(bool)`

- **符号原名**：`__ZN21ccChemCombi_Reactions26SetReverseEnumerationOrderEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
000000000029d314	ldr	x8, [x0, #0x8]
000000000029d318	ldrb	w9, [x8, #0x15c]
000000000029d31c	cmp	w9, w1
000000000029d320	b.eq	0x29d330
000000000029d324	strb	w1, [x8, #0x15c]
000000000029d328	ldr	x9, [x8, #0xa8]
000000000029d32c	str	x9, [x8, #0xb0]
000000000029d330	ret
```

### `ccChemCombi_Reactions::~ccChemCombi_Reactions()`

- **符号原名**：`__ZN21ccChemCombi_ReactionsD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000029d140	stp	x29, x30, [sp, #-0x10]!
000000000029d144	mov	x29, sp
000000000029d148	bl	__ZN21ccChemCombi_ReactionsD2Ev
000000000029d14c	ldp	x29, x30, [sp], #0x10
000000000029d150	b	0x889280 ; symbol stub for: __ZdlPv
```

