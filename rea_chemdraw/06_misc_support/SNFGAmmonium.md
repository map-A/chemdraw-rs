# 类反汇编规范：`SNFGAmmonium`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNFGAmmonium::GetSubstituentBaseName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 41 | Complex |
| `SNFGAmmonium::~SNFGAmmonium()` | 1 | Trivial/Inline |
| `SNFGAmmonium::~SNFGAmmonium()` | 1 | Trivial/Inline |
| `SNFGAmmonium::AllowedCharge(int, int) const` | 4 | Trivial/Inline |
| `SNFGAmmonium::GetSubstituentName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 4 | Trivial/Inline |
| `SNFGAmmonium::GetParentSuffixName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 4 | Trivial/Inline |
| `SNFGAmmonium::GetParentSuffixSymmetryName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 4 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNFGAmmonium::GetSubstituentBaseName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const`

- **符号原名**：`__ZNK12SNFGAmmonium22GetSubstituentBaseNameERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：41 行

```asm
000000000064aa00	stp	x22, x21, [sp, #-0x30]!
000000000064aa04	stp	x20, x19, [sp, #0x10]
000000000064aa08	stp	x29, x30, [sp, #0x20]
000000000064aa0c	add	x29, sp, #0x20
000000000064aa10	mov	x20, x1
000000000064aa14	mov	x19, x8
000000000064aa18	ldr	x8, [x1]
000000000064aa1c	ldr	x8, [x8, #0x220]
000000000064aa20	mov	x0, x1
000000000064aa24	blr	x8
000000000064aa28	mov	x21, x0
000000000064aa2c	ldr	w0, [x0, #0x54]
000000000064aa30	tbz	w0, #0x1f, 0x64aa40
000000000064aa34	mov	x0, x21
000000000064aa38	bl	__ZNK5ccSet14CountTotalBitsEv
000000000064aa3c	str	w0, [x21, #0x54]
000000000064aa40	cmp	w0, #0x1
000000000064aa44	b.ne	0x64aa88
000000000064aa48	ldr	x8, [x20]
000000000064aa4c	ldr	x8, [x8, #0x220]
000000000064aa50	mov	x0, x20
000000000064aa54	blr	x8
000000000064aa58	mov	w1, #-0x1
000000000064aa5c	bl	__ZNK5ccSet7NextMemEi
000000000064aa60	mov	x1, x0
000000000064aa64	ldr	x8, [x20]
000000000064aa68	ldr	x8, [x8, #0x188]
000000000064aa6c	mov	x0, x20
000000000064aa70	blr	x8
000000000064aa74	cmp	w0, #0x2
000000000064aa78	b.ne	0x64aa88
000000000064aa7c	adrp	x1, 751 ; 0x939000
000000000064aa80	add	x1, x1, #0xd1d ; literal pool for: "iminio"
000000000064aa84	b	0x64aa90
000000000064aa88	adrp	x1, 751 ; 0x939000
000000000064aa8c	add	x1, x1, #0xd24 ; literal pool for: "ammonio"
000000000064aa90	mov	x0, x19
000000000064aa94	ldp	x29, x30, [sp, #0x20]
000000000064aa98	ldp	x20, x19, [sp, #0x10]
000000000064aa9c	ldp	x22, x21, [sp], #0x30
000000000064aaa0	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
```

