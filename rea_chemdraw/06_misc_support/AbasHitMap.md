# 类反汇编规范：`AbasHitMap`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase/CoreChemistry`
- **方法总数**：22

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `AbasHitMap::~AbasHitMap()` | 40 | Complex |
| `AbasHitMap::AddLump(int, ccSet const&, ccSet const&)` | 46 | Complex |
| `AbasHitMap::Map::~Map()` | 15 | Medium |
| `AbasHitMap::AbasHitMap(AbasHitMap const&)` | 110 | Complex |
| `AbasHitMap::~AbasHitMap()` | 40 | Complex |
| `AbasHitMap::operator=(AbasHitMap const&)` | 55 | Complex |
| `AbasHitMap::Initialize(int, int)` | 3 | Trivial/Inline |
| `AbasHitMap::AbasHitMap()` | 61 | Complex |
| `AbasHitMap::AbasHitMap()` | 1 | Trivial/Inline |
| `AbasHitMap::AbasHitMap(AbasHitMap::Map const&, AbasHitMap::Map const&, int, int)` | 90 | Complex |
| `AbasHitMap::AbasHitMap(AbasHitMap::Map const&, AbasHitMap::Map const&, int, int)` | 1 | Trivial/Inline |
| `AbasHitMap::Initialize(AbasHitMap::Map const&, AbasHitMap::Map const&, int, int)` | 41 | Complex |
| `AbasHitMap::Uncache()` | 16 | Medium |
| `AbasHitMap::AddAtomMapping(int, int)` | 14 | Medium |
| `AbasHitMap::AddBondMapping(int, int)` | 14 | Medium |
| `AbasHitMap::GetInvolvedAtoms_T() const` | 44 | Complex |
| `AbasHitMap::GetInvolvedBonds_T() const` | 44 | Complex |
| `AbasHitMap::GetAtomMap_T_to_Q() const` | 67 | Complex |
| `AbasHitMap::GetBondMap_T_to_Q() const` | 30 | Medium |
| `AbasHitMap::Map::GetGroupCorrespondingToGenericAtom(int, ccSet&, ccSet&) const` | 31 | Medium |
| `AbasHitMap::RemapTarget(std::__1::vector<int, std::__1::allocator<int>> const*, std::__1::vector<int, std::__1::allocator<int>> const*)` | 78 | Complex |
| `AbasHitMap::RemapQuery(std::__1::vector<int, std::__1::allocator<int>> const*, std::__1::vector<int, std::__1::allocator<int>> const*)` | 160 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `AbasHitMap::RemapQuery(std::__1::vector<int, std::__1::allocator<int>> const*, std::__1::vector<int, std::__1::allocator<int>> const*)`

- **符号原名**：`__ZN10AbasHitMap10RemapQueryEPKNSt3__16vectorIiNS0_9allocatorIiEEEES6_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：160 行

```asm
0000000000607154	sub	sp, sp, #0xa0
0000000000607158	stp	x28, x27, [sp, #0x40]
000000000060715c	stp	x26, x25, [sp, #0x50]
0000000000607160	stp	x24, x23, [sp, #0x60]
0000000000607164	stp	x22, x21, [sp, #0x70]
0000000000607168	stp	x20, x19, [sp, #0x80]
000000000060716c	stp	x29, x30, [sp, #0x90]
0000000000607170	add	x29, sp, #0x90
0000000000607174	mov	x20, x2
0000000000607178	mov	x21, x1
000000000060717c	mov	x19, x0
0000000000607180	bl	__ZN10AbasHitMap7UncacheEv
0000000000607184	cbz	x21, 0x6072e4
0000000000607188	stp	xzr, xzr, [sp, #0x18]
000000000060718c	str	xzr, [sp, #0x28]
0000000000607190	ldp	x1, x2, [x21]
0000000000607194	sub	x8, x2, x1
0000000000607198	asr	x3, x8, #2
000000000060719c	add	x0, sp, #0x18
00000000006071a0	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
00000000006071a4	ldp	x9, x8, [x19]
00000000006071a8	sub	x8, x8, x9
00000000006071ac	asr	x8, x8, #2
00000000006071b0	ldp	x10, x9, [sp, #0x18]
00000000006071b4	sub	x9, x9, x10
00000000006071b8	asr	x10, x9, #2
00000000006071bc	cmp	x8, x9, asr #2
00000000006071c0	csel	x1, x8, x10, hi
00000000006071c4	adrp	x2, 865 ; 0x968000
00000000006071c8	add	x2, x2, #0xaa0
00000000006071cc	mov	x0, x19
00000000006071d0	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEmRKi
00000000006071d4	add	x0, sp, #0x18
00000000006071d8	mov	x1, x19
00000000006071dc	mov	w2, #-0x1
00000000006071e0	mov	w3, #0x0
00000000006071e4	mov	w4, #0x0
00000000006071e8	bl	__Z33ccRemap_Vectors_Referent_usingVecIiiEvRNSt3__16vectorIT_NS0_9allocatorIS2_EEEERKNS1_IT0_NS3_IS7_EEEES2_bb
00000000006071ec	ldr	x8, [x19]
00000000006071f0	str	x8, [x19, #0x8]
00000000006071f4	ldp	x0, x1, [sp, #0x18]
00000000006071f8	mov	x2, x19
00000000006071fc	bl	__ZNSt3__121__unwrap_and_dispatchB8ue170006INS_10__overloadINS_11__copy_loopINS_17_ClassicAlgPolicyEEENS_14__copy_trivialEEENS_11__wrap_iterIPiEES9_NS_20back_insert_iteratorIN10AbasHitMap3MapEEELi0EEENS_4pairIT0_T2_EESF_T1_SG_
0000000000607200	mov	x22, x19
0000000000607204	ldr	x28, [x22, #0x18]!
0000000000607208	mov	x26, sp
000000000060720c	add	x23, x26, #0x8
0000000000607210	stp	xzr, xzr, [sp, #0x8]
0000000000607214	str	x23, [sp]
0000000000607218	add	x27, x22, #0x8
000000000060721c	cmp	x28, x27
0000000000607220	b.eq	0x6072b0
0000000000607224	adrp	x24, 925 ; 0x9a4000
0000000000607228	ldr	x24, [x24, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000060722c	ldrsw	x8, [x28, #0x20]
0000000000607230	ldr	x9, [x21]
0000000000607234	add	x1, x9, x8, lsl #2
0000000000607238	ldr	w8, [x1]
000000000060723c	cmn	w8, #0x1
0000000000607240	b.eq	0x607278
0000000000607244	str	x1, [sp, #0x38]
0000000000607248	mov	x0, sp
000000000060724c	add	x3, sp, #0x38
0000000000607250	add	x4, sp, #0x30
0000000000607254	mov	x2, x24
0000000000607258	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairI5ccSetS3_EEEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSH_IJEEEEEENS2_INS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000060725c	mov	x25, x0
0000000000607260	add	x1, x28, #0x28
0000000000607264	add	x0, x0, #0x28
0000000000607268	bl	__ZN5ccSetaSERKS_
000000000060726c	add	x1, x28, #0x80
0000000000607270	add	x0, x25, #0x80
0000000000607274	bl	__ZN5ccSetaSERKS_
0000000000607278	ldr	x9, [x28, #0x8]
000000000060727c	cbz	x9, 0x607290
0000000000607280	mov	x8, x9
0000000000607284	ldr	x9, [x9]
0000000000607288	cbnz	x9, 0x607280
000000000060728c	b	0x6072a4
0000000000607290	ldr	x8, [x28, #0x10]
0000000000607294	ldr	x9, [x8]
0000000000607298	cmp	x9, x28
000000000060729c	mov	x28, x8
00000000006072a0	b.ne	0x607290
00000000006072a4	mov	x28, x8
00000000006072a8	cmp	x8, x27
00000000006072ac	b.ne	0x60722c
00000000006072b0	cmp	x22, x26
00000000006072b4	b.eq	0x6072c8
00000000006072b8	ldr	x1, [sp]
00000000006072bc	mov	x0, x22
00000000006072c0	mov	x2, x23
00000000006072c4	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairI5ccSetS3_EEEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE14__assign_multiINS_21__tree_const_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEEEvT_SK_
00000000006072c8	ldr	x1, [sp, #0x8]
00000000006072cc	mov	x0, sp
00000000006072d0	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairI5ccSetS3_EEEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
00000000006072d4	ldr	x0, [sp, #0x18]
00000000006072d8	cbz	x0, 0x6072e4
00000000006072dc	str	x0, [sp, #0x20]
00000000006072e0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006072e4	cbz	x20, 0x607374
00000000006072e8	stp	xzr, xzr, [sp, #0x18]
00000000006072ec	str	xzr, [sp, #0x28]
00000000006072f0	ldp	x1, x2, [x20]
00000000006072f4	sub	x8, x2, x1
00000000006072f8	asr	x3, x8, #2
00000000006072fc	add	x0, sp, #0x18
0000000000607300	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
0000000000607304	mov	x20, x19
0000000000607308	ldp	x8, x9, [x20, #0x30]!
000000000060730c	sub	x8, x9, x8
0000000000607310	asr	x8, x8, #2
0000000000607314	ldp	x10, x9, [sp, #0x18]
0000000000607318	sub	x9, x9, x10
000000000060731c	asr	x10, x9, #2
0000000000607320	cmp	x8, x9, asr #2
0000000000607324	csel	x1, x8, x10, hi
0000000000607328	adrp	x2, 865 ; 0x968000
000000000060732c	add	x2, x2, #0xaa0
0000000000607330	mov	x0, x20
0000000000607334	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEmRKi
0000000000607338	add	x0, sp, #0x18
000000000060733c	mov	x1, x20
0000000000607340	mov	w2, #0x0
0000000000607344	mov	w3, #0x0
0000000000607348	mov	w4, #0x0
000000000060734c	bl	__Z33ccRemap_Vectors_Referent_usingVecIiiEvRNSt3__16vectorIT_NS0_9allocatorIS2_EEEERKNS1_IT0_NS3_IS7_EEEES2_bb
0000000000607350	ldr	x8, [x19, #0x30]
0000000000607354	str	x8, [x19, #0x38]
0000000000607358	ldp	x0, x1, [sp, #0x18]
000000000060735c	mov	x2, x20
0000000000607360	bl	__ZNSt3__121__unwrap_and_dispatchB8ue170006INS_10__overloadINS_11__copy_loopINS_17_ClassicAlgPolicyEEENS_14__copy_trivialEEENS_11__wrap_iterIPiEES9_NS_20back_insert_iteratorIN10AbasHitMap3MapEEELi0EEENS_4pairIT0_T2_EESF_T1_SG_
0000000000607364	ldr	x0, [sp, #0x18]
0000000000607368	cbz	x0, 0x607374
000000000060736c	str	x0, [sp, #0x20]
0000000000607370	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000607374	ldp	x29, x30, [sp, #0x90]
0000000000607378	ldp	x20, x19, [sp, #0x80]
000000000060737c	ldp	x22, x21, [sp, #0x70]
0000000000607380	ldp	x24, x23, [sp, #0x60]
0000000000607384	ldp	x26, x25, [sp, #0x50]
0000000000607388	ldp	x28, x27, [sp, #0x40]
000000000060738c	add	sp, sp, #0xa0
0000000000607390	ret
0000000000607394	b	0x6073ac
0000000000607398	b	0x6073a4
000000000060739c	b	0x6073a4
00000000006073a0	b	0x6073a4
00000000006073a4	mov	x19, x0
00000000006073a8	b	0x6073bc
00000000006073ac	mov	x19, x0
00000000006073b0	ldr	x1, [sp, #0x8]
00000000006073b4	mov	x0, sp
00000000006073b8	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairI5ccSetS3_EEEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
00000000006073bc	ldr	x0, [sp, #0x18]
00000000006073c0	cbz	x0, 0x6073cc
00000000006073c4	str	x0, [sp, #0x20]
00000000006073c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006073cc	mov	x0, x19
00000000006073d0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `AbasHitMap::AbasHitMap(AbasHitMap const&)`

- **符号原名**：`__ZN10AbasHitMapC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：110 行

```asm
000000000004eae0	stp	x24, x23, [sp, #-0x40]!
000000000004eae4	stp	x22, x21, [sp, #0x10]
000000000004eae8	stp	x20, x19, [sp, #0x20]
000000000004eaec	stp	x29, x30, [sp, #0x30]
000000000004eaf0	add	x29, sp, #0x30
000000000004eaf4	mov	x21, x1
000000000004eaf8	mov	x19, x0
000000000004eafc	stp	xzr, xzr, [x0, #0x8]
000000000004eb00	str	xzr, [x0]
000000000004eb04	ldr	x1, [x1]
000000000004eb08	ldr	x2, [x21, #0x8]
000000000004eb0c	sub	x8, x2, x1
000000000004eb10	asr	x3, x8, #2
000000000004eb14	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
000000000004eb18	add	x0, x19, #0x18
000000000004eb1c	add	x1, x21, #0x18
000000000004eb20	bl	__ZNSt3__13mapIiNS_4pairI5ccSetS2_EENS_4lessIiEENS_9allocatorINS1_IKiS3_EEEEEC2B8ue170006ERKSA_
000000000004eb24	mov	x20, x19
000000000004eb28	str	xzr, [x20, #0x30]!
000000000004eb2c	stp	xzr, xzr, [x20, #0x8]
000000000004eb30	ldp	x1, x2, [x21, #0x30]
000000000004eb34	sub	x8, x2, x1
000000000004eb38	asr	x3, x8, #2
000000000004eb3c	mov	x0, x20
000000000004eb40	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
000000000004eb44	add	x0, x19, #0x48
000000000004eb48	add	x1, x21, #0x48
000000000004eb4c	bl	__ZNSt3__13mapIiNS_4pairI5ccSetS2_EENS_4lessIiEENS_9allocatorINS1_IKiS3_EEEEEC2B8ue170006ERKSA_
000000000004eb50	mov	x22, x19
000000000004eb54	str	xzr, [x22, #0x60]!
000000000004eb58	stp	xzr, xzr, [x22, #0x8]
000000000004eb5c	ldp	x1, x2, [x21, #0x60]
000000000004eb60	sub	x8, x2, x1
000000000004eb64	asr	x3, x8, #2
000000000004eb68	mov	x0, x22
000000000004eb6c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
000000000004eb70	add	x0, x19, #0x78
000000000004eb74	add	x1, x21, #0x78
000000000004eb78	bl	__ZNSt3__13mapIiNS_4pairI5ccSetS2_EENS_4lessIiEENS_9allocatorINS1_IKiS3_EEEEEC2B8ue170006ERKSA_
000000000004eb7c	mov	x23, x19
000000000004eb80	str	xzr, [x23, #0x90]!
000000000004eb84	stp	xzr, xzr, [x23, #0x8]
000000000004eb88	ldp	x1, x2, [x21, #0x90]
000000000004eb8c	sub	x8, x2, x1
000000000004eb90	asr	x3, x8, #2
000000000004eb94	mov	x0, x23
000000000004eb98	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
000000000004eb9c	add	x0, x19, #0xa8
000000000004eba0	add	x1, x21, #0xa8
000000000004eba4	bl	__ZNSt3__13mapIiNS_4pairI5ccSetS2_EENS_4lessIiEENS_9allocatorINS1_IKiS3_EEEEEC2B8ue170006ERKSA_
000000000004eba8	add	x24, x19, #0xc0
000000000004ebac	add	x1, x21, #0xc0
000000000004ebb0	mov	x0, x24
000000000004ebb4	bl	__ZN5ccSetC1ERKS_
000000000004ebb8	add	x0, x19, #0x118
000000000004ebbc	add	x1, x21, #0x118
000000000004ebc0	bl	__ZN5ccSetC1ERKS_
000000000004ebc4	ldr	x8, [x21, #0x170]
000000000004ebc8	str	x8, [x19, #0x170]
000000000004ebcc	mov	x0, x19
000000000004ebd0	ldp	x29, x30, [sp, #0x30]
000000000004ebd4	ldp	x20, x19, [sp, #0x20]
000000000004ebd8	ldp	x22, x21, [sp, #0x10]
000000000004ebdc	ldp	x24, x23, [sp], #0x40
000000000004ebe0	ret
000000000004ebe4	mov	x21, x0
000000000004ebe8	mov	x0, x24
000000000004ebec	bl	__ZN5ccSetD1Ev
000000000004ebf0	b	0x4ebf8
000000000004ebf4	mov	x21, x0
000000000004ebf8	mov	x0, x23
000000000004ebfc	bl	__ZN10AbasHitMap3MapD1Ev
000000000004ec00	b	0x4ec20
000000000004ec04	mov	x21, x0
000000000004ec08	ldr	x0, [x23]
000000000004ec0c	cbz	x0, 0x4ec20
000000000004ec10	str	x0, [x19, #0x98]
000000000004ec14	bl	0x889280 ; symbol stub for: __ZdlPv
000000000004ec18	b	0x4ec20
000000000004ec1c	mov	x21, x0
000000000004ec20	mov	x0, x22
000000000004ec24	bl	__ZN10AbasHitMap3MapD1Ev
000000000004ec28	b	0x4ec48
000000000004ec2c	mov	x21, x0
000000000004ec30	ldr	x0, [x22]
000000000004ec34	cbz	x0, 0x4ec48
000000000004ec38	str	x0, [x19, #0x68]
000000000004ec3c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000004ec40	b	0x4ec48
000000000004ec44	mov	x21, x0
000000000004ec48	mov	x0, x20
000000000004ec4c	bl	__ZN10AbasHitMap3MapD1Ev
000000000004ec50	mov	x0, x19
000000000004ec54	bl	__ZN10AbasHitMap3MapD1Ev
000000000004ec58	mov	x0, x21
000000000004ec5c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
000000000004ec60	mov	x21, x0
000000000004ec64	ldr	x0, [x20]
000000000004ec68	cbz	x0, 0x4ec50
000000000004ec6c	str	x0, [x19, #0x38]
000000000004ec70	bl	0x889280 ; symbol stub for: __ZdlPv
000000000004ec74	b	0x4ec50
000000000004ec78	mov	x21, x0
000000000004ec7c	b	0x4ec50
000000000004ec80	mov	x21, x0
000000000004ec84	ldr	x0, [x19]
000000000004ec88	cbz	x0, 0x4ec58
000000000004ec8c	str	x0, [x19, #0x8]
000000000004ec90	bl	0x889280 ; symbol stub for: __ZdlPv
000000000004ec94	b	0x4ec58
```

### `AbasHitMap::AbasHitMap(AbasHitMap::Map const&, AbasHitMap::Map const&, int, int)`

- **符号原名**：`__ZN10AbasHitMapC2ERKNS_3MapES2_ii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：90 行

```asm
0000000000606914	stp	x26, x25, [sp, #-0x50]!
0000000000606918	stp	x24, x23, [sp, #0x10]
000000000060691c	stp	x22, x21, [sp, #0x20]
0000000000606920	stp	x20, x19, [sp, #0x30]
0000000000606924	stp	x29, x30, [sp, #0x40]
0000000000606928	add	x29, sp, #0x40
000000000060692c	mov	x20, x4
0000000000606930	mov	x22, x3
0000000000606934	mov	x23, x2
0000000000606938	mov	x21, x1
000000000060693c	mov	x19, x0
0000000000606940	stp	xzr, xzr, [x0, #0x8]
0000000000606944	str	xzr, [x0]
0000000000606948	ldr	x1, [x1]
000000000060694c	ldr	x2, [x21, #0x8]
0000000000606950	sub	x8, x2, x1
0000000000606954	asr	x3, x8, #2
0000000000606958	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
000000000060695c	add	x0, x19, #0x18
0000000000606960	add	x1, x21, #0x18
0000000000606964	bl	__ZNSt3__13mapIiNS_4pairI5ccSetS2_EENS_4lessIiEENS_9allocatorINS1_IKiS3_EEEEEC2B8ue170006ERKSA_
0000000000606968	mov	x21, x19
000000000060696c	str	xzr, [x21, #0x30]!
0000000000606970	stp	xzr, xzr, [x21, #0x8]
0000000000606974	ldp	x1, x2, [x23]
0000000000606978	sub	x8, x2, x1
000000000060697c	asr	x3, x8, #2
0000000000606980	mov	x0, x21
0000000000606984	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
0000000000606988	add	x0, x19, #0x48
000000000060698c	add	x1, x23, #0x18
0000000000606990	bl	__ZNSt3__13mapIiNS_4pairI5ccSetS2_EENS_4lessIiEENS_9allocatorINS1_IKiS3_EEEEEC2B8ue170006ERKSA_
0000000000606994	mov	x23, x19
0000000000606998	stp	xzr, xzr, [x23, #0x60]!
000000000060699c	str	xzr, [x23, #0x28]
00000000006069a0	mov	x24, x23
00000000006069a4	str	xzr, [x24, #0x30]!
00000000006069a8	mov	x8, x23
00000000006069ac	str	xzr, [x8, #0x20]!
00000000006069b0	stp	xzr, x8, [x23, #0x10]
00000000006069b4	stp	xzr, xzr, [x23, #0x38]
00000000006069b8	mov	x8, x23
00000000006069bc	str	xzr, [x8, #0x50]!
00000000006069c0	str	x8, [x23, #0x48]
00000000006069c4	add	x25, x23, #0x60
00000000006069c8	str	xzr, [x23, #0x58]
00000000006069cc	mov	x0, x25
00000000006069d0	mov	x1, x22
00000000006069d4	bl	__ZN5ccSetC1Ei
00000000006069d8	add	x0, x19, #0x118
00000000006069dc	mov	x1, x20
00000000006069e0	bl	__ZN5ccSetC1Ei
00000000006069e4	str	w22, [x19, #0x170]
00000000006069e8	str	w20, [x19, #0x174]
00000000006069ec	mov	x0, x19
00000000006069f0	ldp	x29, x30, [sp, #0x40]
00000000006069f4	ldp	x20, x19, [sp, #0x30]
00000000006069f8	ldp	x22, x21, [sp, #0x20]
00000000006069fc	ldp	x24, x23, [sp, #0x10]
0000000000606a00	ldp	x26, x25, [sp], #0x50
0000000000606a04	ret
0000000000606a08	mov	x20, x0
0000000000606a0c	mov	x0, x25
0000000000606a10	bl	__ZN5ccSetD1Ev
0000000000606a14	b	0x606a1c
0000000000606a18	mov	x20, x0
0000000000606a1c	mov	x0, x24
0000000000606a20	bl	__ZN10AbasHitMap3MapD1Ev
0000000000606a24	mov	x0, x23
0000000000606a28	bl	__ZN10AbasHitMap3MapD1Ev
0000000000606a2c	mov	x0, x21
0000000000606a30	bl	__ZN10AbasHitMap3MapD1Ev
0000000000606a34	b	0x606a54
0000000000606a38	mov	x20, x0
0000000000606a3c	ldr	x0, [x21]
0000000000606a40	cbz	x0, 0x606a54
0000000000606a44	str	x0, [x19, #0x38]
0000000000606a48	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000606a4c	b	0x606a54
0000000000606a50	mov	x20, x0
0000000000606a54	mov	x0, x19
0000000000606a58	bl	__ZN10AbasHitMap3MapD1Ev
0000000000606a5c	mov	x0, x20
0000000000606a60	bl	0x888b00 ; symbol stub for: __Unwind_Resume
0000000000606a64	mov	x20, x0
0000000000606a68	ldr	x0, [x19]
0000000000606a6c	cbz	x0, 0x606a5c
0000000000606a70	str	x0, [x19, #0x8]
0000000000606a74	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000606a78	b	0x606a5c
```

### `AbasHitMap::RemapTarget(std::__1::vector<int, std::__1::allocator<int>> const*, std::__1::vector<int, std::__1::allocator<int>> const*)`

- **符号原名**：`__ZN10AbasHitMap11RemapTargetEPKNSt3__16vectorIiNS0_9allocatorIiEEEES6_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：78 行

```asm
000000000060701c	sub	sp, sp, #0xa0
0000000000607020	stp	x24, x23, [sp, #0x60]
0000000000607024	stp	x22, x21, [sp, #0x70]
0000000000607028	stp	x20, x19, [sp, #0x80]
000000000060702c	stp	x29, x30, [sp, #0x90]
0000000000607030	add	x29, sp, #0x90
0000000000607034	mov	x19, x2
0000000000607038	mov	x20, x1
000000000060703c	mov	x21, x0
0000000000607040	bl	__ZN10AbasHitMap7UncacheEv
0000000000607044	cbz	x20, 0x607060
0000000000607048	mov	x0, x21
000000000060704c	mov	x1, x20
0000000000607050	mov	w2, #0x0
0000000000607054	mov	w3, #0x0
0000000000607058	mov	w4, #0x0
000000000060705c	bl	__Z33ccRemap_Vectors_Referent_usingVecIiiEvRNSt3__16vectorIT_NS0_9allocatorIS2_EEEERKNS1_IT0_NS3_IS7_EEEES2_bb
0000000000607060	cbz	x19, 0x60707c
0000000000607064	add	x0, x21, #0x30
0000000000607068	mov	x1, x19
000000000060706c	mov	w2, #0x0
0000000000607070	mov	w3, #0x0
0000000000607074	mov	w4, #0x0
0000000000607078	bl	__Z33ccRemap_Vectors_Referent_usingVecIiiEvRNSt3__16vectorIT_NS0_9allocatorIS2_EEEERKNS1_IT0_NS3_IS7_EEEES2_bb
000000000060707c	ldr	x23, [x21, #0x18]
0000000000607080	add	x22, x21, #0x20
0000000000607084	cmp	x23, x22
0000000000607088	b.eq	0x607124
000000000060708c	cbz	x20, 0x6070bc
0000000000607090	add	x21, x23, #0x28
0000000000607094	add	x8, sp, #0x8
0000000000607098	mov	x0, x21
000000000060709c	mov	x1, x20
00000000006070a0	mov	w2, #-0x1
00000000006070a4	bl	__Z15ccApplyMapToSetIiE5ccSetRKS0_RKNSt3__16vectorIT_NS3_9allocatorIS5_EEEEi
00000000006070a8	add	x1, sp, #0x8
00000000006070ac	mov	x0, x21
00000000006070b0	bl	__ZN5ccSetaSERKS_
00000000006070b4	add	x0, sp, #0x8
00000000006070b8	bl	__ZN5ccSetD1Ev
00000000006070bc	cbz	x19, 0x6070ec
00000000006070c0	add	x21, x23, #0x80
00000000006070c4	add	x8, sp, #0x8
00000000006070c8	mov	x0, x21
00000000006070cc	mov	x1, x19
00000000006070d0	mov	w2, #-0x1
00000000006070d4	bl	__Z15ccApplyMapToSetIiE5ccSetRKS0_RKNSt3__16vectorIT_NS3_9allocatorIS5_EEEEi
00000000006070d8	add	x1, sp, #0x8
00000000006070dc	mov	x0, x21
00000000006070e0	bl	__ZN5ccSetaSERKS_
00000000006070e4	add	x0, sp, #0x8
00000000006070e8	bl	__ZN5ccSetD1Ev
00000000006070ec	ldr	x9, [x23, #0x8]
00000000006070f0	cbz	x9, 0x607104
00000000006070f4	mov	x8, x9
00000000006070f8	ldr	x9, [x9]
00000000006070fc	cbnz	x9, 0x6070f4
0000000000607100	b	0x607118
0000000000607104	ldr	x8, [x23, #0x10]
0000000000607108	ldr	x9, [x8]
000000000060710c	cmp	x9, x23
0000000000607110	mov	x23, x8
0000000000607114	b.ne	0x607104
0000000000607118	mov	x23, x8
000000000060711c	cmp	x8, x22
0000000000607120	b.ne	0x60708c
0000000000607124	ldp	x29, x30, [sp, #0x90]
0000000000607128	ldp	x20, x19, [sp, #0x80]
000000000060712c	ldp	x22, x21, [sp, #0x70]
0000000000607130	ldp	x24, x23, [sp, #0x60]
0000000000607134	add	sp, sp, #0xa0
0000000000607138	ret
000000000060713c	b	0x607140
0000000000607140	mov	x19, x0
0000000000607144	add	x0, sp, #0x8
0000000000607148	bl	__ZN5ccSetD1Ev
000000000060714c	mov	x0, x19
0000000000607150	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `AbasHitMap::GetAtomMap_T_to_Q() const`

- **符号原名**：`__ZNK10AbasHitMap17GetAtomMap_T_to_QEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：67 行

```asm
0000000000606e1c	stp	x24, x23, [sp, #-0x40]!
0000000000606e20	stp	x22, x21, [sp, #0x10]
0000000000606e24	stp	x20, x19, [sp, #0x20]
0000000000606e28	stp	x29, x30, [sp, #0x30]
0000000000606e2c	add	x29, sp, #0x30
0000000000606e30	mov	x19, x0
0000000000606e34	ldp	x8, x9, [x19, #0x60]!
0000000000606e38	cmp	x8, x9
0000000000606e3c	b.ne	0x606f10
0000000000606e40	mov	x20, x0
0000000000606e44	ldrsw	x1, [x0, #0x170]
0000000000606e48	adrp	x2, 866 ; 0x968000
0000000000606e4c	add	x2, x2, #0xaa0
0000000000606e50	mov	x0, x19
0000000000606e54	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEmRKi
0000000000606e58	ldp	x8, x9, [x20]
0000000000606e5c	cmp	x8, x9
0000000000606e60	b.eq	0x606e8c
0000000000606e64	mov	w10, #0x0
0000000000606e68	ldrsw	x11, [x8]
0000000000606e6c	cmn	w11, #0x1
0000000000606e70	b.eq	0x606e7c
0000000000606e74	ldr	x12, [x19]
0000000000606e78	str	w10, [x12, x11, lsl #2]
0000000000606e7c	add	x8, x8, #0x4
0000000000606e80	add	w10, w10, #0x1
0000000000606e84	cmp	x8, x9
0000000000606e88	b.ne	0x606e68
0000000000606e8c	ldr	x22, [x20, #0x18]
0000000000606e90	add	x21, x20, #0x20
0000000000606e94	cmp	x22, x21
0000000000606e98	b.eq	0x606f10
0000000000606e9c	ldr	w23, [x22, #0x20]
0000000000606ea0	add	x20, x22, #0x28
0000000000606ea4	mov	x0, x20
0000000000606ea8	mov	w1, #-0x1
0000000000606eac	bl	__ZNK5ccSet7NextMemEi
0000000000606eb0	cmn	w0, #0x1
0000000000606eb4	b.eq	0x606ed8
0000000000606eb8	mov	x1, x0
0000000000606ebc	ldr	x8, [x19]
0000000000606ec0	str	w23, [x8, w1, sxtw #2]
0000000000606ec4	mov	x0, x20
0000000000606ec8	bl	__ZNK5ccSet7NextMemEi
0000000000606ecc	mov	x1, x0
0000000000606ed0	cmn	w0, #0x1
0000000000606ed4	b.ne	0x606ebc
0000000000606ed8	ldr	x9, [x22, #0x8]
0000000000606edc	cbz	x9, 0x606ef0
0000000000606ee0	mov	x8, x9
0000000000606ee4	ldr	x9, [x9]
0000000000606ee8	cbnz	x9, 0x606ee0
0000000000606eec	b	0x606f04
0000000000606ef0	ldr	x8, [x22, #0x10]
0000000000606ef4	ldr	x9, [x8]
0000000000606ef8	cmp	x9, x22
0000000000606efc	mov	x22, x8
0000000000606f00	b.ne	0x606ef0
0000000000606f04	mov	x22, x8
0000000000606f08	cmp	x8, x21
0000000000606f0c	b.ne	0x606e9c
0000000000606f10	mov	x0, x19
0000000000606f14	ldp	x29, x30, [sp, #0x30]
0000000000606f18	ldp	x20, x19, [sp, #0x20]
0000000000606f1c	ldp	x22, x21, [sp, #0x10]
0000000000606f20	ldp	x24, x23, [sp], #0x40
0000000000606f24	ret
```

### `AbasHitMap::AbasHitMap()`

- **符号原名**：`__ZN10AbasHitMapC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：61 行

```asm
000000000060681c	stp	x24, x23, [sp, #-0x40]!
0000000000606820	stp	x22, x21, [sp, #0x10]
0000000000606824	stp	x20, x19, [sp, #0x20]
0000000000606828	stp	x29, x30, [sp, #0x30]
000000000060682c	add	x29, sp, #0x30
0000000000606830	mov	x19, x0
0000000000606834	stp	xzr, xzr, [x0]
0000000000606838	str	xzr, [x0, #0x28]
000000000060683c	mov	x20, x0
0000000000606840	str	xzr, [x20, #0x30]!
0000000000606844	mov	x8, x0
0000000000606848	str	xzr, [x8, #0x20]!
000000000060684c	stp	xzr, x8, [x0, #0x10]
0000000000606850	stp	xzr, xzr, [x0, #0x38]
0000000000606854	str	xzr, [x0, #0x58]
0000000000606858	mov	x21, x0
000000000060685c	str	xzr, [x21, #0x60]!
0000000000606860	mov	x8, x0
0000000000606864	str	xzr, [x8, #0x50]!
0000000000606868	str	x8, [x0, #0x48]
000000000060686c	stp	xzr, xzr, [x0, #0x68]
0000000000606870	str	xzr, [x0, #0x88]
0000000000606874	mov	x8, x0
0000000000606878	str	xzr, [x8, #0x80]!
000000000060687c	mov	x22, x0
0000000000606880	str	xzr, [x22, #0xb0]!
0000000000606884	stur	x8, [x22, #-0x38]
0000000000606888	stp	xzr, xzr, [x22, #-0x18]
000000000060688c	str	xzr, [x22, #0x8]
0000000000606890	stur	x22, [x22, #-0x8]
0000000000606894	add	x23, x22, #0x10
0000000000606898	str	xzr, [x22, #-0x20]!
000000000060689c	mov	x0, x23
00000000006068a0	mov	w1, #-0x1
00000000006068a4	bl	__ZN5ccSetC1Ei
00000000006068a8	add	x0, x19, #0x118
00000000006068ac	mov	w1, #-0x1
00000000006068b0	bl	__ZN5ccSetC1Ei
00000000006068b4	str	xzr, [x19, #0x170]
00000000006068b8	mov	x0, x19
00000000006068bc	ldp	x29, x30, [sp, #0x30]
00000000006068c0	ldp	x20, x19, [sp, #0x20]
00000000006068c4	ldp	x22, x21, [sp, #0x10]
00000000006068c8	ldp	x24, x23, [sp], #0x40
00000000006068cc	ret
00000000006068d0	mov	x8, x23
00000000006068d4	mov	x23, x0
00000000006068d8	mov	x0, x8
00000000006068dc	bl	__ZN5ccSetD1Ev
00000000006068e0	b	0x6068e8
00000000006068e4	mov	x23, x0
00000000006068e8	mov	x0, x22
00000000006068ec	bl	__ZN10AbasHitMap3MapD1Ev
00000000006068f0	mov	x0, x21
00000000006068f4	bl	__ZN10AbasHitMap3MapD1Ev
00000000006068f8	mov	x0, x20
00000000006068fc	bl	__ZN10AbasHitMap3MapD1Ev
0000000000606900	mov	x0, x19
0000000000606904	bl	__ZN10AbasHitMap3MapD1Ev
0000000000606908	mov	x0, x23
000000000060690c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `AbasHitMap::operator=(AbasHitMap const&)`

- **符号原名**：`__ZN10AbasHitMapaSERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：55 行

```asm
000000000027cbc0	stp	x20, x19, [sp, #-0x20]!
000000000027cbc4	stp	x29, x30, [sp, #0x10]
000000000027cbc8	add	x29, sp, #0x10
000000000027cbcc	mov	x20, x1
000000000027cbd0	mov	x19, x0
000000000027cbd4	cmp	x0, x1
000000000027cbd8	b.eq	0x27cc6c
000000000027cbdc	ldp	x1, x2, [x20]
000000000027cbe0	sub	x8, x2, x1
000000000027cbe4	asr	x3, x8, #2
000000000027cbe8	mov	x0, x19
000000000027cbec	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
000000000027cbf0	add	x0, x19, #0x18
000000000027cbf4	ldr	x1, [x20, #0x18]
000000000027cbf8	add	x2, x20, #0x20
000000000027cbfc	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairI5ccSetS3_EEEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE14__assign_multiINS_21__tree_const_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEEEvT_SK_
000000000027cc00	add	x0, x19, #0x30
000000000027cc04	ldp	x1, x2, [x20, #0x30]
000000000027cc08	sub	x8, x2, x1
000000000027cc0c	asr	x3, x8, #2
000000000027cc10	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
000000000027cc14	add	x0, x19, #0x48
000000000027cc18	ldr	x1, [x20, #0x48]
000000000027cc1c	add	x2, x20, #0x50
000000000027cc20	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairI5ccSetS3_EEEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE14__assign_multiINS_21__tree_const_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEEEvT_SK_
000000000027cc24	add	x0, x19, #0x60
000000000027cc28	ldp	x1, x2, [x20, #0x60]
000000000027cc2c	sub	x8, x2, x1
000000000027cc30	asr	x3, x8, #2
000000000027cc34	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
000000000027cc38	add	x0, x19, #0x78
000000000027cc3c	ldr	x1, [x20, #0x78]
000000000027cc40	add	x2, x20, #0x80
000000000027cc44	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairI5ccSetS3_EEEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE14__assign_multiINS_21__tree_const_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEEEvT_SK_
000000000027cc48	add	x0, x19, #0x90
000000000027cc4c	ldp	x1, x2, [x20, #0x90]
000000000027cc50	sub	x8, x2, x1
000000000027cc54	asr	x3, x8, #2
000000000027cc58	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
000000000027cc5c	add	x0, x19, #0xa8
000000000027cc60	ldr	x1, [x20, #0xa8]
000000000027cc64	add	x2, x20, #0xb0
000000000027cc68	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairI5ccSetS3_EEEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE14__assign_multiINS_21__tree_const_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEEEvT_SK_
000000000027cc6c	add	x0, x19, #0xc0
000000000027cc70	add	x1, x20, #0xc0
000000000027cc74	bl	__ZN5ccSetaSERKS_
000000000027cc78	add	x0, x19, #0x118
000000000027cc7c	add	x1, x20, #0x118
000000000027cc80	bl	__ZN5ccSetaSERKS_
000000000027cc84	ldr	x8, [x20, #0x170]
000000000027cc88	str	x8, [x19, #0x170]
000000000027cc8c	mov	x0, x19
000000000027cc90	ldp	x29, x30, [sp, #0x10]
000000000027cc94	ldp	x20, x19, [sp], #0x20
000000000027cc98	ret
```

### `AbasHitMap::AddLump(int, ccSet const&, ccSet const&)`

- **符号原名**：`__ZN10AbasHitMap7AddLumpEiRK5ccSetS2_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：46 行

```asm
000000000004dfac	sub	sp, sp, #0x100
000000000004dfb0	stp	x22, x21, [sp, #0xd0]
000000000004dfb4	stp	x20, x19, [sp, #0xe0]
000000000004dfb8	stp	x29, x30, [sp, #0xf0]
000000000004dfbc	add	x29, sp, #0xf0
000000000004dfc0	mov	x19, x0
000000000004dfc4	stur	w1, [x29, #-0x34]
000000000004dfc8	add	x21, sp, #0x8
000000000004dfcc	add	x0, sp, #0x8
000000000004dfd0	mov	x1, x2
000000000004dfd4	mov	x2, x3
000000000004dfd8	bl	__ZNSt3__14pairI5ccSetS1_EC2B8ue170006ILb1ELPv0EEERKS1_S6_
000000000004dfdc	add	x0, x19, #0x18
000000000004dfe0	sub	x8, x29, #0x34
000000000004dfe4	stur	x8, [x29, #-0x28]
000000000004dfe8	adrp	x2, 2391 ; 0x9a4000
000000000004dfec	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000004dff0	sub	x1, x29, #0x34
000000000004dff4	sub	x3, x29, #0x28
000000000004dff8	sub	x4, x29, #0x30
000000000004dffc	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairI5ccSetS3_EEEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSH_IJEEEEEENS2_INS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000004e000	mov	x19, x0
000000000004e004	add	x0, x0, #0x28
000000000004e008	add	x20, sp, #0x8
000000000004e00c	add	x1, sp, #0x8
000000000004e010	bl	__ZN5ccSetaSERKS_
000000000004e014	add	x20, x20, #0x58
000000000004e018	add	x0, x19, #0x80
000000000004e01c	mov	x1, x20
000000000004e020	bl	__ZN5ccSetaSERKS_
000000000004e024	mov	x0, x20
000000000004e028	bl	__ZN5ccSetD1Ev
000000000004e02c	add	x0, sp, #0x8
000000000004e030	bl	__ZN5ccSetD1Ev
000000000004e034	ldp	x29, x30, [sp, #0xf0]
000000000004e038	ldp	x20, x19, [sp, #0xe0]
000000000004e03c	ldp	x22, x21, [sp, #0xd0]
000000000004e040	add	sp, sp, #0x100
000000000004e044	ret
000000000004e048	mov	x19, x0
000000000004e04c	add	x0, x21, #0x58
000000000004e050	bl	__ZN5ccSetD1Ev
000000000004e054	add	x0, sp, #0x8
000000000004e058	bl	__ZN5ccSetD1Ev
000000000004e05c	mov	x0, x19
000000000004e060	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `AbasHitMap::GetInvolvedAtoms_T() const`

- **符号原名**：`__ZNK10AbasHitMap18GetInvolvedAtoms_TEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
0000000000606bd4	stp	x22, x21, [sp, #-0x30]!
0000000000606bd8	stp	x20, x19, [sp, #0x10]
0000000000606bdc	stp	x29, x30, [sp, #0x20]
0000000000606be0	add	x29, sp, #0x20
0000000000606be4	add	x19, x0, #0xc0
0000000000606be8	ldr	w8, [x0, #0x110]
0000000000606bec	cmn	w8, #0x1
0000000000606bf0	b.ne	0x606c70
0000000000606bf4	mov	x20, x0
0000000000606bf8	ldr	x21, [x0]
0000000000606bfc	ldr	x8, [x20, #0x8]
0000000000606c00	cmp	x21, x8
0000000000606c04	b.eq	0x606c1c
0000000000606c08	ldr	w1, [x21], #0x4
0000000000606c0c	mov	x0, x19
0000000000606c10	mov	w2, #0x1
0000000000606c14	bl	__ZN5ccSet6SetMemEib
0000000000606c18	b	0x606bfc
0000000000606c1c	ldr	x21, [x20, #0x18]
0000000000606c20	add	x20, x20, #0x20
0000000000606c24	cmp	x21, x20
0000000000606c28	b.eq	0x606c70
0000000000606c2c	add	x1, x21, #0x28
0000000000606c30	mov	x0, x19
0000000000606c34	bl	__ZN5ccSetpLERKS_
0000000000606c38	ldr	x9, [x21, #0x8]
0000000000606c3c	cbz	x9, 0x606c50
0000000000606c40	mov	x8, x9
0000000000606c44	ldr	x9, [x9]
0000000000606c48	cbnz	x9, 0x606c40
0000000000606c4c	b	0x606c64
0000000000606c50	ldr	x8, [x21, #0x10]
0000000000606c54	ldr	x9, [x8]
0000000000606c58	cmp	x9, x21
0000000000606c5c	mov	x21, x8
0000000000606c60	b.ne	0x606c50
0000000000606c64	mov	x21, x8
0000000000606c68	cmp	x8, x20
0000000000606c6c	b.ne	0x606c2c
0000000000606c70	mov	x0, x19
0000000000606c74	ldp	x29, x30, [sp, #0x20]
0000000000606c78	ldp	x20, x19, [sp, #0x10]
0000000000606c7c	ldp	x22, x21, [sp], #0x30
0000000000606c80	ret
```

### `AbasHitMap::GetInvolvedBonds_T() const`

- **符号原名**：`__ZNK10AbasHitMap18GetInvolvedBonds_TEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
0000000000606cf8	stp	x22, x21, [sp, #-0x30]!
0000000000606cfc	stp	x20, x19, [sp, #0x10]
0000000000606d00	stp	x29, x30, [sp, #0x20]
0000000000606d04	add	x29, sp, #0x20
0000000000606d08	add	x19, x0, #0x118
0000000000606d0c	ldr	w8, [x0, #0x168]
0000000000606d10	cmn	w8, #0x1
0000000000606d14	b.ne	0x606d94
0000000000606d18	mov	x20, x0
0000000000606d1c	ldr	x21, [x0, #0x30]
0000000000606d20	ldr	x8, [x20, #0x38]
0000000000606d24	cmp	x21, x8
0000000000606d28	b.eq	0x606d40
0000000000606d2c	ldr	w1, [x21], #0x4
0000000000606d30	mov	x0, x19
0000000000606d34	mov	w2, #0x1
0000000000606d38	bl	__ZN5ccSet6SetMemEib
0000000000606d3c	b	0x606d20
0000000000606d40	ldr	x21, [x20, #0x18]
0000000000606d44	add	x20, x20, #0x20
0000000000606d48	cmp	x21, x20
0000000000606d4c	b.eq	0x606d94
0000000000606d50	add	x1, x21, #0x80
0000000000606d54	mov	x0, x19
0000000000606d58	bl	__ZN5ccSetpLERKS_
0000000000606d5c	ldr	x9, [x21, #0x8]
0000000000606d60	cbz	x9, 0x606d74
0000000000606d64	mov	x8, x9
0000000000606d68	ldr	x9, [x9]
0000000000606d6c	cbnz	x9, 0x606d64
0000000000606d70	b	0x606d88
0000000000606d74	ldr	x8, [x21, #0x10]
0000000000606d78	ldr	x9, [x8]
0000000000606d7c	cmp	x9, x21
0000000000606d80	mov	x21, x8
0000000000606d84	b.ne	0x606d74
0000000000606d88	mov	x21, x8
0000000000606d8c	cmp	x8, x20
0000000000606d90	b.ne	0x606d50
0000000000606d94	mov	x0, x19
0000000000606d98	ldp	x29, x30, [sp, #0x20]
0000000000606d9c	ldp	x20, x19, [sp, #0x10]
0000000000606da0	ldp	x22, x21, [sp], #0x30
0000000000606da4	ret
```

### `AbasHitMap::Initialize(AbasHitMap::Map const&, AbasHitMap::Map const&, int, int)`

- **符号原名**：`__ZN10AbasHitMap10InitializeERKNS_3MapES2_ii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：41 行

```asm
0000000000606a80	stp	x24, x23, [sp, #-0x40]!
0000000000606a84	stp	x22, x21, [sp, #0x10]
0000000000606a88	stp	x20, x19, [sp, #0x20]
0000000000606a8c	stp	x29, x30, [sp, #0x30]
0000000000606a90	add	x29, sp, #0x30
0000000000606a94	mov	x19, x4
0000000000606a98	mov	x20, x3
0000000000606a9c	mov	x22, x2
0000000000606aa0	mov	x21, x0
0000000000606aa4	cmp	x0, x1
0000000000606aa8	b.eq	0x606ad8
0000000000606aac	mov	x23, x1
0000000000606ab0	ldr	x1, [x1]
0000000000606ab4	ldr	x2, [x23, #0x8]
0000000000606ab8	sub	x8, x2, x1
0000000000606abc	asr	x3, x8, #2
0000000000606ac0	mov	x0, x21
0000000000606ac4	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
0000000000606ac8	add	x0, x21, #0x18
0000000000606acc	ldr	x1, [x23, #0x18]
0000000000606ad0	add	x2, x23, #0x20
0000000000606ad4	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairI5ccSetS3_EEEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE14__assign_multiINS_21__tree_const_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEEEvT_SK_
0000000000606ad8	add	x0, x21, #0x30
0000000000606adc	cmp	x0, x22
0000000000606ae0	b.eq	0x606b04
0000000000606ae4	ldp	x1, x2, [x22]
0000000000606ae8	sub	x8, x2, x1
0000000000606aec	asr	x3, x8, #2
0000000000606af0	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
0000000000606af4	add	x0, x21, #0x48
0000000000606af8	ldr	x1, [x22, #0x18]
0000000000606afc	add	x2, x22, #0x20
0000000000606b00	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairI5ccSetS3_EEEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE14__assign_multiINS_21__tree_const_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEEEvT_SK_
0000000000606b04	str	w20, [x21, #0x170]
0000000000606b08	str	w19, [x21, #0x174]
0000000000606b0c	mov	x0, x21
0000000000606b10	ldp	x29, x30, [sp, #0x30]
0000000000606b14	ldp	x20, x19, [sp, #0x20]
0000000000606b18	ldp	x22, x21, [sp, #0x10]
0000000000606b1c	ldp	x24, x23, [sp], #0x40
0000000000606b20	b	__ZN10AbasHitMap7UncacheEv
```

### `AbasHitMap::~AbasHitMap()`

- **符号原名**：`__ZN10AbasHitMapD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
000000000006bb88	stp	x20, x19, [sp, #-0x20]!
000000000006bb8c	stp	x29, x30, [sp, #0x10]
000000000006bb90	add	x29, sp, #0x10
000000000006bb94	mov	x19, x0
000000000006bb98	add	x0, x0, #0x118
000000000006bb9c	bl	0x5746f0 ; symbol stub for: __ZN5ccSetD1Ev
000000000006bba0	add	x0, x19, #0xc0
000000000006bba4	bl	0x5746f0 ; symbol stub for: __ZN5ccSetD1Ev
000000000006bba8	add	x0, x19, #0xa8
000000000006bbac	ldr	x1, [x19, #0xb0]
000000000006bbb0	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairI5ccSetS3_EEEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000006bbb4	ldr	x0, [x19, #0x90]
000000000006bbb8	cbz	x0, 0x6bbc4
000000000006bbbc	str	x0, [x19, #0x98]
000000000006bbc0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000006bbc4	add	x0, x19, #0x78
000000000006bbc8	ldr	x1, [x19, #0x80]
000000000006bbcc	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairI5ccSetS3_EEEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000006bbd0	ldr	x0, [x19, #0x60]
000000000006bbd4	cbz	x0, 0x6bbe0
000000000006bbd8	str	x0, [x19, #0x68]
000000000006bbdc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000006bbe0	add	x0, x19, #0x48
000000000006bbe4	ldr	x1, [x19, #0x50]
000000000006bbe8	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairI5ccSetS3_EEEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000006bbec	ldr	x0, [x19, #0x30]
000000000006bbf0	cbz	x0, 0x6bbfc
000000000006bbf4	str	x0, [x19, #0x38]
000000000006bbf8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000006bbfc	add	x0, x19, #0x18
000000000006bc00	ldr	x1, [x19, #0x20]
000000000006bc04	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairI5ccSetS3_EEEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000006bc08	ldr	x0, [x19]
000000000006bc0c	cbz	x0, 0x6bc18
000000000006bc10	str	x0, [x19, #0x8]
000000000006bc14	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000006bc18	mov	x0, x19
000000000006bc1c	ldp	x29, x30, [sp, #0x10]
000000000006bc20	ldp	x20, x19, [sp], #0x20
000000000006bc24	ret
```

### `AbasHitMap::~AbasHitMap()`

- **符号原名**：`__ZN10AbasHitMapD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：40 行

```asm
000000000004f068	stp	x20, x19, [sp, #-0x20]!
000000000004f06c	stp	x29, x30, [sp, #0x10]
000000000004f070	add	x29, sp, #0x10
000000000004f074	mov	x19, x0
000000000004f078	add	x0, x0, #0x118
000000000004f07c	bl	__ZN5ccSetD1Ev
000000000004f080	add	x0, x19, #0xc0
000000000004f084	bl	__ZN5ccSetD1Ev
000000000004f088	add	x0, x19, #0xa8
000000000004f08c	ldr	x1, [x19, #0xb0]
000000000004f090	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairI5ccSetS3_EEEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000004f094	ldr	x0, [x19, #0x90]
000000000004f098	cbz	x0, 0x4f0a4
000000000004f09c	str	x0, [x19, #0x98]
000000000004f0a0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000004f0a4	add	x0, x19, #0x78
000000000004f0a8	ldr	x1, [x19, #0x80]
000000000004f0ac	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairI5ccSetS3_EEEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000004f0b0	ldr	x0, [x19, #0x60]
000000000004f0b4	cbz	x0, 0x4f0c0
000000000004f0b8	str	x0, [x19, #0x68]
000000000004f0bc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000004f0c0	add	x0, x19, #0x48
000000000004f0c4	ldr	x1, [x19, #0x50]
000000000004f0c8	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairI5ccSetS3_EEEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000004f0cc	ldr	x0, [x19, #0x30]
000000000004f0d0	cbz	x0, 0x4f0dc
000000000004f0d4	str	x0, [x19, #0x38]
000000000004f0d8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000004f0dc	add	x0, x19, #0x18
000000000004f0e0	ldr	x1, [x19, #0x20]
000000000004f0e4	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairI5ccSetS3_EEEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000004f0e8	ldr	x0, [x19]
000000000004f0ec	cbz	x0, 0x4f0f8
000000000004f0f0	str	x0, [x19, #0x8]
000000000004f0f4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000004f0f8	mov	x0, x19
000000000004f0fc	ldp	x29, x30, [sp, #0x10]
000000000004f100	ldp	x20, x19, [sp], #0x20
000000000004f104	ret
```

### `AbasHitMap::Map::GetGroupCorrespondingToGenericAtom(int, ccSet&, ccSet&) const`

- **符号原名**：`__ZNK10AbasHitMap3Map34GetGroupCorrespondingToGenericAtomEiR5ccSetS2_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：31 行

```asm
0000000000606fa0	stp	x20, x19, [sp, #-0x20]!
0000000000606fa4	stp	x29, x30, [sp, #0x10]
0000000000606fa8	add	x29, sp, #0x10
0000000000606fac	ldr	x8, [x0, #0x20]!
0000000000606fb0	cbz	x8, 0x606fec
0000000000606fb4	mov	x19, x3
0000000000606fb8	mov	x20, x0
0000000000606fbc	ldr	w9, [x8, #0x20]
0000000000606fc0	add	x10, x8, #0x8
0000000000606fc4	cmp	w9, w1
0000000000606fc8	csel	x9, x10, x8, lt
0000000000606fcc	csel	x20, x20, x8, lt
0000000000606fd0	ldr	x8, [x9]
0000000000606fd4	cbnz	x8, 0x606fbc
0000000000606fd8	cmp	x20, x0
0000000000606fdc	b.eq	0x606fec
0000000000606fe0	ldr	w8, [x20, #0x20]
0000000000606fe4	cmp	w8, w1
0000000000606fe8	b.le	0x606ff4
0000000000606fec	mov	w0, #0x0
0000000000606ff0	b	0x607010
0000000000606ff4	add	x1, x20, #0x28
0000000000606ff8	mov	x0, x2
0000000000606ffc	bl	__ZN5ccSetaSERKS_
0000000000607000	add	x1, x20, #0x80
0000000000607004	mov	x0, x19
0000000000607008	bl	__ZN5ccSetaSERKS_
000000000060700c	mov	w0, #0x1
0000000000607010	ldp	x29, x30, [sp, #0x10]
0000000000607014	ldp	x20, x19, [sp], #0x20
0000000000607018	ret
```

### `AbasHitMap::GetBondMap_T_to_Q() const`

- **符号原名**：`__ZNK10AbasHitMap17GetBondMap_T_to_QEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
0000000000606f28	stp	x20, x19, [sp, #-0x20]!
0000000000606f2c	stp	x29, x30, [sp, #0x10]
0000000000606f30	add	x29, sp, #0x10
0000000000606f34	mov	x19, x0
0000000000606f38	ldp	x8, x9, [x19, #0x90]!
0000000000606f3c	cmp	x8, x9
0000000000606f40	b.ne	0x606f90
0000000000606f44	mov	x20, x0
0000000000606f48	ldrsw	x1, [x0, #0x174]
0000000000606f4c	adrp	x2, 866 ; 0x968000
0000000000606f50	add	x2, x2, #0xaa0
0000000000606f54	mov	x0, x19
0000000000606f58	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEmRKi
0000000000606f5c	ldp	x8, x9, [x20, #0x30]
0000000000606f60	cmp	x8, x9
0000000000606f64	b.eq	0x606f90
0000000000606f68	mov	w10, #0x0
0000000000606f6c	ldrsw	x11, [x8]
0000000000606f70	cmn	w11, #0x1
0000000000606f74	b.eq	0x606f80
0000000000606f78	ldr	x12, [x19]
0000000000606f7c	str	w10, [x12, x11, lsl #2]
0000000000606f80	add	x8, x8, #0x4
0000000000606f84	add	w10, w10, #0x1
0000000000606f88	cmp	x8, x9
0000000000606f8c	b.ne	0x606f6c
0000000000606f90	mov	x0, x19
0000000000606f94	ldp	x29, x30, [sp, #0x10]
0000000000606f98	ldp	x20, x19, [sp], #0x20
0000000000606f9c	ret
```

### `AbasHitMap::Uncache()`

- **符号原名**：`__ZN10AbasHitMap7UncacheEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
0000000000606b24	stp	x20, x19, [sp, #-0x20]!
0000000000606b28	stp	x29, x30, [sp, #0x10]
0000000000606b2c	add	x29, sp, #0x10
0000000000606b30	mov	x19, x0
0000000000606b34	ldr	x8, [x0, #0x60]
0000000000606b38	str	x8, [x0, #0x68]
0000000000606b3c	ldr	x8, [x0, #0x90]
0000000000606b40	str	x8, [x0, #0x98]
0000000000606b44	add	x0, x0, #0xc0
0000000000606b48	ldr	w1, [x19, #0x170]
0000000000606b4c	bl	__ZN5ccSet14EmptyAndResizeEi
0000000000606b50	add	x0, x19, #0x118
0000000000606b54	ldr	w1, [x19, #0x174]
0000000000606b58	ldp	x29, x30, [sp, #0x10]
0000000000606b5c	ldp	x20, x19, [sp], #0x20
0000000000606b60	b	__ZN5ccSet14EmptyAndResizeEi
```

### `AbasHitMap::Map::~Map()`

- **符号原名**：`__ZN10AbasHitMap3MapD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
000000000004e064	stp	x20, x19, [sp, #-0x20]!
000000000004e068	stp	x29, x30, [sp, #0x10]
000000000004e06c	add	x29, sp, #0x10
000000000004e070	mov	x19, x0
000000000004e074	add	x0, x0, #0x18
000000000004e078	ldr	x1, [x19, #0x20]
000000000004e07c	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairI5ccSetS3_EEEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000004e080	ldr	x0, [x19]
000000000004e084	cbz	x0, 0x4e090
000000000004e088	str	x0, [x19, #0x8]
000000000004e08c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000004e090	mov	x0, x19
000000000004e094	ldp	x29, x30, [sp, #0x10]
000000000004e098	ldp	x20, x19, [sp], #0x20
000000000004e09c	ret
```

### `AbasHitMap::AddAtomMapping(int, int)`

- **符号原名**：`__ZN10AbasHitMap14AddAtomMappingEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
0000000000606b64	stp	x22, x21, [sp, #-0x30]!
0000000000606b68	stp	x20, x19, [sp, #0x10]
0000000000606b6c	stp	x29, x30, [sp, #0x20]
0000000000606b70	add	x29, sp, #0x20
0000000000606b74	mov	x19, x2
0000000000606b78	mov	x20, x1
0000000000606b7c	mov	x21, x0
0000000000606b80	bl	__ZN10AbasHitMap7UncacheEv
0000000000606b84	ldr	x8, [x21]
0000000000606b88	str	w19, [x8, w20, sxtw #2]
0000000000606b8c	ldp	x29, x30, [sp, #0x20]
0000000000606b90	ldp	x20, x19, [sp, #0x10]
0000000000606b94	ldp	x22, x21, [sp], #0x30
0000000000606b98	ret
```

### `AbasHitMap::AddBondMapping(int, int)`

- **符号原名**：`__ZN10AbasHitMap14AddBondMappingEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
0000000000606b9c	stp	x22, x21, [sp, #-0x30]!
0000000000606ba0	stp	x20, x19, [sp, #0x10]
0000000000606ba4	stp	x29, x30, [sp, #0x20]
0000000000606ba8	add	x29, sp, #0x20
0000000000606bac	mov	x19, x2
0000000000606bb0	mov	x20, x1
0000000000606bb4	mov	x21, x0
0000000000606bb8	bl	__ZN10AbasHitMap7UncacheEv
0000000000606bbc	ldr	x8, [x21, #0x30]
0000000000606bc0	str	w19, [x8, w20, sxtw #2]
0000000000606bc4	ldp	x29, x30, [sp, #0x20]
0000000000606bc8	ldp	x20, x19, [sp, #0x10]
0000000000606bcc	ldp	x22, x21, [sp], #0x30
0000000000606bd0	ret
```

