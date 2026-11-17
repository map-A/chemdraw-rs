# 类反汇编规范：`ccFindCompositeRings`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：9

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccFindCompositeRings::ccFindCompositeRings(ccMolecule const&, int, int)` | 64 | Complex |
| `ccFindCompositeRings::DoOneRingBlock(int)` | 611 | Complex |
| `ccFindCompositeRings::ccFindCompositeRings(ccMolecule const&, int, int)` | 1 | Trivial/Inline |
| `ccFindCompositeRings::CompareRingsLexicographically(ccFindCompositeRings::CompositeRingInfo const&, ccFindCompositeRings::CompositeRingInfo const&)` | 8 | Medium |
| `ccFindCompositeRings::~ccFindCompositeRings()` | 21 | Medium |
| `ccFindCompositeRings::CompositeRingInfo* std::__1::__uninitialized_allocator_copy_impl[abi:ue170006]<std::__1::allocator<ccFindCompositeRings::CompositeRingInfo>, ccFindCompositeRings::CompositeRingInfo*, ccFindCompositeRings::CompositeRingInfo*, ccFindCompositeRings::CompositeRingInfo*>(std::__1::allocator<ccFindCompositeRings::CompositeRingInfo>&, ccFindCompositeRings::CompositeRingInfo*, ccFindCompositeRings::CompositeRingInfo*, ccFindCompositeRings::CompositeRingInfo*)` | 42 | Complex |
| `ccFindCompositeRings::CompositeRingInfo* std::__1::__partition_with_equals_on_left[abi:ue170006]<std::__1::_ClassicAlgPolicy, ccFindCompositeRings::CompositeRingInfo*, bool (*&)(ccFindCompositeRings::CompositeRingInfo const&, ccFindCompositeRings::CompositeRingInfo const&)>(ccFindCompositeRings::CompositeRingInfo*, ccFindCompositeRings::CompositeRingInfo*, bool (*&)(ccFindCompositeRings::CompositeRingInfo const&, ccFindCompositeRings::CompositeRingInfo const&))` | 109 | Complex |
| `ccFindCompositeRings::CompositeRingInfo* std::__1::__partial_sort_impl[abi:ue170006]<std::__1::_ClassicAlgPolicy, bool (*&)(ccFindCompositeRings::CompositeRingInfo const&, ccFindCompositeRings::CompositeRingInfo const&), ccFindCompositeRings::CompositeRingInfo*, ccFindCompositeRings::CompositeRingInfo*>(ccFindCompositeRings::CompositeRingInfo*, ccFindCompositeRings::CompositeRingInfo*, ccFindCompositeRings::CompositeRingInfo*, bool (*&)(ccFindCompositeRings::CompositeRingInfo const&, ccFindCompositeRings::CompositeRingInfo const&))` | 82 | Complex |
| `ccFindCompositeRings::CompositeRingInfo* std::__1::__floyd_sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, bool (*&)(ccFindCompositeRings::CompositeRingInfo const&, ccFindCompositeRings::CompositeRingInfo const&), ccFindCompositeRings::CompositeRingInfo*>(ccFindCompositeRings::CompositeRingInfo*, bool (*&)(ccFindCompositeRings::CompositeRingInfo const&, ccFindCompositeRings::CompositeRingInfo const&), std::__1::iterator_traits<ccFindCompositeRings::CompositeRingInfo*>::difference_type)` | 51 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccFindCompositeRings::DoOneRingBlock(int)`

- **符号原名**：`__ZN20ccFindCompositeRings14DoOneRingBlockEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：611 行

```asm
000000000060ffe0	stp	x28, x27, [sp, #-0x60]!
000000000060ffe4	stp	x26, x25, [sp, #0x10]
000000000060ffe8	stp	x24, x23, [sp, #0x20]
000000000060ffec	stp	x22, x21, [sp, #0x30]
000000000060fff0	stp	x20, x19, [sp, #0x40]
000000000060fff4	stp	x29, x30, [sp, #0x50]
000000000060fff8	add	x29, sp, #0x50
000000000060fffc	sub	sp, sp, #0x200
0000000000610000	mov	x19, x0
0000000000610004	mov	x28, x0
0000000000610008	ldr	x0, [x28, #0x20]!
000000000061000c	sub	x8, x29, #0xb0
0000000000610010	mov	w2, #0x0
0000000000610014	bl	__ZNK10ccRingInfo15GetRBlocksRingsEiNS_8RingTypeE
0000000000610018	ldur	w0, [x29, #-0x5c]
000000000061001c	tbz	w0, #0x1f, 0x61002c
0000000000610020	sub	x0, x29, #0xb0
0000000000610024	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000610028	stur	w0, [x29, #-0x5c]
000000000061002c	cmp	w0, #0x1
0000000000610030	b.eq	0x6107f8
0000000000610034	add	x0, sp, #0x148
0000000000610038	sub	x1, x29, #0xb0
000000000061003c	bl	__ZN5ccSetC1ERKS_
0000000000610040	ldur	w0, [x29, #-0x5c]
0000000000610044	tbz	w0, #0x1f, 0x610054
0000000000610048	sub	x0, x29, #0xb0
000000000061004c	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000610050	stur	w0, [x29, #-0x5c]
0000000000610054	ldr	w8, [x19, #0x28]
0000000000610058	cmp	w0, w8
000000000061005c	b.le	0x6100b4
0000000000610060	ldr	x8, [x28]
0000000000610064	add	x0, x8, #0x5a0
0000000000610068	mov	w1, #-0x1
000000000061006c	bl	__ZNK5ccSet7NextMemEi
0000000000610070	mov	x20, x0
0000000000610074	cmn	w0, #0x1
0000000000610078	b.eq	0x6100b4
000000000061007c	add	x0, sp, #0x148
0000000000610080	mov	x1, x20
0000000000610084	mov	w2, #0x1
0000000000610088	bl	__ZN5ccSet6SetMemEib
000000000061008c	ldr	x8, [x28]
0000000000610090	add	x0, x8, #0x5a0
0000000000610094	mov	x1, x20
0000000000610098	bl	__ZNK5ccSet7NextMemEi
000000000061009c	mov	x20, x0
00000000006100a0	cmn	w0, #0x1
00000000006100a4	b.ne	0x61007c
00000000006100a8	mov	w8, #0x1
00000000006100ac	str	w8, [sp, #0x20]
00000000006100b0	b	0x6100b8
00000000006100b4	str	wzr, [sp, #0x20]
00000000006100b8	ldr	w0, [sp, #0x19c]
00000000006100bc	tbz	w0, #0x1f, 0x6100cc
00000000006100c0	add	x0, sp, #0x148
00000000006100c4	bl	__ZNK5ccSet14CountTotalBitsEv
00000000006100c8	str	w0, [sp, #0x19c]
00000000006100cc	ldr	x8, [x28]
00000000006100d0	ldr	w9, [x8, #0x400]
00000000006100d4	cmp	w0, w9
00000000006100d8	b.le	0x6107f0
00000000006100dc	ldur	w0, [x29, #-0x5c]
00000000006100e0	tbz	w0, #0x1f, 0x6100f4
00000000006100e4	sub	x0, x29, #0xb0
00000000006100e8	bl	__ZNK5ccSet14CountTotalBitsEv
00000000006100ec	stur	w0, [x29, #-0x5c]
00000000006100f0	ldr	x8, [x28]
00000000006100f4	ldr	w9, [x19, #0x28]
00000000006100f8	cmp	w0, w9
00000000006100fc	csel	w9, w0, w9, lt
0000000000610100	str	w9, [sp, #0xc]
0000000000610104	add	x0, x8, #0x160
0000000000610108	add	x1, sp, #0x148
000000000061010c	bl	__ZNK5ccSet10IntersectsERKS_
0000000000610110	tbz	w0, #0x0, 0x610120
0000000000610114	mov	w8, #0x1
0000000000610118	str	w8, [sp, #0x24]
000000000061011c	b	0x6101a4
0000000000610120	ldr	x0, [x28]
0000000000610124	add	x8, sp, #0x80
0000000000610128	add	x1, sp, #0x148
000000000061012c	bl	__ZNK10ccRingInfo8GetAtomsERK5ccSet
0000000000610130	add	x0, sp, #0x80
0000000000610134	mov	w1, #-0x1
0000000000610138	bl	__ZNK5ccSet7NextMemEi
000000000061013c	mov	x20, x0
0000000000610140	mov	w21, #0x0
0000000000610144	cmn	w20, #0x1
0000000000610148	b.eq	0x610188
000000000061014c	ldr	x0, [x19, #0x18]
0000000000610150	bl	__ZNK10ccMolecule12GetAlphaSetsEv
0000000000610154	add	x0, x0, #0x38
0000000000610158	mov	x1, x20
000000000061015c	bl	__ZNK10ccSetArrayixEi
0000000000610160	add	x1, sp, #0x80
0000000000610164	bl	__ZNK5ccSet16IntersectionSizeERKS_
0000000000610168	cmp	w0, #0x3
000000000061016c	b.gt	0x610188
0000000000610170	cinc	w21, w21, eq
0000000000610174	add	x0, sp, #0x80
0000000000610178	mov	x1, x20
000000000061017c	bl	__ZNK5ccSet7NextMemEi
0000000000610180	mov	x20, x0
0000000000610184	b	0x610144
0000000000610188	cmp	w21, #0x0
000000000061018c	mov	w8, #-0x1
0000000000610190	ccmp	w20, w8, #0x0, eq
0000000000610194	cset	w8, ne
0000000000610198	str	w8, [sp, #0x24]
000000000061019c	add	x0, sp, #0x80
00000000006101a0	bl	__ZN5ccSetD1Ev
00000000006101a4	add	x0, sp, #0x148
00000000006101a8	mov	w1, #-0x1
00000000006101ac	bl	__ZNK5ccSet7NextMemEi
00000000006101b0	mov	x20, x0
00000000006101b4	str	wzr, [sp, #0x1c]
00000000006101b8	ldr	x8, [x28]
00000000006101bc	cmn	w20, #0x1
00000000006101c0	b.eq	0x610204
00000000006101c4	ldr	x8, [x8, #0x420]
00000000006101c8	ldr	x21, [x8, w20, sxtw #3]
00000000006101cc	ldr	w0, [x21, #0x54]
00000000006101d0	tbz	w0, #0x1f, 0x6101e0
00000000006101d4	mov	x0, x21
00000000006101d8	bl	__ZNK5ccSet14CountTotalBitsEv
00000000006101dc	str	w0, [x21, #0x54]
00000000006101e0	ldr	w8, [sp, #0x1c]
00000000006101e4	cmp	w8, w0
00000000006101e8	csel	w8, w8, w0, gt
00000000006101ec	str	w8, [sp, #0x1c]
00000000006101f0	add	x0, sp, #0x148
00000000006101f4	mov	x1, x20
00000000006101f8	bl	__ZNK5ccSet7NextMemEi
00000000006101fc	mov	x20, x0
0000000000610200	b	0x6101b8
0000000000610204	ldr	w24, [x8, #0x400]
0000000000610208	stp	xzr, xzr, [sp, #0x130]
000000000061020c	str	xzr, [sp, #0x140]
0000000000610210	cmp	w24, #0x1
0000000000610214	b.gt	0x6103c8
0000000000610218	ldr	w0, [sp, #0x19c]
000000000061021c	tbz	w0, #0x1f, 0x61022c
0000000000610220	add	x0, sp, #0x148
0000000000610224	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000610228	str	w0, [sp, #0x19c]
000000000061022c	sxtw	x1, w0
0000000000610230	add	x0, sp, #0x130
0000000000610234	bl	__ZNSt3__16vectorIN20ccFindCompositeRings17CompositeRingInfoENS_9allocatorIS2_EEE7reserveEm
0000000000610238	add	x0, sp, #0x148
000000000061023c	mov	w1, #-0x1
0000000000610240	bl	__ZNK5ccSet7NextMemEi
0000000000610244	mov	x21, x0
0000000000610248	add	x8, sp, #0x80
000000000061024c	add	x20, x8, #0x58
0000000000610250	add	x8, sp, #0x130
0000000000610254	add	x22, x8, #0x10
0000000000610258	cmn	w21, #0x1
000000000061025c	b.eq	0x6104e0
0000000000610260	add	x0, sp, #0x148
0000000000610264	mov	x1, x21
0000000000610268	bl	__ZNK5ccSet7NextMemEi
000000000061026c	mov	x23, x0
0000000000610270	sxtw	x25, w21
0000000000610274	cmn	w23, #0x1
0000000000610278	b.eq	0x6103b4
000000000061027c	ldr	x8, [x28]
0000000000610280	ldr	x8, [x8, #0x420]
0000000000610284	ldr	x9, [x8, x25, lsl #3]
0000000000610288	add	x0, x9, #0x58
000000000061028c	ldr	x8, [x8, w23, sxtw #3]
0000000000610290	add	x1, x8, #0x58
0000000000610294	bl	__ZNK5ccSet10IntersectsERKS_
0000000000610298	cbz	w0, 0x6103a0
000000000061029c	add	x0, sp, #0x80
00000000006102a0	mov	w1, #-0x1
00000000006102a4	bl	__ZN5ccSetC1Ei
00000000006102a8	mov	x0, x20
00000000006102ac	mov	w1, #-0x1
00000000006102b0	bl	__ZN5ccSetC1Ei
00000000006102b4	sxtw	x8, w23
00000000006102b8	ldr	x9, [x28]
00000000006102bc	ldr	x9, [x9, #0x420]
00000000006102c0	ldr	x10, [x9, x25, lsl #3]
00000000006102c4	add	x0, x10, #0x58
00000000006102c8	ldr	x8, [x9, x8, lsl #3]
00000000006102cc	add	x1, x8, #0x58
00000000006102d0	add	x8, sp, #0x28
00000000006102d4	bl	__ZNK5ccSeteoERKS_
00000000006102d8	add	x1, sp, #0x28
00000000006102dc	mov	x0, x20
00000000006102e0	bl	__ZN5ccSetaSERKS_
00000000006102e4	add	x0, sp, #0x28
00000000006102e8	bl	__ZN5ccSetD1Ev
00000000006102ec	ldr	w8, [sp, #0x24]
00000000006102f0	cbz	w8, 0x61032c
00000000006102f4	ldr	x8, [x28]
00000000006102f8	add	x0, x8, #0x548
00000000006102fc	mov	x1, x21
0000000000610300	bl	__ZNK5ccSet5IsMemEi
0000000000610304	cbz	w0, 0x61031c
0000000000610308	ldr	x8, [x28]
000000000061030c	add	x0, x8, #0x548
0000000000610310	mov	x1, x23
0000000000610314	bl	__ZNK5ccSet5IsMemEi
0000000000610318	tbnz	w0, #0x0, 0x61032c
000000000061031c	ldr	x0, [x28]
0000000000610320	mov	x1, x20
0000000000610324	bl	__ZNK10ccRingInfo20GroupFormsSingleRingERK5ccSet
0000000000610328	cbz	w0, 0x610390
000000000061032c	add	x0, sp, #0x80
0000000000610330	mov	x1, x21
0000000000610334	mov	w2, #0x1
0000000000610338	bl	__ZN5ccSet6SetMemEib
000000000061033c	add	x0, sp, #0x80
0000000000610340	mov	x1, x23
0000000000610344	mov	w2, #0x1
0000000000610348	bl	__ZN5ccSet6SetMemEib
000000000061034c	ldp	x24, x8, [sp, #0x138]
0000000000610350	cmp	x24, x8
0000000000610354	b.eq	0x610374
0000000000610358	add	x2, sp, #0x80
000000000061035c	mov	x0, x22
0000000000610360	mov	x1, x24
0000000000610364	bl	__ZNSt3__19allocatorIN20ccFindCompositeRings17CompositeRingInfoEE9constructB8ue170006IS2_JRKS2_EEEvPT_DpOT0_
0000000000610368	add	x8, x24, #0xb0
000000000061036c	str	x8, [sp, #0x138]
0000000000610370	b	0x610380
0000000000610374	add	x0, sp, #0x130
0000000000610378	add	x1, sp, #0x80
000000000061037c	bl	__ZNSt3__16vectorIN20ccFindCompositeRings17CompositeRingInfoENS_9allocatorIS2_EEE21__push_back_slow_pathIRKS2_EEvOT_
0000000000610380	add	x1, sp, #0x80
0000000000610384	add	x2, sp, #0x80
0000000000610388	mov	x0, x19
000000000061038c	bl	__ZNSt3__16__treeIN20ccFindCompositeRings17CompositeRingInfoENS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000610390	mov	x0, x20
0000000000610394	bl	__ZN5ccSetD1Ev
0000000000610398	add	x0, sp, #0x80
000000000061039c	bl	__ZN5ccSetD1Ev
00000000006103a0	add	x0, sp, #0x148
00000000006103a4	mov	x1, x23
00000000006103a8	bl	__ZNK5ccSet7NextMemEi
00000000006103ac	mov	x23, x0
00000000006103b0	b	0x610274
00000000006103b4	add	x0, sp, #0x148
00000000006103b8	mov	x1, x21
00000000006103bc	bl	__ZNK5ccSet7NextMemEi
00000000006103c0	mov	x21, x0
00000000006103c4	b	0x610258
; ... (truncated 361 instructions)
```

### `ccFindCompositeRings::CompositeRingInfo* std::__1::__partition_with_equals_on_left[abi:ue170006]<std::__1::_ClassicAlgPolicy, ccFindCompositeRings::CompositeRingInfo*, bool (*&)(ccFindCompositeRings::CompositeRingInfo const&, ccFindCompositeRings::CompositeRingInfo const&)>(ccFindCompositeRings::CompositeRingInfo*, ccFindCompositeRings::CompositeRingInfo*, bool (*&)(ccFindCompositeRings::CompositeRingInfo const&, ccFindCompositeRings::CompositeRingInfo const&))`

- **符号原名**：`__ZNSt3__131__partition_with_equals_on_leftB8ue170006INS_17_ClassicAlgPolicyEPN20ccFindCompositeRings17CompositeRingInfoERPFbRKS3_S6_EEET0_SA_SA_T1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：109 行

```asm
000000000061aa18	sub	sp, sp, #0xf0
000000000061aa1c	stp	x24, x23, [sp, #0xb0]
000000000061aa20	stp	x22, x21, [sp, #0xc0]
000000000061aa24	stp	x20, x19, [sp, #0xd0]
000000000061aa28	stp	x29, x30, [sp, #0xe0]
000000000061aa2c	add	x29, sp, #0xe0
000000000061aa30	mov	x23, x2
000000000061aa34	mov	x24, x1
000000000061aa38	mov	x22, x0
000000000061aa3c	mov	x19, sp
000000000061aa40	mov	x0, sp
000000000061aa44	mov	x1, x22
000000000061aa48	bl	__ZN5ccSetC1ERKS_
000000000061aa4c	add	x19, x19, #0x58
000000000061aa50	add	x20, x22, #0x58
000000000061aa54	mov	x0, x19
000000000061aa58	mov	x1, x20
000000000061aa5c	bl	__ZN5ccSetC1ERKS_
000000000061aa60	ldr	x8, [x23]
000000000061aa64	sub	x1, x24, #0xb0
000000000061aa68	mov	x0, sp
000000000061aa6c	blr	x8
000000000061aa70	tbz	w0, #0x0, 0x61aa94
000000000061aa74	mov	x21, x22
000000000061aa78	add	x21, x21, #0xb0
000000000061aa7c	ldr	x8, [x23]
000000000061aa80	mov	x0, sp
000000000061aa84	mov	x1, x21
000000000061aa88	blr	x8
000000000061aa8c	tbz	w0, #0x0, 0x61aa78
000000000061aa90	b	0x61aabc
000000000061aa94	add	x8, x22, #0xb0
000000000061aa98	mov	x21, x8
000000000061aa9c	cmp	x8, x24
000000000061aaa0	b.hs	0x61aabc
000000000061aaa4	ldr	x8, [x23]
000000000061aaa8	mov	x0, sp
000000000061aaac	mov	x1, x21
000000000061aab0	blr	x8
000000000061aab4	add	x8, x21, #0xb0
000000000061aab8	cbz	w0, 0x61aa98
000000000061aabc	cmp	x21, x24
000000000061aac0	b.hs	0x61ab1c
000000000061aac4	sub	x24, x24, #0xb0
000000000061aac8	ldr	x8, [x23]
000000000061aacc	mov	x0, sp
000000000061aad0	mov	x1, x24
000000000061aad4	blr	x8
000000000061aad8	tbnz	w0, #0x0, 0x61aac4
000000000061aadc	b	0x61ab1c
000000000061aae0	mov	x0, x21
000000000061aae4	mov	x1, x24
000000000061aae8	bl	__ZNSt3__14swapB8ue170006IN20ccFindCompositeRings17CompositeRingInfoEEENS_9enable_ifIXaasr21is_move_constructibleIT_EE5valuesr18is_move_assignableIS4_EE5valueEvE4typeERS4_S7_
000000000061aaec	add	x21, x21, #0xb0
000000000061aaf0	ldr	x8, [x23]
000000000061aaf4	mov	x0, sp
000000000061aaf8	mov	x1, x21
000000000061aafc	blr	x8
000000000061ab00	cbz	w0, 0x61aaec
000000000061ab04	sub	x24, x24, #0xb0
000000000061ab08	ldr	x8, [x23]
000000000061ab0c	mov	x0, sp
000000000061ab10	mov	x1, x24
000000000061ab14	blr	x8
000000000061ab18	tbnz	w0, #0x0, 0x61ab04
000000000061ab1c	cmp	x21, x24
000000000061ab20	b.lo	0x61aae0
000000000061ab24	sub	x23, x21, #0xb0
000000000061ab28	cmp	x23, x22
000000000061ab2c	b.eq	0x61ab48
000000000061ab30	mov	x0, x22
000000000061ab34	mov	x1, x23
000000000061ab38	bl	__ZN5ccSetaSERKS_
000000000061ab3c	sub	x1, x21, #0x58
000000000061ab40	mov	x0, x20
000000000061ab44	bl	__ZN5ccSetaSERKS_
000000000061ab48	mov	x1, sp
000000000061ab4c	mov	x0, x23
000000000061ab50	bl	__ZN5ccSetaSERKS_
000000000061ab54	sub	x0, x21, #0x58
000000000061ab58	mov	x1, x19
000000000061ab5c	bl	__ZN5ccSetaSERKS_
000000000061ab60	mov	x0, x19
000000000061ab64	bl	__ZN5ccSetD1Ev
000000000061ab68	mov	x0, sp
000000000061ab6c	bl	__ZN5ccSetD1Ev
000000000061ab70	mov	x0, x21
000000000061ab74	ldp	x29, x30, [sp, #0xe0]
000000000061ab78	ldp	x20, x19, [sp, #0xd0]
000000000061ab7c	ldp	x22, x21, [sp, #0xc0]
000000000061ab80	ldp	x24, x23, [sp, #0xb0]
000000000061ab84	add	sp, sp, #0xf0
000000000061ab88	ret
000000000061ab8c	b	0x61abb0
000000000061ab90	mov	x20, x0
000000000061ab94	b	0x61abbc
000000000061ab98	b	0x61abb0
000000000061ab9c	b	0x61abb0
000000000061aba0	b	0x61abb0
000000000061aba4	b	0x61abb0
000000000061aba8	b	0x61abb0
000000000061abac	b	0x61abb0
000000000061abb0	mov	x20, x0
000000000061abb4	mov	x0, x19
000000000061abb8	bl	__ZN5ccSetD1Ev
000000000061abbc	mov	x0, sp
000000000061abc0	bl	__ZN5ccSetD1Ev
000000000061abc4	mov	x0, x20
000000000061abc8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccFindCompositeRings::CompositeRingInfo* std::__1::__partial_sort_impl[abi:ue170006]<std::__1::_ClassicAlgPolicy, bool (*&)(ccFindCompositeRings::CompositeRingInfo const&, ccFindCompositeRings::CompositeRingInfo const&), ccFindCompositeRings::CompositeRingInfo*, ccFindCompositeRings::CompositeRingInfo*>(ccFindCompositeRings::CompositeRingInfo*, ccFindCompositeRings::CompositeRingInfo*, ccFindCompositeRings::CompositeRingInfo*, bool (*&)(ccFindCompositeRings::CompositeRingInfo const&, ccFindCompositeRings::CompositeRingInfo const&))`

- **符号原名**：`__ZNSt3__119__partial_sort_implB8ue170006INS_17_ClassicAlgPolicyERPFbRKN20ccFindCompositeRings17CompositeRingInfoES5_EPS3_S9_EET1_SA_SA_T2_OT0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：82 行

```asm
000000000061b220	stp	x26, x25, [sp, #-0x50]!
000000000061b224	stp	x24, x23, [sp, #0x10]
000000000061b228	stp	x22, x21, [sp, #0x20]
000000000061b22c	stp	x20, x19, [sp, #0x30]
000000000061b230	stp	x29, x30, [sp, #0x40]
000000000061b234	add	x29, sp, #0x40
000000000061b238	mov	x22, x2
000000000061b23c	cmp	x0, x1
000000000061b240	b.eq	0x61b34c
000000000061b244	mov	x19, x3
000000000061b248	mov	x20, x1
000000000061b24c	mov	x21, x0
000000000061b250	sub	x25, x1, x0
000000000061b254	mov	x8, #0x8ba3
000000000061b258	movk	x8, #0xba2e, lsl #16
000000000061b25c	movk	x8, #0xa2e8, lsl #32
000000000061b260	movk	x8, #0x2e8b, lsl #48
000000000061b264	smulh	x8, x25, x8
000000000061b268	asr	x9, x8, #5
000000000061b26c	add	x23, x9, x8, lsr #63
000000000061b270	cmp	x25, #0xb1
000000000061b274	b.lt	0x61b2ac
000000000061b278	sub	x8, x23, #0x2
000000000061b27c	lsr	x8, x8, #1
000000000061b280	add	x26, x8, #0x1
000000000061b284	mov	w9, #0xb0
000000000061b288	madd	x24, x8, x9, x21
000000000061b28c	mov	x0, x21
000000000061b290	mov	x1, x19
000000000061b294	mov	x2, x23
000000000061b298	mov	x3, x24
000000000061b29c	bl	__ZNSt3__111__sift_downB8ue170006INS_17_ClassicAlgPolicyERPFbRKN20ccFindCompositeRings17CompositeRingInfoES5_EPS3_EEvT1_OT0_NS_15iterator_traitsISA_E15difference_typeESA_
000000000061b2a0	sub	x24, x24, #0xb0
000000000061b2a4	sub	x26, x26, #0x1
000000000061b2a8	cbnz	x26, 0x61b28c
000000000061b2ac	mov	x24, x20
000000000061b2b0	cmp	x20, x22
000000000061b2b4	b.eq	0x61b300
000000000061b2b8	mov	x24, x20
000000000061b2bc	ldr	x8, [x19]
000000000061b2c0	mov	x0, x24
000000000061b2c4	mov	x1, x21
000000000061b2c8	blr	x8
000000000061b2cc	cbz	w0, 0x61b2f0
000000000061b2d0	mov	x0, x24
000000000061b2d4	mov	x1, x21
000000000061b2d8	bl	__ZNSt3__14swapB8ue170006IN20ccFindCompositeRings17CompositeRingInfoEEENS_9enable_ifIXaasr21is_move_constructibleIT_EE5valuesr18is_move_assignableIS4_EE5valueEvE4typeERS4_S7_
000000000061b2dc	mov	x0, x21
000000000061b2e0	mov	x1, x19
000000000061b2e4	mov	x2, x23
000000000061b2e8	mov	x3, x21
000000000061b2ec	bl	__ZNSt3__111__sift_downB8ue170006INS_17_ClassicAlgPolicyERPFbRKN20ccFindCompositeRings17CompositeRingInfoES5_EPS3_EEvT1_OT0_NS_15iterator_traitsISA_E15difference_typeESA_
000000000061b2f0	add	x24, x24, #0xb0
000000000061b2f4	cmp	x24, x22
000000000061b2f8	b.ne	0x61b2bc
000000000061b2fc	mov	x24, x22
000000000061b300	cmp	x25, #0xb1
000000000061b304	b.lt	0x61b348
000000000061b308	mov	x8, #0x8ba3
000000000061b30c	movk	x8, #0xba2e, lsl #16
000000000061b310	movk	x8, #0xa2e8, lsl #32
000000000061b314	movk	x8, #0x2e8b, lsl #48
000000000061b318	umulh	x8, x25, x8
000000000061b31c	lsr	x22, x8, #5
000000000061b320	mov	x0, x21
000000000061b324	mov	x1, x20
000000000061b328	mov	x2, x19
000000000061b32c	mov	x3, x22
000000000061b330	bl	__ZNSt3__110__pop_heapB8ue170006INS_17_ClassicAlgPolicyEPFbRKN20ccFindCompositeRings17CompositeRingInfoES5_EPS3_EEvT1_S9_RT0_NS_15iterator_traitsIS9_E15difference_typeE
000000000061b334	sub	x20, x20, #0xb0
000000000061b338	sub	x8, x22, #0x1
000000000061b33c	cmp	x22, #0x2
000000000061b340	mov	x22, x8
000000000061b344	b.hi	0x61b320
000000000061b348	mov	x22, x24
000000000061b34c	mov	x0, x22
000000000061b350	ldp	x29, x30, [sp, #0x40]
000000000061b354	ldp	x20, x19, [sp, #0x30]
000000000061b358	ldp	x22, x21, [sp, #0x20]
000000000061b35c	ldp	x24, x23, [sp, #0x10]
000000000061b360	ldp	x26, x25, [sp], #0x50
000000000061b364	ret
```

### `ccFindCompositeRings::ccFindCompositeRings(ccMolecule const&, int, int)`

- **符号原名**：`__ZN20ccFindCompositeRingsC2ERK10ccMoleculeii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：64 行

```asm
000000000060fee0	stp	x22, x21, [sp, #-0x30]!
000000000060fee4	stp	x20, x19, [sp, #0x10]
000000000060fee8	stp	x29, x30, [sp, #0x20]
000000000060feec	add	x29, sp, #0x20
000000000060fef0	mov	x20, x3
000000000060fef4	mov	x21, x2
000000000060fef8	mov	x19, x0
000000000060fefc	mov	x8, x0
000000000060ff00	str	xzr, [x8, #0x8]!
000000000060ff04	str	x8, [x0]
000000000060ff08	stp	xzr, x1, [x0, #0x10]
000000000060ff0c	mov	x0, x1
000000000060ff10	mov	w1, #0x0
000000000060ff14	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000060ff18	str	x0, [x19, #0x20]
000000000060ff1c	str	w21, [x19, #0x28]
000000000060ff20	add	x0, x19, #0x30
000000000060ff24	mov	w8, #0x2710
000000000060ff28	cmp	w20, #0x0
000000000060ff2c	csel	w1, w20, w8, gt
000000000060ff30	mov	w2, #0x0
000000000060ff34	bl	__ZN9csTimeoutC2Eib
000000000060ff38	strb	wzr, [x19, #0x70]
000000000060ff3c	ldr	x8, [x19, #0x20]
000000000060ff40	ldr	x9, [x8, #0x440]
000000000060ff44	ldr	x8, [x8, #0x438]
000000000060ff48	sub	x8, x9, x8
000000000060ff4c	lsr	x8, x8, #3
000000000060ff50	mov	w9, #0x8ba3
000000000060ff54	movk	w9, #0xba2e, lsl #16
000000000060ff58	mul	w21, w8, w9
000000000060ff5c	cmp	w21, #0x1
000000000060ff60	b.lt	0x60ff84
000000000060ff64	mov	w20, #0x0
000000000060ff68	mov	x0, x19
000000000060ff6c	mov	x1, x20
000000000060ff70	bl	__ZN20ccFindCompositeRings14DoOneRingBlockEi
000000000060ff74	bl	__ZN18ThreadLocalTimeout21ThrowIfTimerIsExpiredEv
000000000060ff78	add	w20, w20, #0x1
000000000060ff7c	cmp	w21, w20
000000000060ff80	b.ne	0x60ff68
000000000060ff84	mov	x0, x19
000000000060ff88	ldp	x29, x30, [sp, #0x20]
000000000060ff8c	ldp	x20, x19, [sp, #0x10]
000000000060ff90	ldp	x22, x21, [sp], #0x30
000000000060ff94	ret
000000000060ff98	mov	x20, x0
000000000060ff9c	b	0x60ffcc
000000000060ffa0	mov	x20, x0
000000000060ffa4	adrp	x8, 918 ; 0x9a5000
000000000060ffa8	add	x8, x8, #0xb20
000000000060ffac	add	x8, x8, #0x10
000000000060ffb0	str	x8, [x19, #0x30]
000000000060ffb4	ldr	x0, [x19, #0x68]
000000000060ffb8	cbz	x0, 0x60ffc8
000000000060ffbc	ldr	x8, [x0]
000000000060ffc0	ldr	x8, [x8, #0x8]
000000000060ffc4	blr	x8
000000000060ffc8	str	xzr, [x19, #0x68]
000000000060ffcc	ldr	x1, [x19, #0x8]
000000000060ffd0	mov	x0, x19
000000000060ffd4	bl	__ZNSt3__16__treeIN20ccFindCompositeRings17CompositeRingInfoENS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000060ffd8	mov	x0, x20
000000000060ffdc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccFindCompositeRings::CompositeRingInfo* std::__1::__floyd_sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, bool (*&)(ccFindCompositeRings::CompositeRingInfo const&, ccFindCompositeRings::CompositeRingInfo const&), ccFindCompositeRings::CompositeRingInfo*>(ccFindCompositeRings::CompositeRingInfo*, bool (*&)(ccFindCompositeRings::CompositeRingInfo const&, ccFindCompositeRings::CompositeRingInfo const&), std::__1::iterator_traits<ccFindCompositeRings::CompositeRingInfo*>::difference_type)`

- **符号原名**：`__ZNSt3__117__floyd_sift_downB8ue170006INS_17_ClassicAlgPolicyERPFbRKN20ccFindCompositeRings17CompositeRingInfoES5_EPS3_EET1_SA_OT0_NS_15iterator_traitsISA_E15difference_typeE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：51 行

```asm
000000000061b670	stp	x28, x27, [sp, #-0x60]!
000000000061b674	stp	x26, x25, [sp, #0x10]
000000000061b678	stp	x24, x23, [sp, #0x20]
000000000061b67c	stp	x22, x21, [sp, #0x30]
000000000061b680	stp	x20, x19, [sp, #0x40]
000000000061b684	stp	x29, x30, [sp, #0x50]
000000000061b688	add	x29, sp, #0x50
000000000061b68c	mov	x19, x2
000000000061b690	mov	x20, x1
000000000061b694	mov	x21, x0
000000000061b698	mov	x8, #0x0
000000000061b69c	sub	x9, x2, #0x2
000000000061b6a0	sub	x10, x2, #0x1
000000000061b6a4	cmp	x9, #0x0
000000000061b6a8	csel	x9, x10, x9, lt
000000000061b6ac	asr	x24, x9, #1
000000000061b6b0	mov	w25, #0xb0
000000000061b6b4	madd	x9, x8, x25, x21
000000000061b6b8	add	x22, x9, #0xb0
000000000061b6bc	lsl	x9, x8, #1
000000000061b6c0	mov	w26, #0x1
000000000061b6c4	bfi	x26, x8, #1, #63
000000000061b6c8	add	x27, x9, #0x2
000000000061b6cc	cmp	x27, x19
000000000061b6d0	b.ge	0x61b6f4
000000000061b6d4	ldr	x8, [x20]
000000000061b6d8	add	x23, x22, #0xb0
000000000061b6dc	mov	x0, x22
000000000061b6e0	mov	x1, x23
000000000061b6e4	blr	x8
000000000061b6e8	cmp	w0, #0x0
000000000061b6ec	csel	x22, x23, x22, ne
000000000061b6f0	csel	x26, x27, x26, ne
000000000061b6f4	mov	x0, x21
000000000061b6f8	mov	x1, x22
000000000061b6fc	bl	__ZN5ccSetaSERKS_
000000000061b700	add	x0, x21, #0x58
000000000061b704	add	x1, x22, #0x58
000000000061b708	bl	__ZN5ccSetaSERKS_
000000000061b70c	mov	x21, x22
000000000061b710	mov	x8, x26
000000000061b714	cmp	x26, x24
000000000061b718	b.le	0x61b6b4
000000000061b71c	mov	x0, x22
000000000061b720	ldp	x29, x30, [sp, #0x50]
000000000061b724	ldp	x20, x19, [sp, #0x40]
000000000061b728	ldp	x22, x21, [sp, #0x30]
000000000061b72c	ldp	x24, x23, [sp, #0x20]
000000000061b730	ldp	x26, x25, [sp, #0x10]
000000000061b734	ldp	x28, x27, [sp], #0x60
000000000061b738	ret
```

### `ccFindCompositeRings::CompositeRingInfo* std::__1::__uninitialized_allocator_copy_impl[abi:ue170006]<std::__1::allocator<ccFindCompositeRings::CompositeRingInfo>, ccFindCompositeRings::CompositeRingInfo*, ccFindCompositeRings::CompositeRingInfo*, ccFindCompositeRings::CompositeRingInfo*>(std::__1::allocator<ccFindCompositeRings::CompositeRingInfo>&, ccFindCompositeRings::CompositeRingInfo*, ccFindCompositeRings::CompositeRingInfo*, ccFindCompositeRings::CompositeRingInfo*)`

- **符号原名**：`__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorIN20ccFindCompositeRings17CompositeRingInfoEEEPS3_S5_S5_EET2_RT_T0_T1_S6_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
0000000000618fec	sub	sp, sp, #0x60
0000000000618ff0	stp	x22, x21, [sp, #0x30]
0000000000618ff4	stp	x20, x19, [sp, #0x40]
0000000000618ff8	stp	x29, x30, [sp, #0x50]
0000000000618ffc	add	x29, sp, #0x50
0000000000619000	mov	x19, x3
0000000000619004	stp	x3, x3, [sp, #0x20]
0000000000619008	add	x8, sp, #0x20
000000000061900c	stp	x0, x8, [sp]
0000000000619010	add	x8, sp, #0x28
0000000000619014	str	x8, [sp, #0x10]
0000000000619018	strb	wzr, [sp, #0x18]
000000000061901c	cmp	x1, x2
0000000000619020	b.eq	0x619058
0000000000619024	mov	x20, x2
0000000000619028	mov	x21, x1
000000000061902c	mov	x22, x0
0000000000619030	mov	x0, x22
0000000000619034	mov	x1, x19
0000000000619038	mov	x2, x21
000000000061903c	bl	__ZNSt3__19allocatorIN20ccFindCompositeRings17CompositeRingInfoEE9constructB8ue170006IS2_JRS2_EEEvPT_DpOT0_
0000000000619040	add	x21, x21, #0xb0
0000000000619044	ldr	x8, [sp, #0x28]
0000000000619048	add	x19, x8, #0xb0
000000000061904c	str	x19, [sp, #0x28]
0000000000619050	cmp	x21, x20
0000000000619054	b.ne	0x619030
0000000000619058	mov	w8, #0x1
000000000061905c	strb	w8, [sp, #0x18]
0000000000619060	mov	x0, sp
0000000000619064	bl	__ZNSt3__128__exception_guard_exceptionsINS_29_AllocatorDestroyRangeReverseINS_9allocatorIN20ccFindCompositeRings17CompositeRingInfoEEEPS4_EEED2B8ue170006Ev
0000000000619068	mov	x0, x19
000000000061906c	ldp	x29, x30, [sp, #0x50]
0000000000619070	ldp	x20, x19, [sp, #0x40]
0000000000619074	ldp	x22, x21, [sp, #0x30]
0000000000619078	add	sp, sp, #0x60
000000000061907c	ret
0000000000619080	mov	x19, x0
0000000000619084	mov	x0, sp
0000000000619088	bl	__ZNSt3__128__exception_guard_exceptionsINS_29_AllocatorDestroyRangeReverseINS_9allocatorIN20ccFindCompositeRings17CompositeRingInfoEEEPS4_EEED2B8ue170006Ev
000000000061908c	mov	x0, x19
0000000000619090	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccFindCompositeRings::~ccFindCompositeRings()`

- **符号原名**：`__ZN20ccFindCompositeRingsD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
0000000000617a30	stp	x20, x19, [sp, #-0x20]!
0000000000617a34	stp	x29, x30, [sp, #0x10]
0000000000617a38	add	x29, sp, #0x10
0000000000617a3c	mov	x19, x0
0000000000617a40	adrp	x8, 910 ; 0x9a5000
0000000000617a44	add	x8, x8, #0xb20
0000000000617a48	add	x8, x8, #0x10
0000000000617a4c	str	x8, [x0, #0x30]
0000000000617a50	ldr	x0, [x0, #0x68]
0000000000617a54	cbz	x0, 0x617a64
0000000000617a58	ldr	x8, [x0]
0000000000617a5c	ldr	x8, [x8, #0x8]
0000000000617a60	blr	x8
0000000000617a64	str	xzr, [x19, #0x68]
0000000000617a68	ldr	x1, [x19, #0x8]
0000000000617a6c	mov	x0, x19
0000000000617a70	bl	__ZNSt3__16__treeIN20ccFindCompositeRings17CompositeRingInfoENS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000617a74	mov	x0, x19
0000000000617a78	ldp	x29, x30, [sp, #0x10]
0000000000617a7c	ldp	x20, x19, [sp], #0x20
0000000000617a80	ret
```

### `ccFindCompositeRings::CompareRingsLexicographically(ccFindCompositeRings::CompositeRingInfo const&, ccFindCompositeRings::CompositeRingInfo const&)`

- **符号原名**：`__ZN20ccFindCompositeRings29CompareRingsLexicographicallyERKNS_17CompositeRingInfoES2_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
0000000000617a10	stp	x29, x30, [sp, #-0x10]!
0000000000617a14	mov	x29, sp
0000000000617a18	add	x0, x0, #0x58
0000000000617a1c	add	x1, x1, #0x58
0000000000617a20	bl	__ZN5ccSet24CompareLexicographicallyERKS_S1_
0000000000617a24	lsr	w0, w0, #31
0000000000617a28	ldp	x29, x30, [sp], #0x10
0000000000617a2c	ret
```

