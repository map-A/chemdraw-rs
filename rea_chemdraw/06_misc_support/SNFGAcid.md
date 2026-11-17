# 类反汇编规范：`SNFGAcid`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：40

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNFGAcid::GetRankedMatches(ccMolecule const&, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>> const&) const` | 186 | Complex |
| `SNFGAcid::NameBaseGroupAsSubstituent(SNNamedObject const&) const` | 112 | Complex |
| `SNFGAcid::SNFGAcid(molecularBaseType, molecularBaseType)` | 5 | Medium |
| `SNFGAcid::SNFGAcid(molecularBaseType, molecularBaseType)` | 5 | Medium |
| `SNFGAcid::UseFunctionalLocants(SNNamedObject const&, std::__1::multimap<SNLocant, SNFunctionalGroupMatch, std::__1::less<SNLocant>, std::__1::allocator<std::__1::pair<SNLocant const, SNFunctionalGroupMatch>>> const&) const` | 118 | Complex |
| `SNFGAcid::GetLocant(SNNamedObject const&, SNFunctionalGroup const*, std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>> const&, std::__1::map<int, SNLocant, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, SNLocant>>>&, bool) const` | 299 | Complex |
| `SNFGAcid::GetSubstituentName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 587 | Complex |
| `SNFGAcid::GetTrivialName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&, bool&, ccSet&, ccSet&, bool, bool&, ccSet*, SNFixedLocants**) const` | 679 | Complex |
| `SNFGAcid::GetTrivialNameAsSubstituentSuffix(SNNamedObject const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 475 | Complex |
| `SNFGAcid::GetParentSuffixName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 1159 | Complex |
| `SNFGAcid::GetSubstituentBaseName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 493 | Complex |
| `SNFGAcid::IsFunctionalAnalog(ccMolecule const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 147 | Complex |
| `SNFGAcid::IsMixedFunctionalAnalog(ccMolecule const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&, bool&) const` | 246 | Complex |
| `SNFGAcid::GetAnalogPrefix(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 320 | Complex |
| `SNFGAcid::GetAnalogInfix(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 1579 | Complex |
| `SNFGAcid::GetAnalogPositions(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 347 | Complex |
| `SNFGAcid::GetTrivialName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&, ccSet&, bool&, int&, ccSet&, ccSet&, bool, bool&, SNFixedLocants**) const` | 4528 | Complex |
| `SNFGAcid::GetTrivialNameType() const` | 2 | Trivial/Inline |
| `SNFGAcid::GetAnalogName(SNNamedObject const&, std::__1::multimap<SNLocant, SNFunctionalGroupMatch, std::__1::less<SNLocant>, std::__1::allocator<std::__1::pair<SNLocant const, SNFunctionalGroupMatch>>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const` | 988 | Complex |
| `SNFGAcid::GetTrivialNameSuffix(SNNamedObject const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 492 | Complex |
| `SNFGAcid::UsesBaseChains(SNNamedObject const&, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>> const&) const` | 129 | Complex |
| `SNFGAcid::GetAcidName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const` | 1874 | Complex |
| `SNFGAcid::GetAminoAcidLocant(SNNamedObject const&, SNFunctionalGroup const*, std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>> const&, std::__1::map<int, SNLocant, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, SNLocant>>>&, bool) const` | 1550 | Complex |
| `SNFGAcid::~SNFGAcid()` | 1 | Trivial/Inline |
| `SNFGAcid::~SNFGAcid()` | 1 | Trivial/Inline |
| `SNFGAcid::IsEster() const` | 12 | Medium |
| `SNFGAcid::IsAcid() const` | 2 | Trivial/Inline |
| `SNFGAcid::ExcludeBaseAtomFromChain() const` | 2 | Trivial/Inline |
| `SNFGAcid::GetEsterType() const` | 2 | Trivial/Inline |
| `SNFGAcid::GetAlkaneRootSuffixSecondWord(SNNamedObject const&, int) const` | 4 | Trivial/Inline |
| `SNFGAcid::GetMultiplierPrefix(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 4 | Trivial/Inline |
| `SNFGAcid::GetReplacements(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 3 | Trivial/Inline |
| `SNFGAcid::UseHalogenInfixes() const` | 2 | Trivial/Inline |
| `SNFGAcid::ElideTrailingVowel() const` | 2 | Trivial/Inline |
| `SNFGAcid::UsePositionalLocants() const` | 2 | Trivial/Inline |
| `SNFGAcid::AlwaysHasAnalogPrefix() const` | 2 | Trivial/Inline |
| `SNFGAcid::GetSuffixFirstWord(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 12 | Medium |
| `SNFGAcid::GetSuffixSecondWord(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 12 | Medium |
| `SNFGAcid::GetSubstituentRootName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&, bool&) const` | 12 | Medium |
| `SNFGAcid::GetBaseSubstituentRootName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 12 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNFGAcid::GetTrivialName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&, ccSet&, bool&, int&, ccSet&, ccSet&, bool, bool&, SNFixedLocants**) const`

- **符号原名**：`__ZNK8SNFGAcid14GetTrivialNameERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEER5ccSetRbRiSC_SC_bSD_PP14SNFixedLocants`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：4528 行

```asm
000000000065cc58	stp	x28, x27, [sp, #-0x60]!
000000000065cc5c	stp	x26, x25, [sp, #0x10]
000000000065cc60	stp	x24, x23, [sp, #0x20]
000000000065cc64	stp	x22, x21, [sp, #0x30]
000000000065cc68	stp	x20, x19, [sp, #0x40]
000000000065cc6c	stp	x29, x30, [sp, #0x50]
000000000065cc70	add	x29, sp, #0x50
000000000065cc74	mov	w9, #0x1120
000000000065cc78	adrp	x16, 840 ; 0x9a4000
000000000065cc7c	ldr	x16, [x16, #0xb50] ; literal pool symbol address: ___chkstk_darwin
000000000065cc80	blr	x16
000000000065cc84	sub	sp, sp, #0x1, lsl #12
000000000065cc88	sub	sp, sp, #0x120
000000000065cc8c	mov	x27, x7
000000000065cc90	mov	x28, x6
000000000065cc94	mov	x24, x5
000000000065cc98	mov	x19, x4
000000000065cc9c	mov	x25, x3
000000000065cca0	str	x2, [sp, #0x80]
000000000065cca4	mov	x22, x1
000000000065cca8	mov	x21, x0
000000000065ccac	str	x8, [sp, #0x70]
000000000065ccb0	ldp	x20, x26, [x29, #0x18]
000000000065ccb4	ldrb	w23, [x29, #0x10]
000000000065ccb8	bl	__ZN10StructName8InstanceEv
000000000065ccbc	ldrb	w8, [x0, #0x33b]
000000000065ccc0	cbz	w8, 0x65ccdc
000000000065ccc4	ldr	x8, [x21]
000000000065ccc8	ldr	x8, [x8, #0x98]
000000000065cccc	mov	x0, x21
000000000065ccd0	blr	x8
000000000065ccd4	cmp	w0, #0x8
000000000065ccd8	b.ne	0x65cd0c
000000000065ccdc	adrp	x1, 697 ; 0x915000
000000000065cce0	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000065cce4	ldr	x0, [sp, #0x70]
000000000065cce8	add	sp, sp, #0x1, lsl #12
000000000065ccec	add	sp, sp, #0x120
000000000065ccf0	ldp	x29, x30, [sp, #0x50]
000000000065ccf4	ldp	x20, x19, [sp, #0x40]
000000000065ccf8	ldp	x22, x21, [sp, #0x30]
000000000065ccfc	ldp	x24, x23, [sp, #0x20]
000000000065cd00	ldp	x26, x25, [sp, #0x10]
000000000065cd04	ldp	x28, x27, [sp], #0x60
000000000065cd08	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000065cd0c	adrp	x1, 697 ; 0x915000
000000000065cd10	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000065cd14	sub	x0, x29, #0x80
000000000065cd18	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000065cd1c	strb	wzr, [x20]
000000000065cd20	str	x21, [sp, #0x30]
000000000065cd24	ldr	w8, [x21, #0x8]
000000000065cd28	cmp	w8, #0x57
000000000065cd2c	b.ne	0x65cd4c
000000000065cd30	ldr	x8, [x22]
000000000065cd34	ldr	x8, [x8, #0x10]
000000000065cd38	mov	x0, x22
000000000065cd3c	blr	x8
000000000065cd40	cbz	w0, 0x65cda8
000000000065cd44	ldr	x8, [sp, #0x30]
000000000065cd48	ldr	w8, [x8, #0x8]
000000000065cd4c	mov	w9, #0x0
000000000065cd50	cmp	w8, #0x4a
000000000065cd54	b.eq	0x65cdb4
000000000065cd58	cmp	w8, #0x54
000000000065cd5c	b.eq	0x65cdb4
000000000065cd60	ldr	x8, [x22]
000000000065cd64	ldr	x8, [x8, #0x10]
000000000065cd68	mov	x0, x22
000000000065cd6c	blr	x8
000000000065cd70	cbz	w0, 0x65cdb0
000000000065cd74	ldr	x8, [x22]
000000000065cd78	ldr	x8, [x8, #0x220]
000000000065cd7c	mov	x0, x22
000000000065cd80	blr	x8
000000000065cd84	mov	x21, x0
000000000065cd88	ldr	w0, [x0, #0x54]
000000000065cd8c	tbz	w0, #0x1f, 0x65cd9c
000000000065cd90	mov	x0, x21
000000000065cd94	bl	__ZNK5ccSet14CountTotalBitsEv
000000000065cd98	str	w0, [x21, #0x54]
000000000065cd9c	cmp	w0, #0x2
000000000065cda0	cset	w9, lt
000000000065cda4	b	0x65cdb4
000000000065cda8	mov	w9, #0x0
000000000065cdac	b	0x65cdb4
000000000065cdb0	mov	w9, #0x1
000000000065cdb4	str	w23, [sp, #0x4c]
000000000065cdb8	str	w9, [sp, #0x54]
000000000065cdbc	str	x19, [sp, #0x18]
000000000065cdc0	ldr	x8, [x22]
000000000065cdc4	ldr	x8, [x8, #0x20]
000000000065cdc8	mov	x0, x22
000000000065cdcc	blr	x8
000000000065cdd0	mov	x23, x0
000000000065cdd4	ldr	x8, [sp, #0x80]
000000000065cdd8	ldp	x19, x8, [x8]
000000000065cddc	cmp	x19, x8
000000000065cde0	b.eq	0x65ce8c
000000000065cde4	ldr	x9, [x22, #0x258]
000000000065cde8	add	x10, x22, #0x260
000000000065cdec	cmp	x9, #0x0
000000000065cdf0	csel	x9, x10, x9, eq
000000000065cdf4	ldr	x10, [x9, #0x528]
000000000065cdf8	ldr	x11, [x10, #0x238]
000000000065cdfc	ldr	x12, [x10, #0x240]
000000000065ce00	mov	x13, x19
000000000065ce04	cmp	x11, x12
000000000065ce08	b.eq	0x65ce2c
000000000065ce0c	ldr	w14, [x13, #0x8]
000000000065ce10	mov	x15, x11
000000000065ce14	ldr	w16, [x15, #0x8]
000000000065ce18	cmp	w16, w14
000000000065ce1c	b.eq	0x65cec0
000000000065ce20	add	x15, x15, #0x68
000000000065ce24	cmp	x15, x12
000000000065ce28	b.ne	0x65ce14
000000000065ce2c	ldr	x14, [x9, #0x550]
000000000065ce30	ldr	x15, [x9, #0x558]
000000000065ce34	cmp	x14, x15
000000000065ce38	b.eq	0x65ce80
000000000065ce3c	ldr	x16, [x14]
000000000065ce40	str	x16, [sp, #0x60]
000000000065ce44	ldr	x17, [x16, #0x528]
000000000065ce48	ldr	x16, [x17, #0x238]
000000000065ce4c	str	x17, [sp, #0x88]
000000000065ce50	ldr	x17, [x17, #0x240]
000000000065ce54	cmp	x16, x17
000000000065ce58	b.eq	0x65ce78
000000000065ce5c	ldr	w0, [x13, #0x8]
000000000065ce60	ldr	w1, [x16, #0x8]
000000000065ce64	cmp	w1, w0
000000000065ce68	b.eq	0x65ce98
000000000065ce6c	add	x16, x16, #0x68
000000000065ce70	cmp	x16, x17
000000000065ce74	b.ne	0x65ce60
000000000065ce78	add	x14, x14, #0x8
000000000065ce7c	b	0x65ce34
000000000065ce80	add	x13, x13, #0x68
000000000065ce84	cmp	x13, x8
000000000065ce88	b.ne	0x65ce04
000000000065ce8c	str	wzr, [sp, #0x50]
000000000065ce90	str	xzr, [sp, #0x88]
000000000065ce94	b	0x65cea8
000000000065ce98	mov	w9, #0x1
000000000065ce9c	str	w9, [sp, #0x50]
000000000065cea0	ldr	x9, [sp, #0x60]
000000000065cea4	cbnz	x9, 0x65ced0
000000000065cea8	mov	w0, #-0x1
000000000065ceac	bl	__Z16ThrowSNExceptioni
000000000065ceb0	str	xzr, [sp, #0x60]
000000000065ceb4	ldr	x8, [sp, #0x80]
000000000065ceb8	ldp	x19, x8, [x8]
000000000065cebc	b	0x65ced0
000000000065cec0	mov	w11, #0x1
000000000065cec4	str	w11, [sp, #0x50]
000000000065cec8	str	x10, [sp, #0x88]
000000000065cecc	str	x9, [sp, #0x60]
000000000065ced0	stp	x27, x28, [sp, #0x38]
000000000065ced4	str	x26, [sp, #0x10]
000000000065ced8	stp	x25, x20, [sp, #0x20]
000000000065cedc	cmp	x19, x8
000000000065cee0	b.eq	0x65d158
000000000065cee4	mov	x28, #0x100
000000000065cee8	movk	x28, #0x1, lsl #16
000000000065ceec	movk	x28, #0x4, lsl #32
000000000065cef0	movk	x28, #0x10, lsl #48
000000000065cef4	ldr	w8, [x19, #0x8]
000000000065cef8	str	w8, [sp, #0x1040]
000000000065cefc	ldr	w8, [sp, #0x54]
000000000065cf00	tbz	w8, #0x0, 0x65cfbc
000000000065cf04	add	x8, sp, #0xa8
000000000065cf08	add	x1, sp, #0x1, lsl #12
000000000065cf0c	add	x1, x1, #0x40
000000000065cf10	mov	x0, x23
000000000065cf14	bl	__Z10ccAlpha_AARK10ccMoleculeRKi
000000000065cf18	sub	x8, x29, #0xd8
000000000065cf1c	mov	x0, x23
000000000065cf20	mov	w1, #0x8
000000000065cf24	mov	w2, #0x0
000000000065cf28	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
000000000065cf2c	add	x8, sp, #0x220
000000000065cf30	add	x0, sp, #0xa8
000000000065cf34	sub	x1, x29, #0xd8
000000000065cf38	bl	__ZNK5ccSetanERKS_
000000000065cf3c	sub	x0, x29, #0xd8
000000000065cf40	bl	__ZN5ccSetD1Ev
000000000065cf44	add	x0, sp, #0xa8
000000000065cf48	bl	__ZN5ccSetD1Ev
000000000065cf4c	ldr	w8, [sp, #0x270]
000000000065cf50	cmn	w8, #0x1
000000000065cf54	b.eq	0x65cfd4
000000000065cf58	add	x0, sp, #0x220
000000000065cf5c	mov	w1, #-0x1
000000000065cf60	bl	__ZNK5ccSet7NextMemEi
000000000065cf64	mov	x25, x0
000000000065cf68	cmn	w25, #0x1
000000000065cf6c	b.eq	0x65cfc4
000000000065cf70	ldr	w1, [sp, #0x1040]
000000000065cf74	mov	x0, x23
000000000065cf78	mov	x2, x25
000000000065cf7c	bl	__Z10ccFindBondRK10ccMoleculeii
000000000065cf80	mov	x1, x0
000000000065cf84	cmn	w1, #0x1
000000000065cf88	b.eq	0x65cfa8
000000000065cf8c	ldr	x8, [x23]
000000000065cf90	ldr	x8, [x8, #0x1a8]
000000000065cf94	mov	x0, x23
000000000065cf98	blr	x8
000000000065cf9c	ldr	w8, [x0, #0x1c]
000000000065cfa0	cmp	w8, #0x2
000000000065cfa4	b.eq	0x65cfc4
000000000065cfa8	add	x0, sp, #0x220
000000000065cfac	mov	x1, x25
000000000065cfb0	bl	__ZNK5ccSet7NextMemEi
000000000065cfb4	mov	x25, x0
000000000065cfb8	b	0x65cf68
000000000065cfbc	str	wzr, [sp, #0x54]
000000000065cfc0	b	0x65cfe0
000000000065cfc4	cmn	w25, #0x1
000000000065cfc8	cset	w8, ne
000000000065cfcc	str	w8, [sp, #0x54]
000000000065cfd0	b	0x65cfd8
000000000065cfd4	str	wzr, [sp, #0x54]
000000000065cfd8	add	x0, sp, #0x220
000000000065cfdc	bl	__ZN5ccSetD1Ev
000000000065cfe0	mov	w20, #0x0
000000000065cfe4	add	x25, x19, #0x10
000000000065cfe8	str	w20, [sp, #0x220]
000000000065cfec	add	x1, sp, #0x1, lsl #12
000000000065cff0	add	x1, x1, #0x40
000000000065cff4	mov	x0, x23
000000000065cff8	bl	__Z7ccNatchRK10ccMoleculeRKi
000000000065cffc	cmp	w20, w0
000000000065d000	b.ge	0x65d130
000000000065d004	add	x1, sp, #0x1, lsl #12
000000000065d008	add	x1, x1, #0x40
000000000065d00c	add	x2, sp, #0x220
000000000065d010	mov	x0, x23
000000000065d014	bl	__Z7ccBatchRK10ccMoleculeRKiS3_
000000000065d018	mov	x1, x0
000000000065d01c	ldr	x8, [x23]
000000000065d020	ldr	x8, [x8, #0x1a8]
000000000065d024	mov	x0, x23
000000000065d028	blr	x8
000000000065d02c	ldr	w27, [x0, #0x1c]
000000000065d030	add	x1, sp, #0x1, lsl #12
000000000065d034	add	x1, x1, #0x40
000000000065d038	add	x2, sp, #0x220
000000000065d03c	mov	x0, x23
; ... (truncated 4278 instructions)
```

### `SNFGAcid::GetAcidName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const`

- **符号原名**：`__ZNK8SNFGAcid11GetAcidNameERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEERNS3_12basic_stringIcNS3_11char_traitsIcEENS6_IcEEEESG_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1874 行

```asm
0000000000665f88	stp	x28, x27, [sp, #-0x60]!
0000000000665f8c	stp	x26, x25, [sp, #0x10]
0000000000665f90	stp	x24, x23, [sp, #0x20]
0000000000665f94	stp	x22, x21, [sp, #0x30]
0000000000665f98	stp	x20, x19, [sp, #0x40]
0000000000665f9c	stp	x29, x30, [sp, #0x50]
0000000000665fa0	add	x29, sp, #0x50
0000000000665fa4	sub	sp, sp, #0x3e0
0000000000665fa8	mov	x26, x4
0000000000665fac	mov	x21, x3
0000000000665fb0	mov	x19, x2
0000000000665fb4	mov	x27, x0
0000000000665fb8	mov	x23, x8
0000000000665fbc	add	x22, sp, #0x1b0
0000000000665fc0	adrp	x8, 831 ; 0x9a4000
0000000000665fc4	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000665fc8	ldr	x8, [x8]
0000000000665fcc	stur	x8, [x29, #-0x68]
0000000000665fd0	ldr	x8, [x1]
0000000000665fd4	ldr	x8, [x8, #0x20]
0000000000665fd8	str	x1, [sp, #0x38]
0000000000665fdc	mov	x0, x1
0000000000665fe0	blr	x8
0000000000665fe4	mov	x25, x0
0000000000665fe8	ldr	x19, [x19]
0000000000665fec	mov	x24, x19
0000000000665ff0	ldr	w1, [x24, #0x8]!
0000000000665ff4	ldr	x8, [x0]
0000000000665ff8	ldr	x8, [x8, #0x198]
0000000000665ffc	blr	x8
0000000000666000	ldr	w20, [x0, #0x14]
0000000000666004	str	w20, [x22, #0x164]
0000000000666008	ldr	w8, [x27, #0x8]
000000000066600c	cmp	w8, #0x48
0000000000666010	b.ne	0x66604c
0000000000666014	bl	__Z11csGetPTablev
0000000000666018	tbz	w20, #0x0, 0x66604c
000000000066601c	cmp	w20, #0x35
0000000000666020	mov	w8, #0x1
0000000000666024	lsl	x8, x8, x20
0000000000666028	mov	x9, #0x200
000000000066602c	movk	x9, #0x2, lsl #16
0000000000666030	movk	x9, #0x8, lsl #32
0000000000666034	movk	x9, #0x20, lsl #48
0000000000666038	and	x8, x8, x9
000000000066603c	ccmp	x8, #0x0, #0x4, ls
0000000000666040	b.eq	0x6666c4
0000000000666044	mov	w0, #0x495
0000000000666048	bl	__Z16ThrowSNExceptioni
000000000066604c	ldrsb	w8, [x21, #0x17]
0000000000666050	tbnz	w8, #0x1f, 0x666060
0000000000666054	strb	wzr, [x21]
0000000000666058	strb	wzr, [x21, #0x17]
000000000066605c	b	0x66606c
0000000000666060	ldr	x8, [x21]
0000000000666064	strb	wzr, [x8]
0000000000666068	str	xzr, [x21, #0x8]
000000000066606c	ldrsb	w8, [x26, #0x17]
0000000000666070	tbnz	w8, #0x1f, 0x666080
0000000000666074	strb	wzr, [x26]
0000000000666078	strb	wzr, [x26, #0x17]
000000000066607c	b	0x66608c
0000000000666080	ldr	x8, [x26]
0000000000666084	strb	wzr, [x8]
0000000000666088	str	xzr, [x26, #0x8]
000000000066608c	ldr	w20, [x27, #0x8]
0000000000666090	ldr	x8, [x27]
0000000000666094	ldr	x8, [x8, #0x128]
0000000000666098	mov	x0, x27
000000000066609c	blr	x8
00000000006660a0	stp	w0, w20, [sp, #0x28]
00000000006660a4	cmp	w20, w0
00000000006660a8	cset	w20, eq
00000000006660ac	add	x8, sp, #0x2f8
00000000006660b0	add	x8, x8, #0x8
00000000006660b4	stp	xzr, xzr, [x22, #0x150]
00000000006660b8	str	x8, [x22, #0x148]
00000000006660bc	ldr	w8, [x19, #0x8]
00000000006660c0	str	w8, [x22, #0x144]
00000000006660c4	add	x1, x19, #0x10
00000000006660c8	add	x0, sp, #0x298
00000000006660cc	bl	__ZN5ccSetC1ERKS_
00000000006660d0	stp	x27, x24, [sp, #0x8]
00000000006660d4	str	w20, [sp, #0x4]
00000000006660d8	str	x23, [sp, #0x30]
00000000006660dc	str	x21, [sp, #0x40]
00000000006660e0	ldr	w2, [x22, #0x144]
00000000006660e4	add	x19, sp, #0x1b0
00000000006660e8	add	x0, sp, #0x1b0
00000000006660ec	add	x3, sp, #0x298
00000000006660f0	mov	x1, x25
00000000006660f4	mov	x4, #0x0
00000000006660f8	mov	w5, #0x1
00000000006660fc	bl	__ZN10AcidRankerC2ERK10ccMoleculeiRK5ccSetPK12SNQueryMatchb
0000000000666100	add	x27, sp, #0x318
0000000000666104	add	x21, sp, #0xc0
0000000000666108	add	x23, x19, #0x90
000000000066610c	ldr	w8, [x21, #0x1d0]
0000000000666110	cmn	w8, #0x1
0000000000666114	b.eq	0x6663d0
0000000000666118	sub	x0, x29, #0xc0
000000000066611c	mov	x1, x23
0000000000666120	bl	__ZN5ccSetC1ERKS_
0000000000666124	ldr	w1, [x22, #0x144]
0000000000666128	sub	x0, x29, #0xc0
000000000066612c	mov	w2, #0x1
0000000000666130	str	x23, [sp, #0x20]
0000000000666134	bl	__ZN5ccSet6SetMemEib
0000000000666138	add	x0, sp, #0x318
000000000066613c	add	x1, sp, #0x298
0000000000666140	bl	__ZN5ccSetC1ERKS_
0000000000666144	str	x26, [sp, #0x18]
0000000000666148	ldr	w1, [x22, #0x144]
000000000066614c	add	x0, sp, #0x318
0000000000666150	mov	w2, #0x1
0000000000666154	bl	__ZN5ccSet6SetMemEib
0000000000666158	sub	x0, x29, #0xc0
000000000066615c	mov	w1, #-0x1
0000000000666160	bl	__ZNK5ccSet7NextMemEi
0000000000666164	mov	x20, x0
0000000000666168	mov	w26, #0x0
000000000066616c	mov	w22, #0x0
0000000000666170	str	wzr, [sp, #0x50]
0000000000666174	add	x8, sp, #0xc0
0000000000666178	add	x8, x8, #0x90
000000000066617c	str	x8, [sp, #0x48]
0000000000666180	cmn	w20, #0x1
0000000000666184	b.eq	0x66639c
0000000000666188	add	x27, sp, #0x318
000000000066618c	add	x0, sp, #0xc0
0000000000666190	add	x3, sp, #0x318
0000000000666194	mov	x24, x25
0000000000666198	mov	x1, x25
000000000066619c	mov	x2, x20
00000000006661a0	mov	x4, #0x0
00000000006661a4	mov	w5, #0x1
00000000006661a8	bl	__ZN10AcidRankerC2ERK10ccMoleculeiRK5ccSetPK12SNQueryMatchb
00000000006661ac	ldr	w9, [x21, #0x30]
00000000006661b0	ldr	w10, [x21, #0x7c]
00000000006661b4	add	x8, sp, #0xc0
00000000006661b8	ldp	w28, w21, [x8, #0x80]
00000000006661bc	ldr	w23, [x8, #0x88]
00000000006661c0	ldp	w25, w19, [x8, #0x70]
00000000006661c4	ldr	w8, [x8, #0x28]
00000000006661c8	stp	w8, w9, [sp, #0x5c]
00000000006661cc	ldr	w8, [sp, #0xe4]
00000000006661d0	stp	w10, w8, [sp, #0x54]
00000000006661d4	ldr	w0, [x27, #0xac]
00000000006661d8	tbz	w0, #0x1f, 0x6661e8
00000000006661dc	sub	x0, x29, #0xc0
00000000006661e0	bl	__ZNK5ccSet14CountTotalBitsEv
00000000006661e4	str	w0, [x27, #0xac]
00000000006661e8	cmp	w0, #0x2
00000000006661ec	b.ne	0x6662a8
00000000006661f0	add	x11, sp, #0xc0
00000000006661f4	ldr	w8, [x11, #0x40]
00000000006661f8	ldr	w9, [x11, #0x78]
00000000006661fc	cmp	w8, w9
0000000000666200	cset	w8, gt
0000000000666204	ldr	w9, [sp, #0x50]
0000000000666208	orr	w9, w9, w8
000000000066620c	str	w9, [sp, #0x50]
0000000000666210	ldr	w8, [x11, #0x60]
0000000000666214	ldr	w9, [x11, #0x80]
0000000000666218	cmp	w8, w9
000000000066621c	b.gt	0x66629c
0000000000666220	ldr	w8, [x11, #0x64]
0000000000666224	ldr	w9, [x11, #0x84]
0000000000666228	cmp	w8, w9
000000000066622c	b.gt	0x66629c
0000000000666230	ldr	w8, [x11, #0x68]
0000000000666234	ldr	w9, [x11, #0x88]
0000000000666238	cmp	w8, w9
000000000066623c	b.gt	0x66629c
0000000000666240	add	x12, sp, #0xc0
0000000000666244	add	x8, x12, #0x70
0000000000666248	ldur	d0, [x11, #0x34]
000000000066624c	add	x9, x12, #0x44
0000000000666250	add	x10, x12, #0x50
0000000000666254	ldr	d1, [x11, #0x48]
0000000000666258	rev64.2s	v0, v0
000000000066625c	ld1.s	{ v0 }[2], [x9]
0000000000666260	add	x9, x12, #0x3c
0000000000666264	ld1.s	{ v0 }[3], [x10]
0000000000666268	rev64.2s	v1, v1
000000000066626c	ld1.s	{ v1 }[2], [x9]
0000000000666270	add	x9, x12, #0x74
0000000000666274	ld1.s	{ v1 }[3], [x9]
0000000000666278	movi.2d	v2, #0000000000000000
000000000066627c	ld1.s	{ v2 }[1], [x8]
0000000000666280	cmgt.4s	v0, v0, v2
0000000000666284	cmgt.4s	v1, v1, #0
0000000000666288	uzp1.8h	v0, v0, v1
000000000066628c	xtn.8b	v0, v0
0000000000666290	umaxv.8b	b0, v0
0000000000666294	fmov	w8, s0
0000000000666298	tbz	w8, #0x0, 0x666344
000000000066629c	mov	w0, #0x4bb
00000000006662a0	bl	__Z16ThrowSNExceptioni
00000000006662a4	b	0x666344
00000000006662a8	add	x10, sp, #0xc0
00000000006662ac	ldr	d0, [x10, #0x60]
00000000006662b0	add	x11, sp, #0xc0
00000000006662b4	add	x8, x11, #0x68
00000000006662b8	add	x9, x11, #0x34
00000000006662bc	ldur	q1, [x10, #0x38]
00000000006662c0	rev64.2s	v0, v0
00000000006662c4	ld1.s	{ v0 }[2], [x8]
00000000006662c8	ld1.s	{ v0 }[3], [x9]
00000000006662cc	ext.16b	v2, v1, v1, #0x4
00000000006662d0	uzp2.4s	v1, v2, v1
00000000006662d4	cmgt.4s	v1, v1, #0
00000000006662d8	cmgt.4s	v0, v0, #0
00000000006662dc	uzp1.8h	v0, v0, v1
00000000006662e0	xtn.8b	v0, v0
00000000006662e4	umaxv.8b	b0, v0
00000000006662e8	fmov	w8, s0
00000000006662ec	tbnz	w8, #0x0, 0x66633c
00000000006662f0	ldur	d0, [x10, #0x4c]
00000000006662f4	add	x8, x11, #0x48
00000000006662f8	add	x9, x11, #0x74
00000000006662fc	rev64.2s	v0, v0
0000000000666300	ld1.s	{ v0 }[2], [x8]
0000000000666304	ld1.s	{ v0 }[3], [x9]
0000000000666308	cmgt.4s	v0, v0, #0
000000000066630c	xtn.4h	v0, v0
0000000000666310	umov.h	w8, v0[0]
0000000000666314	umov.h	w9, v0[1]
0000000000666318	and	w9, w9, #0x1
000000000066631c	bfi	w8, w9, #1, #1
0000000000666320	umov.h	w9, v0[2]
0000000000666324	and	w9, w9, #0x1
0000000000666328	bfi	w8, w9, #2, #1
000000000066632c	umov.h	w9, v0[3]
0000000000666330	bfi	w8, w9, #3, #29
0000000000666334	and	w8, w8, #0xf
0000000000666338	cbz	w8, 0x666344
000000000066633c	mov	w0, #0x4bb
0000000000666340	bl	__Z16ThrowSNExceptioni
0000000000666344	ldr	w8, [sp, #0x54]
0000000000666348	add	w8, w8, w28
000000000066634c	add	w8, w8, w21
0000000000666350	add	w8, w8, w23
0000000000666354	add	w8, w8, w25
0000000000666358	ldr	w9, [sp, #0x60]
000000000066635c	add	w9, w9, w22
0000000000666360	sub	w9, w9, w19
0000000000666364	sub	w22, w9, w8
0000000000666368	ldp	w9, w8, [sp, #0x58]
000000000066636c	add	w8, w8, w26
; ... (truncated 1624 instructions)
```

### `SNFGAcid::GetAnalogInfix(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const`

- **符号原名**：`__ZNK8SNFGAcid14GetAnalogInfixERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1579 行

```asm
000000000065ae40	stp	x28, x27, [sp, #-0x60]!
000000000065ae44	stp	x26, x25, [sp, #0x10]
000000000065ae48	stp	x24, x23, [sp, #0x20]
000000000065ae4c	stp	x22, x21, [sp, #0x30]
000000000065ae50	stp	x20, x19, [sp, #0x40]
000000000065ae54	stp	x29, x30, [sp, #0x50]
000000000065ae58	add	x29, sp, #0x50
000000000065ae5c	sub	sp, sp, #0x1f0
000000000065ae60	mov	x23, x2
000000000065ae64	str	x0, [sp, #0x8]
000000000065ae68	mov	x28, x8
000000000065ae6c	adrp	x8, 842 ; 0x9a4000
000000000065ae70	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000065ae74	ldr	x8, [x8]
000000000065ae78	stur	x8, [x29, #-0x68]
000000000065ae7c	ldr	x8, [x2]
000000000065ae80	ldr	w21, [x8, #0x8]
000000000065ae84	stur	w21, [x29, #-0xf4]
000000000065ae88	ldr	x8, [x1]
000000000065ae8c	ldr	x8, [x8, #0x20]
000000000065ae90	str	x1, [sp, #0x10]
000000000065ae94	mov	x0, x1
000000000065ae98	blr	x8
000000000065ae9c	mov	x22, x0
000000000065aea0	ldr	x20, [x23]
000000000065aea4	add	x8, sp, #0x130
000000000065aea8	add	x8, x8, #0x8
000000000065aeac	stp	xzr, xzr, [sp, #0x138]
000000000065aeb0	str	x8, [sp, #0x38]
000000000065aeb4	str	x8, [sp, #0x130]
000000000065aeb8	cmn	w21, #0x1
000000000065aebc	b.eq	0x65aedc
000000000065aec0	ldr	x8, [x22]
000000000065aec4	ldr	x8, [x8, #0x198]
000000000065aec8	mov	x0, x22
000000000065aecc	mov	x1, x21
000000000065aed0	blr	x8
000000000065aed4	ldr	w8, [x0, #0x14]
000000000065aed8	b	0x65aee0
000000000065aedc	mov	w8, #0x6
000000000065aee0	stp	wzr, w8, [sp, #0x30]
000000000065aee4	mov	w21, #0x0
000000000065aee8	mov	w25, #0x0
000000000065aeec	str	wzr, [sp, #0x1c]
000000000065aef0	mov	w27, #0x0
000000000065aef4	add	x23, x20, #0x10
000000000065aef8	add	x19, sp, #0xa0
000000000065aefc	add	x8, x19, #0x8
000000000065af00	stp	xzr, x8, [sp, #0x20]
000000000065af04	adrp	x24, 842 ; 0x9a4000
000000000065af08	ldr	x24, [x24, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000065af0c	mov	w20, #0x1
000000000065af10	str	w21, [sp, #0x12c]
000000000065af14	sub	x1, x29, #0xf4
000000000065af18	mov	x0, x22
000000000065af1c	bl	__Z7ccNatchRK10ccMoleculeRKi
000000000065af20	cmp	w21, w0
000000000065af24	b.ge	0x65b7f0
000000000065af28	sub	x1, x29, #0xf4
000000000065af2c	add	x2, sp, #0x12c
000000000065af30	mov	x0, x22
000000000065af34	bl	__Z7ccAatchRK10ccMoleculeRKiS3_
000000000065af38	mov	x1, x0
000000000065af3c	str	w1, [sp, #0x128]
000000000065af40	mov	x0, x23
000000000065af44	bl	__ZNK5ccSet5IsMemEi
000000000065af48	tbz	w0, #0x0, 0x65b54c
000000000065af4c	add	x1, sp, #0x128
000000000065af50	sub	x2, x29, #0xf4
000000000065af54	mov	x0, x22
000000000065af58	mov	x3, x23
000000000065af5c	bl	__Z11ccOtherAtomRK10ccMoleculeRKiS3_PK5ccSet
000000000065af60	str	w0, [sp, #0x124]
000000000065af64	cmn	w0, #0x1
000000000065af68	b.eq	0x65af88
000000000065af6c	add	x1, sp, #0x124
000000000065af70	add	x2, sp, #0x128
000000000065af74	mov	x0, x22
000000000065af78	mov	x3, x23
000000000065af7c	bl	__Z11ccOtherAtomRK10ccMoleculeRKiS3_PK5ccSet
000000000065af80	mov	x21, x0
000000000065af84	b	0x65af8c
000000000065af88	mov	w21, #-0x1
000000000065af8c	sub	x1, x29, #0xf4
000000000065af90	add	x2, sp, #0x12c
000000000065af94	mov	x0, x22
000000000065af98	bl	__Z7ccBatchRK10ccMoleculeRKiS3_
000000000065af9c	mov	x1, x0
000000000065afa0	ldr	x8, [x22]
000000000065afa4	ldr	x8, [x8, #0x1a8]
000000000065afa8	mov	x0, x22
000000000065afac	blr	x8
000000000065afb0	ldr	w26, [x0, #0x1c]
000000000065afb4	ldr	w1, [sp, #0x128]
000000000065afb8	ldr	x8, [x22]
000000000065afbc	ldr	x8, [x8, #0x198]
000000000065afc0	mov	x0, x22
000000000065afc4	blr	x8
000000000065afc8	ldr	w8, [x0, #0x14]
000000000065afcc	str	w8, [sp, #0x120]
000000000065afd0	ldr	w1, [sp, #0x124]
000000000065afd4	cmn	w1, #0x1
000000000065afd8	b.eq	0x65aff4
000000000065afdc	ldr	x8, [x22]
000000000065afe0	ldr	x8, [x8, #0x198]
000000000065afe4	mov	x0, x22
000000000065afe8	blr	x8
000000000065afec	ldr	w8, [x0, #0x14]
000000000065aff0	b	0x65aff8
000000000065aff4	mov	w8, #0x0
000000000065aff8	str	w8, [sp, #0x11c]
000000000065affc	cmn	w21, #0x1
000000000065b000	b.eq	0x65b028
000000000065b004	ldr	x8, [x22]
000000000065b008	ldr	x8, [x8, #0x198]
000000000065b00c	mov	x0, x22
000000000065b010	mov	x1, x21
000000000065b014	blr	x8
000000000065b018	ldr	w21, [x0, #0x14]
000000000065b01c	ldr	w8, [sp, #0x11c]
000000000065b020	cbnz	w8, 0x65b09c
000000000065b024	b	0x65b030
000000000065b028	mov	w21, #0x0
000000000065b02c	cbnz	w8, 0x65b09c
000000000065b030	bl	__Z11csGetPTablev
000000000065b034	ldr	w8, [sp, #0x120]
000000000065b038	cmp	w8, #0x34
000000000065b03c	b.hi	0x65b05c
000000000065b040	lsl	x9, x20, x8
000000000065b044	mov	x10, #0x100
000000000065b048	movk	x10, #0x1, lsl #16
000000000065b04c	movk	x10, #0x4, lsl #32
000000000065b050	movk	x10, #0x10, lsl #48
000000000065b054	tst	x9, x10
000000000065b058	b.ne	0x65b064
000000000065b05c	cmp	w8, #0x54
000000000065b060	b.ne	0x65b09c
000000000065b064	cmp	w26, #0x1
000000000065b068	cinc	w27, w27, eq
000000000065b06c	cmp	w8, #0x8
000000000065b070	b.eq	0x65b54c
000000000065b074	add	x0, sp, #0x120
000000000065b078	bl	__Z20GetChalcogenBaseNameRKi
000000000065b07c	mov	x1, x0
000000000065b080	str	x1, [sp, #0xa0]
000000000065b084	add	x0, sp, #0x130
000000000065b088	add	x3, sp, #0xa0
000000000065b08c	add	x4, sp, #0x40
000000000065b090	mov	x2, x24
000000000065b094	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000065b098	b	0x65b230
000000000065b09c	bl	__Z11csGetPTablev
000000000065b0a0	ldr	w8, [sp, #0x120]
000000000065b0a4	tbnz	w8, #0x0, 0x65b1dc
000000000065b0a8	bl	__Z11csGetPTablev
000000000065b0ac	ldr	w8, [sp, #0x120]
000000000065b0b0	cmp	w8, #0x34
000000000065b0b4	b.hi	0x65b0d4
000000000065b0b8	lsl	x9, x20, x8
000000000065b0bc	mov	x10, #0x100
000000000065b0c0	movk	x10, #0x1, lsl #16
000000000065b0c4	movk	x10, #0x4, lsl #32
000000000065b0c8	movk	x10, #0x10, lsl #48
000000000065b0cc	tst	x9, x10
000000000065b0d0	b.ne	0x65b0dc
000000000065b0d4	cmp	w8, #0x54
000000000065b0d8	b.ne	0x65b264
000000000065b0dc	bl	__Z11csGetPTablev
000000000065b0e0	ldr	w9, [sp, #0x11c]
000000000065b0e4	cmp	w9, #0x34
000000000065b0e8	b.hi	0x65b108
000000000065b0ec	lsl	x8, x20, x9
000000000065b0f0	mov	x10, #0x100
000000000065b0f4	movk	x10, #0x1, lsl #16
000000000065b0f8	movk	x10, #0x4, lsl #32
000000000065b0fc	movk	x10, #0x10, lsl #48
000000000065b100	tst	x8, x10
000000000065b104	b.ne	0x65b110
000000000065b108	cmp	w9, #0x54
000000000065b10c	b.ne	0x65b26c
000000000065b110	cmp	w26, #0x1
000000000065b114	cinc	w27, w27, eq
000000000065b118	add	x0, sp, #0xa0
000000000065b11c	adrp	x1, 734 ; 0x939000
000000000065b120	add	x1, x1, #0xf33 ; literal pool for: "peroxo"
000000000065b124	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000065b128	ldr	w8, [sp, #0x120]
000000000065b12c	ldr	w9, [sp, #0x11c]
000000000065b130	cmp	w8, #0x8
000000000065b134	sub	x21, x29, #0xd0
000000000065b138	b.ne	0x65b144
000000000065b13c	cmp	w9, #0x8
000000000065b140	b.eq	0x65b514
000000000065b144	cmp	w8, w9
000000000065b148	b.ne	0x65b240
000000000065b14c	add	x0, sp, #0x120
000000000065b150	bl	__Z20GetChalcogenBaseNameRKi
000000000065b154	mov	x1, x0
000000000065b158	add	x8, sp, #0x40
000000000065b15c	adrp	x0, 708 ; 0x91f000
000000000065b160	add	x0, x0, #0x7bf ; literal pool for: "di"
000000000065b164	bl	0x8891e4 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
000000000065b168	add	x0, sp, #0x40
000000000065b16c	adrp	x1, 734 ; 0x939000
000000000065b170	add	x1, x1, #0xf33 ; literal pool for: "peroxo"
000000000065b174	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000065b178	ldp	x19, x8, [x0]
000000000065b17c	stur	x8, [x29, #-0xd0]
000000000065b180	ldur	x8, [x0, #0xf]
000000000065b184	stur	x8, [x21, #0x7]
000000000065b188	sub	x26, x29, #0xd0
000000000065b18c	ldrb	w21, [x0, #0x17]
000000000065b190	stp	xzr, xzr, [x0, #0x8]
000000000065b194	str	xzr, [x0]
000000000065b198	ldrsb	w8, [sp, #0xb7]
000000000065b19c	tbz	w8, #0x1f, 0x65b1a8
000000000065b1a0	ldr	x0, [sp, #0xa0]
000000000065b1a4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000065b1a8	str	x19, [sp, #0xa0]
000000000065b1ac	ldur	x8, [x29, #-0xd0]
000000000065b1b0	ldr	x9, [sp, #0x28]
000000000065b1b4	str	x8, [x9]
000000000065b1b8	ldur	x8, [x26, #0x7]
000000000065b1bc	stur	x8, [x9, #0x7]
000000000065b1c0	strb	w21, [sp, #0xb7]
000000000065b1c4	ldrsb	w8, [sp, #0x57]
000000000065b1c8	tbz	w8, #0x1f, 0x65b1d4
000000000065b1cc	ldr	x0, [sp, #0x40]
000000000065b1d0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000065b1d4	add	x19, sp, #0xa0
000000000065b1d8	b	0x65b514
000000000065b1dc	cmp	w8, #0x35
000000000065b1e0	b.hi	0x65b200
000000000065b1e4	lsl	x9, x20, x8
000000000065b1e8	mov	x10, #0x200
000000000065b1ec	movk	x10, #0x2, lsl #16
000000000065b1f0	movk	x10, #0x8, lsl #32
000000000065b1f4	movk	x10, #0x20, lsl #48
000000000065b1f8	tst	x9, x10
000000000065b1fc	b.ne	0x65b208
000000000065b200	cmp	w8, #0x55
000000000065b204	b.ne	0x65b0a8
000000000065b208	add	x0, sp, #0x120
000000000065b20c	bl	__Z19GetHalogenInfixNameRKi
000000000065b210	mov	x1, x0
000000000065b214	str	x1, [sp, #0xa0]
000000000065b218	add	x0, sp, #0x130
000000000065b21c	add	x3, sp, #0xa0
000000000065b220	add	x4, sp, #0x40
000000000065b224	mov	x2, x24
; ... (truncated 1329 instructions)
```

### `SNFGAcid::GetAminoAcidLocant(SNNamedObject const&, SNFunctionalGroup const*, std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>> const&, std::__1::map<int, SNLocant, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, SNLocant>>>&, bool) const`

- **符号原名**：`__ZNK8SNFGAcid18GetAminoAcidLocantERK13SNNamedObjectPK17SNFunctionalGroupRKNSt3__16vectorIP24SNNamedObjectSubstituentNS6_9allocatorIS9_EEEERNS6_3mapIi8SNLocantNS6_4lessIiEENSA_INS6_4pairIKiSG_EEEEEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1550 行

```asm
0000000000668308	stp	d9, d8, [sp, #-0x70]!
000000000066830c	stp	x28, x27, [sp, #0x10]
0000000000668310	stp	x26, x25, [sp, #0x20]
0000000000668314	stp	x24, x23, [sp, #0x30]
0000000000668318	stp	x22, x21, [sp, #0x40]
000000000066831c	stp	x20, x19, [sp, #0x50]
0000000000668320	stp	x29, x30, [sp, #0x60]
0000000000668324	add	x29, sp, #0x60
0000000000668328	sub	sp, sp, #0x520
000000000066832c	str	x4, [sp, #0x68]
0000000000668330	str	x3, [sp, #0x18]
0000000000668334	mov	x22, x2
0000000000668338	mov	x23, x1
000000000066833c	mov	x19, x8
0000000000668340	ldr	x8, [x1]
0000000000668344	ldr	x8, [x8, #0x20]
0000000000668348	mov	x0, x1
000000000066834c	blr	x8
0000000000668350	mov	x20, x0
0000000000668354	sub	x0, x29, #0xc0
0000000000668358	mov	w1, #-0x1
000000000066835c	bl	__ZN5ccSetC1Ei
0000000000668360	sub	x8, x29, #0xd8
0000000000668364	add	x8, x8, #0x8
0000000000668368	stp	xzr, xzr, [x29, #-0xd0]
000000000066836c	str	x8, [sp, #0x10]
0000000000668370	stp	xzr, x8, [x29, #-0xe0]
0000000000668374	sub	x8, x29, #0xf0
0000000000668378	add	x8, x8, #0x8
000000000066837c	stp	x8, xzr, [x29, #-0xf0]
0000000000668380	add	x0, sp, #0x438
0000000000668384	mov	w1, #-0x1
0000000000668388	bl	__ZN5ccSetC1Ei
000000000066838c	ldr	x8, [x20]
0000000000668390	ldr	x8, [x8, #0x130]
0000000000668394	mov	x0, x20
0000000000668398	blr	x8
000000000066839c	sub	w2, w0, #0x1
00000000006683a0	add	x0, sp, #0x438
00000000006683a4	mov	w1, #0x0
00000000006683a8	bl	__ZN5ccSet9FillRangeEii
00000000006683ac	add	x0, sp, #0x3e0
00000000006683b0	mov	w1, #-0x1
00000000006683b4	bl	__ZN5ccSetC1Ei
00000000006683b8	ldr	x8, [x23, #0x258]
00000000006683bc	add	x9, x23, #0x260
00000000006683c0	cmp	x8, #0x0
00000000006683c4	str	x9, [sp, #0x60]
00000000006683c8	csel	x8, x9, x8, eq
00000000006683cc	add	x1, x8, #0x308
00000000006683d0	add	x8, sp, #0x330
00000000006683d4	add	x0, sp, #0x438
00000000006683d8	bl	__ZNK5ccSetmiERKS_
00000000006683dc	add	x8, sp, #0x388
00000000006683e0	add	x0, sp, #0x330
00000000006683e4	add	x1, sp, #0x3e0
00000000006683e8	bl	__ZNK5ccSetmiERKS_
00000000006683ec	add	x0, sp, #0x330
00000000006683f0	bl	__ZN5ccSetD1Ev
00000000006683f4	add	x8, sp, #0x2d8
00000000006683f8	add	x1, sp, #0x388
00000000006683fc	mov	x0, x20
0000000000668400	bl	__Z10ccAlpha_AARK10ccMoleculeRK5ccSet
0000000000668404	ldr	x8, [x23, #0x258]
0000000000668408	cmp	x8, #0x0
000000000066840c	ldr	x9, [sp, #0x60]
0000000000668410	csel	x8, x9, x8, eq
0000000000668414	add	x0, x8, #0x308
0000000000668418	add	x8, sp, #0x220
000000000066841c	add	x1, sp, #0x3e0
0000000000668420	bl	__ZNK5ccSetplERKS_
0000000000668424	add	x8, sp, #0x1c0
0000000000668428	mov	x0, x20
000000000066842c	mov	w1, #0x6
0000000000668430	mov	w2, #0x0
0000000000668434	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
0000000000668438	add	x8, sp, #0x280
000000000066843c	add	x0, sp, #0x220
0000000000668440	add	x1, sp, #0x1c0
0000000000668444	bl	__ZNK5ccSetmiERKS_
0000000000668448	add	x8, sp, #0x330
000000000066844c	add	x0, sp, #0x2d8
0000000000668450	add	x1, sp, #0x280
0000000000668454	bl	__ZNK5ccSetanERKS_
0000000000668458	add	x0, sp, #0x280
000000000066845c	bl	__ZN5ccSetD1Ev
0000000000668460	add	x0, sp, #0x1c0
0000000000668464	bl	__ZN5ccSetD1Ev
0000000000668468	add	x0, sp, #0x220
000000000066846c	bl	__ZN5ccSetD1Ev
0000000000668470	add	x0, sp, #0x2d8
0000000000668474	bl	__ZN5ccSetD1Ev
0000000000668478	add	x0, sp, #0x2d8
000000000066847c	mov	w1, #-0x1
0000000000668480	bl	__ZN5ccSetC1Ei
0000000000668484	add	x0, sp, #0x330
0000000000668488	mov	w1, #-0x1
000000000066848c	bl	__ZNK5ccSet7NextMemEi
0000000000668490	mov	x21, x0
0000000000668494	str	x20, [sp, #0x40]
0000000000668498	add	x20, sp, #0x220
000000000066849c	adrp	x24, 828 ; 0x9a4000
00000000006684a0	ldr	x24, [x24, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000006684a4	mov	x26, #0x7ffffffffffffffc
00000000006684a8	mov	x27, #0x3fffffffffffffff
00000000006684ac	cmn	w21, #0x1
00000000006684b0	b.eq	0x6685b0
00000000006684b4	ldr	x0, [sp, #0x40]
00000000006684b8	ldr	x8, [x0]
00000000006684bc	ldr	x8, [x8, #0x198]
00000000006684c0	mov	x1, x21
00000000006684c4	blr	x8
00000000006684c8	ldr	w1, [x0, #0x14]
00000000006684cc	str	w1, [sp, #0x220]
00000000006684d0	add	x0, sp, #0x2d8
00000000006684d4	mov	w2, #0x1
00000000006684d8	bl	__ZN5ccSet6SetMemEib
00000000006684dc	str	x20, [sp, #0x280]
00000000006684e0	sub	x0, x29, #0xf0
00000000006684e4	add	x1, sp, #0x220
00000000006684e8	add	x3, sp, #0x280
00000000006684ec	add	x4, sp, #0x1c0
00000000006684f0	mov	x2, x24
00000000006684f4	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS3_IS6_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
00000000006684f8	mov	x25, x0
00000000006684fc	ldr	x10, [x0, #0x30]
0000000000668500	mov	x8, x0
0000000000668504	ldr	x9, [x8, #0x38]!
0000000000668508	cmp	x10, x9
000000000066850c	b.eq	0x66851c
0000000000668510	str	w21, [x10], #0x4
0000000000668514	str	x10, [x25, #0x30]
0000000000668518	b	0x66859c
000000000066851c	add	x9, x25, #0x28
0000000000668520	ldr	x0, [x9]
0000000000668524	sub	x11, x10, x0
0000000000668528	asr	x28, x11, #2
000000000066852c	add	x12, x28, #0x1
0000000000668530	lsr	x13, x12, #62
0000000000668534	cbnz	x13, 0x669790
0000000000668538	asr	x9, x11, #1
000000000066853c	cmp	x9, x12
0000000000668540	csel	x9, x9, x12, hi
0000000000668544	cmp	x11, x26
0000000000668548	csel	x1, x9, x27, lo
000000000066854c	cbz	x1, 0x668564
0000000000668550	mov	x0, x8
0000000000668554	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000668558	mov	x8, x0
000000000066855c	ldp	x0, x10, [x25, #0x28]
0000000000668560	b	0x668568
0000000000668564	mov	x8, #0x0
0000000000668568	add	x9, x8, x28, lsl #2
000000000066856c	mov	x11, x9
0000000000668570	str	w21, [x11], #0x4
0000000000668574	cmp	x10, x0
0000000000668578	b.eq	0x668588
000000000066857c	ldr	w12, [x10, #-0x4]!
0000000000668580	str	w12, [x9, #-0x4]!
0000000000668584	b	0x668574
0000000000668588	add	x8, x8, x1, lsl #2
000000000066858c	stp	x9, x11, [x25, #0x28]
0000000000668590	str	x8, [x25, #0x38]
0000000000668594	cbz	x0, 0x66859c
0000000000668598	bl	0x889280 ; symbol stub for: __ZdlPv
000000000066859c	add	x0, sp, #0x330
00000000006685a0	mov	x1, x21
00000000006685a4	bl	__ZNK5ccSet7NextMemEi
00000000006685a8	mov	x21, x0
00000000006685ac	b	0x6684ac
00000000006685b0	ldr	x8, [sp, #0x18]
00000000006685b4	ldp	x20, x8, [x8]
00000000006685b8	cmp	x20, x8
00000000006685bc	b.eq	0x6686f0
00000000006685c0	add	x26, sp, #0x220
00000000006685c4	adrp	x21, 828 ; 0x9a4000
00000000006685c8	ldr	x21, [x21, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000006685cc	mov	x28, #0x3fffffffffffffff
00000000006685d0	ldr	x0, [x20]
00000000006685d4	ldr	x8, [x0]
00000000006685d8	ldr	x8, [x8, #0x208]
00000000006685dc	blr	x8
00000000006685e0	mov	w1, #-0x1
00000000006685e4	bl	__ZNK5ccSet7NextMemEi
00000000006685e8	mov	x24, x0
00000000006685ec	ldr	x0, [sp, #0x40]
00000000006685f0	ldr	x8, [x0]
00000000006685f4	ldr	x8, [x8, #0x198]
00000000006685f8	mov	x1, x24
00000000006685fc	blr	x8
0000000000668600	ldr	w8, [x0, #0x14]
0000000000668604	str	w8, [sp, #0x220]
0000000000668608	sub	x0, x29, #0xc0
000000000066860c	mov	x1, x24
0000000000668610	mov	w2, #0x1
0000000000668614	bl	__ZN5ccSet6SetMemEib
0000000000668618	str	x26, [sp, #0x280]
000000000066861c	sub	x0, x29, #0xd8
0000000000668620	add	x1, sp, #0x220
0000000000668624	add	x3, sp, #0x280
0000000000668628	add	x4, sp, #0x1c0
000000000066862c	mov	x2, x21
0000000000668630	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS3_IS6_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
0000000000668634	mov	x25, x0
0000000000668638	ldr	x10, [x0, #0x30]
000000000066863c	mov	x8, x0
0000000000668640	ldr	x9, [x8, #0x38]!
0000000000668644	cmp	x10, x9
0000000000668648	b.eq	0x668658
000000000066864c	str	w24, [x10], #0x4
0000000000668650	str	x10, [x25, #0x30]
0000000000668654	b	0x6686dc
0000000000668658	add	x9, x25, #0x28
000000000066865c	ldr	x0, [x9]
0000000000668660	sub	x11, x10, x0
0000000000668664	asr	x27, x11, #2
0000000000668668	add	x12, x27, #0x1
000000000066866c	lsr	x13, x12, #62
0000000000668670	cbnz	x13, 0x66979c
0000000000668674	asr	x9, x11, #1
0000000000668678	cmp	x9, x12
000000000066867c	csel	x9, x9, x12, hi
0000000000668680	mov	x12, #0x7ffffffffffffffc
0000000000668684	cmp	x11, x12
0000000000668688	csel	x1, x9, x28, lo
000000000066868c	cbz	x1, 0x6686a4
0000000000668690	mov	x0, x8
0000000000668694	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000668698	mov	x8, x0
000000000066869c	ldp	x0, x10, [x25, #0x28]
00000000006686a0	b	0x6686a8
00000000006686a4	mov	x8, #0x0
00000000006686a8	add	x9, x8, x27, lsl #2
00000000006686ac	mov	x11, x9
00000000006686b0	str	w24, [x11], #0x4
00000000006686b4	cmp	x10, x0
00000000006686b8	b.eq	0x6686c8
00000000006686bc	ldr	w12, [x10, #-0x4]!
00000000006686c0	str	w12, [x9, #-0x4]!
00000000006686c4	b	0x6686b4
00000000006686c8	add	x8, x8, x1, lsl #2
00000000006686cc	stp	x9, x11, [x25, #0x28]
00000000006686d0	str	x8, [x25, #0x38]
00000000006686d4	cbz	x0, 0x6686dc
00000000006686d8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006686dc	add	x20, x20, #0x8
00000000006686e0	ldr	x8, [sp, #0x18]
00000000006686e4	ldr	x8, [x8, #0x8]
00000000006686e8	cmp	x20, x8
00000000006686ec	b.ne	0x6685d0
; ... (truncated 1300 instructions)
```

### `SNFGAcid::GetParentSuffixName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const`

- **符号原名**：`__ZNK8SNFGAcid19GetParentSuffixNameERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1159 行

```asm
000000000065894c	sub	sp, sp, #0x1f0
0000000000658950	stp	x28, x27, [sp, #0x190]
0000000000658954	stp	x26, x25, [sp, #0x1a0]
0000000000658958	stp	x24, x23, [sp, #0x1b0]
000000000065895c	stp	x22, x21, [sp, #0x1c0]
0000000000658960	stp	x20, x19, [sp, #0x1d0]
0000000000658964	stp	x29, x30, [sp, #0x1e0]
0000000000658968	add	x29, sp, #0x1e0
000000000065896c	mov	x20, x2
0000000000658970	mov	x21, x1
0000000000658974	mov	x22, x0
0000000000658978	mov	x19, x8
000000000065897c	adrp	x8, 844 ; 0x9a4000
0000000000658980	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000658984	ldr	x8, [x8]
0000000000658988	stur	x8, [x29, #-0x68]
000000000065898c	ldr	x8, [x0]
0000000000658990	ldr	x9, [x8, #0x130]
0000000000658994	sub	x8, x29, #0xc0
0000000000658998	blr	x9
000000000065899c	ldr	x8, [x22]
00000000006589a0	ldr	x9, [x8, #0x1b0]
00000000006589a4	sub	x8, x29, #0xd8
00000000006589a8	mov	x0, x22
00000000006589ac	mov	x1, x21
00000000006589b0	mov	x2, x20
00000000006589b4	blr	x9
00000000006589b8	ldr	x8, [x22]
00000000006589bc	ldr	x9, [x8, #0x1b8]
00000000006589c0	add	x8, sp, #0xf0
00000000006589c4	mov	x0, x22
00000000006589c8	mov	x1, x21
00000000006589cc	mov	x2, x20
00000000006589d0	blr	x9
00000000006589d4	stp	xzr, xzr, [sp, #0xd0]
00000000006589d8	str	xzr, [sp, #0xe0]
00000000006589dc	stp	xzr, xzr, [sp, #0xb0]
00000000006589e0	str	xzr, [sp, #0xc0]
00000000006589e4	stp	xzr, xzr, [sp, #0x98]
00000000006589e8	str	xzr, [sp, #0xa8]
00000000006589ec	ldr	x8, [x21]
00000000006589f0	ldr	x8, [x8, #0x20]
00000000006589f4	mov	x0, x21
00000000006589f8	blr	x8
00000000006589fc	mov	x1, x0
0000000000658a00	ldr	x8, [x22]
0000000000658a04	ldr	x8, [x8, #0x80]
0000000000658a08	mov	x0, x22
0000000000658a0c	mov	x2, x20
0000000000658a10	blr	x8
0000000000658a14	mov	x25, x0
0000000000658a18	ldr	x8, [x21]
0000000000658a1c	ldr	x8, [x8, #0x20]
0000000000658a20	mov	x0, x21
0000000000658a24	blr	x8
0000000000658a28	ldr	x8, [x20]
0000000000658a2c	ldr	w1, [x8, #0x8]
0000000000658a30	ldr	x8, [x0]
0000000000658a34	ldr	x8, [x8, #0x198]
0000000000658a38	blr	x8
0000000000658a3c	ldr	w23, [x0, #0x14]
0000000000658a40	ldr	x8, [x21]
0000000000658a44	ldr	x8, [x8, #0x20]
0000000000658a48	mov	x0, x21
0000000000658a4c	blr	x8
0000000000658a50	add	x8, sp, #0x40
0000000000658a54	mov	x1, x23
0000000000658a58	mov	w2, #0x0
0000000000658a5c	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
0000000000658a60	ldr	x8, [x20]
0000000000658a64	add	x1, x8, #0x10
0000000000658a68	add	x0, sp, #0x40
0000000000658a6c	bl	__ZNK5ccSet10IntersectsERKS_
0000000000658a70	mov	x24, x0
0000000000658a74	add	x26, sp, #0xb0
0000000000658a78	add	x0, sp, #0x40
0000000000658a7c	bl	__ZN5ccSetD1Ev
0000000000658a80	cbz	w25, 0x658ce4
0000000000658a84	ldr	w28, [x22, #0x8]
0000000000658a88	ldr	x8, [x22]
0000000000658a8c	ldr	x8, [x8, #0x128]
0000000000658a90	mov	x0, x22
0000000000658a94	blr	x8
0000000000658a98	mov	x25, x0
0000000000658a9c	ldr	x8, [x21]
0000000000658aa0	ldr	x8, [x8, #0x60]
0000000000658aa4	mov	x0, x21
0000000000658aa8	blr	x8
0000000000658aac	cbz	w0, 0x658aec
0000000000658ab0	ldr	x8, [x22]
0000000000658ab4	ldr	x9, [x8, #0x1a0]
0000000000658ab8	add	x8, sp, #0x40
0000000000658abc	mov	x0, x22
0000000000658ac0	mov	x1, x21
0000000000658ac4	mov	x2, x20
0000000000658ac8	blr	x9
0000000000658acc	ldrsb	w8, [sp, #0xe7]
0000000000658ad0	tbz	w8, #0x1f, 0x658adc
0000000000658ad4	ldr	x0, [sp, #0xd0]
0000000000658ad8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000658adc	ldr	q0, [sp, #0x40]
0000000000658ae0	str	q0, [x26, #0x20]
0000000000658ae4	ldr	x8, [sp, #0x50]
0000000000658ae8	str	x8, [sp, #0xe0]
0000000000658aec	ldrsb	w27, [sp, #0xe7]
0000000000658af0	tbnz	w27, #0x1f, 0x658b14
0000000000658af4	cbz	w27, 0x658b80
0000000000658af8	and	x8, x27, #0xff
0000000000658afc	sub	x3, x8, #0x1
0000000000658b00	add	x8, sp, #0xd0
0000000000658b04	ldrb	w8, [x8, x3]
0000000000658b08	cmp	w8, #0x29
0000000000658b0c	b.eq	0x658b30
0000000000658b10	b	0x658b80
0000000000658b14	ldr	x8, [sp, #0xd8]
0000000000658b18	cbz	x8, 0x658ba8
0000000000658b1c	sub	x3, x8, #0x1
0000000000658b20	ldr	x8, [sp, #0xd0]
0000000000658b24	ldrb	w8, [x8, x3]
0000000000658b28	cmp	w8, #0x29
0000000000658b2c	b.ne	0x658ba8
0000000000658b30	add	x0, sp, #0x40
0000000000658b34	add	x1, sp, #0xd0
0000000000658b38	add	x4, sp, #0x20
0000000000658b3c	mov	x2, #0x0
0000000000658b40	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
0000000000658b44	add	x26, sp, #0xb0
0000000000658b48	ldrsb	w8, [sp, #0xe7]
0000000000658b4c	tbz	w8, #0x1f, 0x658b58
0000000000658b50	ldr	x0, [sp, #0xd0]
0000000000658b54	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000658b58	ldr	q0, [sp, #0x40]
0000000000658b5c	str	q0, [x26, #0x20]
0000000000658b60	ldr	x8, [sp, #0x50]
0000000000658b64	str	x8, [sp, #0xe0]
0000000000658b68	adrp	x1, 702 ; 0x916000
0000000000658b6c	add	x1, x1, #0x395 ; literal pool for: ")"
0000000000658b70	add	x0, sp, #0x98
0000000000658b74	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000658b78	ldrsb	w27, [sp, #0xe7]
0000000000658b7c	tbnz	w27, #0x1f, 0x658ba8
0000000000658b80	adrp	x1, 737 ; 0x939000
0000000000658b84	add	x1, x1, #0xee6 ; literal pool for: "ido"
0000000000658b88	add	x0, sp, #0xd0
0000000000658b8c	bl	0x889bf8 ; symbol stub for: _strstr
0000000000658b90	cbz	x0, 0x658c9c
0000000000658b94	mov	w8, #0x0
0000000000658b98	mov	x9, x27
0000000000658b9c	and	x10, x9, #0xff
0000000000658ba0	add	x26, sp, #0xd0
0000000000658ba4	b	0x658bc8
0000000000658ba8	ldr	x26, [sp, #0xd0]
0000000000658bac	adrp	x1, 737 ; 0x939000
0000000000658bb0	add	x1, x1, #0xee6 ; literal pool for: "ido"
0000000000658bb4	mov	x0, x26
0000000000658bb8	bl	0x889bf8 ; symbol stub for: _strstr
0000000000658bbc	cbz	x0, 0x658c9c
0000000000658bc0	mov	w8, #0x1
0000000000658bc4	ldr	x10, [sp, #0xd8]
0000000000658bc8	add	x9, x26, x10
0000000000658bcc	cbz	x10, 0x658c34
0000000000658bd0	adrp	x11, 737 ; 0x939000
0000000000658bd4	add	x11, x11, #0xee6 ; literal pool for: "ido"
0000000000658bd8	mov	x12, x26
0000000000658bdc	mov	x10, x9
0000000000658be0	ldrb	w13, [x12]
0000000000658be4	cmp	w13, #0x69
0000000000658be8	b.eq	0x658bfc
0000000000658bec	add	x12, x12, #0x1
0000000000658bf0	cmp	x12, x9
0000000000658bf4	b.ne	0x658be0
0000000000658bf8	b	0x658c38
0000000000658bfc	mov	w13, #0x1
0000000000658c00	cmp	x13, #0x3
0000000000658c04	b.eq	0x658c2c
0000000000658c08	add	x14, x12, x13
0000000000658c0c	cmp	x14, x9
0000000000658c10	b.eq	0x658c38
0000000000658c14	ldrb	w14, [x14]
0000000000658c18	ldrb	w15, [x11, x13]
0000000000658c1c	add	x13, x13, #0x1
0000000000658c20	cmp	w14, w15
0000000000658c24	b.eq	0x658c00
0000000000658c28	b	0x658bec
0000000000658c2c	mov	x10, x12
0000000000658c30	b	0x658bec
0000000000658c34	mov	x10, x9
0000000000658c38	sub	x11, x10, x26
0000000000658c3c	cmp	x10, x9
0000000000658c40	csinv	x9, x11, xzr, ne
0000000000658c44	cbz	w8, 0x658c50
0000000000658c48	ldr	x8, [sp, #0xd8]
0000000000658c4c	b	0x658c54
0000000000658c50	and	x8, x27, #0xff
0000000000658c54	sub	x10, x8, #0x3
0000000000658c58	cmp	x9, x10
0000000000658c5c	b.ne	0x658c9c
0000000000658c60	sub	x3, x8, #0x1
0000000000658c64	add	x0, sp, #0x40
0000000000658c68	add	x1, sp, #0xd0
0000000000658c6c	add	x4, sp, #0x20
0000000000658c70	mov	x2, #0x0
0000000000658c74	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
0000000000658c78	ldrsb	w8, [sp, #0xe7]
0000000000658c7c	add	x26, sp, #0xb0
0000000000658c80	tbz	w8, #0x1f, 0x658c8c
0000000000658c84	ldr	x0, [sp, #0xd0]
0000000000658c88	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000658c8c	ldr	q0, [sp, #0x40]
0000000000658c90	str	q0, [x26, #0x20]
0000000000658c94	ldr	x8, [sp, #0x50]
0000000000658c98	str	x8, [sp, #0xe0]
0000000000658c9c	cmp	w28, w25
0000000000658ca0	add	x26, sp, #0xb0
0000000000658ca4	b.eq	0x658ce4
0000000000658ca8	ldr	x8, [x22]
0000000000658cac	ldr	x9, [x8, #0x1a8]
0000000000658cb0	add	x8, sp, #0x40
0000000000658cb4	mov	x0, x22
0000000000658cb8	mov	x1, x21
0000000000658cbc	mov	x2, x20
0000000000658cc0	blr	x9
0000000000658cc4	ldrsb	w8, [sp, #0xc7]
0000000000658cc8	tbz	w8, #0x1f, 0x658cd4
0000000000658ccc	ldr	x0, [sp, #0xb0]
0000000000658cd0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000658cd4	ldr	q0, [sp, #0x40]
0000000000658cd8	str	q0, [x26]
0000000000658cdc	ldr	x8, [sp, #0x50]
0000000000658ce0	str	x8, [sp, #0xc0]
0000000000658ce4	ldursb	w9, [x29, #-0xa9]
0000000000658ce8	and	x8, x9, #0xff
0000000000658cec	tbnz	w9, #0x1f, 0x658d2c
0000000000658cf0	cmp	w8, #0x4
0000000000658cf4	b.eq	0x658d7c
0000000000658cf8	cmp	w8, #0x7
0000000000658cfc	b.ne	0x658d94
0000000000658d00	ldur	w9, [x29, #-0xc0]
0000000000658d04	mov	w10, #0x7369
0000000000658d08	movk	w10, #0x636f, lsl #16
0000000000658d0c	eor	w9, w9, w10
0000000000658d10	ldur	w10, [x26, #0x73]
0000000000658d14	mov	w11, #0x7963
0000000000658d18	movk	w11, #0x6e61, lsl #16
0000000000658d1c	eor	w10, w10, w11
0000000000658d20	orr	w9, w9, w10
0000000000658d24	cbnz	w9, 0x658d94
0000000000658d28	b	0x658f5c
0000000000658d2c	ldur	x9, [x29, #-0xb8]
0000000000658d30	cmp	x9, #0x4
; ... (truncated 909 instructions)
```

### `SNFGAcid::GetAnalogName(SNNamedObject const&, std::__1::multimap<SNLocant, SNFunctionalGroupMatch, std::__1::less<SNLocant>, std::__1::allocator<std::__1::pair<SNLocant const, SNFunctionalGroupMatch>>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const`

- **符号原名**：`__ZNK8SNFGAcid13GetAnalogNameERK13SNNamedObjectRKNSt3__18multimapI8SNLocant22SNFunctionalGroupMatchNS3_4lessIS5_EENS3_9allocatorINS3_4pairIKS5_S6_EEEEEERNS3_12basic_stringIcNS3_11char_traitsIcEENS9_IcEEEESM_SM_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：988 行

```asm
0000000000661320	stp	x28, x27, [sp, #-0x60]!
0000000000661324	stp	x26, x25, [sp, #0x10]
0000000000661328	stp	x24, x23, [sp, #0x20]
000000000066132c	stp	x22, x21, [sp, #0x30]
0000000000661330	stp	x20, x19, [sp, #0x40]
0000000000661334	stp	x29, x30, [sp, #0x50]
0000000000661338	add	x29, sp, #0x50
000000000066133c	sub	sp, sp, #0x390
0000000000661340	mov	x22, x5
0000000000661344	str	x4, [sp, #0x40]
0000000000661348	str	x3, [sp, #0x10]
000000000066134c	mov	x20, x2
0000000000661350	mov	x19, x1
0000000000661354	mov	x21, x0
0000000000661358	add	x25, sp, #0x170
000000000066135c	adrp	x8, 835 ; 0x9a4000
0000000000661360	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000661364	ldr	x8, [x8]
0000000000661368	stur	x8, [x29, #-0x68]
000000000066136c	bl	__Z13GetHalogenSetv
0000000000661370	str	x0, [sp, #0x50]
0000000000661374	bl	__Z15GetChalcogenSetv
0000000000661378	mov	x26, x0
000000000066137c	ldr	x8, [x19]
0000000000661380	ldr	x8, [x8, #0x20]
0000000000661384	str	x19, [sp, #0x8]
0000000000661388	mov	x0, x19
000000000066138c	blr	x8
0000000000661390	str	x20, [sp, #0x28]
0000000000661394	ldr	x28, [x20], #0x8
0000000000661398	str	x20, [sp, #0x30]
000000000066139c	cmp	x28, x20
00000000006613a0	b.eq	0x661f78
00000000006613a4	mov	x27, x0
00000000006613a8	sub	x8, x29, #0xd8
00000000006613ac	add	x8, x8, #0x8
00000000006613b0	str	x8, [sp, #0x58]
00000000006613b4	ldr	x8, [sp, #0x10]
00000000006613b8	add	x8, x8, #0x8
00000000006613bc	str	x8, [sp]
00000000006613c0	add	x8, sp, #0x258
00000000006613c4	add	x8, x8, #0x8
00000000006613c8	str	x8, [sp, #0x38]
00000000006613cc	add	x8, sp, #0x238
00000000006613d0	add	x8, x8, #0x8
00000000006613d4	str	x8, [sp, #0x48]
00000000006613d8	ldr	x8, [sp, #0x58]
00000000006613dc	stp	xzr, xzr, [x8]
00000000006613e0	add	x20, x28, #0x80
00000000006613e4	str	x8, [x25, #0x198]
00000000006613e8	add	x8, sp, #0x258
00000000006613ec	mov	x0, x27
00000000006613f0	mov	x1, x20
00000000006613f4	bl	__Z10ccAlpha_AARK10ccMoleculeRKi
00000000006613f8	add	x23, x28, #0x88
00000000006613fc	add	x8, sp, #0x2b0
0000000000661400	add	x0, sp, #0x258
0000000000661404	mov	x1, x23
0000000000661408	bl	__ZNK5ccSetanERKS_
000000000066140c	add	x0, sp, #0x258
0000000000661410	bl	__ZN5ccSetD1Ev
0000000000661414	ldr	w24, [x20]
0000000000661418	add	x0, sp, #0x2b0
000000000066141c	mov	w1, #-0x1
0000000000661420	bl	__ZNK5ccSet7NextMemEi
0000000000661424	mov	x1, x0
0000000000661428	str	w1, [sp, #0x254]
000000000066142c	cmn	w1, #0x1
0000000000661430	b.eq	0x6616e0
0000000000661434	ldr	x8, [x27]
0000000000661438	ldr	x8, [x8, #0x198]
000000000066143c	mov	x0, x27
0000000000661440	blr	x8
0000000000661444	ldr	w1, [x0, #0x14]
0000000000661448	str	w1, [sp, #0x1e0]
000000000066144c	mov	x0, x26
0000000000661450	bl	__ZNK5ccSet5IsMemEi
0000000000661454	tbz	w0, #0x0, 0x6614dc
0000000000661458	ldr	x12, [x25, #0x1a0]
000000000066145c	cbz	x12, 0x6614ac
0000000000661460	ldr	w8, [sp, #0x1e0]
0000000000661464	ldr	x13, [sp, #0x58]
0000000000661468	mov	x9, x12
000000000066146c	mov	x10, x13
0000000000661470	ldr	w11, [x12, #0x1c]
0000000000661474	add	x12, x12, #0x8
0000000000661478	cmp	w11, w8
000000000066147c	csel	x12, x12, x9, lt
0000000000661480	csel	x13, x13, x9, lt
0000000000661484	ldr	x12, [x12]
0000000000661488	cbnz	x12, 0x661468
000000000066148c	ldr	x12, [sp, #0x58]
0000000000661490	cmp	x13, x12
0000000000661494	b.eq	0x6614ac
0000000000661498	cmp	w11, w8
000000000066149c	csel	x9, x10, x9, lt
00000000006614a0	ldr	w9, [x9, #0x1c]
00000000006614a4	cmp	w8, w9
00000000006614a8	b.ge	0x661684
00000000006614ac	add	x8, sp, #0x1e0
00000000006614b0	str	x8, [x25, #0xe8]
00000000006614b4	sub	x0, x29, #0xd8
00000000006614b8	add	x1, sp, #0x1e0
00000000006614bc	add	x3, sp, #0x258
00000000006614c0	sub	x4, x29, #0xc0
00000000006614c4	adrp	x2, 835 ; 0x9a4000
00000000006614c8	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000006614cc	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000006614d0	mov	w8, #0x1
00000000006614d4	str	w8, [x0, #0x20]
00000000006614d8	b	0x661500
00000000006614dc	ldr	x8, [x21]
00000000006614e0	ldr	x8, [x8, #0x158]
00000000006614e4	mov	x0, x21
00000000006614e8	blr	x8
00000000006614ec	cbz	w0, 0x661500
00000000006614f0	ldr	w1, [sp, #0x1e0]
00000000006614f4	ldr	x0, [sp, #0x50]
00000000006614f8	bl	__ZNK5ccSet5IsMemEi
00000000006614fc	cbnz	w0, 0x661458
0000000000661500	ldr	w1, [sp, #0x254]
0000000000661504	mov	x0, x27
0000000000661508	mov	x2, x24
000000000066150c	bl	__Z10ccFindBondRK10ccMoleculeii
0000000000661510	mov	x19, x0
0000000000661514	tbnz	w0, #0x1f, 0x661670
0000000000661518	ldr	x8, [x27]
000000000066151c	ldr	x8, [x8, #0x138]
0000000000661520	mov	x0, x27
0000000000661524	blr	x8
0000000000661528	cmp	w0, w19
000000000066152c	b.le	0x661670
0000000000661530	ldr	x8, [x27]
0000000000661534	ldr	x8, [x8, #0x1a8]
0000000000661538	mov	x0, x27
000000000066153c	mov	x1, x19
0000000000661540	blr	x8
0000000000661544	ldr	w8, [x0, #0x1c]
0000000000661548	cmp	w8, #0x1
000000000066154c	b.ne	0x661670
0000000000661550	add	x8, sp, #0x258
0000000000661554	add	x1, sp, #0x254
0000000000661558	mov	x0, x27
000000000066155c	bl	__Z10ccAlpha_AARK10ccMoleculeRKi
0000000000661560	add	x0, sp, #0x258
0000000000661564	mov	x1, x24
0000000000661568	mov	w2, #0x0
000000000066156c	bl	__ZN5ccSet6SetMemEib
0000000000661570	ldr	w0, [sp, #0x2ac]
0000000000661574	tbz	w0, #0x1f, 0x661584
0000000000661578	add	x0, sp, #0x258
000000000066157c	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000661580	str	w0, [sp, #0x2ac]
0000000000661584	cmp	w0, #0x1
0000000000661588	b.ne	0x661668
000000000066158c	add	x0, sp, #0x258
0000000000661590	mov	w1, #-0x1
0000000000661594	bl	__ZNK5ccSet7NextMemEi
0000000000661598	mov	x1, x0
000000000066159c	mov	x0, x23
00000000006615a0	bl	__ZNK5ccSet5IsMemEi
00000000006615a4	cbz	w0, 0x661668
00000000006615a8	add	x0, sp, #0x258
00000000006615ac	mov	w1, #-0x1
00000000006615b0	bl	__ZNK5ccSet7NextMemEi
00000000006615b4	mov	x1, x0
00000000006615b8	ldr	x8, [x27]
00000000006615bc	ldr	x8, [x8, #0x198]
00000000006615c0	mov	x0, x27
00000000006615c4	blr	x8
00000000006615c8	ldr	w1, [x0, #0x14]
00000000006615cc	str	w1, [sp, #0x170]
00000000006615d0	mov	x0, x26
00000000006615d4	bl	__ZNK5ccSet5IsMemEi
00000000006615d8	cbz	w0, 0x661668
00000000006615dc	ldr	x0, [sp, #0x40]
00000000006615e0	adrp	x1, 728 ; 0x939000
00000000006615e4	add	x1, x1, #0xf33 ; literal pool for: "peroxo"
00000000006615e8	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000006615ec	ldr	x12, [x25, #0x1a0]
00000000006615f0	cbz	x12, 0x661640
00000000006615f4	ldr	w8, [sp, #0x1e0]
00000000006615f8	ldr	x13, [sp, #0x58]
00000000006615fc	mov	x9, x12
0000000000661600	mov	x10, x13
0000000000661604	ldr	w11, [x12, #0x1c]
0000000000661608	add	x12, x12, #0x8
000000000066160c	cmp	w11, w8
0000000000661610	csel	x12, x12, x9, lt
0000000000661614	csel	x13, x13, x9, lt
0000000000661618	ldr	x12, [x12]
000000000066161c	cbnz	x12, 0x6615fc
0000000000661620	ldr	x12, [sp, #0x58]
0000000000661624	cmp	x13, x12
0000000000661628	b.eq	0x661640
000000000066162c	cmp	w11, w8
0000000000661630	csel	x9, x10, x9, lt
0000000000661634	ldr	w9, [x9, #0x1c]
0000000000661638	cmp	w8, w9
000000000066163c	b.ge	0x6616b4
0000000000661640	str	x25, [x25, #0x1b0]
0000000000661644	sub	x0, x29, #0xd8
0000000000661648	add	x1, sp, #0x170
000000000066164c	sub	x3, x29, #0xc0
0000000000661650	add	x4, sp, #0x118
0000000000661654	adrp	x2, 835 ; 0x9a4000
0000000000661658	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000066165c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000661660	mov	w8, #0x1
0000000000661664	str	w8, [x0, #0x20]
0000000000661668	add	x0, sp, #0x258
000000000066166c	bl	__ZN5ccSetD1Ev
0000000000661670	ldr	w1, [sp, #0x254]
0000000000661674	add	x0, sp, #0x2b0
0000000000661678	bl	__ZNK5ccSet7NextMemEi
000000000066167c	mov	x1, x0
0000000000661680	b	0x661428
0000000000661684	add	x8, sp, #0x1e0
0000000000661688	str	x8, [x25, #0xe8]
000000000066168c	sub	x0, x29, #0xd8
0000000000661690	add	x1, sp, #0x1e0
0000000000661694	add	x3, sp, #0x258
0000000000661698	sub	x4, x29, #0xc0
000000000066169c	adrp	x2, 835 ; 0x9a4000
00000000006616a0	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000006616a4	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000006616a8	ldr	w8, [x0, #0x20]
00000000006616ac	add	w8, w8, #0x1
00000000006616b0	b	0x6614d4
00000000006616b4	str	x25, [x25, #0x1b0]
00000000006616b8	sub	x0, x29, #0xd8
00000000006616bc	add	x1, sp, #0x170
00000000006616c0	sub	x3, x29, #0xc0
00000000006616c4	add	x4, sp, #0x118
00000000006616c8	adrp	x2, 835 ; 0x9a4000
00000000006616cc	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000006616d0	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000006616d4	ldr	w8, [x0, #0x20]
00000000006616d8	add	w8, w8, #0x1
00000000006616dc	b	0x661664
00000000006616e0	ldr	x8, [x25, #0x1a8]
00000000006616e4	cmp	x8, #0x1
00000000006616e8	b.ls	0x661a4c
00000000006616ec	ldr	x8, [sp, #0x28]
00000000006616f0	ldr	x8, [x8]
00000000006616f4	cmp	x28, x8
00000000006616f8	b.ne	0x6618e4
00000000006616fc	stp	x23, x20, [sp, #0x18]
0000000000661700	ldr	x8, [sp, #0x38]
0000000000661704	stp	xzr, xzr, [x8]
; ... (truncated 738 instructions)
```

### `SNFGAcid::GetTrivialName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&, bool&, ccSet&, ccSet&, bool, bool&, ccSet*, SNFixedLocants**) const`

- **符号原名**：`__ZNK8SNFGAcid14GetTrivialNameERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEERbR5ccSetSD_bSB_PSC_PP14SNFixedLocants`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：679 行

```asm
000000000064f3c4	stp	x28, x27, [sp, #-0x60]!
000000000064f3c8	stp	x26, x25, [sp, #0x10]
000000000064f3cc	stp	x24, x23, [sp, #0x20]
000000000064f3d0	stp	x22, x21, [sp, #0x30]
000000000064f3d4	stp	x20, x19, [sp, #0x40]
000000000064f3d8	stp	x29, x30, [sp, #0x50]
000000000064f3dc	add	x29, sp, #0x50
000000000064f3e0	sub	sp, sp, #0x210
000000000064f3e4	mov	x19, x7
000000000064f3e8	mov	x27, x6
000000000064f3ec	mov	x20, x5
000000000064f3f0	mov	x28, x4
000000000064f3f4	str	x3, [sp, #0x28]
000000000064f3f8	mov	x25, x2
000000000064f3fc	mov	x23, x1
000000000064f400	mov	x26, x0
000000000064f404	mov	x22, x8
000000000064f408	ldp	x24, x21, [x29, #0x10]
000000000064f40c	ldr	x8, [x1]
000000000064f410	ldr	x8, [x8, #0x78]
000000000064f414	mov	x0, x1
000000000064f418	blr	x8
000000000064f41c	cbz	w0, 0x64f538
000000000064f420	str	x24, [sp, #0x18]
000000000064f424	sub	x0, x29, #0xb8
000000000064f428	mov	w1, #-0x1
000000000064f42c	bl	__ZN5ccSetC1Ei
000000000064f430	ldr	x8, [x26]
000000000064f434	ldr	x9, [x8, #0x188]
000000000064f438	mov	x24, x21
000000000064f43c	stp	x19, x21, [sp, #0x8]
000000000064f440	str	x19, [sp, #0x20]
000000000064f444	sub	x8, x29, #0xd0
000000000064f448	sub	x3, x29, #0xb8
000000000064f44c	sub	x4, x29, #0x5d
000000000064f450	sub	x5, x29, #0x5c
000000000064f454	strb	w27, [sp]
000000000064f458	mov	x0, x26
000000000064f45c	mov	x1, x23
000000000064f460	mov	x2, x25
000000000064f464	mov	x6, x28
000000000064f468	mov	x7, x20
000000000064f46c	blr	x9
000000000064f470	ldurb	w8, [x29, #-0xb9]
000000000064f474	sxtb	w9, w8
000000000064f478	ldur	x10, [x29, #-0xc8]
000000000064f47c	cmp	w9, #0x0
000000000064f480	csel	x8, x10, x8, lt
000000000064f484	cbz	x8, 0x64f564
000000000064f488	mov	x21, x25
000000000064f48c	ldp	x19, x8, [sp, #0x20]
000000000064f490	strb	wzr, [x8]
000000000064f494	mov	x20, x24
000000000064f498	ldr	x24, [sp, #0x18]
000000000064f49c	cbz	x24, 0x64f518
000000000064f4a0	ldr	x8, [x23]
000000000064f4a4	ldr	x9, [x8, #0x88]
000000000064f4a8	add	x8, sp, #0x88
000000000064f4ac	mov	x0, x23
000000000064f4b0	blr	x9
000000000064f4b4	add	x8, sp, #0xe0
000000000064f4b8	sub	x0, x29, #0xb8
000000000064f4bc	add	x1, sp, #0x88
000000000064f4c0	bl	__ZNK5ccSetmiERKS_
000000000064f4c4	ldr	x8, [x23, #0x258]
000000000064f4c8	add	x9, x23, #0x260
000000000064f4cc	cmp	x8, #0x0
000000000064f4d0	csel	x0, x9, x8, eq
000000000064f4d4	add	x8, sp, #0x30
000000000064f4d8	bl	__ZNK15SNParentHydride20GetAllPrincipalAtomsEv
000000000064f4dc	add	x8, sp, #0x138
000000000064f4e0	add	x0, sp, #0xe0
000000000064f4e4	add	x1, sp, #0x30
000000000064f4e8	bl	__ZNK5ccSetmiERKS_
000000000064f4ec	add	x1, sp, #0x138
000000000064f4f0	mov	x0, x24
000000000064f4f4	bl	__ZN5ccSetaSERKS_
000000000064f4f8	add	x0, sp, #0x138
000000000064f4fc	bl	__ZN5ccSetD1Ev
000000000064f500	add	x0, sp, #0x30
000000000064f504	bl	__ZN5ccSetD1Ev
000000000064f508	add	x0, sp, #0xe0
000000000064f50c	bl	__ZN5ccSetD1Ev
000000000064f510	add	x0, sp, #0x88
000000000064f514	bl	__ZN5ccSetD1Ev
000000000064f518	ldurb	w8, [x29, #-0x5d]
000000000064f51c	mov	x25, x22
000000000064f520	cbz	w8, 0x64f578
000000000064f524	ldur	q0, [x29, #-0xd0]
000000000064f528	str	q0, [x25]
000000000064f52c	ldur	x8, [x29, #-0xc0]
000000000064f530	str	x8, [x25, #0x10]
000000000064f534	b	0x64fd50
000000000064f538	adrp	x1, 710 ; 0x915000
000000000064f53c	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000064f540	mov	x0, x22
000000000064f544	add	sp, sp, #0x210
000000000064f548	ldp	x29, x30, [sp, #0x50]
000000000064f54c	ldp	x20, x19, [sp, #0x40]
000000000064f550	ldp	x22, x21, [sp, #0x30]
000000000064f554	ldp	x24, x23, [sp, #0x20]
000000000064f558	ldp	x26, x25, [sp, #0x10]
000000000064f55c	ldp	x28, x27, [sp], #0x60
000000000064f560	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000064f564	ldur	q0, [x29, #-0xd0]
000000000064f568	str	q0, [x22]
000000000064f56c	ldur	x8, [x29, #-0xc0]
000000000064f570	str	x8, [x22, #0x10]
000000000064f574	b	0x64fd50
000000000064f578	ldr	w8, [x26, #0x8]
000000000064f57c	cmp	w8, #0x19
000000000064f580	ldrb	w8, [x19]
000000000064f584	ccmp	w8, #0x0, #0x4, eq
000000000064f588	cset	w24, ne
000000000064f58c	adrp	x1, 710 ; 0x915000
000000000064f590	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000064f594	add	x0, sp, #0x138
000000000064f598	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000064f59c	ldp	x9, x8, [x21]
000000000064f5a0	sub	x8, x8, x9
000000000064f5a4	cmp	x8, #0x68
000000000064f5a8	ldrb	w8, [x19]
000000000064f5ac	ccmp	w8, #0x0, #0x4, eq
000000000064f5b0	ldurb	w8, [x29, #-0x5d]
000000000064f5b4	ccmp	w8, #0x0, #0x0, ne
000000000064f5b8	cset	w8, ne
000000000064f5bc	orr	w8, w8, w24
000000000064f5c0	tbnz	w8, #0x0, 0x64f724
000000000064f5c4	ldr	x8, [x23]
000000000064f5c8	ldr	x8, [x8, #0x10]
000000000064f5cc	mov	x0, x23
000000000064f5d0	blr	x8
000000000064f5d4	tbnz	w0, #0x0, 0x64f724
000000000064f5d8	ldursb	w8, [x29, #-0xb9]
000000000064f5dc	tbnz	w8, #0x1f, 0x64f5f0
000000000064f5e0	cmp	w8, #0x6
000000000064f5e4	b.ne	0x64f624
000000000064f5e8	sub	x8, x29, #0xd0
000000000064f5ec	b	0x64f600
000000000064f5f0	ldur	x8, [x29, #-0xc8]
000000000064f5f4	cmp	x8, #0x6
000000000064f5f8	b.ne	0x64f624
000000000064f5fc	ldur	x8, [x29, #-0xd0]
000000000064f600	ldr	w9, [x8]
000000000064f604	mov	w10, #0x7361
000000000064f608	movk	w10, #0x6170, lsl #16
000000000064f60c	eor	w9, w9, w10
000000000064f610	ldrh	w8, [x8, #0x4]
000000000064f614	mov	w10, #0x7472
000000000064f618	eor	w8, w8, w10
000000000064f61c	orr	w8, w9, w8
000000000064f620	cbz	w8, 0x64f638
000000000064f624	adrp	x1, 717 ; 0x91c000
000000000064f628	add	x1, x1, #0x23a ; literal pool for: "glutam"
000000000064f62c	sub	x0, x29, #0xd0
000000000064f630	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
000000000064f634	cbz	w0, 0x64f724
000000000064f638	adrp	x1, 746 ; 0x939000
000000000064f63c	add	x1, x1, #0xd98 ; literal pool for: "ic "
000000000064f640	add	x0, sp, #0x138
000000000064f644	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000064f648	adrp	x1, 710 ; 0x915000
000000000064f64c	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000064f650	add	x0, sp, #0xe0
000000000064f654	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000064f658	cbz	x20, 0x64f6c8
000000000064f65c	ldr	x0, [x20]
000000000064f660	cbz	x0, 0x64f6c8
000000000064f664	ldr	x8, [x0]
000000000064f668	ldr	x8, [x8, #0x20]
000000000064f66c	blr	x8
000000000064f670	ldr	x10, [x0, #0x8]!
000000000064f674	cbz	x10, 0x64f6c8
000000000064f678	ldr	x8, [x21]
000000000064f67c	ldr	w9, [x8, #0x8]
000000000064f680	mov	x8, x0
000000000064f684	ldr	w11, [x10, #0x20]
000000000064f688	add	x12, x10, #0x8
000000000064f68c	cmp	w11, w9
000000000064f690	csel	x11, x12, x10, lt
000000000064f694	csel	x8, x8, x10, lt
000000000064f698	ldr	x10, [x11]
000000000064f69c	cbnz	x10, 0x64f684
000000000064f6a0	cmp	x8, x0
000000000064f6a4	b.eq	0x64f6c8
000000000064f6a8	ldr	w10, [x8, #0x20]
000000000064f6ac	cmp	w9, w10
000000000064f6b0	b.lt	0x64f6c8
000000000064f6b4	add	x0, x8, #0x28
000000000064f6b8	bl	__ZNK8SNLocant3GetEv
000000000064f6bc	mov	x1, x0
000000000064f6c0	add	x0, sp, #0xe0
000000000064f6c4	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000064f6c8	ldrb	w8, [sp, #0xf7]
000000000064f6cc	sxtb	w9, w8
000000000064f6d0	ldp	x10, x11, [sp, #0xe0]
000000000064f6d4	cmp	w9, #0x0
000000000064f6d8	add	x9, sp, #0xe0
000000000064f6dc	csel	x1, x10, x9, lt
000000000064f6e0	csel	x2, x11, x8, lt
000000000064f6e4	add	x0, sp, #0x138
000000000064f6e8	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000064f6ec	ldrb	w9, [sp, #0xf7]
000000000064f6f0	sxtb	w8, w9
000000000064f6f4	ldr	x10, [sp, #0xe8]
000000000064f6f8	cmp	w8, #0x0
000000000064f6fc	csel	x9, x10, x9, lt
000000000064f700	cbz	x9, 0x64f718
000000000064f704	adrp	x1, 713 ; 0x918000
000000000064f708	add	x1, x1, #0xe77 ; literal pool for: "-"
000000000064f70c	add	x0, sp, #0x138
000000000064f710	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000064f714	ldrb	w8, [sp, #0xf7]
000000000064f718	tbz	w8, #0x7, 0x64f724
000000000064f71c	ldr	x0, [sp, #0xe0]
000000000064f720	bl	0x889280 ; symbol stub for: __ZdlPv
000000000064f724	ldr	x8, [x23]
000000000064f728	ldr	x8, [x8, #0x10]
000000000064f72c	mov	x0, x23
000000000064f730	blr	x8
000000000064f734	tbz	w0, #0x0, 0x64f7a8
000000000064f738	ldr	x8, [x26]
000000000064f73c	ldr	x9, [x8, #0x198]
000000000064f740	add	x20, sp, #0xe0
000000000064f744	add	x8, sp, #0xe0
000000000064f748	sub	x2, x29, #0xd0
000000000064f74c	mov	x0, x26
000000000064f750	mov	x1, x23
000000000064f754	blr	x9
000000000064f758	ldrb	w8, [sp, #0xf7]
000000000064f75c	sxtb	w9, w8
000000000064f760	ldp	x10, x11, [sp, #0xe0]
000000000064f764	cmp	w9, #0x0
000000000064f768	csel	x1, x10, x20, lt
000000000064f76c	csel	x2, x11, x8, lt
000000000064f770	add	x0, sp, #0x138
000000000064f774	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000064f778	ldrsb	w8, [sp, #0xf7]
000000000064f77c	tbz	w8, #0x1f, 0x64f788
000000000064f780	ldr	x0, [sp, #0xe0]
000000000064f784	bl	0x889280 ; symbol stub for: __ZdlPv
000000000064f788	ldrb	w8, [x19]
000000000064f78c	cbz	w8, 0x64faa0
000000000064f790	ldrsb	w8, [sp, #0x14f]
000000000064f794	tbnz	w8, #0x1f, 0x64f7c0
000000000064f798	and	x8, x8, #0xff
000000000064f79c	cmp	w8, #0x2
000000000064f7a0	b.hi	0x64f7cc
000000000064f7a4	b	0x64faa0
000000000064f7a8	cbz	w24, 0x64f840
; ... (truncated 429 instructions)
```

### `SNFGAcid::GetSubstituentName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const`

- **符号原名**：`__ZNK8SNFGAcid18GetSubstituentNameERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：587 行

```asm
000000000064ea98	sub	sp, sp, #0x190
000000000064ea9c	stp	x24, x23, [sp, #0x150]
000000000064eaa0	stp	x22, x21, [sp, #0x160]
000000000064eaa4	stp	x20, x19, [sp, #0x170]
000000000064eaa8	stp	x29, x30, [sp, #0x180]
000000000064eaac	add	x29, sp, #0x180
000000000064eab0	mov	x21, x2
000000000064eab4	mov	x20, x1
000000000064eab8	mov	x22, x0
000000000064eabc	mov	x19, x8
000000000064eac0	mov	w8, #0x1
000000000064eac4	sturb	w8, [x29, #-0x31]
000000000064eac8	ldr	x8, [x0]
000000000064eacc	ldr	x9, [x8, #0x1a0]
000000000064ead0	sub	x8, x29, #0x50
000000000064ead4	blr	x9
000000000064ead8	ldr	x8, [x22]
000000000064eadc	ldr	x9, [x8, #0x1c0]
000000000064eae0	sub	x8, x29, #0x70
000000000064eae4	sub	x3, x29, #0x31
000000000064eae8	mov	x0, x22
000000000064eaec	mov	x1, x20
000000000064eaf0	mov	x2, x21
000000000064eaf4	blr	x9
000000000064eaf8	sub	x23, x29, #0x70
000000000064eafc	ldr	w8, [x22, #0x8]
000000000064eb00	cmp	w8, #0x21
000000000064eb04	b.ne	0x64eb34
000000000064eb08	ldr	x8, [x20, #0x258]
000000000064eb0c	add	x9, x20, #0x260
000000000064eb10	cmp	x8, #0x0
000000000064eb14	csel	x1, x9, x8, eq
000000000064eb18	ldr	x22, [x1, #0x528]
000000000064eb1c	mov	x0, x22
000000000064eb20	bl	__ZNK17SNFunctionalGroup16FindSubstituentsERK15SNParentHydride
000000000064eb24	ldr	x8, [x22, #0x250]
000000000064eb28	ldr	x9, [x22, #0x258]
000000000064eb2c	cmp	x8, x9
000000000064eb30	b.eq	0x64eb60
000000000064eb34	ldr	x8, [x20]
000000000064eb38	ldr	x8, [x8, #0x10]
000000000064eb3c	mov	x0, x20
000000000064eb40	blr	x8
000000000064eb44	cbz	w0, 0x64ebf8
000000000064eb48	ldursb	w8, [x29, #-0x59]
000000000064eb4c	tbnz	w8, #0x1f, 0x64ebd4
000000000064eb50	cmp	w8, #0x4
000000000064eb54	b.ne	0x64ebf8
000000000064eb58	sub	x8, x29, #0x70
000000000064eb5c	b	0x64ebe4
000000000064eb60	ldurb	w8, [x29, #-0x39]
000000000064eb64	sxtb	w9, w8
000000000064eb68	ldur	x10, [x29, #-0x48]
000000000064eb6c	cmp	w9, #0x0
000000000064eb70	csel	x8, x10, x8, lt
000000000064eb74	cbz	x8, 0x64eb34
000000000064eb78	ldurb	w8, [x29, #-0x59]
000000000064eb7c	sxtb	w9, w8
000000000064eb80	ldur	x10, [x29, #-0x68]
000000000064eb84	cmp	w9, #0x0
000000000064eb88	csel	x8, x10, x8, lt
000000000064eb8c	cbz	x8, 0x64eb34
000000000064eb90	add	x8, sp, #0xb8
000000000064eb94	sub	x0, x29, #0x50
000000000064eb98	sub	x1, x29, #0x70
000000000064eb9c	bl	__ZNSt3__1plB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EERKS9_SB_
000000000064eba0	ldursb	w8, [x29, #-0x59]
000000000064eba4	tbz	w8, #0x1f, 0x64ebb0
000000000064eba8	ldur	x0, [x29, #-0x70]
000000000064ebac	bl	0x889280 ; symbol stub for: __ZdlPv
000000000064ebb0	ldur	q0, [sp, #0xb8]
000000000064ebb4	str	q0, [x23]
000000000064ebb8	ldr	x8, [sp, #0xc8]
000000000064ebbc	stur	x8, [x29, #-0x60]
000000000064ebc0	adrp	x1, 711 ; 0x915000
000000000064ebc4	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000064ebc8	sub	x0, x29, #0x50
000000000064ebcc	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000064ebd0	b	0x64eb34
000000000064ebd4	ldur	x8, [x29, #-0x68]
000000000064ebd8	cmp	x8, #0x4
000000000064ebdc	b.ne	0x64ebf8
000000000064ebe0	ldur	x8, [x29, #-0x70]
000000000064ebe4	ldr	w8, [x8]
000000000064ebe8	mov	w9, #0x6f66
000000000064ebec	movk	w9, #0x6d72, lsl #16
000000000064ebf0	cmp	w8, w9
000000000064ebf4	b.eq	0x64ed6c
000000000064ebf8	ldursb	w9, [x29, #-0x59]
000000000064ebfc	and	x8, x9, #0xff
000000000064ec00	tbnz	w9, #0x1f, 0x64ec1c
000000000064ec04	cmp	w8, #0x7
000000000064ec08	b.eq	0x64ece8
000000000064ec0c	cmp	w8, #0xb
000000000064ec10	b.ne	0x64ec98
000000000064ec14	sub	x9, x29, #0x70
000000000064ec18	b	0x64ec60
000000000064ec1c	ldur	x9, [x29, #-0x68]
000000000064ec20	cmp	x9, #0x7
000000000064ec24	b.ne	0x64ec54
000000000064ec28	ldur	x10, [x29, #-0x70]
000000000064ec2c	ldr	w11, [x10]
000000000064ec30	mov	w12, #0x6163
000000000064ec34	movk	w12, #0x6272, lsl #16
000000000064ec38	eor	w11, w11, w12
000000000064ec3c	ldur	w10, [x10, #0x3]
000000000064ec40	mov	w12, #0x6f62
000000000064ec44	movk	w12, #0x7978, lsl #16
000000000064ec48	eor	w10, w10, w12
000000000064ec4c	orr	w10, w11, w10
000000000064ec50	cbz	w10, 0x64ed10
000000000064ec54	cmp	x9, #0xb
000000000064ec58	b.ne	0x64ec98
000000000064ec5c	ldur	x9, [x29, #-0x70]
000000000064ec60	ldr	x10, [x9]
000000000064ec64	mov	x11, #0x6163
000000000064ec68	movk	x11, #0x6272, lsl #16
000000000064ec6c	movk	x11, #0x786f, lsl #32
000000000064ec70	movk	x11, #0x6c79, lsl #48
000000000064ec74	eor	x10, x10, x11
000000000064ec78	ldur	x9, [x9, #0x3]
000000000064ec7c	mov	x11, #0x6f62
000000000064ec80	movk	x11, #0x7978, lsl #16
000000000064ec84	movk	x11, #0x616c, lsl #32
000000000064ec88	movk	x11, #0x6f74, lsl #48
000000000064ec8c	eor	x9, x9, x11
000000000064ec90	orr	x9, x10, x9
000000000064ec94	cbz	x9, 0x64ed10
000000000064ec98	ldurb	w9, [x29, #-0x39]
000000000064ec9c	sxtb	w11, w9
000000000064eca0	ldur	x10, [x29, #-0x48]
000000000064eca4	cmp	w11, #0x0
000000000064eca8	csel	x12, x10, x9, lt
000000000064ecac	cbz	x12, 0x64eeec
000000000064ecb0	sxtb	w12, w8
000000000064ecb4	ldp	x14, x13, [x29, #-0x70]
000000000064ecb8	cmp	w12, #0x0
000000000064ecbc	csel	x8, x13, x8, lt
000000000064ecc0	sub	x12, x29, #0x70
000000000064ecc4	csel	x12, x14, x12, lt
000000000064ecc8	add	x8, x8, x12
000000000064eccc	ldurb	w8, [x8, #-0x1]
000000000064ecd0	cmp	w8, #0x6f
000000000064ecd4	b.eq	0x64eeb4
000000000064ecd8	tbnz	w11, #0x1f, 0x64ee5c
000000000064ecdc	cbz	w11, 0x64ee98
000000000064ece0	sub	x8, x29, #0x50
000000000064ece4	b	0x64ee64
000000000064ece8	ldur	w9, [x29, #-0x70]
000000000064ecec	mov	w10, #0x6163
000000000064ecf0	movk	w10, #0x6272, lsl #16
000000000064ecf4	eor	w9, w9, w10
000000000064ecf8	ldur	w10, [x23, #0x3]
000000000064ecfc	mov	w11, #0x6f62
000000000064ed00	movk	w11, #0x7978, lsl #16
000000000064ed04	eor	w10, w10, w11
000000000064ed08	orr	w9, w9, w10
000000000064ed0c	cbnz	w9, 0x64ec98
000000000064ed10	ldursb	w8, [x29, #-0x39]
000000000064ed14	tbnz	w8, #0x1f, 0x64ed2c
000000000064ed18	sub	x0, x29, #0x50
000000000064ed1c	cmp	w8, #0x6
000000000064ed20	b.eq	0x64ed3c
000000000064ed24	sub	x1, x29, #0x70
000000000064ed28	b	0x64ef70
000000000064ed2c	ldur	x8, [x29, #-0x48]
000000000064ed30	cmp	x8, #0x6
000000000064ed34	b.ne	0x64ed60
000000000064ed38	ldur	x0, [x29, #-0x50]
000000000064ed3c	ldr	w8, [x0]
000000000064ed40	mov	w9, #0x6570
000000000064ed44	movk	w9, #0x6f72, lsl #16
000000000064ed48	eor	w8, w8, w9
000000000064ed4c	ldrh	w9, [x0, #0x4]
000000000064ed50	mov	w10, #0x6f78
000000000064ed54	eor	w9, w9, w10
000000000064ed58	orr	w8, w8, w9
000000000064ed5c	cbz	w8, 0x64f038
000000000064ed60	sub	x1, x29, #0x70
000000000064ed64	sub	x0, x29, #0x50
000000000064ed68	b	0x64ef70
000000000064ed6c	ldr	x8, [x20]
000000000064ed70	ldr	x8, [x8, #0x208]
000000000064ed74	mov	x0, x20
000000000064ed78	blr	x8
000000000064ed7c	mov	x22, x0
000000000064ed80	ldr	w0, [x0, #0x54]
000000000064ed84	tbz	w0, #0x1f, 0x64ed94
000000000064ed88	mov	x0, x22
000000000064ed8c	bl	__ZNK5ccSet14CountTotalBitsEv
000000000064ed90	str	w0, [x22, #0x54]
000000000064ed94	ldr	x8, [x20]
000000000064ed98	cmp	w0, #0x1
000000000064ed9c	b.ne	0x64f068
000000000064eda0	ldr	x8, [x8, #0x220]
000000000064eda4	mov	x0, x20
000000000064eda8	blr	x8
000000000064edac	mov	w1, #-0x1
000000000064edb0	bl	__ZNK5ccSet7NextMemEi
000000000064edb4	mov	x1, x0
000000000064edb8	ldr	x8, [x20]
000000000064edbc	ldr	x8, [x8, #0x188]
000000000064edc0	mov	x0, x20
000000000064edc4	blr	x8
000000000064edc8	cmp	w0, #0x2
000000000064edcc	b.eq	0x64f1c0
000000000064edd0	cmp	w0, #0x1
000000000064edd4	b.ne	0x64f1ec
000000000064edd8	ldr	x8, [x20]
000000000064eddc	ldr	x8, [x8, #0x20]
000000000064ede0	mov	x0, x20
000000000064ede4	blr	x8
000000000064ede8	add	x8, sp, #0xb8
000000000064edec	mov	w1, #0x1
000000000064edf0	bl	__Z22GetNonStandardIsotopesRK10ccMoleculei
000000000064edf4	ldr	x8, [x20]
000000000064edf8	ldr	x8, [x8, #0x20]
000000000064edfc	mov	x0, x20
000000000064ee00	blr	x8
000000000064ee04	ldr	x8, [x21]
000000000064ee08	add	x1, x8, #0x8
000000000064ee0c	add	x8, sp, #0x8
000000000064ee10	bl	__Z10ccAlpha_AARK10ccMoleculeRKi
000000000064ee14	add	x8, sp, #0x60
000000000064ee18	add	x0, sp, #0x8
000000000064ee1c	add	x1, sp, #0xb8
000000000064ee20	bl	__ZNK5ccSetanERKS_
000000000064ee24	add	x0, sp, #0x8
000000000064ee28	bl	__ZN5ccSetD1Ev
000000000064ee2c	ldr	w8, [sp, #0xb0]
000000000064ee30	cmn	w8, #0x1
000000000064ee34	b.eq	0x64f29c
000000000064ee38	add	x8, sp, #0x8
000000000064ee3c	sub	x0, x29, #0x50
000000000064ee40	sub	x1, x29, #0x70
000000000064ee44	bl	__ZNSt3__1plB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EERKS9_SB_
000000000064ee48	adrp	x1, 718 ; 0x91c000
000000000064ee4c	add	x1, x1, #0x24a ; literal pool for: "yl"
000000000064ee50	add	x0, sp, #0x8
000000000064ee54	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000064ee58	b	0x64f2bc
000000000064ee5c	cbz	x10, 0x64ee98
000000000064ee60	ldur	x8, [x29, #-0x50]
000000000064ee64	ldrb	w8, [x8]
000000000064ee68	sub	w8, w8, #0x41
000000000064ee6c	ubfx	w12, w8, #1, #7
000000000064ee70	bfi	w12, w8, #7, #25
000000000064ee74	and	w8, w12, #0xff
000000000064ee78	cmp	w8, #0x1c
000000000064ee7c	b.hi	0x64ee98
; ... (truncated 337 instructions)
```

### `SNFGAcid::GetSubstituentBaseName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const`

- **符号原名**：`__ZNK8SNFGAcid22GetSubstituentBaseNameERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：493 行

```asm
0000000000659b68	sub	sp, sp, #0xe0
0000000000659b6c	stp	x24, x23, [sp, #0xa0]
0000000000659b70	stp	x22, x21, [sp, #0xb0]
0000000000659b74	stp	x20, x19, [sp, #0xc0]
0000000000659b78	stp	x29, x30, [sp, #0xd0]
0000000000659b7c	add	x29, sp, #0xd0
0000000000659b80	mov	x21, x2
0000000000659b84	mov	x22, x1
0000000000659b88	mov	x20, x0
0000000000659b8c	mov	x19, x8
0000000000659b90	ldr	x8, [x0]
0000000000659b94	ldr	x9, [x8, #0x130]
0000000000659b98	sub	x8, x29, #0x48
0000000000659b9c	blr	x9
0000000000659ba0	ldr	x8, [x20]
0000000000659ba4	ldr	x9, [x8, #0x1c8]
0000000000659ba8	sub	x8, x29, #0x60
0000000000659bac	mov	x0, x20
0000000000659bb0	mov	x1, x22
0000000000659bb4	mov	x2, x21
0000000000659bb8	blr	x9
0000000000659bbc	stp	xzr, xzr, [sp, #0x50]
0000000000659bc0	str	xzr, [sp, #0x60]
0000000000659bc4	stp	xzr, xzr, [sp, #0x38]
0000000000659bc8	str	xzr, [sp, #0x48]
0000000000659bcc	ldr	x8, [x22]
0000000000659bd0	ldr	x8, [x8, #0x20]
0000000000659bd4	mov	x0, x22
0000000000659bd8	blr	x8
0000000000659bdc	mov	x1, x0
0000000000659be0	ldr	x8, [x20]
0000000000659be4	ldr	x8, [x8, #0x80]
0000000000659be8	mov	x0, x20
0000000000659bec	mov	x2, x21
0000000000659bf0	blr	x8
0000000000659bf4	cbz	w0, 0x659dec
0000000000659bf8	ldr	x8, [x20]
0000000000659bfc	ldr	x8, [x8, #0x128]
0000000000659c00	mov	x0, x20
0000000000659c04	blr	x8
0000000000659c08	ldr	x8, [x20]
0000000000659c0c	ldr	x9, [x8, #0x1a0]
0000000000659c10	add	x8, sp, #0x20
0000000000659c14	mov	x0, x20
0000000000659c18	mov	x1, x22
0000000000659c1c	mov	x2, x21
0000000000659c20	blr	x9
0000000000659c24	ldrsb	w8, [sp, #0x67]
0000000000659c28	tbz	w8, #0x1f, 0x659c34
0000000000659c2c	ldr	x0, [sp, #0x50]
0000000000659c30	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000659c34	ldr	x8, [sp, #0x30]
0000000000659c38	str	x8, [sp, #0x60]
0000000000659c3c	ldr	q0, [sp, #0x20]
0000000000659c40	str	q0, [sp, #0x50]
0000000000659c44	ldrsb	w24, [sp, #0x67]
0000000000659c48	tbnz	w24, #0x1f, 0x659c6c
0000000000659c4c	cbz	w24, 0x659cd4
0000000000659c50	and	x8, x24, #0xff
0000000000659c54	sub	x3, x8, #0x1
0000000000659c58	add	x8, sp, #0x50
0000000000659c5c	ldrb	w8, [x8, x3]
0000000000659c60	cmp	w8, #0x29
0000000000659c64	b.eq	0x659c88
0000000000659c68	b	0x659cd4
0000000000659c6c	ldr	x8, [sp, #0x58]
0000000000659c70	cbz	x8, 0x659cfc
0000000000659c74	sub	x3, x8, #0x1
0000000000659c78	ldr	x8, [sp, #0x50]
0000000000659c7c	ldrb	w8, [x8, x3]
0000000000659c80	cmp	w8, #0x29
0000000000659c84	b.ne	0x659cfc
0000000000659c88	add	x0, sp, #0x20
0000000000659c8c	add	x1, sp, #0x50
0000000000659c90	add	x4, sp, #0x8
0000000000659c94	mov	x2, #0x0
0000000000659c98	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
0000000000659c9c	ldrsb	w8, [sp, #0x67]
0000000000659ca0	tbz	w8, #0x1f, 0x659cac
0000000000659ca4	ldr	x0, [sp, #0x50]
0000000000659ca8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000659cac	ldr	q0, [sp, #0x20]
0000000000659cb0	str	q0, [sp, #0x50]
0000000000659cb4	ldr	x8, [sp, #0x30]
0000000000659cb8	str	x8, [sp, #0x60]
0000000000659cbc	adrp	x1, 701 ; 0x916000
0000000000659cc0	add	x1, x1, #0x395 ; literal pool for: ")"
0000000000659cc4	add	x0, sp, #0x38
0000000000659cc8	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000659ccc	ldrsb	w24, [sp, #0x67]
0000000000659cd0	tbnz	w24, #0x1f, 0x659cfc
0000000000659cd4	adrp	x1, 736 ; 0x939000
0000000000659cd8	add	x1, x1, #0xee6 ; literal pool for: "ido"
0000000000659cdc	add	x0, sp, #0x50
0000000000659ce0	bl	0x889bf8 ; symbol stub for: _strstr
0000000000659ce4	cbz	x0, 0x659dec
0000000000659ce8	mov	w8, #0x0
0000000000659cec	mov	x9, x24
0000000000659cf0	and	x10, x9, #0xff
0000000000659cf4	add	x23, sp, #0x50
0000000000659cf8	b	0x659d1c
0000000000659cfc	ldr	x23, [sp, #0x50]
0000000000659d00	adrp	x1, 736 ; 0x939000
0000000000659d04	add	x1, x1, #0xee6 ; literal pool for: "ido"
0000000000659d08	mov	x0, x23
0000000000659d0c	bl	0x889bf8 ; symbol stub for: _strstr
0000000000659d10	cbz	x0, 0x659dec
0000000000659d14	mov	w8, #0x1
0000000000659d18	ldr	x10, [sp, #0x58]
0000000000659d1c	add	x9, x23, x10
0000000000659d20	cbz	x10, 0x659d88
0000000000659d24	adrp	x11, 736 ; 0x939000
0000000000659d28	add	x11, x11, #0xee6 ; literal pool for: "ido"
0000000000659d2c	mov	x12, x23
0000000000659d30	mov	x10, x9
0000000000659d34	ldrb	w13, [x12]
0000000000659d38	cmp	w13, #0x69
0000000000659d3c	b.eq	0x659d50
0000000000659d40	add	x12, x12, #0x1
0000000000659d44	cmp	x12, x9
0000000000659d48	b.ne	0x659d34
0000000000659d4c	b	0x659d8c
0000000000659d50	mov	w13, #0x1
0000000000659d54	cmp	x13, #0x3
0000000000659d58	b.eq	0x659d80
0000000000659d5c	add	x14, x12, x13
0000000000659d60	cmp	x14, x9
0000000000659d64	b.eq	0x659d8c
0000000000659d68	ldrb	w14, [x14]
0000000000659d6c	ldrb	w15, [x11, x13]
0000000000659d70	add	x13, x13, #0x1
0000000000659d74	cmp	w14, w15
0000000000659d78	b.eq	0x659d54
0000000000659d7c	b	0x659d40
0000000000659d80	mov	x10, x12
0000000000659d84	b	0x659d40
0000000000659d88	mov	x10, x9
0000000000659d8c	sub	x11, x10, x23
0000000000659d90	cmp	x10, x9
0000000000659d94	csinv	x9, x11, xzr, ne
0000000000659d98	cbz	w8, 0x659da4
0000000000659d9c	ldr	x8, [sp, #0x58]
0000000000659da0	b	0x659da8
0000000000659da4	and	x8, x24, #0xff
0000000000659da8	sub	x10, x8, #0x3
0000000000659dac	cmp	x9, x10
0000000000659db0	b.ne	0x659dec
0000000000659db4	sub	x3, x8, #0x1
0000000000659db8	add	x0, sp, #0x20
0000000000659dbc	add	x1, sp, #0x50
0000000000659dc0	add	x4, sp, #0x8
0000000000659dc4	mov	x2, #0x0
0000000000659dc8	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
0000000000659dcc	ldrsb	w8, [sp, #0x67]
0000000000659dd0	tbz	w8, #0x1f, 0x659ddc
0000000000659dd4	ldr	x0, [sp, #0x50]
0000000000659dd8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000659ddc	ldr	q0, [sp, #0x20]
0000000000659de0	str	q0, [sp, #0x50]
0000000000659de4	ldr	x8, [sp, #0x30]
0000000000659de8	str	x8, [sp, #0x60]
0000000000659dec	ldrb	w8, [sp, #0x67]
0000000000659df0	sxtb	w9, w8
0000000000659df4	ldr	x10, [sp, #0x58]
0000000000659df8	cmp	w9, #0x0
0000000000659dfc	csel	x8, x10, x8, lt
0000000000659e00	cbz	x8, 0x659e1c
0000000000659e04	ldurb	w8, [x29, #-0x31]
0000000000659e08	sxtb	w9, w8
0000000000659e0c	ldur	x10, [x29, #-0x40]
0000000000659e10	cmp	w9, #0x0
0000000000659e14	csel	x8, x10, x8, lt
0000000000659e18	cbz	x8, 0x659e6c
0000000000659e1c	ldr	x8, [x20]
0000000000659e20	ldr	x9, [x8, #0x148]
0000000000659e24	add	x23, sp, #0x20
0000000000659e28	add	x8, sp, #0x20
0000000000659e2c	mov	x0, x20
0000000000659e30	mov	x1, x22
0000000000659e34	mov	x2, x21
0000000000659e38	blr	x9
0000000000659e3c	ldrb	w8, [sp, #0x37]
0000000000659e40	sxtb	w9, w8
0000000000659e44	ldp	x10, x11, [sp, #0x20]
0000000000659e48	cmp	w9, #0x0
0000000000659e4c	csel	x1, x10, x23, lt
0000000000659e50	csel	x2, x11, x8, lt
0000000000659e54	sub	x0, x29, #0x48
0000000000659e58	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000659e5c	ldrsb	w8, [sp, #0x37]
0000000000659e60	tbz	w8, #0x1f, 0x659e6c
0000000000659e64	ldr	x0, [sp, #0x20]
0000000000659e68	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000659e6c	ldr	x8, [x20]
0000000000659e70	ldr	x8, [x8, #0x160]
0000000000659e74	mov	x0, x20
0000000000659e78	blr	x8
0000000000659e7c	cbz	w0, 0x659f24
0000000000659e80	ldrsb	w10, [sp, #0x67]
0000000000659e84	and	x9, x10, #0xff
0000000000659e88	and	w8, w10, #0xff
0000000000659e8c	tbnz	w10, #0x1f, 0x659ea0
0000000000659e90	cbz	w8, 0x659f30
0000000000659e94	add	x11, sp, #0x50
0000000000659e98	mov	x10, x9
0000000000659e9c	b	0x659eac
0000000000659ea0	ldr	x10, [sp, #0x58]
0000000000659ea4	cbz	x10, 0x659f3c
0000000000659ea8	ldr	x11, [sp, #0x50]
0000000000659eac	add	x10, x10, x11
0000000000659eb0	ldurb	w10, [x10, #-0x1]
0000000000659eb4	sub	w10, w10, #0x41
0000000000659eb8	cmp	w10, #0x34
0000000000659ebc	b.hi	0x659f24
0000000000659ec0	mov	w11, #0x1
0000000000659ec4	lsl	x10, x11, x10
0000000000659ec8	mov	x11, #0x10001000100010
0000000000659ecc	movk	x11, #0x4111
0000000000659ed0	movk	x11, #0x4111, lsl #32
0000000000659ed4	tst	x10, x11
0000000000659ed8	b.eq	0x659f24
0000000000659edc	sxtb	w8, w8
0000000000659ee0	ldr	x10, [sp, #0x58]
0000000000659ee4	cmp	w8, #0x0
0000000000659ee8	csel	x8, x10, x9, lt
0000000000659eec	sub	x3, x8, #0x1
0000000000659ef0	add	x0, sp, #0x20
0000000000659ef4	add	x1, sp, #0x50
0000000000659ef8	add	x4, sp, #0x8
0000000000659efc	mov	x2, #0x0
0000000000659f00	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
0000000000659f04	ldrsb	w8, [sp, #0x67]
0000000000659f08	tbz	w8, #0x1f, 0x659f14
0000000000659f0c	ldr	x0, [sp, #0x50]
0000000000659f10	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000659f14	ldr	q0, [sp, #0x20]
0000000000659f18	str	q0, [sp, #0x50]
0000000000659f1c	ldr	x8, [sp, #0x30]
0000000000659f20	str	x8, [sp, #0x60]
0000000000659f24	ldrsb	w9, [sp, #0x67]
0000000000659f28	and	w8, w9, #0xff
0000000000659f2c	tbnz	w9, #0x1f, 0x659f3c
0000000000659f30	mov	w9, w8
0000000000659f34	cbnz	x9, 0x659f90
0000000000659f38	b	0x659f44
0000000000659f3c	ldr	x9, [sp, #0x58]
0000000000659f40	cbnz	x9, 0x659f90
0000000000659f44	ldursb	w9, [x29, #-0x31]
0000000000659f48	tbnz	w9, #0x1f, 0x659f5c
0000000000659f4c	cmp	w9, #0x5
; ... (truncated 243 instructions)
```

### `SNFGAcid::GetTrivialNameSuffix(SNNamedObject const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK8SNFGAcid20GetTrivialNameSuffixERK13SNNamedObjectRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：492 行

```asm
0000000000662290	sub	sp, sp, #0xd0
0000000000662294	stp	x26, x25, [sp, #0x80]
0000000000662298	stp	x24, x23, [sp, #0x90]
000000000066229c	stp	x22, x21, [sp, #0xa0]
00000000006622a0	stp	x20, x19, [sp, #0xb0]
00000000006622a4	stp	x29, x30, [sp, #0xc0]
00000000006622a8	add	x29, sp, #0xc0
00000000006622ac	mov	x20, x2
00000000006622b0	mov	x21, x1
00000000006622b4	mov	x22, x0
00000000006622b8	mov	x19, x8
00000000006622bc	stp	xzr, xzr, [sp, #0x60]
00000000006622c0	str	xzr, [sp, #0x70]
00000000006622c4	ldr	x8, [x1, #0x258]
00000000006622c8	add	x9, x1, #0x260
00000000006622cc	cmp	x8, #0x0
00000000006622d0	csel	x8, x9, x8, eq
00000000006622d4	ldr	x23, [x8, #0x528]
00000000006622d8	ldr	x8, [x1]
00000000006622dc	ldr	x8, [x8, #0x20]
00000000006622e0	mov	x0, x1
00000000006622e4	blr	x8
00000000006622e8	mov	x1, x0
00000000006622ec	add	x23, x23, #0x238
00000000006622f0	ldr	x8, [x22]
00000000006622f4	ldr	x8, [x8, #0x80]
00000000006622f8	mov	x0, x22
00000000006622fc	mov	x2, x23
0000000000662300	blr	x8
0000000000662304	cbz	w0, 0x662344
0000000000662308	ldr	x8, [x22]
000000000066230c	ldr	x9, [x8, #0x1a0]
0000000000662310	add	x8, sp, #0x48
0000000000662314	mov	x0, x22
0000000000662318	mov	x1, x21
000000000066231c	mov	x2, x23
0000000000662320	blr	x9
0000000000662324	ldrsb	w8, [sp, #0x77]
0000000000662328	tbz	w8, #0x1f, 0x662334
000000000066232c	ldr	x0, [sp, #0x60]
0000000000662330	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000662334	ldur	q0, [sp, #0x48]
0000000000662338	str	q0, [sp, #0x60]
000000000066233c	ldr	x8, [sp, #0x58]
0000000000662340	str	x8, [sp, #0x70]
0000000000662344	ldr	x8, [x22]
0000000000662348	ldr	x9, [x8, #0x1b0]
000000000066234c	add	x8, sp, #0x48
0000000000662350	mov	x0, x22
0000000000662354	mov	x1, x21
0000000000662358	mov	x2, x23
000000000066235c	blr	x9
0000000000662360	ldrb	w9, [sp, #0x77]
0000000000662364	sxtb	w8, w9
0000000000662368	ldr	x10, [sp, #0x68]
000000000066236c	cmp	w8, #0x0
0000000000662370	csel	x9, x10, x9, lt
0000000000662374	cbz	x9, 0x662404
0000000000662378	ldrb	w10, [sp, #0x5f]
000000000066237c	sxtb	w11, w10
0000000000662380	ldr	x12, [sp, #0x50]
0000000000662384	cmp	w11, #0x0
0000000000662388	csel	x10, x12, x10, lt
000000000066238c	cbz	x10, 0x662404
0000000000662390	ldr	x10, [sp, #0x60]
0000000000662394	cmp	w8, #0x0
0000000000662398	add	x8, sp, #0x60
000000000066239c	csel	x8, x10, x8, lt
00000000006623a0	add	x8, x9, x8
00000000006623a4	ldursb	w24, [x8, #-0x1]
00000000006623a8	tbnz	w24, #0x1f, 0x6623c4
00000000006623ac	adrp	x8, 834 ; 0x9a4000
00000000006623b0	ldr	x8, [x8, #0xf8] ; literal pool symbol address: __DefaultRuneLocale
00000000006623b4	add	x8, x8, w24, uxtw #2
00000000006623b8	ldr	w8, [x8, #0x3c]
00000000006623bc	and	w0, w8, #0x100
00000000006623c0	b	0x6623d0
00000000006623c4	mov	x0, x24
00000000006623c8	mov	w1, #0x100
00000000006623cc	bl	0x889364 ; symbol stub for: ___maskrune
00000000006623d0	cbz	w0, 0x662404
00000000006623d4	sub	w8, w24, #0x41
00000000006623d8	ubfx	w9, w8, #1, #7
00000000006623dc	bfi	w9, w8, #7, #25
00000000006623e0	and	w8, w9, #0xff
00000000006623e4	cmp	w8, #0x1c
00000000006623e8	mov	w9, #0x1
00000000006623ec	lsl	w8, w9, w8
00000000006623f0	mov	w9, #0x1495
00000000006623f4	movk	w9, #0x1495, lsl #16
00000000006623f8	and	w8, w8, w9
00000000006623fc	ccmp	w8, #0x0, #0x4, ls
0000000000662400	b.eq	0x662738
0000000000662404	stp	xzr, xzr, [sp, #0x30]
0000000000662408	str	xzr, [sp, #0x40]
000000000066240c	ldrsb	w8, [sp, #0x77]
0000000000662410	tbnz	w8, #0x1f, 0x662428
0000000000662414	and	x8, x8, #0xff
0000000000662418	cbz	w8, 0x662488
000000000066241c	sub	x3, x8, #0x1
0000000000662420	add	x8, sp, #0x60
0000000000662424	b	0x662438
0000000000662428	ldr	x8, [sp, #0x68]
000000000066242c	cbz	x8, 0x662488
0000000000662430	sub	x3, x8, #0x1
0000000000662434	ldr	x8, [sp, #0x60]
0000000000662438	ldrb	w8, [x8, x3]
000000000066243c	cmp	w8, #0x29
0000000000662440	b.ne	0x662488
0000000000662444	add	x0, sp, #0x18
0000000000662448	add	x1, sp, #0x60
000000000066244c	mov	x4, sp
0000000000662450	mov	x2, #0x0
0000000000662454	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
0000000000662458	ldrsb	w8, [sp, #0x77]
000000000066245c	tbz	w8, #0x1f, 0x662468
0000000000662460	ldr	x0, [sp, #0x60]
0000000000662464	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000662468	ldur	q0, [sp, #0x18]
000000000066246c	str	q0, [sp, #0x60]
0000000000662470	ldr	x8, [sp, #0x28]
0000000000662474	str	x8, [sp, #0x70]
0000000000662478	adrp	x1, 692 ; 0x916000
000000000066247c	add	x1, x1, #0x395 ; literal pool for: ")"
0000000000662480	add	x0, sp, #0x30
0000000000662484	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000662488	add	x24, sp, #0x18
000000000066248c	add	x8, sp, #0x18
0000000000662490	add	x0, sp, #0x48
0000000000662494	add	x1, sp, #0x30
0000000000662498	bl	__ZNSt3__1plB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EERKS9_SB_
000000000066249c	ldrb	w8, [sp, #0x2f]
00000000006624a0	sxtb	w9, w8
00000000006624a4	ldp	x10, x11, [sp, #0x18]
00000000006624a8	cmp	w9, #0x0
00000000006624ac	csel	x1, x10, x24, lt
00000000006624b0	csel	x2, x11, x8, lt
00000000006624b4	add	x0, sp, #0x60
00000000006624b8	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000006624bc	ldrsb	w8, [sp, #0x2f]
00000000006624c0	tbz	w8, #0x1f, 0x6624cc
00000000006624c4	ldr	x0, [sp, #0x18]
00000000006624c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006624cc	ldr	x8, [x22]
00000000006624d0	ldr	x9, [x8, #0x1b8]
00000000006624d4	add	x8, sp, #0x18
00000000006624d8	mov	x0, x22
00000000006624dc	mov	x1, x21
00000000006624e0	mov	x2, x23
00000000006624e4	blr	x9
00000000006624e8	ldrsb	w8, [x20, #0x17]
00000000006624ec	tbnz	w8, #0x1f, 0x662528
00000000006624f0	and	w8, w8, #0xff
00000000006624f4	cmp	w8, #0x4
00000000006624f8	b.eq	0x6625a4
00000000006624fc	cmp	w8, #0x8
0000000000662500	b.ne	0x662670
0000000000662504	ldr	x9, [x20]
0000000000662508	mov	x10, #0x2d31
000000000066250c	movk	x10, #0x616e, lsl #16
0000000000662510	movk	x10, #0x6870, lsl #32
0000000000662514	movk	x10, #0x6874, lsl #48
0000000000662518	mov	x8, x20
000000000066251c	cmp	x9, x10
0000000000662520	b.ne	0x662580
0000000000662524	b	0x6625b8
0000000000662528	ldr	x8, [x20, #0x8]
000000000066252c	cmp	x8, #0x4
0000000000662530	b.ne	0x66254c
0000000000662534	ldr	x9, [x20]
0000000000662538	ldr	w9, [x9]
000000000066253c	mov	w10, #0x6562
0000000000662540	movk	w10, #0x7a6e, lsl #16
0000000000662544	cmp	w9, w10
0000000000662548	b.eq	0x6625b8
000000000066254c	cmp	x8, #0x8
0000000000662550	b.ne	0x662670
0000000000662554	ldr	x8, [x20]
0000000000662558	ldr	x9, [x8]
000000000066255c	mov	x10, #0x2d31
0000000000662560	movk	x10, #0x616e, lsl #16
0000000000662564	movk	x10, #0x6870, lsl #32
0000000000662568	movk	x10, #0x6874, lsl #48
000000000066256c	cmp	x9, x10
0000000000662570	b.eq	0x6625b8
0000000000662574	ldr	x9, [x20, #0x8]
0000000000662578	cmp	x9, #0x8
000000000066257c	b.ne	0x662670
0000000000662580	ldr	x8, [x8]
0000000000662584	mov	x9, #0x2d31
0000000000662588	movk	x9, #0x616e, lsl #16
000000000066258c	movk	x9, #0x6870, lsl #32
0000000000662590	movk	x9, #0x6874, lsl #48
0000000000662594	add	x9, x9, #0x1
0000000000662598	cmp	x8, x9
000000000066259c	b.ne	0x662670
00000000006625a0	b	0x6625b8
00000000006625a4	ldr	w8, [x20]
00000000006625a8	mov	w9, #0x6562
00000000006625ac	movk	w9, #0x7a6e, lsl #16
00000000006625b0	cmp	w8, w9
00000000006625b4	b.ne	0x662670
00000000006625b8	ldrsb	w8, [sp, #0x77]
00000000006625bc	tbnz	w8, #0x1f, 0x6625dc
00000000006625c0	and	w8, w8, #0xff
00000000006625c4	cmp	w8, #0x2
00000000006625c8	b.eq	0x66262c
00000000006625cc	cmp	w8, #0x3
00000000006625d0	b.ne	0x662670
00000000006625d4	add	x8, sp, #0x60
00000000006625d8	b	0x662608
00000000006625dc	ldr	x8, [sp, #0x68]
00000000006625e0	cmp	x8, #0x2
00000000006625e4	b.ne	0x6625fc
00000000006625e8	ldr	x9, [sp, #0x60]
00000000006625ec	ldrh	w9, [x9]
00000000006625f0	mov	w10, #0x6369
00000000006625f4	cmp	w9, w10
00000000006625f8	b.eq	0x66263c
00000000006625fc	cmp	x8, #0x3
0000000000662600	b.ne	0x662670
0000000000662604	ldr	x8, [sp, #0x60]
0000000000662608	ldrh	w9, [x8]
000000000066260c	mov	w10, #0x7461
0000000000662610	eor	w9, w9, w10
0000000000662614	ldrb	w8, [x8, #0x2]
0000000000662618	mov	w10, #0x65
000000000066261c	eor	w8, w8, w10
0000000000662620	orr	w8, w9, w8
0000000000662624	cbnz	w8, 0x662670
0000000000662628	b	0x66263c
000000000066262c	ldrh	w8, [sp, #0x60]
0000000000662630	mov	w9, #0x6369
0000000000662634	cmp	w8, w9
0000000000662638	b.ne	0x662670
000000000066263c	adrp	x0, 698 ; 0x91c000
0000000000662640	add	x0, x0, #0x3c0 ; literal pool for: "o"
0000000000662644	mov	x8, sp
0000000000662648	add	x1, sp, #0x60
000000000066264c	bl	0x8891e4 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
0000000000662650	ldrsb	w8, [sp, #0x77]
0000000000662654	tbz	w8, #0x1f, 0x662660
0000000000662658	ldr	x0, [sp, #0x60]
000000000066265c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000662660	ldr	q0, [sp]
0000000000662664	str	q0, [sp, #0x60]
0000000000662668	ldr	x8, [sp, #0x10]
000000000066266c	str	x8, [sp, #0x70]
0000000000662670	ldrb	w8, [sp, #0x77]
0000000000662674	sxtb	w9, w8
; ... (truncated 242 instructions)
```

### `SNFGAcid::GetTrivialNameAsSubstituentSuffix(SNNamedObject const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK8SNFGAcid33GetTrivialNameAsSubstituentSuffixERK13SNNamedObjectRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：475 行

```asm
0000000000652dd0	sub	sp, sp, #0x130
0000000000652dd4	stp	x28, x27, [sp, #0xd0]
0000000000652dd8	stp	x26, x25, [sp, #0xe0]
0000000000652ddc	stp	x24, x23, [sp, #0xf0]
0000000000652de0	stp	x22, x21, [sp, #0x100]
0000000000652de4	stp	x20, x19, [sp, #0x110]
0000000000652de8	stp	x29, x30, [sp, #0x120]
0000000000652dec	add	x29, sp, #0x120
0000000000652df0	mov	x21, x2
0000000000652df4	mov	x20, x1
0000000000652df8	mov	x22, x0
0000000000652dfc	mov	x19, x8
0000000000652e00	ldr	x8, [x1]
0000000000652e04	ldr	x8, [x8, #0x20]
0000000000652e08	mov	x0, x1
0000000000652e0c	blr	x8
0000000000652e10	mov	x23, x0
0000000000652e14	ldr	x8, [x20]
0000000000652e18	ldr	x8, [x8, #0x220]
0000000000652e1c	mov	x0, x20
0000000000652e20	blr	x8
0000000000652e24	mov	w1, #-0x1
0000000000652e28	bl	__ZNK5ccSet7NextMemEi
0000000000652e2c	ldr	x8, [x20]
0000000000652e30	ldr	x8, [x8, #0x220]
0000000000652e34	mov	x0, x20
0000000000652e38	blr	x8
0000000000652e3c	mov	x24, x0
0000000000652e40	ldr	x8, [x20]
0000000000652e44	ldr	x8, [x8, #0x220]
0000000000652e48	mov	x0, x20
0000000000652e4c	blr	x8
0000000000652e50	mov	x0, x24
0000000000652e54	mov	w1, #-0x1
0000000000652e58	bl	__ZNK5ccSet7NextMemEi
0000000000652e5c	cmn	w0, #0x1
0000000000652e60	b.eq	0x652ed0
0000000000652e64	mov	x24, x0
0000000000652e68	mov	w25, #0x0
0000000000652e6c	cbz	w25, 0x652e90
0000000000652e70	ldr	x8, [x23]
0000000000652e74	ldr	x8, [x8, #0x198]
0000000000652e78	mov	x0, x23
0000000000652e7c	mov	x1, x24
0000000000652e80	blr	x8
0000000000652e84	ldr	w8, [x0, #0x14]
0000000000652e88	cmp	w25, w8
0000000000652e8c	b.ne	0x652ed0
0000000000652e90	ldr	x8, [x23]
0000000000652e94	ldr	x8, [x8, #0x198]
0000000000652e98	mov	x0, x23
0000000000652e9c	mov	x1, x24
0000000000652ea0	blr	x8
0000000000652ea4	ldr	w25, [x0, #0x14]
0000000000652ea8	ldr	x8, [x20]
0000000000652eac	ldr	x8, [x8, #0x220]
0000000000652eb0	mov	x0, x20
0000000000652eb4	blr	x8
0000000000652eb8	mov	x1, x24
0000000000652ebc	bl	__ZNK5ccSet7NextMemEi
0000000000652ec0	mov	x24, x0
0000000000652ec4	cmn	w0, #0x1
0000000000652ec8	b.ne	0x652e6c
0000000000652ecc	b	0x652ed4
0000000000652ed0	mov	w25, #0x0
0000000000652ed4	adrp	x1, 743 ; 0x939000
0000000000652ed8	add	x1, x1, #0xd9c ; literal pool for: "oyl"
0000000000652edc	sub	x0, x29, #0x70
0000000000652ee0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000652ee4	ldrsb	w9, [x21, #0x17]
0000000000652ee8	and	w8, w9, #0xff
0000000000652eec	tbnz	w9, #0x1f, 0x652f10
0000000000652ef0	cmp	w8, #0x4
0000000000652ef4	b.eq	0x65300c
0000000000652ef8	cmp	w8, #0x5
0000000000652efc	b.eq	0x65304c
0000000000652f00	mov	x9, x21
0000000000652f04	cmp	w8, #0x6
0000000000652f08	b.eq	0x652fe4
0000000000652f0c	b	0x653094
0000000000652f10	ldr	x9, [x21, #0x8]
0000000000652f14	cmp	x9, #0x4
0000000000652f18	b.ne	0x652f70
0000000000652f1c	ldr	x9, [x21]
0000000000652f20	ldr	w10, [x9]
0000000000652f24	mov	w11, #0x6f66
0000000000652f28	movk	w11, #0x6d72, lsl #16
0000000000652f2c	cmp	w10, w11
0000000000652f30	b.eq	0x6530e4
0000000000652f34	ldr	w9, [x9]
0000000000652f38	mov	w10, #0x6361
0000000000652f3c	movk	w10, #0x7465, lsl #16
0000000000652f40	cmp	w9, w10
0000000000652f44	b.eq	0x6530e4
0000000000652f48	ldr	x9, [x21, #0x8]
0000000000652f4c	cmp	x9, #0x4
0000000000652f50	b.ne	0x652f70
0000000000652f54	ldr	x10, [x21]
0000000000652f58	ldr	w10, [x10]
0000000000652f5c	mov	w11, #0x786f
0000000000652f60	movk	w11, #0x6c61, lsl #16
0000000000652f64	cmp	w10, w11
0000000000652f68	b.eq	0x6530e4
0000000000652f6c	tbz	w8, #0x7, 0x653094
0000000000652f70	cmp	x9, #0x5
0000000000652f74	b.ne	0x652fd8
0000000000652f78	ldr	x9, [x21]
0000000000652f7c	ldr	w10, [x9]
0000000000652f80	mov	w11, #0x7562
0000000000652f84	movk	w11, #0x7974, lsl #16
0000000000652f88	eor	w10, w10, w11
0000000000652f8c	ldrb	w9, [x9, #0x4]
0000000000652f90	mov	w11, #0x72
0000000000652f94	eor	w9, w9, w11
0000000000652f98	orr	w9, w10, w9
0000000000652f9c	cbz	w9, 0x6530e4
0000000000652fa0	ldr	x9, [x21, #0x8]
0000000000652fa4	cmp	x9, #0x5
0000000000652fa8	b.ne	0x652fd8
0000000000652fac	ldr	x10, [x21]
0000000000652fb0	ldr	w11, [x10]
0000000000652fb4	mov	w12, #0x616d
0000000000652fb8	movk	w12, #0x6f6c, lsl #16
0000000000652fbc	eor	w11, w11, w12
0000000000652fc0	ldrb	w10, [x10, #0x4]
0000000000652fc4	mov	w12, #0x6e
0000000000652fc8	eor	w10, w10, w12
0000000000652fcc	orr	w10, w11, w10
0000000000652fd0	cbz	w10, 0x6530e4
0000000000652fd4	tbz	w8, #0x7, 0x653094
0000000000652fd8	cmp	x9, #0x6
0000000000652fdc	b.ne	0x653094
0000000000652fe0	ldr	x9, [x21]
0000000000652fe4	ldr	w8, [x9]
0000000000652fe8	mov	w10, #0x7573
0000000000652fec	movk	w10, #0x6363, lsl #16
0000000000652ff0	eor	w8, w8, w10
0000000000652ff4	ldrh	w9, [x9, #0x4]
0000000000652ff8	mov	w10, #0x6e69
0000000000652ffc	eor	w9, w9, w10
0000000000653000	orr	w8, w8, w9
0000000000653004	cbnz	w8, 0x653094
0000000000653008	b	0x6530e4
000000000065300c	ldr	w9, [x21]
0000000000653010	mov	w10, #0x6f66
0000000000653014	movk	w10, #0x6d72, lsl #16
0000000000653018	cmp	w9, w10
000000000065301c	b.eq	0x6530e4
0000000000653020	mov	w10, #0x6361
0000000000653024	movk	w10, #0x7465, lsl #16
0000000000653028	cmp	w9, w10
000000000065302c	b.eq	0x6530e4
0000000000653030	cmp	w8, #0x4
0000000000653034	b.ne	0x653094
0000000000653038	mov	w8, #0x786f
000000000065303c	movk	w8, #0x6c61, lsl #16
0000000000653040	cmp	w9, w8
0000000000653044	b.eq	0x6530e4
0000000000653048	b	0x653094
000000000065304c	ldr	w9, [x21]
0000000000653050	mov	w10, #0x7562
0000000000653054	movk	w10, #0x7974, lsl #16
0000000000653058	eor	w9, w9, w10
000000000065305c	ldrb	w10, [x21, #0x4]
0000000000653060	mov	w11, #0x72
0000000000653064	eor	w10, w10, w11
0000000000653068	orr	w9, w9, w10
000000000065306c	cbz	w9, 0x6530e4
0000000000653070	cmp	w8, #0x5
0000000000653074	b.ne	0x653094
0000000000653078	ldr	w8, [x21]
000000000065307c	mov	w9, #0x616d
0000000000653080	movk	w9, #0x6f6c, lsl #16
0000000000653084	eor	w8, w8, w9
0000000000653088	ldrb	w9, [x21, #0x4]
000000000065308c	mov	w10, #0x6e
0000000000653090	b	0x652ffc
0000000000653094	adrp	x1, 742 ; 0x939000
0000000000653098	add	x1, x1, #0xec3 ; literal pool for: "propion"
000000000065309c	mov	x0, x21
00000000006530a0	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
00000000006530a4	tbnz	w0, #0x0, 0x6530e4
00000000006530a8	adrp	x1, 742 ; 0x939000
00000000006530ac	add	x1, x1, #0xecb ; literal pool for: "isobutyr"
00000000006530b0	mov	x0, x21
00000000006530b4	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
00000000006530b8	tbnz	w0, #0x0, 0x6530e4
00000000006530bc	adrp	x1, 713 ; 0x91c000
00000000006530c0	add	x1, x1, #0x233 ; literal pool for: "aspart"
00000000006530c4	mov	x0, x21
00000000006530c8	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
00000000006530cc	tbnz	w0, #0x0, 0x6530e4
00000000006530d0	adrp	x1, 713 ; 0x91c000
00000000006530d4	add	x1, x1, #0x23a ; literal pool for: "glutam"
00000000006530d8	mov	x0, x21
00000000006530dc	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
00000000006530e0	cbz	w0, 0x6531bc
00000000006530e4	ldrsb	w8, [x21, #0x17]
00000000006530e8	tbnz	w8, #0x1f, 0x653118
00000000006530ec	cmp	w8, #0x6
00000000006530f0	b.ne	0x6531ac
00000000006530f4	ldr	w8, [x21]
00000000006530f8	mov	w9, #0x6c67
00000000006530fc	movk	w9, #0x7475, lsl #16
0000000000653100	eor	w9, w8, w9
0000000000653104	ldrh	w8, [x21, #0x4]
0000000000653108	mov	w10, #0x6d61
000000000065310c	eor	w10, w8, w10
0000000000653110	mov	x8, x21
0000000000653114	b	0x653144
0000000000653118	ldr	x8, [x21, #0x8]
000000000065311c	cmp	x8, #0x6
0000000000653120	b.ne	0x6531ac
0000000000653124	ldr	x8, [x21]
0000000000653128	ldr	w9, [x8]
000000000065312c	mov	w10, #0x6c67
0000000000653130	movk	w10, #0x7475, lsl #16
0000000000653134	eor	w9, w9, w10
0000000000653138	ldrh	w10, [x8, #0x4]
000000000065313c	mov	w11, #0x6d61
0000000000653140	eor	w10, w10, w11
0000000000653144	orr	w9, w9, w10
0000000000653148	cbz	w9, 0x653170
000000000065314c	ldr	w9, [x8]
0000000000653150	mov	w10, #0x7361
0000000000653154	movk	w10, #0x6170, lsl #16
0000000000653158	eor	w9, w9, w10
000000000065315c	ldrh	w8, [x8, #0x4]
0000000000653160	mov	w10, #0x7472
0000000000653164	eor	w8, w8, w10
0000000000653168	orr	w8, w9, w8
000000000065316c	cbnz	w8, 0x6531ac
0000000000653170	add	x8, sp, #0x58
0000000000653174	mov	x0, x23
0000000000653178	mov	w1, #0x8
000000000065317c	mov	w2, #0x0
0000000000653180	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
0000000000653184	ldr	w23, [sp, #0xac]
0000000000653188	tbz	w23, #0x1f, 0x65319c
000000000065318c	add	x0, sp, #0x58
0000000000653190	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000653194	mov	x23, x0
0000000000653198	str	w0, [sp, #0xac]
000000000065319c	add	x0, sp, #0x58
00000000006531a0	bl	__ZN5ccSetD1Ev
00000000006531a4	cmp	w23, #0x2
00000000006531a8	b.eq	0x6531bc
00000000006531ac	adrp	x1, 713 ; 0x91c000
00000000006531b0	add	x1, x1, #0x24a ; literal pool for: "yl"
00000000006531b4	sub	x0, x29, #0x70
; ... (truncated 225 instructions)
```

### `SNFGAcid::GetAnalogPositions(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const`

- **符号原名**：`__ZNK8SNFGAcid18GetAnalogPositionsERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：347 行

```asm
000000000065c6ec	sub	sp, sp, #0x1e0
000000000065c6f0	stp	x28, x27, [sp, #0x180]
000000000065c6f4	stp	x26, x25, [sp, #0x190]
000000000065c6f8	stp	x24, x23, [sp, #0x1a0]
000000000065c6fc	stp	x22, x21, [sp, #0x1b0]
000000000065c700	stp	x20, x19, [sp, #0x1c0]
000000000065c704	stp	x29, x30, [sp, #0x1d0]
000000000065c708	add	x29, sp, #0x1d0
000000000065c70c	mov	x20, x2
000000000065c710	mov	x21, x1
000000000065c714	mov	x19, x8
000000000065c718	sub	x0, x29, #0xb8
000000000065c71c	mov	w1, #-0x1
000000000065c720	bl	__ZN5ccSetC1Ei
000000000065c724	sub	x8, x29, #0xd0
000000000065c728	add	x23, x8, #0x8
000000000065c72c	stp	xzr, xzr, [x29, #-0xc8]
000000000065c730	stur	x23, [x29, #-0xd0]
000000000065c734	ldr	x8, [x21]
000000000065c738	ldr	x8, [x8, #0x20]
000000000065c73c	mov	x0, x21
000000000065c740	blr	x8
000000000065c744	mov	x21, x0
000000000065c748	bl	__Z15GetChalcogenSetv
000000000065c74c	str	x23, [sp, #0x8]
000000000065c750	ldp	x26, x8, [x20]
000000000065c754	cmp	x26, x8
000000000065c758	b.eq	0x65c96c
000000000065c75c	mov	x22, x0
000000000065c760	mov	w27, #0xaf8b
000000000065c764	movk	w27, #0x8af8, lsl #16
000000000065c768	adrp	x23, 840 ; 0x9a4000
000000000065c76c	ldr	x23, [x23, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000065c770	mov	x28, #0x3fffffffffffffff
000000000065c774	add	x1, x26, #0x10
000000000065c778	add	x0, sp, #0xa0
000000000065c77c	bl	__ZN5ccSetC1ERKS_
000000000065c780	ldr	w1, [x26, #0x8]
000000000065c784	add	x0, sp, #0xa0
000000000065c788	mov	w2, #0x0
000000000065c78c	bl	__ZN5ccSet6SetMemEib
000000000065c790	add	x0, sp, #0xa0
000000000065c794	mov	w1, #-0x1
000000000065c798	bl	__ZNK5ccSet7NextMemEi
000000000065c79c	mov	x1, x0
000000000065c7a0	stur	w1, [x29, #-0x5c]
000000000065c7a4	cmn	w1, #0x1
000000000065c7a8	b.eq	0x65c954
000000000065c7ac	ldr	x8, [x21]
000000000065c7b0	ldr	x8, [x8, #0x198]
000000000065c7b4	mov	x0, x21
000000000065c7b8	blr	x8
000000000065c7bc	ldr	w24, [x0, #0x14]
000000000065c7c0	mov	x0, x22
000000000065c7c4	mov	x1, x24
000000000065c7c8	bl	__ZNK5ccSet5IsMemEi
000000000065c7cc	tbz	w0, #0x0, 0x65c940
000000000065c7d0	sub	x0, x29, #0xb8
000000000065c7d4	mov	x1, x24
000000000065c7d8	mov	w2, #0x1
000000000065c7dc	bl	__ZN5ccSet6SetMemEib
000000000065c7e0	add	x8, sp, #0x40
000000000065c7e4	sub	x1, x29, #0x5c
000000000065c7e8	mov	x0, x21
000000000065c7ec	bl	__Z10ccAlpha_ABRK10ccMoleculeRKi
000000000065c7f0	ldr	w0, [sp, #0x94]
000000000065c7f4	tbz	w0, #0x1f, 0x65c804
000000000065c7f8	add	x0, sp, #0x40
000000000065c7fc	bl	__ZNK5ccSet14CountTotalBitsEv
000000000065c800	str	w0, [sp, #0x94]
000000000065c804	cmp	w0, #0x1
000000000065c808	b.ne	0x65c938
000000000065c80c	add	x0, sp, #0x40
000000000065c810	mov	w1, #-0x1
000000000065c814	bl	__ZNK5ccSet7NextMemEi
000000000065c818	mov	x1, x0
000000000065c81c	ldr	x8, [x21]
000000000065c820	ldr	x8, [x8, #0x1a8]
000000000065c824	mov	x0, x21
000000000065c828	blr	x8
000000000065c82c	ldr	w8, [x0, #0x1c]
000000000065c830	cmp	w8, #0x1
000000000065c834	b.ne	0x65c938
000000000065c838	bl	__Z11csGetPTablev
000000000065c83c	cmp	w24, #0x1
000000000065c840	b.lt	0x65c868
000000000065c844	ldp	x8, x9, [x0, #0x8]
000000000065c848	sub	x9, x9, x8
000000000065c84c	lsr	x9, x9, #3
000000000065c850	mul	w9, w9, w27
000000000065c854	cmp	w24, w9
000000000065c858	b.ge	0x65c868
000000000065c85c	mov	w9, #0x118
000000000065c860	madd	x8, x24, x9, x8
000000000065c864	b	0x65c86c
000000000065c868	mov	x8, #0x0
000000000065c86c	add	x1, x8, #0x38
000000000065c870	str	x1, [sp, #0x28]
000000000065c874	sub	x0, x29, #0xd0
000000000065c878	add	x3, sp, #0x28
000000000065c87c	add	x4, sp, #0x10
000000000065c880	mov	x2, x23
000000000065c884	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_6vectorIiNS5_IiEEEEEENS_19__map_value_compareIS7_SB_NS_4lessIS7_EELb1EEENS5_ISB_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSM_IJEEEEEENS_4pairINS_15__tree_iteratorISB_PNS_11__tree_nodeISB_PvEElEEbEERKT_DpOT0_
000000000065c888	mov	x24, x0
000000000065c88c	ldr	x10, [x0, #0x40]
000000000065c890	mov	x8, x0
000000000065c894	ldr	x9, [x8, #0x48]!
000000000065c898	cmp	x10, x9
000000000065c89c	b.eq	0x65c8b0
000000000065c8a0	ldur	w8, [x29, #-0x5c]
000000000065c8a4	str	w8, [x10], #0x4
000000000065c8a8	str	x10, [x24, #0x40]
000000000065c8ac	b	0x65c938
000000000065c8b0	add	x9, x24, #0x38
000000000065c8b4	ldr	x0, [x9]
000000000065c8b8	sub	x11, x10, x0
000000000065c8bc	asr	x25, x11, #2
000000000065c8c0	add	x12, x25, #0x1
000000000065c8c4	lsr	x13, x12, #62
000000000065c8c8	cbnz	x13, 0x65cb78
000000000065c8cc	asr	x9, x11, #1
000000000065c8d0	cmp	x9, x12
000000000065c8d4	csel	x9, x9, x12, hi
000000000065c8d8	mov	x12, #0x7ffffffffffffffc
000000000065c8dc	cmp	x11, x12
000000000065c8e0	csel	x1, x9, x28, lo
000000000065c8e4	cbz	x1, 0x65c8fc
000000000065c8e8	mov	x0, x8
000000000065c8ec	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000065c8f0	mov	x8, x0
000000000065c8f4	ldp	x0, x10, [x24, #0x38]
000000000065c8f8	b	0x65c900
000000000065c8fc	mov	x8, #0x0
000000000065c900	add	x9, x8, x25, lsl #2
000000000065c904	ldur	w12, [x29, #-0x5c]
000000000065c908	mov	x11, x9
000000000065c90c	str	w12, [x11], #0x4
000000000065c910	cmp	x10, x0
000000000065c914	b.eq	0x65c924
000000000065c918	ldr	w12, [x10, #-0x4]!
000000000065c91c	str	w12, [x9, #-0x4]!
000000000065c920	b	0x65c910
000000000065c924	add	x8, x8, x1, lsl #2
000000000065c928	stp	x9, x11, [x24, #0x38]
000000000065c92c	str	x8, [x24, #0x48]
000000000065c930	cbz	x0, 0x65c938
000000000065c934	bl	0x889280 ; symbol stub for: __ZdlPv
000000000065c938	add	x0, sp, #0x40
000000000065c93c	bl	__ZN5ccSetD1Ev
000000000065c940	ldur	w1, [x29, #-0x5c]
000000000065c944	add	x0, sp, #0xa0
000000000065c948	bl	__ZNK5ccSet7NextMemEi
000000000065c94c	mov	x1, x0
000000000065c950	b	0x65c7a0
000000000065c954	add	x0, sp, #0xa0
000000000065c958	bl	__ZN5ccSetD1Ev
000000000065c95c	add	x26, x26, #0x68
000000000065c960	ldr	x8, [x20, #0x8]
000000000065c964	cmp	x26, x8
000000000065c968	b.ne	0x65c774
000000000065c96c	ldur	w8, [x29, #-0x68]
000000000065c970	cmn	w8, #0x1
000000000065c974	ldr	x28, [sp, #0x8]
000000000065c978	b.eq	0x65c998
000000000065c97c	ldur	w0, [x29, #-0x64]
000000000065c980	tbz	w0, #0x1f, 0x65c990
000000000065c984	sub	x0, x29, #0xb8
000000000065c988	bl	__ZNK5ccSet14CountTotalBitsEv
000000000065c98c	stur	w0, [x29, #-0x64]
000000000065c990	cmp	w0, #0x1
000000000065c994	b.ne	0x65c9ac
000000000065c998	adrp	x1, 697 ; 0x915000
000000000065c99c	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000065c9a0	mov	x0, x19
000000000065c9a4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000065c9a8	b	0x65cb44
000000000065c9ac	stp	xzr, xzr, [x19]
000000000065c9b0	str	xzr, [x19, #0x10]
000000000065c9b4	ldur	x25, [x29, #-0xd0]
000000000065c9b8	cmp	x25, x28
000000000065c9bc	b.eq	0x65cb44
000000000065c9c0	adrp	x20, 704 ; 0x91c000
000000000065c9c4	add	x20, x20, #0x8a ; literal pool for: "<i>"
000000000065c9c8	adrp	x21, 704 ; 0x91c000
000000000065c9cc	add	x21, x21, #0x8e ; literal pool for: "</i>"
000000000065c9d0	add	x23, sp, #0x10
000000000065c9d4	add	x24, sp, #0xa0
000000000065c9d8	adrp	x22, 699 ; 0x917000
000000000065c9dc	add	x22, x22, #0x859 ; literal pool for: ","
000000000065c9e0	ldp	x26, x8, [x25, #0x38]
000000000065c9e4	cmp	x26, x8
000000000065c9e8	b.eq	0x65cb0c
000000000065c9ec	add	x27, x25, #0x20
000000000065c9f0	ldrb	w8, [x19, #0x17]
000000000065c9f4	sxtb	w9, w8
000000000065c9f8	ldr	x10, [x19, #0x8]
000000000065c9fc	cmp	w9, #0x0
000000000065ca00	csel	x8, x10, x8, lt
000000000065ca04	cbz	x8, 0x65ca14
000000000065ca08	mov	x0, x19
000000000065ca0c	mov	x1, x22
000000000065ca10	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000065ca14	add	x0, sp, #0x28
000000000065ca18	mov	x1, x20
000000000065ca1c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000065ca20	ldrb	w8, [x25, #0x37]
000000000065ca24	sxtb	w9, w8
000000000065ca28	ldp	x10, x11, [x25, #0x20]
000000000065ca2c	cmp	w9, #0x0
000000000065ca30	csel	x1, x10, x27, lt
000000000065ca34	csel	x2, x11, x8, lt
000000000065ca38	add	x0, sp, #0x28
000000000065ca3c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000065ca40	ldr	q0, [x0]
000000000065ca44	ldr	x8, [x0, #0x10]
000000000065ca48	str	x8, [sp, #0x50]
000000000065ca4c	str	q0, [sp, #0x40]
000000000065ca50	stp	xzr, xzr, [x0, #0x8]
000000000065ca54	str	xzr, [x0]
000000000065ca58	add	x0, sp, #0x10
000000000065ca5c	mov	x1, x21
000000000065ca60	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000065ca64	ldrb	w8, [sp, #0x27]
000000000065ca68	sxtb	w9, w8
000000000065ca6c	ldp	x10, x11, [sp, #0x10]
000000000065ca70	cmp	w9, #0x0
000000000065ca74	csel	x1, x10, x23, lt
000000000065ca78	csel	x2, x11, x8, lt
000000000065ca7c	add	x0, sp, #0x40
000000000065ca80	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000065ca84	ldr	q0, [x0]
000000000065ca88	ldr	x8, [x0, #0x10]
000000000065ca8c	str	x8, [sp, #0xb0]
000000000065ca90	str	q0, [sp, #0xa0]
000000000065ca94	stp	xzr, xzr, [x0, #0x8]
000000000065ca98	str	xzr, [x0]
000000000065ca9c	ldrb	w8, [sp, #0xb7]
000000000065caa0	sxtb	w9, w8
000000000065caa4	ldp	x10, x11, [sp, #0xa0]
000000000065caa8	cmp	w9, #0x0
000000000065caac	csel	x1, x10, x24, lt
000000000065cab0	csel	x2, x11, x8, lt
000000000065cab4	mov	x0, x19
000000000065cab8	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000065cabc	ldrsb	w8, [sp, #0xb7]
000000000065cac0	tbz	w8, #0x1f, 0x65cacc
000000000065cac4	ldr	x0, [sp, #0xa0]
000000000065cac8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000065cacc	ldrsb	w8, [sp, #0x27]
000000000065cad0	tbz	w8, #0x1f, 0x65cadc
; ... (truncated 97 instructions)
```

### `SNFGAcid::GetAnalogPrefix(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const`

- **符号原名**：`__ZNK8SNFGAcid15GetAnalogPrefixERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：320 行

```asm
000000000065a940	sub	sp, sp, #0xd0
000000000065a944	stp	x26, x25, [sp, #0x80]
000000000065a948	stp	x24, x23, [sp, #0x90]
000000000065a94c	stp	x22, x21, [sp, #0xa0]
000000000065a950	stp	x20, x19, [sp, #0xb0]
000000000065a954	stp	x29, x30, [sp, #0xc0]
000000000065a958	add	x29, sp, #0xc0
000000000065a95c	mov	x21, x2
000000000065a960	mov	x22, x1
000000000065a964	mov	x24, x0
000000000065a968	mov	x19, x8
000000000065a96c	stp	xzr, xzr, [sp, #0x60]
000000000065a970	str	xzr, [sp, #0x70]
000000000065a974	stp	xzr, xzr, [sp, #0x48]
000000000065a978	str	xzr, [sp, #0x58]
000000000065a97c	ldr	x8, [x0]
000000000065a980	ldr	x9, [x8, #0x1d0]
000000000065a984	add	x8, sp, #0x30
000000000065a988	add	x3, sp, #0x60
000000000065a98c	add	x4, sp, #0x48
000000000065a990	blr	x9
000000000065a994	ldrsb	w8, [sp, #0x47]
000000000065a998	tbz	w8, #0x1f, 0x65a9a4
000000000065a99c	ldr	x0, [sp, #0x30]
000000000065a9a0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000065a9a4	ldrb	w8, [sp, #0x77]
000000000065a9a8	sxtb	w9, w8
000000000065a9ac	ldr	x10, [sp, #0x68]
000000000065a9b0	cmp	w9, #0x0
000000000065a9b4	csel	x8, x10, x8, lt
000000000065a9b8	cbz	x8, 0x65aa30
000000000065a9bc	ldr	w25, [x24, #0x8]
000000000065a9c0	ldr	x8, [x24]
000000000065a9c4	ldr	x8, [x8, #0x128]
000000000065a9c8	mov	x0, x24
000000000065a9cc	blr	x8
000000000065a9d0	mov	x20, x0
000000000065a9d4	ldr	w26, [x24, #0x8]
000000000065a9d8	ldr	x8, [x22]
000000000065a9dc	ldr	x8, [x8, #0x30]
000000000065a9e0	mov	x0, x22
000000000065a9e4	blr	x8
000000000065a9e8	mov	x23, x0
000000000065a9ec	ldr	x8, [x22]
000000000065a9f0	ldr	x8, [x8, #0x20]
000000000065a9f4	mov	x0, x22
000000000065a9f8	blr	x8
000000000065a9fc	mov	x1, x0
000000000065aa00	ldr	x8, [x24]
000000000065aa04	ldr	x8, [x8, #0x80]
000000000065aa08	mov	x0, x24
000000000065aa0c	mov	x2, x21
000000000065aa10	blr	x8
000000000065aa14	tbnz	w0, #0x0, 0x65ad90
000000000065aa18	ldrsb	w8, [sp, #0x77]
000000000065aa1c	tbnz	w8, #0x1f, 0x65ab18
000000000065aa20	and	x8, x8, #0xff
000000000065aa24	cmp	w8, #0x7
000000000065aa28	b.hi	0x65ab24
000000000065aa2c	b	0x65aba8
000000000065aa30	ldp	x9, x8, [x21]
000000000065aa34	sub	x8, x8, x9
000000000065aa38	asr	x8, x8, #3
000000000065aa3c	mov	x9, #0x4ec5
000000000065aa40	movk	x9, #0xc4ec, lsl #16
000000000065aa44	movk	x9, #0xec4e, lsl #32
000000000065aa48	movk	x9, #0x4ec4, lsl #48
000000000065aa4c	mul	x8, x8, x9
000000000065aa50	cmp	x8, #0x2
000000000065aa54	b.ls	0x65aa64
000000000065aa58	adrp	x1, 735 ; 0x939000
000000000065aa5c	add	x1, x1, #0xf54 ; literal pool for: "carb"
000000000065aa60	b	0x65ab0c
000000000065aa64	ldr	x8, [x22]
000000000065aa68	ldr	x8, [x8, #0xf8]
000000000065aa6c	mov	x0, x22
000000000065aa70	blr	x8
000000000065aa74	cbz	w0, 0x65aa94
000000000065aa78	ldr	x8, [x21]
000000000065aa7c	add	x1, x8, #0x8
000000000065aa80	ldr	x8, [x22]
000000000065aa84	ldr	x8, [x8, #0x98]
000000000065aa88	mov	x0, x22
000000000065aa8c	blr	x8
000000000065aa90	cbz	w0, 0x65aa58
000000000065aa94	ldr	x8, [x22]
000000000065aa98	ldr	x8, [x8, #0xd8]
000000000065aa9c	mov	x0, x22
000000000065aaa0	blr	x8
000000000065aaa4	cbz	w0, 0x65ab04
000000000065aaa8	ldr	x8, [x22]
000000000065aaac	ldr	x8, [x8, #0xe8]
000000000065aab0	mov	x0, x22
000000000065aab4	blr	x8
000000000065aab8	cbz	w0, 0x65aa58
000000000065aabc	ldr	x8, [x22, #0x258]
000000000065aac0	add	x9, x22, #0x260
000000000065aac4	cmp	x8, #0x0
000000000065aac8	csel	x0, x9, x8, eq
000000000065aacc	ldr	x8, [x0]
000000000065aad0	ldr	x8, [x8, #0xd8]
000000000065aad4	blr	x8
000000000065aad8	tbnz	w0, #0x0, 0x65aa58
000000000065aadc	ldp	x9, x8, [x21]
000000000065aae0	sub	x8, x8, x9
000000000065aae4	asr	x8, x8, #3
000000000065aae8	mov	x9, #0x4ec5
000000000065aaec	movk	x9, #0xc4ec, lsl #16
000000000065aaf0	movk	x9, #0xec4e, lsl #32
000000000065aaf4	movk	x9, #0x4ec4, lsl #48
000000000065aaf8	mul	x8, x8, x9
000000000065aafc	cmp	x8, #0x1
000000000065ab00	b.hi	0x65aa58
000000000065ab04	adrp	x1, 699 ; 0x915000
000000000065ab08	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000065ab0c	mov	x0, x19
000000000065ab10	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000065ab14	b	0x65ada8
000000000065ab18	ldr	x8, [sp, #0x68]
000000000065ab1c	cmp	x8, #0x7
000000000065ab20	b.ls	0x65aba8
000000000065ab24	sub	x2, x8, #0x8
000000000065ab28	add	x0, sp, #0x18
000000000065ab2c	add	x1, sp, #0x60
000000000065ab30	mov	x4, sp
000000000065ab34	mov	x3, #-0x1
000000000065ab38	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000065ab3c	ldrsb	w8, [sp, #0x2f]
000000000065ab40	tbnz	w8, #0x1f, 0x65ab54
000000000065ab44	cmp	w8, #0x8
000000000065ab48	b.ne	0x65aba8
000000000065ab4c	add	x0, sp, #0x18
000000000065ab50	b	0x65ab60
000000000065ab54	ldp	x0, x9, [sp, #0x18]
000000000065ab58	cmp	x9, #0x8
000000000065ab5c	b.ne	0x65aba4
000000000065ab60	ldr	x9, [x0]
000000000065ab64	mov	x10, #0x6870
000000000065ab68	movk	x10, #0x736f, lsl #16
000000000065ab6c	movk	x10, #0x6870, lsl #32
000000000065ab70	movk	x10, #0x726f, lsl #48
000000000065ab74	cmp	x9, x10
000000000065ab78	b.eq	0x65acac
000000000065ab7c	mov	w21, #0x0
000000000065ab80	tbz	w8, #0x1f, 0x65ab8c
000000000065ab84	ldr	x0, [sp, #0x18]
000000000065ab88	bl	0x889280 ; symbol stub for: __ZdlPv
000000000065ab8c	tbz	w21, #0x0, 0x65aba8
000000000065ab90	adrp	x3, 706 ; 0x91c000
000000000065ab94	add	x3, x3, #0x715 ; literal pool for: "phosph"
000000000065ab98	mov	x8, #-0x8
000000000065ab9c	mov	w2, #0x8
000000000065aba0	b	0x65ad70
000000000065aba4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000065aba8	cmp	w26, w23
000000000065abac	b.eq	0x65ac00
000000000065abb0	ldrsb	w8, [sp, #0x77]
000000000065abb4	tbnz	w8, #0x1f, 0x65abf4
000000000065abb8	and	x8, x8, #0xff
000000000065abbc	cmp	w8, #0x5
000000000065abc0	b.ls	0x65ac00
000000000065abc4	sub	x2, x8, #0x6
000000000065abc8	add	x0, sp, #0x18
000000000065abcc	add	x1, sp, #0x60
000000000065abd0	mov	x4, sp
000000000065abd4	mov	x3, #-0x1
000000000065abd8	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000065abdc	ldrsb	w8, [sp, #0x2f]
000000000065abe0	tbnz	w8, #0x1f, 0x65acc0
000000000065abe4	cmp	w8, #0x6
000000000065abe8	b.ne	0x65ad00
000000000065abec	add	x8, sp, #0x18
000000000065abf0	b	0x65acd0
000000000065abf4	ldr	x8, [sp, #0x68]
000000000065abf8	cmp	x8, #0x5
000000000065abfc	b.hi	0x65abc4
000000000065ac00	mov	w21, #0x0
000000000065ac04	cmp	w25, w20
000000000065ac08	b.ne	0x65ac84
000000000065ac0c	ldrsb	w8, [sp, #0x77]
000000000065ac10	tbnz	w8, #0x1f, 0x65ac78
000000000065ac14	and	x8, x8, #0xff
000000000065ac18	cmp	w8, #0x5
000000000065ac1c	b.ls	0x65ac84
000000000065ac20	sub	x2, x8, #0x6
000000000065ac24	mov	x0, sp
000000000065ac28	add	x1, sp, #0x60
000000000065ac2c	sub	x4, x29, #0x48
000000000065ac30	mov	x3, #-0x1
000000000065ac34	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000065ac38	ldrsb	w8, [sp, #0x17]
000000000065ac3c	tbnz	w8, #0x1f, 0x65ad08
000000000065ac40	cmp	w8, #0x6
000000000065ac44	b.ne	0x65ad44
000000000065ac48	ldr	w8, [sp]
000000000065ac4c	mov	w9, #0x7573
000000000065ac50	movk	w9, #0x666c, lsl #16
000000000065ac54	eor	w8, w8, w9
000000000065ac58	ldrh	w9, [sp, #0x4]
000000000065ac5c	mov	w10, #0x7275
000000000065ac60	eor	w9, w9, w10
000000000065ac64	orr	w8, w8, w9
000000000065ac68	cmp	w8, #0x0
000000000065ac6c	cset	w22, eq
000000000065ac70	tbnz	w21, #0x0, 0x65ac8c
000000000065ac74	b	0x65ad5c
000000000065ac78	ldr	x8, [sp, #0x68]
000000000065ac7c	cmp	x8, #0x5
000000000065ac80	b.hi	0x65ac20
000000000065ac84	tbz	w21, #0x0, 0x65ad90
000000000065ac88	mov	w22, #0x0
000000000065ac8c	ldrsb	w8, [sp, #0x2f]
000000000065ac90	tbnz	w8, #0x1f, 0x65ac9c
000000000065ac94	tbnz	w22, #0x0, 0x65ad60
000000000065ac98	b	0x65ad90
000000000065ac9c	ldr	x0, [sp, #0x18]
000000000065aca0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000065aca4	tbnz	w22, #0x0, 0x65ad60
000000000065aca8	b	0x65ad90
000000000065acac	cmp	w25, w20
000000000065acb0	ccmp	w26, w23, #0x0, ne
000000000065acb4	cset	w21, ne
000000000065acb8	tbz	w8, #0x1f, 0x65ab8c
000000000065acbc	b	0x65ab84
000000000065acc0	ldr	x8, [sp, #0x20]
000000000065acc4	cmp	x8, #0x6
000000000065acc8	b.ne	0x65ad00
000000000065accc	ldr	x8, [sp, #0x18]
000000000065acd0	ldr	w9, [x8]
000000000065acd4	mov	w10, #0x7573
000000000065acd8	movk	w10, #0x666c, lsl #16
000000000065acdc	eor	w9, w9, w10
000000000065ace0	ldrh	w8, [x8, #0x4]
000000000065ace4	mov	w10, #0x6e6f
000000000065ace8	eor	w8, w8, w10
000000000065acec	mov	w21, #0x1
000000000065acf0	mov	w22, #0x1
000000000065acf4	orr	w8, w9, w8
000000000065acf8	cbnz	w8, 0x65ac04
000000000065acfc	b	0x65ac8c
000000000065ad00	mov	w21, #0x1
000000000065ad04	b	0x65ac04
000000000065ad08	ldr	x8, [sp, #0x8]
000000000065ad0c	cmp	x8, #0x6
000000000065ad10	b.ne	0x65ad4c
000000000065ad14	ldr	x8, [sp]
000000000065ad18	ldr	w9, [x8]
000000000065ad1c	mov	w10, #0x7573
000000000065ad20	movk	w10, #0x666c, lsl #16
000000000065ad24	eor	w9, w9, w10
; ... (truncated 70 instructions)
```

### `SNFGAcid::GetLocant(SNNamedObject const&, SNFunctionalGroup const*, std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>> const&, std::__1::map<int, SNLocant, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, SNLocant>>>&, bool) const`

- **符号原名**：`__ZNK8SNFGAcid9GetLocantERK13SNNamedObjectPK17SNFunctionalGroupRKNSt3__16vectorIP24SNNamedObjectSubstituentNS6_9allocatorIS9_EEEERNS6_3mapIi8SNLocantNS6_4lessIiEENSA_INS6_4pairIKiSG_EEEEEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：299 行

```asm
000000000064e4b0	stp	x28, x27, [sp, #-0x60]!
000000000064e4b4	stp	x26, x25, [sp, #0x10]
000000000064e4b8	stp	x24, x23, [sp, #0x20]
000000000064e4bc	stp	x22, x21, [sp, #0x30]
000000000064e4c0	stp	x20, x19, [sp, #0x40]
000000000064e4c4	stp	x29, x30, [sp, #0x50]
000000000064e4c8	add	x29, sp, #0x50
000000000064e4cc	sub	sp, sp, #0x230
000000000064e4d0	str	w5, [sp]
000000000064e4d4	mov	x21, x3
000000000064e4d8	mov	x22, x2
000000000064e4dc	mov	x23, x1
000000000064e4e0	mov	x24, x0
000000000064e4e4	mov	x19, x8
000000000064e4e8	ldr	x27, [x2, #0x238]
000000000064e4ec	ldr	w20, [x27, #0x8]
000000000064e4f0	stur	w20, [x29, #-0x5c]
000000000064e4f4	ldr	x8, [x1]
000000000064e4f8	ldr	x8, [x8, #0x20]
000000000064e4fc	mov	x0, x1
000000000064e500	blr	x8
000000000064e504	mov	x26, x0
000000000064e508	ldr	x8, [x21]
000000000064e50c	ldr	x0, [x8]
000000000064e510	ldr	x8, [x0]
000000000064e514	ldr	x8, [x8, #0x208]
000000000064e518	blr	x8
000000000064e51c	mov	w1, #-0x1
000000000064e520	bl	__ZNK5ccSet7NextMemEi
000000000064e524	mov	x25, x0
000000000064e528	ldr	x8, [x26]
000000000064e52c	ldr	x8, [x8, #0x198]
000000000064e530	mov	x0, x26
000000000064e534	mov	x1, x25
000000000064e538	blr	x8
000000000064e53c	ldr	w8, [x0, #0x14]
000000000064e540	cmp	w8, #0x7
000000000064e544	ccmp	w25, w20, #0x4, ne
000000000064e548	b.ne	0x64e668
000000000064e54c	add	x25, x27, #0x10
000000000064e550	add	x8, sp, #0x170
000000000064e554	mov	x0, x26
000000000064e558	mov	w1, #0x7
000000000064e55c	mov	w2, #0x0
000000000064e560	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
000000000064e564	sub	x8, x29, #0xb8
000000000064e568	add	x1, sp, #0x170
000000000064e56c	mov	x0, x25
000000000064e570	bl	__ZNK5ccSetanERKS_
000000000064e574	add	x0, sp, #0x170
000000000064e578	bl	__ZN5ccSetD1Ev
000000000064e57c	add	x0, sp, #0x170
000000000064e580	sub	x1, x29, #0xb8
000000000064e584	bl	__ZN5ccSetC1ERKS_
000000000064e588	sub	x0, x29, #0xb8
000000000064e58c	mov	w1, #-0x1
000000000064e590	bl	__ZNK5ccSet7NextMemEi
000000000064e594	str	w0, [sp, #0x16c]
000000000064e598	cmn	w0, #0x1
000000000064e59c	b.eq	0x64e694
000000000064e5a0	mov	x0, x26
000000000064e5a4	bl	__ZNK10ccMolecule14GetValenceInfoEv
000000000064e5a8	ldrsw	x8, [sp, #0x16c]
000000000064e5ac	ldr	x9, [x0, #0x60]
000000000064e5b0	ldrb	w8, [x9, x8]
000000000064e5b4	and	w9, w8, #0xf
000000000064e5b8	str	wzr, [sp, #0x110]
000000000064e5bc	cmn	w9, w8, lsr #4
000000000064e5c0	b.ne	0x64e658
000000000064e5c4	mov	w20, #0x0
000000000064e5c8	add	x1, sp, #0x16c
000000000064e5cc	mov	x0, x26
000000000064e5d0	bl	__Z7ccNatchRK10ccMoleculeRKi
000000000064e5d4	cmp	w20, w0
000000000064e5d8	b.ge	0x64e648
000000000064e5dc	ldr	w8, [sp, #0x16c]
000000000064e5e0	ldur	w9, [x29, #-0x5c]
000000000064e5e4	cmp	w8, w9
000000000064e5e8	b.eq	0x64e608
000000000064e5ec	add	x1, sp, #0x16c
000000000064e5f0	add	x2, sp, #0x110
000000000064e5f4	mov	x0, x26
000000000064e5f8	bl	__Z7ccAatchRK10ccMoleculeRKiS3_
000000000064e5fc	ldur	w8, [x29, #-0x5c]
000000000064e600	cmp	w0, w8
000000000064e604	b.ne	0x64e618
000000000064e608	ldr	w8, [sp, #0x110]
000000000064e60c	add	w20, w8, #0x1
000000000064e610	str	w20, [sp, #0x110]
000000000064e614	b	0x64e5c8
000000000064e618	add	x1, sp, #0x16c
000000000064e61c	add	x2, sp, #0x110
000000000064e620	mov	x0, x26
000000000064e624	bl	__Z7ccAatchRK10ccMoleculeRKiS3_
000000000064e628	mov	x1, x0
000000000064e62c	mov	x0, x25
000000000064e630	bl	__ZNK5ccSet5IsMemEi
000000000064e634	ldr	w8, [sp, #0x110]
000000000064e638	add	w20, w8, #0x1
000000000064e63c	str	w20, [sp, #0x110]
000000000064e640	tbnz	w0, #0x0, 0x64e5c8
000000000064e644	b	0x64e658
000000000064e648	ldr	w1, [sp, #0x16c]
000000000064e64c	sub	x0, x29, #0xb8
000000000064e650	mov	w2, #0x0
000000000064e654	bl	__ZN5ccSet6SetMemEib
000000000064e658	ldr	w1, [sp, #0x16c]
000000000064e65c	sub	x0, x29, #0xb8
000000000064e660	bl	__ZNK5ccSet7NextMemEi
000000000064e664	b	0x64e594
000000000064e668	adrp	x1, 711 ; 0x915000
000000000064e66c	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000064e670	mov	x0, x19
000000000064e674	add	sp, sp, #0x230
000000000064e678	ldp	x29, x30, [sp, #0x50]
000000000064e67c	ldp	x20, x19, [sp, #0x40]
000000000064e680	ldp	x22, x21, [sp, #0x30]
000000000064e684	ldp	x24, x23, [sp, #0x20]
000000000064e688	ldp	x26, x25, [sp, #0x10]
000000000064e68c	ldp	x28, x27, [sp], #0x60
000000000064e690	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000064e694	ldur	w8, [x29, #-0x68]
000000000064e698	cmn	w8, #0x1
000000000064e69c	b.eq	0x64e7f0
000000000064e6a0	ldr	x8, [x23]
000000000064e6a4	ldr	x8, [x8, #0x20]
000000000064e6a8	mov	x0, x23
000000000064e6ac	blr	x8
000000000064e6b0	mov	x26, x0
000000000064e6b4	ldur	w1, [x29, #-0x5c]
000000000064e6b8	ldr	x8, [x0]
000000000064e6bc	ldr	x8, [x8, #0x198]
000000000064e6c0	blr	x8
000000000064e6c4	add	x8, sp, #0x110
000000000064e6c8	sub	x1, x29, #0x5c
000000000064e6cc	mov	x0, x26
000000000064e6d0	bl	__Z10ccAlpha_AARK10ccMoleculeRKi
000000000064e6d4	sub	x1, x29, #0x5c
000000000064e6d8	mov	x0, x26
000000000064e6dc	bl	__Z23ccSumOfBondOrdersToAtomRK10ccMoleculeRKi
000000000064e6e0	ldur	w0, [x29, #-0x64]
000000000064e6e4	tbz	w0, #0x1f, 0x64e6f4
000000000064e6e8	sub	x0, x29, #0xb8
000000000064e6ec	bl	__ZNK5ccSet14CountTotalBitsEv
000000000064e6f0	stur	w0, [x29, #-0x64]
000000000064e6f4	cmp	w0, #0x1
000000000064e6f8	b.ne	0x64e7c0
000000000064e6fc	ldr	w20, [x24, #0x8]
000000000064e700	mov	x28, x20
000000000064e704	cmp	w20, #0x1e
000000000064e708	b.ne	0x64e768
000000000064e70c	add	x8, sp, #0x60
000000000064e710	mov	x0, x26
000000000064e714	mov	w1, #0x6
000000000064e718	mov	w2, #0x0
000000000064e71c	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
000000000064e720	add	x8, sp, #0xb8
000000000064e724	add	x0, sp, #0x110
000000000064e728	add	x1, sp, #0x60
000000000064e72c	bl	__ZNK5ccSetanERKS_
000000000064e730	ldr	w0, [sp, #0x10c]
000000000064e734	tbz	w0, #0x1f, 0x64e744
000000000064e738	add	x0, sp, #0xb8
000000000064e73c	bl	__ZNK5ccSet14CountTotalBitsEv
000000000064e740	str	w0, [sp, #0x10c]
000000000064e744	cbnz	w0, 0x64e7b0
000000000064e748	ldr	w0, [x27, #0x64]
000000000064e74c	tbz	w0, #0x1f, 0x64e75c
000000000064e750	mov	x0, x25
000000000064e754	bl	__ZNK5ccSet14CountTotalBitsEv
000000000064e758	str	w0, [x27, #0x64]
000000000064e75c	cmp	w0, #0x2
000000000064e760	b.eq	0x64e7b0
000000000064e764	ldr	w28, [x24, #0x8]
000000000064e768	cmp	w28, #0x3a
000000000064e76c	b.ne	0x64e830
000000000064e770	sub	x0, x29, #0xb8
000000000064e774	mov	w1, #-0x1
000000000064e778	bl	__ZNK5ccSet7NextMemEi
000000000064e77c	str	w0, [sp, #0x4]
000000000064e780	add	x8, sp, #0x8
000000000064e784	add	x1, sp, #0x4
000000000064e788	mov	x0, x26
000000000064e78c	bl	__Z10ccAlpha_AARK10ccMoleculeRKi
000000000064e790	add	x0, sp, #0x8
000000000064e794	add	x1, sp, #0x170
000000000064e798	bl	__ZNK5ccSet10IntersectsERKS_
000000000064e79c	cbz	w0, 0x64e830
000000000064e7a0	add	x0, sp, #0x8
000000000064e7a4	bl	__ZN5ccSetD1Ev
000000000064e7a8	cmp	w20, #0x1e
000000000064e7ac	b.ne	0x64e7c0
000000000064e7b0	add	x0, sp, #0xb8
000000000064e7b4	bl	__ZN5ccSetD1Ev
000000000064e7b8	add	x0, sp, #0x60
000000000064e7bc	bl	__ZN5ccSetD1Ev
000000000064e7c0	ldr	x8, [x24]
000000000064e7c4	ldr	x9, [x8, #0xe8]
000000000064e7c8	mov	x8, x19
000000000064e7cc	mov	x0, x24
000000000064e7d0	mov	x1, x23
000000000064e7d4	mov	x2, x22
000000000064e7d8	mov	x3, x21
000000000064e7dc	ldr	w4, [sp]
000000000064e7e0	blr	x9
000000000064e7e4	add	x0, sp, #0x110
000000000064e7e8	bl	__ZN5ccSetD1Ev
000000000064e7ec	b	0x64e800
000000000064e7f0	adrp	x1, 711 ; 0x915000
000000000064e7f4	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000064e7f8	mov	x0, x19
000000000064e7fc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000064e800	add	x0, sp, #0x170
000000000064e804	bl	__ZN5ccSetD1Ev
000000000064e808	sub	x0, x29, #0xb8
000000000064e80c	bl	__ZN5ccSetD1Ev
000000000064e810	add	sp, sp, #0x230
000000000064e814	ldp	x29, x30, [sp, #0x50]
000000000064e818	ldp	x20, x19, [sp, #0x40]
000000000064e81c	ldp	x22, x21, [sp, #0x30]
000000000064e820	ldp	x24, x23, [sp, #0x20]
000000000064e824	ldp	x26, x25, [sp, #0x10]
000000000064e828	ldp	x28, x27, [sp], #0x60
000000000064e82c	ret
000000000064e830	add	x1, sp, #0x110
000000000064e834	mov	x0, x25
000000000064e838	bl	__ZNK5ccSet8ContainsERKS_
000000000064e83c	cbz	w0, 0x64e864
000000000064e840	mov	x0, x26
000000000064e844	bl	__ZNK10ccMolecule14GetValenceInfoEv
000000000064e848	ldursw	x8, [x29, #-0x5c]
000000000064e84c	ldr	x9, [x0, #0x60]
000000000064e850	ldrb	w8, [x9, x8]
000000000064e854	and	w9, w8, #0xf
000000000064e858	cmn	w9, w8, lsr #4
000000000064e85c	cset	w25, eq
000000000064e860	b	0x64e868
000000000064e864	mov	w25, #0x0
000000000064e868	cmp	w28, #0x3a
000000000064e86c	b.ne	0x64e878
000000000064e870	add	x0, sp, #0x8
000000000064e874	bl	__ZN5ccSetD1Ev
000000000064e878	cmp	w20, #0x1e
000000000064e87c	b.ne	0x64e898
000000000064e880	add	x0, sp, #0xb8
000000000064e884	bl	__ZN5ccSetD1Ev
000000000064e888	add	x0, sp, #0x60
000000000064e88c	bl	__ZN5ccSetD1Ev
000000000064e890	tbz	w25, #0x0, 0x64e7c0
000000000064e894	b	0x64e89c
; ... (truncated 49 instructions)
```

### `SNFGAcid::IsMixedFunctionalAnalog(ccMolecule const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&, bool&) const`

- **符号原名**：`__ZNK8SNFGAcid23IsMixedFunctionalAnalogERK10ccMoleculeRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEERb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：246 行

```asm
000000000065a568	sub	sp, sp, #0x180
000000000065a56c	stp	x28, x27, [sp, #0x130]
000000000065a570	stp	x24, x23, [sp, #0x140]
000000000065a574	stp	x22, x21, [sp, #0x150]
000000000065a578	stp	x20, x19, [sp, #0x160]
000000000065a57c	stp	x29, x30, [sp, #0x170]
000000000065a580	add	x29, sp, #0x170
000000000065a584	mov	x19, x3
000000000065a588	mov	x21, x2
000000000065a58c	mov	x20, x1
000000000065a590	ldr	x8, [x2]
000000000065a594	ldr	w22, [x8, #0x8]
000000000065a598	ldr	x8, [x1]
000000000065a59c	ldr	x8, [x8, #0x198]
000000000065a5a0	mov	x0, x1
000000000065a5a4	mov	x1, x22
000000000065a5a8	blr	x8
000000000065a5ac	ldr	w23, [x0, #0x14]
000000000065a5b0	ldr	x8, [x21]
000000000065a5b4	add	x1, x8, #0x10
000000000065a5b8	sub	x0, x29, #0xa0
000000000065a5bc	bl	__ZN5ccSetC1ERKS_
000000000065a5c0	sub	x0, x29, #0xa0
000000000065a5c4	mov	x1, x22
000000000065a5c8	mov	w2, #0x0
000000000065a5cc	bl	__ZN5ccSet6SetMemEib
000000000065a5d0	add	x8, sp, #0xb0
000000000065a5d4	stp	xzr, xzr, [sp, #0xb8]
000000000065a5d8	add	x8, x8, #0x8
000000000065a5dc	str	x8, [sp, #0xb0]
000000000065a5e0	bl	__Z13GetHalogenSetv
000000000065a5e4	mov	x21, x0
000000000065a5e8	strb	wzr, [x19]
000000000065a5ec	cmp	w23, #0x6
000000000065a5f0	b.ne	0x65a6d4
000000000065a5f4	sub	x0, x29, #0xa0
000000000065a5f8	mov	w1, #-0x1
000000000065a5fc	bl	__ZNK5ccSet7NextMemEi
000000000065a600	mov	x1, x0
000000000065a604	mov	w23, #0x0
000000000065a608	stur	w1, [x29, #-0xa4]
000000000065a60c	cmn	w1, #0x1
000000000065a610	b.eq	0x65a6d8
000000000065a614	ldr	x8, [x20]
000000000065a618	ldr	x8, [x8, #0x198]
000000000065a61c	mov	x0, x20
000000000065a620	blr	x8
000000000065a624	ldr	w8, [x0, #0x14]
000000000065a628	cmp	w8, #0x7
000000000065a62c	b.ne	0x65a6c0
000000000065a630	add	x8, sp, #0x58
000000000065a634	sub	x1, x29, #0xa4
000000000065a638	mov	x0, x20
000000000065a63c	bl	__Z10ccAlpha_AARK10ccMoleculeRKi
000000000065a640	mov	x8, sp
000000000065a644	add	x0, sp, #0x58
000000000065a648	sub	x1, x29, #0xa0
000000000065a64c	bl	__ZNK5ccSetmiERKS_
000000000065a650	mov	x0, sp
000000000065a654	mov	x1, x22
000000000065a658	mov	w2, #0x0
000000000065a65c	bl	__ZN5ccSet6SetMemEib
000000000065a660	ldr	w8, [sp, #0x50]
000000000065a664	cmn	w8, #0x1
000000000065a668	b.eq	0x65a6b0
000000000065a66c	add	x0, sp, #0x58
000000000065a670	mov	x1, x22
000000000065a674	bl	__ZNK5ccSet5IsMemEi
000000000065a678	cbz	w0, 0x65a6ac
000000000065a67c	ldur	w2, [x29, #-0xa4]
000000000065a680	mov	x0, x20
000000000065a684	mov	x1, x22
000000000065a688	bl	__Z10ccFindBondRK10ccMoleculeii
000000000065a68c	mov	x1, x0
000000000065a690	ldr	x8, [x20]
000000000065a694	ldr	x8, [x8, #0x1a8]
000000000065a698	mov	x0, x20
000000000065a69c	blr	x8
000000000065a6a0	ldr	w8, [x0, #0x1c]
000000000065a6a4	cmp	w8, #0x1
000000000065a6a8	b.eq	0x65a6b0
000000000065a6ac	mov	w23, #0x1
000000000065a6b0	mov	x0, sp
000000000065a6b4	bl	__ZN5ccSetD1Ev
000000000065a6b8	add	x0, sp, #0x58
000000000065a6bc	bl	__ZN5ccSetD1Ev
000000000065a6c0	ldur	w1, [x29, #-0xa4]
000000000065a6c4	sub	x0, x29, #0xa0
000000000065a6c8	bl	__ZNK5ccSet7NextMemEi
000000000065a6cc	mov	x1, x0
000000000065a6d0	b	0x65a608
000000000065a6d4	mov	w23, #0x1
000000000065a6d8	sub	x0, x29, #0xa0
000000000065a6dc	mov	w1, #-0x1
000000000065a6e0	bl	__ZNK5ccSet7NextMemEi
000000000065a6e4	mov	x1, x0
000000000065a6e8	mov	x24, sp
000000000065a6ec	adrp	x22, 842 ; 0x9a4000
000000000065a6f0	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000065a6f4	stur	w1, [x29, #-0xa4]
000000000065a6f8	cmn	w1, #0x1
000000000065a6fc	b.eq	0x65a770
000000000065a700	ldr	x8, [x20]
000000000065a704	ldr	x8, [x8, #0x198]
000000000065a708	mov	x0, x20
000000000065a70c	blr	x8
000000000065a710	ldr	w1, [x0, #0x14]
000000000065a714	str	w1, [sp]
000000000065a718	cmp	w1, #0x7
000000000065a71c	cset	w8, ne
000000000065a720	orr	w8, w8, w23
000000000065a724	tbz	w8, #0x0, 0x65a75c
000000000065a728	mov	x0, x21
000000000065a72c	bl	__ZNK5ccSet5IsMemEi
000000000065a730	tbnz	w0, #0x0, 0x65a75c
000000000065a734	str	x24, [sp, #0x58]
000000000065a738	add	x0, sp, #0xb0
000000000065a73c	mov	x1, sp
000000000065a740	add	x3, sp, #0x58
000000000065a744	sub	x4, x29, #0x48
000000000065a748	mov	x2, x22
000000000065a74c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000065a750	ldr	w8, [x0, #0x20]
000000000065a754	add	w8, w8, #0x1
000000000065a758	str	w8, [x0, #0x20]
000000000065a75c	ldur	w1, [x29, #-0xa4]
000000000065a760	sub	x0, x29, #0xa0
000000000065a764	bl	__ZNK5ccSet7NextMemEi
000000000065a768	mov	x1, x0
000000000065a76c	b	0x65a6f4
000000000065a770	ldr	x8, [sp, #0xc0]
000000000065a774	cbz	x8, 0x65a7a4
000000000065a778	cmp	x8, #0x1
000000000065a77c	b.ne	0x65a7ac
000000000065a780	bl	__Z15GetChalcogenSetv
000000000065a784	ldr	x8, [sp, #0xb0]
000000000065a788	ldr	w1, [x8, #0x1c]
000000000065a78c	bl	__ZNK5ccSet5IsMemEi
000000000065a790	cbz	w0, 0x65a7ac
000000000065a794	ldr	x8, [sp, #0xb0]
000000000065a798	ldr	w8, [x8, #0x20]
000000000065a79c	cmp	w8, #0x1
000000000065a7a0	b.ne	0x65a7ac
000000000065a7a4	mov	w20, #0x0
000000000065a7a8	b	0x65a898
000000000065a7ac	mov	w8, #0x8
000000000065a7b0	str	w8, [sp]
000000000065a7b4	mov	x21, sp
000000000065a7b8	str	x21, [sp, #0x58]
000000000065a7bc	adrp	x2, 842 ; 0x9a4000
000000000065a7c0	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000065a7c4	add	x0, sp, #0xb0
000000000065a7c8	mov	x1, sp
000000000065a7cc	add	x3, sp, #0x58
000000000065a7d0	sub	x4, x29, #0x48
000000000065a7d4	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000065a7d8	ldr	w20, [x0, #0x20]
000000000065a7dc	mov	w8, #0x10
000000000065a7e0	str	w8, [sp]
000000000065a7e4	str	x21, [sp, #0x58]
000000000065a7e8	adrp	x2, 842 ; 0x9a4000
000000000065a7ec	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000065a7f0	add	x0, sp, #0xb0
000000000065a7f4	mov	x1, sp
000000000065a7f8	add	x3, sp, #0x58
000000000065a7fc	sub	x4, x29, #0x48
000000000065a800	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000065a804	ldr	w21, [x0, #0x20]
000000000065a808	mov	w8, #0x22
000000000065a80c	str	w8, [sp]
000000000065a810	mov	x23, sp
000000000065a814	str	x23, [sp, #0x58]
000000000065a818	adrp	x2, 842 ; 0x9a4000
000000000065a81c	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000065a820	add	x0, sp, #0xb0
000000000065a824	mov	x1, sp
000000000065a828	add	x3, sp, #0x58
000000000065a82c	sub	x4, x29, #0x48
000000000065a830	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000065a834	ldr	w22, [x0, #0x20]
000000000065a838	mov	w8, #0x34
000000000065a83c	str	w8, [sp]
000000000065a840	str	x23, [sp, #0x58]
000000000065a844	adrp	x2, 842 ; 0x9a4000
000000000065a848	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000065a84c	add	x0, sp, #0xb0
000000000065a850	mov	x1, sp
000000000065a854	add	x3, sp, #0x58
000000000065a858	sub	x4, x29, #0x48
000000000065a85c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000065a860	cmp	w20, #0x0
000000000065a864	cset	w8, gt
000000000065a868	mov	w20, #0x1
000000000065a86c	cinc	w9, w20, gt
000000000065a870	cmp	w21, #0x0
000000000065a874	csel	w8, w9, w8, gt
000000000065a878	cmp	w22, #0x0
000000000065a87c	cinc	w8, w8, gt
000000000065a880	ldr	w9, [x0, #0x20]
000000000065a884	cmp	w9, #0x0
000000000065a888	cinc	w8, w8, gt
000000000065a88c	cmp	w8, #0x1
000000000065a890	cset	w8, hi
000000000065a894	strb	w8, [x19]
000000000065a898	ldr	x1, [sp, #0xb8]
000000000065a89c	add	x0, sp, #0xb0
000000000065a8a0	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000065a8a4	sub	x0, x29, #0xa0
000000000065a8a8	bl	__ZN5ccSetD1Ev
000000000065a8ac	mov	x0, x20
000000000065a8b0	ldp	x29, x30, [sp, #0x170]
000000000065a8b4	ldp	x20, x19, [sp, #0x160]
000000000065a8b8	ldp	x22, x21, [sp, #0x150]
000000000065a8bc	ldp	x24, x23, [sp, #0x140]
000000000065a8c0	ldp	x28, x27, [sp, #0x130]
000000000065a8c4	add	sp, sp, #0x180
000000000065a8c8	ret
000000000065a8cc	b	0x65a920
000000000065a8d0	b	0x65a920
000000000065a8d4	b	0x65a920
000000000065a8d8	b	0x65a920
000000000065a8dc	b	0x65a920
000000000065a8e0	b	0x65a920
000000000065a8e4	mov	x19, x0
000000000065a8e8	b	0x65a930
000000000065a8ec	b	0x65a920
000000000065a8f0	mov	x19, x0
000000000065a8f4	b	0x65a910
000000000065a8f8	b	0x65a920
000000000065a8fc	b	0x65a920
000000000065a900	b	0x65a920
000000000065a904	mov	x19, x0
000000000065a908	mov	x0, sp
000000000065a90c	bl	__ZN5ccSetD1Ev
000000000065a910	add	x0, sp, #0x58
000000000065a914	bl	__ZN5ccSetD1Ev
000000000065a918	b	0x65a924
000000000065a91c	b	0x65a920
000000000065a920	mov	x19, x0
000000000065a924	ldr	x1, [sp, #0xb8]
000000000065a928	add	x0, sp, #0xb0
000000000065a92c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000065a930	sub	x0, x29, #0xa0
000000000065a934	bl	__ZN5ccSetD1Ev
000000000065a938	mov	x0, x19
000000000065a93c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNFGAcid::GetRankedMatches(ccMolecule const&, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>> const&) const`

- **符号原名**：`__ZNK8SNFGAcid16GetRankedMatchesERK10ccMoleculeRKNSt3__16vectorI12SNQueryMatchNS3_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：186 行

```asm
0000000000644190	sub	sp, sp, #0x160
0000000000644194	stp	x28, x27, [sp, #0x110]
0000000000644198	stp	x24, x23, [sp, #0x120]
000000000064419c	stp	x22, x21, [sp, #0x130]
00000000006441a0	stp	x20, x19, [sp, #0x140]
00000000006441a4	stp	x29, x30, [sp, #0x150]
00000000006441a8	add	x29, sp, #0x150
00000000006441ac	mov	x20, x2
00000000006441b0	mov	x19, x8
00000000006441b4	stp	xzr, xzr, [x8]
00000000006441b8	str	xzr, [x8, #0x10]
00000000006441bc	ldp	x8, x9, [x2]
00000000006441c0	sub	x10, x9, x8
00000000006441c4	asr	x10, x10, #7
00000000006441c8	mov	x11, #-0x5555555555555556
00000000006441cc	movk	x11, #0xaaab
00000000006441d0	mul	x10, x10, x11
00000000006441d4	cmp	x10, #0x1
00000000006441d8	b.hi	0x6441ec
00000000006441dc	mov	x0, x19
00000000006441e0	mov	x1, x20
00000000006441e4	bl	__ZNSt3__16vectorINS0_I12SNQueryMatchNS_9allocatorIS1_EEEENS2_IS4_EEE21__push_back_slow_pathIRKS4_EEvOT_
00000000006441e8	b	0x6443ec
00000000006441ec	stp	xzr, xzr, [x29, #-0x60]
00000000006441f0	stur	xzr, [x29, #-0x50]
00000000006441f4	cmp	x8, x9
00000000006441f8	b.eq	0x6442b8
00000000006441fc	mov	x21, x1
0000000000644200	add	x9, sp, #0x8
0000000000644204	add	x22, x9, #0x90
0000000000644208	add	x23, x8, #0x10
000000000064420c	sub	x4, x23, #0x10
0000000000644210	ldur	w2, [x23, #-0x4]
0000000000644214	add	x0, sp, #0x8
0000000000644218	mov	x1, x21
000000000064421c	mov	x3, x23
0000000000644220	mov	w5, #0x1
0000000000644224	bl	__ZN10AcidRankerC2ERK10ccMoleculeiRK5ccSetPK12SNQueryMatchb
0000000000644228	ldp	x24, x8, [x29, #-0x58]
000000000064422c	cmp	x24, x8
0000000000644230	b.hs	0x644288
0000000000644234	ldur	q0, [sp, #0x8]
0000000000644238	str	q0, [x24]
000000000064423c	ldur	q0, [sp, #0x18]
0000000000644240	ldur	q1, [sp, #0x28]
0000000000644244	ldur	q2, [sp, #0x38]
0000000000644248	ldur	q3, [sp, #0x48]
000000000064424c	stp	q2, q3, [x24, #0x30]
0000000000644250	stp	q0, q1, [x24, #0x10]
0000000000644254	ldur	q0, [sp, #0x58]
0000000000644258	ldur	q1, [sp, #0x68]
000000000064425c	ldur	q2, [sp, #0x78]
0000000000644260	ldur	q3, [sp, #0x84]
0000000000644264	stur	q3, [x24, #0x7c]
0000000000644268	stp	q1, q2, [x24, #0x60]
000000000064426c	str	q0, [x24, #0x50]
0000000000644270	add	x0, x24, #0x90
0000000000644274	mov	x1, x22
0000000000644278	bl	__ZN5ccSetC1ERKS_
000000000064427c	add	x8, x24, #0xe8
0000000000644280	stur	x8, [x29, #-0x58]
0000000000644284	b	0x644294
0000000000644288	sub	x0, x29, #0x60
000000000064428c	add	x1, sp, #0x8
0000000000644290	bl	__ZNSt3__16vectorI10AcidRankerNS_9allocatorIS1_EEE21__push_back_slow_pathIS1_EEvOT_
0000000000644294	mov	x0, x22
0000000000644298	bl	__ZN5ccSetD1Ev
000000000064429c	ldr	x8, [x20, #0x8]
00000000006442a0	add	x9, x23, #0x170
00000000006442a4	add	x23, x23, #0x180
00000000006442a8	cmp	x9, x8
00000000006442ac	b.ne	0x64420c
00000000006442b0	ldp	x0, x1, [x29, #-0x60]
00000000006442b4	b	0x6442c0
00000000006442b8	mov	x1, #0x0
00000000006442bc	mov	x0, #0x0
00000000006442c0	subs	x8, x1, x0
00000000006442c4	asr	x8, x8, #3
00000000006442c8	mov	x9, #0xc235
00000000006442cc	movk	x9, #0x4f72, lsl #16
00000000006442d0	movk	x9, #0x2c23, lsl #32
00000000006442d4	movk	x9, #0x34f7, lsl #48
00000000006442d8	mul	x8, x8, x9
00000000006442dc	clz	x8, x8
00000000006442e0	mov	w9, #0x7e
00000000006442e4	sub	x8, x9, x8, lsl #1
00000000006442e8	cmp	x1, x0
00000000006442ec	csel	x3, xzr, x8, eq
00000000006442f0	sub	x2, x29, #0x48
00000000006442f4	mov	w4, #0x1
00000000006442f8	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERNS_6__lessIvvEEP10AcidRankerLb0EEEvT1_S7_T0_NS_15iterator_traitsIS7_E15difference_typeEb
00000000006442fc	stp	xzr, xzr, [sp, #0x8]
0000000000644300	str	xzr, [sp, #0x18]
0000000000644304	ldp	x20, x8, [x29, #-0x60]
0000000000644308	cmp	x20, x8
000000000064430c	b.eq	0x6443c0
0000000000644310	ldur	x8, [x29, #-0x60]
0000000000644314	cmp	x20, x8
0000000000644318	b.eq	0x644388
000000000064431c	sub	x0, x20, #0xe8
0000000000644320	mov	x1, x20
0000000000644324	bl	__ZNK10AcidRankerltERKS_
0000000000644328	cbz	w0, 0x644388
000000000064432c	ldp	x8, x9, [x19, #0x8]
0000000000644330	cmp	x8, x9
0000000000644334	b.eq	0x644348
0000000000644338	add	x1, sp, #0x8
000000000064433c	mov	x0, x19
0000000000644340	bl	__ZNSt3__16vectorINS0_I12SNQueryMatchNS_9allocatorIS1_EEEENS2_IS4_EEE22__construct_one_at_endB8ue170006IJRKS4_EEEvDpOT_
0000000000644344	b	0x644354
0000000000644348	add	x1, sp, #0x8
000000000064434c	mov	x0, x19
0000000000644350	bl	__ZNSt3__16vectorINS0_I12SNQueryMatchNS_9allocatorIS1_EEEENS2_IS4_EEE21__push_back_slow_pathIRKS4_EEvOT_
0000000000644354	ldp	x22, x8, [sp, #0x8]
0000000000644358	cmp	x8, x22
000000000064435c	b.eq	0x644384
0000000000644360	sub	x21, x8, #0x180
0000000000644364	ldr	x8, [x21]
0000000000644368	ldr	x8, [x8]
000000000064436c	mov	x0, x21
0000000000644370	blr	x8
0000000000644374	sub	x8, x21, #0x180
0000000000644378	cmp	x21, x22
000000000064437c	mov	x21, x8
0000000000644380	b.ne	0x644364
0000000000644384	str	x22, [sp, #0x10]
0000000000644388	ldr	x1, [x20, #0x10]
000000000064438c	add	x0, sp, #0x8
0000000000644390	bl	__ZNSt3__16vectorI12SNQueryMatchNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
0000000000644394	add	x20, x20, #0xe8
0000000000644398	ldur	x8, [x29, #-0x58]
000000000064439c	cmp	x20, x8
00000000006443a0	b.ne	0x644310
00000000006443a4	ldp	x8, x9, [x19, #0x8]
00000000006443a8	cmp	x8, x9
00000000006443ac	b.eq	0x6443c0
00000000006443b0	add	x1, sp, #0x8
00000000006443b4	mov	x0, x19
00000000006443b8	bl	__ZNSt3__16vectorINS0_I12SNQueryMatchNS_9allocatorIS1_EEEENS2_IS4_EEE22__construct_one_at_endB8ue170006IJRKS4_EEEvDpOT_
00000000006443bc	b	0x6443cc
00000000006443c0	add	x1, sp, #0x8
00000000006443c4	mov	x0, x19
00000000006443c8	bl	__ZNSt3__16vectorINS0_I12SNQueryMatchNS_9allocatorIS1_EEEENS2_IS4_EEE21__push_back_slow_pathIRKS4_EEvOT_
00000000006443cc	add	x8, sp, #0x8
00000000006443d0	stur	x8, [x29, #-0x48]
00000000006443d4	sub	x0, x29, #0x48
00000000006443d8	bl	__ZNSt3__16vectorI12SNQueryMatchNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000006443dc	sub	x8, x29, #0x60
00000000006443e0	str	x8, [sp, #0x8]
00000000006443e4	add	x0, sp, #0x8
00000000006443e8	bl	__ZNSt3__16vectorI10AcidRankerNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000006443ec	ldp	x29, x30, [sp, #0x150]
00000000006443f0	ldp	x20, x19, [sp, #0x140]
00000000006443f4	ldp	x22, x21, [sp, #0x130]
00000000006443f8	ldp	x24, x23, [sp, #0x120]
00000000006443fc	ldp	x28, x27, [sp, #0x110]
0000000000644400	add	sp, sp, #0x160
0000000000644404	ret
0000000000644408	b	0x644440
000000000064440c	b	0x644438
0000000000644410	mov	x20, x0
0000000000644414	b	0x644464
0000000000644418	mov	x20, x0
000000000064441c	b	0x644428
0000000000644420	mov	x20, x0
0000000000644424	stur	x24, [x29, #-0x58]
0000000000644428	mov	x0, x22
000000000064442c	bl	__ZN5ccSetD1Ev
0000000000644430	b	0x644454
0000000000644434	b	0x644440
0000000000644438	mov	x20, x0
000000000064443c	b	0x644454
0000000000644440	mov	x20, x0
0000000000644444	add	x8, sp, #0x8
0000000000644448	stur	x8, [x29, #-0x48]
000000000064444c	sub	x0, x29, #0x48
0000000000644450	bl	__ZNSt3__16vectorI12SNQueryMatchNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000644454	sub	x8, x29, #0x60
0000000000644458	str	x8, [sp, #0x8]
000000000064445c	add	x0, sp, #0x8
0000000000644460	bl	__ZNSt3__16vectorI10AcidRankerNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000644464	str	x19, [sp, #0x8]
0000000000644468	add	x0, sp, #0x8
000000000064446c	bl	__ZNSt3__16vectorINS0_I12SNQueryMatchNS_9allocatorIS1_EEEENS2_IS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000644470	mov	x0, x20
0000000000644474	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNFGAcid::IsFunctionalAnalog(ccMolecule const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const`

- **符号原名**：`__ZNK8SNFGAcid18IsFunctionalAnalogERK10ccMoleculeRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：147 行

```asm
000000000065a31c	sub	sp, sp, #0x170
000000000065a320	stp	x22, x21, [sp, #0x140]
000000000065a324	stp	x20, x19, [sp, #0x150]
000000000065a328	stp	x29, x30, [sp, #0x160]
000000000065a32c	add	x29, sp, #0x160
000000000065a330	mov	x19, x1
000000000065a334	ldr	x21, [x2]
000000000065a338	ldr	w1, [x21, #0x8]
000000000065a33c	ldr	x8, [x19]
000000000065a340	ldr	x8, [x8, #0x198]
000000000065a344	mov	x0, x19
000000000065a348	blr	x8
000000000065a34c	ldr	w20, [x21, #0x8]
000000000065a350	add	x1, x21, #0x10
000000000065a354	sub	x0, x29, #0x78
000000000065a358	bl	__ZN5ccSetC1ERKS_
000000000065a35c	mov	x0, sp
000000000065a360	sub	x3, x29, #0x78
000000000065a364	mov	x1, x19
000000000065a368	mov	x2, x20
000000000065a36c	mov	x4, #0x0
000000000065a370	mov	w5, #0x1
000000000065a374	bl	__ZN10AcidRankerC2ERK10ccMoleculeiRK5ccSetPK12SNQueryMatchb
000000000065a378	ldr	w8, [sp, #0x60]
000000000065a37c	ldr	w9, [sp, #0x80]
000000000065a380	cmp	w8, w9
000000000065a384	b.gt	0x65a3a8
000000000065a388	ldr	w8, [sp, #0x64]
000000000065a38c	ldr	w9, [sp, #0x84]
000000000065a390	cmp	w8, w9
000000000065a394	b.gt	0x65a3a8
000000000065a398	ldr	w8, [sp, #0x68]
000000000065a39c	ldr	w9, [sp, #0x88]
000000000065a3a0	cmp	w8, w9
000000000065a3a4	b.le	0x65a3d8
000000000065a3a8	mov	w19, #0x1
000000000065a3ac	mov	x8, sp
000000000065a3b0	add	x0, x8, #0x90
000000000065a3b4	bl	__ZN5ccSetD1Ev
000000000065a3b8	sub	x0, x29, #0x78
000000000065a3bc	bl	__ZN5ccSetD1Ev
000000000065a3c0	mov	x0, x19
000000000065a3c4	ldp	x29, x30, [sp, #0x160]
000000000065a3c8	ldp	x20, x19, [sp, #0x150]
000000000065a3cc	ldp	x22, x21, [sp, #0x140]
000000000065a3d0	add	sp, sp, #0x170
000000000065a3d4	ret
000000000065a3d8	ldr	w8, [sp, #0x34]
000000000065a3dc	ldr	w9, [sp, #0x70]
000000000065a3e0	mov	w19, #0x1
000000000065a3e4	cmp	w8, w9
000000000065a3e8	b.gt	0x65a3ac
000000000065a3ec	ldr	w8, [sp, #0x4c]
000000000065a3f0	cmp	w8, #0x0
000000000065a3f4	b.gt	0x65a3ac
000000000065a3f8	ldr	w8, [sp, #0x50]
000000000065a3fc	cmp	w8, #0x0
000000000065a400	b.gt	0x65a3ac
000000000065a404	ldr	w8, [sp, #0x44]
000000000065a408	cmp	w8, #0x1
000000000065a40c	b.lt	0x65a45c
000000000065a410	mov	x8, sp
000000000065a414	add	x9, x8, #0x30
000000000065a418	add	x8, x8, #0x38
000000000065a41c	ldur	d0, [sp, #0x24]
000000000065a420	ld1.s	{ v0 }[2], [x9]
000000000065a424	ld1.s	{ v0 }[3], [x8]
000000000065a428	cmgt.4s	v0, v0, #0
000000000065a42c	xtn.4h	v0, v0
000000000065a430	umaxv.4h	h0, v0
000000000065a434	fmov	w8, s0
000000000065a438	mov	w19, #0x1
000000000065a43c	tbnz	w8, #0x0, 0x65a3ac
000000000065a440	ldr	w8, [sp, #0x3c]
000000000065a444	cmp	w8, #0x0
000000000065a448	b.gt	0x65a3ac
000000000065a44c	ldr	w8, [sp, #0x40]
000000000065a450	cmp	w8, #0x0
000000000065a454	b.le	0x65a494
000000000065a458	b	0x65a3ac
000000000065a45c	ldr	w8, [sp, #0x38]
000000000065a460	cmp	w8, #0x1
000000000065a464	b.lt	0x65a494
000000000065a468	ldr	w8, [sp, #0x28]
000000000065a46c	mov	w19, #0x1
000000000065a470	cmp	w8, #0x0
000000000065a474	b.gt	0x65a3ac
000000000065a478	ldr	w8, [sp, #0x24]
000000000065a47c	cmp	w8, #0x0
000000000065a480	b.gt	0x65a3ac
000000000065a484	ldr	w8, [sp, #0x30]
000000000065a488	cmp	w8, #0x0
000000000065a48c	b.le	0x65a498
000000000065a490	b	0x65a3ac
000000000065a494	mov	w19, #0x0
000000000065a498	ldr	w8, [sp, #0x3c]
000000000065a49c	cmp	w8, #0x1
000000000065a4a0	b.lt	0x65a4c4
000000000065a4a4	ldp	w9, w8, [sp, #0x24]
000000000065a4a8	cmp	w8, #0x0
000000000065a4ac	ccmp	w9, #0x0, #0x0, le
000000000065a4b0	ldr	w8, [sp, #0x30]
000000000065a4b4	ccmp	w8, #0x0, #0x0, le
000000000065a4b8	cset	w8, gt
000000000065a4bc	orr	w8, w8, w19
000000000065a4c0	tbnz	w8, #0x0, 0x65a3a8
000000000065a4c4	ldr	w8, [sp, #0x48]
000000000065a4c8	cmp	w8, #0x1
000000000065a4cc	b.lt	0x65a4ec
000000000065a4d0	ldur	w0, [x29, #-0x24]
000000000065a4d4	tbz	w0, #0x1f, 0x65a4e4
000000000065a4d8	sub	x0, x29, #0x78
000000000065a4dc	bl	__ZNK5ccSet14CountTotalBitsEv
000000000065a4e0	stur	w0, [x29, #-0x24]
000000000065a4e4	cmp	w0, #0x0
000000000065a4e8	b.gt	0x65a3a8
000000000065a4ec	ldr	w8, [sp, #0x40]
000000000065a4f0	ldr	w9, [sp, #0x78]
000000000065a4f4	cmp	w8, w9
000000000065a4f8	b.le	0x65a538
000000000065a4fc	mov	x8, sp
000000000065a500	add	x9, x8, #0x30
000000000065a504	ldur	d0, [sp, #0x24]
000000000065a508	add	x8, x8, #0x38
000000000065a50c	ld1.s	{ v0 }[2], [x9]
000000000065a510	ld1.s	{ v0 }[3], [x8]
000000000065a514	cmgt.4s	v0, v0, #0
000000000065a518	xtn.4h	v0, v0
000000000065a51c	umaxv.4h	h0, v0
000000000065a520	fmov	w8, s0
000000000065a524	mov	w19, #0x1
000000000065a528	tbnz	w8, #0x0, 0x65a3ac
000000000065a52c	ldr	w8, [sp, #0x3c]
000000000065a530	cmp	w8, #0x0
000000000065a534	b.gt	0x65a3ac
000000000065a538	mov	w19, #0x0
000000000065a53c	b	0x65a3ac
000000000065a540	mov	x19, x0
000000000065a544	mov	x8, sp
000000000065a548	add	x0, x8, #0x90
000000000065a54c	bl	__ZN5ccSetD1Ev
000000000065a550	b	0x65a558
000000000065a554	mov	x19, x0
000000000065a558	sub	x0, x29, #0x78
000000000065a55c	bl	__ZN5ccSetD1Ev
000000000065a560	mov	x0, x19
000000000065a564	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNFGAcid::UsesBaseChains(SNNamedObject const&, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>> const&) const`

- **符号原名**：`__ZNK8SNFGAcid14UsesBaseChainsERK13SNNamedObjectRKNSt3__16vectorI12SNQueryMatchNS3_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：129 行

```asm
00000000006655dc	sub	sp, sp, #0x100
00000000006655e0	stp	x24, x23, [sp, #0xc0]
00000000006655e4	stp	x22, x21, [sp, #0xd0]
00000000006655e8	stp	x20, x19, [sp, #0xe0]
00000000006655ec	stp	x29, x30, [sp, #0xf0]
00000000006655f0	add	x29, sp, #0xf0
00000000006655f4	ldp	x8, x9, [x2]
00000000006655f8	cmp	x8, x9
00000000006655fc	b.eq	0x66577c
0000000000665600	mov	x21, x2
0000000000665604	mov	x22, x1
0000000000665608	ldr	x8, [x1]
000000000066560c	ldr	x8, [x8, #0x20]
0000000000665610	mov	x0, x1
0000000000665614	blr	x8
0000000000665618	mov	x19, x0
000000000066561c	bl	__Z15GetChalcogenSetv
0000000000665620	mov	x20, x0
0000000000665624	ldr	x8, [x21]
0000000000665628	ldr	w23, [x8, #0xc]
000000000066562c	stur	w23, [x29, #-0x34]
0000000000665630	ldr	x8, [x19]
0000000000665634	ldr	x8, [x8, #0x198]
0000000000665638	mov	x0, x19
000000000066563c	mov	x1, x23
0000000000665640	blr	x8
0000000000665644	ldr	w1, [x0, #0x14]
0000000000665648	mov	x0, x20
000000000066564c	bl	__ZNK5ccSet5IsMemEi
0000000000665650	cbz	w0, 0x665750
0000000000665654	ldp	x9, x8, [x21]
0000000000665658	sub	x8, x8, x9
000000000066565c	cmp	x8, #0x180
0000000000665660	b.ne	0x66577c
0000000000665664	ldr	x8, [x22]
0000000000665668	ldr	x8, [x8, #0x10]
000000000066566c	mov	x0, x22
0000000000665670	blr	x8
0000000000665674	cbz	w0, 0x66577c
0000000000665678	ldr	x8, [x22]
000000000066567c	ldr	x8, [x8, #0x220]
0000000000665680	mov	x0, x22
0000000000665684	blr	x8
0000000000665688	ldr	x8, [x21]
000000000066568c	ldr	w1, [x8, #0xc]
0000000000665690	bl	__ZNK5ccSet5IsMemEi
0000000000665694	cbz	w0, 0x66577c
0000000000665698	add	x8, sp, #0x8
000000000066569c	sub	x1, x29, #0x34
00000000006656a0	mov	x0, x19
00000000006656a4	bl	__Z10ccAlpha_AARK10ccMoleculeRKi
00000000006656a8	ldr	x8, [x21]
00000000006656ac	add	x1, x8, #0x10
00000000006656b0	add	x8, sp, #0x60
00000000006656b4	add	x0, sp, #0x8
00000000006656b8	bl	__ZNK5ccSetanERKS_
00000000006656bc	add	x0, sp, #0x8
00000000006656c0	bl	__ZN5ccSetD1Ev
00000000006656c4	add	x8, sp, #0x8
00000000006656c8	mov	x0, x19
00000000006656cc	mov	x1, x20
00000000006656d0	mov	w2, #0x0
00000000006656d4	bl	__ZNK10ccMolecule14GetAtomsOfTypeERK5ccSetb
00000000006656d8	add	x0, sp, #0x8
00000000006656dc	add	x1, sp, #0x60
00000000006656e0	bl	__ZNK5ccSet8ContainsERKS_
00000000006656e4	mov	x20, x0
00000000006656e8	add	x0, sp, #0x8
00000000006656ec	bl	__ZN5ccSetD1Ev
00000000006656f0	cbz	w20, 0x665774
00000000006656f4	add	x0, sp, #0x60
00000000006656f8	mov	w1, #-0x1
00000000006656fc	bl	__ZNK5ccSet7NextMemEi
0000000000665700	mov	x20, x0
0000000000665704	cmn	w20, #0x1
0000000000665708	b.eq	0x665798
000000000066570c	ldur	w1, [x29, #-0x34]
0000000000665710	mov	x0, x19
0000000000665714	mov	x2, x20
0000000000665718	bl	__Z10ccFindBondRK10ccMoleculeii
000000000066571c	mov	x1, x0
0000000000665720	ldr	x8, [x19]
0000000000665724	ldr	x8, [x8, #0x1a8]
0000000000665728	mov	x0, x19
000000000066572c	blr	x8
0000000000665730	ldr	w8, [x0, #0x1c]
0000000000665734	cmp	w8, #0x2
0000000000665738	b.ne	0x665774
000000000066573c	add	x0, sp, #0x60
0000000000665740	mov	x1, x20
0000000000665744	bl	__ZNK5ccSet7NextMemEi
0000000000665748	mov	x20, x0
000000000066574c	b	0x665704
0000000000665750	ldr	x8, [x19]
0000000000665754	ldr	x8, [x8, #0x198]
0000000000665758	mov	x0, x19
000000000066575c	mov	x1, x23
0000000000665760	blr	x8
0000000000665764	ldr	w8, [x0, #0x14]
0000000000665768	cmp	w8, #0x6
000000000066576c	cset	w0, eq
0000000000665770	b	0x665780
0000000000665774	add	x0, sp, #0x60
0000000000665778	bl	__ZN5ccSetD1Ev
000000000066577c	mov	w0, #0x1
0000000000665780	ldp	x29, x30, [sp, #0xf0]
0000000000665784	ldp	x20, x19, [sp, #0xe0]
0000000000665788	ldp	x22, x21, [sp, #0xd0]
000000000066578c	ldp	x24, x23, [sp, #0xc0]
0000000000665790	add	sp, sp, #0x100
0000000000665794	ret
0000000000665798	add	x0, sp, #0x60
000000000066579c	bl	__ZN5ccSetD1Ev
00000000006657a0	mov	w0, #0x0
00000000006657a4	b	0x665780
00000000006657a8	b	0x6657cc
00000000006657ac	mov	x19, x0
00000000006657b0	add	x0, sp, #0x8
00000000006657b4	bl	__ZN5ccSetD1Ev
00000000006657b8	b	0x6657d0
00000000006657bc	b	0x6657cc
00000000006657c0	mov	x19, x0
00000000006657c4	add	x0, sp, #0x8
00000000006657c8	b	0x6657d4
00000000006657cc	mov	x19, x0
00000000006657d0	add	x0, sp, #0x60
00000000006657d4	bl	__ZN5ccSetD1Ev
00000000006657d8	mov	x0, x19
00000000006657dc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNFGAcid::UseFunctionalLocants(SNNamedObject const&, std::__1::multimap<SNLocant, SNFunctionalGroupMatch, std::__1::less<SNLocant>, std::__1::allocator<std::__1::pair<SNLocant const, SNFunctionalGroupMatch>>> const&) const`

- **符号原名**：`__ZNK8SNFGAcid20UseFunctionalLocantsERK13SNNamedObjectRKNSt3__18multimapI8SNLocant22SNFunctionalGroupMatchNS3_4lessIS5_EENS3_9allocatorINS3_4pairIKS5_S6_EEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：118 行

```asm
000000000064df5c	sub	sp, sp, #0xb0
000000000064df60	stp	x24, x23, [sp, #0x70]
000000000064df64	stp	x22, x21, [sp, #0x80]
000000000064df68	stp	x20, x19, [sp, #0x90]
000000000064df6c	stp	x29, x30, [sp, #0xa0]
000000000064df70	add	x29, sp, #0xa0
000000000064df74	mov	x19, x2
000000000064df78	mov	x20, x1
000000000064df7c	mov	x21, x0
000000000064df80	ldr	x23, [x2, #0x10]
000000000064df84	ldr	x8, [x1]
000000000064df88	ldr	x8, [x8, #0xd8]
000000000064df8c	mov	x0, x1
000000000064df90	blr	x8
000000000064df94	cmp	w0, #0x0
000000000064df98	ccmp	x23, #0x2, #0x2, eq
000000000064df9c	b.hi	0x64e024
000000000064dfa0	cbz	x23, 0x64dffc
000000000064dfa4	ldr	x8, [x20]
000000000064dfa8	ldr	x8, [x8, #0x20]
000000000064dfac	mov	x0, x20
000000000064dfb0	blr	x8
000000000064dfb4	ldr	x8, [x19]
000000000064dfb8	ldr	w1, [x8, #0x80]
000000000064dfbc	ldr	x8, [x0]
000000000064dfc0	ldr	x8, [x8, #0x198]
000000000064dfc4	blr	x8
000000000064dfc8	ldr	w22, [x0, #0x14]
000000000064dfcc	cmp	w22, #0x6
000000000064dfd0	b.ne	0x64e000
000000000064dfd4	ldr	x8, [x19]
000000000064dfd8	ldp	w9, w10, [x8, #0x80]
000000000064dfdc	cmp	x23, #0x2
000000000064dfe0	ccmp	w9, w10, #0x0, eq
000000000064dfe4	cset	w8, ne
000000000064dfe8	cmp	w8, #0x1
000000000064dfec	ccmp	w9, w10, #0x0, eq
000000000064dff0	b.eq	0x64e048
000000000064dff4	tbnz	w8, #0x0, 0x64e024
000000000064dff8	b	0x64e0a4
000000000064dffc	mov	w22, #0x0
000000000064e000	ldr	x8, [x20]
000000000064e004	ldr	x8, [x8, #0x10]
000000000064e008	mov	x0, x20
000000000064e00c	blr	x8
000000000064e010	cbz	w0, 0x64e024
000000000064e014	bl	__Z15GetChalcogenSetv
000000000064e018	mov	x1, x22
000000000064e01c	bl	__ZNK5ccSet5IsMemEi
000000000064e020	tbnz	w0, #0x0, 0x64e0a4
000000000064e024	mov	x0, x21
000000000064e028	mov	x1, x20
000000000064e02c	mov	x2, x19
000000000064e030	ldp	x29, x30, [sp, #0xa0]
000000000064e034	ldp	x20, x19, [sp, #0x90]
000000000064e038	ldp	x22, x21, [sp, #0x80]
000000000064e03c	ldp	x24, x23, [sp, #0x70]
000000000064e040	add	sp, sp, #0xb0
000000000064e044	b	__ZNK22SNFunctionalNameSyntax20UseFunctionalLocantsERK13SNNamedObjectRKNSt3__18multimapI8SNLocant22SNFunctionalGroupMatchNS3_4lessIS5_EENS3_9allocatorINS3_4pairIKS5_S6_EEEEEE
000000000064e048	ldr	x8, [x20]
000000000064e04c	ldr	x8, [x8, #0xf8]
000000000064e050	mov	x0, x20
000000000064e054	blr	x8
000000000064e058	cbz	w0, 0x64e0a4
000000000064e05c	adrp	x1, 711 ; 0x915000
000000000064e060	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000064e064	mov	x0, sp
000000000064e068	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000064e06c	adrp	x8, 779 ; 0x959000
000000000064e070	ldr	d0, [x8, #0x6e8]
000000000064e074	str	d0, [sp, #0x18]
000000000064e078	mov	w8, #-0x1
000000000064e07c	str	w8, [sp, #0x20]
000000000064e080	add	x8, sp, #0x18
000000000064e084	add	x0, x8, #0x10
000000000064e088	ldrsb	w8, [sp, #0x17]
000000000064e08c	tbnz	w8, #0x1f, 0x64e0c4
000000000064e090	ldr	q0, [sp]
000000000064e094	str	q0, [x0]
000000000064e098	ldr	x8, [sp, #0x10]
000000000064e09c	str	x8, [x0, #0x10]
000000000064e0a0	b	0x64e0cc
000000000064e0a4	mov	w19, #0x0
000000000064e0a8	mov	x0, x19
000000000064e0ac	ldp	x29, x30, [sp, #0xa0]
000000000064e0b0	ldp	x20, x19, [sp, #0x90]
000000000064e0b4	ldp	x22, x21, [sp, #0x80]
000000000064e0b8	ldp	x24, x23, [sp, #0x70]
000000000064e0bc	add	sp, sp, #0xb0
000000000064e0c0	ret
000000000064e0c4	ldp	x1, x2, [sp]
000000000064e0c8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000064e0cc	movi.2d	v0, #0000000000000000
000000000064e0d0	stp	q0, q0, [sp, #0x50]
000000000064e0d4	stur	q0, [sp, #0x40]
000000000064e0d8	ldr	x8, [x19]
000000000064e0dc	add	x1, x8, #0x20
000000000064e0e0	add	x0, sp, #0x18
000000000064e0e4	bl	__ZNK8SNLocantltERKS_
000000000064e0e8	mov	x19, x0
000000000064e0ec	add	x0, sp, #0x18
000000000064e0f0	bl	__ZN8SNLocantD2Ev
000000000064e0f4	ldrsb	w8, [sp, #0x17]
000000000064e0f8	tbz	w8, #0x1f, 0x64e0a8
000000000064e0fc	ldr	x0, [sp]
000000000064e100	bl	0x889280 ; symbol stub for: __ZdlPv
000000000064e104	b	0x64e0a8
000000000064e108	mov	x19, x0
000000000064e10c	b	0x64e11c
000000000064e110	mov	x19, x0
000000000064e114	add	x0, sp, #0x18
000000000064e118	bl	__ZN8SNLocantD2Ev
000000000064e11c	ldrsb	w8, [sp, #0x17]
000000000064e120	tbz	w8, #0x1f, 0x64e12c
000000000064e124	ldr	x0, [sp]
000000000064e128	bl	0x889280 ; symbol stub for: __ZdlPv
000000000064e12c	mov	x0, x19
000000000064e130	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNFGAcid::NameBaseGroupAsSubstituent(SNNamedObject const&) const`

- **符号原名**：`__ZNK8SNFGAcid26NameBaseGroupAsSubstituentERK13SNNamedObject`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：112 行

```asm
0000000000644510	sub	sp, sp, #0xe0
0000000000644514	stp	x22, x21, [sp, #0xb0]
0000000000644518	stp	x20, x19, [sp, #0xc0]
000000000064451c	stp	x29, x30, [sp, #0xd0]
0000000000644520	add	x29, sp, #0xd0
0000000000644524	mov	x19, x1
0000000000644528	mov	x20, x0
000000000064452c	ldr	x8, [x1]
0000000000644530	ldr	x8, [x8, #0x10]
0000000000644534	mov	x0, x1
0000000000644538	blr	x8
000000000064453c	cbz	w0, 0x644604
0000000000644540	ldr	x8, [x19]
0000000000644544	ldr	x8, [x8, #0xd8]
0000000000644548	mov	x0, x19
000000000064454c	blr	x8
0000000000644550	tbnz	w0, #0x0, 0x644568
0000000000644554	ldr	x8, [x19]
0000000000644558	ldr	x8, [x8, #0xf8]
000000000064455c	mov	x0, x19
0000000000644560	blr	x8
0000000000644564	tbz	w0, #0x0, 0x644648
0000000000644568	mov	w21, #0x0
000000000064456c	ldr	w8, [x20, #0x8]
0000000000644570	cmp	w8, #0x57
0000000000644574	b.ne	0x6445f8
0000000000644578	ldr	x8, [x19]
000000000064457c	ldr	x8, [x8, #0xd8]
0000000000644580	mov	x0, x19
0000000000644584	blr	x8
0000000000644588	cbz	w0, 0x6445f8
000000000064458c	ldr	x8, [x19, #0x258]
0000000000644590	add	x9, x19, #0x260
0000000000644594	cmp	x8, #0x0
0000000000644598	csel	x0, x9, x8, eq
000000000064459c	ldr	x8, [x0, #0x558]
00000000006445a0	ldr	x9, [x0, #0x550]
00000000006445a4	sub	x8, x8, x9
00000000006445a8	lsr	x8, x8, #3
00000000006445ac	cmp	w8, #0x1
00000000006445b0	b.lt	0x6445f8
00000000006445b4	mov	x8, sp
00000000006445b8	bl	__ZNK15SNParentHydride20GetAllPrincipalAtomsEv
00000000006445bc	ldr	x8, [x19]
00000000006445c0	ldr	x8, [x8, #0x220]
00000000006445c4	mov	x0, x19
00000000006445c8	blr	x8
00000000006445cc	mov	x1, x0
00000000006445d0	mov	x0, sp
00000000006445d4	bl	__ZNK5ccSet8ContainsERKS_
00000000006445d8	mov	x20, x0
00000000006445dc	mov	x0, sp
00000000006445e0	bl	__ZN5ccSetD1Ev
00000000006445e4	cbz	w21, 0x6445f0
00000000006445e8	add	x0, sp, #0x58
00000000006445ec	bl	__ZN5ccSetD1Ev
00000000006445f0	tbz	w20, #0x0, 0x644604
00000000006445f4	b	0x644624
00000000006445f8	cbz	w21, 0x644604
00000000006445fc	add	x0, sp, #0x58
0000000000644600	bl	__ZN5ccSetD1Ev
0000000000644604	ldr	x8, [x19, #0x258]
0000000000644608	add	x9, x19, #0x260
000000000064460c	cmp	x8, #0x0
0000000000644610	csel	x8, x9, x8, eq
0000000000644614	ldr	x8, [x8, #0x528]
0000000000644618	cbz	x8, 0x64462c
000000000064461c	ldrb	w8, [x8, #0x19]
0000000000644620	cbz	w8, 0x64462c
0000000000644624	mov	w8, #0x1
0000000000644628	b	0x644630
000000000064462c	mov	w8, #0x0
0000000000644630	mov	x0, x8
0000000000644634	ldp	x29, x30, [sp, #0xd0]
0000000000644638	ldp	x20, x19, [sp, #0xc0]
000000000064463c	ldp	x22, x21, [sp, #0xb0]
0000000000644640	add	sp, sp, #0xe0
0000000000644644	ret
0000000000644648	ldr	x8, [x19, #0x258]
000000000064464c	add	x9, x19, #0x260
0000000000644650	cmp	x8, #0x0
0000000000644654	csel	x0, x9, x8, eq
0000000000644658	add	x8, sp, #0x58
000000000064465c	bl	__ZNK15SNParentHydride20GetAllPrincipalAtomsEv
0000000000644660	ldr	x8, [x19]
0000000000644664	ldr	x8, [x8, #0x220]
0000000000644668	mov	x0, x19
000000000064466c	blr	x8
0000000000644670	mov	x1, x0
0000000000644674	add	x0, sp, #0x58
0000000000644678	bl	__ZNK5ccSet10IntersectsERKS_
000000000064467c	cbz	w0, 0x64468c
0000000000644680	add	x0, sp, #0x58
0000000000644684	bl	__ZN5ccSetD1Ev
0000000000644688	b	0x644624
000000000064468c	mov	w21, #0x1
0000000000644690	b	0x64456c
0000000000644694	mov	x19, x0
0000000000644698	b	0x6446a8
000000000064469c	mov	x19, x0
00000000006446a0	mov	x0, sp
00000000006446a4	bl	__ZN5ccSetD1Ev
00000000006446a8	tbnz	w21, #0x0, 0x6446c0
00000000006446ac	b	0x6446c8
00000000006446b0	mov	x19, x0
00000000006446b4	cbnz	w21, 0x6446c0
00000000006446b8	b	0x6446c8
00000000006446bc	mov	x19, x0
00000000006446c0	add	x0, sp, #0x58
00000000006446c4	bl	__ZN5ccSetD1Ev
00000000006446c8	mov	x0, x19
00000000006446cc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNFGAcid::IsEster() const`

- **符号原名**：`__ZNK8SNFGAcid7IsEsterEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
000000000066d610	stp	x20, x19, [sp, #-0x20]!
000000000066d614	stp	x29, x30, [sp, #0x10]
000000000066d618	add	x29, sp, #0x10
000000000066d61c	ldr	w19, [x0, #0x8]
000000000066d620	ldr	x8, [x0]
000000000066d624	ldr	x8, [x8, #0x128]
000000000066d628	blr	x8
000000000066d62c	cmp	w19, w0
000000000066d630	cset	w0, eq
000000000066d634	ldp	x29, x30, [sp, #0x10]
000000000066d638	ldp	x20, x19, [sp], #0x20
000000000066d63c	ret
```

### `SNFGAcid::GetSuffixFirstWord(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const`

- **符号原名**：`__ZNK8SNFGAcid18GetSuffixFirstWordERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
000000000066d6a4	stp	x20, x19, [sp, #-0x20]!
000000000066d6a8	stp	x29, x30, [sp, #0x10]
000000000066d6ac	add	x29, sp, #0x10
000000000066d6b0	mov	x19, x8
000000000066d6b4	mov	w0, #0x496
000000000066d6b8	bl	__Z16ThrowSNExceptioni
000000000066d6bc	adrp	x1, 680 ; 0x915000
000000000066d6c0	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000066d6c4	mov	x0, x19
000000000066d6c8	ldp	x29, x30, [sp, #0x10]
000000000066d6cc	ldp	x20, x19, [sp], #0x20
000000000066d6d0	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
```

### `SNFGAcid::GetSuffixSecondWord(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const`

- **符号原名**：`__ZNK8SNFGAcid19GetSuffixSecondWordERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
000000000066d6d4	stp	x20, x19, [sp, #-0x20]!
000000000066d6d8	stp	x29, x30, [sp, #0x10]
000000000066d6dc	add	x29, sp, #0x10
000000000066d6e0	mov	x19, x8
000000000066d6e4	mov	w0, #0x497
000000000066d6e8	bl	__Z16ThrowSNExceptioni
000000000066d6ec	adrp	x1, 680 ; 0x915000
000000000066d6f0	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000066d6f4	mov	x0, x19
000000000066d6f8	ldp	x29, x30, [sp, #0x10]
000000000066d6fc	ldp	x20, x19, [sp], #0x20
000000000066d700	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
```

### `SNFGAcid::GetSubstituentRootName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&, bool&) const`

- **符号原名**：`__ZNK8SNFGAcid22GetSubstituentRootNameERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEERb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
000000000066d704	stp	x20, x19, [sp, #-0x20]!
000000000066d708	stp	x29, x30, [sp, #0x10]
000000000066d70c	add	x29, sp, #0x10
000000000066d710	mov	x19, x8
000000000066d714	mov	w0, #0x498
000000000066d718	bl	__Z16ThrowSNExceptioni
000000000066d71c	adrp	x1, 680 ; 0x915000
000000000066d720	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000066d724	mov	x0, x19
000000000066d728	ldp	x29, x30, [sp, #0x10]
000000000066d72c	ldp	x20, x19, [sp], #0x20
000000000066d730	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
```

### `SNFGAcid::GetBaseSubstituentRootName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const`

- **符号原名**：`__ZNK8SNFGAcid26GetBaseSubstituentRootNameERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
000000000066d734	stp	x20, x19, [sp, #-0x20]!
000000000066d738	stp	x29, x30, [sp, #0x10]
000000000066d73c	add	x29, sp, #0x10
000000000066d740	mov	x19, x8
000000000066d744	mov	w0, #0x499
000000000066d748	bl	__Z16ThrowSNExceptioni
000000000066d74c	adrp	x1, 680 ; 0x915000
000000000066d750	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000066d754	mov	x0, x19
000000000066d758	ldp	x29, x30, [sp, #0x10]
000000000066d75c	ldp	x20, x19, [sp], #0x20
000000000066d760	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
```

### `SNFGAcid::SNFGAcid(molecularBaseType, molecularBaseType)`

- **符号原名**：`__ZN8SNFGAcidC2E17molecularBaseTypeS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000064df34	adrp	x8, 897 ; 0x9ce000
000000000064df38	add	x8, x8, #0xcc8
000000000064df3c	str	x8, [x0]
000000000064df40	stp	w1, w2, [x0, #0x8]
000000000064df44	ret
```

### `SNFGAcid::SNFGAcid(molecularBaseType, molecularBaseType)`

- **符号原名**：`__ZN8SNFGAcidC1E17molecularBaseTypeS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000064df48	adrp	x8, 897 ; 0x9ce000
000000000064df4c	add	x8, x8, #0xcc8
000000000064df50	str	x8, [x0]
000000000064df54	stp	w1, w2, [x0, #0x8]
000000000064df58	ret
```

