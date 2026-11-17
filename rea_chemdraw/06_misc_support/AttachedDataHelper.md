# 类反汇编规范：`AttachedDataHelper`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `AttachedDataHelper::SetTagPositionForObject(CDObject const&, CDObjectTag&, CDXAttachedDataHelper::AttachedDataTagPosition)` | 52 | Complex |
| `AttachedDataHelper::AddAttachedDataToObjects(AttachedData const&, CdSelection const&)` | 266 | Complex |
| `AttachedDataHelper::GetTaggableObjects(CDObjectSet<CDObject> const&)` | 175 | Complex |
| `AttachedDataHelper::CreateOrUpdateInfoTags(CDText&, AttachedData const&)` | 140 | Complex |
| `AttachedDataHelper::CreateSGroupTagForObject(CDObject&, CDChemicalProperty const&, AttachedData const&)` | 113 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `AttachedDataHelper::AddAttachedDataToObjects(AttachedData const&, CdSelection const&)`

- **符号原名**：`__ZN18AttachedDataHelper24AddAttachedDataToObjectsERK12AttachedDataRK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：266 行

```asm
000000000020b180	stp	x28, x27, [sp, #-0x60]!
000000000020b184	stp	x26, x25, [sp, #0x10]
000000000020b188	stp	x24, x23, [sp, #0x20]
000000000020b18c	stp	x22, x21, [sp, #0x30]
000000000020b190	stp	x20, x19, [sp, #0x40]
000000000020b194	stp	x29, x30, [sp, #0x50]
000000000020b198	add	x29, sp, #0x50
000000000020b19c	sub	sp, sp, #0x2b0
000000000020b1a0	mov	x19, x0
000000000020b1a4	ldr	x8, [x1]
000000000020b1a8	ldr	x8, [x8, #0x10]
000000000020b1ac	mov	x0, x1
000000000020b1b0	blr	x8
000000000020b1b4	sub	x8, x29, #0x70
000000000020b1b8	bl	__ZN18AttachedDataHelper18GetTaggableObjectsERK11CDObjectSetI8CDObjectE
000000000020b1bc	ldur	x8, [x29, #-0x60]
000000000020b1c0	cbz	x8, 0x20b4b4
000000000020b1c4	ldur	x8, [x29, #-0x70]
000000000020b1c8	ldr	x22, [x8, #0x20]
000000000020b1cc	ldr	x21, [x22, #0x70]
000000000020b1d0	sub	x8, x29, #0x88
000000000020b1d4	add	x8, x8, #0x8
000000000020b1d8	stp	xzr, xzr, [x29, #-0x80]
000000000020b1dc	stur	x8, [x29, #-0x88]
000000000020b1e0	mov	w8, #0x17
000000000020b1e4	str	w8, [sp, #0x8]
000000000020b1e8	sub	x0, x29, #0x88
000000000020b1ec	add	x1, sp, #0x8
000000000020b1f0	add	x2, sp, #0x8
000000000020b1f4	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
000000000020b1f8	adrp	x8, 901 ; 0x590000
000000000020b1fc	add	x8, x8, #0xd94
000000000020b200	ldr	w3, [x8]
000000000020b204	sub	x1, x29, #0x88
000000000020b208	mov	x0, x21
000000000020b20c	mov	x2, #0x0
000000000020b210	bl	__ZN4Page22MakeCDChemicalPropertyERKNSt3__13setI23CDXChemicalPropertyTypeNS0_4lessIS2_EENS0_9allocatorIS2_EEEEP12StyledStringIcEi
000000000020b214	mov	x20, x0
000000000020b218	cbz	x0, 0x20b4c0
000000000020b21c	add	x1, x19, #0x28
000000000020b220	add	x0, x20, #0xe8
000000000020b224	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000020b228	mov	x0, x19
000000000020b22c	bl	__ZNK12AttachedData23IsChemicallySignificantEv
000000000020b230	mov	x1, x0
000000000020b234	mov	x0, x20
000000000020b238	bl	__ZN18CDChemicalProperty24SetChemicallySignificantEb
000000000020b23c	ldr	x8, [x20]
000000000020b240	ldr	x8, [x8, #0x70]
000000000020b244	sub	x1, x29, #0x70
000000000020b248	mov	x0, x20
000000000020b24c	blr	x8
000000000020b250	mov	x0, x20
000000000020b254	bl	__ZN18CDChemicalProperty10DeactivateEv
000000000020b258	ldr	x23, [x20, #0xe0]
000000000020b25c	cbz	x23, 0x20b4bc
000000000020b260	add	x0, sp, #0x8
000000000020b264	mov	w1, #0x0
000000000020b268	bl	__ZN9CDVariantC1Eb
000000000020b26c	ldr	x8, [x23]
000000000020b270	ldr	x8, [x8, #0x58]
000000000020b274	add	x2, sp, #0x8
000000000020b278	mov	x0, x23
000000000020b27c	mov	w1, #0x708
000000000020b280	blr	x8
000000000020b284	add	x0, sp, #0x8
000000000020b288	bl	__ZN9CDVariantD1Ev
000000000020b28c	add	x8, sp, #0x8
000000000020b290	mov	x0, x19
000000000020b294	bl	__ZNK12AttachedData14GetDisplayTextEv
000000000020b298	ldr	x8, [x23]
000000000020b29c	ldr	x8, [x8, #0x480]
000000000020b2a0	add	x1, sp, #0x8
000000000020b2a4	mov	x0, x23
000000000020b2a8	mov	w2, #0x0
000000000020b2ac	blr	x8
000000000020b2b0	ldrsb	w8, [sp, #0x1f]
000000000020b2b4	tbz	w8, #0x1f, 0x20b2c0
000000000020b2b8	ldr	x0, [sp, #0x8]
000000000020b2bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020b2c0	strb	wzr, [sp, #0x8]
000000000020b2c4	ldr	x8, [x23]
000000000020b2c8	ldr	x8, [x8, #0x498]
000000000020b2cc	add	x1, sp, #0x8
000000000020b2d0	mov	x0, x23
000000000020b2d4	blr	x8
000000000020b2d8	mov	x0, x22
000000000020b2dc	bl	__ZNK8CDObject11GetFragmentEv
000000000020b2e0	cmp	x0, #0x0
000000000020b2e4	csel	x22, x22, x0, eq
000000000020b2e8	ldr	x8, [x22]
000000000020b2ec	ldr	x9, [x8, #0x1d0]
000000000020b2f0	add	x8, sp, #0x8
000000000020b2f4	mov	x0, x22
000000000020b2f8	blr	x9
000000000020b2fc	ldp	d2, d0, [sp, #0x18]
000000000020b300	ldr	d1, [sp, #0x10]
000000000020b304	fadd	d0, d1, d0
000000000020b308	fmov	d1, #0.50000000
000000000020b30c	fmul	d0, d0, d1
000000000020b310	stp	d0, d2, [x29, #-0xa0]
000000000020b314	stur	xzr, [x29, #-0x90]
000000000020b318	sub	x2, x29, #0xa0
000000000020b31c	mov	x0, x21
000000000020b320	mov	x1, x23
000000000020b324	bl	__Z17PlaceTextBelowObjP4PageP6CDTextRKN2cs15PointTemplate3DIdEE
000000000020b328	sub	x8, x29, #0xa0
000000000020b32c	mov	x0, x22
000000000020b330	mov	x1, #0x0
000000000020b334	mov	w2, #0x0
000000000020b338	bl	__Z22StructureSetContainingPK8CDObjectP11CDObjectSetI6CDAtomEb
000000000020b33c	add	x0, sp, #0x8
000000000020b340	sub	x2, x29, #0xa0
000000000020b344	mov	x1, x21
000000000020b348	mov	w3, #0x0
000000000020b34c	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
000000000020b350	ldur	x1, [x29, #-0x98]
000000000020b354	sub	x0, x29, #0xa0
000000000020b358	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000020b35c	add	x1, sp, #0x8
000000000020b360	mov	x0, x20
000000000020b364	bl	__ZN18CDChemicalProperty37UpdateTextPositionRelativeToSelectionER14CdSetSelection
000000000020b368	mov	x0, x23
000000000020b36c	mov	x1, x19
000000000020b370	bl	__ZN18AttachedDataHelper22CreateOrUpdateInfoTagsER6CDTextRK12AttachedData
000000000020b374	ldrb	w8, [x19, #0x27]
000000000020b378	sxtb	w9, w8
000000000020b37c	ldr	x10, [x19, #0x18]
000000000020b380	cmp	w9, #0x0
000000000020b384	csel	x8, x10, x8, lt
000000000020b388	cbz	x8, 0x20b488
000000000020b38c	ldur	x26, [x29, #-0x70]
000000000020b390	sub	x8, x29, #0x70
000000000020b394	add	x25, x8, #0x8
000000000020b398	cmp	x26, x25
000000000020b39c	b.eq	0x20b488
000000000020b3a0	adrp	x21, 1160 ; 0x693000
000000000020b3a4	add	x21, x21, #0x818
000000000020b3a8	adrp	x22, 1162 ; 0x695000
000000000020b3ac	add	x22, x22, #0xa68
000000000020b3b0	ldr	x23, [x26, #0x20]
000000000020b3b4	cbz	x23, 0x20b440
000000000020b3b8	mov	x0, x23
000000000020b3bc	mov	x1, x21
000000000020b3c0	mov	x2, x22
000000000020b3c4	mov	x3, #0x0
000000000020b3c8	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000020b3cc	cbz	x0, 0x20b440
000000000020b3d0	sub	x8, x29, #0xa0
000000000020b3d4	bl	__ZNK6CDAtom11GetAllBondsEv
000000000020b3d8	ldp	x24, x27, [x29, #-0xa0]
000000000020b3dc	cmp	x24, x27
000000000020b3e0	b.eq	0x20b418
000000000020b3e4	ldr	x8, [x24]
000000000020b3e8	stur	x8, [x29, #-0x58]
000000000020b3ec	cbz	x8, 0x20b404
000000000020b3f0	sub	x0, x29, #0x70
000000000020b3f4	sub	x1, x29, #0x58
000000000020b3f8	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000020b3fc	cmp	x25, x0
000000000020b400	b.ne	0x20b424
000000000020b404	add	x24, x24, #0x8
000000000020b408	cmp	x24, x27
000000000020b40c	b.ne	0x20b3e4
000000000020b410	mov	w27, #0x1
000000000020b414	b	0x20b428
000000000020b418	mov	w27, #0x1
000000000020b41c	cbnz	x24, 0x20b430
000000000020b420	b	0x20b43c
000000000020b424	mov	w27, #0x0
000000000020b428	ldur	x24, [x29, #-0xa0]
000000000020b42c	cbz	x24, 0x20b43c
000000000020b430	stur	x24, [x29, #-0x98]
000000000020b434	mov	x0, x24
000000000020b438	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020b43c	cbz	w27, 0x20b450
000000000020b440	mov	x0, x23
000000000020b444	mov	x1, x20
000000000020b448	mov	x2, x19
000000000020b44c	bl	__ZN18AttachedDataHelper24CreateSGroupTagForObjectER8CDObjectRK18CDChemicalPropertyRK12AttachedData
000000000020b450	ldr	x9, [x26, #0x8]
000000000020b454	cbz	x9, 0x20b468
000000000020b458	mov	x8, x9
000000000020b45c	ldr	x9, [x9]
000000000020b460	cbnz	x9, 0x20b458
000000000020b464	b	0x20b47c
000000000020b468	ldr	x8, [x26, #0x10]
000000000020b46c	ldr	x9, [x8]
000000000020b470	cmp	x9, x26
000000000020b474	mov	x26, x8
000000000020b478	b.ne	0x20b468
000000000020b47c	mov	x26, x8
000000000020b480	cmp	x8, x25
000000000020b484	b.ne	0x20b3b0
000000000020b488	adrp	x8, 1140 ; 0x67f000
000000000020b48c	add	x8, x8, #0x120
000000000020b490	add	x8, x8, #0x10
000000000020b494	str	x8, [sp, #0x8]
000000000020b498	add	x8, sp, #0x8
000000000020b49c	add	x0, x8, #0x238
000000000020b4a0	ldr	x1, [sp, #0x248]
000000000020b4a4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000020b4a8	add	x0, sp, #0x8
000000000020b4ac	bl	__ZN11CdSelectionD2Ev
000000000020b4b0	b	0x20b4c0
000000000020b4b4	mov	x20, #0x0
000000000020b4b8	b	0x20b4cc
000000000020b4bc	mov	x20, #0x0
000000000020b4c0	ldur	x1, [x29, #-0x80]
000000000020b4c4	sub	x0, x29, #0x88
000000000020b4c8	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
000000000020b4cc	ldur	x1, [x29, #-0x68]
000000000020b4d0	sub	x0, x29, #0x70
000000000020b4d4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000020b4d8	mov	x0, x20
000000000020b4dc	add	sp, sp, #0x2b0
000000000020b4e0	ldp	x29, x30, [sp, #0x50]
000000000020b4e4	ldp	x20, x19, [sp, #0x40]
000000000020b4e8	ldp	x22, x21, [sp, #0x30]
000000000020b4ec	ldp	x24, x23, [sp, #0x20]
000000000020b4f0	ldp	x26, x25, [sp, #0x10]
000000000020b4f4	ldp	x28, x27, [sp], #0x60
000000000020b4f8	ret
000000000020b4fc	mov	x19, x0
000000000020b500	ldur	x1, [x29, #-0x98]
000000000020b504	sub	x0, x29, #0xa0
000000000020b508	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000020b50c	b	0x20b588
000000000020b510	b	0x20b564
000000000020b514	b	0x20b564
000000000020b518	b	0x20b564
000000000020b51c	mov	x19, x0
000000000020b520	ldrsb	w8, [sp, #0x1f]
000000000020b524	tbz	w8, #0x1f, 0x20b588
000000000020b528	ldr	x0, [sp, #0x8]
000000000020b52c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020b530	b	0x20b588
000000000020b534	b	0x20b564
000000000020b538	mov	x19, x0
000000000020b53c	add	x0, sp, #0x8
000000000020b540	bl	__ZN9CDVariantD1Ev
000000000020b544	b	0x20b588
000000000020b548	b	0x20b564
000000000020b54c	b	0x20b55c
000000000020b550	b	0x20b564
000000000020b554	b	0x20b564
000000000020b558	b	0x20b55c
000000000020b55c	mov	x19, x0
000000000020b560	b	0x20b580
000000000020b564	mov	x19, x0
; ... (truncated 16 instructions)
```

### `AttachedDataHelper::GetTaggableObjects(CDObjectSet<CDObject> const&)`

- **符号原名**：`__ZN18AttachedDataHelper18GetTaggableObjectsERK11CDObjectSetI8CDObjectE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：175 行

```asm
000000000020b5a8	sub	sp, sp, #0x80
000000000020b5ac	stp	x28, x27, [sp, #0x20]
000000000020b5b0	stp	x26, x25, [sp, #0x30]
000000000020b5b4	stp	x24, x23, [sp, #0x40]
000000000020b5b8	stp	x22, x21, [sp, #0x50]
000000000020b5bc	stp	x20, x19, [sp, #0x60]
000000000020b5c0	stp	x29, x30, [sp, #0x70]
000000000020b5c4	add	x29, sp, #0x70
000000000020b5c8	mov	x20, x0
000000000020b5cc	mov	x19, x8
000000000020b5d0	mov	x8, sp
000000000020b5d4	add	x25, x8, #0x8
000000000020b5d8	stp	xzr, xzr, [sp, #0x8]
000000000020b5dc	str	x25, [sp]
000000000020b5e0	mov	x8, x19
000000000020b5e4	str	xzr, [x8, #0x8]!
000000000020b5e8	str	xzr, [x19, #0x10]
000000000020b5ec	str	x8, [x19]
000000000020b5f0	mov	x26, x0
000000000020b5f4	ldr	x27, [x26], #0x8
000000000020b5f8	cmp	x27, x26
000000000020b5fc	b.eq	0x20b6b4
000000000020b600	adrp	x21, 1160 ; 0x693000
000000000020b604	add	x21, x21, #0x818
000000000020b608	adrp	x22, 1165 ; 0x698000
000000000020b60c	add	x22, x22, #0x948
000000000020b610	ldr	x24, [x27, #0x20]
000000000020b614	cbz	x24, 0x20b678
000000000020b618	mov	x0, x24
000000000020b61c	mov	x1, x21
000000000020b620	mov	x2, x22
000000000020b624	mov	x3, #0x0
000000000020b628	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000020b62c	cbz	x0, 0x20b678
000000000020b630	mov	x23, x0
000000000020b634	str	x24, [sp, #0x18]
000000000020b638	add	x1, sp, #0x18
000000000020b63c	add	x2, sp, #0x18
000000000020b640	mov	x0, x19
000000000020b644	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000020b648	ldr	x8, [x23, #0xf0]
000000000020b64c	str	x8, [sp, #0x18]
000000000020b650	add	x1, sp, #0x18
000000000020b654	add	x2, sp, #0x18
000000000020b658	mov	x0, x19
000000000020b65c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000020b660	ldr	x8, [x23, #0xf8]
000000000020b664	str	x8, [sp, #0x18]
000000000020b668	add	x1, sp, #0x18
000000000020b66c	add	x2, sp, #0x18
000000000020b670	mov	x0, x19
000000000020b674	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000020b678	ldr	x9, [x27, #0x8]
000000000020b67c	cbz	x9, 0x20b690
000000000020b680	mov	x8, x9
000000000020b684	ldr	x9, [x9]
000000000020b688	cbnz	x9, 0x20b680
000000000020b68c	b	0x20b6a4
000000000020b690	ldr	x8, [x27, #0x10]
000000000020b694	ldr	x9, [x8]
000000000020b698	cmp	x9, x27
000000000020b69c	mov	x27, x8
000000000020b6a0	b.ne	0x20b690
000000000020b6a4	mov	x27, x8
000000000020b6a8	cmp	x8, x26
000000000020b6ac	b.ne	0x20b610
000000000020b6b0	ldr	x27, [x20]
000000000020b6b4	cmp	x27, x26
000000000020b6b8	b.eq	0x20b808
000000000020b6bc	adrp	x21, 1160 ; 0x693000
000000000020b6c0	add	x21, x21, #0x818
000000000020b6c4	adrp	x22, 1162 ; 0x695000
000000000020b6c8	add	x22, x22, #0xa68
000000000020b6cc	ldr	x23, [x27, #0x20]
000000000020b6d0	cbz	x23, 0x20b700
000000000020b6d4	mov	x0, x23
000000000020b6d8	mov	x1, x21
000000000020b6dc	mov	x2, x22
000000000020b6e0	mov	x3, #0x0
000000000020b6e4	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000020b6e8	cbz	x0, 0x20b700
000000000020b6ec	str	x23, [sp, #0x18]
000000000020b6f0	add	x1, sp, #0x18
000000000020b6f4	add	x2, sp, #0x18
000000000020b6f8	mov	x0, x19
000000000020b6fc	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000020b700	ldr	x9, [x27, #0x8]
000000000020b704	cbz	x9, 0x20b718
000000000020b708	mov	x8, x9
000000000020b70c	ldr	x9, [x9]
000000000020b710	cbnz	x9, 0x20b708
000000000020b714	b	0x20b72c
000000000020b718	ldr	x8, [x27, #0x10]
000000000020b71c	ldr	x9, [x8]
000000000020b720	cmp	x9, x27
000000000020b724	mov	x27, x8
000000000020b728	b.ne	0x20b718
000000000020b72c	mov	x27, x8
000000000020b730	cmp	x8, x26
000000000020b734	b.ne	0x20b6cc
000000000020b738	ldr	x24, [x20]
000000000020b73c	ldr	x8, [x19, #0x10]
000000000020b740	cmp	x8, #0x0
000000000020b744	ccmp	x24, x26, #0x4, eq
000000000020b748	b.eq	0x20b808
000000000020b74c	adrp	x20, 1160 ; 0x693000
000000000020b750	add	x20, x20, #0x818
000000000020b754	adrp	x21, 1152 ; 0x68b000
000000000020b758	add	x21, x21, #0x170
000000000020b75c	ldr	x22, [x24, #0x20]
000000000020b760	cbz	x22, 0x20b7d0
000000000020b764	mov	x0, x22
000000000020b768	mov	x1, x20
000000000020b76c	mov	x2, x21
000000000020b770	mov	x3, #0x0
000000000020b774	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000020b778	cbz	x0, 0x20b7d0
000000000020b77c	mov	x23, x0
000000000020b780	str	x22, [sp, #0x18]
000000000020b784	mov	x0, sp
000000000020b788	add	x1, sp, #0x18
000000000020b78c	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000020b790	cmp	x25, x0
000000000020b794	b.ne	0x20b7d0
000000000020b798	mov	x0, x23
000000000020b79c	bl	__ZNK9CDBracket16GetPairedBracketEv
000000000020b7a0	mov	x23, x0
000000000020b7a4	cbz	x0, 0x20b7d0
000000000020b7a8	str	x22, [sp, #0x18]
000000000020b7ac	add	x1, sp, #0x18
000000000020b7b0	add	x2, sp, #0x18
000000000020b7b4	mov	x0, x19
000000000020b7b8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000020b7bc	str	x23, [sp, #0x18]
000000000020b7c0	mov	x0, sp
000000000020b7c4	add	x1, sp, #0x18
000000000020b7c8	add	x2, sp, #0x18
000000000020b7cc	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000020b7d0	ldr	x9, [x24, #0x8]
000000000020b7d4	cbz	x9, 0x20b7e8
000000000020b7d8	mov	x8, x9
000000000020b7dc	ldr	x9, [x9]
000000000020b7e0	cbnz	x9, 0x20b7d8
000000000020b7e4	b	0x20b7fc
000000000020b7e8	ldr	x8, [x24, #0x10]
000000000020b7ec	ldr	x9, [x8]
000000000020b7f0	cmp	x9, x24
000000000020b7f4	mov	x24, x8
000000000020b7f8	b.ne	0x20b7e8
000000000020b7fc	mov	x24, x8
000000000020b800	cmp	x8, x26
000000000020b804	b.ne	0x20b75c
000000000020b808	ldr	x1, [sp, #0x8]
000000000020b80c	mov	x0, sp
000000000020b810	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000020b814	ldp	x29, x30, [sp, #0x70]
000000000020b818	ldp	x20, x19, [sp, #0x60]
000000000020b81c	ldp	x22, x21, [sp, #0x50]
000000000020b820	ldp	x24, x23, [sp, #0x40]
000000000020b824	ldp	x26, x25, [sp, #0x30]
000000000020b828	ldp	x28, x27, [sp, #0x20]
000000000020b82c	add	sp, sp, #0x80
000000000020b830	ret
000000000020b834	b	0x20b840
000000000020b838	b	0x20b840
000000000020b83c	b	0x20b840
000000000020b840	mov	x20, x0
000000000020b844	ldr	x1, [x19, #0x8]
000000000020b848	mov	x0, x19
000000000020b84c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000020b850	ldr	x1, [sp, #0x8]
000000000020b854	mov	x0, sp
000000000020b858	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000020b85c	mov	x0, x20
000000000020b860	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `AttachedDataHelper::CreateOrUpdateInfoTags(CDText&, AttachedData const&)`

- **符号原名**：`__ZN18AttachedDataHelper22CreateOrUpdateInfoTagsER6CDTextRK12AttachedData`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：140 行

```asm
000000000020b864	sub	sp, sp, #0x50
000000000020b868	stp	x22, x21, [sp, #0x20]
000000000020b86c	stp	x20, x19, [sp, #0x30]
000000000020b870	stp	x29, x30, [sp, #0x40]
000000000020b874	add	x29, sp, #0x40
000000000020b878	mov	x19, x1
000000000020b87c	mov	x20, x0
000000000020b880	adrp	x1, 1049 ; 0x624000
000000000020b884	add	x1, x1, #0x692 ; literal pool for: "attachedDataSearchOperator"
000000000020b888	add	x0, sp, #0x8
000000000020b88c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020b890	add	x1, sp, #0x8
000000000020b894	mov	x0, x20
000000000020b898	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000020b89c	mov	x21, x0
000000000020b8a0	ldrsb	w8, [sp, #0x1f]
000000000020b8a4	tbnz	w8, #0x1f, 0x20b8b0
000000000020b8a8	cbnz	x21, 0x20b944
000000000020b8ac	b	0x20b8bc
000000000020b8b0	ldr	x0, [sp, #0x8]
000000000020b8b4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020b8b8	cbnz	x21, 0x20b944
000000000020b8bc	ldr	w8, [x19, #0x8]
000000000020b8c0	cmp	w8, #0x1
000000000020b8c4	b.lt	0x20b950
000000000020b8c8	mov	w0, #0x2b0
000000000020b8cc	bl	0x5759bc ; symbol stub for: __Znwm
000000000020b8d0	mov	x21, x0
000000000020b8d4	ldr	x22, [x20, #0x70]
000000000020b8d8	adrp	x1, 1049 ; 0x624000
000000000020b8dc	add	x1, x1, #0x692 ; literal pool for: "attachedDataSearchOperator"
000000000020b8e0	add	x0, sp, #0x8
000000000020b8e4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020b8e8	add	x2, sp, #0x8
000000000020b8ec	mov	x0, x21
000000000020b8f0	mov	x1, x22
000000000020b8f4	bl	__ZN11CDObjectTagC1EP4PageRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
000000000020b8f8	ldrsb	w8, [sp, #0x1f]
000000000020b8fc	tbz	w8, #0x1f, 0x20b908
000000000020b900	ldr	x0, [sp, #0x8]
000000000020b904	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020b908	adrp	x1, 1049 ; 0x624000
000000000020b90c	add	x1, x1, #0x6ad ; literal pool for: "unknown"
000000000020b910	add	x0, sp, #0x8
000000000020b914	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020b918	ldr	x8, [x20]
000000000020b91c	ldr	x8, [x8, #0x150]
000000000020b920	add	x1, sp, #0x8
000000000020b924	mov	x0, x20
000000000020b928	mov	x2, x21
000000000020b92c	mov	w3, #0x0
000000000020b930	blr	x8
000000000020b934	ldrsb	w8, [sp, #0x1f]
000000000020b938	tbz	w8, #0x1f, 0x20b944
000000000020b93c	ldr	x0, [sp, #0x8]
000000000020b940	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020b944	ldr	w1, [x19, #0x8]
000000000020b948	mov	x0, x21
000000000020b94c	bl	__ZN11CDObjectTag11SetTagValueEi
000000000020b950	adrp	x1, 1049 ; 0x624000
000000000020b954	add	x1, x1, #0x6b5 ; literal pool for: "attachedDataTagPosition"
000000000020b958	add	x0, sp, #0x8
000000000020b95c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020b960	add	x1, sp, #0x8
000000000020b964	mov	x0, x20
000000000020b968	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000020b96c	mov	x21, x0
000000000020b970	ldrsb	w8, [sp, #0x1f]
000000000020b974	tbnz	w8, #0x1f, 0x20b980
000000000020b978	cbnz	x21, 0x20ba20
000000000020b97c	b	0x20b98c
000000000020b980	ldr	x0, [sp, #0x8]
000000000020b984	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020b988	cbnz	x21, 0x20ba20
000000000020b98c	ldrb	w8, [x19, #0x27]
000000000020b990	sxtb	w9, w8
000000000020b994	ldr	x10, [x19, #0x18]
000000000020b998	cmp	w9, #0x0
000000000020b99c	csel	x8, x10, x8, lt
000000000020b9a0	cbz	x8, 0x20ba2c
000000000020b9a4	mov	w0, #0x2b0
000000000020b9a8	bl	0x5759bc ; symbol stub for: __Znwm
000000000020b9ac	mov	x21, x0
000000000020b9b0	ldr	x22, [x20, #0x70]
000000000020b9b4	adrp	x1, 1049 ; 0x624000
000000000020b9b8	add	x1, x1, #0x6b5 ; literal pool for: "attachedDataTagPosition"
000000000020b9bc	add	x0, sp, #0x8
000000000020b9c0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020b9c4	add	x2, sp, #0x8
000000000020b9c8	mov	x0, x21
000000000020b9cc	mov	x1, x22
000000000020b9d0	bl	__ZN11CDObjectTagC1EP4PageRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
000000000020b9d4	ldrsb	w8, [sp, #0x1f]
000000000020b9d8	tbz	w8, #0x1f, 0x20b9e4
000000000020b9dc	ldr	x0, [sp, #0x8]
000000000020b9e0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020b9e4	adrp	x1, 1049 ; 0x624000
000000000020b9e8	add	x1, x1, #0x6ad ; literal pool for: "unknown"
000000000020b9ec	add	x0, sp, #0x8
000000000020b9f0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020b9f4	ldr	x8, [x20]
000000000020b9f8	ldr	x8, [x8, #0x150]
000000000020b9fc	add	x1, sp, #0x8
000000000020ba00	mov	x0, x20
000000000020ba04	mov	x2, x21
000000000020ba08	mov	w3, #0x0
000000000020ba0c	blr	x8
000000000020ba10	ldrsb	w8, [sp, #0x1f]
000000000020ba14	tbz	w8, #0x1f, 0x20ba20
000000000020ba18	ldr	x0, [sp, #0x8]
000000000020ba1c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020ba20	ldr	w1, [x19, #0x4]
000000000020ba24	mov	x0, x21
000000000020ba28	bl	__ZN11CDObjectTag11SetTagValueEi
000000000020ba2c	ldp	x29, x30, [sp, #0x40]
000000000020ba30	ldp	x20, x19, [sp, #0x30]
000000000020ba34	ldp	x22, x21, [sp, #0x20]
000000000020ba38	add	sp, sp, #0x50
000000000020ba3c	ret
000000000020ba40	b	0x20ba78
000000000020ba44	b	0x20ba50
000000000020ba48	b	0x20ba68
000000000020ba4c	b	0x20ba78
000000000020ba50	mov	x19, x0
000000000020ba54	ldrsb	w8, [sp, #0x1f]
000000000020ba58	tbz	w8, #0x1f, 0x20ba6c
000000000020ba5c	ldr	x0, [sp, #0x8]
000000000020ba60	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020ba64	b	0x20ba6c
000000000020ba68	mov	x19, x0
000000000020ba6c	mov	x0, x21
000000000020ba70	b	0x20ba88
000000000020ba74	b	0x20ba78
000000000020ba78	mov	x19, x0
000000000020ba7c	ldrsb	w8, [sp, #0x1f]
000000000020ba80	tbz	w8, #0x1f, 0x20ba8c
000000000020ba84	ldr	x0, [sp, #0x8]
000000000020ba88	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020ba8c	mov	x0, x19
000000000020ba90	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `AttachedDataHelper::CreateSGroupTagForObject(CDObject&, CDChemicalProperty const&, AttachedData const&)`

- **符号原名**：`__ZN18AttachedDataHelper24CreateSGroupTagForObjectER8CDObjectRK18CDChemicalPropertyRK12AttachedData`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：113 行

```asm
000000000020ba94	sub	sp, sp, #0x80
000000000020ba98	stp	x24, x23, [sp, #0x40]
000000000020ba9c	stp	x22, x21, [sp, #0x50]
000000000020baa0	stp	x20, x19, [sp, #0x60]
000000000020baa4	stp	x29, x30, [sp, #0x70]
000000000020baa8	add	x29, sp, #0x70
000000000020baac	mov	x21, x2
000000000020bab0	mov	x22, x1
000000000020bab4	mov	x20, x0
000000000020bab8	mov	w0, #0x2b0
000000000020babc	bl	0x5759bc ; symbol stub for: __Znwm
000000000020bac0	mov	x19, x0
000000000020bac4	ldr	x23, [x20, #0x70]
000000000020bac8	adrp	x1, 1047 ; 0x622000
000000000020bacc	add	x1, x1, #0xc13 ; literal pool for: "attachedData"
000000000020bad0	add	x0, sp, #0x18
000000000020bad4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020bad8	add	x2, sp, #0x18
000000000020badc	mov	x0, x19
000000000020bae0	mov	x1, x23
000000000020bae4	bl	__ZN11CDObjectTagC1EP4PageRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
000000000020bae8	ldrsb	w8, [sp, #0x2f]
000000000020baec	tbz	w8, #0x1f, 0x20baf8
000000000020baf0	ldr	x0, [sp, #0x18]
000000000020baf4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020baf8	ldr	w1, [x22, #0x64]
000000000020bafc	mov	x0, x19
000000000020bb00	bl	__ZN11CDObjectTag11SetTagValueEi
000000000020bb04	adrp	x1, 1049 ; 0x624000
000000000020bb08	add	x1, x1, #0x6ad ; literal pool for: "unknown"
000000000020bb0c	add	x0, sp, #0x18
000000000020bb10	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020bb14	ldr	x8, [x20]
000000000020bb18	ldr	x8, [x8, #0x150]
000000000020bb1c	add	x1, sp, #0x18
000000000020bb20	mov	x0, x20
000000000020bb24	mov	x2, x19
000000000020bb28	mov	w3, #0x1
000000000020bb2c	blr	x8
000000000020bb30	ldrsb	w8, [sp, #0x2f]
000000000020bb34	tbz	w8, #0x1f, 0x20bb40
000000000020bb38	ldr	x0, [sp, #0x18]
000000000020bb3c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020bb40	ldr	x22, [x19, #0x70]
000000000020bb44	str	wzr, [sp, #0x18]
000000000020bb48	str	xzr, [sp, #0x20]
000000000020bb4c	strb	wzr, [sp, #0x28]
000000000020bb50	add	x8, sp, #0x18
000000000020bb54	add	x0, x8, #0x14
000000000020bb58	mov	w1, #0x3
000000000020bb5c	bl	__ZN7CDColorC1E11ColorMethod
000000000020bb60	strh	wzr, [sp, #0x18]
000000000020bb64	mov	x0, x22
000000000020bb68	mov	w1, #0x81a
000000000020bb6c	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
000000000020bb70	bl	__ZNK9CDVariant5AsIntEv
000000000020bb74	strh	w0, [sp, #0x1a]
000000000020bb78	mov	x0, x22
000000000020bb7c	mov	w1, #0x81e
000000000020bb80	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
000000000020bb84	bl	__ZNK9CDVariant5AsIntEv
000000000020bb88	and	w8, w0, #0xffffff9f
000000000020bb8c	strb	w8, [sp, #0x28]
000000000020bb90	mov	x0, x22
000000000020bb94	mov	w1, #0x81c
000000000020bb98	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
000000000020bb9c	bl	__ZNK9CDVariant8AsDoubleEv
000000000020bba0	fmov	d1, #0.75000000
000000000020bba4	fmul	d0, d0, d1
000000000020bba8	str	d0, [sp, #0x20]
000000000020bbac	ldr	x0, [x22, #0x8]
000000000020bbb0	add	x8, sp, #0x8
000000000020bbb4	bl	__ZNK12DocumentBase18GetForegroundColorEv
000000000020bbb8	ldur	q0, [sp, #0x8]
000000000020bbbc	stur	q0, [sp, #0x2c]
000000000020bbc0	ldr	x8, [x19, #0x108]
000000000020bbc4	str	x8, [x19, #0x110]
000000000020bbc8	add	x1, sp, #0x18
000000000020bbcc	mov	x0, x19
000000000020bbd0	mov	w2, #0xff
000000000020bbd4	bl	__ZN6CDText11InsertStyleERK19CaptionStyleElementh
000000000020bbd8	add	x1, x21, #0x10
000000000020bbdc	ldr	x8, [x19]
000000000020bbe0	ldr	x8, [x8, #0x480]
000000000020bbe4	mov	x0, x19
000000000020bbe8	mov	w2, #0x0
000000000020bbec	blr	x8
000000000020bbf0	ldr	w2, [x21, #0x4]
000000000020bbf4	mov	x0, x20
000000000020bbf8	mov	x1, x19
000000000020bbfc	bl	__ZN18AttachedDataHelper23SetTagPositionForObjectERK8CDObjectR11CDObjectTagN21CDXAttachedDataHelper23AttachedDataTagPositionE
000000000020bc00	ldp	x29, x30, [sp, #0x70]
000000000020bc04	ldp	x20, x19, [sp, #0x60]
000000000020bc08	ldp	x22, x21, [sp, #0x50]
000000000020bc0c	ldp	x24, x23, [sp, #0x40]
000000000020bc10	add	sp, sp, #0x80
000000000020bc14	ret
000000000020bc18	mov	x20, x0
000000000020bc1c	ldrsb	w8, [sp, #0x2f]
000000000020bc20	tbz	w8, #0x1f, 0x20bc50
000000000020bc24	ldr	x0, [sp, #0x18]
000000000020bc28	b	0x20bc4c
000000000020bc2c	mov	x20, x0
000000000020bc30	ldrsb	w8, [sp, #0x2f]
000000000020bc34	tbz	w8, #0x1f, 0x20bc48
000000000020bc38	ldr	x0, [sp, #0x18]
000000000020bc3c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020bc40	b	0x20bc48
000000000020bc44	mov	x20, x0
000000000020bc48	mov	x0, x19
000000000020bc4c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020bc50	mov	x0, x20
000000000020bc54	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `AttachedDataHelper::SetTagPositionForObject(CDObject const&, CDObjectTag&, CDXAttachedDataHelper::AttachedDataTagPosition)`

- **符号原名**：`__ZN18AttachedDataHelper23SetTagPositionForObjectERK8CDObjectR11CDObjectTagN21CDXAttachedDataHelper23AttachedDataTagPositionE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：52 行

```asm
000000000020b0b0	sub	sp, sp, #0xa0
000000000020b0b4	stp	x22, x21, [sp, #0x70]
000000000020b0b8	stp	x20, x19, [sp, #0x80]
000000000020b0bc	stp	x29, x30, [sp, #0x90]
000000000020b0c0	add	x29, sp, #0x90
000000000020b0c4	mov	x20, x2
000000000020b0c8	mov	x19, x1
000000000020b0cc	mov	x21, x0
000000000020b0d0	ldr	x8, [x0]
000000000020b0d4	ldr	x9, [x8, #0x1d8]
000000000020b0d8	sub	x8, x29, #0x40
000000000020b0dc	blr	x9
000000000020b0e0	ldr	x8, [x19]
000000000020b0e4	ldr	x9, [x8, #0x1d0]
000000000020b0e8	add	x8, sp, #0x20
000000000020b0ec	mov	x0, x19
000000000020b0f0	blr	x9
000000000020b0f4	add	x8, sp, #0x40
000000000020b0f8	add	x0, sp, #0x20
000000000020b0fc	sub	x1, x29, #0x40
000000000020b100	mov	x2, x20
000000000020b104	bl	0x573fc4 ; symbol stub for: __ZN21CDXAttachedDataHelper23GetTagPositionForObjectERKN2cs12RectTemplateIdEES4_NS_23AttachedDataTagPositionE
000000000020b108	add	x20, x19, #0x210
000000000020b10c	mov	x0, x20
000000000020b110	mov	w1, #0x2
000000000020b114	bl	__ZN20CDPositionableObject14SetPositioningE15PositioningType
000000000020b118	ldr	x8, [x21]
000000000020b11c	ldr	x9, [x8, #0x1f8]
000000000020b120	mov	x8, sp
000000000020b124	mov	x0, x21
000000000020b128	blr	x9
000000000020b12c	ldr	q0, [sp]
000000000020b130	ldr	q1, [sp, #0x40]
000000000020b134	fsub.2d	v0, v1, v0
000000000020b138	str	q0, [sp, #0x20]
000000000020b13c	str	xzr, [sp, #0x30]
000000000020b140	add	x1, sp, #0x20
000000000020b144	mov	x0, x20
000000000020b148	bl	__ZN20CDPositionableObject20SetPositioningOffsetERKN2cs15PointTemplate3DIdEE
000000000020b14c	ldr	x0, [x19, #0x2a0]
000000000020b150	ldr	x8, [x0]
000000000020b154	ldr	x8, [x8, #0xb0]
000000000020b158	blr	x8
000000000020b15c	ldr	x0, [x19, #0x2a0]
000000000020b160	ldr	x8, [x0]
000000000020b164	ldr	x8, [x8, #0x1c0]
000000000020b168	blr	x8
000000000020b16c	ldp	x29, x30, [sp, #0x90]
000000000020b170	ldp	x20, x19, [sp, #0x80]
000000000020b174	ldp	x22, x21, [sp, #0x70]
000000000020b178	add	sp, sp, #0xa0
000000000020b17c	ret
```

