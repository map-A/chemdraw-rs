# 类反汇编规范：`ParseExceptionList`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ParseExceptionList::ParseExceptionList()` | 8 | Medium |
| `ParseExceptionList::~ParseExceptionList()` | 14 | Medium |
| `ParseExceptionList::AddException(ParseException const*)` | 32 | Medium |
| `ParseExceptionList::ParseExceptionList()` | 8 | Medium |
| `ParseExceptionList::FindException(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 217 | Complex |
| `ParseExceptionList::~ParseExceptionList()` | 14 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ParseExceptionList::FindException(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN18ParseExceptionList13FindExceptionERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：217 行

```asm
00000000004a6068	sub	sp, sp, #0x90
00000000004a606c	stp	x28, x27, [sp, #0x30]
00000000004a6070	stp	x26, x25, [sp, #0x40]
00000000004a6074	stp	x24, x23, [sp, #0x50]
00000000004a6078	stp	x22, x21, [sp, #0x60]
00000000004a607c	stp	x20, x19, [sp, #0x70]
00000000004a6080	stp	x29, x30, [sp, #0x80]
00000000004a6084	add	x29, sp, #0x80
00000000004a6088	mov	x19, x0
00000000004a608c	adrp	x20, 617 ; 0x70f000
00000000004a6090	add	x20, x20, #0x6c8
00000000004a6094	mov	x0, x20
00000000004a6098	mov	x1, x19
00000000004a609c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPK14ParseExceptionEENS_19__map_value_compareIS7_SB_NS_4lessIS7_EELb1EEENS5_ISB_EEE4findIS7_EENS_15__tree_iteratorISB_PNS_11__tree_nodeISB_PvEElEERKT_
00000000004a60a0	add	x8, x20, #0x8
00000000004a60a4	cmp	x0, x8
00000000004a60a8	b.eq	0x4a60b4
00000000004a60ac	ldr	x19, [x0, #0x38]
00000000004a60b0	b	0x4a638c
00000000004a60b4	ldrb	w8, [x19, #0x17]
00000000004a60b8	sxtb	w9, w8
00000000004a60bc	ldr	x10, [x19, #0x8]
00000000004a60c0	cmp	w9, #0x0
00000000004a60c4	csel	x8, x10, x8, lt
00000000004a60c8	cbz	x8, 0x4a6388
00000000004a60cc	adrp	x25, 617 ; 0x70f000
00000000004a60d0	add	x25, x25, #0x6d0
00000000004a60d4	mov	w21, #0x1
00000000004a60d8	adrp	x20, 617 ; 0x70f000
00000000004a60dc	add	x20, x20, #0x6d8
00000000004a60e0	str	x25, [sp]
00000000004a60e4	add	x0, sp, #0x18
00000000004a60e8	add	x4, sp, #0x8
00000000004a60ec	mov	x1, x19
00000000004a60f0	mov	x2, #0x0
00000000004a60f4	mov	x3, x21
00000000004a60f8	bl	0x575548 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000004a60fc	ldr	x22, [x25]
00000000004a6100	cbz	x22, 0x4a6134
00000000004a6104	mov	x26, x25
00000000004a6108	add	x1, x22, #0x20
00000000004a610c	add	x2, sp, #0x18
00000000004a6110	mov	x0, x20
00000000004a6114	bl	__ZNKSt3__14lessINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEclB8ue170006ERKS6_S9_
00000000004a6118	add	x8, x22, #0x8
00000000004a611c	cmp	w0, #0x0
00000000004a6120	csel	x8, x8, x22, ne
00000000004a6124	csel	x26, x26, x22, ne
00000000004a6128	ldr	x22, [x8]
00000000004a612c	cbnz	x22, 0x4a6108
00000000004a6130	b	0x4a6138
00000000004a6134	mov	x26, x25
00000000004a6138	ldrsb	w8, [sp, #0x2f]
00000000004a613c	tbz	w8, #0x1f, 0x4a6148
00000000004a6140	ldr	x0, [sp, #0x18]
00000000004a6144	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004a6148	cmp	x26, x25
00000000004a614c	b.eq	0x4a62c4
00000000004a6150	add	x23, x26, #0x20
00000000004a6154	ldrsb	w8, [x26, #0x37]
00000000004a6158	and	x22, x8, #0xff
00000000004a615c	mov	x27, x22
00000000004a6160	mov	x0, x23
00000000004a6164	tbz	w8, #0x1f, 0x4a616c
00000000004a6168	ldp	x0, x27, [x26, #0x20]
00000000004a616c	ldrb	w8, [x19, #0x17]
00000000004a6170	ldp	x9, x10, [x19]
00000000004a6174	sxtb	w11, w8
00000000004a6178	cmp	w11, #0x0
00000000004a617c	csel	x28, x10, x8, lt
00000000004a6180	csel	x1, x9, x19, lt
00000000004a6184	cmp	x28, x27
00000000004a6188	csel	x2, x28, x27, lo
00000000004a618c	cset	w24, lo
00000000004a6190	bl	0x575e84 ; symbol stub for: _memcmp
00000000004a6194	cmp	x27, x28
00000000004a6198	csinv	w8, w24, wzr, hs
00000000004a619c	cmp	w0, #0x0
00000000004a61a0	csel	w8, w8, w0, eq
00000000004a61a4	cmp	w8, #0x0
00000000004a61a8	b.gt	0x4a62c4
00000000004a61ac	tbnz	w22, #0x7, 0x4a61bc
00000000004a61b0	cmp	x28, x22
00000000004a61b4	b.hi	0x4a61cc
00000000004a61b8	b	0x4a62a4
00000000004a61bc	ldr	x8, [x26, #0x28]
00000000004a61c0	cmp	x8, x28
00000000004a61c4	b.hs	0x4a62a4
00000000004a61c8	ldr	x22, [x26, #0x28]
00000000004a61cc	add	x0, sp, #0x18
00000000004a61d0	add	x4, sp, #0x8
00000000004a61d4	mov	x1, x19
00000000004a61d8	mov	x2, #0x0
00000000004a61dc	mov	x3, x22
00000000004a61e0	bl	0x575548 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000004a61e4	ldrb	w8, [sp, #0x2f]
00000000004a61e8	sxtb	w9, w8
00000000004a61ec	ldr	x10, [sp, #0x20]
00000000004a61f0	cmp	w9, #0x0
00000000004a61f4	csel	x2, x10, x8, lt
00000000004a61f8	ldrb	w10, [x26, #0x37]
00000000004a61fc	sxtb	w9, w10
00000000004a6200	ldr	x11, [x26, #0x28]
00000000004a6204	cmp	w9, #0x0
00000000004a6208	csel	x10, x11, x10, lt
00000000004a620c	cmp	x2, x10
00000000004a6210	b.ne	0x4a6258
00000000004a6214	ldr	x10, [x23]
00000000004a6218	cmp	w9, #0x0
00000000004a621c	csel	x1, x10, x23, lt
00000000004a6220	tbnz	w8, #0x7, 0x4a6270
00000000004a6224	cbz	x2, 0x4a628c
00000000004a6228	sub	x9, x8, #0x1
00000000004a622c	add	x10, sp, #0x18
00000000004a6230	ldrb	w11, [x10], #0x1
00000000004a6234	ldrb	w12, [x1], #0x1
00000000004a6238	cmp	w11, w12
00000000004a623c	cset	w22, eq
00000000004a6240	ccmp	x9, #0x0, #0x4, eq
00000000004a6244	sub	x9, x9, #0x1
00000000004a6248	b.ne	0x4a6230
00000000004a624c	tbnz	w8, #0x7, 0x4a6260
00000000004a6250	cbnz	w22, 0x4a628c
00000000004a6254	b	0x4a62a4
00000000004a6258	mov	w22, #0x0
00000000004a625c	tbz	w8, #0x7, 0x4a6250
00000000004a6260	ldr	x0, [sp, #0x18]
00000000004a6264	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004a6268	tbnz	w22, #0x0, 0x4a628c
00000000004a626c	b	0x4a62a4
00000000004a6270	ldr	x22, [sp, #0x18]
00000000004a6274	mov	x0, x22
00000000004a6278	bl	0x575e84 ; symbol stub for: _memcmp
00000000004a627c	mov	x23, x0
00000000004a6280	mov	x0, x22
00000000004a6284	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004a6288	cbnz	w23, 0x4a62a4
00000000004a628c	ldrsb	w8, [x26, #0x37]
00000000004a6290	tbnz	w8, #0x1f, 0x4a629c
00000000004a6294	and	x21, x8, #0xff
00000000004a6298	b	0x4a62a0
00000000004a629c	ldr	x21, [x26, #0x28]
00000000004a62a0	str	x26, [sp]
00000000004a62a4	add	x21, x21, #0x1
00000000004a62a8	ldrb	w8, [x19, #0x17]
00000000004a62ac	sxtb	w9, w8
00000000004a62b0	ldr	x10, [x19, #0x8]
00000000004a62b4	cmp	w9, #0x0
00000000004a62b8	csel	x8, x10, x8, lt
00000000004a62bc	cmp	x21, x8
00000000004a62c0	b.ls	0x4a60e4
00000000004a62c4	ldr	x22, [sp]
00000000004a62c8	cmp	x22, x25
00000000004a62cc	b.eq	0x4a6388
00000000004a62d0	ldr	x0, [x22, #0x38]
00000000004a62d4	ldr	x8, [x0]
00000000004a62d8	ldr	x8, [x8, #0x10]
00000000004a62dc	blr	x8
00000000004a62e0	cbz	w0, 0x4a62ec
00000000004a62e4	ldr	x19, [x22, #0x38]
00000000004a62e8	b	0x4a638c
00000000004a62ec	ldrb	w8, [x19, #0x17]
00000000004a62f0	sxtb	w9, w8
00000000004a62f4	ldr	x10, [x19, #0x8]
00000000004a62f8	cmp	w9, #0x0
00000000004a62fc	csel	x1, x10, x8, lt
00000000004a6300	strb	wzr, [sp, #0x8]
00000000004a6304	add	x0, sp, #0x18
00000000004a6308	add	x2, sp, #0x8
00000000004a630c	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEEC2EmRKh
00000000004a6310	str	xzr, [sp, #0x10]
00000000004a6314	ldrb	w8, [x19, #0x17]
00000000004a6318	sxtb	w9, w8
00000000004a631c	ldr	x10, [x19, #0x8]
00000000004a6320	cmp	w9, #0x0
00000000004a6324	csel	x8, x10, x8, lt
00000000004a6328	ldrsb	w9, [x22, #0x37]
00000000004a632c	tbnz	w9, #0x1f, 0x4a6338
00000000004a6330	and	x2, x9, #0xff
00000000004a6334	b	0x4a633c
00000000004a6338	ldr	x2, [x22, #0x28]
00000000004a633c	sub	w8, w8, w2
00000000004a6340	sxtw	x20, w8
00000000004a6344	add	x1, sp, #0x18
00000000004a6348	add	x4, sp, #0x8
00000000004a634c	add	x5, sp, #0x14
00000000004a6350	add	x6, sp, #0x10
00000000004a6354	mov	x0, x19
00000000004a6358	mov	x3, x20
00000000004a635c	bl	__Z14GetTextChargesRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERKNS_6vectorIhNS3_IhEEEEmmPmPiSE_
00000000004a6360	ldr	x21, [sp, #0x8]
00000000004a6364	cmp	x21, x20
00000000004a6368	b.ne	0x4a6370
00000000004a636c	ldr	x19, [x22, #0x38]
00000000004a6370	ldr	x0, [sp, #0x18]
00000000004a6374	cbz	x0, 0x4a6380
00000000004a6378	str	x0, [sp, #0x20]
00000000004a637c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004a6380	cmp	x21, x20
00000000004a6384	b.eq	0x4a638c
00000000004a6388	mov	x19, #0x0
00000000004a638c	mov	x0, x19
00000000004a6390	ldp	x29, x30, [sp, #0x80]
00000000004a6394	ldp	x20, x19, [sp, #0x70]
00000000004a6398	ldp	x22, x21, [sp, #0x60]
00000000004a639c	ldp	x24, x23, [sp, #0x50]
00000000004a63a0	ldp	x26, x25, [sp, #0x40]
00000000004a63a4	ldp	x28, x27, [sp, #0x30]
00000000004a63a8	add	sp, sp, #0x90
00000000004a63ac	ret
00000000004a63b0	mov	x19, x0
00000000004a63b4	ldr	x0, [sp, #0x18]
00000000004a63b8	cbz	x0, 0x4a63c4
00000000004a63bc	str	x0, [sp, #0x20]
00000000004a63c0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004a63c4	mov	x0, x19
00000000004a63c8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ParseExceptionList::AddException(ParseException const*)`

- **符号原名**：`__ZN18ParseExceptionList12AddExceptionEPK14ParseException`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
00000000004a4c00	sub	sp, sp, #0x40
00000000004a4c04	stp	x20, x19, [sp, #0x20]
00000000004a4c08	stp	x29, x30, [sp, #0x30]
00000000004a4c0c	add	x29, sp, #0x30
00000000004a4c10	mov	x19, x0
00000000004a4c14	add	x1, x0, #0x8
00000000004a4c18	ldrsb	w8, [x0, #0x1f]
00000000004a4c1c	tbz	w8, #0x1f, 0x4a4c24
00000000004a4c20	ldr	x1, [x1]
00000000004a4c24	mov	x0, sp
00000000004a4c28	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004a4c2c	str	x19, [sp, #0x18]
00000000004a4c30	adrp	x0, 619 ; 0x70f000
00000000004a4c34	add	x0, x0, #0x6c8
00000000004a4c38	mov	x1, sp
00000000004a4c3c	mov	x2, sp
00000000004a4c40	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPK14ParseExceptionEENS_19__map_value_compareIS7_SB_NS_4lessIS7_EELb1EEENS5_ISB_EEE25__emplace_unique_key_argsIS7_JNS_4pairIKS7_SA_EEEEENSJ_INS_15__tree_iteratorISB_PNS_11__tree_nodeISB_PvEElEEbEERKT_DpOT0_
00000000004a4c44	ldrsb	w8, [sp, #0x17]
00000000004a4c48	tbz	w8, #0x1f, 0x4a4c54
00000000004a4c4c	ldr	x0, [sp]
00000000004a4c50	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004a4c54	ldp	x29, x30, [sp, #0x30]
00000000004a4c58	ldp	x20, x19, [sp, #0x20]
00000000004a4c5c	add	sp, sp, #0x40
00000000004a4c60	ret
00000000004a4c64	mov	x19, x0
00000000004a4c68	ldrsb	w8, [sp, #0x17]
00000000004a4c6c	tbz	w8, #0x1f, 0x4a4c78
00000000004a4c70	ldr	x0, [sp]
00000000004a4c74	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004a4c78	mov	x0, x19
00000000004a4c7c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ParseExceptionList::~ParseExceptionList()`

- **符号原名**：`__ZN18ParseExceptionListD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
00000000004a2b7c	stp	x20, x19, [sp, #-0x20]!
00000000004a2b80	stp	x29, x30, [sp, #0x10]
00000000004a2b84	add	x29, sp, #0x10
00000000004a2b88	mov	x19, x0
00000000004a2b8c	adrp	x8, 522 ; 0x6ac000
00000000004a2b90	add	x8, x8, #0x2e8
00000000004a2b94	add	x8, x8, #0x10
00000000004a2b98	str	x8, [x0], #0x8
00000000004a2b9c	ldr	x1, [x19, #0x10]
00000000004a2ba0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPK14ParseExceptionEENS_19__map_value_compareIS7_SB_NS_4lessIS7_EELb1EEENS5_ISB_EEE7destroyEPNS_11__tree_nodeISB_PvEE
00000000004a2ba4	mov	x0, x19
00000000004a2ba8	ldp	x29, x30, [sp, #0x10]
00000000004a2bac	ldp	x20, x19, [sp], #0x20
00000000004a2bb0	ret
```

### `ParseExceptionList::~ParseExceptionList()`

- **符号原名**：`__ZN18ParseExceptionListD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
00000000004a6c5c	stp	x20, x19, [sp, #-0x20]!
00000000004a6c60	stp	x29, x30, [sp, #0x10]
00000000004a6c64	add	x29, sp, #0x10
00000000004a6c68	mov	x19, x0
00000000004a6c6c	adrp	x8, 518 ; 0x6ac000
00000000004a6c70	add	x8, x8, #0x2e8
00000000004a6c74	add	x8, x8, #0x10
00000000004a6c78	str	x8, [x0], #0x8
00000000004a6c7c	ldr	x1, [x19, #0x10]
00000000004a6c80	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPK14ParseExceptionEENS_19__map_value_compareIS7_SB_NS_4lessIS7_EELb1EEENS5_ISB_EEE7destroyEPNS_11__tree_nodeISB_PvEE
00000000004a6c84	mov	x0, x19
00000000004a6c88	ldp	x29, x30, [sp, #0x10]
00000000004a6c8c	ldp	x20, x19, [sp], #0x20
00000000004a6c90	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `ParseExceptionList::ParseExceptionList()`

- **符号原名**：`__ZN18ParseExceptionListC1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
00000000004a2b5c	adrp	x8, 522 ; 0x6ac000
00000000004a2b60	add	x8, x8, #0x2e8
00000000004a2b64	add	x8, x8, #0x10
00000000004a2b68	str	xzr, [x0, #0x18]
00000000004a2b6c	mov	x9, x0
00000000004a2b70	str	xzr, [x9, #0x10]!
00000000004a2b74	stp	x8, x9, [x0]
00000000004a2b78	ret
```

### `ParseExceptionList::ParseExceptionList()`

- **符号原名**：`__ZN18ParseExceptionListC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
00000000004a6048	adrp	x8, 518 ; 0x6ac000
00000000004a604c	add	x8, x8, #0x2e8
00000000004a6050	add	x8, x8, #0x10
00000000004a6054	str	xzr, [x0, #0x18]
00000000004a6058	mov	x9, x0
00000000004a605c	str	xzr, [x9, #0x10]!
00000000004a6060	stp	x8, x9, [x0]
00000000004a6064	ret
```

