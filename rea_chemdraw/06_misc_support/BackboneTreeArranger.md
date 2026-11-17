# 类反汇编规范：`BackboneTreeArranger`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `BackboneTreeArranger::ModifyLayoutForComplementaryPairs(SequenceGraphRegularGridAdaptor&)` | 47 | Complex |
| `BackboneTreeArranger::ModifyLayoutForHairpin(SequenceGraphRegularGridAdaptor&)` | 284 | Complex |
| `BackboneTreeArranger::ModifyLayoutForBackboneConnections(SequenceGraphRegularGridAdaptor&)` | 940 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `BackboneTreeArranger::ModifyLayoutForBackboneConnections(SequenceGraphRegularGridAdaptor&)`

- **符号原名**：`__ZN20BackboneTreeArranger34ModifyLayoutForBackboneConnectionsER31SequenceGraphRegularGridAdaptor`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：940 行

```asm
00000000002fe510	sub	sp, sp, #0x1d0
00000000002fe514	stp	d11, d10, [sp, #0x150]
00000000002fe518	stp	d9, d8, [sp, #0x160]
00000000002fe51c	stp	x28, x27, [sp, #0x170]
00000000002fe520	stp	x26, x25, [sp, #0x180]
00000000002fe524	stp	x24, x23, [sp, #0x190]
00000000002fe528	stp	x22, x21, [sp, #0x1a0]
00000000002fe52c	stp	x20, x19, [sp, #0x1b0]
00000000002fe530	stp	x29, x30, [sp, #0x1c0]
00000000002fe534	add	x29, sp, #0x1c0
00000000002fe538	ldp	x24, x23, [x0, #0x168]
00000000002fe53c	sub	x8, x23, x24
00000000002fe540	cmp	x8, #0x10
00000000002fe544	b.lo	0x2ff1c0
00000000002fe548	mov	x19, x0
00000000002fe54c	stp	xzr, xzr, [sp, #0xd0]
00000000002fe550	str	xzr, [sp, #0xe0]
00000000002fe554	stp	xzr, xzr, [x29, #-0xc0]
00000000002fe558	stur	xzr, [x29, #-0xb0]
00000000002fe55c	cmp	x24, x23
00000000002fe560	b.eq	0x2fe750
00000000002fe564	sub	x8, x29, #0x98
00000000002fe568	add	x20, x8, #0x10
00000000002fe56c	sub	x8, x29, #0xc0
00000000002fe570	add	x21, x8, #0x10
00000000002fe574	mov	x25, #0x7ffffffffffffff8
00000000002fe578	mov	x26, #0x1fffffffffffffff
00000000002fe57c	stp	xzr, xzr, [x29, #-0x90]
00000000002fe580	stur	xzr, [x29, #-0x98]
00000000002fe584	ldr	x8, [x24]
00000000002fe588	ldr	x27, [x8, #0x28]
00000000002fe58c	cbz	x27, 0x2fe744
00000000002fe590	ldr	x22, [x27, #0x10]
00000000002fe594	mov	x0, x22
00000000002fe598	bl	__ZN13SequenceGraph14IsBackboneNodeERKNS_4NodeE
00000000002fe59c	cbz	w0, 0x2fe63c
00000000002fe5a0	ldp	x8, x9, [x29, #-0x90]
00000000002fe5a4	cmp	x8, x9
00000000002fe5a8	b.eq	0x2fe5b8
00000000002fe5ac	str	x22, [x8], #0x8
00000000002fe5b0	stur	x8, [x29, #-0x90]
00000000002fe5b4	b	0x2fe63c
00000000002fe5b8	ldur	x9, [x29, #-0x98]
00000000002fe5bc	sub	x8, x8, x9
00000000002fe5c0	asr	x28, x8, #3
00000000002fe5c4	add	x9, x28, #0x1
00000000002fe5c8	lsr	x10, x9, #61
00000000002fe5cc	cbnz	x10, 0x2ff1e8
00000000002fe5d0	asr	x10, x8, #2
00000000002fe5d4	cmp	x10, x9
00000000002fe5d8	csel	x9, x10, x9, hi
00000000002fe5dc	cmp	x8, x25
00000000002fe5e0	csel	x1, x9, x26, lo
00000000002fe5e4	cbz	x1, 0x2fe5f4
00000000002fe5e8	mov	x0, x20
00000000002fe5ec	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPKN13SequenceGraph4NodeEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS9_m
00000000002fe5f0	b	0x2fe5f8
00000000002fe5f4	mov	x0, #0x0
00000000002fe5f8	add	x9, x0, x28, lsl #3
00000000002fe5fc	mov	x10, x9
00000000002fe600	str	x22, [x10], #0x8
00000000002fe604	ldp	x11, x8, [x29, #-0x98]
00000000002fe608	cmp	x8, x11
00000000002fe60c	b.eq	0x2fe624
00000000002fe610	ldr	x12, [x8, #-0x8]!
00000000002fe614	str	x12, [x9, #-0x8]!
00000000002fe618	cmp	x8, x11
00000000002fe61c	b.ne	0x2fe610
00000000002fe620	ldur	x8, [x29, #-0x98]
00000000002fe624	add	x11, x0, x1, lsl #3
00000000002fe628	stp	x9, x10, [x29, #-0x98]
00000000002fe62c	stur	x11, [x29, #-0x88]
00000000002fe630	cbz	x8, 0x2fe63c
00000000002fe634	mov	x0, x8
00000000002fe638	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002fe63c	ldr	x27, [x27]
00000000002fe640	cbnz	x27, 0x2fe590
00000000002fe644	ldp	x0, x8, [x29, #-0x98]
00000000002fe648	cmp	x0, x8
00000000002fe64c	b.eq	0x2fe738
00000000002fe650	ldp	x22, x8, [sp, #0xd8]
00000000002fe654	cmp	x22, x8
00000000002fe658	b.eq	0x2fe684
00000000002fe65c	stp	xzr, xzr, [x22, #0x8]
00000000002fe660	str	xzr, [x22]
00000000002fe664	ldp	x1, x2, [x29, #-0x98]
00000000002fe668	sub	x8, x2, x1
00000000002fe66c	asr	x3, x8, #3
00000000002fe670	mov	x0, x22
00000000002fe674	bl	__ZNSt3__16vectorIPKN13SequenceGraph4NodeENS_9allocatorIS4_EEE16__init_with_sizeB8ue170006IPS4_S9_EEvT_T0_m
00000000002fe678	add	x8, x22, #0x18
00000000002fe67c	str	x8, [sp, #0xd8]
00000000002fe680	b	0x2fe690
00000000002fe684	add	x0, sp, #0xd0
00000000002fe688	sub	x1, x29, #0x98
00000000002fe68c	bl	__ZNSt3__16vectorINS0_IPKN13SequenceGraph4NodeENS_9allocatorIS4_EEEENS5_IS7_EEE21__push_back_slow_pathIRKS7_EEvOT_
00000000002fe690	ldr	x22, [x24]
00000000002fe694	ldp	x9, x8, [x29, #-0xb8]
00000000002fe698	cmp	x9, x8
00000000002fe69c	b.hs	0x2fe6ac
00000000002fe6a0	str	x22, [x9], #0x8
00000000002fe6a4	stur	x9, [x29, #-0xb8]
00000000002fe6a8	b	0x2fe734
00000000002fe6ac	ldur	x10, [x29, #-0xc0]
00000000002fe6b0	sub	x9, x9, x10
00000000002fe6b4	asr	x27, x9, #3
00000000002fe6b8	add	x9, x27, #0x1
00000000002fe6bc	lsr	x11, x9, #61
00000000002fe6c0	cbnz	x11, 0x2ff200
00000000002fe6c4	sub	x8, x8, x10
00000000002fe6c8	asr	x10, x8, #2
00000000002fe6cc	cmp	x10, x9
00000000002fe6d0	csel	x9, x10, x9, hi
00000000002fe6d4	cmp	x8, x25
00000000002fe6d8	csel	x1, x9, x26, lo
00000000002fe6dc	cbz	x1, 0x2fe6ec
00000000002fe6e0	mov	x0, x21
00000000002fe6e4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPKN31SequenceGraphRegularGridAdaptor16SequenceFragmentEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS9_m
00000000002fe6e8	b	0x2fe6f0
00000000002fe6ec	mov	x0, #0x0
00000000002fe6f0	add	x9, x0, x27, lsl #3
00000000002fe6f4	mov	x10, x9
00000000002fe6f8	str	x22, [x10], #0x8
00000000002fe6fc	ldp	x11, x8, [x29, #-0xc0]
00000000002fe700	cmp	x8, x11
00000000002fe704	b.eq	0x2fe71c
00000000002fe708	ldr	x12, [x8, #-0x8]!
00000000002fe70c	str	x12, [x9, #-0x8]!
00000000002fe710	cmp	x8, x11
00000000002fe714	b.ne	0x2fe708
00000000002fe718	ldur	x8, [x29, #-0xc0]
00000000002fe71c	add	x11, x0, x1, lsl #3
00000000002fe720	stp	x9, x10, [x29, #-0xc0]
00000000002fe724	stur	x11, [x29, #-0xb0]
00000000002fe728	cbz	x8, 0x2fe734
00000000002fe72c	mov	x0, x8
00000000002fe730	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002fe734	ldur	x0, [x29, #-0x98]
00000000002fe738	cbz	x0, 0x2fe744
00000000002fe73c	stur	x0, [x29, #-0x90]
00000000002fe740	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002fe744	add	x24, x24, #0x8
00000000002fe748	cmp	x24, x23
00000000002fe74c	b.ne	0x2fe57c
00000000002fe750	add	x0, sp, #0x50
00000000002fe754	add	x1, sp, #0xd0
00000000002fe758	sub	x2, x29, #0xc0
00000000002fe75c	bl	__ZNSt3__14pairINS_6vectorINS1_IPKN13SequenceGraph4NodeENS_9allocatorIS5_EEEENS6_IS8_EEEENS1_IPKN31SequenceGraphRegularGridAdaptor16SequenceFragmentENS6_ISE_EEEEEC2B8ue170006IRSA_RSG_LPv0EEEOT_OT0_
00000000002fe760	ldur	x0, [x29, #-0xc0]
00000000002fe764	cbz	x0, 0x2fe770
00000000002fe768	stur	x0, [x29, #-0xb8]
00000000002fe76c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002fe770	add	x8, sp, #0xd0
00000000002fe774	stur	x8, [x29, #-0xc0]
00000000002fe778	sub	x0, x29, #0xc0
00000000002fe77c	bl	__ZNSt3__16vectorINS0_IPKN13SequenceGraph4NodeENS_9allocatorIS4_EEEENS5_IS7_EEE16__destroy_vectorclB8ue170006Ev
00000000002fe780	ldp	x9, x8, [sp, #0x50]
00000000002fe784	sub	x8, x8, x9
00000000002fe788	asr	x8, x8, #3
00000000002fe78c	mov	x9, #-0x5555555555555556
00000000002fe790	movk	x9, #0xaaab
00000000002fe794	mul	x1, x8, x9
00000000002fe798	str	xzr, [sp, #0xd0]
00000000002fe79c	add	x0, sp, #0x38
00000000002fe7a0	add	x2, sp, #0xd0
00000000002fe7a4	bl	__ZNSt3__16vectorImNS_9allocatorImEEEC2EmRKm
00000000002fe7a8	add	x19, x19, #0x28
00000000002fe7ac	ldp	x28, x8, [sp, #0x50]
00000000002fe7b0	cmp	x28, x8
00000000002fe7b4	b.eq	0x2fed04
00000000002fe7b8	stp	xzr, xzr, [x29, #-0xc0]
00000000002fe7bc	stur	xzr, [x29, #-0xb0]
00000000002fe7c0	sub	x8, x8, x28
00000000002fe7c4	asr	x8, x8, #3
00000000002fe7c8	mov	x9, #-0x5555555555555556
00000000002fe7cc	movk	x9, #0xaaab
00000000002fe7d0	mul	x1, x8, x9
00000000002fe7d4	sub	x0, x29, #0xc0
00000000002fe7d8	bl	__ZNSt3__16vectorINS_3setIPKN13SequenceGraph4NodeENS_4lessIS5_EENS_9allocatorIS5_EEEENS8_ISA_EEE7reserveEm
00000000002fe7dc	ldp	x21, x22, [sp, #0x50]
00000000002fe7e0	cmp	x21, x22
00000000002fe7e4	b.eq	0x2fe834
00000000002fe7e8	ldr	x1, [x21]
00000000002fe7ec	str	x1, [sp, #0xd0]
00000000002fe7f0	ldr	x2, [x21, #0x8]
00000000002fe7f4	stur	x2, [x29, #-0x98]
00000000002fe7f8	ldp	x20, x8, [x29, #-0xb8]
00000000002fe7fc	cmp	x20, x8
00000000002fe800	b.hs	0x2fe81c
00000000002fe804	add	x3, sp, #0xb8
00000000002fe808	mov	x0, x20
00000000002fe80c	bl	__ZNSt3__13setIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEEC2B8ue170006INS_11__wrap_iterIPKS4_EEEET_SF_RKS6_
00000000002fe810	add	x8, x20, #0x18
00000000002fe814	stur	x8, [x29, #-0xb8]
00000000002fe818	b	0x2fe82c
00000000002fe81c	sub	x0, x29, #0xc0
00000000002fe820	add	x1, sp, #0xd0
00000000002fe824	sub	x2, x29, #0x98
00000000002fe828	bl	__ZNSt3__16vectorINS_3setIPKN13SequenceGraph4NodeENS_4lessIS5_EENS_9allocatorIS5_EEEENS8_ISA_EEE24__emplace_back_slow_pathIJNS_11__wrap_iterIPKS5_EESH_EEEvDpOT_
00000000002fe82c	add	x21, x21, #0x18
00000000002fe830	b	0x2fe7e0
00000000002fe834	sub	x8, x29, #0x98
00000000002fe838	stp	xzr, xzr, [x29, #-0x90]
00000000002fe83c	add	x8, x8, #0x8
00000000002fe840	stur	x8, [x29, #-0x98]
00000000002fe844	str	xzr, [sp, #0xd0]
00000000002fe848	sub	x0, x29, #0x98
00000000002fe84c	add	x1, sp, #0xd0
00000000002fe850	add	x2, sp, #0xd0
00000000002fe854	bl	__ZNSt3__16__treeImNS_4lessImEENS_9allocatorImEEE25__emplace_unique_key_argsImJmEEENS_4pairINS_15__tree_iteratorImPNS_11__tree_nodeImPvEElEEbEERKT_DpOT0_
00000000002fe858	ldur	x1, [x29, #-0xc0]
00000000002fe85c	add	x0, sp, #0xb8
00000000002fe860	bl	__ZNSt3__13setIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEEC2B8ue170006ERKS9_
00000000002fe864	stp	xzr, xzr, [sp, #0xa0]
00000000002fe868	str	xzr, [sp, #0xb0]
00000000002fe86c	ldr	x20, [sp, #0x68]
00000000002fe870	mov	w0, #0x8
00000000002fe874	bl	0x5759bc ; symbol stub for: __Znwm
00000000002fe878	add	x8, sp, #0xa0
00000000002fe87c	add	x8, x8, #0x10
00000000002fe880	str	x8, [sp]
00000000002fe884	ldr	x8, [x20]
00000000002fe888	mov	x9, x0
00000000002fe88c	str	x8, [x9], #0x8
00000000002fe890	stp	x0, x9, [sp, #0xa0]
00000000002fe894	str	x9, [sp, #0xb0]
00000000002fe898	add	x8, sp, #0xd0
00000000002fe89c	add	x26, x8, #0x8
00000000002fe8a0	ldp	x8, x10, [sp, #0x50]
00000000002fe8a4	mov	x23, #-0x5555555555555556
00000000002fe8a8	movk	x23, #0xaaab
00000000002fe8ac	movi	d10, #0000000000000000
00000000002fe8b0	mov	w9, #0x1
00000000002fe8b4	str	x9, [sp, #0x98]
00000000002fe8b8	sub	x9, x10, x8
00000000002fe8bc	asr	x9, x9, #3
00000000002fe8c0	mul	x9, x9, x23
00000000002fe8c4	cmp	x9, #0x2
00000000002fe8c8	b.lo	0x2fecc4
00000000002fe8cc	str	wzr, [sp, #0xc]
00000000002fe8d0	mov	w9, #0x1
00000000002fe8d4	ldur	x10, [x29, #-0x90]
00000000002fe8d8	cbz	x10, 0x2fe8fc
00000000002fe8dc	ldr	x11, [x10, #0x20]
00000000002fe8e0	cmp	x9, x11
00000000002fe8e4	b.lo	0x2fe8f4
00000000002fe8e8	cmp	x11, x9
00000000002fe8ec	b.hs	0x2fec98
00000000002fe8f0	add	x10, x10, #0x8
00000000002fe8f4	ldr	x10, [x10]
; ... (truncated 690 instructions)
```

### `BackboneTreeArranger::ModifyLayoutForHairpin(SequenceGraphRegularGridAdaptor&)`

- **符号原名**：`__ZN20BackboneTreeArranger22ModifyLayoutForHairpinER31SequenceGraphRegularGridAdaptor`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：284 行

```asm
00000000002fe0a0	sub	sp, sp, #0xe0
00000000002fe0a4	stp	d11, d10, [sp, #0x70]
00000000002fe0a8	stp	d9, d8, [sp, #0x80]
00000000002fe0ac	stp	x26, x25, [sp, #0x90]
00000000002fe0b0	stp	x24, x23, [sp, #0xa0]
00000000002fe0b4	stp	x22, x21, [sp, #0xb0]
00000000002fe0b8	stp	x20, x19, [sp, #0xc0]
00000000002fe0bc	stp	x29, x30, [sp, #0xd0]
00000000002fe0c0	add	x29, sp, #0xd0
00000000002fe0c4	ldr	x20, [x0]
00000000002fe0c8	cbz	x20, 0x2fe4e4
00000000002fe0cc	ldr	x19, [x20, #0x18]
00000000002fe0d0	ldr	x8, [x19]
00000000002fe0d4	ldr	x8, [x8]
00000000002fe0d8	ldr	x0, [x8, #0x8]
00000000002fe0dc	ldr	x8, [x0]
00000000002fe0e0	ldr	x9, [x8, #0x1f8]
00000000002fe0e4	add	x8, sp, #0x8
00000000002fe0e8	blr	x9
00000000002fe0ec	ldr	d11, [sp, #0x10]
00000000002fe0f0	ldr	x8, [x19, #0x8]
00000000002fe0f4	ldur	x8, [x8, #-0x8]
00000000002fe0f8	ldr	x0, [x8, #0x8]
00000000002fe0fc	ldr	x8, [x0]
00000000002fe100	ldr	x9, [x8, #0x1f8]
00000000002fe104	add	x8, sp, #0x8
00000000002fe108	blr	x9
00000000002fe10c	mov	x8, #0x0
00000000002fe110	ldr	d10, [sp, #0x10]
00000000002fe114	fcmp	d11, d10
00000000002fe118	mov	w9, #-0x1
00000000002fe11c	csinc	w21, w9, wzr, gt
00000000002fe120	csinc	w22, w9, wzr, le
00000000002fe124	mov	x25, x8
00000000002fe128	add	x23, x8, #0x1
00000000002fe12c	ldp	x8, x9, [x19]
00000000002fe130	sub	x9, x9, x8
00000000002fe134	asr	x9, x9, #3
00000000002fe138	sub	x10, x9, #0x1
00000000002fe13c	cmp	x23, x10
00000000002fe140	b.hs	0x2fe218
00000000002fe144	cmp	x9, x25
00000000002fe148	b.ls	0x2fe508
00000000002fe14c	ldr	x8, [x8, x25, lsl #3]
00000000002fe150	ldr	x0, [x8, #0x8]
00000000002fe154	ldr	x8, [x0]
00000000002fe158	ldr	x9, [x8, #0x1f8]
00000000002fe15c	add	x8, sp, #0x8
00000000002fe160	blr	x9
00000000002fe164	ldp	x8, x9, [x19]
00000000002fe168	sub	x9, x9, x8
00000000002fe16c	cmp	x23, x9, asr #3
00000000002fe170	b.hs	0x2fe508
00000000002fe174	ldr	d8, [sp, #0x8]
00000000002fe178	add	x8, x8, x25, lsl #3
00000000002fe17c	ldr	x8, [x8, #0x8]
00000000002fe180	ldr	x0, [x8, #0x8]
00000000002fe184	ldr	x8, [x0]
00000000002fe188	ldr	x9, [x8, #0x1f8]
00000000002fe18c	add	x8, sp, #0x58
00000000002fe190	blr	x9
00000000002fe194	ldp	x8, x9, [x19]
00000000002fe198	sub	x9, x9, x8
00000000002fe19c	cmp	x23, x9, asr #3
00000000002fe1a0	b.hs	0x2fe508
00000000002fe1a4	ldr	d9, [sp, #0x58]
00000000002fe1a8	add	x8, x8, x25, lsl #3
00000000002fe1ac	ldr	x8, [x8, #0x8]
00000000002fe1b0	ldr	x0, [x8, #0x8]
00000000002fe1b4	ldr	x8, [x0]
00000000002fe1b8	ldr	x9, [x8, #0x1f8]
00000000002fe1bc	add	x8, sp, #0x40
00000000002fe1c0	blr	x9
00000000002fe1c4	add	x9, x25, #0x2
00000000002fe1c8	ldp	x8, x10, [x19]
00000000002fe1cc	sub	x10, x10, x8
00000000002fe1d0	cmp	x9, x10, asr #3
00000000002fe1d4	b.hs	0x2fe508
00000000002fe1d8	fcmp	d8, d9
00000000002fe1dc	cset	w23, pl
00000000002fe1e0	ldr	d8, [sp, #0x40]
00000000002fe1e4	add	x8, x8, x25, lsl #3
00000000002fe1e8	ldr	x8, [x8, #0x10]
00000000002fe1ec	ldr	x0, [x8, #0x8]
00000000002fe1f0	ldr	x8, [x0]
00000000002fe1f4	ldr	x9, [x8, #0x1f8]
00000000002fe1f8	add	x8, sp, #0x28
00000000002fe1fc	blr	x9
00000000002fe200	ldr	d0, [sp, #0x28]
00000000002fe204	fcmp	d8, d0
00000000002fe208	cset	w8, mi
00000000002fe20c	eor	w9, w23, w8
00000000002fe210	add	x8, x25, #0x1
00000000002fe214	tbnz	w9, #0x0, 0x2fe124
00000000002fe218	add	x23, x25, #0x1
00000000002fe21c	mov	x24, x25
00000000002fe220	add	x26, x24, #0x1
00000000002fe224	cmp	x26, #0x2
00000000002fe228	b.lo	0x2fe310
00000000002fe22c	ldp	x8, x9, [x19]
00000000002fe230	sub	x9, x9, x8
00000000002fe234	cmp	x24, x9, asr #3
00000000002fe238	b.hs	0x2fe508
00000000002fe23c	ldr	x8, [x8, x24, lsl #3]
00000000002fe240	ldr	x0, [x8, #0x8]
00000000002fe244	ldr	x8, [x0]
00000000002fe248	ldr	x9, [x8, #0x1f8]
00000000002fe24c	add	x8, sp, #0x8
00000000002fe250	blr	x9
00000000002fe254	ldp	x8, x9, [x19]
00000000002fe258	sub	x9, x9, x8
00000000002fe25c	cmp	x26, x9, asr #3
00000000002fe260	b.hs	0x2fe508
00000000002fe264	ldr	d8, [sp, #0x10]
00000000002fe268	add	x8, x8, x24, lsl #3
00000000002fe26c	ldr	x8, [x8, #0x8]
00000000002fe270	ldr	x0, [x8, #0x8]
00000000002fe274	ldr	x8, [x0]
00000000002fe278	ldr	x9, [x8, #0x1f8]
00000000002fe27c	add	x8, sp, #0x58
00000000002fe280	blr	x9
00000000002fe284	ldp	x8, x9, [x19]
00000000002fe288	sub	x9, x9, x8
00000000002fe28c	cmp	x26, x9, asr #3
00000000002fe290	b.hs	0x2fe508
00000000002fe294	ldr	d9, [sp, #0x60]
00000000002fe298	add	x8, x8, x24, lsl #3
00000000002fe29c	ldr	x8, [x8, #0x8]
00000000002fe2a0	ldr	x0, [x8, #0x8]
00000000002fe2a4	ldr	x8, [x0]
00000000002fe2a8	ldr	x9, [x8, #0x1f8]
00000000002fe2ac	add	x8, sp, #0x40
00000000002fe2b0	blr	x9
00000000002fe2b4	add	x9, x24, #0x2
00000000002fe2b8	ldp	x8, x10, [x19]
00000000002fe2bc	sub	x10, x10, x8
00000000002fe2c0	cmp	x9, x10, asr #3
00000000002fe2c4	b.hs	0x2fe508
00000000002fe2c8	fcmp	d8, d9
00000000002fe2cc	cset	w26, pl
00000000002fe2d0	ldr	d8, [sp, #0x48]
00000000002fe2d4	add	x8, x8, x24, lsl #3
00000000002fe2d8	ldr	x8, [x8, #0x10]
00000000002fe2dc	ldr	x0, [x8, #0x8]
00000000002fe2e0	ldr	x8, [x0]
00000000002fe2e4	ldr	x9, [x8, #0x1f8]
00000000002fe2e8	add	x8, sp, #0x28
00000000002fe2ec	blr	x9
00000000002fe2f0	ldr	d0, [sp, #0x30]
00000000002fe2f4	fcmp	d8, d0
00000000002fe2f8	cset	w8, mi
00000000002fe2fc	eor	w8, w26, w8
00000000002fe300	sub	x24, x24, #0x1
00000000002fe304	tbnz	w8, #0x0, 0x2fe220
00000000002fe308	add	x24, x24, #0x2
00000000002fe30c	b	0x2fe314
00000000002fe310	mov	w24, #0x1
00000000002fe314	mov	x26, x25
00000000002fe318	add	x25, x25, #0x1
00000000002fe31c	ldp	x8, x9, [x19]
00000000002fe320	sub	x9, x9, x8
00000000002fe324	asr	x9, x9, #3
00000000002fe328	sub	x10, x9, #0x1
00000000002fe32c	cmp	x25, x10
00000000002fe330	b.hs	0x2fe408
00000000002fe334	cmp	x9, x26
00000000002fe338	b.ls	0x2fe508
00000000002fe33c	ldr	x8, [x8, x26, lsl #3]
00000000002fe340	ldr	x0, [x8, #0x8]
00000000002fe344	ldr	x8, [x0]
00000000002fe348	ldr	x9, [x8, #0x1f8]
00000000002fe34c	add	x8, sp, #0x8
00000000002fe350	blr	x9
00000000002fe354	ldp	x8, x9, [x19]
00000000002fe358	sub	x9, x9, x8
00000000002fe35c	cmp	x25, x9, asr #3
00000000002fe360	b.hs	0x2fe508
00000000002fe364	ldr	d8, [sp, #0x10]
00000000002fe368	add	x8, x8, x26, lsl #3
00000000002fe36c	ldr	x8, [x8, #0x8]
00000000002fe370	ldr	x0, [x8, #0x8]
00000000002fe374	ldr	x8, [x0]
00000000002fe378	ldr	x9, [x8, #0x1f8]
00000000002fe37c	add	x8, sp, #0x58
00000000002fe380	blr	x9
00000000002fe384	ldp	x8, x9, [x19]
00000000002fe388	sub	x9, x9, x8
00000000002fe38c	cmp	x25, x9, asr #3
00000000002fe390	b.hs	0x2fe508
00000000002fe394	ldr	d9, [sp, #0x60]
00000000002fe398	add	x8, x8, x26, lsl #3
00000000002fe39c	ldr	x8, [x8, #0x8]
00000000002fe3a0	ldr	x0, [x8, #0x8]
00000000002fe3a4	ldr	x8, [x0]
00000000002fe3a8	ldr	x9, [x8, #0x1f8]
00000000002fe3ac	add	x8, sp, #0x40
00000000002fe3b0	blr	x9
00000000002fe3b4	add	x9, x26, #0x2
00000000002fe3b8	ldp	x8, x10, [x19]
00000000002fe3bc	sub	x10, x10, x8
00000000002fe3c0	cmp	x9, x10, asr #3
00000000002fe3c4	b.hs	0x2fe508
00000000002fe3c8	fcmp	d8, d9
00000000002fe3cc	cset	w25, pl
00000000002fe3d0	ldr	d8, [sp, #0x48]
00000000002fe3d4	add	x8, x8, x26, lsl #3
00000000002fe3d8	ldr	x8, [x8, #0x10]
00000000002fe3dc	ldr	x0, [x8, #0x8]
00000000002fe3e0	ldr	x8, [x0]
00000000002fe3e4	ldr	x9, [x8, #0x1f8]
00000000002fe3e8	add	x8, sp, #0x28
00000000002fe3ec	blr	x9
00000000002fe3f0	ldr	d0, [sp, #0x30]
00000000002fe3f4	fcmp	d8, d0
00000000002fe3f8	cset	w8, mi
00000000002fe3fc	eor	w8, w25, w8
00000000002fe400	add	x25, x26, #0x1
00000000002fe404	tbnz	w8, #0x0, 0x2fe314
00000000002fe408	fadd	d0, d11, d10
00000000002fe40c	fmov	d1, #0.50000000
00000000002fe410	fmul	d9, d0, d1
00000000002fe414	add	x8, sp, #0x8
00000000002fe418	mov	x0, x20
00000000002fe41c	bl	__ZN12_GLOBAL__N_117GetExpandedBoundsERK16BackboneTreeNode
00000000002fe420	adrp	x8, 653 ; 0x58b000
00000000002fe424	ldr	d0, [x8, #0x370]
00000000002fe428	fadd	d8, d9, d0
00000000002fe42c	adrp	x8, 652 ; 0x58a000
00000000002fe430	ldr	d0, [x8, #0xd98]
00000000002fe434	fadd	d9, d9, d0
00000000002fe438	fmov	x6, d11
00000000002fe43c	add	x2, sp, #0x8
00000000002fe440	mov	x0, x20
00000000002fe444	mov	x1, x22
00000000002fe448	mov	x3, x22
00000000002fe44c	mov	x4, #0x0
00000000002fe450	mov	x5, x24
00000000002fe454	fmov	d0, d8
00000000002fe458	mov	w7, #0x1
00000000002fe45c	bl	__ZN12_GLOBAL__N_127ArrangeRootBackbonePendantsERK16BackboneTreeNodeNS_11LeftOrRightERKN2cs12RectTemplateIdEENS_8UpOrDownEmmdNSt3__18optionalIdEE
00000000002fe460	add	x2, sp, #0x8
00000000002fe464	mov	x0, x20
00000000002fe468	mov	x1, x21
00000000002fe46c	mov	x3, x22
00000000002fe470	mov	x4, x24
00000000002fe474	mov	x5, x23
00000000002fe478	fmov	d0, d8
00000000002fe47c	mov	x6, #0x0
00000000002fe480	mov	x7, #0x0
00000000002fe484	bl	__ZN12_GLOBAL__N_127ArrangeRootBackbonePendantsERK16BackboneTreeNodeNS_11LeftOrRightERKN2cs12RectTemplateIdEENS_8UpOrDownEmmdNSt3__18optionalIdEE
; ... (truncated 34 instructions)
```

### `BackboneTreeArranger::ModifyLayoutForComplementaryPairs(SequenceGraphRegularGridAdaptor&)`

- **符号原名**：`__ZN20BackboneTreeArranger33ModifyLayoutForComplementaryPairsER31SequenceGraphRegularGridAdaptor`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：47 行

```asm
00000000002fdc7c	sub	sp, sp, #0x50
00000000002fdc80	stp	x22, x21, [sp, #0x20]
00000000002fdc84	stp	x20, x19, [sp, #0x30]
00000000002fdc88	stp	x29, x30, [sp, #0x40]
00000000002fdc8c	add	x29, sp, #0x40
00000000002fdc90	ldr	x19, [x0]
00000000002fdc94	cbz	x19, 0x2fdd24
00000000002fdc98	ldr	x8, [x19, #0x18]
00000000002fdc9c	ldp	x8, x9, [x8]
00000000002fdca0	sub	x9, x9, x8
00000000002fdca4	asr	x20, x9, #3
00000000002fdca8	lsr	x21, x20, #1
00000000002fdcac	ldr	x8, [x8]
00000000002fdcb0	ldr	x0, [x8, #0x8]
00000000002fdcb4	ldr	x8, [x0]
00000000002fdcb8	ldr	x9, [x8, #0x1f8]
00000000002fdcbc	mov	x8, sp
00000000002fdcc0	blr	x9
00000000002fdcc4	ldr	x22, [sp, #0x8]
00000000002fdcc8	mov	x8, sp
00000000002fdccc	mov	x0, x19
00000000002fdcd0	bl	__ZN12_GLOBAL__N_117GetExpandedBoundsERK16BackboneTreeNode
00000000002fdcd4	ldr	d0, [sp, #0x10]
00000000002fdcd8	mov	x2, sp
00000000002fdcdc	mov	x0, x19
00000000002fdce0	mov	w1, #-0x1
00000000002fdce4	mov	w3, #-0x1
00000000002fdce8	mov	x4, #0x0
00000000002fdcec	mov	x5, x21
00000000002fdcf0	mov	x6, x22
00000000002fdcf4	mov	w7, #0x1
00000000002fdcf8	bl	__ZN12_GLOBAL__N_127ArrangeRootBackbonePendantsERK16BackboneTreeNodeNS_11LeftOrRightERKN2cs12RectTemplateIdEENS_8UpOrDownEmmdNSt3__18optionalIdEE
00000000002fdcfc	ldr	d0, [sp, #0x10]
00000000002fdd00	mov	x2, sp
00000000002fdd04	mov	x0, x19
00000000002fdd08	mov	w1, #0x1
00000000002fdd0c	mov	w3, #-0x1
00000000002fdd10	mov	x4, x21
00000000002fdd14	mov	x5, x20
00000000002fdd18	mov	x6, x22
00000000002fdd1c	mov	w7, #0x1
00000000002fdd20	bl	__ZN12_GLOBAL__N_127ArrangeRootBackbonePendantsERK16BackboneTreeNodeNS_11LeftOrRightERKN2cs12RectTemplateIdEENS_8UpOrDownEmmdNSt3__18optionalIdEE
00000000002fdd24	ldp	x29, x30, [sp, #0x40]
00000000002fdd28	ldp	x20, x19, [sp, #0x30]
00000000002fdd2c	ldp	x22, x21, [sp, #0x20]
00000000002fdd30	add	sp, sp, #0x50
00000000002fdd34	ret
```

