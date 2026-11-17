# 类反汇编规范：`ABAS`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：9

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ABAS::FindAllNonOverlappingMatches(ccMoleculeOrReaction const&, std::__1::vector<AbasHitMapPerComponent, std::__1::allocator<AbasHitMapPerComponent>>&)` | 52 | Complex |
| `ABAS::FindAllNonOverlappingMatchesConsideringSymmetry(ccMoleculeOrReaction const&, std::__1::vector<AbasHitMapPerComponent, std::__1::allocator<AbasHitMapPerComponent>>&)` | 52 | Complex |
| `ABAS::FindAllNonOverlappingMatches(ccMolecule const&, std::__1::vector<AbasHitMapPerComponent, std::__1::allocator<AbasHitMapPerComponent>>&, int, ccSet const*, ccSet const*)` | 88 | Complex |
| `ABAS::FindAllNonOverlappingMatchesConsideringSymmetry(ccMolecule const&, std::__1::vector<AbasHitMapPerComponent, std::__1::allocator<AbasHitMapPerComponent>>&, int, ccSet const*, ccSet const*)` | 88 | Complex |
| `ABAS::FindAllMatches(ccMolecule const&, std::__1::vector<AbasHitMapPerComponent, std::__1::allocator<AbasHitMapPerComponent>>&, int, ccSet const*, ccSet const*)` | 87 | Complex |
| `ABAS::ABAS(ccMoleculeOrReaction const&, bool, ccSearchOptions const&, csTimeout_Base*, bool, unsigned short)` | 44 | Complex |
| `ABAS::ABAS(ccMoleculeOrReaction const&, bool, ccSearchOptions const&, csTimeout_Base*, bool, unsigned short)` | 1 | Trivial/Inline |
| `ABAS::~ABAS()` | 1 | Trivial/Inline |
| `ABAS::~ABAS()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ABAS::FindAllNonOverlappingMatches(ccMolecule const&, std::__1::vector<AbasHitMapPerComponent, std::__1::allocator<AbasHitMapPerComponent>>&, int, ccSet const*, ccSet const*)`

- **符号原名**：`__ZN4ABAS28FindAllNonOverlappingMatchesERK10ccMoleculeRNSt3__16vectorI22AbasHitMapPerComponentNS3_9allocatorIS5_EEEEiPK5ccSetSC_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：88 行

```asm
00000000005f8100	sub	sp, sp, #0x1f0
00000000005f8104	stp	x28, x27, [sp, #0x190]
00000000005f8108	stp	x26, x25, [sp, #0x1a0]
00000000005f810c	stp	x24, x23, [sp, #0x1b0]
00000000005f8110	stp	x22, x21, [sp, #0x1c0]
00000000005f8114	stp	x20, x19, [sp, #0x1d0]
00000000005f8118	stp	x29, x30, [sp, #0x1e0]
00000000005f811c	add	x29, sp, #0x1e0
00000000005f8120	mov	x22, x5
00000000005f8124	mov	x23, x4
00000000005f8128	mov	x21, x3
00000000005f812c	mov	x24, x2
00000000005f8130	mov	x19, x1
00000000005f8134	mov	x20, x0
00000000005f8138	ldr	x8, [x1]
00000000005f813c	ldr	x8, [x8, #0x130]
00000000005f8140	mov	x0, x1
00000000005f8144	blr	x8
00000000005f8148	mov	x25, x0
00000000005f814c	ldr	x8, [x19]
00000000005f8150	ldr	x8, [x8, #0x138]
00000000005f8154	mov	x0, x19
00000000005f8158	blr	x8
00000000005f815c	mov	x4, x0
00000000005f8160	add	x26, sp, #0xc8
00000000005f8164	add	x0, sp, #0xc8
00000000005f8168	mov	x1, x20
00000000005f816c	mov	x2, x24
00000000005f8170	mov	x3, x25
00000000005f8174	mov	x5, x21
00000000005f8178	bl	__ZN18NonOverlappingDataC2ER8ABASBaseRNSt3__16vectorI22AbasHitMapPerComponentNS2_9allocatorIS4_EEEEiii
00000000005f817c	stp	x22, x23, [sp, #0xb8]
00000000005f8180	add	x0, sp, #0x8
00000000005f8184	add	x2, sp, #0xc0
00000000005f8188	add	x3, sp, #0xb8
00000000005f818c	mov	x1, x19
00000000005f8190	bl	__ZN22ccDefaultAtomsAndBondsC1ERK10ccMoleculeRPK5ccSetS6_
00000000005f8194	ldr	x1, [sp, #0xc0]
00000000005f8198	add	x22, x26, #0x8
00000000005f819c	mov	x0, x22
00000000005f81a0	bl	__ZN5ccSetaSERKS_
00000000005f81a4	ldr	x1, [sp, #0xb8]
00000000005f81a8	add	x8, sp, #0xc8
00000000005f81ac	add	x23, x8, #0x60
00000000005f81b0	mov	x0, x23
00000000005f81b4	bl	__ZN5ccSetaSERKS_
00000000005f81b8	cbz	w21, 0x5f81dc
00000000005f81bc	ldp	x5, x4, [sp, #0xb8]
00000000005f81c0	ldr	x0, [x20, #0x18]
00000000005f81c4	adrp	x2, -1 ; 0x5f7000
00000000005f81c8	add	x2, x2, #0xf24
00000000005f81cc	add	x3, sp, #0xc8
00000000005f81d0	mov	x1, x19
00000000005f81d4	mov	w6, #0x0
00000000005f81d8	bl	__ZN5ABASI9ssMatchesERK20ccMoleculeOrReactionPFbRK22AbasHitMapPerComponentPvES6_PK5ccSetSB_b
00000000005f81dc	add	x8, sp, #0x8
00000000005f81e0	add	x0, x8, #0x58
00000000005f81e4	bl	__ZN5ccSetD1Ev
00000000005f81e8	add	x0, sp, #0x8
00000000005f81ec	bl	__ZN5ccSetD1Ev
00000000005f81f0	mov	x0, x23
00000000005f81f4	bl	__ZN5ccSetD1Ev
00000000005f81f8	mov	x0, x22
00000000005f81fc	bl	__ZN5ccSetD1Ev
00000000005f8200	ldp	x29, x30, [sp, #0x1e0]
00000000005f8204	ldp	x20, x19, [sp, #0x1d0]
00000000005f8208	ldp	x22, x21, [sp, #0x1c0]
00000000005f820c	ldp	x24, x23, [sp, #0x1b0]
00000000005f8210	ldp	x26, x25, [sp, #0x1a0]
00000000005f8214	ldp	x28, x27, [sp, #0x190]
00000000005f8218	add	sp, sp, #0x1f0
00000000005f821c	ret
00000000005f8220	b	0x5f822c
00000000005f8224	mov	x19, x0
00000000005f8228	b	0x5f8244
00000000005f822c	mov	x19, x0
00000000005f8230	add	x8, sp, #0x8
00000000005f8234	add	x0, x8, #0x58
00000000005f8238	bl	__ZN5ccSetD1Ev
00000000005f823c	add	x0, sp, #0x8
00000000005f8240	bl	__ZN5ccSetD1Ev
00000000005f8244	add	x20, sp, #0xc8
00000000005f8248	add	x0, x20, #0x60
00000000005f824c	bl	__ZN5ccSetD1Ev
00000000005f8250	add	x0, x20, #0x8
00000000005f8254	bl	__ZN5ccSetD1Ev
00000000005f8258	mov	x0, x19
00000000005f825c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ABAS::FindAllNonOverlappingMatchesConsideringSymmetry(ccMolecule const&, std::__1::vector<AbasHitMapPerComponent, std::__1::allocator<AbasHitMapPerComponent>>&, int, ccSet const*, ccSet const*)`

- **符号原名**：`__ZN4ABAS47FindAllNonOverlappingMatchesConsideringSymmetryERK10ccMoleculeRNSt3__16vectorI22AbasHitMapPerComponentNS3_9allocatorIS5_EEEEiPK5ccSetSC_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：88 行

```asm
00000000005f8260	sub	sp, sp, #0x1f0
00000000005f8264	stp	x28, x27, [sp, #0x190]
00000000005f8268	stp	x26, x25, [sp, #0x1a0]
00000000005f826c	stp	x24, x23, [sp, #0x1b0]
00000000005f8270	stp	x22, x21, [sp, #0x1c0]
00000000005f8274	stp	x20, x19, [sp, #0x1d0]
00000000005f8278	stp	x29, x30, [sp, #0x1e0]
00000000005f827c	add	x29, sp, #0x1e0
00000000005f8280	mov	x22, x5
00000000005f8284	mov	x23, x4
00000000005f8288	mov	x21, x3
00000000005f828c	mov	x24, x2
00000000005f8290	mov	x19, x1
00000000005f8294	mov	x20, x0
00000000005f8298	ldr	x8, [x1]
00000000005f829c	ldr	x8, [x8, #0x130]
00000000005f82a0	mov	x0, x1
00000000005f82a4	blr	x8
00000000005f82a8	mov	x25, x0
00000000005f82ac	ldr	x8, [x19]
00000000005f82b0	ldr	x8, [x8, #0x138]
00000000005f82b4	mov	x0, x19
00000000005f82b8	blr	x8
00000000005f82bc	mov	x4, x0
00000000005f82c0	add	x26, sp, #0xc8
00000000005f82c4	add	x0, sp, #0xc8
00000000005f82c8	mov	x1, x20
00000000005f82cc	mov	x2, x24
00000000005f82d0	mov	x3, x25
00000000005f82d4	mov	x5, x21
00000000005f82d8	bl	__ZN18NonOverlappingDataC2ER8ABASBaseRNSt3__16vectorI22AbasHitMapPerComponentNS2_9allocatorIS4_EEEEiii
00000000005f82dc	stp	x22, x23, [sp, #0xb8]
00000000005f82e0	add	x0, sp, #0x8
00000000005f82e4	add	x2, sp, #0xc0
00000000005f82e8	add	x3, sp, #0xb8
00000000005f82ec	mov	x1, x19
00000000005f82f0	bl	__ZN22ccDefaultAtomsAndBondsC1ERK10ccMoleculeRPK5ccSetS6_
00000000005f82f4	ldr	x1, [sp, #0xc0]
00000000005f82f8	add	x22, x26, #0x8
00000000005f82fc	mov	x0, x22
00000000005f8300	bl	__ZN5ccSetaSERKS_
00000000005f8304	ldr	x1, [sp, #0xb8]
00000000005f8308	add	x8, sp, #0xc8
00000000005f830c	add	x23, x8, #0x60
00000000005f8310	mov	x0, x23
00000000005f8314	bl	__ZN5ccSetaSERKS_
00000000005f8318	cbz	w21, 0x5f833c
00000000005f831c	ldp	x5, x4, [sp, #0xb8]
00000000005f8320	ldr	x0, [x20, #0x18]
00000000005f8324	adrp	x2, -1 ; 0x5f7000
00000000005f8328	add	x2, x2, #0xf24
00000000005f832c	add	x3, sp, #0xc8
00000000005f8330	mov	x1, x19
00000000005f8334	mov	w6, #0x1
00000000005f8338	bl	__ZN5ABASI9ssMatchesERK20ccMoleculeOrReactionPFbRK22AbasHitMapPerComponentPvES6_PK5ccSetSB_b
00000000005f833c	add	x8, sp, #0x8
00000000005f8340	add	x0, x8, #0x58
00000000005f8344	bl	__ZN5ccSetD1Ev
00000000005f8348	add	x0, sp, #0x8
00000000005f834c	bl	__ZN5ccSetD1Ev
00000000005f8350	mov	x0, x23
00000000005f8354	bl	__ZN5ccSetD1Ev
00000000005f8358	mov	x0, x22
00000000005f835c	bl	__ZN5ccSetD1Ev
00000000005f8360	ldp	x29, x30, [sp, #0x1e0]
00000000005f8364	ldp	x20, x19, [sp, #0x1d0]
00000000005f8368	ldp	x22, x21, [sp, #0x1c0]
00000000005f836c	ldp	x24, x23, [sp, #0x1b0]
00000000005f8370	ldp	x26, x25, [sp, #0x1a0]
00000000005f8374	ldp	x28, x27, [sp, #0x190]
00000000005f8378	add	sp, sp, #0x1f0
00000000005f837c	ret
00000000005f8380	b	0x5f838c
00000000005f8384	mov	x19, x0
00000000005f8388	b	0x5f83a4
00000000005f838c	mov	x19, x0
00000000005f8390	add	x8, sp, #0x8
00000000005f8394	add	x0, x8, #0x58
00000000005f8398	bl	__ZN5ccSetD1Ev
00000000005f839c	add	x0, sp, #0x8
00000000005f83a0	bl	__ZN5ccSetD1Ev
00000000005f83a4	add	x20, sp, #0xc8
00000000005f83a8	add	x0, x20, #0x60
00000000005f83ac	bl	__ZN5ccSetD1Ev
00000000005f83b0	add	x0, x20, #0x8
00000000005f83b4	bl	__ZN5ccSetD1Ev
00000000005f83b8	mov	x0, x19
00000000005f83bc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ABAS::FindAllMatches(ccMolecule const&, std::__1::vector<AbasHitMapPerComponent, std::__1::allocator<AbasHitMapPerComponent>>&, int, ccSet const*, ccSet const*)`

- **符号原名**：`__ZN4ABAS14FindAllMatchesERK10ccMoleculeRNSt3__16vectorI22AbasHitMapPerComponentNS3_9allocatorIS5_EEEEiPK5ccSetSC_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：87 行

```asm
00000000005f83c0	sub	sp, sp, #0x1f0
00000000005f83c4	stp	x28, x27, [sp, #0x190]
00000000005f83c8	stp	x26, x25, [sp, #0x1a0]
00000000005f83cc	stp	x24, x23, [sp, #0x1b0]
00000000005f83d0	stp	x22, x21, [sp, #0x1c0]
00000000005f83d4	stp	x20, x19, [sp, #0x1d0]
00000000005f83d8	stp	x29, x30, [sp, #0x1e0]
00000000005f83dc	add	x29, sp, #0x1e0
00000000005f83e0	mov	x22, x5
00000000005f83e4	mov	x23, x4
00000000005f83e8	mov	x21, x3
00000000005f83ec	mov	x24, x2
00000000005f83f0	mov	x19, x1
00000000005f83f4	mov	x20, x0
00000000005f83f8	ldr	x8, [x1]
00000000005f83fc	ldr	x8, [x8, #0x130]
00000000005f8400	mov	x0, x1
00000000005f8404	blr	x8
00000000005f8408	mov	x25, x0
00000000005f840c	ldr	x8, [x19]
00000000005f8410	ldr	x8, [x8, #0x138]
00000000005f8414	mov	x0, x19
00000000005f8418	blr	x8
00000000005f841c	mov	x4, x0
00000000005f8420	add	x26, sp, #0xc8
00000000005f8424	add	x0, sp, #0xc8
00000000005f8428	mov	x1, x20
00000000005f842c	mov	x2, x24
00000000005f8430	mov	x3, x25
00000000005f8434	mov	x5, x21
00000000005f8438	bl	__ZN18NonOverlappingDataC2ER8ABASBaseRNSt3__16vectorI22AbasHitMapPerComponentNS2_9allocatorIS4_EEEEiii
00000000005f843c	stp	x22, x23, [sp, #0xb8]
00000000005f8440	add	x0, sp, #0x8
00000000005f8444	add	x2, sp, #0xc0
00000000005f8448	add	x3, sp, #0xb8
00000000005f844c	mov	x1, x19
00000000005f8450	bl	__ZN22ccDefaultAtomsAndBondsC1ERK10ccMoleculeRPK5ccSetS6_
00000000005f8454	ldr	x1, [sp, #0xc0]
00000000005f8458	add	x22, x26, #0x8
00000000005f845c	mov	x0, x22
00000000005f8460	bl	__ZN5ccSetaSERKS_
00000000005f8464	ldr	x1, [sp, #0xb8]
00000000005f8468	add	x8, sp, #0xc8
00000000005f846c	add	x23, x8, #0x60
00000000005f8470	mov	x0, x23
00000000005f8474	bl	__ZN5ccSetaSERKS_
00000000005f8478	cbz	w21, 0x5f849c
00000000005f847c	ldp	x5, x4, [sp, #0xb8]
00000000005f8480	ldr	x0, [x20, #0x18]
00000000005f8484	adrp	x2, 0 ; 0x5f8000
00000000005f8488	add	x2, x2, #0x51c
00000000005f848c	add	x3, sp, #0xc8
00000000005f8490	mov	x1, x19
00000000005f8494	mov	w6, #0x0
00000000005f8498	bl	__ZN5ABASI9ssMatchesERK20ccMoleculeOrReactionPFbRK22AbasHitMapPerComponentPvES6_PK5ccSetSB_b
00000000005f849c	add	x8, sp, #0x8
00000000005f84a0	add	x0, x8, #0x58
00000000005f84a4	bl	__ZN5ccSetD1Ev
00000000005f84a8	add	x0, sp, #0x8
00000000005f84ac	bl	__ZN5ccSetD1Ev
00000000005f84b0	mov	x0, x23
00000000005f84b4	bl	__ZN5ccSetD1Ev
00000000005f84b8	mov	x0, x22
00000000005f84bc	bl	__ZN5ccSetD1Ev
00000000005f84c0	ldp	x29, x30, [sp, #0x1e0]
00000000005f84c4	ldp	x20, x19, [sp, #0x1d0]
00000000005f84c8	ldp	x22, x21, [sp, #0x1c0]
00000000005f84cc	ldp	x24, x23, [sp, #0x1b0]
00000000005f84d0	ldp	x26, x25, [sp, #0x1a0]
00000000005f84d4	ldp	x28, x27, [sp, #0x190]
00000000005f84d8	add	sp, sp, #0x1f0
00000000005f84dc	ret
00000000005f84e0	mov	x19, x0
00000000005f84e4	b	0x5f8500
00000000005f84e8	mov	x19, x0
00000000005f84ec	add	x8, sp, #0x8
00000000005f84f0	add	x0, x8, #0x58
00000000005f84f4	bl	__ZN5ccSetD1Ev
00000000005f84f8	add	x0, sp, #0x8
00000000005f84fc	bl	__ZN5ccSetD1Ev
00000000005f8500	add	x20, sp, #0xc8
00000000005f8504	add	x0, x20, #0x60
00000000005f8508	bl	__ZN5ccSetD1Ev
00000000005f850c	add	x0, x20, #0x8
00000000005f8510	bl	__ZN5ccSetD1Ev
00000000005f8514	mov	x0, x19
00000000005f8518	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ABAS::FindAllNonOverlappingMatches(ccMoleculeOrReaction const&, std::__1::vector<AbasHitMapPerComponent, std::__1::allocator<AbasHitMapPerComponent>>&)`

- **符号原名**：`__ZN4ABAS28FindAllNonOverlappingMatchesERK20ccMoleculeOrReactionRNSt3__16vectorI22AbasHitMapPerComponentNS3_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：52 行

```asm
00000000005f7e4c	sub	sp, sp, #0x110
00000000005f7e50	stp	x24, x23, [sp, #0xd0]
00000000005f7e54	stp	x22, x21, [sp, #0xe0]
00000000005f7e58	stp	x20, x19, [sp, #0xf0]
00000000005f7e5c	stp	x29, x30, [sp, #0x100]
00000000005f7e60	add	x29, sp, #0x100
00000000005f7e64	mov	x19, x2
00000000005f7e68	mov	x20, x1
00000000005f7e6c	mov	x21, x0
00000000005f7e70	ldr	x8, [x1]
00000000005f7e74	ldr	x8, [x8, #0x130]
00000000005f7e78	mov	x0, x1
00000000005f7e7c	blr	x8
00000000005f7e80	mov	x22, x0
00000000005f7e84	ldr	x8, [x20]
00000000005f7e88	ldr	x8, [x8, #0x138]
00000000005f7e8c	mov	x0, x20
00000000005f7e90	blr	x8
00000000005f7e94	mov	x4, x0
00000000005f7e98	add	x23, sp, #0x8
00000000005f7e9c	add	x0, sp, #0x8
00000000005f7ea0	mov	x1, x21
00000000005f7ea4	mov	x2, x19
00000000005f7ea8	mov	x3, x22
00000000005f7eac	mov	w5, #-0x1
00000000005f7eb0	bl	__ZN18NonOverlappingDataC2ER8ABASBaseRNSt3__16vectorI22AbasHitMapPerComponentNS2_9allocatorIS4_EEEEiii
00000000005f7eb4	ldr	x0, [x21, #0x18]
00000000005f7eb8	adrp	x2, 0 ; 0x5f7000
00000000005f7ebc	add	x2, x2, #0xf24
00000000005f7ec0	add	x3, sp, #0x8
00000000005f7ec4	mov	x1, x20
00000000005f7ec8	mov	x4, #0x0
00000000005f7ecc	mov	x5, #0x0
00000000005f7ed0	mov	w6, #0x0
00000000005f7ed4	bl	__ZN5ABASI9ssMatchesERK20ccMoleculeOrReactionPFbRK22AbasHitMapPerComponentPvES6_PK5ccSetSB_b
00000000005f7ed8	add	x0, x23, #0x60
00000000005f7edc	bl	__ZN5ccSetD1Ev
00000000005f7ee0	add	x0, x23, #0x8
00000000005f7ee4	bl	__ZN5ccSetD1Ev
00000000005f7ee8	ldp	x29, x30, [sp, #0x100]
00000000005f7eec	ldp	x20, x19, [sp, #0xf0]
00000000005f7ef0	ldp	x22, x21, [sp, #0xe0]
00000000005f7ef4	ldp	x24, x23, [sp, #0xd0]
00000000005f7ef8	add	sp, sp, #0x110
00000000005f7efc	ret
00000000005f7f00	mov	x19, x0
00000000005f7f04	add	x0, x23, #0x60
00000000005f7f08	bl	__ZN5ccSetD1Ev
00000000005f7f0c	add	x0, x23, #0x8
00000000005f7f10	bl	__ZN5ccSetD1Ev
00000000005f7f14	mov	x0, x19
00000000005f7f18	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ABAS::FindAllNonOverlappingMatchesConsideringSymmetry(ccMoleculeOrReaction const&, std::__1::vector<AbasHitMapPerComponent, std::__1::allocator<AbasHitMapPerComponent>>&)`

- **符号原名**：`__ZN4ABAS47FindAllNonOverlappingMatchesConsideringSymmetryERK20ccMoleculeOrReactionRNSt3__16vectorI22AbasHitMapPerComponentNS3_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：52 行

```asm
00000000005f8030	sub	sp, sp, #0x110
00000000005f8034	stp	x24, x23, [sp, #0xd0]
00000000005f8038	stp	x22, x21, [sp, #0xe0]
00000000005f803c	stp	x20, x19, [sp, #0xf0]
00000000005f8040	stp	x29, x30, [sp, #0x100]
00000000005f8044	add	x29, sp, #0x100
00000000005f8048	mov	x19, x2
00000000005f804c	mov	x20, x1
00000000005f8050	mov	x21, x0
00000000005f8054	ldr	x8, [x1]
00000000005f8058	ldr	x8, [x8, #0x130]
00000000005f805c	mov	x0, x1
00000000005f8060	blr	x8
00000000005f8064	mov	x22, x0
00000000005f8068	ldr	x8, [x20]
00000000005f806c	ldr	x8, [x8, #0x138]
00000000005f8070	mov	x0, x20
00000000005f8074	blr	x8
00000000005f8078	mov	x4, x0
00000000005f807c	add	x23, sp, #0x8
00000000005f8080	add	x0, sp, #0x8
00000000005f8084	mov	x1, x21
00000000005f8088	mov	x2, x19
00000000005f808c	mov	x3, x22
00000000005f8090	mov	w5, #-0x1
00000000005f8094	bl	__ZN18NonOverlappingDataC2ER8ABASBaseRNSt3__16vectorI22AbasHitMapPerComponentNS2_9allocatorIS4_EEEEiii
00000000005f8098	ldr	x0, [x21, #0x18]
00000000005f809c	adrp	x2, -1 ; 0x5f7000
00000000005f80a0	add	x2, x2, #0xf24
00000000005f80a4	add	x3, sp, #0x8
00000000005f80a8	mov	x1, x20
00000000005f80ac	mov	x4, #0x0
00000000005f80b0	mov	x5, #0x0
00000000005f80b4	mov	w6, #0x1
00000000005f80b8	bl	__ZN5ABASI9ssMatchesERK20ccMoleculeOrReactionPFbRK22AbasHitMapPerComponentPvES6_PK5ccSetSB_b
00000000005f80bc	add	x0, x23, #0x60
00000000005f80c0	bl	__ZN5ccSetD1Ev
00000000005f80c4	add	x0, x23, #0x8
00000000005f80c8	bl	__ZN5ccSetD1Ev
00000000005f80cc	ldp	x29, x30, [sp, #0x100]
00000000005f80d0	ldp	x20, x19, [sp, #0xf0]
00000000005f80d4	ldp	x22, x21, [sp, #0xe0]
00000000005f80d8	ldp	x24, x23, [sp, #0xd0]
00000000005f80dc	add	sp, sp, #0x110
00000000005f80e0	ret
00000000005f80e4	mov	x19, x0
00000000005f80e8	add	x0, x23, #0x60
00000000005f80ec	bl	__ZN5ccSetD1Ev
00000000005f80f0	add	x0, x23, #0x8
00000000005f80f4	bl	__ZN5ccSetD1Ev
00000000005f80f8	mov	x0, x19
00000000005f80fc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ABAS::ABAS(ccMoleculeOrReaction const&, bool, ccSearchOptions const&, csTimeout_Base*, bool, unsigned short)`

- **符号原名**：`__ZN4ABASC2ERK20ccMoleculeOrReactionbRK15ccSearchOptionsP14csTimeout_Basebt`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
00000000006074b4	stp	x26, x25, [sp, #-0x50]!
00000000006074b8	stp	x24, x23, [sp, #0x10]
00000000006074bc	stp	x22, x21, [sp, #0x20]
00000000006074c0	stp	x20, x19, [sp, #0x30]
00000000006074c4	stp	x29, x30, [sp, #0x40]
00000000006074c8	add	x29, sp, #0x40
00000000006074cc	mov	x21, x6
00000000006074d0	mov	x20, x5
00000000006074d4	mov	x22, x4
00000000006074d8	mov	x23, x3
00000000006074dc	mov	x24, x2
00000000006074e0	mov	x25, x1
00000000006074e4	mov	x19, x0
00000000006074e8	mov	w0, #0x180
00000000006074ec	bl	0x889298 ; symbol stub for: __Znwm
00000000006074f0	mov	x26, x0
00000000006074f4	bl	__ZN13Target_CommonC2Ev
00000000006074f8	adrp	x8, 966 ; 0x9cd000
00000000006074fc	add	x8, x8, #0xe60
0000000000607500	str	x8, [x26]
0000000000607504	mov	x0, x19
0000000000607508	mov	x1, x25
000000000060750c	mov	x2, x24
0000000000607510	mov	x3, x23
0000000000607514	mov	x4, x26
0000000000607518	mov	x5, x21
000000000060751c	mov	x6, x22
0000000000607520	mov	x7, x20
0000000000607524	bl	__ZN8ABASBaseC2ERK20ccMoleculeOrReactionbRK15ccSearchOptionsP13Target_CommontP14csTimeout_Baseb
0000000000607528	adrp	x8, 966 ; 0x9cd000
000000000060752c	add	x8, x8, #0xb58
0000000000607530	add	x8, x8, #0x10
0000000000607534	str	x8, [x19]
0000000000607538	ldp	x29, x30, [sp, #0x40]
000000000060753c	ldp	x20, x19, [sp, #0x30]
0000000000607540	ldp	x22, x21, [sp, #0x20]
0000000000607544	ldp	x24, x23, [sp, #0x10]
0000000000607548	ldp	x26, x25, [sp], #0x50
000000000060754c	ret
0000000000607550	mov	x19, x0
0000000000607554	mov	x0, x26
0000000000607558	bl	0x889280 ; symbol stub for: __ZdlPv
000000000060755c	mov	x0, x19
0000000000607560	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ABAS::~ABAS()`

- **符号原名**：`__ZN4ABASD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000608c90	stp	x29, x30, [sp, #-0x10]!
0000000000608c94	mov	x29, sp
0000000000608c98	bl	__ZN8ABASBaseD2Ev
0000000000608c9c	ldp	x29, x30, [sp], #0x10
0000000000608ca0	b	0x889280 ; symbol stub for: __ZdlPv
```

