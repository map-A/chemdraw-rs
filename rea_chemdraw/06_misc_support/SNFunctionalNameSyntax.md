# 类反汇编规范：`SNFunctionalNameSyntax`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：37

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNFunctionalNameSyntax::GetName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 133 | Complex |
| `SNFunctionalNameSyntax::GetRankedMatches(ccMolecule const&, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>> const&) const` | 181 | Complex |
| `SNFunctionalNameSyntax::NameBaseGroupAsSubstituent(SNNamedObject const&) const` | 38 | Complex |
| `SNFunctionalNameSyntax::GetNLocant(SNNamedObject const&, SNFunctionalGroup const*, std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>> const&, bool) const` | 2963 | Complex |
| `SNFunctionalNameSyntax::UseFunctionalLocants(SNNamedObject const&, std::__1::multimap<SNLocant, SNFunctionalGroupMatch, std::__1::less<SNLocant>, std::__1::allocator<std::__1::pair<SNLocant const, SNFunctionalGroupMatch>>> const&) const` | 223 | Complex |
| `SNFunctionalNameSyntax::~SNFunctionalNameSyntax()` | 1 | Trivial/Inline |
| `SNFunctionalNameSyntax::~SNFunctionalNameSyntax()` | 1 | Trivial/Inline |
| `SNFunctionalNameSyntax::IsEster() const` | 2 | Trivial/Inline |
| `SNFunctionalNameSyntax::IsAcid() const` | 2 | Trivial/Inline |
| `SNFunctionalNameSyntax::IsIon() const` | 2 | Trivial/Inline |
| `SNFunctionalNameSyntax::NameBaseChain() const` | 2 | Trivial/Inline |
| `SNFunctionalNameSyntax::UseMultipliers() const` | 2 | Trivial/Inline |
| `SNFunctionalNameSyntax::AllowsEmptySet() const` | 2 | Trivial/Inline |
| `SNFunctionalNameSyntax::PrioritizeBaseChains() const` | 2 | Trivial/Inline |
| `SNFunctionalNameSyntax::UseHydrogenSubstituents() const` | 2 | Trivial/Inline |
| `SNFunctionalNameSyntax::SubstituentNamesOutFront() const` | 2 | Trivial/Inline |
| `SNFunctionalNameSyntax::ExcludeBaseAtomFromChain() const` | 2 | Trivial/Inline |
| `SNFunctionalNameSyntax::AllowFunctionalAtomChainConnections() const` | 2 | Trivial/Inline |
| `SNFunctionalNameSyntax::AlwaysUseKisPrefixes(SNNamedObject const&) const` | 2 | Trivial/Inline |
| `SNFunctionalNameSyntax::UsesBaseChains(SNNamedObject const&, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>> const&) const` | 2 | Trivial/Inline |
| `SNFunctionalNameSyntax::IsFunctionalAnalog(ccMolecule const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 2 | Trivial/Inline |
| `SNFunctionalNameSyntax::UseSpaceSeparator(std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 2 | Trivial/Inline |
| `SNFunctionalNameSyntax::GetTrivialNameType() const` | 2 | Trivial/Inline |
| `SNFunctionalNameSyntax::GetFunctionalLocants(SNNamedObject const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const` | 2 | Trivial/Inline |
| `SNFunctionalNameSyntax::AlterBaseName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 1 | Trivial/Inline |
| `SNFunctionalNameSyntax::GetFixedLocants(SNNamedObject const*, SNFunctionalGroup const*, std::__1::map<int, SNLocant, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, SNLocant>>>&) const` | 2 | Trivial/Inline |
| `SNFunctionalNameSyntax::ReconfigureAsNonPrincipalMatch(ccMolecule const&, ccSet const&, ccSet const&, molecularBaseType&, SNQueryMatch&) const` | 2 | Trivial/Inline |
| `SNFunctionalNameSyntax::CustomizeBaseGroup(SNNamedObject const*, molecularBaseType&, ccSet&, SNFunctionalGroup&, std::__1::vector<SNFunctionalGroup, std::__1::allocator<SNFunctionalGroup>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, SNFixedLocants&) const` | 1 | Trivial/Inline |
| `SNFunctionalNameSyntax::AllowedCharge(int, int) const` | 3 | Trivial/Inline |
| `SNFunctionalNameSyntax::GetSubstituentSeparator() const` | 4 | Trivial/Inline |
| `SNFunctionalNameSyntax::GetFunctionalNameSeparator() const` | 4 | Trivial/Inline |
| `SNFunctionalNameSyntax::GetLocant(SNNamedObject const&, SNFunctionalGroup const*, std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>> const&, std::__1::map<int, SNLocant, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, SNLocant>>>&, bool) const` | 4 | Trivial/Inline |
| `SNFunctionalNameSyntax::GetSubstituentName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 12 | Medium |
| `SNFunctionalNameSyntax::GetParentSuffixName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 12 | Medium |
| `SNFunctionalNameSyntax::GetSubstituentBaseName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 12 | Medium |
| `SNFunctionalNameSyntax::GetSymmetryName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&, bool&) const` | 4 | Trivial/Inline |
| `SNFunctionalNameSyntax::GetTrivialName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&, bool&, ccSet&, ccSet&, bool, bool&, ccSet*, SNFixedLocants**) const` | 4 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNFunctionalNameSyntax::GetNLocant(SNNamedObject const&, SNFunctionalGroup const*, std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>> const&, bool) const`

- **符号原名**：`__ZNK22SNFunctionalNameSyntax10GetNLocantERK13SNNamedObjectPK17SNFunctionalGroupRKNSt3__16vectorIP24SNNamedObjectSubstituentNS6_9allocatorIS9_EEEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：2963 行

```asm
0000000000647bb4	stp	x28, x27, [sp, #-0x60]!
0000000000647bb8	stp	x26, x25, [sp, #0x10]
0000000000647bbc	stp	x24, x23, [sp, #0x20]
0000000000647bc0	stp	x22, x21, [sp, #0x30]
0000000000647bc4	stp	x20, x19, [sp, #0x40]
0000000000647bc8	stp	x29, x30, [sp, #0x50]
0000000000647bcc	add	x29, sp, #0x50
0000000000647bd0	sub	sp, sp, #0x510
0000000000647bd4	str	w4, [sp, #0x98]
0000000000647bd8	stp	x3, x8, [sp, #0x40]
0000000000647bdc	mov	x23, x2
0000000000647be0	mov	x24, x1
0000000000647be4	str	x0, [sp, #0x8]
0000000000647be8	adrp	x8, 861 ; 0x9a4000
0000000000647bec	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000647bf0	ldr	x8, [x8]
0000000000647bf4	stur	x8, [x29, #-0x68]
0000000000647bf8	ldr	x8, [x1]
0000000000647bfc	ldr	x8, [x8, #0x20]
0000000000647c00	mov	x0, x1
0000000000647c04	blr	x8
0000000000647c08	mov	x22, x0
0000000000647c0c	sub	x8, x29, #0xd0
0000000000647c10	mov	w1, #0x7
0000000000647c14	mov	w2, #0x0
0000000000647c18	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
0000000000647c1c	stp	xzr, xzr, [x29, #-0xe8]
0000000000647c20	stur	xzr, [x29, #-0xd8]
0000000000647c24	ldr	x8, [x24, #0x258]
0000000000647c28	add	x9, x24, #0x260
0000000000647c2c	cmp	x8, #0x0
0000000000647c30	str	x9, [sp, #0x88]
0000000000647c34	csel	x8, x9, x8, eq
0000000000647c38	ldr	x8, [x8, #0x528]
0000000000647c3c	cmp	x8, #0x0
0000000000647c40	add	x9, x8, #0x238
0000000000647c44	sub	x10, x29, #0xe8
0000000000647c48	ccmp	x10, x9, #0x4, ne
0000000000647c4c	b.eq	0x647c7c
0000000000647c50	ldr	x1, [x8, #0x238]
0000000000647c54	ldr	x2, [x8, #0x240]
0000000000647c58	sub	x8, x2, x1
0000000000647c5c	asr	x8, x8, #3
0000000000647c60	mov	x9, #0x4ec5
0000000000647c64	movk	x9, #0xc4ec, lsl #16
0000000000647c68	movk	x9, #0xec4e, lsl #32
0000000000647c6c	movk	x9, #0x4ec4, lsl #48
0000000000647c70	mul	x3, x8, x9
0000000000647c74	sub	x0, x29, #0xe8
0000000000647c78	bl	__ZNSt3__16vectorI22SNFunctionalGroupMatchNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
0000000000647c7c	str	x22, [sp, #0xa0]
0000000000647c80	ldr	w8, [sp, #0x98]
0000000000647c84	cbz	w8, 0x647d50
0000000000647c88	ldr	x8, [x24, #0x258]
0000000000647c8c	cmp	x8, #0x0
0000000000647c90	ldr	x9, [sp, #0x88]
0000000000647c94	csel	x9, x9, x8, eq
0000000000647c98	ldr	x20, [x9, #0x550]
0000000000647c9c	ldr	x9, [x9, #0x558]
0000000000647ca0	cmp	x20, x9
0000000000647ca4	b.eq	0x647d50
0000000000647ca8	adrp	x9, 891 ; 0x9c2000
0000000000647cac	add	x9, x9, #0x938
0000000000647cb0	add	x21, x9, #0x10
0000000000647cb4	ldr	x9, [x20]
0000000000647cb8	ldr	x10, [x9, #0x528]
0000000000647cbc	cbz	x10, 0x647d34
0000000000647cc0	ldr	x9, [x10, #0x238]
0000000000647cc4	ldr	x10, [x10, #0x240]
0000000000647cc8	cmp	x9, x10
0000000000647ccc	b.eq	0x647d34
0000000000647cd0	add	x19, x9, #0x10
0000000000647cd4	ldp	x22, x8, [x29, #-0xe0]
0000000000647cd8	cmp	x22, x8
0000000000647cdc	b.eq	0x647d04
0000000000647ce0	str	x21, [x22]
0000000000647ce4	ldur	x8, [x19, #-0x8]
0000000000647ce8	str	x8, [x22, #0x8]
0000000000647cec	add	x0, x22, #0x10
0000000000647cf0	mov	x1, x19
0000000000647cf4	bl	__ZN5ccSetC1ERKS_
0000000000647cf8	add	x8, x22, #0x68
0000000000647cfc	stur	x8, [x29, #-0xe0]
0000000000647d00	b	0x647d10
0000000000647d04	sub	x1, x19, #0x10
0000000000647d08	sub	x0, x29, #0xe8
0000000000647d0c	bl	__ZNSt3__16vectorI22SNFunctionalGroupMatchNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
0000000000647d10	ldr	x8, [x20]
0000000000647d14	ldr	x8, [x8, #0x528]
0000000000647d18	ldr	x8, [x8, #0x240]
0000000000647d1c	add	x9, x19, #0x58
0000000000647d20	add	x19, x19, #0x68
0000000000647d24	cmp	x9, x8
0000000000647d28	b.ne	0x647cd4
0000000000647d2c	ldr	x8, [x24, #0x258]
0000000000647d30	ldr	x22, [sp, #0xa0]
0000000000647d34	add	x20, x20, #0x8
0000000000647d38	cmp	x8, #0x0
0000000000647d3c	ldr	x9, [sp, #0x88]
0000000000647d40	csel	x9, x9, x8, eq
0000000000647d44	ldr	x9, [x9, #0x558]
0000000000647d48	cmp	x20, x9
0000000000647d4c	b.ne	0x647cb4
0000000000647d50	ldp	x8, x9, [x29, #-0xe8]
0000000000647d54	cmp	x8, x9
0000000000647d58	b.eq	0x647dc0
0000000000647d5c	ldr	x8, [x24]
0000000000647d60	ldr	x8, [x8, #0x148]
0000000000647d64	mov	x0, x24
0000000000647d68	blr	x8
0000000000647d6c	cmp	w0, #0x0
0000000000647d70	b.gt	0x647dd4
0000000000647d74	ldr	x8, [sp, #0x8]
0000000000647d78	ldr	w8, [x8, #0x8]
0000000000647d7c	cmp	w8, #0x60
0000000000647d80	b.ne	0x647dd4
0000000000647d84	ldp	x9, x8, [x29, #-0xe8]
0000000000647d88	sub	x8, x8, x9
0000000000647d8c	asr	x8, x8, #3
0000000000647d90	mov	x9, #0x4ec5
0000000000647d94	movk	x9, #0xc4ec, lsl #16
0000000000647d98	movk	x9, #0xec4e, lsl #32
0000000000647d9c	movk	x9, #0x4ec4, lsl #48
0000000000647da0	mul	x8, x8, x9
0000000000647da4	cmp	x8, #0x2
0000000000647da8	b.lo	0x647dd4
0000000000647dac	ldr	x10, [sp, #0x40]
0000000000647db0	ldp	x10, x9, [x10]
0000000000647db4	sub	x9, x9, x10
0000000000647db8	cmp	x8, x9, asr #3
0000000000647dbc	b.ne	0x647dd4
0000000000647dc0	adrp	x1, 718 ; 0x915000
0000000000647dc4	add	x1, x1, #0x2f9 ; literal pool for: ""
0000000000647dc8	ldr	x0, [sp, #0x48]
0000000000647dcc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000647dd0	b	0x64a318
0000000000647dd4	ldp	x21, x8, [x29, #-0xe8]
0000000000647dd8	sub	x8, x8, x21
0000000000647ddc	cmp	x8, #0x68
0000000000647de0	b.ne	0x64804c
0000000000647de4	ldr	x8, [x24]
0000000000647de8	ldr	x8, [x8, #0x10]
0000000000647dec	mov	x0, x24
0000000000647df0	blr	x8
0000000000647df4	cbz	w0, 0x64804c
0000000000647df8	ldr	x8, [x24, #0x258]
0000000000647dfc	cmp	x8, #0x0
0000000000647e00	ldr	x9, [sp, #0x88]
0000000000647e04	csel	x0, x9, x8, eq
0000000000647e08	add	x8, sp, #0x150
0000000000647e0c	bl	__ZNK15SNParentHydride20GetAllPrincipalAtomsEv
0000000000647e10	add	x19, x21, #0x10
0000000000647e14	add	x0, sp, #0x150
0000000000647e18	mov	x1, x19
0000000000647e1c	bl	__ZNK5ccSet10IntersectsERKS_
0000000000647e20	mov	x20, x0
0000000000647e24	add	x0, sp, #0x150
0000000000647e28	bl	__ZN5ccSetD1Ev
0000000000647e2c	cbz	w20, 0x64804c
0000000000647e30	ldr	w0, [x21, #0x64]
0000000000647e34	tbz	w0, #0x1f, 0x647e44
0000000000647e38	mov	x0, x19
0000000000647e3c	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000647e40	str	w0, [x21, #0x64]
0000000000647e44	cmp	w0, #0x1
0000000000647e48	b.ne	0x647e60
0000000000647e4c	adrp	x1, 718 ; 0x915000
0000000000647e50	add	x1, x1, #0x2f9 ; literal pool for: ""
0000000000647e54	ldr	x0, [sp, #0x48]
0000000000647e58	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000647e5c	b	0x64a318
0000000000647e60	add	x8, sp, #0x150
0000000000647e64	sub	x0, x29, #0xd0
0000000000647e68	mov	x1, x19
0000000000647e6c	bl	__ZNK5ccSetanERKS_
0000000000647e70	add	x8, sp, #0x420
0000000000647e74	mov	x0, x22
0000000000647e78	mov	w1, #0x6
0000000000647e7c	mov	w2, #0x0
0000000000647e80	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
0000000000647e84	add	x8, sp, #0xe0
0000000000647e88	add	x0, sp, #0x420
0000000000647e8c	mov	x1, x19
0000000000647e90	bl	__ZNK5ccSetanERKS_
0000000000647e94	add	x0, sp, #0x420
0000000000647e98	bl	__ZN5ccSetD1Ev
0000000000647e9c	bl	__Z15GetChalcogenSetv
0000000000647ea0	mov	x1, x0
0000000000647ea4	add	x8, sp, #0x3c8
0000000000647ea8	mov	x0, x22
0000000000647eac	mov	w2, #0x0
0000000000647eb0	bl	__ZNK10ccMolecule14GetAtomsOfTypeERK5ccSetb
0000000000647eb4	add	x8, sp, #0x420
0000000000647eb8	add	x0, sp, #0x3c8
0000000000647ebc	mov	x1, x19
0000000000647ec0	bl	__ZNK5ccSetanERKS_
0000000000647ec4	add	x0, sp, #0x3c8
0000000000647ec8	bl	__ZN5ccSetD1Ev
0000000000647ecc	ldr	w0, [sp, #0x134]
0000000000647ed0	tbz	w0, #0x1f, 0x647ee0
0000000000647ed4	add	x0, sp, #0xe0
0000000000647ed8	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000647edc	str	w0, [sp, #0x134]
0000000000647ee0	cmp	w0, #0x1
0000000000647ee4	b.ne	0x648034
0000000000647ee8	ldr	w0, [sp, #0x1a4]
0000000000647eec	tbz	w0, #0x1f, 0x647efc
0000000000647ef0	add	x0, sp, #0x150
0000000000647ef4	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000647ef8	str	w0, [sp, #0x1a4]
0000000000647efc	cmp	w0, #0x1
0000000000647f00	b.ne	0x648034
0000000000647f04	ldr	w0, [sp, #0x474]
0000000000647f08	tbz	w0, #0x1f, 0x647f18
0000000000647f0c	add	x0, sp, #0x420
0000000000647f10	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000647f14	str	w0, [sp, #0x474]
0000000000647f18	cmp	w0, #0x1
0000000000647f1c	b.ne	0x648034
0000000000647f20	add	x0, sp, #0x150
0000000000647f24	mov	w1, #-0x1
0000000000647f28	bl	__ZNK5ccSet7NextMemEi
0000000000647f2c	mov	x1, x0
0000000000647f30	ldr	w2, [x21, #0x8]
0000000000647f34	mov	x0, x22
0000000000647f38	bl	__Z10ccFindBondRK10ccMoleculeii
0000000000647f3c	mov	x1, x0
0000000000647f40	ldr	x8, [x22]
0000000000647f44	ldr	x8, [x8, #0x1a8]
0000000000647f48	mov	x0, x22
0000000000647f4c	blr	x8
0000000000647f50	ldr	w8, [x0, #0x1c]
0000000000647f54	cmp	w8, #0x1
0000000000647f58	b.ne	0x648034
0000000000647f5c	ldr	x8, [x24]
0000000000647f60	ldr	x8, [x8, #0x10]
0000000000647f64	mov	x0, x24
0000000000647f68	blr	x8
0000000000647f6c	cbz	w0, 0x647fdc
0000000000647f70	ldr	x8, [x24]
0000000000647f74	ldr	x8, [x8, #0x220]
0000000000647f78	mov	x0, x24
0000000000647f7c	blr	x8
0000000000647f80	mov	x1, x0
0000000000647f84	add	x0, sp, #0xe0
0000000000647f88	bl	__ZNK5ccSet10IntersectsERKS_
0000000000647f8c	tbnz	w0, #0x0, 0x647fb0
0000000000647f90	ldr	x8, [x24]
0000000000647f94	ldr	x8, [x8, #0x220]
0000000000647f98	mov	x0, x24
; ... (truncated 2713 instructions)
```

### `SNFunctionalNameSyntax::UseFunctionalLocants(SNNamedObject const&, std::__1::multimap<SNLocant, SNFunctionalGroupMatch, std::__1::less<SNLocant>, std::__1::allocator<std::__1::pair<SNLocant const, SNFunctionalGroupMatch>>> const&) const`

- **符号原名**：`__ZNK22SNFunctionalNameSyntax20UseFunctionalLocantsERK13SNNamedObjectRKNSt3__18multimapI8SNLocant22SNFunctionalGroupMatchNS3_4lessIS5_EENS3_9allocatorINS3_4pairIKS5_S6_EEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：223 行

```asm
000000000064e134	sub	sp, sp, #0x110
000000000064e138	stp	x28, x27, [sp, #0xb0]
000000000064e13c	stp	x26, x25, [sp, #0xc0]
000000000064e140	stp	x24, x23, [sp, #0xd0]
000000000064e144	stp	x22, x21, [sp, #0xe0]
000000000064e148	stp	x20, x19, [sp, #0xf0]
000000000064e14c	stp	x29, x30, [sp, #0x100]
000000000064e150	add	x29, sp, #0x100
000000000064e154	mov	x23, x2
000000000064e158	mov	x19, x1
000000000064e15c	mov	x21, x0
000000000064e160	ldr	x8, [x1, #0x258]
000000000064e164	add	x25, x1, #0x260
000000000064e168	cmp	x8, #0x0
000000000064e16c	csel	x0, x25, x8, eq
000000000064e170	ldr	x8, [x0]
000000000064e174	ldr	x8, [x8, #0xc8]
000000000064e178	blr	x8
000000000064e17c	tbz	w0, #0x0, 0x64e188
000000000064e180	mov	w0, #0x1
000000000064e184	b	0x64e1b8
000000000064e188	ldr	x8, [x19, #0x258]
000000000064e18c	cmp	x8, #0x0
000000000064e190	csel	x24, x25, x8, eq
000000000064e194	add	x22, x24, #0x308
000000000064e198	ldr	w0, [x24, #0x35c]
000000000064e19c	tbz	w0, #0x1f, 0x64e1ac
000000000064e1a0	mov	x0, x22
000000000064e1a4	bl	__ZNK5ccSet14CountTotalBitsEv
000000000064e1a8	str	w0, [x24, #0x35c]
000000000064e1ac	cmp	w0, #0x2
000000000064e1b0	b.ge	0x64e1d8
000000000064e1b4	mov	w0, #0x0
000000000064e1b8	ldp	x29, x30, [sp, #0x100]
000000000064e1bc	ldp	x20, x19, [sp, #0xf0]
000000000064e1c0	ldp	x22, x21, [sp, #0xe0]
000000000064e1c4	ldp	x24, x23, [sp, #0xd0]
000000000064e1c8	ldp	x26, x25, [sp, #0xc0]
000000000064e1cc	ldp	x28, x27, [sp, #0xb0]
000000000064e1d0	add	sp, sp, #0x110
000000000064e1d4	ret
000000000064e1d8	mov	x0, x22
000000000064e1dc	mov	w1, #-0x1
000000000064e1e0	bl	__ZNK5ccSet7NextMemEi
000000000064e1e4	cmn	w0, #0x1
000000000064e1e8	b.eq	0x64e240
000000000064e1ec	mov	x20, x0
000000000064e1f0	mov	w27, #0x0
000000000064e1f4	ldr	x8, [x19]
000000000064e1f8	ldr	x8, [x8, #0x20]
000000000064e1fc	mov	x0, x19
000000000064e200	blr	x8
000000000064e204	bl	__ZNK10ccMolecule14GetValenceInfoEv
000000000064e208	ldr	x8, [x0, #0x60]
000000000064e20c	ldrb	w8, [x8, w20, sxtw]
000000000064e210	and	w9, w8, #0xf
000000000064e214	add	w8, w9, w8, lsr #4
000000000064e218	add	w27, w27, w8
000000000064e21c	cmp	w27, #0x1
000000000064e220	b.hi	0x64e244
000000000064e224	mov	x0, x22
000000000064e228	mov	x1, x20
000000000064e22c	bl	__ZNK5ccSet7NextMemEi
000000000064e230	mov	x20, x0
000000000064e234	cmn	w0, #0x1
000000000064e238	b.ne	0x64e1f4
000000000064e23c	b	0x64e244
000000000064e240	mov	w27, #0x0
000000000064e244	ldr	x8, [x19]
000000000064e248	ldr	x8, [x8, #0x130]
000000000064e24c	mov	x0, x19
000000000064e250	mov	w1, #0x0
000000000064e254	blr	x8
000000000064e258	mov	x20, x0
000000000064e25c	ldr	x26, [x23, #0x10]
000000000064e260	cmp	x26, #0x1
000000000064e264	b.ne	0x64e418
000000000064e268	ldr	w0, [x24, #0x35c]
000000000064e26c	tbz	w0, #0x1f, 0x64e27c
000000000064e270	mov	x0, x22
000000000064e274	bl	__ZNK5ccSet14CountTotalBitsEv
000000000064e278	str	w0, [x24, #0x35c]
000000000064e27c	cmp	w0, #0x2
000000000064e280	b.ne	0x64e418
000000000064e284	cbz	w20, 0x64e2a8
000000000064e288	ldr	x8, [x19]
000000000064e28c	ldr	x8, [x8, #0x10]
000000000064e290	mov	x0, x19
000000000064e294	blr	x8
000000000064e298	cbz	w0, 0x64e418
000000000064e29c	add	w8, w20, w27
000000000064e2a0	cmp	w8, #0x1
000000000064e2a4	b.ne	0x64e418
000000000064e2a8	ldr	x8, [x19]
000000000064e2ac	ldr	x8, [x8, #0x20]
000000000064e2b0	mov	x0, x19
000000000064e2b4	blr	x8
000000000064e2b8	mov	x23, x0
000000000064e2bc	mov	x0, x22
000000000064e2c0	mov	w1, #-0x1
000000000064e2c4	bl	__ZNK5ccSet7NextMemEi
000000000064e2c8	mov	x1, x0
000000000064e2cc	ldr	x8, [x23]
000000000064e2d0	ldr	x8, [x8, #0x198]
000000000064e2d4	mov	x0, x23
000000000064e2d8	blr	x8
000000000064e2dc	mov	x23, x0
000000000064e2e0	ldr	x8, [x19]
000000000064e2e4	ldr	x8, [x8, #0x20]
000000000064e2e8	mov	x0, x19
000000000064e2ec	blr	x8
000000000064e2f0	mov	x24, x0
000000000064e2f4	mov	x0, x22
000000000064e2f8	bl	__ZNK5ccSet7LastMemEv
000000000064e2fc	mov	x1, x0
000000000064e300	ldr	x8, [x24]
000000000064e304	ldr	x8, [x8, #0x198]
000000000064e308	mov	x0, x24
000000000064e30c	blr	x8
000000000064e310	ldr	w8, [x23, #0x14]
000000000064e314	ldr	w9, [x0, #0x14]
000000000064e318	cmp	w8, w9
000000000064e31c	b.ne	0x64e418
000000000064e320	mov	x22, x0
000000000064e324	ldr	x8, [x21]
000000000064e328	ldr	x8, [x8, #0x20]
000000000064e32c	mov	x0, x21
000000000064e330	blr	x8
000000000064e334	cbz	w0, 0x64e340
000000000064e338	ldr	w8, [x23, #0x30]
000000000064e33c	cbz	w8, 0x64e36c
000000000064e340	ldr	w8, [x22, #0x30]
000000000064e344	cbz	w8, 0x64e36c
000000000064e348	ldr	x8, [x21]
000000000064e34c	ldr	x8, [x8, #0x20]
000000000064e350	mov	x0, x21
000000000064e354	blr	x8
000000000064e358	tbnz	w0, #0x0, 0x64e418
000000000064e35c	ldr	w8, [x23, #0x30]
000000000064e360	ldr	w9, [x22, #0x30]
000000000064e364	cmp	w8, w9
000000000064e368	b.ne	0x64e418
000000000064e36c	ldr	w8, [x23, #0x34]
000000000064e370	ldr	w9, [x22, #0x34]
000000000064e374	cmp	w8, w9
000000000064e378	b.ne	0x64e418
000000000064e37c	ldrh	w8, [x23, #0x38]
000000000064e380	ldrh	w9, [x22, #0x38]
000000000064e384	eor	w8, w9, w8
000000000064e388	cbz	w8, 0x64e3e4
000000000064e38c	ldr	x8, [x19, #0x258]
000000000064e390	cmp	x8, #0x0
000000000064e394	csel	x0, x25, x8, eq
000000000064e398	add	x8, sp, #0x58
000000000064e39c	bl	__ZNK15SNParentHydride20GetAllPrincipalAtomsEv
000000000064e3a0	ldr	x8, [x19]
000000000064e3a4	ldr	x8, [x8, #0x20]
000000000064e3a8	mov	x0, x19
000000000064e3ac	blr	x8
000000000064e3b0	ldr	w1, [x23, #0x14]
000000000064e3b4	mov	x8, sp
000000000064e3b8	mov	w2, #0x0
000000000064e3bc	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
000000000064e3c0	add	x0, sp, #0x58
000000000064e3c4	mov	x1, sp
000000000064e3c8	bl	__ZNK5ccSet10IntersectsERKS_
000000000064e3cc	tbz	w0, #0x0, 0x64e3f8
000000000064e3d0	mov	x0, sp
000000000064e3d4	bl	__ZN5ccSetD1Ev
000000000064e3d8	add	x0, sp, #0x58
000000000064e3dc	bl	__ZN5ccSetD1Ev
000000000064e3e0	b	0x64e418
000000000064e3e4	ldr	w8, [x23, #0x3c]
000000000064e3e8	ldr	w9, [x22, #0x3c]
000000000064e3ec	cmp	w8, w9
000000000064e3f0	b.eq	0x64e1b4
000000000064e3f4	b	0x64e418
000000000064e3f8	ldr	w21, [x23, #0x3c]
000000000064e3fc	ldr	w22, [x22, #0x3c]
000000000064e400	mov	x0, sp
000000000064e404	bl	__ZN5ccSetD1Ev
000000000064e408	add	x0, sp, #0x58
000000000064e40c	bl	__ZN5ccSetD1Ev
000000000064e410	cmp	w21, w22
000000000064e414	b.eq	0x64e1b4
000000000064e418	ldr	x8, [x19]
000000000064e41c	ldr	x8, [x8, #0xd8]
000000000064e420	mov	x0, x19
000000000064e424	blr	x8
000000000064e428	cbz	w0, 0x64e180
000000000064e42c	ldr	x8, [x19]
000000000064e430	ldr	x8, [x8, #0xe8]
000000000064e434	mov	x0, x19
000000000064e438	blr	x8
000000000064e43c	cbz	w0, 0x64e468
000000000064e440	cmp	x26, #0x1
000000000064e444	b.eq	0x64e1b4
000000000064e448	cmp	x26, #0x2
000000000064e44c	b.ne	0x64e180
000000000064e450	ldr	x8, [x19]
000000000064e454	ldr	x8, [x8, #0x10]
000000000064e458	mov	x0, x19
000000000064e45c	blr	x8
000000000064e460	tbz	w0, #0x0, 0x64e180
000000000064e464	b	0x64e1b4
000000000064e468	ldr	x8, [x19, #0x258]
000000000064e46c	cmp	x8, #0x0
000000000064e470	csel	x0, x25, x8, eq
000000000064e474	bl	__ZNK15SNParentHydride22IsSimpleMonocyclicRingEv
000000000064e478	cbz	w0, 0x64e180
000000000064e47c	cmp	x26, #0x1
000000000064e480	b.ne	0x64e180
000000000064e484	cbz	w20, 0x64e1b4
000000000064e488	b	0x64e180
000000000064e48c	mov	x19, x0
000000000064e490	mov	x0, sp
000000000064e494	bl	__ZN5ccSetD1Ev
000000000064e498	b	0x64e4a0
000000000064e49c	mov	x19, x0
000000000064e4a0	add	x0, sp, #0x58
000000000064e4a4	bl	__ZN5ccSetD1Ev
000000000064e4a8	mov	x0, x19
000000000064e4ac	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNFunctionalNameSyntax::GetRankedMatches(ccMolecule const&, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>> const&) const`

- **符号原名**：`__ZNK22SNFunctionalNameSyntax16GetRankedMatchesERK10ccMoleculeRKNSt3__16vectorI12SNQueryMatchNS3_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：181 行

```asm
0000000000643040	sub	sp, sp, #0xa0
0000000000643044	stp	x28, x27, [sp, #0x40]
0000000000643048	stp	x26, x25, [sp, #0x50]
000000000064304c	stp	x24, x23, [sp, #0x60]
0000000000643050	stp	x22, x21, [sp, #0x70]
0000000000643054	stp	x20, x19, [sp, #0x80]
0000000000643058	stp	x29, x30, [sp, #0x90]
000000000064305c	add	x29, sp, #0x90
0000000000643060	mov	x20, x2
0000000000643064	mov	x21, x1
0000000000643068	mov	x19, x8
000000000064306c	bl	__Z15GetChalcogenSetv
0000000000643070	add	x8, sp, #0x18
0000000000643074	add	x9, x8, #0x8
0000000000643078	stp	xzr, xzr, [sp, #0x20]
000000000064307c	str	x9, [sp, #0x18]
0000000000643080	ldp	x23, x8, [x20]
0000000000643084	cmp	x23, x8
0000000000643088	b.eq	0x6432ac
000000000064308c	mov	x22, x0
0000000000643090	str	x9, [sp]
0000000000643094	adrp	x24, 865 ; 0x9a4000
0000000000643098	ldr	x24, [x24, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000064309c	add	x28, sp, #0x14
00000000006430a0	str	xzr, [sp, #0x10]
00000000006430a4	add	x25, x23, #0x10
00000000006430a8	ldr	w0, [x23, #0x64]
00000000006430ac	tbz	w0, #0x1f, 0x6430bc
00000000006430b0	mov	x0, x25
00000000006430b4	bl	__ZNK5ccSet14CountTotalBitsEv
00000000006430b8	str	w0, [x23, #0x64]
00000000006430bc	str	w0, [sp, #0xc]
00000000006430c0	mov	x0, x25
00000000006430c4	mov	w1, #-0x1
00000000006430c8	bl	__ZNK5ccSet7NextMemEi
00000000006430cc	mov	x26, x0
00000000006430d0	cmn	w26, #0x1
00000000006430d4	b.eq	0x64312c
00000000006430d8	ldr	x8, [x21]
00000000006430dc	ldr	x8, [x8, #0x198]
00000000006430e0	mov	x0, x21
00000000006430e4	mov	x1, x26
00000000006430e8	blr	x8
00000000006430ec	ldr	w27, [x0, #0x14]
00000000006430f0	mov	x0, x22
00000000006430f4	mov	x1, x27
00000000006430f8	bl	__ZNK5ccSet5IsMemEi
00000000006430fc	cbz	w0, 0x64310c
0000000000643100	ldr	w8, [sp, #0x10]
0000000000643104	add	w8, w8, #0x1
0000000000643108	str	w8, [sp, #0x10]
000000000064310c	ldr	w8, [sp, #0x14]
0000000000643110	add	w8, w8, w27
0000000000643114	str	w8, [sp, #0x14]
0000000000643118	mov	x0, x25
000000000064311c	mov	x1, x26
0000000000643120	bl	__ZNK5ccSet7NextMemEi
0000000000643124	mov	x26, x0
0000000000643128	b	0x6430d0
000000000064312c	add	x8, sp, #0x10
0000000000643130	str	x8, [sp, #0x38]
0000000000643134	add	x0, sp, #0x18
0000000000643138	add	x1, sp, #0x10
000000000064313c	add	x3, sp, #0x38
0000000000643140	add	x4, sp, #0x30
0000000000643144	mov	x2, x24
0000000000643148	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3mapIiNS2_IiNS_6vectorI12SNQueryMatchNS_9allocatorIS4_EEEENS_4lessIiEENS5_INS_4pairIKiS7_EEEEEENS_7greaterIiEENS5_INSA_ISB_SE_EEEEEEEENS_19__map_value_compareIiSK_SG_Lb1EEENS5_ISK_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRSB_EEENST_IJEEEEEENSA_INS_15__tree_iteratorISK_PNS_11__tree_nodeISK_PvEElEEbEERKT_DpOT0_
000000000064314c	add	x0, x0, #0x28
0000000000643150	add	x8, sp, #0xc
0000000000643154	str	x8, [sp, #0x38]
0000000000643158	add	x1, sp, #0xc
000000000064315c	add	x3, sp, #0x38
0000000000643160	add	x4, sp, #0x30
0000000000643164	mov	x2, x24
0000000000643168	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3mapIiNS_6vectorI12SNQueryMatchNS_9allocatorIS4_EEEENS_4lessIiEENS5_INS_4pairIKiS7_EEEEEEEENS_19__map_value_compareIiSF_NS_7greaterIiEELb1EEENS5_ISF_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRSB_EEENSQ_IJEEEEEENSA_INS_15__tree_iteratorISF_PNS_11__tree_nodeISF_PvEElEEbEERKT_DpOT0_
000000000064316c	add	x0, x0, #0x28
0000000000643170	str	x28, [sp, #0x38]
0000000000643174	add	x1, sp, #0x14
0000000000643178	add	x3, sp, #0x38
000000000064317c	add	x4, sp, #0x30
0000000000643180	mov	x2, x24
0000000000643184	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorI12SNQueryMatchNS_9allocatorIS3_EEEEEENS_19__map_value_compareIiS7_NS_4lessIiEELb1EEENS4_IS7_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS7_PNS_11__tree_nodeIS7_PvEElEEbEERKT_DpOT0_
0000000000643188	add	x0, x0, #0x28
000000000064318c	mov	x1, x23
0000000000643190	bl	__ZNSt3__16vectorI12SNQueryMatchNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
0000000000643194	add	x23, x23, #0x180
0000000000643198	ldr	x8, [x20, #0x8]
000000000064319c	cmp	x23, x8
00000000006431a0	b.ne	0x6430a0
00000000006431a4	ldr	x20, [sp, #0x18]
00000000006431a8	stp	xzr, xzr, [x19, #0x8]
00000000006431ac	str	xzr, [x19]
00000000006431b0	ldr	x25, [sp]
00000000006431b4	cmp	x20, x25
00000000006431b8	b.eq	0x6432b4
00000000006431bc	ldr	x22, [x20, #0x28]
00000000006431c0	add	x21, x20, #0x30
00000000006431c4	cmp	x22, x21
00000000006431c8	b.eq	0x643270
00000000006431cc	ldr	x24, [x22, #0x28]
00000000006431d0	add	x23, x22, #0x30
00000000006431d4	cmp	x24, x23
00000000006431d8	b.eq	0x643238
00000000006431dc	add	x1, x24, #0x28
00000000006431e0	ldp	x8, x9, [x19, #0x8]
00000000006431e4	cmp	x8, x9
00000000006431e8	b.eq	0x6431f8
00000000006431ec	mov	x0, x19
00000000006431f0	bl	__ZNSt3__16vectorINS0_I12SNQueryMatchNS_9allocatorIS1_EEEENS2_IS4_EEE22__construct_one_at_endB8ue170006IJRKS4_EEEvDpOT_
00000000006431f4	b	0x643200
00000000006431f8	mov	x0, x19
00000000006431fc	bl	__ZNSt3__16vectorINS0_I12SNQueryMatchNS_9allocatorIS1_EEEENS2_IS4_EEE21__push_back_slow_pathIRKS4_EEvOT_
0000000000643200	ldr	x9, [x24, #0x8]
0000000000643204	cbz	x9, 0x643218
0000000000643208	mov	x8, x9
000000000064320c	ldr	x9, [x9]
0000000000643210	cbnz	x9, 0x643208
0000000000643214	b	0x64322c
0000000000643218	ldr	x8, [x24, #0x10]
000000000064321c	ldr	x9, [x8]
0000000000643220	cmp	x9, x24
0000000000643224	mov	x24, x8
0000000000643228	b.ne	0x643218
000000000064322c	mov	x24, x8
0000000000643230	cmp	x8, x23
0000000000643234	b.ne	0x6431dc
0000000000643238	ldr	x9, [x22, #0x8]
000000000064323c	cbz	x9, 0x643250
0000000000643240	mov	x8, x9
0000000000643244	ldr	x9, [x9]
0000000000643248	cbnz	x9, 0x643240
000000000064324c	b	0x643264
0000000000643250	ldr	x8, [x22, #0x10]
0000000000643254	ldr	x9, [x8]
0000000000643258	cmp	x9, x22
000000000064325c	mov	x22, x8
0000000000643260	b.ne	0x643250
0000000000643264	mov	x22, x8
0000000000643268	cmp	x8, x21
000000000064326c	b.ne	0x6431cc
0000000000643270	ldr	x9, [x20, #0x8]
0000000000643274	cbz	x9, 0x643288
0000000000643278	mov	x8, x9
000000000064327c	ldr	x9, [x9]
0000000000643280	cbnz	x9, 0x643278
0000000000643284	b	0x64329c
0000000000643288	ldr	x8, [x20, #0x10]
000000000064328c	ldr	x9, [x8]
0000000000643290	cmp	x9, x20
0000000000643294	mov	x20, x8
0000000000643298	b.ne	0x643288
000000000064329c	mov	x20, x8
00000000006432a0	cmp	x8, x25
00000000006432a4	b.ne	0x6431bc
00000000006432a8	b	0x6432b4
00000000006432ac	stp	xzr, xzr, [x19]
00000000006432b0	str	xzr, [x19, #0x10]
00000000006432b4	ldr	x1, [sp, #0x20]
00000000006432b8	add	x0, sp, #0x18
00000000006432bc	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3mapIiNS2_IiNS_6vectorI12SNQueryMatchNS_9allocatorIS4_EEEENS_4lessIiEENS5_INS_4pairIKiS7_EEEEEENS_7greaterIiEENS5_INSA_ISB_SE_EEEEEEEENS_19__map_value_compareIiSK_SG_Lb1EEENS5_ISK_EEE7destroyEPNS_11__tree_nodeISK_PvEE
00000000006432c0	ldp	x29, x30, [sp, #0x90]
00000000006432c4	ldp	x20, x19, [sp, #0x80]
00000000006432c8	ldp	x22, x21, [sp, #0x70]
00000000006432cc	ldp	x24, x23, [sp, #0x60]
00000000006432d0	ldp	x26, x25, [sp, #0x50]
00000000006432d4	ldp	x28, x27, [sp, #0x40]
00000000006432d8	add	sp, sp, #0xa0
00000000006432dc	ret
00000000006432e0	b	0x6432e8
00000000006432e4	b	0x6432e8
00000000006432e8	mov	x20, x0
00000000006432ec	b	0x643300
00000000006432f0	mov	x20, x0
00000000006432f4	str	x19, [sp, #0x38]
00000000006432f8	add	x0, sp, #0x38
00000000006432fc	bl	__ZNSt3__16vectorINS0_I12SNQueryMatchNS_9allocatorIS1_EEEENS2_IS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000643300	ldr	x1, [sp, #0x20]
0000000000643304	add	x0, sp, #0x18
0000000000643308	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3mapIiNS2_IiNS_6vectorI12SNQueryMatchNS_9allocatorIS4_EEEENS_4lessIiEENS5_INS_4pairIKiS7_EEEEEENS_7greaterIiEENS5_INSA_ISB_SE_EEEEEEEENS_19__map_value_compareIiSK_SG_Lb1EEENS5_ISK_EEE7destroyEPNS_11__tree_nodeISK_PvEE
000000000064330c	mov	x0, x20
0000000000643310	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNFunctionalNameSyntax::GetName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const`

- **符号原名**：`__ZNK22SNFunctionalNameSyntax7GetNameERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：133 行

```asm
0000000000642e2c	sub	sp, sp, #0x100
0000000000642e30	stp	x24, x23, [sp, #0xc0]
0000000000642e34	stp	x22, x21, [sp, #0xd0]
0000000000642e38	stp	x20, x19, [sp, #0xe0]
0000000000642e3c	stp	x29, x30, [sp, #0xf0]
0000000000642e40	add	x29, sp, #0xf0
0000000000642e44	mov	x19, x2
0000000000642e48	mov	x20, x1
0000000000642e4c	mov	x21, x0
0000000000642e50	mov	x22, x8
0000000000642e54	ldp	x23, x8, [x2]
0000000000642e58	cmp	x23, x8
0000000000642e5c	b.ne	0x642e6c
0000000000642e60	mov	w0, #0x490
0000000000642e64	bl	__Z16ThrowSNExceptioni
0000000000642e68	ldr	x23, [x19]
0000000000642e6c	add	x1, x23, #0x10
0000000000642e70	add	x0, sp, #0x68
0000000000642e74	bl	__ZN5ccSetC1ERKS_
0000000000642e78	ldr	w23, [x23, #0x8]
0000000000642e7c	str	w23, [sp, #0x64]
0000000000642e80	ldr	x8, [x20]
0000000000642e84	ldr	x8, [x8, #0x20]
0000000000642e88	mov	x0, x20
0000000000642e8c	blr	x8
0000000000642e90	tbnz	w23, #0x1f, 0x642eb8
0000000000642e94	ldr	x8, [x0]
0000000000642e98	ldr	x8, [x8, #0x130]
0000000000642e9c	blr	x8
0000000000642ea0	cmp	w0, w23
0000000000642ea4	b.le	0x642eb8
0000000000642ea8	add	x0, sp, #0x68
0000000000642eac	mov	x1, x23
0000000000642eb0	mov	w2, #0x0
0000000000642eb4	bl	__ZN5ccSet6SetMemEib
0000000000642eb8	ldr	x8, [x20]
0000000000642ebc	ldr	x8, [x8, #0x10]
0000000000642ec0	mov	x0, x20
0000000000642ec4	blr	x8
0000000000642ec8	tbnz	w0, #0x0, 0x642f20
0000000000642ecc	ldr	x8, [x20, #0x258]
0000000000642ed0	add	x9, x20, #0x260
0000000000642ed4	cmp	x8, #0x0
0000000000642ed8	csel	x0, x9, x8, eq
0000000000642edc	add	x8, sp, #0x8
0000000000642ee0	bl	__ZNK15SNParentHydride20GetAllPrincipalAtomsEv
0000000000642ee4	add	x0, sp, #0x8
0000000000642ee8	add	x1, sp, #0x68
0000000000642eec	bl	__ZNK5ccSet10IntersectsERKS_
0000000000642ef0	mov	x23, x0
0000000000642ef4	add	x0, sp, #0x8
0000000000642ef8	bl	__ZN5ccSetD1Ev
0000000000642efc	tbz	w23, #0x0, 0x642f20
0000000000642f00	ldr	x8, [x21]
0000000000642f04	ldr	x9, [x8, #0x100]
0000000000642f08	mov	x8, x22
0000000000642f0c	mov	x0, x21
0000000000642f10	mov	x1, x20
0000000000642f14	mov	x2, x19
0000000000642f18	blr	x9
0000000000642f1c	b	0x642ff0
0000000000642f20	add	x0, sp, #0x8
0000000000642f24	mov	w1, #-0x1
0000000000642f28	bl	__ZN5ccSetC1Ei
0000000000642f2c	ldr	x8, [x21]
0000000000642f30	ldr	x8, [x8, #0x58]
0000000000642f34	mov	x0, x21
0000000000642f38	blr	x8
0000000000642f3c	mov	x23, x0
0000000000642f40	ldr	x8, [x20]
0000000000642f44	ldr	x8, [x8, #0x10]
0000000000642f48	mov	x0, x20
0000000000642f4c	blr	x8
0000000000642f50	cbz	w0, 0x642f70
0000000000642f54	ldr	x8, [x20]
0000000000642f58	ldr	x8, [x8, #0x220]
0000000000642f5c	mov	x0, x20
0000000000642f60	blr	x8
0000000000642f64	mov	x1, x0
0000000000642f68	add	x0, sp, #0x8
0000000000642f6c	bl	__ZN5ccSetpLERKS_
0000000000642f70	ldr	x8, [x20]
0000000000642f74	ldr	x8, [x8, #0x10]
0000000000642f78	mov	x0, x20
0000000000642f7c	blr	x8
0000000000642f80	cbz	w0, 0x642fa4
0000000000642f84	ldp	x9, x8, [x19]
0000000000642f88	sub	x8, x8, x9
0000000000642f8c	cmp	x8, #0x68
0000000000642f90	b.ne	0x642fa4
0000000000642f94	add	x0, sp, #0x68
0000000000642f98	add	x1, sp, #0x8
0000000000642f9c	bl	__ZNK5ccSet10IntersectsERKS_
0000000000642fa0	tbnz	w0, #0x0, 0x642fc0
0000000000642fa4	cbz	w23, 0x642fc8
0000000000642fa8	ldr	x8, [x20]
0000000000642fac	ldr	x8, [x8, #0x98]
0000000000642fb0	add	x1, sp, #0x64
0000000000642fb4	mov	x0, x20
0000000000642fb8	blr	x8
0000000000642fbc	tbz	w0, #0x0, 0x642fc8
0000000000642fc0	mov	w8, #0x21
0000000000642fc4	b	0x642fcc
0000000000642fc8	mov	w8, #0x1f
0000000000642fcc	ldr	x9, [x21]
0000000000642fd0	ldr	x9, [x9, x8, lsl #3]
0000000000642fd4	mov	x8, x22
0000000000642fd8	mov	x0, x21
0000000000642fdc	mov	x1, x20
0000000000642fe0	mov	x2, x19
0000000000642fe4	blr	x9
0000000000642fe8	add	x0, sp, #0x8
0000000000642fec	bl	__ZN5ccSetD1Ev
0000000000642ff0	add	x0, sp, #0x68
0000000000642ff4	bl	__ZN5ccSetD1Ev
0000000000642ff8	ldp	x29, x30, [sp, #0xf0]
0000000000642ffc	ldp	x20, x19, [sp, #0xe0]
0000000000643000	ldp	x22, x21, [sp, #0xd0]
0000000000643004	ldp	x24, x23, [sp, #0xc0]
0000000000643008	add	sp, sp, #0x100
000000000064300c	ret
0000000000643010	b	0x643024
0000000000643014	b	0x64301c
0000000000643018	b	0x64301c
000000000064301c	mov	x19, x0
0000000000643020	b	0x643030
0000000000643024	mov	x19, x0
0000000000643028	add	x0, sp, #0x8
000000000064302c	bl	__ZN5ccSetD1Ev
0000000000643030	add	x0, sp, #0x68
0000000000643034	bl	__ZN5ccSetD1Ev
0000000000643038	mov	x0, x19
000000000064303c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNFunctionalNameSyntax::NameBaseGroupAsSubstituent(SNNamedObject const&) const`

- **符号原名**：`__ZNK22SNFunctionalNameSyntax26NameBaseGroupAsSubstituentERK13SNNamedObject`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：38 行

```asm
0000000000644478	sub	sp, sp, #0x80
000000000064447c	stp	x20, x19, [sp, #0x60]
0000000000644480	stp	x29, x30, [sp, #0x70]
0000000000644484	add	x29, sp, #0x70
0000000000644488	mov	x19, x1
000000000064448c	ldr	x8, [x1]
0000000000644490	ldr	x8, [x8, #0x10]
0000000000644494	mov	x0, x1
0000000000644498	blr	x8
000000000064449c	cbz	w0, 0x6444e4
00000000006444a0	ldr	x8, [x19, #0x258]
00000000006444a4	add	x9, x19, #0x260
00000000006444a8	cmp	x8, #0x0
00000000006444ac	csel	x0, x9, x8, eq
00000000006444b0	add	x8, sp, #0x8
00000000006444b4	bl	__ZNK15SNParentHydride20GetAllPrincipalAtomsEv
00000000006444b8	ldr	x8, [x19]
00000000006444bc	ldr	x8, [x8, #0x220]
00000000006444c0	mov	x0, x19
00000000006444c4	blr	x8
00000000006444c8	mov	x1, x0
00000000006444cc	add	x0, sp, #0x8
00000000006444d0	bl	__ZNK5ccSet10IntersectsERKS_
00000000006444d4	mov	x19, x0
00000000006444d8	add	x0, sp, #0x8
00000000006444dc	bl	__ZN5ccSetD1Ev
00000000006444e0	b	0x6444e8
00000000006444e4	mov	w19, #0x0
00000000006444e8	mov	x0, x19
00000000006444ec	ldp	x29, x30, [sp, #0x70]
00000000006444f0	ldp	x20, x19, [sp, #0x60]
00000000006444f4	add	sp, sp, #0x80
00000000006444f8	ret
00000000006444fc	mov	x19, x0
0000000000644500	add	x0, sp, #0x8
0000000000644504	bl	__ZN5ccSetD1Ev
0000000000644508	mov	x0, x19
000000000064450c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNFunctionalNameSyntax::GetSubstituentName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const`

- **符号原名**：`__ZNK22SNFunctionalNameSyntax18GetSubstituentNameERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
000000000066d304	stp	x20, x19, [sp, #-0x20]!
000000000066d308	stp	x29, x30, [sp, #0x10]
000000000066d30c	add	x29, sp, #0x10
000000000066d310	mov	x19, x8
000000000066d314	mov	w0, #0x491
000000000066d318	bl	__Z16ThrowSNExceptioni
000000000066d31c	adrp	x1, 680 ; 0x915000
000000000066d320	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000066d324	mov	x0, x19
000000000066d328	ldp	x29, x30, [sp, #0x10]
000000000066d32c	ldp	x20, x19, [sp], #0x20
000000000066d330	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
```

### `SNFunctionalNameSyntax::GetParentSuffixName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const`

- **符号原名**：`__ZNK22SNFunctionalNameSyntax19GetParentSuffixNameERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
000000000066d334	stp	x20, x19, [sp, #-0x20]!
000000000066d338	stp	x29, x30, [sp, #0x10]
000000000066d33c	add	x29, sp, #0x10
000000000066d340	mov	x19, x8
000000000066d344	mov	w0, #0x492
000000000066d348	bl	__Z16ThrowSNExceptioni
000000000066d34c	adrp	x1, 680 ; 0x915000
000000000066d350	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000066d354	mov	x0, x19
000000000066d358	ldp	x29, x30, [sp, #0x10]
000000000066d35c	ldp	x20, x19, [sp], #0x20
000000000066d360	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
```

### `SNFunctionalNameSyntax::GetSubstituentBaseName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const`

- **符号原名**：`__ZNK22SNFunctionalNameSyntax22GetSubstituentBaseNameERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
000000000066d364	stp	x20, x19, [sp, #-0x20]!
000000000066d368	stp	x29, x30, [sp, #0x10]
000000000066d36c	add	x29, sp, #0x10
000000000066d370	mov	x19, x8
000000000066d374	mov	w0, #0x493
000000000066d378	bl	__Z16ThrowSNExceptioni
000000000066d37c	adrp	x1, 680 ; 0x915000
000000000066d380	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000066d384	mov	x0, x19
000000000066d388	ldp	x29, x30, [sp, #0x10]
000000000066d38c	ldp	x20, x19, [sp], #0x20
000000000066d390	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
```

