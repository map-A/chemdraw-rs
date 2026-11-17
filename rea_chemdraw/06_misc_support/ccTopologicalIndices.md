# 类反汇编规范：`ccTopologicalIndices`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：45

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccTopologicalIndices::ccTopologicalIndices(ccMolecule const&, unsigned int)` | 27 | Medium |
| `ccTopologicalIndices::ccTopologicalIndices(ccMolecule const&, unsigned int)` | 1 | Trivial/Inline |
| `ccTopologicalIndices::~ccTopologicalIndices()` | 15 | Medium |
| `ccTopologicalIndices::~ccTopologicalIndices()` | 1 | Trivial/Inline |
| `ccTopologicalIndices::~ccTopologicalIndices()` | 5 | Medium |
| `ccTopologicalIndices::GetHydrogenSuppressedMolecule() const` | 3 | Trivial/Inline |
| `ccTopologicalIndices::GetHydrogenSuppressionObject() const` | 3 | Trivial/Inline |
| `ccTopologicalIndices::Formula() const` | 2 | Trivial/Inline |
| `ccTopologicalIndices::Weight() const` | 11 | Medium |
| `ccTopologicalIndices::ExactMass() const` | 11 | Medium |
| `ccTopologicalIndices::AdjacencyMatrix(int, int) const` | 44 | Complex |
| `ccTopologicalIndices::DistanceMatrix() const` | 2 | Trivial/Inline |
| `ccTopologicalIndices::Distance(int, int) const` | 17 | Medium |
| `ccTopologicalIndices::Degree(int) const` | 20 | Medium |
| `ccTopologicalIndices::Valence(int) const` | 21 | Medium |
| `ccTopologicalIndices::NumHydrogens(int) const` | 19 | Medium |
| `ccTopologicalIndices::CyclomaticNumber() const` | 2 | Trivial/Inline |
| `ccTopologicalIndices::ValenceDegree(int) const` | 16 | Medium |
| `ccTopologicalIndices::Eccentricity(int) const` | 16 | Medium |
| `ccTopologicalIndices::Diameter() const` | 10 | Medium |
| `ccTopologicalIndices::Radius() const` | 10 | Medium |
| `ccTopologicalIndices::CentralAtoms() const` | 2 | Trivial/Inline |
| `ccTopologicalIndices::ShapeCoefficient() const` | 2 | Trivial/Inline |
| `ccTopologicalIndices::NumValenceElectrons(int) const` | 19 | Medium |
| `ccTopologicalIndices::ConnectivityIndex(int) const` | 3 | Trivial/Inline |
| `ccTopologicalIndices::ValenceConnectivityIndex(int) const` | 3 | Trivial/Inline |
| `ccTopologicalIndices::SumOfDegrees() const` | 2 | Trivial/Inline |
| `ccTopologicalIndices::SumOfValenceDegrees() const` | 2 | Trivial/Inline |
| `ccTopologicalIndices::TotalConnectivity() const` | 3 | Trivial/Inline |
| `ccTopologicalIndices::TotalValenceConnectivity() const` | 3 | Trivial/Inline |
| `ccTopologicalIndices::ClusterCount(int) const` | 19 | Medium |
| `ccTopologicalIndices::ShapeAttribute(int) const` | 3 | Trivial/Inline |
| `ccTopologicalIndices::AtomSizeParameter(double const*, double) const` | 15 | Medium |
| `ccTopologicalIndices::ShapeAttribute_AtomEncoded(int, double const*, double) const` | 20 | Medium |
| `ccTopologicalIndices::FlexibilityIndex(double const*, double) const` | 15 | Medium |
| `ccTopologicalIndices::WienerIndex() const` | 2 | Trivial/Inline |
| `ccTopologicalIndices::BalabanIndex() const` | 2 | Trivial/Inline |
| `ccTopologicalIndices::MolecularTopologicalIndex() const` | 2 | Trivial/Inline |
| `ccTopologicalIndices::PolarSurfaceArea() const` | 2 | Trivial/Inline |
| `ccTopologicalIndices::NumberOfRotatableBonds() const` | 2 | Trivial/Inline |
| `ccTopologicalIndices::NumberOfTerminalBonds() const` | 2 | Trivial/Inline |
| `ccTopologicalIndices::NumberOfRingBonds() const` | 2 | Trivial/Inline |
| `ccTopologicalIndices::NumberOfChainBonds() const` | 15 | Medium |
| `ccTopologicalIndices::NumberOfLinkingChainBonds() const` | 2 | Trivial/Inline |
| `ccTopologicalIndices::GetAtomMapping() const` | 3 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccTopologicalIndices::AdjacencyMatrix(int, int) const`

- **符号原名**：`__ZNK20ccTopologicalIndices15AdjacencyMatrixEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
000000000001f758	sub	sp, sp, #0x30
000000000001f75c	stp	x20, x19, [sp, #0x10]
000000000001f760	stp	x29, x30, [sp, #0x20]
000000000001f764	add	x29, sp, #0x20
000000000001f768	mov	x19, x0
000000000001f76c	stp	w2, w1, [sp, #0x8]
000000000001f770	ldr	x0, [x0, #0x8]
000000000001f774	add	x1, sp, #0xc
000000000001f778	add	x2, sp, #0x8
000000000001f77c	bl	__ZNK25ccTopologicalIndices_Impl12ConvertAtomsERiS0_
000000000001f780	ldr	x8, [x19, #0x8]
000000000001f784	ldrsw	x10, [sp, #0xc]
000000000001f788	ldr	x8, [x8, #0x120]
000000000001f78c	ldr	x11, [x8, #0x38]
000000000001f790	mov	w8, #0x38
000000000001f794	smull	x8, w10, w8
000000000001f798	ldr	w8, [x11, x8]
000000000001f79c	cmp	w8, #0x1
000000000001f7a0	b.lt	0x1f7c8
000000000001f7a4	ldr	w9, [sp, #0x8]
000000000001f7a8	mov	w12, #0x38
000000000001f7ac	smaddl	x10, w10, w12, x11
000000000001f7b0	ldr	x10, [x10, #0x28]
000000000001f7b4	ldr	w11, [x10]
000000000001f7b8	cmp	w11, w9
000000000001f7bc	b.ne	0x1f7d0
000000000001f7c0	mov	w0, #0x1
000000000001f7c4	b	0x1f7f8
000000000001f7c8	mov	w0, #0x0
000000000001f7cc	b	0x1f7f8
000000000001f7d0	mov	w12, #0x1
000000000001f7d4	mov	x11, x12
000000000001f7d8	cmp	x8, x12
000000000001f7dc	b.eq	0x1f7f0
000000000001f7e0	ldr	w13, [x10, x11, lsl #2]
000000000001f7e4	add	x12, x11, #0x1
000000000001f7e8	cmp	w13, w9
000000000001f7ec	b.ne	0x1f7d4
000000000001f7f0	cmp	x11, x8
000000000001f7f4	cset	w0, lo
000000000001f7f8	ldp	x29, x30, [sp, #0x20]
000000000001f7fc	ldp	x20, x19, [sp, #0x10]
000000000001f800	add	sp, sp, #0x30
000000000001f804	ret
```

### `ccTopologicalIndices::ccTopologicalIndices(ccMolecule const&, unsigned int)`

- **符号原名**：`__ZN20ccTopologicalIndicesC2ERK10ccMoleculej`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
000000000001f568	stp	x22, x21, [sp, #-0x30]!
000000000001f56c	stp	x20, x19, [sp, #0x10]
000000000001f570	stp	x29, x30, [sp, #0x20]
000000000001f574	add	x29, sp, #0x20
000000000001f578	mov	x21, x2
000000000001f57c	mov	x22, x1
000000000001f580	mov	x19, x0
000000000001f584	adrp	x8, 2438 ; 0x9a5000
000000000001f588	add	x8, x8, #0x898
000000000001f58c	str	x8, [x0]
000000000001f590	mov	w0, #0x288
000000000001f594	bl	0x889298 ; symbol stub for: __Znwm
000000000001f598	mov	x20, x0
000000000001f59c	mov	x1, x22
000000000001f5a0	mov	x2, x21
000000000001f5a4	bl	__ZN25ccTopologicalIndices_ImplC2ERK10ccMoleculej
000000000001f5a8	str	x20, [x19, #0x8]
000000000001f5ac	mov	x0, x19
000000000001f5b0	ldp	x29, x30, [sp, #0x20]
000000000001f5b4	ldp	x20, x19, [sp, #0x10]
000000000001f5b8	ldp	x22, x21, [sp], #0x30
000000000001f5bc	ret
000000000001f5c0	mov	x19, x0
000000000001f5c4	mov	x0, x20
000000000001f5c8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000001f5cc	mov	x0, x19
000000000001f5d0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccTopologicalIndices::Valence(int) const`

- **符号原名**：`__ZNK20ccTopologicalIndices7ValenceEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
000000000001fc64	sub	sp, sp, #0x30
000000000001fc68	stp	x20, x19, [sp, #0x10]
000000000001fc6c	stp	x29, x30, [sp, #0x20]
000000000001fc70	add	x29, sp, #0x20
000000000001fc74	mov	x19, x0
000000000001fc78	str	w1, [sp, #0xc]
000000000001fc7c	ldr	x0, [x0, #0x8]
000000000001fc80	add	x1, sp, #0xc
000000000001fc84	bl	__ZNK25ccTopologicalIndices_Impl11ConvertAtomERi
000000000001fc88	ldr	x8, [x19, #0x8]
000000000001fc8c	ldrsw	x9, [sp, #0xc]
000000000001fc90	ldr	x8, [x8, #0x130]
000000000001fc94	ldr	x10, [x8, #0x30]
000000000001fc98	ldr	w10, [x10, x9, lsl #2]
000000000001fc9c	ldr	x8, [x8, #0x60]
000000000001fca0	ldrb	w8, [x8, x9]
000000000001fca4	add	w0, w10, w8, lsr #4
000000000001fca8	ldp	x29, x30, [sp, #0x20]
000000000001fcac	ldp	x20, x19, [sp, #0x10]
000000000001fcb0	add	sp, sp, #0x30
000000000001fcb4	ret
```

### `ccTopologicalIndices::Degree(int) const`

- **符号原名**：`__ZNK20ccTopologicalIndices6DegreeEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
000000000001fb9c	sub	sp, sp, #0x30
000000000001fba0	stp	x20, x19, [sp, #0x10]
000000000001fba4	stp	x29, x30, [sp, #0x20]
000000000001fba8	add	x29, sp, #0x20
000000000001fbac	mov	x19, x0
000000000001fbb0	str	w1, [sp, #0xc]
000000000001fbb4	ldr	x0, [x0, #0x8]
000000000001fbb8	add	x1, sp, #0xc
000000000001fbbc	bl	__ZNK25ccTopologicalIndices_Impl11ConvertAtomERi
000000000001fbc0	ldr	x8, [x19, #0x8]
000000000001fbc4	ldrsw	x9, [sp, #0xc]
000000000001fbc8	ldr	x8, [x8, #0x120]
000000000001fbcc	ldr	x8, [x8, #0x38]
000000000001fbd0	mov	w10, #0x38
000000000001fbd4	smull	x9, w9, w10
000000000001fbd8	ldr	w0, [x8, x9]
000000000001fbdc	ldp	x29, x30, [sp, #0x20]
000000000001fbe0	ldp	x20, x19, [sp, #0x10]
000000000001fbe4	add	sp, sp, #0x30
000000000001fbe8	ret
```

### `ccTopologicalIndices::ShapeAttribute_AtomEncoded(int, double const*, double) const`

- **符号原名**：`__ZNK20ccTopologicalIndices26ShapeAttribute_AtomEncodedEiPKdd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
0000000000020b0c	stp	d9, d8, [sp, #-0x30]!
0000000000020b10	stp	x20, x19, [sp, #0x10]
0000000000020b14	stp	x29, x30, [sp, #0x20]
0000000000020b18	add	x29, sp, #0x20
0000000000020b1c	fmov	d8, d0
0000000000020b20	mov	x19, x1
0000000000020b24	ldr	x20, [x0, #0x8]
0000000000020b28	mov	x0, x20
0000000000020b2c	mov	x1, x2
0000000000020b30	bl	__ZN25ccTopologicalIndices_Impl20ConvertCovalentRadiiEPKd
0000000000020b34	mov	x1, x0
0000000000020b38	mov	x0, x20
0000000000020b3c	fmov	d0, d8
0000000000020b40	bl	__ZNK25ccTopologicalIndices_Impl17AtomSizeParameterEPKdd
0000000000020b44	mov	x0, x20
0000000000020b48	mov	x1, x19
0000000000020b4c	ldp	x29, x30, [sp, #0x20]
0000000000020b50	ldp	x20, x19, [sp, #0x10]
0000000000020b54	ldp	d9, d8, [sp], #0x30
0000000000020b58	b	__ZNK25ccTopologicalIndices_Impl14ShapeAttributeEid
```

### `ccTopologicalIndices::NumHydrogens(int) const`

- **符号原名**：`__ZNK20ccTopologicalIndices12NumHydrogensEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
000000000001fcb8	sub	sp, sp, #0x30
000000000001fcbc	stp	x20, x19, [sp, #0x10]
000000000001fcc0	stp	x29, x30, [sp, #0x20]
000000000001fcc4	add	x29, sp, #0x20
000000000001fcc8	mov	x19, x0
000000000001fccc	str	w1, [sp, #0xc]
000000000001fcd0	ldr	x0, [x0, #0x8]
000000000001fcd4	add	x1, sp, #0xc
000000000001fcd8	bl	__ZNK25ccTopologicalIndices_Impl11ConvertAtomERi
000000000001fcdc	ldr	x8, [x19, #0x8]
000000000001fce0	ldrsw	x9, [sp, #0xc]
000000000001fce4	ldr	x8, [x8, #0x130]
000000000001fce8	ldr	x8, [x8, #0x60]
000000000001fcec	ldrb	w8, [x8, x9]
000000000001fcf0	lsr	w0, w8, #4
000000000001fcf4	ldp	x29, x30, [sp, #0x20]
000000000001fcf8	ldp	x20, x19, [sp, #0x10]
000000000001fcfc	add	sp, sp, #0x30
000000000001fd00	ret
```

### `ccTopologicalIndices::NumValenceElectrons(int) const`

- **符号原名**：`__ZNK20ccTopologicalIndices19NumValenceElectronsEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
00000000000201ec	adrp	x9, 2360 ; 0x958000
00000000000201f0	add	x9, x9, #0x714
00000000000201f4	mov	w8, #0x1
00000000000201f8	ldr	w10, [x9]
00000000000201fc	cmp	w10, w1
0000000000020200	b.gt	0x20214
0000000000020204	add	x8, x8, #0x1
0000000000020208	add	x9, x9, #0x8
000000000002020c	cmp	x8, #0xd
0000000000020210	b.ne	0x201f8
0000000000020214	mov	x9, #-0x100000000
0000000000020218	add	x8, x9, x8, lsl #32
000000000002021c	adrp	x9, 2360 ; 0x958000
0000000000020220	add	x9, x9, #0x70c
0000000000020224	add	x8, x9, x8, asr #29
0000000000020228	ldp	w9, w8, [x8]
000000000002022c	sub	w9, w1, w9
0000000000020230	add	w0, w9, w8
0000000000020234	ret
```

### `ccTopologicalIndices::ClusterCount(int) const`

- **符号原名**：`__ZNK20ccTopologicalIndices12ClusterCountEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
00000000000207a0	stp	x20, x19, [sp, #-0x20]!
00000000000207a4	stp	x29, x30, [sp, #0x10]
00000000000207a8	add	x29, sp, #0x10
00000000000207ac	mov	x19, x1
00000000000207b0	ldr	x20, [x0, #0x8]
00000000000207b4	mov	x0, x20
00000000000207b8	bl	__ZNK25ccTopologicalIndices_Impl12MakeClustersEi
00000000000207bc	ldr	x8, [x20, #0x1d0]
00000000000207c0	mov	w9, #0x18
00000000000207c4	smaddl	x8, w19, w9, x8
00000000000207c8	ldp	x8, x9, [x8, #-0x18]
00000000000207cc	sub	x8, x9, x8
00000000000207d0	lsr	x8, x8, #3
00000000000207d4	mov	w9, #0x8ba3
00000000000207d8	movk	w9, #0xba2e, lsl #16
00000000000207dc	mul	w0, w8, w9
00000000000207e0	ldp	x29, x30, [sp, #0x10]
00000000000207e4	ldp	x20, x19, [sp], #0x20
00000000000207e8	ret
```

### `ccTopologicalIndices::Distance(int, int) const`

- **符号原名**：`__ZNK20ccTopologicalIndices8DistanceEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
000000000001faf0	sub	sp, sp, #0x30
000000000001faf4	stp	x20, x19, [sp, #0x10]
000000000001faf8	stp	x29, x30, [sp, #0x20]
000000000001fafc	add	x29, sp, #0x20
000000000001fb00	mov	x19, x0
000000000001fb04	stp	w2, w1, [sp, #0x8]
000000000001fb08	ldr	x0, [x0, #0x8]
000000000001fb0c	add	x1, sp, #0xc
000000000001fb10	add	x2, sp, #0x8
000000000001fb14	bl	__ZNK25ccTopologicalIndices_Impl12ConvertAtomsERiS0_
000000000001fb18	ldr	x0, [x19, #0x8]
000000000001fb1c	ldp	w2, w1, [sp, #0x8]
000000000001fb20	bl	__ZNK25ccTopologicalIndices_Impl8DistanceEii
000000000001fb24	ldp	x29, x30, [sp, #0x20]
000000000001fb28	ldp	x20, x19, [sp, #0x10]
000000000001fb2c	add	sp, sp, #0x30
000000000001fb30	ret
```

### `ccTopologicalIndices::ValenceDegree(int) const`

- **符号原名**：`__ZNK20ccTopologicalIndices13ValenceDegreeEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
000000000001fe3c	sub	sp, sp, #0x30
000000000001fe40	stp	x20, x19, [sp, #0x10]
000000000001fe44	stp	x29, x30, [sp, #0x20]
000000000001fe48	add	x29, sp, #0x20
000000000001fe4c	mov	x19, x0
000000000001fe50	str	w1, [sp, #0xc]
000000000001fe54	ldr	x0, [x0, #0x8]
000000000001fe58	add	x1, sp, #0xc
000000000001fe5c	bl	__ZNK25ccTopologicalIndices_Impl11ConvertAtomERi
000000000001fe60	ldr	x0, [x19, #0x8]
000000000001fe64	ldr	w1, [sp, #0xc]
000000000001fe68	bl	__ZNK25ccTopologicalIndices_Impl13ValenceDegreeEi
000000000001fe6c	ldp	x29, x30, [sp, #0x20]
000000000001fe70	ldp	x20, x19, [sp, #0x10]
000000000001fe74	add	sp, sp, #0x30
000000000001fe78	ret
```

### `ccTopologicalIndices::Eccentricity(int) const`

- **符号原名**：`__ZNK20ccTopologicalIndices12EccentricityEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
000000000001ff6c	sub	sp, sp, #0x30
000000000001ff70	stp	x20, x19, [sp, #0x10]
000000000001ff74	stp	x29, x30, [sp, #0x20]
000000000001ff78	add	x29, sp, #0x20
000000000001ff7c	mov	x19, x0
000000000001ff80	str	w1, [sp, #0xc]
000000000001ff84	ldr	x0, [x0, #0x8]
000000000001ff88	add	x1, sp, #0xc
000000000001ff8c	bl	__ZNK25ccTopologicalIndices_Impl11ConvertAtomERi
000000000001ff90	ldr	x0, [x19, #0x8]
000000000001ff94	ldr	w1, [sp, #0xc]
000000000001ff98	bl	__ZNK25ccTopologicalIndices_Impl12EccentricityEi
000000000001ff9c	ldp	x29, x30, [sp, #0x20]
000000000001ffa0	ldp	x20, x19, [sp, #0x10]
000000000001ffa4	add	sp, sp, #0x30
000000000001ffa8	ret
```

### `ccTopologicalIndices::~ccTopologicalIndices()`

- **符号原名**：`__ZN20ccTopologicalIndicesD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
000000000001f5dc	stp	x20, x19, [sp, #-0x20]!
000000000001f5e0	stp	x29, x30, [sp, #0x10]
000000000001f5e4	add	x29, sp, #0x10
000000000001f5e8	mov	x19, x0
000000000001f5ec	adrp	x8, 2438 ; 0x9a5000
000000000001f5f0	add	x8, x8, #0x898
000000000001f5f4	str	x8, [x0]
000000000001f5f8	ldr	x0, [x0, #0x8]
000000000001f5fc	cbz	x0, 0x1f608
000000000001f600	bl	__ZN25ccTopologicalIndices_ImplD2Ev
000000000001f604	bl	0x889280 ; symbol stub for: __ZdlPv
000000000001f608	mov	x0, x19
000000000001f60c	ldp	x29, x30, [sp, #0x10]
000000000001f610	ldp	x20, x19, [sp], #0x20
000000000001f614	ret
```

### `ccTopologicalIndices::AtomSizeParameter(double const*, double) const`

- **符号原名**：`__ZNK20ccTopologicalIndices17AtomSizeParameterEPKdd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
00000000000209b4	stp	d9, d8, [sp, #-0x30]!
00000000000209b8	stp	x20, x19, [sp, #0x10]
00000000000209bc	stp	x29, x30, [sp, #0x20]
00000000000209c0	add	x29, sp, #0x20
00000000000209c4	fmov	d8, d0
00000000000209c8	ldr	x19, [x0, #0x8]
00000000000209cc	mov	x0, x19
00000000000209d0	bl	__ZN25ccTopologicalIndices_Impl20ConvertCovalentRadiiEPKd
00000000000209d4	mov	x1, x0
00000000000209d8	mov	x0, x19
00000000000209dc	fmov	d0, d8
00000000000209e0	ldp	x29, x30, [sp, #0x20]
00000000000209e4	ldp	x20, x19, [sp, #0x10]
00000000000209e8	ldp	d9, d8, [sp], #0x30
00000000000209ec	b	__ZNK25ccTopologicalIndices_Impl17AtomSizeParameterEPKdd
```

### `ccTopologicalIndices::FlexibilityIndex(double const*, double) const`

- **符号原名**：`__ZNK20ccTopologicalIndices16FlexibilityIndexEPKdd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
0000000000020b8c	stp	d9, d8, [sp, #-0x30]!
0000000000020b90	stp	x20, x19, [sp, #0x10]
0000000000020b94	stp	x29, x30, [sp, #0x20]
0000000000020b98	add	x29, sp, #0x20
0000000000020b9c	fmov	d8, d0
0000000000020ba0	ldr	x19, [x0, #0x8]
0000000000020ba4	mov	x0, x19
0000000000020ba8	bl	__ZN25ccTopologicalIndices_Impl20ConvertCovalentRadiiEPKd
0000000000020bac	mov	x1, x0
0000000000020bb0	mov	x0, x19
0000000000020bb4	fmov	d0, d8
0000000000020bb8	ldp	x29, x30, [sp, #0x20]
0000000000020bbc	ldp	x20, x19, [sp, #0x10]
0000000000020bc0	ldp	d9, d8, [sp], #0x30
0000000000020bc4	b	__ZNK25ccTopologicalIndices_Impl16FlexibilityIndexEPKdd
```

### `ccTopologicalIndices::NumberOfChainBonds() const`

- **符号原名**：`__ZNK20ccTopologicalIndices18NumberOfChainBondsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
0000000000021d70	stp	x20, x19, [sp, #-0x20]!
0000000000021d74	stp	x29, x30, [sp, #0x10]
0000000000021d78	add	x29, sp, #0x10
0000000000021d7c	ldr	x19, [x0, #0x8]
0000000000021d80	ldr	x0, [x19, #0x118]
0000000000021d84	ldr	x8, [x0]
0000000000021d88	ldr	x8, [x8, #0x138]
0000000000021d8c	blr	x8
0000000000021d90	mov	x20, x0
0000000000021d94	mov	x0, x19
0000000000021d98	bl	__ZNK25ccTopologicalIndices_Impl17NumberOfRingBondsEv
0000000000021d9c	sub	w0, w20, w0
0000000000021da0	ldp	x29, x30, [sp, #0x10]
0000000000021da4	ldp	x20, x19, [sp], #0x20
0000000000021da8	ret
```

### `ccTopologicalIndices::Weight() const`

- **符号原名**：`__ZNK20ccTopologicalIndices6WeightEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
000000000001f6b0	stp	x29, x30, [sp, #-0x10]!
000000000001f6b4	mov	x29, sp
000000000001f6b8	ldr	x8, [x0, #0x8]
000000000001f6bc	ldr	x0, [x8]
000000000001f6c0	mov	w1, #0x1
000000000001f6c4	mov	w2, #0x1
000000000001f6c8	bl	__ZNK20ccMoleculeOrReaction10GetFormulaEbb
000000000001f6cc	bl	__ZNK2cs19csFormulaProperties12GetMolWeightEv
000000000001f6d0	ldr	d0, [x0]
000000000001f6d4	ldp	x29, x30, [sp], #0x10
000000000001f6d8	ret
```

### `ccTopologicalIndices::ExactMass() const`

- **符号原名**：`__ZNK20ccTopologicalIndices9ExactMassEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
000000000001f704	stp	x29, x30, [sp, #-0x10]!
000000000001f708	mov	x29, sp
000000000001f70c	ldr	x8, [x0, #0x8]
000000000001f710	ldr	x0, [x8]
000000000001f714	mov	w1, #0x1
000000000001f718	mov	w2, #0x1
000000000001f71c	bl	__ZNK20ccMoleculeOrReaction10GetFormulaEbb
000000000001f720	bl	__ZNK2cs19csFormulaProperties12GetExactMassEv
000000000001f724	ldr	d0, [x0]
000000000001f728	ldp	x29, x30, [sp], #0x10
000000000001f72c	ret
```

### `ccTopologicalIndices::Diameter() const`

- **符号原名**：`__ZNK20ccTopologicalIndices8DiameterEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
0000000000020088	stp	x20, x19, [sp, #-0x20]!
000000000002008c	stp	x29, x30, [sp, #0x10]
0000000000020090	add	x29, sp, #0x10
0000000000020094	ldr	x19, [x0, #0x8]
0000000000020098	mov	x0, x19
000000000002009c	bl	__ZNK25ccTopologicalIndices_Impl26CalculateDiameterAndRadiusEv
00000000000200a0	ldr	w0, [x19, #0x204]
00000000000200a4	ldp	x29, x30, [sp, #0x10]
00000000000200a8	ldp	x20, x19, [sp], #0x20
00000000000200ac	ret
```

### `ccTopologicalIndices::Radius() const`

- **符号原名**：`__ZNK20ccTopologicalIndices6RadiusEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
00000000000200d4	stp	x20, x19, [sp, #-0x20]!
00000000000200d8	stp	x29, x30, [sp, #0x10]
00000000000200dc	add	x29, sp, #0x10
00000000000200e0	ldr	x19, [x0, #0x8]
00000000000200e4	mov	x0, x19
00000000000200e8	bl	__ZNK25ccTopologicalIndices_Impl26CalculateDiameterAndRadiusEv
00000000000200ec	ldr	w0, [x19, #0x208]
00000000000200f0	ldp	x29, x30, [sp, #0x10]
00000000000200f4	ldp	x20, x19, [sp], #0x20
00000000000200f8	ret
```

### `ccTopologicalIndices::~ccTopologicalIndices()`

- **符号原名**：`__ZN20ccTopologicalIndicesD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000001f620	stp	x29, x30, [sp, #-0x10]!
000000000001f624	mov	x29, sp
000000000001f628	bl	__ZN20ccTopologicalIndicesD2Ev
000000000001f62c	ldp	x29, x30, [sp], #0x10
000000000001f630	b	0x889280 ; symbol stub for: __ZdlPv
```

