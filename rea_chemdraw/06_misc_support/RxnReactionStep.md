# 类反汇编规范：`RxnReactionStep`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：11

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `RxnReactionStep::RxnReactionStep(RxnReactionStep const&)` | 134 | Complex |
| `RxnReactionStep::RxnReactionStep(RxnReactionStep&&)` | 81 | Complex |
| `RxnReactionStep::~RxnReactionStep()` | 43 | Complex |
| `RxnReactionStep::operator=(RxnReactionStep const&)` | 57 | Complex |
| `RxnReactionStep::IsEmpty() const` | 15 | Medium |
| `RxnReactionStep::RxnReactionStep(CDArrow*)` | 12 | Medium |
| `RxnReactionStep::GetHashString() const` | 95 | Complex |
| `RxnReactionStep::GetObjectID() const` | 62 | Complex |
| `RxnReactionStep::RxnReactionStep(CDArrow*)` | 12 | Medium |
| `RxnReactionStep::GetAllObjects(CDObjectSet<CDObject>&) const` | 183 | Complex |
| `RxnReactionStep::GetReagents() const` | 28 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `RxnReactionStep::GetAllObjects(CDObjectSet<CDObject>&) const`

- **符号原名**：`__ZNK15RxnReactionStep13GetAllObjectsER11CDObjectSetI8CDObjectE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：183 行

```asm
000000000012f23c	sub	sp, sp, #0x70
000000000012f240	stp	x26, x25, [sp, #0x20]
000000000012f244	stp	x24, x23, [sp, #0x30]
000000000012f248	stp	x22, x21, [sp, #0x40]
000000000012f24c	stp	x20, x19, [sp, #0x50]
000000000012f250	stp	x29, x30, [sp, #0x60]
000000000012f254	add	x29, sp, #0x60
000000000012f258	mov	x19, x1
000000000012f25c	mov	x20, x0
000000000012f260	ldr	x8, [x0, #0xd8]
000000000012f264	cbz	x8, 0x12f27c
000000000012f268	str	x8, [sp, #0x8]
000000000012f26c	add	x1, sp, #0x8
000000000012f270	add	x2, sp, #0x8
000000000012f274	mov	x0, x19
000000000012f278	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000012f27c	ldr	x22, [x20, #0xc0]
000000000012f280	add	x21, x20, #0xc8
000000000012f284	cmp	x22, x21
000000000012f288	b.eq	0x12f2e0
000000000012f28c	ldr	x8, [x22, #0x28]
000000000012f290	cbz	x8, 0x12f2a8
000000000012f294	str	x8, [sp, #0x8]
000000000012f298	add	x1, sp, #0x8
000000000012f29c	add	x2, sp, #0x8
000000000012f2a0	mov	x0, x19
000000000012f2a4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000012f2a8	ldr	x9, [x22, #0x8]
000000000012f2ac	cbz	x9, 0x12f2c0
000000000012f2b0	mov	x8, x9
000000000012f2b4	ldr	x9, [x9]
000000000012f2b8	cbnz	x9, 0x12f2b0
000000000012f2bc	b	0x12f2d4
000000000012f2c0	ldr	x8, [x22, #0x10]
000000000012f2c4	ldr	x9, [x8]
000000000012f2c8	cmp	x9, x22
000000000012f2cc	mov	x22, x8
000000000012f2d0	b.ne	0x12f2c0
000000000012f2d4	mov	x22, x8
000000000012f2d8	cmp	x8, x21
000000000012f2dc	b.ne	0x12f28c
000000000012f2e0	ldp	x24, x25, [x20]
000000000012f2e4	cmp	x24, x25
000000000012f2e8	b.eq	0x12f35c
000000000012f2ec	adrp	x21, 1380 ; 0x693000
000000000012f2f0	add	x21, x21, #0x818
000000000012f2f4	adrp	x22, 1396 ; 0x6a3000
000000000012f2f8	add	x22, x22, #0xc78
000000000012f2fc	ldr	x23, [x24]
000000000012f300	cbz	x23, 0x12f350
000000000012f304	str	x23, [sp, #0x8]
000000000012f308	add	x1, sp, #0x8
000000000012f30c	add	x2, sp, #0x8
000000000012f310	mov	x0, x19
000000000012f314	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000012f318	mov	x0, x23
000000000012f31c	mov	x1, x21
000000000012f320	mov	x2, x22
000000000012f324	mov	x3, #0x0
000000000012f328	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000012f32c	cbz	x0, 0x12f350
000000000012f330	add	x8, sp, #0x8
000000000012f334	bl	__ZNK16CDGroupLikeThing48GetObjectsIncludingBracketsAndChemicalPropertiesEv
000000000012f338	add	x1, sp, #0x8
000000000012f33c	mov	x0, x19
000000000012f340	bl	0x57367c ; symbol stub for: __ZN11CDObjectSetI8CDObjectE5UnionERKS1_
000000000012f344	ldr	x1, [sp, #0x10]
000000000012f348	add	x0, sp, #0x8
000000000012f34c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000012f350	add	x24, x24, #0x8
000000000012f354	cmp	x24, x25
000000000012f358	b.ne	0x12f2fc
000000000012f35c	ldp	x24, x25, [x20, #0x18]
000000000012f360	cmp	x24, x25
000000000012f364	b.eq	0x12f3d8
000000000012f368	adrp	x21, 1380 ; 0x693000
000000000012f36c	add	x21, x21, #0x818
000000000012f370	adrp	x22, 1396 ; 0x6a3000
000000000012f374	add	x22, x22, #0xc78
000000000012f378	ldr	x23, [x24]
000000000012f37c	cbz	x23, 0x12f3cc
000000000012f380	str	x23, [sp, #0x8]
000000000012f384	add	x1, sp, #0x8
000000000012f388	add	x2, sp, #0x8
000000000012f38c	mov	x0, x19
000000000012f390	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000012f394	mov	x0, x23
000000000012f398	mov	x1, x21
000000000012f39c	mov	x2, x22
000000000012f3a0	mov	x3, #0x0
000000000012f3a4	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000012f3a8	cbz	x0, 0x12f3cc
000000000012f3ac	add	x8, sp, #0x8
000000000012f3b0	bl	__ZNK16CDGroupLikeThing48GetObjectsIncludingBracketsAndChemicalPropertiesEv
000000000012f3b4	add	x1, sp, #0x8
000000000012f3b8	mov	x0, x19
000000000012f3bc	bl	0x57367c ; symbol stub for: __ZN11CDObjectSetI8CDObjectE5UnionERKS1_
000000000012f3c0	ldr	x1, [sp, #0x10]
000000000012f3c4	add	x0, sp, #0x8
000000000012f3c8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000012f3cc	add	x24, x24, #0x8
000000000012f3d0	cmp	x24, x25
000000000012f3d4	b.ne	0x12f378
000000000012f3d8	ldp	x23, x24, [x20, #0x60]
000000000012f3dc	cmp	x23, x24
000000000012f3e0	b.eq	0x12f458
000000000012f3e4	adrp	x21, 1380 ; 0x693000
000000000012f3e8	add	x21, x21, #0x818
000000000012f3ec	adrp	x22, 1396 ; 0x6a3000
000000000012f3f0	add	x22, x22, #0xc78
000000000012f3f4	ldr	x8, [x23]
000000000012f3f8	cbz	x8, 0x12f44c
000000000012f3fc	str	x8, [sp, #0x8]
000000000012f400	add	x1, sp, #0x8
000000000012f404	add	x2, sp, #0x8
000000000012f408	mov	x0, x19
000000000012f40c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000012f410	ldr	x0, [x23]
000000000012f414	cbz	x0, 0x12f44c
000000000012f418	mov	x1, x21
000000000012f41c	mov	x2, x22
000000000012f420	mov	x3, #0x0
000000000012f424	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000012f428	cbz	x0, 0x12f44c
000000000012f42c	add	x8, sp, #0x8
000000000012f430	bl	__ZNK16CDGroupLikeThing48GetObjectsIncludingBracketsAndChemicalPropertiesEv
000000000012f434	add	x1, sp, #0x8
000000000012f438	mov	x0, x19
000000000012f43c	bl	0x57367c ; symbol stub for: __ZN11CDObjectSetI8CDObjectE5UnionERKS1_
000000000012f440	ldr	x1, [sp, #0x10]
000000000012f444	add	x0, sp, #0x8
000000000012f448	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000012f44c	add	x23, x23, #0x8
000000000012f450	cmp	x23, x24
000000000012f454	b.ne	0x12f3f4
000000000012f458	ldp	x22, x23, [x20, #0x78]
000000000012f45c	cmp	x22, x23
000000000012f460	b.eq	0x12f4d8
000000000012f464	adrp	x20, 1380 ; 0x693000
000000000012f468	add	x20, x20, #0x818
000000000012f46c	adrp	x21, 1396 ; 0x6a3000
000000000012f470	add	x21, x21, #0xc78
000000000012f474	ldr	x8, [x22]
000000000012f478	cbz	x8, 0x12f4cc
000000000012f47c	str	x8, [sp, #0x8]
000000000012f480	add	x1, sp, #0x8
000000000012f484	add	x2, sp, #0x8
000000000012f488	mov	x0, x19
000000000012f48c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000012f490	ldr	x0, [x22]
000000000012f494	cbz	x0, 0x12f4cc
000000000012f498	mov	x1, x20
000000000012f49c	mov	x2, x21
000000000012f4a0	mov	x3, #0x0
000000000012f4a4	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000012f4a8	cbz	x0, 0x12f4cc
000000000012f4ac	add	x8, sp, #0x8
000000000012f4b0	bl	__ZNK16CDGroupLikeThing48GetObjectsIncludingBracketsAndChemicalPropertiesEv
000000000012f4b4	add	x1, sp, #0x8
000000000012f4b8	mov	x0, x19
000000000012f4bc	bl	0x57367c ; symbol stub for: __ZN11CDObjectSetI8CDObjectE5UnionERKS1_
000000000012f4c0	ldr	x1, [sp, #0x10]
000000000012f4c4	add	x0, sp, #0x8
000000000012f4c8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000012f4cc	add	x22, x22, #0x8
000000000012f4d0	cmp	x22, x23
000000000012f4d4	b.ne	0x12f474
000000000012f4d8	ldp	x29, x30, [sp, #0x60]
000000000012f4dc	ldp	x20, x19, [sp, #0x50]
000000000012f4e0	ldp	x22, x21, [sp, #0x40]
000000000012f4e4	ldp	x24, x23, [sp, #0x30]
000000000012f4e8	ldp	x26, x25, [sp, #0x20]
000000000012f4ec	add	sp, sp, #0x70
000000000012f4f0	ret
000000000012f4f4	b	0x12f500
000000000012f4f8	b	0x12f500
000000000012f4fc	b	0x12f500
000000000012f500	mov	x19, x0
000000000012f504	ldr	x1, [sp, #0x10]
000000000012f508	add	x0, sp, #0x8
000000000012f50c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000012f510	mov	x0, x19
000000000012f514	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `RxnReactionStep::RxnReactionStep(RxnReactionStep const&)`

- **符号原名**：`__ZN15RxnReactionStepC2ERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：134 行

```asm
00000000000032c0	stp	x28, x27, [sp, #-0x60]!
00000000000032c4	stp	x26, x25, [sp, #0x10]
00000000000032c8	stp	x24, x23, [sp, #0x20]
00000000000032cc	stp	x22, x21, [sp, #0x30]
00000000000032d0	stp	x20, x19, [sp, #0x40]
00000000000032d4	stp	x29, x30, [sp, #0x50]
00000000000032d8	add	x29, sp, #0x50
00000000000032dc	mov	x23, x1
00000000000032e0	mov	x19, x0
00000000000032e4	stp	xzr, xzr, [x0, #0x8]
00000000000032e8	str	xzr, [x0]
00000000000032ec	ldr	x1, [x1]
00000000000032f0	ldr	x2, [x23, #0x8]
00000000000032f4	sub	x8, x2, x1
00000000000032f8	asr	x3, x8, #3
00000000000032fc	bl	__ZNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
0000000000003300	mov	x20, x19
0000000000003304	str	xzr, [x20, #0x18]!
0000000000003308	stp	xzr, xzr, [x20, #0x8]
000000000000330c	ldp	x1, x2, [x23, #0x18]
0000000000003310	sub	x8, x2, x1
0000000000003314	asr	x3, x8, #3
0000000000003318	mov	x0, x20
000000000000331c	bl	__ZNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
0000000000003320	mov	x21, x19
0000000000003324	str	xzr, [x21, #0x30]!
0000000000003328	stp	xzr, xzr, [x21, #0x8]
000000000000332c	ldp	x1, x2, [x23, #0x30]
0000000000003330	sub	x8, x2, x1
0000000000003334	asr	x3, x8, #3
0000000000003338	mov	x0, x21
000000000000333c	bl	__ZNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
0000000000003340	mov	x22, x19
0000000000003344	str	xzr, [x22, #0x48]!
0000000000003348	stp	xzr, xzr, [x22, #0x8]
000000000000334c	ldp	x1, x2, [x23, #0x48]
0000000000003350	sub	x8, x2, x1
0000000000003354	asr	x3, x8, #3
0000000000003358	mov	x0, x22
000000000000335c	bl	__ZNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
0000000000003360	mov	x24, x19
0000000000003364	str	xzr, [x24, #0x60]!
0000000000003368	stp	xzr, xzr, [x24, #0x8]
000000000000336c	ldp	x1, x2, [x23, #0x60]
0000000000003370	sub	x8, x2, x1
0000000000003374	asr	x3, x8, #3
0000000000003378	mov	x0, x24
000000000000337c	bl	__ZNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
0000000000003380	mov	x25, x19
0000000000003384	str	xzr, [x25, #0x78]!
0000000000003388	stp	xzr, xzr, [x25, #0x8]
000000000000338c	ldp	x1, x2, [x23, #0x78]
0000000000003390	sub	x8, x2, x1
0000000000003394	asr	x3, x8, #3
0000000000003398	mov	x0, x25
000000000000339c	bl	__ZNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
00000000000033a0	mov	x26, x19
00000000000033a4	str	xzr, [x26, #0x90]!
00000000000033a8	stp	xzr, xzr, [x26, #0x8]
00000000000033ac	ldp	x1, x2, [x23, #0x90]
00000000000033b0	sub	x8, x2, x1
00000000000033b4	asr	x3, x8, #3
00000000000033b8	mov	x0, x26
00000000000033bc	bl	__ZNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
00000000000033c0	mov	x27, x19
00000000000033c4	str	xzr, [x27, #0xa8]!
00000000000033c8	stp	xzr, xzr, [x27, #0x8]
00000000000033cc	ldp	x1, x2, [x23, #0xa8]
00000000000033d0	sub	x8, x2, x1
00000000000033d4	asr	x3, x8, #3
00000000000033d8	mov	x0, x27
00000000000033dc	bl	__ZNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
00000000000033e0	add	x0, x19, #0xc0
00000000000033e4	add	x1, x23, #0xc0
00000000000033e8	bl	__ZNSt3__13mapIP8CDObjectS2_NS_4lessIS2_EENS_9allocatorINS_4pairIKS2_S2_EEEEEC2B8ue170006ERKSA_
00000000000033ec	ldr	x8, [x23, #0xd8]
00000000000033f0	str	x8, [x19, #0xd8]
00000000000033f4	mov	x0, x19
00000000000033f8	ldp	x29, x30, [sp, #0x50]
00000000000033fc	ldp	x20, x19, [sp, #0x40]
0000000000003400	ldp	x22, x21, [sp, #0x30]
0000000000003404	ldp	x24, x23, [sp, #0x20]
0000000000003408	ldp	x26, x25, [sp, #0x10]
000000000000340c	ldp	x28, x27, [sp], #0x60
0000000000003410	ret
0000000000003414	mov	x23, x0
0000000000003418	ldr	x0, [x27]
000000000000341c	cbz	x0, 0x3430
0000000000003420	str	x0, [x19, #0xb0]
0000000000003424	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000003428	b	0x3430
000000000000342c	mov	x23, x0
0000000000003430	ldr	x0, [x26]
0000000000003434	cbz	x0, 0x3448
0000000000003438	str	x0, [x19, #0x98]
000000000000343c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000003440	b	0x3448
0000000000003444	mov	x23, x0
0000000000003448	ldr	x0, [x25]
000000000000344c	cbz	x0, 0x3460
0000000000003450	str	x0, [x19, #0x80]
0000000000003454	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000003458	b	0x3460
000000000000345c	mov	x23, x0
0000000000003460	ldr	x0, [x24]
0000000000003464	cbz	x0, 0x3478
0000000000003468	str	x0, [x19, #0x68]
000000000000346c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000003470	b	0x3478
0000000000003474	mov	x23, x0
0000000000003478	ldr	x0, [x22]
000000000000347c	cbz	x0, 0x3490
0000000000003480	str	x0, [x19, #0x50]
0000000000003484	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000003488	b	0x3490
000000000000348c	mov	x23, x0
0000000000003490	ldr	x0, [x21]
0000000000003494	cbz	x0, 0x34a8
0000000000003498	str	x0, [x19, #0x38]
000000000000349c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000034a0	b	0x34a8
00000000000034a4	mov	x23, x0
00000000000034a8	ldr	x0, [x20]
00000000000034ac	cbz	x0, 0x34c0
00000000000034b0	str	x0, [x19, #0x20]
00000000000034b4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000034b8	b	0x34c0
00000000000034bc	mov	x23, x0
00000000000034c0	ldr	x0, [x19]
00000000000034c4	cbz	x0, 0x34d0
00000000000034c8	str	x0, [x19, #0x8]
00000000000034cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000034d0	mov	x0, x23
00000000000034d4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `RxnReactionStep::GetHashString() const`

- **符号原名**：`__ZNK15RxnReactionStep13GetHashStringEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：95 行

```asm
000000000012e908	sub	sp, sp, #0x140
000000000012e90c	stp	x22, x21, [sp, #0x110]
000000000012e910	stp	x20, x19, [sp, #0x120]
000000000012e914	stp	x29, x30, [sp, #0x130]
000000000012e918	add	x29, sp, #0x130
000000000012e91c	mov	x20, x0
000000000012e920	mov	x19, x8
000000000012e924	add	x0, sp, #0x8
000000000012e928	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
000000000012e92c	adrp	x1, 1259 ; 0x619000
000000000012e930	add	x1, x1, #0x38f ; literal pool for: "rxnreactionstep\n"
000000000012e934	add	x0, sp, #0x8
000000000012e938	mov	w2, #0x10
000000000012e93c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000012e940	ldp	x9, x8, [x20]
000000000012e944	sub	x8, x8, x9
000000000012e948	asr	x1, x8, #3
000000000012e94c	add	x0, sp, #0x8
000000000012e950	bl	0x5756e0 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEm
000000000012e954	adrp	x1, 1255 ; 0x615000
000000000012e958	add	x1, x1, #0x98b ; literal pool for: "\n"
000000000012e95c	mov	w2, #0x1
000000000012e960	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000012e964	ldp	x9, x8, [x20, #0x18]
000000000012e968	sub	x8, x8, x9
000000000012e96c	asr	x1, x8, #3
000000000012e970	add	x0, sp, #0x8
000000000012e974	bl	0x5756e0 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEm
000000000012e978	adrp	x1, 1255 ; 0x615000
000000000012e97c	add	x1, x1, #0x98b ; literal pool for: "\n"
000000000012e980	mov	w2, #0x1
000000000012e984	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000012e988	ldp	x9, x8, [x20, #0x60]
000000000012e98c	sub	x8, x8, x9
000000000012e990	asr	x1, x8, #3
000000000012e994	add	x0, sp, #0x8
000000000012e998	bl	0x5756e0 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEm
000000000012e99c	adrp	x1, 1255 ; 0x615000
000000000012e9a0	add	x1, x1, #0x98b ; literal pool for: "\n"
000000000012e9a4	mov	w2, #0x1
000000000012e9a8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000012e9ac	ldp	x9, x8, [x20, #0x78]
000000000012e9b0	sub	x8, x8, x9
000000000012e9b4	asr	x1, x8, #3
000000000012e9b8	add	x0, sp, #0x8
000000000012e9bc	bl	0x5756e0 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEm
000000000012e9c0	adrp	x1, 1255 ; 0x615000
000000000012e9c4	add	x1, x1, #0x98b ; literal pool for: "\n"
000000000012e9c8	mov	w2, #0x1
000000000012e9cc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000012e9d0	ldr	x1, [x20, #0xd0]
000000000012e9d4	add	x0, sp, #0x8
000000000012e9d8	bl	0x5756e0 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEm
000000000012e9dc	adrp	x1, 1255 ; 0x615000
000000000012e9e0	add	x1, x1, #0x98b ; literal pool for: "\n"
000000000012e9e4	mov	w2, #0x1
000000000012e9e8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000012e9ec	add	x21, sp, #0x8
000000000012e9f0	add	x20, x21, #0x8
000000000012e9f4	mov	x8, x19
000000000012e9f8	mov	x0, x20
000000000012e9fc	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
000000000012ea00	adrp	x19, 1356 ; 0x67a000
000000000012ea04	ldr	x19, [x19, #0x9f0] ; literal pool symbol address: __ZTTNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000012ea08	ldr	x8, [x19]
000000000012ea0c	str	x8, [sp, #0x8]
000000000012ea10	ldr	x9, [x19, #0x18]
000000000012ea14	ldur	x8, [x8, #-0x18]
000000000012ea18	str	x9, [x21, x8]
000000000012ea1c	adrp	x8, 1356 ; 0x67a000
000000000012ea20	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000012ea24	add	x8, x8, #0x10
000000000012ea28	str	x8, [sp, #0x10]
000000000012ea2c	ldrsb	w8, [sp, #0x67]
000000000012ea30	tbz	w8, #0x1f, 0x12ea3c
000000000012ea34	ldr	x0, [sp, #0x50]
000000000012ea38	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000012ea3c	mov	x0, x20
000000000012ea40	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
000000000012ea44	add	x1, x19, #0x8
000000000012ea48	add	x19, sp, #0x8
000000000012ea4c	add	x0, sp, #0x8
000000000012ea50	bl	0x57568c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
000000000012ea54	add	x0, x19, #0x70
000000000012ea58	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000012ea5c	ldp	x29, x30, [sp, #0x130]
000000000012ea60	ldp	x20, x19, [sp, #0x120]
000000000012ea64	ldp	x22, x21, [sp, #0x110]
000000000012ea68	add	sp, sp, #0x140
000000000012ea6c	ret
000000000012ea70	mov	x19, x0
000000000012ea74	add	x0, sp, #0x8
000000000012ea78	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
000000000012ea7c	mov	x0, x19
000000000012ea80	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `RxnReactionStep::RxnReactionStep(RxnReactionStep&&)`

- **符号原名**：`__ZN15RxnReactionStepC2EOS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：81 行

```asm
0000000000006150	stp	xzr, xzr, [x0, #0x8]
0000000000006154	str	xzr, [x0]
0000000000006158	ldp	x8, x9, [x1]
000000000000615c	stp	x8, x9, [x0]
0000000000006160	ldr	x8, [x1, #0x10]
0000000000006164	str	x8, [x0, #0x10]
0000000000006168	stp	xzr, xzr, [x1, #0x8]
000000000000616c	str	xzr, [x1]
0000000000006170	stp	xzr, xzr, [x0, #0x18]
0000000000006174	str	xzr, [x0, #0x28]
0000000000006178	ldp	x8, x9, [x1, #0x18]
000000000000617c	stp	x8, x9, [x0, #0x18]
0000000000006180	ldr	x8, [x1, #0x28]
0000000000006184	str	x8, [x0, #0x28]
0000000000006188	stp	xzr, xzr, [x1, #0x20]
000000000000618c	str	xzr, [x1, #0x18]
0000000000006190	stp	xzr, xzr, [x0, #0x30]
0000000000006194	str	xzr, [x0, #0x40]
0000000000006198	ldp	x8, x9, [x1, #0x30]
000000000000619c	stp	x8, x9, [x0, #0x30]
00000000000061a0	ldr	x8, [x1, #0x40]
00000000000061a4	str	x8, [x0, #0x40]
00000000000061a8	stp	xzr, xzr, [x1, #0x38]
00000000000061ac	str	xzr, [x1, #0x30]
00000000000061b0	stp	xzr, xzr, [x0, #0x48]
00000000000061b4	str	xzr, [x0, #0x58]
00000000000061b8	ldp	x8, x9, [x1, #0x48]
00000000000061bc	stp	x8, x9, [x0, #0x48]
00000000000061c0	ldr	x8, [x1, #0x58]
00000000000061c4	str	x8, [x0, #0x58]
00000000000061c8	stp	xzr, xzr, [x1, #0x50]
00000000000061cc	str	xzr, [x1, #0x48]
00000000000061d0	stp	xzr, xzr, [x0, #0x60]
00000000000061d4	str	xzr, [x0, #0x70]
00000000000061d8	ldp	x8, x9, [x1, #0x60]
00000000000061dc	stp	x8, x9, [x0, #0x60]
00000000000061e0	ldr	x8, [x1, #0x70]
00000000000061e4	str	x8, [x0, #0x70]
00000000000061e8	stp	xzr, xzr, [x1, #0x68]
00000000000061ec	str	xzr, [x1, #0x60]
00000000000061f0	stp	xzr, xzr, [x0, #0x78]
00000000000061f4	str	xzr, [x0, #0x88]
00000000000061f8	ldp	x8, x9, [x1, #0x78]
00000000000061fc	stp	x8, x9, [x0, #0x78]
0000000000006200	ldr	x8, [x1, #0x88]
0000000000006204	str	x8, [x0, #0x88]
0000000000006208	stp	xzr, xzr, [x1, #0x80]
000000000000620c	str	xzr, [x1, #0x78]
0000000000006210	stp	xzr, xzr, [x0, #0x90]
0000000000006214	str	xzr, [x0, #0xa0]
0000000000006218	ldp	x8, x9, [x1, #0x90]
000000000000621c	stp	x8, x9, [x0, #0x90]
0000000000006220	ldr	x8, [x1, #0xa0]
0000000000006224	str	x8, [x0, #0xa0]
0000000000006228	stp	xzr, xzr, [x1, #0x98]
000000000000622c	str	xzr, [x1, #0x90]
0000000000006230	stp	xzr, xzr, [x0, #0xa8]
0000000000006234	str	xzr, [x0, #0xb8]
0000000000006238	ldp	x8, x9, [x1, #0xa8]
000000000000623c	stp	x8, x9, [x0, #0xa8]
0000000000006240	ldr	x8, [x1, #0xb8]
0000000000006244	str	x8, [x0, #0xb8]
0000000000006248	stp	xzr, xzr, [x1, #0xb0]
000000000000624c	str	xzr, [x1, #0xa8]
0000000000006250	ldr	x8, [x1, #0xc0]
0000000000006254	str	x8, [x0, #0xc0]
0000000000006258	mov	x8, x1
000000000000625c	ldr	x10, [x8, #0xc8]!
0000000000006260	mov	x9, x0
0000000000006264	str	x10, [x9, #0xc8]!
0000000000006268	ldr	x11, [x8, #0x8]
000000000000626c	str	x11, [x9, #0x8]
0000000000006270	cbz	x11, 0x6284
0000000000006274	str	x9, [x10, #0x10]
0000000000006278	str	x8, [x1, #0xc0]
000000000000627c	stp	xzr, xzr, [x8]
0000000000006280	b	0x6288
0000000000006284	str	x9, [x0, #0xc0]
0000000000006288	ldr	x8, [x1, #0xd8]
000000000000628c	str	x8, [x0, #0xd8]
0000000000006290	ret
```

### `RxnReactionStep::GetObjectID() const`

- **符号原名**：`__ZNK15RxnReactionStep11GetObjectIDEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：62 行

```asm
000000000012f0a8	sub	sp, sp, #0x60
000000000012f0ac	stp	x22, x21, [sp, #0x30]
000000000012f0b0	stp	x20, x19, [sp, #0x40]
000000000012f0b4	stp	x29, x30, [sp, #0x50]
000000000012f0b8	add	x29, sp, #0x50
000000000012f0bc	ldr	x8, [x0, #0xd8]
000000000012f0c0	cbz	x8, 0x12f0dc
000000000012f0c4	ldr	w0, [x8, #0x2c]
000000000012f0c8	ldp	x29, x30, [sp, #0x50]
000000000012f0cc	ldp	x20, x19, [sp, #0x40]
000000000012f0d0	ldp	x22, x21, [sp, #0x30]
000000000012f0d4	add	sp, sp, #0x60
000000000012f0d8	ret
000000000012f0dc	mov	w0, #0x20
000000000012f0e0	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000012f0e4	mov	x19, x0
000000000012f0e8	adrp	x1, 1258 ; 0x619000
000000000012f0ec	add	x1, x1, #0x3a0 ; literal pool for: "GetArrow()"
000000000012f0f0	add	x0, sp, #0x18
000000000012f0f4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000012f0f8	adrp	x1, 1258 ; 0x619000
000000000012f0fc	add	x1, x1, #0x3ab ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/RxnInterpreter.cpp"
000000000012f100	mov	x0, sp
000000000012f104	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000012f108	mov	w21, #0x1
000000000012f10c	add	x1, sp, #0x18
000000000012f110	mov	x2, sp
000000000012f114	mov	x0, x19
000000000012f118	mov	w3, #0x12a8
000000000012f11c	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
000000000012f120	mov	w21, #0x0
000000000012f124	adrp	x1, 1355 ; 0x67a000
000000000012f128	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
000000000012f12c	adrp	x2, 1354 ; 0x679000
000000000012f130	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
000000000012f134	mov	x0, x19
000000000012f138	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000012f13c	brk	#0x1
000000000012f140	mov	x20, x0
000000000012f144	ldrsb	w8, [sp, #0x17]
000000000012f148	tbz	w8, #0x1f, 0x12f154
000000000012f14c	ldr	x0, [sp]
000000000012f150	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000012f154	ldrsb	w8, [sp, #0x2f]
000000000012f158	tbz	w8, #0x1f, 0x12f16c
000000000012f15c	ldr	x0, [sp, #0x18]
000000000012f160	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000012f164	tbnz	w21, #0x0, 0x12f190
000000000012f168	b	0x12f198
000000000012f16c	cbnz	w21, 0x12f190
000000000012f170	b	0x12f198
000000000012f174	mov	x20, x0
000000000012f178	ldrsb	w8, [sp, #0x2f]
000000000012f17c	tbz	w8, #0x1f, 0x12f190
000000000012f180	ldr	x0, [sp, #0x18]
000000000012f184	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000012f188	b	0x12f190
000000000012f18c	mov	x20, x0
000000000012f190	mov	x0, x19
000000000012f194	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
000000000012f198	mov	x0, x20
000000000012f19c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `RxnReactionStep::operator=(RxnReactionStep const&)`

- **符号原名**：`__ZN15RxnReactionStepaSERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：57 行

```asm
00000000000dcfac	stp	x20, x19, [sp, #-0x20]!
00000000000dcfb0	stp	x29, x30, [sp, #0x10]
00000000000dcfb4	add	x29, sp, #0x10
00000000000dcfb8	mov	x20, x1
00000000000dcfbc	mov	x19, x0
00000000000dcfc0	cmp	x0, x1
00000000000dcfc4	b.eq	0xdd078
00000000000dcfc8	ldp	x1, x2, [x20]
00000000000dcfcc	sub	x8, x2, x1
00000000000dcfd0	asr	x3, x8, #3
00000000000dcfd4	mov	x0, x19
00000000000dcfd8	bl	__ZNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEE18__assign_with_sizeB8ue170006IPS2_S7_EEvT_T0_l
00000000000dcfdc	add	x0, x19, #0x18
00000000000dcfe0	ldp	x1, x2, [x20, #0x18]
00000000000dcfe4	sub	x8, x2, x1
00000000000dcfe8	asr	x3, x8, #3
00000000000dcfec	bl	__ZNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEE18__assign_with_sizeB8ue170006IPS2_S7_EEvT_T0_l
00000000000dcff0	add	x0, x19, #0x30
00000000000dcff4	ldp	x1, x2, [x20, #0x30]
00000000000dcff8	sub	x8, x2, x1
00000000000dcffc	asr	x3, x8, #3
00000000000dd000	bl	__ZNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEE18__assign_with_sizeB8ue170006IPS2_S7_EEvT_T0_l
00000000000dd004	add	x0, x19, #0x48
00000000000dd008	ldp	x1, x2, [x20, #0x48]
00000000000dd00c	sub	x8, x2, x1
00000000000dd010	asr	x3, x8, #3
00000000000dd014	bl	__ZNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEE18__assign_with_sizeB8ue170006IPS2_S7_EEvT_T0_l
00000000000dd018	add	x0, x19, #0x60
00000000000dd01c	ldp	x1, x2, [x20, #0x60]
00000000000dd020	sub	x8, x2, x1
00000000000dd024	asr	x3, x8, #3
00000000000dd028	bl	__ZNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEE18__assign_with_sizeB8ue170006IPS2_S7_EEvT_T0_l
00000000000dd02c	add	x0, x19, #0x78
00000000000dd030	ldp	x1, x2, [x20, #0x78]
00000000000dd034	sub	x8, x2, x1
00000000000dd038	asr	x3, x8, #3
00000000000dd03c	bl	__ZNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEE18__assign_with_sizeB8ue170006IPS2_S7_EEvT_T0_l
00000000000dd040	add	x0, x19, #0x90
00000000000dd044	ldp	x1, x2, [x20, #0x90]
00000000000dd048	sub	x8, x2, x1
00000000000dd04c	asr	x3, x8, #3
00000000000dd050	bl	__ZNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEE18__assign_with_sizeB8ue170006IPS2_S7_EEvT_T0_l
00000000000dd054	add	x0, x19, #0xa8
00000000000dd058	ldp	x1, x2, [x20, #0xa8]
00000000000dd05c	sub	x8, x2, x1
00000000000dd060	asr	x3, x8, #3
00000000000dd064	bl	__ZNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEE18__assign_with_sizeB8ue170006IPS2_S7_EEvT_T0_l
00000000000dd068	add	x0, x19, #0xc0
00000000000dd06c	ldr	x1, [x20, #0xc0]
00000000000dd070	add	x2, x20, #0xc8
00000000000dd074	bl	__ZNSt3__16__treeINS_12__value_typeIP8CDObjectS3_EENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE14__assign_multiINS_21__tree_const_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEEEvT_SJ_
00000000000dd078	ldr	x8, [x20, #0xd8]
00000000000dd07c	str	x8, [x19, #0xd8]
00000000000dd080	mov	x0, x19
00000000000dd084	ldp	x29, x30, [sp, #0x10]
00000000000dd088	ldp	x20, x19, [sp], #0x20
00000000000dd08c	ret
```

### `RxnReactionStep::~RxnReactionStep()`

- **符号原名**：`__ZN15RxnReactionStepD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：43 行

```asm
0000000000006454	stp	x20, x19, [sp, #-0x20]!
0000000000006458	stp	x29, x30, [sp, #0x10]
000000000000645c	add	x29, sp, #0x10
0000000000006460	mov	x19, x0
0000000000006464	add	x0, x0, #0xc0
0000000000006468	ldr	x1, [x19, #0xc8]
000000000000646c	bl	__ZNSt3__16__treeINS_12__value_typeIP8CDObjectS3_EENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000006470	ldr	x0, [x19, #0xa8]
0000000000006474	cbz	x0, 0x6480
0000000000006478	str	x0, [x19, #0xb0]
000000000000647c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000006480	ldr	x0, [x19, #0x90]
0000000000006484	cbz	x0, 0x6490
0000000000006488	str	x0, [x19, #0x98]
000000000000648c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000006490	ldr	x0, [x19, #0x78]
0000000000006494	cbz	x0, 0x64a0
0000000000006498	str	x0, [x19, #0x80]
000000000000649c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000064a0	ldr	x0, [x19, #0x60]
00000000000064a4	cbz	x0, 0x64b0
00000000000064a8	str	x0, [x19, #0x68]
00000000000064ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000064b0	ldr	x0, [x19, #0x48]
00000000000064b4	cbz	x0, 0x64c0
00000000000064b8	str	x0, [x19, #0x50]
00000000000064bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000064c0	ldr	x0, [x19, #0x30]
00000000000064c4	cbz	x0, 0x64d0
00000000000064c8	str	x0, [x19, #0x38]
00000000000064cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000064d0	ldr	x0, [x19, #0x18]
00000000000064d4	cbz	x0, 0x64e0
00000000000064d8	str	x0, [x19, #0x20]
00000000000064dc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000064e0	ldr	x0, [x19]
00000000000064e4	cbz	x0, 0x64f0
00000000000064e8	str	x0, [x19, #0x8]
00000000000064ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000064f0	mov	x0, x19
00000000000064f4	ldp	x29, x30, [sp, #0x10]
00000000000064f8	ldp	x20, x19, [sp], #0x20
00000000000064fc	ret
```

### `RxnReactionStep::GetReagents() const`

- **符号原名**：`__ZNK15RxnReactionStep11GetReagentsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
000000000012f518	stp	x20, x19, [sp, #-0x20]!
000000000012f51c	stp	x29, x30, [sp, #0x10]
000000000012f520	add	x29, sp, #0x10
000000000012f524	mov	x20, x0
000000000012f528	mov	x19, x8
000000000012f52c	stp	xzr, xzr, [x8]
000000000012f530	str	xzr, [x8, #0x10]
000000000012f534	ldp	x1, x2, [x0, #0x30]
000000000012f538	sub	x8, x2, x1
000000000012f53c	asr	x3, x8, #3
000000000012f540	mov	x0, x19
000000000012f544	bl	__ZNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
000000000012f548	ldr	x1, [x19, #0x8]
000000000012f54c	ldp	x2, x3, [x20, #0x48]
000000000012f550	sub	x8, x3, x2
000000000012f554	asr	x4, x8, #3
000000000012f558	mov	x0, x19
000000000012f55c	bl	__ZNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEE18__insert_with_sizeB8ue170006INS_11__wrap_iterIPKS2_EESA_EENS7_IPS2_EESA_T_T0_l
000000000012f560	ldp	x29, x30, [sp, #0x10]
000000000012f564	ldp	x20, x19, [sp], #0x20
000000000012f568	ret
000000000012f56c	mov	x20, x0
000000000012f570	ldr	x0, [x19]
000000000012f574	cbz	x0, 0x12f580
000000000012f578	str	x0, [x19, #0x8]
000000000012f57c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000012f580	mov	x0, x20
000000000012f584	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `RxnReactionStep::IsEmpty() const`

- **符号原名**：`__ZNK15RxnReactionStep7IsEmptyEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
000000000012d744	ldp	x8, x9, [x0]
000000000012d748	cmp	x8, x9
000000000012d74c	b.ne	0x12d768
000000000012d750	ldp	x8, x9, [x0, #0x18]
000000000012d754	cmp	x8, x9
000000000012d758	b.ne	0x12d768
000000000012d75c	ldp	x8, x9, [x0, #0x60]
000000000012d760	cmp	x8, x9
000000000012d764	b.eq	0x12d770
000000000012d768	mov	w0, #0x0
000000000012d76c	ret
000000000012d770	ldp	x8, x9, [x0, #0x78]
000000000012d774	cmp	x8, x9
000000000012d778	cset	w0, eq
000000000012d77c	ret
```

### `RxnReactionStep::RxnReactionStep(CDArrow*)`

- **符号原名**：`__ZN15RxnReactionStepC1EP7CDArrow`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
000000000012d8b0	mov	x8, x0
000000000012d8b4	str	xzr, [x8, #0xc8]!
000000000012d8b8	movi.2d	v0, #0000000000000000
000000000012d8bc	stp	q0, q0, [x0]
000000000012d8c0	stp	q0, q0, [x0, #0x20]
000000000012d8c4	stp	q0, q0, [x0, #0x40]
000000000012d8c8	stp	q0, q0, [x0, #0x60]
000000000012d8cc	stp	q0, q0, [x0, #0x80]
000000000012d8d0	stp	q0, q0, [x0, #0xa0]
000000000012d8d4	str	x8, [x0, #0xc0]
000000000012d8d8	stp	xzr, x1, [x0, #0xd0]
000000000012d8dc	ret
```

### `RxnReactionStep::RxnReactionStep(CDArrow*)`

- **符号原名**：`__ZN15RxnReactionStepC2EP7CDArrow`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
000000000012f20c	mov	x8, x0
000000000012f210	str	xzr, [x8, #0xc8]!
000000000012f214	movi.2d	v0, #0000000000000000
000000000012f218	stp	q0, q0, [x0]
000000000012f21c	stp	q0, q0, [x0, #0x20]
000000000012f220	stp	q0, q0, [x0, #0x40]
000000000012f224	stp	q0, q0, [x0, #0x60]
000000000012f228	stp	q0, q0, [x0, #0x80]
000000000012f22c	stp	q0, q0, [x0, #0xa0]
000000000012f230	str	x8, [x0, #0xc0]
000000000012f234	stp	xzr, x1, [x0, #0xd0]
000000000012f238	ret
```

