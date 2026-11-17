# 类反汇编规范：`CommandStash`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：20

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CommandStash::Instance()` | 36 | Complex |
| `CommandStash::CommandStash()` | 1 | Trivial/Inline |
| `CommandStash::~CommandStash()` | 1 | Trivial/Inline |
| `CommandStash::CommandStash()` | 78 | Complex |
| `CommandStash::~CommandStash()` | 39 | Complex |
| `CommandStash::Remove(unsigned int)` | 98 | Complex |
| `CommandStash::~CommandStash()` | 5 | Medium |
| `CommandStash::GetHandler(unsigned int) const` | 19 | Medium |
| `CommandStash::GetName(unsigned int) const` | 34 | Complex |
| `CommandStash::Add(EnableStatus (*)(EnableVisitor*))` | 88 | Complex |
| `CommandStash::Add(unsigned int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CommandHandler*)` | 53 | Complex |
| `CommandStash::Add(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, DynamicHandlerFactory*)` | 17 | Medium |
| `CommandStash::GetFactory(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 15 | Medium |
| `CommandStash::GetEnableIndexForCallback(EnableStatus (*)(EnableVisitor*)) const` | 19 | Medium |
| `CommandStash::GetCommandID(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 15 | Medium |
| `CommandStash::GetNthCommand(unsigned int) const` | 29 | Medium |
| `CommandStash::GetEnableIndexForComand(unsigned int) const` | 38 | Complex |
| `CommandStash::GetNthEnableCallback(int) const` | 10 | Medium |
| `CommandStash::DispatchCommand(unsigned int, DocumentMac&)` | 22 | Medium |
| `CommandStash::DispatchCommand(unsigned int, CdSelection const&)` | 22 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CommandStash::Remove(unsigned int)`

- **符号原名**：`__ZN12CommandStash6RemoveEj`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：98 行

```asm
00000000004b2140	sub	sp, sp, #0x50
00000000004b2144	stp	x22, x21, [sp, #0x20]
00000000004b2148	stp	x20, x19, [sp, #0x30]
00000000004b214c	stp	x29, x30, [sp, #0x40]
00000000004b2150	add	x29, sp, #0x40
00000000004b2154	mov	x8, x0
00000000004b2158	ldr	x9, [x8, #0x10]!
00000000004b215c	cbz	x9, 0x4b2294
00000000004b2160	mov	x19, x1
00000000004b2164	mov	x20, x0
00000000004b2168	mov	x10, x8
00000000004b216c	mov	x11, x9
00000000004b2170	ldr	w12, [x11, #0x20]
00000000004b2174	add	x13, x11, #0x8
00000000004b2178	cmp	w12, w19
00000000004b217c	csel	x12, x13, x11, lo
00000000004b2180	csel	x10, x10, x11, lo
00000000004b2184	ldr	x11, [x12]
00000000004b2188	cbnz	x11, 0x4b2170
00000000004b218c	cmp	x10, x8
00000000004b2190	b.eq	0x4b2294
00000000004b2194	ldr	w11, [x10, #0x20]
00000000004b2198	cmp	w11, w19
00000000004b219c	b.hi	0x4b2294
00000000004b21a0	ldr	x21, [x10, #0x28]
00000000004b21a4	cbz	x21, 0x4b2294
00000000004b21a8	add	x0, x20, #0x8
00000000004b21ac	mov	x22, x8
00000000004b21b0	ldr	w10, [x9, #0x20]
00000000004b21b4	add	x11, x9, #0x8
00000000004b21b8	cmp	w10, w19
00000000004b21bc	csel	x10, x11, x9, lo
00000000004b21c0	csel	x22, x22, x9, lo
00000000004b21c4	ldr	x9, [x10]
00000000004b21c8	cbnz	x9, 0x4b21b0
00000000004b21cc	cmp	x22, x8
00000000004b21d0	b.eq	0x4b21f0
00000000004b21d4	ldr	w8, [x22, #0x20]
00000000004b21d8	cmp	w8, w19
00000000004b21dc	b.hi	0x4b21f0
00000000004b21e0	mov	x1, x22
00000000004b21e4	bl	__ZNSt3__16__treeINS_12__value_typeIjP14CommandHandlerEENS_19__map_value_compareIjS4_NS_4lessIjEELb1EEENS_9allocatorIS4_EEE21__remove_node_pointerEPNS_11__tree_nodeIS4_PvEE
00000000004b21e8	mov	x0, x22
00000000004b21ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004b21f0	add	x8, sp, #0x8
00000000004b21f4	mov	x0, x20
00000000004b21f8	mov	x1, x19
00000000004b21fc	bl	__ZNK12CommandStash7GetNameEj
00000000004b2200	add	x22, x20, #0x20
00000000004b2204	add	x1, sp, #0x8
00000000004b2208	mov	x0, x22
00000000004b220c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEjEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
00000000004b2210	mov	x1, x0
00000000004b2214	add	x8, x20, #0x28
00000000004b2218	cmp	x8, x1
00000000004b221c	b.eq	0x4b2228
00000000004b2220	mov	x0, x22
00000000004b2224	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEjEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE5eraseENS_21__tree_const_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEE
00000000004b2228	ldr	x8, [x20, #0x40]!
00000000004b222c	cbz	x8, 0x4b226c
00000000004b2230	sub	x0, x20, #0x8
00000000004b2234	mov	x1, x20
00000000004b2238	ldr	w9, [x8, #0x20]
00000000004b223c	add	x10, x8, #0x8
00000000004b2240	cmp	w9, w19
00000000004b2244	csel	x9, x10, x8, lo
00000000004b2248	csel	x1, x1, x8, lo
00000000004b224c	ldr	x8, [x9]
00000000004b2250	cbnz	x8, 0x4b2238
00000000004b2254	cmp	x1, x20
00000000004b2258	b.eq	0x4b226c
00000000004b225c	ldr	w8, [x1, #0x20]
00000000004b2260	cmp	w8, w19
00000000004b2264	b.hi	0x4b226c
00000000004b2268	bl	__ZNSt3__16__treeINS_12__value_typeIjNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIjS8_NS_4lessIjEELb1EEENS5_IS8_EEE5eraseENS_21__tree_const_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEE
00000000004b226c	ldrb	w8, [x21, #0x38]
00000000004b2270	cbz	w8, 0x4b2284
00000000004b2274	ldr	x8, [x21]
00000000004b2278	ldr	x8, [x8, #0x8]
00000000004b227c	mov	x0, x21
00000000004b2280	blr	x8
00000000004b2284	ldrsb	w8, [sp, #0x1f]
00000000004b2288	tbz	w8, #0x1f, 0x4b2294
00000000004b228c	ldr	x0, [sp, #0x8]
00000000004b2290	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004b2294	ldp	x29, x30, [sp, #0x40]
00000000004b2298	ldp	x20, x19, [sp, #0x30]
00000000004b229c	ldp	x22, x21, [sp, #0x20]
00000000004b22a0	add	sp, sp, #0x50
00000000004b22a4	ret
00000000004b22a8	b	0x4b22ac
00000000004b22ac	mov	x19, x0
00000000004b22b0	ldrsb	w8, [sp, #0x1f]
00000000004b22b4	tbz	w8, #0x1f, 0x4b22c0
00000000004b22b8	ldr	x0, [sp, #0x8]
00000000004b22bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004b22c0	mov	x0, x19
00000000004b22c4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CommandStash::Add(EnableStatus (*)(EnableVisitor*))`

- **符号原名**：`__ZN12CommandStash3AddEPF12EnableStatusP13EnableVisitorE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：88 行

```asm
00000000004b23b0	sub	sp, sp, #0x50
00000000004b23b4	stp	x22, x21, [sp, #0x20]
00000000004b23b8	stp	x20, x19, [sp, #0x30]
00000000004b23bc	stp	x29, x30, [sp, #0x40]
00000000004b23c0	add	x29, sp, #0x40
00000000004b23c4	mov	x19, x0
00000000004b23c8	str	x1, [sp, #0x8]
00000000004b23cc	mov	x8, x0
00000000004b23d0	ldr	x10, [x8, #0x58]!
00000000004b23d4	cbz	x10, 0x4b240c
00000000004b23d8	mov	x9, x8
00000000004b23dc	ldr	x11, [x10, #0x20]
00000000004b23e0	add	x12, x10, #0x8
00000000004b23e4	cmp	x11, x1
00000000004b23e8	csel	x11, x12, x10, lo
00000000004b23ec	csel	x9, x9, x10, lo
00000000004b23f0	ldr	x10, [x11]
00000000004b23f4	cbnz	x10, 0x4b23dc
00000000004b23f8	cmp	x9, x8
00000000004b23fc	b.eq	0x4b240c
00000000004b2400	ldr	x9, [x9, #0x20]
00000000004b2404	cmp	x9, x1
00000000004b2408	b.ls	0x4b24f4
00000000004b240c	mov	x20, x19
00000000004b2410	ldr	x9, [x20, #0x68]!
00000000004b2414	sub	x0, x8, #0x8
00000000004b2418	ldr	x8, [x19, #0x70]
00000000004b241c	sub	x8, x8, x9
00000000004b2420	lsr	x21, x8, #3
00000000004b2424	add	x8, sp, #0x8
00000000004b2428	str	x8, [sp, #0x18]
00000000004b242c	adrp	x2, 456 ; 0x67a000
00000000004b2430	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004b2434	add	x1, sp, #0x8
00000000004b2438	add	x3, sp, #0x18
00000000004b243c	add	x4, sp, #0x10
00000000004b2440	bl	__ZNSt3__16__treeINS_12__value_typeIPF12EnableStatusP13EnableVisitorEiEENS_19__map_value_compareIS6_S7_NS_4lessIS6_EELb1EEENS_9allocatorIS7_EEE25__emplace_unique_key_argsIS6_JRKNS_21piecewise_construct_tENS_5tupleIJRKS6_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS7_PNS_11__tree_nodeIS7_PvEElEEbEERKT_DpOT0_
00000000004b2444	str	w21, [x0, #0x28]
00000000004b2448	ldr	x8, [x19, #0x70]
00000000004b244c	mov	x0, x19
00000000004b2450	ldr	x9, [x0, #0x78]!
00000000004b2454	cmp	x8, x9
00000000004b2458	b.eq	0x4b246c
00000000004b245c	ldr	x9, [sp, #0x8]
00000000004b2460	str	x9, [x8], #0x8
00000000004b2464	str	x8, [x19, #0x70]
00000000004b2468	b	0x4b24f4
00000000004b246c	ldr	x9, [x20]
00000000004b2470	sub	x8, x8, x9
00000000004b2474	asr	x21, x8, #3
00000000004b2478	add	x9, x21, #0x1
00000000004b247c	lsr	x10, x9, #61
00000000004b2480	cbnz	x10, 0x4b2508
00000000004b2484	asr	x10, x8, #2
00000000004b2488	cmp	x10, x9
00000000004b248c	csel	x9, x10, x9, hi
00000000004b2490	mov	x10, #0x7ffffffffffffff8
00000000004b2494	mov	x11, #0x1fffffffffffffff
00000000004b2498	cmp	x8, x10
00000000004b249c	csel	x1, x9, x11, lo
00000000004b24a0	cbz	x1, 0x4b24ac
00000000004b24a4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPF12EnableStatusP13EnableVisitorEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
00000000004b24a8	b	0x4b24b0
00000000004b24ac	mov	x0, #0x0
00000000004b24b0	add	x9, x0, x21, lsl #3
00000000004b24b4	add	x8, x0, x1, lsl #3
00000000004b24b8	ldr	x11, [sp, #0x8]
00000000004b24bc	mov	x10, x9
00000000004b24c0	str	x11, [x10], #0x8
00000000004b24c4	ldp	x11, x0, [x19, #0x68]
00000000004b24c8	cmp	x0, x11
00000000004b24cc	b.eq	0x4b24e4
00000000004b24d0	ldr	x12, [x0, #-0x8]!
00000000004b24d4	str	x12, [x9, #-0x8]!
00000000004b24d8	cmp	x0, x11
00000000004b24dc	b.ne	0x4b24d0
00000000004b24e0	ldr	x0, [x20]
00000000004b24e4	stp	x9, x10, [x19, #0x68]
00000000004b24e8	str	x8, [x19, #0x78]
00000000004b24ec	cbz	x0, 0x4b24f4
00000000004b24f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004b24f4	ldp	x29, x30, [sp, #0x40]
00000000004b24f8	ldp	x20, x19, [sp, #0x30]
00000000004b24fc	ldp	x22, x21, [sp, #0x20]
00000000004b2500	add	sp, sp, #0x50
00000000004b2504	ret
00000000004b2508	mov	x0, x20
00000000004b250c	bl	__ZNKSt3__16vectorIPF12EnableStatusP13EnableVisitorENS_9allocatorIS5_EEE20__throw_length_errorB8ue170006Ev
```

### `CommandStash::CommandStash()`

- **符号原名**：`__ZN12CommandStashC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：78 行

```asm
00000000004b1ed8	sub	sp, sp, #0x80
00000000004b1edc	stp	x28, x27, [sp, #0x20]
00000000004b1ee0	stp	x26, x25, [sp, #0x30]
00000000004b1ee4	stp	x24, x23, [sp, #0x40]
00000000004b1ee8	stp	x22, x21, [sp, #0x50]
00000000004b1eec	stp	x20, x19, [sp, #0x60]
00000000004b1ef0	stp	x29, x30, [sp, #0x70]
00000000004b1ef4	add	x29, sp, #0x70
00000000004b1ef8	mov	x21, x0
00000000004b1efc	adrp	x8, 507 ; 0x6ac000
00000000004b1f00	add	x8, x8, #0xd88
00000000004b1f04	str	x8, [x0]
00000000004b1f08	mov	x27, x0
00000000004b1f0c	str	xzr, [x27, #0x10]!
00000000004b1f10	mov	x8, x0
00000000004b1f14	str	x27, [x8, #0x8]!
00000000004b1f18	str	x8, [sp, #0x18]
00000000004b1f1c	str	xzr, [x0, #0x18]
00000000004b1f20	mov	x23, x0
00000000004b1f24	str	xzr, [x23, #0x28]!
00000000004b1f28	mov	x8, x0
00000000004b1f2c	str	x23, [x8, #0x20]!
00000000004b1f30	str	x8, [sp, #0x10]
00000000004b1f34	mov	x28, x0
00000000004b1f38	str	xzr, [x28, #0x40]!
00000000004b1f3c	str	xzr, [x0, #0x30]
00000000004b1f40	mov	x22, x0
00000000004b1f44	str	x28, [x22, #0x38]!
00000000004b1f48	str	xzr, [x0, #0x48]
00000000004b1f4c	mov	x19, x0
00000000004b1f50	str	xzr, [x19, #0x58]!
00000000004b1f54	mov	x26, x0
00000000004b1f58	str	x19, [x26, #0x50]!
00000000004b1f5c	str	xzr, [x0, #0x60]
00000000004b1f60	mov	x24, x0
00000000004b1f64	str	xzr, [x24, #0x68]!
00000000004b1f68	stp	xzr, xzr, [x0, #0x70]
00000000004b1f6c	str	xzr, [x0, #0x90]
00000000004b1f70	mov	x20, x0
00000000004b1f74	str	xzr, [x20, #0x88]!
00000000004b1f78	mov	x25, x0
00000000004b1f7c	str	x20, [x25, #0x80]!
00000000004b1f80	mov	x0, x24
00000000004b1f84	mov	w1, #0x100
00000000004b1f88	bl	__ZNSt3__16vectorIPF12EnableStatusP13EnableVisitorENS_9allocatorIS5_EEE7reserveEm
00000000004b1f8c	mov	x0, x21
00000000004b1f90	ldp	x29, x30, [sp, #0x70]
00000000004b1f94	ldp	x20, x19, [sp, #0x60]
00000000004b1f98	ldp	x22, x21, [sp, #0x50]
00000000004b1f9c	ldp	x24, x23, [sp, #0x40]
00000000004b1fa0	ldp	x26, x25, [sp, #0x30]
00000000004b1fa4	ldp	x28, x27, [sp, #0x20]
00000000004b1fa8	add	sp, sp, #0x80
00000000004b1fac	ret
00000000004b1fb0	stp	x0, x27, [sp]
00000000004b1fb4	ldr	x27, [sp, #0x10]
00000000004b1fb8	ldr	x1, [x20]
00000000004b1fbc	mov	x0, x25
00000000004b1fc0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEP21DynamicHandlerFactoryEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
00000000004b1fc4	ldr	x0, [x24]
00000000004b1fc8	cbz	x0, 0x4b1fd4
00000000004b1fcc	str	x0, [x21, #0x70]
00000000004b1fd0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004b1fd4	ldr	x1, [x19]
00000000004b1fd8	mov	x0, x26
00000000004b1fdc	bl	__ZNSt3__16__treeINS_12__value_typeIPF12EnableStatusP13EnableVisitorEiEENS_19__map_value_compareIS6_S7_NS_4lessIS6_EELb1EEENS_9allocatorIS7_EEE7destroyEPNS_11__tree_nodeIS7_PvEE
00000000004b1fe0	ldr	x1, [x28]
00000000004b1fe4	mov	x0, x22
00000000004b1fe8	bl	__ZNSt3__16__treeINS_12__value_typeIjNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIjS8_NS_4lessIjEELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000004b1fec	ldr	x1, [x23]
00000000004b1ff0	mov	x0, x27
00000000004b1ff4	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEjEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000004b1ff8	ldr	x8, [sp, #0x8]
00000000004b1ffc	ldr	x1, [x8]
00000000004b2000	ldr	x0, [sp, #0x18]
00000000004b2004	bl	__ZNSt3__16__treeINS_12__value_typeIjP14CommandHandlerEENS_19__map_value_compareIjS4_NS_4lessIjEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004b2008	ldr	x0, [sp]
00000000004b200c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CommandStash::Add(unsigned int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CommandHandler*)`

- **符号原名**：`__ZN12CommandStash3AddEjRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEP14CommandHandler`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：53 行

```asm
00000000004b2510	sub	sp, sp, #0x60
00000000004b2514	stp	x24, x23, [sp, #0x20]
00000000004b2518	stp	x22, x21, [sp, #0x30]
00000000004b251c	stp	x20, x19, [sp, #0x40]
00000000004b2520	stp	x29, x30, [sp, #0x50]
00000000004b2524	add	x29, sp, #0x50
00000000004b2528	mov	x21, x3
00000000004b252c	mov	x19, x2
00000000004b2530	mov	x20, x0
00000000004b2534	str	w1, [sp, #0xc]
00000000004b2538	add	x0, x0, #0x8
00000000004b253c	add	x22, sp, #0xc
00000000004b2540	str	x22, [sp, #0x18]
00000000004b2544	adrp	x2, 456 ; 0x67a000
00000000004b2548	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004b254c	add	x1, sp, #0xc
00000000004b2550	add	x3, sp, #0x18
00000000004b2554	add	x4, sp, #0x10
00000000004b2558	bl	__ZNSt3__16__treeINS_12__value_typeIjP14CommandHandlerEENS_19__map_value_compareIjS4_NS_4lessIjEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIjJRKNS_21piecewise_construct_tENS_5tupleIJRKjEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000004b255c	str	x21, [x0, #0x28]
00000000004b2560	ldrb	w8, [x19, #0x17]
00000000004b2564	sxtb	w9, w8
00000000004b2568	ldr	x10, [x19, #0x8]
00000000004b256c	cmp	w9, #0x0
00000000004b2570	csel	x8, x10, x8, lt
00000000004b2574	cbz	x8, 0x4b25cc
00000000004b2578	ldr	w23, [sp, #0xc]
00000000004b257c	add	x0, x20, #0x20
00000000004b2580	str	x19, [sp, #0x18]
00000000004b2584	adrp	x21, 456 ; 0x67a000
00000000004b2588	ldr	x21, [x21, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004b258c	add	x3, sp, #0x18
00000000004b2590	add	x4, sp, #0x10
00000000004b2594	mov	x1, x19
00000000004b2598	mov	x2, x21
00000000004b259c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEjEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000004b25a0	str	w23, [x0, #0x38]
00000000004b25a4	add	x0, x20, #0x38
00000000004b25a8	str	x22, [sp, #0x18]
00000000004b25ac	add	x1, sp, #0xc
00000000004b25b0	add	x3, sp, #0x18
00000000004b25b4	add	x4, sp, #0x10
00000000004b25b8	mov	x2, x21
00000000004b25bc	bl	__ZNSt3__16__treeINS_12__value_typeIjNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIjS8_NS_4lessIjEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIjJRKNS_21piecewise_construct_tENS_5tupleIJRKjEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000004b25c0	add	x0, x0, #0x28
00000000004b25c4	mov	x1, x19
00000000004b25c8	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000004b25cc	ldp	x29, x30, [sp, #0x50]
00000000004b25d0	ldp	x20, x19, [sp, #0x40]
00000000004b25d4	ldp	x22, x21, [sp, #0x30]
00000000004b25d8	ldp	x24, x23, [sp, #0x20]
00000000004b25dc	add	sp, sp, #0x60
00000000004b25e0	ret
```

### `CommandStash::~CommandStash()`

- **符号原名**：`__ZN12CommandStashD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：39 行

```asm
00000000004b20a4	stp	x20, x19, [sp, #-0x20]!
00000000004b20a8	stp	x29, x30, [sp, #0x10]
00000000004b20ac	add	x29, sp, #0x10
00000000004b20b0	mov	x19, x0
00000000004b20b4	adrp	x8, 506 ; 0x6ac000
00000000004b20b8	add	x8, x8, #0xd88
00000000004b20bc	mov	x20, x0
00000000004b20c0	str	x8, [x20], #0x8
00000000004b20c4	ldr	x8, [x19, #0x18]
00000000004b20c8	cbz	x8, 0x4b20e0
00000000004b20cc	ldr	x8, [x19, #0x8]
00000000004b20d0	ldr	w1, [x8, #0x20]
00000000004b20d4	mov	x0, x19
00000000004b20d8	bl	__ZN12CommandStash6RemoveEj
00000000004b20dc	b	0x4b20c4
00000000004b20e0	add	x0, x19, #0x80
00000000004b20e4	ldr	x1, [x19, #0x88]
00000000004b20e8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEP21DynamicHandlerFactoryEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
00000000004b20ec	ldr	x0, [x19, #0x68]
00000000004b20f0	cbz	x0, 0x4b20fc
00000000004b20f4	str	x0, [x19, #0x70]
00000000004b20f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004b20fc	add	x0, x19, #0x50
00000000004b2100	ldr	x1, [x19, #0x58]
00000000004b2104	bl	__ZNSt3__16__treeINS_12__value_typeIPF12EnableStatusP13EnableVisitorEiEENS_19__map_value_compareIS6_S7_NS_4lessIS6_EELb1EEENS_9allocatorIS7_EEE7destroyEPNS_11__tree_nodeIS7_PvEE
00000000004b2108	add	x0, x19, #0x38
00000000004b210c	ldr	x1, [x19, #0x40]
00000000004b2110	bl	__ZNSt3__16__treeINS_12__value_typeIjNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIjS8_NS_4lessIjEELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000004b2114	add	x0, x19, #0x20
00000000004b2118	ldr	x1, [x19, #0x28]
00000000004b211c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEjEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000004b2120	ldr	x1, [x19, #0x10]
00000000004b2124	mov	x0, x20
00000000004b2128	bl	__ZNSt3__16__treeINS_12__value_typeIjP14CommandHandlerEENS_19__map_value_compareIjS4_NS_4lessIjEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004b212c	mov	x0, x19
00000000004b2130	ldp	x29, x30, [sp, #0x10]
00000000004b2134	ldp	x20, x19, [sp], #0x20
00000000004b2138	ret
00000000004b213c	bl	___clang_call_terminate
```

### `CommandStash::GetEnableIndexForComand(unsigned int) const`

- **符号原名**：`__ZNK12CommandStash23GetEnableIndexForComandEj`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：38 行

```asm
00000000004b2760	mov	x9, x0
00000000004b2764	ldr	x10, [x9, #0x10]!
00000000004b2768	cbz	x10, 0x4b27e8
00000000004b276c	mov	x8, x9
00000000004b2770	ldr	w11, [x10, #0x20]
00000000004b2774	add	x12, x10, #0x8
00000000004b2778	cmp	w11, w1
00000000004b277c	csel	x11, x12, x10, lo
00000000004b2780	csel	x8, x8, x10, lo
00000000004b2784	ldr	x10, [x11]
00000000004b2788	cbnz	x10, 0x4b2770
00000000004b278c	cmp	x8, x9
00000000004b2790	b.eq	0x4b27e8
00000000004b2794	ldr	w9, [x8, #0x20]
00000000004b2798	cmp	w9, w1
00000000004b279c	b.hi	0x4b27e8
00000000004b27a0	ldr	x8, [x8, #0x28]
00000000004b27a4	cbz	x8, 0x4b27e8
00000000004b27a8	ldr	x10, [x0, #0x58]!
00000000004b27ac	cbz	x10, 0x4b27e8
00000000004b27b0	ldr	x8, [x8, #0x8]
00000000004b27b4	mov	x9, x0
00000000004b27b8	ldr	x11, [x10, #0x20]
00000000004b27bc	add	x12, x10, #0x8
00000000004b27c0	cmp	x11, x8
00000000004b27c4	csel	x11, x12, x10, lo
00000000004b27c8	csel	x9, x9, x10, lo
00000000004b27cc	ldr	x10, [x11]
00000000004b27d0	cbnz	x10, 0x4b27b8
00000000004b27d4	cmp	x9, x0
00000000004b27d8	b.eq	0x4b27e8
00000000004b27dc	ldr	x10, [x9, #0x20]
00000000004b27e0	cmp	x8, x10
00000000004b27e4	b.hs	0x4b27f0
00000000004b27e8	mov	w0, #-0x1
00000000004b27ec	ret
00000000004b27f0	ldr	w0, [x9, #0x28]
00000000004b27f4	ret
```

### `CommandStash::Instance()`

- **符号原名**：`__ZN12CommandStash8InstanceEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
00000000004b1e40	stp	x20, x19, [sp, #-0x20]!
00000000004b1e44	stp	x29, x30, [sp, #0x10]
00000000004b1e48	add	x29, sp, #0x10
00000000004b1e4c	adrp	x8, 545 ; 0x6d2000
00000000004b1e50	add	x8, x8, #0xaa8
00000000004b1e54	ldaprb	w8, [x8]
00000000004b1e58	tbz	w8, #0x0, 0x4b1e70
00000000004b1e5c	adrp	x0, 545 ; 0x6d2000
00000000004b1e60	add	x0, x0, #0xa10
00000000004b1e64	ldp	x29, x30, [sp, #0x10]
00000000004b1e68	ldp	x20, x19, [sp], #0x20
00000000004b1e6c	ret
00000000004b1e70	adrp	x0, 545 ; 0x6d2000
00000000004b1e74	add	x0, x0, #0xaa8
00000000004b1e78	bl	0x575a34 ; symbol stub for: ___cxa_guard_acquire
00000000004b1e7c	cbz	w0, 0x4b1e5c
00000000004b1e80	adrp	x0, 545 ; 0x6d2000
00000000004b1e84	add	x0, x0, #0xa10
00000000004b1e88	bl	__ZN12CommandStashC2Ev
00000000004b1e8c	adrp	x0, 0 ; 0x4b1000
00000000004b1e90	add	x0, x0, #0xed4
00000000004b1e94	adrp	x1, 545 ; 0x6d2000
00000000004b1e98	add	x1, x1, #0xa10
00000000004b1e9c	adrp	x2, -1201 ; 0x0
00000000004b1ea0	add	x2, x2, #0x0
00000000004b1ea4	bl	0x5759e0 ; symbol stub for: ___cxa_atexit
00000000004b1ea8	adrp	x0, 545 ; 0x6d2000
00000000004b1eac	add	x0, x0, #0xaa8
00000000004b1eb0	bl	0x575a40 ; symbol stub for: ___cxa_guard_release
00000000004b1eb4	b	0x4b1e5c
00000000004b1eb8	mov	x19, x0
00000000004b1ebc	adrp	x0, 545 ; 0x6d2000
00000000004b1ec0	add	x0, x0, #0xaa8
00000000004b1ec4	bl	0x575a28 ; symbol stub for: ___cxa_guard_abort
00000000004b1ec8	mov	x0, x19
00000000004b1ecc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CommandStash::GetName(unsigned int) const`

- **符号原名**：`__ZNK12CommandStash7GetNameEj`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
00000000004b2328	stp	x20, x19, [sp, #-0x20]!
00000000004b232c	stp	x29, x30, [sp, #0x10]
00000000004b2330	add	x29, sp, #0x10
00000000004b2334	stp	xzr, xzr, [x8]
00000000004b2338	str	xzr, [x8, #0x10]
00000000004b233c	ldr	x9, [x0, #0x40]!
00000000004b2340	cbz	x9, 0x4b2388
00000000004b2344	mov	x19, x8
00000000004b2348	mov	x8, x0
00000000004b234c	ldr	w10, [x9, #0x20]
00000000004b2350	add	x11, x9, #0x8
00000000004b2354	cmp	w10, w1
00000000004b2358	csel	x10, x11, x9, lo
00000000004b235c	csel	x8, x8, x9, lo
00000000004b2360	ldr	x9, [x10]
00000000004b2364	cbnz	x9, 0x4b234c
00000000004b2368	cmp	x8, x0
00000000004b236c	b.eq	0x4b2388
00000000004b2370	ldr	w9, [x8, #0x20]
00000000004b2374	cmp	w9, w1
00000000004b2378	b.hi	0x4b2388
00000000004b237c	add	x1, x8, #0x28
00000000004b2380	mov	x0, x19
00000000004b2384	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000004b2388	ldp	x29, x30, [sp, #0x10]
00000000004b238c	ldp	x20, x19, [sp], #0x20
00000000004b2390	ret
00000000004b2394	mov	x20, x0
00000000004b2398	ldrsb	w8, [x19, #0x17]
00000000004b239c	tbz	w8, #0x1f, 0x4b23a8
00000000004b23a0	ldr	x0, [x19]
00000000004b23a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004b23a8	mov	x0, x20
00000000004b23ac	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CommandStash::GetNthCommand(unsigned int) const`

- **符号原名**：`__ZNK12CommandStash13GetNthCommandEj`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
00000000004b26ec	ldr	x10, [x0, #0x38]
00000000004b26f0	add	x8, x0, #0x40
00000000004b26f4	cmp	x10, x8
00000000004b26f8	b.eq	0x4b2758
00000000004b26fc	mov	w9, #0x0
00000000004b2700	cmp	w9, w1
00000000004b2704	b.ne	0x4b2710
00000000004b2708	ldr	w0, [x10, #0x20]
00000000004b270c	b	0x4b2714
00000000004b2710	mov	w0, #0x0
00000000004b2714	ldr	x12, [x10, #0x8]
00000000004b2718	cbz	x12, 0x4b272c
00000000004b271c	mov	x11, x12
00000000004b2720	ldr	x12, [x12]
00000000004b2724	cbnz	x12, 0x4b271c
00000000004b2728	b	0x4b2740
00000000004b272c	ldr	x11, [x10, #0x10]
00000000004b2730	ldr	x12, [x11]
00000000004b2734	cmp	x12, x10
00000000004b2738	mov	x10, x11
00000000004b273c	b.ne	0x4b272c
00000000004b2740	cbnz	w0, 0x4b2754
00000000004b2744	add	w9, w9, #0x1
00000000004b2748	mov	x10, x11
00000000004b274c	cmp	x11, x8
00000000004b2750	b.ne	0x4b2700
00000000004b2754	ret
00000000004b2758	mov	w0, #0x0
00000000004b275c	ret
```

### `CommandStash::DispatchCommand(unsigned int, DocumentMac&)`

- **符号原名**：`__ZN12CommandStash15DispatchCommandEjR11DocumentMac`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
00000000004b2820	ldr	x9, [x0, #0x10]!
00000000004b2824	cbz	x9, 0x4b2874
00000000004b2828	mov	x8, x0
00000000004b282c	ldr	w10, [x9, #0x20]
00000000004b2830	add	x11, x9, #0x8
00000000004b2834	cmp	w10, w1
00000000004b2838	csel	x10, x11, x9, lo
00000000004b283c	csel	x8, x8, x9, lo
00000000004b2840	ldr	x9, [x10]
00000000004b2844	cbnz	x9, 0x4b282c
00000000004b2848	cmp	x8, x0
00000000004b284c	b.eq	0x4b2874
00000000004b2850	ldr	w9, [x8, #0x20]
00000000004b2854	cmp	w9, w1
00000000004b2858	b.hi	0x4b2874
00000000004b285c	ldr	x0, [x8, #0x28]
00000000004b2860	cbz	x0, 0x4b2874
00000000004b2864	ldr	x8, [x0]
00000000004b2868	ldr	x3, [x8, #0x18]
00000000004b286c	mov	x1, x2
00000000004b2870	br	x3
00000000004b2874	ret
```

### `CommandStash::DispatchCommand(unsigned int, CdSelection const&)`

- **符号原名**：`__ZN12CommandStash15DispatchCommandEjRK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
00000000004b2878	ldr	x9, [x0, #0x10]!
00000000004b287c	cbz	x9, 0x4b28cc
00000000004b2880	mov	x8, x0
00000000004b2884	ldr	w10, [x9, #0x20]
00000000004b2888	add	x11, x9, #0x8
00000000004b288c	cmp	w10, w1
00000000004b2890	csel	x10, x11, x9, lo
00000000004b2894	csel	x8, x8, x9, lo
00000000004b2898	ldr	x9, [x10]
00000000004b289c	cbnz	x9, 0x4b2884
00000000004b28a0	cmp	x8, x0
00000000004b28a4	b.eq	0x4b28cc
00000000004b28a8	ldr	w9, [x8, #0x20]
00000000004b28ac	cmp	w9, w1
00000000004b28b0	b.hi	0x4b28cc
00000000004b28b4	ldr	x0, [x8, #0x28]
00000000004b28b8	cbz	x0, 0x4b28cc
00000000004b28bc	ldr	x8, [x0]
00000000004b28c0	ldr	x3, [x8, #0x30]
00000000004b28c4	mov	x1, x2
00000000004b28c8	br	x3
00000000004b28cc	ret
```

### `CommandStash::GetHandler(unsigned int) const`

- **符号原名**：`__ZNK12CommandStash10GetHandlerEj`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
00000000004b22dc	ldr	x9, [x0, #0x10]!
00000000004b22e0	cbz	x9, 0x4b2318
00000000004b22e4	mov	x8, x0
00000000004b22e8	ldr	w10, [x9, #0x20]
00000000004b22ec	add	x11, x9, #0x8
00000000004b22f0	cmp	w10, w1
00000000004b22f4	csel	x10, x11, x9, lo
00000000004b22f8	csel	x8, x8, x9, lo
00000000004b22fc	ldr	x9, [x10]
00000000004b2300	cbnz	x9, 0x4b22e8
00000000004b2304	cmp	x8, x0
00000000004b2308	b.eq	0x4b2318
00000000004b230c	ldr	w9, [x8, #0x20]
00000000004b2310	cmp	w9, w1
00000000004b2314	b.ls	0x4b2320
00000000004b2318	mov	x0, #0x0
00000000004b231c	ret
00000000004b2320	ldr	x0, [x8, #0x28]
00000000004b2324	ret
```

### `CommandStash::GetEnableIndexForCallback(EnableStatus (*)(EnableVisitor*)) const`

- **符号原名**：`__ZNK12CommandStash25GetEnableIndexForCallbackEPF12EnableStatusP13EnableVisitorE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
00000000004b2664	ldr	x9, [x0, #0x58]!
00000000004b2668	cbz	x9, 0x4b26a0
00000000004b266c	mov	x8, x0
00000000004b2670	ldr	x10, [x9, #0x20]
00000000004b2674	add	x11, x9, #0x8
00000000004b2678	cmp	x10, x1
00000000004b267c	csel	x10, x11, x9, lo
00000000004b2680	csel	x8, x8, x9, lo
00000000004b2684	ldr	x9, [x10]
00000000004b2688	cbnz	x9, 0x4b2670
00000000004b268c	cmp	x8, x0
00000000004b2690	b.eq	0x4b26a0
00000000004b2694	ldr	x9, [x8, #0x20]
00000000004b2698	cmp	x9, x1
00000000004b269c	b.ls	0x4b26a8
00000000004b26a0	mov	w0, #-0x1
00000000004b26a4	ret
00000000004b26a8	ldr	w0, [x8, #0x28]
00000000004b26ac	ret
```

### `CommandStash::Add(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, DynamicHandlerFactory*)`

- **符号原名**：`__ZN12CommandStash3AddERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEP21DynamicHandlerFactory`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000004b25e4	sub	sp, sp, #0x30
00000000004b25e8	stp	x20, x19, [sp, #0x10]
00000000004b25ec	stp	x29, x30, [sp, #0x20]
00000000004b25f0	add	x29, sp, #0x20
00000000004b25f4	mov	x19, x2
00000000004b25f8	add	x0, x0, #0x80
00000000004b25fc	str	x1, [sp, #0x8]
00000000004b2600	adrp	x2, 456 ; 0x67a000
00000000004b2604	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004b2608	add	x3, sp, #0x8
00000000004b260c	mov	x4, sp
00000000004b2610	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEP21DynamicHandlerFactoryEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSL_IJEEEEEENS_4pairINS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
00000000004b2614	str	x19, [x0, #0x38]
00000000004b2618	ldp	x29, x30, [sp, #0x20]
00000000004b261c	ldp	x20, x19, [sp, #0x10]
00000000004b2620	add	sp, sp, #0x30
00000000004b2624	ret
```

### `CommandStash::GetFactory(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK12CommandStash10GetFactoryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
00000000004b2628	stp	x20, x19, [sp, #-0x20]!
00000000004b262c	stp	x29, x30, [sp, #0x10]
00000000004b2630	add	x29, sp, #0x10
00000000004b2634	mov	x19, x0
00000000004b2638	add	x0, x0, #0x80
00000000004b263c	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEP21DynamicHandlerFactoryEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE4findIS7_EENS_21__tree_const_iteratorISA_PNS_11__tree_nodeISA_PvEElEERKT_
00000000004b2640	add	x8, x19, #0x88
00000000004b2644	cmp	x8, x0
00000000004b2648	b.eq	0x4b2654
00000000004b264c	ldr	x0, [x0, #0x38]
00000000004b2650	b	0x4b2658
00000000004b2654	mov	x0, #0x0
00000000004b2658	ldp	x29, x30, [sp, #0x10]
00000000004b265c	ldp	x20, x19, [sp], #0x20
00000000004b2660	ret
```

### `CommandStash::GetCommandID(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK12CommandStash12GetCommandIDERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
00000000004b26b0	stp	x20, x19, [sp, #-0x20]!
00000000004b26b4	stp	x29, x30, [sp, #0x10]
00000000004b26b8	add	x29, sp, #0x10
00000000004b26bc	mov	x19, x0
00000000004b26c0	add	x0, x0, #0x20
00000000004b26c4	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEjEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_21__tree_const_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
00000000004b26c8	add	x8, x19, #0x28
00000000004b26cc	cmp	x8, x0
00000000004b26d0	b.eq	0x4b26dc
00000000004b26d4	ldr	w0, [x0, #0x38]
00000000004b26d8	b	0x4b26e0
00000000004b26dc	mov	w0, #0x0
00000000004b26e0	ldp	x29, x30, [sp, #0x10]
00000000004b26e4	ldp	x20, x19, [sp], #0x20
00000000004b26e8	ret
```

### `CommandStash::GetNthEnableCallback(int) const`

- **符号原名**：`__ZNK12CommandStash20GetNthEnableCallbackEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
00000000004b27f8	tbnz	w1, #0x1f, 0x4b2818
00000000004b27fc	mov	w8, w1
00000000004b2800	ldp	x9, x10, [x0, #0x68]
00000000004b2804	sub	x10, x10, x9
00000000004b2808	cmp	x8, x10, asr #3
00000000004b280c	b.hs	0x4b2818
00000000004b2810	ldr	x0, [x9, x8, lsl #3]
00000000004b2814	ret
00000000004b2818	mov	x0, #0x0
00000000004b281c	ret
```

### `CommandStash::~CommandStash()`

- **符号原名**：`__ZN12CommandStashD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004b22c8	stp	x29, x30, [sp, #-0x10]!
00000000004b22cc	mov	x29, sp
00000000004b22d0	bl	__ZN12CommandStashD2Ev
00000000004b22d4	ldp	x29, x30, [sp], #0x10
00000000004b22d8	b	0x5759a4 ; symbol stub for: __ZdlPv
```

