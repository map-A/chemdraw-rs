# 类反汇编规范：`algBruteHierachicalClusterer`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `algBruteHierachicalClusterer::RegisterPoint(algPoint*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>*)` | 11 | Medium |
| `algBruteHierachicalClusterer::GetTreeBuilder()` | 28 | Medium |
| `algBruteHierachicalClusterer::DoClustering(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>*)` | 13 | Medium |
| `algBruteHierachicalClusterer::KillTreeBuilder()` | 12 | Medium |
| `algBruteHierachicalClusterer::Dump(std::__1::basic_ostream<char, std::__1::char_traits<char>>&)` | 6 | Medium |
| `algBruteHierachicalClusterer::~algBruteHierachicalClusterer()` | 1 | Trivial/Inline |
| `algBruteHierachicalClusterer::~algBruteHierachicalClusterer()` | 5 | Medium |
| `algBruteHierachicalClusterer::~algBruteHierachicalClusterer()` | 155 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `algBruteHierachicalClusterer::~algBruteHierachicalClusterer()`

- **符号原名**：`__ZN28algBruteHierachicalClustererD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：155 行

```asm
0000000000706928	sub	sp, sp, #0x70
000000000070692c	stp	x26, x25, [sp, #0x20]
0000000000706930	stp	x24, x23, [sp, #0x30]
0000000000706934	stp	x22, x21, [sp, #0x40]
0000000000706938	stp	x20, x19, [sp, #0x50]
000000000070693c	stp	x29, x30, [sp, #0x60]
0000000000706940	add	x29, sp, #0x60
0000000000706944	mov	x19, x0
0000000000706948	adrp	x8, 720 ; 0x9d6000
000000000070694c	add	x8, x8, #0xd50
0000000000706950	str	x8, [x0]
0000000000706954	ldr	x8, [x0, #0x18]
0000000000706958	cbz	x8, 0x706b60
000000000070695c	stp	xzr, xzr, [sp, #0x8]
0000000000706960	str	xzr, [sp, #0x18]
0000000000706964	add	x8, sp, #0x8
0000000000706968	add	x20, x8, #0x10
000000000070696c	mov	x0, x20
0000000000706970	mov	w1, #0x1
0000000000706974	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP25algHierachicalClusterNodeEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000706978	mov	x8, x0
000000000070697c	ldr	x9, [x19, #0x18]
0000000000706980	add	x10, x0, x1, lsl #3
0000000000706984	str	x9, [x0], #0x8
0000000000706988	ldp	x11, x9, [sp, #0x8]
000000000070698c	cmp	x9, x11
0000000000706990	b.eq	0x7069a8
0000000000706994	ldr	x12, [x9, #-0x8]!
0000000000706998	str	x12, [x8, #-0x8]!
000000000070699c	cmp	x9, x11
00000000007069a0	b.ne	0x706994
00000000007069a4	ldr	x9, [sp, #0x8]
00000000007069a8	stp	x8, x0, [sp, #0x8]
00000000007069ac	str	x10, [sp, #0x18]
00000000007069b0	cbz	x9, 0x7069c0
00000000007069b4	mov	x0, x9
00000000007069b8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007069bc	ldp	x8, x0, [sp, #0x8]
00000000007069c0	cmp	x8, x0
00000000007069c4	b.eq	0x706b54
00000000007069c8	mov	x22, #0x7ffffffffffffff8
00000000007069cc	mov	x23, #0x1fffffffffffffff
00000000007069d0	ldr	x21, [x0, #-0x8]!
00000000007069d4	str	x0, [sp, #0x10]
00000000007069d8	ldr	x8, [x21]
00000000007069dc	ldr	x8, [x8, #0x10]
00000000007069e0	mov	x0, x21
00000000007069e4	blr	x8
00000000007069e8	tbnz	w0, #0x0, 0x706b34
00000000007069ec	ldr	x24, [x21, #0x30]
00000000007069f0	cbz	x24, 0x706a90
00000000007069f4	ldp	x8, x9, [sp, #0x10]
00000000007069f8	cmp	x8, x9
00000000007069fc	b.eq	0x706a0c
0000000000706a00	str	x24, [x8], #0x8
0000000000706a04	str	x8, [sp, #0x10]
0000000000706a08	b	0x706a90
0000000000706a0c	ldr	x9, [sp, #0x8]
0000000000706a10	sub	x8, x8, x9
0000000000706a14	asr	x25, x8, #3
0000000000706a18	add	x9, x25, #0x1
0000000000706a1c	lsr	x10, x9, #61
0000000000706a20	cbnz	x10, 0x706b80
0000000000706a24	asr	x10, x8, #2
0000000000706a28	cmp	x10, x9
0000000000706a2c	csel	x9, x10, x9, hi
0000000000706a30	cmp	x8, x22
0000000000706a34	csel	x1, x9, x23, lo
0000000000706a38	cbz	x1, 0x706a48
0000000000706a3c	mov	x0, x20
0000000000706a40	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP25algHierachicalClusterNodeEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000706a44	b	0x706a4c
0000000000706a48	mov	x0, #0x0
0000000000706a4c	add	x9, x0, x25, lsl #3
0000000000706a50	mov	x10, x9
0000000000706a54	str	x24, [x10], #0x8
0000000000706a58	ldp	x11, x8, [sp, #0x8]
0000000000706a5c	cmp	x8, x11
0000000000706a60	b.eq	0x706a78
0000000000706a64	ldr	x12, [x8, #-0x8]!
0000000000706a68	str	x12, [x9, #-0x8]!
0000000000706a6c	cmp	x8, x11
0000000000706a70	b.ne	0x706a64
0000000000706a74	ldr	x8, [sp, #0x8]
0000000000706a78	add	x11, x0, x1, lsl #3
0000000000706a7c	stp	x9, x10, [sp, #0x8]
0000000000706a80	str	x11, [sp, #0x18]
0000000000706a84	cbz	x8, 0x706a90
0000000000706a88	mov	x0, x8
0000000000706a8c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000706a90	ldr	x24, [x21, #0x38]
0000000000706a94	cbz	x24, 0x706b34
0000000000706a98	ldp	x8, x9, [sp, #0x10]
0000000000706a9c	cmp	x8, x9
0000000000706aa0	b.eq	0x706ab0
0000000000706aa4	str	x24, [x8], #0x8
0000000000706aa8	str	x8, [sp, #0x10]
0000000000706aac	b	0x706b34
0000000000706ab0	ldr	x9, [sp, #0x8]
0000000000706ab4	sub	x8, x8, x9
0000000000706ab8	asr	x25, x8, #3
0000000000706abc	add	x9, x25, #0x1
0000000000706ac0	lsr	x10, x9, #61
0000000000706ac4	cbnz	x10, 0x706b80
0000000000706ac8	asr	x10, x8, #2
0000000000706acc	cmp	x10, x9
0000000000706ad0	csel	x9, x10, x9, hi
0000000000706ad4	cmp	x8, x22
0000000000706ad8	csel	x1, x9, x23, lo
0000000000706adc	cbz	x1, 0x706aec
0000000000706ae0	mov	x0, x20
0000000000706ae4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP25algHierachicalClusterNodeEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000706ae8	b	0x706af0
0000000000706aec	mov	x0, #0x0
0000000000706af0	add	x9, x0, x25, lsl #3
0000000000706af4	mov	x10, x9
0000000000706af8	str	x24, [x10], #0x8
0000000000706afc	ldp	x11, x8, [sp, #0x8]
0000000000706b00	cmp	x8, x11
0000000000706b04	b.eq	0x706b1c
0000000000706b08	ldr	x12, [x8, #-0x8]!
0000000000706b0c	str	x12, [x9, #-0x8]!
0000000000706b10	cmp	x8, x11
0000000000706b14	b.ne	0x706b08
0000000000706b18	ldr	x8, [sp, #0x8]
0000000000706b1c	add	x11, x0, x1, lsl #3
0000000000706b20	stp	x9, x10, [sp, #0x8]
0000000000706b24	str	x11, [sp, #0x18]
0000000000706b28	cbz	x8, 0x706b34
0000000000706b2c	mov	x0, x8
0000000000706b30	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000706b34	ldr	x8, [x21]
0000000000706b38	ldr	x8, [x8, #0x8]
0000000000706b3c	mov	x0, x21
0000000000706b40	blr	x8
0000000000706b44	ldp	x8, x0, [sp, #0x8]
0000000000706b48	cmp	x8, x0
0000000000706b4c	b.ne	0x7069d0
0000000000706b50	mov	x0, x8
0000000000706b54	cbz	x0, 0x706b60
0000000000706b58	str	x0, [sp, #0x10]
0000000000706b5c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000706b60	mov	x0, x19
0000000000706b64	ldp	x29, x30, [sp, #0x60]
0000000000706b68	ldp	x20, x19, [sp, #0x50]
0000000000706b6c	ldp	x22, x21, [sp, #0x40]
0000000000706b70	ldp	x24, x23, [sp, #0x30]
0000000000706b74	ldp	x26, x25, [sp, #0x20]
0000000000706b78	add	sp, sp, #0x70
0000000000706b7c	ret
0000000000706b80	add	x0, sp, #0x8
0000000000706b84	bl	__ZNKSt3__16vectorIP25algHierachicalClusterNodeNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
0000000000706b88	brk	#0x1
0000000000706b8c	bl	___clang_call_terminate
0000000000706b90	bl	___clang_call_terminate
```

### `algBruteHierachicalClusterer::GetTreeBuilder()`

- **符号原名**：`__ZN28algBruteHierachicalClusterer14GetTreeBuilderEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
0000000000705af4	stp	x20, x19, [sp, #-0x20]!
0000000000705af8	stp	x29, x30, [sp, #0x10]
0000000000705afc	add	x29, sp, #0x10
0000000000705b00	mov	x19, x0
0000000000705b04	ldr	x0, [x0, #0x10]
0000000000705b08	cbnz	x0, 0x705b58
0000000000705b0c	ldr	x0, [x19, #0x8]
0000000000705b10	cbz	x0, 0x705b34
0000000000705b14	adrp	x1, 721 ; 0x9d6000
0000000000705b18	add	x1, x1, #0xca8
0000000000705b1c	adrp	x2, 721 ; 0x9d6000
0000000000705b20	add	x2, x2, #0xe80
0000000000705b24	mov	x3, #0x0
0000000000705b28	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000705b2c	mov	x20, x0
0000000000705b30	b	0x705b38
0000000000705b34	mov	x20, #0x0
0000000000705b38	mov	w0, #0x48
0000000000705b3c	bl	0x889298 ; symbol stub for: __Znwm
0000000000705b40	movi.2d	v0, #0000000000000000
0000000000705b44	stp	q0, q0, [x0, #0x10]
0000000000705b48	str	q0, [x0, #0x30]
0000000000705b4c	stp	x20, x19, [x0]
0000000000705b50	str	wzr, [x0, #0x40]
0000000000705b54	str	x0, [x19, #0x10]
0000000000705b58	ldp	x29, x30, [sp, #0x10]
0000000000705b5c	ldp	x20, x19, [sp], #0x20
0000000000705b60	ret
```

### `algBruteHierachicalClusterer::DoClustering(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>*)`

- **符号原名**：`__ZN28algBruteHierachicalClusterer12DoClusteringEPNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
0000000000705b64	stp	x20, x19, [sp, #-0x20]!
0000000000705b68	stp	x29, x30, [sp, #0x10]
0000000000705b6c	add	x29, sp, #0x10
0000000000705b70	mov	x19, x0
0000000000705b74	bl	__ZN28algBruteHierachicalClusterer14GetTreeBuilderEv
0000000000705b78	bl	__ZN33algBruteHierachicalClusterBuilder9BuildTreeEv
0000000000705b7c	str	x0, [x19, #0x18]
0000000000705b80	mov	x0, x19
0000000000705b84	bl	__ZN28algBruteHierachicalClusterer15KillTreeBuilderEv
0000000000705b88	mov	w0, #0x1
0000000000705b8c	ldp	x29, x30, [sp, #0x10]
0000000000705b90	ldp	x20, x19, [sp], #0x20
0000000000705b94	ret
```

### `algBruteHierachicalClusterer::KillTreeBuilder()`

- **符号原名**：`__ZN28algBruteHierachicalClusterer15KillTreeBuilderEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
0000000000705b98	stp	x20, x19, [sp, #-0x20]!
0000000000705b9c	stp	x29, x30, [sp, #0x10]
0000000000705ba0	add	x29, sp, #0x10
0000000000705ba4	mov	x19, x0
0000000000705ba8	ldr	x0, [x0, #0x10]
0000000000705bac	cbz	x0, 0x705bb8
0000000000705bb0	bl	__ZN33algBruteHierachicalClusterBuilderD2Ev
0000000000705bb4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000705bb8	str	xzr, [x19, #0x10]
0000000000705bbc	ldp	x29, x30, [sp, #0x10]
0000000000705bc0	ldp	x20, x19, [sp], #0x20
0000000000705bc4	ret
```

### `algBruteHierachicalClusterer::RegisterPoint(algPoint*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>*)`

- **符号原名**：`__ZN28algBruteHierachicalClusterer13RegisterPointEP8algPointPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
0000000000705ac8	stp	x20, x19, [sp, #-0x20]!
0000000000705acc	stp	x29, x30, [sp, #0x10]
0000000000705ad0	add	x29, sp, #0x10
0000000000705ad4	mov	x19, x1
0000000000705ad8	bl	__ZN28algBruteHierachicalClusterer14GetTreeBuilderEv
0000000000705adc	mov	x1, x19
0000000000705ae0	bl	__ZN33algBruteHierachicalClusterBuilder8AddPointEP8algPoint
0000000000705ae4	mov	w0, #0x1
0000000000705ae8	ldp	x29, x30, [sp, #0x10]
0000000000705aec	ldp	x20, x19, [sp], #0x20
0000000000705af0	ret
```

### `algBruteHierachicalClusterer::Dump(std::__1::basic_ostream<char, std::__1::char_traits<char>>&)`

- **符号原名**：`__ZN28algBruteHierachicalClusterer4DumpERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：6 行

```asm
0000000000705bc8	mov	x8, x1
0000000000705bcc	ldr	x1, [x0, #0x18]
0000000000705bd0	mov	x0, x8
0000000000705bd4	mov	w2, #0x0
0000000000705bd8	mov	w3, #0x1
0000000000705bdc	b	__ZL27HierarchicalTreeDumpRecurseRNSt3__113basic_ostreamIcNS_11char_traitsIcEEEEP25algHierachicalClusterNodejb
```

### `algBruteHierachicalClusterer::~algBruteHierachicalClusterer()`

- **符号原名**：`__ZN28algBruteHierachicalClustererD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000705df0	stp	x29, x30, [sp, #-0x10]!
0000000000705df4	mov	x29, sp
0000000000705df8	bl	__ZN28algBruteHierachicalClustererD2Ev
0000000000705dfc	ldp	x29, x30, [sp], #0x10
0000000000705e00	b	0x889280 ; symbol stub for: __ZdlPv
```

