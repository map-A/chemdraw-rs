# 类反汇编规范：`SNQueryGroupConfig`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：12

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNQueryGroupConfig::SNQueryGroupConfig(SNQueryGroupConfig const&)` | 95 | Complex |
| `SNQueryGroupConfig::~SNQueryGroupConfig()` | 48 | Complex |
| `SNQueryGroupConfig::~SNQueryGroupConfig()` | 1 | Trivial/Inline |
| `SNQueryGroupConfig::~SNQueryGroupConfig()` | 5 | Medium |
| `SNQueryGroupConfig::SNQueryGroupConfig()` | 90 | Complex |
| `SNQueryGroupConfig::SNQueryGroupConfig(void (*)(SNQueryGroup*), std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 90 | Complex |
| `SNQueryGroupConfig::SNQueryGroupConfig(void (*)(SNQueryGroup*), std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `SNQueryGroupConfig::SNQueryGroupConfig(SNQueryGroupConfigOpts const&, ccMolecule*, void (*)(SNQueryGroup*), molecularBaseType const&, char const*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 398 | Complex |
| `SNQueryGroupConfig::SNQueryGroupConfig(SNQueryGroupConfigOpts const&, ccMolecule*, void (*)(SNQueryGroup*), molecularBaseType const&, char const*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `SNQueryGroupConfig::GetABAS()` | 13 | Medium |
| `SNQueryGroupConfig::QualifiesForSearch(ccMolecule const&, bool) const` | 367 | Complex |
| `SNQueryGroupConfig::GetImpl() const` | 9 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNQueryGroupConfig::SNQueryGroupConfig(SNQueryGroupConfigOpts const&, ccMolecule*, void (*)(SNQueryGroup*), molecularBaseType const&, char const*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN18SNQueryGroupConfigC2ERK22SNQueryGroupConfigOptsP10ccMoleculePFvP12SNQueryGroupERK17molecularBaseTypePKcRKNSt3__112basic_stringIcNSE_11char_traitsIcEENSE_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：398 行

```asm
000000000061bcf0	sub	sp, sp, #0x1a0
000000000061bcf4	stp	x28, x27, [sp, #0x140]
000000000061bcf8	stp	x26, x25, [sp, #0x150]
000000000061bcfc	stp	x24, x23, [sp, #0x160]
000000000061bd00	stp	x22, x21, [sp, #0x170]
000000000061bd04	stp	x20, x19, [sp, #0x180]
000000000061bd08	stp	x29, x30, [sp, #0x190]
000000000061bd0c	add	x29, sp, #0x190
000000000061bd10	mov	x24, x6
000000000061bd14	mov	x23, x5
000000000061bd18	mov	x20, x4
000000000061bd1c	mov	x25, x3
000000000061bd20	mov	x21, x2
000000000061bd24	mov	x19, x0
000000000061bd28	bl	__ZN22SNQueryGroupConfigOptsC2ERKS_
000000000061bd2c	adrp	x8, 935 ; 0x9c2000
000000000061bd30	add	x8, x8, #0x870
000000000061bd34	add	x8, x8, #0x10
000000000061bd38	str	x8, [x0]
000000000061bd3c	mov	w8, #0x1
000000000061bd40	strb	w8, [x0, #0x588]
000000000061bd44	str	x21, [x0, #0x590]
000000000061bd48	add	x8, x0, #0x598
000000000061bd4c	movi.2d	v0, #0000000000000000
000000000061bd50	str	q0, [x8]
000000000061bd54	ldr	w8, [x20]
000000000061bd58	str	w8, [x0, #0x5a8]
000000000061bd5c	add	x20, x0, #0x5c8
000000000061bd60	add	x8, x0, #0x5d0
000000000061bd64	str	xzr, [x0, #0x5d0]
000000000061bd68	str	xzr, [x0, #0x5d8]
000000000061bd6c	str	x8, [x0, #0x5c8]
000000000061bd70	add	x21, x0, #0x5e0
000000000061bd74	add	x8, x0, #0x5e8
000000000061bd78	str	xzr, [x0, #0x5e8]
000000000061bd7c	str	xzr, [x0, #0x5f0]
000000000061bd80	str	x8, [x0, #0x5e0]
000000000061bd84	add	x0, x0, #0x5f8
000000000061bd88	str	x0, [sp, #0x8]
000000000061bd8c	mov	x1, x23
000000000061bd90	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000061bd94	add	x23, x19, #0x610
000000000061bd98	ldrsb	w8, [x24, #0x17]
000000000061bd9c	tbnz	w8, #0x1f, 0x61bdb4
000000000061bda0	ldr	q0, [x24]
000000000061bda4	ldr	x8, [x24, #0x10]
000000000061bda8	str	x8, [x23, #0x10]
000000000061bdac	str	q0, [x23]
000000000061bdb0	b	0x61bdc0
000000000061bdb4	ldp	x1, x2, [x24]
000000000061bdb8	mov	x0, x23
000000000061bdbc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000061bdc0	add	x24, x19, #0x628
000000000061bdc4	mov	x0, x24
000000000061bdc8	mov	w1, #-0x1
000000000061bdcc	bl	__ZN5ccSetC1Ei
000000000061bdd0	str	x25, [x19, #0x680]
000000000061bdd4	ldr	x28, [x19, #0x558]
000000000061bdd8	add	x22, x19, #0x560
000000000061bddc	cmp	x28, x22
000000000061bde0	b.eq	0x61be74
000000000061bde4	ldr	x0, [x19, #0x590]
000000000061bde8	ldr	w1, [x28, #0x20]
000000000061bdec	ldr	x8, [x0]
000000000061bdf0	ldr	x8, [x8, #0x190]
000000000061bdf4	blr	x8
000000000061bdf8	bl	__ZN10ccMolecule13MakeQueryAtomERK6ccAtom
000000000061bdfc	mov	x25, x0
000000000061be00	add	x1, x28, #0x28
000000000061be04	bl	__ZN11ccQueryAtom13SetFlexChargeERK5ccSet
000000000061be08	ldr	x26, [x19, #0x590]
000000000061be0c	ldr	w27, [x28, #0x20]
000000000061be10	ldr	x8, [x26]
000000000061be14	ldr	x8, [x8, #0x190]
000000000061be18	mov	x0, x26
000000000061be1c	mov	x1, x27
000000000061be20	blr	x8
000000000061be24	bl	__ZN6ccAtom6DeleteEv
000000000061be28	sxtw	x8, w27
000000000061be2c	ldr	x9, [x26, #0xe0]
000000000061be30	str	xzr, [x9, x8, lsl #3]
000000000061be34	ldr	x9, [x26, #0xe0]
000000000061be38	str	x25, [x9, x8, lsl #3]
000000000061be3c	ldr	x9, [x28, #0x8]
000000000061be40	cbz	x9, 0x61be54
000000000061be44	mov	x8, x9
000000000061be48	ldr	x9, [x9]
000000000061be4c	cbnz	x9, 0x61be44
000000000061be50	b	0x61be68
000000000061be54	ldr	x8, [x28, #0x10]
000000000061be58	ldr	x9, [x8]
000000000061be5c	cmp	x9, x28
000000000061be60	mov	x28, x8
000000000061be64	b.ne	0x61be54
000000000061be68	mov	x28, x8
000000000061be6c	cmp	x8, x22
000000000061be70	b.ne	0x61bde4
000000000061be74	ldr	x8, [x19, #0x568]
000000000061be78	cbz	x8, 0x61be8c
000000000061be7c	ldr	x0, [x19, #0x590]
000000000061be80	ldr	x8, [x0]
000000000061be84	ldr	x8, [x8, #0x28]
000000000061be88	blr	x8
000000000061be8c	ldr	x0, [x19, #0x590]
000000000061be90	ldr	x8, [x0]
000000000061be94	ldr	x8, [x8, #0x70]
000000000061be98	mov	w1, #0x1
000000000061be9c	blr	x8
000000000061bea0	ldr	x0, [x19, #0x590]
000000000061bea4	ldr	x8, [x0]
000000000061bea8	ldr	x8, [x8, #0x130]
000000000061beac	blr	x8
000000000061beb0	cmp	w0, #0x1
000000000061beb4	b.lt	0x61bf94
000000000061beb8	mov	w27, #0x0
000000000061bebc	add	w28, w0, #0x1
000000000061bec0	add	x22, sp, #0x80
000000000061bec4	adrp	x25, 905 ; 0x9a4000
000000000061bec8	ldr	x25, [x25, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000061becc	sub	w26, w28, #0x2
000000000061bed0	ldr	x0, [x19, #0x590]
000000000061bed4	ldr	x8, [x0]
000000000061bed8	ldr	x8, [x8, #0x190]
000000000061bedc	mov	x1, x26
000000000061bee0	blr	x8
000000000061bee4	ldr	w8, [x0, #0x14]
000000000061bee8	str	w8, [sp, #0x80]
000000000061beec	sub	w8, w8, #0x1
000000000061bef0	cmp	w8, #0x6c
000000000061bef4	b.hi	0x61bf20
000000000061bef8	stur	x22, [x29, #-0xb8]
000000000061befc	add	x1, sp, #0x80
000000000061bf00	sub	x3, x29, #0xb8
000000000061bf04	add	x4, sp, #0x28
000000000061bf08	mov	x0, x20
000000000061bf0c	mov	x2, x25
000000000061bf10	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000061bf14	ldr	w8, [x0, #0x20]
000000000061bf18	add	w8, w8, #0x1
000000000061bf1c	str	w8, [x0, #0x20]
000000000061bf20	ldr	x0, [x19, #0x590]
000000000061bf24	ldr	x8, [x0]
000000000061bf28	ldr	x8, [x8, #0x190]
000000000061bf2c	mov	x1, x26
000000000061bf30	blr	x8
000000000061bf34	bl	__ZNK6ccAtom16IsSimpleHydrogenEv
000000000061bf38	tbnz	w0, #0x0, 0x61bf84
000000000061bf3c	ldr	x0, [x19, #0x590]
000000000061bf40	ldr	x8, [x0]
000000000061bf44	ldr	x8, [x8, #0x190]
000000000061bf48	mov	x1, x26
000000000061bf4c	blr	x8
000000000061bf50	ldr	x8, [x0]
000000000061bf54	ldr	x8, [x8, #0x28]
000000000061bf58	blr	x8
000000000061bf5c	add	w27, w27, #0x1
000000000061bf60	tbnz	w0, #0x0, 0x61bf84
000000000061bf64	ldr	w1, [sp, #0x80]
000000000061bf68	cmp	w1, #0x6
000000000061bf6c	b.eq	0x61bf84
000000000061bf70	cmp	w1, #0xde
000000000061bf74	b.eq	0x61bf84
000000000061bf78	mov	x0, x24
000000000061bf7c	mov	w2, #0x1
000000000061bf80	bl	__ZN5ccSet6SetMemEib
000000000061bf84	sub	w28, w28, #0x1
000000000061bf88	cmp	w28, #0x1
000000000061bf8c	b.hi	0x61becc
000000000061bf90	b	0x61bf98
000000000061bf94	mov	w27, #0x0
000000000061bf98	mov	w25, #0x0
000000000061bf9c	add	x22, sp, #0x80
000000000061bfa0	adrp	x26, 905 ; 0x9a4000
000000000061bfa4	ldr	x26, [x26, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000061bfa8	ldr	x0, [x19, #0x590]
000000000061bfac	ldr	x8, [x0]
000000000061bfb0	ldr	x8, [x8, #0x138]
000000000061bfb4	blr	x8
000000000061bfb8	cmp	w25, w0
000000000061bfbc	b.ge	0x61c018
000000000061bfc0	ldr	x0, [x19, #0x590]
000000000061bfc4	ldr	x8, [x0]
000000000061bfc8	ldr	x8, [x8, #0x1a0]
000000000061bfcc	mov	x1, x25
000000000061bfd0	blr	x8
000000000061bfd4	ldr	w8, [x0, #0x1c]
000000000061bfd8	str	w8, [sp, #0x80]
000000000061bfdc	sub	w8, w8, #0x1
000000000061bfe0	cmp	w8, #0x2
000000000061bfe4	b.hi	0x61c010
000000000061bfe8	stur	x22, [x29, #-0xb8]
000000000061bfec	add	x1, sp, #0x80
000000000061bff0	sub	x3, x29, #0xb8
000000000061bff4	add	x4, sp, #0x28
000000000061bff8	mov	x0, x21
000000000061bffc	mov	x2, x26
000000000061c000	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000061c004	ldr	w8, [x0, #0x20]
000000000061c008	add	w8, w8, #0x1
000000000061c00c	str	w8, [x0, #0x20]
000000000061c010	add	w25, w25, #0x1
000000000061c014	b	0x61bfa8
000000000061c018	str	w27, [x19, #0x5ac]
000000000061c01c	ldr	x0, [x19, #0x590]
000000000061c020	ldr	x8, [x0]
000000000061c024	ldr	x8, [x8, #0x138]
000000000061c028	blr	x8
000000000061c02c	str	w0, [x19, #0x5b0]
000000000061c030	ldr	x0, [x19, #0x590]
000000000061c034	bl	__Z13ccGetRingInfoRK10ccMolecule
000000000061c038	mov	x25, x0
000000000061c03c	ldr	w0, [x0, #0x59c]
000000000061c040	tbz	w0, #0x1f, 0x61c050
000000000061c044	add	x0, x25, #0x548
000000000061c048	bl	__ZNK5ccSet14CountTotalBitsEv
000000000061c04c	str	w0, [x25, #0x59c]
000000000061c050	str	w0, [x19, #0x5b4]
000000000061c054	ldr	x0, [x19, #0x590]
000000000061c058	bl	__Z13ccGetRingInfoRK10ccMolecule
000000000061c05c	ldr	x8, [x0, #0x440]
000000000061c060	ldr	x9, [x0, #0x438]
000000000061c064	sub	x8, x8, x9
000000000061c068	lsr	x8, x8, #3
000000000061c06c	mov	w9, #0x8ba3
000000000061c070	movk	w9, #0xba2e, lsl #16
000000000061c074	mul	w8, w8, w9
000000000061c078	str	w8, [x19, #0x5bc]
000000000061c07c	str	wzr, [x19, #0x5c0]
000000000061c080	str	wzr, [x19, #0x5b8]
000000000061c084	cmp	w8, #0x1
000000000061c088	b.lt	0x61c1bc
000000000061c08c	mov	w25, #0x0
000000000061c090	add	x26, sp, #0x10
000000000061c094	ldr	x0, [x19, #0x590]
000000000061c098	bl	__Z13ccGetRingInfoRK10ccMolecule
000000000061c09c	sub	x8, x29, #0xb8
000000000061c0a0	mov	x1, x25
000000000061c0a4	mov	w2, #0x0
000000000061c0a8	bl	__ZNK10ccRingInfo15GetRBlocksRingsEiNS_8RingTypeE
000000000061c0ac	ldur	w0, [x29, #-0x64]
000000000061c0b0	tbnz	w0, #0x1f, 0x61c0c8
000000000061c0b4	ldr	w8, [x19, #0x5b8]
000000000061c0b8	cmp	w8, w0
000000000061c0bc	csel	w8, w8, w0, gt
000000000061c0c0	str	w8, [x19, #0x5b8]
000000000061c0c4	b	0x61c0f4
000000000061c0c8	sub	x0, x29, #0xb8
000000000061c0cc	bl	__ZNK5ccSet14CountTotalBitsEv
000000000061c0d0	stur	w0, [x29, #-0x64]
000000000061c0d4	ldr	w8, [x19, #0x5b8]
; ... (truncated 148 instructions)
```

### `SNQueryGroupConfig::QualifiesForSearch(ccMolecule const&, bool) const`

- **符号原名**：`__ZNK18SNQueryGroupConfig18QualifiesForSearchERK10ccMoleculeb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：367 行

```asm
000000000061c7a0	sub	sp, sp, #0x190
000000000061c7a4	stp	x28, x27, [sp, #0x130]
000000000061c7a8	stp	x26, x25, [sp, #0x140]
000000000061c7ac	stp	x24, x23, [sp, #0x150]
000000000061c7b0	stp	x22, x21, [sp, #0x160]
000000000061c7b4	stp	x20, x19, [sp, #0x170]
000000000061c7b8	stp	x29, x30, [sp, #0x180]
000000000061c7bc	add	x29, sp, #0x180
000000000061c7c0	mov	x21, x2
000000000061c7c4	mov	x20, x1
000000000061c7c8	mov	x19, x0
000000000061c7cc	ldr	x8, [x1]
000000000061c7d0	ldr	x8, [x8, #0x130]
000000000061c7d4	mov	x0, x1
000000000061c7d8	blr	x8
000000000061c7dc	ldr	w8, [x19, #0x5ac]
000000000061c7e0	cmp	w0, w8
000000000061c7e4	b.lt	0x61cb10
000000000061c7e8	ldr	x8, [x20]
000000000061c7ec	ldr	x8, [x8, #0x138]
000000000061c7f0	mov	x0, x20
000000000061c7f4	blr	x8
000000000061c7f8	ldr	w8, [x19, #0x5b0]
000000000061c7fc	cmp	w0, w8
000000000061c800	b.lt	0x61cb10
000000000061c804	tbz	w21, #0x0, 0x61c99c
000000000061c808	mov	x0, x20
000000000061c80c	bl	__Z13ccGetRingInfoRK10ccMolecule
000000000061c810	mov	x21, x0
000000000061c814	ldr	w0, [x0, #0x59c]
000000000061c818	tbz	w0, #0x1f, 0x61c828
000000000061c81c	add	x0, x21, #0x548
000000000061c820	bl	__ZNK5ccSet14CountTotalBitsEv
000000000061c824	str	w0, [x21, #0x59c]
000000000061c828	ldr	w8, [x19, #0x5b4]
000000000061c82c	cmp	w0, w8
000000000061c830	b.lt	0x61cb10
000000000061c834	ldr	x9, [x21, #0x440]
000000000061c838	ldr	x10, [x21, #0x438]
000000000061c83c	sub	x9, x9, x10
000000000061c840	lsr	x9, x9, #3
000000000061c844	mov	w10, #0x8ba3
000000000061c848	movk	w10, #0xba2e, lsl #16
000000000061c84c	mul	w9, w9, w10
000000000061c850	ldr	w10, [x19, #0x5bc]
000000000061c854	cmp	w10, w9
000000000061c858	b.gt	0x61cb10
000000000061c85c	cmp	w8, #0x3
000000000061c860	b.lt	0x61c9f8
000000000061c864	cmp	w9, #0x1
000000000061c868	b.lt	0x61c9d8
000000000061c86c	mov	w22, #0x0
000000000061c870	mov	w24, #0x0
000000000061c874	mov	w23, #0x0
000000000061c878	mov	w25, #0x8ba3
000000000061c87c	movk	w25, #0xba2e, lsl #16
000000000061c880	add	x26, sp, #0x8
000000000061c884	sub	x8, x29, #0xb0
000000000061c888	mov	x0, x21
000000000061c88c	mov	x1, x22
000000000061c890	mov	w2, #0x0
000000000061c894	bl	__ZNK10ccRingInfo15GetRBlocksRingsEiNS_8RingTypeE
000000000061c898	ldur	w0, [x29, #-0x5c]
000000000061c89c	tbnz	w0, #0x1f, 0x61c8ac
000000000061c8a0	cmp	w23, w0
000000000061c8a4	csel	w23, w23, w0, gt
000000000061c8a8	b	0x61c8d0
000000000061c8ac	sub	x0, x29, #0xb0
000000000061c8b0	bl	__ZNK5ccSet14CountTotalBitsEv
000000000061c8b4	stur	w0, [x29, #-0x5c]
000000000061c8b8	cmp	w23, w0
000000000061c8bc	csel	w23, w23, w0, gt
000000000061c8c0	tbz	w0, #0x1f, 0x61c8d0
000000000061c8c4	sub	x0, x29, #0xb0
000000000061c8c8	bl	__ZNK5ccSet14CountTotalBitsEv
000000000061c8cc	stur	w0, [x29, #-0x5c]
000000000061c8d0	cmp	w0, #0x2
000000000061c8d4	b.gt	0x61c8f4
000000000061c8d8	tbz	w0, #0x1f, 0x61c8e8
000000000061c8dc	sub	x0, x29, #0xb0
000000000061c8e0	bl	__ZNK5ccSet14CountTotalBitsEv
000000000061c8e4	stur	w0, [x29, #-0x5c]
000000000061c8e8	cmp	w24, w0
000000000061c8ec	csel	w24, w24, w0, gt
000000000061c8f0	b	0x61c970
000000000061c8f4	add	x0, sp, #0x78
000000000061c8f8	mov	w1, #-0x1
000000000061c8fc	bl	__ZN5ccSetC1Ei
000000000061c900	add	x0, sp, #0x20
000000000061c904	mov	w1, #-0x1
000000000061c908	bl	__ZN5ccSetC1Ei
000000000061c90c	stp	xzr, xzr, [sp, #0x8]
000000000061c910	str	xzr, [sp, #0x18]
000000000061c914	sub	x1, x29, #0xb0
000000000061c918	add	x2, sp, #0x78
000000000061c91c	add	x3, sp, #0x20
000000000061c920	add	x4, sp, #0x8
000000000061c924	mov	x0, x20
000000000061c928	bl	__Z24ccGetLongestChainOfRingsRK10ccMoleculeRK5ccSetRS2_S5_RNSt3__16vectorINS7_IiNS6_9allocatorIiEEEENS8_ISA_EEEE
000000000061c92c	ldp	x8, x9, [sp, #0x8]
000000000061c930	cmp	x8, x9
000000000061c934	b.eq	0x61c948
000000000061c938	ldp	x8, x9, [x8]
000000000061c93c	sub	x8, x9, x8
000000000061c940	asr	x8, x8, #2
000000000061c944	b	0x61c94c
000000000061c948	mov	x8, #0x0
000000000061c94c	cmp	w24, w8
000000000061c950	csel	w24, w24, w8, gt
000000000061c954	stur	x26, [x29, #-0x58]
000000000061c958	sub	x0, x29, #0x58
000000000061c95c	bl	__ZNSt3__16vectorINS0_IiNS_9allocatorIiEEEENS1_IS3_EEE16__destroy_vectorclB8ue170006Ev
000000000061c960	add	x0, sp, #0x20
000000000061c964	bl	__ZN5ccSetD1Ev
000000000061c968	add	x0, sp, #0x78
000000000061c96c	bl	__ZN5ccSetD1Ev
000000000061c970	sub	x0, x29, #0xb0
000000000061c974	bl	__ZN5ccSetD1Ev
000000000061c978	add	w22, w22, #0x1
000000000061c97c	ldr	x8, [x21, #0x440]
000000000061c980	ldr	x9, [x21, #0x438]
000000000061c984	sub	x8, x8, x9
000000000061c988	lsr	x8, x8, #3
000000000061c98c	mul	w8, w8, w25
000000000061c990	cmp	w22, w8
000000000061c994	b.lt	0x61c884
000000000061c998	b	0x61c9e0
000000000061c99c	ldr	x8, [x20]
000000000061c9a0	ldr	x8, [x8, #0x130]
000000000061c9a4	mov	x0, x20
000000000061c9a8	blr	x8
000000000061c9ac	ldr	w8, [x19, #0x5ac]
000000000061c9b0	cmp	w0, w8
000000000061c9b4	b.ne	0x61cb10
000000000061c9b8	ldr	x8, [x20]
000000000061c9bc	ldr	x8, [x8, #0x138]
000000000061c9c0	mov	x0, x20
000000000061c9c4	blr	x8
000000000061c9c8	ldr	w8, [x19, #0x5b0]
000000000061c9cc	cmp	w0, w8
000000000061c9d0	b.eq	0x61c808
000000000061c9d4	b	0x61cb10
000000000061c9d8	mov	w23, #0x0
000000000061c9dc	mov	w24, #0x0
000000000061c9e0	ldr	w8, [x19, #0x5c0]
000000000061c9e4	cmp	w24, w8
000000000061c9e8	b.lt	0x61cb10
000000000061c9ec	ldr	w8, [x19, #0x5b8]
000000000061c9f0	cmp	w23, w8
000000000061c9f4	b.lt	0x61cb10
000000000061c9f8	add	x21, x19, #0x628
000000000061c9fc	mov	x0, x21
000000000061ca00	mov	w1, #-0x1
000000000061ca04	bl	__ZNK5ccSet7NextMemEi
000000000061ca08	mov	x22, x0
000000000061ca0c	mov	w23, #0x0
000000000061ca10	cmp	w22, #0xdc
000000000061ca14	b.eq	0x61ca48
000000000061ca18	cmn	w22, #0x1
000000000061ca1c	b.eq	0x61ca60
000000000061ca20	sub	x8, x29, #0xb0
000000000061ca24	mov	x0, x20
000000000061ca28	mov	x1, x22
000000000061ca2c	mov	w2, #0x0
000000000061ca30	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
000000000061ca34	ldur	w24, [x29, #-0x60]
000000000061ca38	sub	x0, x29, #0xb0
000000000061ca3c	bl	__ZN5ccSetD1Ev
000000000061ca40	cmn	w24, #0x1
000000000061ca44	b.eq	0x61ca60
000000000061ca48	add	w23, w23, #0x1
000000000061ca4c	mov	x0, x21
000000000061ca50	mov	x1, x22
000000000061ca54	bl	__ZNK5ccSet7NextMemEi
000000000061ca58	mov	x22, x0
000000000061ca5c	b	0x61ca10
000000000061ca60	ldr	w0, [x19, #0x67c]
000000000061ca64	tbz	w0, #0x1f, 0x61ca74
000000000061ca68	mov	x0, x21
000000000061ca6c	bl	__ZNK5ccSet14CountTotalBitsEv
000000000061ca70	str	w0, [x19, #0x67c]
000000000061ca74	cmp	w0, w23
000000000061ca78	b.ne	0x61cb10
000000000061ca7c	mov	w21, #0x0
000000000061ca80	sub	x8, x29, #0xb0
000000000061ca84	add	x8, x8, #0x8
000000000061ca88	stp	xzr, xzr, [x29, #-0xa8]
000000000061ca8c	stur	x8, [x29, #-0xb0]
000000000061ca90	add	x8, sp, #0x78
000000000061ca94	add	x8, x8, #0x8
000000000061ca98	stp	xzr, xzr, [sp, #0x80]
000000000061ca9c	str	x8, [sp, #0x78]
000000000061caa0	add	x23, sp, #0x8
000000000061caa4	adrp	x22, 904 ; 0x9a4000
000000000061caa8	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000061caac	ldr	x8, [x20]
000000000061cab0	ldr	x8, [x8, #0x130]
000000000061cab4	mov	x0, x20
000000000061cab8	blr	x8
000000000061cabc	cmp	w21, w0
000000000061cac0	b.ge	0x61cb38
000000000061cac4	ldr	x8, [x20]
000000000061cac8	ldr	x8, [x8, #0x198]
000000000061cacc	mov	x0, x20
000000000061cad0	mov	x1, x21
000000000061cad4	blr	x8
000000000061cad8	ldr	w8, [x0, #0x14]
000000000061cadc	str	w8, [sp, #0x8]
000000000061cae0	str	x23, [sp, #0x20]
000000000061cae4	sub	x0, x29, #0xb0
000000000061cae8	add	x1, sp, #0x8
000000000061caec	add	x3, sp, #0x20
000000000061caf0	sub	x4, x29, #0x58
000000000061caf4	mov	x2, x22
000000000061caf8	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000061cafc	ldr	w8, [x0, #0x20]
000000000061cb00	add	w8, w8, #0x1
000000000061cb04	str	w8, [x0, #0x20]
000000000061cb08	add	w21, w21, #0x1
000000000061cb0c	b	0x61caac
000000000061cb10	mov	w19, #0x0
000000000061cb14	mov	x0, x19
000000000061cb18	ldp	x29, x30, [sp, #0x180]
000000000061cb1c	ldp	x20, x19, [sp, #0x170]
000000000061cb20	ldp	x22, x21, [sp, #0x160]
000000000061cb24	ldp	x24, x23, [sp, #0x150]
000000000061cb28	ldp	x26, x25, [sp, #0x140]
000000000061cb2c	ldp	x28, x27, [sp, #0x130]
000000000061cb30	add	sp, sp, #0x190
000000000061cb34	ret
000000000061cb38	mov	w21, #0x0
000000000061cb3c	add	x23, sp, #0x8
000000000061cb40	adrp	x22, 904 ; 0x9a4000
000000000061cb44	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000061cb48	ldr	x8, [x20]
000000000061cb4c	ldr	x8, [x8, #0x138]
000000000061cb50	mov	x0, x20
000000000061cb54	blr	x8
000000000061cb58	cmp	w21, w0
000000000061cb5c	b.ge	0x61cbac
000000000061cb60	ldr	x8, [x20]
000000000061cb64	ldr	x8, [x8, #0x1a8]
000000000061cb68	mov	x0, x20
000000000061cb6c	mov	x1, x21
000000000061cb70	blr	x8
000000000061cb74	ldr	w8, [x0, #0x1c]
000000000061cb78	str	w8, [sp, #0x8]
000000000061cb7c	str	x23, [sp, #0x20]
000000000061cb80	add	x0, sp, #0x78
000000000061cb84	add	x1, sp, #0x8
; ... (truncated 117 instructions)
```

### `SNQueryGroupConfig::SNQueryGroupConfig(SNQueryGroupConfig const&)`

- **符号原名**：`__ZN18SNQueryGroupConfigC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：95 行

```asm
00000000001cfd88	stp	x26, x25, [sp, #-0x50]!
00000000001cfd8c	stp	x24, x23, [sp, #0x10]
00000000001cfd90	stp	x22, x21, [sp, #0x20]
00000000001cfd94	stp	x20, x19, [sp, #0x30]
00000000001cfd98	stp	x29, x30, [sp, #0x40]
00000000001cfd9c	add	x29, sp, #0x40
00000000001cfda0	mov	x23, x1
00000000001cfda4	mov	x19, x0
00000000001cfda8	bl	__ZN22SNQueryGroupConfigOptsC2Ev
00000000001cfdac	adrp	x8, 2035 ; 0x9c2000
00000000001cfdb0	add	x8, x8, #0x870
00000000001cfdb4	add	x8, x8, #0x10
00000000001cfdb8	str	x8, [x0]
00000000001cfdbc	add	x20, x0, #0x5c8
00000000001cfdc0	add	x8, x0, #0x5d0
00000000001cfdc4	str	xzr, [x0, #0x5d8]
00000000001cfdc8	str	xzr, [x0, #0x5d0]
00000000001cfdcc	str	x8, [x0, #0x5c8]
00000000001cfdd0	add	x21, x0, #0x5e0
00000000001cfdd4	add	x8, x0, #0x5e8
00000000001cfdd8	str	xzr, [x0, #0x5f0]
00000000001cfddc	str	xzr, [x0, #0x5e8]
00000000001cfde0	str	x8, [x0, #0x5e0]
00000000001cfde4	add	x22, x0, #0x5f8
00000000001cfde8	add	x24, x0, #0x610
00000000001cfdec	add	x25, x0, #0x628
00000000001cfdf0	movi.2d	v0, #0000000000000000
00000000001cfdf4	stp	q0, q0, [x22]
00000000001cfdf8	str	q0, [x22, #0x20]
00000000001cfdfc	mov	x0, x25
00000000001cfe00	mov	w1, #-0x1
00000000001cfe04	bl	__ZN5ccSetC1Ei
00000000001cfe08	mov	x0, x19
00000000001cfe0c	mov	x1, x23
00000000001cfe10	bl	__ZN22SNQueryGroupConfigOptsaSERKS_
00000000001cfe14	add	x8, x19, #0x588
00000000001cfe18	add	x9, x23, #0x588
00000000001cfe1c	ldp	q0, q1, [x9]
00000000001cfe20	ldr	q2, [x9, #0x20]
00000000001cfe24	ldur	q3, [x9, #0x2c]
00000000001cfe28	stur	q3, [x8, #0x2c]
00000000001cfe2c	stp	q1, q2, [x8, #0x10]
00000000001cfe30	str	q0, [x8]
00000000001cfe34	cmp	x19, x23
00000000001cfe38	b.eq	0x1cfe5c
00000000001cfe3c	ldr	x1, [x23, #0x5c8]
00000000001cfe40	add	x2, x23, #0x5d0
00000000001cfe44	mov	x0, x20
00000000001cfe48	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SH_
00000000001cfe4c	ldr	x1, [x23, #0x5e0]
00000000001cfe50	add	x2, x23, #0x5e8
00000000001cfe54	mov	x0, x21
00000000001cfe58	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SH_
00000000001cfe5c	add	x1, x23, #0x5f8
00000000001cfe60	mov	x0, x22
00000000001cfe64	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001cfe68	add	x1, x23, #0x610
00000000001cfe6c	mov	x0, x24
00000000001cfe70	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001cfe74	add	x1, x23, #0x628
00000000001cfe78	mov	x0, x25
00000000001cfe7c	bl	__ZN5ccSetaSERKS_
00000000001cfe80	ldr	x8, [x23, #0x680]
00000000001cfe84	str	x8, [x19, #0x680]
00000000001cfe88	strb	wzr, [x19, #0x588]
00000000001cfe8c	mov	x0, x19
00000000001cfe90	ldp	x29, x30, [sp, #0x40]
00000000001cfe94	ldp	x20, x19, [sp, #0x30]
00000000001cfe98	ldp	x22, x21, [sp, #0x20]
00000000001cfe9c	ldp	x24, x23, [sp, #0x10]
00000000001cfea0	ldp	x26, x25, [sp], #0x50
00000000001cfea4	ret
00000000001cfea8	mov	x23, x0
00000000001cfeac	b	0x1cfebc
00000000001cfeb0	mov	x23, x0
00000000001cfeb4	mov	x0, x25
00000000001cfeb8	bl	__ZN5ccSetD1Ev
00000000001cfebc	ldrsb	w8, [x19, #0x627]
00000000001cfec0	tbz	w8, #0x1f, 0x1cfecc
00000000001cfec4	ldr	x0, [x24]
00000000001cfec8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001cfecc	ldrsb	w8, [x19, #0x60f]
00000000001cfed0	tbz	w8, #0x1f, 0x1cfedc
00000000001cfed4	ldr	x0, [x22]
00000000001cfed8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001cfedc	ldr	x1, [x19, #0x5e8]
00000000001cfee0	mov	x0, x21
00000000001cfee4	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001cfee8	ldr	x1, [x19, #0x5d0]
00000000001cfeec	mov	x0, x20
00000000001cfef0	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001cfef4	mov	x0, x19
00000000001cfef8	bl	__ZN22SNQueryGroupConfigOptsD2Ev
00000000001cfefc	mov	x0, x23
00000000001cff00	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNQueryGroupConfig::SNQueryGroupConfig()`

- **符号原名**：`__ZN18SNQueryGroupConfigC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：90 行

```asm
000000000055bfd4	sub	sp, sp, #0x60
000000000055bfd8	stp	x24, x23, [sp, #0x20]
000000000055bfdc	stp	x22, x21, [sp, #0x30]
000000000055bfe0	stp	x20, x19, [sp, #0x40]
000000000055bfe4	stp	x29, x30, [sp, #0x50]
000000000055bfe8	add	x29, sp, #0x50
000000000055bfec	mov	x19, x0
000000000055bff0	bl	__ZN22SNQueryGroupConfigOptsC2Ev
000000000055bff4	adrp	x8, 1127 ; 0x9c2000
000000000055bff8	add	x8, x8, #0x870
000000000055bffc	add	x8, x8, #0x10
000000000055c000	str	x8, [x0]
000000000055c004	mov	w8, #0x1
000000000055c008	strb	w8, [x0, #0x588]
000000000055c00c	mov	w0, #0x118
000000000055c010	bl	0x889298 ; symbol stub for: __Znwm
000000000055c014	mov	x21, x0
000000000055c018	bl	__ZN10ccMoleculeC1Ev
000000000055c01c	str	x21, [x19, #0x590]
000000000055c020	add	x8, x19, #0x598
000000000055c024	movi.2d	v0, #0000000000000000
000000000055c028	str	q0, [x8]
000000000055c02c	mov	w8, #0x6d
000000000055c030	str	w8, [x19, #0x5a8]
000000000055c034	add	x8, x19, #0x5ac
000000000055c038	add	x20, x19, #0x5d0
000000000055c03c	str	xzr, [x19, #0x5d8]
000000000055c040	str	xzr, [x19, #0x5d0]
000000000055c044	stp	xzr, xzr, [x8, #0x8]
000000000055c048	str	xzr, [x8]
000000000055c04c	str	x20, [x19, #0x5c8]
000000000055c050	add	x22, x19, #0x5e8
000000000055c054	str	xzr, [x19, #0x5f0]
000000000055c058	str	xzr, [x19, #0x5e8]
000000000055c05c	str	x22, [x19, #0x5e0]
000000000055c060	add	x23, x19, #0x5f8
000000000055c064	add	x21, x19, #0x628
000000000055c068	stp	q0, q0, [x23]
000000000055c06c	str	q0, [x23, #0x20]
000000000055c070	mov	x0, x21
000000000055c074	mov	w1, #-0x1
000000000055c078	bl	__ZN5ccSetC1Ei
000000000055c07c	str	xzr, [x19, #0x680]
000000000055c080	mov	x0, x21
000000000055c084	bl	__ZN5ccSet5clearEv
000000000055c088	mov	x0, x19
000000000055c08c	ldp	x29, x30, [sp, #0x50]
000000000055c090	ldp	x20, x19, [sp, #0x40]
000000000055c094	ldp	x22, x21, [sp, #0x30]
000000000055c098	ldp	x24, x23, [sp, #0x20]
000000000055c09c	add	sp, sp, #0x60
000000000055c0a0	ret
000000000055c0a4	stp	x23, x22, [sp, #0x8]
000000000055c0a8	str	x20, [sp, #0x18]
000000000055c0ac	mov	x20, x0
000000000055c0b0	mov	x0, x21
000000000055c0b4	bl	__ZN5ccSetD1Ev
000000000055c0b8	b	0x55c0c8
000000000055c0bc	stp	x23, x22, [sp, #0x8]
000000000055c0c0	str	x20, [sp, #0x18]
000000000055c0c4	mov	x20, x0
000000000055c0c8	add	x21, x19, #0x5c8
000000000055c0cc	add	x22, x19, #0x5e0
000000000055c0d0	ldrsb	w8, [x19, #0x627]
000000000055c0d4	tbz	w8, #0x1f, 0x55c0e0
000000000055c0d8	ldr	x0, [x19, #0x610]
000000000055c0dc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000055c0e0	ldrsb	w8, [x19, #0x60f]
000000000055c0e4	tbz	w8, #0x1f, 0x55c0f4
000000000055c0e8	ldr	x8, [sp, #0x8]
000000000055c0ec	ldr	x0, [x8]
000000000055c0f0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000055c0f4	ldr	x8, [sp, #0x10]
000000000055c0f8	ldr	x1, [x8]
000000000055c0fc	mov	x0, x22
000000000055c100	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000055c104	ldr	x8, [sp, #0x18]
000000000055c108	ldr	x1, [x8]
000000000055c10c	mov	x0, x21
000000000055c110	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000055c114	b	0x55c12c
000000000055c118	mov	x20, x0
000000000055c11c	mov	x0, x21
000000000055c120	bl	0x889280 ; symbol stub for: __ZdlPv
000000000055c124	b	0x55c12c
000000000055c128	mov	x20, x0
000000000055c12c	mov	x0, x19
000000000055c130	bl	__ZN22SNQueryGroupConfigOptsD2Ev
000000000055c134	mov	x0, x20
000000000055c138	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNQueryGroupConfig::SNQueryGroupConfig(void (*)(SNQueryGroup*), std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN18SNQueryGroupConfigC2EPFvP12SNQueryGroupERKNSt3__112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：90 行

```asm
000000000061bb84	stp	x24, x23, [sp, #-0x40]!
000000000061bb88	stp	x22, x21, [sp, #0x10]
000000000061bb8c	stp	x20, x19, [sp, #0x20]
000000000061bb90	stp	x29, x30, [sp, #0x30]
000000000061bb94	add	x29, sp, #0x30
000000000061bb98	mov	x21, x2
000000000061bb9c	mov	x20, x1
000000000061bba0	mov	x19, x0
000000000061bba4	bl	__ZN22SNQueryGroupConfigOptsC2Ev
000000000061bba8	adrp	x8, 935 ; 0x9c2000
000000000061bbac	add	x8, x8, #0x870
000000000061bbb0	add	x8, x8, #0x10
000000000061bbb4	str	x8, [x0]
000000000061bbb8	mov	w8, #0x1
000000000061bbbc	strb	w8, [x0, #0x588]
000000000061bbc0	mov	w0, #0x118
000000000061bbc4	bl	0x889298 ; symbol stub for: __Znwm
000000000061bbc8	mov	x22, x0
000000000061bbcc	bl	__ZN10ccMoleculeC1Ev
000000000061bbd0	str	x22, [x19, #0x590]
000000000061bbd4	add	x8, x19, #0x598
000000000061bbd8	movi.2d	v0, #0000000000000000
000000000061bbdc	str	q0, [x8]
000000000061bbe0	mov	w8, #0x6d
000000000061bbe4	str	w8, [x19, #0x5a8]
000000000061bbe8	add	x8, x19, #0x5ac
000000000061bbec	add	x23, x19, #0x5d0
000000000061bbf0	str	xzr, [x19, #0x5d8]
000000000061bbf4	str	xzr, [x19, #0x5d0]
000000000061bbf8	stp	xzr, xzr, [x8, #0x8]
000000000061bbfc	str	xzr, [x8]
000000000061bc00	str	x23, [x19, #0x5c8]
000000000061bc04	add	x24, x19, #0x5e8
000000000061bc08	str	xzr, [x19, #0x5e8]
000000000061bc0c	str	xzr, [x19, #0x5f8]
000000000061bc10	str	xzr, [x19, #0x5f0]
000000000061bc14	str	x24, [x19, #0x5e0]
000000000061bc18	str	xzr, [x19, #0x608]
000000000061bc1c	str	xzr, [x19, #0x600]
000000000061bc20	add	x22, x19, #0x610
000000000061bc24	ldrsb	w8, [x21, #0x17]
000000000061bc28	tbnz	w8, #0x1f, 0x61bc40
000000000061bc2c	ldr	q0, [x21]
000000000061bc30	ldr	x8, [x21, #0x10]
000000000061bc34	str	x8, [x22, #0x10]
000000000061bc38	str	q0, [x22]
000000000061bc3c	b	0x61bc4c
000000000061bc40	ldp	x1, x2, [x21]
000000000061bc44	mov	x0, x22
000000000061bc48	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000061bc4c	add	x0, x19, #0x628
000000000061bc50	mov	w1, #-0x1
000000000061bc54	bl	__ZN5ccSetC1Ei
000000000061bc58	str	x20, [x19, #0x680]
000000000061bc5c	mov	x0, x19
000000000061bc60	ldp	x29, x30, [sp, #0x30]
000000000061bc64	ldp	x20, x19, [sp, #0x20]
000000000061bc68	ldp	x22, x21, [sp, #0x10]
000000000061bc6c	ldp	x24, x23, [sp], #0x40
000000000061bc70	ret
000000000061bc74	mov	x20, x0
000000000061bc78	b	0x61bc90
000000000061bc7c	mov	x20, x0
000000000061bc80	ldrsb	w8, [x19, #0x627]
000000000061bc84	tbz	w8, #0x1f, 0x61bc90
000000000061bc88	ldr	x0, [x22]
000000000061bc8c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000061bc90	add	x21, x19, #0x5c8
000000000061bc94	add	x22, x19, #0x5e0
000000000061bc98	ldrsb	w8, [x19, #0x60f]
000000000061bc9c	tbz	w8, #0x1f, 0x61bcac
000000000061bca0	add	x8, x19, #0x5f8
000000000061bca4	ldr	x0, [x8]
000000000061bca8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000061bcac	ldr	x1, [x24]
000000000061bcb0	mov	x0, x22
000000000061bcb4	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000061bcb8	ldr	x1, [x23]
000000000061bcbc	mov	x0, x21
000000000061bcc0	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000061bcc4	b	0x61bcdc
000000000061bcc8	mov	x20, x0
000000000061bccc	mov	x0, x22
000000000061bcd0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000061bcd4	b	0x61bcdc
000000000061bcd8	mov	x20, x0
000000000061bcdc	mov	x0, x19
000000000061bce0	bl	__ZN22SNQueryGroupConfigOptsD2Ev
000000000061bce4	mov	x0, x20
000000000061bce8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNQueryGroupConfig::~SNQueryGroupConfig()`

- **符号原名**：`__ZN18SNQueryGroupConfigD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：48 行

```asm
00000000001cff04	stp	x20, x19, [sp, #-0x20]!
00000000001cff08	stp	x29, x30, [sp, #0x10]
00000000001cff0c	add	x29, sp, #0x10
00000000001cff10	mov	x19, x0
00000000001cff14	adrp	x8, 2035 ; 0x9c2000
00000000001cff18	add	x8, x8, #0x870
00000000001cff1c	add	x8, x8, #0x10
00000000001cff20	str	x8, [x0]
00000000001cff24	ldrb	w8, [x0, #0x588]
00000000001cff28	cbz	w8, 0x1cff74
00000000001cff2c	ldr	x0, [x19, #0x590]
00000000001cff30	cbz	x0, 0x1cff40
00000000001cff34	ldr	x8, [x0]
00000000001cff38	ldr	x8, [x8, #0x8]
00000000001cff3c	blr	x8
00000000001cff40	str	xzr, [x19, #0x590]
00000000001cff44	ldr	x0, [x19, #0x5a0]
00000000001cff48	cbz	x0, 0x1cff58
00000000001cff4c	ldr	x8, [x0]
00000000001cff50	ldr	x8, [x8, #0x8]
00000000001cff54	blr	x8
00000000001cff58	str	xzr, [x19, #0x5a0]
00000000001cff5c	ldr	x0, [x19, #0x598]
00000000001cff60	cbz	x0, 0x1cff70
00000000001cff64	ldr	x8, [x0]
00000000001cff68	ldr	x8, [x8, #0x8]
00000000001cff6c	blr	x8
00000000001cff70	str	xzr, [x19, #0x598]
00000000001cff74	add	x0, x19, #0x628
00000000001cff78	bl	__ZN5ccSetD1Ev
00000000001cff7c	ldrsb	w8, [x19, #0x627]
00000000001cff80	tbz	w8, #0x1f, 0x1cff8c
00000000001cff84	ldr	x0, [x19, #0x610]
00000000001cff88	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001cff8c	ldrsb	w8, [x19, #0x60f]
00000000001cff90	tbz	w8, #0x1f, 0x1cff9c
00000000001cff94	ldr	x0, [x19, #0x5f8]
00000000001cff98	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001cff9c	add	x0, x19, #0x5e0
00000000001cffa0	ldr	x1, [x19, #0x5e8]
00000000001cffa4	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001cffa8	add	x0, x19, #0x5c8
00000000001cffac	ldr	x1, [x19, #0x5d0]
00000000001cffb0	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001cffb4	mov	x0, x19
00000000001cffb8	ldp	x29, x30, [sp, #0x10]
00000000001cffbc	ldp	x20, x19, [sp], #0x20
00000000001cffc0	b	__ZN22SNQueryGroupConfigOptsD2Ev
```

### `SNQueryGroupConfig::GetABAS()`

- **符号原名**：`__ZN18SNQueryGroupConfig7GetABASEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
000000000061c614	stp	x20, x19, [sp, #-0x20]!
000000000061c618	stp	x29, x30, [sp, #0x10]
000000000061c61c	add	x29, sp, #0x10
000000000061c620	mov	x19, x0
000000000061c624	ldr	x0, [x0, #0x5a0]
000000000061c628	ldr	x8, [x0]
000000000061c62c	ldr	x8, [x8, #0x10]
000000000061c630	mov	w1, #0x1
000000000061c634	blr	x8
000000000061c638	ldr	x0, [x19, #0x598]
000000000061c63c	ldp	x29, x30, [sp, #0x10]
000000000061c640	ldp	x20, x19, [sp], #0x20
000000000061c644	ret
```

### `SNQueryGroupConfig::GetImpl() const`

- **符号原名**：`__ZNK18SNQueryGroupConfig7GetImplEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
000000000061cd5c	stp	x20, x19, [sp, #-0x20]!
000000000061cd60	stp	x29, x30, [sp, #0x10]
000000000061cd64	add	x29, sp, #0x10
000000000061cd68	mov	x19, x0
000000000061cd6c	bl	__ZN10StructName8InstanceEv
000000000061cd70	ldr	w1, [x19, #0x5a8]
000000000061cd74	ldp	x29, x30, [sp, #0x10]
000000000061cd78	ldp	x20, x19, [sp], #0x20
000000000061cd7c	b	__ZN10StructName22GetFunctionalGroupImplE17molecularBaseType
```

### `SNQueryGroupConfig::~SNQueryGroupConfig()`

- **符号原名**：`__ZN18SNQueryGroupConfigD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000001d00a0	stp	x29, x30, [sp, #-0x10]!
00000000001d00a4	mov	x29, sp
00000000001d00a8	bl	__ZN18SNQueryGroupConfigD2Ev
00000000001d00ac	ldp	x29, x30, [sp], #0x10
00000000001d00b0	b	0x889280 ; symbol stub for: __ZdlPv
```

