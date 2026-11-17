# 类反汇编规范：`SNFGAldehyde`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：9

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNFGAldehyde::GetTrivialName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&, bool&, ccSet&, ccSet&, bool, bool&, ccSet*, SNFixedLocants**) const` | 79 | Complex |
| `SNFGAldehyde::GetSuffixFirstWord(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 44 | Complex |
| `SNFGAldehyde::GetSubstituentRootName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&, bool&) const` | 81 | Complex |
| `SNFGAldehyde::~SNFGAldehyde()` | 1 | Trivial/Inline |
| `SNFGAldehyde::~SNFGAldehyde()` | 1 | Trivial/Inline |
| `SNFGAldehyde::ElideTrailingVowel() const` | 2 | Trivial/Inline |
| `SNFGAldehyde::GetTrivialNameSuffix(SNNamedObject const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 4 | Trivial/Inline |
| `SNFGAldehyde::GetSuffixSecondWord(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 4 | Trivial/Inline |
| `SNFGAldehyde::GetBaseSubstituentRootName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 4 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNFGAldehyde::GetSubstituentRootName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&, bool&) const`

- **符号原名**：`__ZNK12SNFGAldehyde22GetSubstituentRootNameERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEERb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：81 行

```asm
000000000066a8a8	sub	sp, sp, #0xf0
000000000066a8ac	stp	x22, x21, [sp, #0xc0]
000000000066a8b0	stp	x20, x19, [sp, #0xd0]
000000000066a8b4	stp	x29, x30, [sp, #0xe0]
000000000066a8b8	add	x29, sp, #0xe0
000000000066a8bc	mov	x22, x2
000000000066a8c0	mov	x21, x1
000000000066a8c4	mov	x19, x8
000000000066a8c8	ldr	x8, [x1]
000000000066a8cc	ldr	x8, [x8, #0x20]
000000000066a8d0	mov	x0, x1
000000000066a8d4	blr	x8
000000000066a8d8	mov	x20, x0
000000000066a8dc	ldr	x8, [x22]
000000000066a8e0	ldr	w8, [x8, #0x8]
000000000066a8e4	stur	w8, [x29, #-0x24]
000000000066a8e8	add	x8, sp, #0x60
000000000066a8ec	sub	x1, x29, #0x24
000000000066a8f0	bl	__Z10ccAlpha_AARK10ccMoleculeRKi
000000000066a8f4	ldr	x8, [x22]
000000000066a8f8	add	x1, x8, #0x10
000000000066a8fc	add	x0, sp, #0x60
000000000066a900	bl	__ZN5ccSetmIERKS_
000000000066a904	ldr	x8, [x21]
000000000066a908	ldr	x8, [x8, #0x10]
000000000066a90c	mov	x0, x21
000000000066a910	blr	x8
000000000066a914	cbz	w0, 0x66a940
000000000066a918	ldr	x8, [x21]
000000000066a91c	ldr	x8, [x8, #0x220]
000000000066a920	mov	x0, x21
000000000066a924	blr	x8
000000000066a928	ldur	w1, [x29, #-0x24]
000000000066a92c	bl	__ZNK5ccSet5IsMemEi
000000000066a930	ldr	w8, [sp, #0xb0]
000000000066a934	cmp	w0, #0x0
000000000066a938	ccmn	w8, #0x1, #0x4, ne
000000000066a93c	b.ne	0x66a970
000000000066a940	adrp	x8, 713 ; 0x933000
000000000066a944	add	x8, x8, #0xdeb ; literal pool for: "form"
000000000066a948	mov	x0, x19
000000000066a94c	mov	x1, x8
000000000066a950	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000066a954	add	x0, sp, #0x60
000000000066a958	bl	__ZN5ccSetD1Ev
000000000066a95c	ldp	x29, x30, [sp, #0xe0]
000000000066a960	ldp	x20, x19, [sp, #0xd0]
000000000066a964	ldp	x22, x21, [sp, #0xc0]
000000000066a968	add	sp, sp, #0xf0
000000000066a96c	ret
000000000066a970	ldr	w0, [sp, #0xb4]
000000000066a974	tbz	w0, #0x1f, 0x66a984
000000000066a978	add	x0, sp, #0x60
000000000066a97c	bl	__ZNK5ccSet14CountTotalBitsEv
000000000066a980	str	w0, [sp, #0xb4]
000000000066a984	cmp	w0, #0x1
000000000066a988	b.ne	0x66a9b8
000000000066a98c	add	x8, sp, #0x8
000000000066a990	mov	x0, x20
000000000066a994	mov	w1, #0x1
000000000066a998	bl	__Z22GetNonStandardIsotopesRK10ccMoleculei
000000000066a99c	add	x0, sp, #0x8
000000000066a9a0	add	x1, sp, #0x60
000000000066a9a4	bl	__ZNK5ccSet8ContainsERKS_
000000000066a9a8	mov	x20, x0
000000000066a9ac	add	x0, sp, #0x8
000000000066a9b0	bl	__ZN5ccSetD1Ev
000000000066a9b4	tbnz	w20, #0x0, 0x66a940
000000000066a9b8	adrp	x8, 719 ; 0x939000
000000000066a9bc	add	x8, x8, #0xf01 ; literal pool for: "carbon"
000000000066a9c0	b	0x66a948
000000000066a9c4	mov	x19, x0
000000000066a9c8	add	x0, sp, #0x8
000000000066a9cc	bl	__ZN5ccSetD1Ev
000000000066a9d0	b	0x66a9dc
000000000066a9d4	b	0x66a9d8
000000000066a9d8	mov	x19, x0
000000000066a9dc	add	x0, sp, #0x60
000000000066a9e0	bl	__ZN5ccSetD1Ev
000000000066a9e4	mov	x0, x19
000000000066a9e8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNFGAldehyde::GetTrivialName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&, bool&, ccSet&, ccSet&, bool, bool&, ccSet*, SNFixedLocants**) const`

- **符号原名**：`__ZNK12SNFGAldehyde14GetTrivialNameERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEERbR5ccSetSD_bSB_PSC_PP14SNFixedLocants`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：79 行

```asm
000000000064e95c	sub	sp, sp, #0xd0
000000000064e960	stp	x28, x27, [sp, #0x70]
000000000064e964	stp	x26, x25, [sp, #0x80]
000000000064e968	stp	x24, x23, [sp, #0x90]
000000000064e96c	stp	x22, x21, [sp, #0xa0]
000000000064e970	stp	x20, x19, [sp, #0xb0]
000000000064e974	stp	x29, x30, [sp, #0xc0]
000000000064e978	add	x29, sp, #0xc0
000000000064e97c	mov	x19, x7
000000000064e980	mov	x20, x6
000000000064e984	mov	x21, x5
000000000064e988	mov	x23, x4
000000000064e98c	mov	x25, x3
000000000064e990	mov	x22, x2
000000000064e994	mov	x24, x1
000000000064e998	mov	x26, x0
000000000064e99c	mov	x27, x8
000000000064e9a0	ldr	x8, [x1]
000000000064e9a4	ldr	x8, [x8, #0x10]
000000000064e9a8	mov	x0, x1
000000000064e9ac	blr	x8
000000000064e9b0	cbz	w0, 0x64ea34
000000000064e9b4	ldr	x8, [x24]
000000000064e9b8	ldr	x8, [x8, #0x78]
000000000064e9bc	mov	x0, x24
000000000064e9c0	blr	x8
000000000064e9c4	cmp	w0, #0x1
000000000064e9c8	b.ne	0x64ea34
000000000064e9cc	ldp	x8, x9, [x22]
000000000064e9d0	sub	x9, x9, x8
000000000064e9d4	cmp	x9, #0x68
000000000064e9d8	b.ne	0x64ea34
000000000064e9dc	ldr	w8, [x8, #0x8]
000000000064e9e0	str	w8, [sp, #0x14]
000000000064e9e4	ldr	x8, [x24]
000000000064e9e8	ldr	x9, [x8, #0x88]
000000000064e9ec	add	x8, sp, #0x18
000000000064e9f0	mov	x0, x24
000000000064e9f4	blr	x9
000000000064e9f8	add	x0, sp, #0x18
000000000064e9fc	mov	w1, #-0x1
000000000064ea00	bl	__ZNK5ccSet7NextMemEi
000000000064ea04	mov	x28, x0
000000000064ea08	add	x0, sp, #0x18
000000000064ea0c	bl	__ZN5ccSetD1Ev
000000000064ea10	ldr	w8, [sp, #0x14]
000000000064ea14	cmp	w8, w28
000000000064ea18	b.ne	0x64ea34
000000000064ea1c	mov	x8, x27
000000000064ea20	mov	x0, x26
000000000064ea24	mov	x1, x24
000000000064ea28	mov	x2, x22
000000000064ea2c	bl	__ZNK8SNFGAcid18GetSubstituentNameERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEE
000000000064ea30	b	0x64ea64
000000000064ea34	ldp	x9, x8, [x29, #0x10]
000000000064ea38	stp	x9, x8, [sp]
000000000064ea3c	mov	x8, x27
000000000064ea40	mov	x0, x26
000000000064ea44	mov	x1, x24
000000000064ea48	mov	x2, x22
000000000064ea4c	mov	x3, x25
000000000064ea50	mov	x4, x23
000000000064ea54	mov	x5, x21
000000000064ea58	mov	x6, x20
000000000064ea5c	mov	x7, x19
000000000064ea60	bl	__ZNK8SNFGAcid14GetTrivialNameERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEERbR5ccSetSD_bSB_PSC_PP14SNFixedLocants
000000000064ea64	ldp	x29, x30, [sp, #0xc0]
000000000064ea68	ldp	x20, x19, [sp, #0xb0]
000000000064ea6c	ldp	x22, x21, [sp, #0xa0]
000000000064ea70	ldp	x24, x23, [sp, #0x90]
000000000064ea74	ldp	x26, x25, [sp, #0x80]
000000000064ea78	ldp	x28, x27, [sp, #0x70]
000000000064ea7c	add	sp, sp, #0xd0
000000000064ea80	ret
000000000064ea84	mov	x19, x0
000000000064ea88	add	x0, sp, #0x18
000000000064ea8c	bl	__ZN5ccSetD1Ev
000000000064ea90	mov	x0, x19
000000000064ea94	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNFGAldehyde::GetSuffixFirstWord(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const`

- **符号原名**：`__ZNK12SNFGAldehyde18GetSuffixFirstWordERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
000000000066a7f8	stp	x22, x21, [sp, #-0x30]!
000000000066a7fc	stp	x20, x19, [sp, #0x10]
000000000066a800	stp	x29, x30, [sp, #0x20]
000000000066a804	add	x29, sp, #0x20
000000000066a808	mov	x21, x2
000000000066a80c	mov	x20, x1
000000000066a810	mov	x19, x8
000000000066a814	ldr	x8, [x1]
000000000066a818	ldr	x8, [x8, #0xd8]
000000000066a81c	mov	x0, x1
000000000066a820	blr	x8
000000000066a824	tbnz	w0, #0x0, 0x66a88c
000000000066a828	ldp	x9, x8, [x21]
000000000066a82c	sub	x8, x8, x9
000000000066a830	asr	x8, x8, #3
000000000066a834	mov	x9, #0x4ec5
000000000066a838	movk	x9, #0xc4ec, lsl #16
000000000066a83c	movk	x9, #0xec4e, lsl #32
000000000066a840	movk	x9, #0x4ec4, lsl #48
000000000066a844	mul	x8, x8, x9
000000000066a848	cmp	x8, #0x2
000000000066a84c	b.hi	0x66a88c
000000000066a850	ldr	x8, [x20]
000000000066a854	ldr	x8, [x8, #0xf8]
000000000066a858	mov	x0, x20
000000000066a85c	blr	x8
000000000066a860	cbz	w0, 0x66a880
000000000066a864	ldr	x8, [x21]
000000000066a868	add	x1, x8, #0x8
000000000066a86c	ldr	x8, [x20]
000000000066a870	ldr	x8, [x8, #0x98]
000000000066a874	mov	x0, x20
000000000066a878	blr	x8
000000000066a87c	cbz	w0, 0x66a88c
000000000066a880	adrp	x1, 720 ; 0x93a000
000000000066a884	add	x1, x1, #0x107 ; literal pool for: "al"
000000000066a888	b	0x66a894
000000000066a88c	adrp	x1, 720 ; 0x93a000
000000000066a890	add	x1, x1, #0xfe ; literal pool for: "aldehyde"
000000000066a894	mov	x0, x19
000000000066a898	ldp	x29, x30, [sp, #0x20]
000000000066a89c	ldp	x20, x19, [sp, #0x10]
000000000066a8a0	ldp	x22, x21, [sp], #0x30
000000000066a8a4	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
```

