# 类反汇编规范：`AttachedChargeList`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `AttachedChargeList::~AttachedChargeList()` | 16 | Medium |
| `AttachedChargeList::~AttachedChargeList()` | 16 | Medium |
| `AttachedChargeList::GetCharges(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::vector<unsigned char, std::__1::allocator<unsigned char>> const&, unsigned long, unsigned long, int*, int*) const` | 32 | Medium |
| `AttachedChargeList::GetLonePairs(std::__1::vector<unsigned char, std::__1::allocator<unsigned char>> const&, unsigned long, unsigned long) const` | 29 | Medium |
| `AttachedChargeList::push(int, CDXDatumID, int)` | 75 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `AttachedChargeList::push(int, CDXDatumID, int)`

- **符号原名**：`__ZN18AttachedChargeList4pushEi10CDXDatumIDi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：75 行

```asm
0000000000305b3c	stp	x24, x23, [sp, #-0x40]!
0000000000305b40	stp	x22, x21, [sp, #0x10]
0000000000305b44	stp	x20, x19, [sp, #0x20]
0000000000305b48	stp	x29, x30, [sp, #0x30]
0000000000305b4c	add	x29, sp, #0x30
0000000000305b50	mov	x21, x3
0000000000305b54	mov	x22, x2
0000000000305b58	mov	x23, x1
0000000000305b5c	mov	x19, x0
0000000000305b60	ldr	x8, [x0, #0x18]!
0000000000305b64	ldur	x10, [x0, #-0x8]
0000000000305b68	cmp	x10, x8
0000000000305b6c	b.hs	0x305b84
0000000000305b70	stp	w23, w22, [x10]
0000000000305b74	str	w21, [x10, #0x8]
0000000000305b78	add	x8, x10, #0xc
0000000000305b7c	str	x8, [x19, #0x10]
0000000000305b80	b	0x305c4c
0000000000305b84	sub	x20, x0, #0x10
0000000000305b88	mov	x9, #0x5555555555555555
0000000000305b8c	movk	x9, #0x1555, lsl #48
0000000000305b90	ldr	x11, [x20]
0000000000305b94	sub	x10, x10, x11
0000000000305b98	asr	x10, x10, #2
0000000000305b9c	mov	x12, #-0x5555555555555556
0000000000305ba0	movk	x12, #0xaaab
0000000000305ba4	mul	x24, x10, x12
0000000000305ba8	add	x10, x24, #0x1
0000000000305bac	cmp	x10, x9
0000000000305bb0	b.hi	0x305c60
0000000000305bb4	sub	x8, x8, x11
0000000000305bb8	asr	x8, x8, #2
0000000000305bbc	mul	x8, x8, x12
0000000000305bc0	lsl	x11, x8, #1
0000000000305bc4	cmp	x11, x10
0000000000305bc8	csel	x10, x11, x10, hi
0000000000305bcc	mov	x11, #-0x5555555555555556
0000000000305bd0	movk	x11, #0xaaa, lsl #48
0000000000305bd4	cmp	x8, x11
0000000000305bd8	csel	x1, x10, x9, lo
0000000000305bdc	cbz	x1, 0x305be8
0000000000305be0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorI14AttachedChargeEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS6_m
0000000000305be4	b	0x305bec
0000000000305be8	mov	x0, #0x0
0000000000305bec	mov	w8, #0xc
0000000000305bf0	madd	x9, x24, x8, x0
0000000000305bf4	madd	x8, x1, x8, x0
0000000000305bf8	stp	w23, w22, [x9]
0000000000305bfc	str	w21, [x9, #0x8]
0000000000305c00	add	x10, x9, #0xc
0000000000305c04	ldp	x11, x0, [x19, #0x8]
0000000000305c08	cmp	x0, x11
0000000000305c0c	b.eq	0x305c2c
0000000000305c10	ldr	x12, [x0, #-0xc]!
0000000000305c14	ldr	w13, [x0, #0x8]
0000000000305c18	str	x12, [x9, #-0xc]!
0000000000305c1c	str	w13, [x9, #0x8]
0000000000305c20	cmp	x0, x11
0000000000305c24	b.ne	0x305c10
0000000000305c28	ldr	x0, [x20]
0000000000305c2c	stp	x9, x10, [x19, #0x8]
0000000000305c30	str	x8, [x19, #0x18]
0000000000305c34	cbz	x0, 0x305c4c
0000000000305c38	ldp	x29, x30, [sp, #0x30]
0000000000305c3c	ldp	x20, x19, [sp, #0x20]
0000000000305c40	ldp	x22, x21, [sp, #0x10]
0000000000305c44	ldp	x24, x23, [sp], #0x40
0000000000305c48	b	0x5759a4 ; symbol stub for: __ZdlPv
0000000000305c4c	ldp	x29, x30, [sp, #0x30]
0000000000305c50	ldp	x20, x19, [sp, #0x20]
0000000000305c54	ldp	x22, x21, [sp, #0x10]
0000000000305c58	ldp	x24, x23, [sp], #0x40
0000000000305c5c	ret
0000000000305c60	mov	x0, x20
0000000000305c64	bl	__ZNKSt3__16vectorI14AttachedChargeNS_9allocatorIS1_EEE20__throw_length_errorB8ue170006Ev
```

### `AttachedChargeList::GetCharges(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::vector<unsigned char, std::__1::allocator<unsigned char>> const&, unsigned long, unsigned long, int*, int*) const`

- **符号原名**：`__ZNK18AttachedChargeList10GetChargesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKNS0_6vectorIhNS4_IhEEEEmmPiSE_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
0000000000303060	str	wzr, [x5]
0000000000303064	str	wzr, [x6]
0000000000303068	add	x8, x4, x3
000000000030306c	cmp	x8, x3
0000000000303070	b.ls	0x3030dc
0000000000303074	ldp	x9, x10, [x0, #0x8]
0000000000303078	ldr	x11, [x2]
000000000030307c	mov	x12, x9
0000000000303080	cmp	x9, x10
0000000000303084	b.eq	0x3030d0
0000000000303088	ldrb	w13, [x11, x3]
000000000030308c	ldr	w14, [x12]
0000000000303090	cmp	w14, w13
0000000000303094	b.ne	0x3030c4
0000000000303098	ldr	w14, [x12, #0x4]
000000000030309c	mov	x13, x5
00000000003030a0	cmp	w14, #0x421
00000000003030a4	b.eq	0x3030b4
00000000003030a8	cmp	w14, #0x422
00000000003030ac	b.ne	0x3030c4
00000000003030b0	mov	x13, x6
00000000003030b4	ldr	w14, [x12, #0x8]
00000000003030b8	ldr	w15, [x13]
00000000003030bc	add	w14, w15, w14
00000000003030c0	str	w14, [x13]
00000000003030c4	add	x12, x12, #0xc
00000000003030c8	cmp	x12, x10
00000000003030cc	b.ne	0x303088
00000000003030d0	add	x3, x3, #0x1
00000000003030d4	cmp	x3, x8
00000000003030d8	b.ne	0x30307c
00000000003030dc	ret
```

### `AttachedChargeList::GetLonePairs(std::__1::vector<unsigned char, std::__1::allocator<unsigned char>> const&, unsigned long, unsigned long) const`

- **符号原名**：`__ZNK18AttachedChargeList12GetLonePairsERKNSt3__16vectorIhNS0_9allocatorIhEEEEmm`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
00000000003030e0	add	x9, x3, x2
00000000003030e4	cmp	x9, x2
00000000003030e8	b.ls	0x30314c
00000000003030ec	mov	x8, x0
00000000003030f0	mov	w0, #0x0
00000000003030f4	ldp	x10, x8, [x8, #0x8]
00000000003030f8	ldr	x11, [x1]
00000000003030fc	cmp	x10, x8
0000000000303100	b.eq	0x30313c
0000000000303104	ldrb	w12, [x11, x2]
0000000000303108	mov	x13, x10
000000000030310c	ldr	w14, [x13]
0000000000303110	cmp	w14, w12
0000000000303114	b.ne	0x303130
0000000000303118	ldr	w14, [x13, #0x4]
000000000030311c	cmp	w14, #0x422
0000000000303120	b.ne	0x303130
0000000000303124	ldr	w14, [x13, #0x8]
0000000000303128	cmp	w14, #0x0
000000000030312c	cinc	w0, w0, eq
0000000000303130	add	x13, x13, #0xc
0000000000303134	cmp	x13, x8
0000000000303138	b.ne	0x30310c
000000000030313c	add	x2, x2, #0x1
0000000000303140	cmp	x2, x9
0000000000303144	b.ne	0x3030fc
0000000000303148	ret
000000000030314c	mov	w0, #0x0
0000000000303150	ret
```

### `AttachedChargeList::~AttachedChargeList()`

- **符号原名**：`__ZN18AttachedChargeListD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000000b860c	stp	x20, x19, [sp, #-0x20]!
00000000000b8610	stp	x29, x30, [sp, #0x10]
00000000000b8614	add	x29, sp, #0x10
00000000000b8618	mov	x19, x0
00000000000b861c	adrp	x8, 1482 ; 0x682000
00000000000b8620	add	x8, x8, #0x98
00000000000b8624	add	x8, x8, #0x10
00000000000b8628	str	x8, [x0]
00000000000b862c	ldr	x0, [x0, #0x8]
00000000000b8630	cbz	x0, 0xb863c
00000000000b8634	str	x0, [x19, #0x10]
00000000000b8638	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000b863c	mov	x0, x19
00000000000b8640	ldp	x29, x30, [sp, #0x10]
00000000000b8644	ldp	x20, x19, [sp], #0x20
00000000000b8648	ret
```

### `AttachedChargeList::~AttachedChargeList()`

- **符号原名**：`__ZN18AttachedChargeListD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000000bb4ec	stp	x20, x19, [sp, #-0x20]!
00000000000bb4f0	stp	x29, x30, [sp, #0x10]
00000000000bb4f4	add	x29, sp, #0x10
00000000000bb4f8	mov	x19, x0
00000000000bb4fc	adrp	x8, 1479 ; 0x682000
00000000000bb500	add	x8, x8, #0x98
00000000000bb504	add	x8, x8, #0x10
00000000000bb508	str	x8, [x0]
00000000000bb50c	ldr	x0, [x0, #0x8]
00000000000bb510	cbz	x0, 0xbb51c
00000000000bb514	str	x0, [x19, #0x10]
00000000000bb518	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000bb51c	mov	x0, x19
00000000000bb520	ldp	x29, x30, [sp, #0x10]
00000000000bb524	ldp	x20, x19, [sp], #0x20
00000000000bb528	b	0x5759a4 ; symbol stub for: __ZdlPv
```

