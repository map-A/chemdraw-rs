# 类反汇编规范：`NamedStructureBase`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `NamedStructureBase::NamedStructureBase()` | 75 | Complex |
| `NamedStructureBase::NamedStructureBase()` | 1 | Trivial/Inline |
| `NamedStructureBase::~NamedStructureBase()` | 13 | Medium |
| `NamedStructureBase::~NamedStructureBase()` | 13 | Medium |
| `NamedStructureBase::~NamedStructureBase()` | 14 | Medium |
| `NamedStructureBase::getAttributeID(char const*) const` | 19 | Medium |
| `NamedStructureBase::getAttributeValue(CDXObject*, int) const` | 23 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `NamedStructureBase::NamedStructureBase()`

- **符号原名**：`__ZN18NamedStructureBaseC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：75 行

```asm
00000000002b9024	sub	sp, sp, #0x50
00000000002b9028	stp	x22, x21, [sp, #0x20]
00000000002b902c	stp	x20, x19, [sp, #0x30]
00000000002b9030	stp	x29, x30, [sp, #0x40]
00000000002b9034	add	x29, sp, #0x40
00000000002b9038	mov	x19, x0
00000000002b903c	bl	__ZN25StructXMLParserTranslator13GetTranslatorEv
00000000002b9040	adrp	x1, 1047 ; 0x6d0000
00000000002b9044	add	x1, x1, #0xcb0
00000000002b9048	mov	x0, x19
00000000002b904c	bl	0x574948 ; symbol stub for: __ZN9XMLParserC2EP21XMLObjectIDTranslator
00000000002b9050	adrp	x8, 993 ; 0x69a000
00000000002b9054	add	x8, x8, #0xc30
00000000002b9058	mov	x9, x19
00000000002b905c	str	xzr, [x9, #0xb0]!
00000000002b9060	str	x8, [x19]
00000000002b9064	mov	x20, x19
00000000002b9068	str	x9, [x20, #0xa8]!
00000000002b906c	str	xzr, [x19, #0xb8]
00000000002b9070	add	x21, x19, #0x18
00000000002b9074	mov	x0, x21
00000000002b9078	bl	0x573340 ; symbol stub for: __Z23CDXAddStandardFactoriesR16CDXObjectFactory
00000000002b907c	adrp	x2, 0 ; 0x2b9000
00000000002b9080	add	x2, x2, #0x150
00000000002b9084	mov	x0, x21
00000000002b9088	mov	w1, #0x3e8
00000000002b908c	bl	0x573b20 ; symbol stub for: __ZN16CDXObjectFactory10AddFactoryEtPFP9CDXObjecttiE
00000000002b9090	adrp	x2, 0 ; 0x2b9000
00000000002b9094	add	x2, x2, #0x150
00000000002b9098	mov	x0, x21
00000000002b909c	mov	w1, #0x3e9
00000000002b90a0	bl	0x573b20 ; symbol stub for: __ZN16CDXObjectFactory10AddFactoryEtPFP9CDXObjecttiE
00000000002b90a4	adrp	x8, 864 ; 0x619000
00000000002b90a8	add	x8, x8, #0xfb7 ; literal pool for: "name"
00000000002b90ac	str	x8, [sp, #0x8]
00000000002b90b0	add	x21, sp, #0x8
00000000002b90b4	str	x21, [sp, #0x18]
00000000002b90b8	adrp	x2, 961 ; 0x67a000
00000000002b90bc	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000002b90c0	add	x1, sp, #0x8
00000000002b90c4	add	x3, sp, #0x18
00000000002b90c8	add	x4, sp, #0x10
00000000002b90cc	mov	x0, x20
00000000002b90d0	bl	__ZNSt3__16__treeINS_12__value_typeIPKctEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000002b90d4	mov	w8, #0x7d0
00000000002b90d8	strh	w8, [x0, #0x28]
00000000002b90dc	adrp	x8, 864 ; 0x619000
00000000002b90e0	add	x8, x8, #0xfbc ; literal pool for: "smiles"
00000000002b90e4	str	x8, [sp, #0x8]
00000000002b90e8	str	x21, [sp, #0x18]
00000000002b90ec	adrp	x2, 961 ; 0x67a000
00000000002b90f0	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000002b90f4	add	x1, sp, #0x8
00000000002b90f8	add	x3, sp, #0x18
00000000002b90fc	add	x4, sp, #0x10
00000000002b9100	mov	x0, x20
00000000002b9104	bl	__ZNSt3__16__treeINS_12__value_typeIPKctEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000002b9108	mov	w8, #0x7d1
00000000002b910c	strh	w8, [x0, #0x28]
00000000002b9110	mov	x0, x19
00000000002b9114	ldp	x29, x30, [sp, #0x40]
00000000002b9118	ldp	x20, x19, [sp, #0x30]
00000000002b911c	ldp	x22, x21, [sp, #0x20]
00000000002b9120	add	sp, sp, #0x50
00000000002b9124	ret
00000000002b9128	b	0x2b9130
00000000002b912c	b	0x2b9130
00000000002b9130	mov	x21, x0
00000000002b9134	ldr	x1, [x19, #0xb0]
00000000002b9138	mov	x0, x20
00000000002b913c	bl	__ZNSt3__16__treeINS_12__value_typeIPKctEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000002b9140	mov	x0, x19
00000000002b9144	bl	0x574954 ; symbol stub for: __ZN9XMLParserD2Ev
00000000002b9148	mov	x0, x21
00000000002b914c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `NamedStructureBase::getAttributeValue(CDXObject*, int) const`

- **符号原名**：`__ZNK18NamedStructureBase17getAttributeValueEP9CDXObjecti`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
00000000002b933c	stp	x20, x19, [sp, #-0x20]!
00000000002b9340	stp	x29, x30, [sp, #0x10]
00000000002b9344	add	x29, sp, #0x10
00000000002b9348	mov	x0, x1
00000000002b934c	mov	x19, x8
00000000002b9350	stp	xzr, xzr, [x8]
00000000002b9354	str	xzr, [x8, #0x10]
00000000002b9358	mov	x1, x2
00000000002b935c	bl	__ZNK9CDXObject12GetAttributeE10CDXDatumID
00000000002b9360	cbz	x0, 0x2b9370
00000000002b9364	ldp	x1, x2, [x0]
00000000002b9368	mov	x0, x19
00000000002b936c	bl	0x5754b8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKcm
00000000002b9370	ldp	x29, x30, [sp, #0x10]
00000000002b9374	ldp	x20, x19, [sp], #0x20
00000000002b9378	ret
00000000002b937c	mov	x20, x0
00000000002b9380	ldrsb	w8, [x19, #0x17]
00000000002b9384	tbz	w8, #0x1f, 0x2b9390
00000000002b9388	ldr	x0, [x19]
00000000002b938c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002b9390	mov	x0, x20
00000000002b9394	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `NamedStructureBase::getAttributeID(char const*) const`

- **符号原名**：`__ZNK18NamedStructureBase14getAttributeIDEPKc`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
00000000002b92f0	sub	sp, sp, #0x30
00000000002b92f4	stp	x20, x19, [sp, #0x10]
00000000002b92f8	stp	x29, x30, [sp, #0x20]
00000000002b92fc	add	x29, sp, #0x20
00000000002b9300	mov	x19, x0
00000000002b9304	str	x1, [sp, #0x8]
00000000002b9308	add	x0, x0, #0xa8
00000000002b930c	add	x1, sp, #0x8
00000000002b9310	bl	__ZNKSt3__16__treeINS_12__value_typeIPKctEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE4findIS3_EENS_21__tree_const_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEERKT_
00000000002b9314	add	x8, x19, #0xb0
00000000002b9318	cmp	x8, x0
00000000002b931c	b.eq	0x2b9328
00000000002b9320	ldrh	w0, [x0, #0x28]
00000000002b9324	b	0x2b932c
00000000002b9328	mov	w0, #0x0
00000000002b932c	ldp	x29, x30, [sp, #0x20]
00000000002b9330	ldp	x20, x19, [sp, #0x10]
00000000002b9334	add	sp, sp, #0x30
00000000002b9338	ret
```

### `NamedStructureBase::~NamedStructureBase()`

- **符号原名**：`__ZN18NamedStructureBaseD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
00000000002b92b8	stp	x20, x19, [sp, #-0x20]!
00000000002b92bc	stp	x29, x30, [sp, #0x10]
00000000002b92c0	add	x29, sp, #0x10
00000000002b92c4	mov	x19, x0
00000000002b92c8	adrp	x8, 993 ; 0x69a000
00000000002b92cc	add	x8, x8, #0xc30
00000000002b92d0	str	x8, [x0], #0xa8
00000000002b92d4	ldr	x1, [x19, #0xb0]
00000000002b92d8	bl	__ZNSt3__16__treeINS_12__value_typeIPKctEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000002b92dc	mov	x0, x19
00000000002b92e0	bl	0x574954 ; symbol stub for: __ZN9XMLParserD2Ev
00000000002b92e4	ldp	x29, x30, [sp, #0x10]
00000000002b92e8	ldp	x20, x19, [sp], #0x20
00000000002b92ec	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `NamedStructureBase::~NamedStructureBase()`

- **符号原名**：`__ZN18NamedStructureBaseD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
00000000002b9250	stp	x20, x19, [sp, #-0x20]!
00000000002b9254	stp	x29, x30, [sp, #0x10]
00000000002b9258	add	x29, sp, #0x10
00000000002b925c	mov	x19, x0
00000000002b9260	adrp	x8, 993 ; 0x69a000
00000000002b9264	add	x8, x8, #0xc30
00000000002b9268	str	x8, [x0], #0xa8
00000000002b926c	ldr	x1, [x19, #0xb0]
00000000002b9270	bl	__ZNSt3__16__treeINS_12__value_typeIPKctEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000002b9274	mov	x0, x19
00000000002b9278	ldp	x29, x30, [sp, #0x10]
00000000002b927c	ldp	x20, x19, [sp], #0x20
00000000002b9280	b	0x574954 ; symbol stub for: __ZN9XMLParserD2Ev
```

### `NamedStructureBase::~NamedStructureBase()`

- **符号原名**：`__ZN18NamedStructureBaseD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
00000000002b9284	stp	x20, x19, [sp, #-0x20]!
00000000002b9288	stp	x29, x30, [sp, #0x10]
00000000002b928c	add	x29, sp, #0x10
00000000002b9290	mov	x19, x0
00000000002b9294	adrp	x8, 993 ; 0x69a000
00000000002b9298	add	x8, x8, #0xc30
00000000002b929c	str	x8, [x0], #0xa8
00000000002b92a0	ldr	x1, [x19, #0xb0]
00000000002b92a4	bl	__ZNSt3__16__treeINS_12__value_typeIPKctEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000002b92a8	mov	x0, x19
00000000002b92ac	ldp	x29, x30, [sp, #0x10]
00000000002b92b0	ldp	x20, x19, [sp], #0x20
00000000002b92b4	b	0x574954 ; symbol stub for: __ZN9XMLParserD2Ev
```

