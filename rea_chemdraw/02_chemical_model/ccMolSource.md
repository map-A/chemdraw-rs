# 类反汇编规范：`ccMolSource`

- **所属子系统**：`02_chemical_model`
- **二进制来源**：`CoreChemistry`
- **方法总数**：74

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccMolSource::~ccMolSource()` | 17 | Medium |
| `ccMolSource::DeallocateLastMol()` | 33 | Complex |
| `ccMolSource::~ccMolSource()` | 1 | Trivial/Inline |
| `ccMolSource::~ccMolSource()` | 5 | Medium |
| `ccMolSource::ConstructSpecialAtomSetsIfNecessary() const` | 29 | Medium |
| `ccMolSource::UseMol(ccMoleculeOrReaction const&, bool, ccSearchOptions const&, bool, unsigned short)` | 1050 | Complex |
| `ccMolSource::AreAtomsFeatureless(std::__1::vector<int, std::__1::allocator<int>>&) const` | 48 | Complex |
| `ccMolSource::GetComponentOfAtom(int) const` | 27 | Medium |
| `ccMolSource::GetAtomsInAtomsComponent(int) const` | 19 | Medium |
| `ccMolSource::ccMolSource()` | 24 | Medium |
| `ccMolSource::HasChiralFlag() const` | 4 | Trivial/Inline |
| `ccMolSource::FindBond(int, int) const` | 2 | Trivial/Inline |
| `ccMolSource::AIsInRing(int) const` | 12 | Medium |
| `ccMolSource::BIsInRing(int) const` | 12 | Medium |
| `ccMolSource::BIsAromatic(int) const` | 2 | Trivial/Inline |
| `ccMolSource::GetCyclicallyAlternatingBonds() const` | 3 | Trivial/Inline |
| `ccMolSource::HasAStereo() const` | 9 | Medium |
| `ccMolSource::HasBStereo() const` | 9 | Medium |
| `ccMolSource::GetAtm1(int) const` | 9 | Medium |
| `ccMolSource::GetAtm2(int) const` | 9 | Medium |
| `ccMolSource::GetMappedAtom(int) const` | 2 | Trivial/Inline |
| `ccMolSource::Alpha_AA(int) const` | 3 | Trivial/Inline |
| `ccMolSource::Alpha_AB(int) const` | 3 | Trivial/Inline |
| `ccMolSource::JoiningBonds(ccSet const&) const` | 2 | Trivial/Inline |
| `ccMolSource::Path_AA(int, ccSet const&) const` | 20 | Medium |
| `ccMolSource::Path_BB(int, ccSet const&) const` | 20 | Medium |
| `ccMolSource::AType(int) const` | 9 | Medium |
| `ccMolSource::ACharge(int) const` | 9 | Medium |
| `ccMolSource::Natch(int) const` | 17 | Medium |
| `ccMolSource::Aatch(int, int) const` | 19 | Medium |
| `ccMolSource::BType(int) const` | 9 | Medium |
| `ccMolSource::GetRadical(int) const` | 9 | Medium |
| `ccMolSource::Isotope(int) const` | 9 | Medium |
| `ccMolSource::GetIsotopicAbundance(int) const` | 9 | Medium |
| `ccMolSource::GetAtomsStereo_ST(int) const` | 18 | Medium |
| `ccMolSource::GetBondsStereo_ST(int) const` | 18 | Medium |
| `ccMolSource::GetBondsStereo_GS(int) const` | 18 | Medium |
| `ccMolSource::GetBGStereo(int) const` | 9 | Medium |
| `ccMolSource::GetEnhancedStereoType(int) const` | 9 | Medium |
| `ccMolSource::GetEnhancedStereoGroupNum(int) const` | 9 | Medium |
| `ccMolSource::GetValence(int) const` | 14 | Medium |
| `ccMolSource::GetLabel(int) const` | 8 | Medium |
| `ccMolSource::GetAtomsFlexTypes(int) const` | 9 | Medium |
| `ccMolSource::GetBondsFlexTypes(int) const` | 9 | Medium |
| `ccMolSource::GetCoordinates(int) const` | 9 | Medium |
| `ccMolSource::IsSimpleHydrogen(int) const` | 8 | Medium |
| `ccMolSource::GetAtomsObjectType(int) const` | 10 | Medium |
| `ccMolSource::IsVariableAtom(int) const` | 8 | Medium |
| `ccMolSource::AtomsWithMultipleBonds() const` | 7 | Medium |
| `ccMolSource::LinkNodeRepeatCount(int) const` | 9 | Medium |
| `ccMolSource::GetRingBondCount(int) const` | 9 | Medium |
| `ccMolSource::GetSubCountRange(int) const` | 9 | Medium |
| `ccMolSource::GetHCountRange(int) const` | 9 | Medium |
| `ccMolSource::GetUnsaturation(int) const` | 22 | Medium |
| `ccMolSource::GetBondTopology(int) const` | 22 | Medium |
| `ccMolSource::Get3dConstraints() const` | 3 | Trivial/Inline |
| `ccMolSource::GetTautomericRegions() const` | 7 | Medium |
| `ccMolSource::GetMoleculeProperties() const` | 3 | Trivial/Inline |
| `ccMolSource::GetSymmetricallyRedundantAtoms() const` | 9 | Medium |
| `ccMolSource::IsRxn() const` | 2 | Trivial/Inline |
| `ccMolSource::NumFrags() const` | 7 | Medium |
| `ccMolSource::HasStoichiometry() const` | 2 | Trivial/Inline |
| `ccMolSource::GetStoichiometryOfAtom(int) const` | 10 | Medium |
| `ccMolSource::ProduceMoleculeOrReaction() const` | 2 | Trivial/Inline |
| `ccMolSource::GetTargetVersion() const` | 2 | Trivial/Inline |
| `ccMolSource::TotalNumHydrogens(int) const` | 6 | Medium |
| `ccMolSource::NumImplicitHydrogens(int) const` | 5 | Medium |
| `ccMolSource::SuppressStereoScreens() const` | 2 | Trivial/Inline |
| `ccMolSource::IsAromatic(int) const` | 10 | Medium |
| `ccMolSource::IsPolymerBead(int) const` | 46 | Complex |
| `ccMolSource::IsEWG(int) const` | 12 | Medium |
| `ccMolSource::IsEDG(int) const` | 12 | Medium |
| `ccMolSource::IsAlkyl(int, int) const` | 26 | Medium |
| `ccMolSource::IsAliphatic(int, int) const` | 26 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccMolSource::UseMol(ccMoleculeOrReaction const&, bool, ccSearchOptions const&, bool, unsigned short)`

- **符号原名**：`__ZN11ccMolSource6UseMolERK20ccMoleculeOrReactionbRK15ccSearchOptionsbt`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1050 行

```asm
00000000005f0610	stp	x28, x27, [sp, #-0x60]!
00000000005f0614	stp	x26, x25, [sp, #0x10]
00000000005f0618	stp	x24, x23, [sp, #0x20]
00000000005f061c	stp	x22, x21, [sp, #0x30]
00000000005f0620	stp	x20, x19, [sp, #0x40]
00000000005f0624	stp	x29, x30, [sp, #0x50]
00000000005f0628	add	x29, sp, #0x50
00000000005f062c	sub	sp, sp, #0x1f0
00000000005f0630	str	w5, [sp, #0x34]
00000000005f0634	mov	x26, x4
00000000005f0638	mov	x28, x3
00000000005f063c	mov	x22, x2
00000000005f0640	mov	x27, x1
00000000005f0644	mov	x21, x0
00000000005f0648	bl	__ZN11ccMolSource17DeallocateLastMolEv
00000000005f064c	adrp	x23, 978 ; 0x9c2000
00000000005f0650	add	x23, x23, #0x98
00000000005f0654	adrp	x2, 980 ; 0x9c4000
00000000005f0658	add	x2, x2, #0x78
00000000005f065c	mov	x0, x27
00000000005f0660	mov	x1, x23
00000000005f0664	mov	x3, #0x0
00000000005f0668	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000005f066c	mov	x19, x0
00000000005f0670	adrp	x2, 997 ; 0x9d5000
00000000005f0674	add	x2, x2, #0xc68
00000000005f0678	mov	x0, x27
00000000005f067c	mov	x1, x23
00000000005f0680	mov	x3, #0x0
00000000005f0684	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000005f0688	str	x19, [sp, #0x40]
00000000005f068c	cbz	x19, 0x5f07c8
00000000005f0690	ldrb	w8, [x19, #0xa8]
00000000005f0694	cbnz	w8, 0x5f06ac
00000000005f0698	ldr	x0, [sp, #0x40]
00000000005f069c	mov	w1, #0x0
00000000005f06a0	ldr	w2, [sp, #0x34]
00000000005f06a4	mov	x3, #0x0
00000000005f06a8	bl	__ZN10ccReaction15GenerateCtrInfoEjtP9csTimeout
00000000005f06ac	mov	x19, x26
00000000005f06b0	mov	w8, #0x1
00000000005f06b4	strb	w8, [x21, #0x451]
00000000005f06b8	mov	w0, #0x118
00000000005f06bc	bl	0x889298 ; symbol stub for: __Znwm
00000000005f06c0	mov	x22, x0
00000000005f06c4	bl	__ZN10ccMoleculeC1Ev
00000000005f06c8	add	x24, x21, #0x478
00000000005f06cc	ldr	x0, [sp, #0x40]
00000000005f06d0	ldp	x9, x8, [x0, #0xb8]
00000000005f06d4	sub	x8, x8, x9
00000000005f06d8	lsr	x23, x8, #3
00000000005f06dc	ldr	x8, [x0]
00000000005f06e0	ldr	x8, [x8, #0x130]
00000000005f06e4	blr	x8
00000000005f06e8	mov	x2, x0
00000000005f06ec	mov	x0, x24
00000000005f06f0	mov	x1, x23
00000000005f06f4	mov	w3, #0x1
00000000005f06f8	bl	__ZN10ccSetArray6ResizeEiib
00000000005f06fc	ldr	x8, [x27]
00000000005f0700	ldr	x8, [x8, #0xd0]
00000000005f0704	mov	x0, x27
00000000005f0708	mov	x1, #0x0
00000000005f070c	blr	x8
00000000005f0710	mov	x20, x27
00000000005f0714	cbz	x0, 0x5f07b8
00000000005f0718	mov	x25, x0
00000000005f071c	mov	w26, #0x0
00000000005f0720	mov	w27, #0x0
00000000005f0724	mov	x0, x24
00000000005f0728	mov	x1, x26
00000000005f072c	bl	__ZN10ccSetArrayixEi
00000000005f0730	mov	x23, x0
00000000005f0734	ldr	x8, [x25]
00000000005f0738	ldr	x8, [x8, #0x130]
00000000005f073c	mov	x0, x25
00000000005f0740	blr	x8
00000000005f0744	add	w8, w27, w0
00000000005f0748	sub	w2, w8, #0x1
00000000005f074c	mov	x0, x23
00000000005f0750	mov	x1, x27
00000000005f0754	bl	__ZN5ccSet9FillRangeEii
00000000005f0758	ldr	x8, [x22]
00000000005f075c	ldr	x8, [x8, #0x150]
00000000005f0760	mov	x0, x22
00000000005f0764	mov	x1, x25
00000000005f0768	mov	w2, #0x0
00000000005f076c	mov	x3, #0x0
00000000005f0770	mov	x4, #0x0
00000000005f0774	mov	x5, #0x0
00000000005f0778	mov	w6, #0x0
00000000005f077c	mov	w7, #-0x1
00000000005f0780	blr	x8
00000000005f0784	ldr	x8, [x25]
00000000005f0788	ldr	x8, [x8, #0x130]
00000000005f078c	mov	x0, x25
00000000005f0790	blr	x8
00000000005f0794	add	w27, w0, w27
00000000005f0798	ldr	x8, [x20]
00000000005f079c	ldr	x8, [x8, #0xd0]
00000000005f07a0	mov	x0, x20
00000000005f07a4	mov	x1, x25
00000000005f07a8	blr	x8
00000000005f07ac	mov	x25, x0
00000000005f07b0	add	w26, w26, #0x1
00000000005f07b4	cbnz	x0, 0x5f0724
00000000005f07b8	str	x22, [x21, #0x448]
00000000005f07bc	mov	x26, x19
00000000005f07c0	mov	x27, x20
00000000005f07c4	b	0x5f0808
00000000005f07c8	mov	x23, x0
00000000005f07cc	eor	w8, w22, #0x1
00000000005f07d0	strb	w8, [x21, #0x451]
00000000005f07d4	tbnz	w22, #0x0, 0x5f07f0
00000000005f07d8	mov	w0, #0x118
00000000005f07dc	bl	0x889298 ; symbol stub for: __Znwm
00000000005f07e0	mov	x22, x0
00000000005f07e4	mov	x1, x23
00000000005f07e8	bl	__ZN10ccMoleculeC1ERKS_
00000000005f07ec	mov	x23, x22
00000000005f07f0	str	x23, [x21, #0x448]
00000000005f07f4	add	x0, x21, #0x478
00000000005f07f8	mov	w1, #0x0
00000000005f07fc	mov	w2, #0x0
00000000005f0800	bl	__ZN10ccSetArray14EmptyAndResizeEii
00000000005f0804	ldr	x22, [x21, #0x448]
00000000005f0808	ldr	x20, [sp, #0x40]
00000000005f080c	cmp	x20, #0x0
00000000005f0810	cset	w19, ne
00000000005f0814	mov	x0, x22
00000000005f0818	bl	__ZNK10ccMolecule9GetStereoEv
00000000005f081c	strb	w19, [x21, #0x450]
00000000005f0820	ldr	x0, [x21, #0x448]
00000000005f0824	mov	w1, #0x20
00000000005f0828	mov	w2, #0x10
00000000005f082c	mov	w3, #0x0
00000000005f0830	mov	x4, #0x0
00000000005f0834	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000005f0838	str	x0, [x21, #0x458]
00000000005f083c	ldr	x0, [x21, #0x448]
00000000005f0840	bl	__ZNK10ccMolecule14GetValenceInfoEv
00000000005f0844	str	x0, [x21, #0x460]
00000000005f0848	ldr	x0, [x21, #0x448]
00000000005f084c	bl	__ZNK10ccMolecule12GetAlphaSetsEv
00000000005f0850	str	x0, [x21, #0x468]
00000000005f0854	ldr	x0, [x21, #0x448]
00000000005f0858	ldr	x8, [x0]
00000000005f085c	ldr	x8, [x8, #0x130]
00000000005f0860	blr	x8
00000000005f0864	str	w0, [x21, #0x8]
00000000005f0868	ldr	x0, [x21, #0x448]
00000000005f086c	ldr	x8, [x0]
00000000005f0870	ldr	x8, [x8, #0x138]
00000000005f0874	blr	x8
00000000005f0878	str	w0, [x21, #0xc]
00000000005f087c	add	x0, x21, #0x470
00000000005f0880	bl	__Z13DeleteAndNullI19AbasSpecialAtomSetsEvRPT_
00000000005f0884	cbz	x20, 0x5f133c
00000000005f0888	add	x22, x21, #0x10
00000000005f088c	ldr	w1, [x21, #0x8]
00000000005f0890	mov	x0, x22
00000000005f0894	bl	__ZN5ccSet14EmptyAndResizeEi
00000000005f0898	add	x24, x21, #0x68
00000000005f089c	ldr	w1, [x21, #0x8]
00000000005f08a0	mov	x0, x24
00000000005f08a4	bl	__ZN5ccSet14EmptyAndResizeEi
00000000005f08a8	add	x0, x21, #0x118
00000000005f08ac	ldr	w1, [x21, #0x8]
00000000005f08b0	str	x0, [sp, #0x38]
00000000005f08b4	bl	__ZN5ccSet14EmptyAndResizeEi
00000000005f08b8	add	x0, x21, #0xc0
00000000005f08bc	ldr	w1, [x21, #0xc]
00000000005f08c0	str	x0, [sp, #0x48]
00000000005f08c4	bl	__ZN5ccSet14EmptyAndResizeEi
00000000005f08c8	ldp	x19, x23, [x21, #0x170]
00000000005f08cc	cmp	x23, x19
00000000005f08d0	b.eq	0x5f08f0
00000000005f08d4	add	x25, x21, #0x180
00000000005f08d8	sub	x23, x23, #0xd8
00000000005f08dc	mov	x0, x25
00000000005f08e0	mov	x1, x23
00000000005f08e4	bl	__ZNSt3__19allocatorI16ccAbasMappedPairE7destroyB8ue170006EPS1_
00000000005f08e8	cmp	x23, x19
00000000005f08ec	b.ne	0x5f08d8
00000000005f08f0	str	x27, [sp]
00000000005f08f4	str	w26, [sp, #0xc]
00000000005f08f8	str	x28, [sp, #0x10]
00000000005f08fc	str	x21, [sp, #0x28]
00000000005f0900	str	x19, [x21, #0x178]
00000000005f0904	add	x8, sp, #0x50
00000000005f0908	ldr	x19, [sp, #0x40]
00000000005f090c	mov	x0, x19
00000000005f0910	bl	__ZNK10ccReaction14GetRxnCtrAtomsEv
00000000005f0914	sub	x8, x29, #0x80
00000000005f0918	add	x8, x8, #0x8
00000000005f091c	stp	xzr, xzr, [x29, #-0x78]
00000000005f0920	stp	xzr, x8, [x29, #-0x88]
00000000005f0924	sub	x8, x29, #0x98
00000000005f0928	add	x8, x8, #0x8
00000000005f092c	stp	x8, xzr, [x29, #-0x98]
00000000005f0930	sub	x8, x29, #0xb0
00000000005f0934	add	x8, x8, #0x8
00000000005f0938	stp	xzr, xzr, [x29, #-0xa8]
00000000005f093c	stur	x8, [x29, #-0xb0]
00000000005f0940	ldr	x8, [x19]
00000000005f0944	ldr	x8, [x8, #0xc8]
00000000005f0948	mov	x0, x19
00000000005f094c	mov	x1, #0x0
00000000005f0950	blr	x8
00000000005f0954	stur	x0, [x29, #-0x60]
00000000005f0958	cbz	x0, 0x5f0aec
00000000005f095c	mov	w19, #0x0
00000000005f0960	mov	w25, #0x0
00000000005f0964	sub	x20, x29, #0x60
00000000005f0968	adrp	x28, 948 ; 0x9a4000
00000000005f096c	ldr	x28, [x28, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000005f0970	mov	w21, #0x1
00000000005f0974	mov	w27, #0x91
00000000005f0978	ldur	x23, [x29, #-0x70]
00000000005f097c	str	x20, [sp, #0xa8]
00000000005f0980	sub	x0, x29, #0x80
00000000005f0984	sub	x1, x29, #0x60
00000000005f0988	add	x3, sp, #0xa8
00000000005f098c	sub	x4, x29, #0xb8
00000000005f0990	mov	x2, x28
00000000005f0994	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMoleculejEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000005f0998	str	w23, [x0, #0x28]
00000000005f099c	str	x20, [sp, #0xa8]
00000000005f09a0	sub	x0, x29, #0x98
00000000005f09a4	sub	x1, x29, #0x60
00000000005f09a8	add	x3, sp, #0xa8
00000000005f09ac	sub	x4, x29, #0xb8
00000000005f09b0	mov	x2, x28
00000000005f09b4	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMoleculejEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000005f09b8	str	w25, [x0, #0x28]
00000000005f09bc	str	x20, [sp, #0xa8]
00000000005f09c0	sub	x0, x29, #0xb0
00000000005f09c4	sub	x1, x29, #0x60
00000000005f09c8	add	x3, sp, #0xa8
00000000005f09cc	sub	x4, x29, #0xb8
00000000005f09d0	mov	x2, x28
00000000005f09d4	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMoleculejEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000005f09d8	str	w19, [x0, #0x28]
00000000005f09dc	ldur	x1, [x29, #-0x60]
00000000005f09e0	ldr	x0, [sp, #0x40]
00000000005f09e4	bl	__ZNK10ccReaction10IsReactantEPK10ccMolecule
00000000005f09e8	cbz	w0, 0x5f0a10
00000000005f09ec	ldur	x0, [x29, #-0x60]
00000000005f09f0	ldr	x8, [x0]
00000000005f09f4	ldr	x8, [x8, #0x130]
; ... (truncated 800 instructions)
```

### `ccMolSource::AreAtomsFeatureless(std::__1::vector<int, std::__1::allocator<int>>&) const`

- **符号原名**：`__ZNK11ccMolSource19AreAtomsFeaturelessERNSt3__16vectorIiNS0_9allocatorIiEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：48 行

```asm
00000000005f1678	stp	x22, x21, [sp, #-0x30]!
00000000005f167c	stp	x20, x19, [sp, #0x10]
00000000005f1680	stp	x29, x30, [sp, #0x20]
00000000005f1684	add	x29, sp, #0x20
00000000005f1688	mov	x21, x1
00000000005f168c	mov	x19, x0
00000000005f1690	ldp	x9, x8, [x1]
00000000005f1694	sub	x9, x8, x9
00000000005f1698	ldr	w8, [x0, #0x8]
00000000005f169c	sxtw	x1, w8
00000000005f16a0	cmp	x1, x9, asr #2
00000000005f16a4	b.ls	0x5f16b4
00000000005f16a8	mov	x0, x21
00000000005f16ac	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEm
00000000005f16b0	ldr	w8, [x19, #0x8]
00000000005f16b4	cmp	w8, #0x1
00000000005f16b8	b.lt	0x5f1728
00000000005f16bc	mov	x20, #0x0
00000000005f16c0	ldr	x21, [x21]
00000000005f16c4	ldr	x0, [x19, #0x448]
00000000005f16c8	ldr	x8, [x0]
00000000005f16cc	ldr	x8, [x8, #0x198]
00000000005f16d0	mov	x1, x20
00000000005f16d4	blr	x8
00000000005f16d8	ldr	w8, [x0, #0x14]
00000000005f16dc	cmp	w8, #0x6
00000000005f16e0	b.ne	0x5f16fc
00000000005f16e4	ldr	w8, [x0, #0x30]
00000000005f16e8	cbnz	w8, 0x5f16fc
00000000005f16ec	ldr	w8, [x0, #0x34]
00000000005f16f0	cbnz	w8, 0x5f16fc
00000000005f16f4	ldr	w8, [x0, #0x38]
00000000005f16f8	cbz	w8, 0x5f1718
00000000005f16fc	mov	w8, #0x0
00000000005f1700	str	w8, [x21, x20, lsl #2]
00000000005f1704	ldr	w8, [x19, #0x8]
00000000005f1708	add	x20, x20, #0x1
00000000005f170c	cmp	w20, w8
00000000005f1710	b.lt	0x5f16c4
00000000005f1714	b	0x5f1728
00000000005f1718	ldr	w8, [x0, #0x3c]
00000000005f171c	cmp	w8, #0x0
00000000005f1720	cset	w8, eq
00000000005f1724	b	0x5f1700
00000000005f1728	ldp	x29, x30, [sp, #0x20]
00000000005f172c	ldp	x20, x19, [sp, #0x10]
00000000005f1730	ldp	x22, x21, [sp], #0x30
00000000005f1734	ret
```

### `ccMolSource::IsPolymerBead(int) const`

- **符号原名**：`__ZNK11ccMolSource13IsPolymerBeadEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：46 行

```asm
000000000060831c	stp	x20, x19, [sp, #-0x20]!
0000000000608320	stp	x29, x30, [sp, #0x10]
0000000000608324	add	x29, sp, #0x10
0000000000608328	mov	x19, x1
000000000060832c	mov	x20, x0
0000000000608330	ldr	x8, [x0]
0000000000608334	ldr	x8, [x8, #0x80]
0000000000608338	blr	x8
000000000060833c	cmp	w0, #0xf3
0000000000608340	b.eq	0x608360
0000000000608344	ldr	x8, [x20]
0000000000608348	ldr	x8, [x8, #0x80]
000000000060834c	mov	x0, x20
0000000000608350	mov	x1, x19
0000000000608354	blr	x8
0000000000608358	cmp	w0, #0xf4
000000000060835c	b.ne	0x6083c4
0000000000608360	ldr	x0, [x20, #0x448]
0000000000608364	ldr	x8, [x0]
0000000000608368	ldr	x8, [x8, #0x198]
000000000060836c	mov	x1, x19
0000000000608370	blr	x8
0000000000608374	bl	__ZNK6ccAtom8GetLabelEv
0000000000608378	ldrsb	w8, [x0, #0x17]
000000000060837c	tbnz	w8, #0x1f, 0x60838c
0000000000608380	cmp	w8, #0x3
0000000000608384	b.eq	0x60839c
0000000000608388	b	0x6083c4
000000000060838c	ldr	x8, [x0, #0x8]
0000000000608390	cmp	x8, #0x3
0000000000608394	b.ne	0x6083c4
0000000000608398	ldr	x0, [x0]
000000000060839c	ldrh	w8, [x0]
00000000006083a0	mov	w9, #0x405b
00000000006083a4	eor	w8, w8, w9
00000000006083a8	ldrb	w9, [x0, #0x2]
00000000006083ac	mov	w10, #0x5d
00000000006083b0	eor	w9, w9, w10
00000000006083b4	orr	w8, w8, w9
00000000006083b8	cmp	w8, #0x0
00000000006083bc	cset	w0, eq
00000000006083c0	b	0x6083c8
00000000006083c4	mov	w0, #0x0
00000000006083c8	ldp	x29, x30, [sp, #0x10]
00000000006083cc	ldp	x20, x19, [sp], #0x20
00000000006083d0	ret
```

### `ccMolSource::DeallocateLastMol()`

- **符号原名**：`__ZN11ccMolSource17DeallocateLastMolEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：33 行

```asm
00000000005f0150	stp	x22, x21, [sp, #-0x30]!
00000000005f0154	stp	x20, x19, [sp, #0x10]
00000000005f0158	stp	x29, x30, [sp, #0x20]
00000000005f015c	add	x29, sp, #0x20
00000000005f0160	mov	x19, x0
00000000005f0164	ldrb	w8, [x0, #0x451]
00000000005f0168	cbz	w8, 0x5f0180
00000000005f016c	ldr	x0, [x19, #0x448]
00000000005f0170	cbz	x0, 0x5f0180
00000000005f0174	ldr	x8, [x0]
00000000005f0178	ldr	x8, [x8, #0x8]
00000000005f017c	blr	x8
00000000005f0180	str	xzr, [x19, #0x448]
00000000005f0184	strb	wzr, [x19, #0x450]
00000000005f0188	str	xzr, [x19, #0x458]
00000000005f018c	str	xzr, [x19, #0x468]
00000000005f0190	str	xzr, [x19, #0x460]
00000000005f0194	ldr	w8, [x19, #0x4a8]
00000000005f0198	cbz	w8, 0x5f01c4
00000000005f019c	ldr	x20, [x19, #0x490]
00000000005f01a0	mov	w21, #0x58
00000000005f01a4	mov	x0, x20
00000000005f01a8	bl	__ZN5ccSet5clearEv
00000000005f01ac	add	x20, x20, #0x58
00000000005f01b0	ldr	x8, [x19, #0x490]
00000000005f01b4	ldrsw	x9, [x19, #0x4a8]
00000000005f01b8	smaddl	x8, w9, w21, x8
00000000005f01bc	cmp	x20, x8
00000000005f01c0	b.ne	0x5f01a4
00000000005f01c4	ldp	x29, x30, [sp, #0x20]
00000000005f01c8	ldp	x20, x19, [sp, #0x10]
00000000005f01cc	ldp	x22, x21, [sp], #0x30
00000000005f01d0	ret
```

### `ccMolSource::ConstructSpecialAtomSetsIfNecessary() const`

- **符号原名**：`__ZNK11ccMolSource35ConstructSpecialAtomSetsIfNecessaryEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
00000000005f02f8	stp	x20, x19, [sp, #-0x20]!
00000000005f02fc	stp	x29, x30, [sp, #0x10]
00000000005f0300	add	x29, sp, #0x10
00000000005f0304	ldr	x8, [x0, #0x470]
00000000005f0308	cbz	x8, 0x5f0318
00000000005f030c	ldp	x29, x30, [sp, #0x10]
00000000005f0310	ldp	x20, x19, [sp], #0x20
00000000005f0314	ret
00000000005f0318	mov	x19, x0
00000000005f031c	mov	w0, #0xe8
00000000005f0320	bl	0x889298 ; symbol stub for: __Znwm
00000000005f0324	mov	x20, x0
00000000005f0328	mov	x1, #0x0
00000000005f032c	mov	x2, #0x0
00000000005f0330	mov	w3, #0x0
00000000005f0334	bl	__ZN19AbasSpecialAtomSetsC2EPK20ccMoleculeOrReactionPNSt3__13mapIPK10ccMoleculeNS3_6vectorIiNS3_9allocatorIiEEEENS3_4lessIS7_EENS9_INS3_4pairIKS7_SB_EEEEEEt
00000000005f0338	str	x20, [x19, #0x470]
00000000005f033c	ldr	x1, [x19, #0x448]
00000000005f0340	mov	x0, x20
00000000005f0344	mov	x2, #0x0
00000000005f0348	mov	w3, #0x0
00000000005f034c	ldp	x29, x30, [sp, #0x10]
00000000005f0350	ldp	x20, x19, [sp], #0x20
00000000005f0354	b	__ZN19AbasSpecialAtomSets9ConstructERK20ccMoleculeOrReactionPNSt3__13mapIPK10ccMoleculeNS3_6vectorIiNS3_9allocatorIiEEEENS3_4lessIS7_EENS9_INS3_4pairIKS7_SB_EEEEEEt
00000000005f0358	mov	x19, x0
00000000005f035c	mov	x0, x20
00000000005f0360	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005f0364	mov	x0, x19
00000000005f0368	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccMolSource::GetComponentOfAtom(int) const`

- **符号原名**：`__ZNK11ccMolSource18GetComponentOfAtomEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
00000000005f1738	stp	x22, x21, [sp, #-0x30]!
00000000005f173c	stp	x20, x19, [sp, #0x10]
00000000005f1740	stp	x29, x30, [sp, #0x20]
00000000005f1744	add	x29, sp, #0x20
00000000005f1748	ldr	w8, [x0, #0x4a8]
00000000005f174c	cmp	w8, #0x1
00000000005f1750	b.lt	0x5f178c
00000000005f1754	mov	x20, x1
00000000005f1758	mov	x21, x0
00000000005f175c	mov	w19, #0x0
00000000005f1760	add	x22, x0, #0x478
00000000005f1764	mov	x0, x22
00000000005f1768	mov	x1, x19
00000000005f176c	bl	__ZNK10ccSetArrayixEi
00000000005f1770	mov	x1, x20
00000000005f1774	bl	__ZNK5ccSet5IsMemEi
00000000005f1778	tbnz	w0, #0x0, 0x5f1790
00000000005f177c	add	w19, w19, #0x1
00000000005f1780	ldr	w8, [x21, #0x4a8]
00000000005f1784	cmp	w19, w8
00000000005f1788	b.lt	0x5f1764
00000000005f178c	mov	w19, #-0x1
00000000005f1790	mov	x0, x19
00000000005f1794	ldp	x29, x30, [sp, #0x20]
00000000005f1798	ldp	x20, x19, [sp, #0x10]
00000000005f179c	ldp	x22, x21, [sp], #0x30
00000000005f17a0	ret
```

### `ccMolSource::IsAlkyl(int, int) const`

- **符号原名**：`__ZNK11ccMolSource7IsAlkylEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：26 行

```asm
0000000000608434	stp	x22, x21, [sp, #-0x30]!
0000000000608438	stp	x20, x19, [sp, #0x10]
000000000060843c	stp	x29, x30, [sp, #0x20]
0000000000608440	add	x29, sp, #0x20
0000000000608444	mov	x19, x2
0000000000608448	mov	x20, x1
000000000060844c	mov	x21, x0
0000000000608450	bl	__ZNK11ccMolSource35ConstructSpecialAtomSetsIfNecessaryEv
0000000000608454	ldr	x9, [x21, #0x470]
0000000000608458	ldp	x8, x9, [x9, #0xb8]
000000000060845c	cmp	x8, x9
0000000000608460	b.eq	0x608484
0000000000608464	ldp	w10, w11, [x8]
0000000000608468	cmp	w10, w20
000000000060846c	ccmp	w11, w19, #0x0, eq
0000000000608470	b.eq	0x608484
0000000000608474	add	x8, x8, #0x8
0000000000608478	cmp	x8, x9
000000000060847c	b.ne	0x608464
0000000000608480	mov	x8, x9
0000000000608484	cmp	x8, x9
0000000000608488	cset	w0, ne
000000000060848c	ldp	x29, x30, [sp, #0x20]
0000000000608490	ldp	x20, x19, [sp, #0x10]
0000000000608494	ldp	x22, x21, [sp], #0x30
0000000000608498	ret
```

### `ccMolSource::IsAliphatic(int, int) const`

- **符号原名**：`__ZNK11ccMolSource11IsAliphaticEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：26 行

```asm
000000000060849c	stp	x22, x21, [sp, #-0x30]!
00000000006084a0	stp	x20, x19, [sp, #0x10]
00000000006084a4	stp	x29, x30, [sp, #0x20]
00000000006084a8	add	x29, sp, #0x20
00000000006084ac	mov	x19, x2
00000000006084b0	mov	x20, x1
00000000006084b4	mov	x21, x0
00000000006084b8	bl	__ZNK11ccMolSource35ConstructSpecialAtomSetsIfNecessaryEv
00000000006084bc	ldr	x9, [x21, #0x470]
00000000006084c0	ldp	x8, x9, [x9, #0xd0]
00000000006084c4	cmp	x8, x9
00000000006084c8	b.eq	0x6084ec
00000000006084cc	ldp	w10, w11, [x8]
00000000006084d0	cmp	w10, w20
00000000006084d4	ccmp	w11, w19, #0x0, eq
00000000006084d8	b.eq	0x6084ec
00000000006084dc	add	x8, x8, #0x8
00000000006084e0	cmp	x8, x9
00000000006084e4	b.ne	0x6084cc
00000000006084e8	mov	x8, x9
00000000006084ec	cmp	x8, x9
00000000006084f0	cset	w0, ne
00000000006084f4	ldp	x29, x30, [sp, #0x20]
00000000006084f8	ldp	x20, x19, [sp, #0x10]
00000000006084fc	ldp	x22, x21, [sp], #0x30
0000000000608500	ret
```

### `ccMolSource::ccMolSource()`

- **符号原名**：`__ZN11ccMolSourceC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
00000000006056ac	stp	x20, x19, [sp, #-0x20]!
00000000006056b0	stp	x29, x30, [sp, #0x10]
00000000006056b4	add	x29, sp, #0x10
00000000006056b8	mov	x19, x0
00000000006056bc	bl	__ZN16ccMolOrMstSourceC2Ev
00000000006056c0	adrp	x8, 968 ; 0x9cd000
00000000006056c4	add	x8, x8, #0x600
00000000006056c8	str	x8, [x0]
00000000006056cc	str	xzr, [x0, #0x448]
00000000006056d0	strh	wzr, [x0, #0x450]
00000000006056d4	add	x8, x0, #0x458
00000000006056d8	add	x0, x0, #0x478
00000000006056dc	movi.2d	v0, #0000000000000000
00000000006056e0	stp	q0, q0, [x8]
00000000006056e4	bl	__ZN10ccSetArrayC1Ev
00000000006056e8	mov	x0, x19
00000000006056ec	ldp	x29, x30, [sp, #0x10]
00000000006056f0	ldp	x20, x19, [sp], #0x20
00000000006056f4	ret
00000000006056f8	mov	x20, x0
00000000006056fc	mov	x0, x19
0000000000605700	bl	__ZN16ccMolOrMstSourceD2Ev
0000000000605704	mov	x0, x20
0000000000605708	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccMolSource::GetUnsaturation(int) const`

- **符号原名**：`__ZNK11ccMolSource15GetUnsaturationEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
0000000000608154	stp	x20, x19, [sp, #-0x20]!
0000000000608158	stp	x29, x30, [sp, #0x10]
000000000060815c	add	x29, sp, #0x10
0000000000608160	mov	x19, x1
0000000000608164	mov	x20, x0
0000000000608168	ldr	x0, [x0, #0x448]
000000000060816c	ldr	x8, [x0]
0000000000608170	ldr	x8, [x8, #0x198]
0000000000608174	blr	x8
0000000000608178	ldr	x8, [x0]
000000000060817c	ldr	x8, [x8, #0x28]
0000000000608180	blr	x8
0000000000608184	cbz	w0, 0x6081a0
0000000000608188	ldr	x0, [x20, #0x448]
000000000060818c	ldr	x8, [x0]
0000000000608190	ldr	x8, [x8, #0x198]
0000000000608194	mov	x1, x19
0000000000608198	blr	x8
000000000060819c	ldr	w0, [x0, #0x138]
00000000006081a0	ldp	x29, x30, [sp, #0x10]
00000000006081a4	ldp	x20, x19, [sp], #0x20
00000000006081a8	ret
```

### `ccMolSource::GetBondTopology(int) const`

- **符号原名**：`__ZNK11ccMolSource15GetBondTopologyEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
00000000006081ac	stp	x20, x19, [sp, #-0x20]!
00000000006081b0	stp	x29, x30, [sp, #0x10]
00000000006081b4	add	x29, sp, #0x10
00000000006081b8	mov	x19, x1
00000000006081bc	mov	x20, x0
00000000006081c0	ldr	x0, [x0, #0x448]
00000000006081c4	ldr	x8, [x0]
00000000006081c8	ldr	x8, [x8, #0x1a8]
00000000006081cc	blr	x8
00000000006081d0	ldr	x8, [x0]
00000000006081d4	ldr	x8, [x8, #0x28]
00000000006081d8	blr	x8
00000000006081dc	cbz	w0, 0x6081f8
00000000006081e0	ldr	x0, [x20, #0x448]
00000000006081e4	ldr	x8, [x0]
00000000006081e8	ldr	x8, [x8, #0x1a8]
00000000006081ec	mov	x1, x19
00000000006081f0	blr	x8
00000000006081f4	ldr	w0, [x0, #0x88]
00000000006081f8	ldp	x29, x30, [sp, #0x10]
00000000006081fc	ldp	x20, x19, [sp], #0x20
0000000000608200	ret
```

### `ccMolSource::Path_AA(int, ccSet const&) const`

- **符号原名**：`__ZNK11ccMolSource7Path_AAEiRK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
0000000000607c30	stp	x22, x21, [sp, #-0x30]!
0000000000607c34	stp	x20, x19, [sp, #0x10]
0000000000607c38	stp	x29, x30, [sp, #0x20]
0000000000607c3c	add	x29, sp, #0x20
0000000000607c40	mov	x19, x2
0000000000607c44	mov	x20, x1
0000000000607c48	mov	x21, x8
0000000000607c4c	ldr	x0, [x0, #0x448]
0000000000607c50	mov	w1, #0x20
0000000000607c54	mov	w2, #0x10
0000000000607c58	mov	w3, #0x0
0000000000607c5c	mov	x4, #0x0
0000000000607c60	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
0000000000607c64	mov	x8, x21
0000000000607c68	mov	x1, x20
0000000000607c6c	mov	x2, x19
0000000000607c70	ldp	x29, x30, [sp, #0x20]
0000000000607c74	ldp	x20, x19, [sp, #0x10]
0000000000607c78	ldp	x22, x21, [sp], #0x30
0000000000607c7c	b	__ZNK5ccAdj7Path_AAEiRK5ccSet
```

### `ccMolSource::Path_BB(int, ccSet const&) const`

- **符号原名**：`__ZNK11ccMolSource7Path_BBEiRK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
0000000000607c80	stp	x22, x21, [sp, #-0x30]!
0000000000607c84	stp	x20, x19, [sp, #0x10]
0000000000607c88	stp	x29, x30, [sp, #0x20]
0000000000607c8c	add	x29, sp, #0x20
0000000000607c90	mov	x19, x2
0000000000607c94	mov	x20, x1
0000000000607c98	mov	x21, x8
0000000000607c9c	ldr	x0, [x0, #0x448]
0000000000607ca0	mov	w1, #0x20
0000000000607ca4	mov	w2, #0x10
0000000000607ca8	mov	w3, #0x0
0000000000607cac	mov	x4, #0x0
0000000000607cb0	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
0000000000607cb4	mov	x8, x21
0000000000607cb8	mov	x1, x20
0000000000607cbc	mov	x2, x19
0000000000607cc0	ldp	x29, x30, [sp, #0x20]
0000000000607cc4	ldp	x20, x19, [sp, #0x10]
0000000000607cc8	ldp	x22, x21, [sp], #0x30
0000000000607ccc	b	__ZNK5ccAdj7Path_BBEiRK5ccSet
```

### `ccMolSource::GetAtomsInAtomsComponent(int) const`

- **符号原名**：`__ZNK11ccMolSource24GetAtomsInAtomsComponentEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
00000000005f17a4	stp	x20, x19, [sp, #-0x20]!
00000000005f17a8	stp	x29, x30, [sp, #0x10]
00000000005f17ac	add	x29, sp, #0x10
00000000005f17b0	mov	x20, x0
00000000005f17b4	mov	x19, x8
00000000005f17b8	ldr	x8, [x0]
00000000005f17bc	ldr	x8, [x8, #0x1b0]
00000000005f17c0	blr	x8
00000000005f17c4	tbnz	w0, #0x1f, 0x5f17d8
00000000005f17c8	mov	x1, x0
00000000005f17cc	add	x0, x20, #0x478
00000000005f17d0	bl	__ZNK10ccSetArrayixEi
00000000005f17d4	b	0x5f17dc
00000000005f17d8	bl	__ZN5ccSet11GetKNullSetEv
00000000005f17dc	mov	x1, x0
00000000005f17e0	mov	x0, x19
00000000005f17e4	ldp	x29, x30, [sp, #0x10]
00000000005f17e8	ldp	x20, x19, [sp], #0x20
00000000005f17ec	b	__ZN5ccSetC1ERKS_
```

### `ccMolSource::Aatch(int, int) const`

- **符号原名**：`__ZNK11ccMolSource5AatchEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
0000000000607d5c	stp	x20, x19, [sp, #-0x20]!
0000000000607d60	stp	x29, x30, [sp, #0x10]
0000000000607d64	add	x29, sp, #0x10
0000000000607d68	mov	x19, x2
0000000000607d6c	mov	x20, x1
0000000000607d70	ldr	x0, [x0, #0x448]
0000000000607d74	mov	w1, #0x20
0000000000607d78	mov	w2, #0x10
0000000000607d7c	mov	w3, #0x0
0000000000607d80	mov	x4, #0x0
0000000000607d84	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
0000000000607d88	ldr	x8, [x0, #0x38]
0000000000607d8c	mov	w9, #0x38
0000000000607d90	smaddl	x8, w20, w9, x8
0000000000607d94	ldr	x8, [x8, #0x28]
0000000000607d98	ldr	w0, [x8, w19, sxtw #2]
0000000000607d9c	ldp	x29, x30, [sp, #0x10]
0000000000607da0	ldp	x20, x19, [sp], #0x20
0000000000607da4	ret
```

### `ccMolSource::GetAtomsStereo_ST(int) const`

- **符号原名**：`__ZNK11ccMolSource17GetAtomsStereo_STEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
0000000000607e38	stp	x20, x19, [sp, #-0x20]!
0000000000607e3c	stp	x29, x30, [sp, #0x10]
0000000000607e40	add	x29, sp, #0x10
0000000000607e44	mov	x19, x1
0000000000607e48	ldr	x0, [x0, #0x448]
0000000000607e4c	bl	__ZNK10ccMolecule9GetStereoEv
0000000000607e50	tbnz	w19, #0x1f, 0x607e70
0000000000607e54	mov	w8, w19
0000000000607e58	ldp	x9, x10, [x0, #0x8]
0000000000607e5c	sub	x10, x10, x9
0000000000607e60	cmp	x8, x10, asr #2
0000000000607e64	b.hs	0x607e70
0000000000607e68	ldr	w0, [x9, x8, lsl #2]
0000000000607e6c	b	0x607e74
0000000000607e70	mov	w0, #0x4
0000000000607e74	ldp	x29, x30, [sp, #0x10]
0000000000607e78	ldp	x20, x19, [sp], #0x20
0000000000607e7c	ret
```

### `ccMolSource::GetBondsStereo_ST(int) const`

- **符号原名**：`__ZNK11ccMolSource17GetBondsStereo_STEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
0000000000607e80	stp	x20, x19, [sp, #-0x20]!
0000000000607e84	stp	x29, x30, [sp, #0x10]
0000000000607e88	add	x29, sp, #0x10
0000000000607e8c	mov	x19, x1
0000000000607e90	ldr	x0, [x0, #0x448]
0000000000607e94	bl	__ZNK10ccMolecule9GetStereoEv
0000000000607e98	tbnz	w19, #0x1f, 0x607eb8
0000000000607e9c	mov	w8, w19
0000000000607ea0	ldp	x9, x10, [x0, #0x198]
0000000000607ea4	sub	x10, x10, x9
0000000000607ea8	cmp	x8, x10, asr #2
0000000000607eac	b.hs	0x607eb8
0000000000607eb0	ldr	w0, [x9, x8, lsl #2]
0000000000607eb4	b	0x607ebc
0000000000607eb8	mov	w0, #0x4
0000000000607ebc	ldp	x29, x30, [sp, #0x10]
0000000000607ec0	ldp	x20, x19, [sp], #0x20
0000000000607ec4	ret
```

### `ccMolSource::GetBondsStereo_GS(int) const`

- **符号原名**：`__ZNK11ccMolSource17GetBondsStereo_GSEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
0000000000607ec8	stp	x20, x19, [sp, #-0x20]!
0000000000607ecc	stp	x29, x30, [sp, #0x10]
0000000000607ed0	add	x29, sp, #0x10
0000000000607ed4	mov	x19, x1
0000000000607ed8	ldr	x0, [x0, #0x448]
0000000000607edc	bl	__ZNK10ccMolecule18GetGraphicalStereoEv
0000000000607ee0	tbnz	w19, #0x1f, 0x607f00
0000000000607ee4	mov	w8, w19
0000000000607ee8	ldp	x9, x10, [x0, #0x198]
0000000000607eec	sub	x10, x10, x9
0000000000607ef0	cmp	x8, x10, asr #2
0000000000607ef4	b.hs	0x607f00
0000000000607ef8	ldr	w0, [x9, x8, lsl #2]
0000000000607efc	b	0x607f04
0000000000607f00	mov	w0, #0x4
0000000000607f04	ldp	x29, x30, [sp, #0x10]
0000000000607f08	ldp	x20, x19, [sp], #0x20
0000000000607f0c	ret
```

### `ccMolSource::~ccMolSource()`

- **符号原名**：`__ZN11ccMolSourceD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
00000000005f010c	stp	x20, x19, [sp, #-0x20]!
00000000005f0110	stp	x29, x30, [sp, #0x10]
00000000005f0114	add	x29, sp, #0x10
00000000005f0118	mov	x19, x0
00000000005f011c	adrp	x8, 989 ; 0x9cd000
00000000005f0120	add	x8, x8, #0x600
00000000005f0124	str	x8, [x0]
00000000005f0128	bl	__ZN11ccMolSource17DeallocateLastMolEv
00000000005f012c	add	x0, x19, #0x470
00000000005f0130	bl	__Z13DeleteAndNullI19AbasSpecialAtomSetsEvRPT_
00000000005f0134	add	x0, x19, #0x478
00000000005f0138	bl	__ZN10ccSetArrayD1Ev
00000000005f013c	mov	x0, x19
00000000005f0140	ldp	x29, x30, [sp, #0x10]
00000000005f0144	ldp	x20, x19, [sp], #0x20
00000000005f0148	b	__ZN16ccMolOrMstSourceD2Ev
00000000005f014c	bl	___clang_call_terminate
```

### `ccMolSource::Natch(int) const`

- **符号原名**：`__ZNK11ccMolSource5NatchEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
0000000000607d18	stp	x20, x19, [sp, #-0x20]!
0000000000607d1c	stp	x29, x30, [sp, #0x10]
0000000000607d20	add	x29, sp, #0x10
0000000000607d24	mov	x19, x1
0000000000607d28	ldr	x0, [x0, #0x448]
0000000000607d2c	mov	w1, #0x20
0000000000607d30	mov	w2, #0x10
0000000000607d34	mov	w3, #0x0
0000000000607d38	mov	x4, #0x0
0000000000607d3c	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
0000000000607d40	ldr	x8, [x0, #0x38]
0000000000607d44	mov	w9, #0x38
0000000000607d48	smull	x9, w19, w9
0000000000607d4c	ldr	w0, [x8, x9]
0000000000607d50	ldp	x29, x30, [sp, #0x10]
0000000000607d54	ldp	x20, x19, [sp], #0x20
0000000000607d58	ret
```

### `ccMolSource::GetValence(int) const`

- **符号原名**：`__ZNK11ccMolSource10GetValenceEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
0000000000607f7c	stp	x20, x19, [sp, #-0x20]!
0000000000607f80	stp	x29, x30, [sp, #0x10]
0000000000607f84	add	x29, sp, #0x10
0000000000607f88	mov	x19, x1
0000000000607f8c	ldr	x0, [x0, #0x448]
0000000000607f90	bl	__ZNK10ccMolecule14GetValenceInfoEv
0000000000607f94	ldr	x8, [x0, #0x30]
0000000000607f98	ldr	w8, [x8, w19, sxtw #2]
0000000000607f9c	ldr	x9, [x0, #0x60]
0000000000607fa0	ldrb	w9, [x9, w19, sxtw]
0000000000607fa4	add	w0, w8, w9, lsr #4
0000000000607fa8	ldp	x29, x30, [sp, #0x10]
0000000000607fac	ldp	x20, x19, [sp], #0x20
0000000000607fb0	ret
```

### `ccMolSource::AIsInRing(int) const`

- **符号原名**：`__ZNK11ccMolSource9AIsInRingEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
0000000000607b04	stp	x20, x19, [sp, #-0x20]!
0000000000607b08	stp	x29, x30, [sp, #0x10]
0000000000607b0c	add	x29, sp, #0x10
0000000000607b10	mov	x19, x1
0000000000607b14	ldr	x0, [x0, #0x448]
0000000000607b18	mov	w1, #0x0
0000000000607b1c	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
0000000000607b20	add	x0, x0, #0x468
0000000000607b24	mov	x1, x19
0000000000607b28	ldp	x29, x30, [sp, #0x10]
0000000000607b2c	ldp	x20, x19, [sp], #0x20
0000000000607b30	b	__ZNK5ccSet5IsMemEi
```

### `ccMolSource::BIsInRing(int) const`

- **符号原名**：`__ZNK11ccMolSource9BIsInRingEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
0000000000607b34	stp	x20, x19, [sp, #-0x20]!
0000000000607b38	stp	x29, x30, [sp, #0x10]
0000000000607b3c	add	x29, sp, #0x10
0000000000607b40	mov	x19, x1
0000000000607b44	ldr	x0, [x0, #0x448]
0000000000607b48	mov	w1, #0x0
0000000000607b4c	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
0000000000607b50	add	x0, x0, #0x4c0
0000000000607b54	mov	x1, x19
0000000000607b58	ldp	x29, x30, [sp, #0x10]
0000000000607b5c	ldp	x20, x19, [sp], #0x20
0000000000607b60	b	__ZNK5ccSet5IsMemEi
```

### `ccMolSource::IsEWG(int) const`

- **符号原名**：`__ZNK11ccMolSource5IsEWGEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
00000000006083d4	stp	x20, x19, [sp, #-0x20]!
00000000006083d8	stp	x29, x30, [sp, #0x10]
00000000006083dc	add	x29, sp, #0x10
00000000006083e0	mov	x19, x1
00000000006083e4	mov	x20, x0
00000000006083e8	bl	__ZNK11ccMolSource35ConstructSpecialAtomSetsIfNecessaryEv
00000000006083ec	ldr	x8, [x20, #0x470]
00000000006083f0	add	x0, x8, #0x8
00000000006083f4	mov	x1, x19
00000000006083f8	ldp	x29, x30, [sp, #0x10]
00000000006083fc	ldp	x20, x19, [sp], #0x20
0000000000608400	b	__ZNK5ccSet5IsMemEi
```

### `ccMolSource::IsEDG(int) const`

- **符号原名**：`__ZNK11ccMolSource5IsEDGEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
0000000000608404	stp	x20, x19, [sp, #-0x20]!
0000000000608408	stp	x29, x30, [sp, #0x10]
000000000060840c	add	x29, sp, #0x10
0000000000608410	mov	x19, x1
0000000000608414	mov	x20, x0
0000000000608418	bl	__ZNK11ccMolSource35ConstructSpecialAtomSetsIfNecessaryEv
000000000060841c	ldr	x8, [x20, #0x470]
0000000000608420	add	x0, x8, #0x60
0000000000608424	mov	x1, x19
0000000000608428	ldp	x29, x30, [sp, #0x10]
000000000060842c	ldp	x20, x19, [sp], #0x20
0000000000608430	b	__ZNK5ccSet5IsMemEi
```

### `ccMolSource::GetAtomsObjectType(int) const`

- **符号原名**：`__ZNK11ccMolSource18GetAtomsObjectTypeEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
0000000000608060	stp	x29, x30, [sp, #-0x10]!
0000000000608064	mov	x29, sp
0000000000608068	ldr	x0, [x0, #0x448]
000000000060806c	ldr	x8, [x0]
0000000000608070	ldr	x8, [x8, #0x198]
0000000000608074	blr	x8
0000000000608078	ldr	x8, [x0]
000000000060807c	ldr	x1, [x8, #0x18]
0000000000608080	ldp	x29, x30, [sp], #0x10
0000000000608084	br	x1
```

### `ccMolSource::GetStoichiometryOfAtom(int) const`

- **符号原名**：`__ZNK11ccMolSource22GetStoichiometryOfAtomEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
0000000000608288	stp	x20, x19, [sp, #-0x20]!
000000000060828c	stp	x29, x30, [sp, #0x10]
0000000000608290	add	x29, sp, #0x10
0000000000608294	mov	x19, x1
0000000000608298	ldr	x0, [x0, #0x458]
000000000060829c	bl	__ZNK5ccAdj11GetFragInfoEv
00000000006082a0	mov	x1, x19
00000000006082a4	ldp	x29, x30, [sp, #0x10]
00000000006082a8	ldp	x20, x19, [sp], #0x20
00000000006082ac	b	__ZNK10ccFragInfo21GetAtomsStoichiometryEi
```

### `ccMolSource::IsAromatic(int) const`

- **符号原名**：`__ZNK11ccMolSource10IsAromaticEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
00000000006082f4	stp	x20, x19, [sp, #-0x20]!
00000000006082f8	stp	x29, x30, [sp, #0x10]
00000000006082fc	add	x29, sp, #0x10
0000000000608300	mov	x19, x1
0000000000608304	ldr	x0, [x0, #0x448]
0000000000608308	bl	__ZNK10ccMolecule18GetAromaticityInfoEv
000000000060830c	mov	x1, x19
0000000000608310	ldp	x29, x30, [sp, #0x10]
0000000000608314	ldp	x20, x19, [sp], #0x20
0000000000608318	b	__ZNK17ccAromaticityInfo14IsAtomAromaticEi
```

### `ccMolSource::HasAStereo() const`

- **符号原名**：`__ZNK11ccMolSource10HasAStereoEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
0000000000607b78	stp	x29, x30, [sp, #-0x10]!
0000000000607b7c	mov	x29, sp
0000000000607b80	ldr	x0, [x0, #0x448]
0000000000607b84	bl	__ZNK10ccMolecule9GetStereoEv
0000000000607b88	ldr	w8, [x0, #0x88]
0000000000607b8c	cmn	w8, #0x1
0000000000607b90	cset	w0, ne
0000000000607b94	ldp	x29, x30, [sp], #0x10
0000000000607b98	ret
```

### `ccMolSource::HasBStereo() const`

- **符号原名**：`__ZNK11ccMolSource10HasBStereoEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
0000000000607b9c	stp	x29, x30, [sp, #-0x10]!
0000000000607ba0	mov	x29, sp
0000000000607ba4	ldr	x0, [x0, #0x448]
0000000000607ba8	bl	__ZNK10ccMolecule9GetStereoEv
0000000000607bac	ldr	w8, [x0, #0x218]
0000000000607bb0	cmn	w8, #0x1
0000000000607bb4	cset	w0, ne
0000000000607bb8	ldp	x29, x30, [sp], #0x10
0000000000607bbc	ret
```

### `ccMolSource::GetAtm1(int) const`

- **符号原名**：`__ZNK11ccMolSource7GetAtm1Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
0000000000607bc0	stp	x29, x30, [sp, #-0x10]!
0000000000607bc4	mov	x29, sp
0000000000607bc8	ldr	x0, [x0, #0x448]
0000000000607bcc	ldr	x8, [x0]
0000000000607bd0	ldr	x8, [x8, #0x1a8]
0000000000607bd4	blr	x8
0000000000607bd8	ldr	w0, [x0, #0x14]
0000000000607bdc	ldp	x29, x30, [sp], #0x10
0000000000607be0	ret
```

### `ccMolSource::GetAtm2(int) const`

- **符号原名**：`__ZNK11ccMolSource7GetAtm2Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
0000000000607be4	stp	x29, x30, [sp, #-0x10]!
0000000000607be8	mov	x29, sp
0000000000607bec	ldr	x0, [x0, #0x448]
0000000000607bf0	ldr	x8, [x0]
0000000000607bf4	ldr	x8, [x8, #0x1a8]
0000000000607bf8	blr	x8
0000000000607bfc	ldr	w0, [x0, #0x18]
0000000000607c00	ldp	x29, x30, [sp], #0x10
0000000000607c04	ret
```

### `ccMolSource::AType(int) const`

- **符号原名**：`__ZNK11ccMolSource5ATypeEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
0000000000607cd0	stp	x29, x30, [sp, #-0x10]!
0000000000607cd4	mov	x29, sp
0000000000607cd8	ldr	x0, [x0, #0x448]
0000000000607cdc	ldr	x8, [x0]
0000000000607ce0	ldr	x8, [x8, #0x198]
0000000000607ce4	blr	x8
0000000000607ce8	ldr	w0, [x0, #0x14]
0000000000607cec	ldp	x29, x30, [sp], #0x10
0000000000607cf0	ret
```

### `ccMolSource::ACharge(int) const`

- **符号原名**：`__ZNK11ccMolSource7AChargeEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
0000000000607cf4	stp	x29, x30, [sp, #-0x10]!
0000000000607cf8	mov	x29, sp
0000000000607cfc	ldr	x0, [x0, #0x448]
0000000000607d00	ldr	x8, [x0]
0000000000607d04	ldr	x8, [x8, #0x198]
0000000000607d08	blr	x8
0000000000607d0c	ldr	w0, [x0, #0x30]
0000000000607d10	ldp	x29, x30, [sp], #0x10
0000000000607d14	ret
```

### `ccMolSource::BType(int) const`

- **符号原名**：`__ZNK11ccMolSource5BTypeEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
0000000000607da8	stp	x29, x30, [sp, #-0x10]!
0000000000607dac	mov	x29, sp
0000000000607db0	ldr	x0, [x0, #0x448]
0000000000607db4	ldr	x8, [x0]
0000000000607db8	ldr	x8, [x8, #0x1a8]
0000000000607dbc	blr	x8
0000000000607dc0	ldr	w0, [x0, #0x1c]
0000000000607dc4	ldp	x29, x30, [sp], #0x10
0000000000607dc8	ret
```

### `ccMolSource::GetRadical(int) const`

- **符号原名**：`__ZNK11ccMolSource10GetRadicalEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
0000000000607dcc	stp	x29, x30, [sp, #-0x10]!
0000000000607dd0	mov	x29, sp
0000000000607dd4	ldr	x0, [x0, #0x448]
0000000000607dd8	ldr	x8, [x0]
0000000000607ddc	ldr	x8, [x8, #0x198]
0000000000607de0	blr	x8
0000000000607de4	ldr	w0, [x0, #0x34]
0000000000607de8	ldp	x29, x30, [sp], #0x10
0000000000607dec	ret
```

### `ccMolSource::Isotope(int) const`

- **符号原名**：`__ZNK11ccMolSource7IsotopeEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
0000000000607df0	stp	x29, x30, [sp, #-0x10]!
0000000000607df4	mov	x29, sp
0000000000607df8	ldr	x0, [x0, #0x448]
0000000000607dfc	ldr	x8, [x0]
0000000000607e00	ldr	x8, [x8, #0x198]
0000000000607e04	blr	x8
0000000000607e08	ldrh	w0, [x0, #0x38]
0000000000607e0c	ldp	x29, x30, [sp], #0x10
0000000000607e10	ret
```

### `ccMolSource::GetIsotopicAbundance(int) const`

- **符号原名**：`__ZNK11ccMolSource20GetIsotopicAbundanceEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
0000000000607e14	stp	x29, x30, [sp, #-0x10]!
0000000000607e18	mov	x29, sp
0000000000607e1c	ldr	x0, [x0, #0x448]
0000000000607e20	ldr	x8, [x0]
0000000000607e24	ldr	x8, [x8, #0x198]
0000000000607e28	blr	x8
0000000000607e2c	ldrh	w0, [x0, #0x3a]
0000000000607e30	ldp	x29, x30, [sp], #0x10
0000000000607e34	ret
```

### `ccMolSource::GetBGStereo(int) const`

- **符号原名**：`__ZNK11ccMolSource11GetBGStereoEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
0000000000607f10	stp	x29, x30, [sp, #-0x10]!
0000000000607f14	mov	x29, sp
0000000000607f18	ldr	x0, [x0, #0x448]
0000000000607f1c	ldr	x8, [x0]
0000000000607f20	ldr	x8, [x8, #0x1a8]
0000000000607f24	blr	x8
0000000000607f28	ldr	w0, [x0, #0x20]
0000000000607f2c	ldp	x29, x30, [sp], #0x10
0000000000607f30	ret
```

### `ccMolSource::GetEnhancedStereoType(int) const`

- **符号原名**：`__ZNK11ccMolSource21GetEnhancedStereoTypeEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
0000000000607f34	stp	x29, x30, [sp, #-0x10]!
0000000000607f38	mov	x29, sp
0000000000607f3c	ldr	x0, [x0, #0x448]
0000000000607f40	ldr	x8, [x0]
0000000000607f44	ldr	x8, [x8, #0x198]
0000000000607f48	blr	x8
0000000000607f4c	ldr	w0, [x0, #0x40]
0000000000607f50	ldp	x29, x30, [sp], #0x10
0000000000607f54	ret
```

