# 类反汇编规范：`SNParentHydrideBridgedRing`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：41

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNParentHydrideBridgedRing::MAINRING_CANDIDATE::BEST_MAINRING::operator()(SNParentHydrideBridgedRing::MAINRING_CANDIDATE const&, SNParentHydrideBridgedRing::MAINRING_CANDIDATE const&) const` | 19 | Medium |
| `SNParentHydrideBridgedRing::MAINRING_CANDIDATE::operator==(SNParentHydrideBridgedRing::MAINRING_CANDIDATE const&) const` | 11 | Medium |
| `SNParentHydrideBridgedRing::BRIDGE_INFO::BEST_MAINBRIDGE::operator()(SNParentHydrideBridgedRing::BRIDGE_INFO const&, SNParentHydrideBridgedRing::BRIDGE_INFO const&) const` | 54 | Complex |
| `SNParentHydrideBridgedRing::BRIDGE_INFO::SORT_SECONDARY_BRIDGES::operator()(SNParentHydrideBridgedRing::BRIDGE_INFO const&, SNParentHydrideBridgedRing::BRIDGE_INFO const&) const` | 72 | Complex |
| `SNParentHydrideBridgedRing::BRIDGE_INFO::operator==(SNParentHydrideBridgedRing::BRIDGE_INFO const&) const` | 33 | Complex |
| `SNParentHydrideBridgedRing::BRIDGED_RING::operator<(SNParentHydrideBridgedRing::BRIDGED_RING const&) const` | 92 | Complex |
| `SNParentHydrideBridgedRing::BRIDGED_RING::operator==(SNParentHydrideBridgedRing::BRIDGED_RING const&) const` | 67 | Complex |
| `SNParentHydrideBridgedRing::SNParentHydrideBridgedRing(SNNamedObject const*, ccSet const&, molecularBaseType)` | 77 | Complex |
| `SNParentHydrideBridgedRing::SNParentHydrideBridgedRing(SNNamedObject const*, ccSet const&, molecularBaseType)` | 1 | Trivial/Inline |
| `SNParentHydrideBridgedRing::SNParentHydrideBridgedRing(SNNamedObject const*, std::__1::vector<std::__1::vector<int, std::__1::allocator<int>>, std::__1::allocator<std::__1::vector<int, std::__1::allocator<int>>>> const&, molecularBaseType)` | 77 | Complex |
| `SNParentHydrideBridgedRing::SNParentHydrideBridgedRing(SNNamedObject const*, std::__1::vector<std::__1::vector<int, std::__1::allocator<int>>, std::__1::allocator<std::__1::vector<int, std::__1::allocator<int>>>> const&, molecularBaseType)` | 1 | Trivial/Inline |
| `SNParentHydrideBridgedRing::UpdateChainData()` | 18 | Medium |
| `SNParentHydrideBridgedRing::AnnexMainRingInBridgedSystem()` | 2131 | Complex |
| `SNParentHydrideBridgedRing::GetSetFromChain(ccMolecule const&, std::__1::vector<int, std::__1::allocator<int>> const&, ccSet&, ccSet&) const` | 38 | Complex |
| `SNParentHydrideBridgedRing::GetName(bool&, bool&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 286 | Complex |
| `SNParentHydrideBridgedRing::GetPossibleChains() const` | 1670 | Complex |
| `SNParentHydrideBridgedRing::~SNParentHydrideBridgedRing()` | 1 | Trivial/Inline |
| `SNParentHydrideBridgedRing::~SNParentHydrideBridgedRing()` | 5 | Medium |
| `SNParentHydrideBridgedRing::Initialize()` | 11 | Medium |
| `SNParentHydrideBridgedRing::UseIndicatedHydrogen() const` | 2 | Trivial/Inline |
| `SNParentHydrideBridgedRing::GetBridgeAtoms() const` | 2 | Trivial/Inline |
| `SNParentHydrideBridgedRing::GetBridgeheadAtoms() const` | 2 | Trivial/Inline |
| `SNParentHydrideBridgedRing::GetBridgeSegments() const` | 2 | Trivial/Inline |
| `SNParentHydrideBridgedRing::BRIDGE_INFO::BRIDGE_INFO()` | 68 | Complex |
| `SNParentHydrideBridgedRing::BRIDGE_INFO::~BRIDGE_INFO()` | 34 | Complex |
| `SNParentHydrideBridgedRing::BRIDGE_INFO* std::__1::__uninitialized_allocator_copy_impl[abi:ue170006]<std::__1::allocator<SNParentHydrideBridgedRing::BRIDGE_INFO>, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*>(std::__1::allocator<SNParentHydrideBridgedRing::BRIDGE_INFO>&, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*)` | 32 | Medium |
| `SNParentHydrideBridgedRing::BRIDGE_INFO::BRIDGE_INFO(SNParentHydrideBridgedRing::BRIDGE_INFO const&)` | 218 | Complex |
| `SNParentHydrideBridgedRing::~SNParentHydrideBridgedRing()` | 27 | Medium |
| `SNParentHydrideBridgedRing::MAINRING_CANDIDATE* std::__1::__partition_with_equals_on_left[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedRing::MAINRING_CANDIDATE*, SNParentHydrideBridgedRing::MAINRING_CANDIDATE::BEST_MAINRING&>(SNParentHydrideBridgedRing::MAINRING_CANDIDATE*, SNParentHydrideBridgedRing::MAINRING_CANDIDATE*, SNParentHydrideBridgedRing::MAINRING_CANDIDATE::BEST_MAINRING&)` | 131 | Complex |
| `SNParentHydrideBridgedRing::MAINRING_CANDIDATE* std::__1::__partial_sort_impl[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedRing::MAINRING_CANDIDATE::BEST_MAINRING&, SNParentHydrideBridgedRing::MAINRING_CANDIDATE*, SNParentHydrideBridgedRing::MAINRING_CANDIDATE*>(SNParentHydrideBridgedRing::MAINRING_CANDIDATE*, SNParentHydrideBridgedRing::MAINRING_CANDIDATE*, SNParentHydrideBridgedRing::MAINRING_CANDIDATE*, SNParentHydrideBridgedRing::MAINRING_CANDIDATE::BEST_MAINRING&)` | 125 | Complex |
| `SNParentHydrideBridgedRing::MAINRING_CANDIDATE* std::__1::__floyd_sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedRing::MAINRING_CANDIDATE::BEST_MAINRING&, SNParentHydrideBridgedRing::MAINRING_CANDIDATE*>(SNParentHydrideBridgedRing::MAINRING_CANDIDATE*, SNParentHydrideBridgedRing::MAINRING_CANDIDATE::BEST_MAINRING&, std::__1::iterator_traits<SNParentHydrideBridgedRing::MAINRING_CANDIDATE*>::difference_type)` | 50 | Complex |
| `SNParentHydrideBridgedRing::BRIDGE_INFO* std::__1::__partition_with_equals_on_left[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO::BEST_MAINBRIDGE&>(SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO::BEST_MAINBRIDGE&)` | 91 | Complex |
| `SNParentHydrideBridgedRing::BRIDGE_INFO::operator=(SNParentHydrideBridgedRing::BRIDGE_INFO&&)` | 61 | Complex |
| `SNParentHydrideBridgedRing::BRIDGE_INFO::BRIDGE_INFO(SNParentHydrideBridgedRing::BRIDGE_INFO&&)` | 208 | Complex |
| `SNParentHydrideBridgedRing::BRIDGE_INFO* std::__1::__partial_sort_impl[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedRing::BRIDGE_INFO::BEST_MAINBRIDGE&, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*>(SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO::BEST_MAINBRIDGE&)` | 71 | Complex |
| `SNParentHydrideBridgedRing::BRIDGE_INFO* std::__1::__floyd_sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedRing::BRIDGE_INFO::BEST_MAINBRIDGE&, SNParentHydrideBridgedRing::BRIDGE_INFO*>(SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO::BEST_MAINBRIDGE&, std::__1::iterator_traits<SNParentHydrideBridgedRing::BRIDGE_INFO*>::difference_type)` | 44 | Complex |
| `SNParentHydrideBridgedRing::BRIDGE_INFO::operator=(SNParentHydrideBridgedRing::BRIDGE_INFO const&)` | 72 | Complex |
| `SNParentHydrideBridgedRing::BRIDGE_INFO* std::__1::__uninitialized_allocator_move_if_noexcept[abi:ue170006]<std::__1::allocator<SNParentHydrideBridgedRing::BRIDGE_INFO>, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*>(std::__1::allocator<SNParentHydrideBridgedRing::BRIDGE_INFO>&, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*)` | 32 | Medium |
| `SNParentHydrideBridgedRing::BRIDGE_INFO* std::__1::__partition_with_equals_on_left[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO::SORT_SECONDARY_BRIDGES&>(SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO::SORT_SECONDARY_BRIDGES&)` | 91 | Complex |
| `SNParentHydrideBridgedRing::BRIDGE_INFO* std::__1::__partial_sort_impl[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedRing::BRIDGE_INFO::SORT_SECONDARY_BRIDGES&, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*>(SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO::SORT_SECONDARY_BRIDGES&)` | 71 | Complex |
| `SNParentHydrideBridgedRing::BRIDGE_INFO* std::__1::__floyd_sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedRing::BRIDGE_INFO::SORT_SECONDARY_BRIDGES&, SNParentHydrideBridgedRing::BRIDGE_INFO*>(SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO::SORT_SECONDARY_BRIDGES&, std::__1::iterator_traits<SNParentHydrideBridgedRing::BRIDGE_INFO*>::difference_type)` | 44 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNParentHydrideBridgedRing::AnnexMainRingInBridgedSystem()`

- **符号原名**：`__ZN26SNParentHydrideBridgedRing28AnnexMainRingInBridgedSystemEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：2131 行

```asm
00000000005bc770	stp	x28, x27, [sp, #-0x60]!
00000000005bc774	stp	x26, x25, [sp, #0x10]
00000000005bc778	stp	x24, x23, [sp, #0x20]
00000000005bc77c	stp	x22, x21, [sp, #0x30]
00000000005bc780	stp	x20, x19, [sp, #0x40]
00000000005bc784	stp	x29, x30, [sp, #0x50]
00000000005bc788	add	x29, sp, #0x50
00000000005bc78c	sub	sp, sp, #0xcb0
00000000005bc790	mov	x24, x0
00000000005bc794	ldr	x20, [x0, #0x518]
00000000005bc798	mov	x0, x20
00000000005bc79c	mov	w1, #0x0
00000000005bc7a0	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000005bc7a4	mov	x19, x0
00000000005bc7a8	ldr	x8, [x24]
00000000005bc7ac	ldr	x8, [x8, #0xe8]
00000000005bc7b0	mov	x0, x24
00000000005bc7b4	blr	x8
00000000005bc7b8	mov	w1, #-0x1
00000000005bc7bc	bl	__ZNK5ccSet7NextMemEi
00000000005bc7c0	mov	x21, x0
00000000005bc7c4	add	x22, x24, #0x360
00000000005bc7c8	add	x8, sp, #0x3e0
00000000005bc7cc	mov	x0, x19
00000000005bc7d0	mov	x1, x21
00000000005bc7d4	bl	__ZNK10ccRingInfo15GetRBlocksBondsEi
00000000005bc7d8	sub	x8, x29, #0xb8
00000000005bc7dc	add	x1, sp, #0x3e0
00000000005bc7e0	mov	x0, x22
00000000005bc7e4	bl	__ZNK5ccSetanERKS_
00000000005bc7e8	add	x0, sp, #0x3e0
00000000005bc7ec	bl	__ZN5ccSetD1Ev
00000000005bc7f0	add	x8, sp, #0xbf0
00000000005bc7f4	str	x19, [sp, #0x78]
00000000005bc7f8	mov	x0, x19
00000000005bc7fc	mov	x1, x21
00000000005bc800	mov	w2, #0x0
00000000005bc804	bl	__ZNK10ccRingInfo15GetRBlocksRingsEiNS_8RingTypeE
00000000005bc808	add	x0, sp, #0xbf0
00000000005bc80c	mov	w1, #-0x1
00000000005bc810	bl	__ZNK5ccSet7NextMemEi
00000000005bc814	mov	x1, x0
00000000005bc818	mov	w19, #0x0
00000000005bc81c	stur	w1, [x29, #-0x5c]
00000000005bc820	cmn	w1, #0x1
00000000005bc824	b.eq	0x5bc864
00000000005bc828	ldr	x8, [sp, #0x78]
00000000005bc82c	ldr	x8, [x8, #0x420]
00000000005bc830	ldr	x22, [x8, w1, sxtw #3]
00000000005bc834	ldr	w0, [x22, #0x54]
00000000005bc838	tbz	w0, #0x1f, 0x5bc84c
00000000005bc83c	mov	x0, x22
00000000005bc840	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005bc844	str	w0, [x22, #0x54]
00000000005bc848	ldur	w1, [x29, #-0x5c]
00000000005bc84c	cmp	w0, #0x6
00000000005bc850	cinc	w19, w19, gt
00000000005bc854	add	x0, sp, #0xbf0
00000000005bc858	bl	__ZNK5ccSet7NextMemEi
00000000005bc85c	mov	x1, x0
00000000005bc860	b	0x5bc81c
00000000005bc864	add	x1, sp, #0xbf0
00000000005bc868	ldr	x0, [sp, #0x78]
00000000005bc86c	bl	__Z16GetFRSPropertiesRK10ccRingInfoRK5ccSet
00000000005bc870	mov	x22, x0
00000000005bc874	sub	x0, x29, #0xb8
00000000005bc878	mov	w1, #-0x1
00000000005bc87c	bl	__ZNK5ccSet7NextMemEi
00000000005bc880	tst	w22, #0x1
00000000005bc884	ccmp	w19, #0x0, #0x0, ne
00000000005bc888	cset	w19, ne
00000000005bc88c	stur	w0, [x29, #-0x5c]
00000000005bc890	cmn	w0, #0x1
00000000005bc894	b.eq	0x5bc950
00000000005bc898	sub	x1, x29, #0x5c
00000000005bc89c	mov	x0, x20
00000000005bc8a0	bl	__Z13ccIsBondDelocRK10ccMoleculeRKi
00000000005bc8a4	cbz	w0, 0x5bc940
00000000005bc8a8	ldur	w1, [x29, #-0x5c]
00000000005bc8ac	add	x8, sp, #0x3e0
00000000005bc8b0	ldr	x0, [sp, #0x78]
00000000005bc8b4	mov	w2, #0x0
00000000005bc8b8	bl	__ZNK10ccRingInfo13GetBondsRingsEiNS_8RingTypeE
00000000005bc8bc	add	x0, sp, #0x3e0
00000000005bc8c0	mov	w1, #-0x1
00000000005bc8c4	bl	__ZNK5ccSet7NextMemEi
00000000005bc8c8	stur	w0, [x29, #-0x60]
00000000005bc8cc	cmn	w0, #0x1
00000000005bc8d0	b.eq	0x5bc938
00000000005bc8d4	ldr	x8, [sp, #0x78]
00000000005bc8d8	ldr	x8, [x8, #0x420]
00000000005bc8dc	ldr	x22, [x8, w0, sxtw #3]
00000000005bc8e0	ldr	w0, [x22, #0x54]
00000000005bc8e4	tbz	w0, #0x1f, 0x5bc8f4
00000000005bc8e8	mov	x0, x22
00000000005bc8ec	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005bc8f0	str	w0, [x22, #0x54]
00000000005bc8f4	cmp	w0, #0x6
00000000005bc8f8	b.ne	0x5bc928
00000000005bc8fc	tbnz	w19, #0x0, 0x5bc920
00000000005bc900	add	x8, sp, #0x280
00000000005bc904	ldr	x0, [sp, #0x78]
00000000005bc908	bl	__ZNK10ccRingInfo16GetNecklaceRingsEv
00000000005bc90c	ldr	w22, [sp, #0x2d0]
00000000005bc910	add	x0, sp, #0x280
00000000005bc914	bl	__ZN5ccSetD1Ev
00000000005bc918	cmn	w22, #0x1
00000000005bc91c	b.eq	0x5bc928
00000000005bc920	mov	w0, #0x485
00000000005bc924	bl	__Z16ThrowSNExceptioni
00000000005bc928	ldur	w1, [x29, #-0x60]
00000000005bc92c	add	x0, sp, #0x3e0
00000000005bc930	bl	__ZNK5ccSet7NextMemEi
00000000005bc934	b	0x5bc8c8
00000000005bc938	add	x0, sp, #0x3e0
00000000005bc93c	bl	__ZN5ccSetD1Ev
00000000005bc940	ldur	w1, [x29, #-0x5c]
00000000005bc944	sub	x0, x29, #0xb8
00000000005bc948	bl	__ZNK5ccSet7NextMemEi
00000000005bc94c	b	0x5bc88c
00000000005bc950	add	x8, sp, #0x3e0
00000000005bc954	ldr	x0, [sp, #0x78]
00000000005bc958	mov	x1, x21
00000000005bc95c	bl	__ZNK10ccRingInfo15GetRBlocksAtomsEi
00000000005bc960	add	x0, x24, #0x308
00000000005bc964	add	x8, sp, #0xb98
00000000005bc968	add	x1, sp, #0x3e0
00000000005bc96c	bl	__ZNK5ccSetanERKS_
00000000005bc970	add	x0, sp, #0x3e0
00000000005bc974	bl	__ZN5ccSetD1Ev
00000000005bc978	add	x8, sp, #0x280
00000000005bc97c	mov	x0, x20
00000000005bc980	mov	w1, #0x6
00000000005bc984	mov	w2, #0x0
00000000005bc988	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
00000000005bc98c	add	x8, sp, #0x3e0
00000000005bc990	add	x0, sp, #0xb98
00000000005bc994	add	x1, sp, #0x280
00000000005bc998	bl	__ZNK5ccSetanERKS_
00000000005bc99c	add	x8, sp, #0xb40
00000000005bc9a0	add	x0, sp, #0xb98
00000000005bc9a4	add	x1, sp, #0x3e0
00000000005bc9a8	bl	__ZNK5ccSetmiERKS_
00000000005bc9ac	add	x0, sp, #0x3e0
00000000005bc9b0	bl	__ZN5ccSetD1Ev
00000000005bc9b4	add	x0, sp, #0x280
00000000005bc9b8	bl	__ZN5ccSetD1Ev
00000000005bc9bc	add	x8, sp, #0xae8
00000000005bc9c0	ldr	x19, [sp, #0x78]
00000000005bc9c4	mov	x0, x19
00000000005bc9c8	bl	__ZNK10ccRingInfo11FusionAtomsEv
00000000005bc9cc	add	x0, x19, #0x210
00000000005bc9d0	add	x8, sp, #0x280
00000000005bc9d4	add	x1, sp, #0xae8
00000000005bc9d8	bl	__ZNK5ccSetplERKS_
00000000005bc9dc	add	x8, sp, #0x3e0
00000000005bc9e0	add	x0, sp, #0xb98
00000000005bc9e4	add	x1, sp, #0x280
00000000005bc9e8	bl	__ZNK5ccSetanERKS_
00000000005bc9ec	add	x0, x24, #0x730
00000000005bc9f0	add	x1, sp, #0x3e0
00000000005bc9f4	str	x0, [sp, #0x10]
00000000005bc9f8	bl	__ZN5ccSetaSERKS_
00000000005bc9fc	add	x0, sp, #0x3e0
00000000005bca00	bl	__ZN5ccSetD1Ev
00000000005bca04	add	x0, sp, #0x280
00000000005bca08	bl	__ZN5ccSetD1Ev
00000000005bca0c	add	x0, sp, #0xae8
00000000005bca10	bl	__ZN5ccSetD1Ev
00000000005bca14	strb	wzr, [sp, #0xae7]
00000000005bca18	add	x2, sp, #0xae7
00000000005bca1c	ldr	x0, [sp, #0x78]
00000000005bca20	mov	w1, #0x86a0
00000000005bca24	movk	w1, #0x1, lsl #16
00000000005bca28	mov	w3, #0x1f4
00000000005bca2c	mov	w4, #0x0
00000000005bca30	bl	__ZNK10ccRingInfo22GenerateCompositeRingsEiPbib
00000000005bca34	add	x0, sp, #0xae8
00000000005bca38	mov	w1, #-0x1
00000000005bca3c	bl	__ZN5ccSetC1Ei
00000000005bca40	add	x8, sp, #0x3e0
00000000005bca44	ldr	x19, [sp, #0x78]
00000000005bca48	mov	x0, x19
00000000005bca4c	mov	x1, x21
00000000005bca50	mov	w2, #0x4
00000000005bca54	bl	__ZNK10ccRingInfo15GetRBlocksRingsEiNS_8RingTypeE
00000000005bca58	add	x8, sp, #0x280
00000000005bca5c	mov	x0, x19
00000000005bca60	mov	x1, x21
00000000005bca64	mov	w2, #0x4
00000000005bca68	bl	__ZNK10ccRingInfo15GetRBlocksRingsEiNS_8RingTypeE
00000000005bca6c	add	x0, sp, #0x3e0
00000000005bca70	mov	w1, #-0x1
00000000005bca74	bl	__ZNK5ccSet7NextMemEi
00000000005bca78	stur	w0, [x29, #-0x5c]
00000000005bca7c	add	x0, sp, #0x280
00000000005bca80	bl	__ZN5ccSetD1Ev
00000000005bca84	add	x0, sp, #0x3e0
00000000005bca88	bl	__ZN5ccSetD1Ev
00000000005bca8c	ldur	w8, [x29, #-0x5c]
00000000005bca90	cmn	w8, #0x1
00000000005bca94	b.eq	0x5bcc6c
00000000005bca98	sub	x19, x29, #0x60
00000000005bca9c	sub	x23, x29, #0x5c
00000000005bcaa0	add	x8, sp, #0x3e0
00000000005bcaa4	ldr	x22, [sp, #0x78]
00000000005bcaa8	mov	x0, x22
00000000005bcaac	mov	x1, x21
00000000005bcab0	mov	w2, #0x4
00000000005bcab4	bl	__ZNK10ccRingInfo15GetRBlocksRingsEiNS_8RingTypeE
00000000005bcab8	add	x8, sp, #0x280
00000000005bcabc	mov	x0, x22
00000000005bcac0	mov	x1, x21
00000000005bcac4	mov	w2, #0x4
00000000005bcac8	bl	__ZNK10ccRingInfo15GetRBlocksRingsEiNS_8RingTypeE
00000000005bcacc	add	x0, sp, #0x3e0
00000000005bcad0	mov	w1, #-0x1
00000000005bcad4	bl	__ZNK5ccSet7NextMemEi
00000000005bcad8	stur	w0, [x29, #-0x60]
00000000005bcadc	add	x0, sp, #0x280
00000000005bcae0	bl	__ZN5ccSetD1Ev
00000000005bcae4	add	x0, sp, #0x3e0
00000000005bcae8	bl	__ZN5ccSetD1Ev
00000000005bcaec	ldur	w8, [x29, #-0x60]
00000000005bcaf0	cmn	w8, #0x1
00000000005bcaf4	b.eq	0x5bcc34
00000000005bcaf8	ldursw	x9, [x29, #-0x5c]
00000000005bcafc	cmp	w8, w9
00000000005bcb00	b.le	0x5bcc0c
00000000005bcb04	ldr	x22, [sp, #0x78]
00000000005bcb08	ldr	x8, [x22, #0x420]
00000000005bcb0c	ldr	x8, [x8, x9, lsl #3]
00000000005bcb10	add	x1, x8, #0x58
00000000005bcb14	add	x0, sp, #0x3e0
00000000005bcb18	bl	__ZN5ccSetC1ERKS_
00000000005bcb1c	ldursw	x8, [x29, #-0x60]
00000000005bcb20	ldr	x9, [x22, #0x420]
00000000005bcb24	ldr	x8, [x9, x8, lsl #3]
00000000005bcb28	add	x1, x8, #0x58
00000000005bcb2c	add	x0, sp, #0x280
00000000005bcb30	bl	__ZN5ccSetC1ERKS_
00000000005bcb34	add	x0, sp, #0xa88
00000000005bcb38	add	x1, sp, #0x3e0
00000000005bcb3c	bl	__ZN5ccSetC1ERKS_
00000000005bcb40	add	x0, sp, #0xa30
00000000005bcb44	add	x1, sp, #0x280
00000000005bcb48	bl	__ZN5ccSetC1ERKS_
00000000005bcb4c	add	x0, sp, #0x3e0
00000000005bcb50	add	x1, sp, #0x280
00000000005bcb54	bl	__ZNK5ccSet8ContainsERKS_
; ... (truncated 1881 instructions)
```

### `SNParentHydrideBridgedRing::GetPossibleChains() const`

- **符号原名**：`__ZNK26SNParentHydrideBridgedRing17GetPossibleChainsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1670 行

```asm
00000000005bf958	stp	x28, x27, [sp, #-0x60]!
00000000005bf95c	stp	x26, x25, [sp, #0x10]
00000000005bf960	stp	x24, x23, [sp, #0x20]
00000000005bf964	stp	x22, x21, [sp, #0x30]
00000000005bf968	stp	x20, x19, [sp, #0x40]
00000000005bf96c	stp	x29, x30, [sp, #0x50]
00000000005bf970	add	x29, sp, #0x50
00000000005bf974	sub	sp, sp, #0x4d0
00000000005bf978	mov	x19, x0
00000000005bf97c	ldr	x0, [x0, #0x518]
00000000005bf980	str	x0, [sp, #0x78]
00000000005bf984	mov	w1, #0x0
00000000005bf988	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000005bf98c	mov	x24, x0
00000000005bf990	ldr	x8, [x19, #0x7a8]
00000000005bf994	ldr	x9, [x19, #0x7a0]
00000000005bf998	cmp	x8, x9
00000000005bf99c	b.eq	0x5c0f34
00000000005bf9a0	mov	x20, #0x0
00000000005bf9a4	add	x21, x19, #0x7c0
00000000005bf9a8	add	x9, x19, #0x20
00000000005bf9ac	add	x8, sp, #0x1e0
00000000005bf9b0	add	x8, x8, #0x10
00000000005bf9b4	stp	x8, x9, [sp, #0x68]
00000000005bf9b8	add	x8, sp, #0x188
00000000005bf9bc	add	x11, x8, #0x10
00000000005bf9c0	add	x9, sp, #0x298
00000000005bf9c4	add	x10, x9, #0x10
00000000005bf9c8	stp	x10, x11, [sp, #0xd0]
00000000005bf9cc	add	x11, x8, #0x28
00000000005bf9d0	add	x10, x9, #0x28
00000000005bf9d4	stp	x10, x11, [sp, #0xc0]
00000000005bf9d8	add	x23, sp, #0x188
00000000005bf9dc	add	x10, x8, #0x40
00000000005bf9e0	add	x8, x9, #0x40
00000000005bf9e4	stp	x8, x10, [sp, #0xb0]
00000000005bf9e8	add	x8, sp, #0xe0
00000000005bf9ec	add	x10, x8, #0x10
00000000005bf9f0	str	x10, [sp, #0x8]
00000000005bf9f4	add	x10, x8, #0x20
00000000005bf9f8	add	x8, x8, #0x28
00000000005bf9fc	str	x8, [sp, #0x90]
00000000005bfa00	add	x8, x9, #0x58
00000000005bfa04	stp	x10, x8, [sp, #0x80]
00000000005bfa08	add	x8, x19, #0x7d0
00000000005bfa0c	str	x8, [sp, #0x60]
00000000005bfa10	mov	w27, #0x18
00000000005bfa14	mov	w22, #0x2c0
00000000005bfa18	adrp	x8, 921 ; 0x958000
00000000005bfa1c	ldr	q0, [x8, #0x5c0]
00000000005bfa20	str	q0, [sp, #0x20]
00000000005bfa24	mov	w8, #0x2
00000000005bfa28	dup.2d	v0, x8
00000000005bfa2c	str	q0, [sp, #0x40]
00000000005bfa30	str	x24, [sp, #0x30]
00000000005bfa34	str	x21, [sp, #0x10]
00000000005bfa38	sub	x0, x29, #0xb0
00000000005bfa3c	mov	w1, #-0x1
00000000005bfa40	bl	__ZN5ccSetC1Ei
00000000005bfa44	ldr	x8, [x21]
00000000005bfa48	cbz	x8, 0x5bfa80
00000000005bfa4c	mov	x11, x21
00000000005bfa50	ldrsw	x9, [x8, #0x20]
00000000005bfa54	add	x10, x8, #0x8
00000000005bfa58	cmp	x20, x9
00000000005bfa5c	csel	x9, x10, x8, gt
00000000005bfa60	csel	x11, x11, x8, gt
00000000005bfa64	ldr	x8, [x9]
00000000005bfa68	cbnz	x8, 0x5bfa50
00000000005bfa6c	cmp	x11, x21
00000000005bfa70	b.eq	0x5bfa80
00000000005bfa74	ldrsw	x8, [x11, #0x20]
00000000005bfa78	cmp	x20, x8
00000000005bfa7c	b.ge	0x5bfa8c
00000000005bfa80	mov	w0, #0x481
00000000005bfa84	bl	__Z16ThrowSNExceptioni
00000000005bfa88	ldr	x11, [sp, #0x10]
00000000005bfa8c	mov	x8, x11
00000000005bfa90	ldr	x9, [x8, #0x28]!
00000000005bfa94	str	x8, [sp, #0xa0]
00000000005bfa98	ldr	x8, [x8, #0x8]
00000000005bfa9c	cmp	x8, x9
00000000005bfaa0	b.eq	0x5c0f00
00000000005bfaa4	mov	x21, #0x0
00000000005bfaa8	str	x20, [sp, #0x38]
00000000005bfaac	str	x11, [sp, #0x18]
00000000005bfab0	madd	x8, x21, x27, x9
00000000005bfab4	ldp	x0, x1, [x8]
00000000005bfab8	subs	x8, x1, x0
00000000005bfabc	asr	x8, x8, #6
00000000005bfac0	mov	x9, #0x8ba3
00000000005bfac4	movk	x9, #0xba2e, lsl #16
00000000005bfac8	movk	x9, #0xa2e8, lsl #32
00000000005bfacc	movk	x9, #0x2e8b, lsl #48
00000000005bfad0	mul	x8, x8, x9
00000000005bfad4	clz	x8, x8
00000000005bfad8	mov	w9, #0x7e
00000000005bfadc	sub	x8, x9, x8, lsl #1
00000000005bfae0	cmp	x1, x0
00000000005bfae4	csel	x3, xzr, x8, eq
00000000005bfae8	add	x2, sp, #0x298
00000000005bfaec	mov	w4, #0x1
00000000005bfaf0	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERN26SNParentHydrideBridgedRing11BRIDGE_INFO15BEST_MAINBRIDGEEPS3_Lb0EEEvT1_S7_T0_NS_15iterator_traitsIS7_E15difference_typeEb
00000000005bfaf4	ldr	x8, [sp, #0xa0]
00000000005bfaf8	ldr	x9, [x8]
00000000005bfafc	madd	x8, x21, x27, x9
00000000005bfb00	ldp	x8, x10, [x8]
00000000005bfb04	cmp	x10, x8
00000000005bfb08	b.eq	0x5c0ed8
00000000005bfb0c	mov	x25, #0x0
00000000005bfb10	str	x21, [sp, #0x98]
00000000005bfb14	madd	x0, x25, x22, x8
00000000005bfb18	mov	x1, x8
00000000005bfb1c	bl	__ZNK26SNParentHydrideBridgedRing11BRIDGE_INFOeqERKS0_
00000000005bfb20	tbz	w0, #0x0, 0x5c0ed0
00000000005bfb24	ldr	x8, [sp, #0xa0]
00000000005bfb28	ldr	x8, [x8]
00000000005bfb2c	madd	x8, x21, x27, x8
00000000005bfb30	ldp	x1, x2, [x8]
00000000005bfb34	sub	x8, x2, x1
00000000005bfb38	asr	x8, x8, #6
00000000005bfb3c	stp	xzr, xzr, [x29, #-0xc0]
00000000005bfb40	mov	x9, #0x8ba3
00000000005bfb44	movk	x9, #0xba2e, lsl #16
00000000005bfb48	movk	x9, #0xa2e8, lsl #32
00000000005bfb4c	movk	x9, #0x2e8b, lsl #48
00000000005bfb50	mul	x3, x8, x9
00000000005bfb54	stur	xzr, [x29, #-0xc8]
00000000005bfb58	sub	x0, x29, #0xc8
00000000005bfb5c	bl	__ZNSt3__16vectorIN26SNParentHydrideBridgedRing11BRIDGE_INFOENS_9allocatorIS2_EEE16__init_with_sizeB8ue170006INS_11__wrap_iterIPS2_EES9_EEvT_T0_m
00000000005bfb60	ldp	x8, x9, [x29, #-0xc8]
00000000005bfb64	subs	x10, x9, x8
00000000005bfb68	ldr	q3, [sp, #0x40]
00000000005bfb6c	b.eq	0x5bfbf4
00000000005bfb70	mov	x9, #0x0
00000000005bfb74	mov	x11, #0x8ba3
00000000005bfb78	movk	x11, #0xba2e, lsl #16
00000000005bfb7c	movk	x11, #0xa2e8, lsl #32
00000000005bfb80	movk	x11, #0x2e8b, lsl #48
00000000005bfb84	smulh	x10, x10, x11
00000000005bfb88	asr	x11, x10, #7
00000000005bfb8c	add	x10, x11, x10, lsr #63
00000000005bfb90	cmp	x10, #0x1
00000000005bfb94	csinc	x11, x10, xzr, hi
00000000005bfb98	add	x10, x11, #0x1
00000000005bfb9c	and	x10, x10, #0xfffffffffffffffe
00000000005bfba0	sub	x11, x11, #0x1
00000000005bfba4	dup.2d	v0, x11
00000000005bfba8	sub	x11, x25, #0x1
00000000005bfbac	ldr	q1, [sp, #0x20]
00000000005bfbb0	cmhs.2d	v2, v0, v1
00000000005bfbb4	xtn.2s	v2, v2
00000000005bfbb8	fmov	w12, s2
00000000005bfbbc	tbz	w12, #0x0, 0x5bfbcc
00000000005bfbc0	cmp	x25, x9
00000000005bfbc4	cset	w12, eq
00000000005bfbc8	strb	w12, [x8]
00000000005bfbcc	mov.s	w12, v2[1]
00000000005bfbd0	tbz	w12, #0x0, 0x5bfbe0
00000000005bfbd4	cmp	x11, x9
00000000005bfbd8	cset	w12, eq
00000000005bfbdc	strb	w12, [x8, #0x2c0]
00000000005bfbe0	add	x9, x9, #0x2
00000000005bfbe4	add.2d	v1, v1, v3
00000000005bfbe8	add	x8, x8, #0x580
00000000005bfbec	cmp	x10, x9
00000000005bfbf0	b.ne	0x5bfbb0
00000000005bfbf4	ldr	x20, [x19, #0x30]
00000000005bfbf8	ldr	x8, [sp, #0xa0]
00000000005bfbfc	ldr	x8, [x8]
00000000005bfc00	mul	x9, x21, x27
00000000005bfc04	ldr	x8, [x8, x9]
00000000005bfc08	madd	x11, x25, x22, x8
00000000005bfc0c	ldr	x12, [x11, #0x280]
00000000005bfc10	ldr	x8, [x11, #0x278]
00000000005bfc14	sub	x10, x12, x8
00000000005bfc18	ldr	x9, [x11, #0x298]
00000000005bfc1c	ldr	x1, [x11, #0x290]
00000000005bfc20	sub	x11, x9, x1
00000000005bfc24	cmp	x10, x11
00000000005bfc28	str	x25, [sp, #0xa8]
00000000005bfc2c	b.lo	0x5bff30
00000000005bfc30	sub	x2, x12, #0x4
00000000005bfc34	sub	x9, x2, x8
00000000005bfc38	asr	x3, x9, #2
00000000005bfc3c	str	xzr, [sp, #0x240]
00000000005bfc40	str	xzr, [sp, #0x238]
00000000005bfc44	str	xzr, [sp, #0x248]
00000000005bfc48	add	x0, sp, #0x238
00000000005bfc4c	mov	x1, x8
00000000005bfc50	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006INS_11__wrap_iterIPiEES7_EEvT_T0_m
00000000005bfc54	stp	xzr, xzr, [sp, #0x1e8]
00000000005bfc58	str	xzr, [sp, #0x1e0]
00000000005bfc5c	ldr	x1, [sp, #0x240]
00000000005bfc60	ldr	x8, [sp, #0xa0]
00000000005bfc64	ldr	x8, [x8]
00000000005bfc68	mul	x9, x21, x27
00000000005bfc6c	ldr	x8, [x8, x9]
00000000005bfc70	madd	x8, x25, x22, x8
00000000005bfc74	ldr	x2, [x8, #0x290]
00000000005bfc78	ldr	x8, [x8, #0x298]
00000000005bfc7c	sub	x3, x8, #0x4
00000000005bfc80	sub	x8, x3, x2
00000000005bfc84	asr	x4, x8, #2
00000000005bfc88	add	x0, sp, #0x238
00000000005bfc8c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__insert_with_sizeB8ue170006INS_11__wrap_iterIPiEES7_EES7_NS5_IPKiEET_T0_l
00000000005bfc90	add	x0, sp, #0x298
00000000005bfc94	add	x1, sp, #0x238
00000000005bfc98	bl	__ZN24SNHydrideNumberingChoiceC1ERKNSt3__16vectorIiNS0_9allocatorIiEEEE
00000000005bfc9c	add	x1, sp, #0x298
00000000005bfca0	ldr	x0, [sp, #0x70]
00000000005bfca4	bl	__ZNSt3__14listI24SNHydrideNumberingChoiceNS_9allocatorIS1_EEE9push_backEOS1_
00000000005bfca8	add	x0, sp, #0x298
00000000005bfcac	bl	__ZN24SNHydrideNumberingChoiceD2Ev
00000000005bfcb0	ldr	x8, [sp, #0xa0]
00000000005bfcb4	ldr	x8, [x8]
00000000005bfcb8	mul	x9, x21, x27
00000000005bfcbc	ldr	x8, [x8, x9]
00000000005bfcc0	madd	x9, x25, x22, x8
00000000005bfcc4	ldr	x10, [x9, #0x280]
00000000005bfcc8	ldr	x9, [x9, #0x278]
00000000005bfccc	sub	x9, x10, x9
00000000005bfcd0	cmp	x9, #0x1
00000000005bfcd4	b.lt	0x5bfdc0
00000000005bfcd8	lsr	x24, x9, #2
00000000005bfcdc	mov	x25, x24
00000000005bfce0	ldp	x9, x8, [sp, #0x98]
00000000005bfce4	ldr	x8, [x8]
00000000005bfce8	mul	x9, x9, x27
00000000005bfcec	ldr	x8, [x8, x9]
00000000005bfcf0	sub	x24, x24, #0x1
00000000005bfcf4	ldr	x9, [sp, #0xa8]
00000000005bfcf8	madd	x8, x9, x22, x8
00000000005bfcfc	ldr	x26, [x8, #0x278]
00000000005bfd00	ldp	x9, x8, [sp, #0x1e8]
00000000005bfd04	cmp	x9, x8
00000000005bfd08	b.eq	0x5bfd1c
00000000005bfd0c	ldr	w8, [x26, x24, lsl #2]
00000000005bfd10	str	w8, [x9], #0x4
00000000005bfd14	str	x9, [sp, #0x1e8]
00000000005bfd18	b	0x5bfda4
00000000005bfd1c	ldr	x0, [sp, #0x1e0]
00000000005bfd20	sub	x8, x9, x0
00000000005bfd24	asr	x21, x8, #2
00000000005bfd28	add	x10, x21, #0x1
00000000005bfd2c	lsr	x11, x10, #62
00000000005bfd30	cbnz	x11, 0x5c10ec
00000000005bfd34	asr	x11, x8, #1
00000000005bfd38	cmp	x11, x10
00000000005bfd3c	csel	x10, x11, x10, hi
; ... (truncated 1420 instructions)
```

### `SNParentHydrideBridgedRing::GetName(bool&, bool&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)`

- **符号原名**：`__ZN26SNParentHydrideBridgedRing7GetNameERbS0_RNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES8_S8_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：286 行

```asm
00000000005bf4e0	sub	sp, sp, #0x1e0
00000000005bf4e4	stp	x28, x27, [sp, #0x180]
00000000005bf4e8	stp	x26, x25, [sp, #0x190]
00000000005bf4ec	stp	x24, x23, [sp, #0x1a0]
00000000005bf4f0	stp	x22, x21, [sp, #0x1b0]
00000000005bf4f4	stp	x20, x19, [sp, #0x1c0]
00000000005bf4f8	stp	x29, x30, [sp, #0x1d0]
00000000005bf4fc	add	x29, sp, #0x1d0
00000000005bf500	mov	x20, x0
00000000005bf504	adrp	x8, 997 ; 0x9a4000
00000000005bf508	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000005bf50c	ldr	x8, [x8]
00000000005bf510	stur	x8, [x29, #-0x68]
00000000005bf514	ldrsb	w8, [x0, #0x1f]
00000000005bf518	tbnz	w8, #0x1f, 0x5bf524
00000000005bf51c	and	x8, x8, #0xff
00000000005bf520	b	0x5bf528
00000000005bf524	ldr	x8, [x20, #0x10]
00000000005bf528	add	x19, x20, #0x8
00000000005bf52c	cbnz	x8, 0x5bf898
00000000005bf530	ldr	x8, [x20]
00000000005bf534	ldr	x8, [x8, #0x1c8]
00000000005bf538	mov	x0, x20
00000000005bf53c	blr	x8
00000000005bf540	ldr	x8, [x20, #0x7e0]
00000000005bf544	cbnz	x8, 0x5bf550
00000000005bf548	mov	w0, #0x449
00000000005bf54c	bl	__Z16ThrowSNExceptioni
00000000005bf550	ldr	x8, [x20, #0x7d8]
00000000005bf554	ldr	w8, [x8, #0x10]
00000000005bf558	stur	w8, [x29, #-0x84]
00000000005bf55c	cmp	w8, #0x2
00000000005bf560	b.ne	0x5bf578
00000000005bf564	adrp	x1, 861 ; 0x91c000
00000000005bf568	add	x1, x1, #0x40e ; literal pool for: "bi"
00000000005bf56c	add	x0, sp, #0x40
00000000005bf570	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000005bf574	b	0x5bf588
00000000005bf578	add	x8, sp, #0x40
00000000005bf57c	sub	x0, x29, #0x84
00000000005bf580	mov	w1, #0x0
00000000005bf584	bl	__Z21GetMultiplicityPrefixRKib
00000000005bf588	adrp	x1, 861 ; 0x91c000
00000000005bf58c	add	x1, x1, #0x335 ; literal pool for: "cyclo"
00000000005bf590	add	x0, sp, #0x40
00000000005bf594	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000005bf598	sub	x9, x29, #0x80
00000000005bf59c	ldp	x21, x8, [x0]
00000000005bf5a0	stur	x8, [x29, #-0x80]
00000000005bf5a4	ldur	x8, [x0, #0xf]
00000000005bf5a8	stur	x8, [x9, #0x7]
00000000005bf5ac	ldrb	w22, [x0, #0x17]
00000000005bf5b0	stp	xzr, xzr, [x0, #0x8]
00000000005bf5b4	str	xzr, [x0]
00000000005bf5b8	ldrsb	w8, [x20, #0x1f]
00000000005bf5bc	tbz	w8, #0x1f, 0x5bf5cc
00000000005bf5c0	ldr	x0, [x19]
00000000005bf5c4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005bf5c8	sub	x9, x29, #0x80
00000000005bf5cc	ldur	x8, [x29, #-0x80]
00000000005bf5d0	stp	x21, x8, [x20, #0x8]
00000000005bf5d4	ldur	x8, [x9, #0x7]
00000000005bf5d8	stur	x8, [x20, #0x17]
00000000005bf5dc	strb	w22, [x20, #0x1f]
00000000005bf5e0	ldrsb	w8, [sp, #0x57]
00000000005bf5e4	tbz	w8, #0x1f, 0x5bf5f0
00000000005bf5e8	ldr	x0, [sp, #0x40]
00000000005bf5ec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005bf5f0	add	x0, sp, #0x40
00000000005bf5f4	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000005bf5f8	ldr	x8, [x20, #0x7d8]
00000000005bf5fc	ldr	w1, [x8, #0x14]
00000000005bf600	add	x0, sp, #0x40
00000000005bf604	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000005bf608	adrp	x1, 858 ; 0x919000
00000000005bf60c	add	x1, x1, #0xc5f ; literal pool for: "."
00000000005bf610	mov	w2, #0x1
00000000005bf614	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000005bf618	ldr	x8, [x20, #0x7d8]
00000000005bf61c	ldr	w1, [x8, #0x18]
00000000005bf620	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000005bf624	adrp	x1, 858 ; 0x919000
00000000005bf628	add	x1, x1, #0xc5f ; literal pool for: "."
00000000005bf62c	mov	w2, #0x1
00000000005bf630	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000005bf634	ldr	x8, [x20, #0x7d8]
00000000005bf638	ldr	w1, [x8, #0x1c]
00000000005bf63c	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000005bf640	ldr	x8, [x20, #0x7d8]
00000000005bf644	ldp	x8, x9, [x8, #0x20]
00000000005bf648	cmp	x9, x8
00000000005bf64c	b.eq	0x5bf77c
00000000005bf650	mov	x27, #0x0
00000000005bf654	add	x8, sp, #0x40
00000000005bf658	add	x21, x8, #0x8
00000000005bf65c	mov	w28, #0x58
00000000005bf660	adrp	x22, 861 ; 0x91c000
00000000005bf664	add	x22, x22, #0xe7 ; literal pool for: "<sup>"
00000000005bf668	adrp	x23, 856 ; 0x917000
00000000005bf66c	add	x23, x23, #0x859 ; literal pool for: ","
00000000005bf670	adrp	x24, 861 ; 0x91c000
00000000005bf674	add	x24, x24, #0xa6 ; literal pool for: "</sup>"
00000000005bf678	adrp	x25, 858 ; 0x919000
00000000005bf67c	add	x25, x25, #0xc5f ; literal pool for: "."
00000000005bf680	sub	x8, x29, #0x80
00000000005bf684	mov	x0, x21
00000000005bf688	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000005bf68c	ldursb	w8, [x29, #-0x69]
00000000005bf690	tbnz	w8, #0x1f, 0x5bf69c
00000000005bf694	cbnz	w8, 0x5bf6a8
00000000005bf698	b	0x5bf6b8
00000000005bf69c	ldp	x0, x26, [x29, #-0x80]
00000000005bf6a0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005bf6a4	cbz	x26, 0x5bf6b8
00000000005bf6a8	add	x0, sp, #0x40
00000000005bf6ac	mov	x1, x25
00000000005bf6b0	mov	w2, #0x1
00000000005bf6b4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000005bf6b8	ldr	x8, [x20, #0x7d8]
00000000005bf6bc	ldr	x8, [x8, #0x20]
00000000005bf6c0	ldr	w1, [x8, x27, lsl #2]
00000000005bf6c4	add	x0, sp, #0x40
00000000005bf6c8	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000005bf6cc	add	x0, sp, #0x40
00000000005bf6d0	mov	x1, x22
00000000005bf6d4	mov	w2, #0x5
00000000005bf6d8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000005bf6dc	ldr	x8, [x20, #0x7d8]
00000000005bf6e0	ldr	x8, [x8, #0x38]
00000000005bf6e4	add	x8, x8, x28
00000000005bf6e8	sub	x0, x8, #0x58
00000000005bf6ec	bl	__ZNK8SNLocant3GetEv
00000000005bf6f0	ldrb	w8, [x0, #0x17]
00000000005bf6f4	sxtb	w9, w8
00000000005bf6f8	ldp	x10, x11, [x0]
00000000005bf6fc	cmp	w9, #0x0
00000000005bf700	csel	x1, x10, x0, lt
00000000005bf704	csel	x2, x11, x8, lt
00000000005bf708	add	x0, sp, #0x40
00000000005bf70c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000005bf710	add	x0, sp, #0x40
00000000005bf714	mov	x1, x23
00000000005bf718	mov	w2, #0x1
00000000005bf71c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000005bf720	ldr	x8, [x20, #0x7d8]
00000000005bf724	ldr	x8, [x8, #0x38]
00000000005bf728	add	x0, x8, x28
00000000005bf72c	bl	__ZNK8SNLocant3GetEv
00000000005bf730	ldrb	w8, [x0, #0x17]
00000000005bf734	sxtb	w9, w8
00000000005bf738	ldp	x10, x11, [x0]
00000000005bf73c	cmp	w9, #0x0
00000000005bf740	csel	x1, x10, x0, lt
00000000005bf744	csel	x2, x11, x8, lt
00000000005bf748	add	x0, sp, #0x40
00000000005bf74c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000005bf750	add	x0, sp, #0x40
00000000005bf754	mov	x1, x24
00000000005bf758	mov	w2, #0x6
00000000005bf75c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000005bf760	add	x27, x27, #0x1
00000000005bf764	ldr	x8, [x20, #0x7d8]
00000000005bf768	ldp	x8, x9, [x8, #0x20]
00000000005bf76c	sub	x8, x9, x8
00000000005bf770	add	x28, x28, #0xb0
00000000005bf774	cmp	x27, x8, asr #2
00000000005bf778	b.lo	0x5bf680
00000000005bf77c	add	x8, sp, #0x40
00000000005bf780	add	x20, x8, #0x8
00000000005bf784	add	x8, sp, #0x8
00000000005bf788	mov	x0, x20
00000000005bf78c	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000005bf790	adrp	x2, 856 ; 0x917000
00000000005bf794	add	x2, x2, #0x84f ; literal pool for: "["
00000000005bf798	add	x0, sp, #0x8
00000000005bf79c	mov	x1, #0x0
00000000005bf7a0	bl	0x888d28 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
00000000005bf7a4	ldr	q0, [x0]
00000000005bf7a8	ldr	x8, [x0, #0x10]
00000000005bf7ac	str	x8, [sp, #0x30]
00000000005bf7b0	str	q0, [sp, #0x20]
00000000005bf7b4	stp	xzr, xzr, [x0, #0x8]
00000000005bf7b8	str	xzr, [x0]
00000000005bf7bc	adrp	x1, 856 ; 0x917000
00000000005bf7c0	add	x1, x1, #0x857 ; literal pool for: "]"
00000000005bf7c4	add	x0, sp, #0x20
00000000005bf7c8	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000005bf7cc	ldr	q0, [x0]
00000000005bf7d0	ldr	x8, [x0, #0x10]
00000000005bf7d4	stur	x8, [x29, #-0x70]
00000000005bf7d8	sub	x8, x29, #0x80
00000000005bf7dc	str	q0, [x8]
00000000005bf7e0	stp	xzr, xzr, [x0, #0x8]
00000000005bf7e4	str	xzr, [x0]
00000000005bf7e8	ldurb	w8, [x29, #-0x69]
00000000005bf7ec	sxtb	w9, w8
00000000005bf7f0	ldp	x10, x11, [x29, #-0x80]
00000000005bf7f4	cmp	w9, #0x0
00000000005bf7f8	sub	x9, x29, #0x80
00000000005bf7fc	csel	x1, x10, x9, lt
00000000005bf800	csel	x2, x11, x8, lt
00000000005bf804	mov	x0, x19
00000000005bf808	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000005bf80c	ldursb	w8, [x29, #-0x69]
00000000005bf810	tbz	w8, #0x1f, 0x5bf81c
00000000005bf814	ldur	x0, [x29, #-0x80]
00000000005bf818	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005bf81c	ldrsb	w8, [sp, #0x37]
00000000005bf820	tbz	w8, #0x1f, 0x5bf82c
00000000005bf824	ldr	x0, [sp, #0x20]
00000000005bf828	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005bf82c	ldrsb	w8, [sp, #0x1f]
00000000005bf830	tbz	w8, #0x1f, 0x5bf83c
00000000005bf834	ldr	x0, [sp, #0x8]
00000000005bf838	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005bf83c	adrp	x21, 1049 ; 0x9d8000
00000000005bf840	add	x21, x21, #0x6c8
00000000005bf844	ldr	x8, [x21]
00000000005bf848	str	x8, [sp, #0x40]
00000000005bf84c	ldr	x9, [x21, #0x18]
00000000005bf850	ldur	x8, [x8, #-0x18]
00000000005bf854	add	x22, sp, #0x40
00000000005bf858	str	x9, [x22, x8]
00000000005bf85c	adrp	x8, 1049 ; 0x9d8000
00000000005bf860	add	x8, x8, #0x750
00000000005bf864	add	x8, x8, #0x10
00000000005bf868	str	x8, [sp, #0x48]
00000000005bf86c	ldrsb	w8, [sp, #0x9f]
00000000005bf870	tbz	w8, #0x1f, 0x5bf87c
00000000005bf874	ldr	x0, [sp, #0x88]
00000000005bf878	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005bf87c	mov	x0, x20
00000000005bf880	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000005bf884	add	x1, x21, #0x8
00000000005bf888	add	x0, sp, #0x40
00000000005bf88c	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000005bf890	add	x0, x22, #0x70
00000000005bf894	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000005bf898	ldur	x8, [x29, #-0x68]
00000000005bf89c	adrp	x9, 997 ; 0x9a4000
00000000005bf8a0	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000005bf8a4	ldr	x9, [x9]
00000000005bf8a8	cmp	x9, x8
00000000005bf8ac	b.ne	0x5bf8d4
00000000005bf8b0	mov	x0, x19
00000000005bf8b4	ldp	x29, x30, [sp, #0x1d0]
00000000005bf8b8	ldp	x20, x19, [sp, #0x1c0]
00000000005bf8bc	ldp	x22, x21, [sp, #0x1b0]
00000000005bf8c0	ldp	x24, x23, [sp, #0x1a0]
00000000005bf8c4	ldp	x26, x25, [sp, #0x190]
; ... (truncated 36 instructions)
```

### `SNParentHydrideBridgedRing::BRIDGE_INFO::BRIDGE_INFO(SNParentHydrideBridgedRing::BRIDGE_INFO const&)`

- **符号原名**：`__ZN26SNParentHydrideBridgedRing11BRIDGE_INFOC2ERKS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：218 行

```asm
00000000005cf90c	stp	x28, x27, [sp, #-0x60]!
00000000005cf910	stp	x26, x25, [sp, #0x10]
00000000005cf914	stp	x24, x23, [sp, #0x20]
00000000005cf918	stp	x22, x21, [sp, #0x30]
00000000005cf91c	stp	x20, x19, [sp, #0x40]
00000000005cf920	stp	x29, x30, [sp, #0x50]
00000000005cf924	add	x29, sp, #0x50
00000000005cf928	mov	x25, x1
00000000005cf92c	mov	x23, x0
00000000005cf930	mov	x21, x1
00000000005cf934	ldrh	w8, [x21], #0x60
00000000005cf938	mov	x20, x0
00000000005cf93c	strh	w8, [x20], #0x60
00000000005cf940	add	x19, x0, #0x8
00000000005cf944	add	x1, x1, #0x8
00000000005cf948	mov	x0, x19
00000000005cf94c	bl	__ZN5ccSetC1ERKS_
00000000005cf950	mov	x0, x20
00000000005cf954	mov	x1, x21
00000000005cf958	bl	__ZN5ccSetC1ERKS_
00000000005cf95c	add	x21, x23, #0xb8
00000000005cf960	add	x1, x25, #0xb8
00000000005cf964	mov	x0, x21
00000000005cf968	bl	__ZN5ccSetC1ERKS_
00000000005cf96c	add	x22, x23, #0x110
00000000005cf970	add	x1, x25, #0x110
00000000005cf974	mov	x0, x22
00000000005cf978	bl	__ZN5ccSetC1ERKS_
00000000005cf97c	add	x24, x23, #0x168
00000000005cf980	add	x1, x25, #0x168
00000000005cf984	mov	x0, x24
00000000005cf988	bl	__ZN5ccSetC1ERKS_
00000000005cf98c	ldr	w8, [x25, #0x1c0]
00000000005cf990	str	w8, [x23, #0x1c0]
00000000005cf994	ldr	x8, [x25, #0x1c8]
00000000005cf998	ldr	w9, [x25, #0x1d0]
00000000005cf99c	str	w9, [x23, #0x1d0]
00000000005cf9a0	str	x8, [x23, #0x1c8]
00000000005cf9a4	add	x26, x23, #0x1d8
00000000005cf9a8	ldrsb	w8, [x25, #0x1ef]
00000000005cf9ac	tbnz	w8, #0x1f, 0x5cf9c8
00000000005cf9b0	add	x8, x25, #0x1d8
00000000005cf9b4	ldr	q0, [x8]
00000000005cf9b8	ldr	x8, [x8, #0x10]
00000000005cf9bc	str	x8, [x26, #0x10]
00000000005cf9c0	str	q0, [x26]
00000000005cf9c4	b	0x5cf9d4
00000000005cf9c8	ldp	x1, x2, [x25, #0x1d8]
00000000005cf9cc	mov	x0, x26
00000000005cf9d0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000005cf9d4	add	x27, x23, #0x1f0
00000000005cf9d8	ldrsb	w8, [x25, #0x207]
00000000005cf9dc	tbnz	w8, #0x1f, 0x5cf9f8
00000000005cf9e0	add	x8, x25, #0x1f0
00000000005cf9e4	ldr	q0, [x8]
00000000005cf9e8	ldr	x8, [x8, #0x10]
00000000005cf9ec	str	x8, [x27, #0x10]
00000000005cf9f0	str	q0, [x27]
00000000005cf9f4	b	0x5cfa04
00000000005cf9f8	ldp	x1, x2, [x25, #0x1f0]
00000000005cf9fc	mov	x0, x27
00000000005cfa00	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000005cfa04	add	x0, x23, #0x208
00000000005cfa08	ldrsb	w8, [x25, #0x21f]
00000000005cfa0c	tbnz	w8, #0x1f, 0x5cfa28
00000000005cfa10	add	x8, x25, #0x208
00000000005cfa14	ldr	q0, [x8]
00000000005cfa18	ldr	x8, [x8, #0x10]
00000000005cfa1c	str	x8, [x0, #0x10]
00000000005cfa20	str	q0, [x0]
00000000005cfa24	b	0x5cfa34
00000000005cfa28	ldr	x1, [x25, #0x208]
00000000005cfa2c	ldr	x2, [x25, #0x210]
00000000005cfa30	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000005cfa34	ldr	x8, [x25, #0x220]
00000000005cfa38	ldr	w9, [x25, #0x228]
00000000005cfa3c	str	w9, [x23, #0x228]
00000000005cfa40	str	x8, [x23, #0x220]
00000000005cfa44	add	x26, x23, #0x230
00000000005cfa48	ldrsb	w8, [x25, #0x247]
00000000005cfa4c	tbnz	w8, #0x1f, 0x5cfa68
00000000005cfa50	add	x8, x25, #0x230
00000000005cfa54	ldr	q0, [x8]
00000000005cfa58	ldr	x8, [x8, #0x10]
00000000005cfa5c	str	x8, [x26, #0x10]
00000000005cfa60	str	q0, [x26]
00000000005cfa64	b	0x5cfa78
00000000005cfa68	ldr	x1, [x25, #0x230]
00000000005cfa6c	ldr	x2, [x25, #0x238]
00000000005cfa70	mov	x0, x26
00000000005cfa74	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000005cfa78	add	x27, x23, #0x248
00000000005cfa7c	ldrsb	w8, [x25, #0x25f]
00000000005cfa80	tbnz	w8, #0x1f, 0x5cfa9c
00000000005cfa84	add	x8, x25, #0x248
00000000005cfa88	ldr	q0, [x8]
00000000005cfa8c	ldr	x8, [x8, #0x10]
00000000005cfa90	str	x8, [x27, #0x10]
00000000005cfa94	str	q0, [x27]
00000000005cfa98	b	0x5cfaac
00000000005cfa9c	ldr	x1, [x25, #0x248]
00000000005cfaa0	ldr	x2, [x25, #0x250]
00000000005cfaa4	mov	x0, x27
00000000005cfaa8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000005cfaac	add	x0, x23, #0x260
00000000005cfab0	ldrsb	w8, [x25, #0x277]
00000000005cfab4	tbnz	w8, #0x1f, 0x5cfad0
00000000005cfab8	add	x8, x25, #0x260
00000000005cfabc	ldr	q0, [x8]
00000000005cfac0	ldr	x8, [x8, #0x10]
00000000005cfac4	str	x8, [x0, #0x10]
00000000005cfac8	str	q0, [x0]
00000000005cfacc	b	0x5cfadc
00000000005cfad0	ldr	x1, [x25, #0x260]
00000000005cfad4	ldr	x2, [x25, #0x268]
00000000005cfad8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000005cfadc	add	x26, x23, #0x278
00000000005cfae0	str	xzr, [x23, #0x288]
00000000005cfae4	movi.2d	v0, #0000000000000000
00000000005cfae8	str	q0, [x26]
00000000005cfaec	ldr	x1, [x25, #0x278]
00000000005cfaf0	ldr	x2, [x25, #0x280]
00000000005cfaf4	sub	x8, x2, x1
00000000005cfaf8	asr	x3, x8, #2
00000000005cfafc	mov	x0, x26
00000000005cfb00	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
00000000005cfb04	add	x27, x23, #0x290
00000000005cfb08	str	xzr, [x23, #0x2a0]
00000000005cfb0c	movi.2d	v0, #0000000000000000
00000000005cfb10	str	q0, [x23, #0x290]
00000000005cfb14	ldr	x1, [x25, #0x290]
00000000005cfb18	ldr	x2, [x25, #0x298]
00000000005cfb1c	sub	x8, x2, x1
00000000005cfb20	asr	x3, x8, #2
00000000005cfb24	mov	x0, x27
00000000005cfb28	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
00000000005cfb2c	add	x0, x23, #0x2a8
00000000005cfb30	str	xzr, [x23, #0x2b8]
00000000005cfb34	movi.2d	v0, #0000000000000000
00000000005cfb38	str	q0, [x0]
00000000005cfb3c	ldr	x1, [x25, #0x2a8]
00000000005cfb40	ldr	x2, [x25, #0x2b0]
00000000005cfb44	sub	x8, x2, x1
00000000005cfb48	asr	x3, x8, #2
00000000005cfb4c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
00000000005cfb50	mov	x0, x23
00000000005cfb54	ldp	x29, x30, [sp, #0x50]
00000000005cfb58	ldp	x20, x19, [sp, #0x40]
00000000005cfb5c	ldp	x22, x21, [sp, #0x30]
00000000005cfb60	ldp	x24, x23, [sp, #0x20]
00000000005cfb64	ldp	x26, x25, [sp, #0x10]
00000000005cfb68	ldp	x28, x27, [sp], #0x60
00000000005cfb6c	ret
00000000005cfb70	mov	x25, x0
00000000005cfb74	ldrsb	w8, [x23, #0x25f]
00000000005cfb78	tbz	w8, #0x1f, 0x5cfb8c
00000000005cfb7c	ldr	x0, [x27]
00000000005cfb80	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005cfb84	b	0x5cfb8c
00000000005cfb88	mov	x25, x0
00000000005cfb8c	ldrsb	w8, [x23, #0x247]
00000000005cfb90	tbz	w8, #0x1f, 0x5cfc1c
00000000005cfb94	ldr	x0, [x26]
00000000005cfb98	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005cfb9c	b	0x5cfc1c
00000000005cfba0	mov	x25, x0
00000000005cfba4	b	0x5cfc1c
00000000005cfba8	mov	x25, x0
00000000005cfbac	ldrsb	w8, [x23, #0x207]
00000000005cfbb0	tbz	w8, #0x1f, 0x5cfbc4
00000000005cfbb4	ldr	x0, [x27]
00000000005cfbb8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005cfbbc	b	0x5cfbc4
00000000005cfbc0	mov	x25, x0
00000000005cfbc4	ldrsb	w8, [x23, #0x1ef]
00000000005cfbc8	tbz	w8, #0x1f, 0x5cfc24
00000000005cfbcc	ldr	x0, [x26]
00000000005cfbd0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005cfbd4	b	0x5cfc24
00000000005cfbd8	mov	x25, x0
00000000005cfbdc	b	0x5cfc24
00000000005cfbe0	mov	x25, x0
00000000005cfbe4	ldr	x0, [x27]
00000000005cfbe8	cbz	x0, 0x5cfbfc
00000000005cfbec	str	x0, [x23, #0x298]
00000000005cfbf0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005cfbf4	b	0x5cfbfc
00000000005cfbf8	mov	x25, x0
00000000005cfbfc	ldr	x0, [x26]
00000000005cfc00	cbz	x0, 0x5cfc14
00000000005cfc04	str	x0, [x23, #0x280]
00000000005cfc08	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005cfc0c	b	0x5cfc14
00000000005cfc10	mov	x25, x0
00000000005cfc14	add	x0, x23, #0x220
00000000005cfc18	bl	__ZN8SNLocantD2Ev
00000000005cfc1c	add	x0, x23, #0x1c8
00000000005cfc20	bl	__ZN8SNLocantD2Ev
00000000005cfc24	mov	x0, x24
00000000005cfc28	bl	__ZN5ccSetD1Ev
00000000005cfc2c	mov	x0, x22
00000000005cfc30	bl	__ZN5ccSetD1Ev
00000000005cfc34	mov	x0, x21
00000000005cfc38	bl	__ZN5ccSetD1Ev
00000000005cfc3c	mov	x0, x20
00000000005cfc40	bl	__ZN5ccSetD1Ev
00000000005cfc44	mov	x0, x19
00000000005cfc48	bl	__ZN5ccSetD1Ev
00000000005cfc4c	mov	x0, x25
00000000005cfc50	bl	0x888b00 ; symbol stub for: __Unwind_Resume
00000000005cfc54	mov	x25, x0
00000000005cfc58	b	0x5cfc2c
00000000005cfc5c	mov	x25, x0
00000000005cfc60	b	0x5cfc34
00000000005cfc64	mov	x25, x0
00000000005cfc68	b	0x5cfc3c
00000000005cfc6c	mov	x25, x0
00000000005cfc70	b	0x5cfc44
```

### `SNParentHydrideBridgedRing::BRIDGE_INFO::BRIDGE_INFO(SNParentHydrideBridgedRing::BRIDGE_INFO&&)`

- **符号原名**：`__ZN26SNParentHydrideBridgedRing11BRIDGE_INFOC2EOS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：208 行

```asm
00000000005d3e84	stp	x28, x27, [sp, #-0x60]!
00000000005d3e88	stp	x26, x25, [sp, #0x10]
00000000005d3e8c	stp	x24, x23, [sp, #0x20]
00000000005d3e90	stp	x22, x21, [sp, #0x30]
00000000005d3e94	stp	x20, x19, [sp, #0x40]
00000000005d3e98	stp	x29, x30, [sp, #0x50]
00000000005d3e9c	add	x29, sp, #0x50
00000000005d3ea0	mov	x25, x1
00000000005d3ea4	mov	x21, x0
00000000005d3ea8	mov	x22, x1
00000000005d3eac	ldrh	w8, [x22], #0x60
00000000005d3eb0	mov	x20, x0
00000000005d3eb4	strh	w8, [x20], #0x60
00000000005d3eb8	add	x19, x0, #0x8
00000000005d3ebc	add	x1, x1, #0x8
00000000005d3ec0	mov	x0, x19
00000000005d3ec4	bl	__ZN5ccSetC1ERKS_
00000000005d3ec8	mov	x0, x20
00000000005d3ecc	mov	x1, x22
00000000005d3ed0	bl	__ZN5ccSetC1ERKS_
00000000005d3ed4	add	x22, x21, #0xb8
00000000005d3ed8	add	x1, x25, #0xb8
00000000005d3edc	mov	x0, x22
00000000005d3ee0	bl	__ZN5ccSetC1ERKS_
00000000005d3ee4	add	x23, x21, #0x110
00000000005d3ee8	add	x1, x25, #0x110
00000000005d3eec	mov	x0, x23
00000000005d3ef0	bl	__ZN5ccSetC1ERKS_
00000000005d3ef4	add	x24, x21, #0x168
00000000005d3ef8	add	x1, x25, #0x168
00000000005d3efc	mov	x0, x24
00000000005d3f00	bl	__ZN5ccSetC1ERKS_
00000000005d3f04	ldr	w8, [x25, #0x1c0]
00000000005d3f08	str	w8, [x21, #0x1c0]
00000000005d3f0c	ldr	x8, [x25, #0x1c8]
00000000005d3f10	ldr	w9, [x25, #0x1d0]
00000000005d3f14	str	w9, [x21, #0x1d0]
00000000005d3f18	str	x8, [x21, #0x1c8]
00000000005d3f1c	add	x26, x21, #0x1d8
00000000005d3f20	ldrsb	w8, [x25, #0x1ef]
00000000005d3f24	tbnz	w8, #0x1f, 0x5d3f40
00000000005d3f28	add	x8, x25, #0x1d8
00000000005d3f2c	ldr	q0, [x8]
00000000005d3f30	ldr	x8, [x8, #0x10]
00000000005d3f34	str	x8, [x26, #0x10]
00000000005d3f38	str	q0, [x26]
00000000005d3f3c	b	0x5d3f4c
00000000005d3f40	ldp	x1, x2, [x25, #0x1d8]
00000000005d3f44	mov	x0, x26
00000000005d3f48	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000005d3f4c	add	x27, x21, #0x1f0
00000000005d3f50	ldrsb	w8, [x25, #0x207]
00000000005d3f54	tbnz	w8, #0x1f, 0x5d3f70
00000000005d3f58	add	x8, x25, #0x1f0
00000000005d3f5c	ldr	q0, [x8]
00000000005d3f60	ldr	x8, [x8, #0x10]
00000000005d3f64	str	x8, [x27, #0x10]
00000000005d3f68	str	q0, [x27]
00000000005d3f6c	b	0x5d3f7c
00000000005d3f70	ldp	x1, x2, [x25, #0x1f0]
00000000005d3f74	mov	x0, x27
00000000005d3f78	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000005d3f7c	add	x0, x21, #0x208
00000000005d3f80	ldrsb	w8, [x25, #0x21f]
00000000005d3f84	tbnz	w8, #0x1f, 0x5d3fa0
00000000005d3f88	add	x8, x25, #0x208
00000000005d3f8c	ldr	q0, [x8]
00000000005d3f90	ldr	x8, [x8, #0x10]
00000000005d3f94	str	x8, [x0, #0x10]
00000000005d3f98	str	q0, [x0]
00000000005d3f9c	b	0x5d3fac
00000000005d3fa0	ldr	x1, [x25, #0x208]
00000000005d3fa4	ldr	x2, [x25, #0x210]
00000000005d3fa8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000005d3fac	ldr	x8, [x25, #0x220]
00000000005d3fb0	ldr	w9, [x25, #0x228]
00000000005d3fb4	str	w9, [x21, #0x228]
00000000005d3fb8	str	x8, [x21, #0x220]
00000000005d3fbc	add	x26, x21, #0x230
00000000005d3fc0	ldrsb	w8, [x25, #0x247]
00000000005d3fc4	tbnz	w8, #0x1f, 0x5d3fe0
00000000005d3fc8	add	x8, x25, #0x230
00000000005d3fcc	ldr	q0, [x8]
00000000005d3fd0	ldr	x8, [x8, #0x10]
00000000005d3fd4	str	x8, [x26, #0x10]
00000000005d3fd8	str	q0, [x26]
00000000005d3fdc	b	0x5d3ff0
00000000005d3fe0	ldr	x1, [x25, #0x230]
00000000005d3fe4	ldr	x2, [x25, #0x238]
00000000005d3fe8	mov	x0, x26
00000000005d3fec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000005d3ff0	add	x27, x21, #0x248
00000000005d3ff4	ldrsb	w8, [x25, #0x25f]
00000000005d3ff8	tbnz	w8, #0x1f, 0x5d4014
00000000005d3ffc	add	x8, x25, #0x248
00000000005d4000	ldr	q0, [x8]
00000000005d4004	ldr	x8, [x8, #0x10]
00000000005d4008	str	x8, [x27, #0x10]
00000000005d400c	str	q0, [x27]
00000000005d4010	b	0x5d4024
00000000005d4014	ldr	x1, [x25, #0x248]
00000000005d4018	ldr	x2, [x25, #0x250]
00000000005d401c	mov	x0, x27
00000000005d4020	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000005d4024	add	x0, x21, #0x260
00000000005d4028	ldrsb	w8, [x25, #0x277]
00000000005d402c	tbnz	w8, #0x1f, 0x5d4048
00000000005d4030	add	x8, x25, #0x260
00000000005d4034	ldr	q0, [x8]
00000000005d4038	ldr	x8, [x8, #0x10]
00000000005d403c	str	x8, [x0, #0x10]
00000000005d4040	str	q0, [x0]
00000000005d4044	b	0x5d4054
00000000005d4048	ldr	x1, [x25, #0x260]
00000000005d404c	ldr	x2, [x25, #0x268]
00000000005d4050	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000005d4054	add	x8, x21, #0x278
00000000005d4058	add	x9, x25, #0x278
00000000005d405c	str	xzr, [x21, #0x288]
00000000005d4060	movi.2d	v0, #0000000000000000
00000000005d4064	str	q0, [x8]
00000000005d4068	ldr	x8, [x25, #0x278]
00000000005d406c	str	x8, [x21, #0x278]
00000000005d4070	ldr	x8, [x25, #0x280]
00000000005d4074	str	x8, [x21, #0x280]
00000000005d4078	ldr	x8, [x25, #0x288]
00000000005d407c	str	x8, [x21, #0x288]
00000000005d4080	str	xzr, [x25, #0x288]
00000000005d4084	str	q0, [x9]
00000000005d4088	str	xzr, [x21, #0x2a0]
00000000005d408c	str	q0, [x21, #0x290]
00000000005d4090	ldr	x8, [x25, #0x290]
00000000005d4094	str	x8, [x21, #0x290]
00000000005d4098	ldr	x8, [x25, #0x298]
00000000005d409c	str	x8, [x21, #0x298]
00000000005d40a0	ldr	x8, [x25, #0x2a0]
00000000005d40a4	str	x8, [x21, #0x2a0]
00000000005d40a8	str	xzr, [x25, #0x2a0]
00000000005d40ac	str	q0, [x25, #0x290]
00000000005d40b0	add	x8, x21, #0x2a8
00000000005d40b4	add	x9, x25, #0x2a8
00000000005d40b8	str	xzr, [x21, #0x2b8]
00000000005d40bc	str	q0, [x8]
00000000005d40c0	ldr	x8, [x25, #0x2a8]
00000000005d40c4	str	x8, [x21, #0x2a8]
00000000005d40c8	ldr	x8, [x25, #0x2b0]
00000000005d40cc	str	x8, [x21, #0x2b0]
00000000005d40d0	ldr	x8, [x25, #0x2b8]
00000000005d40d4	str	x8, [x21, #0x2b8]
00000000005d40d8	str	xzr, [x25, #0x2b8]
00000000005d40dc	str	q0, [x9]
00000000005d40e0	mov	x0, x21
00000000005d40e4	ldp	x29, x30, [sp, #0x50]
00000000005d40e8	ldp	x20, x19, [sp, #0x40]
00000000005d40ec	ldp	x22, x21, [sp, #0x30]
00000000005d40f0	ldp	x24, x23, [sp, #0x20]
00000000005d40f4	ldp	x26, x25, [sp, #0x10]
00000000005d40f8	ldp	x28, x27, [sp], #0x60
00000000005d40fc	ret
00000000005d4100	mov	x25, x0
00000000005d4104	ldrsb	w8, [x21, #0x25f]
00000000005d4108	tbz	w8, #0x1f, 0x5d411c
00000000005d410c	ldr	x0, [x27]
00000000005d4110	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005d4114	b	0x5d411c
00000000005d4118	mov	x25, x0
00000000005d411c	ldrsb	w8, [x21, #0x247]
00000000005d4120	tbz	w8, #0x1f, 0x5d4134
00000000005d4124	ldr	x0, [x26]
00000000005d4128	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005d412c	b	0x5d4134
00000000005d4130	mov	x25, x0
00000000005d4134	add	x0, x21, #0x1c8
00000000005d4138	bl	__ZN8SNLocantD2Ev
00000000005d413c	b	0x5d4174
00000000005d4140	mov	x25, x0
00000000005d4144	ldrsb	w8, [x21, #0x207]
00000000005d4148	tbz	w8, #0x1f, 0x5d415c
00000000005d414c	ldr	x0, [x27]
00000000005d4150	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005d4154	b	0x5d415c
00000000005d4158	mov	x25, x0
00000000005d415c	ldrsb	w8, [x21, #0x1ef]
00000000005d4160	tbz	w8, #0x1f, 0x5d4174
00000000005d4164	ldr	x0, [x26]
00000000005d4168	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005d416c	b	0x5d4174
00000000005d4170	mov	x25, x0
00000000005d4174	mov	x0, x24
00000000005d4178	bl	__ZN5ccSetD1Ev
00000000005d417c	b	0x5d4184
00000000005d4180	mov	x25, x0
00000000005d4184	mov	x0, x23
00000000005d4188	bl	__ZN5ccSetD1Ev
00000000005d418c	b	0x5d4194
00000000005d4190	mov	x25, x0
00000000005d4194	mov	x0, x22
00000000005d4198	bl	__ZN5ccSetD1Ev
00000000005d419c	mov	x0, x20
00000000005d41a0	bl	__ZN5ccSetD1Ev
00000000005d41a4	mov	x0, x19
00000000005d41a8	bl	__ZN5ccSetD1Ev
00000000005d41ac	mov	x0, x25
00000000005d41b0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
00000000005d41b4	mov	x25, x0
00000000005d41b8	b	0x5d419c
00000000005d41bc	mov	x25, x0
00000000005d41c0	b	0x5d41a4
```

### `SNParentHydrideBridgedRing::MAINRING_CANDIDATE* std::__1::__partition_with_equals_on_left[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedRing::MAINRING_CANDIDATE*, SNParentHydrideBridgedRing::MAINRING_CANDIDATE::BEST_MAINRING&>(SNParentHydrideBridgedRing::MAINRING_CANDIDATE*, SNParentHydrideBridgedRing::MAINRING_CANDIDATE*, SNParentHydrideBridgedRing::MAINRING_CANDIDATE::BEST_MAINRING&)`

- **符号原名**：`__ZNSt3__131__partition_with_equals_on_leftB8ue170006INS_17_ClassicAlgPolicyEPN26SNParentHydrideBridgedRing18MAINRING_CANDIDATEERNS3_13BEST_MAINRINGEEET0_S7_S7_T1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：131 行

```asm
00000000005d1c90	sub	sp, sp, #0x20
00000000005d1c94	ldp	w13, w9, [x0]
00000000005d1c98	ldp	w10, w11, [x0, #0x8]
00000000005d1c9c	ldr	w12, [x0, #0x10]
00000000005d1ca0	ldur	w14, [x1, #-0x10]
00000000005d1ca4	cmp	w9, w14
00000000005d1ca8	b.ne	0x5d1ccc
00000000005d1cac	ldur	w8, [x1, #-0x4]
00000000005d1cb0	cmp	w12, w8
00000000005d1cb4	b.ne	0x5d1d14
00000000005d1cb8	ldur	w8, [x1, #-0xc]
00000000005d1cbc	cmp	w10, w8
00000000005d1cc0	b.ne	0x5d1ccc
00000000005d1cc4	ldur	w8, [x1, #-0x8]
00000000005d1cc8	cmp	w11, w8
00000000005d1ccc	b.le	0x5d1d18
00000000005d1cd0	add	x8, x0, #0x14
00000000005d1cd4	ldr	w15, [x8, #0x4]
00000000005d1cd8	cmp	w9, w15
00000000005d1cdc	b.ne	0x5d1d00
00000000005d1ce0	ldr	w15, [x8, #0x10]
00000000005d1ce4	cmp	w12, w15
00000000005d1ce8	b.ne	0x5d1d08
00000000005d1cec	ldr	w15, [x8, #0x8]
00000000005d1cf0	cmp	w10, w15
00000000005d1cf4	b.ne	0x5d1d00
00000000005d1cf8	ldr	w15, [x8, #0xc]
00000000005d1cfc	cmp	w11, w15
00000000005d1d00	b.le	0x5d1d0c
00000000005d1d04	b	0x5d1d64
00000000005d1d08	b.lt	0x5d1d64
00000000005d1d0c	add	x8, x8, #0x14
00000000005d1d10	b	0x5d1cd4
00000000005d1d14	b.lt	0x5d1cd0
00000000005d1d18	add	x8, x0, #0x14
00000000005d1d1c	cmp	x8, x1
00000000005d1d20	b.hs	0x5d1d64
00000000005d1d24	ldr	w15, [x8, #0x4]
00000000005d1d28	cmp	w9, w15
00000000005d1d2c	b.ne	0x5d1d50
00000000005d1d30	ldr	w15, [x8, #0x10]
00000000005d1d34	cmp	w12, w15
00000000005d1d38	b.ne	0x5d1d58
00000000005d1d3c	ldr	w15, [x8, #0x8]
00000000005d1d40	cmp	w10, w15
00000000005d1d44	b.ne	0x5d1d50
00000000005d1d48	ldr	w15, [x8, #0xc]
00000000005d1d4c	cmp	w11, w15
00000000005d1d50	b.le	0x5d1d5c
00000000005d1d54	b	0x5d1d64
00000000005d1d58	b.lt	0x5d1d64
00000000005d1d5c	add	x8, x8, #0x14
00000000005d1d60	b	0x5d1d1c
00000000005d1d64	cmp	x8, x1
00000000005d1d68	b.hs	0x5d1e60
00000000005d1d6c	sub	x15, x1, #0xc
00000000005d1d70	cmp	w9, w14
00000000005d1d74	b.ne	0x5d1d98
00000000005d1d78	ldr	w14, [x15, #0x8]
00000000005d1d7c	cmp	w12, w14
00000000005d1d80	b.ne	0x5d1da0
00000000005d1d84	ldr	w14, [x15]
00000000005d1d88	cmp	w10, w14
00000000005d1d8c	b.ne	0x5d1d98
00000000005d1d90	ldr	w14, [x15, #0x4]
00000000005d1d94	cmp	w11, w14
00000000005d1d98	b.gt	0x5d1da4
00000000005d1d9c	b	0x5d1db0
00000000005d1da0	b.ge	0x5d1db0
00000000005d1da4	ldur	w14, [x15, #-0x18]
00000000005d1da8	sub	x15, x15, #0x14
00000000005d1dac	b	0x5d1d70
00000000005d1db0	sub	x1, x15, #0x8
00000000005d1db4	b	0x5d1e60
00000000005d1db8	ldr	q0, [x8]
00000000005d1dbc	ldr	w14, [x8, #0x10]
00000000005d1dc0	str	w14, [sp, #0x10]
00000000005d1dc4	str	q0, [sp]
00000000005d1dc8	ldr	q0, [x1]
00000000005d1dcc	ldr	w14, [x1, #0x10]
00000000005d1dd0	str	w14, [x8, #0x10]
00000000005d1dd4	str	q0, [x8]
00000000005d1dd8	ldr	q0, [sp]
00000000005d1ddc	ldr	w14, [sp, #0x10]
00000000005d1de0	str	w14, [x1, #0x10]
00000000005d1de4	str	q0, [x1]
00000000005d1de8	add	x8, x8, #0x14
00000000005d1dec	ldr	w14, [x8, #0x4]
00000000005d1df0	cmp	w9, w14
00000000005d1df4	b.ne	0x5d1e18
00000000005d1df8	ldr	w14, [x8, #0x10]
00000000005d1dfc	cmp	w12, w14
00000000005d1e00	b.ne	0x5d1e20
00000000005d1e04	ldr	w14, [x8, #0x8]
00000000005d1e08	cmp	w10, w14
00000000005d1e0c	b.ne	0x5d1e18
00000000005d1e10	ldr	w14, [x8, #0xc]
00000000005d1e14	cmp	w11, w14
00000000005d1e18	b.le	0x5d1de8
00000000005d1e1c	b	0x5d1e2c
00000000005d1e20	b.ge	0x5d1de8
00000000005d1e24	b	0x5d1e2c
00000000005d1e28	b.ge	0x5d1e60
00000000005d1e2c	sub	x1, x1, #0x14
00000000005d1e30	ldr	w14, [x1, #0x4]
00000000005d1e34	cmp	w9, w14
00000000005d1e38	b.ne	0x5d1e5c
00000000005d1e3c	ldr	w14, [x1, #0x10]
00000000005d1e40	cmp	w12, w14
00000000005d1e44	b.ne	0x5d1e28
00000000005d1e48	ldr	w14, [x1, #0x8]
00000000005d1e4c	cmp	w10, w14
00000000005d1e50	b.ne	0x5d1e5c
00000000005d1e54	ldr	w14, [x1, #0xc]
00000000005d1e58	cmp	w11, w14
00000000005d1e5c	b.gt	0x5d1e2c
00000000005d1e60	cmp	x8, x1
00000000005d1e64	b.lo	0x5d1db8
00000000005d1e68	sub	x14, x8, #0x14
00000000005d1e6c	cmp	x14, x0
00000000005d1e70	b.eq	0x5d1e84
00000000005d1e74	ldr	q0, [x14]
00000000005d1e78	ldr	w14, [x14, #0x10]
00000000005d1e7c	str	w14, [x0, #0x10]
00000000005d1e80	str	q0, [x0]
00000000005d1e84	stp	w13, w9, [x8, #-0x14]
00000000005d1e88	stp	w10, w11, [x8, #-0xc]
00000000005d1e8c	stur	w12, [x8, #-0x4]
00000000005d1e90	mov	x0, x8
00000000005d1e94	add	sp, sp, #0x20
00000000005d1e98	ret
```

### `SNParentHydrideBridgedRing::MAINRING_CANDIDATE* std::__1::__partial_sort_impl[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedRing::MAINRING_CANDIDATE::BEST_MAINRING&, SNParentHydrideBridgedRing::MAINRING_CANDIDATE*, SNParentHydrideBridgedRing::MAINRING_CANDIDATE*>(SNParentHydrideBridgedRing::MAINRING_CANDIDATE*, SNParentHydrideBridgedRing::MAINRING_CANDIDATE*, SNParentHydrideBridgedRing::MAINRING_CANDIDATE*, SNParentHydrideBridgedRing::MAINRING_CANDIDATE::BEST_MAINRING&)`

- **符号原名**：`__ZNSt3__119__partial_sort_implB8ue170006INS_17_ClassicAlgPolicyERN26SNParentHydrideBridgedRing18MAINRING_CANDIDATE13BEST_MAINRINGEPS3_S6_EET1_S7_S7_T2_OT0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：125 行

```asm
00000000005d268c	sub	sp, sp, #0x90
00000000005d2690	stp	x26, x25, [sp, #0x40]
00000000005d2694	stp	x24, x23, [sp, #0x50]
00000000005d2698	stp	x22, x21, [sp, #0x60]
00000000005d269c	stp	x20, x19, [sp, #0x70]
00000000005d26a0	stp	x29, x30, [sp, #0x80]
00000000005d26a4	add	x29, sp, #0x80
00000000005d26a8	mov	x22, x2
00000000005d26ac	cmp	x0, x1
00000000005d26b0	b.eq	0x5d2860
00000000005d26b4	mov	x19, x3
00000000005d26b8	mov	x21, x1
00000000005d26bc	mov	x20, x0
00000000005d26c0	sub	x25, x1, x0
00000000005d26c4	mov	x8, #0x6666666666666666
00000000005d26c8	movk	x8, #0x6667
00000000005d26cc	smulh	x8, x25, x8
00000000005d26d0	asr	x9, x8, #3
00000000005d26d4	add	x23, x9, x8, lsr #63
00000000005d26d8	cmp	x25, #0x15
00000000005d26dc	b.lt	0x5d2714
00000000005d26e0	sub	x8, x23, #0x2
00000000005d26e4	lsr	x8, x8, #1
00000000005d26e8	add	x26, x8, #0x1
00000000005d26ec	mov	w9, #0x14
00000000005d26f0	madd	x24, x8, x9, x20
00000000005d26f4	mov	x0, x20
00000000005d26f8	mov	x1, x19
00000000005d26fc	mov	x2, x23
00000000005d2700	mov	x3, x24
00000000005d2704	bl	__ZNSt3__111__sift_downB8ue170006INS_17_ClassicAlgPolicyERN26SNParentHydrideBridgedRing18MAINRING_CANDIDATE13BEST_MAINRINGEPS3_EEvT1_OT0_NS_15iterator_traitsIS7_E15difference_typeES7_
00000000005d2708	sub	x24, x24, #0x14
00000000005d270c	sub	x26, x26, #0x1
00000000005d2710	cbnz	x26, 0x5d26f4
00000000005d2714	mov	x24, x21
00000000005d2718	cmp	x21, x22
00000000005d271c	b.eq	0x5d27b4
00000000005d2720	mov	x24, x21
00000000005d2724	ldr	w8, [x24, #0x4]
00000000005d2728	ldr	w9, [x20, #0x4]
00000000005d272c	cmp	w8, w9
00000000005d2730	b.ne	0x5d2760
00000000005d2734	ldr	w8, [x24, #0x10]
00000000005d2738	ldr	w9, [x20, #0x10]
00000000005d273c	cmp	w8, w9
00000000005d2740	b.ne	0x5d27a8
00000000005d2744	ldr	w8, [x24, #0x8]
00000000005d2748	ldr	w9, [x20, #0x8]
00000000005d274c	cmp	w8, w9
00000000005d2750	b.ne	0x5d2760
00000000005d2754	ldr	w8, [x24, #0xc]
00000000005d2758	ldr	w9, [x20, #0xc]
00000000005d275c	cmp	w8, w9
00000000005d2760	b.le	0x5d2798
00000000005d2764	ldr	w8, [x24, #0x10]
00000000005d2768	ldr	q0, [x24]
00000000005d276c	ldr	w9, [x20, #0x10]
00000000005d2770	ldr	q1, [x20]
00000000005d2774	str	q1, [x24]
00000000005d2778	str	w9, [x24, #0x10]
00000000005d277c	str	q0, [x20]
00000000005d2780	str	w8, [x20, #0x10]
00000000005d2784	mov	x0, x20
00000000005d2788	mov	x1, x19
00000000005d278c	mov	x2, x23
00000000005d2790	mov	x3, x20
00000000005d2794	bl	__ZNSt3__111__sift_downB8ue170006INS_17_ClassicAlgPolicyERN26SNParentHydrideBridgedRing18MAINRING_CANDIDATE13BEST_MAINRINGEPS3_EEvT1_OT0_NS_15iterator_traitsIS7_E15difference_typeES7_
00000000005d2798	add	x24, x24, #0x14
00000000005d279c	cmp	x24, x22
00000000005d27a0	b.ne	0x5d2724
00000000005d27a4	b	0x5d27b0
00000000005d27a8	b.lt	0x5d2764
00000000005d27ac	b	0x5d2798
00000000005d27b0	mov	x24, x22
00000000005d27b4	cmp	x25, #0x15
00000000005d27b8	b.lt	0x5d285c
00000000005d27bc	mov	x23, #-0x3333333333333334
00000000005d27c0	movk	x23, #0xcccd
00000000005d27c4	umulh	x8, x25, x23
00000000005d27c8	lsr	x22, x8, #4
00000000005d27cc	sub	x21, x21, #0x14
00000000005d27d0	ldr	q0, [x20]
00000000005d27d4	str	q0, [sp, #0x20]
00000000005d27d8	ldr	w8, [x20, #0x10]
00000000005d27dc	str	w8, [sp, #0x30]
00000000005d27e0	mov	x0, x20
00000000005d27e4	mov	x1, x19
00000000005d27e8	mov	x2, x22
00000000005d27ec	bl	__ZNSt3__117__floyd_sift_downB8ue170006INS_17_ClassicAlgPolicyERN26SNParentHydrideBridgedRing18MAINRING_CANDIDATE13BEST_MAINRINGEPS3_EET1_S7_OT0_NS_15iterator_traitsIS7_E15difference_typeE
00000000005d27f0	cmp	x21, x0
00000000005d27f4	b.eq	0x5d2838
00000000005d27f8	ldr	q0, [x21]
00000000005d27fc	ldr	w8, [x21, #0x10]
00000000005d2800	str	w8, [x0, #0x10]
00000000005d2804	str	q0, [x0]
00000000005d2808	add	x1, x0, #0x14
00000000005d280c	ldr	q0, [sp, #0x20]
00000000005d2810	str	q0, [x21]
00000000005d2814	ldr	w8, [sp, #0x30]
00000000005d2818	str	w8, [x21, #0x10]
00000000005d281c	sub	x8, x1, x20
00000000005d2820	asr	x8, x8, #2
00000000005d2824	mul	x3, x8, x23
00000000005d2828	mov	x0, x20
00000000005d282c	mov	x2, x19
00000000005d2830	bl	__ZNSt3__19__sift_upB8ue170006INS_17_ClassicAlgPolicyERN26SNParentHydrideBridgedRing18MAINRING_CANDIDATE13BEST_MAINRINGEPS3_EEvT1_S7_OT0_NS_15iterator_traitsIS7_E15difference_typeE
00000000005d2834	b	0x5d2848
00000000005d2838	ldr	q0, [sp, #0x20]
00000000005d283c	str	q0, [x0]
00000000005d2840	ldr	w8, [sp, #0x30]
00000000005d2844	str	w8, [x0, #0x10]
00000000005d2848	sub	x8, x22, #0x1
00000000005d284c	sub	x21, x21, #0x14
00000000005d2850	cmp	x22, #0x2
00000000005d2854	mov	x22, x8
00000000005d2858	b.gt	0x5d27d0
00000000005d285c	mov	x22, x24
00000000005d2860	mov	x0, x22
00000000005d2864	ldp	x29, x30, [sp, #0x80]
00000000005d2868	ldp	x20, x19, [sp, #0x70]
00000000005d286c	ldp	x22, x21, [sp, #0x60]
00000000005d2870	ldp	x24, x23, [sp, #0x50]
00000000005d2874	ldp	x26, x25, [sp, #0x40]
00000000005d2878	add	sp, sp, #0x90
00000000005d287c	ret
```

### `SNParentHydrideBridgedRing::BRIDGED_RING::operator<(SNParentHydrideBridgedRing::BRIDGED_RING const&) const`

- **符号原名**：`__ZNK26SNParentHydrideBridgedRing12BRIDGED_RINGltERKS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：92 行

```asm
00000000005bc23c	stp	x24, x23, [sp, #-0x40]!
00000000005bc240	stp	x22, x21, [sp, #0x10]
00000000005bc244	stp	x20, x19, [sp, #0x20]
00000000005bc248	stp	x29, x30, [sp, #0x30]
00000000005bc24c	add	x29, sp, #0x30
00000000005bc250	ldr	w8, [x0, #0xc]
00000000005bc254	ldr	w9, [x1, #0xc]
00000000005bc258	cmp	w8, w9
00000000005bc25c	b.ne	0x5bc32c
00000000005bc260	mov	x19, x1
00000000005bc264	mov	x20, x0
00000000005bc268	ldr	w8, [x0]
00000000005bc26c	ldr	w9, [x1]
00000000005bc270	cmp	w8, w9
00000000005bc274	b.ne	0x5bc334
00000000005bc278	ldr	w8, [x20, #0x4]
00000000005bc27c	ldr	w9, [x19, #0x4]
00000000005bc280	cmp	w8, w9
00000000005bc284	b.ne	0x5bc334
00000000005bc288	ldp	x8, x9, [x20, #0x10]
00000000005bc28c	sub	x10, x9, x8
00000000005bc290	asr	x11, x10, #2
00000000005bc294	ldp	x9, x12, [x19, #0x10]
00000000005bc298	sub	x12, x12, x9
00000000005bc29c	asr	x12, x12, #2
00000000005bc2a0	cmp	x12, x10, asr #2
00000000005bc2a4	csel	x21, x12, x11, lo
00000000005bc2a8	cbz	x21, 0x5bc34c
00000000005bc2ac	mov	x10, x21
00000000005bc2b0	ldr	w11, [x8]
00000000005bc2b4	ldr	w12, [x9]
00000000005bc2b8	cmp	w11, w12
00000000005bc2bc	b.ne	0x5bc32c
00000000005bc2c0	add	x9, x9, #0x4
00000000005bc2c4	add	x8, x8, #0x4
00000000005bc2c8	subs	x10, x10, #0x1
00000000005bc2cc	b.ne	0x5bc2b0
00000000005bc2d0	cbz	x21, 0x5bc34c
00000000005bc2d4	mov	x22, #0x0
00000000005bc2d8	mov	w23, #0x58
00000000005bc2dc	ldr	x8, [x20, #0x28]
00000000005bc2e0	add	x8, x8, x23
00000000005bc2e4	sub	x0, x8, #0x58
00000000005bc2e8	ldr	x8, [x19, #0x28]
00000000005bc2ec	add	x8, x8, x23
00000000005bc2f0	sub	x1, x8, #0x58
00000000005bc2f4	bl	__ZNK8SNLocanteqERKS_
00000000005bc2f8	tbz	w0, #0x0, 0x5bc354
00000000005bc2fc	ldr	x8, [x20, #0x28]
00000000005bc300	add	x0, x8, x23
00000000005bc304	ldr	x8, [x19, #0x28]
00000000005bc308	add	x1, x8, x23
00000000005bc30c	bl	__ZNK8SNLocanteqERKS_
00000000005bc310	tbz	w0, #0x0, 0x5bc374
00000000005bc314	mov	w0, #0x0
00000000005bc318	add	x22, x22, #0x1
00000000005bc31c	add	x23, x23, #0xb0
00000000005bc320	cmp	x21, x22
00000000005bc324	b.ne	0x5bc2dc
00000000005bc328	b	0x5bc338
00000000005bc32c	cset	w0, gt
00000000005bc330	b	0x5bc338
00000000005bc334	cset	w0, lt
00000000005bc338	ldp	x29, x30, [sp, #0x30]
00000000005bc33c	ldp	x20, x19, [sp, #0x20]
00000000005bc340	ldp	x22, x21, [sp, #0x10]
00000000005bc344	ldp	x24, x23, [sp], #0x40
00000000005bc348	ret
00000000005bc34c	mov	w0, #0x0
00000000005bc350	b	0x5bc338
00000000005bc354	and	x8, x22, #0xffffffff
00000000005bc358	ldr	x9, [x20, #0x28]
00000000005bc35c	mov	w10, #0xb0
00000000005bc360	mul	x8, x8, x10
00000000005bc364	add	x0, x9, x8
00000000005bc368	ldr	x9, [x19, #0x28]
00000000005bc36c	add	x1, x9, x8
00000000005bc370	b	0x5bc398
00000000005bc374	and	x8, x22, #0xffffffff
00000000005bc378	ldr	x9, [x20, #0x28]
00000000005bc37c	mov	w10, #0xb0
00000000005bc380	mul	x8, x8, x10
00000000005bc384	add	x9, x9, x8
00000000005bc388	add	x0, x9, #0x58
00000000005bc38c	ldr	x9, [x19, #0x28]
00000000005bc390	add	x8, x9, x8
00000000005bc394	add	x1, x8, #0x58
00000000005bc398	ldp	x29, x30, [sp, #0x30]
00000000005bc39c	ldp	x20, x19, [sp, #0x20]
00000000005bc3a0	ldp	x22, x21, [sp, #0x10]
00000000005bc3a4	ldp	x24, x23, [sp], #0x40
00000000005bc3a8	b	__ZNK8SNLocantltERKS_
```

### `SNParentHydrideBridgedRing::BRIDGE_INFO* std::__1::__partition_with_equals_on_left[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO::BEST_MAINBRIDGE&>(SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO::BEST_MAINBRIDGE&)`

- **符号原名**：`__ZNSt3__131__partition_with_equals_on_leftB8ue170006INS_17_ClassicAlgPolicyEPN26SNParentHydrideBridgedRing11BRIDGE_INFOERNS3_15BEST_MAINBRIDGEEEET0_S7_S7_T1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：91 行

```asm
00000000005d38c4	stp	x22, x21, [sp, #-0x30]!
00000000005d38c8	stp	x20, x19, [sp, #0x10]
00000000005d38cc	stp	x29, x30, [sp, #0x20]
00000000005d38d0	add	x29, sp, #0x20
00000000005d38d4	sub	sp, sp, #0x2d0
00000000005d38d8	mov	x20, x1
00000000005d38dc	mov	x19, x0
00000000005d38e0	stp	x1, x0, [x29, #-0x30]
00000000005d38e4	mov	x0, sp
00000000005d38e8	mov	x1, x19
00000000005d38ec	bl	__ZN26SNParentHydrideBridgedRing11BRIDGE_INFOC2EOS0_
00000000005d38f0	sub	x2, x20, #0x2c0
00000000005d38f4	mov	x1, sp
00000000005d38f8	bl	__ZNK26SNParentHydrideBridgedRing11BRIDGE_INFO15BEST_MAINBRIDGEclERKS0_S3_
00000000005d38fc	tbz	w0, #0x0, 0x5d3920
00000000005d3900	mov	x21, x19
00000000005d3904	add	x21, x21, #0x2c0
00000000005d3908	stur	x21, [x29, #-0x28]
00000000005d390c	mov	x1, sp
00000000005d3910	mov	x2, x21
00000000005d3914	bl	__ZNK26SNParentHydrideBridgedRing11BRIDGE_INFO15BEST_MAINBRIDGEclERKS0_S3_
00000000005d3918	tbz	w0, #0x0, 0x5d3904
00000000005d391c	b	0x5d3948
00000000005d3920	add	x8, x19, #0x2c0
00000000005d3924	mov	x21, x8
00000000005d3928	stur	x8, [x29, #-0x28]
00000000005d392c	cmp	x8, x20
00000000005d3930	b.hs	0x5d3948
00000000005d3934	mov	x1, sp
00000000005d3938	mov	x2, x21
00000000005d393c	bl	__ZNK26SNParentHydrideBridgedRing11BRIDGE_INFO15BEST_MAINBRIDGEclERKS0_S3_
00000000005d3940	add	x8, x21, #0x2c0
00000000005d3944	cbz	w0, 0x5d3924
00000000005d3948	cmp	x21, x20
00000000005d394c	b.hs	0x5d3968
00000000005d3950	sub	x20, x20, #0x2c0
00000000005d3954	stur	x20, [x29, #-0x30]
00000000005d3958	mov	x1, sp
00000000005d395c	mov	x2, x20
00000000005d3960	bl	__ZNK26SNParentHydrideBridgedRing11BRIDGE_INFO15BEST_MAINBRIDGEclERKS0_S3_
00000000005d3964	tbnz	w0, #0x0, 0x5d3950
00000000005d3968	cmp	x21, x20
00000000005d396c	b.hs	0x5d39b8
00000000005d3970	sub	x0, x29, #0x28
00000000005d3974	sub	x1, x29, #0x30
00000000005d3978	bl	__ZNSt3__18_IterOpsINS_17_ClassicAlgPolicyEE9iter_swapB8ue170006IRPN26SNParentHydrideBridgedRing11BRIDGE_INFOES7_EEvOT_OT0_
00000000005d397c	ldur	x8, [x29, #-0x28]
00000000005d3980	add	x2, x8, #0x2c0
00000000005d3984	stur	x2, [x29, #-0x28]
00000000005d3988	mov	x1, sp
00000000005d398c	bl	__ZNK26SNParentHydrideBridgedRing11BRIDGE_INFO15BEST_MAINBRIDGEclERKS0_S3_
00000000005d3990	cbz	w0, 0x5d397c
00000000005d3994	ldur	x8, [x29, #-0x30]
00000000005d3998	sub	x2, x8, #0x2c0
00000000005d399c	stur	x2, [x29, #-0x30]
00000000005d39a0	mov	x1, sp
00000000005d39a4	bl	__ZNK26SNParentHydrideBridgedRing11BRIDGE_INFO15BEST_MAINBRIDGEclERKS0_S3_
00000000005d39a8	tbnz	w0, #0x0, 0x5d3994
00000000005d39ac	ldp	x8, x21, [x29, #-0x30]
00000000005d39b0	cmp	x21, x8
00000000005d39b4	b.lo	0x5d3970
00000000005d39b8	sub	x20, x21, #0x2c0
00000000005d39bc	cmp	x20, x19
00000000005d39c0	b.eq	0x5d39d0
00000000005d39c4	mov	x0, x19
00000000005d39c8	mov	x1, x20
00000000005d39cc	bl	__ZN26SNParentHydrideBridgedRing11BRIDGE_INFOaSEOS0_
00000000005d39d0	mov	x1, sp
00000000005d39d4	mov	x0, x20
00000000005d39d8	bl	__ZN26SNParentHydrideBridgedRing11BRIDGE_INFOaSEOS0_
00000000005d39dc	ldur	x19, [x29, #-0x28]
00000000005d39e0	mov	x0, sp
00000000005d39e4	bl	__ZN26SNParentHydrideBridgedRing11BRIDGE_INFOD2Ev
00000000005d39e8	mov	x0, x19
00000000005d39ec	add	sp, sp, #0x2d0
00000000005d39f0	ldp	x29, x30, [sp, #0x20]
00000000005d39f4	ldp	x20, x19, [sp, #0x10]
00000000005d39f8	ldp	x22, x21, [sp], #0x30
00000000005d39fc	ret
00000000005d3a00	b	0x5d3a1c
00000000005d3a04	b	0x5d3a1c
00000000005d3a08	b	0x5d3a1c
00000000005d3a0c	b	0x5d3a1c
00000000005d3a10	b	0x5d3a1c
00000000005d3a14	b	0x5d3a1c
00000000005d3a18	b	0x5d3a1c
00000000005d3a1c	mov	x19, x0
00000000005d3a20	mov	x0, sp
00000000005d3a24	bl	__ZN26SNParentHydrideBridgedRing11BRIDGE_INFOD2Ev
00000000005d3a28	mov	x0, x19
00000000005d3a2c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydrideBridgedRing::BRIDGE_INFO* std::__1::__partition_with_equals_on_left[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO::SORT_SECONDARY_BRIDGES&>(SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO::SORT_SECONDARY_BRIDGES&)`

- **符号原名**：`__ZNSt3__131__partition_with_equals_on_leftB8ue170006INS_17_ClassicAlgPolicyEPN26SNParentHydrideBridgedRing11BRIDGE_INFOERNS3_22SORT_SECONDARY_BRIDGESEEET0_S7_S7_T1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：91 行

```asm
00000000005d5cec	stp	x22, x21, [sp, #-0x30]!
00000000005d5cf0	stp	x20, x19, [sp, #0x10]
00000000005d5cf4	stp	x29, x30, [sp, #0x20]
00000000005d5cf8	add	x29, sp, #0x20
00000000005d5cfc	sub	sp, sp, #0x2d0
00000000005d5d00	mov	x20, x1
00000000005d5d04	mov	x19, x0
00000000005d5d08	stp	x1, x0, [x29, #-0x30]
00000000005d5d0c	mov	x0, sp
00000000005d5d10	mov	x1, x19
00000000005d5d14	bl	__ZN26SNParentHydrideBridgedRing11BRIDGE_INFOC2EOS0_
00000000005d5d18	sub	x2, x20, #0x2c0
00000000005d5d1c	mov	x1, sp
00000000005d5d20	bl	__ZNK26SNParentHydrideBridgedRing11BRIDGE_INFO22SORT_SECONDARY_BRIDGESclERKS0_S3_
00000000005d5d24	tbz	w0, #0x0, 0x5d5d48
00000000005d5d28	mov	x21, x19
00000000005d5d2c	add	x21, x21, #0x2c0
00000000005d5d30	stur	x21, [x29, #-0x28]
00000000005d5d34	mov	x1, sp
00000000005d5d38	mov	x2, x21
00000000005d5d3c	bl	__ZNK26SNParentHydrideBridgedRing11BRIDGE_INFO22SORT_SECONDARY_BRIDGESclERKS0_S3_
00000000005d5d40	tbz	w0, #0x0, 0x5d5d2c
00000000005d5d44	b	0x5d5d70
00000000005d5d48	add	x8, x19, #0x2c0
00000000005d5d4c	mov	x21, x8
00000000005d5d50	stur	x8, [x29, #-0x28]
00000000005d5d54	cmp	x8, x20
00000000005d5d58	b.hs	0x5d5d70
00000000005d5d5c	mov	x1, sp
00000000005d5d60	mov	x2, x21
00000000005d5d64	bl	__ZNK26SNParentHydrideBridgedRing11BRIDGE_INFO22SORT_SECONDARY_BRIDGESclERKS0_S3_
00000000005d5d68	add	x8, x21, #0x2c0
00000000005d5d6c	cbz	w0, 0x5d5d4c
00000000005d5d70	cmp	x21, x20
00000000005d5d74	b.hs	0x5d5d90
00000000005d5d78	sub	x20, x20, #0x2c0
00000000005d5d7c	stur	x20, [x29, #-0x30]
00000000005d5d80	mov	x1, sp
00000000005d5d84	mov	x2, x20
00000000005d5d88	bl	__ZNK26SNParentHydrideBridgedRing11BRIDGE_INFO22SORT_SECONDARY_BRIDGESclERKS0_S3_
00000000005d5d8c	tbnz	w0, #0x0, 0x5d5d78
00000000005d5d90	cmp	x21, x20
00000000005d5d94	b.hs	0x5d5de0
00000000005d5d98	sub	x0, x29, #0x28
00000000005d5d9c	sub	x1, x29, #0x30
00000000005d5da0	bl	__ZNSt3__18_IterOpsINS_17_ClassicAlgPolicyEE9iter_swapB8ue170006IRPN26SNParentHydrideBridgedRing11BRIDGE_INFOES7_EEvOT_OT0_
00000000005d5da4	ldur	x8, [x29, #-0x28]
00000000005d5da8	add	x2, x8, #0x2c0
00000000005d5dac	stur	x2, [x29, #-0x28]
00000000005d5db0	mov	x1, sp
00000000005d5db4	bl	__ZNK26SNParentHydrideBridgedRing11BRIDGE_INFO22SORT_SECONDARY_BRIDGESclERKS0_S3_
00000000005d5db8	cbz	w0, 0x5d5da4
00000000005d5dbc	ldur	x8, [x29, #-0x30]
00000000005d5dc0	sub	x2, x8, #0x2c0
00000000005d5dc4	stur	x2, [x29, #-0x30]
00000000005d5dc8	mov	x1, sp
00000000005d5dcc	bl	__ZNK26SNParentHydrideBridgedRing11BRIDGE_INFO22SORT_SECONDARY_BRIDGESclERKS0_S3_
00000000005d5dd0	tbnz	w0, #0x0, 0x5d5dbc
00000000005d5dd4	ldp	x8, x21, [x29, #-0x30]
00000000005d5dd8	cmp	x21, x8
00000000005d5ddc	b.lo	0x5d5d98
00000000005d5de0	sub	x20, x21, #0x2c0
00000000005d5de4	cmp	x20, x19
00000000005d5de8	b.eq	0x5d5df8
00000000005d5dec	mov	x0, x19
00000000005d5df0	mov	x1, x20
00000000005d5df4	bl	__ZN26SNParentHydrideBridgedRing11BRIDGE_INFOaSEOS0_
00000000005d5df8	mov	x1, sp
00000000005d5dfc	mov	x0, x20
00000000005d5e00	bl	__ZN26SNParentHydrideBridgedRing11BRIDGE_INFOaSEOS0_
00000000005d5e04	ldur	x19, [x29, #-0x28]
00000000005d5e08	mov	x0, sp
00000000005d5e0c	bl	__ZN26SNParentHydrideBridgedRing11BRIDGE_INFOD2Ev
00000000005d5e10	mov	x0, x19
00000000005d5e14	add	sp, sp, #0x2d0
00000000005d5e18	ldp	x29, x30, [sp, #0x20]
00000000005d5e1c	ldp	x20, x19, [sp, #0x10]
00000000005d5e20	ldp	x22, x21, [sp], #0x30
00000000005d5e24	ret
00000000005d5e28	b	0x5d5e44
00000000005d5e2c	b	0x5d5e44
00000000005d5e30	b	0x5d5e44
00000000005d5e34	b	0x5d5e44
00000000005d5e38	b	0x5d5e44
00000000005d5e3c	b	0x5d5e44
00000000005d5e40	b	0x5d5e44
00000000005d5e44	mov	x19, x0
00000000005d5e48	mov	x0, sp
00000000005d5e4c	bl	__ZN26SNParentHydrideBridgedRing11BRIDGE_INFOD2Ev
00000000005d5e50	mov	x0, x19
00000000005d5e54	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydrideBridgedRing::SNParentHydrideBridgedRing(SNNamedObject const*, ccSet const&, molecularBaseType)`

- **符号原名**：`__ZN26SNParentHydrideBridgedRingC2EPK13SNNamedObjectRK5ccSet17molecularBaseType`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：77 行

```asm
00000000005bc4b8	stp	x28, x27, [sp, #-0x60]!
00000000005bc4bc	stp	x26, x25, [sp, #0x10]
00000000005bc4c0	stp	x24, x23, [sp, #0x20]
00000000005bc4c4	stp	x22, x21, [sp, #0x30]
00000000005bc4c8	stp	x20, x19, [sp, #0x40]
00000000005bc4cc	stp	x29, x30, [sp, #0x50]
00000000005bc4d0	add	x29, sp, #0x50
00000000005bc4d4	mov	x19, x0
00000000005bc4d8	bl	__ZN19SNParentHydrideRingC2EPK13SNNamedObjectRK5ccSet17molecularBaseType
00000000005bc4dc	adrp	x8, 1040 ; 0x9cc000
00000000005bc4e0	add	x8, x8, #0xd10
00000000005bc4e4	str	x8, [x0]
00000000005bc4e8	add	x20, x0, #0x6d8
00000000005bc4ec	mov	x0, x20
00000000005bc4f0	mov	w1, #-0x1
00000000005bc4f4	bl	__ZN5ccSetC1Ei
00000000005bc4f8	add	x21, x19, #0x730
00000000005bc4fc	mov	x0, x21
00000000005bc500	mov	w1, #-0x1
00000000005bc504	bl	__ZN5ccSetC1Ei
00000000005bc508	add	x22, x19, #0x788
00000000005bc50c	str	xzr, [x19, #0x798]
00000000005bc510	add	x25, x19, #0x790
00000000005bc514	str	xzr, [x19, #0x790]
00000000005bc518	str	x25, [x19, #0x788]
00000000005bc51c	add	x23, x19, #0x7a0
00000000005bc520	str	xzr, [x19, #0x7a0]
00000000005bc524	str	xzr, [x19, #0x7b0]
00000000005bc528	str	xzr, [x19, #0x7a8]
00000000005bc52c	add	x24, x19, #0x7b8
00000000005bc530	add	x26, x19, #0x7c0
00000000005bc534	str	xzr, [x19, #0x7c8]
00000000005bc538	str	xzr, [x19, #0x7c0]
00000000005bc53c	str	x26, [x19, #0x7b8]
00000000005bc540	add	x27, x19, #0x7d0
00000000005bc544	str	x27, [x19, #0x7d0]
00000000005bc548	str	x27, [x19, #0x7d8]
00000000005bc54c	str	xzr, [x19, #0x7e0]
00000000005bc550	mov	x0, x20
00000000005bc554	bl	__ZN5ccSet5clearEv
00000000005bc558	mov	x0, x21
00000000005bc55c	bl	__ZN5ccSet5clearEv
00000000005bc560	mov	x0, x19
00000000005bc564	ldp	x29, x30, [sp, #0x50]
00000000005bc568	ldp	x20, x19, [sp, #0x40]
00000000005bc56c	ldp	x22, x21, [sp, #0x30]
00000000005bc570	ldp	x24, x23, [sp, #0x20]
00000000005bc574	ldp	x26, x25, [sp, #0x10]
00000000005bc578	ldp	x28, x27, [sp], #0x60
00000000005bc57c	ret
00000000005bc580	mov	x23, x0
00000000005bc584	b	0x5bc5d4
00000000005bc588	mov	x23, x0
00000000005bc58c	b	0x5bc5dc
00000000005bc590	mov	x8, x27
00000000005bc594	mov	x27, x23
00000000005bc598	mov	x23, x0
00000000005bc59c	mov	x0, x8
00000000005bc5a0	bl	__ZNSt3__110__list_impIN26SNParentHydrideBridgedRing12BRIDGED_RINGENS_9allocatorIS2_EEE5clearEv
00000000005bc5a4	ldr	x1, [x26]
00000000005bc5a8	mov	x0, x24
00000000005bc5ac	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorINS2_IN26SNParentHydrideBridgedRing11BRIDGE_INFOENS_9allocatorIS4_EEEENS5_IS7_EEEEEENS_19__map_value_compareIiSA_NS_4lessIiEELb1EEENS5_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
00000000005bc5b0	ldr	x0, [x27]
00000000005bc5b4	cbz	x0, 0x5bc5c0
00000000005bc5b8	str	x0, [x19, #0x7a8]
00000000005bc5bc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005bc5c0	ldr	x1, [x25]
00000000005bc5c4	mov	x0, x22
00000000005bc5c8	bl	__ZNSt3__16__treeINS_12__value_typeIi5ccSetEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000005bc5cc	mov	x0, x21
00000000005bc5d0	bl	__ZN5ccSetD1Ev
00000000005bc5d4	mov	x0, x20
00000000005bc5d8	bl	__ZN5ccSetD1Ev
00000000005bc5dc	mov	x0, x19
00000000005bc5e0	bl	__ZN19SNParentHydrideRingD2Ev
00000000005bc5e4	mov	x0, x23
00000000005bc5e8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydrideBridgedRing::SNParentHydrideBridgedRing(SNNamedObject const*, std::__1::vector<std::__1::vector<int, std::__1::allocator<int>>, std::__1::allocator<std::__1::vector<int, std::__1::allocator<int>>>> const&, molecularBaseType)`

- **符号原名**：`__ZN26SNParentHydrideBridgedRingC2EPK13SNNamedObjectRKNSt3__16vectorINS4_IiNS3_9allocatorIiEEEENS5_IS7_EEEE17molecularBaseType`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：77 行

```asm
00000000005bc5f0	stp	x28, x27, [sp, #-0x60]!
00000000005bc5f4	stp	x26, x25, [sp, #0x10]
00000000005bc5f8	stp	x24, x23, [sp, #0x20]
00000000005bc5fc	stp	x22, x21, [sp, #0x30]
00000000005bc600	stp	x20, x19, [sp, #0x40]
00000000005bc604	stp	x29, x30, [sp, #0x50]
00000000005bc608	add	x29, sp, #0x50
00000000005bc60c	mov	x19, x0
00000000005bc610	bl	__ZN19SNParentHydrideRingC2EPK13SNNamedObjectRKNSt3__16vectorINS4_IiNS3_9allocatorIiEEEENS5_IS7_EEEE17molecularBaseType
00000000005bc614	adrp	x8, 1040 ; 0x9cc000
00000000005bc618	add	x8, x8, #0xd10
00000000005bc61c	str	x8, [x0]
00000000005bc620	add	x20, x0, #0x6d8
00000000005bc624	mov	x0, x20
00000000005bc628	mov	w1, #-0x1
00000000005bc62c	bl	__ZN5ccSetC1Ei
00000000005bc630	add	x21, x19, #0x730
00000000005bc634	mov	x0, x21
00000000005bc638	mov	w1, #-0x1
00000000005bc63c	bl	__ZN5ccSetC1Ei
00000000005bc640	add	x22, x19, #0x788
00000000005bc644	str	xzr, [x19, #0x798]
00000000005bc648	add	x25, x19, #0x790
00000000005bc64c	str	xzr, [x19, #0x790]
00000000005bc650	str	x25, [x19, #0x788]
00000000005bc654	add	x23, x19, #0x7a0
00000000005bc658	str	xzr, [x19, #0x7a0]
00000000005bc65c	str	xzr, [x19, #0x7b0]
00000000005bc660	str	xzr, [x19, #0x7a8]
00000000005bc664	add	x24, x19, #0x7b8
00000000005bc668	add	x26, x19, #0x7c0
00000000005bc66c	str	xzr, [x19, #0x7c8]
00000000005bc670	str	xzr, [x19, #0x7c0]
00000000005bc674	str	x26, [x19, #0x7b8]
00000000005bc678	add	x27, x19, #0x7d0
00000000005bc67c	str	x27, [x19, #0x7d0]
00000000005bc680	str	x27, [x19, #0x7d8]
00000000005bc684	str	xzr, [x19, #0x7e0]
00000000005bc688	mov	x0, x20
00000000005bc68c	bl	__ZN5ccSet5clearEv
00000000005bc690	mov	x0, x21
00000000005bc694	bl	__ZN5ccSet5clearEv
00000000005bc698	mov	x0, x19
00000000005bc69c	ldp	x29, x30, [sp, #0x50]
00000000005bc6a0	ldp	x20, x19, [sp, #0x40]
00000000005bc6a4	ldp	x22, x21, [sp, #0x30]
00000000005bc6a8	ldp	x24, x23, [sp, #0x20]
00000000005bc6ac	ldp	x26, x25, [sp, #0x10]
00000000005bc6b0	ldp	x28, x27, [sp], #0x60
00000000005bc6b4	ret
00000000005bc6b8	mov	x23, x0
00000000005bc6bc	b	0x5bc70c
00000000005bc6c0	mov	x23, x0
00000000005bc6c4	b	0x5bc714
00000000005bc6c8	mov	x8, x27
00000000005bc6cc	mov	x27, x23
00000000005bc6d0	mov	x23, x0
00000000005bc6d4	mov	x0, x8
00000000005bc6d8	bl	__ZNSt3__110__list_impIN26SNParentHydrideBridgedRing12BRIDGED_RINGENS_9allocatorIS2_EEE5clearEv
00000000005bc6dc	ldr	x1, [x26]
00000000005bc6e0	mov	x0, x24
00000000005bc6e4	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorINS2_IN26SNParentHydrideBridgedRing11BRIDGE_INFOENS_9allocatorIS4_EEEENS5_IS7_EEEEEENS_19__map_value_compareIiSA_NS_4lessIiEELb1EEENS5_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
00000000005bc6e8	ldr	x0, [x27]
00000000005bc6ec	cbz	x0, 0x5bc6f8
00000000005bc6f0	str	x0, [x19, #0x7a8]
00000000005bc6f4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005bc6f8	ldr	x1, [x25]
00000000005bc6fc	mov	x0, x22
00000000005bc700	bl	__ZNSt3__16__treeINS_12__value_typeIi5ccSetEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000005bc704	mov	x0, x21
00000000005bc708	bl	__ZN5ccSetD1Ev
00000000005bc70c	mov	x0, x20
00000000005bc710	bl	__ZN5ccSetD1Ev
00000000005bc714	mov	x0, x19
00000000005bc718	bl	__ZN19SNParentHydrideRingD2Ev
00000000005bc71c	mov	x0, x23
00000000005bc720	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydrideBridgedRing::BRIDGE_INFO::SORT_SECONDARY_BRIDGES::operator()(SNParentHydrideBridgedRing::BRIDGE_INFO const&, SNParentHydrideBridgedRing::BRIDGE_INFO const&) const`

- **符号原名**：`__ZNK26SNParentHydrideBridgedRing11BRIDGE_INFO22SORT_SECONDARY_BRIDGESclERKS0_S3_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：72 行

```asm
00000000005bc098	stp	x24, x23, [sp, #-0x40]!
00000000005bc09c	stp	x22, x21, [sp, #0x10]
00000000005bc0a0	stp	x20, x19, [sp, #0x20]
00000000005bc0a4	stp	x29, x30, [sp, #0x30]
00000000005bc0a8	add	x29, sp, #0x30
00000000005bc0ac	ldrb	w8, [x1]
00000000005bc0b0	ldrb	w9, [x2]
00000000005bc0b4	cmp	w8, w9
00000000005bc0b8	b.ne	0x5bc134
00000000005bc0bc	mov	x19, x2
00000000005bc0c0	mov	x20, x1
00000000005bc0c4	ldrb	w8, [x1, #0x1]
00000000005bc0c8	ldrb	w9, [x2, #0x1]
00000000005bc0cc	cmp	w8, w9
00000000005bc0d0	b.ne	0x5bc140
00000000005bc0d4	add	x21, x20, #0x8
00000000005bc0d8	ldr	w23, [x20, #0x5c]
00000000005bc0dc	tbz	w23, #0x1f, 0x5bc0f0
00000000005bc0e0	mov	x0, x21
00000000005bc0e4	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005bc0e8	mov	x23, x0
00000000005bc0ec	str	w0, [x20, #0x5c]
00000000005bc0f0	add	x22, x19, #0x8
00000000005bc0f4	ldr	w0, [x19, #0x5c]
00000000005bc0f8	tbz	w0, #0x1f, 0x5bc108
00000000005bc0fc	mov	x0, x22
00000000005bc100	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005bc104	str	w0, [x19, #0x5c]
00000000005bc108	cmp	w23, w0
00000000005bc10c	b.ne	0x5bc14c
00000000005bc110	add	x21, x20, #0x1c8
00000000005bc114	add	x22, x19, #0x1c8
00000000005bc118	mov	x0, x21
00000000005bc11c	mov	x1, x22
00000000005bc120	bl	__ZNK8SNLocanteqERKS_
00000000005bc124	tbz	w0, #0x0, 0x5bc174
00000000005bc128	add	x0, x20, #0x220
00000000005bc12c	add	x1, x19, #0x220
00000000005bc130	b	0x5bc17c
00000000005bc134	cmp	w8, #0x0
00000000005bc138	cset	w0, ne
00000000005bc13c	b	0x5bc160
00000000005bc140	cmp	w8, #0x0
00000000005bc144	cset	w0, eq
00000000005bc148	b	0x5bc160
00000000005bc14c	ldr	w23, [x20, #0x5c]
00000000005bc150	tbnz	w23, #0x1f, 0x5bc190
00000000005bc154	tbnz	w0, #0x1f, 0x5bc1a8
00000000005bc158	cmp	w23, w0
00000000005bc15c	cset	w0, gt
00000000005bc160	ldp	x29, x30, [sp, #0x30]
00000000005bc164	ldp	x20, x19, [sp, #0x20]
00000000005bc168	ldp	x22, x21, [sp, #0x10]
00000000005bc16c	ldp	x24, x23, [sp], #0x40
00000000005bc170	ret
00000000005bc174	mov	x0, x21
00000000005bc178	mov	x1, x22
00000000005bc17c	ldp	x29, x30, [sp, #0x30]
00000000005bc180	ldp	x20, x19, [sp, #0x20]
00000000005bc184	ldp	x22, x21, [sp, #0x10]
00000000005bc188	ldp	x24, x23, [sp], #0x40
00000000005bc18c	b	__ZNK8SNLocantltERKS_
00000000005bc190	mov	x0, x21
00000000005bc194	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005bc198	mov	x23, x0
00000000005bc19c	str	w0, [x20, #0x5c]
00000000005bc1a0	ldr	w0, [x19, #0x5c]
00000000005bc1a4	tbz	w0, #0x1f, 0x5bc158
00000000005bc1a8	mov	x0, x22
00000000005bc1ac	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005bc1b0	str	w0, [x19, #0x5c]
00000000005bc1b4	b	0x5bc158
```

### `SNParentHydrideBridgedRing::BRIDGE_INFO::operator=(SNParentHydrideBridgedRing::BRIDGE_INFO const&)`

- **符号原名**：`__ZN26SNParentHydrideBridgedRing11BRIDGE_INFOaSERKS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：72 行

```asm
00000000005d5020	stp	x20, x19, [sp, #-0x20]!
00000000005d5024	stp	x29, x30, [sp, #0x10]
00000000005d5028	add	x29, sp, #0x10
00000000005d502c	mov	x20, x1
00000000005d5030	mov	x19, x0
00000000005d5034	ldrh	w8, [x1], #0x8
00000000005d5038	strh	w8, [x0], #0x8
00000000005d503c	bl	__ZN5ccSetaSERKS_
00000000005d5040	add	x0, x19, #0x60
00000000005d5044	add	x1, x20, #0x60
00000000005d5048	bl	__ZN5ccSetaSERKS_
00000000005d504c	add	x0, x19, #0xb8
00000000005d5050	add	x1, x20, #0xb8
00000000005d5054	bl	__ZN5ccSetaSERKS_
00000000005d5058	add	x0, x19, #0x110
00000000005d505c	add	x1, x20, #0x110
00000000005d5060	bl	__ZN5ccSetaSERKS_
00000000005d5064	add	x0, x19, #0x168
00000000005d5068	add	x1, x20, #0x168
00000000005d506c	bl	__ZN5ccSetaSERKS_
00000000005d5070	ldr	w8, [x20, #0x1c0]
00000000005d5074	str	w8, [x19, #0x1c0]
00000000005d5078	ldr	x8, [x20, #0x1c8]
00000000005d507c	ldr	w9, [x20, #0x1d0]
00000000005d5080	str	w9, [x19, #0x1d0]
00000000005d5084	str	x8, [x19, #0x1c8]
00000000005d5088	add	x0, x19, #0x1d8
00000000005d508c	add	x1, x20, #0x1d8
00000000005d5090	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000005d5094	add	x0, x19, #0x1f0
00000000005d5098	add	x1, x20, #0x1f0
00000000005d509c	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000005d50a0	add	x0, x19, #0x208
00000000005d50a4	add	x1, x20, #0x208
00000000005d50a8	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000005d50ac	ldr	w8, [x20, #0x228]
00000000005d50b0	ldr	x9, [x20, #0x220]
00000000005d50b4	str	x9, [x19, #0x220]
00000000005d50b8	str	w8, [x19, #0x228]
00000000005d50bc	add	x0, x19, #0x230
00000000005d50c0	add	x1, x20, #0x230
00000000005d50c4	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000005d50c8	add	x0, x19, #0x248
00000000005d50cc	add	x1, x20, #0x248
00000000005d50d0	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000005d50d4	add	x0, x19, #0x260
00000000005d50d8	add	x1, x20, #0x260
00000000005d50dc	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000005d50e0	cmp	x19, x20
00000000005d50e4	b.eq	0x5d5130
00000000005d50e8	add	x0, x19, #0x278
00000000005d50ec	ldr	x1, [x20, #0x278]
00000000005d50f0	ldr	x2, [x20, #0x280]
00000000005d50f4	sub	x8, x2, x1
00000000005d50f8	asr	x3, x8, #2
00000000005d50fc	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
00000000005d5100	add	x0, x19, #0x290
00000000005d5104	ldr	x1, [x20, #0x290]
00000000005d5108	ldr	x2, [x20, #0x298]
00000000005d510c	sub	x8, x2, x1
00000000005d5110	asr	x3, x8, #2
00000000005d5114	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
00000000005d5118	add	x0, x19, #0x2a8
00000000005d511c	ldr	x1, [x20, #0x2a8]
00000000005d5120	ldr	x2, [x20, #0x2b0]
00000000005d5124	sub	x8, x2, x1
00000000005d5128	asr	x3, x8, #2
00000000005d512c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
00000000005d5130	mov	x0, x19
00000000005d5134	ldp	x29, x30, [sp, #0x10]
00000000005d5138	ldp	x20, x19, [sp], #0x20
00000000005d513c	ret
```

### `SNParentHydrideBridgedRing::BRIDGE_INFO* std::__1::__partial_sort_impl[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedRing::BRIDGE_INFO::BEST_MAINBRIDGE&, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*>(SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO::BEST_MAINBRIDGE&)`

- **符号原名**：`__ZNSt3__119__partial_sort_implB8ue170006INS_17_ClassicAlgPolicyERN26SNParentHydrideBridgedRing11BRIDGE_INFO15BEST_MAINBRIDGEEPS3_S6_EET1_S7_S7_T2_OT0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：71 行

```asm
00000000005d4328	sub	sp, sp, #0x60
00000000005d432c	stp	x26, x25, [sp, #0x10]
00000000005d4330	stp	x24, x23, [sp, #0x20]
00000000005d4334	stp	x22, x21, [sp, #0x30]
00000000005d4338	stp	x20, x19, [sp, #0x40]
00000000005d433c	stp	x29, x30, [sp, #0x50]
00000000005d4340	add	x29, sp, #0x50
00000000005d4344	mov	x20, x2
00000000005d4348	str	x0, [sp, #0x8]
00000000005d434c	cmp	x0, x1
00000000005d4350	b.eq	0x5d4424
00000000005d4354	mov	x19, x3
00000000005d4358	mov	x21, x1
00000000005d435c	mov	x23, x0
00000000005d4360	sub	x8, x1, x0
00000000005d4364	mov	x9, #0x8ba3
00000000005d4368	movk	x9, #0xba2e, lsl #16
00000000005d436c	movk	x9, #0xa2e8, lsl #32
00000000005d4370	movk	x9, #0x2e8b, lsl #48
00000000005d4374	smulh	x9, x8, x9
00000000005d4378	asr	x10, x9, #7
00000000005d437c	add	x22, x10, x9, lsr #63
00000000005d4380	cmp	x8, #0x2c1
00000000005d4384	b.lt	0x5d43bc
00000000005d4388	sub	x8, x22, #0x2
00000000005d438c	lsr	x8, x8, #1
00000000005d4390	add	x25, x8, #0x1
00000000005d4394	mov	w9, #0x2c0
00000000005d4398	madd	x24, x8, x9, x23
00000000005d439c	mov	x0, x23
00000000005d43a0	mov	x1, x19
00000000005d43a4	mov	x2, x22
00000000005d43a8	mov	x3, x24
00000000005d43ac	bl	__ZNSt3__111__sift_downB8ue170006INS_17_ClassicAlgPolicyERN26SNParentHydrideBridgedRing11BRIDGE_INFO15BEST_MAINBRIDGEEPS3_EEvT1_OT0_NS_15iterator_traitsIS7_E15difference_typeES7_
00000000005d43b0	sub	x24, x24, #0x2c0
00000000005d43b4	sub	x25, x25, #0x1
00000000005d43b8	cbnz	x25, 0x5d439c
00000000005d43bc	str	x21, [sp]
00000000005d43c0	cmp	x21, x20
00000000005d43c4	b.eq	0x5d4410
00000000005d43c8	mov	x1, x21
00000000005d43cc	ldr	x2, [sp, #0x8]
00000000005d43d0	bl	__ZNK26SNParentHydrideBridgedRing11BRIDGE_INFO15BEST_MAINBRIDGEclERKS0_S3_
00000000005d43d4	cbz	w0, 0x5d43f8
00000000005d43d8	mov	x0, sp
00000000005d43dc	add	x1, sp, #0x8
00000000005d43e0	bl	__ZNSt3__18_IterOpsINS_17_ClassicAlgPolicyEE9iter_swapB8ue170006IRPN26SNParentHydrideBridgedRing11BRIDGE_INFOES7_EEvOT_OT0_
00000000005d43e4	ldr	x0, [sp, #0x8]
00000000005d43e8	mov	x1, x19
00000000005d43ec	mov	x2, x22
00000000005d43f0	mov	x3, x0
00000000005d43f4	bl	__ZNSt3__111__sift_downB8ue170006INS_17_ClassicAlgPolicyERN26SNParentHydrideBridgedRing11BRIDGE_INFO15BEST_MAINBRIDGEEPS3_EEvT1_OT0_NS_15iterator_traitsIS7_E15difference_typeES7_
00000000005d43f8	ldr	x8, [sp]
00000000005d43fc	add	x1, x8, #0x2c0
00000000005d4400	str	x1, [sp]
00000000005d4404	cmp	x1, x20
00000000005d4408	b.ne	0x5d43cc
00000000005d440c	ldr	x23, [sp, #0x8]
00000000005d4410	mov	x0, x23
00000000005d4414	mov	x1, x21
00000000005d4418	mov	x2, x19
00000000005d441c	bl	__ZNSt3__111__sort_heapB8ue170006INS_17_ClassicAlgPolicyERN26SNParentHydrideBridgedRing11BRIDGE_INFO15BEST_MAINBRIDGEEPS3_EEvT1_S7_OT0_
00000000005d4420	ldr	x20, [sp]
00000000005d4424	mov	x0, x20
00000000005d4428	ldp	x29, x30, [sp, #0x50]
00000000005d442c	ldp	x20, x19, [sp, #0x40]
00000000005d4430	ldp	x22, x21, [sp, #0x30]
00000000005d4434	ldp	x24, x23, [sp, #0x20]
00000000005d4438	ldp	x26, x25, [sp, #0x10]
00000000005d443c	add	sp, sp, #0x60
00000000005d4440	ret
```

### `SNParentHydrideBridgedRing::BRIDGE_INFO* std::__1::__partial_sort_impl[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedRing::BRIDGE_INFO::SORT_SECONDARY_BRIDGES&, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*>(SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO::SORT_SECONDARY_BRIDGES&)`

- **符号原名**：`__ZNSt3__119__partial_sort_implB8ue170006INS_17_ClassicAlgPolicyERN26SNParentHydrideBridgedRing11BRIDGE_INFO22SORT_SECONDARY_BRIDGESEPS3_S6_EET1_S7_S7_T2_OT0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：71 行

```asm
00000000005d631c	sub	sp, sp, #0x60
00000000005d6320	stp	x26, x25, [sp, #0x10]
00000000005d6324	stp	x24, x23, [sp, #0x20]
00000000005d6328	stp	x22, x21, [sp, #0x30]
00000000005d632c	stp	x20, x19, [sp, #0x40]
00000000005d6330	stp	x29, x30, [sp, #0x50]
00000000005d6334	add	x29, sp, #0x50
00000000005d6338	mov	x20, x2
00000000005d633c	str	x0, [sp, #0x8]
00000000005d6340	cmp	x0, x1
00000000005d6344	b.eq	0x5d6418
00000000005d6348	mov	x19, x3
00000000005d634c	mov	x21, x1
00000000005d6350	mov	x23, x0
00000000005d6354	sub	x8, x1, x0
00000000005d6358	mov	x9, #0x8ba3
00000000005d635c	movk	x9, #0xba2e, lsl #16
00000000005d6360	movk	x9, #0xa2e8, lsl #32
00000000005d6364	movk	x9, #0x2e8b, lsl #48
00000000005d6368	smulh	x9, x8, x9
00000000005d636c	asr	x10, x9, #7
00000000005d6370	add	x22, x10, x9, lsr #63
00000000005d6374	cmp	x8, #0x2c1
00000000005d6378	b.lt	0x5d63b0
00000000005d637c	sub	x8, x22, #0x2
00000000005d6380	lsr	x8, x8, #1
00000000005d6384	add	x25, x8, #0x1
00000000005d6388	mov	w9, #0x2c0
00000000005d638c	madd	x24, x8, x9, x23
00000000005d6390	mov	x0, x23
00000000005d6394	mov	x1, x19
00000000005d6398	mov	x2, x22
00000000005d639c	mov	x3, x24
00000000005d63a0	bl	__ZNSt3__111__sift_downB8ue170006INS_17_ClassicAlgPolicyERN26SNParentHydrideBridgedRing11BRIDGE_INFO22SORT_SECONDARY_BRIDGESEPS3_EEvT1_OT0_NS_15iterator_traitsIS7_E15difference_typeES7_
00000000005d63a4	sub	x24, x24, #0x2c0
00000000005d63a8	sub	x25, x25, #0x1
00000000005d63ac	cbnz	x25, 0x5d6390
00000000005d63b0	str	x21, [sp]
00000000005d63b4	cmp	x21, x20
00000000005d63b8	b.eq	0x5d6404
00000000005d63bc	mov	x1, x21
00000000005d63c0	ldr	x2, [sp, #0x8]
00000000005d63c4	bl	__ZNK26SNParentHydrideBridgedRing11BRIDGE_INFO22SORT_SECONDARY_BRIDGESclERKS0_S3_
00000000005d63c8	cbz	w0, 0x5d63ec
00000000005d63cc	mov	x0, sp
00000000005d63d0	add	x1, sp, #0x8
00000000005d63d4	bl	__ZNSt3__18_IterOpsINS_17_ClassicAlgPolicyEE9iter_swapB8ue170006IRPN26SNParentHydrideBridgedRing11BRIDGE_INFOES7_EEvOT_OT0_
00000000005d63d8	ldr	x0, [sp, #0x8]
00000000005d63dc	mov	x1, x19
00000000005d63e0	mov	x2, x22
00000000005d63e4	mov	x3, x0
00000000005d63e8	bl	__ZNSt3__111__sift_downB8ue170006INS_17_ClassicAlgPolicyERN26SNParentHydrideBridgedRing11BRIDGE_INFO22SORT_SECONDARY_BRIDGESEPS3_EEvT1_OT0_NS_15iterator_traitsIS7_E15difference_typeES7_
00000000005d63ec	ldr	x8, [sp]
00000000005d63f0	add	x1, x8, #0x2c0
00000000005d63f4	str	x1, [sp]
00000000005d63f8	cmp	x1, x20
00000000005d63fc	b.ne	0x5d63c0
00000000005d6400	ldr	x23, [sp, #0x8]
00000000005d6404	mov	x0, x23
00000000005d6408	mov	x1, x21
00000000005d640c	mov	x2, x19
00000000005d6410	bl	__ZNSt3__111__sort_heapB8ue170006INS_17_ClassicAlgPolicyERN26SNParentHydrideBridgedRing11BRIDGE_INFO22SORT_SECONDARY_BRIDGESEPS3_EEvT1_S7_OT0_
00000000005d6414	ldr	x20, [sp]
00000000005d6418	mov	x0, x20
00000000005d641c	ldp	x29, x30, [sp, #0x50]
00000000005d6420	ldp	x20, x19, [sp, #0x40]
00000000005d6424	ldp	x22, x21, [sp, #0x30]
00000000005d6428	ldp	x24, x23, [sp, #0x20]
00000000005d642c	ldp	x26, x25, [sp, #0x10]
00000000005d6430	add	sp, sp, #0x60
00000000005d6434	ret
```

### `SNParentHydrideBridgedRing::BRIDGE_INFO::BRIDGE_INFO()`

- **符号原名**：`__ZN26SNParentHydrideBridgedRing11BRIDGE_INFOC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：68 行

```asm
00000000005cf388	stp	x24, x23, [sp, #-0x40]!
00000000005cf38c	stp	x22, x21, [sp, #0x10]
00000000005cf390	stp	x20, x19, [sp, #0x20]
00000000005cf394	stp	x29, x30, [sp, #0x30]
00000000005cf398	add	x29, sp, #0x30
00000000005cf39c	mov	x21, x0
00000000005cf3a0	mov	x20, x0
00000000005cf3a4	strh	wzr, [x20], #0x60
00000000005cf3a8	add	x19, x0, #0x8
00000000005cf3ac	mov	x0, x19
00000000005cf3b0	mov	w1, #-0x1
00000000005cf3b4	bl	__ZN5ccSetC1Ei
00000000005cf3b8	mov	x0, x20
00000000005cf3bc	mov	w1, #-0x1
00000000005cf3c0	bl	__ZN5ccSetC1Ei
00000000005cf3c4	add	x22, x21, #0xb8
00000000005cf3c8	mov	x0, x22
00000000005cf3cc	mov	w1, #-0x1
00000000005cf3d0	bl	__ZN5ccSetC1Ei
00000000005cf3d4	add	x23, x21, #0x110
00000000005cf3d8	mov	x0, x23
00000000005cf3dc	mov	w1, #-0x1
00000000005cf3e0	bl	__ZN5ccSetC1Ei
00000000005cf3e4	add	x0, x21, #0x168
00000000005cf3e8	mov	w24, #-0x1
00000000005cf3ec	mov	w1, #-0x1
00000000005cf3f0	bl	__ZN5ccSetC1Ei
00000000005cf3f4	mov	w8, #0x4240
00000000005cf3f8	movk	w8, #0xf, lsl #16
00000000005cf3fc	str	w8, [x21, #0x1c0]
00000000005cf400	add	x8, x21, #0x1c8
00000000005cf404	movi.2d	v0, #0xffffffffffffffff
00000000005cf408	str	d0, [x21, #0x1c8]
00000000005cf40c	str	w24, [x21, #0x1d0]
00000000005cf410	str	xzr, [x21, #0x218]
00000000005cf414	movi.2d	v1, #0000000000000000
00000000005cf418	stp	q1, q1, [x8, #0x10]
00000000005cf41c	stp	q1, q1, [x8, #0x30]
00000000005cf420	str	d0, [x21, #0x220]
00000000005cf424	str	w24, [x21, #0x228]
00000000005cf428	stp	q1, q1, [x21, #0x230]
00000000005cf42c	stp	q1, q1, [x21, #0x250]
00000000005cf430	stp	q1, q1, [x21, #0x270]
00000000005cf434	stp	q1, q1, [x21, #0x290]
00000000005cf438	str	q1, [x21, #0x2b0]
00000000005cf43c	mov	x0, x21
00000000005cf440	ldp	x29, x30, [sp, #0x30]
00000000005cf444	ldp	x20, x19, [sp, #0x20]
00000000005cf448	ldp	x22, x21, [sp, #0x10]
00000000005cf44c	ldp	x24, x23, [sp], #0x40
00000000005cf450	ret
00000000005cf454	mov	x21, x0
00000000005cf458	mov	x0, x23
00000000005cf45c	bl	__ZN5ccSetD1Ev
00000000005cf460	b	0x5cf468
00000000005cf464	mov	x21, x0
00000000005cf468	mov	x0, x22
00000000005cf46c	bl	__ZN5ccSetD1Ev
00000000005cf470	b	0x5cf478
00000000005cf474	mov	x21, x0
00000000005cf478	mov	x0, x20
00000000005cf47c	bl	__ZN5ccSetD1Ev
00000000005cf480	b	0x5cf488
00000000005cf484	mov	x21, x0
00000000005cf488	mov	x0, x19
00000000005cf48c	bl	__ZN5ccSetD1Ev
00000000005cf490	mov	x0, x21
00000000005cf494	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydrideBridgedRing::BRIDGED_RING::operator==(SNParentHydrideBridgedRing::BRIDGED_RING const&) const`

- **符号原名**：`__ZNK26SNParentHydrideBridgedRing12BRIDGED_RINGeqERKS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：67 行

```asm
00000000005bc3ac	stp	x22, x21, [sp, #-0x30]!
00000000005bc3b0	stp	x20, x19, [sp, #0x10]
00000000005bc3b4	stp	x29, x30, [sp, #0x20]
00000000005bc3b8	add	x29, sp, #0x20
00000000005bc3bc	ldr	w8, [x0, #0xc]
00000000005bc3c0	ldr	w9, [x1, #0xc]
00000000005bc3c4	cmp	w8, w9
00000000005bc3c8	b.ne	0x5bc49c
00000000005bc3cc	mov	x19, x1
00000000005bc3d0	mov	x20, x0
00000000005bc3d4	ldr	w8, [x0]
00000000005bc3d8	ldr	w9, [x1]
00000000005bc3dc	cmp	w8, w9
00000000005bc3e0	b.ne	0x5bc49c
00000000005bc3e4	ldr	w8, [x20, #0x4]
00000000005bc3e8	ldr	w9, [x19, #0x4]
00000000005bc3ec	cmp	w8, w9
00000000005bc3f0	b.ne	0x5bc49c
00000000005bc3f4	ldp	x9, x8, [x20, #0x10]
00000000005bc3f8	subs	x10, x8, x9
00000000005bc3fc	b.eq	0x5bc4b0
00000000005bc400	asr	x11, x10, #2
00000000005bc404	ldr	x10, [x19, #0x10]
00000000005bc408	cmp	x11, #0x1
00000000005bc40c	csinc	x11, x11, xzr, hi
00000000005bc410	mov	x12, x9
00000000005bc414	ldr	w13, [x12]
00000000005bc418	ldr	w14, [x10]
00000000005bc41c	cmp	w13, w14
00000000005bc420	b.ne	0x5bc49c
00000000005bc424	add	x10, x10, #0x4
00000000005bc428	add	x12, x12, #0x4
00000000005bc42c	subs	x11, x11, #0x1
00000000005bc430	b.ne	0x5bc414
00000000005bc434	cmp	x8, x9
00000000005bc438	b.eq	0x5bc4b0
00000000005bc43c	mov	x21, #0x0
00000000005bc440	mov	w22, #0x58
00000000005bc444	ldr	x8, [x20, #0x28]
00000000005bc448	add	x8, x8, x22
00000000005bc44c	sub	x0, x8, #0x58
00000000005bc450	ldr	x8, [x19, #0x28]
00000000005bc454	add	x8, x8, x22
00000000005bc458	sub	x1, x8, #0x58
00000000005bc45c	bl	__ZNK8SNLocanteqERKS_
00000000005bc460	cbz	w0, 0x5bc4a0
00000000005bc464	ldr	x8, [x20, #0x28]
00000000005bc468	add	x0, x8, x22
00000000005bc46c	ldr	x8, [x19, #0x28]
00000000005bc470	add	x1, x8, x22
00000000005bc474	bl	__ZNK8SNLocanteqERKS_
00000000005bc478	tbz	w0, #0x0, 0x5bc49c
00000000005bc47c	add	x21, x21, #0x1
00000000005bc480	ldp	x9, x8, [x20, #0x10]
00000000005bc484	sub	x8, x8, x9
00000000005bc488	add	x22, x22, #0xb0
00000000005bc48c	mov	w0, #0x1
00000000005bc490	cmp	x21, x8, asr #2
00000000005bc494	b.lo	0x5bc444
00000000005bc498	b	0x5bc4a0
00000000005bc49c	mov	w0, #0x0
00000000005bc4a0	ldp	x29, x30, [sp, #0x20]
00000000005bc4a4	ldp	x20, x19, [sp, #0x10]
00000000005bc4a8	ldp	x22, x21, [sp], #0x30
00000000005bc4ac	ret
00000000005bc4b0	mov	w0, #0x1
00000000005bc4b4	b	0x5bc4a0
```

### `SNParentHydrideBridgedRing::BRIDGE_INFO::operator=(SNParentHydrideBridgedRing::BRIDGE_INFO&&)`

- **符号原名**：`__ZN26SNParentHydrideBridgedRing11BRIDGE_INFOaSEOS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：61 行

```asm
00000000005d3d90	stp	x20, x19, [sp, #-0x20]!
00000000005d3d94	stp	x29, x30, [sp, #0x10]
00000000005d3d98	add	x29, sp, #0x10
00000000005d3d9c	mov	x20, x1
00000000005d3da0	mov	x19, x0
00000000005d3da4	ldrh	w8, [x1], #0x8
00000000005d3da8	strh	w8, [x0], #0x8
00000000005d3dac	bl	__ZN5ccSetaSERKS_
00000000005d3db0	add	x0, x19, #0x60
00000000005d3db4	add	x1, x20, #0x60
00000000005d3db8	bl	__ZN5ccSetaSERKS_
00000000005d3dbc	add	x0, x19, #0xb8
00000000005d3dc0	add	x1, x20, #0xb8
00000000005d3dc4	bl	__ZN5ccSetaSERKS_
00000000005d3dc8	add	x0, x19, #0x110
00000000005d3dcc	add	x1, x20, #0x110
00000000005d3dd0	bl	__ZN5ccSetaSERKS_
00000000005d3dd4	add	x0, x19, #0x168
00000000005d3dd8	add	x1, x20, #0x168
00000000005d3ddc	bl	__ZN5ccSetaSERKS_
00000000005d3de0	ldr	w8, [x20, #0x1c0]
00000000005d3de4	str	w8, [x19, #0x1c0]
00000000005d3de8	ldr	x8, [x20, #0x1c8]
00000000005d3dec	ldr	w9, [x20, #0x1d0]
00000000005d3df0	str	w9, [x19, #0x1d0]
00000000005d3df4	str	x8, [x19, #0x1c8]
00000000005d3df8	add	x0, x19, #0x1d8
00000000005d3dfc	add	x1, x20, #0x1d8
00000000005d3e00	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000005d3e04	add	x0, x19, #0x1f0
00000000005d3e08	add	x1, x20, #0x1f0
00000000005d3e0c	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000005d3e10	add	x0, x19, #0x208
00000000005d3e14	add	x1, x20, #0x208
00000000005d3e18	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000005d3e1c	ldr	w8, [x20, #0x228]
00000000005d3e20	ldr	x9, [x20, #0x220]
00000000005d3e24	str	x9, [x19, #0x220]
00000000005d3e28	str	w8, [x19, #0x228]
00000000005d3e2c	add	x0, x19, #0x230
00000000005d3e30	add	x1, x20, #0x230
00000000005d3e34	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000005d3e38	add	x0, x19, #0x248
00000000005d3e3c	add	x1, x20, #0x248
00000000005d3e40	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000005d3e44	add	x0, x19, #0x260
00000000005d3e48	add	x1, x20, #0x260
00000000005d3e4c	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000005d3e50	add	x0, x19, #0x278
00000000005d3e54	add	x1, x20, #0x278
00000000005d3e58	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE13__move_assignERS3_NS_17integral_constantIbLb1EEE
00000000005d3e5c	add	x0, x19, #0x290
00000000005d3e60	add	x1, x20, #0x290
00000000005d3e64	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE13__move_assignERS3_NS_17integral_constantIbLb1EEE
00000000005d3e68	add	x0, x19, #0x2a8
00000000005d3e6c	add	x1, x20, #0x2a8
00000000005d3e70	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE13__move_assignERS3_NS_17integral_constantIbLb1EEE
00000000005d3e74	mov	x0, x19
00000000005d3e78	ldp	x29, x30, [sp, #0x10]
00000000005d3e7c	ldp	x20, x19, [sp], #0x20
00000000005d3e80	ret
```

### `SNParentHydrideBridgedRing::BRIDGE_INFO::BEST_MAINBRIDGE::operator()(SNParentHydrideBridgedRing::BRIDGE_INFO const&, SNParentHydrideBridgedRing::BRIDGE_INFO const&) const`

- **符号原名**：`__ZNK26SNParentHydrideBridgedRing11BRIDGE_INFO15BEST_MAINBRIDGEclERKS0_S3_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：54 行

```asm
00000000005bbfc0	stp	x24, x23, [sp, #-0x40]!
00000000005bbfc4	stp	x22, x21, [sp, #0x10]
00000000005bbfc8	stp	x20, x19, [sp, #0x20]
00000000005bbfcc	stp	x29, x30, [sp, #0x30]
00000000005bbfd0	add	x29, sp, #0x30
00000000005bbfd4	ldrb	w8, [x1, #0x1]
00000000005bbfd8	ldrb	w9, [x2, #0x1]
00000000005bbfdc	cmp	w8, w9
00000000005bbfe0	b.ne	0x5bc03c
00000000005bbfe4	mov	x19, x2
00000000005bbfe8	mov	x20, x1
00000000005bbfec	add	x21, x1, #0x8
00000000005bbff0	ldr	w23, [x1, #0x5c]
00000000005bbff4	tbz	w23, #0x1f, 0x5bc008
00000000005bbff8	mov	x0, x21
00000000005bbffc	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005bc000	mov	x23, x0
00000000005bc004	str	w0, [x20, #0x5c]
00000000005bc008	add	x22, x19, #0x8
00000000005bc00c	ldr	w0, [x19, #0x5c]
00000000005bc010	tbz	w0, #0x1f, 0x5bc020
00000000005bc014	mov	x0, x22
00000000005bc018	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005bc01c	str	w0, [x19, #0x5c]
00000000005bc020	cmp	w23, w0
00000000005bc024	b.ne	0x5bc048
00000000005bc028	ldr	w8, [x20, #0x1c0]
00000000005bc02c	ldr	w9, [x19, #0x1c0]
00000000005bc030	cmp	w8, w9
00000000005bc034	cset	w0, lt
00000000005bc038	b	0x5bc05c
00000000005bc03c	cmp	w8, #0x0
00000000005bc040	cset	w0, eq
00000000005bc044	b	0x5bc05c
00000000005bc048	ldr	w23, [x20, #0x5c]
00000000005bc04c	tbnz	w23, #0x1f, 0x5bc070
00000000005bc050	tbnz	w0, #0x1f, 0x5bc088
00000000005bc054	cmp	w23, w0
00000000005bc058	cset	w0, gt
00000000005bc05c	ldp	x29, x30, [sp, #0x30]
00000000005bc060	ldp	x20, x19, [sp, #0x20]
00000000005bc064	ldp	x22, x21, [sp, #0x10]
00000000005bc068	ldp	x24, x23, [sp], #0x40
00000000005bc06c	ret
00000000005bc070	mov	x0, x21
00000000005bc074	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005bc078	mov	x23, x0
00000000005bc07c	str	w0, [x20, #0x5c]
00000000005bc080	ldr	w0, [x19, #0x5c]
00000000005bc084	tbz	w0, #0x1f, 0x5bc054
00000000005bc088	mov	x0, x22
00000000005bc08c	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005bc090	str	w0, [x19, #0x5c]
00000000005bc094	b	0x5bc054
```

### `SNParentHydrideBridgedRing::MAINRING_CANDIDATE* std::__1::__floyd_sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedRing::MAINRING_CANDIDATE::BEST_MAINRING&, SNParentHydrideBridgedRing::MAINRING_CANDIDATE*>(SNParentHydrideBridgedRing::MAINRING_CANDIDATE*, SNParentHydrideBridgedRing::MAINRING_CANDIDATE::BEST_MAINRING&, std::__1::iterator_traits<SNParentHydrideBridgedRing::MAINRING_CANDIDATE*>::difference_type)`

- **符号原名**：`__ZNSt3__117__floyd_sift_downB8ue170006INS_17_ClassicAlgPolicyERN26SNParentHydrideBridgedRing18MAINRING_CANDIDATE13BEST_MAINRINGEPS3_EET1_S7_OT0_NS_15iterator_traitsIS7_E15difference_typeE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：50 行

```asm
00000000005d2aac	mov	x8, #0x0
00000000005d2ab0	sub	x9, x2, #0x2
00000000005d2ab4	sub	x10, x2, #0x1
00000000005d2ab8	cmp	x9, #0x0
00000000005d2abc	csel	x9, x10, x9, lt
00000000005d2ac0	asr	x9, x9, #1
00000000005d2ac4	mov	w10, #0x14
00000000005d2ac8	mov	x11, x0
00000000005d2acc	add	x14, x8, #0x1
00000000005d2ad0	madd	x0, x14, x10, x0
00000000005d2ad4	lsl	x12, x8, #1
00000000005d2ad8	mov	w13, #0x1
00000000005d2adc	bfi	x13, x8, #1, #63
00000000005d2ae0	mov	x8, x13
00000000005d2ae4	add	x12, x12, #0x2
00000000005d2ae8	cmp	x12, x2
00000000005d2aec	b.ge	0x5d2b4c
00000000005d2af0	add	x13, x0, #0x14
00000000005d2af4	madd	x15, x14, x10, x11
00000000005d2af8	ldr	w15, [x15, #0x4]
00000000005d2afc	ldr	w16, [x0, #0x18]
00000000005d2b00	cmp	w15, w16
00000000005d2b04	b.ne	0x5d2b40
00000000005d2b08	madd	x15, x14, x10, x11
00000000005d2b0c	ldr	w15, [x15, #0x10]
00000000005d2b10	ldr	w16, [x13, #0x10]
00000000005d2b14	cmp	w15, w16
00000000005d2b18	b.ne	0x5d2b68
00000000005d2b1c	madd	x15, x14, x10, x11
00000000005d2b20	ldr	w15, [x15, #0x8]
00000000005d2b24	ldr	w16, [x13, #0x8]
00000000005d2b28	cmp	w15, w16
00000000005d2b2c	b.ne	0x5d2b40
00000000005d2b30	madd	x14, x14, x10, x11
00000000005d2b34	ldr	w14, [x14, #0xc]
00000000005d2b38	ldr	w15, [x13, #0xc]
00000000005d2b3c	cmp	w14, w15
00000000005d2b40	b.le	0x5d2b4c
00000000005d2b44	mov	x0, x13
00000000005d2b48	mov	x8, x12
00000000005d2b4c	ldr	q0, [x0]
00000000005d2b50	ldr	w12, [x0, #0x10]
00000000005d2b54	str	w12, [x11, #0x10]
00000000005d2b58	str	q0, [x11]
00000000005d2b5c	cmp	x8, x9
00000000005d2b60	b.le	0x5d2ac8
00000000005d2b64	b	0x5d2b70
00000000005d2b68	b.lt	0x5d2b44
00000000005d2b6c	b	0x5d2b4c
00000000005d2b70	ret
```

### `SNParentHydrideBridgedRing::BRIDGE_INFO* std::__1::__floyd_sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedRing::BRIDGE_INFO::BEST_MAINBRIDGE&, SNParentHydrideBridgedRing::BRIDGE_INFO*>(SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO::BEST_MAINBRIDGE&, std::__1::iterator_traits<SNParentHydrideBridgedRing::BRIDGE_INFO*>::difference_type)`

- **符号原名**：`__ZNSt3__117__floyd_sift_downB8ue170006INS_17_ClassicAlgPolicyERN26SNParentHydrideBridgedRing11BRIDGE_INFO15BEST_MAINBRIDGEEPS3_EET1_S7_OT0_NS_15iterator_traitsIS7_E15difference_typeE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
00000000005d46b8	stp	x26, x25, [sp, #-0x50]!
00000000005d46bc	stp	x24, x23, [sp, #0x10]
00000000005d46c0	stp	x22, x21, [sp, #0x20]
00000000005d46c4	stp	x20, x19, [sp, #0x30]
00000000005d46c8	stp	x29, x30, [sp, #0x40]
00000000005d46cc	add	x29, sp, #0x40
00000000005d46d0	mov	x19, x2
00000000005d46d4	mov	x20, x0
00000000005d46d8	mov	x8, #0x0
00000000005d46dc	sub	x9, x2, #0x2
00000000005d46e0	sub	x10, x2, #0x1
00000000005d46e4	cmp	x9, #0x0
00000000005d46e8	csel	x9, x10, x9, lt
00000000005d46ec	asr	x23, x9, #1
00000000005d46f0	mov	w24, #0x2c0
00000000005d46f4	madd	x9, x8, x24, x20
00000000005d46f8	add	x21, x9, #0x2c0
00000000005d46fc	lsl	x9, x8, #1
00000000005d4700	mov	w25, #0x1
00000000005d4704	bfi	x25, x8, #1, #63
00000000005d4708	add	x26, x9, #0x2
00000000005d470c	cmp	x26, x19
00000000005d4710	b.ge	0x5d4730
00000000005d4714	add	x22, x21, #0x2c0
00000000005d4718	mov	x1, x21
00000000005d471c	mov	x2, x22
00000000005d4720	bl	__ZNK26SNParentHydrideBridgedRing11BRIDGE_INFO15BEST_MAINBRIDGEclERKS0_S3_
00000000005d4724	cmp	w0, #0x0
00000000005d4728	csel	x21, x22, x21, ne
00000000005d472c	csel	x25, x26, x25, ne
00000000005d4730	mov	x0, x20
00000000005d4734	mov	x1, x21
00000000005d4738	bl	__ZN26SNParentHydrideBridgedRing11BRIDGE_INFOaSEOS0_
00000000005d473c	mov	x20, x21
00000000005d4740	mov	x8, x25
00000000005d4744	cmp	x25, x23
00000000005d4748	b.le	0x5d46f4
00000000005d474c	mov	x0, x21
00000000005d4750	ldp	x29, x30, [sp, #0x40]
00000000005d4754	ldp	x20, x19, [sp, #0x30]
00000000005d4758	ldp	x22, x21, [sp, #0x20]
00000000005d475c	ldp	x24, x23, [sp, #0x10]
00000000005d4760	ldp	x26, x25, [sp], #0x50
00000000005d4764	ret
```

### `SNParentHydrideBridgedRing::BRIDGE_INFO* std::__1::__floyd_sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedRing::BRIDGE_INFO::SORT_SECONDARY_BRIDGES&, SNParentHydrideBridgedRing::BRIDGE_INFO*>(SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO::SORT_SECONDARY_BRIDGES&, std::__1::iterator_traits<SNParentHydrideBridgedRing::BRIDGE_INFO*>::difference_type)`

- **符号原名**：`__ZNSt3__117__floyd_sift_downB8ue170006INS_17_ClassicAlgPolicyERN26SNParentHydrideBridgedRing11BRIDGE_INFO22SORT_SECONDARY_BRIDGESEPS3_EET1_S7_OT0_NS_15iterator_traitsIS7_E15difference_typeE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
00000000005d66ac	stp	x26, x25, [sp, #-0x50]!
00000000005d66b0	stp	x24, x23, [sp, #0x10]
00000000005d66b4	stp	x22, x21, [sp, #0x20]
00000000005d66b8	stp	x20, x19, [sp, #0x30]
00000000005d66bc	stp	x29, x30, [sp, #0x40]
00000000005d66c0	add	x29, sp, #0x40
00000000005d66c4	mov	x19, x2
00000000005d66c8	mov	x20, x0
00000000005d66cc	mov	x8, #0x0
00000000005d66d0	sub	x9, x2, #0x2
00000000005d66d4	sub	x10, x2, #0x1
00000000005d66d8	cmp	x9, #0x0
00000000005d66dc	csel	x9, x10, x9, lt
00000000005d66e0	asr	x23, x9, #1
00000000005d66e4	mov	w24, #0x2c0
00000000005d66e8	madd	x9, x8, x24, x20
00000000005d66ec	add	x21, x9, #0x2c0
00000000005d66f0	lsl	x9, x8, #1
00000000005d66f4	mov	w25, #0x1
00000000005d66f8	bfi	x25, x8, #1, #63
00000000005d66fc	add	x26, x9, #0x2
00000000005d6700	cmp	x26, x19
00000000005d6704	b.ge	0x5d6724
00000000005d6708	add	x22, x21, #0x2c0
00000000005d670c	mov	x1, x21
00000000005d6710	mov	x2, x22
00000000005d6714	bl	__ZNK26SNParentHydrideBridgedRing11BRIDGE_INFO22SORT_SECONDARY_BRIDGESclERKS0_S3_
00000000005d6718	cmp	w0, #0x0
00000000005d671c	csel	x21, x22, x21, ne
00000000005d6720	csel	x25, x26, x25, ne
00000000005d6724	mov	x0, x20
00000000005d6728	mov	x1, x21
00000000005d672c	bl	__ZN26SNParentHydrideBridgedRing11BRIDGE_INFOaSEOS0_
00000000005d6730	mov	x20, x21
00000000005d6734	mov	x8, x25
00000000005d6738	cmp	x25, x23
00000000005d673c	b.le	0x5d66e8
00000000005d6740	mov	x0, x21
00000000005d6744	ldp	x29, x30, [sp, #0x40]
00000000005d6748	ldp	x20, x19, [sp, #0x30]
00000000005d674c	ldp	x22, x21, [sp, #0x20]
00000000005d6750	ldp	x24, x23, [sp, #0x10]
00000000005d6754	ldp	x26, x25, [sp], #0x50
00000000005d6758	ret
```

### `SNParentHydrideBridgedRing::GetSetFromChain(ccMolecule const&, std::__1::vector<int, std::__1::allocator<int>> const&, ccSet&, ccSet&) const`

- **符号原名**：`__ZNK26SNParentHydrideBridgedRing15GetSetFromChainERK10ccMoleculeRKNSt3__16vectorIiNS3_9allocatorIiEEEER5ccSetSB_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：38 行

```asm
00000000005be8bc	stp	x24, x23, [sp, #-0x40]!
00000000005be8c0	stp	x22, x21, [sp, #0x10]
00000000005be8c4	stp	x20, x19, [sp, #0x20]
00000000005be8c8	stp	x29, x30, [sp, #0x30]
00000000005be8cc	add	x29, sp, #0x30
00000000005be8d0	ldp	x8, x9, [x2]
00000000005be8d4	cmp	x9, x8
00000000005be8d8	b.eq	0x5be940
00000000005be8dc	mov	x19, x4
00000000005be8e0	mov	x20, x3
00000000005be8e4	mov	x21, x2
00000000005be8e8	mov	x22, x1
00000000005be8ec	mov	x23, #0x0
00000000005be8f0	ldr	w1, [x8, x23, lsl #2]
00000000005be8f4	mov	x0, x20
00000000005be8f8	mov	w2, #0x1
00000000005be8fc	bl	__ZN5ccSet6SetMemEib
00000000005be900	cbz	x23, 0x5be92c
00000000005be904	sub	w8, w23, #0x1
00000000005be908	ldr	x9, [x21]
00000000005be90c	ldr	w1, [x9, w8, uxtw #2]
00000000005be910	ldr	w2, [x9, x23, lsl #2]
00000000005be914	mov	x0, x22
00000000005be918	bl	__Z10ccFindBondRK10ccMoleculeii
00000000005be91c	mov	x1, x0
00000000005be920	mov	x0, x19
00000000005be924	mov	w2, #0x1
00000000005be928	bl	__ZN5ccSet6SetMemEib
00000000005be92c	add	x23, x23, #0x1
00000000005be930	ldp	x8, x9, [x21]
00000000005be934	sub	x9, x9, x8
00000000005be938	cmp	x23, x9, asr #2
00000000005be93c	b.lo	0x5be8f0
00000000005be940	ldp	x29, x30, [sp, #0x30]
00000000005be944	ldp	x20, x19, [sp, #0x20]
00000000005be948	ldp	x22, x21, [sp, #0x10]
00000000005be94c	ldp	x24, x23, [sp], #0x40
00000000005be950	ret
```

### `SNParentHydrideBridgedRing::BRIDGE_INFO::~BRIDGE_INFO()`

- **符号原名**：`__ZN26SNParentHydrideBridgedRing11BRIDGE_INFOD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：34 行

```asm
00000000005cf4e0	stp	x20, x19, [sp, #-0x20]!
00000000005cf4e4	stp	x29, x30, [sp, #0x10]
00000000005cf4e8	add	x29, sp, #0x10
00000000005cf4ec	mov	x19, x0
00000000005cf4f0	ldr	x0, [x0, #0x2a8]
00000000005cf4f4	cbz	x0, 0x5cf500
00000000005cf4f8	str	x0, [x19, #0x2b0]
00000000005cf4fc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005cf500	ldr	x0, [x19, #0x290]
00000000005cf504	cbz	x0, 0x5cf510
00000000005cf508	str	x0, [x19, #0x298]
00000000005cf50c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005cf510	ldr	x0, [x19, #0x278]
00000000005cf514	cbz	x0, 0x5cf520
00000000005cf518	str	x0, [x19, #0x280]
00000000005cf51c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005cf520	add	x0, x19, #0x220
00000000005cf524	bl	__ZN8SNLocantD2Ev
00000000005cf528	add	x0, x19, #0x1c8
00000000005cf52c	bl	__ZN8SNLocantD2Ev
00000000005cf530	add	x0, x19, #0x168
00000000005cf534	bl	__ZN5ccSetD1Ev
00000000005cf538	add	x0, x19, #0x110
00000000005cf53c	bl	__ZN5ccSetD1Ev
00000000005cf540	add	x0, x19, #0xb8
00000000005cf544	bl	__ZN5ccSetD1Ev
00000000005cf548	add	x0, x19, #0x60
00000000005cf54c	bl	__ZN5ccSetD1Ev
00000000005cf550	add	x0, x19, #0x8
00000000005cf554	bl	__ZN5ccSetD1Ev
00000000005cf558	mov	x0, x19
00000000005cf55c	ldp	x29, x30, [sp, #0x10]
00000000005cf560	ldp	x20, x19, [sp], #0x20
00000000005cf564	ret
```

### `SNParentHydrideBridgedRing::BRIDGE_INFO::operator==(SNParentHydrideBridgedRing::BRIDGE_INFO const&) const`

- **符号原名**：`__ZNK26SNParentHydrideBridgedRing11BRIDGE_INFOeqERKS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：33 行

```asm
00000000005bc1b8	stp	x22, x21, [sp, #-0x30]!
00000000005bc1bc	stp	x20, x19, [sp, #0x10]
00000000005bc1c0	stp	x29, x30, [sp, #0x20]
00000000005bc1c4	add	x29, sp, #0x20
00000000005bc1c8	mov	x19, x1
00000000005bc1cc	mov	x20, x0
00000000005bc1d0	ldr	w21, [x0, #0x5c]
00000000005bc1d4	tbz	w21, #0x1f, 0x5bc1e8
00000000005bc1d8	add	x0, x20, #0x8
00000000005bc1dc	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005bc1e0	mov	x21, x0
00000000005bc1e4	str	w0, [x20, #0x5c]
00000000005bc1e8	ldr	w0, [x19, #0x5c]
00000000005bc1ec	tbz	w0, #0x1f, 0x5bc1fc
00000000005bc1f0	add	x0, x19, #0x8
00000000005bc1f4	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005bc1f8	str	w0, [x19, #0x5c]
00000000005bc1fc	cmp	w21, w0
00000000005bc200	b.ne	0x5bc228
00000000005bc204	ldr	w8, [x20, #0x1c0]
00000000005bc208	ldr	w9, [x19, #0x1c0]
00000000005bc20c	cmp	w8, w9
00000000005bc210	b.ne	0x5bc228
00000000005bc214	ldrb	w8, [x20, #0x1]
00000000005bc218	ldrb	w9, [x19, #0x1]
00000000005bc21c	cmp	w8, w9
00000000005bc220	cset	w0, eq
00000000005bc224	b	0x5bc22c
00000000005bc228	mov	w0, #0x0
00000000005bc22c	ldp	x29, x30, [sp, #0x20]
00000000005bc230	ldp	x20, x19, [sp, #0x10]
00000000005bc234	ldp	x22, x21, [sp], #0x30
00000000005bc238	ret
```

### `SNParentHydrideBridgedRing::BRIDGE_INFO* std::__1::__uninitialized_allocator_copy_impl[abi:ue170006]<std::__1::allocator<SNParentHydrideBridgedRing::BRIDGE_INFO>, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*>(std::__1::allocator<SNParentHydrideBridgedRing::BRIDGE_INFO>&, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*)`

- **符号原名**：`__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorIN26SNParentHydrideBridgedRing11BRIDGE_INFOEEEPS3_S5_S5_EET2_RT_T0_T1_S6_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
00000000005cf88c	stp	x22, x21, [sp, #-0x30]!
00000000005cf890	stp	x20, x19, [sp, #0x10]
00000000005cf894	stp	x29, x30, [sp, #0x20]
00000000005cf898	add	x29, sp, #0x20
00000000005cf89c	mov	x19, x3
00000000005cf8a0	cmp	x1, x2
00000000005cf8a4	b.eq	0x5cf8d4
00000000005cf8a8	mov	x20, x2
00000000005cf8ac	mov	x21, x1
00000000005cf8b0	mov	x22, #0x0
00000000005cf8b4	add	x1, x21, x22
00000000005cf8b8	add	x0, x19, x22
00000000005cf8bc	bl	__ZN26SNParentHydrideBridgedRing11BRIDGE_INFOC2ERKS0_
00000000005cf8c0	add	x22, x22, #0x2c0
00000000005cf8c4	add	x8, x21, x22
00000000005cf8c8	cmp	x8, x20
00000000005cf8cc	b.ne	0x5cf8b4
00000000005cf8d0	add	x19, x19, x22
00000000005cf8d4	mov	x0, x19
00000000005cf8d8	ldp	x29, x30, [sp, #0x20]
00000000005cf8dc	ldp	x20, x19, [sp, #0x10]
00000000005cf8e0	ldp	x22, x21, [sp], #0x30
00000000005cf8e4	ret
00000000005cf8e8	mov	x20, x0
00000000005cf8ec	cbz	x22, 0x5cf904
00000000005cf8f0	sub	x19, x19, #0x2c0
00000000005cf8f4	add	x0, x19, x22
00000000005cf8f8	bl	__ZN26SNParentHydrideBridgedRing11BRIDGE_INFOD2Ev
00000000005cf8fc	subs	x22, x22, #0x2c0
00000000005cf900	b.ne	0x5cf8f4
00000000005cf904	mov	x0, x20
00000000005cf908	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydrideBridgedRing::BRIDGE_INFO* std::__1::__uninitialized_allocator_move_if_noexcept[abi:ue170006]<std::__1::allocator<SNParentHydrideBridgedRing::BRIDGE_INFO>, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*>(std::__1::allocator<SNParentHydrideBridgedRing::BRIDGE_INFO>&, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*)`

- **符号原名**：`__ZNSt3__142__uninitialized_allocator_move_if_noexceptB8ue170006INS_9allocatorIN26SNParentHydrideBridgedRing11BRIDGE_INFOEEEPS3_S5_S5_EET2_RT_T0_T1_S6_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
00000000005d554c	stp	x22, x21, [sp, #-0x30]!
00000000005d5550	stp	x20, x19, [sp, #0x10]
00000000005d5554	stp	x29, x30, [sp, #0x20]
00000000005d5558	add	x29, sp, #0x20
00000000005d555c	mov	x19, x3
00000000005d5560	cmp	x1, x2
00000000005d5564	b.eq	0x5d5594
00000000005d5568	mov	x20, x2
00000000005d556c	mov	x21, x1
00000000005d5570	mov	x22, #0x0
00000000005d5574	add	x1, x21, x22
00000000005d5578	add	x0, x19, x22
00000000005d557c	bl	__ZN26SNParentHydrideBridgedRing11BRIDGE_INFOC2ERKS0_
00000000005d5580	add	x22, x22, #0x2c0
00000000005d5584	add	x8, x21, x22
00000000005d5588	cmp	x8, x20
00000000005d558c	b.ne	0x5d5574
00000000005d5590	add	x19, x19, x22
00000000005d5594	mov	x0, x19
00000000005d5598	ldp	x29, x30, [sp, #0x20]
00000000005d559c	ldp	x20, x19, [sp, #0x10]
00000000005d55a0	ldp	x22, x21, [sp], #0x30
00000000005d55a4	ret
00000000005d55a8	mov	x20, x0
00000000005d55ac	cbz	x22, 0x5d55c4
00000000005d55b0	sub	x19, x19, #0x2c0
00000000005d55b4	add	x0, x19, x22
00000000005d55b8	bl	__ZN26SNParentHydrideBridgedRing11BRIDGE_INFOD2Ev
00000000005d55bc	subs	x22, x22, #0x2c0
00000000005d55c0	b.ne	0x5d55b4
00000000005d55c4	mov	x0, x20
00000000005d55c8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydrideBridgedRing::~SNParentHydrideBridgedRing()`

- **符号原名**：`__ZN26SNParentHydrideBridgedRingD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
00000000005d12c4	stp	x20, x19, [sp, #-0x20]!
00000000005d12c8	stp	x29, x30, [sp, #0x10]
00000000005d12cc	add	x29, sp, #0x10
00000000005d12d0	mov	x19, x0
00000000005d12d4	adrp	x8, 1019 ; 0x9cc000
00000000005d12d8	add	x8, x8, #0xd10
00000000005d12dc	str	x8, [x0]
00000000005d12e0	add	x0, x0, #0x7d0
00000000005d12e4	bl	__ZNSt3__110__list_impIN26SNParentHydrideBridgedRing12BRIDGED_RINGENS_9allocatorIS2_EEE5clearEv
00000000005d12e8	add	x0, x19, #0x7b8
00000000005d12ec	ldr	x1, [x19, #0x7c0]
00000000005d12f0	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorINS2_IN26SNParentHydrideBridgedRing11BRIDGE_INFOENS_9allocatorIS4_EEEENS5_IS7_EEEEEENS_19__map_value_compareIiSA_NS_4lessIiEELb1EEENS5_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
00000000005d12f4	ldr	x0, [x19, #0x7a0]
00000000005d12f8	cbz	x0, 0x5d1304
00000000005d12fc	str	x0, [x19, #0x7a8]
00000000005d1300	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005d1304	add	x0, x19, #0x788
00000000005d1308	ldr	x1, [x19, #0x790]
00000000005d130c	bl	__ZNSt3__16__treeINS_12__value_typeIi5ccSetEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000005d1310	add	x0, x19, #0x730
00000000005d1314	bl	__ZN5ccSetD1Ev
00000000005d1318	add	x0, x19, #0x6d8
00000000005d131c	bl	__ZN5ccSetD1Ev
00000000005d1320	mov	x0, x19
00000000005d1324	ldp	x29, x30, [sp, #0x10]
00000000005d1328	ldp	x20, x19, [sp], #0x20
00000000005d132c	b	__ZN19SNParentHydrideRingD2Ev
```

### `SNParentHydrideBridgedRing::MAINRING_CANDIDATE::BEST_MAINRING::operator()(SNParentHydrideBridgedRing::MAINRING_CANDIDATE const&, SNParentHydrideBridgedRing::MAINRING_CANDIDATE const&) const`

- **符号原名**：`__ZNK26SNParentHydrideBridgedRing18MAINRING_CANDIDATE13BEST_MAINRINGclERKS0_S3_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
00000000005bbf48	ldr	w8, [x1, #0x4]
00000000005bbf4c	ldr	w9, [x2, #0x4]
00000000005bbf50	cmp	w8, w9
00000000005bbf54	b.ne	0x5bbf84
00000000005bbf58	ldr	w8, [x1, #0x10]
00000000005bbf5c	ldr	w9, [x2, #0x10]
00000000005bbf60	cmp	w8, w9
00000000005bbf64	b.ne	0x5bbf8c
00000000005bbf68	ldr	w8, [x1, #0x8]
00000000005bbf6c	ldr	w9, [x2, #0x8]
00000000005bbf70	cmp	w8, w9
00000000005bbf74	b.ne	0x5bbf84
00000000005bbf78	ldr	w8, [x1, #0xc]
00000000005bbf7c	ldr	w9, [x2, #0xc]
00000000005bbf80	cmp	w8, w9
00000000005bbf84	cset	w0, gt
00000000005bbf88	ret
00000000005bbf8c	cset	w0, lt
00000000005bbf90	ret
```

### `SNParentHydrideBridgedRing::UpdateChainData()`

- **符号原名**：`__ZN26SNParentHydrideBridgedRing15UpdateChainDataEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
00000000005bc728	stp	x20, x19, [sp, #-0x20]!
00000000005bc72c	stp	x29, x30, [sp, #0x10]
00000000005bc730	add	x29, sp, #0x10
00000000005bc734	mov	x19, x0
00000000005bc738	ldr	w8, [x0, #0x408]
00000000005bc73c	cmn	w8, #0x1
00000000005bc740	b.eq	0x5bc758
00000000005bc744	add	x0, x19, #0x3b8
00000000005bc748	add	x1, x19, #0x308
00000000005bc74c	bl	__ZNK5ccSeteqERKS_
00000000005bc750	eor	w8, w0, #0x1
00000000005bc754	b	0x5bc75c
00000000005bc758	mov	w8, #0x0
00000000005bc75c	strb	w8, [x19, #0x300]
00000000005bc760	mov	x0, x19
00000000005bc764	ldp	x29, x30, [sp, #0x10]
00000000005bc768	ldp	x20, x19, [sp], #0x20
00000000005bc76c	b	__ZN26SNParentHydrideBridgedRing28AnnexMainRingInBridgedSystemEv
```

### `SNParentHydrideBridgedRing::MAINRING_CANDIDATE::operator==(SNParentHydrideBridgedRing::MAINRING_CANDIDATE const&) const`

- **符号原名**：`__ZNK26SNParentHydrideBridgedRing18MAINRING_CANDIDATEeqERKS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
00000000005bbf94	ldr	w8, [x0, #0x4]
00000000005bbf98	ldr	w9, [x1, #0x4]
00000000005bbf9c	cmp	w8, w9
00000000005bbfa0	b.ne	0x5bbfb8
00000000005bbfa4	ldr	w8, [x0, #0x10]
00000000005bbfa8	ldr	w9, [x1, #0x10]
00000000005bbfac	cmp	w8, w9
00000000005bbfb0	cset	w0, eq
00000000005bbfb4	ret
00000000005bbfb8	mov	w0, #0x0
00000000005bbfbc	ret
```

### `SNParentHydrideBridgedRing::Initialize()`

- **符号原名**：`__ZN26SNParentHydrideBridgedRing10InitializeEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
00000000005cf24c	stp	x20, x19, [sp, #-0x20]!
00000000005cf250	stp	x29, x30, [sp, #0x10]
00000000005cf254	add	x29, sp, #0x10
00000000005cf258	mov	x19, x0
00000000005cf25c	bl	__ZN19SNParentHydrideRing15UpdateChainDataEv
00000000005cf260	ldr	x8, [x19]
00000000005cf264	ldr	x1, [x8, #0x1a8]
00000000005cf268	mov	x0, x19
00000000005cf26c	ldp	x29, x30, [sp, #0x10]
00000000005cf270	ldp	x20, x19, [sp], #0x20
00000000005cf274	br	x1
```

### `SNParentHydrideBridgedRing::~SNParentHydrideBridgedRing()`

- **符号原名**：`__ZN26SNParentHydrideBridgedRingD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000005cf238	stp	x29, x30, [sp, #-0x10]!
00000000005cf23c	mov	x29, sp
00000000005cf240	bl	__ZN26SNParentHydrideBridgedRingD2Ev
00000000005cf244	ldp	x29, x30, [sp], #0x10
00000000005cf248	b	0x889280 ; symbol stub for: __ZdlPv
```

