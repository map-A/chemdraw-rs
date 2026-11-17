# 类反汇编规范：`ExpandedRNABaseCleaner`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ExpandedRNABaseCleaner::CleanExpandedRNABase(CDAtom&, ExpandedRNABaseCleaner::BaseOrientation, bool) const` | 634 | Complex |
| `ExpandedRNABaseCleaner::GetHydrogenBondedAtomsInExpandedResidue(CDChemicalProperty const&)` | 107 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ExpandedRNABaseCleaner::CleanExpandedRNABase(CDAtom&, ExpandedRNABaseCleaner::BaseOrientation, bool) const`

- **符号原名**：`__ZNK22ExpandedRNABaseCleaner20CleanExpandedRNABaseER6CDAtomNS_15BaseOrientationEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：634 行

```asm
000000000013c984	sub	sp, sp, #0x190
000000000013c988	stp	d13, d12, [sp, #0x100]
000000000013c98c	stp	d11, d10, [sp, #0x110]
000000000013c990	stp	d9, d8, [sp, #0x120]
000000000013c994	stp	x28, x27, [sp, #0x130]
000000000013c998	stp	x26, x25, [sp, #0x140]
000000000013c99c	stp	x24, x23, [sp, #0x150]
000000000013c9a0	stp	x22, x21, [sp, #0x160]
000000000013c9a4	stp	x20, x19, [sp, #0x170]
000000000013c9a8	stp	x29, x30, [sp, #0x180]
000000000013c9ac	add	x29, sp, #0x180
000000000013c9b0	mov	x21, x3
000000000013c9b4	mov	x22, x2
000000000013c9b8	mov	x19, x1
000000000013c9bc	mov	x0, x1
000000000013c9c0	bl	__ZNK6CDAtom18GetExpandedResidueEv
000000000013c9c4	mov	x23, x0
000000000013c9c8	mov	x0, x19
000000000013c9cc	bl	__ZN14SequenceHelper25FindPrimaryAtomForMonomerER6CDAtom
000000000013c9d0	cbz	x0, 0x13d0c0
000000000013c9d4	cbz	x23, 0x13d0c0
000000000013c9d8	mov	x20, x0
000000000013c9dc	add	x8, sp, #0x38
000000000013c9e0	stp	xzr, xzr, [sp, #0x40]
000000000013c9e4	add	x26, x8, #0x8
000000000013c9e8	str	x26, [sp, #0x38]
000000000013c9ec	add	x8, sp, #0xa0
000000000013c9f0	mov	x0, x19
000000000013c9f4	bl	__ZN14SequenceHelper21CollectAtomsOfMonomerER6CDAtom
000000000013c9f8	add	x0, sp, #0x38
000000000013c9fc	add	x1, sp, #0xa0
000000000013ca00	bl	__ZN5CDSetI6CDAtom16CDInstanceIDLessIS0_EE5UnionERKS3_
000000000013ca04	ldr	x1, [sp, #0xa8]
000000000013ca08	add	x0, sp, #0xa0
000000000013ca0c	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000013ca10	mov	x0, x19
000000000013ca14	bl	__ZNK6CDAtom18GetExpandedResidueEv
000000000013ca18	mov	x23, x0
000000000013ca1c	cbz	x0, 0x13d0ec
000000000013ca20	add	x24, sp, #0xa0
000000000013ca24	add	x8, sp, #0xa0
000000000013ca28	mov	x0, x23
000000000013ca2c	bl	__ZNK18CDChemicalProperty16GetExternalBondsEv
000000000013ca30	ldr	x27, [sp, #0xa0]
000000000013ca34	add	x25, x24, #0x8
000000000013ca38	cmp	x27, x25
000000000013ca3c	b.eq	0x13cab4
000000000013ca40	ldr	x1, [x27, #0x28]
000000000013ca44	mov	x0, x23
000000000013ca48	bl	__ZN18CDChemicalProperty15GetExternalAtomERS_R6CDBond
000000000013ca4c	mov	x24, x0
000000000013ca50	bl	__ZNK6CDAtom16IsUnlinkedBranchEv
000000000013ca54	cbz	w0, 0x13ca7c
000000000013ca58	add	x8, sp, #0x50
000000000013ca5c	mov	x0, x24
000000000013ca60	bl	__ZN14SequenceHelper21CollectAtomsOfMonomerER6CDAtom
000000000013ca64	add	x0, sp, #0x38
000000000013ca68	add	x1, sp, #0x50
000000000013ca6c	bl	__ZN5CDSetI6CDAtom16CDInstanceIDLessIS0_EE5UnionERKS3_
000000000013ca70	ldr	x1, [sp, #0x58]
000000000013ca74	add	x0, sp, #0x50
000000000013ca78	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000013ca7c	ldr	x9, [x27, #0x8]
000000000013ca80	cbz	x9, 0x13ca94
000000000013ca84	mov	x8, x9
000000000013ca88	ldr	x9, [x9]
000000000013ca8c	cbnz	x9, 0x13ca84
000000000013ca90	b	0x13caa8
000000000013ca94	ldr	x8, [x27, #0x10]
000000000013ca98	ldr	x9, [x8]
000000000013ca9c	cmp	x9, x27
000000000013caa0	mov	x27, x8
000000000013caa4	b.ne	0x13ca94
000000000013caa8	mov	x27, x8
000000000013caac	cmp	x8, x25
000000000013cab0	b.ne	0x13ca40
000000000013cab4	ldr	x1, [sp, #0xa8]
000000000013cab8	add	x0, sp, #0xa0
000000000013cabc	bl	__ZNSt3__16__treeINS_12__value_typeIjP6CDBondEENS_19__map_value_compareIjS4_NS_4lessIjEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000013cac0	ldr	x8, [x20]
000000000013cac4	ldr	x9, [x8, #0x1f8]
000000000013cac8	add	x8, sp, #0x20
000000000013cacc	mov	x0, x20
000000000013cad0	blr	x9
000000000013cad4	mov	x0, x19
000000000013cad8	bl	__ZNK6CDAtom18GetExpandedResidueEv
000000000013cadc	add	x8, sp, #0xa0
000000000013cae0	bl	__ZN22ExpandedRNABaseCleaner39GetHydrogenBondedAtomsInExpandedResidueERK18CDChemicalProperty
000000000013cae4	ldp	x23, x24, [sp, #0xa0]
000000000013cae8	cbz	x23, 0x13caf8
000000000013caec	str	x23, [sp, #0xa8]
000000000013caf0	mov	x0, x23
000000000013caf4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000013caf8	cmp	x23, x24
000000000013cafc	b.eq	0x13ce08
000000000013cb00	mov	x0, x19
000000000013cb04	bl	__ZNK6CDAtom18GetExpandedResidueEv
000000000013cb08	mov	x24, x0
000000000013cb0c	cbz	x0, 0x13ce08
000000000013cb10	mov	x0, x19
000000000013cb14	bl	__ZN14SequenceHelper25FindPrimaryAtomForMonomerER6CDAtom
000000000013cb18	mov	x23, x0
000000000013cb1c	sub	x8, x29, #0x98
000000000013cb20	mov	x0, x24
000000000013cb24	bl	__ZN22ExpandedRNABaseCleaner39GetHydrogenBondedAtomsInExpandedResidueERK18CDChemicalProperty
000000000013cb28	cbz	x23, 0x13cdf8
000000000013cb2c	ldp	x0, x8, [x29, #-0x98]
000000000013cb30	cmp	x0, x8
000000000013cb34	b.eq	0x13cdfc
000000000013cb38	add	x8, sp, #0xa0
000000000013cb3c	mov	x0, x24
000000000013cb40	bl	__ZNK18CDChemicalProperty16GetExternalBondsEv
000000000013cb44	ldp	x1, x24, [sp, #0xa8]
000000000013cb48	add	x0, sp, #0xa0
000000000013cb4c	bl	__ZNSt3__16__treeINS_12__value_typeIjP6CDBondEENS_19__map_value_compareIjS4_NS_4lessIjEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000013cb50	cbz	x24, 0x13cdf8
000000000013cb54	ldp	x8, x9, [x29, #-0x98]
000000000013cb58	sub	x9, x9, x8
000000000013cb5c	cmp	x9, #0x8
000000000013cb60	b.ne	0x13cbe0
000000000013cb64	ldr	x8, [x23]
000000000013cb68	ldr	x9, [x8, #0x1f8]
000000000013cb6c	add	x8, sp, #0xa0
000000000013cb70	mov	x0, x23
000000000013cb74	blr	x9
000000000013cb78	ldr	d8, [sp, #0xa0]
000000000013cb7c	ldur	x8, [x29, #-0x98]
000000000013cb80	ldr	x0, [x8]
000000000013cb84	ldr	x8, [x0]
000000000013cb88	ldr	x9, [x8, #0x1f8]
000000000013cb8c	add	x8, sp, #0x50
000000000013cb90	blr	x9
000000000013cb94	ldr	d9, [sp, #0x50]
000000000013cb98	ldr	x8, [x23]
000000000013cb9c	ldr	x9, [x8, #0x1f8]
000000000013cba0	add	x8, sp, #0xa0
000000000013cba4	mov	x0, x23
000000000013cba8	blr	x9
000000000013cbac	ldr	d10, [sp, #0xa8]
000000000013cbb0	ldur	x8, [x29, #-0x98]
000000000013cbb4	ldr	x0, [x8]
000000000013cbb8	ldr	x8, [x0]
000000000013cbbc	ldr	x9, [x8, #0x1f8]
000000000013cbc0	add	x8, sp, #0x50
000000000013cbc4	blr	x9
000000000013cbc8	fsub	d0, d8, d9
000000000013cbcc	ldr	d1, [sp, #0x58]
000000000013cbd0	fsub	d1, d10, d1
000000000013cbd4	bl	0x575b54 ; symbol stub for: _atan2
000000000013cbd8	fneg	d8, d0
000000000013cbdc	b	0x13cc68
000000000013cbe0	movi	d8, #0000000000000000
000000000013cbe4	cmp	x9, #0x9
000000000013cbe8	b.lo	0x13cc68
000000000013cbec	ldr	x0, [x8, #0x8]
000000000013cbf0	ldr	x8, [x0]
000000000013cbf4	ldr	x9, [x8, #0x1f8]
000000000013cbf8	add	x8, sp, #0xa0
000000000013cbfc	blr	x9
000000000013cc00	ldr	d8, [sp, #0xa0]
000000000013cc04	ldur	x8, [x29, #-0x98]
000000000013cc08	ldr	x0, [x8]
000000000013cc0c	ldr	x8, [x0]
000000000013cc10	ldr	x9, [x8, #0x1f8]
000000000013cc14	add	x8, sp, #0x50
000000000013cc18	blr	x9
000000000013cc1c	ldr	d9, [sp, #0x50]
000000000013cc20	ldur	x8, [x29, #-0x98]
000000000013cc24	ldr	x0, [x8, #0x8]
000000000013cc28	ldr	x8, [x0]
000000000013cc2c	ldr	x9, [x8, #0x1f8]
000000000013cc30	add	x8, sp, #0xa0
000000000013cc34	blr	x9
000000000013cc38	ldr	d10, [sp, #0xa8]
000000000013cc3c	ldur	x8, [x29, #-0x98]
000000000013cc40	ldr	x0, [x8]
000000000013cc44	ldr	x8, [x0]
000000000013cc48	ldr	x9, [x8, #0x1f8]
000000000013cc4c	add	x8, sp, #0x50
000000000013cc50	blr	x9
000000000013cc54	fsub	d1, d8, d9
000000000013cc58	ldr	d0, [sp, #0x58]
000000000013cc5c	fsub	d0, d10, d0
000000000013cc60	bl	0x575b54 ; symbol stub for: _atan2
000000000013cc64	fmov	d8, d0
000000000013cc68	ldr	x8, [x23]
000000000013cc6c	ldr	x9, [x8, #0x1f8]
000000000013cc70	sub	x8, x29, #0xb0
000000000013cc74	mov	x0, x23
000000000013cc78	blr	x9
000000000013cc7c	fmov	d0, d8
000000000013cc80	bl	0x575aac ; symbol stub for: ___sincos_stret
000000000013cc84	movi	d2, #0000000000000000
000000000013cc88	fmul	d3, d0, d2
000000000013cc8c	fadd	d4, d1, d3
000000000013cc90	fnmsub	d5, d1, d2, d0
000000000013cc94	stp	d4, d5, [sp, #0xa0]
000000000013cc98	fmadd	d4, d1, d2, d0
000000000013cc9c	fsub	d5, d1, d3
000000000013cca0	stp	d4, d5, [sp, #0xb0]
000000000013cca4	fmadd	d3, d1, d2, d3
000000000013cca8	mov	x8, #-0x8000000000000000
000000000013ccac	fmov	d4, x8
000000000013ccb0	fmul	d0, d0, d4
000000000013ccb4	fmadd	d0, d1, d2, d0
000000000013ccb8	stp	d3, d0, [sp, #0xc0]
000000000013ccbc	ldr	x24, [sp, #0x38]
000000000013ccc0	cmp	x24, x26
000000000013ccc4	b.eq	0x13cd14
000000000013ccc8	ldr	x0, [x24, #0x20]
000000000013cccc	ldr	x8, [x0]
000000000013ccd0	ldr	x8, [x8, #0x2e0]
000000000013ccd4	add	x1, sp, #0xa0
000000000013ccd8	blr	x8
000000000013ccdc	ldr	x9, [x24, #0x8]
000000000013cce0	cbz	x9, 0x13ccf4
000000000013cce4	mov	x8, x9
000000000013cce8	ldr	x9, [x9]
000000000013ccec	cbnz	x9, 0x13cce4
000000000013ccf0	b	0x13cd08
000000000013ccf4	ldr	x8, [x24, #0x10]
000000000013ccf8	ldr	x9, [x8]
000000000013ccfc	cmp	x9, x24
000000000013cd00	mov	x24, x8
000000000013cd04	b.ne	0x13ccf4
000000000013cd08	mov	x24, x8
000000000013cd0c	cmp	x8, x26
000000000013cd10	b.ne	0x13ccc8
000000000013cd14	ldur	x8, [x29, #-0x98]
000000000013cd18	ldr	x0, [x8]
000000000013cd1c	ldr	x8, [x0]
000000000013cd20	ldr	x9, [x8, #0x1f8]
000000000013cd24	add	x8, sp, #0x50
000000000013cd28	blr	x9
000000000013cd2c	ldr	d8, [sp, #0x58]
000000000013cd30	ldr	x8, [x23]
000000000013cd34	ldr	x9, [x8, #0x1f8]
000000000013cd38	add	x8, sp, #0x88
000000000013cd3c	mov	x0, x23
000000000013cd40	blr	x9
000000000013cd44	ldr	d0, [sp, #0x90]
000000000013cd48	fcmp	d8, d0
000000000013cd4c	cset	w8, pl
000000000013cd50	cmp	w22, #0x0
000000000013cd54	cset	w9, eq
000000000013cd58	eor	w8, w9, w8
000000000013cd5c	tbnz	w8, #0x0, 0x13cdd8
000000000013cd60	adrp	x8, 1103 ; 0x58b000
000000000013cd64	ldr	q0, [x8, #0xee0]
000000000013cd68	adrp	x8, 1103 ; 0x58b000
; ... (truncated 384 instructions)
```

### `ExpandedRNABaseCleaner::GetHydrogenBondedAtomsInExpandedResidue(CDChemicalProperty const&)`

- **符号原名**：`__ZN22ExpandedRNABaseCleaner39GetHydrogenBondedAtomsInExpandedResidueERK18CDChemicalProperty`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：107 行

```asm
000000000013d478	sub	sp, sp, #0x70
000000000013d47c	stp	x26, x25, [sp, #0x20]
000000000013d480	stp	x24, x23, [sp, #0x30]
000000000013d484	stp	x22, x21, [sp, #0x40]
000000000013d488	stp	x20, x19, [sp, #0x50]
000000000013d48c	stp	x29, x30, [sp, #0x60]
000000000013d490	add	x29, sp, #0x60
000000000013d494	mov	x19, x8
000000000013d498	stp	xzr, xzr, [x8]
000000000013d49c	str	xzr, [x8, #0x10]
000000000013d4a0	add	x8, sp, #0x8
000000000013d4a4	add	x22, x8, #0x8
000000000013d4a8	stp	xzr, xzr, [sp, #0x10]
000000000013d4ac	str	x22, [sp, #0x8]
000000000013d4b0	add	x1, x0, #0x10
000000000013d4b4	add	x0, sp, #0x8
000000000013d4b8	bl	__ZN11CDObjectSetI6CDAtomE5UnionERKS_I8CDObjectE
000000000013d4bc	ldr	x25, [sp, #0x8]
000000000013d4c0	cmp	x25, x22
000000000013d4c4	b.eq	0x13d5c0
000000000013d4c8	add	x20, x19, #0x10
000000000013d4cc	mov	x23, #0x7ffffffffffffff8
000000000013d4d0	mov	x24, #0x1fffffffffffffff
000000000013d4d4	ldr	x21, [x25, #0x20]
000000000013d4d8	mov	x0, x21
000000000013d4dc	bl	__ZNK6CDAtom16GetHydrogenBondsEv
000000000013d4e0	ldp	x8, x9, [x0]
000000000013d4e4	cmp	x8, x9
000000000013d4e8	b.eq	0x13d588
000000000013d4ec	ldp	x8, x9, [x19, #0x8]
000000000013d4f0	cmp	x8, x9
000000000013d4f4	b.eq	0x13d504
000000000013d4f8	str	x21, [x8], #0x8
000000000013d4fc	str	x8, [x19, #0x8]
000000000013d500	b	0x13d588
000000000013d504	ldr	x9, [x19]
000000000013d508	sub	x8, x8, x9
000000000013d50c	asr	x26, x8, #3
000000000013d510	add	x9, x26, #0x1
000000000013d514	lsr	x10, x9, #61
000000000013d518	cbnz	x10, 0x13d5e8
000000000013d51c	asr	x10, x8, #2
000000000013d520	cmp	x10, x9
000000000013d524	csel	x9, x10, x9, hi
000000000013d528	cmp	x8, x23
000000000013d52c	csel	x1, x9, x24, lo
000000000013d530	cbz	x1, 0x13d540
000000000013d534	mov	x0, x20
000000000013d538	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP6CDAtomEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000013d53c	b	0x13d544
000000000013d540	mov	x0, #0x0
000000000013d544	add	x9, x0, x26, lsl #3
000000000013d548	mov	x10, x9
000000000013d54c	str	x21, [x10], #0x8
000000000013d550	ldp	x11, x8, [x19]
000000000013d554	cmp	x8, x11
000000000013d558	b.eq	0x13d570
000000000013d55c	ldr	x12, [x8, #-0x8]!
000000000013d560	str	x12, [x9, #-0x8]!
000000000013d564	cmp	x8, x11
000000000013d568	b.ne	0x13d55c
000000000013d56c	ldr	x8, [x19]
000000000013d570	add	x11, x0, x1, lsl #3
000000000013d574	stp	x9, x10, [x19]
000000000013d578	str	x11, [x19, #0x10]
000000000013d57c	cbz	x8, 0x13d588
000000000013d580	mov	x0, x8
000000000013d584	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000013d588	ldr	x9, [x25, #0x8]
000000000013d58c	cbz	x9, 0x13d5a0
000000000013d590	mov	x8, x9
000000000013d594	ldr	x9, [x9]
000000000013d598	cbnz	x9, 0x13d590
000000000013d59c	b	0x13d5b4
000000000013d5a0	ldr	x8, [x25, #0x10]
000000000013d5a4	ldr	x9, [x8]
000000000013d5a8	cmp	x9, x25
000000000013d5ac	mov	x25, x8
000000000013d5b0	b.ne	0x13d5a0
000000000013d5b4	mov	x25, x8
000000000013d5b8	cmp	x8, x22
000000000013d5bc	b.ne	0x13d4d4
000000000013d5c0	ldr	x1, [sp, #0x10]
000000000013d5c4	add	x0, sp, #0x8
000000000013d5c8	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000013d5cc	ldp	x29, x30, [sp, #0x60]
000000000013d5d0	ldp	x20, x19, [sp, #0x50]
000000000013d5d4	ldp	x22, x21, [sp, #0x40]
000000000013d5d8	ldp	x24, x23, [sp, #0x30]
000000000013d5dc	ldp	x26, x25, [sp, #0x20]
000000000013d5e0	add	sp, sp, #0x70
000000000013d5e4	ret
000000000013d5e8	mov	x0, x19
000000000013d5ec	bl	__ZNKSt3__16vectorIP6CDAtomNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
000000000013d5f0	brk	#0x1
000000000013d5f4	b	0x13d5fc
000000000013d5f8	b	0x13d5fc
000000000013d5fc	mov	x20, x0
000000000013d600	ldr	x1, [sp, #0x10]
000000000013d604	add	x0, sp, #0x8
000000000013d608	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000013d60c	ldr	x0, [x19]
000000000013d610	cbz	x0, 0x13d61c
000000000013d614	str	x0, [x19, #0x8]
000000000013d618	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000013d61c	mov	x0, x20
000000000013d620	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

