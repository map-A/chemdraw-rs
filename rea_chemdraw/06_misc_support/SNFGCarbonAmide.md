# 类反汇编规范：`SNFGCarbonAmide`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNFGCarbonAmide::GetSuffixFirstWord(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 46 | Complex |
| `SNFGCarbonAmide::GetSuffixSecondWord(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 46 | Complex |
| `SNFGCarbonAmide::~SNFGCarbonAmide()` | 1 | Trivial/Inline |
| `SNFGCarbonAmide::~SNFGCarbonAmide()` | 1 | Trivial/Inline |
| `SNFGCarbonAmide::NameBaseChain() const` | 2 | Trivial/Inline |
| `SNFGCarbonAmide::AllowFunctionalAtomChainConnections() const` | 2 | Trivial/Inline |
| `SNFGCarbonAmide::GetTrivialNameType() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNFGCarbonAmide::GetSuffixFirstWord(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const`

- **符号原名**：`__ZNK15SNFGCarbonAmide18GetSuffixFirstWordERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：46 行

```asm
0000000000664a8c	sub	sp, sp, #0x50
0000000000664a90	stp	x24, x23, [sp, #0x10]
0000000000664a94	stp	x22, x21, [sp, #0x20]
0000000000664a98	stp	x20, x19, [sp, #0x30]
0000000000664a9c	stp	x29, x30, [sp, #0x40]
0000000000664aa0	add	x29, sp, #0x40
0000000000664aa4	mov	x19, x2
0000000000664aa8	mov	x20, x1
0000000000664aac	mov	x22, x0
0000000000664ab0	mov	x21, x8
0000000000664ab4	ldr	x8, [x1, #0x258]
0000000000664ab8	add	x9, x1, #0x260
0000000000664abc	cmp	x8, #0x0
0000000000664ac0	csel	x8, x9, x8, eq
0000000000664ac4	ldr	x8, [x8, #0x528]
0000000000664ac8	ldr	x23, [x8, #0x238]
0000000000664acc	ldr	x8, [x1]
0000000000664ad0	ldr	x8, [x8, #0x20]
0000000000664ad4	mov	x0, x1
0000000000664ad8	blr	x8
0000000000664adc	ldr	w8, [x23, #0x8]
0000000000664ae0	str	w8, [sp, #0xc]
0000000000664ae4	add	x1, sp, #0xc
0000000000664ae8	mov	w2, #0x3
0000000000664aec	mov	w3, #-0x1
0000000000664af0	bl	__Z24ccHasAttachedBondOfOrderRK10ccMoleculeRKiii
0000000000664af4	cmn	w0, #0x1
0000000000664af8	b.eq	0x664b1c
0000000000664afc	ldr	x8, [x22]
0000000000664b00	ldr	x9, [x8, #0x1e0]
0000000000664b04	mov	x8, x21
0000000000664b08	mov	x0, x22
0000000000664b0c	mov	x1, x20
0000000000664b10	mov	x2, x19
0000000000664b14	blr	x9
0000000000664b18	b	0x664b2c
0000000000664b1c	adrp	x1, 701 ; 0x921000
0000000000664b20	add	x1, x1, #0x4b3 ; literal pool for: "ic"
0000000000664b24	mov	x0, x21
0000000000664b28	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000664b2c	ldp	x29, x30, [sp, #0x40]
0000000000664b30	ldp	x20, x19, [sp, #0x30]
0000000000664b34	ldp	x22, x21, [sp, #0x20]
0000000000664b38	ldp	x24, x23, [sp, #0x10]
0000000000664b3c	add	sp, sp, #0x50
0000000000664b40	ret
```

### `SNFGCarbonAmide::GetSuffixSecondWord(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const`

- **符号原名**：`__ZNK15SNFGCarbonAmide19GetSuffixSecondWordERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：46 行

```asm
0000000000664b44	sub	sp, sp, #0x50
0000000000664b48	stp	x24, x23, [sp, #0x10]
0000000000664b4c	stp	x22, x21, [sp, #0x20]
0000000000664b50	stp	x20, x19, [sp, #0x30]
0000000000664b54	stp	x29, x30, [sp, #0x40]
0000000000664b58	add	x29, sp, #0x40
0000000000664b5c	mov	x19, x2
0000000000664b60	mov	x20, x1
0000000000664b64	mov	x22, x0
0000000000664b68	mov	x21, x8
0000000000664b6c	ldr	x8, [x1, #0x258]
0000000000664b70	add	x9, x1, #0x260
0000000000664b74	cmp	x8, #0x0
0000000000664b78	csel	x8, x9, x8, eq
0000000000664b7c	ldr	x8, [x8, #0x528]
0000000000664b80	ldr	x23, [x8, #0x238]
0000000000664b84	ldr	x8, [x1]
0000000000664b88	ldr	x8, [x8, #0x20]
0000000000664b8c	mov	x0, x1
0000000000664b90	blr	x8
0000000000664b94	ldr	w8, [x23, #0x8]
0000000000664b98	str	w8, [sp, #0xc]
0000000000664b9c	add	x1, sp, #0xc
0000000000664ba0	mov	w2, #0x3
0000000000664ba4	mov	w3, #-0x1
0000000000664ba8	bl	__Z24ccHasAttachedBondOfOrderRK10ccMoleculeRKiii
0000000000664bac	cmn	w0, #0x1
0000000000664bb0	b.eq	0x664bc8
0000000000664bb4	adrp	x1, 689 ; 0x915000
0000000000664bb8	add	x1, x1, #0x2f9 ; literal pool for: ""
0000000000664bbc	mov	x0, x21
0000000000664bc0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000664bc4	b	0x664be4
0000000000664bc8	ldr	x8, [x22]
0000000000664bcc	ldr	x9, [x8, #0x1e0]
0000000000664bd0	mov	x8, x21
0000000000664bd4	mov	x0, x22
0000000000664bd8	mov	x1, x20
0000000000664bdc	mov	x2, x19
0000000000664be0	blr	x9
0000000000664be4	ldp	x29, x30, [sp, #0x40]
0000000000664be8	ldp	x20, x19, [sp, #0x30]
0000000000664bec	ldp	x22, x21, [sp, #0x20]
0000000000664bf0	ldp	x24, x23, [sp, #0x10]
0000000000664bf4	add	sp, sp, #0x50
0000000000664bf8	ret
```

