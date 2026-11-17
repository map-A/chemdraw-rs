# 类反汇编规范：`ObjectJoinHandler`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ObjectJoinHandler::ObjectJoinHandler(CdSelection const&, CdSelection const&)` | 2 | Trivial/Inline |
| `ObjectJoinHandler::ObjectJoinHandler(CdSelection const&, CdSelection const&)` | 2 | Trivial/Inline |
| `ObjectJoinHandler::JoinAtoms()` | 206 | Complex |
| `ObjectJoinHandler::JoinLassoedStructures()` | 858 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ObjectJoinHandler::JoinLassoedStructures()`

- **符号原名**：`__ZN17ObjectJoinHandler21JoinLassoedStructuresEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：858 行

```asm
00000000000ef060	stp	d11, d10, [sp, #-0x80]!
00000000000ef064	stp	d9, d8, [sp, #0x10]
00000000000ef068	stp	x28, x27, [sp, #0x20]
00000000000ef06c	stp	x26, x25, [sp, #0x30]
00000000000ef070	stp	x24, x23, [sp, #0x40]
00000000000ef074	stp	x22, x21, [sp, #0x50]
00000000000ef078	stp	x20, x19, [sp, #0x60]
00000000000ef07c	stp	x29, x30, [sp, #0x70]
00000000000ef080	add	x29, sp, #0x70
00000000000ef084	sub	sp, sp, #0x230
00000000000ef088	mov	x20, x0
00000000000ef08c	ldr	x19, [x0]
00000000000ef090	ldr	x8, [x19]
00000000000ef094	ldr	x8, [x8, #0xe8]
00000000000ef098	mov	x0, x19
00000000000ef09c	blr	x8
00000000000ef0a0	ldr	x8, [x19, #0x20]
00000000000ef0a4	ldr	x8, [x8, #0x10]
00000000000ef0a8	cbz	x8, 0xef9c8
00000000000ef0ac	ldr	x19, [x20, #0x8]
00000000000ef0b0	ldr	x8, [x19]
00000000000ef0b4	ldr	x8, [x8, #0xe8]
00000000000ef0b8	mov	x0, x19
00000000000ef0bc	blr	x8
00000000000ef0c0	ldr	x8, [x19, #0x20]
00000000000ef0c4	ldr	x8, [x8, #0x10]
00000000000ef0c8	cbz	x8, 0xef9c8
00000000000ef0cc	sub	x8, x29, #0xb0
00000000000ef0d0	add	x28, x8, #0x8
00000000000ef0d4	stp	xzr, xzr, [x29, #-0xa8]
00000000000ef0d8	stp	xzr, x28, [x29, #-0xb8]
00000000000ef0dc	sub	x8, x29, #0xc8
00000000000ef0e0	add	x8, x8, #0x8
00000000000ef0e4	stp	x8, xzr, [x29, #-0xc8]
00000000000ef0e8	str	x8, [sp]
00000000000ef0ec	stp	xzr, xzr, [x29, #-0xe0]
00000000000ef0f0	stur	xzr, [x29, #-0xd0]
00000000000ef0f4	movi.2d	v0, #0000000000000000
00000000000ef0f8	stp	q0, q0, [x29, #-0x100]
00000000000ef0fc	add	x8, sp, #0x188
00000000000ef100	add	x8, x8, #0x8
00000000000ef104	stp	xzr, xzr, [sp, #0x190]
00000000000ef108	str	x8, [sp, #0x8]
00000000000ef10c	str	x8, [sp, #0x188]
00000000000ef110	ldr	x0, [x20]
00000000000ef114	ldr	x8, [x0]
00000000000ef118	ldr	x8, [x8, #0x98]
00000000000ef11c	blr	x8
00000000000ef120	str	x0, [sp, #0x28]
00000000000ef124	adrp	x9, 1565 ; 0x70c000
00000000000ef128	add	x9, x9, #0x768
00000000000ef12c	ldrh	w8, [x9]
00000000000ef130	add	w8, w8, #0x1
00000000000ef134	strh	w8, [x9]
00000000000ef138	ldr	x21, [x20]
00000000000ef13c	ldr	x8, [x21]
00000000000ef140	ldr	x8, [x8, #0xe8]
00000000000ef144	mov	x0, x21
00000000000ef148	blr	x8
00000000000ef14c	ldr	x1, [x21, #0x20]
00000000000ef150	add	x0, sp, #0x170
00000000000ef154	bl	__ZNSt3__13setIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000000ef158	add	x8, sp, #0x158
00000000000ef15c	add	x19, x8, #0x8
00000000000ef160	stp	xzr, xzr, [sp, #0x160]
00000000000ef164	str	x19, [sp, #0x158]
00000000000ef168	ldr	x21, [x20]
00000000000ef16c	ldr	x8, [x21]
00000000000ef170	ldr	x8, [x8, #0xf0]
00000000000ef174	mov	x0, x21
00000000000ef178	blr	x8
00000000000ef17c	ldr	x0, [x21, #0x28]
00000000000ef180	add	x1, sp, #0x158
00000000000ef184	bl	__Z22AtomsAdjacentToBondSetPK11CDObjectSetI6CDBondEPS_I6CDAtomE
00000000000ef188	ldr	x21, [sp, #0x158]
00000000000ef18c	cmp	x21, x19
00000000000ef190	b.eq	0xef1f0
00000000000ef194	ldr	x8, [x21, #0x20]
00000000000ef198	ldr	w9, [x8, #0xf0]
00000000000ef19c	cmp	w9, #0x1
00000000000ef1a0	b.ne	0xef1b8
00000000000ef1a4	str	x8, [sp, #0x90]
00000000000ef1a8	add	x0, sp, #0x170
00000000000ef1ac	add	x1, sp, #0x90
00000000000ef1b0	add	x2, sp, #0x90
00000000000ef1b4	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000ef1b8	ldr	x9, [x21, #0x8]
00000000000ef1bc	cbz	x9, 0xef1d0
00000000000ef1c0	mov	x8, x9
00000000000ef1c4	ldr	x9, [x9]
00000000000ef1c8	cbnz	x9, 0xef1c0
00000000000ef1cc	b	0xef1e4
00000000000ef1d0	ldr	x8, [x21, #0x10]
00000000000ef1d4	ldr	x9, [x8]
00000000000ef1d8	cmp	x9, x21
00000000000ef1dc	mov	x21, x8
00000000000ef1e0	b.ne	0xef1d0
00000000000ef1e4	mov	x21, x8
00000000000ef1e8	cmp	x8, x19
00000000000ef1ec	b.ne	0xef194
00000000000ef1f0	ldr	x21, [x20, #0x8]
00000000000ef1f4	ldr	x8, [x21]
00000000000ef1f8	ldr	x8, [x8, #0xe8]
00000000000ef1fc	mov	x0, x21
00000000000ef200	blr	x8
00000000000ef204	ldr	x1, [x21, #0x20]
00000000000ef208	add	x0, sp, #0x140
00000000000ef20c	bl	__ZNSt3__13setIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000000ef210	add	x8, sp, #0x128
00000000000ef214	add	x19, x8, #0x8
00000000000ef218	stp	xzr, xzr, [sp, #0x130]
00000000000ef21c	str	x19, [sp, #0x128]
00000000000ef220	ldr	x20, [x20, #0x8]
00000000000ef224	ldr	x8, [x20]
00000000000ef228	ldr	x8, [x8, #0xf0]
00000000000ef22c	mov	x0, x20
00000000000ef230	blr	x8
00000000000ef234	ldr	x0, [x20, #0x28]
00000000000ef238	add	x1, sp, #0x128
00000000000ef23c	bl	__Z22AtomsAdjacentToBondSetPK11CDObjectSetI6CDBondEPS_I6CDAtomE
00000000000ef240	ldr	x20, [sp, #0x128]
00000000000ef244	cmp	x20, x19
00000000000ef248	b.eq	0xef2a8
00000000000ef24c	ldr	x8, [x20, #0x20]
00000000000ef250	ldr	w9, [x8, #0xf0]
00000000000ef254	cmp	w9, #0x1
00000000000ef258	b.ne	0xef270
00000000000ef25c	str	x8, [sp, #0x90]
00000000000ef260	add	x0, sp, #0x140
00000000000ef264	add	x1, sp, #0x90
00000000000ef268	add	x2, sp, #0x90
00000000000ef26c	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000ef270	ldr	x9, [x20, #0x8]
00000000000ef274	cbz	x9, 0xef288
00000000000ef278	mov	x8, x9
00000000000ef27c	ldr	x9, [x9]
00000000000ef280	cbnz	x9, 0xef278
00000000000ef284	b	0xef29c
00000000000ef288	ldr	x8, [x20, #0x10]
00000000000ef28c	ldr	x9, [x8]
00000000000ef290	cmp	x9, x20
00000000000ef294	mov	x20, x8
00000000000ef298	b.ne	0xef288
00000000000ef29c	mov	x20, x8
00000000000ef2a0	cmp	x8, x19
00000000000ef2a4	b.ne	0xef24c
00000000000ef2a8	add	x0, sp, #0x110
00000000000ef2ac	add	x1, sp, #0x170
00000000000ef2b0	bl	__ZNSt3__13setIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000000ef2b4	ldr	x8, [sp, #0x120]
00000000000ef2b8	cbz	x8, 0xef314
00000000000ef2bc	add	x8, sp, #0x90
00000000000ef2c0	add	x19, x8, #0x8
00000000000ef2c4	stp	xzr, xzr, [x19]
00000000000ef2c8	str	x19, [sp, #0x90]
00000000000ef2cc	ldr	x8, [sp, #0x110]
00000000000ef2d0	ldr	x0, [x8, #0x20]
00000000000ef2d4	add	x1, sp, #0x90
00000000000ef2d8	mov	x2, #0x0
00000000000ef2dc	mov	x3, #0x0
00000000000ef2e0	mov	w4, #0x0
00000000000ef2e4	bl	__ZNK6CDAtom23GetAtomsInSameStructureEP11CDObjectSetIS_ES2_PS0_I6CDBondEb
00000000000ef2e8	sub	x0, x29, #0xe0
00000000000ef2ec	add	x1, sp, #0x90
00000000000ef2f0	bl	__ZNSt3__16vectorI11CDObjectSetI6CDAtomENS_9allocatorIS3_EEE9push_backB8ue170006ERKS3_
00000000000ef2f4	add	x0, sp, #0x110
00000000000ef2f8	add	x1, sp, #0x90
00000000000ef2fc	bl	__ZN5CDSetI6CDAtom16CDInstanceIDLessIS0_EE8SubtractERKS3_
00000000000ef300	ldr	x1, [sp, #0x98]
00000000000ef304	add	x0, sp, #0x90
00000000000ef308	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000ef30c	ldr	x8, [sp, #0x120]
00000000000ef310	cbnz	x8, 0xef2c4
00000000000ef314	ldp	x9, x8, [x29, #-0xe0]
00000000000ef318	cmp	x8, x9
00000000000ef31c	b.eq	0xef9d0
00000000000ef320	mov	x20, #0x0
00000000000ef324	str	wzr, [sp, #0x3c]
00000000000ef328	add	x8, sp, #0xf8
00000000000ef32c	add	x8, x8, #0x8
00000000000ef330	str	x8, [sp, #0x30]
00000000000ef334	add	x8, sp, #0xe0
00000000000ef338	add	x19, x8, #0x8
00000000000ef33c	add	x8, sp, #0xc0
00000000000ef340	add	x26, x8, #0x8
00000000000ef344	add	x8, sp, #0x90
00000000000ef348	add	x9, x8, #0x8
00000000000ef34c	add	x8, x8, #0x20
00000000000ef350	stp	x8, x9, [sp, #0x18]
00000000000ef354	add	x0, sp, #0xf8
00000000000ef358	add	x1, sp, #0x170
00000000000ef35c	bl	__ZNSt3__13setIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000000ef360	ldur	x8, [x29, #-0xe0]
00000000000ef364	mov	w9, #0x18
00000000000ef368	madd	x1, x20, x9, x8
00000000000ef36c	add	x0, sp, #0xf8
00000000000ef370	bl	__ZN5CDSetI6CDAtom16CDInstanceIDLessIS0_EE12IntersectionERKS3_
00000000000ef374	str	x20, [sp, #0x10]
00000000000ef378	ldr	x20, [sp, #0xf8]
00000000000ef37c	ldr	x8, [sp, #0x30]
00000000000ef380	cmp	x20, x8
00000000000ef384	b.eq	0xef990
00000000000ef388	ldr	x21, [x20, #0x20]
00000000000ef38c	add	x0, sp, #0xe0
00000000000ef390	add	x1, sp, #0x140
00000000000ef394	bl	__ZNSt3__13setIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000000ef398	ldr	x27, [sp, #0xe0]
00000000000ef39c	cmp	x27, x19
00000000000ef3a0	b.eq	0xef948
00000000000ef3a4	ldr	x22, [x27, #0x20]
00000000000ef3a8	cmp	x21, x22
00000000000ef3ac	b.eq	0xef3fc
00000000000ef3b0	ldr	x8, [x21]
00000000000ef3b4	ldr	x9, [x8, #0x1f8]
00000000000ef3b8	add	x8, sp, #0x90
00000000000ef3bc	mov	x0, x21
00000000000ef3c0	blr	x9
00000000000ef3c4	ldr	x8, [x22]
00000000000ef3c8	ldr	x9, [x8, #0x1f8]
00000000000ef3cc	sub	x8, x29, #0x98
00000000000ef3d0	mov	x0, x22
00000000000ef3d4	blr	x9
00000000000ef3d8	mov	x0, x21
00000000000ef3dc	bl	__ZNK8CDObject18GetInternToleranceEv
00000000000ef3e0	ldr	d1, [sp, #0x90]
00000000000ef3e4	ldur	d2, [x29, #-0x98]
00000000000ef3e8	fsub	d2, d1, d2
00000000000ef3ec	fcmp	d2, d0
00000000000ef3f0	fneg	d1, d0
00000000000ef3f4	fccmp	d2, d1, #0x4, mi
00000000000ef3f8	b.gt	0xef438
00000000000ef3fc	ldr	x9, [x27, #0x8]
00000000000ef400	cbz	x9, 0xef414
00000000000ef404	mov	x8, x9
00000000000ef408	ldr	x9, [x9]
00000000000ef40c	cbnz	x9, 0xef404
00000000000ef410	b	0xef428
00000000000ef414	ldr	x8, [x27, #0x10]
00000000000ef418	ldr	x9, [x8]
00000000000ef41c	cmp	x9, x27
00000000000ef420	mov	x27, x8
00000000000ef424	b.ne	0xef414
00000000000ef428	mov	x27, x8
00000000000ef42c	cmp	x8, x19
00000000000ef430	b.ne	0xef3a4
00000000000ef434	b	0xef948
00000000000ef438	ldr	d2, [sp, #0x98]
00000000000ef43c	ldur	d3, [x29, #-0x90]
00000000000ef440	fsub	d2, d2, d3
00000000000ef444	fcmp	d2, d0
; ... (truncated 608 instructions)
```

### `ObjectJoinHandler::JoinAtoms()`

- **符号原名**：`__ZN17ObjectJoinHandler9JoinAtomsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：206 行

```asm
00000000000eed28	stp	x28, x27, [sp, #-0x60]!
00000000000eed2c	stp	x26, x25, [sp, #0x10]
00000000000eed30	stp	x24, x23, [sp, #0x20]
00000000000eed34	stp	x22, x21, [sp, #0x30]
00000000000eed38	stp	x20, x19, [sp, #0x40]
00000000000eed3c	stp	x29, x30, [sp, #0x50]
00000000000eed40	add	x29, sp, #0x50
00000000000eed44	sub	sp, sp, #0x320
00000000000eed48	mov	x19, x0
00000000000eed4c	ldr	x8, [x0]
00000000000eed50	ldr	x8, [x8, #0x10]
00000000000eed54	add	x0, x8, #0x2b8
00000000000eed58	sub	x8, x29, #0x70
00000000000eed5c	bl	__ZNK13CdLassoedOnly11GetCentroidEv
00000000000eed60	stp	xzr, xzr, [x29, #-0x80]
00000000000eed64	stur	xzr, [x29, #-0x88]
00000000000eed68	str	x19, [sp, #0x8]
00000000000eed6c	ldr	x20, [x19]
00000000000eed70	ldr	x8, [x20]
00000000000eed74	ldr	x8, [x8, #0xe8]
00000000000eed78	mov	x0, x20
00000000000eed7c	blr	x8
00000000000eed80	ldr	x8, [x20, #0x20]
00000000000eed84	ldr	x20, [x8]
00000000000eed88	ldr	x8, [sp, #0x8]
00000000000eed8c	ldr	x21, [x8]
00000000000eed90	ldr	x8, [x21]
00000000000eed94	ldr	x8, [x8, #0xe8]
00000000000eed98	mov	x0, x21
00000000000eed9c	blr	x8
00000000000eeda0	ldr	x8, [x21, #0x20]
00000000000eeda4	add	x2, x8, #0x8
00000000000eeda8	ldur	x4, [x29, #-0x88]
00000000000eedac	add	x8, sp, #0x90
00000000000eedb0	add	x0, sp, #0x30
00000000000eedb4	sub	x3, x29, #0x88
00000000000eedb8	mov	x1, x20
00000000000eedbc	bl	__ZNKSt3__111__copy_loopINS_17_ClassicAlgPolicyEEclB8ue170006INS_21__tree_const_iteratorIP6CDAtomPNS_11__tree_nodeIS6_PvEElEESB_NS_15insert_iteratorINS_6vectorIS6_NS_9allocatorIS6_EEEEEEEENS_4pairIT_T1_EESJ_T0_SK_
00000000000eedc0	ldp	x0, x1, [x29, #-0x88]
00000000000eedc4	subs	x8, x1, x0
00000000000eedc8	asr	x8, x8, #3
00000000000eedcc	clz	x8, x8
00000000000eedd0	mov	w9, #0x7e
00000000000eedd4	sub	x8, x9, x8, lsl #1
00000000000eedd8	cmp	x1, x0
00000000000eeddc	csel	x3, xzr, x8, eq
00000000000eede0	add	x2, sp, #0x90
00000000000eede4	mov	w4, #0x1
00000000000eede8	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyER12CDlassoOrderPP6CDAtomLb0EEEvT1_S7_T0_NS_15iterator_traitsIS7_E15difference_typeEb
00000000000eedec	ldp	x23, x8, [x29, #-0x88]
00000000000eedf0	str	x8, [sp]
00000000000eedf4	cmp	x23, x8
00000000000eedf8	b.eq	0xeefb4
00000000000eedfc	mov	w19, #0x0
00000000000eee00	add	x8, sp, #0x60
00000000000eee04	add	x25, x8, #0x8
00000000000eee08	add	x8, sp, #0x78
00000000000eee0c	add	x26, x8, #0x8
00000000000eee10	add	x8, sp, #0x30
00000000000eee14	add	x27, x8, #0x8
00000000000eee18	add	x28, x8, #0x20
00000000000eee1c	add	x8, sp, #0x90
00000000000eee20	add	x20, x8, #0x238
00000000000eee24	adrp	x8, 1425 ; 0x67f000
00000000000eee28	add	x8, x8, #0x120
00000000000eee2c	add	x24, x8, #0x10
00000000000eee30	ldr	x21, [x23]
00000000000eee34	tbnz	w19, #0x0, 0xeee48
00000000000eee38	ldr	x8, [x21, #0xf8]
00000000000eee3c	cbz	x8, 0xeefac
00000000000eee40	mov	x0, x21
00000000000eee44	bl	__ZN8CDObject12BringToFrontEv
00000000000eee48	mov	w19, #0x1
00000000000eee4c	ldr	x8, [sp, #0x8]
00000000000eee50	ldr	x8, [x8]
00000000000eee54	ldr	x22, [x8, #0x10]
00000000000eee58	add	x8, sp, #0x30
00000000000eee5c	mov	x0, x21
00000000000eee60	mov	x1, #0x0
00000000000eee64	mov	w2, #0x0
00000000000eee68	bl	__Z22StructureSetContainingPK8CDObjectP11CDObjectSetI6CDAtomEb
00000000000eee6c	add	x0, sp, #0x90
00000000000eee70	add	x2, sp, #0x30
00000000000eee74	mov	x1, x22
00000000000eee78	mov	w3, #0x0
00000000000eee7c	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
00000000000eee80	ldr	x1, [sp, #0x38]
00000000000eee84	add	x0, sp, #0x30
00000000000eee88	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000eee8c	add	x0, sp, #0x90
00000000000eee90	bl	__ZNK11CdSelection20RefreshCachedSymbolsEv
00000000000eee94	ldr	x1, [sp, #0xd8]
00000000000eee98	add	x0, sp, #0x78
00000000000eee9c	bl	__ZNSt3__13setIP8CDSymbol16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000000eeea0	stp	xzr, xzr, [x25]
00000000000eeea4	str	x25, [sp, #0x60]
00000000000eeea8	str	x21, [sp, #0x30]
00000000000eeeac	add	x0, sp, #0x60
00000000000eeeb0	add	x1, sp, #0x30
00000000000eeeb4	add	x2, sp, #0x30
00000000000eeeb8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000eeebc	ldr	x22, [sp, #0x78]
00000000000eeec0	cmp	x22, x26
00000000000eeec4	b.eq	0xeef18
00000000000eeec8	ldr	x8, [x22, #0x20]
00000000000eeecc	str	x8, [sp, #0x30]
00000000000eeed0	add	x0, sp, #0x60
00000000000eeed4	add	x1, sp, #0x30
00000000000eeed8	add	x2, sp, #0x30
00000000000eeedc	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000eeee0	ldr	x9, [x22, #0x8]
00000000000eeee4	cbz	x9, 0xeeef8
00000000000eeee8	mov	x8, x9
00000000000eeeec	ldr	x9, [x9]
00000000000eeef0	cbnz	x9, 0xeeee8
00000000000eeef4	b	0xeef0c
00000000000eeef8	ldr	x8, [x22, #0x10]
00000000000eeefc	ldr	x9, [x8]
00000000000eef00	cmp	x9, x22
00000000000eef04	mov	x22, x8
00000000000eef08	b.ne	0xeeef8
00000000000eef0c	mov	x22, x8
00000000000eef10	cmp	x8, x26
00000000000eef14	b.ne	0xeeec8
00000000000eef18	stp	xzr, xzr, [x27]
00000000000eef1c	mov	x8, #0x3ff0000000000000
00000000000eef20	str	x8, [sp, #0x30]
00000000000eef24	str	x8, [sp, #0x48]
00000000000eef28	stp	xzr, xzr, [x28]
00000000000eef2c	ldr	x8, [x21]
00000000000eef30	ldr	x9, [x8, #0x1f8]
00000000000eef34	add	x8, sp, #0x10
00000000000eef38	mov	x0, x21
00000000000eef3c	blr	x9
00000000000eef40	ldur	q0, [x29, #-0x70]
00000000000eef44	ldr	q1, [sp, #0x10]
00000000000eef48	fsub.2d	v0, v0, v1
00000000000eef4c	ldr	q1, [sp, #0x50]
00000000000eef50	fadd.2d	v0, v0, v1
00000000000eef54	str	q0, [sp, #0x50]
00000000000eef58	add	x0, sp, #0x30
00000000000eef5c	add	x1, sp, #0x60
00000000000eef60	mov	w2, #0x1
00000000000eef64	bl	__Z13MoveStructureRKN2cs16MatrixTemplate2DIdEER11CDObjectSetI8CDObjectEb
00000000000eef68	ldr	x1, [sp, #0x68]
00000000000eef6c	add	x0, sp, #0x60
00000000000eef70	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000eef74	ldr	x1, [sp, #0x80]
00000000000eef78	add	x0, sp, #0x78
00000000000eef7c	bl	__ZNSt3__16__treeIP8CDSymbol16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000eef80	str	x24, [sp, #0x90]
00000000000eef84	ldr	x1, [sp, #0x2d0]
00000000000eef88	mov	x0, x20
00000000000eef8c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000eef90	add	x0, sp, #0x90
00000000000eef94	bl	__ZN11CdSelectionD2Ev
00000000000eef98	add	x23, x23, #0x8
00000000000eef9c	ldr	x8, [sp]
00000000000eefa0	cmp	x23, x8
00000000000eefa4	b.ne	0xeee30
00000000000eefa8	b	0xeefb4
00000000000eefac	mov	w19, #0x0
00000000000eefb0	b	0xeee4c
00000000000eefb4	ldr	x0, [sp, #0x8]
00000000000eefb8	bl	__ZN17ObjectJoinHandler21JoinLassoedStructuresEv
00000000000eefbc	ldur	x0, [x29, #-0x88]
00000000000eefc0	cbz	x0, 0xeefcc
00000000000eefc4	stur	x0, [x29, #-0x80]
00000000000eefc8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000eefcc	add	sp, sp, #0x320
00000000000eefd0	ldp	x29, x30, [sp, #0x50]
00000000000eefd4	ldp	x20, x19, [sp, #0x40]
00000000000eefd8	ldp	x22, x21, [sp, #0x30]
00000000000eefdc	ldp	x24, x23, [sp, #0x20]
00000000000eefe0	ldp	x26, x25, [sp, #0x10]
00000000000eefe4	ldp	x28, x27, [sp], #0x60
00000000000eefe8	ret
00000000000eefec	b	0xef010
00000000000eeff0	b	0xef010
00000000000eeff4	b	0xef010
00000000000eeff8	b	0xef024
00000000000eeffc	mov	x19, x0
00000000000ef000	ldr	x1, [sp, #0x38]
00000000000ef004	add	x0, sp, #0x30
00000000000ef008	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000ef00c	b	0xef048
00000000000ef010	mov	x19, x0
00000000000ef014	b	0xef048
00000000000ef018	b	0xef024
00000000000ef01c	mov	x19, x0
00000000000ef020	b	0xef040
00000000000ef024	mov	x19, x0
00000000000ef028	ldr	x1, [sp, #0x68]
00000000000ef02c	add	x0, sp, #0x60
00000000000ef030	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000ef034	ldr	x1, [sp, #0x80]
00000000000ef038	add	x0, sp, #0x78
00000000000ef03c	bl	__ZNSt3__16__treeIP8CDSymbol16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000ef040	add	x0, sp, #0x90
00000000000ef044	bl	__ZN14CdSetSelectionD1Ev
00000000000ef048	ldur	x0, [x29, #-0x88]
00000000000ef04c	cbz	x0, 0xef058
00000000000ef050	stur	x0, [x29, #-0x80]
00000000000ef054	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000ef058	mov	x0, x19
00000000000ef05c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

