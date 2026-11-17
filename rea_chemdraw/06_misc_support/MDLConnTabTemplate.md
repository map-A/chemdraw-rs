# 类反汇编规范：`MDLConnTabTemplate`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLConnTabTemplate::MDLConnTabTemplate(MDLConnTabTemplate const&)` | 65 | Complex |
| `MDLConnTabTemplate::~MDLConnTabTemplate()` | 23 | Medium |
| `MDLConnTabTemplate::MDLConnTabTemplate()` | 2 | Trivial/Inline |
| `MDLConnTabTemplate::MDLConnTabTemplate(int)` | 42 | Complex |
| `MDLConnTabTemplate::MDLConnTabTemplate()` | 2 | Trivial/Inline |
| `MDLConnTabTemplate::MDLConnTabTemplate(int)` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLConnTabTemplate::MDLConnTabTemplate(MDLConnTabTemplate const&)`

- **符号原名**：`__ZN18MDLConnTabTemplateC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：65 行

```asm
00000000000aa0d4	sub	sp, sp, #0x50
00000000000aa0d8	stp	x24, x23, [sp, #0x10]
00000000000aa0dc	stp	x22, x21, [sp, #0x20]
00000000000aa0e0	stp	x20, x19, [sp, #0x30]
00000000000aa0e4	stp	x29, x30, [sp, #0x40]
00000000000aa0e8	add	x29, sp, #0x40
00000000000aa0ec	mov	x22, x1
00000000000aa0f0	mov	x20, x0
00000000000aa0f4	ldr	w8, [x1]
00000000000aa0f8	str	w8, [x0]
00000000000aa0fc	mov	x19, x0
00000000000aa100	str	xzr, [x19, #0x8]!
00000000000aa104	stp	xzr, xzr, [x0, #0x10]
00000000000aa108	ldr	x1, [x1, #0x8]
00000000000aa10c	ldr	x2, [x22, #0x10]
00000000000aa110	sub	x8, x2, x1
00000000000aa114	asr	x8, x8, #3
00000000000aa118	mov	x9, #-0x5555555555555556
00000000000aa11c	movk	x9, #0xaaab
00000000000aa120	mul	x3, x8, x9
00000000000aa124	mov	x0, x19
00000000000aa128	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__init_with_sizeB8ue170006IPS6_SA_EEvT_T0_m
00000000000aa12c	add	x21, x20, #0x20
00000000000aa130	ldrsb	w8, [x22, #0x37]
00000000000aa134	tbnz	w8, #0x1f, 0xaa150
00000000000aa138	add	x8, x22, #0x20
00000000000aa13c	ldr	q0, [x8]
00000000000aa140	ldr	x8, [x8, #0x10]
00000000000aa144	str	x8, [x21, #0x10]
00000000000aa148	str	q0, [x21]
00000000000aa14c	b	0xaa15c
00000000000aa150	ldp	x1, x2, [x22, #0x20]
00000000000aa154	mov	x0, x21
00000000000aa158	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000000aa15c	add	x23, x20, #0x38
00000000000aa160	add	x1, x22, #0x38
00000000000aa164	mov	x0, x23
00000000000aa168	bl	__ZNSt3__13mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiNS_4lessIS6_EENS4_INS_4pairIKS6_iEEEEEC2B8ue170006ERKSD_
00000000000aa16c	add	x0, x20, #0x50
00000000000aa170	add	x1, x22, #0x50
00000000000aa174	bl	__ZN10MDLConnTabC1ERKS_
00000000000aa178	mov	x0, x20
00000000000aa17c	ldp	x29, x30, [sp, #0x40]
00000000000aa180	ldp	x20, x19, [sp, #0x30]
00000000000aa184	ldp	x22, x21, [sp, #0x20]
00000000000aa188	ldp	x24, x23, [sp, #0x10]
00000000000aa18c	add	sp, sp, #0x50
00000000000aa190	ret
00000000000aa194	mov	x22, x0
00000000000aa198	b	0xaa1c4
00000000000aa19c	mov	x22, x0
00000000000aa1a0	ldr	x1, [x20, #0x40]
00000000000aa1a4	mov	x0, x23
00000000000aa1a8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000000aa1ac	b	0xaa1b4
00000000000aa1b0	mov	x22, x0
00000000000aa1b4	ldrsb	w8, [x20, #0x37]
00000000000aa1b8	tbz	w8, #0x1f, 0xaa1c4
00000000000aa1bc	ldr	x0, [x21]
00000000000aa1c0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000aa1c4	str	x19, [sp, #0x8]
00000000000aa1c8	add	x0, sp, #0x8
00000000000aa1cc	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000000aa1d0	mov	x0, x22
00000000000aa1d4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLConnTabTemplate::MDLConnTabTemplate(int)`

- **符号原名**：`__ZN18MDLConnTabTemplateC2Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
000000000059ecfc	sub	sp, sp, #0x40
000000000059ed00	stp	x22, x21, [sp, #0x10]
000000000059ed04	stp	x20, x19, [sp, #0x20]
000000000059ed08	stp	x29, x30, [sp, #0x30]
000000000059ed0c	add	x29, sp, #0x30
000000000059ed10	mov	x19, x0
000000000059ed14	str	w1, [x0]
000000000059ed18	movi.2d	v0, #0000000000000000
000000000059ed1c	mov	x22, x0
000000000059ed20	str	q0, [x22, #0x8]!
000000000059ed24	mov	x8, x0
000000000059ed28	str	xzr, [x8, #0x40]!
000000000059ed2c	mov	x20, x0
000000000059ed30	str	x8, [x20, #0x38]!
000000000059ed34	str	xzr, [x0, #0x48]
000000000059ed38	stur	q0, [x0, #0x18]
000000000059ed3c	stur	q0, [x0, #0x28]
000000000059ed40	add	x0, x0, #0x50
000000000059ed44	mov	w1, #0x1
000000000059ed48	mov	w2, #0x0
000000000059ed4c	mov	w3, #0x0
000000000059ed50	mov	x4, #0x0
000000000059ed54	bl	__ZN10MDLConnTabC2Eb14MDLReadESCMode15MDLWriteESCModePKNSt3__16vectorINS2_12basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEENS7_IS9_EEEE
000000000059ed58	mov	x0, x19
000000000059ed5c	ldp	x29, x30, [sp, #0x30]
000000000059ed60	ldp	x20, x19, [sp, #0x20]
000000000059ed64	ldp	x22, x21, [sp, #0x10]
000000000059ed68	add	sp, sp, #0x40
000000000059ed6c	ret
000000000059ed70	mov	x21, x0
000000000059ed74	ldr	x1, [x19, #0x40]
000000000059ed78	mov	x0, x20
000000000059ed7c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000059ed80	ldrsb	w8, [x19, #0x37]
000000000059ed84	tbz	w8, #0x1f, 0x59ed90
000000000059ed88	ldr	x0, [x19, #0x20]
000000000059ed8c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000059ed90	str	x22, [sp, #0x8]
000000000059ed94	add	x0, sp, #0x8
000000000059ed98	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000059ed9c	mov	x0, x21
000000000059eda0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLConnTabTemplate::~MDLConnTabTemplate()`

- **符号原名**：`__ZN18MDLConnTabTemplateD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
000000000052fed0	sub	sp, sp, #0x30
000000000052fed4	stp	x20, x19, [sp, #0x10]
000000000052fed8	stp	x29, x30, [sp, #0x20]
000000000052fedc	add	x29, sp, #0x20
000000000052fee0	mov	x19, x0
000000000052fee4	add	x0, x0, #0x50
000000000052fee8	bl	__ZN10MDLConnTabD2Ev
000000000052feec	add	x0, x19, #0x38
000000000052fef0	ldr	x1, [x19, #0x40]
000000000052fef4	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000052fef8	ldrsb	w8, [x19, #0x37]
000000000052fefc	tbz	w8, #0x1f, 0x52ff08
000000000052ff00	ldr	x0, [x19, #0x20]
000000000052ff04	bl	0x889280 ; symbol stub for: __ZdlPv
000000000052ff08	add	x8, x19, #0x8
000000000052ff0c	str	x8, [sp, #0x8]
000000000052ff10	add	x0, sp, #0x8
000000000052ff14	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000052ff18	mov	x0, x19
000000000052ff1c	ldp	x29, x30, [sp, #0x20]
000000000052ff20	ldp	x20, x19, [sp, #0x10]
000000000052ff24	add	sp, sp, #0x30
000000000052ff28	ret
```

