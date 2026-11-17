# 类反汇编规范：`SNFGCarboxylicEster`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNFGCarboxylicEster::GetLocant(SNNamedObject const&, SNFunctionalGroup const*, std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>> const&, std::__1::map<int, SNLocant, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, SNLocant>>>&, bool) const` | 1364 | Complex |
| `SNFGCarboxylicEster::~SNFGCarboxylicEster()` | 1 | Trivial/Inline |
| `SNFGCarboxylicEster::~SNFGCarboxylicEster()` | 1 | Trivial/Inline |
| `SNFGCarboxylicEster::SubstituentNamesOutFront() const` | 2 | Trivial/Inline |
| `SNFGCarboxylicEster::GetSubstituentSeparator() const` | 4 | Trivial/Inline |
| `SNFGCarboxylicEster::GetFunctionalNameSeparator() const` | 3 | Trivial/Inline |
| `SNFGCarboxylicEster::GetSuffixSecondWord(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 4 | Trivial/Inline |
| `SNFGCarboxylicEster::GetSubstituentRootName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&, bool&) const` | 12 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNFGCarboxylicEster::GetLocant(SNNamedObject const&, SNFunctionalGroup const*, std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>> const&, std::__1::map<int, SNLocant, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, SNLocant>>>&, bool) const`

- **符号原名**：`__ZNK19SNFGCarboxylicEster9GetLocantERK13SNNamedObjectPK17SNFunctionalGroupRKNSt3__16vectorIP24SNNamedObjectSubstituentNS6_9allocatorIS9_EEEERNS6_3mapIi8SNLocantNS6_4lessIiEENSA_INS6_4pairIKiSG_EEEEEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1364 行

```asm
0000000000662b24	stp	x28, x27, [sp, #-0x60]!
0000000000662b28	stp	x26, x25, [sp, #0x10]
0000000000662b2c	stp	x24, x23, [sp, #0x20]
0000000000662b30	stp	x22, x21, [sp, #0x30]
0000000000662b34	stp	x20, x19, [sp, #0x40]
0000000000662b38	stp	x29, x30, [sp, #0x50]
0000000000662b3c	add	x29, sp, #0x50
0000000000662b40	sub	sp, sp, #0x1d0
0000000000662b44	mov	x20, x8
0000000000662b48	cbz	x2, 0x662b90
0000000000662b4c	mov	x22, x3
0000000000662b50	mov	x21, x2
0000000000662b54	mov	x23, x1
0000000000662b58	mov	x19, x0
0000000000662b5c	sub	x8, x29, #0x70
0000000000662b60	bl	__ZNK8SNFGAcid9GetLocantERK13SNNamedObjectPK17SNFunctionalGroupRKNSt3__16vectorIP24SNNamedObjectSubstituentNS6_9allocatorIS9_EEEERNS6_3mapIi8SNLocantNS6_4lessIiEENSA_INS6_4pairIKiSG_EEEEEEb
0000000000662b64	ldurb	w8, [x29, #-0x59]
0000000000662b68	sxtb	w9, w8
0000000000662b6c	ldur	x10, [x29, #-0x68]
0000000000662b70	cmp	w9, #0x0
0000000000662b74	csel	x8, x10, x8, lt
0000000000662b78	cbz	x8, 0x662bbc
0000000000662b7c	ldur	q0, [x29, #-0x70]
0000000000662b80	str	q0, [x20]
0000000000662b84	ldur	x8, [x29, #-0x60]
0000000000662b88	str	x8, [x20, #0x10]
0000000000662b8c	b	0x663e4c
0000000000662b90	adrp	x1, 691 ; 0x915000
0000000000662b94	add	x1, x1, #0x2f9 ; literal pool for: ""
0000000000662b98	mov	x0, x20
0000000000662b9c	add	sp, sp, #0x1d0
0000000000662ba0	ldp	x29, x30, [sp, #0x50]
0000000000662ba4	ldp	x20, x19, [sp, #0x40]
0000000000662ba8	ldp	x22, x21, [sp, #0x30]
0000000000662bac	ldp	x24, x23, [sp, #0x20]
0000000000662bb0	ldp	x26, x25, [sp, #0x10]
0000000000662bb4	ldp	x28, x27, [sp], #0x60
0000000000662bb8	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000662bbc	str	x20, [sp, #0x8]
0000000000662bc0	ldr	x8, [x23]
0000000000662bc4	ldr	x8, [x8, #0x20]
0000000000662bc8	str	x23, [sp, #0x30]
0000000000662bcc	mov	x0, x23
0000000000662bd0	blr	x8
0000000000662bd4	mov	x23, x0
0000000000662bd8	add	x2, x21, #0x238
0000000000662bdc	ldr	x8, [x19]
0000000000662be0	ldr	x8, [x8, #0x178]
0000000000662be4	sub	x3, x29, #0x71
0000000000662be8	mov	x0, x19
0000000000662bec	mov	x1, x23
0000000000662bf0	str	x2, [sp, #0x50]
0000000000662bf4	blr	x8
0000000000662bf8	bl	__Z15GetChalcogenSetv
0000000000662bfc	mov	x19, x0
0000000000662c00	ldr	x20, [x21, #0x240]
0000000000662c04	ldr	x24, [x21, #0x238]
0000000000662c08	ldr	x9, [sp, #0x30]
0000000000662c0c	ldr	x8, [x9, #0x258]
0000000000662c10	add	x9, x9, #0x260
0000000000662c14	cmp	x8, #0x0
0000000000662c18	str	x9, [sp, #0x20]
0000000000662c1c	csel	x1, x9, x8, eq
0000000000662c20	mov	x0, x21
0000000000662c24	bl	__ZNK17SNFunctionalGroup16FindSubstituentsERK15SNParentHydride
0000000000662c28	str	x20, [sp, #0x48]
0000000000662c2c	str	x22, [sp, #0x18]
0000000000662c30	ldr	x26, [x21, #0x250]
0000000000662c34	ldr	x8, [x21, #0x258]
0000000000662c38	cmp	x26, x8
0000000000662c3c	b.eq	0x662dec
0000000000662c40	mov	w22, #0x0
0000000000662c44	mov	x27, #0x656e
0000000000662c48	movk	x27, #0x6f67, lsl #16
0000000000662c4c	movk	x27, #0x6472, lsl #32
0000000000662c50	movk	x27, #0x6879, lsl #48
0000000000662c54	mov	x28, #0x7968
0000000000662c58	movk	x28, #0x7264, lsl #16
0000000000662c5c	movk	x28, #0x676f, lsl #32
0000000000662c60	movk	x28, #0x6e65, lsl #48
0000000000662c64	ldr	x0, [x26]
0000000000662c68	ldr	x8, [x0]
0000000000662c6c	ldr	x8, [x8, #0x208]
0000000000662c70	blr	x8
0000000000662c74	mov	x20, x0
0000000000662c78	ldr	x0, [x26]
0000000000662c7c	ldr	x8, [x0]
0000000000662c80	ldr	x8, [x8, #0x208]
0000000000662c84	blr	x8
0000000000662c88	mov	x0, x20
0000000000662c8c	mov	w1, #-0x1
0000000000662c90	bl	__ZNK5ccSet7NextMemEi
0000000000662c94	mov	x25, x0
0000000000662c98	cmn	w25, #0x1
0000000000662c9c	b.eq	0x662dd8
0000000000662ca0	ldr	x8, [x23]
0000000000662ca4	ldr	x8, [x8, #0x198]
0000000000662ca8	mov	x0, x23
0000000000662cac	mov	x1, x25
0000000000662cb0	blr	x8
0000000000662cb4	ldr	w1, [x0, #0x14]
0000000000662cb8	mov	x0, x19
0000000000662cbc	bl	__ZNK5ccSet5IsMemEi
0000000000662cc0	tbz	w0, #0x0, 0x662db8
0000000000662cc4	ldr	x0, [x26]
0000000000662cc8	ldr	x8, [x0]
0000000000662ccc	ldr	x8, [x8, #0x20]
0000000000662cd0	blr	x8
0000000000662cd4	ldr	x8, [x0]
0000000000662cd8	ldr	x8, [x8, #0x130]
0000000000662cdc	blr	x8
0000000000662ce0	cmp	w0, #0x1
0000000000662ce4	b.ne	0x662d3c
0000000000662ce8	ldr	x0, [x26]
0000000000662cec	ldr	x8, [x0]
0000000000662cf0	ldr	x8, [x8, #0x20]
0000000000662cf4	blr	x8
0000000000662cf8	ldr	x8, [x0]
0000000000662cfc	ldr	x8, [x8, #0x198]
0000000000662d00	mov	w1, #0x0
0000000000662d04	blr	x8
0000000000662d08	ldr	w8, [x0, #0x14]
0000000000662d0c	cmp	w8, #0x1
0000000000662d10	b.ne	0x662d3c
0000000000662d14	ldr	x0, [x26]
0000000000662d18	ldr	x8, [x0]
0000000000662d1c	ldr	x8, [x8, #0x20]
0000000000662d20	blr	x8
0000000000662d24	ldr	x8, [x0]
0000000000662d28	ldr	x8, [x8, #0x198]
0000000000662d2c	mov	w1, #0x0
0000000000662d30	blr	x8
0000000000662d34	ldrh	w8, [x0, #0x38]
0000000000662d38	cbnz	w8, 0x662db8
0000000000662d3c	ldr	x0, [x26]
0000000000662d40	ldr	x8, [x0]
0000000000662d44	ldr	x9, [x8, #0x28]
0000000000662d48	add	x8, sp, #0xe8
0000000000662d4c	mov	w1, #0x0
0000000000662d50	mov	x2, #0x0
0000000000662d54	mov	x3, #0x0
0000000000662d58	mov	x4, #0x0
0000000000662d5c	blr	x9
0000000000662d60	ldrsb	w8, [sp, #0xff]
0000000000662d64	tbnz	w8, #0x1f, 0x662d80
0000000000662d68	cmp	w8, #0x8
0000000000662d6c	b.ne	0x662db4
0000000000662d70	ldr	x8, [sp, #0xe8]
0000000000662d74	cmp	x8, x28
0000000000662d78	b.ne	0x662db4
0000000000662d7c	b	0x662db8
0000000000662d80	ldp	x0, x8, [sp, #0xe8]
0000000000662d84	cmp	x8, #0x8
0000000000662d88	b.ne	0x662db0
0000000000662d8c	ldr	x8, [x0]
0000000000662d90	rev	x8, x8
0000000000662d94	cmp	x8, x27
0000000000662d98	cset	w8, hi
0000000000662d9c	cset	w9, lo
0000000000662da0	sub	w20, w8, w9
0000000000662da4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000662da8	cbnz	w20, 0x662db4
0000000000662dac	b	0x662db8
0000000000662db0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000662db4	add	w22, w22, #0x1
0000000000662db8	ldr	x0, [x26]
0000000000662dbc	ldr	x8, [x0]
0000000000662dc0	ldr	x8, [x8, #0x208]
0000000000662dc4	blr	x8
0000000000662dc8	mov	x1, x25
0000000000662dcc	bl	__ZNK5ccSet7NextMemEi
0000000000662dd0	mov	x25, x0
0000000000662dd4	b	0x662c98
0000000000662dd8	add	x26, x26, #0x8
0000000000662ddc	ldr	x8, [x21, #0x258]
0000000000662de0	cmp	x26, x8
0000000000662de4	b.ne	0x662c64
0000000000662de8	b	0x662df0
0000000000662dec	mov	w22, #0x0
0000000000662df0	ldr	x8, [sp, #0x50]
0000000000662df4	ldr	x8, [x8]
0000000000662df8	add	x26, x8, #0x10
0000000000662dfc	mov	x0, x26
0000000000662e00	mov	w1, #-0x1
0000000000662e04	bl	__ZNK5ccSet7NextMemEi
0000000000662e08	mov	x25, x0
0000000000662e0c	ldr	x8, [sp, #0x48]
0000000000662e10	sub	x8, x8, x24
0000000000662e14	asr	x8, x8, #3
0000000000662e18	mov	x9, #0x4ec5
0000000000662e1c	movk	x9, #0xc4ec, lsl #16
0000000000662e20	movk	x9, #0xec4e, lsl #32
0000000000662e24	movk	x9, #0x4ec4, lsl #48
0000000000662e28	mul	x20, x8, x9
0000000000662e2c	ldr	x24, [sp, #0x18]
0000000000662e30	cmn	w25, #0x1
0000000000662e34	b.eq	0x662eb0
0000000000662e38	ldr	x0, [sp, #0x30]
0000000000662e3c	ldr	x8, [x0]
0000000000662e40	ldr	x8, [x8, #0x20]
0000000000662e44	blr	x8
0000000000662e48	ldr	x8, [x0]
0000000000662e4c	ldr	x8, [x8, #0x198]
0000000000662e50	mov	x1, x25
0000000000662e54	blr	x8
0000000000662e58	ldr	w8, [x0, #0x30]
0000000000662e5c	tbnz	w8, #0x1f, 0x662e74
0000000000662e60	mov	x0, x26
0000000000662e64	mov	x1, x25
0000000000662e68	bl	__ZNK5ccSet7NextMemEi
0000000000662e6c	mov	x25, x0
0000000000662e70	b	0x662e30
0000000000662e74	cmp	w22, #0x1
0000000000662e78	b.lt	0x662eb0
0000000000662e7c	ldr	x8, [sp, #0x30]
0000000000662e80	ldr	x8, [x8, #0x258]
0000000000662e84	cmp	x8, #0x0
0000000000662e88	ldr	x9, [sp, #0x20]
0000000000662e8c	csel	x8, x9, x8, eq
0000000000662e90	ldr	x9, [x8, #0x558]
0000000000662e94	ldr	x8, [x8, #0x550]
0000000000662e98	sub	x8, x9, x8
0000000000662e9c	tst	x8, #0x7fffffff8
0000000000662ea0	cset	w8, eq
0000000000662ea4	str	w8, [sp, #0x2c]
0000000000662ea8	cinc	w22, w22, eq
0000000000662eac	b	0x662eb4
0000000000662eb0	str	wzr, [sp, #0x2c]
0000000000662eb4	cmn	w25, #0x1
0000000000662eb8	cset	w8, ne
0000000000662ebc	str	w8, [sp, #0x28]
0000000000662ec0	ldr	x8, [sp, #0x30]
0000000000662ec4	ldr	x8, [x8, #0x258]
0000000000662ec8	cmp	x8, #0x0
0000000000662ecc	ldr	x9, [sp, #0x20]
0000000000662ed0	csel	x8, x9, x8, eq
0000000000662ed4	ldr	x9, [x8, #0x558]
0000000000662ed8	ldr	x8, [x8, #0x550]
0000000000662edc	sub	x8, x9, x8
0000000000662ee0	lsr	x8, x8, #3
0000000000662ee4	madd	w8, w22, w8, w22
0000000000662ee8	sxtw	x26, w8
0000000000662eec	ldp	x10, x9, [x24]
0000000000662ef0	sub	x9, x9, x10
0000000000662ef4	asr	x27, x9, #3
0000000000662ef8	cmp	x27, w8, sxtw
0000000000662efc	b.ne	0x662f34
0000000000662f00	ldr	x8, [x21, #0x240]
0000000000662f04	ldr	x9, [x21, #0x238]
0000000000662f08	sub	x8, x8, x9
; ... (truncated 1114 instructions)
```

### `SNFGCarboxylicEster::GetSubstituentRootName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&, bool&) const`

- **符号原名**：`__ZNK19SNFGCarboxylicEster22GetSubstituentRootNameERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEERb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
000000000066d86c	stp	x20, x19, [sp, #-0x20]!
000000000066d870	stp	x29, x30, [sp, #0x10]
000000000066d874	add	x29, sp, #0x10
000000000066d878	mov	x19, x8
000000000066d87c	mov	w0, #0x49b
000000000066d880	bl	__Z16ThrowSNExceptioni
000000000066d884	adrp	x1, 680 ; 0x915000
000000000066d888	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000066d88c	mov	x0, x19
000000000066d890	ldp	x29, x30, [sp, #0x10]
000000000066d894	ldp	x20, x19, [sp], #0x20
000000000066d898	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
```

