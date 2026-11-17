# 类反汇编规范：`SNQueryMatch`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNQueryMatch::SNQueryMatch(SNQueryMatch const&)` | 118 | Complex |
| `SNQueryMatch::~SNQueryMatch()` | 1 | Trivial/Inline |
| `SNQueryMatch::~SNQueryMatch()` | 5 | Medium |
| `SNQueryMatch::~SNQueryMatch()` | 44 | Complex |
| `SNQueryMatch::SNQueryMatch(int const&, ccSet const&, ccSet const&, AbasHitMap::Map const&, AbasHitMap::Map const&, AbasHitMap::Map const&, AbasHitMap::Map const&)` | 131 | Complex |
| `SNQueryMatch::operator=(SNQueryMatch const&)` | 55 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNQueryMatch::SNQueryMatch(int const&, ccSet const&, ccSet const&, AbasHitMap::Map const&, AbasHitMap::Map const&, AbasHitMap::Map const&, AbasHitMap::Map const&)`

- **符号原名**：`__ZN12SNQueryMatchC2ERKiRK5ccSetS4_RKN10AbasHitMap3MapES8_S8_S8_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：131 行

```asm
000000000025ba38	stp	x28, x27, [sp, #-0x60]!
000000000025ba3c	stp	x26, x25, [sp, #0x10]
000000000025ba40	stp	x24, x23, [sp, #0x20]
000000000025ba44	stp	x22, x21, [sp, #0x30]
000000000025ba48	stp	x20, x19, [sp, #0x40]
000000000025ba4c	stp	x29, x30, [sp, #0x50]
000000000025ba50	add	x29, sp, #0x50
000000000025ba54	mov	x25, x7
000000000025ba58	mov	x26, x6
000000000025ba5c	mov	x24, x5
000000000025ba60	mov	x23, x4
000000000025ba64	mov	x21, x3
000000000025ba68	mov	x22, x0
000000000025ba6c	adrp	x8, 1895 ; 0x9c2000
000000000025ba70	add	x8, x8, #0x8b0
000000000025ba74	add	x8, x8, #0x10
000000000025ba78	str	x8, [x0]
000000000025ba7c	ldr	w8, [x1]
000000000025ba80	str	w8, [x0, #0xc]
000000000025ba84	add	x19, x0, #0x10
000000000025ba88	mov	x0, x19
000000000025ba8c	mov	x1, x2
000000000025ba90	bl	__ZN5ccSetC1ERKS_
000000000025ba94	add	x20, x22, #0x68
000000000025ba98	mov	x0, x20
000000000025ba9c	mov	x1, x21
000000000025baa0	bl	__ZN5ccSetC1ERKS_
000000000025baa4	mov	x21, x22
000000000025baa8	str	xzr, [x21, #0xc0]!
000000000025baac	stp	xzr, xzr, [x21, #0x8]
000000000025bab0	ldp	x1, x2, [x23]
000000000025bab4	sub	x8, x2, x1
000000000025bab8	asr	x3, x8, #2
000000000025babc	mov	x0, x21
000000000025bac0	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
000000000025bac4	add	x0, x22, #0xd8
000000000025bac8	add	x1, x23, #0x18
000000000025bacc	bl	__ZNSt3__13mapIiNS_4pairI5ccSetS2_EENS_4lessIiEENS_9allocatorINS1_IKiS3_EEEEEC2B8ue170006ERKSA_
000000000025bad0	mov	x23, x22
000000000025bad4	str	xzr, [x23, #0xf0]!
000000000025bad8	stp	xzr, xzr, [x23, #0x8]
000000000025badc	ldp	x1, x2, [x24]
000000000025bae0	sub	x8, x2, x1
000000000025bae4	asr	x3, x8, #2
000000000025bae8	mov	x0, x23
000000000025baec	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
000000000025baf0	add	x0, x22, #0x108
000000000025baf4	add	x1, x24, #0x18
000000000025baf8	bl	__ZNSt3__13mapIiNS_4pairI5ccSetS2_EENS_4lessIiEENS_9allocatorINS1_IKiS3_EEEEEC2B8ue170006ERKSA_
000000000025bafc	add	x27, x22, #0x120
000000000025bb00	stp	xzr, xzr, [x22, #0x128]
000000000025bb04	str	xzr, [x22, #0x120]
000000000025bb08	ldp	x1, x2, [x26]
000000000025bb0c	sub	x8, x2, x1
000000000025bb10	asr	x3, x8, #2
000000000025bb14	mov	x0, x27
000000000025bb18	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
000000000025bb1c	add	x0, x22, #0x138
000000000025bb20	add	x1, x26, #0x18
000000000025bb24	bl	__ZNSt3__13mapIiNS_4pairI5ccSetS2_EENS_4lessIiEENS_9allocatorINS1_IKiS3_EEEEEC2B8ue170006ERKSA_
000000000025bb28	add	x26, x22, #0x150
000000000025bb2c	stp	xzr, xzr, [x22, #0x158]
000000000025bb30	str	xzr, [x22, #0x150]
000000000025bb34	ldp	x1, x2, [x25]
000000000025bb38	sub	x8, x2, x1
000000000025bb3c	asr	x3, x8, #2
000000000025bb40	mov	x0, x26
000000000025bb44	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
000000000025bb48	add	x0, x22, #0x168
000000000025bb4c	add	x1, x25, #0x18
000000000025bb50	bl	__ZNSt3__13mapIiNS_4pairI5ccSetS2_EENS_4lessIiEENS_9allocatorINS1_IKiS3_EEEEEC2B8ue170006ERKSA_
000000000025bb54	ldp	x8, x9, [x24]
000000000025bb58	cmp	x8, x9
000000000025bb5c	b.eq	0x25bb68
000000000025bb60	ldr	w8, [x8]
000000000025bb64	b	0x25bb6c
000000000025bb68	mov	w8, #0x0
000000000025bb6c	str	w8, [x22, #0x8]
000000000025bb70	mov	x0, x22
000000000025bb74	ldp	x29, x30, [sp, #0x50]
000000000025bb78	ldp	x20, x19, [sp, #0x40]
000000000025bb7c	ldp	x22, x21, [sp, #0x30]
000000000025bb80	ldp	x24, x23, [sp, #0x20]
000000000025bb84	ldp	x26, x25, [sp, #0x10]
000000000025bb88	ldp	x28, x27, [sp], #0x60
000000000025bb8c	ret
000000000025bb90	mov	x24, x0
000000000025bb94	ldr	x0, [x26]
000000000025bb98	cbz	x0, 0x25bbac
000000000025bb9c	str	x0, [x22, #0x158]
000000000025bba0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000025bba4	b	0x25bbac
000000000025bba8	mov	x24, x0
000000000025bbac	mov	x0, x27
000000000025bbb0	bl	__ZN10AbasHitMap3MapD1Ev
000000000025bbb4	b	0x25bbd4
000000000025bbb8	mov	x24, x0
000000000025bbbc	ldr	x0, [x27]
000000000025bbc0	cbz	x0, 0x25bbd4
000000000025bbc4	str	x0, [x22, #0x128]
000000000025bbc8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000025bbcc	b	0x25bbd4
000000000025bbd0	mov	x24, x0
000000000025bbd4	mov	x0, x23
000000000025bbd8	bl	__ZN10AbasHitMap3MapD1Ev
000000000025bbdc	b	0x25bbfc
000000000025bbe0	mov	x24, x0
000000000025bbe4	ldr	x0, [x23]
000000000025bbe8	cbz	x0, 0x25bbfc
000000000025bbec	str	x0, [x22, #0xf8]
000000000025bbf0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000025bbf4	b	0x25bbfc
000000000025bbf8	mov	x24, x0
000000000025bbfc	mov	x0, x21
000000000025bc00	bl	__ZN10AbasHitMap3MapD1Ev
000000000025bc04	mov	x0, x20
000000000025bc08	bl	__ZN5ccSetD1Ev
000000000025bc0c	mov	x0, x19
000000000025bc10	bl	__ZN5ccSetD1Ev
000000000025bc14	mov	x0, x24
000000000025bc18	bl	0x888b00 ; symbol stub for: __Unwind_Resume
000000000025bc1c	mov	x24, x0
000000000025bc20	ldr	x0, [x21]
000000000025bc24	cbz	x0, 0x25bc04
000000000025bc28	str	x0, [x22, #0xc8]
000000000025bc2c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000025bc30	b	0x25bc04
000000000025bc34	mov	x24, x0
000000000025bc38	b	0x25bc04
000000000025bc3c	mov	x24, x0
000000000025bc40	b	0x25bc0c
```

### `SNQueryMatch::SNQueryMatch(SNQueryMatch const&)`

- **符号原名**：`__ZN12SNQueryMatchC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：118 行

```asm
00000000001cfab0	stp	x26, x25, [sp, #-0x50]!
00000000001cfab4	stp	x24, x23, [sp, #0x10]
00000000001cfab8	stp	x22, x21, [sp, #0x20]
00000000001cfabc	stp	x20, x19, [sp, #0x30]
00000000001cfac0	stp	x29, x30, [sp, #0x40]
00000000001cfac4	add	x29, sp, #0x40
00000000001cfac8	mov	x24, x1
00000000001cfacc	mov	x22, x0
00000000001cfad0	adrp	x8, 2035 ; 0x9c2000
00000000001cfad4	add	x8, x8, #0x8b0
00000000001cfad8	add	x8, x8, #0x10
00000000001cfadc	str	x8, [x0]
00000000001cfae0	ldr	x8, [x1, #0x8]
00000000001cfae4	str	x8, [x0, #0x8]
00000000001cfae8	add	x19, x0, #0x10
00000000001cfaec	add	x1, x1, #0x10
00000000001cfaf0	mov	x0, x19
00000000001cfaf4	bl	__ZN5ccSetC1ERKS_
00000000001cfaf8	add	x20, x22, #0x68
00000000001cfafc	add	x1, x24, #0x68
00000000001cfb00	mov	x0, x20
00000000001cfb04	bl	__ZN5ccSetC1ERKS_
00000000001cfb08	mov	x21, x22
00000000001cfb0c	str	xzr, [x21, #0xc0]!
00000000001cfb10	stp	xzr, xzr, [x21, #0x8]
00000000001cfb14	ldp	x1, x2, [x24, #0xc0]
00000000001cfb18	sub	x8, x2, x1
00000000001cfb1c	asr	x3, x8, #2
00000000001cfb20	mov	x0, x21
00000000001cfb24	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
00000000001cfb28	add	x0, x22, #0xd8
00000000001cfb2c	add	x1, x24, #0xd8
00000000001cfb30	bl	__ZNSt3__13mapIiNS_4pairI5ccSetS2_EENS_4lessIiEENS_9allocatorINS1_IKiS3_EEEEEC2B8ue170006ERKSA_
00000000001cfb34	mov	x23, x22
00000000001cfb38	str	xzr, [x23, #0xf0]!
00000000001cfb3c	stp	xzr, xzr, [x23, #0x8]
00000000001cfb40	ldp	x1, x2, [x24, #0xf0]
00000000001cfb44	sub	x8, x2, x1
00000000001cfb48	asr	x3, x8, #2
00000000001cfb4c	mov	x0, x23
00000000001cfb50	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
00000000001cfb54	add	x0, x22, #0x108
00000000001cfb58	add	x1, x24, #0x108
00000000001cfb5c	bl	__ZNSt3__13mapIiNS_4pairI5ccSetS2_EENS_4lessIiEENS_9allocatorINS1_IKiS3_EEEEEC2B8ue170006ERKSA_
00000000001cfb60	add	x25, x22, #0x120
00000000001cfb64	stp	xzr, xzr, [x22, #0x128]
00000000001cfb68	str	xzr, [x22, #0x120]
00000000001cfb6c	ldp	x1, x2, [x24, #0x120]
00000000001cfb70	sub	x8, x2, x1
00000000001cfb74	asr	x3, x8, #2
00000000001cfb78	mov	x0, x25
00000000001cfb7c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
00000000001cfb80	add	x0, x22, #0x138
00000000001cfb84	add	x1, x24, #0x138
00000000001cfb88	bl	__ZNSt3__13mapIiNS_4pairI5ccSetS2_EENS_4lessIiEENS_9allocatorINS1_IKiS3_EEEEEC2B8ue170006ERKSA_
00000000001cfb8c	add	x26, x22, #0x150
00000000001cfb90	stp	xzr, xzr, [x22, #0x158]
00000000001cfb94	str	xzr, [x22, #0x150]
00000000001cfb98	ldp	x1, x2, [x24, #0x150]
00000000001cfb9c	sub	x8, x2, x1
00000000001cfba0	asr	x3, x8, #2
00000000001cfba4	mov	x0, x26
00000000001cfba8	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
00000000001cfbac	add	x0, x22, #0x168
00000000001cfbb0	add	x1, x24, #0x168
00000000001cfbb4	bl	__ZNSt3__13mapIiNS_4pairI5ccSetS2_EENS_4lessIiEENS_9allocatorINS1_IKiS3_EEEEEC2B8ue170006ERKSA_
00000000001cfbb8	mov	x0, x22
00000000001cfbbc	ldp	x29, x30, [sp, #0x40]
00000000001cfbc0	ldp	x20, x19, [sp, #0x30]
00000000001cfbc4	ldp	x22, x21, [sp, #0x20]
00000000001cfbc8	ldp	x24, x23, [sp, #0x10]
00000000001cfbcc	ldp	x26, x25, [sp], #0x50
00000000001cfbd0	ret
00000000001cfbd4	mov	x24, x0
00000000001cfbd8	ldr	x0, [x26]
00000000001cfbdc	cbz	x0, 0x1cfbf0
00000000001cfbe0	str	x0, [x22, #0x158]
00000000001cfbe4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001cfbe8	b	0x1cfbf0
00000000001cfbec	mov	x24, x0
00000000001cfbf0	mov	x0, x25
00000000001cfbf4	bl	__ZN10AbasHitMap3MapD1Ev
00000000001cfbf8	b	0x1cfc18
00000000001cfbfc	mov	x24, x0
00000000001cfc00	ldr	x0, [x25]
00000000001cfc04	cbz	x0, 0x1cfc18
00000000001cfc08	str	x0, [x22, #0x128]
00000000001cfc0c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001cfc10	b	0x1cfc18
00000000001cfc14	mov	x24, x0
00000000001cfc18	mov	x0, x23
00000000001cfc1c	bl	__ZN10AbasHitMap3MapD1Ev
00000000001cfc20	b	0x1cfc40
00000000001cfc24	mov	x24, x0
00000000001cfc28	ldr	x0, [x23]
00000000001cfc2c	cbz	x0, 0x1cfc40
00000000001cfc30	str	x0, [x22, #0xf8]
00000000001cfc34	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001cfc38	b	0x1cfc40
00000000001cfc3c	mov	x24, x0
00000000001cfc40	mov	x0, x21
00000000001cfc44	bl	__ZN10AbasHitMap3MapD1Ev
00000000001cfc48	mov	x0, x20
00000000001cfc4c	bl	__ZN5ccSetD1Ev
00000000001cfc50	mov	x0, x19
00000000001cfc54	bl	__ZN5ccSetD1Ev
00000000001cfc58	mov	x0, x24
00000000001cfc5c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
00000000001cfc60	mov	x24, x0
00000000001cfc64	ldr	x0, [x21]
00000000001cfc68	cbz	x0, 0x1cfc48
00000000001cfc6c	str	x0, [x22, #0xc8]
00000000001cfc70	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001cfc74	b	0x1cfc48
00000000001cfc78	mov	x24, x0
00000000001cfc7c	b	0x1cfc48
00000000001cfc80	mov	x24, x0
00000000001cfc84	b	0x1cfc50
```

### `SNQueryMatch::operator=(SNQueryMatch const&)`

- **符号原名**：`__ZN12SNQueryMatchaSERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：55 行

```asm
000000000025cfec	stp	x20, x19, [sp, #-0x20]!
000000000025cff0	stp	x29, x30, [sp, #0x10]
000000000025cff4	add	x29, sp, #0x10
000000000025cff8	mov	x20, x1
000000000025cffc	mov	x19, x0
000000000025d000	ldr	x8, [x1, #0x8]
000000000025d004	str	x8, [x0, #0x8]
000000000025d008	add	x0, x0, #0x10
000000000025d00c	add	x1, x1, #0x10
000000000025d010	bl	__ZN5ccSetaSERKS_
000000000025d014	add	x0, x19, #0x68
000000000025d018	add	x1, x20, #0x68
000000000025d01c	bl	__ZN5ccSetaSERKS_
000000000025d020	cmp	x19, x20
000000000025d024	b.eq	0x25d0b8
000000000025d028	add	x0, x19, #0xc0
000000000025d02c	ldp	x1, x2, [x20, #0xc0]
000000000025d030	sub	x8, x2, x1
000000000025d034	asr	x3, x8, #2
000000000025d038	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
000000000025d03c	add	x0, x19, #0xd8
000000000025d040	ldr	x1, [x20, #0xd8]
000000000025d044	add	x2, x20, #0xe0
000000000025d048	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairI5ccSetS3_EEEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE14__assign_multiINS_21__tree_const_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEEEvT_SK_
000000000025d04c	add	x0, x19, #0xf0
000000000025d050	ldp	x1, x2, [x20, #0xf0]
000000000025d054	sub	x8, x2, x1
000000000025d058	asr	x3, x8, #2
000000000025d05c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
000000000025d060	add	x0, x19, #0x108
000000000025d064	ldr	x1, [x20, #0x108]
000000000025d068	add	x2, x20, #0x110
000000000025d06c	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairI5ccSetS3_EEEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE14__assign_multiINS_21__tree_const_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEEEvT_SK_
000000000025d070	add	x0, x19, #0x120
000000000025d074	ldp	x1, x2, [x20, #0x120]
000000000025d078	sub	x8, x2, x1
000000000025d07c	asr	x3, x8, #2
000000000025d080	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
000000000025d084	add	x0, x19, #0x138
000000000025d088	ldr	x1, [x20, #0x138]
000000000025d08c	add	x2, x20, #0x140
000000000025d090	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairI5ccSetS3_EEEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE14__assign_multiINS_21__tree_const_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEEEvT_SK_
000000000025d094	add	x0, x19, #0x150
000000000025d098	ldp	x1, x2, [x20, #0x150]
000000000025d09c	sub	x8, x2, x1
000000000025d0a0	asr	x3, x8, #2
000000000025d0a4	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
000000000025d0a8	add	x0, x19, #0x168
000000000025d0ac	ldr	x1, [x20, #0x168]
000000000025d0b0	add	x2, x20, #0x170
000000000025d0b4	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairI5ccSetS3_EEEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE14__assign_multiINS_21__tree_const_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEEEvT_SK_
000000000025d0b8	mov	x0, x19
000000000025d0bc	ldp	x29, x30, [sp, #0x10]
000000000025d0c0	ldp	x20, x19, [sp], #0x20
000000000025d0c4	ret
```

### `SNQueryMatch::~SNQueryMatch()`

- **符号原名**：`__ZN12SNQueryMatchD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
00000000001d0e8c	stp	x20, x19, [sp, #-0x20]!
00000000001d0e90	stp	x29, x30, [sp, #0x10]
00000000001d0e94	add	x29, sp, #0x10
00000000001d0e98	mov	x19, x0
00000000001d0e9c	adrp	x8, 2034 ; 0x9c2000
00000000001d0ea0	add	x8, x8, #0x8b0
00000000001d0ea4	add	x8, x8, #0x10
00000000001d0ea8	str	x8, [x0]
00000000001d0eac	add	x0, x0, #0x168
00000000001d0eb0	ldr	x1, [x19, #0x170]
00000000001d0eb4	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairI5ccSetS3_EEEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
00000000001d0eb8	ldr	x0, [x19, #0x150]
00000000001d0ebc	cbz	x0, 0x1d0ec8
00000000001d0ec0	str	x0, [x19, #0x158]
00000000001d0ec4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001d0ec8	add	x0, x19, #0x138
00000000001d0ecc	ldr	x1, [x19, #0x140]
00000000001d0ed0	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairI5ccSetS3_EEEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
00000000001d0ed4	ldr	x0, [x19, #0x120]
00000000001d0ed8	cbz	x0, 0x1d0ee4
00000000001d0edc	str	x0, [x19, #0x128]
00000000001d0ee0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001d0ee4	add	x0, x19, #0x108
00000000001d0ee8	ldr	x1, [x19, #0x110]
00000000001d0eec	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairI5ccSetS3_EEEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
00000000001d0ef0	ldr	x0, [x19, #0xf0]
00000000001d0ef4	cbz	x0, 0x1d0f00
00000000001d0ef8	str	x0, [x19, #0xf8]
00000000001d0efc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001d0f00	add	x0, x19, #0xd8
00000000001d0f04	ldr	x1, [x19, #0xe0]
00000000001d0f08	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairI5ccSetS3_EEEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
00000000001d0f0c	ldr	x0, [x19, #0xc0]
00000000001d0f10	cbz	x0, 0x1d0f1c
00000000001d0f14	str	x0, [x19, #0xc8]
00000000001d0f18	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001d0f1c	add	x0, x19, #0x68
00000000001d0f20	bl	__ZN5ccSetD1Ev
00000000001d0f24	add	x0, x19, #0x10
00000000001d0f28	bl	__ZN5ccSetD1Ev
00000000001d0f2c	mov	x0, x19
00000000001d0f30	ldp	x29, x30, [sp, #0x10]
00000000001d0f34	ldp	x20, x19, [sp], #0x20
00000000001d0f38	ret
```

### `SNQueryMatch::~SNQueryMatch()`

- **符号原名**：`__ZN12SNQueryMatchD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000001d0e78	stp	x29, x30, [sp, #-0x10]!
00000000001d0e7c	mov	x29, sp
00000000001d0e80	bl	__ZN12SNQueryMatchD2Ev
00000000001d0e84	ldp	x29, x30, [sp], #0x10
00000000001d0e88	b	0x889280 ; symbol stub for: __ZdlPv
```

