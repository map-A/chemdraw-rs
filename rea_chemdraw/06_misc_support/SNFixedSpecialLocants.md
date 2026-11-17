# 类反汇编规范：`SNFixedSpecialLocants`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：9

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNFixedSpecialLocants::~SNFixedSpecialLocants()` | 1 | Trivial/Inline |
| `SNFixedSpecialLocants::~SNFixedSpecialLocants()` | 23 | Medium |
| `SNFixedSpecialLocants::~SNFixedSpecialLocants()` | 5 | Medium |
| `SNFixedSpecialLocants::GetNumberedAtoms()` | 2 | Trivial/Inline |
| `SNFixedSpecialLocants::GetChain()` | 2 | Trivial/Inline |
| `SNFixedSpecialLocants::GetFixedAtomLocants()` | 2 | Trivial/Inline |
| `SNFixedSpecialLocants::GetFixedBondLocants()` | 2 | Trivial/Inline |
| `SNFixedSpecialLocants::SNFixedSpecialLocants(std::__1::map<int, SNLocant, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, SNLocant>>> const&, std::__1::map<int, SNLocant, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, SNLocant>>> const*, std::__1::vector<int, std::__1::allocator<int>> const*)` | 185 | Complex |
| `SNFixedSpecialLocants::SNFixedSpecialLocants(std::__1::map<int, SNLocant, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, SNLocant>>> const&, std::__1::map<int, SNLocant, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, SNLocant>>> const*, std::__1::vector<int, std::__1::allocator<int>> const*)` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNFixedSpecialLocants::SNFixedSpecialLocants(std::__1::map<int, SNLocant, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, SNLocant>>> const&, std::__1::map<int, SNLocant, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, SNLocant>>> const*, std::__1::vector<int, std::__1::allocator<int>> const*)`

- **符号原名**：`__ZN21SNFixedSpecialLocantsC2ERKNSt3__13mapIi8SNLocantNS0_4lessIiEENS0_9allocatorINS0_4pairIKiS2_EEEEEEPSB_PKNS0_6vectorIiNS5_IiEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：185 行

```asm
00000000002237a8	sub	sp, sp, #0x90
00000000002237ac	stp	x28, x27, [sp, #0x30]
00000000002237b0	stp	x26, x25, [sp, #0x40]
00000000002237b4	stp	x24, x23, [sp, #0x50]
00000000002237b8	stp	x22, x21, [sp, #0x60]
00000000002237bc	stp	x20, x19, [sp, #0x70]
00000000002237c0	stp	x29, x30, [sp, #0x80]
00000000002237c4	add	x29, sp, #0x80
00000000002237c8	mov	x25, x3
00000000002237cc	mov	x26, x2
00000000002237d0	mov	x24, x1
00000000002237d4	mov	x19, x0
00000000002237d8	adrp	x8, 1951 ; 0x9c2000
00000000002237dc	add	x8, x8, #0x8d0
00000000002237e0	add	x8, x8, #0x10
00000000002237e4	mov	x20, x0
00000000002237e8	str	x8, [x20], #0x8
00000000002237ec	mov	x0, x20
00000000002237f0	mov	w1, #-0x1
00000000002237f4	bl	__ZN5ccSetC1Ei
00000000002237f8	mov	x21, x19
00000000002237fc	stp	xzr, xzr, [x21, #0x60]!
0000000000223800	str	xzr, [x21, #0x10]
0000000000223804	add	x22, x21, #0x18
0000000000223808	mov	x0, x22
000000000022380c	mov	x1, x24
0000000000223810	bl	__ZNSt3__13mapIi8SNLocantNS_4lessIiEENS_9allocatorINS_4pairIKiS1_EEEEEC2B8ue170006ERKS9_
0000000000223814	mov	x8, x19
0000000000223818	str	xzr, [x8, #0x98]!
000000000022381c	mov	x23, x19
0000000000223820	str	x8, [x23, #0x90]!
0000000000223824	str	xzr, [x23, #0x10]
0000000000223828	cbz	x26, 0x223844
000000000022382c	cmp	x23, x26
0000000000223830	b.eq	0x223844
0000000000223834	ldr	x1, [x26], #0x8
0000000000223838	mov	x0, x23
000000000022383c	mov	x2, x26
0000000000223840	bl	__ZNSt3__16__treeINS_12__value_typeIi8SNLocantEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE14__assign_multiINS_21__tree_const_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEEEvT_SI_
0000000000223844	cbz	x25, 0x223860
0000000000223848	ldp	x1, x2, [x25]
000000000022384c	sub	x8, x2, x1
0000000000223850	asr	x3, x8, #2
0000000000223854	mov	x0, x21
0000000000223858	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006INS_11__wrap_iterIPKiEES8_EEvT_T0_l
000000000022385c	b	0x2239fc
0000000000223860	add	x8, sp, #0x8
0000000000223864	add	x26, x8, #0x8
0000000000223868	stp	xzr, xzr, [sp, #0x10]
000000000022386c	str	x26, [sp, #0x8]
0000000000223870	ldr	x27, [x24], #0x8
0000000000223874	cmp	x27, x24
0000000000223878	b.eq	0x2239e8
000000000022387c	adrp	x25, 1921 ; 0x9a4000
0000000000223880	ldr	x25, [x25, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000223884	ldr	w28, [x27, #0x20]
0000000000223888	add	x1, x27, #0x28
000000000022388c	str	x1, [sp, #0x28]
0000000000223890	add	x0, sp, #0x8
0000000000223894	add	x3, sp, #0x28
0000000000223898	add	x4, sp, #0x20
000000000022389c	mov	x2, x25
00000000002238a0	bl	__ZNSt3__16__treeINS_12__value_typeI8SNLocantiEENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
00000000002238a4	str	w28, [x0, #0x78]
00000000002238a8	ldr	x9, [x27, #0x8]
00000000002238ac	cbz	x9, 0x2238c0
00000000002238b0	mov	x8, x9
00000000002238b4	ldr	x9, [x9]
00000000002238b8	cbnz	x9, 0x2238b0
00000000002238bc	b	0x2238d4
00000000002238c0	ldr	x8, [x27, #0x10]
00000000002238c4	ldr	x9, [x8]
00000000002238c8	cmp	x9, x27
00000000002238cc	mov	x27, x8
00000000002238d0	b.ne	0x2238c0
00000000002238d4	mov	x27, x8
00000000002238d8	cmp	x8, x24
00000000002238dc	b.ne	0x223884
00000000002238e0	ldr	x28, [sp, #0x8]
00000000002238e4	ldr	x8, [x19, #0x60]
00000000002238e8	str	x8, [x19, #0x68]
00000000002238ec	cmp	x28, x26
00000000002238f0	b.eq	0x2239f0
00000000002238f4	add	x24, x19, #0x70
00000000002238f8	mov	x27, #0x3fffffffffffffff
00000000002238fc	ldr	w1, [x28, #0x78]
0000000000223900	mov	x0, x20
0000000000223904	mov	w2, #0x1
0000000000223908	bl	__ZN5ccSet6SetMemEib
000000000022390c	ldp	x9, x8, [x19, #0x68]
0000000000223910	cmp	x9, x8
0000000000223914	b.eq	0x223928
0000000000223918	ldr	w8, [x28, #0x78]
000000000022391c	str	w8, [x9], #0x4
0000000000223920	str	x9, [x19, #0x68]
0000000000223924	b	0x2239ac
0000000000223928	ldr	x0, [x21]
000000000022392c	sub	x8, x9, x0
0000000000223930	asr	x25, x8, #2
0000000000223934	add	x10, x25, #0x1
0000000000223938	lsr	x11, x10, #62
000000000022393c	cbnz	x11, 0x223a20
0000000000223940	asr	x11, x8, #1
0000000000223944	cmp	x11, x10
0000000000223948	csel	x10, x11, x10, hi
000000000022394c	mov	x11, #0x7ffffffffffffffc
0000000000223950	cmp	x8, x11
0000000000223954	csel	x1, x10, x27, lo
0000000000223958	cbz	x1, 0x223970
000000000022395c	mov	x0, x24
0000000000223960	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000223964	mov	x8, x0
0000000000223968	ldp	x0, x9, [x19, #0x60]
000000000022396c	b	0x223974
0000000000223970	mov	x8, #0x0
0000000000223974	add	x10, x8, x25, lsl #2
0000000000223978	ldr	w12, [x28, #0x78]
000000000022397c	mov	x11, x10
0000000000223980	str	w12, [x11], #0x4
0000000000223984	cmp	x9, x0
0000000000223988	b.eq	0x223998
000000000022398c	ldr	w12, [x9, #-0x4]!
0000000000223990	str	w12, [x10, #-0x4]!
0000000000223994	b	0x223984
0000000000223998	add	x8, x8, x1, lsl #2
000000000022399c	stp	x10, x11, [x19, #0x60]
00000000002239a0	str	x8, [x19, #0x70]
00000000002239a4	cbz	x0, 0x2239ac
00000000002239a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002239ac	ldr	x9, [x28, #0x8]
00000000002239b0	cbz	x9, 0x2239c4
00000000002239b4	mov	x8, x9
00000000002239b8	ldr	x9, [x9]
00000000002239bc	cbnz	x9, 0x2239b4
00000000002239c0	b	0x2239d8
00000000002239c4	ldr	x8, [x28, #0x10]
00000000002239c8	ldr	x9, [x8]
00000000002239cc	cmp	x9, x28
00000000002239d0	mov	x28, x8
00000000002239d4	b.ne	0x2239c4
00000000002239d8	mov	x28, x8
00000000002239dc	cmp	x8, x26
00000000002239e0	b.ne	0x2238fc
00000000002239e4	b	0x2239f0
00000000002239e8	ldr	x8, [x19, #0x60]
00000000002239ec	str	x8, [x19, #0x68]
00000000002239f0	ldr	x1, [sp, #0x10]
00000000002239f4	add	x0, sp, #0x8
00000000002239f8	bl	__ZNSt3__16__treeINS_12__value_typeI8SNLocantiEENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000002239fc	mov	x0, x19
0000000000223a00	ldp	x29, x30, [sp, #0x80]
0000000000223a04	ldp	x20, x19, [sp, #0x70]
0000000000223a08	ldp	x22, x21, [sp, #0x60]
0000000000223a0c	ldp	x24, x23, [sp, #0x50]
0000000000223a10	ldp	x26, x25, [sp, #0x40]
0000000000223a14	ldp	x28, x27, [sp, #0x30]
0000000000223a18	add	sp, sp, #0x90
0000000000223a1c	ret
0000000000223a20	mov	x0, x21
0000000000223a24	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
0000000000223a28	brk	#0x1
0000000000223a2c	mov	x24, x0
0000000000223a30	b	0x223a6c
0000000000223a34	mov	x24, x0
0000000000223a38	b	0x223a54
0000000000223a3c	b	0x223a44
0000000000223a40	b	0x223a44
0000000000223a44	mov	x24, x0
0000000000223a48	ldr	x1, [sp, #0x10]
0000000000223a4c	add	x0, sp, #0x8
0000000000223a50	bl	__ZNSt3__16__treeINS_12__value_typeI8SNLocantiEENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000223a54	ldr	x1, [x19, #0x98]
0000000000223a58	mov	x0, x23
0000000000223a5c	bl	__ZNSt3__16__treeINS_12__value_typeIi8SNLocantEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000223a60	ldr	x1, [x19, #0x80]
0000000000223a64	mov	x0, x22
0000000000223a68	bl	__ZNSt3__16__treeINS_12__value_typeIi8SNLocantEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000223a6c	ldr	x0, [x21]
0000000000223a70	cbz	x0, 0x223a7c
0000000000223a74	str	x0, [x19, #0x68]
0000000000223a78	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000223a7c	mov	x0, x20
0000000000223a80	bl	__ZN5ccSetD1Ev
0000000000223a84	mov	x0, x24
0000000000223a88	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNFixedSpecialLocants::~SNFixedSpecialLocants()`

- **符号原名**：`__ZN21SNFixedSpecialLocantsD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
00000000001d0f9c	stp	x20, x19, [sp, #-0x20]!
00000000001d0fa0	stp	x29, x30, [sp, #0x10]
00000000001d0fa4	add	x29, sp, #0x10
00000000001d0fa8	mov	x19, x0
00000000001d0fac	adrp	x8, 2034 ; 0x9c2000
00000000001d0fb0	add	x8, x8, #0x8d0
00000000001d0fb4	add	x8, x8, #0x10
00000000001d0fb8	str	x8, [x0], #0x90
00000000001d0fbc	ldr	x1, [x19, #0x98]
00000000001d0fc0	bl	__ZNSt3__16__treeINS_12__value_typeIi8SNLocantEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000001d0fc4	add	x0, x19, #0x78
00000000001d0fc8	ldr	x1, [x19, #0x80]
00000000001d0fcc	bl	__ZNSt3__16__treeINS_12__value_typeIi8SNLocantEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000001d0fd0	ldr	x0, [x19, #0x60]
00000000001d0fd4	cbz	x0, 0x1d0fe0
00000000001d0fd8	str	x0, [x19, #0x68]
00000000001d0fdc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001d0fe0	add	x0, x19, #0x8
00000000001d0fe4	bl	__ZN5ccSetD1Ev
00000000001d0fe8	mov	x0, x19
00000000001d0fec	ldp	x29, x30, [sp, #0x10]
00000000001d0ff0	ldp	x20, x19, [sp], #0x20
00000000001d0ff4	ret
```

### `SNFixedSpecialLocants::~SNFixedSpecialLocants()`

- **符号原名**：`__ZN21SNFixedSpecialLocantsD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000001d0ff8	stp	x29, x30, [sp, #-0x10]!
00000000001d0ffc	mov	x29, sp
00000000001d1000	bl	__ZN21SNFixedSpecialLocantsD2Ev
00000000001d1004	ldp	x29, x30, [sp], #0x10
00000000001d1008	b	0x889280 ; symbol stub for: __ZdlPv
```

