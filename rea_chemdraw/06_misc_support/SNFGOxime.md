# 类反汇编规范：`SNFGOxime`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNFGOxime::GetLocant(SNNamedObject const&, SNFunctionalGroup const*, std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>> const&, std::__1::map<int, SNLocant, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, SNLocant>>>&, bool) const` | 193 | Complex |
| `SNFGOxime::GetSymmetryName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&, bool&) const` | 2230 | Complex |
| `SNFGOxime::~SNFGOxime()` | 1 | Trivial/Inline |
| `SNFGOxime::~SNFGOxime()` | 1 | Trivial/Inline |
| `SNFGOxime::GetSubstituentName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 4 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNFGOxime::GetSymmetryName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&, bool&) const`

- **符号原名**：`__ZNK9SNFGOxime15GetSymmetryNameERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEERb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：2230 行

```asm
000000000064bc5c	stp	d9, d8, [sp, #-0x70]!
000000000064bc60	stp	x28, x27, [sp, #0x10]
000000000064bc64	stp	x26, x25, [sp, #0x20]
000000000064bc68	stp	x24, x23, [sp, #0x30]
000000000064bc6c	stp	x22, x21, [sp, #0x40]
000000000064bc70	stp	x20, x19, [sp, #0x50]
000000000064bc74	stp	x29, x30, [sp, #0x60]
000000000064bc78	add	x29, sp, #0x60
000000000064bc7c	sub	sp, sp, #0x780
000000000064bc80	mov	x19, x2
000000000064bc84	mov	x24, x1
000000000064bc88	mov	x20, x0
000000000064bc8c	mov	x23, x8
000000000064bc90	ldr	x8, [x1]
000000000064bc94	ldr	x8, [x8, #0x30]
000000000064bc98	mov	x0, x1
000000000064bc9c	blr	x8
000000000064bca0	ldr	w8, [x20, #0x8]
000000000064bca4	cmp	w0, w8
000000000064bca8	b.ne	0x64c25c
000000000064bcac	ldr	x8, [x24]
000000000064bcb0	ldr	x8, [x8, #0x20]
000000000064bcb4	mov	x0, x24
000000000064bcb8	blr	x8
000000000064bcbc	mov	x21, x0
000000000064bcc0	add	x0, sp, #0x660
000000000064bcc4	mov	x1, x21
000000000064bcc8	bl	__ZN10ccMoleculeC1ERKS_
000000000064bccc	add	x8, sp, #0x648
000000000064bcd0	add	x25, x8, #0x8
000000000064bcd4	str	xzr, [sp, #0x658]
000000000064bcd8	str	xzr, [sp, #0x650]
000000000064bcdc	str	x25, [sp, #0x648]
000000000064bce0	ldp	x8, x9, [x19]
000000000064bce4	cmp	x8, x9
000000000064bce8	b.eq	0x64bd34
000000000064bcec	add	x9, sp, #0x2c8
000000000064bcf0	add	x20, x9, #0x8
000000000064bcf4	add	x22, x8, #0x10
000000000064bcf8	ldur	w8, [x22, #-0x8]
000000000064bcfc	str	w8, [sp, #0x2c8]
000000000064bd00	mov	x0, x20
000000000064bd04	mov	x1, x22
000000000064bd08	bl	__ZN5ccSetC1ERKS_
000000000064bd0c	add	x0, sp, #0x648
000000000064bd10	add	x1, sp, #0x2c8
000000000064bd14	bl	__ZNSt3__16__treeINS_12__value_typeIi5ccSetEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE15__emplace_multiIJNS_4pairIKiS2_EEEEENS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEDpOT_
000000000064bd18	mov	x0, x20
000000000064bd1c	bl	__ZN5ccSetD1Ev
000000000064bd20	ldr	x8, [x19, #0x8]
000000000064bd24	add	x9, x22, #0x58
000000000064bd28	add	x22, x22, #0x68
000000000064bd2c	cmp	x9, x8
000000000064bd30	b.ne	0x64bcf8
000000000064bd34	add	x0, sp, #0x5f0
000000000064bd38	mov	w1, #-0x1
000000000064bd3c	bl	__ZN5ccSetC1Ei
000000000064bd40	add	x8, sp, #0x5d8
000000000064bd44	str	xzr, [sp, #0x5e8]
000000000064bd48	add	x8, x8, #0x8
000000000064bd4c	str	xzr, [sp, #0x5e0]
000000000064bd50	str	x8, [sp, #0x30]
000000000064bd54	str	x8, [sp, #0x5d8]
000000000064bd58	add	x0, sp, #0x580
000000000064bd5c	mov	w1, #-0x1
000000000064bd60	bl	__ZN5ccSetC1Ei
000000000064bd64	add	x0, sp, #0x528
000000000064bd68	mov	w1, #-0x1
000000000064bd6c	bl	__ZN5ccSetC1Ei
000000000064bd70	add	x0, sp, #0x4d0
000000000064bd74	mov	w1, #-0x1
000000000064bd78	bl	__ZN5ccSetC1Ei
000000000064bd7c	add	x0, sp, #0x478
000000000064bd80	mov	w1, #-0x1
000000000064bd84	bl	__ZN5ccSetC1Ei
000000000064bd88	ldr	x19, [sp, #0x648]
000000000064bd8c	cmp	x19, x25
000000000064bd90	stp	x24, x25, [sp, #0x18]
000000000064bd94	str	x23, [sp, #0x8]
000000000064bd98	b.eq	0x64c28c
000000000064bd9c	ldr	w1, [x19, #0x20]
000000000064bda0	add	x0, sp, #0x478
000000000064bda4	mov	w2, #0x1
000000000064bda8	bl	__ZN5ccSet6SetMemEib
000000000064bdac	add	x1, x19, #0x28
000000000064bdb0	add	x0, sp, #0x4d0
000000000064bdb4	bl	__ZN5ccSetpLERKS_
000000000064bdb8	ldr	x9, [x19, #0x8]
000000000064bdbc	cbz	x9, 0x64bdd0
000000000064bdc0	mov	x8, x9
000000000064bdc4	ldr	x9, [x9]
000000000064bdc8	cbnz	x9, 0x64bdc0
000000000064bdcc	b	0x64bde4
000000000064bdd0	ldr	x8, [x19, #0x10]
000000000064bdd4	ldr	x9, [x8]
000000000064bdd8	cmp	x9, x19
000000000064bddc	mov	x19, x8
000000000064bde0	b.ne	0x64bdd0
000000000064bde4	mov	x19, x8
000000000064bde8	cmp	x8, x25
000000000064bdec	b.ne	0x64bd9c
000000000064bdf0	ldr	x26, [sp, #0x648]
000000000064bdf4	cmp	x26, x25
000000000064bdf8	b.eq	0x64c28c
000000000064bdfc	str	wzr, [sp, #0x14]
000000000064be00	str	wzr, [sp, #0x2c]
000000000064be04	mov	w25, #0x1
000000000064be08	add	x27, sp, #0x200
000000000064be0c	adrp	x19, 857 ; 0x9a4000
000000000064be10	ldr	x19, [x19, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000064be14	mov	w28, #0x8
000000000064be18	add	x22, x26, #0x20
000000000064be1c	add	x8, sp, #0x2c8
000000000064be20	mov	x0, x21
000000000064be24	mov	x1, x22
000000000064be28	bl	__Z10ccAlpha_AARK10ccMoleculeRKi
000000000064be2c	add	x0, sp, #0x2c8
000000000064be30	mov	w1, #-0x1
000000000064be34	bl	__ZNK5ccSet7NextMemEi
000000000064be38	mov	x1, x0
000000000064be3c	add	x20, x26, #0x28
000000000064be40	str	w1, [sp, #0x474]
000000000064be44	cmn	w1, #0x1
000000000064be48	b.eq	0x64be7c
000000000064be4c	mov	x0, x20
000000000064be50	bl	__ZNK5ccSet5IsMemEi
000000000064be54	tbnz	w0, #0x0, 0x64be68
000000000064be58	ldr	w1, [sp, #0x474]
000000000064be5c	add	x0, sp, #0x2c8
000000000064be60	mov	w2, #0x0
000000000064be64	bl	__ZN5ccSet6SetMemEib
000000000064be68	ldr	w1, [sp, #0x474]
000000000064be6c	add	x0, sp, #0x2c8
000000000064be70	bl	__ZNK5ccSet7NextMemEi
000000000064be74	mov	x1, x0
000000000064be78	b	0x64be40
000000000064be7c	add	x0, sp, #0x2c8
000000000064be80	bl	__ZNK5ccSet7NextMemEi
000000000064be84	mov	x1, x0
000000000064be88	str	w1, [sp, #0x440]
000000000064be8c	ldr	w2, [x22]
000000000064be90	mov	x0, x21
000000000064be94	bl	__Z10ccFindBondRK10ccMoleculeii
000000000064be98	str	w0, [sp, #0x50]
000000000064be9c	add	x1, sp, #0x440
000000000064bea0	add	x2, sp, #0x478
000000000064bea4	add	x3, sp, #0x50
000000000064bea8	ldr	x0, [sp, #0x18]
000000000064beac	bl	__ZN15SNParentHydride24BuildSubstituentFromAtomEPK13SNNamedObjectRKiRK5ccSetS4_
000000000064beb0	mov	x20, x0
000000000064beb4	ldr	x8, [x0]
000000000064beb8	ldr	x8, [x8, #0x20]
000000000064bebc	blr	x8
000000000064bec0	mov	x23, x0
000000000064bec4	ldr	w8, [sp, #0x2c]
000000000064bec8	tbz	w8, #0x0, 0x64bed4
000000000064becc	mov	w8, #0x1
000000000064bed0	b	0x64bf04
000000000064bed4	ldr	x8, [x20]
000000000064bed8	ldr	x8, [x8, #0x220]
000000000064bedc	mov	x0, x20
000000000064bee0	blr	x8
000000000064bee4	mov	x24, x0
000000000064bee8	ldr	w0, [x0, #0x54]
000000000064beec	tbz	w0, #0x1f, 0x64befc
000000000064bef0	mov	x0, x24
000000000064bef4	bl	__ZNK5ccSet14CountTotalBitsEv
000000000064bef8	str	w0, [x24, #0x54]
000000000064befc	cmp	w0, #0x1
000000000064bf00	cset	w8, gt
000000000064bf04	str	w8, [sp, #0x2c]
000000000064bf08	ldr	x8, [x23]
000000000064bf0c	ldr	x8, [x8, #0x130]
000000000064bf10	mov	x0, x23
000000000064bf14	blr	x8
000000000064bf18	cmp	w0, #0x3
000000000064bf1c	b.lt	0x64c0c8
000000000064bf20	ldr	x8, [x20]
000000000064bf24	ldr	x8, [x8, #0x220]
000000000064bf28	mov	x0, x20
000000000064bf2c	blr	x8
000000000064bf30	mov	w1, #-0x1
000000000064bf34	bl	__ZNK5ccSet7NextMemEi
000000000064bf38	str	w0, [sp, #0x2b0]
000000000064bf3c	str	wzr, [sp, #0x50]
000000000064bf40	add	x1, sp, #0x2b0
000000000064bf44	add	x2, sp, #0x50
000000000064bf48	mov	x0, x23
000000000064bf4c	bl	__Z7ccAatchRK10ccMoleculeRKiS3_
000000000064bf50	str	w0, [sp, #0x290]
000000000064bf54	str	wzr, [sp, #0x50]
000000000064bf58	add	x1, sp, #0x290
000000000064bf5c	add	x2, sp, #0x50
000000000064bf60	mov	x0, x23
000000000064bf64	bl	__Z7ccAatchRK10ccMoleculeRKiS3_
000000000064bf68	str	w0, [sp, #0x270]
000000000064bf6c	ldr	w8, [sp, #0x2b0]
000000000064bf70	cmp	w0, w8
000000000064bf74	b.ne	0x64bf90
000000000064bf78	str	w25, [sp, #0x50]
000000000064bf7c	add	x1, sp, #0x290
000000000064bf80	add	x2, sp, #0x50
000000000064bf84	mov	x0, x23
000000000064bf88	bl	__Z7ccAatchRK10ccMoleculeRKiS3_
000000000064bf8c	str	w0, [sp, #0x270]
000000000064bf90	add	x0, sp, #0x50
000000000064bf94	mov	w1, #-0x1
000000000064bf98	bl	__ZN5ccSetC1Ei
000000000064bf9c	add	x0, sp, #0x4d0
000000000064bfa0	mov	w1, #-0x1
000000000064bfa4	bl	__ZNK5ccSet7NextMemEi
000000000064bfa8	str	w0, [sp, #0x474]
000000000064bfac	ldr	x8, [x20]
000000000064bfb0	cmn	w0, #0x1
000000000064bfb4	b.eq	0x64bff0
000000000064bfb8	ldr	x8, [x8, #0x2a8]
000000000064bfbc	add	x1, sp, #0x474
000000000064bfc0	mov	x0, x20
000000000064bfc4	blr	x8
000000000064bfc8	mov	x1, x0
000000000064bfcc	cmn	w1, #0x1
000000000064bfd0	b.eq	0x64bfe0
000000000064bfd4	add	x0, sp, #0x50
000000000064bfd8	mov	w2, #0x1
000000000064bfdc	bl	__ZN5ccSet6SetMemEib
000000000064bfe0	ldr	w1, [sp, #0x474]
000000000064bfe4	add	x0, sp, #0x4d0
000000000064bfe8	bl	__ZNK5ccSet7NextMemEi
000000000064bfec	b	0x64bfa8
000000000064bff0	ldr	x8, [x8, #0x220]
000000000064bff4	mov	x0, x20
000000000064bff8	blr	x8
000000000064bffc	mov	x24, x0
000000000064c000	ldr	w0, [x0, #0x54]
000000000064c004	tbz	w0, #0x1f, 0x64c014
000000000064c008	mov	x0, x24
000000000064c00c	bl	__ZNK5ccSet14CountTotalBitsEv
000000000064c010	str	w0, [x24, #0x54]
000000000064c014	cmp	w0, #0x1
000000000064c018	b.ne	0x64c0c0
000000000064c01c	ldr	w1, [sp, #0x290]
000000000064c020	ldr	w2, [sp, #0x270]
000000000064c024	mov	x0, x23
000000000064c028	bl	__Z10ccFindBondRK10ccMoleculeii
000000000064c02c	str	w0, [sp, #0x200]
000000000064c030	add	x1, sp, #0x270
000000000064c034	add	x2, sp, #0x50
000000000064c038	add	x3, sp, #0x200
000000000064c03c	mov	x0, x20
000000000064c040	bl	__ZN15SNParentHydride24BuildSubstituentFromAtomEPK13SNNamedObjectRKiRK5ccSetS4_
; ... (truncated 1980 instructions)
```

### `SNFGOxime::GetLocant(SNNamedObject const&, SNFunctionalGroup const*, std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>> const&, std::__1::map<int, SNLocant, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, SNLocant>>>&, bool) const`

- **符号原名**：`__ZNK9SNFGOxime9GetLocantERK13SNNamedObjectPK17SNFunctionalGroupRKNSt3__16vectorIP24SNNamedObjectSubstituentNS6_9allocatorIS9_EEEERNS6_3mapIi8SNLocantNS6_4lessIiEENSA_INS6_4pairIKiSG_EEEEEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：193 行

```asm
000000000064b958	sub	sp, sp, #0xd0
000000000064b95c	stp	x28, x27, [sp, #0x70]
000000000064b960	stp	x26, x25, [sp, #0x80]
000000000064b964	stp	x24, x23, [sp, #0x90]
000000000064b968	stp	x22, x21, [sp, #0xa0]
000000000064b96c	stp	x20, x19, [sp, #0xb0]
000000000064b970	stp	x29, x30, [sp, #0xc0]
000000000064b974	add	x29, sp, #0xc0
000000000064b978	mov	x20, x3
000000000064b97c	mov	x19, x8
000000000064b980	adrp	x1, 714 ; 0x915000
000000000064b984	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000064b988	mov	x0, x8
000000000064b98c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000064b990	ldp	x8, x9, [x20]
000000000064b994	cmp	x8, x9
000000000064b998	b.eq	0x64bb9c
000000000064b99c	ldr	x0, [x8]
000000000064b9a0	ldr	x8, [x0]
000000000064b9a4	ldr	x8, [x8, #0x208]
000000000064b9a8	blr	x8
000000000064b9ac	mov	x21, x0
000000000064b9b0	ldr	w0, [x0, #0x54]
000000000064b9b4	tbz	w0, #0x1f, 0x64b9c4
000000000064b9b8	mov	x0, x21
000000000064b9bc	bl	__ZNK5ccSet14CountTotalBitsEv
000000000064b9c0	str	w0, [x21, #0x54]
000000000064b9c4	cmp	w0, #0x2
000000000064b9c8	b.lt	0x64bb9c
000000000064b9cc	ldr	x8, [x20]
000000000064b9d0	ldr	x0, [x8]
000000000064b9d4	ldr	x8, [x0]
000000000064b9d8	ldr	x8, [x8, #0x208]
000000000064b9dc	blr	x8
000000000064b9e0	mov	x21, x0
000000000064b9e4	ldr	x8, [x20]
000000000064b9e8	ldr	x0, [x8]
000000000064b9ec	ldr	x8, [x0]
000000000064b9f0	ldr	x8, [x8, #0x208]
000000000064b9f4	blr	x8
000000000064b9f8	mov	x0, x21
000000000064b9fc	mov	w1, #-0x1
000000000064ba00	bl	__ZNK5ccSet7NextMemEi
000000000064ba04	mov	x21, x0
000000000064ba08	mov	x22, #0x0
000000000064ba0c	adrp	x23, 721 ; 0x91c000
000000000064ba10	add	x23, x23, #0x8a ; literal pool for: "<i>"
000000000064ba14	adrp	x24, 715 ; 0x916000
000000000064ba18	add	x24, x24, #0x4d9 ; literal pool for: "O"
000000000064ba1c	adrp	x25, 721 ; 0x91c000
000000000064ba20	add	x25, x25, #0x8e ; literal pool for: "</i>"
000000000064ba24	mov	x27, sp
000000000064ba28	add	x28, sp, #0x50
000000000064ba2c	adrp	x26, 716 ; 0x917000
000000000064ba30	add	x26, x26, #0x859 ; literal pool for: ","
000000000064ba34	cmn	w21, #0x1
000000000064ba38	b.eq	0x64bb9c
000000000064ba3c	ldrb	w8, [x19, #0x17]
000000000064ba40	sxtb	w9, w8
000000000064ba44	ldr	x10, [x19, #0x8]
000000000064ba48	cmp	w9, #0x0
000000000064ba4c	csel	x8, x10, x8, lt
000000000064ba50	cbz	x8, 0x64ba60
000000000064ba54	mov	x0, x19
000000000064ba58	mov	x1, x26
000000000064ba5c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000064ba60	add	x0, sp, #0x18
000000000064ba64	mov	x1, x23
000000000064ba68	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000064ba6c	add	x0, sp, #0x18
000000000064ba70	mov	x1, x24
000000000064ba74	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000064ba78	ldr	q0, [x0]
000000000064ba7c	ldr	x8, [x0, #0x10]
000000000064ba80	str	x8, [sp, #0x40]
000000000064ba84	str	q0, [sp, #0x30]
000000000064ba88	stp	xzr, xzr, [x0, #0x8]
000000000064ba8c	str	xzr, [x0]
000000000064ba90	mov	x0, sp
000000000064ba94	mov	x1, x25
000000000064ba98	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000064ba9c	ldrb	w8, [sp, #0x17]
000000000064baa0	sxtb	w9, w8
000000000064baa4	ldp	x10, x11, [sp]
000000000064baa8	cmp	w9, #0x0
000000000064baac	csel	x1, x10, x27, lt
000000000064bab0	csel	x2, x11, x8, lt
000000000064bab4	add	x0, sp, #0x30
000000000064bab8	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000064babc	ldr	q0, [x0]
000000000064bac0	ldr	x8, [x0, #0x10]
000000000064bac4	str	x8, [sp, #0x60]
000000000064bac8	str	q0, [sp, #0x50]
000000000064bacc	stp	xzr, xzr, [x0, #0x8]
000000000064bad0	str	xzr, [x0]
000000000064bad4	ldrb	w8, [sp, #0x67]
000000000064bad8	sxtb	w9, w8
000000000064badc	ldp	x10, x11, [sp, #0x50]
000000000064bae0	cmp	w9, #0x0
000000000064bae4	csel	x1, x10, x28, lt
000000000064bae8	csel	x2, x11, x8, lt
000000000064baec	mov	x0, x19
000000000064baf0	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000064baf4	ldrsb	w8, [sp, #0x67]
000000000064baf8	tbz	w8, #0x1f, 0x64bb04
000000000064bafc	ldr	x0, [sp, #0x50]
000000000064bb00	bl	0x889280 ; symbol stub for: __ZdlPv
000000000064bb04	ldrsb	w8, [sp, #0x17]
000000000064bb08	tbz	w8, #0x1f, 0x64bb14
000000000064bb0c	ldr	x0, [sp]
000000000064bb10	bl	0x889280 ; symbol stub for: __ZdlPv
000000000064bb14	ldrsb	w8, [sp, #0x47]
000000000064bb18	tbz	w8, #0x1f, 0x64bb24
000000000064bb1c	ldr	x0, [sp, #0x30]
000000000064bb20	bl	0x889280 ; symbol stub for: __ZdlPv
000000000064bb24	ldrsb	w8, [sp, #0x2f]
000000000064bb28	tbz	w8, #0x1f, 0x64bb34
000000000064bb2c	ldr	x0, [sp, #0x18]
000000000064bb30	bl	0x889280 ; symbol stub for: __ZdlPv
000000000064bb34	add	x0, sp, #0x50
000000000064bb38	mov	x1, x22
000000000064bb3c	mov	w2, #0x27
000000000064bb40	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006Emc
000000000064bb44	ldrb	w8, [sp, #0x67]
000000000064bb48	sxtb	w9, w8
000000000064bb4c	ldp	x10, x11, [sp, #0x50]
000000000064bb50	cmp	w9, #0x0
000000000064bb54	csel	x1, x10, x28, lt
000000000064bb58	csel	x2, x11, x8, lt
000000000064bb5c	mov	x0, x19
000000000064bb60	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000064bb64	ldrsb	w8, [sp, #0x67]
000000000064bb68	tbz	w8, #0x1f, 0x64bb74
000000000064bb6c	ldr	x0, [sp, #0x50]
000000000064bb70	bl	0x889280 ; symbol stub for: __ZdlPv
000000000064bb74	ldr	x8, [x20]
000000000064bb78	ldr	x0, [x8]
000000000064bb7c	ldr	x8, [x0]
000000000064bb80	ldr	x8, [x8, #0x208]
000000000064bb84	blr	x8
000000000064bb88	add	x22, x22, #0x1
000000000064bb8c	mov	x1, x21
000000000064bb90	bl	__ZNK5ccSet7NextMemEi
000000000064bb94	mov	x21, x0
000000000064bb98	b	0x64ba34
000000000064bb9c	ldp	x29, x30, [sp, #0xc0]
000000000064bba0	ldp	x20, x19, [sp, #0xb0]
000000000064bba4	ldp	x22, x21, [sp, #0xa0]
000000000064bba8	ldp	x24, x23, [sp, #0x90]
000000000064bbac	ldp	x26, x25, [sp, #0x80]
000000000064bbb0	ldp	x28, x27, [sp, #0x70]
000000000064bbb4	add	sp, sp, #0xd0
000000000064bbb8	ret
000000000064bbbc	b	0x64bc40
000000000064bbc0	b	0x64bc40
000000000064bbc4	mov	x20, x0
000000000064bbc8	ldrsb	w8, [sp, #0x67]
000000000064bbcc	tbz	w8, #0x1f, 0x64bc44
000000000064bbd0	ldr	x0, [sp, #0x50]
000000000064bbd4	b	0x64bc34
000000000064bbd8	b	0x64bc40
000000000064bbdc	mov	x20, x0
000000000064bbe0	ldrsb	w8, [sp, #0x67]
000000000064bbe4	tbz	w8, #0x1f, 0x64bbf8
000000000064bbe8	ldr	x0, [sp, #0x50]
000000000064bbec	bl	0x889280 ; symbol stub for: __ZdlPv
000000000064bbf0	b	0x64bbf8
000000000064bbf4	mov	x20, x0
000000000064bbf8	ldrsb	w8, [sp, #0x17]
000000000064bbfc	tbz	w8, #0x1f, 0x64bc10
000000000064bc00	ldr	x0, [sp]
000000000064bc04	bl	0x889280 ; symbol stub for: __ZdlPv
000000000064bc08	b	0x64bc10
000000000064bc0c	mov	x20, x0
000000000064bc10	ldrsb	w8, [sp, #0x47]
000000000064bc14	tbz	w8, #0x1f, 0x64bc28
000000000064bc18	ldr	x0, [sp, #0x30]
000000000064bc1c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000064bc20	b	0x64bc28
000000000064bc24	mov	x20, x0
000000000064bc28	ldrsb	w8, [sp, #0x2f]
000000000064bc2c	tbz	w8, #0x1f, 0x64bc44
000000000064bc30	ldr	x0, [sp, #0x18]
000000000064bc34	bl	0x889280 ; symbol stub for: __ZdlPv
000000000064bc38	b	0x64bc44
000000000064bc3c	b	0x64bc40
000000000064bc40	mov	x20, x0
000000000064bc44	ldrsb	w8, [x19, #0x17]
000000000064bc48	tbz	w8, #0x1f, 0x64bc54
000000000064bc4c	ldr	x0, [x19]
000000000064bc50	bl	0x889280 ; symbol stub for: __ZdlPv
000000000064bc54	mov	x0, x20
000000000064bc58	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

