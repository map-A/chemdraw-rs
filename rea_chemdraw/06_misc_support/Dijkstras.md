# 类反汇编规范：`Dijkstras`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：9

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `Dijkstras::AddNode(Node*)` | 99 | Complex |
| `Dijkstras::ExtractSmallest(std::__1::vector<Node*, std::__1::allocator<Node*>>&)` | 36 | Complex |
| `Dijkstras::Distance(Node*, Node*)` | 21 | Medium |
| `Dijkstras::AdjacentRemainingNodes(Node*)` | 98 | Complex |
| `Dijkstras::Run()` | 52 | Complex |
| `Dijkstras::AddEdge(Edge*)` | 55 | Complex |
| `Dijkstras::~Dijkstras()` | 1 | Trivial/Inline |
| `Dijkstras::~Dijkstras()` | 49 | Complex |
| `Dijkstras::~Dijkstras()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `Dijkstras::AddNode(Node*)`

- **符号原名**：`__ZN9Dijkstras7AddNodeEP4Node`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：99 行

```asm
000000000013a9b8	stp	x22, x21, [sp, #-0x30]!
000000000013a9bc	stp	x20, x19, [sp, #0x10]
000000000013a9c0	stp	x29, x30, [sp, #0x20]
000000000013a9c4	add	x29, sp, #0x20
000000000013a9c8	mov	x20, x1
000000000013a9cc	mov	x19, x0
000000000013a9d0	ldr	x9, [x0, #0x38]!
000000000013a9d4	ldur	x8, [x0, #-0x8]
000000000013a9d8	cmp	x8, x9
000000000013a9dc	b.eq	0x13a9ec
000000000013a9e0	str	x20, [x8], #0x8
000000000013a9e4	str	x8, [x19, #0x30]
000000000013a9e8	b	0x13aa74
000000000013a9ec	sub	x21, x0, #0x10
000000000013a9f0	ldr	x9, [x21]
000000000013a9f4	sub	x8, x8, x9
000000000013a9f8	asr	x22, x8, #3
000000000013a9fc	add	x9, x22, #0x1
000000000013aa00	lsr	x10, x9, #61
000000000013aa04	cbnz	x10, 0x13ab3c
000000000013aa08	asr	x10, x8, #2
000000000013aa0c	cmp	x10, x9
000000000013aa10	csel	x9, x10, x9, hi
000000000013aa14	mov	x10, #0x7ffffffffffffff8
000000000013aa18	mov	x11, #0x1fffffffffffffff
000000000013aa1c	cmp	x8, x10
000000000013aa20	csel	x1, x9, x11, lo
000000000013aa24	cbz	x1, 0x13aa30
000000000013aa28	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP4NodeEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000013aa2c	b	0x13aa34
000000000013aa30	mov	x0, #0x0
000000000013aa34	add	x9, x0, x22, lsl #3
000000000013aa38	add	x8, x0, x1, lsl #3
000000000013aa3c	mov	x10, x9
000000000013aa40	str	x20, [x10], #0x8
000000000013aa44	ldp	x11, x0, [x19, #0x28]
000000000013aa48	cmp	x0, x11
000000000013aa4c	b.eq	0x13aa64
000000000013aa50	ldr	x12, [x0, #-0x8]!
000000000013aa54	str	x12, [x9, #-0x8]!
000000000013aa58	cmp	x0, x11
000000000013aa5c	b.ne	0x13aa50
000000000013aa60	ldr	x0, [x21]
000000000013aa64	stp	x9, x10, [x19, #0x28]
000000000013aa68	str	x8, [x19, #0x38]
000000000013aa6c	cbz	x0, 0x13aa74
000000000013aa70	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000013aa74	mov	x0, x19
000000000013aa78	ldr	x9, [x0, #0x50]!
000000000013aa7c	ldur	x8, [x0, #-0x8]
000000000013aa80	cmp	x8, x9
000000000013aa84	b.eq	0x13aa94
000000000013aa88	str	x20, [x8], #0x8
000000000013aa8c	str	x8, [x19, #0x48]
000000000013aa90	b	0x13ab1c
000000000013aa94	sub	x21, x0, #0x10
000000000013aa98	ldr	x9, [x21]
000000000013aa9c	sub	x8, x8, x9
000000000013aaa0	asr	x22, x8, #3
000000000013aaa4	add	x9, x22, #0x1
000000000013aaa8	lsr	x10, x9, #61
000000000013aaac	cbnz	x10, 0x13ab3c
000000000013aab0	asr	x10, x8, #2
000000000013aab4	cmp	x10, x9
000000000013aab8	csel	x9, x10, x9, hi
000000000013aabc	mov	x10, #0x7ffffffffffffff8
000000000013aac0	mov	x11, #0x1fffffffffffffff
000000000013aac4	cmp	x8, x10
000000000013aac8	csel	x1, x9, x11, lo
000000000013aacc	cbz	x1, 0x13aad8
000000000013aad0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP4NodeEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000013aad4	b	0x13aadc
000000000013aad8	mov	x0, #0x0
000000000013aadc	add	x9, x0, x22, lsl #3
000000000013aae0	add	x8, x0, x1, lsl #3
000000000013aae4	mov	x10, x9
000000000013aae8	str	x20, [x10], #0x8
000000000013aaec	ldp	x11, x0, [x19, #0x40]
000000000013aaf0	cmp	x0, x11
000000000013aaf4	b.eq	0x13ab0c
000000000013aaf8	ldr	x12, [x0, #-0x8]!
000000000013aafc	str	x12, [x9, #-0x8]!
000000000013ab00	cmp	x0, x11
000000000013ab04	b.ne	0x13aaf8
000000000013ab08	ldr	x0, [x21]
000000000013ab0c	stp	x9, x10, [x19, #0x40]
000000000013ab10	str	x8, [x19, #0x50]
000000000013ab14	cbz	x0, 0x13ab1c
000000000013ab18	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000013ab1c	ldr	w8, [x20, #0x18]
000000000013ab20	cmp	w8, #0x1
000000000013ab24	b.eq	0x13ab2c
000000000013ab28	strb	wzr, [x19, #0x8]
000000000013ab2c	ldp	x29, x30, [sp, #0x20]
000000000013ab30	ldp	x20, x19, [sp, #0x10]
000000000013ab34	ldp	x22, x21, [sp], #0x30
000000000013ab38	ret
000000000013ab3c	mov	x0, x21
000000000013ab40	bl	__ZNKSt3__16vectorIP4NodeNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
```

### `Dijkstras::AdjacentRemainingNodes(Node*)`

- **符号原名**：`__ZN9Dijkstras22AdjacentRemainingNodesEP4Node`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：98 行

```asm
000000000013ac3c	stp	x28, x27, [sp, #-0x60]!
000000000013ac40	stp	x26, x25, [sp, #0x10]
000000000013ac44	stp	x24, x23, [sp, #0x20]
000000000013ac48	stp	x22, x21, [sp, #0x30]
000000000013ac4c	stp	x20, x19, [sp, #0x40]
000000000013ac50	stp	x29, x30, [sp, #0x50]
000000000013ac54	add	x29, sp, #0x50
000000000013ac58	stp	xzr, xzr, [x8]
000000000013ac5c	str	xzr, [x8, #0x10]
000000000013ac60	ldp	x23, x24, [x0, #0x10]
000000000013ac64	cmp	x23, x24
000000000013ac68	b.eq	0x13ad7c
000000000013ac6c	mov	x20, x1
000000000013ac70	mov	x21, x0
000000000013ac74	mov	x19, x8
000000000013ac78	add	x22, x8, #0x10
000000000013ac7c	mov	x25, #0x7ffffffffffffff8
000000000013ac80	mov	x26, #0x1fffffffffffffff
000000000013ac84	ldr	x9, [x23]
000000000013ac88	ldp	x8, x27, [x9, #0x8]
000000000013ac8c	cmp	x8, x20
000000000013ac90	b.eq	0x13aca0
000000000013ac94	cmp	x27, x20
000000000013ac98	b.ne	0x13ad70
000000000013ac9c	mov	x27, x8
000000000013aca0	cbz	x27, 0x13ad70
000000000013aca4	ldp	x9, x8, [x21, #0x28]
000000000013aca8	cmp	x9, x8
000000000013acac	b.eq	0x13accc
000000000013acb0	ldr	x10, [x9]
000000000013acb4	cmp	x10, x27
000000000013acb8	b.eq	0x13accc
000000000013acbc	add	x9, x9, #0x8
000000000013acc0	cmp	x9, x8
000000000013acc4	b.ne	0x13acb0
000000000013acc8	mov	x9, x8
000000000013accc	cmp	x9, x8
000000000013acd0	b.eq	0x13ad70
000000000013acd4	ldp	x8, x9, [x19, #0x8]
000000000013acd8	cmp	x8, x9
000000000013acdc	b.eq	0x13acec
000000000013ace0	str	x27, [x8], #0x8
000000000013ace4	str	x8, [x19, #0x8]
000000000013ace8	b	0x13ad70
000000000013acec	ldr	x9, [x19]
000000000013acf0	sub	x8, x8, x9
000000000013acf4	asr	x28, x8, #3
000000000013acf8	add	x9, x28, #0x1
000000000013acfc	lsr	x10, x9, #61
000000000013ad00	cbnz	x10, 0x13ad98
000000000013ad04	asr	x10, x8, #2
000000000013ad08	cmp	x10, x9
000000000013ad0c	csel	x9, x10, x9, hi
000000000013ad10	cmp	x8, x25
000000000013ad14	csel	x1, x9, x26, lo
000000000013ad18	cbz	x1, 0x13ad28
000000000013ad1c	mov	x0, x22
000000000013ad20	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP4NodeEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000013ad24	b	0x13ad2c
000000000013ad28	mov	x0, #0x0
000000000013ad2c	add	x9, x0, x28, lsl #3
000000000013ad30	mov	x10, x9
000000000013ad34	str	x27, [x10], #0x8
000000000013ad38	ldp	x11, x8, [x19]
000000000013ad3c	cmp	x8, x11
000000000013ad40	b.eq	0x13ad58
000000000013ad44	ldr	x12, [x8, #-0x8]!
000000000013ad48	str	x12, [x9, #-0x8]!
000000000013ad4c	cmp	x8, x11
000000000013ad50	b.ne	0x13ad44
000000000013ad54	ldr	x8, [x19]
000000000013ad58	add	x11, x0, x1, lsl #3
000000000013ad5c	stp	x9, x10, [x19]
000000000013ad60	str	x11, [x19, #0x10]
000000000013ad64	cbz	x8, 0x13ad70
000000000013ad68	mov	x0, x8
000000000013ad6c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000013ad70	add	x23, x23, #0x8
000000000013ad74	cmp	x23, x24
000000000013ad78	b.ne	0x13ac84
000000000013ad7c	ldp	x29, x30, [sp, #0x50]
000000000013ad80	ldp	x20, x19, [sp, #0x40]
000000000013ad84	ldp	x22, x21, [sp, #0x30]
000000000013ad88	ldp	x24, x23, [sp, #0x20]
000000000013ad8c	ldp	x26, x25, [sp, #0x10]
000000000013ad90	ldp	x28, x27, [sp], #0x60
000000000013ad94	ret
000000000013ad98	mov	x0, x19
000000000013ad9c	bl	__ZNKSt3__16vectorIP4NodeNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
000000000013ada0	brk	#0x1
000000000013ada4	b	0x13ada8
000000000013ada8	mov	x20, x0
000000000013adac	ldr	x0, [x19]
000000000013adb0	cbz	x0, 0x13adbc
000000000013adb4	str	x0, [x19, #0x8]
000000000013adb8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000013adbc	mov	x0, x20
000000000013adc0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `Dijkstras::AddEdge(Edge*)`

- **符号原名**：`__ZN9Dijkstras7AddEdgeEP4Edge`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：55 行

```asm
000000000013b450	stp	x22, x21, [sp, #-0x30]!
000000000013b454	stp	x20, x19, [sp, #0x10]
000000000013b458	stp	x29, x30, [sp, #0x20]
000000000013b45c	add	x29, sp, #0x20
000000000013b460	mov	x21, x1
000000000013b464	mov	x19, x0
000000000013b468	ldr	x9, [x0, #0x20]!
000000000013b46c	ldur	x8, [x0, #-0x8]
000000000013b470	cmp	x8, x9
000000000013b474	b.eq	0x13b490
000000000013b478	str	x21, [x8], #0x8
000000000013b47c	str	x8, [x19, #0x18]
000000000013b480	ldp	x29, x30, [sp, #0x20]
000000000013b484	ldp	x20, x19, [sp, #0x10]
000000000013b488	ldp	x22, x21, [sp], #0x30
000000000013b48c	ret
000000000013b490	sub	x20, x0, #0x10
000000000013b494	ldr	x9, [x20]
000000000013b498	sub	x8, x8, x9
000000000013b49c	asr	x22, x8, #3
000000000013b4a0	add	x9, x22, #0x1
000000000013b4a4	lsr	x10, x9, #61
000000000013b4a8	cbnz	x10, 0x13b524
000000000013b4ac	asr	x10, x8, #2
000000000013b4b0	cmp	x10, x9
000000000013b4b4	csel	x9, x10, x9, hi
000000000013b4b8	mov	x10, #0x7ffffffffffffff8
000000000013b4bc	mov	x11, #0x1fffffffffffffff
000000000013b4c0	cmp	x8, x10
000000000013b4c4	csel	x1, x9, x11, lo
000000000013b4c8	cbz	x1, 0x13b4d4
000000000013b4cc	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP4EdgeEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000013b4d0	b	0x13b4d8
000000000013b4d4	mov	x0, #0x0
000000000013b4d8	add	x9, x0, x22, lsl #3
000000000013b4dc	add	x8, x0, x1, lsl #3
000000000013b4e0	mov	x10, x9
000000000013b4e4	str	x21, [x10], #0x8
000000000013b4e8	ldp	x11, x0, [x19, #0x10]
000000000013b4ec	cmp	x0, x11
000000000013b4f0	b.eq	0x13b508
000000000013b4f4	ldr	x12, [x0, #-0x8]!
000000000013b4f8	str	x12, [x9, #-0x8]!
000000000013b4fc	cmp	x0, x11
000000000013b500	b.ne	0x13b4f4
000000000013b504	ldr	x0, [x20]
000000000013b508	stp	x9, x10, [x19, #0x10]
000000000013b50c	str	x8, [x19, #0x20]
000000000013b510	cbz	x0, 0x13b480
000000000013b514	ldp	x29, x30, [sp, #0x20]
000000000013b518	ldp	x20, x19, [sp, #0x10]
000000000013b51c	ldp	x22, x21, [sp], #0x30
000000000013b520	b	0x5759a4 ; symbol stub for: __ZdlPv
000000000013b524	mov	x0, x20
000000000013b528	bl	__ZNKSt3__16vectorIP4EdgeNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
```

### `Dijkstras::Run()`

- **符号原名**：`__ZN9Dijkstras3RunEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：52 行

```asm
000000000013adc4	sub	sp, sp, #0x70
000000000013adc8	stp	x26, x25, [sp, #0x20]
000000000013adcc	stp	x24, x23, [sp, #0x30]
000000000013add0	stp	x22, x21, [sp, #0x40]
000000000013add4	stp	x20, x19, [sp, #0x50]
000000000013add8	stp	x29, x30, [sp, #0x60]
000000000013addc	add	x29, sp, #0x60
000000000013ade0	mov	x20, x0
000000000013ade4	ldp	x8, x9, [x20, #0x28]!
000000000013ade8	cmp	x9, x8
000000000013adec	b.eq	0x13ae78
000000000013adf0	mov	x19, x0
000000000013adf4	mov	x1, x20
000000000013adf8	bl	__ZN9Dijkstras15ExtractSmallestERNSt3__16vectorIP4NodeNS0_9allocatorIS3_EEEE
000000000013adfc	mov	x21, x0
000000000013ae00	add	x8, sp, #0x8
000000000013ae04	mov	x0, x19
000000000013ae08	mov	x1, x21
000000000013ae0c	bl	__ZN9Dijkstras22AdjacentRemainingNodesEP4Node
000000000013ae10	ldp	x22, x24, [sp, #0x8]
000000000013ae14	mov	x25, x22
000000000013ae18	cmp	x22, x24
000000000013ae1c	b.eq	0x13ae5c
000000000013ae20	ldr	x23, [x25]
000000000013ae24	mov	x0, x19
000000000013ae28	mov	x1, x21
000000000013ae2c	mov	x2, x23
000000000013ae30	bl	__ZN9Dijkstras8DistanceEP4NodeS1_
000000000013ae34	ldr	w8, [x21, #0x18]
000000000013ae38	ldr	w9, [x23, #0x18]
000000000013ae3c	add	w8, w8, w0
000000000013ae40	cmp	w8, w9
000000000013ae44	b.ge	0x13ae50
000000000013ae48	str	w8, [x23, #0x18]
000000000013ae4c	str	x21, [x23, #0x10]
000000000013ae50	add	x25, x25, #0x8
000000000013ae54	cmp	x25, x24
000000000013ae58	b.ne	0x13ae20
000000000013ae5c	cbz	x22, 0x13ae6c
000000000013ae60	str	x22, [sp, #0x10]
000000000013ae64	mov	x0, x22
000000000013ae68	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000013ae6c	ldp	x9, x8, [x19, #0x28]
000000000013ae70	cmp	x8, x9
000000000013ae74	b.ne	0x13adf4
000000000013ae78	ldp	x29, x30, [sp, #0x60]
000000000013ae7c	ldp	x20, x19, [sp, #0x50]
000000000013ae80	ldp	x22, x21, [sp, #0x40]
000000000013ae84	ldp	x24, x23, [sp, #0x30]
000000000013ae88	ldp	x26, x25, [sp, #0x20]
000000000013ae8c	add	sp, sp, #0x70
000000000013ae90	ret
```

### `Dijkstras::~Dijkstras()`

- **符号原名**：`__ZN9DijkstrasD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：49 行

```asm
000000000013b530	stp	x20, x19, [sp, #-0x20]!
000000000013b534	stp	x29, x30, [sp, #0x10]
000000000013b538	add	x29, sp, #0x10
000000000013b53c	mov	x19, x0
000000000013b540	adrp	x8, 1354 ; 0x685000
000000000013b544	add	x8, x8, #0x1a0
000000000013b548	str	x8, [x0]
000000000013b54c	ldp	x8, x9, [x0, #0x10]
000000000013b550	cmp	x8, x9
000000000013b554	b.eq	0x13b578
000000000013b558	ldr	x0, [x9, #-0x8]!
000000000013b55c	str	x9, [x19, #0x18]
000000000013b560	cbz	x0, 0x13b550
000000000013b564	ldr	x8, [x0]
000000000013b568	ldr	x8, [x8, #0x8]
000000000013b56c	blr	x8
000000000013b570	ldp	x8, x9, [x19, #0x10]
000000000013b574	b	0x13b550
000000000013b578	ldp	x9, x0, [x19, #0x40]
000000000013b57c	cmp	x9, x0
000000000013b580	b.eq	0x13b5e8
000000000013b584	ldr	x8, [x0, #-0x8]!
000000000013b588	str	x0, [x19, #0x48]
000000000013b58c	cbz	x8, 0x13b5a4
000000000013b590	ldr	x9, [x8]
000000000013b594	ldr	x9, [x9, #0x8]
000000000013b598	mov	x0, x8
000000000013b59c	blr	x9
000000000013b5a0	ldp	x9, x0, [x19, #0x40]
000000000013b5a4	cmp	x9, x0
000000000013b5a8	b.ne	0x13b584
000000000013b5ac	cbz	x0, 0x13b5b8
000000000013b5b0	str	x0, [x19, #0x48]
000000000013b5b4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000013b5b8	ldr	x0, [x19, #0x28]
000000000013b5bc	cbz	x0, 0x13b5c8
000000000013b5c0	str	x0, [x19, #0x30]
000000000013b5c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000013b5c8	ldr	x0, [x19, #0x10]
000000000013b5cc	cbz	x0, 0x13b5d8
000000000013b5d0	str	x0, [x19, #0x18]
000000000013b5d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000013b5d8	mov	x0, x19
000000000013b5dc	ldp	x29, x30, [sp, #0x10]
000000000013b5e0	ldp	x20, x19, [sp], #0x20
000000000013b5e4	ret
000000000013b5e8	mov	x0, x9
000000000013b5ec	cbnz	x0, 0x13b5b0
000000000013b5f0	b	0x13b5b8
```

### `Dijkstras::ExtractSmallest(std::__1::vector<Node*, std::__1::allocator<Node*>>&)`

- **符号原名**：`__ZN9Dijkstras15ExtractSmallestERNSt3__16vectorIP4NodeNS0_9allocatorIS3_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
000000000013ab44	sub	sp, sp, #0x40
000000000013ab48	stp	x22, x21, [sp, #0x10]
000000000013ab4c	stp	x20, x19, [sp, #0x20]
000000000013ab50	stp	x29, x30, [sp, #0x30]
000000000013ab54	add	x29, sp, #0x30
000000000013ab58	mov	x19, x1
000000000013ab5c	ldp	x0, x1, [x1]
000000000013ab60	subs	x8, x1, x0
000000000013ab64	asr	x8, x8, #3
000000000013ab68	clz	x8, x8
000000000013ab6c	mov	w9, #0x7e
000000000013ab70	sub	x8, x9, x8, lsl #1
000000000013ab74	adrp	x9, 0 ; 0x13a000
000000000013ab78	add	x9, x9, #0xbd4
000000000013ab7c	str	x9, [sp, #0x8]
000000000013ab80	cmp	x1, x0
000000000013ab84	csel	x3, xzr, x8, eq
000000000013ab88	add	x2, sp, #0x8
000000000013ab8c	mov	w4, #0x1
000000000013ab90	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERPFbP4NodeS3_EPS3_Lb0EEEvT1_S8_T0_NS_15iterator_traitsIS8_E15difference_typeEb
000000000013ab94	ldp	x20, x8, [x19]
000000000013ab98	mov	x1, x20
000000000013ab9c	ldr	x21, [x1], #0x8
000000000013aba0	subs	x22, x8, x1
000000000013aba4	b.eq	0x13abb4
000000000013aba8	mov	x0, x20
000000000013abac	mov	x2, x22
000000000013abb0	bl	0x575e9c ; symbol stub for: _memmove
000000000013abb4	add	x8, x20, x22
000000000013abb8	str	x8, [x19, #0x8]
000000000013abbc	mov	x0, x21
000000000013abc0	ldp	x29, x30, [sp, #0x30]
000000000013abc4	ldp	x20, x19, [sp, #0x20]
000000000013abc8	ldp	x22, x21, [sp, #0x10]
000000000013abcc	add	sp, sp, #0x40
000000000013abd0	ret
```

### `Dijkstras::Distance(Node*, Node*)`

- **符号原名**：`__ZN9Dijkstras8DistanceEP4NodeS1_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
000000000013abe8	ldrb	w8, [x0, #0x8]
000000000013abec	cbz	w8, 0x13abf8
000000000013abf0	mov	w0, #0x1
000000000013abf4	ret
000000000013abf8	ldp	x8, x9, [x0, #0x10]
000000000013abfc	cmp	x8, x9
000000000013ac00	b.eq	0x13ac2c
000000000013ac04	ldr	x10, [x8]
000000000013ac08	ldp	x11, x12, [x10, #0x8]
000000000013ac0c	cmp	x11, x1
000000000013ac10	ccmp	x12, x2, #0x0, eq
000000000013ac14	b.eq	0x13ac34
000000000013ac18	cmp	x12, x1
000000000013ac1c	ccmp	x11, x2, #0x0, eq
000000000013ac20	b.eq	0x13ac34
000000000013ac24	add	x8, x8, #0x8
000000000013ac28	b	0x13abfc
000000000013ac2c	mov	w0, #-0x1
000000000013ac30	ret
000000000013ac34	ldr	w0, [x10, #0x18]
000000000013ac38	ret
```

### `Dijkstras::~Dijkstras()`

- **符号原名**：`__ZN9DijkstrasD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000013b5f4	stp	x29, x30, [sp, #-0x10]!
000000000013b5f8	mov	x29, sp
000000000013b5fc	bl	__ZN9DijkstrasD2Ev
000000000013b600	ldp	x29, x30, [sp], #0x10
000000000013b604	b	0x5759a4 ; symbol stub for: __ZdlPv
```

