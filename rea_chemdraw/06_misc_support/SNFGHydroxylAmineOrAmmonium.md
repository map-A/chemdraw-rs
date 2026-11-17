# 类反汇编规范：`SNFGHydroxylAmineOrAmmonium`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNFGHydroxylAmineOrAmmonium::GetLocant(SNNamedObject const&, SNFunctionalGroup const*, std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>> const&, std::__1::map<int, SNLocant, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, SNLocant>>>&, bool) const` | 449 | Complex |
| `SNFGHydroxylAmineOrAmmonium::GetParentSuffixName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 130 | Complex |
| `SNFGHydroxylAmineOrAmmonium::UsesBaseChains(SNNamedObject const&, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>> const&) const` | 2 | Trivial/Inline |
| `SNFGHydroxylAmineOrAmmonium::GetSymmetryName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&, bool&) const` | 4 | Trivial/Inline |
| `SNFGHydroxylAmineOrAmmonium::~SNFGHydroxylAmineOrAmmonium()` | 1 | Trivial/Inline |
| `SNFGHydroxylAmineOrAmmonium::~SNFGHydroxylAmineOrAmmonium()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNFGHydroxylAmineOrAmmonium::GetLocant(SNNamedObject const&, SNFunctionalGroup const*, std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>> const&, std::__1::map<int, SNLocant, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, SNLocant>>>&, bool) const`

- **符号原名**：`__ZNK27SNFGHydroxylAmineOrAmmonium9GetLocantERK13SNNamedObjectPK17SNFunctionalGroupRKNSt3__16vectorIP24SNNamedObjectSubstituentNS6_9allocatorIS9_EEEERNS6_3mapIi8SNLocantNS6_4lessIiEENSA_INS6_4pairIKiSG_EEEEEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：449 行

```asm
000000000066bb0c	sub	sp, sp, #0x1a0
000000000066bb10	stp	x28, x27, [sp, #0x140]
000000000066bb14	stp	x26, x25, [sp, #0x150]
000000000066bb18	stp	x24, x23, [sp, #0x160]
000000000066bb1c	stp	x22, x21, [sp, #0x170]
000000000066bb20	stp	x20, x19, [sp, #0x180]
000000000066bb24	stp	x29, x30, [sp, #0x190]
000000000066bb28	add	x29, sp, #0x190
000000000066bb2c	str	w5, [sp, #0x10]
000000000066bb30	mov	x20, x3
000000000066bb34	mov	x0, x1
000000000066bb38	mov	x19, x8
000000000066bb3c	stp	xzr, xzr, [x8, #0x8]
000000000066bb40	str	xzr, [x8]
000000000066bb44	ldr	x8, [x1]
000000000066bb48	ldr	x8, [x8, #0x20]
000000000066bb4c	str	x1, [sp, #0x8]
000000000066bb50	blr	x8
000000000066bb54	mov	x22, x0
000000000066bb58	sub	x8, x29, #0x78
000000000066bb5c	add	x8, x8, #0x8
000000000066bb60	stp	xzr, xzr, [x29, #-0x70]
000000000066bb64	str	x8, [sp, #0x18]
000000000066bb68	stur	x8, [x29, #-0x78]
000000000066bb6c	ldp	x21, x8, [x20]
000000000066bb70	cmp	x21, x8
000000000066bb74	b.eq	0x66bd48
000000000066bb78	add	x24, sp, #0xb8
000000000066bb7c	add	x23, sp, #0xc0
000000000066bb80	add	x8, x23, #0x10
000000000066bb84	str	x8, [sp, #0x20]
000000000066bb88	add	x25, x23, #0x20
000000000066bb8c	add	x26, x23, #0x28
000000000066bb90	adrp	x27, 689 ; 0x91c000
000000000066bb94	add	x27, x27, #0x8e ; literal pool for: "</i>"
000000000066bb98	add	x0, sp, #0x80
000000000066bb9c	adrp	x1, 689 ; 0x91c000
000000000066bba0	add	x1, x1, #0x8a ; literal pool for: "<i>"
000000000066bba4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000066bba8	bl	__Z11csGetPTablev
000000000066bbac	mov	x28, x0
000000000066bbb0	ldr	x0, [x21]
000000000066bbb4	ldr	x8, [x0]
000000000066bbb8	ldr	x8, [x8, #0x208]
000000000066bbbc	blr	x8
000000000066bbc0	mov	w1, #-0x1
000000000066bbc4	bl	__ZNK5ccSet7NextMemEi
000000000066bbc8	mov	x1, x0
000000000066bbcc	ldr	x8, [x22]
000000000066bbd0	ldr	x8, [x8, #0x198]
000000000066bbd4	mov	x0, x22
000000000066bbd8	blr	x8
000000000066bbdc	ldr	w8, [x0, #0x14]
000000000066bbe0	ldr	x9, [x28, #0x8]
000000000066bbe4	mov	w10, #0x118
000000000066bbe8	madd	x8, x8, x10, x9
000000000066bbec	ldr	x9, [x8, #0x38]!
000000000066bbf0	ldrb	w10, [x8, #0x17]
000000000066bbf4	sxtb	w11, w10
000000000066bbf8	ldr	x12, [x8, #0x8]
000000000066bbfc	cmp	w11, #0x0
000000000066bc00	csel	x1, x9, x8, lt
000000000066bc04	csel	x2, x12, x10, lt
000000000066bc08	add	x0, sp, #0x80
000000000066bc0c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000066bc10	ldr	q0, [x0]
000000000066bc14	ldr	x8, [x0, #0x10]
000000000066bc18	str	x8, [sp, #0xb0]
000000000066bc1c	str	q0, [sp, #0xa0]
000000000066bc20	stp	xzr, xzr, [x0, #0x8]
000000000066bc24	str	xzr, [x0]
000000000066bc28	add	x0, sp, #0x60
000000000066bc2c	mov	x1, x27
000000000066bc30	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000066bc34	ldrb	w8, [sp, #0x77]
000000000066bc38	sxtb	w9, w8
000000000066bc3c	ldp	x10, x11, [sp, #0x60]
000000000066bc40	cmp	w9, #0x0
000000000066bc44	add	x9, sp, #0x60
000000000066bc48	csel	x1, x10, x9, lt
000000000066bc4c	csel	x2, x11, x8, lt
000000000066bc50	add	x0, sp, #0xa0
000000000066bc54	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000066bc58	ldp	x28, x2, [x0]
000000000066bc5c	ldr	w8, [x0, #0x10]
000000000066bc60	str	w8, [sp, #0xb8]
000000000066bc64	ldur	w8, [x0, #0x13]
000000000066bc68	stur	w8, [x24, #0x3]
000000000066bc6c	ldrsb	w8, [x0, #0x17]
000000000066bc70	stp	xzr, xzr, [x0, #0x8]
000000000066bc74	str	xzr, [x0]
000000000066bc78	movi.2d	v0, #0xffffffffffffffff
000000000066bc7c	str	d0, [sp, #0xc0]
000000000066bc80	mov	w9, #-0x1
000000000066bc84	str	w9, [sp, #0xc8]
000000000066bc88	tbnz	w8, #0x1f, 0x66bcb4
000000000066bc8c	stp	x28, x2, [sp, #0xd0]
000000000066bc90	ldr	w9, [sp, #0xb8]
000000000066bc94	str	w9, [x25]
000000000066bc98	ldur	w9, [x24, #0x3]
000000000066bc9c	stur	w9, [x25, #0x3]
000000000066bca0	strb	w8, [sp, #0xe7]
000000000066bca4	movi.2d	v0, #0000000000000000
000000000066bca8	stp	q0, q0, [x26]
000000000066bcac	str	q0, [x26, #0x20]
000000000066bcb0	b	0x66bcd4
000000000066bcb4	ldr	x0, [sp, #0x20]
000000000066bcb8	mov	x1, x28
000000000066bcbc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000066bcc0	movi.2d	v0, #0000000000000000
000000000066bcc4	stp	q0, q0, [x26, #0x10]
000000000066bcc8	str	q0, [x26]
000000000066bccc	mov	x0, x28
000000000066bcd0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000066bcd4	ldrsb	w8, [sp, #0x77]
000000000066bcd8	tbz	w8, #0x1f, 0x66bce4
000000000066bcdc	ldr	x0, [sp, #0x60]
000000000066bce0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000066bce4	ldrsb	w8, [sp, #0xb7]
000000000066bce8	tbz	w8, #0x1f, 0x66bcf4
000000000066bcec	ldr	x0, [sp, #0xa0]
000000000066bcf0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000066bcf4	ldrsb	w8, [sp, #0x97]
000000000066bcf8	tbz	w8, #0x1f, 0x66bd04
000000000066bcfc	ldr	x0, [sp, #0x80]
000000000066bd00	bl	0x889280 ; symbol stub for: __ZdlPv
000000000066bd04	str	x23, [sp, #0xa0]
000000000066bd08	sub	x0, x29, #0x78
000000000066bd0c	add	x1, sp, #0xc0
000000000066bd10	add	x3, sp, #0xa0
000000000066bd14	add	x4, sp, #0x80
000000000066bd18	adrp	x2, 825 ; 0x9a4000
000000000066bd1c	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000066bd20	bl	__ZNSt3__16__treeINS_12__value_typeI8SNLocantiEENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
000000000066bd24	ldr	w8, [x0, #0x78]
000000000066bd28	add	w8, w8, #0x1
000000000066bd2c	str	w8, [x0, #0x78]
000000000066bd30	add	x0, sp, #0xc0
000000000066bd34	bl	__ZN8SNLocantD2Ev
000000000066bd38	add	x21, x21, #0x8
000000000066bd3c	ldr	x8, [x20, #0x8]
000000000066bd40	cmp	x21, x8
000000000066bd44	b.ne	0x66bb98
000000000066bd48	ldr	w8, [sp, #0x10]
000000000066bd4c	tbz	w8, #0x0, 0x66bff4
000000000066bd50	stp	xzr, xzr, [sp, #0xa0]
000000000066bd54	str	xzr, [sp, #0xb0]
000000000066bd58	ldr	x9, [sp, #0x8]
000000000066bd5c	ldr	x8, [x9, #0x258]
000000000066bd60	add	x9, x9, #0x260
000000000066bd64	cmp	x8, #0x0
000000000066bd68	str	x9, [sp]
000000000066bd6c	csel	x8, x9, x8, eq
000000000066bd70	ldr	x9, [x8, #0x550]
000000000066bd74	ldr	x8, [x8, #0x558]
000000000066bd78	cmp	x9, x8
000000000066bd7c	b.eq	0x66bff4
000000000066bd80	str	x9, [sp, #0x10]
000000000066bd84	add	x8, sp, #0xc0
000000000066bd88	add	x9, x8, #0x10
000000000066bd8c	str	x9, [sp, #0x20]
000000000066bd90	add	x24, x8, #0x20
000000000066bd94	add	x23, x8, #0x28
000000000066bd98	add	x21, sp, #0x28
000000000066bd9c	adrp	x26, 825 ; 0x9a4000
000000000066bda0	ldr	x26, [x26, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000066bda4	adrp	x27, 689 ; 0x91c000
000000000066bda8	add	x27, x27, #0x8e ; literal pool for: "</i>"
000000000066bdac	add	x0, sp, #0xa0
000000000066bdb0	adrp	x1, 682 ; 0x915000
000000000066bdb4	add	x1, x1, #0x4b1 ; literal pool for: "'"
000000000066bdb8	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000066bdbc	ldr	x25, [x20]
000000000066bdc0	ldr	x8, [x20, #0x8]
000000000066bdc4	cmp	x25, x8
000000000066bdc8	b.eq	0x66bfbc
000000000066bdcc	add	x0, sp, #0x40
000000000066bdd0	adrp	x1, 689 ; 0x91c000
000000000066bdd4	add	x1, x1, #0x8a ; literal pool for: "<i>"
000000000066bdd8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000066bddc	bl	__Z11csGetPTablev
000000000066bde0	mov	x28, x0
000000000066bde4	ldr	x0, [x25]
000000000066bde8	ldr	x8, [x0]
000000000066bdec	ldr	x8, [x8, #0x208]
000000000066bdf0	blr	x8
000000000066bdf4	mov	w1, #-0x1
000000000066bdf8	bl	__ZNK5ccSet7NextMemEi
000000000066bdfc	mov	x1, x0
000000000066be00	ldr	x8, [x22]
000000000066be04	ldr	x8, [x8, #0x198]
000000000066be08	mov	x0, x22
000000000066be0c	blr	x8
000000000066be10	ldr	w8, [x0, #0x14]
000000000066be14	ldr	x9, [x28, #0x8]
000000000066be18	mov	w10, #0x118
000000000066be1c	madd	x8, x8, x10, x9
000000000066be20	ldr	x9, [x8, #0x38]!
000000000066be24	ldrb	w10, [x8, #0x17]
000000000066be28	sxtb	w11, w10
000000000066be2c	ldr	x12, [x8, #0x8]
000000000066be30	cmp	w11, #0x0
000000000066be34	csel	x1, x9, x8, lt
000000000066be38	csel	x2, x12, x10, lt
000000000066be3c	add	x0, sp, #0x40
000000000066be40	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000066be44	ldr	q0, [x0]
000000000066be48	ldr	x8, [x0, #0x10]
000000000066be4c	str	x8, [sp, #0x70]
000000000066be50	str	q0, [sp, #0x60]
000000000066be54	stp	xzr, xzr, [x0, #0x8]
000000000066be58	str	xzr, [x0]
000000000066be5c	add	x0, sp, #0x28
000000000066be60	mov	x1, x27
000000000066be64	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000066be68	ldrb	w8, [sp, #0x3f]
000000000066be6c	sxtb	w9, w8
000000000066be70	ldp	x10, x11, [sp, #0x28]
000000000066be74	cmp	w9, #0x0
000000000066be78	csel	x1, x10, x21, lt
000000000066be7c	csel	x2, x11, x8, lt
000000000066be80	add	x0, sp, #0x60
000000000066be84	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000066be88	ldr	q0, [x0]
000000000066be8c	ldr	x8, [x0, #0x10]
000000000066be90	str	x8, [sp, #0x90]
000000000066be94	str	q0, [sp, #0x80]
000000000066be98	stp	xzr, xzr, [x0, #0x8]
000000000066be9c	str	xzr, [x0]
000000000066bea0	ldrb	w8, [sp, #0xb7]
000000000066bea4	sxtb	w9, w8
000000000066bea8	ldp	x10, x11, [sp, #0xa0]
000000000066beac	cmp	w9, #0x0
000000000066beb0	add	x9, sp, #0xa0
000000000066beb4	csel	x1, x10, x9, lt
000000000066beb8	csel	x2, x11, x8, lt
000000000066bebc	add	x0, sp, #0x80
000000000066bec0	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000066bec4	ldp	x28, x2, [x0]
000000000066bec8	ldr	w8, [x0, #0x10]
000000000066becc	str	w8, [sp, #0x58]
000000000066bed0	ldur	w8, [x0, #0x13]
000000000066bed4	stur	w8, [sp, #0x5b]
000000000066bed8	ldrsb	w8, [x0, #0x17]
000000000066bedc	stp	xzr, xzr, [x0, #0x8]
000000000066bee0	str	xzr, [x0]
000000000066bee4	movi.2d	v0, #0xffffffffffffffff
000000000066bee8	str	d0, [sp, #0xc0]
000000000066beec	mov	w9, #-0x1
000000000066bef0	str	w9, [sp, #0xc8]
; ... (truncated 199 instructions)
```

### `SNFGHydroxylAmineOrAmmonium::GetParentSuffixName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const`

- **符号原名**：`__ZNK27SNFGHydroxylAmineOrAmmonium19GetParentSuffixNameERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：130 行

```asm
000000000066c210	sub	sp, sp, #0x110
000000000066c214	stp	x24, x23, [sp, #0xd0]
000000000066c218	stp	x22, x21, [sp, #0xe0]
000000000066c21c	stp	x20, x19, [sp, #0xf0]
000000000066c220	stp	x29, x30, [sp, #0x100]
000000000066c224	add	x29, sp, #0x100
000000000066c228	mov	x22, x2
000000000066c22c	mov	x21, x1
000000000066c230	mov	x20, x0
000000000066c234	mov	x19, x8
000000000066c238	stp	xzr, xzr, [x29, #-0x48]
000000000066c23c	stur	xzr, [x29, #-0x38]
000000000066c240	ldr	x8, [x1]
000000000066c244	ldr	x8, [x8, #0x20]
000000000066c248	mov	x0, x1
000000000066c24c	blr	x8
000000000066c250	mov	x23, x0
000000000066c254	bl	__Z15GetChalcogenSetv
000000000066c258	mov	x1, x0
000000000066c25c	add	x8, sp, #0x8
000000000066c260	mov	x0, x23
000000000066c264	mov	w2, #0x0
000000000066c268	bl	__ZNK10ccMolecule14GetAtomsOfTypeERK5ccSetb
000000000066c26c	ldr	x8, [x22]
000000000066c270	add	x1, x8, #0x10
000000000066c274	add	x8, sp, #0x60
000000000066c278	add	x0, sp, #0x8
000000000066c27c	bl	__ZNK5ccSetanERKS_
000000000066c280	add	x0, sp, #0x8
000000000066c284	bl	__ZN5ccSetD1Ev
000000000066c288	ldr	x8, [x21]
000000000066c28c	ldr	x8, [x8, #0x20]
000000000066c290	mov	x0, x21
000000000066c294	blr	x8
000000000066c298	add	x8, sp, #0x8
000000000066c29c	mov	w1, #0x8
000000000066c2a0	mov	w2, #0x0
000000000066c2a4	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
000000000066c2a8	add	x0, sp, #0x60
000000000066c2ac	add	x1, sp, #0x8
000000000066c2b0	bl	__ZN5ccSetmIERKS_
000000000066c2b4	add	x0, sp, #0x8
000000000066c2b8	bl	__ZN5ccSetD1Ev
000000000066c2bc	ldr	w8, [sp, #0xb0]
000000000066c2c0	cmn	w8, #0x1
000000000066c2c4	b.eq	0x66c318
000000000066c2c8	ldr	x8, [x21]
000000000066c2cc	ldr	x8, [x8, #0x20]
000000000066c2d0	mov	x0, x21
000000000066c2d4	blr	x8
000000000066c2d8	mov	x21, x0
000000000066c2dc	add	x0, sp, #0x60
000000000066c2e0	mov	w1, #-0x1
000000000066c2e4	bl	__ZNK5ccSet7NextMemEi
000000000066c2e8	mov	x1, x0
000000000066c2ec	ldr	x8, [x21]
000000000066c2f0	ldr	x8, [x8, #0x198]
000000000066c2f4	mov	x0, x21
000000000066c2f8	blr	x8
000000000066c2fc	ldr	w8, [x0, #0x14]
000000000066c300	str	w8, [sp, #0x8]
000000000066c304	add	x0, sp, #0x8
000000000066c308	bl	__Z20GetChalcogenBaseNameRKi
000000000066c30c	mov	x1, x0
000000000066c310	sub	x0, x29, #0x48
000000000066c314	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000066c318	ldr	x8, [x20]
000000000066c31c	ldr	x9, [x8, #0x130]
000000000066c320	add	x8, sp, #0x8
000000000066c324	mov	x0, x20
000000000066c328	blr	x9
000000000066c32c	ldurb	w8, [x29, #-0x31]
000000000066c330	sxtb	w9, w8
000000000066c334	ldp	x10, x11, [x29, #-0x48]
000000000066c338	cmp	w9, #0x0
000000000066c33c	sub	x9, x29, #0x48
000000000066c340	csel	x2, x10, x9, lt
000000000066c344	csel	x3, x11, x8, lt
000000000066c348	add	x0, sp, #0x8
000000000066c34c	mov	x1, #0x0
000000000066c350	bl	0x888d34 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKcm
000000000066c354	ldr	q0, [x0]
000000000066c358	str	q0, [x19]
000000000066c35c	ldr	x8, [x0, #0x10]
000000000066c360	str	x8, [x19, #0x10]
000000000066c364	stp	xzr, xzr, [x0, #0x8]
000000000066c368	str	xzr, [x0]
000000000066c36c	ldrsb	w8, [sp, #0x1f]
000000000066c370	tbz	w8, #0x1f, 0x66c37c
000000000066c374	ldr	x0, [sp, #0x8]
000000000066c378	bl	0x889280 ; symbol stub for: __ZdlPv
000000000066c37c	add	x0, sp, #0x60
000000000066c380	bl	__ZN5ccSetD1Ev
000000000066c384	ldursb	w8, [x29, #-0x31]
000000000066c388	tbz	w8, #0x1f, 0x66c394
000000000066c38c	ldur	x0, [x29, #-0x48]
000000000066c390	bl	0x889280 ; symbol stub for: __ZdlPv
000000000066c394	ldp	x29, x30, [sp, #0x100]
000000000066c398	ldp	x20, x19, [sp, #0xf0]
000000000066c39c	ldp	x22, x21, [sp, #0xe0]
000000000066c3a0	ldp	x24, x23, [sp, #0xd0]
000000000066c3a4	add	sp, sp, #0x110
000000000066c3a8	ret
000000000066c3ac	mov	x19, x0
000000000066c3b0	ldrsb	w8, [sp, #0x1f]
000000000066c3b4	tbz	w8, #0x1f, 0x66c3f8
000000000066c3b8	ldr	x0, [sp, #0x8]
000000000066c3bc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000066c3c0	b	0x66c3f8
000000000066c3c4	b	0x66c3f4
000000000066c3c8	mov	x19, x0
000000000066c3cc	add	x0, sp, #0x8
000000000066c3d0	bl	__ZN5ccSetD1Ev
000000000066c3d4	b	0x66c3f8
000000000066c3d8	mov	x19, x0
000000000066c3dc	add	x0, sp, #0x8
000000000066c3e0	bl	__ZN5ccSetD1Ev
000000000066c3e4	b	0x66c410
000000000066c3e8	b	0x66c3f4
000000000066c3ec	mov	x19, x0
000000000066c3f0	b	0x66c410
000000000066c3f4	mov	x19, x0
000000000066c3f8	add	x0, sp, #0x60
000000000066c3fc	bl	__ZN5ccSetD1Ev
000000000066c400	ldursb	w8, [x29, #-0x31]
000000000066c404	tbz	w8, #0x1f, 0x66c410
000000000066c408	ldur	x0, [x29, #-0x48]
000000000066c40c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000066c410	mov	x0, x19
000000000066c414	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

