# 类反汇编规范：`SubIndex`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SubIndex::SubIndex(int)` | 36 | Complex |
| `SubIndex::operator=(SubIndex const&)` | 26 | Medium |
| `SubIndex::operator=(int)` | 30 | Medium |
| `SubIndex::Insert(SubIndex const&)` | 45 | Complex |
| `SubIndex::Erase(SubIndex const&)` | 60 | Complex |
| `SubIndex::Insert(int)` | 26 | Medium |
| `SubIndex::SubIndex(SubIndex const&)` | 27 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SubIndex::Erase(SubIndex const&)`

- **符号原名**：`__ZN8SubIndex5EraseERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：60 行

```asm
00000000001ffb0c	stp	x22, x21, [sp, #-0x30]!
00000000001ffb10	stp	x20, x19, [sp, #0x10]
00000000001ffb14	stp	x29, x30, [sp, #0x20]
00000000001ffb18	add	x29, sp, #0x20
00000000001ffb1c	mov	x19, x0
00000000001ffb20	ldrb	w8, [x1, #0x18]
00000000001ffb24	cbnz	w8, 0x1ffb30
00000000001ffb28	ldrb	w8, [x19, #0x18]
00000000001ffb2c	cbz	w8, 0x1ffb60
00000000001ffb30	mov	x20, x19
00000000001ffb34	ldr	x1, [x20, #0x8]!
00000000001ffb38	mov	x0, x19
00000000001ffb3c	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000001ffb40	str	x20, [x19]
00000000001ffb44	str	xzr, [x19, #0x10]
00000000001ffb48	str	xzr, [x20]
00000000001ffb4c	strb	wzr, [x19, #0x18]
00000000001ffb50	ldp	x29, x30, [sp, #0x20]
00000000001ffb54	ldp	x20, x19, [sp, #0x10]
00000000001ffb58	ldp	x22, x21, [sp], #0x30
00000000001ffb5c	ret
00000000001ffb60	mov	x20, x1
00000000001ffb64	ldr	x22, [x20], #0x8
00000000001ffb68	cmp	x22, x20
00000000001ffb6c	b.eq	0x1ffb50
00000000001ffb70	add	x21, x19, #0x8
00000000001ffb74	ldr	x10, [x21]
00000000001ffb78	cbz	x10, 0x1ffbc0
00000000001ffb7c	add	x1, x22, #0x1c
00000000001ffb80	ldr	w8, [x1]
00000000001ffb84	mov	x9, x21
00000000001ffb88	ldr	w11, [x10, #0x1c]
00000000001ffb8c	add	x12, x10, #0x8
00000000001ffb90	cmp	w11, w8
00000000001ffb94	csel	x11, x12, x10, lt
00000000001ffb98	csel	x9, x9, x10, lt
00000000001ffb9c	ldr	x10, [x11]
00000000001ffba0	cbnz	x10, 0x1ffb88
00000000001ffba4	cmp	x9, x21
00000000001ffba8	b.eq	0x1ffbc0
00000000001ffbac	ldr	w9, [x9, #0x1c]
00000000001ffbb0	cmp	w8, w9
00000000001ffbb4	b.lt	0x1ffbc0
00000000001ffbb8	mov	x0, x19
00000000001ffbbc	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE14__erase_uniqueIiEEmRKT_
00000000001ffbc0	ldr	x9, [x22, #0x8]
00000000001ffbc4	cbz	x9, 0x1ffbd8
00000000001ffbc8	mov	x8, x9
00000000001ffbcc	ldr	x9, [x9]
00000000001ffbd0	cbnz	x9, 0x1ffbc8
00000000001ffbd4	b	0x1ffbec
00000000001ffbd8	ldr	x8, [x22, #0x10]
00000000001ffbdc	ldr	x9, [x8]
00000000001ffbe0	cmp	x9, x22
00000000001ffbe4	mov	x22, x8
00000000001ffbe8	b.ne	0x1ffbd8
00000000001ffbec	mov	x22, x8
00000000001ffbf0	cmp	x8, x20
00000000001ffbf4	b.ne	0x1ffb74
00000000001ffbf8	b	0x1ffb50
```

### `SubIndex::Insert(SubIndex const&)`

- **符号原名**：`__ZN8SubIndex6InsertERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：45 行

```asm
00000000001ffa58	stp	x22, x21, [sp, #-0x30]!
00000000001ffa5c	stp	x20, x19, [sp, #0x10]
00000000001ffa60	stp	x29, x30, [sp, #0x20]
00000000001ffa64	add	x29, sp, #0x20
00000000001ffa68	mov	x19, x0
00000000001ffa6c	ldrb	w8, [x1, #0x18]
00000000001ffa70	ldrb	w9, [x0, #0x18]
00000000001ffa74	orr	w8, w9, w8
00000000001ffa78	strb	w8, [x0, #0x18]
00000000001ffa7c	tst	w8, #0xff
00000000001ffa80	b.eq	0x1ffaa4
00000000001ffa84	mov	x20, x19
00000000001ffa88	ldr	x1, [x20, #0x8]!
00000000001ffa8c	mov	x0, x19
00000000001ffa90	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000001ffa94	str	x20, [x19]
00000000001ffa98	str	xzr, [x19, #0x10]
00000000001ffa9c	str	xzr, [x20]
00000000001ffaa0	b	0x1ffafc
00000000001ffaa4	mov	x20, x1
00000000001ffaa8	ldr	x21, [x20], #0x8
00000000001ffaac	cmp	x21, x20
00000000001ffab0	b.eq	0x1ffafc
00000000001ffab4	add	x1, x21, #0x1c
00000000001ffab8	mov	x0, x19
00000000001ffabc	mov	x2, x1
00000000001ffac0	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
00000000001ffac4	ldr	x9, [x21, #0x8]
00000000001ffac8	cbz	x9, 0x1ffadc
00000000001ffacc	mov	x8, x9
00000000001ffad0	ldr	x9, [x9]
00000000001ffad4	cbnz	x9, 0x1ffacc
00000000001ffad8	b	0x1ffaf0
00000000001ffadc	ldr	x8, [x21, #0x10]
00000000001ffae0	ldr	x9, [x8]
00000000001ffae4	cmp	x9, x21
00000000001ffae8	mov	x21, x8
00000000001ffaec	b.ne	0x1ffadc
00000000001ffaf0	mov	x21, x8
00000000001ffaf4	cmp	x8, x20
00000000001ffaf8	b.ne	0x1ffab4
00000000001ffafc	ldp	x29, x30, [sp, #0x20]
00000000001ffb00	ldp	x20, x19, [sp, #0x10]
00000000001ffb04	ldp	x22, x21, [sp], #0x30
00000000001ffb08	ret
```

### `SubIndex::SubIndex(int)`

- **符号原名**：`__ZN8SubIndexC2Ei`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
00000000001b07d0	sub	sp, sp, #0x30
00000000001b07d4	stp	x20, x19, [sp, #0x10]
00000000001b07d8	stp	x29, x30, [sp, #0x20]
00000000001b07dc	add	x29, sp, #0x20
00000000001b07e0	mov	x19, x0
00000000001b07e4	str	w1, [sp, #0xc]
00000000001b07e8	mov	x20, x0
00000000001b07ec	str	xzr, [x20, #0x8]!
00000000001b07f0	str	xzr, [x0, #0x10]
00000000001b07f4	str	x20, [x0]
00000000001b07f8	cmn	w1, #0x1
00000000001b07fc	b.eq	0x1b0818
00000000001b0800	strb	wzr, [x19, #0x18]
00000000001b0804	add	x1, sp, #0xc
00000000001b0808	add	x2, sp, #0xc
00000000001b080c	mov	x0, x19
00000000001b0810	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
00000000001b0814	b	0x1b0834
00000000001b0818	mov	w8, #0x1
00000000001b081c	strb	w8, [x19, #0x18]
00000000001b0820	mov	x0, x19
00000000001b0824	mov	x1, #0x0
00000000001b0828	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000001b082c	stp	xzr, xzr, [x19, #0x8]
00000000001b0830	str	x20, [x19]
00000000001b0834	mov	x0, x19
00000000001b0838	ldp	x29, x30, [sp, #0x20]
00000000001b083c	ldp	x20, x19, [sp, #0x10]
00000000001b0840	add	sp, sp, #0x30
00000000001b0844	ret
00000000001b0848	mov	x20, x0
00000000001b084c	ldr	x1, [x19, #0x8]
00000000001b0850	mov	x0, x19
00000000001b0854	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000001b0858	mov	x0, x20
00000000001b085c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SubIndex::operator=(int)`

- **符号原名**：`__ZN8SubIndexaSEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：30 行

```asm
00000000001ff9e0	sub	sp, sp, #0x40
00000000001ff9e4	stp	x22, x21, [sp, #0x10]
00000000001ff9e8	stp	x20, x19, [sp, #0x20]
00000000001ff9ec	stp	x29, x30, [sp, #0x30]
00000000001ff9f0	add	x29, sp, #0x30
00000000001ff9f4	mov	x20, x1
00000000001ff9f8	mov	x19, x0
00000000001ff9fc	str	w1, [sp, #0xc]
00000000001ffa00	mov	x21, x0
00000000001ffa04	ldr	x1, [x21, #0x8]!
00000000001ffa08	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000001ffa0c	str	x21, [x19]
00000000001ffa10	str	xzr, [x19, #0x10]
00000000001ffa14	str	xzr, [x21]
00000000001ffa18	strb	wzr, [x19, #0x18]
00000000001ffa1c	cmn	w20, #0x1
00000000001ffa20	b.eq	0x1ffa38
00000000001ffa24	add	x1, sp, #0xc
00000000001ffa28	add	x2, sp, #0xc
00000000001ffa2c	mov	x0, x19
00000000001ffa30	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
00000000001ffa34	b	0x1ffa40
00000000001ffa38	mov	w8, #0x1
00000000001ffa3c	strb	w8, [x19, #0x18]
00000000001ffa40	mov	x0, x19
00000000001ffa44	ldp	x29, x30, [sp, #0x30]
00000000001ffa48	ldp	x20, x19, [sp, #0x20]
00000000001ffa4c	ldp	x22, x21, [sp, #0x10]
00000000001ffa50	add	sp, sp, #0x40
00000000001ffa54	ret
```

### `SubIndex::SubIndex(SubIndex const&)`

- **符号原名**：`__ZN8SubIndexC2ERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
00000000002057f8	stp	x20, x19, [sp, #-0x20]!
00000000002057fc	stp	x29, x30, [sp, #0x10]
0000000000205800	add	x29, sp, #0x10
0000000000205804	mov	x20, x1
0000000000205808	mov	x19, x0
000000000020580c	str	xzr, [x0, #0x10]
0000000000205810	mov	x8, x0
0000000000205814	str	xzr, [x8, #0x8]!
0000000000205818	str	x8, [x0]
000000000020581c	cmp	x0, x1
0000000000205820	b.eq	0x205834
0000000000205824	mov	x2, x20
0000000000205828	ldr	x1, [x2], #0x8
000000000020582c	mov	x0, x19
0000000000205830	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE14__assign_multiINS_21__tree_const_iteratorIiPNS_11__tree_nodeIiPvEElEEEEvT_SD_
0000000000205834	ldrb	w8, [x20, #0x18]
0000000000205838	strb	w8, [x19, #0x18]
000000000020583c	mov	x0, x19
0000000000205840	ldp	x29, x30, [sp, #0x10]
0000000000205844	ldp	x20, x19, [sp], #0x20
0000000000205848	ret
000000000020584c	mov	x20, x0
0000000000205850	ldr	x1, [x19, #0x8]
0000000000205854	mov	x0, x19
0000000000205858	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
000000000020585c	mov	x0, x20
0000000000205860	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SubIndex::operator=(SubIndex const&)`

- **符号原名**：`__ZN8SubIndexaSERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：26 行

```asm
00000000001ff978	stp	x22, x21, [sp, #-0x30]!
00000000001ff97c	stp	x20, x19, [sp, #0x10]
00000000001ff980	stp	x29, x30, [sp, #0x20]
00000000001ff984	add	x29, sp, #0x20
00000000001ff988	mov	x20, x1
00000000001ff98c	mov	x19, x0
00000000001ff990	mov	x21, x0
00000000001ff994	ldr	x1, [x21, #0x8]!
00000000001ff998	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000001ff99c	str	x21, [x19]
00000000001ff9a0	str	xzr, [x19, #0x10]
00000000001ff9a4	str	xzr, [x21]
00000000001ff9a8	strb	wzr, [x19, #0x18]
00000000001ff9ac	ldrb	w8, [x20, #0x18]
00000000001ff9b0	strb	w8, [x19, #0x18]
00000000001ff9b4	cmp	x19, x20
00000000001ff9b8	b.eq	0x1ff9cc
00000000001ff9bc	ldr	x1, [x20], #0x8
00000000001ff9c0	mov	x0, x19
00000000001ff9c4	mov	x2, x20
00000000001ff9c8	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE14__assign_multiINS_21__tree_const_iteratorIiPNS_11__tree_nodeIiPvEElEEEEvT_SD_
00000000001ff9cc	mov	x0, x19
00000000001ff9d0	ldp	x29, x30, [sp, #0x20]
00000000001ff9d4	ldp	x20, x19, [sp, #0x10]
00000000001ff9d8	ldp	x22, x21, [sp], #0x30
00000000001ff9dc	ret
```

### `SubIndex::Insert(int)`

- **符号原名**：`__ZN8SubIndex6InsertEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：26 行

```asm
00000000001ffbfc	sub	sp, sp, #0x30
00000000001ffc00	stp	x20, x19, [sp, #0x10]
00000000001ffc04	stp	x29, x30, [sp, #0x20]
00000000001ffc08	add	x29, sp, #0x20
00000000001ffc0c	mov	x19, x0
00000000001ffc10	str	w1, [sp, #0xc]
00000000001ffc14	cmn	w1, #0x1
00000000001ffc18	b.eq	0x1ffc30
00000000001ffc1c	add	x1, sp, #0xc
00000000001ffc20	add	x2, sp, #0xc
00000000001ffc24	mov	x0, x19
00000000001ffc28	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
00000000001ffc2c	b	0x1ffc54
00000000001ffc30	mov	x20, x19
00000000001ffc34	ldr	x1, [x20, #0x8]!
00000000001ffc38	mov	x0, x19
00000000001ffc3c	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000001ffc40	str	x20, [x19]
00000000001ffc44	str	xzr, [x19, #0x10]
00000000001ffc48	str	xzr, [x20]
00000000001ffc4c	mov	w8, #0x1
00000000001ffc50	strb	w8, [x19, #0x18]
00000000001ffc54	ldp	x29, x30, [sp, #0x20]
00000000001ffc58	ldp	x20, x19, [sp, #0x10]
00000000001ffc5c	add	sp, sp, #0x30
00000000001ffc60	ret
```

