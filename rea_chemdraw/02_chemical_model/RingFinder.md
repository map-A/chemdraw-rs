# 类反汇编规范：`RingFinder`

- **所属子系统**：`02_chemical_model`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：19

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `RingFinder::FindMinimalRings(CDFragment const&)` | 2 | Trivial/Inline |
| `RingFinder::FindRings(CDFragment const&, RingFinder::RingSearchMode)` | 67 | Complex |
| `RingFinder::FindAllRings(CDFragment const&)` | 2 | Trivial/Inline |
| `RingFinder::InitializeWithFragment(CDFragment const&)` | 630 | Complex |
| `RingFinder::Iterate()` | 80 | Complex |
| `RingFinder::ExtractBondRings()` | 82 | Complex |
| `RingFinder::GetRingsForBond(CDBond const*) const` | 45 | Complex |
| `RingFinder::IsBondInRing(CDBond const*) const` | 18 | Medium |
| `RingFinder::IsFusionBondBetweenTwoRings(CDBond const*) const` | 120 | Complex |
| `RingFinder::FindBondIndex(CDBond const*) const` | 13 | Medium |
| `RingFinder::Node::~Node()` | 22 | Medium |
| `RingFinder::FindAtomIndex(CDAtom const*) const` | 13 | Medium |
| `RingFinder::InitializeNode(RingFinder::Node&)` | 68 | Complex |
| `RingFinder::Send(RingFinder::Node&)` | 121 | Complex |
| `RingFinder::Receive(RingFinder::Node&)` | 543 | Complex |
| `RingFinder::SelectCycles()` | 67 | Complex |
| `RingFinder::AddCycle(boost::dynamic_bitset<unsigned long, std::__1::allocator<unsigned long>> const&)` | 3 | Trivial/Inline |
| `RingFinder::ProcessAndValidateCycle(boost::dynamic_bitset<unsigned long, std::__1::allocator<unsigned long>> const&)` | 171 | Complex |
| `RingFinder::PathMessage* std::__1::__uninitialized_allocator_copy_impl[abi:ue170006]<std::__1::allocator<RingFinder::PathMessage>, RingFinder::PathMessage*, RingFinder::PathMessage*, RingFinder::PathMessage*>(std::__1::allocator<RingFinder::PathMessage>&, RingFinder::PathMessage*, RingFinder::PathMessage*, RingFinder::PathMessage*)` | 50 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `RingFinder::InitializeWithFragment(CDFragment const&)`

- **符号原名**：`__ZN10RingFinder22InitializeWithFragmentERK10CDFragment`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：630 行

```asm
000000000038bb20	sub	sp, sp, #0x180
000000000038bb24	stp	x28, x27, [sp, #0x120]
000000000038bb28	stp	x26, x25, [sp, #0x130]
000000000038bb2c	stp	x24, x23, [sp, #0x140]
000000000038bb30	stp	x22, x21, [sp, #0x150]
000000000038bb34	stp	x20, x19, [sp, #0x160]
000000000038bb38	stp	x29, x30, [sp, #0x170]
000000000038bb3c	add	x29, sp, #0x170
000000000038bb40	mov	x21, x1
000000000038bb44	mov	x19, x0
000000000038bb48	str	xzr, [x0, #0x30]
000000000038bb4c	add	x0, x0, #0x60
000000000038bb50	mov	x20, x19
000000000038bb54	ldr	x1, [x20, #0x68]!
000000000038bb58	bl	__ZNSt3__16__treeIN5boost14dynamic_bitsetImNS_9allocatorImEEEENS_4lessIS5_EENS3_IS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000038bb5c	str	x20, [x19, #0x60]
000000000038bb60	str	xzr, [x19, #0x70]
000000000038bb64	str	xzr, [x20]
000000000038bb68	ldr	x8, [x19]
000000000038bb6c	str	x8, [x19, #0x8]
000000000038bb70	mov	x8, x19
000000000038bb74	ldr	x20, [x8, #0x18]!
000000000038bb78	str	x8, [sp, #0x10]
000000000038bb7c	ldr	x22, [x19, #0x20]
000000000038bb80	cmp	x22, x20
000000000038bb84	b.eq	0x38bba4
000000000038bb88	add	x23, x19, #0x28
000000000038bb8c	sub	x22, x22, #0x58
000000000038bb90	mov	x0, x23
000000000038bb94	mov	x1, x22
000000000038bb98	bl	__ZNSt3__19allocatorIN10RingFinder4NodeEE7destroyB8ue170006EPS2_
000000000038bb9c	cmp	x22, x20
000000000038bba0	b.ne	0x38bb8c
000000000038bba4	str	x20, [x19, #0x20]
000000000038bba8	add	x0, x19, #0x78
000000000038bbac	bl	__ZNSt3__16vectorIN5boost14dynamic_bitsetImNS_9allocatorImEEEENS3_IS5_EEE7__clearB8ue170006Ev
000000000038bbb0	add	x8, sp, #0xa8
000000000038bbb4	mov	x0, x21
000000000038bbb8	bl	__ZNK16CDGroupLikeThing8GetAtomsEv
000000000038bbbc	add	x8, sp, #0x90
000000000038bbc0	stp	xzr, xzr, [sp, #0x98]
000000000038bbc4	add	x23, x8, #0x8
000000000038bbc8	str	x23, [sp, #0x90]
000000000038bbcc	add	x20, sp, #0x78
000000000038bbd0	add	x8, sp, #0x78
000000000038bbd4	mov	x0, x21
000000000038bbd8	bl	__ZNK16CDGroupLikeThing8GetBondsEv
000000000038bbdc	ldr	x22, [sp, #0x78]
000000000038bbe0	add	x20, x20, #0x8
000000000038bbe4	cmp	x22, x20
000000000038bbe8	b.eq	0x38bc48
000000000038bbec	ldr	x21, [x22, #0x20]
000000000038bbf0	mov	x0, x21
000000000038bbf4	bl	__ZNK6CDBond14IsHydrogenBondEv
000000000038bbf8	tbnz	w0, #0x0, 0x38bc10
000000000038bbfc	str	x21, [sp, #0x20]
000000000038bc00	add	x0, sp, #0x90
000000000038bc04	add	x1, sp, #0x20
000000000038bc08	add	x2, sp, #0x20
000000000038bc0c	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000038bc10	ldr	x9, [x22, #0x8]
000000000038bc14	cbz	x9, 0x38bc28
000000000038bc18	mov	x8, x9
000000000038bc1c	ldr	x9, [x9]
000000000038bc20	cbnz	x9, 0x38bc18
000000000038bc24	b	0x38bc3c
000000000038bc28	ldr	x8, [x22, #0x10]
000000000038bc2c	ldr	x9, [x8]
000000000038bc30	cmp	x9, x22
000000000038bc34	mov	x22, x8
000000000038bc38	b.ne	0x38bc28
000000000038bc3c	mov	x22, x8
000000000038bc40	cmp	x8, x20
000000000038bc44	b.ne	0x38bbec
000000000038bc48	movi.2d	v0, #0000000000000000
000000000038bc4c	stp	q0, q0, [x29, #-0x80]
000000000038bc50	mov	w8, #0x3f800000
000000000038bc54	stur	w8, [x29, #-0x60]
000000000038bc58	ldr	x26, [sp, #0xa8]
000000000038bc5c	add	x8, sp, #0xa8
000000000038bc60	add	x25, x8, #0x8
000000000038bc64	cmp	x26, x25
000000000038bc68	b.eq	0x38be00
000000000038bc6c	mov	w22, #0x0
000000000038bc70	sub	x24, x29, #0x90
000000000038bc74	adrp	x21, 751 ; 0x67a000
000000000038bc78	ldr	x21, [x21, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000038bc7c	ldr	x8, [x26, #0x20]
000000000038bc80	stur	x8, [x29, #-0x88]
000000000038bc84	sub	x0, x29, #0x80
000000000038bc88	sub	x1, x29, #0x88
000000000038bc8c	bl	__ZNSt3__112__hash_tableINS_17__hash_value_typeIPK6CDAtomiEENS_22__unordered_map_hasherIS4_S5_NS_4hashIS4_EENS_8equal_toIS4_EELb1EEENS_21__unordered_map_equalIS4_S5_SA_S8_Lb1EEENS_9allocatorIS5_EEE4findIS4_EENS_15__hash_iteratorIPNS_11__hash_nodeIS5_PvEEEERKT_
000000000038bc90	cbnz	x0, 0x38bdc4
000000000038bc94	movi.2d	v0, #0000000000000000
000000000038bc98	stp	q0, q0, [sp, #0x30]
000000000038bc9c	str	q0, [sp, #0x20]
000000000038bca0	add	x0, sp, #0x20
000000000038bca4	sub	x1, x29, #0x88
000000000038bca8	bl	__ZNSt3__15dequeIP6CDAtomNS_9allocatorIS2_EEE9push_backERKS2_
000000000038bcac	ldr	x8, [sp, #0x48]
000000000038bcb0	cbz	x8, 0x38bdb8
000000000038bcb4	sub	x8, x8, #0x1
000000000038bcb8	ldr	x9, [sp, #0x40]
000000000038bcbc	ldr	x10, [sp, #0x28]
000000000038bcc0	add	x9, x9, x8
000000000038bcc4	lsr	x11, x9, #6
000000000038bcc8	and	x11, x11, #0x3fffffffffffff8
000000000038bccc	ldr	x10, [x10, x11]
000000000038bcd0	and	x9, x9, #0x1ff
000000000038bcd4	ldr	x9, [x10, x9, lsl #3]
000000000038bcd8	stur	x9, [x29, #-0x90]
000000000038bcdc	str	x8, [sp, #0x48]
000000000038bce0	add	x0, sp, #0x20
000000000038bce4	mov	w1, #0x1
000000000038bce8	bl	__ZNSt3__15dequeIP6CDAtomNS_9allocatorIS2_EEE25__maybe_remove_back_spareB8ue170006Eb
000000000038bcec	sub	x0, x29, #0x80
000000000038bcf0	sub	x1, x29, #0x90
000000000038bcf4	bl	__ZNSt3__112__hash_tableINS_17__hash_value_typeIPK6CDAtomiEENS_22__unordered_map_hasherIS4_S5_NS_4hashIS4_EENS_8equal_toIS4_EELb1EEENS_21__unordered_map_equalIS4_S5_SA_S8_Lb1EEENS_9allocatorIS5_EEE4findIS4_EENS_15__hash_iteratorIPNS_11__hash_nodeIS5_PvEEEERKT_
000000000038bcf8	cbnz	x0, 0x38bcac
000000000038bcfc	ldur	x8, [x29, #-0x90]
000000000038bd00	stur	x8, [x29, #-0xb0]
000000000038bd04	cbz	x8, 0x38bcac
000000000038bd08	add	x0, sp, #0xa8
000000000038bd0c	sub	x1, x29, #0xb0
000000000038bd10	bl	__ZNKSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000038bd14	cmp	x25, x0
000000000038bd18	b.eq	0x38bcac
000000000038bd1c	stur	x24, [x29, #-0xb0]
000000000038bd20	sub	x0, x29, #0x80
000000000038bd24	sub	x1, x29, #0x90
000000000038bd28	sub	x3, x29, #0xb0
000000000038bd2c	sub	x4, x29, #0x98
000000000038bd30	mov	x2, x21
000000000038bd34	bl	__ZNSt3__112__hash_tableINS_17__hash_value_typeIPK6CDAtomiEENS_22__unordered_map_hasherIS4_S5_NS_4hashIS4_EENS_8equal_toIS4_EELb1EEENS_21__unordered_map_equalIS4_S5_SA_S8_Lb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSL_IJEEEEEENS_4pairINS_15__hash_iteratorIPNS_11__hash_nodeIS5_PvEEEEbEERKT_DpOT0_
000000000038bd38	str	w22, [x0, #0x18]
000000000038bd3c	ldur	x0, [x29, #-0x90]
000000000038bd40	bl	__ZNK6CDAtom16GetChemicalBondsEv
000000000038bd44	ldp	x20, x27, [x0]
000000000038bd48	cmp	x20, x27
000000000038bd4c	b.eq	0x38bcac
000000000038bd50	ldr	x8, [x20]
000000000038bd54	ldur	x9, [x29, #-0x90]
000000000038bd58	ldp	x10, x8, [x8, #0xf0]
000000000038bd5c	cmp	x8, x9
000000000038bd60	csel	x11, x10, xzr, eq
000000000038bd64	cmp	x10, x9
000000000038bd68	csel	x8, x8, x11, eq
000000000038bd6c	stur	x8, [x29, #-0x98]
000000000038bd70	sub	x0, x29, #0x80
000000000038bd74	sub	x1, x29, #0x98
000000000038bd78	bl	__ZNSt3__112__hash_tableINS_17__hash_value_typeIPK6CDAtomiEENS_22__unordered_map_hasherIS4_S5_NS_4hashIS4_EENS_8equal_toIS4_EELb1EEENS_21__unordered_map_equalIS4_S5_SA_S8_Lb1EEENS_9allocatorIS5_EEE4findIS4_EENS_15__hash_iteratorIPNS_11__hash_nodeIS5_PvEEEERKT_
000000000038bd7c	cbz	x0, 0x38bd88
000000000038bd80	add	x20, x20, #0x8
000000000038bd84	b	0x38bd48
000000000038bd88	ldur	x8, [x29, #-0x98]
000000000038bd8c	stur	x8, [x29, #-0xb0]
000000000038bd90	cbz	x8, 0x38bd80
000000000038bd94	add	x0, sp, #0xa8
000000000038bd98	sub	x1, x29, #0xb0
000000000038bd9c	bl	__ZNKSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000038bda0	cmp	x25, x0
000000000038bda4	b.eq	0x38bd80
000000000038bda8	add	x0, sp, #0x20
000000000038bdac	sub	x1, x29, #0x98
000000000038bdb0	bl	__ZNSt3__15dequeIP6CDAtomNS_9allocatorIS2_EEE9push_backERKS2_
000000000038bdb4	b	0x38bd80
000000000038bdb8	add	w22, w22, #0x1
000000000038bdbc	add	x0, sp, #0x20
000000000038bdc0	bl	__ZNSt3__15dequeIP6CDAtomNS_9allocatorIS2_EEED2B8ue170006Ev
000000000038bdc4	ldr	x9, [x26, #0x8]
000000000038bdc8	cbz	x9, 0x38bddc
000000000038bdcc	mov	x8, x9
000000000038bdd0	ldr	x9, [x9]
000000000038bdd4	cbnz	x9, 0x38bdcc
000000000038bdd8	b	0x38bdf0
000000000038bddc	ldr	x8, [x26, #0x10]
000000000038bde0	ldr	x9, [x8]
000000000038bde4	cmp	x9, x26
000000000038bde8	mov	x26, x8
000000000038bdec	b.ne	0x38bddc
000000000038bdf0	mov	x26, x8
000000000038bdf4	cmp	x8, x25
000000000038bdf8	b.ne	0x38bc7c
000000000038bdfc	b	0x38be04
000000000038be00	mov	w22, #0x0
000000000038be04	sxtw	x21, w22
000000000038be08	stur	wzr, [x29, #-0xb0]
000000000038be0c	add	x0, sp, #0x20
000000000038be10	sub	x2, x29, #0xb0
000000000038be14	mov	x1, x21
000000000038be18	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2EmRKi
000000000038be1c	stur	wzr, [x29, #-0x88]
000000000038be20	sub	x0, x29, #0xb0
000000000038be24	sub	x2, x29, #0x88
000000000038be28	mov	x1, x21
000000000038be2c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2EmRKi
000000000038be30	ldr	x20, [sp, #0xa8]
000000000038be34	cmp	x20, x25
000000000038be38	b.eq	0x38bea0
000000000038be3c	ldr	x8, [x20, #0x20]
000000000038be40	stur	x8, [x29, #-0x88]
000000000038be44	sub	x0, x29, #0x80
000000000038be48	sub	x1, x29, #0x88
000000000038be4c	bl	__ZNSt3__112__hash_tableINS_17__hash_value_typeIPK6CDAtomiEENS_22__unordered_map_hasherIS4_S5_NS_4hashIS4_EENS_8equal_toIS4_EELb1EEENS_21__unordered_map_equalIS4_S5_SA_S8_Lb1EEENS_9allocatorIS5_EEE4findIS4_EENS_15__hash_iteratorIPNS_11__hash_nodeIS5_PvEEEERKT_
000000000038be50	cbz	x0, 0x38be68
000000000038be54	ldrsw	x8, [x0, #0x18]
000000000038be58	ldr	x9, [sp, #0x20]
000000000038be5c	ldr	w10, [x9, x8, lsl #2]
000000000038be60	add	w10, w10, #0x1
000000000038be64	str	w10, [x9, x8, lsl #2]
000000000038be68	ldr	x9, [x20, #0x8]
000000000038be6c	cbz	x9, 0x38be80
000000000038be70	mov	x8, x9
000000000038be74	ldr	x9, [x9]
000000000038be78	cbnz	x9, 0x38be70
000000000038be7c	b	0x38be94
000000000038be80	ldr	x8, [x20, #0x10]
000000000038be84	ldr	x9, [x8]
000000000038be88	cmp	x9, x20
000000000038be8c	mov	x20, x8
000000000038be90	b.ne	0x38be80
000000000038be94	mov	x20, x8
000000000038be98	cmp	x8, x25
000000000038be9c	b.ne	0x38be3c
000000000038bea0	ldr	x20, [sp, #0x90]
000000000038bea4	cmp	x20, x23
000000000038bea8	b.eq	0x38bf3c
000000000038beac	ldr	x24, [x20, #0x20]
000000000038beb0	ldr	x8, [x24, #0xf0]
000000000038beb4	stur	x8, [x29, #-0x88]
000000000038beb8	sub	x0, x29, #0x80
000000000038bebc	sub	x1, x29, #0x88
000000000038bec0	bl	__ZNSt3__112__hash_tableINS_17__hash_value_typeIPK6CDAtomiEENS_22__unordered_map_hasherIS4_S5_NS_4hashIS4_EENS_8equal_toIS4_EELb1EEENS_21__unordered_map_equalIS4_S5_SA_S8_Lb1EEENS_9allocatorIS5_EEE4findIS4_EENS_15__hash_iteratorIPNS_11__hash_nodeIS5_PvEEEERKT_
000000000038bec4	mov	x22, x0
000000000038bec8	ldr	x8, [x24, #0xf8]
000000000038becc	stur	x8, [x29, #-0x88]
000000000038bed0	sub	x0, x29, #0x80
000000000038bed4	sub	x1, x29, #0x88
000000000038bed8	bl	__ZNSt3__112__hash_tableINS_17__hash_value_typeIPK6CDAtomiEENS_22__unordered_map_hasherIS4_S5_NS_4hashIS4_EENS_8equal_toIS4_EELb1EEENS_21__unordered_map_equalIS4_S5_SA_S8_Lb1EEENS_9allocatorIS5_EEE4findIS4_EENS_15__hash_iteratorIPNS_11__hash_nodeIS5_PvEEEERKT_
000000000038bedc	cbz	x22, 0x38bf04
000000000038bee0	cbz	x0, 0x38bf04
000000000038bee4	ldrsw	x8, [x22, #0x18]
000000000038bee8	ldr	w9, [x0, #0x18]
000000000038beec	cmp	w8, w9
000000000038bef0	b.ne	0x38bf04
000000000038bef4	ldur	x9, [x29, #-0xb0]
000000000038bef8	ldr	w10, [x9, x8, lsl #2]
000000000038befc	add	w10, w10, #0x1
000000000038bf00	str	w10, [x9, x8, lsl #2]
000000000038bf04	ldr	x9, [x20, #0x8]
; ... (truncated 380 instructions)
```

### `RingFinder::Receive(RingFinder::Node&)`

- **符号原名**：`__ZN10RingFinder7ReceiveERNS_4NodeE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：543 行

```asm
000000000038d144	sub	sp, sp, #0x180
000000000038d148	stp	x28, x27, [sp, #0x120]
000000000038d14c	stp	x26, x25, [sp, #0x130]
000000000038d150	stp	x24, x23, [sp, #0x140]
000000000038d154	stp	x22, x21, [sp, #0x150]
000000000038d158	stp	x20, x19, [sp, #0x160]
000000000038d15c	stp	x29, x30, [sp, #0x170]
000000000038d160	add	x29, sp, #0x170
000000000038d164	stp	x1, x0, [sp, #0x10]
000000000038d168	sub	x8, x29, #0x70
000000000038d16c	add	x8, x8, #0x8
000000000038d170	stp	xzr, xzr, [x29, #-0x68]
000000000038d174	str	x8, [sp, #0x8]
000000000038d178	stp	xzr, x8, [x29, #-0x78]
000000000038d17c	sub	x8, x29, #0x88
000000000038d180	add	x27, x8, #0x8
000000000038d184	stp	x27, xzr, [x29, #-0x88]
000000000038d188	movi.2d	v0, #0000000000000000
000000000038d18c	stp	q0, q0, [x29, #-0xb0]
000000000038d190	mov	w8, #0x3f800000
000000000038d194	stur	w8, [x29, #-0x90]
000000000038d198	stp	q0, q0, [sp, #0x90]
000000000038d19c	str	w8, [sp, #0xb0]
000000000038d1a0	ldr	x20, [x1, #0x40]!
000000000038d1a4	str	x1, [sp]
000000000038d1a8	ldr	x21, [x1, #0x8]
000000000038d1ac	cmp	x20, x21
000000000038d1b0	b.eq	0x38d668
000000000038d1b4	adrp	x22, 749 ; 0x67a000
000000000038d1b8	ldr	x22, [x22, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000038d1bc	mov	x25, #0x7ffffffffffffff8
000000000038d1c0	mov	x28, #0x1fffffffffffffff
000000000038d1c4	add	x1, x20, #0x20
000000000038d1c8	str	x1, [sp, #0x60]
000000000038d1cc	sub	x0, x29, #0xb0
000000000038d1d0	add	x3, sp, #0x60
000000000038d1d4	add	x4, sp, #0x40
000000000038d1d8	mov	x2, x22
000000000038d1dc	bl	__ZNSt3__112__hash_tableINS_17__hash_value_typeImNS_6vectorIPKN10RingFinder11PathMessageENS_9allocatorIS6_EEEEEENS_22__unordered_map_hasherImSA_NS_4hashImEENS_8equal_toImEELb1EEENS_21__unordered_map_equalImSA_SF_SD_Lb1EEENS7_ISA_EEE25__emplace_unique_key_argsImJRKNS_21piecewise_construct_tENS_5tupleIJRKmEEENSP_IJEEEEEENS_4pairINS_15__hash_iteratorIPNS_11__hash_nodeISA_PvEEEEbEERKT_DpOT0_
000000000038d1e0	mov	x23, x0
000000000038d1e4	ldr	x9, [x0, #0x20]
000000000038d1e8	ldr	x8, [x0, #0x28]!
000000000038d1ec	cmp	x9, x8
000000000038d1f0	b.hs	0x38d200
000000000038d1f4	str	x20, [x9], #0x8
000000000038d1f8	str	x9, [x23, #0x20]
000000000038d1fc	b	0x38d288
000000000038d200	add	x24, x23, #0x18
000000000038d204	ldr	x10, [x24]
000000000038d208	sub	x9, x9, x10
000000000038d20c	asr	x19, x9, #3
000000000038d210	add	x9, x19, #0x1
000000000038d214	lsr	x11, x9, #61
000000000038d218	cbnz	x11, 0x38d8dc
000000000038d21c	sub	x8, x8, x10
000000000038d220	asr	x10, x8, #2
000000000038d224	cmp	x10, x9
000000000038d228	csel	x9, x10, x9, hi
000000000038d22c	cmp	x8, x25
000000000038d230	csel	x1, x9, x28, lo
000000000038d234	cbz	x1, 0x38d240
000000000038d238	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPKN10RingFinder11PathMessageEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS9_m
000000000038d23c	b	0x38d244
000000000038d240	mov	x0, #0x0
000000000038d244	add	x9, x0, x19, lsl #3
000000000038d248	mov	x10, x9
000000000038d24c	str	x20, [x10], #0x8
000000000038d250	ldp	x11, x8, [x23, #0x18]
000000000038d254	cmp	x8, x11
000000000038d258	b.eq	0x38d270
000000000038d25c	ldr	x12, [x8, #-0x8]!
000000000038d260	str	x12, [x9, #-0x8]!
000000000038d264	cmp	x8, x11
000000000038d268	b.ne	0x38d25c
000000000038d26c	ldr	x8, [x24]
000000000038d270	add	x11, x0, x1, lsl #3
000000000038d274	stp	x9, x10, [x23, #0x18]
000000000038d278	str	x11, [x23, #0x28]
000000000038d27c	cbz	x8, 0x38d288
000000000038d280	mov	x0, x8
000000000038d284	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000038d288	add	x1, x20, #0x30
000000000038d28c	str	x1, [sp, #0x60]
000000000038d290	add	x0, sp, #0x90
000000000038d294	add	x3, sp, #0x60
000000000038d298	add	x4, sp, #0x40
000000000038d29c	mov	x2, x22
000000000038d2a0	bl	__ZNSt3__112__hash_tableINS_17__hash_value_typeImNS_6vectorIPKN10RingFinder11PathMessageENS_9allocatorIS6_EEEEEENS_22__unordered_map_hasherImSA_NS_4hashImEENS_8equal_toImEELb1EEENS_21__unordered_map_equalImSA_SF_SD_Lb1EEENS7_ISA_EEE25__emplace_unique_key_argsImJRKNS_21piecewise_construct_tENS_5tupleIJRKmEEENSP_IJEEEEEENS_4pairINS_15__hash_iteratorIPNS_11__hash_nodeISA_PvEEEEbEERKT_DpOT0_
000000000038d2a4	mov	x23, x0
000000000038d2a8	ldr	x9, [x0, #0x20]
000000000038d2ac	ldr	x8, [x0, #0x28]!
000000000038d2b0	cmp	x9, x8
000000000038d2b4	b.hs	0x38d2c4
000000000038d2b8	str	x20, [x9], #0x8
000000000038d2bc	str	x9, [x23, #0x20]
000000000038d2c0	b	0x38d34c
000000000038d2c4	add	x24, x23, #0x18
000000000038d2c8	ldr	x10, [x24]
000000000038d2cc	sub	x9, x9, x10
000000000038d2d0	asr	x19, x9, #3
000000000038d2d4	add	x9, x19, #0x1
000000000038d2d8	lsr	x11, x9, #61
000000000038d2dc	cbnz	x11, 0x38d8d0
000000000038d2e0	sub	x8, x8, x10
000000000038d2e4	asr	x10, x8, #2
000000000038d2e8	cmp	x10, x9
000000000038d2ec	csel	x9, x10, x9, hi
000000000038d2f0	cmp	x8, x25
000000000038d2f4	csel	x1, x9, x28, lo
000000000038d2f8	cbz	x1, 0x38d304
000000000038d2fc	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPKN10RingFinder11PathMessageEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS9_m
000000000038d300	b	0x38d308
000000000038d304	mov	x0, #0x0
000000000038d308	add	x9, x0, x19, lsl #3
000000000038d30c	mov	x10, x9
000000000038d310	str	x20, [x10], #0x8
000000000038d314	ldp	x11, x8, [x23, #0x18]
000000000038d318	cmp	x8, x11
000000000038d31c	b.eq	0x38d334
000000000038d320	ldr	x12, [x8, #-0x8]!
000000000038d324	str	x12, [x9, #-0x8]!
000000000038d328	cmp	x8, x11
000000000038d32c	b.ne	0x38d320
000000000038d330	ldr	x8, [x24]
000000000038d334	add	x11, x0, x1, lsl #3
000000000038d338	stp	x9, x10, [x23, #0x18]
000000000038d33c	str	x11, [x23, #0x28]
000000000038d340	cbz	x8, 0x38d34c
000000000038d344	mov	x0, x8
000000000038d348	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000038d34c	add	x20, x20, #0x38
000000000038d350	cmp	x20, x21
000000000038d354	b.ne	0x38d1c4
000000000038d358	ldur	x28, [x29, #-0xa0]
000000000038d35c	cbz	x28, 0x38d668
000000000038d360	ldr	x8, [sp, #0x18]
000000000038d364	add	x22, x8, #0x48
000000000038d368	adrp	x23, 749 ; 0x67a000
000000000038d36c	ldr	x23, [x23, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000038d370	movi.2d	v0, #0000000000000000
000000000038d374	stp	q0, q0, [sp, #0x60]
000000000038d378	mov	w8, #0x3f800000
000000000038d37c	str	w8, [sp, #0x80]
000000000038d380	ldp	x9, x8, [x28, #0x18]
000000000038d384	sub	x8, x8, x9
000000000038d388	asr	x8, x8, #3
000000000038d38c	ucvtf	s0, x8
000000000038d390	fcvtzu	x1, s0
000000000038d394	add	x0, sp, #0x60
000000000038d398	bl	__ZNSt3__112__hash_tableINS_17__hash_value_typeImNS_6vectorIPKN10RingFinder11PathMessageENS_9allocatorIS6_EEEEEENS_22__unordered_map_hasherImSA_NS_4hashImEENS_8equal_toImEELb1EEENS_21__unordered_map_equalImSA_SF_SD_Lb1EEENS7_ISA_EEE8__rehashILb1EEEvm
000000000038d39c	ldp	x26, x19, [x28, #0x18]
000000000038d3a0	cmp	x26, x19
000000000038d3a4	b.eq	0x38d47c
000000000038d3a8	ldr	x20, [x26]
000000000038d3ac	add	x1, x20, #0x30
000000000038d3b0	str	x1, [sp, #0x40]
000000000038d3b4	add	x0, sp, #0x60
000000000038d3b8	add	x3, sp, #0x40
000000000038d3bc	add	x4, sp, #0x20
000000000038d3c0	mov	x2, x23
000000000038d3c4	bl	__ZNSt3__112__hash_tableINS_17__hash_value_typeImNS_6vectorIPKN10RingFinder11PathMessageENS_9allocatorIS6_EEEEEENS_22__unordered_map_hasherImSA_NS_4hashImEENS_8equal_toImEELb1EEENS_21__unordered_map_equalImSA_SF_SD_Lb1EEENS7_ISA_EEE25__emplace_unique_key_argsImJRKNS_21piecewise_construct_tENS_5tupleIJRKmEEENSP_IJEEEEEENS_4pairINS_15__hash_iteratorIPNS_11__hash_nodeISA_PvEEEEbEERKT_DpOT0_
000000000038d3c8	mov	x24, x0
000000000038d3cc	ldr	x8, [x0, #0x20]
000000000038d3d0	ldr	x9, [x0, #0x28]!
000000000038d3d4	cmp	x8, x9
000000000038d3d8	b.eq	0x38d3e8
000000000038d3dc	str	x20, [x8], #0x8
000000000038d3e0	str	x8, [x24, #0x20]
000000000038d3e4	b	0x38d474
000000000038d3e8	add	x25, x24, #0x18
000000000038d3ec	ldr	x9, [x25]
000000000038d3f0	sub	x8, x8, x9
000000000038d3f4	asr	x21, x8, #3
000000000038d3f8	add	x9, x21, #0x1
000000000038d3fc	lsr	x10, x9, #61
000000000038d400	cbnz	x10, 0x38d8c4
000000000038d404	asr	x10, x8, #2
000000000038d408	cmp	x10, x9
000000000038d40c	csel	x9, x10, x9, hi
000000000038d410	mov	x10, #0x7ffffffffffffff8
000000000038d414	cmp	x8, x10
000000000038d418	mov	x8, #0x1fffffffffffffff
000000000038d41c	csel	x1, x9, x8, lo
000000000038d420	cbz	x1, 0x38d42c
000000000038d424	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPKN10RingFinder11PathMessageEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS9_m
000000000038d428	b	0x38d430
000000000038d42c	mov	x0, #0x0
000000000038d430	add	x9, x0, x21, lsl #3
000000000038d434	mov	x10, x9
000000000038d438	str	x20, [x10], #0x8
000000000038d43c	ldp	x11, x8, [x24, #0x18]
000000000038d440	cmp	x8, x11
000000000038d444	b.eq	0x38d45c
000000000038d448	ldr	x12, [x8, #-0x8]!
000000000038d44c	str	x12, [x9, #-0x8]!
000000000038d450	cmp	x8, x11
000000000038d454	b.ne	0x38d448
000000000038d458	ldr	x8, [x25]
000000000038d45c	add	x11, x0, x1, lsl #3
000000000038d460	stp	x9, x10, [x24, #0x18]
000000000038d464	str	x11, [x24, #0x28]
000000000038d468	cbz	x8, 0x38d474
000000000038d46c	mov	x0, x8
000000000038d470	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000038d474	add	x26, x26, #0x8
000000000038d478	b	0x38d3a0
000000000038d47c	ldr	x19, [sp, #0x70]
000000000038d480	cbz	x19, 0x38d4f4
000000000038d484	ldp	x8, x9, [x19, #0x18]
000000000038d488	sub	x9, x9, x8
000000000038d48c	cmp	x9, #0x9
000000000038d490	b.lo	0x38d4ec
000000000038d494	ldr	x8, [x8]
000000000038d498	str	x8, [sp, #0x40]
000000000038d49c	sub	x0, x29, #0x70
000000000038d4a0	add	x1, sp, #0x40
000000000038d4a4	add	x2, sp, #0x40
000000000038d4a8	bl	__ZNSt3__16__treeIPKN10RingFinder11PathMessageENS_4lessIS4_EENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS4_JRKS4_EEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000038d4ac	ldp	x8, x9, [x19, #0x18]
000000000038d4b0	sub	x9, x9, x8
000000000038d4b4	cmp	x9, #0x9
000000000038d4b8	b.lo	0x38d4ec
000000000038d4bc	mov	w20, #0x8
000000000038d4c0	mov	w21, #0x1
000000000038d4c4	add	x1, x8, x20
000000000038d4c8	sub	x0, x29, #0x88
000000000038d4cc	mov	x2, x1
000000000038d4d0	bl	__ZNSt3__16__treeIPKN10RingFinder11PathMessageENS_4lessIS4_EENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS4_JRKS4_EEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000038d4d4	add	x21, x21, #0x1
000000000038d4d8	ldp	x8, x9, [x19, #0x18]
000000000038d4dc	sub	x9, x9, x8
000000000038d4e0	add	x20, x20, #0x8
000000000038d4e4	cmp	x21, x9, asr #3
000000000038d4e8	b.lo	0x38d4c4
000000000038d4ec	ldr	x19, [x19]
000000000038d4f0	cbnz	x19, 0x38d484
000000000038d4f4	ldp	x9, x8, [x28, #0x18]
000000000038d4f8	cmp	x8, x9
000000000038d4fc	b.eq	0x38d658
000000000038d500	mov	x26, #0x0
000000000038d504	ldr	x24, [x9, x26, lsl #3]
000000000038d508	ldur	x13, [x29, #-0x80]
000000000038d50c	cbz	x13, 0x38d554
000000000038d510	mov	x14, x27
000000000038d514	mov	x10, x13
000000000038d518	mov	x11, x14
000000000038d51c	ldr	x12, [x13, #0x20]
000000000038d520	add	x13, x13, #0x8
000000000038d524	cmp	x12, x24
000000000038d528	csel	x13, x13, x10, lo
; ... (truncated 293 instructions)
```

### `RingFinder::ProcessAndValidateCycle(boost::dynamic_bitset<unsigned long, std::__1::allocator<unsigned long>> const&)`

- **符号原名**：`__ZN10RingFinder23ProcessAndValidateCycleERKN5boost14dynamic_bitsetImNSt3__19allocatorImEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：171 行

```asm
000000000038dcfc	sub	sp, sp, #0xb0
000000000038dd00	stp	x28, x27, [sp, #0x50]
000000000038dd04	stp	x26, x25, [sp, #0x60]
000000000038dd08	stp	x24, x23, [sp, #0x70]
000000000038dd0c	stp	x22, x21, [sp, #0x80]
000000000038dd10	stp	x20, x19, [sp, #0x90]
000000000038dd14	stp	x29, x30, [sp, #0xa0]
000000000038dd18	add	x29, sp, #0xa0
000000000038dd1c	mov	x19, x0
000000000038dd20	add	x21, x0, #0x78
000000000038dd24	ldp	x8, x9, [x0, #0x80]
000000000038dd28	cmp	x8, x9
000000000038dd2c	str	x1, [sp, #0x8]
000000000038dd30	mov	x0, x21
000000000038dd34	b.eq	0x38dd40
000000000038dd38	bl	__ZNSt3__16vectorIN5boost14dynamic_bitsetImNS_9allocatorImEEEENS3_IS5_EEE22__construct_one_at_endB8ue170006IJRKS5_EEEvDpOT_
000000000038dd3c	b	0x38dd44
000000000038dd40	bl	__ZNSt3__16vectorIN5boost14dynamic_bitsetImNS_9allocatorImEEEENS3_IS5_EEE21__push_back_slow_pathIRKS5_EEvOT_
000000000038dd44	ldp	x24, x23, [x19, #0x78]
000000000038dd48	sub	x8, x23, x24
000000000038dd4c	asr	x22, x8, #5
000000000038dd50	add	x0, sp, #0x28
000000000038dd54	add	x3, sp, #0x10
000000000038dd58	mov	x1, x22
000000000038dd5c	mov	x2, #0x0
000000000038dd60	bl	__ZN5boost14dynamic_bitsetImNSt3__19allocatorImEEEC2EmmRKS3_
000000000038dd64	ldr	x8, [x19, #0x78]
000000000038dd68	ldr	x25, [x8, #0x18]
000000000038dd6c	stp	xzr, xzr, [sp, #0x10]
000000000038dd70	str	xzr, [sp, #0x20]
000000000038dd74	add	x0, sp, #0x10
000000000038dd78	mov	x1, x22
000000000038dd7c	bl	__ZNSt3__16vectorIN5boost14dynamic_bitsetImNS_9allocatorImEEEENS3_IS5_EEE7reserveEm
000000000038dd80	cbz	x25, 0x38de94
000000000038dd84	mov	x26, #0x0
000000000038dd88	subs	x27, x22, #0x1
000000000038dd8c	csinc	x28, x22, xzr, hi
000000000038dd90	mov	w20, #0x1
000000000038dd94	cmp	x23, x24
000000000038dd98	b.eq	0x38dde8
000000000038dd9c	mov	x13, #0x0
000000000038dda0	ldr	x8, [sp, #0x28]
000000000038dda4	ldr	x9, [x21]
000000000038dda8	lsr	x10, x26, #6
000000000038ddac	lsl	x11, x20, x26
000000000038ddb0	mov	x14, x9
000000000038ddb4	lsr	x15, x13, #6
000000000038ddb8	lsl	x16, x20, x13
000000000038ddbc	ldr	x17, [x8, x15, lsl #3]
000000000038ddc0	tst	x16, x17
000000000038ddc4	b.ne	0x38ddd8
000000000038ddc8	ldr	x12, [x14]
000000000038ddcc	ldr	x0, [x12, x10, lsl #3]
000000000038ddd0	tst	x0, x11
000000000038ddd4	b.ne	0x38de08
000000000038ddd8	add	x13, x13, #0x1
000000000038dddc	add	x14, x14, #0x20
000000000038dde0	cmp	x28, x13
000000000038dde4	b.ne	0x38ddb4
000000000038dde8	add	x0, sp, #0x28
000000000038ddec	bl	__ZNK5boost14dynamic_bitsetImNSt3__19allocatorImEEE3allEv
000000000038ddf0	add	x26, x26, #0x1
000000000038ddf4	cmp	x26, x25
000000000038ddf8	cset	w8, eq
000000000038ddfc	orr	w8, w0, w8
000000000038de00	tbz	w8, #0x0, 0x38dd94
000000000038de04	b	0x38de94
000000000038de08	orr	x14, x16, x17
000000000038de0c	str	x14, [x8, x15, lsl #3]
000000000038de10	cmp	x13, x27
000000000038de14	b.hs	0x38dde8
000000000038de18	add	x13, x13, #0x1
000000000038de1c	cmp	x13, x22
000000000038de20	b.hs	0x38dde8
000000000038de24	lsr	x14, x13, #3
000000000038de28	and	x14, x14, #0x1ffffffffffffff8
000000000038de2c	ldr	x14, [x8, x14]
000000000038de30	lsr	x14, x14, x13
000000000038de34	tbz	w14, #0x0, 0x38de48
000000000038de38	add	x13, x13, #0x1
000000000038de3c	cmp	x13, x22
000000000038de40	b.ne	0x38de24
000000000038de44	b	0x38dde8
000000000038de48	add	x15, x9, x13, lsl #5
000000000038de4c	ldr	x14, [x15]
000000000038de50	ldr	x16, [x14, x10, lsl #3]
000000000038de54	tst	x16, x11
000000000038de58	b.eq	0x38de38
000000000038de5c	ldr	x15, [x15, #0x8]
000000000038de60	subs	x15, x15, x14
000000000038de64	b.eq	0x38de38
000000000038de68	asr	x15, x15, #3
000000000038de6c	cmp	x15, #0x1
000000000038de70	csinc	x15, x15, xzr, hi
000000000038de74	mov	x16, x12
000000000038de78	ldr	x17, [x16], #0x8
000000000038de7c	ldr	x0, [x14]
000000000038de80	eor	x17, x0, x17
000000000038de84	str	x17, [x14], #0x8
000000000038de88	subs	x15, x15, #0x1
000000000038de8c	b.ne	0x38de78
000000000038de90	b	0x38de38
000000000038de94	ldr	x8, [x19, #0x80]
000000000038de98	mov	x20, x8
000000000038de9c	ldr	x0, [x20, #-0x20]!
000000000038dea0	ldur	x9, [x8, #-0x18]
000000000038dea4	subs	x10, x9, x0
000000000038dea8	b.eq	0x38dec8
000000000038deac	asr	x9, x10, #3
000000000038deb0	cmp	x9, #0x1
000000000038deb4	csinc	x12, x9, xzr, hi
000000000038deb8	ldr	x10, [x0]
000000000038debc	cbz	x10, 0x38df50
000000000038dec0	mov	w20, #0x0
000000000038dec4	b	0x38dedc
000000000038dec8	cbz	x9, 0x38ded4
000000000038decc	stur	x0, [x8, #-0x18]
000000000038ded0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000038ded4	str	x20, [x19, #0x80]
000000000038ded8	mov	w20, #0x1
000000000038dedc	add	x8, sp, #0x10
000000000038dee0	str	x8, [sp, #0x48]
000000000038dee4	add	x0, sp, #0x48
000000000038dee8	bl	__ZNSt3__16vectorIN5boost14dynamic_bitsetImNS_9allocatorImEEEENS3_IS5_EEE16__destroy_vectorclB8ue170006Ev
000000000038deec	ldr	x0, [sp, #0x28]
000000000038def0	cbz	x0, 0x38defc
000000000038def4	str	x0, [sp, #0x30]
000000000038def8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000038defc	ldrb	w8, [x19, #0x90]
000000000038df00	cbz	w8, 0x38df20
000000000038df04	ldr	x0, [sp, #0x8]
000000000038df08	bl	__ZNK5boost14dynamic_bitsetImNSt3__19allocatorImEEE5countEv
000000000038df0c	cbz	w20, 0x38df28
000000000038df10	ldr	x8, [x19, #0x38]
000000000038df14	cmp	x0, x8
000000000038df18	cset	w0, ls
000000000038df1c	b	0x38df30
000000000038df20	eor	w0, w20, #0x1
000000000038df24	b	0x38df30
000000000038df28	str	x0, [x19, #0x38]
000000000038df2c	mov	w0, #0x1
000000000038df30	ldp	x29, x30, [sp, #0xa0]
000000000038df34	ldp	x20, x19, [sp, #0x90]
000000000038df38	ldp	x22, x21, [sp, #0x80]
000000000038df3c	ldp	x24, x23, [sp, #0x70]
000000000038df40	ldp	x26, x25, [sp, #0x60]
000000000038df44	ldp	x28, x27, [sp, #0x50]
000000000038df48	add	sp, sp, #0xb0
000000000038df4c	ret
000000000038df50	add	x11, x0, #0x8
000000000038df54	sub	x12, x12, #0x1
000000000038df58	cmp	x12, x10
000000000038df5c	b.eq	0x38decc
000000000038df60	ldr	x13, [x11, x10, lsl #3]
000000000038df64	add	x10, x10, #0x1
000000000038df68	cbz	x13, 0x38df58
000000000038df6c	cmp	x10, x9
000000000038df70	b.lo	0x38dec0
000000000038df74	b	0x38decc
000000000038df78	b	0x38df7c
000000000038df7c	mov	x19, x0
000000000038df80	add	x8, sp, #0x10
000000000038df84	str	x8, [sp, #0x48]
000000000038df88	add	x0, sp, #0x48
000000000038df8c	bl	__ZNSt3__16vectorIN5boost14dynamic_bitsetImNS_9allocatorImEEEENS3_IS5_EEE16__destroy_vectorclB8ue170006Ev
000000000038df90	ldr	x0, [sp, #0x28]
000000000038df94	cbz	x0, 0x38dfa0
000000000038df98	str	x0, [sp, #0x30]
000000000038df9c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000038dfa0	mov	x0, x19
000000000038dfa4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `RingFinder::Send(RingFinder::Node&)`

- **符号原名**：`__ZN10RingFinder4SendERNS_4NodeE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：121 行

```asm
000000000038cf60	sub	sp, sp, #0xd0
000000000038cf64	stp	x28, x27, [sp, #0x70]
000000000038cf68	stp	x26, x25, [sp, #0x80]
000000000038cf6c	stp	x24, x23, [sp, #0x90]
000000000038cf70	stp	x22, x21, [sp, #0xa0]
000000000038cf74	stp	x20, x19, [sp, #0xb0]
000000000038cf78	stp	x29, x30, [sp, #0xc0]
000000000038cf7c	add	x29, sp, #0xc0
000000000038cf80	mov	x19, x1
000000000038cf84	ldp	x22, x8, [x1, #0x8]
000000000038cf88	stp	x8, x0, [sp, #0x8]
000000000038cf8c	cmp	x22, x8
000000000038cf90	b.eq	0x38d100
000000000038cf94	add	x8, sp, #0x38
000000000038cf98	add	x24, x8, #0x20
000000000038cf9c	ldr	x27, [x22]
000000000038cfa0	ldr	x8, [sp, #0x10]
000000000038cfa4	ldr	x8, [x8]
000000000038cfa8	add	x8, x8, x27, lsl #5
000000000038cfac	ldp	x9, x8, [x8, #0x10]
000000000038cfb0	ldp	x10, x28, [x19, #0x20]
000000000038cfb4	cmp	x9, x10
000000000038cfb8	csel	x25, x8, x9, eq
000000000038cfbc	ldr	x26, [x19, #0x30]
000000000038cfc0	cmp	x28, x26
000000000038cfc4	b.eq	0x38d0f0
000000000038cfc8	ldr	x8, [sp, #0x10]
000000000038cfcc	ldr	x8, [x8, #0x18]
000000000038cfd0	lsr	x23, x27, #6
000000000038cfd4	mov	w9, #0x1
000000000038cfd8	lsl	x20, x9, x27
000000000038cfdc	mov	w9, #0x58
000000000038cfe0	madd	x8, x25, x9, x8
000000000038cfe4	add	x10, x8, #0x8
000000000038cfe8	add	x21, x8, #0x10
000000000038cfec	add	x9, x8, #0x40
000000000038cff0	stp	x9, x10, [sp, #0x28]
000000000038cff4	add	x9, x8, #0x48
000000000038cff8	add	x8, x8, #0x50
000000000038cffc	stp	x8, x9, [sp, #0x18]
000000000038d000	ldr	x8, [x28, #0x28]
000000000038d004	cmp	x8, x25
000000000038d008	b.eq	0x38d0e4
000000000038d00c	ldr	x8, [x28]
000000000038d010	ldr	x9, [x8, x23, lsl #3]
000000000038d014	tst	x9, x20
000000000038d018	b.ne	0x38d0e4
000000000038d01c	ldr	x9, [sp, #0x30]
000000000038d020	ldr	x9, [x9]
000000000038d024	ldr	x10, [x21]
000000000038d028	cmp	x9, x10
000000000038d02c	b.eq	0x38d058
000000000038d030	ldr	x11, [x9]
000000000038d034	cmp	x11, x27
000000000038d038	b.eq	0x38d050
000000000038d03c	lsr	x12, x11, #3
000000000038d040	and	x12, x12, #0x1ffffffffffffff8
000000000038d044	ldr	x12, [x8, x12]
000000000038d048	lsr	x11, x12, x11
000000000038d04c	tbnz	w11, #0x0, 0x38d0e4
000000000038d050	add	x9, x9, #0x8
000000000038d054	b	0x38d028
000000000038d058	stp	xzr, xzr, [sp, #0x40]
000000000038d05c	str	xzr, [sp, #0x38]
000000000038d060	ldp	x1, x2, [x28]
000000000038d064	sub	x8, x2, x1
000000000038d068	asr	x3, x8, #3
000000000038d06c	add	x0, sp, #0x38
000000000038d070	bl	__ZNSt3__16vectorImNS_9allocatorImEEE16__init_with_sizeB8ue170006IPmS5_EEvT_T0_m
000000000038d074	ldr	x8, [x28, #0x18]
000000000038d078	ldr	q0, [x28, #0x20]
000000000038d07c	ldr	x9, [x28, #0x30]
000000000038d080	str	x9, [x24, #0x10]
000000000038d084	str	q0, [x24]
000000000038d088	ldr	x9, [x19, #0x20]
000000000038d08c	str	x8, [sp, #0x50]
000000000038d090	str	x9, [sp, #0x60]
000000000038d094	ldr	x8, [sp, #0x38]
000000000038d098	ldr	x9, [x8, x23, lsl #3]
000000000038d09c	orr	x9, x9, x20
000000000038d0a0	str	x9, [x8, x23, lsl #3]
000000000038d0a4	ldp	x9, x8, [sp, #0x18]
000000000038d0a8	ldr	x8, [x8]
000000000038d0ac	ldr	x9, [x9]
000000000038d0b0	cmp	x8, x9
000000000038d0b4	b.eq	0x38d0c8
000000000038d0b8	add	x1, sp, #0x38
000000000038d0bc	ldr	x0, [sp, #0x28]
000000000038d0c0	bl	__ZNSt3__16vectorIN10RingFinder11PathMessageENS_9allocatorIS2_EEE22__construct_one_at_endB8ue170006IJRKS2_EEEvDpOT_
000000000038d0c4	b	0x38d0d4
000000000038d0c8	add	x1, sp, #0x38
000000000038d0cc	ldr	x0, [sp, #0x28]
000000000038d0d0	bl	__ZNSt3__16vectorIN10RingFinder11PathMessageENS_9allocatorIS2_EEE21__push_back_slow_pathIRKS2_EEvOT_
000000000038d0d4	ldr	x0, [sp, #0x38]
000000000038d0d8	cbz	x0, 0x38d0e4
000000000038d0dc	str	x0, [sp, #0x40]
000000000038d0e0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000038d0e4	add	x28, x28, #0x38
000000000038d0e8	cmp	x28, x26
000000000038d0ec	b.ne	0x38d000
000000000038d0f0	add	x22, x22, #0x8
000000000038d0f4	ldr	x8, [sp, #0x8]
000000000038d0f8	cmp	x22, x8
000000000038d0fc	b.ne	0x38cf9c
000000000038d100	add	x0, x19, #0x28
000000000038d104	bl	__ZNSt3__16vectorIN10RingFinder11PathMessageENS_9allocatorIS2_EEE7__clearB8ue170006Ev
000000000038d108	ldp	x29, x30, [sp, #0xc0]
000000000038d10c	ldp	x20, x19, [sp, #0xb0]
000000000038d110	ldp	x22, x21, [sp, #0xa0]
000000000038d114	ldp	x24, x23, [sp, #0x90]
000000000038d118	ldp	x26, x25, [sp, #0x80]
000000000038d11c	ldp	x28, x27, [sp, #0x70]
000000000038d120	add	sp, sp, #0xd0
000000000038d124	ret
000000000038d128	mov	x19, x0
000000000038d12c	ldr	x0, [sp, #0x38]
000000000038d130	cbz	x0, 0x38d13c
000000000038d134	str	x0, [sp, #0x40]
000000000038d138	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000038d13c	mov	x0, x19
000000000038d140	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `RingFinder::IsFusionBondBetweenTwoRings(CDBond const*) const`

- **符号原名**：`__ZNK10RingFinder27IsFusionBondBetweenTwoRingsEPK6CDBond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：120 行

```asm
000000000038c994	sub	sp, sp, #0xa0
000000000038c998	stp	x22, x21, [sp, #0x70]
000000000038c99c	stp	x20, x19, [sp, #0x80]
000000000038c9a0	stp	x29, x30, [sp, #0x90]
000000000038c9a4	add	x29, sp, #0x90
000000000038c9a8	mov	x19, x1
000000000038c9ac	add	x22, sp, #0x38
000000000038c9b0	add	x8, sp, #0x38
000000000038c9b4	bl	__ZNK10RingFinder15GetRingsForBondEPK6CDBond
000000000038c9b8	ldp	x8, x9, [sp, #0x38]
000000000038c9bc	sub	x9, x9, x8
000000000038c9c0	cmp	x9, #0x30
000000000038c9c4	b.ne	0x38ca64
000000000038c9c8	add	x9, sp, #0x20
000000000038c9cc	add	x21, x9, #0x8
000000000038c9d0	stp	xzr, xzr, [sp, #0x28]
000000000038c9d4	str	x21, [sp, #0x20]
000000000038c9d8	ldr	x0, [x8]
000000000038c9dc	add	x1, x8, #0x8
000000000038c9e0	ldr	x2, [x8, #0x18]
000000000038c9e4	add	x3, x8, #0x20
000000000038c9e8	sub	x8, x29, #0x40
000000000038c9ec	add	x4, sp, #0x20
000000000038c9f0	add	x6, sp, #0x8
000000000038c9f4	mov	x5, x21
000000000038c9f8	bl	__ZNSt3__118__set_intersectionB8ue170006INS_17_ClassicAlgPolicyENS_6__lessIvvEENS_21__tree_const_iteratorIPK6CDBondPNS_11__tree_nodeIS7_PvEElEESC_SC_SC_NS_15insert_iteratorINS_3setIS7_NS_4lessIS7_EENS_9allocatorIS7_EEEEEEEENS_25__set_intersection_resultIT1_T3_T5_EESM_T2_SN_T4_SO_OT0_
000000000038c9fc	ldp	x1, x8, [sp, #0x28]
000000000038ca00	cmp	x8, #0x1
000000000038ca04	cset	w20, eq
000000000038ca08	b.ne	0x38ca58
000000000038ca0c	cbz	x1, 0x38ca8c
000000000038ca10	mov	x11, x21
000000000038ca14	mov	x12, x1
000000000038ca18	mov	x8, x12
000000000038ca1c	mov	x9, x11
000000000038ca20	ldr	x10, [x12, #0x20]
000000000038ca24	add	x11, x12, #0x8
000000000038ca28	cmp	x10, x19
000000000038ca2c	csel	x12, x11, x12, lo
000000000038ca30	csel	x11, x9, x8, lo
000000000038ca34	ldr	x12, [x12]
000000000038ca38	cbnz	x12, 0x38ca18
000000000038ca3c	cmp	x11, x21
000000000038ca40	b.eq	0x38ca8c
000000000038ca44	cmp	x10, x19
000000000038ca48	csel	x8, x9, x8, lo
000000000038ca4c	ldr	x8, [x8, #0x20]
000000000038ca50	cmp	x8, x19
000000000038ca54	b.hi	0x38ca8c
000000000038ca58	add	x0, sp, #0x20
000000000038ca5c	bl	__ZNSt3__16__treeIPK6CDBondNS_4lessIS3_EENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
000000000038ca60	b	0x38ca68
000000000038ca64	mov	w20, #0x0
000000000038ca68	stur	x22, [x29, #-0x40]
000000000038ca6c	sub	x0, x29, #0x40
000000000038ca70	bl	__ZNSt3__16vectorINS_3setIPK6CDBondNS_4lessIS4_EENS_9allocatorIS4_EEEENS7_IS9_EEE16__destroy_vectorclB8ue170006Ev
000000000038ca74	mov	x0, x20
000000000038ca78	ldp	x29, x30, [sp, #0x90]
000000000038ca7c	ldp	x20, x19, [sp, #0x80]
000000000038ca80	ldp	x22, x21, [sp, #0x70]
000000000038ca84	add	sp, sp, #0xa0
000000000038ca88	ret
000000000038ca8c	mov	w0, #0x20
000000000038ca90	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000038ca94	mov	x19, x0
000000000038ca98	adrp	x1, 675 ; 0x62f000
000000000038ca9c	add	x1, x1, #0x7c7 ; literal pool for: "commonBonds.find(inBond) != commonBonds.end()"
000000000038caa0	sub	x0, x29, #0x40
000000000038caa4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000038caa8	adrp	x1, 675 ; 0x62f000
000000000038caac	add	x1, x1, #0x7f5 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/RingFinder.cpp"
000000000038cab0	add	x0, sp, #0x8
000000000038cab4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000038cab8	mov	w21, #0x1
000000000038cabc	sub	x1, x29, #0x40
000000000038cac0	add	x2, sp, #0x8
000000000038cac4	mov	x0, x19
000000000038cac8	mov	w3, #0x17c
000000000038cacc	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
000000000038cad0	mov	w21, #0x0
000000000038cad4	adrp	x1, 750 ; 0x67a000
000000000038cad8	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
000000000038cadc	adrp	x2, 749 ; 0x679000
000000000038cae0	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
000000000038cae4	mov	x0, x19
000000000038cae8	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000038caec	brk	#0x1
000000000038caf0	mov	x20, x0
000000000038caf4	ldrsb	w8, [sp, #0x1f]
000000000038caf8	tbz	w8, #0x1f, 0x38cb04
000000000038cafc	ldr	x0, [sp, #0x8]
000000000038cb00	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000038cb04	ldursb	w8, [x29, #-0x29]
000000000038cb08	tbz	w8, #0x1f, 0x38cb1c
000000000038cb0c	ldur	x0, [x29, #-0x40]
000000000038cb10	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000038cb14	tbnz	w21, #0x0, 0x38cb40
000000000038cb18	b	0x38cb50
000000000038cb1c	cbnz	w21, 0x38cb40
000000000038cb20	b	0x38cb50
000000000038cb24	mov	x20, x0
000000000038cb28	ldursb	w8, [x29, #-0x29]
000000000038cb2c	tbz	w8, #0x1f, 0x38cb40
000000000038cb30	ldur	x0, [x29, #-0x40]
000000000038cb34	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000038cb38	b	0x38cb40
000000000038cb3c	mov	x20, x0
000000000038cb40	mov	x0, x19
000000000038cb44	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
000000000038cb48	b	0x38cb50
000000000038cb4c	mov	x20, x0
000000000038cb50	ldr	x1, [sp, #0x28]
000000000038cb54	add	x0, sp, #0x20
000000000038cb58	bl	__ZNSt3__16__treeIPK6CDBondNS_4lessIS3_EENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
000000000038cb5c	add	x8, sp, #0x38
000000000038cb60	str	x8, [sp, #0x20]
000000000038cb64	add	x0, sp, #0x20
000000000038cb68	bl	__ZNSt3__16vectorINS_3setIPK6CDBondNS_4lessIS4_EENS_9allocatorIS4_EEEENS7_IS9_EEE16__destroy_vectorclB8ue170006Ev
000000000038cb6c	mov	x0, x20
000000000038cb70	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `RingFinder::ExtractBondRings()`

- **符号原名**：`__ZN10RingFinder16ExtractBondRingsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：82 行

```asm
000000000038c638	sub	sp, sp, #0x70
000000000038c63c	stp	x26, x25, [sp, #0x20]
000000000038c640	stp	x24, x23, [sp, #0x30]
000000000038c644	stp	x22, x21, [sp, #0x40]
000000000038c648	stp	x20, x19, [sp, #0x50]
000000000038c64c	stp	x29, x30, [sp, #0x60]
000000000038c650	add	x29, sp, #0x60
000000000038c654	mov	x19, x0
000000000038c658	mov	x20, x0
000000000038c65c	ldp	x22, x8, [x20, #0x98]!
000000000038c660	cmp	x8, x22
000000000038c664	b.eq	0x38c684
000000000038c668	sub	x21, x8, #0x18
000000000038c66c	ldur	x1, [x8, #-0x10]
000000000038c670	mov	x0, x21
000000000038c674	bl	__ZNSt3__16__treeIPK6CDBondNS_4lessIS3_EENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
000000000038c678	mov	x8, x21
000000000038c67c	cmp	x21, x22
000000000038c680	b.ne	0x38c668
000000000038c684	str	x22, [x19, #0xa0]
000000000038c688	ldr	x1, [x19, #0x70]
000000000038c68c	mov	x0, x20
000000000038c690	bl	__ZNSt3__16vectorINS_3setIPK6CDBondNS_4lessIS4_EENS_9allocatorIS4_EEEENS7_IS9_EEE7reserveEm
000000000038c694	ldr	x25, [x19, #0x60]
000000000038c698	add	x23, x19, #0x68
000000000038c69c	cmp	x25, x23
000000000038c6a0	b.eq	0x38c748
000000000038c6a4	add	x8, sp, #0x8
000000000038c6a8	add	x24, x8, #0x8
000000000038c6ac	add	x21, x25, #0x20
000000000038c6b0	stp	xzr, xzr, [x24]
000000000038c6b4	str	x24, [sp, #0x8]
000000000038c6b8	mov	x0, x21
000000000038c6bc	mov	x1, #0x0
000000000038c6c0	bl	__ZNK5boost14dynamic_bitsetImNSt3__19allocatorImEEE14m_do_find_fromEm
000000000038c6c4	mov	x22, x0
000000000038c6c8	cmn	x22, #0x1
000000000038c6cc	b.eq	0x38c6f8
000000000038c6d0	ldr	x8, [x19]
000000000038c6d4	add	x1, x8, x22, lsl #5
000000000038c6d8	add	x0, sp, #0x8
000000000038c6dc	mov	x2, x1
000000000038c6e0	bl	__ZNSt3__16__treeIPK6CDBondNS_4lessIS3_EENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS3_JRKS3_EEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
000000000038c6e4	mov	x0, x21
000000000038c6e8	mov	x1, x22
000000000038c6ec	bl	__ZNK5boost14dynamic_bitsetImNSt3__19allocatorImEEE9find_nextEm
000000000038c6f0	mov	x22, x0
000000000038c6f4	b	0x38c6c8
000000000038c6f8	add	x1, sp, #0x8
000000000038c6fc	mov	x0, x20
000000000038c700	bl	__ZNSt3__16vectorINS_3setIPK6CDBondNS_4lessIS4_EENS_9allocatorIS4_EEEENS7_IS9_EEE9push_backB8ue170006ERKS9_
000000000038c704	ldr	x1, [sp, #0x10]
000000000038c708	add	x0, sp, #0x8
000000000038c70c	bl	__ZNSt3__16__treeIPK6CDBondNS_4lessIS3_EENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
000000000038c710	ldr	x9, [x25, #0x8]
000000000038c714	cbz	x9, 0x38c728
000000000038c718	mov	x8, x9
000000000038c71c	ldr	x9, [x9]
000000000038c720	cbnz	x9, 0x38c718
000000000038c724	b	0x38c73c
000000000038c728	ldr	x8, [x25, #0x10]
000000000038c72c	ldr	x9, [x8]
000000000038c730	cmp	x9, x25
000000000038c734	mov	x25, x8
000000000038c738	b.ne	0x38c728
000000000038c73c	mov	x25, x8
000000000038c740	cmp	x8, x23
000000000038c744	b.ne	0x38c6ac
000000000038c748	ldp	x29, x30, [sp, #0x60]
000000000038c74c	ldp	x20, x19, [sp, #0x50]
000000000038c750	ldp	x22, x21, [sp, #0x40]
000000000038c754	ldp	x24, x23, [sp, #0x30]
000000000038c758	ldp	x26, x25, [sp, #0x20]
000000000038c75c	add	sp, sp, #0x70
000000000038c760	ret
000000000038c764	b	0x38c768
000000000038c768	mov	x19, x0
000000000038c76c	ldr	x1, [sp, #0x10]
000000000038c770	add	x0, sp, #0x8
000000000038c774	bl	__ZNSt3__16__treeIPK6CDBondNS_4lessIS3_EENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
000000000038c778	mov	x0, x19
000000000038c77c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `RingFinder::Iterate()`

- **符号原名**：`__ZN10RingFinder7IterateEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：80 行

```asm
000000000038c4f8	stp	x22, x21, [sp, #-0x30]!
000000000038c4fc	stp	x20, x19, [sp, #0x10]
000000000038c500	stp	x29, x30, [sp, #0x20]
000000000038c504	add	x29, sp, #0x20
000000000038c508	mov	x19, x0
000000000038c50c	mov	x21, x0
000000000038c510	ldr	x1, [x21, #0x50]!
000000000038c514	sub	x0, x21, #0x8
000000000038c518	bl	__ZNSt3__16__treeIN5boost14dynamic_bitsetImNS_9allocatorImEEEENS_4lessIS5_EENS3_IS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000038c51c	stp	x21, xzr, [x21, #-0x8]
000000000038c520	str	xzr, [x21, #0x8]
000000000038c524	ldp	x20, x21, [x21, #-0x38]
000000000038c528	cmp	x20, x21
000000000038c52c	b.eq	0x38c568
000000000038c530	mov	x0, x19
000000000038c534	mov	x1, x20
000000000038c538	bl	__ZN10RingFinder4SendERNS_4NodeE
000000000038c53c	add	x20, x20, #0x58
000000000038c540	cmp	x20, x21
000000000038c544	b.ne	0x38c530
000000000038c548	ldp	x20, x21, [x19, #0x18]
000000000038c54c	cmp	x20, x21
000000000038c550	b.eq	0x38c568
000000000038c554	mov	x0, x19
000000000038c558	mov	x1, x20
000000000038c55c	bl	__ZN10RingFinder7ReceiveERNS_4NodeE
000000000038c560	add	x20, x20, #0x58
000000000038c564	b	0x38c54c
000000000038c568	mov	x0, x19
000000000038c56c	bl	__ZN10RingFinder12SelectCyclesEv
000000000038c570	ldr	x8, [x19, #0x30]
000000000038c574	add	x8, x8, #0x1
000000000038c578	str	x8, [x19, #0x30]
000000000038c57c	ldrb	w9, [x19, #0x90]
000000000038c580	cbz	w9, 0x38c5e8
000000000038c584	ldp	x9, x10, [x19, #0x18]
000000000038c588	cmp	x9, x10
000000000038c58c	b.eq	0x38c5e0
000000000038c590	mov	x11, #0x0
000000000038c594	mov	x12, #0x6db7
000000000038c598	movk	x12, #0xb6db, lsl #16
000000000038c59c	movk	x12, #0xdb6d, lsl #32
000000000038c5a0	movk	x12, #0x6db6, lsl #48
000000000038c5a4	mov	w13, #0x2ee0
000000000038c5a8	mov	x14, x9
000000000038c5ac	ldp	x16, x15, [x14, #0x28]
000000000038c5b0	sub	x15, x15, x16
000000000038c5b4	asr	x15, x15, #3
000000000038c5b8	ldp	x17, x16, [x14, #0x40]
000000000038c5bc	sub	x16, x16, x17
000000000038c5c0	asr	x16, x16, #3
000000000038c5c4	madd	x11, x15, x12, x11
000000000038c5c8	madd	x11, x16, x12, x11
000000000038c5cc	cmp	x11, x13
000000000038c5d0	b.hi	0x38c624
000000000038c5d4	add	x14, x14, #0x58
000000000038c5d8	cmp	x14, x10
000000000038c5dc	b.ne	0x38c5ac
000000000038c5e0	sub	x9, x10, x9
000000000038c5e4	b	0x38c600
000000000038c5e8	ldr	x9, [x19, #0x70]
000000000038c5ec	ldrsw	x10, [x19, #0x40]
000000000038c5f0	cmp	x9, x10
000000000038c5f4	b.hs	0x38c624
000000000038c5f8	ldp	x10, x9, [x19, #0x18]
000000000038c5fc	sub	x9, x9, x10
000000000038c600	asr	x9, x9, #3
000000000038c604	mov	x10, #0x8ba3
000000000038c608	movk	x10, #0xba2e, lsl #16
000000000038c60c	movk	x10, #0xa2e8, lsl #32
000000000038c610	movk	x10, #0x2e8b, lsl #48
000000000038c614	mul	x9, x9, x10
000000000038c618	cmp	x8, x9
000000000038c61c	cset	w0, ls
000000000038c620	b	0x38c628
000000000038c624	mov	w0, #0x0
000000000038c628	ldp	x29, x30, [sp, #0x20]
000000000038c62c	ldp	x20, x19, [sp, #0x10]
000000000038c630	ldp	x22, x21, [sp], #0x30
000000000038c634	ret
```

### `RingFinder::InitializeNode(RingFinder::Node&)`

- **符号原名**：`__ZN10RingFinder14InitializeNodeERNS_4NodeE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：68 行

```asm
000000000038cd8c	sub	sp, sp, #0x90
000000000038cd90	stp	x26, x25, [sp, #0x40]
000000000038cd94	stp	x24, x23, [sp, #0x50]
000000000038cd98	stp	x22, x21, [sp, #0x60]
000000000038cd9c	stp	x20, x19, [sp, #0x70]
000000000038cda0	stp	x29, x30, [sp, #0x80]
000000000038cda4	add	x29, sp, #0x80
000000000038cda8	ldp	x22, x23, [x1, #0x8]
000000000038cdac	cmp	x22, x23
000000000038cdb0	b.eq	0x38ce64
000000000038cdb4	mov	x19, x1
000000000038cdb8	mov	x20, x0
000000000038cdbc	add	x21, x1, #0x28
000000000038cdc0	mov	w24, #0x1
000000000038cdc4	ldr	x25, [x22]
000000000038cdc8	movi.2d	v0, #0000000000000000
000000000038cdcc	stp	q0, q0, [sp]
000000000038cdd0	ldp	x8, x9, [x20]
000000000038cdd4	add	x10, x8, x25, lsl #5
000000000038cdd8	ldr	x11, [x19, #0x20]
000000000038cddc	ldp	x12, x10, [x10, #0x10]
000000000038cde0	cmp	x12, x11
000000000038cde4	csel	x10, x10, x12, eq
000000000038cde8	stp	x10, x10, [sp, #0x20]
000000000038cdec	str	x25, [sp, #0x30]
000000000038cdf0	sub	x8, x9, x8
000000000038cdf4	asr	x1, x8, #5
000000000038cdf8	mov	x0, sp
000000000038cdfc	mov	w2, #0x0
000000000038ce00	bl	__ZN5boost14dynamic_bitsetImNSt3__19allocatorImEEE6resizeEmb
000000000038ce04	ldr	x8, [sp]
000000000038ce08	lsr	x9, x25, #3
000000000038ce0c	and	x9, x9, #0x1ffffffffffffff8
000000000038ce10	lsl	x10, x24, x25
000000000038ce14	ldr	x11, [x8, x9]
000000000038ce18	orr	x10, x11, x10
000000000038ce1c	str	x10, [x8, x9]
000000000038ce20	ldp	x8, x9, [x19, #0x30]
000000000038ce24	cmp	x8, x9
000000000038ce28	b.eq	0x38ce3c
000000000038ce2c	mov	x1, sp
000000000038ce30	mov	x0, x21
000000000038ce34	bl	__ZNSt3__16vectorIN10RingFinder11PathMessageENS_9allocatorIS2_EEE22__construct_one_at_endB8ue170006IJRKS2_EEEvDpOT_
000000000038ce38	b	0x38ce48
000000000038ce3c	mov	x1, sp
000000000038ce40	mov	x0, x21
000000000038ce44	bl	__ZNSt3__16vectorIN10RingFinder11PathMessageENS_9allocatorIS2_EEE21__push_back_slow_pathIRKS2_EEvOT_
000000000038ce48	ldr	x0, [sp]
000000000038ce4c	cbz	x0, 0x38ce58
000000000038ce50	str	x0, [sp, #0x8]
000000000038ce54	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000038ce58	add	x22, x22, #0x8
000000000038ce5c	cmp	x22, x23
000000000038ce60	b.ne	0x38cdc4
000000000038ce64	ldp	x29, x30, [sp, #0x80]
000000000038ce68	ldp	x20, x19, [sp, #0x70]
000000000038ce6c	ldp	x22, x21, [sp, #0x60]
000000000038ce70	ldp	x24, x23, [sp, #0x50]
000000000038ce74	ldp	x26, x25, [sp, #0x40]
000000000038ce78	add	sp, sp, #0x90
000000000038ce7c	ret
000000000038ce80	mov	x19, x0
000000000038ce84	ldr	x0, [sp]
000000000038ce88	cbz	x0, 0x38ce94
000000000038ce8c	str	x0, [sp, #0x8]
000000000038ce90	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000038ce94	mov	x0, x19
000000000038ce98	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `RingFinder::FindRings(CDFragment const&, RingFinder::RingSearchMode)`

- **符号原名**：`__ZN10RingFinder9FindRingsERK10CDFragmentNS_14RingSearchModeE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：67 行

```asm
000000000038ba0c	stp	x24, x23, [sp, #-0x40]!
000000000038ba10	stp	x22, x21, [sp, #0x10]
000000000038ba14	stp	x20, x19, [sp, #0x20]
000000000038ba18	stp	x29, x30, [sp, #0x30]
000000000038ba1c	add	x29, sp, #0x30
000000000038ba20	mov	x21, x2
000000000038ba24	mov	x20, x1
000000000038ba28	mov	x19, x0
000000000038ba2c	ldp	x23, x8, [x0, #0x98]
000000000038ba30	cmp	x8, x23
000000000038ba34	b.eq	0x38ba54
000000000038ba38	sub	x22, x8, #0x18
000000000038ba3c	ldur	x1, [x8, #-0x10]
000000000038ba40	mov	x0, x22
000000000038ba44	bl	__ZNSt3__16__treeIPK6CDBondNS_4lessIS3_EENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
000000000038ba48	mov	x8, x22
000000000038ba4c	cmp	x22, x23
000000000038ba50	b.ne	0x38ba38
000000000038ba54	str	x23, [x19, #0xa0]
000000000038ba58	cmp	w21, #0x1
000000000038ba5c	cset	w8, eq
000000000038ba60	strb	w8, [x19, #0x90]
000000000038ba64	mov	x0, x19
000000000038ba68	mov	x1, x20
000000000038ba6c	bl	__ZN10RingFinder22InitializeWithFragmentERK10CDFragment
000000000038ba70	ldr	w8, [x19, #0x40]
000000000038ba74	cmp	w8, #0x1
000000000038ba78	b.lt	0x38bb04
000000000038ba7c	mov	x0, x19
000000000038ba80	bl	__ZN10RingFinder7IterateEv
000000000038ba84	tbnz	w0, #0x0, 0x38ba7c
000000000038ba88	mov	x0, x19
000000000038ba8c	bl	__ZN10RingFinder16ExtractBondRingsEv
000000000038ba90	add	x0, x19, #0x60
000000000038ba94	mov	x20, x19
000000000038ba98	ldr	x1, [x20, #0x68]!
000000000038ba9c	bl	__ZNSt3__16__treeIN5boost14dynamic_bitsetImNS_9allocatorImEEEENS_4lessIS5_EENS3_IS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000038baa0	str	x20, [x19, #0x60]
000000000038baa4	str	xzr, [x19, #0x70]
000000000038baa8	str	xzr, [x20]
000000000038baac	ldr	x8, [x19]
000000000038bab0	str	x8, [x19, #0x8]
000000000038bab4	ldp	x22, x20, [x19, #0x18]
000000000038bab8	cmp	x20, x22
000000000038babc	b.eq	0x38badc
000000000038bac0	add	x21, x19, #0x28
000000000038bac4	sub	x20, x20, #0x58
000000000038bac8	mov	x0, x21
000000000038bacc	mov	x1, x20
000000000038bad0	bl	__ZNSt3__19allocatorIN10RingFinder4NodeEE7destroyB8ue170006EPS2_
000000000038bad4	cmp	x20, x22
000000000038bad8	b.ne	0x38bac4
000000000038badc	str	x22, [x19, #0x20]
000000000038bae0	add	x0, x19, #0x78
000000000038bae4	bl	__ZNSt3__16vectorIN5boost14dynamic_bitsetImNS_9allocatorImEEEENS3_IS5_EEE7__clearB8ue170006Ev
000000000038bae8	ldr	x1, [x19, #0x50]!
000000000038baec	sub	x0, x19, #0x8
000000000038baf0	bl	__ZNSt3__16__treeIN5boost14dynamic_bitsetImNS_9allocatorImEEEENS_4lessIS5_EENS3_IS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000038baf4	stp	x19, xzr, [x19, #-0x8]
000000000038baf8	str	xzr, [x19, #0x8]
000000000038bafc	strb	wzr, [x19, #0x40]
000000000038bb00	stur	xzr, [x19, #-0x18]
000000000038bb04	ldp	x29, x30, [sp, #0x30]
000000000038bb08	ldp	x20, x19, [sp, #0x20]
000000000038bb0c	ldp	x22, x21, [sp, #0x10]
000000000038bb10	ldp	x24, x23, [sp], #0x40
000000000038bb14	ret
```

### `RingFinder::SelectCycles()`

- **符号原名**：`__ZN10RingFinder12SelectCyclesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：67 行

```asm
000000000038d9c0	sub	sp, sp, #0x60
000000000038d9c4	stp	x24, x23, [sp, #0x20]
000000000038d9c8	stp	x22, x21, [sp, #0x30]
000000000038d9cc	stp	x20, x19, [sp, #0x40]
000000000038d9d0	stp	x29, x30, [sp, #0x50]
000000000038d9d4	add	x29, sp, #0x50
000000000038d9d8	mov	x19, x0
000000000038d9dc	ldr	x1, [x0, #0x48]
000000000038d9e0	add	x2, x0, #0x50
000000000038d9e4	mov	x0, sp
000000000038d9e8	bl	__ZNSt3__16vectorIN5boost14dynamic_bitsetImNS_9allocatorImEEEENS3_IS5_EEEC2INS_21__tree_const_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEELi0EEET_SF_
000000000038d9ec	ldp	x0, x1, [sp]
000000000038d9f0	subs	x8, x1, x0
000000000038d9f4	asr	x8, x8, #5
000000000038d9f8	clz	x8, x8
000000000038d9fc	mov	w9, #0x7e
000000000038da00	sub	x8, x9, x8, lsl #1
000000000038da04	cmp	x1, x0
000000000038da08	csel	x2, xzr, x8, eq
000000000038da0c	mov	w3, #0x1
000000000038da10	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERZN10RingFinder12SelectCyclesEvE3$_0PN5boost14dynamic_bitsetImNS_9allocatorImEEEELb0EEEvT1_SB_T0_NS_15iterator_traitsISB_E15difference_typeEb
000000000038da14	ldp	x20, x22, [sp]
000000000038da18	cmp	x20, x22
000000000038da1c	b.eq	0x38da80
000000000038da20	add	x21, x19, #0x60
000000000038da24	add	x23, x19, #0x68
000000000038da28	mov	x0, x21
000000000038da2c	mov	x1, x20
000000000038da30	bl	__ZNSt3__16__treeIN5boost14dynamic_bitsetImNS_9allocatorImEEEENS_4lessIS5_EENS3_IS5_EEE4findIS5_EENS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEERKT_
000000000038da34	cmp	x23, x0
000000000038da38	b.ne	0x38da74
000000000038da3c	mov	x0, x19
000000000038da40	mov	x1, x20
000000000038da44	bl	__ZN10RingFinder23ProcessAndValidateCycleERKN5boost14dynamic_bitsetImNSt3__19allocatorImEEEE
000000000038da48	cbz	w0, 0x38da5c
000000000038da4c	mov	x0, x21
000000000038da50	mov	x1, x20
000000000038da54	mov	x2, x20
000000000038da58	bl	__ZNSt3__16__treeIN5boost14dynamic_bitsetImNS_9allocatorImEEEENS_4lessIS5_EENS3_IS5_EEE25__emplace_unique_key_argsIS5_JRKS5_EEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000038da5c	ldrb	w8, [x19, #0x90]
000000000038da60	cbnz	w8, 0x38da74
000000000038da64	ldr	x8, [x19, #0x70]
000000000038da68	ldrsw	x9, [x19, #0x40]
000000000038da6c	cmp	x8, x9
000000000038da70	b.hs	0x38da80
000000000038da74	add	x20, x20, #0x20
000000000038da78	cmp	x20, x22
000000000038da7c	b.ne	0x38da28
000000000038da80	mov	x8, sp
000000000038da84	str	x8, [sp, #0x18]
000000000038da88	add	x0, sp, #0x18
000000000038da8c	bl	__ZNSt3__16vectorIN5boost14dynamic_bitsetImNS_9allocatorImEEEENS3_IS5_EEE16__destroy_vectorclB8ue170006Ev
000000000038da90	ldp	x29, x30, [sp, #0x50]
000000000038da94	ldp	x20, x19, [sp, #0x40]
000000000038da98	ldp	x22, x21, [sp, #0x30]
000000000038da9c	ldp	x24, x23, [sp, #0x20]
000000000038daa0	add	sp, sp, #0x60
000000000038daa4	ret
000000000038daa8	b	0x38dab0
000000000038daac	b	0x38dab0
000000000038dab0	mov	x19, x0
000000000038dab4	mov	x8, sp
000000000038dab8	str	x8, [sp, #0x18]
000000000038dabc	add	x0, sp, #0x18
000000000038dac0	bl	__ZNSt3__16vectorIN5boost14dynamic_bitsetImNS_9allocatorImEEEENS3_IS5_EEE16__destroy_vectorclB8ue170006Ev
000000000038dac4	mov	x0, x19
000000000038dac8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `RingFinder::PathMessage* std::__1::__uninitialized_allocator_copy_impl[abi:ue170006]<std::__1::allocator<RingFinder::PathMessage>, RingFinder::PathMessage*, RingFinder::PathMessage*, RingFinder::PathMessage*>(std::__1::allocator<RingFinder::PathMessage>&, RingFinder::PathMessage*, RingFinder::PathMessage*, RingFinder::PathMessage*)`

- **符号原名**：`__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorIN10RingFinder11PathMessageEEEPS3_S5_S5_EET2_RT_T0_T1_S6_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：50 行

```asm
000000000038fb84	sub	sp, sp, #0x60
000000000038fb88	stp	x22, x21, [sp, #0x30]
000000000038fb8c	stp	x20, x19, [sp, #0x40]
000000000038fb90	stp	x29, x30, [sp, #0x50]
000000000038fb94	add	x29, sp, #0x50
000000000038fb98	mov	x19, x3
000000000038fb9c	stp	x3, x3, [sp, #0x20]
000000000038fba0	add	x8, sp, #0x20
000000000038fba4	stp	x0, x8, [sp]
000000000038fba8	add	x8, sp, #0x28
000000000038fbac	str	x8, [sp, #0x10]
000000000038fbb0	strb	wzr, [sp, #0x18]
000000000038fbb4	cmp	x1, x2
000000000038fbb8	b.eq	0x38fc10
000000000038fbbc	mov	x20, x2
000000000038fbc0	mov	x21, x1
000000000038fbc4	stp	xzr, xzr, [x19, #0x8]
000000000038fbc8	str	xzr, [x19]
000000000038fbcc	ldp	x1, x2, [x21]
000000000038fbd0	sub	x8, x2, x1
000000000038fbd4	asr	x3, x8, #3
000000000038fbd8	mov	x0, x19
000000000038fbdc	bl	__ZNSt3__16vectorImNS_9allocatorImEEE16__init_with_sizeB8ue170006IPmS5_EEvT_T0_m
000000000038fbe0	ldr	x8, [x21, #0x18]
000000000038fbe4	str	x8, [x19, #0x18]
000000000038fbe8	ldr	q0, [x21, #0x20]
000000000038fbec	ldr	x8, [x21, #0x30]
000000000038fbf0	str	x8, [x19, #0x30]
000000000038fbf4	str	q0, [x19, #0x20]
000000000038fbf8	ldr	x8, [sp, #0x28]
000000000038fbfc	add	x19, x8, #0x38
000000000038fc00	str	x19, [sp, #0x28]
000000000038fc04	add	x21, x21, #0x38
000000000038fc08	cmp	x21, x20
000000000038fc0c	b.ne	0x38fbc4
000000000038fc10	mov	w8, #0x1
000000000038fc14	strb	w8, [sp, #0x18]
000000000038fc18	mov	x0, sp
000000000038fc1c	bl	__ZNSt3__128__exception_guard_exceptionsINS_29_AllocatorDestroyRangeReverseINS_9allocatorIN10RingFinder11PathMessageEEEPS4_EEED2B8ue170006Ev
000000000038fc20	mov	x0, x19
000000000038fc24	ldp	x29, x30, [sp, #0x50]
000000000038fc28	ldp	x20, x19, [sp, #0x40]
000000000038fc2c	ldp	x22, x21, [sp, #0x30]
000000000038fc30	add	sp, sp, #0x60
000000000038fc34	ret
000000000038fc38	mov	x19, x0
000000000038fc3c	mov	x0, sp
000000000038fc40	bl	__ZNSt3__128__exception_guard_exceptionsINS_29_AllocatorDestroyRangeReverseINS_9allocatorIN10RingFinder11PathMessageEEEPS4_EEED2B8ue170006Ev
000000000038fc44	mov	x0, x19
000000000038fc48	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `RingFinder::GetRingsForBond(CDBond const*) const`

- **符号原名**：`__ZNK10RingFinder15GetRingsForBondEPK6CDBond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：45 行

```asm
000000000038c780	sub	sp, sp, #0x40
000000000038c784	stp	x22, x21, [sp, #0x10]
000000000038c788	stp	x20, x19, [sp, #0x20]
000000000038c78c	stp	x29, x30, [sp, #0x30]
000000000038c790	add	x29, sp, #0x30
000000000038c794	stp	xzr, xzr, [x8]
000000000038c798	str	xzr, [x8, #0x10]
000000000038c79c	ldp	x21, x22, [x0, #0x98]
000000000038c7a0	cmp	x21, x22
000000000038c7a4	b.eq	0x38c808
000000000038c7a8	mov	x20, x1
000000000038c7ac	mov	x19, x8
000000000038c7b0	mov	x8, x21
000000000038c7b4	ldr	x10, [x8, #0x8]!
000000000038c7b8	cbz	x10, 0x38c7fc
000000000038c7bc	mov	x9, x8
000000000038c7c0	ldr	x11, [x10, #0x20]
000000000038c7c4	add	x12, x10, #0x8
000000000038c7c8	cmp	x11, x20
000000000038c7cc	csel	x11, x12, x10, lo
000000000038c7d0	csel	x9, x9, x10, lo
000000000038c7d4	ldr	x10, [x11]
000000000038c7d8	cbnz	x10, 0x38c7c0
000000000038c7dc	cmp	x9, x8
000000000038c7e0	b.eq	0x38c7fc
000000000038c7e4	ldr	x8, [x9, #0x20]
000000000038c7e8	cmp	x8, x20
000000000038c7ec	b.hi	0x38c7fc
000000000038c7f0	mov	x0, x19
000000000038c7f4	mov	x1, x21
000000000038c7f8	bl	__ZNSt3__16vectorINS_3setIPK6CDBondNS_4lessIS4_EENS_9allocatorIS4_EEEENS7_IS9_EEE9push_backB8ue170006ERKS9_
000000000038c7fc	add	x21, x21, #0x18
000000000038c800	cmp	x21, x22
000000000038c804	b.ne	0x38c7b0
000000000038c808	ldp	x29, x30, [sp, #0x30]
000000000038c80c	ldp	x20, x19, [sp, #0x20]
000000000038c810	ldp	x22, x21, [sp, #0x10]
000000000038c814	add	sp, sp, #0x40
000000000038c818	ret
000000000038c81c	mov	x20, x0
000000000038c820	str	x19, [sp, #0x8]
000000000038c824	add	x0, sp, #0x8
000000000038c828	bl	__ZNSt3__16vectorINS_3setIPK6CDBondNS_4lessIS4_EENS_9allocatorIS4_EEEENS7_IS9_EEE16__destroy_vectorclB8ue170006Ev
000000000038c82c	mov	x0, x20
000000000038c830	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `RingFinder::Node::~Node()`

- **符号原名**：`__ZN10RingFinder4NodeD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
000000000038cd00	sub	sp, sp, #0x30
000000000038cd04	stp	x20, x19, [sp, #0x10]
000000000038cd08	stp	x29, x30, [sp, #0x20]
000000000038cd0c	add	x29, sp, #0x20
000000000038cd10	mov	x19, x0
000000000038cd14	add	x8, x0, #0x40
000000000038cd18	str	x8, [sp, #0x8]
000000000038cd1c	add	x0, sp, #0x8
000000000038cd20	bl	__ZNSt3__16vectorIN10RingFinder11PathMessageENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
000000000038cd24	add	x8, x19, #0x28
000000000038cd28	str	x8, [sp, #0x8]
000000000038cd2c	add	x0, sp, #0x8
000000000038cd30	bl	__ZNSt3__16vectorIN10RingFinder11PathMessageENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
000000000038cd34	ldr	x0, [x19, #0x8]
000000000038cd38	cbz	x0, 0x38cd44
000000000038cd3c	str	x0, [x19, #0x10]
000000000038cd40	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000038cd44	mov	x0, x19
000000000038cd48	ldp	x29, x30, [sp, #0x20]
000000000038cd4c	ldp	x20, x19, [sp, #0x10]
000000000038cd50	add	sp, sp, #0x30
000000000038cd54	ret
```

### `RingFinder::IsBondInRing(CDBond const*) const`

- **符号原名**：`__ZNK10RingFinder12IsBondInRingEPK6CDBond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
000000000038c94c	sub	sp, sp, #0x40
000000000038c950	stp	x20, x19, [sp, #0x20]
000000000038c954	stp	x29, x30, [sp, #0x30]
000000000038c958	add	x29, sp, #0x30
000000000038c95c	mov	x20, sp
000000000038c960	mov	x8, sp
000000000038c964	bl	__ZNK10RingFinder15GetRingsForBondEPK6CDBond
000000000038c968	ldp	x9, x8, [sp]
000000000038c96c	cmp	x8, x9
000000000038c970	cset	w19, ne
000000000038c974	str	x20, [sp, #0x18]
000000000038c978	add	x0, sp, #0x18
000000000038c97c	bl	__ZNSt3__16vectorINS_3setIPK6CDBondNS_4lessIS4_EENS_9allocatorIS4_EEEENS7_IS9_EEE16__destroy_vectorclB8ue170006Ev
000000000038c980	mov	x0, x19
000000000038c984	ldp	x29, x30, [sp, #0x30]
000000000038c988	ldp	x20, x19, [sp, #0x20]
000000000038c98c	add	sp, sp, #0x40
000000000038c990	ret
```

### `RingFinder::FindBondIndex(CDBond const*) const`

- **符号原名**：`__ZNK10RingFinder13FindBondIndexEPK6CDBond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
000000000038cccc	ldp	x8, x9, [x0]
000000000038ccd0	cmp	x8, x9
000000000038ccd4	b.eq	0x38ccf8
000000000038ccd8	mov	x0, #0x0
000000000038ccdc	ldr	x10, [x8]
000000000038cce0	cmp	x10, x1
000000000038cce4	b.eq	0x38ccfc
000000000038cce8	add	x0, x0, #0x1
000000000038ccec	add	x8, x8, #0x20
000000000038ccf0	cmp	x8, x9
000000000038ccf4	b.ne	0x38ccdc
000000000038ccf8	mov	x0, #-0x1
000000000038ccfc	ret
```

### `RingFinder::FindAtomIndex(CDAtom const*) const`

- **符号原名**：`__ZNK10RingFinder13FindAtomIndexEPK6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
000000000038cd58	ldp	x8, x9, [x0, #0x18]
000000000038cd5c	cmp	x8, x9
000000000038cd60	b.eq	0x38cd84
000000000038cd64	mov	x0, #0x0
000000000038cd68	ldr	x10, [x8]
000000000038cd6c	cmp	x10, x1
000000000038cd70	b.eq	0x38cd88
000000000038cd74	add	x0, x0, #0x1
000000000038cd78	add	x8, x8, #0x58
000000000038cd7c	cmp	x8, x9
000000000038cd80	b.ne	0x38cd68
000000000038cd84	mov	x0, #-0x1
000000000038cd88	ret
```

