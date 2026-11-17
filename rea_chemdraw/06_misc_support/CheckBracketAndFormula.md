# 类反汇编规范：`CheckBracketAndFormula`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CheckBracketAndFormula::CheckBracketAndFormula(Page const*, bool)` | 58 | Complex |
| `CheckBracketAndFormula::CheckBracketAndFormula(Page const*, bool)` | 1 | Trivial/Inline |
| `CheckBracketAndFormula::Release()` | 150 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CheckBracketAndFormula::Release()`

- **符号原名**：`__ZN22CheckBracketAndFormula7ReleaseEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：150 行

```asm
00000000003d0300	sub	sp, sp, #0x80
00000000003d0304	stp	x22, x21, [sp, #0x50]
00000000003d0308	stp	x20, x19, [sp, #0x60]
00000000003d030c	stp	x29, x30, [sp, #0x70]
00000000003d0310	add	x29, sp, #0x70
00000000003d0314	mov	x19, x0
00000000003d0318	ldr	x8, [x0]
00000000003d031c	add	x0, x8, #0x518
00000000003d0320	bl	__ZNK11CdSelection18GetBracketAnalyzerEv
00000000003d0324	add	x8, sp, #0x38
00000000003d0328	add	x8, x8, #0x8
00000000003d032c	stp	xzr, xzr, [sp, #0x40]
00000000003d0330	str	x8, [sp, #0x38]
00000000003d0334	ldp	x21, x8, [x0, #0x8]
00000000003d0338	cmp	x21, x8
00000000003d033c	b.eq	0x3d036c
00000000003d0340	mov	x20, x0
00000000003d0344	ldr	x8, [x21]
00000000003d0348	add	x1, x8, #0x48
00000000003d034c	add	x0, sp, #0x38
00000000003d0350	bl	__ZN5CDSetI6CDBond16CDInstanceIDLessIS0_EE5UnionERKS3_
00000000003d0354	add	x21, x21, #0x8
00000000003d0358	ldr	x8, [x20, #0x10]
00000000003d035c	cmp	x21, x8
00000000003d0360	b.ne	0x3d0344
00000000003d0364	ldr	x8, [sp, #0x48]
00000000003d0368	b	0x3d0370
00000000003d036c	mov	x8, #0x0
00000000003d0370	ldr	x9, [x19, #0x18]
00000000003d0374	cmp	x9, x8
00000000003d0378	b.ne	0x3d038c
00000000003d037c	add	x0, x19, #0x8
00000000003d0380	add	x1, sp, #0x38
00000000003d0384	bl	__ZNK5CDSetI6CDBond16CDInstanceIDLessIS0_EE8ContainsERKS3_
00000000003d0388	tbnz	w0, #0x0, 0x3d0394
00000000003d038c	mov	w8, #0x1
00000000003d0390	strb	w8, [x19, #0x39]
00000000003d0394	ldr	x8, [x19]
00000000003d0398	add	x0, x8, #0x518
00000000003d039c	bl	__ZNK11CdSelection11GetAnalyzerEv
00000000003d03a0	ldr	x8, [x0]
00000000003d03a4	ldr	x8, [x8, #0x38]
00000000003d03a8	mov	x1, #0x0
00000000003d03ac	blr	x8
00000000003d03b0	ldrsb	w8, [x0, #0x17]
00000000003d03b4	tbnz	w8, #0x1f, 0x3d03cc
00000000003d03b8	ldr	q0, [x0]
00000000003d03bc	ldr	x8, [x0, #0x10]
00000000003d03c0	str	x8, [sp, #0x30]
00000000003d03c4	str	q0, [sp, #0x20]
00000000003d03c8	b	0x3d03d8
00000000003d03cc	ldp	x1, x2, [x0]
00000000003d03d0	add	x0, sp, #0x20
00000000003d03d4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003d03d8	ldrb	w8, [x19, #0x3a]
00000000003d03dc	cbnz	w8, 0x3d0468
00000000003d03e0	ldrb	w9, [x19, #0x37]
00000000003d03e4	sxtb	w8, w9
00000000003d03e8	ldr	x10, [x19, #0x28]
00000000003d03ec	cmp	w8, #0x0
00000000003d03f0	csel	x2, x10, x9, lt
00000000003d03f4	ldrb	w8, [sp, #0x37]
00000000003d03f8	sxtb	w10, w8
00000000003d03fc	ldr	x11, [sp, #0x28]
00000000003d0400	cmp	w10, #0x0
00000000003d0404	csel	x8, x11, x8, lt
00000000003d0408	cmp	x2, x8
00000000003d040c	b.ne	0x3d0460
00000000003d0410	add	x8, x19, #0x20
00000000003d0414	ldr	x11, [sp, #0x20]
00000000003d0418	cmp	w10, #0x0
00000000003d041c	add	x10, sp, #0x20
00000000003d0420	csel	x1, x11, x10, lt
00000000003d0424	tbnz	w9, #0x7, 0x3d0454
00000000003d0428	cbz	x2, 0x3d0468
00000000003d042c	sub	x9, x9, #0x1
00000000003d0430	ldrb	w10, [x8], #0x1
00000000003d0434	ldrb	w11, [x1], #0x1
00000000003d0438	cmp	w10, w11
00000000003d043c	ccmp	x9, #0x0, #0x4, eq
00000000003d0440	sub	x9, x9, #0x1
00000000003d0444	b.ne	0x3d0430
00000000003d0448	cmp	w10, w11
00000000003d044c	b.ne	0x3d0460
00000000003d0450	b	0x3d0468
00000000003d0454	ldr	x0, [x8]
00000000003d0458	bl	0x575e84 ; symbol stub for: _memcmp
00000000003d045c	cbz	w0, 0x3d0468
00000000003d0460	mov	w8, #0x1
00000000003d0464	strb	w8, [x19, #0x38]
00000000003d0468	ldrb	w8, [x19, #0x39]
00000000003d046c	cbz	w8, 0x3d0494
00000000003d0470	adrp	x1, 610 ; 0x632000
00000000003d0474	add	x1, x1, #0x5c4 ; literal pool for: "The chemical formula has changed following this operation.\nPlease check that brackets are correctly positioned and are not crossing additional bonds."
00000000003d0478	add	x0, sp, #0x8
00000000003d047c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003d0480	add	x1, sp, #0x8
00000000003d0484	mov	w0, #0x2
00000000003d0488	mov	x2, #0x0
00000000003d048c	bl	__Z11StringAlertsRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPK12DocumentBase
00000000003d0490	b	0x3d04bc
00000000003d0494	ldrb	w8, [x19, #0x38]
00000000003d0498	cbz	w8, 0x3d04cc
00000000003d049c	adrp	x1, 610 ; 0x632000
00000000003d04a0	add	x1, x1, #0x65a ; literal pool for: "The chemical formula has changed following this operation.\nPlease check your structure for correctness."
00000000003d04a4	add	x0, sp, #0x8
00000000003d04a8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003d04ac	add	x1, sp, #0x8
00000000003d04b0	mov	w0, #0x2
00000000003d04b4	mov	x2, #0x0
00000000003d04b8	bl	__Z11StringAlertsRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPK12DocumentBase
00000000003d04bc	ldrsb	w8, [sp, #0x1f]
00000000003d04c0	tbz	w8, #0x1f, 0x3d04cc
00000000003d04c4	ldr	x0, [sp, #0x8]
00000000003d04c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003d04cc	ldrsb	w8, [sp, #0x37]
00000000003d04d0	tbz	w8, #0x1f, 0x3d04dc
00000000003d04d4	ldr	x0, [sp, #0x20]
00000000003d04d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003d04dc	ldr	x1, [sp, #0x40]
00000000003d04e0	add	x0, sp, #0x38
00000000003d04e4	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003d04e8	ldp	x29, x30, [sp, #0x70]
00000000003d04ec	ldp	x20, x19, [sp, #0x60]
00000000003d04f0	ldp	x22, x21, [sp, #0x50]
00000000003d04f4	add	sp, sp, #0x80
00000000003d04f8	ret
00000000003d04fc	b	0x3d0508
00000000003d0500	b	0x3d0520
00000000003d0504	b	0x3d0540
00000000003d0508	mov	x19, x0
00000000003d050c	ldrsb	w8, [sp, #0x1f]
00000000003d0510	tbz	w8, #0x1f, 0x3d0524
00000000003d0514	ldr	x0, [sp, #0x8]
00000000003d0518	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003d051c	b	0x3d0524
00000000003d0520	mov	x19, x0
00000000003d0524	ldrsb	w8, [sp, #0x37]
00000000003d0528	tbz	w8, #0x1f, 0x3d0544
00000000003d052c	ldr	x0, [sp, #0x20]
00000000003d0530	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003d0534	b	0x3d0544
00000000003d0538	b	0x3d0540
00000000003d053c	b	0x3d0540
00000000003d0540	mov	x19, x0
00000000003d0544	ldr	x1, [sp, #0x40]
00000000003d0548	add	x0, sp, #0x38
00000000003d054c	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003d0550	mov	x0, x19
00000000003d0554	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CheckBracketAndFormula::CheckBracketAndFormula(Page const*, bool)`

- **符号原名**：`__ZN22CheckBracketAndFormulaC2EPK4Pageb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：58 行

```asm
00000000003d0214	stp	x24, x23, [sp, #-0x40]!
00000000003d0218	stp	x22, x21, [sp, #0x10]
00000000003d021c	stp	x20, x19, [sp, #0x20]
00000000003d0220	stp	x29, x30, [sp, #0x30]
00000000003d0224	add	x29, sp, #0x30
00000000003d0228	mov	x20, x0
00000000003d022c	str	x1, [x0]
00000000003d0230	mov	x23, x0
00000000003d0234	str	xzr, [x23, #0x10]!
00000000003d0238	mov	x19, x0
00000000003d023c	str	x23, [x19, #0x8]!
00000000003d0240	mov	x21, x0
00000000003d0244	str	xzr, [x21, #0x20]!
00000000003d0248	str	xzr, [x0, #0x18]
00000000003d024c	stp	xzr, xzr, [x0, #0x28]
00000000003d0250	strh	wzr, [x0, #0x38]
00000000003d0254	add	x0, x1, #0x518
00000000003d0258	strb	w2, [x20, #0x3a]
00000000003d025c	bl	__ZNK11CdSelection18GetBracketAnalyzerEv
00000000003d0260	mov	x22, x0
00000000003d0264	ldr	x24, [x0, #0x8]
00000000003d0268	ldr	x8, [x22, #0x10]
00000000003d026c	cmp	x24, x8
00000000003d0270	b.eq	0x3d028c
00000000003d0274	ldr	x8, [x24]
00000000003d0278	add	x1, x8, #0x48
00000000003d027c	mov	x0, x19
00000000003d0280	bl	__ZN5CDSetI6CDBond16CDInstanceIDLessIS0_EE5UnionERKS3_
00000000003d0284	add	x24, x24, #0x8
00000000003d0288	b	0x3d0268
00000000003d028c	ldr	x8, [x20]
00000000003d0290	add	x0, x8, #0x518
00000000003d0294	bl	__ZNK11CdSelection11GetAnalyzerEv
00000000003d0298	ldr	x8, [x0]
00000000003d029c	ldr	x8, [x8, #0x38]
00000000003d02a0	mov	x1, #0x0
00000000003d02a4	blr	x8
00000000003d02a8	mov	x1, x0
00000000003d02ac	mov	x0, x21
00000000003d02b0	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000003d02b4	mov	x0, x20
00000000003d02b8	ldp	x29, x30, [sp, #0x30]
00000000003d02bc	ldp	x20, x19, [sp, #0x20]
00000000003d02c0	ldp	x22, x21, [sp, #0x10]
00000000003d02c4	ldp	x24, x23, [sp], #0x40
00000000003d02c8	ret
00000000003d02cc	b	0x3d02d4
00000000003d02d0	b	0x3d02d4
00000000003d02d4	mov	x22, x0
00000000003d02d8	ldrsb	w8, [x20, #0x37]
00000000003d02dc	tbz	w8, #0x1f, 0x3d02e8
00000000003d02e0	ldr	x0, [x21]
00000000003d02e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003d02e8	ldr	x1, [x23]
00000000003d02ec	mov	x0, x19
00000000003d02f0	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003d02f4	mov	x0, x22
00000000003d02f8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

