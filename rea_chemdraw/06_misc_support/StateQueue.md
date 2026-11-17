# 类反汇编规范：`StateQueue`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `StateQueue::AddIfRoom(int, State*)` | 76 | Complex |
| `StateQueue::PopWorst()` | 24 | Medium |
| `StateQueue::~StateQueue()` | 19 | Medium |
| `StateQueue::Delete(std::__1::__map_iterator<std::__1::__tree_iterator<std::__1::__value_type<int, State*>, std::__1::__tree_node<std::__1::__value_type<int, State*>, void*>*, long>>)` | 32 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `StateQueue::AddIfRoom(int, State*)`

- **符号原名**：`__ZN10StateQueue9AddIfRoomEiP5State`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：76 行

```asm
000000000069ec54	sub	sp, sp, #0x40
000000000069ec58	stp	x22, x21, [sp, #0x10]
000000000069ec5c	stp	x20, x19, [sp, #0x20]
000000000069ec60	stp	x29, x30, [sp, #0x30]
000000000069ec64	add	x29, sp, #0x30
000000000069ec68	mov	x19, x2
000000000069ec6c	mov	x21, x1
000000000069ec70	mov	x20, x0
000000000069ec74	ldr	x8, [x0, #0x10]
000000000069ec78	cmp	x8, #0x14
000000000069ec7c	b.lo	0x69ed0c
000000000069ec80	mov	x9, x20
000000000069ec84	ldr	x10, [x9, #0x8]!
000000000069ec88	cbz	x10, 0x69ec9c
000000000069ec8c	mov	x8, x10
000000000069ec90	ldr	x10, [x10, #0x8]
000000000069ec94	cbnz	x10, 0x69ec8c
000000000069ec98	b	0x69ecb0
000000000069ec9c	ldr	x8, [x9, #0x10]
000000000069eca0	ldr	x10, [x8]
000000000069eca4	cmp	x10, x9
000000000069eca8	mov	x9, x8
000000000069ecac	b.eq	0x69ec9c
000000000069ecb0	ldr	w8, [x8, #0x20]
000000000069ecb4	cmp	w8, w21
000000000069ecb8	b.le	0x69ed28
000000000069ecbc	mov	x0, x20
000000000069ecc0	bl	__ZN10StateQueue8PopWorstEv
000000000069ecc4	cbz	x0, 0x69ed0c
000000000069ecc8	mov	x22, x0
000000000069eccc	ldr	x0, [x0, #0x1d8]
000000000069ecd0	cbz	x0, 0x69ecdc
000000000069ecd4	str	x0, [x22, #0x1e0]
000000000069ecd8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000069ecdc	add	x0, x22, #0x178
000000000069ece0	bl	__ZN5ccSetD1Ev
000000000069ece4	add	x0, x22, #0x120
000000000069ece8	bl	__ZN5ccSetD1Ev
000000000069ecec	add	x0, x22, #0xc8
000000000069ecf0	bl	__ZN5ccSetD1Ev
000000000069ecf4	add	x0, x22, #0x70
000000000069ecf8	bl	__ZN5ccSetD1Ev
000000000069ecfc	add	x0, x22, #0x18
000000000069ed00	bl	__ZN5ccSetD1Ev
000000000069ed04	mov	x0, x22
000000000069ed08	bl	0x889280 ; symbol stub for: __ZdlPv
000000000069ed0c	str	w21, [sp]
000000000069ed10	str	x19, [sp, #0x8]
000000000069ed14	mov	x1, sp
000000000069ed18	mov	x0, x20
000000000069ed1c	bl	__ZNSt3__16__treeINS_12__value_typeIiP5StateEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE15__emplace_multiIJNS_4pairIKiS3_EEEEENS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEDpOT_
000000000069ed20	mov	w0, #0x1
000000000069ed24	b	0x69ed70
000000000069ed28	cbz	x19, 0x69ed6c
000000000069ed2c	ldr	x0, [x19, #0x1d8]
000000000069ed30	cbz	x0, 0x69ed3c
000000000069ed34	str	x0, [x19, #0x1e0]
000000000069ed38	bl	0x889280 ; symbol stub for: __ZdlPv
000000000069ed3c	add	x0, x19, #0x178
000000000069ed40	bl	__ZN5ccSetD1Ev
000000000069ed44	add	x0, x19, #0x120
000000000069ed48	bl	__ZN5ccSetD1Ev
000000000069ed4c	add	x0, x19, #0xc8
000000000069ed50	bl	__ZN5ccSetD1Ev
000000000069ed54	add	x0, x19, #0x70
000000000069ed58	bl	__ZN5ccSetD1Ev
000000000069ed5c	add	x0, x19, #0x18
000000000069ed60	bl	__ZN5ccSetD1Ev
000000000069ed64	mov	x0, x19
000000000069ed68	bl	0x889280 ; symbol stub for: __ZdlPv
000000000069ed6c	mov	w0, #0x0
000000000069ed70	ldp	x29, x30, [sp, #0x30]
000000000069ed74	ldp	x20, x19, [sp, #0x20]
000000000069ed78	ldp	x22, x21, [sp, #0x10]
000000000069ed7c	add	sp, sp, #0x40
000000000069ed80	ret
```

### `StateQueue::Delete(std::__1::__map_iterator<std::__1::__tree_iterator<std::__1::__value_type<int, State*>, std::__1::__tree_node<std::__1::__value_type<int, State*>, void*>*, long>>)`

- **符号原名**：`__ZN10StateQueue6DeleteENSt3__114__map_iteratorINS0_15__tree_iteratorINS0_12__value_typeIiP5StateEEPNS0_11__tree_nodeIS6_PvEElEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
00000000006a5ae4	stp	x22, x21, [sp, #-0x30]!
00000000006a5ae8	stp	x20, x19, [sp, #0x10]
00000000006a5aec	stp	x29, x30, [sp, #0x20]
00000000006a5af0	add	x29, sp, #0x20
00000000006a5af4	mov	x19, x1
00000000006a5af8	mov	x20, x0
00000000006a5afc	ldr	x21, [x1, #0x28]
00000000006a5b00	cbz	x21, 0x6a5b44
00000000006a5b04	ldr	x0, [x21, #0x1d8]
00000000006a5b08	cbz	x0, 0x6a5b14
00000000006a5b0c	str	x0, [x21, #0x1e0]
00000000006a5b10	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006a5b14	add	x0, x21, #0x178
00000000006a5b18	bl	__ZN5ccSetD1Ev
00000000006a5b1c	add	x0, x21, #0x120
00000000006a5b20	bl	__ZN5ccSetD1Ev
00000000006a5b24	add	x0, x21, #0xc8
00000000006a5b28	bl	__ZN5ccSetD1Ev
00000000006a5b2c	add	x0, x21, #0x70
00000000006a5b30	bl	__ZN5ccSetD1Ev
00000000006a5b34	add	x0, x21, #0x18
00000000006a5b38	bl	__ZN5ccSetD1Ev
00000000006a5b3c	mov	x0, x21
00000000006a5b40	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006a5b44	mov	x0, x20
00000000006a5b48	mov	x1, x19
00000000006a5b4c	bl	__ZNSt3__16__treeINS_12__value_typeIiP5StateEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE21__remove_node_pointerEPNS_11__tree_nodeIS4_PvEE
00000000006a5b50	mov	x0, x19
00000000006a5b54	ldp	x29, x30, [sp, #0x20]
00000000006a5b58	ldp	x20, x19, [sp, #0x10]
00000000006a5b5c	ldp	x22, x21, [sp], #0x30
00000000006a5b60	b	0x889280 ; symbol stub for: __ZdlPv
```

### `StateQueue::PopWorst()`

- **符号原名**：`__ZN10StateQueue8PopWorstEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
000000000069eddc	stp	x20, x19, [sp, #-0x20]!
000000000069ede0	stp	x29, x30, [sp, #0x10]
000000000069ede4	add	x29, sp, #0x10
000000000069ede8	mov	x8, x0
000000000069edec	ldr	x9, [x8, #0x8]!
000000000069edf0	cbz	x9, 0x69ee04
000000000069edf4	mov	x19, x9
000000000069edf8	ldr	x9, [x9, #0x8]
000000000069edfc	cbnz	x9, 0x69edf4
000000000069ee00	b	0x69ee18
000000000069ee04	ldr	x19, [x8, #0x10]
000000000069ee08	ldr	x9, [x19]
000000000069ee0c	cmp	x9, x8
000000000069ee10	mov	x8, x19
000000000069ee14	b.eq	0x69ee04
000000000069ee18	ldr	x20, [x19, #0x28]
000000000069ee1c	mov	x1, x19
000000000069ee20	bl	__ZNSt3__16__treeINS_12__value_typeIiP5StateEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE21__remove_node_pointerEPNS_11__tree_nodeIS4_PvEE
000000000069ee24	mov	x0, x19
000000000069ee28	bl	0x889280 ; symbol stub for: __ZdlPv
000000000069ee2c	mov	x0, x20
000000000069ee30	ldp	x29, x30, [sp, #0x10]
000000000069ee34	ldp	x20, x19, [sp], #0x20
000000000069ee38	ret
```

### `StateQueue::~StateQueue()`

- **符号原名**：`__ZN10StateQueueD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
00000000006a5a58	stp	x20, x19, [sp, #-0x20]!
00000000006a5a5c	stp	x29, x30, [sp, #0x10]
00000000006a5a60	add	x29, sp, #0x10
00000000006a5a64	mov	x19, x0
00000000006a5a68	ldr	x8, [x0, #0x10]
00000000006a5a6c	cbz	x8, 0x6a5a84
00000000006a5a70	ldr	x1, [x19]
00000000006a5a74	mov	x0, x19
00000000006a5a78	bl	__ZN10StateQueue6DeleteENSt3__114__map_iteratorINS0_15__tree_iteratorINS0_12__value_typeIiP5StateEEPNS0_11__tree_nodeIS6_PvEElEEEE
00000000006a5a7c	ldr	x8, [x19, #0x10]
00000000006a5a80	cbnz	x8, 0x6a5a70
00000000006a5a84	ldr	x1, [x19, #0x8]
00000000006a5a88	mov	x0, x19
00000000006a5a8c	bl	__ZNSt3__16__treeINS_12__value_typeIiP5StateEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000006a5a90	mov	x0, x19
00000000006a5a94	ldp	x29, x30, [sp, #0x10]
00000000006a5a98	ldp	x20, x19, [sp], #0x20
00000000006a5a9c	ret
00000000006a5aa0	bl	___clang_call_terminate
```

