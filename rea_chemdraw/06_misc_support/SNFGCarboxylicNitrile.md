# 类反汇编规范：`SNFGCarboxylicNitrile`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：10

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNFGCarboxylicNitrile::GetTrivialName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&, bool&, ccSet&, ccSet&, bool, bool&, ccSet*, SNFixedLocants**) const` | 160 | Complex |
| `SNFGCarboxylicNitrile::GetReplacements(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 57 | Complex |
| `SNFGCarboxylicNitrile::~SNFGCarboxylicNitrile()` | 1 | Trivial/Inline |
| `SNFGCarboxylicNitrile::~SNFGCarboxylicNitrile()` | 1 | Trivial/Inline |
| `SNFGCarboxylicNitrile::GetNLocant(SNNamedObject const&, SNFunctionalGroup const*, std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>> const&, bool) const` | 4 | Trivial/Inline |
| `SNFGCarboxylicNitrile::GetSubstituentName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 4 | Trivial/Inline |
| `SNFGCarboxylicNitrile::GetMultiplierPrefix(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 4 | Trivial/Inline |
| `SNFGCarboxylicNitrile::GetTrivialNameSuffix(SNNamedObject const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 4 | Trivial/Inline |
| `SNFGCarboxylicNitrile::GetSuffixFirstWord(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 4 | Trivial/Inline |
| `SNFGCarboxylicNitrile::GetSuffixSecondWord(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 4 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNFGCarboxylicNitrile::GetTrivialName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&, bool&, ccSet&, ccSet&, bool, bool&, ccSet*, SNFixedLocants**) const`

- **符号原名**：`__ZNK21SNFGCarboxylicNitrile14GetTrivialNameERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEERbR5ccSetSD_bSB_PSC_PP14SNFixedLocants`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：160 行

```asm
0000000000650068	sub	sp, sp, #0xf0
000000000065006c	stp	x28, x27, [sp, #0x90]
0000000000650070	stp	x26, x25, [sp, #0xa0]
0000000000650074	stp	x24, x23, [sp, #0xb0]
0000000000650078	stp	x22, x21, [sp, #0xc0]
000000000065007c	stp	x20, x19, [sp, #0xd0]
0000000000650080	stp	x29, x30, [sp, #0xe0]
0000000000650084	add	x29, sp, #0xe0
0000000000650088	mov	x22, x7
000000000065008c	mov	x27, x6
0000000000650090	mov	x23, x5
0000000000650094	mov	x24, x4
0000000000650098	str	x3, [sp, #0x30]
000000000065009c	mov	x25, x2
00000000006500a0	mov	x26, x1
00000000006500a4	mov	x21, x0
00000000006500a8	mov	x20, x8
00000000006500ac	ldr	x8, [x1]
00000000006500b0	ldr	x8, [x8, #0x20]
00000000006500b4	mov	x0, x1
00000000006500b8	blr	x8
00000000006500bc	mov	x28, x0
00000000006500c0	ldr	x8, [x0]
00000000006500c4	ldr	x8, [x8, #0x130]
00000000006500c8	blr	x8
00000000006500cc	mov	x19, x0
00000000006500d0	add	x8, sp, #0x38
00000000006500d4	mov	x0, x28
00000000006500d8	mov	w1, #0x1
00000000006500dc	mov	w2, #0x0
00000000006500e0	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
00000000006500e4	ldr	w0, [sp, #0x8c]
00000000006500e8	tbz	w0, #0x1f, 0x6500f8
00000000006500ec	add	x0, sp, #0x38
00000000006500f0	bl	__ZNK5ccSet14CountTotalBitsEv
00000000006500f4	str	w0, [sp, #0x8c]
00000000006500f8	stp	x21, x20, [sp, #0x20]
00000000006500fc	sub	w19, w19, w0
0000000000650100	add	x0, sp, #0x38
0000000000650104	bl	__ZN5ccSetD1Ev
0000000000650108	ldp	x9, x8, [x25]
000000000065010c	sub	x8, x8, x9
0000000000650110	cmp	x8, #0x68
0000000000650114	b.ne	0x6501f0
0000000000650118	cmp	w19, #0x2
000000000065011c	b.ne	0x650250
0000000000650120	ldr	x8, [x28]
0000000000650124	ldr	x8, [x8, #0x130]
0000000000650128	mov	x0, x28
000000000065012c	blr	x8
0000000000650130	cmp	w0, #0x1
0000000000650134	b.lt	0x650250
0000000000650138	str	w27, [sp, #0x14]
000000000065013c	str	x22, [sp, #0x18]
0000000000650140	mov	w22, #0x0
0000000000650144	mov	w21, #0x0
0000000000650148	mov	w20, #0x0
000000000065014c	add	w27, w0, #0x1
0000000000650150	sub	w19, w27, #0x2
0000000000650154	ldr	x8, [x28]
0000000000650158	ldr	x8, [x8, #0x198]
000000000065015c	mov	x0, x28
0000000000650160	mov	x1, x19
0000000000650164	blr	x8
0000000000650168	ldr	w8, [x0, #0x14]
000000000065016c	cmp	w8, #0x7
0000000000650170	b.eq	0x6501a0
0000000000650174	cmp	w8, #0x6
0000000000650178	b.ne	0x6501a4
000000000065017c	add	w22, w22, #0x1
0000000000650180	ldr	x8, [x28]
0000000000650184	ldr	x8, [x8, #0x198]
0000000000650188	mov	x0, x28
000000000065018c	mov	x1, x19
0000000000650190	blr	x8
0000000000650194	ldr	w8, [x0, #0x30]
0000000000650198	add	w20, w8, w20
000000000065019c	b	0x6501a4
00000000006501a0	add	w21, w21, #0x1
00000000006501a4	sub	w27, w27, #0x1
00000000006501a8	cmp	w27, #0x1
00000000006501ac	b.hi	0x650150
00000000006501b0	cmp	w22, #0x1
00000000006501b4	ldr	x22, [sp, #0x18]
00000000006501b8	ldr	w27, [sp, #0x14]
00000000006501bc	b.ne	0x650250
00000000006501c0	cmp	w21, #0x1
00000000006501c4	b.ne	0x650250
00000000006501c8	ldr	x8, [sp, #0x30]
00000000006501cc	strb	wzr, [x8]
00000000006501d0	ldr	x8, [x26]
00000000006501d4	ldr	x8, [x8, #0x10]
00000000006501d8	mov	x0, x26
00000000006501dc	blr	x8
00000000006501e0	cbz	w0, 0x65029c
00000000006501e4	adrp	x1, 739 ; 0x933000
00000000006501e8	add	x1, x1, #0xe56 ; literal pool for: "cyano"
00000000006501ec	b	0x6502bc
00000000006501f0	cmp	x8, #0xd0
00000000006501f4	b.ne	0x650250
00000000006501f8	cmp	w19, #0x4
00000000006501fc	b.ne	0x650250
0000000000650200	ldr	x8, [x26]
0000000000650204	ldr	x8, [x8, #0x10]
0000000000650208	mov	x0, x26
000000000065020c	blr	x8
0000000000650210	tbnz	w0, #0x0, 0x650250
0000000000650214	ldr	x8, [x28]
0000000000650218	ldr	x8, [x8, #0x130]
000000000065021c	mov	x0, x28
0000000000650220	blr	x8
0000000000650224	cmp	w0, #0x1
0000000000650228	b.lt	0x650250
000000000065022c	add	w19, w0, #0x1
0000000000650230	sub	w1, w19, #0x2
0000000000650234	ldr	x8, [x28]
0000000000650238	ldr	x8, [x8, #0x198]
000000000065023c	mov	x0, x28
0000000000650240	blr	x8
0000000000650244	sub	w19, w19, #0x1
0000000000650248	cmp	w19, #0x1
000000000065024c	b.hi	0x650230
0000000000650250	ldp	x9, x8, [x29, #0x10]
0000000000650254	stp	x9, x8, [sp]
0000000000650258	ldp	x0, x8, [sp, #0x20]
000000000065025c	mov	x1, x26
0000000000650260	mov	x2, x25
0000000000650264	ldr	x3, [sp, #0x30]
0000000000650268	mov	x4, x24
000000000065026c	mov	x5, x23
0000000000650270	mov	x6, x27
0000000000650274	mov	x7, x22
0000000000650278	bl	__ZNK8SNFGAcid14GetTrivialNameERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEERbR5ccSetSD_bSB_PSC_PP14SNFixedLocants
000000000065027c	ldp	x29, x30, [sp, #0xe0]
0000000000650280	ldp	x20, x19, [sp, #0xd0]
0000000000650284	ldp	x22, x21, [sp, #0xc0]
0000000000650288	ldp	x24, x23, [sp, #0xb0]
000000000065028c	ldp	x26, x25, [sp, #0xa0]
0000000000650290	ldp	x28, x27, [sp, #0x90]
0000000000650294	add	sp, sp, #0xf0
0000000000650298	ret
000000000065029c	cmn	w20, #0x1
00000000006502a0	b.eq	0x6502b4
00000000006502a4	cbnz	w20, 0x6502c8
00000000006502a8	adrp	x1, 745 ; 0x939000
00000000006502ac	add	x1, x1, #0xdd3 ; literal pool for: "hydrogen cyanide"
00000000006502b0	b	0x6502bc
00000000006502b4	adrp	x1, 745 ; 0x939000
00000000006502b8	add	x1, x1, #0xde4 ; literal pool for: "cyanide"
00000000006502bc	ldr	x0, [sp, #0x28]
00000000006502c0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006502c4	b	0x65027c
00000000006502c8	mov	w0, #0x3f5
00000000006502cc	bl	__Z16ThrowSNExceptioni
00000000006502d0	b	0x650250
00000000006502d4	mov	x19, x0
00000000006502d8	add	x0, sp, #0x38
00000000006502dc	bl	__ZN5ccSetD1Ev
00000000006502e0	mov	x0, x19
00000000006502e4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNFGCarboxylicNitrile::GetReplacements(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const`

- **符号原名**：`__ZNK21SNFGCarboxylicNitrile15GetReplacementsERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：57 行

```asm
000000000066a714	stp	x22, x21, [sp, #-0x30]!
000000000066a718	stp	x20, x19, [sp, #0x10]
000000000066a71c	stp	x29, x30, [sp, #0x20]
000000000066a720	add	x29, sp, #0x20
000000000066a724	mov	x19, x2
000000000066a728	mov	x20, x1
000000000066a72c	mov	x22, x0
000000000066a730	mov	x21, x8
000000000066a734	ldp	x9, x8, [x2]
000000000066a738	sub	x8, x8, x9
000000000066a73c	asr	x8, x8, #3
000000000066a740	mov	x9, #0x4ec5
000000000066a744	movk	x9, #0xc4ec, lsl #16
000000000066a748	movk	x9, #0xec4e, lsl #32
000000000066a74c	movk	x9, #0x4ec4, lsl #48
000000000066a750	mul	x8, x8, x9
000000000066a754	cmp	x8, #0x2
000000000066a758	b.ls	0x66a784
000000000066a75c	ldr	x8, [x22]
000000000066a760	ldr	x3, [x8, #0x140]
000000000066a764	mov	x8, x21
000000000066a768	mov	x0, x22
000000000066a76c	mov	x1, x20
000000000066a770	mov	x2, x19
000000000066a774	ldp	x29, x30, [sp, #0x20]
000000000066a778	ldp	x20, x19, [sp, #0x10]
000000000066a77c	ldp	x22, x21, [sp], #0x30
000000000066a780	br	x3
000000000066a784	ldr	x8, [x20]
000000000066a788	ldr	x8, [x8, #0xd8]
000000000066a78c	mov	x0, x20
000000000066a790	blr	x8
000000000066a794	cbz	w0, 0x66a7ac
000000000066a798	ldr	x8, [x20]
000000000066a79c	ldr	x8, [x8, #0xe8]
000000000066a7a0	mov	x0, x20
000000000066a7a4	blr	x8
000000000066a7a8	cbz	w0, 0x66a75c
000000000066a7ac	ldr	x8, [x20]
000000000066a7b0	ldr	x8, [x8, #0xf8]
000000000066a7b4	mov	x0, x20
000000000066a7b8	blr	x8
000000000066a7bc	cbz	w0, 0x66a7dc
000000000066a7c0	ldr	x8, [x19]
000000000066a7c4	add	x1, x8, #0x8
000000000066a7c8	ldr	x8, [x20]
000000000066a7cc	ldr	x8, [x8, #0x98]
000000000066a7d0	mov	x0, x20
000000000066a7d4	blr	x8
000000000066a7d8	tbz	w0, #0x0, 0x66a75c
000000000066a7dc	adrp	x1, 683 ; 0x915000
000000000066a7e0	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000066a7e4	mov	x0, x21
000000000066a7e8	ldp	x29, x30, [sp, #0x20]
000000000066a7ec	ldp	x20, x19, [sp, #0x10]
000000000066a7f0	ldp	x22, x21, [sp], #0x30
000000000066a7f4	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
```

