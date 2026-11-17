# 类反汇编规范：`ccRenumberingMap`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：11

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccRenumberingMap::~ccRenumberingMap()` | 32 | Medium |
| `ccRenumberingMap::ccRenumberingMap(int, int)` | 95 | Complex |
| `ccRenumberingMap::ccRenumberingMap(int, int)` | 1 | Trivial/Inline |
| `ccRenumberingMap::RemapBoth(std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<int, std::__1::allocator<int>> const&)` | 24 | Medium |
| `ccRenumberingMap::MarkModified()` | 6 | Medium |
| `ccRenumberingMap::NoteDeletions(ccSet const&, ccSet const&, bool)` | 186 | Complex |
| `ccRenumberingMap::ComputeLazy() const` | 160 | Complex |
| `ccRenumberingMap::NoteCompression()` | 63 | Complex |
| `ccRenumberingMap::NoteDeletions(std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<int, std::__1::allocator<int>> const&)` | 65 | Complex |
| `ccRenumberingMap::NoteAdditions(ccSet const&, ccSet const&, std::__1::vector<int, std::__1::allocator<int>> const*, std::__1::vector<int, std::__1::allocator<int>> const*)` | 32 | Medium |
| `ccRenumberingMap::NoteChange(ccRenumberingMap const&)` | 24 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccRenumberingMap::NoteDeletions(ccSet const&, ccSet const&, bool)`

- **符号原名**：`__ZN16ccRenumberingMap13NoteDeletionsERK5ccSetS2_b`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：186 行

```asm
00000000004ba0e0	stp	x26, x25, [sp, #-0x50]!
00000000004ba0e4	stp	x24, x23, [sp, #0x10]
00000000004ba0e8	stp	x22, x21, [sp, #0x20]
00000000004ba0ec	stp	x20, x19, [sp, #0x30]
00000000004ba0f0	stp	x29, x30, [sp, #0x40]
00000000004ba0f4	add	x29, sp, #0x40
00000000004ba0f8	mov	x20, x3
00000000004ba0fc	mov	x21, x2
00000000004ba100	mov	x22, x1
00000000004ba104	mov	x19, x0
00000000004ba108	ldrb	w8, [x0, #0x1c8]
00000000004ba10c	cbz	w8, 0x4ba1b4
00000000004ba110	ldr	w8, [x22, #0x50]
00000000004ba114	cmn	w8, #0x1
00000000004ba118	b.eq	0x4ba2ac
00000000004ba11c	mov	w24, #-0x1
00000000004ba120	mov	x0, x22
00000000004ba124	mov	w1, #-0x1
00000000004ba128	bl	__ZNK5ccSet7NextMemEi
00000000004ba12c	cmn	w0, #0x1
00000000004ba130	b.eq	0x4ba260
00000000004ba134	mov	x1, x0
00000000004ba138	mov	w8, #0x0
00000000004ba13c	mov	w23, #0x0
00000000004ba140	tbz	w20, #0x0, 0x4ba184
00000000004ba144	mov	x25, x1
00000000004ba148	cbz	w23, 0x4ba190
00000000004ba14c	mov	x25, x1
00000000004ba150	cmp	w8, w1
00000000004ba154	b.ge	0x4ba190
00000000004ba158	ldr	x9, [x19, #0x8]
00000000004ba15c	sxtw	x10, w1
00000000004ba160	add	x9, x9, w8, sxtw #2
00000000004ba164	sub	x8, x10, w8, sxtw
00000000004ba168	ldr	w10, [x9]
00000000004ba16c	sub	w10, w10, w23
00000000004ba170	str	w10, [x9], #0x4
00000000004ba174	subs	x8, x8, #0x1
00000000004ba178	b.ne	0x4ba168
00000000004ba17c	mov	x25, x1
00000000004ba180	b	0x4ba190
00000000004ba184	ldr	x9, [x19, #0x8]
00000000004ba188	str	w24, [x9, w1, sxtw #2]
00000000004ba18c	mov	x25, x8
00000000004ba190	add	w23, w23, #0x1
00000000004ba194	mov	x0, x22
00000000004ba198	bl	__ZNK5ccSet7NextMemEi
00000000004ba19c	mov	x1, x0
00000000004ba1a0	mov	x8, x25
00000000004ba1a4	cmn	w0, #0x1
00000000004ba1a8	b.ne	0x4ba140
00000000004ba1ac	cbnz	w20, 0x4ba26c
00000000004ba1b0	b	0x4ba2ac
00000000004ba1b4	mov	x0, x19
00000000004ba1b8	bl	__ZNK16ccRenumberingMap11ComputeLazyEv
00000000004ba1bc	mov	w23, #-0x1
00000000004ba1c0	mov	x0, x22
00000000004ba1c4	mov	w1, #-0x1
00000000004ba1c8	bl	__ZNK5ccSet7NextMemEi
00000000004ba1cc	cmn	w0, #0x1
00000000004ba1d0	b.eq	0x4ba1f4
00000000004ba1d4	mov	x1, x0
00000000004ba1d8	ldr	x8, [x19, #0x38]
00000000004ba1dc	str	w23, [x8, w1, sxtw #2]
00000000004ba1e0	mov	x0, x22
00000000004ba1e4	bl	__ZNK5ccSet7NextMemEi
00000000004ba1e8	mov	x1, x0
00000000004ba1ec	cmn	w0, #0x1
00000000004ba1f0	b.ne	0x4ba1d8
00000000004ba1f4	mov	w22, #-0x1
00000000004ba1f8	mov	x0, x21
00000000004ba1fc	mov	w1, #-0x1
00000000004ba200	bl	__ZNK5ccSet7NextMemEi
00000000004ba204	cmn	w0, #0x1
00000000004ba208	b.eq	0x4ba22c
00000000004ba20c	mov	x1, x0
00000000004ba210	ldr	x8, [x19, #0x50]
00000000004ba214	str	w22, [x8, w1, sxtw #2]
00000000004ba218	mov	x0, x21
00000000004ba21c	bl	__ZNK5ccSet7NextMemEi
00000000004ba220	mov	x1, x0
00000000004ba224	cmn	w0, #0x1
00000000004ba228	b.ne	0x4ba210
00000000004ba22c	ldr	x8, [x19, #0x38]
00000000004ba230	str	x8, [x19, #0x40]
00000000004ba234	ldr	x8, [x19, #0x50]
00000000004ba238	str	x8, [x19, #0x58]
00000000004ba23c	strb	wzr, [x19, #0x1c8]
00000000004ba240	cbz	w20, 0x4ba3b0
00000000004ba244	mov	x0, x19
00000000004ba248	ldp	x29, x30, [sp, #0x40]
00000000004ba24c	ldp	x20, x19, [sp, #0x30]
00000000004ba250	ldp	x22, x21, [sp, #0x20]
00000000004ba254	ldp	x24, x23, [sp, #0x10]
00000000004ba258	ldp	x26, x25, [sp], #0x50
00000000004ba25c	b	__ZN16ccRenumberingMap15NoteCompressionEv
00000000004ba260	mov	w23, #0x0
00000000004ba264	mov	w25, #0x0
00000000004ba268	cbz	w20, 0x4ba2ac
00000000004ba26c	ldp	x8, x9, [x19, #0x8]
00000000004ba270	sub	x9, x9, x8
00000000004ba274	lsr	x10, x9, #2
00000000004ba278	cmp	w25, w10
00000000004ba27c	b.ge	0x4ba2a0
00000000004ba280	sbfx	x9, x9, #2, #32
00000000004ba284	add	x8, x8, w25, sxtw #2
00000000004ba288	sub	x9, x9, w25, sxtw
00000000004ba28c	ldr	w10, [x8]
00000000004ba290	sub	w10, w10, w23
00000000004ba294	str	w10, [x8], #0x4
00000000004ba298	subs	x9, x9, #0x1
00000000004ba29c	b.ne	0x4ba28c
00000000004ba2a0	ldr	w8, [x19]
00000000004ba2a4	sub	w8, w8, w23
00000000004ba2a8	str	w8, [x19]
00000000004ba2ac	ldr	w8, [x21, #0x50]
00000000004ba2b0	cmn	w8, #0x1
00000000004ba2b4	b.eq	0x4ba39c
00000000004ba2b8	mov	w23, #-0x1
00000000004ba2bc	mov	x0, x21
00000000004ba2c0	mov	w1, #-0x1
00000000004ba2c4	bl	__ZNK5ccSet7NextMemEi
00000000004ba2c8	cmn	w0, #0x1
00000000004ba2cc	b.eq	0x4ba350
00000000004ba2d0	mov	x1, x0
00000000004ba2d4	mov	w22, #0x0
00000000004ba2d8	mov	w8, #0x0
00000000004ba2dc	tbz	w20, #0x0, 0x4ba320
00000000004ba2e0	mov	x24, x1
00000000004ba2e4	cbz	w22, 0x4ba32c
00000000004ba2e8	mov	x24, x1
00000000004ba2ec	cmp	w8, w1
00000000004ba2f0	b.ge	0x4ba32c
00000000004ba2f4	ldr	x9, [x19, #0x20]
00000000004ba2f8	sxtw	x10, w1
00000000004ba2fc	add	x9, x9, w8, sxtw #2
00000000004ba300	sub	x8, x10, w8, sxtw
00000000004ba304	ldr	w10, [x9]
00000000004ba308	sub	w10, w10, w22
00000000004ba30c	str	w10, [x9], #0x4
00000000004ba310	subs	x8, x8, #0x1
00000000004ba314	b.ne	0x4ba304
00000000004ba318	mov	x24, x1
00000000004ba31c	b	0x4ba32c
00000000004ba320	ldr	x9, [x19, #0x20]
00000000004ba324	str	w23, [x9, w1, sxtw #2]
00000000004ba328	mov	x24, x8
00000000004ba32c	add	w22, w22, #0x1
00000000004ba330	mov	x0, x21
00000000004ba334	bl	__ZNK5ccSet7NextMemEi
00000000004ba338	mov	x1, x0
00000000004ba33c	mov	x8, x24
00000000004ba340	cmn	w0, #0x1
00000000004ba344	b.ne	0x4ba2dc
00000000004ba348	cbnz	w20, 0x4ba35c
00000000004ba34c	b	0x4ba39c
00000000004ba350	mov	w24, #0x0
00000000004ba354	mov	w22, #0x0
00000000004ba358	cbz	w20, 0x4ba39c
00000000004ba35c	ldp	x8, x9, [x19, #0x20]
00000000004ba360	sub	x9, x9, x8
00000000004ba364	lsr	x10, x9, #2
00000000004ba368	cmp	w24, w10
00000000004ba36c	b.ge	0x4ba390
00000000004ba370	sbfx	x9, x9, #2, #32
00000000004ba374	add	x8, x8, w24, sxtw #2
00000000004ba378	sub	x9, x9, w24, sxtw
00000000004ba37c	ldr	w10, [x8]
00000000004ba380	sub	w10, w10, w22
00000000004ba384	str	w10, [x8], #0x4
00000000004ba388	subs	x9, x9, #0x1
00000000004ba38c	b.ne	0x4ba37c
00000000004ba390	ldr	w8, [x19, #0x4]
00000000004ba394	sub	w8, w8, w22
00000000004ba398	str	w8, [x19, #0x4]
00000000004ba39c	ldr	x8, [x19, #0x38]
00000000004ba3a0	str	x8, [x19, #0x40]
00000000004ba3a4	ldr	x8, [x19, #0x50]
00000000004ba3a8	str	x8, [x19, #0x58]
00000000004ba3ac	strb	wzr, [x19, #0x1c8]
00000000004ba3b0	ldp	x29, x30, [sp, #0x40]
00000000004ba3b4	ldp	x20, x19, [sp, #0x30]
00000000004ba3b8	ldp	x22, x21, [sp, #0x20]
00000000004ba3bc	ldp	x24, x23, [sp, #0x10]
00000000004ba3c0	ldp	x26, x25, [sp], #0x50
00000000004ba3c4	ret
```

### `ccRenumberingMap::ComputeLazy() const`

- **符号原名**：`__ZNK16ccRenumberingMap11ComputeLazyEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：160 行

```asm
00000000004ba3c8	sub	sp, sp, #0x70
00000000004ba3cc	stp	x28, x27, [sp, #0x10]
00000000004ba3d0	stp	x26, x25, [sp, #0x20]
00000000004ba3d4	stp	x24, x23, [sp, #0x30]
00000000004ba3d8	stp	x22, x21, [sp, #0x40]
00000000004ba3dc	stp	x20, x19, [sp, #0x50]
00000000004ba3e0	stp	x29, x30, [sp, #0x60]
00000000004ba3e4	add	x29, sp, #0x60
00000000004ba3e8	mov	x21, x0
00000000004ba3ec	ldp	x8, x9, [x21, #0x38]!
00000000004ba3f0	cmp	x8, x9
00000000004ba3f4	b.ne	0x4ba628
00000000004ba3f8	mov	x19, x0
00000000004ba3fc	add	x25, x0, #0x118
00000000004ba400	ldp	x9, x8, [x0, #0x8]
00000000004ba404	sub	x8, x8, x9
00000000004ba408	lsr	x1, x8, #2
00000000004ba40c	mov	x0, x25
00000000004ba410	bl	__ZN5ccSet14EmptyAndResizeEi
00000000004ba414	add	x24, x19, #0x170
00000000004ba418	ldp	x9, x8, [x19, #0x20]
00000000004ba41c	sub	x8, x8, x9
00000000004ba420	lsr	x1, x8, #2
00000000004ba424	mov	x0, x24
00000000004ba428	bl	__ZN5ccSet14EmptyAndResizeEi
00000000004ba42c	add	x23, x19, #0x68
00000000004ba430	ldr	w1, [x19]
00000000004ba434	mov	x0, x23
00000000004ba438	bl	__ZN5ccSet14EmptyAndResizeEi
00000000004ba43c	add	x20, x19, #0xc0
00000000004ba440	ldr	w1, [x19, #0x4]
00000000004ba444	mov	x0, x20
00000000004ba448	bl	__ZN5ccSet14EmptyAndResizeEi
00000000004ba44c	ldrsw	x1, [x19]
00000000004ba450	ldr	x8, [x19, #0x38]
00000000004ba454	str	x8, [x19, #0x40]
00000000004ba458	adrp	x26, 1197 ; 0x967000
00000000004ba45c	add	x26, x26, #0x304
00000000004ba460	mov	x0, x21
00000000004ba464	mov	x2, x26
00000000004ba468	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEmRKi
00000000004ba46c	mov	x22, x19
00000000004ba470	ldr	x8, [x22, #0x50]!
00000000004ba474	ldrsw	x1, [x19, #0x4]
00000000004ba478	str	x8, [x22, #0x8]
00000000004ba47c	mov	x0, x22
00000000004ba480	mov	x2, x26
00000000004ba484	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEmRKi
00000000004ba488	ldp	x11, x10, [x19, #0x8]
00000000004ba48c	cmp	x10, x11
00000000004ba490	b.eq	0x4ba4d8
00000000004ba494	mov	x26, #0x0
00000000004ba498	ldrsw	x8, [x11, x26, lsl #2]
00000000004ba49c	cmn	w8, #0x1
00000000004ba4a0	b.eq	0x4ba4b0
00000000004ba4a4	ldr	x9, [x21]
00000000004ba4a8	str	w26, [x9, x8, lsl #2]
00000000004ba4ac	b	0x4ba4c4
00000000004ba4b0	mov	x0, x25
00000000004ba4b4	mov	x1, x26
00000000004ba4b8	mov	w2, #0x1
00000000004ba4bc	bl	__ZN5ccSet6SetMemEib
00000000004ba4c0	ldp	x11, x10, [x19, #0x8]
00000000004ba4c4	add	x26, x26, #0x1
00000000004ba4c8	sub	x8, x10, x11
00000000004ba4cc	cmp	x26, x8, asr #2
00000000004ba4d0	b.lo	0x4ba498
00000000004ba4d4	b	0x4ba4dc
00000000004ba4d8	mov	x11, x10
00000000004ba4dc	ldp	x9, x8, [x19, #0x20]
00000000004ba4e0	cmp	x8, x9
00000000004ba4e4	str	x23, [sp, #0x8]
00000000004ba4e8	b.eq	0x4ba534
00000000004ba4ec	mov	x26, #0x0
00000000004ba4f0	ldrsw	x10, [x9, x26, lsl #2]
00000000004ba4f4	cmn	w10, #0x1
00000000004ba4f8	b.eq	0x4ba508
00000000004ba4fc	ldr	x11, [x22]
00000000004ba500	str	w26, [x11, x10, lsl #2]
00000000004ba504	b	0x4ba51c
00000000004ba508	mov	x0, x24
00000000004ba50c	mov	x1, x26
00000000004ba510	mov	w2, #0x1
00000000004ba514	bl	__ZN5ccSet6SetMemEib
00000000004ba518	ldp	x9, x8, [x19, #0x20]
00000000004ba51c	add	x26, x26, #0x1
00000000004ba520	sub	x10, x8, x9
00000000004ba524	cmp	x26, x10, asr #2
00000000004ba528	b.lo	0x4ba4f0
00000000004ba52c	ldp	x11, x10, [x19, #0x8]
00000000004ba530	b	0x4ba538
00000000004ba534	mov	x9, x8
00000000004ba538	mov	x23, x20
00000000004ba53c	ldr	w27, [x19]
00000000004ba540	sub	x10, x10, x11
00000000004ba544	lsr	x28, x10, #2
00000000004ba548	ldr	w26, [x19, #0x16c]
00000000004ba54c	tbz	w26, #0x1f, 0x4ba564
00000000004ba550	mov	x0, x25
00000000004ba554	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004ba558	mov	x26, x0
00000000004ba55c	str	w0, [x19, #0x16c]
00000000004ba560	ldp	x9, x8, [x19, #0x20]
00000000004ba564	sub	w28, w27, w28
00000000004ba568	ldr	w27, [x19, #0x4]
00000000004ba56c	sub	x8, x8, x9
00000000004ba570	lsr	x20, x8, #2
00000000004ba574	ldr	w25, [x19, #0x1c4]
00000000004ba578	tbz	w25, #0x1f, 0x4ba58c
00000000004ba57c	mov	x0, x24
00000000004ba580	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004ba584	mov	x25, x0
00000000004ba588	str	w0, [x19, #0x1c4]
00000000004ba58c	sub	w27, w27, w20
00000000004ba590	cmn	w28, w26
00000000004ba594	mov	x20, x23
00000000004ba598	ldr	x23, [sp, #0x8]
00000000004ba59c	b.eq	0x4ba5e0
00000000004ba5a0	ldr	w8, [x19]
00000000004ba5a4	cmp	w8, #0x1
00000000004ba5a8	b.lt	0x4ba5e0
00000000004ba5ac	mov	x24, #0x0
00000000004ba5b0	ldr	x9, [x21]
00000000004ba5b4	ldr	w9, [x9, x24, lsl #2]
00000000004ba5b8	cmn	w9, #0x1
00000000004ba5bc	b.ne	0x4ba5d4
00000000004ba5c0	mov	x0, x23
00000000004ba5c4	mov	x1, x24
00000000004ba5c8	mov	w2, #0x1
00000000004ba5cc	bl	__ZN5ccSet6SetMemEib
00000000004ba5d0	ldr	w8, [x19]
00000000004ba5d4	add	x24, x24, #0x1
00000000004ba5d8	cmp	x24, w8, sxtw
00000000004ba5dc	b.lt	0x4ba5b0
00000000004ba5e0	cmn	w27, w25
00000000004ba5e4	b.eq	0x4ba628
00000000004ba5e8	ldr	w8, [x19, #0x4]
00000000004ba5ec	cmp	w8, #0x1
00000000004ba5f0	b.lt	0x4ba628
00000000004ba5f4	mov	x21, #0x0
00000000004ba5f8	ldr	x9, [x22]
00000000004ba5fc	ldr	w9, [x9, x21, lsl #2]
00000000004ba600	cmn	w9, #0x1
00000000004ba604	b.ne	0x4ba61c
00000000004ba608	mov	x0, x20
00000000004ba60c	mov	x1, x21
00000000004ba610	mov	w2, #0x1
00000000004ba614	bl	__ZN5ccSet6SetMemEib
00000000004ba618	ldr	w8, [x19, #0x4]
00000000004ba61c	add	x21, x21, #0x1
00000000004ba620	cmp	x21, w8, sxtw
00000000004ba624	b.lt	0x4ba5f8
00000000004ba628	ldp	x29, x30, [sp, #0x60]
00000000004ba62c	ldp	x20, x19, [sp, #0x50]
00000000004ba630	ldp	x22, x21, [sp, #0x40]
00000000004ba634	ldp	x24, x23, [sp, #0x30]
00000000004ba638	ldp	x26, x25, [sp, #0x20]
00000000004ba63c	ldp	x28, x27, [sp, #0x10]
00000000004ba640	add	sp, sp, #0x70
00000000004ba644	ret
```

### `ccRenumberingMap::ccRenumberingMap(int, int)`

- **符号原名**：`__ZN16ccRenumberingMapC2Eii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：95 行

```asm
00000000004b9ee8	stp	x26, x25, [sp, #-0x50]!
00000000004b9eec	stp	x24, x23, [sp, #0x10]
00000000004b9ef0	stp	x22, x21, [sp, #0x20]
00000000004b9ef4	stp	x20, x19, [sp, #0x30]
00000000004b9ef8	stp	x29, x30, [sp, #0x40]
00000000004b9efc	add	x29, sp, #0x40
00000000004b9f00	mov	x22, x2
00000000004b9f04	mov	x19, x0
00000000004b9f08	stp	w1, w2, [x0]
00000000004b9f0c	add	x20, x0, #0x8
00000000004b9f10	sxtw	x1, w1
00000000004b9f14	mov	x0, x20
00000000004b9f18	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2Em
00000000004b9f1c	add	x21, x19, #0x20
00000000004b9f20	sxtw	x1, w22
00000000004b9f24	mov	x0, x21
00000000004b9f28	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2Em
00000000004b9f2c	movi.2d	v0, #0000000000000000
00000000004b9f30	mov	x25, x19
00000000004b9f34	str	q0, [x25, #0x38]!
00000000004b9f38	add	x23, x25, #0x30
00000000004b9f3c	stp	q0, q0, [x25, #0x10]
00000000004b9f40	mov	x0, x23
00000000004b9f44	mov	w1, #-0x1
00000000004b9f48	bl	__ZN5ccSetC1Ei
00000000004b9f4c	add	x24, x19, #0xc0
00000000004b9f50	mov	x0, x24
00000000004b9f54	mov	w1, #-0x1
00000000004b9f58	bl	__ZN5ccSetC1Ei
00000000004b9f5c	add	x22, x19, #0x118
00000000004b9f60	mov	x0, x22
00000000004b9f64	mov	w1, #-0x1
00000000004b9f68	bl	__ZN5ccSetC1Ei
00000000004b9f6c	add	x0, x19, #0x170
00000000004b9f70	mov	w1, #-0x1
00000000004b9f74	bl	__ZN5ccSetC1Ei
00000000004b9f78	mov	w8, #0x1
00000000004b9f7c	strb	w8, [x19, #0x1c8]
00000000004b9f80	ldp	x8, x9, [x19, #0x8]
00000000004b9f84	cmp	x8, x9
00000000004b9f88	b.eq	0x4b9fa0
00000000004b9f8c	mov	w10, #0x0
00000000004b9f90	str	w10, [x8], #0x4
00000000004b9f94	add	w10, w10, #0x1
00000000004b9f98	cmp	x8, x9
00000000004b9f9c	b.ne	0x4b9f90
00000000004b9fa0	ldp	x8, x9, [x19, #0x20]
00000000004b9fa4	cmp	x8, x9
00000000004b9fa8	b.eq	0x4b9fc0
00000000004b9fac	mov	w10, #0x0
00000000004b9fb0	str	w10, [x8], #0x4
00000000004b9fb4	add	w10, w10, #0x1
00000000004b9fb8	cmp	x8, x9
00000000004b9fbc	b.ne	0x4b9fb0
00000000004b9fc0	mov	x0, x19
00000000004b9fc4	ldp	x29, x30, [sp, #0x40]
00000000004b9fc8	ldp	x20, x19, [sp, #0x30]
00000000004b9fcc	ldp	x22, x21, [sp, #0x20]
00000000004b9fd0	ldp	x24, x23, [sp, #0x10]
00000000004b9fd4	ldp	x26, x25, [sp], #0x50
00000000004b9fd8	ret
00000000004b9fdc	mov	x8, x22
00000000004b9fe0	mov	x22, x0
00000000004b9fe4	mov	x0, x8
00000000004b9fe8	bl	__ZN5ccSetD1Ev
00000000004b9fec	b	0x4b9ff4
00000000004b9ff0	mov	x22, x0
00000000004b9ff4	mov	x0, x24
00000000004b9ff8	bl	__ZN5ccSetD1Ev
00000000004b9ffc	b	0x4ba004
00000000004ba000	mov	x22, x0
00000000004ba004	mov	x0, x23
00000000004ba008	bl	__ZN5ccSetD1Ev
00000000004ba00c	b	0x4ba014
00000000004ba010	mov	x22, x0
00000000004ba014	ldr	x0, [x19, #0x50]
00000000004ba018	cbz	x0, 0x4ba024
00000000004ba01c	str	x0, [x19, #0x58]
00000000004ba020	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004ba024	ldr	x0, [x25]
00000000004ba028	cbz	x0, 0x4ba034
00000000004ba02c	str	x0, [x19, #0x40]
00000000004ba030	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004ba034	ldr	x0, [x21]
00000000004ba038	cbz	x0, 0x4ba04c
00000000004ba03c	str	x0, [x19, #0x28]
00000000004ba040	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004ba044	b	0x4ba04c
00000000004ba048	mov	x22, x0
00000000004ba04c	ldr	x0, [x20]
00000000004ba050	cbz	x0, 0x4ba05c
00000000004ba054	str	x0, [x19, #0x10]
00000000004ba058	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004ba05c	mov	x0, x22
00000000004ba060	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccRenumberingMap::NoteDeletions(std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<int, std::__1::allocator<int>> const&)`

- **符号原名**：`__ZN16ccRenumberingMap13NoteDeletionsERKNSt3__16vectorIiNS0_9allocatorIiEEEES6_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：65 行

```asm
00000000004ba744	stp	x22, x21, [sp, #-0x30]!
00000000004ba748	stp	x20, x19, [sp, #0x10]
00000000004ba74c	stp	x29, x30, [sp, #0x20]
00000000004ba750	add	x29, sp, #0x20
00000000004ba754	mov	x20, x2
00000000004ba758	mov	x8, x1
00000000004ba75c	mov	x19, x0
00000000004ba760	ldp	x1, x2, [x1]
00000000004ba764	subs	x9, x2, x1
00000000004ba768	asr	x3, x9, #2
00000000004ba76c	mov	w21, #0x0
00000000004ba770	b.eq	0x4ba794
00000000004ba774	cmp	x3, #0x1
00000000004ba778	csinc	x9, x3, xzr, hi
00000000004ba77c	mov	x10, x1
00000000004ba780	ldr	w11, [x10], #0x4
00000000004ba784	cmn	w11, #0x1
00000000004ba788	cinc	w21, w21, eq
00000000004ba78c	subs	x9, x9, #0x1
00000000004ba790	b.ne	0x4ba780
00000000004ba794	ldp	x9, x10, [x20]
00000000004ba798	mov	w22, #0x0
00000000004ba79c	subs	x10, x10, x9
00000000004ba7a0	b.eq	0x4ba7c4
00000000004ba7a4	asr	x10, x10, #2
00000000004ba7a8	cmp	x10, #0x1
00000000004ba7ac	csinc	x10, x10, xzr, hi
00000000004ba7b0	ldr	w11, [x9], #0x4
00000000004ba7b4	cmn	w11, #0x1
00000000004ba7b8	cinc	w22, w22, eq
00000000004ba7bc	subs	x10, x10, #0x1
00000000004ba7c0	b.ne	0x4ba7b0
00000000004ba7c4	orr	w9, w21, w22
00000000004ba7c8	cbz	w9, 0x4ba838
00000000004ba7cc	ldrb	w9, [x19, #0x1c8]
00000000004ba7d0	cbz	w9, 0x4ba818
00000000004ba7d4	add	x0, x19, #0x8
00000000004ba7d8	cmp	x0, x8
00000000004ba7dc	b.eq	0x4ba7e4
00000000004ba7e0	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
00000000004ba7e4	add	x0, x19, #0x20
00000000004ba7e8	cmp	x0, x20
00000000004ba7ec	b.eq	0x4ba800
00000000004ba7f0	ldp	x1, x2, [x20]
00000000004ba7f4	sub	x8, x2, x1
00000000004ba7f8	asr	x3, x8, #2
00000000004ba7fc	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
00000000004ba800	ldr	x8, [x19, #0x38]
00000000004ba804	str	x8, [x19, #0x40]
00000000004ba808	ldr	x8, [x19, #0x50]
00000000004ba80c	str	x8, [x19, #0x58]
00000000004ba810	strb	wzr, [x19, #0x1c8]
00000000004ba814	b	0x4ba828
00000000004ba818	mov	x0, x19
00000000004ba81c	mov	x1, x8
00000000004ba820	mov	x2, x20
00000000004ba824	bl	__ZN16ccRenumberingMap9RemapBothERKNSt3__16vectorIiNS0_9allocatorIiEEEES6_
00000000004ba828	ldp	w8, w9, [x19]
00000000004ba82c	sub	w8, w8, w21
00000000004ba830	sub	w9, w9, w22
00000000004ba834	stp	w8, w9, [x19]
00000000004ba838	ldp	x29, x30, [sp, #0x20]
00000000004ba83c	ldp	x20, x19, [sp, #0x10]
00000000004ba840	ldp	x22, x21, [sp], #0x30
00000000004ba844	ret
```

### `ccRenumberingMap::NoteCompression()`

- **符号原名**：`__ZN16ccRenumberingMap15NoteCompressionEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：63 行

```asm
00000000004ba648	stp	x20, x19, [sp, #-0x20]!
00000000004ba64c	stp	x29, x30, [sp, #0x10]
00000000004ba650	add	x29, sp, #0x10
00000000004ba654	mov	x19, x0
00000000004ba658	bl	__ZNK16ccRenumberingMap11ComputeLazyEv
00000000004ba65c	ldr	w9, [x19]
00000000004ba660	cmp	w9, #0x1
00000000004ba664	b.lt	0x4ba6b0
00000000004ba668	mov	x10, #0x0
00000000004ba66c	mov	w8, #0x0
00000000004ba670	ldr	x11, [x19, #0x38]
00000000004ba674	ldr	w12, [x11, x10, lsl #2]
00000000004ba678	cmn	w12, #0x1
00000000004ba67c	b.eq	0x4ba69c
00000000004ba680	cbz	w8, 0x4ba6a0
00000000004ba684	ldr	x9, [x19, #0x8]
00000000004ba688	ldr	w12, [x9, x10, lsl #2]
00000000004ba68c	sub	w12, w12, w8
00000000004ba690	str	w12, [x9, x10, lsl #2]
00000000004ba694	ldr	w9, [x19]
00000000004ba698	b	0x4ba6a0
00000000004ba69c	add	w8, w8, #0x1
00000000004ba6a0	add	x10, x10, #0x1
00000000004ba6a4	cmp	x10, w9, sxtw
00000000004ba6a8	b.lt	0x4ba674
00000000004ba6ac	b	0x4ba6b4
00000000004ba6b0	mov	w8, #0x0
00000000004ba6b4	sub	w9, w9, w8
00000000004ba6b8	str	w9, [x19]
00000000004ba6bc	ldr	w9, [x19, #0x4]
00000000004ba6c0	cmp	w9, #0x1
00000000004ba6c4	b.lt	0x4ba710
00000000004ba6c8	mov	x11, #0x0
00000000004ba6cc	mov	w10, #0x0
00000000004ba6d0	ldr	x12, [x19, #0x50]
00000000004ba6d4	ldr	w13, [x12, x11, lsl #2]
00000000004ba6d8	cmn	w13, #0x1
00000000004ba6dc	b.eq	0x4ba6fc
00000000004ba6e0	cbz	w10, 0x4ba700
00000000004ba6e4	ldr	x9, [x19, #0x20]
00000000004ba6e8	ldr	w13, [x9, x11, lsl #2]
00000000004ba6ec	sub	w13, w13, w10
00000000004ba6f0	str	w13, [x9, x11, lsl #2]
00000000004ba6f4	ldr	w9, [x19, #0x4]
00000000004ba6f8	b	0x4ba700
00000000004ba6fc	add	w10, w10, #0x1
00000000004ba700	add	x11, x11, #0x1
00000000004ba704	cmp	x11, w9, sxtw
00000000004ba708	b.lt	0x4ba6d4
00000000004ba70c	b	0x4ba714
00000000004ba710	mov	w10, #0x0
00000000004ba714	sub	w9, w9, w10
00000000004ba718	str	w9, [x19, #0x4]
00000000004ba71c	orr	w8, w8, w10
00000000004ba720	cbz	w8, 0x4ba738
00000000004ba724	ldr	x8, [x19, #0x38]
00000000004ba728	str	x8, [x19, #0x40]
00000000004ba72c	ldr	x8, [x19, #0x50]
00000000004ba730	str	x8, [x19, #0x58]
00000000004ba734	strb	wzr, [x19, #0x1c8]
00000000004ba738	ldp	x29, x30, [sp, #0x10]
00000000004ba73c	ldp	x20, x19, [sp], #0x20
00000000004ba740	ret
```

### `ccRenumberingMap::~ccRenumberingMap()`

- **符号原名**：`__ZN16ccRenumberingMapD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
000000000022f94c	stp	x20, x19, [sp, #-0x20]!
000000000022f950	stp	x29, x30, [sp, #0x10]
000000000022f954	add	x29, sp, #0x10
000000000022f958	mov	x19, x0
000000000022f95c	add	x0, x0, #0x170
000000000022f960	bl	__ZN5ccSetD1Ev
000000000022f964	add	x0, x19, #0x118
000000000022f968	bl	__ZN5ccSetD1Ev
000000000022f96c	add	x0, x19, #0xc0
000000000022f970	bl	__ZN5ccSetD1Ev
000000000022f974	add	x0, x19, #0x68
000000000022f978	bl	__ZN5ccSetD1Ev
000000000022f97c	ldr	x0, [x19, #0x50]
000000000022f980	cbz	x0, 0x22f98c
000000000022f984	str	x0, [x19, #0x58]
000000000022f988	bl	0x889280 ; symbol stub for: __ZdlPv
000000000022f98c	ldr	x0, [x19, #0x38]
000000000022f990	cbz	x0, 0x22f99c
000000000022f994	str	x0, [x19, #0x40]
000000000022f998	bl	0x889280 ; symbol stub for: __ZdlPv
000000000022f99c	ldr	x0, [x19, #0x20]
000000000022f9a0	cbz	x0, 0x22f9ac
000000000022f9a4	str	x0, [x19, #0x28]
000000000022f9a8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000022f9ac	ldr	x0, [x19, #0x8]
000000000022f9b0	cbz	x0, 0x22f9bc
000000000022f9b4	str	x0, [x19, #0x10]
000000000022f9b8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000022f9bc	mov	x0, x19
000000000022f9c0	ldp	x29, x30, [sp, #0x10]
000000000022f9c4	ldp	x20, x19, [sp], #0x20
000000000022f9c8	ret
```

### `ccRenumberingMap::NoteAdditions(ccSet const&, ccSet const&, std::__1::vector<int, std::__1::allocator<int>> const*, std::__1::vector<int, std::__1::allocator<int>> const*)`

- **符号原名**：`__ZN16ccRenumberingMap13NoteAdditionsERK5ccSetS2_PKNSt3__16vectorIiNS3_9allocatorIiEEEES9_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
00000000004ba848	stp	x22, x21, [sp, #-0x30]!
00000000004ba84c	stp	x20, x19, [sp, #0x10]
00000000004ba850	stp	x29, x30, [sp, #0x20]
00000000004ba854	add	x29, sp, #0x20
00000000004ba858	mov	x20, x2
00000000004ba85c	mov	x21, x1
00000000004ba860	mov	x19, x0
00000000004ba864	cbz	x3, 0x4ba878
00000000004ba868	mov	x0, x19
00000000004ba86c	mov	x1, x3
00000000004ba870	mov	x2, x4
00000000004ba874	bl	__ZN16ccRenumberingMap9RemapBothERKNSt3__16vectorIiNS0_9allocatorIiEEEES6_
00000000004ba878	ldr	w0, [x21, #0x54]
00000000004ba87c	tbz	w0, #0x1f, 0x4ba88c
00000000004ba880	mov	x0, x21
00000000004ba884	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004ba888	str	w0, [x21, #0x54]
00000000004ba88c	ldr	w8, [x19]
00000000004ba890	add	w8, w8, w0
00000000004ba894	str	w8, [x19]
00000000004ba898	ldr	w0, [x20, #0x54]
00000000004ba89c	tbz	w0, #0x1f, 0x4ba8ac
00000000004ba8a0	mov	x0, x20
00000000004ba8a4	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004ba8a8	str	w0, [x20, #0x54]
00000000004ba8ac	ldr	w8, [x19, #0x4]
00000000004ba8b0	add	w8, w8, w0
00000000004ba8b4	str	w8, [x19, #0x4]
00000000004ba8b8	ldp	x29, x30, [sp, #0x20]
00000000004ba8bc	ldp	x20, x19, [sp, #0x10]
00000000004ba8c0	ldp	x22, x21, [sp], #0x30
00000000004ba8c4	ret
```

### `ccRenumberingMap::RemapBoth(std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<int, std::__1::allocator<int>> const&)`

- **符号原名**：`__ZN16ccRenumberingMap9RemapBothERKNSt3__16vectorIiNS0_9allocatorIiEEEES6_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
00000000004ba068	stp	x20, x19, [sp, #-0x20]!
00000000004ba06c	stp	x29, x30, [sp, #0x10]
00000000004ba070	add	x29, sp, #0x10
00000000004ba074	mov	x19, x2
00000000004ba078	mov	x20, x0
00000000004ba07c	add	x0, x0, #0x8
00000000004ba080	mov	w2, #-0x1
00000000004ba084	mov	w3, #0x1
00000000004ba088	mov	w4, #0x0
00000000004ba08c	bl	__Z33ccRemap_Vectors_Referent_usingVecIiiEvRNSt3__16vectorIT_NS0_9allocatorIS2_EEEERKNS1_IT0_NS3_IS7_EEEES2_bb
00000000004ba090	add	x0, x20, #0x20
00000000004ba094	mov	x1, x19
00000000004ba098	mov	w2, #-0x1
00000000004ba09c	mov	w3, #0x1
00000000004ba0a0	mov	w4, #0x0
00000000004ba0a4	bl	__Z33ccRemap_Vectors_Referent_usingVecIiiEvRNSt3__16vectorIT_NS0_9allocatorIS2_EEEERKNS1_IT0_NS3_IS7_EEEES2_bb
00000000004ba0a8	ldr	x8, [x20, #0x38]
00000000004ba0ac	str	x8, [x20, #0x40]
00000000004ba0b0	ldr	x8, [x20, #0x50]
00000000004ba0b4	str	x8, [x20, #0x58]
00000000004ba0b8	strb	wzr, [x20, #0x1c8]
00000000004ba0bc	ldp	x29, x30, [sp, #0x10]
00000000004ba0c0	ldp	x20, x19, [sp], #0x20
00000000004ba0c4	ret
```

### `ccRenumberingMap::NoteChange(ccRenumberingMap const&)`

- **符号原名**：`__ZN16ccRenumberingMap10NoteChangeERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
00000000004ba8c8	stp	x20, x19, [sp, #-0x20]!
00000000004ba8cc	stp	x29, x30, [sp, #0x10]
00000000004ba8d0	add	x29, sp, #0x10
00000000004ba8d4	mov	x19, x1
00000000004ba8d8	mov	x20, x0
00000000004ba8dc	add	x1, x1, #0x8
00000000004ba8e0	add	x2, x19, #0x20
00000000004ba8e4	bl	__ZN16ccRenumberingMap9RemapBothERKNSt3__16vectorIiNS0_9allocatorIiEEEES6_
00000000004ba8e8	ldp	x9, x8, [x19, #0x8]
00000000004ba8ec	sub	x8, x8, x9
00000000004ba8f0	lsr	x8, x8, #2
00000000004ba8f4	ldp	w9, w10, [x19]
00000000004ba8f8	ldp	x12, x11, [x19, #0x20]
00000000004ba8fc	sub	x11, x11, x12
00000000004ba900	ldp	w12, w13, [x20]
00000000004ba904	sub	w8, w9, w8
00000000004ba908	add	w8, w8, w12
00000000004ba90c	lsr	x9, x11, #2
00000000004ba910	add	w10, w13, w10
00000000004ba914	sub	w9, w10, w9
00000000004ba918	stp	w8, w9, [x20]
00000000004ba91c	ldp	x29, x30, [sp, #0x10]
00000000004ba920	ldp	x20, x19, [sp], #0x20
00000000004ba924	ret
```

### `ccRenumberingMap::MarkModified()`

- **符号原名**：`__ZN16ccRenumberingMap12MarkModifiedEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：6 行

```asm
00000000004ba0c8	ldr	x8, [x0, #0x38]
00000000004ba0cc	str	x8, [x0, #0x40]
00000000004ba0d0	ldr	x8, [x0, #0x50]
00000000004ba0d4	str	x8, [x0, #0x58]
00000000004ba0d8	strb	wzr, [x0, #0x1c8]
00000000004ba0dc	ret
```

