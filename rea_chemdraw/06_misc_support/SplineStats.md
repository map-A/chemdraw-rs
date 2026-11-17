# 类反汇编规范：`SplineStats`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SplineStats::SplineStats()` | 40 | Complex |
| `SplineStats::~SplineStats()` | 47 | Complex |
| `SplineStats::Populate(CdSelection const*)` | 1308 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SplineStats::Populate(CdSelection const*)`

- **符号原名**：`__ZN11SplineStats8PopulateEPK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：1308 行

```asm
000000000042626c	sub	sp, sp, #0xe0
0000000000426270	stp	x28, x27, [sp, #0x80]
0000000000426274	stp	x26, x25, [sp, #0x90]
0000000000426278	stp	x24, x23, [sp, #0xa0]
000000000042627c	stp	x22, x21, [sp, #0xb0]
0000000000426280	stp	x20, x19, [sp, #0xc0]
0000000000426284	stp	x29, x30, [sp, #0xd0]
0000000000426288	add	x29, sp, #0xd0
000000000042628c	mov	w8, #0x1
0000000000426290	str	x0, [sp, #0x40]
0000000000426294	strb	w8, [x0, #0x13f]
0000000000426298	cbz	x1, 0x427454
000000000042629c	mov	x19, x1
00000000004262a0	ldr	x8, [x1]
00000000004262a4	ldr	x8, [x8, #0x10]
00000000004262a8	mov	x0, x1
00000000004262ac	blr	x8
00000000004262b0	ldr	x8, [x0, #0x10]
00000000004262b4	cbz	x8, 0x427454
00000000004262b8	mov	x0, x19
00000000004262bc	bl	__ZNK11CdSelection20RefreshCachedSplinesEv
00000000004262c0	str	x19, [sp]
00000000004262c4	ldr	x23, [x19, #0x50]
00000000004262c8	ldr	x24, [x23], #0x8
00000000004262cc	cmp	x24, x23
00000000004262d0	ldr	x0, [sp, #0x40]
00000000004262d4	b.eq	0x426560
00000000004262d8	add	x19, x0, #0x18
00000000004262dc	add	x9, x0, #0x30
00000000004262e0	add	x8, x0, #0x48
00000000004262e4	stp	x8, x9, [sp, #0x30]
00000000004262e8	add	x9, x0, #0x60
00000000004262ec	add	x8, x0, #0x78
00000000004262f0	stp	x8, x9, [sp, #0x20]
00000000004262f4	add	x25, x0, #0x90
00000000004262f8	add	x26, x0, #0xa8
00000000004262fc	add	x27, x0, #0xc0
0000000000426300	add	x28, x0, #0xd8
0000000000426304	add	x20, x0, #0xf0
0000000000426308	add	x21, x0, #0x108
000000000042630c	add	x22, x0, #0x120
0000000000426310	ldr	x8, [x24, #0x20]
0000000000426314	ldrb	w9, [x8, #0x128]
0000000000426318	cbz	w9, 0x42634c
000000000042631c	mov	w8, #0x0
0000000000426320	strb	w8, [sp, #0x68]
0000000000426324	add	x1, sp, #0x68
0000000000426328	add	x2, sp, #0x68
000000000042632c	bl	__ZNSt3__16__treeIbNS_4lessIbEENS_9allocatorIbEEE25__emplace_unique_key_argsIbJbEEENS_4pairINS_15__tree_iteratorIbPNS_11__tree_nodeIbPvEElEEbEERKT_DpOT0_
0000000000426330	ldr	x8, [x24, #0x20]
0000000000426334	ldrb	w9, [x8, #0x129]
0000000000426338	cbz	w9, 0x4263a8
000000000042633c	ldr	d0, [x8, #0x118]
0000000000426340	fcmp	d0, #0.0
0000000000426344	cset	w8, eq
0000000000426348	b	0x4263ac
000000000042634c	ldrb	w9, [x8, #0x129]
0000000000426350	cbz	w9, 0x426360
0000000000426354	ldr	d0, [x8, #0x118]
0000000000426358	fcmp	d0, #0.0
000000000042635c	b.eq	0x42631c
0000000000426360	ldrb	w9, [x8, #0x12a]
0000000000426364	cbnz	w9, 0x42631c
0000000000426368	ldrb	w9, [x8, #0x12b]
000000000042636c	cbnz	w9, 0x42631c
0000000000426370	ldrb	w9, [x8, #0x12c]
0000000000426374	cbnz	w9, 0x42631c
0000000000426378	ldr	d0, [x8, #0x118]
000000000042637c	fcmp	d0, #0.0
0000000000426380	b.ne	0x42631c
0000000000426384	ldr	w9, [x8, #0xf4]
0000000000426388	sub	w9, w9, #0x2
000000000042638c	cmp	w9, #0x3
0000000000426390	b.lo	0x42631c
0000000000426394	ldr	w8, [x8, #0xf8]
0000000000426398	sub	w8, w8, #0x5
000000000042639c	cmn	w8, #0x3
00000000004263a0	cset	w8, lo
00000000004263a4	b	0x426320
00000000004263a8	mov	w8, #0x0
00000000004263ac	strb	w8, [sp, #0x68]
00000000004263b0	add	x1, sp, #0x68
00000000004263b4	add	x2, sp, #0x68
00000000004263b8	mov	x0, x19
00000000004263bc	bl	__ZNSt3__16__treeIbNS_4lessIbEENS_9allocatorIbEEE25__emplace_unique_key_argsIbJbEEENS_4pairINS_15__tree_iteratorIbPNS_11__tree_nodeIbPvEElEEbEERKT_DpOT0_
00000000004263c0	ldr	x8, [x24, #0x20]
00000000004263c4	ldrb	w8, [x8, #0x128]
00000000004263c8	strb	w8, [sp, #0x68]
00000000004263cc	add	x1, sp, #0x68
00000000004263d0	add	x2, sp, #0x68
00000000004263d4	ldr	x0, [sp, #0x38]
00000000004263d8	bl	__ZNSt3__16__treeIbNS_4lessIbEENS_9allocatorIbEEE25__emplace_unique_key_argsIbJbEEENS_4pairINS_15__tree_iteratorIbPNS_11__tree_nodeIbPvEElEEbEERKT_DpOT0_
00000000004263dc	ldr	x8, [x24, #0x20]
00000000004263e0	ldr	d0, [x8, #0x118]
00000000004263e4	fcmp	d0, #0.0
00000000004263e8	cset	w8, ne
00000000004263ec	strb	w8, [sp, #0x68]
00000000004263f0	add	x1, sp, #0x68
00000000004263f4	add	x2, sp, #0x68
00000000004263f8	ldr	x0, [sp, #0x30]
00000000004263fc	bl	__ZNSt3__16__treeIbNS_4lessIbEENS_9allocatorIbEEE25__emplace_unique_key_argsIbJbEEENS_4pairINS_15__tree_iteratorIbPNS_11__tree_nodeIbPvEElEEbEERKT_DpOT0_
0000000000426400	ldr	x8, [x24, #0x20]
0000000000426404	ldrb	w8, [x8, #0x12c]
0000000000426408	strb	w8, [sp, #0x68]
000000000042640c	add	x1, sp, #0x68
0000000000426410	add	x2, sp, #0x68
0000000000426414	ldr	x0, [sp, #0x28]
0000000000426418	bl	__ZNSt3__16__treeIbNS_4lessIbEENS_9allocatorIbEEE25__emplace_unique_key_argsIbJbEEENS_4pairINS_15__tree_iteratorIbPNS_11__tree_nodeIbPvEElEEbEERKT_DpOT0_
000000000042641c	ldr	x8, [x24, #0x20]
0000000000426420	ldrb	w8, [x8, #0x12a]
0000000000426424	strb	w8, [sp, #0x68]
0000000000426428	add	x1, sp, #0x68
000000000042642c	add	x2, sp, #0x68
0000000000426430	ldr	x0, [sp, #0x20]
0000000000426434	bl	__ZNSt3__16__treeIbNS_4lessIbEENS_9allocatorIbEEE25__emplace_unique_key_argsIbJbEEENS_4pairINS_15__tree_iteratorIbPNS_11__tree_nodeIbPvEElEEbEERKT_DpOT0_
0000000000426438	ldr	x8, [x24, #0x20]
000000000042643c	ldrb	w8, [x8, #0x12b]
0000000000426440	strb	w8, [sp, #0x68]
0000000000426444	add	x1, sp, #0x68
0000000000426448	add	x2, sp, #0x68
000000000042644c	mov	x0, x25
0000000000426450	bl	__ZNSt3__16__treeIbNS_4lessIbEENS_9allocatorIbEEE25__emplace_unique_key_argsIbJbEEENS_4pairINS_15__tree_iteratorIbPNS_11__tree_nodeIbPvEElEEbEERKT_DpOT0_
0000000000426454	ldr	x8, [x24, #0x20]
0000000000426458	ldr	d0, [x8, #0x198]
000000000042645c	mov	x8, #0x4059000000000000
0000000000426460	fmov	d1, x8
0000000000426464	fcmp	d0, d1
0000000000426468	cset	w8, ne
000000000042646c	strb	w8, [sp, #0x68]
0000000000426470	add	x1, sp, #0x68
0000000000426474	add	x2, sp, #0x68
0000000000426478	mov	x0, x26
000000000042647c	bl	__ZNSt3__16__treeIbNS_4lessIbEENS_9allocatorIbEEE25__emplace_unique_key_argsIbJbEEENS_4pairINS_15__tree_iteratorIbPNS_11__tree_nodeIbPvEElEEbEERKT_DpOT0_
0000000000426480	ldr	x8, [x24, #0x20]
0000000000426484	ldr	w8, [x8, #0xf0]
0000000000426488	cmp	w8, #0x8
000000000042648c	cset	w8, eq
0000000000426490	strb	w8, [sp, #0x68]
0000000000426494	add	x1, sp, #0x68
0000000000426498	add	x2, sp, #0x68
000000000042649c	mov	x0, x27
00000000004264a0	bl	__ZNSt3__16__treeIbNS_4lessIbEENS_9allocatorIbEEE25__emplace_unique_key_argsIbJbEEENS_4pairINS_15__tree_iteratorIbPNS_11__tree_nodeIbPvEElEEbEERKT_DpOT0_
00000000004264a4	ldr	x8, [x24, #0x20]
00000000004264a8	ldr	w8, [x8, #0xf0]
00000000004264ac	cmp	w8, #0x10
00000000004264b0	cset	w8, eq
00000000004264b4	strb	w8, [sp, #0x68]
00000000004264b8	add	x1, sp, #0x68
00000000004264bc	add	x2, sp, #0x68
00000000004264c0	mov	x0, x28
00000000004264c4	bl	__ZNSt3__16__treeIbNS_4lessIbEENS_9allocatorIbEEE25__emplace_unique_key_argsIbJbEEENS_4pairINS_15__tree_iteratorIbPNS_11__tree_nodeIbPvEElEEbEERKT_DpOT0_
00000000004264c8	ldr	x8, [x24, #0x20]
00000000004264cc	ldrb	w8, [x8, #0x12d]
00000000004264d0	strb	w8, [sp, #0x68]
00000000004264d4	add	x1, sp, #0x68
00000000004264d8	add	x2, sp, #0x68
00000000004264dc	mov	x0, x20
00000000004264e0	bl	__ZNSt3__16__treeIbNS_4lessIbEENS_9allocatorIbEEE25__emplace_unique_key_argsIbJbEEENS_4pairINS_15__tree_iteratorIbPNS_11__tree_nodeIbPvEElEEbEERKT_DpOT0_
00000000004264e4	ldr	x8, [x24, #0x20]
00000000004264e8	ldr	w8, [x8, #0xf4]
00000000004264ec	str	w8, [sp, #0x68]
00000000004264f0	add	x1, sp, #0x68
00000000004264f4	add	x2, sp, #0x68
00000000004264f8	mov	x0, x21
00000000004264fc	bl	__ZNSt3__16__treeI20CDXArrowHeadPositionNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
0000000000426500	ldr	x8, [x24, #0x20]
0000000000426504	ldr	w8, [x8, #0xf8]
0000000000426508	str	w8, [sp, #0x68]
000000000042650c	add	x1, sp, #0x68
0000000000426510	add	x2, sp, #0x68
0000000000426514	mov	x0, x22
0000000000426518	bl	__ZNSt3__16__treeI20CDXArrowHeadPositionNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
000000000042651c	ldr	x0, [sp, #0x40]
0000000000426520	mov	w8, #0x1
0000000000426524	strb	w8, [x0, #0x139]
0000000000426528	ldr	x9, [x24, #0x8]
000000000042652c	cbz	x9, 0x426540
0000000000426530	mov	x8, x9
0000000000426534	ldr	x9, [x9]
0000000000426538	cbnz	x9, 0x426530
000000000042653c	b	0x426554
0000000000426540	ldr	x8, [x24, #0x10]
0000000000426544	ldr	x9, [x8]
0000000000426548	cmp	x9, x24
000000000042654c	mov	x24, x8
0000000000426550	b.ne	0x426540
0000000000426554	mov	x24, x8
0000000000426558	cmp	x8, x23
000000000042655c	b.ne	0x426310
0000000000426560	ldr	x19, [sp]
0000000000426564	mov	x0, x19
0000000000426568	bl	__ZNK11CdSelection19RefreshCachedArrowsEv
000000000042656c	ldr	x0, [sp, #0x40]
0000000000426570	ldr	x28, [x19, #0x30]
0000000000426574	ldr	x25, [x28], #0x8
0000000000426578	cmp	x25, x28
000000000042657c	b.eq	0x426840
0000000000426580	add	x20, x0, #0x18
0000000000426584	add	x21, x0, #0xf0
0000000000426588	add	x22, x0, #0x30
000000000042658c	add	x23, x0, #0x108
0000000000426590	add	x24, x0, #0x120
0000000000426594	add	x9, x0, #0x78
0000000000426598	add	x8, x0, #0x90
000000000042659c	stp	x8, x9, [sp, #0x30]
00000000004265a0	add	x9, x0, #0xa8
00000000004265a4	add	x8, x0, #0xc0
00000000004265a8	stp	x8, x9, [sp, #0x20]
00000000004265ac	add	x8, x0, #0xd8
00000000004265b0	str	x8, [sp, #0x18]
00000000004265b4	add	x26, x0, #0x60
00000000004265b8	add	x27, x0, #0x48
00000000004265bc	mov	w19, #0x1
00000000004265c0	ldr	x8, [x25, #0x20]
00000000004265c4	ldrb	w9, [x8, #0x190]
00000000004265c8	cbz	w9, 0x4265d4
00000000004265cc	mov	w8, #0x0
00000000004265d0	b	0x4265e0
00000000004265d4	ldrb	w8, [x8, #0x191]
00000000004265d8	cmp	w8, #0x0
00000000004265dc	cset	w8, eq
00000000004265e0	strb	w8, [sp, #0x68]
00000000004265e4	add	x1, sp, #0x68
00000000004265e8	add	x2, sp, #0x68
00000000004265ec	bl	__ZNSt3__16__treeIbNS_4lessIbEENS_9allocatorIbEEE25__emplace_unique_key_argsIbJbEEENS_4pairINS_15__tree_iteratorIbPNS_11__tree_nodeIbPvEElEEbEERKT_DpOT0_
00000000004265f0	ldr	x8, [x25, #0x20]
00000000004265f4	ldrb	w8, [x8, #0x191]
00000000004265f8	strb	w8, [sp, #0x68]
00000000004265fc	add	x1, sp, #0x68
0000000000426600	add	x2, sp, #0x68
0000000000426604	mov	x0, x20
0000000000426608	bl	__ZNSt3__16__treeIbNS_4lessIbEENS_9allocatorIbEEE25__emplace_unique_key_argsIbJbEEENS_4pairINS_15__tree_iteratorIbPNS_11__tree_nodeIbPvEElEEbEERKT_DpOT0_
000000000042660c	ldr	x8, [x25, #0x20]
0000000000426610	ldrb	w8, [x8, #0x193]
0000000000426614	strb	w8, [sp, #0x68]
0000000000426618	add	x1, sp, #0x68
000000000042661c	add	x2, sp, #0x68
0000000000426620	mov	x0, x21
0000000000426624	bl	__ZNSt3__16__treeIbNS_4lessIbEENS_9allocatorIbEEE25__emplace_unique_key_argsIbJbEEENS_4pairINS_15__tree_iteratorIbPNS_11__tree_nodeIbPvEElEEbEERKT_DpOT0_
0000000000426628	ldr	x8, [x25, #0x20]
000000000042662c	ldrb	w8, [x8, #0x190]
0000000000426630	strb	w8, [sp, #0x68]
0000000000426634	add	x1, sp, #0x68
0000000000426638	add	x2, sp, #0x68
000000000042663c	mov	x0, x22
0000000000426640	bl	__ZNSt3__16__treeIbNS_4lessIbEENS_9allocatorIbEEE25__emplace_unique_key_argsIbJbEEENS_4pairINS_15__tree_iteratorIbPNS_11__tree_nodeIbPvEElEEbEERKT_DpOT0_
0000000000426644	ldr	x8, [x25, #0x20]
0000000000426648	ldr	w8, [x8, #0x150]
000000000042664c	str	w8, [sp, #0x68]
0000000000426650	add	x1, sp, #0x68
; ... (truncated 1058 instructions)
```

### `SplineStats::~SplineStats()`

- **符号原名**：`__ZN11SplineStatsD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：47 行

```asm
000000000009f430	stp	x20, x19, [sp, #-0x20]!
000000000009f434	stp	x29, x30, [sp, #0x10]
000000000009f438	add	x29, sp, #0x10
000000000009f43c	mov	x19, x0
000000000009f440	add	x0, x0, #0x120
000000000009f444	ldr	x1, [x19, #0x128]
000000000009f448	bl	__ZNSt3__16__treeI20CDXArrowHeadPositionNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
000000000009f44c	add	x0, x19, #0x108
000000000009f450	ldr	x1, [x19, #0x110]
000000000009f454	bl	__ZNSt3__16__treeI20CDXArrowHeadPositionNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
000000000009f458	add	x0, x19, #0xf0
000000000009f45c	ldr	x1, [x19, #0xf8]
000000000009f460	bl	__ZNSt3__16__treeIbNS_4lessIbEENS_9allocatorIbEEE7destroyEPNS_11__tree_nodeIbPvEE
000000000009f464	add	x0, x19, #0xd8
000000000009f468	ldr	x1, [x19, #0xe0]
000000000009f46c	bl	__ZNSt3__16__treeIbNS_4lessIbEENS_9allocatorIbEEE7destroyEPNS_11__tree_nodeIbPvEE
000000000009f470	add	x0, x19, #0xc0
000000000009f474	ldr	x1, [x19, #0xc8]
000000000009f478	bl	__ZNSt3__16__treeIbNS_4lessIbEENS_9allocatorIbEEE7destroyEPNS_11__tree_nodeIbPvEE
000000000009f47c	add	x0, x19, #0xa8
000000000009f480	ldr	x1, [x19, #0xb0]
000000000009f484	bl	__ZNSt3__16__treeIbNS_4lessIbEENS_9allocatorIbEEE7destroyEPNS_11__tree_nodeIbPvEE
000000000009f488	add	x0, x19, #0x90
000000000009f48c	ldr	x1, [x19, #0x98]
000000000009f490	bl	__ZNSt3__16__treeIbNS_4lessIbEENS_9allocatorIbEEE7destroyEPNS_11__tree_nodeIbPvEE
000000000009f494	add	x0, x19, #0x78
000000000009f498	ldr	x1, [x19, #0x80]
000000000009f49c	bl	__ZNSt3__16__treeIbNS_4lessIbEENS_9allocatorIbEEE7destroyEPNS_11__tree_nodeIbPvEE
000000000009f4a0	add	x0, x19, #0x60
000000000009f4a4	ldr	x1, [x19, #0x68]
000000000009f4a8	bl	__ZNSt3__16__treeIbNS_4lessIbEENS_9allocatorIbEEE7destroyEPNS_11__tree_nodeIbPvEE
000000000009f4ac	add	x0, x19, #0x48
000000000009f4b0	ldr	x1, [x19, #0x50]
000000000009f4b4	bl	__ZNSt3__16__treeIbNS_4lessIbEENS_9allocatorIbEEE7destroyEPNS_11__tree_nodeIbPvEE
000000000009f4b8	add	x0, x19, #0x30
000000000009f4bc	ldr	x1, [x19, #0x38]
000000000009f4c0	bl	__ZNSt3__16__treeIbNS_4lessIbEENS_9allocatorIbEEE7destroyEPNS_11__tree_nodeIbPvEE
000000000009f4c4	add	x0, x19, #0x18
000000000009f4c8	ldr	x1, [x19, #0x20]
000000000009f4cc	bl	__ZNSt3__16__treeIbNS_4lessIbEENS_9allocatorIbEEE7destroyEPNS_11__tree_nodeIbPvEE
000000000009f4d0	ldr	x1, [x19, #0x8]
000000000009f4d4	mov	x0, x19
000000000009f4d8	bl	__ZNSt3__16__treeIbNS_4lessIbEENS_9allocatorIbEEE7destroyEPNS_11__tree_nodeIbPvEE
000000000009f4dc	mov	x0, x19
000000000009f4e0	ldp	x29, x30, [sp, #0x10]
000000000009f4e4	ldp	x20, x19, [sp], #0x20
000000000009f4e8	ret
```

### `SplineStats::SplineStats()`

- **符号原名**：`__ZN11SplineStatsC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
000000000009f390	mov	x8, x0
000000000009f394	str	xzr, [x8, #0x8]!
000000000009f398	str	x8, [x0]
000000000009f39c	mov	x8, x0
000000000009f3a0	str	xzr, [x8, #0x20]!
000000000009f3a4	mov	x9, x0
000000000009f3a8	str	xzr, [x9, #0x38]!
000000000009f3ac	stp	xzr, x8, [x0, #0x10]
000000000009f3b0	stp	xzr, x9, [x0, #0x28]
000000000009f3b4	mov	x8, x0
000000000009f3b8	str	xzr, [x8, #0x50]!
000000000009f3bc	stp	xzr, x8, [x0, #0x40]
000000000009f3c0	mov	x8, x0
000000000009f3c4	str	xzr, [x8, #0x68]!
000000000009f3c8	stp	xzr, x8, [x0, #0x58]
000000000009f3cc	mov	x8, x0
000000000009f3d0	str	xzr, [x8, #0x80]!
000000000009f3d4	stp	xzr, x8, [x0, #0x70]
000000000009f3d8	mov	x8, x0
000000000009f3dc	str	xzr, [x8, #0x98]!
000000000009f3e0	stp	xzr, x8, [x0, #0x88]
000000000009f3e4	mov	x8, x0
000000000009f3e8	str	xzr, [x8, #0xb0]!
000000000009f3ec	mov	x9, x0
000000000009f3f0	str	xzr, [x9, #0xc8]!
000000000009f3f4	stp	xzr, x8, [x0, #0xa0]
000000000009f3f8	stp	xzr, x9, [x0, #0xb8]
000000000009f3fc	mov	x8, x0
000000000009f400	str	xzr, [x8, #0xe0]!
000000000009f404	stp	xzr, x8, [x0, #0xd0]
000000000009f408	mov	x8, x0
000000000009f40c	str	xzr, [x8, #0xf8]!
000000000009f410	stp	xzr, x8, [x0, #0xe8]
000000000009f414	add	x8, x0, #0x110
000000000009f418	stp	xzr, xzr, [x0, #0x110]
000000000009f41c	stp	xzr, x8, [x0, #0x100]
000000000009f420	add	x8, x0, #0x128
000000000009f424	stp	x8, xzr, [x0, #0x120]
000000000009f428	stp	xzr, xzr, [x0, #0x130]
000000000009f42c	ret
```

