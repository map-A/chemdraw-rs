# 类反汇编规范：`CdxMol_Map`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：11

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CdxMol_Map::operator=(CdxMol_Map const&)` | 21 | Medium |
| `CdxMol_Map::Clear()` | 25 | Medium |
| `CdxMol_Map::Serialize_Out(std::__1::vector<unsigned char, std::__1::allocator<unsigned char>>&, ccMoleculeOrReaction const&, CDXDocument const*) const` | 235 | Complex |
| `CdxMol_Map::Serialize_In(std::__1::basic_istringstream<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, ccMoleculeOrReaction const&, CDXDocument const*, ccErr**)` | 390 | Complex |
| `CdxMol_Map::GetCdxObjectList(CDXObject const*) const` | 95 | Complex |
| `CdxMol_Map::MakeCdxToCc_Amap(std::__1::multimap<int, ccComponentAtom, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccComponentAtom>>>&) const` | 47 | Complex |
| `CdxMol_Map::MakeCdxToCc_Bmap(std::__1::multimap<int, ccComponentBond, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccComponentBond>>>&) const` | 47 | Complex |
| `CdxMol_Map::AtomsCorrespondingToCdxObject(CDXGraphicObject const*) const` | 121 | Complex |
| `CdxMol_Map::BondsCorrespondingToCdxObject(CDXGraphicObject const*) const` | 121 | Complex |
| `CdxMol_Map::~CdxMol_Map()` | 17 | Medium |
| `CdxMol_Map::GetCDXGraphicObject(int) const` | 34 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CdxMol_Map::Serialize_In(std::__1::basic_istringstream<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, ccMoleculeOrReaction const&, CDXDocument const*, ccErr**)`

- **符号原名**：`__ZN10CdxMol_Map12Serialize_InERNSt3__119basic_istringstreamIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK20ccMoleculeOrReactionPK11CDXDocumentPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：390 行

```asm
00000000003d9acc	sub	sp, sp, #0xa0
00000000003d9ad0	stp	x28, x27, [sp, #0x40]
00000000003d9ad4	stp	x26, x25, [sp, #0x50]
00000000003d9ad8	stp	x24, x23, [sp, #0x60]
00000000003d9adc	stp	x22, x21, [sp, #0x70]
00000000003d9ae0	stp	x20, x19, [sp, #0x80]
00000000003d9ae4	stp	x29, x30, [sp, #0x90]
00000000003d9ae8	add	x29, sp, #0x90
00000000003d9aec	mov	x21, x2
00000000003d9af0	mov	x20, x1
00000000003d9af4	mov	x19, x0
00000000003d9af8	bl	__ZN10CdxMol_Map5ClearEv
00000000003d9afc	add	x1, sp, #0x2f
00000000003d9b00	mov	x0, x20
00000000003d9b04	mov	w2, #0x1
00000000003d9b08	bl	0x888e18 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE4readEPcl
00000000003d9b0c	ldrb	w25, [sp, #0x2f]
00000000003d9b10	cmp	w25, #0x30
00000000003d9b14	b.hs	0x3d9ff8
00000000003d9b18	strh	wzr, [sp, #0x2c]
00000000003d9b1c	strh	wzr, [sp, #0x2a]
00000000003d9b20	add	x1, sp, #0x2c
00000000003d9b24	mov	x0, x20
00000000003d9b28	mov	w2, #0x2
00000000003d9b2c	bl	0x888e18 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE4readEPcl
00000000003d9b30	add	x1, sp, #0x2a
00000000003d9b34	mov	x0, x20
00000000003d9b38	mov	w2, #0x2
00000000003d9b3c	bl	0x888e18 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE4readEPcl
00000000003d9b40	ldr	x8, [x20]
00000000003d9b44	ldur	x8, [x8, #-0x18]
00000000003d9b48	add	x8, x20, x8
00000000003d9b4c	ldr	w8, [x8, #0x20]
00000000003d9b50	cbnz	w8, 0x3d9ff8
00000000003d9b54	ldrh	w22, [sp, #0x2c]
00000000003d9b58	ldr	x8, [x21]
00000000003d9b5c	ldr	x8, [x8, #0x130]
00000000003d9b60	mov	x0, x21
00000000003d9b64	blr	x8
00000000003d9b68	cmp	w0, w22
00000000003d9b6c	b.ne	0x3d9ff8
00000000003d9b70	ldrh	w22, [sp, #0x2a]
00000000003d9b74	ldr	x8, [x21]
00000000003d9b78	ldr	x8, [x8, #0x138]
00000000003d9b7c	mov	x0, x21
00000000003d9b80	blr	x8
00000000003d9b84	cmp	w0, w22
00000000003d9b88	b.ne	0x3d9ff8
00000000003d9b8c	tbnz	w25, #0x0, 0x3d9c94
00000000003d9b90	ldr	x8, [x21]
00000000003d9b94	ldr	x8, [x8, #0xd0]
00000000003d9b98	mov	x0, x21
00000000003d9b9c	mov	x1, #0x0
00000000003d9ba0	blr	x8
00000000003d9ba4	add	x24, sp, #0x20
00000000003d9ba8	adrp	x22, 1483 ; 0x9a4000
00000000003d9bac	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003d9bb0	str	x0, [sp, #0x20]
00000000003d9bb4	cbz	x0, 0x3d9d78
00000000003d9bb8	str	x24, [sp, #0x8]
00000000003d9bbc	add	x1, sp, #0x20
00000000003d9bc0	add	x3, sp, #0x8
00000000003d9bc4	add	x4, sp, #0x38
00000000003d9bc8	mov	x0, x19
00000000003d9bcc	mov	x2, x22
00000000003d9bd0	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
00000000003d9bd4	mov	x23, x0
00000000003d9bd8	ldr	x0, [sp, #0x20]
00000000003d9bdc	ldr	x8, [x0]
00000000003d9be0	ldr	x8, [x8, #0x130]
00000000003d9be4	blr	x8
00000000003d9be8	add	x8, x23, #0x28
00000000003d9bec	sxtw	x1, w0
00000000003d9bf0	mov	x0, x8
00000000003d9bf4	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEm
00000000003d9bf8	mov	x23, #0x0
00000000003d9bfc	ldr	x0, [sp, #0x20]
00000000003d9c00	ldr	x8, [x0]
00000000003d9c04	ldr	x8, [x8, #0x130]
00000000003d9c08	blr	x8
00000000003d9c0c	cmp	x23, w0, sxtw
00000000003d9c10	b.ge	0x3d9c7c
00000000003d9c14	stp	xzr, xzr, [sp, #0x8]
00000000003d9c18	str	xzr, [sp, #0x18]
00000000003d9c1c	add	x1, sp, #0x8
00000000003d9c20	mov	x0, x20
00000000003d9c24	bl	__ZrsRNSt3__113basic_istreamIcNS_11char_traitsIcEEEERNS_6vectorIiNS_9allocatorIiEEEE
00000000003d9c28	ldp	x0, x8, [sp, #0x8]
00000000003d9c2c	cmp	x0, x8
00000000003d9c30	b.eq	0x3d9c68
00000000003d9c34	ldur	w26, [x8, #-0x4]
00000000003d9c38	cmn	w26, #0x1
00000000003d9c3c	b.eq	0x3d9c68
00000000003d9c40	str	x24, [sp, #0x38]
00000000003d9c44	add	x1, sp, #0x20
00000000003d9c48	add	x3, sp, #0x38
00000000003d9c4c	add	x4, sp, #0x30
00000000003d9c50	mov	x0, x19
00000000003d9c54	mov	x2, x22
00000000003d9c58	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
00000000003d9c5c	ldr	x8, [x0, #0x28]
00000000003d9c60	str	w26, [x8, x23, lsl #2]
00000000003d9c64	ldr	x0, [sp, #0x8]
00000000003d9c68	cbz	x0, 0x3d9c74
00000000003d9c6c	str	x0, [sp, #0x10]
00000000003d9c70	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003d9c74	add	x23, x23, #0x1
00000000003d9c78	b	0x3d9bfc
00000000003d9c7c	ldr	x1, [sp, #0x20]
00000000003d9c80	ldr	x8, [x21]
00000000003d9c84	ldr	x8, [x8, #0xd0]
00000000003d9c88	mov	x0, x21
00000000003d9c8c	blr	x8
00000000003d9c90	b	0x3d9bb0
00000000003d9c94	ldr	x8, [x21]
00000000003d9c98	ldr	x8, [x8, #0xd0]
00000000003d9c9c	mov	x0, x21
00000000003d9ca0	mov	x1, #0x0
00000000003d9ca4	blr	x8
00000000003d9ca8	add	x24, sp, #0x38
00000000003d9cac	adrp	x22, 1483 ; 0x9a4000
00000000003d9cb0	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003d9cb4	str	x0, [sp, #0x38]
00000000003d9cb8	cbz	x0, 0x3d9e80
00000000003d9cbc	str	x24, [sp, #0x8]
00000000003d9cc0	add	x1, sp, #0x38
00000000003d9cc4	add	x3, sp, #0x8
00000000003d9cc8	add	x4, sp, #0x20
00000000003d9ccc	mov	x0, x19
00000000003d9cd0	mov	x2, x22
00000000003d9cd4	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
00000000003d9cd8	mov	x23, x0
00000000003d9cdc	ldr	x0, [sp, #0x38]
00000000003d9ce0	ldr	x8, [x0]
00000000003d9ce4	ldr	x8, [x8, #0x130]
00000000003d9ce8	blr	x8
00000000003d9cec	add	x8, x23, #0x28
00000000003d9cf0	sxtw	x1, w0
00000000003d9cf4	mov	x0, x8
00000000003d9cf8	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEm
00000000003d9cfc	mov	x23, #0x0
00000000003d9d00	ldr	x0, [sp, #0x38]
00000000003d9d04	ldr	x8, [x0]
00000000003d9d08	ldr	x8, [x8, #0x130]
00000000003d9d0c	blr	x8
00000000003d9d10	cmp	x23, w0, sxtw
00000000003d9d14	b.ge	0x3d9d60
00000000003d9d18	add	x1, sp, #0x20
00000000003d9d1c	mov	x0, x20
00000000003d9d20	mov	w2, #0x4
00000000003d9d24	bl	0x888e18 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE4readEPcl
00000000003d9d28	ldr	w26, [sp, #0x20]
00000000003d9d2c	cmn	w26, #0x1
00000000003d9d30	b.eq	0x3d9d58
00000000003d9d34	str	x24, [sp, #0x8]
00000000003d9d38	add	x1, sp, #0x38
00000000003d9d3c	add	x3, sp, #0x8
00000000003d9d40	add	x4, sp, #0x30
00000000003d9d44	mov	x0, x19
00000000003d9d48	mov	x2, x22
00000000003d9d4c	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
00000000003d9d50	ldr	x8, [x0, #0x28]
00000000003d9d54	str	w26, [x8, x23, lsl #2]
00000000003d9d58	add	x23, x23, #0x1
00000000003d9d5c	b	0x3d9d00
00000000003d9d60	ldr	x1, [sp, #0x38]
00000000003d9d64	ldr	x8, [x21]
00000000003d9d68	ldr	x8, [x8, #0xd0]
00000000003d9d6c	mov	x0, x21
00000000003d9d70	blr	x8
00000000003d9d74	b	0x3d9cb4
00000000003d9d78	ldr	x8, [x21]
00000000003d9d7c	ldr	x8, [x8, #0xd0]
00000000003d9d80	mov	x0, x21
00000000003d9d84	mov	x1, #0x0
00000000003d9d88	blr	x8
00000000003d9d8c	add	x22, x19, #0x18
00000000003d9d90	add	x26, sp, #0x20
00000000003d9d94	adrp	x23, 1483 ; 0x9a4000
00000000003d9d98	ldr	x23, [x23, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003d9d9c	str	x0, [sp, #0x20]
00000000003d9da0	cbz	x0, 0x3d9f68
00000000003d9da4	str	x26, [sp, #0x8]
00000000003d9da8	add	x1, sp, #0x20
00000000003d9dac	add	x3, sp, #0x8
00000000003d9db0	add	x4, sp, #0x38
00000000003d9db4	mov	x0, x22
00000000003d9db8	mov	x2, x23
00000000003d9dbc	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
00000000003d9dc0	mov	x24, x0
00000000003d9dc4	ldr	x0, [sp, #0x20]
00000000003d9dc8	ldr	x8, [x0]
00000000003d9dcc	ldr	x8, [x8, #0x138]
00000000003d9dd0	blr	x8
00000000003d9dd4	add	x8, x24, #0x28
00000000003d9dd8	sxtw	x1, w0
00000000003d9ddc	mov	x0, x8
00000000003d9de0	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEm
00000000003d9de4	mov	x24, #0x0
00000000003d9de8	ldr	x0, [sp, #0x20]
00000000003d9dec	ldr	x8, [x0]
00000000003d9df0	ldr	x8, [x8, #0x138]
00000000003d9df4	blr	x8
00000000003d9df8	cmp	x24, w0, sxtw
00000000003d9dfc	b.ge	0x3d9e68
00000000003d9e00	stp	xzr, xzr, [sp, #0x8]
00000000003d9e04	str	xzr, [sp, #0x18]
00000000003d9e08	add	x1, sp, #0x8
00000000003d9e0c	mov	x0, x20
00000000003d9e10	bl	__ZrsRNSt3__113basic_istreamIcNS_11char_traitsIcEEEERNS_6vectorIiNS_9allocatorIiEEEE
00000000003d9e14	ldp	x0, x8, [sp, #0x8]
00000000003d9e18	cmp	x0, x8
00000000003d9e1c	b.eq	0x3d9e54
00000000003d9e20	ldur	w27, [x8, #-0x4]
00000000003d9e24	cmn	w27, #0x1
00000000003d9e28	b.eq	0x3d9e54
00000000003d9e2c	str	x26, [sp, #0x38]
00000000003d9e30	add	x1, sp, #0x20
00000000003d9e34	add	x3, sp, #0x38
00000000003d9e38	add	x4, sp, #0x30
00000000003d9e3c	mov	x0, x22
00000000003d9e40	mov	x2, x23
00000000003d9e44	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
00000000003d9e48	ldr	x8, [x0, #0x28]
00000000003d9e4c	str	w27, [x8, x24, lsl #2]
00000000003d9e50	ldr	x0, [sp, #0x8]
00000000003d9e54	cbz	x0, 0x3d9e60
00000000003d9e58	str	x0, [sp, #0x10]
00000000003d9e5c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003d9e60	add	x24, x24, #0x1
00000000003d9e64	b	0x3d9de8
00000000003d9e68	ldr	x1, [sp, #0x20]
00000000003d9e6c	ldr	x8, [x21]
00000000003d9e70	ldr	x8, [x8, #0xd0]
00000000003d9e74	mov	x0, x21
00000000003d9e78	blr	x8
00000000003d9e7c	b	0x3d9d9c
00000000003d9e80	ldr	x8, [x21]
00000000003d9e84	ldr	x8, [x8, #0xd0]
00000000003d9e88	mov	x0, x21
00000000003d9e8c	mov	x1, #0x0
00000000003d9e90	blr	x8
00000000003d9e94	add	x22, x19, #0x18
00000000003d9e98	add	x26, sp, #0x38
00000000003d9e9c	adrp	x23, 1483 ; 0x9a4000
00000000003d9ea0	ldr	x23, [x23, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003d9ea4	str	x0, [sp, #0x38]
00000000003d9ea8	cbz	x0, 0x3d9f68
00000000003d9eac	str	x26, [sp, #0x8]
00000000003d9eb0	add	x1, sp, #0x38
; ... (truncated 140 instructions)
```

### `CdxMol_Map::Serialize_Out(std::__1::vector<unsigned char, std::__1::allocator<unsigned char>>&, ccMoleculeOrReaction const&, CDXDocument const*) const`

- **符号原名**：`__ZNK10CdxMol_Map13Serialize_OutERNSt3__16vectorIhNS0_9allocatorIhEEEERK20ccMoleculeOrReactionPK11CDXDocument`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：235 行

```asm
00000000003d9720	sub	sp, sp, #0x70
00000000003d9724	stp	x26, x25, [sp, #0x20]
00000000003d9728	stp	x24, x23, [sp, #0x30]
00000000003d972c	stp	x22, x21, [sp, #0x40]
00000000003d9730	stp	x20, x19, [sp, #0x50]
00000000003d9734	stp	x29, x30, [sp, #0x60]
00000000003d9738	add	x29, sp, #0x60
00000000003d973c	mov	x20, x2
00000000003d9740	mov	x19, x1
00000000003d9744	mov	x21, x0
00000000003d9748	ldr	x8, [x0, #0x10]
00000000003d974c	cbz	x8, 0x3d97c4
00000000003d9750	ldr	x8, [x20]
00000000003d9754	ldr	x8, [x8, #0xd0]
00000000003d9758	mov	x0, x20
00000000003d975c	mov	x1, #0x0
00000000003d9760	blr	x8
00000000003d9764	cbz	x0, 0x3d97c4
00000000003d9768	mov	x22, x0
00000000003d976c	mov	w24, #0x5
00000000003d9770	ldr	x8, [x22]
00000000003d9774	ldr	x8, [x8, #0x130]
00000000003d9778	mov	x0, x22
00000000003d977c	blr	x8
00000000003d9780	mov	x23, x0
00000000003d9784	ldr	x8, [x22]
00000000003d9788	ldr	x8, [x8, #0x138]
00000000003d978c	mov	x0, x22
00000000003d9790	blr	x8
00000000003d9794	add	w8, w0, w23
00000000003d9798	add	w24, w24, w8, lsl #2
00000000003d979c	ldr	x8, [x20]
00000000003d97a0	ldr	x8, [x8, #0xd0]
00000000003d97a4	mov	x0, x20
00000000003d97a8	mov	x1, x22
00000000003d97ac	blr	x8
00000000003d97b0	mov	x22, x0
00000000003d97b4	cbnz	x0, 0x3d9770
00000000003d97b8	add	w8, w24, #0x8
00000000003d97bc	sxtw	x8, w8
00000000003d97c0	b	0x3d97c8
00000000003d97c4	mov	w8, #0xd
00000000003d97c8	ldp	x9, x10, [x19]
00000000003d97cc	sub	x10, x10, x9
00000000003d97d0	subs	x1, x8, x10
00000000003d97d4	b.ls	0x3d97e4
00000000003d97d8	mov	x0, x19
00000000003d97dc	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEE8__appendEm
00000000003d97e0	b	0x3d97f0
00000000003d97e4	b.hs	0x3d97f0
00000000003d97e8	add	x8, x9, x8
00000000003d97ec	str	x8, [x19, #0x8]
00000000003d97f0	ldr	x8, [x21, #0x10]
00000000003d97f4	cbz	x8, 0x3d9830
00000000003d97f8	ldr	x8, [x20]
00000000003d97fc	ldr	x8, [x8, #0x130]
00000000003d9800	mov	x0, x20
00000000003d9804	blr	x8
00000000003d9808	mov	x22, x0
00000000003d980c	lsr	w23, w0, #8
00000000003d9810	ldr	x8, [x21, #0x10]
00000000003d9814	cbz	x8, 0x3d9838
00000000003d9818	ldr	x8, [x20]
00000000003d981c	ldr	x8, [x8, #0x138]
00000000003d9820	mov	x0, x20
00000000003d9824	blr	x8
00000000003d9828	lsr	w8, w0, #8
00000000003d982c	b	0x3d983c
00000000003d9830	mov	w23, #0x0
00000000003d9834	mov	w22, #0x0
00000000003d9838	mov	w0, #0x0
00000000003d983c	ldr	x9, [x19]
00000000003d9840	mov	w10, #0x21
00000000003d9844	strb	w10, [x9]
00000000003d9848	ldr	x9, [x19]
00000000003d984c	strb	w22, [x9, #0x1]
00000000003d9850	ldr	x9, [x19]
00000000003d9854	strb	w23, [x9, #0x2]
00000000003d9858	ldr	x9, [x19]
00000000003d985c	strb	w0, [x9, #0x3]
00000000003d9860	ldr	x9, [x19]
00000000003d9864	strb	w8, [x9, #0x4]
00000000003d9868	ldr	x8, [x21, #0x10]
00000000003d986c	cbz	x8, 0x3d996c
00000000003d9870	ldr	x8, [x20]
00000000003d9874	ldr	x8, [x8, #0xd0]
00000000003d9878	mov	x0, x20
00000000003d987c	mov	x1, #0x0
00000000003d9880	blr	x8
00000000003d9884	cbz	x0, 0x3d9974
00000000003d9888	mov	x22, x0
00000000003d988c	add	x24, x21, #0x8
00000000003d9890	mov	w25, #0x5
00000000003d9894	ldr	x8, [x24]
00000000003d9898	cbz	x8, 0x3d98d0
00000000003d989c	mov	x26, x24
00000000003d98a0	ldr	x9, [x8, #0x20]
00000000003d98a4	add	x10, x8, #0x8
00000000003d98a8	cmp	x9, x22
00000000003d98ac	csel	x9, x10, x8, lo
00000000003d98b0	csel	x26, x26, x8, lo
00000000003d98b4	ldr	x8, [x9]
00000000003d98b8	cbnz	x8, 0x3d98a0
00000000003d98bc	cmp	x26, x24
00000000003d98c0	b.eq	0x3d98d0
00000000003d98c4	ldr	x8, [x26, #0x20]
00000000003d98c8	cmp	x22, x8
00000000003d98cc	b.hs	0x3d98d4
00000000003d98d0	mov	x26, x24
00000000003d98d4	ldr	x8, [x22]
00000000003d98d8	ldr	x8, [x8, #0x130]
00000000003d98dc	mov	x0, x22
00000000003d98e0	blr	x8
00000000003d98e4	mov	x23, x0
00000000003d98e8	cmp	x26, x24
00000000003d98ec	b.eq	0x3d9934
00000000003d98f0	ldp	x8, x9, [x26, #0x28]
00000000003d98f4	sub	x9, x9, x8
00000000003d98f8	lsr	x9, x9, #2
00000000003d98fc	cmp	w23, w9
00000000003d9900	csel	w9, w23, w9, lt
00000000003d9904	cmp	w9, #0x1
00000000003d9908	b.lt	0x3d9934
00000000003d990c	sxtw	x25, w25
00000000003d9910	add	w10, w9, #0x1
00000000003d9914	ldr	w11, [x8], #0x4
00000000003d9918	ldr	x12, [x19]
00000000003d991c	str	w11, [x12, x25]
00000000003d9920	add	x25, x25, #0x4
00000000003d9924	sub	w10, w10, #0x1
00000000003d9928	cmp	w10, #0x1
00000000003d992c	b.hi	0x3d9914
00000000003d9930	sub	w23, w23, w9
00000000003d9934	ldr	x8, [x19]
00000000003d9938	add	x0, x8, w25, sxtw
00000000003d993c	lsl	w8, w23, #2
00000000003d9940	sxtw	x1, w8
00000000003d9944	bl	0x889454 ; symbol stub for: _bzero
00000000003d9948	add	w25, w25, w23, lsl #2
00000000003d994c	ldr	x8, [x20]
00000000003d9950	ldr	x8, [x8, #0xd0]
00000000003d9954	mov	x0, x20
00000000003d9958	mov	x1, x22
00000000003d995c	blr	x8
00000000003d9960	mov	x22, x0
00000000003d9964	cbnz	x0, 0x3d9894
00000000003d9968	b	0x3d9978
00000000003d996c	mov	w24, #0x5
00000000003d9970	b	0x3d9a78
00000000003d9974	mov	w25, #0x5
00000000003d9978	ldr	x8, [x20]
00000000003d997c	ldr	x8, [x8, #0xd0]
00000000003d9980	mov	x0, x20
00000000003d9984	mov	x1, #0x0
00000000003d9988	blr	x8
00000000003d998c	cbz	x0, 0x3d9a74
00000000003d9990	mov	x22, x0
00000000003d9994	add	x23, x21, #0x20
00000000003d9998	mov	x24, x25
00000000003d999c	ldr	x8, [x23]
00000000003d99a0	cbz	x8, 0x3d99d8
00000000003d99a4	mov	x25, x23
00000000003d99a8	ldr	x9, [x8, #0x20]
00000000003d99ac	add	x10, x8, #0x8
00000000003d99b0	cmp	x9, x22
00000000003d99b4	csel	x9, x10, x8, lo
00000000003d99b8	csel	x25, x25, x8, lo
00000000003d99bc	ldr	x8, [x9]
00000000003d99c0	cbnz	x8, 0x3d99a8
00000000003d99c4	cmp	x25, x23
00000000003d99c8	b.eq	0x3d99d8
00000000003d99cc	ldr	x8, [x25, #0x20]
00000000003d99d0	cmp	x22, x8
00000000003d99d4	b.hs	0x3d99dc
00000000003d99d8	mov	x25, x23
00000000003d99dc	ldr	x8, [x22]
00000000003d99e0	ldr	x8, [x8, #0x138]
00000000003d99e4	mov	x0, x22
00000000003d99e8	blr	x8
00000000003d99ec	mov	x21, x0
00000000003d99f0	cmp	x25, x23
00000000003d99f4	b.eq	0x3d9a3c
00000000003d99f8	ldp	x8, x9, [x25, #0x28]
00000000003d99fc	sub	x9, x9, x8
00000000003d9a00	lsr	x9, x9, #2
00000000003d9a04	cmp	w21, w9
00000000003d9a08	csel	w9, w21, w9, lt
00000000003d9a0c	cmp	w9, #0x1
00000000003d9a10	b.lt	0x3d9a3c
00000000003d9a14	sxtw	x24, w24
00000000003d9a18	add	w10, w9, #0x1
00000000003d9a1c	ldr	w11, [x8], #0x4
00000000003d9a20	ldr	x12, [x19]
00000000003d9a24	str	w11, [x12, x24]
00000000003d9a28	add	x24, x24, #0x4
00000000003d9a2c	sub	w10, w10, #0x1
00000000003d9a30	cmp	w10, #0x1
00000000003d9a34	b.hi	0x3d9a1c
00000000003d9a38	sub	w21, w21, w9
00000000003d9a3c	ldr	x8, [x19]
00000000003d9a40	add	x0, x8, w24, sxtw
00000000003d9a44	lsl	w8, w21, #2
00000000003d9a48	sxtw	x1, w8
00000000003d9a4c	bl	0x889454 ; symbol stub for: _bzero
00000000003d9a50	add	w24, w24, w21, lsl #2
00000000003d9a54	ldr	x8, [x20]
00000000003d9a58	ldr	x8, [x8, #0xd0]
00000000003d9a5c	mov	x0, x20
00000000003d9a60	mov	x1, x22
00000000003d9a64	blr	x8
00000000003d9a68	mov	x22, x0
00000000003d9a6c	cbnz	x0, 0x3d999c
00000000003d9a70	b	0x3d9a78
00000000003d9a74	mov	x24, x25
00000000003d9a78	ldr	x8, [x19]
00000000003d9a7c	mov	w9, #0x6524
00000000003d9a80	movk	w9, #0x646e, lsl #16
00000000003d9a84	str	w9, [x8, w24, sxtw]
00000000003d9a88	mov	x0, #0x0
00000000003d9a8c	bl	0x889c4c ; symbol stub for: _time
00000000003d9a90	str	x0, [sp, #0x18]
00000000003d9a94	add	x0, sp, #0x8
00000000003d9a98	add	x1, sp, #0x18
00000000003d9a9c	bl	__ZN13csCompactTime4LoadERKl
00000000003d9aa0	ldr	x8, [x19]
00000000003d9aa4	add	x8, x8, w24, sxtw
00000000003d9aa8	ldr	w9, [sp, #0x8]
00000000003d9aac	str	w9, [x8, #0x4]
00000000003d9ab0	ldp	x29, x30, [sp, #0x60]
00000000003d9ab4	ldp	x20, x19, [sp, #0x50]
00000000003d9ab8	ldp	x22, x21, [sp, #0x40]
00000000003d9abc	ldp	x24, x23, [sp, #0x30]
00000000003d9ac0	ldp	x26, x25, [sp, #0x20]
00000000003d9ac4	add	sp, sp, #0x70
00000000003d9ac8	ret
```

### `CdxMol_Map::AtomsCorrespondingToCdxObject(CDXGraphicObject const*) const`

- **符号原名**：`__ZNK10CdxMol_Map29AtomsCorrespondingToCdxObjectEPK16CDXGraphicObject`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：121 行

```asm
00000000003da61c	sub	sp, sp, #0x90
00000000003da620	stp	x26, x25, [sp, #0x40]
00000000003da624	stp	x24, x23, [sp, #0x50]
00000000003da628	stp	x22, x21, [sp, #0x60]
00000000003da62c	stp	x20, x19, [sp, #0x70]
00000000003da630	stp	x29, x30, [sp, #0x80]
00000000003da634	add	x29, sp, #0x80
00000000003da638	mov	x19, x8
00000000003da63c	str	xzr, [x8, #0x10]
00000000003da640	str	xzr, [x8, #0x8]!
00000000003da644	str	x8, [x19]
00000000003da648	cbz	x1, 0x3da7b0
00000000003da64c	mov	x20, x1
00000000003da650	mov	x21, x0
00000000003da654	mov	x22, x0
00000000003da658	ldr	x23, [x22], #0x8
00000000003da65c	cmp	x23, x22
00000000003da660	b.eq	0x3da6f4
00000000003da664	ldp	x24, x8, [x23, #0x28]
00000000003da668	cmp	x24, x8
00000000003da66c	b.eq	0x3da6bc
00000000003da670	mov	x25, x24
00000000003da674	ldr	w9, [x25]
00000000003da678	ldr	w10, [x20, #0x8]
00000000003da67c	cmp	w9, w10
00000000003da680	b.ne	0x3da6ac
00000000003da684	ldp	x8, x9, [x23, #0x20]
00000000003da688	sub	x9, x24, x9
00000000003da68c	lsr	x9, x9, #2
00000000003da690	str	x8, [sp, #0x28]
00000000003da694	str	w9, [sp, #0x30]
00000000003da698	add	x1, sp, #0x28
00000000003da69c	add	x2, sp, #0x28
00000000003da6a0	mov	x0, x19
00000000003da6a4	bl	__ZNSt3__16__treeI15ccComponentAtomNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000003da6a8	ldr	x8, [x23, #0x30]
00000000003da6ac	add	x25, x25, #0x4
00000000003da6b0	add	x24, x24, #0x4
00000000003da6b4	cmp	x25, x8
00000000003da6b8	b.ne	0x3da674
00000000003da6bc	ldr	x9, [x23, #0x8]
00000000003da6c0	cbz	x9, 0x3da6d4
00000000003da6c4	mov	x8, x9
00000000003da6c8	ldr	x9, [x9]
00000000003da6cc	cbnz	x9, 0x3da6c4
00000000003da6d0	b	0x3da6e8
00000000003da6d4	ldr	x8, [x23, #0x10]
00000000003da6d8	ldr	x9, [x8]
00000000003da6dc	cmp	x9, x23
00000000003da6e0	mov	x23, x8
00000000003da6e4	b.ne	0x3da6d4
00000000003da6e8	mov	x23, x8
00000000003da6ec	cmp	x8, x22
00000000003da6f0	b.ne	0x3da664
00000000003da6f4	ldr	x8, [x20, #0x68]
00000000003da6f8	cbz	x8, 0x3da7b0
00000000003da6fc	ldp	x23, x8, [x8]
00000000003da700	cmp	x23, x8
00000000003da704	b.eq	0x3da7b0
00000000003da708	add	x8, sp, #0x8
00000000003da70c	add	x22, x8, #0x8
00000000003da710	ldr	x8, [x20, #0x28]
00000000003da714	cmp	x8, #0x0
00000000003da718	csel	x1, x20, x8, eq
00000000003da71c	mov	x0, x21
00000000003da720	bl	__ZNK10CdxMol_Map16GetCdxObjectListEPK9CDXObject
00000000003da724	ldr	x10, [x0, #0x8]!
00000000003da728	cbz	x10, 0x3da79c
00000000003da72c	ldr	w9, [x23]
00000000003da730	mov	x8, x0
00000000003da734	ldr	w11, [x10, #0x20]
00000000003da738	add	x12, x10, #0x8
00000000003da73c	cmp	w11, w9
00000000003da740	csel	x11, x12, x10, lt
00000000003da744	csel	x8, x8, x10, lt
00000000003da748	ldr	x10, [x11]
00000000003da74c	cbnz	x10, 0x3da734
00000000003da750	cmp	x8, x0
00000000003da754	b.eq	0x3da79c
00000000003da758	ldr	w10, [x8, #0x20]
00000000003da75c	cmp	w9, w10
00000000003da760	b.lt	0x3da79c
00000000003da764	ldr	x1, [x8, #0x28]
00000000003da768	add	x8, sp, #0x8
00000000003da76c	mov	x0, x21
00000000003da770	bl	__ZNK10CdxMol_Map29AtomsCorrespondingToCdxObjectEPK16CDXGraphicObject
00000000003da774	ldr	x1, [sp, #0x8]
00000000003da778	ldr	x4, [x19]
00000000003da77c	add	x8, sp, #0x28
00000000003da780	add	x0, sp, #0x20
00000000003da784	mov	x2, x22
00000000003da788	mov	x3, x19
00000000003da78c	bl	__ZNKSt3__111__copy_loopINS_17_ClassicAlgPolicyEEclB8ue170006INS_21__tree_const_iteratorI15ccComponentAtomPNS_11__tree_nodeIS5_PvEElEESA_NS_15insert_iteratorINS_3setIS5_NS_4lessIS5_EENS_9allocatorIS5_EEEEEEEENS_4pairIT_T1_EESK_T0_SL_
00000000003da790	ldr	x1, [sp, #0x10]
00000000003da794	add	x0, sp, #0x8
00000000003da798	bl	__ZNSt3__16__treeI15ccComponentAtomNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
00000000003da79c	add	x23, x23, #0x8
00000000003da7a0	ldr	x8, [x20, #0x68]
00000000003da7a4	ldr	x8, [x8, #0x8]
00000000003da7a8	cmp	x23, x8
00000000003da7ac	b.ne	0x3da710
00000000003da7b0	ldp	x29, x30, [sp, #0x80]
00000000003da7b4	ldp	x20, x19, [sp, #0x70]
00000000003da7b8	ldp	x22, x21, [sp, #0x60]
00000000003da7bc	ldp	x24, x23, [sp, #0x50]
00000000003da7c0	ldp	x26, x25, [sp, #0x40]
00000000003da7c4	add	sp, sp, #0x90
00000000003da7c8	ret
00000000003da7cc	mov	x20, x0
00000000003da7d0	ldr	x1, [sp, #0x10]
00000000003da7d4	add	x0, sp, #0x8
00000000003da7d8	bl	__ZNSt3__16__treeI15ccComponentAtomNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
00000000003da7dc	b	0x3da7ec
00000000003da7e0	b	0x3da7e8
00000000003da7e4	b	0x3da7e8
00000000003da7e8	mov	x20, x0
00000000003da7ec	ldr	x1, [x19, #0x8]
00000000003da7f0	mov	x0, x19
00000000003da7f4	bl	__ZNSt3__16__treeI15ccComponentAtomNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
00000000003da7f8	mov	x0, x20
00000000003da7fc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CdxMol_Map::BondsCorrespondingToCdxObject(CDXGraphicObject const*) const`

- **符号原名**：`__ZNK10CdxMol_Map29BondsCorrespondingToCdxObjectEPK16CDXGraphicObject`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：121 行

```asm
00000000003da800	sub	sp, sp, #0x90
00000000003da804	stp	x26, x25, [sp, #0x40]
00000000003da808	stp	x24, x23, [sp, #0x50]
00000000003da80c	stp	x22, x21, [sp, #0x60]
00000000003da810	stp	x20, x19, [sp, #0x70]
00000000003da814	stp	x29, x30, [sp, #0x80]
00000000003da818	add	x29, sp, #0x80
00000000003da81c	mov	x19, x8
00000000003da820	str	xzr, [x8, #0x10]
00000000003da824	str	xzr, [x8, #0x8]!
00000000003da828	str	x8, [x19]
00000000003da82c	cbz	x1, 0x3da994
00000000003da830	mov	x20, x1
00000000003da834	mov	x21, x0
00000000003da838	ldr	x23, [x0, #0x18]
00000000003da83c	add	x22, x0, #0x20
00000000003da840	cmp	x23, x22
00000000003da844	b.eq	0x3da8d8
00000000003da848	ldp	x24, x8, [x23, #0x28]
00000000003da84c	cmp	x24, x8
00000000003da850	b.eq	0x3da8a0
00000000003da854	mov	x25, x24
00000000003da858	ldr	w9, [x25]
00000000003da85c	ldr	w10, [x20, #0x8]
00000000003da860	cmp	w9, w10
00000000003da864	b.ne	0x3da890
00000000003da868	ldp	x8, x9, [x23, #0x20]
00000000003da86c	sub	x9, x24, x9
00000000003da870	lsr	x9, x9, #2
00000000003da874	str	x8, [sp, #0x28]
00000000003da878	str	w9, [sp, #0x30]
00000000003da87c	add	x1, sp, #0x28
00000000003da880	add	x2, sp, #0x28
00000000003da884	mov	x0, x19
00000000003da888	bl	__ZNSt3__16__treeI15ccComponentBondNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000003da88c	ldr	x8, [x23, #0x30]
00000000003da890	add	x25, x25, #0x4
00000000003da894	add	x24, x24, #0x4
00000000003da898	cmp	x25, x8
00000000003da89c	b.ne	0x3da858
00000000003da8a0	ldr	x9, [x23, #0x8]
00000000003da8a4	cbz	x9, 0x3da8b8
00000000003da8a8	mov	x8, x9
00000000003da8ac	ldr	x9, [x9]
00000000003da8b0	cbnz	x9, 0x3da8a8
00000000003da8b4	b	0x3da8cc
00000000003da8b8	ldr	x8, [x23, #0x10]
00000000003da8bc	ldr	x9, [x8]
00000000003da8c0	cmp	x9, x23
00000000003da8c4	mov	x23, x8
00000000003da8c8	b.ne	0x3da8b8
00000000003da8cc	mov	x23, x8
00000000003da8d0	cmp	x8, x22
00000000003da8d4	b.ne	0x3da848
00000000003da8d8	ldr	x8, [x20, #0x68]
00000000003da8dc	cbz	x8, 0x3da994
00000000003da8e0	ldp	x23, x8, [x8]
00000000003da8e4	cmp	x23, x8
00000000003da8e8	b.eq	0x3da994
00000000003da8ec	add	x8, sp, #0x8
00000000003da8f0	add	x22, x8, #0x8
00000000003da8f4	ldr	x8, [x20, #0x28]
00000000003da8f8	cmp	x8, #0x0
00000000003da8fc	csel	x1, x20, x8, eq
00000000003da900	mov	x0, x21
00000000003da904	bl	__ZNK10CdxMol_Map16GetCdxObjectListEPK9CDXObject
00000000003da908	ldr	x10, [x0, #0x8]!
00000000003da90c	cbz	x10, 0x3da980
00000000003da910	ldr	w9, [x23]
00000000003da914	mov	x8, x0
00000000003da918	ldr	w11, [x10, #0x20]
00000000003da91c	add	x12, x10, #0x8
00000000003da920	cmp	w11, w9
00000000003da924	csel	x11, x12, x10, lt
00000000003da928	csel	x8, x8, x10, lt
00000000003da92c	ldr	x10, [x11]
00000000003da930	cbnz	x10, 0x3da918
00000000003da934	cmp	x8, x0
00000000003da938	b.eq	0x3da980
00000000003da93c	ldr	w10, [x8, #0x20]
00000000003da940	cmp	w9, w10
00000000003da944	b.lt	0x3da980
00000000003da948	ldr	x1, [x8, #0x28]
00000000003da94c	add	x8, sp, #0x8
00000000003da950	mov	x0, x21
00000000003da954	bl	__ZNK10CdxMol_Map29BondsCorrespondingToCdxObjectEPK16CDXGraphicObject
00000000003da958	ldr	x1, [sp, #0x8]
00000000003da95c	ldr	x4, [x19]
00000000003da960	add	x8, sp, #0x28
00000000003da964	add	x0, sp, #0x20
00000000003da968	mov	x2, x22
00000000003da96c	mov	x3, x19
00000000003da970	bl	__ZNKSt3__111__copy_loopINS_17_ClassicAlgPolicyEEclB8ue170006INS_21__tree_const_iteratorI15ccComponentBondPNS_11__tree_nodeIS5_PvEElEESA_NS_15insert_iteratorINS_3setIS5_NS_4lessIS5_EENS_9allocatorIS5_EEEEEEEENS_4pairIT_T1_EESK_T0_SL_
00000000003da974	ldr	x1, [sp, #0x10]
00000000003da978	add	x0, sp, #0x8
00000000003da97c	bl	__ZNSt3__16__treeI15ccComponentBondNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
00000000003da980	add	x23, x23, #0x8
00000000003da984	ldr	x8, [x20, #0x68]
00000000003da988	ldr	x8, [x8, #0x8]
00000000003da98c	cmp	x23, x8
00000000003da990	b.ne	0x3da8f4
00000000003da994	ldp	x29, x30, [sp, #0x80]
00000000003da998	ldp	x20, x19, [sp, #0x70]
00000000003da99c	ldp	x22, x21, [sp, #0x60]
00000000003da9a0	ldp	x24, x23, [sp, #0x50]
00000000003da9a4	ldp	x26, x25, [sp, #0x40]
00000000003da9a8	add	sp, sp, #0x90
00000000003da9ac	ret
00000000003da9b0	mov	x20, x0
00000000003da9b4	ldr	x1, [sp, #0x10]
00000000003da9b8	add	x0, sp, #0x8
00000000003da9bc	bl	__ZNSt3__16__treeI15ccComponentBondNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
00000000003da9c0	b	0x3da9d0
00000000003da9c4	b	0x3da9cc
00000000003da9c8	b	0x3da9cc
00000000003da9cc	mov	x20, x0
00000000003da9d0	ldr	x1, [x19, #0x8]
00000000003da9d4	mov	x0, x19
00000000003da9d8	bl	__ZNSt3__16__treeI15ccComponentBondNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
00000000003da9dc	mov	x0, x20
00000000003da9e0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CdxMol_Map::GetCdxObjectList(CDXObject const*) const`

- **符号原名**：`__ZNK10CdxMol_Map16GetCdxObjectListEPK9CDXObject`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：95 行

```asm
00000000003da158	sub	sp, sp, #0x60
00000000003da15c	stp	x26, x25, [sp, #0x10]
00000000003da160	stp	x24, x23, [sp, #0x20]
00000000003da164	stp	x22, x21, [sp, #0x30]
00000000003da168	stp	x20, x19, [sp, #0x40]
00000000003da16c	stp	x29, x30, [sp, #0x50]
00000000003da170	add	x29, sp, #0x50
00000000003da174	add	x19, x0, #0x30
00000000003da178	ldr	x8, [x0, #0x40]
00000000003da17c	cbnz	x8, 0x3da2b4
00000000003da180	mov	x20, x1
00000000003da184	mov	x21, x0
00000000003da188	mov	x24, x0
00000000003da18c	ldr	x25, [x24], #0x8
00000000003da190	cmp	x25, x24
00000000003da194	b.eq	0x3da218
00000000003da198	adrp	x22, 1482 ; 0x9a4000
00000000003da19c	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003da1a0	ldp	x23, x8, [x25, #0x28]
00000000003da1a4	cmp	x23, x8
00000000003da1a8	b.eq	0x3da1e0
00000000003da1ac	ldr	w9, [x23]
00000000003da1b0	cbz	w9, 0x3da1d8
00000000003da1b4	str	x23, [sp, #0x8]
00000000003da1b8	add	x3, sp, #0x8
00000000003da1bc	mov	x4, sp
00000000003da1c0	mov	x0, x19
00000000003da1c4	mov	x1, x23
00000000003da1c8	mov	x2, x22
00000000003da1cc	bl	__ZNSt3__16__treeINS_12__value_typeIiP16CDXGraphicObjectEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000003da1d0	str	xzr, [x0, #0x28]
00000000003da1d4	ldr	x8, [x25, #0x30]
00000000003da1d8	add	x23, x23, #0x4
00000000003da1dc	b	0x3da1a4
00000000003da1e0	ldr	x9, [x25, #0x8]
00000000003da1e4	cbz	x9, 0x3da1f8
00000000003da1e8	mov	x8, x9
00000000003da1ec	ldr	x9, [x9]
00000000003da1f0	cbnz	x9, 0x3da1e8
00000000003da1f4	b	0x3da20c
00000000003da1f8	ldr	x8, [x25, #0x10]
00000000003da1fc	ldr	x9, [x8]
00000000003da200	cmp	x9, x25
00000000003da204	mov	x25, x8
00000000003da208	b.ne	0x3da1f8
00000000003da20c	mov	x25, x8
00000000003da210	cmp	x8, x24
00000000003da214	b.ne	0x3da1a0
00000000003da218	ldr	x24, [x21, #0x18]
00000000003da21c	add	x23, x21, #0x20
00000000003da220	cmp	x24, x23
00000000003da224	b.eq	0x3da2a8
00000000003da228	adrp	x21, 1482 ; 0x9a4000
00000000003da22c	ldr	x21, [x21, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003da230	ldp	x22, x8, [x24, #0x28]
00000000003da234	cmp	x22, x8
00000000003da238	b.eq	0x3da270
00000000003da23c	ldr	w9, [x22]
00000000003da240	cbz	w9, 0x3da268
00000000003da244	str	x22, [sp, #0x8]
00000000003da248	add	x3, sp, #0x8
00000000003da24c	mov	x4, sp
00000000003da250	mov	x0, x19
00000000003da254	mov	x1, x22
00000000003da258	mov	x2, x21
00000000003da25c	bl	__ZNSt3__16__treeINS_12__value_typeIiP16CDXGraphicObjectEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000003da260	str	xzr, [x0, #0x28]
00000000003da264	ldr	x8, [x24, #0x30]
00000000003da268	add	x22, x22, #0x4
00000000003da26c	b	0x3da234
00000000003da270	ldr	x9, [x24, #0x8]
00000000003da274	cbz	x9, 0x3da288
00000000003da278	mov	x8, x9
00000000003da27c	ldr	x9, [x9]
00000000003da280	cbnz	x9, 0x3da278
00000000003da284	b	0x3da29c
00000000003da288	ldr	x8, [x24, #0x10]
00000000003da28c	ldr	x9, [x8]
00000000003da290	cmp	x9, x24
00000000003da294	mov	x24, x8
00000000003da298	b.ne	0x3da288
00000000003da29c	mov	x24, x8
00000000003da2a0	cmp	x8, x23
00000000003da2a4	b.ne	0x3da230
00000000003da2a8	mov	x0, x20
00000000003da2ac	mov	x1, x19
00000000003da2b0	bl	__ZL15GetIDsRecursiveP9CDXObjectRNSt3__13mapIiP16CDXGraphicObjectNS1_4lessIiEENS1_9allocatorINS1_4pairIKiS4_EEEEEE
00000000003da2b4	mov	x0, x19
00000000003da2b8	ldp	x29, x30, [sp, #0x50]
00000000003da2bc	ldp	x20, x19, [sp, #0x40]
00000000003da2c0	ldp	x22, x21, [sp, #0x30]
00000000003da2c4	ldp	x24, x23, [sp, #0x20]
00000000003da2c8	ldp	x26, x25, [sp, #0x10]
00000000003da2cc	add	sp, sp, #0x60
00000000003da2d0	ret
```

### `CdxMol_Map::MakeCdxToCc_Amap(std::__1::multimap<int, ccComponentAtom, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccComponentAtom>>>&) const`

- **符号原名**：`__ZNK10CdxMol_Map16MakeCdxToCc_AmapERNSt3__18multimapIi15ccComponentAtomNS0_4lessIiEENS0_9allocatorINS0_4pairIKiS2_EEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：47 行

```asm
00000000003da4a4	sub	sp, sp, #0x60
00000000003da4a8	stp	x24, x23, [sp, #0x20]
00000000003da4ac	stp	x22, x21, [sp, #0x30]
00000000003da4b0	stp	x20, x19, [sp, #0x40]
00000000003da4b4	stp	x29, x30, [sp, #0x50]
00000000003da4b8	add	x29, sp, #0x50
00000000003da4bc	mov	x20, x0
00000000003da4c0	ldr	x21, [x20], #0x8
00000000003da4c4	cmp	x21, x20
00000000003da4c8	b.eq	0x3da548
00000000003da4cc	mov	x19, x1
00000000003da4d0	ldp	x22, x8, [x21, #0x28]
00000000003da4d4	cmp	x22, x8
00000000003da4d8	b.eq	0x3da510
00000000003da4dc	mov	w23, #0x0
00000000003da4e0	ldr	x8, [x21, #0x20]
00000000003da4e4	ldr	w9, [x22], #0x4
00000000003da4e8	str	w9, [sp, #0x8]
00000000003da4ec	str	x8, [sp, #0x10]
00000000003da4f0	str	w23, [sp, #0x18]
00000000003da4f4	add	x1, sp, #0x8
00000000003da4f8	mov	x0, x19
00000000003da4fc	bl	__ZNSt3__16__treeINS_12__value_typeIi15ccComponentAtomEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE15__emplace_multiIJNS_4pairIKiS2_EEEEENS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEDpOT_
00000000003da500	add	w23, w23, #0x1
00000000003da504	ldr	x8, [x21, #0x30]
00000000003da508	cmp	x22, x8
00000000003da50c	b.ne	0x3da4e0
00000000003da510	ldr	x9, [x21, #0x8]
00000000003da514	cbz	x9, 0x3da528
00000000003da518	mov	x8, x9
00000000003da51c	ldr	x9, [x9]
00000000003da520	cbnz	x9, 0x3da518
00000000003da524	b	0x3da53c
00000000003da528	ldr	x8, [x21, #0x10]
00000000003da52c	ldr	x9, [x8]
00000000003da530	cmp	x9, x21
00000000003da534	mov	x21, x8
00000000003da538	b.ne	0x3da528
00000000003da53c	mov	x21, x8
00000000003da540	cmp	x8, x20
00000000003da544	b.ne	0x3da4d0
00000000003da548	ldp	x29, x30, [sp, #0x50]
00000000003da54c	ldp	x20, x19, [sp, #0x40]
00000000003da550	ldp	x22, x21, [sp, #0x30]
00000000003da554	ldp	x24, x23, [sp, #0x20]
00000000003da558	add	sp, sp, #0x60
00000000003da55c	ret
```

### `CdxMol_Map::MakeCdxToCc_Bmap(std::__1::multimap<int, ccComponentBond, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccComponentBond>>>&) const`

- **符号原名**：`__ZNK10CdxMol_Map16MakeCdxToCc_BmapERNSt3__18multimapIi15ccComponentBondNS0_4lessIiEENS0_9allocatorINS0_4pairIKiS2_EEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：47 行

```asm
00000000003da560	sub	sp, sp, #0x60
00000000003da564	stp	x24, x23, [sp, #0x20]
00000000003da568	stp	x22, x21, [sp, #0x30]
00000000003da56c	stp	x20, x19, [sp, #0x40]
00000000003da570	stp	x29, x30, [sp, #0x50]
00000000003da574	add	x29, sp, #0x50
00000000003da578	ldr	x21, [x0, #0x18]
00000000003da57c	add	x20, x0, #0x20
00000000003da580	cmp	x21, x20
00000000003da584	b.eq	0x3da604
00000000003da588	mov	x19, x1
00000000003da58c	ldp	x22, x8, [x21, #0x28]
00000000003da590	cmp	x22, x8
00000000003da594	b.eq	0x3da5cc
00000000003da598	mov	w23, #0x0
00000000003da59c	ldr	x8, [x21, #0x20]
00000000003da5a0	ldr	w9, [x22], #0x4
00000000003da5a4	str	w9, [sp, #0x8]
00000000003da5a8	str	x8, [sp, #0x10]
00000000003da5ac	str	w23, [sp, #0x18]
00000000003da5b0	add	x1, sp, #0x8
00000000003da5b4	mov	x0, x19
00000000003da5b8	bl	__ZNSt3__16__treeINS_12__value_typeIi15ccComponentBondEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE15__emplace_multiIJNS_4pairIKiS2_EEEEENS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEDpOT_
00000000003da5bc	add	w23, w23, #0x1
00000000003da5c0	ldr	x8, [x21, #0x30]
00000000003da5c4	cmp	x22, x8
00000000003da5c8	b.ne	0x3da59c
00000000003da5cc	ldr	x9, [x21, #0x8]
00000000003da5d0	cbz	x9, 0x3da5e4
00000000003da5d4	mov	x8, x9
00000000003da5d8	ldr	x9, [x9]
00000000003da5dc	cbnz	x9, 0x3da5d4
00000000003da5e0	b	0x3da5f8
00000000003da5e4	ldr	x8, [x21, #0x10]
00000000003da5e8	ldr	x9, [x8]
00000000003da5ec	cmp	x9, x21
00000000003da5f0	mov	x21, x8
00000000003da5f4	b.ne	0x3da5e4
00000000003da5f8	mov	x21, x8
00000000003da5fc	cmp	x8, x20
00000000003da600	b.ne	0x3da58c
00000000003da604	ldp	x29, x30, [sp, #0x50]
00000000003da608	ldp	x20, x19, [sp, #0x40]
00000000003da60c	ldp	x22, x21, [sp, #0x30]
00000000003da610	ldp	x24, x23, [sp, #0x20]
00000000003da614	add	sp, sp, #0x60
00000000003da618	ret
```

### `CdxMol_Map::GetCDXGraphicObject(int) const`

- **符号原名**：`__ZNK10CdxMol_Map19GetCDXGraphicObjectEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：34 行

```asm
00000000003de814	ldr	x8, [x0, #0x38]!
00000000003de818	cbz	x8, 0x3de854
00000000003de81c	mov	x9, x0
00000000003de820	mov	x10, x8
00000000003de824	ldr	w11, [x10, #0x20]
00000000003de828	add	x12, x10, #0x8
00000000003de82c	cmp	w11, w1
00000000003de830	csel	x11, x12, x10, lt
00000000003de834	csel	x9, x9, x10, lt
00000000003de838	ldr	x10, [x11]
00000000003de83c	cbnz	x10, 0x3de824
00000000003de840	cmp	x9, x0
00000000003de844	b.eq	0x3de854
00000000003de848	ldr	w9, [x9, #0x20]
00000000003de84c	cmp	w9, w1
00000000003de850	b.le	0x3de85c
00000000003de854	mov	x0, #0x0
00000000003de858	ret
00000000003de85c	mov	x9, x0
00000000003de860	ldr	w10, [x8, #0x20]
00000000003de864	add	x11, x8, #0x8
00000000003de868	cmp	w10, w1
00000000003de86c	csel	x10, x11, x8, lt
00000000003de870	csel	x9, x9, x8, lt
00000000003de874	ldr	x8, [x10]
00000000003de878	cbnz	x8, 0x3de860
00000000003de87c	cmp	x9, x0
00000000003de880	b.eq	0x3de890
00000000003de884	ldr	w8, [x9, #0x20]
00000000003de888	cmp	w8, w1
00000000003de88c	b.le	0x3de894
00000000003de890	mov	x9, x0
00000000003de894	ldr	x0, [x9, #0x28]
00000000003de898	ret
```

### `CdxMol_Map::Clear()`

- **符号原名**：`__ZN10CdxMol_Map5ClearEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
00000000003d96bc	stp	x20, x19, [sp, #-0x20]!
00000000003d96c0	stp	x29, x30, [sp, #0x10]
00000000003d96c4	add	x29, sp, #0x10
00000000003d96c8	mov	x19, x0
00000000003d96cc	mov	x20, x0
00000000003d96d0	ldr	x1, [x20, #0x8]!
00000000003d96d4	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
00000000003d96d8	str	x20, [x19]
00000000003d96dc	str	xzr, [x19, #0x10]
00000000003d96e0	str	xzr, [x20]
00000000003d96e4	add	x0, x19, #0x18
00000000003d96e8	mov	x20, x19
00000000003d96ec	ldr	x1, [x20, #0x20]!
00000000003d96f0	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
00000000003d96f4	str	x20, [x19, #0x18]
00000000003d96f8	str	xzr, [x20]
00000000003d96fc	ldr	x1, [x19, #0x38]!
00000000003d9700	stur	xzr, [x19, #-0x10]
00000000003d9704	sub	x0, x19, #0x8
00000000003d9708	bl	__ZNSt3__16__treeINS_12__value_typeIiP16CDXGraphicObjectEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000003d970c	stp	x19, xzr, [x19, #-0x8]
00000000003d9710	str	xzr, [x19, #0x8]
00000000003d9714	ldp	x29, x30, [sp, #0x10]
00000000003d9718	ldp	x20, x19, [sp], #0x20
00000000003d971c	ret
```

### `CdxMol_Map::operator=(CdxMol_Map const&)`

- **符号原名**：`__ZN10CdxMol_MapaSERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
00000000003d9668	stp	x20, x19, [sp, #-0x20]!
00000000003d966c	stp	x29, x30, [sp, #0x10]
00000000003d9670	add	x29, sp, #0x10
00000000003d9674	mov	x19, x1
00000000003d9678	mov	x20, x0
00000000003d967c	bl	__ZN10CdxMol_Map5ClearEv
00000000003d9680	cmp	x20, x19
00000000003d9684	b.eq	0x3d96b0
00000000003d9688	ldr	x1, [x19]
00000000003d968c	add	x2, x19, #0x8
00000000003d9690	mov	x0, x20
00000000003d9694	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE14__assign_multiINS_21__tree_const_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEEEvT_SN_
00000000003d9698	add	x0, x20, #0x18
00000000003d969c	ldr	x1, [x19, #0x18]
00000000003d96a0	add	x2, x19, #0x20
00000000003d96a4	ldp	x29, x30, [sp, #0x10]
00000000003d96a8	ldp	x20, x19, [sp], #0x20
00000000003d96ac	b	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE14__assign_multiINS_21__tree_const_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEEEvT_SN_
00000000003d96b0	ldp	x29, x30, [sp, #0x10]
00000000003d96b4	ldp	x20, x19, [sp], #0x20
00000000003d96b8	ret
```

### `CdxMol_Map::~CdxMol_Map()`

- **符号原名**：`__ZN10CdxMol_MapD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
00000000003daa90	stp	x20, x19, [sp, #-0x20]!
00000000003daa94	stp	x29, x30, [sp, #0x10]
00000000003daa98	add	x29, sp, #0x10
00000000003daa9c	mov	x19, x0
00000000003daaa0	add	x0, x0, #0x30
00000000003daaa4	ldr	x1, [x19, #0x38]
00000000003daaa8	bl	__ZNSt3__16__treeINS_12__value_typeIiP16CDXGraphicObjectEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000003daaac	add	x0, x19, #0x18
00000000003daab0	ldr	x1, [x19, #0x20]
00000000003daab4	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
00000000003daab8	ldr	x1, [x19, #0x8]
00000000003daabc	mov	x0, x19
00000000003daac0	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
00000000003daac4	mov	x0, x19
00000000003daac8	ldp	x29, x30, [sp, #0x10]
00000000003daacc	ldp	x20, x19, [sp], #0x20
00000000003daad0	ret
```

