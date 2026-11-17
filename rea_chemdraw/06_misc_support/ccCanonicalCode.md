# 类反汇编规范：`ccCanonicalCode`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase/CoreChemistry`
- **方法总数**：13

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccCanonicalCode::~ccCanonicalCode()` | 1 | Trivial/Inline |
| `ccCanonicalCode::~ccCanonicalCode()` | 5 | Medium |
| `ccCanonicalCode::ccCanonicalCode(ccCanonicalOrder const&, ccSetArray const*, bool)` | 39 | Complex |
| `ccCanonicalCode::SetStructure(ccCanonicalOrder const&, ccSetArray const*)` | 36 | Complex |
| `ccCanonicalCode::ccCanonicalCode(ccCanonicalOrder const&, ccSetArray const*, bool)` | 1 | Trivial/Inline |
| `ccCanonicalCode::ccCanonicalCode(ccMolecule const&, unsigned int, ccSet const*, ccSet const*, unsigned short, ccSetArray const*, bool)` | 35 | Complex |
| `ccCanonicalCode::SetStructure(ccMolecule const&, ccSet const*, ccSet const*, ccSetArray const*)` | 42 | Complex |
| `ccCanonicalCode::ccCanonicalCode(ccMolecule const&, unsigned int, ccSet const*, ccSet const*, unsigned short, ccSetArray const*, bool)` | 1 | Trivial/Inline |
| `ccCanonicalCode::ccCanonicalCode(ccMoleculeOrReaction const&, unsigned int, unsigned short, bool, std::__1::map<ccMolecule const*, ccSetArray, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, ccSetArray>>> const*)` | 29 | Medium |
| `ccCanonicalCode::SetStructure(ccMoleculeOrReaction const&, std::__1::map<ccMolecule const*, ccSetArray, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, ccSetArray>>> const*)` | 1 | Trivial/Inline |
| `ccCanonicalCode::ccCanonicalCode(ccMoleculeOrReaction const&, unsigned int, unsigned short, bool, std::__1::map<ccMolecule const*, ccSetArray, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, ccSetArray>>> const*)` | 1 | Trivial/Inline |
| `ccCanonicalCode::~ccCanonicalCode()` | 1 | Trivial/Inline |
| `ccCanonicalCode::~ccCanonicalCode()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccCanonicalCode::SetStructure(ccMolecule const&, ccSet const*, ccSet const*, ccSetArray const*)`

- **符号原名**：`__ZN15ccCanonicalCode12SetStructureERK10ccMoleculePK5ccSetS5_PK10ccSetArray`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
00000000004a5660	sub	sp, sp, #0x110
00000000004a5664	stp	x28, x27, [sp, #0xc0]
00000000004a5668	stp	x24, x23, [sp, #0xd0]
00000000004a566c	stp	x22, x21, [sp, #0xe0]
00000000004a5670	stp	x20, x19, [sp, #0xf0]
00000000004a5674	stp	x29, x30, [sp, #0x100]
00000000004a5678	add	x29, sp, #0x100
00000000004a567c	mov	x19, x4
00000000004a5680	mov	x20, x3
00000000004a5684	mov	x21, x2
00000000004a5688	mov	x22, x1
00000000004a568c	mov	x23, x0
00000000004a5690	bl	__ZNK10ccSerCtOut16GetEquivCriteriaEv
00000000004a5694	mov	x24, x0
00000000004a5698	mov	x0, x23
00000000004a569c	bl	__ZNK10ccSerCtOut10GetVersionEv
00000000004a56a0	mov	x5, x0
00000000004a56a4	add	x0, sp, #0x8
00000000004a56a8	mov	x1, x22
00000000004a56ac	mov	x2, x24
00000000004a56b0	mov	x3, x21
00000000004a56b4	mov	x4, x20
00000000004a56b8	mov	w6, #0x1
00000000004a56bc	bl	__ZN16ccCanonicalOrderC1ERK10ccMoleculejPK5ccSetS5_tb
00000000004a56c0	add	x1, sp, #0x8
00000000004a56c4	mov	x0, x23
00000000004a56c8	mov	x2, x19
00000000004a56cc	bl	__ZN15ccCanonicalCode12SetStructureERK16ccCanonicalOrderPK10ccSetArray
00000000004a56d0	add	x0, sp, #0x8
00000000004a56d4	bl	__ZN16ccCanonicalOrderD1Ev
00000000004a56d8	ldp	x29, x30, [sp, #0x100]
00000000004a56dc	ldp	x20, x19, [sp, #0xf0]
00000000004a56e0	ldp	x22, x21, [sp, #0xe0]
00000000004a56e4	ldp	x24, x23, [sp, #0xd0]
00000000004a56e8	ldp	x28, x27, [sp, #0xc0]
00000000004a56ec	add	sp, sp, #0x110
00000000004a56f0	ret
00000000004a56f4	mov	x19, x0
00000000004a56f8	add	x0, sp, #0x8
00000000004a56fc	bl	__ZN16ccCanonicalOrderD1Ev
00000000004a5700	mov	x0, x19
00000000004a5704	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccCanonicalCode::ccCanonicalCode(ccCanonicalOrder const&, ccSetArray const*, bool)`

- **符号原名**：`__ZN15ccCanonicalCodeC2ERK16ccCanonicalOrderPK10ccSetArrayb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：39 行

```asm
00000000004a54a4	stp	x24, x23, [sp, #-0x40]!
00000000004a54a8	stp	x22, x21, [sp, #0x10]
00000000004a54ac	stp	x20, x19, [sp, #0x20]
00000000004a54b0	stp	x29, x30, [sp, #0x30]
00000000004a54b4	add	x29, sp, #0x30
00000000004a54b8	mov	x20, x3
00000000004a54bc	mov	x21, x2
00000000004a54c0	mov	x22, x1
00000000004a54c4	mov	x19, x0
00000000004a54c8	ldr	x0, [x1, #0x80]
00000000004a54cc	bl	__ZNK10ccSymmetry10GetVersionEv
00000000004a54d0	mov	x23, x0
00000000004a54d4	ldr	x0, [x22, #0x80]
00000000004a54d8	bl	__ZNK10ccSymmetry19EquivalenceCriteriaEv
00000000004a54dc	mov	x2, x0
00000000004a54e0	mov	x0, x19
00000000004a54e4	mov	x1, x23
00000000004a54e8	mov	x3, x20
00000000004a54ec	mov	w4, #0x0
00000000004a54f0	mov	w5, #0x1
00000000004a54f4	bl	__ZN10ccSerCtOutC2Etjbbb
00000000004a54f8	adrp	x8, 1317 ; 0x9ca000
00000000004a54fc	add	x8, x8, #0x38
00000000004a5500	add	x8, x8, #0x10
00000000004a5504	str	x8, [x19]
00000000004a5508	mov	x1, x22
00000000004a550c	mov	x2, x21
00000000004a5510	bl	__ZN15ccCanonicalCode12SetStructureERK16ccCanonicalOrderPK10ccSetArray
00000000004a5514	mov	x0, x19
00000000004a5518	ldp	x29, x30, [sp, #0x30]
00000000004a551c	ldp	x20, x19, [sp, #0x20]
00000000004a5520	ldp	x22, x21, [sp, #0x10]
00000000004a5524	ldp	x24, x23, [sp], #0x40
00000000004a5528	ret
00000000004a552c	mov	x20, x0
00000000004a5530	mov	x0, x19
00000000004a5534	bl	__ZN10ccSerCtOutD2Ev
00000000004a5538	mov	x0, x20
00000000004a553c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccCanonicalCode::SetStructure(ccCanonicalOrder const&, ccSetArray const*)`

- **符号原名**：`__ZN15ccCanonicalCode12SetStructureERK16ccCanonicalOrderPK10ccSetArray`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
00000000004a5540	stp	x24, x23, [sp, #-0x40]!
00000000004a5544	stp	x22, x21, [sp, #0x10]
00000000004a5548	stp	x20, x19, [sp, #0x20]
00000000004a554c	stp	x29, x30, [sp, #0x30]
00000000004a5550	add	x29, sp, #0x30
00000000004a5554	ldrb	w8, [x1, #0x78]
00000000004a5558	cbz	w8, 0x4a55bc
00000000004a555c	mov	x19, x2
00000000004a5560	mov	x21, x1
00000000004a5564	mov	x20, x0
00000000004a5568	ldr	x22, [x1, #0x80]
00000000004a556c	mov	x0, x22
00000000004a5570	bl	__ZNK10ccSymmetry12GetStructureEv
00000000004a5574	mov	x23, x0
00000000004a5578	mov	x0, x22
00000000004a557c	bl	__ZNK10ccSymmetry12ReducedAtomsEv
00000000004a5580	mov	x24, x0
00000000004a5584	mov	x0, x22
00000000004a5588	bl	__ZNK10ccSymmetry12ReducedBondsEv
00000000004a558c	mov	x3, x0
00000000004a5590	add	x4, x21, #0x18
00000000004a5594	add	x5, x21, #0x30
00000000004a5598	mov	x0, x20
00000000004a559c	mov	x1, x23
00000000004a55a0	mov	x2, x24
00000000004a55a4	mov	x6, x19
00000000004a55a8	ldp	x29, x30, [sp, #0x30]
00000000004a55ac	ldp	x20, x19, [sp, #0x20]
00000000004a55b0	ldp	x22, x21, [sp, #0x10]
00000000004a55b4	ldp	x24, x23, [sp], #0x40
00000000004a55b8	b	__ZN10ccSerCtOut12SetStructureERK10ccMoleculeRK5ccSetS5_RKNSt3__16vectorIiNS6_9allocatorIiEEEESC_PK10ccSetArray
00000000004a55bc	ldp	x29, x30, [sp, #0x30]
00000000004a55c0	ldp	x20, x19, [sp, #0x20]
00000000004a55c4	ldp	x22, x21, [sp, #0x10]
00000000004a55c8	ldp	x24, x23, [sp], #0x40
00000000004a55cc	ret
```

### `ccCanonicalCode::ccCanonicalCode(ccMolecule const&, unsigned int, ccSet const*, ccSet const*, unsigned short, ccSetArray const*, bool)`

- **符号原名**：`__ZN15ccCanonicalCodeC2ERK10ccMoleculejPK5ccSetS5_tPK10ccSetArrayb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
00000000004a55d4	stp	x24, x23, [sp, #-0x40]!
00000000004a55d8	stp	x22, x21, [sp, #0x10]
00000000004a55dc	stp	x20, x19, [sp, #0x20]
00000000004a55e0	stp	x29, x30, [sp, #0x30]
00000000004a55e4	add	x29, sp, #0x30
00000000004a55e8	mov	x20, x6
00000000004a55ec	mov	x21, x4
00000000004a55f0	mov	x22, x3
00000000004a55f4	mov	x23, x1
00000000004a55f8	mov	x19, x0
00000000004a55fc	mov	x1, x5
00000000004a5600	mov	x3, x7
00000000004a5604	mov	w4, #0x0
00000000004a5608	mov	w5, #0x1
00000000004a560c	bl	__ZN10ccSerCtOutC2Etjbbb
00000000004a5610	adrp	x8, 1317 ; 0x9ca000
00000000004a5614	add	x8, x8, #0x38
00000000004a5618	add	x8, x8, #0x10
00000000004a561c	str	x8, [x0]
00000000004a5620	mov	x1, x23
00000000004a5624	mov	x2, x22
00000000004a5628	mov	x3, x21
00000000004a562c	mov	x4, x20
00000000004a5630	bl	__ZN15ccCanonicalCode12SetStructureERK10ccMoleculePK5ccSetS5_PK10ccSetArray
00000000004a5634	mov	x0, x19
00000000004a5638	ldp	x29, x30, [sp, #0x30]
00000000004a563c	ldp	x20, x19, [sp, #0x20]
00000000004a5640	ldp	x22, x21, [sp, #0x10]
00000000004a5644	ldp	x24, x23, [sp], #0x40
00000000004a5648	ret
00000000004a564c	mov	x20, x0
00000000004a5650	mov	x0, x19
00000000004a5654	bl	__ZN10ccSerCtOutD2Ev
00000000004a5658	mov	x0, x20
00000000004a565c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccCanonicalCode::ccCanonicalCode(ccMoleculeOrReaction const&, unsigned int, unsigned short, bool, std::__1::map<ccMolecule const*, ccSetArray, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, ccSetArray>>> const*)`

- **符号原名**：`__ZN15ccCanonicalCodeC2ERK20ccMoleculeOrReactionjtbPKNSt3__13mapIPK10ccMolecule10ccSetArrayNS3_4lessIS7_EENS3_9allocatorINS3_4pairIKS7_S8_EEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
00000000004a570c	stp	x22, x21, [sp, #-0x30]!
00000000004a5710	stp	x20, x19, [sp, #0x10]
00000000004a5714	stp	x29, x30, [sp, #0x20]
00000000004a5718	add	x29, sp, #0x20
00000000004a571c	mov	x20, x5
00000000004a5720	mov	x21, x1
00000000004a5724	mov	x19, x0
00000000004a5728	mov	x1, x3
00000000004a572c	mov	x3, x4
00000000004a5730	mov	w4, #0x0
00000000004a5734	mov	w5, #0x1
00000000004a5738	bl	__ZN10ccSerCtOutC2Etjbbb
00000000004a573c	adrp	x8, 1317 ; 0x9ca000
00000000004a5740	add	x8, x8, #0x38
00000000004a5744	add	x8, x8, #0x10
00000000004a5748	str	x8, [x0]
00000000004a574c	mov	x1, x21
00000000004a5750	mov	x2, x20
00000000004a5754	bl	__ZN10ccSerCtOut12SetStructureERK20ccMoleculeOrReactionPKNSt3__13mapIPK10ccMolecule10ccSetArrayNS3_4lessIS7_EENS3_9allocatorINS3_4pairIKS7_S8_EEEEEE
00000000004a5758	mov	x0, x19
00000000004a575c	ldp	x29, x30, [sp, #0x20]
00000000004a5760	ldp	x20, x19, [sp, #0x10]
00000000004a5764	ldp	x22, x21, [sp], #0x30
00000000004a5768	ret
00000000004a576c	mov	x20, x0
00000000004a5770	mov	x0, x19
00000000004a5774	bl	__ZN10ccSerCtOutD2Ev
00000000004a5778	mov	x0, x20
00000000004a577c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccCanonicalCode::~ccCanonicalCode()`

- **符号原名**：`__ZN15ccCanonicalCodeD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000000a76b8	stp	x29, x30, [sp, #-0x10]!
00000000000a76bc	mov	x29, sp
00000000000a76c0	bl	0x5735f8 ; symbol stub for: __ZN10ccSerCtOutD2Ev
00000000000a76c4	ldp	x29, x30, [sp], #0x10
00000000000a76c8	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `ccCanonicalCode::~ccCanonicalCode()`

- **符号原名**：`__ZN15ccCanonicalCodeD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000004a5854	stp	x29, x30, [sp, #-0x10]!
00000000004a5858	mov	x29, sp
00000000004a585c	bl	__ZN10ccSerCtOutD2Ev
00000000004a5860	ldp	x29, x30, [sp], #0x10
00000000004a5864	b	0x889280 ; symbol stub for: __ZdlPv
```

