# 类反汇编规范：`SNFGImine`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNFGImine::GetSubstituentBaseName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 18 | Medium |
| `SNFGImine::~SNFGImine()` | 1 | Trivial/Inline |
| `SNFGImine::~SNFGImine()` | 1 | Trivial/Inline |
| `SNFGImine::GetSubstituentName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 4 | Trivial/Inline |
| `SNFGImine::GetParentSuffixName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 4 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNFGImine::GetSubstituentBaseName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const`

- **符号原名**：`__ZNK9SNFGImine22GetSubstituentBaseNameERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
0000000000642de4	stp	x20, x19, [sp, #-0x20]!
0000000000642de8	stp	x29, x30, [sp, #0x10]
0000000000642dec	add	x29, sp, #0x10
0000000000642df0	mov	x0, x1
0000000000642df4	mov	x19, x8
0000000000642df8	ldr	x8, [x1]
0000000000642dfc	ldr	x8, [x8, #0x100]
0000000000642e00	blr	x8
0000000000642e04	adrp	x8, 759 ; 0x939000
0000000000642e08	add	x8, x8, #0xc58 ; literal pool for: "azeno"
0000000000642e0c	adrp	x9, 759 ; 0x939000
0000000000642e10	add	x9, x9, #0xc5e ; literal pool for: "imino"
0000000000642e14	cmp	w0, #0x0
0000000000642e18	csel	x1, x9, x8, eq
0000000000642e1c	mov	x0, x19
0000000000642e20	ldp	x29, x30, [sp, #0x10]
0000000000642e24	ldp	x20, x19, [sp], #0x20
0000000000642e28	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
```

