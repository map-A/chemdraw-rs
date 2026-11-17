# 类反汇编规范：`SNFGCarboxylicAcid`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNFGCarboxylicAcid::GetSuffixFirstWord(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 36 | Complex |
| `SNFGCarboxylicAcid::GetReplacements(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 269 | Complex |
| `SNFGCarboxylicAcid::GetSubstituentRootName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&, bool&) const` | 4 | Trivial/Inline |
| `SNFGCarboxylicAcid::~SNFGCarboxylicAcid()` | 1 | Trivial/Inline |
| `SNFGCarboxylicAcid::~SNFGCarboxylicAcid()` | 1 | Trivial/Inline |
| `SNFGCarboxylicAcid::GetMultiplierPrefix(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 4 | Trivial/Inline |
| `SNFGCarboxylicAcid::GetSuffixSecondWord(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 4 | Trivial/Inline |
| `SNFGCarboxylicAcid::GetSuffixFirstWord(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const (.cold.1)` | 8 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNFGCarboxylicAcid::GetReplacements(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const`

- **符号原名**：`__ZNK18SNFGCarboxylicAcid15GetReplacementsERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：269 行

```asm
0000000000667cd0	stp	x26, x25, [sp, #-0x50]!
0000000000667cd4	stp	x24, x23, [sp, #0x10]
0000000000667cd8	stp	x22, x21, [sp, #0x20]
0000000000667cdc	stp	x20, x19, [sp, #0x30]
0000000000667ce0	stp	x29, x30, [sp, #0x40]
0000000000667ce4	add	x29, sp, #0x40
0000000000667ce8	sub	sp, sp, #0x1c0
0000000000667cec	mov	x21, x2
0000000000667cf0	mov	x22, x1
0000000000667cf4	mov	x23, x0
0000000000667cf8	mov	x19, x8
0000000000667cfc	ldr	w25, [x0, #0x8]
0000000000667d00	ldr	x8, [x1]
0000000000667d04	ldr	x8, [x8, #0x20]
0000000000667d08	mov	x0, x1
0000000000667d0c	blr	x8
0000000000667d10	mov	x20, x0
0000000000667d14	ldr	x8, [x23]
0000000000667d18	ldr	x8, [x8, #0x80]
0000000000667d1c	mov	x0, x23
0000000000667d20	mov	x1, x20
0000000000667d24	mov	x2, x21
0000000000667d28	blr	x8
0000000000667d2c	mov	x24, x0
0000000000667d30	ldr	x8, [x21]
0000000000667d34	ldr	w1, [x8, #0x8]
0000000000667d38	ldr	x8, [x20]
0000000000667d3c	ldr	x8, [x8, #0x198]
0000000000667d40	mov	x0, x20
0000000000667d44	blr	x8
0000000000667d48	ldr	w8, [x0, #0x14]
0000000000667d4c	cmp	w8, #0x6
0000000000667d50	b.ne	0x667e64
0000000000667d54	ldp	x9, x8, [x21]
0000000000667d58	sub	x8, x8, x9
0000000000667d5c	asr	x8, x8, #3
0000000000667d60	mov	x9, #0x4ec5
0000000000667d64	movk	x9, #0xc4ec, lsl #16
0000000000667d68	movk	x9, #0xec4e, lsl #32
0000000000667d6c	movk	x9, #0x4ec4, lsl #48
0000000000667d70	mul	x8, x8, x9
0000000000667d74	cmp	x8, #0x2
0000000000667d78	b.hi	0x66800c
0000000000667d7c	ldr	x8, [x22]
0000000000667d80	ldr	x8, [x8, #0xd8]
0000000000667d84	mov	x0, x22
0000000000667d88	blr	x8
0000000000667d8c	cbz	w0, 0x667dc4
0000000000667d90	ldr	x8, [x22, #0x258]
0000000000667d94	add	x9, x22, #0x260
0000000000667d98	cmp	x8, #0x0
0000000000667d9c	csel	x0, x9, x8, eq
0000000000667da0	ldr	x8, [x0]
0000000000667da4	ldr	x8, [x8, #0xd8]
0000000000667da8	blr	x8
0000000000667dac	tbnz	w0, #0x0, 0x667df4
0000000000667db0	ldr	x8, [x22]
0000000000667db4	ldr	x8, [x8, #0xe8]
0000000000667db8	mov	x0, x22
0000000000667dbc	blr	x8
0000000000667dc0	cbz	w0, 0x667df4
0000000000667dc4	ldr	x8, [x22]
0000000000667dc8	ldr	x8, [x8, #0xf8]
0000000000667dcc	mov	x0, x22
0000000000667dd0	blr	x8
0000000000667dd4	cbz	w0, 0x667e10
0000000000667dd8	ldr	x8, [x21]
0000000000667ddc	add	x1, x8, #0x8
0000000000667de0	ldr	x8, [x22]
0000000000667de4	ldr	x8, [x8, #0x98]
0000000000667de8	mov	x0, x22
0000000000667dec	blr	x8
0000000000667df0	tbnz	w0, #0x0, 0x667e10
0000000000667df4	ldr	x8, [x23]
0000000000667df8	ldr	x8, [x8, #0x80]
0000000000667dfc	mov	x0, x23
0000000000667e00	mov	x1, x20
0000000000667e04	mov	x2, x21
0000000000667e08	blr	x8
0000000000667e0c	tbz	w0, #0x0, 0x66800c
0000000000667e10	cmp	w25, #0x2d
0000000000667e14	b.hi	0x667e4c
0000000000667e18	mov	w8, #0x1
0000000000667e1c	lsl	x8, x8, x25
0000000000667e20	mov	x9, #0x40
0000000000667e24	movk	x9, #0x8000, lsl #16
0000000000667e28	movk	x9, #0x2000, lsl #32
0000000000667e2c	tst	x8, x9
0000000000667e30	b.ne	0x667fe4
0000000000667e34	mov	w8, #0x1
0000000000667e38	lsl	x8, x8, x25
0000000000667e3c	mov	x9, #0x10000000
0000000000667e40	movk	x9, #0x400, lsl #32
0000000000667e44	tst	x8, x9
0000000000667e48	b.ne	0x667fe4
0000000000667e4c	tbnz	w24, #0x0, 0x667e58
0000000000667e50	cmp	w25, #0x39
0000000000667e54	b.eq	0x667fe4
0000000000667e58	adrp	x1, 693 ; 0x91c000
0000000000667e5c	add	x1, x1, #0x3c0 ; literal pool for: "o"
0000000000667e60	b	0x667fec
0000000000667e64	tbz	w24, #0x0, 0x667fe4
0000000000667e68	ldr	x8, [x21]
0000000000667e6c	ldr	w9, [x8, #0x8]
0000000000667e70	stur	w9, [x29, #-0x44]
0000000000667e74	add	x21, x8, #0x10
0000000000667e78	sub	x8, x29, #0xf8
0000000000667e7c	sub	x1, x29, #0x44
0000000000667e80	mov	x0, x20
0000000000667e84	bl	__Z10ccAlpha_AARK10ccMoleculeRKi
0000000000667e88	sub	x8, x29, #0xa0
0000000000667e8c	sub	x1, x29, #0xf8
0000000000667e90	mov	x0, x21
0000000000667e94	bl	__ZNK5ccSetanERKS_
0000000000667e98	sub	x0, x29, #0xf8
0000000000667e9c	bl	__ZN5ccSetD1Ev
0000000000667ea0	add	x8, sp, #0xb0
0000000000667ea4	mov	x0, x20
0000000000667ea8	mov	w1, #0x7
0000000000667eac	mov	w2, #0x0
0000000000667eb0	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
0000000000667eb4	sub	x8, x29, #0xf8
0000000000667eb8	sub	x0, x29, #0xa0
0000000000667ebc	add	x1, sp, #0xb0
0000000000667ec0	bl	__ZNK5ccSetanERKS_
0000000000667ec4	add	x0, sp, #0xb0
0000000000667ec8	bl	__ZN5ccSetD1Ev
0000000000667ecc	add	x8, sp, #0x58
0000000000667ed0	mov	x0, x20
0000000000667ed4	mov	w1, #0x8
0000000000667ed8	mov	w2, #0x0
0000000000667edc	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
0000000000667ee0	add	x8, sp, #0xb0
0000000000667ee4	sub	x0, x29, #0xa0
0000000000667ee8	add	x1, sp, #0x58
0000000000667eec	bl	__ZNK5ccSetanERKS_
0000000000667ef0	add	x0, sp, #0x58
0000000000667ef4	bl	__ZN5ccSetD1Ev
0000000000667ef8	ldur	w8, [x29, #-0xa8]
0000000000667efc	cmn	w8, #0x1
0000000000667f00	b.eq	0x668048
0000000000667f04	ldr	w21, [sp, #0x104]
0000000000667f08	tbz	w21, #0x1f, 0x667f1c
0000000000667f0c	add	x0, sp, #0xb0
0000000000667f10	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000667f14	mov	x21, x0
0000000000667f18	str	w0, [sp, #0x104]
0000000000667f1c	ldur	w22, [x29, #-0xa4]
0000000000667f20	tbz	w22, #0x1f, 0x667f34
0000000000667f24	sub	x0, x29, #0xf8
0000000000667f28	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000667f2c	mov	x22, x0
0000000000667f30	stur	w0, [x29, #-0xa4]
0000000000667f34	ldur	w0, [x29, #-0x4c]
0000000000667f38	tbz	w0, #0x1f, 0x667f48
0000000000667f3c	sub	x0, x29, #0xa0
0000000000667f40	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000667f44	stur	w0, [x29, #-0x4c]
0000000000667f48	add	w8, w22, w21
0000000000667f4c	cmp	w8, w0
0000000000667f50	b.ne	0x668048
0000000000667f54	mov	x8, sp
0000000000667f58	sub	x1, x29, #0x44
0000000000667f5c	mov	x0, x20
0000000000667f60	bl	__Z10ccAlpha_AARK10ccMoleculeRKi
0000000000667f64	add	x8, sp, #0x58
0000000000667f68	mov	x0, sp
0000000000667f6c	sub	x1, x29, #0xf8
0000000000667f70	bl	__ZNK5ccSetanERKS_
0000000000667f74	mov	x0, sp
0000000000667f78	bl	__ZN5ccSetD1Ev
0000000000667f7c	ldr	w8, [sp, #0xa8]
0000000000667f80	cmn	w8, #0x1
0000000000667f84	b.eq	0x668040
0000000000667f88	ldur	w21, [x29, #-0x44]
0000000000667f8c	add	x0, sp, #0x58
0000000000667f90	mov	w1, #-0x1
0000000000667f94	bl	__ZNK5ccSet7NextMemEi
0000000000667f98	mov	x2, x0
0000000000667f9c	mov	x0, x20
0000000000667fa0	mov	x1, x21
0000000000667fa4	bl	__Z10ccFindBondRK10ccMoleculeii
0000000000667fa8	mov	x1, x0
0000000000667fac	ldr	x8, [x20]
0000000000667fb0	ldr	x8, [x8, #0x1a8]
0000000000667fb4	mov	x0, x20
0000000000667fb8	blr	x8
0000000000667fbc	ldr	w8, [x0, #0x1c]
0000000000667fc0	cmp	w8, #0x1
0000000000667fc4	b.ne	0x668040
0000000000667fc8	adrp	x1, 686 ; 0x915000
0000000000667fcc	add	x1, x1, #0x2f9 ; literal pool for: ""
0000000000667fd0	mov	x0, x19
0000000000667fd4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000667fd8	add	x0, sp, #0x58
0000000000667fdc	bl	__ZN5ccSetD1Ev
0000000000667fe0	b	0x668058
0000000000667fe4	adrp	x1, 686 ; 0x915000
0000000000667fe8	add	x1, x1, #0x2f9 ; literal pool for: ""
0000000000667fec	mov	x0, x19
0000000000667ff0	add	sp, sp, #0x1c0
0000000000667ff4	ldp	x29, x30, [sp, #0x40]
0000000000667ff8	ldp	x20, x19, [sp, #0x30]
0000000000667ffc	ldp	x22, x21, [sp, #0x20]
0000000000668000	ldp	x24, x23, [sp, #0x10]
0000000000668004	ldp	x26, x25, [sp], #0x50
0000000000668008	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000066800c	ldr	x8, [x23]
0000000000668010	ldr	x3, [x8, #0x140]
0000000000668014	mov	x8, x19
0000000000668018	mov	x0, x23
000000000066801c	mov	x1, x22
0000000000668020	mov	x2, x21
0000000000668024	add	sp, sp, #0x1c0
0000000000668028	ldp	x29, x30, [sp, #0x40]
000000000066802c	ldp	x20, x19, [sp, #0x30]
0000000000668030	ldp	x22, x21, [sp, #0x20]
0000000000668034	ldp	x24, x23, [sp, #0x10]
0000000000668038	ldp	x26, x25, [sp], #0x50
000000000066803c	br	x3
0000000000668040	add	x0, sp, #0x58
0000000000668044	bl	__ZN5ccSetD1Ev
0000000000668048	adrp	x1, 692 ; 0x91c000
000000000066804c	add	x1, x1, #0x3c0 ; literal pool for: "o"
0000000000668050	mov	x0, x19
0000000000668054	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000668058	add	x0, sp, #0xb0
000000000066805c	bl	__ZN5ccSetD1Ev
0000000000668060	sub	x0, x29, #0xf8
0000000000668064	bl	__ZN5ccSetD1Ev
0000000000668068	sub	x0, x29, #0xa0
000000000066806c	bl	__ZN5ccSetD1Ev
0000000000668070	add	sp, sp, #0x1c0
0000000000668074	ldp	x29, x30, [sp, #0x40]
0000000000668078	ldp	x20, x19, [sp, #0x30]
000000000066807c	ldp	x22, x21, [sp, #0x20]
0000000000668080	ldp	x24, x23, [sp, #0x10]
0000000000668084	ldp	x26, x25, [sp], #0x50
0000000000668088	ret
000000000066808c	mov	x19, x0
0000000000668090	mov	x0, sp
0000000000668094	b	0x6680a4
0000000000668098	b	0x6680e0
000000000066809c	mov	x19, x0
00000000006680a0	add	x0, sp, #0x58
00000000006680a4	bl	__ZN5ccSetD1Ev
00000000006680a8	b	0x6680e4
00000000006680ac	mov	x19, x0
00000000006680b0	add	x0, sp, #0x58
00000000006680b4	b	0x6680e8
; ... (truncated 19 instructions)
```

### `SNFGCarboxylicAcid::GetSuffixFirstWord(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const`

- **符号原名**：`__ZNK18SNFGCarboxylicAcid18GetSuffixFirstWordERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
000000000066538c	sub	sp, sp, #0x50
0000000000665390	stp	x20, x19, [sp, #0x30]
0000000000665394	stp	x29, x30, [sp, #0x40]
0000000000665398	add	x29, sp, #0x40
000000000066539c	mov	x19, x8
00000000006653a0	stp	xzr, xzr, [sp, #0x18]
00000000006653a4	str	xzr, [sp, #0x28]
00000000006653a8	stp	xzr, xzr, [x8, #0x8]
00000000006653ac	str	xzr, [x8]
00000000006653b0	ldr	x8, [x0]
00000000006653b4	ldr	x9, [x8, #0x1d0]
00000000006653b8	mov	x8, sp
00000000006653bc	add	x3, sp, #0x18
00000000006653c0	mov	x4, x19
00000000006653c4	blr	x9
00000000006653c8	ldrsb	w8, [sp, #0x17]
00000000006653cc	tbz	w8, #0x1f, 0x6653d8
00000000006653d0	ldr	x0, [sp]
00000000006653d4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006653d8	ldrsb	w8, [sp, #0x2f]
00000000006653dc	tbz	w8, #0x1f, 0x6653e8
00000000006653e0	ldr	x0, [sp, #0x18]
00000000006653e4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006653e8	ldp	x29, x30, [sp, #0x40]
00000000006653ec	ldp	x20, x19, [sp, #0x30]
00000000006653f0	add	sp, sp, #0x50
00000000006653f4	ret
00000000006653f8	mov	x20, x0
00000000006653fc	ldrsb	w8, [x19, #0x17]
0000000000665400	tbz	w8, #0x1f, 0x66540c
0000000000665404	ldr	x0, [x19]
0000000000665408	bl	0x889280 ; symbol stub for: __ZdlPv
000000000066540c	add	x0, sp, #0x18
0000000000665410	bl	__ZNK18SNFGCarboxylicAcid18GetSuffixFirstWordERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEE.cold.1
0000000000665414	mov	x0, x20
0000000000665418	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNFGCarboxylicAcid::GetSuffixFirstWord(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const (.cold.1)`

- **符号原名**：`__ZNK18SNFGCarboxylicAcid18GetSuffixFirstWordERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEE.cold.1`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
0000000000888694	stp	x29, x30, [sp, #-0x10]!
0000000000888698	mov	x29, sp
000000000088869c	ldrsb	w8, [x0, #0x17]
00000000008886a0	tbz	w8, #0x1f, 0x8886ac
00000000008886a4	ldr	x0, [x0]
00000000008886a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000008886ac	ldp	x29, x30, [sp], #0x10
00000000008886b0	ret
```

