# 类反汇编规范：`SNFGHeteroEster`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNFGHeteroEster::GetBaseSubstituentRootName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 18 | Medium |
| `SNFGHeteroEster::~SNFGHeteroEster()` | 1 | Trivial/Inline |
| `SNFGHeteroEster::~SNFGHeteroEster()` | 1 | Trivial/Inline |
| `SNFGHeteroEster::UseHydrogenSubstituents() const` | 2 | Trivial/Inline |
| `SNFGHeteroEster::AllowFunctionalAtomChainConnections() const` | 2 | Trivial/Inline |
| `SNFGHeteroEster::AlwaysUseKisPrefixes(SNNamedObject const&) const` | 2 | Trivial/Inline |
| `SNFGHeteroEster::GetTrivialNameType() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNFGHeteroEster::GetBaseSubstituentRootName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const`

- **符号原名**：`__ZNK15SNFGHeteroEster26GetBaseSubstituentRootNameERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
0000000000664074	stp	x20, x19, [sp, #-0x20]!
0000000000664078	stp	x29, x30, [sp, #0x10]
000000000066407c	add	x29, sp, #0x10
0000000000664080	mov	x19, x8
0000000000664084	ldr	w8, [x0, #0x8]
0000000000664088	cmp	w8, #0x2f
000000000066408c	b.ne	0x66409c
0000000000664090	adrp	x1, 696 ; 0x91c000
0000000000664094	add	x1, x1, #0x24a ; literal pool for: "yl"
0000000000664098	b	0x6640ac
000000000066409c	mov	w0, #0x499
00000000006640a0	bl	__Z16ThrowSNExceptioni
00000000006640a4	adrp	x1, 689 ; 0x915000
00000000006640a8	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000006640ac	mov	x0, x19
00000000006640b0	ldp	x29, x30, [sp, #0x10]
00000000006640b4	ldp	x20, x19, [sp], #0x20
00000000006640b8	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
```

