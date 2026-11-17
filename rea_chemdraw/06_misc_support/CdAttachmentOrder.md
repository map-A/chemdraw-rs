# 类反汇编规范：`CdAttachmentOrder`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CdAttachmentOrder::Rebuild(CDGroupLikeThing*) const` | 86 | Complex |
| `CdAttachmentOrder::GetOrder(CDAtom const*) const` | 37 | Complex |
| `CdAttachmentOrder::InvalidateRank(CDAtom*)` | 22 | Medium |
| `CdAttachmentOrder::~CdAttachmentOrder()` | 14 | Medium |
| `CdAttachmentOrder::~CdAttachmentOrder()` | 14 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CdAttachmentOrder::Rebuild(CDGroupLikeThing*) const`

- **符号原名**：`__ZNK17CdAttachmentOrder7RebuildEP16CDGroupLikeThing`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：86 行

```asm
0000000000166118	sub	sp, sp, #0x90
000000000016611c	stp	x26, x25, [sp, #0x40]
0000000000166120	stp	x24, x23, [sp, #0x50]
0000000000166124	stp	x22, x21, [sp, #0x60]
0000000000166128	stp	x20, x19, [sp, #0x70]
000000000016612c	stp	x29, x30, [sp, #0x80]
0000000000166130	add	x29, sp, #0x80
0000000000166134	cbz	x1, 0x166234
0000000000166138	mov	x19, x0
000000000016613c	ldrb	w8, [x0, #0x8]
0000000000166140	cbz	w8, 0x166234
0000000000166144	mov	x21, x1
0000000000166148	mov	x22, x19
000000000016614c	ldr	x1, [x22, #0x18]!
0000000000166150	sub	x20, x22, #0x8
0000000000166154	mov	x0, x20
0000000000166158	bl	__ZNSt3__16__treeINS_12__value_typeIPK8CDObjectsEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000016615c	stp	x22, xzr, [x22, #-0x8]
0000000000166160	str	xzr, [x22, #0x8]
0000000000166164	add	x8, sp, #0x20
0000000000166168	add	x24, x8, #0x8
000000000016616c	stp	xzr, xzr, [sp, #0x28]
0000000000166170	str	x24, [sp, #0x20]
0000000000166174	add	x1, sp, #0x20
0000000000166178	mov	x0, x21
000000000016617c	bl	__ZL27FindAttachmentPointsInGroupP16CDGroupLikeThingRNSt3__13setIP8CDObject6CDlessNS1_9allocatorIS4_EEEE
0000000000166180	ldr	x8, [sp, #0x30]
0000000000166184	cbz	x8, 0x166224
0000000000166188	ldr	x26, [sp, #0x20]
000000000016618c	cmp	x26, x24
0000000000166190	b.eq	0x166224
0000000000166194	mov	w25, #0x1
0000000000166198	adrp	x21, 1300 ; 0x67a000
000000000016619c	ldr	x21, [x21, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000001661a0	mov	x22, x26
00000000001661a4	ldr	x0, [x22, #0x20]!
00000000001661a8	ldr	x23, [x0, #0x70]
00000000001661ac	ldr	x8, [x0]
00000000001661b0	ldr	x9, [x8, #0x1d0]
00000000001661b4	mov	x8, sp
00000000001661b8	blr	x9
00000000001661bc	mov	x1, sp
00000000001661c0	mov	x0, x23
00000000001661c4	bl	__ZNK4Page11InvalWindowERKN2cs12RectTemplateIdEE
00000000001661c8	str	x22, [sp]
00000000001661cc	mov	x3, sp
00000000001661d0	add	x4, sp, #0x38
00000000001661d4	mov	x0, x20
00000000001661d8	mov	x1, x22
00000000001661dc	mov	x2, x21
00000000001661e0	bl	__ZNSt3__16__treeINS_12__value_typeIPK8CDObjectsEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000001661e4	strh	w25, [x0, #0x28]
00000000001661e8	ldr	x9, [x26, #0x8]
00000000001661ec	cbz	x9, 0x166200
00000000001661f0	mov	x8, x9
00000000001661f4	ldr	x9, [x9]
00000000001661f8	cbnz	x9, 0x1661f0
00000000001661fc	b	0x166214
0000000000166200	ldr	x8, [x26, #0x10]
0000000000166204	ldr	x9, [x8]
0000000000166208	cmp	x9, x26
000000000016620c	mov	x26, x8
0000000000166210	b.ne	0x166200
0000000000166214	add	w25, w25, #0x1
0000000000166218	mov	x26, x8
000000000016621c	cmp	x8, x24
0000000000166220	b.ne	0x1661a0
0000000000166224	strb	wzr, [x19, #0x8]
0000000000166228	ldr	x1, [sp, #0x28]
000000000016622c	add	x0, sp, #0x20
0000000000166230	bl	__ZNSt3__16__treeIP8CDObject6CDlessNS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000166234	ldp	x29, x30, [sp, #0x80]
0000000000166238	ldp	x20, x19, [sp, #0x70]
000000000016623c	ldp	x22, x21, [sp, #0x60]
0000000000166240	ldp	x24, x23, [sp, #0x50]
0000000000166244	ldp	x26, x25, [sp, #0x40]
0000000000166248	add	sp, sp, #0x90
000000000016624c	ret
0000000000166250	b	0x166258
0000000000166254	b	0x166258
0000000000166258	mov	x19, x0
000000000016625c	ldr	x1, [sp, #0x28]
0000000000166260	add	x0, sp, #0x20
0000000000166264	bl	__ZNSt3__16__treeIP8CDObject6CDlessNS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000166268	mov	x0, x19
000000000016626c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdAttachmentOrder::GetOrder(CDAtom const*) const`

- **符号原名**：`__ZNK17CdAttachmentOrder8GetOrderEPK6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
0000000000166380	stp	x20, x19, [sp, #-0x20]!
0000000000166384	stp	x29, x30, [sp, #0x10]
0000000000166388	add	x29, sp, #0x10
000000000016638c	mov	x19, x1
0000000000166390	mov	x20, x0
0000000000166394	ldrb	w8, [x0, #0x8]
0000000000166398	cbz	w8, 0x1663bc
000000000016639c	ldr	x8, [x19]
00000000001663a0	ldr	x8, [x8, #0x38]
00000000001663a4	mov	x0, x19
00000000001663a8	mov	w1, #0x1
00000000001663ac	blr	x8
00000000001663b0	mov	x1, x0
00000000001663b4	mov	x0, x20
00000000001663b8	bl	__ZNK17CdAttachmentOrder7RebuildEP16CDGroupLikeThing
00000000001663bc	ldr	x9, [x20, #0x18]!
00000000001663c0	cbz	x9, 0x1663f8
00000000001663c4	mov	x8, x20
00000000001663c8	ldr	x10, [x9, #0x20]
00000000001663cc	add	x11, x9, #0x8
00000000001663d0	cmp	x10, x19
00000000001663d4	csel	x10, x11, x9, lo
00000000001663d8	csel	x8, x8, x9, lo
00000000001663dc	ldr	x9, [x10]
00000000001663e0	cbnz	x9, 0x1663c8
00000000001663e4	cmp	x8, x20
00000000001663e8	b.eq	0x1663f8
00000000001663ec	ldr	x9, [x8, #0x20]
00000000001663f0	cmp	x9, x19
00000000001663f4	b.ls	0x166400
00000000001663f8	mov	w8, #0xffff
00000000001663fc	b	0x166404
0000000000166400	ldrh	w8, [x8, #0x28]
0000000000166404	sxth	w0, w8
0000000000166408	ldp	x29, x30, [sp, #0x10]
000000000016640c	ldp	x20, x19, [sp], #0x20
0000000000166410	ret
```

### `CdAttachmentOrder::InvalidateRank(CDAtom*)`

- **符号原名**：`__ZN17CdAttachmentOrder14InvalidateRankEP6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
0000000000166414	stp	x20, x19, [sp, #-0x20]!
0000000000166418	stp	x29, x30, [sp, #0x10]
000000000016641c	add	x29, sp, #0x10
0000000000166420	cbz	x1, 0x166460
0000000000166424	ldr	w8, [x1, #0xf0]
0000000000166428	cmp	w8, #0x10
000000000016642c	b.ne	0x166460
0000000000166430	ldr	w8, [x1, #0x138]
0000000000166434	cmp	w8, #0x4
0000000000166438	ccmp	w8, #0x3, #0x4, ls
000000000016643c	b.eq	0x166460
0000000000166440	mov	x19, x0
0000000000166444	ldr	x1, [x19, #0x18]!
0000000000166448	sub	x0, x19, #0x8
000000000016644c	bl	__ZNSt3__16__treeINS_12__value_typeIPK8CDObjectsEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
0000000000166450	stp	x19, xzr, [x19, #-0x8]
0000000000166454	str	xzr, [x19, #0x8]
0000000000166458	mov	w8, #0x1
000000000016645c	sturb	w8, [x19, #-0x10]
0000000000166460	ldp	x29, x30, [sp, #0x10]
0000000000166464	ldp	x20, x19, [sp], #0x20
0000000000166468	ret
```

### `CdAttachmentOrder::~CdAttachmentOrder()`

- **符号原名**：`__ZN17CdAttachmentOrderD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
00000000003b7004	stp	x20, x19, [sp, #-0x20]!
00000000003b7008	stp	x29, x30, [sp, #0x10]
00000000003b700c	add	x29, sp, #0x10
00000000003b7010	mov	x19, x0
00000000003b7014	adrp	x8, 748 ; 0x6a3000
00000000003b7018	add	x8, x8, #0xc90
00000000003b701c	add	x8, x8, #0x10
00000000003b7020	str	x8, [x0], #0x10
00000000003b7024	ldr	x1, [x19, #0x18]
00000000003b7028	bl	__ZNSt3__16__treeINS_12__value_typeIPK8CDObjectsEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
00000000003b702c	mov	x0, x19
00000000003b7030	ldp	x29, x30, [sp, #0x10]
00000000003b7034	ldp	x20, x19, [sp], #0x20
00000000003b7038	ret
```

### `CdAttachmentOrder::~CdAttachmentOrder()`

- **符号原名**：`__ZN17CdAttachmentOrderD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
00000000003b8d10	stp	x20, x19, [sp, #-0x20]!
00000000003b8d14	stp	x29, x30, [sp, #0x10]
00000000003b8d18	add	x29, sp, #0x10
00000000003b8d1c	mov	x19, x0
00000000003b8d20	adrp	x8, 747 ; 0x6a3000
00000000003b8d24	add	x8, x8, #0xc90
00000000003b8d28	add	x8, x8, #0x10
00000000003b8d2c	str	x8, [x0], #0x10
00000000003b8d30	ldr	x1, [x19, #0x18]
00000000003b8d34	bl	__ZNSt3__16__treeINS_12__value_typeIPK8CDObjectsEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
00000000003b8d38	mov	x0, x19
00000000003b8d3c	ldp	x29, x30, [sp, #0x10]
00000000003b8d40	ldp	x20, x19, [sp], #0x20
00000000003b8d44	b	0x5759a4 ; symbol stub for: __ZdlPv
```

