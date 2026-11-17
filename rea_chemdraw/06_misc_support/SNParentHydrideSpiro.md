# 类反汇编规范：`SNParentHydrideSpiro`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：24

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNParentHydrideSpiro::SNParentHydrideSpiro(SNNamedObject const*, ccSet const&, molecularBaseType)` | 85 | Complex |
| `SNParentHydrideSpiro::SNParentHydrideSpiro(SNNamedObject const*, ccSet const&, molecularBaseType)` | 1 | Trivial/Inline |
| `SNParentHydrideSpiro::SNParentHydrideSpiro(SNNamedObject const*, std::__1::vector<std::__1::vector<int, std::__1::allocator<int>>, std::__1::allocator<std::__1::vector<int, std::__1::allocator<int>>>> const&, molecularBaseType)` | 85 | Complex |
| `SNParentHydrideSpiro::SNParentHydrideSpiro(SNNamedObject const*, std::__1::vector<std::__1::vector<int, std::__1::allocator<int>>, std::__1::allocator<std::__1::vector<int, std::__1::allocator<int>>>> const&, molecularBaseType)` | 1 | Trivial/Inline |
| `SNParentHydrideSpiro::~SNParentHydrideSpiro()` | 45 | Complex |
| `SNParentHydrideSpiro::~SNParentHydrideSpiro()` | 1 | Trivial/Inline |
| `SNParentHydrideSpiro::~SNParentHydrideSpiro()` | 5 | Medium |
| `SNParentHydrideSpiro::MinimizeUnsaturationLocants() const` | 10 | Medium |
| `SNParentHydrideSpiro::UseIndicatedHydrogen() const` | 5 | Medium |
| `SNParentHydrideSpiro::UseIndicatedHydrogenInRingBlock(int const&) const` | 9 | Medium |
| `SNParentHydrideSpiro::GetInteriorAtoms() const` | 67 | Complex |
| `SNParentHydrideSpiro::GetFusionAtoms() const` | 67 | Complex |
| `SNParentHydrideSpiro::GetChainBridgeAtoms() const` | 67 | Complex |
| `SNParentHydrideSpiro::GetPossibleChains() const` | 815 | Complex |
| `SNParentHydrideSpiro::GetBridgedFusedSpiroChains() const` | 1918 | Complex |
| `SNParentHydrideSpiro::GetName(bool&, bool&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 809 | Complex |
| `SNParentHydrideSpiro::GetUniqueSpiroSegNamesCount() const` | 100 | Complex |
| `SNParentHydrideSpiro::GetChainBridgeAtoms(SNHydrideNumberingChoice const*) const` | 210 | Complex |
| `SNParentHydrideSpiro::GetBridgeheadAtoms(SNHydrideNumberingChoice const*) const` | 210 | Complex |
| `SNParentHydrideSpiro::GetFusionAtoms(SNHydrideNumberingChoice const*) const` | 210 | Complex |
| `SNParentHydrideSpiro::GetInteriorAtoms(SNHydrideNumberingChoice const*) const` | 210 | Complex |
| `SNParentHydrideSpiro::GetBaseRingSet(SNHydrideNumberingChoice const*) const` | 333 | Complex |
| `SNParentHydrideSpiro::GetSpiroAtoms(bool) const` | 2 | Trivial/Inline |
| `SNParentHydrideSpiro::GetSpiroSegments() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNParentHydrideSpiro::GetBridgedFusedSpiroChains() const`

- **符号原名**：`__ZNK20SNParentHydrideSpiro26GetBridgedFusedSpiroChainsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1918 行

```asm
00000000004c7248	stp	x28, x27, [sp, #-0x60]!
00000000004c724c	stp	x26, x25, [sp, #0x10]
00000000004c7250	stp	x24, x23, [sp, #0x20]
00000000004c7254	stp	x22, x21, [sp, #0x30]
00000000004c7258	stp	x20, x19, [sp, #0x40]
00000000004c725c	stp	x29, x30, [sp, #0x50]
00000000004c7260	add	x29, sp, #0x50
00000000004c7264	sub	sp, sp, #0x5e0
00000000004c7268	mov	x19, x0
00000000004c726c	adrp	x8, 1245 ; 0x9a4000
00000000004c7270	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000004c7274	ldr	x8, [x8]
00000000004c7278	stur	x8, [x29, #-0x68]
00000000004c727c	ldr	x8, [x0]
00000000004c7280	ldr	x8, [x8, #0x1d0]
00000000004c7284	blr	x8
00000000004c7288	mov	w20, #0x0
00000000004c728c	sub	x8, x29, #0x98
00000000004c7290	ldr	x9, [x19, #0x2e8]
00000000004c7294	str	x9, [sp, #0x48]
00000000004c7298	add	x8, x8, #0x8
00000000004c729c	sub	x9, x29, #0xb8
00000000004c72a0	stp	xzr, xzr, [x29, #-0x90]
00000000004c72a4	add	x10, x9, #0x8
00000000004c72a8	add	x25, x19, #0x540
00000000004c72ac	add	x9, sp, #0x2b0
00000000004c72b0	add	x9, x9, #0x8
00000000004c72b4	str	x9, [sp, #0x80]
00000000004c72b8	stur	x8, [x29, #-0x98]
00000000004c72bc	add	x8, sp, #0x300
00000000004c72c0	add	x22, x8, #0x10
00000000004c72c4	stp	xzr, xzr, [x29, #-0xb0]
00000000004c72c8	add	x9, x19, #0x7b8
00000000004c72cc	add	x11, x19, #0x7c8
00000000004c72d0	add	x8, sp, #0xf0
00000000004c72d4	str	x10, [sp, #0x10]
00000000004c72d8	stur	x10, [x29, #-0xb8]
00000000004c72dc	add	x8, x8, #0x8
00000000004c72e0	stp	x8, x11, [sp, #0x18]
00000000004c72e4	add	x8, x19, #0x760
00000000004c72e8	stp	x8, x9, [sp, #0x28]
00000000004c72ec	mov	w8, #0x1
00000000004c72f0	str	w8, [sp, #0x40]
00000000004c72f4	mov	x28, #0x7ffffffffffffffc
00000000004c72f8	mov	x23, #0x3fffffffffffffff
00000000004c72fc	mov	w8, #0x1
00000000004c7300	str	w8, [sp, #0x78]
00000000004c7304	str	x25, [sp, #0x38]
00000000004c7308	ldr	x8, [sp, #0x48]
00000000004c730c	ldp	x27, x8, [x8]
00000000004c7310	str	w20, [sp, #0x60]
00000000004c7314	cmp	x27, x8
00000000004c7318	str	w20, [sp, #0x58]
00000000004c731c	b.eq	0x4c7f3c
00000000004c7320	ldr	w8, [x27]
00000000004c7324	stur	w8, [x29, #-0x9c]
00000000004c7328	stp	xzr, xzr, [x29, #-0xd0]
00000000004c732c	stur	xzr, [x29, #-0xc0]
00000000004c7330	stp	xzr, xzr, [x29, #-0xe8]
00000000004c7334	stur	xzr, [x29, #-0xd8]
00000000004c7338	stp	xzr, xzr, [x29, #-0x100]
00000000004c733c	stur	xzr, [x29, #-0xf0]
00000000004c7340	str	xzr, [sp, #0x520]
00000000004c7344	str	xzr, [sp, #0x518]
00000000004c7348	str	xzr, [sp, #0x528]
00000000004c734c	str	xzr, [sp, #0x508]
00000000004c7350	str	xzr, [sp, #0x500]
00000000004c7354	str	xzr, [sp, #0x510]
00000000004c7358	str	xzr, [sp, #0x4f0]
00000000004c735c	str	xzr, [sp, #0x4e8]
00000000004c7360	str	xzr, [sp, #0x4f8]
00000000004c7364	str	xzr, [sp, #0x4d8]
00000000004c7368	str	xzr, [sp, #0x4d0]
00000000004c736c	str	xzr, [sp, #0x4e0]
00000000004c7370	str	xzr, [sp, #0x4c0]
00000000004c7374	str	xzr, [sp, #0x4b8]
00000000004c7378	str	xzr, [sp, #0x4c8]
00000000004c737c	ldr	x0, [x19, #0x518]
00000000004c7380	mov	w1, #0x0
00000000004c7384	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000004c7388	ldur	w1, [x29, #-0x9c]
00000000004c738c	add	x8, sp, #0x460
00000000004c7390	bl	__ZNK10ccRingInfo15GetRBlocksAtomsEi
00000000004c7394	ldr	x8, [x19]
00000000004c7398	ldr	x8, [x8, #0xf0]
00000000004c739c	mov	x0, x19
00000000004c73a0	mov	w1, #0x1
00000000004c73a4	blr	x8
00000000004c73a8	mov	x1, x0
00000000004c73ac	add	x8, sp, #0xf0
00000000004c73b0	add	x0, sp, #0x460
00000000004c73b4	bl	__ZNK5ccSetanERKS_
00000000004c73b8	ldr	w21, [sp, #0x144]
00000000004c73bc	tbz	w21, #0x1f, 0x4c73d0
00000000004c73c0	add	x0, sp, #0xf0
00000000004c73c4	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004c73c8	mov	x21, x0
00000000004c73cc	str	w0, [sp, #0x144]
00000000004c73d0	add	x0, sp, #0xf0
00000000004c73d4	bl	__ZN5ccSetD1Ev
00000000004c73d8	cmp	w21, #0x3
00000000004c73dc	b.lt	0x4c73e8
00000000004c73e0	mov	w0, #0x4dc
00000000004c73e4	bl	__Z16ThrowSNExceptioni
00000000004c73e8	ldr	w8, [sp, #0x78]
00000000004c73ec	tbz	w8, #0x0, 0x4c7438
00000000004c73f0	ldr	x0, [x19, #0x518]
00000000004c73f4	mov	w1, #0x0
00000000004c73f8	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000004c73fc	ldur	w1, [x29, #-0x9c]
00000000004c7400	add	x8, sp, #0xf0
00000000004c7404	mov	w2, #0x0
00000000004c7408	bl	__ZNK10ccRingInfo15GetRBlocksRingsEiNS_8RingTypeE
00000000004c740c	ldr	w0, [sp, #0x144]
00000000004c7410	tbz	w0, #0x1f, 0x4c7420
00000000004c7414	add	x0, sp, #0xf0
00000000004c7418	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004c741c	str	w0, [sp, #0x144]
00000000004c7420	cmp	w0, #0x1
00000000004c7424	cset	w8, eq
00000000004c7428	str	w8, [sp, #0x78]
00000000004c742c	add	x0, sp, #0xf0
00000000004c7430	bl	__ZN5ccSetD1Ev
00000000004c7434	b	0x4c743c
00000000004c7438	str	wzr, [sp, #0x78]
00000000004c743c	ldr	x0, [x19, #0x518]
00000000004c7440	str	xzr, [sp]
00000000004c7444	add	x1, sp, #0x460
00000000004c7448	sub	x4, x29, #0xd0
00000000004c744c	add	x5, sp, #0x500
00000000004c7450	sub	x6, x29, #0xe8
00000000004c7454	add	x7, sp, #0x4e8
00000000004c7458	mov	w2, #0x0
00000000004c745c	mov	w3, #0x0
00000000004c7460	bl	__ZN13SNNamedObject25PrepareRingFusionMoleculeERK10ccMoleculeRK5ccSetbbPNSt3__16vectorIiNS6_9allocatorIiEEEESB_SB_SB_PS4_
00000000004c7464	str	x0, [sp, #0x70]
00000000004c7468	cbz	x0, 0x4c7ea0
00000000004c746c	add	x0, sp, #0x408
00000000004c7470	add	x1, sp, #0x460
00000000004c7474	bl	__ZN5ccSetC1ERKS_
00000000004c7478	ldr	x8, [x19]
00000000004c747c	ldr	x8, [x8, #0xc8]
00000000004c7480	mov	x0, x19
00000000004c7484	blr	x8
00000000004c7488	tbz	w0, #0x0, 0x4c7900
00000000004c748c	mov	w0, #0x118
00000000004c7490	bl	0x889298 ; symbol stub for: __Znwm
00000000004c7494	ldr	x1, [x19, #0x518]
00000000004c7498	strb	wzr, [sp]
00000000004c749c	add	x2, sp, #0x408
00000000004c74a0	sub	x4, x29, #0x100
00000000004c74a4	add	x5, sp, #0x4d0
00000000004c74a8	add	x6, sp, #0x518
00000000004c74ac	add	x7, sp, #0x4b8
00000000004c74b0	str	x0, [sp, #0x68]
00000000004c74b4	mov	x3, #0x0
00000000004c74b8	bl	__ZN10ccMoleculeC1ERKS_RK5ccSetPS3_PNSt3__16vectorIiNS6_9allocatorIiEEEESB_SB_SB_b
00000000004c74bc	add	x0, sp, #0x3b0
00000000004c74c0	mov	w1, #-0x1
00000000004c74c4	bl	__ZN5ccSetC1Ei
00000000004c74c8	ldr	x8, [x19]
00000000004c74cc	ldr	x8, [x8, #0xf0]
00000000004c74d0	mov	x0, x19
00000000004c74d4	mov	w1, #0x1
00000000004c74d8	blr	x8
00000000004c74dc	add	x8, sp, #0xf0
00000000004c74e0	add	x1, sp, #0x460
00000000004c74e4	bl	__ZNK5ccSetanERKS_
00000000004c74e8	ldr	x8, [x19]
00000000004c74ec	ldr	x8, [x8, #0xf0]
00000000004c74f0	mov	x0, x19
00000000004c74f4	mov	w1, #0x1
00000000004c74f8	blr	x8
00000000004c74fc	add	x8, sp, #0x358
00000000004c7500	add	x1, sp, #0x460
00000000004c7504	bl	__ZNK5ccSetanERKS_
00000000004c7508	add	x0, sp, #0xf0
00000000004c750c	mov	w1, #-0x1
00000000004c7510	bl	__ZNK5ccSet7NextMemEi
00000000004c7514	mov	x26, x0
00000000004c7518	add	x0, sp, #0x358
00000000004c751c	bl	__ZN5ccSetD1Ev
00000000004c7520	add	x0, sp, #0xf0
00000000004c7524	bl	__ZN5ccSetD1Ev
00000000004c7528	cmn	w26, #0x1
00000000004c752c	b.eq	0x4c7578
00000000004c7530	ldur	x8, [x29, #-0x100]
00000000004c7534	ldr	w1, [x8, w26, sxtw #2]
00000000004c7538	add	x0, sp, #0x3b0
00000000004c753c	mov	w2, #0x1
00000000004c7540	bl	__ZN5ccSet6SetMemEib
00000000004c7544	ldr	x8, [x19]
00000000004c7548	ldr	x8, [x8, #0xf0]
00000000004c754c	mov	x0, x19
00000000004c7550	mov	w1, #0x1
00000000004c7554	blr	x8
00000000004c7558	add	x8, sp, #0xf0
00000000004c755c	add	x1, sp, #0x460
00000000004c7560	bl	__ZNK5ccSetanERKS_
00000000004c7564	add	x0, sp, #0xf0
00000000004c7568	mov	x1, x26
00000000004c756c	bl	__ZNK5ccSet7NextMemEi
00000000004c7570	mov	x26, x0
00000000004c7574	b	0x4c7520
00000000004c7578	ldr	x26, [x19, #0x518]
00000000004c757c	ldr	x8, [x19]
00000000004c7580	ldr	x8, [x8, #0xf0]
00000000004c7584	mov	x0, x19
00000000004c7588	mov	w1, #0x1
00000000004c758c	blr	x8
00000000004c7590	add	x8, sp, #0x300
00000000004c7594	add	x1, sp, #0x460
00000000004c7598	bl	__ZNK5ccSetanERKS_
00000000004c759c	add	x8, sp, #0xf0
00000000004c75a0	add	x1, sp, #0x300
00000000004c75a4	mov	x0, x26
00000000004c75a8	bl	__Z10ccAlpha_AARK10ccMoleculeRK5ccSet
00000000004c75ac	add	x8, sp, #0x358
00000000004c75b0	add	x0, sp, #0xf0
00000000004c75b4	add	x1, sp, #0x460
00000000004c75b8	bl	__ZNK5ccSetanERKS_
00000000004c75bc	add	x0, sp, #0xf0
00000000004c75c0	bl	__ZN5ccSetD1Ev
00000000004c75c4	add	x0, sp, #0x300
00000000004c75c8	bl	__ZN5ccSetD1Ev
00000000004c75cc	mov	w0, #0xe98
00000000004c75d0	bl	0x889298 ; symbol stub for: __Znwm
00000000004c75d4	ldr	x2, [x19, #0x520]
00000000004c75d8	add	x8, sp, #0x4b8
00000000004c75dc	str	x8, [sp]
00000000004c75e0	add	x3, sp, #0x3b0
00000000004c75e4	add	x4, sp, #0x358
00000000004c75e8	sub	x5, x29, #0x100
00000000004c75ec	add	x6, sp, #0x4d0
00000000004c75f0	add	x7, sp, #0x518
00000000004c75f4	ldr	x1, [sp, #0x68]
00000000004c75f8	mov	x21, x0
00000000004c75fc	bl	__ZN19SNNamedObjectSubsetC1EPK10ccMoleculePK13SNNamedObjectRK5ccSetS8_RKNSt3__16vectorIiNS9_9allocatorIiEEEESF_SF_SF_
00000000004c7600	ldr	x8, [x21]
00000000004c7604	ldr	x9, [x8, #0x28]
00000000004c7608	add	x8, sp, #0x2e8
00000000004c760c	str	x21, [sp, #0x88]
00000000004c7610	mov	x0, x21
00000000004c7614	mov	w1, #0x0
00000000004c7618	mov	x2, #0x0
00000000004c761c	mov	x3, #0x0
00000000004c7620	mov	x4, #0x0
00000000004c7624	blr	x9
00000000004c7628	str	x27, [sp, #0x50]
00000000004c762c	ldrsb	w8, [sp, #0x2ff]
; ... (truncated 1668 instructions)
```

### `SNParentHydrideSpiro::GetPossibleChains() const`

- **符号原名**：`__ZNK20SNParentHydrideSpiro17GetPossibleChainsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：815 行

```asm
00000000004c658c	stp	x28, x27, [sp, #-0x60]!
00000000004c6590	stp	x26, x25, [sp, #0x10]
00000000004c6594	stp	x24, x23, [sp, #0x20]
00000000004c6598	stp	x22, x21, [sp, #0x30]
00000000004c659c	stp	x20, x19, [sp, #0x40]
00000000004c65a0	stp	x29, x30, [sp, #0x50]
00000000004c65a4	add	x29, sp, #0x50
00000000004c65a8	sub	sp, sp, #0x570
00000000004c65ac	mov	x19, x0
00000000004c65b0	adrp	x8, 1246 ; 0x9a4000
00000000004c65b4	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000004c65b8	ldr	x8, [x8]
00000000004c65bc	stur	x8, [x29, #-0x68]
00000000004c65c0	ldr	x22, [x0, #0x518]
00000000004c65c4	mov	x0, x22
00000000004c65c8	mov	w1, #0x0
00000000004c65cc	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000004c65d0	mov	x28, x0
00000000004c65d4	sub	x0, x29, #0xe0
00000000004c65d8	mov	w1, #-0x1
00000000004c65dc	bl	__ZN5ccSetC1Ei
00000000004c65e0	add	x21, x19, #0x308
00000000004c65e4	add	x0, sp, #0x488
00000000004c65e8	mov	x1, x21
00000000004c65ec	bl	__ZN5ccSetC1ERKS_
00000000004c65f0	ldr	x8, [x19]
00000000004c65f4	ldr	x8, [x8, #0xc8]
00000000004c65f8	mov	x0, x19
00000000004c65fc	blr	x8
00000000004c6600	cbz	w0, 0x4c668c
00000000004c6604	ldr	x8, [x19]
00000000004c6608	ldr	x8, [x8, #0xd0]
00000000004c660c	mov	x0, x19
00000000004c6610	blr	x8
00000000004c6614	cmp	w0, #0x2
00000000004c6618	b.lt	0x4c668c
00000000004c661c	mov	x0, x19
00000000004c6620	bl	__ZNK19SNParentHydrideRing29GetPossibleRingAssemblyChainsEv
00000000004c6624	add	x23, x19, #0x6c0
00000000004c6628	ldr	x24, [x19, #0x6c8]
00000000004c662c	cmp	x24, x23
00000000004c6630	b.eq	0x4c6fd8
00000000004c6634	add	x20, x19, #0x7b8
00000000004c6638	ldr	x21, [x19, #0x7c0]
00000000004c663c	ldr	x0, [x24, #0x10]
00000000004c6640	ldr	x8, [x0]
00000000004c6644	ldr	x8, [x8, #0x178]
00000000004c6648	blr	x8
00000000004c664c	ldr	x22, [x0]
00000000004c6650	ldr	x0, [x24, #0x10]
00000000004c6654	ldr	x8, [x0]
00000000004c6658	ldr	x8, [x8, #0x178]
00000000004c665c	blr	x8
00000000004c6660	ldr	x3, [x0, #0x8]
00000000004c6664	sub	x8, x3, x22
00000000004c6668	asr	x4, x8, #4
00000000004c666c	mov	x0, x20
00000000004c6670	mov	x1, x21
00000000004c6674	mov	x2, x22
00000000004c6678	bl	__ZNSt3__16vectorINS_4pairIP19SNNamedObjectSubsetS3_EENS_9allocatorIS4_EEE18__insert_with_sizeB8ue170006INS_11__wrap_iterIPKS4_EESC_EENS9_IPS4_EESC_T_T0_l
00000000004c667c	ldr	x24, [x24, #0x8]
00000000004c6680	cmp	x24, x23
00000000004c6684	b.ne	0x4c6638
00000000004c6688	b	0x4c6fd8
00000000004c668c	add	x8, sp, #0x40
00000000004c6690	mov	x0, x28
00000000004c6694	bl	__ZNK10ccRingInfo11FusionAtomsEv
00000000004c6698	add	x0, sp, #0x40
00000000004c669c	add	x1, sp, #0x488
00000000004c66a0	bl	__ZNK5ccSet10IntersectsERKS_
00000000004c66a4	tbz	w0, #0x0, 0x4c66b4
00000000004c66a8	add	x0, sp, #0x40
00000000004c66ac	bl	__ZN5ccSetD1Ev
00000000004c66b0	b	0x4c66d0
00000000004c66b4	add	x0, x28, #0x210
00000000004c66b8	add	x1, sp, #0x488
00000000004c66bc	bl	__ZNK5ccSet10IntersectsERKS_
00000000004c66c0	mov	x23, x0
00000000004c66c4	add	x0, sp, #0x40
00000000004c66c8	bl	__ZN5ccSetD1Ev
00000000004c66cc	tbz	w23, #0x0, 0x4c66dc
00000000004c66d0	mov	x0, x19
00000000004c66d4	bl	__ZNK20SNParentHydrideSpiro26GetBridgedFusedSpiroChainsEv
00000000004c66d8	b	0x4c6fd8
00000000004c66dc	ldr	x8, [x19]
00000000004c66e0	ldr	x8, [x8, #0xf0]
00000000004c66e4	mov	x0, x19
00000000004c66e8	mov	w1, #0x1
00000000004c66ec	blr	x8
00000000004c66f0	mov	x1, x0
00000000004c66f4	add	x8, sp, #0x430
00000000004c66f8	mov	x0, x28
00000000004c66fc	mov	w2, #0x0
00000000004c6700	mov	w3, #0x0
00000000004c6704	bl	__ZNK10ccRingInfo13GetAtomsRingsERK5ccSetNS_16FindRingAtomTypeENS_8RingTypeE
00000000004c6708	add	x0, sp, #0x3d8
00000000004c670c	mov	w1, #-0x1
00000000004c6710	bl	__ZN5ccSetC1Ei
00000000004c6714	add	x8, sp, #0x3c0
00000000004c6718	str	xzr, [sp, #0x3d0]
00000000004c671c	add	x8, x8, #0x8
00000000004c6720	str	xzr, [sp, #0x3c8]
00000000004c6724	str	x8, [sp, #0x3c0]
00000000004c6728	add	x0, sp, #0x430
00000000004c672c	mov	w1, #-0x1
00000000004c6730	bl	__ZNK5ccSet7NextMemEi
00000000004c6734	mov	x23, x0
00000000004c6738	add	x20, sp, #0x330
00000000004c673c	adrp	x24, 1246 ; 0x9a4000
00000000004c6740	ldr	x24, [x24, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004c6744	cmn	w23, #0x1
00000000004c6748	b.eq	0x4c682c
00000000004c674c	ldr	x8, [x28, #0x420]
00000000004c6750	ldr	x1, [x8, w23, sxtw #3]
00000000004c6754	mov	x0, x21
00000000004c6758	bl	__ZNK5ccSet8ContainsERKS_
00000000004c675c	cbz	w0, 0x4c6808
00000000004c6760	sxtw	x26, w23
00000000004c6764	ldr	x8, [x28, #0x420]
00000000004c6768	ldr	x25, [x8, x26, lsl #3]
00000000004c676c	ldr	x8, [x19]
00000000004c6770	ldr	x8, [x8, #0xf0]
00000000004c6774	mov	x0, x19
00000000004c6778	mov	w1, #0x1
00000000004c677c	blr	x8
00000000004c6780	mov	x1, x0
00000000004c6784	add	x8, sp, #0x40
00000000004c6788	mov	x0, x25
00000000004c678c	bl	__ZNK5ccSetanERKS_
00000000004c6790	ldr	w25, [sp, #0x94]
00000000004c6794	tbz	w25, #0x1f, 0x4c67a8
00000000004c6798	add	x0, sp, #0x40
00000000004c679c	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004c67a0	mov	x25, x0
00000000004c67a4	str	w0, [sp, #0x94]
00000000004c67a8	add	x0, sp, #0x40
00000000004c67ac	bl	__ZN5ccSetD1Ev
00000000004c67b0	cmp	w25, #0x1
00000000004c67b4	b.ne	0x4c6818
00000000004c67b8	ldr	x8, [x28, #0x420]
00000000004c67bc	ldr	x25, [x8, x26, lsl #3]
00000000004c67c0	ldr	w0, [x25, #0x54]
00000000004c67c4	tbz	w0, #0x1f, 0x4c67d4
00000000004c67c8	mov	x0, x25
00000000004c67cc	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004c67d0	str	w0, [x25, #0x54]
00000000004c67d4	str	w0, [sp, #0x330]
00000000004c67d8	str	x20, [sp, #0x40]
00000000004c67dc	add	x0, sp, #0x3c0
00000000004c67e0	add	x1, sp, #0x330
00000000004c67e4	add	x3, sp, #0x40
00000000004c67e8	add	x4, sp, #0x2d8
00000000004c67ec	mov	x2, x24
00000000004c67f0	bl	__ZNSt3__16__treeINS_12__value_typeIi5ccSetEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
00000000004c67f4	add	x0, x0, #0x28
00000000004c67f8	mov	x1, x23
00000000004c67fc	mov	w2, #0x1
00000000004c6800	bl	__ZN5ccSet6SetMemEib
00000000004c6804	b	0x4c6818
00000000004c6808	add	x0, sp, #0x3d8
00000000004c680c	mov	x1, x23
00000000004c6810	mov	w2, #0x1
00000000004c6814	bl	__ZN5ccSet6SetMemEib
00000000004c6818	add	x0, sp, #0x430
00000000004c681c	mov	x1, x23
00000000004c6820	bl	__ZNK5ccSet7NextMemEi
00000000004c6824	mov	x23, x0
00000000004c6828	b	0x4c6744
00000000004c682c	add	x0, sp, #0x430
00000000004c6830	add	x1, sp, #0x3d8
00000000004c6834	bl	__ZN5ccSetmIERKS_
00000000004c6838	str	xzr, [sp, #0x3b0]
00000000004c683c	str	xzr, [sp, #0x3a8]
00000000004c6840	str	xzr, [sp, #0x3b8]
00000000004c6844	ldr	x8, [sp, #0x3c0]
00000000004c6848	add	x23, x8, #0x28
00000000004c684c	add	x8, sp, #0x390
00000000004c6850	str	x8, [sp, #0x390]
00000000004c6854	str	x8, [sp, #0x398]
00000000004c6858	str	xzr, [sp, #0x3a0]
00000000004c685c	mov	x0, x23
00000000004c6860	mov	w1, #-0x1
00000000004c6864	bl	__ZNK5ccSet7NextMemEi
00000000004c6868	mov	x24, x0
00000000004c686c	add	x25, x19, #0x360
00000000004c6870	adrp	x26, 1327 ; 0x9f5000
00000000004c6874	add	x26, x26, #0xca0
00000000004c6878	cmn	w24, #0x1
00000000004c687c	b.eq	0x4c69e0
00000000004c6880	ldr	x8, [x28, #0x420]
00000000004c6884	ldr	x1, [x8, w24, sxtw #3]
00000000004c6888	add	x0, sp, #0x40
00000000004c688c	bl	__ZN5ccSetC1ERKS_
00000000004c6890	ldr	x8, [x19]
00000000004c6894	ldr	x8, [x8, #0xf0]
00000000004c6898	mov	x0, x19
00000000004c689c	mov	w1, #0x1
00000000004c68a0	blr	x8
00000000004c68a4	mov	x1, x0
00000000004c68a8	add	x8, sp, #0x330
00000000004c68ac	add	x0, sp, #0x40
00000000004c68b0	bl	__ZNK5ccSetanERKS_
00000000004c68b4	add	x8, sp, #0x280
00000000004c68b8	add	x1, sp, #0x330
00000000004c68bc	mov	x0, x22
00000000004c68c0	bl	__Z10ccAlpha_AARK10ccMoleculeRK5ccSet
00000000004c68c4	add	x8, sp, #0x2d8
00000000004c68c8	add	x0, sp, #0x280
00000000004c68cc	add	x1, sp, #0x40
00000000004c68d0	bl	__ZNK5ccSetanERKS_
00000000004c68d4	add	x0, sp, #0x280
00000000004c68d8	bl	__ZN5ccSetD1Ev
00000000004c68dc	add	x0, sp, #0x2d8
00000000004c68e0	mov	w1, #-0x1
00000000004c68e4	bl	__ZNK5ccSet7NextMemEi
00000000004c68e8	mov	x27, x0
00000000004c68ec	cmn	w27, #0x1
00000000004c68f0	b.eq	0x4c69b4
00000000004c68f4	add	x0, sp, #0x280
00000000004c68f8	mov	x1, x25
00000000004c68fc	bl	__ZN5ccSetC1ERKS_
00000000004c6900	add	x0, sp, #0x330
00000000004c6904	mov	w1, #-0x1
00000000004c6908	bl	__ZNK5ccSet7NextMemEi
00000000004c690c	mov	x2, x0
00000000004c6910	mov	x0, x22
00000000004c6914	mov	x1, x27
00000000004c6918	bl	__Z10ccFindBondRK10ccMoleculeii
00000000004c691c	mov	x1, x0
00000000004c6920	add	x0, sp, #0x280
00000000004c6924	mov	w2, #0x0
00000000004c6928	bl	__ZN5ccSet6SetMemEib
00000000004c692c	str	xzr, [sp, #0x270]
00000000004c6930	str	xzr, [sp, #0x268]
00000000004c6934	str	xzr, [sp, #0x278]
00000000004c6938	ldr	w0, [x19, #0x3b4]
00000000004c693c	tbz	w0, #0x1f, 0x4c694c
00000000004c6940	mov	x0, x25
00000000004c6944	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004c6948	str	w0, [x19, #0x3b4]
00000000004c694c	sxtw	x1, w0
00000000004c6950	add	x0, sp, #0x268
00000000004c6954	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE7reserveEm
00000000004c6958	mov	x0, x19
00000000004c695c	bl	__ZNK15SNParentHydride10GetTimeoutEv
00000000004c6960	str	x0, [sp]
00000000004c6964	add	x3, sp, #0x280
00000000004c6968	add	x4, sp, #0x280
00000000004c696c	add	x6, sp, #0x268
00000000004c6970	add	x7, sp, #0x390
; ... (truncated 565 instructions)
```

### `SNParentHydrideSpiro::GetName(bool&, bool&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)`

- **符号原名**：`__ZN20SNParentHydrideSpiro7GetNameERbS0_RNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES8_S8_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：809 行

```asm
00000000004c9040	stp	x28, x27, [sp, #-0x60]!
00000000004c9044	stp	x26, x25, [sp, #0x10]
00000000004c9048	stp	x24, x23, [sp, #0x20]
00000000004c904c	stp	x22, x21, [sp, #0x30]
00000000004c9050	stp	x20, x19, [sp, #0x40]
00000000004c9054	stp	x29, x30, [sp, #0x50]
00000000004c9058	add	x29, sp, #0x50
00000000004c905c	sub	sp, sp, #0x1c0
00000000004c9060	mov	x21, x5
00000000004c9064	mov	x22, x4
00000000004c9068	mov	x23, x3
00000000004c906c	mov	x24, x2
00000000004c9070	mov	x25, x1
00000000004c9074	mov	x19, x0
00000000004c9078	adrp	x8, 1243 ; 0x9a4000
00000000004c907c	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000004c9080	ldr	x8, [x8]
00000000004c9084	stur	x8, [x29, #-0x68]
00000000004c9088	ldr	x8, [x0]
00000000004c908c	ldr	x8, [x8, #0x1c8]
00000000004c9090	blr	x8
00000000004c9094	ldr	x8, [x19, #0x30]
00000000004c9098	cbz	x8, 0x4c9b04
00000000004c909c	ldrsb	w8, [x19, #0x1f]
00000000004c90a0	tbnz	w8, #0x1f, 0x4c90b0
00000000004c90a4	and	x8, x8, #0xff
00000000004c90a8	cbnz	x8, 0x4c9b04
00000000004c90ac	b	0x4c90b8
00000000004c90b0	ldr	x8, [x19, #0x10]
00000000004c90b4	cbnz	x8, 0x4c9b04
00000000004c90b8	add	x27, x19, #0x8
00000000004c90bc	ldr	x8, [x19]
00000000004c90c0	ldr	x8, [x8, #0xc8]
00000000004c90c4	mov	x0, x19
00000000004c90c8	blr	x8
00000000004c90cc	ldr	x8, [x19, #0x740]
00000000004c90d0	tbz	w0, #0x0, 0x4c9110
00000000004c90d4	cbnz	x8, 0x4c9114
00000000004c90d8	ldr	x8, [x19, #0x6c8]
00000000004c90dc	ldr	x0, [x8, #0x10]
00000000004c90e0	ldr	x8, [x0]
00000000004c90e4	ldr	x8, [x8, #0x58]
00000000004c90e8	mov	x1, x25
00000000004c90ec	mov	x2, x24
00000000004c90f0	mov	x3, x23
00000000004c90f4	mov	x4, x22
00000000004c90f8	mov	x5, x21
00000000004c90fc	blr	x8
00000000004c9100	mov	x1, x0
00000000004c9104	mov	x0, x27
00000000004c9108	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000004c910c	b	0x4c9b04
00000000004c9110	cbz	x8, 0x4c9b04
00000000004c9114	add	x24, x19, #0x730
00000000004c9118	ldr	x8, [x19]
00000000004c911c	ldr	x8, [x8, #0x180]
00000000004c9120	mov	x0, x19
00000000004c9124	blr	x8
00000000004c9128	cmp	w0, #0x1
00000000004c912c	b.lt	0x4c9324
00000000004c9130	ldr	x8, [x19]
00000000004c9134	ldr	x8, [x8, #0x180]
00000000004c9138	mov	x0, x19
00000000004c913c	blr	x8
00000000004c9140	cmp	w0, #0x1
00000000004c9144	b.ne	0x4c9470
00000000004c9148	adrp	x1, 1100 ; 0x915000
00000000004c914c	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000004c9150	add	x0, sp, #0x10
00000000004c9154	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004c9158	ldr	x21, [x19, #0x738]
00000000004c915c	cmp	x21, x24
00000000004c9160	b.eq	0x4c91c8
00000000004c9164	mov	w22, #0x0
00000000004c9168	adrp	x23, 1102 ; 0x917000
00000000004c916c	add	x23, x23, #0x859 ; literal pool for: ","
00000000004c9170	adrp	x25, 1103 ; 0x918000
00000000004c9174	add	x25, x25, #0x660 ; literal pool for: ":"
00000000004c9178	mov	x1, x23
00000000004c917c	tbnz	w22, #0x0, 0x4c9188
00000000004c9180	mov	x1, x25
00000000004c9184	cbz	w22, 0x4c9190
00000000004c9188	add	x0, sp, #0x10
00000000004c918c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000004c9190	add	x0, x21, #0x10
00000000004c9194	bl	__ZNK8SNLocant3GetEv
00000000004c9198	ldrb	w8, [x0, #0x17]
00000000004c919c	sxtb	w9, w8
00000000004c91a0	ldp	x10, x11, [x0]
00000000004c91a4	cmp	w9, #0x0
00000000004c91a8	csel	x1, x10, x0, lt
00000000004c91ac	csel	x2, x11, x8, lt
00000000004c91b0	add	x0, sp, #0x10
00000000004c91b4	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000004c91b8	add	w22, w22, #0x1
00000000004c91bc	ldr	x21, [x21, #0x8]
00000000004c91c0	cmp	x21, x24
00000000004c91c4	b.ne	0x4c9178
00000000004c91c8	ldrb	w8, [sp, #0x27]
00000000004c91cc	sxtb	w9, w8
00000000004c91d0	ldr	x10, [sp, #0x18]
00000000004c91d4	cmp	w9, #0x0
00000000004c91d8	csel	x8, x10, x8, lt
00000000004c91dc	cbz	x8, 0x4c91f0
00000000004c91e0	adrp	x1, 1103 ; 0x918000
00000000004c91e4	add	x1, x1, #0xe77 ; literal pool for: "-"
00000000004c91e8	add	x0, sp, #0x10
00000000004c91ec	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000004c91f0	add	x1, sp, #0x10
00000000004c91f4	mov	x0, x27
00000000004c91f8	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000004c91fc	ldr	x8, [x19]
00000000004c9200	ldr	x8, [x8, #0xf0]
00000000004c9204	mov	x0, x19
00000000004c9208	mov	w1, #0x1
00000000004c920c	blr	x8
00000000004c9210	mov	x21, x0
00000000004c9214	ldr	w0, [x0, #0x54]
00000000004c9218	tbz	w0, #0x1f, 0x4c9228
00000000004c921c	mov	x0, x21
00000000004c9220	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004c9224	str	w0, [x21, #0x54]
00000000004c9228	stur	w0, [x29, #-0xd0]
00000000004c922c	sub	x21, x29, #0xb0
00000000004c9230	sub	x8, x29, #0xb0
00000000004c9234	sub	x0, x29, #0xd0
00000000004c9238	mov	w1, #0x0
00000000004c923c	bl	__Z21GetMultiplicityPrefixRKib
00000000004c9240	ldurb	w8, [x29, #-0x99]
00000000004c9244	sxtb	w9, w8
00000000004c9248	ldp	x10, x11, [x29, #-0xb0]
00000000004c924c	cmp	w9, #0x0
00000000004c9250	csel	x1, x10, x21, lt
00000000004c9254	csel	x2, x11, x8, lt
00000000004c9258	mov	x0, x27
00000000004c925c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000004c9260	ldursb	w8, [x29, #-0x99]
00000000004c9264	tbz	w8, #0x1f, 0x4c9270
00000000004c9268	ldur	x0, [x29, #-0xb0]
00000000004c926c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004c9270	adrp	x1, 1107 ; 0x91c000
00000000004c9274	add	x1, x1, #0x350 ; literal pool for: "spiro"
00000000004c9278	mov	x0, x27
00000000004c927c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000004c9280	ldr	x8, [x19]
00000000004c9284	ldr	x8, [x8, #0x178]
00000000004c9288	mov	x0, x19
00000000004c928c	blr	x8
00000000004c9290	ldp	x9, x8, [x0]
00000000004c9294	sub	x8, x8, x9
00000000004c9298	lsr	x8, x8, #4
00000000004c929c	stur	w8, [x29, #-0xb0]
00000000004c92a0	sub	x0, x29, #0xb0
00000000004c92a4	bl	__Z26GetLatinMultiplicityPrefixRKi
00000000004c92a8	ldrb	w8, [x0, #0x17]
00000000004c92ac	sxtb	w9, w8
00000000004c92b0	ldp	x10, x11, [x0]
00000000004c92b4	cmp	w9, #0x0
00000000004c92b8	csel	x1, x10, x0, lt
00000000004c92bc	csel	x2, x11, x8, lt
00000000004c92c0	mov	x0, x27
00000000004c92c4	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000004c92c8	mov	x0, x27
00000000004c92cc	mov	w1, #0x5b
00000000004c92d0	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000004c92d4	ldr	x8, [x19]
00000000004c92d8	ldr	x8, [x8, #0x178]
00000000004c92dc	mov	x0, x19
00000000004c92e0	blr	x8
00000000004c92e4	ldr	x8, [x0]
00000000004c92e8	ldr	x0, [x8, #0x8]
00000000004c92ec	sub	x8, x29, #0xb0
00000000004c92f0	bl	__ZNK13SNNamedObject29GetHeteroCycleBaseNameLocantsEv
00000000004c92f4	ldr	x0, [x19, #0x520]
00000000004c92f8	cbz	x0, 0x4c99e8
00000000004c92fc	ldr	x8, [x0]
00000000004c9300	ldr	x8, [x8, #0x230]
00000000004c9304	blr	x8
00000000004c9308	tbnz	w0, #0x0, 0x4c99e8
00000000004c930c	ldursb	w8, [x29, #-0x99]
00000000004c9310	tbnz	w8, #0x1f, 0x4c9920
00000000004c9314	and	x8, x8, #0xff
00000000004c9318	cmp	w8, #0x1
00000000004c931c	b.hi	0x4c992c
00000000004c9320	b	0x4c99e8
00000000004c9324	add	x25, sp, #0x10
00000000004c9328	add	x0, sp, #0x10
00000000004c932c	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000004c9330	ldr	x26, [x19, #0x738]
00000000004c9334	cmp	x26, x24
00000000004c9338	b.eq	0x4c93e0
00000000004c933c	add	x21, x25, #0x10
00000000004c9340	adrp	x22, 1103 ; 0x918000
00000000004c9344	add	x22, x22, #0x62e ; literal pool for: "0"
00000000004c9348	adrp	x23, 1104 ; 0x919000
00000000004c934c	add	x23, x23, #0xc5f ; literal pool for: "."
00000000004c9350	ldr	x8, [x19, #0x738]
00000000004c9354	cmp	x26, x8
00000000004c9358	b.eq	0x4c936c
00000000004c935c	mov	x0, x21
00000000004c9360	mov	x1, x23
00000000004c9364	mov	w2, #0x1
00000000004c9368	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c936c	mov	x0, x26
00000000004c9370	ldr	w8, [x0, #0x10]!
00000000004c9374	cmp	w8, #0x1
00000000004c9378	b.lt	0x4c939c
00000000004c937c	bl	__ZNK8SNLocant3GetEv
00000000004c9380	ldrb	w8, [x0, #0x17]
00000000004c9384	sxtb	w9, w8
00000000004c9388	ldp	x10, x11, [x0]
00000000004c938c	cmp	w9, #0x0
00000000004c9390	csel	x1, x10, x0, lt
00000000004c9394	csel	x2, x11, x8, lt
00000000004c9398	b	0x4c93cc
00000000004c939c	mov	x0, x21
00000000004c93a0	mov	x1, x22
00000000004c93a4	mov	w2, #0x1
00000000004c93a8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c93ac	mov	x8, x26
00000000004c93b0	ldr	x9, [x8, #0x20]!
00000000004c93b4	ldrb	w10, [x8, #0x17]
00000000004c93b8	sxtb	w11, w10
00000000004c93bc	ldr	x12, [x8, #0x8]
00000000004c93c0	cmp	w11, #0x0
00000000004c93c4	csel	x1, x9, x8, lt
00000000004c93c8	csel	x2, x12, x10, lt
00000000004c93cc	mov	x0, x21
00000000004c93d0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004c93d4	ldr	x26, [x26, #0x8]
00000000004c93d8	cmp	x26, x24
00000000004c93dc	b.ne	0x4c9350
00000000004c93e0	add	x21, x25, #0x18
00000000004c93e4	sub	x8, x29, #0xb0
00000000004c93e8	mov	x0, x21
00000000004c93ec	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000004c93f0	ldrsb	w8, [x19, #0x1f]
00000000004c93f4	tbz	w8, #0x1f, 0x4c9400
00000000004c93f8	ldr	x0, [x27]
00000000004c93fc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004c9400	ldur	q0, [x29, #-0xb0]
00000000004c9404	str	q0, [x27]
00000000004c9408	ldur	x8, [x29, #-0xa0]
00000000004c940c	str	x8, [x27, #0x10]
00000000004c9410	adrp	x20, 1295 ; 0x9d8000
00000000004c9414	add	x20, x20, #0x860
00000000004c9418	ldr	x8, [x20]
00000000004c941c	str	x8, [sp, #0x10]
00000000004c9420	ldur	x8, [x8, #-0x18]
00000000004c9424	add	x22, sp, #0x10
; ... (truncated 559 instructions)
```

### `SNParentHydrideSpiro::GetBaseRingSet(SNHydrideNumberingChoice const*) const`

- **符号原名**：`__ZNK20SNParentHydrideSpiro14GetBaseRingSetEPK24SNHydrideNumberingChoice`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：333 行

```asm
00000000004cab94	stp	x28, x27, [sp, #-0x60]!
00000000004cab98	stp	x26, x25, [sp, #0x10]
00000000004cab9c	stp	x24, x23, [sp, #0x20]
00000000004caba0	stp	x22, x21, [sp, #0x30]
00000000004caba4	stp	x20, x19, [sp, #0x40]
00000000004caba8	stp	x29, x30, [sp, #0x50]
00000000004cabac	add	x29, sp, #0x50
00000000004cabb0	sub	sp, sp, #0x210
00000000004cabb4	cbz	x1, 0x4cabe8
00000000004cabb8	mov	x21, x1
00000000004cabbc	mov	x22, x0
00000000004cabc0	add	x19, x0, #0x748
00000000004cabc4	add	x20, x1, #0x8
00000000004cabc8	mov	x0, x19
00000000004cabcc	mov	x1, x20
00000000004cabd0	bl	__ZNSt3__16__treeINS_12__value_typeINS_6vectorIiNS_9allocatorIiEEEE5ccSetEENS_19__map_value_compareIS5_S7_NS_4lessIS5_EELb1EEENS3_IS7_EEE4findIS5_EENS_15__tree_iteratorIS7_PNS_11__tree_nodeIS7_PvEElEERKT_
00000000004cabd4	add	x8, x22, #0x750
00000000004cabd8	cmp	x8, x0
00000000004cabdc	b.eq	0x4cabf0
00000000004cabe0	add	x19, x0, #0x38
00000000004cabe4	b	0x4caffc
00000000004cabe8	mov	x19, #0x0
00000000004cabec	b	0x4caffc
00000000004cabf0	str	x21, [sp, #0x18]
00000000004cabf4	stp	x20, x19, [sp]
00000000004cabf8	sub	x0, x29, #0xb0
00000000004cabfc	mov	w1, #-0x1
00000000004cac00	bl	__ZN5ccSetC1Ei
00000000004cac04	ldr	x9, [x22, #0x7c0]
00000000004cac08	ldr	x8, [x22, #0x7b8]
00000000004cac0c	cmp	x9, x8
00000000004cac10	b.eq	0x4cafa0
00000000004cac14	mov	x10, #0x0
00000000004cac18	sub	x9, x29, #0xc8
00000000004cac1c	add	x23, x9, #0x10
00000000004cac20	mov	x28, #0x7ffffffffffffffc
00000000004cac24	mov	x20, #0x3fffffffffffffff
00000000004cac28	str	x10, [sp, #0x10]
00000000004cac2c	lsl	x24, x10, #4
00000000004cac30	ldr	x8, [x8, x24]
00000000004cac34	ldr	x9, [x8, #0x258]
00000000004cac38	add	x8, x8, #0x260
00000000004cac3c	cmp	x9, #0x0
00000000004cac40	csel	x25, x8, x9, eq
00000000004cac44	ldr	x8, [x25]
00000000004cac48	ldr	x8, [x8, #0x1c8]
00000000004cac4c	mov	x0, x25
00000000004cac50	blr	x8
00000000004cac54	add	x8, x25, #0x20
00000000004cac58	ldr	x21, [x25, #0x28]
00000000004cac5c	str	x8, [sp, #0x20]
00000000004cac60	cmp	x21, x8
00000000004cac64	b.eq	0x4caf78
00000000004cac68	mov	w27, #0x0
00000000004cac6c	stp	xzr, xzr, [x29, #-0xc8]
00000000004cac70	stur	xzr, [x29, #-0xb8]
00000000004cac74	ldp	x9, x8, [x21, #0x18]
00000000004cac78	sub	x8, x8, x9
00000000004cac7c	asr	x1, x8, #2
00000000004cac80	sub	x0, x29, #0xc8
00000000004cac84	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE7reserveEm
00000000004cac88	ldr	x25, [x21, #0x18]
00000000004cac8c	ldr	x8, [x21, #0x20]
00000000004cac90	cmp	x25, x8
00000000004cac94	b.eq	0x4cad54
00000000004cac98	ldr	x8, [x22, #0x7b8]
00000000004cac9c	ldr	x0, [x8, x24]
00000000004caca0	ldr	x8, [x0]
00000000004caca4	ldr	x8, [x8, #0x58]
00000000004caca8	mov	x1, x25
00000000004cacac	blr	x8
00000000004cacb0	mov	x26, x0
00000000004cacb4	ldp	x9, x8, [x29, #-0xc0]
00000000004cacb8	cmp	x9, x8
00000000004cacbc	b.hs	0x4caccc
00000000004cacc0	str	w26, [x9], #0x4
00000000004cacc4	stur	x9, [x29, #-0xc0]
00000000004cacc8	b	0x4cad4c
00000000004caccc	ldur	x0, [x29, #-0xc8]
00000000004cacd0	sub	x10, x9, x0
00000000004cacd4	asr	x19, x10, #2
00000000004cacd8	add	x10, x19, #0x1
00000000004cacdc	lsr	x11, x10, #62
00000000004cace0	cbnz	x11, 0x4cb020
00000000004cace4	sub	x8, x8, x0
00000000004cace8	asr	x11, x8, #1
00000000004cacec	cmp	x11, x10
00000000004cacf0	csel	x10, x11, x10, hi
00000000004cacf4	cmp	x8, x28
00000000004cacf8	csel	x1, x10, x20, lo
00000000004cacfc	cbz	x1, 0x4cad14
00000000004cad00	mov	x0, x23
00000000004cad04	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000004cad08	mov	x8, x0
00000000004cad0c	ldp	x0, x9, [x29, #-0xc8]
00000000004cad10	b	0x4cad18
00000000004cad14	mov	x8, #0x0
00000000004cad18	add	x10, x8, x19, lsl #2
00000000004cad1c	mov	x11, x10
00000000004cad20	str	w26, [x11], #0x4
00000000004cad24	cmp	x9, x0
00000000004cad28	b.eq	0x4cad38
00000000004cad2c	ldr	w12, [x9, #-0x4]!
00000000004cad30	str	w12, [x10, #-0x4]!
00000000004cad34	b	0x4cad24
00000000004cad38	add	x8, x8, x1, lsl #2
00000000004cad3c	stp	x10, x11, [x29, #-0xc8]
00000000004cad40	stur	x8, [x29, #-0xb8]
00000000004cad44	cbz	x0, 0x4cad4c
00000000004cad48	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004cad4c	add	x25, x25, #0x4
00000000004cad50	b	0x4cac8c
00000000004cad54	ldr	x19, [sp, #0x18]
00000000004cad58	ldp	x0, x1, [x19, #0x8]
00000000004cad5c	ldp	x2, x3, [x29, #-0xc8]
00000000004cad60	add	x4, sp, #0x138
00000000004cad64	add	x5, sp, #0xe0
00000000004cad68	add	x6, sp, #0xe0
00000000004cad6c	mov	x7, #0x0
00000000004cad70	bl	__ZNSt3__113__search_implB8ue170006INS_11__wrap_iterIPKiEES4_NS1_IPiEES6_NS_10__equal_toENS_10__identityES8_EENS_4pairIT_SA_EESA_T0_T1_T2_RT3_RT4_RT5_PNS_9enable_ifIXaasr37__has_random_access_iterator_categoryISA_EE5valuesr37__has_random_access_iterator_categoryISD_EE5valueEvE4typeE
00000000004cad74	mov	x25, x0
00000000004cad78	ldr	x19, [x19, #0x10]
00000000004cad7c	cmp	x19, x0
00000000004cad80	b.eq	0x4caf4c
00000000004cad84	add	x1, x21, #0x10
00000000004cad88	ldr	x8, [x22, #0x7b8]
00000000004cad8c	ldr	x8, [x8, x24]
00000000004cad90	ldr	x9, [x8, #0x258]
00000000004cad94	add	x8, x8, #0x260
00000000004cad98	cmp	x9, #0x0
00000000004cad9c	csel	x0, x8, x9, eq
00000000004cada0	ldr	x8, [x0]
00000000004cada4	ldr	x8, [x8, #0x140]
00000000004cada8	blr	x8
00000000004cadac	mov	x26, x0
00000000004cadb0	cbz	x0, 0x4caf48
00000000004cadb4	mov	x0, x26
00000000004cadb8	mov	w1, #-0x1
00000000004cadbc	bl	__ZNK5ccSet7NextMemEi
00000000004cadc0	mov	x27, x0
00000000004cadc4	cmn	w27, #0x1
00000000004cadc8	b.eq	0x4caf48
00000000004cadcc	add	x0, sp, #0x138
00000000004cadd0	mov	w1, #-0x1
00000000004cadd4	bl	__ZN5ccSetC1Ei
00000000004cadd8	ldr	x8, [x22, #0x7b8]
00000000004caddc	ldr	x0, [x8, x24]
00000000004cade0	ldr	x8, [x0]
00000000004cade4	ldr	x8, [x8, #0x20]
00000000004cade8	blr	x8
00000000004cadec	mov	w1, #0x0
00000000004cadf0	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000004cadf4	ldr	x8, [x0, #0x420]
00000000004cadf8	ldr	x1, [x8, w27, sxtw #3]
00000000004cadfc	add	x0, sp, #0xe0
00000000004cae00	bl	__ZN5ccSetC1ERKS_
00000000004cae04	add	x0, sp, #0xe0
00000000004cae08	mov	w1, #-0x1
00000000004cae0c	bl	__ZNK5ccSet7NextMemEi
00000000004cae10	stur	w0, [x29, #-0xcc]
00000000004cae14	cmn	w0, #0x1
00000000004cae18	b.eq	0x4cae54
00000000004cae1c	ldr	x8, [x22, #0x7b8]
00000000004cae20	ldr	x0, [x8, x24]
00000000004cae24	ldr	x8, [x0]
00000000004cae28	ldr	x8, [x8, #0x58]
00000000004cae2c	sub	x1, x29, #0xcc
00000000004cae30	blr	x8
00000000004cae34	mov	x1, x0
00000000004cae38	add	x0, sp, #0x138
00000000004cae3c	mov	w2, #0x1
00000000004cae40	bl	__ZN5ccSet6SetMemEib
00000000004cae44	ldur	w1, [x29, #-0xcc]
00000000004cae48	add	x0, sp, #0xe0
00000000004cae4c	bl	__ZNK5ccSet7NextMemEi
00000000004cae50	b	0x4cae10
00000000004cae54	ldr	x0, [x22, #0x518]
00000000004cae58	mov	w1, #0x0
00000000004cae5c	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000004cae60	add	x8, sp, #0x88
00000000004cae64	add	x1, sp, #0x138
00000000004cae68	mov	w2, #0x2
00000000004cae6c	mov	w3, #0x1
00000000004cae70	bl	__ZNK10ccRingInfo13GetAtomsRingsERK5ccSetNS_16FindRingAtomTypeENS_8RingTypeE
00000000004cae74	ldr	w8, [sp, #0xd8]
00000000004cae78	cmn	w8, #0x1
00000000004cae7c	b.ne	0x4caf10
00000000004cae80	strb	wzr, [sp, #0x87]
00000000004cae84	ldr	x0, [x22, #0x518]
00000000004cae88	mov	w1, #0x0
00000000004cae8c	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000004cae90	mov	x28, x0
00000000004cae94	ldr	x8, [x22, #0x7b8]
00000000004cae98	ldr	x0, [x8, x24]
00000000004cae9c	ldr	x8, [x0]
00000000004caea0	ldr	x8, [x8, #0x20]
00000000004caea4	blr	x8
00000000004caea8	mov	w1, #0x0
00000000004caeac	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000004caeb0	ldr	w1, [x0, #0x400]
00000000004caeb4	add	x2, sp, #0x87
00000000004caeb8	mov	x0, x28
00000000004caebc	mov	w3, #0x0
00000000004caec0	mov	w4, #0x0
00000000004caec4	bl	__ZNK10ccRingInfo22GenerateCompositeRingsEiPbib
00000000004caec8	ldrb	w8, [sp, #0x87]
00000000004caecc	cbz	w8, 0x4caed8
00000000004caed0	mov	w0, #0x4ca
00000000004caed4	bl	__Z16ThrowSNExceptioni
00000000004caed8	ldr	x0, [x22, #0x518]
00000000004caedc	mov	w1, #0x0
00000000004caee0	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000004caee4	add	x8, sp, #0x28
00000000004caee8	add	x1, sp, #0x138
00000000004caeec	mov	w2, #0x2
00000000004caef0	mov	w3, #0x4
00000000004caef4	bl	__ZNK10ccRingInfo13GetAtomsRingsERK5ccSetNS_16FindRingAtomTypeENS_8RingTypeE
00000000004caef8	add	x0, sp, #0x88
00000000004caefc	add	x1, sp, #0x28
00000000004caf00	bl	__ZN5ccSetaSERKS_
00000000004caf04	add	x0, sp, #0x28
00000000004caf08	bl	__ZN5ccSetD1Ev
00000000004caf0c	mov	x28, #0x7ffffffffffffffc
00000000004caf10	sub	x0, x29, #0xb0
00000000004caf14	add	x1, sp, #0x88
00000000004caf18	bl	__ZN5ccSetpLERKS_
00000000004caf1c	add	x0, sp, #0x88
00000000004caf20	bl	__ZN5ccSetD1Ev
00000000004caf24	add	x0, sp, #0xe0
00000000004caf28	bl	__ZN5ccSetD1Ev
00000000004caf2c	add	x0, sp, #0x138
00000000004caf30	bl	__ZN5ccSetD1Ev
00000000004caf34	mov	x0, x26
00000000004caf38	mov	x1, x27
00000000004caf3c	bl	__ZNK5ccSet7NextMemEi
00000000004caf40	mov	x27, x0
00000000004caf44	b	0x4cadc4
00000000004caf48	mov	w27, #0x1
00000000004caf4c	ldur	x0, [x29, #-0xc8]
00000000004caf50	cbz	x0, 0x4caf5c
00000000004caf54	stur	x0, [x29, #-0xc0]
00000000004caf58	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004caf5c	cmp	x19, x25
00000000004caf60	b.ne	0x4caf74
00000000004caf64	ldr	x21, [x21, #0x8]
00000000004caf68	ldr	x8, [sp, #0x20]
00000000004caf6c	cmp	x21, x8
00000000004caf70	b.ne	0x4cac6c
00000000004caf74	tbnz	w27, #0x0, 0x4caf84
00000000004caf78	adrp	x0, 1120 ; 0x92a000
; ... (truncated 83 instructions)
```

### `SNParentHydrideSpiro::GetChainBridgeAtoms(SNHydrideNumberingChoice const*) const`

- **符号原名**：`__ZNK20SNParentHydrideSpiro19GetChainBridgeAtomsEPK24SNHydrideNumberingChoice`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：210 行

```asm
00000000004c9e74	sub	sp, sp, #0x100
00000000004c9e78	stp	x28, x27, [sp, #0xa0]
00000000004c9e7c	stp	x26, x25, [sp, #0xb0]
00000000004c9e80	stp	x24, x23, [sp, #0xc0]
00000000004c9e84	stp	x22, x21, [sp, #0xd0]
00000000004c9e88	stp	x20, x19, [sp, #0xe0]
00000000004c9e8c	stp	x29, x30, [sp, #0xf0]
00000000004c9e90	add	x29, sp, #0xf0
00000000004c9e94	mov	x19, x8
00000000004c9e98	cbz	x1, 0x4ca134
00000000004c9e9c	mov	x21, x0
00000000004c9ea0	str	x1, [sp, #0x10]
00000000004c9ea4	mov	x0, x19
00000000004c9ea8	mov	w1, #-0x1
00000000004c9eac	bl	__ZN5ccSetC1Ei
00000000004c9eb0	ldr	x9, [x21, #0x7c0]
00000000004c9eb4	ldr	x8, [x21, #0x7b8]
00000000004c9eb8	cmp	x9, x8
00000000004c9ebc	b.eq	0x4ca114
00000000004c9ec0	mov	x10, #0x0
00000000004c9ec4	sub	x9, x29, #0x70
00000000004c9ec8	add	x22, x9, #0x10
00000000004c9ecc	mov	x27, #0x7ffffffffffffffc
00000000004c9ed0	mov	x28, #0x3fffffffffffffff
00000000004c9ed4	str	x10, [sp]
00000000004c9ed8	lsl	x23, x10, #4
00000000004c9edc	ldr	x8, [x8, x23]
00000000004c9ee0	ldr	x9, [x8, #0x258]
00000000004c9ee4	add	x8, x8, #0x260
00000000004c9ee8	cmp	x9, #0x0
00000000004c9eec	csel	x24, x8, x9, eq
00000000004c9ef0	ldr	x8, [x24]
00000000004c9ef4	ldr	x8, [x8, #0x1c8]
00000000004c9ef8	mov	x0, x24
00000000004c9efc	blr	x8
00000000004c9f00	add	x8, x24, #0x20
00000000004c9f04	ldr	x26, [x24, #0x28]
00000000004c9f08	str	x8, [sp, #0x18]
00000000004c9f0c	cmp	x26, x8
00000000004c9f10	b.eq	0x4ca0ec
00000000004c9f14	str	wzr, [sp, #0xc]
00000000004c9f18	stp	xzr, xzr, [x29, #-0x70]
00000000004c9f1c	stur	xzr, [x29, #-0x60]
00000000004c9f20	ldp	x9, x8, [x26, #0x18]
00000000004c9f24	sub	x8, x8, x9
00000000004c9f28	asr	x1, x8, #2
00000000004c9f2c	sub	x0, x29, #0x70
00000000004c9f30	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE7reserveEm
00000000004c9f34	ldr	x24, [x26, #0x18]
00000000004c9f38	ldr	x8, [x26, #0x20]
00000000004c9f3c	cmp	x24, x8
00000000004c9f40	b.eq	0x4ca000
00000000004c9f44	ldr	x8, [x21, #0x7b8]
00000000004c9f48	ldr	x0, [x8, x23]
00000000004c9f4c	ldr	x8, [x0]
00000000004c9f50	ldr	x8, [x8, #0x58]
00000000004c9f54	mov	x1, x24
00000000004c9f58	blr	x8
00000000004c9f5c	mov	x25, x0
00000000004c9f60	ldp	x9, x8, [x29, #-0x68]
00000000004c9f64	cmp	x9, x8
00000000004c9f68	b.hs	0x4c9f78
00000000004c9f6c	str	w25, [x9], #0x4
00000000004c9f70	stur	x9, [x29, #-0x68]
00000000004c9f74	b	0x4c9ff8
00000000004c9f78	ldur	x0, [x29, #-0x70]
00000000004c9f7c	sub	x10, x9, x0
00000000004c9f80	asr	x20, x10, #2
00000000004c9f84	add	x10, x20, #0x1
00000000004c9f88	lsr	x11, x10, #62
00000000004c9f8c	cbnz	x11, 0x4ca160
00000000004c9f90	sub	x8, x8, x0
00000000004c9f94	asr	x11, x8, #1
00000000004c9f98	cmp	x11, x10
00000000004c9f9c	csel	x10, x11, x10, hi
00000000004c9fa0	cmp	x8, x27
00000000004c9fa4	csel	x1, x10, x28, lo
00000000004c9fa8	cbz	x1, 0x4c9fc0
00000000004c9fac	mov	x0, x22
00000000004c9fb0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000004c9fb4	mov	x8, x0
00000000004c9fb8	ldp	x0, x9, [x29, #-0x70]
00000000004c9fbc	b	0x4c9fc4
00000000004c9fc0	mov	x8, #0x0
00000000004c9fc4	add	x10, x8, x20, lsl #2
00000000004c9fc8	mov	x11, x10
00000000004c9fcc	str	w25, [x11], #0x4
00000000004c9fd0	cmp	x9, x0
00000000004c9fd4	b.eq	0x4c9fe4
00000000004c9fd8	ldr	w12, [x9, #-0x4]!
00000000004c9fdc	str	w12, [x10, #-0x4]!
00000000004c9fe0	b	0x4c9fd0
00000000004c9fe4	add	x8, x8, x1, lsl #2
00000000004c9fe8	stp	x10, x11, [x29, #-0x70]
00000000004c9fec	stur	x8, [x29, #-0x60]
00000000004c9ff0	cbz	x0, 0x4c9ff8
00000000004c9ff4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004c9ff8	add	x24, x24, #0x4
00000000004c9ffc	b	0x4c9f38
00000000004ca000	ldr	x20, [sp, #0x10]
00000000004ca004	ldp	x0, x1, [x20, #0x8]
00000000004ca008	ldp	x2, x3, [x29, #-0x70]
00000000004ca00c	add	x4, sp, #0x28
00000000004ca010	add	x5, sp, #0x20
00000000004ca014	add	x6, sp, #0x20
00000000004ca018	mov	x7, #0x0
00000000004ca01c	bl	__ZNSt3__113__search_implB8ue170006INS_11__wrap_iterIPKiEES4_NS1_IPiEES6_NS_10__equal_toENS_10__identityES8_EENS_4pairIT_SA_EESA_T0_T1_T2_RT3_RT4_RT5_PNS_9enable_ifIXaasr37__has_random_access_iterator_categoryISA_EE5valuesr37__has_random_access_iterator_categoryISD_EE5valueEvE4typeE
00000000004ca020	mov	x24, x0
00000000004ca024	ldr	x25, [x20, #0x10]
00000000004ca028	cmp	x25, x0
00000000004ca02c	b.eq	0x4ca0bc
00000000004ca030	add	x1, x26, #0x10
00000000004ca034	ldr	x8, [x21, #0x7b8]
00000000004ca038	ldr	x8, [x8, x23]
00000000004ca03c	ldr	x9, [x8, #0x258]
00000000004ca040	add	x8, x8, #0x260
00000000004ca044	cmp	x9, #0x0
00000000004ca048	csel	x0, x8, x9, eq
00000000004ca04c	ldr	x8, [x0]
00000000004ca050	ldr	x9, [x8, #0x118]
00000000004ca054	add	x8, sp, #0x28
00000000004ca058	blr	x9
00000000004ca05c	add	x0, sp, #0x28
00000000004ca060	mov	w1, #-0x1
00000000004ca064	bl	__ZNK5ccSet7NextMemEi
00000000004ca068	str	w0, [sp, #0x20]
00000000004ca06c	cmn	w0, #0x1
00000000004ca070	b.eq	0x4ca0ac
00000000004ca074	ldr	x8, [x21, #0x7b8]
00000000004ca078	ldr	x0, [x8, x23]
00000000004ca07c	ldr	x8, [x0]
00000000004ca080	ldr	x8, [x8, #0x58]
00000000004ca084	add	x1, sp, #0x20
00000000004ca088	blr	x8
00000000004ca08c	mov	x1, x0
00000000004ca090	mov	x0, x19
00000000004ca094	mov	w2, #0x1
00000000004ca098	bl	__ZN5ccSet6SetMemEib
00000000004ca09c	ldr	w1, [sp, #0x20]
00000000004ca0a0	add	x0, sp, #0x28
00000000004ca0a4	bl	__ZNK5ccSet7NextMemEi
00000000004ca0a8	b	0x4ca068
00000000004ca0ac	add	x0, sp, #0x28
00000000004ca0b0	bl	__ZN5ccSetD1Ev
00000000004ca0b4	mov	w8, #0x1
00000000004ca0b8	str	w8, [sp, #0xc]
00000000004ca0bc	ldur	x0, [x29, #-0x70]
00000000004ca0c0	cbz	x0, 0x4ca0cc
00000000004ca0c4	stur	x0, [x29, #-0x68]
00000000004ca0c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004ca0cc	cmp	x25, x24
00000000004ca0d0	b.ne	0x4ca0e4
00000000004ca0d4	ldr	x26, [x26, #0x8]
00000000004ca0d8	ldr	x8, [sp, #0x18]
00000000004ca0dc	cmp	x26, x8
00000000004ca0e0	b.ne	0x4c9f18
00000000004ca0e4	ldr	w8, [sp, #0xc]
00000000004ca0e8	tbnz	w8, #0x0, 0x4ca0f8
00000000004ca0ec	adrp	x0, 1120 ; 0x92a000
00000000004ca0f0	add	x0, x0, #0xd64 ; literal pool for: "Spiro problems"
00000000004ca0f4	bl	__Z16ThrowSNExceptionPKc
00000000004ca0f8	ldr	x10, [sp]
00000000004ca0fc	add	x10, x10, #0x1
00000000004ca100	ldr	x9, [x21, #0x7c0]
00000000004ca104	ldr	x8, [x21, #0x7b8]
00000000004ca108	sub	x9, x9, x8
00000000004ca10c	cmp	x10, x9, asr #4
00000000004ca110	b.lo	0x4c9ed4
00000000004ca114	ldp	x29, x30, [sp, #0xf0]
00000000004ca118	ldp	x20, x19, [sp, #0xe0]
00000000004ca11c	ldp	x22, x21, [sp, #0xd0]
00000000004ca120	ldp	x24, x23, [sp, #0xc0]
00000000004ca124	ldp	x26, x25, [sp, #0xb0]
00000000004ca128	ldp	x28, x27, [sp, #0xa0]
00000000004ca12c	add	sp, sp, #0x100
00000000004ca130	ret
00000000004ca134	adrp	x1, 1323 ; 0x9f5000
00000000004ca138	add	x1, x1, #0xca0
00000000004ca13c	mov	x0, x19
00000000004ca140	ldp	x29, x30, [sp, #0xf0]
00000000004ca144	ldp	x20, x19, [sp, #0xe0]
00000000004ca148	ldp	x22, x21, [sp, #0xd0]
00000000004ca14c	ldp	x24, x23, [sp, #0xc0]
00000000004ca150	ldp	x26, x25, [sp, #0xb0]
00000000004ca154	ldp	x28, x27, [sp, #0xa0]
00000000004ca158	add	sp, sp, #0x100
00000000004ca15c	b	__ZN5ccSetC1ERKS_
00000000004ca160	sub	x0, x29, #0x70
00000000004ca164	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
00000000004ca168	brk	#0x1
00000000004ca16c	mov	x20, x0
00000000004ca170	b	0x4ca1ac
00000000004ca174	b	0x4ca190
00000000004ca178	b	0x4ca188
00000000004ca17c	b	0x4ca188
00000000004ca180	b	0x4ca188
00000000004ca184	b	0x4ca188
00000000004ca188	mov	x20, x0
00000000004ca18c	b	0x4ca19c
00000000004ca190	mov	x20, x0
00000000004ca194	add	x0, sp, #0x28
00000000004ca198	bl	__ZN5ccSetD1Ev
00000000004ca19c	ldur	x0, [x29, #-0x70]
00000000004ca1a0	cbz	x0, 0x4ca1ac
00000000004ca1a4	stur	x0, [x29, #-0x68]
00000000004ca1a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004ca1ac	mov	x0, x19
00000000004ca1b0	bl	__ZN5ccSetD1Ev
00000000004ca1b4	mov	x0, x20
00000000004ca1b8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydrideSpiro::GetBridgeheadAtoms(SNHydrideNumberingChoice const*) const`

- **符号原名**：`__ZNK20SNParentHydrideSpiro18GetBridgeheadAtomsEPK24SNHydrideNumberingChoice`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：210 行

```asm
00000000004ca1bc	sub	sp, sp, #0x100
00000000004ca1c0	stp	x28, x27, [sp, #0xa0]
00000000004ca1c4	stp	x26, x25, [sp, #0xb0]
00000000004ca1c8	stp	x24, x23, [sp, #0xc0]
00000000004ca1cc	stp	x22, x21, [sp, #0xd0]
00000000004ca1d0	stp	x20, x19, [sp, #0xe0]
00000000004ca1d4	stp	x29, x30, [sp, #0xf0]
00000000004ca1d8	add	x29, sp, #0xf0
00000000004ca1dc	mov	x19, x8
00000000004ca1e0	cbz	x1, 0x4ca47c
00000000004ca1e4	mov	x21, x0
00000000004ca1e8	str	x1, [sp, #0x10]
00000000004ca1ec	mov	x0, x19
00000000004ca1f0	mov	w1, #-0x1
00000000004ca1f4	bl	__ZN5ccSetC1Ei
00000000004ca1f8	ldr	x9, [x21, #0x7c0]
00000000004ca1fc	ldr	x8, [x21, #0x7b8]
00000000004ca200	cmp	x9, x8
00000000004ca204	b.eq	0x4ca45c
00000000004ca208	mov	x10, #0x0
00000000004ca20c	sub	x9, x29, #0x70
00000000004ca210	add	x22, x9, #0x10
00000000004ca214	mov	x27, #0x7ffffffffffffffc
00000000004ca218	mov	x28, #0x3fffffffffffffff
00000000004ca21c	str	x10, [sp]
00000000004ca220	lsl	x23, x10, #4
00000000004ca224	ldr	x8, [x8, x23]
00000000004ca228	ldr	x9, [x8, #0x258]
00000000004ca22c	add	x8, x8, #0x260
00000000004ca230	cmp	x9, #0x0
00000000004ca234	csel	x24, x8, x9, eq
00000000004ca238	ldr	x8, [x24]
00000000004ca23c	ldr	x8, [x8, #0x1c8]
00000000004ca240	mov	x0, x24
00000000004ca244	blr	x8
00000000004ca248	add	x8, x24, #0x20
00000000004ca24c	ldr	x26, [x24, #0x28]
00000000004ca250	str	x8, [sp, #0x18]
00000000004ca254	cmp	x26, x8
00000000004ca258	b.eq	0x4ca434
00000000004ca25c	str	wzr, [sp, #0xc]
00000000004ca260	stp	xzr, xzr, [x29, #-0x70]
00000000004ca264	stur	xzr, [x29, #-0x60]
00000000004ca268	ldp	x9, x8, [x26, #0x18]
00000000004ca26c	sub	x8, x8, x9
00000000004ca270	asr	x1, x8, #2
00000000004ca274	sub	x0, x29, #0x70
00000000004ca278	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE7reserveEm
00000000004ca27c	ldr	x24, [x26, #0x18]
00000000004ca280	ldr	x8, [x26, #0x20]
00000000004ca284	cmp	x24, x8
00000000004ca288	b.eq	0x4ca348
00000000004ca28c	ldr	x8, [x21, #0x7b8]
00000000004ca290	ldr	x0, [x8, x23]
00000000004ca294	ldr	x8, [x0]
00000000004ca298	ldr	x8, [x8, #0x58]
00000000004ca29c	mov	x1, x24
00000000004ca2a0	blr	x8
00000000004ca2a4	mov	x25, x0
00000000004ca2a8	ldp	x9, x8, [x29, #-0x68]
00000000004ca2ac	cmp	x9, x8
00000000004ca2b0	b.hs	0x4ca2c0
00000000004ca2b4	str	w25, [x9], #0x4
00000000004ca2b8	stur	x9, [x29, #-0x68]
00000000004ca2bc	b	0x4ca340
00000000004ca2c0	ldur	x0, [x29, #-0x70]
00000000004ca2c4	sub	x10, x9, x0
00000000004ca2c8	asr	x20, x10, #2
00000000004ca2cc	add	x10, x20, #0x1
00000000004ca2d0	lsr	x11, x10, #62
00000000004ca2d4	cbnz	x11, 0x4ca4a8
00000000004ca2d8	sub	x8, x8, x0
00000000004ca2dc	asr	x11, x8, #1
00000000004ca2e0	cmp	x11, x10
00000000004ca2e4	csel	x10, x11, x10, hi
00000000004ca2e8	cmp	x8, x27
00000000004ca2ec	csel	x1, x10, x28, lo
00000000004ca2f0	cbz	x1, 0x4ca308
00000000004ca2f4	mov	x0, x22
00000000004ca2f8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000004ca2fc	mov	x8, x0
00000000004ca300	ldp	x0, x9, [x29, #-0x70]
00000000004ca304	b	0x4ca30c
00000000004ca308	mov	x8, #0x0
00000000004ca30c	add	x10, x8, x20, lsl #2
00000000004ca310	mov	x11, x10
00000000004ca314	str	w25, [x11], #0x4
00000000004ca318	cmp	x9, x0
00000000004ca31c	b.eq	0x4ca32c
00000000004ca320	ldr	w12, [x9, #-0x4]!
00000000004ca324	str	w12, [x10, #-0x4]!
00000000004ca328	b	0x4ca318
00000000004ca32c	add	x8, x8, x1, lsl #2
00000000004ca330	stp	x10, x11, [x29, #-0x70]
00000000004ca334	stur	x8, [x29, #-0x60]
00000000004ca338	cbz	x0, 0x4ca340
00000000004ca33c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004ca340	add	x24, x24, #0x4
00000000004ca344	b	0x4ca280
00000000004ca348	ldr	x20, [sp, #0x10]
00000000004ca34c	ldp	x0, x1, [x20, #0x8]
00000000004ca350	ldp	x2, x3, [x29, #-0x70]
00000000004ca354	add	x4, sp, #0x28
00000000004ca358	add	x5, sp, #0x20
00000000004ca35c	add	x6, sp, #0x20
00000000004ca360	mov	x7, #0x0
00000000004ca364	bl	__ZNSt3__113__search_implB8ue170006INS_11__wrap_iterIPKiEES4_NS1_IPiEES6_NS_10__equal_toENS_10__identityES8_EENS_4pairIT_SA_EESA_T0_T1_T2_RT3_RT4_RT5_PNS_9enable_ifIXaasr37__has_random_access_iterator_categoryISA_EE5valuesr37__has_random_access_iterator_categoryISD_EE5valueEvE4typeE
00000000004ca368	mov	x24, x0
00000000004ca36c	ldr	x25, [x20, #0x10]
00000000004ca370	cmp	x25, x0
00000000004ca374	b.eq	0x4ca404
00000000004ca378	add	x1, x26, #0x10
00000000004ca37c	ldr	x8, [x21, #0x7b8]
00000000004ca380	ldr	x8, [x8, x23]
00000000004ca384	ldr	x9, [x8, #0x258]
00000000004ca388	add	x8, x8, #0x260
00000000004ca38c	cmp	x9, #0x0
00000000004ca390	csel	x0, x8, x9, eq
00000000004ca394	ldr	x8, [x0]
00000000004ca398	ldr	x9, [x8, #0x120]
00000000004ca39c	add	x8, sp, #0x28
00000000004ca3a0	blr	x9
00000000004ca3a4	add	x0, sp, #0x28
00000000004ca3a8	mov	w1, #-0x1
00000000004ca3ac	bl	__ZNK5ccSet7NextMemEi
00000000004ca3b0	str	w0, [sp, #0x20]
00000000004ca3b4	cmn	w0, #0x1
00000000004ca3b8	b.eq	0x4ca3f4
00000000004ca3bc	ldr	x8, [x21, #0x7b8]
00000000004ca3c0	ldr	x0, [x8, x23]
00000000004ca3c4	ldr	x8, [x0]
00000000004ca3c8	ldr	x8, [x8, #0x58]
00000000004ca3cc	add	x1, sp, #0x20
00000000004ca3d0	blr	x8
00000000004ca3d4	mov	x1, x0
00000000004ca3d8	mov	x0, x19
00000000004ca3dc	mov	w2, #0x1
00000000004ca3e0	bl	__ZN5ccSet6SetMemEib
00000000004ca3e4	ldr	w1, [sp, #0x20]
00000000004ca3e8	add	x0, sp, #0x28
00000000004ca3ec	bl	__ZNK5ccSet7NextMemEi
00000000004ca3f0	b	0x4ca3b0
00000000004ca3f4	add	x0, sp, #0x28
00000000004ca3f8	bl	__ZN5ccSetD1Ev
00000000004ca3fc	mov	w8, #0x1
00000000004ca400	str	w8, [sp, #0xc]
00000000004ca404	ldur	x0, [x29, #-0x70]
00000000004ca408	cbz	x0, 0x4ca414
00000000004ca40c	stur	x0, [x29, #-0x68]
00000000004ca410	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004ca414	cmp	x25, x24
00000000004ca418	b.ne	0x4ca42c
00000000004ca41c	ldr	x26, [x26, #0x8]
00000000004ca420	ldr	x8, [sp, #0x18]
00000000004ca424	cmp	x26, x8
00000000004ca428	b.ne	0x4ca260
00000000004ca42c	ldr	w8, [sp, #0xc]
00000000004ca430	tbnz	w8, #0x0, 0x4ca440
00000000004ca434	adrp	x0, 1120 ; 0x92a000
00000000004ca438	add	x0, x0, #0xd64 ; literal pool for: "Spiro problems"
00000000004ca43c	bl	__Z16ThrowSNExceptionPKc
00000000004ca440	ldr	x10, [sp]
00000000004ca444	add	x10, x10, #0x1
00000000004ca448	ldr	x9, [x21, #0x7c0]
00000000004ca44c	ldr	x8, [x21, #0x7b8]
00000000004ca450	sub	x9, x9, x8
00000000004ca454	cmp	x10, x9, asr #4
00000000004ca458	b.lo	0x4ca21c
00000000004ca45c	ldp	x29, x30, [sp, #0xf0]
00000000004ca460	ldp	x20, x19, [sp, #0xe0]
00000000004ca464	ldp	x22, x21, [sp, #0xd0]
00000000004ca468	ldp	x24, x23, [sp, #0xc0]
00000000004ca46c	ldp	x26, x25, [sp, #0xb0]
00000000004ca470	ldp	x28, x27, [sp, #0xa0]
00000000004ca474	add	sp, sp, #0x100
00000000004ca478	ret
00000000004ca47c	adrp	x1, 1323 ; 0x9f5000
00000000004ca480	add	x1, x1, #0xca0
00000000004ca484	mov	x0, x19
00000000004ca488	ldp	x29, x30, [sp, #0xf0]
00000000004ca48c	ldp	x20, x19, [sp, #0xe0]
00000000004ca490	ldp	x22, x21, [sp, #0xd0]
00000000004ca494	ldp	x24, x23, [sp, #0xc0]
00000000004ca498	ldp	x26, x25, [sp, #0xb0]
00000000004ca49c	ldp	x28, x27, [sp, #0xa0]
00000000004ca4a0	add	sp, sp, #0x100
00000000004ca4a4	b	__ZN5ccSetC1ERKS_
00000000004ca4a8	sub	x0, x29, #0x70
00000000004ca4ac	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
00000000004ca4b0	brk	#0x1
00000000004ca4b4	mov	x20, x0
00000000004ca4b8	b	0x4ca4f4
00000000004ca4bc	b	0x4ca4d8
00000000004ca4c0	b	0x4ca4d0
00000000004ca4c4	b	0x4ca4d0
00000000004ca4c8	b	0x4ca4d0
00000000004ca4cc	b	0x4ca4d0
00000000004ca4d0	mov	x20, x0
00000000004ca4d4	b	0x4ca4e4
00000000004ca4d8	mov	x20, x0
00000000004ca4dc	add	x0, sp, #0x28
00000000004ca4e0	bl	__ZN5ccSetD1Ev
00000000004ca4e4	ldur	x0, [x29, #-0x70]
00000000004ca4e8	cbz	x0, 0x4ca4f4
00000000004ca4ec	stur	x0, [x29, #-0x68]
00000000004ca4f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004ca4f4	mov	x0, x19
00000000004ca4f8	bl	__ZN5ccSetD1Ev
00000000004ca4fc	mov	x0, x20
00000000004ca500	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydrideSpiro::GetFusionAtoms(SNHydrideNumberingChoice const*) const`

- **符号原名**：`__ZNK20SNParentHydrideSpiro14GetFusionAtomsEPK24SNHydrideNumberingChoice`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：210 行

```asm
00000000004ca504	sub	sp, sp, #0x100
00000000004ca508	stp	x28, x27, [sp, #0xa0]
00000000004ca50c	stp	x26, x25, [sp, #0xb0]
00000000004ca510	stp	x24, x23, [sp, #0xc0]
00000000004ca514	stp	x22, x21, [sp, #0xd0]
00000000004ca518	stp	x20, x19, [sp, #0xe0]
00000000004ca51c	stp	x29, x30, [sp, #0xf0]
00000000004ca520	add	x29, sp, #0xf0
00000000004ca524	mov	x19, x8
00000000004ca528	cbz	x1, 0x4ca7c4
00000000004ca52c	mov	x21, x0
00000000004ca530	str	x1, [sp, #0x10]
00000000004ca534	mov	x0, x19
00000000004ca538	mov	w1, #-0x1
00000000004ca53c	bl	__ZN5ccSetC1Ei
00000000004ca540	ldr	x9, [x21, #0x7c0]
00000000004ca544	ldr	x8, [x21, #0x7b8]
00000000004ca548	cmp	x9, x8
00000000004ca54c	b.eq	0x4ca7a4
00000000004ca550	mov	x10, #0x0
00000000004ca554	sub	x9, x29, #0x70
00000000004ca558	add	x22, x9, #0x10
00000000004ca55c	mov	x27, #0x7ffffffffffffffc
00000000004ca560	mov	x28, #0x3fffffffffffffff
00000000004ca564	str	x10, [sp]
00000000004ca568	lsl	x23, x10, #4
00000000004ca56c	ldr	x8, [x8, x23]
00000000004ca570	ldr	x9, [x8, #0x258]
00000000004ca574	add	x8, x8, #0x260
00000000004ca578	cmp	x9, #0x0
00000000004ca57c	csel	x24, x8, x9, eq
00000000004ca580	ldr	x8, [x24]
00000000004ca584	ldr	x8, [x8, #0x1c8]
00000000004ca588	mov	x0, x24
00000000004ca58c	blr	x8
00000000004ca590	add	x8, x24, #0x20
00000000004ca594	ldr	x26, [x24, #0x28]
00000000004ca598	str	x8, [sp, #0x18]
00000000004ca59c	cmp	x26, x8
00000000004ca5a0	b.eq	0x4ca77c
00000000004ca5a4	str	wzr, [sp, #0xc]
00000000004ca5a8	stp	xzr, xzr, [x29, #-0x70]
00000000004ca5ac	stur	xzr, [x29, #-0x60]
00000000004ca5b0	ldp	x9, x8, [x26, #0x18]
00000000004ca5b4	sub	x8, x8, x9
00000000004ca5b8	asr	x1, x8, #2
00000000004ca5bc	sub	x0, x29, #0x70
00000000004ca5c0	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE7reserveEm
00000000004ca5c4	ldr	x24, [x26, #0x18]
00000000004ca5c8	ldr	x8, [x26, #0x20]
00000000004ca5cc	cmp	x24, x8
00000000004ca5d0	b.eq	0x4ca690
00000000004ca5d4	ldr	x8, [x21, #0x7b8]
00000000004ca5d8	ldr	x0, [x8, x23]
00000000004ca5dc	ldr	x8, [x0]
00000000004ca5e0	ldr	x8, [x8, #0x58]
00000000004ca5e4	mov	x1, x24
00000000004ca5e8	blr	x8
00000000004ca5ec	mov	x25, x0
00000000004ca5f0	ldp	x9, x8, [x29, #-0x68]
00000000004ca5f4	cmp	x9, x8
00000000004ca5f8	b.hs	0x4ca608
00000000004ca5fc	str	w25, [x9], #0x4
00000000004ca600	stur	x9, [x29, #-0x68]
00000000004ca604	b	0x4ca688
00000000004ca608	ldur	x0, [x29, #-0x70]
00000000004ca60c	sub	x10, x9, x0
00000000004ca610	asr	x20, x10, #2
00000000004ca614	add	x10, x20, #0x1
00000000004ca618	lsr	x11, x10, #62
00000000004ca61c	cbnz	x11, 0x4ca7f0
00000000004ca620	sub	x8, x8, x0
00000000004ca624	asr	x11, x8, #1
00000000004ca628	cmp	x11, x10
00000000004ca62c	csel	x10, x11, x10, hi
00000000004ca630	cmp	x8, x27
00000000004ca634	csel	x1, x10, x28, lo
00000000004ca638	cbz	x1, 0x4ca650
00000000004ca63c	mov	x0, x22
00000000004ca640	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000004ca644	mov	x8, x0
00000000004ca648	ldp	x0, x9, [x29, #-0x70]
00000000004ca64c	b	0x4ca654
00000000004ca650	mov	x8, #0x0
00000000004ca654	add	x10, x8, x20, lsl #2
00000000004ca658	mov	x11, x10
00000000004ca65c	str	w25, [x11], #0x4
00000000004ca660	cmp	x9, x0
00000000004ca664	b.eq	0x4ca674
00000000004ca668	ldr	w12, [x9, #-0x4]!
00000000004ca66c	str	w12, [x10, #-0x4]!
00000000004ca670	b	0x4ca660
00000000004ca674	add	x8, x8, x1, lsl #2
00000000004ca678	stp	x10, x11, [x29, #-0x70]
00000000004ca67c	stur	x8, [x29, #-0x60]
00000000004ca680	cbz	x0, 0x4ca688
00000000004ca684	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004ca688	add	x24, x24, #0x4
00000000004ca68c	b	0x4ca5c8
00000000004ca690	ldr	x20, [sp, #0x10]
00000000004ca694	ldp	x0, x1, [x20, #0x8]
00000000004ca698	ldp	x2, x3, [x29, #-0x70]
00000000004ca69c	add	x4, sp, #0x28
00000000004ca6a0	add	x5, sp, #0x20
00000000004ca6a4	add	x6, sp, #0x20
00000000004ca6a8	mov	x7, #0x0
00000000004ca6ac	bl	__ZNSt3__113__search_implB8ue170006INS_11__wrap_iterIPKiEES4_NS1_IPiEES6_NS_10__equal_toENS_10__identityES8_EENS_4pairIT_SA_EESA_T0_T1_T2_RT3_RT4_RT5_PNS_9enable_ifIXaasr37__has_random_access_iterator_categoryISA_EE5valuesr37__has_random_access_iterator_categoryISD_EE5valueEvE4typeE
00000000004ca6b0	mov	x24, x0
00000000004ca6b4	ldr	x25, [x20, #0x10]
00000000004ca6b8	cmp	x25, x0
00000000004ca6bc	b.eq	0x4ca74c
00000000004ca6c0	add	x1, x26, #0x10
00000000004ca6c4	ldr	x8, [x21, #0x7b8]
00000000004ca6c8	ldr	x8, [x8, x23]
00000000004ca6cc	ldr	x9, [x8, #0x258]
00000000004ca6d0	add	x8, x8, #0x260
00000000004ca6d4	cmp	x9, #0x0
00000000004ca6d8	csel	x0, x8, x9, eq
00000000004ca6dc	ldr	x8, [x0]
00000000004ca6e0	ldr	x9, [x8, #0x128]
00000000004ca6e4	add	x8, sp, #0x28
00000000004ca6e8	blr	x9
00000000004ca6ec	add	x0, sp, #0x28
00000000004ca6f0	mov	w1, #-0x1
00000000004ca6f4	bl	__ZNK5ccSet7NextMemEi
00000000004ca6f8	str	w0, [sp, #0x20]
00000000004ca6fc	cmn	w0, #0x1
00000000004ca700	b.eq	0x4ca73c
00000000004ca704	ldr	x8, [x21, #0x7b8]
00000000004ca708	ldr	x0, [x8, x23]
00000000004ca70c	ldr	x8, [x0]
00000000004ca710	ldr	x8, [x8, #0x58]
00000000004ca714	add	x1, sp, #0x20
00000000004ca718	blr	x8
00000000004ca71c	mov	x1, x0
00000000004ca720	mov	x0, x19
00000000004ca724	mov	w2, #0x1
00000000004ca728	bl	__ZN5ccSet6SetMemEib
00000000004ca72c	ldr	w1, [sp, #0x20]
00000000004ca730	add	x0, sp, #0x28
00000000004ca734	bl	__ZNK5ccSet7NextMemEi
00000000004ca738	b	0x4ca6f8
00000000004ca73c	add	x0, sp, #0x28
00000000004ca740	bl	__ZN5ccSetD1Ev
00000000004ca744	mov	w8, #0x1
00000000004ca748	str	w8, [sp, #0xc]
00000000004ca74c	ldur	x0, [x29, #-0x70]
00000000004ca750	cbz	x0, 0x4ca75c
00000000004ca754	stur	x0, [x29, #-0x68]
00000000004ca758	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004ca75c	cmp	x25, x24
00000000004ca760	b.ne	0x4ca774
00000000004ca764	ldr	x26, [x26, #0x8]
00000000004ca768	ldr	x8, [sp, #0x18]
00000000004ca76c	cmp	x26, x8
00000000004ca770	b.ne	0x4ca5a8
00000000004ca774	ldr	w8, [sp, #0xc]
00000000004ca778	tbnz	w8, #0x0, 0x4ca788
00000000004ca77c	adrp	x0, 1120 ; 0x92a000
00000000004ca780	add	x0, x0, #0xd64 ; literal pool for: "Spiro problems"
00000000004ca784	bl	__Z16ThrowSNExceptionPKc
00000000004ca788	ldr	x10, [sp]
00000000004ca78c	add	x10, x10, #0x1
00000000004ca790	ldr	x9, [x21, #0x7c0]
00000000004ca794	ldr	x8, [x21, #0x7b8]
00000000004ca798	sub	x9, x9, x8
00000000004ca79c	cmp	x10, x9, asr #4
00000000004ca7a0	b.lo	0x4ca564
00000000004ca7a4	ldp	x29, x30, [sp, #0xf0]
00000000004ca7a8	ldp	x20, x19, [sp, #0xe0]
00000000004ca7ac	ldp	x22, x21, [sp, #0xd0]
00000000004ca7b0	ldp	x24, x23, [sp, #0xc0]
00000000004ca7b4	ldp	x26, x25, [sp, #0xb0]
00000000004ca7b8	ldp	x28, x27, [sp, #0xa0]
00000000004ca7bc	add	sp, sp, #0x100
00000000004ca7c0	ret
00000000004ca7c4	adrp	x1, 1323 ; 0x9f5000
00000000004ca7c8	add	x1, x1, #0xca0
00000000004ca7cc	mov	x0, x19
00000000004ca7d0	ldp	x29, x30, [sp, #0xf0]
00000000004ca7d4	ldp	x20, x19, [sp, #0xe0]
00000000004ca7d8	ldp	x22, x21, [sp, #0xd0]
00000000004ca7dc	ldp	x24, x23, [sp, #0xc0]
00000000004ca7e0	ldp	x26, x25, [sp, #0xb0]
00000000004ca7e4	ldp	x28, x27, [sp, #0xa0]
00000000004ca7e8	add	sp, sp, #0x100
00000000004ca7ec	b	__ZN5ccSetC1ERKS_
00000000004ca7f0	sub	x0, x29, #0x70
00000000004ca7f4	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
00000000004ca7f8	brk	#0x1
00000000004ca7fc	mov	x20, x0
00000000004ca800	b	0x4ca83c
00000000004ca804	b	0x4ca820
00000000004ca808	b	0x4ca818
00000000004ca80c	b	0x4ca818
00000000004ca810	b	0x4ca818
00000000004ca814	b	0x4ca818
00000000004ca818	mov	x20, x0
00000000004ca81c	b	0x4ca82c
00000000004ca820	mov	x20, x0
00000000004ca824	add	x0, sp, #0x28
00000000004ca828	bl	__ZN5ccSetD1Ev
00000000004ca82c	ldur	x0, [x29, #-0x70]
00000000004ca830	cbz	x0, 0x4ca83c
00000000004ca834	stur	x0, [x29, #-0x68]
00000000004ca838	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004ca83c	mov	x0, x19
00000000004ca840	bl	__ZN5ccSetD1Ev
00000000004ca844	mov	x0, x20
00000000004ca848	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydrideSpiro::GetInteriorAtoms(SNHydrideNumberingChoice const*) const`

- **符号原名**：`__ZNK20SNParentHydrideSpiro16GetInteriorAtomsEPK24SNHydrideNumberingChoice`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：210 行

```asm
00000000004ca84c	sub	sp, sp, #0x100
00000000004ca850	stp	x28, x27, [sp, #0xa0]
00000000004ca854	stp	x26, x25, [sp, #0xb0]
00000000004ca858	stp	x24, x23, [sp, #0xc0]
00000000004ca85c	stp	x22, x21, [sp, #0xd0]
00000000004ca860	stp	x20, x19, [sp, #0xe0]
00000000004ca864	stp	x29, x30, [sp, #0xf0]
00000000004ca868	add	x29, sp, #0xf0
00000000004ca86c	mov	x19, x8
00000000004ca870	cbz	x1, 0x4cab0c
00000000004ca874	mov	x21, x0
00000000004ca878	str	x1, [sp, #0x10]
00000000004ca87c	mov	x0, x19
00000000004ca880	mov	w1, #-0x1
00000000004ca884	bl	__ZN5ccSetC1Ei
00000000004ca888	ldr	x9, [x21, #0x7c0]
00000000004ca88c	ldr	x8, [x21, #0x7b8]
00000000004ca890	cmp	x9, x8
00000000004ca894	b.eq	0x4caaec
00000000004ca898	mov	x10, #0x0
00000000004ca89c	sub	x9, x29, #0x70
00000000004ca8a0	add	x22, x9, #0x10
00000000004ca8a4	mov	x27, #0x7ffffffffffffffc
00000000004ca8a8	mov	x28, #0x3fffffffffffffff
00000000004ca8ac	str	x10, [sp]
00000000004ca8b0	lsl	x23, x10, #4
00000000004ca8b4	ldr	x8, [x8, x23]
00000000004ca8b8	ldr	x9, [x8, #0x258]
00000000004ca8bc	add	x8, x8, #0x260
00000000004ca8c0	cmp	x9, #0x0
00000000004ca8c4	csel	x24, x8, x9, eq
00000000004ca8c8	ldr	x8, [x24]
00000000004ca8cc	ldr	x8, [x8, #0x1c8]
00000000004ca8d0	mov	x0, x24
00000000004ca8d4	blr	x8
00000000004ca8d8	add	x8, x24, #0x20
00000000004ca8dc	ldr	x26, [x24, #0x28]
00000000004ca8e0	str	x8, [sp, #0x18]
00000000004ca8e4	cmp	x26, x8
00000000004ca8e8	b.eq	0x4caac4
00000000004ca8ec	str	wzr, [sp, #0xc]
00000000004ca8f0	stp	xzr, xzr, [x29, #-0x70]
00000000004ca8f4	stur	xzr, [x29, #-0x60]
00000000004ca8f8	ldp	x9, x8, [x26, #0x18]
00000000004ca8fc	sub	x8, x8, x9
00000000004ca900	asr	x1, x8, #2
00000000004ca904	sub	x0, x29, #0x70
00000000004ca908	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE7reserveEm
00000000004ca90c	ldr	x24, [x26, #0x18]
00000000004ca910	ldr	x8, [x26, #0x20]
00000000004ca914	cmp	x24, x8
00000000004ca918	b.eq	0x4ca9d8
00000000004ca91c	ldr	x8, [x21, #0x7b8]
00000000004ca920	ldr	x0, [x8, x23]
00000000004ca924	ldr	x8, [x0]
00000000004ca928	ldr	x8, [x8, #0x58]
00000000004ca92c	mov	x1, x24
00000000004ca930	blr	x8
00000000004ca934	mov	x25, x0
00000000004ca938	ldp	x9, x8, [x29, #-0x68]
00000000004ca93c	cmp	x9, x8
00000000004ca940	b.hs	0x4ca950
00000000004ca944	str	w25, [x9], #0x4
00000000004ca948	stur	x9, [x29, #-0x68]
00000000004ca94c	b	0x4ca9d0
00000000004ca950	ldur	x0, [x29, #-0x70]
00000000004ca954	sub	x10, x9, x0
00000000004ca958	asr	x20, x10, #2
00000000004ca95c	add	x10, x20, #0x1
00000000004ca960	lsr	x11, x10, #62
00000000004ca964	cbnz	x11, 0x4cab38
00000000004ca968	sub	x8, x8, x0
00000000004ca96c	asr	x11, x8, #1
00000000004ca970	cmp	x11, x10
00000000004ca974	csel	x10, x11, x10, hi
00000000004ca978	cmp	x8, x27
00000000004ca97c	csel	x1, x10, x28, lo
00000000004ca980	cbz	x1, 0x4ca998
00000000004ca984	mov	x0, x22
00000000004ca988	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000004ca98c	mov	x8, x0
00000000004ca990	ldp	x0, x9, [x29, #-0x70]
00000000004ca994	b	0x4ca99c
00000000004ca998	mov	x8, #0x0
00000000004ca99c	add	x10, x8, x20, lsl #2
00000000004ca9a0	mov	x11, x10
00000000004ca9a4	str	w25, [x11], #0x4
00000000004ca9a8	cmp	x9, x0
00000000004ca9ac	b.eq	0x4ca9bc
00000000004ca9b0	ldr	w12, [x9, #-0x4]!
00000000004ca9b4	str	w12, [x10, #-0x4]!
00000000004ca9b8	b	0x4ca9a8
00000000004ca9bc	add	x8, x8, x1, lsl #2
00000000004ca9c0	stp	x10, x11, [x29, #-0x70]
00000000004ca9c4	stur	x8, [x29, #-0x60]
00000000004ca9c8	cbz	x0, 0x4ca9d0
00000000004ca9cc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004ca9d0	add	x24, x24, #0x4
00000000004ca9d4	b	0x4ca910
00000000004ca9d8	ldr	x20, [sp, #0x10]
00000000004ca9dc	ldp	x0, x1, [x20, #0x8]
00000000004ca9e0	ldp	x2, x3, [x29, #-0x70]
00000000004ca9e4	add	x4, sp, #0x28
00000000004ca9e8	add	x5, sp, #0x20
00000000004ca9ec	add	x6, sp, #0x20
00000000004ca9f0	mov	x7, #0x0
00000000004ca9f4	bl	__ZNSt3__113__search_implB8ue170006INS_11__wrap_iterIPKiEES4_NS1_IPiEES6_NS_10__equal_toENS_10__identityES8_EENS_4pairIT_SA_EESA_T0_T1_T2_RT3_RT4_RT5_PNS_9enable_ifIXaasr37__has_random_access_iterator_categoryISA_EE5valuesr37__has_random_access_iterator_categoryISD_EE5valueEvE4typeE
00000000004ca9f8	mov	x24, x0
00000000004ca9fc	ldr	x25, [x20, #0x10]
00000000004caa00	cmp	x25, x0
00000000004caa04	b.eq	0x4caa94
00000000004caa08	add	x1, x26, #0x10
00000000004caa0c	ldr	x8, [x21, #0x7b8]
00000000004caa10	ldr	x8, [x8, x23]
00000000004caa14	ldr	x9, [x8, #0x258]
00000000004caa18	add	x8, x8, #0x260
00000000004caa1c	cmp	x9, #0x0
00000000004caa20	csel	x0, x8, x9, eq
00000000004caa24	ldr	x8, [x0]
00000000004caa28	ldr	x9, [x8, #0x130]
00000000004caa2c	add	x8, sp, #0x28
00000000004caa30	blr	x9
00000000004caa34	add	x0, sp, #0x28
00000000004caa38	mov	w1, #-0x1
00000000004caa3c	bl	__ZNK5ccSet7NextMemEi
00000000004caa40	str	w0, [sp, #0x20]
00000000004caa44	cmn	w0, #0x1
00000000004caa48	b.eq	0x4caa84
00000000004caa4c	ldr	x8, [x21, #0x7b8]
00000000004caa50	ldr	x0, [x8, x23]
00000000004caa54	ldr	x8, [x0]
00000000004caa58	ldr	x8, [x8, #0x58]
00000000004caa5c	add	x1, sp, #0x20
00000000004caa60	blr	x8
00000000004caa64	mov	x1, x0
00000000004caa68	mov	x0, x19
00000000004caa6c	mov	w2, #0x1
00000000004caa70	bl	__ZN5ccSet6SetMemEib
00000000004caa74	ldr	w1, [sp, #0x20]
00000000004caa78	add	x0, sp, #0x28
00000000004caa7c	bl	__ZNK5ccSet7NextMemEi
00000000004caa80	b	0x4caa40
00000000004caa84	add	x0, sp, #0x28
00000000004caa88	bl	__ZN5ccSetD1Ev
00000000004caa8c	mov	w8, #0x1
00000000004caa90	str	w8, [sp, #0xc]
00000000004caa94	ldur	x0, [x29, #-0x70]
00000000004caa98	cbz	x0, 0x4caaa4
00000000004caa9c	stur	x0, [x29, #-0x68]
00000000004caaa0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004caaa4	cmp	x25, x24
00000000004caaa8	b.ne	0x4caabc
00000000004caaac	ldr	x26, [x26, #0x8]
00000000004caab0	ldr	x8, [sp, #0x18]
00000000004caab4	cmp	x26, x8
00000000004caab8	b.ne	0x4ca8f0
00000000004caabc	ldr	w8, [sp, #0xc]
00000000004caac0	tbnz	w8, #0x0, 0x4caad0
00000000004caac4	adrp	x0, 1120 ; 0x92a000
00000000004caac8	add	x0, x0, #0xd64 ; literal pool for: "Spiro problems"
00000000004caacc	bl	__Z16ThrowSNExceptionPKc
00000000004caad0	ldr	x10, [sp]
00000000004caad4	add	x10, x10, #0x1
00000000004caad8	ldr	x9, [x21, #0x7c0]
00000000004caadc	ldr	x8, [x21, #0x7b8]
00000000004caae0	sub	x9, x9, x8
00000000004caae4	cmp	x10, x9, asr #4
00000000004caae8	b.lo	0x4ca8ac
00000000004caaec	ldp	x29, x30, [sp, #0xf0]
00000000004caaf0	ldp	x20, x19, [sp, #0xe0]
00000000004caaf4	ldp	x22, x21, [sp, #0xd0]
00000000004caaf8	ldp	x24, x23, [sp, #0xc0]
00000000004caafc	ldp	x26, x25, [sp, #0xb0]
00000000004cab00	ldp	x28, x27, [sp, #0xa0]
00000000004cab04	add	sp, sp, #0x100
00000000004cab08	ret
00000000004cab0c	adrp	x1, 1323 ; 0x9f5000
00000000004cab10	add	x1, x1, #0xca0
00000000004cab14	mov	x0, x19
00000000004cab18	ldp	x29, x30, [sp, #0xf0]
00000000004cab1c	ldp	x20, x19, [sp, #0xe0]
00000000004cab20	ldp	x22, x21, [sp, #0xd0]
00000000004cab24	ldp	x24, x23, [sp, #0xc0]
00000000004cab28	ldp	x26, x25, [sp, #0xb0]
00000000004cab2c	ldp	x28, x27, [sp, #0xa0]
00000000004cab30	add	sp, sp, #0x100
00000000004cab34	b	__ZN5ccSetC1ERKS_
00000000004cab38	sub	x0, x29, #0x70
00000000004cab3c	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
00000000004cab40	brk	#0x1
00000000004cab44	mov	x20, x0
00000000004cab48	b	0x4cab84
00000000004cab4c	b	0x4cab68
00000000004cab50	b	0x4cab60
00000000004cab54	b	0x4cab60
00000000004cab58	b	0x4cab60
00000000004cab5c	b	0x4cab60
00000000004cab60	mov	x20, x0
00000000004cab64	b	0x4cab74
00000000004cab68	mov	x20, x0
00000000004cab6c	add	x0, sp, #0x28
00000000004cab70	bl	__ZN5ccSetD1Ev
00000000004cab74	ldur	x0, [x29, #-0x70]
00000000004cab78	cbz	x0, 0x4cab84
00000000004cab7c	stur	x0, [x29, #-0x68]
00000000004cab80	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004cab84	mov	x0, x19
00000000004cab88	bl	__ZN5ccSetD1Ev
00000000004cab8c	mov	x0, x20
00000000004cab90	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydrideSpiro::GetUniqueSpiroSegNamesCount() const`

- **符号原名**：`__ZNK20SNParentHydrideSpiro27GetUniqueSpiroSegNamesCountEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：100 行

```asm
00000000004c9ce4	sub	sp, sp, #0xc0
00000000004c9ce8	stp	x26, x25, [sp, #0x70]
00000000004c9cec	stp	x24, x23, [sp, #0x80]
00000000004c9cf0	stp	x22, x21, [sp, #0x90]
00000000004c9cf4	stp	x20, x19, [sp, #0xa0]
00000000004c9cf8	stp	x29, x30, [sp, #0xb0]
00000000004c9cfc	add	x29, sp, #0xb0
00000000004c9d00	add	x8, sp, #0x48
00000000004c9d04	add	x8, x8, #0x8
00000000004c9d08	stp	xzr, xzr, [sp, #0x50]
00000000004c9d0c	str	x8, [sp, #0x48]
00000000004c9d10	ldr	x24, [x0, #0x7b8]
00000000004c9d14	ldr	x8, [x0, #0x7c0]
00000000004c9d18	cmp	x24, x8
00000000004c9d1c	b.eq	0x4c9de4
00000000004c9d20	mov	x19, x0
00000000004c9d24	adrp	x20, 1102 ; 0x917000
00000000004c9d28	add	x20, x20, #0x84f ; literal pool for: "["
00000000004c9d2c	add	x25, sp, #0x30
00000000004c9d30	adrp	x21, 1243 ; 0x9a4000
00000000004c9d34	ldr	x21, [x21, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004c9d38	adrp	x22, 1102 ; 0x917000
00000000004c9d3c	add	x22, x22, #0x857 ; literal pool for: "]"
00000000004c9d40	ldr	x23, [x24]
00000000004c9d44	add	x0, sp, #0x18
00000000004c9d48	mov	x1, x20
00000000004c9d4c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004c9d50	mov	x0, sp
00000000004c9d54	mov	x1, x22
00000000004c9d58	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004c9d5c	add	x8, sp, #0x30
00000000004c9d60	add	x1, sp, #0x18
00000000004c9d64	mov	x2, sp
00000000004c9d68	mov	x0, x23
00000000004c9d6c	bl	__ZN13SNNamedObject11GetBaseNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000004c9d70	stur	x25, [x29, #-0x48]
00000000004c9d74	add	x0, sp, #0x48
00000000004c9d78	add	x1, sp, #0x30
00000000004c9d7c	sub	x3, x29, #0x48
00000000004c9d80	sub	x4, x29, #0x50
00000000004c9d84	mov	x2, x21
00000000004c9d88	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000004c9d8c	ldr	w8, [x0, #0x38]
00000000004c9d90	add	w8, w8, #0x1
00000000004c9d94	str	w8, [x0, #0x38]
00000000004c9d98	ldrsb	w8, [sp, #0x47]
00000000004c9d9c	tbz	w8, #0x1f, 0x4c9da8
00000000004c9da0	ldr	x0, [sp, #0x30]
00000000004c9da4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004c9da8	ldrsb	w8, [sp, #0x17]
00000000004c9dac	tbz	w8, #0x1f, 0x4c9db8
00000000004c9db0	ldr	x0, [sp]
00000000004c9db4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004c9db8	ldrsb	w8, [sp, #0x2f]
00000000004c9dbc	tbz	w8, #0x1f, 0x4c9dc8
00000000004c9dc0	ldr	x0, [sp, #0x18]
00000000004c9dc4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004c9dc8	add	x24, x24, #0x10
00000000004c9dcc	ldr	x8, [x19, #0x7c0]
00000000004c9dd0	cmp	x24, x8
00000000004c9dd4	b.ne	0x4c9d40
00000000004c9dd8	ldr	w19, [sp, #0x58]
00000000004c9ddc	ldr	x1, [sp, #0x50]
00000000004c9de0	b	0x4c9dec
00000000004c9de4	mov	x1, #0x0
00000000004c9de8	mov	w19, #0x0
00000000004c9dec	add	x0, sp, #0x48
00000000004c9df0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000004c9df4	mov	x0, x19
00000000004c9df8	ldp	x29, x30, [sp, #0xb0]
00000000004c9dfc	ldp	x20, x19, [sp, #0xa0]
00000000004c9e00	ldp	x22, x21, [sp, #0x90]
00000000004c9e04	ldp	x24, x23, [sp, #0x80]
00000000004c9e08	ldp	x26, x25, [sp, #0x70]
00000000004c9e0c	add	sp, sp, #0xc0
00000000004c9e10	ret
00000000004c9e14	mov	x19, x0
00000000004c9e18	ldrsb	w8, [sp, #0x47]
00000000004c9e1c	tbz	w8, #0x1f, 0x4c9e30
00000000004c9e20	ldr	x0, [sp, #0x30]
00000000004c9e24	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004c9e28	b	0x4c9e30
00000000004c9e2c	mov	x19, x0
00000000004c9e30	ldrsb	w8, [sp, #0x17]
00000000004c9e34	tbz	w8, #0x1f, 0x4c9e48
00000000004c9e38	ldr	x0, [sp]
00000000004c9e3c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004c9e40	b	0x4c9e48
00000000004c9e44	mov	x19, x0
00000000004c9e48	ldrsb	w8, [sp, #0x2f]
00000000004c9e4c	tbz	w8, #0x1f, 0x4c9e60
00000000004c9e50	ldr	x0, [sp, #0x18]
00000000004c9e54	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004c9e58	b	0x4c9e60
00000000004c9e5c	mov	x19, x0
00000000004c9e60	ldr	x1, [sp, #0x50]
00000000004c9e64	add	x0, sp, #0x48
00000000004c9e68	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000004c9e6c	mov	x0, x19
00000000004c9e70	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydrideSpiro::SNParentHydrideSpiro(SNNamedObject const*, ccSet const&, molecularBaseType)`

- **符号原名**：`__ZN20SNParentHydrideSpiroC2EPK13SNNamedObjectRK5ccSet17molecularBaseType`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：85 行

```asm
00000000004c5b44	sub	sp, sp, #0xb0
00000000004c5b48	stp	x26, x25, [sp, #0x60]
00000000004c5b4c	stp	x24, x23, [sp, #0x70]
00000000004c5b50	stp	x22, x21, [sp, #0x80]
00000000004c5b54	stp	x20, x19, [sp, #0x90]
00000000004c5b58	stp	x29, x30, [sp, #0xa0]
00000000004c5b5c	add	x29, sp, #0xa0
00000000004c5b60	mov	x23, x1
00000000004c5b64	mov	x19, x0
00000000004c5b68	bl	__ZN19SNParentHydrideRingC2EPK13SNNamedObjectRK5ccSet17molecularBaseType
00000000004c5b6c	adrp	x8, 1285 ; 0x9ca000
00000000004c5b70	add	x8, x8, #0x360
00000000004c5b74	str	x8, [x0]
00000000004c5b78	add	x20, x0, #0x6d8
00000000004c5b7c	mov	x0, x20
00000000004c5b80	mov	w1, #-0x1
00000000004c5b84	bl	__ZN5ccSetC1Ei
00000000004c5b88	add	x21, x19, #0x730
00000000004c5b8c	str	x21, [x19, #0x730]
00000000004c5b90	str	x21, [x19, #0x738]
00000000004c5b94	str	xzr, [x19, #0x740]
00000000004c5b98	add	x24, x19, #0x750
00000000004c5b9c	str	xzr, [x19, #0x758]
00000000004c5ba0	str	xzr, [x19, #0x750]
00000000004c5ba4	add	x22, x19, #0x760
00000000004c5ba8	str	x24, [x19, #0x748]
00000000004c5bac	mov	x0, x22
00000000004c5bb0	mov	w1, #-0x1
00000000004c5bb4	bl	__ZN5ccSetC1Ei
00000000004c5bb8	add	x25, x19, #0x7b8
00000000004c5bbc	str	xzr, [x19, #0x7c8]
00000000004c5bc0	movi.2d	v0, #0000000000000000
00000000004c5bc4	str	q0, [x25]
00000000004c5bc8	mov	x0, x22
00000000004c5bcc	bl	__ZN5ccSet5clearEv
00000000004c5bd0	ldr	x8, [x23]
00000000004c5bd4	ldr	x8, [x8, #0x20]
00000000004c5bd8	mov	x0, x23
00000000004c5bdc	blr	x8
00000000004c5be0	mov	w1, #0x0
00000000004c5be4	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000004c5be8	mov	x1, x0
00000000004c5bec	add	x0, x19, #0x308
00000000004c5bf0	add	x8, sp, #0x8
00000000004c5bf4	bl	__ZNK5ccSetanERKS_
00000000004c5bf8	add	x0, x19, #0xe8
00000000004c5bfc	add	x1, sp, #0x8
00000000004c5c00	bl	__ZN5ccSetaSERKS_
00000000004c5c04	add	x0, sp, #0x8
00000000004c5c08	bl	__ZN5ccSetD1Ev
00000000004c5c0c	mov	x0, x19
00000000004c5c10	ldp	x29, x30, [sp, #0xa0]
00000000004c5c14	ldp	x20, x19, [sp, #0x90]
00000000004c5c18	ldp	x22, x21, [sp, #0x80]
00000000004c5c1c	ldp	x24, x23, [sp, #0x70]
00000000004c5c20	ldp	x26, x25, [sp, #0x60]
00000000004c5c24	add	sp, sp, #0xb0
00000000004c5c28	ret
00000000004c5c2c	mov	x23, x0
00000000004c5c30	add	x0, sp, #0x8
00000000004c5c34	bl	__ZN5ccSetD1Ev
00000000004c5c38	b	0x4c5c54
00000000004c5c3c	b	0x4c5c50
00000000004c5c40	mov	x23, x0
00000000004c5c44	b	0x4c5c6c
00000000004c5c48	mov	x23, x0
00000000004c5c4c	b	0x4c5c88
00000000004c5c50	mov	x23, x0
00000000004c5c54	ldr	x0, [x25]
00000000004c5c58	cbz	x0, 0x4c5c64
00000000004c5c5c	str	x0, [x19, #0x7c0]
00000000004c5c60	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004c5c64	mov	x0, x22
00000000004c5c68	bl	__ZN5ccSetD1Ev
00000000004c5c6c	add	x0, x19, #0x748
00000000004c5c70	ldr	x1, [x24]
00000000004c5c74	bl	__ZNSt3__16__treeINS_12__value_typeINS_6vectorIiNS_9allocatorIiEEEE5ccSetEENS_19__map_value_compareIS5_S7_NS_4lessIS5_EELb1EEENS3_IS7_EEE7destroyEPNS_11__tree_nodeIS7_PvEE
00000000004c5c78	mov	x0, x21
00000000004c5c7c	bl	__ZNSt3__110__list_impI8SNLocantNS_9allocatorIS1_EEE5clearEv
00000000004c5c80	mov	x0, x20
00000000004c5c84	bl	__ZN5ccSetD1Ev
00000000004c5c88	mov	x0, x19
00000000004c5c8c	bl	__ZN19SNParentHydrideRingD2Ev
00000000004c5c90	mov	x0, x23
00000000004c5c94	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydrideSpiro::SNParentHydrideSpiro(SNNamedObject const*, std::__1::vector<std::__1::vector<int, std::__1::allocator<int>>, std::__1::allocator<std::__1::vector<int, std::__1::allocator<int>>>> const&, molecularBaseType)`

- **符号原名**：`__ZN20SNParentHydrideSpiroC2EPK13SNNamedObjectRKNSt3__16vectorINS4_IiNS3_9allocatorIiEEEENS5_IS7_EEEE17molecularBaseType`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：85 行

```asm
00000000004c5c9c	sub	sp, sp, #0xb0
00000000004c5ca0	stp	x26, x25, [sp, #0x60]
00000000004c5ca4	stp	x24, x23, [sp, #0x70]
00000000004c5ca8	stp	x22, x21, [sp, #0x80]
00000000004c5cac	stp	x20, x19, [sp, #0x90]
00000000004c5cb0	stp	x29, x30, [sp, #0xa0]
00000000004c5cb4	add	x29, sp, #0xa0
00000000004c5cb8	mov	x23, x1
00000000004c5cbc	mov	x19, x0
00000000004c5cc0	bl	__ZN19SNParentHydrideRingC2EPK13SNNamedObjectRKNSt3__16vectorINS4_IiNS3_9allocatorIiEEEENS5_IS7_EEEE17molecularBaseType
00000000004c5cc4	adrp	x8, 1285 ; 0x9ca000
00000000004c5cc8	add	x8, x8, #0x360
00000000004c5ccc	str	x8, [x0]
00000000004c5cd0	add	x20, x0, #0x6d8
00000000004c5cd4	mov	x0, x20
00000000004c5cd8	mov	w1, #-0x1
00000000004c5cdc	bl	__ZN5ccSetC1Ei
00000000004c5ce0	add	x21, x19, #0x730
00000000004c5ce4	str	x21, [x19, #0x730]
00000000004c5ce8	str	x21, [x19, #0x738]
00000000004c5cec	str	xzr, [x19, #0x740]
00000000004c5cf0	add	x24, x19, #0x750
00000000004c5cf4	str	xzr, [x19, #0x758]
00000000004c5cf8	str	xzr, [x19, #0x750]
00000000004c5cfc	add	x22, x19, #0x760
00000000004c5d00	str	x24, [x19, #0x748]
00000000004c5d04	mov	x0, x22
00000000004c5d08	mov	w1, #-0x1
00000000004c5d0c	bl	__ZN5ccSetC1Ei
00000000004c5d10	add	x25, x19, #0x7b8
00000000004c5d14	str	xzr, [x19, #0x7c8]
00000000004c5d18	movi.2d	v0, #0000000000000000
00000000004c5d1c	str	q0, [x25]
00000000004c5d20	mov	x0, x22
00000000004c5d24	bl	__ZN5ccSet5clearEv
00000000004c5d28	ldr	x8, [x23]
00000000004c5d2c	ldr	x8, [x8, #0x20]
00000000004c5d30	mov	x0, x23
00000000004c5d34	blr	x8
00000000004c5d38	mov	w1, #0x0
00000000004c5d3c	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000004c5d40	mov	x1, x0
00000000004c5d44	add	x0, x19, #0x308
00000000004c5d48	add	x8, sp, #0x8
00000000004c5d4c	bl	__ZNK5ccSetanERKS_
00000000004c5d50	add	x0, x19, #0xe8
00000000004c5d54	add	x1, sp, #0x8
00000000004c5d58	bl	__ZN5ccSetaSERKS_
00000000004c5d5c	add	x0, sp, #0x8
00000000004c5d60	bl	__ZN5ccSetD1Ev
00000000004c5d64	mov	x0, x19
00000000004c5d68	ldp	x29, x30, [sp, #0xa0]
00000000004c5d6c	ldp	x20, x19, [sp, #0x90]
00000000004c5d70	ldp	x22, x21, [sp, #0x80]
00000000004c5d74	ldp	x24, x23, [sp, #0x70]
00000000004c5d78	ldp	x26, x25, [sp, #0x60]
00000000004c5d7c	add	sp, sp, #0xb0
00000000004c5d80	ret
00000000004c5d84	mov	x23, x0
00000000004c5d88	add	x0, sp, #0x8
00000000004c5d8c	bl	__ZN5ccSetD1Ev
00000000004c5d90	b	0x4c5dac
00000000004c5d94	b	0x4c5da8
00000000004c5d98	mov	x23, x0
00000000004c5d9c	b	0x4c5dc4
00000000004c5da0	mov	x23, x0
00000000004c5da4	b	0x4c5de0
00000000004c5da8	mov	x23, x0
00000000004c5dac	ldr	x0, [x25]
00000000004c5db0	cbz	x0, 0x4c5dbc
00000000004c5db4	str	x0, [x19, #0x7c0]
00000000004c5db8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004c5dbc	mov	x0, x22
00000000004c5dc0	bl	__ZN5ccSetD1Ev
00000000004c5dc4	add	x0, x19, #0x748
00000000004c5dc8	ldr	x1, [x24]
00000000004c5dcc	bl	__ZNSt3__16__treeINS_12__value_typeINS_6vectorIiNS_9allocatorIiEEEE5ccSetEENS_19__map_value_compareIS5_S7_NS_4lessIS5_EELb1EEENS3_IS7_EEE7destroyEPNS_11__tree_nodeIS7_PvEE
00000000004c5dd0	mov	x0, x21
00000000004c5dd4	bl	__ZNSt3__110__list_impI8SNLocantNS_9allocatorIS1_EEE5clearEv
00000000004c5dd8	mov	x0, x20
00000000004c5ddc	bl	__ZN5ccSetD1Ev
00000000004c5de0	mov	x0, x19
00000000004c5de4	bl	__ZN19SNParentHydrideRingD2Ev
00000000004c5de8	mov	x0, x23
00000000004c5dec	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydrideSpiro::GetInteriorAtoms() const`

- **符号原名**：`__ZNK20SNParentHydrideSpiro16GetInteriorAtomsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：67 行

```asm
00000000004c5f20	sub	sp, sp, #0x90
00000000004c5f24	stp	x22, x21, [sp, #0x60]
00000000004c5f28	stp	x20, x19, [sp, #0x70]
00000000004c5f2c	stp	x29, x30, [sp, #0x80]
00000000004c5f30	add	x29, sp, #0x80
00000000004c5f34	add	x19, x0, #0x38
00000000004c5f38	ldr	w8, [x0, #0x88]
00000000004c5f3c	cmn	w8, #0x1
00000000004c5f40	b.ne	0x4c5ffc
00000000004c5f44	mov	x20, x0
00000000004c5f48	ldr	x9, [x0, #0x7c0]
00000000004c5f4c	ldr	x8, [x0, #0x7b8]
00000000004c5f50	cmp	x9, x8
00000000004c5f54	b.eq	0x4c5ffc
00000000004c5f58	mov	x21, #0x0
00000000004c5f5c	lsl	x22, x21, #4
00000000004c5f60	ldr	x8, [x8, x22]
00000000004c5f64	ldr	x9, [x8, #0x258]
00000000004c5f68	add	x8, x8, #0x260
00000000004c5f6c	cmp	x9, #0x0
00000000004c5f70	csel	x0, x8, x9, eq
00000000004c5f74	ldr	x8, [x0]
00000000004c5f78	ldr	x8, [x8, #0x38]
00000000004c5f7c	blr	x8
00000000004c5f80	mov	x1, x0
00000000004c5f84	add	x0, sp, #0x8
00000000004c5f88	bl	__ZN5ccSetC1ERKS_
00000000004c5f8c	add	x0, sp, #0x8
00000000004c5f90	mov	w1, #-0x1
00000000004c5f94	bl	__ZNK5ccSet7NextMemEi
00000000004c5f98	str	w0, [sp, #0x4]
00000000004c5f9c	cmn	w0, #0x1
00000000004c5fa0	b.eq	0x4c5fdc
00000000004c5fa4	ldr	x8, [x20, #0x7b8]
00000000004c5fa8	ldr	x0, [x8, x22]
00000000004c5fac	ldr	x8, [x0]
00000000004c5fb0	ldr	x8, [x8, #0x58]
00000000004c5fb4	add	x1, sp, #0x4
00000000004c5fb8	blr	x8
00000000004c5fbc	mov	x1, x0
00000000004c5fc0	mov	x0, x19
00000000004c5fc4	mov	w2, #0x1
00000000004c5fc8	bl	__ZN5ccSet6SetMemEib
00000000004c5fcc	ldr	w1, [sp, #0x4]
00000000004c5fd0	add	x0, sp, #0x8
00000000004c5fd4	bl	__ZNK5ccSet7NextMemEi
00000000004c5fd8	b	0x4c5f98
00000000004c5fdc	add	x0, sp, #0x8
00000000004c5fe0	bl	__ZN5ccSetD1Ev
00000000004c5fe4	add	x21, x21, #0x1
00000000004c5fe8	ldr	x9, [x20, #0x7c0]
00000000004c5fec	ldr	x8, [x20, #0x7b8]
00000000004c5ff0	sub	x9, x9, x8
00000000004c5ff4	cmp	x21, x9, asr #4
00000000004c5ff8	b.lo	0x4c5f5c
00000000004c5ffc	mov	x0, x19
00000000004c6000	ldp	x29, x30, [sp, #0x80]
00000000004c6004	ldp	x20, x19, [sp, #0x70]
00000000004c6008	ldp	x22, x21, [sp, #0x60]
00000000004c600c	add	sp, sp, #0x90
00000000004c6010	ret
00000000004c6014	b	0x4c6018
00000000004c6018	mov	x19, x0
00000000004c601c	add	x0, sp, #0x8
00000000004c6020	bl	__ZN5ccSetD1Ev
00000000004c6024	mov	x0, x19
00000000004c6028	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydrideSpiro::GetFusionAtoms() const`

- **符号原名**：`__ZNK20SNParentHydrideSpiro14GetFusionAtomsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：67 行

```asm
00000000004c602c	sub	sp, sp, #0x90
00000000004c6030	stp	x22, x21, [sp, #0x60]
00000000004c6034	stp	x20, x19, [sp, #0x70]
00000000004c6038	stp	x29, x30, [sp, #0x80]
00000000004c603c	add	x29, sp, #0x80
00000000004c6040	add	x19, x0, #0x90
00000000004c6044	ldr	w8, [x0, #0xe0]
00000000004c6048	cmn	w8, #0x1
00000000004c604c	b.ne	0x4c6108
00000000004c6050	mov	x20, x0
00000000004c6054	ldr	x9, [x0, #0x7c0]
00000000004c6058	ldr	x8, [x0, #0x7b8]
00000000004c605c	cmp	x9, x8
00000000004c6060	b.eq	0x4c6108
00000000004c6064	mov	x21, #0x0
00000000004c6068	lsl	x22, x21, #4
00000000004c606c	ldr	x8, [x8, x22]
00000000004c6070	ldr	x9, [x8, #0x258]
00000000004c6074	add	x8, x8, #0x260
00000000004c6078	cmp	x9, #0x0
00000000004c607c	csel	x0, x8, x9, eq
00000000004c6080	ldr	x8, [x0]
00000000004c6084	ldr	x8, [x8, #0x110]
00000000004c6088	blr	x8
00000000004c608c	mov	x1, x0
00000000004c6090	add	x0, sp, #0x8
00000000004c6094	bl	__ZN5ccSetC1ERKS_
00000000004c6098	add	x0, sp, #0x8
00000000004c609c	mov	w1, #-0x1
00000000004c60a0	bl	__ZNK5ccSet7NextMemEi
00000000004c60a4	str	w0, [sp, #0x4]
00000000004c60a8	cmn	w0, #0x1
00000000004c60ac	b.eq	0x4c60e8
00000000004c60b0	ldr	x8, [x20, #0x7b8]
00000000004c60b4	ldr	x0, [x8, x22]
00000000004c60b8	ldr	x8, [x0]
00000000004c60bc	ldr	x8, [x8, #0x58]
00000000004c60c0	add	x1, sp, #0x4
00000000004c60c4	blr	x8
00000000004c60c8	mov	x1, x0
00000000004c60cc	mov	x0, x19
00000000004c60d0	mov	w2, #0x1
00000000004c60d4	bl	__ZN5ccSet6SetMemEib
00000000004c60d8	ldr	w1, [sp, #0x4]
00000000004c60dc	add	x0, sp, #0x8
00000000004c60e0	bl	__ZNK5ccSet7NextMemEi
00000000004c60e4	b	0x4c60a4
00000000004c60e8	add	x0, sp, #0x8
00000000004c60ec	bl	__ZN5ccSetD1Ev
00000000004c60f0	add	x21, x21, #0x1
00000000004c60f4	ldr	x9, [x20, #0x7c0]
00000000004c60f8	ldr	x8, [x20, #0x7b8]
00000000004c60fc	sub	x9, x9, x8
00000000004c6100	cmp	x21, x9, asr #4
00000000004c6104	b.lo	0x4c6068
00000000004c6108	mov	x0, x19
00000000004c610c	ldp	x29, x30, [sp, #0x80]
00000000004c6110	ldp	x20, x19, [sp, #0x70]
00000000004c6114	ldp	x22, x21, [sp, #0x60]
00000000004c6118	add	sp, sp, #0x90
00000000004c611c	ret
00000000004c6120	b	0x4c6124
00000000004c6124	mov	x19, x0
00000000004c6128	add	x0, sp, #0x8
00000000004c612c	bl	__ZN5ccSetD1Ev
00000000004c6130	mov	x0, x19
00000000004c6134	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydrideSpiro::GetChainBridgeAtoms() const`

- **符号原名**：`__ZNK20SNParentHydrideSpiro19GetChainBridgeAtomsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：67 行

```asm
00000000004c6138	sub	sp, sp, #0x90
00000000004c613c	stp	x22, x21, [sp, #0x60]
00000000004c6140	stp	x20, x19, [sp, #0x70]
00000000004c6144	stp	x29, x30, [sp, #0x80]
00000000004c6148	add	x29, sp, #0x80
00000000004c614c	add	x19, x0, #0x6d8
00000000004c6150	ldr	w8, [x0, #0x728]
00000000004c6154	cmn	w8, #0x1
00000000004c6158	b.ne	0x4c6214
00000000004c615c	mov	x20, x0
00000000004c6160	ldr	x9, [x0, #0x7c0]
00000000004c6164	ldr	x8, [x0, #0x7b8]
00000000004c6168	cmp	x9, x8
00000000004c616c	b.eq	0x4c6214
00000000004c6170	mov	x21, #0x0
00000000004c6174	lsl	x22, x21, #4
00000000004c6178	ldr	x8, [x8, x22]
00000000004c617c	ldr	x9, [x8, #0x258]
00000000004c6180	add	x8, x8, #0x260
00000000004c6184	cmp	x9, #0x0
00000000004c6188	csel	x0, x8, x9, eq
00000000004c618c	ldr	x8, [x0]
00000000004c6190	ldr	x8, [x8, #0x100]
00000000004c6194	blr	x8
00000000004c6198	mov	x1, x0
00000000004c619c	add	x0, sp, #0x8
00000000004c61a0	bl	__ZN5ccSetC1ERKS_
00000000004c61a4	add	x0, sp, #0x8
00000000004c61a8	mov	w1, #-0x1
00000000004c61ac	bl	__ZNK5ccSet7NextMemEi
00000000004c61b0	str	w0, [sp, #0x4]
00000000004c61b4	cmn	w0, #0x1
00000000004c61b8	b.eq	0x4c61f4
00000000004c61bc	ldr	x8, [x20, #0x7b8]
00000000004c61c0	ldr	x0, [x8, x22]
00000000004c61c4	ldr	x8, [x0]
00000000004c61c8	ldr	x8, [x8, #0x58]
00000000004c61cc	add	x1, sp, #0x4
00000000004c61d0	blr	x8
00000000004c61d4	mov	x1, x0
00000000004c61d8	mov	x0, x19
00000000004c61dc	mov	w2, #0x1
00000000004c61e0	bl	__ZN5ccSet6SetMemEib
00000000004c61e4	ldr	w1, [sp, #0x4]
00000000004c61e8	add	x0, sp, #0x8
00000000004c61ec	bl	__ZNK5ccSet7NextMemEi
00000000004c61f0	b	0x4c61b0
00000000004c61f4	add	x0, sp, #0x8
00000000004c61f8	bl	__ZN5ccSetD1Ev
00000000004c61fc	add	x21, x21, #0x1
00000000004c6200	ldr	x9, [x20, #0x7c0]
00000000004c6204	ldr	x8, [x20, #0x7b8]
00000000004c6208	sub	x9, x9, x8
00000000004c620c	cmp	x21, x9, asr #4
00000000004c6210	b.lo	0x4c6174
00000000004c6214	mov	x0, x19
00000000004c6218	ldp	x29, x30, [sp, #0x80]
00000000004c621c	ldp	x20, x19, [sp, #0x70]
00000000004c6220	ldp	x22, x21, [sp, #0x60]
00000000004c6224	add	sp, sp, #0x90
00000000004c6228	ret
00000000004c622c	b	0x4c6230
00000000004c6230	mov	x19, x0
00000000004c6234	add	x0, sp, #0x8
00000000004c6238	bl	__ZN5ccSetD1Ev
00000000004c623c	mov	x0, x19
00000000004c6240	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydrideSpiro::~SNParentHydrideSpiro()`

- **符号原名**：`__ZN20SNParentHydrideSpiroD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：45 行

```asm
00000000004c5df4	stp	x20, x19, [sp, #-0x20]!
00000000004c5df8	stp	x29, x30, [sp, #0x10]
00000000004c5dfc	add	x29, sp, #0x10
00000000004c5e00	mov	x19, x0
00000000004c5e04	adrp	x8, 1285 ; 0x9ca000
00000000004c5e08	add	x8, x8, #0x360
00000000004c5e0c	str	x8, [x0]
00000000004c5e10	ldrb	w8, [x0, #0x5f2]
00000000004c5e14	cbz	w8, 0x4c5e5c
00000000004c5e18	ldr	x0, [x19, #0x7b8]
00000000004c5e1c	cbz	x0, 0x4c5e28
00000000004c5e20	str	x0, [x19, #0x7c0]
00000000004c5e24	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004c5e28	add	x0, x19, #0x760
00000000004c5e2c	bl	__ZN5ccSetD1Ev
00000000004c5e30	add	x0, x19, #0x748
00000000004c5e34	ldr	x1, [x19, #0x750]
00000000004c5e38	bl	__ZNSt3__16__treeINS_12__value_typeINS_6vectorIiNS_9allocatorIiEEEE5ccSetEENS_19__map_value_compareIS5_S7_NS_4lessIS5_EELb1EEENS3_IS7_EEE7destroyEPNS_11__tree_nodeIS7_PvEE
00000000004c5e3c	add	x0, x19, #0x730
00000000004c5e40	bl	__ZNSt3__110__list_impI8SNLocantNS_9allocatorIS1_EEE5clearEv
00000000004c5e44	add	x0, x19, #0x6d8
00000000004c5e48	bl	__ZN5ccSetD1Ev
00000000004c5e4c	mov	x0, x19
00000000004c5e50	ldp	x29, x30, [sp, #0x10]
00000000004c5e54	ldp	x20, x19, [sp], #0x20
00000000004c5e58	b	__ZN19SNParentHydrideRingD2Ev
00000000004c5e5c	ldr	x20, [x19, #0x7b8]
00000000004c5e60	ldr	x8, [x19, #0x7c0]
00000000004c5e64	cmp	x20, x8
00000000004c5e68	b.eq	0x4c5e18
00000000004c5e6c	ldr	x0, [x20]
00000000004c5e70	cbz	x0, 0x4c5e80
00000000004c5e74	ldr	x8, [x0]
00000000004c5e78	ldr	x8, [x8, #0x8]
00000000004c5e7c	blr	x8
00000000004c5e80	str	xzr, [x20]
00000000004c5e84	ldr	x0, [x20, #0x8]
00000000004c5e88	cbz	x0, 0x4c5e98
00000000004c5e8c	ldr	x8, [x0]
00000000004c5e90	ldr	x8, [x8, #0x8]
00000000004c5e94	blr	x8
00000000004c5e98	str	xzr, [x20, #0x8]
00000000004c5e9c	ldr	x8, [x19, #0x7c0]
00000000004c5ea0	add	x20, x20, #0x10
00000000004c5ea4	b	0x4c5e64
```

### `SNParentHydrideSpiro::MinimizeUnsaturationLocants() const`

- **符号原名**：`__ZNK20SNParentHydrideSpiro27MinimizeUnsaturationLocantsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
00000000004c5ec0	stp	x29, x30, [sp, #-0x10]!
00000000004c5ec4	mov	x29, sp
00000000004c5ec8	ldr	x8, [x0]
00000000004c5ecc	ldr	x8, [x8, #0x110]
00000000004c5ed0	blr	x8
00000000004c5ed4	ldr	w8, [x0, #0x50]
00000000004c5ed8	cmn	w8, #0x1
00000000004c5edc	cset	w0, eq
00000000004c5ee0	ldp	x29, x30, [sp], #0x10
00000000004c5ee4	ret
```

### `SNParentHydrideSpiro::UseIndicatedHydrogenInRingBlock(int const&) const`

- **符号原名**：`__ZNK20SNParentHydrideSpiro31UseIndicatedHydrogenInRingBlockERKi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
00000000004c5efc	ldr	x8, [x0, #0x7b8]
00000000004c5f00	ldr	x9, [x0, #0x7c0]
00000000004c5f04	cmp	x8, x9
00000000004c5f08	b.eq	0x4c5f18
00000000004c5f0c	add	x0, x0, #0x760
00000000004c5f10	ldr	w1, [x1]
00000000004c5f14	b	__ZNK5ccSet5IsMemEi
00000000004c5f18	mov	w0, #0x0
00000000004c5f1c	ret
```

### `SNParentHydrideSpiro::~SNParentHydrideSpiro()`

- **符号原名**：`__ZN20SNParentHydrideSpiroD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000004c5eac	stp	x29, x30, [sp, #-0x10]!
00000000004c5eb0	mov	x29, sp
00000000004c5eb4	bl	__ZN20SNParentHydrideSpiroD2Ev
00000000004c5eb8	ldp	x29, x30, [sp], #0x10
00000000004c5ebc	b	0x889280 ; symbol stub for: __ZdlPv
```

### `SNParentHydrideSpiro::UseIndicatedHydrogen() const`

- **符号原名**：`__ZNK20SNParentHydrideSpiro20UseIndicatedHydrogenEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000004c5ee8	ldr	x8, [x0, #0x7b8]
00000000004c5eec	ldr	x9, [x0, #0x7c0]
00000000004c5ef0	cmp	x8, x9
00000000004c5ef4	cset	w0, ne
00000000004c5ef8	ret
```

