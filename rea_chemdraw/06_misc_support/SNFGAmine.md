# 类反汇编规范：`SNFGAmine`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNFGAmine::GetSubstituentBaseName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 190 | Complex |
| `SNFGAmine::~SNFGAmine()` | 1 | Trivial/Inline |
| `SNFGAmine::~SNFGAmine()` | 1 | Trivial/Inline |
| `SNFGAmine::GetSubstituentName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 4 | Trivial/Inline |
| `SNFGAmine::GetParentSuffixName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 4 | Trivial/Inline |
| `SNFGAmine::GetParentSuffixSymmetryName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 4 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNFGAmine::GetSubstituentBaseName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const`

- **符号原名**：`__ZNK9SNFGAmine22GetSubstituentBaseNameERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：190 行

```asm
000000000064aaa4	stp	x26, x25, [sp, #-0x50]!
000000000064aaa8	stp	x24, x23, [sp, #0x10]
000000000064aaac	stp	x22, x21, [sp, #0x20]
000000000064aab0	stp	x20, x19, [sp, #0x30]
000000000064aab4	stp	x29, x30, [sp, #0x40]
000000000064aab8	add	x29, sp, #0x40
000000000064aabc	mov	x20, x1
000000000064aac0	mov	x19, x8
000000000064aac4	ldr	x8, [x1]
000000000064aac8	ldr	x8, [x8, #0x208]
000000000064aacc	mov	x0, x1
000000000064aad0	blr	x8
000000000064aad4	mov	x21, x0
000000000064aad8	ldr	w0, [x0, #0x54]
000000000064aadc	tbz	w0, #0x1f, 0x64aaec
000000000064aae0	mov	x0, x21
000000000064aae4	bl	__ZNK5ccSet14CountTotalBitsEv
000000000064aae8	str	w0, [x21, #0x54]
000000000064aaec	cmp	w0, #0x1
000000000064aaf0	b.ne	0x64ab64
000000000064aaf4	ldr	x8, [x20]
000000000064aaf8	ldr	x8, [x8, #0x220]
000000000064aafc	mov	x0, x20
000000000064ab00	blr	x8
000000000064ab04	mov	x21, x0
000000000064ab08	ldr	w0, [x0, #0x54]
000000000064ab0c	tbz	w0, #0x1f, 0x64ab1c
000000000064ab10	mov	x0, x21
000000000064ab14	bl	__ZNK5ccSet14CountTotalBitsEv
000000000064ab18	str	w0, [x21, #0x54]
000000000064ab1c	cmp	w0, #0x1
000000000064ab20	b.ne	0x64ab64
000000000064ab24	ldr	x8, [x20]
000000000064ab28	ldr	x8, [x8, #0x220]
000000000064ab2c	mov	x0, x20
000000000064ab30	blr	x8
000000000064ab34	mov	w1, #-0x1
000000000064ab38	bl	__ZNK5ccSet7NextMemEi
000000000064ab3c	mov	x1, x0
000000000064ab40	ldr	x8, [x20]
000000000064ab44	ldr	x8, [x8, #0x188]
000000000064ab48	mov	x0, x20
000000000064ab4c	blr	x8
000000000064ab50	cmp	w0, #0x2
000000000064ab54	b.ne	0x64ab64
000000000064ab58	adrp	x1, 751 ; 0x939000
000000000064ab5c	add	x1, x1, #0xc5e ; literal pool for: "imino"
000000000064ab60	b	0x64ad80
000000000064ab64	ldr	x8, [x20]
000000000064ab68	ldr	x8, [x8, #0x100]
000000000064ab6c	mov	x0, x20
000000000064ab70	blr	x8
000000000064ab74	mov	x21, x0
000000000064ab78	ldr	x8, [x20]
000000000064ab7c	ldr	x8, [x8, #0x208]
000000000064ab80	mov	x0, x20
000000000064ab84	blr	x8
000000000064ab88	mov	x22, x0
000000000064ab8c	ldr	w0, [x0, #0x54]
000000000064ab90	tbz	w0, #0x1f, 0x64aba0
000000000064ab94	mov	x0, x22
000000000064ab98	bl	__ZNK5ccSet14CountTotalBitsEv
000000000064ab9c	str	w0, [x22, #0x54]
000000000064aba0	cmp	w0, #0x1
000000000064aba4	b.ne	0x64abb4
000000000064aba8	adrp	x1, 722 ; 0x91c000
000000000064abac	add	x1, x1, #0x5c6 ; literal pool for: "amino"
000000000064abb0	b	0x64ad80
000000000064abb4	ldr	x8, [x20]
000000000064abb8	ldr	x8, [x8, #0x208]
000000000064abbc	mov	x0, x20
000000000064abc0	blr	x8
000000000064abc4	mov	x22, x0
000000000064abc8	ldr	w0, [x0, #0x54]
000000000064abcc	tbz	w0, #0x1f, 0x64abdc
000000000064abd0	mov	x0, x22
000000000064abd4	bl	__ZNK5ccSet14CountTotalBitsEv
000000000064abd8	str	w0, [x22, #0x54]
000000000064abdc	cmp	w0, #0x3
000000000064abe0	b.ne	0x64abf0
000000000064abe4	adrp	x1, 751 ; 0x939000
000000000064abe8	add	x1, x1, #0xd2c ; literal pool for: "nitrilo"
000000000064abec	b	0x64ad80
000000000064abf0	ldr	x8, [x20]
000000000064abf4	ldr	x8, [x8, #0x208]
000000000064abf8	mov	x0, x20
000000000064abfc	blr	x8
000000000064ac00	mov	x22, x0
000000000064ac04	ldr	w0, [x0, #0x54]
000000000064ac08	tbz	w0, #0x1f, 0x64ac18
000000000064ac0c	mov	x0, x22
000000000064ac10	bl	__ZNK5ccSet14CountTotalBitsEv
000000000064ac14	str	w0, [x22, #0x54]
000000000064ac18	cmp	w0, #0x2
000000000064ac1c	b.ne	0x64ad78
000000000064ac20	ldr	x8, [x20]
000000000064ac24	ldr	x8, [x8, #0x220]
000000000064ac28	mov	x0, x20
000000000064ac2c	blr	x8
000000000064ac30	mov	x22, x0
000000000064ac34	ldr	x8, [x20]
000000000064ac38	ldr	x8, [x8, #0x220]
000000000064ac3c	mov	x0, x20
000000000064ac40	blr	x8
000000000064ac44	mov	x0, x22
000000000064ac48	mov	w1, #-0x1
000000000064ac4c	bl	__ZNK5ccSet7NextMemEi
000000000064ac50	cmn	w0, #0x1
000000000064ac54	b.eq	0x64ad78
000000000064ac58	mov	x22, x0
000000000064ac5c	mov	w24, #0x0
000000000064ac60	mov	w25, #0x0
000000000064ac64	ldr	x8, [x20]
000000000064ac68	ldr	x8, [x8, #0x208]
000000000064ac6c	mov	x0, x20
000000000064ac70	blr	x8
000000000064ac74	mov	x23, x0
000000000064ac78	ldr	x8, [x20]
000000000064ac7c	ldr	x8, [x8, #0x208]
000000000064ac80	mov	x0, x20
000000000064ac84	blr	x8
000000000064ac88	mov	x0, x23
000000000064ac8c	mov	w1, #-0x1
000000000064ac90	bl	__ZNK5ccSet7NextMemEi
000000000064ac94	cmn	w0, #0x1
000000000064ac98	b.eq	0x64acf0
000000000064ac9c	mov	x23, x0
000000000064aca0	ldr	x8, [x20]
000000000064aca4	ldr	x8, [x8, #0x2d8]
000000000064aca8	mov	x0, x20
000000000064acac	mov	x1, x22
000000000064acb0	mov	x2, x23
000000000064acb4	blr	x8
000000000064acb8	cmp	w0, #0x1
000000000064acbc	cinc	w8, w25, eq
000000000064acc0	cmp	w0, #0x2
000000000064acc4	csel	w25, w25, w8, eq
000000000064acc8	cinc	w24, w24, eq
000000000064accc	ldr	x8, [x20]
000000000064acd0	ldr	x8, [x8, #0x208]
000000000064acd4	mov	x0, x20
000000000064acd8	blr	x8
000000000064acdc	mov	x1, x23
000000000064ace0	bl	__ZNK5ccSet7NextMemEi
000000000064ace4	mov	x23, x0
000000000064ace8	cmn	w0, #0x1
000000000064acec	b.ne	0x64aca0
000000000064acf0	ldr	x8, [x20]
000000000064acf4	ldr	x8, [x8, #0x220]
000000000064acf8	mov	x0, x20
000000000064acfc	blr	x8
000000000064ad00	mov	x1, x22
000000000064ad04	bl	__ZNK5ccSet7NextMemEi
000000000064ad08	mov	x22, x0
000000000064ad0c	cmn	w0, #0x1
000000000064ad10	b.ne	0x64ac64
000000000064ad14	cmp	w25, #0x2
000000000064ad18	b.ne	0x64ad3c
000000000064ad1c	cbnz	w24, 0x64ad3c
000000000064ad20	adrp	x8, 726 ; 0x920000
000000000064ad24	add	x8, x8, #0xe72 ; literal pool for: "imine"
000000000064ad28	adrp	x9, 751 ; 0x939000
000000000064ad2c	add	x9, x9, #0xd34 ; literal pool for: "azanediyl"
000000000064ad30	cmp	w21, #0x0
000000000064ad34	csel	x1, x9, x8, eq
000000000064ad38	b	0x64ad80
000000000064ad3c	cmp	w25, #0x2
000000000064ad40	b.ne	0x64ad58
000000000064ad44	cmp	w24, #0x1
000000000064ad48	b.ne	0x64ad58
000000000064ad4c	adrp	x1, 751 ; 0x939000
000000000064ad50	add	x1, x1, #0xd3e ; literal pool for: "azanylylidene"
000000000064ad54	b	0x64ad80
000000000064ad58	cmp	w25, #0x1
000000000064ad5c	b.ne	0x64ad78
000000000064ad60	cmp	w24, #0x1
000000000064ad64	b.ne	0x64ad78
000000000064ad68	cbz	w21, 0x64ad78
000000000064ad6c	adrp	x1, 751 ; 0x939000
000000000064ad70	add	x1, x1, #0xc58 ; literal pool for: "azeno"
000000000064ad74	b	0x64ad80
000000000064ad78	adrp	x1, 722 ; 0x91c000
000000000064ad7c	add	x1, x1, #0xb4 ; literal pool for: "amine"
000000000064ad80	mov	x0, x19
000000000064ad84	ldp	x29, x30, [sp, #0x40]
000000000064ad88	ldp	x20, x19, [sp, #0x30]
000000000064ad8c	ldp	x22, x21, [sp, #0x20]
000000000064ad90	ldp	x24, x23, [sp, #0x10]
000000000064ad94	ldp	x26, x25, [sp], #0x50
000000000064ad98	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
```

