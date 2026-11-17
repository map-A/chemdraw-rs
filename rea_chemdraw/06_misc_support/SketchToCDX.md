# 类反汇编规范：`SketchToCDX`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：25

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SketchToCDX::DeleteCDXObj(CDXObject*)` | 247 | Complex |
| `SketchToCDX::GetFontIndex(MDLSketchObj*)` | 23 | Medium |
| `SketchToCDX::GetFontIndex(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 90 | Complex |
| `SketchToCDX::GetColorIndex(MDLSketchObj*)` | 34 | Complex |
| `SketchToCDX::SketchToCDX(MDLSketchFile const*)` | 1738 | Complex |
| `SketchToCDX::ReadBegsketch(CDXObject*, CDXObject*, MDLSketchObj const*, bool, bool, CDXNode*, std::__1::set<CDXNode*, std::__1::less<CDXNode*>, std::__1::allocator<CDXNode*>>*)` | 5130 | Complex |
| `SketchToCDX::AddAttachedData()` | 336 | Complex |
| `SketchToCDX::SketchToCDXObj(MDLSketchObj const*)` | 36 | Complex |
| `SketchToCDX::SketchToCDX(MDLSketchFile const*)` | 1 | Trivial/Inline |
| `SketchToCDX::MakeCDXNode(MDLSketchObj const*, std::__1::map<int, MDLSketchObj*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, MDLSketchObj*>>>&, std::__1::map<int, CDXNode*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, CDXNode*>>>&, CDXObject*, std::__1::vector<std::__1::pair<CDXNode*, std::__1::vector<MDLSketchObj*, std::__1::allocator<MDLSketchObj*>>>, std::__1::allocator<std::__1::pair<CDXNode*, std::__1::vector<MDLSketchObj*, std::__1::allocator<MDLSketchObj*>>>>>&)` | 1381 | Complex |
| `SketchToCDX::MakeCDXBond(MDLSketchObj const*, std::__1::map<int, MDLSketchObj*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, MDLSketchObj*>>>&, CDXObject*)` | 602 | Complex |
| `SketchToCDX::FinishCDXGeometry(MDLSketchObj const*, std::__1::map<int, MDLSketchObj*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, MDLSketchObj*>>>&)` | 168 | Complex |
| `SketchToCDX::FinishCDXConstraint(MDLSketchObj const*, std::__1::map<int, MDLSketchObj*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, MDLSketchObj*>>>&)` | 193 | Complex |
| `SketchToCDX::MakeCDXGraphic(MDLSketchObj const*, MDLSketchObjType, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CDXArrow*, std::__1::map<int, MDLSketchObj*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, MDLSketchObj*>>>&, std::__1::vector<std::__1::pair<MDLSketchObj const*, MDLSketchObj const*>, std::__1::allocator<std::__1::pair<MDLSketchObj const*, MDLSketchObj const*>>>&)` | 1613 | Complex |
| `SketchToCDX::MakeCDXCurve(MDLSketchObj const*, MDLSketchObjType)` | 1281 | Complex |
| `SketchToCDX::MakeCDXEmbeddedObject(MDLSketchObj const*, MDLSketchObjType)` | 91 | Complex |
| `SketchToCDX::MakeCDXBracket(MDLSketchObj const*, CDXObject*, MDLSketchSGroupNewAtch*, std::__1::map<int, MDLSketchObj*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, MDLSketchObj*>>>&)` | 1166 | Complex |
| `SketchToCDX::MakeCDXRLogic(MDLSketchObj const*)` | 224 | Complex |
| `SketchToCDX::MakeCDXTextAndChemicalProperty(CDXObject*, MDLSketchObj const*, std::__1::map<int, MDLSketchObj*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, MDLSketchObj*>>>&, std::__1::vector<std::__1::pair<MDLSketchObj const*, MDLSketchObj const*>, std::__1::allocator<std::__1::pair<MDLSketchObj const*, MDLSketchObj const*>>>&)` | 403 | Complex |
| `SketchToCDX::MakeCDXText(MDLSketchObj const*, std::__1::map<int, MDLSketchObj*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, MDLSketchObj*>>>&, std::__1::vector<std::__1::pair<MDLSketchObj const*, MDLSketchObj const*>, std::__1::allocator<std::__1::pair<MDLSketchObj const*, MDLSketchObj const*>>>&)` | 2452 | Complex |
| `SketchToCDX::MakeCDXChemicalProperty(MDLSketchObj const*, std::__1::map<int, MDLSketchObj*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, MDLSketchObj*>>>&, CDXText*, CDXAttachedDataHelper::AttachedDataTagPosition&)` | 367 | Complex |
| `SketchToCDX::AssignSequenceType(CDXObject*, MDLSketchString*, CDXNode const*, MDLSketchString*)` | 100 | Complex |
| `SketchToCDX::ResetSketchLevelCounters()` | 28 | Medium |
| `SketchToCDX::MakeCDXGroupOrFrag(CDXObject*, CDXObject*, MDLSketchObj const*, std::__1::map<int, MDLSketchObj*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, MDLSketchObj*>>>&, std::__1::vector<std::__1::pair<MDLSketchObj const*, MDLSketchObj const*>, std::__1::allocator<std::__1::pair<MDLSketchObj const*, MDLSketchObj const*>>>&)` | 608 | Complex |
| `SketchToCDX::~SketchToCDX()` | 53 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SketchToCDX::ReadBegsketch(CDXObject*, CDXObject*, MDLSketchObj const*, bool, bool, CDXNode*, std::__1::set<CDXNode*, std::__1::less<CDXNode*>, std::__1::allocator<CDXNode*>>*)`

- **符号原名**：`__ZN11SketchToCDX13ReadBegsketchEP9CDXObjectS1_PK12MDLSketchObjbbP7CDXNodePNSt3__13setIS6_NS7_4lessIS6_EENS7_9allocatorIS6_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5130 行

```asm
00000000003b8a44	stp	d9, d8, [sp, #-0x70]!
00000000003b8a48	stp	x28, x27, [sp, #0x10]
00000000003b8a4c	stp	x26, x25, [sp, #0x20]
00000000003b8a50	stp	x24, x23, [sp, #0x30]
00000000003b8a54	stp	x22, x21, [sp, #0x40]
00000000003b8a58	stp	x20, x19, [sp, #0x50]
00000000003b8a5c	stp	x29, x30, [sp, #0x60]
00000000003b8a60	add	x29, sp, #0x60
00000000003b8a64	sub	sp, sp, #0x2d0
00000000003b8a68	str	x7, [sp, #0x30]
00000000003b8a6c	str	x6, [sp, #0x60]
00000000003b8a70	mov	x21, x5
00000000003b8a74	str	w4, [sp, #0x3c]
00000000003b8a78	str	x2, [sp, #0x78]
00000000003b8a7c	mov	x26, x1
00000000003b8a80	mov	x19, x0
00000000003b8a84	adrp	x8, 1516 ; 0x9a4000
00000000003b8a88	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003b8a8c	ldr	x8, [x8]
00000000003b8a90	stur	x8, [x29, #-0x70]
00000000003b8a94	stp	xzr, xzr, [x29, #-0xa0]
00000000003b8a98	sub	x8, x29, #0xa8
00000000003b8a9c	add	x8, x8, #0x8
00000000003b8aa0	str	x8, [sp, #0x58]
00000000003b8aa4	stp	xzr, x8, [x29, #-0xb0]
00000000003b8aa8	stp	xzr, xzr, [x29, #-0xc0]
00000000003b8aac	sub	x8, x29, #0xd8
00000000003b8ab0	add	x8, x8, #0x8
00000000003b8ab4	stp	xzr, xzr, [x29, #-0xd0]
00000000003b8ab8	stp	x3, x8, [sp, #0x80]
00000000003b8abc	stp	xzr, x8, [x29, #-0xe0]
00000000003b8ac0	stp	xzr, xzr, [x29, #-0xf0]
00000000003b8ac4	str	xzr, [sp, #0x230]
00000000003b8ac8	str	xzr, [sp, #0x228]
00000000003b8acc	str	xzr, [sp, #0x238]
00000000003b8ad0	ldp	x20, x8, [x3, #0x10]
00000000003b8ad4	cmp	x20, x8
00000000003b8ad8	b.eq	0x3b8b20
00000000003b8adc	ldr	x9, [x20]
00000000003b8ae0	ldr	w10, [x9, #0x8]
00000000003b8ae4	cmp	w10, #0x3
00000000003b8ae8	b.ne	0x3b8b10
00000000003b8aec	ldur	x8, [x29, #-0x98]
00000000003b8af0	str	w8, [sp, #0x100]
00000000003b8af4	str	x9, [sp, #0x108]
00000000003b8af8	sub	x0, x29, #0xa8
00000000003b8afc	add	x1, sp, #0x100
00000000003b8b00	add	x2, sp, #0x100
00000000003b8b04	bl	__ZNSt3__16__treeINS_12__value_typeIiP12MDLSketchObjEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJNS_4pairIKiS3_EEEEENSD_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000003b8b08	ldr	x8, [sp, #0x80]
00000000003b8b0c	ldr	x8, [x8, #0x18]
00000000003b8b10	add	x20, x20, #0x8
00000000003b8b14	cmp	x20, x8
00000000003b8b18	b.ne	0x3b8adc
00000000003b8b1c	b	0x3b8b24
00000000003b8b20	mov	x8, x20
00000000003b8b24	str	xzr, [sp, #0x218]
00000000003b8b28	str	xzr, [sp, #0x210]
00000000003b8b2c	str	xzr, [sp, #0x220]
00000000003b8b30	ldr	w9, [sp, #0x3c]
00000000003b8b34	cbz	w9, 0x3b8b48
00000000003b8b38	mov	x0, x19
00000000003b8b3c	bl	__ZN11SketchToCDX24ResetSketchLevelCountersEv
00000000003b8b40	ldr	x8, [sp, #0x80]
00000000003b8b44	ldr	x8, [x8, #0x18]
00000000003b8b48	ldr	x9, [sp, #0x80]
00000000003b8b4c	ldr	x24, [x9, #0x10]
00000000003b8b50	cmp	x24, x8
00000000003b8b54	b.eq	0x3b9f44
00000000003b8b58	str	w21, [sp, #0x2c]
00000000003b8b5c	str	wzr, [sp, #0x48]
00000000003b8b60	str	wzr, [sp, #0x38]
00000000003b8b64	add	x8, x19, #0x20
00000000003b8b68	stp	xzr, x8, [sp, #0x68]
00000000003b8b6c	add	x8, sp, #0x228
00000000003b8b70	add	x8, x8, #0x10
00000000003b8b74	str	x8, [sp, #0x50]
00000000003b8b78	sub	x8, x29, #0xf0
00000000003b8b7c	add	x8, x8, #0x10
00000000003b8b80	str	x8, [sp, #0x40]
00000000003b8b84	add	x8, sp, #0x100
00000000003b8b88	add	x9, x8, #0x8
00000000003b8b8c	str	x9, [sp, #0x20]
00000000003b8b90	adrp	x9, 1568 ; 0x9d8000
00000000003b8b94	add	x9, x9, #0x6c8
00000000003b8b98	ldr	x10, [x9]
00000000003b8b9c	ldr	x9, [x9, #0x18]
00000000003b8ba0	stp	x9, x10, [sp, #0x10]
00000000003b8ba4	add	x8, x8, #0x70
00000000003b8ba8	str	x8, [sp, #0x8]
00000000003b8bac	adrp	x25, 1542 ; 0x9be000
00000000003b8bb0	add	x25, x25, #0x938
00000000003b8bb4	adrp	x28, 1567 ; 0x9d7000
00000000003b8bb8	add	x28, x28, #0x5e8
00000000003b8bbc	adrp	x8, 1568 ; 0x9d8000
00000000003b8bc0	add	x8, x8, #0x750
00000000003b8bc4	add	x8, x8, #0x10
00000000003b8bc8	str	x8, [sp]
00000000003b8bcc	ldr	x21, [x24]
00000000003b8bd0	ldr	w8, [x21, #0x8]
00000000003b8bd4	cmp	w8, #0x3
00000000003b8bd8	b.ne	0x3b9d18
00000000003b8bdc	mov	x0, x21
00000000003b8be0	mov	x1, x25
00000000003b8be4	mov	x2, x28
00000000003b8be8	mov	x3, #0x0
00000000003b8bec	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003b8bf0	cbz	x0, 0x3b9d18
00000000003b8bf4	ldr	w23, [x0, #0x2c]
00000000003b8bf8	sub	w8, w23, #0x2
00000000003b8bfc	cmp	w8, #0x3d
00000000003b8c00	b.hi	0x3b9d18
00000000003b8c04	adrp	x11, 1451 ; 0x963000
00000000003b8c08	add	x11, x11, #0xcf8
00000000003b8c0c	adr	x9, #16
00000000003b8c10	ldrh	w10, [x11, x8, lsl #1]
00000000003b8c14	add	x9, x9, x10, lsl #2
00000000003b8c18	br	x9
00000000003b8c1c	mov	w0, #0x168
00000000003b8c20	bl	0x889298 ; symbol stub for: __Znwm
00000000003b8c24	mov	x20, x0
00000000003b8c28	ldr	w8, [x19, #0x18]
00000000003b8c2c	add	w1, w8, #0x1
00000000003b8c30	str	w1, [x19, #0x18]
00000000003b8c34	bl	__ZN11CDXGeometryC1Ei
00000000003b8c38	str	x24, [sp, #0xd0]
00000000003b8c3c	add	x3, sp, #0xd0
00000000003b8c40	sub	x4, x29, #0x88
00000000003b8c44	ldr	x0, [sp, #0x70]
00000000003b8c48	mov	x1, x24
00000000003b8c4c	adrp	x2, 1516 ; 0x9a4000
00000000003b8c50	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003b8c54	bl	__ZNSt3__16__treeINS_12__value_typeIPK12MDLSketchObjNS_6vectorIP9CDXObjectNS_9allocatorIS7_EEEEEENS_19__map_value_compareIS4_SB_NS_4lessIS4_EELb1EEENS8_ISB_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSM_IJEEEEEENS_4pairINS_15__tree_iteratorISB_PNS_11__tree_nodeISB_PvEElEEbEERKT_DpOT0_
00000000003b8c58	mov	x21, x0
00000000003b8c5c	ldr	x9, [x0, #0x30]
00000000003b8c60	ldr	x8, [x0, #0x38]!
00000000003b8c64	cmp	x9, x8
00000000003b8c68	b.hs	0x3b8d74
00000000003b8c6c	str	x20, [x9], #0x8
00000000003b8c70	str	x9, [x21, #0x30]
00000000003b8c74	b	0x3b8ed8
00000000003b8c78	mov	w0, #0x170
00000000003b8c7c	bl	0x889298 ; symbol stub for: __Znwm
00000000003b8c80	mov	x20, x0
00000000003b8c84	ldr	w8, [x19, #0x18]
00000000003b8c88	add	w1, w8, #0x1
00000000003b8c8c	str	w1, [x19, #0x18]
00000000003b8c90	bl	__ZN13CDXConstraintC1Ei
00000000003b8c94	str	x24, [sp, #0xd0]
00000000003b8c98	add	x3, sp, #0xd0
00000000003b8c9c	sub	x4, x29, #0x88
00000000003b8ca0	ldr	x0, [sp, #0x70]
00000000003b8ca4	mov	x1, x24
00000000003b8ca8	adrp	x2, 1516 ; 0x9a4000
00000000003b8cac	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003b8cb0	bl	__ZNSt3__16__treeINS_12__value_typeIPK12MDLSketchObjNS_6vectorIP9CDXObjectNS_9allocatorIS7_EEEEEENS_19__map_value_compareIS4_SB_NS_4lessIS4_EELb1EEENS8_ISB_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSM_IJEEEEEENS_4pairINS_15__tree_iteratorISB_PNS_11__tree_nodeISB_PvEElEEbEERKT_DpOT0_
00000000003b8cb4	mov	x21, x0
00000000003b8cb8	ldr	x9, [x0, #0x30]
00000000003b8cbc	ldr	x8, [x0, #0x38]!
00000000003b8cc0	cmp	x9, x8
00000000003b8cc4	b.hs	0x3b8d2c
00000000003b8cc8	str	x20, [x9], #0x8
00000000003b8ccc	str	x9, [x21, #0x30]
00000000003b8cd0	b	0x3b8e04
00000000003b8cd4	mov	x0, x19
00000000003b8cd8	mov	x1, x21
00000000003b8cdc	mov	x2, x23
00000000003b8ce0	bl	__ZN11SketchToCDX12MakeCDXCurveEPK12MDLSketchObj16MDLSketchObjType
00000000003b8ce4	mov	x20, x0
00000000003b8ce8	cbz	x0, 0x3b9d18
00000000003b8cec	str	x24, [sp, #0xd0]
00000000003b8cf0	add	x3, sp, #0xd0
00000000003b8cf4	sub	x4, x29, #0x88
00000000003b8cf8	ldr	x0, [sp, #0x70]
00000000003b8cfc	mov	x1, x24
00000000003b8d00	adrp	x2, 1516 ; 0x9a4000
00000000003b8d04	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003b8d08	bl	__ZNSt3__16__treeINS_12__value_typeIPK12MDLSketchObjNS_6vectorIP9CDXObjectNS_9allocatorIS7_EEEEEENS_19__map_value_compareIS4_SB_NS_4lessIS4_EELb1EEENS8_ISB_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSM_IJEEEEEENS_4pairINS_15__tree_iteratorISB_PNS_11__tree_nodeISB_PvEElEEbEERKT_DpOT0_
00000000003b8d0c	mov	x21, x0
00000000003b8d10	ldr	x9, [x0, #0x30]
00000000003b8d14	ldr	x8, [x0, #0x38]!
00000000003b8d18	cmp	x9, x8
00000000003b8d1c	b.hs	0x3b8f60
00000000003b8d20	str	x20, [x9], #0x8
00000000003b8d24	str	x9, [x21, #0x30]
00000000003b8d28	b	0x3b9664
00000000003b8d2c	add	x23, x21, #0x28
00000000003b8d30	ldr	x10, [x23]
00000000003b8d34	sub	x9, x9, x10
00000000003b8d38	asr	x22, x9, #3
00000000003b8d3c	add	x9, x22, #0x1
00000000003b8d40	lsr	x11, x9, #61
00000000003b8d44	cbnz	x11, 0x3bd2b0
00000000003b8d48	sub	x8, x8, x10
00000000003b8d4c	asr	x10, x8, #2
00000000003b8d50	cmp	x10, x9
00000000003b8d54	csel	x9, x10, x9, hi
00000000003b8d58	mov	x10, #0x7ffffffffffffff8
00000000003b8d5c	cmp	x8, x10
00000000003b8d60	mov	x8, #0x1fffffffffffffff
00000000003b8d64	csel	x1, x9, x8, lo
00000000003b8d68	cbz	x1, 0x3b8dbc
00000000003b8d6c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP9CDXObjectEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000003b8d70	b	0x3b8dc0
00000000003b8d74	add	x23, x21, #0x28
00000000003b8d78	ldr	x10, [x23]
00000000003b8d7c	sub	x9, x9, x10
00000000003b8d80	asr	x22, x9, #3
00000000003b8d84	add	x9, x22, #0x1
00000000003b8d88	lsr	x11, x9, #61
00000000003b8d8c	cbnz	x11, 0x3bd2bc
00000000003b8d90	sub	x8, x8, x10
00000000003b8d94	asr	x10, x8, #2
00000000003b8d98	cmp	x10, x9
00000000003b8d9c	csel	x9, x10, x9, hi
00000000003b8da0	mov	x10, #0x7ffffffffffffff8
00000000003b8da4	cmp	x8, x10
00000000003b8da8	mov	x8, #0x1fffffffffffffff
00000000003b8dac	csel	x1, x9, x8, lo
00000000003b8db0	cbz	x1, 0x3b8e90
00000000003b8db4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP9CDXObjectEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000003b8db8	b	0x3b8e94
00000000003b8dbc	mov	x0, #0x0
00000000003b8dc0	add	x9, x0, x22, lsl #3
00000000003b8dc4	mov	x10, x9
00000000003b8dc8	str	x20, [x10], #0x8
00000000003b8dcc	ldp	x11, x8, [x21, #0x28]
00000000003b8dd0	cmp	x8, x11
00000000003b8dd4	b.eq	0x3b8dec
00000000003b8dd8	ldr	x12, [x8, #-0x8]!
00000000003b8ddc	str	x12, [x9, #-0x8]!
00000000003b8de0	cmp	x8, x11
00000000003b8de4	b.ne	0x3b8dd8
00000000003b8de8	ldr	x8, [x23]
00000000003b8dec	add	x11, x0, x1, lsl #3
00000000003b8df0	stp	x9, x10, [x21, #0x28]
00000000003b8df4	str	x11, [x21, #0x38]
00000000003b8df8	cbz	x8, 0x3b8e04
00000000003b8dfc	mov	x0, x8
00000000003b8e00	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b8e04	ldr	w8, [x19, #0xfc]
00000000003b8e08	add	w9, w8, #0x1
00000000003b8e0c	str	w9, [x19, #0xfc]
00000000003b8e10	ldr	w9, [x20, #0xf0]
00000000003b8e14	orr	w9, w9, #0x8
00000000003b8e18	str	w9, [x20, #0xf0]
00000000003b8e1c	strh	w8, [x20, #0x58]
00000000003b8e20	ldr	x0, [x19, #0x10]
00000000003b8e24	mov	x1, x20
00000000003b8e28	bl	__ZN9CDXObject8AddChildEPS_
; ... (truncated 4880 instructions)
```

### `SketchToCDX::MakeCDXText(MDLSketchObj const*, std::__1::map<int, MDLSketchObj*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, MDLSketchObj*>>>&, std::__1::vector<std::__1::pair<MDLSketchObj const*, MDLSketchObj const*>, std::__1::allocator<std::__1::pair<MDLSketchObj const*, MDLSketchObj const*>>>&)`

- **符号原名**：`__ZN11SketchToCDX11MakeCDXTextEPK12MDLSketchObjRNSt3__13mapIiPS0_NS3_4lessIiEENS3_9allocatorINS3_4pairIKiS5_EEEEEERNS3_6vectorINS9_IS2_S2_EENS8_ISG_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：2452 行

```asm
00000000003c518c	stp	x28, x27, [sp, #-0x60]!
00000000003c5190	stp	x26, x25, [sp, #0x10]
00000000003c5194	stp	x24, x23, [sp, #0x20]
00000000003c5198	stp	x22, x21, [sp, #0x30]
00000000003c519c	stp	x20, x19, [sp, #0x40]
00000000003c51a0	stp	x29, x30, [sp, #0x50]
00000000003c51a4	add	x29, sp, #0x50
00000000003c51a8	sub	sp, sp, #0x560
00000000003c51ac	mov	x22, x3
00000000003c51b0	str	x2, [sp, #0x10]
00000000003c51b4	mov	x24, x1
00000000003c51b8	mov	x21, x0
00000000003c51bc	adrp	x8, 1503 ; 0x9a4000
00000000003c51c0	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003c51c4	ldr	x8, [x8]
00000000003c51c8	stur	x8, [x29, #-0x60]
00000000003c51cc	mov	w0, #0x1b8
00000000003c51d0	bl	0x889298 ; symbol stub for: __Znwm
00000000003c51d4	mov	x19, x0
00000000003c51d8	ldr	w8, [x21, #0x18]
00000000003c51dc	add	w20, w8, #0x1
00000000003c51e0	str	x21, [sp, #0x18]
00000000003c51e4	str	w20, [x21, #0x18]
00000000003c51e8	adrp	x1, 1360 ; 0x915000
00000000003c51ec	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000003c51f0	add	x0, sp, #0xd0
00000000003c51f4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003c51f8	add	x2, sp, #0xd0
00000000003c51fc	mov	x0, x19
00000000003c5200	mov	x1, x20
00000000003c5204	bl	__ZN7CDXTextC1EiRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003c5208	ldrsb	w8, [sp, #0xe7]
00000000003c520c	tbz	w8, #0x1f, 0x3c5218
00000000003c5210	ldr	x0, [sp, #0xd0]
00000000003c5214	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003c5218	ldp	x21, x8, [x24, #0x10]
00000000003c521c	cmp	x21, x8
00000000003c5220	b.eq	0x3c5b04
00000000003c5224	mov	x25, #0x0
00000000003c5228	mov	w23, #0x0
00000000003c522c	add	x8, x22, #0x10
00000000003c5230	str	x8, [sp, #0x8]
00000000003c5234	adrp	x27, 1529 ; 0x9be000
00000000003c5238	add	x27, x27, #0x938
00000000003c523c	ldr	x1, [x21]
00000000003c5240	ldr	w8, [x1, #0x8]
00000000003c5244	cmp	w8, #0x2f
00000000003c5248	b.le	0x3c52c4
00000000003c524c	cmp	w8, #0x30
00000000003c5250	b.eq	0x3c52f4
00000000003c5254	cmp	w8, #0x58
00000000003c5258	b.eq	0x3c536c
00000000003c525c	cmp	w8, #0xfc
00000000003c5260	b.ne	0x3c53bc
00000000003c5264	mov	x0, x1
00000000003c5268	mov	x1, x27
00000000003c526c	adrp	x2, 1554 ; 0x9d7000
00000000003c5270	add	x2, x2, #0x7e0
00000000003c5274	mov	x3, #0x0
00000000003c5278	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003c527c	cbz	x0, 0x3c53bc
00000000003c5280	add	x8, x0, #0x30
00000000003c5284	ldrsb	w9, [x0, #0x47]
00000000003c5288	tbnz	w9, #0x1f, 0x3c53d0
00000000003c528c	and	w9, w9, #0xff
00000000003c5290	cmp	w9, #0x6
00000000003c5294	b.lo	0x3c53bc
00000000003c5298	ldrb	w9, [x8]
00000000003c529c	cmp	w9, #0x53
00000000003c52a0	b.ne	0x3c53bc
00000000003c52a4	ldrb	w9, [x0, #0x31]
00000000003c52a8	cmp	w9, #0x4d
00000000003c52ac	b.ne	0x3c53bc
00000000003c52b0	ldrb	w9, [x0, #0x32]
00000000003c52b4	cmp	w9, #0x4d
00000000003c52b8	b.ne	0x3c53bc
00000000003c52bc	ldrb	w9, [x0, #0x33]
00000000003c52c0	b	0x3c5408
00000000003c52c4	cmp	w8, #0xd
00000000003c52c8	b.eq	0x3c538c
00000000003c52cc	cmp	w8, #0x15
00000000003c52d0	b.ne	0x3c53bc
00000000003c52d4	mov	x0, x1
00000000003c52d8	mov	x1, x27
00000000003c52dc	adrp	x2, 1554 ; 0x9d7000
00000000003c52e0	add	x2, x2, #0xc60
00000000003c52e4	mov	x3, #0x0
00000000003c52e8	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003c52ec	mov	x25, x0
00000000003c52f0	b	0x3c53bc
00000000003c52f4	mov	x0, x1
00000000003c52f8	mov	x1, x27
00000000003c52fc	adrp	x2, 1554 ; 0x9d7000
00000000003c5300	add	x2, x2, #0x708
00000000003c5304	mov	x3, #0x0
00000000003c5308	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003c530c	cbz	x0, 0x3c53bc
00000000003c5310	mov	x1, x0
00000000003c5314	ldr	w9, [x1, #0x2c]!
00000000003c5318	mov	x26, x1
00000000003c531c	ldr	w8, [x26, #0x4]!
00000000003c5320	cmp	w9, w8
00000000003c5324	b.eq	0x3c53bc
00000000003c5328	cmn	w9, #0x1
00000000003c532c	b.eq	0x3c54c8
00000000003c5330	str	x1, [sp, #0xd0]
00000000003c5334	add	x3, sp, #0xd0
00000000003c5338	add	x4, sp, #0x340
00000000003c533c	ldr	x0, [sp, #0x10]
00000000003c5340	adrp	x2, 1503 ; 0x9a4000
00000000003c5344	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003c5348	bl	__ZNSt3__16__treeINS_12__value_typeIiP12MDLSketchObjEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000003c534c	ldr	x20, [x0, #0x28]
00000000003c5350	ldp	x9, x8, [x22, #0x8]
00000000003c5354	cmp	x9, x8
00000000003c5358	b.hs	0x3c5424
00000000003c535c	stp	x20, x24, [x9]
00000000003c5360	add	x8, x9, #0x10
00000000003c5364	str	x8, [x22, #0x8]
00000000003c5368	b	0x3c54c4
00000000003c536c	ldr	x0, [sp, #0x18]
00000000003c5370	bl	__ZN11SketchToCDX13GetColorIndexEP12MDLSketchObj
00000000003c5374	mov	x23, x0
00000000003c5378	ldr	w8, [x19, #0xf0]
00000000003c537c	orr	w8, w8, #0x10
00000000003c5380	str	w8, [x19, #0xf0]
00000000003c5384	strh	w0, [x19, #0x5a]
00000000003c5388	b	0x3c53bc
00000000003c538c	mov	x0, x1
00000000003c5390	mov	x1, x27
00000000003c5394	adrp	x2, 1554 ; 0x9d7000
00000000003c5398	add	x2, x2, #0xb88
00000000003c539c	mov	x3, #0x0
00000000003c53a0	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003c53a4	cbz	x0, 0x3c53bc
00000000003c53a8	bl	__ZNK13MDLSketchRect9AsCDXRectEv
00000000003c53ac	ldr	w8, [x19, #0xf0]
00000000003c53b0	orr	w8, w8, #0x4
00000000003c53b4	str	w8, [x19, #0xf0]
00000000003c53b8	stp	x0, x1, [x19, #0x48]
00000000003c53bc	add	x21, x21, #0x8
00000000003c53c0	ldr	x8, [x24, #0x18]
00000000003c53c4	cmp	x21, x8
00000000003c53c8	b.ne	0x3c523c
00000000003c53cc	b	0x3c55b4
00000000003c53d0	ldr	x9, [x0, #0x38]
00000000003c53d4	cmp	x9, #0x5
00000000003c53d8	b.ls	0x3c53bc
00000000003c53dc	ldr	x8, [x8]
00000000003c53e0	ldrb	w9, [x8]
00000000003c53e4	cmp	w9, #0x53
00000000003c53e8	b.ne	0x3c53bc
00000000003c53ec	ldrb	w9, [x8, #0x1]
00000000003c53f0	cmp	w9, #0x4d
00000000003c53f4	b.ne	0x3c53bc
00000000003c53f8	ldrb	w9, [x8, #0x2]
00000000003c53fc	cmp	w9, #0x4d
00000000003c5400	b.ne	0x3c53bc
00000000003c5404	ldrb	w9, [x8, #0x3]
00000000003c5408	cmp	w9, #0x58
00000000003c540c	b.ne	0x3c53bc
00000000003c5410	ldrb	w8, [x8, #0x4]
00000000003c5414	cmp	w8, #0x3a
00000000003c5418	b.ne	0x3c53bc
00000000003c541c	strb	wzr, [x19, #0x64]
00000000003c5420	b	0x3c53bc
00000000003c5424	ldr	x10, [x22]
00000000003c5428	sub	x9, x9, x10
00000000003c542c	asr	x28, x9, #4
00000000003c5430	add	x9, x28, #0x1
00000000003c5434	lsr	x11, x9, #60
00000000003c5438	cbnz	x11, 0x3c74d8
00000000003c543c	sub	x8, x8, x10
00000000003c5440	asr	x10, x8, #3
00000000003c5444	cmp	x10, x9
00000000003c5448	csel	x9, x10, x9, hi
00000000003c544c	mov	x10, #0x7ffffffffffffff0
00000000003c5450	cmp	x8, x10
00000000003c5454	mov	x8, #0xfffffffffffffff
00000000003c5458	csel	x1, x9, x8, lo
00000000003c545c	cbz	x1, 0x3c546c
00000000003c5460	ldr	x0, [sp, #0x8]
00000000003c5464	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_4pairIPK12MDLSketchObjS5_EEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
00000000003c5468	b	0x3c5470
00000000003c546c	mov	x0, #0x0
00000000003c5470	add	x9, x0, x28, lsl #4
00000000003c5474	stp	x20, x24, [x9]
00000000003c5478	ldp	x11, x8, [x22]
00000000003c547c	mov	x10, x9
00000000003c5480	cmp	x8, x11
00000000003c5484	b.eq	0x3c54a8
00000000003c5488	ldur	q0, [x8, #-0x10]
00000000003c548c	stur	q0, [x10, #-0x10]
00000000003c5490	sub	x10, x10, #0x10
00000000003c5494	sub	x12, x8, #0x10
00000000003c5498	mov	x8, x12
00000000003c549c	cmp	x12, x11
00000000003c54a0	b.ne	0x3c5488
00000000003c54a4	ldr	x8, [x22]
00000000003c54a8	add	x11, x0, x1, lsl #4
00000000003c54ac	add	x9, x9, #0x10
00000000003c54b0	stp	x10, x9, [x22]
00000000003c54b4	str	x11, [x22, #0x10]
00000000003c54b8	cbz	x8, 0x3c54c4
00000000003c54bc	mov	x0, x8
00000000003c54c0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003c54c4	ldr	w8, [x26]
00000000003c54c8	cmn	w8, #0x1
00000000003c54cc	b.eq	0x3c53bc
00000000003c54d0	str	x26, [sp, #0xd0]
00000000003c54d4	add	x3, sp, #0xd0
00000000003c54d8	add	x4, sp, #0x340
00000000003c54dc	ldr	x0, [sp, #0x10]
00000000003c54e0	mov	x1, x26
00000000003c54e4	adrp	x2, 1503 ; 0x9a4000
00000000003c54e8	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003c54ec	bl	__ZNSt3__16__treeINS_12__value_typeIiP12MDLSketchObjEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000003c54f0	ldr	x20, [x0, #0x28]
00000000003c54f4	ldp	x9, x8, [x22, #0x8]
00000000003c54f8	cmp	x9, x8
00000000003c54fc	b.hs	0x3c5510
00000000003c5500	stp	x24, x20, [x9]
00000000003c5504	add	x8, x9, #0x10
00000000003c5508	str	x8, [x22, #0x8]
00000000003c550c	b	0x3c53bc
00000000003c5510	ldr	x10, [x22]
00000000003c5514	sub	x9, x9, x10
00000000003c5518	asr	x26, x9, #4
00000000003c551c	add	x9, x26, #0x1
00000000003c5520	lsr	x11, x9, #60
00000000003c5524	cbnz	x11, 0x3c74e4
00000000003c5528	sub	x8, x8, x10
00000000003c552c	asr	x10, x8, #3
00000000003c5530	cmp	x10, x9
00000000003c5534	csel	x9, x10, x9, hi
00000000003c5538	mov	x10, #0x7ffffffffffffff0
00000000003c553c	cmp	x8, x10
00000000003c5540	mov	x8, #0xfffffffffffffff
00000000003c5544	csel	x1, x9, x8, lo
00000000003c5548	cbz	x1, 0x3c5558
00000000003c554c	ldr	x0, [sp, #0x8]
00000000003c5550	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_4pairIPK12MDLSketchObjS5_EEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
00000000003c5554	b	0x3c555c
00000000003c5558	mov	x0, #0x0
00000000003c555c	add	x9, x0, x26, lsl #4
00000000003c5560	stp	x24, x20, [x9]
00000000003c5564	ldp	x11, x8, [x22]
00000000003c5568	mov	x10, x9
00000000003c556c	cmp	x8, x11
00000000003c5570	b.eq	0x3c5594
; ... (truncated 2202 instructions)
```

### `SketchToCDX::SketchToCDX(MDLSketchFile const*)`

- **符号原名**：`__ZN11SketchToCDXC2EPK13MDLSketchFile`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1738 行

```asm
00000000003b6f1c	stp	x28, x27, [sp, #-0x60]!
00000000003b6f20	stp	x26, x25, [sp, #0x10]
00000000003b6f24	stp	x24, x23, [sp, #0x20]
00000000003b6f28	stp	x22, x21, [sp, #0x30]
00000000003b6f2c	stp	x20, x19, [sp, #0x40]
00000000003b6f30	stp	x29, x30, [sp, #0x50]
00000000003b6f34	add	x29, sp, #0x50
00000000003b6f38	sub	sp, sp, #0x420
00000000003b6f3c	mov	x19, x0
00000000003b6f40	adrp	x8, 1518 ; 0x9a4000
00000000003b6f44	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003b6f48	ldr	x8, [x8]
00000000003b6f4c	stur	x8, [x29, #-0x68]
00000000003b6f50	str	x1, [x0]
00000000003b6f54	mov	x20, x0
00000000003b6f58	str	xzr, [x20, #0x28]!
00000000003b6f5c	mov	x21, x0
00000000003b6f60	str	x20, [x21, #0x20]!
00000000003b6f64	str	xzr, [x0, #0x30]
00000000003b6f68	mov	x8, x0
00000000003b6f6c	str	xzr, [x8, #0x40]!
00000000003b6f70	mov	x9, x0
00000000003b6f74	str	x8, [sp, #0x80]
00000000003b6f78	str	x8, [x9, #0x38]!
00000000003b6f7c	str	x9, [sp, #0x20]
00000000003b6f80	mov	x22, x0
00000000003b6f84	str	xzr, [x22, #0x50]!
00000000003b6f88	str	xzr, [x0, #0x48]
00000000003b6f8c	stp	xzr, xzr, [x0, #0x58]
00000000003b6f90	mov	x8, x0
00000000003b6f94	str	xzr, [x8, #0x70]!
00000000003b6f98	mov	x9, x0
00000000003b6f9c	str	x8, [sp, #0x90]
00000000003b6fa0	str	x8, [x9, #0x68]!
00000000003b6fa4	str	x9, [sp, #0x28]
00000000003b6fa8	str	xzr, [x0, #0x78]
00000000003b6fac	movi.2d	v0, #0000000000000000
00000000003b6fb0	mov	x8, x0
00000000003b6fb4	str	q0, [x8, #0x80]!
00000000003b6fb8	str	x8, [sp]
00000000003b6fbc	stp	xzr, xzr, [x0, #0x120]
00000000003b6fc0	stp	q0, q0, [x0, #0x90]
00000000003b6fc4	stp	q0, q0, [x0, #0xb0]
00000000003b6fc8	stp	q0, q0, [x0, #0xd0]
00000000003b6fcc	str	xzr, [x0, #0xf0]
00000000003b6fd0	mov	w8, #0x1
00000000003b6fd4	mov	x11, x0
00000000003b6fd8	str	w8, [x11, #0x18]!
00000000003b6fdc	add	x8, x0, #0x120
00000000003b6fe0	stp	xzr, x8, [x11, #0xf8]
00000000003b6fe4	add	x8, x11, #0x120
00000000003b6fe8	stp	x8, xzr, [x11, #0x118]
00000000003b6fec	add	x8, x11, #0x138
00000000003b6ff0	stp	xzr, xzr, [x11, #0x138]
00000000003b6ff4	stp	xzr, x8, [x11, #0x128]
00000000003b6ff8	add	x8, x11, #0x150
00000000003b6ffc	stp	xzr, xzr, [x11, #0x150]
00000000003b7000	str	x8, [x11, #0x148]
00000000003b7004	stur	xzr, [x11, #-0x10]
00000000003b7008	strh	wzr, [x11, #0xe8]
00000000003b700c	str	wzr, [x11, #0x160]
00000000003b7010	str	xzr, [x11, #0xf0]
00000000003b7014	adrp	x8, 1583 ; 0x9e6000
00000000003b7018	ldr	w8, [x8, #0x708]
00000000003b701c	mov	w9, #0x4e4
00000000003b7020	mov	w10, #0x2710
00000000003b7024	cmp	w8, #0x0
00000000003b7028	csel	w8, w10, w9, eq
00000000003b702c	stp	w8, wzr, [x11, #0xe0]
00000000003b7030	str	x11, [sp, #0x88]
00000000003b7034	mov	w0, #0x2b8
00000000003b7038	stp	x21, x20, [sp, #0x10]
00000000003b703c	str	x22, [sp, #0x8]
00000000003b7040	bl	0x889298 ; symbol stub for: __Znwm
00000000003b7044	mov	x23, x0
00000000003b7048	mov	w1, #0x0
00000000003b704c	bl	__ZN11CDXDocumentC1Ei
00000000003b7050	str	x23, [sp, #0x40]
00000000003b7054	str	x23, [x19, #0x8]
00000000003b7058	mov	w0, #0xf8
00000000003b705c	bl	0x889298 ; symbol stub for: __Znwm
00000000003b7060	mov	x21, x0
00000000003b7064	mov	w1, #0x0
00000000003b7068	bl	__ZN7CDXPageC1Ei
00000000003b706c	str	x21, [x19, #0x10]
00000000003b7070	ldr	x0, [sp, #0x40]
00000000003b7074	mov	x1, x21
00000000003b7078	bl	__ZN9CDXObject8AddChildEPS_
00000000003b707c	ldr	x3, [x19]
00000000003b7080	ldp	x25, x8, [x3, #0x10]
00000000003b7084	cmp	x25, x8
00000000003b7088	b.eq	0x3b7170
00000000003b708c	adrp	x20, 1543 ; 0x9be000
00000000003b7090	add	x20, x20, #0x938
00000000003b7094	adrp	x21, 1568 ; 0x9d7000
00000000003b7098	add	x21, x21, #0xaf8
00000000003b709c	ldr	x22, [x25]
00000000003b70a0	ldr	w8, [x22, #0x8]
00000000003b70a4	cmp	w8, #0x59
00000000003b70a8	b.eq	0x3b7150
00000000003b70ac	cmp	w8, #0x58
00000000003b70b0	b.eq	0x3b7124
00000000003b70b4	cmp	w8, #0xb
00000000003b70b8	b.ne	0x3b715c
00000000003b70bc	mov	x0, x22
00000000003b70c0	mov	x1, x20
00000000003b70c4	mov	x2, x21
00000000003b70c8	mov	x3, #0x0
00000000003b70cc	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003b70d0	cbz	x0, 0x3b715c
00000000003b70d4	mov	x24, x0
00000000003b70d8	mov	x0, x19
00000000003b70dc	mov	x1, x22
00000000003b70e0	bl	__ZN11SketchToCDX12GetFontIndexEP12MDLSketchObj
00000000003b70e4	ldr	x8, [x19, #0x8]
00000000003b70e8	strh	w0, [x8, #0x110]
00000000003b70ec	ldrh	w9, [x24, #0x50]
00000000003b70f0	strh	w9, [x8, #0x112]
00000000003b70f4	ldr	d0, [x24, #0x48]
00000000003b70f8	fadd	d0, d0, d0
00000000003b70fc	fcvtzs	w10, d0
00000000003b7100	strh	w10, [x8, #0x114]
00000000003b7104	ldr	w11, [x8, #0x228]
00000000003b7108	strh	w0, [x8, #0x108]
00000000003b710c	orr	w9, w9, #0x60
00000000003b7110	strh	w9, [x8, #0x10a]
00000000003b7114	strh	w10, [x8, #0x10c]
00000000003b7118	orr	w9, w11, #0x180
00000000003b711c	str	w9, [x8, #0x228]
00000000003b7120	b	0x3b715c
00000000003b7124	mov	x0, x19
00000000003b7128	mov	x1, x22
00000000003b712c	bl	__ZN11SketchToCDX13GetColorIndexEP12MDLSketchObj
00000000003b7130	ldr	x8, [x19, #0x8]
00000000003b7134	strh	w0, [x8, #0x10e]
00000000003b7138	ldr	x1, [x25]
00000000003b713c	mov	x0, x19
00000000003b7140	bl	__ZN11SketchToCDX13GetColorIndexEP12MDLSketchObj
00000000003b7144	ldr	x8, [x19, #0x8]
00000000003b7148	strh	w0, [x8, #0x116]
00000000003b714c	b	0x3b715c
00000000003b7150	mov	x0, x19
00000000003b7154	mov	x1, x22
00000000003b7158	bl	__ZN11SketchToCDX13GetColorIndexEP12MDLSketchObj
00000000003b715c	add	x25, x25, #0x8
00000000003b7160	ldr	x3, [x19]
00000000003b7164	ldr	x8, [x3, #0x18]
00000000003b7168	cmp	x25, x8
00000000003b716c	b.ne	0x3b709c
00000000003b7170	ldr	x1, [x19, #0x10]
00000000003b7174	mov	x0, x19
00000000003b7178	mov	x2, x1
00000000003b717c	mov	w4, #0x0
00000000003b7180	mov	w5, #0x0
00000000003b7184	mov	x6, #0x0
00000000003b7188	mov	x7, #0x0
00000000003b718c	bl	__ZN11SketchToCDX13ReadBegsketchEP9CDXObjectS1_PK12MDLSketchObjbbP7CDXNodePNSt3__13setIS6_NS7_4lessIS6_EENS7_9allocatorIS6_EEEE
00000000003b7190	mov	x0, x19
00000000003b7194	bl	__ZN11SketchToCDX15AddAttachedDataEv
00000000003b7198	ldr	x20, [x19, #0x10]
00000000003b719c	mov	x0, x20
00000000003b71a0	mov	w1, #0x8003
00000000003b71a4	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
00000000003b71a8	mov	x22, x0
00000000003b71ac	mov	x21, x1
00000000003b71b0	cmp	x0, x1
00000000003b71b4	b.eq	0x3b7240
00000000003b71b8	adrp	x25, 1566 ; 0x9d5000
00000000003b71bc	add	x25, x25, #0x3e0
00000000003b71c0	adrp	x26, 1566 ; 0x9d5000
00000000003b71c4	add	x26, x26, #0x1e0
00000000003b71c8	ldr	x0, [x22, #0x28]
00000000003b71cc	cbz	x0, 0x3b7240
00000000003b71d0	mov	x1, x25
00000000003b71d4	mov	x2, x26
00000000003b71d8	mov	x3, #0x0
00000000003b71dc	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003b71e0	ldr	x1, [sp, #0x88]
00000000003b71e4	bl	__Z35BreakDiscontinuousSetsIntoFragmentsP11CDXFragmentRi
00000000003b71e8	cbz	x0, 0x3b720c
00000000003b71ec	mov	x0, x20
00000000003b71f0	mov	w1, #0x8003
00000000003b71f4	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
00000000003b71f8	mov	x22, x0
00000000003b71fc	mov	x21, x1
00000000003b7200	cmp	x0, x1
00000000003b7204	b.ne	0x3b7238
00000000003b7208	b	0x3b7240
00000000003b720c	ldr	x8, [x22, #0x8]
00000000003b7210	cbz	x8, 0x3b7224
00000000003b7214	mov	x22, x8
00000000003b7218	ldr	x8, [x8]
00000000003b721c	cbnz	x8, 0x3b7214
00000000003b7220	b	0x3b7238
00000000003b7224	mov	x8, x22
00000000003b7228	ldr	x22, [x22, #0x10]
00000000003b722c	ldr	x9, [x22]
00000000003b7230	cmp	x9, x8
00000000003b7234	b.ne	0x3b7224
00000000003b7238	cmp	x22, x21
00000000003b723c	b.ne	0x3b71c8
00000000003b7240	ldp	x0, x1, [x19, #0x80]
00000000003b7244	cmp	x0, x1
00000000003b7248	b.eq	0x3b728c
00000000003b724c	add	x2, sp, #0x2c8
00000000003b7250	bl	0x8890e8 ; symbol stub for: __ZNSt3__16__sortIRNS_6__lessIiiEEPiEEvT0_S5_T_
00000000003b7254	ldp	x9, x8, [x19, #0x80]
00000000003b7258	sub	x8, x8, x9
00000000003b725c	asr	x8, x8, #1
00000000003b7260	and	x8, x8, #0xfffffffffffffffc
00000000003b7264	ldr	w8, [x9, x8]
00000000003b7268	scvtf	d0, w8
00000000003b726c	fmov	d1, #10.00000000
00000000003b7270	fdiv	d0, d0, d1
00000000003b7274	fcvtzs	w8, d0, #0x10
00000000003b7278	ldr	x9, [x19, #0x8]
00000000003b727c	str	w8, [x9, #0x11c]
00000000003b7280	ldr	w8, [x9, #0x228]
00000000003b7284	orr	w8, w8, #0x400
00000000003b7288	str	w8, [x9, #0x228]
00000000003b728c	ldp	x0, x1, [x19, #0x98]
00000000003b7290	cmp	x0, x1
00000000003b7294	b.eq	0x3b72d8
00000000003b7298	add	x2, sp, #0x2c8
00000000003b729c	bl	0x8890e8 ; symbol stub for: __ZNSt3__16__sortIRNS_6__lessIiiEEPiEEvT0_S5_T_
00000000003b72a0	ldp	x9, x8, [x19, #0x98]
00000000003b72a4	sub	x8, x8, x9
00000000003b72a8	asr	x8, x8, #1
00000000003b72ac	and	x8, x8, #0xfffffffffffffffc
00000000003b72b0	ldr	w8, [x9, x8]
00000000003b72b4	scvtf	d0, w8
00000000003b72b8	fmov	d1, #10.00000000
00000000003b72bc	fdiv	d0, d0, d1
00000000003b72c0	fcvtzs	w8, d0, #0x10
00000000003b72c4	ldr	x9, [x19, #0x8]
00000000003b72c8	str	w8, [x9, #0x118]
00000000003b72cc	ldr	w8, [x9, #0x228]
00000000003b72d0	orr	w8, w8, #0x200
00000000003b72d4	str	w8, [x9, #0x228]
00000000003b72d8	ldp	x0, x1, [x19, #0xb0]
00000000003b72dc	cmp	x0, x1
00000000003b72e0	b.eq	0x3b731c
00000000003b72e4	add	x2, sp, #0x2c8
00000000003b72e8	bl	0x8890e8 ; symbol stub for: __ZNSt3__16__sortIRNS_6__lessIiiEEPiEEvT0_S5_T_
00000000003b72ec	ldp	x9, x8, [x19, #0xb0]
00000000003b72f0	sub	x8, x8, x9
00000000003b72f4	asr	x8, x8, #1
00000000003b72f8	and	x8, x8, #0xfffffffffffffffc
00000000003b72fc	ldr	w8, [x9, x8]
00000000003b7300	add	w8, w8, w8, lsl #2
; ... (truncated 1488 instructions)
```

### `SketchToCDX::MakeCDXGraphic(MDLSketchObj const*, MDLSketchObjType, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CDXArrow*, std::__1::map<int, MDLSketchObj*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, MDLSketchObj*>>>&, std::__1::vector<std::__1::pair<MDLSketchObj const*, MDLSketchObj const*>, std::__1::allocator<std::__1::pair<MDLSketchObj const*, MDLSketchObj const*>>>&)`

- **符号原名**：`__ZN11SketchToCDX14MakeCDXGraphicEPK12MDLSketchObj16MDLSketchObjTypeRKNSt3__112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEEP8CDXArrowRNS4_3mapIiPS0_NS4_4lessIiEENS8_INS4_4pairIKiSG_EEEEEERNS4_6vectorINSJ_IS2_S2_EENS8_ISQ_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1613 行

```asm
00000000003c0520	stp	d15, d14, [sp, #-0xa0]!
00000000003c0524	stp	d13, d12, [sp, #0x10]
00000000003c0528	stp	d11, d10, [sp, #0x20]
00000000003c052c	stp	d9, d8, [sp, #0x30]
00000000003c0530	stp	x28, x27, [sp, #0x40]
00000000003c0534	stp	x26, x25, [sp, #0x50]
00000000003c0538	stp	x24, x23, [sp, #0x60]
00000000003c053c	stp	x22, x21, [sp, #0x70]
00000000003c0540	stp	x20, x19, [sp, #0x80]
00000000003c0544	stp	x29, x30, [sp, #0x90]
00000000003c0548	add	x29, sp, #0x90
00000000003c054c	sub	sp, sp, #0x1c0
00000000003c0550	mov	x23, x6
00000000003c0554	str	x5, [sp, #0x80]
00000000003c0558	mov	x22, x4
00000000003c055c	mov	x26, x3
00000000003c0560	mov	x28, x2
00000000003c0564	mov	x24, x1
00000000003c0568	mov	x25, x0
00000000003c056c	mov	w0, #0x1c0
00000000003c0570	bl	0x889298 ; symbol stub for: __Znwm
00000000003c0574	mov	x19, x0
00000000003c0578	ldr	w8, [x25, #0x18]
00000000003c057c	add	w1, w8, #0x1
00000000003c0580	str	w1, [x25, #0x18]
00000000003c0584	bl	__ZN10CDXGraphicC1Ei
00000000003c0588	cmp	w28, #0xd
00000000003c058c	b.gt	0x3c05bc
00000000003c0590	sub	w8, w28, #0x2
00000000003c0594	cmp	w8, #0x5
00000000003c0598	b.hi	0x3c1b14
00000000003c059c	adrp	x9, 1443 ; 0x963000
00000000003c05a0	add	x9, x9, #0xe56
00000000003c05a4	adr	x10, #16
00000000003c05a8	ldrh	w11, [x9, x8, lsl #1]
00000000003c05ac	add	x10, x10, x11, lsl #2
00000000003c05b0	br	x10
00000000003c05b4	mov	w8, #0x3
00000000003c05b8	b	0x3c0634
00000000003c05bc	cmp	w28, #0x14
00000000003c05c0	b.gt	0x3c0618
00000000003c05c4	cmp	w28, #0xe
00000000003c05c8	b.eq	0x3c0630
00000000003c05cc	cmp	w28, #0x13
00000000003c05d0	b.ne	0x3c1b14
00000000003c05d4	ldrsb	w9, [x26, #0x17]
00000000003c05d8	and	w8, w9, #0xff
00000000003c05dc	tbnz	w9, #0x1f, 0x3c1b84
00000000003c05e0	cmp	w8, #0x3
00000000003c05e4	b.eq	0x3c1c00
00000000003c05e8	cmp	w8, #0x6
00000000003c05ec	b.ne	0x3c1c4c
00000000003c05f0	ldr	w9, [x26]
00000000003c05f4	mov	w10, #0x6843
00000000003c05f8	movk	w10, #0x7269, lsl #16
00000000003c05fc	eor	w9, w9, w10
00000000003c0600	ldrh	w10, [x26, #0x4]
00000000003c0604	mov	w11, #0x6c61
00000000003c0608	eor	w10, w10, w11
00000000003c060c	orr	w9, w9, w10
00000000003c0610	cbnz	w9, 0x3c1c4c
00000000003c0614	b	0x3c1c70
00000000003c0618	cmp	w28, #0x15
00000000003c061c	b.eq	0x3c1b70
00000000003c0620	cmp	w28, #0x18
00000000003c0624	b.ne	0x3c1b14
00000000003c0628	mov	w8, #0x2
00000000003c062c	b	0x3c0634
00000000003c0630	mov	w8, #0x1
00000000003c0634	str	w8, [x19, #0x138]
00000000003c0638	ldp	x20, x8, [x24, #0x10]
00000000003c063c	cmp	x20, x8
00000000003c0640	b.eq	0x3c1b14
00000000003c0644	stp	wzr, w28, [sp, #0x98]
00000000003c0648	str	x23, [sp, #0x88]
00000000003c064c	add	x9, x23, #0x10
00000000003c0650	add	x10, x22, #0x13c
00000000003c0654	add	x8, x25, #0xd8
00000000003c0658	stp	x10, x8, [sp, #0x58]
00000000003c065c	sub	x8, x29, #0xd0
00000000003c0660	add	x8, x8, #0x10
00000000003c0664	stp	x8, x9, [sp, #0x38]
00000000003c0668	add	x8, sp, #0x148
00000000003c066c	add	x9, x8, #0x10
00000000003c0670	add	x8, sp, #0x110
00000000003c0674	add	x8, x8, #0x10
00000000003c0678	stp	x8, x9, [sp, #0x28]
00000000003c067c	add	x8, sp, #0xd8
00000000003c0680	add	x9, x8, #0x10
00000000003c0684	add	x8, sp, #0xa0
00000000003c0688	add	x8, x8, #0x10
00000000003c068c	stp	x8, x9, [sp, #0x10]
00000000003c0690	adrp	x28, 1534 ; 0x9be000
00000000003c0694	add	x28, x28, #0x938
00000000003c0698	fmov	d10, #10.00000000
00000000003c069c	adrp	x8, 1437 ; 0x95d000
00000000003c06a0	ldr	d14, [x8, #0x328]
00000000003c06a4	adrp	x8, 1443 ; 0x963000
00000000003c06a8	ldr	d0, [x8, #0xcc0]
00000000003c06ac	str	d0, [sp, #0x50]
00000000003c06b0	adrp	x8, 1432 ; 0x958000
00000000003c06b4	ldr	d0, [x8, #0x828]
00000000003c06b8	str	d0, [sp, #0x48]
00000000003c06bc	adrp	x8, 1432 ; 0x958000
00000000003c06c0	ldr	d15, [x8, #0x3d0]
00000000003c06c4	adrp	x8, 1559 ; 0x9d7000
00000000003c06c8	add	x8, x8, #0x8d0
00000000003c06cc	add	x8, x8, #0x10
00000000003c06d0	str	x8, [sp, #0x20]
00000000003c06d4	adrp	x8, 1443 ; 0x963000
00000000003c06d8	ldr	d13, [x8, #0xcc8]
00000000003c06dc	adrp	x8, 1443 ; 0x963000
00000000003c06e0	ldr	d11, [x8, #0xcd0]
00000000003c06e4	fmov	d12, #20.00000000
00000000003c06e8	ldr	x1, [x20]
00000000003c06ec	ldr	w8, [x1, #0x8]
00000000003c06f0	cmp	w8, #0x2f
00000000003c06f4	b.le	0x3c0774
00000000003c06f8	cmp	w8, #0x57
00000000003c06fc	b.gt	0x3c0824
00000000003c0700	cmp	w8, #0x30
00000000003c0704	b.eq	0x3c0b44
00000000003c0708	cmp	w8, #0x38
00000000003c070c	b.eq	0x3c0aa4
00000000003c0710	cmp	w8, #0x54
00000000003c0714	b.ne	0x3c1afc
00000000003c0718	mov	x0, x1
00000000003c071c	mov	x1, x28
00000000003c0720	adrp	x2, 1559 ; 0x9d7000
00000000003c0724	add	x2, x2, #0x630
00000000003c0728	mov	x3, #0x0
00000000003c072c	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003c0730	cbz	x0, 0x3c1afc
00000000003c0734	ldr	w8, [x0, #0x2c]
00000000003c0738	cbz	w8, 0x3c1afc
00000000003c073c	ldr	w8, [sp, #0x9c]
00000000003c0740	sub	w8, w8, #0x2
00000000003c0744	cmp	w8, #0xc
00000000003c0748	b.hi	0x3c11c4
00000000003c074c	adrp	x11, 1443 ; 0x963000
00000000003c0750	add	x11, x11, #0xe8c
00000000003c0754	adr	x9, #16
00000000003c0758	ldrh	w10, [x11, x8, lsl #1]
00000000003c075c	add	x9, x9, x10, lsl #2
00000000003c0760	br	x9
00000000003c0764	ldr	w8, [x19, #0xe8]
00000000003c0768	orr	w8, w8, #0x1
00000000003c076c	str	w8, [x19, #0xe8]
00000000003c0770	b	0x3c13a8
00000000003c0774	sub	w8, w8, #0x5
00000000003c0778	cmp	w8, #0xb
00000000003c077c	b.hi	0x3c1afc
00000000003c0780	adrp	x11, 1443 ; 0x963000
00000000003c0784	add	x11, x11, #0xe62
00000000003c0788	adr	x9, #16
00000000003c078c	ldrh	w10, [x11, x8, lsl #1]
00000000003c0790	add	x9, x9, x10, lsl #2
00000000003c0794	br	x9
00000000003c0798	mov	x0, x1
00000000003c079c	mov	x1, x28
00000000003c07a0	adrp	x2, 1559 ; 0x9d7000
00000000003c07a4	add	x2, x2, #0x630
00000000003c07a8	mov	x3, #0x0
00000000003c07ac	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003c07b0	cbz	x0, 0x3c1afc
00000000003c07b4	mov	x21, x0
00000000003c07b8	ldp	x0, x1, [x25, #0xc8]
00000000003c07bc	cmp	x0, x1
00000000003c07c0	b.eq	0x3c0fa0
00000000003c07c4	sub	x2, x29, #0xd0
00000000003c07c8	bl	0x8890e8 ; symbol stub for: __ZNSt3__16__sortIRNS_6__lessIiiEEPiEEvT0_S5_T_
00000000003c07cc	ldr	w8, [x21, #0x2c]
00000000003c07d0	ldp	x10, x9, [x25, #0xc8]
00000000003c07d4	sub	x9, x9, x10
00000000003c07d8	asr	x9, x9, #1
00000000003c07dc	and	x9, x9, #0xfffffffffffffffc
00000000003c07e0	ldr	w9, [x10, x9]
00000000003c07e4	cmp	w8, w9
00000000003c07e8	b.le	0x3c1780
00000000003c07ec	ldr	w9, [sp, #0x9c]
00000000003c07f0	sub	w9, w9, #0x2
00000000003c07f4	cmp	w9, #0xc
00000000003c07f8	b.hi	0x3c15f8
00000000003c07fc	adrp	x12, 1443 ; 0x963000
00000000003c0800	add	x12, x12, #0xea6
00000000003c0804	adr	x10, #16
00000000003c0808	ldrh	w11, [x12, x9, lsl #1]
00000000003c080c	add	x10, x10, x11, lsl #2
00000000003c0810	br	x10
00000000003c0814	ldr	w9, [x19, #0xe8]
00000000003c0818	orr	w9, w9, #0x2
00000000003c081c	str	w9, [x19, #0xe8]
00000000003c0820	b	0x3c1780
00000000003c0824	cmp	w8, #0x58
00000000003c0828	b.eq	0x3c0bc0
00000000003c082c	cmp	w8, #0x59
00000000003c0830	b.eq	0x3c0afc
00000000003c0834	cmp	w8, #0xcd
00000000003c0838	b.ne	0x3c1afc
00000000003c083c	mov	x0, x24
00000000003c0840	mov	w1, #0x38
00000000003c0844	bl	__ZNK12MDLSketchObj9HasSubObjE11MDLSketchID
00000000003c0848	cbz	x0, 0x3c1afc
00000000003c084c	mov	x1, x28
00000000003c0850	adrp	x2, 1559 ; 0x9d7000
00000000003c0854	add	x2, x2, #0x630
00000000003c0858	mov	x3, #0x0
00000000003c085c	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003c0860	cbz	x0, 0x3c1afc
00000000003c0864	mov	x27, x0
00000000003c0868	ldr	w8, [x0, #0x2c]
00000000003c086c	str	w8, [sp, #0x90]
00000000003c0870	ldr	x0, [x20]
00000000003c0874	ldr	w8, [x0, #0x8]
00000000003c0878	mov	x1, x28
00000000003c087c	cmp	w8, #0x10
00000000003c0880	b.ne	0x3c0bec
00000000003c0884	adrp	x2, 1559 ; 0x9d7000
00000000003c0888	add	x2, x2, #0x948
00000000003c088c	mov	x3, #0x0
00000000003c0890	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003c0894	cbz	x0, 0x3c1afc
00000000003c0898	ldp	w27, w26, [x0, #0x2c]
00000000003c089c	ldp	w23, w21, [x0, #0x34]
00000000003c08a0	mov	x0, x24
00000000003c08a4	mov	w1, #0xd
00000000003c08a8	bl	__ZNK12MDLSketchObj9HasSubObjE11MDLSketchID
00000000003c08ac	cbz	x0, 0x3c1afc
00000000003c08b0	mov	x1, x28
00000000003c08b4	adrp	x2, 1559 ; 0x9d7000
00000000003c08b8	add	x2, x2, #0xb88
00000000003c08bc	mov	x3, #0x0
00000000003c08c0	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003c08c4	cbz	x0, 0x3c1afc
00000000003c08c8	bl	__ZNK13MDLSketchRect9AsCDXRectEv
00000000003c08cc	str	d15, [sp, #0x8]
00000000003c08d0	scvtf	d0, w27
00000000003c08d4	fdiv	d0, d0, d10
00000000003c08d8	fcvtzs	w12, d0, #0x10
00000000003c08dc	scvtf	d0, w26
00000000003c08e0	fdiv	d0, d0, d10
00000000003c08e4	fcvtzs	w13, d0, #0x10
00000000003c08e8	scvtf	d0, w23
00000000003c08ec	fdiv	d0, d0, d10
00000000003c08f0	fcvtzs	w23, d0, #0x10
00000000003c08f4	scvtf	d0, w21
00000000003c08f8	fdiv	d0, d0, d10
00000000003c08fc	fcvtzs	w26, d0, #0x10
00000000003c0900	lsr	x8, x0, #32
00000000003c0904	lsr	x9, x1, #32
; ... (truncated 1363 instructions)
```

### `SketchToCDX::MakeCDXNode(MDLSketchObj const*, std::__1::map<int, MDLSketchObj*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, MDLSketchObj*>>>&, std::__1::map<int, CDXNode*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, CDXNode*>>>&, CDXObject*, std::__1::vector<std::__1::pair<CDXNode*, std::__1::vector<MDLSketchObj*, std::__1::allocator<MDLSketchObj*>>>, std::__1::allocator<std::__1::pair<CDXNode*, std::__1::vector<MDLSketchObj*, std::__1::allocator<MDLSketchObj*>>>>>&)`

- **符号原名**：`__ZN11SketchToCDX11MakeCDXNodeEPK12MDLSketchObjRNSt3__13mapIiPS0_NS3_4lessIiEENS3_9allocatorINS3_4pairIKiS5_EEEEEERNS4_IiP7CDXNodeS7_NS8_INS9_ISA_SG_EEEEEEP9CDXObjectRNS3_6vectorINS9_ISG_NSN_IS5_NS8_IS5_EEEEEENS8_ISQ_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1381 行

```asm
00000000003be040	stp	d9, d8, [sp, #-0x70]!
00000000003be044	stp	x28, x27, [sp, #0x10]
00000000003be048	stp	x26, x25, [sp, #0x20]
00000000003be04c	stp	x24, x23, [sp, #0x30]
00000000003be050	stp	x22, x21, [sp, #0x40]
00000000003be054	stp	x20, x19, [sp, #0x50]
00000000003be058	stp	x29, x30, [sp, #0x60]
00000000003be05c	add	x29, sp, #0x60
00000000003be060	sub	sp, sp, #0x230
00000000003be064	mov	x21, x5
00000000003be068	str	x3, [sp, #0x70]
00000000003be06c	mov	x28, x2
00000000003be070	mov	x27, x1
00000000003be074	mov	x20, x0
00000000003be078	stp	xzr, xzr, [x29, #-0x90]
00000000003be07c	stur	xzr, [x29, #-0x80]
00000000003be080	stp	xzr, xzr, [x29, #-0xa8]
00000000003be084	stur	xzr, [x29, #-0x98]
00000000003be088	mov	w0, #0x268
00000000003be08c	bl	0x889298 ; symbol stub for: __Znwm
00000000003be090	mov	x19, x0
00000000003be094	ldr	w8, [x20, #0x18]
00000000003be098	add	w1, w8, #0x1
00000000003be09c	str	w1, [x20, #0x18]
00000000003be0a0	bl	__ZN7CDXNodeC1Ei
00000000003be0a4	mov	w8, #0x1
00000000003be0a8	str	w8, [x19, #0x17c]
00000000003be0ac	ldp	x26, x8, [x27, #0x10]
00000000003be0b0	cmp	x26, x8
00000000003be0b4	str	x19, [sp, #0xb0]
00000000003be0b8	b.eq	0x3bf188
00000000003be0bc	str	wzr, [sp, #0x90]
00000000003be0c0	stp	xzr, xzr, [sp, #0x98]
00000000003be0c4	str	wzr, [sp, #0xbc]
00000000003be0c8	str	wzr, [sp, #0xac]
00000000003be0cc	add	x8, sp, #0xc8
00000000003be0d0	add	x10, x8, #0x10
00000000003be0d4	add	x9, sp, #0xe0
00000000003be0d8	add	x8, x9, #0x8
00000000003be0dc	stp	x8, x21, [sp, #0x60]
00000000003be0e0	add	x8, x20, #0x80
00000000003be0e4	str	x8, [sp, #0x40]
00000000003be0e8	add	x8, x20, #0x90
00000000003be0ec	str	x8, [sp, #0x18]
00000000003be0f0	add	x8, x20, #0x38
00000000003be0f4	stp	x8, x10, [sp, #0x50]
00000000003be0f8	sub	x8, x29, #0xa8
00000000003be0fc	add	x8, x8, #0x10
00000000003be100	str	x8, [sp, #0x88]
00000000003be104	add	x8, x19, #0x1a0
00000000003be108	str	x8, [sp, #0x78]
00000000003be10c	adrp	x8, 1562 ; 0x9d8000
00000000003be110	add	x8, x8, #0x6c8
00000000003be114	add	x10, x19, #0x144
00000000003be118	str	x10, [sp, #0x48]
00000000003be11c	ldr	x10, [x8]
00000000003be120	ldr	x8, [x8, #0x18]
00000000003be124	stp	x8, x10, [sp, #0x30]
00000000003be128	add	x8, x9, #0x70
00000000003be12c	str	x8, [sp, #0x28]
00000000003be130	adrp	x21, 1445 ; 0x963000
00000000003be134	add	x21, x21, #0xd74
00000000003be138	fmov	d8, #10.00000000
00000000003be13c	adrp	x8, 1562 ; 0x9d8000
00000000003be140	add	x8, x8, #0x750
00000000003be144	add	x8, x8, #0x10
00000000003be148	str	x8, [sp, #0x20]
00000000003be14c	mov	w8, #-0x1
00000000003be150	str	w8, [sp, #0x94]
00000000003be154	mov	w8, #-0x1
00000000003be158	str	w8, [sp, #0xb8]
00000000003be15c	mov	w8, #-0x1
00000000003be160	str	w8, [sp, #0x84]
00000000003be164	ldr	x25, [x26]
00000000003be168	cbz	x25, 0x3be1c8
00000000003be16c	mov	x0, x25
00000000003be170	adrp	x22, 1536 ; 0x9be000
00000000003be174	add	x22, x22, #0x938
00000000003be178	mov	x1, x22
00000000003be17c	adrp	x2, 1561 ; 0x9d7000
00000000003be180	add	x2, x2, #0x630
00000000003be184	mov	x3, #0x0
00000000003be188	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003be18c	mov	x24, x0
00000000003be190	mov	x0, x25
00000000003be194	mov	x1, x22
00000000003be198	adrp	x2, 1561 ; 0x9d7000
00000000003be19c	add	x2, x2, #0x6c0
00000000003be1a0	mov	x3, #0x0
00000000003be1a4	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003be1a8	mov	x23, x0
00000000003be1ac	mov	x0, x25
00000000003be1b0	mov	x1, x22
00000000003be1b4	adrp	x2, 1561 ; 0x9d7000
00000000003be1b8	add	x2, x2, #0x7e0
00000000003be1bc	mov	x3, #0x0
00000000003be1c0	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003be1c4	b	0x3be1d4
00000000003be1c8	mov	x23, #0x0
00000000003be1cc	mov	x24, #0x0
00000000003be1d0	mov	x0, #0x0
00000000003be1d4	ldr	w8, [x25, #0x8]
00000000003be1d8	cmp	w8, #0x4d
00000000003be1dc	b.gt	0x3be238
00000000003be1e0	sub	w9, w8, #0xb
00000000003be1e4	cmp	w9, #0x31
00000000003be1e8	b.hi	0x3bf09c
00000000003be1ec	adr	x10, #16
00000000003be1f0	ldrh	w11, [x21, x9, lsl #1]
00000000003be1f4	add	x10, x10, x11, lsl #2
00000000003be1f8	br	x10
00000000003be1fc	cbz	x24, 0x3bf09c
00000000003be200	sub	w8, w8, #0x1b
00000000003be204	cmp	w8, #0x3
00000000003be208	b.hi	0x3bf09c
00000000003be20c	adrp	x11, 1445 ; 0x963000
00000000003be210	add	x11, x11, #0xe02
00000000003be214	adr	x9, #16
00000000003be218	ldrh	w10, [x11, x8, lsl #1]
00000000003be21c	add	x9, x9, x10, lsl #2
00000000003be220	br	x9
00000000003be224	ldr	w8, [x24, #0x2c]
00000000003be228	mov	w9, #-0x10000000
00000000003be22c	add	w8, w9, w8, lsl #24
00000000003be230	str	w8, [x19, #0x138]
00000000003be234	b	0x3bf09c
00000000003be238	cmp	w8, #0x61
00000000003be23c	b.gt	0x3be2b8
00000000003be240	cmp	w8, #0x4f
00000000003be244	b.le	0x3be2e8
00000000003be248	cmp	w8, #0x50
00000000003be24c	b.eq	0x3beac0
00000000003be250	cmp	w8, #0x58
00000000003be254	b.eq	0x3bea8c
00000000003be258	cmp	w8, #0x60
00000000003be25c	ccmp	x23, #0x0, #0x4, eq
00000000003be260	b.eq	0x3bf09c
00000000003be264	ldr	w8, [x23, #0x2c]
00000000003be268	str	w8, [sp, #0xc8]
00000000003be26c	add	x8, sp, #0xc8
00000000003be270	str	x8, [sp, #0xe0]
00000000003be274	add	x1, sp, #0xc8
00000000003be278	add	x3, sp, #0xe0
00000000003be27c	add	x4, sp, #0xc0
00000000003be280	ldr	x0, [sp, #0x50]
00000000003be284	adrp	x2, 1510 ; 0x9a4000
00000000003be288	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003be28c	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS3_IS6_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
00000000003be290	mov	x23, x0
00000000003be294	ldr	w22, [x19, #0x8]
00000000003be298	ldr	x10, [x0, #0x30]
00000000003be29c	mov	x8, x0
00000000003be2a0	ldr	x11, [x8, #0x38]!
00000000003be2a4	cmp	x10, x11
00000000003be2a8	b.hs	0x3bec18
00000000003be2ac	str	w22, [x10], #0x4
00000000003be2b0	str	x10, [x23, #0x30]
00000000003be2b4	b	0x3bf09c
00000000003be2b8	cmp	w8, #0xe7
00000000003be2bc	b.le	0x3be304
00000000003be2c0	cmp	w8, #0xe8
00000000003be2c4	b.eq	0x3bead0
00000000003be2c8	cmp	w8, #0xeb
00000000003be2cc	b.eq	0x3beab4
00000000003be2d0	cmp	w8, #0x101
00000000003be2d4	ldr	w8, [sp, #0xbc]
00000000003be2d8	mov	w9, #0x1
00000000003be2dc	csel	w8, w9, w8, eq
00000000003be2e0	str	w8, [sp, #0xbc]
00000000003be2e4	b	0x3bf09c
00000000003be2e8	cmp	w8, #0x4e
00000000003be2ec	b.eq	0x3bea34
00000000003be2f0	cmp	w8, #0x4f
00000000003be2f4	b.ne	0x3bf09c
00000000003be2f8	mov	w8, #0x1
00000000003be2fc	strb	w8, [x19, #0x162]
00000000003be300	b	0x3bf09c
00000000003be304	cmp	w8, #0x62
00000000003be308	b.eq	0x3bea7c
00000000003be30c	cmp	w8, #0xd0
00000000003be310	ccmp	x23, #0x0, #0x4, eq
00000000003be314	b.eq	0x3bf09c
00000000003be318	ldp	x9, x8, [x20, #0x88]
00000000003be31c	cmp	x9, x8
00000000003be320	b.eq	0x3becd8
00000000003be324	ldr	w8, [x23, #0x2c]
00000000003be328	str	w8, [x9], #0x4
00000000003be32c	str	x9, [x20, #0x88]
00000000003be330	b	0x3bf09c
00000000003be334	cbz	x24, 0x3bf09c
00000000003be338	ldr	w8, [x24, #0x2c]
00000000003be33c	strb	w8, [x19, #0x14e]
00000000003be340	sxtb	w8, w8
00000000003be344	sub	w8, w8, #0x1
00000000003be348	cmp	w8, #0x8
00000000003be34c	b.hi	0x3bf09c
00000000003be350	adrp	x11, 1445 ; 0x963000
00000000003be354	add	x11, x11, #0xde2
00000000003be358	adr	x9, #16
00000000003be35c	ldrh	w10, [x11, x8, lsl #1]
00000000003be360	add	x9, x9, x10, lsl #2
00000000003be364	br	x9
00000000003be368	mov	w8, #0x423
00000000003be36c	b	0x3befc8
00000000003be370	cbz	x24, 0x3bf09c
00000000003be374	ldr	w8, [x24, #0x2c]
00000000003be378	sub	w8, w8, #0x2
00000000003be37c	cmp	w8, #0x4
00000000003be380	b.hi	0x3bf09c
00000000003be384	adrp	x11, 1445 ; 0x963000
00000000003be388	add	x11, x11, #0xdd8
00000000003be38c	adr	x9, #16
00000000003be390	ldrh	w10, [x11, x8, lsl #1]
00000000003be394	add	x9, x9, x10, lsl #2
00000000003be398	br	x9
00000000003be39c	mov	w8, #0x4
00000000003be3a0	b	0x3beab8
00000000003be3a4	cbz	x23, 0x3bf09c
00000000003be3a8	ldr	w8, [x23, #0x2c]
00000000003be3ac	str	w8, [sp, #0x9c]
00000000003be3b0	b	0x3bf09c
00000000003be3b4	mov	w8, #0x1
00000000003be3b8	str	w8, [x19, #0x154]
00000000003be3bc	b	0x3bf09c
00000000003be3c0	mov	x0, x25
00000000003be3c4	adrp	x1, 1536 ; 0x9be000
00000000003be3c8	add	x1, x1, #0x938
00000000003be3cc	adrp	x2, 1561 ; 0x9d7000
00000000003be3d0	add	x2, x2, #0x750
00000000003be3d4	mov	x3, #0x0
00000000003be3d8	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003be3dc	cbz	x0, 0x3bf09c
00000000003be3e0	mov	x25, x0
00000000003be3e4	ldr	x22, [x0, #0x30]
00000000003be3e8	ldr	x8, [x25, #0x38]
00000000003be3ec	cmp	x22, x8
00000000003be3f0	b.eq	0x3bf09c
00000000003be3f4	ldr	w24, [x22]
00000000003be3f8	sub	w8, w24, #0x1
00000000003be3fc	cmp	w8, #0x66
00000000003be400	b.hi	0x3be448
00000000003be404	ldr	x23, [x19, #0x240]
00000000003be408	cbnz	x23, 0x3be428
00000000003be40c	mov	w0, #0x18
00000000003be410	bl	0x889298 ; symbol stub for: __Znwm
00000000003be414	mov	x23, x0
00000000003be418	stp	xzr, xzr, [x0, #0x8]
00000000003be41c	str	xzr, [x0]
00000000003be420	str	x0, [x19, #0x240]
00000000003be424	ldr	w24, [x22]
; ... (truncated 1131 instructions)
```

### `SketchToCDX::MakeCDXCurve(MDLSketchObj const*, MDLSketchObjType)`

- **符号原名**：`__ZN11SketchToCDX12MakeCDXCurveEPK12MDLSketchObj16MDLSketchObjType`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1281 行

```asm
00000000003c1e54	sub	sp, sp, #0xe0
00000000003c1e58	stp	d11, d10, [sp, #0x60]
00000000003c1e5c	stp	d9, d8, [sp, #0x70]
00000000003c1e60	stp	x28, x27, [sp, #0x80]
00000000003c1e64	stp	x26, x25, [sp, #0x90]
00000000003c1e68	stp	x24, x23, [sp, #0xa0]
00000000003c1e6c	stp	x22, x21, [sp, #0xb0]
00000000003c1e70	stp	x20, x19, [sp, #0xc0]
00000000003c1e74	stp	x29, x30, [sp, #0xd0]
00000000003c1e78	add	x29, sp, #0xd0
00000000003c1e7c	mov	x20, x2
00000000003c1e80	mov	x22, x1
00000000003c1e84	mov	x21, x0
00000000003c1e88	mov	w0, #0x188
00000000003c1e8c	bl	0x889298 ; symbol stub for: __Znwm
00000000003c1e90	mov	x19, x0
00000000003c1e94	ldr	w8, [x21, #0x18]
00000000003c1e98	add	w1, w8, #0x1
00000000003c1e9c	str	x21, [sp, #0x50]
00000000003c1ea0	str	w1, [x21, #0x18]
00000000003c1ea4	bl	__ZN8CDXCurveC1Ei
00000000003c1ea8	cmp	w20, #0x5
00000000003c1eac	b.ne	0x3c1ebc
00000000003c1eb0	ldrh	w8, [x19, #0x138]
00000000003c1eb4	orr	w8, w8, #0x1
00000000003c1eb8	strh	w8, [x19, #0x138]
00000000003c1ebc	ldp	x27, x8, [x22, #0x10]
00000000003c1ec0	cmp	x27, x8
00000000003c1ec4	b.eq	0x3c30e8
00000000003c1ec8	ldr	x8, [sp, #0x50]
00000000003c1ecc	add	x23, x8, #0xd8
00000000003c1ed0	add	x21, x19, #0x158
00000000003c1ed4	add	x26, x19, #0x160
00000000003c1ed8	add	x25, x19, #0x168
00000000003c1edc	adrp	x28, 1533 ; 0x9be000
00000000003c1ee0	add	x28, x28, #0x938
00000000003c1ee4	adrp	x8, 1442 ; 0x963000
00000000003c1ee8	ldr	d8, [x8, #0xcd8]
00000000003c1eec	fmov	d9, #0.50000000
00000000003c1ef0	fmov	d10, #10.00000000
00000000003c1ef4	stp	x19, x23, [sp, #0x40]
00000000003c1ef8	str	w20, [sp, #0x34]
00000000003c1efc	ldr	x1, [x27]
00000000003c1f00	ldr	w8, [x1, #0x8]
00000000003c1f04	cmp	w8, #0x37
00000000003c1f08	b.le	0x3c1f54
00000000003c1f0c	cmp	w8, #0x57
00000000003c1f10	b.gt	0x3c2024
00000000003c1f14	cmp	w8, #0x38
00000000003c1f18	b.eq	0x3c2148
00000000003c1f1c	cmp	w8, #0x54
00000000003c1f20	b.ne	0x3c30d8
00000000003c1f24	mov	x0, x1
00000000003c1f28	mov	x1, x28
00000000003c1f2c	adrp	x2, 1558 ; 0x9d7000
00000000003c1f30	add	x2, x2, #0x630
00000000003c1f34	mov	x3, #0x0
00000000003c1f38	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003c1f3c	cbz	x0, 0x3c30d8
00000000003c1f40	ldr	w8, [x0, #0x2c]
00000000003c1f44	cbz	w8, 0x3c30d8
00000000003c1f48	ldrh	w8, [x19, #0x138]
00000000003c1f4c	add	w8, w8, #0x2
00000000003c1f50	b	0x3c30d4
00000000003c1f54	cmp	w8, #0x5
00000000003c1f58	b.eq	0x3c20e0
00000000003c1f5c	cmp	w8, #0xd
00000000003c1f60	b.eq	0x3c1f7c
00000000003c1f64	cmp	w8, #0x11
00000000003c1f68	b.ne	0x3c30d8
00000000003c1f6c	ldr	x8, [x21]
00000000003c1f70	ldr	x9, [x26]
00000000003c1f74	cmp	x8, x9
00000000003c1f78	b.eq	0x3c21c0
00000000003c1f7c	cmp	w20, #0x6
00000000003c1f80	b.ne	0x3c30d8
00000000003c1f84	ldr	x8, [x21]
00000000003c1f88	ldr	x9, [x26]
00000000003c1f8c	cmp	x8, x9
00000000003c1f90	b.ne	0x3c30d8
00000000003c1f94	mov	x0, x1
00000000003c1f98	mov	x1, x28
00000000003c1f9c	adrp	x2, 1558 ; 0x9d7000
00000000003c1fa0	add	x2, x2, #0xb88
00000000003c1fa4	mov	x3, #0x0
00000000003c1fa8	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003c1fac	cbz	x0, 0x3c30d8
00000000003c1fb0	bl	__ZNK13MDLSketchRect9AsCDXRectEv
00000000003c1fb4	mov	x24, x0
00000000003c1fb8	lsr	x20, x0, #32
00000000003c1fbc	lsr	x8, x1, #32
00000000003c1fc0	str	x8, [sp, #0x38]
00000000003c1fc4	add	w8, w20, w8
00000000003c1fc8	cmp	w8, #0x0
00000000003c1fcc	cinc	w8, w8, lt
00000000003c1fd0	str	w8, [sp, #0x18]
00000000003c1fd4	add	w8, w24, w1
00000000003c1fd8	cmp	w8, #0x0
00000000003c1fdc	cinc	w28, w8, lt
00000000003c1fe0	stp	x1, x0, [sp, #0x8]
00000000003c1fe4	sub	w8, w1, w24
00000000003c1fe8	scvtf	d0, w8
00000000003c1fec	fmul	d0, d0, d8
00000000003c1ff0	fmul	d0, d0, d9
00000000003c1ff4	fcvtzs	w23, d0
00000000003c1ff8	add	w10, w23, w28, asr #1
00000000003c1ffc	ldr	x9, [x26]
00000000003c2000	ldr	x8, [x25]
00000000003c2004	cmp	x9, x8
00000000003c2008	str	x10, [sp, #0x28]
00000000003c200c	b.hs	0x3c262c
00000000003c2010	mov	x8, x20
00000000003c2014	bfi	x8, x10, #32, #32
00000000003c2018	str	x8, [x9], #0x8
00000000003c201c	str	x9, [x26]
00000000003c2020	b	0x3c2748
00000000003c2024	cmp	w8, #0x58
00000000003c2028	b.eq	0x3c21a4
00000000003c202c	cmp	w8, #0x59
00000000003c2030	b.ne	0x3c30d8
00000000003c2034	mov	x0, x22
00000000003c2038	mov	w1, #0x9
00000000003c203c	bl	__ZNK12MDLSketchObj9HasSubObjE11MDLSketchID
00000000003c2040	cbz	x0, 0x3c2064
00000000003c2044	mov	x1, x28
00000000003c2048	adrp	x2, 1557 ; 0x9d7000
00000000003c204c	add	x2, x2, #0x630
00000000003c2050	mov	x3, #0x0
00000000003c2054	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003c2058	cbz	x0, 0x3c2064
00000000003c205c	ldr	w8, [x0, #0x2c]
00000000003c2060	cbz	w8, 0x3c30d8
00000000003c2064	ldrh	w8, [x19, #0x138]
00000000003c2068	add	w8, w8, #0x80
00000000003c206c	strh	w8, [x19, #0x138]
00000000003c2070	ldr	x24, [x27]
00000000003c2074	cbz	x24, 0x3c30d8
00000000003c2078	mov	x0, x24
00000000003c207c	mov	x1, x28
00000000003c2080	adrp	x2, 1557 ; 0x9d7000
00000000003c2084	add	x2, x2, #0xb40
00000000003c2088	mov	x3, #0x0
00000000003c208c	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003c2090	cbz	x0, 0x3c30d8
00000000003c2094	ldr	w8, [x0, #0x2c]
00000000003c2098	cmp	w8, #0xff
00000000003c209c	b.ne	0x3c20b8
00000000003c20a0	ldr	w8, [x0, #0x30]
00000000003c20a4	cmp	w8, #0xff
00000000003c20a8	b.ne	0x3c20b8
00000000003c20ac	ldr	w8, [x0, #0x34]
00000000003c20b0	cmp	w8, #0xff
00000000003c20b4	b.eq	0x3c30d8
00000000003c20b8	ldr	x0, [sp, #0x50]
00000000003c20bc	mov	x1, x24
00000000003c20c0	bl	__ZN11SketchToCDX13GetColorIndexEP12MDLSketchObj
00000000003c20c4	ldr	w8, [x19, #0xf0]
00000000003c20c8	orr	w8, w8, #0x10
00000000003c20cc	str	w8, [x19, #0xf0]
00000000003c20d0	strh	w0, [x19, #0x5a]
00000000003c20d4	ldrh	w8, [x19, #0x138]
00000000003c20d8	orr	w8, w8, #0x80
00000000003c20dc	b	0x3c30d4
00000000003c20e0	mov	x0, x1
00000000003c20e4	mov	x1, x28
00000000003c20e8	adrp	x2, 1557 ; 0x9d7000
00000000003c20ec	add	x2, x2, #0x630
00000000003c20f0	mov	x3, #0x0
00000000003c20f4	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003c20f8	cbz	x0, 0x3c30d8
00000000003c20fc	mov	x24, x0
00000000003c2100	ldr	x8, [sp, #0x50]
00000000003c2104	ldp	x0, x1, [x8, #0xc8]
00000000003c2108	cmp	x0, x1
00000000003c210c	b.eq	0x3c2468
00000000003c2110	add	x2, sp, #0x58
00000000003c2114	bl	0x8890e8 ; symbol stub for: __ZNSt3__16__sortIRNS_6__lessIiiEEPiEEvT0_S5_T_
00000000003c2118	ldr	w8, [x24, #0x2c]
00000000003c211c	ldr	x10, [sp, #0x50]
00000000003c2120	ldp	x10, x9, [x10, #0xc8]
00000000003c2124	sub	x9, x9, x10
00000000003c2128	asr	x9, x9, #1
00000000003c212c	and	x9, x9, #0xfffffffffffffffc
00000000003c2130	ldr	w9, [x10, x9]
00000000003c2134	cmp	w8, w9
00000000003c2138	b.le	0x3c30d8
00000000003c213c	ldrh	w8, [x19, #0x138]
00000000003c2140	add	w8, w8, #0x4
00000000003c2144	b	0x3c30d4
00000000003c2148	mov	x0, x1
00000000003c214c	mov	x1, x28
00000000003c2150	adrp	x2, 1557 ; 0x9d7000
00000000003c2154	add	x2, x2, #0x630
00000000003c2158	mov	x3, #0x0
00000000003c215c	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003c2160	cbz	x0, 0x3c30d8
00000000003c2164	ldr	w8, [x0, #0x2c]
00000000003c2168	sub	w10, w8, #0x1
00000000003c216c	cmp	w10, #0x3
00000000003c2170	b.hi	0x3c30d8
00000000003c2174	ldrh	w8, [x19, #0x138]
00000000003c2178	and	w9, w8, #0x60
00000000003c217c	adrp	x13, 1441 ; 0x963000
00000000003c2180	add	x13, x13, #0xec0
00000000003c2184	adr	x11, #16
00000000003c2188	ldrh	w12, [x13, x10, lsl #1]
00000000003c218c	add	x11, x11, x12, lsl #2
00000000003c2190	br	x11
00000000003c2194	cmp	w9, #0x0
00000000003c2198	mov	w9, #0x20
00000000003c219c	mov	w10, #0x8
00000000003c21a0	b	0x3c2620
00000000003c21a4	ldr	x0, [sp, #0x50]
00000000003c21a8	bl	__ZN11SketchToCDX13GetColorIndexEP12MDLSketchObj
00000000003c21ac	ldr	w8, [x19, #0xf0]
00000000003c21b0	orr	w8, w8, #0x10
00000000003c21b4	str	w8, [x19, #0xf0]
00000000003c21b8	strh	w0, [x19, #0x5a]
00000000003c21bc	b	0x3c30d8
00000000003c21c0	mov	x0, x1
00000000003c21c4	mov	x1, x28
00000000003c21c8	adrp	x2, 1557 ; 0x9d7000
00000000003c21cc	add	x2, x2, #0x9d8
00000000003c21d0	mov	x3, #0x0
00000000003c21d4	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003c21d8	cbz	x0, 0x3c30d8
00000000003c21dc	mov	x24, x0
00000000003c21e0	ldr	x20, [x0, #0x30]
00000000003c21e4	ldr	x8, [x24, #0x38]
00000000003c21e8	cmp	x20, x8
00000000003c21ec	b.eq	0x3c2488
00000000003c21f0	add	x9, x20, #0x4
00000000003c21f4	cmp	x9, x8
00000000003c21f8	b.eq	0x3c2488
00000000003c21fc	ldp	w8, w9, [x20]
00000000003c2200	scvtf	d0, w8
00000000003c2204	fdiv	d0, d0, d10
00000000003c2208	fcvtzs	w28, d0, #0x10
00000000003c220c	scvtf	d0, w9
00000000003c2210	fdiv	d0, d0, d10
00000000003c2214	fcvtzs	w23, d0, #0x10
00000000003c2218	ldr	x9, [x26]
00000000003c221c	ldr	x8, [x25]
00000000003c2220	cmp	x9, x8
00000000003c2224	b.eq	0x3c223c
00000000003c2228	mov	x8, x28
00000000003c222c	bfi	x8, x23, #32, #32
00000000003c2230	str	x8, [x9], #0x8
00000000003c2234	str	x9, [x26]
00000000003c2238	b	0x3c22dc
; ... (truncated 1031 instructions)
```

### `SketchToCDX::MakeCDXBracket(MDLSketchObj const*, CDXObject*, MDLSketchSGroupNewAtch*, std::__1::map<int, MDLSketchObj*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, MDLSketchObj*>>>&)`

- **符号原名**：`__ZN11SketchToCDX14MakeCDXBracketEPK12MDLSketchObjP9CDXObjectP22MDLSketchSGroupNewAtchRNSt3__13mapIiPS0_NS7_4lessIiEENS7_9allocatorINS7_4pairIKiS9_EEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1166 行

```asm
00000000003c33c4	stp	d11, d10, [sp, #-0x80]!
00000000003c33c8	stp	d9, d8, [sp, #0x10]
00000000003c33cc	stp	x28, x27, [sp, #0x20]
00000000003c33d0	stp	x26, x25, [sp, #0x30]
00000000003c33d4	stp	x24, x23, [sp, #0x40]
00000000003c33d8	stp	x22, x21, [sp, #0x50]
00000000003c33dc	stp	x20, x19, [sp, #0x60]
00000000003c33e0	stp	x29, x30, [sp, #0x70]
00000000003c33e4	add	x29, sp, #0x70
00000000003c33e8	sub	sp, sp, #0x2e0
00000000003c33ec	str	x2, [sp, #0x90]
00000000003c33f0	stp	xzr, x1, [x29, #-0x90]
00000000003c33f4	stp	xzr, xzr, [x29, #-0xa0]
00000000003c33f8	ldp	x28, x8, [x1, #0x10]
00000000003c33fc	cmp	x28, x8
00000000003c3400	b.eq	0x3c3660
00000000003c3404	mov	x20, x4
00000000003c3408	mov	x21, x3
00000000003c340c	mov	x23, x1
00000000003c3410	mov	x19, x0
00000000003c3414	str	xzr, [sp, #0x98]
00000000003c3418	str	wzr, [sp, #0x54]
00000000003c341c	stp	xzr, xzr, [sp, #0xc8]
00000000003c3420	mov	w8, #-0x1
00000000003c3424	str	w8, [sp, #0x60]
00000000003c3428	adrp	x24, 1531 ; 0x9be000
00000000003c342c	add	x24, x24, #0x938
00000000003c3430	adrp	x25, 1556 ; 0x9d7000
00000000003c3434	add	x25, x25, #0x630
00000000003c3438	adrp	x27, 1556 ; 0x9d7000
00000000003c343c	add	x27, x27, #0x6c0
00000000003c3440	mov	w8, #0x3
00000000003c3444	str	w8, [sp, #0x50]
00000000003c3448	mov	w8, #-0x1
00000000003c344c	str	w8, [sp, #0x64]
00000000003c3450	adrp	x26, 1440 ; 0x963000
00000000003c3454	add	x26, x26, #0xec8
00000000003c3458	ldr	x0, [x28]
00000000003c345c	ldr	w22, [x0, #0x8]
00000000003c3460	sub	w8, w22, #0xf1
00000000003c3464	cmp	w8, #0x8
00000000003c3468	b.hi	0x3c34b4
00000000003c346c	adr	x9, #16
00000000003c3470	ldrb	w10, [x26, x8]
00000000003c3474	add	x9, x9, x10, lsl #2
00000000003c3478	br	x9
00000000003c347c	mov	x1, x24
00000000003c3480	mov	x2, x27
00000000003c3484	mov	x3, #0x0
00000000003c3488	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003c348c	cbz	x0, 0x3c3598
00000000003c3490	cmp	w22, #0xf9
00000000003c3494	b.eq	0x3c3570
00000000003c3498	cmp	w22, #0xf5
00000000003c349c	b.eq	0x3c3564
00000000003c34a0	cmp	w22, #0xf4
00000000003c34a4	b.ne	0x3c3598
00000000003c34a8	ldr	w8, [x0, #0x2c]
00000000003c34ac	str	w8, [sp, #0x60]
00000000003c34b0	b	0x3c3598
00000000003c34b4	cmp	w22, #0x36
00000000003c34b8	b.ne	0x3c3598
00000000003c34bc	mov	x1, x24
00000000003c34c0	mov	x2, x25
00000000003c34c4	mov	x3, #0x0
00000000003c34c8	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003c34cc	cbz	x0, 0x3c3598
00000000003c34d0	cmp	w22, #0xf7
00000000003c34d4	b.eq	0x3c3590
00000000003c34d8	cmp	w22, #0xf1
00000000003c34dc	b.eq	0x3c3584
00000000003c34e0	cmp	w22, #0x36
00000000003c34e4	b.ne	0x3c3598
00000000003c34e8	ldr	w8, [x0, #0x2c]
00000000003c34ec	str	w8, [sp, #0x50]
00000000003c34f0	b	0x3c3598
00000000003c34f4	mov	x1, x24
00000000003c34f8	adrp	x2, 1556 ; 0x9d7000
00000000003c34fc	add	x2, x2, #0x7e0
00000000003c3500	mov	x3, #0x0
00000000003c3504	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003c3508	cbz	x0, 0x3c3598
00000000003c350c	add	x1, x0, #0x30
00000000003c3510	sub	x0, x29, #0xa0
00000000003c3514	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000003c3518	ldur	x23, [x29, #-0x88]
00000000003c351c	b	0x3c3598
00000000003c3520	mov	x1, x24
00000000003c3524	adrp	x2, 1556 ; 0x9d7000
00000000003c3528	add	x2, x2, #0xcf0
00000000003c352c	mov	x3, #0x0
00000000003c3530	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003c3534	cmp	x0, #0x0
00000000003c3538	ldr	x8, [sp, #0xd0]
00000000003c353c	csel	x8, x8, x0, eq
00000000003c3540	str	x8, [sp, #0xd0]
00000000003c3544	b	0x3c3598
00000000003c3548	mov	x1, x24
00000000003c354c	adrp	x2, 1556 ; 0x9d7000
00000000003c3550	add	x2, x2, #0x678
00000000003c3554	mov	x3, #0x0
00000000003c3558	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003c355c	str	x0, [sp, #0xc8]
00000000003c3560	b	0x3c3598
00000000003c3564	ldr	w8, [x0, #0x2c]
00000000003c3568	str	w8, [sp, #0x64]
00000000003c356c	b	0x3c3598
00000000003c3570	ldr	w8, [x0, #0x2c]
00000000003c3574	add	w8, w8, w8, lsl #2
00000000003c3578	lsl	w8, w8, #1
00000000003c357c	str	w8, [sp, #0x9c]
00000000003c3580	b	0x3c3598
00000000003c3584	ldr	w8, [x0, #0x2c]
00000000003c3588	str	w8, [sp, #0x54]
00000000003c358c	b	0x3c3598
00000000003c3590	ldr	w8, [x0, #0x2c]
00000000003c3594	str	w8, [sp, #0x98]
00000000003c3598	add	x28, x28, #0x8
00000000003c359c	ldr	x8, [x23, #0x18]
00000000003c35a0	cmp	x28, x8
00000000003c35a4	b.ne	0x3c3458
00000000003c35a8	ldr	x22, [sp, #0xd0]
00000000003c35ac	cbz	x22, 0x3c3660
00000000003c35b0	ldp	x8, x9, [x22, #0x30]
00000000003c35b4	cmp	x8, x9
00000000003c35b8	b.eq	0x3c3660
00000000003c35bc	ldr	x25, [sp, #0xc8]
00000000003c35c0	cbz	x25, 0x3c3914
00000000003c35c4	mov	w10, #0x1
00000000003c35c8	str	w10, [sp, #0x4c]
00000000003c35cc	cbz	x21, 0x3c391c
00000000003c35d0	sub	x9, x9, x8
00000000003c35d4	cmp	x9, #0x20
00000000003c35d8	b.ne	0x3c391c
00000000003c35dc	ldp	x9, x10, [x21, #0x38]
00000000003c35e0	sub	x10, x10, x9
00000000003c35e4	cmp	x10, #0x120
00000000003c35e8	b.ne	0x3c3914
00000000003c35ec	ldp	w26, w28, [x8]
00000000003c35f0	ldp	w27, w8, [x8, #0x18]
00000000003c35f4	str	w8, [sp, #0xb0]
00000000003c35f8	ldr	w8, [x25, #0x30]
00000000003c35fc	sub	w8, w8, #0x1
00000000003c3600	cmp	w8, #0x2
00000000003c3604	b.hi	0x3c3668
00000000003c3608	mov	w10, #0x48
00000000003c360c	umaddl	x8, w8, w10, x9
00000000003c3610	add	x1, x8, #0x30
00000000003c3614	str	x1, [sp, #0x170]
00000000003c3618	adrp	x2, 1505 ; 0x9a4000
00000000003c361c	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003c3620	add	x3, sp, #0x170
00000000003c3624	sub	x4, x29, #0xb8
00000000003c3628	mov	x0, x20
00000000003c362c	bl	__ZNSt3__16__treeINS_12__value_typeIiP12MDLSketchObjEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000003c3630	ldr	x1, [x0, #0x28]
00000000003c3634	mov	x0, x19
00000000003c3638	bl	__ZN11SketchToCDX14SketchToCDXObjEPK12MDLSketchObj
00000000003c363c	cbz	x0, 0x3c3668
00000000003c3640	adrp	x1, 1554 ; 0x9d5000
00000000003c3644	add	x1, x1, #0x3e0
00000000003c3648	adrp	x2, 1531 ; 0x9be000
00000000003c364c	add	x2, x2, #0xc00
00000000003c3650	mov	x3, #0x0
00000000003c3654	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003c3658	mov	x23, x0
00000000003c365c	b	0x3c366c
00000000003c3660	mov	w19, #0x0
00000000003c3664	b	0x3c4370
00000000003c3668	mov	x23, #0x0
00000000003c366c	ldr	w8, [x25, #0x34]
00000000003c3670	cmp	w8, #0x1
00000000003c3674	b.lt	0x3c36fc
00000000003c3678	ldp	x9, x10, [x21, #0x38]
00000000003c367c	sub	x10, x10, x9
00000000003c3680	asr	x10, x10, #3
00000000003c3684	mov	x11, #0x8e39
00000000003c3688	movk	x11, #0x38e3, lsl #16
00000000003c368c	movk	x11, #0xe38e, lsl #32
00000000003c3690	movk	x11, #0x8e38, lsl #48
00000000003c3694	mul	x10, x10, x11
00000000003c3698	cmp	x10, x8
00000000003c369c	b.ls	0x3c36fc
00000000003c36a0	sub	w8, w8, #0x1
00000000003c36a4	mov	w10, #0x48
00000000003c36a8	umaddl	x8, w8, w10, x9
00000000003c36ac	add	x1, x8, #0x30
00000000003c36b0	str	x1, [sp, #0x170]
00000000003c36b4	adrp	x2, 1505 ; 0x9a4000
00000000003c36b8	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003c36bc	add	x3, sp, #0x170
00000000003c36c0	sub	x4, x29, #0xb8
00000000003c36c4	mov	x0, x20
00000000003c36c8	bl	__ZNSt3__16__treeINS_12__value_typeIiP12MDLSketchObjEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000003c36cc	ldr	x1, [x0, #0x28]
00000000003c36d0	mov	x0, x19
00000000003c36d4	bl	__ZN11SketchToCDX14SketchToCDXObjEPK12MDLSketchObj
00000000003c36d8	cbz	x0, 0x3c36fc
00000000003c36dc	adrp	x1, 1554 ; 0x9d5000
00000000003c36e0	add	x1, x1, #0x3e0
00000000003c36e4	adrp	x2, 1531 ; 0x9be000
00000000003c36e8	add	x2, x2, #0xc00
00000000003c36ec	mov	x3, #0x0
00000000003c36f0	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003c36f4	mov	x24, x0
00000000003c36f8	b	0x3c3700
00000000003c36fc	mov	x24, #0x0
00000000003c3700	ldr	w8, [x25, #0x38]
00000000003c3704	cmp	w8, #0x1
00000000003c3708	b.lt	0x3c3790
00000000003c370c	ldp	x9, x10, [x21, #0x38]
00000000003c3710	sub	x10, x10, x9
00000000003c3714	asr	x10, x10, #3
00000000003c3718	mov	x11, #0x8e39
00000000003c371c	movk	x11, #0x38e3, lsl #16
00000000003c3720	movk	x11, #0xe38e, lsl #32
00000000003c3724	movk	x11, #0x8e38, lsl #48
00000000003c3728	mul	x10, x10, x11
00000000003c372c	cmp	x10, x8
00000000003c3730	b.ls	0x3c3790
00000000003c3734	sub	w8, w8, #0x1
00000000003c3738	mov	w10, #0x48
00000000003c373c	umaddl	x8, w8, w10, x9
00000000003c3740	add	x1, x8, #0x30
00000000003c3744	str	x1, [sp, #0x170]
00000000003c3748	adrp	x2, 1505 ; 0x9a4000
00000000003c374c	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003c3750	add	x3, sp, #0x170
00000000003c3754	sub	x4, x29, #0xb8
00000000003c3758	mov	x0, x20
00000000003c375c	bl	__ZNSt3__16__treeINS_12__value_typeIiP12MDLSketchObjEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000003c3760	ldr	x1, [x0, #0x28]
00000000003c3764	mov	x0, x19
00000000003c3768	bl	__ZN11SketchToCDX14SketchToCDXObjEPK12MDLSketchObj
00000000003c376c	cbz	x0, 0x3c3790
00000000003c3770	adrp	x1, 1554 ; 0x9d5000
00000000003c3774	add	x1, x1, #0x3e0
00000000003c3778	adrp	x2, 1531 ; 0x9be000
00000000003c377c	add	x2, x2, #0xc00
00000000003c3780	mov	x3, #0x0
00000000003c3784	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003c3788	mov	x25, x0
00000000003c378c	b	0x3c3794
00000000003c3790	mov	x25, #0x0
00000000003c3794	ldr	x8, [sp, #0xc8]
00000000003c3798	ldr	w8, [x8, #0x3c]
00000000003c379c	cmp	w8, #0x1
00000000003c37a0	b.lt	0x3c3824
00000000003c37a4	ldp	x9, x10, [x21, #0x38]
00000000003c37a8	sub	x10, x10, x9
; ... (truncated 916 instructions)
```

### `SketchToCDX::MakeCDXGroupOrFrag(CDXObject*, CDXObject*, MDLSketchObj const*, std::__1::map<int, MDLSketchObj*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, MDLSketchObj*>>>&, std::__1::vector<std::__1::pair<MDLSketchObj const*, MDLSketchObj const*>, std::__1::allocator<std::__1::pair<MDLSketchObj const*, MDLSketchObj const*>>>&)`

- **符号原名**：`__ZN11SketchToCDX18MakeCDXGroupOrFragEP9CDXObjectS1_PK12MDLSketchObjRNSt3__13mapIiPS2_NS5_4lessIiEENS5_9allocatorINS5_4pairIKiS7_EEEEEERNS5_6vectorINSB_IS4_S4_EENSA_ISI_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：608 行

```asm
00000000003c83e0	sub	sp, sp, #0xb0
00000000003c83e4	stp	x28, x27, [sp, #0x50]
00000000003c83e8	stp	x26, x25, [sp, #0x60]
00000000003c83ec	stp	x24, x23, [sp, #0x70]
00000000003c83f0	stp	x22, x21, [sp, #0x80]
00000000003c83f4	stp	x20, x19, [sp, #0x90]
00000000003c83f8	stp	x29, x30, [sp, #0xa0]
00000000003c83fc	add	x29, sp, #0xa0
00000000003c8400	ldp	x25, x8, [x3, #0x10]
00000000003c8404	cmp	x25, x8
00000000003c8408	b.eq	0x3c8c5c
00000000003c840c	mov	x28, x5
00000000003c8410	mov	x23, x4
00000000003c8414	mov	x21, x3
00000000003c8418	mov	x22, x2
00000000003c841c	mov	x27, x1
00000000003c8420	mov	x24, x0
00000000003c8424	add	x8, x5, #0x10
00000000003c8428	str	x8, [sp, #0x8]
00000000003c842c	add	x8, x0, #0x20
00000000003c8430	str	x8, [sp, #0x18]
00000000003c8434	adrp	x19, 1526 ; 0x9be000
00000000003c8438	add	x19, x19, #0x938
00000000003c843c	str	x4, [sp, #0x10]
00000000003c8440	stp	x5, x0, [sp, #0x20]
00000000003c8444	ldr	x26, [x25]
00000000003c8448	ldr	w8, [x26, #0x8]
00000000003c844c	cmp	w8, #0x3
00000000003c8450	b.eq	0x3c8504
00000000003c8454	cmp	w8, #0x30
00000000003c8458	b.eq	0x3c848c
00000000003c845c	cmp	w8, #0x13
00000000003c8460	b.ne	0x3c8c4c
00000000003c8464	mov	x0, x24
00000000003c8468	mov	x1, x27
00000000003c846c	mov	x2, x22
00000000003c8470	mov	x3, x26
00000000003c8474	mov	w4, #0x1
00000000003c8478	mov	w5, #0x0
00000000003c847c	mov	x6, #0x0
00000000003c8480	mov	x7, #0x0
00000000003c8484	bl	__ZN11SketchToCDX13ReadBegsketchEP9CDXObjectS1_PK12MDLSketchObjbbP7CDXNodePNSt3__13setIS6_NS7_4lessIS6_EENS7_9allocatorIS6_EEEE
00000000003c8488	b	0x3c8c4c
00000000003c848c	mov	x0, x26
00000000003c8490	mov	x1, x19
00000000003c8494	adrp	x2, 1551 ; 0x9d7000
00000000003c8498	add	x2, x2, #0x708
00000000003c849c	mov	x3, #0x0
00000000003c84a0	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003c84a4	cbz	x0, 0x3c8c4c
00000000003c84a8	mov	x1, x0
00000000003c84ac	ldr	w9, [x1, #0x2c]!
00000000003c84b0	mov	x26, x1
00000000003c84b4	ldr	w8, [x26, #0x4]!
00000000003c84b8	cmp	w9, w8
00000000003c84bc	b.eq	0x3c8c4c
00000000003c84c0	cmn	w9, #0x1
00000000003c84c4	b.eq	0x3c8988
00000000003c84c8	str	x1, [sp, #0x30]
00000000003c84cc	add	x3, sp, #0x30
00000000003c84d0	add	x4, sp, #0x48
00000000003c84d4	mov	x0, x23
00000000003c84d8	adrp	x2, 1500 ; 0x9a4000
00000000003c84dc	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003c84e0	bl	__ZNSt3__16__treeINS_12__value_typeIiP12MDLSketchObjEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000003c84e4	ldr	x20, [x0, #0x28]
00000000003c84e8	ldp	x9, x8, [x28, #0x8]
00000000003c84ec	cmp	x9, x8
00000000003c84f0	b.hs	0x3c86c8
00000000003c84f4	stp	x20, x21, [x9]
00000000003c84f8	add	x8, x9, #0x10
00000000003c84fc	str	x8, [x28, #0x8]
00000000003c8500	b	0x3c8984
00000000003c8504	mov	x0, x26
00000000003c8508	mov	x1, x19
00000000003c850c	adrp	x2, 1551 ; 0x9d7000
00000000003c8510	add	x2, x2, #0x5e8
00000000003c8514	mov	x3, #0x0
00000000003c8518	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003c851c	cbz	x0, 0x3c8c4c
00000000003c8520	mov	x20, x0
00000000003c8524	ldr	w2, [x0, #0x2c]
00000000003c8528	sub	w8, w2, #0x2
00000000003c852c	cmp	w8, #0x17
00000000003c8530	b.hi	0x3c8c4c
00000000003c8534	adrp	x11, 1435 ; 0x963000
00000000003c8538	add	x11, x11, #0xed6
00000000003c853c	adr	x9, #16
00000000003c8540	ldrh	w10, [x11, x8, lsl #1]
00000000003c8544	add	x9, x9, x10, lsl #2
00000000003c8548	br	x9
00000000003c854c	mov	x28, x24
00000000003c8550	mov	x24, x19
00000000003c8554	mov	x19, x27
00000000003c8558	mov	w0, #0x1b0
00000000003c855c	bl	0x889298 ; symbol stub for: __Znwm
00000000003c8560	mov	x26, x0
00000000003c8564	ldr	w8, [x28, #0x18]
00000000003c8568	add	w1, w8, #0x1
00000000003c856c	str	w1, [x28, #0x18]
00000000003c8570	bl	__ZN8CDXArrowC1Ei
00000000003c8574	ldr	x27, [x25]
00000000003c8578	ldr	w28, [x20, #0x2c]
00000000003c857c	add	x0, sp, #0x30
00000000003c8580	adrp	x1, 1357 ; 0x915000
00000000003c8584	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000003c8588	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003c858c	add	x3, sp, #0x30
00000000003c8590	mov	x1, x27
00000000003c8594	mov	x2, x28
00000000003c8598	mov	x4, x26
00000000003c859c	mov	x5, x23
00000000003c85a0	ldp	x28, x0, [sp, #0x20]
00000000003c85a4	mov	x6, x28
00000000003c85a8	bl	__ZN11SketchToCDX14MakeCDXGraphicEPK12MDLSketchObj16MDLSketchObjTypeRKNSt3__112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEEP8CDXArrowRNS4_3mapIiPS0_NS4_4lessIiEENS8_INS4_4pairIKiSG_EEEEEERNS4_6vectorINSJ_IS2_S2_EENS8_ISQ_EEEE
00000000003c85ac	mov	x27, x0
00000000003c85b0	ldrsb	w8, [sp, #0x47]
00000000003c85b4	tbnz	w8, #0x1f, 0x3c86ac
00000000003c85b8	cbz	x27, 0x3c86b8
00000000003c85bc	ldr	w8, [x20, #0x2c]
00000000003c85c0	cmp	w8, #0x18
00000000003c85c4	mov	w9, #0x1
00000000003c85c8	lsl	w8, w9, w8
00000000003c85cc	mov	w9, #0x4090
00000000003c85d0	movk	w9, #0x100, lsl #16
00000000003c85d4	and	w8, w8, w9
00000000003c85d8	ccmp	w8, #0x0, #0x4, ls
00000000003c85dc	b.eq	0x3c8618
00000000003c85e0	ldr	w8, [x26, #0x8]
00000000003c85e4	str	w8, [x27, #0x30]
00000000003c85e8	ldr	x10, [sp, #0x28]
00000000003c85ec	ldr	w8, [x10, #0xfc]
00000000003c85f0	add	w9, w8, #0x1
00000000003c85f4	str	w9, [x10, #0xfc]
00000000003c85f8	ldr	w9, [x26, #0xf0]
00000000003c85fc	orr	w9, w9, #0x8
00000000003c8600	str	w9, [x26, #0xf0]
00000000003c8604	strh	w8, [x26, #0x58]
00000000003c8608	mov	x0, x22
00000000003c860c	mov	x1, x26
00000000003c8610	mov	x26, #0x0
00000000003c8614	bl	__ZN9CDXObject8AddChildEPS_
00000000003c8618	str	x25, [sp, #0x30]
00000000003c861c	add	x3, sp, #0x30
00000000003c8620	add	x4, sp, #0x48
00000000003c8624	ldr	x0, [sp, #0x18]
00000000003c8628	mov	x1, x25
00000000003c862c	adrp	x2, 1500 ; 0x9a4000
00000000003c8630	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003c8634	bl	__ZNSt3__16__treeINS_12__value_typeIPK12MDLSketchObjNS_6vectorIP9CDXObjectNS_9allocatorIS7_EEEEEENS_19__map_value_compareIS4_SB_NS_4lessIS4_EELb1EEENS8_ISB_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSM_IJEEEEEENS_4pairINS_15__tree_iteratorISB_PNS_11__tree_nodeISB_PvEElEEbEERKT_DpOT0_
00000000003c8638	mov	x20, x0
00000000003c863c	ldr	x9, [x0, #0x30]
00000000003c8640	ldr	x8, [x0, #0x38]!
00000000003c8644	cmp	x9, x8
00000000003c8648	b.hs	0x3c8710
00000000003c864c	str	x27, [x9], #0x8
00000000003c8650	str	x9, [x20, #0x30]
00000000003c8654	b	0x3c8ad8
00000000003c8658	mov	x0, x24
00000000003c865c	mov	x1, x26
00000000003c8660	bl	__ZN11SketchToCDX12MakeCDXCurveEPK12MDLSketchObj16MDLSketchObjType
00000000003c8664	cbz	x0, 0x3c8c4c
00000000003c8668	mov	x26, x0
00000000003c866c	str	x25, [sp, #0x30]
00000000003c8670	add	x3, sp, #0x30
00000000003c8674	add	x4, sp, #0x48
00000000003c8678	ldr	x0, [sp, #0x18]
00000000003c867c	mov	x1, x25
00000000003c8680	adrp	x2, 1500 ; 0x9a4000
00000000003c8684	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003c8688	bl	__ZNSt3__16__treeINS_12__value_typeIPK12MDLSketchObjNS_6vectorIP9CDXObjectNS_9allocatorIS7_EEEEEENS_19__map_value_compareIS4_SB_NS_4lessIS4_EELb1EEENS8_ISB_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSM_IJEEEEEENS_4pairINS_15__tree_iteratorISB_PNS_11__tree_nodeISB_PvEElEEbEERKT_DpOT0_
00000000003c868c	mov	x20, x0
00000000003c8690	ldr	x9, [x0, #0x30]
00000000003c8694	ldr	x8, [x0, #0x38]!
00000000003c8698	cmp	x9, x8
00000000003c869c	b.hs	0x3c8828
00000000003c86a0	str	x26, [x9], #0x8
00000000003c86a4	str	x9, [x20, #0x30]
00000000003c86a8	b	0x3c8c24
00000000003c86ac	ldr	x0, [sp, #0x30]
00000000003c86b0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003c86b4	cbnz	x27, 0x3c85bc
00000000003c86b8	mov	x27, x19
00000000003c86bc	mov	x19, x24
00000000003c86c0	ldr	x24, [sp, #0x28]
00000000003c86c4	b	0x3c8b14
00000000003c86c8	ldr	x10, [x28]
00000000003c86cc	sub	x9, x9, x10
00000000003c86d0	asr	x23, x9, #4
00000000003c86d4	add	x9, x23, #0x1
00000000003c86d8	lsr	x11, x9, #60
00000000003c86dc	cbnz	x11, 0x3c8c7c
00000000003c86e0	sub	x8, x8, x10
00000000003c86e4	asr	x10, x8, #3
00000000003c86e8	cmp	x10, x9
00000000003c86ec	csel	x9, x10, x9, hi
00000000003c86f0	mov	x10, #0x7ffffffffffffff0
00000000003c86f4	cmp	x8, x10
00000000003c86f8	mov	x8, #0xfffffffffffffff
00000000003c86fc	csel	x1, x9, x8, lo
00000000003c8700	cbz	x1, 0x3c8920
00000000003c8704	ldr	x0, [sp, #0x8]
00000000003c8708	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_4pairIPK12MDLSketchObjS5_EEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
00000000003c870c	b	0x3c8924
00000000003c8710	add	x28, x20, #0x28
00000000003c8714	ldr	x10, [x28]
00000000003c8718	sub	x9, x9, x10
00000000003c871c	asr	x23, x9, #3
00000000003c8720	add	x9, x23, #0x1
00000000003c8724	lsr	x11, x9, #61
00000000003c8728	cbnz	x11, 0x3c8c84
00000000003c872c	sub	x8, x8, x10
00000000003c8730	asr	x10, x8, #2
00000000003c8734	cmp	x10, x9
00000000003c8738	csel	x9, x10, x9, hi
00000000003c873c	mov	x10, #0x7ffffffffffffff8
00000000003c8740	cmp	x8, x10
00000000003c8744	mov	x8, #0x1fffffffffffffff
00000000003c8748	csel	x1, x9, x8, lo
00000000003c874c	cbz	x1, 0x3c8a80
00000000003c8750	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP9CDXObjectEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000003c8754	b	0x3c8a84
00000000003c8758	mov	x0, x26
00000000003c875c	mov	w1, #0x13
00000000003c8760	bl	__ZNK12MDLSketchObj9HasSubObjE11MDLSketchID
00000000003c8764	mov	x26, x0
00000000003c8768	ldr	x0, [x25]
00000000003c876c	mov	w1, #0x3b
00000000003c8770	bl	__ZNK12MDLSketchObj9HasSubObjE11MDLSketchID
00000000003c8774	cbz	x0, 0x3c87dc
00000000003c8778	mov	x1, x19
00000000003c877c	adrp	x2, 1551 ; 0x9d7000
00000000003c8780	add	x2, x2, #0x630
00000000003c8784	mov	x3, #0x0
00000000003c8788	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003c878c	cbz	x0, 0x3c87dc
00000000003c8790	ldr	w8, [x0, #0x2c]
00000000003c8794	cmp	w8, #0x2
00000000003c8798	b.ne	0x3c87dc
00000000003c879c	mov	w0, #0x160
00000000003c87a0	bl	0x889298 ; symbol stub for: __Znwm
00000000003c87a4	mov	x20, x0
00000000003c87a8	ldr	w8, [x24, #0x18]
00000000003c87ac	add	w1, w8, #0x1
00000000003c87b0	str	w1, [x24, #0x18]
00000000003c87b4	bl	__ZN24CDXNamedAlternativeGroupC1Ei
00000000003c87b8	ldr	x3, [x25]
00000000003c87bc	mov	x0, x24
00000000003c87c0	mov	x1, x20
00000000003c87c4	mov	x2, x20
; ... (truncated 358 instructions)
```

### `SketchToCDX::MakeCDXBond(MDLSketchObj const*, std::__1::map<int, MDLSketchObj*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, MDLSketchObj*>>>&, CDXObject*)`

- **符号原名**：`__ZN11SketchToCDX11MakeCDXBondEPK12MDLSketchObjRNSt3__13mapIiPS0_NS3_4lessIiEENS3_9allocatorINS3_4pairIKiS5_EEEEEEP9CDXObject`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：602 行

```asm
00000000003bf614	sub	sp, sp, #0x110
00000000003bf618	stp	d11, d10, [sp, #0x90]
00000000003bf61c	stp	d9, d8, [sp, #0xa0]
00000000003bf620	stp	x28, x27, [sp, #0xb0]
00000000003bf624	stp	x26, x25, [sp, #0xc0]
00000000003bf628	stp	x24, x23, [sp, #0xd0]
00000000003bf62c	stp	x22, x21, [sp, #0xe0]
00000000003bf630	stp	x20, x19, [sp, #0xf0]
00000000003bf634	stp	x29, x30, [sp, #0x100]
00000000003bf638	add	x29, sp, #0x100
00000000003bf63c	mov	x23, x2
00000000003bf640	mov	x22, x1
00000000003bf644	mov	x20, x0
00000000003bf648	mov	w0, #0x188
00000000003bf64c	bl	0x889298 ; symbol stub for: __Znwm
00000000003bf650	mov	x19, x0
00000000003bf654	ldr	w8, [x20, #0x18]
00000000003bf658	add	w1, w8, #0x1
00000000003bf65c	str	w1, [x20, #0x18]
00000000003bf660	bl	__ZN7CDXBondC1Ei
00000000003bf664	ldr	w8, [x20, #0xfc]
00000000003bf668	add	w9, w8, #0x1
00000000003bf66c	str	w9, [x20, #0xfc]
00000000003bf670	ldr	w9, [x19, #0xf0]
00000000003bf674	orr	w9, w9, #0x8
00000000003bf678	str	w9, [x19, #0xf0]
00000000003bf67c	mov	w9, #0x2710
00000000003bf680	add	w8, w8, w9
00000000003bf684	strh	w8, [x19, #0x58]
00000000003bf688	ldp	x21, x8, [x22, #0x10]
00000000003bf68c	cmp	x21, x8
00000000003bf690	b.eq	0x3bfecc
00000000003bf694	str	x23, [sp, #0x68]
00000000003bf698	str	wzr, [sp, #0x74]
00000000003bf69c	str	wzr, [sp, #0x64]
00000000003bf6a0	add	x9, x20, #0xc8
00000000003bf6a4	add	x10, x20, #0xd8
00000000003bf6a8	add	x8, x20, #0xb0
00000000003bf6ac	stp	x8, x9, [sp, #0x30]
00000000003bf6b0	add	x8, x20, #0xc0
00000000003bf6b4	stp	x8, x10, [sp, #0x18]
00000000003bf6b8	add	x9, x20, #0x98
00000000003bf6bc	add	x8, x20, #0xa8
00000000003bf6c0	str	x8, [sp, #0x28]
00000000003bf6c4	add	x8, x20, #0x148
00000000003bf6c8	stp	x8, x9, [sp, #0x40]
00000000003bf6cc	add	x9, x19, #0x160
00000000003bf6d0	add	x8, x20, #0x150
00000000003bf6d4	stp	x8, x9, [sp, #0x50]
00000000003bf6d8	add	x9, x20, #0xe0
00000000003bf6dc	add	x8, x20, #0xf0
00000000003bf6e0	stp	x8, x9, [sp, #0x8]
00000000003bf6e4	adrp	x25, 1535 ; 0x9be000
00000000003bf6e8	add	x25, x25, #0x938
00000000003bf6ec	fmov	d8, #10.00000000
00000000003bf6f0	adrp	x8, 1436 ; 0x95b000
00000000003bf6f4	ldr	d9, [x8, #0xc10]
00000000003bf6f8	movi.2s	v10, #0x1
00000000003bf6fc	adrp	x23, 1560 ; 0x9d7000
00000000003bf700	add	x23, x23, #0x630
00000000003bf704	adrp	x27, 1560 ; 0x9d7000
00000000003bf708	add	x27, x27, #0x6c0
00000000003bf70c	ldr	x28, [x21]
00000000003bf710	cbz	x28, 0x3bf748
00000000003bf714	mov	x0, x28
00000000003bf718	mov	x1, x25
00000000003bf71c	mov	x2, x23
00000000003bf720	mov	x3, #0x0
00000000003bf724	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003bf728	mov	x26, x0
00000000003bf72c	mov	x0, x28
00000000003bf730	mov	x1, x25
00000000003bf734	mov	x2, x27
00000000003bf738	mov	x3, #0x0
00000000003bf73c	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003bf740	mov	x24, x0
00000000003bf744	b	0x3bf750
00000000003bf748	mov	x26, #0x0
00000000003bf74c	mov	x24, #0x0
00000000003bf750	ldr	w8, [x28, #0x8]
00000000003bf754	cmp	w8, #0x50
00000000003bf758	b.gt	0x3bf7f4
00000000003bf75c	sub	w9, w8, #0x27
00000000003bf760	cmp	w9, #0x7
00000000003bf764	b.hi	0x3bf868
00000000003bf768	adrp	x11, 1444 ; 0x963000
00000000003bf76c	add	x11, x11, #0xe0a
00000000003bf770	adr	x8, #16
00000000003bf774	ldrh	w10, [x11, x9, lsl #1]
00000000003bf778	add	x8, x8, x10, lsl #2
00000000003bf77c	br	x8
00000000003bf780	mov	x0, x28
00000000003bf784	mov	x1, x25
00000000003bf788	adrp	x2, 1560 ; 0x9d7000
00000000003bf78c	add	x2, x2, #0x708
00000000003bf790	mov	x3, #0x0
00000000003bf794	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003bf798	cbz	x0, 0x3bfe7c
00000000003bf79c	mov	x26, x0
00000000003bf7a0	add	x1, x0, #0x2c
00000000003bf7a4	str	x1, [sp, #0x80]
00000000003bf7a8	add	x3, sp, #0x80
00000000003bf7ac	add	x4, sp, #0x78
00000000003bf7b0	ldr	x28, [sp, #0x68]
00000000003bf7b4	mov	x0, x28
00000000003bf7b8	adrp	x2, 1509 ; 0x9a4000
00000000003bf7bc	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003bf7c0	bl	__ZNSt3__16__treeINS_12__value_typeIiP12MDLSketchObjEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000003bf7c4	ldr	x1, [x0, #0x28]
00000000003bf7c8	mov	x0, x20
00000000003bf7cc	bl	__ZN11SketchToCDX14SketchToCDXObjEPK12MDLSketchObj
00000000003bf7d0	cbz	x0, 0x3bf9b4
00000000003bf7d4	adrp	x1, 1558 ; 0x9d5000
00000000003bf7d8	add	x1, x1, #0x3e0
00000000003bf7dc	adrp	x2, 1535 ; 0x9be000
00000000003bf7e0	add	x2, x2, #0xc00
00000000003bf7e4	mov	x3, #0x0
00000000003bf7e8	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003bf7ec	mov	x24, x0
00000000003bf7f0	b	0x3bf9b8
00000000003bf7f4	cmp	w8, #0x57
00000000003bf7f8	b.le	0x3bf840
00000000003bf7fc	cmp	w8, #0x58
00000000003bf800	b.eq	0x3bf968
00000000003bf804	cmp	w8, #0xce
00000000003bf808	b.eq	0x3bf988
00000000003bf80c	cmp	w8, #0xcf
00000000003bf810	b.ne	0x3bfe7c
00000000003bf814	ldr	w8, [x19, #0x140]
00000000003bf818	cmp	w8, #0x2
00000000003bf81c	b.ne	0x3bfe7c
00000000003bf820	cbz	x24, 0x3bfe7c
00000000003bf824	ldp	x9, x8, [x20, #0xb8]
00000000003bf828	cmp	x9, x8
00000000003bf82c	b.eq	0x3bfaf8
00000000003bf830	ldr	w8, [x24, #0x2c]
00000000003bf834	str	w8, [x9], #0x4
00000000003bf838	str	x9, [x20, #0xb8]
00000000003bf83c	b	0x3bfcbc
00000000003bf840	cmp	w8, #0x51
00000000003bf844	b.eq	0x3bf950
00000000003bf848	cmp	w8, #0x52
00000000003bf84c	ccmp	x26, #0x0, #0x4, eq
00000000003bf850	b.eq	0x3bfe7c
00000000003bf854	ldr	w8, [x26, #0x2c]
00000000003bf858	cmp	w8, #0x1
00000000003bf85c	cset	w8, eq
00000000003bf860	str	w8, [sp, #0x74]
00000000003bf864	b	0x3bfe7c
00000000003bf868	cmp	w8, #0x5
00000000003bf86c	ccmp	x26, #0x0, #0x4, eq
00000000003bf870	b.eq	0x3bfe7c
00000000003bf874	ldp	x9, x8, [x20, #0xd0]
00000000003bf878	cmp	x9, x8
00000000003bf87c	b.eq	0x3bfaa8
00000000003bf880	ldr	w8, [x26, #0x2c]
00000000003bf884	str	w8, [x9], #0x4
00000000003bf888	str	x9, [x20, #0xd0]
00000000003bf88c	b	0x3bfc60
00000000003bf890	cbz	x26, 0x3bfe7c
00000000003bf894	ldr	w8, [x26, #0x2c]
00000000003bf898	add	w8, w8, #0x1
00000000003bf89c	cmp	w8, #0x10
00000000003bf8a0	b.hi	0x3bfd3c
00000000003bf8a4	adrp	x11, 1444 ; 0x963000
00000000003bf8a8	add	x11, x11, #0xe1a
00000000003bf8ac	adr	x9, #16
00000000003bf8b0	ldrh	w10, [x11, x8, lsl #1]
00000000003bf8b4	add	x9, x9, x10, lsl #2
00000000003bf8b8	br	x9
00000000003bf8bc	mov	w8, #0x5
00000000003bf8c0	b	0x3bfd48
00000000003bf8c4	cbz	x26, 0x3bfe7c
00000000003bf8c8	ldr	w8, [x26, #0x2c]
00000000003bf8cc	sub	w8, w8, #0x2
00000000003bf8d0	cmp	w8, #0x8
00000000003bf8d4	b.hi	0x3bfd28
00000000003bf8d8	adrp	x11, 1444 ; 0x963000
00000000003bf8dc	add	x11, x11, #0xe3c
00000000003bf8e0	adr	x9, #16
00000000003bf8e4	ldrh	w10, [x11, x8, lsl #1]
00000000003bf8e8	add	x9, x9, x10, lsl #2
00000000003bf8ec	br	x9
00000000003bf8f0	mov	w8, #0x2
00000000003bf8f4	b	0x3bfd2c
00000000003bf8f8	cbz	x26, 0x3bfe7c
00000000003bf8fc	ldr	w8, [x26, #0x2c]
00000000003bf900	cmp	w8, #0x1
00000000003bf904	b.eq	0x3bf910
00000000003bf908	cmp	w8, #0x2
00000000003bf90c	b.ne	0x3bfaa0
00000000003bf910	str	w8, [x19, #0x154]
00000000003bf914	b	0x3bfe7c
00000000003bf918	cbz	x26, 0x3bfe7c
00000000003bf91c	ldr	w8, [x26, #0x2c]
00000000003bf920	sub	w9, w8, #0x3
00000000003bf924	cmp	w9, #0x2
00000000003bf928	b.lo	0x3bf9a8
00000000003bf92c	cmp	w8, #0x1
00000000003bf930	b.eq	0x3bfb48
00000000003bf934	cmp	w8, #0x6
00000000003bf938	b.ne	0x3bfe7c
00000000003bf93c	mov	w8, #0x3
00000000003bf940	b	0x3bfb4c
00000000003bf944	cbz	x26, 0x3bfe7c
00000000003bf948	str	wzr, [x19, #0x150]
00000000003bf94c	b	0x3bfe7c
00000000003bf950	ldr	w8, [x20, #0xfc]
00000000003bf954	ldr	w9, [x19, #0xf0]
00000000003bf958	orr	w9, w9, #0x8
00000000003bf95c	str	w9, [x19, #0xf0]
00000000003bf960	strh	w8, [x19, #0x58]
00000000003bf964	b	0x3bfe7c
00000000003bf968	mov	x0, x20
00000000003bf96c	mov	x1, x28
00000000003bf970	bl	__ZN11SketchToCDX13GetColorIndexEP12MDLSketchObj
00000000003bf974	ldr	w8, [x19, #0xf0]
00000000003bf978	orr	w8, w8, #0x10
00000000003bf97c	str	w8, [x19, #0xf0]
00000000003bf980	strh	w0, [x19, #0x5a]
00000000003bf984	b	0x3bfe7c
00000000003bf988	cbz	x24, 0x3bfe7c
00000000003bf98c	ldp	x9, x8, [x20, #0xa0]
00000000003bf990	cmp	x9, x8
00000000003bf994	b.eq	0x3bfa50
00000000003bf998	ldr	w8, [x24, #0x2c]
00000000003bf99c	str	w8, [x9], #0x4
00000000003bf9a0	str	x9, [x20, #0xa0]
00000000003bf9a4	b	0x3bfc04
00000000003bf9a8	mov	w8, #0x8
00000000003bf9ac	str	w8, [x19, #0x144]
00000000003bf9b0	b	0x3bfe7c
00000000003bf9b4	mov	x24, #0x0
00000000003bf9b8	add	x1, x26, #0x30
00000000003bf9bc	str	x1, [sp, #0x80]
00000000003bf9c0	add	x3, sp, #0x80
00000000003bf9c4	add	x4, sp, #0x78
00000000003bf9c8	mov	x0, x28
00000000003bf9cc	adrp	x2, 1509 ; 0x9a4000
00000000003bf9d0	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003bf9d4	bl	__ZNSt3__16__treeINS_12__value_typeIiP12MDLSketchObjEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000003bf9d8	ldr	x1, [x0, #0x28]
00000000003bf9dc	mov	x0, x20
00000000003bf9e0	bl	__ZN11SketchToCDX14SketchToCDXObjEPK12MDLSketchObj
00000000003bf9e4	cbz	x0, 0x3bfe7c
00000000003bf9e8	adrp	x1, 1558 ; 0x9d5000
00000000003bf9ec	add	x1, x1, #0x3e0
00000000003bf9f0	adrp	x2, 1535 ; 0x9be000
00000000003bf9f4	add	x2, x2, #0xc00
00000000003bf9f8	mov	x3, #0x0
; ... (truncated 352 instructions)
```

### `SketchToCDX::MakeCDXTextAndChemicalProperty(CDXObject*, MDLSketchObj const*, std::__1::map<int, MDLSketchObj*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, MDLSketchObj*>>>&, std::__1::vector<std::__1::pair<MDLSketchObj const*, MDLSketchObj const*>, std::__1::allocator<std::__1::pair<MDLSketchObj const*, MDLSketchObj const*>>>&)`

- **符号原名**：`__ZN11SketchToCDX30MakeCDXTextAndChemicalPropertyEP9CDXObjectPK12MDLSketchObjRNSt3__13mapIiPS2_NS5_4lessIiEENS5_9allocatorINS5_4pairIKiS7_EEEEEERNS5_6vectorINSB_IS4_S4_EENSA_ISI_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：403 行

```asm
00000000003c4b40	sub	sp, sp, #0x80
00000000003c4b44	stp	x26, x25, [sp, #0x30]
00000000003c4b48	stp	x24, x23, [sp, #0x40]
00000000003c4b4c	stp	x22, x21, [sp, #0x50]
00000000003c4b50	stp	x20, x19, [sp, #0x60]
00000000003c4b54	stp	x29, x30, [sp, #0x70]
00000000003c4b58	add	x29, sp, #0x70
00000000003c4b5c	mov	x19, x3
00000000003c4b60	mov	x23, x2
00000000003c4b64	mov	x22, x1
00000000003c4b68	mov	x21, x0
00000000003c4b6c	str	x2, [sp, #0x20]
00000000003c4b70	mov	x1, x2
00000000003c4b74	mov	x2, x3
00000000003c4b78	mov	x3, x4
00000000003c4b7c	bl	__ZN11SketchToCDX11MakeCDXTextEPK12MDLSketchObjRNSt3__13mapIiPS0_NS3_4lessIiEENS3_9allocatorINS3_4pairIKiS5_EEEEEERNS3_6vectorINS9_IS2_S2_EENS8_ISG_EEEE
00000000003c4b80	cbz	x0, 0x3c4fa0
00000000003c4b84	mov	x20, x0
00000000003c4b88	strb	wzr, [x0, #0x89]
00000000003c4b8c	ldr	w8, [x0, #0xf0]
00000000003c4b90	orr	w8, w8, #0x8000000
00000000003c4b94	str	w8, [x0, #0xf0]
00000000003c4b98	mov	w8, #0x5
00000000003c4b9c	str	w8, [sp, #0x1c]
00000000003c4ba0	add	x4, sp, #0x1c
00000000003c4ba4	mov	x0, x21
00000000003c4ba8	mov	x1, x23
00000000003c4bac	mov	x2, x19
00000000003c4bb0	mov	x3, x20
00000000003c4bb4	bl	__ZN11SketchToCDX23MakeCDXChemicalPropertyEPK12MDLSketchObjRNSt3__13mapIiPS0_NS3_4lessIiEENS3_9allocatorINS3_4pairIKiS5_EEEEEEP7CDXTextRN21CDXAttachedDataHelper23AttachedDataTagPositionE
00000000003c4bb8	mov	x19, x0
00000000003c4bbc	cbz	x0, 0x3c4be0
00000000003c4bc0	str	wzr, [sp, #0x18]
00000000003c4bc4	add	x23, x19, #0x30
00000000003c4bc8	ldrsb	w9, [x19, #0x47]
00000000003c4bcc	tbnz	w9, #0x1f, 0x3c4c08
00000000003c4bd0	mov	x8, x23
00000000003c4bd4	cmp	w9, #0xa
00000000003c4bd8	b.eq	0x3c4c18
00000000003c4bdc	b	0x3c4c44
00000000003c4be0	ldr	x8, [x20]
00000000003c4be4	ldr	x1, [x8, #0x48]
00000000003c4be8	mov	x0, x20
00000000003c4bec	ldp	x29, x30, [sp, #0x70]
00000000003c4bf0	ldp	x20, x19, [sp, #0x60]
00000000003c4bf4	ldp	x22, x21, [sp, #0x50]
00000000003c4bf8	ldp	x24, x23, [sp, #0x40]
00000000003c4bfc	ldp	x26, x25, [sp, #0x30]
00000000003c4c00	add	sp, sp, #0x80
00000000003c4c04	br	x1
00000000003c4c08	ldr	x8, [x19, #0x38]
00000000003c4c0c	cmp	x8, #0xa
00000000003c4c10	b.ne	0x3c4c44
00000000003c4c14	ldr	x8, [x23]
00000000003c4c18	ldr	x9, [x8]
00000000003c4c1c	mov	x10, #0x444d
00000000003c4c20	movk	x10, #0x5f4c, lsl #16
00000000003c4c24	movk	x10, #0x5453, lsl #32
00000000003c4c28	movk	x10, #0x4145, lsl #48
00000000003c4c2c	eor	x9, x9, x10
00000000003c4c30	ldrh	w8, [x8, #0x8]
00000000003c4c34	mov	w10, #0x5342
00000000003c4c38	eor	x8, x8, x10
00000000003c4c3c	orr	x8, x9, x8
00000000003c4c40	cbz	x8, 0x3c4d38
00000000003c4c44	mov	x0, sp
00000000003c4c48	add	x4, sp, #0x28
00000000003c4c4c	mov	x1, x23
00000000003c4c50	mov	x2, #0x0
00000000003c4c54	mov	w3, #0xa
00000000003c4c58	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000003c4c5c	ldrsb	w8, [sp, #0x17]
00000000003c4c60	tbnz	w8, #0x1f, 0x3c4c9c
00000000003c4c64	cmp	w8, #0xa
00000000003c4c68	b.ne	0x3c4d48
00000000003c4c6c	ldr	x8, [sp]
00000000003c4c70	mov	x9, #0x444d
00000000003c4c74	movk	x9, #0x5f4c, lsl #16
00000000003c4c78	movk	x9, #0x5453, lsl #32
00000000003c4c7c	movk	x9, #0x5245, lsl #48
00000000003c4c80	eor	x8, x8, x9
00000000003c4c84	ldrh	w9, [sp, #0x8]
00000000003c4c88	mov	w10, #0x4341
00000000003c4c8c	eor	x9, x9, x10
00000000003c4c90	orr	x8, x8, x9
00000000003c4c94	cbnz	x8, 0x3c4d48
00000000003c4c98	b	0x3c4cd8
00000000003c4c9c	ldp	x0, x8, [sp]
00000000003c4ca0	cmp	x8, #0xa
00000000003c4ca4	b.ne	0x3c4d44
00000000003c4ca8	ldr	x8, [x0]
00000000003c4cac	mov	x9, #0x444d
00000000003c4cb0	movk	x9, #0x5f4c, lsl #16
00000000003c4cb4	movk	x9, #0x5453, lsl #32
00000000003c4cb8	movk	x9, #0x5245, lsl #48
00000000003c4cbc	eor	x8, x8, x9
00000000003c4cc0	ldrh	w9, [x0, #0x8]
00000000003c4cc4	mov	w10, #0x4341
00000000003c4cc8	eor	x9, x9, x10
00000000003c4ccc	orr	x24, x8, x9
00000000003c4cd0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003c4cd4	cbnz	x24, 0x3c4d48
00000000003c4cd8	mov	x24, sp
00000000003c4cdc	mov	x0, sp
00000000003c4ce0	add	x4, sp, #0x28
00000000003c4ce4	mov	x1, x23
00000000003c4ce8	mov	w2, #0xa
00000000003c4cec	mov	x3, #-0x1
00000000003c4cf0	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000003c4cf4	ldrsb	w8, [sp, #0x17]
00000000003c4cf8	ldr	x9, [sp]
00000000003c4cfc	cmp	w8, #0x0
00000000003c4d00	csel	x0, x9, x24, lt
00000000003c4d04	bl	__ZN2cs10csStrToIntEPKc
00000000003c4d08	mov	x24, x0
00000000003c4d0c	str	w0, [sp, #0x18]
00000000003c4d10	ldrsb	w8, [sp, #0x17]
00000000003c4d14	tbz	w8, #0x1f, 0x3c4d20
00000000003c4d18	ldr	x0, [sp]
00000000003c4d1c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003c4d20	ldr	w8, [x21, #0x178]
00000000003c4d24	cmp	w24, w8
00000000003c4d28	b.le	0x3c4d30
00000000003c4d2c	str	w24, [x21, #0x178]
00000000003c4d30	mov	w25, #0x4
00000000003c4d34	b	0x3c4e28
00000000003c4d38	mov	w24, #0x0
00000000003c4d3c	mov	w25, #0x2
00000000003c4d40	b	0x3c4e28
00000000003c4d44	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003c4d48	mov	x0, sp
00000000003c4d4c	add	x4, sp, #0x28
00000000003c4d50	mov	x1, x23
00000000003c4d54	mov	x2, #0x0
00000000003c4d58	mov	w3, #0xa
00000000003c4d5c	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000003c4d60	ldrsb	w8, [sp, #0x17]
00000000003c4d64	tbnz	w8, #0x1f, 0x3c4da0
00000000003c4d68	cmp	w8, #0xa
00000000003c4d6c	b.ne	0x3c4e94
00000000003c4d70	ldr	x8, [sp]
00000000003c4d74	mov	x9, #0x444d
00000000003c4d78	movk	x9, #0x5f4c, lsl #16
00000000003c4d7c	movk	x9, #0x5453, lsl #32
00000000003c4d80	movk	x9, #0x5245, lsl #48
00000000003c4d84	eor	x8, x8, x9
00000000003c4d88	ldrh	w9, [sp, #0x8]
00000000003c4d8c	mov	w10, #0x4c45
00000000003c4d90	eor	x9, x9, x10
00000000003c4d94	orr	x8, x8, x9
00000000003c4d98	cbnz	x8, 0x3c4e94
00000000003c4d9c	b	0x3c4ddc
00000000003c4da0	ldp	x0, x8, [sp]
00000000003c4da4	cmp	x8, #0xa
00000000003c4da8	b.ne	0x3c4e90
00000000003c4dac	ldr	x8, [x0]
00000000003c4db0	mov	x9, #0x444d
00000000003c4db4	movk	x9, #0x5f4c, lsl #16
00000000003c4db8	movk	x9, #0x5453, lsl #32
00000000003c4dbc	movk	x9, #0x5245, lsl #48
00000000003c4dc0	eor	x8, x8, x9
00000000003c4dc4	ldrh	w9, [x0, #0x8]
00000000003c4dc8	mov	w10, #0x4c45
00000000003c4dcc	eor	x9, x9, x10
00000000003c4dd0	orr	x24, x8, x9
00000000003c4dd4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003c4dd8	cbnz	x24, 0x3c4e94
00000000003c4ddc	mov	x24, sp
00000000003c4de0	mov	x0, sp
00000000003c4de4	add	x4, sp, #0x28
00000000003c4de8	mov	x1, x23
00000000003c4dec	mov	w2, #0xa
00000000003c4df0	mov	x3, #-0x1
00000000003c4df4	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000003c4df8	ldrsb	w8, [sp, #0x17]
00000000003c4dfc	ldr	x9, [sp]
00000000003c4e00	cmp	w8, #0x0
00000000003c4e04	csel	x0, x9, x24, lt
00000000003c4e08	bl	__ZN2cs10csStrToIntEPKc
00000000003c4e0c	mov	x24, x0
00000000003c4e10	str	w0, [sp, #0x18]
00000000003c4e14	ldrsb	w8, [sp, #0x17]
00000000003c4e18	tbz	w8, #0x1f, 0x3c4e24
00000000003c4e1c	ldr	x0, [sp]
00000000003c4e20	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003c4e24	mov	w25, #0x3
00000000003c4e28	ldp	x8, x9, [x19, #0x60]
00000000003c4e2c	sub	x9, x9, x8
00000000003c4e30	cmp	x9, #0x4
00000000003c4e34	b.ne	0x3c4e94
00000000003c4e38	ldr	w1, [x8]
00000000003c4e3c	mov	x0, x22
00000000003c4e40	bl	__ZNK9CDXObject8FindByIDEi
00000000003c4e44	cbz	x0, 0x3c4e94
00000000003c4e48	adrp	x1, 1553 ; 0x9d5000
00000000003c4e4c	add	x1, x1, #0x3e0
00000000003c4e50	adrp	x2, 1530 ; 0x9be000
00000000003c4e54	add	x2, x2, #0xc00
00000000003c4e58	mov	x3, #0x0
00000000003c4e5c	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003c4e60	cbz	x0, 0x3c4e94
00000000003c4e64	mov	x23, x0
00000000003c4e68	cmp	w25, #0x4
00000000003c4e6c	b.eq	0x3c4ff0
00000000003c4e70	cmp	w25, #0x3
00000000003c4e74	b.eq	0x3c4fbc
00000000003c4e78	cmp	w25, #0x2
00000000003c4e7c	b.ne	0x3c5040
00000000003c4e80	ldr	x8, [x21, #0x110]
00000000003c4e84	add	x8, x8, #0x1
00000000003c4e88	str	x8, [x21, #0x110]
00000000003c4e8c	b	0x3c5040
00000000003c4e90	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003c4e94	add	x0, x21, #0x20
00000000003c4e98	add	x8, sp, #0x20
00000000003c4e9c	str	x8, [sp]
00000000003c4ea0	adrp	x2, 1504 ; 0x9a4000
00000000003c4ea4	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003c4ea8	add	x1, sp, #0x20
00000000003c4eac	mov	x3, sp
00000000003c4eb0	add	x4, sp, #0x28
00000000003c4eb4	bl	__ZNSt3__16__treeINS_12__value_typeIPK12MDLSketchObjNS_6vectorIP9CDXObjectNS_9allocatorIS7_EEEEEENS_19__map_value_compareIS4_SB_NS_4lessIS4_EELb1EEENS8_ISB_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSM_IJEEEEEENS_4pairINS_15__tree_iteratorISB_PNS_11__tree_nodeISB_PvEElEEbEERKT_DpOT0_
00000000003c4eb8	mov	x23, x0
00000000003c4ebc	ldr	x9, [x0, #0x30]
00000000003c4ec0	ldr	x8, [x0, #0x38]!
00000000003c4ec4	cmp	x9, x8
00000000003c4ec8	b.hs	0x3c4ed8
00000000003c4ecc	str	x20, [x9], #0x8
00000000003c4ed0	str	x9, [x23, #0x30]
00000000003c4ed4	b	0x3c4f64
00000000003c4ed8	add	x24, x23, #0x28
00000000003c4edc	ldr	x10, [x24]
00000000003c4ee0	sub	x9, x9, x10
00000000003c4ee4	asr	x25, x9, #3
00000000003c4ee8	add	x9, x25, #0x1
00000000003c4eec	lsr	x11, x9, #61
00000000003c4ef0	cbnz	x11, 0x3c50d0
00000000003c4ef4	mov	x11, #0x7ffffffffffffff8
00000000003c4ef8	sub	x8, x8, x10
00000000003c4efc	asr	x10, x8, #2
00000000003c4f00	cmp	x10, x9
00000000003c4f04	csel	x9, x10, x9, hi
00000000003c4f08	cmp	x8, x11
00000000003c4f0c	mov	x8, #0x1fffffffffffffff
00000000003c4f10	csel	x1, x9, x8, lo
00000000003c4f14	cbz	x1, 0x3c4f20
00000000003c4f18	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP9CDXObjectEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000003c4f1c	b	0x3c4f24
00000000003c4f20	mov	x0, #0x0
00000000003c4f24	add	x9, x0, x25, lsl #3
; ... (truncated 153 instructions)
```

### `SketchToCDX::MakeCDXChemicalProperty(MDLSketchObj const*, std::__1::map<int, MDLSketchObj*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, MDLSketchObj*>>>&, CDXText*, CDXAttachedDataHelper::AttachedDataTagPosition&)`

- **符号原名**：`__ZN11SketchToCDX23MakeCDXChemicalPropertyEPK12MDLSketchObjRNSt3__13mapIiPS0_NS3_4lessIiEENS3_9allocatorINS3_4pairIKiS5_EEEEEEP7CDXTextRN21CDXAttachedDataHelper23AttachedDataTagPositionE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：367 行

```asm
00000000003c77dc	sub	sp, sp, #0xe0
00000000003c77e0	stp	x28, x27, [sp, #0x80]
00000000003c77e4	stp	x26, x25, [sp, #0x90]
00000000003c77e8	stp	x24, x23, [sp, #0xa0]
00000000003c77ec	stp	x22, x21, [sp, #0xb0]
00000000003c77f0	stp	x20, x19, [sp, #0xc0]
00000000003c77f4	stp	x29, x30, [sp, #0xd0]
00000000003c77f8	add	x29, sp, #0xd0
00000000003c77fc	stp	x3, x4, [sp, #0x8]
00000000003c7800	str	x2, [sp, #0x30]
00000000003c7804	mov	x21, x1
00000000003c7808	mov	x20, x0
00000000003c780c	mov	w0, #0xa8
00000000003c7810	bl	0x889298 ; symbol stub for: __Znwm
00000000003c7814	mov	x19, x0
00000000003c7818	ldr	w8, [x20, #0x18]
00000000003c781c	add	w1, w8, #0x1
00000000003c7820	str	w1, [x20, #0x18]
00000000003c7824	bl	__ZN19CDXChemicalPropertyC1Ei
00000000003c7828	stp	xzr, xzr, [sp, #0x60]
00000000003c782c	str	xzr, [sp, #0x70]
00000000003c7830	ldp	x9, x8, [x21, #0x10]
00000000003c7834	cmp	x9, x8
00000000003c7838	b.eq	0x3c7a74
00000000003c783c	add	x25, x20, #0x20
00000000003c7840	add	x24, x19, #0x60
00000000003c7844	add	x26, x19, #0x70
00000000003c7848	add	x8, x19, #0x30
00000000003c784c	str	x8, [sp, #0x18]
00000000003c7850	adrp	x20, 1501 ; 0x9a4000
00000000003c7854	ldr	x20, [x20, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003c7858	add	x23, sp, #0x58
00000000003c785c	str	x21, [sp, #0x20]
00000000003c7860	str	x9, [sp, #0x28]
00000000003c7864	ldr	x0, [x9]
00000000003c7868	ldr	w21, [x0, #0x8]
00000000003c786c	sub	w8, w21, #0xfb
00000000003c7870	cmp	w8, #0x4
00000000003c7874	b.hi	0x3c7a60
00000000003c7878	adrp	x11, 1436 ; 0x963000
00000000003c787c	add	x11, x11, #0xed1
00000000003c7880	adr	x9, #16
00000000003c7884	ldrb	w10, [x11, x8]
00000000003c7888	add	x9, x9, x10, lsl #2
00000000003c788c	br	x9
00000000003c7890	adrp	x1, 1527 ; 0x9be000
00000000003c7894	add	x1, x1, #0x938
00000000003c7898	adrp	x2, 1552 ; 0x9d7000
00000000003c789c	add	x2, x2, #0x7e0
00000000003c78a0	mov	x3, #0x0
00000000003c78a4	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003c78a8	cbz	x0, 0x3c7a60
00000000003c78ac	ldr	x8, [sp, #0x18]
00000000003c78b0	cmp	w21, #0xfc
00000000003c78b4	b.eq	0x3c78c4
00000000003c78b8	cmp	w21, #0xfe
00000000003c78bc	b.ne	0x3c7a60
00000000003c78c0	add	x8, sp, #0x60
00000000003c78c4	add	x1, x0, #0x30
00000000003c78c8	mov	x0, x8
00000000003c78cc	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000003c78d0	b	0x3c7a60
00000000003c78d4	adrp	x1, 1527 ; 0x9be000
00000000003c78d8	add	x1, x1, #0x938
00000000003c78dc	adrp	x2, 1552 ; 0x9d7000
00000000003c78e0	add	x2, x2, #0x798
00000000003c78e4	mov	x3, #0x0
00000000003c78e8	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003c78ec	str	x0, [sp, #0x38]
00000000003c78f0	cbz	x0, 0x3c7a60
00000000003c78f4	ldr	x8, [sp, #0x38]
00000000003c78f8	ldr	x28, [x8, #0x30]
00000000003c78fc	ldr	x8, [x8, #0x38]
00000000003c7900	cmp	x28, x8
00000000003c7904	b.eq	0x3c7a60
00000000003c7908	str	x28, [sp, #0x40]
00000000003c790c	add	x3, sp, #0x40
00000000003c7910	sub	x4, x29, #0x58
00000000003c7914	ldr	x0, [sp, #0x30]
00000000003c7918	mov	x1, x28
00000000003c791c	mov	x2, x20
00000000003c7920	bl	__ZNSt3__16__treeINS_12__value_typeIiP12MDLSketchObjEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000003c7924	ldr	x8, [x0, #0x28]
00000000003c7928	str	x8, [sp, #0x58]
00000000003c792c	cbz	x8, 0x3c7a28
00000000003c7930	str	x23, [sp, #0x40]
00000000003c7934	add	x1, sp, #0x58
00000000003c7938	add	x3, sp, #0x40
00000000003c793c	sub	x4, x29, #0x58
00000000003c7940	mov	x0, x25
00000000003c7944	mov	x2, x20
00000000003c7948	bl	__ZNSt3__16__treeINS_12__value_typeIPK12MDLSketchObjNS_6vectorIP9CDXObjectNS_9allocatorIS7_EEEEEENS_19__map_value_compareIS4_SB_NS_4lessIS4_EELb1EEENS8_ISB_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSM_IJEEEEEENS_4pairINS_15__tree_iteratorISB_PNS_11__tree_nodeISB_PvEElEEbEERKT_DpOT0_
00000000003c794c	ldr	x27, [x0, #0x28]
00000000003c7950	str	x23, [sp, #0x40]
00000000003c7954	add	x1, sp, #0x58
00000000003c7958	add	x3, sp, #0x40
00000000003c795c	sub	x4, x29, #0x58
00000000003c7960	mov	x0, x25
00000000003c7964	mov	x2, x20
00000000003c7968	bl	__ZNSt3__16__treeINS_12__value_typeIPK12MDLSketchObjNS_6vectorIP9CDXObjectNS_9allocatorIS7_EEEEEENS_19__map_value_compareIS4_SB_NS_4lessIS4_EELb1EEENS8_ISB_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSM_IJEEEEEENS_4pairINS_15__tree_iteratorISB_PNS_11__tree_nodeISB_PvEElEEbEERKT_DpOT0_
00000000003c796c	ldr	x8, [x0, #0x30]
00000000003c7970	cmp	x27, x8
00000000003c7974	b.eq	0x3c7a28
00000000003c7978	ldr	x8, [x27]
00000000003c797c	ldr	w22, [x8, #0x8]
00000000003c7980	ldp	x9, x8, [x19, #0x68]
00000000003c7984	cmp	x9, x8
00000000003c7988	b.hs	0x3c7998
00000000003c798c	str	w22, [x9], #0x4
00000000003c7990	str	x9, [x19, #0x68]
00000000003c7994	b	0x3c7a20
00000000003c7998	ldr	x0, [x24]
00000000003c799c	sub	x10, x9, x0
00000000003c79a0	asr	x21, x10, #2
00000000003c79a4	add	x10, x21, #0x1
00000000003c79a8	lsr	x11, x10, #62
00000000003c79ac	cbnz	x11, 0x3c7d28
00000000003c79b0	sub	x8, x8, x0
00000000003c79b4	asr	x11, x8, #1
00000000003c79b8	cmp	x11, x10
00000000003c79bc	csel	x10, x11, x10, hi
00000000003c79c0	mov	x11, #0x7ffffffffffffffc
00000000003c79c4	cmp	x8, x11
00000000003c79c8	mov	x8, #0x3fffffffffffffff
00000000003c79cc	csel	x1, x10, x8, lo
00000000003c79d0	cbz	x1, 0x3c79e8
00000000003c79d4	mov	x0, x26
00000000003c79d8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000003c79dc	mov	x8, x0
00000000003c79e0	ldp	x0, x9, [x19, #0x60]
00000000003c79e4	b	0x3c79ec
00000000003c79e8	mov	x8, #0x0
00000000003c79ec	add	x10, x8, x21, lsl #2
00000000003c79f0	mov	x11, x10
00000000003c79f4	str	w22, [x11], #0x4
00000000003c79f8	b	0x3c7a04
00000000003c79fc	ldr	w12, [x9, #-0x4]!
00000000003c7a00	str	w12, [x10, #-0x4]!
00000000003c7a04	cmp	x9, x0
00000000003c7a08	b.ne	0x3c79fc
00000000003c7a0c	add	x8, x8, x1, lsl #2
00000000003c7a10	stp	x10, x11, [x19, #0x60]
00000000003c7a14	str	x8, [x19, #0x70]
00000000003c7a18	cbz	x0, 0x3c7a20
00000000003c7a1c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003c7a20	add	x27, x27, #0x8
00000000003c7a24	b	0x3c7950
00000000003c7a28	add	x28, x28, #0x4
00000000003c7a2c	ldr	x8, [sp, #0x38]
00000000003c7a30	b	0x3c78fc
00000000003c7a34	adrp	x1, 1527 ; 0x9be000
00000000003c7a38	add	x1, x1, #0x938
00000000003c7a3c	adrp	x2, 1552 ; 0x9d7000
00000000003c7a40	add	x2, x2, #0x630
00000000003c7a44	mov	x3, #0x0
00000000003c7a48	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003c7a4c	cbz	x0, 0x3c7a60
00000000003c7a50	ldr	w8, [x0, #0x2c]
00000000003c7a54	sub	w8, w8, #0x1
00000000003c7a58	ldr	x9, [sp, #0x10]
00000000003c7a5c	str	w8, [x9]
00000000003c7a60	ldp	x21, x9, [sp, #0x20]
00000000003c7a64	add	x9, x9, #0x8
00000000003c7a68	ldr	x8, [x21, #0x18]
00000000003c7a6c	cmp	x9, x8
00000000003c7a70	b.ne	0x3c7860
00000000003c7a74	ldr	x21, [sp, #0x8]
00000000003c7a78	ldr	w9, [x21, #0x8]
00000000003c7a7c	mov	x8, x19
00000000003c7a80	ldr	x11, [x8, #0x88]!
00000000003c7a84	stur	w9, [x8, #-0x3c]
00000000003c7a88	ldur	x10, [x8, #-0x8]
00000000003c7a8c	cmp	x10, x11
00000000003c7a90	b.hs	0x3c7aa0
00000000003c7a94	str	wzr, [x10], #0x4
00000000003c7a98	str	x10, [x19, #0x80]
00000000003c7a9c	b	0x3c7b2c
00000000003c7aa0	sub	x9, x8, #0x10
00000000003c7aa4	ldr	x0, [x9]
00000000003c7aa8	sub	x12, x10, x0
00000000003c7aac	asr	x20, x12, #2
00000000003c7ab0	add	x12, x20, #0x1
00000000003c7ab4	lsr	x13, x12, #62
00000000003c7ab8	cbnz	x13, 0x3c7d34
00000000003c7abc	mov	x9, #0x7ffffffffffffffc
00000000003c7ac0	sub	x11, x11, x0
00000000003c7ac4	asr	x13, x11, #1
00000000003c7ac8	cmp	x13, x12
00000000003c7acc	csel	x12, x13, x12, hi
00000000003c7ad0	cmp	x11, x9
00000000003c7ad4	mov	x9, #0x3fffffffffffffff
00000000003c7ad8	csel	x1, x12, x9, lo
00000000003c7adc	cbz	x1, 0x3c7af4
00000000003c7ae0	mov	x0, x8
00000000003c7ae4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorI23CDXChemicalPropertyTypeEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS6_m
00000000003c7ae8	mov	x8, x0
00000000003c7aec	ldp	x0, x10, [x19, #0x78]
00000000003c7af0	b	0x3c7af8
00000000003c7af4	mov	x8, #0x0
00000000003c7af8	add	x9, x8, x20, lsl #2
00000000003c7afc	add	x8, x8, x1, lsl #2
00000000003c7b00	mov	x11, x9
00000000003c7b04	str	wzr, [x11], #0x4
00000000003c7b08	cmp	x10, x0
00000000003c7b0c	b.eq	0x3c7b1c
00000000003c7b10	ldr	w12, [x10, #-0x4]!
00000000003c7b14	str	w12, [x9, #-0x4]!
00000000003c7b18	b	0x3c7b08
00000000003c7b1c	stp	x9, x11, [x19, #0x78]
00000000003c7b20	str	x8, [x19, #0x88]
00000000003c7b24	cbz	x0, 0x3c7b2c
00000000003c7b28	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003c7b2c	mov	w8, #0x3
00000000003c7b30	str	w8, [x19, #0x50]
00000000003c7b34	ldur	x8, [x21, #0x34]
00000000003c7b38	str	x8, [x19, #0x58]
00000000003c7b3c	add	x0, x19, #0x30
00000000003c7b40	adrp	x1, 1361 ; 0x918000
00000000003c7b44	add	x1, x1, #0xdb1 ; literal pool for: "Residue"
00000000003c7b48	adrp	x2, 1358 ; 0x915000
00000000003c7b4c	add	x2, x2, #0x2f9 ; literal pool for: ""
00000000003c7b50	add	x8, sp, #0x40
00000000003c7b54	mov	w3, #0x1
00000000003c7b58	mov	w4, #0x0
00000000003c7b5c	bl	__ZN2cs11str_replaceERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPKcSA_NS_11csMatchCaseEb
00000000003c7b60	ldrsb	w9, [sp, #0x57]
00000000003c7b64	and	w8, w9, #0xff
00000000003c7b68	tbnz	w9, #0x1f, 0x3c7b8c
00000000003c7b6c	cmp	w8, #0x2
00000000003c7b70	b.eq	0x3c7c88
00000000003c7b74	cmp	w8, #0x3
00000000003c7b78	b.eq	0x3c7c18
00000000003c7b7c	cmp	w8, #0x4
00000000003c7b80	b.ne	0x3c7cf4
00000000003c7b84	add	x9, sp, #0x40
00000000003c7b88	b	0x3c7ccc
00000000003c7b8c	ldr	x9, [sp, #0x48]
00000000003c7b90	cmp	x9, #0x2
00000000003c7b94	b.ne	0x3c7bac
00000000003c7b98	ldr	x10, [sp, #0x40]
00000000003c7b9c	ldrh	w10, [x10]
00000000003c7ba0	mov	w11, #0x4141
00000000003c7ba4	cmp	w10, w11
00000000003c7ba8	b.eq	0x3c7ce0
00000000003c7bac	cmp	x9, #0x3
00000000003c7bb0	b.ne	0x3c7cc0
00000000003c7bb4	ldr	x9, [sp, #0x40]
00000000003c7bb8	ldrh	w10, [x9]
00000000003c7bbc	mov	w11, #0x4164
00000000003c7bc0	eor	w10, w10, w11
; ... (truncated 117 instructions)
```

### `SketchToCDX::AddAttachedData()`

- **符号原名**：`__ZN11SketchToCDX15AddAttachedDataEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：336 行

```asm
00000000003bda6c	sub	sp, sp, #0xf0
00000000003bda70	stp	x28, x27, [sp, #0x90]
00000000003bda74	stp	x26, x25, [sp, #0xa0]
00000000003bda78	stp	x24, x23, [sp, #0xb0]
00000000003bda7c	stp	x22, x21, [sp, #0xc0]
00000000003bda80	stp	x20, x19, [sp, #0xd0]
00000000003bda84	stp	x29, x30, [sp, #0xe0]
00000000003bda88	add	x29, sp, #0xe0
00000000003bda8c	ldr	x21, [x0, #0x160]
00000000003bda90	add	x23, x0, #0x168
00000000003bda94	cmp	x21, x23
00000000003bda98	b.eq	0x3bdf04
00000000003bda9c	mov	x19, x0
00000000003bdaa0	add	x20, x0, #0x18
00000000003bdaa4	adrp	x22, 1544 ; 0x9c5000
00000000003bdaa8	add	x22, x22, #0xd90
00000000003bdaac	ldr	x24, [x21, #0x20]
00000000003bdab0	cbz	x24, 0x3bde08
00000000003bdab4	ldr	w25, [x21, #0x28]
00000000003bdab8	ldr	x0, [x19, #0x10]
00000000003bdabc	ldr	w1, [x24, #0x4c]
00000000003bdac0	bl	__ZNK9CDXObject17FindByIDRecursiveEi
00000000003bdac4	cbz	x0, 0x3bde08
00000000003bdac8	adrp	x1, 1560 ; 0x9d5000
00000000003bdacc	add	x1, x1, #0x3e0
00000000003bdad0	mov	x2, x22
00000000003bdad4	mov	x3, #0x0
00000000003bdad8	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003bdadc	cbz	x0, 0x3bde08
00000000003bdae0	mov	x26, x0
00000000003bdae4	ldrb	w8, [x0, #0x64]
00000000003bdae8	cbz	w8, 0x3bde08
00000000003bdaec	mov	x0, x24
00000000003bdaf0	ldr	x9, [x0, #0x88]!
00000000003bdaf4	ldur	x8, [x0, #-0x10]
00000000003bdaf8	stur	x8, [x0, #-0x8]
00000000003bdafc	cmp	x8, x9
00000000003bdb00	b.hs	0x3bdb14
00000000003bdb04	mov	w9, #0x17
00000000003bdb08	str	w9, [x8], #0x4
00000000003bdb0c	str	x8, [x24, #0x80]
00000000003bdb10	b	0x3bdb78
00000000003bdb14	sub	x8, x9, x8
00000000003bdb18	asr	x9, x8, #1
00000000003bdb1c	cmp	x9, #0x1
00000000003bdb20	csinc	x9, x9, xzr, hi
00000000003bdb24	mov	x10, #0x7ffffffffffffffc
00000000003bdb28	cmp	x8, x10
00000000003bdb2c	mov	x8, #0x3fffffffffffffff
00000000003bdb30	csel	x1, x9, x8, lo
00000000003bdb34	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorI23CDXChemicalPropertyTypeEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS6_m
00000000003bdb38	mov	x8, x0
00000000003bdb3c	ldp	x0, x10, [x24, #0x78]
00000000003bdb40	mov	x9, x8
00000000003bdb44	mov	w11, #0x17
00000000003bdb48	str	w11, [x9], #0x4
00000000003bdb4c	mov	x11, x8
00000000003bdb50	cmp	x10, x0
00000000003bdb54	b.eq	0x3bdb64
00000000003bdb58	ldr	w12, [x10, #-0x4]!
00000000003bdb5c	str	w12, [x11, #-0x4]!
00000000003bdb60	b	0x3bdb50
00000000003bdb64	add	x8, x8, x1, lsl #2
00000000003bdb68	stp	x11, x9, [x24, #0x78]
00000000003bdb6c	str	x8, [x24, #0x88]
00000000003bdb70	cbz	x0, 0x3bdb78
00000000003bdb74	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003bdb78	mov	x0, x26
00000000003bdb7c	bl	__ZNK7CDXText7GetTextEv
00000000003bdb80	ldrsb	w8, [x0, #0x17]
00000000003bdb84	tbnz	w8, #0x1f, 0x3bdb9c
00000000003bdb88	ldr	q0, [x0]
00000000003bdb8c	str	q0, [sp, #0x70]
00000000003bdb90	ldr	x8, [x0, #0x10]
00000000003bdb94	str	x8, [sp, #0x80]
00000000003bdb98	b	0x3bdba8
00000000003bdb9c	ldp	x1, x2, [x0]
00000000003bdba0	add	x0, sp, #0x70
00000000003bdba4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003bdba8	ldrb	w8, [sp, #0x87]
00000000003bdbac	sxtb	w11, w8
00000000003bdbb0	ldp	x9, x10, [sp, #0x70]
00000000003bdbb4	cmp	w11, #0x0
00000000003bdbb8	add	x12, sp, #0x70
00000000003bdbbc	csel	x13, x9, x12, lt
00000000003bdbc0	csel	x12, x10, x8, lt
00000000003bdbc4	cbz	x12, 0x3bdbe4
00000000003bdbc8	mov	x28, #0x0
00000000003bdbcc	ldrb	w14, [x13, x28]
00000000003bdbd0	cmp	w14, #0x3d
00000000003bdbd4	b.eq	0x3bdc28
00000000003bdbd8	add	x28, x28, #0x1
00000000003bdbdc	cmp	x12, x28
00000000003bdbe0	b.ne	0x3bdbcc
00000000003bdbe4	mov	w27, #0x20
00000000003bdbe8	stp	xzr, xzr, [sp, #0x50]
00000000003bdbec	str	xzr, [sp, #0x60]
00000000003bdbf0	sxtb	w11, w11
00000000003bdbf4	cmp	w11, #0x0
00000000003bdbf8	add	x11, sp, #0x70
00000000003bdbfc	csel	x9, x9, x11, lt
00000000003bdc00	csel	x8, x10, x8, lt
00000000003bdc04	cbz	x8, 0x3bdd44
00000000003bdc08	mov	x28, #0x0
00000000003bdc0c	ldrb	w10, [x9, x28]
00000000003bdc10	cmp	w10, #0x20
00000000003bdc14	b.eq	0x3bdca4
00000000003bdc18	add	x28, x28, #0x1
00000000003bdc1c	cmp	x8, x28
00000000003bdc20	b.ne	0x3bdc0c
00000000003bdc24	b	0x3bdd44
00000000003bdc28	mov	w27, #0x20
00000000003bdc2c	cmp	x12, x28
00000000003bdc30	b.eq	0x3bdbe8
00000000003bdc34	cmn	x28, #0x1
00000000003bdc38	b.eq	0x3bdbe8
00000000003bdc3c	add	x0, sp, #0x50
00000000003bdc40	add	x1, sp, #0x70
00000000003bdc44	add	x4, sp, #0x8
00000000003bdc48	mov	x2, #0x0
00000000003bdc4c	mov	x3, x28
00000000003bdc50	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000003bdc54	add	x0, sp, #0x50
00000000003bdc58	mov	x1, #0x0
00000000003bdc5c	bl	__ZN2cs12str_trimLeftERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPKc
00000000003bdc60	add	x0, sp, #0x50
00000000003bdc64	mov	x1, #0x0
00000000003bdc68	bl	__ZN2cs13str_trimRightERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPKc
00000000003bdc6c	add	x0, sp, #0x8
00000000003bdc70	add	x1, sp, #0x50
00000000003bdc74	bl	__ZN10UTF8StringC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003bdc78	add	x8, sp, #0x38
00000000003bdc7c	add	x0, sp, #0x8
00000000003bdc80	bl	__ZNK14UTF8StringBase14GetUTF32StringEv
00000000003bdc84	add	x0, sp, #0x8
00000000003bdc88	bl	__ZN14UTF8StringBaseD2Ev
00000000003bdc8c	ldrsb	w8, [sp, #0x4f]
00000000003bdc90	tbnz	w8, #0x1f, 0x3bde44
00000000003bdc94	cmp	w8, #0x1
00000000003bdc98	b.ne	0x3bded0
00000000003bdc9c	add	x9, sp, #0x38
00000000003bdca0	b	0x3bde54
00000000003bdca4	cmp	x8, x28
00000000003bdca8	b.eq	0x3bdd44
00000000003bdcac	cmn	x28, #0x1
00000000003bdcb0	b.eq	0x3bdd44
00000000003bdcb4	add	x0, sp, #0x8
00000000003bdcb8	add	x1, sp, #0x70
00000000003bdcbc	add	x4, sp, #0x38
00000000003bdcc0	mov	x2, #0x0
00000000003bdcc4	mov	x3, x28
00000000003bdcc8	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000003bdccc	ldrsb	w8, [sp, #0x67]
00000000003bdcd0	tbz	w8, #0x1f, 0x3bdcdc
00000000003bdcd4	ldr	x0, [sp, #0x50]
00000000003bdcd8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003bdcdc	ldur	q0, [sp, #0x8]
00000000003bdce0	str	q0, [sp, #0x50]
00000000003bdce4	ldr	x8, [sp, #0x18]
00000000003bdce8	str	x8, [sp, #0x60]
00000000003bdcec	add	x0, sp, #0x50
00000000003bdcf0	bl	__ZN21CDXAttachedDataHelper22GetSearchOperatorIndexERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003bdcf4	tbnz	w0, #0x1f, 0x3bdd34
00000000003bdcf8	add	x2, x28, #0x1
00000000003bdcfc	add	x0, sp, #0x8
00000000003bdd00	add	x1, sp, #0x70
00000000003bdd04	add	x4, sp, #0x38
00000000003bdd08	mov	x3, #-0x1
00000000003bdd0c	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000003bdd10	ldrsb	w8, [sp, #0x87]
00000000003bdd14	tbz	w8, #0x1f, 0x3bdd20
00000000003bdd18	ldr	x0, [sp, #0x70]
00000000003bdd1c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003bdd20	ldur	q0, [sp, #0x8]
00000000003bdd24	str	q0, [sp, #0x70]
00000000003bdd28	ldr	x8, [sp, #0x18]
00000000003bdd2c	str	x8, [sp, #0x80]
00000000003bdd30	b	0x3bdd44
00000000003bdd34	add	x0, sp, #0x50
00000000003bdd38	adrp	x1, 1368 ; 0x915000
00000000003bdd3c	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000003bdd40	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000003bdd44	add	x8, sp, #0x8
00000000003bdd48	add	x0, sp, #0x70
00000000003bdd4c	add	x2, sp, #0x50
00000000003bdd50	mov	x1, x27
00000000003bdd54	bl	__ZN21CDXAttachedDataHelper15MakeDisplayTextERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEDiS8_
00000000003bdd58	ldrsb	w8, [sp, #0x87]
00000000003bdd5c	tbz	w8, #0x1f, 0x3bdd68
00000000003bdd60	ldr	x0, [sp, #0x70]
00000000003bdd64	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003bdd68	ldur	q0, [sp, #0x8]
00000000003bdd6c	str	q0, [sp, #0x70]
00000000003bdd70	ldr	x8, [sp, #0x18]
00000000003bdd74	str	x8, [sp, #0x80]
00000000003bdd78	add	x0, sp, #0x8
00000000003bdd7c	add	x1, sp, #0x70
00000000003bdd80	bl	__ZN9CDXStringC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003bdd84	add	x1, sp, #0x8
00000000003bdd88	mov	x0, x26
00000000003bdd8c	bl	__ZN7CDXText7SetTextERK9CDXString
00000000003bdd90	ldr	x0, [sp, #0x20]
00000000003bdd94	cbz	x0, 0x3bdda0
00000000003bdd98	str	x0, [sp, #0x28]
00000000003bdd9c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003bdda0	ldrsb	w8, [sp, #0x1f]
00000000003bdda4	tbz	w8, #0x1f, 0x3bddb0
00000000003bdda8	ldr	x0, [sp, #0x8]
00000000003bddac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003bddb0	add	x1, sp, #0x50
00000000003bddb4	mov	x0, x26
00000000003bddb8	mov	x2, x27
00000000003bddbc	mov	x3, x25
00000000003bddc0	mov	x4, x20
00000000003bddc4	bl	__ZN21CDXAttachedDataHelper23AddAttachedDataInfoTagsER7CDXTextRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEDiNS_23AttachedDataTagPositionERi
00000000003bddc8	cmp	w27, #0x20
00000000003bddcc	b.eq	0x3bdde8
00000000003bddd0	ldr	x0, [x19, #0x10]
00000000003bddd4	mov	x1, x24
00000000003bddd8	mov	x2, x27
00000000003bdddc	mov	x3, x25
00000000003bdde0	mov	x4, x20
00000000003bdde4	bl	__ZN21CDXAttachedDataHelper27AddObjectTagsToBasisObjectsERK9CDXObjectRK19CDXChemicalPropertyDiNS_23AttachedDataTagPositionERi
00000000003bdde8	ldrsb	w8, [sp, #0x67]
00000000003bddec	tbz	w8, #0x1f, 0x3bddf8
00000000003bddf0	ldr	x0, [sp, #0x50]
00000000003bddf4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003bddf8	ldrsb	w8, [sp, #0x87]
00000000003bddfc	tbz	w8, #0x1f, 0x3bde08
00000000003bde00	ldr	x0, [sp, #0x70]
00000000003bde04	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003bde08	ldr	x9, [x21, #0x8]
00000000003bde0c	cbz	x9, 0x3bde20
00000000003bde10	mov	x8, x9
00000000003bde14	ldr	x9, [x9]
00000000003bde18	cbnz	x9, 0x3bde10
00000000003bde1c	b	0x3bde34
00000000003bde20	ldr	x8, [x21, #0x10]
00000000003bde24	ldr	x9, [x8]
00000000003bde28	cmp	x9, x21
00000000003bde2c	mov	x21, x8
00000000003bde30	b.ne	0x3bde20
00000000003bde34	mov	x21, x8
00000000003bde38	cmp	x8, x23
00000000003bde3c	b.ne	0x3bdaac
00000000003bde40	b	0x3bdf04
00000000003bde44	ldr	x9, [sp, #0x40]
00000000003bde48	cmp	x9, #0x1
00000000003bde4c	b.ne	0x3bded8
00000000003bde50	ldr	x9, [sp, #0x38]
; ... (truncated 86 instructions)
```

### `SketchToCDX::DeleteCDXObj(CDXObject*)`

- **符号原名**：`__ZN11SketchToCDX12DeleteCDXObjEP9CDXObject`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：247 行

```asm
00000000003b68f4	sub	sp, sp, #0x70
00000000003b68f8	stp	x26, x25, [sp, #0x20]
00000000003b68fc	stp	x24, x23, [sp, #0x30]
00000000003b6900	stp	x22, x21, [sp, #0x40]
00000000003b6904	stp	x20, x19, [sp, #0x50]
00000000003b6908	stp	x29, x30, [sp, #0x60]
00000000003b690c	add	x29, sp, #0x60
00000000003b6910	cbz	x1, 0x3b6c74
00000000003b6914	mov	x19, x1
00000000003b6918	mov	x20, x0
00000000003b691c	mov	x0, x1
00000000003b6920	bl	__ZNK9CDXObject16ContainedObjectsEv
00000000003b6924	stp	xzr, xzr, [sp, #0x8]
00000000003b6928	str	xzr, [sp, #0x18]
00000000003b692c	cmp	x0, x1
00000000003b6930	b.eq	0x3b6a4c
00000000003b6934	mov	x22, x0
00000000003b6938	mov	x21, x1
00000000003b693c	add	x8, sp, #0x8
00000000003b6940	add	x23, x8, #0x10
00000000003b6944	mov	x24, #0x7ffffffffffffff8
00000000003b6948	mov	x25, #0x1fffffffffffffff
00000000003b694c	ldp	x8, x9, [sp, #0x10]
00000000003b6950	cmp	x8, x9
00000000003b6954	b.eq	0x3b6968
00000000003b6958	ldr	x9, [x22, #0x28]
00000000003b695c	str	x9, [x8], #0x8
00000000003b6960	str	x8, [sp, #0x10]
00000000003b6964	b	0x3b69f0
00000000003b6968	ldr	x9, [sp, #0x8]
00000000003b696c	sub	x8, x8, x9
00000000003b6970	asr	x26, x8, #3
00000000003b6974	add	x9, x26, #0x1
00000000003b6978	lsr	x10, x9, #61
00000000003b697c	cbnz	x10, 0x3b6c90
00000000003b6980	asr	x10, x8, #2
00000000003b6984	cmp	x10, x9
00000000003b6988	csel	x9, x10, x9, hi
00000000003b698c	cmp	x8, x24
00000000003b6990	csel	x1, x9, x25, lo
00000000003b6994	cbz	x1, 0x3b69a4
00000000003b6998	mov	x0, x23
00000000003b699c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP9CDXObjectEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000003b69a0	b	0x3b69a8
00000000003b69a4	mov	x0, #0x0
00000000003b69a8	add	x9, x0, x26, lsl #3
00000000003b69ac	ldr	x8, [x22, #0x28]
00000000003b69b0	mov	x10, x9
00000000003b69b4	str	x8, [x10], #0x8
00000000003b69b8	ldp	x11, x8, [sp, #0x8]
00000000003b69bc	cmp	x8, x11
00000000003b69c0	b.eq	0x3b69d8
00000000003b69c4	ldr	x12, [x8, #-0x8]!
00000000003b69c8	str	x12, [x9, #-0x8]!
00000000003b69cc	cmp	x8, x11
00000000003b69d0	b.ne	0x3b69c4
00000000003b69d4	ldr	x8, [sp, #0x8]
00000000003b69d8	add	x11, x0, x1, lsl #3
00000000003b69dc	stp	x9, x10, [sp, #0x8]
00000000003b69e0	str	x11, [sp, #0x18]
00000000003b69e4	cbz	x8, 0x3b69f0
00000000003b69e8	mov	x0, x8
00000000003b69ec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b69f0	ldr	x9, [x22, #0x8]
00000000003b69f4	cbz	x9, 0x3b6a08
00000000003b69f8	mov	x8, x9
00000000003b69fc	ldr	x9, [x9]
00000000003b6a00	cbnz	x9, 0x3b69f8
00000000003b6a04	b	0x3b6a1c
00000000003b6a08	ldr	x8, [x22, #0x10]
00000000003b6a0c	ldr	x9, [x8]
00000000003b6a10	cmp	x9, x22
00000000003b6a14	mov	x22, x8
00000000003b6a18	b.ne	0x3b6a08
00000000003b6a1c	mov	x22, x8
00000000003b6a20	cmp	x8, x21
00000000003b6a24	b.ne	0x3b694c
00000000003b6a28	ldr	x21, [sp, #0x8]
00000000003b6a2c	ldr	x8, [sp, #0x10]
00000000003b6a30	cmp	x21, x8
00000000003b6a34	b.eq	0x3b6a4c
00000000003b6a38	ldr	x1, [x21]
00000000003b6a3c	mov	x0, x20
00000000003b6a40	bl	__ZN11SketchToCDX12DeleteCDXObjEP9CDXObject
00000000003b6a44	add	x21, x21, #0x8
00000000003b6a48	b	0x3b6a2c
00000000003b6a4c	mov	x21, x20
00000000003b6a50	ldr	x1, [x21, #0x20]!
00000000003b6a54	add	x22, x21, #0x8
00000000003b6a58	cmp	x1, x22
00000000003b6a5c	b.eq	0x3b6b00
00000000003b6a60	ldp	x9, x8, [x1, #0x28]
00000000003b6a64	cmp	x9, x8
00000000003b6a68	b.eq	0x3b6a88
00000000003b6a6c	ldr	x10, [x9]
00000000003b6a70	cmp	x10, x19
00000000003b6a74	b.eq	0x3b6a88
00000000003b6a78	add	x9, x9, #0x8
00000000003b6a7c	cmp	x9, x8
00000000003b6a80	b.ne	0x3b6a6c
00000000003b6a84	mov	x9, x8
00000000003b6a88	ldr	x10, [x1, #0x8]
00000000003b6a8c	cmp	x9, x8
00000000003b6a90	b.eq	0x3b6acc
00000000003b6a94	mov	x8, x1
00000000003b6a98	cbz	x10, 0x3b6aac
00000000003b6a9c	mov	x23, x10
00000000003b6aa0	ldr	x10, [x10]
00000000003b6aa4	cbnz	x10, 0x3b6a9c
00000000003b6aa8	b	0x3b6ac0
00000000003b6aac	ldr	x23, [x8, #0x10]
00000000003b6ab0	ldr	x9, [x23]
00000000003b6ab4	cmp	x9, x8
00000000003b6ab8	mov	x8, x23
00000000003b6abc	b.ne	0x3b6aac
00000000003b6ac0	mov	x0, x21
00000000003b6ac4	bl	__ZNSt3__16__treeINS_12__value_typeIPK12MDLSketchObjNS_6vectorIP9CDXObjectNS_9allocatorIS7_EEEEEENS_19__map_value_compareIS4_SB_NS_4lessIS4_EELb1EEENS8_ISB_EEE5eraseENS_21__tree_const_iteratorISB_PNS_11__tree_nodeISB_PvEElEE
00000000003b6ac8	b	0x3b6af4
00000000003b6acc	cbz	x10, 0x3b6ae0
00000000003b6ad0	mov	x23, x10
00000000003b6ad4	ldr	x10, [x10]
00000000003b6ad8	cbnz	x10, 0x3b6ad0
00000000003b6adc	b	0x3b6af4
00000000003b6ae0	ldr	x23, [x1, #0x10]
00000000003b6ae4	ldr	x8, [x23]
00000000003b6ae8	cmp	x8, x1
00000000003b6aec	mov	x1, x23
00000000003b6af0	b.ne	0x3b6ae0
00000000003b6af4	mov	x1, x23
00000000003b6af8	cmp	x23, x22
00000000003b6afc	b.ne	0x3b6a60
00000000003b6b00	mov	x21, x20
00000000003b6b04	ldr	x1, [x21, #0x38]!
00000000003b6b08	add	x22, x21, #0x8
00000000003b6b0c	cmp	x1, x22
00000000003b6b10	b.eq	0x3b6bb8
00000000003b6b14	ldp	x9, x8, [x1, #0x28]
00000000003b6b18	cmp	x9, x8
00000000003b6b1c	b.eq	0x3b6b40
00000000003b6b20	ldr	w10, [x19, #0x8]
00000000003b6b24	ldr	w11, [x9]
00000000003b6b28	cmp	w11, w10
00000000003b6b2c	b.eq	0x3b6b40
00000000003b6b30	add	x9, x9, #0x4
00000000003b6b34	cmp	x9, x8
00000000003b6b38	b.ne	0x3b6b24
00000000003b6b3c	mov	x9, x8
00000000003b6b40	ldr	x10, [x1, #0x8]
00000000003b6b44	cmp	x9, x8
00000000003b6b48	b.eq	0x3b6b84
00000000003b6b4c	mov	x8, x1
00000000003b6b50	cbz	x10, 0x3b6b64
00000000003b6b54	mov	x23, x10
00000000003b6b58	ldr	x10, [x10]
00000000003b6b5c	cbnz	x10, 0x3b6b54
00000000003b6b60	b	0x3b6b78
00000000003b6b64	ldr	x23, [x8, #0x10]
00000000003b6b68	ldr	x9, [x23]
00000000003b6b6c	cmp	x9, x8
00000000003b6b70	mov	x8, x23
00000000003b6b74	b.ne	0x3b6b64
00000000003b6b78	mov	x0, x21
00000000003b6b7c	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS3_IS6_EEE5eraseENS_21__tree_const_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEE
00000000003b6b80	b	0x3b6bac
00000000003b6b84	cbz	x10, 0x3b6b98
00000000003b6b88	mov	x23, x10
00000000003b6b8c	ldr	x10, [x10]
00000000003b6b90	cbnz	x10, 0x3b6b88
00000000003b6b94	b	0x3b6bac
00000000003b6b98	ldr	x23, [x1, #0x10]
00000000003b6b9c	ldr	x8, [x23]
00000000003b6ba0	cmp	x8, x1
00000000003b6ba4	mov	x1, x23
00000000003b6ba8	b.ne	0x3b6b98
00000000003b6bac	mov	x1, x23
00000000003b6bb0	cmp	x23, x22
00000000003b6bb4	b.ne	0x3b6b14
00000000003b6bb8	ldr	x9, [x20, #0x70]!
00000000003b6bbc	cbz	x9, 0x3b6c3c
00000000003b6bc0	sub	x0, x20, #0x8
00000000003b6bc4	ldr	w8, [x19, #0x8]
00000000003b6bc8	mov	x10, x20
00000000003b6bcc	mov	x11, x9
00000000003b6bd0	ldr	w12, [x11, #0x20]
00000000003b6bd4	add	x13, x11, #0x8
00000000003b6bd8	cmp	w12, w8
00000000003b6bdc	csel	x12, x13, x11, lt
00000000003b6be0	csel	x10, x10, x11, lt
00000000003b6be4	ldr	x11, [x12]
00000000003b6be8	cbnz	x11, 0x3b6bd0
00000000003b6bec	cmp	x10, x20
00000000003b6bf0	b.eq	0x3b6c3c
00000000003b6bf4	ldr	w10, [x10, #0x20]
00000000003b6bf8	cmp	w8, w10
00000000003b6bfc	b.lt	0x3b6c3c
00000000003b6c00	mov	x1, x20
00000000003b6c04	ldr	w10, [x9, #0x20]
00000000003b6c08	add	x11, x9, #0x8
00000000003b6c0c	cmp	w10, w8
00000000003b6c10	csel	x10, x11, x9, lt
00000000003b6c14	csel	x1, x1, x9, lt
00000000003b6c18	ldr	x9, [x10]
00000000003b6c1c	cbnz	x9, 0x3b6c04
00000000003b6c20	cmp	x1, x20
00000000003b6c24	b.eq	0x3b6c34
00000000003b6c28	ldr	w9, [x1, #0x20]
00000000003b6c2c	cmp	w8, w9
00000000003b6c30	b.ge	0x3b6c38
00000000003b6c34	mov	x1, x20
00000000003b6c38	bl	__ZNSt3__16__treeINS_12__value_typeIi14nodeAdjustmentEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE5eraseENS_21__tree_const_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEE
00000000003b6c3c	ldr	x0, [x19, #0x28]
00000000003b6c40	cbz	x0, 0x3b6c54
00000000003b6c44	mov	x1, x19
00000000003b6c48	mov	w2, #0x1
00000000003b6c4c	bl	__ZN9CDXObject11RemoveChildEPS_b
00000000003b6c50	b	0x3b6c64
00000000003b6c54	ldr	x8, [x19]
00000000003b6c58	ldr	x8, [x8, #0x48]
00000000003b6c5c	mov	x0, x19
00000000003b6c60	blr	x8
00000000003b6c64	ldr	x0, [sp, #0x8]
00000000003b6c68	cbz	x0, 0x3b6c74
00000000003b6c6c	str	x0, [sp, #0x10]
00000000003b6c70	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b6c74	ldp	x29, x30, [sp, #0x60]
00000000003b6c78	ldp	x20, x19, [sp, #0x50]
00000000003b6c7c	ldp	x22, x21, [sp, #0x40]
00000000003b6c80	ldp	x24, x23, [sp, #0x30]
00000000003b6c84	ldp	x26, x25, [sp, #0x20]
00000000003b6c88	add	sp, sp, #0x70
00000000003b6c8c	ret
00000000003b6c90	add	x0, sp, #0x8
00000000003b6c94	bl	__ZNKSt3__16vectorIP9CDXObjectNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
00000000003b6c98	brk	#0x1
00000000003b6c9c	b	0x3b6cb4
00000000003b6ca0	b	0x3b6cb4
00000000003b6ca4	b	0x3b6cb4
00000000003b6ca8	b	0x3b6cb4
00000000003b6cac	b	0x3b6cb4
00000000003b6cb0	b	0x3b6cb4
00000000003b6cb4	mov	x19, x0
00000000003b6cb8	ldr	x0, [sp, #0x8]
00000000003b6cbc	cbz	x0, 0x3b6cc8
00000000003b6cc0	str	x0, [sp, #0x10]
00000000003b6cc4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b6cc8	mov	x0, x19
00000000003b6ccc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SketchToCDX::MakeCDXRLogic(MDLSketchObj const*)`

- **符号原名**：`__ZN11SketchToCDX13MakeCDXRLogicEPK12MDLSketchObj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：224 行

```asm
00000000003c47c0	stp	x28, x27, [sp, #-0x60]!
00000000003c47c4	stp	x26, x25, [sp, #0x10]
00000000003c47c8	stp	x24, x23, [sp, #0x20]
00000000003c47cc	stp	x22, x21, [sp, #0x30]
00000000003c47d0	stp	x20, x19, [sp, #0x40]
00000000003c47d4	stp	x29, x30, [sp, #0x50]
00000000003c47d8	add	x29, sp, #0x50
00000000003c47dc	sub	sp, sp, #0x260
00000000003c47e0	mov	x19, x1
00000000003c47e4	mov	x21, x0
00000000003c47e8	mov	w0, #0x1b8
00000000003c47ec	bl	0x889298 ; symbol stub for: __Znwm
00000000003c47f0	ldr	w8, [x21, #0x18]
00000000003c47f4	add	w1, w8, #0x1
00000000003c47f8	str	w1, [x21, #0x18]
00000000003c47fc	str	x0, [sp, #0x28]
00000000003c4800	bl	__ZN9CDXRLogicC1Ei
00000000003c4804	ldp	x20, x8, [x19, #0x10]
00000000003c4808	str	x19, [sp, #0x8]
00000000003c480c	cmp	x20, x8
00000000003c4810	b.eq	0x3c4a90
00000000003c4814	add	x8, sp, #0x150
00000000003c4818	add	x22, x8, #0x8
00000000003c481c	add	x9, sp, #0x48
00000000003c4820	adrp	x10, 1556 ; 0x9d8000
00000000003c4824	add	x10, x10, #0x6c8
00000000003c4828	add	x23, x9, #0x8
00000000003c482c	ldr	x19, [x10]
00000000003c4830	ldr	x24, [x10, #0x18]
00000000003c4834	add	x9, x9, #0x70
00000000003c4838	add	x8, x8, #0x70
00000000003c483c	stp	x8, x9, [sp, #0x18]
00000000003c4840	adrp	x8, 1556 ; 0x9d8000
00000000003c4844	add	x8, x8, #0x750
00000000003c4848	add	x8, x8, #0x10
00000000003c484c	str	x8, [sp, #0x10]
00000000003c4850	ldr	x0, [x20]
00000000003c4854	ldr	w8, [x0, #0x8]
00000000003c4858	cmp	w8, #0xd
00000000003c485c	b.eq	0x3c4a48
00000000003c4860	cmp	w8, #0x32
00000000003c4864	b.ne	0x3c4a7c
00000000003c4868	adrp	x1, 1530 ; 0x9be000
00000000003c486c	add	x1, x1, #0x938
00000000003c4870	adrp	x2, 1555 ; 0x9d7000
00000000003c4874	add	x2, x2, #0xd38
00000000003c4878	mov	x3, #0x0
00000000003c487c	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003c4880	cbz	x0, 0x3c4a7c
00000000003c4884	mov	x25, x0
00000000003c4888	ldr	x26, [x0, #0x30]
00000000003c488c	ldr	x8, [x25, #0x38]
00000000003c4890	cmp	x26, x8
00000000003c4894	b.eq	0x3c4a7c
00000000003c4898	mov	w0, #0x188
00000000003c489c	bl	0x889298 ; symbol stub for: __Znwm
00000000003c48a0	mov	x27, x0
00000000003c48a4	ldr	w8, [x21, #0x18]
00000000003c48a8	add	w1, w8, #0x1
00000000003c48ac	str	w1, [x21, #0x18]
00000000003c48b0	bl	__ZN13CDXRLogicItemC1Ei
00000000003c48b4	add	x0, sp, #0x150
00000000003c48b8	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000003c48bc	add	x0, sp, #0x48
00000000003c48c0	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000003c48c4	add	x0, sp, #0x150
00000000003c48c8	adrp	x1, 1361 ; 0x915000
00000000003c48cc	add	x1, x1, #0x3cf ; literal pool for: "R"
00000000003c48d0	mov	w2, #0x1
00000000003c48d4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000003c48d8	ldr	w1, [x26, #0x2c]
00000000003c48dc	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000003c48e0	add	x8, sp, #0x30
00000000003c48e4	mov	x0, x22
00000000003c48e8	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000003c48ec	add	x28, x27, #0x150
00000000003c48f0	ldrsb	w8, [x27, #0x167]
00000000003c48f4	tbz	w8, #0x1f, 0x3c4900
00000000003c48f8	ldr	x0, [x28]
00000000003c48fc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003c4900	ldr	q0, [sp, #0x30]
00000000003c4904	str	q0, [x28]
00000000003c4908	ldr	x8, [sp, #0x40]
00000000003c490c	str	x8, [x28, #0x10]
00000000003c4910	add	x0, sp, #0x48
00000000003c4914	adrp	x1, 1361 ; 0x915000
00000000003c4918	add	x1, x1, #0x3cf ; literal pool for: "R"
00000000003c491c	mov	w2, #0x1
00000000003c4920	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000003c4924	ldr	w1, [x26, #0x4c]
00000000003c4928	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000003c492c	ldr	w8, [x26, #0x4c]
00000000003c4930	cbz	w8, 0x3c4944
00000000003c4934	add	x8, sp, #0x30
00000000003c4938	mov	x0, x23
00000000003c493c	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000003c4940	b	0x3c4954
00000000003c4944	add	x0, sp, #0x30
00000000003c4948	adrp	x1, 1361 ; 0x915000
00000000003c494c	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000003c4950	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003c4954	add	x28, x27, #0x168
00000000003c4958	ldrsb	w8, [x27, #0x17f]
00000000003c495c	tbz	w8, #0x1f, 0x3c4968
00000000003c4960	ldr	x0, [x28]
00000000003c4964	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003c4968	ldr	q0, [sp, #0x30]
00000000003c496c	str	q0, [x28]
00000000003c4970	ldr	x8, [sp, #0x40]
00000000003c4974	str	x8, [x28, #0x10]
00000000003c4978	ldr	w8, [x26, #0x48]
00000000003c497c	cmp	w8, #0x0
00000000003c4980	cset	w8, ne
00000000003c4984	strb	w8, [x27, #0x180]
00000000003c4988	add	x1, x26, #0x30
00000000003c498c	add	x0, x27, #0x138
00000000003c4990	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000003c4994	ldr	x0, [sp, #0x28]
00000000003c4998	mov	x1, x27
00000000003c499c	mov	x27, #0x0
00000000003c49a0	bl	__ZN9CDXObject8AddChildEPS_
00000000003c49a4	str	x19, [sp, #0x48]
00000000003c49a8	ldur	x8, [x19, #-0x18]
00000000003c49ac	add	x9, sp, #0x48
00000000003c49b0	str	x24, [x9, x8]
00000000003c49b4	ldr	x8, [sp, #0x10]
00000000003c49b8	str	x8, [sp, #0x50]
00000000003c49bc	ldrsb	w8, [sp, #0xa7]
00000000003c49c0	tbz	w8, #0x1f, 0x3c49cc
00000000003c49c4	ldr	x0, [sp, #0x90]
00000000003c49c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003c49cc	mov	x0, x23
00000000003c49d0	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000003c49d4	adrp	x8, 1556 ; 0x9d8000
00000000003c49d8	add	x8, x8, #0x6c8
00000000003c49dc	add	x27, x8, #0x8
00000000003c49e0	add	x0, sp, #0x48
00000000003c49e4	mov	x1, x27
00000000003c49e8	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000003c49ec	ldr	x0, [sp, #0x20]
00000000003c49f0	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000003c49f4	str	x19, [sp, #0x150]
00000000003c49f8	ldur	x8, [x19, #-0x18]
00000000003c49fc	add	x9, sp, #0x150
00000000003c4a00	str	x24, [x9, x8]
00000000003c4a04	adrp	x8, 1556 ; 0x9d8000
00000000003c4a08	add	x8, x8, #0x750
00000000003c4a0c	add	x8, x8, #0x10
00000000003c4a10	str	x8, [sp, #0x158]
00000000003c4a14	ldrsb	w8, [sp, #0x1af]
00000000003c4a18	tbz	w8, #0x1f, 0x3c4a24
00000000003c4a1c	ldr	x0, [sp, #0x198]
00000000003c4a20	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003c4a24	mov	x0, x22
00000000003c4a28	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000003c4a2c	add	x0, sp, #0x150
00000000003c4a30	mov	x1, x27
00000000003c4a34	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000003c4a38	ldr	x0, [sp, #0x18]
00000000003c4a3c	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000003c4a40	add	x26, x26, #0x50
00000000003c4a44	b	0x3c488c
00000000003c4a48	adrp	x1, 1530 ; 0x9be000
00000000003c4a4c	add	x1, x1, #0x938
00000000003c4a50	adrp	x2, 1555 ; 0x9d7000
00000000003c4a54	add	x2, x2, #0xb88
00000000003c4a58	mov	x3, #0x0
00000000003c4a5c	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003c4a60	cbz	x0, 0x3c4a7c
00000000003c4a64	bl	__ZNK13MDLSketchRect9AsCDXRectEv
00000000003c4a68	ldr	x9, [sp, #0x28]
00000000003c4a6c	ldr	w8, [x9, #0xf0]
00000000003c4a70	orr	w8, w8, #0x4
00000000003c4a74	str	w8, [x9, #0xf0]
00000000003c4a78	stp	x0, x1, [x9, #0x48]
00000000003c4a7c	add	x20, x20, #0x8
00000000003c4a80	ldr	x8, [sp, #0x8]
00000000003c4a84	ldr	x8, [x8, #0x18]
00000000003c4a88	cmp	x20, x8
00000000003c4a8c	b.ne	0x3c4850
00000000003c4a90	ldr	x0, [sp, #0x28]
00000000003c4a94	add	sp, sp, #0x260
00000000003c4a98	ldp	x29, x30, [sp, #0x50]
00000000003c4a9c	ldp	x20, x19, [sp, #0x40]
00000000003c4aa0	ldp	x22, x21, [sp, #0x30]
00000000003c4aa4	ldp	x24, x23, [sp, #0x20]
00000000003c4aa8	ldp	x26, x25, [sp, #0x10]
00000000003c4aac	ldp	x28, x27, [sp], #0x60
00000000003c4ab0	ret
00000000003c4ab4	mov	x20, x0
00000000003c4ab8	ldr	x0, [sp, #0x28]
00000000003c4abc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003c4ac0	b	0x3c4b38
00000000003c4ac4	b	0x3c4af8
00000000003c4ac8	b	0x3c4b00
00000000003c4acc	b	0x3c4b00
00000000003c4ad0	mov	x20, x0
00000000003c4ad4	add	x0, sp, #0x150
00000000003c4ad8	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000003c4adc	b	0x3c4b18
00000000003c4ae0	mov	x20, x0
00000000003c4ae4	b	0x3c4b18
00000000003c4ae8	mov	x20, x0
00000000003c4aec	mov	x0, x27
00000000003c4af0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003c4af4	b	0x3c4b28
00000000003c4af8	mov	x20, x0
00000000003c4afc	b	0x3c4b28
00000000003c4b00	mov	x20, x0
00000000003c4b04	add	x0, sp, #0x48
00000000003c4b08	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000003c4b0c	add	x0, sp, #0x150
00000000003c4b10	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000003c4b14	cbz	x27, 0x3c4b28
00000000003c4b18	ldr	x8, [x27]
00000000003c4b1c	ldr	x8, [x8, #0x48]
00000000003c4b20	mov	x0, x27
00000000003c4b24	blr	x8
00000000003c4b28	ldr	x0, [sp, #0x28]
00000000003c4b2c	ldr	x8, [x0]
00000000003c4b30	ldr	x8, [x8, #0x48]
00000000003c4b34	blr	x8
00000000003c4b38	mov	x0, x20
00000000003c4b3c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SketchToCDX::FinishCDXConstraint(MDLSketchObj const*, std::__1::map<int, MDLSketchObj*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, MDLSketchObj*>>>&)`

- **符号原名**：`__ZN11SketchToCDX19FinishCDXConstraintEPK12MDLSketchObjRNSt3__13mapIiPS0_NS3_4lessIiEENS3_9allocatorINS3_4pairIKiS5_EEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：193 行

```asm
00000000003c021c	sub	sp, sp, #0x80
00000000003c0220	stp	x28, x27, [sp, #0x20]
00000000003c0224	stp	x26, x25, [sp, #0x30]
00000000003c0228	stp	x24, x23, [sp, #0x40]
00000000003c022c	stp	x22, x21, [sp, #0x50]
00000000003c0230	stp	x20, x19, [sp, #0x60]
00000000003c0234	stp	x29, x30, [sp, #0x70]
00000000003c0238	add	x29, sp, #0x70
00000000003c023c	mov	x19, x2
00000000003c0240	mov	x20, x1
00000000003c0244	mov	x21, x0
00000000003c0248	bl	__ZN11SketchToCDX14SketchToCDXObjEPK12MDLSketchObj
00000000003c024c	cbz	x0, 0x3c04f8
00000000003c0250	adrp	x1, 1557 ; 0x9d5000
00000000003c0254	add	x1, x1, #0x3e0
00000000003c0258	adrp	x2, 1542 ; 0x9c6000
00000000003c025c	add	x2, x2, #0x710
00000000003c0260	mov	x3, #0x0
00000000003c0264	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003c0268	cbz	x20, 0x3c04f8
00000000003c026c	mov	x22, x0
00000000003c0270	cbz	x0, 0x3c04f8
00000000003c0274	adrp	x1, 1534 ; 0x9be000
00000000003c0278	add	x1, x1, #0x938
00000000003c027c	adrp	x2, 1559 ; 0x9d7000
00000000003c0280	add	x2, x2, #0x5e8
00000000003c0284	mov	x0, x20
00000000003c0288	mov	x3, #0x0
00000000003c028c	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003c0290	cbz	x0, 0x3c04f8
00000000003c0294	ldr	w8, [x0, #0x2c]
00000000003c0298	sub	w8, w8, #0x38
00000000003c029c	cmp	w8, #0x7
00000000003c02a0	b.hi	0x3c02b4
00000000003c02a4	adrp	x9, 1444 ; 0x964000
00000000003c02a8	add	x9, x9, #0x18
00000000003c02ac	ldr	w8, [x9, w8, sxtw #2]
00000000003c02b0	b	0x3c02b8
00000000003c02b4	mov	w8, #0x0
00000000003c02b8	str	w8, [x22, #0x138]
00000000003c02bc	ldp	x25, x8, [x20, #0x10]
00000000003c02c0	cmp	x25, x8
00000000003c02c4	b.eq	0x3c04f8
00000000003c02c8	add	x9, x22, #0x158
00000000003c02cc	add	x8, x22, #0x168
00000000003c02d0	stp	x8, x9, [sp]
00000000003c02d4	adrp	x28, 1508 ; 0x9a4000
00000000003c02d8	ldr	x28, [x28, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003c02dc	ldr	x1, [x25]
00000000003c02e0	ldr	w24, [x1, #0x8]
00000000003c02e4	sub	w8, w24, #0x44
00000000003c02e8	cmp	w8, #0x7
00000000003c02ec	b.hi	0x3c0414
00000000003c02f0	adrp	x11, 1443 ; 0x963000
00000000003c02f4	add	x11, x11, #0xe4e
00000000003c02f8	adr	x9, #16
00000000003c02fc	ldrb	w10, [x11, x8]
00000000003c0300	add	x9, x9, x10, lsl #2
00000000003c0304	br	x9
00000000003c0308	mov	x0, x1
00000000003c030c	adrp	x1, 1534 ; 0x9be000
00000000003c0310	add	x1, x1, #0x938
00000000003c0314	adrp	x2, 1559 ; 0x9d7000
00000000003c0318	add	x2, x2, #0x798
00000000003c031c	mov	x3, #0x0
00000000003c0320	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003c0324	cbz	x0, 0x3c04e8
00000000003c0328	mov	x26, x0
00000000003c032c	ldr	x27, [x0, #0x30]
00000000003c0330	ldr	x8, [x26, #0x38]
00000000003c0334	cmp	x27, x8
00000000003c0338	b.eq	0x3c04e8
00000000003c033c	str	x27, [sp, #0x18]
00000000003c0340	add	x3, sp, #0x18
00000000003c0344	add	x4, sp, #0x10
00000000003c0348	mov	x0, x19
00000000003c034c	mov	x1, x27
00000000003c0350	mov	x2, x28
00000000003c0354	bl	__ZNSt3__16__treeINS_12__value_typeIiP12MDLSketchObjEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000003c0358	ldr	x1, [x0, #0x28]
00000000003c035c	mov	x0, x21
00000000003c0360	bl	__ZN11SketchToCDX14SketchToCDXObjEPK12MDLSketchObj
00000000003c0364	ldr	w24, [x0, #0x8]
00000000003c0368	ldp	x9, x8, [x22, #0x160]
00000000003c036c	cmp	x9, x8
00000000003c0370	b.hs	0x3c0380
00000000003c0374	str	w24, [x9], #0x4
00000000003c0378	str	x9, [x22, #0x160]
00000000003c037c	b	0x3c040c
00000000003c0380	ldr	x10, [sp, #0x8]
00000000003c0384	ldr	x0, [x10]
00000000003c0388	sub	x10, x9, x0
00000000003c038c	asr	x23, x10, #2
00000000003c0390	add	x10, x23, #0x1
00000000003c0394	lsr	x11, x10, #62
00000000003c0398	cbnz	x11, 0x3c0518
00000000003c039c	sub	x8, x8, x0
00000000003c03a0	asr	x11, x8, #1
00000000003c03a4	cmp	x11, x10
00000000003c03a8	csel	x10, x11, x10, hi
00000000003c03ac	mov	x11, #0x7ffffffffffffffc
00000000003c03b0	cmp	x8, x11
00000000003c03b4	mov	x8, #0x3fffffffffffffff
00000000003c03b8	csel	x1, x10, x8, lo
00000000003c03bc	cbz	x1, 0x3c03d4
00000000003c03c0	ldr	x0, [sp]
00000000003c03c4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000003c03c8	mov	x8, x0
00000000003c03cc	ldp	x0, x9, [x22, #0x158]
00000000003c03d0	b	0x3c03d8
00000000003c03d4	mov	x8, #0x0
00000000003c03d8	add	x10, x8, x23, lsl #2
00000000003c03dc	mov	x11, x10
00000000003c03e0	str	w24, [x11], #0x4
00000000003c03e4	cmp	x9, x0
00000000003c03e8	b.eq	0x3c03f8
00000000003c03ec	ldr	w12, [x9, #-0x4]!
00000000003c03f0	str	w12, [x10, #-0x4]!
00000000003c03f4	b	0x3c03e4
00000000003c03f8	add	x8, x8, x1, lsl #2
00000000003c03fc	stp	x10, x11, [x22, #0x158]
00000000003c0400	str	x8, [x22, #0x168]
00000000003c0404	cbz	x0, 0x3c040c
00000000003c0408	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003c040c	add	x27, x27, #0x4
00000000003c0410	b	0x3c0330
00000000003c0414	cmp	w24, #0x53
00000000003c0418	b.eq	0x3c0440
00000000003c041c	cmp	w24, #0x58
00000000003c0420	b.ne	0x3c04e8
00000000003c0424	mov	x0, x21
00000000003c0428	bl	__ZN11SketchToCDX13GetColorIndexEP12MDLSketchObj
00000000003c042c	ldr	w8, [x22, #0xf0]
00000000003c0430	orr	w8, w8, #0x10
00000000003c0434	str	w8, [x22, #0xf0]
00000000003c0438	strh	w0, [x22, #0x5a]
00000000003c043c	b	0x3c04e8
00000000003c0440	mov	x0, x1
00000000003c0444	adrp	x1, 1534 ; 0x9be000
00000000003c0448	add	x1, x1, #0x938
00000000003c044c	adrp	x2, 1559 ; 0x9d7000
00000000003c0450	add	x2, x2, #0x630
00000000003c0454	mov	x3, #0x0
00000000003c0458	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003c045c	cbz	x0, 0x3c04e8
00000000003c0460	cmp	w24, #0x53
00000000003c0464	b.eq	0x3c04d8
00000000003c0468	cmp	w24, #0x4a
00000000003c046c	b.ne	0x3c04e8
00000000003c0470	ldr	w8, [x0, #0x2c]
00000000003c0474	cmp	w8, #0x0
00000000003c0478	cset	w8, ne
00000000003c047c	strb	w8, [x22, #0x151]
00000000003c0480	b	0x3c04e8
00000000003c0484	str	xzr, [x22, #0x140]
00000000003c0488	mov	x0, x1
00000000003c048c	adrp	x1, 1534 ; 0x9be000
00000000003c0490	add	x1, x1, #0x938
00000000003c0494	adrp	x2, 1559 ; 0x9d7000
00000000003c0498	add	x2, x2, #0x870
00000000003c049c	mov	x3, #0x0
00000000003c04a0	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003c04a4	cbz	x0, 0x3c04e8
00000000003c04a8	cmp	w24, #0x4b
00000000003c04ac	b.eq	0x3c04cc
00000000003c04b0	cmp	w24, #0x47
00000000003c04b4	b.eq	0x3c04cc
00000000003c04b8	cmp	w24, #0x46
00000000003c04bc	b.ne	0x3c04e8
00000000003c04c0	ldr	d0, [x0, #0x30]
00000000003c04c4	str	d0, [x22, #0x140]
00000000003c04c8	b	0x3c04e8
00000000003c04cc	ldr	d0, [x0, #0x30]
00000000003c04d0	str	d0, [x22, #0x148]
00000000003c04d4	b	0x3c04e8
00000000003c04d8	ldr	w8, [x0, #0x2c]
00000000003c04dc	cmp	w8, #0x0
00000000003c04e0	cset	w8, ne
00000000003c04e4	strb	w8, [x22, #0x150]
00000000003c04e8	add	x25, x25, #0x8
00000000003c04ec	ldr	x8, [x20, #0x18]
00000000003c04f0	cmp	x25, x8
00000000003c04f4	b.ne	0x3c02dc
00000000003c04f8	ldp	x29, x30, [sp, #0x70]
00000000003c04fc	ldp	x20, x19, [sp, #0x60]
00000000003c0500	ldp	x22, x21, [sp, #0x50]
00000000003c0504	ldp	x24, x23, [sp, #0x40]
00000000003c0508	ldp	x26, x25, [sp, #0x30]
00000000003c050c	ldp	x28, x27, [sp, #0x20]
00000000003c0510	add	sp, sp, #0x80
00000000003c0514	ret
00000000003c0518	ldr	x0, [sp, #0x8]
00000000003c051c	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
```

### `SketchToCDX::FinishCDXGeometry(MDLSketchObj const*, std::__1::map<int, MDLSketchObj*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, MDLSketchObj*>>>&)`

- **符号原名**：`__ZN11SketchToCDX17FinishCDXGeometryEPK12MDLSketchObjRNSt3__13mapIiPS0_NS3_4lessIiEENS3_9allocatorINS3_4pairIKiS5_EEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：168 行

```asm
00000000003bff7c	sub	sp, sp, #0x80
00000000003bff80	stp	x28, x27, [sp, #0x20]
00000000003bff84	stp	x26, x25, [sp, #0x30]
00000000003bff88	stp	x24, x23, [sp, #0x40]
00000000003bff8c	stp	x22, x21, [sp, #0x50]
00000000003bff90	stp	x20, x19, [sp, #0x60]
00000000003bff94	stp	x29, x30, [sp, #0x70]
00000000003bff98	add	x29, sp, #0x70
00000000003bff9c	mov	x19, x2
00000000003bffa0	mov	x20, x1
00000000003bffa4	mov	x21, x0
00000000003bffa8	bl	__ZN11SketchToCDX14SketchToCDXObjEPK12MDLSketchObj
00000000003bffac	cbz	x0, 0x3c01f4
00000000003bffb0	adrp	x1, 1558 ; 0x9d5000
00000000003bffb4	add	x1, x1, #0x3e0
00000000003bffb8	adrp	x2, 1559 ; 0x9d6000
00000000003bffbc	add	x2, x2, #0xaf8
00000000003bffc0	mov	x3, #0x0
00000000003bffc4	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003bffc8	cbz	x20, 0x3c01f4
00000000003bffcc	mov	x22, x0
00000000003bffd0	cbz	x0, 0x3c01f4
00000000003bffd4	adrp	x1, 1535 ; 0x9be000
00000000003bffd8	add	x1, x1, #0x938
00000000003bffdc	adrp	x2, 1560 ; 0x9d7000
00000000003bffe0	add	x2, x2, #0x5e8
00000000003bffe4	mov	x0, x20
00000000003bffe8	mov	x3, #0x0
00000000003bffec	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003bfff0	cbz	x0, 0x3c01f4
00000000003bfff4	ldr	w8, [x0, #0x2c]
00000000003bfff8	and	w9, w8, #0xfffffff8
00000000003bfffc	sub	w8, w8, #0x2f
00000000003c0000	cmp	w9, #0x30
00000000003c0004	csel	w8, w8, wzr, eq
00000000003c0008	str	w8, [x22, #0x138]
00000000003c000c	ldp	x25, x8, [x20, #0x10]
00000000003c0010	cmp	x25, x8
00000000003c0014	b.eq	0x3c01f4
00000000003c0018	add	x9, x22, #0x150
00000000003c001c	add	x8, x22, #0x160
00000000003c0020	stp	x8, x9, [sp]
00000000003c0024	adrp	x28, 1508 ; 0x9a4000
00000000003c0028	ldr	x28, [x28, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003c002c	ldr	x1, [x25]
00000000003c0030	ldr	w8, [x1, #0x8]
00000000003c0034	cmp	w8, #0x4b
00000000003c0038	b.gt	0x3c0074
00000000003c003c	sub	w9, w8, #0x48
00000000003c0040	cmp	w9, #0x2
00000000003c0044	b.hs	0x3c00a0
00000000003c0048	mov	x0, x1
00000000003c004c	adrp	x1, 1534 ; 0x9be000
00000000003c0050	add	x1, x1, #0x938
00000000003c0054	adrp	x2, 1559 ; 0x9d7000
00000000003c0058	add	x2, x2, #0x870
00000000003c005c	mov	x3, #0x0
00000000003c0060	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003c0064	cbz	x0, 0x3c01e4
00000000003c0068	ldr	d0, [x0, #0x30]
00000000003c006c	str	d0, [x22, #0x140]
00000000003c0070	b	0x3c01e4
00000000003c0074	cmp	w8, #0x4c
00000000003c0078	b.eq	0x3c01b4
00000000003c007c	cmp	w8, #0x58
00000000003c0080	b.ne	0x3c01e4
00000000003c0084	mov	x0, x21
00000000003c0088	bl	__ZN11SketchToCDX13GetColorIndexEP12MDLSketchObj
00000000003c008c	ldr	w8, [x22, #0xf0]
00000000003c0090	orr	w8, w8, #0x10
00000000003c0094	str	w8, [x22, #0xf0]
00000000003c0098	strh	w0, [x22, #0x5a]
00000000003c009c	b	0x3c01e4
00000000003c00a0	cmp	w8, #0x44
00000000003c00a4	b.ne	0x3c01e4
00000000003c00a8	mov	x0, x1
00000000003c00ac	adrp	x1, 1534 ; 0x9be000
00000000003c00b0	add	x1, x1, #0x938
00000000003c00b4	adrp	x2, 1559 ; 0x9d7000
00000000003c00b8	add	x2, x2, #0x798
00000000003c00bc	mov	x3, #0x0
00000000003c00c0	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003c00c4	cbz	x0, 0x3c01e4
00000000003c00c8	mov	x27, x0
00000000003c00cc	ldr	x26, [x0, #0x30]
00000000003c00d0	ldr	x8, [x27, #0x38]
00000000003c00d4	cmp	x26, x8
00000000003c00d8	b.eq	0x3c01e4
00000000003c00dc	str	x26, [sp, #0x18]
00000000003c00e0	add	x3, sp, #0x18
00000000003c00e4	add	x4, sp, #0x10
00000000003c00e8	mov	x0, x19
00000000003c00ec	mov	x1, x26
00000000003c00f0	mov	x2, x28
00000000003c00f4	bl	__ZNSt3__16__treeINS_12__value_typeIiP12MDLSketchObjEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000003c00f8	ldr	x1, [x0, #0x28]
00000000003c00fc	mov	x0, x21
00000000003c0100	bl	__ZN11SketchToCDX14SketchToCDXObjEPK12MDLSketchObj
00000000003c0104	ldr	w24, [x0, #0x8]
00000000003c0108	ldp	x9, x8, [x22, #0x158]
00000000003c010c	cmp	x9, x8
00000000003c0110	b.hs	0x3c0120
00000000003c0114	str	w24, [x9], #0x4
00000000003c0118	str	x9, [x22, #0x158]
00000000003c011c	b	0x3c01ac
00000000003c0120	ldr	x10, [sp, #0x8]
00000000003c0124	ldr	x0, [x10]
00000000003c0128	sub	x10, x9, x0
00000000003c012c	asr	x23, x10, #2
00000000003c0130	add	x10, x23, #0x1
00000000003c0134	lsr	x11, x10, #62
00000000003c0138	cbnz	x11, 0x3c0214
00000000003c013c	sub	x8, x8, x0
00000000003c0140	asr	x11, x8, #1
00000000003c0144	cmp	x11, x10
00000000003c0148	csel	x10, x11, x10, hi
00000000003c014c	mov	x11, #0x7ffffffffffffffc
00000000003c0150	cmp	x8, x11
00000000003c0154	mov	x8, #0x3fffffffffffffff
00000000003c0158	csel	x1, x10, x8, lo
00000000003c015c	cbz	x1, 0x3c0174
00000000003c0160	ldr	x0, [sp]
00000000003c0164	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000003c0168	mov	x8, x0
00000000003c016c	ldp	x0, x9, [x22, #0x150]
00000000003c0170	b	0x3c0178
00000000003c0174	mov	x8, #0x0
00000000003c0178	add	x10, x8, x23, lsl #2
00000000003c017c	mov	x11, x10
00000000003c0180	str	w24, [x11], #0x4
00000000003c0184	cmp	x9, x0
00000000003c0188	b.eq	0x3c0198
00000000003c018c	ldr	w12, [x9, #-0x4]!
00000000003c0190	str	w12, [x10, #-0x4]!
00000000003c0194	b	0x3c0184
00000000003c0198	add	x8, x8, x1, lsl #2
00000000003c019c	stp	x10, x11, [x22, #0x150]
00000000003c01a0	str	x8, [x22, #0x160]
00000000003c01a4	cbz	x0, 0x3c01ac
00000000003c01a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003c01ac	add	x26, x26, #0x4
00000000003c01b0	b	0x3c00d0
00000000003c01b4	mov	x0, x1
00000000003c01b8	adrp	x1, 1534 ; 0x9be000
00000000003c01bc	add	x1, x1, #0x938
00000000003c01c0	adrp	x2, 1559 ; 0x9d7000
00000000003c01c4	add	x2, x2, #0x630
00000000003c01c8	mov	x3, #0x0
00000000003c01cc	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003c01d0	cbz	x0, 0x3c01e4
00000000003c01d4	ldr	w8, [x0, #0x2c]
00000000003c01d8	cmp	w8, #0x0
00000000003c01dc	cset	w8, ne
00000000003c01e0	strb	w8, [x22, #0x148]
00000000003c01e4	add	x25, x25, #0x8
00000000003c01e8	ldr	x8, [x20, #0x18]
00000000003c01ec	cmp	x25, x8
00000000003c01f0	b.ne	0x3c002c
00000000003c01f4	ldp	x29, x30, [sp, #0x70]
00000000003c01f8	ldp	x20, x19, [sp, #0x60]
00000000003c01fc	ldp	x22, x21, [sp, #0x50]
00000000003c0200	ldp	x24, x23, [sp, #0x40]
00000000003c0204	ldp	x26, x25, [sp, #0x30]
00000000003c0208	ldp	x28, x27, [sp, #0x20]
00000000003c020c	add	sp, sp, #0x80
00000000003c0210	ret
00000000003c0214	ldr	x0, [sp, #0x8]
00000000003c0218	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
```

### `SketchToCDX::AssignSequenceType(CDXObject*, MDLSketchString*, CDXNode const*, MDLSketchString*)`

- **符号原名**：`__ZN11SketchToCDX18AssignSequenceTypeEP9CDXObjectP15MDLSketchStringPK7CDXNodeS3_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：100 行

```asm
00000000003c81e0	stp	x20, x19, [sp, #-0x20]!
00000000003c81e4	stp	x29, x30, [sp, #0x10]
00000000003c81e8	add	x29, sp, #0x10
00000000003c81ec	cbz	x1, 0x3c8364
00000000003c81f0	mov	x19, x2
00000000003c81f4	cbz	x2, 0x3c8364
00000000003c81f8	ldrsb	w20, [x19, #0x47]
00000000003c81fc	tbnz	w20, #0x1f, 0x3c820c
00000000003c8200	and	x8, x20, #0xff
00000000003c8204	cbnz	x8, 0x3c8214
00000000003c8208	b	0x3c8364
00000000003c820c	ldr	x8, [x19, #0x38]
00000000003c8210	cbz	x8, 0x3c8364
00000000003c8214	adrp	x8, 1549 ; 0x9d5000
00000000003c8218	add	x8, x8, #0x3e0
00000000003c821c	adrp	x2, 1549 ; 0x9d5000
00000000003c8220	add	x2, x2, #0x1e0
00000000003c8224	mov	x0, x1
00000000003c8228	mov	x1, x8
00000000003c822c	mov	x3, #0x0
00000000003c8230	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003c8234	cbz	x0, 0x3c8364
00000000003c8238	and	w9, w20, #0xff
00000000003c823c	add	x8, x19, #0x30
00000000003c8240	tbnz	w9, #0x7, 0x3c82a0
00000000003c8244	cmp	w9, #0x2
00000000003c8248	b.eq	0x3c834c
00000000003c824c	cmp	w9, #0x3
00000000003c8250	b.ne	0x3c8364
00000000003c8254	ldrh	w10, [x8]
00000000003c8258	mov	w11, #0x4164
00000000003c825c	eor	w11, w10, w11
00000000003c8260	ldrb	w12, [x8, #0x2]
00000000003c8264	mov	w10, #0x41
00000000003c8268	eor	w12, w12, w10
00000000003c826c	orr	w11, w11, w12
00000000003c8270	cbz	w11, 0x3c835c
00000000003c8274	ldrh	w11, [x8]
00000000003c8278	mov	w12, #0x4e44
00000000003c827c	eor	w11, w11, w12
00000000003c8280	ldrb	w12, [x8, #0x2]
00000000003c8284	eor	w10, w12, w10
00000000003c8288	orr	w10, w11, w10
00000000003c828c	cbz	w10, 0x3c835c
00000000003c8290	tbnz	w9, #0x7, 0x3c8318
00000000003c8294	cmp	w9, #0x3
00000000003c8298	b.eq	0x3c8328
00000000003c829c	b	0x3c8364
00000000003c82a0	ldr	x9, [x19, #0x38]
00000000003c82a4	cmp	x9, #0x2
00000000003c82a8	b.ne	0x3c82c0
00000000003c82ac	ldr	x10, [x8]
00000000003c82b0	ldrh	w10, [x10]
00000000003c82b4	mov	w11, #0x4141
00000000003c82b8	cmp	w10, w11
00000000003c82bc	b.eq	0x3c835c
00000000003c82c0	cmp	x9, #0x3
00000000003c82c4	b.ne	0x3c8364
00000000003c82c8	ldr	x9, [x8]
00000000003c82cc	ldrh	w10, [x9]
00000000003c82d0	mov	w11, #0x4164
00000000003c82d4	eor	w10, w10, w11
00000000003c82d8	ldrb	w11, [x9, #0x2]
00000000003c82dc	mov	w12, #0x41
00000000003c82e0	eor	w11, w11, w12
00000000003c82e4	orr	w10, w10, w11
00000000003c82e8	cbz	w10, 0x3c835c
00000000003c82ec	ldr	x10, [x19, #0x38]
00000000003c82f0	cmp	x10, #0x3
00000000003c82f4	b.ne	0x3c8364
00000000003c82f8	ldrh	w10, [x9]
00000000003c82fc	mov	w11, #0x4e44
00000000003c8300	eor	w10, w10, w11
00000000003c8304	ldrb	w9, [x9, #0x2]
00000000003c8308	mov	w11, #0x41
00000000003c830c	eor	w9, w9, w11
00000000003c8310	orr	w9, w10, w9
00000000003c8314	cbz	w9, 0x3c835c
00000000003c8318	ldr	x9, [x19, #0x38]
00000000003c831c	cmp	x9, #0x3
00000000003c8320	b.ne	0x3c8364
00000000003c8324	ldr	x8, [x8]
00000000003c8328	ldrh	w9, [x8]
00000000003c832c	mov	w10, #0x4e52
00000000003c8330	eor	w9, w9, w10
00000000003c8334	ldrb	w8, [x8, #0x2]
00000000003c8338	mov	w10, #0x41
00000000003c833c	eor	w8, w8, w10
00000000003c8340	orr	w8, w9, w8
00000000003c8344	cbnz	w8, 0x3c8364
00000000003c8348	b	0x3c835c
00000000003c834c	ldrh	w8, [x8]
00000000003c8350	mov	w9, #0x4141
00000000003c8354	cmp	w8, w9
00000000003c8358	b.ne	0x3c8364
00000000003c835c	mov	w8, #0x1
00000000003c8360	str	w8, [x0, #0x150]
00000000003c8364	ldp	x29, x30, [sp, #0x10]
00000000003c8368	ldp	x20, x19, [sp], #0x20
00000000003c836c	ret
```

### `SketchToCDX::MakeCDXEmbeddedObject(MDLSketchObj const*, MDLSketchObjType)`

- **符号原名**：`__ZN11SketchToCDX21MakeCDXEmbeddedObjectEPK12MDLSketchObj16MDLSketchObjType`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：91 行

```asm
00000000003c3258	sub	sp, sp, #0x70
00000000003c325c	stp	x26, x25, [sp, #0x20]
00000000003c3260	stp	x24, x23, [sp, #0x30]
00000000003c3264	stp	x22, x21, [sp, #0x40]
00000000003c3268	stp	x20, x19, [sp, #0x50]
00000000003c326c	stp	x29, x30, [sp, #0x60]
00000000003c3270	add	x29, sp, #0x60
00000000003c3274	mov	x20, x1
00000000003c3278	mov	x21, x0
00000000003c327c	mov	w0, #0x158
00000000003c3280	bl	0x889298 ; symbol stub for: __Znwm
00000000003c3284	mov	x19, x0
00000000003c3288	ldr	w8, [x21, #0x18]
00000000003c328c	add	w1, w8, #0x1
00000000003c3290	str	w1, [x21, #0x18]
00000000003c3294	bl	__ZN17CDXEmbeddedObjectC1Ei
00000000003c3298	ldp	x26, x8, [x20, #0x10]
00000000003c329c	cmp	x26, x8
00000000003c32a0	b.eq	0x3c335c
00000000003c32a4	adrp	x21, 1531 ; 0x9be000
00000000003c32a8	add	x21, x21, #0x938
00000000003c32ac	adrp	x22, 1556 ; 0x9d7000
00000000003c32b0	add	x22, x22, #0xb88
00000000003c32b4	adrp	x23, 1362 ; 0x915000
00000000003c32b8	add	x23, x23, #0x611 ; literal pool for: "application/ole"
00000000003c32bc	adrp	x24, 1556 ; 0x9d7000
00000000003c32c0	add	x24, x24, #0xc60
00000000003c32c4	ldr	x0, [x26]
00000000003c32c8	ldr	w8, [x0, #0x8]
00000000003c32cc	cmp	w8, #0xd
00000000003c32d0	b.eq	0x3c3324
00000000003c32d4	cmp	w8, #0x55
00000000003c32d8	b.ne	0x3c334c
00000000003c32dc	mov	x1, x21
00000000003c32e0	mov	x2, x24
00000000003c32e4	mov	x3, #0x0
00000000003c32e8	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003c32ec	cbz	x0, 0x3c334c
00000000003c32f0	mov	x25, x0
00000000003c32f4	add	x0, sp, #0x8
00000000003c32f8	mov	x1, x23
00000000003c32fc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003c3300	add	x2, x25, #0x30
00000000003c3304	add	x1, sp, #0x8
00000000003c3308	mov	x0, x19
00000000003c330c	bl	__ZN17CDXEmbeddedObject13SetFormatDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000003c3310	ldrsb	w8, [sp, #0x1f]
00000000003c3314	tbz	w8, #0x1f, 0x3c334c
00000000003c3318	ldr	x0, [sp, #0x8]
00000000003c331c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003c3320	b	0x3c334c
00000000003c3324	mov	x1, x21
00000000003c3328	mov	x2, x22
00000000003c332c	mov	x3, #0x0
00000000003c3330	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003c3334	cbz	x0, 0x3c334c
00000000003c3338	bl	__ZNK13MDLSketchRect9AsCDXRectEv
00000000003c333c	ldr	w8, [x19, #0xf0]
00000000003c3340	orr	w8, w8, #0x4
00000000003c3344	str	w8, [x19, #0xf0]
00000000003c3348	stp	x0, x1, [x19, #0x48]
00000000003c334c	add	x26, x26, #0x8
00000000003c3350	ldr	x8, [x20, #0x18]
00000000003c3354	cmp	x26, x8
00000000003c3358	b.ne	0x3c32c4
00000000003c335c	mov	x0, x19
00000000003c3360	ldp	x29, x30, [sp, #0x60]
00000000003c3364	ldp	x20, x19, [sp, #0x50]
00000000003c3368	ldp	x22, x21, [sp, #0x40]
00000000003c336c	ldp	x24, x23, [sp, #0x30]
00000000003c3370	ldp	x26, x25, [sp, #0x20]
00000000003c3374	add	sp, sp, #0x70
00000000003c3378	ret
00000000003c337c	mov	x20, x0
00000000003c3380	mov	x0, x19
00000000003c3384	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003c3388	b	0x3c33bc
00000000003c338c	b	0x3c33a8
00000000003c3390	mov	x20, x0
00000000003c3394	ldrsb	w8, [sp, #0x1f]
00000000003c3398	tbz	w8, #0x1f, 0x3c33ac
00000000003c339c	ldr	x0, [sp, #0x8]
00000000003c33a0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003c33a4	b	0x3c33ac
00000000003c33a8	mov	x20, x0
00000000003c33ac	ldr	x8, [x19]
00000000003c33b0	ldr	x8, [x8, #0x48]
00000000003c33b4	mov	x0, x19
00000000003c33b8	blr	x8
00000000003c33bc	mov	x0, x20
00000000003c33c0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SketchToCDX::GetFontIndex(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN11SketchToCDX12GetFontIndexERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：90 行

```asm
00000000003b6d2c	sub	sp, sp, #0x70
00000000003b6d30	stp	x26, x25, [sp, #0x20]
00000000003b6d34	stp	x24, x23, [sp, #0x30]
00000000003b6d38	stp	x22, x21, [sp, #0x40]
00000000003b6d3c	stp	x20, x19, [sp, #0x50]
00000000003b6d40	stp	x29, x30, [sp, #0x60]
00000000003b6d44	add	x29, sp, #0x60
00000000003b6d48	ldrb	w9, [x1, #0x17]
00000000003b6d4c	sxtb	w8, w9
00000000003b6d50	ldr	x10, [x1, #0x8]
00000000003b6d54	cmp	w8, #0x0
00000000003b6d58	csel	x21, x10, x9, lt
00000000003b6d5c	cbz	x21, 0x3b6e44
00000000003b6d60	mov	x20, x1
00000000003b6d64	mov	x19, x0
00000000003b6d68	ldr	x9, [x0, #0x8]
00000000003b6d6c	ldp	x23, x24, [x9, #0x198]
00000000003b6d70	cmp	x23, x24
00000000003b6d74	b.eq	0x3b6df0
00000000003b6d78	ldr	x9, [x20]
00000000003b6d7c	cmp	w8, #0x0
00000000003b6d80	csel	x22, x9, x20, lt
00000000003b6d84	mov	x25, x23
00000000003b6d88	ldrb	w8, [x25, #0x1f]
00000000003b6d8c	sxtb	w9, w8
00000000003b6d90	ldr	x10, [x25, #0x10]
00000000003b6d94	cmp	w9, #0x0
00000000003b6d98	csel	x9, x10, x8, lt
00000000003b6d9c	cmp	x9, x21
00000000003b6da0	b.ne	0x3b6de4
00000000003b6da4	tbnz	w8, #0x7, 0x3b6dd0
00000000003b6da8	mov	x9, #0x0
00000000003b6dac	add	x10, x25, x9
00000000003b6db0	ldrb	w10, [x10, #0x8]
00000000003b6db4	ldrb	w11, [x22, x9]
00000000003b6db8	cmp	w10, w11
00000000003b6dbc	b.ne	0x3b6de4
00000000003b6dc0	add	x9, x9, #0x1
00000000003b6dc4	cmp	x8, x9
00000000003b6dc8	b.ne	0x3b6dac
00000000003b6dcc	b	0x3b6e4c
00000000003b6dd0	ldr	x0, [x25, #0x8]
00000000003b6dd4	mov	x1, x22
00000000003b6dd8	mov	x2, x21
00000000003b6ddc	bl	0x88967c ; symbol stub for: _memcmp
00000000003b6de0	cbz	w0, 0x3b6e4c
00000000003b6de4	add	x25, x25, #0x20
00000000003b6de8	cmp	x25, x24
00000000003b6dec	b.ne	0x3b6d88
00000000003b6df0	mov	x8, sp
00000000003b6df4	add	x0, x8, #0x8
00000000003b6df8	stp	xzr, xzr, [sp, #0x8]
00000000003b6dfc	str	xzr, [sp, #0x18]
00000000003b6e00	sub	w8, w24, w23
00000000003b6e04	lsr	w8, w8, #5
00000000003b6e08	strh	w8, [sp]
00000000003b6e0c	ldr	w8, [x19, #0xf8]
00000000003b6e10	str	w8, [sp, #0x4]
00000000003b6e14	mov	x1, x20
00000000003b6e18	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000003b6e1c	ldr	x8, [x19, #0x8]
00000000003b6e20	add	x0, x8, #0x198
00000000003b6e24	mov	x1, sp
00000000003b6e28	bl	__ZN12CDXFontTable9push_backERK17CDXFontTableEntry
00000000003b6e2c	ldrh	w19, [sp]
00000000003b6e30	ldrsb	w8, [sp, #0x1f]
00000000003b6e34	tbz	w8, #0x1f, 0x3b6e58
00000000003b6e38	ldr	x0, [sp, #0x8]
00000000003b6e3c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b6e40	b	0x3b6e58
00000000003b6e44	mov	w19, #-0x1
00000000003b6e48	b	0x3b6e58
00000000003b6e4c	ldr	w8, [x19, #0xf8]
00000000003b6e50	str	w8, [x25, #0x4]
00000000003b6e54	ldrh	w19, [x25]
00000000003b6e58	mov	x0, x19
00000000003b6e5c	ldp	x29, x30, [sp, #0x60]
00000000003b6e60	ldp	x20, x19, [sp, #0x50]
00000000003b6e64	ldp	x22, x21, [sp, #0x40]
00000000003b6e68	ldp	x24, x23, [sp, #0x30]
00000000003b6e6c	ldp	x26, x25, [sp, #0x20]
00000000003b6e70	add	sp, sp, #0x70
00000000003b6e74	ret
00000000003b6e78	mov	x19, x0
00000000003b6e7c	ldrsb	w8, [sp, #0x1f]
00000000003b6e80	tbz	w8, #0x1f, 0x3b6e8c
00000000003b6e84	ldr	x0, [sp, #0x8]
00000000003b6e88	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003b6e8c	mov	x0, x19
00000000003b6e90	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SketchToCDX::~SketchToCDX()`

- **符号原名**：`__ZN11SketchToCDXD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：53 行

```asm
00000000003ca71c	stp	x20, x19, [sp, #-0x20]!
00000000003ca720	stp	x29, x30, [sp, #0x10]
00000000003ca724	add	x29, sp, #0x10
00000000003ca728	mov	x19, x0
00000000003ca72c	add	x0, x0, #0x160
00000000003ca730	ldr	x1, [x19, #0x168]
00000000003ca734	bl	__ZNSt3__16__treeINS_12__value_typeIP19CDXChemicalPropertyN21CDXAttachedDataHelper23AttachedDataTagPositionEEENS_19__map_value_compareIS3_S6_NS_4lessIS3_EELb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000003ca738	add	x0, x19, #0x148
00000000003ca73c	ldr	x1, [x19, #0x150]
00000000003ca740	bl	__ZNSt3__16__treeIP7CDXNodeNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003ca744	add	x0, x19, #0x130
00000000003ca748	ldr	x1, [x19, #0x138]
00000000003ca74c	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000003ca750	add	x0, x19, #0x118
00000000003ca754	ldr	x1, [x19, #0x120]
00000000003ca758	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000003ca75c	ldr	x0, [x19, #0xe0]
00000000003ca760	cbz	x0, 0x3ca76c
00000000003ca764	str	x0, [x19, #0xe8]
00000000003ca768	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003ca76c	ldr	x0, [x19, #0xc8]
00000000003ca770	cbz	x0, 0x3ca77c
00000000003ca774	str	x0, [x19, #0xd0]
00000000003ca778	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003ca77c	ldr	x0, [x19, #0xb0]
00000000003ca780	cbz	x0, 0x3ca78c
00000000003ca784	str	x0, [x19, #0xb8]
00000000003ca788	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003ca78c	ldr	x0, [x19, #0x98]
00000000003ca790	cbz	x0, 0x3ca79c
00000000003ca794	str	x0, [x19, #0xa0]
00000000003ca798	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003ca79c	ldr	x0, [x19, #0x80]
00000000003ca7a0	cbz	x0, 0x3ca7ac
00000000003ca7a4	str	x0, [x19, #0x88]
00000000003ca7a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003ca7ac	add	x0, x19, #0x68
00000000003ca7b0	ldr	x1, [x19, #0x70]
00000000003ca7b4	bl	__ZNSt3__16__treeINS_12__value_typeIi14nodeAdjustmentEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000003ca7b8	ldr	x0, [x19, #0x50]
00000000003ca7bc	cbz	x0, 0x3ca7c8
00000000003ca7c0	str	x0, [x19, #0x58]
00000000003ca7c4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003ca7c8	add	x0, x19, #0x38
00000000003ca7cc	ldr	x1, [x19, #0x40]
00000000003ca7d0	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS3_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000003ca7d4	add	x0, x19, #0x20
00000000003ca7d8	ldr	x1, [x19, #0x28]
00000000003ca7dc	bl	__ZNSt3__16__treeINS_12__value_typeIPK12MDLSketchObjNS_6vectorIP9CDXObjectNS_9allocatorIS7_EEEEEENS_19__map_value_compareIS4_SB_NS_4lessIS4_EELb1EEENS8_ISB_EEE7destroyEPNS_11__tree_nodeISB_PvEE
00000000003ca7e0	mov	x0, x19
00000000003ca7e4	ldp	x29, x30, [sp, #0x10]
00000000003ca7e8	ldp	x20, x19, [sp], #0x20
00000000003ca7ec	ret
```

### `SketchToCDX::SketchToCDXObj(MDLSketchObj const*)`

- **符号原名**：`__ZN11SketchToCDX14SketchToCDXObjEPK12MDLSketchObj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
00000000003bdfac	sub	sp, sp, #0x30
00000000003bdfb0	stp	x29, x30, [sp, #0x20]
00000000003bdfb4	add	x29, sp, #0x20
00000000003bdfb8	mov	x8, x0
00000000003bdfbc	str	x1, [sp, #0x8]
00000000003bdfc0	ldr	x9, [x8, #0x28]!
00000000003bdfc4	cbz	x9, 0x3be000
00000000003bdfc8	sub	x0, x8, #0x8
00000000003bdfcc	mov	x10, x8
00000000003bdfd0	ldr	x11, [x9, #0x20]
00000000003bdfd4	add	x12, x9, #0x8
00000000003bdfd8	cmp	x11, x1
00000000003bdfdc	csel	x11, x12, x9, lo
00000000003bdfe0	csel	x10, x10, x9, lo
00000000003bdfe4	ldr	x9, [x11]
00000000003bdfe8	cbnz	x9, 0x3bdfd0
00000000003bdfec	cmp	x10, x8
00000000003bdff0	b.eq	0x3be000
00000000003bdff4	ldr	x8, [x10, #0x20]
00000000003bdff8	cmp	x8, x1
00000000003bdffc	b.ls	0x3be008
00000000003be000	mov	x0, #0x0
00000000003be004	b	0x3be030
00000000003be008	add	x8, sp, #0x8
00000000003be00c	stur	x8, [x29, #-0x8]
00000000003be010	adrp	x2, 1510 ; 0x9a4000
00000000003be014	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003be018	add	x1, sp, #0x8
00000000003be01c	sub	x3, x29, #0x8
00000000003be020	add	x4, sp, #0x10
00000000003be024	bl	__ZNSt3__16__treeINS_12__value_typeIPK12MDLSketchObjNS_6vectorIP9CDXObjectNS_9allocatorIS7_EEEEEENS_19__map_value_compareIS4_SB_NS_4lessIS4_EELb1EEENS8_ISB_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSM_IJEEEEEENS_4pairINS_15__tree_iteratorISB_PNS_11__tree_nodeISB_PvEElEEbEERKT_DpOT0_
00000000003be028	ldr	x8, [x0, #0x28]
00000000003be02c	ldr	x0, [x8]
00000000003be030	ldp	x29, x30, [sp, #0x20]
00000000003be034	add	sp, sp, #0x30
00000000003be038	ret
```

### `SketchToCDX::GetColorIndex(MDLSketchObj*)`

- **符号原名**：`__ZN11SketchToCDX13GetColorIndexEP12MDLSketchObj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：34 行

```asm
00000000003b6e94	sub	sp, sp, #0x30
00000000003b6e98	stp	x20, x19, [sp, #0x10]
00000000003b6e9c	stp	x29, x30, [sp, #0x20]
00000000003b6ea0	add	x29, sp, #0x20
00000000003b6ea4	cbz	x1, 0x3b6f08
00000000003b6ea8	mov	x19, x0
00000000003b6eac	adrp	x8, 1544 ; 0x9be000
00000000003b6eb0	add	x8, x8, #0x938
00000000003b6eb4	adrp	x2, 1569 ; 0x9d7000
00000000003b6eb8	add	x2, x2, #0xb40
00000000003b6ebc	mov	x0, x1
00000000003b6ec0	mov	x1, x8
00000000003b6ec4	mov	x3, #0x0
00000000003b6ec8	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003b6ecc	cbz	x0, 0x3b6f08
00000000003b6ed0	ldrh	w8, [x0, #0x2c]
00000000003b6ed4	add	w8, w8, w8, lsl #8
00000000003b6ed8	strh	w8, [sp, #0x8]
00000000003b6edc	ldrh	w8, [x0, #0x30]
00000000003b6ee0	add	w8, w8, w8, lsl #8
00000000003b6ee4	strh	w8, [sp, #0xa]
00000000003b6ee8	ldrh	w8, [x0, #0x34]
00000000003b6eec	add	w8, w8, w8, lsl #8
00000000003b6ef0	strh	w8, [sp, #0xc]
00000000003b6ef4	ldr	x8, [x19, #0x8]
00000000003b6ef8	add	x0, x8, #0x178
00000000003b6efc	add	x1, sp, #0x8
00000000003b6f00	bl	__ZN13CDXColorTable14FindOrAddColorERK8CDXColor
00000000003b6f04	b	0x3b6f0c
00000000003b6f08	mov	w0, #-0x1
00000000003b6f0c	ldp	x29, x30, [sp, #0x20]
00000000003b6f10	ldp	x20, x19, [sp, #0x10]
00000000003b6f14	add	sp, sp, #0x30
00000000003b6f18	ret
```

### `SketchToCDX::ResetSketchLevelCounters()`

- **符号原名**：`__ZN11SketchToCDX24ResetSketchLevelCountersEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
00000000003c8370	stp	x20, x19, [sp, #-0x20]!
00000000003c8374	stp	x29, x30, [sp, #0x10]
00000000003c8378	add	x29, sp, #0x10
00000000003c837c	mov	x19, x0
00000000003c8380	strb	wzr, [x0, #0x101]
00000000003c8384	str	wzr, [x0, #0x178]
00000000003c8388	add	x0, x0, #0x118
00000000003c838c	add	x20, x19, #0x120
00000000003c8390	stp	xzr, xzr, [x19, #0x108]
00000000003c8394	ldr	x1, [x19, #0x120]
00000000003c8398	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000003c839c	stp	xzr, xzr, [x19, #0x120]
00000000003c83a0	str	x20, [x19, #0x118]
00000000003c83a4	add	x0, x19, #0x130
00000000003c83a8	add	x20, x19, #0x138
00000000003c83ac	ldr	x1, [x19, #0x138]
00000000003c83b0	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000003c83b4	stp	xzr, xzr, [x19, #0x138]
00000000003c83b8	str	x20, [x19, #0x130]
00000000003c83bc	add	x0, x19, #0x148
00000000003c83c0	add	x20, x19, #0x150
00000000003c83c4	ldr	x1, [x19, #0x150]
00000000003c83c8	bl	__ZNSt3__16__treeIP7CDXNodeNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003c83cc	stp	xzr, xzr, [x19, #0x150]
00000000003c83d0	str	x20, [x19, #0x148]
00000000003c83d4	ldp	x29, x30, [sp, #0x10]
00000000003c83d8	ldp	x20, x19, [sp], #0x20
00000000003c83dc	ret
```

### `SketchToCDX::GetFontIndex(MDLSketchObj*)`

- **符号原名**：`__ZN11SketchToCDX12GetFontIndexEP12MDLSketchObj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
00000000003b6cd0	stp	x20, x19, [sp, #-0x20]!
00000000003b6cd4	stp	x29, x30, [sp, #0x10]
00000000003b6cd8	add	x29, sp, #0x10
00000000003b6cdc	cbz	x1, 0x3b6d1c
00000000003b6ce0	mov	x19, x0
00000000003b6ce4	adrp	x8, 1544 ; 0x9be000
00000000003b6ce8	add	x8, x8, #0x938
00000000003b6cec	adrp	x2, 1569 ; 0x9d7000
00000000003b6cf0	add	x2, x2, #0xaf8
00000000003b6cf4	mov	x0, x1
00000000003b6cf8	mov	x1, x8
00000000003b6cfc	mov	x3, #0x0
00000000003b6d00	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003b6d04	cbz	x0, 0x3b6d1c
00000000003b6d08	add	x1, x0, #0x30
00000000003b6d0c	mov	x0, x19
00000000003b6d10	ldp	x29, x30, [sp, #0x10]
00000000003b6d14	ldp	x20, x19, [sp], #0x20
00000000003b6d18	b	__ZN11SketchToCDX12GetFontIndexERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003b6d1c	mov	w0, #-0x1
00000000003b6d20	ldp	x29, x30, [sp, #0x10]
00000000003b6d24	ldp	x20, x19, [sp], #0x20
00000000003b6d28	ret
```

