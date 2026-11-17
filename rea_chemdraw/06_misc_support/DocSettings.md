# 类反汇编规范：`DocSettings`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：21

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `DocSettings::~DocSettings()` | 18 | Medium |
| `DocSettings::DocSettings(DocSettings const&)` | 49 | Complex |
| `DocSettings::DocSettings()` | 29 | Medium |
| `DocSettings::DocSettings()` | 1 | Trivial/Inline |
| `DocSettings::DocSettings(DocumentMac const&)` | 41 | Complex |
| `DocSettings::CopyFrom(DocumentMac const&)` | 37 | Complex |
| `DocSettings::DocSettings(DocumentMac const&)` | 1 | Trivial/Inline |
| `DocSettings::DocSettings(CwFile const&)` | 41 | Complex |
| `DocSettings::CopyFrom(CwFile const&)` | 236 | Complex |
| `DocSettings::DocSettings(CwFile const&)` | 1 | Trivial/Inline |
| `DocSettings::HasSetting(CDXDatumID) const` | 19 | Medium |
| `DocSettings::GetSetting(CDXDatumID) const` | 10 | Medium |
| `DocSettings::SetSetting(CDXDatumID, CDVariant const&)` | 22 | Medium |
| `DocSettings::RemoveSetting(CDXDatumID)` | 10 | Medium |
| `DocSettings::GetLabelStyleFaceMask() const` | 2 | Trivial/Inline |
| `DocSettings::GetCaptionStyleFaceMask() const` | 2 | Trivial/Inline |
| `DocSettings::SetLabelStyleFaceMask(unsigned char)` | 2 | Trivial/Inline |
| `DocSettings::SetCaptionStyleFaceMask(unsigned char)` | 2 | Trivial/Inline |
| `DocSettings::GetAllSettings() const` | 2 | Trivial/Inline |
| `DocSettings::ApplyDefaultSettings()` | 1696 | Complex |
| `DocSettings::ApplyPseudoACS96Style()` | 435 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `DocSettings::ApplyDefaultSettings()`

- **符号原名**：`__ZN11DocSettings20ApplyDefaultSettingsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：1696 行

```asm
000000000043f3dc	sub	sp, sp, #0xb0
000000000043f3e0	stp	x22, x21, [sp, #0x80]
000000000043f3e4	stp	x20, x19, [sp, #0x90]
000000000043f3e8	stp	x29, x30, [sp, #0xa0]
000000000043f3ec	add	x29, sp, #0xa0
000000000043f3f0	mov	x19, x0
000000000043f3f4	stp	xzr, xzr, [sp, #0x28]
000000000043f3f8	add	x1, sp, #0x28
000000000043f3fc	bl	__ZNSt3__110shared_ptrI10CwPrintMacEaSB8ue170006EOS2_
000000000043f400	ldr	x20, [sp, #0x30]
000000000043f404	cbz	x20, 0x43f430
000000000043f408	add	x8, x20, #0x8
000000000043f40c	mov	x9, #-0x1
000000000043f410	ldaddal	x9, x8, [x8]
000000000043f414	cbnz	x8, 0x43f430
000000000043f418	ldr	x8, [x20]
000000000043f41c	ldr	x8, [x8, #0x10]
000000000043f420	mov	x0, x20
000000000043f424	blr	x8
000000000043f428	mov	x0, x20
000000000043f42c	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
000000000043f430	mov	x8, #0x800000000000
000000000043f434	movk	x8, #0x4086, lsl #48
000000000043f438	dup.2d	v0, x8
000000000043f43c	stp	q0, q0, [x19, #0x10]
000000000043f440	add	x0, sp, #0x28
000000000043f444	mov	w1, #0x15
000000000043f448	bl	__ZN9CDVariantC1Ei
000000000043f44c	add	x20, x19, #0x30
000000000043f450	mov	w8, #0x81a
000000000043f454	stur	w8, [x29, #-0x28]
000000000043f458	sub	x8, x29, #0x28
000000000043f45c	str	x8, [sp, #0x10]
000000000043f460	adrp	x2, 571 ; 0x67a000
000000000043f464	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000043f468	sub	x1, x29, #0x28
000000000043f46c	add	x3, sp, #0x10
000000000043f470	add	x4, sp, #0x8
000000000043f474	mov	x0, x20
000000000043f478	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJOS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000043f47c	add	x0, x0, #0x28
000000000043f480	add	x1, sp, #0x28
000000000043f484	bl	__ZN9CDVariantaSERKS_
000000000043f488	add	x0, sp, #0x28
000000000043f48c	bl	__ZN9CDVariantD1Ev
000000000043f490	adrp	x21, 651 ; 0x6ca000
000000000043f494	add	x21, x21, #0xb18
000000000043f498	ldr	d0, [x21]
000000000043f49c	fmov	d1, #10.00000000
000000000043f4a0	fmul	d0, d0, d1
000000000043f4a4	add	x0, sp, #0x28
000000000043f4a8	bl	__ZN9CDVariantC1Ed
000000000043f4ac	mov	w8, #0x81c
000000000043f4b0	stur	w8, [x29, #-0x28]
000000000043f4b4	sub	x8, x29, #0x28
000000000043f4b8	str	x8, [sp, #0x10]
000000000043f4bc	adrp	x2, 571 ; 0x67a000
000000000043f4c0	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000043f4c4	sub	x1, x29, #0x28
000000000043f4c8	add	x3, sp, #0x10
000000000043f4cc	add	x4, sp, #0x8
000000000043f4d0	mov	x0, x20
000000000043f4d4	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJOS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000043f4d8	add	x0, x0, #0x28
000000000043f4dc	add	x1, sp, #0x28
000000000043f4e0	bl	__ZN9CDVariantaSERKS_
000000000043f4e4	add	x0, sp, #0x28
000000000043f4e8	bl	__ZN9CDVariantD1Ev
000000000043f4ec	add	x0, sp, #0x28
000000000043f4f0	mov	w1, #0x60
000000000043f4f4	bl	__ZN9CDVariantC1Ei
000000000043f4f8	mov	w8, #0x81e
000000000043f4fc	stur	w8, [x29, #-0x28]
000000000043f500	sub	x8, x29, #0x28
000000000043f504	str	x8, [sp, #0x10]
000000000043f508	adrp	x2, 571 ; 0x67a000
000000000043f50c	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000043f510	sub	x1, x29, #0x28
000000000043f514	add	x3, sp, #0x10
000000000043f518	add	x4, sp, #0x8
000000000043f51c	mov	x0, x20
000000000043f520	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJOS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000043f524	add	x0, x0, #0x28
000000000043f528	add	x1, sp, #0x28
000000000043f52c	bl	__ZN9CDVariantaSERKS_
000000000043f530	add	x0, sp, #0x28
000000000043f534	bl	__ZN9CDVariantD1Ev
000000000043f538	add	x0, sp, #0x28
000000000043f53c	mov	w1, #0x14
000000000043f540	bl	__ZN9CDVariantC1Ei
000000000043f544	mov	w8, #0x81b
000000000043f548	stur	w8, [x29, #-0x28]
000000000043f54c	sub	x8, x29, #0x28
000000000043f550	str	x8, [sp, #0x10]
000000000043f554	adrp	x2, 571 ; 0x67a000
000000000043f558	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000043f55c	sub	x1, x29, #0x28
000000000043f560	add	x3, sp, #0x10
000000000043f564	add	x4, sp, #0x8
000000000043f568	mov	x0, x20
000000000043f56c	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJOS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000043f570	add	x0, x0, #0x28
000000000043f574	add	x1, sp, #0x28
000000000043f578	bl	__ZN9CDVariantaSERKS_
000000000043f57c	add	x0, sp, #0x28
000000000043f580	bl	__ZN9CDVariantD1Ev
000000000043f584	ldr	d0, [x21]
000000000043f588	fmov	d1, #12.00000000
000000000043f58c	fmul	d0, d0, d1
000000000043f590	add	x0, sp, #0x28
000000000043f594	bl	__ZN9CDVariantC1Ed
000000000043f598	mov	w8, #0x81d
000000000043f59c	stur	w8, [x29, #-0x28]
000000000043f5a0	sub	x8, x29, #0x28
000000000043f5a4	str	x8, [sp, #0x10]
000000000043f5a8	adrp	x2, 571 ; 0x67a000
000000000043f5ac	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000043f5b0	sub	x1, x29, #0x28
000000000043f5b4	add	x3, sp, #0x10
000000000043f5b8	add	x4, sp, #0x8
000000000043f5bc	mov	x0, x20
000000000043f5c0	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJOS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000043f5c4	add	x0, x0, #0x28
000000000043f5c8	add	x1, sp, #0x28
000000000043f5cc	bl	__ZN9CDVariantaSERKS_
000000000043f5d0	add	x0, sp, #0x28
000000000043f5d4	bl	__ZN9CDVariantD1Ev
000000000043f5d8	add	x0, sp, #0x28
000000000043f5dc	mov	w1, #0x0
000000000043f5e0	bl	__ZN9CDVariantC1Ei
000000000043f5e4	mov	w8, #0x81f
000000000043f5e8	stur	w8, [x29, #-0x28]
000000000043f5ec	sub	x8, x29, #0x28
000000000043f5f0	str	x8, [sp, #0x10]
000000000043f5f4	adrp	x2, 571 ; 0x67a000
000000000043f5f8	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000043f5fc	sub	x1, x29, #0x28
000000000043f600	add	x3, sp, #0x10
000000000043f604	add	x4, sp, #0x8
000000000043f608	mov	x0, x20
000000000043f60c	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJOS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000043f610	add	x0, x0, #0x28
000000000043f614	add	x1, sp, #0x28
000000000043f618	bl	__ZN9CDVariantaSERKS_
000000000043f61c	add	x0, sp, #0x28
000000000043f620	bl	__ZN9CDVariantD1Ev
000000000043f624	add	x0, sp, #0x28
000000000043f628	fmov	d0, #20.00000000
000000000043f62c	bl	__ZN9CDVariantC1Ed
000000000043f630	mov	w8, #0x807
000000000043f634	stur	w8, [x29, #-0x28]
000000000043f638	sub	x8, x29, #0x28
000000000043f63c	str	x8, [sp, #0x10]
000000000043f640	adrp	x2, 571 ; 0x67a000
000000000043f644	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000043f648	sub	x1, x29, #0x28
000000000043f64c	add	x3, sp, #0x10
000000000043f650	add	x4, sp, #0x8
000000000043f654	mov	x0, x20
000000000043f658	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJOS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000043f65c	add	x0, x0, #0x28
000000000043f660	add	x1, sp, #0x28
000000000043f664	bl	__ZN9CDVariantaSERKS_
000000000043f668	add	x0, sp, #0x28
000000000043f66c	bl	__ZN9CDVariantD1Ev
000000000043f670	mov	x8, #0x4054000000000000
000000000043f674	fmov	d0, x8
000000000043f678	add	x0, sp, #0x28
000000000043f67c	bl	__ZN9CDVariantC1Ed
000000000043f680	mov	w8, #0x806
000000000043f684	stur	w8, [x29, #-0x28]
000000000043f688	sub	x8, x29, #0x28
000000000043f68c	str	x8, [sp, #0x10]
000000000043f690	adrp	x2, 571 ; 0x67a000
000000000043f694	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000043f698	sub	x1, x29, #0x28
000000000043f69c	add	x3, sp, #0x10
000000000043f6a0	add	x4, sp, #0x8
000000000043f6a4	mov	x0, x20
000000000043f6a8	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJOS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000043f6ac	add	x0, x0, #0x28
000000000043f6b0	add	x1, sp, #0x28
000000000043f6b4	bl	__ZN9CDVariantaSERKS_
000000000043f6b8	add	x0, sp, #0x28
000000000043f6bc	bl	__ZN9CDVariantD1Ev
000000000043f6c0	adrp	x8, 329 ; 0x588000
000000000043f6c4	ldr	d0, [x8, #0x570]
000000000043f6c8	add	x0, sp, #0x28
000000000043f6cc	bl	__ZN9CDVariantC1Ed
000000000043f6d0	mov	w8, #0x805
000000000043f6d4	stur	w8, [x29, #-0x28]
000000000043f6d8	sub	x8, x29, #0x28
000000000043f6dc	str	x8, [sp, #0x10]
000000000043f6e0	adrp	x2, 571 ; 0x67a000
000000000043f6e4	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000043f6e8	sub	x1, x29, #0x28
000000000043f6ec	add	x3, sp, #0x10
000000000043f6f0	add	x4, sp, #0x8
000000000043f6f4	mov	x0, x20
000000000043f6f8	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJOS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000043f6fc	add	x0, x0, #0x28
000000000043f700	add	x1, sp, #0x28
000000000043f704	bl	__ZN9CDVariantaSERKS_
000000000043f708	add	x0, sp, #0x28
000000000043f70c	bl	__ZN9CDVariantD1Ev
000000000043f710	adrp	x8, 333 ; 0x58c000
000000000043f714	ldr	d0, [x8, #0xd48]
000000000043f718	add	x0, sp, #0x28
000000000043f71c	bl	__ZN9CDVariantC1Ed
000000000043f720	mov	w8, #0x804
000000000043f724	stur	w8, [x29, #-0x28]
000000000043f728	sub	x8, x29, #0x28
000000000043f72c	str	x8, [sp, #0x10]
000000000043f730	adrp	x2, 571 ; 0x67a000
000000000043f734	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000043f738	sub	x1, x29, #0x28
000000000043f73c	add	x3, sp, #0x10
000000000043f740	add	x4, sp, #0x8
000000000043f744	mov	x0, x20
000000000043f748	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJOS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000043f74c	add	x0, x0, #0x28
000000000043f750	add	x1, sp, #0x28
000000000043f754	bl	__ZN9CDVariantaSERKS_
000000000043f758	add	x0, sp, #0x28
000000000043f75c	bl	__ZN9CDVariantD1Ev
000000000043f760	mov	x8, #0x4052000000000000
000000000043f764	fmov	d0, x8
000000000043f768	add	x0, sp, #0x28
000000000043f76c	bl	__ZN9CDVariantC1Ed
000000000043f770	mov	w8, #0x822
000000000043f774	stur	w8, [x29, #-0x28]
000000000043f778	sub	x8, x29, #0x28
000000000043f77c	str	x8, [sp, #0x10]
000000000043f780	adrp	x2, 571 ; 0x67a000
000000000043f784	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000043f788	sub	x1, x29, #0x28
000000000043f78c	add	x3, sp, #0x10
000000000043f790	add	x4, sp, #0x8
000000000043f794	mov	x0, x20
000000000043f798	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJOS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000043f79c	add	x0, x0, #0x28
000000000043f7a0	add	x1, sp, #0x28
000000000043f7a4	bl	__ZN9CDVariantaSERKS_
000000000043f7a8	add	x0, sp, #0x28
000000000043f7ac	bl	__ZN9CDVariantD1Ev
000000000043f7b0	add	x0, sp, #0x28
000000000043f7b4	mov	w1, #0x0
000000000043f7b8	bl	__ZN9CDVariantC1Ei
000000000043f7bc	mov	w8, #0x82f
000000000043f7c0	stur	w8, [x29, #-0x28]
; ... (truncated 1446 instructions)
```

### `DocSettings::ApplyPseudoACS96Style()`

- **符号原名**：`__ZN11DocSettings21ApplyPseudoACS96StyleEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：435 行

```asm
0000000000440e5c	sub	sp, sp, #0xa0
0000000000440e60	stp	x20, x19, [sp, #0x80]
0000000000440e64	stp	x29, x30, [sp, #0x90]
0000000000440e68	add	x29, sp, #0x90
0000000000440e6c	mov	x19, x0
0000000000440e70	adrp	x1, 346 ; 0x59a000
0000000000440e74	add	x1, x1, #0xe8e
0000000000440e78	add	x0, sp, #0x8
0000000000440e7c	bl	__ZN7CDColorC1ERK8RGBColor
0000000000440e80	add	x0, sp, #0x28
0000000000440e84	add	x1, sp, #0x8
0000000000440e88	bl	__ZN9CDVariantC1ERK7CDColor
0000000000440e8c	add	x19, x19, #0x30
0000000000440e90	mov	w8, #0x301
0000000000440e94	str	w8, [sp, #0x20]
0000000000440e98	add	x8, sp, #0x20
0000000000440e9c	stur	x8, [x29, #-0x18]
0000000000440ea0	adrp	x2, 570 ; 0x67a000
0000000000440ea4	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000440ea8	add	x1, sp, #0x20
0000000000440eac	sub	x3, x29, #0x18
0000000000440eb0	sub	x4, x29, #0x20
0000000000440eb4	mov	x0, x19
0000000000440eb8	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJOS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000440ebc	add	x0, x0, #0x28
0000000000440ec0	add	x1, sp, #0x28
0000000000440ec4	bl	__ZN9CDVariantaSERKS_
0000000000440ec8	add	x0, sp, #0x28
0000000000440ecc	bl	__ZN9CDVariantD1Ev
0000000000440ed0	adrp	x1, 346 ; 0x59a000
0000000000440ed4	add	x1, x1, #0xe88
0000000000440ed8	add	x0, sp, #0x8
0000000000440edc	bl	__ZN7CDColorC1ERK8RGBColor
0000000000440ee0	add	x0, sp, #0x28
0000000000440ee4	add	x1, sp, #0x8
0000000000440ee8	bl	__ZN9CDVariantC1ERK7CDColor
0000000000440eec	mov	w8, #0x302
0000000000440ef0	str	w8, [sp, #0x20]
0000000000440ef4	add	x8, sp, #0x20
0000000000440ef8	stur	x8, [x29, #-0x18]
0000000000440efc	adrp	x2, 570 ; 0x67a000
0000000000440f00	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000440f04	add	x1, sp, #0x20
0000000000440f08	sub	x3, x29, #0x18
0000000000440f0c	sub	x4, x29, #0x20
0000000000440f10	mov	x0, x19
0000000000440f14	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJOS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000440f18	add	x0, x0, #0x28
0000000000440f1c	add	x1, sp, #0x28
0000000000440f20	bl	__ZN9CDVariantaSERKS_
0000000000440f24	add	x0, sp, #0x28
0000000000440f28	bl	__ZN9CDVariantD1Ev
0000000000440f2c	add	x0, sp, #0x28
0000000000440f30	mov	w1, #0x78
0000000000440f34	bl	__ZN9CDVariantC1Ei
0000000000440f38	mov	w8, #0x803
0000000000440f3c	stur	w8, [x29, #-0x18]
0000000000440f40	sub	x8, x29, #0x18
0000000000440f44	str	x8, [sp, #0x8]
0000000000440f48	adrp	x2, 570 ; 0x67a000
0000000000440f4c	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000440f50	sub	x1, x29, #0x18
0000000000440f54	add	x3, sp, #0x8
0000000000440f58	add	x4, sp, #0x20
0000000000440f5c	mov	x0, x19
0000000000440f60	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJOS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000440f64	add	x0, x0, #0x28
0000000000440f68	add	x1, sp, #0x28
0000000000440f6c	bl	__ZN9CDVariantaSERKS_
0000000000440f70	add	x0, sp, #0x28
0000000000440f74	bl	__ZN9CDVariantD1Ev
0000000000440f78	adrp	x8, 336 ; 0x590000
0000000000440f7c	ldr	d0, [x8, #0x10]
0000000000440f80	add	x0, sp, #0x28
0000000000440f84	bl	__ZN9CDVariantC1Ed
0000000000440f88	mov	w8, #0x804
0000000000440f8c	stur	w8, [x29, #-0x18]
0000000000440f90	sub	x8, x29, #0x18
0000000000440f94	str	x8, [sp, #0x8]
0000000000440f98	adrp	x2, 570 ; 0x67a000
0000000000440f9c	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000440fa0	sub	x1, x29, #0x18
0000000000440fa4	add	x3, sp, #0x8
0000000000440fa8	add	x4, sp, #0x20
0000000000440fac	mov	x0, x19
0000000000440fb0	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJOS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000440fb4	add	x0, x0, #0x28
0000000000440fb8	add	x1, sp, #0x28
0000000000440fbc	bl	__ZN9CDVariantaSERKS_
0000000000440fc0	add	x0, sp, #0x28
0000000000440fc4	bl	__ZN9CDVariantD1Ev
0000000000440fc8	mov	x8, #0x4072000000000000
0000000000440fcc	fmov	d0, x8
0000000000440fd0	add	x0, sp, #0x28
0000000000440fd4	bl	__ZN9CDVariantC1Ed
0000000000440fd8	mov	w8, #0x805
0000000000440fdc	stur	w8, [x29, #-0x18]
0000000000440fe0	sub	x8, x29, #0x18
0000000000440fe4	str	x8, [sp, #0x8]
0000000000440fe8	adrp	x2, 570 ; 0x67a000
0000000000440fec	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000440ff0	sub	x1, x29, #0x18
0000000000440ff4	add	x3, sp, #0x8
0000000000440ff8	add	x4, sp, #0x20
0000000000440ffc	mov	x0, x19
0000000000441000	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJOS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000441004	add	x0, x0, #0x28
0000000000441008	add	x1, sp, #0x28
000000000044100c	bl	__ZN9CDVariantaSERKS_
0000000000441010	add	x0, sp, #0x28
0000000000441014	bl	__ZN9CDVariantD1Ev
0000000000441018	mov	x8, #0x4044000000000000
000000000044101c	fmov	d0, x8
0000000000441020	add	x0, sp, #0x28
0000000000441024	bl	__ZN9CDVariantC1Ed
0000000000441028	mov	w8, #0x806
000000000044102c	stur	w8, [x29, #-0x18]
0000000000441030	sub	x8, x29, #0x18
0000000000441034	str	x8, [sp, #0x8]
0000000000441038	adrp	x2, 569 ; 0x67a000
000000000044103c	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000441040	sub	x1, x29, #0x18
0000000000441044	add	x3, sp, #0x8
0000000000441048	add	x4, sp, #0x20
000000000044104c	mov	x0, x19
0000000000441050	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJOS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000441054	add	x0, x0, #0x28
0000000000441058	add	x1, sp, #0x28
000000000044105c	bl	__ZN9CDVariantaSERKS_
0000000000441060	add	x0, sp, #0x28
0000000000441064	bl	__ZN9CDVariantD1Ev
0000000000441068	add	x0, sp, #0x28
000000000044106c	fmov	d0, #12.00000000
0000000000441070	bl	__ZN9CDVariantC1Ed
0000000000441074	mov	w8, #0x807
0000000000441078	stur	w8, [x29, #-0x18]
000000000044107c	sub	x8, x29, #0x18
0000000000441080	str	x8, [sp, #0x8]
0000000000441084	adrp	x2, 569 ; 0x67a000
0000000000441088	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000044108c	sub	x1, x29, #0x18
0000000000441090	add	x3, sp, #0x8
0000000000441094	add	x4, sp, #0x20
0000000000441098	mov	x0, x19
000000000044109c	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJOS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000004410a0	add	x0, x0, #0x28
00000000004410a4	add	x1, sp, #0x28
00000000004410a8	bl	__ZN9CDVariantaSERKS_
00000000004410ac	add	x0, sp, #0x28
00000000004410b0	bl	__ZN9CDVariantD1Ev
00000000004410b4	mov	x8, #0x4040000000000000
00000000004410b8	fmov	d0, x8
00000000004410bc	add	x0, sp, #0x28
00000000004410c0	bl	__ZN9CDVariantC1Ed
00000000004410c4	mov	w8, #0x808
00000000004410c8	stur	w8, [x29, #-0x18]
00000000004410cc	sub	x8, x29, #0x18
00000000004410d0	str	x8, [sp, #0x8]
00000000004410d4	adrp	x2, 569 ; 0x67a000
00000000004410d8	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004410dc	sub	x1, x29, #0x18
00000000004410e0	add	x3, sp, #0x8
00000000004410e4	add	x4, sp, #0x20
00000000004410e8	mov	x0, x19
00000000004410ec	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJOS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000004410f0	add	x0, x0, #0x28
00000000004410f4	add	x1, sp, #0x28
00000000004410f8	bl	__ZN9CDVariantaSERKS_
00000000004410fc	add	x0, sp, #0x28
0000000000441100	bl	__ZN9CDVariantD1Ev
0000000000441104	mov	x8, #0x4049000000000000
0000000000441108	fmov	d0, x8
000000000044110c	add	x0, sp, #0x28
0000000000441110	bl	__ZN9CDVariantC1Ed
0000000000441114	mov	w8, #0x809
0000000000441118	stur	w8, [x29, #-0x18]
000000000044111c	sub	x8, x29, #0x18
0000000000441120	str	x8, [sp, #0x8]
0000000000441124	adrp	x2, 569 ; 0x67a000
0000000000441128	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000044112c	sub	x1, x29, #0x18
0000000000441130	add	x3, sp, #0x8
0000000000441134	add	x4, sp, #0x20
0000000000441138	mov	x0, x19
000000000044113c	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJOS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000441140	add	x0, x0, #0x28
0000000000441144	add	x1, sp, #0x28
0000000000441148	bl	__ZN9CDVariantaSERKS_
000000000044114c	add	x0, sp, #0x28
0000000000441150	bl	__ZN9CDVariantD1Ev
0000000000441154	add	x0, sp, #0x28
0000000000441158	mov	w1, #0x1
000000000044115c	bl	__ZN9CDVariantC1Eb
0000000000441160	mov	w8, #0x80d
0000000000441164	stur	w8, [x29, #-0x18]
0000000000441168	sub	x8, x29, #0x18
000000000044116c	str	x8, [sp, #0x8]
0000000000441170	adrp	x2, 569 ; 0x67a000
0000000000441174	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000441178	sub	x1, x29, #0x18
000000000044117c	add	x3, sp, #0x8
0000000000441180	add	x4, sp, #0x20
0000000000441184	mov	x0, x19
0000000000441188	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJOS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000044118c	add	x0, x0, #0x28
0000000000441190	add	x1, sp, #0x28
0000000000441194	bl	__ZN9CDVariantaSERKS_
0000000000441198	add	x0, sp, #0x28
000000000044119c	bl	__ZN9CDVariantD1Ev
00000000004411a0	adrp	x20, 649 ; 0x6ca000
00000000004411a4	add	x20, x20, #0xb18
00000000004411a8	ldr	d0, [x20]
00000000004411ac	fmov	d1, #10.00000000
00000000004411b0	fmul	d0, d0, d1
00000000004411b4	add	x0, sp, #0x28
00000000004411b8	bl	__ZN9CDVariantC1Ed
00000000004411bc	mov	w8, #0x81c
00000000004411c0	stur	w8, [x29, #-0x18]
00000000004411c4	sub	x8, x29, #0x18
00000000004411c8	str	x8, [sp, #0x8]
00000000004411cc	adrp	x2, 569 ; 0x67a000
00000000004411d0	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004411d4	sub	x1, x29, #0x18
00000000004411d8	add	x3, sp, #0x8
00000000004411dc	add	x4, sp, #0x20
00000000004411e0	mov	x0, x19
00000000004411e4	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJOS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000004411e8	add	x0, x0, #0x28
00000000004411ec	add	x1, sp, #0x28
00000000004411f0	bl	__ZN9CDVariantaSERKS_
00000000004411f4	add	x0, sp, #0x28
00000000004411f8	bl	__ZN9CDVariantD1Ev
00000000004411fc	ldr	d0, [x20]
0000000000441200	fmov	d1, #10.00000000
0000000000441204	fmul	d0, d0, d1
0000000000441208	add	x0, sp, #0x28
000000000044120c	bl	__ZN9CDVariantC1Ed
0000000000441210	mov	w8, #0x81d
0000000000441214	stur	w8, [x29, #-0x18]
0000000000441218	sub	x8, x29, #0x18
000000000044121c	str	x8, [sp, #0x8]
0000000000441220	adrp	x2, 569 ; 0x67a000
0000000000441224	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000441228	sub	x1, x29, #0x18
000000000044122c	add	x3, sp, #0x8
0000000000441230	add	x4, sp, #0x20
0000000000441234	mov	x0, x19
0000000000441238	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJOS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000044123c	add	x0, x0, #0x28
0000000000441240	add	x1, sp, #0x28
; ... (truncated 185 instructions)
```

### `DocSettings::CopyFrom(CwFile const&)`

- **符号原名**：`__ZN11DocSettings8CopyFromERK6CwFile`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：236 行

```asm
000000000043eeb8	stp	x28, x27, [sp, #-0x60]!
000000000043eebc	stp	x26, x25, [sp, #0x10]
000000000043eec0	stp	x24, x23, [sp, #0x20]
000000000043eec4	stp	x22, x21, [sp, #0x30]
000000000043eec8	stp	x20, x19, [sp, #0x40]
000000000043eecc	stp	x29, x30, [sp, #0x50]
000000000043eed0	add	x29, sp, #0x50
000000000043eed4	sub	sp, sp, #0x5a0
000000000043eed8	mov	x19, x0
000000000043eedc	adrp	x8, 572 ; 0x67a000
000000000043eee0	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000043eee4	ldr	x8, [x8]
000000000043eee8	stur	x8, [x29, #-0x58]
000000000043eeec	add	x0, sp, #0x138
000000000043eef0	bl	__ZN6CwFileC1ERKS_
000000000043eef4	add	x0, sp, #0x138
000000000043eef8	mov	w1, #0x4d44
000000000043eefc	movk	w1, #0x4348, lsl #16
000000000043ef00	bl	__ZN13FileInterface4OpenEj
000000000043ef04	bl	__ZN14OSErrException10ThrowIfErrEs
000000000043ef08	add	x0, sp, #0x138
000000000043ef0c	add	x1, sp, #0x130
000000000043ef10	bl	__ZNK13FileInterface6GetEOFEPl
000000000043ef14	bl	__ZN14OSErrException10ThrowIfErrEs
000000000043ef18	ldr	x1, [sp, #0x130]
000000000043ef1c	add	x0, sp, #0x118
000000000043ef20	mov	w2, #0x0
000000000043ef24	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006Emc
000000000043ef28	add	x0, sp, #0x138
000000000043ef2c	add	x1, sp, #0x118
000000000043ef30	bl	__ZN13FileInterface4ReadERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000043ef34	bl	__ZN14OSErrException10ThrowIfErrEs
000000000043ef38	add	x0, sp, #0x138
000000000043ef3c	bl	__ZN13FileInterface5CloseEv
000000000043ef40	mov	x0, sp
000000000043ef44	add	x1, sp, #0x118
000000000043ef48	mov	w2, #0x18
000000000043ef4c	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
000000000043ef50	sub	x8, x29, #0xe0
000000000043ef54	mov	x0, sp
000000000043ef58	bl	0x5755d8 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE5tellgEv
000000000043ef5c	mov	x20, sp
000000000043ef60	mov	x0, sp
000000000043ef64	add	x1, sp, #0x31c
000000000043ef68	mov	w2, #0x4
000000000043ef6c	bl	0x5755b4 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE4readEPcl
000000000043ef70	ldr	x8, [sp]
000000000043ef74	ldur	x8, [x8, #-0x18]
000000000043ef78	add	x0, x20, x8
000000000043ef7c	mov	w1, #0x0
000000000043ef80	bl	0x5758cc ; symbol stub for: __ZNSt3__18ios_base5clearEj
000000000043ef84	ldp	q0, q1, [x29, #-0x80]
000000000043ef88	str	q0, [sp, #0x4e0]
000000000043ef8c	str	q1, [sp, #0x4f0]
000000000043ef90	ldur	x8, [x29, #-0x60]
000000000043ef94	str	x8, [sp, #0x500]
000000000043ef98	ldp	q0, q1, [x29, #-0xc0]
000000000043ef9c	str	q0, [sp, #0x4a0]
000000000043efa0	str	q1, [sp, #0x4b0]
000000000043efa4	ldp	q1, q0, [x29, #-0xa0]
000000000043efa8	str	q0, [sp, #0x4d0]
000000000043efac	str	q1, [sp, #0x4c0]
000000000043efb0	ldp	q1, q0, [x29, #-0xe0]
000000000043efb4	str	q0, [sp, #0x490]
000000000043efb8	str	q1, [sp, #0x480]
000000000043efbc	mov	x0, sp
000000000043efc0	add	x1, sp, #0x480
000000000043efc4	bl	0x5755c0 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE5seekgENS_4fposI11__mbstate_tEE
000000000043efc8	ldr	w8, [sp, #0x31c]
000000000043efcc	mov	w9, #0x6a56
000000000043efd0	movk	w9, #0x4443, lsl #16
000000000043efd4	adrp	x22, 572 ; 0x67a000
000000000043efd8	ldr	x22, [x22, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000043efdc	adrp	x21, 572 ; 0x67a000
000000000043efe0	ldr	x21, [x21, #0x9e0] ; literal pool symbol address: __ZTTNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000043efe4	cmp	w8, w9
000000000043efe8	b.eq	0x43f0c0
000000000043efec	add	x0, sp, #0x320
000000000043eff0	mov	x1, sp
000000000043eff4	bl	0x574768 ; symbol stub for: __ZN6ChmDocC1ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
000000000043eff8	add	x0, sp, #0x320
000000000043effc	bl	0x5751dc ; symbol stub for: __ZNK6ChmDoccvP9CDXObjectEv
000000000043f000	mov	x20, x0
000000000043f004	add	x23, sp, #0x200
000000000043f008	add	x0, sp, #0x200
000000000043f00c	mov	w1, #0x3c
000000000043f010	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ej
000000000043f014	add	x8, x23, #0x10
000000000043f018	adrp	x9, 571 ; 0x67a000
000000000043f01c	ldr	x9, [x9, #0xa00] ; literal pool symbol address: __ZTV10CDXostream
000000000043f020	add	x9, x9, #0x10
000000000043f024	stp	x9, x8, [sp, #0x1f0]
000000000043f028	add	x0, sp, #0x1f0
000000000043f02c	bl	__ZN11CDXDataSink13PutFileHeaderEv
000000000043f030	add	x1, sp, #0x1f0
000000000043f034	mov	x0, x20
000000000043f038	bl	0x575290 ; symbol stub for: __ZNK9CDXObject7WriteToER11CDXDataSink
000000000043f03c	add	x0, sp, #0x200
000000000043f040	mov	x1, x19
000000000043f044	bl	__Z22ReadDocSettingsFromCDXPNSt3__113basic_istreamIcNS_11char_traitsIcEEEER11DocSettings
000000000043f048	bl	__ZN14OSErrException10ThrowIfErrEs
000000000043f04c	ldr	x23, [x21]
000000000043f050	str	x23, [sp, #0x200]
000000000043f054	ldur	x8, [x23, #-0x18]
000000000043f058	add	x26, sp, #0x200
000000000043f05c	ldp	x25, x24, [x21, #0x40]
000000000043f060	str	x25, [x26, x8]
000000000043f064	add	x19, x26, #0x18
000000000043f068	add	x8, x22, #0x10
000000000043f06c	str	x24, [sp, #0x210]
000000000043f070	str	x8, [sp, #0x218]
000000000043f074	ldrsb	w8, [sp, #0x26f]
000000000043f078	tbz	w8, #0x1f, 0x43f084
000000000043f07c	ldr	x0, [sp, #0x258]
000000000043f080	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000043f084	mov	x0, x19
000000000043f088	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
000000000043f08c	add	x1, x21, #0x8
000000000043f090	add	x0, sp, #0x200
000000000043f094	bl	0x575710 ; symbol stub for: __ZNSt3__114basic_iostreamIcNS_11char_traitsIcEEED2Ev
000000000043f098	add	x0, x26, #0x80
000000000043f09c	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000043f0a0	cbz	x20, 0x43f0b4
000000000043f0a4	ldr	x8, [x20]
000000000043f0a8	ldr	x8, [x8, #0x48]
000000000043f0ac	mov	x0, x20
000000000043f0b0	blr	x8
000000000043f0b4	add	x0, sp, #0x320
000000000043f0b8	bl	__ZN6ChmDocD2Ev
000000000043f0bc	b	0x43f0d8
000000000043f0c0	mov	x0, sp
000000000043f0c4	mov	x1, x19
000000000043f0c8	bl	__Z22ReadDocSettingsFromCDXPNSt3__113basic_istreamIcNS_11char_traitsIcEEEER11DocSettings
000000000043f0cc	bl	__ZN14OSErrException10ThrowIfErrEs
000000000043f0d0	ldr	x23, [x21]
000000000043f0d4	ldp	x25, x24, [x21, #0x40]
000000000043f0d8	str	x23, [sp]
000000000043f0dc	ldur	x8, [x23, #-0x18]
000000000043f0e0	mov	x20, sp
000000000043f0e4	str	x25, [x20, x8]
000000000043f0e8	add	x19, x20, #0x18
000000000043f0ec	add	x8, x22, #0x10
000000000043f0f0	stp	x24, x8, [sp, #0x10]
000000000043f0f4	ldrsb	w8, [sp, #0x6f]
000000000043f0f8	tbz	w8, #0x1f, 0x43f104
000000000043f0fc	ldr	x0, [sp, #0x58]
000000000043f100	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000043f104	mov	x0, x19
000000000043f108	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
000000000043f10c	add	x1, x21, #0x8
000000000043f110	mov	x0, sp
000000000043f114	bl	0x575710 ; symbol stub for: __ZNSt3__114basic_iostreamIcNS_11char_traitsIcEEED2Ev
000000000043f118	add	x0, x20, #0x80
000000000043f11c	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000043f120	ldrsb	w8, [sp, #0x12f]
000000000043f124	tbz	w8, #0x1f, 0x43f130
000000000043f128	ldr	x0, [sp, #0x118]
000000000043f12c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000043f130	adrp	x8, 596 ; 0x693000
000000000043f134	add	x8, x8, #0x88
000000000043f138	add	x8, x8, #0x10
000000000043f13c	str	x8, [sp, #0x138]
000000000043f140	add	x8, sp, #0x138
000000000043f144	add	x0, x8, #0x48
000000000043f148	bl	__ZN16MacFileReferenceD1Ev
000000000043f14c	add	x0, sp, #0x138
000000000043f150	bl	__ZN13FileInterfaceD2Ev
000000000043f154	ldur	x8, [x29, #-0x58]
000000000043f158	adrp	x9, 571 ; 0x67a000
000000000043f15c	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000043f160	ldr	x9, [x9]
000000000043f164	cmp	x9, x8
000000000043f168	b.ne	0x43f18c
000000000043f16c	add	sp, sp, #0x5a0
000000000043f170	ldp	x29, x30, [sp, #0x50]
000000000043f174	ldp	x20, x19, [sp, #0x40]
000000000043f178	ldp	x22, x21, [sp, #0x30]
000000000043f17c	ldp	x24, x23, [sp, #0x20]
000000000043f180	ldp	x26, x25, [sp, #0x10]
000000000043f184	ldp	x28, x27, [sp], #0x60
000000000043f188	ret
000000000043f18c	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
000000000043f190	mov	x19, x0
000000000043f194	b	0x43f1b8
000000000043f198	mov	x19, x0
000000000043f19c	b	0x43f1cc
000000000043f1a0	b	0x43f1e8
000000000043f1a4	b	0x43f1d8
000000000043f1a8	b	0x43f1ac
000000000043f1ac	mov	x19, x0
000000000043f1b0	add	x0, sp, #0x200
000000000043f1b4	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
000000000043f1b8	cbz	x20, 0x43f1cc
000000000043f1bc	ldr	x8, [x20]
000000000043f1c0	ldr	x8, [x8, #0x48]
000000000043f1c4	mov	x0, x20
000000000043f1c8	blr	x8
000000000043f1cc	add	x0, sp, #0x320
000000000043f1d0	bl	__ZN6ChmDocD2Ev
000000000043f1d4	b	0x43f1f4
000000000043f1d8	mov	x19, x0
000000000043f1dc	b	0x43f20c
000000000043f1e0	mov	x19, x0
000000000043f1e4	b	0x43f238
000000000043f1e8	mov	x19, x0
000000000043f1ec	b	0x43f1fc
000000000043f1f0	mov	x19, x0
000000000043f1f4	mov	x0, sp
000000000043f1f8	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
000000000043f1fc	ldrsb	w8, [sp, #0x12f]
000000000043f200	tbz	w8, #0x1f, 0x43f20c
000000000043f204	ldr	x0, [sp, #0x118]
000000000043f208	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000043f20c	mov	x0, x19
000000000043f210	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
000000000043f214	add	x0, sp, #0x138
000000000043f218	bl	__ZNK13FileInterface6IsOpenEv
000000000043f21c	cbz	w0, 0x43f228
000000000043f220	add	x0, sp, #0x138
000000000043f224	bl	__ZN13FileInterface5CloseEv
000000000043f228	bl	0x575a4c ; symbol stub for: ___cxa_rethrow
000000000043f22c	brk	#0x1
000000000043f230	mov	x19, x0
000000000043f234	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000043f238	adrp	x8, 596 ; 0x693000
000000000043f23c	add	x8, x8, #0x88
000000000043f240	add	x8, x8, #0x10
000000000043f244	str	x8, [sp, #0x138]
000000000043f248	add	x8, sp, #0x138
000000000043f24c	add	x0, x8, #0x48
000000000043f250	bl	__ZN16MacFileReferenceD1Ev
000000000043f254	add	x0, sp, #0x138
000000000043f258	bl	__ZN13FileInterfaceD2Ev
000000000043f25c	mov	x0, x19
000000000043f260	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
000000000043f264	bl	___clang_call_terminate
```

### `DocSettings::DocSettings(DocSettings const&)`

- **符号原名**：`__ZN11DocSettingsC2ERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：49 行

```asm
00000000000bb52c	stp	x22, x21, [sp, #-0x30]!
00000000000bb530	stp	x20, x19, [sp, #0x10]
00000000000bb534	stp	x29, x30, [sp, #0x20]
00000000000bb538	add	x29, sp, #0x20
00000000000bb53c	mov	x20, x1
00000000000bb540	mov	x19, x0
00000000000bb544	ldp	x9, x8, [x1]
00000000000bb548	stp	x9, x8, [x0]
00000000000bb54c	cbz	x8, 0xbb55c
00000000000bb550	add	x8, x8, #0x8
00000000000bb554	mov	w9, #0x1
00000000000bb558	ldadd	x9, x8, [x8]
00000000000bb55c	ldr	q0, [x20, #0x10]
00000000000bb560	str	q0, [x19, #0x10]
00000000000bb564	ldr	q0, [x20, #0x20]
00000000000bb568	str	q0, [x19, #0x20]
00000000000bb56c	add	x21, x19, #0x30
00000000000bb570	add	x1, x20, #0x30
00000000000bb574	mov	x0, x21
00000000000bb578	bl	__ZNSt3__13mapI10CDXDatumID9CDVariantNS_4lessIS1_EENS_9allocatorINS_4pairIKS1_S2_EEEEEC2B8ue170006ERKSA_
00000000000bb57c	mov	x0, x19
00000000000bb580	str	xzr, [x0, #0x48]!
00000000000bb584	stp	xzr, xzr, [x0, #0x8]
00000000000bb588	ldp	x1, x2, [x20, #0x48]
00000000000bb58c	sub	x8, x2, x1
00000000000bb590	asr	x8, x8, #3
00000000000bb594	mov	x9, #0x6db7
00000000000bb598	movk	x9, #0xb6db, lsl #16
00000000000bb59c	movk	x9, #0xdb6d, lsl #32
00000000000bb5a0	movk	x9, #0x6db6, lsl #48
00000000000bb5a4	mul	x3, x8, x9
00000000000bb5a8	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
00000000000bb5ac	ldrh	w8, [x20, #0x60]
00000000000bb5b0	strh	w8, [x19, #0x60]
00000000000bb5b4	mov	x0, x19
00000000000bb5b8	ldp	x29, x30, [sp, #0x20]
00000000000bb5bc	ldp	x20, x19, [sp, #0x10]
00000000000bb5c0	ldp	x22, x21, [sp], #0x30
00000000000bb5c4	ret
00000000000bb5c8	mov	x20, x0
00000000000bb5cc	ldr	x1, [x19, #0x38]
00000000000bb5d0	mov	x0, x21
00000000000bb5d4	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000000bb5d8	b	0xbb5e0
00000000000bb5dc	mov	x20, x0
00000000000bb5e0	mov	x0, x19
00000000000bb5e4	bl	__ZNSt3__110shared_ptrI10CwPrintMacED2B8ue170006Ev
00000000000bb5e8	mov	x0, x20
00000000000bb5ec	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocSettings::DocSettings(DocumentMac const&)`

- **符号原名**：`__ZN11DocSettingsC2ERK11DocumentMac`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：41 行

```asm
000000000043ecd8	sub	sp, sp, #0x40
000000000043ecdc	stp	x22, x21, [sp, #0x10]
000000000043ece0	stp	x20, x19, [sp, #0x20]
000000000043ece4	stp	x29, x30, [sp, #0x30]
000000000043ece8	add	x29, sp, #0x30
000000000043ecec	mov	x21, x1
000000000043ecf0	mov	x19, x0
000000000043ecf4	mov	x8, x0
000000000043ecf8	str	xzr, [x8, #0x38]!
000000000043ecfc	mov	x20, x0
000000000043ed00	str	x8, [x20, #0x30]!
000000000043ed04	str	xzr, [x0, #0x40]
000000000043ed08	movi.2d	v0, #0000000000000000
000000000043ed0c	stp	q0, q0, [x0]
000000000043ed10	str	q0, [x0, #0x20]
000000000043ed14	add	x22, x0, #0x48
000000000043ed18	mov	x0, x22
000000000043ed1c	bl	__ZN26DocumentPropertyCollectionC1Ev
000000000043ed20	strh	wzr, [x19, #0x60]
000000000043ed24	mov	x0, x19
000000000043ed28	mov	x1, x21
000000000043ed2c	bl	__ZN11DocSettings8CopyFromERK11DocumentMac
000000000043ed30	mov	x0, x19
000000000043ed34	ldp	x29, x30, [sp, #0x30]
000000000043ed38	ldp	x20, x19, [sp, #0x20]
000000000043ed3c	ldp	x22, x21, [sp, #0x10]
000000000043ed40	add	sp, sp, #0x40
000000000043ed44	ret
000000000043ed48	mov	x21, x0
000000000043ed4c	str	x22, [sp, #0x8]
000000000043ed50	add	x0, sp, #0x8
000000000043ed54	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000043ed58	b	0x43ed60
000000000043ed5c	mov	x21, x0
000000000043ed60	ldr	x1, [x19, #0x38]
000000000043ed64	mov	x0, x20
000000000043ed68	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000043ed6c	mov	x0, x19
000000000043ed70	bl	__ZNSt3__110shared_ptrI10CwPrintMacED2B8ue170006Ev
000000000043ed74	mov	x0, x21
000000000043ed78	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocSettings::DocSettings(CwFile const&)`

- **符号原名**：`__ZN11DocSettingsC2ERK6CwFile`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：41 行

```asm
000000000043ee14	sub	sp, sp, #0x40
000000000043ee18	stp	x22, x21, [sp, #0x10]
000000000043ee1c	stp	x20, x19, [sp, #0x20]
000000000043ee20	stp	x29, x30, [sp, #0x30]
000000000043ee24	add	x29, sp, #0x30
000000000043ee28	mov	x21, x1
000000000043ee2c	mov	x19, x0
000000000043ee30	mov	x8, x0
000000000043ee34	str	xzr, [x8, #0x38]!
000000000043ee38	mov	x20, x0
000000000043ee3c	str	x8, [x20, #0x30]!
000000000043ee40	str	xzr, [x0, #0x40]
000000000043ee44	movi.2d	v0, #0000000000000000
000000000043ee48	stp	q0, q0, [x0]
000000000043ee4c	str	q0, [x0, #0x20]
000000000043ee50	add	x22, x0, #0x48
000000000043ee54	mov	x0, x22
000000000043ee58	bl	__ZN26DocumentPropertyCollectionC1Ev
000000000043ee5c	strh	wzr, [x19, #0x60]
000000000043ee60	mov	x0, x19
000000000043ee64	mov	x1, x21
000000000043ee68	bl	__ZN11DocSettings8CopyFromERK6CwFile
000000000043ee6c	mov	x0, x19
000000000043ee70	ldp	x29, x30, [sp, #0x30]
000000000043ee74	ldp	x20, x19, [sp, #0x20]
000000000043ee78	ldp	x22, x21, [sp, #0x10]
000000000043ee7c	add	sp, sp, #0x40
000000000043ee80	ret
000000000043ee84	mov	x21, x0
000000000043ee88	str	x22, [sp, #0x8]
000000000043ee8c	add	x0, sp, #0x8
000000000043ee90	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000043ee94	b	0x43ee9c
000000000043ee98	mov	x21, x0
000000000043ee9c	ldr	x1, [x19, #0x38]
000000000043eea0	mov	x0, x20
000000000043eea4	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000043eea8	mov	x0, x19
000000000043eeac	bl	__ZNSt3__110shared_ptrI10CwPrintMacED2B8ue170006Ev
000000000043eeb0	mov	x0, x21
000000000043eeb4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocSettings::CopyFrom(DocumentMac const&)`

- **符号原名**：`__ZN11DocSettings8CopyFromERK11DocumentMac`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
000000000043ed7c	sub	sp, sp, #0x40
000000000043ed80	stp	x22, x21, [sp, #0x10]
000000000043ed84	stp	x20, x19, [sp, #0x20]
000000000043ed88	stp	x29, x30, [sp, #0x30]
000000000043ed8c	add	x29, sp, #0x30
000000000043ed90	mov	x19, x1
000000000043ed94	mov	x20, x0
000000000043ed98	stp	xzr, xzr, [sp]
000000000043ed9c	mov	x1, sp
000000000043eda0	bl	__ZNSt3__110shared_ptrI10CwPrintMacEaSB8ue170006EOS2_
000000000043eda4	ldr	x21, [sp, #0x8]
000000000043eda8	cbz	x21, 0x43edd4
000000000043edac	add	x8, x21, #0x8
000000000043edb0	mov	x9, #-0x1
000000000043edb4	ldaddal	x9, x8, [x8]
000000000043edb8	cbnz	x8, 0x43edd4
000000000043edbc	ldr	x8, [x21]
000000000043edc0	ldr	x8, [x8, #0x10]
000000000043edc4	mov	x0, x21
000000000043edc8	blr	x8
000000000043edcc	mov	x0, x21
000000000043edd0	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
000000000043edd4	ldur	q0, [x19, #0x18]
000000000043edd8	ldur	q1, [x19, #0x28]
000000000043eddc	stp	q0, q1, [x20, #0x10]
000000000043ede0	add	x8, x19, #0x1a8
000000000043ede4	add	x0, x20, #0x30
000000000043ede8	cmp	x0, x8
000000000043edec	b.eq	0x43edfc
000000000043edf0	ldr	x1, [x19, #0x1a8]
000000000043edf4	add	x2, x19, #0x1b0
000000000043edf8	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE14__assign_multiINS_21__tree_const_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEEEvT_SJ_
000000000043edfc	ldp	x29, x30, [sp, #0x30]
000000000043ee00	ldp	x20, x19, [sp, #0x20]
000000000043ee04	ldp	x22, x21, [sp, #0x10]
000000000043ee08	add	sp, sp, #0x40
000000000043ee0c	ret
```

### `DocSettings::DocSettings()`

- **符号原名**：`__ZN11DocSettingsC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
000000000043ec60	stp	x22, x21, [sp, #-0x30]!
000000000043ec64	stp	x20, x19, [sp, #0x10]
000000000043ec68	stp	x29, x30, [sp, #0x20]
000000000043ec6c	add	x29, sp, #0x20
000000000043ec70	mov	x19, x0
000000000043ec74	mov	x8, x0
000000000043ec78	str	xzr, [x8, #0x38]!
000000000043ec7c	mov	x20, x0
000000000043ec80	str	x8, [x20, #0x30]!
000000000043ec84	str	xzr, [x0, #0x40]
000000000043ec88	movi.2d	v0, #0000000000000000
000000000043ec8c	stp	q0, q0, [x0]
000000000043ec90	str	q0, [x0, #0x20]
000000000043ec94	add	x0, x0, #0x48
000000000043ec98	bl	__ZN26DocumentPropertyCollectionC1Ev
000000000043ec9c	strh	wzr, [x19, #0x60]
000000000043eca0	mov	x0, x19
000000000043eca4	ldp	x29, x30, [sp, #0x20]
000000000043eca8	ldp	x20, x19, [sp, #0x10]
000000000043ecac	ldp	x22, x21, [sp], #0x30
000000000043ecb0	ret
000000000043ecb4	mov	x21, x0
000000000043ecb8	ldr	x1, [x19, #0x38]
000000000043ecbc	mov	x0, x20
000000000043ecc0	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000043ecc4	mov	x0, x19
000000000043ecc8	bl	__ZNSt3__110shared_ptrI10CwPrintMacED2B8ue170006Ev
000000000043eccc	mov	x0, x21
000000000043ecd0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocSettings::SetSetting(CDXDatumID, CDVariant const&)`

- **符号原名**：`__ZN11DocSettings10SetSettingE10CDXDatumIDRK9CDVariant`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
000000000043f334	sub	sp, sp, #0x40
000000000043f338	stp	x20, x19, [sp, #0x20]
000000000043f33c	stp	x29, x30, [sp, #0x30]
000000000043f340	add	x29, sp, #0x30
000000000043f344	mov	x19, x2
000000000043f348	str	w1, [sp, #0xc]
000000000043f34c	add	x0, x0, #0x30
000000000043f350	add	x8, sp, #0xc
000000000043f354	str	x8, [sp, #0x18]
000000000043f358	adrp	x2, 571 ; 0x67a000
000000000043f35c	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000043f360	add	x1, sp, #0xc
000000000043f364	add	x3, sp, #0x18
000000000043f368	add	x4, sp, #0x10
000000000043f36c	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000043f370	add	x0, x0, #0x28
000000000043f374	mov	x1, x19
000000000043f378	bl	__ZN9CDVariantaSERKS_
000000000043f37c	ldp	x29, x30, [sp, #0x30]
000000000043f380	ldp	x20, x19, [sp, #0x20]
000000000043f384	add	sp, sp, #0x40
000000000043f388	ret
```

### `DocSettings::HasSetting(CDXDatumID) const`

- **符号原名**：`__ZNK11DocSettings10HasSettingE10CDXDatumID`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
000000000043f26c	ldr	x9, [x0, #0x38]!
000000000043f270	cbz	x9, 0x43f2a8
000000000043f274	mov	x8, x0
000000000043f278	ldr	w10, [x9, #0x20]
000000000043f27c	add	x11, x9, #0x8
000000000043f280	cmp	w10, w1
000000000043f284	csel	x10, x11, x9, lt
000000000043f288	csel	x8, x8, x9, lt
000000000043f28c	ldr	x9, [x10]
000000000043f290	cbnz	x9, 0x43f278
000000000043f294	cmp	x8, x0
000000000043f298	b.eq	0x43f2a8
000000000043f29c	ldr	w9, [x8, #0x20]
000000000043f2a0	cmp	w9, w1
000000000043f2a4	b.le	0x43f2ac
000000000043f2a8	mov	x8, x0
000000000043f2ac	cmp	x8, x0
000000000043f2b0	cset	w0, ne
000000000043f2b4	ret
```

### `DocSettings::~DocSettings()`

- **符号原名**：`__ZN11DocSettingsD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
000000000008edc8	sub	sp, sp, #0x30
000000000008edcc	stp	x20, x19, [sp, #0x10]
000000000008edd0	stp	x29, x30, [sp, #0x20]
000000000008edd4	add	x29, sp, #0x20
000000000008edd8	mov	x19, x0
000000000008eddc	add	x8, x0, #0x48
000000000008ede0	str	x8, [sp, #0x8]
000000000008ede4	add	x0, sp, #0x8
000000000008ede8	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000008edec	add	x0, x19, #0x30
000000000008edf0	ldr	x1, [x19, #0x38]
000000000008edf4	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000008edf8	mov	x0, x19
000000000008edfc	bl	__ZNSt3__110shared_ptrI10CwPrintMacED2B8ue170006Ev
000000000008ee00	ldp	x29, x30, [sp, #0x20]
000000000008ee04	ldp	x20, x19, [sp, #0x10]
000000000008ee08	add	sp, sp, #0x30
000000000008ee0c	ret
```

### `DocSettings::GetSetting(CDXDatumID) const`

- **符号原名**：`__ZNK11DocSettings10GetSettingE10CDXDatumID`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
000000000043f2b8	sub	sp, sp, #0x20
000000000043f2bc	stp	x29, x30, [sp, #0x10]
000000000043f2c0	add	x29, sp, #0x10
000000000043f2c4	stur	w1, [x29, #-0x4]
000000000043f2c8	add	x0, x0, #0x30
000000000043f2cc	sub	x1, x29, #0x4
000000000043f2d0	bl	__ZNKSt3__13mapI10CDXDatumID9CDVariantNS_4lessIS1_EENS_9allocatorINS_4pairIKS1_S2_EEEEE2atERS7_
000000000043f2d4	ldp	x29, x30, [sp, #0x10]
000000000043f2d8	add	sp, sp, #0x20
000000000043f2dc	ret
```

### `DocSettings::RemoveSetting(CDXDatumID)`

- **符号原名**：`__ZN11DocSettings13RemoveSettingE10CDXDatumID`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
000000000043f38c	sub	sp, sp, #0x20
000000000043f390	stp	x29, x30, [sp, #0x10]
000000000043f394	add	x29, sp, #0x10
000000000043f398	stur	w1, [x29, #-0x4]
000000000043f39c	add	x0, x0, #0x30
000000000043f3a0	sub	x1, x29, #0x4
000000000043f3a4	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE14__erase_uniqueIS2_EEmRKT_
000000000043f3a8	ldp	x29, x30, [sp, #0x10]
000000000043f3ac	add	sp, sp, #0x20
000000000043f3b0	ret
```

