# 类反汇编规范：`algCrdTreeClusterer`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `algCrdTreeClusterer::RegisterPoint(algPoint*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>*)` | 67 | Complex |
| `algCrdTreeClusterer::DoClustering(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>*)` | 284 | Complex |
| `algCrdTreeClusterer::GetLeftChild(algCrdTreeNode*)` | 2 | Trivial/Inline |
| `algCrdTreeClusterer::GetRightChild(algCrdTreeNode*)` | 2 | Trivial/Inline |
| `algCrdTreeClusterer::GetMergeDistance(algCrdTreeNode*)` | 2 | Trivial/Inline |
| `algCrdTreeClusterer::~algCrdTreeClusterer()` | 1 | Trivial/Inline |
| `algCrdTreeClusterer::~algCrdTreeClusterer()` | 5 | Medium |
| `algCrdTreeClusterer::~algCrdTreeClusterer()` | 18 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `algCrdTreeClusterer::DoClustering(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>*)`

- **符号原名**：`__ZN19algCrdTreeClusterer12DoClusteringEPNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：284 行

```asm
00000000007049c4	sub	sp, sp, #0xf0
00000000007049c8	stp	d9, d8, [sp, #0x80]
00000000007049cc	stp	x28, x27, [sp, #0x90]
00000000007049d0	stp	x26, x25, [sp, #0xa0]
00000000007049d4	stp	x24, x23, [sp, #0xb0]
00000000007049d8	stp	x22, x21, [sp, #0xc0]
00000000007049dc	stp	x20, x19, [sp, #0xd0]
00000000007049e0	stp	x29, x30, [sp, #0xe0]
00000000007049e4	add	x29, sp, #0xe0
00000000007049e8	mov	x22, x0
00000000007049ec	bl	__Z16csGetRealTime_msv
00000000007049f0	mov	x24, x0
00000000007049f4	ldr	x0, [x22, #0x8]
00000000007049f8	adrp	x1, 722 ; 0x9d6000
00000000007049fc	add	x1, x1, #0xca8
0000000000704a00	adrp	x2, 722 ; 0x9d6000
0000000000704a04	add	x2, x2, #0xcb8
0000000000704a08	mov	x3, #0x0
0000000000704a0c	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000704a10	ldp	x20, x21, [x0, #0x8]
0000000000704a14	ldr	x22, [x22, #0x18]
0000000000704a18	ldp	d0, d1, [x0, #0x28]
0000000000704a1c	add	x0, sp, #0x8
0000000000704a20	mov	w1, #0x3e8
0000000000704a24	mov	w2, #0x0
0000000000704a28	bl	__ZN14algSortedArrayC2Eddjj
0000000000704a2c	bl	__Z16csGetRealTime_msv
0000000000704a30	mov	x28, x22
0000000000704a34	ldr	x19, [x28], #0x8
0000000000704a38	cmp	x19, x28
0000000000704a3c	b.eq	0x704ac0
0000000000704a40	ldr	x23, [x19, #0x20]
0000000000704a44	ldr	x8, [x20]
0000000000704a48	ldr	x8, [x8, #0x38]
0000000000704a4c	add	x2, sp, #0x70
0000000000704a50	add	x3, sp, #0x68
0000000000704a54	mov	x0, x20
0000000000704a58	mov	x1, x23
0000000000704a5c	mov	w4, #0x0
0000000000704a60	blr	x8
0000000000704a64	ldr	x8, [sp, #0x70]
0000000000704a68	str	x8, [sp, #0x60]
0000000000704a6c	str	x8, [x23, #0x28]
0000000000704a70	ldr	d0, [sp, #0x68]
0000000000704a74	ldr	x8, [x23, #0x8]
0000000000704a78	str	d0, [x8]
0000000000704a7c	add	x0, sp, #0x8
0000000000704a80	mov	x1, x23
0000000000704a84	bl	__ZN14algSortedArray8AddPointEP11algCrdPoint
0000000000704a88	ldr	x9, [x19, #0x8]
0000000000704a8c	cbz	x9, 0x704aa0
0000000000704a90	mov	x8, x9
0000000000704a94	ldr	x9, [x9]
0000000000704a98	cbnz	x9, 0x704a90
0000000000704a9c	b	0x704ab4
0000000000704aa0	ldr	x8, [x19, #0x10]
0000000000704aa4	ldr	x9, [x8]
0000000000704aa8	cmp	x9, x19
0000000000704aac	mov	x19, x8
0000000000704ab0	b.ne	0x704aa0
0000000000704ab4	mov	x19, x8
0000000000704ab8	cmp	x8, x28
0000000000704abc	b.ne	0x704a40
0000000000704ac0	bl	__Z16csGetRealTime_msv
0000000000704ac4	mov	x23, x0
0000000000704ac8	adrp	x0, 753 ; 0x9f5000
0000000000704acc	add	x0, x0, #0x968
0000000000704ad0	adrp	x1, 588 ; 0x950000
0000000000704ad4	add	x1, x1, #0x519 ; literal pool for: "Time to find all nearest neighbors: "
0000000000704ad8	bl	__ZN8ccOutputlsEPKc
0000000000704adc	sub	w1, w23, w24
0000000000704ae0	bl	__ZN8ccOutputlsEj
0000000000704ae4	adrp	x1, 588 ; 0x950000
0000000000704ae8	add	x1, x1, #0x53e ; literal pool for: " ms"
0000000000704aec	bl	__ZN8ccOutputlsEPKc
0000000000704af0	adrp	x1, 532 ; 0x918000
0000000000704af4	add	x1, x1, #0xff8 ; literal pool for: "\n"
0000000000704af8	bl	__ZN8ccOutputlsEPKc
0000000000704afc	str	w24, [sp, #0x4]
0000000000704b00	adrp	x23, 707 ; 0x9c7000
0000000000704b04	add	x23, x23, #0xaf0
0000000000704b08	adrp	x24, 722 ; 0x9d6000
0000000000704b0c	add	x24, x24, #0xcd0
0000000000704b10	mov	x19, #0x5c29
0000000000704b14	movk	x19, #0xc28f, lsl #16
0000000000704b18	movk	x19, #0x28f5, lsl #32
0000000000704b1c	movk	x19, #0x8f5c, lsl #48
0000000000704b20	mov	x25, #0x8f5c
0000000000704b24	movk	x25, #0xf5c2, lsl #16
0000000000704b28	movk	x25, #0x5c28, lsl #32
0000000000704b2c	movk	x25, #0x28f, lsl #48
0000000000704b30	add	x0, sp, #0x8
0000000000704b34	bl	__ZN14algSortedArray19GetLowestValuePointEv
0000000000704b38	cbz	x0, 0x704d68
0000000000704b3c	mov	x1, x23
0000000000704b40	mov	x2, x24
0000000000704b44	mov	x3, #0x0
0000000000704b48	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000704b4c	str	x0, [sp, #0x58]
0000000000704b50	cbz	x0, 0x704d6c
0000000000704b54	mov	x1, x0
0000000000704b58	ldr	x8, [x0, #0x28]
0000000000704b5c	str	x8, [sp, #0x60]
0000000000704b60	ldr	x8, [x20]
0000000000704b64	ldr	x8, [x8, #0x28]
0000000000704b68	mov	x0, x20
0000000000704b6c	blr	x8
0000000000704b70	ldr	x1, [sp, #0x60]
0000000000704b74	ldr	x8, [x20]
0000000000704b78	ldr	x8, [x8, #0x28]
0000000000704b7c	mov	x0, x20
0000000000704b80	blr	x8
0000000000704b84	ldr	x1, [sp, #0x58]
0000000000704b88	add	x0, sp, #0x8
0000000000704b8c	bl	__ZN14algSortedArray11RemovePointEP11algCrdPoint
0000000000704b90	ldr	x1, [sp, #0x60]
0000000000704b94	add	x0, sp, #0x8
0000000000704b98	bl	__ZN14algSortedArray11RemovePointEP11algCrdPoint
0000000000704b9c	add	x1, sp, #0x58
0000000000704ba0	mov	x0, x22
0000000000704ba4	bl	__ZNSt3__16__treeIP30algCrdTreeClustererBuilderNodeNS_4lessIS2_EENS_9allocatorIS2_EEE14__erase_uniqueIS2_EEmRKT_
0000000000704ba8	add	x1, sp, #0x60
0000000000704bac	mov	x0, x22
0000000000704bb0	bl	__ZNSt3__16__treeIP30algCrdTreeClustererBuilderNodeNS_4lessIS2_EENS_9allocatorIS2_EEE14__erase_uniqueIS2_EEmRKT_
0000000000704bb4	ldp	x0, x1, [sp, #0x58]
0000000000704bb8	bl	__ZN30algCrdTreeClustererBuilderNode17MergeBuilderNodesEPS_
0000000000704bbc	mov	x1, x0
0000000000704bc0	str	x1, [sp, #0x50]
0000000000704bc4	ldr	x8, [x22, #0x10]
0000000000704bc8	cbz	x8, 0x704d6c
0000000000704bcc	ldr	x26, [x22]
0000000000704bd0	cmp	x26, x28
0000000000704bd4	b.eq	0x704ce4
0000000000704bd8	mov	x8, #0x7fefffffffffffff
0000000000704bdc	fmov	d9, x8
0000000000704be0	ldr	x27, [x26, #0x20]
0000000000704be4	ldr	x0, [sp, #0x50]
0000000000704be8	ldr	x8, [x0]
0000000000704bec	ldr	x8, [x8, #0x10]
0000000000704bf0	mov	x1, x27
0000000000704bf4	mov	x2, x21
0000000000704bf8	blr	x8
0000000000704bfc	fmov	d8, d0
0000000000704c00	ldr	x8, [x27, #0x8]
0000000000704c04	ldr	d0, [x8]
0000000000704c08	fcmp	d8, d0
0000000000704c0c	b.pl	0x704c2c
0000000000704c10	add	x0, sp, #0x8
0000000000704c14	mov	x1, x27
0000000000704c18	bl	__ZN14algSortedArray11RemovePointEP11algCrdPoint
0000000000704c1c	ldr	x8, [sp, #0x50]
0000000000704c20	str	x8, [x27, #0x28]
0000000000704c24	fmov	d0, d8
0000000000704c28	b	0x704c78
0000000000704c2c	ldr	x8, [x27, #0x28]
0000000000704c30	ldp	x9, x10, [sp, #0x58]
0000000000704c34	cmp	x8, x9
0000000000704c38	ccmp	x8, x10, #0x4, ne
0000000000704c3c	b.ne	0x704c8c
0000000000704c40	add	x0, sp, #0x8
0000000000704c44	mov	x1, x27
0000000000704c48	bl	__ZN14algSortedArray11RemovePointEP11algCrdPoint
0000000000704c4c	ldr	x8, [x20]
0000000000704c50	ldr	x8, [x8, #0x38]
0000000000704c54	add	x2, sp, #0x70
0000000000704c58	add	x3, sp, #0x68
0000000000704c5c	mov	x0, x20
0000000000704c60	mov	x1, x27
0000000000704c64	mov	w4, #0x0
0000000000704c68	blr	x8
0000000000704c6c	ldr	x8, [sp, #0x70]
0000000000704c70	str	x8, [x27, #0x28]
0000000000704c74	ldr	d0, [sp, #0x68]
0000000000704c78	ldr	x8, [x27, #0x8]
0000000000704c7c	str	d0, [x8]
0000000000704c80	add	x0, sp, #0x8
0000000000704c84	mov	x1, x27
0000000000704c88	bl	__ZN14algSortedArray8AddPointEP11algCrdPoint
0000000000704c8c	fcmp	d8, d9
0000000000704c90	b.pl	0x704ca8
0000000000704c94	ldr	x8, [sp, #0x50]
0000000000704c98	str	x27, [x8, #0x28]
0000000000704c9c	ldr	x8, [x8, #0x8]
0000000000704ca0	str	d8, [x8]
0000000000704ca4	fmov	d9, d8
0000000000704ca8	ldr	x9, [x26, #0x8]
0000000000704cac	cbz	x9, 0x704cc0
0000000000704cb0	mov	x8, x9
0000000000704cb4	ldr	x9, [x9]
0000000000704cb8	cbnz	x9, 0x704cb0
0000000000704cbc	b	0x704cd4
0000000000704cc0	ldr	x8, [x26, #0x10]
0000000000704cc4	ldr	x9, [x8]
0000000000704cc8	cmp	x9, x26
0000000000704ccc	mov	x26, x8
0000000000704cd0	b.ne	0x704cc0
0000000000704cd4	mov	x26, x8
0000000000704cd8	cmp	x8, x28
0000000000704cdc	b.ne	0x704be0
0000000000704ce0	ldr	x1, [sp, #0x50]
0000000000704ce4	ldr	x8, [x20]
0000000000704ce8	ldr	x8, [x8, #0x20]
0000000000704cec	mov	x0, x20
0000000000704cf0	blr	x8
0000000000704cf4	ldr	x1, [sp, #0x50]
0000000000704cf8	add	x0, sp, #0x8
0000000000704cfc	bl	__ZN14algSortedArray8AddPointEP11algCrdPoint
0000000000704d00	add	x1, sp, #0x50
0000000000704d04	add	x2, sp, #0x50
0000000000704d08	mov	x0, x22
0000000000704d0c	bl	__ZNSt3__16__treeIP30algCrdTreeClustererBuilderNodeNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000704d10	ldr	x0, [sp, #0x58]
0000000000704d14	cbz	x0, 0x704d24
0000000000704d18	ldr	x8, [x0]
0000000000704d1c	ldr	x8, [x8, #0x8]
0000000000704d20	blr	x8
0000000000704d24	ldr	x0, [sp, #0x60]
0000000000704d28	cbz	x0, 0x704d38
0000000000704d2c	ldr	x8, [x0]
0000000000704d30	ldr	x8, [x8, #0x8]
0000000000704d34	blr	x8
0000000000704d38	ldr	x1, [x22, #0x10]
0000000000704d3c	mul	x8, x1, x19
0000000000704d40	ror	x8, x8, #0x2
0000000000704d44	cmp	x8, x25
0000000000704d48	b.hi	0x704b30
0000000000704d4c	adrp	x0, 753 ; 0x9f5000
0000000000704d50	add	x0, x0, #0x968
0000000000704d54	bl	__ZN8ccOutputlsEm
0000000000704d58	adrp	x1, 529 ; 0x915000
0000000000704d5c	add	x1, x1, #0x9cc ; literal pool for: "..."
0000000000704d60	bl	__ZN8ccOutputlsEPKc
0000000000704d64	b	0x704b30
0000000000704d68	str	xzr, [sp, #0x58]
0000000000704d6c	adrp	x0, 753 ; 0x9f5000
0000000000704d70	add	x0, x0, #0x968
0000000000704d74	adrp	x1, 532 ; 0x918000
0000000000704d78	add	x1, x1, #0xff8 ; literal pool for: "\n"
0000000000704d7c	bl	__ZN8ccOutputlsEPKc
0000000000704d80	ldr	w19, [sp, #0x4]
0000000000704d84	bl	__Z16csGetRealTime_msv
0000000000704d88	mov	x20, x0
0000000000704d8c	adrp	x0, 753 ; 0x9f5000
0000000000704d90	add	x0, x0, #0x968
0000000000704d94	adrp	x1, 588 ; 0x950000
0000000000704d98	add	x1, x1, #0x542 ; literal pool for: "Time to build tree: "
0000000000704d9c	bl	__ZN8ccOutputlsEPKc
0000000000704da0	sub	w1, w20, w19
0000000000704da4	bl	__ZN8ccOutputlsEj
0000000000704da8	adrp	x1, 588 ; 0x950000
; ... (truncated 34 instructions)
```

### `algCrdTreeClusterer::RegisterPoint(algPoint*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>*)`

- **符号原名**：`__ZN19algCrdTreeClusterer13RegisterPointEP8algPointPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：67 行

```asm
00000000007048b8	sub	sp, sp, #0x50
00000000007048bc	stp	x24, x23, [sp, #0x10]
00000000007048c0	stp	x22, x21, [sp, #0x20]
00000000007048c4	stp	x20, x19, [sp, #0x30]
00000000007048c8	stp	x29, x30, [sp, #0x40]
00000000007048cc	add	x29, sp, #0x40
00000000007048d0	mov	x19, x0
00000000007048d4	cbz	x1, 0x704900
00000000007048d8	adrp	x8, 707 ; 0x9c7000
00000000007048dc	add	x8, x8, #0xa88
00000000007048e0	adrp	x2, 707 ; 0x9c7000
00000000007048e4	add	x2, x2, #0xaf0
00000000007048e8	mov	x0, x1
00000000007048ec	mov	x1, x8
00000000007048f0	mov	x3, #0x0
00000000007048f4	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000007048f8	mov	x22, x0
00000000007048fc	b	0x704904
0000000000704900	mov	x22, #0x0
0000000000704904	ldr	x20, [x19, #0x18]
0000000000704908	ldr	x8, [x19, #0x8]
000000000070490c	ldr	x19, [x8, #0x8]
0000000000704910	mov	w0, #0x18
0000000000704914	bl	0x889298 ; symbol stub for: __Znwm
0000000000704918	mov	x21, x0
000000000070491c	mov	x1, x22
0000000000704920	bl	__ZN18algCrdTreeLeafNodeC2EP8algPoint
0000000000704924	mov	w0, #0x38
0000000000704928	bl	0x889298 ; symbol stub for: __Znwm
000000000070492c	mov	x23, x0
0000000000704930	mov	x1, x22
0000000000704934	bl	__ZN11algCrdPointC2EPS_
0000000000704938	adrp	x8, 722 ; 0x9d6000
000000000070493c	add	x8, x8, #0xd88
0000000000704940	add	x8, x8, #0x10
0000000000704944	str	x8, [x23]
0000000000704948	stp	x21, xzr, [x23, #0x20]
000000000070494c	adrp	x8, 754 ; 0x9f6000
0000000000704950	ldr	w9, [x8, #0x180]
0000000000704954	add	w10, w9, #0x1
0000000000704958	str	w10, [x8, #0x180]
000000000070495c	str	w9, [x23, #0x30]
0000000000704960	str	x23, [sp, #0x8]
0000000000704964	add	x1, sp, #0x8
0000000000704968	add	x2, sp, #0x8
000000000070496c	mov	x0, x20
0000000000704970	bl	__ZNSt3__16__treeIP30algCrdTreeClustererBuilderNodeNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000704974	ldr	x1, [sp, #0x8]
0000000000704978	ldr	x8, [x19]
000000000070497c	ldr	x8, [x8, #0x10]
0000000000704980	mov	x0, x19
0000000000704984	blr	x8
0000000000704988	mov	w0, #0x1
000000000070498c	ldp	x29, x30, [sp, #0x40]
0000000000704990	ldp	x20, x19, [sp, #0x30]
0000000000704994	ldp	x22, x21, [sp, #0x20]
0000000000704998	ldp	x24, x23, [sp, #0x10]
000000000070499c	add	sp, sp, #0x50
00000000007049a0	ret
00000000007049a4	mov	x19, x0
00000000007049a8	mov	x0, x23
00000000007049ac	b	0x7049b8
00000000007049b0	mov	x19, x0
00000000007049b4	mov	x0, x21
00000000007049b8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007049bc	mov	x0, x19
00000000007049c0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `algCrdTreeClusterer::~algCrdTreeClusterer()`

- **符号原名**：`__ZN19algCrdTreeClustererD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
00000000007068a0	stp	x20, x19, [sp, #-0x20]!
00000000007068a4	stp	x29, x30, [sp, #0x10]
00000000007068a8	add	x29, sp, #0x10
00000000007068ac	mov	x19, x0
00000000007068b0	adrp	x8, 720 ; 0x9d6000
00000000007068b4	add	x8, x8, #0xcf8
00000000007068b8	str	x8, [x0]
00000000007068bc	ldr	x20, [x0, #0x18]
00000000007068c0	cbz	x20, 0x7068d8
00000000007068c4	ldr	x1, [x20, #0x8]
00000000007068c8	mov	x0, x20
00000000007068cc	bl	__ZNSt3__16__treeIP30algCrdTreeClustererBuilderNodeNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000007068d0	mov	x0, x20
00000000007068d4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007068d8	mov	x0, x19
00000000007068dc	ldp	x29, x30, [sp, #0x10]
00000000007068e0	ldp	x20, x19, [sp], #0x20
00000000007068e4	ret
```

### `algCrdTreeClusterer::~algCrdTreeClusterer()`

- **符号原名**：`__ZN19algCrdTreeClustererD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000705dd8	stp	x29, x30, [sp, #-0x10]!
0000000000705ddc	mov	x29, sp
0000000000705de0	bl	__ZN19algCrdTreeClustererD2Ev
0000000000705de4	ldp	x29, x30, [sp], #0x10
0000000000705de8	b	0x889280 ; symbol stub for: __ZdlPv
```

