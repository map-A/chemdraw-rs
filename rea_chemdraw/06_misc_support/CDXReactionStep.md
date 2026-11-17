# 类反汇编规范：`CDXReactionStep`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：14

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXReactionStep::CDXReactionStep(int)` | 19 | Medium |
| `CDXReactionStep::CDXReactionStep(int)` | 19 | Medium |
| `CDXReactionStep::CDXReactionStep(CDXReactionStep const&)` | 145 | Complex |
| `CDXReactionStep::CDXReactionStep(CDXReactionStep const&)` | 1 | Trivial/Inline |
| `CDXReactionStep::~CDXReactionStep()` | 47 | Complex |
| `CDXReactionStep::~CDXReactionStep()` | 1 | Trivial/Inline |
| `CDXReactionStep::~CDXReactionStep()` | 5 | Medium |
| `CDXReactionStep::Clone() const` | 18 | Medium |
| `CDXReactionStep::XMLObjectName() const` | 4 | Trivial/Inline |
| `CDXReactionStep::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)` | 717 | Complex |
| `CDXReactionStep::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 505 | Complex |
| `CDXReactionStep::WriteAttributesTo(CDXDataSink&) const` | 185 | Complex |
| `CDXReactionStep::XMLWriteAttributes(XMLDataSink&) const` | 648 | Complex |
| `CDXReactionStep::GetTag() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXReactionStep::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)`

- **符号原名**：`__ZN15CDXReactionStep14StoreAttributeER13CDXDataSourcetm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：717 行

```asm
00000000006cb048	stp	x28, x27, [sp, #-0x60]!
00000000006cb04c	stp	x26, x25, [sp, #0x10]
00000000006cb050	stp	x24, x23, [sp, #0x20]
00000000006cb054	stp	x22, x21, [sp, #0x30]
00000000006cb058	stp	x20, x19, [sp, #0x40]
00000000006cb05c	stp	x29, x30, [sp, #0x50]
00000000006cb060	add	x29, sp, #0x50
00000000006cb064	mov	x21, x3
00000000006cb068	mov	x19, x1
00000000006cb06c	mov	x20, x0
00000000006cb070	sub	w8, w2, #0xc00
00000000006cb074	cmp	w8, #0x8
00000000006cb078	b.hi	0x6cb7cc
00000000006cb07c	adrp	x9, 671 ; 0x96a000
00000000006cb080	add	x9, x9, #0x20a
00000000006cb084	adr	x10, #16
00000000006cb088	ldrh	w11, [x9, x8, lsl #1]
00000000006cb08c	add	x10, x10, x11, lsl #2
00000000006cb090	br	x10
00000000006cb094	tst	x21, #0x7
00000000006cb098	b.ne	0x6cba28
00000000006cb09c	mov	x22, x20
00000000006cb0a0	ldr	x8, [x22, #0xc0]!
00000000006cb0a4	str	x8, [x22, #0x8]
00000000006cb0a8	cmp	x21, #0x8
00000000006cb0ac	b.lo	0x6cb8ec
00000000006cb0b0	lsr	x24, x21, #3
00000000006cb0b4	add	x21, x20, #0xd0
00000000006cb0b8	mov	x25, #0x7ffffffffffffff8
00000000006cb0bc	mov	x26, #0x1fffffffffffffff
00000000006cb0c0	mov	x0, x19
00000000006cb0c4	bl	__ZN13CDXDataSource9GetUINT32Ev
00000000006cb0c8	mov	x23, x0
00000000006cb0cc	mov	x0, x19
00000000006cb0d0	bl	__ZN13CDXDataSource9GetUINT32Ev
00000000006cb0d4	tbnz	w23, #0x1f, 0x6cb918
00000000006cb0d8	tbnz	w0, #0x1f, 0x6cb918
00000000006cb0dc	mov	w23, w23
00000000006cb0e0	bfi	x23, x0, #32, #32
00000000006cb0e4	ldp	x9, x8, [x20, #0xc8]
00000000006cb0e8	cmp	x9, x8
00000000006cb0ec	b.hs	0x6cb0fc
00000000006cb0f0	str	x23, [x9], #0x8
00000000006cb0f4	str	x9, [x20, #0xc8]
00000000006cb0f8	b	0x6cb184
00000000006cb0fc	ldr	x10, [x22]
00000000006cb100	sub	x9, x9, x10
00000000006cb104	asr	x27, x9, #3
00000000006cb108	add	x9, x27, #0x1
00000000006cb10c	lsr	x11, x9, #61
00000000006cb110	cbnz	x11, 0x6cb910
00000000006cb114	sub	x8, x8, x10
00000000006cb118	asr	x10, x8, #2
00000000006cb11c	cmp	x10, x9
00000000006cb120	csel	x9, x10, x9, hi
00000000006cb124	cmp	x8, x25
00000000006cb128	csel	x1, x9, x26, lo
00000000006cb12c	cbz	x1, 0x6cb13c
00000000006cb130	mov	x0, x21
00000000006cb134	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_4pairIiiEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000006cb138	b	0x6cb140
00000000006cb13c	mov	x0, #0x0
00000000006cb140	add	x9, x0, x27, lsl #3
00000000006cb144	mov	x10, x9
00000000006cb148	str	x23, [x10], #0x8
00000000006cb14c	ldp	x11, x8, [x20, #0xc0]
00000000006cb150	cmp	x8, x11
00000000006cb154	b.eq	0x6cb16c
00000000006cb158	ldr	x12, [x8, #-0x8]!
00000000006cb15c	str	x12, [x9, #-0x8]!
00000000006cb160	cmp	x8, x11
00000000006cb164	b.ne	0x6cb158
00000000006cb168	ldr	x8, [x22]
00000000006cb16c	add	x11, x0, x1, lsl #3
00000000006cb170	stp	x9, x10, [x20, #0xc0]
00000000006cb174	str	x11, [x20, #0xd0]
00000000006cb178	cbz	x8, 0x6cb184
00000000006cb17c	mov	x0, x8
00000000006cb180	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006cb184	sub	x24, x24, #0x1
00000000006cb188	cbnz	x24, 0x6cb0c0
00000000006cb18c	b	0x6cb8ec
00000000006cb190	tst	x21, #0x3
00000000006cb194	b.ne	0x6cba44
00000000006cb198	add	x22, x20, #0x30
00000000006cb19c	mov	x0, x22
00000000006cb1a0	mov	x1, #0x0
00000000006cb1a4	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEm
00000000006cb1a8	cmp	x21, #0x4
00000000006cb1ac	b.lo	0x6cb8ec
00000000006cb1b0	lsr	x24, x21, #2
00000000006cb1b4	add	x21, x20, #0x40
00000000006cb1b8	mov	x25, #0x7ffffffffffffffc
00000000006cb1bc	mov	x26, #0x3fffffffffffffff
00000000006cb1c0	mov	x0, x19
00000000006cb1c4	bl	__ZN13CDXDataSource9GetUINT32Ev
00000000006cb1c8	tbnz	w0, #0x1f, 0x6cb934
00000000006cb1cc	mov	x23, x0
00000000006cb1d0	ldp	x9, x8, [x20, #0x38]
00000000006cb1d4	cmp	x9, x8
00000000006cb1d8	b.eq	0x6cb1e8
00000000006cb1dc	str	w23, [x9], #0x4
00000000006cb1e0	str	x9, [x20, #0x38]
00000000006cb1e4	b	0x6cb264
00000000006cb1e8	ldr	x0, [x22]
00000000006cb1ec	sub	x8, x9, x0
00000000006cb1f0	asr	x27, x8, #2
00000000006cb1f4	add	x10, x27, #0x1
00000000006cb1f8	lsr	x11, x10, #62
00000000006cb1fc	cbnz	x11, 0x6cb908
00000000006cb200	asr	x11, x8, #1
00000000006cb204	cmp	x11, x10
00000000006cb208	csel	x10, x11, x10, hi
00000000006cb20c	cmp	x8, x25
00000000006cb210	csel	x1, x10, x26, lo
00000000006cb214	cbz	x1, 0x6cb22c
00000000006cb218	mov	x0, x21
00000000006cb21c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000006cb220	mov	x8, x0
00000000006cb224	ldp	x0, x9, [x20, #0x30]
00000000006cb228	b	0x6cb230
00000000006cb22c	mov	x8, #0x0
00000000006cb230	add	x10, x8, x27, lsl #2
00000000006cb234	mov	x11, x10
00000000006cb238	str	w23, [x11], #0x4
00000000006cb23c	cmp	x9, x0
00000000006cb240	b.eq	0x6cb250
00000000006cb244	ldr	w12, [x9, #-0x4]!
00000000006cb248	str	w12, [x10, #-0x4]!
00000000006cb24c	b	0x6cb23c
00000000006cb250	add	x8, x8, x1, lsl #2
00000000006cb254	stp	x10, x11, [x20, #0x30]
00000000006cb258	str	x8, [x20, #0x40]
00000000006cb25c	cbz	x0, 0x6cb264
00000000006cb260	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006cb264	sub	x24, x24, #0x1
00000000006cb268	cbnz	x24, 0x6cb1c0
00000000006cb26c	b	0x6cb8ec
00000000006cb270	tst	x21, #0x3
00000000006cb274	b.ne	0x6cba60
00000000006cb278	add	x22, x20, #0x48
00000000006cb27c	mov	x0, x22
00000000006cb280	mov	x1, #0x0
00000000006cb284	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEm
00000000006cb288	cmp	x21, #0x4
00000000006cb28c	b.lo	0x6cb8ec
00000000006cb290	lsr	x24, x21, #2
00000000006cb294	add	x21, x20, #0x58
00000000006cb298	mov	x25, #0x7ffffffffffffffc
00000000006cb29c	mov	x26, #0x3fffffffffffffff
00000000006cb2a0	mov	x0, x19
00000000006cb2a4	bl	__ZN13CDXDataSource9GetUINT32Ev
00000000006cb2a8	tbnz	w0, #0x1f, 0x6cb950
00000000006cb2ac	mov	x23, x0
00000000006cb2b0	ldp	x9, x8, [x20, #0x50]
00000000006cb2b4	cmp	x9, x8
00000000006cb2b8	b.eq	0x6cb2c8
00000000006cb2bc	str	w23, [x9], #0x4
00000000006cb2c0	str	x9, [x20, #0x50]
00000000006cb2c4	b	0x6cb344
00000000006cb2c8	ldr	x0, [x22]
00000000006cb2cc	sub	x8, x9, x0
00000000006cb2d0	asr	x27, x8, #2
00000000006cb2d4	add	x10, x27, #0x1
00000000006cb2d8	lsr	x11, x10, #62
00000000006cb2dc	cbnz	x11, 0x6cb908
00000000006cb2e0	asr	x11, x8, #1
00000000006cb2e4	cmp	x11, x10
00000000006cb2e8	csel	x10, x11, x10, hi
00000000006cb2ec	cmp	x8, x25
00000000006cb2f0	csel	x1, x10, x26, lo
00000000006cb2f4	cbz	x1, 0x6cb30c
00000000006cb2f8	mov	x0, x21
00000000006cb2fc	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000006cb300	mov	x8, x0
00000000006cb304	ldp	x0, x9, [x20, #0x48]
00000000006cb308	b	0x6cb310
00000000006cb30c	mov	x8, #0x0
00000000006cb310	add	x10, x8, x27, lsl #2
00000000006cb314	mov	x11, x10
00000000006cb318	str	w23, [x11], #0x4
00000000006cb31c	cmp	x9, x0
00000000006cb320	b.eq	0x6cb330
00000000006cb324	ldr	w12, [x9, #-0x4]!
00000000006cb328	str	w12, [x10, #-0x4]!
00000000006cb32c	b	0x6cb31c
00000000006cb330	add	x8, x8, x1, lsl #2
00000000006cb334	stp	x10, x11, [x20, #0x48]
00000000006cb338	str	x8, [x20, #0x58]
00000000006cb33c	cbz	x0, 0x6cb344
00000000006cb340	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006cb344	sub	x24, x24, #0x1
00000000006cb348	cbnz	x24, 0x6cb2a0
00000000006cb34c	b	0x6cb8ec
00000000006cb350	tst	x21, #0x3
00000000006cb354	b.ne	0x6cba7c
00000000006cb358	add	x22, x20, #0x60
00000000006cb35c	mov	x0, x22
00000000006cb360	mov	x1, #0x0
00000000006cb364	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEm
00000000006cb368	cmp	x21, #0x4
00000000006cb36c	b.lo	0x6cb8ec
00000000006cb370	lsr	x24, x21, #2
00000000006cb374	add	x21, x20, #0x70
00000000006cb378	mov	x25, #0x7ffffffffffffffc
00000000006cb37c	mov	x26, #0x3fffffffffffffff
00000000006cb380	mov	x0, x19
00000000006cb384	bl	__ZN13CDXDataSource9GetUINT32Ev
00000000006cb388	tbnz	w0, #0x1f, 0x6cb96c
00000000006cb38c	mov	x23, x0
00000000006cb390	ldp	x9, x8, [x20, #0x68]
00000000006cb394	cmp	x9, x8
00000000006cb398	b.eq	0x6cb3a8
00000000006cb39c	str	w23, [x9], #0x4
00000000006cb3a0	str	x9, [x20, #0x68]
00000000006cb3a4	b	0x6cb424
00000000006cb3a8	ldr	x0, [x22]
00000000006cb3ac	sub	x8, x9, x0
00000000006cb3b0	asr	x27, x8, #2
00000000006cb3b4	add	x10, x27, #0x1
00000000006cb3b8	lsr	x11, x10, #62
00000000006cb3bc	cbnz	x11, 0x6cb908
00000000006cb3c0	asr	x11, x8, #1
00000000006cb3c4	cmp	x11, x10
00000000006cb3c8	csel	x10, x11, x10, hi
00000000006cb3cc	cmp	x8, x25
00000000006cb3d0	csel	x1, x10, x26, lo
00000000006cb3d4	cbz	x1, 0x6cb3ec
00000000006cb3d8	mov	x0, x21
00000000006cb3dc	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000006cb3e0	mov	x8, x0
00000000006cb3e4	ldp	x0, x9, [x20, #0x60]
00000000006cb3e8	b	0x6cb3f0
00000000006cb3ec	mov	x8, #0x0
00000000006cb3f0	add	x10, x8, x27, lsl #2
00000000006cb3f4	mov	x11, x10
00000000006cb3f8	str	w23, [x11], #0x4
00000000006cb3fc	cmp	x9, x0
00000000006cb400	b.eq	0x6cb410
00000000006cb404	ldr	w12, [x9, #-0x4]!
00000000006cb408	str	w12, [x10, #-0x4]!
00000000006cb40c	b	0x6cb3fc
00000000006cb410	add	x8, x8, x1, lsl #2
00000000006cb414	stp	x10, x11, [x20, #0x60]
00000000006cb418	str	x8, [x20, #0x70]
00000000006cb41c	cbz	x0, 0x6cb424
00000000006cb420	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006cb424	sub	x24, x24, #0x1
00000000006cb428	cbnz	x24, 0x6cb380
00000000006cb42c	b	0x6cb8ec
; ... (truncated 467 instructions)
```

### `CDXReactionStep::XMLWriteAttributes(XMLDataSink&) const`

- **符号原名**：`__ZNK15CDXReactionStep18XMLWriteAttributesER11XMLDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：648 行

```asm
00000000006cc668	sub	sp, sp, #0x60
00000000006cc66c	stp	x24, x23, [sp, #0x20]
00000000006cc670	stp	x22, x21, [sp, #0x30]
00000000006cc674	stp	x20, x19, [sp, #0x40]
00000000006cc678	stp	x29, x30, [sp, #0x50]
00000000006cc67c	add	x29, sp, #0x50
00000000006cc680	mov	x19, x1
00000000006cc684	mov	x20, x0
00000000006cc688	bl	__ZNK9CDXObject18XMLWriteAttributesER11XMLDataSink
00000000006cc68c	mov	x21, x20
00000000006cc690	ldp	x8, x9, [x21, #0x30]!
00000000006cc694	cmp	x8, x9
00000000006cc698	b.eq	0x6cc780
00000000006cc69c	ldr	x22, [x19]
00000000006cc6a0	adrp	x1, 585 ; 0x915000
00000000006cc6a4	add	x1, x1, #0x6c1 ; literal pool for: " "
00000000006cc6a8	add	x23, sp, #0x8
00000000006cc6ac	add	x0, sp, #0x8
00000000006cc6b0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006cc6b4	ldrb	w8, [sp, #0x1f]
00000000006cc6b8	sxtb	w9, w8
00000000006cc6bc	ldp	x10, x11, [sp, #0x8]
00000000006cc6c0	cmp	w9, #0x0
00000000006cc6c4	csel	x1, x10, x23, lt
00000000006cc6c8	csel	x2, x11, x8, lt
00000000006cc6cc	mov	x0, x22
00000000006cc6d0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006cc6d4	mov	x22, x0
00000000006cc6d8	mov	w0, #0xc01
00000000006cc6dc	bl	__Z18CDXMLAttributeNamet
00000000006cc6e0	ldrb	w8, [x0, #0x17]
00000000006cc6e4	sxtb	w9, w8
00000000006cc6e8	ldp	x10, x11, [x0]
00000000006cc6ec	cmp	w9, #0x0
00000000006cc6f0	csel	x1, x10, x0, lt
00000000006cc6f4	csel	x2, x11, x8, lt
00000000006cc6f8	mov	x0, x22
00000000006cc6fc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006cc700	adrp	x1, 585 ; 0x915000
00000000006cc704	add	x1, x1, #0x6c3 ; literal pool for: "=\""
00000000006cc708	mov	w2, #0x2
00000000006cc70c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006cc710	ldrsb	w8, [sp, #0x1f]
00000000006cc714	tbz	w8, #0x1f, 0x6cc720
00000000006cc718	ldr	x0, [sp, #0x8]
00000000006cc71c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006cc720	ldr	x0, [x19]
00000000006cc724	mov	x1, x21
00000000006cc728	bl	__ZlsIiERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEES5_RKNS0_6vectorIT_NS0_9allocatorIS7_EEEE
00000000006cc72c	ldr	x0, [x19]
00000000006cc730	adrp	x1, 585 ; 0x915000
00000000006cc734	add	x1, x1, #0x2e4 ; literal pool for: "\""
00000000006cc738	mov	w2, #0x1
00000000006cc73c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006cc740	mov	x21, x0
00000000006cc744	add	x22, sp, #0x8
00000000006cc748	add	x8, sp, #0x8
00000000006cc74c	bl	__Z10GetTextEOLv
00000000006cc750	ldrb	w8, [sp, #0x1f]
00000000006cc754	sxtb	w9, w8
00000000006cc758	ldp	x10, x11, [sp, #0x8]
00000000006cc75c	cmp	w9, #0x0
00000000006cc760	csel	x1, x10, x22, lt
00000000006cc764	csel	x2, x11, x8, lt
00000000006cc768	mov	x0, x21
00000000006cc76c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006cc770	ldrsb	w8, [sp, #0x1f]
00000000006cc774	tbz	w8, #0x1f, 0x6cc780
00000000006cc778	ldr	x0, [sp, #0x8]
00000000006cc77c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006cc780	mov	x21, x20
00000000006cc784	ldp	x8, x9, [x21, #0x48]!
00000000006cc788	cmp	x8, x9
00000000006cc78c	b.eq	0x6cc874
00000000006cc790	ldr	x22, [x19]
00000000006cc794	adrp	x1, 585 ; 0x915000
00000000006cc798	add	x1, x1, #0x6c1 ; literal pool for: " "
00000000006cc79c	add	x23, sp, #0x8
00000000006cc7a0	add	x0, sp, #0x8
00000000006cc7a4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006cc7a8	ldrb	w8, [sp, #0x1f]
00000000006cc7ac	sxtb	w9, w8
00000000006cc7b0	ldp	x10, x11, [sp, #0x8]
00000000006cc7b4	cmp	w9, #0x0
00000000006cc7b8	csel	x1, x10, x23, lt
00000000006cc7bc	csel	x2, x11, x8, lt
00000000006cc7c0	mov	x0, x22
00000000006cc7c4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006cc7c8	mov	x22, x0
00000000006cc7cc	mov	w0, #0xc02
00000000006cc7d0	bl	__Z18CDXMLAttributeNamet
00000000006cc7d4	ldrb	w8, [x0, #0x17]
00000000006cc7d8	sxtb	w9, w8
00000000006cc7dc	ldp	x10, x11, [x0]
00000000006cc7e0	cmp	w9, #0x0
00000000006cc7e4	csel	x1, x10, x0, lt
00000000006cc7e8	csel	x2, x11, x8, lt
00000000006cc7ec	mov	x0, x22
00000000006cc7f0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006cc7f4	adrp	x1, 585 ; 0x915000
00000000006cc7f8	add	x1, x1, #0x6c3 ; literal pool for: "=\""
00000000006cc7fc	mov	w2, #0x2
00000000006cc800	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006cc804	ldrsb	w8, [sp, #0x1f]
00000000006cc808	tbz	w8, #0x1f, 0x6cc814
00000000006cc80c	ldr	x0, [sp, #0x8]
00000000006cc810	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006cc814	ldr	x0, [x19]
00000000006cc818	mov	x1, x21
00000000006cc81c	bl	__ZlsIiERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEES5_RKNS0_6vectorIT_NS0_9allocatorIS7_EEEE
00000000006cc820	ldr	x0, [x19]
00000000006cc824	adrp	x1, 585 ; 0x915000
00000000006cc828	add	x1, x1, #0x2e4 ; literal pool for: "\""
00000000006cc82c	mov	w2, #0x1
00000000006cc830	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006cc834	mov	x21, x0
00000000006cc838	add	x22, sp, #0x8
00000000006cc83c	add	x8, sp, #0x8
00000000006cc840	bl	__Z10GetTextEOLv
00000000006cc844	ldrb	w8, [sp, #0x1f]
00000000006cc848	sxtb	w9, w8
00000000006cc84c	ldp	x10, x11, [sp, #0x8]
00000000006cc850	cmp	w9, #0x0
00000000006cc854	csel	x1, x10, x22, lt
00000000006cc858	csel	x2, x11, x8, lt
00000000006cc85c	mov	x0, x21
00000000006cc860	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006cc864	ldrsb	w8, [sp, #0x1f]
00000000006cc868	tbz	w8, #0x1f, 0x6cc874
00000000006cc86c	ldr	x0, [sp, #0x8]
00000000006cc870	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006cc874	mov	x21, x20
00000000006cc878	ldp	x8, x9, [x21, #0x60]!
00000000006cc87c	cmp	x8, x9
00000000006cc880	b.eq	0x6cc968
00000000006cc884	ldr	x22, [x19]
00000000006cc888	adrp	x1, 585 ; 0x915000
00000000006cc88c	add	x1, x1, #0x6c1 ; literal pool for: " "
00000000006cc890	add	x23, sp, #0x8
00000000006cc894	add	x0, sp, #0x8
00000000006cc898	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006cc89c	ldrb	w8, [sp, #0x1f]
00000000006cc8a0	sxtb	w9, w8
00000000006cc8a4	ldp	x10, x11, [sp, #0x8]
00000000006cc8a8	cmp	w9, #0x0
00000000006cc8ac	csel	x1, x10, x23, lt
00000000006cc8b0	csel	x2, x11, x8, lt
00000000006cc8b4	mov	x0, x22
00000000006cc8b8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006cc8bc	mov	x22, x0
00000000006cc8c0	mov	w0, #0xc03
00000000006cc8c4	bl	__Z18CDXMLAttributeNamet
00000000006cc8c8	ldrb	w8, [x0, #0x17]
00000000006cc8cc	sxtb	w9, w8
00000000006cc8d0	ldp	x10, x11, [x0]
00000000006cc8d4	cmp	w9, #0x0
00000000006cc8d8	csel	x1, x10, x0, lt
00000000006cc8dc	csel	x2, x11, x8, lt
00000000006cc8e0	mov	x0, x22
00000000006cc8e4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006cc8e8	adrp	x1, 585 ; 0x915000
00000000006cc8ec	add	x1, x1, #0x6c3 ; literal pool for: "=\""
00000000006cc8f0	mov	w2, #0x2
00000000006cc8f4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006cc8f8	ldrsb	w8, [sp, #0x1f]
00000000006cc8fc	tbz	w8, #0x1f, 0x6cc908
00000000006cc900	ldr	x0, [sp, #0x8]
00000000006cc904	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006cc908	ldr	x0, [x19]
00000000006cc90c	mov	x1, x21
00000000006cc910	bl	__ZlsIiERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEES5_RKNS0_6vectorIT_NS0_9allocatorIS7_EEEE
00000000006cc914	ldr	x0, [x19]
00000000006cc918	adrp	x1, 585 ; 0x915000
00000000006cc91c	add	x1, x1, #0x2e4 ; literal pool for: "\""
00000000006cc920	mov	w2, #0x1
00000000006cc924	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006cc928	mov	x21, x0
00000000006cc92c	add	x22, sp, #0x8
00000000006cc930	add	x8, sp, #0x8
00000000006cc934	bl	__Z10GetTextEOLv
00000000006cc938	ldrb	w8, [sp, #0x1f]
00000000006cc93c	sxtb	w9, w8
00000000006cc940	ldp	x10, x11, [sp, #0x8]
00000000006cc944	cmp	w9, #0x0
00000000006cc948	csel	x1, x10, x22, lt
00000000006cc94c	csel	x2, x11, x8, lt
00000000006cc950	mov	x0, x21
00000000006cc954	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006cc958	ldrsb	w8, [sp, #0x1f]
00000000006cc95c	tbz	w8, #0x1f, 0x6cc968
00000000006cc960	ldr	x0, [sp, #0x8]
00000000006cc964	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006cc968	mov	x21, x20
00000000006cc96c	ldp	x8, x9, [x21, #0x78]!
00000000006cc970	cmp	x8, x9
00000000006cc974	b.eq	0x6cca5c
00000000006cc978	ldr	x22, [x19]
00000000006cc97c	adrp	x1, 585 ; 0x915000
00000000006cc980	add	x1, x1, #0x6c1 ; literal pool for: " "
00000000006cc984	add	x23, sp, #0x8
00000000006cc988	add	x0, sp, #0x8
00000000006cc98c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006cc990	ldrb	w8, [sp, #0x1f]
00000000006cc994	sxtb	w9, w8
00000000006cc998	ldp	x10, x11, [sp, #0x8]
00000000006cc99c	cmp	w9, #0x0
00000000006cc9a0	csel	x1, x10, x23, lt
00000000006cc9a4	csel	x2, x11, x8, lt
00000000006cc9a8	mov	x0, x22
00000000006cc9ac	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006cc9b0	mov	x22, x0
00000000006cc9b4	mov	w0, #0xc04
00000000006cc9b8	bl	__Z18CDXMLAttributeNamet
00000000006cc9bc	ldrb	w8, [x0, #0x17]
00000000006cc9c0	sxtb	w9, w8
00000000006cc9c4	ldp	x10, x11, [x0]
00000000006cc9c8	cmp	w9, #0x0
00000000006cc9cc	csel	x1, x10, x0, lt
00000000006cc9d0	csel	x2, x11, x8, lt
00000000006cc9d4	mov	x0, x22
00000000006cc9d8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006cc9dc	adrp	x1, 585 ; 0x915000
00000000006cc9e0	add	x1, x1, #0x6c3 ; literal pool for: "=\""
00000000006cc9e4	mov	w2, #0x2
00000000006cc9e8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006cc9ec	ldrsb	w8, [sp, #0x1f]
00000000006cc9f0	tbz	w8, #0x1f, 0x6cc9fc
00000000006cc9f4	ldr	x0, [sp, #0x8]
00000000006cc9f8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006cc9fc	ldr	x0, [x19]
00000000006cca00	mov	x1, x21
00000000006cca04	bl	__ZlsIiERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEES5_RKNS0_6vectorIT_NS0_9allocatorIS7_EEEE
00000000006cca08	ldr	x0, [x19]
00000000006cca0c	adrp	x1, 585 ; 0x915000
00000000006cca10	add	x1, x1, #0x2e4 ; literal pool for: "\""
00000000006cca14	mov	w2, #0x1
00000000006cca18	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006cca1c	mov	x21, x0
00000000006cca20	add	x22, sp, #0x8
00000000006cca24	add	x8, sp, #0x8
00000000006cca28	bl	__Z10GetTextEOLv
00000000006cca2c	ldrb	w8, [sp, #0x1f]
00000000006cca30	sxtb	w9, w8
00000000006cca34	ldp	x10, x11, [sp, #0x8]
00000000006cca38	cmp	w9, #0x0
00000000006cca3c	csel	x1, x10, x22, lt
00000000006cca40	csel	x2, x11, x8, lt
00000000006cca44	mov	x0, x21
00000000006cca48	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006cca4c	ldrsb	w8, [sp, #0x1f]
; ... (truncated 398 instructions)
```

### `CDXReactionStep::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN15CDXReactionStep17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：505 行

```asm
00000000006cbba0	sub	sp, sp, #0x1f0
00000000006cbba4	stp	x28, x27, [sp, #0x190]
00000000006cbba8	stp	x26, x25, [sp, #0x1a0]
00000000006cbbac	stp	x24, x23, [sp, #0x1b0]
00000000006cbbb0	stp	x22, x21, [sp, #0x1c0]
00000000006cbbb4	stp	x20, x19, [sp, #0x1d0]
00000000006cbbb8	stp	x29, x30, [sp, #0x1e0]
00000000006cbbbc	add	x29, sp, #0x1e0
00000000006cbbc0	mov	x19, x0
00000000006cbbc4	sub	w8, w1, #0xc00
00000000006cbbc8	cmp	w8, #0x8
00000000006cbbcc	b.hi	0x6cc1a8
00000000006cbbd0	adrp	x9, 671 ; 0x96a000
00000000006cbbd4	add	x9, x9, #0x21c
00000000006cbbd8	adr	x10, #16
00000000006cbbdc	ldrh	w11, [x9, x8, lsl #1]
00000000006cbbe0	add	x10, x10, x11, lsl #2
00000000006cbbe4	br	x10
00000000006cbbe8	add	x23, sp, #0x60
00000000006cbbec	add	x0, sp, #0x60
00000000006cbbf0	mov	x1, x2
00000000006cbbf4	mov	w2, #0x8
00000000006cbbf8	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000006cbbfc	mov	x20, x19
00000000006cbc00	ldr	x8, [x20, #0xc0]!
00000000006cbc04	str	x8, [x20, #0x8]
00000000006cbc08	ldr	x8, [sp, #0x60]
00000000006cbc0c	ldur	x8, [x8, #-0x18]
00000000006cbc10	add	x8, x23, x8
00000000006cbc14	ldrb	w8, [x8, #0x20]
00000000006cbc18	tbnz	w8, #0x1, 0x6cc148
00000000006cbc1c	sub	x8, x29, #0x68
00000000006cbc20	orr	x21, x8, #0x4
00000000006cbc24	add	x22, x19, #0xd0
00000000006cbc28	mov	x24, #0x7ffffffffffffff8
00000000006cbc2c	mov	x25, #0x1fffffffffffffff
00000000006cbc30	stur	xzr, [x29, #-0x68]
00000000006cbc34	add	x0, sp, #0x60
00000000006cbc38	sub	x1, x29, #0x68
00000000006cbc3c	bl	0x888eb4 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERi
00000000006cbc40	mov	x1, x21
00000000006cbc44	bl	0x888eb4 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERi
00000000006cbc48	ldp	x8, x9, [x19, #0xc8]
00000000006cbc4c	cmp	x8, x9
00000000006cbc50	b.eq	0x6cbc64
00000000006cbc54	ldur	x9, [x29, #-0x68]
00000000006cbc58	str	x9, [x8], #0x8
00000000006cbc5c	str	x8, [x19, #0xc8]
00000000006cbc60	b	0x6cbcec
00000000006cbc64	ldr	x9, [x20]
00000000006cbc68	sub	x8, x8, x9
00000000006cbc6c	asr	x26, x8, #3
00000000006cbc70	add	x9, x26, #0x1
00000000006cbc74	lsr	x10, x9, #61
00000000006cbc78	cbnz	x10, 0x6cc32c
00000000006cbc7c	asr	x10, x8, #2
00000000006cbc80	cmp	x10, x9
00000000006cbc84	csel	x9, x10, x9, hi
00000000006cbc88	cmp	x8, x24
00000000006cbc8c	csel	x1, x9, x25, lo
00000000006cbc90	cbz	x1, 0x6cbca0
00000000006cbc94	mov	x0, x22
00000000006cbc98	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_4pairIiiEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000006cbc9c	b	0x6cbca4
00000000006cbca0	mov	x0, #0x0
00000000006cbca4	add	x9, x0, x26, lsl #3
00000000006cbca8	ldur	x8, [x29, #-0x68]
00000000006cbcac	mov	x10, x9
00000000006cbcb0	str	x8, [x10], #0x8
00000000006cbcb4	ldp	x11, x8, [x19, #0xc0]
00000000006cbcb8	cmp	x8, x11
00000000006cbcbc	b.eq	0x6cbcd4
00000000006cbcc0	ldr	x12, [x8, #-0x8]!
00000000006cbcc4	str	x12, [x9, #-0x8]!
00000000006cbcc8	cmp	x8, x11
00000000006cbccc	b.ne	0x6cbcc0
00000000006cbcd0	ldr	x8, [x20]
00000000006cbcd4	add	x11, x0, x1, lsl #3
00000000006cbcd8	stp	x9, x10, [x19, #0xc0]
00000000006cbcdc	str	x11, [x19, #0xd0]
00000000006cbce0	cbz	x8, 0x6cbcec
00000000006cbce4	mov	x0, x8
00000000006cbce8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006cbcec	ldr	x8, [sp, #0x60]
00000000006cbcf0	ldur	x8, [x8, #-0x18]
00000000006cbcf4	add	x8, x23, x8
00000000006cbcf8	ldrb	w8, [x8, #0x20]
00000000006cbcfc	tbz	w8, #0x1, 0x6cbc30
00000000006cbd00	b	0x6cc148
00000000006cbd04	add	x20, sp, #0x60
00000000006cbd08	add	x0, sp, #0x60
00000000006cbd0c	mov	x1, x2
00000000006cbd10	mov	w2, #0x8
00000000006cbd14	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000006cbd18	ldr	x8, [x19, #0x78]!
00000000006cbd1c	str	x8, [x19, #0x8]
00000000006cbd20	str	x20, [sp, #0x20]
00000000006cbd24	add	x8, sp, #0x20
00000000006cbd28	add	x1, x8, #0x8
00000000006cbd2c	add	x0, sp, #0x60
00000000006cbd30	bl	0x888eb4 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERi
00000000006cbd34	ldr	x8, [x0]
00000000006cbd38	ldur	x8, [x8, #-0x18]
00000000006cbd3c	add	x8, x0, x8
00000000006cbd40	ldrb	w8, [x8, #0x20]
00000000006cbd44	mov	w9, #0x5
00000000006cbd48	tst	w8, w9
00000000006cbd4c	b.eq	0x6cc1cc
00000000006cbd50	mov	x1, #0x0
00000000006cbd54	str	xzr, [sp, #0x20]
00000000006cbd58	b	0x6cc1d0
00000000006cbd5c	add	x20, sp, #0x60
00000000006cbd60	add	x0, sp, #0x60
00000000006cbd64	mov	x1, x2
00000000006cbd68	mov	w2, #0x8
00000000006cbd6c	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000006cbd70	ldr	x8, [x19, #0x48]!
00000000006cbd74	str	x8, [x19, #0x8]
00000000006cbd78	str	x20, [sp, #0x40]
00000000006cbd7c	add	x8, sp, #0x40
00000000006cbd80	add	x1, x8, #0x8
00000000006cbd84	add	x0, sp, #0x60
00000000006cbd88	bl	0x888eb4 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERi
00000000006cbd8c	ldr	x8, [x0]
00000000006cbd90	ldur	x8, [x8, #-0x18]
00000000006cbd94	add	x8, x0, x8
00000000006cbd98	ldrb	w8, [x8, #0x20]
00000000006cbd9c	mov	w9, #0x5
00000000006cbda0	tst	w8, w9
00000000006cbda4	b.eq	0x6cc1f0
00000000006cbda8	mov	x1, #0x0
00000000006cbdac	str	xzr, [sp, #0x40]
00000000006cbdb0	b	0x6cc1f4
00000000006cbdb4	add	x20, sp, #0x60
00000000006cbdb8	add	x0, sp, #0x60
00000000006cbdbc	mov	x1, x2
00000000006cbdc0	mov	w2, #0x8
00000000006cbdc4	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000006cbdc8	ldr	x8, [x19, #0x60]!
00000000006cbdcc	str	x8, [x19, #0x8]
00000000006cbdd0	str	x20, [sp, #0x30]
00000000006cbdd4	add	x8, sp, #0x30
00000000006cbdd8	add	x1, x8, #0x8
00000000006cbddc	add	x0, sp, #0x60
00000000006cbde0	bl	0x888eb4 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERi
00000000006cbde4	ldr	x8, [x0]
00000000006cbde8	ldur	x8, [x8, #-0x18]
00000000006cbdec	add	x8, x0, x8
00000000006cbdf0	ldrb	w8, [x8, #0x20]
00000000006cbdf4	mov	w9, #0x5
00000000006cbdf8	tst	w8, w9
00000000006cbdfc	b.eq	0x6cc214
00000000006cbe00	mov	x1, #0x0
00000000006cbe04	str	xzr, [sp, #0x30]
00000000006cbe08	b	0x6cc218
00000000006cbe0c	add	x23, sp, #0x60
00000000006cbe10	add	x0, sp, #0x60
00000000006cbe14	mov	x1, x2
00000000006cbe18	mov	w2, #0x8
00000000006cbe1c	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000006cbe20	mov	x20, x19
00000000006cbe24	ldr	x8, [x20, #0xd8]!
00000000006cbe28	str	x8, [x20, #0x8]
00000000006cbe2c	ldr	x8, [sp, #0x60]
00000000006cbe30	ldur	x8, [x8, #-0x18]
00000000006cbe34	add	x8, x23, x8
00000000006cbe38	ldrb	w8, [x8, #0x20]
00000000006cbe3c	tbnz	w8, #0x1, 0x6cc148
00000000006cbe40	sub	x8, x29, #0x68
00000000006cbe44	orr	x21, x8, #0x4
00000000006cbe48	add	x22, x19, #0xe8
00000000006cbe4c	mov	x24, #0x7ffffffffffffff8
00000000006cbe50	mov	x25, #0x1fffffffffffffff
00000000006cbe54	stur	xzr, [x29, #-0x68]
00000000006cbe58	add	x0, sp, #0x60
00000000006cbe5c	sub	x1, x29, #0x68
00000000006cbe60	bl	0x888eb4 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERi
00000000006cbe64	mov	x1, x21
00000000006cbe68	bl	0x888eb4 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERi
00000000006cbe6c	ldp	x8, x9, [x19, #0xe0]
00000000006cbe70	cmp	x8, x9
00000000006cbe74	b.eq	0x6cbe88
00000000006cbe78	ldur	x9, [x29, #-0x68]
00000000006cbe7c	str	x9, [x8], #0x8
00000000006cbe80	str	x8, [x19, #0xe0]
00000000006cbe84	b	0x6cbf10
00000000006cbe88	ldr	x9, [x20]
00000000006cbe8c	sub	x8, x8, x9
00000000006cbe90	asr	x26, x8, #3
00000000006cbe94	add	x9, x26, #0x1
00000000006cbe98	lsr	x10, x9, #61
00000000006cbe9c	cbnz	x10, 0x6cc320
00000000006cbea0	asr	x10, x8, #2
00000000006cbea4	cmp	x10, x9
00000000006cbea8	csel	x9, x10, x9, hi
00000000006cbeac	cmp	x8, x24
00000000006cbeb0	csel	x1, x9, x25, lo
00000000006cbeb4	cbz	x1, 0x6cbec4
00000000006cbeb8	mov	x0, x22
00000000006cbebc	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_4pairIiiEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000006cbec0	b	0x6cbec8
00000000006cbec4	mov	x0, #0x0
00000000006cbec8	add	x9, x0, x26, lsl #3
00000000006cbecc	ldur	x8, [x29, #-0x68]
00000000006cbed0	mov	x10, x9
00000000006cbed4	str	x8, [x10], #0x8
00000000006cbed8	ldp	x11, x8, [x19, #0xd8]
00000000006cbedc	cmp	x8, x11
00000000006cbee0	b.eq	0x6cbef8
00000000006cbee4	ldr	x12, [x8, #-0x8]!
00000000006cbee8	str	x12, [x9, #-0x8]!
00000000006cbeec	cmp	x8, x11
00000000006cbef0	b.ne	0x6cbee4
00000000006cbef4	ldr	x8, [x20]
00000000006cbef8	add	x11, x0, x1, lsl #3
00000000006cbefc	stp	x9, x10, [x19, #0xd8]
00000000006cbf00	str	x11, [x19, #0xe8]
00000000006cbf04	cbz	x8, 0x6cbf10
00000000006cbf08	mov	x0, x8
00000000006cbf0c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006cbf10	ldr	x8, [sp, #0x60]
00000000006cbf14	ldur	x8, [x8, #-0x18]
00000000006cbf18	add	x8, x23, x8
00000000006cbf1c	ldrb	w8, [x8, #0x20]
00000000006cbf20	tbz	w8, #0x1, 0x6cbe54
00000000006cbf24	b	0x6cc148
00000000006cbf28	add	x20, sp, #0x60
00000000006cbf2c	add	x0, sp, #0x60
00000000006cbf30	mov	x1, x2
00000000006cbf34	mov	w2, #0x8
00000000006cbf38	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000006cbf3c	ldr	x8, [x19, #0x30]!
00000000006cbf40	str	x8, [x19, #0x8]
00000000006cbf44	str	x20, [sp, #0x50]
00000000006cbf48	add	x8, sp, #0x50
00000000006cbf4c	add	x1, x8, #0x8
00000000006cbf50	add	x0, sp, #0x60
00000000006cbf54	bl	0x888eb4 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERi
00000000006cbf58	ldr	x8, [x0]
00000000006cbf5c	ldur	x8, [x8, #-0x18]
00000000006cbf60	add	x8, x0, x8
00000000006cbf64	ldrb	w8, [x8, #0x20]
00000000006cbf68	mov	w9, #0x5
00000000006cbf6c	tst	w8, w9
00000000006cbf70	b.eq	0x6cc238
00000000006cbf74	mov	x1, #0x0
00000000006cbf78	str	xzr, [sp, #0x50]
00000000006cbf7c	b	0x6cc23c
00000000006cbf80	add	x20, sp, #0x60
00000000006cbf84	add	x0, sp, #0x60
; ... (truncated 255 instructions)
```

### `CDXReactionStep::WriteAttributesTo(CDXDataSink&) const`

- **符号原名**：`__ZNK15CDXReactionStep17WriteAttributesToER11CDXDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：185 行

```asm
00000000006cc384	stp	x22, x21, [sp, #-0x30]!
00000000006cc388	stp	x20, x19, [sp, #0x10]
00000000006cc38c	stp	x29, x30, [sp, #0x20]
00000000006cc390	add	x29, sp, #0x20
00000000006cc394	mov	x19, x1
00000000006cc398	mov	x20, x0
00000000006cc39c	bl	__ZNK9CDXObject17WriteAttributesToER11CDXDataSink
00000000006cc3a0	ldp	x8, x9, [x20, #0x30]
00000000006cc3a4	cmp	x8, x9
00000000006cc3a8	b.eq	0x6cc3e8
00000000006cc3ac	sub	w21, w9, w8
00000000006cc3b0	mov	x0, x19
00000000006cc3b4	mov	w1, #0xc01
00000000006cc3b8	bl	__ZN11CDXDataSink3PutEt
00000000006cc3bc	and	w1, w21, #0xfffc
00000000006cc3c0	mov	x0, x19
00000000006cc3c4	bl	__ZN11CDXDataSink3PutEt
00000000006cc3c8	ldr	x21, [x20, #0x30]
00000000006cc3cc	ldr	x8, [x20, #0x38]
00000000006cc3d0	cmp	x21, x8
00000000006cc3d4	b.eq	0x6cc3e8
00000000006cc3d8	ldr	w1, [x21], #0x4
00000000006cc3dc	mov	x0, x19
00000000006cc3e0	bl	__ZN11CDXDataSink3PutEj
00000000006cc3e4	b	0x6cc3cc
00000000006cc3e8	ldp	x8, x9, [x20, #0x48]
00000000006cc3ec	cmp	x8, x9
00000000006cc3f0	b.eq	0x6cc430
00000000006cc3f4	sub	w21, w9, w8
00000000006cc3f8	mov	x0, x19
00000000006cc3fc	mov	w1, #0xc02
00000000006cc400	bl	__ZN11CDXDataSink3PutEt
00000000006cc404	and	w1, w21, #0xfffc
00000000006cc408	mov	x0, x19
00000000006cc40c	bl	__ZN11CDXDataSink3PutEt
00000000006cc410	ldr	x21, [x20, #0x48]
00000000006cc414	ldr	x8, [x20, #0x50]
00000000006cc418	cmp	x21, x8
00000000006cc41c	b.eq	0x6cc430
00000000006cc420	ldr	w1, [x21], #0x4
00000000006cc424	mov	x0, x19
00000000006cc428	bl	__ZN11CDXDataSink3PutEj
00000000006cc42c	b	0x6cc414
00000000006cc430	ldp	x8, x9, [x20, #0x60]
00000000006cc434	cmp	x8, x9
00000000006cc438	b.eq	0x6cc478
00000000006cc43c	sub	w21, w9, w8
00000000006cc440	mov	x0, x19
00000000006cc444	mov	w1, #0xc03
00000000006cc448	bl	__ZN11CDXDataSink3PutEt
00000000006cc44c	and	w1, w21, #0xfffc
00000000006cc450	mov	x0, x19
00000000006cc454	bl	__ZN11CDXDataSink3PutEt
00000000006cc458	ldr	x21, [x20, #0x60]
00000000006cc45c	ldr	x8, [x20, #0x68]
00000000006cc460	cmp	x21, x8
00000000006cc464	b.eq	0x6cc478
00000000006cc468	ldr	w1, [x21], #0x4
00000000006cc46c	mov	x0, x19
00000000006cc470	bl	__ZN11CDXDataSink3PutEj
00000000006cc474	b	0x6cc45c
00000000006cc478	ldp	x8, x9, [x20, #0x78]
00000000006cc47c	cmp	x8, x9
00000000006cc480	b.eq	0x6cc4c0
00000000006cc484	sub	w21, w9, w8
00000000006cc488	mov	x0, x19
00000000006cc48c	mov	w1, #0xc04
00000000006cc490	bl	__ZN11CDXDataSink3PutEt
00000000006cc494	and	w1, w21, #0xfffc
00000000006cc498	mov	x0, x19
00000000006cc49c	bl	__ZN11CDXDataSink3PutEt
00000000006cc4a0	ldr	x21, [x20, #0x78]
00000000006cc4a4	ldr	x8, [x20, #0x80]
00000000006cc4a8	cmp	x21, x8
00000000006cc4ac	b.eq	0x6cc4c0
00000000006cc4b0	ldr	w1, [x21], #0x4
00000000006cc4b4	mov	x0, x19
00000000006cc4b8	bl	__ZN11CDXDataSink3PutEj
00000000006cc4bc	b	0x6cc4a4
00000000006cc4c0	ldp	x8, x9, [x20, #0x90]
00000000006cc4c4	cmp	x8, x9
00000000006cc4c8	b.eq	0x6cc508
00000000006cc4cc	sub	w21, w9, w8
00000000006cc4d0	mov	x0, x19
00000000006cc4d4	mov	w1, #0xc05
00000000006cc4d8	bl	__ZN11CDXDataSink3PutEt
00000000006cc4dc	and	w1, w21, #0xfffc
00000000006cc4e0	mov	x0, x19
00000000006cc4e4	bl	__ZN11CDXDataSink3PutEt
00000000006cc4e8	ldr	x21, [x20, #0x90]
00000000006cc4ec	ldr	x8, [x20, #0x98]
00000000006cc4f0	cmp	x21, x8
00000000006cc4f4	b.eq	0x6cc508
00000000006cc4f8	ldr	w1, [x21], #0x4
00000000006cc4fc	mov	x0, x19
00000000006cc500	bl	__ZN11CDXDataSink3PutEj
00000000006cc504	b	0x6cc4ec
00000000006cc508	ldp	x8, x9, [x20, #0xa8]
00000000006cc50c	cmp	x8, x9
00000000006cc510	b.eq	0x6cc550
00000000006cc514	sub	w21, w9, w8
00000000006cc518	mov	x0, x19
00000000006cc51c	mov	w1, #0xc06
00000000006cc520	bl	__ZN11CDXDataSink3PutEt
00000000006cc524	and	w1, w21, #0xfffc
00000000006cc528	mov	x0, x19
00000000006cc52c	bl	__ZN11CDXDataSink3PutEt
00000000006cc530	ldr	x21, [x20, #0xa8]
00000000006cc534	ldr	x8, [x20, #0xb0]
00000000006cc538	cmp	x21, x8
00000000006cc53c	b.eq	0x6cc550
00000000006cc540	ldr	w1, [x21], #0x4
00000000006cc544	mov	x0, x19
00000000006cc548	bl	__ZN11CDXDataSink3PutEj
00000000006cc54c	b	0x6cc534
00000000006cc550	ldp	x8, x9, [x20, #0xc0]
00000000006cc554	cmp	x8, x9
00000000006cc558	b.eq	0x6cc5a8
00000000006cc55c	sub	w21, w9, w8
00000000006cc560	mov	x0, x19
00000000006cc564	mov	w1, #0xc00
00000000006cc568	bl	__ZN11CDXDataSink3PutEt
00000000006cc56c	and	w1, w21, #0xfff8
00000000006cc570	mov	x0, x19
00000000006cc574	bl	__ZN11CDXDataSink3PutEt
00000000006cc578	ldp	x21, x8, [x20, #0xc0]
00000000006cc57c	cmp	x21, x8
00000000006cc580	b.eq	0x6cc5a8
00000000006cc584	ldr	w1, [x21]
00000000006cc588	mov	x0, x19
00000000006cc58c	bl	__ZN11CDXDataSink3PutEj
00000000006cc590	ldr	w1, [x21, #0x4]
00000000006cc594	mov	x0, x19
00000000006cc598	bl	__ZN11CDXDataSink3PutEj
00000000006cc59c	ldr	x8, [x20, #0xc8]
00000000006cc5a0	add	x21, x21, #0x8
00000000006cc5a4	b	0x6cc57c
00000000006cc5a8	ldp	x8, x9, [x20, #0xd8]
00000000006cc5ac	cmp	x8, x9
00000000006cc5b0	b.eq	0x6cc600
00000000006cc5b4	sub	w21, w9, w8
00000000006cc5b8	mov	x0, x19
00000000006cc5bc	mov	w1, #0xc07
00000000006cc5c0	bl	__ZN11CDXDataSink3PutEt
00000000006cc5c4	and	w1, w21, #0xfff8
00000000006cc5c8	mov	x0, x19
00000000006cc5cc	bl	__ZN11CDXDataSink3PutEt
00000000006cc5d0	ldp	x21, x8, [x20, #0xd8]
00000000006cc5d4	cmp	x21, x8
00000000006cc5d8	b.eq	0x6cc600
00000000006cc5dc	ldr	w1, [x21]
00000000006cc5e0	mov	x0, x19
00000000006cc5e4	bl	__ZN11CDXDataSink3PutEj
00000000006cc5e8	ldr	w1, [x21, #0x4]
00000000006cc5ec	mov	x0, x19
00000000006cc5f0	bl	__ZN11CDXDataSink3PutEj
00000000006cc5f4	ldr	x8, [x20, #0xe0]
00000000006cc5f8	add	x21, x21, #0x8
00000000006cc5fc	b	0x6cc5d4
00000000006cc600	ldp	x8, x9, [x20, #0xf0]
00000000006cc604	cmp	x8, x9
00000000006cc608	b.eq	0x6cc658
00000000006cc60c	sub	w21, w9, w8
00000000006cc610	mov	x0, x19
00000000006cc614	mov	w1, #0xc08
00000000006cc618	bl	__ZN11CDXDataSink3PutEt
00000000006cc61c	and	w1, w21, #0xfff8
00000000006cc620	mov	x0, x19
00000000006cc624	bl	__ZN11CDXDataSink3PutEt
00000000006cc628	ldp	x21, x8, [x20, #0xf0]
00000000006cc62c	cmp	x21, x8
00000000006cc630	b.eq	0x6cc658
00000000006cc634	ldr	w1, [x21]
00000000006cc638	mov	x0, x19
00000000006cc63c	bl	__ZN11CDXDataSink3PutEj
00000000006cc640	ldr	w1, [x21, #0x4]
00000000006cc644	mov	x0, x19
00000000006cc648	bl	__ZN11CDXDataSink3PutEj
00000000006cc64c	ldr	x8, [x20, #0xf8]
00000000006cc650	add	x21, x21, #0x8
00000000006cc654	b	0x6cc62c
00000000006cc658	ldp	x29, x30, [sp, #0x20]
00000000006cc65c	ldp	x20, x19, [sp, #0x10]
00000000006cc660	ldp	x22, x21, [sp], #0x30
00000000006cc664	ret
```

### `CDXReactionStep::CDXReactionStep(CDXReactionStep const&)`

- **符号原名**：`__ZN15CDXReactionStepC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：145 行

```asm
00000000006cacd4	stp	x28, x27, [sp, #-0x60]!
00000000006cacd8	stp	x26, x25, [sp, #0x10]
00000000006cacdc	stp	x24, x23, [sp, #0x20]
00000000006cace0	stp	x22, x21, [sp, #0x30]
00000000006cace4	stp	x20, x19, [sp, #0x40]
00000000006cace8	stp	x29, x30, [sp, #0x50]
00000000006cacec	add	x29, sp, #0x50
00000000006cacf0	mov	x24, x1
00000000006cacf4	mov	x19, x0
00000000006cacf8	bl	__ZN9CDXObjectC2ERKS_
00000000006cacfc	adrp	x8, 780 ; 0x9d6000
00000000006cad00	add	x8, x8, #0x80
00000000006cad04	str	x8, [x0]
00000000006cad08	mov	x20, x0
00000000006cad0c	str	xzr, [x20, #0x30]!
00000000006cad10	stp	xzr, xzr, [x0, #0x38]
00000000006cad14	ldp	x1, x2, [x24, #0x30]
00000000006cad18	sub	x8, x2, x1
00000000006cad1c	asr	x3, x8, #2
00000000006cad20	mov	x0, x20
00000000006cad24	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
00000000006cad28	mov	x21, x19
00000000006cad2c	str	xzr, [x21, #0x48]!
00000000006cad30	stp	xzr, xzr, [x21, #0x8]
00000000006cad34	ldp	x1, x2, [x24, #0x48]
00000000006cad38	sub	x8, x2, x1
00000000006cad3c	asr	x3, x8, #2
00000000006cad40	mov	x0, x21
00000000006cad44	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
00000000006cad48	mov	x22, x19
00000000006cad4c	str	xzr, [x22, #0x60]!
00000000006cad50	stp	xzr, xzr, [x22, #0x8]
00000000006cad54	ldp	x1, x2, [x24, #0x60]
00000000006cad58	sub	x8, x2, x1
00000000006cad5c	asr	x3, x8, #2
00000000006cad60	mov	x0, x22
00000000006cad64	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
00000000006cad68	mov	x23, x19
00000000006cad6c	str	xzr, [x23, #0x78]!
00000000006cad70	stp	xzr, xzr, [x23, #0x8]
00000000006cad74	ldp	x1, x2, [x24, #0x78]
00000000006cad78	sub	x8, x2, x1
00000000006cad7c	asr	x3, x8, #2
00000000006cad80	mov	x0, x23
00000000006cad84	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
00000000006cad88	mov	x25, x19
00000000006cad8c	str	xzr, [x25, #0x90]!
00000000006cad90	stp	xzr, xzr, [x25, #0x8]
00000000006cad94	ldp	x1, x2, [x24, #0x90]
00000000006cad98	sub	x8, x2, x1
00000000006cad9c	asr	x3, x8, #2
00000000006cada0	mov	x0, x25
00000000006cada4	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
00000000006cada8	mov	x26, x19
00000000006cadac	str	xzr, [x26, #0xa8]!
00000000006cadb0	stp	xzr, xzr, [x26, #0x8]
00000000006cadb4	ldp	x1, x2, [x24, #0xa8]
00000000006cadb8	sub	x8, x2, x1
00000000006cadbc	asr	x3, x8, #2
00000000006cadc0	mov	x0, x26
00000000006cadc4	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
00000000006cadc8	mov	x27, x19
00000000006cadcc	str	xzr, [x27, #0xc0]!
00000000006cadd0	stp	xzr, xzr, [x27, #0x8]
00000000006cadd4	ldp	x1, x2, [x24, #0xc0]
00000000006cadd8	sub	x8, x2, x1
00000000006caddc	asr	x3, x8, #3
00000000006cade0	mov	x0, x27
00000000006cade4	bl	__ZNSt3__16vectorINS_4pairIiiEENS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
00000000006cade8	mov	x28, x19
00000000006cadec	str	xzr, [x28, #0xd8]!
00000000006cadf0	stp	xzr, xzr, [x28, #0x8]
00000000006cadf4	ldp	x1, x2, [x24, #0xd8]
00000000006cadf8	sub	x8, x2, x1
00000000006cadfc	asr	x3, x8, #3
00000000006cae00	mov	x0, x28
00000000006cae04	bl	__ZNSt3__16vectorINS_4pairIiiEENS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
00000000006cae08	mov	x0, x19
00000000006cae0c	str	xzr, [x0, #0xf0]!
00000000006cae10	stp	xzr, xzr, [x0, #0x8]
00000000006cae14	ldp	x1, x2, [x24, #0xf0]
00000000006cae18	sub	x8, x2, x1
00000000006cae1c	asr	x3, x8, #3
00000000006cae20	bl	__ZNSt3__16vectorINS_4pairIiiEENS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
00000000006cae24	mov	x0, x19
00000000006cae28	ldp	x29, x30, [sp, #0x50]
00000000006cae2c	ldp	x20, x19, [sp, #0x40]
00000000006cae30	ldp	x22, x21, [sp, #0x30]
00000000006cae34	ldp	x24, x23, [sp, #0x20]
00000000006cae38	ldp	x26, x25, [sp, #0x10]
00000000006cae3c	ldp	x28, x27, [sp], #0x60
00000000006cae40	ret
00000000006cae44	mov	x24, x0
00000000006cae48	ldr	x0, [x28]
00000000006cae4c	cbz	x0, 0x6cae60
00000000006cae50	str	x0, [x19, #0xe0]
00000000006cae54	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006cae58	b	0x6cae60
00000000006cae5c	mov	x24, x0
00000000006cae60	ldr	x0, [x27]
00000000006cae64	cbz	x0, 0x6cae78
00000000006cae68	str	x0, [x19, #0xc8]
00000000006cae6c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006cae70	b	0x6cae78
00000000006cae74	mov	x24, x0
00000000006cae78	ldr	x0, [x26]
00000000006cae7c	cbz	x0, 0x6cae90
00000000006cae80	str	x0, [x19, #0xb0]
00000000006cae84	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006cae88	b	0x6cae90
00000000006cae8c	mov	x24, x0
00000000006cae90	ldr	x0, [x25]
00000000006cae94	cbz	x0, 0x6caea8
00000000006cae98	str	x0, [x19, #0x98]
00000000006cae9c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006caea0	b	0x6caea8
00000000006caea4	mov	x24, x0
00000000006caea8	ldr	x0, [x23]
00000000006caeac	cbz	x0, 0x6caec0
00000000006caeb0	str	x0, [x19, #0x80]
00000000006caeb4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006caeb8	b	0x6caec0
00000000006caebc	mov	x24, x0
00000000006caec0	ldr	x0, [x22]
00000000006caec4	cbz	x0, 0x6caed8
00000000006caec8	str	x0, [x19, #0x68]
00000000006caecc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006caed0	b	0x6caed8
00000000006caed4	mov	x24, x0
00000000006caed8	ldr	x0, [x21]
00000000006caedc	cbz	x0, 0x6caef0
00000000006caee0	str	x0, [x19, #0x50]
00000000006caee4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006caee8	b	0x6caef0
00000000006caeec	mov	x24, x0
00000000006caef0	ldr	x0, [x20]
00000000006caef4	cbz	x0, 0x6caf08
00000000006caef8	str	x0, [x19, #0x38]
00000000006caefc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006caf00	b	0x6caf08
00000000006caf04	mov	x24, x0
00000000006caf08	mov	x0, x19
00000000006caf0c	bl	__ZN9CDXObjectD2Ev
00000000006caf10	mov	x0, x24
00000000006caf14	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXReactionStep::~CDXReactionStep()`

- **符号原名**：`__ZN15CDXReactionStepD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：47 行

```asm
00000000006caf1c	stp	x20, x19, [sp, #-0x20]!
00000000006caf20	stp	x29, x30, [sp, #0x10]
00000000006caf24	add	x29, sp, #0x10
00000000006caf28	mov	x19, x0
00000000006caf2c	adrp	x8, 780 ; 0x9d6000
00000000006caf30	add	x8, x8, #0x80
00000000006caf34	str	x8, [x0]
00000000006caf38	ldr	x0, [x0, #0xf0]
00000000006caf3c	cbz	x0, 0x6caf48
00000000006caf40	str	x0, [x19, #0xf8]
00000000006caf44	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006caf48	ldr	x0, [x19, #0xd8]
00000000006caf4c	cbz	x0, 0x6caf58
00000000006caf50	str	x0, [x19, #0xe0]
00000000006caf54	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006caf58	ldr	x0, [x19, #0xc0]
00000000006caf5c	cbz	x0, 0x6caf68
00000000006caf60	str	x0, [x19, #0xc8]
00000000006caf64	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006caf68	ldr	x0, [x19, #0xa8]
00000000006caf6c	cbz	x0, 0x6caf78
00000000006caf70	str	x0, [x19, #0xb0]
00000000006caf74	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006caf78	ldr	x0, [x19, #0x90]
00000000006caf7c	cbz	x0, 0x6caf88
00000000006caf80	str	x0, [x19, #0x98]
00000000006caf84	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006caf88	ldr	x0, [x19, #0x78]
00000000006caf8c	cbz	x0, 0x6caf98
00000000006caf90	str	x0, [x19, #0x80]
00000000006caf94	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006caf98	ldr	x0, [x19, #0x60]
00000000006caf9c	cbz	x0, 0x6cafa8
00000000006cafa0	str	x0, [x19, #0x68]
00000000006cafa4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006cafa8	ldr	x0, [x19, #0x48]
00000000006cafac	cbz	x0, 0x6cafb8
00000000006cafb0	str	x0, [x19, #0x50]
00000000006cafb4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006cafb8	ldr	x0, [x19, #0x30]
00000000006cafbc	cbz	x0, 0x6cafc8
00000000006cafc0	str	x0, [x19, #0x38]
00000000006cafc4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006cafc8	mov	x0, x19
00000000006cafcc	ldp	x29, x30, [sp, #0x10]
00000000006cafd0	ldp	x20, x19, [sp], #0x20
00000000006cafd4	b	__ZN9CDXObjectD2Ev
```

### `CDXReactionStep::CDXReactionStep(int)`

- **符号原名**：`__ZN15CDXReactionStepC2Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
00000000006cac3c	stp	x29, x30, [sp, #-0x10]!
00000000006cac40	mov	x29, sp
00000000006cac44	mov	x2, x1
00000000006cac48	mov	w1, #0x800e
00000000006cac4c	bl	__ZN9CDXObjectC2Eti
00000000006cac50	adrp	x8, 780 ; 0x9d6000
00000000006cac54	add	x8, x8, #0x80
00000000006cac58	str	x8, [x0]
00000000006cac5c	movi.2d	v0, #0000000000000000
00000000006cac60	stp	q0, q0, [x0, #0x30]
00000000006cac64	stp	q0, q0, [x0, #0x50]
00000000006cac68	stp	q0, q0, [x0, #0x70]
00000000006cac6c	stp	q0, q0, [x0, #0x90]
00000000006cac70	stp	q0, q0, [x0, #0xb0]
00000000006cac74	stp	q0, q0, [x0, #0xd0]
00000000006cac78	str	q0, [x0, #0xf0]
00000000006cac7c	str	xzr, [x0, #0x100]
00000000006cac80	ldp	x29, x30, [sp], #0x10
00000000006cac84	ret
```

### `CDXReactionStep::CDXReactionStep(int)`

- **符号原名**：`__ZN15CDXReactionStepC1Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
00000000006cac88	stp	x29, x30, [sp, #-0x10]!
00000000006cac8c	mov	x29, sp
00000000006cac90	mov	x2, x1
00000000006cac94	mov	w1, #0x800e
00000000006cac98	bl	__ZN9CDXObjectC2Eti
00000000006cac9c	adrp	x8, 780 ; 0x9d6000
00000000006caca0	add	x8, x8, #0x80
00000000006caca4	str	x8, [x0]
00000000006caca8	movi.2d	v0, #0000000000000000
00000000006cacac	stp	q0, q0, [x0, #0x30]
00000000006cacb0	stp	q0, q0, [x0, #0x50]
00000000006cacb4	stp	q0, q0, [x0, #0x70]
00000000006cacb8	stp	q0, q0, [x0, #0x90]
00000000006cacbc	stp	q0, q0, [x0, #0xb0]
00000000006cacc0	stp	q0, q0, [x0, #0xd0]
00000000006cacc4	str	q0, [x0, #0xf0]
00000000006cacc8	str	xzr, [x0, #0x100]
00000000006caccc	ldp	x29, x30, [sp], #0x10
00000000006cacd0	ret
```

### `CDXReactionStep::Clone() const`

- **符号原名**：`__ZNK15CDXReactionStep5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
00000000006caff0	stp	x20, x19, [sp, #-0x20]!
00000000006caff4	stp	x29, x30, [sp, #0x10]
00000000006caff8	add	x29, sp, #0x10
00000000006caffc	mov	x20, x0
00000000006cb000	mov	w0, #0x108
00000000006cb004	bl	0x889298 ; symbol stub for: __Znwm
00000000006cb008	mov	x19, x0
00000000006cb00c	mov	x1, x20
00000000006cb010	bl	__ZN15CDXReactionStepC2ERKS_
00000000006cb014	mov	x0, x19
00000000006cb018	ldp	x29, x30, [sp, #0x10]
00000000006cb01c	ldp	x20, x19, [sp], #0x20
00000000006cb020	ret
00000000006cb024	mov	x20, x0
00000000006cb028	mov	x0, x19
00000000006cb02c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006cb030	mov	x0, x20
00000000006cb034	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXReactionStep::~CDXReactionStep()`

- **符号原名**：`__ZN15CDXReactionStepD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000006cafdc	stp	x29, x30, [sp, #-0x10]!
00000000006cafe0	mov	x29, sp
00000000006cafe4	bl	__ZN15CDXReactionStepD2Ev
00000000006cafe8	ldp	x29, x30, [sp], #0x10
00000000006cafec	b	0x889280 ; symbol stub for: __ZdlPv
```

