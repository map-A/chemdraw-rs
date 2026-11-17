# 类反汇编规范：`ccFormulaQuery`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：22

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccFormulaQuery::ccFormulaQuery()` | 35 | Complex |
| `ccFormulaQuery::Init()` | 9 | Medium |
| `ccFormulaQuery::ccFormulaQuery()` | 1 | Trivial/Inline |
| `ccFormulaQuery::~ccFormulaQuery()` | 17 | Medium |
| `ccFormulaQuery::~ccFormulaQuery()` | 1 | Trivial/Inline |
| `ccFormulaQuery::~ccFormulaQuery()` | 5 | Medium |
| `ccFormulaQuery::Clear()` | 21 | Medium |
| `ccFormulaQuery::GetRangeMax(int, int) const` | 102 | Complex |
| `ccFormulaQuery::ElementPresent(int, int) const` | 85 | Complex |
| `ccFormulaQuery::SetRange(int, int, int, int)` | 63 | Complex |
| `ccFormulaQuery::ClearRange(int, int)` | 93 | Complex |
| `ccFormulaQuery::IncrementRangeMax(double, int, int)` | 50 | Complex |
| `ccFormulaQuery::UseMolToMakeScreen(ccMoleculeOrReaction const&, bool, bool, bool, bool, char const*)` | 227 | Complex |
| `ccFormulaQuery::UseQueryString(char const*, ccErr**)` | 16 | Medium |
| `ccFormulaQuery::Parse(char const*, ccErr**)` | 148 | Complex |
| `ccFormulaQuery::GetQCount(char const*&, int*, int*)` | 76 | Complex |
| `ccFormulaQuery::GetChargeCount(char const*&, int*, int*, bool)` | 111 | Complex |
| `ccFormulaQuery::FixString(char*)` | 37 | Complex |
| `ccFormulaQuery::GetNextSym(char const*&, char, int*, int*, int*, int*)` | 108 | Complex |
| `ccFormulaQuery::DoParens(char const*&, char)` | 75 | Complex |
| `ccFormulaQuery::Dump() const` | 272 | Complex |
| `ccFormulaQuery::CompareFormulae(ccFormula const&, bool, bool) const` | 550 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccFormulaQuery::CompareFormulae(ccFormula const&, bool, bool) const`

- **符号原名**：`__ZNK14ccFormulaQuery15CompareFormulaeERK9ccFormulabb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：550 行

```asm
000000000072ed10	sub	sp, sp, #0xf0
000000000072ed14	stp	d9, d8, [sp, #0x80]
000000000072ed18	stp	x28, x27, [sp, #0x90]
000000000072ed1c	stp	x26, x25, [sp, #0xa0]
000000000072ed20	stp	x24, x23, [sp, #0xb0]
000000000072ed24	stp	x22, x21, [sp, #0xc0]
000000000072ed28	stp	x20, x19, [sp, #0xd0]
000000000072ed2c	stp	x29, x30, [sp, #0xe0]
000000000072ed30	add	x29, sp, #0xe0
000000000072ed34	mov	x25, x3
000000000072ed38	str	w2, [sp, #0x24]
000000000072ed3c	mov	x22, x1
000000000072ed40	mov	x23, x0
000000000072ed44	ldrb	w8, [x0, #0xf1]
000000000072ed48	cbz	w8, 0x72ed6c
000000000072ed4c	ldr	d0, [x23, #0x38]
000000000072ed50	ldr	d1, [x22, #0x38]
000000000072ed54	fcmp	d0, #0.0
000000000072ed58	fccmp	d1, d0, #0x4, mi
000000000072ed5c	b.gt	0x72ee40
000000000072ed60	fcmp	d0, #0.0
000000000072ed64	fccmp	d1, d0, #0x0, gt
000000000072ed68	b.mi	0x72ee40
000000000072ed6c	ldr	d0, [x23, #0x40]
000000000072ed70	ldr	d1, [x22, #0x40]
000000000072ed74	fcmp	d0, #0.0
000000000072ed78	fccmp	d1, d0, #0x0, gt
000000000072ed7c	b.mi	0x72ee40
000000000072ed80	add	x20, x23, #0x20
000000000072ed84	ldr	x8, [x23, #0x30]
000000000072ed88	cbz	x8, 0x72ee6c
000000000072ed8c	adrp	x0, 711 ; 0x9f5000
000000000072ed90	add	x0, x0, #0x780
000000000072ed94	mov	w1, #0xde
000000000072ed98	bl	__ZNK15ccPeriodicTable9GetSymbolEi
000000000072ed9c	mov	x1, x0
000000000072eda0	mov	x0, x20
000000000072eda4	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEdEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_21__tree_const_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
000000000072eda8	add	x8, x23, #0x28
000000000072edac	cmp	x8, x0
000000000072edb0	b.ne	0x72ee24
000000000072edb4	mov	x19, x0
000000000072edb8	adrp	x0, 711 ; 0x9f5000
000000000072edbc	add	x0, x0, #0x780
000000000072edc0	mov	w1, #0xe0
000000000072edc4	bl	__ZNK15ccPeriodicTable9GetSymbolEi
000000000072edc8	mov	x1, x0
000000000072edcc	mov	x0, x20
000000000072edd0	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEdEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_21__tree_const_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
000000000072edd4	cmp	x19, x0
000000000072edd8	b.ne	0x72ee24
000000000072eddc	adrp	x0, 711 ; 0x9f5000
000000000072ede0	add	x0, x0, #0x780
000000000072ede4	mov	w1, #0xdf
000000000072ede8	bl	__ZNK15ccPeriodicTable9GetSymbolEi
000000000072edec	mov	x1, x0
000000000072edf0	mov	x0, x20
000000000072edf4	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEdEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_21__tree_const_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
000000000072edf8	cmp	x19, x0
000000000072edfc	b.ne	0x72ee24
000000000072ee00	adrp	x0, 711 ; 0x9f5000
000000000072ee04	add	x0, x0, #0x780
000000000072ee08	mov	w1, #0xdc
000000000072ee0c	bl	__ZNK15ccPeriodicTable9GetSymbolEi
000000000072ee10	mov	x1, x0
000000000072ee14	mov	x0, x20
000000000072ee18	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEdEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_21__tree_const_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
000000000072ee1c	cmp	x19, x0
000000000072ee20	b.eq	0x72ee6c
000000000072ee24	mov	w0, #0xf0
000000000072ee28	bl	0x889298 ; symbol stub for: __Znwm
000000000072ee2c	mov	x19, x0
000000000072ee30	bl	__ZN9ccFormulaC2Ev
000000000072ee34	str	x19, [sp, #0x18]
000000000072ee38	mov	w24, #0x1
000000000072ee3c	b	0x72ee74
000000000072ee40	mov	w20, #0x0
000000000072ee44	mov	x0, x20
000000000072ee48	ldp	x29, x30, [sp, #0xe0]
000000000072ee4c	ldp	x20, x19, [sp, #0xd0]
000000000072ee50	ldp	x22, x21, [sp, #0xc0]
000000000072ee54	ldp	x24, x23, [sp, #0xb0]
000000000072ee58	ldp	x26, x25, [sp, #0xa0]
000000000072ee5c	ldp	x28, x27, [sp, #0x90]
000000000072ee60	ldp	d9, d8, [sp, #0x80]
000000000072ee64	add	sp, sp, #0xf0
000000000072ee68	ret
000000000072ee6c	mov	w24, #0x0
000000000072ee70	str	xzr, [sp, #0x18]
000000000072ee74	mov	x8, x23
000000000072ee78	ldr	x21, [x8, #0x8]!
000000000072ee7c	stp	x8, x20, [sp, #0x8]
000000000072ee80	add	x20, x8, #0x8
000000000072ee84	cmp	x21, x20
000000000072ee88	b.eq	0x72efb8
000000000072ee8c	mov	w28, #0x0
000000000072ee90	eor	w19, w24, #0x1
000000000072ee94	ldr	w26, [x21, #0x30]
000000000072ee98	cmp	w26, #0xf5
000000000072ee9c	b.ne	0x72eea8
000000000072eea0	mov	w28, #0x1
000000000072eea4	b	0x72ef78
000000000072eea8	ldr	w27, [x21, #0x34]
000000000072eeac	ldr	w8, [sp, #0x24]
000000000072eeb0	cbz	w8, 0x72eecc
000000000072eeb4	cmp	w26, #0x1
000000000072eeb8	cset	w8, ne
000000000072eebc	cbnz	w27, 0x72eecc
000000000072eec0	orr	w8, w8, w25
000000000072eec4	tbz	w8, #0x0, 0x72eecc
000000000072eec8	mov	w27, #-0x1
000000000072eecc	ldr	x8, [x22]
000000000072eed0	ldr	x8, [x8, #0x48]
000000000072eed4	mov	x0, x22
000000000072eed8	mov	x1, x26
000000000072eedc	mov	x2, x27
000000000072eee0	blr	x8
000000000072eee4	fmov	d8, d0
000000000072eee8	ldr	x8, [x23]
000000000072eeec	ldr	x8, [x8, #0x48]
000000000072eef0	mov	x0, x23
000000000072eef4	mov	x1, x26
000000000072eef8	mov	x2, x27
000000000072eefc	blr	x8
000000000072ef00	fmov	d9, d0
000000000072ef04	mov	x0, x23
000000000072ef08	mov	x1, x26
000000000072ef0c	mov	x2, x27
000000000072ef10	bl	__ZNK14ccFormulaQuery11GetRangeMaxEii
000000000072ef14	fcmp	d8, d9
000000000072ef18	cset	w8, lt
000000000072ef1c	fcmp	d8, d0
000000000072ef20	cset	w9, hi
000000000072ef24	orr	w8, w8, w9
000000000072ef28	orr	w9, w8, w19
000000000072ef2c	tbz	w9, #0x0, 0x72ef38
000000000072ef30	tbz	w8, #0x0, 0x72ef78
000000000072ef34	b	0x72f4ec
000000000072ef38	ldr	x8, [x23]
000000000072ef3c	ldr	x8, [x8, #0x48]
000000000072ef40	mov	x0, x23
000000000072ef44	mov	x1, x26
000000000072ef48	mov	x2, x27
000000000072ef4c	blr	x8
000000000072ef50	ldr	x0, [sp, #0x18]
000000000072ef54	ldr	x8, [x0]
000000000072ef58	ldr	x8, [x8, #0x18]
000000000072ef5c	movi	d1, #0000000000000000
000000000072ef60	movi	d2, #0000000000000000
000000000072ef64	mov	x1, x26
000000000072ef68	mov	w2, #0x0
000000000072ef6c	mov	w3, #0x0
000000000072ef70	mov	w4, #0x0
000000000072ef74	blr	x8
000000000072ef78	ldr	x9, [x21, #0x8]
000000000072ef7c	cbz	x9, 0x72ef90
000000000072ef80	mov	x8, x9
000000000072ef84	ldr	x9, [x9]
000000000072ef88	cbnz	x9, 0x72ef80
000000000072ef8c	b	0x72efa4
000000000072ef90	ldr	x8, [x21, #0x10]
000000000072ef94	ldr	x9, [x8]
000000000072ef98	cmp	x9, x21
000000000072ef9c	mov	x21, x8
000000000072efa0	b.ne	0x72ef90
000000000072efa4	mov	x21, x8
000000000072efa8	cmp	x8, x20
000000000072efac	b.ne	0x72ee94
000000000072efb0	cbnz	w24, 0x72efc0
000000000072efb4	b	0x72f224
000000000072efb8	mov	w28, #0x0
000000000072efbc	cbz	w24, 0x72f224
000000000072efc0	adrp	x0, 711 ; 0x9f5000
000000000072efc4	add	x0, x0, #0x780
000000000072efc8	mov	w1, #0xde
000000000072efcc	bl	__ZNK15ccPeriodicTable9GetSymbolEi
000000000072efd0	mov	x1, x0
000000000072efd4	ldr	x19, [sp, #0x10]
000000000072efd8	mov	x0, x19
000000000072efdc	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEdEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_21__tree_const_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
000000000072efe0	add	x25, x23, #0x28
000000000072efe4	cmp	x25, x0
000000000072efe8	b.eq	0x72f04c
000000000072efec	ldr	x8, [x23]
000000000072eff0	ldr	x8, [x8, #0x48]
000000000072eff4	mov	x0, x23
000000000072eff8	mov	w1, #0xde
000000000072effc	mov	w2, #0x0
000000000072f000	blr	x8
000000000072f004	fcmp	d0, #0.0
000000000072f008	b.ne	0x72f02c
000000000072f00c	mov	x0, x23
000000000072f010	mov	w1, #0xde
000000000072f014	mov	w2, #0x0
000000000072f018	bl	__ZNK14ccFormulaQuery11GetRangeMaxEii
000000000072f01c	adrp	x8, 573 ; 0x96c000
000000000072f020	ldr	d1, [x8, #0xe38]
000000000072f024	fcmp	d0, d1
000000000072f028	b.eq	0x72f04c
000000000072f02c	bl	__Z6ccGlobv
000000000072f030	add	x3, x0, #0x68
000000000072f034	mov	x0, x23
000000000072f038	mov	x1, x22
000000000072f03c	ldr	x2, [sp, #0x18]
000000000072f040	mov	w4, #0xde
000000000072f044	bl	__ZL26CompareGenericFormulaQueryRK14ccFormulaQueryRK9ccFormulaRS2_RK5ccSeti
000000000072f048	tbz	w0, #0x0, 0x72f4ec
000000000072f04c	adrp	x0, 710 ; 0x9f5000
000000000072f050	add	x0, x0, #0x780
000000000072f054	mov	w1, #0xe0
000000000072f058	bl	__ZNK15ccPeriodicTable9GetSymbolEi
000000000072f05c	mov	x1, x0
000000000072f060	mov	x0, x19
000000000072f064	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEdEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_21__tree_const_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
000000000072f068	cmp	x25, x0
000000000072f06c	b.eq	0x72f0d0
000000000072f070	ldr	x8, [x23]
000000000072f074	ldr	x8, [x8, #0x48]
000000000072f078	mov	x0, x23
000000000072f07c	mov	w1, #0xe0
000000000072f080	mov	w2, #0x0
000000000072f084	blr	x8
000000000072f088	fcmp	d0, #0.0
000000000072f08c	b.ne	0x72f0b0
000000000072f090	mov	x0, x23
000000000072f094	mov	w1, #0xe0
000000000072f098	mov	w2, #0x0
000000000072f09c	bl	__ZNK14ccFormulaQuery11GetRangeMaxEii
000000000072f0a0	adrp	x8, 573 ; 0x96c000
000000000072f0a4	ldr	d1, [x8, #0xe38]
000000000072f0a8	fcmp	d0, d1
000000000072f0ac	b.eq	0x72f0d0
000000000072f0b0	bl	__Z6ccGlobv
000000000072f0b4	add	x3, x0, #0xc0
000000000072f0b8	mov	x0, x23
000000000072f0bc	mov	x1, x22
000000000072f0c0	ldr	x2, [sp, #0x18]
000000000072f0c4	mov	w4, #0xe0
000000000072f0c8	bl	__ZL26CompareGenericFormulaQueryRK14ccFormulaQueryRK9ccFormulaRS2_RK5ccSeti
000000000072f0cc	tbz	w0, #0x0, 0x72f4ec
000000000072f0d0	add	x0, sp, #0x28
000000000072f0d4	mov	w1, #0x77
000000000072f0d8	bl	__ZN5ccSetC1Ei
000000000072f0dc	add	x0, sp, #0x28
000000000072f0e0	mov	w1, #0x1
000000000072f0e4	mov	w2, #0x76
000000000072f0e8	bl	__ZN5ccSet9FillRangeEii
000000000072f0ec	add	x0, sp, #0x28
000000000072f0f0	mov	w1, #0x6
000000000072f0f4	mov	w2, #0x0
; ... (truncated 300 instructions)
```

### `ccFormulaQuery::Dump() const`

- **符号原名**：`__ZNK14ccFormulaQuery4DumpEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：272 行

```asm
000000000072e8d0	sub	sp, sp, #0xa0
000000000072e8d4	stp	d9, d8, [sp, #0x30]
000000000072e8d8	stp	x28, x27, [sp, #0x40]
000000000072e8dc	stp	x26, x25, [sp, #0x50]
000000000072e8e0	stp	x24, x23, [sp, #0x60]
000000000072e8e4	stp	x22, x21, [sp, #0x70]
000000000072e8e8	stp	x20, x19, [sp, #0x80]
000000000072e8ec	stp	x29, x30, [sp, #0x90]
000000000072e8f0	add	x29, sp, #0x90
000000000072e8f4	mov	x19, x0
000000000072e8f8	ldr	x26, [x0, #0x8]
000000000072e8fc	add	x25, x0, #0x10
000000000072e900	cmp	x26, x25
000000000072e904	b.eq	0x72e9e0
000000000072e908	mov	w9, #0x1
000000000072e90c	adrp	x20, 711 ; 0x9f5000
000000000072e910	add	x20, x20, #0x968
000000000072e914	adrp	x21, 492 ; 0x91a000
000000000072e918	add	x21, x21, #0x5df ; literal pool for: "("
000000000072e91c	adrp	x22, 490 ; 0x918000
000000000072e920	add	x22, x22, #0xe77 ; literal pool for: "-"
000000000072e924	adrp	x23, 488 ; 0x916000
000000000072e928	add	x23, x23, #0x395 ; literal pool for: ")"
000000000072e92c	tbnz	w9, #0x0, 0x72e93c
000000000072e930	mov	x0, x20
000000000072e934	mov	w1, #0x2c
000000000072e938	bl	__ZN8ccOutputlsEc
000000000072e93c	ldr	d8, [x26, #0x38]
000000000072e940	ldr	w1, [x26, #0x34]
000000000072e944	cbz	w1, 0x72e950
000000000072e948	mov	x0, x20
000000000072e94c	bl	__ZN8ccOutputlsEi
000000000072e950	ldr	x8, [x26, #0x28]
000000000072e954	ldr	x9, [x8, #0x38]!
000000000072e958	ldrsb	w10, [x8, #0x17]
000000000072e95c	cmp	w10, #0x0
000000000072e960	csel	x1, x9, x8, lt
000000000072e964	mov	x0, x20
000000000072e968	bl	__ZN8ccOutputlsEPKc
000000000072e96c	mov	x1, x21
000000000072e970	bl	__ZN8ccOutputlsEPKc
000000000072e974	fmov	d0, d8
000000000072e978	bl	__ZN8ccOutputlsEd
000000000072e97c	mov	x1, x22
000000000072e980	bl	__ZN8ccOutputlsEPKc
000000000072e984	mov	x24, x0
000000000072e988	ldp	w1, w2, [x26, #0x30]
000000000072e98c	mov	x0, x19
000000000072e990	bl	__ZNK14ccFormulaQuery11GetRangeMaxEii
000000000072e994	mov	x0, x24
000000000072e998	bl	__ZN8ccOutputlsEd
000000000072e99c	mov	x1, x23
000000000072e9a0	bl	__ZN8ccOutputlsEPKc
000000000072e9a4	ldr	x9, [x26, #0x8]
000000000072e9a8	cbz	x9, 0x72e9bc
000000000072e9ac	mov	x8, x9
000000000072e9b0	ldr	x9, [x9]
000000000072e9b4	cbnz	x9, 0x72e9ac
000000000072e9b8	b	0x72e9d0
000000000072e9bc	ldr	x8, [x26, #0x10]
000000000072e9c0	ldr	x9, [x8]
000000000072e9c4	cmp	x9, x26
000000000072e9c8	mov	x26, x8
000000000072e9cc	b.ne	0x72e9bc
000000000072e9d0	mov	w9, #0x0
000000000072e9d4	mov	x26, x8
000000000072e9d8	cmp	x8, x25
000000000072e9dc	b.ne	0x72e92c
000000000072e9e0	ldr	x28, [x19, #0x20]
000000000072e9e4	add	x27, x19, #0x28
000000000072e9e8	cmp	x28, x27
000000000072e9ec	b.eq	0x72eabc
000000000072e9f0	adrp	x20, 711 ; 0x9f5000
000000000072e9f4	add	x20, x20, #0x780
000000000072e9f8	adrp	x21, 711 ; 0x9f5000
000000000072e9fc	add	x21, x21, #0x968
000000000072ea00	adrp	x22, 492 ; 0x91a000
000000000072ea04	add	x22, x22, #0x5df ; literal pool for: "("
000000000072ea08	adrp	x23, 490 ; 0x918000
000000000072ea0c	add	x23, x23, #0xe77 ; literal pool for: "-"
000000000072ea10	adrp	x24, 488 ; 0x916000
000000000072ea14	add	x24, x24, #0x395 ; literal pool for: ")"
000000000072ea18	add	x25, x28, #0x20
000000000072ea1c	ldr	d8, [x28, #0x38]
000000000072ea20	mov	x0, x20
000000000072ea24	mov	x1, x25
000000000072ea28	bl	__ZNK15ccPeriodicTable11GetAtomicNoERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000072ea2c	mov	x26, x0
000000000072ea30	ldrsb	w8, [x28, #0x37]
000000000072ea34	ldr	x9, [x28, #0x20]
000000000072ea38	cmp	w8, #0x0
000000000072ea3c	csel	x1, x9, x25, lt
000000000072ea40	mov	x0, x21
000000000072ea44	bl	__ZN8ccOutputlsEPKc
000000000072ea48	mov	x1, x22
000000000072ea4c	bl	__ZN8ccOutputlsEPKc
000000000072ea50	fmov	d0, d8
000000000072ea54	bl	__ZN8ccOutputlsEd
000000000072ea58	mov	x1, x23
000000000072ea5c	bl	__ZN8ccOutputlsEPKc
000000000072ea60	mov	x25, x0
000000000072ea64	mov	x0, x19
000000000072ea68	mov	x1, x26
000000000072ea6c	mov	w2, #0x0
000000000072ea70	bl	__ZNK14ccFormulaQuery11GetRangeMaxEii
000000000072ea74	mov	x0, x25
000000000072ea78	bl	__ZN8ccOutputlsEd
000000000072ea7c	mov	x1, x24
000000000072ea80	bl	__ZN8ccOutputlsEPKc
000000000072ea84	ldr	x9, [x28, #0x8]
000000000072ea88	cbz	x9, 0x72ea9c
000000000072ea8c	mov	x8, x9
000000000072ea90	ldr	x9, [x9]
000000000072ea94	cbnz	x9, 0x72ea8c
000000000072ea98	b	0x72eab0
000000000072ea9c	ldr	x8, [x28, #0x10]
000000000072eaa0	ldr	x9, [x8]
000000000072eaa4	cmp	x9, x28
000000000072eaa8	mov	x28, x8
000000000072eaac	b.ne	0x72ea9c
000000000072eab0	mov	x28, x8
000000000072eab4	cmp	x8, x27
000000000072eab8	b.ne	0x72ea18
000000000072eabc	ldr	d0, [x19, #0x38]
000000000072eac0	fcmp	d0, #0.0
000000000072eac4	b.eq	0x72eae4
000000000072eac8	adrp	x0, 711 ; 0x9f5000
000000000072eacc	add	x0, x0, #0x968
000000000072ead0	adrp	x1, 546 ; 0x950000
000000000072ead4	add	x1, x1, #0xf8a ; literal pool for: " Chg="
000000000072ead8	bl	__ZN8ccOutputlsEPKc
000000000072eadc	ldr	d0, [x19, #0x38]
000000000072eae0	bl	__ZN8ccOutputlsEd
000000000072eae4	adrp	x21, 711 ; 0x9f5000
000000000072eae8	add	x21, x21, #0x968
000000000072eaec	ldr	d0, [x19, #0x40]
000000000072eaf0	fcmp	d0, #0.0
000000000072eaf4	b.eq	0x72eb14
000000000072eaf8	adrp	x0, 711 ; 0x9f5000
000000000072eafc	add	x0, x0, #0x968
000000000072eb00	adrp	x1, 546 ; 0x950000
000000000072eb04	add	x1, x1, #0xf90 ; literal pool for: " Rad="
000000000072eb08	bl	__ZN8ccOutputlsEPKc
000000000072eb0c	ldr	d0, [x19, #0x40]
000000000072eb10	bl	__ZN8ccOutputlsEd
000000000072eb14	ldr	w8, [x21, #0x74]
000000000072eb18	cbnz	w8, 0x72eb78
000000000072eb1c	mov	x8, x21
000000000072eb20	ldr	x9, [x8, #0x78]!
000000000072eb24	ldur	x9, [x9, #-0x18]
000000000072eb28	add	x0, x8, x9
000000000072eb2c	add	x8, sp, #0x8
000000000072eb30	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000072eb34	adrp	x1, 630 ; 0x9a4000
000000000072eb38	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000072eb3c	add	x0, sp, #0x8
000000000072eb40	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000072eb44	ldr	x8, [x0]
000000000072eb48	ldr	x8, [x8, #0x38]
000000000072eb4c	mov	w1, #0xa
000000000072eb50	blr	x8
000000000072eb54	mov	x20, x0
000000000072eb58	add	x0, sp, #0x8
000000000072eb5c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000072eb60	add	x21, x21, #0x78
000000000072eb64	mov	x0, x21
000000000072eb68	mov	x1, x20
000000000072eb6c	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000072eb70	mov	x0, x21
000000000072eb74	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000072eb78	adrp	x20, 711 ; 0x9f5000
000000000072eb7c	add	x20, x20, #0x968
000000000072eb80	add	x0, sp, #0x8
000000000072eb84	mov	w1, #0x3
000000000072eb88	mov	x2, x20
000000000072eb8c	bl	__ZN10ccIndenterC1EiR8ccOutput
000000000072eb90	adrp	x1, 546 ; 0x950000
000000000072eb94	add	x1, x1, #0xf96 ; literal pool for: "Exact match = "
000000000072eb98	mov	x0, x20
000000000072eb9c	bl	__ZN8ccOutputlsEPKc
000000000072eba0	ldrb	w8, [x19, #0xf1]
000000000072eba4	mov	w9, #0x54
000000000072eba8	mov	w10, #0x46
000000000072ebac	cmp	w8, #0x0
000000000072ebb0	csel	w1, w10, w9, eq
000000000072ebb4	bl	__ZN8ccOutputlsEc
000000000072ebb8	mov	x19, x0
000000000072ebbc	ldr	w8, [x0, #0x74]
000000000072ebc0	cbnz	w8, 0x72ec18
000000000072ebc4	ldr	x8, [x19, #0x78]!
000000000072ebc8	ldur	x8, [x8, #-0x18]
000000000072ebcc	add	x0, x19, x8
000000000072ebd0	add	x8, sp, #0x28
000000000072ebd4	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000072ebd8	adrp	x1, 630 ; 0x9a4000
000000000072ebdc	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000072ebe0	add	x0, sp, #0x28
000000000072ebe4	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000072ebe8	ldr	x8, [x0]
000000000072ebec	ldr	x8, [x8, #0x38]
000000000072ebf0	mov	w1, #0xa
000000000072ebf4	blr	x8
000000000072ebf8	mov	x21, x0
000000000072ebfc	add	x0, sp, #0x28
000000000072ec00	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000072ec04	mov	x0, x19
000000000072ec08	mov	x1, x21
000000000072ec0c	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000072ec10	mov	x0, x19
000000000072ec14	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000072ec18	ldr	w8, [x20, #0x74]
000000000072ec1c	cbnz	w8, 0x72ec7c
000000000072ec20	mov	x8, x20
000000000072ec24	ldr	x9, [x8, #0x78]!
000000000072ec28	ldur	x9, [x9, #-0x18]
000000000072ec2c	add	x0, x8, x9
000000000072ec30	add	x8, sp, #0x28
000000000072ec34	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000072ec38	adrp	x1, 630 ; 0x9a4000
000000000072ec3c	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000072ec40	add	x0, sp, #0x28
000000000072ec44	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000072ec48	ldr	x8, [x0]
000000000072ec4c	ldr	x8, [x8, #0x38]
000000000072ec50	mov	w1, #0xa
000000000072ec54	blr	x8
000000000072ec58	mov	x19, x0
000000000072ec5c	add	x0, sp, #0x28
000000000072ec60	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000072ec64	add	x20, x20, #0x78
000000000072ec68	mov	x0, x20
000000000072ec6c	mov	x1, x19
000000000072ec70	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000072ec74	mov	x0, x20
000000000072ec78	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000072ec7c	adrp	x8, 666 ; 0x9c8000
000000000072ec80	add	x8, x8, #0xec0
000000000072ec84	add	x9, x8, #0x10
000000000072ec88	str	x9, [sp, #0x8]
000000000072ec8c	ldr	x8, [x8, #0x20]
000000000072ec90	add	x0, sp, #0x8
000000000072ec94	blr	x8
000000000072ec98	ldp	x29, x30, [sp, #0x90]
000000000072ec9c	ldp	x20, x19, [sp, #0x80]
000000000072eca0	ldp	x22, x21, [sp, #0x70]
000000000072eca4	ldp	x24, x23, [sp, #0x60]
000000000072eca8	ldp	x26, x25, [sp, #0x50]
000000000072ecac	ldp	x28, x27, [sp, #0x40]
000000000072ecb0	ldp	d9, d8, [sp, #0x30]
000000000072ecb4	add	sp, sp, #0xa0
; ... (truncated 22 instructions)
```

### `ccFormulaQuery::UseMolToMakeScreen(ccMoleculeOrReaction const&, bool, bool, bool, bool, char const*)`

- **符号原名**：`__ZN14ccFormulaQuery18UseMolToMakeScreenERK20ccMoleculeOrReactionbbbbPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：227 行

```asm
000000000072d83c	sub	sp, sp, #0xa0
000000000072d840	stp	d9, d8, [sp, #0x30]
000000000072d844	stp	x28, x27, [sp, #0x40]
000000000072d848	stp	x26, x25, [sp, #0x50]
000000000072d84c	stp	x24, x23, [sp, #0x60]
000000000072d850	stp	x22, x21, [sp, #0x70]
000000000072d854	stp	x20, x19, [sp, #0x80]
000000000072d858	stp	x29, x30, [sp, #0x90]
000000000072d85c	add	x29, sp, #0x90
000000000072d860	mov	x25, x5
000000000072d864	mov	x19, x4
000000000072d868	mov	x20, x3
000000000072d86c	mov	x22, x0
000000000072d870	str	w2, [sp, #0x4]
000000000072d874	strb	w2, [x0, #0xf1]
000000000072d878	mov	x0, x1
000000000072d87c	mov	w1, #0x1
000000000072d880	mov	w2, #0x1
000000000072d884	bl	__ZNK20ccMoleculeOrReaction10GetFormulaEbb
000000000072d888	mov	x1, x0
000000000072d88c	mov	x0, x22
000000000072d890	bl	__ZN9ccFormulaaSERKS_
000000000072d894	ldrb	w8, [x22, #0xf1]
000000000072d898	cbz	w8, 0x72d9c4
000000000072d89c	add	x23, x22, #0xf8
000000000072d8a0	ldr	x1, [x22, #0x8]
000000000072d8a4	add	x24, x22, #0x10
000000000072d8a8	mov	x0, x23
000000000072d8ac	mov	x2, x24
000000000072d8b0	bl	__ZNSt3__16__treeINS_12__value_typeIN2cs15AnalyzedElementEdEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE14__assign_multiINS_21__tree_const_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEEEvT_SJ_
000000000072d8b4	add	x0, x22, #0x110
000000000072d8b8	ldr	x1, [x22, #0x20]
000000000072d8bc	add	x2, x22, #0x28
000000000072d8c0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEdEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE14__assign_multiINS_21__tree_const_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEEEvT_SM_
000000000072d8c4	cbz	w25, 0x72daf4
000000000072d8c8	add	x25, x22, #0x8
000000000072d8cc	ldr	x21, [x25]
000000000072d8d0	cmp	x21, x24
000000000072d8d4	b.eq	0x72daf4
000000000072d8d8	add	x28, sp, #0x8
000000000072d8dc	adrp	x26, 631 ; 0x9a4000
000000000072d8e0	ldr	x26, [x26, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000072d8e4	ldr	w8, [x21, #0x34]
000000000072d8e8	cmp	w8, #0x1
000000000072d8ec	b.lt	0x72d988
000000000072d8f0	add	x27, x21, #0x20
000000000072d8f4	ldr	w1, [x21, #0x30]
000000000072d8f8	add	x0, sp, #0x8
000000000072d8fc	mov	w2, #0x0
000000000072d900	bl	__ZN2cs15AnalyzedElementC1Eii
000000000072d904	str	x28, [sp, #0x28]
000000000072d908	add	x1, sp, #0x8
000000000072d90c	add	x3, sp, #0x28
000000000072d910	add	x4, sp, #0x20
000000000072d914	mov	x0, x25
000000000072d918	mov	x2, x26
000000000072d91c	bl	__ZNSt3__16__treeINS_12__value_typeIN2cs15AnalyzedElementEdEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000072d920	ldr	d8, [x0, #0x38]
000000000072d924	ldr	d9, [x21, #0x38]
000000000072d928	ldr	w1, [x21, #0x30]
000000000072d92c	add	x0, sp, #0x8
000000000072d930	mov	w2, #0x0
000000000072d934	bl	__ZN2cs15AnalyzedElementC1Eii
000000000072d938	str	x28, [sp, #0x28]
000000000072d93c	add	x1, sp, #0x8
000000000072d940	add	x3, sp, #0x28
000000000072d944	add	x4, sp, #0x20
000000000072d948	mov	x0, x23
000000000072d94c	mov	x2, x26
000000000072d950	bl	__ZNSt3__16__treeINS_12__value_typeIN2cs15AnalyzedElementEdEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000072d954	ldr	d0, [x0, #0x38]
000000000072d958	fadd	d0, d9, d0
000000000072d95c	str	d0, [x0, #0x38]
000000000072d960	str	x27, [sp, #0x8]
000000000072d964	add	x3, sp, #0x8
000000000072d968	add	x4, sp, #0x28
000000000072d96c	mov	x0, x23
000000000072d970	mov	x1, x27
000000000072d974	mov	x2, x26
000000000072d978	bl	__ZNSt3__16__treeINS_12__value_typeIN2cs15AnalyzedElementEdEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000072d97c	ldr	d0, [x0, #0x38]
000000000072d980	fadd	d0, d8, d0
000000000072d984	str	d0, [x0, #0x38]
000000000072d988	ldr	x9, [x21, #0x8]
000000000072d98c	cbz	x9, 0x72d9a0
000000000072d990	mov	x8, x9
000000000072d994	ldr	x9, [x9]
000000000072d998	cbnz	x9, 0x72d990
000000000072d99c	b	0x72d9b4
000000000072d9a0	ldr	x8, [x21, #0x10]
000000000072d9a4	ldr	x9, [x8]
000000000072d9a8	cmp	x9, x21
000000000072d9ac	mov	x21, x8
000000000072d9b0	b.ne	0x72d9a0
000000000072d9b4	mov	x21, x8
000000000072d9b8	cmp	x8, x24
000000000072d9bc	b.ne	0x72d8e4
000000000072d9c0	b	0x72daf4
000000000072d9c4	ldr	x27, [x22, #0x8]
000000000072d9c8	add	x21, x22, #0x10
000000000072d9cc	cmp	x27, x21
000000000072d9d0	b.eq	0x72da5c
000000000072d9d4	add	x23, x22, #0xf8
000000000072d9d8	add	x26, x22, #0x100
000000000072d9dc	adrp	x24, 631 ; 0x9a4000
000000000072d9e0	ldr	x24, [x24, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000072d9e4	mov	x28, #0x69f000000000
000000000072d9e8	movk	x28, #0x40f8, lsl #48
000000000072d9ec	add	x25, x27, #0x20
000000000072d9f0	mov	x0, x23
000000000072d9f4	mov	x1, x25
000000000072d9f8	bl	__ZNSt3__16__treeINS_12__value_typeIN2cs15AnalyzedElementEdEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE4findIS3_EENS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEERKT_
000000000072d9fc	cmp	x26, x0
000000000072da00	b.ne	0x72da24
000000000072da04	str	x25, [sp, #0x8]
000000000072da08	add	x3, sp, #0x8
000000000072da0c	add	x4, sp, #0x28
000000000072da10	mov	x0, x23
000000000072da14	mov	x1, x25
000000000072da18	mov	x2, x24
000000000072da1c	bl	__ZNSt3__16__treeINS_12__value_typeIN2cs15AnalyzedElementEdEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000072da20	str	x28, [x0, #0x38]
000000000072da24	ldr	x9, [x27, #0x8]
000000000072da28	cbz	x9, 0x72da3c
000000000072da2c	mov	x8, x9
000000000072da30	ldr	x9, [x9]
000000000072da34	cbnz	x9, 0x72da2c
000000000072da38	b	0x72da50
000000000072da3c	ldr	x8, [x27, #0x10]
000000000072da40	ldr	x9, [x8]
000000000072da44	cmp	x9, x27
000000000072da48	mov	x27, x8
000000000072da4c	b.ne	0x72da3c
000000000072da50	mov	x27, x8
000000000072da54	cmp	x8, x21
000000000072da58	b.ne	0x72d9ec
000000000072da5c	ldr	x27, [x22, #0x20]
000000000072da60	add	x21, x22, #0x28
000000000072da64	cmp	x27, x21
000000000072da68	b.eq	0x72daf4
000000000072da6c	add	x23, x22, #0x110
000000000072da70	add	x26, x22, #0x118
000000000072da74	adrp	x24, 631 ; 0x9a4000
000000000072da78	ldr	x24, [x24, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000072da7c	mov	x28, #0x69f000000000
000000000072da80	movk	x28, #0x40f8, lsl #48
000000000072da84	add	x25, x27, #0x20
000000000072da88	mov	x0, x23
000000000072da8c	mov	x1, x25
000000000072da90	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEdEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
000000000072da94	cmp	x26, x0
000000000072da98	b.ne	0x72dabc
000000000072da9c	str	x25, [sp, #0x8]
000000000072daa0	add	x3, sp, #0x8
000000000072daa4	add	x4, sp, #0x28
000000000072daa8	mov	x0, x23
000000000072daac	mov	x1, x25
000000000072dab0	mov	x2, x24
000000000072dab4	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEdEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000072dab8	str	x28, [x0, #0x38]
000000000072dabc	ldr	x9, [x27, #0x8]
000000000072dac0	cbz	x9, 0x72dad4
000000000072dac4	mov	x8, x9
000000000072dac8	ldr	x9, [x9]
000000000072dacc	cbnz	x9, 0x72dac4
000000000072dad0	b	0x72dae8
000000000072dad4	ldr	x8, [x27, #0x10]
000000000072dad8	ldr	x9, [x8]
000000000072dadc	cmp	x9, x27
000000000072dae0	mov	x27, x8
000000000072dae4	b.ne	0x72dad4
000000000072dae8	mov	x27, x8
000000000072daec	cmp	x8, x21
000000000072daf0	b.ne	0x72da84
000000000072daf4	ldr	x24, [x22, #0x8]
000000000072daf8	add	x21, x22, #0x10
000000000072dafc	cmp	x24, x21
000000000072db00	ldr	w26, [sp, #0x4]
000000000072db04	b.eq	0x72dba4
000000000072db08	add	x22, x22, #0xf8
000000000072db0c	adrp	x23, 631 ; 0x9a4000
000000000072db10	ldr	x23, [x23, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000072db14	mov	x25, #0x69f000000000
000000000072db18	movk	x25, #0x40f8, lsl #48
000000000072db1c	ldr	w8, [x24, #0x30]
000000000072db20	cmp	w8, #0x1
000000000072db24	b.ne	0x72db6c
000000000072db28	cbz	w19, 0x72db5c
000000000072db2c	tbnz	w26, #0x0, 0x72db3c
000000000072db30	ldr	d0, [x24, #0x38]
000000000072db34	fcmp	d0, #0.0
000000000072db38	b.le	0x72db5c
000000000072db3c	add	x1, x24, #0x20
000000000072db40	str	x1, [sp, #0x8]
000000000072db44	add	x3, sp, #0x8
000000000072db48	add	x4, sp, #0x28
000000000072db4c	mov	x0, x22
000000000072db50	mov	x2, x23
000000000072db54	bl	__ZNSt3__16__treeINS_12__value_typeIN2cs15AnalyzedElementEdEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000072db58	str	x25, [x0, #0x38]
000000000072db5c	cbz	w20, 0x72db6c
000000000072db60	ldr	w8, [x24, #0x34]
000000000072db64	cbnz	w8, 0x72db6c
000000000072db68	str	xzr, [x24, #0x38]
000000000072db6c	ldr	x9, [x24, #0x8]
000000000072db70	cbz	x9, 0x72db84
000000000072db74	mov	x8, x9
000000000072db78	ldr	x9, [x9]
000000000072db7c	cbnz	x9, 0x72db74
000000000072db80	b	0x72db98
000000000072db84	ldr	x8, [x24, #0x10]
000000000072db88	ldr	x9, [x8]
000000000072db8c	cmp	x9, x24
000000000072db90	mov	x24, x8
000000000072db94	b.ne	0x72db84
000000000072db98	mov	x24, x8
000000000072db9c	cmp	x8, x21
000000000072dba0	b.ne	0x72db1c
000000000072dba4	ldp	x29, x30, [sp, #0x90]
000000000072dba8	ldp	x20, x19, [sp, #0x80]
000000000072dbac	ldp	x22, x21, [sp, #0x70]
000000000072dbb0	ldp	x24, x23, [sp, #0x60]
000000000072dbb4	ldp	x26, x25, [sp, #0x50]
000000000072dbb8	ldp	x28, x27, [sp, #0x40]
000000000072dbbc	ldp	d9, d8, [sp, #0x30]
000000000072dbc0	add	sp, sp, #0xa0
000000000072dbc4	ret
```

### `ccFormulaQuery::Parse(char const*, ccErr**)`

- **符号原名**：`__ZN14ccFormulaQuery5ParseEPKcPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：148 行

```asm
000000000072dc08	sub	sp, sp, #0xa0
000000000072dc0c	stp	x26, x25, [sp, #0x50]
000000000072dc10	stp	x24, x23, [sp, #0x60]
000000000072dc14	stp	x22, x21, [sp, #0x70]
000000000072dc18	stp	x20, x19, [sp, #0x80]
000000000072dc1c	stp	x29, x30, [sp, #0x90]
000000000072dc20	add	x29, sp, #0x90
000000000072dc24	mov	x19, x2
000000000072dc28	mov	x20, x1
000000000072dc2c	mov	x21, x0
000000000072dc30	str	x1, [sp, #0x48]
000000000072dc34	strb	wzr, [x0, #0xf0]
000000000072dc38	add	x8, x1, #0x1
000000000072dc3c	ldurb	w9, [x8, #-0x1]
000000000072dc40	sub	w10, w9, #0x9
000000000072dc44	cmp	w10, #0x5
000000000072dc48	b.hs	0x72dc58
000000000072dc4c	str	x8, [sp, #0x48]
000000000072dc50	add	x8, x8, #0x1
000000000072dc54	b	0x72dc3c
000000000072dc58	cmp	w9, #0x20
000000000072dc5c	b.eq	0x72dc4c
000000000072dc60	cmp	w9, #0x3d
000000000072dc64	cset	w9, eq
000000000072dc68	strb	w9, [x21, #0xf1]
000000000072dc6c	b.ne	0x72dc74
000000000072dc70	str	x8, [sp, #0x48]
000000000072dc74	mov	w24, #0x1
000000000072dc78	adrp	x25, 575 ; 0x96c000
000000000072dc7c	add	x25, x25, #0xe18
000000000072dc80	stp	xzr, xzr, [sp, #0x38]
000000000072dc84	add	x1, sp, #0x48
000000000072dc88	add	x3, sp, #0x44
000000000072dc8c	add	x4, sp, #0x40
000000000072dc90	add	x5, sp, #0x3c
000000000072dc94	add	x6, sp, #0x38
000000000072dc98	mov	x0, x21
000000000072dc9c	mov	w2, #0x0
000000000072dca0	bl	__ZN14ccFormulaQuery10GetNextSymERPKccPiS3_S3_S3_
000000000072dca4	sub	w8, w0, #0x1
000000000072dca8	cmp	w8, #0x3
000000000072dcac	b.hi	0x72dcc0
000000000072dcb0	adr	x9, #-48
000000000072dcb4	ldrb	w10, [x25, x8]
000000000072dcb8	add	x9, x9, x10, lsl #2
000000000072dcbc	br	x9
000000000072dcc0	ldp	w8, w10, [sp, #0x40]
000000000072dcc4	sub	w9, w8, #0xe1
000000000072dcc8	sub	w11, w8, #0xdf
000000000072dccc	cmp	w9, #0x2
000000000072dcd0	csel	w22, w11, w10, lo
000000000072dcd4	csinc	w23, w8, wzr, hs
000000000072dcd8	strb	w24, [x21, #0xf0]
000000000072dcdc	ldr	w8, [sp, #0x3c]
000000000072dce0	scvtf	d0, w8
000000000072dce4	ldr	x8, [x21]
000000000072dce8	ldr	x8, [x8, #0x18]
000000000072dcec	movi	d1, #0000000000000000
000000000072dcf0	movi	d2, #0000000000000000
000000000072dcf4	mov	x0, x21
000000000072dcf8	mov	x1, x23
000000000072dcfc	mov	x2, x22
000000000072dd00	mov	w3, #0x0
000000000072dd04	mov	w4, #0x1
000000000072dd08	blr	x8
000000000072dd0c	ldr	w8, [sp, #0x38]
000000000072dd10	scvtf	d0, w8
000000000072dd14	mov	x0, x21
000000000072dd18	mov	x1, x23
000000000072dd1c	mov	x2, x22
000000000072dd20	bl	__ZN14ccFormulaQuery17IncrementRangeMaxEdii
000000000072dd24	b	0x72dc80
000000000072dd28	adrp	x1, 547 ; 0x950000
000000000072dd2c	add	x1, x1, #0xf5a ; literal pool for: "Invalid token in formula: "
000000000072dd30	add	x0, sp, #0x8
000000000072dd34	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000072dd38	add	x0, sp, #0x8
000000000072dd3c	mov	x1, x20
000000000072dd40	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000072dd44	ldr	q0, [x0]
000000000072dd48	ldr	x8, [x0, #0x10]
000000000072dd4c	str	x8, [sp, #0x30]
000000000072dd50	str	q0, [sp, #0x20]
000000000072dd54	stp	xzr, xzr, [x0, #0x8]
000000000072dd58	str	xzr, [x0]
000000000072dd5c	add	x1, sp, #0x20
000000000072dd60	mov	x0, x19
000000000072dd64	bl	__Z6SetFREPP5ccErrRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
000000000072dd68	mov	x19, x0
000000000072dd6c	ldrsb	w8, [sp, #0x37]
000000000072dd70	tbz	w8, #0x1f, 0x72dd7c
000000000072dd74	ldr	x0, [sp, #0x20]
000000000072dd78	bl	0x889280 ; symbol stub for: __ZdlPv
000000000072dd7c	ldrsb	w8, [sp, #0x1f]
000000000072dd80	tbz	w8, #0x1f, 0x72ddec
000000000072dd84	ldr	x0, [sp, #0x8]
000000000072dd88	b	0x72dde8
000000000072dd8c	ldrb	w8, [x21, #0xf0]
000000000072dd90	cbz	w8, 0x72ddbc
000000000072dd94	mov	w19, #0x1
000000000072dd98	b	0x72ddec
000000000072dd9c	adrp	x1, 547 ; 0x950000
000000000072dda0	add	x1, x1, #0xf2e ; literal pool for: "Reaction searching by formula not supported"
000000000072dda4	add	x0, sp, #0x20
000000000072dda8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000072ddac	add	x1, sp, #0x20
000000000072ddb0	mov	x0, x19
000000000072ddb4	bl	__Z6SetFREPP5ccErrRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
000000000072ddb8	b	0x72ddd8
000000000072ddbc	adrp	x1, 547 ; 0x950000
000000000072ddc0	add	x1, x1, #0xf75 ; literal pool for: "Non-sensical formula"
000000000072ddc4	add	x0, sp, #0x20
000000000072ddc8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000072ddcc	add	x1, sp, #0x20
000000000072ddd0	mov	x0, x19
000000000072ddd4	bl	__Z6SetFREPP5ccErrRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
000000000072ddd8	mov	x19, x0
000000000072dddc	ldrsb	w8, [sp, #0x37]
000000000072dde0	tbz	w8, #0x1f, 0x72ddec
000000000072dde4	ldr	x0, [sp, #0x20]
000000000072dde8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000072ddec	mov	x0, x19
000000000072ddf0	ldp	x29, x30, [sp, #0x90]
000000000072ddf4	ldp	x20, x19, [sp, #0x80]
000000000072ddf8	ldp	x22, x21, [sp, #0x70]
000000000072ddfc	ldp	x24, x23, [sp, #0x60]
000000000072de00	ldp	x26, x25, [sp, #0x50]
000000000072de04	add	sp, sp, #0xa0
000000000072de08	ret
000000000072de0c	b	0x72de10
000000000072de10	mov	x19, x0
000000000072de14	ldrsb	w8, [sp, #0x37]
000000000072de18	tbz	w8, #0x1f, 0x72de50
000000000072de1c	ldr	x0, [sp, #0x20]
000000000072de20	b	0x72de4c
000000000072de24	mov	x19, x0
000000000072de28	ldrsb	w8, [sp, #0x37]
000000000072de2c	tbz	w8, #0x1f, 0x72de40
000000000072de30	ldr	x0, [sp, #0x20]
000000000072de34	bl	0x889280 ; symbol stub for: __ZdlPv
000000000072de38	b	0x72de40
000000000072de3c	mov	x19, x0
000000000072de40	ldrsb	w8, [sp, #0x1f]
000000000072de44	tbz	w8, #0x1f, 0x72de50
000000000072de48	ldr	x0, [sp, #0x8]
000000000072de4c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000072de50	mov	x0, x19
000000000072de54	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccFormulaQuery::GetChargeCount(char const*&, int*, int*, bool)`

- **符号原名**：`__ZN14ccFormulaQuery14GetChargeCountERPKcPiS3_b`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：111 行

```asm
000000000072e02c	sub	sp, sp, #0x60
000000000072e030	stp	x26, x25, [sp, #0x10]
000000000072e034	stp	x24, x23, [sp, #0x20]
000000000072e038	stp	x22, x21, [sp, #0x30]
000000000072e03c	stp	x20, x19, [sp, #0x40]
000000000072e040	stp	x29, x30, [sp, #0x50]
000000000072e044	add	x29, sp, #0x50
000000000072e048	mov	x22, x4
000000000072e04c	mov	x20, x3
000000000072e050	mov	x21, x2
000000000072e054	mov	x23, x1
000000000072e058	mov	x19, x0
000000000072e05c	ldr	x8, [x1]
000000000072e060	add	x8, x8, #0x1
000000000072e064	mov	w25, #0x1
000000000072e068	ldurb	w24, [x8, #-0x1]
000000000072e06c	sub	w9, w24, #0x9
000000000072e070	cmp	w9, #0x5
000000000072e074	b.hs	0x72e088
000000000072e078	mov	w25, #0x0
000000000072e07c	str	x8, [x23]
000000000072e080	add	x8, x8, #0x1
000000000072e084	b	0x72e068
000000000072e088	cmp	w24, #0x20
000000000072e08c	b.eq	0x72e078
000000000072e090	cmp	w24, #0x2d
000000000072e094	mov	w9, #0x1
000000000072e098	lsl	x9, x9, x24
000000000072e09c	mov	x10, #0x2c0000000000
000000000072e0a0	and	x9, x9, x10
000000000072e0a4	ccmp	x9, #0x0, #0x4, ls
000000000072e0a8	b.eq	0x72e13c
000000000072e0ac	cmp	w24, #0x2d
000000000072e0b0	b.ne	0x72e0c8
000000000072e0b4	ldrb	w9, [x8]
000000000072e0b8	cmp	w9, #0x3e
000000000072e0bc	b.ne	0x72e0c8
000000000072e0c0	mov	w0, #0x4
000000000072e0c4	b	0x72e1cc
000000000072e0c8	mov	w26, #0x0
000000000072e0cc	str	x8, [x23]
000000000072e0d0	ldrb	w9, [x8]
000000000072e0d4	sub	w10, w9, #0x9
000000000072e0d8	cmp	w10, #0x5
000000000072e0dc	b.hs	0x72e0ec
000000000072e0e0	add	x8, x8, #0x1
000000000072e0e4	mov	w26, #0x1
000000000072e0e8	b	0x72e0cc
000000000072e0ec	cmp	w9, #0x20
000000000072e0f0	b.eq	0x72e0e0
000000000072e0f4	strb	wzr, [sp, #0xf]
000000000072e0f8	add	x1, sp, #0xf
000000000072e0fc	mov	x0, x23
000000000072e100	bl	__ZL6GetNumRPKcPb
000000000072e104	ldrb	w8, [sp, #0xf]
000000000072e108	cbz	w8, 0x72e14c
000000000072e10c	cmp	w24, #0x2d
000000000072e110	b.ne	0x72e160
000000000072e114	orr	w8, w25, w26
000000000072e118	tbz	w8, #0x0, 0x72e160
000000000072e11c	cbz	w22, 0x72e160
000000000072e120	str	w0, [x20]
000000000072e124	ldr	w8, [x21]
000000000072e128	cmp	w0, w8
000000000072e12c	b.ge	0x72e1c8
000000000072e130	str	w0, [x21]
000000000072e134	str	w8, [x20]
000000000072e138	b	0x72e1c8
000000000072e13c	mov	w0, #0x0
000000000072e140	ldr	w8, [x21]
000000000072e144	str	w8, [x20]
000000000072e148	b	0x72e1cc
000000000072e14c	ldr	x8, [x23]
000000000072e150	ldrb	w8, [x8]
000000000072e154	cbz	w8, 0x72e188
000000000072e158	mov	w0, #0x1
000000000072e15c	b	0x72e1cc
000000000072e160	cmp	w24, #0x2a
000000000072e164	b.ne	0x72e178
000000000072e168	scvtf	d0, w0
000000000072e16c	ldr	x8, [x19]
000000000072e170	ldr	x8, [x8, #0x30]
000000000072e174	b	0x72e1c0
000000000072e178	cmp	w24, #0x2d
000000000072e17c	cneg	w8, w0, eq
000000000072e180	scvtf	d0, w8
000000000072e184	b	0x72e1b8
000000000072e188	ldr	w8, [x21]
000000000072e18c	str	w8, [x20]
000000000072e190	cmp	w24, #0x2a
000000000072e194	b.ne	0x72e1a8
000000000072e198	ldr	x8, [x19]
000000000072e19c	ldr	x8, [x8, #0x30]
000000000072e1a0	fmov	d0, #1.00000000
000000000072e1a4	b	0x72e1c0
000000000072e1a8	cmp	w24, #0x2d
000000000072e1ac	fmov	d0, #1.00000000
000000000072e1b0	fmov	d1, #-1.00000000
000000000072e1b4	fcsel	d0, d1, d0, eq
000000000072e1b8	ldr	x8, [x19]
000000000072e1bc	ldr	x8, [x8, #0x28]
000000000072e1c0	mov	x0, x19
000000000072e1c4	blr	x8
000000000072e1c8	mov	w0, #0x0
000000000072e1cc	ldp	x29, x30, [sp, #0x50]
000000000072e1d0	ldp	x20, x19, [sp, #0x40]
000000000072e1d4	ldp	x22, x21, [sp, #0x30]
000000000072e1d8	ldp	x24, x23, [sp, #0x20]
000000000072e1dc	ldp	x26, x25, [sp, #0x10]
000000000072e1e0	add	sp, sp, #0x60
000000000072e1e4	ret
```

### `ccFormulaQuery::GetNextSym(char const*&, char, int*, int*, int*, int*)`

- **符号原名**：`__ZN14ccFormulaQuery10GetNextSymERPKccPiS3_S3_S3_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：108 行

```asm
000000000072e5f4	sub	sp, sp, #0x50
000000000072e5f8	stp	x24, x23, [sp, #0x10]
000000000072e5fc	stp	x22, x21, [sp, #0x20]
000000000072e600	stp	x20, x19, [sp, #0x30]
000000000072e604	stp	x29, x30, [sp, #0x40]
000000000072e608	add	x29, sp, #0x40
000000000072e60c	mov	x21, x6
000000000072e610	mov	x22, x5
000000000072e614	mov	x23, x4
000000000072e618	mov	x24, x3
000000000072e61c	mov	x19, x1
000000000072e620	mov	x20, x0
000000000072e624	ldr	x8, [x1]
000000000072e628	add	x9, x8, #0x1
000000000072e62c	ldurb	w8, [x9, #-0x1]
000000000072e630	sub	w10, w8, #0x9
000000000072e634	cmp	w10, #0x5
000000000072e638	b.hs	0x72e648
000000000072e63c	str	x9, [x19]
000000000072e640	add	x9, x9, #0x1
000000000072e644	b	0x72e62c
000000000072e648	cmp	w8, #0x27
000000000072e64c	b.le	0x72e65c
000000000072e650	cmp	w8, #0x2c
000000000072e654	b.eq	0x72e63c
000000000072e658	b	0x72e670
000000000072e65c	cmp	w8, #0x20
000000000072e660	b.eq	0x72e63c
000000000072e664	cbnz	w8, 0x72e6cc
000000000072e668	mov	w0, #0x2
000000000072e66c	b	0x72e6b4
000000000072e670	cmp	w8, #0x28
000000000072e674	b.eq	0x72e694
000000000072e678	cmp	w8, #0x5b
000000000072e67c	b.ne	0x72e6cc
000000000072e680	str	x9, [x19]
000000000072e684	mov	x0, x20
000000000072e688	mov	x1, x19
000000000072e68c	mov	w2, #0x5d
000000000072e690	b	0x72e6a4
000000000072e694	str	x9, [x19]
000000000072e698	mov	x0, x20
000000000072e69c	mov	x1, x19
000000000072e6a0	mov	w2, #0x29
000000000072e6a4	bl	__ZN14ccFormulaQuery8DoParensERPKcc
000000000072e6a8	cmp	w0, #0x0
000000000072e6ac	mov	w8, #0x3
000000000072e6b0	csinc	w0, w8, wzr, ne
000000000072e6b4	ldp	x29, x30, [sp, #0x40]
000000000072e6b8	ldp	x20, x19, [sp, #0x30]
000000000072e6bc	ldp	x22, x21, [sp, #0x20]
000000000072e6c0	ldp	x24, x23, [sp, #0x10]
000000000072e6c4	add	sp, sp, #0x50
000000000072e6c8	ret
000000000072e6cc	sub	w9, w8, #0x30
000000000072e6d0	cmp	w9, #0x9
000000000072e6d4	b.hi	0x72e6f0
000000000072e6d8	mov	x0, x19
000000000072e6dc	mov	x1, #0x0
000000000072e6e0	bl	__ZL6GetNumRPKcPb
000000000072e6e4	str	w0, [x24]
000000000072e6e8	ldr	x8, [x19]
000000000072e6ec	ldrb	w8, [x8]
000000000072e6f0	sxtb	w0, w8
000000000072e6f4	tbnz	w8, #0x7, 0x72e74c
000000000072e6f8	adrp	x8, 630 ; 0x9a4000
000000000072e6fc	ldr	x8, [x8, #0xf8] ; literal pool symbol address: __DefaultRuneLocale
000000000072e700	add	x8, x8, w0, uxtw #2
000000000072e704	ldr	w8, [x8, #0x3c]
000000000072e708	and	w0, w8, #0x100
000000000072e70c	cbz	w0, 0x72e758
000000000072e710	ldr	x0, [x19]
000000000072e714	add	x1, sp, #0xc
000000000072e718	bl	__ZL18DecipherElementSymPKcPi
000000000072e71c	str	w0, [x23]
000000000072e720	cbz	w0, 0x72e79c
000000000072e724	ldrsw	x8, [sp, #0xc]
000000000072e728	ldr	x9, [x19]
000000000072e72c	add	x8, x9, x8
000000000072e730	str	x8, [x19]
000000000072e734	mov	x0, x20
000000000072e738	mov	x1, x19
000000000072e73c	mov	x2, x22
000000000072e740	mov	x3, x21
000000000072e744	bl	__ZN14ccFormulaQuery9GetQCountERPKcPiS3_
000000000072e748	b	0x72e6b4
000000000072e74c	mov	w1, #0x100
000000000072e750	bl	0x889364 ; symbol stub for: ___maskrune
000000000072e754	cbnz	w0, 0x72e710
000000000072e758	ldr	x8, [x19]
000000000072e75c	ldrb	w8, [x8]
000000000072e760	cmp	w8, #0x2d
000000000072e764	mov	w9, #0x1
000000000072e768	lsl	x8, x9, x8
000000000072e76c	mov	x9, #0x2c0000000000
000000000072e770	and	x8, x8, x9
000000000072e774	ccmp	x8, #0x0, #0x4, ls
000000000072e778	b.eq	0x72e79c
000000000072e77c	stp	wzr, wzr, [sp, #0x4]
000000000072e780	add	x2, sp, #0x8
000000000072e784	add	x3, sp, #0x4
000000000072e788	mov	x0, x20
000000000072e78c	mov	x1, x19
000000000072e790	mov	w4, #0x0
000000000072e794	bl	__ZN14ccFormulaQuery14GetChargeCountERPKcPiS3_b
000000000072e798	b	0x72e6b4
000000000072e79c	mov	w0, #0x1
000000000072e7a0	b	0x72e6b4
```

### `ccFormulaQuery::GetRangeMax(int, int) const`

- **符号原名**：`__ZNK14ccFormulaQuery11GetRangeMaxEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：102 行

```asm
000000000072d218	sub	sp, sp, #0x70
000000000072d21c	stp	d9, d8, [sp, #0x20]
000000000072d220	stp	x24, x23, [sp, #0x30]
000000000072d224	stp	x22, x21, [sp, #0x40]
000000000072d228	stp	x20, x19, [sp, #0x50]
000000000072d22c	stp	x29, x30, [sp, #0x60]
000000000072d230	add	x29, sp, #0x60
000000000072d234	mov	x19, x1
000000000072d238	mov	x21, x0
000000000072d23c	sub	w8, w1, #0x1
000000000072d240	cmp	w8, #0x76
000000000072d244	b.hs	0x72d300
000000000072d248	mov	x20, x2
000000000072d24c	mov	x0, sp
000000000072d250	mov	x1, x19
000000000072d254	mov	w2, #0x0
000000000072d258	bl	__ZN2cs15AnalyzedElementC1Eii
000000000072d25c	ldr	x23, [x21, #0x100]
000000000072d260	cbz	x23, 0x72d32c
000000000072d264	add	x21, x21, #0x100
000000000072d268	mov	x22, x21
000000000072d26c	add	x0, x23, #0x20
000000000072d270	mov	x1, sp
000000000072d274	bl	__ZNK2cs15AnalyzedElementltERKS0_
000000000072d278	add	x8, x23, #0x8
000000000072d27c	cmp	w0, #0x0
000000000072d280	csel	x8, x8, x23, ne
000000000072d284	csel	x22, x22, x23, ne
000000000072d288	ldr	x23, [x8]
000000000072d28c	cbnz	x23, 0x72d26c
000000000072d290	cmp	x22, x21
000000000072d294	b.eq	0x72d32c
000000000072d298	movi	d8, #0000000000000000
000000000072d29c	ldr	w8, [x22, #0x30]
000000000072d2a0	cmp	w8, w19
000000000072d2a4	b.ne	0x72d374
000000000072d2a8	cmn	w20, #0x1
000000000072d2ac	b.eq	0x72d2bc
000000000072d2b0	ldr	w8, [x22, #0x34]
000000000072d2b4	cmp	w8, w20
000000000072d2b8	b.ne	0x72d2c4
000000000072d2bc	ldr	d0, [x22, #0x38]
000000000072d2c0	fadd	d8, d8, d0
000000000072d2c4	ldr	x9, [x22, #0x8]
000000000072d2c8	cbz	x9, 0x72d2dc
000000000072d2cc	mov	x8, x9
000000000072d2d0	ldr	x9, [x9]
000000000072d2d4	cbnz	x9, 0x72d2cc
000000000072d2d8	b	0x72d2f0
000000000072d2dc	ldr	x8, [x22, #0x10]
000000000072d2e0	ldr	x9, [x8]
000000000072d2e4	cmp	x9, x22
000000000072d2e8	mov	x22, x8
000000000072d2ec	b.ne	0x72d2dc
000000000072d2f0	mov	x22, x8
000000000072d2f4	cmp	x8, x21
000000000072d2f8	b.ne	0x72d29c
000000000072d2fc	b	0x72d374
000000000072d300	adrp	x0, 712 ; 0x9f5000
000000000072d304	add	x0, x0, #0x780
000000000072d308	mov	x1, x19
000000000072d30c	bl	__ZNK15ccPeriodicTable9GetSymbolEi
000000000072d310	ldrsb	w8, [x0, #0x17]
000000000072d314	tbnz	w8, #0x1f, 0x72d334
000000000072d318	ldr	q0, [x0]
000000000072d31c	ldr	x8, [x0, #0x10]
000000000072d320	str	x8, [sp, #0x10]
000000000072d324	str	q0, [sp]
000000000072d328	b	0x72d340
000000000072d32c	movi	d8, #0000000000000000
000000000072d330	b	0x72d374
000000000072d334	ldp	x1, x2, [x0]
000000000072d338	mov	x0, sp
000000000072d33c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000072d340	add	x0, x21, #0x110
000000000072d344	mov	x1, sp
000000000072d348	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEdEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_21__tree_const_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
000000000072d34c	add	x8, x21, #0x118
000000000072d350	cmp	x8, x0
000000000072d354	b.eq	0x72d360
000000000072d358	ldr	d8, [x0, #0x38]
000000000072d35c	b	0x72d364
000000000072d360	movi	d8, #0000000000000000
000000000072d364	ldrsb	w8, [sp, #0x17]
000000000072d368	tbz	w8, #0x1f, 0x72d374
000000000072d36c	ldr	x0, [sp]
000000000072d370	bl	0x889280 ; symbol stub for: __ZdlPv
000000000072d374	fmov	d0, d8
000000000072d378	ldp	x29, x30, [sp, #0x60]
000000000072d37c	ldp	x20, x19, [sp, #0x50]
000000000072d380	ldp	x22, x21, [sp, #0x40]
000000000072d384	ldp	x24, x23, [sp, #0x30]
000000000072d388	ldp	d9, d8, [sp, #0x20]
000000000072d38c	add	sp, sp, #0x70
000000000072d390	ret
000000000072d394	mov	x19, x0
000000000072d398	ldrsb	w8, [sp, #0x17]
000000000072d39c	tbz	w8, #0x1f, 0x72d3a8
000000000072d3a0	ldr	x0, [sp]
000000000072d3a4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000072d3a8	mov	x0, x19
000000000072d3ac	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccFormulaQuery::ClearRange(int, int)`

- **符号原名**：`__ZN14ccFormulaQuery10ClearRangeEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：93 行

```asm
000000000072d600	sub	sp, sp, #0x50
000000000072d604	stp	x22, x21, [sp, #0x20]
000000000072d608	stp	x20, x19, [sp, #0x30]
000000000072d60c	stp	x29, x30, [sp, #0x40]
000000000072d610	add	x29, sp, #0x40
000000000072d614	mov	x21, x2
000000000072d618	mov	x20, x1
000000000072d61c	mov	x19, x0
000000000072d620	ldr	x8, [x0]
000000000072d624	ldr	x8, [x8, #0x48]
000000000072d628	blr	x8
000000000072d62c	fneg	d0, d0
000000000072d630	ldr	x8, [x19]
000000000072d634	ldr	x8, [x8, #0x18]
000000000072d638	movi	d1, #0000000000000000
000000000072d63c	movi	d2, #0000000000000000
000000000072d640	mov	x0, x19
000000000072d644	mov	x1, x20
000000000072d648	mov	x2, x21
000000000072d64c	mov	w3, #0x0
000000000072d650	mov	w4, #0x0
000000000072d654	blr	x8
000000000072d658	sub	w8, w20, #0x1
000000000072d65c	cmp	w8, #0x76
000000000072d660	b.hs	0x72d6c4
000000000072d664	add	x22, x19, #0xf8
000000000072d668	mov	x0, sp
000000000072d66c	mov	x1, x20
000000000072d670	mov	x2, x21
000000000072d674	bl	__ZN2cs15AnalyzedElementC1Eii
000000000072d678	mov	x1, sp
000000000072d67c	mov	x0, x22
000000000072d680	bl	__ZNSt3__16__treeINS_12__value_typeIN2cs15AnalyzedElementEdEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE4findIS3_EENS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEERKT_
000000000072d684	add	x8, x19, #0x100
000000000072d688	cmp	x8, x0
000000000072d68c	b.eq	0x72d740
000000000072d690	mov	x0, sp
000000000072d694	mov	x1, x20
000000000072d698	mov	x2, x21
000000000072d69c	bl	__ZN2cs15AnalyzedElementC1Eii
000000000072d6a0	mov	x1, sp
000000000072d6a4	mov	x0, x22
000000000072d6a8	bl	__ZNSt3__16__treeINS_12__value_typeIN2cs15AnalyzedElementEdEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE4findIS3_EENS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEERKT_
000000000072d6ac	mov	x19, x0
000000000072d6b0	mov	x0, x22
000000000072d6b4	mov	x1, x19
000000000072d6b8	bl	__ZNSt3__16__treeINS_12__value_typeIN2cs15AnalyzedElementEdEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE21__remove_node_pointerEPNS_11__tree_nodeIS4_PvEE
000000000072d6bc	mov	x0, x19
000000000072d6c0	b	0x72d73c
000000000072d6c4	adrp	x0, 712 ; 0x9f5000
000000000072d6c8	add	x0, x0, #0x780
000000000072d6cc	mov	x1, x20
000000000072d6d0	bl	__ZNK15ccPeriodicTable9GetSymbolEi
000000000072d6d4	ldrsb	w8, [x0, #0x17]
000000000072d6d8	tbnz	w8, #0x1f, 0x72d6f0
000000000072d6dc	ldr	q0, [x0]
000000000072d6e0	ldr	x8, [x0, #0x10]
000000000072d6e4	str	x8, [sp, #0x10]
000000000072d6e8	str	q0, [sp]
000000000072d6ec	b	0x72d6fc
000000000072d6f0	ldp	x1, x2, [x0]
000000000072d6f4	mov	x0, sp
000000000072d6f8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000072d6fc	add	x20, x19, #0x110
000000000072d700	mov	x1, sp
000000000072d704	mov	x0, x20
000000000072d708	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEdEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
000000000072d70c	add	x8, x19, #0x118
000000000072d710	cmp	x8, x0
000000000072d714	b.eq	0x72d730
000000000072d718	mov	x1, sp
000000000072d71c	mov	x0, x20
000000000072d720	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEdEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
000000000072d724	mov	x1, x0
000000000072d728	mov	x0, x20
000000000072d72c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEdEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE5eraseENS_21__tree_const_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEE
000000000072d730	ldrsb	w8, [sp, #0x17]
000000000072d734	tbz	w8, #0x1f, 0x72d740
000000000072d738	ldr	x0, [sp]
000000000072d73c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000072d740	ldp	x29, x30, [sp, #0x40]
000000000072d744	ldp	x20, x19, [sp, #0x30]
000000000072d748	ldp	x22, x21, [sp, #0x20]
000000000072d74c	add	sp, sp, #0x50
000000000072d750	ret
000000000072d754	b	0x72d758
000000000072d758	mov	x19, x0
000000000072d75c	ldrsb	w8, [sp, #0x17]
000000000072d760	tbz	w8, #0x1f, 0x72d76c
000000000072d764	ldr	x0, [sp]
000000000072d768	bl	0x889280 ; symbol stub for: __ZdlPv
000000000072d76c	mov	x0, x19
000000000072d770	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccFormulaQuery::ElementPresent(int, int) const`

- **符号原名**：`__ZNK14ccFormulaQuery14ElementPresentEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：85 行

```asm
000000000072d3b0	sub	sp, sp, #0x50
000000000072d3b4	stp	x22, x21, [sp, #0x20]
000000000072d3b8	stp	x20, x19, [sp, #0x30]
000000000072d3bc	stp	x29, x30, [sp, #0x40]
000000000072d3c0	add	x29, sp, #0x40
000000000072d3c4	mov	x20, x1
000000000072d3c8	mov	x19, x0
000000000072d3cc	sub	w8, w1, #0x1
000000000072d3d0	cmp	w8, #0x76
000000000072d3d4	b.hs	0x72d40c
000000000072d3d8	cmn	w2, #0x1
000000000072d3dc	b.eq	0x72d438
000000000072d3e0	add	x21, x19, #0xf8
000000000072d3e4	mov	x0, sp
000000000072d3e8	mov	x1, x20
000000000072d3ec	bl	__ZN2cs15AnalyzedElementC1Eii
000000000072d3f0	mov	x1, sp
000000000072d3f4	mov	x0, x21
000000000072d3f8	bl	__ZNKSt3__16__treeINS_12__value_typeIN2cs15AnalyzedElementEdEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE4findIS3_EENS_21__tree_const_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEERKT_
000000000072d3fc	add	x8, x19, #0x100
000000000072d400	cmp	x8, x0
000000000072d404	cset	w19, ne
000000000072d408	b	0x72d4d0
000000000072d40c	adrp	x0, 712 ; 0x9f5000
000000000072d410	add	x0, x0, #0x780
000000000072d414	mov	x1, x20
000000000072d418	bl	__ZNK15ccPeriodicTable9GetSymbolEi
000000000072d41c	ldrsb	w8, [x0, #0x17]
000000000072d420	tbnz	w8, #0x1f, 0x72d494
000000000072d424	ldr	q0, [x0]
000000000072d428	ldr	x8, [x0, #0x10]
000000000072d42c	str	x8, [sp, #0x10]
000000000072d430	str	q0, [sp]
000000000072d434	b	0x72d4a0
000000000072d438	mov	x0, sp
000000000072d43c	mov	x1, x20
000000000072d440	mov	w2, #0x0
000000000072d444	bl	__ZN2cs15AnalyzedElementC1Eii
000000000072d448	ldr	x21, [x19, #0x100]
000000000072d44c	cbz	x21, 0x72d4cc
000000000072d450	add	x19, x19, #0x100
000000000072d454	mov	x22, x19
000000000072d458	add	x0, x21, #0x20
000000000072d45c	mov	x1, sp
000000000072d460	bl	__ZNK2cs15AnalyzedElementltERKS0_
000000000072d464	add	x8, x21, #0x8
000000000072d468	cmp	w0, #0x0
000000000072d46c	csel	x8, x8, x21, ne
000000000072d470	csel	x22, x22, x21, ne
000000000072d474	ldr	x21, [x8]
000000000072d478	cbnz	x21, 0x72d458
000000000072d47c	cmp	x22, x19
000000000072d480	b.eq	0x72d4cc
000000000072d484	ldr	w8, [x22, #0x30]
000000000072d488	cmp	w8, w20
000000000072d48c	cset	w19, eq
000000000072d490	b	0x72d4d0
000000000072d494	ldp	x1, x2, [x0]
000000000072d498	mov	x0, sp
000000000072d49c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000072d4a0	add	x0, x19, #0x110
000000000072d4a4	mov	x1, sp
000000000072d4a8	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEdEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_21__tree_const_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
000000000072d4ac	add	x8, x19, #0x118
000000000072d4b0	cmp	x8, x0
000000000072d4b4	cset	w19, ne
000000000072d4b8	ldrsb	w8, [sp, #0x17]
000000000072d4bc	tbz	w8, #0x1f, 0x72d4d0
000000000072d4c0	ldr	x0, [sp]
000000000072d4c4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000072d4c8	b	0x72d4d0
000000000072d4cc	mov	w19, #0x0
000000000072d4d0	mov	x0, x19
000000000072d4d4	ldp	x29, x30, [sp, #0x40]
000000000072d4d8	ldp	x20, x19, [sp, #0x30]
000000000072d4dc	ldp	x22, x21, [sp, #0x20]
000000000072d4e0	add	sp, sp, #0x50
000000000072d4e4	ret
000000000072d4e8	mov	x19, x0
000000000072d4ec	ldrsb	w8, [sp, #0x17]
000000000072d4f0	tbz	w8, #0x1f, 0x72d4fc
000000000072d4f4	ldr	x0, [sp]
000000000072d4f8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000072d4fc	mov	x0, x19
000000000072d500	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccFormulaQuery::GetQCount(char const*&, int*, int*)`

- **符号原名**：`__ZN14ccFormulaQuery9GetQCountERPKcPiS3_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：76 行

```asm
000000000072de58	sub	sp, sp, #0x50
000000000072de5c	stp	x24, x23, [sp, #0x10]
000000000072de60	stp	x22, x21, [sp, #0x20]
000000000072de64	stp	x20, x19, [sp, #0x30]
000000000072de68	stp	x29, x30, [sp, #0x40]
000000000072de6c	add	x29, sp, #0x40
000000000072de70	mov	x19, x3
000000000072de74	mov	x20, x2
000000000072de78	mov	x21, x1
000000000072de7c	mov	x22, x0
000000000072de80	ldr	x8, [x1]
000000000072de84	add	x8, x8, #0x1
000000000072de88	ldurb	w23, [x8, #-0x1]
000000000072de8c	sub	w9, w23, #0x9
000000000072de90	cmp	w9, #0x5
000000000072de94	b.hs	0x72dea0
000000000072de98	str	x8, [x21]
000000000072de9c	b	0x72de84
000000000072dea0	cmp	w23, #0x20
000000000072dea4	b.eq	0x72de98
000000000072dea8	cmp	w23, #0x3c
000000000072deac	b.eq	0x72deb8
000000000072deb0	cmp	w23, #0x3e
000000000072deb4	b.ne	0x72df04
000000000072deb8	str	x8, [x21]
000000000072debc	ldrb	w22, [x8]
000000000072dec0	cmp	w22, #0x3d
000000000072dec4	b.ne	0x72ded0
000000000072dec8	add	x8, x8, #0x1
000000000072decc	str	x8, [x21]
000000000072ded0	strb	wzr, [sp, #0xf]
000000000072ded4	add	x1, sp, #0xf
000000000072ded8	mov	x0, x21
000000000072dedc	bl	__ZL6GetNumRPKcPb
000000000072dee0	ldrb	w8, [sp, #0xf]
000000000072dee4	cbz	w8, 0x72df4c
000000000072dee8	cmp	w23, #0x3c
000000000072deec	b.ne	0x72df54
000000000072def0	cmp	w22, #0x3d
000000000072def4	cset	w8, ne
000000000072def8	str	wzr, [x20]
000000000072defc	sub	w8, w0, w8
000000000072df00	b	0x72df68
000000000072df04	strb	wzr, [sp, #0xe]
000000000072df08	add	x1, sp, #0xe
000000000072df0c	mov	x0, x21
000000000072df10	bl	__ZL6GetNumRPKcPb
000000000072df14	str	w0, [x20]
000000000072df18	ldrb	w8, [sp, #0xe]
000000000072df1c	cbnz	w8, 0x72df2c
000000000072df20	mov	w9, #0x1
000000000072df24	str	w9, [x19]
000000000072df28	str	w9, [x20]
000000000072df2c	cmp	w8, #0x0
000000000072df30	cset	w4, ne
000000000072df34	mov	x0, x22
000000000072df38	mov	x1, x21
000000000072df3c	mov	x2, x20
000000000072df40	mov	x3, x19
000000000072df44	bl	__ZN14ccFormulaQuery14GetChargeCountERPKcPiS3_b
000000000072df48	b	0x72df70
000000000072df4c	mov	w0, #0x1
000000000072df50	b	0x72df70
000000000072df54	cmp	w22, #0x3d
000000000072df58	cinc	w8, w0, ne
000000000072df5c	str	w8, [x20]
000000000072df60	mov	w8, #0x869f
000000000072df64	movk	w8, #0x1, lsl #16
000000000072df68	mov	w0, #0x0
000000000072df6c	str	w8, [x19]
000000000072df70	ldp	x29, x30, [sp, #0x40]
000000000072df74	ldp	x20, x19, [sp, #0x30]
000000000072df78	ldp	x22, x21, [sp, #0x20]
000000000072df7c	ldp	x24, x23, [sp, #0x10]
000000000072df80	add	sp, sp, #0x50
000000000072df84	ret
```

### `ccFormulaQuery::DoParens(char const*&, char)`

- **符号原名**：`__ZN14ccFormulaQuery8DoParensERPKcc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：75 行

```asm
000000000072e7a4	sub	sp, sp, #0x60
000000000072e7a8	stp	x24, x23, [sp, #0x20]
000000000072e7ac	stp	x22, x21, [sp, #0x30]
000000000072e7b0	stp	x20, x19, [sp, #0x40]
000000000072e7b4	stp	x29, x30, [sp, #0x50]
000000000072e7b8	add	x29, sp, #0x50
000000000072e7bc	mov	x19, x2
000000000072e7c0	mov	x21, x1
000000000072e7c4	mov	x20, x0
000000000072e7c8	ldr	x0, [x1]
000000000072e7cc	str	x0, [sp, #0x18]
000000000072e7d0	mov	x1, x2
000000000072e7d4	bl	0x889b50 ; symbol stub for: _strchr
000000000072e7d8	cbz	x0, 0x72e8b8
000000000072e7dc	add	x8, x0, #0x1
000000000072e7e0	str	x8, [x21]
000000000072e7e4	add	x1, sp, #0x17
000000000072e7e8	mov	x0, x21
000000000072e7ec	bl	__ZL6GetNumRPKcPb
000000000072e7f0	ldrb	w8, [sp, #0x17]
000000000072e7f4	cmp	w8, #0x0
000000000072e7f8	csinc	w23, w0, wzr, ne
000000000072e7fc	mov	w24, #0x1
000000000072e800	str	wzr, [sp, #0x10]
000000000072e804	str	xzr, [sp, #0x8]
000000000072e808	str	wzr, [sp, #0x4]
000000000072e80c	add	x1, sp, #0x18
000000000072e810	add	x3, sp, #0x10
000000000072e814	add	x4, sp, #0xc
000000000072e818	add	x5, sp, #0x8
000000000072e81c	add	x6, sp, #0x4
000000000072e820	mov	x0, x20
000000000072e824	mov	w2, #0x0
000000000072e828	bl	__ZN14ccFormulaQuery10GetNextSymERPKccPiS3_S3_S3_
000000000072e82c	cmp	w0, #0x3
000000000072e830	b.eq	0x72e800
000000000072e834	cmp	w0, #0x2
000000000072e838	b.eq	0x72e8ac
000000000072e83c	cmp	w0, #0x1
000000000072e840	b.eq	0x72e8b4
000000000072e844	ldp	w8, w21, [sp, #0x8]
000000000072e848	mul	w8, w8, w23
000000000072e84c	scvtf	d0, w8
000000000072e850	ldr	w22, [sp, #0x10]
000000000072e854	ldr	x8, [x20]
000000000072e858	ldr	x8, [x8, #0x18]
000000000072e85c	movi	d1, #0000000000000000
000000000072e860	movi	d2, #0000000000000000
000000000072e864	mov	x0, x20
000000000072e868	mov	x1, x21
000000000072e86c	mov	x2, x22
000000000072e870	mov	w3, #0x0
000000000072e874	mov	w4, #0x1
000000000072e878	blr	x8
000000000072e87c	ldr	w8, [sp, #0x4]
000000000072e880	mul	w8, w8, w23
000000000072e884	scvtf	d0, w8
000000000072e888	mov	x0, x20
000000000072e88c	mov	x1, x21
000000000072e890	mov	x2, x22
000000000072e894	bl	__ZN14ccFormulaQuery17IncrementRangeMaxEdii
000000000072e898	strb	w24, [x20, #0xf0]
000000000072e89c	ldr	x8, [sp, #0x18]
000000000072e8a0	ldrb	w8, [x8]
000000000072e8a4	cmp	w8, w19, uxtb
000000000072e8a8	b.ne	0x72e800
000000000072e8ac	mov	w0, #0x1
000000000072e8b0	b	0x72e8b8
000000000072e8b4	mov	w0, #0x0
000000000072e8b8	ldp	x29, x30, [sp, #0x50]
000000000072e8bc	ldp	x20, x19, [sp, #0x40]
000000000072e8c0	ldp	x22, x21, [sp, #0x30]
000000000072e8c4	ldp	x24, x23, [sp, #0x20]
000000000072e8c8	add	sp, sp, #0x60
000000000072e8cc	ret
```

### `ccFormulaQuery::SetRange(int, int, int, int)`

- **符号原名**：`__ZN14ccFormulaQuery8SetRangeEiiii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：63 行

```asm
000000000072d504	stp	d9, d8, [sp, #-0x50]!
000000000072d508	stp	x24, x23, [sp, #0x10]
000000000072d50c	stp	x22, x21, [sp, #0x20]
000000000072d510	stp	x20, x19, [sp, #0x30]
000000000072d514	stp	x29, x30, [sp, #0x40]
000000000072d518	add	x29, sp, #0x40
000000000072d51c	mov	x19, x2
000000000072d520	mov	x20, x1
000000000072d524	mov	x22, x0
000000000072d528	cmp	w3, w4
000000000072d52c	b.gt	0x72d550
000000000072d530	mov	x21, x4
000000000072d534	mov	x23, x3
000000000072d538	cmp	w3, #0x0
000000000072d53c	b.gt	0x72d574
000000000072d540	mov	w8, #0x869f
000000000072d544	movk	w8, #0x1, lsl #16
000000000072d548	cmp	w21, w8
000000000072d54c	b.ne	0x72d574
000000000072d550	mov	x0, x22
000000000072d554	mov	x1, x20
000000000072d558	mov	x2, x19
000000000072d55c	ldp	x29, x30, [sp, #0x40]
000000000072d560	ldp	x20, x19, [sp, #0x30]
000000000072d564	ldp	x22, x21, [sp, #0x20]
000000000072d568	ldp	x24, x23, [sp, #0x10]
000000000072d56c	ldp	d9, d8, [sp], #0x50
000000000072d570	b	__ZN14ccFormulaQuery10ClearRangeEii
000000000072d574	ldr	x8, [x22]
000000000072d578	ldr	x8, [x8, #0x48]
000000000072d57c	mov	x0, x22
000000000072d580	mov	x1, x20
000000000072d584	mov	x2, x19
000000000072d588	blr	x8
000000000072d58c	fmov	d8, d0
000000000072d590	mov	x0, x22
000000000072d594	mov	x1, x20
000000000072d598	mov	x2, x19
000000000072d59c	bl	__ZNK14ccFormulaQuery11GetRangeMaxEii
000000000072d5a0	fmov	d9, d0
000000000072d5a4	scvtf	d0, w23
000000000072d5a8	fsub	d0, d0, d8
000000000072d5ac	ldr	x8, [x22]
000000000072d5b0	ldr	x8, [x8, #0x18]
000000000072d5b4	movi	d1, #0000000000000000
000000000072d5b8	movi	d2, #0000000000000000
000000000072d5bc	mov	x0, x22
000000000072d5c0	mov	x1, x20
000000000072d5c4	mov	x2, x19
000000000072d5c8	mov	w3, #0x0
000000000072d5cc	mov	w4, #0x1
000000000072d5d0	blr	x8
000000000072d5d4	scvtf	d0, w21
000000000072d5d8	fsub	d0, d0, d9
000000000072d5dc	mov	x0, x22
000000000072d5e0	mov	x1, x20
000000000072d5e4	mov	x2, x19
000000000072d5e8	ldp	x29, x30, [sp, #0x40]
000000000072d5ec	ldp	x20, x19, [sp, #0x30]
000000000072d5f0	ldp	x22, x21, [sp, #0x20]
000000000072d5f4	ldp	x24, x23, [sp, #0x10]
000000000072d5f8	ldp	d9, d8, [sp], #0x50
000000000072d5fc	b	__ZN14ccFormulaQuery17IncrementRangeMaxEdii
```

### `ccFormulaQuery::IncrementRangeMax(double, int, int)`

- **符号原名**：`__ZN14ccFormulaQuery17IncrementRangeMaxEdii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：50 行

```asm
000000000072d774	sub	sp, sp, #0x70
000000000072d778	stp	d9, d8, [sp, #0x30]
000000000072d77c	stp	x22, x21, [sp, #0x40]
000000000072d780	stp	x20, x19, [sp, #0x50]
000000000072d784	stp	x29, x30, [sp, #0x60]
000000000072d788	add	x29, sp, #0x60
000000000072d78c	fmov	d8, d0
000000000072d790	mov	x19, x0
000000000072d794	sub	w8, w1, #0x1
000000000072d798	cmp	w8, #0x76
000000000072d79c	b.hs	0x72d7d4
000000000072d7a0	add	x20, x19, #0xf8
000000000072d7a4	add	x21, sp, #0x8
000000000072d7a8	add	x0, sp, #0x8
000000000072d7ac	bl	__ZN2cs15AnalyzedElementC1Eii
000000000072d7b0	str	x21, [sp, #0x28]
000000000072d7b4	adrp	x2, 631 ; 0x9a4000
000000000072d7b8	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000072d7bc	add	x1, sp, #0x8
000000000072d7c0	add	x3, sp, #0x28
000000000072d7c4	add	x4, sp, #0x20
000000000072d7c8	mov	x0, x20
000000000072d7cc	bl	__ZNSt3__16__treeINS_12__value_typeIN2cs15AnalyzedElementEdEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000072d7d0	b	0x72d804
000000000072d7d4	add	x20, x19, #0x110
000000000072d7d8	adrp	x0, 712 ; 0x9f5000
000000000072d7dc	add	x0, x0, #0x780
000000000072d7e0	bl	__ZNK15ccPeriodicTable9GetSymbolEi
000000000072d7e4	mov	x1, x0
000000000072d7e8	str	x0, [sp, #0x8]
000000000072d7ec	adrp	x2, 631 ; 0x9a4000
000000000072d7f0	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000072d7f4	add	x3, sp, #0x8
000000000072d7f8	add	x4, sp, #0x28
000000000072d7fc	mov	x0, x20
000000000072d800	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEdEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000072d804	ldr	d0, [x0, #0x38]
000000000072d808	fadd	d0, d0, d8
000000000072d80c	str	d0, [x0, #0x38]
000000000072d810	ldr	x8, [x19]
000000000072d814	ldr	x8, [x8, #0x50]
000000000072d818	mov	x0, x19
000000000072d81c	blr	x8
000000000072d820	mov	w0, #0x1
000000000072d824	ldp	x29, x30, [sp, #0x60]
000000000072d828	ldp	x20, x19, [sp, #0x50]
000000000072d82c	ldp	x22, x21, [sp, #0x40]
000000000072d830	ldp	d9, d8, [sp, #0x30]
000000000072d834	add	sp, sp, #0x70
000000000072d838	ret
```

### `ccFormulaQuery::FixString(char*)`

- **符号原名**：`__ZN14ccFormulaQuery9FixStringEPc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：37 行

```asm
000000000072e1e8	sub	sp, sp, #0x40
000000000072e1ec	stp	x22, x21, [sp, #0x10]
000000000072e1f0	stp	x20, x19, [sp, #0x20]
000000000072e1f4	stp	x29, x30, [sp, #0x30]
000000000072e1f8	add	x29, sp, #0x30
000000000072e1fc	ldrb	w8, [x0]
000000000072e200	cbz	w8, 0x72e268
000000000072e204	mov	x19, x0
000000000072e208	adrp	x21, 630 ; 0x9a4000
000000000072e20c	ldr	x21, [x21, #0xf8] ; literal pool symbol address: __DefaultRuneLocale
000000000072e210	sxtb	w0, w8
000000000072e214	tbnz	w8, #0x7, 0x72e22c
000000000072e218	add	x8, x21, w0, uxtw #2
000000000072e21c	ldr	w8, [x8, #0x3c]
000000000072e220	and	w0, w8, #0x100
000000000072e224	cbnz	w0, 0x72e238
000000000072e228	b	0x72e260
000000000072e22c	mov	w1, #0x100
000000000072e230	bl	0x889364 ; symbol stub for: ___maskrune
000000000072e234	cbz	w0, 0x72e260
000000000072e238	add	x1, sp, #0xc
000000000072e23c	mov	x0, x19
000000000072e240	bl	__ZL18DecipherElementSymPKcPi
000000000072e244	cbz	w0, 0x72e260
000000000072e248	ldrsw	x20, [sp, #0xc]
000000000072e24c	mov	x0, x19
000000000072e250	mov	x1, x20
000000000072e254	bl	__ZL25FixElementsCapitalizationPci
000000000072e258	add	x8, x20, x19
000000000072e25c	sub	x19, x8, #0x1
000000000072e260	ldrb	w8, [x19, #0x1]!
000000000072e264	cbnz	w8, 0x72e210
000000000072e268	ldp	x29, x30, [sp, #0x30]
000000000072e26c	ldp	x20, x19, [sp, #0x20]
000000000072e270	ldp	x22, x21, [sp, #0x10]
000000000072e274	add	sp, sp, #0x40
000000000072e278	ret
```

### `ccFormulaQuery::ccFormulaQuery()`

- **符号原名**：`__ZN14ccFormulaQueryC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
000000000072d0b4	stp	x22, x21, [sp, #-0x30]!
000000000072d0b8	stp	x20, x19, [sp, #0x10]
000000000072d0bc	stp	x29, x30, [sp, #0x20]
000000000072d0c0	add	x29, sp, #0x20
000000000072d0c4	mov	x19, x0
000000000072d0c8	bl	__ZN9ccFormulaC2Ev
000000000072d0cc	adrp	x8, 682 ; 0x9d7000
000000000072d0d0	add	x8, x8, #0x528
000000000072d0d4	str	x8, [x0]
000000000072d0d8	add	x8, x0, #0x100
000000000072d0dc	mov	x20, x0
000000000072d0e0	str	x8, [x20, #0xf8]!
000000000072d0e4	stp	xzr, xzr, [x0, #0x100]
000000000072d0e8	add	x21, x0, #0x110
000000000072d0ec	add	x8, x0, #0x118
000000000072d0f0	stp	xzr, xzr, [x0, #0x118]
000000000072d0f4	str	x8, [x0, #0x110]
000000000072d0f8	bl	__ZN9ccFormula4InitEv
000000000072d0fc	strh	wzr, [x19, #0xf0]
000000000072d100	mov	x0, x19
000000000072d104	ldp	x29, x30, [sp, #0x20]
000000000072d108	ldp	x20, x19, [sp, #0x10]
000000000072d10c	ldp	x22, x21, [sp], #0x30
000000000072d110	ret
000000000072d114	mov	x22, x0
000000000072d118	ldr	x1, [x19, #0x118]
000000000072d11c	mov	x0, x21
000000000072d120	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEdEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000072d124	ldr	x1, [x19, #0x100]
000000000072d128	mov	x0, x20
000000000072d12c	bl	__ZNSt3__16__treeINS_12__value_typeIN2cs15AnalyzedElementEdEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000072d130	mov	x0, x19
000000000072d134	bl	__ZN9ccFormulaD2Ev
000000000072d138	mov	x0, x22
000000000072d13c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccFormulaQuery::Clear()`

- **符号原名**：`__ZN14ccFormulaQuery5ClearEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
000000000072d1c4	stp	x20, x19, [sp, #-0x20]!
000000000072d1c8	stp	x29, x30, [sp, #0x10]
000000000072d1cc	add	x29, sp, #0x10
000000000072d1d0	mov	x19, x0
000000000072d1d4	bl	__ZN9ccFormula5ClearEv
000000000072d1d8	strh	wzr, [x19, #0xf0]
000000000072d1dc	add	x0, x19, #0xf8
000000000072d1e0	add	x20, x19, #0x100
000000000072d1e4	ldr	x1, [x19, #0x100]
000000000072d1e8	bl	__ZNSt3__16__treeINS_12__value_typeIN2cs15AnalyzedElementEdEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000072d1ec	stp	xzr, xzr, [x19, #0x100]
000000000072d1f0	str	x20, [x19, #0xf8]
000000000072d1f4	add	x0, x19, #0x110
000000000072d1f8	add	x20, x19, #0x118
000000000072d1fc	ldr	x1, [x19, #0x118]
000000000072d200	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEdEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000072d204	stp	xzr, xzr, [x19, #0x118]
000000000072d208	str	x20, [x19, #0x110]
000000000072d20c	ldp	x29, x30, [sp, #0x10]
000000000072d210	ldp	x20, x19, [sp], #0x20
000000000072d214	ret
```

### `ccFormulaQuery::~ccFormulaQuery()`

- **符号原名**：`__ZN14ccFormulaQueryD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
000000000072d168	stp	x20, x19, [sp, #-0x20]!
000000000072d16c	stp	x29, x30, [sp, #0x10]
000000000072d170	add	x29, sp, #0x10
000000000072d174	mov	x19, x0
000000000072d178	adrp	x8, 682 ; 0x9d7000
000000000072d17c	add	x8, x8, #0x528
000000000072d180	str	x8, [x0]
000000000072d184	add	x0, x0, #0x110
000000000072d188	ldr	x1, [x19, #0x118]
000000000072d18c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEdEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000072d190	add	x0, x19, #0xf8
000000000072d194	ldr	x1, [x19, #0x100]
000000000072d198	bl	__ZNSt3__16__treeINS_12__value_typeIN2cs15AnalyzedElementEdEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000072d19c	mov	x0, x19
000000000072d1a0	ldp	x29, x30, [sp, #0x10]
000000000072d1a4	ldp	x20, x19, [sp], #0x20
000000000072d1a8	b	__ZN9ccFormulaD2Ev
```

### `ccFormulaQuery::UseQueryString(char const*, ccErr**)`

- **符号原名**：`__ZN14ccFormulaQuery14UseQueryStringEPKcPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
000000000072dbc8	stp	x22, x21, [sp, #-0x30]!
000000000072dbcc	stp	x20, x19, [sp, #0x10]
000000000072dbd0	stp	x29, x30, [sp, #0x20]
000000000072dbd4	add	x29, sp, #0x20
000000000072dbd8	mov	x19, x2
000000000072dbdc	mov	x20, x1
000000000072dbe0	mov	x21, x0
000000000072dbe4	bl	__ZN9ccFormula4InitEv
000000000072dbe8	strh	wzr, [x21, #0xf0]
000000000072dbec	mov	x0, x21
000000000072dbf0	mov	x1, x20
000000000072dbf4	mov	x2, x19
000000000072dbf8	ldp	x29, x30, [sp, #0x20]
000000000072dbfc	ldp	x20, x19, [sp, #0x10]
000000000072dc00	ldp	x22, x21, [sp], #0x30
000000000072dc04	b	__ZN14ccFormulaQuery5ParseEPKcPP5ccErr
```

### `ccFormulaQuery::Init()`

- **符号原名**：`__ZN14ccFormulaQuery4InitEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
000000000072d140	stp	x20, x19, [sp, #-0x20]!
000000000072d144	stp	x29, x30, [sp, #0x10]
000000000072d148	add	x29, sp, #0x10
000000000072d14c	mov	x19, x0
000000000072d150	bl	__ZN9ccFormula4InitEv
000000000072d154	strh	wzr, [x19, #0xf0]
000000000072d158	ldp	x29, x30, [sp, #0x10]
000000000072d15c	ldp	x20, x19, [sp], #0x20
000000000072d160	ret
```

### `ccFormulaQuery::~ccFormulaQuery()`

- **符号原名**：`__ZN14ccFormulaQueryD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000072d1b0	stp	x29, x30, [sp, #-0x10]!
000000000072d1b4	mov	x29, sp
000000000072d1b8	bl	__ZN14ccFormulaQueryD2Ev
000000000072d1bc	ldp	x29, x30, [sp], #0x10
000000000072d1c0	b	0x889280 ; symbol stub for: __ZdlPv
```

