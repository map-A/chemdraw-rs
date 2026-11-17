# 类反汇编规范：`ParseException`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：21

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ParseException::ParseException(char const*, bool)` | 36 | Complex |
| `ParseException::AddValence(int, int, int, int)` | 55 | Complex |
| `ParseException::~ParseException()` | 21 | Medium |
| `ParseException::ParseException(char const*, bool)` | 1 | Trivial/Inline |
| `ParseException::GetValences(int*, int*) const` | 22 | Medium |
| `ParseException::GetABT(LabelGroupException const*) const` | 61 | Complex |
| `ParseException::TestConnection(LabelGroupException const*, LabelGroupReal*, int, preferredConnection) const` | 37 | Complex |
| `ParseException::Clone(LabelGroupException const*) const` | 30 | Medium |
| `ParseException::NumConnections(LabelGroupException const*) const` | 7 | Medium |
| `ParseException::GetAtomByPosition(unsigned long) const` | 65 | Complex |
| `ParseException::GetConnectionNodeNumber(LabelGroupException const*, int) const` | 76 | Complex |
| `ParseException::ConvertLGNode(LabelGroupException const*, AtomBondTable&) const` | 522 | Complex |
| `ParseException::MakeLabelGroup(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::vector<unsigned char, std::__1::allocator<unsigned char>> const&, std::__1::vector<unsigned char, std::__1::allocator<unsigned char>> const&, unsigned long, unsigned long, unsigned long*, AttachedChargeList const&) const` | 186 | Complex |
| `ParseException::CanBeMultiValent() const` | 2 | Trivial/Inline |
| `ParseException::CanBeSubstring() const` | 2 | Trivial/Inline |
| `ParseException::NumAtoms() const` | 8 | Medium |
| `ParseException::NumBonds() const` | 8 | Medium |
| `ParseException::NumAtoms(LabelGroupException const*) const` | 13 | Medium |
| `ParseException::NumBonds(LabelGroupException const*) const` | 13 | Medium |
| `ParseException::~ParseException()` | 1 | Trivial/Inline |
| `ParseException::~ParseException()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ParseException::ConvertLGNode(LabelGroupException const*, AtomBondTable&) const`

- **符号原名**：`__ZNK14ParseException13ConvertLGNodeEPK19LabelGroupExceptionR13AtomBondTable`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：522 行

```asm
00000000004a51a8	sub	sp, sp, #0xd0
00000000004a51ac	stp	x28, x27, [sp, #0x70]
00000000004a51b0	stp	x26, x25, [sp, #0x80]
00000000004a51b4	stp	x24, x23, [sp, #0x90]
00000000004a51b8	stp	x22, x21, [sp, #0xa0]
00000000004a51bc	stp	x20, x19, [sp, #0xb0]
00000000004a51c0	stp	x29, x30, [sp, #0xc0]
00000000004a51c4	add	x29, sp, #0xc0
00000000004a51c8	mov	x22, x2
00000000004a51cc	mov	x21, x0
00000000004a51d0	ldr	x8, [x0]
00000000004a51d4	ldr	x8, [x8, #0x40]
00000000004a51d8	str	x1, [sp, #0x8]
00000000004a51dc	blr	x8
00000000004a51e0	mov	x23, x22
00000000004a51e4	ldp	x19, x20, [x23, #0x18]!
00000000004a51e8	stp	xzr, xzr, [sp, #0x58]
00000000004a51ec	str	xzr, [sp, #0x68]
00000000004a51f0	ldp	x9, x8, [x0, #0x18]
00000000004a51f4	str	x0, [sp, #0x30]
00000000004a51f8	sub	x8, x8, x9
00000000004a51fc	lsr	x8, x8, #1
00000000004a5200	mov	w9, #0xaaab
00000000004a5204	movk	w9, #0xaaaa, lsl #16
00000000004a5208	mul	w8, w8, w9
00000000004a520c	sxtw	x1, w8
00000000004a5210	add	x0, sp, #0x58
00000000004a5214	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE7reserveEm
00000000004a5218	sub	x8, x20, x19
00000000004a521c	asr	x8, x8, #1
00000000004a5220	mov	x9, #-0x5555555555555556
00000000004a5224	movk	x9, #0xaaab
00000000004a5228	mul	x26, x8, x9
00000000004a522c	stp	xzr, xzr, [sp, #0x40]
00000000004a5230	str	xzr, [sp, #0x50]
00000000004a5234	sxtw	x2, w26
00000000004a5238	mov	w8, #-0x1
00000000004a523c	str	w8, [sp, #0x3c]
00000000004a5240	add	x0, sp, #0x40
00000000004a5244	add	x3, sp, #0x3c
00000000004a5248	mov	x1, #0x0
00000000004a524c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6insertENS_11__wrap_iterIPKiEEmRS5_
00000000004a5250	ldr	x8, [sp, #0x30]
00000000004a5254	ldp	x9, x8, [x8, #0x18]
00000000004a5258	cmp	x9, x8
00000000004a525c	b.eq	0x4a55fc
00000000004a5260	mov	x20, #-0x5555555555555556
00000000004a5264	movk	x20, #0x2aaa, lsl #48
00000000004a5268	add	x8, sp, #0x58
00000000004a526c	add	x24, x8, #0x10
00000000004a5270	add	x8, x22, #0x28
00000000004a5274	stp	x21, x8, [sp, #0x20]
00000000004a5278	mov	x28, #0x7ffffffffffffffc
00000000004a527c	mov	x21, #0x3fffffffffffffff
00000000004a5280	mov	w25, #-0x1
00000000004a5284	mov	x27, x9
00000000004a5288	ldrsh	w8, [x9]
00000000004a528c	tbnz	w8, #0x1f, 0x4a52c8
00000000004a5290	ldrsh	w8, [x27, #0x2]
00000000004a5294	tbnz	w8, #0x1f, 0x4a52c8
00000000004a5298	ldp	x9, x8, [x22, #0x18]
00000000004a529c	sub	x8, x8, x9
00000000004a52a0	lsr	x8, x8, #1
00000000004a52a4	mov	w9, #0xaaab
00000000004a52a8	movk	w9, #0xaaaa, lsl #16
00000000004a52ac	mul	w19, w8, w9
00000000004a52b0	ldp	x9, x8, [sp, #0x60]
00000000004a52b4	cmp	x9, x8
00000000004a52b8	b.hs	0x4a5328
00000000004a52bc	str	w19, [x9], #0x4
00000000004a52c0	str	x9, [sp, #0x60]
00000000004a52c4	b	0x4a53ec
00000000004a52c8	ldp	x9, x8, [sp, #0x60]
00000000004a52cc	cmp	x9, x8
00000000004a52d0	b.hs	0x4a52e0
00000000004a52d4	str	w25, [x9], #0x4
00000000004a52d8	str	x9, [sp, #0x60]
00000000004a52dc	b	0x4a54f0
00000000004a52e0	ldr	x0, [sp, #0x58]
00000000004a52e4	sub	x10, x9, x0
00000000004a52e8	asr	x19, x10, #2
00000000004a52ec	add	x10, x19, #0x1
00000000004a52f0	lsr	x11, x10, #62
00000000004a52f4	cbnz	x11, 0x4a5880
00000000004a52f8	sub	x8, x8, x0
00000000004a52fc	asr	x11, x8, #1
00000000004a5300	cmp	x11, x10
00000000004a5304	csel	x10, x11, x10, hi
00000000004a5308	cmp	x8, x28
00000000004a530c	csel	x1, x10, x21, lo
00000000004a5310	cbz	x1, 0x4a5370
00000000004a5314	mov	x0, x24
00000000004a5318	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000004a531c	mov	x8, x0
00000000004a5320	ldp	x0, x9, [sp, #0x58]
00000000004a5324	b	0x4a5374
00000000004a5328	ldr	x0, [sp, #0x58]
00000000004a532c	sub	x10, x9, x0
00000000004a5330	asr	x20, x10, #2
00000000004a5334	add	x10, x20, #0x1
00000000004a5338	lsr	x11, x10, #62
00000000004a533c	cbnz	x11, 0x4a58e8
00000000004a5340	sub	x8, x8, x0
00000000004a5344	asr	x11, x8, #1
00000000004a5348	cmp	x11, x10
00000000004a534c	csel	x10, x11, x10, hi
00000000004a5350	cmp	x8, x28
00000000004a5354	csel	x1, x10, x21, lo
00000000004a5358	cbz	x1, 0x4a53ac
00000000004a535c	mov	x0, x24
00000000004a5360	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000004a5364	mov	x8, x0
00000000004a5368	ldp	x0, x9, [sp, #0x58]
00000000004a536c	b	0x4a53b0
00000000004a5370	mov	x8, #0x0
00000000004a5374	add	x10, x8, x19, lsl #2
00000000004a5378	mov	x11, x10
00000000004a537c	str	w25, [x11], #0x4
00000000004a5380	cmp	x9, x0
00000000004a5384	b.eq	0x4a5394
00000000004a5388	ldr	w12, [x9, #-0x4]!
00000000004a538c	str	w12, [x10, #-0x4]!
00000000004a5390	b	0x4a5380
00000000004a5394	add	x8, x8, x1, lsl #2
00000000004a5398	stp	x10, x11, [sp, #0x58]
00000000004a539c	str	x8, [sp, #0x68]
00000000004a53a0	cbz	x0, 0x4a54f0
00000000004a53a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004a53a8	b	0x4a54f0
00000000004a53ac	mov	x8, #0x0
00000000004a53b0	add	x10, x8, x20, lsl #2
00000000004a53b4	mov	x11, x10
00000000004a53b8	str	w19, [x11], #0x4
00000000004a53bc	mov	x20, #-0x5555555555555556
00000000004a53c0	movk	x20, #0x2aaa, lsl #48
00000000004a53c4	cmp	x9, x0
00000000004a53c8	b.eq	0x4a53d8
00000000004a53cc	ldr	w12, [x9, #-0x4]!
00000000004a53d0	str	w12, [x10, #-0x4]!
00000000004a53d4	b	0x4a53c4
00000000004a53d8	add	x8, x8, x1, lsl #2
00000000004a53dc	stp	x10, x11, [sp, #0x58]
00000000004a53e0	str	x8, [sp, #0x68]
00000000004a53e4	cbz	x0, 0x4a53ec
00000000004a53e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004a53ec	ldp	x8, x9, [x22, #0x20]
00000000004a53f0	cmp	x8, x9
00000000004a53f4	b.eq	0x4a5414
00000000004a53f8	ldr	w9, [x27]
00000000004a53fc	ldrh	w10, [x27, #0x4]
00000000004a5400	strh	w10, [x8, #0x4]
00000000004a5404	str	w9, [x8]
00000000004a5408	add	x9, x8, #0x6
00000000004a540c	str	x9, [x22, #0x20]
00000000004a5410	b	0x4a54d0
00000000004a5414	ldr	x9, [x23]
00000000004a5418	sub	x8, x8, x9
00000000004a541c	asr	x8, x8, #1
00000000004a5420	mov	x9, #-0x5555555555555556
00000000004a5424	movk	x9, #0xaaab
00000000004a5428	mul	x19, x8, x9
00000000004a542c	add	x8, x19, #0x1
00000000004a5430	cmp	x8, x20
00000000004a5434	b.hi	0x4a58f4
00000000004a5438	lsl	x9, x19, #1
00000000004a543c	cmp	x9, x8
00000000004a5440	csel	x8, x9, x8, hi
00000000004a5444	mov	x9, #0x5555555555555555
00000000004a5448	movk	x9, #0x1555, lsl #48
00000000004a544c	cmp	x19, x9
00000000004a5450	csel	x1, x8, x20, lo
00000000004a5454	cbz	x1, 0x4a5464
00000000004a5458	ldr	x0, [sp, #0x28]
00000000004a545c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorI12BondTabEntryEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS6_m
00000000004a5460	b	0x4a5468
00000000004a5464	mov	x0, #0x0
00000000004a5468	mov	w8, #0x6
00000000004a546c	madd	x9, x19, x8, x0
00000000004a5470	ldr	w8, [x27]
00000000004a5474	ldrh	w10, [x27, #0x4]
00000000004a5478	strh	w10, [x9, #0x4]
00000000004a547c	str	w8, [x9]
00000000004a5480	ldp	x11, x8, [x22, #0x18]
00000000004a5484	mov	x10, x9
00000000004a5488	cmp	x8, x11
00000000004a548c	b.eq	0x4a54ac
00000000004a5490	ldr	w12, [x8, #-0x6]!
00000000004a5494	ldrh	w13, [x8, #0x4]
00000000004a5498	str	w12, [x10, #-0x6]!
00000000004a549c	strh	w13, [x10, #0x4]
00000000004a54a0	cmp	x8, x11
00000000004a54a4	b.ne	0x4a5490
00000000004a54a8	ldr	x8, [x23]
00000000004a54ac	mov	w11, #0x6
00000000004a54b0	madd	x11, x1, x11, x0
00000000004a54b4	add	x9, x9, #0x6
00000000004a54b8	stp	x10, x9, [x22, #0x18]
00000000004a54bc	str	x11, [x22, #0x28]
00000000004a54c0	cbz	x8, 0x4a54d0
00000000004a54c4	mov	x0, x8
00000000004a54c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004a54cc	ldr	x9, [x22, #0x20]
00000000004a54d0	ldr	x8, [sp, #0x8]
00000000004a54d4	ldrh	w8, [x8, #0x10]
00000000004a54d8	ldurh	w10, [x9, #-0x6]
00000000004a54dc	add	w10, w10, w8
00000000004a54e0	sturh	w10, [x9, #-0x6]
00000000004a54e4	ldurh	w10, [x9, #-0x4]
00000000004a54e8	add	w8, w10, w8
00000000004a54ec	sturh	w8, [x9, #-0x4]
00000000004a54f0	add	x9, x27, #0x6
00000000004a54f4	ldr	x8, [sp, #0x30]
00000000004a54f8	ldr	x8, [x8, #0x20]
00000000004a54fc	cmp	x9, x8
00000000004a5500	b.ne	0x4a5284
00000000004a5504	ldr	x8, [sp, #0x30]
00000000004a5508	ldr	x8, [x8, #0x18]
00000000004a550c	cmp	x8, x9
00000000004a5510	ldr	x21, [sp, #0x20]
00000000004a5514	b.eq	0x4a55fc
00000000004a5518	mov	x9, #0x0
00000000004a551c	ldr	x10, [sp, #0x58]
00000000004a5520	ldr	x12, [x23]
00000000004a5524	and	x11, x26, #0xffffffff
00000000004a5528	add	x12, x12, #0x5
00000000004a552c	ldr	w13, [x10, x9, lsl #2]
00000000004a5530	tbz	w13, #0x1f, 0x4a55e8
00000000004a5534	cmp	w26, #0x1
00000000004a5538	b.lt	0x4a55b4
00000000004a553c	mov	x13, #0x0
00000000004a5540	ldr	x14, [sp, #0x8]
00000000004a5544	ldr	w16, [x14, #0x10]
00000000004a5548	ldr	x15, [sp, #0x40]
00000000004a554c	mov	x14, x12
00000000004a5550	ldursh	w17, [x14, #-0x5]
00000000004a5554	cmp	w16, w17
00000000004a5558	b.eq	0x4a5568
00000000004a555c	ldursh	w17, [x14, #-0x3]
00000000004a5560	cmp	w16, w17
00000000004a5564	b.ne	0x4a559c
00000000004a5568	ldrb	w0, [x8, #0x4]
00000000004a556c	ldurb	w17, [x14, #-0x1]
00000000004a5570	cmp	w0, w17
00000000004a5574	b.ne	0x4a5584
00000000004a5578	ldr	w17, [x15, x13, lsl #2]
00000000004a557c	tbz	w17, #0x1f, 0x4a559c
00000000004a5580	b	0x4a55bc
00000000004a5584	cmp	w0, #0x1
00000000004a5588	b.ne	0x4a559c
00000000004a558c	ldrb	w0, [x8, #0x5]
; ... (truncated 272 instructions)
```

### `ParseException::MakeLabelGroup(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::vector<unsigned char, std::__1::allocator<unsigned char>> const&, std::__1::vector<unsigned char, std::__1::allocator<unsigned char>> const&, unsigned long, unsigned long, unsigned long*, AttachedChargeList const&) const`

- **符号原名**：`__ZNK14ParseException14MakeLabelGroupERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKNS0_6vectorIhNS4_IhEEEESD_mmPmRK18AttachedChargeList`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：186 行

```asm
00000000004a5c84	sub	sp, sp, #0x80
00000000004a5c88	stp	x28, x27, [sp, #0x20]
00000000004a5c8c	stp	x26, x25, [sp, #0x30]
00000000004a5c90	stp	x24, x23, [sp, #0x40]
00000000004a5c94	stp	x22, x21, [sp, #0x50]
00000000004a5c98	stp	x20, x19, [sp, #0x60]
00000000004a5c9c	stp	x29, x30, [sp, #0x70]
00000000004a5ca0	add	x29, sp, #0x70
00000000004a5ca4	mov	x25, x7
00000000004a5ca8	mov	x19, x6
00000000004a5cac	mov	x28, x5
00000000004a5cb0	mov	x24, x4
00000000004a5cb4	str	x3, [sp, #0x8]
00000000004a5cb8	mov	x26, x2
00000000004a5cbc	mov	x21, x1
00000000004a5cc0	mov	x27, x0
00000000004a5cc4	mov	w0, #0x98
00000000004a5cc8	bl	0x5759bc ; symbol stub for: __Znwm
00000000004a5ccc	mov	x20, x0
00000000004a5cd0	mov	x1, x27
00000000004a5cd4	bl	__ZN19LabelGroupExceptionC2EPK14ParseException
00000000004a5cd8	ldr	x22, [x19]
00000000004a5cdc	add	x0, x27, #0x8
00000000004a5ce0	ldrsb	w8, [x27, #0x1f]
00000000004a5ce4	tbz	w8, #0x1f, 0x4a5cec
00000000004a5ce8	ldr	x0, [x0]
00000000004a5cec	bl	0x5762c8 ; symbol stub for: _strlen
00000000004a5cf0	cmp	x22, x0
00000000004a5cf4	ccmp	x28, #0x0, #0x4, ne
00000000004a5cf8	b.eq	0x4a5da4
00000000004a5cfc	mov	x27, #0x0
00000000004a5d00	mov	x22, x28
00000000004a5d04	mov	w28, #0x0
00000000004a5d08	mov	x23, x24
00000000004a5d0c	str	x22, [sp]
00000000004a5d10	ldr	x10, [sp, #0x8]
00000000004a5d14	ldr	x8, [x10]
00000000004a5d18	ldrb	w8, [x8, x23]
00000000004a5d1c	cmp	w8, #0x40
00000000004a5d20	b.ne	0x4a5d60
00000000004a5d24	ldrsb	w8, [x21, #0x17]
00000000004a5d28	tbnz	w8, #0x1f, 0x4a5d4c
00000000004a5d2c	ldrb	w8, [x21, x23]
00000000004a5d30	sub	w9, w8, #0x30
00000000004a5d34	cmp	w9, #0x9
00000000004a5d38	b.hi	0x4a5d60
00000000004a5d3c	mov	w9, #0xa
00000000004a5d40	madd	w8, w28, w9, w8
00000000004a5d44	sub	w28, w8, #0x30
00000000004a5d48	b	0x4a5d90
00000000004a5d4c	ldr	x8, [x21]
00000000004a5d50	ldrb	w8, [x8, x23]
00000000004a5d54	sub	w9, w8, #0x30
00000000004a5d58	cmp	w9, #0xa
00000000004a5d5c	b.lo	0x4a5d3c
00000000004a5d60	cbz	w28, 0x4a5d88
00000000004a5d64	ldr	x0, [x20, #0x38]
00000000004a5d68	ldr	x8, [x0]
00000000004a5d6c	ldr	x8, [x8, #0x8]
00000000004a5d70	mov	x1, x27
00000000004a5d74	blr	x8
00000000004a5d78	tbnz	w0, #0x1f, 0x4a5f0c
00000000004a5d7c	add	x8, x20, w0, uxtw #2
00000000004a5d80	str	w28, [x8, #0x40]
00000000004a5d84	ldr	x10, [sp, #0x8]
00000000004a5d88	mov	w28, #0x0
00000000004a5d8c	add	x27, x27, #0x1
00000000004a5d90	add	x23, x23, #0x1
00000000004a5d94	subs	x22, x22, #0x1
00000000004a5d98	b.ne	0x4a5d14
00000000004a5d9c	ldr	x22, [x19]
00000000004a5da0	ldr	x28, [sp]
00000000004a5da4	cbz	x22, 0x4a5e48
00000000004a5da8	mov	x22, #0x0
00000000004a5dac	str	wzr, [sp, #0x10]
00000000004a5db0	str	wzr, [sp, #0x1c]
00000000004a5db4	add	x3, x24, x22
00000000004a5db8	add	x5, sp, #0x10
00000000004a5dbc	add	x6, sp, #0x1c
00000000004a5dc0	mov	x0, x25
00000000004a5dc4	mov	x1, x21
00000000004a5dc8	mov	x2, x26
00000000004a5dcc	mov	w4, #0x1
00000000004a5dd0	bl	__ZNK18AttachedChargeList10GetChargesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKNS0_6vectorIhNS4_IhEEEEmmPiSE_
00000000004a5dd4	ldr	w23, [sp, #0x10]
00000000004a5dd8	cbz	w23, 0x4a5e04
00000000004a5ddc	ldr	x0, [x20, #0x38]
00000000004a5de0	ldr	x8, [x0]
00000000004a5de4	ldr	x8, [x8, #0x8]
00000000004a5de8	mov	x1, #0x0
00000000004a5dec	blr	x8
00000000004a5df0	tbnz	w0, #0x1f, 0x4a5e04
00000000004a5df4	add	x8, x20, w0, uxtw #2
00000000004a5df8	ldr	w9, [x8, #0x5c]
00000000004a5dfc	add	w9, w9, w23
00000000004a5e00	str	w9, [x8, #0x5c]
00000000004a5e04	ldr	w23, [sp, #0x1c]
00000000004a5e08	cbz	w23, 0x4a5e34
00000000004a5e0c	ldr	x0, [x20, #0x38]
00000000004a5e10	ldr	x8, [x0]
00000000004a5e14	ldr	x8, [x8, #0x8]
00000000004a5e18	mov	x1, #0x0
00000000004a5e1c	blr	x8
00000000004a5e20	tbnz	w0, #0x1f, 0x4a5e34
00000000004a5e24	add	x8, x20, w0, uxtw #2
00000000004a5e28	ldr	w9, [x8, #0x78]
00000000004a5e2c	add	w9, w9, w23
00000000004a5e30	str	w9, [x8, #0x78]
00000000004a5e34	add	x22, x22, #0x1
00000000004a5e38	ldr	x8, [x19]
00000000004a5e3c	cmp	x22, x8
00000000004a5e40	b.lo	0x4a5dac
00000000004a5e44	b	0x4a5e4c
00000000004a5e48	mov	x8, #0x0
00000000004a5e4c	str	xzr, [sp, #0x18]
00000000004a5e50	add	x2, x8, x24
00000000004a5e54	sub	x3, x28, x8
00000000004a5e58	add	x4, sp, #0x10
00000000004a5e5c	add	x5, sp, #0x1c
00000000004a5e60	add	x6, sp, #0x18
00000000004a5e64	mov	x0, x21
00000000004a5e68	ldr	x1, [sp, #0x8]
00000000004a5e6c	bl	__Z14GetTextChargesRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERKNS_6vectorIhNS3_IhEEEEmmPmPiSE_
00000000004a5e70	ldr	w21, [sp, #0x1c]
00000000004a5e74	cbz	w21, 0x4a5ea4
00000000004a5e78	ldr	x8, [x19]
00000000004a5e7c	sub	x1, x8, #0x1
00000000004a5e80	ldr	x0, [x20, #0x38]
00000000004a5e84	ldr	x8, [x0]
00000000004a5e88	ldr	x8, [x8, #0x8]
00000000004a5e8c	blr	x8
00000000004a5e90	tbnz	w0, #0x1f, 0x4a5ea4
00000000004a5e94	add	x8, x20, w0, uxtw #2
00000000004a5e98	ldr	w9, [x8, #0x5c]
00000000004a5e9c	add	w9, w9, w21
00000000004a5ea0	str	w9, [x8, #0x5c]
00000000004a5ea4	ldr	w21, [sp, #0x18]
00000000004a5ea8	cbz	w21, 0x4a5ed8
00000000004a5eac	ldr	x8, [x19]
00000000004a5eb0	sub	x1, x8, #0x1
00000000004a5eb4	ldr	x0, [x20, #0x38]
00000000004a5eb8	ldr	x8, [x0]
00000000004a5ebc	ldr	x8, [x8, #0x8]
00000000004a5ec0	blr	x8
00000000004a5ec4	tbnz	w0, #0x1f, 0x4a5ed8
00000000004a5ec8	add	x8, x20, w0, uxtw #2
00000000004a5ecc	ldr	w9, [x8, #0x78]
00000000004a5ed0	add	w9, w9, w21
00000000004a5ed4	str	w9, [x8, #0x78]
00000000004a5ed8	ldr	x8, [sp, #0x10]
00000000004a5edc	ldr	x9, [x19]
00000000004a5ee0	add	x8, x9, x8
00000000004a5ee4	str	x8, [x19]
00000000004a5ee8	mov	x0, x20
00000000004a5eec	ldp	x29, x30, [sp, #0x70]
00000000004a5ef0	ldp	x20, x19, [sp, #0x60]
00000000004a5ef4	ldp	x22, x21, [sp, #0x50]
00000000004a5ef8	ldp	x24, x23, [sp, #0x40]
00000000004a5efc	ldp	x26, x25, [sp, #0x30]
00000000004a5f00	ldp	x28, x27, [sp, #0x20]
00000000004a5f04	add	sp, sp, #0x80
00000000004a5f08	ret
00000000004a5f0c	mov	w0, #0x38
00000000004a5f10	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000004a5f14	mov	x19, x0
00000000004a5f18	add	x2, x27, x24
00000000004a5f1c	mov	x1, x21
00000000004a5f20	mov	w3, #0x6
00000000004a5f24	mov	w4, #0x0
00000000004a5f28	mov	w5, #0x0
00000000004a5f2c	bl	__ZN10ParseErrorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEm11ParseResultii
00000000004a5f30	adrp	x1, 472 ; 0x67d000
00000000004a5f34	add	x1, x1, #0xd50
00000000004a5f38	adrp	x2, -1115 ; 0x4a000
00000000004a5f3c	add	x2, x2, #0x8b4
00000000004a5f40	mov	x0, x19
00000000004a5f44	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000004a5f48	mov	x21, x0
00000000004a5f4c	mov	x0, x20
00000000004a5f50	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004a5f54	b	0x4a5f64
00000000004a5f58	mov	x21, x0
00000000004a5f5c	mov	x0, x19
00000000004a5f60	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000004a5f64	mov	x0, x21
00000000004a5f68	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ParseException::GetConnectionNodeNumber(LabelGroupException const*, int) const`

- **符号原名**：`__ZNK14ParseException23GetConnectionNodeNumberEPK19LabelGroupExceptioni`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：76 行

```asm
00000000004a5078	sub	sp, sp, #0x50
00000000004a507c	stp	x22, x21, [sp, #0x20]
00000000004a5080	stp	x20, x19, [sp, #0x30]
00000000004a5084	stp	x29, x30, [sp, #0x40]
00000000004a5088	add	x29, sp, #0x40
00000000004a508c	mov	x19, x2
00000000004a5090	mov	x21, x1
00000000004a5094	mov	x20, x0
00000000004a5098	ldr	x8, [x0]
00000000004a509c	ldr	x8, [x8, #0x40]
00000000004a50a0	blr	x8
00000000004a50a4	tbnz	w19, #0x1f, 0x4a50dc
00000000004a50a8	mov	x22, x0
00000000004a50ac	bl	__ZNK13AtomBondTable14NumConnectionsEv
00000000004a50b0	ldr	w8, [x21, #0x10]
00000000004a50b4	ldr	x9, [x22, #0x18]
00000000004a50b8	mov	w10, #0x6
00000000004a50bc	umull	x10, w19, w10
00000000004a50c0	ldrsh	w9, [x9, x10]
00000000004a50c4	add	w0, w8, w9
00000000004a50c8	ldp	x29, x30, [sp, #0x40]
00000000004a50cc	ldp	x20, x19, [sp, #0x30]
00000000004a50d0	ldp	x22, x21, [sp, #0x20]
00000000004a50d4	add	sp, sp, #0x50
00000000004a50d8	ret
00000000004a50dc	mov	w0, #0x38
00000000004a50e0	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000004a50e4	mov	x19, x0
00000000004a50e8	add	x1, x20, #0x8
00000000004a50ec	ldrsb	w8, [x20, #0x1f]
00000000004a50f0	tbz	w8, #0x1f, 0x4a50f8
00000000004a50f4	ldr	x1, [x1]
00000000004a50f8	add	x0, sp, #0x8
00000000004a50fc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004a5100	adrp	x8, 472 ; 0x67d000
00000000004a5104	add	x8, x8, #0xd78
00000000004a5108	add	x8, x8, #0x10
00000000004a510c	mov	x0, x19
00000000004a5110	str	x8, [x0], #0x8
00000000004a5114	ldrsb	w8, [sp, #0x1f]
00000000004a5118	tbz	w8, #0x1f, 0x4a512c
00000000004a511c	mov	w21, #0x1
00000000004a5120	ldp	x1, x2, [sp, #0x8]
00000000004a5124	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000004a5128	b	0x4a513c
00000000004a512c	ldur	q0, [sp, #0x8]
00000000004a5130	ldr	x8, [sp, #0x18]
00000000004a5134	str	x8, [x0, #0x10]
00000000004a5138	str	q0, [x0]
00000000004a513c	str	xzr, [x19, #0x20]
00000000004a5140	adrp	x8, 240 ; 0x595000
00000000004a5144	ldr	d0, [x8, #0xf18]
00000000004a5148	str	d0, [x19, #0x28]
00000000004a514c	str	wzr, [x19, #0x30]
00000000004a5150	mov	w21, #0x0
00000000004a5154	adrp	x1, 472 ; 0x67d000
00000000004a5158	add	x1, x1, #0xd50
00000000004a515c	adrp	x2, -1115 ; 0x4a000
00000000004a5160	add	x2, x2, #0x8b4
00000000004a5164	mov	x0, x19
00000000004a5168	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000004a516c	brk	#0x1
00000000004a5170	mov	x20, x0
00000000004a5174	ldrsb	w8, [sp, #0x1f]
00000000004a5178	tbz	w8, #0x1f, 0x4a518c
00000000004a517c	ldr	x0, [sp, #0x8]
00000000004a5180	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004a5184	tbnz	w21, #0x0, 0x4a5198
00000000004a5188	b	0x4a51a0
00000000004a518c	cbnz	w21, 0x4a5198
00000000004a5190	b	0x4a51a0
00000000004a5194	mov	x20, x0
00000000004a5198	mov	x0, x19
00000000004a519c	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000004a51a0	mov	x0, x20
00000000004a51a4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ParseException::GetAtomByPosition(unsigned long) const`

- **符号原名**：`__ZNK14ParseException17GetAtomByPositionEm`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：65 行

```asm
00000000004a4f74	stp	x26, x25, [sp, #-0x50]!
00000000004a4f78	stp	x24, x23, [sp, #0x10]
00000000004a4f7c	stp	x22, x21, [sp, #0x20]
00000000004a4f80	stp	x20, x19, [sp, #0x30]
00000000004a4f84	stp	x29, x30, [sp, #0x40]
00000000004a4f88	add	x29, sp, #0x40
00000000004a4f8c	ldr	x20, [x0, #0x28]
00000000004a4f90	ldp	x9, x8, [x20, #0x18]
00000000004a4f94	sub	x8, x8, x9
00000000004a4f98	lsr	x8, x8, #4
00000000004a4f9c	mov	w22, #0x4ec5
00000000004a4fa0	movk	w22, #0xc4ec, lsl #16
00000000004a4fa4	mul	w9, w8, w22
00000000004a4fa8	cmp	w9, #0x0
00000000004a4fac	cset	w8, gt
00000000004a4fb0	cmp	w9, #0x1
00000000004a4fb4	ccmp	x1, #0x0, #0x4, ge
00000000004a4fb8	b.ne	0x4a4fc4
00000000004a4fbc	mov	w21, #0x0
00000000004a4fc0	b	0x4a5058
00000000004a4fc4	mov	x19, x1
00000000004a4fc8	mov	w21, #0x0
00000000004a4fcc	mov	x23, #0x0
00000000004a4fd0	mov	w24, #0x18
00000000004a4fd4	mov	w25, #0xaf8b
00000000004a4fd8	movk	w25, #0x8af8, lsl #16
00000000004a4fdc	mov	w26, #0x118
00000000004a4fe0	bl	0x573214 ; symbol stub for: __Z11csGetPTablev
00000000004a4fe4	ldr	x8, [x20, #0x18]
00000000004a4fe8	ldrsh	w9, [x8, x24]
00000000004a4fec	cmp	w9, #0x1
00000000004a4ff0	b.lt	0x4a5014
00000000004a4ff4	ldp	x11, x10, [x0, #0x8]
00000000004a4ff8	sub	x10, x10, x11
00000000004a4ffc	lsr	x10, x10, #3
00000000004a5000	mul	w10, w10, w25
00000000004a5004	cmp	w10, w9
00000000004a5008	umaddl	x9, w9, w26, x11
00000000004a500c	csel	x9, xzr, x9, le
00000000004a5010	b	0x4a5018
00000000004a5014	mov	x9, #0x0
00000000004a5018	ldrsb	w10, [x9, #0x4f]
00000000004a501c	tbnz	w10, #0x1f, 0x4a5028
00000000004a5020	and	x9, x10, #0xff
00000000004a5024	b	0x4a502c
00000000004a5028	ldr	x9, [x9, #0x40]
00000000004a502c	add	x23, x9, x23
00000000004a5030	ldr	x9, [x20, #0x20]
00000000004a5034	sub	x8, x9, x8
00000000004a5038	lsr	x8, x8, #4
00000000004a503c	mul	w8, w8, w22
00000000004a5040	add	w21, w21, #0x1
00000000004a5044	cmp	w21, w8
00000000004a5048	cset	w8, lt
00000000004a504c	add	x24, x24, #0xd0
00000000004a5050	ccmp	x23, x19, #0x4, lt
00000000004a5054	b.ne	0x4a4fe0
00000000004a5058	cmp	w8, #0x0
00000000004a505c	csinv	w0, w21, wzr, ne
00000000004a5060	ldp	x29, x30, [sp, #0x40]
00000000004a5064	ldp	x20, x19, [sp, #0x30]
00000000004a5068	ldp	x22, x21, [sp, #0x20]
00000000004a506c	ldp	x24, x23, [sp, #0x10]
00000000004a5070	ldp	x26, x25, [sp], #0x50
00000000004a5074	ret
```

### `ParseException::GetABT(LabelGroupException const*) const`

- **符号原名**：`__ZNK14ParseException6GetABTEPK19LabelGroupException`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：61 行

```asm
00000000004a4cdc	stp	x20, x19, [sp, #-0x20]!
00000000004a4ce0	stp	x29, x30, [sp, #0x10]
00000000004a4ce4	add	x29, sp, #0x10
00000000004a4ce8	mov	x19, x0
00000000004a4cec	ldp	x8, x9, [x1, #0x18]
00000000004a4cf0	sub	x9, x9, x8
00000000004a4cf4	lsr	x10, x9, #4
00000000004a4cf8	cmp	w10, #0x1
00000000004a4cfc	b.lt	0x4a4d2c
00000000004a4d00	mov	w20, #0x0
00000000004a4d04	ubfx	x9, x9, #4, #32
00000000004a4d08	add	x9, x9, #0x1
00000000004a4d0c	sub	w10, w9, #0x2
00000000004a4d10	add	x10, x8, w10, uxtw #4
00000000004a4d14	ldr	w10, [x10, #0x8]
00000000004a4d18	add	w20, w10, w20
00000000004a4d1c	sub	x9, x9, #0x1
00000000004a4d20	cmp	x9, #0x1
00000000004a4d24	b.hi	0x4a4d0c
00000000004a4d28	b	0x4a4d30
00000000004a4d2c	mov	w20, #0x0
00000000004a4d30	mov	x0, x1
00000000004a4d34	bl	__ZNK19LabelGroupException10SumChargesEv
00000000004a4d38	ldp	x10, x8, [x19, #0x28]
00000000004a4d3c	sub	x9, x8, x10
00000000004a4d40	asr	x9, x9, #3
00000000004a4d44	mov	x11, #0x8e39
00000000004a4d48	movk	x11, #0x38e3, lsl #16
00000000004a4d4c	movk	x11, #0xe38e, lsl #32
00000000004a4d50	movk	x11, #0x8e38, lsl #48
00000000004a4d54	mul	x11, x9, x11
00000000004a4d58	add	x9, x10, #0x48
00000000004a4d5c	cmp	x11, #0x2
00000000004a4d60	ccmp	x9, x8, #0x4, hs
00000000004a4d64	b.ne	0x4a4d7c
00000000004a4d68	mov	x11, x10
00000000004a4d6c	add	x0, x11, #0x18
00000000004a4d70	ldp	x29, x30, [sp, #0x10]
00000000004a4d74	ldp	x20, x19, [sp], #0x20
00000000004a4d78	ret
00000000004a4d7c	ldr	w11, [x9, #0xc]
00000000004a4d80	cmp	w11, w0
00000000004a4d84	b.ne	0x4a4da4
00000000004a4d88	ldr	w12, [x10, #0xc]
00000000004a4d8c	mov	x11, x9
00000000004a4d90	cmp	w12, w0
00000000004a4d94	b.ne	0x4a4da8
00000000004a4d98	ldr	w11, [x9, #0x8]
00000000004a4d9c	cmp	w11, w20
00000000004a4da0	b.ge	0x4a4dbc
00000000004a4da4	mov	x11, x10
00000000004a4da8	add	x9, x9, #0x48
00000000004a4dac	mov	x10, x11
00000000004a4db0	cmp	x9, x8
00000000004a4db4	b.ne	0x4a4d7c
00000000004a4db8	b	0x4a4d6c
00000000004a4dbc	ldr	w12, [x10, #0x8]
00000000004a4dc0	cmp	w11, w12
00000000004a4dc4	ccmp	w12, w20, #0x8, ge
00000000004a4dc8	csel	x11, x9, x10, lt
00000000004a4dcc	b	0x4a4da8
```

### `ParseException::AddValence(int, int, int, int)`

- **符号原名**：`__ZN14ParseException10AddValenceEiiii`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：55 行

```asm
00000000004a2d4c	sub	sp, sp, #0x80
00000000004a2d50	stp	x22, x21, [sp, #0x50]
00000000004a2d54	stp	x20, x19, [sp, #0x60]
00000000004a2d58	stp	x29, x30, [sp, #0x70]
00000000004a2d5c	add	x29, sp, #0x70
00000000004a2d60	mov	x20, x2
00000000004a2d64	mov	x21, x1
00000000004a2d68	mov	x19, x0
00000000004a2d6c	str	wzr, [sp, #0x10]
00000000004a2d70	adrp	x8, 522 ; 0x6ac000
00000000004a2d74	add	x8, x8, #0x820
00000000004a2d78	add	x8, x8, #0x10
00000000004a2d7c	str	x8, [sp, #0x8]
00000000004a2d80	stp	w3, w4, [sp, #0x14]
00000000004a2d84	movi.2d	v0, #0000000000000000
00000000004a2d88	stp	q0, q0, [sp, #0x20]
00000000004a2d8c	stur	q0, [sp, #0x40]
00000000004a2d90	ldr	x8, [x0, #0x38]!
00000000004a2d94	ldur	x22, [x0, #-0x8]
00000000004a2d98	cmp	x22, x8
00000000004a2d9c	b.hs	0x4a2db8
00000000004a2da0	add	x2, sp, #0x8
00000000004a2da4	mov	x1, x22
00000000004a2da8	bl	__ZNSt3__19allocatorI10OneValenceE9constructB8ue170006IS1_JS1_EEEvPT_DpOT0_
00000000004a2dac	add	x8, x22, #0x48
00000000004a2db0	str	x8, [x19, #0x30]
00000000004a2db4	b	0x4a2dc4
00000000004a2db8	add	x0, x19, #0x28
00000000004a2dbc	add	x1, sp, #0x8
00000000004a2dc0	bl	__ZNSt3__16vectorI10OneValenceNS_9allocatorIS1_EEE21__push_back_slow_pathIS1_EEvOT_
00000000004a2dc4	add	x0, sp, #0x8
00000000004a2dc8	bl	__ZN10OneValenceD2Ev
00000000004a2dcc	ldr	x8, [x19, #0x30]
00000000004a2dd0	sub	x0, x8, #0x30
00000000004a2dd4	sxtw	x1, w21
00000000004a2dd8	bl	__ZNSt3__16vectorI12AtomTabEntryNS_9allocatorIS1_EEE7reserveEm
00000000004a2ddc	ldr	x8, [x19, #0x30]
00000000004a2de0	sub	x0, x8, #0x18
00000000004a2de4	sxtw	x1, w20
00000000004a2de8	bl	__ZNSt3__16vectorI12BondTabEntryNS_9allocatorIS1_EEE7reserveEm
00000000004a2dec	ldr	x8, [x19, #0x30]
00000000004a2df0	sub	x0, x8, #0x48
00000000004a2df4	ldp	x29, x30, [sp, #0x70]
00000000004a2df8	ldp	x20, x19, [sp, #0x60]
00000000004a2dfc	ldp	x22, x21, [sp, #0x50]
00000000004a2e00	add	sp, sp, #0x80
00000000004a2e04	ret
00000000004a2e08	mov	x20, x0
00000000004a2e0c	b	0x4a2e18
00000000004a2e10	mov	x20, x0
00000000004a2e14	str	x22, [x19, #0x30]
00000000004a2e18	add	x0, sp, #0x8
00000000004a2e1c	bl	__ZN10OneValenceD2Ev
00000000004a2e20	mov	x0, x20
00000000004a2e24	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ParseException::TestConnection(LabelGroupException const*, LabelGroupReal*, int, preferredConnection) const`

- **符号原名**：`__ZNK14ParseException14TestConnectionEPK19LabelGroupExceptionP14LabelGroupReali19preferredConnection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
00000000004a4e48	sub	sp, sp, #0x30
00000000004a4e4c	stp	x20, x19, [sp, #0x10]
00000000004a4e50	stp	x29, x30, [sp, #0x20]
00000000004a4e54	add	x29, sp, #0x20
00000000004a4e58	mov	x19, x3
00000000004a4e5c	mov	x0, x1
00000000004a4e60	ldr	x8, [x1]
00000000004a4e64	ldr	x8, [x8, #0x18]
00000000004a4e68	add	x1, sp, #0xc
00000000004a4e6c	add	x2, sp, #0x8
00000000004a4e70	blr	x8
00000000004a4e74	ldr	w8, [sp, #0x8]
00000000004a4e78	cmp	w8, w19
00000000004a4e7c	b.lt	0x4a4e90
00000000004a4e80	ldp	x29, x30, [sp, #0x20]
00000000004a4e84	ldp	x20, x19, [sp, #0x10]
00000000004a4e88	add	sp, sp, #0x30
00000000004a4e8c	ret
00000000004a4e90	mov	w0, #0x38
00000000004a4e94	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000004a4e98	mov	x19, x0
00000000004a4e9c	mov	x1, #0x0
00000000004a4ea0	mov	w2, #0x1
00000000004a4ea4	mov	w3, #-0x1
00000000004a4ea8	mov	w4, #-0x1
00000000004a4eac	bl	__ZN10ParseErrorC1EPKc11ParseResultii
00000000004a4eb0	adrp	x1, 473 ; 0x67d000
00000000004a4eb4	add	x1, x1, #0xd50
00000000004a4eb8	adrp	x2, -1114 ; 0x4a000
00000000004a4ebc	add	x2, x2, #0x8b4
00000000004a4ec0	mov	x0, x19
00000000004a4ec4	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000004a4ec8	mov	x20, x0
00000000004a4ecc	mov	x0, x19
00000000004a4ed0	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000004a4ed4	mov	x0, x20
00000000004a4ed8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ParseException::ParseException(char const*, bool)`

- **符号原名**：`__ZN14ParseExceptionC2EPKcb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
00000000004a2cbc	sub	sp, sp, #0x40
00000000004a2cc0	stp	x22, x21, [sp, #0x10]
00000000004a2cc4	stp	x20, x19, [sp, #0x20]
00000000004a2cc8	stp	x29, x30, [sp, #0x30]
00000000004a2ccc	add	x29, sp, #0x30
00000000004a2cd0	mov	x21, x2
00000000004a2cd4	mov	x19, x0
00000000004a2cd8	adrp	x8, 522 ; 0x6ac000
00000000004a2cdc	add	x8, x8, #0x260
00000000004a2ce0	str	x8, [x0]
00000000004a2ce4	add	x20, x0, #0x8
00000000004a2ce8	mov	x0, x20
00000000004a2cec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004a2cf0	strb	w21, [x19, #0x20]
00000000004a2cf4	mov	x21, x19
00000000004a2cf8	str	xzr, [x21, #0x28]!
00000000004a2cfc	stp	xzr, xzr, [x19, #0x30]
00000000004a2d00	mov	x0, x19
00000000004a2d04	bl	__ZN18ParseExceptionList12AddExceptionEPK14ParseException
00000000004a2d08	mov	x0, x19
00000000004a2d0c	ldp	x29, x30, [sp, #0x30]
00000000004a2d10	ldp	x20, x19, [sp, #0x20]
00000000004a2d14	ldp	x22, x21, [sp, #0x10]
00000000004a2d18	add	sp, sp, #0x40
00000000004a2d1c	ret
00000000004a2d20	mov	x8, x21
00000000004a2d24	mov	x21, x0
00000000004a2d28	str	x8, [sp, #0x8]
00000000004a2d2c	add	x0, sp, #0x8
00000000004a2d30	bl	__ZNSt3__16vectorI10OneValenceNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000004a2d34	ldrsb	w8, [x19, #0x1f]
00000000004a2d38	tbz	w8, #0x1f, 0x4a2d44
00000000004a2d3c	ldr	x0, [x20]
00000000004a2d40	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004a2d44	mov	x0, x21
00000000004a2d48	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ParseException::Clone(LabelGroupException const*) const`

- **符号原名**：`__ZNK14ParseException5CloneEPK19LabelGroupException`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：30 行

```asm
00000000004a4edc	stp	x22, x21, [sp, #-0x30]!
00000000004a4ee0	stp	x20, x19, [sp, #0x10]
00000000004a4ee4	stp	x29, x30, [sp, #0x20]
00000000004a4ee8	add	x29, sp, #0x20
00000000004a4eec	mov	x20, x1
00000000004a4ef0	mov	x21, x0
00000000004a4ef4	mov	w0, #0x98
00000000004a4ef8	bl	0x5759bc ; symbol stub for: __Znwm
00000000004a4efc	mov	x19, x0
00000000004a4f00	mov	x1, x21
00000000004a4f04	bl	__ZN19LabelGroupExceptionC2EPK14ParseException
00000000004a4f08	mov	x0, x19
00000000004a4f0c	mov	x1, x20
00000000004a4f10	bl	__ZN14LabelGroupReal19CopyConnectionsFromEPKS_
00000000004a4f14	mov	x0, x19
00000000004a4f18	ldp	x29, x30, [sp, #0x20]
00000000004a4f1c	ldp	x20, x19, [sp, #0x10]
00000000004a4f20	ldp	x22, x21, [sp], #0x30
00000000004a4f24	ret
00000000004a4f28	mov	x20, x0
00000000004a4f2c	ldr	x8, [x19]
00000000004a4f30	ldr	x8, [x8, #0x10]
00000000004a4f34	mov	x0, x19
00000000004a4f38	blr	x8
00000000004a4f3c	b	0x4a4f4c
00000000004a4f40	mov	x20, x0
00000000004a4f44	mov	x0, x19
00000000004a4f48	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004a4f4c	mov	x0, x20
00000000004a4f50	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ParseException::GetValences(int*, int*) const`

- **符号原名**：`__ZNK14ParseException11GetValencesEPiS0_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
00000000004a4c84	ldp	x9, x8, [x0, #0x28]
00000000004a4c88	cmp	x8, x9
00000000004a4c8c	b.eq	0x4a4cd0
00000000004a4c90	ldr	w10, [x9, #0x8]
00000000004a4c94	str	w10, [x2]
00000000004a4c98	str	w10, [x1]
00000000004a4c9c	add	x9, x9, #0x48
00000000004a4ca0	cmp	x9, x8
00000000004a4ca4	b.eq	0x4a4cd8
00000000004a4ca8	ldr	w10, [x9, #0x8]
00000000004a4cac	ldr	w11, [x1]
00000000004a4cb0	cmp	w10, w11
00000000004a4cb4	b.ge	0x4a4cbc
00000000004a4cb8	str	w10, [x1]
00000000004a4cbc	ldr	w11, [x2]
00000000004a4cc0	cmp	w10, w11
00000000004a4cc4	b.le	0x4a4c9c
00000000004a4cc8	str	w10, [x2]
00000000004a4ccc	b	0x4a4c9c
00000000004a4cd0	str	wzr, [x2]
00000000004a4cd4	str	wzr, [x1]
00000000004a4cd8	ret
```

### `ParseException::~ParseException()`

- **符号原名**：`__ZN14ParseExceptionD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
00000000004a31d0	sub	sp, sp, #0x30
00000000004a31d4	stp	x20, x19, [sp, #0x10]
00000000004a31d8	stp	x29, x30, [sp, #0x20]
00000000004a31dc	add	x29, sp, #0x20
00000000004a31e0	mov	x19, x0
00000000004a31e4	adrp	x8, 521 ; 0x6ac000
00000000004a31e8	add	x8, x8, #0x260
00000000004a31ec	str	x8, [x0]
00000000004a31f0	add	x8, x0, #0x28
00000000004a31f4	str	x8, [sp, #0x8]
00000000004a31f8	add	x0, sp, #0x8
00000000004a31fc	bl	__ZNSt3__16vectorI10OneValenceNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000004a3200	ldrsb	w8, [x19, #0x1f]
00000000004a3204	tbz	w8, #0x1f, 0x4a3210
00000000004a3208	ldr	x0, [x19, #0x8]
00000000004a320c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004a3210	mov	x0, x19
00000000004a3214	ldp	x29, x30, [sp, #0x20]
00000000004a3218	ldp	x20, x19, [sp, #0x10]
00000000004a321c	add	sp, sp, #0x30
00000000004a3220	ret
```

### `ParseException::NumAtoms(LabelGroupException const*) const`

- **符号原名**：`__ZNK14ParseException8NumAtomsEPK19LabelGroupException`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
00000000004a69f8	stp	x29, x30, [sp, #-0x10]!
00000000004a69fc	mov	x29, sp
00000000004a6a00	ldr	x8, [x0]
00000000004a6a04	ldr	x8, [x8, #0x40]
00000000004a6a08	blr	x8
00000000004a6a0c	ldp	x9, x8, [x0]
00000000004a6a10	sub	x8, x8, x9
00000000004a6a14	lsr	x8, x8, #4
00000000004a6a18	mov	w9, #0x4ec5
00000000004a6a1c	movk	w9, #0xc4ec, lsl #16
00000000004a6a20	mul	w0, w8, w9
00000000004a6a24	ldp	x29, x30, [sp], #0x10
00000000004a6a28	ret
```

### `ParseException::NumBonds(LabelGroupException const*) const`

- **符号原名**：`__ZNK14ParseException8NumBondsEPK19LabelGroupException`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
00000000004a6a2c	stp	x29, x30, [sp, #-0x10]!
00000000004a6a30	mov	x29, sp
00000000004a6a34	ldr	x8, [x0]
00000000004a6a38	ldr	x8, [x8, #0x40]
00000000004a6a3c	blr	x8
00000000004a6a40	ldp	x9, x8, [x0, #0x18]
00000000004a6a44	sub	x8, x8, x9
00000000004a6a48	lsr	x8, x8, #1
00000000004a6a4c	mov	w9, #0xaaab
00000000004a6a50	movk	w9, #0xaaaa, lsl #16
00000000004a6a54	mul	w0, w8, w9
00000000004a6a58	ldp	x29, x30, [sp], #0x10
00000000004a6a5c	ret
```

### `ParseException::NumAtoms() const`

- **符号原名**：`__ZNK14ParseException8NumAtomsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
00000000004a69b8	ldr	x8, [x0, #0x28]
00000000004a69bc	ldp	x8, x9, [x8, #0x18]
00000000004a69c0	sub	x8, x9, x8
00000000004a69c4	lsr	x8, x8, #4
00000000004a69c8	mov	w9, #0x4ec5
00000000004a69cc	movk	w9, #0xc4ec, lsl #16
00000000004a69d0	mul	w0, w8, w9
00000000004a69d4	ret
```

### `ParseException::NumBonds() const`

- **符号原名**：`__ZNK14ParseException8NumBondsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
00000000004a69d8	ldr	x8, [x0, #0x28]
00000000004a69dc	ldp	x8, x9, [x8, #0x30]
00000000004a69e0	sub	x8, x9, x8
00000000004a69e4	lsr	x8, x8, #1
00000000004a69e8	mov	w9, #0xaaab
00000000004a69ec	movk	w9, #0xaaaa, lsl #16
00000000004a69f0	mul	w0, w8, w9
00000000004a69f4	ret
```

### `ParseException::NumConnections(LabelGroupException const*) const`

- **符号原名**：`__ZNK14ParseException14NumConnectionsEPK19LabelGroupException`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
00000000004a4f58	stp	x29, x30, [sp, #-0x10]!
00000000004a4f5c	mov	x29, sp
00000000004a4f60	ldr	x8, [x0]
00000000004a4f64	ldr	x8, [x8, #0x40]
00000000004a4f68	blr	x8
00000000004a4f6c	ldp	x29, x30, [sp], #0x10
00000000004a4f70	b	__ZNK13AtomBondTable14NumConnectionsEv
```

### `ParseException::~ParseException()`

- **符号原名**：`__ZN14ParseExceptionD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004a6a64	stp	x29, x30, [sp, #-0x10]!
00000000004a6a68	mov	x29, sp
00000000004a6a6c	bl	__ZN14ParseExceptionD2Ev
00000000004a6a70	ldp	x29, x30, [sp], #0x10
00000000004a6a74	b	0x5759a4 ; symbol stub for: __ZdlPv
```

