# 类反汇编规范：`RxnRow`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：26

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `RxnRow::IsArrowFirstGraph(CDArrow*)` | 53 | Complex |
| `RxnRow::IsArrowLastGraph(CDArrow*)` | 53 | Complex |
| `RxnRow::AddArrowBeginThisRow(RxnArrowCell*)` | 55 | Complex |
| `RxnRow::AddArrowEndThisRow(RxnArrowCell*)` | 55 | Complex |
| `RxnRow::AddArrowThroghThisRow(RxnArrowCell*)` | 55 | Complex |
| `RxnRow::IsRightOfAllObjArrowInRow(cs::RectTemplate<double> const&)` | 58 | Complex |
| `RxnRow::IsLeftOfAllObjArrowInRow(cs::RectTemplate<double> const&)` | 58 | Complex |
| `RxnRow::~RxnRow()` | 47 | Complex |
| `RxnRow::~RxnRow()` | 1 | Trivial/Inline |
| `RxnRow::~RxnRow()` | 5 | Medium |
| `RxnRow::AddObj(CDObject*)` | 53 | Complex |
| `RxnRow::AssignFirstLastArrowPlus(CDObjectSet<CDArrow> const&, std::__1::vector<RxnPlusCell*, std::__1::allocator<RxnPlusCell*>> const&)` | 244 | Complex |
| `RxnRow::BuildCells(std::__1::vector<RxnPlusCell*, std::__1::allocator<RxnPlusCell*>> const&, std::__1::vector<RxnRow*, std::__1::allocator<RxnRow*>> const&, std::__1::vector<RxnArrowCell*, std::__1::allocator<RxnArrowCell*>> const&)` | 529 | Complex |
| `RxnRow::AddObjCell(RxnObjCell*)` | 55 | Complex |
| `RxnRow::HasOverLappedArrow(std::__1::vector<RxnArrowCell*, std::__1::allocator<RxnArrowCell*>> const&, std::__1::vector<CDArrow*, std::__1::allocator<CDArrow*>>&)` | 167 | Complex |
| `RxnRow::BuildCellsForOverlapArrowRow(std::__1::vector<RxnPlusCell*, std::__1::allocator<RxnPlusCell*>> const&, std::__1::vector<RxnRow*, std::__1::allocator<RxnRow*>> const&, std::__1::vector<CDArrow*, std::__1::allocator<CDArrow*>>&)` | 232 | Complex |
| `RxnRow::GetArrowsToDivRow(CDObjectSet<CDArrow>&, std::__1::vector<CDArrow*, std::__1::allocator<CDArrow*>>&, bool&)` | 274 | Complex |
| `RxnRow::DivideRowToCells(bool, std::__1::vector<RxnPlusCell*, std::__1::allocator<RxnPlusCell*>> const&, std::__1::vector<CDObject*, std::__1::allocator<CDObject*>> const&, std::__1::vector<double, std::__1::allocator<double>> const&)` | 202 | Complex |
| `RxnRow::GetOverLappedArrow(CDArrow*, std::__1::vector<CDArrow*, std::__1::allocator<CDArrow*>> const&, CDObjectSet<CDArrow>&)` | 65 | Complex |
| `RxnRow::AssignObjsForOverLappedArrowSet(std::__1::vector<CDObject*, std::__1::allocator<CDObject*>> const&, CDObjectSet<CDArrow> const&, CDObjectSet<CDArrow> const&, std::__1::vector<RxnPlusCell*, std::__1::allocator<RxnPlusCell*>> const&)` | 614 | Complex |
| `RxnRow::IsAssignedToObjCell(CDObject*)` | 22 | Medium |
| `RxnRow::FindArrowToAssign(CDObject const*, CDObjectSet<CDArrow> const&)` | 58 | Complex |
| `RxnRow::FindAllObjConnectedByPlusHorizontal(CDObject*, std::__1::vector<RxnPlusCell*, std::__1::allocator<RxnPlusCell*>> const&, CDObjectSet<CDObject>&)` | 99 | Complex |
| `RxnRow::DivideRowToCellsByX(std::__1::vector<CDObject*, std::__1::allocator<CDObject*>> const&, std::__1::vector<double, std::__1::allocator<double>> const&)` | 237 | Complex |
| `RxnRow::GetModifiedPosition(double, std::__1::set<std::__1::pair<double, double>, std::__1::less<std::__1::pair<double, double>>, std::__1::allocator<std::__1::pair<double, double>>> const&)` | 32 | Medium |
| `RxnRow::HasOverLappedArrow(CDObjectSet<CDArrow> const&, std::__1::vector<CDArrow*, std::__1::allocator<CDArrow*>>&)` | 163 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `RxnRow::AssignObjsForOverLappedArrowSet(std::__1::vector<CDObject*, std::__1::allocator<CDObject*>> const&, CDObjectSet<CDArrow> const&, CDObjectSet<CDArrow> const&, std::__1::vector<RxnPlusCell*, std::__1::allocator<RxnPlusCell*>> const&)`

- **符号原名**：`__ZN6RxnRow31AssignObjsForOverLappedArrowSetERKNSt3__16vectorIP8CDObjectNS0_9allocatorIS3_EEEERK11CDObjectSetI7CDArrowESD_RKNS1_IP11RxnPlusCellNS4_ISF_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：614 行

```asm
0000000000128a8c	stp	d11, d10, [sp, #-0x80]!
0000000000128a90	stp	d9, d8, [sp, #0x10]
0000000000128a94	stp	x28, x27, [sp, #0x20]
0000000000128a98	stp	x26, x25, [sp, #0x30]
0000000000128a9c	stp	x24, x23, [sp, #0x40]
0000000000128aa0	stp	x22, x21, [sp, #0x50]
0000000000128aa4	stp	x20, x19, [sp, #0x60]
0000000000128aa8	stp	x29, x30, [sp, #0x70]
0000000000128aac	add	x29, sp, #0x70
0000000000128ab0	sub	sp, sp, #0x1b0
0000000000128ab4	str	xzr, [x8, #0x10]
0000000000128ab8	mov	x9, x8
0000000000128abc	str	xzr, [x9, #0x8]!
0000000000128ac0	str	x9, [x8]
0000000000128ac4	ldr	x10, [x3, #0x10]
0000000000128ac8	ldr	x9, [x2, #0x10]
0000000000128acc	orr	x9, x10, x9
0000000000128ad0	cbz	x9, 0x129320
0000000000128ad4	mov	x21, x0
0000000000128ad8	stp	x8, x2, [sp, #0x38]
0000000000128adc	str	x1, [sp, #0x30]
0000000000128ae0	sub	x19, x29, #0x100
0000000000128ae4	stp	xzr, xzr, [x29, #-0xb8]
0000000000128ae8	sub	x8, x29, #0xc0
0000000000128aec	add	x8, x8, #0x8
0000000000128af0	str	x8, [sp, #0x20]
0000000000128af4	stp	xzr, x8, [x29, #-0xc8]
0000000000128af8	sub	x8, x29, #0xd8
0000000000128afc	add	x8, x8, #0x8
0000000000128b00	stp	x8, xzr, [x29, #-0xd8]
0000000000128b04	str	x8, [sp, #0x18]
0000000000128b08	movi.2d	v0, #0000000000000000
0000000000128b0c	stp	q0, q0, [x19]
0000000000128b10	add	x8, sp, #0x108
0000000000128b14	add	x8, x8, #0x8
0000000000128b18	stp	xzr, xzr, [sp, #0x110]
0000000000128b1c	str	x8, [sp, #0x10]
0000000000128b20	stp	xzr, x8, [sp, #0x100]
0000000000128b24	add	x8, sp, #0xf0
0000000000128b28	add	x8, x8, #0x8
0000000000128b2c	stp	x8, xzr, [sp, #0xf0]
0000000000128b30	str	x8, [sp, #0x8]
0000000000128b34	str	x3, [sp, #0x28]
0000000000128b38	mov	x27, x3
0000000000128b3c	str	xzr, [sp, #0xe8]
0000000000128b40	ldr	x23, [x27], #0x8
0000000000128b44	cmp	x23, x27
0000000000128b48	b.eq	0x128d00
0000000000128b4c	add	x28, x21, #0xd0
0000000000128b50	adrp	x25, 1362 ; 0x67a000
0000000000128b54	ldr	x25, [x25, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000128b58	adrp	x8, 1120 ; 0x588000
0000000000128b5c	ldr	d8, [x8, #0x3a0]
0000000000128b60	add	x20, sp, #0xe8
0000000000128b64	fmov	d9, #0.50000000
0000000000128b68	add	x26, x23, #0x20
0000000000128b6c	stur	x26, [x29, #-0xa8]
0000000000128b70	sub	x3, x29, #0xa8
0000000000128b74	add	x4, sp, #0xc8
0000000000128b78	mov	x0, x28
0000000000128b7c	mov	x1, x26
0000000000128b80	mov	x2, x25
0000000000128b84	bl	__ZNSt3__16__treeINS_12__value_typeIP7CDArrowP12RxnArrowCellEENS_19__map_value_compareIS3_S6_NS_4lessIS3_EELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
0000000000128b88	ldr	x8, [x0, #0x28]
0000000000128b8c	ldr	x22, [x8, #0x48]
0000000000128b90	stur	x26, [x29, #-0xa8]
0000000000128b94	sub	x3, x29, #0xa8
0000000000128b98	add	x4, sp, #0xc8
0000000000128b9c	mov	x0, x28
0000000000128ba0	mov	x1, x26
0000000000128ba4	mov	x2, x25
0000000000128ba8	bl	__ZNSt3__16__treeINS_12__value_typeIP7CDArrowP12RxnArrowCellEENS_19__map_value_compareIS3_S6_NS_4lessIS3_EELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
0000000000128bac	ldr	x8, [x0, #0x28]
0000000000128bb0	ldr	x24, [x8, #0x50]
0000000000128bb4	cbz	x22, 0x128c00
0000000000128bb8	ldr	x8, [x22]
0000000000128bbc	ldr	x9, [x8, #0x1d0]
0000000000128bc0	sub	x8, x29, #0xa8
0000000000128bc4	mov	x0, x22
0000000000128bc8	blr	x9
0000000000128bcc	ldur	d10, [x29, #-0xa0]
0000000000128bd0	ldur	d11, [x29, #-0x90]
0000000000128bd4	ldr	x0, [x26]
0000000000128bd8	add	x8, sp, #0xc8
0000000000128bdc	bl	__ZNK7CDArrow11GetMidPointEv
0000000000128be0	fadd	d0, d10, d11
0000000000128be4	fmul	d0, d0, d9
0000000000128be8	ldr	d1, [sp, #0xc8]
0000000000128bec	fcmp	d0, d1
0000000000128bf0	b.pl	0x128c00
0000000000128bf4	str	x22, [sp, #0xe8]
0000000000128bf8	mov	x24, x22
0000000000128bfc	b	0x128c08
0000000000128c00	str	x24, [sp, #0xe8]
0000000000128c04	cbz	x24, 0x128c40
0000000000128c08	stur	x24, [x29, #-0xa8]
0000000000128c0c	sub	x0, x29, #0xc0
0000000000128c10	sub	x1, x29, #0xa8
0000000000128c14	sub	x2, x29, #0xa8
0000000000128c18	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000128c1c	ldr	x22, [x26]
0000000000128c20	stur	x20, [x29, #-0xa8]
0000000000128c24	add	x0, sp, #0x108
0000000000128c28	add	x1, sp, #0xe8
0000000000128c2c	sub	x3, x29, #0xa8
0000000000128c30	add	x4, sp, #0xc8
0000000000128c34	mov	x2, x25
0000000000128c38	bl	__ZNSt3__16__treeINS_12__value_typeIP8CDObjectP7CDArrowEENS_19__map_value_compareIS3_S6_NS_4lessIS3_EELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
0000000000128c3c	str	x22, [x0, #0x28]
0000000000128c40	ldur	d0, [x29, #-0xe8]
0000000000128c44	ldur	d1, [x29, #-0xf8]
0000000000128c48	fsub	d0, d0, d1
0000000000128c4c	fneg	d1, d0
0000000000128c50	fcmp	d0, #0.0
0000000000128c54	fcsel	d0, d1, d0, mi
0000000000128c58	fcmp	d0, d8
0000000000128c5c	b.ls	0x128ca8
0000000000128c60	ldur	d0, [x29, #-0xf0]
0000000000128c64	ldur	d1, [x29, #-0x100]
0000000000128c68	fsub	d0, d0, d1
0000000000128c6c	fneg	d1, d0
0000000000128c70	fcmp	d0, #0.0
0000000000128c74	fcsel	d0, d1, d0, mi
0000000000128c78	fcmp	d0, d8
0000000000128c7c	b.ls	0x128ca8
0000000000128c80	ldr	x0, [x26]
0000000000128c84	ldr	x8, [x0]
0000000000128c88	ldr	x9, [x8, #0x1d0]
0000000000128c8c	add	x8, sp, #0xc8
0000000000128c90	blr	x9
0000000000128c94	sub	x8, x29, #0xa8
0000000000128c98	sub	x0, x29, #0x100
0000000000128c9c	add	x1, sp, #0xc8
0000000000128ca0	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
0000000000128ca4	b	0x128cbc
0000000000128ca8	ldr	x0, [x26]
0000000000128cac	ldr	x8, [x0]
0000000000128cb0	ldr	x9, [x8, #0x1d0]
0000000000128cb4	sub	x8, x29, #0xa8
0000000000128cb8	blr	x9
0000000000128cbc	ldur	q0, [x29, #-0xa8]
0000000000128cc0	ldur	q1, [x29, #-0x98]
0000000000128cc4	stp	q0, q1, [x19]
0000000000128cc8	ldr	x9, [x23, #0x8]
0000000000128ccc	cbz	x9, 0x128ce0
0000000000128cd0	mov	x8, x9
0000000000128cd4	ldr	x9, [x9]
0000000000128cd8	cbnz	x9, 0x128cd0
0000000000128cdc	b	0x128cf4
0000000000128ce0	ldr	x8, [x23, #0x10]
0000000000128ce4	ldr	x9, [x8]
0000000000128ce8	cmp	x9, x23
0000000000128cec	mov	x23, x8
0000000000128cf0	b.ne	0x128ce0
0000000000128cf4	mov	x23, x8
0000000000128cf8	cmp	x8, x27
0000000000128cfc	b.ne	0x128b68
0000000000128d00	ldr	x25, [sp, #0x40]
0000000000128d04	ldr	x23, [x25], #0x8
0000000000128d08	cmp	x23, x25
0000000000128d0c	b.eq	0x128e34
0000000000128d10	add	x28, x21, #0xd0
0000000000128d14	adrp	x26, 1362 ; 0x67a000
0000000000128d18	ldr	x26, [x26, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000128d1c	add	x20, sp, #0xe8
0000000000128d20	fmov	d8, #0.50000000
0000000000128d24	add	x22, x23, #0x20
0000000000128d28	stur	x22, [x29, #-0xa8]
0000000000128d2c	sub	x3, x29, #0xa8
0000000000128d30	add	x4, sp, #0xc8
0000000000128d34	mov	x0, x28
0000000000128d38	mov	x1, x22
0000000000128d3c	mov	x2, x26
0000000000128d40	bl	__ZNSt3__16__treeINS_12__value_typeIP7CDArrowP12RxnArrowCellEENS_19__map_value_compareIS3_S6_NS_4lessIS3_EELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
0000000000128d44	ldr	x8, [x0, #0x28]
0000000000128d48	ldr	x19, [x8, #0x48]
0000000000128d4c	stur	x22, [x29, #-0xa8]
0000000000128d50	sub	x3, x29, #0xa8
0000000000128d54	add	x4, sp, #0xc8
0000000000128d58	mov	x0, x28
0000000000128d5c	mov	x1, x22
0000000000128d60	mov	x2, x26
0000000000128d64	bl	__ZNSt3__16__treeINS_12__value_typeIP7CDArrowP12RxnArrowCellEENS_19__map_value_compareIS3_S6_NS_4lessIS3_EELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
0000000000128d68	ldr	x8, [x0, #0x28]
0000000000128d6c	ldr	x24, [x8, #0x50]
0000000000128d70	cbz	x19, 0x128dbc
0000000000128d74	ldr	x8, [x19]
0000000000128d78	ldr	x9, [x8, #0x1d0]
0000000000128d7c	sub	x8, x29, #0xa8
0000000000128d80	mov	x0, x19
0000000000128d84	blr	x9
0000000000128d88	ldur	d9, [x29, #-0xa0]
0000000000128d8c	ldur	d10, [x29, #-0x90]
0000000000128d90	ldr	x0, [x22]
0000000000128d94	add	x8, sp, #0xc8
0000000000128d98	bl	__ZNK7CDArrow11GetMidPointEv
0000000000128d9c	fadd	d0, d9, d10
0000000000128da0	fmul	d0, d0, d8
0000000000128da4	ldr	d1, [sp, #0xc8]
0000000000128da8	fcmp	d0, d1
0000000000128dac	b.le	0x128dbc
0000000000128db0	str	x19, [sp, #0xe8]
0000000000128db4	mov	x24, x19
0000000000128db8	b	0x128dc4
0000000000128dbc	str	x24, [sp, #0xe8]
0000000000128dc0	cbz	x24, 0x128dfc
0000000000128dc4	stur	x24, [x29, #-0xa8]
0000000000128dc8	sub	x0, x29, #0xd8
0000000000128dcc	sub	x1, x29, #0xa8
0000000000128dd0	sub	x2, x29, #0xa8
0000000000128dd4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000128dd8	ldr	x19, [x22]
0000000000128ddc	stur	x20, [x29, #-0xa8]
0000000000128de0	add	x0, sp, #0xf0
0000000000128de4	add	x1, sp, #0xe8
0000000000128de8	sub	x3, x29, #0xa8
0000000000128dec	add	x4, sp, #0xc8
0000000000128df0	mov	x2, x26
0000000000128df4	bl	__ZNSt3__16__treeINS_12__value_typeIP8CDObjectP7CDArrowEENS_19__map_value_compareIS3_S6_NS_4lessIS3_EELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
0000000000128df8	str	x19, [x0, #0x28]
0000000000128dfc	ldr	x9, [x23, #0x8]
0000000000128e00	cbz	x9, 0x128e14
0000000000128e04	mov	x8, x9
0000000000128e08	ldr	x9, [x9]
0000000000128e0c	cbnz	x9, 0x128e04
0000000000128e10	b	0x128e28
0000000000128e14	ldr	x8, [x23, #0x10]
0000000000128e18	ldr	x9, [x8]
0000000000128e1c	cmp	x9, x23
0000000000128e20	mov	x23, x8
0000000000128e24	b.ne	0x128e14
0000000000128e28	mov	x23, x8
0000000000128e2c	cmp	x8, x25
0000000000128e30	b.ne	0x128d24
0000000000128e34	add	x8, sp, #0xc8
0000000000128e38	stp	xzr, xzr, [sp, #0xd0]
0000000000128e3c	add	x9, x8, #0x8
0000000000128e40	stp	xzr, x9, [sp, #0xc0]
0000000000128e44	add	x9, sp, #0xb0
0000000000128e48	add	x19, x9, #0x8
0000000000128e4c	stp	x19, xzr, [sp, #0xb0]
0000000000128e50	add	x9, sp, #0x98
0000000000128e54	add	x9, x9, #0x8
0000000000128e58	stp	xzr, xzr, [sp, #0xa0]
0000000000128e5c	str	x9, [sp, #0x98]
0000000000128e60	ldur	x9, [x29, #-0xb0]
0000000000128e64	ldur	x10, [x29, #-0xc8]
0000000000128e68	cmp	x9, x10
0000000000128e6c	b.ls	0x128ea8
0000000000128e70	ldr	x9, [sp, #0x28]
; ... (truncated 364 instructions)
```

### `RxnRow::BuildCells(std::__1::vector<RxnPlusCell*, std::__1::allocator<RxnPlusCell*>> const&, std::__1::vector<RxnRow*, std::__1::allocator<RxnRow*>> const&, std::__1::vector<RxnArrowCell*, std::__1::allocator<RxnArrowCell*>> const&)`

- **符号原名**：`__ZN6RxnRow10BuildCellsERKNSt3__16vectorIP11RxnPlusCellNS0_9allocatorIS3_EEEERKNS1_IPS_NS4_IS9_EEEERKNS1_IP12RxnArrowCellNS4_ISF_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：529 行

```asm
00000000001271a0	sub	sp, sp, #0x190
00000000001271a4	stp	d9, d8, [sp, #0x120]
00000000001271a8	stp	x28, x27, [sp, #0x130]
00000000001271ac	stp	x26, x25, [sp, #0x140]
00000000001271b0	stp	x24, x23, [sp, #0x150]
00000000001271b4	stp	x22, x21, [sp, #0x160]
00000000001271b8	stp	x20, x19, [sp, #0x170]
00000000001271bc	stp	x29, x30, [sp, #0x180]
00000000001271c0	add	x29, sp, #0x180
00000000001271c4	ldr	x8, [x0, #0x50]
00000000001271c8	cbz	x8, 0x1278dc
00000000001271cc	mov	x21, x3
00000000001271d0	mov	x20, x1
00000000001271d4	mov	x19, x0
00000000001271d8	add	x9, sp, #0xa8
00000000001271dc	add	x9, x9, #0x8
00000000001271e0	stp	xzr, xzr, [sp, #0xb0]
00000000001271e4	str	x9, [sp, #0xa8]
00000000001271e8	ldp	x22, x9, [x3]
00000000001271ec	cmp	x22, x9
00000000001271f0	b.eq	0x127224
00000000001271f4	ldr	x8, [x22]
00000000001271f8	ldr	x8, [x8, #0x28]
00000000001271fc	stur	x8, [x29, #-0x80]
0000000000127200	add	x0, sp, #0xa8
0000000000127204	sub	x1, x29, #0x80
0000000000127208	sub	x2, x29, #0x80
000000000012720c	bl	__ZNSt3__16__treeIP7CDArrow16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000127210	add	x22, x22, #0x8
0000000000127214	ldr	x8, [x21, #0x8]
0000000000127218	cmp	x22, x8
000000000012721c	b.ne	0x1271f4
0000000000127220	ldr	x8, [x19, #0x50]
0000000000127224	cmp	x8, #0x1
0000000000127228	b.ne	0x127288
000000000012722c	mov	w0, #0x88
0000000000127230	bl	0x5759bc ; symbol stub for: __Znwm
0000000000127234	mov	x20, x0
0000000000127238	movi.2d	v0, #0000000000000000
000000000012723c	stur	q0, [x0, #0x18]
0000000000127240	stur	q0, [x0, #0x8]
0000000000127244	adrp	x8, 1373 ; 0x684000
0000000000127248	add	x8, x8, #0xf30
000000000012724c	add	x8, x8, #0x10
0000000000127250	str	x8, [x0]
0000000000127254	stur	q0, [x0, #0x28]
0000000000127258	stur	q0, [x0, #0x38]
000000000012725c	stur	q0, [x0, #0x48]
0000000000127260	stur	q0, [x0, #0x58]
0000000000127264	stur	q0, [x0, #0x68]
0000000000127268	stur	q0, [x0, #0x78]
000000000012726c	ldr	x8, [x19, #0x40]
0000000000127270	ldr	x1, [x8, #0x20]
0000000000127274	bl	__ZN10RxnObjCell6AddObjEP8CDObject
0000000000127278	mov	x0, x19
000000000012727c	mov	x1, x20
0000000000127280	bl	__ZN6RxnRow10AddObjCellEP10RxnObjCell
0000000000127284	b	0x1278d0
0000000000127288	stp	xzr, xzr, [sp, #0x90]
000000000012728c	str	xzr, [sp, #0xa0]
0000000000127290	ldr	x26, [x19, #0x40]
0000000000127294	add	x23, x19, #0x48
0000000000127298	cmp	x26, x23
000000000012729c	b.eq	0x127394
00000000001272a0	add	x8, sp, #0x90
00000000001272a4	add	x22, x8, #0x10
00000000001272a8	mov	x24, #0x7ffffffffffffff8
00000000001272ac	mov	x25, #0x1fffffffffffffff
00000000001272b0	ldp	x8, x9, [sp, #0x98]
00000000001272b4	cmp	x8, x9
00000000001272b8	b.eq	0x1272cc
00000000001272bc	ldr	x9, [x26, #0x20]
00000000001272c0	str	x9, [x8], #0x8
00000000001272c4	str	x8, [sp, #0x98]
00000000001272c8	b	0x127354
00000000001272cc	ldr	x9, [sp, #0x90]
00000000001272d0	sub	x8, x8, x9
00000000001272d4	asr	x27, x8, #3
00000000001272d8	add	x9, x27, #0x1
00000000001272dc	lsr	x10, x9, #61
00000000001272e0	cbnz	x10, 0x127900
00000000001272e4	asr	x10, x8, #2
00000000001272e8	cmp	x10, x9
00000000001272ec	csel	x9, x10, x9, hi
00000000001272f0	cmp	x8, x24
00000000001272f4	csel	x1, x9, x25, lo
00000000001272f8	cbz	x1, 0x127308
00000000001272fc	mov	x0, x22
0000000000127300	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP8CDObjectEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000127304	b	0x12730c
0000000000127308	mov	x0, #0x0
000000000012730c	add	x9, x0, x27, lsl #3
0000000000127310	ldr	x8, [x26, #0x20]
0000000000127314	mov	x10, x9
0000000000127318	str	x8, [x10], #0x8
000000000012731c	ldp	x11, x8, [sp, #0x90]
0000000000127320	cmp	x8, x11
0000000000127324	b.eq	0x12733c
0000000000127328	ldr	x12, [x8, #-0x8]!
000000000012732c	str	x12, [x9, #-0x8]!
0000000000127330	cmp	x8, x11
0000000000127334	b.ne	0x127328
0000000000127338	ldr	x8, [sp, #0x90]
000000000012733c	add	x11, x0, x1, lsl #3
0000000000127340	stp	x9, x10, [sp, #0x90]
0000000000127344	str	x11, [sp, #0xa0]
0000000000127348	cbz	x8, 0x127354
000000000012734c	mov	x0, x8
0000000000127350	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000127354	ldr	x9, [x26, #0x8]
0000000000127358	cbz	x9, 0x12736c
000000000012735c	mov	x8, x9
0000000000127360	ldr	x9, [x9]
0000000000127364	cbnz	x9, 0x12735c
0000000000127368	b	0x127380
000000000012736c	ldr	x8, [x26, #0x10]
0000000000127370	ldr	x9, [x8]
0000000000127374	cmp	x9, x26
0000000000127378	mov	x26, x8
000000000012737c	b.ne	0x12736c
0000000000127380	mov	x26, x8
0000000000127384	cmp	x8, x23
0000000000127388	b.ne	0x1272b0
000000000012738c	ldp	x0, x1, [sp, #0x90]
0000000000127390	b	0x12739c
0000000000127394	mov	x1, #0x0
0000000000127398	mov	x0, #0x0
000000000012739c	subs	x8, x1, x0
00000000001273a0	asr	x8, x8, #3
00000000001273a4	clz	x8, x8
00000000001273a8	mov	w9, #0x7e
00000000001273ac	sub	x8, x9, x8, lsl #1
00000000001273b0	adrp	x9, 0 ; 0x127000
00000000001273b4	add	x9, x9, #0xac0
00000000001273b8	stur	x9, [x29, #-0x80]
00000000001273bc	cmp	x1, x0
00000000001273c0	csel	x3, xzr, x8, eq
00000000001273c4	sub	x2, x29, #0x80
00000000001273c8	mov	w4, #0x1
00000000001273cc	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERPFbPK8CDObjectS4_EPPS2_Lb0EEEvT1_SA_T0_NS_15iterator_traitsISA_E15difference_typeEb
00000000001273d0	stp	xzr, xzr, [sp, #0x78]
00000000001273d4	str	xzr, [sp, #0x88]
00000000001273d8	add	x2, sp, #0x78
00000000001273dc	mov	x0, x19
00000000001273e0	mov	x1, x21
00000000001273e4	bl	__ZN6RxnRow18HasOverLappedArrowERKNSt3__16vectorIP12RxnArrowCellNS0_9allocatorIS3_EEEERNS1_IP7CDArrowNS4_ISA_EEEE
00000000001273e8	cbz	w0, 0x127400
00000000001273ec	add	x3, sp, #0x78
00000000001273f0	mov	x0, x19
00000000001273f4	mov	x1, x20
00000000001273f8	bl	__ZN6RxnRow28BuildCellsForOverlapArrowRowERKNSt3__16vectorIP11RxnPlusCellNS0_9allocatorIS3_EEEERKNS1_IPS_NS4_IS9_EEEERNS1_IP7CDArrowNS4_ISF_EEEE
00000000001273fc	b	0x1278b0
0000000000127400	strb	wzr, [sp, #0x77]
0000000000127404	stp	xzr, xzr, [sp, #0x58]
0000000000127408	str	xzr, [sp, #0x68]
000000000012740c	stp	xzr, xzr, [sp, #0x40]
0000000000127410	str	xzr, [sp, #0x50]
0000000000127414	add	x1, sp, #0xa8
0000000000127418	add	x2, sp, #0x58
000000000012741c	add	x3, sp, #0x77
0000000000127420	mov	x0, x19
0000000000127424	bl	__ZN6RxnRow17GetArrowsToDivRowER11CDObjectSetI7CDArrowERNSt3__16vectorIPS1_NS4_9allocatorIS6_EEEERb
0000000000127428	cbz	w0, 0x1275b0
000000000012742c	ldp	x22, x8, [sp, #0x58]
0000000000127430	cmp	x22, x8
0000000000127434	b.eq	0x1275b0
0000000000127438	add	x8, sp, #0x40
000000000012743c	add	x21, x8, #0x10
0000000000127440	mov	x23, #0x7ffffffffffffff8
0000000000127444	mov	x24, #0x1fffffffffffffff
0000000000127448	ldr	x0, [x22]
000000000012744c	sub	x8, x29, #0x80
0000000000127450	bl	__ZNK7CDArrow21GetApparentStartPointEv
0000000000127454	ldp	x9, x8, [sp, #0x48]
0000000000127458	cmp	x9, x8
000000000012745c	b.hs	0x127470
0000000000127460	ldur	d0, [x29, #-0x80]
0000000000127464	str	d0, [x9], #0x8
0000000000127468	str	x9, [sp, #0x48]
000000000012746c	b	0x1274f4
0000000000127470	ldr	x0, [sp, #0x40]
0000000000127474	sub	x10, x9, x0
0000000000127478	asr	x25, x10, #3
000000000012747c	add	x10, x25, #0x1
0000000000127480	lsr	x11, x10, #61
0000000000127484	cbnz	x11, 0x127918
0000000000127488	sub	x8, x8, x0
000000000012748c	asr	x11, x8, #2
0000000000127490	cmp	x11, x10
0000000000127494	csel	x10, x11, x10, hi
0000000000127498	cmp	x8, x23
000000000012749c	csel	x1, x10, x24, lo
00000000001274a0	cbz	x1, 0x1274b8
00000000001274a4	mov	x0, x21
00000000001274a8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIdEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000001274ac	mov	x8, x0
00000000001274b0	ldp	x0, x9, [sp, #0x40]
00000000001274b4	b	0x1274bc
00000000001274b8	mov	x8, #0x0
00000000001274bc	add	x10, x8, x25, lsl #3
00000000001274c0	ldur	d0, [x29, #-0x80]
00000000001274c4	mov	x11, x10
00000000001274c8	str	d0, [x11], #0x8
00000000001274cc	cmp	x9, x0
00000000001274d0	b.eq	0x1274e0
00000000001274d4	ldr	d0, [x9, #-0x8]!
00000000001274d8	str	d0, [x10, #-0x8]!
00000000001274dc	b	0x1274cc
00000000001274e0	add	x8, x8, x1, lsl #3
00000000001274e4	stp	x10, x11, [sp, #0x40]
00000000001274e8	str	x8, [sp, #0x50]
00000000001274ec	cbz	x0, 0x1274f4
00000000001274f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001274f4	ldr	x0, [x22]
00000000001274f8	sub	x8, x29, #0x80
00000000001274fc	bl	__ZNK7CDArrow20GetApparentTailPointEv
0000000000127500	ldp	x9, x8, [sp, #0x48]
0000000000127504	cmp	x9, x8
0000000000127508	b.hs	0x12751c
000000000012750c	ldur	d0, [x29, #-0x80]
0000000000127510	str	d0, [x9], #0x8
0000000000127514	str	x9, [sp, #0x48]
0000000000127518	b	0x1275a0
000000000012751c	ldr	x0, [sp, #0x40]
0000000000127520	sub	x10, x9, x0
0000000000127524	asr	x25, x10, #3
0000000000127528	add	x10, x25, #0x1
000000000012752c	lsr	x11, x10, #61
0000000000127530	cbnz	x11, 0x12790c
0000000000127534	sub	x8, x8, x0
0000000000127538	asr	x11, x8, #2
000000000012753c	cmp	x11, x10
0000000000127540	csel	x10, x11, x10, hi
0000000000127544	cmp	x8, x23
0000000000127548	csel	x1, x10, x24, lo
000000000012754c	cbz	x1, 0x127564
0000000000127550	mov	x0, x21
0000000000127554	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIdEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000127558	mov	x8, x0
000000000012755c	ldp	x0, x9, [sp, #0x40]
0000000000127560	b	0x127568
0000000000127564	mov	x8, #0x0
0000000000127568	add	x10, x8, x25, lsl #3
000000000012756c	ldur	d0, [x29, #-0x80]
0000000000127570	mov	x11, x10
0000000000127574	str	d0, [x11], #0x8
0000000000127578	cmp	x9, x0
000000000012757c	b.eq	0x12758c
0000000000127580	ldr	d0, [x9, #-0x8]!
0000000000127584	str	d0, [x10, #-0x8]!
; ... (truncated 279 instructions)
```

### `RxnRow::GetArrowsToDivRow(CDObjectSet<CDArrow>&, std::__1::vector<CDArrow*, std::__1::allocator<CDArrow*>>&, bool&)`

- **符号原名**：`__ZN6RxnRow17GetArrowsToDivRowER11CDObjectSetI7CDArrowERNSt3__16vectorIPS1_NS4_9allocatorIS6_EEEERb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：274 行

```asm
0000000000128198	sub	sp, sp, #0xa0
000000000012819c	stp	d11, d10, [sp, #0x20]
00000000001281a0	stp	d9, d8, [sp, #0x30]
00000000001281a4	stp	x28, x27, [sp, #0x40]
00000000001281a8	stp	x26, x25, [sp, #0x50]
00000000001281ac	stp	x24, x23, [sp, #0x60]
00000000001281b0	stp	x22, x21, [sp, #0x70]
00000000001281b4	stp	x20, x19, [sp, #0x80]
00000000001281b8	stp	x29, x30, [sp, #0x90]
00000000001281bc	add	x29, sp, #0x90
00000000001281c0	mov	x21, x3
00000000001281c4	mov	x19, x2
00000000001281c8	mov	x22, x1
00000000001281cc	mov	x20, x0
00000000001281d0	ldr	x26, [x22], #0x8
00000000001281d4	cmp	x26, x22
00000000001281d8	b.eq	0x128328
00000000001281dc	add	x23, x19, #0x10
00000000001281e0	adrp	x8, 1123 ; 0x58b000
00000000001281e4	ldr	d8, [x8, #0xd50]
00000000001281e8	mov	x24, #0x7ffffffffffffff8
00000000001281ec	mov	x25, #0x1fffffffffffffff
00000000001281f0	mov	w27, #0x1
00000000001281f4	ldr	d9, [x20, #0x20]
00000000001281f8	ldr	d10, [x20, #0x30]
00000000001281fc	ldr	x0, [x26, #0x20]
0000000000128200	add	x8, sp, #0x8
0000000000128204	bl	__ZNK7CDArrow11GetMidPointEv
0000000000128208	fcmp	d10, d9
000000000012820c	fcsel	d0, d10, d9, mi
0000000000128210	fcmp	d9, d10
0000000000128214	fcsel	d1, d10, d9, mi
0000000000128218	fsub	d2, d1, d0
000000000012821c	fmul	d2, d2, d8
0000000000128220	fadd	d1, d1, d2
0000000000128224	ldr	d3, [sp, #0x10]
0000000000128228	fsub	d0, d0, d2
000000000012822c	fcmp	d3, d1
0000000000128230	fccmp	d3, d0, #0x4, mi
0000000000128234	b.le	0x1282f0
0000000000128238	ldp	x8, x9, [x19, #0x8]
000000000012823c	cmp	x8, x9
0000000000128240	b.eq	0x128254
0000000000128244	ldr	x9, [x26, #0x20]
0000000000128248	str	x9, [x8], #0x8
000000000012824c	str	x8, [x19, #0x8]
0000000000128250	b	0x1282dc
0000000000128254	ldr	x9, [x19]
0000000000128258	sub	x8, x8, x9
000000000012825c	asr	x28, x8, #3
0000000000128260	add	x9, x28, #0x1
0000000000128264	lsr	x10, x9, #61
0000000000128268	cbnz	x10, 0x1285d8
000000000012826c	asr	x10, x8, #2
0000000000128270	cmp	x10, x9
0000000000128274	csel	x9, x10, x9, hi
0000000000128278	cmp	x8, x24
000000000012827c	csel	x1, x9, x25, lo
0000000000128280	cbz	x1, 0x128290
0000000000128284	mov	x0, x23
0000000000128288	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP7CDArrowEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000012828c	b	0x128294
0000000000128290	mov	x0, #0x0
0000000000128294	add	x9, x0, x28, lsl #3
0000000000128298	ldr	x8, [x26, #0x20]
000000000012829c	mov	x10, x9
00000000001282a0	str	x8, [x10], #0x8
00000000001282a4	ldp	x11, x8, [x19]
00000000001282a8	cmp	x8, x11
00000000001282ac	b.eq	0x1282c4
00000000001282b0	ldr	x12, [x8, #-0x8]!
00000000001282b4	str	x12, [x9, #-0x8]!
00000000001282b8	cmp	x8, x11
00000000001282bc	b.ne	0x1282b0
00000000001282c0	ldr	x8, [x19]
00000000001282c4	add	x11, x0, x1, lsl #3
00000000001282c8	stp	x9, x10, [x19]
00000000001282cc	str	x11, [x19, #0x10]
00000000001282d0	cbz	x8, 0x1282dc
00000000001282d4	mov	x0, x8
00000000001282d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001282dc	ldr	x0, [x26, #0x20]
00000000001282e0	bl	__ZN12_GLOBAL__N_118FindArrowDirectionEPK7CDArrow
00000000001282e4	cmp	w0, #0x1
00000000001282e8	b.ne	0x1282f0
00000000001282ec	strb	w27, [x21]
00000000001282f0	ldr	x9, [x26, #0x8]
00000000001282f4	cbz	x9, 0x128308
00000000001282f8	mov	x8, x9
00000000001282fc	ldr	x9, [x9]
0000000000128300	cbnz	x9, 0x1282f8
0000000000128304	b	0x12831c
0000000000128308	ldr	x8, [x26, #0x10]
000000000012830c	ldr	x9, [x8]
0000000000128310	cmp	x9, x26
0000000000128314	mov	x26, x8
0000000000128318	b.ne	0x128308
000000000012831c	mov	x26, x8
0000000000128320	cmp	x8, x22
0000000000128324	b.ne	0x1281f4
0000000000128328	ldrb	w8, [x21]
000000000012832c	cbnz	w8, 0x1285a4
0000000000128330	strb	wzr, [x21]
0000000000128334	ldp	x22, x8, [x20, #0x58]
0000000000128338	cmp	x22, x8
000000000012833c	b.eq	0x128404
0000000000128340	add	x21, x19, #0x10
0000000000128344	mov	x23, #0x7ffffffffffffff8
0000000000128348	mov	x24, #0x1fffffffffffffff
000000000012834c	ldr	x25, [x22]
0000000000128350	ldp	x8, x9, [x19, #0x8]
0000000000128354	cmp	x8, x9
0000000000128358	b.eq	0x12836c
000000000012835c	ldr	x9, [x25, #0x28]
0000000000128360	str	x9, [x8], #0x8
0000000000128364	str	x8, [x19, #0x8]
0000000000128368	b	0x1283f4
000000000012836c	ldr	x9, [x19]
0000000000128370	sub	x8, x8, x9
0000000000128374	asr	x26, x8, #3
0000000000128378	add	x9, x26, #0x1
000000000012837c	lsr	x10, x9, #61
0000000000128380	cbnz	x10, 0x1285d8
0000000000128384	asr	x10, x8, #2
0000000000128388	cmp	x10, x9
000000000012838c	csel	x9, x10, x9, hi
0000000000128390	cmp	x8, x23
0000000000128394	csel	x1, x9, x24, lo
0000000000128398	cbz	x1, 0x1283a8
000000000012839c	mov	x0, x21
00000000001283a0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP7CDArrowEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000001283a4	b	0x1283ac
00000000001283a8	mov	x0, #0x0
00000000001283ac	add	x9, x0, x26, lsl #3
00000000001283b0	ldr	x8, [x25, #0x28]
00000000001283b4	mov	x10, x9
00000000001283b8	str	x8, [x10], #0x8
00000000001283bc	ldp	x11, x8, [x19]
00000000001283c0	cmp	x8, x11
00000000001283c4	b.eq	0x1283dc
00000000001283c8	ldr	x12, [x8, #-0x8]!
00000000001283cc	str	x12, [x9, #-0x8]!
00000000001283d0	cmp	x8, x11
00000000001283d4	b.ne	0x1283c8
00000000001283d8	ldr	x8, [x19]
00000000001283dc	add	x11, x0, x1, lsl #3
00000000001283e0	stp	x9, x10, [x19]
00000000001283e4	str	x11, [x19, #0x10]
00000000001283e8	cbz	x8, 0x1283f4
00000000001283ec	mov	x0, x8
00000000001283f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001283f4	add	x22, x22, #0x8
00000000001283f8	ldr	x8, [x20, #0x60]
00000000001283fc	cmp	x22, x8
0000000000128400	b.ne	0x12834c
0000000000128404	ldp	x22, x8, [x20, #0x70]
0000000000128408	cmp	x22, x8
000000000012840c	b.eq	0x1284d4
0000000000128410	add	x21, x19, #0x10
0000000000128414	mov	x23, #0x7ffffffffffffff8
0000000000128418	mov	x24, #0x1fffffffffffffff
000000000012841c	ldr	x25, [x22]
0000000000128420	ldp	x8, x9, [x19, #0x8]
0000000000128424	cmp	x8, x9
0000000000128428	b.eq	0x12843c
000000000012842c	ldr	x9, [x25, #0x28]
0000000000128430	str	x9, [x8], #0x8
0000000000128434	str	x8, [x19, #0x8]
0000000000128438	b	0x1284c4
000000000012843c	ldr	x9, [x19]
0000000000128440	sub	x8, x8, x9
0000000000128444	asr	x26, x8, #3
0000000000128448	add	x9, x26, #0x1
000000000012844c	lsr	x10, x9, #61
0000000000128450	cbnz	x10, 0x1285d8
0000000000128454	asr	x10, x8, #2
0000000000128458	cmp	x10, x9
000000000012845c	csel	x9, x10, x9, hi
0000000000128460	cmp	x8, x23
0000000000128464	csel	x1, x9, x24, lo
0000000000128468	cbz	x1, 0x128478
000000000012846c	mov	x0, x21
0000000000128470	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP7CDArrowEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000128474	b	0x12847c
0000000000128478	mov	x0, #0x0
000000000012847c	add	x9, x0, x26, lsl #3
0000000000128480	ldr	x8, [x25, #0x28]
0000000000128484	mov	x10, x9
0000000000128488	str	x8, [x10], #0x8
000000000012848c	ldp	x11, x8, [x19]
0000000000128490	cmp	x8, x11
0000000000128494	b.eq	0x1284ac
0000000000128498	ldr	x12, [x8, #-0x8]!
000000000012849c	str	x12, [x9, #-0x8]!
00000000001284a0	cmp	x8, x11
00000000001284a4	b.ne	0x128498
00000000001284a8	ldr	x8, [x19]
00000000001284ac	add	x11, x0, x1, lsl #3
00000000001284b0	stp	x9, x10, [x19]
00000000001284b4	str	x11, [x19, #0x10]
00000000001284b8	cbz	x8, 0x1284c4
00000000001284bc	mov	x0, x8
00000000001284c0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001284c4	add	x22, x22, #0x8
00000000001284c8	ldr	x8, [x20, #0x78]
00000000001284cc	cmp	x22, x8
00000000001284d0	b.ne	0x12841c
00000000001284d4	ldp	x22, x8, [x20, #0x8]
00000000001284d8	cmp	x22, x8
00000000001284dc	b.eq	0x1285a4
00000000001284e0	add	x21, x19, #0x10
00000000001284e4	mov	x23, #0x7ffffffffffffff8
00000000001284e8	mov	x24, #0x1fffffffffffffff
00000000001284ec	ldr	x25, [x22]
00000000001284f0	ldp	x8, x9, [x19, #0x8]
00000000001284f4	cmp	x8, x9
00000000001284f8	b.eq	0x12850c
00000000001284fc	ldr	x9, [x25, #0x28]
0000000000128500	str	x9, [x8], #0x8
0000000000128504	str	x8, [x19, #0x8]
0000000000128508	b	0x128594
000000000012850c	ldr	x9, [x19]
0000000000128510	sub	x8, x8, x9
0000000000128514	asr	x26, x8, #3
0000000000128518	add	x9, x26, #0x1
000000000012851c	lsr	x10, x9, #61
0000000000128520	cbnz	x10, 0x1285d8
0000000000128524	asr	x10, x8, #2
0000000000128528	cmp	x10, x9
000000000012852c	csel	x9, x10, x9, hi
0000000000128530	cmp	x8, x23
0000000000128534	csel	x1, x9, x24, lo
0000000000128538	cbz	x1, 0x128548
000000000012853c	mov	x0, x21
0000000000128540	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP7CDArrowEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000128544	b	0x12854c
0000000000128548	mov	x0, #0x0
000000000012854c	add	x9, x0, x26, lsl #3
0000000000128550	ldr	x8, [x25, #0x28]
0000000000128554	mov	x10, x9
0000000000128558	str	x8, [x10], #0x8
000000000012855c	ldp	x11, x8, [x19]
0000000000128560	cmp	x8, x11
0000000000128564	b.eq	0x12857c
0000000000128568	ldr	x12, [x8, #-0x8]!
000000000012856c	str	x12, [x9, #-0x8]!
0000000000128570	cmp	x8, x11
0000000000128574	b.ne	0x128568
0000000000128578	ldr	x8, [x19]
000000000012857c	add	x11, x0, x1, lsl #3
; ... (truncated 24 instructions)
```

### `RxnRow::AssignFirstLastArrowPlus(CDObjectSet<CDArrow> const&, std::__1::vector<RxnPlusCell*, std::__1::allocator<RxnPlusCell*>> const&)`

- **符号原名**：`__ZN6RxnRow24AssignFirstLastArrowPlusERK11CDObjectSetI7CDArrowERKNSt3__16vectorIP11RxnPlusCellNS5_9allocatorIS8_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：244 行

```asm
0000000000126dd0	sub	sp, sp, #0xb0
0000000000126dd4	stp	d11, d10, [sp, #0x60]
0000000000126dd8	stp	d9, d8, [sp, #0x70]
0000000000126ddc	stp	x22, x21, [sp, #0x80]
0000000000126de0	stp	x20, x19, [sp, #0x90]
0000000000126de4	stp	x29, x30, [sp, #0xa0]
0000000000126de8	add	x29, sp, #0xa0
0000000000126dec	mov	x20, x2
0000000000126df0	mov	x21, x1
0000000000126df4	mov	x19, x0
0000000000126df8	movi.2d	v0, #0000000000000000
0000000000126dfc	stp	q0, q0, [sp, #0x20]
0000000000126e00	ldr	x22, [x21], #0x8
0000000000126e04	cmp	x22, x21
0000000000126e08	b.eq	0x126f5c
0000000000126e0c	fmov	d8, #0.50000000
0000000000126e10	adrp	x8, 1125 ; 0x58b000
0000000000126e14	ldr	d9, [x8, #0xd50]
0000000000126e18	adrp	x8, 1122 ; 0x588000
0000000000126e1c	ldr	d10, [x8, #0x3a0]
0000000000126e20	ldr	x0, [x22, #0x20]
0000000000126e24	ldr	x8, [x0]
0000000000126e28	ldr	x9, [x8, #0x1d0]
0000000000126e2c	mov	x8, sp
0000000000126e30	blr	x9
0000000000126e34	ldr	x0, [x22, #0x20]
0000000000126e38	bl	__ZN12_GLOBAL__N_118FindArrowDirectionEPK7CDArrow
0000000000126e3c	cmp	w0, #0x1
0000000000126e40	b.ne	0x126f24
0000000000126e44	ldr	d0, [x19, #0x20]
0000000000126e48	ldr	d1, [x19, #0x30]
0000000000126e4c	ldr	d2, [sp]
0000000000126e50	ldr	d3, [sp, #0x10]
0000000000126e54	fadd	d2, d2, d3
0000000000126e58	fmul	d2, d2, d8
0000000000126e5c	fcmp	d1, d0
0000000000126e60	fcsel	d3, d1, d0, mi
0000000000126e64	fcmp	d0, d1
0000000000126e68	fcsel	d0, d1, d0, mi
0000000000126e6c	fsub	d1, d0, d3
0000000000126e70	fmul	d1, d1, d9
0000000000126e74	fadd	d0, d0, d1
0000000000126e78	fsub	d1, d3, d1
0000000000126e7c	fcmp	d2, d0
0000000000126e80	fccmp	d2, d1, #0x4, mi
0000000000126e84	b.le	0x126f24
0000000000126e88	ldr	d2, [sp, #0x38]
0000000000126e8c	ldr	d0, [sp, #0x28]
0000000000126e90	fsub	d1, d2, d0
0000000000126e94	fneg	d3, d1
0000000000126e98	fcmp	d1, #0.0
0000000000126e9c	fcsel	d1, d3, d1, mi
0000000000126ea0	fcmp	d1, d10
0000000000126ea4	b.ls	0x126f0c
0000000000126ea8	ldp	d3, d4, [sp, #0x18]
0000000000126eac	ldr	d1, [sp, #0x30]
0000000000126eb0	fsub	d1, d1, d4
0000000000126eb4	fneg	d4, d1
0000000000126eb8	fcmp	d1, #0.0
0000000000126ebc	fcsel	d1, d4, d1, mi
0000000000126ec0	fcmp	d1, d10
0000000000126ec4	fccmp	d3, d2, #0x0, hi
0000000000126ec8	b.le	0x126ed4
0000000000126ecc	ldr	x8, [x22, #0x20]
0000000000126ed0	str	x8, [x19, #0xa8]
0000000000126ed4	ldr	d2, [sp, #0x8]
0000000000126ed8	fcmp	d1, d10
0000000000126edc	fccmp	d2, d0, #0x8, hi
0000000000126ee0	b.pl	0x126eec
0000000000126ee4	ldr	x8, [x22, #0x20]
0000000000126ee8	str	x8, [x19, #0xa0]
0000000000126eec	fcmp	d1, d10
0000000000126ef0	b.ls	0x126f1c
0000000000126ef4	add	x8, sp, #0x40
0000000000126ef8	add	x0, sp, #0x20
0000000000126efc	mov	x1, sp
0000000000126f00	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
0000000000126f04	ldp	q0, q1, [sp, #0x40]
0000000000126f08	b	0x126f20
0000000000126f0c	ldr	x8, [x22, #0x20]
0000000000126f10	str	x8, [x19, #0xa8]
0000000000126f14	ldr	x8, [x22, #0x20]
0000000000126f18	str	x8, [x19, #0xa0]
0000000000126f1c	ldp	q0, q1, [sp]
0000000000126f20	stp	q0, q1, [sp, #0x20]
0000000000126f24	ldr	x9, [x22, #0x8]
0000000000126f28	cbz	x9, 0x126f3c
0000000000126f2c	mov	x8, x9
0000000000126f30	ldr	x9, [x9]
0000000000126f34	cbnz	x9, 0x126f2c
0000000000126f38	b	0x126f50
0000000000126f3c	ldr	x8, [x22, #0x10]
0000000000126f40	ldr	x9, [x8]
0000000000126f44	cmp	x9, x22
0000000000126f48	mov	x22, x8
0000000000126f4c	b.ne	0x126f3c
0000000000126f50	mov	x22, x8
0000000000126f54	cmp	x8, x21
0000000000126f58	b.ne	0x126e20
0000000000126f5c	movi.2d	v0, #0000000000000000
0000000000126f60	stp	q0, q0, [sp, #0x20]
0000000000126f64	ldp	x21, x8, [x20]
0000000000126f68	cmp	x21, x8
0000000000126f6c	b.eq	0x127078
0000000000126f70	fmov	d8, #0.50000000
0000000000126f74	adrp	x9, 1125 ; 0x58b000
0000000000126f78	ldr	d9, [x9, #0xd50]
0000000000126f7c	adrp	x9, 1122 ; 0x588000
0000000000126f80	ldr	d10, [x9, #0x3a0]
0000000000126f84	ldr	x9, [x21]
0000000000126f88	ldp	d2, d0, [x9, #0x8]
0000000000126f8c	stp	d2, d0, [sp]
0000000000126f90	ldp	d3, d1, [x9, #0x18]
0000000000126f94	stp	d3, d1, [sp, #0x10]
0000000000126f98	ldr	d4, [x19, #0x20]
0000000000126f9c	ldr	d5, [x19, #0x30]
0000000000126fa0	fadd	d2, d2, d3
0000000000126fa4	fmul	d2, d2, d8
0000000000126fa8	fcmp	d5, d4
0000000000126fac	fcsel	d3, d5, d4, mi
0000000000126fb0	fcmp	d4, d5
0000000000126fb4	fcsel	d4, d5, d4, mi
0000000000126fb8	fsub	d5, d4, d3
0000000000126fbc	fmul	d5, d5, d9
0000000000126fc0	fadd	d4, d4, d5
0000000000126fc4	fsub	d3, d3, d5
0000000000126fc8	fcmp	d2, d4
0000000000126fcc	fccmp	d2, d3, #0x4, mi
0000000000126fd0	b.le	0x12706c
0000000000126fd4	ldr	d3, [sp, #0x38]
0000000000126fd8	ldr	d2, [sp, #0x28]
0000000000126fdc	fsub	d4, d3, d2
0000000000126fe0	fneg	d5, d4
0000000000126fe4	fcmp	d4, #0.0
0000000000126fe8	fcsel	d4, d5, d4, mi
0000000000126fec	fcmp	d4, d10
0000000000126ff0	b.ls	0x127058
0000000000126ff4	ldr	d4, [sp, #0x30]
0000000000126ff8	ldr	d5, [sp, #0x20]
0000000000126ffc	fsub	d4, d4, d5
0000000000127000	fneg	d5, d4
0000000000127004	fcmp	d4, #0.0
0000000000127008	fcsel	d4, d5, d4, mi
000000000012700c	fcmp	d4, d10
0000000000127010	fccmp	d1, d3, #0x0, hi
0000000000127014	b.le	0x12701c
0000000000127018	str	x9, [x19, #0xb0]
000000000012701c	fcmp	d4, d10
0000000000127020	fccmp	d0, d2, #0x8, hi
0000000000127024	b.pl	0x127030
0000000000127028	ldr	x9, [x21]
000000000012702c	str	x9, [x19, #0xb8]
0000000000127030	fcmp	d4, d10
0000000000127034	b.ls	0x127064
0000000000127038	add	x8, sp, #0x40
000000000012703c	add	x0, sp, #0x20
0000000000127040	mov	x1, sp
0000000000127044	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
0000000000127048	ldp	q0, q1, [sp, #0x40]
000000000012704c	stp	q0, q1, [sp, #0x20]
0000000000127050	ldr	x8, [x20, #0x8]
0000000000127054	b	0x12706c
0000000000127058	str	x9, [x19, #0xb0]
000000000012705c	ldr	x9, [x21]
0000000000127060	str	x9, [x19, #0xb8]
0000000000127064	ldp	q0, q1, [sp]
0000000000127068	stp	q0, q1, [sp, #0x20]
000000000012706c	add	x21, x21, #0x8
0000000000127070	cmp	x21, x8
0000000000127074	b.ne	0x126f84
0000000000127078	movi.2d	v0, #0000000000000000
000000000012707c	stp	q0, q0, [sp, #0x20]
0000000000127080	ldr	x21, [x19, #0x40]
0000000000127084	add	x20, x19, #0x48
0000000000127088	cmp	x21, x20
000000000012708c	b.eq	0x127184
0000000000127090	adrp	x8, 1121 ; 0x588000
0000000000127094	ldr	d8, [x8, #0x3a0]
0000000000127098	ldr	x0, [x21, #0x20]
000000000012709c	ldr	x8, [x0]
00000000001270a0	ldr	x9, [x8, #0x1d0]
00000000001270a4	mov	x8, sp
00000000001270a8	blr	x9
00000000001270ac	ldr	d2, [sp, #0x38]
00000000001270b0	ldr	d0, [sp, #0x28]
00000000001270b4	fsub	d1, d2, d0
00000000001270b8	fneg	d3, d1
00000000001270bc	fcmp	d1, #0.0
00000000001270c0	fcsel	d1, d3, d1, mi
00000000001270c4	fcmp	d1, d8
00000000001270c8	b.ls	0x127134
00000000001270cc	ldr	d1, [sp, #0x30]
00000000001270d0	ldr	d3, [sp, #0x20]
00000000001270d4	fsub	d1, d1, d3
00000000001270d8	fneg	d3, d1
00000000001270dc	fcmp	d1, #0.0
00000000001270e0	fcsel	d1, d3, d1, mi
00000000001270e4	ldr	d3, [sp, #0x18]
00000000001270e8	fcmp	d1, d8
00000000001270ec	fccmp	d3, d2, #0x0, hi
00000000001270f0	b.le	0x1270fc
00000000001270f4	ldr	x8, [x21, #0x20]
00000000001270f8	str	x8, [x19, #0xc8]
00000000001270fc	ldr	d2, [sp, #0x8]
0000000000127100	fcmp	d1, d8
0000000000127104	fccmp	d2, d0, #0x8, hi
0000000000127108	b.pl	0x127114
000000000012710c	ldr	x8, [x21, #0x20]
0000000000127110	str	x8, [x19, #0xc0]
0000000000127114	fcmp	d1, d8
0000000000127118	b.ls	0x127144
000000000012711c	add	x8, sp, #0x40
0000000000127120	add	x0, sp, #0x20
0000000000127124	mov	x1, sp
0000000000127128	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
000000000012712c	ldp	q0, q1, [sp, #0x40]
0000000000127130	b	0x127148
0000000000127134	ldr	x8, [x21, #0x20]
0000000000127138	str	x8, [x19, #0xc8]
000000000012713c	ldr	x8, [x21, #0x20]
0000000000127140	str	x8, [x19, #0xc0]
0000000000127144	ldp	q0, q1, [sp]
0000000000127148	stp	q0, q1, [sp, #0x20]
000000000012714c	ldr	x9, [x21, #0x8]
0000000000127150	cbz	x9, 0x127164
0000000000127154	mov	x8, x9
0000000000127158	ldr	x9, [x9]
000000000012715c	cbnz	x9, 0x127154
0000000000127160	b	0x127178
0000000000127164	ldr	x8, [x21, #0x10]
0000000000127168	ldr	x9, [x8]
000000000012716c	cmp	x9, x21
0000000000127170	mov	x21, x8
0000000000127174	b.ne	0x127164
0000000000127178	mov	x21, x8
000000000012717c	cmp	x8, x20
0000000000127180	b.ne	0x127098
0000000000127184	ldp	x29, x30, [sp, #0xa0]
0000000000127188	ldp	x20, x19, [sp, #0x90]
000000000012718c	ldp	x22, x21, [sp, #0x80]
0000000000127190	ldp	d9, d8, [sp, #0x70]
0000000000127194	ldp	d11, d10, [sp, #0x60]
0000000000127198	add	sp, sp, #0xb0
000000000012719c	ret
```

### `RxnRow::DivideRowToCellsByX(std::__1::vector<CDObject*, std::__1::allocator<CDObject*>> const&, std::__1::vector<double, std::__1::allocator<double>> const&)`

- **符号原名**：`__ZN6RxnRow19DivideRowToCellsByXERKNSt3__16vectorIP8CDObjectNS0_9allocatorIS3_EEEERKNS1_IdNS4_IdEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：237 行

```asm
0000000000129744	sub	sp, sp, #0x150
0000000000129748	stp	d9, d8, [sp, #0xe0]
000000000012974c	stp	x28, x27, [sp, #0xf0]
0000000000129750	stp	x26, x25, [sp, #0x100]
0000000000129754	stp	x24, x23, [sp, #0x110]
0000000000129758	stp	x22, x21, [sp, #0x120]
000000000012975c	stp	x20, x19, [sp, #0x130]
0000000000129760	stp	x29, x30, [sp, #0x140]
0000000000129764	add	x29, sp, #0x140
0000000000129768	str	x2, [sp, #0x10]
000000000012976c	str	x0, [sp]
0000000000129770	ldp	x20, x8, [x1]
0000000000129774	cmp	x20, x8
0000000000129778	b.eq	0x129a84
000000000012977c	ldr	x8, [sp, #0x10]
0000000000129780	ldp	x28, x8, [x8]
0000000000129784	cmp	x28, x8
0000000000129788	b.eq	0x129a84
000000000012978c	mov	x21, x1
0000000000129790	adrp	x8, 1371 ; 0x684000
0000000000129794	add	x8, x8, #0xf30
0000000000129798	add	x8, x8, #0x10
000000000012979c	str	x8, [sp, #0x8]
00000000001297a0	fmov	d8, #0.50000000
00000000001297a4	adrp	x23, 1386 ; 0x693000
00000000001297a8	add	x23, x23, #0x818
00000000001297ac	adrp	x24, 1368 ; 0x681000
00000000001297b0	add	x24, x24, #0xf18
00000000001297b4	adrp	x25, 1368 ; 0x681000
00000000001297b8	add	x25, x25, #0x400
00000000001297bc	mov	w0, #0x88
00000000001297c0	bl	0x5759bc ; symbol stub for: __Znwm
00000000001297c4	mov	x19, x0
00000000001297c8	movi.2d	v0, #0000000000000000
00000000001297cc	stur	q0, [x0, #0x8]
00000000001297d0	stur	q0, [x0, #0x18]
00000000001297d4	ldr	x8, [sp, #0x8]
00000000001297d8	str	x8, [x0]
00000000001297dc	stur	q0, [x0, #0x28]
00000000001297e0	stur	q0, [x0, #0x38]
00000000001297e4	stur	q0, [x0, #0x48]
00000000001297e8	stur	q0, [x0, #0x58]
00000000001297ec	stur	q0, [x0, #0x68]
00000000001297f0	mov	x22, x20
00000000001297f4	stur	q0, [x0, #0x78]
00000000001297f8	ldr	x8, [x21, #0x8]
00000000001297fc	cmp	x22, x8
0000000000129800	b.eq	0x129a38
0000000000129804	ldr	x0, [x22]
0000000000129808	cbz	x0, 0x1299d8
000000000012980c	mov	x1, x23
0000000000129810	mov	x2, x24
0000000000129814	mov	x3, #0x0
0000000000129818	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000012981c	cbz	x0, 0x1299d8
0000000000129820	mov	x26, x0
0000000000129824	ldr	x8, [x21]
0000000000129828	cmp	x22, x8
000000000012982c	b.eq	0x1298fc
0000000000129830	ldur	x0, [x22, #-0x8]
0000000000129834	cbz	x0, 0x1298fc
0000000000129838	mov	x1, x23
000000000012983c	mov	x2, x25
0000000000129840	mov	x3, #0x0
0000000000129844	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000129848	cbz	x0, 0x1298fc
000000000012984c	mov	x27, x0
0000000000129850	ldr	x8, [x0]
0000000000129854	ldr	x9, [x8, #0x1d0]
0000000000129858	sub	x8, x29, #0x88
000000000012985c	blr	x9
0000000000129860	ldur	d9, [x29, #-0x80]
0000000000129864	ldr	x8, [x26]
0000000000129868	ldr	x9, [x8, #0x1d0]
000000000012986c	add	x8, sp, #0x98
0000000000129870	mov	x0, x26
0000000000129874	blr	x9
0000000000129878	ldr	d0, [sp, #0xb0]
000000000012987c	fcmp	d9, d0
0000000000129880	b.pl	0x1298fc
0000000000129884	ldr	x8, [x27]
0000000000129888	ldr	x9, [x8, #0x1d0]
000000000012988c	add	x8, sp, #0x78
0000000000129890	mov	x0, x27
0000000000129894	blr	x9
0000000000129898	ldr	d9, [sp, #0x90]
000000000012989c	ldr	x8, [x26]
00000000001298a0	ldr	x9, [x8, #0x1d0]
00000000001298a4	add	x8, sp, #0x58
00000000001298a8	mov	x0, x26
00000000001298ac	blr	x9
00000000001298b0	ldr	d0, [sp, #0x60]
00000000001298b4	fcmp	d9, d0
00000000001298b8	b.le	0x1298fc
00000000001298bc	ldr	x8, [x27]
00000000001298c0	ldr	x9, [x8, #0x1d0]
00000000001298c4	add	x8, sp, #0x38
00000000001298c8	mov	x0, x27
00000000001298cc	blr	x9
00000000001298d0	ldr	d9, [sp, #0x48]
00000000001298d4	ldr	x8, [x26]
00000000001298d8	ldr	x9, [x8, #0x1d0]
00000000001298dc	add	x8, sp, #0x18
00000000001298e0	mov	x0, x26
00000000001298e4	blr	x9
00000000001298e8	ldr	d0, [sp, #0x28]
00000000001298ec	fcmp	d9, d0
00000000001298f0	b.pl	0x1298fc
00000000001298f4	add	x20, x22, #0x8
00000000001298f8	b	0x1299d0
00000000001298fc	add	x20, x22, #0x8
0000000000129900	ldr	x8, [x21, #0x8]
0000000000129904	cmp	x20, x8
0000000000129908	b.eq	0x1299d8
000000000012990c	ldr	x0, [x20]
0000000000129910	cbz	x0, 0x1299d8
0000000000129914	mov	x1, x23
0000000000129918	mov	x2, x25
000000000012991c	mov	x3, #0x0
0000000000129920	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000129924	cbz	x0, 0x1299d8
0000000000129928	mov	x27, x0
000000000012992c	ldr	x8, [x0]
0000000000129930	ldr	x9, [x8, #0x1d0]
0000000000129934	sub	x8, x29, #0x88
0000000000129938	blr	x9
000000000012993c	ldur	d9, [x29, #-0x80]
0000000000129940	ldr	x8, [x26]
0000000000129944	ldr	x9, [x8, #0x1d0]
0000000000129948	add	x8, sp, #0x98
000000000012994c	mov	x0, x26
0000000000129950	blr	x9
0000000000129954	ldr	d0, [sp, #0xb0]
0000000000129958	fcmp	d9, d0
000000000012995c	b.pl	0x1299d8
0000000000129960	ldr	x8, [x27]
0000000000129964	ldr	x9, [x8, #0x1d0]
0000000000129968	add	x8, sp, #0x78
000000000012996c	mov	x0, x27
0000000000129970	blr	x9
0000000000129974	ldr	d9, [sp, #0x90]
0000000000129978	ldr	x8, [x26]
000000000012997c	ldr	x9, [x8, #0x1d0]
0000000000129980	add	x8, sp, #0x58
0000000000129984	mov	x0, x26
0000000000129988	blr	x9
000000000012998c	ldr	d0, [sp, #0x60]
0000000000129990	fcmp	d9, d0
0000000000129994	b.le	0x1299d8
0000000000129998	ldr	x8, [x27]
000000000012999c	ldr	x9, [x8, #0x1d0]
00000000001299a0	add	x8, sp, #0x38
00000000001299a4	mov	x0, x27
00000000001299a8	blr	x9
00000000001299ac	ldr	d9, [sp, #0x48]
00000000001299b0	ldr	x8, [x26]
00000000001299b4	ldr	x9, [x8, #0x1d0]
00000000001299b8	add	x8, sp, #0x18
00000000001299bc	mov	x0, x26
00000000001299c0	blr	x9
00000000001299c4	ldr	d0, [sp, #0x28]
00000000001299c8	fcmp	d9, d0
00000000001299cc	b.pl	0x1299d8
00000000001299d0	mov	w8, #0x5
00000000001299d4	b	0x129a28
00000000001299d8	ldr	x0, [x22]
00000000001299dc	ldr	x8, [x0]
00000000001299e0	ldr	x9, [x8, #0x1d0]
00000000001299e4	sub	x8, x29, #0x88
00000000001299e8	blr	x9
00000000001299ec	ldur	d0, [x29, #-0x80]
00000000001299f0	ldur	d1, [x29, #-0x70]
00000000001299f4	fadd	d0, d0, d1
00000000001299f8	fmul	d0, d0, d8
00000000001299fc	ldr	d1, [x28]
0000000000129a00	fcmp	d0, d1
0000000000129a04	b.ls	0x129a10
0000000000129a08	mov	w8, #0x6
0000000000129a0c	b	0x129a24
0000000000129a10	ldr	x1, [x22]
0000000000129a14	mov	x0, x19
0000000000129a18	bl	__ZN10RxnObjCell6AddObjEP8CDObject
0000000000129a1c	mov	w8, #0x0
0000000000129a20	add	x22, x22, #0x8
0000000000129a24	mov	x20, x22
0000000000129a28	mov	x22, x20
0000000000129a2c	cmp	w8, #0x6
0000000000129a30	b.ne	0x1297f8
0000000000129a34	b	0x129a3c
0000000000129a38	mov	x20, x22
0000000000129a3c	ldr	x8, [x19]
0000000000129a40	ldr	x8, [x8, #0x10]
0000000000129a44	mov	x0, x19
0000000000129a48	blr	x8
0000000000129a4c	tbz	w0, #0x0, 0x129a64
0000000000129a50	ldr	x8, [x19]
0000000000129a54	ldr	x8, [x8, #0x8]
0000000000129a58	mov	x0, x19
0000000000129a5c	blr	x8
0000000000129a60	b	0x129a70
0000000000129a64	ldr	x0, [sp]
0000000000129a68	mov	x1, x19
0000000000129a6c	bl	__ZN6RxnRow10AddObjCellEP10RxnObjCell
0000000000129a70	add	x28, x28, #0x8
0000000000129a74	ldr	x8, [sp, #0x10]
0000000000129a78	ldr	x8, [x8, #0x8]
0000000000129a7c	cmp	x28, x8
0000000000129a80	b.ne	0x1297bc
0000000000129a84	ldp	x29, x30, [sp, #0x140]
0000000000129a88	ldp	x20, x19, [sp, #0x130]
0000000000129a8c	ldp	x22, x21, [sp, #0x120]
0000000000129a90	ldp	x24, x23, [sp, #0x110]
0000000000129a94	ldp	x26, x25, [sp, #0x100]
0000000000129a98	ldp	x28, x27, [sp, #0xf0]
0000000000129a9c	ldp	d9, d8, [sp, #0xe0]
0000000000129aa0	add	sp, sp, #0x150
0000000000129aa4	ret
0000000000129aa8	b	0x129adc
0000000000129aac	b	0x129adc
0000000000129ab0	b	0x129adc
0000000000129ab4	b	0x129adc
0000000000129ab8	b	0x129adc
0000000000129abc	b	0x129adc
0000000000129ac0	b	0x129adc
0000000000129ac4	b	0x129adc
0000000000129ac8	b	0x129adc
0000000000129acc	b	0x129adc
0000000000129ad0	b	0x129adc
0000000000129ad4	b	0x129adc
0000000000129ad8	b	0x129adc
0000000000129adc	mov	x20, x0
0000000000129ae0	ldr	x8, [x19]
0000000000129ae4	ldr	x8, [x8, #0x8]
0000000000129ae8	mov	x0, x19
0000000000129aec	blr	x8
0000000000129af0	mov	x0, x20
0000000000129af4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `RxnRow::BuildCellsForOverlapArrowRow(std::__1::vector<RxnPlusCell*, std::__1::allocator<RxnPlusCell*>> const&, std::__1::vector<RxnRow*, std::__1::allocator<RxnRow*>> const&, std::__1::vector<CDArrow*, std::__1::allocator<CDArrow*>>&)`

- **符号原名**：`__ZN6RxnRow28BuildCellsForOverlapArrowRowERKNSt3__16vectorIP11RxnPlusCellNS0_9allocatorIS3_EEEERKNS1_IPS_NS4_IS9_EEEERNS1_IP7CDArrowNS4_ISF_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：232 行

```asm
0000000000127df8	sub	sp, sp, #0xe0
0000000000127dfc	stp	x26, x25, [sp, #0x90]
0000000000127e00	stp	x24, x23, [sp, #0xa0]
0000000000127e04	stp	x22, x21, [sp, #0xb0]
0000000000127e08	stp	x20, x19, [sp, #0xc0]
0000000000127e0c	stp	x29, x30, [sp, #0xd0]
0000000000127e10	add	x29, sp, #0xd0
0000000000127e14	mov	x20, x3
0000000000127e18	mov	x19, x0
0000000000127e1c	ldr	x1, [x0, #0x40]
0000000000127e20	add	x2, x0, #0x48
0000000000127e24	sub	x0, x29, #0x58
0000000000127e28	bl	__ZNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEEC2INS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEELi0EEET_SD_
0000000000127e2c	ldp	x0, x1, [x29, #-0x58]
0000000000127e30	subs	x8, x1, x0
0000000000127e34	asr	x8, x8, #3
0000000000127e38	clz	x8, x8
0000000000127e3c	mov	w9, #0x7e
0000000000127e40	sub	x8, x9, x8, lsl #1
0000000000127e44	adrp	x9, 0 ; 0x127000
0000000000127e48	add	x9, x9, #0xac0
0000000000127e4c	str	x9, [sp, #0x60]
0000000000127e50	cmp	x1, x0
0000000000127e54	csel	x3, xzr, x8, eq
0000000000127e58	add	x2, sp, #0x60
0000000000127e5c	mov	w4, #0x1
0000000000127e60	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERPFbPK8CDObjectS4_EPPS2_Lb0EEEvT1_SA_T0_NS_15iterator_traitsISA_E15difference_typeEb
0000000000127e64	ldp	x0, x1, [x20]
0000000000127e68	subs	x8, x1, x0
0000000000127e6c	asr	x8, x8, #3
0000000000127e70	clz	x8, x8
0000000000127e74	mov	w9, #0x7e
0000000000127e78	sub	x8, x9, x8, lsl #1
0000000000127e7c	adrp	x9, 1 ; 0x128000
0000000000127e80	add	x9, x9, #0x908
0000000000127e84	str	x9, [sp, #0x60]
0000000000127e88	cmp	x1, x0
0000000000127e8c	csel	x3, xzr, x8, eq
0000000000127e90	add	x2, sp, #0x60
0000000000127e94	mov	w4, #0x1
0000000000127e98	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERPFbP7CDArrowS3_EPS3_Lb0EEEvT1_S8_T0_NS_15iterator_traitsIS8_E15difference_typeEb
0000000000127e9c	stp	xzr, xzr, [sp, #0x60]
0000000000127ea0	str	xzr, [sp, #0x70]
0000000000127ea4	ldp	x1, x2, [x20]
0000000000127ea8	sub	x8, x2, x1
0000000000127eac	asr	x3, x8, #3
0000000000127eb0	add	x0, sp, #0x60
0000000000127eb4	bl	__ZNSt3__16vectorIP7CDArrowNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
0000000000127eb8	add	x8, sp, #0x48
0000000000127ebc	add	x8, x8, #0x8
0000000000127ec0	stp	xzr, xzr, [sp, #0x50]
0000000000127ec4	str	x8, [sp, #0x48]
0000000000127ec8	ldp	x8, x9, [sp, #0x60]
0000000000127ecc	cmp	x8, x9
0000000000127ed0	b.eq	0x128098
0000000000127ed4	add	x9, sp, #0x30
0000000000127ed8	add	x21, x9, #0x8
0000000000127edc	add	x9, sp, #0x18
0000000000127ee0	add	x24, x9, #0x8
0000000000127ee4	stp	xzr, xzr, [x21]
0000000000127ee8	str	x21, [sp, #0x30]
0000000000127eec	ldr	x1, [x8]
0000000000127ef0	add	x3, sp, #0x30
0000000000127ef4	mov	x2, x20
0000000000127ef8	bl	__ZN6RxnRow18GetOverLappedArrowEP7CDArrowRKNSt3__16vectorIS1_NS2_9allocatorIS1_EEEER11CDObjectSetIS0_E
0000000000127efc	add	x8, sp, #0x18
0000000000127f00	sub	x1, x29, #0x58
0000000000127f04	add	x2, sp, #0x48
0000000000127f08	add	x3, sp, #0x30
0000000000127f0c	mov	x0, x19
0000000000127f10	bl	__ZN6RxnRow31AssignObjsForOverLappedArrowSetERKNSt3__16vectorIP8CDObjectNS0_9allocatorIS3_EEEERK11CDObjectSetI7CDArrowESD_RKNS1_IP11RxnPlusCellNS4_ISF_EEEE
0000000000127f14	ldr	x25, [sp, #0x18]
0000000000127f18	cmp	x25, x24
0000000000127f1c	b.eq	0x127fb8
0000000000127f20	ldur	x8, [x29, #-0x50]
0000000000127f24	ldur	x10, [x29, #-0x58]
0000000000127f28	mov	x22, x8
0000000000127f2c	cmp	x10, x8
0000000000127f30	b.eq	0x127f58
0000000000127f34	ldr	x9, [x25, #0x20]
0000000000127f38	mov	x22, x10
0000000000127f3c	ldr	x10, [x22]
0000000000127f40	cmp	x10, x9
0000000000127f44	b.eq	0x127f58
0000000000127f48	add	x22, x22, #0x8
0000000000127f4c	cmp	x22, x8
0000000000127f50	b.ne	0x127f3c
0000000000127f54	mov	x22, x8
0000000000127f58	cmp	x22, x8
0000000000127f5c	b.eq	0x127f80
0000000000127f60	add	x1, x22, #0x8
0000000000127f64	subs	x23, x8, x1
0000000000127f68	b.eq	0x127f78
0000000000127f6c	mov	x0, x22
0000000000127f70	mov	x2, x23
0000000000127f74	bl	0x575e9c ; symbol stub for: _memmove
0000000000127f78	add	x8, x22, x23
0000000000127f7c	stur	x8, [x29, #-0x50]
0000000000127f80	ldr	x10, [x25, #0x8]
0000000000127f84	cbz	x10, 0x127f98
0000000000127f88	mov	x9, x10
0000000000127f8c	ldr	x10, [x10]
0000000000127f90	cbnz	x10, 0x127f88
0000000000127f94	b	0x127fac
0000000000127f98	ldr	x9, [x25, #0x10]
0000000000127f9c	ldr	x10, [x9]
0000000000127fa0	cmp	x10, x25
0000000000127fa4	mov	x25, x9
0000000000127fa8	b.ne	0x127f98
0000000000127fac	mov	x25, x9
0000000000127fb0	cmp	x9, x24
0000000000127fb4	b.ne	0x127f24
0000000000127fb8	ldr	x25, [sp, #0x30]
0000000000127fbc	cmp	x25, x21
0000000000127fc0	b.eq	0x128064
0000000000127fc4	ldr	x8, [sp, #0x68]
0000000000127fc8	ldr	x10, [sp, #0x60]
0000000000127fcc	mov	x22, x8
0000000000127fd0	cmp	x10, x8
0000000000127fd4	b.eq	0x127ffc
0000000000127fd8	ldr	x9, [x25, #0x20]
0000000000127fdc	mov	x22, x10
0000000000127fe0	ldr	x10, [x22]
0000000000127fe4	cmp	x10, x9
0000000000127fe8	b.eq	0x127ffc
0000000000127fec	add	x22, x22, #0x8
0000000000127ff0	cmp	x22, x8
0000000000127ff4	b.ne	0x127fe0
0000000000127ff8	mov	x22, x8
0000000000127ffc	cmp	x22, x8
0000000000128000	b.eq	0x128024
0000000000128004	add	x1, x22, #0x8
0000000000128008	subs	x23, x8, x1
000000000012800c	b.eq	0x12801c
0000000000128010	mov	x0, x22
0000000000128014	mov	x2, x23
0000000000128018	bl	0x575e9c ; symbol stub for: _memmove
000000000012801c	add	x8, x22, x23
0000000000128020	str	x8, [sp, #0x68]
0000000000128024	ldr	x10, [x25, #0x8]
0000000000128028	cbz	x10, 0x12803c
000000000012802c	mov	x9, x10
0000000000128030	ldr	x10, [x10]
0000000000128034	cbnz	x10, 0x12802c
0000000000128038	b	0x128050
000000000012803c	ldr	x9, [x25, #0x10]
0000000000128040	ldr	x10, [x9]
0000000000128044	cmp	x10, x25
0000000000128048	mov	x25, x9
000000000012804c	b.ne	0x12803c
0000000000128050	mov	x25, x9
0000000000128054	cmp	x9, x21
0000000000128058	b.ne	0x127fc8
000000000012805c	ldr	x1, [sp, #0x30]
0000000000128060	b	0x128068
0000000000128064	mov	x1, x21
0000000000128068	add	x0, sp, #0x48
000000000012806c	mov	x2, x21
0000000000128070	bl	__ZNSt3__16__treeIP7CDArrow16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
0000000000128074	ldr	x1, [sp, #0x20]
0000000000128078	add	x0, sp, #0x18
000000000012807c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000128080	ldr	x1, [sp, #0x38]
0000000000128084	add	x0, sp, #0x30
0000000000128088	bl	__ZNSt3__16__treeIP7CDArrow16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000012808c	ldp	x8, x9, [sp, #0x60]
0000000000128090	cmp	x8, x9
0000000000128094	b.ne	0x127ee4
0000000000128098	ldp	x8, x9, [x29, #-0x58]
000000000012809c	cmp	x8, x9
00000000001280a0	b.eq	0x1280e4
00000000001280a4	add	x8, sp, #0x30
00000000001280a8	stp	xzr, xzr, [sp, #0x38]
00000000001280ac	add	x8, x8, #0x8
00000000001280b0	str	x8, [sp, #0x30]
00000000001280b4	mov	x8, sp
00000000001280b8	sub	x1, x29, #0x58
00000000001280bc	add	x2, sp, #0x48
00000000001280c0	add	x3, sp, #0x30
00000000001280c4	mov	x0, x19
00000000001280c8	bl	__ZN6RxnRow31AssignObjsForOverLappedArrowSetERKNSt3__16vectorIP8CDObjectNS0_9allocatorIS3_EEEERK11CDObjectSetI7CDArrowESD_RKNS1_IP11RxnPlusCellNS4_ISF_EEEE
00000000001280cc	ldr	x1, [sp, #0x8]
00000000001280d0	mov	x0, sp
00000000001280d4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001280d8	ldr	x1, [sp, #0x38]
00000000001280dc	add	x0, sp, #0x30
00000000001280e0	bl	__ZNSt3__16__treeIP7CDArrow16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001280e4	ldr	x1, [sp, #0x50]
00000000001280e8	add	x0, sp, #0x48
00000000001280ec	bl	__ZNSt3__16__treeIP7CDArrow16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001280f0	ldr	x0, [sp, #0x60]
00000000001280f4	cbz	x0, 0x128100
00000000001280f8	str	x0, [sp, #0x68]
00000000001280fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000128100	ldur	x0, [x29, #-0x58]
0000000000128104	cbz	x0, 0x128110
0000000000128108	stur	x0, [x29, #-0x50]
000000000012810c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000128110	ldp	x29, x30, [sp, #0xd0]
0000000000128114	ldp	x20, x19, [sp, #0xc0]
0000000000128118	ldp	x22, x21, [sp, #0xb0]
000000000012811c	ldp	x24, x23, [sp, #0xa0]
0000000000128120	ldp	x26, x25, [sp, #0x90]
0000000000128124	add	sp, sp, #0xe0
0000000000128128	ret
000000000012812c	b	0x128154
0000000000128130	b	0x128134
0000000000128134	mov	x19, x0
0000000000128138	b	0x128180
000000000012813c	mov	x19, x0
0000000000128140	ldr	x1, [sp, #0x20]
0000000000128144	add	x0, sp, #0x18
0000000000128148	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000012814c	b	0x128158
0000000000128150	b	0x128154
0000000000128154	mov	x19, x0
0000000000128158	ldr	x1, [sp, #0x38]
000000000012815c	add	x0, sp, #0x30
0000000000128160	bl	__ZNSt3__16__treeIP7CDArrow16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000128164	ldr	x1, [sp, #0x50]
0000000000128168	add	x0, sp, #0x48
000000000012816c	bl	__ZNSt3__16__treeIP7CDArrow16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000128170	ldr	x0, [sp, #0x60]
0000000000128174	cbz	x0, 0x128180
0000000000128178	str	x0, [sp, #0x68]
000000000012817c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000128180	ldur	x0, [x29, #-0x58]
0000000000128184	cbz	x0, 0x128190
0000000000128188	stur	x0, [x29, #-0x50]
000000000012818c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000128190	mov	x0, x19
0000000000128194	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `RxnRow::DivideRowToCells(bool, std::__1::vector<RxnPlusCell*, std::__1::allocator<RxnPlusCell*>> const&, std::__1::vector<CDObject*, std::__1::allocator<CDObject*>> const&, std::__1::vector<double, std::__1::allocator<double>> const&)`

- **符号原名**：`__ZN6RxnRow16DivideRowToCellsEbRKNSt3__16vectorIP11RxnPlusCellNS0_9allocatorIS3_EEEERKNS1_IP8CDObjectNS4_ISA_EEEERKNS1_IdNS4_IdEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：202 行

```asm
00000000001285e0	sub	sp, sp, #0xe0
00000000001285e4	stp	x26, x25, [sp, #0x90]
00000000001285e8	stp	x24, x23, [sp, #0xa0]
00000000001285ec	stp	x22, x21, [sp, #0xb0]
00000000001285f0	stp	x20, x19, [sp, #0xc0]
00000000001285f4	stp	x29, x30, [sp, #0xd0]
00000000001285f8	add	x29, sp, #0xd0
00000000001285fc	mov	x21, x4
0000000000128600	mov	x19, x3
0000000000128604	mov	x23, x2
0000000000128608	mov	x22, x1
000000000012860c	mov	x20, x0
0000000000128610	sub	x8, x29, #0x58
0000000000128614	stp	xzr, xzr, [x29, #-0x50]
0000000000128618	add	x24, x8, #0x8
000000000012861c	stur	x24, [x29, #-0x58]
0000000000128620	add	x1, x0, #0x40
0000000000128624	add	x0, sp, #0x60
0000000000128628	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000012862c	add	x8, sp, #0x48
0000000000128630	add	x8, x8, #0x8
0000000000128634	stp	xzr, xzr, [sp, #0x50]
0000000000128638	str	x8, [sp, #0x48]
000000000012863c	ldr	x8, [sp, #0x70]
0000000000128640	cbz	x8, 0x1286b4
0000000000128644	ldr	x8, [sp, #0x60]
0000000000128648	ldr	x1, [x8, #0x20]
000000000012864c	sub	x3, x29, #0x58
0000000000128650	mov	x0, x20
0000000000128654	mov	x2, x23
0000000000128658	bl	__ZN6RxnRow35FindAllObjConnectedByPlusHorizontalEP8CDObjectRKNSt3__16vectorIP11RxnPlusCellNS2_9allocatorIS5_EEEER11CDObjectSetIS0_E
000000000012865c	ldur	x8, [x29, #-0x48]
0000000000128660	cbz	x8, 0x128690
0000000000128664	add	x8, sp, #0x28
0000000000128668	sub	x0, x29, #0x58
000000000012866c	mov	w1, #0x0
0000000000128670	bl	0x574b28 ; symbol stub for: __ZNK11CDObjectSetI8CDObjectE7GetRectEb
0000000000128674	ldr	d0, [sp, #0x30]
0000000000128678	ldr	d1, [sp, #0x40]
000000000012867c	stp	d0, d1, [sp, #0x10]
0000000000128680	add	x0, sp, #0x48
0000000000128684	add	x1, sp, #0x10
0000000000128688	add	x2, sp, #0x10
000000000012868c	bl	__ZNSt3__16__treeINS_4pairIddEENS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JS2_EEENS1_INS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000128690	add	x0, sp, #0x60
0000000000128694	sub	x1, x29, #0x58
0000000000128698	bl	0x573688 ; symbol stub for: __ZN11CDObjectSetI8CDObjectE8SubtractERKS1_
000000000012869c	ldur	x1, [x29, #-0x50]
00000000001286a0	sub	x0, x29, #0x58
00000000001286a4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001286a8	stp	xzr, xzr, [x29, #-0x50]
00000000001286ac	stur	x24, [x29, #-0x58]
00000000001286b0	b	0x12863c
00000000001286b4	cbz	w22, 0x1286cc
00000000001286b8	mov	x0, x20
00000000001286bc	mov	x1, x19
00000000001286c0	mov	x2, x21
00000000001286c4	bl	__ZN6RxnRow19DivideRowToCellsByXERKNSt3__16vectorIP8CDObjectNS0_9allocatorIS3_EEEERKNS1_IdNS4_IdEEEE
00000000001286c8	b	0x128848
00000000001286cc	stp	xzr, xzr, [sp, #0x28]
00000000001286d0	str	xzr, [sp, #0x38]
00000000001286d4	add	x8, sp, #0x10
00000000001286d8	add	x22, x8, #0x8
00000000001286dc	stp	xzr, xzr, [sp, #0x18]
00000000001286e0	str	x22, [sp, #0x10]
00000000001286e4	ldp	x23, x8, [x21]
00000000001286e8	cmp	x23, x8
00000000001286ec	b.eq	0x128810
00000000001286f0	ldr	d0, [x23]
00000000001286f4	add	x1, sp, #0x48
00000000001286f8	bl	__ZN6RxnRow19GetModifiedPositionEdRKNSt3__13setINS0_4pairIddEENS0_4lessIS3_EENS0_9allocatorIS3_EEEE
00000000001286fc	str	d0, [sp, #0x8]
0000000000128700	add	x0, sp, #0x10
0000000000128704	add	x1, sp, #0x8
0000000000128708	add	x2, sp, #0x8
000000000012870c	bl	__ZNSt3__16__treeIdNS_4lessIdEENS_9allocatorIdEEE25__emplace_unique_key_argsIdJdEEENS_4pairINS_15__tree_iteratorIdPNS_11__tree_nodeIdPvEElEEbEERKT_DpOT0_
0000000000128710	add	x23, x23, #0x8
0000000000128714	ldr	x8, [x21, #0x8]
0000000000128718	cmp	x23, x8
000000000012871c	b.ne	0x1286f0
0000000000128720	ldr	x25, [sp, #0x10]
0000000000128724	cmp	x25, x22
0000000000128728	b.eq	0x128810
000000000012872c	add	x8, sp, #0x28
0000000000128730	add	x21, x8, #0x10
0000000000128734	mov	x23, #0x7ffffffffffffff8
0000000000128738	mov	x24, #0x1fffffffffffffff
000000000012873c	ldp	x9, x8, [sp, #0x30]
0000000000128740	cmp	x9, x8
0000000000128744	b.eq	0x128758
0000000000128748	ldr	d0, [x25, #0x20]
000000000012874c	str	d0, [x9], #0x8
0000000000128750	str	x9, [sp, #0x30]
0000000000128754	b	0x1287d8
0000000000128758	ldr	x0, [sp, #0x28]
000000000012875c	sub	x8, x9, x0
0000000000128760	asr	x26, x8, #3
0000000000128764	add	x10, x26, #0x1
0000000000128768	lsr	x11, x10, #61
000000000012876c	cbnz	x11, 0x128888
0000000000128770	asr	x11, x8, #2
0000000000128774	cmp	x11, x10
0000000000128778	csel	x10, x11, x10, hi
000000000012877c	cmp	x8, x23
0000000000128780	csel	x1, x10, x24, lo
0000000000128784	cbz	x1, 0x12879c
0000000000128788	mov	x0, x21
000000000012878c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIdEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000128790	mov	x8, x0
0000000000128794	ldp	x0, x9, [sp, #0x28]
0000000000128798	b	0x1287a0
000000000012879c	mov	x8, #0x0
00000000001287a0	add	x10, x8, x26, lsl #3
00000000001287a4	ldr	d0, [x25, #0x20]
00000000001287a8	mov	x11, x10
00000000001287ac	str	d0, [x11], #0x8
00000000001287b0	cmp	x9, x0
00000000001287b4	b.eq	0x1287c4
00000000001287b8	ldr	d0, [x9, #-0x8]!
00000000001287bc	str	d0, [x10, #-0x8]!
00000000001287c0	b	0x1287b0
00000000001287c4	add	x8, x8, x1, lsl #3
00000000001287c8	stp	x10, x11, [sp, #0x28]
00000000001287cc	str	x8, [sp, #0x38]
00000000001287d0	cbz	x0, 0x1287d8
00000000001287d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001287d8	ldr	x9, [x25, #0x8]
00000000001287dc	cbz	x9, 0x1287f0
00000000001287e0	mov	x8, x9
00000000001287e4	ldr	x9, [x9]
00000000001287e8	cbnz	x9, 0x1287e0
00000000001287ec	b	0x128804
00000000001287f0	ldr	x8, [x25, #0x10]
00000000001287f4	ldr	x9, [x8]
00000000001287f8	cmp	x9, x25
00000000001287fc	mov	x25, x8
0000000000128800	b.ne	0x1287f0
0000000000128804	mov	x25, x8
0000000000128808	cmp	x8, x22
000000000012880c	b.ne	0x12873c
0000000000128810	ldp	x0, x1, [sp, #0x28]
0000000000128814	add	x2, sp, #0x8
0000000000128818	bl	0x57580c ; symbol stub for: __ZNSt3__16__sortIRNS_6__lessIddEEPdEEvT0_S5_T_
000000000012881c	add	x2, sp, #0x28
0000000000128820	mov	x0, x20
0000000000128824	mov	x1, x19
0000000000128828	bl	__ZN6RxnRow19DivideRowToCellsByXERKNSt3__16vectorIP8CDObjectNS0_9allocatorIS3_EEEERKNS1_IdNS4_IdEEEE
000000000012882c	ldr	x1, [sp, #0x18]
0000000000128830	add	x0, sp, #0x10
0000000000128834	bl	__ZNSt3__16__treeIdNS_4lessIdEENS_9allocatorIdEEE7destroyEPNS_11__tree_nodeIdPvEE
0000000000128838	ldr	x0, [sp, #0x28]
000000000012883c	cbz	x0, 0x128848
0000000000128840	str	x0, [sp, #0x30]
0000000000128844	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000128848	ldr	x1, [sp, #0x50]
000000000012884c	add	x0, sp, #0x48
0000000000128850	bl	__ZNSt3__16__treeINS_4pairIddEENS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000128854	ldr	x1, [sp, #0x68]
0000000000128858	add	x0, sp, #0x60
000000000012885c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000128860	ldur	x1, [x29, #-0x50]
0000000000128864	sub	x0, x29, #0x58
0000000000128868	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000012886c	ldp	x29, x30, [sp, #0xd0]
0000000000128870	ldp	x20, x19, [sp, #0xc0]
0000000000128874	ldp	x22, x21, [sp, #0xb0]
0000000000128878	ldp	x24, x23, [sp, #0xa0]
000000000012887c	ldp	x26, x25, [sp, #0x90]
0000000000128880	add	sp, sp, #0xe0
0000000000128884	ret
0000000000128888	add	x0, sp, #0x28
000000000012888c	bl	__ZNKSt3__16vectorIdNS_9allocatorIdEEE20__throw_length_errorB8ue170006Ev
0000000000128890	brk	#0x1
0000000000128894	b	0x1288d8
0000000000128898	b	0x1288ac
000000000012889c	mov	x19, x0
00000000001288a0	b	0x1288f4
00000000001288a4	b	0x1288ac
00000000001288a8	b	0x1288ac
00000000001288ac	mov	x19, x0
00000000001288b0	ldr	x1, [sp, #0x18]
00000000001288b4	add	x0, sp, #0x10
00000000001288b8	bl	__ZNSt3__16__treeIdNS_4lessIdEENS_9allocatorIdEEE7destroyEPNS_11__tree_nodeIdPvEE
00000000001288bc	ldr	x0, [sp, #0x28]
00000000001288c0	cbz	x0, 0x1288dc
00000000001288c4	str	x0, [sp, #0x30]
00000000001288c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001288cc	b	0x1288dc
00000000001288d0	b	0x1288d8
00000000001288d4	b	0x1288d8
00000000001288d8	mov	x19, x0
00000000001288dc	ldr	x1, [sp, #0x50]
00000000001288e0	add	x0, sp, #0x48
00000000001288e4	bl	__ZNSt3__16__treeINS_4pairIddEENS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001288e8	ldr	x1, [sp, #0x68]
00000000001288ec	add	x0, sp, #0x60
00000000001288f0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001288f4	ldur	x1, [x29, #-0x50]
00000000001288f8	sub	x0, x29, #0x58
00000000001288fc	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000128900	mov	x0, x19
0000000000128904	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `RxnRow::HasOverLappedArrow(std::__1::vector<RxnArrowCell*, std::__1::allocator<RxnArrowCell*>> const&, std::__1::vector<CDArrow*, std::__1::allocator<CDArrow*>>&)`

- **符号原名**：`__ZN6RxnRow18HasOverLappedArrowERKNSt3__16vectorIP12RxnArrowCellNS0_9allocatorIS3_EEEERNS1_IP7CDArrowNS4_ISA_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：167 行

```asm
0000000000127b5c	sub	sp, sp, #0xd0
0000000000127b60	stp	d11, d10, [sp, #0x50]
0000000000127b64	stp	d9, d8, [sp, #0x60]
0000000000127b68	stp	x28, x27, [sp, #0x70]
0000000000127b6c	stp	x26, x25, [sp, #0x80]
0000000000127b70	stp	x24, x23, [sp, #0x90]
0000000000127b74	stp	x22, x21, [sp, #0xa0]
0000000000127b78	stp	x20, x19, [sp, #0xb0]
0000000000127b7c	stp	x29, x30, [sp, #0xc0]
0000000000127b80	add	x29, sp, #0xc0
0000000000127b84	ldp	x25, x8, [x1]
0000000000127b88	cmp	x25, x8
0000000000127b8c	b.eq	0x127dbc
0000000000127b90	mov	x19, x2
0000000000127b94	mov	x20, x1
0000000000127b98	mov	x21, x0
0000000000127b9c	add	x22, x2, #0x10
0000000000127ba0	add	x23, x0, #0xd0
0000000000127ba4	adrp	x8, 1124 ; 0x58b000
0000000000127ba8	ldr	d8, [x8, #0xd50]
0000000000127bac	mov	x27, #0x1fffffffffffffff
0000000000127bb0	adrp	x24, 1363 ; 0x67a000
0000000000127bb4	ldr	x24, [x24, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000127bb8	ldr	d9, [x21, #0x20]
0000000000127bbc	ldr	d10, [x21, #0x30]
0000000000127bc0	ldr	x8, [x25]
0000000000127bc4	ldr	x0, [x8, #0x28]
0000000000127bc8	add	x8, sp, #0x30
0000000000127bcc	bl	__ZNK7CDArrow11GetMidPointEv
0000000000127bd0	fcmp	d10, d9
0000000000127bd4	fcsel	d0, d10, d9, mi
0000000000127bd8	fcmp	d9, d10
0000000000127bdc	fcsel	d1, d10, d9, mi
0000000000127be0	fsub	d2, d1, d0
0000000000127be4	fmul	d2, d2, d8
0000000000127be8	fadd	d1, d1, d2
0000000000127bec	ldr	d3, [sp, #0x38]
0000000000127bf0	fsub	d0, d0, d2
0000000000127bf4	fcmp	d3, d1
0000000000127bf8	fccmp	d3, d0, #0x4, mi
0000000000127bfc	b.le	0x127cd0
0000000000127c00	ldr	x28, [x25]
0000000000127c04	ldp	x8, x9, [x19, #0x8]
0000000000127c08	cmp	x8, x9
0000000000127c0c	b.eq	0x127c20
0000000000127c10	ldr	x9, [x28, #0x28]
0000000000127c14	str	x9, [x8], #0x8
0000000000127c18	str	x8, [x19, #0x8]
0000000000127c1c	b	0x127cac
0000000000127c20	ldr	x9, [x19]
0000000000127c24	sub	x8, x8, x9
0000000000127c28	asr	x26, x8, #3
0000000000127c2c	add	x9, x26, #0x1
0000000000127c30	lsr	x10, x9, #61
0000000000127c34	cbnz	x10, 0x127df0
0000000000127c38	asr	x10, x8, #2
0000000000127c3c	cmp	x10, x9
0000000000127c40	csel	x9, x10, x9, hi
0000000000127c44	mov	x10, #0x7ffffffffffffff8
0000000000127c48	cmp	x8, x10
0000000000127c4c	csel	x1, x9, x27, lo
0000000000127c50	cbz	x1, 0x127c60
0000000000127c54	mov	x0, x22
0000000000127c58	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP7CDArrowEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000127c5c	b	0x127c64
0000000000127c60	mov	x0, #0x0
0000000000127c64	add	x9, x0, x26, lsl #3
0000000000127c68	ldr	x8, [x28, #0x28]
0000000000127c6c	mov	x10, x9
0000000000127c70	str	x8, [x10], #0x8
0000000000127c74	ldp	x11, x8, [x19]
0000000000127c78	cmp	x8, x11
0000000000127c7c	b.eq	0x127c94
0000000000127c80	ldr	x12, [x8, #-0x8]!
0000000000127c84	str	x12, [x9, #-0x8]!
0000000000127c88	cmp	x8, x11
0000000000127c8c	b.ne	0x127c80
0000000000127c90	ldr	x8, [x19]
0000000000127c94	add	x11, x0, x1, lsl #3
0000000000127c98	stp	x9, x10, [x19]
0000000000127c9c	str	x11, [x19, #0x10]
0000000000127ca0	cbz	x8, 0x127cac
0000000000127ca4	mov	x0, x8
0000000000127ca8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000127cac	ldr	x26, [x25]
0000000000127cb0	add	x1, x26, #0x28
0000000000127cb4	str	x1, [sp, #0x30]
0000000000127cb8	add	x3, sp, #0x30
0000000000127cbc	mov	x4, sp
0000000000127cc0	mov	x0, x23
0000000000127cc4	mov	x2, x24
0000000000127cc8	bl	__ZNSt3__16__treeINS_12__value_typeIP7CDArrowP12RxnArrowCellEENS_19__map_value_compareIS3_S6_NS_4lessIS3_EELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
0000000000127ccc	str	x26, [x0, #0x28]
0000000000127cd0	add	x25, x25, #0x8
0000000000127cd4	ldr	x8, [x20, #0x8]
0000000000127cd8	cmp	x25, x8
0000000000127cdc	b.ne	0x127bb8
0000000000127ce0	ldp	x0, x1, [x19]
0000000000127ce4	cmp	x0, x1
0000000000127ce8	b.eq	0x127dbc
0000000000127cec	sub	x8, x1, x0
0000000000127cf0	cmp	x8, #0x8
0000000000127cf4	b.eq	0x127dbc
0000000000127cf8	asr	x8, x8, #3
0000000000127cfc	adrp	x9, 1 ; 0x128000
0000000000127d00	add	x9, x9, #0x908
0000000000127d04	str	x9, [sp, #0x30]
0000000000127d08	clz	x8, x8
0000000000127d0c	mov	w9, #0x7e
0000000000127d10	sub	x3, x9, x8, lsl #1
0000000000127d14	add	x2, sp, #0x30
0000000000127d18	mov	w4, #0x1
0000000000127d1c	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERPFbP7CDArrowS3_EPS3_Lb0EEEvT1_S8_T0_NS_15iterator_traitsIS8_E15difference_typeEb
0000000000127d20	ldr	x20, [x19]
0000000000127d24	ldr	x0, [x20], #0x8
0000000000127d28	ldr	x8, [x0]
0000000000127d2c	ldr	x9, [x8, #0x1d0]
0000000000127d30	add	x22, sp, #0x30
0000000000127d34	add	x8, sp, #0x30
0000000000127d38	blr	x9
0000000000127d3c	ldr	x8, [x19, #0x8]
0000000000127d40	cmp	x20, x8
0000000000127d44	b.eq	0x127dbc
0000000000127d48	mov	x8, sp
0000000000127d4c	add	x21, x8, #0x10
0000000000127d50	add	x22, x22, #0x10
0000000000127d54	ldr	x0, [x20]
0000000000127d58	ldr	x8, [x0]
0000000000127d5c	ldr	x9, [x8, #0x1d0]
0000000000127d60	mov	x8, sp
0000000000127d64	blr	x9
0000000000127d68	ldp	d0, d1, [sp]
0000000000127d6c	ldr	q2, [x21]
0000000000127d70	str	q2, [sp, #0x20]
0000000000127d74	ldr	d2, [sp, #0x38]
0000000000127d78	ldr	d3, [sp, #0x48]
0000000000127d7c	fcmp	d2, d3
0000000000127d80	b.pl	0x127d94
0000000000127d84	fcmp	d1, d2
0000000000127d88	fccmp	d1, d3, #0x2, ge
0000000000127d8c	b.hi	0x127da0
0000000000127d90	b	0x127de8
0000000000127d94	fcmp	d1, d3
0000000000127d98	fccmp	d1, d2, #0x2, ge
0000000000127d9c	b.ls	0x127de8
0000000000127da0	stp	d0, d1, [sp, #0x30]
0000000000127da4	ldr	q0, [sp, #0x20]
0000000000127da8	str	q0, [x22]
0000000000127dac	add	x20, x20, #0x8
0000000000127db0	ldr	x8, [x19, #0x8]
0000000000127db4	cmp	x20, x8
0000000000127db8	b.ne	0x127d54
0000000000127dbc	mov	w0, #0x0
0000000000127dc0	ldp	x29, x30, [sp, #0xc0]
0000000000127dc4	ldp	x20, x19, [sp, #0xb0]
0000000000127dc8	ldp	x22, x21, [sp, #0xa0]
0000000000127dcc	ldp	x24, x23, [sp, #0x90]
0000000000127dd0	ldp	x26, x25, [sp, #0x80]
0000000000127dd4	ldp	x28, x27, [sp, #0x70]
0000000000127dd8	ldp	d9, d8, [sp, #0x60]
0000000000127ddc	ldp	d11, d10, [sp, #0x50]
0000000000127de0	add	sp, sp, #0xd0
0000000000127de4	ret
0000000000127de8	mov	w0, #0x1
0000000000127dec	b	0x127dc0
0000000000127df0	mov	x0, x19
0000000000127df4	bl	__ZNKSt3__16vectorIP7CDArrowNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
```

### `RxnRow::HasOverLappedArrow(CDObjectSet<CDArrow> const&, std::__1::vector<CDArrow*, std::__1::allocator<CDArrow*>>&)`

- **符号原名**：`__ZN6RxnRow18HasOverLappedArrowERK11CDObjectSetI7CDArrowERNSt3__16vectorIPS1_NS5_9allocatorIS7_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：163 行

```asm
0000000000129b78	sub	sp, sp, #0xc0
0000000000129b7c	stp	d11, d10, [sp, #0x50]
0000000000129b80	stp	d9, d8, [sp, #0x60]
0000000000129b84	stp	x26, x25, [sp, #0x70]
0000000000129b88	stp	x24, x23, [sp, #0x80]
0000000000129b8c	stp	x22, x21, [sp, #0x90]
0000000000129b90	stp	x20, x19, [sp, #0xa0]
0000000000129b94	stp	x29, x30, [sp, #0xb0]
0000000000129b98	add	x29, sp, #0xb0
0000000000129b9c	ldr	x8, [x1, #0x10]
0000000000129ba0	cbz	x8, 0x129dcc
0000000000129ba4	mov	x19, x2
0000000000129ba8	mov	x20, x1
0000000000129bac	ldr	x25, [x20], #0x8
0000000000129bb0	cmp	x25, x20
0000000000129bb4	b.eq	0x129cf0
0000000000129bb8	mov	x21, x0
0000000000129bbc	add	x22, x19, #0x10
0000000000129bc0	adrp	x8, 1122 ; 0x58b000
0000000000129bc4	ldr	d8, [x8, #0xd50]
0000000000129bc8	mov	x23, #0x7ffffffffffffff8
0000000000129bcc	mov	x24, #0x1fffffffffffffff
0000000000129bd0	ldr	d9, [x21, #0x20]
0000000000129bd4	ldr	d10, [x21, #0x30]
0000000000129bd8	ldr	x0, [x25, #0x20]
0000000000129bdc	add	x8, sp, #0x30
0000000000129be0	bl	__ZNK7CDArrow11GetMidPointEv
0000000000129be4	fcmp	d10, d9
0000000000129be8	fcsel	d0, d10, d9, mi
0000000000129bec	fcmp	d9, d10
0000000000129bf0	fcsel	d1, d10, d9, mi
0000000000129bf4	fsub	d2, d1, d0
0000000000129bf8	fmul	d2, d2, d8
0000000000129bfc	fadd	d1, d1, d2
0000000000129c00	ldr	d3, [sp, #0x38]
0000000000129c04	fsub	d0, d0, d2
0000000000129c08	fcmp	d3, d1
0000000000129c0c	fccmp	d3, d0, #0x4, mi
0000000000129c10	b.le	0x129cb8
0000000000129c14	ldp	x8, x9, [x19, #0x8]
0000000000129c18	cmp	x8, x9
0000000000129c1c	b.eq	0x129c30
0000000000129c20	ldr	x9, [x25, #0x20]
0000000000129c24	str	x9, [x8], #0x8
0000000000129c28	str	x8, [x19, #0x8]
0000000000129c2c	b	0x129cb8
0000000000129c30	ldr	x9, [x19]
0000000000129c34	sub	x8, x8, x9
0000000000129c38	asr	x26, x8, #3
0000000000129c3c	add	x9, x26, #0x1
0000000000129c40	lsr	x10, x9, #61
0000000000129c44	cbnz	x10, 0x129dfc
0000000000129c48	asr	x10, x8, #2
0000000000129c4c	cmp	x10, x9
0000000000129c50	csel	x9, x10, x9, hi
0000000000129c54	cmp	x8, x23
0000000000129c58	csel	x1, x9, x24, lo
0000000000129c5c	cbz	x1, 0x129c6c
0000000000129c60	mov	x0, x22
0000000000129c64	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP7CDArrowEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000129c68	b	0x129c70
0000000000129c6c	mov	x0, #0x0
0000000000129c70	add	x9, x0, x26, lsl #3
0000000000129c74	ldr	x8, [x25, #0x20]
0000000000129c78	mov	x10, x9
0000000000129c7c	str	x8, [x10], #0x8
0000000000129c80	ldp	x11, x8, [x19]
0000000000129c84	cmp	x8, x11
0000000000129c88	b.eq	0x129ca0
0000000000129c8c	ldr	x12, [x8, #-0x8]!
0000000000129c90	str	x12, [x9, #-0x8]!
0000000000129c94	cmp	x8, x11
0000000000129c98	b.ne	0x129c8c
0000000000129c9c	ldr	x8, [x19]
0000000000129ca0	add	x11, x0, x1, lsl #3
0000000000129ca4	stp	x9, x10, [x19]
0000000000129ca8	str	x11, [x19, #0x10]
0000000000129cac	cbz	x8, 0x129cb8
0000000000129cb0	mov	x0, x8
0000000000129cb4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000129cb8	ldr	x9, [x25, #0x8]
0000000000129cbc	cbz	x9, 0x129cd0
0000000000129cc0	mov	x8, x9
0000000000129cc4	ldr	x9, [x9]
0000000000129cc8	cbnz	x9, 0x129cc0
0000000000129ccc	b	0x129ce4
0000000000129cd0	ldr	x8, [x25, #0x10]
0000000000129cd4	ldr	x9, [x8]
0000000000129cd8	cmp	x9, x25
0000000000129cdc	mov	x25, x8
0000000000129ce0	b.ne	0x129cd0
0000000000129ce4	mov	x25, x8
0000000000129ce8	cmp	x8, x20
0000000000129cec	b.ne	0x129bd0
0000000000129cf0	ldp	x0, x1, [x19]
0000000000129cf4	cmp	x0, x1
0000000000129cf8	b.eq	0x129dcc
0000000000129cfc	sub	x8, x1, x0
0000000000129d00	cmp	x8, #0x8
0000000000129d04	b.eq	0x129dcc
0000000000129d08	asr	x8, x8, #3
0000000000129d0c	adrp	x9, -1 ; 0x128000
0000000000129d10	add	x9, x9, #0x908
0000000000129d14	str	x9, [sp, #0x30]
0000000000129d18	clz	x8, x8
0000000000129d1c	mov	w9, #0x7e
0000000000129d20	sub	x3, x9, x8, lsl #1
0000000000129d24	add	x2, sp, #0x30
0000000000129d28	mov	w4, #0x1
0000000000129d2c	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERPFbP7CDArrowS3_EPS3_Lb0EEEvT1_S8_T0_NS_15iterator_traitsIS8_E15difference_typeEb
0000000000129d30	ldr	x20, [x19]
0000000000129d34	ldr	x0, [x20]
0000000000129d38	ldr	x8, [x0]
0000000000129d3c	ldr	x9, [x8, #0x1d0]
0000000000129d40	add	x22, sp, #0x30
0000000000129d44	add	x8, sp, #0x30
0000000000129d48	blr	x9
0000000000129d4c	ldr	x8, [x19, #0x8]
0000000000129d50	cmp	x20, x8
0000000000129d54	b.eq	0x129dcc
0000000000129d58	mov	x8, sp
0000000000129d5c	add	x21, x8, #0x10
0000000000129d60	add	x22, x22, #0x10
0000000000129d64	ldr	x0, [x20]
0000000000129d68	ldr	x8, [x0]
0000000000129d6c	ldr	x9, [x8, #0x1d0]
0000000000129d70	mov	x8, sp
0000000000129d74	blr	x9
0000000000129d78	ldp	d0, d1, [sp]
0000000000129d7c	ldr	q2, [x21]
0000000000129d80	str	q2, [sp, #0x20]
0000000000129d84	ldr	d2, [sp, #0x38]
0000000000129d88	ldr	d3, [sp, #0x48]
0000000000129d8c	fcmp	d2, d3
0000000000129d90	b.pl	0x129da4
0000000000129d94	fcmp	d1, d2
0000000000129d98	fccmp	d1, d3, #0x2, ge
0000000000129d9c	b.hi	0x129db0
0000000000129da0	b	0x129df4
0000000000129da4	fcmp	d1, d3
0000000000129da8	fccmp	d1, d2, #0x2, ge
0000000000129dac	b.ls	0x129df4
0000000000129db0	stp	d0, d1, [sp, #0x30]
0000000000129db4	ldr	q0, [sp, #0x20]
0000000000129db8	str	q0, [x22]
0000000000129dbc	add	x20, x20, #0x8
0000000000129dc0	ldr	x8, [x19, #0x8]
0000000000129dc4	cmp	x20, x8
0000000000129dc8	b.ne	0x129d64
0000000000129dcc	mov	w0, #0x0
0000000000129dd0	ldp	x29, x30, [sp, #0xb0]
0000000000129dd4	ldp	x20, x19, [sp, #0xa0]
0000000000129dd8	ldp	x22, x21, [sp, #0x90]
0000000000129ddc	ldp	x24, x23, [sp, #0x80]
0000000000129de0	ldp	x26, x25, [sp, #0x70]
0000000000129de4	ldp	d9, d8, [sp, #0x60]
0000000000129de8	ldp	d11, d10, [sp, #0x50]
0000000000129dec	add	sp, sp, #0xc0
0000000000129df0	ret
0000000000129df4	mov	w0, #0x1
0000000000129df8	b	0x129dd0
0000000000129dfc	mov	x0, x19
0000000000129e00	bl	__ZNKSt3__16vectorIP7CDArrowNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
```

### `RxnRow::FindAllObjConnectedByPlusHorizontal(CDObject*, std::__1::vector<RxnPlusCell*, std::__1::allocator<RxnPlusCell*>> const&, CDObjectSet<CDObject>&)`

- **符号原名**：`__ZN6RxnRow35FindAllObjConnectedByPlusHorizontalEP8CDObjectRKNSt3__16vectorIP11RxnPlusCellNS2_9allocatorIS5_EEEER11CDObjectSetIS0_E`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：99 行

```asm
00000000001295b8	sub	sp, sp, #0x70
00000000001295bc	stp	x28, x27, [sp, #0x10]
00000000001295c0	stp	x26, x25, [sp, #0x20]
00000000001295c4	stp	x24, x23, [sp, #0x30]
00000000001295c8	stp	x22, x21, [sp, #0x40]
00000000001295cc	stp	x20, x19, [sp, #0x50]
00000000001295d0	stp	x29, x30, [sp, #0x60]
00000000001295d4	add	x29, sp, #0x60
00000000001295d8	mov	x19, x3
00000000001295dc	mov	x20, x2
00000000001295e0	mov	x21, x1
00000000001295e4	mov	x22, x0
00000000001295e8	str	x1, [sp, #0x8]
00000000001295ec	add	x1, sp, #0x8
00000000001295f0	add	x2, sp, #0x8
00000000001295f4	mov	x0, x3
00000000001295f8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000001295fc	ldp	x25, x8, [x20]
0000000000129600	cmp	x25, x8
0000000000129604	b.eq	0x129724
0000000000129608	add	x23, x22, #0x40
000000000012960c	add	x26, x22, #0x48
0000000000129610	add	x27, x19, #0x8
0000000000129614	ldr	x8, [x25]
0000000000129618	ldr	x8, [x8, #0x30]
000000000012961c	str	x8, [sp, #0x8]
0000000000129620	cbz	x8, 0x12963c
0000000000129624	add	x1, sp, #0x8
0000000000129628	mov	x0, x23
000000000012962c	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
0000000000129630	cmp	x26, x0
0000000000129634	cset	w24, ne
0000000000129638	b	0x129640
000000000012963c	mov	w24, #0x0
0000000000129640	ldr	x8, [x25]
0000000000129644	ldr	x8, [x8, #0x38]
0000000000129648	str	x8, [sp, #0x8]
000000000012964c	cbz	x8, 0x129714
0000000000129650	add	x1, sp, #0x8
0000000000129654	mov	x0, x23
0000000000129658	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000012965c	cbz	w24, 0x129714
0000000000129660	cmp	x26, x0
0000000000129664	b.eq	0x129714
0000000000129668	ldr	x8, [x25]
000000000012966c	ldr	x9, [x8, #0x30]
0000000000129670	cmp	x9, x21
0000000000129674	b.eq	0x129680
0000000000129678	mov	x24, #0x0
000000000012967c	b	0x1296b4
0000000000129680	ldr	x8, [x8, #0x38]
0000000000129684	str	x8, [sp, #0x8]
0000000000129688	cbz	x8, 0x1296ac
000000000012968c	add	x1, sp, #0x8
0000000000129690	mov	x0, x19
0000000000129694	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
0000000000129698	cmp	x27, x0
000000000012969c	b.eq	0x1296ac
00000000001296a0	mov	x24, #0x0
00000000001296a4	ldr	x8, [x25]
00000000001296a8	b	0x1296b4
00000000001296ac	ldr	x8, [x25]
00000000001296b0	ldr	x24, [x8, #0x38]
00000000001296b4	ldr	x9, [x8, #0x38]
00000000001296b8	cmp	x9, x21
00000000001296bc	b.ne	0x1296e8
00000000001296c0	ldr	x8, [x8, #0x30]
00000000001296c4	str	x8, [sp, #0x8]
00000000001296c8	cbz	x8, 0x1296e0
00000000001296cc	add	x1, sp, #0x8
00000000001296d0	mov	x0, x19
00000000001296d4	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000001296d8	cmp	x27, x0
00000000001296dc	b.ne	0x1296e8
00000000001296e0	ldr	x8, [x25]
00000000001296e4	ldr	x24, [x8, #0x30]
00000000001296e8	cbz	x24, 0x129714
00000000001296ec	str	x24, [sp, #0x8]
00000000001296f0	add	x1, sp, #0x8
00000000001296f4	add	x2, sp, #0x8
00000000001296f8	mov	x0, x19
00000000001296fc	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000129700	mov	x0, x22
0000000000129704	mov	x1, x24
0000000000129708	mov	x2, x20
000000000012970c	mov	x3, x19
0000000000129710	bl	__ZN6RxnRow35FindAllObjConnectedByPlusHorizontalEP8CDObjectRKNSt3__16vectorIP11RxnPlusCellNS2_9allocatorIS5_EEEER11CDObjectSetIS0_E
0000000000129714	add	x25, x25, #0x8
0000000000129718	ldr	x8, [x20, #0x8]
000000000012971c	cmp	x25, x8
0000000000129720	b.ne	0x129614
0000000000129724	ldp	x29, x30, [sp, #0x60]
0000000000129728	ldp	x20, x19, [sp, #0x50]
000000000012972c	ldp	x22, x21, [sp, #0x40]
0000000000129730	ldp	x24, x23, [sp, #0x30]
0000000000129734	ldp	x26, x25, [sp, #0x20]
0000000000129738	ldp	x28, x27, [sp, #0x10]
000000000012973c	add	sp, sp, #0x70
0000000000129740	ret
```

### `RxnRow::GetOverLappedArrow(CDArrow*, std::__1::vector<CDArrow*, std::__1::allocator<CDArrow*>> const&, CDObjectSet<CDArrow>&)`

- **符号原名**：`__ZN6RxnRow18GetOverLappedArrowEP7CDArrowRKNSt3__16vectorIS1_NS2_9allocatorIS1_EEEER11CDObjectSetIS0_E`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：65 行

```asm
0000000000128988	sub	sp, sp, #0x70
000000000012898c	stp	x22, x21, [sp, #0x40]
0000000000128990	stp	x20, x19, [sp, #0x50]
0000000000128994	stp	x29, x30, [sp, #0x60]
0000000000128998	add	x29, sp, #0x60
000000000012899c	mov	x19, x3
00000000001289a0	mov	x21, x2
00000000001289a4	mov	x20, x1
00000000001289a8	ldr	x8, [x1]
00000000001289ac	ldr	x9, [x8, #0x1d0]
00000000001289b0	add	x8, sp, #0x20
00000000001289b4	mov	x0, x1
00000000001289b8	blr	x9
00000000001289bc	ldr	x22, [x21]
00000000001289c0	ldr	x8, [x21, #0x8]
00000000001289c4	cmp	x22, x8
00000000001289c8	b.eq	0x128a60
00000000001289cc	ldr	x0, [x22]
00000000001289d0	cmp	x0, x20
00000000001289d4	b.eq	0x128a48
00000000001289d8	ldr	x8, [x0]
00000000001289dc	ldr	x9, [x8, #0x1d0]
00000000001289e0	mov	x8, sp
00000000001289e4	blr	x9
00000000001289e8	ldr	d0, [sp, #0x8]
00000000001289ec	ldr	d1, [sp, #0x18]
00000000001289f0	ldr	d2, [sp, #0x28]
00000000001289f4	ldr	d3, [sp, #0x38]
00000000001289f8	fcmp	d2, d3
00000000001289fc	b.pl	0x128a10
0000000000128a00	fcmp	d0, d2
0000000000128a04	fccmp	d0, d3, #0x2, ge
0000000000128a08	b.hi	0x128a1c
0000000000128a0c	b	0x128a30
0000000000128a10	fcmp	d0, d3
0000000000128a14	fccmp	d0, d2, #0x2, ge
0000000000128a18	b.ls	0x128a30
0000000000128a1c	fcmp	d0, d1
0000000000128a20	b.pl	0x128a50
0000000000128a24	fcmp	d2, d0
0000000000128a28	fccmp	d2, d1, #0x2, ge
0000000000128a2c	b.hi	0x128a48
0000000000128a30	ldr	x8, [x22]
0000000000128a34	str	x8, [sp]
0000000000128a38	mov	x1, sp
0000000000128a3c	mov	x2, sp
0000000000128a40	mov	x0, x19
0000000000128a44	bl	__ZNSt3__16__treeIP7CDArrow16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000128a48	add	x22, x22, #0x8
0000000000128a4c	b	0x1289c0
0000000000128a50	fcmp	d2, d1
0000000000128a54	fccmp	d2, d0, #0x2, ge
0000000000128a58	b.ls	0x128a30
0000000000128a5c	b	0x128a48
0000000000128a60	str	x20, [sp]
0000000000128a64	mov	x1, sp
0000000000128a68	mov	x2, sp
0000000000128a6c	mov	x0, x19
0000000000128a70	bl	__ZNSt3__16__treeIP7CDArrow16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000128a74	ldr	w0, [x19, #0x10]
0000000000128a78	ldp	x29, x30, [sp, #0x60]
0000000000128a7c	ldp	x20, x19, [sp, #0x50]
0000000000128a80	ldp	x22, x21, [sp, #0x40]
0000000000128a84	add	sp, sp, #0x70
0000000000128a88	ret
```

### `RxnRow::IsRightOfAllObjArrowInRow(cs::RectTemplate<double> const&)`

- **符号原名**：`__ZN6RxnRow25IsRightOfAllObjArrowInRowERKN2cs12RectTemplateIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：58 行

```asm
00000000001268f0	sub	sp, sp, #0x50
00000000001268f4	stp	x22, x21, [sp, #0x20]
00000000001268f8	stp	x20, x19, [sp, #0x30]
00000000001268fc	stp	x29, x30, [sp, #0x40]
0000000000126900	add	x29, sp, #0x40
0000000000126904	mov	x19, x1
0000000000126908	mov	x20, x0
000000000012690c	ldr	x22, [x0, #0x40]
0000000000126910	add	x21, x0, #0x48
0000000000126914	cmp	x22, x21
0000000000126918	b.eq	0x126978
000000000012691c	ldr	x0, [x22, #0x20]
0000000000126920	ldr	x8, [x0]
0000000000126924	ldr	x9, [x8, #0x1d0]
0000000000126928	mov	x8, sp
000000000012692c	blr	x9
0000000000126930	ldr	d0, [sp, #0x18]
0000000000126934	ldr	d1, [x19, #0x18]
0000000000126938	fcmp	d0, d1
000000000012693c	b.gt	0x1269c0
0000000000126940	ldr	x9, [x22, #0x8]
0000000000126944	cbz	x9, 0x126958
0000000000126948	mov	x8, x9
000000000012694c	ldr	x9, [x9]
0000000000126950	cbnz	x9, 0x126948
0000000000126954	b	0x12696c
0000000000126958	ldr	x8, [x22, #0x10]
000000000012695c	ldr	x9, [x8]
0000000000126960	cmp	x9, x22
0000000000126964	mov	x22, x8
0000000000126968	b.ne	0x126958
000000000012696c	mov	x22, x8
0000000000126970	cmp	x8, x21
0000000000126974	b.ne	0x12691c
0000000000126978	ldr	x21, [x20, #0x58]
000000000012697c	ldr	x8, [x20, #0x60]
0000000000126980	cmp	x21, x8
0000000000126984	b.eq	0x1269b8
0000000000126988	ldr	x8, [x21]
000000000012698c	ldr	x0, [x8, #0x28]
0000000000126990	bl	__ZN12_GLOBAL__N_118FindArrowDirectionEPK7CDArrow
0000000000126994	cmp	w0, #0x1
0000000000126998	b.ne	0x1269b0
000000000012699c	ldr	x8, [x21]
00000000001269a0	ldr	d0, [x8, #0x20]
00000000001269a4	ldr	d1, [x19, #0x18]
00000000001269a8	fcmp	d0, d1
00000000001269ac	b.gt	0x1269c0
00000000001269b0	add	x21, x21, #0x8
00000000001269b4	b	0x12697c
00000000001269b8	mov	w0, #0x1
00000000001269bc	b	0x1269c4
00000000001269c0	mov	w0, #0x0
00000000001269c4	ldp	x29, x30, [sp, #0x40]
00000000001269c8	ldp	x20, x19, [sp, #0x30]
00000000001269cc	ldp	x22, x21, [sp, #0x20]
00000000001269d0	add	sp, sp, #0x50
00000000001269d4	ret
```

### `RxnRow::IsLeftOfAllObjArrowInRow(cs::RectTemplate<double> const&)`

- **符号原名**：`__ZN6RxnRow24IsLeftOfAllObjArrowInRowERKN2cs12RectTemplateIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：58 行

```asm
00000000001269d8	sub	sp, sp, #0x50
00000000001269dc	stp	x22, x21, [sp, #0x20]
00000000001269e0	stp	x20, x19, [sp, #0x30]
00000000001269e4	stp	x29, x30, [sp, #0x40]
00000000001269e8	add	x29, sp, #0x40
00000000001269ec	mov	x19, x1
00000000001269f0	mov	x20, x0
00000000001269f4	ldr	x22, [x0, #0x40]
00000000001269f8	add	x21, x0, #0x48
00000000001269fc	cmp	x22, x21
0000000000126a00	b.eq	0x126a60
0000000000126a04	ldr	x0, [x22, #0x20]
0000000000126a08	ldr	x8, [x0]
0000000000126a0c	ldr	x9, [x8, #0x1d0]
0000000000126a10	mov	x8, sp
0000000000126a14	blr	x9
0000000000126a18	ldr	d0, [sp, #0x8]
0000000000126a1c	ldr	d1, [x19, #0x8]
0000000000126a20	fcmp	d0, d1
0000000000126a24	b.mi	0x126aa8
0000000000126a28	ldr	x9, [x22, #0x8]
0000000000126a2c	cbz	x9, 0x126a40
0000000000126a30	mov	x8, x9
0000000000126a34	ldr	x9, [x9]
0000000000126a38	cbnz	x9, 0x126a30
0000000000126a3c	b	0x126a54
0000000000126a40	ldr	x8, [x22, #0x10]
0000000000126a44	ldr	x9, [x8]
0000000000126a48	cmp	x9, x22
0000000000126a4c	mov	x22, x8
0000000000126a50	b.ne	0x126a40
0000000000126a54	mov	x22, x8
0000000000126a58	cmp	x8, x21
0000000000126a5c	b.ne	0x126a04
0000000000126a60	ldr	x21, [x20, #0x58]
0000000000126a64	ldr	x8, [x20, #0x60]
0000000000126a68	cmp	x21, x8
0000000000126a6c	b.eq	0x126aa0
0000000000126a70	ldr	x8, [x21]
0000000000126a74	ldr	x0, [x8, #0x28]
0000000000126a78	bl	__ZN12_GLOBAL__N_118FindArrowDirectionEPK7CDArrow
0000000000126a7c	cmp	w0, #0x1
0000000000126a80	b.ne	0x126a98
0000000000126a84	ldr	x8, [x21]
0000000000126a88	ldr	d0, [x8, #0x10]
0000000000126a8c	ldr	d1, [x19, #0x8]
0000000000126a90	fcmp	d0, d1
0000000000126a94	b.mi	0x126aa8
0000000000126a98	add	x21, x21, #0x8
0000000000126a9c	b	0x126a64
0000000000126aa0	mov	w0, #0x1
0000000000126aa4	b	0x126aac
0000000000126aa8	mov	w0, #0x0
0000000000126aac	ldp	x29, x30, [sp, #0x40]
0000000000126ab0	ldp	x20, x19, [sp, #0x30]
0000000000126ab4	ldp	x22, x21, [sp, #0x20]
0000000000126ab8	add	sp, sp, #0x50
0000000000126abc	ret
```

### `RxnRow::FindArrowToAssign(CDObject const*, CDObjectSet<CDArrow> const&)`

- **符号原名**：`__ZN6RxnRow17FindArrowToAssignEPK8CDObjectRK11CDObjectSetI7CDArrowE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：58 行

```asm
000000000012947c	sub	sp, sp, #0x60
0000000000129480	stp	d9, d8, [sp, #0x20]
0000000000129484	stp	x22, x21, [sp, #0x30]
0000000000129488	stp	x20, x19, [sp, #0x40]
000000000012948c	stp	x29, x30, [sp, #0x50]
0000000000129490	add	x29, sp, #0x50
0000000000129494	mov	x19, x2
0000000000129498	mov	x0, x1
000000000012949c	ldr	x8, [x1]
00000000001294a0	ldr	x9, [x8, #0x1d0]
00000000001294a4	mov	x8, sp
00000000001294a8	blr	x9
00000000001294ac	ldr	x21, [x19], #0x8
00000000001294b0	cmp	x21, x19
00000000001294b4	b.eq	0x129544
00000000001294b8	mov	x20, #0x0
00000000001294bc	ldr	d0, [sp]
00000000001294c0	ldr	d1, [sp, #0x10]
00000000001294c4	fadd	d0, d0, d1
00000000001294c8	fmov	d1, #0.50000000
00000000001294cc	fmul	d8, d0, d1
00000000001294d0	cbz	x20, 0x1294f0
00000000001294d4	ldr	x0, [x21, #0x20]
00000000001294d8	mov	x8, sp
00000000001294dc	bl	__ZNK7CDArrow11GetMidPointEv
00000000001294e0	ldr	d0, [sp, #0x8]
00000000001294e4	fabd	d0, d8, d0
00000000001294e8	fcmp	d9, d0
00000000001294ec	b.le	0x129508
00000000001294f0	ldr	x0, [x21, #0x20]
00000000001294f4	mov	x8, sp
00000000001294f8	bl	__ZNK7CDArrow11GetMidPointEv
00000000001294fc	ldr	d0, [sp, #0x8]
0000000000129500	fabd	d9, d8, d0
0000000000129504	ldr	x20, [x21, #0x20]
0000000000129508	ldr	x9, [x21, #0x8]
000000000012950c	cbz	x9, 0x129520
0000000000129510	mov	x8, x9
0000000000129514	ldr	x9, [x9]
0000000000129518	cbnz	x9, 0x129510
000000000012951c	b	0x129534
0000000000129520	ldr	x8, [x21, #0x10]
0000000000129524	ldr	x9, [x8]
0000000000129528	cmp	x9, x21
000000000012952c	mov	x21, x8
0000000000129530	b.ne	0x129520
0000000000129534	mov	x21, x8
0000000000129538	cmp	x8, x19
000000000012953c	b.ne	0x1294d0
0000000000129540	b	0x129548
0000000000129544	mov	x20, #0x0
0000000000129548	mov	x0, x20
000000000012954c	ldp	x29, x30, [sp, #0x50]
0000000000129550	ldp	x20, x19, [sp, #0x40]
0000000000129554	ldp	x22, x21, [sp, #0x30]
0000000000129558	ldp	d9, d8, [sp, #0x20]
000000000012955c	add	sp, sp, #0x60
0000000000129560	ret
```

### `RxnRow::AddArrowBeginThisRow(RxnArrowCell*)`

- **符号原名**：`__ZN6RxnRow20AddArrowBeginThisRowEP12RxnArrowCell`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：55 行

```asm
00000000001232a0	stp	x22, x21, [sp, #-0x30]!
00000000001232a4	stp	x20, x19, [sp, #0x10]
00000000001232a8	stp	x29, x30, [sp, #0x20]
00000000001232ac	add	x29, sp, #0x20
00000000001232b0	mov	x21, x1
00000000001232b4	mov	x19, x0
00000000001232b8	ldr	x9, [x0, #0x68]!
00000000001232bc	ldur	x8, [x0, #-0x8]
00000000001232c0	cmp	x8, x9
00000000001232c4	b.eq	0x1232e0
00000000001232c8	str	x21, [x8], #0x8
00000000001232cc	str	x8, [x19, #0x60]
00000000001232d0	ldp	x29, x30, [sp, #0x20]
00000000001232d4	ldp	x20, x19, [sp, #0x10]
00000000001232d8	ldp	x22, x21, [sp], #0x30
00000000001232dc	ret
00000000001232e0	sub	x20, x0, #0x10
00000000001232e4	ldr	x9, [x20]
00000000001232e8	sub	x8, x8, x9
00000000001232ec	asr	x22, x8, #3
00000000001232f0	add	x9, x22, #0x1
00000000001232f4	lsr	x10, x9, #61
00000000001232f8	cbnz	x10, 0x123374
00000000001232fc	asr	x10, x8, #2
0000000000123300	cmp	x10, x9
0000000000123304	csel	x9, x10, x9, hi
0000000000123308	mov	x10, #0x7ffffffffffffff8
000000000012330c	mov	x11, #0x1fffffffffffffff
0000000000123310	cmp	x8, x10
0000000000123314	csel	x1, x9, x11, lo
0000000000123318	cbz	x1, 0x123324
000000000012331c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP12RxnArrowCellEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000123320	b	0x123328
0000000000123324	mov	x0, #0x0
0000000000123328	add	x9, x0, x22, lsl #3
000000000012332c	add	x8, x0, x1, lsl #3
0000000000123330	mov	x10, x9
0000000000123334	str	x21, [x10], #0x8
0000000000123338	ldp	x11, x0, [x19, #0x58]
000000000012333c	cmp	x0, x11
0000000000123340	b.eq	0x123358
0000000000123344	ldr	x12, [x0, #-0x8]!
0000000000123348	str	x12, [x9, #-0x8]!
000000000012334c	cmp	x0, x11
0000000000123350	b.ne	0x123344
0000000000123354	ldr	x0, [x20]
0000000000123358	stp	x9, x10, [x19, #0x58]
000000000012335c	str	x8, [x19, #0x68]
0000000000123360	cbz	x0, 0x1232d0
0000000000123364	ldp	x29, x30, [sp, #0x20]
0000000000123368	ldp	x20, x19, [sp, #0x10]
000000000012336c	ldp	x22, x21, [sp], #0x30
0000000000123370	b	0x5759a4 ; symbol stub for: __ZdlPv
0000000000123374	mov	x0, x20
0000000000123378	bl	__ZNKSt3__16vectorIP12RxnArrowCellNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
```

### `RxnRow::AddArrowEndThisRow(RxnArrowCell*)`

- **符号原名**：`__ZN6RxnRow18AddArrowEndThisRowEP12RxnArrowCell`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：55 行

```asm
000000000012337c	stp	x22, x21, [sp, #-0x30]!
0000000000123380	stp	x20, x19, [sp, #0x10]
0000000000123384	stp	x29, x30, [sp, #0x20]
0000000000123388	add	x29, sp, #0x20
000000000012338c	mov	x21, x1
0000000000123390	mov	x19, x0
0000000000123394	ldr	x9, [x0, #0x80]!
0000000000123398	ldur	x8, [x0, #-0x8]
000000000012339c	cmp	x8, x9
00000000001233a0	b.eq	0x1233bc
00000000001233a4	str	x21, [x8], #0x8
00000000001233a8	str	x8, [x19, #0x78]
00000000001233ac	ldp	x29, x30, [sp, #0x20]
00000000001233b0	ldp	x20, x19, [sp, #0x10]
00000000001233b4	ldp	x22, x21, [sp], #0x30
00000000001233b8	ret
00000000001233bc	sub	x20, x0, #0x10
00000000001233c0	ldr	x9, [x20]
00000000001233c4	sub	x8, x8, x9
00000000001233c8	asr	x22, x8, #3
00000000001233cc	add	x9, x22, #0x1
00000000001233d0	lsr	x10, x9, #61
00000000001233d4	cbnz	x10, 0x123450
00000000001233d8	asr	x10, x8, #2
00000000001233dc	cmp	x10, x9
00000000001233e0	csel	x9, x10, x9, hi
00000000001233e4	mov	x10, #0x7ffffffffffffff8
00000000001233e8	mov	x11, #0x1fffffffffffffff
00000000001233ec	cmp	x8, x10
00000000001233f0	csel	x1, x9, x11, lo
00000000001233f4	cbz	x1, 0x123400
00000000001233f8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP12RxnArrowCellEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000001233fc	b	0x123404
0000000000123400	mov	x0, #0x0
0000000000123404	add	x9, x0, x22, lsl #3
0000000000123408	add	x8, x0, x1, lsl #3
000000000012340c	mov	x10, x9
0000000000123410	str	x21, [x10], #0x8
0000000000123414	ldp	x11, x0, [x19, #0x70]
0000000000123418	cmp	x0, x11
000000000012341c	b.eq	0x123434
0000000000123420	ldr	x12, [x0, #-0x8]!
0000000000123424	str	x12, [x9, #-0x8]!
0000000000123428	cmp	x0, x11
000000000012342c	b.ne	0x123420
0000000000123430	ldr	x0, [x20]
0000000000123434	stp	x9, x10, [x19, #0x70]
0000000000123438	str	x8, [x19, #0x80]
000000000012343c	cbz	x0, 0x1233ac
0000000000123440	ldp	x29, x30, [sp, #0x20]
0000000000123444	ldp	x20, x19, [sp, #0x10]
0000000000123448	ldp	x22, x21, [sp], #0x30
000000000012344c	b	0x5759a4 ; symbol stub for: __ZdlPv
0000000000123450	mov	x0, x20
0000000000123454	bl	__ZNKSt3__16vectorIP12RxnArrowCellNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
```

### `RxnRow::AddArrowThroghThisRow(RxnArrowCell*)`

- **符号原名**：`__ZN6RxnRow21AddArrowThroghThisRowEP12RxnArrowCell`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：55 行

```asm
0000000000124330	stp	x22, x21, [sp, #-0x30]!
0000000000124334	stp	x20, x19, [sp, #0x10]
0000000000124338	stp	x29, x30, [sp, #0x20]
000000000012433c	add	x29, sp, #0x20
0000000000124340	mov	x21, x1
0000000000124344	mov	x19, x0
0000000000124348	ldr	x9, [x0, #0x18]!
000000000012434c	ldur	x8, [x0, #-0x8]
0000000000124350	cmp	x8, x9
0000000000124354	b.eq	0x124370
0000000000124358	str	x21, [x8], #0x8
000000000012435c	str	x8, [x19, #0x10]
0000000000124360	ldp	x29, x30, [sp, #0x20]
0000000000124364	ldp	x20, x19, [sp, #0x10]
0000000000124368	ldp	x22, x21, [sp], #0x30
000000000012436c	ret
0000000000124370	sub	x20, x0, #0x10
0000000000124374	ldr	x9, [x20]
0000000000124378	sub	x8, x8, x9
000000000012437c	asr	x22, x8, #3
0000000000124380	add	x9, x22, #0x1
0000000000124384	lsr	x10, x9, #61
0000000000124388	cbnz	x10, 0x124404
000000000012438c	asr	x10, x8, #2
0000000000124390	cmp	x10, x9
0000000000124394	csel	x9, x10, x9, hi
0000000000124398	mov	x10, #0x7ffffffffffffff8
000000000012439c	mov	x11, #0x1fffffffffffffff
00000000001243a0	cmp	x8, x10
00000000001243a4	csel	x1, x9, x11, lo
00000000001243a8	cbz	x1, 0x1243b4
00000000001243ac	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP12RxnArrowCellEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000001243b0	b	0x1243b8
00000000001243b4	mov	x0, #0x0
00000000001243b8	add	x9, x0, x22, lsl #3
00000000001243bc	add	x8, x0, x1, lsl #3
00000000001243c0	mov	x10, x9
00000000001243c4	str	x21, [x10], #0x8
00000000001243c8	ldp	x11, x0, [x19, #0x8]
00000000001243cc	cmp	x0, x11
00000000001243d0	b.eq	0x1243e8
00000000001243d4	ldr	x12, [x0, #-0x8]!
00000000001243d8	str	x12, [x9, #-0x8]!
00000000001243dc	cmp	x0, x11
00000000001243e0	b.ne	0x1243d4
00000000001243e4	ldr	x0, [x20]
00000000001243e8	stp	x9, x10, [x19, #0x8]
00000000001243ec	str	x8, [x19, #0x18]
00000000001243f0	cbz	x0, 0x124360
00000000001243f4	ldp	x29, x30, [sp, #0x20]
00000000001243f8	ldp	x20, x19, [sp, #0x10]
00000000001243fc	ldp	x22, x21, [sp], #0x30
0000000000124400	b	0x5759a4 ; symbol stub for: __ZdlPv
0000000000124404	mov	x0, x20
0000000000124408	bl	__ZNKSt3__16vectorIP12RxnArrowCellNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
```

### `RxnRow::AddObjCell(RxnObjCell*)`

- **符号原名**：`__ZN6RxnRow10AddObjCellEP10RxnObjCell`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：55 行

```asm
00000000001279e4	stp	x22, x21, [sp, #-0x30]!
00000000001279e8	stp	x20, x19, [sp, #0x10]
00000000001279ec	stp	x29, x30, [sp, #0x20]
00000000001279f0	add	x29, sp, #0x20
00000000001279f4	mov	x21, x1
00000000001279f8	mov	x19, x0
00000000001279fc	ldr	x9, [x0, #0x98]!
0000000000127a00	ldur	x8, [x0, #-0x8]
0000000000127a04	cmp	x8, x9
0000000000127a08	b.eq	0x127a24
0000000000127a0c	str	x21, [x8], #0x8
0000000000127a10	str	x8, [x19, #0x90]
0000000000127a14	ldp	x29, x30, [sp, #0x20]
0000000000127a18	ldp	x20, x19, [sp, #0x10]
0000000000127a1c	ldp	x22, x21, [sp], #0x30
0000000000127a20	ret
0000000000127a24	sub	x20, x0, #0x10
0000000000127a28	ldr	x9, [x20]
0000000000127a2c	sub	x8, x8, x9
0000000000127a30	asr	x22, x8, #3
0000000000127a34	add	x9, x22, #0x1
0000000000127a38	lsr	x10, x9, #61
0000000000127a3c	cbnz	x10, 0x127ab8
0000000000127a40	asr	x10, x8, #2
0000000000127a44	cmp	x10, x9
0000000000127a48	csel	x9, x10, x9, hi
0000000000127a4c	mov	x10, #0x7ffffffffffffff8
0000000000127a50	mov	x11, #0x1fffffffffffffff
0000000000127a54	cmp	x8, x10
0000000000127a58	csel	x1, x9, x11, lo
0000000000127a5c	cbz	x1, 0x127a68
0000000000127a60	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP10RxnObjCellEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000127a64	b	0x127a6c
0000000000127a68	mov	x0, #0x0
0000000000127a6c	add	x9, x0, x22, lsl #3
0000000000127a70	add	x8, x0, x1, lsl #3
0000000000127a74	mov	x10, x9
0000000000127a78	str	x21, [x10], #0x8
0000000000127a7c	ldp	x11, x0, [x19, #0x88]
0000000000127a80	cmp	x0, x11
0000000000127a84	b.eq	0x127a9c
0000000000127a88	ldr	x12, [x0, #-0x8]!
0000000000127a8c	str	x12, [x9, #-0x8]!
0000000000127a90	cmp	x0, x11
0000000000127a94	b.ne	0x127a88
0000000000127a98	ldr	x0, [x20]
0000000000127a9c	stp	x9, x10, [x19, #0x88]
0000000000127aa0	str	x8, [x19, #0x98]
0000000000127aa4	cbz	x0, 0x127a14
0000000000127aa8	ldp	x29, x30, [sp, #0x20]
0000000000127aac	ldp	x20, x19, [sp, #0x10]
0000000000127ab0	ldp	x22, x21, [sp], #0x30
0000000000127ab4	b	0x5759a4 ; symbol stub for: __ZdlPv
0000000000127ab8	mov	x0, x20
0000000000127abc	bl	__ZNKSt3__16vectorIP10RxnObjCellNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
```

### `RxnRow::IsArrowFirstGraph(CDArrow*)`

- **符号原名**：`__ZN6RxnRow17IsArrowFirstGraphEP7CDArrow`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：53 行

```asm
0000000000122e90	sub	sp, sp, #0x70
0000000000122e94	stp	d9, d8, [sp, #0x40]
0000000000122e98	stp	x20, x19, [sp, #0x50]
0000000000122e9c	stp	x29, x30, [sp, #0x60]
0000000000122ea0	add	x29, sp, #0x60
0000000000122ea4	mov	x19, x0
0000000000122ea8	mov	w0, #0x0
0000000000122eac	cbz	x1, 0x122f50
0000000000122eb0	mov	x20, x1
0000000000122eb4	ldr	x8, [x19, #0xa0]
0000000000122eb8	cmp	x8, x1
0000000000122ebc	b.ne	0x122f50
0000000000122ec0	ldr	x8, [x19, #0xc0]
0000000000122ec4	cbz	x8, 0x122f18
0000000000122ec8	ldr	x8, [x20]
0000000000122ecc	ldr	x9, [x8, #0x1d0]
0000000000122ed0	add	x8, sp, #0x20
0000000000122ed4	mov	x0, x20
0000000000122ed8	blr	x9
0000000000122edc	ldr	d8, [sp, #0x28]
0000000000122ee0	ldr	x0, [x19, #0xc0]
0000000000122ee4	ldr	x8, [x0]
0000000000122ee8	ldr	x9, [x8, #0x1d0]
0000000000122eec	mov	x8, sp
0000000000122ef0	blr	x9
0000000000122ef4	ldr	d0, [sp, #0x18]
0000000000122ef8	fcmp	d8, d0
0000000000122efc	cset	w0, mi
0000000000122f00	ldr	x8, [x19, #0xb8]!
0000000000122f04	cbz	x8, 0x122f50
0000000000122f08	fcmp	d8, d0
0000000000122f0c	b.mi	0x122f20
0000000000122f10	mov	w0, #0x0
0000000000122f14	b	0x122f50
0000000000122f18	ldr	x8, [x19, #0xb8]!
0000000000122f1c	cbz	x8, 0x122f4c
0000000000122f20	ldr	x8, [x20]
0000000000122f24	ldr	x9, [x8, #0x1d0]
0000000000122f28	add	x8, sp, #0x20
0000000000122f2c	mov	x0, x20
0000000000122f30	blr	x9
0000000000122f34	ldr	d0, [sp, #0x28]
0000000000122f38	ldr	x8, [x19]
0000000000122f3c	ldr	d1, [x8, #0x10]
0000000000122f40	fcmp	d0, d1
0000000000122f44	cset	w0, mi
0000000000122f48	b	0x122f50
0000000000122f4c	mov	w0, #0x1
0000000000122f50	ldp	x29, x30, [sp, #0x60]
0000000000122f54	ldp	x20, x19, [sp, #0x50]
0000000000122f58	ldp	d9, d8, [sp, #0x40]
0000000000122f5c	add	sp, sp, #0x70
0000000000122f60	ret
```

### `RxnRow::IsArrowLastGraph(CDArrow*)`

- **符号原名**：`__ZN6RxnRow16IsArrowLastGraphEP7CDArrow`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：53 行

```asm
0000000000122f64	sub	sp, sp, #0x70
0000000000122f68	stp	d9, d8, [sp, #0x40]
0000000000122f6c	stp	x20, x19, [sp, #0x50]
0000000000122f70	stp	x29, x30, [sp, #0x60]
0000000000122f74	add	x29, sp, #0x60
0000000000122f78	mov	x19, x0
0000000000122f7c	mov	w0, #0x0
0000000000122f80	cbz	x1, 0x123024
0000000000122f84	mov	x20, x1
0000000000122f88	ldr	x8, [x19, #0xa8]
0000000000122f8c	cmp	x8, x1
0000000000122f90	b.ne	0x123024
0000000000122f94	ldr	x8, [x19, #0xc8]
0000000000122f98	cbz	x8, 0x122fec
0000000000122f9c	ldr	x8, [x20]
0000000000122fa0	ldr	x9, [x8, #0x1d0]
0000000000122fa4	add	x8, sp, #0x20
0000000000122fa8	mov	x0, x20
0000000000122fac	blr	x9
0000000000122fb0	ldr	d8, [sp, #0x38]
0000000000122fb4	ldr	x0, [x19, #0xc8]
0000000000122fb8	ldr	x8, [x0]
0000000000122fbc	ldr	x9, [x8, #0x1d0]
0000000000122fc0	mov	x8, sp
0000000000122fc4	blr	x9
0000000000122fc8	ldr	d0, [sp, #0x18]
0000000000122fcc	fcmp	d8, d0
0000000000122fd0	cset	w0, gt
0000000000122fd4	ldr	x8, [x19, #0xb0]!
0000000000122fd8	cbz	x8, 0x123024
0000000000122fdc	fcmp	d8, d0
0000000000122fe0	b.gt	0x122ff4
0000000000122fe4	mov	w0, #0x0
0000000000122fe8	b	0x123024
0000000000122fec	ldr	x8, [x19, #0xb0]!
0000000000122ff0	cbz	x8, 0x123020
0000000000122ff4	ldr	x8, [x20]
0000000000122ff8	ldr	x9, [x8, #0x1d0]
0000000000122ffc	add	x8, sp, #0x20
0000000000123000	mov	x0, x20
0000000000123004	blr	x9
0000000000123008	ldr	d0, [sp, #0x38]
000000000012300c	ldr	x8, [x19]
0000000000123010	ldr	d1, [x8, #0x20]
0000000000123014	fcmp	d0, d1
0000000000123018	cset	w0, gt
000000000012301c	b	0x123024
0000000000123020	mov	w0, #0x1
0000000000123024	ldp	x29, x30, [sp, #0x60]
0000000000123028	ldp	x20, x19, [sp, #0x50]
000000000012302c	ldp	d9, d8, [sp, #0x40]
0000000000123030	add	sp, sp, #0x70
0000000000123034	ret
```

### `RxnRow::AddObj(CDObject*)`

- **符号原名**：`__ZN6RxnRow6AddObjEP8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：53 行

```asm
0000000000126cfc	sub	sp, sp, #0x70
0000000000126d00	stp	x22, x21, [sp, #0x40]
0000000000126d04	stp	x20, x19, [sp, #0x50]
0000000000126d08	stp	x29, x30, [sp, #0x60]
0000000000126d0c	add	x29, sp, #0x60
0000000000126d10	mov	x19, x1
0000000000126d14	mov	x20, x0
0000000000126d18	add	x21, x0, #0x20
0000000000126d1c	ldr	d0, [x0, #0x38]
0000000000126d20	ldr	d1, [x0, #0x28]
0000000000126d24	fsub	d0, d0, d1
0000000000126d28	fneg	d1, d0
0000000000126d2c	fcmp	d0, #0.0
0000000000126d30	fcsel	d1, d1, d0, mi
0000000000126d34	adrp	x8, 1122 ; 0x588000
0000000000126d38	ldr	d0, [x8, #0x3a0]
0000000000126d3c	fcmp	d1, d0
0000000000126d40	b.ls	0x126d8c
0000000000126d44	ldr	d1, [x20, #0x30]
0000000000126d48	ldr	d2, [x20, #0x20]
0000000000126d4c	fsub	d1, d1, d2
0000000000126d50	fneg	d2, d1
0000000000126d54	fcmp	d1, #0.0
0000000000126d58	fcsel	d1, d2, d1, mi
0000000000126d5c	fcmp	d1, d0
0000000000126d60	b.ls	0x126d8c
0000000000126d64	ldr	x8, [x19]
0000000000126d68	ldr	x9, [x8, #0x1d0]
0000000000126d6c	mov	x8, sp
0000000000126d70	mov	x0, x19
0000000000126d74	blr	x9
0000000000126d78	add	x8, sp, #0x20
0000000000126d7c	mov	x1, sp
0000000000126d80	mov	x0, x21
0000000000126d84	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
0000000000126d88	b	0x126da0
0000000000126d8c	ldr	x8, [x19]
0000000000126d90	ldr	x9, [x8, #0x1d0]
0000000000126d94	add	x8, sp, #0x20
0000000000126d98	mov	x0, x19
0000000000126d9c	blr	x9
0000000000126da0	ldp	q0, q1, [sp, #0x20]
0000000000126da4	stp	q0, q1, [x21]
0000000000126da8	add	x0, x20, #0x40
0000000000126dac	str	x19, [sp, #0x20]
0000000000126db0	add	x1, sp, #0x20
0000000000126db4	add	x2, sp, #0x20
0000000000126db8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000126dbc	ldp	x29, x30, [sp, #0x60]
0000000000126dc0	ldp	x20, x19, [sp, #0x50]
0000000000126dc4	ldp	x22, x21, [sp, #0x40]
0000000000126dc8	add	sp, sp, #0x70
0000000000126dcc	ret
```

### `RxnRow::~RxnRow()`

- **符号原名**：`__ZN6RxnRowD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：47 行

```asm
0000000000126c28	stp	x20, x19, [sp, #-0x20]!
0000000000126c2c	stp	x29, x30, [sp, #0x10]
0000000000126c30	add	x29, sp, #0x10
0000000000126c34	mov	x19, x0
0000000000126c38	adrp	x8, 1374 ; 0x684000
0000000000126c3c	add	x8, x8, #0xed0
0000000000126c40	str	x8, [x0]
0000000000126c44	ldp	x20, x8, [x0, #0x88]
0000000000126c48	cmp	x20, x8
0000000000126c4c	b.eq	0x126c78
0000000000126c50	ldr	x0, [x20]
0000000000126c54	cbz	x0, 0x126c68
0000000000126c58	ldr	x8, [x0]
0000000000126c5c	ldr	x8, [x8, #0x8]
0000000000126c60	blr	x8
0000000000126c64	ldr	x8, [x19, #0x90]
0000000000126c68	add	x20, x20, #0x8
0000000000126c6c	cmp	x20, x8
0000000000126c70	b.ne	0x126c50
0000000000126c74	ldr	x20, [x19, #0x88]
0000000000126c78	str	x20, [x19, #0x90]
0000000000126c7c	add	x0, x19, #0xd0
0000000000126c80	ldr	x1, [x19, #0xd8]
0000000000126c84	bl	__ZNSt3__16__treeINS_12__value_typeIP7CDArrowP12RxnArrowCellEENS_19__map_value_compareIS3_S6_NS_4lessIS3_EELb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
0000000000126c88	ldr	x0, [x19, #0x88]
0000000000126c8c	cbz	x0, 0x126c98
0000000000126c90	str	x0, [x19, #0x90]
0000000000126c94	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000126c98	ldr	x0, [x19, #0x70]
0000000000126c9c	cbz	x0, 0x126ca8
0000000000126ca0	str	x0, [x19, #0x78]
0000000000126ca4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000126ca8	ldr	x0, [x19, #0x58]
0000000000126cac	cbz	x0, 0x126cb8
0000000000126cb0	str	x0, [x19, #0x60]
0000000000126cb4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000126cb8	add	x0, x19, #0x40
0000000000126cbc	ldr	x1, [x19, #0x48]
0000000000126cc0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000126cc4	ldr	x0, [x19, #0x8]
0000000000126cc8	cbz	x0, 0x126cd4
0000000000126ccc	str	x0, [x19, #0x10]
0000000000126cd0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000126cd4	mov	x0, x19
0000000000126cd8	ldp	x29, x30, [sp, #0x10]
0000000000126cdc	ldp	x20, x19, [sp], #0x20
0000000000126ce0	ret
```

### `RxnRow::GetModifiedPosition(double, std::__1::set<std::__1::pair<double, double>, std::__1::less<std::__1::pair<double, double>>, std::__1::allocator<std::__1::pair<double, double>>> const&)`

- **符号原名**：`__ZN6RxnRow19GetModifiedPositionEdRKNSt3__13setINS0_4pairIddEENS0_4lessIS3_EENS0_9allocatorIS3_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
0000000000129af8	ldr	x8, [x1, #0x10]
0000000000129afc	cbz	x8, 0x129b6c
0000000000129b00	ldr	x8, [x1], #0x8
0000000000129b04	cmp	x8, x1
0000000000129b08	b.eq	0x129b6c
0000000000129b0c	ldp	d2, d1, [x8, #0x20]
0000000000129b10	fcmp	d2, d1
0000000000129b14	b.pl	0x129b28
0000000000129b18	fcmp	d2, d0
0000000000129b1c	fccmp	d1, d0, #0x8, ls
0000000000129b20	b.lt	0x129b34
0000000000129b24	b	0x129b70
0000000000129b28	fcmp	d1, d0
0000000000129b2c	fccmp	d2, d0, #0x8, ls
0000000000129b30	b.ge	0x129b70
0000000000129b34	ldr	x10, [x8, #0x8]
0000000000129b38	cbz	x10, 0x129b4c
0000000000129b3c	mov	x9, x10
0000000000129b40	ldr	x10, [x10]
0000000000129b44	cbnz	x10, 0x129b3c
0000000000129b48	b	0x129b60
0000000000129b4c	ldr	x9, [x8, #0x10]
0000000000129b50	ldr	x10, [x9]
0000000000129b54	cmp	x10, x8
0000000000129b58	mov	x8, x9
0000000000129b5c	b.ne	0x129b4c
0000000000129b60	mov	x8, x9
0000000000129b64	cmp	x9, x1
0000000000129b68	b.ne	0x129b0c
0000000000129b6c	fmov	d1, d0
0000000000129b70	fmov	d0, d1
0000000000129b74	ret
```

### `RxnRow::IsAssignedToObjCell(CDObject*)`

- **符号原名**：`__ZN6RxnRow19IsAssignedToObjCellEP8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
0000000000129424	ldp	x8, x9, [x0, #0x88]
0000000000129428	cmp	x8, x9
000000000012942c	b.eq	0x129474
0000000000129430	ldr	x10, [x8]
0000000000129434	ldp	x11, x10, [x10, #0x70]
0000000000129438	cmp	x11, x10
000000000012943c	b.eq	0x12945c
0000000000129440	ldr	x12, [x11]
0000000000129444	cmp	x12, x1
0000000000129448	b.eq	0x12945c
000000000012944c	add	x11, x11, #0x8
0000000000129450	cmp	x11, x10
0000000000129454	b.ne	0x129440
0000000000129458	mov	x11, x10
000000000012945c	cmp	x11, x10
0000000000129460	cset	w0, ne
0000000000129464	add	x8, x8, #0x8
0000000000129468	ccmp	x8, x9, #0x4, eq
000000000012946c	b.ne	0x129430
0000000000129470	ret
0000000000129474	mov	w0, #0x0
0000000000129478	ret
```

### `RxnRow::~RxnRow()`

- **符号原名**：`__ZN6RxnRowD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000126ce8	stp	x29, x30, [sp, #-0x10]!
0000000000126cec	mov	x29, sp
0000000000126cf0	bl	__ZN6RxnRowD2Ev
0000000000126cf4	ldp	x29, x30, [sp], #0x10
0000000000126cf8	b	0x5759a4 ; symbol stub for: __ZdlPv
```

