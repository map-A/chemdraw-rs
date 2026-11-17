# 类反汇编规范：`SNNamedObjectSubstituent`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：21

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNNamedObjectSubstituent::SNNamedObjectSubstituent(ccMolecule const*, SNNamedObject const*, ccSet const&, ccSet const&, std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<int, std::__1::allocator<int>> const&)` | 109 | Complex |
| `SNNamedObjectSubstituent::SNNamedObjectSubstituent(SNNamedObject const*, int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 40 | Complex |
| `SNNamedObjectSubstituent::SNNamedObjectSubstituent(SNNamedObject const*, int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `SNNamedObjectSubstituent::SNNamedObjectSubstituent(SNNamedObjectSubstituent const&)` | 16 | Medium |
| `SNNamedObjectSubstituent::SNNamedObjectSubstituent(SNNamedObjectSubstituent const&)` | 16 | Medium |
| `SNNamedObjectSubstituent::SNNamedObjectSubstituent(ccMolecule const*, SNNamedObject const*, ccSet const&, ccSet const&, std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<int, std::__1::allocator<int>> const&)` | 3 | Trivial/Inline |
| `SNNamedObjectSubstituent::GetAtomCount()` | 29 | Medium |
| `SNNamedObjectSubstituent::GetQueryMolecule()` | 77 | Complex |
| `SNNamedObjectSubstituent::GetStructureNameWithEnhancedStereo(bool, ccSetArray const*, ccSetArray const*)` | 3 | Trivial/Inline |
| `SNNamedObjectSubstituent::GetStructureName(bool, ccSetArray const*, ccSetArray const*, SNFixedLocants*)` | 878 | Complex |
| `SNNamedObjectSubstituent::GetAtomLocant(int const&) const` | 13 | Medium |
| `SNNamedObjectSubstituent::GetBondLocant(int const&) const` | 13 | Medium |
| `SNNamedObjectSubstituent::~SNNamedObjectSubstituent()` | 1 | Trivial/Inline |
| `SNNamedObjectSubstituent::~SNNamedObjectSubstituent()` | 5 | Medium |
| `SNNamedObjectSubstituent::GetSubstitutentDepth() const` | 2 | Trivial/Inline |
| `SNNamedObjectSubstituent::GetBridgeProperties() const` | 2 | Trivial/Inline |
| `SNNamedObjectSubstituent::GetParentBaseType() const` | 9 | Medium |
| `SNNamedObjectSubstituent::OverrideName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 21 | Medium |
| `SNNamedObjectSubstituent::SetTrivialNamesAllowed(bool const&)` | 3 | Trivial/Inline |
| `SNNamedObjectSubstituent::AreTrivialNamesAllowed()` | 2 | Trivial/Inline |
| `SNNamedObjectSubstituent::GetTrivialSubstituentName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 3084 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNNamedObjectSubstituent::GetTrivialSubstituentName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)`

- **符号原名**：`__ZN24SNNamedObjectSubstituent25GetTrivialSubstituentNameERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES7_S7_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：3084 行

```asm
00000000005b03c0	stp	x28, x27, [sp, #-0x60]!
00000000005b03c4	stp	x26, x25, [sp, #0x10]
00000000005b03c8	stp	x24, x23, [sp, #0x20]
00000000005b03cc	stp	x22, x21, [sp, #0x30]
00000000005b03d0	stp	x20, x19, [sp, #0x40]
00000000005b03d4	stp	x29, x30, [sp, #0x50]
00000000005b03d8	add	x29, sp, #0x50
00000000005b03dc	sub	sp, sp, #0x2d0
00000000005b03e0	mov	x21, x3
00000000005b03e4	mov	x25, x2
00000000005b03e8	str	x1, [sp, #0x8]
00000000005b03ec	mov	x24, x0
00000000005b03f0	adrp	x8, 1012 ; 0x9a4000
00000000005b03f4	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000005b03f8	ldr	x8, [x8]
00000000005b03fc	stur	x8, [x29, #-0x68]
00000000005b0400	ldr	x8, [x0]
00000000005b0404	ldr	x8, [x8, #0x208]
00000000005b0408	blr	x8
00000000005b040c	mov	x20, x0
00000000005b0410	ldr	w0, [x0, #0x54]
00000000005b0414	tbz	w0, #0x1f, 0x5b0424
00000000005b0418	mov	x0, x20
00000000005b041c	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005b0420	str	w0, [x20, #0x54]
00000000005b0424	cmp	w0, #0x1
00000000005b0428	b.ne	0x5b0728
00000000005b042c	ldr	x8, [x24]
00000000005b0430	ldr	x8, [x8, #0x20]
00000000005b0434	mov	x0, x24
00000000005b0438	blr	x8
00000000005b043c	mov	x20, x0
00000000005b0440	ldr	x8, [x24]
00000000005b0444	ldr	x8, [x8, #0x1f8]
00000000005b0448	mov	x0, x24
00000000005b044c	blr	x8
00000000005b0450	mov	x22, x0
00000000005b0454	ldr	x8, [x20]
00000000005b0458	ldr	x8, [x8, #0x130]
00000000005b045c	mov	x0, x20
00000000005b0460	blr	x8
00000000005b0464	subs	w8, w0, #0x1
00000000005b0468	stur	w8, [x29, #-0xc4]
00000000005b046c	b.lt	0x5b0544
00000000005b0470	adrp	x8, 937 ; 0x959000
00000000005b0474	ldr	q0, [x8, #0x420]
00000000005b0478	str	q0, [sp, #0x20]
00000000005b047c	adrp	x8, 937 ; 0x959000
00000000005b0480	ldr	q0, [x8, #0x430]
00000000005b0484	str	q0, [sp, #0x10]
00000000005b0488	ldr	x8, [x24]
00000000005b048c	ldr	x8, [x8, #0x178]
00000000005b0490	sub	x1, x29, #0xc4
00000000005b0494	mov	x0, x24
00000000005b0498	blr	x8
00000000005b049c	mov	x1, x0
00000000005b04a0	str	w0, [sp, #0x200]
00000000005b04a4	ldr	x8, [x22]
00000000005b04a8	ldr	x8, [x8, #0x198]
00000000005b04ac	mov	x0, x22
00000000005b04b0	blr	x8
00000000005b04b4	cbz	x0, 0x5b0530
00000000005b04b8	ldr	w8, [x0, #0x14]
00000000005b04bc	str	w8, [sp, #0x140]
00000000005b04c0	ldr	w19, [x0, #0x30]
00000000005b04c4	cbz	w19, 0x5b04fc
00000000005b04c8	bl	__Z11csGetPTablev
00000000005b04cc	ldr	w8, [sp, #0x140]
00000000005b04d0	dup.4s	v0, w8
00000000005b04d4	ldr	q1, [sp, #0x20]
00000000005b04d8	add.4s	v0, v0, v1
00000000005b04dc	ldr	q1, [sp, #0x10]
00000000005b04e0	cmhi.4s	v0, v1, v0
00000000005b04e4	xtn.4h	v0, v0
00000000005b04e8	umaxv.4h	h0, v0
00000000005b04ec	fmov	w9, s0
00000000005b04f0	tbnz	w9, #0x0, 0x5b04fc
00000000005b04f4	sub	w8, w8, w19
00000000005b04f8	str	w8, [sp, #0x140]
00000000005b04fc	add	x0, sp, #0x140
00000000005b0500	bl	__Z34GetHeteroatomStandardBondingNumberRKi
00000000005b0504	mov	x23, x0
00000000005b0508	add	x1, sp, #0x200
00000000005b050c	mov	x0, x22
00000000005b0510	bl	__Z9ccValenceRK10ccMoleculeRKi
00000000005b0514	ldr	w8, [sp, #0x140]
00000000005b0518	cmp	w8, #0x6
00000000005b051c	b.ne	0x5b0530
00000000005b0520	cbz	w23, 0x5b0530
00000000005b0524	cmp	w0, w23
00000000005b0528	b.eq	0x5b0530
00000000005b052c	cbz	w19, 0x5b0728
00000000005b0530	ldur	w8, [x29, #-0xc4]
00000000005b0534	sub	w9, w8, #0x1
00000000005b0538	stur	w9, [x29, #-0xc4]
00000000005b053c	cmp	w8, #0x0
00000000005b0540	b.gt	0x5b0488
00000000005b0544	ldr	x8, [x24]
00000000005b0548	ldr	x8, [x8, #0x220]
00000000005b054c	mov	x0, x24
00000000005b0550	blr	x8
00000000005b0554	mov	x1, x0
00000000005b0558	add	x0, sp, #0x200
00000000005b055c	bl	__ZN5ccSetC1ERKS_
00000000005b0560	add	x0, sp, #0x200
00000000005b0564	mov	w1, #-0x1
00000000005b0568	bl	__ZNK5ccSet7NextMemEi
00000000005b056c	mov	x1, x0
00000000005b0570	str	w1, [sp, #0x1fc]
00000000005b0574	ldr	x8, [x24]
00000000005b0578	ldr	x8, [x8, #0x188]
00000000005b057c	mov	x0, x24
00000000005b0580	blr	x8
00000000005b0584	mov	x22, x0
00000000005b0588	ldr	w1, [sp, #0x1fc]
00000000005b058c	ldr	x8, [x20]
00000000005b0590	ldr	x8, [x8, #0x198]
00000000005b0594	mov	x0, x20
00000000005b0598	blr	x8
00000000005b059c	ldr	w28, [x0, #0x14]
00000000005b05a0	str	w28, [sp, #0x1f8]
00000000005b05a4	ldr	w1, [sp, #0x1fc]
00000000005b05a8	ldr	x8, [x20]
00000000005b05ac	ldr	x8, [x8, #0x198]
00000000005b05b0	mov	x0, x20
00000000005b05b4	blr	x8
00000000005b05b8	ldr	w26, [x0, #0x30]
00000000005b05bc	add	x1, sp, #0x1fc
00000000005b05c0	mov	x0, x20
00000000005b05c4	bl	__Z7ccNatchRK10ccMoleculeRKi
00000000005b05c8	mov	x23, x0
00000000005b05cc	bl	__Z11csGetPTablev
00000000005b05d0	tbnz	w28, #0x0, 0x5b0730
00000000005b05d4	bl	__Z11csGetPTablev
00000000005b05d8	cmp	w28, #0x34
00000000005b05dc	b.hi	0x5b0b58
00000000005b05e0	mov	w8, #0x1
00000000005b05e4	lsl	x8, x8, x28
00000000005b05e8	mov	x9, #0x100
00000000005b05ec	movk	x9, #0x1, lsl #16
00000000005b05f0	movk	x9, #0x4, lsl #32
00000000005b05f4	movk	x9, #0x10, lsl #48
00000000005b05f8	tst	x8, x9
00000000005b05fc	b.eq	0x5b08bc
00000000005b0600	ldr	x8, [x20]
00000000005b0604	ldr	x8, [x8, #0x130]
00000000005b0608	mov	x0, x20
00000000005b060c	blr	x8
00000000005b0610	cmp	w0, #0x3
00000000005b0614	ccmp	w23, #0x1, #0x0, eq
00000000005b0618	ccmp	w22, #0x1, #0x0, eq
00000000005b061c	b.eq	0x5b0a08
00000000005b0620	ldr	x8, [x20]
00000000005b0624	ldr	x8, [x8, #0x130]
00000000005b0628	mov	x0, x20
00000000005b062c	blr	x8
00000000005b0630	mov	w24, #0x0
00000000005b0634	cmp	w0, #0x2
00000000005b0638	b.ne	0x5b0b64
00000000005b063c	cmp	w23, #0x1
00000000005b0640	b.ne	0x5b0b64
00000000005b0644	cmp	w28, #0x8
00000000005b0648	ccmp	w22, #0x1, #0x0, eq
00000000005b064c	b.ne	0x5b0b64
00000000005b0650	ldr	x8, [x20]
00000000005b0654	ldr	x8, [x8, #0x138]
00000000005b0658	mov	x0, x20
00000000005b065c	blr	x8
00000000005b0660	mov	w24, #0x0
00000000005b0664	cmp	w0, #0x1
00000000005b0668	b.ne	0x5b0b64
00000000005b066c	cbnz	w26, 0x5b0b64
00000000005b0670	str	wzr, [sp, #0x140]
00000000005b0674	add	x1, sp, #0x1fc
00000000005b0678	add	x2, sp, #0x140
00000000005b067c	mov	x0, x20
00000000005b0680	bl	__Z7ccAatchRK10ccMoleculeRKiS3_
00000000005b0684	mov	x21, x0
00000000005b0688	stur	w0, [x29, #-0xc0]
00000000005b068c	ldr	x8, [x20]
00000000005b0690	ldr	x8, [x8, #0x198]
00000000005b0694	mov	x0, x20
00000000005b0698	mov	x1, x21
00000000005b069c	blr	x8
00000000005b06a0	ldr	w19, [x0, #0x14]
00000000005b06a4	str	w19, [sp, #0x90]
00000000005b06a8	ldr	x8, [x20]
00000000005b06ac	ldr	x8, [x8, #0x198]
00000000005b06b0	mov	x0, x20
00000000005b06b4	mov	x1, x21
00000000005b06b8	blr	x8
00000000005b06bc	ldr	w21, [x0, #0x30]
00000000005b06c0	str	wzr, [sp, #0x140]
00000000005b06c4	add	x1, sp, #0x1fc
00000000005b06c8	add	x2, sp, #0x140
00000000005b06cc	mov	x0, x20
00000000005b06d0	bl	__Z7ccBatchRK10ccMoleculeRKiS3_
00000000005b06d4	mov	x1, x0
00000000005b06d8	ldr	x8, [x20]
00000000005b06dc	ldr	x8, [x8, #0x1a8]
00000000005b06e0	mov	x0, x20
00000000005b06e4	blr	x8
00000000005b06e8	ldr	w8, [x0, #0x1c]
00000000005b06ec	cmp	w8, #0x1
00000000005b06f0	b.ne	0x5b0b60
00000000005b06f4	cbnz	w21, 0x5b0b60
00000000005b06f8	sub	x1, x29, #0xc0
00000000005b06fc	mov	x0, x20
00000000005b0700	bl	__Z9ccValenceRK10ccMoleculeRKi
00000000005b0704	cmp	w0, #0x2
00000000005b0708	b.ne	0x5b0b60
00000000005b070c	cmp	w19, #0x8
00000000005b0710	b.eq	0x5b114c
00000000005b0714	cmp	w19, #0x10
00000000005b0718	b.ne	0x5b1160
00000000005b071c	adrp	x1, 899 ; 0x933000
00000000005b0720	add	x1, x1, #0xe27 ; literal pool for: "mercaptooxy"
00000000005b0724	b	0x5b1154
00000000005b0728	mov	w24, #0x0
00000000005b072c	b	0x5b0b6c
00000000005b0730	cmp	w28, #0x35
00000000005b0734	mov	w8, #0x1
00000000005b0738	lsl	x8, x8, x28
00000000005b073c	mov	x9, #0x200
00000000005b0740	movk	x9, #0x2, lsl #16
00000000005b0744	movk	x9, #0x8, lsl #32
00000000005b0748	movk	x9, #0x20, lsl #48
00000000005b074c	and	x8, x8, x9
00000000005b0750	ccmp	x8, #0x0, #0x4, ls
00000000005b0754	b.eq	0x5b0b4c
00000000005b0758	ldr	x8, [x20]
00000000005b075c	ldr	x8, [x8, #0x130]
00000000005b0760	mov	x0, x20
00000000005b0764	blr	x8
00000000005b0768	add	w8, w23, #0x1
00000000005b076c	cmp	w0, w8
00000000005b0770	ccmp	w22, #0x1, #0x0, eq
00000000005b0774	b.ne	0x5b0b60
00000000005b0778	mov	w24, #0x0
00000000005b077c	sub	w8, w23, #0x1
00000000005b0780	cmp	w8, #0x2
00000000005b0784	b.hi	0x5b0b64
00000000005b0788	cbnz	w26, 0x5b0b64
00000000005b078c	add	x8, sp, #0x140
00000000005b0790	add	x26, x8, #0x8
00000000005b0794	stp	xzr, xzr, [sp, #0x148]
00000000005b0798	str	x26, [sp, #0x140]
00000000005b079c	str	wzr, [sp, #0x90]
00000000005b07a0	mov	w27, #0x1
00000000005b07a4	mov	x19, #0x100
; ... (truncated 2834 instructions)
```

### `SNNamedObjectSubstituent::GetStructureName(bool, ccSetArray const*, ccSetArray const*, SNFixedLocants*)`

- **符号原名**：`__ZN24SNNamedObjectSubstituent16GetStructureNameEbPK10ccSetArrayS2_P14SNFixedLocants`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：878 行

```asm
0000000000084e9c	sub	sp, sp, #0x1f0
0000000000084ea0	stp	x28, x27, [sp, #0x190]
0000000000084ea4	stp	x26, x25, [sp, #0x1a0]
0000000000084ea8	stp	x24, x23, [sp, #0x1b0]
0000000000084eac	stp	x22, x21, [sp, #0x1c0]
0000000000084eb0	stp	x20, x19, [sp, #0x1d0]
0000000000084eb4	stp	x29, x30, [sp, #0x1e0]
0000000000084eb8	add	x29, sp, #0x1e0
0000000000084ebc	mov	x26, x4
0000000000084ec0	mov	x20, x0
0000000000084ec4	mov	x24, x8
0000000000084ec8	ldrsb	w9, [x0, #0x5f]
0000000000084ecc	and	x8, x9, #0xff
0000000000084ed0	tbnz	w9, #0x1f, 0x84edc
0000000000084ed4	mov	x9, x8
0000000000084ed8	b	0x84ee0
0000000000084edc	ldr	x9, [x20, #0x50]
0000000000084ee0	add	x25, x20, #0x48
0000000000084ee4	cbz	x9, 0x84f18
0000000000084ee8	ldrsb	w9, [x20, #0x77]
0000000000084eec	tbnz	w9, #0x1f, 0x84f10
0000000000084ef0	and	x9, x9, #0xff
0000000000084ef4	cbz	x9, 0x84f18
0000000000084ef8	tbnz	w8, #0x7, 0x8549c
0000000000084efc	ldr	q0, [x25]
0000000000084f00	str	q0, [x24]
0000000000084f04	ldr	x8, [x25, #0x10]
0000000000084f08	str	x8, [x24, #0x10]
0000000000084f0c	b	0x85b38
0000000000084f10	ldr	x9, [x20, #0x68]
0000000000084f14	cbnz	x9, 0x84ef8
0000000000084f18	str	w1, [sp, #0x14]
0000000000084f1c	stp	x2, x3, [sp, #0x18]
0000000000084f20	sub	x21, x29, #0xd0
0000000000084f24	ldr	x8, [x20]
0000000000084f28	ldr	x8, [x8, #0x100]
0000000000084f2c	mov	x0, x20
0000000000084f30	blr	x8
0000000000084f34	str	w0, [x20, #0x44]
0000000000084f38	ldr	x8, [x20]
0000000000084f3c	ldr	x8, [x8, #0x20]
0000000000084f40	mov	x0, x20
0000000000084f44	blr	x8
0000000000084f48	mov	x27, x0
0000000000084f4c	ldr	x8, [x0]
0000000000084f50	ldr	x8, [x8, #0x130]
0000000000084f54	blr	x8
0000000000084f58	str	w0, [sp, #0x2c]
0000000000084f5c	sub	x0, x29, #0xb8
0000000000084f60	mov	w1, #-0x1
0000000000084f64	bl	__ZN5ccSetC1Ei
0000000000084f68	mov	w19, #0x0
0000000000084f6c	add	x22, x20, #0x180
0000000000084f70	adrp	x8, 2261 ; 0x959000
0000000000084f74	ldr	q0, [x8, #0x420]
0000000000084f78	str	q0, [sp, #0x40]
0000000000084f7c	adrp	x8, 2261 ; 0x959000
0000000000084f80	ldr	q0, [x8, #0x430]
0000000000084f84	str	q0, [sp, #0x30]
0000000000084f88	str	w19, [sp, #0xb8]
0000000000084f8c	ldr	x8, [x27]
0000000000084f90	ldr	x8, [x8, #0x130]
0000000000084f94	mov	x0, x27
0000000000084f98	blr	x8
0000000000084f9c	cmp	w19, w0
0000000000084fa0	b.ge	0x850d4
0000000000084fa4	ldr	w1, [sp, #0xb8]
0000000000084fa8	ldr	x8, [x27]
0000000000084fac	ldr	x8, [x8, #0x198]
0000000000084fb0	mov	x0, x27
0000000000084fb4	blr	x8
0000000000084fb8	ldr	w8, [x0, #0x14]
0000000000084fbc	str	w8, [sp, #0x60]
0000000000084fc0	ldr	w1, [sp, #0xb8]
0000000000084fc4	ldr	x8, [x27]
0000000000084fc8	ldr	x8, [x8, #0x198]
0000000000084fcc	mov	x0, x27
0000000000084fd0	blr	x8
0000000000084fd4	ldr	w19, [x0, #0x30]
0000000000084fd8	cbz	w19, 0x85010
0000000000084fdc	bl	__Z11csGetPTablev
0000000000084fe0	ldr	w8, [sp, #0x60]
0000000000084fe4	dup.4s	v0, w8
0000000000084fe8	ldr	q1, [sp, #0x40]
0000000000084fec	add.4s	v0, v0, v1
0000000000084ff0	ldr	q1, [sp, #0x30]
0000000000084ff4	cmhi.4s	v0, v1, v0
0000000000084ff8	xtn.4h	v0, v0
0000000000084ffc	umaxv.4h	h0, v0
0000000000085000	fmov	w9, s0
0000000000085004	tbnz	w9, #0x0, 0x85010
0000000000085008	sub	w8, w8, w19
000000000008500c	str	w8, [sp, #0x60]
0000000000085010	ldr	w1, [sp, #0xb8]
0000000000085014	ldr	x8, [x27]
0000000000085018	ldr	x8, [x8, #0x198]
000000000008501c	mov	x0, x27
0000000000085020	blr	x8
0000000000085024	ldrh	w8, [x0, #0x38]
0000000000085028	cbz	w8, 0x8503c
000000000008502c	ldr	w1, [sp, #0xb8]
0000000000085030	mov	x0, x22
0000000000085034	mov	w2, #0x1
0000000000085038	bl	__ZN5ccSet6SetMemEib
000000000008503c	ldr	x8, [x20]
0000000000085040	ldr	x8, [x8, #0x1f8]
0000000000085044	mov	x0, x20
0000000000085048	blr	x8
000000000008504c	mov	x23, x0
0000000000085050	ldr	x8, [x20]
0000000000085054	ldr	x8, [x8, #0x178]
0000000000085058	add	x1, sp, #0xb8
000000000008505c	mov	x0, x20
0000000000085060	blr	x8
0000000000085064	stur	w0, [x29, #-0xd0]
0000000000085068	sub	x1, x29, #0xd0
000000000008506c	mov	x0, x23
0000000000085070	bl	__Z9ccValenceRK10ccMoleculeRKi
0000000000085074	mov	x23, x0
0000000000085078	add	x0, sp, #0x60
000000000008507c	bl	__Z34GetHeteroatomStandardBondingNumberRKi
0000000000085080	cmp	w23, w0
0000000000085084	b.eq	0x850c8
0000000000085088	cmp	w23, #0x1
000000000008508c	b.ne	0x850b8
0000000000085090	ldr	w8, [sp, #0x60]
0000000000085094	cmp	w8, #0x1
0000000000085098	b.ne	0x850b8
000000000008509c	ldr	w1, [sp, #0xb8]
00000000000850a0	ldr	x8, [x27]
00000000000850a4	ldr	x8, [x8, #0x198]
00000000000850a8	mov	x0, x27
00000000000850ac	blr	x8
00000000000850b0	ldrh	w8, [x0, #0x38]
00000000000850b4	cbnz	w8, 0x850c8
00000000000850b8	ldr	w1, [sp, #0xb8]
00000000000850bc	sub	x0, x29, #0xb8
00000000000850c0	mov	w2, #0x1
00000000000850c4	bl	__ZN5ccSet6SetMemEib
00000000000850c8	ldr	w8, [sp, #0xb8]
00000000000850cc	add	w19, w8, #0x1
00000000000850d0	b	0x84f88
00000000000850d4	str	x26, [sp, #0x30]
00000000000850d8	str	x25, [sp, #0x8]
00000000000850dc	str	x24, [sp, #0x40]
00000000000850e0	sub	x8, x29, #0xd0
00000000000850e4	add	x8, x8, #0x8
00000000000850e8	stp	xzr, xzr, [x21, #0x8]
00000000000850ec	str	x8, [x21]
00000000000850f0	ldr	x8, [x20]
00000000000850f4	ldr	x8, [x8, #0x220]
00000000000850f8	mov	x0, x20
00000000000850fc	blr	x8
0000000000085100	mov	x23, x0
0000000000085104	ldr	x8, [x20]
0000000000085108	ldr	x8, [x8, #0x220]
000000000008510c	mov	x0, x20
0000000000085110	blr	x8
0000000000085114	mov	x0, x23
0000000000085118	mov	w1, #-0x1
000000000008511c	bl	__ZNK5ccSet7NextMemEi
0000000000085120	sub	x26, x29, #0x5c
0000000000085124	adrp	x23, 2335 ; 0x9a4000
0000000000085128	ldr	x23, [x23, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000008512c	mov	x21, #0x7ffffffffffffffc
0000000000085130	mov	x19, #0x3fffffffffffffff
0000000000085134	stur	w0, [x29, #-0x5c]
0000000000085138	cmn	w0, #0x1
000000000008513c	b.eq	0x85238
0000000000085140	str	x26, [sp, #0xb8]
0000000000085144	sub	x0, x29, #0xd0
0000000000085148	sub	x1, x29, #0x5c
000000000008514c	add	x3, sp, #0xb8
0000000000085150	add	x4, sp, #0x60
0000000000085154	mov	x2, x23
0000000000085158	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS3_IS6_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
000000000008515c	mov	x24, x0
0000000000085160	ldur	w1, [x29, #-0x5c]
0000000000085164	ldr	x8, [x20]
0000000000085168	ldr	x8, [x8, #0x188]
000000000008516c	mov	x0, x20
0000000000085170	blr	x8
0000000000085174	mov	x25, x0
0000000000085178	mov	x8, x24
000000000008517c	ldr	x11, [x8, #0x38]!
0000000000085180	ldur	x10, [x8, #-0x8]
0000000000085184	cmp	x10, x11
0000000000085188	b.hs	0x85198
000000000008518c	str	w25, [x10], #0x4
0000000000085190	str	x10, [x24, #0x30]
0000000000085194	b	0x8521c
0000000000085198	add	x9, x24, #0x28
000000000008519c	ldr	x0, [x9]
00000000000851a0	sub	x12, x10, x0
00000000000851a4	asr	x28, x12, #2
00000000000851a8	add	x12, x28, #0x1
00000000000851ac	lsr	x13, x12, #62
00000000000851b0	cbnz	x13, 0x85b58
00000000000851b4	sub	x9, x11, x0
00000000000851b8	asr	x11, x9, #1
00000000000851bc	cmp	x11, x12
00000000000851c0	csel	x11, x11, x12, hi
00000000000851c4	cmp	x9, x21
00000000000851c8	csel	x1, x11, x19, lo
00000000000851cc	cbz	x1, 0x851e4
00000000000851d0	mov	x0, x8
00000000000851d4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000000851d8	mov	x8, x0
00000000000851dc	ldp	x0, x10, [x24, #0x28]
00000000000851e0	b	0x851e8
00000000000851e4	mov	x8, #0x0
00000000000851e8	add	x9, x8, x28, lsl #2
00000000000851ec	mov	x11, x9
00000000000851f0	str	w25, [x11], #0x4
00000000000851f4	cmp	x10, x0
00000000000851f8	b.eq	0x85208
00000000000851fc	ldr	w12, [x10, #-0x4]!
0000000000085200	str	w12, [x9, #-0x4]!
0000000000085204	b	0x851f4
0000000000085208	add	x8, x8, x1, lsl #2
000000000008520c	stp	x9, x11, [x24, #0x28]
0000000000085210	str	x8, [x24, #0x38]
0000000000085214	cbz	x0, 0x8521c
0000000000085218	bl	0x889280 ; symbol stub for: __ZdlPv
000000000008521c	ldr	x8, [x20]
0000000000085220	ldr	x8, [x8, #0x220]
0000000000085224	mov	x0, x20
0000000000085228	blr	x8
000000000008522c	ldur	w1, [x29, #-0x5c]
0000000000085230	bl	__ZNK5ccSet7NextMemEi
0000000000085234	b	0x85134
0000000000085238	ldr	w21, [sp, #0x2c]
000000000008523c	cmp	w21, #0x2
0000000000085240	sub	x25, x29, #0xd0
0000000000085244	ldr	x26, [sp, #0x40]
0000000000085248	b.ne	0x852e0
000000000008524c	ldr	x8, [x25, #0x10]
0000000000085250	cmp	x8, #0x2
0000000000085254	b.ne	0x852e0
0000000000085258	ldr	x8, [x25]
000000000008525c	ldp	x8, x9, [x8, #0x28]
0000000000085260	sub	x9, x9, x8
0000000000085264	cmp	x9, #0x4
0000000000085268	b.ne	0x852e0
000000000008526c	ldr	w8, [x8]
0000000000085270	cmp	w8, #0x1
0000000000085274	b.ne	0x852e0
0000000000085278	ldr	x8, [x27]
000000000008527c	ldr	x8, [x8, #0x198]
0000000000085280	mov	x0, x27
; ... (truncated 628 instructions)
```

### `SNNamedObjectSubstituent::SNNamedObjectSubstituent(ccMolecule const*, SNNamedObject const*, ccSet const&, ccSet const&, std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<int, std::__1::allocator<int>> const&)`

- **符号原名**：`__ZN24SNNamedObjectSubstituentC2EPK10ccMoleculePK13SNNamedObjectRK5ccSetS8_RKNSt3__16vectorIiNS9_9allocatorIiEEEESF_SF_SF_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：109 行

```asm
00000000000846d4	sub	sp, sp, #0x50
00000000000846d8	stp	x22, x21, [sp, #0x20]
00000000000846dc	stp	x20, x19, [sp, #0x30]
00000000000846e0	stp	x29, x30, [sp, #0x40]
00000000000846e4	add	x29, sp, #0x40
00000000000846e8	mov	x8, x5
00000000000846ec	mov	x21, x3
00000000000846f0	mov	x22, x2
00000000000846f4	mov	x20, x1
00000000000846f8	mov	x19, x0
00000000000846fc	ldr	x9, [x29, #0x10]
0000000000084700	str	x6, [sp]
0000000000084704	mov	x5, x7
0000000000084708	mov	x6, x9
000000000008470c	mov	x7, x8
0000000000084710	bl	__ZN19SNNamedObjectSubsetC2EPK10ccMoleculePK13SNNamedObjectRK5ccSetS8_RKNSt3__16vectorIiNS9_9allocatorIiEEEESF_SF_SF_
0000000000084714	adrp	x8, 2362 ; 0x9be000
0000000000084718	add	x8, x8, #0x3a8
000000000008471c	str	x8, [x0]
0000000000084720	mov	w8, #0x1
0000000000084724	strb	w8, [x0, #0xe98]
0000000000084728	ldr	x8, [x22]
000000000008472c	ldr	x8, [x8, #0x18]
0000000000084730	mov	x0, x22
0000000000084734	blr	x8
0000000000084738	add	w8, w0, #0x1
000000000008473c	str	w8, [x19, #0xe9c]
0000000000084740	cmp	w0, #0x1e
0000000000084744	b.lt	0x84750
0000000000084748	mov	w0, #0x401
000000000008474c	bl	__Z16ThrowSNExceptioni
0000000000084750	ldr	w0, [x21, #0x54]
0000000000084754	tbnz	w0, #0x1f, 0x84760
0000000000084758	cbnz	x20, 0x84770
000000000008475c	b	0x84840
0000000000084760	mov	x0, x21
0000000000084764	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000084768	str	w0, [x21, #0x54]
000000000008476c	cbz	x20, 0x84840
0000000000084770	cmp	w0, #0x1
0000000000084774	b.ne	0x84840
0000000000084778	ldr	x8, [x20]
000000000008477c	ldr	x8, [x8, #0x130]
0000000000084780	mov	x0, x20
0000000000084784	blr	x8
0000000000084788	cmp	w0, #0x1
000000000008478c	b.ne	0x84840
0000000000084790	ldr	x8, [x20]
0000000000084794	ldr	x8, [x8, #0x198]
0000000000084798	mov	x0, x20
000000000008479c	mov	w1, #0x0
00000000000847a0	blr	x8
00000000000847a4	ldr	w8, [x0, #0x14]
00000000000847a8	cmp	w8, #0x1
00000000000847ac	b.ne	0x84840
00000000000847b0	ldr	x8, [x20]
00000000000847b4	ldr	x8, [x8, #0x198]
00000000000847b8	mov	x0, x20
00000000000847bc	mov	w1, #0x0
00000000000847c0	blr	x8
00000000000847c4	ldrh	w8, [x0, #0x38]
00000000000847c8	cbz	w8, 0x84840
00000000000847cc	ldr	x8, [x20]
00000000000847d0	ldr	x8, [x8, #0x198]
00000000000847d4	mov	x0, x20
00000000000847d8	mov	w1, #0x0
00000000000847dc	blr	x8
00000000000847e0	ldrh	w0, [x0, #0x38]
00000000000847e4	add	x8, sp, #0x8
00000000000847e8	bl	__Z15GetHydrogenNamei
00000000000847ec	add	x20, x19, #0x78
00000000000847f0	ldrsb	w8, [x19, #0x8f]
00000000000847f4	tbz	w8, #0x1f, 0x84800
00000000000847f8	ldr	x0, [x20]
00000000000847fc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000084800	ldur	q0, [sp, #0x8]
0000000000084804	str	q0, [x20]
0000000000084808	ldr	x8, [sp, #0x18]
000000000008480c	str	x8, [x20, #0x10]
0000000000084810	strb	wzr, [sp, #0x1f]
0000000000084814	strb	wzr, [sp, #0x8]
0000000000084818	add	x0, x19, #0x48
000000000008481c	mov	x1, x20
0000000000084820	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000084824	mov	x1, x0
0000000000084828	add	x0, x19, #0x60
000000000008482c	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000084830	ldrsb	w8, [sp, #0x1f]
0000000000084834	tbz	w8, #0x1f, 0x84840
0000000000084838	ldr	x0, [sp, #0x8]
000000000008483c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000084840	mov	x0, x19
0000000000084844	ldp	x29, x30, [sp, #0x40]
0000000000084848	ldp	x20, x19, [sp, #0x30]
000000000008484c	ldp	x22, x21, [sp, #0x20]
0000000000084850	add	sp, sp, #0x50
0000000000084854	ret
0000000000084858	mov	x20, x0
000000000008485c	ldrsb	w8, [sp, #0x1f]
0000000000084860	tbz	w8, #0x1f, 0x84878
0000000000084864	ldr	x0, [sp, #0x8]
0000000000084868	bl	0x889280 ; symbol stub for: __ZdlPv
000000000008486c	b	0x84878
0000000000084870	b	0x84874
0000000000084874	mov	x20, x0
0000000000084878	mov	x0, x19
000000000008487c	bl	__ZN19SNNamedObjectSubsetD2Ev
0000000000084880	mov	x0, x20
0000000000084884	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNNamedObjectSubstituent::GetQueryMolecule()`

- **符号原名**：`__ZN24SNNamedObjectSubstituent16GetQueryMoleculeEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：77 行

```asm
0000000000084c6c	stp	x22, x21, [sp, #-0x30]!
0000000000084c70	stp	x20, x19, [sp, #0x10]
0000000000084c74	stp	x29, x30, [sp, #0x20]
0000000000084c78	add	x29, sp, #0x20
0000000000084c7c	mov	x20, x0
0000000000084c80	mov	x19, x8
0000000000084c84	ldr	x8, [x0]
0000000000084c88	ldr	x8, [x8, #0x20]
0000000000084c8c	blr	x8
0000000000084c90	mov	x1, x0
0000000000084c94	mov	x0, x19
0000000000084c98	bl	__ZN10ccMoleculeC1ERKS_
0000000000084c9c	ldr	x8, [x20]
0000000000084ca0	ldr	x8, [x8, #0x220]
0000000000084ca4	mov	x0, x20
0000000000084ca8	blr	x8
0000000000084cac	mov	x21, x0
0000000000084cb0	ldr	x8, [x20]
0000000000084cb4	ldr	x8, [x8, #0x220]
0000000000084cb8	mov	x0, x20
0000000000084cbc	blr	x8
0000000000084cc0	mov	x0, x21
0000000000084cc4	mov	w1, #-0x1
0000000000084cc8	bl	__ZNK5ccSet7NextMemEi
0000000000084ccc	mov	x21, x0
0000000000084cd0	cmn	w21, #0x1
0000000000084cd4	b.eq	0x84d74
0000000000084cd8	ldr	x8, [x20]
0000000000084cdc	ldr	x8, [x8, #0x2c8]
0000000000084ce0	mov	x0, x20
0000000000084ce4	mov	x1, x21
0000000000084ce8	blr	x8
0000000000084cec	movi	d0, #0000000000000000
0000000000084cf0	movi	d1, #0000000000000000
0000000000084cf4	movi	d2, #0000000000000000
0000000000084cf8	bl	__ZN10ccMolecule8MakeAtomEiddd
0000000000084cfc	mov	x1, x0
0000000000084d00	mov	x0, x19
0000000000084d04	bl	__ZN10ccMolecule9AddAnAtomEP6ccAtom
0000000000084d08	mov	x22, x0
0000000000084d0c	ldr	x8, [x20]
0000000000084d10	ldr	x8, [x8, #0x2d0]
0000000000084d14	mov	x0, x20
0000000000084d18	mov	x1, x21
0000000000084d1c	blr	x8
0000000000084d20	mov	x2, x0
0000000000084d24	ldr	x8, [x20]
0000000000084d28	ldr	x8, [x8, #0x2d8]
0000000000084d2c	mov	x0, x20
0000000000084d30	mov	x1, x21
0000000000084d34	blr	x8
0000000000084d38	mov	x2, x0
0000000000084d3c	mov	x0, x21
0000000000084d40	mov	x1, x22
0000000000084d44	bl	__ZN10ccMolecule8MakeBondEiii
0000000000084d48	mov	x1, x0
0000000000084d4c	mov	x0, x19
0000000000084d50	bl	__ZN10ccMolecule8AddABondEP6ccBond
0000000000084d54	ldr	x8, [x20]
0000000000084d58	ldr	x8, [x8, #0x220]
0000000000084d5c	mov	x0, x20
0000000000084d60	blr	x8
0000000000084d64	mov	x1, x21
0000000000084d68	bl	__ZNK5ccSet7NextMemEi
0000000000084d6c	mov	x21, x0
0000000000084d70	b	0x84cd0
0000000000084d74	ldp	x29, x30, [sp, #0x20]
0000000000084d78	ldp	x20, x19, [sp, #0x10]
0000000000084d7c	ldp	x22, x21, [sp], #0x30
0000000000084d80	ret
0000000000084d84	b	0x84d8c
0000000000084d88	b	0x84d8c
0000000000084d8c	mov	x20, x0
0000000000084d90	mov	x0, x19
0000000000084d94	bl	__ZN10ccMoleculeD1Ev
0000000000084d98	mov	x0, x20
0000000000084d9c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNNamedObjectSubstituent::SNNamedObjectSubstituent(SNNamedObject const*, int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN24SNNamedObjectSubstituentC2EPK13SNNamedObjectiRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEESB_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：40 行

```asm
00000000000848d0	stp	x22, x21, [sp, #-0x30]!
00000000000848d4	stp	x20, x19, [sp, #0x10]
00000000000848d8	stp	x29, x30, [sp, #0x20]
00000000000848dc	add	x29, sp, #0x20
00000000000848e0	mov	x20, x3
00000000000848e4	mov	x3, x2
00000000000848e8	mov	x21, x1
00000000000848ec	mov	x19, x0
00000000000848f0	mov	x1, x4
00000000000848f4	mov	x2, x21
00000000000848f8	bl	__ZN19SNNamedObjectSubsetC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPK13SNNamedObjecti
00000000000848fc	adrp	x8, 2362 ; 0x9be000
0000000000084900	add	x8, x8, #0x3a8
0000000000084904	str	x8, [x0]
0000000000084908	mov	w8, #0x1
000000000008490c	strb	w8, [x0, #0xe98]
0000000000084910	ldr	x8, [x21]
0000000000084914	ldr	x8, [x8, #0x18]
0000000000084918	mov	x0, x21
000000000008491c	blr	x8
0000000000084920	add	w8, w0, #0x1
0000000000084924	str	w8, [x19, #0xe9c]
0000000000084928	add	x0, x19, #0x78
000000000008492c	mov	x1, x20
0000000000084930	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000084934	ldr	w8, [x19, #0xe9c]
0000000000084938	cmp	w8, #0x1f
000000000008493c	b.lt	0x84948
0000000000084940	mov	w0, #0x401
0000000000084944	bl	__Z16ThrowSNExceptioni
0000000000084948	mov	x0, x19
000000000008494c	ldp	x29, x30, [sp, #0x20]
0000000000084950	ldp	x20, x19, [sp, #0x10]
0000000000084954	ldp	x22, x21, [sp], #0x30
0000000000084958	ret
000000000008495c	mov	x20, x0
0000000000084960	mov	x0, x19
0000000000084964	bl	__ZN19SNNamedObjectSubsetD2Ev
0000000000084968	mov	x0, x20
000000000008496c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNNamedObjectSubstituent::GetAtomCount()`

- **符号原名**：`__ZN24SNNamedObjectSubstituent12GetAtomCountEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
0000000000084bf8	stp	x20, x19, [sp, #-0x20]!
0000000000084bfc	stp	x29, x30, [sp, #0x10]
0000000000084c00	add	x29, sp, #0x10
0000000000084c04	mov	x19, x0
0000000000084c08	ldrb	w8, [x0, #0x121]
0000000000084c0c	cbz	w8, 0x84c34
0000000000084c10	ldr	x8, [x19]
0000000000084c14	ldr	x8, [x8, #0x20]
0000000000084c18	mov	x0, x19
0000000000084c1c	blr	x8
0000000000084c20	ldr	x8, [x0]
0000000000084c24	ldr	x1, [x8, #0x130]
0000000000084c28	ldp	x29, x30, [sp, #0x10]
0000000000084c2c	ldp	x20, x19, [sp], #0x20
0000000000084c30	br	x1
0000000000084c34	ldr	x8, [x19]
0000000000084c38	ldr	x8, [x8, #0x78]
0000000000084c3c	mov	x0, x19
0000000000084c40	blr	x8
0000000000084c44	cbnz	w0, 0x84c5c
0000000000084c48	ldr	x8, [x19]
0000000000084c4c	ldr	x8, [x8, #0x168]
0000000000084c50	mov	x0, x19
0000000000084c54	blr	x8
0000000000084c58	tbz	w0, #0x0, 0x84c10
0000000000084c5c	mov	x0, x19
0000000000084c60	ldp	x29, x30, [sp, #0x10]
0000000000084c64	ldp	x20, x19, [sp], #0x20
0000000000084c68	b	__ZN13SNNamedObject12GetAtomCountEv
```

### `SNNamedObjectSubstituent::OverrideName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN24SNNamedObjectSubstituent12OverrideNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
000000000008618c	sub	sp, sp, #0x30
0000000000086190	stp	x20, x19, [sp, #0x10]
0000000000086194	stp	x29, x30, [sp, #0x20]
0000000000086198	add	x29, sp, #0x20
000000000008619c	mov	x19, x0
00000000000861a0	add	x0, x0, #0x60
00000000000861a4	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000000861a8	mov	x1, x0
00000000000861ac	add	x0, x19, #0x48
00000000000861b0	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000000861b4	mov	w8, #0x1
00000000000861b8	strb	w8, [sp, #0xf]
00000000000861bc	ldr	x8, [x19]
00000000000861c0	ldr	x8, [x8, #0x258]
00000000000861c4	add	x1, sp, #0xf
00000000000861c8	mov	x0, x19
00000000000861cc	blr	x8
00000000000861d0	ldp	x29, x30, [sp, #0x20]
00000000000861d4	ldp	x20, x19, [sp, #0x10]
00000000000861d8	add	sp, sp, #0x30
00000000000861dc	ret
```

### `SNNamedObjectSubstituent::SNNamedObjectSubstituent(SNNamedObjectSubstituent const&)`

- **符号原名**：`__ZN24SNNamedObjectSubstituentC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
0000000000084b6c	stp	x20, x19, [sp, #-0x20]!
0000000000084b70	stp	x29, x30, [sp, #0x10]
0000000000084b74	add	x29, sp, #0x10
0000000000084b78	mov	x19, x1
0000000000084b7c	bl	__ZN19SNNamedObjectSubsetC2ERKS_
0000000000084b80	adrp	x8, 2362 ; 0x9be000
0000000000084b84	add	x8, x8, #0x3a8
0000000000084b88	str	x8, [x0]
0000000000084b8c	ldrb	w8, [x19, #0xe98]
0000000000084b90	strb	w8, [x0, #0xe98]
0000000000084b94	ldr	w8, [x19, #0xe9c]
0000000000084b98	str	w8, [x0, #0xe9c]
0000000000084b9c	str	wzr, [x0, #0x44]
0000000000084ba0	ldp	x29, x30, [sp, #0x10]
0000000000084ba4	ldp	x20, x19, [sp], #0x20
0000000000084ba8	ret
```

### `SNNamedObjectSubstituent::SNNamedObjectSubstituent(SNNamedObjectSubstituent const&)`

- **符号原名**：`__ZN24SNNamedObjectSubstituentC1ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
0000000000084bac	stp	x20, x19, [sp, #-0x20]!
0000000000084bb0	stp	x29, x30, [sp, #0x10]
0000000000084bb4	add	x29, sp, #0x10
0000000000084bb8	mov	x19, x1
0000000000084bbc	bl	__ZN19SNNamedObjectSubsetC2ERKS_
0000000000084bc0	adrp	x8, 2362 ; 0x9be000
0000000000084bc4	add	x8, x8, #0x3a8
0000000000084bc8	str	x8, [x0]
0000000000084bcc	ldrb	w8, [x19, #0xe98]
0000000000084bd0	strb	w8, [x0, #0xe98]
0000000000084bd4	ldr	w8, [x19, #0xe9c]
0000000000084bd8	str	w8, [x0, #0xe9c]
0000000000084bdc	str	wzr, [x0, #0x44]
0000000000084be0	ldp	x29, x30, [sp, #0x10]
0000000000084be4	ldp	x20, x19, [sp], #0x20
0000000000084be8	ret
```

### `SNNamedObjectSubstituent::GetAtomLocant(int const&) const`

- **符号原名**：`__ZNK24SNNamedObjectSubstituent13GetAtomLocantERKi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
0000000000085cc4	stp	x20, x19, [sp, #-0x20]!
0000000000085cc8	stp	x29, x30, [sp, #0x10]
0000000000085ccc	add	x29, sp, #0x10
0000000000085cd0	mov	x19, x1
0000000000085cd4	mov	x20, x8
0000000000085cd8	ldr	x8, [x0]
0000000000085cdc	ldr	x8, [x8, #0xa8]
0000000000085ce0	blr	x8
0000000000085ce4	mov	x8, x20
0000000000085ce8	mov	x1, x19
0000000000085cec	ldp	x29, x30, [sp, #0x10]
0000000000085cf0	ldp	x20, x19, [sp], #0x20
0000000000085cf4	b	__ZNK13SNNamedObject13GetAtomLocantERKi
```

### `SNNamedObjectSubstituent::GetBondLocant(int const&) const`

- **符号原名**：`__ZNK24SNNamedObjectSubstituent13GetBondLocantERKi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
0000000000085cf8	stp	x20, x19, [sp, #-0x20]!
0000000000085cfc	stp	x29, x30, [sp, #0x10]
0000000000085d00	add	x29, sp, #0x10
0000000000085d04	mov	x19, x1
0000000000085d08	mov	x20, x8
0000000000085d0c	ldr	x8, [x0]
0000000000085d10	ldr	x8, [x8, #0xa8]
0000000000085d14	blr	x8
0000000000085d18	mov	x8, x20
0000000000085d1c	mov	x1, x19
0000000000085d20	ldp	x29, x30, [sp, #0x10]
0000000000085d24	ldp	x20, x19, [sp], #0x20
0000000000085d28	b	__ZNK13SNNamedObject13GetBondLocantERKi
```

### `SNNamedObjectSubstituent::GetParentBaseType() const`

- **符号原名**：`__ZNK24SNNamedObjectSubstituent17GetParentBaseTypeEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
0000000000086144	stp	x29, x30, [sp, #-0x10]!
0000000000086148	mov	x29, sp
000000000008614c	ldr	x8, [x0]
0000000000086150	ldr	x8, [x8, #0xa8]
0000000000086154	blr	x8
0000000000086158	ldr	x8, [x0]
000000000008615c	ldr	x1, [x8, #0x30]
0000000000086160	ldp	x29, x30, [sp], #0x10
0000000000086164	br	x1
```

### `SNNamedObjectSubstituent::~SNNamedObjectSubstituent()`

- **符号原名**：`__ZN24SNNamedObjectSubstituentD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000085d30	stp	x29, x30, [sp, #-0x10]!
0000000000085d34	mov	x29, sp
0000000000085d38	bl	__ZN19SNNamedObjectSubsetD2Ev
0000000000085d3c	ldp	x29, x30, [sp], #0x10
0000000000085d40	b	0x889280 ; symbol stub for: __ZdlPv
```

