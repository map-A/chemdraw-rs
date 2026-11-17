# 类反汇编规范：`CProduct`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：13

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CProduct::CProduct(CDStoichiometryGrid const*, CDObject const*, int)` | 107 | Complex |
| `CProduct::CProduct(CDStoichiometryGrid const*, CDObject const*, int)` | 1 | Trivial/Inline |
| `CProduct::CProduct(CDStoichiometryGrid const*, int)` | 195 | Complex |
| `CProduct::CProduct(CDStoichiometryGrid const*, int)` | 1 | Trivial/Inline |
| `CProduct::OnPropertyChange(PropertyType const&)` | 108 | Complex |
| `CProduct::CalculateTheoreticalMoles()` | 147 | Complex |
| `CProduct::CalculateTheoreticalMass()` | 68 | Complex |
| `CProduct::CalculateProductMass()` | 68 | Complex |
| `CProduct::CalculateProductMoles()` | 109 | Complex |
| `CProduct::CalculatePercentYield()` | 165 | Complex |
| `CProduct::~CProduct()` | 1 | Trivial/Inline |
| `CProduct::~CProduct()` | 5 | Medium |
| `CProduct::IsProduct() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CProduct::CProduct(CDStoichiometryGrid const*, int)`

- **符号原名**：`__ZN8CProductC2EPK19CDStoichiometryGridi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：195 行

```asm
0000000000329a60	sub	sp, sp, #0x40
0000000000329a64	stp	x20, x19, [sp, #0x20]
0000000000329a68	stp	x29, x30, [sp, #0x30]
0000000000329a6c	add	x29, sp, #0x30
0000000000329a70	mov	x19, x0
0000000000329a74	bl	__ZN18CReactionComponentC2EPK19CDStoichiometryGridi
0000000000329a78	adrp	x8, 884 ; 0x69d000
0000000000329a7c	add	x8, x8, #0xf0
0000000000329a80	str	x8, [x0]
0000000000329a84	mov	x1, #0x0
0000000000329a88	mov	w2, #0x1
0000000000329a8c	bl	__ZN18CReactionComponent19AddCommonPropertiesEPK8CDObjectb
0000000000329a90	mov	w8, #0x6
0000000000329a94	stp	w8, w8, [sp, #0x8]
0000000000329a98	add	x8, sp, #0x8
0000000000329a9c	str	x8, [sp, #0x18]
0000000000329aa0	adrp	x0, 998 ; 0x70f000
0000000000329aa4	add	x0, x0, #0x510
0000000000329aa8	adrp	x2, 849 ; 0x67a000
0000000000329aac	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000329ab0	add	x1, sp, #0x8
0000000000329ab4	add	x3, sp, #0x18
0000000000329ab8	add	x4, sp, #0x10
0000000000329abc	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIS2_S9_NS_4lessIS2_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
0000000000329ac0	add	x2, x0, #0x28
0000000000329ac4	add	x1, sp, #0xc
0000000000329ac8	mov	x0, x19
0000000000329acc	mov	w3, #0x1
0000000000329ad0	mov	w4, #0x0
0000000000329ad4	bl	__ZN18CReactionComponent11AddPropertyERK12PropertyTypeRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEbb
0000000000329ad8	mov	w8, #0x16
0000000000329adc	stp	w8, w8, [sp, #0x8]
0000000000329ae0	add	x8, sp, #0x8
0000000000329ae4	str	x8, [sp, #0x18]
0000000000329ae8	adrp	x0, 998 ; 0x70f000
0000000000329aec	add	x0, x0, #0x510
0000000000329af0	adrp	x2, 849 ; 0x67a000
0000000000329af4	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000329af8	add	x1, sp, #0x8
0000000000329afc	add	x3, sp, #0x18
0000000000329b00	add	x4, sp, #0x10
0000000000329b04	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIS2_S9_NS_4lessIS2_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
0000000000329b08	add	x2, x0, #0x28
0000000000329b0c	add	x1, sp, #0xc
0000000000329b10	mov	x0, x19
0000000000329b14	mov	w3, #0x1
0000000000329b18	mov	w4, #0x0
0000000000329b1c	bl	__ZN18CReactionComponent11AddPropertyERK12PropertyTypeRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEbb
0000000000329b20	mov	w8, #0xf
0000000000329b24	stp	w8, w8, [sp, #0x8]
0000000000329b28	add	x8, sp, #0x8
0000000000329b2c	str	x8, [sp, #0x18]
0000000000329b30	adrp	x0, 998 ; 0x70f000
0000000000329b34	add	x0, x0, #0x510
0000000000329b38	adrp	x2, 849 ; 0x67a000
0000000000329b3c	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000329b40	add	x1, sp, #0x8
0000000000329b44	add	x3, sp, #0x18
0000000000329b48	add	x4, sp, #0x10
0000000000329b4c	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIS2_S9_NS_4lessIS2_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
0000000000329b50	add	x2, x0, #0x28
0000000000329b54	add	x1, sp, #0xc
0000000000329b58	mov	x0, x19
0000000000329b5c	mov	w3, #0x1
0000000000329b60	mov	w4, #0x0
0000000000329b64	bl	__ZN18CReactionComponent11AddPropertyERK12PropertyTypeRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEbb
0000000000329b68	mov	w8, #0x10
0000000000329b6c	stp	w8, w8, [sp, #0x8]
0000000000329b70	add	x8, sp, #0x8
0000000000329b74	str	x8, [sp, #0x18]
0000000000329b78	adrp	x0, 998 ; 0x70f000
0000000000329b7c	add	x0, x0, #0x510
0000000000329b80	adrp	x2, 849 ; 0x67a000
0000000000329b84	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000329b88	add	x1, sp, #0x8
0000000000329b8c	add	x3, sp, #0x18
0000000000329b90	add	x4, sp, #0x10
0000000000329b94	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIS2_S9_NS_4lessIS2_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
0000000000329b98	add	x2, x0, #0x28
0000000000329b9c	add	x1, sp, #0xc
0000000000329ba0	mov	x0, x19
0000000000329ba4	mov	w3, #0x1
0000000000329ba8	mov	w4, #0x0
0000000000329bac	bl	__ZN18CReactionComponent11AddPropertyERK12PropertyTypeRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEbb
0000000000329bb0	mov	w8, #0x11
0000000000329bb4	stp	w8, w8, [sp, #0x8]
0000000000329bb8	add	x8, sp, #0x8
0000000000329bbc	str	x8, [sp, #0x18]
0000000000329bc0	adrp	x0, 998 ; 0x70f000
0000000000329bc4	add	x0, x0, #0x510
0000000000329bc8	adrp	x2, 849 ; 0x67a000
0000000000329bcc	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000329bd0	add	x1, sp, #0x8
0000000000329bd4	add	x3, sp, #0x18
0000000000329bd8	add	x4, sp, #0x10
0000000000329bdc	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIS2_S9_NS_4lessIS2_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
0000000000329be0	add	x2, x0, #0x28
0000000000329be4	add	x1, sp, #0xc
0000000000329be8	mov	x0, x19
0000000000329bec	mov	w3, #0x1
0000000000329bf0	mov	w4, #0x0
0000000000329bf4	bl	__ZN18CReactionComponent11AddPropertyERK12PropertyTypeRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEbb
0000000000329bf8	mov	w8, #0x12
0000000000329bfc	stp	w8, w8, [sp, #0x8]
0000000000329c00	add	x8, sp, #0x8
0000000000329c04	str	x8, [sp, #0x18]
0000000000329c08	adrp	x0, 998 ; 0x70f000
0000000000329c0c	add	x0, x0, #0x510
0000000000329c10	adrp	x2, 849 ; 0x67a000
0000000000329c14	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000329c18	add	x1, sp, #0x8
0000000000329c1c	add	x3, sp, #0x18
0000000000329c20	add	x4, sp, #0x10
0000000000329c24	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIS2_S9_NS_4lessIS2_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
0000000000329c28	add	x2, x0, #0x28
0000000000329c2c	add	x1, sp, #0xc
0000000000329c30	mov	x0, x19
0000000000329c34	mov	w3, #0x1
0000000000329c38	mov	w4, #0x0
0000000000329c3c	bl	__ZN18CReactionComponent11AddPropertyERK12PropertyTypeRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEbb
0000000000329c40	mov	w8, #0x13
0000000000329c44	stp	w8, w8, [sp, #0x8]
0000000000329c48	add	x8, sp, #0x8
0000000000329c4c	str	x8, [sp, #0x18]
0000000000329c50	adrp	x0, 998 ; 0x70f000
0000000000329c54	add	x0, x0, #0x510
0000000000329c58	adrp	x2, 849 ; 0x67a000
0000000000329c5c	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000329c60	add	x1, sp, #0x8
0000000000329c64	add	x3, sp, #0x18
0000000000329c68	add	x4, sp, #0x10
0000000000329c6c	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIS2_S9_NS_4lessIS2_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
0000000000329c70	add	x2, x0, #0x28
0000000000329c74	add	x1, sp, #0xc
0000000000329c78	mov	x0, x19
0000000000329c7c	mov	w3, #0x1
0000000000329c80	mov	w4, #0x0
0000000000329c84	bl	__ZN18CReactionComponent11AddPropertyERK12PropertyTypeRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEbb
0000000000329c88	mov	w8, #0x14
0000000000329c8c	stp	w8, w8, [sp, #0x8]
0000000000329c90	add	x8, sp, #0x8
0000000000329c94	str	x8, [sp, #0x18]
0000000000329c98	adrp	x0, 998 ; 0x70f000
0000000000329c9c	add	x0, x0, #0x510
0000000000329ca0	adrp	x2, 849 ; 0x67a000
0000000000329ca4	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000329ca8	add	x1, sp, #0x8
0000000000329cac	add	x3, sp, #0x18
0000000000329cb0	add	x4, sp, #0x10
0000000000329cb4	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIS2_S9_NS_4lessIS2_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
0000000000329cb8	add	x2, x0, #0x28
0000000000329cbc	add	x1, sp, #0xc
0000000000329cc0	mov	x0, x19
0000000000329cc4	mov	w3, #0x1
0000000000329cc8	mov	w4, #0x0
0000000000329ccc	bl	__ZN18CReactionComponent11AddPropertyERK12PropertyTypeRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEbb
0000000000329cd0	mov	w8, #0x15
0000000000329cd4	stp	w8, w8, [sp, #0x8]
0000000000329cd8	add	x8, sp, #0x8
0000000000329cdc	str	x8, [sp, #0x18]
0000000000329ce0	adrp	x0, 998 ; 0x70f000
0000000000329ce4	add	x0, x0, #0x510
0000000000329ce8	adrp	x2, 849 ; 0x67a000
0000000000329cec	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000329cf0	add	x1, sp, #0x8
0000000000329cf4	add	x3, sp, #0x18
0000000000329cf8	add	x4, sp, #0x10
0000000000329cfc	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIS2_S9_NS_4lessIS2_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
0000000000329d00	add	x2, x0, #0x28
0000000000329d04	add	x1, sp, #0xc
0000000000329d08	mov	x0, x19
0000000000329d0c	mov	w3, #0x1
0000000000329d10	mov	w4, #0x0
0000000000329d14	bl	__ZN18CReactionComponent11AddPropertyERK12PropertyTypeRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEbb
0000000000329d18	mov	x0, x19
0000000000329d1c	bl	__ZN18CReactionComponent11SetMaxWidthEv
0000000000329d20	mov	x0, x19
0000000000329d24	ldp	x29, x30, [sp, #0x30]
0000000000329d28	ldp	x20, x19, [sp, #0x20]
0000000000329d2c	add	sp, sp, #0x40
0000000000329d30	ret
0000000000329d34	b	0x329d58
0000000000329d38	b	0x329d58
0000000000329d3c	b	0x329d58
0000000000329d40	b	0x329d58
0000000000329d44	b	0x329d58
0000000000329d48	b	0x329d58
0000000000329d4c	b	0x329d58
0000000000329d50	b	0x329d58
0000000000329d54	b	0x329d58
0000000000329d58	mov	x20, x0
0000000000329d5c	mov	x0, x19
0000000000329d60	bl	__ZN18CReactionComponentD2Ev
0000000000329d64	mov	x0, x20
0000000000329d68	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CProduct::CalculatePercentYield()`

- **符号原名**：`__ZN8CProduct21CalculatePercentYieldEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：165 行

```asm
000000000032a540	sub	sp, sp, #0xf0
000000000032a544	stp	d9, d8, [sp, #0xb0]
000000000032a548	stp	x22, x21, [sp, #0xc0]
000000000032a54c	stp	x20, x19, [sp, #0xd0]
000000000032a550	stp	x29, x30, [sp, #0xe0]
000000000032a554	add	x29, sp, #0xe0
000000000032a558	mov	x19, x0
000000000032a55c	mov	w8, #0xf
000000000032a560	stur	w8, [x29, #-0x38]
000000000032a564	add	x20, x0, #0x20
000000000032a568	sub	x21, x29, #0x38
000000000032a56c	str	x21, [sp, #0x8]
000000000032a570	adrp	x2, 848 ; 0x67a000
000000000032a574	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032a578	sub	x1, x29, #0x38
000000000032a57c	add	x3, sp, #0x8
000000000032a580	add	x4, sp, #0x50
000000000032a584	mov	x0, x20
000000000032a588	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032a58c	ldr	x8, [x0, #0x28]
000000000032a590	add	x1, x8, #0x78
000000000032a594	add	x0, sp, #0x58
000000000032a598	bl	__ZN9CDVariantC1ERKS_
000000000032a59c	add	x0, sp, #0x58
000000000032a5a0	bl	__ZNK9CDVariant8AsDoubleEv
000000000032a5a4	fmov	d8, d0
000000000032a5a8	add	x0, sp, #0x58
000000000032a5ac	bl	__ZN9CDVariantD1Ev
000000000032a5b0	mov	w8, #0x10
000000000032a5b4	stur	w8, [x29, #-0x38]
000000000032a5b8	str	x21, [sp, #0x8]
000000000032a5bc	adrp	x2, 848 ; 0x67a000
000000000032a5c0	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032a5c4	add	x21, sp, #0x8
000000000032a5c8	sub	x1, x29, #0x38
000000000032a5cc	add	x3, sp, #0x8
000000000032a5d0	add	x4, sp, #0x50
000000000032a5d4	mov	x0, x20
000000000032a5d8	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032a5dc	ldr	x8, [x0, #0x28]
000000000032a5e0	add	x1, x8, #0x78
000000000032a5e4	add	x0, sp, #0x58
000000000032a5e8	bl	__ZN9CDVariantC1ERKS_
000000000032a5ec	add	x0, sp, #0x58
000000000032a5f0	bl	__ZNK9CDVariant8AsDoubleEv
000000000032a5f4	fmov	d9, d0
000000000032a5f8	add	x0, sp, #0x58
000000000032a5fc	bl	__ZN9CDVariantD1Ev
000000000032a600	mov	w8, #0x11
000000000032a604	str	w8, [sp, #0x8]
000000000032a608	str	x21, [sp, #0x58]
000000000032a60c	adrp	x2, 848 ; 0x67a000
000000000032a610	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032a614	add	x1, sp, #0x8
000000000032a618	add	x3, sp, #0x58
000000000032a61c	sub	x4, x29, #0x38
000000000032a620	mov	x0, x20
000000000032a624	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032a628	ldr	x8, [x0, #0x28]
000000000032a62c	ldrb	w8, [x8, #0x109]
000000000032a630	cbz	w8, 0x32a6dc
000000000032a634	fcmp	d8, #0.0
000000000032a638	b.le	0x32a6dc
000000000032a63c	mov	w8, #0x11
000000000032a640	str	w8, [sp, #0x50]
000000000032a644	add	x8, sp, #0x50
000000000032a648	str	x8, [sp, #0x8]
000000000032a64c	adrp	x2, 848 ; 0x67a000
000000000032a650	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032a654	add	x1, sp, #0x50
000000000032a658	add	x3, sp, #0x8
000000000032a65c	sub	x4, x29, #0x38
000000000032a660	mov	x0, x20
000000000032a664	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032a668	ldr	x8, [x0, #0x28]
000000000032a66c	add	x1, x8, #0x78
000000000032a670	add	x0, sp, #0x58
000000000032a674	bl	__ZN9CDVariantC1ERKS_
000000000032a678	add	x0, sp, #0x58
000000000032a67c	bl	__ZNK9CDVariant8AsDoubleEv
000000000032a680	fmov	d9, d0
000000000032a684	mov	w8, #0x12
000000000032a688	str	w8, [sp, #0x4]
000000000032a68c	add	x8, sp, #0x4
000000000032a690	stur	x8, [x29, #-0x38]
000000000032a694	adrp	x2, 848 ; 0x67a000
000000000032a698	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032a69c	add	x1, sp, #0x4
000000000032a6a0	sub	x3, x29, #0x38
000000000032a6a4	sub	x4, x29, #0x40
000000000032a6a8	mov	x0, x20
000000000032a6ac	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032a6b0	ldr	x8, [x0, #0x28]
000000000032a6b4	add	x1, x8, #0x78
000000000032a6b8	add	x0, sp, #0x8
000000000032a6bc	bl	__ZN9CDVariantC1ERKS_
000000000032a6c0	add	x0, sp, #0x8
000000000032a6c4	bl	__ZNK9CDVariant8AsDoubleEv
000000000032a6c8	fmul	d0, d9, d0
000000000032a6cc	fdiv	d8, d0, d8
000000000032a6d0	add	x0, sp, #0x8
000000000032a6d4	bl	__ZN9CDVariantD1Ev
000000000032a6d8	b	0x32a768
000000000032a6dc	mov	w8, #0x14
000000000032a6e0	str	w8, [sp, #0x8]
000000000032a6e4	add	x8, sp, #0x8
000000000032a6e8	str	x8, [sp, #0x58]
000000000032a6ec	adrp	x2, 848 ; 0x67a000
000000000032a6f0	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032a6f4	add	x1, sp, #0x8
000000000032a6f8	add	x3, sp, #0x58
000000000032a6fc	sub	x4, x29, #0x38
000000000032a700	mov	x0, x20
000000000032a704	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032a708	ldr	x8, [x0, #0x28]
000000000032a70c	ldrb	w8, [x8, #0x109]
000000000032a710	movi	d8, #0000000000000000
000000000032a714	cbz	w8, 0x32a770
000000000032a718	fcmp	d9, #0.0
000000000032a71c	b.le	0x32a770
000000000032a720	mov	w8, #0x14
000000000032a724	stur	w8, [x29, #-0x38]
000000000032a728	sub	x8, x29, #0x38
000000000032a72c	str	x8, [sp, #0x8]
000000000032a730	adrp	x2, 848 ; 0x67a000
000000000032a734	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032a738	sub	x1, x29, #0x38
000000000032a73c	add	x3, sp, #0x8
000000000032a740	add	x4, sp, #0x50
000000000032a744	mov	x0, x20
000000000032a748	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032a74c	ldr	x8, [x0, #0x28]
000000000032a750	add	x1, x8, #0x78
000000000032a754	add	x0, sp, #0x58
000000000032a758	bl	__ZN9CDVariantC1ERKS_
000000000032a75c	add	x0, sp, #0x58
000000000032a760	bl	__ZNK9CDVariant8AsDoubleEv
000000000032a764	fdiv	d8, d0, d9
000000000032a768	add	x0, sp, #0x58
000000000032a76c	bl	__ZN9CDVariantD1Ev
000000000032a770	mov	w8, #0x15
000000000032a774	str	w8, [sp, #0x58]
000000000032a778	add	x1, sp, #0x58
000000000032a77c	mov	x0, x19
000000000032a780	fmov	d0, d8
000000000032a784	bl	__ZN18CReactionComponent16SetPropertyValueERK12PropertyTyped
000000000032a788	ldp	x29, x30, [sp, #0xe0]
000000000032a78c	ldp	x20, x19, [sp, #0xd0]
000000000032a790	ldp	x22, x21, [sp, #0xc0]
000000000032a794	ldp	d9, d8, [sp, #0xb0]
000000000032a798	add	sp, sp, #0xf0
000000000032a79c	ret
000000000032a7a0	b	0x32a7c0
000000000032a7a4	mov	x19, x0
000000000032a7a8	add	x0, sp, #0x8
000000000032a7ac	bl	__ZN9CDVariantD1Ev
000000000032a7b0	b	0x32a7c4
000000000032a7b4	b	0x32a7c0
000000000032a7b8	b	0x32a7c0
000000000032a7bc	b	0x32a7c0
000000000032a7c0	mov	x19, x0
000000000032a7c4	add	x0, sp, #0x58
000000000032a7c8	bl	__ZN9CDVariantD1Ev
000000000032a7cc	mov	x0, x19
000000000032a7d0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CProduct::CalculateTheoreticalMoles()`

- **符号原名**：`__ZN8CProduct25CalculateTheoreticalMolesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：147 行

```asm
0000000000329f20	sub	sp, sp, #0xf0
0000000000329f24	stp	d9, d8, [sp, #0xb0]
0000000000329f28	stp	x22, x21, [sp, #0xc0]
0000000000329f2c	stp	x20, x19, [sp, #0xd0]
0000000000329f30	stp	x29, x30, [sp, #0xe0]
0000000000329f34	add	x29, sp, #0xe0
0000000000329f38	mov	x19, x0
0000000000329f3c	mov	w21, #0x10
0000000000329f40	str	w21, [sp, #0x8]
0000000000329f44	add	x20, x0, #0x20
0000000000329f48	add	x8, sp, #0x8
0000000000329f4c	str	x8, [sp, #0x58]
0000000000329f50	adrp	x2, 849 ; 0x67a000
0000000000329f54	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000329f58	sub	x22, x29, #0x38
0000000000329f5c	add	x1, sp, #0x8
0000000000329f60	add	x3, sp, #0x58
0000000000329f64	sub	x4, x29, #0x38
0000000000329f68	mov	x0, x20
0000000000329f6c	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000329f70	ldr	x8, [x0, #0x28]
0000000000329f74	ldrb	w8, [x8, #0x109]
0000000000329f78	cbz	w8, 0x329fc0
0000000000329f7c	stur	w21, [x29, #-0x38]
0000000000329f80	str	x22, [sp, #0x8]
0000000000329f84	adrp	x2, 849 ; 0x67a000
0000000000329f88	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000329f8c	sub	x1, x29, #0x38
0000000000329f90	add	x3, sp, #0x8
0000000000329f94	add	x4, sp, #0x50
0000000000329f98	mov	x0, x20
0000000000329f9c	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000329fa0	ldr	x8, [x0, #0x28]
0000000000329fa4	add	x1, x8, #0x78
0000000000329fa8	add	x0, sp, #0x58
0000000000329fac	bl	__ZN9CDVariantC1ERKS_
0000000000329fb0	add	x0, sp, #0x58
0000000000329fb4	bl	__ZNK9CDVariant8AsDoubleEv
0000000000329fb8	fmov	d8, d0
0000000000329fbc	b	0x32a0b0
0000000000329fc0	mov	w8, #0x5
0000000000329fc4	stur	w8, [x29, #-0x38]
0000000000329fc8	str	x22, [sp, #0x8]
0000000000329fcc	adrp	x2, 849 ; 0x67a000
0000000000329fd0	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000329fd4	sub	x1, x29, #0x38
0000000000329fd8	add	x3, sp, #0x8
0000000000329fdc	add	x4, sp, #0x50
0000000000329fe0	mov	x0, x20
0000000000329fe4	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000329fe8	ldr	x8, [x0, #0x28]
0000000000329fec	add	x1, x8, #0x78
0000000000329ff0	add	x0, sp, #0x58
0000000000329ff4	bl	__ZN9CDVariantC1ERKS_
0000000000329ff8	add	x0, sp, #0x58
0000000000329ffc	bl	__ZNK9CDVariant8AsDoubleEv
000000000032a000	fmov	d9, d0
000000000032a004	add	x0, sp, #0x58
000000000032a008	bl	__ZN9CDVariantD1Ev
000000000032a00c	movi	d8, #0000000000000000
000000000032a010	fcmp	d9, #0.0
000000000032a014	b.le	0x32a0b8
000000000032a018	mov	w8, #0x6
000000000032a01c	str	w8, [sp, #0x50]
000000000032a020	add	x8, sp, #0x50
000000000032a024	str	x8, [sp, #0x8]
000000000032a028	adrp	x2, 848 ; 0x67a000
000000000032a02c	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032a030	add	x1, sp, #0x50
000000000032a034	add	x3, sp, #0x8
000000000032a038	sub	x4, x29, #0x38
000000000032a03c	mov	x0, x20
000000000032a040	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032a044	ldr	x8, [x0, #0x28]
000000000032a048	add	x1, x8, #0x78
000000000032a04c	add	x0, sp, #0x58
000000000032a050	bl	__ZN9CDVariantC1ERKS_
000000000032a054	add	x0, sp, #0x58
000000000032a058	bl	__ZNK9CDVariant8AsDoubleEv
000000000032a05c	fmov	d8, d0
000000000032a060	mov	w8, #0x5
000000000032a064	str	w8, [sp, #0x4]
000000000032a068	add	x8, sp, #0x4
000000000032a06c	stur	x8, [x29, #-0x38]
000000000032a070	adrp	x2, 848 ; 0x67a000
000000000032a074	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032a078	add	x1, sp, #0x4
000000000032a07c	sub	x3, x29, #0x38
000000000032a080	sub	x4, x29, #0x40
000000000032a084	mov	x0, x20
000000000032a088	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032a08c	ldr	x8, [x0, #0x28]
000000000032a090	add	x1, x8, #0x78
000000000032a094	add	x0, sp, #0x8
000000000032a098	bl	__ZN9CDVariantC1ERKS_
000000000032a09c	add	x0, sp, #0x8
000000000032a0a0	bl	__ZNK9CDVariant8AsDoubleEv
000000000032a0a4	fmul	d8, d8, d0
000000000032a0a8	add	x0, sp, #0x8
000000000032a0ac	bl	__ZN9CDVariantD1Ev
000000000032a0b0	add	x0, sp, #0x58
000000000032a0b4	bl	__ZN9CDVariantD1Ev
000000000032a0b8	mov	w8, #0x16
000000000032a0bc	stur	w8, [x29, #-0x38]
000000000032a0c0	sub	x8, x29, #0x38
000000000032a0c4	str	x8, [sp, #0x8]
000000000032a0c8	adrp	x2, 848 ; 0x67a000
000000000032a0cc	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032a0d0	sub	x1, x29, #0x38
000000000032a0d4	add	x3, sp, #0x8
000000000032a0d8	add	x4, sp, #0x50
000000000032a0dc	mov	x0, x20
000000000032a0e0	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032a0e4	ldr	x8, [x0, #0x28]
000000000032a0e8	add	x1, x8, #0x78
000000000032a0ec	add	x0, sp, #0x58
000000000032a0f0	bl	__ZN9CDVariantC1ERKS_
000000000032a0f4	add	x0, sp, #0x58
000000000032a0f8	bl	__ZNK9CDVariant8AsDoubleEv
000000000032a0fc	fmul	d8, d8, d0
000000000032a100	add	x0, sp, #0x58
000000000032a104	bl	__ZN9CDVariantD1Ev
000000000032a108	mov	w8, #0x10
000000000032a10c	str	w8, [sp, #0x58]
000000000032a110	add	x1, sp, #0x58
000000000032a114	mov	x0, x19
000000000032a118	fmov	d0, d8
000000000032a11c	bl	__ZN18CReactionComponent16SetPropertyValueERK12PropertyTyped
000000000032a120	ldp	x29, x30, [sp, #0xe0]
000000000032a124	ldp	x20, x19, [sp, #0xd0]
000000000032a128	ldp	x22, x21, [sp, #0xc0]
000000000032a12c	ldp	d9, d8, [sp, #0xb0]
000000000032a130	add	sp, sp, #0xf0
000000000032a134	ret
000000000032a138	mov	x19, x0
000000000032a13c	add	x0, sp, #0x8
000000000032a140	bl	__ZN9CDVariantD1Ev
000000000032a144	b	0x32a15c
000000000032a148	b	0x32a158
000000000032a14c	b	0x32a158
000000000032a150	b	0x32a158
000000000032a154	b	0x32a158
000000000032a158	mov	x19, x0
000000000032a15c	add	x0, sp, #0x58
000000000032a160	bl	__ZN9CDVariantD1Ev
000000000032a164	mov	x0, x19
000000000032a168	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CProduct::CalculateProductMoles()`

- **符号原名**：`__ZN8CProduct21CalculateProductMolesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：109 行

```asm
000000000032a38c	sub	sp, sp, #0xf0
000000000032a390	stp	d9, d8, [sp, #0xb0]
000000000032a394	stp	x22, x21, [sp, #0xc0]
000000000032a398	stp	x20, x19, [sp, #0xd0]
000000000032a39c	stp	x29, x30, [sp, #0xe0]
000000000032a3a0	add	x29, sp, #0xe0
000000000032a3a4	mov	x19, x0
000000000032a3a8	mov	w8, #0x2
000000000032a3ac	stur	w8, [x29, #-0x38]
000000000032a3b0	add	x20, x0, #0x20
000000000032a3b4	sub	x8, x29, #0x38
000000000032a3b8	str	x8, [sp, #0x8]
000000000032a3bc	adrp	x2, 848 ; 0x67a000
000000000032a3c0	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032a3c4	add	x21, sp, #0x8
000000000032a3c8	sub	x1, x29, #0x38
000000000032a3cc	add	x3, sp, #0x8
000000000032a3d0	add	x4, sp, #0x50
000000000032a3d4	mov	x0, x20
000000000032a3d8	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032a3dc	ldr	x8, [x0, #0x28]
000000000032a3e0	add	x1, x8, #0x78
000000000032a3e4	add	x0, sp, #0x58
000000000032a3e8	bl	__ZN9CDVariantC1ERKS_
000000000032a3ec	add	x0, sp, #0x58
000000000032a3f0	bl	__ZNK9CDVariant8AsDoubleEv
000000000032a3f4	fmov	d8, d0
000000000032a3f8	add	x0, sp, #0x58
000000000032a3fc	bl	__ZN9CDVariantD1Ev
000000000032a400	mov	w8, #0x11
000000000032a404	str	w8, [sp, #0x8]
000000000032a408	str	x21, [sp, #0x58]
000000000032a40c	adrp	x2, 848 ; 0x67a000
000000000032a410	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032a414	add	x1, sp, #0x8
000000000032a418	add	x3, sp, #0x58
000000000032a41c	sub	x4, x29, #0x38
000000000032a420	mov	x0, x20
000000000032a424	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032a428	ldr	x8, [x0, #0x28]
000000000032a42c	ldrb	w8, [x8, #0x109]
000000000032a430	movi	d9, #0000000000000000
000000000032a434	cbz	w8, 0x32a4e4
000000000032a438	fcmp	d8, #0.0
000000000032a43c	b.le	0x32a4e4
000000000032a440	mov	w8, #0x11
000000000032a444	str	w8, [sp, #0x50]
000000000032a448	add	x8, sp, #0x50
000000000032a44c	str	x8, [sp, #0x8]
000000000032a450	adrp	x2, 848 ; 0x67a000
000000000032a454	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032a458	add	x1, sp, #0x50
000000000032a45c	add	x3, sp, #0x8
000000000032a460	sub	x4, x29, #0x38
000000000032a464	mov	x0, x20
000000000032a468	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032a46c	ldr	x8, [x0, #0x28]
000000000032a470	add	x1, x8, #0x78
000000000032a474	add	x0, sp, #0x58
000000000032a478	bl	__ZN9CDVariantC1ERKS_
000000000032a47c	add	x0, sp, #0x58
000000000032a480	bl	__ZNK9CDVariant8AsDoubleEv
000000000032a484	fmov	d9, d0
000000000032a488	mov	w8, #0x12
000000000032a48c	str	w8, [sp, #0x4]
000000000032a490	add	x8, sp, #0x4
000000000032a494	stur	x8, [x29, #-0x38]
000000000032a498	adrp	x2, 848 ; 0x67a000
000000000032a49c	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032a4a0	add	x1, sp, #0x4
000000000032a4a4	sub	x3, x29, #0x38
000000000032a4a8	sub	x4, x29, #0x40
000000000032a4ac	mov	x0, x20
000000000032a4b0	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032a4b4	ldr	x8, [x0, #0x28]
000000000032a4b8	add	x1, x8, #0x78
000000000032a4bc	add	x0, sp, #0x8
000000000032a4c0	bl	__ZN9CDVariantC1ERKS_
000000000032a4c4	add	x0, sp, #0x8
000000000032a4c8	bl	__ZNK9CDVariant8AsDoubleEv
000000000032a4cc	fdiv	d1, d9, d8
000000000032a4d0	fmul	d9, d1, d0
000000000032a4d4	add	x0, sp, #0x8
000000000032a4d8	bl	__ZN9CDVariantD1Ev
000000000032a4dc	add	x0, sp, #0x58
000000000032a4e0	bl	__ZN9CDVariantD1Ev
000000000032a4e4	mov	w8, #0x14
000000000032a4e8	str	w8, [sp, #0x58]
000000000032a4ec	add	x1, sp, #0x58
000000000032a4f0	mov	x0, x19
000000000032a4f4	fmov	d0, d9
000000000032a4f8	bl	__ZN18CReactionComponent16SetPropertyValueERK12PropertyTyped
000000000032a4fc	ldp	x29, x30, [sp, #0xe0]
000000000032a500	ldp	x20, x19, [sp, #0xd0]
000000000032a504	ldp	x22, x21, [sp, #0xc0]
000000000032a508	ldp	d9, d8, [sp, #0xb0]
000000000032a50c	add	sp, sp, #0xf0
000000000032a510	ret
000000000032a514	mov	x19, x0
000000000032a518	add	x0, sp, #0x8
000000000032a51c	bl	__ZN9CDVariantD1Ev
000000000032a520	b	0x32a530
000000000032a524	b	0x32a52c
000000000032a528	b	0x32a52c
000000000032a52c	mov	x19, x0
000000000032a530	add	x0, sp, #0x58
000000000032a534	bl	__ZN9CDVariantD1Ev
000000000032a538	mov	x0, x19
000000000032a53c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CProduct::OnPropertyChange(PropertyType const&)`

- **符号原名**：`__ZN8CProduct16OnPropertyChangeERK12PropertyType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：108 行

```asm
0000000000329d70	sub	sp, sp, #0x30
0000000000329d74	stp	x20, x19, [sp, #0x10]
0000000000329d78	stp	x29, x30, [sp, #0x20]
0000000000329d7c	add	x29, sp, #0x20
0000000000329d80	mov	x20, x1
0000000000329d84	mov	x19, x0
0000000000329d88	ldr	w9, [x1]
0000000000329d8c	sub	w8, w9, #0xf
0000000000329d90	cmp	w8, #0x6
0000000000329d94	b.hi	0x329db8
0000000000329d98	adrp	x9, 622 ; 0x597000
0000000000329d9c	add	x9, x9, #0x34d
0000000000329da0	adr	x10, #16
0000000000329da4	ldrb	w11, [x9, x8]
0000000000329da8	add	x10, x10, x11, lsl #2
0000000000329dac	br	x10
0000000000329db0	mov	w8, #0x10
0000000000329db4	b	0x329e3c
0000000000329db8	cmp	w9, #0x2
0000000000329dbc	b.ne	0x329e50
0000000000329dc0	mov	w8, #0x10
0000000000329dc4	str	w8, [sp, #0xc]
0000000000329dc8	add	x1, sp, #0xc
0000000000329dcc	mov	x0, x19
0000000000329dd0	mov	w2, #0x0
0000000000329dd4	bl	__ZN18CReactionComponent13ClearPropertyERK12PropertyTypeb
0000000000329dd8	mov	w8, #0xf
0000000000329ddc	str	w8, [sp, #0xc]
0000000000329de0	add	x1, sp, #0xc
0000000000329de4	mov	x0, x19
0000000000329de8	mov	w2, #0x0
0000000000329dec	bl	__ZN18CReactionComponent13ClearPropertyERK12PropertyTypeb
0000000000329df0	mov	w8, #0x13
0000000000329df4	str	w8, [sp, #0xc]
0000000000329df8	add	x1, sp, #0xc
0000000000329dfc	mov	x0, x19
0000000000329e00	mov	w2, #0x0
0000000000329e04	bl	__ZN18CReactionComponent13ClearPropertyERK12PropertyTypeb
0000000000329e08	mov	w8, #0x14
0000000000329e0c	b	0x329e3c
0000000000329e10	mov	w8, #0xf
0000000000329e14	b	0x329e3c
0000000000329e18	mov	w8, #0x14
0000000000329e1c	b	0x329e24
0000000000329e20	mov	w8, #0x13
0000000000329e24	str	w8, [sp, #0xc]
0000000000329e28	add	x1, sp, #0xc
0000000000329e2c	mov	x0, x19
0000000000329e30	mov	w2, #0x0
0000000000329e34	bl	__ZN18CReactionComponent13ClearPropertyERK12PropertyTypeb
0000000000329e38	mov	w8, #0x15
0000000000329e3c	str	w8, [sp, #0xc]
0000000000329e40	add	x1, sp, #0xc
0000000000329e44	mov	x0, x19
0000000000329e48	mov	w2, #0x0
0000000000329e4c	bl	__ZN18CReactionComponent13ClearPropertyERK12PropertyTypeb
0000000000329e50	mov	x0, x19
0000000000329e54	bl	__ZN8CProduct25CalculateTheoreticalMolesEv
0000000000329e58	mov	x0, x19
0000000000329e5c	bl	__ZN8CProduct24CalculateTheoreticalMassEv
0000000000329e60	mov	x0, x19
0000000000329e64	bl	__ZN8CProduct20CalculateProductMassEv
0000000000329e68	mov	x0, x19
0000000000329e6c	bl	__ZN8CProduct21CalculateProductMolesEv
0000000000329e70	mov	x0, x19
0000000000329e74	bl	__ZN8CProduct21CalculatePercentYieldEv
0000000000329e78	ldr	w8, [x20]
0000000000329e7c	sub	w8, w8, #0xf
0000000000329e80	cmp	w8, #0x6
0000000000329e84	b.hi	0x329f08
0000000000329e88	adrp	x9, 622 ; 0x597000
0000000000329e8c	add	x9, x9, #0x354
0000000000329e90	adr	x10, #16
0000000000329e94	ldrb	w11, [x9, x8]
0000000000329e98	add	x10, x10, x11, lsl #2
0000000000329e9c	br	x10
0000000000329ea0	mov	w8, #0x10
0000000000329ea4	b	0x329ef4
0000000000329ea8	mov	w8, #0xf
0000000000329eac	b	0x329ef4
0000000000329eb0	mov	w8, #0x14
0000000000329eb4	b	0x329ebc
0000000000329eb8	mov	w8, #0x13
0000000000329ebc	str	w8, [sp, #0xc]
0000000000329ec0	add	x1, sp, #0xc
0000000000329ec4	mov	x0, x19
0000000000329ec8	mov	w2, #0x0
0000000000329ecc	bl	__ZN18CReactionComponent13ClearPropertyERK12PropertyTypeb
0000000000329ed0	mov	w8, #0x15
0000000000329ed4	b	0x329ef4
0000000000329ed8	mov	w8, #0x13
0000000000329edc	str	w8, [sp, #0xc]
0000000000329ee0	add	x1, sp, #0xc
0000000000329ee4	mov	x0, x19
0000000000329ee8	mov	w2, #0x0
0000000000329eec	bl	__ZN18CReactionComponent13ClearPropertyERK12PropertyTypeb
0000000000329ef0	mov	w8, #0x14
0000000000329ef4	str	w8, [sp, #0xc]
0000000000329ef8	add	x1, sp, #0xc
0000000000329efc	mov	x0, x19
0000000000329f00	mov	w2, #0x0
0000000000329f04	bl	__ZN18CReactionComponent13ClearPropertyERK12PropertyTypeb
0000000000329f08	mov	x0, x19
0000000000329f0c	bl	__ZN18CReactionComponent11SetMaxWidthEv
0000000000329f10	ldp	x29, x30, [sp, #0x20]
0000000000329f14	ldp	x20, x19, [sp, #0x10]
0000000000329f18	add	sp, sp, #0x30
0000000000329f1c	ret
```

### `CProduct::CProduct(CDStoichiometryGrid const*, CDObject const*, int)`

- **符号原名**：`__ZN8CProductC2EPK19CDStoichiometryGridPK8CDObjecti`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：107 行

```asm
00000000003298b0	sub	sp, sp, #0x30
00000000003298b4	stp	x20, x19, [sp, #0x10]
00000000003298b8	stp	x29, x30, [sp, #0x20]
00000000003298bc	add	x29, sp, #0x20
00000000003298c0	mov	x20, x2
00000000003298c4	mov	x19, x0
00000000003298c8	mov	x2, x3
00000000003298cc	bl	__ZN18CReactionComponentC2EPK19CDStoichiometryGridi
00000000003298d0	adrp	x8, 884 ; 0x69d000
00000000003298d4	add	x8, x8, #0xf0
00000000003298d8	str	x8, [x0]
00000000003298dc	mov	x1, x20
00000000003298e0	mov	w2, #0x0
00000000003298e4	bl	__ZN18CReactionComponent19AddCommonPropertiesEPK8CDObjectb
00000000003298e8	mov	w8, #0x6
00000000003298ec	str	w8, [sp, #0xc]
00000000003298f0	add	x1, sp, #0xc
00000000003298f4	fmov	d0, #1.00000000
00000000003298f8	mov	x0, x19
00000000003298fc	mov	w2, #0x0
0000000000329900	mov	w3, #0x0
0000000000329904	bl	__ZN18CReactionComponent11AddPropertyERK12PropertyTypedbb
0000000000329908	mov	w8, #0x16
000000000032990c	str	w8, [sp, #0xc]
0000000000329910	add	x1, sp, #0xc
0000000000329914	fmov	d0, #1.00000000
0000000000329918	mov	x0, x19
000000000032991c	mov	w2, #0x0
0000000000329920	mov	w3, #0x0
0000000000329924	bl	__ZN18CReactionComponent11AddPropertyERK12PropertyTypedbb
0000000000329928	mov	w8, #0xf
000000000032992c	str	w8, [sp, #0xc]
0000000000329930	add	x1, sp, #0xc
0000000000329934	movi	d0, #0000000000000000
0000000000329938	mov	x0, x19
000000000032993c	mov	w2, #0x1
0000000000329940	mov	w3, #0x0
0000000000329944	bl	__ZN18CReactionComponent11AddPropertyERK12PropertyTypedbb
0000000000329948	mov	w8, #0x10
000000000032994c	str	w8, [sp, #0xc]
0000000000329950	add	x1, sp, #0xc
0000000000329954	movi	d0, #0000000000000000
0000000000329958	mov	x0, x19
000000000032995c	mov	w2, #0x1
0000000000329960	mov	w3, #0x0
0000000000329964	bl	__ZN18CReactionComponent11AddPropertyERK12PropertyTypedbb
0000000000329968	mov	w8, #0x11
000000000032996c	str	w8, [sp, #0xc]
0000000000329970	add	x1, sp, #0xc
0000000000329974	movi	d0, #0000000000000000
0000000000329978	mov	x0, x19
000000000032997c	mov	w2, #0x0
0000000000329980	mov	w3, #0x0
0000000000329984	bl	__ZN18CReactionComponent11AddPropertyERK12PropertyTypedbb
0000000000329988	mov	w8, #0x12
000000000032998c	str	w8, [sp, #0xc]
0000000000329990	add	x1, sp, #0xc
0000000000329994	fmov	d0, #1.00000000
0000000000329998	mov	x0, x19
000000000032999c	mov	w2, #0x0
00000000003299a0	mov	w3, #0x0
00000000003299a4	bl	__ZN18CReactionComponent11AddPropertyERK12PropertyTypedbb
00000000003299a8	mov	w8, #0x13
00000000003299ac	str	w8, [sp, #0xc]
00000000003299b0	add	x1, sp, #0xc
00000000003299b4	movi	d0, #0000000000000000
00000000003299b8	mov	x0, x19
00000000003299bc	mov	w2, #0x1
00000000003299c0	mov	w3, #0x0
00000000003299c4	bl	__ZN18CReactionComponent11AddPropertyERK12PropertyTypedbb
00000000003299c8	mov	w8, #0x14
00000000003299cc	str	w8, [sp, #0xc]
00000000003299d0	add	x1, sp, #0xc
00000000003299d4	movi	d0, #0000000000000000
00000000003299d8	mov	x0, x19
00000000003299dc	mov	w2, #0x1
00000000003299e0	mov	w3, #0x0
00000000003299e4	bl	__ZN18CReactionComponent11AddPropertyERK12PropertyTypedbb
00000000003299e8	mov	w8, #0x15
00000000003299ec	str	w8, [sp, #0xc]
00000000003299f0	add	x1, sp, #0xc
00000000003299f4	movi	d0, #0000000000000000
00000000003299f8	mov	x0, x19
00000000003299fc	mov	w2, #0x1
0000000000329a00	mov	w3, #0x0
0000000000329a04	bl	__ZN18CReactionComponent11AddPropertyERK12PropertyTypedbb
0000000000329a08	mov	x0, x19
0000000000329a0c	bl	__ZN18CReactionComponent11SetMaxWidthEv
0000000000329a10	mov	x0, x19
0000000000329a14	ldp	x29, x30, [sp, #0x20]
0000000000329a18	ldp	x20, x19, [sp, #0x10]
0000000000329a1c	add	sp, sp, #0x30
0000000000329a20	ret
0000000000329a24	b	0x329a48
0000000000329a28	b	0x329a48
0000000000329a2c	b	0x329a48
0000000000329a30	b	0x329a48
0000000000329a34	b	0x329a48
0000000000329a38	b	0x329a48
0000000000329a3c	b	0x329a48
0000000000329a40	b	0x329a48
0000000000329a44	b	0x329a48
0000000000329a48	mov	x20, x0
0000000000329a4c	mov	x0, x19
0000000000329a50	bl	__ZN18CReactionComponentD2Ev
0000000000329a54	mov	x0, x20
0000000000329a58	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CProduct::CalculateTheoreticalMass()`

- **符号原名**：`__ZN8CProduct24CalculateTheoreticalMassEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：68 行

```asm
000000000032a16c	sub	sp, sp, #0xe0
000000000032a170	stp	d9, d8, [sp, #0xb0]
000000000032a174	stp	x20, x19, [sp, #0xc0]
000000000032a178	stp	x29, x30, [sp, #0xd0]
000000000032a17c	add	x29, sp, #0xd0
000000000032a180	mov	x19, x0
000000000032a184	mov	w8, #0x10
000000000032a188	str	w8, [sp, #0x54]
000000000032a18c	add	x20, x0, #0x20
000000000032a190	add	x8, sp, #0x54
000000000032a194	str	x8, [sp, #0x8]
000000000032a198	adrp	x2, 848 ; 0x67a000
000000000032a19c	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032a1a0	add	x1, sp, #0x54
000000000032a1a4	add	x3, sp, #0x8
000000000032a1a8	sub	x4, x29, #0x28
000000000032a1ac	mov	x0, x20
000000000032a1b0	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032a1b4	ldr	x8, [x0, #0x28]
000000000032a1b8	add	x1, x8, #0x78
000000000032a1bc	add	x0, sp, #0x58
000000000032a1c0	bl	__ZN9CDVariantC1ERKS_
000000000032a1c4	add	x0, sp, #0x58
000000000032a1c8	bl	__ZNK9CDVariant8AsDoubleEv
000000000032a1cc	fmov	d8, d0
000000000032a1d0	mov	w8, #0x2
000000000032a1d4	str	w8, [sp, #0x4]
000000000032a1d8	add	x8, sp, #0x4
000000000032a1dc	stur	x8, [x29, #-0x28]
000000000032a1e0	adrp	x2, 848 ; 0x67a000
000000000032a1e4	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032a1e8	add	x1, sp, #0x4
000000000032a1ec	sub	x3, x29, #0x28
000000000032a1f0	sub	x4, x29, #0x30
000000000032a1f4	mov	x0, x20
000000000032a1f8	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032a1fc	ldr	x8, [x0, #0x28]
000000000032a200	add	x1, x8, #0x78
000000000032a204	add	x0, sp, #0x8
000000000032a208	bl	__ZN9CDVariantC1ERKS_
000000000032a20c	add	x0, sp, #0x8
000000000032a210	bl	__ZNK9CDVariant8AsDoubleEv
000000000032a214	fmul	d8, d8, d0
000000000032a218	add	x0, sp, #0x8
000000000032a21c	bl	__ZN9CDVariantD1Ev
000000000032a220	add	x0, sp, #0x58
000000000032a224	bl	__ZN9CDVariantD1Ev
000000000032a228	mov	w8, #0xf
000000000032a22c	str	w8, [sp, #0x58]
000000000032a230	add	x1, sp, #0x58
000000000032a234	mov	x0, x19
000000000032a238	fmov	d0, d8
000000000032a23c	bl	__ZN18CReactionComponent16SetPropertyValueERK12PropertyTyped
000000000032a240	ldp	x29, x30, [sp, #0xd0]
000000000032a244	ldp	x20, x19, [sp, #0xc0]
000000000032a248	ldp	d9, d8, [sp, #0xb0]
000000000032a24c	add	sp, sp, #0xe0
000000000032a250	ret
000000000032a254	mov	x19, x0
000000000032a258	add	x0, sp, #0x8
000000000032a25c	bl	__ZN9CDVariantD1Ev
000000000032a260	b	0x32a26c
000000000032a264	b	0x32a268
000000000032a268	mov	x19, x0
000000000032a26c	add	x0, sp, #0x58
000000000032a270	bl	__ZN9CDVariantD1Ev
000000000032a274	mov	x0, x19
000000000032a278	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CProduct::CalculateProductMass()`

- **符号原名**：`__ZN8CProduct20CalculateProductMassEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：68 行

```asm
000000000032a27c	sub	sp, sp, #0xe0
000000000032a280	stp	d9, d8, [sp, #0xb0]
000000000032a284	stp	x20, x19, [sp, #0xc0]
000000000032a288	stp	x29, x30, [sp, #0xd0]
000000000032a28c	add	x29, sp, #0xd0
000000000032a290	mov	x19, x0
000000000032a294	mov	w8, #0x11
000000000032a298	str	w8, [sp, #0x54]
000000000032a29c	add	x20, x0, #0x20
000000000032a2a0	add	x8, sp, #0x54
000000000032a2a4	str	x8, [sp, #0x8]
000000000032a2a8	adrp	x2, 848 ; 0x67a000
000000000032a2ac	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032a2b0	add	x1, sp, #0x54
000000000032a2b4	add	x3, sp, #0x8
000000000032a2b8	sub	x4, x29, #0x28
000000000032a2bc	mov	x0, x20
000000000032a2c0	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032a2c4	ldr	x8, [x0, #0x28]
000000000032a2c8	add	x1, x8, #0x78
000000000032a2cc	add	x0, sp, #0x58
000000000032a2d0	bl	__ZN9CDVariantC1ERKS_
000000000032a2d4	add	x0, sp, #0x58
000000000032a2d8	bl	__ZNK9CDVariant8AsDoubleEv
000000000032a2dc	fmov	d8, d0
000000000032a2e0	mov	w8, #0x12
000000000032a2e4	str	w8, [sp, #0x4]
000000000032a2e8	add	x8, sp, #0x4
000000000032a2ec	stur	x8, [x29, #-0x28]
000000000032a2f0	adrp	x2, 848 ; 0x67a000
000000000032a2f4	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032a2f8	add	x1, sp, #0x4
000000000032a2fc	sub	x3, x29, #0x28
000000000032a300	sub	x4, x29, #0x30
000000000032a304	mov	x0, x20
000000000032a308	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032a30c	ldr	x8, [x0, #0x28]
000000000032a310	add	x1, x8, #0x78
000000000032a314	add	x0, sp, #0x8
000000000032a318	bl	__ZN9CDVariantC1ERKS_
000000000032a31c	add	x0, sp, #0x8
000000000032a320	bl	__ZNK9CDVariant8AsDoubleEv
000000000032a324	fmul	d8, d8, d0
000000000032a328	add	x0, sp, #0x8
000000000032a32c	bl	__ZN9CDVariantD1Ev
000000000032a330	add	x0, sp, #0x58
000000000032a334	bl	__ZN9CDVariantD1Ev
000000000032a338	mov	w8, #0x13
000000000032a33c	str	w8, [sp, #0x58]
000000000032a340	add	x1, sp, #0x58
000000000032a344	mov	x0, x19
000000000032a348	fmov	d0, d8
000000000032a34c	bl	__ZN18CReactionComponent16SetPropertyValueERK12PropertyTyped
000000000032a350	ldp	x29, x30, [sp, #0xd0]
000000000032a354	ldp	x20, x19, [sp, #0xc0]
000000000032a358	ldp	d9, d8, [sp, #0xb0]
000000000032a35c	add	sp, sp, #0xe0
000000000032a360	ret
000000000032a364	mov	x19, x0
000000000032a368	add	x0, sp, #0x8
000000000032a36c	bl	__ZN9CDVariantD1Ev
000000000032a370	b	0x32a37c
000000000032a374	b	0x32a378
000000000032a378	mov	x19, x0
000000000032a37c	add	x0, sp, #0x58
000000000032a380	bl	__ZN9CDVariantD1Ev
000000000032a384	mov	x0, x19
000000000032a388	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CProduct::~CProduct()`

- **符号原名**：`__ZN8CProductD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000330278	stp	x29, x30, [sp, #-0x10]!
000000000033027c	mov	x29, sp
0000000000330280	bl	__ZN18CReactionComponentD2Ev
0000000000330284	ldp	x29, x30, [sp], #0x10
0000000000330288	b	0x5759a4 ; symbol stub for: __ZdlPv
```

