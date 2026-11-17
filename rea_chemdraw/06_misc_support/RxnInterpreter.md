# 类反汇编规范：`RxnInterpreter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：25

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `RxnInterpreter::RxnInterpreter(CdSelection const&)` | 80 | Complex |
| `RxnInterpreter::FindAllPlusCells(CdSelection const&)` | 217 | Complex |
| `RxnInterpreter::FindAllReactionArrows(CdSelection const&)` | 117 | Complex |
| `RxnInterpreter::FindAllFragments(CdSelection const&)` | 344 | Complex |
| `RxnInterpreter::Create(CdSelection const&, CDObjectSet<CDObject> const&, CDObjectSet<CDArrow> const&)` | 614 | Complex |
| `RxnInterpreter::RxnInterpreter(CdSelection const&)` | 1 | Trivial/Inline |
| `RxnInterpreter::~RxnInterpreter()` | 78 | Complex |
| `RxnInterpreter::~RxnInterpreter()` | 1 | Trivial/Inline |
| `RxnInterpreter::GetArrows() const` | 2 | Trivial/Inline |
| `RxnInterpreter::GetFragments() const` | 1 | Trivial/Inline |
| `RxnInterpreter::AssignAllConditions(CdSelection const&)` | 213 | Complex |
| `RxnInterpreter::FindCellForCondition(CDObject const*, CDObjectSet<CDArrow> const&, std::__1::map<CDArrow*, RxnArrowCell*, std::__1::less<CDArrow*>, std::__1::allocator<std::__1::pair<CDArrow* const, RxnArrowCell*>>>&)` | 144 | Complex |
| `RxnInterpreter::AssignFirstLastArrowPlusForRow()` | 21 | Medium |
| `RxnInterpreter::RemoveObjsOfARow(std::__1::vector<CDObject*, std::__1::allocator<CDObject*>>&, RxnRow*)` | 53 | Complex |
| `RxnInterpreter::BuildPlusCells()` | 20 | Medium |
| `RxnInterpreter::GetAllSingleStepReactions() const` | 185 | Complex |
| `RxnInterpreter::GetAllRxnReactionStep() const` | 58 | Complex |
| `RxnInterpreter::BuildRxnReactionStep(RxnArrowCell*) const` | 1451 | Complex |
| `RxnInterpreter::CheckConditions(CDArrow*, std::__1::vector<CDObject*, std::__1::allocator<CDObject*>>, std::__1::vector<CDObject*, std::__1::allocator<CDObject*>>&, std::__1::vector<CDObject*, std::__1::allocator<CDObject*>>&) const` | 476 | Complex |
| `RxnInterpreter::GetHashString() const` | 108 | Complex |
| `RxnInterpreter::GetSchemes() const` | 389 | Complex |
| `RxnInterpreter::CheckAgainstOtherConditions(double, CDObject const*, std::__1::vector<CDObject*, std::__1::allocator<CDObject*>> const&) const` | 43 | Complex |
| `RxnInterpreter::IsASingleStepReaction() const` | 36 | Complex |
| `RxnInterpreter::IsAReaction() const` | 17 | Medium |
| `RxnInterpreter::RxnInterpreter(CdSelection const&) (.cold.1)` | 16 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `RxnInterpreter::BuildRxnReactionStep(RxnArrowCell*) const`

- **符号原名**：`__ZNK14RxnInterpreter20BuildRxnReactionStepEP12RxnArrowCell`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：1451 行

```asm
000000000012c098	stp	d15, d14, [sp, #-0xa0]!
000000000012c09c	stp	d13, d12, [sp, #0x10]
000000000012c0a0	stp	d11, d10, [sp, #0x20]
000000000012c0a4	stp	d9, d8, [sp, #0x30]
000000000012c0a8	stp	x28, x27, [sp, #0x40]
000000000012c0ac	stp	x26, x25, [sp, #0x50]
000000000012c0b0	stp	x24, x23, [sp, #0x60]
000000000012c0b4	stp	x22, x21, [sp, #0x70]
000000000012c0b8	stp	x20, x19, [sp, #0x80]
000000000012c0bc	stp	x29, x30, [sp, #0x90]
000000000012c0c0	add	x29, sp, #0x90
000000000012c0c4	sub	sp, sp, #0x2f0
000000000012c0c8	mov	x19, x1
000000000012c0cc	mov	x22, x0
000000000012c0d0	mov	x28, x8
000000000012c0d4	ldr	x23, [x1, #0x28]
000000000012c0d8	str	xzr, [x8, #0xc8]!
000000000012c0dc	mov	x9, x28
000000000012c0e0	str	x8, [x9, #0xc0]!
000000000012c0e4	str	x9, [sp, #0x20]
000000000012c0e8	movi.2d	v0, #0000000000000000
000000000012c0ec	stp	q0, q0, [x28]
000000000012c0f0	stp	q0, q0, [x28, #0x20]
000000000012c0f4	stp	q0, q0, [x28, #0x40]
000000000012c0f8	stp	q0, q0, [x28, #0x60]
000000000012c0fc	stp	q0, q0, [x28, #0x80]
000000000012c100	stp	q0, q0, [x28, #0xa0]
000000000012c104	add	x1, x1, #0x68
000000000012c108	stp	xzr, x23, [x28, #0xd0]
000000000012c10c	sub	x0, x29, #0xe0
000000000012c110	str	x1, [sp, #0xa8]
000000000012c114	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000012c118	str	x28, [sp, #0xf8]
000000000012c11c	add	x1, x19, #0x80
000000000012c120	sub	x0, x29, #0xf8
000000000012c124	mov	x20, x1
000000000012c128	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000012c12c	add	x8, sp, #0x270
000000000012c130	add	x8, x8, #0x8
000000000012c134	str	xzr, [sp, #0x280]
000000000012c138	str	xzr, [sp, #0x278]
000000000012c13c	str	x8, [sp, #0x8]
000000000012c140	str	x8, [sp, #0x270]
000000000012c144	ldr	x24, [x19, #0x68]
000000000012c148	str	x19, [sp, #0x88]
000000000012c14c	add	x28, x19, #0x70
000000000012c150	adrp	x21, 1444 ; 0x6d0000
000000000012c154	cmp	x24, x28
000000000012c158	b.eq	0x12c4f8
000000000012c15c	mov	x19, x20
000000000012c160	ldr	x9, [sp, #0x88]
000000000012c164	add	x10, x9, #0x98
000000000012c168	sub	x8, x29, #0xe0
000000000012c16c	add	x20, x8, #0x8
000000000012c170	sub	x8, x29, #0xf8
000000000012c174	add	x8, x8, #0x8
000000000012c178	stp	x10, x8, [sp, #0x90]
000000000012c17c	add	x8, x9, #0x88
000000000012c180	str	x8, [sp, #0xa0]
000000000012c184	fmov	d9, #0.50000000
000000000012c188	ldr	x0, [x24, #0x20]
000000000012c18c	bl	__ZN12_GLOBAL__N_124IsNonParseableTextObjectEPK8CDObject
000000000012c190	cbz	w0, 0x12c1a0
000000000012c194	ldr	x1, [x24, #0x20]
000000000012c198	sub	x0, x29, #0xe0
000000000012c19c	bl	__ZN5CDSetI8CDObject16CDInstanceIDLessIS0_EE6removeEPS0_
000000000012c1a0	ldr	x0, [x24, #0x20]
000000000012c1a4	ldr	x8, [x0]
000000000012c1a8	ldr	x9, [x8, #0x1d0]
000000000012c1ac	add	x8, sp, #0x180
000000000012c1b0	blr	x9
000000000012c1b4	ldr	d0, [sp, #0x190]
000000000012c1b8	ldr	d1, [sp, #0x180]
000000000012c1bc	fsub	d0, d0, d1
000000000012c1c0	fmul	d0, d0, d9
000000000012c1c4	ldr	d1, [x21, #0x5a0]
000000000012c1c8	fcmp	d1, d0
000000000012c1cc	fcsel	d0, d0, d1, mi
000000000012c1d0	str	q0, [sp, #0xe0]
000000000012c1d4	ldr	x0, [x24, #0x20]
000000000012c1d8	ldr	x8, [x0]
000000000012c1dc	ldr	x9, [x8, #0x1d0]
000000000012c1e0	add	x8, sp, #0x180
000000000012c1e4	blr	x9
000000000012c1e8	ldr	d10, [sp, #0x198]
000000000012c1ec	ldr	d11, [sp, #0x188]
000000000012c1f0	ldr	d8, [x21, #0x5a0]
000000000012c1f4	ldr	x8, [x23]
000000000012c1f8	ldr	x9, [x8, #0x1d0]
000000000012c1fc	add	x8, sp, #0x180
000000000012c200	mov	x0, x23
000000000012c204	blr	x9
000000000012c208	fsub	d0, d10, d11
000000000012c20c	fmul	d0, d0, d9
000000000012c210	fcmp	d8, d0
000000000012c214	fcsel	d1, d0, d8, mi
000000000012c218	ldr	q0, [sp, #0x180]
000000000012c21c	stp	q0, q1, [sp, #0xc0]
000000000012c220	ldr	q0, [sp, #0x190]
000000000012c224	str	q0, [sp, #0xb0]
000000000012c228	ldr	x0, [x24, #0x20]
000000000012c22c	ldr	x8, [x0]
000000000012c230	ldr	x9, [x8, #0x1d0]
000000000012c234	add	x8, sp, #0x180
000000000012c238	blr	x9
000000000012c23c	ldp	d14, d12, [sp, #0x180]
000000000012c240	ldp	d15, d13, [sp, #0x190]
000000000012c244	ldp	d10, d11, [x23, #0x1a0]
000000000012c248	ldr	d8, [x23, #0x1b0]
000000000012c24c	sub	x8, x29, #0xb0
000000000012c250	mov	x0, x23
000000000012c254	bl	__ZNK7CDArrow12GetTailPointEv
000000000012c258	fadd	d0, d14, d15
000000000012c25c	fmul	d0, d0, d9
000000000012c260	fadd	d1, d12, d13
000000000012c264	fmul	d1, d1, d9
000000000012c268	fsub	d2, d10, d1
000000000012c26c	fsub	d3, d11, d0
000000000012c270	fmul	d3, d3, d3
000000000012c274	fmadd	d2, d2, d2, d3
000000000012c278	fmadd	d2, d8, d8, d2
000000000012c27c	ldp	d3, d4, [x29, #-0xb0]
000000000012c280	fsub	d1, d3, d1
000000000012c284	fsub	d0, d4, d0
000000000012c288	fmul	d0, d0, d0
000000000012c28c	fmadd	d0, d1, d1, d0
000000000012c290	ldur	d1, [x29, #-0xa0]
000000000012c294	fmadd	d0, d1, d1, d0
000000000012c298	fsub	d3, d3, d10
000000000012c29c	fsub	d4, d4, d11
000000000012c2a0	fmul	d4, d4, d4
000000000012c2a4	fmadd	d3, d3, d3, d4
000000000012c2a8	fsub	d1, d1, d8
000000000012c2ac	fmadd	d1, d1, d1, d3
000000000012c2b0	fadd	d3, d0, d1
000000000012c2b4	fadd	d1, d2, d1
000000000012c2b8	fcmp	d2, d3
000000000012c2bc	fccmp	d0, d1, #0x0, mi
000000000012c2c0	b.pl	0x12c324
000000000012c2c4	ldr	x0, [x24, #0x20]
000000000012c2c8	ldr	x8, [x0]
000000000012c2cc	ldr	x9, [x8, #0x1d0]
000000000012c2d0	add	x8, sp, #0x250
000000000012c2d4	blr	x9
000000000012c2d8	ldp	q1, q0, [sp, #0xd0]
000000000012c2dc	mov.d	v1[1], v0[0]
000000000012c2e0	ldp	q2, q0, [sp, #0xb0]
000000000012c2e4	fsub.2d	v0, v0, v1
000000000012c2e8	fadd.2d	v1, v1, v2
000000000012c2ec	stp	q0, q1, [sp, #0x230]
000000000012c2f0	add	x0, sp, #0x250
000000000012c2f4	add	x1, sp, #0x230
000000000012c2f8	bl	__ZNK2cs12RectTemplateIdE8IsWithinES1_
000000000012c2fc	cbz	w0, 0x12c324
000000000012c300	ldr	x8, [x24, #0x20]
000000000012c304	str	x8, [sp, #0x180]
000000000012c308	add	x1, sp, #0x180
000000000012c30c	add	x2, sp, #0x180
000000000012c310	ldr	x0, [sp, #0x90]
000000000012c314	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000012c318	ldr	x1, [x24, #0x20]
000000000012c31c	sub	x0, x29, #0xe0
000000000012c320	bl	__ZN5CDSetI8CDObject16CDInstanceIDLessIS0_EE6removeEPS0_
000000000012c324	ldr	d0, [x23, #0x160]
000000000012c328	fcmp	d0, #0.0
000000000012c32c	b.eq	0x12c404
000000000012c330	ldr	x8, [x24, #0x20]
000000000012c334	str	x8, [sp, #0x1f8]
000000000012c338	cbz	x8, 0x12c3c8
000000000012c33c	add	x1, sp, #0x1f8
000000000012c340	mov	x0, x19
000000000012c344	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000012c348	ldr	x8, [sp, #0xa0]
000000000012c34c	cmp	x8, x0
000000000012c350	b.eq	0x12c3c8
000000000012c354	ldr	q0, [x23, #0x1a0]
000000000012c358	stur	q0, [x29, #-0xb0]
000000000012c35c	ldr	d0, [x23, #0x1b0]
000000000012c360	stur	d0, [x29, #-0xa0]
000000000012c364	ldr	x0, [x24, #0x20]
000000000012c368	ldr	x8, [x0]
000000000012c36c	ldr	x9, [x8, #0x1d0]
000000000012c370	add	x8, sp, #0x180
000000000012c374	blr	x9
000000000012c378	sub	x0, x29, #0xb0
000000000012c37c	add	x1, sp, #0x180
000000000012c380	bl	__ZN12_GLOBAL__N_131GetClosenessBetweenPointAndRectERKN2cs15PointTemplate3DIdEERKNS0_12RectTemplateIdEE
000000000012c384	fmov	d8, d0
000000000012c388	sub	x8, x29, #0xc8
000000000012c38c	mov	x0, x23
000000000012c390	bl	__ZNK7CDArrow12GetTailPointEv
000000000012c394	ldr	x0, [x24, #0x20]
000000000012c398	ldr	x8, [x0]
000000000012c39c	ldr	x9, [x8, #0x1d0]
000000000012c3a0	add	x8, sp, #0x250
000000000012c3a4	blr	x9
000000000012c3a8	sub	x0, x29, #0xc8
000000000012c3ac	add	x1, sp, #0x250
000000000012c3b0	bl	__ZN12_GLOBAL__N_131GetClosenessBetweenPointAndRectERKN2cs15PointTemplate3DIdEERKNS0_12RectTemplateIdEE
000000000012c3b4	fcmp	d8, d0
000000000012c3b8	b.pl	0x12c3c8
000000000012c3bc	ldr	x1, [x24, #0x20]
000000000012c3c0	sub	x0, x29, #0xe0
000000000012c3c4	bl	__ZN5CDSetI8CDObject16CDInstanceIDLessIS0_EE6removeEPS0_
000000000012c3c8	ldr	x9, [x24, #0x8]
000000000012c3cc	cbz	x9, 0x12c3e0
000000000012c3d0	mov	x8, x9
000000000012c3d4	ldr	x9, [x9]
000000000012c3d8	cbnz	x9, 0x12c3d0
000000000012c3dc	b	0x12c3f4
000000000012c3e0	ldr	x8, [x24, #0x10]
000000000012c3e4	ldr	x9, [x8]
000000000012c3e8	cmp	x9, x24
000000000012c3ec	mov	x24, x8
000000000012c3f0	b.ne	0x12c3e0
000000000012c3f4	mov	x24, x8
000000000012c3f8	cmp	x8, x28
000000000012c3fc	b.ne	0x12c188
000000000012c400	b	0x12c4f8
000000000012c404	ldr	d0, [x23, #0x168]
000000000012c408	fcmp	d0, #0.0
000000000012c40c	b.eq	0x12c330
000000000012c410	ldr	w8, [x23, #0x150]
000000000012c414	cmp	w8, #0x1
000000000012c418	b.ne	0x12c428
000000000012c41c	ldr	w8, [x23, #0x154]
000000000012c420	cmp	w8, #0x1
000000000012c424	b.eq	0x12c330
000000000012c428	ldr	x27, [x22, #0x48]
000000000012c42c	ldr	x8, [x22, #0x50]
000000000012c430	cmp	x27, x8
000000000012c434	b.eq	0x12c330
000000000012c438	ldr	x8, [x27]
000000000012c43c	ldp	x25, x26, [x8, #0x30]
000000000012c440	cbz	x26, 0x12c498
000000000012c444	ldr	x8, [x24, #0x20]
000000000012c448	cmp	x25, x8
000000000012c44c	b.ne	0x12c498
000000000012c450	str	x26, [sp, #0x180]
000000000012c454	sub	x0, x29, #0xe0
000000000012c458	add	x1, sp, #0x180
000000000012c45c	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000012c460	cmp	x20, x0
000000000012c464	b.ne	0x12c498
000000000012c468	str	x26, [sp, #0x180]
000000000012c46c	sub	x0, x29, #0xf8
000000000012c470	add	x1, sp, #0x180
000000000012c474	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000012c478	ldr	x8, [sp, #0x98]
000000000012c47c	cmp	x8, x0
; ... (truncated 1201 instructions)
```

### `RxnInterpreter::Create(CdSelection const&, CDObjectSet<CDObject> const&, CDObjectSet<CDArrow> const&)`

- **符号原名**：`__ZN14RxnInterpreter6CreateERK11CdSelectionRK11CDObjectSetI8CDObjectERKS3_I7CDArrowE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：614 行

```asm
000000000012a9dc	sub	sp, sp, #0xe0
000000000012a9e0	stp	d11, d10, [sp, #0x60]
000000000012a9e4	stp	d9, d8, [sp, #0x70]
000000000012a9e8	stp	x28, x27, [sp, #0x80]
000000000012a9ec	stp	x26, x25, [sp, #0x90]
000000000012a9f0	stp	x24, x23, [sp, #0xa0]
000000000012a9f4	stp	x22, x21, [sp, #0xb0]
000000000012a9f8	stp	x20, x19, [sp, #0xc0]
000000000012a9fc	stp	x29, x30, [sp, #0xd0]
000000000012aa00	add	x29, sp, #0xd0
000000000012aa04	mov	x21, x3
000000000012aa08	mov	x20, x1
000000000012aa0c	mov	x19, x0
000000000012aa10	ldr	x1, [x2], #0x8
000000000012aa14	add	x0, sp, #0x28
000000000012aa18	bl	__ZNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEEC2INS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEELi0EEET_SD_
000000000012aa1c	ldr	x1, [x21], #0x8
000000000012aa20	add	x0, sp, #0x10
000000000012aa24	mov	x2, x21
000000000012aa28	bl	__ZNSt3__16vectorIP7CDArrowNS_9allocatorIS2_EEEC2INS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEELi0EEET_SD_
000000000012aa2c	ldp	x22, x23, [sp, #0x28]
000000000012aa30	adrp	x8, 1 ; 0x12b000
000000000012aa34	add	x8, x8, #0xaa8
000000000012aa38	str	x8, [sp, #0x40]
000000000012aa3c	sub	x8, x23, x22
000000000012aa40	asr	x24, x8, #3
000000000012aa44	cmp	x8, #0x401
000000000012aa48	b.lt	0x12aa60
000000000012aa4c	mov	x0, x24
000000000012aa50	bl	__ZNSt3__120get_temporary_bufferB8ue170006IP8CDObjectEENS_4pairIPT_lEEl
000000000012aa54	mov	x21, x0
000000000012aa58	mov	x5, x1
000000000012aa5c	b	0x12aa68
000000000012aa60	mov	x21, #0x0
000000000012aa64	mov	x5, #0x0
000000000012aa68	add	x2, sp, #0x40
000000000012aa6c	mov	x0, x22
000000000012aa70	mov	x1, x23
000000000012aa74	mov	x3, x24
000000000012aa78	mov	x4, x21
000000000012aa7c	bl	__ZNSt3__113__stable_sortINS_17_ClassicAlgPolicyERPFbP8CDObjectS3_ENS_11__wrap_iterIPS3_EEEEvT1_SA_T0_NS_15iterator_traitsISA_E15difference_typeEPNSD_10value_typeEl
000000000012aa80	cbz	x21, 0x12aa8c
000000000012aa84	mov	x0, x21
000000000012aa88	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000012aa8c	ldp	x22, x23, [sp, #0x10]
000000000012aa90	adrp	x8, 1 ; 0x12b000
000000000012aa94	add	x8, x8, #0xb28
000000000012aa98	str	x8, [sp, #0x40]
000000000012aa9c	sub	x8, x23, x22
000000000012aaa0	asr	x24, x8, #3
000000000012aaa4	cmp	x8, #0x401
000000000012aaa8	b.lt	0x12aac0
000000000012aaac	mov	x0, x24
000000000012aab0	bl	__ZNSt3__120get_temporary_bufferB8ue170006IP7CDArrowEENS_4pairIPT_lEEl
000000000012aab4	mov	x21, x0
000000000012aab8	mov	x5, x1
000000000012aabc	b	0x12aac8
000000000012aac0	mov	x21, #0x0
000000000012aac4	mov	x5, #0x0
000000000012aac8	add	x2, sp, #0x40
000000000012aacc	mov	x0, x22
000000000012aad0	mov	x1, x23
000000000012aad4	mov	x3, x24
000000000012aad8	mov	x4, x21
000000000012aadc	bl	__ZNSt3__113__stable_sortINS_17_ClassicAlgPolicyERPFbP7CDArrowS3_ENS_11__wrap_iterIPS3_EEEEvT1_SA_T0_NS_15iterator_traitsISA_E15difference_typeEPNSD_10value_typeEl
000000000012aae0	str	x20, [sp, #0x8]
000000000012aae4	cbz	x21, 0x12aaf0
000000000012aae8	mov	x0, x21
000000000012aaec	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000012aaf0	ldp	x20, x21, [sp, #0x28]
000000000012aaf4	cmp	x20, x21
000000000012aaf8	b.eq	0x12ab60
000000000012aafc	ldr	x0, [x20]
000000000012ab00	ldr	x8, [x0]
000000000012ab04	ldr	x9, [x8, #0x1d0]
000000000012ab08	add	x8, sp, #0x40
000000000012ab0c	blr	x9
000000000012ab10	ldp	x8, x9, [x19, #0x60]
000000000012ab14	cmp	x8, x9
000000000012ab18	b.eq	0x12ab58
000000000012ab1c	ldr	d0, [sp, #0x40]
000000000012ab20	ldr	d1, [sp, #0x50]
000000000012ab24	ldr	x0, [x8]
000000000012ab28	ldr	d2, [x0, #0x20]
000000000012ab2c	fcmp	d0, d2
000000000012ab30	b.lt	0x12ab40
000000000012ab34	ldr	d2, [x0, #0x30]
000000000012ab38	fcmp	d1, d2
000000000012ab3c	b.ls	0x12ab50
000000000012ab40	add	x8, x8, #0x8
000000000012ab44	cmp	x8, x9
000000000012ab48	b.ne	0x12ab24
000000000012ab4c	b	0x12ab58
000000000012ab50	ldr	x1, [x20]
000000000012ab54	bl	__ZN6RxnRow6AddObjEP8CDObject
000000000012ab58	add	x20, x20, #0x8
000000000012ab5c	b	0x12aaf4
000000000012ab60	mov	x21, x19
000000000012ab64	ldp	x20, x22, [x21, #0x60]!
000000000012ab68	cmp	x20, x22
000000000012ab6c	b.eq	0x12ab80
000000000012ab70	ldr	x2, [x20], #0x8
000000000012ab74	add	x1, sp, #0x28
000000000012ab78	bl	__ZN14RxnInterpreter16RemoveObjsOfARowERNSt3__16vectorIP8CDObjectNS0_9allocatorIS3_EEEEP6RxnRow
000000000012ab7c	b	0x12ab68
000000000012ab80	ldp	x28, x20, [sp, #0x28]
000000000012ab84	cmp	x28, x20
000000000012ab88	b.eq	0x12ada0
000000000012ab8c	add	x22, x19, #0x70
000000000012ab90	mov	x24, #0x7ffffffffffffff8
000000000012ab94	mov	x25, #0x1fffffffffffffff
000000000012ab98	adrp	x26, 1446 ; 0x6d0000
000000000012ab9c	fmov	d8, #0.25000000
000000000012aba0	adrp	x27, 1370 ; 0x684000
000000000012aba4	add	x27, x27, #0xed0
000000000012aba8	mov	w0, #0xe8
000000000012abac	bl	0x5759bc ; symbol stub for: __Znwm
000000000012abb0	mov	x23, x0
000000000012abb4	str	x27, [x0]
000000000012abb8	str	xzr, [x0, #0x50]
000000000012abbc	mov	x8, x0
000000000012abc0	str	xzr, [x8, #0x48]!
000000000012abc4	movi.2d	v0, #0000000000000000
000000000012abc8	stur	q0, [x0, #0x8]
000000000012abcc	stur	q0, [x0, #0x18]
000000000012abd0	stur	q0, [x0, #0x28]
000000000012abd4	stp	xzr, x8, [x0, #0x38]
000000000012abd8	str	xzr, [x0, #0xe0]
000000000012abdc	mov	x8, x0
000000000012abe0	str	xzr, [x8, #0xd8]!
000000000012abe4	stur	q0, [x0, #0x58]
000000000012abe8	stur	q0, [x0, #0x68]
000000000012abec	stur	q0, [x0, #0x78]
000000000012abf0	stur	q0, [x0, #0x88]
000000000012abf4	str	xzr, [x0, #0x98]
000000000012abf8	str	x8, [x0, #0xd0]
000000000012abfc	stp	q0, q0, [x0, #0xa0]
000000000012ac00	str	q0, [x0, #0xc0]
000000000012ac04	cmp	x28, x20
000000000012ac08	b.eq	0x12ace8
000000000012ac0c	ldr	d9, [x23, #0x20]
000000000012ac10	ldr	d10, [x23, #0x30]
000000000012ac14	fcmp	d9, #0.0
000000000012ac18	b.ne	0x12ac34
000000000012ac1c	fcmp	d10, #0.0
000000000012ac20	b.ne	0x12ac34
000000000012ac24	ldr	x1, [x28]
000000000012ac28	mov	x0, x23
000000000012ac2c	bl	__ZN6RxnRow6AddObjEP8CDObject
000000000012ac30	b	0x12ace0
000000000012ac34	fsub	d0, d10, d9
000000000012ac38	ldr	d11, [x26, #0x5a0]
000000000012ac3c	fcmp	d0, d11
000000000012ac40	b.pl	0x12ac9c
000000000012ac44	ldr	x0, [x28]
000000000012ac48	cbz	x0, 0x12ace0
000000000012ac4c	ldr	x8, [x0]
000000000012ac50	ldr	x9, [x8, #0x1d0]
000000000012ac54	add	x8, sp, #0x40
000000000012ac58	blr	x9
000000000012ac5c	fcmp	d9, d10
000000000012ac60	fcsel	d0, d10, d9, mi
000000000012ac64	fmul	d1, d11, d8
000000000012ac68	fadd	d0, d0, d1
000000000012ac6c	fcsel	d2, d9, d10, mi
000000000012ac70	fsub	d1, d2, d1
000000000012ac74	fcmp	d1, d0
000000000012ac78	fcsel	d2, d1, d0, mi
000000000012ac7c	fcsel	d0, d0, d1, mi
000000000012ac80	ldr	d1, [sp, #0x50]
000000000012ac84	ldr	d3, [sp, #0x40]
000000000012ac88	fcmp	d1, d2
000000000012ac8c	fccmp	d3, d0, #0x0, pl
000000000012ac90	b.le	0x12acd4
000000000012ac94	ldr	d9, [x23, #0x20]
000000000012ac98	ldr	d10, [x23, #0x30]
000000000012ac9c	ldr	x0, [x28]
000000000012aca0	cbz	x0, 0x12ace0
000000000012aca4	ldr	x8, [x0]
000000000012aca8	ldr	x9, [x8, #0x1d0]
000000000012acac	add	x8, sp, #0x40
000000000012acb0	blr	x9
000000000012acb4	fcmp	d9, d10
000000000012acb8	fcsel	d0, d9, d10, mi
000000000012acbc	fcsel	d1, d10, d9, mi
000000000012acc0	ldr	d2, [sp, #0x50]
000000000012acc4	ldr	d3, [sp, #0x40]
000000000012acc8	fcmp	d2, d0
000000000012accc	fccmp	d3, d1, #0x0, pl
000000000012acd0	b.gt	0x12ace0
000000000012acd4	ldr	x1, [x28]
000000000012acd8	mov	x0, x23
000000000012acdc	bl	__ZN6RxnRow6AddObjEP8CDObject
000000000012ace0	add	x28, x28, #0x8
000000000012ace4	b	0x12ac04
000000000012ace8	add	x1, sp, #0x28
000000000012acec	mov	x2, x23
000000000012acf0	bl	__ZN14RxnInterpreter16RemoveObjsOfARowERNSt3__16vectorIP8CDObjectNS0_9allocatorIS3_EEEEP6RxnRow
000000000012acf4	ldp	x9, x8, [x19, #0x68]
000000000012acf8	cmp	x9, x8
000000000012acfc	b.hs	0x12ad0c
000000000012ad00	str	x23, [x9], #0x8
000000000012ad04	str	x9, [x19, #0x68]
000000000012ad08	b	0x12ad94
000000000012ad0c	ldr	x10, [x21]
000000000012ad10	sub	x9, x9, x10
000000000012ad14	asr	x20, x9, #3
000000000012ad18	add	x9, x20, #0x1
000000000012ad1c	lsr	x11, x9, #61
000000000012ad20	cbnz	x11, 0x12b258
000000000012ad24	sub	x8, x8, x10
000000000012ad28	asr	x10, x8, #2
000000000012ad2c	cmp	x10, x9
000000000012ad30	csel	x9, x10, x9, hi
000000000012ad34	cmp	x8, x24
000000000012ad38	csel	x1, x9, x25, lo
000000000012ad3c	cbz	x1, 0x12ad4c
000000000012ad40	mov	x0, x22
000000000012ad44	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP6RxnRowEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000012ad48	b	0x12ad50
000000000012ad4c	mov	x0, #0x0
000000000012ad50	add	x9, x0, x20, lsl #3
000000000012ad54	mov	x10, x9
000000000012ad58	str	x23, [x10], #0x8
000000000012ad5c	ldp	x11, x8, [x19, #0x60]
000000000012ad60	cmp	x8, x11
000000000012ad64	b.eq	0x12ad7c
000000000012ad68	ldr	x12, [x8, #-0x8]!
000000000012ad6c	str	x12, [x9, #-0x8]!
000000000012ad70	cmp	x8, x11
000000000012ad74	b.ne	0x12ad68
000000000012ad78	ldr	x8, [x21]
000000000012ad7c	add	x11, x0, x1, lsl #3
000000000012ad80	stp	x9, x10, [x19, #0x60]
000000000012ad84	str	x11, [x19, #0x70]
000000000012ad88	cbz	x8, 0x12ad94
000000000012ad8c	mov	x0, x8
000000000012ad90	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000012ad94	ldp	x28, x20, [sp, #0x28]
000000000012ad98	cmp	x28, x20
000000000012ad9c	b.ne	0x12aba8
000000000012ada0	ldp	x23, x24, [x19, #0x60]
000000000012ada4	sub	x8, x24, x23
000000000012ada8	asr	x25, x8, #3
000000000012adac	cmp	x8, #0x401
000000000012adb0	b.lt	0x12adc8
000000000012adb4	mov	x0, x25
000000000012adb8	bl	__ZNSt3__120get_temporary_bufferB8ue170006IP6RxnRowEENS_4pairIPT_lEEl
000000000012adbc	mov	x22, x0
000000000012adc0	mov	x4, x1
; ... (truncated 364 instructions)
```

### `RxnInterpreter::CheckConditions(CDArrow*, std::__1::vector<CDObject*, std::__1::allocator<CDObject*>>, std::__1::vector<CDObject*, std::__1::allocator<CDObject*>>&, std::__1::vector<CDObject*, std::__1::allocator<CDObject*>>&) const`

- **符号原名**：`__ZNK14RxnInterpreter15CheckConditionsEP7CDArrowNSt3__16vectorIP8CDObjectNS2_9allocatorIS5_EEEERS8_S9_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：476 行

```asm
000000000012d8e0	sub	sp, sp, #0x170
000000000012d8e4	stp	d11, d10, [sp, #0xf0]
000000000012d8e8	stp	d9, d8, [sp, #0x100]
000000000012d8ec	stp	x28, x27, [sp, #0x110]
000000000012d8f0	stp	x26, x25, [sp, #0x120]
000000000012d8f4	stp	x24, x23, [sp, #0x130]
000000000012d8f8	stp	x22, x21, [sp, #0x140]
000000000012d8fc	stp	x20, x19, [sp, #0x150]
000000000012d900	stp	x29, x30, [sp, #0x160]
000000000012d904	add	x29, sp, #0x160
000000000012d908	mov	x19, x4
000000000012d90c	mov	x21, x3
000000000012d910	mov	x20, x1
000000000012d914	str	x0, [sp]
000000000012d918	stp	xzr, xzr, [x29, #-0xa0]
000000000012d91c	stur	xzr, [x29, #-0x90]
000000000012d920	ldp	x26, x8, [x2]
000000000012d924	cmp	x26, x8
000000000012d928	b.eq	0x12dcec
000000000012d92c	mov	x24, x2
000000000012d930	adrp	x8, 1443 ; 0x6d0000
000000000012d934	ldr	d0, [x8, #0x5a0]
000000000012d938	sub	x8, x29, #0xa0
000000000012d93c	fadd	d8, d0, d0
000000000012d940	add	x25, x8, #0x10
000000000012d944	add	x23, x21, #0x10
000000000012d948	mov	x27, #0x7ffffffffffffff8
000000000012d94c	mov	x28, #0x1fffffffffffffff
000000000012d950	ldr	x0, [x26]
000000000012d954	ldr	x8, [x0]
000000000012d958	ldr	x9, [x8, #0x1d0]
000000000012d95c	add	x8, sp, #0x80
000000000012d960	blr	x9
000000000012d964	ldr	d0, [x20, #0x160]
000000000012d968	fcmp	d0, #0.0
000000000012d96c	b.eq	0x12da08
000000000012d970	add	x8, sp, #0xa8
000000000012d974	mov	x0, x20
000000000012d978	bl	__ZNK7CDArrow11GetMidPointEv
000000000012d97c	add	x0, sp, #0xa8
000000000012d980	add	x1, sp, #0x80
000000000012d984	bl	__ZN12_GLOBAL__N_131GetClosenessBetweenPointAndRectERKN2cs15PointTemplate3DIdEERKNS0_12RectTemplateIdEE
000000000012d988	fcmp	d0, d8
000000000012d98c	b.pl	0x12d9d8
000000000012d990	ldp	x8, x9, [x21, #0x8]
000000000012d994	cmp	x8, x9
000000000012d998	b.ne	0x12d9f8
000000000012d99c	ldr	x9, [x21]
000000000012d9a0	sub	x8, x8, x9
000000000012d9a4	asr	x22, x8, #3
000000000012d9a8	add	x9, x22, #0x1
000000000012d9ac	lsr	x10, x9, #61
000000000012d9b0	cbnz	x10, 0x12df8c
000000000012d9b4	asr	x10, x8, #2
000000000012d9b8	cmp	x10, x9
000000000012d9bc	csel	x9, x10, x9, hi
000000000012d9c0	cmp	x8, x27
000000000012d9c4	csel	x1, x9, x28, lo
000000000012d9c8	cbz	x1, 0x12dae8
000000000012d9cc	mov	x0, x23
000000000012d9d0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP8CDObjectEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000012d9d4	b	0x12daec
000000000012d9d8	ldr	x1, [x26]
000000000012d9dc	fmov	d0, d8
000000000012d9e0	mov	x2, x21
000000000012d9e4	bl	__ZNK14RxnInterpreter27CheckAgainstOtherConditionsEdPK8CDObjectRKNSt3__16vectorIPS0_NS3_9allocatorIS5_EEEE
000000000012d9e8	cbz	w0, 0x12da54
000000000012d9ec	ldp	x8, x9, [x21, #0x8]
000000000012d9f0	cmp	x8, x9
000000000012d9f4	b.eq	0x12da70
000000000012d9f8	ldr	x9, [x26]
000000000012d9fc	str	x9, [x8], #0x8
000000000012da00	str	x8, [x21, #0x8]
000000000012da04	b	0x12db68
000000000012da08	ldr	d0, [x20, #0x168]
000000000012da0c	fcmp	d0, #0.0
000000000012da10	b.eq	0x12d970
000000000012da14	ldr	w8, [x20, #0x150]
000000000012da18	cmp	w8, #0x1
000000000012da1c	b.ne	0x12da2c
000000000012da20	ldr	w8, [x20, #0x154]
000000000012da24	cmp	w8, #0x1
000000000012da28	b.eq	0x12d970
000000000012da2c	ldp	d0, d1, [x20, #0x1a0]
000000000012da30	ldp	d2, d3, [x20, #0x1b8]
000000000012da34	stp	d0, d1, [sp, #0xa8]
000000000012da38	stp	d2, d3, [x29, #-0x88]
000000000012da3c	add	x0, sp, #0x80
000000000012da40	add	x1, sp, #0xa8
000000000012da44	sub	x2, x29, #0x88
000000000012da48	mov	w3, #0x0
000000000012da4c	bl	__ZN2cs16DistRectToLine2DIdEEdRKNS_12RectTemplateIT_EERKNS_15PointTemplate2DIS2_EES9_b
000000000012da50	b	0x12d988
000000000012da54	ldp	x8, x9, [x29, #-0x98]
000000000012da58	cmp	x8, x9
000000000012da5c	b.eq	0x12daac
000000000012da60	ldr	x9, [x26]
000000000012da64	str	x9, [x8], #0x8
000000000012da68	stur	x8, [x29, #-0x98]
000000000012da6c	b	0x12db68
000000000012da70	ldr	x9, [x21]
000000000012da74	sub	x8, x8, x9
000000000012da78	asr	x22, x8, #3
000000000012da7c	add	x9, x22, #0x1
000000000012da80	lsr	x10, x9, #61
000000000012da84	cbnz	x10, 0x12df8c
000000000012da88	asr	x10, x8, #2
000000000012da8c	cmp	x10, x9
000000000012da90	csel	x9, x10, x9, hi
000000000012da94	cmp	x8, x27
000000000012da98	csel	x1, x9, x28, lo
000000000012da9c	cbz	x1, 0x12db1c
000000000012daa0	mov	x0, x23
000000000012daa4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP8CDObjectEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000012daa8	b	0x12db20
000000000012daac	ldur	x9, [x29, #-0xa0]
000000000012dab0	sub	x8, x8, x9
000000000012dab4	asr	x22, x8, #3
000000000012dab8	add	x9, x22, #0x1
000000000012dabc	lsr	x10, x9, #61
000000000012dac0	cbnz	x10, 0x12df88
000000000012dac4	asr	x10, x8, #2
000000000012dac8	cmp	x10, x9
000000000012dacc	csel	x9, x10, x9, hi
000000000012dad0	cmp	x8, x27
000000000012dad4	csel	x1, x9, x28, lo
000000000012dad8	cbz	x1, 0x12db7c
000000000012dadc	mov	x0, x25
000000000012dae0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP8CDObjectEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000012dae4	b	0x12db80
000000000012dae8	mov	x0, #0x0
000000000012daec	add	x9, x0, x22, lsl #3
000000000012daf0	ldr	x8, [x26]
000000000012daf4	mov	x10, x9
000000000012daf8	str	x8, [x10], #0x8
000000000012dafc	ldp	x11, x8, [x21]
000000000012db00	cmp	x8, x11
000000000012db04	b.eq	0x12db50
000000000012db08	ldr	x12, [x8, #-0x8]!
000000000012db0c	str	x12, [x9, #-0x8]!
000000000012db10	cmp	x8, x11
000000000012db14	b.ne	0x12db08
000000000012db18	b	0x12db4c
000000000012db1c	mov	x0, #0x0
000000000012db20	add	x9, x0, x22, lsl #3
000000000012db24	ldr	x8, [x26]
000000000012db28	mov	x10, x9
000000000012db2c	str	x8, [x10], #0x8
000000000012db30	ldp	x11, x8, [x21]
000000000012db34	cmp	x8, x11
000000000012db38	b.eq	0x12db50
000000000012db3c	ldr	x12, [x8, #-0x8]!
000000000012db40	str	x12, [x9, #-0x8]!
000000000012db44	cmp	x8, x11
000000000012db48	b.ne	0x12db3c
000000000012db4c	ldr	x8, [x21]
000000000012db50	add	x11, x0, x1, lsl #3
000000000012db54	stp	x9, x10, [x21]
000000000012db58	str	x11, [x21, #0x10]
000000000012db5c	cbz	x8, 0x12db68
000000000012db60	mov	x0, x8
000000000012db64	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000012db68	add	x26, x26, #0x8
000000000012db6c	ldr	x8, [x24, #0x8]
000000000012db70	cmp	x26, x8
000000000012db74	b.ne	0x12d950
000000000012db78	b	0x12dbc4
000000000012db7c	mov	x0, #0x0
000000000012db80	add	x9, x0, x22, lsl #3
000000000012db84	ldr	x8, [x26]
000000000012db88	mov	x10, x9
000000000012db8c	str	x8, [x10], #0x8
000000000012db90	ldp	x11, x8, [x29, #-0xa0]
000000000012db94	cmp	x8, x11
000000000012db98	b.eq	0x12dbb0
000000000012db9c	ldr	x12, [x8, #-0x8]!
000000000012dba0	str	x12, [x9, #-0x8]!
000000000012dba4	cmp	x8, x11
000000000012dba8	b.ne	0x12db9c
000000000012dbac	ldur	x8, [x29, #-0xa0]
000000000012dbb0	add	x11, x0, x1, lsl #3
000000000012dbb4	stp	x9, x10, [x29, #-0xa0]
000000000012dbb8	stur	x11, [x29, #-0x90]
000000000012dbbc	cbnz	x8, 0x12db60
000000000012dbc0	b	0x12db68
000000000012dbc4	ldp	x28, x8, [x29, #-0xa0]
000000000012dbc8	cmp	x28, x8
000000000012dbcc	b.eq	0x12dcec
000000000012dbd0	mov	x26, #0x7ffffffffffffff8
000000000012dbd4	mov	x27, #0x1fffffffffffffff
000000000012dbd8	cmp	x28, x8
000000000012dbdc	b.eq	0x12dcec
000000000012dbe0	neg	x24, x28
000000000012dbe4	ldr	x1, [x28]
000000000012dbe8	fmov	d0, d8
000000000012dbec	mov	x2, x21
000000000012dbf0	bl	__ZNK14RxnInterpreter27CheckAgainstOtherConditionsEdPK8CDObjectRKNSt3__16vectorIPS0_NS3_9allocatorIS5_EEEE
000000000012dbf4	cbnz	w0, 0x12dc10
000000000012dbf8	add	x28, x28, #0x8
000000000012dbfc	ldur	x8, [x29, #-0x98]
000000000012dc00	sub	x24, x24, #0x8
000000000012dc04	cmp	x28, x8
000000000012dc08	b.ne	0x12dbe4
000000000012dc0c	b	0x12dcec
000000000012dc10	ldp	x8, x9, [x21, #0x8]
000000000012dc14	cmp	x8, x9
000000000012dc18	b.eq	0x12dc2c
000000000012dc1c	ldr	x9, [x28]
000000000012dc20	str	x9, [x8], #0x8
000000000012dc24	str	x8, [x21, #0x8]
000000000012dc28	b	0x12dcb4
000000000012dc2c	ldr	x9, [x21]
000000000012dc30	sub	x8, x8, x9
000000000012dc34	asr	x25, x8, #3
000000000012dc38	add	x9, x25, #0x1
000000000012dc3c	lsr	x10, x9, #61
000000000012dc40	cbnz	x10, 0x12df98
000000000012dc44	asr	x10, x8, #2
000000000012dc48	cmp	x10, x9
000000000012dc4c	csel	x9, x10, x9, hi
000000000012dc50	cmp	x8, x26
000000000012dc54	csel	x1, x9, x27, lo
000000000012dc58	cbz	x1, 0x12dc68
000000000012dc5c	mov	x0, x23
000000000012dc60	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP8CDObjectEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000012dc64	b	0x12dc6c
000000000012dc68	mov	x0, #0x0
000000000012dc6c	add	x9, x0, x25, lsl #3
000000000012dc70	ldr	x8, [x28]
000000000012dc74	mov	x10, x9
000000000012dc78	str	x8, [x10], #0x8
000000000012dc7c	ldp	x11, x8, [x21]
000000000012dc80	cmp	x8, x11
000000000012dc84	b.eq	0x12dc9c
000000000012dc88	ldr	x12, [x8, #-0x8]!
000000000012dc8c	str	x12, [x9, #-0x8]!
000000000012dc90	cmp	x8, x11
000000000012dc94	b.ne	0x12dc88
000000000012dc98	ldr	x8, [x21]
000000000012dc9c	add	x11, x0, x1, lsl #3
000000000012dca0	stp	x9, x10, [x21]
000000000012dca4	str	x11, [x21, #0x10]
000000000012dca8	cbz	x8, 0x12dcb4
000000000012dcac	mov	x0, x8
000000000012dcb0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000012dcb4	ldp	x28, x8, [x29, #-0xa0]
000000000012dcb8	add	x9, x28, x24
000000000012dcbc	sub	x24, x28, x9
000000000012dcc0	add	x1, x24, #0x8
000000000012dcc4	subs	x25, x8, x1
; ... (truncated 226 instructions)
```

### `RxnInterpreter::GetSchemes() const`

- **符号原名**：`__ZNK14RxnInterpreter10GetSchemesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：389 行

```asm
000000000012e200	stp	x28, x27, [sp, #-0x60]!
000000000012e204	stp	x26, x25, [sp, #0x10]
000000000012e208	stp	x24, x23, [sp, #0x20]
000000000012e20c	stp	x22, x21, [sp, #0x30]
000000000012e210	stp	x20, x19, [sp, #0x40]
000000000012e214	stp	x29, x30, [sp, #0x50]
000000000012e218	add	x29, sp, #0x50
000000000012e21c	sub	sp, sp, #0x270
000000000012e220	mov	x19, x0
000000000012e224	ldp	x8, x9, [x19, #0x90]!
000000000012e228	cmp	x8, x9
000000000012e22c	b.ne	0x12e6f4
000000000012e230	mov	x20, x0
000000000012e234	sub	x8, x29, #0x78
000000000012e238	stp	xzr, xzr, [x29, #-0x70]
000000000012e23c	add	x25, x8, #0x8
000000000012e240	stur	x25, [x29, #-0x78]
000000000012e244	sub	x8, x29, #0x90
000000000012e248	bl	__ZNK14RxnInterpreter25GetAllSingleStepReactionsEv
000000000012e24c	stp	xzr, xzr, [x29, #-0xa8]
000000000012e250	stur	xzr, [x29, #-0x98]
000000000012e254	sub	x8, x29, #0xc0
000000000012e258	add	x8, x8, #0x8
000000000012e25c	stp	xzr, xzr, [x29, #-0xb8]
000000000012e260	stp	xzr, x8, [x29, #-0xc8]
000000000012e264	sub	x8, x29, #0xd8
000000000012e268	add	x8, x8, #0x8
000000000012e26c	stp	x8, xzr, [x29, #-0xd8]
000000000012e270	sub	x8, x29, #0xf0
000000000012e274	add	x8, x8, #0x8
000000000012e278	stp	xzr, xzr, [x29, #-0xe8]
000000000012e27c	stur	x8, [x29, #-0xf0]
000000000012e280	ldp	x24, x8, [x29, #-0x90]
000000000012e284	cmp	x24, x8
000000000012e288	b.eq	0x12e3cc
000000000012e28c	mov	x8, sp
000000000012e290	add	x21, x8, #0x18
000000000012e294	add	x26, sp, #0xe8
000000000012e298	adrp	x22, 1356 ; 0x67a000
000000000012e29c	ldr	x22, [x22, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000012e2a0	add	x27, sp, #0x120
000000000012e2a4	ldr	x23, [x24]
000000000012e2a8	ldr	x0, [x23, #0x28]
000000000012e2ac	add	x8, sp, #0x1b0
000000000012e2b0	bl	__ZNK7CDArrow20GetApparentTailPointEv
000000000012e2b4	add	x1, x23, #0x68
000000000012e2b8	ldr	q0, [sp, #0x1b0]
000000000012e2bc	str	q0, [sp]
000000000012e2c0	ldr	d0, [sp, #0x1c0]
000000000012e2c4	str	d0, [sp, #0x10]
000000000012e2c8	mov	x0, x21
000000000012e2cc	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000012e2d0	sub	x0, x29, #0xa8
000000000012e2d4	mov	x1, sp
000000000012e2d8	bl	__ZL12InsertEntityRNSt3__16vectorIN12_GLOBAL__N_19RxnEntityENS_9allocatorIS2_EEEERKS2_
000000000012e2dc	mov	x23, x0
000000000012e2e0	ldr	x1, [sp, #0x20]
000000000012e2e4	mov	x0, x21
000000000012e2e8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000012e2ec	str	w23, [sp, #0xe8]
000000000012e2f0	ldr	x23, [x24]
000000000012e2f4	ldr	x0, [x23, #0x28]
000000000012e2f8	add	x8, sp, #0x190
000000000012e2fc	bl	__ZNK7CDArrow21GetApparentStartPointEv
000000000012e300	add	x1, x23, #0x80
000000000012e304	ldr	q0, [sp, #0x190]
000000000012e308	str	q0, [sp]
000000000012e30c	ldr	d0, [sp, #0x1a0]
000000000012e310	str	d0, [sp, #0x10]
000000000012e314	mov	x0, x21
000000000012e318	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000012e31c	sub	x0, x29, #0xa8
000000000012e320	mov	x1, sp
000000000012e324	bl	__ZL12InsertEntityRNSt3__16vectorIN12_GLOBAL__N_19RxnEntityENS_9allocatorIS2_EEEERKS2_
000000000012e328	mov	x23, x0
000000000012e32c	ldr	x1, [sp, #0x20]
000000000012e330	mov	x0, x21
000000000012e334	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000012e338	str	w23, [sp, #0x108]
000000000012e33c	sub	x0, x29, #0xc0
000000000012e340	add	x1, sp, #0xe8
000000000012e344	add	x2, sp, #0xe8
000000000012e348	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
000000000012e34c	sub	x0, x29, #0xc0
000000000012e350	add	x1, sp, #0x108
000000000012e354	add	x2, sp, #0x108
000000000012e358	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
000000000012e35c	str	x26, [sp]
000000000012e360	sub	x0, x29, #0xd8
000000000012e364	add	x1, sp, #0xe8
000000000012e368	mov	x3, sp
000000000012e36c	add	x4, sp, #0x120
000000000012e370	mov	x2, x22
000000000012e374	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setIiNS_4lessIiEENS_9allocatorIiEEEEEENS_19__map_value_compareIiS8_S4_Lb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000012e378	add	x0, x0, #0x28
000000000012e37c	add	x1, sp, #0x108
000000000012e380	add	x2, sp, #0x108
000000000012e384	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
000000000012e388	ldr	x23, [x24]
000000000012e38c	ldr	w8, [sp, #0xe8]
000000000012e390	ldr	w9, [sp, #0x108]
000000000012e394	str	w8, [sp, #0x120]
000000000012e398	str	w9, [sp, #0x124]
000000000012e39c	str	x27, [sp]
000000000012e3a0	sub	x0, x29, #0xf0
000000000012e3a4	add	x1, sp, #0x120
000000000012e3a8	mov	x3, sp
000000000012e3ac	sub	x4, x29, #0x58
000000000012e3b0	mov	x2, x22
000000000012e3b4	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairIiiEEP12RxnArrowCellEENS_19__map_value_compareIS3_S6_NS_4lessIS3_EELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSI_IJEEEEEENS2_INS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
000000000012e3b8	str	x23, [x0, #0x28]
000000000012e3bc	add	x24, x24, #0x8
000000000012e3c0	ldur	x8, [x29, #-0x88]
000000000012e3c4	cmp	x24, x8
000000000012e3c8	b.ne	0x12e2a4
000000000012e3cc	add	x0, sp, #0x120
000000000012e3d0	sub	x1, x29, #0xc0
000000000012e3d4	sub	x2, x29, #0xd8
000000000012e3d8	bl	__ZN8RxnGraphC1ERKNSt3__13setIiNS0_4lessIiEENS0_9allocatorIiEEEERKNS0_3mapIiS6_S3_NS4_INS0_4pairIKiS6_EEEEEE
000000000012e3dc	stp	xzr, xzr, [sp, #0x108]
000000000012e3e0	str	xzr, [sp, #0x118]
000000000012e3e4	add	x0, sp, #0x120
000000000012e3e8	add	x1, sp, #0x108
000000000012e3ec	bl	__ZN8RxnGraph13FindFragmentsERNSt3__16vectorINS1_IiNS0_9allocatorIiEEEENS2_IS4_EEEE
000000000012e3f0	ldp	x22, x8, [sp, #0x108]
000000000012e3f4	cmp	x22, x8
000000000012e3f8	b.eq	0x12e5ac
000000000012e3fc	add	x8, sp, #0xe8
000000000012e400	add	x21, x8, #0x8
000000000012e404	mov	x26, sp
000000000012e408	adrp	x23, 1356 ; 0x67a000
000000000012e40c	ldr	x23, [x23, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000012e410	add	x0, sp, #0x120
000000000012e414	mov	x1, x22
000000000012e418	bl	__ZNK8RxnGraph12GetGraphTypeERKNSt3__16vectorIiNS0_9allocatorIiEEEE
000000000012e41c	str	w0, [sp, #0xe8]
000000000012e420	stp	xzr, xzr, [x21, #0x8]
000000000012e424	str	xzr, [x21]
000000000012e428	ldp	x24, x8, [x22]
000000000012e42c	cmp	x24, x8
000000000012e430	b.eq	0x12e590
000000000012e434	stur	x24, [x29, #-0x58]
000000000012e438	sub	x0, x29, #0xd8
000000000012e43c	sub	x3, x29, #0x58
000000000012e440	sub	x4, x29, #0x60
000000000012e444	mov	x1, x24
000000000012e448	mov	x2, x23
000000000012e44c	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setIiNS_4lessIiEENS_9allocatorIiEEEEEENS_19__map_value_compareIiS8_S4_Lb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000012e450	ldr	x27, [x0, #0x28]
000000000012e454	stur	x24, [x29, #-0x58]
000000000012e458	sub	x0, x29, #0xd8
000000000012e45c	sub	x3, x29, #0x58
000000000012e460	sub	x4, x29, #0x60
000000000012e464	mov	x1, x24
000000000012e468	mov	x2, x23
000000000012e46c	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setIiNS_4lessIiEENS_9allocatorIiEEEEEENS_19__map_value_compareIiS8_S4_Lb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000012e470	add	x8, x0, #0x30
000000000012e474	cmp	x27, x8
000000000012e478	b.eq	0x12e54c
000000000012e47c	ldr	w8, [x24]
000000000012e480	ldr	w9, [x27, #0x1c]
000000000012e484	stp	w8, w9, [sp]
000000000012e488	stur	x26, [x29, #-0x58]
000000000012e48c	sub	x0, x29, #0xf0
000000000012e490	mov	x1, sp
000000000012e494	sub	x3, x29, #0x58
000000000012e498	sub	x4, x29, #0x60
000000000012e49c	mov	x2, x23
000000000012e4a0	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairIiiEEP12RxnArrowCellEENS_19__map_value_compareIS3_S6_NS_4lessIS3_EELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSI_IJEEEEEENS2_INS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
000000000012e4a4	ldr	x1, [x0, #0x28]
000000000012e4a8	mov	x8, sp
000000000012e4ac	mov	x0, x20
000000000012e4b0	bl	__ZNK14RxnInterpreter20BuildRxnReactionStepEP12RxnArrowCell
000000000012e4b4	ldp	x8, x9, [sp]
000000000012e4b8	cmp	x8, x9
000000000012e4bc	b.ne	0x12e4e4
000000000012e4c0	ldp	x8, x9, [sp, #0x18]
000000000012e4c4	cmp	x8, x9
000000000012e4c8	b.ne	0x12e4e4
000000000012e4cc	ldp	x8, x9, [sp, #0x60]
000000000012e4d0	cmp	x8, x9
000000000012e4d4	b.ne	0x12e4e4
000000000012e4d8	ldp	x8, x9, [sp, #0x78]
000000000012e4dc	cmp	x8, x9
000000000012e4e0	b.eq	0x12e50c
000000000012e4e4	mov	x1, sp
000000000012e4e8	mov	x0, x21
000000000012e4ec	bl	__ZNSt3__16vectorI15RxnReactionStepNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
000000000012e4f0	mov	x0, sp
000000000012e4f4	bl	__ZNK15RxnReactionStep11GetObjectIDEv
000000000012e4f8	stur	w0, [x29, #-0x58]
000000000012e4fc	sub	x0, x29, #0x78
000000000012e500	sub	x1, x29, #0x58
000000000012e504	sub	x2, x29, #0x58
000000000012e508	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
000000000012e50c	mov	x0, sp
000000000012e510	bl	__ZN15RxnReactionStepD2Ev
000000000012e514	ldr	x8, [x27, #0x8]
000000000012e518	mov	x9, x27
000000000012e51c	cbz	x8, 0x12e534
000000000012e520	ldr	x9, [x8]
000000000012e524	mov	x27, x8
000000000012e528	mov	x8, x9
000000000012e52c	cbnz	x9, 0x12e520
000000000012e530	b	0x12e454
000000000012e534	ldr	x27, [x9, #0x10]
000000000012e538	ldr	x8, [x27]
000000000012e53c	cmp	x8, x9
000000000012e540	mov	x9, x27
000000000012e544	b.ne	0x12e534
000000000012e548	b	0x12e454
000000000012e54c	add	x24, x24, #0x4
000000000012e550	ldr	x8, [x22, #0x8]
000000000012e554	cmp	x24, x8
000000000012e558	b.ne	0x12e434
000000000012e55c	ldp	x8, x9, [sp, #0xf0]
000000000012e560	cmp	x8, x9
000000000012e564	b.eq	0x12e590
000000000012e568	ldp	x8, x9, [x20, #0x98]
000000000012e56c	cmp	x8, x9
000000000012e570	b.eq	0x12e584
000000000012e574	add	x1, sp, #0xe8
000000000012e578	mov	x0, x19
000000000012e57c	bl	__ZNSt3__16vectorI9RxnSchemeNS_9allocatorIS1_EEE22__construct_one_at_endB8ue170006IJRKS1_EEEvDpOT_
000000000012e580	b	0x12e590
000000000012e584	add	x1, sp, #0xe8
000000000012e588	mov	x0, x19
000000000012e58c	bl	__ZNSt3__16vectorI9RxnSchemeNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
000000000012e590	str	x21, [sp]
000000000012e594	mov	x0, sp
000000000012e598	bl	__ZNSt3__16vectorI15RxnReactionStepNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000012e59c	add	x22, x22, #0x18
000000000012e5a0	ldr	x8, [sp, #0x110]
000000000012e5a4	cmp	x22, x8
000000000012e5a8	b.ne	0x12e410
000000000012e5ac	mov	x0, x20
000000000012e5b0	bl	__ZNK14RxnInterpreter21GetAllRxnReactionStepEv
000000000012e5b4	ldp	x22, x23, [x0]
000000000012e5b8	cmp	x22, x23
000000000012e5bc	b.eq	0x12e694
000000000012e5c0	mov	x8, sp
000000000012e5c4	add	x21, x8, #0x8
000000000012e5c8	mov	w24, #0x4
000000000012e5cc	mov	x0, x22
000000000012e5d0	bl	__ZNK15RxnReactionStep11GetObjectIDEv
000000000012e5d4	ldur	x11, [x29, #-0x70]
000000000012e5d8	cbz	x11, 0x12e620
000000000012e5dc	mov	x12, x25
000000000012e5e0	mov	x8, x11
000000000012e5e4	mov	x9, x12
; ... (truncated 139 instructions)
```

### `RxnInterpreter::FindAllFragments(CdSelection const&)`

- **符号原名**：`__ZN14RxnInterpreter16FindAllFragmentsERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：344 行

```asm
000000000012a47c	sub	sp, sp, #0xe0
000000000012a480	stp	x28, x27, [sp, #0x80]
000000000012a484	stp	x26, x25, [sp, #0x90]
000000000012a488	stp	x24, x23, [sp, #0xa0]
000000000012a48c	stp	x22, x21, [sp, #0xb0]
000000000012a490	stp	x20, x19, [sp, #0xc0]
000000000012a494	stp	x29, x30, [sp, #0xd0]
000000000012a498	add	x29, sp, #0xd0
000000000012a49c	mov	x20, x1
000000000012a4a0	mov	x19, x0
000000000012a4a4	add	x8, sp, #0x58
000000000012a4a8	add	x21, x8, #0x8
000000000012a4ac	stp	xzr, xzr, [sp, #0x60]
000000000012a4b0	str	x21, [sp, #0x58]
000000000012a4b4	ldp	x22, x8, [x0, #0x30]
000000000012a4b8	cmp	x22, x8
000000000012a4bc	b.eq	0x12a4fc
000000000012a4c0	ldr	x9, [x22]
000000000012a4c4	ldr	x9, [x9, #0x28]
000000000012a4c8	cbz	x9, 0x12a4f4
000000000012a4cc	ldr	x23, [x9, #0x30]
000000000012a4d0	cbz	x23, 0x12a4f4
000000000012a4d4	str	x23, [sp, #0x20]
000000000012a4d8	add	x0, sp, #0x58
000000000012a4dc	add	x1, sp, #0x20
000000000012a4e0	add	x2, sp, #0x20
000000000012a4e4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000012a4e8	ldr	x23, [x23, #0x30]
000000000012a4ec	cbnz	x23, 0x12a4d4
000000000012a4f0	ldr	x8, [x19, #0x38]
000000000012a4f4	add	x22, x22, #0x8
000000000012a4f8	b	0x12a4b8
000000000012a4fc	ldp	x22, x8, [x19, #0x48]
000000000012a500	cmp	x22, x8
000000000012a504	b.eq	0x12a544
000000000012a508	ldr	x9, [x22]
000000000012a50c	ldr	x9, [x9, #0x40]
000000000012a510	cbz	x9, 0x12a53c
000000000012a514	ldr	x23, [x9, #0x30]
000000000012a518	cbz	x23, 0x12a53c
000000000012a51c	str	x23, [sp, #0x20]
000000000012a520	add	x0, sp, #0x58
000000000012a524	add	x1, sp, #0x20
000000000012a528	add	x2, sp, #0x20
000000000012a52c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000012a530	ldr	x23, [x23, #0x30]
000000000012a534	cbnz	x23, 0x12a51c
000000000012a538	ldr	x8, [x19, #0x50]
000000000012a53c	add	x22, x22, #0x8
000000000012a540	b	0x12a500
000000000012a544	mov	x0, x20
000000000012a548	bl	__ZNK11CdSelection22RefreshCachedAltGroupsEv
000000000012a54c	ldr	x22, [x20, #0xc0]
000000000012a550	ldr	x24, [x22], #0x8
000000000012a554	cmp	x24, x22
000000000012a558	b.eq	0x12a638
000000000012a55c	add	x23, sp, #0x8
000000000012a560	ldr	x1, [x24, #0x20]
000000000012a564	add	x0, sp, #0x20
000000000012a568	bl	__ZN14AltGroupParserC1EPK10CDAltGroup
000000000012a56c	add	x8, sp, #0x8
000000000012a570	add	x0, sp, #0x20
000000000012a574	bl	__ZNK14AltGroupParser12GetFragmentsEv
000000000012a578	ldp	x25, x26, [sp, #0x8]
000000000012a57c	cmp	x25, x26
000000000012a580	b.eq	0x12a5ec
000000000012a584	mov	x27, x25
000000000012a588	ldr	x28, [x27], #0x8
000000000012a58c	cmp	x28, x27
000000000012a590	b.eq	0x12a5e4
000000000012a594	ldr	x8, [x28, #0x20]
000000000012a598	stur	x8, [x29, #-0x60]
000000000012a59c	add	x0, sp, #0x58
000000000012a5a0	sub	x1, x29, #0x60
000000000012a5a4	sub	x2, x29, #0x60
000000000012a5a8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000012a5ac	ldr	x9, [x28, #0x8]
000000000012a5b0	cbz	x9, 0x12a5c4
000000000012a5b4	mov	x8, x9
000000000012a5b8	ldr	x9, [x9]
000000000012a5bc	cbnz	x9, 0x12a5b4
000000000012a5c0	b	0x12a5d8
000000000012a5c4	ldr	x8, [x28, #0x10]
000000000012a5c8	ldr	x9, [x8]
000000000012a5cc	cmp	x9, x28
000000000012a5d0	mov	x28, x8
000000000012a5d4	b.ne	0x12a5c4
000000000012a5d8	mov	x28, x8
000000000012a5dc	cmp	x8, x27
000000000012a5e0	b.ne	0x12a594
000000000012a5e4	add	x25, x25, #0x18
000000000012a5e8	b	0x12a57c
000000000012a5ec	stur	x23, [x29, #-0x58]
000000000012a5f0	sub	x0, x29, #0x58
000000000012a5f4	bl	__ZNSt3__16vectorI11CDObjectSetI8CDObjectENS_9allocatorIS3_EEE16__destroy_vectorclB8ue170006Ev
000000000012a5f8	add	x0, sp, #0x20
000000000012a5fc	bl	__ZN14AltGroupParserD1Ev
000000000012a600	ldr	x9, [x24, #0x8]
000000000012a604	cbz	x9, 0x12a618
000000000012a608	mov	x8, x9
000000000012a60c	ldr	x9, [x9]
000000000012a610	cbnz	x9, 0x12a608
000000000012a614	b	0x12a62c
000000000012a618	ldr	x8, [x24, #0x10]
000000000012a61c	ldr	x9, [x8]
000000000012a620	cmp	x9, x24
000000000012a624	mov	x24, x8
000000000012a628	b.ne	0x12a618
000000000012a62c	mov	x24, x8
000000000012a630	cmp	x8, x22
000000000012a634	b.ne	0x12a560
000000000012a638	mov	x0, x20
000000000012a63c	bl	__ZNK11CdSelection19RefreshCachedGroupsEv
000000000012a640	ldr	x8, [x20, #0x98]
000000000012a644	ldr	x22, [x8]
000000000012a648	mov	x0, x20
000000000012a64c	bl	__ZNK11CdSelection19RefreshCachedGroupsEv
000000000012a650	ldr	x8, [x20, #0x98]
000000000012a654	add	x8, x8, #0x8
000000000012a658	cmp	x22, x8
000000000012a65c	b.eq	0x12a6b0
000000000012a660	ldr	x8, [x22, #0x20]
000000000012a664	str	x8, [sp, #0x20]
000000000012a668	add	x1, sp, #0x20
000000000012a66c	add	x2, sp, #0x20
000000000012a670	mov	x0, x19
000000000012a674	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000012a678	ldr	x8, [x22, #0x8]
000000000012a67c	mov	x9, x22
000000000012a680	cbz	x8, 0x12a698
000000000012a684	ldr	x9, [x8]
000000000012a688	mov	x22, x8
000000000012a68c	mov	x8, x9
000000000012a690	cbnz	x9, 0x12a684
000000000012a694	b	0x12a648
000000000012a698	ldr	x22, [x9, #0x10]
000000000012a69c	ldr	x8, [x22]
000000000012a6a0	cmp	x8, x9
000000000012a6a4	mov	x9, x22
000000000012a6a8	b.ne	0x12a698
000000000012a6ac	b	0x12a648
000000000012a6b0	ldr	x8, [x19, #0x10]
000000000012a6b4	cbz	x8, 0x12a930
000000000012a6b8	add	x1, sp, #0x58
000000000012a6bc	mov	x0, x19
000000000012a6c0	bl	0x573688 ; symbol stub for: __ZN11CDObjectSetI8CDObjectE8SubtractERKS1_
000000000012a6c4	ldr	x1, [sp, #0x60]
000000000012a6c8	add	x0, sp, #0x58
000000000012a6cc	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000012a6d0	stp	xzr, xzr, [sp, #0x60]
000000000012a6d4	str	x21, [sp, #0x58]
000000000012a6d8	mov	x0, x20
000000000012a6dc	bl	__ZNK11CdSelection19RefreshCachedTitlesEv
000000000012a6e0	ldr	x8, [x20, #0x70]
000000000012a6e4	ldr	x21, [x8]
000000000012a6e8	mov	x0, x20
000000000012a6ec	bl	__ZNK11CdSelection19RefreshCachedTitlesEv
000000000012a6f0	ldr	x8, [x20, #0x70]
000000000012a6f4	add	x8, x8, #0x8
000000000012a6f8	cmp	x21, x8
000000000012a6fc	b.eq	0x12a798
000000000012a700	ldr	x0, [x21, #0x20]
000000000012a704	add	x8, x0, #0xf0
000000000012a708	ldrsb	w9, [x0, #0x107]
000000000012a70c	tbnz	w9, #0x1f, 0x12a71c
000000000012a710	cmp	w9, #0x1
000000000012a714	b.eq	0x12a72c
000000000012a718	b	0x12a738
000000000012a71c	ldr	x9, [x0, #0xf8]
000000000012a720	cmp	x9, #0x1
000000000012a724	b.ne	0x12a738
000000000012a728	ldr	x8, [x8]
000000000012a72c	ldrb	w8, [x8]
000000000012a730	cmp	w8, #0x2b
000000000012a734	b.eq	0x12a760
000000000012a738	ldr	x8, [x0]
000000000012a73c	ldr	x8, [x8, #0x4b0]
000000000012a740	blr	x8
000000000012a744	cbz	w0, 0x12a760
000000000012a748	ldr	x8, [x21, #0x20]
000000000012a74c	str	x8, [sp, #0x20]
000000000012a750	add	x1, sp, #0x20
000000000012a754	add	x2, sp, #0x20
000000000012a758	mov	x0, x19
000000000012a75c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000012a760	ldr	x8, [x21, #0x8]
000000000012a764	mov	x9, x21
000000000012a768	cbz	x8, 0x12a780
000000000012a76c	ldr	x9, [x8]
000000000012a770	mov	x21, x8
000000000012a774	mov	x8, x9
000000000012a778	cbnz	x9, 0x12a76c
000000000012a77c	b	0x12a6e8
000000000012a780	ldr	x21, [x9, #0x10]
000000000012a784	ldr	x8, [x21]
000000000012a788	cmp	x8, x9
000000000012a78c	mov	x9, x21
000000000012a790	b.ne	0x12a780
000000000012a794	b	0x12a6e8
000000000012a798	mov	x25, x19
000000000012a79c	ldr	x27, [x25], #0x8
000000000012a7a0	cmp	x27, x25
000000000012a7a4	b.eq	0x12a924
000000000012a7a8	add	x8, sp, #0x20
000000000012a7ac	add	x26, x8, #0x8
000000000012a7b0	adrp	x20, 1385 ; 0x693000
000000000012a7b4	add	x20, x20, #0x818
000000000012a7b8	adrp	x21, 1367 ; 0x681000
000000000012a7bc	add	x21, x21, #0x400
000000000012a7c0	adrp	x22, 1401 ; 0x6a3000
000000000012a7c4	add	x22, x22, #0xc78
000000000012a7c8	adrp	x23, 1387 ; 0x695000
000000000012a7cc	add	x23, x23, #0xa68
000000000012a7d0	ldr	x24, [x27, #0x20]
000000000012a7d4	ldr	x8, [x24, #0x30]
000000000012a7d8	str	x8, [sp, #0x20]
000000000012a7dc	cbz	x8, 0x12a818
000000000012a7e0	add	x1, sp, #0x20
000000000012a7e4	mov	x0, x19
000000000012a7e8	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000012a7ec	cmp	x25, x0
000000000012a7f0	b.eq	0x12a810
000000000012a7f4	ldr	x8, [x27, #0x20]
000000000012a7f8	str	x8, [sp, #0x20]
000000000012a7fc	add	x0, sp, #0x58
000000000012a800	add	x1, sp, #0x20
000000000012a804	add	x2, sp, #0x20
000000000012a808	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000012a80c	b	0x12a830
000000000012a810	ldr	x24, [x27, #0x20]
000000000012a814	cbz	x24, 0x12a7f4
000000000012a818	mov	x0, x24
000000000012a81c	mov	x1, x20
000000000012a820	mov	x2, x21
000000000012a824	mov	x3, #0x0
000000000012a828	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000012a82c	cbz	x0, 0x12a86c
000000000012a830	ldr	x9, [x27, #0x8]
000000000012a834	cbz	x9, 0x12a848
000000000012a838	mov	x8, x9
000000000012a83c	ldr	x9, [x9]
000000000012a840	cbnz	x9, 0x12a838
000000000012a844	b	0x12a85c
000000000012a848	ldr	x8, [x27, #0x10]
000000000012a84c	ldr	x9, [x8]
000000000012a850	cmp	x9, x27
000000000012a854	mov	x27, x8
000000000012a858	b.ne	0x12a848
000000000012a85c	mov	x27, x8
000000000012a860	cmp	x8, x25
; ... (truncated 94 instructions)
```

### `RxnInterpreter::FindAllPlusCells(CdSelection const&)`

- **符号原名**：`__ZN14RxnInterpreter16FindAllPlusCellsERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：217 行

```asm
0000000000129f44	sub	sp, sp, #0x90
0000000000129f48	stp	x28, x27, [sp, #0x30]
0000000000129f4c	stp	x26, x25, [sp, #0x40]
0000000000129f50	stp	x24, x23, [sp, #0x50]
0000000000129f54	stp	x22, x21, [sp, #0x60]
0000000000129f58	stp	x20, x19, [sp, #0x70]
0000000000129f5c	stp	x29, x30, [sp, #0x80]
0000000000129f60	add	x29, sp, #0x80
0000000000129f64	mov	x19, x1
0000000000129f68	mov	x20, x0
0000000000129f6c	add	x8, sp, #0x10
0000000000129f70	stp	xzr, xzr, [sp, #0x18]
0000000000129f74	add	x25, x8, #0x8
0000000000129f78	str	x25, [sp, #0x10]
0000000000129f7c	mov	x0, x1
0000000000129f80	bl	__ZNK11CdSelection19RefreshCachedTitlesEv
0000000000129f84	ldr	x21, [x19, #0x70]
0000000000129f88	ldr	x22, [x21], #0x8
0000000000129f8c	cmp	x22, x21
0000000000129f90	b.eq	0x12a018
0000000000129f94	ldr	x8, [x22, #0x20]
0000000000129f98	add	x9, x8, #0xf0
0000000000129f9c	ldrsb	w10, [x8, #0x107]
0000000000129fa0	tbnz	w10, #0x1f, 0x129fb0
0000000000129fa4	cmp	w10, #0x1
0000000000129fa8	b.eq	0x129fc0
0000000000129fac	b	0x129fe0
0000000000129fb0	ldr	x10, [x8, #0xf8]
0000000000129fb4	cmp	x10, #0x1
0000000000129fb8	b.ne	0x129fe0
0000000000129fbc	ldr	x9, [x9]
0000000000129fc0	ldrb	w9, [x9]
0000000000129fc4	cmp	w9, #0x2b
0000000000129fc8	b.ne	0x129fe0
0000000000129fcc	str	x8, [sp]
0000000000129fd0	add	x0, sp, #0x10
0000000000129fd4	mov	x1, sp
0000000000129fd8	mov	x2, sp
0000000000129fdc	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000129fe0	ldr	x9, [x22, #0x8]
0000000000129fe4	cbz	x9, 0x129ff8
0000000000129fe8	mov	x8, x9
0000000000129fec	ldr	x9, [x9]
0000000000129ff0	cbnz	x9, 0x129fe8
0000000000129ff4	b	0x12a00c
0000000000129ff8	ldr	x8, [x22, #0x10]
0000000000129ffc	ldr	x9, [x8]
000000000012a000	cmp	x9, x22
000000000012a004	mov	x22, x8
000000000012a008	b.ne	0x129ff8
000000000012a00c	mov	x22, x8
000000000012a010	cmp	x8, x21
000000000012a014	b.ne	0x129f94
000000000012a018	mov	x0, x19
000000000012a01c	bl	__ZNK11CdSelection20RefreshCachedSymbolsEv
000000000012a020	ldr	x21, [x19, #0x48]
000000000012a024	ldr	x22, [x21], #0x8
000000000012a028	cmp	x22, x21
000000000012a02c	b.eq	0x12a08c
000000000012a030	ldr	x8, [x22, #0x20]
000000000012a034	ldr	w9, [x8, #0xf0]
000000000012a038	cmp	w9, #0x8
000000000012a03c	b.ne	0x12a054
000000000012a040	str	x8, [sp]
000000000012a044	add	x0, sp, #0x10
000000000012a048	mov	x1, sp
000000000012a04c	mov	x2, sp
000000000012a050	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000012a054	ldr	x9, [x22, #0x8]
000000000012a058	cbz	x9, 0x12a06c
000000000012a05c	mov	x8, x9
000000000012a060	ldr	x9, [x9]
000000000012a064	cbnz	x9, 0x12a05c
000000000012a068	b	0x12a080
000000000012a06c	ldr	x8, [x22, #0x10]
000000000012a070	ldr	x9, [x8]
000000000012a074	cmp	x9, x22
000000000012a078	mov	x22, x8
000000000012a07c	b.ne	0x12a06c
000000000012a080	mov	x22, x8
000000000012a084	cmp	x8, x21
000000000012a088	b.ne	0x12a030
000000000012a08c	mov	x0, x19
000000000012a090	bl	__ZNK11CdSelection11GetDocumentEv
000000000012a094	mov	x1, x0
000000000012a098	mov	x0, sp
000000000012a09c	bl	__ZN12UndoDisablerC1EP12DocumentBase
000000000012a0a0	ldr	x26, [sp, #0x10]
000000000012a0a4	cmp	x26, x25
000000000012a0a8	b.eq	0x12a214
000000000012a0ac	add	x21, x20, #0x48
000000000012a0b0	add	x22, x20, #0x58
000000000012a0b4	mov	x27, #0x7ffffffffffffff8
000000000012a0b8	mov	x28, #0x1fffffffffffffff
000000000012a0bc	ldr	x23, [x26, #0x20]
000000000012a0c0	mov	x0, x19
000000000012a0c4	bl	__ZNK11CdSelection16GetChargeEffectsEv
000000000012a0c8	str	x23, [sp, #0x28]
000000000012a0cc	add	x0, x0, #0x20
000000000012a0d0	add	x1, sp, #0x28
000000000012a0d4	bl	__ZNKSt3__16__treeINS_12__value_typeIPK8CDObject12ChargeObjectEENS_19__map_value_compareIS4_S6_NS_4lessIS4_EELb1EEENS_9allocatorIS6_EEE19__equal_range_multiIS4_EENS_4pairINS_21__tree_const_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEESL_EERKT_
000000000012a0d8	cmp	x0, x1
000000000012a0dc	b.ne	0x12a1dc
000000000012a0e0	ldr	x24, [x23, #0x30]
000000000012a0e4	cbz	x24, 0x12a128
000000000012a0e8	ldr	x8, [x24]
000000000012a0ec	ldr	x8, [x8, #0x448]
000000000012a0f0	mov	x0, x24
000000000012a0f4	blr	x8
000000000012a0f8	cbz	w0, 0x12a128
000000000012a0fc	ldr	x8, [x19]
000000000012a100	ldr	x8, [x8, #0x68]
000000000012a104	mov	x0, x19
000000000012a108	mov	x1, x24
000000000012a10c	blr	x8
000000000012a110	cbz	w0, 0x12a128
000000000012a114	ldr	x8, [x23]
000000000012a118	ldr	x8, [x8, #0x1a0]
000000000012a11c	mov	x0, x23
000000000012a120	mov	x1, #0x0
000000000012a124	blr	x8
000000000012a128	mov	w0, #0x48
000000000012a12c	bl	0x5759bc ; symbol stub for: __Znwm
000000000012a130	mov	x24, x0
000000000012a134	mov	x1, x23
000000000012a138	bl	__ZN11RxnPlusCellC2EP8CDObject
000000000012a13c	ldp	x9, x8, [x20, #0x50]
000000000012a140	cmp	x9, x8
000000000012a144	b.hs	0x12a154
000000000012a148	str	x24, [x9], #0x8
000000000012a14c	str	x9, [x20, #0x50]
000000000012a150	b	0x12a1dc
000000000012a154	ldr	x10, [x21]
000000000012a158	sub	x9, x9, x10
000000000012a15c	asr	x23, x9, #3
000000000012a160	add	x9, x23, #0x1
000000000012a164	lsr	x11, x9, #61
000000000012a168	cbnz	x11, 0x12a248
000000000012a16c	sub	x8, x8, x10
000000000012a170	asr	x10, x8, #2
000000000012a174	cmp	x10, x9
000000000012a178	csel	x9, x10, x9, hi
000000000012a17c	cmp	x8, x27
000000000012a180	csel	x1, x9, x28, lo
000000000012a184	cbz	x1, 0x12a194
000000000012a188	mov	x0, x22
000000000012a18c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP11RxnPlusCellEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000012a190	b	0x12a198
000000000012a194	mov	x0, #0x0
000000000012a198	add	x9, x0, x23, lsl #3
000000000012a19c	mov	x10, x9
000000000012a1a0	str	x24, [x10], #0x8
000000000012a1a4	ldp	x11, x8, [x20, #0x48]
000000000012a1a8	cmp	x8, x11
000000000012a1ac	b.eq	0x12a1c4
000000000012a1b0	ldr	x12, [x8, #-0x8]!
000000000012a1b4	str	x12, [x9, #-0x8]!
000000000012a1b8	cmp	x8, x11
000000000012a1bc	b.ne	0x12a1b0
000000000012a1c0	ldr	x8, [x21]
000000000012a1c4	add	x11, x0, x1, lsl #3
000000000012a1c8	stp	x9, x10, [x20, #0x48]
000000000012a1cc	str	x11, [x20, #0x58]
000000000012a1d0	cbz	x8, 0x12a1dc
000000000012a1d4	mov	x0, x8
000000000012a1d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000012a1dc	ldr	x9, [x26, #0x8]
000000000012a1e0	cbz	x9, 0x12a1f4
000000000012a1e4	mov	x8, x9
000000000012a1e8	ldr	x9, [x9]
000000000012a1ec	cbnz	x9, 0x12a1e4
000000000012a1f0	b	0x12a208
000000000012a1f4	ldr	x8, [x26, #0x10]
000000000012a1f8	ldr	x9, [x8]
000000000012a1fc	cmp	x9, x26
000000000012a200	mov	x26, x8
000000000012a204	b.ne	0x12a1f4
000000000012a208	mov	x26, x8
000000000012a20c	cmp	x8, x25
000000000012a210	b.ne	0x12a0bc
000000000012a214	mov	x0, sp
000000000012a218	bl	__ZN12UndoDisablerD1Ev
000000000012a21c	ldr	x1, [sp, #0x18]
000000000012a220	add	x0, sp, #0x10
000000000012a224	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000012a228	ldp	x29, x30, [sp, #0x80]
000000000012a22c	ldp	x20, x19, [sp, #0x70]
000000000012a230	ldp	x22, x21, [sp, #0x60]
000000000012a234	ldp	x24, x23, [sp, #0x50]
000000000012a238	ldp	x26, x25, [sp, #0x40]
000000000012a23c	ldp	x28, x27, [sp, #0x30]
000000000012a240	add	sp, sp, #0x90
000000000012a244	ret
000000000012a248	mov	x0, x21
000000000012a24c	bl	__ZNKSt3__16vectorIP11RxnPlusCellNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
000000000012a250	brk	#0x1
000000000012a254	b	0x12a280
000000000012a258	b	0x12a280
000000000012a25c	b	0x12a280
000000000012a260	b	0x12a288
000000000012a264	b	0x12a280
000000000012a268	mov	x19, x0
000000000012a26c	mov	x0, x24
000000000012a270	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000012a274	b	0x12a28c
000000000012a278	b	0x12a288
000000000012a27c	b	0x12a288
000000000012a280	mov	x19, x0
000000000012a284	b	0x12a294
000000000012a288	mov	x19, x0
000000000012a28c	mov	x0, sp
000000000012a290	bl	__ZN12UndoDisablerD1Ev
000000000012a294	ldr	x1, [sp, #0x18]
000000000012a298	add	x0, sp, #0x10
000000000012a29c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000012a2a0	mov	x0, x19
000000000012a2a4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `RxnInterpreter::AssignAllConditions(CdSelection const&)`

- **符号原名**：`__ZN14RxnInterpreter19AssignAllConditionsERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：213 行

```asm
000000000012b4c0	sub	sp, sp, #0xa0
000000000012b4c4	stp	x24, x23, [sp, #0x60]
000000000012b4c8	stp	x22, x21, [sp, #0x70]
000000000012b4cc	stp	x20, x19, [sp, #0x80]
000000000012b4d0	stp	x29, x30, [sp, #0x90]
000000000012b4d4	add	x29, sp, #0x90
000000000012b4d8	mov	x20, x1
000000000012b4dc	mov	x19, x0
000000000012b4e0	add	x8, sp, #0x38
000000000012b4e4	stp	xzr, xzr, [sp, #0x40]
000000000012b4e8	add	x8, x8, #0x8
000000000012b4ec	str	x8, [sp, #0x38]
000000000012b4f0	add	x0, sp, #0x20
000000000012b4f4	mov	x1, x19
000000000012b4f8	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000012b4fc	mov	x0, x20
000000000012b500	bl	__ZNK11CdSelection19RefreshCachedTitlesEv
000000000012b504	ldr	x21, [x20, #0x70]
000000000012b508	ldr	x23, [x21], #0x8
000000000012b50c	cmp	x23, x21
000000000012b510	b.eq	0x12b5c4
000000000012b514	add	x8, sp, #0x20
000000000012b518	add	x22, x8, #0x8
000000000012b51c	ldr	x20, [x23, #0x20]
000000000012b520	mov	x0, x20
000000000012b524	bl	__ZNK6CDText19GetChemicalPropertyEv
000000000012b528	cbnz	x0, 0x12b58c
000000000012b52c	add	x8, x20, #0xf0
000000000012b530	ldrsb	w9, [x20, #0x107]
000000000012b534	tbnz	w9, #0x1f, 0x12b544
000000000012b538	cmp	w9, #0x1
000000000012b53c	b.eq	0x12b554
000000000012b540	b	0x12b560
000000000012b544	ldr	x9, [x20, #0xf8]
000000000012b548	cmp	x9, #0x1
000000000012b54c	b.ne	0x12b560
000000000012b550	ldr	x8, [x8]
000000000012b554	ldrb	w8, [x8]
000000000012b558	cmp	w8, #0x2b
000000000012b55c	b.eq	0x12b58c
000000000012b560	str	x20, [sp, #0x8]
000000000012b564	add	x0, sp, #0x20
000000000012b568	add	x1, sp, #0x8
000000000012b56c	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000012b570	cmp	x22, x0
000000000012b574	b.ne	0x12b58c
000000000012b578	str	x20, [sp, #0x8]
000000000012b57c	add	x0, sp, #0x20
000000000012b580	add	x1, sp, #0x8
000000000012b584	add	x2, sp, #0x8
000000000012b588	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000012b58c	ldr	x9, [x23, #0x8]
000000000012b590	cbz	x9, 0x12b5a4
000000000012b594	mov	x8, x9
000000000012b598	ldr	x9, [x9]
000000000012b59c	cbnz	x9, 0x12b594
000000000012b5a0	b	0x12b5b8
000000000012b5a4	ldr	x8, [x23, #0x10]
000000000012b5a8	ldr	x9, [x8]
000000000012b5ac	cmp	x9, x23
000000000012b5b0	mov	x23, x8
000000000012b5b4	b.ne	0x12b5a4
000000000012b5b8	mov	x23, x8
000000000012b5bc	cmp	x8, x21
000000000012b5c0	b.ne	0x12b51c
000000000012b5c4	ldp	x21, x8, [x19, #0x30]
000000000012b5c8	cmp	x21, x8
000000000012b5cc	b.eq	0x12b71c
000000000012b5d0	ldr	x20, [x21]
000000000012b5d4	mov	x0, x20
000000000012b5d8	bl	__ZN12RxnArrowCell7IsValidEv
000000000012b5dc	tbz	w0, #0x0, 0x12b6b0
000000000012b5e0	ldr	x22, [x20, #0x68]
000000000012b5e4	add	x8, x20, #0x70
000000000012b5e8	cmp	x22, x8
000000000012b5ec	b.eq	0x12b648
000000000012b5f0	ldr	x8, [x22, #0x20]
000000000012b5f4	str	x8, [sp, #0x8]
000000000012b5f8	add	x0, sp, #0x38
000000000012b5fc	add	x1, sp, #0x8
000000000012b600	add	x2, sp, #0x8
000000000012b604	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000012b608	ldr	x9, [x22, #0x8]
000000000012b60c	cbz	x9, 0x12b620
000000000012b610	mov	x8, x9
000000000012b614	ldr	x9, [x9]
000000000012b618	cbnz	x9, 0x12b610
000000000012b61c	b	0x12b634
000000000012b620	ldr	x8, [x22, #0x10]
000000000012b624	ldr	x9, [x8]
000000000012b628	cmp	x9, x22
000000000012b62c	mov	x22, x8
000000000012b630	b.ne	0x12b620
000000000012b634	ldr	x20, [x21]
000000000012b638	add	x9, x20, #0x70
000000000012b63c	mov	x22, x8
000000000012b640	cmp	x8, x9
000000000012b644	b.ne	0x12b5f0
000000000012b648	ldr	x22, [x20, #0x80]
000000000012b64c	add	x8, x20, #0x88
000000000012b650	cmp	x22, x8
000000000012b654	b.eq	0x12b6b0
000000000012b658	ldr	x8, [x22, #0x20]
000000000012b65c	str	x8, [sp, #0x8]
000000000012b660	add	x0, sp, #0x38
000000000012b664	add	x1, sp, #0x8
000000000012b668	add	x2, sp, #0x8
000000000012b66c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000012b670	ldr	x9, [x22, #0x8]
000000000012b674	cbz	x9, 0x12b688
000000000012b678	mov	x8, x9
000000000012b67c	ldr	x9, [x9]
000000000012b680	cbnz	x9, 0x12b678
000000000012b684	b	0x12b69c
000000000012b688	ldr	x8, [x22, #0x10]
000000000012b68c	ldr	x9, [x8]
000000000012b690	cmp	x9, x22
000000000012b694	mov	x22, x8
000000000012b698	b.ne	0x12b688
000000000012b69c	ldr	x9, [x21]
000000000012b6a0	add	x9, x9, #0x88
000000000012b6a4	mov	x22, x8
000000000012b6a8	cmp	x8, x9
000000000012b6ac	b.ne	0x12b658
000000000012b6b0	add	x21, x21, #0x8
000000000012b6b4	ldr	x8, [x19, #0x38]
000000000012b6b8	cmp	x21, x8
000000000012b6bc	b.ne	0x12b5d0
000000000012b6c0	ldr	x22, [x19, #0x30]
000000000012b6c4	add	x8, sp, #0x8
000000000012b6c8	add	x8, x8, #0x8
000000000012b6cc	stp	xzr, xzr, [sp, #0x10]
000000000012b6d0	str	x8, [sp, #0x8]
000000000012b6d4	cmp	x22, x21
000000000012b6d8	b.eq	0x12b72c
000000000012b6dc	adrp	x20, 1359 ; 0x67a000
000000000012b6e0	ldr	x20, [x20, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000012b6e4	ldr	x21, [x22]
000000000012b6e8	add	x1, x21, #0x28
000000000012b6ec	stur	x1, [x29, #-0x38]
000000000012b6f0	add	x0, sp, #0x8
000000000012b6f4	sub	x3, x29, #0x38
000000000012b6f8	sub	x4, x29, #0x40
000000000012b6fc	mov	x2, x20
000000000012b700	bl	__ZNSt3__16__treeINS_12__value_typeIP7CDArrowP12RxnArrowCellEENS_19__map_value_compareIS3_S6_NS_4lessIS3_EELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
000000000012b704	str	x21, [x0, #0x28]
000000000012b708	add	x22, x22, #0x8
000000000012b70c	ldr	x8, [x19, #0x38]
000000000012b710	cmp	x22, x8
000000000012b714	b.ne	0x12b6e4
000000000012b718	b	0x12b72c
000000000012b71c	add	x8, sp, #0x8
000000000012b720	stp	xzr, xzr, [sp, #0x10]
000000000012b724	add	x8, x8, #0x8
000000000012b728	str	x8, [sp, #0x8]
000000000012b72c	add	x0, sp, #0x20
000000000012b730	add	x1, sp, #0x38
000000000012b734	bl	0x573688 ; symbol stub for: __ZN11CDObjectSetI8CDObjectE8SubtractERKS1_
000000000012b738	add	x19, x19, #0x18
000000000012b73c	ldr	x8, [sp, #0x30]
000000000012b740	cbz	x8, 0x12b784
000000000012b744	ldr	x20, [sp, #0x20]
000000000012b748	ldr	x1, [x20, #0x20]
000000000012b74c	add	x3, sp, #0x8
000000000012b750	mov	x2, x19
000000000012b754	bl	__ZN14RxnInterpreter20FindCellForConditionEPK8CDObjectRK11CDObjectSetI7CDArrowERNSt3__13mapIPS4_P12RxnArrowCellNS8_4lessISA_EENS8_9allocatorINS8_4pairIKSA_SC_EEEEEE
000000000012b758	cbz	x0, 0x12b774
000000000012b75c	ldr	x8, [x20, #0x20]
000000000012b760	add	x0, x0, #0x98
000000000012b764	stur	x8, [x29, #-0x38]
000000000012b768	sub	x1, x29, #0x38
000000000012b76c	sub	x2, x29, #0x38
000000000012b770	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000012b774	ldr	x1, [x20, #0x20]
000000000012b778	add	x0, sp, #0x20
000000000012b77c	bl	__ZN5CDSetI8CDObject16CDInstanceIDLessIS0_EE6removeEPS0_
000000000012b780	b	0x12b73c
000000000012b784	ldr	x1, [sp, #0x10]
000000000012b788	add	x0, sp, #0x8
000000000012b78c	bl	__ZNSt3__16__treeINS_12__value_typeIP7CDArrowP12RxnArrowCellEENS_19__map_value_compareIS3_S6_NS_4lessIS3_EELb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
000000000012b790	ldr	x1, [sp, #0x28]
000000000012b794	add	x0, sp, #0x20
000000000012b798	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000012b79c	ldr	x1, [sp, #0x40]
000000000012b7a0	add	x0, sp, #0x38
000000000012b7a4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000012b7a8	ldp	x29, x30, [sp, #0x90]
000000000012b7ac	ldp	x20, x19, [sp, #0x80]
000000000012b7b0	ldp	x22, x21, [sp, #0x70]
000000000012b7b4	ldp	x24, x23, [sp, #0x60]
000000000012b7b8	add	sp, sp, #0xa0
000000000012b7bc	ret
000000000012b7c0	b	0x12b7d8
000000000012b7c4	b	0x12b7f0
000000000012b7c8	mov	x19, x0
000000000012b7cc	b	0x12b800
000000000012b7d0	b	0x12b7d8
000000000012b7d4	b	0x12b7f0
000000000012b7d8	mov	x19, x0
000000000012b7dc	ldr	x1, [sp, #0x10]
000000000012b7e0	add	x0, sp, #0x8
000000000012b7e4	bl	__ZNSt3__16__treeINS_12__value_typeIP7CDArrowP12RxnArrowCellEENS_19__map_value_compareIS3_S6_NS_4lessIS3_EELb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
000000000012b7e8	b	0x12b7f4
000000000012b7ec	b	0x12b7f0
000000000012b7f0	mov	x19, x0
000000000012b7f4	ldr	x1, [sp, #0x28]
000000000012b7f8	add	x0, sp, #0x20
000000000012b7fc	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000012b800	ldr	x1, [sp, #0x40]
000000000012b804	add	x0, sp, #0x38
000000000012b808	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000012b80c	mov	x0, x19
000000000012b810	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `RxnInterpreter::GetAllSingleStepReactions() const`

- **符号原名**：`__ZNK14RxnInterpreter25GetAllSingleStepReactionsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：185 行

```asm
000000000012bccc	sub	sp, sp, #0x80
000000000012bcd0	stp	x28, x27, [sp, #0x20]
000000000012bcd4	stp	x26, x25, [sp, #0x30]
000000000012bcd8	stp	x24, x23, [sp, #0x40]
000000000012bcdc	stp	x22, x21, [sp, #0x50]
000000000012bce0	stp	x20, x19, [sp, #0x60]
000000000012bce4	stp	x29, x30, [sp, #0x70]
000000000012bce8	add	x29, sp, #0x70
000000000012bcec	mov	x19, x8
000000000012bcf0	stp	xzr, xzr, [x8]
000000000012bcf4	str	xzr, [x8, #0x10]
000000000012bcf8	add	x8, sp, #0x8
000000000012bcfc	add	x23, x8, #0x8
000000000012bd00	stp	xzr, xzr, [sp, #0x10]
000000000012bd04	str	x23, [sp, #0x8]
000000000012bd08	ldp	x24, x8, [x0, #0x60]
000000000012bd0c	cmp	x24, x8
000000000012bd10	b.eq	0x12bf48
000000000012bd14	mov	x20, x0
000000000012bd18	add	x21, x19, #0x10
000000000012bd1c	mov	x25, #0x7ffffffffffffff8
000000000012bd20	mov	x26, #0x1fffffffffffffff
000000000012bd24	ldr	x9, [x24]
000000000012bd28	ldp	x22, x9, [x9, #0x58]
000000000012bd2c	cmp	x22, x9
000000000012bd30	b.eq	0x12be00
000000000012bd34	ldp	x8, x9, [x19, #0x8]
000000000012bd38	cmp	x8, x9
000000000012bd3c	b.eq	0x12bd50
000000000012bd40	ldr	x9, [x22]
000000000012bd44	str	x9, [x8], #0x8
000000000012bd48	str	x8, [x19, #0x8]
000000000012bd4c	b	0x12bdd8
000000000012bd50	ldr	x9, [x19]
000000000012bd54	sub	x8, x8, x9
000000000012bd58	asr	x27, x8, #3
000000000012bd5c	add	x9, x27, #0x1
000000000012bd60	lsr	x10, x9, #61
000000000012bd64	cbnz	x10, 0x12bf74
000000000012bd68	asr	x10, x8, #2
000000000012bd6c	cmp	x10, x9
000000000012bd70	csel	x9, x10, x9, hi
000000000012bd74	cmp	x8, x25
000000000012bd78	csel	x1, x9, x26, lo
000000000012bd7c	cbz	x1, 0x12bd8c
000000000012bd80	mov	x0, x21
000000000012bd84	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP12RxnArrowCellEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000012bd88	b	0x12bd90
000000000012bd8c	mov	x0, #0x0
000000000012bd90	add	x9, x0, x27, lsl #3
000000000012bd94	ldr	x8, [x22]
000000000012bd98	mov	x10, x9
000000000012bd9c	str	x8, [x10], #0x8
000000000012bda0	ldp	x11, x8, [x19]
000000000012bda4	cmp	x8, x11
000000000012bda8	b.eq	0x12bdc0
000000000012bdac	ldr	x12, [x8, #-0x8]!
000000000012bdb0	str	x12, [x9, #-0x8]!
000000000012bdb4	cmp	x8, x11
000000000012bdb8	b.ne	0x12bdac
000000000012bdbc	ldr	x8, [x19]
000000000012bdc0	add	x11, x0, x1, lsl #3
000000000012bdc4	stp	x9, x10, [x19]
000000000012bdc8	str	x11, [x19, #0x10]
000000000012bdcc	cbz	x8, 0x12bdd8
000000000012bdd0	mov	x0, x8
000000000012bdd4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000012bdd8	add	x0, sp, #0x8
000000000012bddc	mov	x1, x22
000000000012bde0	mov	x2, x22
000000000012bde4	bl	__ZNSt3__16__treeIP12RxnArrowCellNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000012bde8	add	x22, x22, #0x8
000000000012bdec	ldr	x8, [x24]
000000000012bdf0	ldr	x8, [x8, #0x60]
000000000012bdf4	cmp	x22, x8
000000000012bdf8	b.ne	0x12bd34
000000000012bdfc	ldr	x8, [x20, #0x68]
000000000012be00	add	x24, x24, #0x8
000000000012be04	cmp	x24, x8
000000000012be08	b.ne	0x12bd24
000000000012be0c	ldr	x22, [x20, #0x60]
000000000012be10	cmp	x22, x8
000000000012be14	b.eq	0x12bf48
000000000012be18	mov	x24, #0x7ffffffffffffff8
000000000012be1c	mov	x25, #0x1fffffffffffffff
000000000012be20	ldr	x9, [x22]
000000000012be24	ldp	x26, x9, [x9, #0x70]
000000000012be28	cmp	x26, x9
000000000012be2c	b.eq	0x12bf3c
000000000012be30	ldr	x12, [sp, #0x10]
000000000012be34	cbz	x12, 0x12be80
000000000012be38	ldr	x8, [x26]
000000000012be3c	mov	x13, x23
000000000012be40	mov	x9, x12
000000000012be44	mov	x10, x13
000000000012be48	ldr	x11, [x12, #0x20]
000000000012be4c	add	x12, x12, #0x8
000000000012be50	cmp	x11, x8
000000000012be54	csel	x12, x12, x9, lo
000000000012be58	csel	x13, x13, x9, lo
000000000012be5c	ldr	x12, [x12]
000000000012be60	cbnz	x12, 0x12be40
000000000012be64	cmp	x13, x23
000000000012be68	b.eq	0x12be80
000000000012be6c	cmp	x11, x8
000000000012be70	csel	x9, x10, x9, lo
000000000012be74	ldr	x9, [x9, #0x20]
000000000012be78	cmp	x8, x9
000000000012be7c	b.hs	0x12bf24
000000000012be80	ldp	x8, x9, [x19, #0x8]
000000000012be84	cmp	x8, x9
000000000012be88	b.eq	0x12be9c
000000000012be8c	ldr	x9, [x26]
000000000012be90	str	x9, [x8], #0x8
000000000012be94	str	x8, [x19, #0x8]
000000000012be98	b	0x12bf24
000000000012be9c	ldr	x9, [x19]
000000000012bea0	sub	x8, x8, x9
000000000012bea4	asr	x27, x8, #3
000000000012bea8	add	x9, x27, #0x1
000000000012beac	lsr	x10, x9, #61
000000000012beb0	cbnz	x10, 0x12bf74
000000000012beb4	asr	x10, x8, #2
000000000012beb8	cmp	x10, x9
000000000012bebc	csel	x9, x10, x9, hi
000000000012bec0	cmp	x8, x24
000000000012bec4	csel	x1, x9, x25, lo
000000000012bec8	cbz	x1, 0x12bed8
000000000012becc	mov	x0, x21
000000000012bed0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP12RxnArrowCellEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000012bed4	b	0x12bedc
000000000012bed8	mov	x0, #0x0
000000000012bedc	add	x9, x0, x27, lsl #3
000000000012bee0	ldr	x8, [x26]
000000000012bee4	mov	x10, x9
000000000012bee8	str	x8, [x10], #0x8
000000000012beec	ldp	x11, x8, [x19]
000000000012bef0	cmp	x8, x11
000000000012bef4	b.eq	0x12bf0c
000000000012bef8	ldr	x12, [x8, #-0x8]!
000000000012befc	str	x12, [x9, #-0x8]!
000000000012bf00	cmp	x8, x11
000000000012bf04	b.ne	0x12bef8
000000000012bf08	ldr	x8, [x19]
000000000012bf0c	add	x11, x0, x1, lsl #3
000000000012bf10	stp	x9, x10, [x19]
000000000012bf14	str	x11, [x19, #0x10]
000000000012bf18	cbz	x8, 0x12bf24
000000000012bf1c	mov	x0, x8
000000000012bf20	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000012bf24	add	x26, x26, #0x8
000000000012bf28	ldr	x8, [x22]
000000000012bf2c	ldr	x8, [x8, #0x78]
000000000012bf30	cmp	x26, x8
000000000012bf34	b.ne	0x12be30
000000000012bf38	ldr	x8, [x20, #0x68]
000000000012bf3c	add	x22, x22, #0x8
000000000012bf40	cmp	x22, x8
000000000012bf44	b.ne	0x12be20
000000000012bf48	ldr	x1, [sp, #0x10]
000000000012bf4c	add	x0, sp, #0x8
000000000012bf50	bl	__ZNSt3__16__treeIP12RxnArrowCellNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000012bf54	ldp	x29, x30, [sp, #0x70]
000000000012bf58	ldp	x20, x19, [sp, #0x60]
000000000012bf5c	ldp	x22, x21, [sp, #0x50]
000000000012bf60	ldp	x24, x23, [sp, #0x40]
000000000012bf64	ldp	x26, x25, [sp, #0x30]
000000000012bf68	ldp	x28, x27, [sp, #0x20]
000000000012bf6c	add	sp, sp, #0x80
000000000012bf70	ret
000000000012bf74	mov	x0, x19
000000000012bf78	bl	__ZNKSt3__16vectorIP12RxnArrowCellNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
000000000012bf7c	brk	#0x1
000000000012bf80	b	0x12bf88
000000000012bf84	b	0x12bf88
000000000012bf88	mov	x20, x0
000000000012bf8c	ldr	x1, [sp, #0x10]
000000000012bf90	add	x0, sp, #0x8
000000000012bf94	bl	__ZNSt3__16__treeIP12RxnArrowCellNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000012bf98	ldr	x0, [x19]
000000000012bf9c	cbz	x0, 0x12bfa8
000000000012bfa0	str	x0, [x19, #0x8]
000000000012bfa4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000012bfa8	mov	x0, x20
000000000012bfac	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `RxnInterpreter::FindCellForCondition(CDObject const*, CDObjectSet<CDArrow> const&, std::__1::map<CDArrow*, RxnArrowCell*, std::__1::less<CDArrow*>, std::__1::allocator<std::__1::pair<CDArrow* const, RxnArrowCell*>>>&)`

- **符号原名**：`__ZN14RxnInterpreter20FindCellForConditionEPK8CDObjectRK11CDObjectSetI7CDArrowERNSt3__13mapIPS4_P12RxnArrowCellNS8_4lessISA_EENS8_9allocatorINS8_4pairIKSA_SC_EEEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：144 行

```asm
000000000012b814	sub	sp, sp, #0xe0
000000000012b818	stp	d15, d14, [sp, #0x60]
000000000012b81c	stp	d13, d12, [sp, #0x70]
000000000012b820	stp	d11, d10, [sp, #0x80]
000000000012b824	stp	d9, d8, [sp, #0x90]
000000000012b828	stp	x24, x23, [sp, #0xa0]
000000000012b82c	stp	x22, x21, [sp, #0xb0]
000000000012b830	stp	x20, x19, [sp, #0xc0]
000000000012b834	stp	x29, x30, [sp, #0xd0]
000000000012b838	add	x29, sp, #0xd0
000000000012b83c	ldr	x8, [x2, #0x10]
000000000012b840	cbz	x8, 0x12ba28
000000000012b844	mov	x20, x2
000000000012b848	str	xzr, [sp, #0x58]
000000000012b84c	ldr	x23, [x20], #0x8
000000000012b850	cmp	x23, x20
000000000012b854	b.eq	0x12ba28
000000000012b858	mov	x19, x3
000000000012b85c	mov	x21, x1
000000000012b860	mov	x22, #0x0
000000000012b864	fmov	d10, #0.50000000
000000000012b868	fmov	d11, #-1.00000000
000000000012b86c	ldr	x8, [x21]
000000000012b870	ldr	x9, [x8, #0x1d0]
000000000012b874	add	x8, sp, #0x20
000000000012b878	mov	x0, x21
000000000012b87c	blr	x9
000000000012b880	ldr	x0, [x23, #0x20]
000000000012b884	add	x8, sp, #0x8
000000000012b888	bl	__ZNK7CDArrow11GetMidPointEv
000000000012b88c	ldr	d1, [sp, #0x10]
000000000012b890	ldr	d0, [sp, #0x20]
000000000012b894	fcmp	d1, d0
000000000012b898	b.mi	0x12b8b0
000000000012b89c	ldr	d0, [sp, #0x30]
000000000012b8a0	fcmp	d1, d0
000000000012b8a4	fmov	d2, #-1.00000000
000000000012b8a8	fadd	d0, d0, d2
000000000012b8ac	fcsel	d0, d1, d0, lt
000000000012b8b0	ldr	d1, [sp, #0x8]
000000000012b8b4	ldr	d2, [sp, #0x28]
000000000012b8b8	fcmp	d1, d2
000000000012b8bc	b.mi	0x12b8d4
000000000012b8c0	ldr	d2, [sp, #0x38]
000000000012b8c4	fcmp	d1, d2
000000000012b8c8	fmov	d3, #-1.00000000
000000000012b8cc	fadd	d2, d2, d3
000000000012b8d0	fcsel	d2, d1, d2, lt
000000000012b8d4	stp	d2, d0, [sp, #0x40]
000000000012b8d8	str	xzr, [sp, #0x50]
000000000012b8dc	ldr	x0, [x23, #0x20]
000000000012b8e0	add	x8, sp, #0x20
000000000012b8e4	bl	__ZNK7CDArrow21GetApparentStartPointEv
000000000012b8e8	ldr	x0, [x23, #0x20]
000000000012b8ec	add	x8, sp, #0x8
000000000012b8f0	bl	__ZNK7CDArrow20GetApparentTailPointEv
000000000012b8f4	add	x0, sp, #0x40
000000000012b8f8	add	x1, sp, #0x20
000000000012b8fc	add	x2, sp, #0x8
000000000012b900	bl	__ZN2cs26DistSquaredToLineSegment2DINS_15PointTemplate3DIdEEEEdRKT_S5_S5_
000000000012b904	fmov	d8, d0
000000000012b908	ldr	x8, [x21]
000000000012b90c	ldr	x9, [x8, #0x1d0]
000000000012b910	add	x8, sp, #0x20
000000000012b914	mov	x0, x21
000000000012b918	blr	x9
000000000012b91c	ldp	d1, d0, [sp, #0x20]
000000000012b920	ldp	d3, d2, [sp, #0x30]
000000000012b924	fadd	d0, d0, d2
000000000012b928	fmul	d12, d0, d10
000000000012b92c	fadd	d0, d1, d3
000000000012b930	fmul	d13, d0, d10
000000000012b934	ldr	x0, [x23, #0x20]
000000000012b938	ldp	d14, d15, [x0, #0x1a0]
000000000012b93c	ldr	d9, [x0, #0x1b0]
000000000012b940	add	x8, sp, #0x8
000000000012b944	bl	__ZNK7CDArrow12GetTailPointEv
000000000012b948	fsub	d0, d14, d12
000000000012b94c	fsub	d1, d15, d13
000000000012b950	fmul	d1, d1, d1
000000000012b954	fmadd	d0, d0, d0, d1
000000000012b958	fmadd	d0, d9, d9, d0
000000000012b95c	ldp	d1, d2, [sp, #0x8]
000000000012b960	fsub	d3, d1, d12
000000000012b964	fsub	d4, d2, d13
000000000012b968	fmul	d4, d4, d4
000000000012b96c	fmadd	d3, d3, d3, d4
000000000012b970	ldr	d4, [sp, #0x18]
000000000012b974	fmadd	d3, d4, d4, d3
000000000012b978	fsub	d1, d1, d14
000000000012b97c	fsub	d2, d2, d15
000000000012b980	fmul	d2, d2, d2
000000000012b984	fmadd	d1, d1, d1, d2
000000000012b988	fsub	d2, d4, d9
000000000012b98c	fmadd	d1, d2, d2, d1
000000000012b990	fadd	d2, d3, d1
000000000012b994	fadd	d1, d0, d1
000000000012b998	fcmp	d0, d2
000000000012b99c	fccmp	d3, d1, #0x0, mi
000000000012b9a0	b.pl	0x12b9c0
000000000012b9a4	fcmp	d11, #0.0
000000000012b9a8	b.mi	0x12b9b4
000000000012b9ac	fcmp	d11, d8
000000000012b9b0	b.le	0x12b9c0
000000000012b9b4	ldr	x22, [x23, #0x20]
000000000012b9b8	str	x22, [sp, #0x58]
000000000012b9bc	fmov	d11, d8
000000000012b9c0	ldr	x9, [x23, #0x8]
000000000012b9c4	cbz	x9, 0x12b9d8
000000000012b9c8	mov	x8, x9
000000000012b9cc	ldr	x9, [x9]
000000000012b9d0	cbnz	x9, 0x12b9c8
000000000012b9d4	b	0x12b9ec
000000000012b9d8	ldr	x8, [x23, #0x10]
000000000012b9dc	ldr	x9, [x8]
000000000012b9e0	cmp	x9, x23
000000000012b9e4	mov	x23, x8
000000000012b9e8	b.ne	0x12b9d8
000000000012b9ec	mov	x23, x8
000000000012b9f0	cmp	x8, x20
000000000012b9f4	b.ne	0x12b86c
000000000012b9f8	cbz	x22, 0x12ba28
000000000012b9fc	add	x8, sp, #0x58
000000000012ba00	str	x8, [sp, #0x20]
000000000012ba04	adrp	x2, 1359 ; 0x67a000
000000000012ba08	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000012ba0c	add	x1, sp, #0x58
000000000012ba10	add	x3, sp, #0x20
000000000012ba14	add	x4, sp, #0x40
000000000012ba18	mov	x0, x19
000000000012ba1c	bl	__ZNSt3__16__treeINS_12__value_typeIP7CDArrowP12RxnArrowCellEENS_19__map_value_compareIS3_S6_NS_4lessIS3_EELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
000000000012ba20	ldr	x0, [x0, #0x28]
000000000012ba24	b	0x12ba2c
000000000012ba28	mov	x0, #0x0
000000000012ba2c	ldp	x29, x30, [sp, #0xd0]
000000000012ba30	ldp	x20, x19, [sp, #0xc0]
000000000012ba34	ldp	x22, x21, [sp, #0xb0]
000000000012ba38	ldp	x24, x23, [sp, #0xa0]
000000000012ba3c	ldp	d9, d8, [sp, #0x90]
000000000012ba40	ldp	d11, d10, [sp, #0x80]
000000000012ba44	ldp	d13, d12, [sp, #0x70]
000000000012ba48	ldp	d15, d14, [sp, #0x60]
000000000012ba4c	add	sp, sp, #0xe0
000000000012ba50	ret
```

### `RxnInterpreter::FindAllReactionArrows(CdSelection const&)`

- **符号原名**：`__ZN14RxnInterpreter21FindAllReactionArrowsERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：117 行

```asm
000000000012a2a8	sub	sp, sp, #0xb0
000000000012a2ac	stp	d9, d8, [sp, #0x50]
000000000012a2b0	stp	x26, x25, [sp, #0x60]
000000000012a2b4	stp	x24, x23, [sp, #0x70]
000000000012a2b8	stp	x22, x21, [sp, #0x80]
000000000012a2bc	stp	x20, x19, [sp, #0x90]
000000000012a2c0	stp	x29, x30, [sp, #0xa0]
000000000012a2c4	add	x29, sp, #0xa0
000000000012a2c8	mov	x20, x1
000000000012a2cc	mov	x19, x0
000000000012a2d0	mov	x0, x1
000000000012a2d4	bl	__ZNK11CdSelection19RefreshCachedArrowsEv
000000000012a2d8	ldr	x21, [x20, #0x30]
000000000012a2dc	mov	x0, x20
000000000012a2e0	bl	__ZNK11CdSelection22RefreshCachedFragmentsEv
000000000012a2e4	ldr	x23, [x21], #0x8
000000000012a2e8	cmp	x23, x21
000000000012a2ec	b.eq	0x12a45c
000000000012a2f0	ldr	x20, [x20, #0xa0]
000000000012a2f4	add	x22, x20, #0x8
000000000012a2f8	add	x19, x19, #0x18
000000000012a2fc	adrp	x8, 1118 ; 0x588000
000000000012a300	ldr	d8, [x8, #0x580]
000000000012a304	ldr	x0, [x23, #0x20]
000000000012a308	ldr	w8, [x0, #0x220]
000000000012a30c	cmn	w8, #0x1
000000000012a310	b.ne	0x12a320
000000000012a314	ldr	w8, [x0, #0x224]
000000000012a318	cmn	w8, #0x1
000000000012a31c	b.eq	0x12a35c
000000000012a320	ldr	x9, [x23, #0x8]
000000000012a324	cbz	x9, 0x12a338
000000000012a328	mov	x8, x9
000000000012a32c	ldr	x9, [x9]
000000000012a330	cbnz	x9, 0x12a328
000000000012a334	b	0x12a34c
000000000012a338	ldr	x8, [x23, #0x10]
000000000012a33c	ldr	x9, [x8]
000000000012a340	cmp	x9, x23
000000000012a344	mov	x23, x8
000000000012a348	b.ne	0x12a338
000000000012a34c	mov	x23, x8
000000000012a350	cmp	x8, x21
000000000012a354	b.ne	0x12a304
000000000012a358	b	0x12a45c
000000000012a35c	ldr	d0, [x0, #0x168]
000000000012a360	fcmp	d0, #0.0
000000000012a364	b.eq	0x12a320
000000000012a368	ldr	w8, [x0, #0x150]
000000000012a36c	sub	w9, w8, #0x2
000000000012a370	cmp	w9, #0x3
000000000012a374	b.lo	0x12a3ac
000000000012a378	cmp	w8, #0x1
000000000012a37c	ldr	w9, [x0, #0x154]
000000000012a380	ccmp	w9, #0x1, #0x0, eq
000000000012a384	cset	w8, ne
000000000012a388	sub	w10, w9, #0x3
000000000012a38c	cmp	w10, #0x2
000000000012a390	cset	w10, lo
000000000012a394	and	w10, w8, w10
000000000012a398	cmp	w9, #0x2
000000000012a39c	cset	w9, eq
000000000012a3a0	tbnz	w10, #0x0, 0x12a3ac
000000000012a3a4	and	w8, w8, w9
000000000012a3a8	cbz	w8, 0x12a320
000000000012a3ac	ldr	d0, [x0, #0x160]
000000000012a3b0	fcmp	d0, d8
000000000012a3b4	b.ge	0x12a320
000000000012a3b8	ldr	x8, [x0]
000000000012a3bc	ldr	x9, [x8, #0x1d0]
000000000012a3c0	add	x8, sp, #0x28
000000000012a3c4	blr	x9
000000000012a3c8	ldr	x24, [x20]
000000000012a3cc	cmp	x24, x22
000000000012a3d0	b.eq	0x12a440
000000000012a3d4	mov	w25, #0x0
000000000012a3d8	ldr	x0, [x24, #0x20]
000000000012a3dc	ldr	x8, [x0]
000000000012a3e0	ldr	x9, [x8, #0x1d0]
000000000012a3e4	add	x8, sp, #0x8
000000000012a3e8	blr	x9
000000000012a3ec	add	x0, sp, #0x28
000000000012a3f0	add	x1, sp, #0x8
000000000012a3f4	bl	__ZNK2cs12RectTemplateIdE8IsWithinES1_
000000000012a3f8	ldr	x8, [x24, #0x8]
000000000012a3fc	mov	x9, x24
000000000012a400	cbz	x8, 0x12a414
000000000012a404	mov	x24, x8
000000000012a408	ldr	x8, [x8]
000000000012a40c	cbnz	x8, 0x12a404
000000000012a410	b	0x12a428
000000000012a414	ldr	x24, [x9, #0x10]
000000000012a418	ldr	x8, [x24]
000000000012a41c	cmp	x8, x9
000000000012a420	mov	x9, x24
000000000012a424	b.ne	0x12a414
000000000012a428	orr	w25, w0, w25
000000000012a42c	cmp	x24, x22
000000000012a430	b.eq	0x12a43c
000000000012a434	eor	w8, w25, #0x1
000000000012a438	tbnz	w8, #0x0, 0x12a3d8
000000000012a43c	tbnz	w25, #0x0, 0x12a320
000000000012a440	ldr	x8, [x23, #0x20]
000000000012a444	str	x8, [sp, #0x48]
000000000012a448	add	x1, sp, #0x48
000000000012a44c	add	x2, sp, #0x48
000000000012a450	mov	x0, x19
000000000012a454	bl	__ZNSt3__16__treeIP7CDArrow16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000012a458	b	0x12a320
000000000012a45c	ldp	x29, x30, [sp, #0xa0]
000000000012a460	ldp	x20, x19, [sp, #0x90]
000000000012a464	ldp	x22, x21, [sp, #0x80]
000000000012a468	ldp	x24, x23, [sp, #0x70]
000000000012a46c	ldp	x26, x25, [sp, #0x60]
000000000012a470	ldp	d9, d8, [sp, #0x50]
000000000012a474	add	sp, sp, #0xb0
000000000012a478	ret
```

### `RxnInterpreter::GetHashString() const`

- **符号原名**：`__ZNK14RxnInterpreter13GetHashStringEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：108 行

```asm
000000000012e050	sub	sp, sp, #0x160
000000000012e054	stp	x24, x23, [sp, #0x120]
000000000012e058	stp	x22, x21, [sp, #0x130]
000000000012e05c	stp	x20, x19, [sp, #0x140]
000000000012e060	stp	x29, x30, [sp, #0x150]
000000000012e064	add	x29, sp, #0x150
000000000012e068	mov	x20, x0
000000000012e06c	mov	x19, x8
000000000012e070	add	x0, sp, #0x18
000000000012e074	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
000000000012e078	mov	x0, x20
000000000012e07c	bl	__ZNK14RxnInterpreter10GetSchemesEv
000000000012e080	ldp	x21, x22, [x0]
000000000012e084	cmp	x21, x22
000000000012e088	b.eq	0x12e0d8
000000000012e08c	mov	x23, sp
000000000012e090	mov	x8, sp
000000000012e094	mov	x0, x21
000000000012e098	bl	__ZNK9RxnScheme13GetHashStringEv
000000000012e09c	ldrb	w8, [sp, #0x17]
000000000012e0a0	sxtb	w9, w8
000000000012e0a4	ldp	x10, x11, [sp]
000000000012e0a8	cmp	w9, #0x0
000000000012e0ac	csel	x1, x10, x23, lt
000000000012e0b0	csel	x2, x11, x8, lt
000000000012e0b4	add	x0, sp, #0x18
000000000012e0b8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000012e0bc	ldrsb	w8, [sp, #0x17]
000000000012e0c0	tbz	w8, #0x1f, 0x12e0cc
000000000012e0c4	ldr	x0, [sp]
000000000012e0c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000012e0cc	add	x21, x21, #0x20
000000000012e0d0	cmp	x21, x22
000000000012e0d4	b.ne	0x12e090
000000000012e0d8	mov	x0, x20
000000000012e0dc	bl	__ZNK14RxnInterpreter21GetAllRxnReactionStepEv
000000000012e0e0	ldp	x20, x21, [x0]
000000000012e0e4	cmp	x20, x21
000000000012e0e8	b.eq	0x12e138
000000000012e0ec	mov	x22, sp
000000000012e0f0	mov	x8, sp
000000000012e0f4	mov	x0, x20
000000000012e0f8	bl	__ZNK15RxnReactionStep13GetHashStringEv
000000000012e0fc	ldrb	w8, [sp, #0x17]
000000000012e100	sxtb	w9, w8
000000000012e104	ldp	x10, x11, [sp]
000000000012e108	cmp	w9, #0x0
000000000012e10c	csel	x1, x10, x22, lt
000000000012e110	csel	x2, x11, x8, lt
000000000012e114	add	x0, sp, #0x18
000000000012e118	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000012e11c	ldrsb	w8, [sp, #0x17]
000000000012e120	tbz	w8, #0x1f, 0x12e12c
000000000012e124	ldr	x0, [sp]
000000000012e128	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000012e12c	add	x20, x20, #0xe0
000000000012e130	cmp	x20, x21
000000000012e134	b.ne	0x12e0f0
000000000012e138	add	x21, sp, #0x18
000000000012e13c	add	x20, x21, #0x8
000000000012e140	mov	x8, x19
000000000012e144	mov	x0, x20
000000000012e148	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
000000000012e14c	adrp	x19, 1356 ; 0x67a000
000000000012e150	ldr	x19, [x19, #0x9f0] ; literal pool symbol address: __ZTTNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000012e154	ldr	x8, [x19]
000000000012e158	str	x8, [sp, #0x18]
000000000012e15c	ldr	x9, [x19, #0x18]
000000000012e160	ldur	x8, [x8, #-0x18]
000000000012e164	str	x9, [x21, x8]
000000000012e168	adrp	x8, 1356 ; 0x67a000
000000000012e16c	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000012e170	add	x8, x8, #0x10
000000000012e174	str	x8, [sp, #0x20]
000000000012e178	ldrsb	w8, [sp, #0x77]
000000000012e17c	tbz	w8, #0x1f, 0x12e188
000000000012e180	ldr	x0, [sp, #0x60]
000000000012e184	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000012e188	mov	x0, x20
000000000012e18c	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
000000000012e190	add	x1, x19, #0x8
000000000012e194	add	x19, sp, #0x18
000000000012e198	add	x0, sp, #0x18
000000000012e19c	bl	0x57568c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
000000000012e1a0	add	x0, x19, #0x70
000000000012e1a4	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000012e1a8	ldp	x29, x30, [sp, #0x150]
000000000012e1ac	ldp	x20, x19, [sp, #0x140]
000000000012e1b0	ldp	x22, x21, [sp, #0x130]
000000000012e1b4	ldp	x24, x23, [sp, #0x120]
000000000012e1b8	add	sp, sp, #0x160
000000000012e1bc	ret
000000000012e1c0	b	0x12e1ec
000000000012e1c4	b	0x12e1ec
000000000012e1c8	b	0x12e1ec
000000000012e1cc	b	0x12e1d4
000000000012e1d0	b	0x12e1ec
000000000012e1d4	mov	x19, x0
000000000012e1d8	ldrsb	w8, [sp, #0x17]
000000000012e1dc	tbz	w8, #0x1f, 0x12e1f0
000000000012e1e0	ldr	x0, [sp]
000000000012e1e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000012e1e8	b	0x12e1f0
000000000012e1ec	mov	x19, x0
000000000012e1f0	add	x0, sp, #0x18
000000000012e1f4	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
000000000012e1f8	mov	x0, x19
000000000012e1fc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `RxnInterpreter::RxnInterpreter(CdSelection const&)`

- **符号原名**：`__ZN14RxnInterpreterC2ERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：80 行

```asm
0000000000129e04	sub	sp, sp, #0x60
0000000000129e08	stp	x26, x25, [sp, #0x10]
0000000000129e0c	stp	x24, x23, [sp, #0x20]
0000000000129e10	stp	x22, x21, [sp, #0x30]
0000000000129e14	stp	x20, x19, [sp, #0x40]
0000000000129e18	stp	x29, x30, [sp, #0x50]
0000000000129e1c	add	x29, sp, #0x50
0000000000129e20	mov	x23, x1
0000000000129e24	mov	x19, x0
0000000000129e28	mov	x8, x0
0000000000129e2c	str	xzr, [x8, #0x8]!
0000000000129e30	str	xzr, [x0, #0x10]
0000000000129e34	str	x8, [x0]
0000000000129e38	mov	x8, x0
0000000000129e3c	str	xzr, [x8, #0x20]!
0000000000129e40	mov	x20, x0
0000000000129e44	str	x8, [x20, #0x18]!
0000000000129e48	movi.2d	v0, #0000000000000000
0000000000129e4c	mov	x21, x0
0000000000129e50	str	q0, [x21, #0x30]!
0000000000129e54	str	xzr, [x0, #0x28]
0000000000129e58	add	x22, x0, #0x48
0000000000129e5c	add	x24, x0, #0x78
0000000000129e60	mov	x25, x0
0000000000129e64	str	q0, [x25, #0x90]!
0000000000129e68	stp	q0, q0, [x0, #0x40]
0000000000129e6c	stp	q0, q0, [x0, #0x60]
0000000000129e70	str	q0, [x0, #0x80]
0000000000129e74	str	xzr, [x0, #0xa0]
0000000000129e78	mov	x0, x1
0000000000129e7c	bl	__ZNK11CdSelection18ValidateAllObjectsEv
0000000000129e80	mov	x0, x23
0000000000129e84	bl	__ZNK11CdSelection14FindMedianBondEv
0000000000129e88	adrp	x8, 1447 ; 0x6d0000
0000000000129e8c	str	d0, [x8, #0x5a0]
0000000000129e90	mov	x0, x19
0000000000129e94	mov	x1, x23
0000000000129e98	bl	__ZN14RxnInterpreter16FindAllPlusCellsERK11CdSelection
0000000000129e9c	mov	x0, x19
0000000000129ea0	mov	x1, x23
0000000000129ea4	bl	__ZN14RxnInterpreter21FindAllReactionArrowsERK11CdSelection
0000000000129ea8	mov	x0, x19
0000000000129eac	mov	x1, x23
0000000000129eb0	bl	__ZN14RxnInterpreter16FindAllFragmentsERK11CdSelection
0000000000129eb4	mov	x0, x19
0000000000129eb8	mov	x1, x23
0000000000129ebc	mov	x2, x19
0000000000129ec0	mov	x3, x20
0000000000129ec4	bl	__ZN14RxnInterpreter6CreateERK11CdSelectionRK11CDObjectSetI8CDObjectERKS3_I7CDArrowE
0000000000129ec8	mov	x0, x19
0000000000129ecc	ldp	x29, x30, [sp, #0x50]
0000000000129ed0	ldp	x20, x19, [sp, #0x40]
0000000000129ed4	ldp	x22, x21, [sp, #0x30]
0000000000129ed8	ldp	x24, x23, [sp, #0x20]
0000000000129edc	ldp	x26, x25, [sp, #0x10]
0000000000129ee0	add	sp, sp, #0x60
0000000000129ee4	ret
0000000000129ee8	mov	x23, x0
0000000000129eec	str	x25, [sp, #0x8]
0000000000129ef0	add	x0, sp, #0x8
0000000000129ef4	bl	__ZNSt3__16vectorI9RxnSchemeNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000129ef8	str	x24, [sp, #0x8]
0000000000129efc	add	x0, sp, #0x8
0000000000129f00	bl	__ZNSt3__16vectorI15RxnReactionStepNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000129f04	ldr	x0, [x19, #0x60]
0000000000129f08	cbz	x0, 0x129f14
0000000000129f0c	str	x0, [x19, #0x68]
0000000000129f10	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000129f14	mov	x0, x22
0000000000129f18	mov	x1, x21
0000000000129f1c	mov	x2, x19
0000000000129f20	bl	__ZN14RxnInterpreterC2ERK11CdSelection.cold.1
0000000000129f24	ldr	x1, [x19, #0x20]
0000000000129f28	mov	x0, x20
0000000000129f2c	bl	__ZNSt3__16__treeIP7CDArrow16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000129f30	ldr	x1, [x19, #0x8]
0000000000129f34	mov	x0, x19
0000000000129f38	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000129f3c	mov	x0, x23
0000000000129f40	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `RxnInterpreter::~RxnInterpreter()`

- **符号原名**：`__ZN14RxnInterpreterD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：78 行

```asm
000000000012b378	sub	sp, sp, #0x30
000000000012b37c	stp	x20, x19, [sp, #0x10]
000000000012b380	stp	x29, x30, [sp, #0x20]
000000000012b384	add	x29, sp, #0x20
000000000012b388	mov	x19, x0
000000000012b38c	ldp	x20, x8, [x0, #0x30]
000000000012b390	cmp	x20, x8
000000000012b394	b.eq	0x12b3c0
000000000012b398	ldr	x0, [x20]
000000000012b39c	cbz	x0, 0x12b3b0
000000000012b3a0	ldr	x8, [x0]
000000000012b3a4	ldr	x8, [x8, #0x8]
000000000012b3a8	blr	x8
000000000012b3ac	ldr	x8, [x19, #0x38]
000000000012b3b0	add	x20, x20, #0x8
000000000012b3b4	cmp	x20, x8
000000000012b3b8	b.ne	0x12b398
000000000012b3bc	ldr	x20, [x19, #0x30]
000000000012b3c0	str	x20, [x19, #0x38]
000000000012b3c4	ldp	x20, x8, [x19, #0x48]
000000000012b3c8	cmp	x20, x8
000000000012b3cc	b.eq	0x12b3f8
000000000012b3d0	ldr	x0, [x20]
000000000012b3d4	cbz	x0, 0x12b3e8
000000000012b3d8	ldr	x8, [x0]
000000000012b3dc	ldr	x8, [x8, #0x8]
000000000012b3e0	blr	x8
000000000012b3e4	ldr	x8, [x19, #0x50]
000000000012b3e8	add	x20, x20, #0x8
000000000012b3ec	cmp	x20, x8
000000000012b3f0	b.ne	0x12b3d0
000000000012b3f4	ldr	x20, [x19, #0x48]
000000000012b3f8	str	x20, [x19, #0x50]
000000000012b3fc	ldp	x20, x8, [x19, #0x60]
000000000012b400	cmp	x20, x8
000000000012b404	b.eq	0x12b430
000000000012b408	ldr	x0, [x20]
000000000012b40c	cbz	x0, 0x12b420
000000000012b410	ldr	x8, [x0]
000000000012b414	ldr	x8, [x8, #0x8]
000000000012b418	blr	x8
000000000012b41c	ldr	x8, [x19, #0x68]
000000000012b420	add	x20, x20, #0x8
000000000012b424	cmp	x20, x8
000000000012b428	b.ne	0x12b408
000000000012b42c	ldr	x20, [x19, #0x60]
000000000012b430	str	x20, [x19, #0x68]
000000000012b434	add	x8, x19, #0x90
000000000012b438	str	x8, [sp, #0x8]
000000000012b43c	add	x0, sp, #0x8
000000000012b440	bl	__ZNSt3__16vectorI9RxnSchemeNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000012b444	add	x8, x19, #0x78
000000000012b448	str	x8, [sp, #0x8]
000000000012b44c	add	x0, sp, #0x8
000000000012b450	bl	__ZNSt3__16vectorI15RxnReactionStepNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000012b454	ldr	x0, [x19, #0x60]
000000000012b458	cbz	x0, 0x12b464
000000000012b45c	str	x0, [x19, #0x68]
000000000012b460	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000012b464	ldr	x0, [x19, #0x48]
000000000012b468	cbz	x0, 0x12b474
000000000012b46c	str	x0, [x19, #0x50]
000000000012b470	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000012b474	ldr	x0, [x19, #0x30]
000000000012b478	cbz	x0, 0x12b484
000000000012b47c	str	x0, [x19, #0x38]
000000000012b480	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000012b484	add	x0, x19, #0x18
000000000012b488	ldr	x1, [x19, #0x20]
000000000012b48c	bl	__ZNSt3__16__treeIP7CDArrow16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000012b490	ldr	x1, [x19, #0x8]
000000000012b494	mov	x0, x19
000000000012b498	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000012b49c	mov	x0, x19
000000000012b4a0	ldp	x29, x30, [sp, #0x20]
000000000012b4a4	ldp	x20, x19, [sp, #0x10]
000000000012b4a8	add	sp, sp, #0x30
000000000012b4ac	ret
```

### `RxnInterpreter::GetAllRxnReactionStep() const`

- **符号原名**：`__ZNK14RxnInterpreter21GetAllRxnReactionStepEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：58 行

```asm
000000000012bfb0	sub	sp, sp, #0x1f0
000000000012bfb4	stp	x22, x21, [sp, #0x1c0]
000000000012bfb8	stp	x20, x19, [sp, #0x1d0]
000000000012bfbc	stp	x29, x30, [sp, #0x1e0]
000000000012bfc0	add	x29, sp, #0x1e0
000000000012bfc4	mov	x19, x0
000000000012bfc8	ldp	x8, x9, [x19, #0x78]!
000000000012bfcc	cmp	x8, x9
000000000012bfd0	b.eq	0x12bfec
000000000012bfd4	mov	x0, x19
000000000012bfd8	ldp	x29, x30, [sp, #0x1e0]
000000000012bfdc	ldp	x20, x19, [sp, #0x1d0]
000000000012bfe0	ldp	x22, x21, [sp, #0x1c0]
000000000012bfe4	add	sp, sp, #0x1f0
000000000012bfe8	ret
000000000012bfec	mov	x20, x0
000000000012bff0	ldr	x21, [x0, #0x30]
000000000012bff4	ldr	x8, [x20, #0x38]
000000000012bff8	cmp	x21, x8
000000000012bffc	b.eq	0x12bfd4
000000000012c000	ldr	x1, [x21]
000000000012c004	add	x8, sp, #0xe0
000000000012c008	mov	x0, x20
000000000012c00c	bl	__ZNK14RxnInterpreter20BuildRxnReactionStepEP12RxnArrowCell
000000000012c010	ldp	x8, x9, [sp, #0xe0]
000000000012c014	cmp	x8, x9
000000000012c018	b.ne	0x12c040
000000000012c01c	ldp	x8, x9, [sp, #0xf8]
000000000012c020	cmp	x8, x9
000000000012c024	b.ne	0x12c040
000000000012c028	ldp	x8, x9, [sp, #0x140]
000000000012c02c	cmp	x8, x9
000000000012c030	b.ne	0x12c040
000000000012c034	ldp	x8, x9, [sp, #0x158]
000000000012c038	cmp	x8, x9
000000000012c03c	b.eq	0x12c064
000000000012c040	ldr	x1, [x21]
000000000012c044	mov	x8, sp
000000000012c048	mov	x0, x20
000000000012c04c	bl	__ZNK14RxnInterpreter20BuildRxnReactionStepEP12RxnArrowCell
000000000012c050	mov	x1, sp
000000000012c054	mov	x0, x19
000000000012c058	bl	__ZNSt3__16vectorI15RxnReactionStepNS_9allocatorIS1_EEE9push_backB8ue170006EOS1_
000000000012c05c	mov	x0, sp
000000000012c060	bl	__ZN15RxnReactionStepD2Ev
000000000012c064	add	x0, sp, #0xe0
000000000012c068	bl	__ZN15RxnReactionStepD2Ev
000000000012c06c	add	x21, x21, #0x8
000000000012c070	b	0x12bff4
000000000012c074	mov	x19, x0
000000000012c078	mov	x0, sp
000000000012c07c	bl	__ZN15RxnReactionStepD2Ev
000000000012c080	b	0x12c088
000000000012c084	mov	x19, x0
000000000012c088	add	x0, sp, #0xe0
000000000012c08c	bl	__ZN15RxnReactionStepD2Ev
000000000012c090	mov	x0, x19
000000000012c094	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `RxnInterpreter::RemoveObjsOfARow(std::__1::vector<CDObject*, std::__1::allocator<CDObject*>>&, RxnRow*)`

- **符号原名**：`__ZN14RxnInterpreter16RemoveObjsOfARowERNSt3__16vectorIP8CDObjectNS0_9allocatorIS3_EEEEP6RxnRow`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：53 行

```asm
000000000012bba8	stp	x24, x23, [sp, #-0x40]!
000000000012bbac	stp	x22, x21, [sp, #0x10]
000000000012bbb0	stp	x20, x19, [sp, #0x20]
000000000012bbb4	stp	x29, x30, [sp, #0x30]
000000000012bbb8	add	x29, sp, #0x30
000000000012bbbc	ldr	x23, [x2, #0x40]
000000000012bbc0	add	x22, x2, #0x48
000000000012bbc4	cmp	x23, x22
000000000012bbc8	b.eq	0x12bc68
000000000012bbcc	mov	x19, x1
000000000012bbd0	ldr	x8, [x1, #0x8]
000000000012bbd4	ldr	x10, [x19]
000000000012bbd8	mov	x20, x8
000000000012bbdc	cmp	x10, x8
000000000012bbe0	b.eq	0x12bc08
000000000012bbe4	ldr	x9, [x23, #0x20]
000000000012bbe8	mov	x20, x10
000000000012bbec	ldr	x10, [x20]
000000000012bbf0	cmp	x10, x9
000000000012bbf4	b.eq	0x12bc08
000000000012bbf8	add	x20, x20, #0x8
000000000012bbfc	cmp	x20, x8
000000000012bc00	b.ne	0x12bbec
000000000012bc04	mov	x20, x8
000000000012bc08	cmp	x20, x8
000000000012bc0c	b.eq	0x12bc30
000000000012bc10	add	x1, x20, #0x8
000000000012bc14	subs	x21, x8, x1
000000000012bc18	b.eq	0x12bc28
000000000012bc1c	mov	x0, x20
000000000012bc20	mov	x2, x21
000000000012bc24	bl	0x575e9c ; symbol stub for: _memmove
000000000012bc28	add	x8, x20, x21
000000000012bc2c	str	x8, [x19, #0x8]
000000000012bc30	ldr	x10, [x23, #0x8]
000000000012bc34	cbz	x10, 0x12bc48
000000000012bc38	mov	x9, x10
000000000012bc3c	ldr	x10, [x10]
000000000012bc40	cbnz	x10, 0x12bc38
000000000012bc44	b	0x12bc5c
000000000012bc48	ldr	x9, [x23, #0x10]
000000000012bc4c	ldr	x10, [x9]
000000000012bc50	cmp	x10, x23
000000000012bc54	mov	x23, x9
000000000012bc58	b.ne	0x12bc48
000000000012bc5c	mov	x23, x9
000000000012bc60	cmp	x9, x22
000000000012bc64	b.ne	0x12bbd4
000000000012bc68	ldp	x29, x30, [sp, #0x30]
000000000012bc6c	ldp	x20, x19, [sp, #0x20]
000000000012bc70	ldp	x22, x21, [sp, #0x10]
000000000012bc74	ldp	x24, x23, [sp], #0x40
000000000012bc78	ret
```

### `RxnInterpreter::CheckAgainstOtherConditions(double, CDObject const*, std::__1::vector<CDObject*, std::__1::allocator<CDObject*>> const&) const`

- **符号原名**：`__ZNK14RxnInterpreter27CheckAgainstOtherConditionsEdPK8CDObjectRKNSt3__16vectorIPS0_NS3_9allocatorIS5_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：43 行

```asm
000000000012eda0	sub	sp, sp, #0x90
000000000012eda4	stp	x20, x19, [sp, #0x70]
000000000012eda8	stp	x29, x30, [sp, #0x80]
000000000012edac	add	x29, sp, #0x80
000000000012edb0	mov	x19, x2
000000000012edb4	mov	x0, x1
000000000012edb8	str	q0, [sp]
000000000012edbc	ldr	x8, [x1]
000000000012edc0	ldr	x9, [x8, #0x1d0]
000000000012edc4	sub	x8, x29, #0x30
000000000012edc8	blr	x9
000000000012edcc	ldp	x8, x9, [x19]
000000000012edd0	cmp	x8, x9
000000000012edd4	b.eq	0x12ee38
000000000012edd8	ldr	q0, [sp]
000000000012eddc	dup.2d	v0, v0[0]
000000000012ede0	str	q0, [sp]
000000000012ede4	add	x20, x8, #0x8
000000000012ede8	ldur	x0, [x20, #-0x8]
000000000012edec	ldr	x8, [x0]
000000000012edf0	ldr	x9, [x8, #0x1d0]
000000000012edf4	add	x8, sp, #0x10
000000000012edf8	blr	x9
000000000012edfc	ldp	q0, q1, [sp, #0x10]
000000000012ee00	ldr	q2, [sp]
000000000012ee04	fsub.2d	v0, v0, v2
000000000012ee08	fadd.2d	v1, v1, v2
000000000012ee0c	stp	q0, q1, [sp, #0x30]
000000000012ee10	sub	x0, x29, #0x30
000000000012ee14	add	x1, sp, #0x30
000000000012ee18	bl	__ZNK2cs12RectTemplateIdE8OverlapsERKS1_
000000000012ee1c	tbnz	w0, #0x0, 0x12ee3c
000000000012ee20	ldr	x8, [x19, #0x8]
000000000012ee24	add	x9, x20, #0x8
000000000012ee28	cmp	x20, x8
000000000012ee2c	mov	x20, x9
000000000012ee30	b.ne	0x12ede8
000000000012ee34	b	0x12ee3c
000000000012ee38	mov	w0, #0x0
000000000012ee3c	ldp	x29, x30, [sp, #0x80]
000000000012ee40	ldp	x20, x19, [sp, #0x70]
000000000012ee44	add	sp, sp, #0x90
000000000012ee48	ret
```

### `RxnInterpreter::IsASingleStepReaction() const`

- **符号原名**：`__ZNK14RxnInterpreter21IsASingleStepReactionEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
000000000012f6d0	stp	x22, x21, [sp, #-0x30]!
000000000012f6d4	stp	x20, x19, [sp, #0x10]
000000000012f6d8	stp	x29, x30, [sp, #0x20]
000000000012f6dc	add	x29, sp, #0x20
000000000012f6e0	mov	x19, x0
000000000012f6e4	bl	__ZNK14RxnInterpreter21GetAllRxnReactionStepEv
000000000012f6e8	ldp	x9, x8, [x0]
000000000012f6ec	sub	x8, x8, x9
000000000012f6f0	asr	x8, x8, #5
000000000012f6f4	mov	x9, #0x6db7
000000000012f6f8	movk	x9, #0xb6db, lsl #16
000000000012f6fc	movk	x9, #0xdb6d, lsl #32
000000000012f700	movk	x9, #0x6db6, lsl #48
000000000012f704	mul	x20, x8, x9
000000000012f708	mov	x0, x19
000000000012f70c	bl	__ZNK14RxnInterpreter10GetSchemesEv
000000000012f710	ldp	x9, x8, [x0]
000000000012f714	sub	x8, x8, x9
000000000012f718	cmp	x8, #0x20
000000000012f71c	ccmp	x20, #0x1, #0x2, ls
000000000012f720	b.ls	0x12f72c
000000000012f724	mov	w0, #0x0
000000000012f728	b	0x12f750
000000000012f72c	mov	x0, x19
000000000012f730	bl	__ZNK14RxnInterpreter21GetAllRxnReactionStepEv
000000000012f734	ldp	x21, x20, [x0]
000000000012f738	mov	x0, x19
000000000012f73c	bl	__ZNK14RxnInterpreter10GetSchemesEv
000000000012f740	ldp	x9, x8, [x0]
000000000012f744	cmp	x8, x9
000000000012f748	ccmp	x20, x21, #0x0, eq
000000000012f74c	cset	w0, ne
000000000012f750	ldp	x29, x30, [sp, #0x20]
000000000012f754	ldp	x20, x19, [sp, #0x10]
000000000012f758	ldp	x22, x21, [sp], #0x30
000000000012f75c	ret
```

### `RxnInterpreter::AssignFirstLastArrowPlusForRow()`

- **符号原名**：`__ZN14RxnInterpreter30AssignFirstLastArrowPlusForRowEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
000000000012ba54	stp	x22, x21, [sp, #-0x30]!
000000000012ba58	stp	x20, x19, [sp, #0x10]
000000000012ba5c	stp	x29, x30, [sp, #0x20]
000000000012ba60	add	x29, sp, #0x20
000000000012ba64	ldp	x22, x8, [x0, #0x60]
000000000012ba68	cmp	x22, x8
000000000012ba6c	b.eq	0x12ba98
000000000012ba70	mov	x19, x0
000000000012ba74	add	x20, x0, #0x18
000000000012ba78	add	x21, x0, #0x48
000000000012ba7c	ldr	x0, [x22], #0x8
000000000012ba80	mov	x1, x20
000000000012ba84	mov	x2, x21
000000000012ba88	bl	__ZN6RxnRow24AssignFirstLastArrowPlusERK11CDObjectSetI7CDArrowERKNSt3__16vectorIP11RxnPlusCellNS5_9allocatorIS8_EEEE
000000000012ba8c	ldr	x8, [x19, #0x68]
000000000012ba90	cmp	x22, x8
000000000012ba94	b.ne	0x12ba7c
000000000012ba98	ldp	x29, x30, [sp, #0x20]
000000000012ba9c	ldp	x20, x19, [sp, #0x10]
000000000012baa0	ldp	x22, x21, [sp], #0x30
000000000012baa4	ret
```

### `RxnInterpreter::BuildPlusCells()`

- **符号原名**：`__ZN14RxnInterpreter14BuildPlusCellsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
000000000012bc7c	stp	x22, x21, [sp, #-0x30]!
000000000012bc80	stp	x20, x19, [sp, #0x10]
000000000012bc84	stp	x29, x30, [sp, #0x20]
000000000012bc88	add	x29, sp, #0x20
000000000012bc8c	ldp	x21, x8, [x0, #0x48]
000000000012bc90	cmp	x21, x8
000000000012bc94	b.eq	0x12bcbc
000000000012bc98	mov	x19, x0
000000000012bc9c	add	x20, x0, #0x60
000000000012bca0	ldr	x0, [x21], #0x8
000000000012bca4	mov	x1, x19
000000000012bca8	mov	x2, x20
000000000012bcac	bl	__ZN11RxnPlusCell6CreateERK11CDObjectSetI8CDObjectERNSt3__16vectorIP6RxnRowNS5_9allocatorIS8_EEEE
000000000012bcb0	ldr	x8, [x19, #0x50]
000000000012bcb4	cmp	x21, x8
000000000012bcb8	b.ne	0x12bca0
000000000012bcbc	ldp	x29, x30, [sp, #0x20]
000000000012bcc0	ldp	x20, x19, [sp, #0x10]
000000000012bcc4	ldp	x22, x21, [sp], #0x30
000000000012bcc8	ret
```

### `RxnInterpreter::IsAReaction() const`

- **符号原名**：`__ZNK14RxnInterpreter11IsAReactionEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
000000000012f760	stp	x22, x21, [sp, #-0x30]!
000000000012f764	stp	x20, x19, [sp, #0x10]
000000000012f768	stp	x29, x30, [sp, #0x20]
000000000012f76c	add	x29, sp, #0x20
000000000012f770	mov	x19, x0
000000000012f774	bl	__ZNK14RxnInterpreter21GetAllRxnReactionStepEv
000000000012f778	ldp	x21, x20, [x0]
000000000012f77c	mov	x0, x19
000000000012f780	bl	__ZNK14RxnInterpreter10GetSchemesEv
000000000012f784	ldp	x9, x8, [x0]
000000000012f788	cmp	x8, x9
000000000012f78c	ccmp	x20, x21, #0x0, eq
000000000012f790	cset	w0, ne
000000000012f794	ldp	x29, x30, [sp, #0x20]
000000000012f798	ldp	x20, x19, [sp, #0x10]
000000000012f79c	ldp	x22, x21, [sp], #0x30
000000000012f7a0	ret
```

### `RxnInterpreter::RxnInterpreter(CdSelection const&) (.cold.1)`

- **符号原名**：`__ZN14RxnInterpreterC2ERK11CdSelection.cold.1`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
0000000000572144	stp	x20, x19, [sp, #-0x20]!
0000000000572148	stp	x29, x30, [sp, #0x10]
000000000057214c	add	x29, sp, #0x10
0000000000572150	mov	x19, x2
0000000000572154	mov	x20, x1
0000000000572158	ldr	x0, [x0]
000000000057215c	cbz	x0, 0x572168
0000000000572160	str	x0, [x19, #0x50]
0000000000572164	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000572168	ldr	x0, [x20]
000000000057216c	cbz	x0, 0x572178
0000000000572170	str	x0, [x19, #0x38]
0000000000572174	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000572178	ldp	x29, x30, [sp, #0x10]
000000000057217c	ldp	x20, x19, [sp], #0x20
0000000000572180	ret
```

