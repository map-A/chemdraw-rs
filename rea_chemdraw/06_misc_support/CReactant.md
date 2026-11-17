# 类反汇编规范：`CReactant`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：14

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CReactant::CReactant(CDStoichiometryGrid const*, CDObject const*, int)` | 107 | Complex |
| `CReactant::CReactant(CDStoichiometryGrid const*, CDObject const*, int)` | 1 | Trivial/Inline |
| `CReactant::CReactant(CDStoichiometryGrid const*, int)` | 195 | Complex |
| `CReactant::CReactant(CDStoichiometryGrid const*, int)` | 1 | Trivial/Inline |
| `CReactant::OnPropertyChange(PropertyType const&)` | 188 | Complex |
| `CReactant::CalculateEquivalents()` | 523 | Complex |
| `CReactant::CalculateReactantMoles()` | 455 | Complex |
| `CReactant::CalculateSampleMass()` | 380 | Complex |
| `CReactant::CalculateReactantMass()` | 540 | Complex |
| `CReactant::CalculatePercentWeight()` | 231 | Complex |
| `CReactant::CalculateVolume()` | 224 | Complex |
| `CReactant::~CReactant()` | 1 | Trivial/Inline |
| `CReactant::~CReactant()` | 5 | Medium |
| `CReactant::IsReactant() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CReactant::CalculateReactantMass()`

- **符号原名**：`__ZN9CReactant21CalculateReactantMassEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：540 行

```asm
0000000000328924	sub	sp, sp, #0x110
0000000000328928	stp	d11, d10, [sp, #0xb0]
000000000032892c	stp	d9, d8, [sp, #0xc0]
0000000000328930	stp	x28, x27, [sp, #0xd0]
0000000000328934	stp	x22, x21, [sp, #0xe0]
0000000000328938	stp	x20, x19, [sp, #0xf0]
000000000032893c	stp	x29, x30, [sp, #0x100]
0000000000328940	add	x29, sp, #0x100
0000000000328944	mov	x19, x0
0000000000328948	mov	w8, #0xc
000000000032894c	stur	w8, [x29, #-0x58]
0000000000328950	add	x20, x0, #0x20
0000000000328954	sub	x21, x29, #0x58
0000000000328958	str	x21, [sp, #0x8]
000000000032895c	adrp	x2, 850 ; 0x67a000
0000000000328960	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000328964	sub	x1, x29, #0x58
0000000000328968	add	x3, sp, #0x8
000000000032896c	add	x4, sp, #0x50
0000000000328970	mov	x0, x20
0000000000328974	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000328978	ldr	x8, [x0, #0x28]
000000000032897c	add	x1, x8, #0x78
0000000000328980	add	x0, sp, #0x58
0000000000328984	bl	__ZN9CDVariantC1ERKS_
0000000000328988	add	x0, sp, #0x58
000000000032898c	bl	__ZNK9CDVariant8AsDoubleEv
0000000000328990	fmov	d8, d0
0000000000328994	add	x0, sp, #0x58
0000000000328998	bl	__ZN9CDVariantD1Ev
000000000032899c	mov	w8, #0xa
00000000003289a0	stur	w8, [x29, #-0x58]
00000000003289a4	str	x21, [sp, #0x8]
00000000003289a8	adrp	x2, 850 ; 0x67a000
00000000003289ac	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003289b0	add	x21, sp, #0x8
00000000003289b4	sub	x1, x29, #0x58
00000000003289b8	add	x3, sp, #0x8
00000000003289bc	add	x4, sp, #0x50
00000000003289c0	mov	x0, x20
00000000003289c4	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000003289c8	ldr	x8, [x0, #0x28]
00000000003289cc	add	x1, x8, #0x78
00000000003289d0	add	x0, sp, #0x58
00000000003289d4	bl	__ZN9CDVariantC1ERKS_
00000000003289d8	add	x0, sp, #0x58
00000000003289dc	bl	__ZNK9CDVariant8AsDoubleEv
00000000003289e0	fmov	d9, d0
00000000003289e4	add	x0, sp, #0x58
00000000003289e8	bl	__ZN9CDVariantD1Ev
00000000003289ec	mov	w22, #0xe
00000000003289f0	str	w22, [sp, #0x8]
00000000003289f4	str	x21, [sp, #0x58]
00000000003289f8	adrp	x2, 850 ; 0x67a000
00000000003289fc	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000328a00	sub	x21, x29, #0x58
0000000000328a04	add	x1, sp, #0x8
0000000000328a08	add	x3, sp, #0x58
0000000000328a0c	sub	x4, x29, #0x58
0000000000328a10	mov	x0, x20
0000000000328a14	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000328a18	ldr	x8, [x0, #0x28]
0000000000328a1c	ldrb	w8, [x8, #0x109]
0000000000328a20	cbz	w8, 0x328a68
0000000000328a24	stur	w22, [x29, #-0x58]
0000000000328a28	str	x21, [sp, #0x8]
0000000000328a2c	adrp	x2, 850 ; 0x67a000
0000000000328a30	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000328a34	sub	x1, x29, #0x58
0000000000328a38	add	x3, sp, #0x8
0000000000328a3c	add	x4, sp, #0x50
0000000000328a40	mov	x0, x20
0000000000328a44	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000328a48	ldr	x8, [x0, #0x28]
0000000000328a4c	add	x1, x8, #0x78
0000000000328a50	add	x0, sp, #0x58
0000000000328a54	bl	__ZN9CDVariantC1ERKS_
0000000000328a58	add	x0, sp, #0x58
0000000000328a5c	bl	__ZNK9CDVariant8AsDoubleEv
0000000000328a60	fmov	d8, d0
0000000000328a64	b	0x3290d8
0000000000328a68	mov	w8, #0xd
0000000000328a6c	stur	w8, [x29, #-0x58]
0000000000328a70	str	x21, [sp, #0x58]
0000000000328a74	adrp	x2, 850 ; 0x67a000
0000000000328a78	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000328a7c	sub	x1, x29, #0x58
0000000000328a80	add	x3, sp, #0x58
0000000000328a84	add	x4, sp, #0x8
0000000000328a88	mov	x0, x20
0000000000328a8c	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000328a90	ldr	x8, [x0, #0x28]
0000000000328a94	ldrb	w8, [x8, #0x109]
0000000000328a98	cbz	w8, 0x328b84
0000000000328a9c	mov	w8, #0x2
0000000000328aa0	str	w8, [sp, #0x50]
0000000000328aa4	add	x8, sp, #0x50
0000000000328aa8	str	x8, [sp, #0x8]
0000000000328aac	adrp	x2, 850 ; 0x67a000
0000000000328ab0	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000328ab4	add	x1, sp, #0x50
0000000000328ab8	add	x3, sp, #0x8
0000000000328abc	mov	x4, sp
0000000000328ac0	mov	x0, x20
0000000000328ac4	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000328ac8	ldr	x8, [x0, #0x28]
0000000000328acc	add	x1, x8, #0x78
0000000000328ad0	add	x0, sp, #0x58
0000000000328ad4	bl	__ZN9CDVariantC1ERKS_
0000000000328ad8	add	x0, sp, #0x58
0000000000328adc	bl	__ZNK9CDVariant8AsDoubleEv
0000000000328ae0	fmov	d10, d0
0000000000328ae4	add	x0, sp, #0x58
0000000000328ae8	bl	__ZN9CDVariantD1Ev
0000000000328aec	fcmp	d10, #0.0
0000000000328af0	b.le	0x328b84
0000000000328af4	mov	w8, #0xd
0000000000328af8	str	w8, [sp, #0x50]
0000000000328afc	add	x8, sp, #0x50
0000000000328b00	str	x8, [sp, #0x8]
0000000000328b04	adrp	x2, 850 ; 0x67a000
0000000000328b08	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000328b0c	add	x1, sp, #0x50
0000000000328b10	add	x3, sp, #0x8
0000000000328b14	sub	x4, x29, #0x58
0000000000328b18	mov	x0, x20
0000000000328b1c	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000328b20	ldr	x8, [x0, #0x28]
0000000000328b24	add	x1, x8, #0x78
0000000000328b28	add	x0, sp, #0x58
0000000000328b2c	bl	__ZN9CDVariantC1ERKS_
0000000000328b30	add	x0, sp, #0x58
0000000000328b34	bl	__ZNK9CDVariant8AsDoubleEv
0000000000328b38	fmov	d8, d0
0000000000328b3c	mov	w8, #0x2
0000000000328b40	str	w8, [sp]
0000000000328b44	mov	x8, sp
0000000000328b48	stur	x8, [x29, #-0x58]
0000000000328b4c	adrp	x2, 850 ; 0x67a000
0000000000328b50	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000328b54	mov	x1, sp
0000000000328b58	sub	x3, x29, #0x58
0000000000328b5c	sub	x4, x29, #0x60
0000000000328b60	mov	x0, x20
0000000000328b64	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000328b68	ldr	x8, [x0, #0x28]
0000000000328b6c	add	x1, x8, #0x78
0000000000328b70	add	x0, sp, #0x8
0000000000328b74	bl	__ZN9CDVariantC1ERKS_
0000000000328b78	add	x0, sp, #0x8
0000000000328b7c	bl	__ZNK9CDVariant8AsDoubleEv
0000000000328b80	b	0x3290cc
0000000000328b84	mov	w8, #0xa
0000000000328b88	stur	w8, [x29, #-0x58]
0000000000328b8c	sub	x8, x29, #0x58
0000000000328b90	str	x8, [sp, #0x58]
0000000000328b94	adrp	x2, 850 ; 0x67a000
0000000000328b98	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000328b9c	sub	x1, x29, #0x58
0000000000328ba0	add	x3, sp, #0x58
0000000000328ba4	add	x4, sp, #0x8
0000000000328ba8	mov	x0, x20
0000000000328bac	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000328bb0	ldr	x8, [x0, #0x28]
0000000000328bb4	ldrb	w8, [x8, #0x109]
0000000000328bb8	cbz	w8, 0x328cec
0000000000328bbc	mov	w8, #0x9
0000000000328bc0	str	w8, [sp, #0x50]
0000000000328bc4	add	x8, sp, #0x50
0000000000328bc8	str	x8, [sp, #0x58]
0000000000328bcc	adrp	x2, 850 ; 0x67a000
0000000000328bd0	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000328bd4	add	x1, sp, #0x50
0000000000328bd8	add	x3, sp, #0x58
0000000000328bdc	add	x4, sp, #0x8
0000000000328be0	mov	x0, x20
0000000000328be4	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000328be8	ldr	x8, [x0, #0x28]
0000000000328bec	ldrb	w8, [x8, #0x109]
0000000000328bf0	cbz	w8, 0x328cec
0000000000328bf4	mov	w8, #0x2
0000000000328bf8	str	w8, [sp]
0000000000328bfc	mov	x8, sp
0000000000328c00	str	x8, [sp, #0x8]
0000000000328c04	adrp	x2, 850 ; 0x67a000
0000000000328c08	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000328c0c	mov	x1, sp
0000000000328c10	add	x3, sp, #0x8
0000000000328c14	sub	x4, x29, #0x60
0000000000328c18	mov	x0, x20
0000000000328c1c	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000328c20	ldr	x8, [x0, #0x28]
0000000000328c24	add	x1, x8, #0x78
0000000000328c28	add	x0, sp, #0x58
0000000000328c2c	bl	__ZN9CDVariantC1ERKS_
0000000000328c30	add	x0, sp, #0x58
0000000000328c34	bl	__ZNK9CDVariant8AsDoubleEv
0000000000328c38	fmov	d10, d0
0000000000328c3c	add	x0, sp, #0x58
0000000000328c40	bl	__ZN9CDVariantD1Ev
0000000000328c44	fcmp	d10, #0.0
0000000000328c48	b.le	0x328cec
0000000000328c4c	mov	w8, #0x9
0000000000328c50	str	w8, [sp, #0x50]
0000000000328c54	add	x8, sp, #0x50
0000000000328c58	str	x8, [sp, #0x8]
0000000000328c5c	adrp	x2, 850 ; 0x67a000
0000000000328c60	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000328c64	add	x1, sp, #0x50
0000000000328c68	add	x3, sp, #0x8
0000000000328c6c	sub	x4, x29, #0x58
0000000000328c70	mov	x0, x20
0000000000328c74	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000328c78	ldr	x8, [x0, #0x28]
0000000000328c7c	add	x1, x8, #0x78
0000000000328c80	add	x0, sp, #0x58
0000000000328c84	bl	__ZN9CDVariantC1ERKS_
0000000000328c88	add	x0, sp, #0x58
0000000000328c8c	bl	__ZNK9CDVariant8AsDoubleEv
0000000000328c90	fmov	d8, d0
0000000000328c94	mov	w8, #0x2
0000000000328c98	str	w8, [sp]
0000000000328c9c	mov	x8, sp
0000000000328ca0	stur	x8, [x29, #-0x58]
0000000000328ca4	adrp	x2, 850 ; 0x67a000
0000000000328ca8	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000328cac	mov	x1, sp
0000000000328cb0	sub	x3, x29, #0x58
0000000000328cb4	sub	x4, x29, #0x60
0000000000328cb8	mov	x0, x20
0000000000328cbc	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000328cc0	ldr	x8, [x0, #0x28]
0000000000328cc4	add	x1, x8, #0x78
0000000000328cc8	add	x0, sp, #0x8
0000000000328ccc	bl	__ZN9CDVariantC1ERKS_
0000000000328cd0	add	x0, sp, #0x8
0000000000328cd4	bl	__ZNK9CDVariant8AsDoubleEv
0000000000328cd8	adrp	x8, 610 ; 0x58a000
0000000000328cdc	ldr	d1, [x8, #0xda0]
0000000000328ce0	fdiv	d1, d8, d1
0000000000328ce4	fmul	d1, d9, d1
0000000000328ce8	b	0x328f2c
0000000000328cec	mov	w8, #0x7
0000000000328cf0	str	w8, [sp, #0x8]
0000000000328cf4	add	x8, sp, #0x8
0000000000328cf8	str	x8, [sp, #0x58]
0000000000328cfc	adrp	x2, 850 ; 0x67a000
0000000000328d00	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000328d04	sub	x21, x29, #0x58
0000000000328d08	add	x1, sp, #0x8
; ... (truncated 290 instructions)
```

### `CReactant::CalculateEquivalents()`

- **符号原名**：`__ZN9CReactant20CalculateEquivalentsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：523 行

```asm
00000000003273ec	sub	sp, sp, #0x120
00000000003273f0	stp	d13, d12, [sp, #0xb0]
00000000003273f4	stp	d11, d10, [sp, #0xc0]
00000000003273f8	stp	d9, d8, [sp, #0xd0]
00000000003273fc	stp	x28, x27, [sp, #0xe0]
0000000000327400	stp	x22, x21, [sp, #0xf0]
0000000000327404	stp	x20, x19, [sp, #0x100]
0000000000327408	stp	x29, x30, [sp, #0x110]
000000000032740c	add	x29, sp, #0x110
0000000000327410	mov	x19, x0
0000000000327414	mov	w8, #0x5
0000000000327418	str	w8, [sp, #0x58]
000000000032741c	add	x20, x0, #0x20
0000000000327420	add	x21, sp, #0x58
0000000000327424	str	x21, [sp, #0x8]
0000000000327428	adrp	x2, 851 ; 0x67a000
000000000032742c	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000327430	add	x1, sp, #0x58
0000000000327434	add	x3, sp, #0x8
0000000000327438	add	x4, sp, #0x50
000000000032743c	mov	x0, x20
0000000000327440	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000327444	ldr	x8, [x0, #0x28]
0000000000327448	add	x1, x8, #0x78
000000000032744c	add	x0, sp, #0x60
0000000000327450	bl	__ZN9CDVariantC1ERKS_
0000000000327454	add	x0, sp, #0x60
0000000000327458	bl	__ZNK9CDVariant8AsDoubleEv
000000000032745c	fmov	d8, d0
0000000000327460	add	x0, sp, #0x60
0000000000327464	bl	__ZN9CDVariantD1Ev
0000000000327468	mov	w8, #0xc
000000000032746c	str	w8, [sp, #0x58]
0000000000327470	str	x21, [sp, #0x8]
0000000000327474	adrp	x2, 851 ; 0x67a000
0000000000327478	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032747c	add	x1, sp, #0x58
0000000000327480	add	x3, sp, #0x8
0000000000327484	add	x4, sp, #0x50
0000000000327488	mov	x0, x20
000000000032748c	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000327490	ldr	x8, [x0, #0x28]
0000000000327494	add	x1, x8, #0x78
0000000000327498	add	x0, sp, #0x60
000000000032749c	bl	__ZN9CDVariantC1ERKS_
00000000003274a0	add	x0, sp, #0x60
00000000003274a4	bl	__ZNK9CDVariant8AsDoubleEv
00000000003274a8	fmov	d9, d0
00000000003274ac	add	x0, sp, #0x60
00000000003274b0	bl	__ZN9CDVariantD1Ev
00000000003274b4	mov	w8, #0x8
00000000003274b8	str	w8, [sp, #0x58]
00000000003274bc	add	x21, sp, #0x58
00000000003274c0	str	x21, [sp, #0x8]
00000000003274c4	adrp	x2, 851 ; 0x67a000
00000000003274c8	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003274cc	add	x1, sp, #0x58
00000000003274d0	add	x3, sp, #0x8
00000000003274d4	add	x4, sp, #0x50
00000000003274d8	mov	x0, x20
00000000003274dc	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000003274e0	ldr	x8, [x0, #0x28]
00000000003274e4	add	x1, x8, #0x78
00000000003274e8	add	x0, sp, #0x60
00000000003274ec	bl	__ZN9CDVariantC1ERKS_
00000000003274f0	add	x0, sp, #0x60
00000000003274f4	bl	__ZNK9CDVariant8AsDoubleEv
00000000003274f8	fmov	d10, d0
00000000003274fc	add	x0, sp, #0x60
0000000000327500	bl	__ZN9CDVariantD1Ev
0000000000327504	mov	w8, #0x2
0000000000327508	str	w8, [sp, #0x58]
000000000032750c	str	x21, [sp, #0x8]
0000000000327510	adrp	x2, 851 ; 0x67a000
0000000000327514	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000327518	add	x21, sp, #0x8
000000000032751c	add	x1, sp, #0x58
0000000000327520	add	x3, sp, #0x8
0000000000327524	add	x4, sp, #0x50
0000000000327528	mov	x0, x20
000000000032752c	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000327530	ldr	x8, [x0, #0x28]
0000000000327534	add	x1, x8, #0x78
0000000000327538	add	x0, sp, #0x60
000000000032753c	bl	__ZN9CDVariantC1ERKS_
0000000000327540	add	x0, sp, #0x60
0000000000327544	bl	__ZNK9CDVariant8AsDoubleEv
0000000000327548	fmov	d11, d0
000000000032754c	add	x0, sp, #0x60
0000000000327550	bl	__ZN9CDVariantD1Ev
0000000000327554	mov	w22, #0x6
0000000000327558	str	w22, [sp, #0x8]
000000000032755c	str	x21, [sp, #0x60]
0000000000327560	adrp	x2, 851 ; 0x67a000
0000000000327564	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000327568	add	x21, sp, #0x58
000000000032756c	add	x1, sp, #0x8
0000000000327570	add	x3, sp, #0x60
0000000000327574	add	x4, sp, #0x58
0000000000327578	mov	x0, x20
000000000032757c	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000327580	ldr	x8, [x0, #0x28]
0000000000327584	ldrb	w8, [x8, #0x109]
0000000000327588	cbz	w8, 0x327610
000000000032758c	str	w22, [sp, #0x58]
0000000000327590	str	x21, [sp, #0x8]
0000000000327594	adrp	x2, 851 ; 0x67a000
0000000000327598	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032759c	add	x1, sp, #0x58
00000000003275a0	add	x3, sp, #0x8
00000000003275a4	add	x4, sp, #0x50
00000000003275a8	mov	x0, x20
00000000003275ac	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000003275b0	ldr	x8, [x0, #0x28]
00000000003275b4	add	x1, x8, #0x78
00000000003275b8	add	x0, sp, #0x60
00000000003275bc	bl	__ZN9CDVariantC1ERKS_
00000000003275c0	add	x0, sp, #0x60
00000000003275c4	bl	__ZNK9CDVariant8AsDoubleEv
00000000003275c8	fmov	d12, d0
00000000003275cc	add	x0, sp, #0x60
00000000003275d0	bl	__ZN9CDVariantD1Ev
00000000003275d4	mov	w8, #0x6
00000000003275d8	str	w8, [sp, #0x60]
00000000003275dc	add	x1, sp, #0x60
00000000003275e0	mov	x0, x19
00000000003275e4	fmov	d0, d12
00000000003275e8	bl	__ZN18CReactionComponent16SetPropertyValueERK12PropertyTyped
00000000003275ec	ldp	x29, x30, [sp, #0x110]
00000000003275f0	ldp	x20, x19, [sp, #0x100]
00000000003275f4	ldp	x22, x21, [sp, #0xf0]
00000000003275f8	ldp	x28, x27, [sp, #0xe0]
00000000003275fc	ldp	d9, d8, [sp, #0xd0]
0000000000327600	ldp	d11, d10, [sp, #0xc0]
0000000000327604	ldp	d13, d12, [sp, #0xb0]
0000000000327608	add	sp, sp, #0x120
000000000032760c	ret
0000000000327610	mov	w8, #0x4
0000000000327614	str	w8, [sp, #0x58]
0000000000327618	str	x21, [sp, #0x8]
000000000032761c	adrp	x2, 851 ; 0x67a000
0000000000327620	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000327624	add	x1, sp, #0x58
0000000000327628	add	x3, sp, #0x8
000000000032762c	add	x4, sp, #0x50
0000000000327630	mov	x0, x20
0000000000327634	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000327638	ldr	x8, [x0, #0x28]
000000000032763c	add	x1, x8, #0x78
0000000000327640	add	x0, sp, #0x60
0000000000327644	bl	__ZN9CDVariantC1ERKS_
0000000000327648	add	x0, sp, #0x60
000000000032764c	bl	__ZNK9CDVariant6AsBoolEv
0000000000327650	mov	x21, x0
0000000000327654	add	x0, sp, #0x60
0000000000327658	bl	__ZN9CDVariantD1Ev
000000000032765c	fmov	d12, #1.00000000
0000000000327660	tbnz	w21, #0x0, 0x3275d4
0000000000327664	fcmp	d8, #0.0
0000000000327668	b.ls	0x3275d4
000000000032766c	mov	w8, #0xd
0000000000327670	str	w8, [sp, #0x8]
0000000000327674	add	x21, sp, #0x8
0000000000327678	str	x21, [sp, #0x60]
000000000032767c	adrp	x2, 851 ; 0x67a000
0000000000327680	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000327684	add	x1, sp, #0x8
0000000000327688	add	x3, sp, #0x60
000000000032768c	add	x4, sp, #0x58
0000000000327690	mov	x0, x20
0000000000327694	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000327698	ldr	x8, [x0, #0x28]
000000000032769c	ldrb	w8, [x8, #0x109]
00000000003276a0	cbz	w8, 0x3276f4
00000000003276a4	fcmp	d8, #0.0
00000000003276a8	b.le	0x3276f4
00000000003276ac	mov	w8, #0xd
00000000003276b0	str	w8, [sp, #0x58]
00000000003276b4	add	x8, sp, #0x58
00000000003276b8	str	x8, [sp, #0x8]
00000000003276bc	adrp	x2, 851 ; 0x67a000
00000000003276c0	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003276c4	add	x1, sp, #0x58
00000000003276c8	add	x3, sp, #0x8
00000000003276cc	add	x4, sp, #0x50
00000000003276d0	mov	x0, x20
00000000003276d4	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000003276d8	ldr	x8, [x0, #0x28]
00000000003276dc	add	x1, x8, #0x78
00000000003276e0	add	x0, sp, #0x60
00000000003276e4	bl	__ZN9CDVariantC1ERKS_
00000000003276e8	add	x0, sp, #0x60
00000000003276ec	bl	__ZNK9CDVariant8AsDoubleEv
00000000003276f0	b	0x327af8
00000000003276f4	mov	w8, #0x7
00000000003276f8	str	w8, [sp, #0x8]
00000000003276fc	str	x21, [sp, #0x60]
0000000000327700	adrp	x2, 851 ; 0x67a000
0000000000327704	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000327708	add	x21, sp, #0x58
000000000032770c	add	x1, sp, #0x8
0000000000327710	add	x3, sp, #0x60
0000000000327714	add	x4, sp, #0x58
0000000000327718	mov	x0, x20
000000000032771c	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000327720	ldr	x8, [x0, #0x28]
0000000000327724	ldrb	w8, [x8, #0x109]
0000000000327728	cbz	w8, 0x3277fc
000000000032772c	mov	w8, #0xa
0000000000327730	str	w8, [sp, #0x58]
0000000000327734	str	x21, [sp, #0x60]
0000000000327738	adrp	x2, 851 ; 0x67a000
000000000032773c	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000327740	add	x1, sp, #0x58
0000000000327744	add	x3, sp, #0x60
0000000000327748	sub	x4, x29, #0x68
000000000032774c	mov	x0, x20
0000000000327750	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000327754	ldr	x8, [x0, #0x28]
0000000000327758	ldrb	w8, [x8, #0x109]
000000000032775c	cbz	w8, 0x3277fc
0000000000327760	mov	w8, #0xc
0000000000327764	str	w8, [sp, #0x50]
0000000000327768	add	x8, sp, #0x50
000000000032776c	str	x8, [sp, #0x60]
0000000000327770	adrp	x2, 851 ; 0x67a000
0000000000327774	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000327778	add	x1, sp, #0x50
000000000032777c	add	x3, sp, #0x60
0000000000327780	sub	x4, x29, #0x68
0000000000327784	mov	x0, x20
0000000000327788	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032778c	ldr	x8, [x0, #0x28]
0000000000327790	ldrb	w8, [x8, #0x109]
0000000000327794	cbz	w8, 0x3277fc
0000000000327798	fcmp	d9, #0.0
000000000032779c	b.le	0x3277fc
00000000003277a0	mov	w8, #0x7
00000000003277a4	str	w8, [sp, #0x58]
00000000003277a8	add	x8, sp, #0x60
00000000003277ac	add	x1, sp, #0x58
00000000003277b0	mov	x0, x19
00000000003277b4	bl	__ZN18CReactionComponent16GetPropertyValueERK12PropertyType
00000000003277b8	add	x0, sp, #0x60
00000000003277bc	bl	__ZNK9CDVariant8AsDoubleEv
00000000003277c0	fmov	d10, d0
00000000003277c4	mov	w8, #0xa
00000000003277c8	str	w8, [sp, #0x50]
00000000003277cc	add	x8, sp, #0x8
00000000003277d0	add	x1, sp, #0x50
; ... (truncated 273 instructions)
```

### `CReactant::CalculateReactantMoles()`

- **符号原名**：`__ZN9CReactant22CalculateReactantMolesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：455 行

```asm
0000000000327c18	sub	sp, sp, #0x150
0000000000327c1c	stp	d11, d10, [sp, #0xf0]
0000000000327c20	stp	d9, d8, [sp, #0x100]
0000000000327c24	stp	x28, x27, [sp, #0x110]
0000000000327c28	stp	x22, x21, [sp, #0x120]
0000000000327c2c	stp	x20, x19, [sp, #0x130]
0000000000327c30	stp	x29, x30, [sp, #0x140]
0000000000327c34	add	x29, sp, #0x140
0000000000327c38	mov	x19, x0
0000000000327c3c	mov	w8, #0x2
0000000000327c40	str	w8, [sp, #0x8]
0000000000327c44	add	x20, x0, #0x20
0000000000327c48	add	x8, sp, #0x8
0000000000327c4c	str	x8, [sp, #0x58]
0000000000327c50	adrp	x2, 851 ; 0x67a000
0000000000327c54	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000327c58	add	x21, sp, #0x58
0000000000327c5c	add	x1, sp, #0x8
0000000000327c60	add	x3, sp, #0x58
0000000000327c64	add	x4, sp, #0xa0
0000000000327c68	mov	x0, x20
0000000000327c6c	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000327c70	ldr	x8, [x0, #0x28]
0000000000327c74	add	x1, x8, #0x78
0000000000327c78	sub	x0, x29, #0x98
0000000000327c7c	bl	__ZN9CDVariantC1ERKS_
0000000000327c80	sub	x0, x29, #0x98
0000000000327c84	bl	__ZNK9CDVariant8AsDoubleEv
0000000000327c88	fmov	d8, d0
0000000000327c8c	sub	x0, x29, #0x98
0000000000327c90	bl	__ZN9CDVariantD1Ev
0000000000327c94	mov	w22, #0xd
0000000000327c98	str	w22, [sp, #0x58]
0000000000327c9c	stur	x21, [x29, #-0x98]
0000000000327ca0	adrp	x2, 851 ; 0x67a000
0000000000327ca4	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000327ca8	add	x21, sp, #0x8
0000000000327cac	add	x1, sp, #0x58
0000000000327cb0	sub	x3, x29, #0x98
0000000000327cb4	add	x4, sp, #0x8
0000000000327cb8	mov	x0, x20
0000000000327cbc	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000327cc0	ldr	x8, [x0, #0x28]
0000000000327cc4	ldrb	w8, [x8, #0x109]
0000000000327cc8	cbz	w8, 0x327d10
0000000000327ccc	str	w22, [sp, #0x8]
0000000000327cd0	str	x21, [sp, #0x58]
0000000000327cd4	adrp	x2, 851 ; 0x67a000
0000000000327cd8	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000327cdc	add	x1, sp, #0x8
0000000000327ce0	add	x3, sp, #0x58
0000000000327ce4	add	x4, sp, #0xa0
0000000000327ce8	mov	x0, x20
0000000000327cec	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000327cf0	ldr	x8, [x0, #0x28]
0000000000327cf4	add	x1, x8, #0x78
0000000000327cf8	sub	x0, x29, #0x98
0000000000327cfc	bl	__ZN9CDVariantC1ERKS_
0000000000327d00	sub	x0, x29, #0x98
0000000000327d04	bl	__ZNK9CDVariant8AsDoubleEv
0000000000327d08	fmov	d8, d0
0000000000327d0c	b	0x327fbc
0000000000327d10	mov	w8, #0x9
0000000000327d14	str	w8, [sp, #0x58]
0000000000327d18	add	x8, sp, #0x58
0000000000327d1c	stur	x8, [x29, #-0x98]
0000000000327d20	adrp	x2, 851 ; 0x67a000
0000000000327d24	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000327d28	add	x21, sp, #0x8
0000000000327d2c	add	x1, sp, #0x58
0000000000327d30	sub	x3, x29, #0x98
0000000000327d34	add	x4, sp, #0x8
0000000000327d38	mov	x0, x20
0000000000327d3c	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000327d40	ldr	x8, [x0, #0x28]
0000000000327d44	ldrb	w8, [x8, #0x109]
0000000000327d48	cbz	w8, 0x327e1c
0000000000327d4c	mov	w8, #0xa
0000000000327d50	str	w8, [sp, #0x8]
0000000000327d54	stur	x21, [x29, #-0x98]
0000000000327d58	adrp	x2, 851 ; 0x67a000
0000000000327d5c	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000327d60	add	x21, sp, #0xa0
0000000000327d64	add	x1, sp, #0x8
0000000000327d68	sub	x3, x29, #0x98
0000000000327d6c	add	x4, sp, #0xa0
0000000000327d70	mov	x0, x20
0000000000327d74	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000327d78	ldr	x8, [x0, #0x28]
0000000000327d7c	ldrb	w8, [x8, #0x109]
0000000000327d80	cbz	w8, 0x327e1c
0000000000327d84	mov	w8, #0x9
0000000000327d88	str	w8, [sp, #0xa0]
0000000000327d8c	str	x21, [sp, #0x58]
0000000000327d90	adrp	x2, 851 ; 0x67a000
0000000000327d94	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000327d98	add	x1, sp, #0xa0
0000000000327d9c	add	x3, sp, #0x58
0000000000327da0	add	x4, sp, #0x8
0000000000327da4	mov	x0, x20
0000000000327da8	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000327dac	ldr	x8, [x0, #0x28]
0000000000327db0	add	x1, x8, #0x78
0000000000327db4	sub	x0, x29, #0x98
0000000000327db8	bl	__ZN9CDVariantC1ERKS_
0000000000327dbc	sub	x0, x29, #0x98
0000000000327dc0	bl	__ZNK9CDVariant8AsDoubleEv
0000000000327dc4	fmov	d8, d0
0000000000327dc8	mov	w8, #0xa
0000000000327dcc	str	w8, [sp, #0x54]
0000000000327dd0	add	x8, sp, #0x54
0000000000327dd4	str	x8, [sp, #0x8]
0000000000327dd8	adrp	x2, 851 ; 0x67a000
0000000000327ddc	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000327de0	add	x1, sp, #0x54
0000000000327de4	add	x3, sp, #0x8
0000000000327de8	mov	x4, sp
0000000000327dec	mov	x0, x20
0000000000327df0	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000327df4	ldr	x8, [x0, #0x28]
0000000000327df8	add	x1, x8, #0x78
0000000000327dfc	add	x0, sp, #0x58
0000000000327e00	bl	__ZN9CDVariantC1ERKS_
0000000000327e04	add	x0, sp, #0x58
0000000000327e08	bl	__ZNK9CDVariant8AsDoubleEv
0000000000327e0c	adrp	x8, 611 ; 0x58a000
0000000000327e10	ldr	d1, [x8, #0xda0]
0000000000327e14	fdiv	d1, d8, d1
0000000000327e18	b	0x327f24
0000000000327e1c	mov	w8, #0x7
0000000000327e20	str	w8, [sp, #0x58]
0000000000327e24	add	x8, sp, #0x58
0000000000327e28	stur	x8, [x29, #-0x98]
0000000000327e2c	adrp	x2, 851 ; 0x67a000
0000000000327e30	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000327e34	add	x21, sp, #0x8
0000000000327e38	add	x1, sp, #0x58
0000000000327e3c	sub	x3, x29, #0x98
0000000000327e40	add	x4, sp, #0x8
0000000000327e44	mov	x0, x20
0000000000327e48	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000327e4c	ldr	x8, [x0, #0x28]
0000000000327e50	ldrb	w8, [x8, #0x109]
0000000000327e54	cbz	w8, 0x327f34
0000000000327e58	mov	w8, #0x8
0000000000327e5c	str	w8, [sp, #0x8]
0000000000327e60	stur	x21, [x29, #-0x98]
0000000000327e64	adrp	x2, 851 ; 0x67a000
0000000000327e68	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000327e6c	add	x1, sp, #0x8
0000000000327e70	sub	x3, x29, #0x98
0000000000327e74	add	x4, sp, #0xa0
0000000000327e78	mov	x0, x20
0000000000327e7c	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000327e80	ldr	x8, [x0, #0x28]
0000000000327e84	ldrb	w8, [x8, #0x109]
0000000000327e88	cbz	w8, 0x327f34
0000000000327e8c	fcmp	d8, #0.0
0000000000327e90	b.le	0x327f34
0000000000327e94	mov	w8, #0x7
0000000000327e98	str	w8, [sp, #0xa0]
0000000000327e9c	add	x8, sp, #0xa0
0000000000327ea0	str	x8, [sp, #0x58]
0000000000327ea4	adrp	x2, 851 ; 0x67a000
0000000000327ea8	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000327eac	add	x1, sp, #0xa0
0000000000327eb0	add	x3, sp, #0x58
0000000000327eb4	add	x4, sp, #0x8
0000000000327eb8	mov	x0, x20
0000000000327ebc	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000327ec0	ldr	x8, [x0, #0x28]
0000000000327ec4	add	x1, x8, #0x78
0000000000327ec8	sub	x0, x29, #0x98
0000000000327ecc	bl	__ZN9CDVariantC1ERKS_
0000000000327ed0	sub	x0, x29, #0x98
0000000000327ed4	bl	__ZNK9CDVariant8AsDoubleEv
0000000000327ed8	fmov	d9, d0
0000000000327edc	mov	w8, #0x8
0000000000327ee0	str	w8, [sp, #0x54]
0000000000327ee4	add	x8, sp, #0x54
0000000000327ee8	str	x8, [sp, #0x8]
0000000000327eec	adrp	x2, 851 ; 0x67a000
0000000000327ef0	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000327ef4	add	x1, sp, #0x54
0000000000327ef8	add	x3, sp, #0x8
0000000000327efc	mov	x4, sp
0000000000327f00	mov	x0, x20
0000000000327f04	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000327f08	ldr	x8, [x0, #0x28]
0000000000327f0c	add	x1, x8, #0x78
0000000000327f10	add	x0, sp, #0x58
0000000000327f14	bl	__ZN9CDVariantC1ERKS_
0000000000327f18	add	x0, sp, #0x58
0000000000327f1c	bl	__ZNK9CDVariant8AsDoubleEv
0000000000327f20	fdiv	d1, d9, d8
0000000000327f24	fmul	d8, d1, d0
0000000000327f28	add	x0, sp, #0x58
0000000000327f2c	bl	__ZN9CDVariantD1Ev
0000000000327f30	b	0x327fbc
0000000000327f34	mov	w8, #0xe
0000000000327f38	str	w8, [sp, #0x58]
0000000000327f3c	add	x21, sp, #0x58
0000000000327f40	stur	x21, [x29, #-0x98]
0000000000327f44	adrp	x2, 851 ; 0x67a000
0000000000327f48	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000327f4c	add	x1, sp, #0x58
0000000000327f50	sub	x3, x29, #0x98
0000000000327f54	add	x4, sp, #0x8
0000000000327f58	mov	x0, x20
0000000000327f5c	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000327f60	ldr	x8, [x0, #0x28]
0000000000327f64	ldrb	w8, [x8, #0x109]
0000000000327f68	cbz	w8, 0x327ffc
0000000000327f6c	fcmp	d8, #0.0
0000000000327f70	b.le	0x327ffc
0000000000327f74	mov	w8, #0xe
0000000000327f78	str	w8, [sp, #0x8]
0000000000327f7c	add	x8, sp, #0x8
0000000000327f80	str	x8, [sp, #0x58]
0000000000327f84	adrp	x2, 851 ; 0x67a000
0000000000327f88	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000327f8c	add	x1, sp, #0x8
0000000000327f90	add	x3, sp, #0x58
0000000000327f94	add	x4, sp, #0xa0
0000000000327f98	mov	x0, x20
0000000000327f9c	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000327fa0	ldr	x8, [x0, #0x28]
0000000000327fa4	add	x1, x8, #0x78
0000000000327fa8	sub	x0, x29, #0x98
0000000000327fac	bl	__ZN9CDVariantC1ERKS_
0000000000327fb0	sub	x0, x29, #0x98
0000000000327fb4	bl	__ZNK9CDVariant8AsDoubleEv
0000000000327fb8	fdiv	d8, d0, d8
0000000000327fbc	sub	x0, x29, #0x98
0000000000327fc0	bl	__ZN9CDVariantD1Ev
0000000000327fc4	mov	w8, #0xd
0000000000327fc8	stur	w8, [x29, #-0x98]
0000000000327fcc	sub	x1, x29, #0x98
0000000000327fd0	mov	x0, x19
0000000000327fd4	fmov	d0, d8
0000000000327fd8	bl	__ZN18CReactionComponent16SetPropertyValueERK12PropertyTyped
0000000000327fdc	ldp	x29, x30, [sp, #0x140]
0000000000327fe0	ldp	x20, x19, [sp, #0x130]
0000000000327fe4	ldp	x22, x21, [sp, #0x120]
0000000000327fe8	ldp	x28, x27, [sp, #0x110]
0000000000327fec	ldp	d9, d8, [sp, #0x100]
0000000000327ff0	ldp	d11, d10, [sp, #0xf0]
0000000000327ff4	add	sp, sp, #0x150
0000000000327ff8	ret
0000000000327ffc	mov	w8, #0x7
; ... (truncated 205 instructions)
```

### `CReactant::CalculateSampleMass()`

- **符号原名**：`__ZN9CReactant19CalculateSampleMassEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：380 行

```asm
0000000000328334	sub	sp, sp, #0x110
0000000000328338	stp	d11, d10, [sp, #0xb0]
000000000032833c	stp	d9, d8, [sp, #0xc0]
0000000000328340	stp	x28, x27, [sp, #0xd0]
0000000000328344	stp	x22, x21, [sp, #0xe0]
0000000000328348	stp	x20, x19, [sp, #0xf0]
000000000032834c	stp	x29, x30, [sp, #0x100]
0000000000328350	add	x29, sp, #0x100
0000000000328354	mov	x19, x0
0000000000328358	mov	w8, #0xa
000000000032835c	stur	w8, [x29, #-0x58]
0000000000328360	add	x20, x0, #0x20
0000000000328364	sub	x21, x29, #0x58
0000000000328368	str	x21, [sp, #0x8]
000000000032836c	adrp	x2, 850 ; 0x67a000
0000000000328370	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000328374	sub	x1, x29, #0x58
0000000000328378	add	x3, sp, #0x8
000000000032837c	add	x4, sp, #0x50
0000000000328380	mov	x0, x20
0000000000328384	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000328388	ldr	x8, [x0, #0x28]
000000000032838c	add	x1, x8, #0x78
0000000000328390	add	x0, sp, #0x58
0000000000328394	bl	__ZN9CDVariantC1ERKS_
0000000000328398	add	x0, sp, #0x58
000000000032839c	bl	__ZNK9CDVariant8AsDoubleEv
00000000003283a0	fmov	d9, d0
00000000003283a4	add	x0, sp, #0x58
00000000003283a8	bl	__ZN9CDVariantD1Ev
00000000003283ac	mov	w8, #0x8
00000000003283b0	stur	w8, [x29, #-0x58]
00000000003283b4	str	x21, [sp, #0x8]
00000000003283b8	adrp	x2, 850 ; 0x67a000
00000000003283bc	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003283c0	add	x21, sp, #0x8
00000000003283c4	sub	x1, x29, #0x58
00000000003283c8	add	x3, sp, #0x8
00000000003283cc	add	x4, sp, #0x50
00000000003283d0	mov	x0, x20
00000000003283d4	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000003283d8	ldr	x8, [x0, #0x28]
00000000003283dc	add	x1, x8, #0x78
00000000003283e0	add	x0, sp, #0x58
00000000003283e4	bl	__ZN9CDVariantC1ERKS_
00000000003283e8	add	x0, sp, #0x58
00000000003283ec	bl	__ZNK9CDVariant8AsDoubleEv
00000000003283f0	fmov	d8, d0
00000000003283f4	add	x0, sp, #0x58
00000000003283f8	bl	__ZN9CDVariantD1Ev
00000000003283fc	mov	w22, #0x7
0000000000328400	str	w22, [sp, #0x8]
0000000000328404	str	x21, [sp, #0x58]
0000000000328408	adrp	x2, 850 ; 0x67a000
000000000032840c	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000328410	sub	x21, x29, #0x58
0000000000328414	add	x1, sp, #0x8
0000000000328418	add	x3, sp, #0x58
000000000032841c	sub	x4, x29, #0x58
0000000000328420	mov	x0, x20
0000000000328424	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000328428	ldr	x8, [x0, #0x28]
000000000032842c	ldrb	w8, [x8, #0x109]
0000000000328430	cbz	w8, 0x328478
0000000000328434	stur	w22, [x29, #-0x58]
0000000000328438	str	x21, [sp, #0x8]
000000000032843c	adrp	x2, 850 ; 0x67a000
0000000000328440	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000328444	sub	x1, x29, #0x58
0000000000328448	add	x3, sp, #0x8
000000000032844c	add	x4, sp, #0x50
0000000000328450	mov	x0, x20
0000000000328454	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000328458	ldr	x8, [x0, #0x28]
000000000032845c	add	x1, x8, #0x78
0000000000328460	add	x0, sp, #0x58
0000000000328464	bl	__ZN9CDVariantC1ERKS_
0000000000328468	add	x0, sp, #0x58
000000000032846c	bl	__ZNK9CDVariant8AsDoubleEv
0000000000328470	fmov	d9, d0
0000000000328474	b	0x328890
0000000000328478	mov	w8, #0x9
000000000032847c	str	w8, [sp, #0x8]
0000000000328480	add	x8, sp, #0x8
0000000000328484	str	x8, [sp, #0x58]
0000000000328488	adrp	x2, 850 ; 0x67a000
000000000032848c	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000328490	sub	x22, x29, #0x58
0000000000328494	add	x1, sp, #0x8
0000000000328498	add	x3, sp, #0x58
000000000032849c	sub	x4, x29, #0x58
00000000003284a0	mov	x0, x20
00000000003284a4	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000003284a8	ldr	x8, [x0, #0x28]
00000000003284ac	ldrb	w8, [x8, #0x109]
00000000003284b0	cbz	w8, 0x328578
00000000003284b4	mov	w21, #0xc
00000000003284b8	stur	w21, [x29, #-0x58]
00000000003284bc	str	x22, [sp, #0x58]
00000000003284c0	adrp	x2, 850 ; 0x67a000
00000000003284c4	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003284c8	add	x22, sp, #0x50
00000000003284cc	sub	x1, x29, #0x58
00000000003284d0	add	x3, sp, #0x58
00000000003284d4	add	x4, sp, #0x50
00000000003284d8	mov	x0, x20
00000000003284dc	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000003284e0	ldr	x8, [x0, #0x28]
00000000003284e4	ldrb	w8, [x8, #0x109]
00000000003284e8	cbz	w8, 0x328578
00000000003284ec	str	w21, [sp, #0x50]
00000000003284f0	str	x22, [sp, #0x8]
00000000003284f4	adrp	x2, 850 ; 0x67a000
00000000003284f8	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003284fc	add	x1, sp, #0x50
0000000000328500	add	x3, sp, #0x8
0000000000328504	sub	x4, x29, #0x58
0000000000328508	mov	x0, x20
000000000032850c	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000328510	ldr	x8, [x0, #0x28]
0000000000328514	add	x1, x8, #0x78
0000000000328518	add	x0, sp, #0x58
000000000032851c	bl	__ZN9CDVariantC1ERKS_
0000000000328520	add	x0, sp, #0x58
0000000000328524	bl	__ZNK9CDVariant8AsDoubleEv
0000000000328528	fmov	d8, d0
000000000032852c	mov	w8, #0x9
0000000000328530	str	w8, [sp]
0000000000328534	mov	x8, sp
0000000000328538	stur	x8, [x29, #-0x58]
000000000032853c	adrp	x2, 850 ; 0x67a000
0000000000328540	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000328544	mov	x1, sp
0000000000328548	sub	x3, x29, #0x58
000000000032854c	sub	x4, x29, #0x60
0000000000328550	mov	x0, x20
0000000000328554	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000328558	ldr	x8, [x0, #0x28]
000000000032855c	add	x1, x8, #0x78
0000000000328560	add	x0, sp, #0x8
0000000000328564	bl	__ZN9CDVariantC1ERKS_
0000000000328568	add	x0, sp, #0x8
000000000032856c	bl	__ZNK9CDVariant8AsDoubleEv
0000000000328570	fmul	d9, d8, d0
0000000000328574	b	0x328888
0000000000328578	mov	w8, #0xd
000000000032857c	str	w8, [sp, #0x8]
0000000000328580	add	x8, sp, #0x8
0000000000328584	str	x8, [sp, #0x58]
0000000000328588	adrp	x2, 850 ; 0x67a000
000000000032858c	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000328590	sub	x21, x29, #0x58
0000000000328594	add	x1, sp, #0x8
0000000000328598	add	x3, sp, #0x58
000000000032859c	sub	x4, x29, #0x58
00000000003285a0	mov	x0, x20
00000000003285a4	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000003285a8	ldr	x8, [x0, #0x28]
00000000003285ac	ldrb	w8, [x8, #0x109]
00000000003285b0	cbz	w8, 0x3286cc
00000000003285b4	mov	w8, #0xa
00000000003285b8	stur	w8, [x29, #-0x58]
00000000003285bc	str	x21, [sp, #0x58]
00000000003285c0	adrp	x2, 850 ; 0x67a000
00000000003285c4	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003285c8	sub	x1, x29, #0x58
00000000003285cc	add	x3, sp, #0x58
00000000003285d0	mov	x4, sp
00000000003285d4	mov	x0, x20
00000000003285d8	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000003285dc	ldr	x8, [x0, #0x28]
00000000003285e0	ldrb	w8, [x8, #0x109]
00000000003285e4	cbz	w8, 0x3286cc
00000000003285e8	mov	w8, #0xc
00000000003285ec	str	w8, [sp, #0x50]
00000000003285f0	add	x8, sp, #0x50
00000000003285f4	str	x8, [sp, #0x58]
00000000003285f8	adrp	x2, 850 ; 0x67a000
00000000003285fc	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000328600	add	x1, sp, #0x50
0000000000328604	add	x3, sp, #0x58
0000000000328608	mov	x4, sp
000000000032860c	mov	x0, x20
0000000000328610	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000328614	ldr	x8, [x0, #0x28]
0000000000328618	ldrb	w8, [x8, #0x109]
000000000032861c	cbz	w8, 0x3286cc
0000000000328620	fcmp	d9, #0.0
0000000000328624	b.le	0x3286cc
0000000000328628	mov	w8, #0xd
000000000032862c	str	w8, [sp, #0x50]
0000000000328630	add	x8, sp, #0x50
0000000000328634	str	x8, [sp, #0x8]
0000000000328638	adrp	x2, 850 ; 0x67a000
000000000032863c	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000328640	add	x1, sp, #0x50
0000000000328644	add	x3, sp, #0x8
0000000000328648	sub	x4, x29, #0x58
000000000032864c	mov	x0, x20
0000000000328650	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000328654	ldr	x8, [x0, #0x28]
0000000000328658	add	x1, x8, #0x78
000000000032865c	add	x0, sp, #0x58
0000000000328660	bl	__ZN9CDVariantC1ERKS_
0000000000328664	add	x0, sp, #0x58
0000000000328668	bl	__ZNK9CDVariant8AsDoubleEv
000000000032866c	fmov	d8, d0
0000000000328670	mov	w8, #0xc
0000000000328674	str	w8, [sp]
0000000000328678	mov	x8, sp
000000000032867c	stur	x8, [x29, #-0x58]
0000000000328680	adrp	x2, 850 ; 0x67a000
0000000000328684	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000328688	mov	x1, sp
000000000032868c	sub	x3, x29, #0x58
0000000000328690	sub	x4, x29, #0x60
0000000000328694	mov	x0, x20
0000000000328698	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032869c	ldr	x8, [x0, #0x28]
00000000003286a0	add	x1, x8, #0x78
00000000003286a4	add	x0, sp, #0x8
00000000003286a8	bl	__ZN9CDVariantC1ERKS_
00000000003286ac	add	x0, sp, #0x8
00000000003286b0	bl	__ZNK9CDVariant8AsDoubleEv
00000000003286b4	fdiv	d1, d8, d9
00000000003286b8	adrp	x8, 610 ; 0x58a000
00000000003286bc	ldr	d2, [x8, #0xda0]
00000000003286c0	fmul	d0, d0, d2
00000000003286c4	fmul	d9, d1, d0
00000000003286c8	b	0x328888
00000000003286cc	mov	w8, #0xe
00000000003286d0	str	w8, [sp, #0x8]
00000000003286d4	add	x8, sp, #0x8
00000000003286d8	str	x8, [sp, #0x58]
00000000003286dc	adrp	x2, 850 ; 0x67a000
00000000003286e0	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003286e4	sub	x21, x29, #0x58
00000000003286e8	add	x1, sp, #0x8
00000000003286ec	add	x3, sp, #0x58
00000000003286f0	sub	x4, x29, #0x58
00000000003286f4	mov	x0, x20
00000000003286f8	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000003286fc	ldr	x8, [x0, #0x28]
0000000000328700	ldrb	w8, [x8, #0x109]
0000000000328704	cbz	w8, 0x328790
0000000000328708	mov	w8, #0xa
000000000032870c	stur	w8, [x29, #-0x58]
0000000000328710	str	x21, [sp, #0x58]
0000000000328714	adrp	x2, 850 ; 0x67a000
0000000000328718	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
; ... (truncated 130 instructions)
```

### `CReactant::CalculatePercentWeight()`

- **符号原名**：`__ZN9CReactant22CalculatePercentWeightEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：231 行

```asm
0000000000329194	sub	sp, sp, #0xb0
0000000000329198	stp	d11, d10, [sp, #0x60]
000000000032919c	stp	d9, d8, [sp, #0x70]
00000000003291a0	stp	x22, x21, [sp, #0x80]
00000000003291a4	stp	x20, x19, [sp, #0x90]
00000000003291a8	stp	x29, x30, [sp, #0xa0]
00000000003291ac	add	x29, sp, #0xa0
00000000003291b0	mov	x19, x0
00000000003291b4	mov	w8, #0x7
00000000003291b8	str	w8, [sp]
00000000003291bc	add	x20, x0, #0x20
00000000003291c0	mov	x21, sp
00000000003291c4	stur	x21, [x29, #-0x48]
00000000003291c8	adrp	x2, 849 ; 0x67a000
00000000003291cc	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003291d0	mov	x1, sp
00000000003291d4	sub	x3, x29, #0x48
00000000003291d8	add	x4, sp, #0x50
00000000003291dc	mov	x0, x20
00000000003291e0	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000003291e4	ldr	x8, [x0, #0x28]
00000000003291e8	add	x1, x8, #0x78
00000000003291ec	add	x0, sp, #0x8
00000000003291f0	bl	__ZN9CDVariantC1ERKS_
00000000003291f4	add	x0, sp, #0x8
00000000003291f8	bl	__ZNK9CDVariant8AsDoubleEv
00000000003291fc	fmov	d9, d0
0000000000329200	add	x0, sp, #0x8
0000000000329204	bl	__ZN9CDVariantD1Ev
0000000000329208	mov	w8, #0xc
000000000032920c	str	w8, [sp]
0000000000329210	stur	x21, [x29, #-0x48]
0000000000329214	adrp	x2, 849 ; 0x67a000
0000000000329218	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032921c	mov	x1, sp
0000000000329220	sub	x3, x29, #0x48
0000000000329224	add	x4, sp, #0x50
0000000000329228	mov	x0, x20
000000000032922c	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000329230	ldr	x8, [x0, #0x28]
0000000000329234	add	x1, x8, #0x78
0000000000329238	add	x0, sp, #0x8
000000000032923c	bl	__ZN9CDVariantC1ERKS_
0000000000329240	add	x0, sp, #0x8
0000000000329244	bl	__ZNK9CDVariant8AsDoubleEv
0000000000329248	fmov	d8, d0
000000000032924c	add	x0, sp, #0x8
0000000000329250	bl	__ZN9CDVariantD1Ev
0000000000329254	mov	w8, #0xa
0000000000329258	str	w8, [sp]
000000000032925c	mov	x8, sp
0000000000329260	stur	x8, [x29, #-0x48]
0000000000329264	adrp	x2, 849 ; 0x67a000
0000000000329268	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032926c	sub	x21, x29, #0x48
0000000000329270	mov	x1, sp
0000000000329274	sub	x3, x29, #0x48
0000000000329278	add	x4, sp, #0x50
000000000032927c	mov	x0, x20
0000000000329280	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000329284	ldr	x8, [x0, #0x28]
0000000000329288	add	x1, x8, #0x78
000000000032928c	add	x0, sp, #0x8
0000000000329290	bl	__ZN9CDVariantC1ERKS_
0000000000329294	add	x0, sp, #0x8
0000000000329298	bl	__ZNK9CDVariant8AsDoubleEv
000000000032929c	fmov	d10, d0
00000000003292a0	add	x0, sp, #0x8
00000000003292a4	bl	__ZN9CDVariantD1Ev
00000000003292a8	mov	w22, #0x8
00000000003292ac	stur	w22, [x29, #-0x48]
00000000003292b0	str	x21, [sp, #0x8]
00000000003292b4	adrp	x2, 849 ; 0x67a000
00000000003292b8	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003292bc	mov	x21, sp
00000000003292c0	sub	x1, x29, #0x48
00000000003292c4	add	x3, sp, #0x8
00000000003292c8	mov	x4, sp
00000000003292cc	mov	x0, x20
00000000003292d0	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000003292d4	ldr	x8, [x0, #0x28]
00000000003292d8	ldrb	w8, [x8, #0x109]
00000000003292dc	cbz	w8, 0x32932c
00000000003292e0	str	w22, [sp]
00000000003292e4	stur	x21, [x29, #-0x48]
00000000003292e8	adrp	x2, 849 ; 0x67a000
00000000003292ec	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003292f0	mov	x1, sp
00000000003292f4	sub	x3, x29, #0x48
00000000003292f8	add	x4, sp, #0x50
00000000003292fc	mov	x0, x20
0000000000329300	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000329304	ldr	x8, [x0, #0x28]
0000000000329308	add	x1, x8, #0x78
000000000032930c	add	x0, sp, #0x8
0000000000329310	bl	__ZN9CDVariantC1ERKS_
0000000000329314	add	x0, sp, #0x8
0000000000329318	bl	__ZNK9CDVariant8AsDoubleEv
000000000032931c	fmov	d9, d0
0000000000329320	add	x0, sp, #0x8
0000000000329324	bl	__ZN9CDVariantD1Ev
0000000000329328	b	0x3294d4
000000000032932c	mov	w8, #0x7
0000000000329330	stur	w8, [x29, #-0x48]
0000000000329334	sub	x8, x29, #0x48
0000000000329338	str	x8, [sp, #0x8]
000000000032933c	adrp	x2, 849 ; 0x67a000
0000000000329340	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000329344	mov	x21, sp
0000000000329348	sub	x1, x29, #0x48
000000000032934c	add	x3, sp, #0x8
0000000000329350	mov	x4, sp
0000000000329354	mov	x0, x20
0000000000329358	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032935c	ldr	x8, [x0, #0x28]
0000000000329360	ldrb	w8, [x8, #0x109]
0000000000329364	cbz	w8, 0x3293f0
0000000000329368	mov	w8, #0xe
000000000032936c	str	w8, [sp]
0000000000329370	str	x21, [sp, #0x8]
0000000000329374	adrp	x2, 849 ; 0x67a000
0000000000329378	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032937c	mov	x1, sp
0000000000329380	add	x3, sp, #0x8
0000000000329384	add	x4, sp, #0x50
0000000000329388	mov	x0, x20
000000000032938c	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000329390	ldr	x8, [x0, #0x28]
0000000000329394	ldrb	w8, [x8, #0x109]
0000000000329398	cbz	w8, 0x3293f0
000000000032939c	fcmp	d9, #0.0
00000000003293a0	b.le	0x3293f0
00000000003293a4	mov	w8, #0xe
00000000003293a8	str	w8, [sp]
00000000003293ac	mov	x8, sp
00000000003293b0	stur	x8, [x29, #-0x48]
00000000003293b4	adrp	x2, 849 ; 0x67a000
00000000003293b8	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003293bc	mov	x1, sp
00000000003293c0	sub	x3, x29, #0x48
00000000003293c4	add	x4, sp, #0x50
00000000003293c8	mov	x0, x20
00000000003293cc	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000003293d0	ldr	x8, [x0, #0x28]
00000000003293d4	add	x1, x8, #0x78
00000000003293d8	add	x0, sp, #0x8
00000000003293dc	bl	__ZN9CDVariantC1ERKS_
00000000003293e0	add	x0, sp, #0x8
00000000003293e4	bl	__ZNK9CDVariant8AsDoubleEv
00000000003293e8	fdiv	d9, d0, d9
00000000003293ec	b	0x329320
00000000003293f0	mov	w8, #0xa
00000000003293f4	stur	w8, [x29, #-0x48]
00000000003293f8	sub	x8, x29, #0x48
00000000003293fc	str	x8, [sp, #0x8]
0000000000329400	adrp	x2, 849 ; 0x67a000
0000000000329404	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000329408	mov	x21, sp
000000000032940c	sub	x1, x29, #0x48
0000000000329410	add	x3, sp, #0x8
0000000000329414	mov	x4, sp
0000000000329418	mov	x0, x20
000000000032941c	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000329420	ldr	x8, [x0, #0x28]
0000000000329424	ldrb	w8, [x8, #0x109]
0000000000329428	cbz	w8, 0x3294d0
000000000032942c	mov	w8, #0xc
0000000000329430	str	w8, [sp]
0000000000329434	str	x21, [sp, #0x8]
0000000000329438	adrp	x2, 849 ; 0x67a000
000000000032943c	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000329440	mov	x1, sp
0000000000329444	add	x3, sp, #0x8
0000000000329448	add	x4, sp, #0x50
000000000032944c	mov	x0, x20
0000000000329450	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000329454	ldr	x8, [x0, #0x28]
0000000000329458	ldrb	w8, [x8, #0x109]
000000000032945c	cbz	w8, 0x3294d0
0000000000329460	fcmp	d8, #0.0
0000000000329464	b.le	0x3294d0
0000000000329468	fmov	d9, #1.00000000
000000000032946c	fcmp	d10, #0.0
0000000000329470	b.le	0x3294d4
0000000000329474	mov	w8, #0x2
0000000000329478	str	w8, [sp]
000000000032947c	mov	x8, sp
0000000000329480	stur	x8, [x29, #-0x48]
0000000000329484	adrp	x2, 849 ; 0x67a000
0000000000329488	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032948c	mov	x1, sp
0000000000329490	sub	x3, x29, #0x48
0000000000329494	add	x4, sp, #0x50
0000000000329498	mov	x0, x20
000000000032949c	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000003294a0	ldr	x8, [x0, #0x28]
00000000003294a4	add	x1, x8, #0x78
00000000003294a8	add	x0, sp, #0x8
00000000003294ac	bl	__ZN9CDVariantC1ERKS_
00000000003294b0	add	x0, sp, #0x8
00000000003294b4	bl	__ZNK9CDVariant8AsDoubleEv
00000000003294b8	adrp	x8, 609 ; 0x58a000
00000000003294bc	ldr	d1, [x8, #0xda0]
00000000003294c0	fmul	d1, d8, d1
00000000003294c4	fdiv	d1, d1, d10
00000000003294c8	fdiv	d9, d0, d1
00000000003294cc	b	0x329320
00000000003294d0	fmov	d9, #1.00000000
00000000003294d4	mov	w8, #0x8
00000000003294d8	str	w8, [sp, #0x8]
00000000003294dc	add	x1, sp, #0x8
00000000003294e0	mov	x0, x19
00000000003294e4	fmov	d0, d9
00000000003294e8	bl	__ZN18CReactionComponent16SetPropertyValueERK12PropertyTyped
00000000003294ec	ldp	x29, x30, [sp, #0xa0]
00000000003294f0	ldp	x20, x19, [sp, #0x90]
00000000003294f4	ldp	x22, x21, [sp, #0x80]
00000000003294f8	ldp	d9, d8, [sp, #0x70]
00000000003294fc	ldp	d11, d10, [sp, #0x60]
0000000000329500	add	sp, sp, #0xb0
0000000000329504	ret
0000000000329508	b	0x32951c
000000000032950c	b	0x32951c
0000000000329510	b	0x32951c
0000000000329514	b	0x32951c
0000000000329518	b	0x32951c
000000000032951c	mov	x19, x0
0000000000329520	add	x0, sp, #0x8
0000000000329524	bl	__ZN9CDVariantD1Ev
0000000000329528	mov	x0, x19
000000000032952c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CReactant::CalculateVolume()`

- **符号原名**：`__ZN9CReactant15CalculateVolumeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：224 行

```asm
0000000000329530	sub	sp, sp, #0xc0
0000000000329534	stp	d11, d10, [sp, #0x70]
0000000000329538	stp	d9, d8, [sp, #0x80]
000000000032953c	stp	x22, x21, [sp, #0x90]
0000000000329540	stp	x20, x19, [sp, #0xa0]
0000000000329544	stp	x29, x30, [sp, #0xb0]
0000000000329548	add	x29, sp, #0xb0
000000000032954c	mov	x19, x0
0000000000329550	mov	w8, #0xc
0000000000329554	str	w8, [sp, #0x10]
0000000000329558	add	x20, x0, #0x20
000000000032955c	add	x21, sp, #0x10
0000000000329560	stur	x21, [x29, #-0x48]
0000000000329564	adrp	x2, 849 ; 0x67a000
0000000000329568	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032956c	add	x1, sp, #0x10
0000000000329570	sub	x3, x29, #0x48
0000000000329574	add	x4, sp, #0x8
0000000000329578	mov	x0, x20
000000000032957c	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000329580	ldr	x8, [x0, #0x28]
0000000000329584	add	x1, x8, #0x78
0000000000329588	add	x0, sp, #0x18
000000000032958c	bl	__ZN9CDVariantC1ERKS_
0000000000329590	add	x0, sp, #0x18
0000000000329594	bl	__ZNK9CDVariant8AsDoubleEv
0000000000329598	fmov	d9, d0
000000000032959c	add	x0, sp, #0x18
00000000003295a0	bl	__ZN9CDVariantD1Ev
00000000003295a4	mov	w8, #0xa
00000000003295a8	str	w8, [sp, #0x10]
00000000003295ac	stur	x21, [x29, #-0x48]
00000000003295b0	adrp	x2, 849 ; 0x67a000
00000000003295b4	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003295b8	add	x1, sp, #0x10
00000000003295bc	sub	x3, x29, #0x48
00000000003295c0	add	x4, sp, #0x8
00000000003295c4	mov	x0, x20
00000000003295c8	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000003295cc	ldr	x8, [x0, #0x28]
00000000003295d0	add	x1, x8, #0x78
00000000003295d4	add	x0, sp, #0x18
00000000003295d8	bl	__ZN9CDVariantC1ERKS_
00000000003295dc	add	x0, sp, #0x18
00000000003295e0	bl	__ZNK9CDVariant8AsDoubleEv
00000000003295e4	fmov	d8, d0
00000000003295e8	add	x0, sp, #0x18
00000000003295ec	bl	__ZN9CDVariantD1Ev
00000000003295f0	mov	w8, #0xc
00000000003295f4	str	w8, [sp, #0x10]
00000000003295f8	add	x8, sp, #0x10
00000000003295fc	str	x8, [sp, #0x18]
0000000000329600	adrp	x2, 849 ; 0x67a000
0000000000329604	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000329608	add	x1, sp, #0x10
000000000032960c	add	x3, sp, #0x18
0000000000329610	sub	x4, x29, #0x48
0000000000329614	mov	x0, x20
0000000000329618	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032961c	ldr	x8, [x0, #0x28]
0000000000329620	ldrb	w8, [x8, #0x109]
0000000000329624	cbz	w8, 0x3296d4
0000000000329628	fcmp	d9, #0.0
000000000032962c	b.le	0x3296d4
0000000000329630	mov	w8, #0x7
0000000000329634	str	w8, [sp, #0x8]
0000000000329638	add	x8, sp, #0x8
000000000032963c	stur	x8, [x29, #-0x48]
0000000000329640	adrp	x2, 849 ; 0x67a000
0000000000329644	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000329648	add	x1, sp, #0x8
000000000032964c	sub	x3, x29, #0x48
0000000000329650	sub	x4, x29, #0x50
0000000000329654	mov	x0, x20
0000000000329658	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032965c	ldr	x8, [x0, #0x28]
0000000000329660	add	x1, x8, #0x78
0000000000329664	add	x0, sp, #0x18
0000000000329668	bl	__ZN9CDVariantC1ERKS_
000000000032966c	add	x0, sp, #0x18
0000000000329670	bl	__ZNK9CDVariant8AsDoubleEv
0000000000329674	fmov	d10, d0
0000000000329678	add	x0, sp, #0x18
000000000032967c	bl	__ZN9CDVariantD1Ev
0000000000329680	fcmp	d10, #0.0
0000000000329684	b.le	0x3296d4
0000000000329688	mov	w8, #0x7
000000000032968c	str	w8, [sp, #0x10]
0000000000329690	add	x8, sp, #0x10
0000000000329694	stur	x8, [x29, #-0x48]
0000000000329698	adrp	x2, 849 ; 0x67a000
000000000032969c	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003296a0	add	x1, sp, #0x10
00000000003296a4	sub	x3, x29, #0x48
00000000003296a8	add	x4, sp, #0x8
00000000003296ac	mov	x0, x20
00000000003296b0	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000003296b4	ldr	x8, [x0, #0x28]
00000000003296b8	add	x1, x8, #0x78
00000000003296bc	add	x0, sp, #0x18
00000000003296c0	bl	__ZN9CDVariantC1ERKS_
00000000003296c4	add	x0, sp, #0x18
00000000003296c8	bl	__ZNK9CDVariant8AsDoubleEv
00000000003296cc	fdiv	d8, d0, d9
00000000003296d0	b	0x329840
00000000003296d4	mov	w8, #0xa
00000000003296d8	str	w8, [sp, #0x10]
00000000003296dc	add	x8, sp, #0x10
00000000003296e0	str	x8, [sp, #0x18]
00000000003296e4	adrp	x2, 849 ; 0x67a000
00000000003296e8	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003296ec	add	x1, sp, #0x10
00000000003296f0	add	x3, sp, #0x18
00000000003296f4	sub	x4, x29, #0x48
00000000003296f8	mov	x0, x20
00000000003296fc	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000329700	ldr	x8, [x0, #0x28]
0000000000329704	ldrb	w8, [x8, #0x109]
0000000000329708	cbz	w8, 0x3297c4
000000000032970c	fcmp	d8, #0.0
0000000000329710	b.le	0x3297c4
0000000000329714	mov	w8, #0xd
0000000000329718	str	w8, [sp, #0x8]
000000000032971c	add	x8, sp, #0x8
0000000000329720	stur	x8, [x29, #-0x48]
0000000000329724	adrp	x2, 849 ; 0x67a000
0000000000329728	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032972c	add	x1, sp, #0x8
0000000000329730	sub	x3, x29, #0x48
0000000000329734	sub	x4, x29, #0x50
0000000000329738	mov	x0, x20
000000000032973c	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000329740	ldr	x8, [x0, #0x28]
0000000000329744	add	x1, x8, #0x78
0000000000329748	add	x0, sp, #0x18
000000000032974c	bl	__ZN9CDVariantC1ERKS_
0000000000329750	add	x0, sp, #0x18
0000000000329754	bl	__ZNK9CDVariant8AsDoubleEv
0000000000329758	fmov	d9, d0
000000000032975c	add	x0, sp, #0x18
0000000000329760	bl	__ZN9CDVariantD1Ev
0000000000329764	fcmp	d9, #0.0
0000000000329768	b.le	0x3297c4
000000000032976c	mov	w8, #0xd
0000000000329770	str	w8, [sp, #0x10]
0000000000329774	add	x8, sp, #0x10
0000000000329778	stur	x8, [x29, #-0x48]
000000000032977c	adrp	x2, 849 ; 0x67a000
0000000000329780	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000329784	add	x1, sp, #0x10
0000000000329788	sub	x3, x29, #0x48
000000000032978c	add	x4, sp, #0x8
0000000000329790	mov	x0, x20
0000000000329794	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000329798	ldr	x8, [x0, #0x28]
000000000032979c	add	x1, x8, #0x78
00000000003297a0	add	x0, sp, #0x18
00000000003297a4	bl	__ZN9CDVariantC1ERKS_
00000000003297a8	add	x0, sp, #0x18
00000000003297ac	bl	__ZNK9CDVariant8AsDoubleEv
00000000003297b0	adrp	x8, 609 ; 0x58a000
00000000003297b4	ldr	d1, [x8, #0xda0]
00000000003297b8	fmul	d0, d0, d1
00000000003297bc	fdiv	d8, d0, d8
00000000003297c0	b	0x329840
00000000003297c4	mov	w21, #0x9
00000000003297c8	stur	w21, [x29, #-0x48]
00000000003297cc	sub	x8, x29, #0x48
00000000003297d0	str	x8, [sp, #0x18]
00000000003297d4	adrp	x2, 849 ; 0x67a000
00000000003297d8	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003297dc	add	x22, sp, #0x10
00000000003297e0	sub	x1, x29, #0x48
00000000003297e4	add	x3, sp, #0x18
00000000003297e8	add	x4, sp, #0x10
00000000003297ec	mov	x0, x20
00000000003297f0	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000003297f4	ldr	x8, [x0, #0x28]
00000000003297f8	ldrb	w8, [x8, #0x109]
00000000003297fc	cbz	w8, 0x32984c
0000000000329800	str	w21, [sp, #0x10]
0000000000329804	stur	x22, [x29, #-0x48]
0000000000329808	adrp	x2, 849 ; 0x67a000
000000000032980c	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000329810	add	x1, sp, #0x10
0000000000329814	sub	x3, x29, #0x48
0000000000329818	add	x4, sp, #0x8
000000000032981c	mov	x0, x20
0000000000329820	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000329824	ldr	x8, [x0, #0x28]
0000000000329828	add	x1, x8, #0x78
000000000032982c	add	x0, sp, #0x18
0000000000329830	bl	__ZN9CDVariantC1ERKS_
0000000000329834	add	x0, sp, #0x18
0000000000329838	bl	__ZNK9CDVariant8AsDoubleEv
000000000032983c	fmov	d8, d0
0000000000329840	add	x0, sp, #0x18
0000000000329844	bl	__ZN9CDVariantD1Ev
0000000000329848	b	0x329850
000000000032984c	movi	d8, #0000000000000000
0000000000329850	mov	w8, #0x9
0000000000329854	str	w8, [sp, #0x18]
0000000000329858	add	x1, sp, #0x18
000000000032985c	mov	x0, x19
0000000000329860	fmov	d0, d8
0000000000329864	bl	__ZN18CReactionComponent16SetPropertyValueERK12PropertyTyped
0000000000329868	ldp	x29, x30, [sp, #0xb0]
000000000032986c	ldp	x20, x19, [sp, #0xa0]
0000000000329870	ldp	x22, x21, [sp, #0x90]
0000000000329874	ldp	d9, d8, [sp, #0x80]
0000000000329878	ldp	d11, d10, [sp, #0x70]
000000000032987c	add	sp, sp, #0xc0
0000000000329880	ret
0000000000329884	b	0x32989c
0000000000329888	b	0x32989c
000000000032988c	b	0x32989c
0000000000329890	b	0x32989c
0000000000329894	b	0x32989c
0000000000329898	b	0x32989c
000000000032989c	mov	x19, x0
00000000003298a0	add	x0, sp, #0x18
00000000003298a4	bl	__ZN9CDVariantD1Ev
00000000003298a8	mov	x0, x19
00000000003298ac	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CReactant::CReactant(CDStoichiometryGrid const*, int)`

- **符号原名**：`__ZN9CReactantC2EPK19CDStoichiometryGridi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：195 行

```asm
0000000000326dec	sub	sp, sp, #0x40
0000000000326df0	stp	x20, x19, [sp, #0x20]
0000000000326df4	stp	x29, x30, [sp, #0x30]
0000000000326df8	add	x29, sp, #0x30
0000000000326dfc	mov	x19, x0
0000000000326e00	bl	__ZN18CReactionComponentC2EPK19CDStoichiometryGridi
0000000000326e04	adrp	x8, 887 ; 0x69d000
0000000000326e08	add	x8, x8, #0xb0
0000000000326e0c	str	x8, [x0]
0000000000326e10	mov	x1, #0x0
0000000000326e14	mov	w2, #0x1
0000000000326e18	bl	__ZN18CReactionComponent19AddCommonPropertiesEPK8CDObjectb
0000000000326e1c	mov	w8, #0x4
0000000000326e20	stp	w8, w8, [sp, #0x8]
0000000000326e24	add	x8, sp, #0x8
0000000000326e28	str	x8, [sp, #0x18]
0000000000326e2c	adrp	x0, 1001 ; 0x70f000
0000000000326e30	add	x0, x0, #0x510
0000000000326e34	adrp	x2, 852 ; 0x67a000
0000000000326e38	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000326e3c	add	x1, sp, #0x8
0000000000326e40	add	x3, sp, #0x18
0000000000326e44	add	x4, sp, #0x10
0000000000326e48	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIS2_S9_NS_4lessIS2_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
0000000000326e4c	add	x2, x0, #0x28
0000000000326e50	add	x1, sp, #0xc
0000000000326e54	mov	x0, x19
0000000000326e58	mov	w3, #0x1
0000000000326e5c	mov	w4, #0x0
0000000000326e60	bl	__ZN18CReactionComponent11AddPropertyERK12PropertyTypeRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEbb
0000000000326e64	mov	w8, #0x6
0000000000326e68	stp	w8, w8, [sp, #0x8]
0000000000326e6c	add	x8, sp, #0x8
0000000000326e70	str	x8, [sp, #0x18]
0000000000326e74	adrp	x0, 1001 ; 0x70f000
0000000000326e78	add	x0, x0, #0x510
0000000000326e7c	adrp	x2, 852 ; 0x67a000
0000000000326e80	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000326e84	add	x1, sp, #0x8
0000000000326e88	add	x3, sp, #0x18
0000000000326e8c	add	x4, sp, #0x10
0000000000326e90	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIS2_S9_NS_4lessIS2_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
0000000000326e94	add	x2, x0, #0x28
0000000000326e98	add	x1, sp, #0xc
0000000000326e9c	mov	x0, x19
0000000000326ea0	mov	w3, #0x1
0000000000326ea4	mov	w4, #0x0
0000000000326ea8	bl	__ZN18CReactionComponent11AddPropertyERK12PropertyTypeRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEbb
0000000000326eac	mov	w8, #0x7
0000000000326eb0	stp	w8, w8, [sp, #0x8]
0000000000326eb4	add	x8, sp, #0x8
0000000000326eb8	str	x8, [sp, #0x18]
0000000000326ebc	adrp	x0, 1001 ; 0x70f000
0000000000326ec0	add	x0, x0, #0x510
0000000000326ec4	adrp	x2, 852 ; 0x67a000
0000000000326ec8	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000326ecc	add	x1, sp, #0x8
0000000000326ed0	add	x3, sp, #0x18
0000000000326ed4	add	x4, sp, #0x10
0000000000326ed8	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIS2_S9_NS_4lessIS2_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
0000000000326edc	add	x2, x0, #0x28
0000000000326ee0	add	x1, sp, #0xc
0000000000326ee4	mov	x0, x19
0000000000326ee8	mov	w3, #0x1
0000000000326eec	mov	w4, #0x0
0000000000326ef0	bl	__ZN18CReactionComponent11AddPropertyERK12PropertyTypeRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEbb
0000000000326ef4	mov	w8, #0x8
0000000000326ef8	stp	w8, w8, [sp, #0x8]
0000000000326efc	add	x8, sp, #0x8
0000000000326f00	str	x8, [sp, #0x18]
0000000000326f04	adrp	x0, 1001 ; 0x70f000
0000000000326f08	add	x0, x0, #0x510
0000000000326f0c	adrp	x2, 852 ; 0x67a000
0000000000326f10	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000326f14	add	x1, sp, #0x8
0000000000326f18	add	x3, sp, #0x18
0000000000326f1c	add	x4, sp, #0x10
0000000000326f20	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIS2_S9_NS_4lessIS2_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
0000000000326f24	add	x2, x0, #0x28
0000000000326f28	add	x1, sp, #0xc
0000000000326f2c	mov	x0, x19
0000000000326f30	mov	w3, #0x1
0000000000326f34	mov	w4, #0x0
0000000000326f38	bl	__ZN18CReactionComponent11AddPropertyERK12PropertyTypeRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEbb
0000000000326f3c	mov	w8, #0xa
0000000000326f40	stp	w8, w8, [sp, #0x8]
0000000000326f44	add	x8, sp, #0x8
0000000000326f48	str	x8, [sp, #0x18]
0000000000326f4c	adrp	x0, 1001 ; 0x70f000
0000000000326f50	add	x0, x0, #0x510
0000000000326f54	adrp	x2, 852 ; 0x67a000
0000000000326f58	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000326f5c	add	x1, sp, #0x8
0000000000326f60	add	x3, sp, #0x18
0000000000326f64	add	x4, sp, #0x10
0000000000326f68	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIS2_S9_NS_4lessIS2_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
0000000000326f6c	add	x2, x0, #0x28
0000000000326f70	add	x1, sp, #0xc
0000000000326f74	mov	x0, x19
0000000000326f78	mov	w3, #0x1
0000000000326f7c	mov	w4, #0x0
0000000000326f80	bl	__ZN18CReactionComponent11AddPropertyERK12PropertyTypeRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEbb
0000000000326f84	mov	w8, #0xc
0000000000326f88	stp	w8, w8, [sp, #0x8]
0000000000326f8c	add	x8, sp, #0x8
0000000000326f90	str	x8, [sp, #0x18]
0000000000326f94	adrp	x0, 1001 ; 0x70f000
0000000000326f98	add	x0, x0, #0x510
0000000000326f9c	adrp	x2, 852 ; 0x67a000
0000000000326fa0	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000326fa4	add	x1, sp, #0x8
0000000000326fa8	add	x3, sp, #0x18
0000000000326fac	add	x4, sp, #0x10
0000000000326fb0	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIS2_S9_NS_4lessIS2_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
0000000000326fb4	add	x2, x0, #0x28
0000000000326fb8	add	x1, sp, #0xc
0000000000326fbc	mov	x0, x19
0000000000326fc0	mov	w3, #0x1
0000000000326fc4	mov	w4, #0x0
0000000000326fc8	bl	__ZN18CReactionComponent11AddPropertyERK12PropertyTypeRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEbb
0000000000326fcc	mov	w8, #0x9
0000000000326fd0	stp	w8, w8, [sp, #0x8]
0000000000326fd4	add	x8, sp, #0x8
0000000000326fd8	str	x8, [sp, #0x18]
0000000000326fdc	adrp	x0, 1001 ; 0x70f000
0000000000326fe0	add	x0, x0, #0x510
0000000000326fe4	adrp	x2, 852 ; 0x67a000
0000000000326fe8	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000326fec	add	x1, sp, #0x8
0000000000326ff0	add	x3, sp, #0x18
0000000000326ff4	add	x4, sp, #0x10
0000000000326ff8	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIS2_S9_NS_4lessIS2_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
0000000000326ffc	add	x2, x0, #0x28
0000000000327000	add	x1, sp, #0xc
0000000000327004	mov	x0, x19
0000000000327008	mov	w3, #0x1
000000000032700c	mov	w4, #0x0
0000000000327010	bl	__ZN18CReactionComponent11AddPropertyERK12PropertyTypeRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEbb
0000000000327014	mov	w8, #0xd
0000000000327018	stp	w8, w8, [sp, #0x8]
000000000032701c	add	x8, sp, #0x8
0000000000327020	str	x8, [sp, #0x18]
0000000000327024	adrp	x0, 1000 ; 0x70f000
0000000000327028	add	x0, x0, #0x510
000000000032702c	adrp	x2, 851 ; 0x67a000
0000000000327030	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000327034	add	x1, sp, #0x8
0000000000327038	add	x3, sp, #0x18
000000000032703c	add	x4, sp, #0x10
0000000000327040	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIS2_S9_NS_4lessIS2_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
0000000000327044	add	x2, x0, #0x28
0000000000327048	add	x1, sp, #0xc
000000000032704c	mov	x0, x19
0000000000327050	mov	w3, #0x1
0000000000327054	mov	w4, #0x0
0000000000327058	bl	__ZN18CReactionComponent11AddPropertyERK12PropertyTypeRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEbb
000000000032705c	mov	w8, #0xe
0000000000327060	stp	w8, w8, [sp, #0x8]
0000000000327064	add	x8, sp, #0x8
0000000000327068	str	x8, [sp, #0x18]
000000000032706c	adrp	x0, 1000 ; 0x70f000
0000000000327070	add	x0, x0, #0x510
0000000000327074	adrp	x2, 851 ; 0x67a000
0000000000327078	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032707c	add	x1, sp, #0x8
0000000000327080	add	x3, sp, #0x18
0000000000327084	add	x4, sp, #0x10
0000000000327088	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIS2_S9_NS_4lessIS2_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
000000000032708c	add	x2, x0, #0x28
0000000000327090	add	x1, sp, #0xc
0000000000327094	mov	x0, x19
0000000000327098	mov	w3, #0x1
000000000032709c	mov	w4, #0x0
00000000003270a0	bl	__ZN18CReactionComponent11AddPropertyERK12PropertyTypeRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEbb
00000000003270a4	mov	x0, x19
00000000003270a8	bl	__ZN18CReactionComponent11SetMaxWidthEv
00000000003270ac	mov	x0, x19
00000000003270b0	ldp	x29, x30, [sp, #0x30]
00000000003270b4	ldp	x20, x19, [sp, #0x20]
00000000003270b8	add	sp, sp, #0x40
00000000003270bc	ret
00000000003270c0	b	0x3270e4
00000000003270c4	b	0x3270e4
00000000003270c8	b	0x3270e4
00000000003270cc	b	0x3270e4
00000000003270d0	b	0x3270e4
00000000003270d4	b	0x3270e4
00000000003270d8	b	0x3270e4
00000000003270dc	b	0x3270e4
00000000003270e0	b	0x3270e4
00000000003270e4	mov	x20, x0
00000000003270e8	mov	x0, x19
00000000003270ec	bl	__ZN18CReactionComponentD2Ev
00000000003270f0	mov	x0, x20
00000000003270f4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CReactant::OnPropertyChange(PropertyType const&)`

- **符号原名**：`__ZN9CReactant16OnPropertyChangeERK12PropertyType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：188 行

```asm
00000000003270fc	sub	sp, sp, #0x90
0000000000327100	stp	x22, x21, [sp, #0x60]
0000000000327104	stp	x20, x19, [sp, #0x70]
0000000000327108	stp	x29, x30, [sp, #0x80]
000000000032710c	add	x29, sp, #0x80
0000000000327110	mov	x20, x1
0000000000327114	mov	x19, x0
0000000000327118	ldr	w8, [x1]
000000000032711c	sub	w8, w8, #0x2
0000000000327120	cmp	w8, #0xc
0000000000327124	b.hi	0x3272d4
0000000000327128	adrp	x9, 624 ; 0x597000
000000000032712c	add	x9, x9, #0x338
0000000000327130	adr	x10, #16
0000000000327134	ldrb	w11, [x9, x8]
0000000000327138	add	x10, x10, x11, lsl #2
000000000032713c	br	x10
0000000000327140	mov	w8, #0x7
0000000000327144	str	w8, [sp, #0x8]
0000000000327148	add	x1, sp, #0x8
000000000032714c	mov	x0, x19
0000000000327150	mov	w2, #0x0
0000000000327154	bl	__ZN18CReactionComponent13ClearPropertyERK12PropertyTypeb
0000000000327158	mov	w8, #0x9
000000000032715c	b	0x3272c0
0000000000327160	mov	w8, #0xe
0000000000327164	str	w8, [sp, #0x8]
0000000000327168	add	x1, sp, #0x8
000000000032716c	mov	x0, x19
0000000000327170	mov	w2, #0x0
0000000000327174	bl	__ZN18CReactionComponent13ClearPropertyERK12PropertyTypeb
0000000000327178	mov	w8, #0xd
000000000032717c	b	0x3272c0
0000000000327180	mov	w8, #0xa
0000000000327184	str	w8, [sp, #0x8]
0000000000327188	add	x1, sp, #0x8
000000000032718c	mov	x0, x19
0000000000327190	mov	w2, #0x0
0000000000327194	bl	__ZN18CReactionComponent13ClearPropertyERK12PropertyTypeb
0000000000327198	mov	w8, #0xc
000000000032719c	b	0x3272c0
00000000003271a0	mov	w8, #0x4
00000000003271a4	str	w8, [sp, #0x4]
00000000003271a8	add	x0, x19, #0x20
00000000003271ac	add	x8, sp, #0x4
00000000003271b0	stur	x8, [x29, #-0x28]
00000000003271b4	adrp	x2, 851 ; 0x67a000
00000000003271b8	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003271bc	add	x1, sp, #0x4
00000000003271c0	sub	x3, x29, #0x28
00000000003271c4	sub	x4, x29, #0x30
00000000003271c8	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000003271cc	ldr	x8, [x0, #0x28]
00000000003271d0	add	x1, x8, #0x78
00000000003271d4	add	x0, sp, #0x8
00000000003271d8	bl	__ZN9CDVariantC1ERKS_
00000000003271dc	add	x0, sp, #0x8
00000000003271e0	bl	__ZNK9CDVariant6AsBoolEv
00000000003271e4	mov	x21, x0
00000000003271e8	add	x0, sp, #0x8
00000000003271ec	bl	__ZN9CDVariantD1Ev
00000000003271f0	tbnz	w21, #0x0, 0x327224
00000000003271f4	mov	w8, #0x7
00000000003271f8	str	w8, [sp, #0x8]
00000000003271fc	add	x1, sp, #0x8
0000000000327200	mov	x0, x19
0000000000327204	mov	w2, #0x1
0000000000327208	bl	__ZN18CReactionComponent13ClearPropertyERK12PropertyTypeb
000000000032720c	mov	w8, #0x9
0000000000327210	str	w8, [sp, #0x8]
0000000000327214	add	x1, sp, #0x8
0000000000327218	mov	x0, x19
000000000032721c	mov	w2, #0x1
0000000000327220	bl	__ZN18CReactionComponent13ClearPropertyERK12PropertyTypeb
0000000000327224	mov	w8, #0xe
0000000000327228	str	w8, [sp, #0x8]
000000000032722c	add	x1, sp, #0x8
0000000000327230	mov	x0, x19
0000000000327234	mov	w2, #0x1
0000000000327238	bl	__ZN18CReactionComponent13ClearPropertyERK12PropertyTypeb
000000000032723c	mov	w8, #0xd
0000000000327240	str	w8, [sp, #0x8]
0000000000327244	add	x1, sp, #0x8
0000000000327248	mov	x0, x19
000000000032724c	mov	w2, #0x1
0000000000327250	b	0x3272d0
0000000000327254	mov	w8, #0xe
0000000000327258	str	w8, [sp, #0x8]
000000000032725c	add	x1, sp, #0x8
0000000000327260	mov	x0, x19
0000000000327264	mov	w2, #0x0
0000000000327268	bl	__ZN18CReactionComponent13ClearPropertyERK12PropertyTypeb
000000000032726c	mov	w8, #0xd
0000000000327270	str	w8, [sp, #0x8]
0000000000327274	add	x1, sp, #0x8
0000000000327278	mov	x0, x19
000000000032727c	mov	w2, #0x0
0000000000327280	bl	__ZN18CReactionComponent13ClearPropertyERK12PropertyTypeb
0000000000327284	mov	w8, #0x9
0000000000327288	str	w8, [sp, #0x8]
000000000032728c	add	x1, sp, #0x8
0000000000327290	mov	x0, x19
0000000000327294	mov	w2, #0x0
0000000000327298	bl	__ZN18CReactionComponent13ClearPropertyERK12PropertyTypeb
000000000032729c	mov	w8, #0xc
00000000003272a0	str	w8, [sp, #0x8]
00000000003272a4	add	x1, sp, #0x8
00000000003272a8	mov	x0, x19
00000000003272ac	mov	w2, #0x0
00000000003272b0	bl	__ZN18CReactionComponent13ClearPropertyERK12PropertyTypeb
00000000003272b4	mov	w8, #0xa
00000000003272b8	b	0x3272c0
00000000003272bc	mov	w8, #0x7
00000000003272c0	str	w8, [sp, #0x8]
00000000003272c4	add	x1, sp, #0x8
00000000003272c8	mov	x0, x19
00000000003272cc	mov	w2, #0x0
00000000003272d0	bl	__ZN18CReactionComponent13ClearPropertyERK12PropertyTypeb
00000000003272d4	mov	x0, x19
00000000003272d8	bl	__ZN9CReactant20CalculateEquivalentsEv
00000000003272dc	mov	x0, x19
00000000003272e0	bl	__ZN9CReactant22CalculateReactantMolesEv
00000000003272e4	mov	x0, x19
00000000003272e8	bl	__ZN9CReactant19CalculateSampleMassEv
00000000003272ec	mov	x0, x19
00000000003272f0	bl	__ZN9CReactant21CalculateReactantMassEv
00000000003272f4	mov	x0, x19
00000000003272f8	bl	__ZN9CReactant22CalculatePercentWeightEv
00000000003272fc	mov	x0, x19
0000000000327300	bl	__ZN9CReactant15CalculateVolumeEv
0000000000327304	ldr	w8, [x20]
0000000000327308	sub	w8, w8, #0x7
000000000032730c	cmp	w8, #0x7
0000000000327310	b.hi	0x3273bc
0000000000327314	adrp	x9, 624 ; 0x597000
0000000000327318	add	x9, x9, #0x345
000000000032731c	adr	x10, #16
0000000000327320	ldrb	w11, [x9, x8]
0000000000327324	add	x10, x10, x11, lsl #2
0000000000327328	br	x10
000000000032732c	mov	w8, #0x7
0000000000327330	str	w8, [sp, #0x8]
0000000000327334	add	x1, sp, #0x8
0000000000327338	mov	x0, x19
000000000032733c	mov	w2, #0x0
0000000000327340	bl	__ZN18CReactionComponent13ClearPropertyERK12PropertyTypeb
0000000000327344	mov	w8, #0x9
0000000000327348	b	0x3273a8
000000000032734c	mov	w8, #0x9
0000000000327350	str	w8, [sp, #0x8]
0000000000327354	add	x1, sp, #0x8
0000000000327358	mov	x0, x19
000000000032735c	mov	w2, #0x0
0000000000327360	bl	__ZN18CReactionComponent13ClearPropertyERK12PropertyTypeb
0000000000327364	mov	w8, #0xc
0000000000327368	str	w8, [sp, #0x8]
000000000032736c	add	x1, sp, #0x8
0000000000327370	mov	x0, x19
0000000000327374	mov	w2, #0x0
0000000000327378	bl	__ZN18CReactionComponent13ClearPropertyERK12PropertyTypeb
000000000032737c	mov	w8, #0xa
0000000000327380	b	0x3273a8
0000000000327384	mov	w8, #0xa
0000000000327388	str	w8, [sp, #0x8]
000000000032738c	add	x1, sp, #0x8
0000000000327390	mov	x0, x19
0000000000327394	mov	w2, #0x0
0000000000327398	bl	__ZN18CReactionComponent13ClearPropertyERK12PropertyTypeb
000000000032739c	mov	w8, #0xc
00000000003273a0	b	0x3273a8
00000000003273a4	mov	w8, #0x7
00000000003273a8	str	w8, [sp, #0x8]
00000000003273ac	add	x1, sp, #0x8
00000000003273b0	mov	x0, x19
00000000003273b4	mov	w2, #0x0
00000000003273b8	bl	__ZN18CReactionComponent13ClearPropertyERK12PropertyTypeb
00000000003273bc	mov	x0, x19
00000000003273c0	bl	__ZN18CReactionComponent11SetMaxWidthEv
00000000003273c4	ldp	x29, x30, [sp, #0x80]
00000000003273c8	ldp	x20, x19, [sp, #0x70]
00000000003273cc	ldp	x22, x21, [sp, #0x60]
00000000003273d0	add	sp, sp, #0x90
00000000003273d4	ret
00000000003273d8	mov	x19, x0
00000000003273dc	add	x0, sp, #0x8
00000000003273e0	bl	__ZN9CDVariantD1Ev
00000000003273e4	mov	x0, x19
00000000003273e8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CReactant::CReactant(CDStoichiometryGrid const*, CDObject const*, int)`

- **符号原名**：`__ZN9CReactantC2EPK19CDStoichiometryGridPK8CDObjecti`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：107 行

```asm
0000000000326c3c	sub	sp, sp, #0x30
0000000000326c40	stp	x20, x19, [sp, #0x10]
0000000000326c44	stp	x29, x30, [sp, #0x20]
0000000000326c48	add	x29, sp, #0x20
0000000000326c4c	mov	x20, x2
0000000000326c50	mov	x19, x0
0000000000326c54	mov	x2, x3
0000000000326c58	bl	__ZN18CReactionComponentC2EPK19CDStoichiometryGridi
0000000000326c5c	adrp	x8, 887 ; 0x69d000
0000000000326c60	add	x8, x8, #0xb0
0000000000326c64	str	x8, [x0]
0000000000326c68	mov	x1, x20
0000000000326c6c	mov	w2, #0x0
0000000000326c70	bl	__ZN18CReactionComponent19AddCommonPropertiesEPK8CDObjectb
0000000000326c74	mov	w8, #0x4
0000000000326c78	str	w8, [sp, #0xc]
0000000000326c7c	add	x1, sp, #0xc
0000000000326c80	mov	x0, x19
0000000000326c84	mov	w2, #0x0
0000000000326c88	mov	w3, #0x1
0000000000326c8c	mov	w4, #0x0
0000000000326c90	bl	__ZN18CReactionComponent11AddPropertyERK12PropertyTypebbb
0000000000326c94	mov	w8, #0x6
0000000000326c98	str	w8, [sp, #0xc]
0000000000326c9c	add	x1, sp, #0xc
0000000000326ca0	fmov	d0, #1.00000000
0000000000326ca4	mov	x0, x19
0000000000326ca8	mov	w2, #0x0
0000000000326cac	mov	w3, #0x0
0000000000326cb0	bl	__ZN18CReactionComponent11AddPropertyERK12PropertyTypedbb
0000000000326cb4	mov	w8, #0x7
0000000000326cb8	str	w8, [sp, #0xc]
0000000000326cbc	add	x1, sp, #0xc
0000000000326cc0	movi	d0, #0000000000000000
0000000000326cc4	mov	x0, x19
0000000000326cc8	mov	w2, #0x0
0000000000326ccc	mov	w3, #0x0
0000000000326cd0	bl	__ZN18CReactionComponent11AddPropertyERK12PropertyTypedbb
0000000000326cd4	mov	w8, #0x8
0000000000326cd8	str	w8, [sp, #0xc]
0000000000326cdc	add	x1, sp, #0xc
0000000000326ce0	fmov	d0, #1.00000000
0000000000326ce4	mov	x0, x19
0000000000326ce8	mov	w2, #0x0
0000000000326cec	mov	w3, #0x0
0000000000326cf0	bl	__ZN18CReactionComponent11AddPropertyERK12PropertyTypedbb
0000000000326cf4	mov	w8, #0xa
0000000000326cf8	str	w8, [sp, #0xc]
0000000000326cfc	add	x1, sp, #0xc
0000000000326d00	movi	d0, #0000000000000000
0000000000326d04	mov	x0, x19
0000000000326d08	mov	w2, #0x0
0000000000326d0c	mov	w3, #0x0
0000000000326d10	bl	__ZN18CReactionComponent11AddPropertyERK12PropertyTypedbb
0000000000326d14	mov	w8, #0xc
0000000000326d18	str	w8, [sp, #0xc]
0000000000326d1c	add	x1, sp, #0xc
0000000000326d20	movi	d0, #0000000000000000
0000000000326d24	mov	x0, x19
0000000000326d28	mov	w2, #0x0
0000000000326d2c	mov	w3, #0x0
0000000000326d30	bl	__ZN18CReactionComponent11AddPropertyERK12PropertyTypedbb
0000000000326d34	mov	w8, #0x9
0000000000326d38	str	w8, [sp, #0xc]
0000000000326d3c	add	x1, sp, #0xc
0000000000326d40	movi	d0, #0000000000000000
0000000000326d44	mov	x0, x19
0000000000326d48	mov	w2, #0x0
0000000000326d4c	mov	w3, #0x0
0000000000326d50	bl	__ZN18CReactionComponent11AddPropertyERK12PropertyTypedbb
0000000000326d54	mov	w8, #0xd
0000000000326d58	str	w8, [sp, #0xc]
0000000000326d5c	add	x1, sp, #0xc
0000000000326d60	movi	d0, #0000000000000000
0000000000326d64	mov	x0, x19
0000000000326d68	mov	w2, #0x0
0000000000326d6c	mov	w3, #0x0
0000000000326d70	bl	__ZN18CReactionComponent11AddPropertyERK12PropertyTypedbb
0000000000326d74	mov	w8, #0xe
0000000000326d78	str	w8, [sp, #0xc]
0000000000326d7c	add	x1, sp, #0xc
0000000000326d80	movi	d0, #0000000000000000
0000000000326d84	mov	x0, x19
0000000000326d88	mov	w2, #0x0
0000000000326d8c	mov	w3, #0x0
0000000000326d90	bl	__ZN18CReactionComponent11AddPropertyERK12PropertyTypedbb
0000000000326d94	mov	x0, x19
0000000000326d98	bl	__ZN18CReactionComponent11SetMaxWidthEv
0000000000326d9c	mov	x0, x19
0000000000326da0	ldp	x29, x30, [sp, #0x20]
0000000000326da4	ldp	x20, x19, [sp, #0x10]
0000000000326da8	add	sp, sp, #0x30
0000000000326dac	ret
0000000000326db0	b	0x326dd4
0000000000326db4	b	0x326dd4
0000000000326db8	b	0x326dd4
0000000000326dbc	b	0x326dd4
0000000000326dc0	b	0x326dd4
0000000000326dc4	b	0x326dd4
0000000000326dc8	b	0x326dd4
0000000000326dcc	b	0x326dd4
0000000000326dd0	b	0x326dd4
0000000000326dd4	mov	x20, x0
0000000000326dd8	mov	x0, x19
0000000000326ddc	bl	__ZN18CReactionComponentD2Ev
0000000000326de0	mov	x0, x20
0000000000326de4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CReactant::~CReactant()`

- **符号原名**：`__ZN9CReactantD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000330250	stp	x29, x30, [sp, #-0x10]!
0000000000330254	mov	x29, sp
0000000000330258	bl	__ZN18CReactionComponentD2Ev
000000000033025c	ldp	x29, x30, [sp], #0x10
0000000000330260	b	0x5759a4 ; symbol stub for: __ZdlPv
```

