# 类反汇编规范：`SNFGChalcogenAcidHalide`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNFGChalcogenAcidHalide::GetSuffixFirstWord(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 116 | Complex |
| `SNFGChalcogenAcidHalide::~SNFGChalcogenAcidHalide()` | 1 | Trivial/Inline |
| `SNFGChalcogenAcidHalide::~SNFGChalcogenAcidHalide()` | 1 | Trivial/Inline |
| `SNFGChalcogenAcidHalide::AllowFunctionalAtomChainConnections() const` | 2 | Trivial/Inline |
| `SNFGChalcogenAcidHalide::GetTrivialNameType() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNFGChalcogenAcidHalide::GetSuffixFirstWord(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const`

- **符号原名**：`__ZNK23SNFGChalcogenAcidHalide18GetSuffixFirstWordERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：116 行

```asm
000000000066a364	stp	x28, x27, [sp, #-0x60]!
000000000066a368	stp	x26, x25, [sp, #0x10]
000000000066a36c	stp	x24, x23, [sp, #0x20]
000000000066a370	stp	x22, x21, [sp, #0x30]
000000000066a374	stp	x20, x19, [sp, #0x40]
000000000066a378	stp	x29, x30, [sp, #0x50]
000000000066a37c	add	x29, sp, #0x50
000000000066a380	sub	sp, sp, #0x1a0
000000000066a384	mov	x20, x2
000000000066a388	mov	x21, x1
000000000066a38c	mov	x22, x0
000000000066a390	mov	x19, x8
000000000066a394	ldr	x8, [x1]
000000000066a398	ldr	x8, [x8, #0x20]
000000000066a39c	mov	x0, x1
000000000066a3a0	blr	x8
000000000066a3a4	mov	x24, x0
000000000066a3a8	ldr	x8, [x20]
000000000066a3ac	ldr	w2, [x8, #0x8]
000000000066a3b0	stur	w2, [x29, #-0x54]
000000000066a3b4	add	x23, x8, #0x10
000000000066a3b8	add	x0, sp, #0xb0
000000000066a3bc	mov	x1, x24
000000000066a3c0	mov	x3, x23
000000000066a3c4	mov	x4, #0x0
000000000066a3c8	mov	w5, #0x1
000000000066a3cc	bl	__ZN10AcidRankerC2ERK10ccMoleculeiRK5ccSetPK12SNQueryMatchb
000000000066a3d0	ldr	w8, [sp, #0xdc]
000000000066a3d4	ldp	w9, w10, [sp, #0xfc]
000000000066a3d8	add	w8, w9, w8
000000000066a3dc	add	w8, w8, w10
000000000066a3e0	cmp	w8, #0x2
000000000066a3e4	b.ne	0x66a49c
000000000066a3e8	ldr	w25, [sp, #0xf0]
000000000066a3ec	ldr	w26, [sp, #0xe8]
000000000066a3f0	mov	x8, sp
000000000066a3f4	sub	x1, x29, #0x54
000000000066a3f8	mov	x0, x24
000000000066a3fc	bl	__Z10ccAlpha_AARK10ccMoleculeRKi
000000000066a400	add	x8, sp, #0x58
000000000066a404	mov	x0, sp
000000000066a408	mov	x1, x23
000000000066a40c	bl	__ZNK5ccSetmiERKS_
000000000066a410	ldr	w0, [sp, #0xac]
000000000066a414	tbz	w0, #0x1f, 0x66a424
000000000066a418	add	x0, sp, #0x58
000000000066a41c	bl	__ZNK5ccSet14CountTotalBitsEv
000000000066a420	str	w0, [sp, #0xac]
000000000066a424	add	w8, w26, w25
000000000066a428	add	w23, w8, w0
000000000066a42c	add	x0, sp, #0x58
000000000066a430	bl	__ZN5ccSetD1Ev
000000000066a434	mov	x0, sp
000000000066a438	bl	__ZN5ccSetD1Ev
000000000066a43c	cmp	w23, #0x2
000000000066a440	b.ne	0x66a49c
000000000066a444	ldr	x8, [x22]
000000000066a448	ldr	x9, [x8, #0x148]
000000000066a44c	add	x8, sp, #0x58
000000000066a450	mov	x0, x22
000000000066a454	mov	x1, x21
000000000066a458	mov	x2, x20
000000000066a45c	blr	x9
000000000066a460	adrp	x1, 690 ; 0x91c000
000000000066a464	add	x1, x1, #0x24a ; literal pool for: "yl"
000000000066a468	add	x0, sp, #0x58
000000000066a46c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000066a470	ldr	q0, [x0]
000000000066a474	ldr	x8, [x0, #0x10]
000000000066a478	str	x8, [x19, #0x10]
000000000066a47c	str	q0, [x19]
000000000066a480	stp	xzr, xzr, [x0, #0x8]
000000000066a484	str	xzr, [x0]
000000000066a488	ldrsb	w8, [sp, #0x6f]
000000000066a48c	tbz	w8, #0x1f, 0x66a4b0
000000000066a490	ldr	x0, [sp, #0x58]
000000000066a494	bl	0x889280 ; symbol stub for: __ZdlPv
000000000066a498	b	0x66a4b0
000000000066a49c	mov	x8, x19
000000000066a4a0	mov	x0, x22
000000000066a4a4	mov	x1, x21
000000000066a4a8	mov	x2, x20
000000000066a4ac	bl	__ZNK18SNFGCarboxylicAcid18GetSuffixFirstWordERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEE
000000000066a4b0	add	x8, sp, #0xb0
000000000066a4b4	add	x0, x8, #0x90
000000000066a4b8	bl	__ZN5ccSetD1Ev
000000000066a4bc	add	sp, sp, #0x1a0
000000000066a4c0	ldp	x29, x30, [sp, #0x50]
000000000066a4c4	ldp	x20, x19, [sp, #0x40]
000000000066a4c8	ldp	x22, x21, [sp, #0x30]
000000000066a4cc	ldp	x24, x23, [sp, #0x20]
000000000066a4d0	ldp	x26, x25, [sp, #0x10]
000000000066a4d4	ldp	x28, x27, [sp], #0x60
000000000066a4d8	ret
000000000066a4dc	mov	x19, x0
000000000066a4e0	add	x0, sp, #0x58
000000000066a4e4	bl	__ZN5ccSetD1Ev
000000000066a4e8	b	0x66a50c
000000000066a4ec	mov	x19, x0
000000000066a4f0	ldrsb	w8, [sp, #0x6f]
000000000066a4f4	tbz	w8, #0x1f, 0x66a520
000000000066a4f8	ldr	x0, [sp, #0x58]
000000000066a4fc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000066a500	b	0x66a520
000000000066a504	b	0x66a51c
000000000066a508	mov	x19, x0
000000000066a50c	mov	x0, sp
000000000066a510	bl	__ZN5ccSetD1Ev
000000000066a514	b	0x66a520
000000000066a518	b	0x66a51c
000000000066a51c	mov	x19, x0
000000000066a520	add	x8, sp, #0xb0
000000000066a524	add	x0, x8, #0x90
000000000066a528	bl	__ZN5ccSetD1Ev
000000000066a52c	mov	x0, x19
000000000066a530	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

