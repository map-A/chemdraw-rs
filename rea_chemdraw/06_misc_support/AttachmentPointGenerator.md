# 类反汇编规范：`AttachmentPointGenerator`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `AttachmentPointGenerator::RequestNewAttachment(std::__1::vector<int, std::__1::allocator<int>> const&, MDLConnTabBond const&, CDXBond const&, CDXBond const&, MDLExternalConnection const*)` | 166 | Complex |
| `AttachmentPointGenerator::GenerateAttachments(std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<MDLConnTabBond, std::__1::allocator<MDLConnTabBond>> const&) const` | 476 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `AttachmentPointGenerator::GenerateAttachments(std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<MDLConnTabBond, std::__1::allocator<MDLConnTabBond>> const&) const`

- **符号原名**：`__ZNK24AttachmentPointGenerator19GenerateAttachmentsERKNSt3__16vectorIiNS0_9allocatorIiEEEERKNS1_I14MDLConnTabBondNS2_IS7_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：476 行

```asm
000000000070cfc8	sub	sp, sp, #0xe0
000000000070cfcc	stp	x28, x27, [sp, #0x80]
000000000070cfd0	stp	x26, x25, [sp, #0x90]
000000000070cfd4	stp	x24, x23, [sp, #0xa0]
000000000070cfd8	stp	x22, x21, [sp, #0xb0]
000000000070cfdc	stp	x20, x19, [sp, #0xc0]
000000000070cfe0	stp	x29, x30, [sp, #0xd0]
000000000070cfe4	add	x29, sp, #0xd0
000000000070cfe8	mov	x21, x1
000000000070cfec	mov	x20, x0
000000000070cff0	mov	x19, x8
000000000070cff4	movi.2d	v0, #0000000000000000
000000000070cff8	stp	q0, q0, [sp, #0x50]
000000000070cffc	mov	w8, #0x3f800000
000000000070d000	str	w8, [sp, #0x70]
000000000070d004	ldp	x22, x24, [x2]
000000000070d008	cmp	x22, x24
000000000070d00c	b.eq	0x70d044
000000000070d010	adrp	x23, 663 ; 0x9a4000
000000000070d014	ldr	x23, [x23, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000070d018	str	x22, [sp]
000000000070d01c	add	x0, sp, #0x50
000000000070d020	mov	x3, sp
000000000070d024	add	x4, sp, #0x38
000000000070d028	mov	x1, x22
000000000070d02c	mov	x2, x23
000000000070d030	bl	__ZNSt3__112__hash_tableINS_17__hash_value_typeIiPK14MDLConnTabBondEENS_22__unordered_map_hasherIiS5_NS_4hashIiEENS_8equal_toIiEELb1EEENS_21__unordered_map_equalIiS5_SA_S8_Lb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSL_IJEEEEEENS_4pairINS_15__hash_iteratorIPNS_11__hash_nodeIS5_PvEEEEbEERKT_DpOT0_
000000000070d034	str	x22, [x0, #0x18]
000000000070d038	add	x22, x22, #0x50
000000000070d03c	cmp	x22, x24
000000000070d040	b.ne	0x70d018
000000000070d044	adrp	x1, 579 ; 0x950000
000000000070d048	add	x1, x1, #0x85d ; literal pool for: "Cx"
000000000070d04c	add	x0, sp, #0x38
000000000070d050	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000070d054	stp	xzr, xzr, [x19]
000000000070d058	str	xzr, [x19, #0x10]
000000000070d05c	ldp	x22, x24, [x20]
000000000070d060	cmp	x22, x24
000000000070d064	b.eq	0x70d170
000000000070d068	mov	x8, sp
000000000070d06c	add	x23, x8, #0x8
000000000070d070	adrp	x25, 714 ; 0x9d7000
000000000070d074	add	x25, x25, #0x1f0
000000000070d078	add	x26, sp, #0x38
000000000070d07c	add	x0, sp, #0x50
000000000070d080	mov	x1, x22
000000000070d084	bl	__ZNSt3__112__hash_tableINS_17__hash_value_typeIiPK14MDLConnTabBondEENS_22__unordered_map_hasherIiS5_NS_4hashIiEENS_8equal_toIiEELb1EEENS_21__unordered_map_equalIiS5_SA_S8_Lb1EEENS_9allocatorIS5_EEE4findIiEENS_15__hash_iteratorIPNS_11__hash_nodeIS5_PvEEEERKT_
000000000070d088	cbz	x0, 0x70d5d0
000000000070d08c	ldr	x9, [x0, #0x18]
000000000070d090	stp	xzr, xzr, [x23, #0x8]
000000000070d094	str	xzr, [x23]
000000000070d098	ldp	w8, w9, [x9, #0x4]
000000000070d09c	stp	w8, w9, [sp]
000000000070d0a0	ldp	x11, x10, [x21]
000000000070d0a4	cmp	x11, x10
000000000070d0a8	b.eq	0x70d0c8
000000000070d0ac	ldr	w12, [x11]
000000000070d0b0	cmp	w12, w8
000000000070d0b4	b.eq	0x70d0c8
000000000070d0b8	add	x11, x11, #0x4
000000000070d0bc	cmp	x11, x10
000000000070d0c0	b.ne	0x70d0ac
000000000070d0c4	mov	x11, x10
000000000070d0c8	cmp	x11, x10
000000000070d0cc	b.ne	0x70d0d4
000000000070d0d0	stp	w9, w8, [sp]
000000000070d0d4	ldrb	w8, [x22, #0x7]
000000000070d0d8	cbnz	w8, 0x70d0e8
000000000070d0dc	ldrsw	x8, [x22, #0x8]
000000000070d0e0	cmp	w8, #0x3
000000000070d0e4	b.lt	0x70d158
000000000070d0e8	add	x1, sp, #0x38
000000000070d0ec	mov	x0, x23
000000000070d0f0	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000070d0f4	ldrsb	w8, [sp, #0x4f]
000000000070d0f8	ldr	x9, [sp, #0x38]
000000000070d0fc	cmp	w8, #0x0
000000000070d100	csel	x8, x9, x26, lt
000000000070d104	ldrb	w9, [x8]
000000000070d108	add	w9, w9, #0x1
000000000070d10c	strb	w9, [x8]
000000000070d110	ldp	x8, x9, [x19, #0x8]
000000000070d114	cmp	x8, x9
000000000070d118	b.eq	0x70d12c
000000000070d11c	mov	x1, sp
000000000070d120	mov	x0, x19
000000000070d124	bl	__ZNSt3__16vectorI27MDLSuperatomAttachmentPointNS_9allocatorIS1_EEE22__construct_one_at_endB8ue170006IJRKS1_EEEvDpOT_
000000000070d128	b	0x70d138
000000000070d12c	mov	x1, sp
000000000070d130	mov	x0, x19
000000000070d134	bl	__ZNSt3__16vectorI27MDLSuperatomAttachmentPointNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
000000000070d138	ldrsb	w8, [sp, #0x1f]
000000000070d13c	tbz	w8, #0x1f, 0x70d148
000000000070d140	ldr	x0, [sp, #0x8]
000000000070d144	bl	0x889280 ; symbol stub for: __ZdlPv
000000000070d148	add	x22, x22, #0xc
000000000070d14c	cmp	x22, x24
000000000070d150	b.ne	0x70d07c
000000000070d154	b	0x70d170
000000000070d158	cmp	w8, #0x2
000000000070d15c	b.hi	0x70d110
000000000070d160	ldr	x1, [x25, x8, lsl #3]
000000000070d164	mov	x0, x23
000000000070d168	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000070d16c	b	0x70d110
000000000070d170	ldrsb	w8, [sp, #0x4f]
000000000070d174	tbz	w8, #0x1f, 0x70d180
000000000070d178	ldr	x0, [sp, #0x38]
000000000070d17c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000070d180	add	x0, sp, #0x50
000000000070d184	bl	__ZNSt3__112__hash_tableINS_17__hash_value_typeIiPK14MDLConnTabBondEENS_22__unordered_map_hasherIiS5_NS_4hashIiEENS_8equal_toIiEELb1EEENS_21__unordered_map_equalIiS5_SA_S8_Lb1EEENS_9allocatorIS5_EEED2Ev
000000000070d188	ldp	x8, x9, [x19]
000000000070d18c	sub	x10, x9, x8
000000000070d190	cmp	x10, #0x41
000000000070d194	b.lo	0x70d2d4
000000000070d198	cmp	x8, x9
000000000070d19c	b.eq	0x70d1d4
000000000070d1a0	mov	w10, #0x0
000000000070d1a4	mov	x11, x8
000000000070d1a8	add	x12, x11, #0x8
000000000070d1ac	ldrsb	w13, [x11, #0x1f]
000000000070d1b0	tbz	w13, #0x1f, 0x70d1b8
000000000070d1b4	ldr	x12, [x12]
000000000070d1b8	ldrsb	w12, [x12]
000000000070d1bc	cmp	w12, #0x43
000000000070d1c0	cinc	w10, w10, lt
000000000070d1c4	add	x11, x11, #0x20
000000000070d1c8	cmp	x11, x9
000000000070d1cc	b.ne	0x70d1a8
000000000070d1d0	b	0x70d1d8
000000000070d1d4	mov	w10, #0x0
000000000070d1d8	ldp	x11, x12, [x20]
000000000070d1dc	cmp	x11, x12
000000000070d1e0	b.eq	0x70d2d4
000000000070d1e4	mov	w13, #0x0
000000000070d1e8	mov	w14, #0x0
000000000070d1ec	ldrb	w15, [x11, #0x5]
000000000070d1f0	add	w13, w13, w15
000000000070d1f4	ldrb	w15, [x11, #0x6]
000000000070d1f8	add	w14, w14, w15
000000000070d1fc	add	x11, x11, #0xc
000000000070d200	cmp	x11, x12
000000000070d204	b.ne	0x70d1ec
000000000070d208	cmp	w10, #0x3
000000000070d20c	b.lo	0x70d2d4
000000000070d210	cmp	w13, w14
000000000070d214	b.ls	0x70d2d4
000000000070d218	adrp	x1, 579 ; 0x950000
000000000070d21c	add	x1, x1, #0x85d ; literal pool for: "Cx"
000000000070d220	add	x0, sp, #0x50
000000000070d224	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000070d228	ldp	x8, x9, [x19]
000000000070d22c	cmp	x9, x8
000000000070d230	b.eq	0x70d2bc
000000000070d234	mov	x10, #0x0
000000000070d238	mov	x21, #0x0
000000000070d23c	mov	w22, #0x1
000000000070d240	add	x11, sp, #0x50
000000000070d244	ldr	x12, [x20]
000000000070d248	add	x12, x12, x10
000000000070d24c	ldrb	w13, [x12, #0x5]
000000000070d250	ldrb	w14, [x12, #0x6]
000000000070d254	add	x12, x8, x21
000000000070d258	add	x0, x12, #0x8
000000000070d25c	cmp	w13, #0x0
000000000070d260	ccmp	w14, #0x0, #0x0, ne
000000000070d264	b.eq	0x70d56c
000000000070d268	ldrsb	w12, [x12, #0x1f]
000000000070d26c	tbz	w12, #0x1f, 0x70d274
000000000070d270	ldr	x0, [x0]
000000000070d274	ldrsb	w12, [x0]
000000000070d278	cmp	w12, #0x43
000000000070d27c	b.lt	0x70d2a0
000000000070d280	ldrsb	w8, [sp, #0x67]
000000000070d284	ldr	x9, [sp, #0x50]
000000000070d288	cmp	w8, #0x0
000000000070d28c	csel	x8, x9, x11, lt
000000000070d290	ldrb	w9, [x8]
000000000070d294	add	w9, w9, #0x1
000000000070d298	strb	w9, [x8]
000000000070d29c	ldp	x8, x9, [x19]
000000000070d2a0	sub	x12, x9, x8
000000000070d2a4	add	x21, x21, #0x20
000000000070d2a8	cmp	x22, x12, asr #5
000000000070d2ac	add	x22, x22, #0x1
000000000070d2b0	add	x10, x10, #0xc
000000000070d2b4	b.lo	0x70d244
000000000070d2b8	b	0x70d2c0
000000000070d2bc	mov	x8, x9
000000000070d2c0	ldrsb	w10, [sp, #0x67]
000000000070d2c4	tbz	w10, #0x1f, 0x70d2d4
000000000070d2c8	ldr	x0, [sp, #0x50]
000000000070d2cc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000070d2d0	ldp	x8, x9, [x19]
000000000070d2d4	stp	xzr, xzr, [sp, #0x50]
000000000070d2d8	str	xzr, [sp, #0x60]
000000000070d2dc	cmp	x9, x8
000000000070d2e0	b.eq	0x70d3f4
000000000070d2e4	mov	x22, #0x0
000000000070d2e8	add	x9, sp, #0x50
000000000070d2ec	add	x21, x9, #0x10
000000000070d2f0	mov	w23, #0x6c41
000000000070d2f4	mov	x24, #0x7ffffffffffffff8
000000000070d2f8	mov	x25, #0x1fffffffffffffff
000000000070d2fc	mov	w26, #0x7242
000000000070d300	add	x9, x8, x22, lsl #5
000000000070d304	add	x8, x9, #0x8
000000000070d308	ldrsb	w9, [x9, #0x1f]
000000000070d30c	tbnz	w9, #0x1f, 0x70d31c
000000000070d310	cmp	w9, #0x2
000000000070d314	b.eq	0x70d32c
000000000070d318	b	0x70d3d8
000000000070d31c	ldr	x9, [x8, #0x8]
000000000070d320	cmp	x9, #0x2
000000000070d324	b.ne	0x70d3d8
000000000070d328	ldr	x8, [x8]
000000000070d32c	ldrh	w9, [x8]
000000000070d330	cmp	w9, w23
000000000070d334	b.eq	0x70d344
000000000070d338	ldrh	w8, [x8]
000000000070d33c	cmp	w8, w26
000000000070d340	b.ne	0x70d3d8
000000000070d344	ldp	x9, x8, [sp, #0x58]
000000000070d348	cmp	x9, x8
000000000070d34c	b.eq	0x70d35c
000000000070d350	str	x22, [x9], #0x8
000000000070d354	str	x9, [sp, #0x58]
000000000070d358	b	0x70d3d8
000000000070d35c	ldr	x0, [sp, #0x50]
000000000070d360	sub	x8, x9, x0
000000000070d364	asr	x27, x8, #3
000000000070d368	add	x10, x27, #0x1
000000000070d36c	lsr	x11, x10, #61
000000000070d370	cbnz	x11, 0x70d634
000000000070d374	asr	x11, x8, #2
000000000070d378	cmp	x11, x10
000000000070d37c	csel	x10, x11, x10, hi
000000000070d380	cmp	x8, x24
000000000070d384	csel	x1, x10, x25, lo
000000000070d388	cbz	x1, 0x70d3a0
000000000070d38c	mov	x0, x21
000000000070d390	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorImEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000070d394	mov	x8, x0
000000000070d398	ldp	x0, x9, [sp, #0x50]
000000000070d39c	b	0x70d3a4
000000000070d3a0	mov	x8, #0x0
000000000070d3a4	add	x10, x8, x27, lsl #3
000000000070d3a8	mov	x11, x10
000000000070d3ac	str	x22, [x11], #0x8
; ... (truncated 226 instructions)
```

### `AttachmentPointGenerator::RequestNewAttachment(std::__1::vector<int, std::__1::allocator<int>> const&, MDLConnTabBond const&, CDXBond const&, CDXBond const&, MDLExternalConnection const*)`

- **符号原名**：`__ZN24AttachmentPointGenerator20RequestNewAttachmentERKNSt3__16vectorIiNS0_9allocatorIiEEEERK14MDLConnTabBondRK7CDXBondSC_PK21MDLExternalConnection`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：166 行

```asm
000000000070cd30	sub	sp, sp, #0x70
000000000070cd34	stp	x28, x27, [sp, #0x10]
000000000070cd38	stp	x26, x25, [sp, #0x20]
000000000070cd3c	stp	x24, x23, [sp, #0x30]
000000000070cd40	stp	x22, x21, [sp, #0x40]
000000000070cd44	stp	x20, x19, [sp, #0x50]
000000000070cd48	stp	x29, x30, [sp, #0x60]
000000000070cd4c	add	x29, sp, #0x60
000000000070cd50	mov	x26, x5
000000000070cd54	mov	x22, x4
000000000070cd58	mov	x23, x3
000000000070cd5c	mov	x24, x2
000000000070cd60	mov	x25, x1
000000000070cd64	mov	x19, x0
000000000070cd68	cmp	x5, #0x0
000000000070cd6c	csel	x8, x2, x5, eq
000000000070cd70	ldr	w8, [x8]
000000000070cd74	str	w8, [sp, #0x4]
000000000070cd78	str	x4, [sp, #0x8]
000000000070cd7c	add	x0, sp, #0x8
000000000070cd80	bl	__ZNK14CDXBondChecker11IsCrossLinkEv
000000000070cd84	mov	x20, x0
000000000070cd88	ldr	w8, [x22, #0x14c]
000000000070cd8c	cmp	w8, #0x3
000000000070cd90	ccmp	w8, #0x0, #0x4, ne
000000000070cd94	cset	w28, eq
000000000070cd98	ldr	x8, [x22, #0x160]
000000000070cd9c	ldr	w8, [x8, #0x168]
000000000070cda0	cmp	w8, #0x9
000000000070cda4	b.eq	0x70cdb8
000000000070cda8	ldr	x8, [x22, #0x168]
000000000070cdac	ldr	w8, [x8, #0x168]
000000000070cdb0	cmp	w8, #0x9
000000000070cdb4	b.ne	0x70cde8
000000000070cdb8	add	x0, sp, #0x8
000000000070cdbc	bl	__ZNK14CDXBondChecker12IsHorizontalEv
000000000070cdc0	mov	x21, x0
000000000070cdc4	mov	w27, #0x1
000000000070cdc8	cbz	x26, 0x70cdf4
000000000070cdcc	ldp	x8, x9, [x22, #0x160]
000000000070cdd0	ldr	x23, [x23, #0x28]
000000000070cdd4	cbz	x23, 0x70ce3c
000000000070cdd8	cmp	x23, x8
000000000070cddc	ccmp	x23, x9, #0x4, ne
000000000070cde0	b.ne	0x70cdd0
000000000070cde4	b	0x70ce3c
000000000070cde8	mov	w27, #0x0
000000000070cdec	mov	w21, #0x0
000000000070cdf0	cbnz	x26, 0x70cdcc
000000000070cdf4	ldp	x11, x10, [x25]
000000000070cdf8	cmp	x11, x10
000000000070cdfc	b.eq	0x70ce20
000000000070ce00	ldr	w8, [x24, #0x4]
000000000070ce04	ldr	w9, [x11]
000000000070ce08	cmp	w9, w8
000000000070ce0c	b.eq	0x70ce20
000000000070ce10	add	x11, x11, #0x4
000000000070ce14	cmp	x11, x10
000000000070ce18	b.ne	0x70ce04
000000000070ce1c	mov	x11, x10
000000000070ce20	ldp	x8, x9, [x22, #0x160]
000000000070ce24	cmp	x11, x10
000000000070ce28	csel	x10, x9, x8, eq
000000000070ce2c	csel	x11, x8, x9, eq
000000000070ce30	ldr	w12, [x10, #0x13c]
000000000070ce34	cmp	w12, #0x1
000000000070ce38	csel	x23, x10, x11, eq
000000000070ce3c	ldrsb	w10, [x22, #0x184]
000000000070ce40	ldrsb	w11, [x22, #0x185]
000000000070ce44	orr	w12, w10, w11
000000000070ce48	cbnz	w12, 0x70cea0
000000000070ce4c	ldrb	w10, [x8, #0xf0]
000000000070ce50	tst	w10, #0x2
000000000070ce54	mov	w10, #0x3c
000000000070ce58	mov	w11, #0x34
000000000070ce5c	csel	x12, x11, x10, eq
000000000070ce60	ldr	w12, [x8, x12]
000000000070ce64	ldrb	w13, [x9, #0xf0]
000000000070ce68	tst	w13, #0x2
000000000070ce6c	csel	x10, x11, x10, eq
000000000070ce70	ldr	w9, [x9, x10]
000000000070ce74	ldr	w10, [x22, #0x14c]
000000000070ce78	cmp	w10, #0x4
000000000070ce7c	mov	w10, #0x1
000000000070ce80	cinc	w11, w10, ne
000000000070ce84	cinc	w10, w10, eq
000000000070ce88	cmp	x8, x23
000000000070ce8c	csel	w8, w11, w10, eq
000000000070ce90	csel	w10, w10, w11, eq
000000000070ce94	cmp	w9, w12
000000000070ce98	csel	w22, w10, w8, lt
000000000070ce9c	b	0x70cea8
000000000070cea0	cmp	x23, x8
000000000070cea4	csel	w22, w11, w10, ne
000000000070cea8	mov	x0, x19
000000000070ceac	ldr	x8, [x0, #0x10]!
000000000070ceb0	ldur	x9, [x0, #-0x8]
000000000070ceb4	cmp	x9, x8
000000000070ceb8	b.eq	0x70cee4
000000000070cebc	ldr	w8, [sp, #0x4]
000000000070cec0	str	w8, [x9]
000000000070cec4	strb	w28, [x9, #0x4]
000000000070cec8	strb	w27, [x9, #0x5]
000000000070cecc	strb	w21, [x9, #0x6]
000000000070ced0	strb	w20, [x9, #0x7]
000000000070ced4	str	w22, [x9, #0x8]
000000000070ced8	add	x8, x9, #0xc
000000000070cedc	str	x8, [x19, #0x8]
000000000070cee0	b	0x70cfa0
000000000070cee4	mov	x8, #0x5555555555555555
000000000070cee8	movk	x8, #0x1555, lsl #48
000000000070ceec	ldr	x10, [x19]
000000000070cef0	sub	x9, x9, x10
000000000070cef4	asr	x9, x9, #2
000000000070cef8	mov	x10, #-0x5555555555555556
000000000070cefc	movk	x10, #0xaaab
000000000070cf00	mul	x23, x9, x10
000000000070cf04	add	x9, x23, #0x1
000000000070cf08	cmp	x9, x8
000000000070cf0c	b.hi	0x70cfc0
000000000070cf10	lsl	x10, x23, #1
000000000070cf14	cmp	x10, x9
000000000070cf18	csel	x9, x10, x9, hi
000000000070cf1c	mov	x10, #-0x5555555555555556
000000000070cf20	movk	x10, #0xaaa, lsl #48
000000000070cf24	cmp	x23, x10
000000000070cf28	csel	x1, x9, x8, lo
000000000070cf2c	cbz	x1, 0x70cf38
000000000070cf30	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIN24AttachmentPointGenerator17AttachmentRequestEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000070cf34	b	0x70cf3c
000000000070cf38	mov	x0, #0x0
000000000070cf3c	mov	w8, #0xc
000000000070cf40	madd	x9, x23, x8, x0
000000000070cf44	madd	x8, x1, x8, x0
000000000070cf48	ldr	w10, [sp, #0x4]
000000000070cf4c	str	w10, [x9]
000000000070cf50	strb	w28, [x9, #0x4]
000000000070cf54	strb	w27, [x9, #0x5]
000000000070cf58	strb	w21, [x9, #0x6]
000000000070cf5c	strb	w20, [x9, #0x7]
000000000070cf60	str	w22, [x9, #0x8]
000000000070cf64	add	x10, x9, #0xc
000000000070cf68	ldp	x11, x0, [x19]
000000000070cf6c	cmp	x0, x11
000000000070cf70	b.eq	0x70cf90
000000000070cf74	ldr	x12, [x0, #-0xc]!
000000000070cf78	ldr	w13, [x0, #0x8]
000000000070cf7c	str	x12, [x9, #-0xc]!
000000000070cf80	str	w13, [x9, #0x8]
000000000070cf84	cmp	x0, x11
000000000070cf88	b.ne	0x70cf74
000000000070cf8c	ldr	x0, [x19]
000000000070cf90	stp	x9, x10, [x19]
000000000070cf94	str	x8, [x19, #0x10]
000000000070cf98	cbz	x0, 0x70cfa0
000000000070cf9c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000070cfa0	ldp	x29, x30, [sp, #0x60]
000000000070cfa4	ldp	x20, x19, [sp, #0x50]
000000000070cfa8	ldp	x22, x21, [sp, #0x40]
000000000070cfac	ldp	x24, x23, [sp, #0x30]
000000000070cfb0	ldp	x26, x25, [sp, #0x20]
000000000070cfb4	ldp	x28, x27, [sp, #0x10]
000000000070cfb8	add	sp, sp, #0x70
000000000070cfbc	ret
000000000070cfc0	mov	x0, x19
000000000070cfc4	bl	__ZNKSt3__16vectorIN24AttachmentPointGenerator17AttachmentRequestENS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
```

