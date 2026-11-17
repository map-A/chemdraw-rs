# 类反汇编规范：`algNearestNeighborBitString`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：12

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `algNearestNeighborBitString::AddPoint(algPoint*)` | 135 | Complex |
| `algNearestNeighborBitString::RemovePoint(algPoint*)` | 2 | Trivial/Inline |
| `algNearestNeighborBitString::FindNearestNeighbors(algPoint*, unsigned int, std::__1::vector<algPoint*, std::__1::allocator<algPoint*>>&, std::__1::vector<double, std::__1::allocator<double>>&, bool)` | 2 | Trivial/Inline |
| `algNearestNeighborBitString::FindNearestNeighbor(algPoint*, algPoint*&, double&, bool)` | 2 | Trivial/Inline |
| `algNearestNeighborBitString::AnalyzeBitStringQuery(algBitStringPoint*)` | 24 | Medium |
| `algNearestNeighborBitString::FindRadiusNeighbors(algPoint*, double, std::__1::vector<algPoint*, std::__1::allocator<algPoint*>>&, bool, unsigned int&)` | 374 | Complex |
| `algNearestNeighborBitString::IsInTree(algBitStringPoint*)` | 60 | Complex |
| `algNearestNeighborBitString::PerformInvertedScreenRecurse(algBitStringPoint*, algBinaryNode<algBitStringPoint*>*, unsigned int, std::__1::vector<algPoint*, std::__1::allocator<algPoint*>>&, unsigned int&)` | 101 | Complex |
| `algNearestNeighborBitString::PerformInvertedScreen(algPoint*, std::__1::vector<algPoint*, std::__1::allocator<algPoint*>>&, unsigned int&)` | 21 | Medium |
| `algNearestNeighborBitString::~algNearestNeighborBitString()` | 1 | Trivial/Inline |
| `algNearestNeighborBitString::~algNearestNeighborBitString()` | 5 | Medium |
| `algNearestNeighborBitString::~algNearestNeighborBitString()` | 27 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `algNearestNeighborBitString::FindRadiusNeighbors(algPoint*, double, std::__1::vector<algPoint*, std::__1::allocator<algPoint*>>&, bool, unsigned int&)`

- **符号原名**：`__ZN27algNearestNeighborBitString19FindRadiusNeighborsEP8algPointdRNSt3__16vectorIS1_NS2_9allocatorIS1_EEEEbRj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：374 行

```asm
00000000005a5f10	sub	sp, sp, #0xb0
00000000005a5f14	stp	d9, d8, [sp, #0x40]
00000000005a5f18	stp	x28, x27, [sp, #0x50]
00000000005a5f1c	stp	x26, x25, [sp, #0x60]
00000000005a5f20	stp	x24, x23, [sp, #0x70]
00000000005a5f24	stp	x22, x21, [sp, #0x80]
00000000005a5f28	stp	x20, x19, [sp, #0x90]
00000000005a5f2c	stp	x29, x30, [sp, #0xa0]
00000000005a5f30	add	x29, sp, #0xa0
00000000005a5f34	ldr	x23, [x0, #0x18]
00000000005a5f38	ldr	x8, [x2]
00000000005a5f3c	str	x8, [x2, #0x8]
00000000005a5f40	str	wzr, [x4]
00000000005a5f44	cbz	x23, 0x5a64a8
00000000005a5f48	mov	x19, x2
00000000005a5f4c	fmov	d8, d0
00000000005a5f50	mov	x21, x0
00000000005a5f54	mov	w8, #0x1
00000000005a5f58	str	x4, [sp, #0x20]
00000000005a5f5c	str	w8, [x4]
00000000005a5f60	bl	__ZN27algNearestNeighborBitString21AnalyzeBitStringQueryEP17algBitStringPoint
00000000005a5f64	mov	w24, #0x0
00000000005a5f68	add	x9, x21, #0x20
00000000005a5f6c	add	x10, x21, #0x38
00000000005a5f70	add	x8, x21, #0x48
00000000005a5f74	stp	x8, x10, [sp]
00000000005a5f78	add	x8, x19, #0x10
00000000005a5f7c	stp	x8, xzr, [sp, #0x30]
00000000005a5f80	add	x8, x21, #0x30
00000000005a5f84	stp	x8, x9, [sp, #0x10]
00000000005a5f88	mov	w25, w24
00000000005a5f8c	ldr	x8, [x21, #0x68]
00000000005a5f90	str	w24, [sp, #0x2c]
00000000005a5f94	ldr	w24, [x8, w24, uxtw #2]
00000000005a5f98	ldr	x20, [x23, #0x8]
00000000005a5f9c	cbz	x20, 0x5a61a8
00000000005a5fa0	ldr	x9, [sp, #0x20]
00000000005a5fa4	ldr	w8, [x9]
00000000005a5fa8	add	w8, w8, #0x1
00000000005a5fac	str	w8, [x9]
00000000005a5fb0	ldr	x8, [x21, #0x50]
00000000005a5fb4	ldr	w8, [x8, x25, lsl #2]
00000000005a5fb8	ldr	w9, [sp, #0x38]
00000000005a5fbc	add	w26, w9, #0x1
00000000005a5fc0	cmp	w8, #0x0
00000000005a5fc4	ldr	w8, [sp, #0x3c]
00000000005a5fc8	cinc	w28, w8, ne
00000000005a5fcc	add	w8, w28, w24
00000000005a5fd0	ucvtf	d0, w8
00000000005a5fd4	add	w8, w24, w26
00000000005a5fd8	ucvtf	d1, w8
00000000005a5fdc	fdiv	d0, d0, d1
00000000005a5fe0	ldr	w8, [x20]
00000000005a5fe4	cmn	w8, #0x10, lsl #12
00000000005a5fe8	b.lo	0x5a60c0
00000000005a5fec	fcmp	d0, d8
00000000005a5ff0	and	x27, x8, #0xffff
00000000005a5ff4	ccmp	w27, #0x0, #0x4, ge
00000000005a5ff8	b.eq	0x5a61a8
00000000005a5ffc	mov	x26, #0x0
00000000005a6000	ldr	x8, [x20, #0x8]
00000000005a6004	ldr	x28, [x8, x26, lsl #3]
00000000005a6008	ldp	x9, x8, [x19, #0x8]
00000000005a600c	cmp	x9, x8
00000000005a6010	b.hs	0x5a6020
00000000005a6014	str	x28, [x9], #0x8
00000000005a6018	str	x9, [x19, #0x8]
00000000005a601c	b	0x5a60b0
00000000005a6020	ldr	x10, [x19]
00000000005a6024	sub	x9, x9, x10
00000000005a6028	asr	x22, x9, #3
00000000005a602c	add	x9, x22, #0x1
00000000005a6030	lsr	x11, x9, #61
00000000005a6034	cbnz	x11, 0x5a64d0
00000000005a6038	sub	x8, x8, x10
00000000005a603c	asr	x10, x8, #2
00000000005a6040	cmp	x10, x9
00000000005a6044	csel	x9, x10, x9, hi
00000000005a6048	mov	x10, #0x7ffffffffffffff8
00000000005a604c	cmp	x8, x10
00000000005a6050	mov	x8, #0x1fffffffffffffff
00000000005a6054	csel	x1, x9, x8, lo
00000000005a6058	cbz	x1, 0x5a6068
00000000005a605c	ldr	x0, [sp, #0x30]
00000000005a6060	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP8algPointEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000005a6064	b	0x5a606c
00000000005a6068	mov	x0, #0x0
00000000005a606c	add	x9, x0, x22, lsl #3
00000000005a6070	mov	x10, x9
00000000005a6074	str	x28, [x10], #0x8
00000000005a6078	ldp	x11, x8, [x19]
00000000005a607c	cmp	x8, x11
00000000005a6080	b.eq	0x5a6098
00000000005a6084	ldr	x12, [x8, #-0x8]!
00000000005a6088	str	x12, [x9, #-0x8]!
00000000005a608c	cmp	x8, x11
00000000005a6090	b.ne	0x5a6084
00000000005a6094	ldr	x8, [x19]
00000000005a6098	add	x11, x0, x1, lsl #3
00000000005a609c	stp	x9, x10, [x19]
00000000005a60a0	str	x11, [x19, #0x10]
00000000005a60a4	cbz	x8, 0x5a60b0
00000000005a60a8	mov	x0, x8
00000000005a60ac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005a60b0	add	x26, x26, #0x1
00000000005a60b4	cmp	x26, x27
00000000005a60b8	b.ne	0x5a6000
00000000005a60bc	b	0x5a61a8
00000000005a60c0	fcmp	d0, d8
00000000005a60c4	b.lt	0x5a61a8
00000000005a60c8	ldp	x9, x8, [x21, #0x20]
00000000005a60cc	cmp	x9, x8
00000000005a60d0	b.eq	0x5a60e0
00000000005a60d4	ldr	x27, [x8, #-0x8]!
00000000005a60d8	str	x8, [x21, #0x28]
00000000005a60dc	b	0x5a60ec
00000000005a60e0	mov	w0, #0x18
00000000005a60e4	bl	0x889298 ; symbol stub for: __Znwm
00000000005a60e8	mov	x27, x0
00000000005a60ec	stp	w26, w28, [x27]
00000000005a60f0	ldr	w8, [sp, #0x2c]
00000000005a60f4	str	w8, [x27, #0x8]
00000000005a60f8	str	x20, [x27, #0x10]
00000000005a60fc	ldp	x8, x9, [x21, #0x40]
00000000005a6100	cmp	x8, x9
00000000005a6104	b.eq	0x5a6114
00000000005a6108	str	x27, [x8], #0x8
00000000005a610c	str	x8, [x21, #0x40]
00000000005a6110	b	0x5a61a8
00000000005a6114	ldr	x9, [sp, #0x8]
00000000005a6118	ldr	x9, [x9]
00000000005a611c	sub	x8, x8, x9
00000000005a6120	asr	x20, x8, #3
00000000005a6124	add	x9, x20, #0x1
00000000005a6128	lsr	x10, x9, #61
00000000005a612c	cbnz	x10, 0x5a64e0
00000000005a6130	asr	x10, x8, #2
00000000005a6134	cmp	x10, x9
00000000005a6138	csel	x9, x10, x9, hi
00000000005a613c	mov	x10, #0x7ffffffffffffff8
00000000005a6140	cmp	x8, x10
00000000005a6144	mov	x8, #0x1fffffffffffffff
00000000005a6148	csel	x1, x9, x8, lo
00000000005a614c	cbz	x1, 0x5a615c
00000000005a6150	ldr	x0, [sp]
00000000005a6154	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP22algBitStringRecurseObjEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000005a6158	b	0x5a6160
00000000005a615c	mov	x0, #0x0
00000000005a6160	add	x9, x0, x20, lsl #3
00000000005a6164	mov	x10, x9
00000000005a6168	str	x27, [x10], #0x8
00000000005a616c	ldp	x11, x8, [x21, #0x38]
00000000005a6170	cmp	x8, x11
00000000005a6174	b.eq	0x5a6190
00000000005a6178	ldr	x12, [x8, #-0x8]!
00000000005a617c	str	x12, [x9, #-0x8]!
00000000005a6180	cmp	x8, x11
00000000005a6184	b.ne	0x5a6178
00000000005a6188	ldr	x8, [sp, #0x8]
00000000005a618c	ldr	x8, [x8]
00000000005a6190	add	x11, x0, x1, lsl #3
00000000005a6194	stp	x9, x10, [x21, #0x38]
00000000005a6198	str	x11, [x21, #0x48]
00000000005a619c	cbz	x8, 0x5a61a8
00000000005a61a0	mov	x0, x8
00000000005a61a4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005a61a8	ldr	x20, [x23]
00000000005a61ac	cbz	x20, 0x5a63b8
00000000005a61b0	ldr	x9, [sp, #0x20]
00000000005a61b4	ldr	w8, [x9]
00000000005a61b8	add	w8, w8, #0x1
00000000005a61bc	str	w8, [x9]
00000000005a61c0	ldr	x8, [x21, #0x50]
00000000005a61c4	ldr	w8, [x8, x25, lsl #2]
00000000005a61c8	cmp	w8, #0x0
00000000005a61cc	ldr	w8, [sp, #0x38]
00000000005a61d0	cinc	w23, w8, ne
00000000005a61d4	ldr	w8, [sp, #0x3c]
00000000005a61d8	add	w8, w24, w8
00000000005a61dc	ucvtf	d0, w8
00000000005a61e0	add	w8, w23, w24
00000000005a61e4	ucvtf	d1, w8
00000000005a61e8	fdiv	d0, d0, d1
00000000005a61ec	ldr	w8, [x20]
00000000005a61f0	cmn	w8, #0x10, lsl #12
00000000005a61f4	b.lo	0x5a62cc
00000000005a61f8	fcmp	d0, d8
00000000005a61fc	and	x22, x8, #0xffff
00000000005a6200	ccmp	w22, #0x0, #0x4, ge
00000000005a6204	b.eq	0x5a63b8
00000000005a6208	mov	x23, #0x0
00000000005a620c	ldr	x8, [x20, #0x8]
00000000005a6210	ldr	x24, [x8, x23, lsl #3]
00000000005a6214	ldp	x9, x8, [x19, #0x8]
00000000005a6218	cmp	x9, x8
00000000005a621c	b.hs	0x5a622c
00000000005a6220	str	x24, [x9], #0x8
00000000005a6224	str	x9, [x19, #0x8]
00000000005a6228	b	0x5a62bc
00000000005a622c	ldr	x10, [x19]
00000000005a6230	sub	x9, x9, x10
00000000005a6234	asr	x25, x9, #3
00000000005a6238	add	x9, x25, #0x1
00000000005a623c	lsr	x11, x9, #61
00000000005a6240	cbnz	x11, 0x5a64d0
00000000005a6244	sub	x8, x8, x10
00000000005a6248	asr	x10, x8, #2
00000000005a624c	cmp	x10, x9
00000000005a6250	csel	x9, x10, x9, hi
00000000005a6254	mov	x10, #0x7ffffffffffffff8
00000000005a6258	cmp	x8, x10
00000000005a625c	mov	x8, #0x1fffffffffffffff
00000000005a6260	csel	x1, x9, x8, lo
00000000005a6264	cbz	x1, 0x5a6274
00000000005a6268	ldr	x0, [sp, #0x30]
00000000005a626c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP8algPointEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000005a6270	b	0x5a6278
00000000005a6274	mov	x0, #0x0
00000000005a6278	add	x9, x0, x25, lsl #3
00000000005a627c	mov	x10, x9
00000000005a6280	str	x24, [x10], #0x8
00000000005a6284	ldp	x11, x8, [x19]
00000000005a6288	cmp	x8, x11
00000000005a628c	b.eq	0x5a62a4
00000000005a6290	ldr	x12, [x8, #-0x8]!
00000000005a6294	str	x12, [x9, #-0x8]!
00000000005a6298	cmp	x8, x11
00000000005a629c	b.ne	0x5a6290
00000000005a62a0	ldr	x8, [x19]
00000000005a62a4	add	x11, x0, x1, lsl #3
00000000005a62a8	stp	x9, x10, [x19]
00000000005a62ac	str	x11, [x19, #0x10]
00000000005a62b0	cbz	x8, 0x5a62bc
00000000005a62b4	mov	x0, x8
00000000005a62b8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005a62bc	add	x23, x23, #0x1
00000000005a62c0	cmp	x23, x22
00000000005a62c4	b.ne	0x5a620c
00000000005a62c8	b	0x5a63b8
00000000005a62cc	fcmp	d0, d8
00000000005a62d0	b.lt	0x5a63b8
00000000005a62d4	ldp	x9, x8, [x21, #0x20]
00000000005a62d8	cmp	x9, x8
00000000005a62dc	b.eq	0x5a62ec
00000000005a62e0	ldr	x27, [x8, #-0x8]!
00000000005a62e4	str	x8, [x21, #0x28]
00000000005a62e8	b	0x5a62f8
00000000005a62ec	mov	w0, #0x18
00000000005a62f0	bl	0x889298 ; symbol stub for: __Znwm
00000000005a62f4	mov	x27, x0
; ... (truncated 124 instructions)
```

### `algNearestNeighborBitString::AddPoint(algPoint*)`

- **符号原名**：`__ZN27algNearestNeighborBitString8AddPointEP8algPoint`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：135 行

```asm
00000000005a5c7c	stp	x28, x27, [sp, #-0x60]!
00000000005a5c80	stp	x26, x25, [sp, #0x10]
00000000005a5c84	stp	x24, x23, [sp, #0x20]
00000000005a5c88	stp	x22, x21, [sp, #0x30]
00000000005a5c8c	stp	x20, x19, [sp, #0x40]
00000000005a5c90	stp	x29, x30, [sp, #0x50]
00000000005a5c94	add	x29, sp, #0x50
00000000005a5c98	mov	x19, x1
00000000005a5c9c	mov	x20, x0
00000000005a5ca0	ldr	x22, [x1, #0x8]
00000000005a5ca4	ldr	w26, [x0, #0x8]
00000000005a5ca8	ldr	x21, [x0, #0x18]
00000000005a5cac	adrp	x25, 1104 ; 0x9f5000
00000000005a5cb0	str	wzr, [x25, #0xd38]
00000000005a5cb4	mov	w23, #-0x1
00000000005a5cb8	mov	x0, x22
00000000005a5cbc	mov	w1, #-0x1
00000000005a5cc0	bl	__ZNK5ccSet7NextMemEi
00000000005a5cc4	cmn	w0, #0x1
00000000005a5cc8	ccmp	w0, w26, #0x0, ne
00000000005a5ccc	b.ge	0x5a5d84
00000000005a5cd0	mov	w8, #-0x1
00000000005a5cd4	mov	x23, x0
00000000005a5cd8	ldr	w27, [x25, #0xd38]
00000000005a5cdc	add	w9, w8, #0x1
00000000005a5ce0	cmp	w9, w0
00000000005a5ce4	b.ge	0x5a5d30
00000000005a5ce8	mvn	w8, w8
00000000005a5cec	add	w28, w8, w23
00000000005a5cf0	ldr	x24, [x21]
00000000005a5cf4	cbnz	x24, 0x5a5d20
00000000005a5cf8	mov	w0, #0x10
00000000005a5cfc	bl	0x889298 ; symbol stub for: __Znwm
00000000005a5d00	mov	x24, x0
00000000005a5d04	stp	xzr, xzr, [x0]
00000000005a5d08	str	x0, [x21]
00000000005a5d0c	ldr	w8, [x20, #0x80]
00000000005a5d10	add	w8, w8, #0x1
00000000005a5d14	str	w8, [x20, #0x80]
00000000005a5d18	add	w27, w27, #0x10
00000000005a5d1c	str	w27, [x25, #0xd38]
00000000005a5d20	mov	x21, x24
00000000005a5d24	subs	w28, w28, #0x1
00000000005a5d28	b.ne	0x5a5cf0
00000000005a5d2c	b	0x5a5d34
00000000005a5d30	mov	x24, x21
00000000005a5d34	ldr	x21, [x24, #0x8]
00000000005a5d38	cbnz	x21, 0x5a5d64
00000000005a5d3c	mov	w0, #0x10
00000000005a5d40	bl	0x889298 ; symbol stub for: __Znwm
00000000005a5d44	mov	x21, x0
00000000005a5d48	stp	xzr, xzr, [x0]
00000000005a5d4c	str	x0, [x24, #0x8]
00000000005a5d50	ldr	w8, [x20, #0x80]
00000000005a5d54	add	w8, w8, #0x1
00000000005a5d58	str	w8, [x20, #0x80]
00000000005a5d5c	add	w8, w27, #0x10
00000000005a5d60	str	w8, [x25, #0xd38]
00000000005a5d64	mov	x0, x22
00000000005a5d68	mov	x1, x23
00000000005a5d6c	bl	__ZNK5ccSet7NextMemEi
00000000005a5d70	cmn	w0, #0x1
00000000005a5d74	b.eq	0x5a5d84
00000000005a5d78	mov	x8, x23
00000000005a5d7c	cmp	w0, w26
00000000005a5d80	b.lt	0x5a5cd4
00000000005a5d84	add	w8, w23, #0x1
00000000005a5d88	cmp	w8, w26
00000000005a5d8c	b.ge	0x5a5ddc
00000000005a5d90	ldr	w24, [x25, #0xd38]
00000000005a5d94	mvn	w8, w23
00000000005a5d98	add	w23, w8, w26
00000000005a5d9c	ldr	x22, [x21]
00000000005a5da0	cbnz	x22, 0x5a5dcc
00000000005a5da4	mov	w0, #0x10
00000000005a5da8	bl	0x889298 ; symbol stub for: __Znwm
00000000005a5dac	mov	x22, x0
00000000005a5db0	stp	xzr, xzr, [x0]
00000000005a5db4	str	x0, [x21]
00000000005a5db8	ldr	w8, [x20, #0x80]
00000000005a5dbc	add	w8, w8, #0x1
00000000005a5dc0	str	w8, [x20, #0x80]
00000000005a5dc4	add	w24, w24, #0x10
00000000005a5dc8	str	w24, [x25, #0xd38]
00000000005a5dcc	mov	x21, x22
00000000005a5dd0	subs	w23, w23, #0x1
00000000005a5dd4	b.ne	0x5a5d9c
00000000005a5dd8	b	0x5a5de0
00000000005a5ddc	mov	x22, x21
00000000005a5de0	ldr	w24, [x22]
00000000005a5de4	cmn	w24, #0x10, lsl #12
00000000005a5de8	b.lo	0x5a5e34
00000000005a5dec	and	x23, x24, #0xffff
00000000005a5df0	cbz	w23, 0x5a5e54
00000000005a5df4	ldr	x20, [x22, #0x8]
00000000005a5df8	lsl	x8, x23, #3
00000000005a5dfc	add	x0, x8, #0x8
00000000005a5e00	bl	0x88928c ; symbol stub for: __Znam
00000000005a5e04	mov	x21, x0
00000000005a5e08	mov	x8, x23
00000000005a5e0c	ubfiz	x2, x8, #3, #32
00000000005a5e10	mov	x1, x20
00000000005a5e14	bl	0x889688 ; symbol stub for: _memcpy
00000000005a5e18	str	x19, [x21, w23, uxtw #3]
00000000005a5e1c	str	x21, [x22, #0x8]
00000000005a5e20	cbz	x20, 0x5a5e68
00000000005a5e24	mov	x0, x20
00000000005a5e28	bl	0x889274 ; symbol stub for: __ZdaPv
00000000005a5e2c	ldr	w24, [x22]
00000000005a5e30	b	0x5a5e68
00000000005a5e34	mov	w8, #-0x10000
00000000005a5e38	str	w8, [x22]
00000000005a5e3c	mov	w0, #0x8
00000000005a5e40	bl	0x88928c ; symbol stub for: __Znam
00000000005a5e44	str	x19, [x0]
00000000005a5e48	str	x0, [x22, #0x8]
00000000005a5e4c	mov	w8, #-0xffff
00000000005a5e50	b	0x5a5e74
00000000005a5e54	mov	w0, #0x8
00000000005a5e58	bl	0x88928c ; symbol stub for: __Znam
00000000005a5e5c	str	x19, [x0]
00000000005a5e60	str	x0, [x22, #0x8]
00000000005a5e64	mov	w24, #-0x10000
00000000005a5e68	add	w8, w23, #0x1
00000000005a5e6c	and	w9, w24, #0xffff0000
00000000005a5e70	orr	w8, w9, w8
00000000005a5e74	str	w8, [x22]
00000000005a5e78	mov	w0, #0x0
00000000005a5e7c	ldp	x29, x30, [sp, #0x50]
00000000005a5e80	ldp	x20, x19, [sp, #0x40]
00000000005a5e84	ldp	x22, x21, [sp, #0x30]
00000000005a5e88	ldp	x24, x23, [sp, #0x20]
00000000005a5e8c	ldp	x26, x25, [sp, #0x10]
00000000005a5e90	ldp	x28, x27, [sp], #0x60
00000000005a5e94	ret
```

### `algNearestNeighborBitString::PerformInvertedScreenRecurse(algBitStringPoint*, algBinaryNode<algBitStringPoint*>*, unsigned int, std::__1::vector<algPoint*, std::__1::allocator<algPoint*>>&, unsigned int&)`

- **符号原名**：`__ZN27algNearestNeighborBitString28PerformInvertedScreenRecurseEP17algBitStringPointP13algBinaryNodeIS1_EjRNSt3__16vectorIP8algPointNS5_9allocatorIS8_EEEERj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：101 行

```asm
00000000005a65d8	stp	x28, x27, [sp, #-0x60]!
00000000005a65dc	stp	x26, x25, [sp, #0x10]
00000000005a65e0	stp	x24, x23, [sp, #0x20]
00000000005a65e4	stp	x22, x21, [sp, #0x30]
00000000005a65e8	stp	x20, x19, [sp, #0x40]
00000000005a65ec	stp	x29, x30, [sp, #0x50]
00000000005a65f0	add	x29, sp, #0x50
00000000005a65f4	mov	x19, x4
00000000005a65f8	mov	x20, x2
00000000005a65fc	ldr	w8, [x5]
00000000005a6600	add	w8, w8, #0x1
00000000005a6604	str	w8, [x5]
00000000005a6608	ldr	w8, [x2]
00000000005a660c	mov	w25, #-0x10001
00000000005a6610	cmp	w8, w25
00000000005a6614	b.hi	0x5a667c
00000000005a6618	mov	x21, x5
00000000005a661c	mov	x22, x3
00000000005a6620	mov	x23, x1
00000000005a6624	mov	x24, x0
00000000005a6628	ldr	x0, [x23, #0x8]
00000000005a662c	mov	x1, x22
00000000005a6630	bl	__ZNK5ccSet5IsMemEi
00000000005a6634	cbnz	w0, 0x5a6658
00000000005a6638	ldr	x2, [x20]
00000000005a663c	cbz	x2, 0x5a6658
00000000005a6640	add	w3, w22, #0x1
00000000005a6644	mov	x0, x24
00000000005a6648	mov	x1, x23
00000000005a664c	mov	x4, x19
00000000005a6650	mov	x5, x21
00000000005a6654	bl	__ZN27algNearestNeighborBitString28PerformInvertedScreenRecurseEP17algBitStringPointP13algBinaryNodeIS1_EjRNSt3__16vectorIP8algPointNS5_9allocatorIS8_EEEERj
00000000005a6658	ldr	x20, [x20, #0x8]
00000000005a665c	cbz	x20, 0x5a6748
00000000005a6660	add	w22, w22, #0x1
00000000005a6664	ldr	w8, [x21]
00000000005a6668	add	w8, w8, #0x1
00000000005a666c	str	w8, [x21]
00000000005a6670	ldr	w8, [x20]
00000000005a6674	cmp	w8, w25
00000000005a6678	b.ls	0x5a6628
00000000005a667c	ands	w22, w8, #0xffff
00000000005a6680	b.eq	0x5a6748
00000000005a6684	mov	x23, #0x0
00000000005a6688	add	x21, x19, #0x10
00000000005a668c	mov	x24, #0x7ffffffffffffff8
00000000005a6690	mov	x25, #0x1fffffffffffffff
00000000005a6694	ldr	x8, [x20, #0x8]
00000000005a6698	ldr	x26, [x8, x23, lsl #3]
00000000005a669c	ldp	x9, x8, [x19, #0x8]
00000000005a66a0	cmp	x9, x8
00000000005a66a4	b.hs	0x5a66b4
00000000005a66a8	str	x26, [x9], #0x8
00000000005a66ac	str	x9, [x19, #0x8]
00000000005a66b0	b	0x5a673c
00000000005a66b4	ldr	x10, [x19]
00000000005a66b8	sub	x9, x9, x10
00000000005a66bc	asr	x27, x9, #3
00000000005a66c0	add	x9, x27, #0x1
00000000005a66c4	lsr	x11, x9, #61
00000000005a66c8	cbnz	x11, 0x5a6764
00000000005a66cc	sub	x8, x8, x10
00000000005a66d0	asr	x10, x8, #2
00000000005a66d4	cmp	x10, x9
00000000005a66d8	csel	x9, x10, x9, hi
00000000005a66dc	cmp	x8, x24
00000000005a66e0	csel	x1, x9, x25, lo
00000000005a66e4	cbz	x1, 0x5a66f4
00000000005a66e8	mov	x0, x21
00000000005a66ec	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP8algPointEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000005a66f0	b	0x5a66f8
00000000005a66f4	mov	x0, #0x0
00000000005a66f8	add	x9, x0, x27, lsl #3
00000000005a66fc	mov	x10, x9
00000000005a6700	str	x26, [x10], #0x8
00000000005a6704	ldp	x11, x8, [x19]
00000000005a6708	cmp	x8, x11
00000000005a670c	b.eq	0x5a6724
00000000005a6710	ldr	x12, [x8, #-0x8]!
00000000005a6714	str	x12, [x9, #-0x8]!
00000000005a6718	cmp	x8, x11
00000000005a671c	b.ne	0x5a6710
00000000005a6720	ldr	x8, [x19]
00000000005a6724	add	x11, x0, x1, lsl #3
00000000005a6728	stp	x9, x10, [x19]
00000000005a672c	str	x11, [x19, #0x10]
00000000005a6730	cbz	x8, 0x5a673c
00000000005a6734	mov	x0, x8
00000000005a6738	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005a673c	add	x23, x23, #0x1
00000000005a6740	cmp	x23, x22
00000000005a6744	b.ne	0x5a6694
00000000005a6748	ldp	x29, x30, [sp, #0x50]
00000000005a674c	ldp	x20, x19, [sp, #0x40]
00000000005a6750	ldp	x22, x21, [sp, #0x30]
00000000005a6754	ldp	x24, x23, [sp, #0x20]
00000000005a6758	ldp	x26, x25, [sp, #0x10]
00000000005a675c	ldp	x28, x27, [sp], #0x60
00000000005a6760	ret
00000000005a6764	mov	x0, x19
00000000005a6768	bl	__ZNKSt3__16vectorIP8algPointNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
```

### `algNearestNeighborBitString::IsInTree(algBitStringPoint*)`

- **符号原名**：`__ZN27algNearestNeighborBitString8IsInTreeEP17algBitStringPoint`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：60 行

```asm
00000000005a64e8	stp	x24, x23, [sp, #-0x40]!
00000000005a64ec	stp	x22, x21, [sp, #0x10]
00000000005a64f0	stp	x20, x19, [sp, #0x20]
00000000005a64f4	stp	x29, x30, [sp, #0x30]
00000000005a64f8	add	x29, sp, #0x30
00000000005a64fc	ldr	x20, [x0, #0x18]
00000000005a6500	ldr	x19, [x1, #0x8]
00000000005a6504	mov	x0, x19
00000000005a6508	mov	w1, #-0x1
00000000005a650c	bl	__ZNK5ccSet7NextMemEi
00000000005a6510	cmn	w0, #0x1
00000000005a6514	b.eq	0x5a65ac
00000000005a6518	mov	x1, x0
00000000005a651c	mov	w22, #0x0
00000000005a6520	mov	w21, #-0x10001
00000000005a6524	cmp	w22, w1
00000000005a6528	b.ge	0x5a6554
00000000005a652c	sub	w8, w1, w22
00000000005a6530	ldr	w9, [x20]
00000000005a6534	cmp	w9, w21
00000000005a6538	b.hi	0x5a65c0
00000000005a653c	ldr	x20, [x20]
00000000005a6540	cbz	x20, 0x5a65c0
00000000005a6544	subs	w8, w8, #0x1
00000000005a6548	b.ne	0x5a6530
00000000005a654c	mov	x23, x1
00000000005a6550	b	0x5a6558
00000000005a6554	mov	x23, x22
00000000005a6558	ldr	w8, [x20]
00000000005a655c	cmp	w8, w21
00000000005a6560	b.hi	0x5a65c0
00000000005a6564	ldr	x20, [x20, #0x8]
00000000005a6568	cbz	x20, 0x5a65c0
00000000005a656c	add	w22, w23, #0x1
00000000005a6570	mov	x0, x19
00000000005a6574	bl	__ZNK5ccSet7NextMemEi
00000000005a6578	mov	x1, x0
00000000005a657c	cmn	w0, #0x1
00000000005a6580	b.ne	0x5a6524
00000000005a6584	cmn	w23, #0x2
00000000005a6588	b.gt	0x5a65ac
00000000005a658c	mov	w8, #-0x10001
00000000005a6590	ldr	w9, [x20]
00000000005a6594	cmp	w9, w8
00000000005a6598	b.hi	0x5a65c0
00000000005a659c	ldr	x20, [x20]
00000000005a65a0	cbz	x20, 0x5a65c0
00000000005a65a4	adds	w22, w22, #0x1
00000000005a65a8	b.lo	0x5a6590
00000000005a65ac	ldr	w8, [x20]
00000000005a65b0	mov	w9, #-0x10001
00000000005a65b4	cmp	w8, w9
00000000005a65b8	cset	w0, hi
00000000005a65bc	b	0x5a65c4
00000000005a65c0	mov	w0, #0x0
00000000005a65c4	ldp	x29, x30, [sp, #0x30]
00000000005a65c8	ldp	x20, x19, [sp, #0x20]
00000000005a65cc	ldp	x22, x21, [sp, #0x10]
00000000005a65d0	ldp	x24, x23, [sp], #0x40
00000000005a65d4	ret
```

### `algNearestNeighborBitString::~algNearestNeighborBitString()`

- **符号原名**：`__ZN27algNearestNeighborBitStringD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
00000000005a8f94	stp	x20, x19, [sp, #-0x20]!
00000000005a8f98	stp	x29, x30, [sp, #0x10]
00000000005a8f9c	add	x29, sp, #0x10
00000000005a8fa0	mov	x19, x0
00000000005a8fa4	adrp	x8, 1060 ; 0x9cc000
00000000005a8fa8	add	x8, x8, #0xc90
00000000005a8fac	str	x8, [x0]
00000000005a8fb0	ldr	x0, [x0, #0x68]
00000000005a8fb4	cbz	x0, 0x5a8fc0
00000000005a8fb8	str	x0, [x19, #0x70]
00000000005a8fbc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005a8fc0	ldr	x0, [x19, #0x50]
00000000005a8fc4	cbz	x0, 0x5a8fd0
00000000005a8fc8	str	x0, [x19, #0x58]
00000000005a8fcc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005a8fd0	ldr	x0, [x19, #0x38]
00000000005a8fd4	cbz	x0, 0x5a8fe0
00000000005a8fd8	str	x0, [x19, #0x40]
00000000005a8fdc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005a8fe0	ldr	x0, [x19, #0x20]
00000000005a8fe4	cbz	x0, 0x5a8ff0
00000000005a8fe8	str	x0, [x19, #0x28]
00000000005a8fec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005a8ff0	mov	x0, x19
00000000005a8ff4	ldp	x29, x30, [sp, #0x10]
00000000005a8ff8	ldp	x20, x19, [sp], #0x20
00000000005a8ffc	ret
```

### `algNearestNeighborBitString::AnalyzeBitStringQuery(algBitStringPoint*)`

- **符号原名**：`__ZN27algNearestNeighborBitString21AnalyzeBitStringQueryEP17algBitStringPoint`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
00000000005a5eb0	stp	x22, x21, [sp, #-0x30]!
00000000005a5eb4	stp	x20, x19, [sp, #0x10]
00000000005a5eb8	stp	x29, x30, [sp, #0x20]
00000000005a5ebc	add	x29, sp, #0x20
00000000005a5ec0	ldr	w8, [x0, #0x8]
00000000005a5ec4	subs	w20, w8, #0x1
00000000005a5ec8	b.mi	0x5a5f00
00000000005a5ecc	mov	x19, x0
00000000005a5ed0	mov	w22, #0x0
00000000005a5ed4	ldr	x21, [x1, #0x8]
00000000005a5ed8	ldr	x8, [x19, #0x68]
00000000005a5edc	str	w22, [x8, w20, uxtw #2]
00000000005a5ee0	mov	x0, x21
00000000005a5ee4	mov	x1, x20
00000000005a5ee8	bl	__ZNK5ccSet5IsMemEi
00000000005a5eec	add	w22, w22, w0
00000000005a5ef0	ldr	x8, [x19, #0x50]
00000000005a5ef4	str	w0, [x8, w20, uxtw #2]
00000000005a5ef8	subs	w20, w20, #0x1
00000000005a5efc	b.pl	0x5a5ed8
00000000005a5f00	ldp	x29, x30, [sp, #0x20]
00000000005a5f04	ldp	x20, x19, [sp, #0x10]
00000000005a5f08	ldp	x22, x21, [sp], #0x30
00000000005a5f0c	ret
```

### `algNearestNeighborBitString::PerformInvertedScreen(algPoint*, std::__1::vector<algPoint*, std::__1::allocator<algPoint*>>&, unsigned int&)`

- **符号原名**：`__ZN27algNearestNeighborBitString21PerformInvertedScreenEP8algPointRNSt3__16vectorIS1_NS2_9allocatorIS1_EEEERj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
00000000005a676c	stp	x20, x19, [sp, #-0x20]!
00000000005a6770	stp	x29, x30, [sp, #0x10]
00000000005a6774	add	x29, sp, #0x10
00000000005a6778	mov	x19, x2
00000000005a677c	ldr	x8, [x2]
00000000005a6780	str	x8, [x2, #0x8]
00000000005a6784	str	wzr, [x3]
00000000005a6788	ldr	x2, [x0, #0x18]
00000000005a678c	cbz	x2, 0x5a67a8
00000000005a6790	mov	x5, x3
00000000005a6794	mov	w3, #0x0
00000000005a6798	mov	x4, x19
00000000005a679c	bl	__ZN27algNearestNeighborBitString28PerformInvertedScreenRecurseEP17algBitStringPointP13algBinaryNodeIS1_EjRNSt3__16vectorIP8algPointNS5_9allocatorIS8_EEEERj
00000000005a67a0	ldp	x8, x9, [x19]
00000000005a67a4	b	0x5a67ac
00000000005a67a8	mov	x9, x8
00000000005a67ac	sub	x8, x9, x8
00000000005a67b0	lsr	x0, x8, #3
00000000005a67b4	ldp	x29, x30, [sp, #0x10]
00000000005a67b8	ldp	x20, x19, [sp], #0x20
00000000005a67bc	ret
```

### `algNearestNeighborBitString::~algNearestNeighborBitString()`

- **符号原名**：`__ZN27algNearestNeighborBitStringD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000005a8cc8	stp	x29, x30, [sp, #-0x10]!
00000000005a8ccc	mov	x29, sp
00000000005a8cd0	bl	__ZN27algNearestNeighborBitStringD2Ev
00000000005a8cd4	ldp	x29, x30, [sp], #0x10
00000000005a8cd8	b	0x889280 ; symbol stub for: __ZdlPv
```

