# 类反汇编规范：`LabelGroupNickname`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：12

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `LabelGroupNickname::LabelGroupNickname(Nickname*, CDText const*)` | 300 | Complex |
| `LabelGroupNickname::LabelGroupNickname(Nickname*, CDText const*)` | 1 | Trivial/Inline |
| `LabelGroupNickname::clearConnectionPoints()` | 19 | Medium |
| `LabelGroupNickname::TestConnection(LabelGroupReal*, int, preferredConnection) const` | 36 | Complex |
| `LabelGroupNickname::AddConnection(LabelGroupReal*, int, preferredConnection)` | 147 | Complex |
| `LabelGroupNickname::GetAvailableValences(int*, int*) const` | 19 | Medium |
| `LabelGroupNickname::GetConnectionNodeNumber(int) const` | 63 | Complex |
| `LabelGroupNickname::ConvertLGNode(AtomBondTable&)` | 425 | Complex |
| `LabelGroupNickname::Clone() const` | 29 | Medium |
| `LabelGroupNickname::~LabelGroupNickname()` | 1 | Trivial/Inline |
| `LabelGroupNickname::~LabelGroupNickname()` | 5 | Medium |
| `LabelGroupNickname::~LabelGroupNickname()` | 19 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `LabelGroupNickname::ConvertLGNode(AtomBondTable&)`

- **符号原名**：`__ZN18LabelGroupNickname13ConvertLGNodeER13AtomBondTable`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：425 行

```asm
00000000002bdf34	sub	sp, sp, #0xa0
00000000002bdf38	stp	x28, x27, [sp, #0x40]
00000000002bdf3c	stp	x26, x25, [sp, #0x50]
00000000002bdf40	stp	x24, x23, [sp, #0x60]
00000000002bdf44	stp	x22, x21, [sp, #0x70]
00000000002bdf48	stp	x20, x19, [sp, #0x80]
00000000002bdf4c	stp	x29, x30, [sp, #0x90]
00000000002bdf50	add	x29, sp, #0x90
00000000002bdf54	mov	x23, x0
00000000002bdf58	ldr	x0, [x0, #0x38]
00000000002bdf5c	cbz	x0, 0x2be55c
00000000002bdf60	mov	x19, x1
00000000002bdf64	bl	__ZN8Nickname25GetContentAsAtomBondTableEv
00000000002bdf68	mov	x20, x0
00000000002bdf6c	ldr	w21, [x23, #0x10]
00000000002bdf70	ldp	x25, x9, [x0]
00000000002bdf74	sub	x8, x9, x25
00000000002bdf78	lsr	x8, x8, #4
00000000002bdf7c	mov	w10, #0x4ec5
00000000002bdf80	movk	w10, #0xc4ec, lsl #16
00000000002bdf84	madd	w10, w8, w10, w21
00000000002bdf88	ldp	x8, x11, [x19]
00000000002bdf8c	sub	x11, x11, x8
00000000002bdf90	asr	x11, x11, #4
00000000002bdf94	mov	x12, #0x4ec5
00000000002bdf98	movk	x12, #0xc4ec, lsl #16
00000000002bdf9c	movk	x12, #0xec4e, lsl #32
00000000002bdfa0	movk	x12, #0x4ec4, lsl #48
00000000002bdfa4	mul	x11, x11, x12
00000000002bdfa8	cmp	x11, w10, sxtw
00000000002bdfac	b.hs	0x2bdfc4
00000000002bdfb0	sxtw	x1, w10
00000000002bdfb4	mov	x0, x19
00000000002bdfb8	bl	__ZNSt3__16vectorI12AtomTabEntryNS_9allocatorIS1_EEE6resizeEm
00000000002bdfbc	ldr	x8, [x19]
00000000002bdfc0	ldp	x25, x9, [x20]
00000000002bdfc4	str	wzr, [sp, #0x2c]
00000000002bdfc8	cmp	x9, x25
00000000002bdfcc	str	x23, [sp, #0x10]
00000000002bdfd0	b.eq	0x2be15c
00000000002bdfd4	mov	x24, #0x0
00000000002bdfd8	sxtw	x9, w21
00000000002bdfdc	mov	w27, #0xd0
00000000002bdfe0	smaddl	x22, w9, w27, x8
00000000002bdfe4	add	x23, x23, #0x58
00000000002bdfe8	mov	x28, #0x4ec5
00000000002bdfec	movk	x28, #0xc4ec, lsl #16
00000000002bdff0	movk	x28, #0xec4e, lsl #32
00000000002bdff4	movk	x28, #0x4ec4, lsl #48
00000000002bdff8	madd	x26, x24, x27, x25
00000000002bdffc	mov	x0, x22
00000000002be000	mov	x1, x26
00000000002be004	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002be008	ldrh	w8, [x26, #0x18]
00000000002be00c	strh	w8, [x22, #0x18]
00000000002be010	ldr	q0, [x26, #0x20]
00000000002be014	str	q0, [x22, #0x20]
00000000002be018	ldr	d0, [x26, #0x30]
00000000002be01c	str	d0, [x22, #0x30]
00000000002be020	cmp	x22, x26
00000000002be024	b.eq	0x2be074
00000000002be028	madd	x24, x24, x27, x25
00000000002be02c	add	x0, x22, #0x38
00000000002be030	ldp	x1, x2, [x24, #0x38]
00000000002be034	sub	x8, x2, x1
00000000002be038	asr	x3, x8, #2
00000000002be03c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
00000000002be040	ldr	x8, [x24, #0x50]
00000000002be044	ldur	x9, [x24, #0x57]
00000000002be048	stur	x9, [x22, #0x57]
00000000002be04c	str	x8, [x22, #0x50]
00000000002be050	add	x0, x22, #0x60
00000000002be054	add	x1, x24, #0x60
00000000002be058	bl	0x574708 ; symbol stub for: __ZN5ccSetaSERKS_
00000000002be05c	add	x0, x22, #0xb8
00000000002be060	ldp	x1, x2, [x24, #0xb8]
00000000002be064	sub	x8, x2, x1
00000000002be068	asr	x3, x8, #2
00000000002be06c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
00000000002be070	b	0x2be094
00000000002be074	madd	x8, x24, x27, x25
00000000002be078	ldr	x9, [x8, #0x50]
00000000002be07c	ldur	x10, [x8, #0x57]
00000000002be080	stur	x10, [x22, #0x57]
00000000002be084	str	x9, [x22, #0x50]
00000000002be088	add	x0, x22, #0x60
00000000002be08c	add	x1, x8, #0x60
00000000002be090	bl	0x574708 ; symbol stub for: __ZN5ccSetaSERKS_
00000000002be094	ldrsb	w8, [x22, #0x17]
00000000002be098	tbnz	w8, #0x1f, 0x2be0a8
00000000002be09c	and	x8, x8, #0xff
00000000002be0a0	cbnz	x8, 0x2be0fc
00000000002be0a4	b	0x2be0b0
00000000002be0a8	ldr	x8, [x22, #0x8]
00000000002be0ac	cbnz	x8, 0x2be0fc
00000000002be0b0	bl	0x573214 ; symbol stub for: __Z11csGetPTablev
00000000002be0b4	ldrsh	w8, [x22, #0x18]
00000000002be0b8	cmp	w8, #0x1
00000000002be0bc	b.lt	0x2be0ec
00000000002be0c0	ldp	x9, x10, [x0, #0x8]
00000000002be0c4	sub	x10, x10, x9
00000000002be0c8	lsr	x10, x10, #3
00000000002be0cc	mov	w11, #0xaf8b
00000000002be0d0	movk	w11, #0x8af8, lsl #16
00000000002be0d4	mul	w10, w10, w11
00000000002be0d8	cmp	w10, w8
00000000002be0dc	b.le	0x2be0ec
00000000002be0e0	mov	w10, #0x118
00000000002be0e4	umaddl	x8, w8, w10, x9
00000000002be0e8	b	0x2be0f0
00000000002be0ec	mov	x8, #0x0
00000000002be0f0	add	x1, x8, #0x38
00000000002be0f4	mov	x0, x22
00000000002be0f8	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002be0fc	ldr	x8, [x22, #0x38]
00000000002be100	str	x8, [x22, #0x40]
00000000002be104	add	x8, sp, #0x2c
00000000002be108	str	x8, [sp, #0x38]
00000000002be10c	add	x1, sp, #0x2c
00000000002be110	add	x3, sp, #0x38
00000000002be114	add	x4, sp, #0x30
00000000002be118	mov	x0, x23
00000000002be11c	adrp	x2, 956 ; 0x67a000
00000000002be120	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000002be124	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000002be128	str	w21, [x0, #0x20]
00000000002be12c	add	w21, w21, #0x1
00000000002be130	add	x22, x22, #0xd0
00000000002be134	ldrsw	x8, [sp, #0x2c]
00000000002be138	add	x24, x8, #0x1
00000000002be13c	str	w24, [sp, #0x2c]
00000000002be140	ldp	x25, x2, [x20]
00000000002be144	sub	x8, x2, x25
00000000002be148	asr	x8, x8, #4
00000000002be14c	mul	x8, x8, x28
00000000002be150	cmp	x8, x24
00000000002be154	b.hi	0x2bdff8
00000000002be158	b	0x2be160
00000000002be15c	mov	x2, x25
00000000002be160	adrp	x8, 1105 ; 0x70f000
00000000002be164	add	x8, x8, #0xd40
00000000002be168	ldrb	w8, [x8]
00000000002be16c	cbz	w8, 0x2be4d4
00000000002be170	ldp	x28, x8, [x20, #0x18]
00000000002be174	cmp	x28, x8
00000000002be178	b.eq	0x2be4a4
00000000002be17c	add	x10, x19, #0x18
00000000002be180	ldr	x9, [sp, #0x10]
00000000002be184	add	x9, x9, #0x58
00000000002be188	stp	x10, x9, [sp, #0x18]
00000000002be18c	add	x9, x19, #0x28
00000000002be190	str	x9, [sp, #0x8]
00000000002be194	mov	w27, #0xd0
00000000002be198	ldrsh	w9, [x28]
00000000002be19c	tbnz	w9, #0x1f, 0x2be498
00000000002be1a0	ldrsh	w10, [x28, #0x2]
00000000002be1a4	tbnz	w10, #0x1f, 0x2be498
00000000002be1a8	and	w8, w9, #0xffff
00000000002be1ac	and	w21, w10, #0xffff
00000000002be1b0	ldp	x10, x9, [x19, #0x18]
00000000002be1b4	sub	x9, x9, x10
00000000002be1b8	lsr	x9, x9, #1
00000000002be1bc	mov	w10, #0xaaab
00000000002be1c0	movk	w10, #0xaaaa, lsl #16
00000000002be1c4	mul	w25, w9, w10
00000000002be1c8	ldrh	w9, [x28, #0x4]
00000000002be1cc	stp	w9, w8, [sp, #0x28]
00000000002be1d0	add	x23, sp, #0x2c
00000000002be1d4	str	x23, [sp, #0x38]
00000000002be1d8	add	x1, sp, #0x2c
00000000002be1dc	add	x3, sp, #0x38
00000000002be1e0	add	x4, sp, #0x30
00000000002be1e4	ldr	x22, [sp, #0x20]
00000000002be1e8	mov	x0, x22
00000000002be1ec	adrp	x26, 956 ; 0x67a000
00000000002be1f0	ldr	x26, [x26, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000002be1f4	mov	x2, x26
00000000002be1f8	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000002be1fc	ldr	w24, [x0, #0x20]
00000000002be200	str	w21, [sp, #0x2c]
00000000002be204	str	x23, [sp, #0x38]
00000000002be208	add	x1, sp, #0x2c
00000000002be20c	add	x3, sp, #0x38
00000000002be210	add	x4, sp, #0x30
00000000002be214	mov	x0, x22
00000000002be218	mov	x2, x26
00000000002be21c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000002be220	ldr	w22, [x0, #0x20]
00000000002be224	sxth	x8, w24
00000000002be228	ldr	x9, [x19]
00000000002be22c	smaddl	x26, w8, w27, x9
00000000002be230	ldr	x8, [x26, #0x48]!
00000000002be234	mov	x23, x26
00000000002be238	ldr	x9, [x23, #-0x8]!
00000000002be23c	cmp	x9, x8
00000000002be240	b.eq	0x2be250
00000000002be244	str	w25, [x9], #0x4
00000000002be248	str	x9, [x23]
00000000002be24c	b	0x2be2e4
00000000002be250	sub	x27, x26, #0x10
00000000002be254	ldr	x0, [x27]
00000000002be258	sub	x8, x9, x0
00000000002be25c	asr	x21, x8, #2
00000000002be260	add	x10, x21, #0x1
00000000002be264	lsr	x11, x10, #62
00000000002be268	cbnz	x11, 0x2be57c
00000000002be26c	asr	x11, x8, #1
00000000002be270	cmp	x11, x10
00000000002be274	csel	x10, x11, x10, hi
00000000002be278	mov	x11, #0x7ffffffffffffffc
00000000002be27c	cmp	x8, x11
00000000002be280	mov	x8, #0x3fffffffffffffff
00000000002be284	csel	x1, x10, x8, lo
00000000002be288	cbz	x1, 0x2be2a4
00000000002be28c	mov	x0, x26
00000000002be290	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000002be294	mov	x8, x0
00000000002be298	ldr	x9, [x23]
00000000002be29c	ldr	x0, [x27]
00000000002be2a0	b	0x2be2a8
00000000002be2a4	mov	x8, #0x0
00000000002be2a8	add	x10, x8, x21, lsl #2
00000000002be2ac	mov	x11, x10
00000000002be2b0	str	w25, [x11], #0x4
00000000002be2b4	cmp	x9, x0
00000000002be2b8	b.eq	0x2be2c8
00000000002be2bc	ldr	w12, [x9, #-0x4]!
00000000002be2c0	str	w12, [x10, #-0x4]!
00000000002be2c4	b	0x2be2b4
00000000002be2c8	str	x10, [x27]
00000000002be2cc	add	x8, x8, x1, lsl #2
00000000002be2d0	str	x11, [x23]
00000000002be2d4	str	x8, [x26]
00000000002be2d8	mov	w27, #0xd0
00000000002be2dc	cbz	x0, 0x2be2e4
00000000002be2e0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002be2e4	sxth	x8, w22
00000000002be2e8	ldr	x9, [x19]
00000000002be2ec	smaddl	x26, w8, w27, x9
00000000002be2f0	ldr	x8, [x26, #0x48]!
00000000002be2f4	mov	x23, x26
00000000002be2f8	ldr	x9, [x23, #-0x8]!
00000000002be2fc	cmp	x9, x8
00000000002be300	b.eq	0x2be310
00000000002be304	str	w25, [x9], #0x4
00000000002be308	str	x9, [x23]
00000000002be30c	b	0x2be3a4
00000000002be310	sub	x27, x26, #0x10
00000000002be314	ldr	x0, [x27]
00000000002be318	sub	x8, x9, x0
; ... (truncated 175 instructions)
```

### `LabelGroupNickname::LabelGroupNickname(Nickname*, CDText const*)`

- **符号原名**：`__ZN18LabelGroupNicknameC2EP8NicknamePK6CDText`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：300 行

```asm
00000000002bd610	sub	sp, sp, #0xa0
00000000002bd614	stp	x28, x27, [sp, #0x40]
00000000002bd618	stp	x26, x25, [sp, #0x50]
00000000002bd61c	stp	x24, x23, [sp, #0x60]
00000000002bd620	stp	x22, x21, [sp, #0x70]
00000000002bd624	stp	x20, x19, [sp, #0x80]
00000000002bd628	stp	x29, x30, [sp, #0x90]
00000000002bd62c	add	x29, sp, #0x90
00000000002bd630	mov	x19, x0
00000000002bd634	adrp	x23, 1106 ; 0x70f000
00000000002bd638	add	x23, x23, #0xd20
00000000002bd63c	ldr	w8, [x23]
00000000002bd640	str	w8, [x0, #0x10]
00000000002bd644	stp	xzr, xzr, [x0, #0x20]
00000000002bd648	str	xzr, [x0, #0x18]
00000000002bd64c	strb	wzr, [x0, #0x30]
00000000002bd650	mov	w8, #-0x1
00000000002bd654	str	w8, [x0, #0x34]
00000000002bd658	adrp	x8, 990 ; 0x69b000
00000000002bd65c	add	x8, x8, #0x110
00000000002bd660	stp	x8, x0, [x0]
00000000002bd664	str	x1, [x0, #0x38]
00000000002bd668	mov	x20, x0
00000000002bd66c	str	xzr, [x20, #0x40]!
00000000002bd670	stp	xzr, xzr, [x0, #0x48]
00000000002bd674	mov	x8, x0
00000000002bd678	str	xzr, [x8, #0x60]!
00000000002bd67c	mov	x21, x0
00000000002bd680	str	x8, [sp]
00000000002bd684	str	x8, [x21, #0x58]!
00000000002bd688	str	xzr, [x0, #0x68]
00000000002bd68c	mov	x0, x1
00000000002bd690	bl	__ZN8Nickname25GetContentAsAtomBondTableEv
00000000002bd694	mov	x22, x0
00000000002bd698	ldp	x9, x8, [x0]
00000000002bd69c	sub	x8, x8, x9
00000000002bd6a0	lsr	x8, x8, #4
00000000002bd6a4	mov	w9, #0x4ec5
00000000002bd6a8	movk	w9, #0xc4ec, lsl #16
00000000002bd6ac	ldp	x24, x10, [x0, #0x18]
00000000002bd6b0	ldr	w11, [x23]
00000000002bd6b4	madd	w8, w8, w9, w11
00000000002bd6b8	str	w8, [x23]
00000000002bd6bc	stp	xzr, xzr, [sp, #0x10]
00000000002bd6c0	str	xzr, [sp, #0x20]
00000000002bd6c4	subs	x8, x10, x24
00000000002bd6c8	lsr	x8, x8, #1
00000000002bd6cc	mov	w9, #0xaaab
00000000002bd6d0	movk	w9, #0xaaaa, lsl #16
00000000002bd6d4	adrp	x10, 1106 ; 0x70f000
00000000002bd6d8	add	x10, x10, #0xd24
00000000002bd6dc	ldr	w11, [x10]
00000000002bd6e0	madd	w8, w8, w9, w11
00000000002bd6e4	str	w8, [x10]
00000000002bd6e8	b.eq	0x2bd7f4
00000000002bd6ec	mov	x26, #-0x5555555555555556
00000000002bd6f0	movk	x26, #0x2aaa, lsl #48
00000000002bd6f4	add	x8, sp, #0x10
00000000002bd6f8	add	x23, x8, #0x10
00000000002bd6fc	mov	x28, #0x5555555555555555
00000000002bd700	movk	x28, #0x1555, lsl #48
00000000002bd704	mov	w25, #0x6
00000000002bd708	ldrsh	w8, [x24]
00000000002bd70c	tbz	w8, #0x1f, 0x2bd7dc
00000000002bd710	ldp	x8, x9, [sp, #0x18]
00000000002bd714	cmp	x8, x9
00000000002bd718	b.eq	0x2bd734
00000000002bd71c	ldr	w9, [x24]
00000000002bd720	ldrh	w10, [x24, #0x4]
00000000002bd724	strh	w10, [x8, #0x4]
00000000002bd728	str	w9, [x8], #0x6
00000000002bd72c	str	x8, [sp, #0x18]
00000000002bd730	b	0x2bd7dc
00000000002bd734	ldr	x9, [sp, #0x10]
00000000002bd738	sub	x8, x8, x9
00000000002bd73c	asr	x8, x8, #1
00000000002bd740	mov	x9, #-0x5555555555555556
00000000002bd744	movk	x9, #0xaaab
00000000002bd748	mul	x27, x8, x9
00000000002bd74c	add	x8, x27, #0x1
00000000002bd750	cmp	x8, x26
00000000002bd754	b.hi	0x2bda58
00000000002bd758	lsl	x9, x27, #1
00000000002bd75c	cmp	x9, x8
00000000002bd760	csel	x8, x9, x8, hi
00000000002bd764	cmp	x27, x28
00000000002bd768	csel	x1, x8, x26, lo
00000000002bd76c	cbz	x1, 0x2bd77c
00000000002bd770	mov	x0, x23
00000000002bd774	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorI12BondTabEntryEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS6_m
00000000002bd778	b	0x2bd780
00000000002bd77c	mov	x0, #0x0
00000000002bd780	madd	x9, x27, x25, x0
00000000002bd784	ldr	w8, [x24]
00000000002bd788	ldrh	w10, [x24, #0x4]
00000000002bd78c	strh	w10, [x9, #0x4]
00000000002bd790	str	w8, [x9]
00000000002bd794	ldp	x11, x8, [sp, #0x10]
00000000002bd798	mov	x10, x9
00000000002bd79c	cmp	x8, x11
00000000002bd7a0	b.eq	0x2bd7c0
00000000002bd7a4	ldr	w12, [x8, #-0x6]!
00000000002bd7a8	ldrh	w13, [x8, #0x4]
00000000002bd7ac	str	w12, [x10, #-0x6]!
00000000002bd7b0	strh	w13, [x10, #0x4]
00000000002bd7b4	cmp	x8, x11
00000000002bd7b8	b.ne	0x2bd7a4
00000000002bd7bc	ldr	x8, [sp, #0x10]
00000000002bd7c0	madd	x11, x1, x25, x0
00000000002bd7c4	add	x9, x9, #0x6
00000000002bd7c8	stp	x10, x9, [sp, #0x10]
00000000002bd7cc	str	x11, [sp, #0x20]
00000000002bd7d0	cbz	x8, 0x2bd7dc
00000000002bd7d4	mov	x0, x8
00000000002bd7d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002bd7dc	add	x24, x24, #0x6
00000000002bd7e0	ldr	x8, [x22, #0x20]
00000000002bd7e4	cmp	x24, x8
00000000002bd7e8	b.ne	0x2bd708
00000000002bd7ec	ldp	x0, x1, [sp, #0x10]
00000000002bd7f0	b	0x2bd7fc
00000000002bd7f4	mov	x1, #0x0
00000000002bd7f8	mov	x0, #0x0
00000000002bd7fc	subs	x8, x1, x0
00000000002bd800	asr	x8, x8, #1
00000000002bd804	mov	x9, #-0x5555555555555556
00000000002bd808	movk	x9, #0xaaab
00000000002bd80c	mul	x8, x8, x9
00000000002bd810	clz	x8, x8
00000000002bd814	mov	w9, #0x7e
00000000002bd818	sub	x8, x9, x8, lsl #1
00000000002bd81c	cmp	x1, x0
00000000002bd820	csel	x3, xzr, x8, eq
00000000002bd824	add	x2, sp, #0x38
00000000002bd828	mov	w4, #0x1
00000000002bd82c	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERNS_6__lessIvvEEP12BondTabEntryLb0EEEvT1_S7_T0_NS_15iterator_traitsIS7_E15difference_typeEb
00000000002bd830	ldp	x26, x9, [sp, #0x10]
00000000002bd834	cmp	x26, x9
00000000002bd838	b.eq	0x2bd884
00000000002bd83c	sub	x8, x9, #0x6
00000000002bd840	cmp	x8, x26
00000000002bd844	b.ls	0x2bd884
00000000002bd848	add	x9, x26, #0x6
00000000002bd84c	ldurh	w10, [x9, #-0x2]
00000000002bd850	ldur	w11, [x9, #-0x6]
00000000002bd854	ldrh	w12, [x8, #0x4]
00000000002bd858	ldr	w13, [x8]
00000000002bd85c	stur	w13, [x9, #-0x6]
00000000002bd860	sturh	w12, [x9, #-0x2]
00000000002bd864	str	w11, [x8]
00000000002bd868	strh	w10, [x8, #0x4]
00000000002bd86c	sub	x8, x8, #0x6
00000000002bd870	add	x10, x9, #0x6
00000000002bd874	cmp	x9, x8
00000000002bd878	mov	x9, x10
00000000002bd87c	b.lo	0x2bd84c
00000000002bd880	ldp	x26, x9, [sp, #0x10]
00000000002bd884	cmp	x26, x9
00000000002bd888	b.eq	0x2bd9a0
00000000002bd88c	add	x23, x19, #0x50
00000000002bd890	mov	x27, #0x7ffffffffffffff8
00000000002bd894	mov	x28, #0x1fffffffffffffff
00000000002bd898	ldrsh	w8, [x26]
00000000002bd89c	tbnz	w8, #0x1f, 0x2bd8a8
00000000002bd8a0	ldrsh	w8, [x26, #0x2]
00000000002bd8a4	tbz	w8, #0x1f, 0x2bd990
00000000002bd8a8	mov	w0, #0x10
00000000002bd8ac	bl	0x5759bc ; symbol stub for: __Znwm
00000000002bd8b0	mov	x24, x0
00000000002bd8b4	strb	wzr, [x0]
00000000002bd8b8	movi.2d	v0, #0xffffffffffffffff
00000000002bd8bc	str	d0, [x0, #0x8]
00000000002bd8c0	ldrsb	w8, [x26, #0x4]
00000000002bd8c4	str	w8, [x0, #0x4]
00000000002bd8c8	ldrh	w8, [x26]
00000000002bd8cc	tbnz	w8, #0xf, 0x2bd8dc
00000000002bd8d0	str	w8, [x24, #0x8]
00000000002bd8d4	add	x8, x26, #0x2
00000000002bd8d8	b	0x2bd8e8
00000000002bd8dc	ldrsh	w8, [x26, #0x2]
00000000002bd8e0	str	w8, [x24, #0x8]
00000000002bd8e4	mov	x8, x26
00000000002bd8e8	ldrsh	w8, [x8]
00000000002bd8ec	neg	w8, w8
00000000002bd8f0	str	w8, [x24, #0xc]
00000000002bd8f4	ldp	x8, x9, [x19, #0x48]
00000000002bd8f8	cmp	x8, x9
00000000002bd8fc	b.eq	0x2bd90c
00000000002bd900	str	x24, [x8], #0x8
00000000002bd904	str	x8, [x19, #0x48]
00000000002bd908	b	0x2bd990
00000000002bd90c	ldr	x9, [x20]
00000000002bd910	sub	x8, x8, x9
00000000002bd914	asr	x25, x8, #3
00000000002bd918	add	x9, x25, #0x1
00000000002bd91c	lsr	x10, x9, #61
00000000002bd920	cbnz	x10, 0x2bda4c
00000000002bd924	asr	x10, x8, #2
00000000002bd928	cmp	x10, x9
00000000002bd92c	csel	x9, x10, x9, hi
00000000002bd930	cmp	x8, x27
00000000002bd934	csel	x1, x9, x28, lo
00000000002bd938	cbz	x1, 0x2bd948
00000000002bd93c	mov	x0, x23
00000000002bd940	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP24CNicknameConnectionPointEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000002bd944	b	0x2bd94c
00000000002bd948	mov	x0, #0x0
00000000002bd94c	add	x9, x0, x25, lsl #3
00000000002bd950	mov	x10, x9
00000000002bd954	str	x24, [x10], #0x8
00000000002bd958	ldp	x11, x8, [x19, #0x40]
00000000002bd95c	cmp	x8, x11
00000000002bd960	b.eq	0x2bd978
00000000002bd964	ldr	x12, [x8, #-0x8]!
00000000002bd968	str	x12, [x9, #-0x8]!
00000000002bd96c	cmp	x8, x11
00000000002bd970	b.ne	0x2bd964
00000000002bd974	ldr	x8, [x20]
00000000002bd978	add	x11, x0, x1, lsl #3
00000000002bd97c	stp	x9, x10, [x19, #0x40]
00000000002bd980	str	x11, [x19, #0x50]
00000000002bd984	cbz	x8, 0x2bd990
00000000002bd988	mov	x0, x8
00000000002bd98c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002bd990	add	x26, x26, #0x6
00000000002bd994	ldr	x8, [sp, #0x18]
00000000002bd998	cmp	x26, x8
00000000002bd99c	b.ne	0x2bd898
00000000002bd9a0	ldr	w24, [x19, #0x10]
00000000002bd9a4	str	wzr, [sp, #0xc]
00000000002bd9a8	ldp	x9, x8, [x22]
00000000002bd9ac	cmp	x8, x9
00000000002bd9b0	b.eq	0x2bda18
00000000002bd9b4	add	x25, sp, #0xc
00000000002bd9b8	adrp	x23, 957 ; 0x67a000
00000000002bd9bc	ldr	x23, [x23, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000002bd9c0	mov	x26, #0x4ec5
00000000002bd9c4	movk	x26, #0xc4ec, lsl #16
00000000002bd9c8	movk	x26, #0xec4e, lsl #32
00000000002bd9cc	movk	x26, #0x4ec4, lsl #48
00000000002bd9d0	str	x25, [sp, #0x38]
00000000002bd9d4	add	x1, sp, #0xc
00000000002bd9d8	add	x3, sp, #0x38
00000000002bd9dc	add	x4, sp, #0x30
00000000002bd9e0	mov	x0, x21
00000000002bd9e4	mov	x2, x23
00000000002bd9e8	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000002bd9ec	str	w24, [x0, #0x20]
00000000002bd9f0	add	w24, w24, #0x1
00000000002bd9f4	ldrsw	x8, [sp, #0xc]
; ... (truncated 50 instructions)
```

### `LabelGroupNickname::AddConnection(LabelGroupReal*, int, preferredConnection)`

- **符号原名**：`__ZN18LabelGroupNickname13AddConnectionEP14LabelGroupReali19preferredConnection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：147 行

```asm
00000000002bdba0	sub	sp, sp, #0x80
00000000002bdba4	stp	x28, x27, [sp, #0x20]
00000000002bdba8	stp	x26, x25, [sp, #0x30]
00000000002bdbac	stp	x24, x23, [sp, #0x40]
00000000002bdbb0	stp	x22, x21, [sp, #0x50]
00000000002bdbb4	stp	x20, x19, [sp, #0x60]
00000000002bdbb8	stp	x29, x30, [sp, #0x70]
00000000002bdbbc	add	x29, sp, #0x70
00000000002bdbc0	stp	xzr, xzr, [sp, #0x8]
00000000002bdbc4	str	xzr, [sp, #0x18]
00000000002bdbc8	ldp	x24, x8, [x0, #0x40]
00000000002bdbcc	cmp	x24, x8
00000000002bdbd0	b.eq	0x2bdd58
00000000002bdbd4	mov	x19, x3
00000000002bdbd8	mov	x20, x2
00000000002bdbdc	mov	x21, x1
00000000002bdbe0	mov	x22, x0
00000000002bdbe4	add	x8, sp, #0x8
00000000002bdbe8	add	x23, x8, #0x10
00000000002bdbec	mov	x25, #0x7ffffffffffffff8
00000000002bdbf0	mov	x26, #0x1fffffffffffffff
00000000002bdbf4	ldr	x8, [x24]
00000000002bdbf8	ldrb	w9, [x8]
00000000002bdbfc	cbnz	w9, 0x2bdcac
00000000002bdc00	ldr	w9, [x8, #0x4]
00000000002bdc04	cmp	w9, w20
00000000002bdc08	b.ne	0x2bdcac
00000000002bdc0c	ldp	x9, x10, [sp, #0x10]
00000000002bdc10	cmp	x9, x10
00000000002bdc14	b.eq	0x2bdc24
00000000002bdc18	str	x8, [x9], #0x8
00000000002bdc1c	str	x9, [sp, #0x10]
00000000002bdc20	b	0x2bdcac
00000000002bdc24	ldr	x10, [sp, #0x8]
00000000002bdc28	sub	x9, x9, x10
00000000002bdc2c	asr	x27, x9, #3
00000000002bdc30	add	x10, x27, #0x1
00000000002bdc34	lsr	x11, x10, #61
00000000002bdc38	cbnz	x11, 0x2bdd4c
00000000002bdc3c	asr	x11, x9, #2
00000000002bdc40	cmp	x11, x10
00000000002bdc44	csel	x10, x11, x10, hi
00000000002bdc48	cmp	x9, x25
00000000002bdc4c	csel	x1, x10, x26, lo
00000000002bdc50	cbz	x1, 0x2bdc64
00000000002bdc54	mov	x0, x23
00000000002bdc58	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP24CNicknameConnectionPointEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000002bdc5c	ldr	x8, [x24]
00000000002bdc60	b	0x2bdc68
00000000002bdc64	mov	x0, #0x0
00000000002bdc68	add	x9, x0, x27, lsl #3
00000000002bdc6c	mov	x10, x9
00000000002bdc70	str	x8, [x10], #0x8
00000000002bdc74	ldp	x11, x8, [sp, #0x8]
00000000002bdc78	cmp	x8, x11
00000000002bdc7c	b.eq	0x2bdc94
00000000002bdc80	ldr	x12, [x8, #-0x8]!
00000000002bdc84	str	x12, [x9, #-0x8]!
00000000002bdc88	cmp	x8, x11
00000000002bdc8c	b.ne	0x2bdc80
00000000002bdc90	ldr	x8, [sp, #0x8]
00000000002bdc94	add	x11, x0, x1, lsl #3
00000000002bdc98	stp	x9, x10, [sp, #0x8]
00000000002bdc9c	str	x11, [sp, #0x18]
00000000002bdca0	cbz	x8, 0x2bdcac
00000000002bdca4	mov	x0, x8
00000000002bdca8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002bdcac	add	x24, x24, #0x8
00000000002bdcb0	ldr	x8, [x22, #0x48]
00000000002bdcb4	cmp	x24, x8
00000000002bdcb8	b.ne	0x2bdbf4
00000000002bdcbc	ldp	x8, x9, [sp, #0x8]
00000000002bdcc0	cmp	x8, x9
00000000002bdcc4	b.eq	0x2bdd58
00000000002bdcc8	sub	x10, x9, #0x8
00000000002bdccc	sub	x9, x9, x8
00000000002bdcd0	asr	x9, x9, #1
00000000002bdcd4	and	x9, x9, #0xfffffffffffffff8
00000000002bdcd8	add	x9, x8, x9
00000000002bdcdc	cmp	w19, #0x0
00000000002bdce0	csel	x8, x8, x9, ne
00000000002bdce4	cmp	w19, #0x1
00000000002bdce8	csel	x8, x10, x8, eq
00000000002bdcec	ldr	x8, [x8]
00000000002bdcf0	mov	w9, #0x1
00000000002bdcf4	strb	w9, [x8]
00000000002bdcf8	ldp	x10, x9, [x22, #0x18]
00000000002bdcfc	sub	x9, x9, x10
00000000002bdd00	lsr	x9, x9, #4
00000000002bdd04	str	w9, [x8, #0xc]
00000000002bdd08	mov	x0, x22
00000000002bdd0c	mov	x1, x21
00000000002bdd10	mov	x2, x20
00000000002bdd14	mov	x3, x19
00000000002bdd18	bl	__ZN14LabelGroupReal13AddConnectionEPS_i19preferredConnection
00000000002bdd1c	ldr	x0, [sp, #0x8]
00000000002bdd20	cbz	x0, 0x2bdd2c
00000000002bdd24	str	x0, [sp, #0x10]
00000000002bdd28	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002bdd2c	ldp	x29, x30, [sp, #0x70]
00000000002bdd30	ldp	x20, x19, [sp, #0x60]
00000000002bdd34	ldp	x22, x21, [sp, #0x50]
00000000002bdd38	ldp	x24, x23, [sp, #0x40]
00000000002bdd3c	ldp	x26, x25, [sp, #0x30]
00000000002bdd40	ldp	x28, x27, [sp, #0x20]
00000000002bdd44	add	sp, sp, #0x80
00000000002bdd48	ret
00000000002bdd4c	add	x0, sp, #0x8
00000000002bdd50	bl	__ZNKSt3__16vectorIP24CNicknameConnectionPointNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
00000000002bdd54	b	0x2bddb0
00000000002bdd58	mov	w0, #0x38
00000000002bdd5c	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000002bdd60	mov	x20, x0
00000000002bdd64	adrp	x8, 960 ; 0x67d000
00000000002bdd68	add	x8, x8, #0xd78
00000000002bdd6c	add	x8, x8, #0x10
00000000002bdd70	str	x8, [x0], #0x8
00000000002bdd74	adrp	x1, 855 ; 0x614000
00000000002bdd78	add	x1, x1, #0xcff ; literal pool for: ""
00000000002bdd7c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002bdd80	str	xzr, [x20, #0x20]
00000000002bdd84	adrp	x8, 728 ; 0x595000
00000000002bdd88	ldr	d0, [x8, #0x720]
00000000002bdd8c	str	d0, [x20, #0x28]
00000000002bdd90	mov	w8, #-0x1
00000000002bdd94	str	w8, [x20, #0x30]
00000000002bdd98	adrp	x1, 960 ; 0x67d000
00000000002bdd9c	add	x1, x1, #0xd50
00000000002bdda0	adrp	x2, -627 ; 0x4a000
00000000002bdda4	add	x2, x2, #0x8b4
00000000002bdda8	mov	x0, x20
00000000002bddac	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000002bddb0	brk	#0x1
00000000002bddb4	b	0x2bddd0
00000000002bddb8	b	0x2bddd0
00000000002bddbc	mov	x19, x0
00000000002bddc0	mov	x0, x20
00000000002bddc4	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000002bddc8	b	0x2bddd4
00000000002bddcc	b	0x2bddd0
00000000002bddd0	mov	x19, x0
00000000002bddd4	ldr	x0, [sp, #0x8]
00000000002bddd8	cbz	x0, 0x2bdde4
00000000002bdddc	str	x0, [sp, #0x10]
00000000002bdde0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002bdde4	mov	x0, x19
00000000002bdde8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LabelGroupNickname::GetConnectionNodeNumber(int) const`

- **符号原名**：`__ZNK18LabelGroupNickname23GetConnectionNodeNumberEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：63 行

```asm
00000000002bde38	stp	x20, x19, [sp, #-0x20]!
00000000002bde3c	stp	x29, x30, [sp, #0x10]
00000000002bde40	add	x29, sp, #0x10
00000000002bde44	tbnz	w1, #0x1f, 0x2bdedc
00000000002bde48	mov	w10, w1
00000000002bde4c	ldp	x9, x8, [x0, #0x40]
00000000002bde50	sub	x11, x8, x9
00000000002bde54	cmp	x10, x11, asr #3
00000000002bde58	b.hs	0x2bdedc
00000000002bde5c	cmp	x9, x8
00000000002bde60	b.eq	0x2bdec4
00000000002bde64	add	x10, x0, #0x60
00000000002bde68	ldr	x11, [x9]
00000000002bde6c	ldr	w12, [x11, #0xc]
00000000002bde70	cmp	w12, w1
00000000002bde74	b.ne	0x2bdeb8
00000000002bde78	ldr	x13, [x10]
00000000002bde7c	cbz	x13, 0x2bdeb8
00000000002bde80	ldr	w12, [x11, #0x8]
00000000002bde84	mov	x11, x10
00000000002bde88	ldr	w14, [x13, #0x1c]
00000000002bde8c	add	x15, x13, #0x8
00000000002bde90	cmp	w14, w12
00000000002bde94	csel	x14, x15, x13, lt
00000000002bde98	csel	x11, x11, x13, lt
00000000002bde9c	ldr	x13, [x14]
00000000002bdea0	cbnz	x13, 0x2bde88
00000000002bdea4	cmp	x11, x10
00000000002bdea8	b.eq	0x2bdeb8
00000000002bdeac	ldr	w13, [x11, #0x1c]
00000000002bdeb0	cmp	w12, w13
00000000002bdeb4	b.ge	0x2bded4
00000000002bdeb8	add	x9, x9, #0x8
00000000002bdebc	cmp	x9, x8
00000000002bdec0	b.ne	0x2bde68
00000000002bdec4	mov	w0, #0x1
00000000002bdec8	ldp	x29, x30, [sp, #0x10]
00000000002bdecc	ldp	x20, x19, [sp], #0x20
00000000002bded0	ret
00000000002bded4	ldr	w0, [x11, #0x20]
00000000002bded8	b	0x2bdec8
00000000002bdedc	mov	x20, x0
00000000002bdee0	mov	w0, #0x38
00000000002bdee4	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000002bdee8	mov	x19, x0
00000000002bdeec	ldr	x8, [x20, #0x38]
00000000002bdef0	add	x1, x8, #0x8
00000000002bdef4	mov	x2, #0x0
00000000002bdef8	mov	w3, #0x5
00000000002bdefc	mov	w4, #0x0
00000000002bdf00	mov	w5, #0x0
00000000002bdf04	bl	__ZN10ParseErrorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEm11ParseResultii
00000000002bdf08	adrp	x1, 960 ; 0x67d000
00000000002bdf0c	add	x1, x1, #0xd50
00000000002bdf10	adrp	x2, -627 ; 0x4a000
00000000002bdf14	add	x2, x2, #0x8b4
00000000002bdf18	mov	x0, x19
00000000002bdf1c	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000002bdf20	mov	x20, x0
00000000002bdf24	mov	x0, x19
00000000002bdf28	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000002bdf2c	mov	x0, x20
00000000002bdf30	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LabelGroupNickname::TestConnection(LabelGroupReal*, int, preferredConnection) const`

- **符号原名**：`__ZNK18LabelGroupNickname14TestConnectionEP14LabelGroupReali19preferredConnection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
00000000002bdb10	stp	x20, x19, [sp, #-0x20]!
00000000002bdb14	stp	x29, x30, [sp, #0x10]
00000000002bdb18	add	x29, sp, #0x10
00000000002bdb1c	ldp	x8, x9, [x0, #0x40]
00000000002bdb20	cmp	x8, x9
00000000002bdb24	b.eq	0x2bdb54
00000000002bdb28	ldr	x10, [x8]
00000000002bdb2c	ldrb	w11, [x10]
00000000002bdb30	cbnz	w11, 0x2bdb40
00000000002bdb34	ldr	w10, [x10, #0x4]
00000000002bdb38	cmp	w10, w2
00000000002bdb3c	b.eq	0x2bdb48
00000000002bdb40	add	x8, x8, #0x8
00000000002bdb44	b	0x2bdb20
00000000002bdb48	ldp	x29, x30, [sp, #0x10]
00000000002bdb4c	ldp	x20, x19, [sp], #0x20
00000000002bdb50	ret
00000000002bdb54	mov	w0, #0x38
00000000002bdb58	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000002bdb5c	mov	x19, x0
00000000002bdb60	mov	x1, #0x0
00000000002bdb64	mov	w2, #0x1
00000000002bdb68	mov	w3, #-0x1
00000000002bdb6c	mov	w4, #-0x1
00000000002bdb70	bl	__ZN10ParseErrorC1EPKc11ParseResultii
00000000002bdb74	adrp	x1, 960 ; 0x67d000
00000000002bdb78	add	x1, x1, #0xd50
00000000002bdb7c	adrp	x2, -627 ; 0x4a000
00000000002bdb80	add	x2, x2, #0x8b4
00000000002bdb84	mov	x0, x19
00000000002bdb88	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000002bdb8c	mov	x20, x0
00000000002bdb90	mov	x0, x19
00000000002bdb94	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000002bdb98	mov	x0, x20
00000000002bdb9c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LabelGroupNickname::Clone() const`

- **符号原名**：`__ZNK18LabelGroupNickname5CloneEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
00000000002be670	stp	x20, x19, [sp, #-0x20]!
00000000002be674	stp	x29, x30, [sp, #0x10]
00000000002be678	add	x29, sp, #0x10
00000000002be67c	mov	x20, x0
00000000002be680	mov	w0, #0x70
00000000002be684	bl	0x5759bc ; symbol stub for: __Znwm
00000000002be688	mov	x19, x0
00000000002be68c	ldr	x1, [x20, #0x38]
00000000002be690	bl	__ZN18LabelGroupNicknameC2EP8NicknamePK6CDText
00000000002be694	ldr	x8, [x20, #0x8]
00000000002be698	str	x8, [x19, #0x8]
00000000002be69c	mov	x0, x19
00000000002be6a0	mov	x1, x20
00000000002be6a4	bl	__ZN14LabelGroupReal19CopyConnectionsFromEPKS_
00000000002be6a8	mov	x0, x19
00000000002be6ac	ldp	x29, x30, [sp, #0x10]
00000000002be6b0	ldp	x20, x19, [sp], #0x20
00000000002be6b4	ret
00000000002be6b8	mov	x20, x0
00000000002be6bc	ldr	x8, [x19]
00000000002be6c0	ldr	x8, [x8, #0x10]
00000000002be6c4	mov	x0, x19
00000000002be6c8	blr	x8
00000000002be6cc	b	0x2be6dc
00000000002be6d0	mov	x20, x0
00000000002be6d4	mov	x0, x19
00000000002be6d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002be6dc	mov	x0, x20
00000000002be6e0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LabelGroupNickname::clearConnectionPoints()`

- **符号原名**：`__ZN18LabelGroupNickname21clearConnectionPointsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
00000000002bdac4	stp	x20, x19, [sp, #-0x20]!
00000000002bdac8	stp	x29, x30, [sp, #0x10]
00000000002bdacc	add	x29, sp, #0x10
00000000002bdad0	mov	x19, x0
00000000002bdad4	ldp	x20, x8, [x0, #0x40]
00000000002bdad8	cmp	x20, x8
00000000002bdadc	b.eq	0x2bdb00
00000000002bdae0	ldr	x0, [x20]
00000000002bdae4	cbz	x0, 0x2bdaf0
00000000002bdae8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002bdaec	ldr	x8, [x19, #0x48]
00000000002bdaf0	add	x20, x20, #0x8
00000000002bdaf4	cmp	x20, x8
00000000002bdaf8	b.ne	0x2bdae0
00000000002bdafc	ldr	x20, [x19, #0x40]
00000000002bdb00	str	x20, [x19, #0x48]
00000000002bdb04	ldp	x29, x30, [sp, #0x10]
00000000002bdb08	ldp	x20, x19, [sp], #0x20
00000000002bdb0c	ret
```

### `LabelGroupNickname::GetAvailableValences(int*, int*) const`

- **符号原名**：`__ZNK18LabelGroupNickname20GetAvailableValencesEPiS0_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
00000000002bddec	str	wzr, [x2]
00000000002bddf0	str	wzr, [x1]
00000000002bddf4	ldp	x8, x9, [x0, #0x40]
00000000002bddf8	cmp	x8, x9
00000000002bddfc	b.eq	0x2bde34
00000000002bde00	ldr	x10, [x8]
00000000002bde04	ldrb	w11, [x10]
00000000002bde08	cbnz	w11, 0x2bde2c
00000000002bde0c	ldr	w11, [x10, #0x4]
00000000002bde10	ldr	w12, [x1]
00000000002bde14	add	w11, w12, w11
00000000002bde18	str	w11, [x1]
00000000002bde1c	ldr	w10, [x10, #0x4]
00000000002bde20	ldr	w11, [x2]
00000000002bde24	add	w10, w11, w10
00000000002bde28	str	w10, [x2]
00000000002bde2c	add	x8, x8, #0x8
00000000002bde30	b	0x2bddf8
00000000002bde34	ret
```

### `LabelGroupNickname::~LabelGroupNickname()`

- **符号原名**：`__ZN18LabelGroupNicknameD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
00000000002be95c	stp	x20, x19, [sp, #-0x20]!
00000000002be960	stp	x29, x30, [sp, #0x10]
00000000002be964	add	x29, sp, #0x10
00000000002be968	mov	x19, x0
00000000002be96c	adrp	x8, 989 ; 0x69b000
00000000002be970	add	x8, x8, #0x110
00000000002be974	str	x8, [x0]
00000000002be978	bl	__ZN18LabelGroupNickname21clearConnectionPointsEv
00000000002be97c	add	x0, x19, #0x58
00000000002be980	ldr	x1, [x19, #0x60]
00000000002be984	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002be988	ldr	x0, [x19, #0x40]
00000000002be98c	cbz	x0, 0x2be998
00000000002be990	str	x0, [x19, #0x48]
00000000002be994	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002be998	mov	x0, x19
00000000002be99c	ldp	x29, x30, [sp, #0x10]
00000000002be9a0	ldp	x20, x19, [sp], #0x20
00000000002be9a4	b	__ZN14LabelGroupRealD2Ev
```

### `LabelGroupNickname::~LabelGroupNickname()`

- **符号原名**：`__ZN18LabelGroupNicknameD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000002be948	stp	x29, x30, [sp, #-0x10]!
00000000002be94c	mov	x29, sp
00000000002be950	bl	__ZN18LabelGroupNicknameD2Ev
00000000002be954	ldp	x29, x30, [sp], #0x10
00000000002be958	b	0x5759a4 ; symbol stub for: __ZdlPv
```

