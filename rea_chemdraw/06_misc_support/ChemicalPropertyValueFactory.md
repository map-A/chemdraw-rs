# 类反汇编规范：`ChemicalPropertyValueFactory`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ChemicalPropertyValueFactory::~ChemicalPropertyValueFactory()` | 1 | Trivial/Inline |
| `ChemicalPropertyValueFactory::~ChemicalPropertyValueFactory()` | 1 | Trivial/Inline |
| `ChemicalPropertyValueFactory::~ChemicalPropertyValueFactory()` | 1 | Trivial/Inline |
| `ChemicalPropertyValueFactory::GetSupportedTypes() const` | 201 | Complex |
| `ChemicalPropertyValueFactory::MakeChemicalPropertyValueForTypes(std::__1::set<CDXChemicalPropertyType, std::__1::less<CDXChemicalPropertyType>, std::__1::allocator<CDXChemicalPropertyType>> const&) const` | 77 | Complex |
| `ChemicalPropertyValueFactory::MakeChemicalPropertyValueForType(CDXChemicalPropertyType) const` | 311 | Complex |
| `ChemicalPropertyValueFactory::SetSharedFactory(ChemicalPropertyValueFactory const&)` | 3 | Trivial/Inline |
| `ChemicalPropertyValueFactory::GetSharedFactory()` | 3 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ChemicalPropertyValueFactory::MakeChemicalPropertyValueForType(CDXChemicalPropertyType) const`

- **符号原名**：`__ZNK28ChemicalPropertyValueFactory32MakeChemicalPropertyValueForTypeE23CDXChemicalPropertyType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：311 行

```asm
00000000003acd84	sub	sp, sp, #0x60
00000000003acd88	stp	x22, x21, [sp, #0x30]
00000000003acd8c	stp	x20, x19, [sp, #0x40]
00000000003acd90	stp	x29, x30, [sp, #0x50]
00000000003acd94	add	x29, sp, #0x50
00000000003acd98	mov	x21, x1
00000000003acd9c	mov	x20, x8
00000000003acda0	add	x19, sp, #0x18
00000000003acda4	add	x8, sp, #0x18
00000000003acda8	bl	__ZNK28ChemicalPropertyValueFactory17GetSupportedTypesEv
00000000003acdac	ldr	x1, [sp, #0x20]
00000000003acdb0	cbz	x1, 0x3ace00
00000000003acdb4	add	x8, x19, #0x8
00000000003acdb8	mov	x12, x8
00000000003acdbc	mov	x13, x1
00000000003acdc0	mov	x9, x13
00000000003acdc4	mov	x10, x12
00000000003acdc8	ldr	w11, [x13, #0x1c]
00000000003acdcc	add	x12, x13, #0x8
00000000003acdd0	cmp	w11, w21
00000000003acdd4	csel	x13, x12, x13, lt
00000000003acdd8	csel	x12, x10, x9, lt
00000000003acddc	ldr	x13, [x13]
00000000003acde0	cbnz	x13, 0x3acdc0
00000000003acde4	cmp	x12, x8
00000000003acde8	b.eq	0x3ace00
00000000003acdec	cmp	w11, w21
00000000003acdf0	csel	x8, x10, x9, lt
00000000003acdf4	ldr	w8, [x8, #0x1c]
00000000003acdf8	cmp	w8, w21
00000000003acdfc	b.le	0x3ace20
00000000003ace00	stp	xzr, xzr, [x20]
00000000003ace04	add	x0, sp, #0x18
00000000003ace08	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
00000000003ace0c	ldp	x29, x30, [sp, #0x50]
00000000003ace10	ldp	x20, x19, [sp, #0x40]
00000000003ace14	ldp	x22, x21, [sp, #0x30]
00000000003ace18	add	sp, sp, #0x60
00000000003ace1c	ret
00000000003ace20	mov	x19, #0x0
00000000003ace24	cmp	w21, #0x19
00000000003ace28	b.hi	0x3ad188
00000000003ace2c	mov	w8, w21
00000000003ace30	adrp	x9, 492 ; 0x598000
00000000003ace34	add	x9, x9, #0x55f
00000000003ace38	adr	x10, #16
00000000003ace3c	ldrb	w11, [x9, x8]
00000000003ace40	add	x10, x10, x11, lsl #2
00000000003ace44	br	x10
00000000003ace48	mov	w0, #0x80
00000000003ace4c	bl	0x5759bc ; symbol stub for: __Znwm
00000000003ace50	mov	x19, x0
00000000003ace54	bl	__ZN21CDPropertyUnspecifiedC2Ev
00000000003ace58	b	0x3ad188
00000000003ace5c	mov	w0, #0x90
00000000003ace60	bl	0x5759bc ; symbol stub for: __Znwm
00000000003ace64	mov	x19, x0
00000000003ace68	bl	__ZN15CDStructureNameC1Ev
00000000003ace6c	b	0x3ad188
00000000003ace70	mov	w0, #0x80
00000000003ace74	bl	0x5759bc ; symbol stub for: __Znwm
00000000003ace78	mov	x19, x0
00000000003ace7c	bl	__ZN17CDChemicalFormulaC1Ev
00000000003ace80	b	0x3ad188
00000000003ace84	mov	w0, #0x80
00000000003ace88	bl	0x5759bc ; symbol stub for: __Znwm
00000000003ace8c	mov	x19, x0
00000000003ace90	bl	__ZN11CDExactMassC1Ev
00000000003ace94	b	0x3ad188
00000000003ace98	mov	w0, #0x80
00000000003ace9c	bl	0x5759bc ; symbol stub for: __Znwm
00000000003acea0	mov	x19, x0
00000000003acea4	bl	__ZN11CDMolWeightC1Ev
00000000003acea8	b	0x3ad188
00000000003aceac	mov	w0, #0x80
00000000003aceb0	bl	0x5759bc ; symbol stub for: __Znwm
00000000003aceb4	mov	x19, x0
00000000003aceb8	bl	__ZN16CDPropertyMOverZC1Ev
00000000003acebc	b	0x3ad188
00000000003acec0	mov	w0, #0x80
00000000003acec4	bl	0x5759bc ; symbol stub for: __Znwm
00000000003acec8	mov	x19, x0
00000000003acecc	bl	__ZN19CDElementalAnalysisC1Ev
00000000003aced0	b	0x3ad188
00000000003aced4	mov	w0, #0x98
00000000003aced8	bl	0x5759bc ; symbol stub for: __Znwm
00000000003acedc	mov	x19, x0
00000000003acee0	adrp	x1, 643 ; 0x62f000
00000000003acee4	add	x1, x1, #0xbad ; literal pool for: "Boiling point: "
00000000003acee8	mov	x0, sp
00000000003aceec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003acef0	mov	x3, sp
00000000003acef4	mov	x0, x19
00000000003acef8	mov	w1, #0x7
00000000003acefc	mov	w2, #0xbba
00000000003acf00	bl	__ZN30ChemPropsChemicalPropertyValueC1E23CDXChemicalPropertyType10CDXDatumIDRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
00000000003acf04	b	0x3ad0d8
00000000003acf08	mov	w0, #0x98
00000000003acf0c	bl	0x5759bc ; symbol stub for: __Znwm
00000000003acf10	mov	x19, x0
00000000003acf14	adrp	x1, 643 ; 0x62f000
00000000003acf18	add	x1, x1, #0xbbd ; literal pool for: "Melting point: "
00000000003acf1c	mov	x0, sp
00000000003acf20	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003acf24	mov	x3, sp
00000000003acf28	mov	x0, x19
00000000003acf2c	mov	w1, #0x8
00000000003acf30	mov	w2, #0xbbb
00000000003acf34	bl	__ZN30ChemPropsChemicalPropertyValueC1E23CDXChemicalPropertyType10CDXDatumIDRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
00000000003acf38	b	0x3ad0d8
00000000003acf3c	mov	w0, #0x98
00000000003acf40	bl	0x5759bc ; symbol stub for: __Znwm
00000000003acf44	mov	x19, x0
00000000003acf48	adrp	x1, 643 ; 0x62f000
00000000003acf4c	add	x1, x1, #0xbcd ; literal pool for: "Critical temp: "
00000000003acf50	mov	x0, sp
00000000003acf54	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003acf58	mov	x3, sp
00000000003acf5c	mov	x0, x19
00000000003acf60	mov	w1, #0x9
00000000003acf64	mov	w2, #0xbbc
00000000003acf68	bl	__ZN30ChemPropsChemicalPropertyValueC1E23CDXChemicalPropertyType10CDXDatumIDRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
00000000003acf6c	b	0x3ad0d8
00000000003acf70	mov	w0, #0x98
00000000003acf74	bl	0x5759bc ; symbol stub for: __Znwm
00000000003acf78	mov	x19, x0
00000000003acf7c	adrp	x1, 643 ; 0x62f000
00000000003acf80	add	x1, x1, #0xbdd ; literal pool for: "Critical pres: "
00000000003acf84	mov	x0, sp
00000000003acf88	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003acf8c	mov	x3, sp
00000000003acf90	mov	x0, x19
00000000003acf94	mov	w1, #0xa
00000000003acf98	mov	w2, #0xbbd
00000000003acf9c	bl	__ZN30ChemPropsChemicalPropertyValueC1E23CDXChemicalPropertyType10CDXDatumIDRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
00000000003acfa0	b	0x3ad0d8
00000000003acfa4	mov	w0, #0x98
00000000003acfa8	bl	0x5759bc ; symbol stub for: __Znwm
00000000003acfac	mov	x19, x0
00000000003acfb0	adrp	x1, 643 ; 0x62f000
00000000003acfb4	add	x1, x1, #0xbed ; literal pool for: "Critical vol: "
00000000003acfb8	mov	x0, sp
00000000003acfbc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003acfc0	mov	x3, sp
00000000003acfc4	mov	x0, x19
00000000003acfc8	mov	w1, #0xb
00000000003acfcc	mov	w2, #0xbbe
00000000003acfd0	bl	__ZN30ChemPropsChemicalPropertyValueC1E23CDXChemicalPropertyType10CDXDatumIDRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
00000000003acfd4	b	0x3ad0d8
00000000003acfd8	mov	w0, #0x98
00000000003acfdc	bl	0x5759bc ; symbol stub for: __Znwm
00000000003acfe0	mov	x19, x0
00000000003acfe4	adrp	x1, 643 ; 0x62f000
00000000003acfe8	add	x1, x1, #0xbfc ; literal pool for: "Gibbs energy: "
00000000003acfec	mov	x0, sp
00000000003acff0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003acff4	mov	x3, sp
00000000003acff8	mov	x0, x19
00000000003acffc	mov	w1, #0xc
00000000003ad000	mov	w2, #0xbbf
00000000003ad004	bl	__ZN30ChemPropsChemicalPropertyValueC1E23CDXChemicalPropertyType10CDXDatumIDRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
00000000003ad008	b	0x3ad0d8
00000000003ad00c	mov	w0, #0x98
00000000003ad010	bl	0x5759bc ; symbol stub for: __Znwm
00000000003ad014	mov	x19, x0
00000000003ad018	adrp	x1, 642 ; 0x62f000
00000000003ad01c	add	x1, x1, #0xc0b ; literal pool for: "Log P: "
00000000003ad020	mov	x0, sp
00000000003ad024	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003ad028	mov	x3, sp
00000000003ad02c	mov	x0, x19
00000000003ad030	mov	w1, #0xd
00000000003ad034	mov	w2, #0xbc0
00000000003ad038	bl	__ZN30ChemPropsChemicalPropertyValueC1E23CDXChemicalPropertyType10CDXDatumIDRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
00000000003ad03c	b	0x3ad0d8
00000000003ad040	mov	w0, #0x98
00000000003ad044	bl	0x5759bc ; symbol stub for: __Znwm
00000000003ad048	mov	x19, x0
00000000003ad04c	adrp	x1, 642 ; 0x62f000
00000000003ad050	add	x1, x1, #0xc13 ; literal pool for: "MR: "
00000000003ad054	mov	x0, sp
00000000003ad058	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003ad05c	mov	x3, sp
00000000003ad060	mov	x0, x19
00000000003ad064	mov	w1, #0xe
00000000003ad068	mov	w2, #0xbc1
00000000003ad06c	bl	__ZN30ChemPropsChemicalPropertyValueC1E23CDXChemicalPropertyType10CDXDatumIDRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
00000000003ad070	b	0x3ad0d8
00000000003ad074	mov	w0, #0x98
00000000003ad078	bl	0x5759bc ; symbol stub for: __Znwm
00000000003ad07c	mov	x19, x0
00000000003ad080	adrp	x1, 642 ; 0x62f000
00000000003ad084	add	x1, x1, #0xc18 ; literal pool for: "Henry's law: "
00000000003ad088	mov	x0, sp
00000000003ad08c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003ad090	mov	x3, sp
00000000003ad094	mov	x0, x19
00000000003ad098	mov	w1, #0xf
00000000003ad09c	mov	w2, #0xbc2
00000000003ad0a0	bl	__ZN30ChemPropsChemicalPropertyValueC1E23CDXChemicalPropertyType10CDXDatumIDRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
00000000003ad0a4	b	0x3ad0d8
00000000003ad0a8	mov	w0, #0x98
00000000003ad0ac	bl	0x5759bc ; symbol stub for: __Znwm
00000000003ad0b0	mov	x19, x0
00000000003ad0b4	adrp	x1, 642 ; 0x62f000
00000000003ad0b8	add	x1, x1, #0xc26 ; literal pool for: "Heat of form: "
00000000003ad0bc	mov	x0, sp
00000000003ad0c0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003ad0c4	mov	x3, sp
00000000003ad0c8	mov	x0, x19
00000000003ad0cc	mov	w1, #0x10
00000000003ad0d0	mov	w2, #0xbc3
00000000003ad0d4	bl	__ZN30ChemPropsChemicalPropertyValueC1E23CDXChemicalPropertyType10CDXDatumIDRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
00000000003ad0d8	ldrsb	w8, [sp, #0x17]
00000000003ad0dc	tbz	w8, #0x1f, 0x3ad188
00000000003ad0e0	ldr	x0, [sp]
00000000003ad0e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ad0e8	b	0x3ad188
00000000003ad0ec	mov	w0, #0x80
00000000003ad0f0	bl	0x5759bc ; symbol stub for: __Znwm
00000000003ad0f4	mov	x19, x0
00000000003ad0f8	bl	__ZN14CDPropertytPSAC1Ev
00000000003ad0fc	b	0x3ad188
00000000003ad100	mov	w0, #0x80
00000000003ad104	bl	0x5759bc ; symbol stub for: __Znwm
00000000003ad108	mov	x19, x0
00000000003ad10c	bl	__ZN15CDPropertyCLogPC1Ev
00000000003ad110	b	0x3ad188
00000000003ad114	mov	w0, #0x80
00000000003ad118	bl	0x5759bc ; symbol stub for: __Znwm
00000000003ad11c	mov	x19, x0
00000000003ad120	bl	__ZN13CDPropertyCMRC1Ev
00000000003ad124	b	0x3ad188
00000000003ad128	mov	w0, #0x80
00000000003ad12c	bl	0x5759bc ; symbol stub for: __Znwm
00000000003ad130	mov	x19, x0
00000000003ad134	bl	__ZN13CDPropertyPKaC1Ev
00000000003ad138	b	0x3ad188
00000000003ad13c	mov	w0, #0x80
00000000003ad140	bl	0x5759bc ; symbol stub for: __Znwm
00000000003ad144	mov	x19, x0
00000000003ad148	bl	__ZN13CDComponentIDC1Ev
00000000003ad14c	b	0x3ad188
00000000003ad150	mov	w0, #0x80
00000000003ad154	bl	0x5759bc ; symbol stub for: __Znwm
00000000003ad158	mov	x19, x0
00000000003ad15c	bl	__ZN23CDPropertyFragmentLabelC1Ev
00000000003ad160	b	0x3ad188
00000000003ad164	mov	w0, #0x80
00000000003ad168	bl	0x5759bc ; symbol stub for: __Znwm
; ... (truncated 61 instructions)
```

### `ChemicalPropertyValueFactory::GetSupportedTypes() const`

- **符号原名**：`__ZNK28ChemicalPropertyValueFactory17GetSupportedTypesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：201 行

```asm
00000000003ac92c	sub	sp, sp, #0x30
00000000003ac930	stp	x20, x19, [sp, #0x10]
00000000003ac934	stp	x29, x30, [sp, #0x20]
00000000003ac938	add	x29, sp, #0x20
00000000003ac93c	mov	x19, x8
00000000003ac940	str	xzr, [x8, #0x10]
00000000003ac944	str	xzr, [x8, #0x8]!
00000000003ac948	str	x8, [x19]
00000000003ac94c	str	wzr, [sp, #0xc]
00000000003ac950	add	x1, sp, #0xc
00000000003ac954	add	x2, sp, #0xc
00000000003ac958	mov	x0, x19
00000000003ac95c	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000003ac960	mov	w8, #0x4
00000000003ac964	str	w8, [sp, #0xc]
00000000003ac968	add	x1, sp, #0xc
00000000003ac96c	add	x2, sp, #0xc
00000000003ac970	mov	x0, x19
00000000003ac974	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000003ac978	mov	w8, #0x3
00000000003ac97c	str	w8, [sp, #0xc]
00000000003ac980	add	x1, sp, #0xc
00000000003ac984	add	x2, sp, #0xc
00000000003ac988	mov	x0, x19
00000000003ac98c	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000003ac990	mov	w8, #0x6
00000000003ac994	str	w8, [sp, #0xc]
00000000003ac998	add	x1, sp, #0xc
00000000003ac99c	add	x2, sp, #0xc
00000000003ac9a0	mov	x0, x19
00000000003ac9a4	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000003ac9a8	mov	w8, #0x2
00000000003ac9ac	str	w8, [sp, #0xc]
00000000003ac9b0	add	x1, sp, #0xc
00000000003ac9b4	add	x2, sp, #0xc
00000000003ac9b8	mov	x0, x19
00000000003ac9bc	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000003ac9c0	mov	w8, #0x5
00000000003ac9c4	str	w8, [sp, #0xc]
00000000003ac9c8	add	x1, sp, #0xc
00000000003ac9cc	add	x2, sp, #0xc
00000000003ac9d0	mov	x0, x19
00000000003ac9d4	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000003ac9d8	mov	w8, #0x1
00000000003ac9dc	str	w8, [sp, #0xc]
00000000003ac9e0	add	x1, sp, #0xc
00000000003ac9e4	add	x2, sp, #0xc
00000000003ac9e8	mov	x0, x19
00000000003ac9ec	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000003ac9f0	mov	w8, #0x16
00000000003ac9f4	str	w8, [sp, #0xc]
00000000003ac9f8	add	x1, sp, #0xc
00000000003ac9fc	add	x2, sp, #0xc
00000000003aca00	mov	x0, x19
00000000003aca04	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000003aca08	mov	w8, #0x18
00000000003aca0c	str	w8, [sp, #0xc]
00000000003aca10	add	x1, sp, #0xc
00000000003aca14	add	x2, sp, #0xc
00000000003aca18	mov	x0, x19
00000000003aca1c	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000003aca20	mov	w0, #0x35
00000000003aca24	bl	__Z18IsFeatureAvailable7Feature
00000000003aca28	cbz	w0, 0x3acb1c
00000000003aca2c	mov	w8, #0x7
00000000003aca30	str	w8, [sp, #0xc]
00000000003aca34	add	x1, sp, #0xc
00000000003aca38	add	x2, sp, #0xc
00000000003aca3c	mov	x0, x19
00000000003aca40	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000003aca44	mov	w8, #0x8
00000000003aca48	str	w8, [sp, #0xc]
00000000003aca4c	add	x1, sp, #0xc
00000000003aca50	add	x2, sp, #0xc
00000000003aca54	mov	x0, x19
00000000003aca58	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000003aca5c	mov	w8, #0x9
00000000003aca60	str	w8, [sp, #0xc]
00000000003aca64	add	x1, sp, #0xc
00000000003aca68	add	x2, sp, #0xc
00000000003aca6c	mov	x0, x19
00000000003aca70	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000003aca74	mov	w8, #0xa
00000000003aca78	str	w8, [sp, #0xc]
00000000003aca7c	add	x1, sp, #0xc
00000000003aca80	add	x2, sp, #0xc
00000000003aca84	mov	x0, x19
00000000003aca88	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000003aca8c	mov	w8, #0xb
00000000003aca90	str	w8, [sp, #0xc]
00000000003aca94	add	x1, sp, #0xc
00000000003aca98	add	x2, sp, #0xc
00000000003aca9c	mov	x0, x19
00000000003acaa0	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000003acaa4	mov	w8, #0xc
00000000003acaa8	str	w8, [sp, #0xc]
00000000003acaac	add	x1, sp, #0xc
00000000003acab0	add	x2, sp, #0xc
00000000003acab4	mov	x0, x19
00000000003acab8	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000003acabc	mov	w8, #0xd
00000000003acac0	str	w8, [sp, #0xc]
00000000003acac4	add	x1, sp, #0xc
00000000003acac8	add	x2, sp, #0xc
00000000003acacc	mov	x0, x19
00000000003acad0	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000003acad4	mov	w8, #0xe
00000000003acad8	str	w8, [sp, #0xc]
00000000003acadc	add	x1, sp, #0xc
00000000003acae0	add	x2, sp, #0xc
00000000003acae4	mov	x0, x19
00000000003acae8	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000003acaec	mov	w8, #0xf
00000000003acaf0	str	w8, [sp, #0xc]
00000000003acaf4	add	x1, sp, #0xc
00000000003acaf8	add	x2, sp, #0xc
00000000003acafc	mov	x0, x19
00000000003acb00	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000003acb04	mov	w8, #0x10
00000000003acb08	str	w8, [sp, #0xc]
00000000003acb0c	add	x1, sp, #0xc
00000000003acb10	add	x2, sp, #0xc
00000000003acb14	mov	x0, x19
00000000003acb18	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000003acb1c	mov	w8, #0x11
00000000003acb20	str	w8, [sp, #0xc]
00000000003acb24	add	x1, sp, #0xc
00000000003acb28	add	x2, sp, #0xc
00000000003acb2c	mov	x0, x19
00000000003acb30	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000003acb34	mov	w8, #0x19
00000000003acb38	str	w8, [sp, #0xc]
00000000003acb3c	add	x1, sp, #0xc
00000000003acb40	add	x2, sp, #0xc
00000000003acb44	mov	x0, x19
00000000003acb48	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000003acb4c	mov	w0, #0xf
00000000003acb50	bl	__Z18IsFeatureAvailable7Feature
00000000003acb54	cbz	w0, 0x3acb88
00000000003acb58	mov	w8, #0x12
00000000003acb5c	str	w8, [sp, #0xc]
00000000003acb60	add	x1, sp, #0xc
00000000003acb64	add	x2, sp, #0xc
00000000003acb68	mov	x0, x19
00000000003acb6c	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000003acb70	mov	w8, #0x13
00000000003acb74	str	w8, [sp, #0xc]
00000000003acb78	add	x1, sp, #0xc
00000000003acb7c	add	x2, sp, #0xc
00000000003acb80	mov	x0, x19
00000000003acb84	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000003acb88	mov	w0, #0x46
00000000003acb8c	bl	__Z18IsFeatureAvailable7Feature
00000000003acb90	cbz	w0, 0x3acbc4
00000000003acb94	mov	w8, #0x14
00000000003acb98	str	w8, [sp, #0xc]
00000000003acb9c	add	x1, sp, #0xc
00000000003acba0	add	x2, sp, #0xc
00000000003acba4	mov	x0, x19
00000000003acba8	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000003acbac	mov	w8, #0x15
00000000003acbb0	str	w8, [sp, #0xc]
00000000003acbb4	add	x1, sp, #0xc
00000000003acbb8	add	x2, sp, #0xc
00000000003acbbc	mov	x0, x19
00000000003acbc0	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000003acbc4	ldp	x29, x30, [sp, #0x20]
00000000003acbc8	ldp	x20, x19, [sp, #0x10]
00000000003acbcc	add	sp, sp, #0x30
00000000003acbd0	ret
00000000003acbd4	b	0x3acc38
00000000003acbd8	b	0x3acc38
00000000003acbdc	b	0x3acc38
00000000003acbe0	b	0x3acc38
00000000003acbe4	b	0x3acc38
00000000003acbe8	b	0x3acc38
00000000003acbec	b	0x3acc38
00000000003acbf0	b	0x3acc38
00000000003acbf4	b	0x3acc38
00000000003acbf8	b	0x3acc38
00000000003acbfc	b	0x3acc38
00000000003acc00	b	0x3acc38
00000000003acc04	b	0x3acc38
00000000003acc08	b	0x3acc38
00000000003acc0c	b	0x3acc38
00000000003acc10	b	0x3acc38
00000000003acc14	b	0x3acc38
00000000003acc18	b	0x3acc38
00000000003acc1c	b	0x3acc38
00000000003acc20	b	0x3acc38
00000000003acc24	b	0x3acc38
00000000003acc28	b	0x3acc38
00000000003acc2c	b	0x3acc38
00000000003acc30	b	0x3acc38
00000000003acc34	b	0x3acc38
00000000003acc38	mov	x20, x0
00000000003acc3c	ldr	x1, [x19, #0x8]
00000000003acc40	mov	x0, x19
00000000003acc44	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
00000000003acc48	mov	x0, x20
00000000003acc4c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ChemicalPropertyValueFactory::MakeChemicalPropertyValueForTypes(std::__1::set<CDXChemicalPropertyType, std::__1::less<CDXChemicalPropertyType>, std::__1::allocator<CDXChemicalPropertyType>> const&) const`

- **符号原名**：`__ZNK28ChemicalPropertyValueFactory33MakeChemicalPropertyValueForTypesERKNSt3__13setI23CDXChemicalPropertyTypeNS0_4lessIS2_EENS0_9allocatorIS2_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：77 行

```asm
00000000003acc50	sub	sp, sp, #0x80
00000000003acc54	stp	x26, x25, [sp, #0x30]
00000000003acc58	stp	x24, x23, [sp, #0x40]
00000000003acc5c	stp	x22, x21, [sp, #0x50]
00000000003acc60	stp	x20, x19, [sp, #0x60]
00000000003acc64	stp	x29, x30, [sp, #0x70]
00000000003acc68	add	x29, sp, #0x70
00000000003acc6c	mov	x20, x1
00000000003acc70	mov	x19, x8
00000000003acc74	str	xzr, [x8, #0x10]
00000000003acc78	str	xzr, [x8, #0x8]!
00000000003acc7c	str	x8, [x19]
00000000003acc80	ldr	x25, [x20], #0x8
00000000003acc84	cmp	x25, x20
00000000003acc88	b.eq	0x3acd38
00000000003acc8c	mov	x21, x0
00000000003acc90	add	x8, sp, #0x8
00000000003acc94	add	x23, x8, #0x10
00000000003acc98	add	x8, sp, #0x20
00000000003acc9c	add	x22, x8, #0x8
00000000003acca0	mov	w24, #0x1
00000000003acca4	ldr	w1, [x25, #0x1c]
00000000003acca8	ldr	x8, [x21]
00000000003accac	ldr	x9, [x8, #0x10]
00000000003accb0	add	x8, sp, #0x20
00000000003accb4	mov	x0, x21
00000000003accb8	blr	x9
00000000003accbc	ldr	x8, [sp, #0x20]
00000000003accc0	cbz	x8, 0x3accf8
00000000003accc4	ldr	w9, [x25, #0x1c]
00000000003accc8	str	w9, [sp, #0x8]
00000000003acccc	ldr	x9, [sp, #0x28]
00000000003accd0	stp	x8, x9, [sp, #0x10]
00000000003accd4	cbz	x9, 0x3acce0
00000000003accd8	add	x8, x9, #0x8
00000000003accdc	ldadd	w24, w8, [x8]
00000000003acce0	add	x1, sp, #0x8
00000000003acce4	add	x2, sp, #0x8
00000000003acce8	mov	x0, x19
00000000003accec	bl	__ZNSt3__16__treeINS_12__value_typeI23CDXChemicalPropertyTypeN5boost10shared_ptrI21ChemicalPropertyValueEEEENS_19__map_value_compareIS2_S7_NS_4lessIS2_EELb1EEENS_9allocatorIS7_EEE25__emplace_unique_key_argsIS2_JNS_4pairIKS2_S6_EEEEENSG_INS_15__tree_iteratorIS7_PNS_11__tree_nodeIS7_PvEElEEbEERKT_DpOT0_
00000000003accf0	mov	x0, x23
00000000003accf4	bl	__ZN5boost6detail12shared_countD2Ev
00000000003accf8	mov	x0, x22
00000000003accfc	bl	__ZN5boost6detail12shared_countD2Ev
00000000003acd00	ldr	x9, [x25, #0x8]
00000000003acd04	cbz	x9, 0x3acd18
00000000003acd08	mov	x8, x9
00000000003acd0c	ldr	x9, [x9]
00000000003acd10	cbnz	x9, 0x3acd08
00000000003acd14	b	0x3acd2c
00000000003acd18	ldr	x8, [x25, #0x10]
00000000003acd1c	ldr	x9, [x8]
00000000003acd20	cmp	x9, x25
00000000003acd24	mov	x25, x8
00000000003acd28	b.ne	0x3acd18
00000000003acd2c	mov	x25, x8
00000000003acd30	cmp	x8, x20
00000000003acd34	b.ne	0x3acca4
00000000003acd38	ldp	x29, x30, [sp, #0x70]
00000000003acd3c	ldp	x20, x19, [sp, #0x60]
00000000003acd40	ldp	x22, x21, [sp, #0x50]
00000000003acd44	ldp	x24, x23, [sp, #0x40]
00000000003acd48	ldp	x26, x25, [sp, #0x30]
00000000003acd4c	add	sp, sp, #0x80
00000000003acd50	ret
00000000003acd54	mov	x20, x0
00000000003acd58	mov	x0, x23
00000000003acd5c	bl	__ZN5boost6detail12shared_countD2Ev
00000000003acd60	mov	x0, x22
00000000003acd64	bl	__ZN5boost6detail12shared_countD2Ev
00000000003acd68	b	0x3acd70
00000000003acd6c	mov	x20, x0
00000000003acd70	ldr	x1, [x19, #0x8]
00000000003acd74	mov	x0, x19
00000000003acd78	bl	__ZNSt3__16__treeINS_12__value_typeI23CDXChemicalPropertyTypeN5boost10shared_ptrI21ChemicalPropertyValueEEEENS_19__map_value_compareIS2_S7_NS_4lessIS2_EELb1EEENS_9allocatorIS7_EEE7destroyEPNS_11__tree_nodeIS7_PvEE
00000000003acd7c	mov	x0, x20
00000000003acd80	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

