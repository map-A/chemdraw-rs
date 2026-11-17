# 类反汇编规范：`CombiChemEnumeratorImplementation`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：35

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CombiChemEnumeratorImplementation::CombiChemEnumeratorImplementation()` | 75 | Complex |
| `CombiChemEnumeratorImplementation::CombiChemEnumeratorImplementation()` | 1 | Trivial/Inline |
| `CombiChemEnumeratorImplementation::CollectAttachedData()` | 54 | Complex |
| `CombiChemEnumeratorImplementation::CollectSourceFragmentInfo(DocumentMac const&)` | 226 | Complex |
| `CombiChemEnumeratorImplementation::ClearAllData()` | 27 | Medium |
| `CombiChemEnumeratorImplementation::ClearDataFromLastResult()` | 25 | Medium |
| `CombiChemEnumeratorImplementation::ConfigureSettings(DocumentMac const&)` | 95 | Complex |
| `CombiChemEnumeratorImplementation::SetGenericReaction(DocumentMac&)` | 49 | Complex |
| `CombiChemEnumeratorImplementation::SetCandidates(std::__1::vector<CombiChemBase::Reactant, std::__1::allocator<CombiChemBase::Reactant>> const&, unsigned long)` | 710 | Complex |
| `CombiChemEnumeratorImplementation::InvalidOrderOfExecution::InvalidOrderOfExecution()` | 11 | Medium |
| `CombiChemEnumeratorImplementation::InvalidOrderOfExecution::~InvalidOrderOfExecution()` | 1 | Trivial/Inline |
| `CombiChemEnumeratorImplementation::InvalidMapping::~InvalidMapping()` | 1 | Trivial/Inline |
| `CombiChemEnumeratorImplementation::GetTotalProductCount() const` | 30 | Medium |
| `CombiChemEnumeratorImplementation::SetStartOfEnumeration(unsigned long)` | 2 | Trivial/Inline |
| `CombiChemEnumeratorImplementation::ContractALabel(DocumentMac&, unsigned long, double const&, double const&)` | 188 | Complex |
| `CombiChemEnumeratorImplementation::ExtractFragmentInfoFromResult(DocumentMac&)` | 175 | Complex |
| `CombiChemEnumeratorImplementation::PrepareReaction(ccReaction&)` | 52 | Complex |
| `CombiChemEnumeratorImplementation::AddAttachedDataInfoToResult(DocumentMac&)` | 78 | Complex |
| `CombiChemEnumeratorImplementation::ConvertReactionToCDXML(ccReaction const&)` | 288 | Complex |
| `CombiChemEnumeratorImplementation::NextResult(DocumentMac&)` | 75 | Complex |
| `CombiChemEnumeratorImplementation::PrepareDestinationDocument(DocumentMac&)` | 40 | Complex |
| `CombiChemEnumeratorImplementation::EnsureProperDocumentSettings(DocumentMac&)` | 36 | Complex |
| `CombiChemEnumeratorImplementation::FinalizeDestinationDocument(DocumentMac&)` | 73 | Complex |
| `CombiChemEnumeratorImplementation::GetCorrespondences() const` | 104 | Complex |
| `CombiChemEnumeratorImplementation::CorrespondenceInfo::~CorrespondenceInfo()` | 16 | Medium |
| `CombiChemEnumeratorImplementation::SetWantAutonumber(bool)` | 2 | Trivial/Inline |
| `CombiChemEnumeratorImplementation::GetWantAutonumber() const` | 2 | Trivial/Inline |
| `CombiChemEnumeratorImplementation::SetWantNeaten(bool)` | 2 | Trivial/Inline |
| `CombiChemEnumeratorImplementation::GetWantNeaten() const` | 2 | Trivial/Inline |
| `CombiChemEnumeratorImplementation::~CombiChemEnumeratorImplementation()` | 1 | Trivial/Inline |
| `CombiChemEnumeratorImplementation::~CombiChemEnumeratorImplementation()` | 5 | Medium |
| `CombiChemEnumeratorImplementation::InvalidOrderOfExecution::~InvalidOrderOfExecution()` | 5 | Medium |
| `CombiChemEnumeratorImplementation::InvalidMapping::InvalidMapping(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 52 | Complex |
| `CombiChemEnumeratorImplementation::InvalidMapping::~InvalidMapping()` | 5 | Medium |
| `CombiChemEnumeratorImplementation::~CombiChemEnumeratorImplementation()` | 55 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CombiChemEnumeratorImplementation::SetCandidates(std::__1::vector<CombiChemBase::Reactant, std::__1::allocator<CombiChemBase::Reactant>> const&, unsigned long)`

- **符号原名**：`__ZN33CombiChemEnumeratorImplementation13SetCandidatesERKNSt3__16vectorIN13CombiChemBase8ReactantENS0_9allocatorIS3_EEEEm`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：710 行

```asm
0000000000477d94	stp	x28, x27, [sp, #-0x60]!
0000000000477d98	stp	x26, x25, [sp, #0x10]
0000000000477d9c	stp	x24, x23, [sp, #0x20]
0000000000477da0	stp	x22, x21, [sp, #0x30]
0000000000477da4	stp	x20, x19, [sp, #0x40]
0000000000477da8	stp	x29, x30, [sp, #0x50]
0000000000477dac	add	x29, sp, #0x50
0000000000477db0	sub	sp, sp, #0x1d0
0000000000477db4	str	x1, [sp, #0x18]
0000000000477db8	ldrb	w8, [x0, #0x80]
0000000000477dbc	cbnz	w8, 0x478688
0000000000477dc0	mov	x20, x2
0000000000477dc4	mov	x22, x0
0000000000477dc8	bl	__ZNK13CombiChemBase18GetGenericReactionEv
0000000000477dcc	ldp	x9, x8, [x0, #0x1c0]
0000000000477dd0	str	x0, [sp, #0x28]
0000000000477dd4	sub	x8, x8, x9
0000000000477dd8	cmp	x20, x8, asr #3
0000000000477ddc	b.hs	0x478618
0000000000477de0	mov	x0, x22
0000000000477de4	bl	__ZNK13CombiChemBase23GetGenericReactantCountEv
0000000000477de8	cmp	x0, x20
0000000000477dec	b.ls	0x478618
0000000000477df0	ldr	x9, [sp, #0x18]
0000000000477df4	ldp	x26, x8, [x9]
0000000000477df8	sub	x8, x8, x26
0000000000477dfc	lsr	x8, x8, #4
0000000000477e00	mov	w9, #0xaaab
0000000000477e04	movk	w9, #0xaaaa, lsl #16
0000000000477e08	mul	w8, w8, w9
0000000000477e0c	cbz	w8, 0x4783dc
0000000000477e10	mov	w28, #0x0
0000000000477e14	ldr	x8, [sp, #0x28]
0000000000477e18	ldr	x8, [x8, #0x1c0]
0000000000477e1c	ldr	x24, [x8, x20, lsl #3]
0000000000477e20	add	x8, sp, #0xa8
0000000000477e24	add	x21, x8, #0x8
0000000000477e28	add	x9, x22, #0x198
0000000000477e2c	add	x8, x22, #0x100
0000000000477e30	stp	x9, x8, [sp, #0x8]
0000000000477e34	mov	w8, w28
0000000000477e38	str	x8, [sp, #0x20]
0000000000477e3c	mov	w8, #0x30
0000000000477e40	umaddl	x23, w28, w8, x26
0000000000477e44	stp	xzr, xzr, [x21]
0000000000477e48	str	x21, [sp, #0xa8]
0000000000477e4c	ldp	x28, x8, [x23]
0000000000477e50	cmp	x28, x8
0000000000477e54	b.eq	0x4785bc
0000000000477e58	mov	x25, x28
0000000000477e5c	ldr	x27, [x25, #0x18]!
0000000000477e60	mov	x0, x27
0000000000477e64	bl	__ZNK12DocumentBase10AllObjectsEv
0000000000477e68	mov	x19, x0
0000000000477e6c	ldr	x8, [x0]
0000000000477e70	ldr	x8, [x8, #0x10]
0000000000477e74	blr	x8
0000000000477e78	mov	x1, x0
0000000000477e7c	mov	x0, x22
0000000000477e80	bl	__ZNK13CombiChemBase32ClearAssociationMarkersIfPresentERK11CDObjectSetI8CDObjectE
0000000000477e84	add	x8, sp, #0x90
0000000000477e88	mov	x0, x22
0000000000477e8c	mov	x1, x27
0000000000477e90	bl	__ZNK13CombiChemBase31GetAttachedDataInfoFromDocumentERK11DocumentMac
0000000000477e94	ldp	x8, x9, [sp, #0x90]
0000000000477e98	cmp	x8, x9
0000000000477e9c	b.eq	0x477efc
0000000000477ea0	add	x1, sp, #0x90
0000000000477ea4	mov	x0, x22
0000000000477ea8	bl	__ZNK13CombiChemBase16MarkAttachedDataERKNSt3__16vectorINS_16AttachedDataInfoENS0_9allocatorIS2_EEEE
0000000000477eac	ldp	x8, x9, [x22, #0x1a0]
0000000000477eb0	cmp	x8, x9
0000000000477eb4	b.eq	0x477ee4
0000000000477eb8	ldr	x9, [x28, #0x18]
0000000000477ebc	str	x9, [x8]
0000000000477ec0	ldr	x9, [x28, #0x20]
0000000000477ec4	str	x9, [x8, #0x8]
0000000000477ec8	cbz	x9, 0x477ed8
0000000000477ecc	add	x9, x9, #0x8
0000000000477ed0	mov	w10, #0x1
0000000000477ed4	ldadd	x10, x9, [x9]
0000000000477ed8	add	x8, x8, #0x10
0000000000477edc	str	x8, [x22, #0x1a0]
0000000000477ee0	b	0x477ef0
0000000000477ee4	ldr	x0, [sp, #0x8]
0000000000477ee8	mov	x1, x25
0000000000477eec	bl	__ZNSt3__16vectorINS_10shared_ptrI11DocumentMacEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
0000000000477ef0	add	x1, sp, #0x90
0000000000477ef4	mov	x0, x22
0000000000477ef8	bl	__ZN13CombiChemBase19AddAttachedDataInfoERKNSt3__16vectorINS_16AttachedDataInfoENS0_9allocatorIS2_EEEE
0000000000477efc	mov	x0, x19
0000000000477f00	bl	__ZNK11CdSelection20GetCDXDocumentObjectEv
0000000000477f04	add	x8, sp, #0xc0
0000000000477f08	mov	x1, #0x0
0000000000477f0c	mov	x2, #0x0
0000000000477f10	mov	w3, #0x48
0000000000477f14	mov	x4, #0x0
0000000000477f18	mov	x5, #0x0
0000000000477f1c	bl	0x57328c ; symbol stub for: __Z15CdxToCcMoleculePK11CDXDocumentPNSt3__18multimapIi15ccComponentAtomNS2_4lessIiEENS2_9allocatorINS2_4pairIKiS4_EEEEEEPNS3_Ii15ccComponentBondS6_NS7_INS8_IS9_SE_EEEEEEjPNS2_6vectorINS2_12basic_stringIcNS2_11char_traitsIcEENS7_IcEEEENS7_ISO_EEEEPP5ccErr
0000000000477f20	ldr	x19, [sp, #0xc0]
0000000000477f24	ldr	x8, [x19]
0000000000477f28	ldr	x8, [x8, #0x90]
0000000000477f2c	mov	x0, x19
0000000000477f30	mov	w1, #0x1
0000000000477f34	blr	x8
0000000000477f38	movi.2d	v0, #0000000000000000
0000000000477f3c	stp	q0, q0, [sp, #0x70]
0000000000477f40	str	q0, [sp, #0x60]
0000000000477f44	mov	w8, #0x30
0000000000477f48	ldr	x9, [sp, #0x20]
0000000000477f4c	madd	x8, x9, x8, x26
0000000000477f50	add	x1, x8, #0x18
0000000000477f54	add	x0, sp, #0x60
0000000000477f58	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000477f5c	str	w20, [sp, #0xc0]
0000000000477f60	add	x8, sp, #0xc0
0000000000477f64	str	x8, [sp, #0x48]
0000000000477f68	add	x1, sp, #0xc0
0000000000477f6c	add	x3, sp, #0x48
0000000000477f70	add	x4, sp, #0x30
0000000000477f74	ldr	x0, [sp, #0x10]
0000000000477f78	adrp	x2, 515 ; 0x67a000
0000000000477f7c	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000477f80	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIN33CombiChemEnumeratorImplementation15ConstituentInfoENS_9allocatorIS4_EEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000477f84	mov	x25, x0
0000000000477f88	ldr	x26, [x0, #0x30]
0000000000477f8c	ldr	x8, [x0, #0x38]!
0000000000477f90	cmp	x26, x8
0000000000477f94	b.hs	0x477fb0
0000000000477f98	add	x2, sp, #0x60
0000000000477f9c	mov	x1, x26
0000000000477fa0	bl	__ZNSt3__19allocatorIN33CombiChemEnumeratorImplementation15ConstituentInfoEE9constructB8ue170006IS2_JRS2_EEEvPT_DpOT0_
0000000000477fa4	add	x8, x26, #0x30
0000000000477fa8	str	x8, [x25, #0x30]
0000000000477fac	b	0x477fbc
0000000000477fb0	add	x0, x25, #0x28
0000000000477fb4	add	x1, sp, #0x60
0000000000477fb8	bl	__ZNSt3__16vectorIN33CombiChemEnumeratorImplementation15ConstituentInfoENS_9allocatorIS2_EEE24__emplace_back_slow_pathIJRS2_EEEvDpOT_
0000000000477fbc	ldp	x28, x23, [x23]
0000000000477fc0	cmp	x28, x23
0000000000477fc4	b.eq	0x47818c
0000000000477fc8	add	x0, sp, #0xc0
0000000000477fcc	mov	w1, #-0x1
0000000000477fd0	bl	0x5746e4 ; symbol stub for: __ZN5ccSetC1Ei
0000000000477fd4	add	x1, sp, #0xc0
0000000000477fd8	mov	x0, x28
0000000000477fdc	mov	w2, #0x0
0000000000477fe0	mov	w3, #0x0
0000000000477fe4	mov	w4, #-0x1
0000000000477fe8	bl	0x5746cc ; symbol stub for: __ZN5ccSet9TextToSetERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERS_bbi
0000000000477fec	cbz	w0, 0x47858c
0000000000477ff0	ldr	w8, [sp, #0x110]
0000000000477ff4	cmn	w8, #0x1
0000000000477ff8	b.eq	0x47858c
0000000000477ffc	ldr	w25, [sp, #0x114]
0000000000478000	tbz	w25, #0x1f, 0x478014
0000000000478004	add	x0, sp, #0xc0
0000000000478008	bl	0x575170 ; symbol stub for: __ZNK5ccSet14CountTotalBitsEv
000000000047800c	mov	x25, x0
0000000000478010	str	w0, [sp, #0x114]
0000000000478014	ldr	x8, [x19]
0000000000478018	ldr	x8, [x8, #0x130]
000000000047801c	mov	x0, x19
0000000000478020	blr	x8
0000000000478024	cmp	w25, w0
0000000000478028	b.gt	0x47858c
000000000047802c	ldp	x9, x8, [x28, #0x28]
0000000000478030	cmp	x8, x9
0000000000478034	b.eq	0x4780cc
0000000000478038	mov	x25, #0x0
000000000047803c	ldr	x8, [x24]
0000000000478040	ldr	x8, [x8, #0x130]
0000000000478044	mov	x0, x24
0000000000478048	blr	x8
000000000047804c	cmp	x25, w0, sxtw
0000000000478050	b.hs	0x4783fc
0000000000478054	ldr	x8, [x24]
0000000000478058	ldr	x8, [x8, #0x190]
000000000047805c	mov	x0, x24
0000000000478060	mov	x1, x25
0000000000478064	blr	x8
0000000000478068	bl	0x575248 ; symbol stub for: __ZNK8ccObject20GetAssociationMarkerEv
000000000047806c	mov	x27, x0
0000000000478070	cbz	w0, 0x4780b8
0000000000478074	ldr	x8, [x28, #0x28]
0000000000478078	ldr	w26, [x8, x25, lsl #2]
000000000047807c	cmn	w26, #0x1
0000000000478080	b.eq	0x4780b8
0000000000478084	ldr	x8, [x19]
0000000000478088	ldr	x8, [x8, #0x130]
000000000047808c	mov	x0, x19
0000000000478090	blr	x8
0000000000478094	cmp	w26, w0
0000000000478098	b.ge	0x4784c4
000000000047809c	ldr	x8, [x19]
00000000004780a0	ldr	x8, [x8, #0x190]
00000000004780a4	mov	x0, x19
00000000004780a8	mov	x1, x26
00000000004780ac	blr	x8
00000000004780b0	mov	x1, x27
00000000004780b4	bl	0x5748ac ; symbol stub for: __ZN8ccObject20SetAssociationMarkerEj
00000000004780b8	add	x25, x25, #0x1
00000000004780bc	ldp	x9, x8, [x28, #0x28]
00000000004780c0	sub	x8, x8, x9
00000000004780c4	cmp	x25, x8, asr #2
00000000004780c8	b.lo	0x47803c
00000000004780cc	ldp	x9, x8, [x28, #0x40]
00000000004780d0	cmp	x8, x9
00000000004780d4	b.eq	0x47816c
00000000004780d8	mov	x25, #0x0
00000000004780dc	ldr	x8, [x24]
00000000004780e0	ldr	x8, [x8, #0x138]
00000000004780e4	mov	x0, x24
00000000004780e8	blr	x8
00000000004780ec	cmp	x25, w0, sxtw
00000000004780f0	b.hs	0x478460
00000000004780f4	ldr	x8, [x24]
00000000004780f8	ldr	x8, [x8, #0x1a0]
00000000004780fc	mov	x0, x24
0000000000478100	mov	x1, x25
0000000000478104	blr	x8
0000000000478108	bl	0x575248 ; symbol stub for: __ZNK8ccObject20GetAssociationMarkerEv
000000000047810c	mov	x27, x0
0000000000478110	cbz	w0, 0x478158
0000000000478114	ldr	x8, [x28, #0x40]
0000000000478118	ldr	w26, [x8, x25, lsl #2]
000000000047811c	cmn	w26, #0x1
0000000000478120	b.eq	0x478158
0000000000478124	ldr	x8, [x19]
0000000000478128	ldr	x8, [x8, #0x138]
000000000047812c	mov	x0, x19
0000000000478130	blr	x8
0000000000478134	cmp	w26, w0
0000000000478138	b.ge	0x478528
000000000047813c	ldr	x8, [x19]
0000000000478140	ldr	x8, [x8, #0x1a0]
0000000000478144	mov	x0, x19
0000000000478148	mov	x1, x26
000000000047814c	blr	x8
0000000000478150	mov	x1, x27
0000000000478154	bl	0x5748ac ; symbol stub for: __ZN8ccObject20SetAssociationMarkerEj
0000000000478158	add	x25, x25, #0x1
000000000047815c	ldp	x9, x8, [x28, #0x40]
0000000000478160	sub	x8, x8, x9
0000000000478164	cmp	x25, x8, asr #2
0000000000478168	b.lo	0x4780dc
000000000047816c	add	x0, sp, #0xa8
0000000000478170	mov	x1, x28
0000000000478174	mov	x2, x28
0000000000478178	bl	__ZNSt3__16__treeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE25__emplace_unique_key_argsIS6_JRKS6_EEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
; ... (truncated 460 instructions)
```

### `CombiChemEnumeratorImplementation::ConvertReactionToCDXML(ccReaction const&)`

- **符号原名**：`__ZN33CombiChemEnumeratorImplementation22ConvertReactionToCDXMLERK10ccReaction`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：288 行

```asm
0000000000479140	stp	x28, x27, [sp, #-0x60]!
0000000000479144	stp	x26, x25, [sp, #0x10]
0000000000479148	stp	x24, x23, [sp, #0x20]
000000000047914c	stp	x22, x21, [sp, #0x30]
0000000000479150	stp	x20, x19, [sp, #0x40]
0000000000479154	stp	x29, x30, [sp, #0x50]
0000000000479158	add	x29, sp, #0x50
000000000047915c	sub	sp, sp, #0x1f0
0000000000479160	mov	x22, x1
0000000000479164	mov	x21, x0
0000000000479168	str	x8, [sp, #0x8]
000000000047916c	mov	w19, #0x1
0000000000479170	add	x0, sp, #0x10
0000000000479174	mov	w2, #0x1
0000000000479178	bl	0x574744 ; symbol stub for: __ZN6CdxMolC1EPK20ccMoleculeOrReaction17TransferOwnership
000000000047917c	strh	w19, [sp, #0xa8]
0000000000479180	add	x0, sp, #0x10
0000000000479184	mov	w1, #0x1
0000000000479188	mov	w2, #0x0
000000000047918c	bl	0x574738 ; symbol stub for: __ZN6CdxMol3CdxEbi
0000000000479190	mov	x20, x0
0000000000479194	cbz	x0, 0x479484
0000000000479198	add	x0, sp, #0x10
000000000047919c	bl	0x5751c4 ; symbol stub for: __ZNK6CdxMol18CreateMapIfMissingEv
00000000004791a0	ldp	x27, x28, [x22, #0xb8]
00000000004791a4	cmp	x27, x28
00000000004791a8	b.eq	0x479330
00000000004791ac	add	x8, sp, #0x10
00000000004791b0	add	x19, x8, #0x38
00000000004791b4	add	x22, x21, #0x118
00000000004791b8	add	x8, x21, #0x128
00000000004791bc	str	x8, [sp]
00000000004791c0	adrp	x24, 513 ; 0x67a000
00000000004791c4	ldr	x24, [x24, #0x8e8] ; literal pool symbol address: __ZTI9CDXObject
00000000004791c8	adrp	x25, 513 ; 0x67a000
00000000004791cc	ldr	x25, [x25, #0x8a0] ; literal pool symbol address: __ZTI7CDXPage
00000000004791d0	ldr	x13, [sp, #0x48]
00000000004791d4	cbz	x13, 0x479324
00000000004791d8	ldr	x8, [x27]
00000000004791dc	mov	x9, x19
00000000004791e0	mov	x10, x13
00000000004791e4	mov	x11, x9
00000000004791e8	ldr	x12, [x13, #0x20]
00000000004791ec	add	x9, x13, #0x8
00000000004791f0	cmp	x12, x8
00000000004791f4	csel	x13, x9, x13, lo
00000000004791f8	csel	x9, x11, x10, lo
00000000004791fc	ldr	x13, [x13]
0000000000479200	cbnz	x13, 0x4791e0
0000000000479204	cmp	x9, x19
0000000000479208	b.eq	0x479324
000000000047920c	cmp	x12, x8
0000000000479210	csel	x10, x11, x10, lo
0000000000479214	ldr	x10, [x10, #0x20]
0000000000479218	cmp	x8, x10
000000000047921c	b.lo	0x479324
0000000000479220	ldp	x8, x9, [x9, #0x28]
0000000000479224	cmp	x8, x9
0000000000479228	b.eq	0x479324
000000000047922c	ldr	w1, [x8]
0000000000479230	mov	x0, x20
0000000000479234	bl	0x575284 ; symbol stub for: __ZNK9CDXObject17FindByIDRecursiveEi
0000000000479238	mov	x26, x0
000000000047923c	cbz	x0, 0x479288
0000000000479240	mov	x0, x26
0000000000479244	mov	x1, x24
0000000000479248	mov	x2, x25
000000000047924c	mov	x3, #0x0
0000000000479250	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000479254	cbz	x0, 0x479260
0000000000479258	mov	w26, #0x0
000000000047925c	b	0x479288
0000000000479260	mov	x23, x26
0000000000479264	ldr	x26, [x26, #0x28]
0000000000479268	cbz	x26, 0x479284
000000000047926c	mov	x0, x26
0000000000479270	mov	x1, x24
0000000000479274	mov	x2, x25
0000000000479278	mov	x3, #0x0
000000000047927c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000479280	cbz	x0, 0x479260
0000000000479284	ldr	w26, [x23, #0x8]
0000000000479288	ldp	x9, x8, [x21, #0x120]
000000000047928c	cmp	x9, x8
0000000000479290	b.eq	0x4792a0
0000000000479294	str	w26, [x9], #0x4
0000000000479298	str	x9, [x21, #0x120]
000000000047929c	b	0x479324
00000000004792a0	ldr	x0, [x22]
00000000004792a4	sub	x8, x9, x0
00000000004792a8	asr	x23, x8, #2
00000000004792ac	add	x10, x23, #0x1
00000000004792b0	lsr	x11, x10, #62
00000000004792b4	cbnz	x11, 0x4794e8
00000000004792b8	asr	x11, x8, #1
00000000004792bc	cmp	x11, x10
00000000004792c0	csel	x10, x11, x10, hi
00000000004792c4	mov	x11, #0x7ffffffffffffffc
00000000004792c8	cmp	x8, x11
00000000004792cc	mov	x8, #0x3fffffffffffffff
00000000004792d0	csel	x1, x10, x8, lo
00000000004792d4	cbz	x1, 0x4792ec
00000000004792d8	ldr	x0, [sp]
00000000004792dc	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000004792e0	mov	x8, x0
00000000004792e4	ldp	x0, x9, [x21, #0x118]
00000000004792e8	b	0x4792f0
00000000004792ec	mov	x8, #0x0
00000000004792f0	add	x10, x8, x23, lsl #2
00000000004792f4	mov	x11, x10
00000000004792f8	str	w26, [x11], #0x4
00000000004792fc	cmp	x9, x0
0000000000479300	b.eq	0x479310
0000000000479304	ldr	w12, [x9, #-0x4]!
0000000000479308	str	w12, [x10, #-0x4]!
000000000047930c	b	0x4792fc
0000000000479310	add	x8, x8, x1, lsl #2
0000000000479314	stp	x10, x11, [x21, #0x118]
0000000000479318	str	x8, [x21, #0x128]
000000000047931c	cbz	x0, 0x479324
0000000000479320	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000479324	add	x27, x27, #0x8
0000000000479328	cmp	x27, x28
000000000047932c	b.ne	0x4791d0
0000000000479330	add	x0, sp, #0xe0
0000000000479334	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
0000000000479338	adrp	x1, 412 ; 0x615000
000000000047933c	add	x1, x1, #0x99a ; literal pool for: "<?xml version=\"1.0\" encoding=\"UTF-8\" ?>"
0000000000479340	add	x0, sp, #0xe0
0000000000479344	mov	w2, #0x27
0000000000479348	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000047934c	mov	x21, x0
0000000000479350	add	x19, sp, #0xc8
0000000000479354	add	x8, sp, #0xc8
0000000000479358	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
000000000047935c	ldrb	w8, [sp, #0xdf]
0000000000479360	sxtb	w9, w8
0000000000479364	ldp	x10, x11, [sp, #0xc8]
0000000000479368	cmp	w9, #0x0
000000000047936c	csel	x1, x10, x19, lt
0000000000479370	csel	x2, x11, x8, lt
0000000000479374	mov	x0, x21
0000000000479378	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000047937c	adrp	x1, 412 ; 0x615000
0000000000479380	add	x1, x1, #0x9c2 ; literal pool for: "<!DOCTYPE CDXML SYSTEM \"https://static.chemistry.revvitycloud.com/cdxml/CDXML.dtd\" >"
0000000000479384	mov	w2, #0x54
0000000000479388	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000047938c	mov	x21, x0
0000000000479390	add	x19, sp, #0xb0
0000000000479394	add	x8, sp, #0xb0
0000000000479398	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
000000000047939c	ldrb	w8, [sp, #0xc7]
00000000004793a0	sxtb	w9, w8
00000000004793a4	ldp	x10, x11, [sp, #0xb0]
00000000004793a8	cmp	w9, #0x0
00000000004793ac	csel	x1, x10, x19, lt
00000000004793b0	csel	x2, x11, x8, lt
00000000004793b4	mov	x0, x21
00000000004793b8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004793bc	ldrsb	w8, [sp, #0xc7]
00000000004793c0	tbz	w8, #0x1f, 0x4793cc
00000000004793c4	ldr	x0, [sp, #0xb0]
00000000004793c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004793cc	ldrsb	w8, [sp, #0xdf]
00000000004793d0	tbz	w8, #0x1f, 0x4793dc
00000000004793d4	ldr	x0, [sp, #0xc8]
00000000004793d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004793dc	add	x19, sp, #0xe0
00000000004793e0	str	x19, [sp, #0xc8]
00000000004793e4	add	x1, sp, #0xc8
00000000004793e8	mov	x0, x20
00000000004793ec	bl	0x57529c ; symbol stub for: __ZNK9CDXObject8XMLWriteER11XMLDataSink
00000000004793f0	add	x20, x19, #0x8
00000000004793f4	ldr	x8, [sp, #0x8]
00000000004793f8	mov	x0, x20
00000000004793fc	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
0000000000479400	adrp	x19, 513 ; 0x67a000
0000000000479404	ldr	x19, [x19, #0x9f0] ; literal pool symbol address: __ZTTNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
0000000000479408	ldr	x8, [x19]
000000000047940c	str	x8, [sp, #0xe0]
0000000000479410	ldr	x9, [x19, #0x18]
0000000000479414	ldur	x8, [x8, #-0x18]
0000000000479418	add	x21, sp, #0xe0
000000000047941c	str	x9, [x21, x8]
0000000000479420	adrp	x8, 513 ; 0x67a000
0000000000479424	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
0000000000479428	add	x8, x8, #0x10
000000000047942c	str	x8, [sp, #0xe8]
0000000000479430	ldrsb	w8, [sp, #0x13f]
0000000000479434	tbz	w8, #0x1f, 0x479440
0000000000479438	ldr	x0, [sp, #0x128]
000000000047943c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000479440	mov	x0, x20
0000000000479444	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
0000000000479448	add	x1, x19, #0x8
000000000047944c	add	x0, sp, #0xe0
0000000000479450	bl	0x57568c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
0000000000479454	add	x0, x21, #0x70
0000000000479458	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000047945c	add	x0, sp, #0x10
0000000000479460	bl	__ZN14CdxMol_WrapperD2Ev
0000000000479464	add	sp, sp, #0x1f0
0000000000479468	ldp	x29, x30, [sp, #0x50]
000000000047946c	ldp	x20, x19, [sp, #0x40]
0000000000479470	ldp	x22, x21, [sp, #0x30]
0000000000479474	ldp	x24, x23, [sp, #0x20]
0000000000479478	ldp	x26, x25, [sp, #0x10]
000000000047947c	ldp	x28, x27, [sp], #0x60
0000000000479480	ret
0000000000479484	mov	w0, #0x20
0000000000479488	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000047948c	mov	x20, x0
0000000000479490	adrp	x1, 443 ; 0x634000
0000000000479494	add	x1, x1, #0x33 ; literal pool for: "doc"
0000000000479498	add	x0, sp, #0xe0
000000000047949c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004794a0	adrp	x1, 443 ; 0x634000
00000000004794a4	add	x1, x1, #0x8e6 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/CombiChemEnumeratorImplementation.cpp"
00000000004794a8	add	x0, sp, #0xc8
00000000004794ac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004794b0	mov	w21, #0x1
00000000004794b4	add	x1, sp, #0xe0
00000000004794b8	add	x2, sp, #0xc8
00000000004794bc	mov	x0, x20
00000000004794c0	mov	w3, #0x25a
00000000004794c4	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000004794c8	mov	w21, #0x0
00000000004794cc	adrp	x1, 513 ; 0x67a000
00000000004794d0	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000004794d4	adrp	x2, 512 ; 0x679000
00000000004794d8	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000004794dc	mov	x0, x20
00000000004794e0	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000004794e4	b	0x4794f0
00000000004794e8	mov	x0, x22
00000000004794ec	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
00000000004794f0	brk	#0x1
00000000004794f4	mov	x19, x0
00000000004794f8	ldrsb	w8, [sp, #0xdf]
00000000004794fc	tbz	w8, #0x1f, 0x479508
0000000000479500	ldr	x0, [sp, #0xc8]
0000000000479504	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000479508	ldrsb	w8, [sp, #0xf7]
000000000047950c	tbz	w8, #0x1f, 0x479520
0000000000479510	ldr	x0, [sp, #0xe0]
0000000000479514	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000479518	tbnz	w21, #0x0, 0x479544
000000000047951c	b	0x4795b0
0000000000479520	cbnz	w21, 0x479544
0000000000479524	b	0x4795b0
; ... (truncated 38 instructions)
```

### `CombiChemEnumeratorImplementation::CollectSourceFragmentInfo(DocumentMac const&)`

- **符号原名**：`__ZN33CombiChemEnumeratorImplementation25CollectSourceFragmentInfoERK11DocumentMac`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：226 行

```asm
00000000004775d0	sub	sp, sp, #0x70
00000000004775d4	stp	x28, x27, [sp, #0x10]
00000000004775d8	stp	x26, x25, [sp, #0x20]
00000000004775dc	stp	x24, x23, [sp, #0x30]
00000000004775e0	stp	x22, x21, [sp, #0x40]
00000000004775e4	stp	x20, x19, [sp, #0x50]
00000000004775e8	stp	x29, x30, [sp, #0x60]
00000000004775ec	add	x29, sp, #0x60
00000000004775f0	mov	x20, x1
00000000004775f4	mov	x19, x0
00000000004775f8	ldr	x0, [x0, #0x10]
00000000004775fc	bl	__ZNK14RxnInterpreter10GetSchemesEv
0000000000477600	ldr	x8, [x0]
0000000000477604	ldr	x23, [x8, #0x8]
0000000000477608	mov	x0, x19
000000000047760c	bl	__ZNK13CombiChemBase21GetTotalFragmentCountEv
0000000000477610	cbz	x0, 0x47784c
0000000000477614	mov	x22, #0x0
0000000000477618	add	x21, x19, #0x88
000000000047761c	add	x8, x19, #0x98
0000000000477620	str	x8, [sp, #0x8]
0000000000477624	adrp	x24, 540 ; 0x693000
0000000000477628	add	x24, x24, #0x818
000000000047762c	add	x27, x19, #0xb8
0000000000477630	mov	x0, x19
0000000000477634	mov	x1, x22
0000000000477638	bl	__ZNK13CombiChemBase20GetFragmentIDOfIndexEm
000000000047763c	mov	x25, x0
0000000000477640	ldp	x9, x8, [x19, #0x90]
0000000000477644	cmp	x9, x8
0000000000477648	b.hs	0x477658
000000000047764c	str	w25, [x9], #0x4
0000000000477650	str	x9, [x19, #0x90]
0000000000477654	b	0x4776e0
0000000000477658	ldr	x0, [x21]
000000000047765c	sub	x10, x9, x0
0000000000477660	asr	x26, x10, #2
0000000000477664	add	x10, x26, #0x1
0000000000477668	lsr	x11, x10, #62
000000000047766c	cbnz	x11, 0x477948
0000000000477670	sub	x8, x8, x0
0000000000477674	asr	x11, x8, #1
0000000000477678	cmp	x11, x10
000000000047767c	csel	x10, x11, x10, hi
0000000000477680	mov	x11, #0x7ffffffffffffffc
0000000000477684	cmp	x8, x11
0000000000477688	mov	x8, #0x3fffffffffffffff
000000000047768c	csel	x1, x10, x8, lo
0000000000477690	cbz	x1, 0x4776a8
0000000000477694	ldr	x0, [sp, #0x8]
0000000000477698	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000047769c	mov	x8, x0
00000000004776a0	ldp	x0, x9, [x19, #0x88]
00000000004776a4	b	0x4776ac
00000000004776a8	mov	x8, #0x0
00000000004776ac	add	x10, x8, x26, lsl #2
00000000004776b0	mov	x11, x10
00000000004776b4	str	w25, [x11], #0x4
00000000004776b8	cmp	x9, x0
00000000004776bc	b.eq	0x4776cc
00000000004776c0	ldr	w12, [x9, #-0x4]!
00000000004776c4	str	w12, [x10, #-0x4]!
00000000004776c8	b	0x4776b8
00000000004776cc	add	x8, x8, x1, lsl #2
00000000004776d0	stp	x10, x11, [x19, #0x88]
00000000004776d4	str	x8, [x19, #0x98]
00000000004776d8	cbz	x0, 0x4776e0
00000000004776dc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004776e0	mov	x0, x27
00000000004776e4	adrp	x1, 413 ; 0x614000
00000000004776e8	add	x1, x1, #0xcff ; literal pool for: ""
00000000004776ec	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE12emplace_backIJRA1_KcEEERS6_DpOT_
00000000004776f0	ldp	x10, x8, [x23, #0x60]
00000000004776f4	cmp	x10, x8
00000000004776f8	b.eq	0x477728
00000000004776fc	ldr	x9, [x21]
0000000000477700	ldr	w9, [x9, x22, lsl #2]
0000000000477704	add	x10, x10, #0x8
0000000000477708	ldur	x11, [x10, #-0x8]
000000000047770c	ldr	w11, [x11, #0x2c]
0000000000477710	cmp	w11, w9
0000000000477714	cset	w25, eq
0000000000477718	ccmp	x10, x8, #0x4, ne
000000000047771c	add	x10, x10, #0x8
0000000000477720	b.ne	0x477708
0000000000477724	b	0x47772c
0000000000477728	mov	w25, #0x0
000000000047772c	ldp	x8, x9, [x23, #0x78]
0000000000477730	ldr	x10, [x21]
0000000000477734	ldr	w1, [x10, x22, lsl #2]
0000000000477738	cmp	x8, x9
000000000047773c	b.eq	0x47775c
0000000000477740	ldr	x10, [x8]
0000000000477744	ldr	w10, [x10, #0x2c]
0000000000477748	cmp	w10, w1
000000000047774c	b.eq	0x477758
0000000000477750	add	x8, x8, #0x8
0000000000477754	b	0x477738
0000000000477758	mov	w25, #0x1
000000000047775c	mov	x0, x20
0000000000477760	bl	__ZNK12DocumentBase13GetObjectByIDEi
0000000000477764	cbz	x0, 0x477818
0000000000477768	mov	x1, x24
000000000047776c	adrp	x2, 556 ; 0x6a3000
0000000000477770	add	x2, x2, #0xc78
0000000000477774	mov	x3, #0x0
0000000000477778	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000047777c	cmp	x0, #0x0
0000000000477780	cset	w8, ne
0000000000477784	and	w8, w25, w8
0000000000477788	cmp	w8, #0x1
000000000047778c	b.ne	0x477818
0000000000477790	ldr	w8, [x0, #0x100]
0000000000477794	cmp	w8, #0x2
0000000000477798	b.gt	0x477818
000000000047779c	ldr	x26, [x0, #0xf0]
00000000004777a0	add	x28, x0, #0xf8
00000000004777a4	cmp	x26, x28
00000000004777a8	b.eq	0x477818
00000000004777ac	ldr	x0, [x26, #0x20]
00000000004777b0	cbz	x0, 0x4777e0
00000000004777b4	mov	x1, x24
00000000004777b8	adrp	x2, 542 ; 0x695000
00000000004777bc	add	x2, x2, #0xa68
00000000004777c0	mov	x3, #0x0
00000000004777c4	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000004777c8	cbz	x0, 0x4777e0
00000000004777cc	mov	x25, x0
00000000004777d0	ldr	x0, [x0, #0xf8]
00000000004777d4	cbz	x0, 0x4777e0
00000000004777d8	bl	__ZNK6CDText17IsContractedLabelEv
00000000004777dc	cbnz	w0, 0x477830
00000000004777e0	ldr	x9, [x26, #0x8]
00000000004777e4	cbz	x9, 0x4777f8
00000000004777e8	mov	x8, x9
00000000004777ec	ldr	x9, [x9]
00000000004777f0	cbnz	x9, 0x4777e8
00000000004777f4	b	0x47780c
00000000004777f8	ldr	x8, [x26, #0x10]
00000000004777fc	ldr	x9, [x8]
0000000000477800	cmp	x9, x26
0000000000477804	mov	x26, x8
0000000000477808	b.ne	0x4777f8
000000000047780c	mov	x26, x8
0000000000477810	cmp	x8, x28
0000000000477814	b.ne	0x4777ac
0000000000477818	add	x22, x22, #0x1
000000000047781c	mov	x0, x19
0000000000477820	bl	__ZNK13CombiChemBase21GetTotalFragmentCountEv
0000000000477824	cmp	x0, x22
0000000000477828	b.hi	0x477630
000000000047782c	b	0x47784c
0000000000477830	ldr	x8, [x25, #0xf8]
0000000000477834	add	x1, x8, #0xf0
0000000000477838	ldr	x8, [x27]
000000000047783c	mov	w9, #0x18
0000000000477840	madd	x0, x22, x9, x8
0000000000477844	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000477848	b	0x477818
000000000047784c	mov	x0, x19
0000000000477850	bl	__ZNK13CombiChemBase23GetGenericReactantCountEv
0000000000477854	cbz	x0, 0x477928
0000000000477858	mov	x21, #0x0
000000000047785c	add	x20, x19, #0xa0
0000000000477860	add	x22, x19, #0xb0
0000000000477864	mov	x24, #0x7ffffffffffffffc
0000000000477868	mov	x25, #0x3fffffffffffffff
000000000047786c	mov	x0, x19
0000000000477870	mov	x1, x21
0000000000477874	bl	__ZNK13CombiChemBase38GetFragmentIdForGenericReactantOfIndexEm
0000000000477878	mov	x23, x0
000000000047787c	ldp	x9, x8, [x19, #0xa8]
0000000000477880	cmp	x9, x8
0000000000477884	b.hs	0x477894
0000000000477888	str	w23, [x9], #0x4
000000000047788c	str	x9, [x19, #0xa8]
0000000000477890	b	0x477914
0000000000477894	ldr	x0, [x20]
0000000000477898	sub	x10, x9, x0
000000000047789c	asr	x26, x10, #2
00000000004778a0	add	x10, x26, #0x1
00000000004778a4	lsr	x11, x10, #62
00000000004778a8	cbnz	x11, 0x477950
00000000004778ac	sub	x8, x8, x0
00000000004778b0	asr	x11, x8, #1
00000000004778b4	cmp	x11, x10
00000000004778b8	csel	x10, x11, x10, hi
00000000004778bc	cmp	x8, x24
00000000004778c0	csel	x1, x10, x25, lo
00000000004778c4	cbz	x1, 0x4778dc
00000000004778c8	mov	x0, x22
00000000004778cc	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000004778d0	mov	x8, x0
00000000004778d4	ldp	x0, x9, [x19, #0xa0]
00000000004778d8	b	0x4778e0
00000000004778dc	mov	x8, #0x0
00000000004778e0	add	x10, x8, x26, lsl #2
00000000004778e4	mov	x11, x10
00000000004778e8	str	w23, [x11], #0x4
00000000004778ec	cmp	x9, x0
00000000004778f0	b.eq	0x477900
00000000004778f4	ldr	w12, [x9, #-0x4]!
00000000004778f8	str	w12, [x10, #-0x4]!
00000000004778fc	b	0x4778ec
0000000000477900	add	x8, x8, x1, lsl #2
0000000000477904	stp	x10, x11, [x19, #0xa0]
0000000000477908	str	x8, [x19, #0xb0]
000000000047790c	cbz	x0, 0x477914
0000000000477910	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000477914	add	x21, x21, #0x1
0000000000477918	mov	x0, x19
000000000047791c	bl	__ZNK13CombiChemBase23GetGenericReactantCountEv
0000000000477920	cmp	x0, x21
0000000000477924	b.hi	0x47786c
0000000000477928	ldp	x29, x30, [sp, #0x60]
000000000047792c	ldp	x20, x19, [sp, #0x50]
0000000000477930	ldp	x22, x21, [sp, #0x40]
0000000000477934	ldp	x24, x23, [sp, #0x30]
0000000000477938	ldp	x26, x25, [sp, #0x20]
000000000047793c	ldp	x28, x27, [sp, #0x10]
0000000000477940	add	sp, sp, #0x70
0000000000477944	ret
0000000000477948	mov	x0, x21
000000000047794c	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
0000000000477950	mov	x0, x20
0000000000477954	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
```

### `CombiChemEnumeratorImplementation::ContractALabel(DocumentMac&, unsigned long, double const&, double const&)`

- **符号原名**：`__ZN33CombiChemEnumeratorImplementation14ContractALabelER11DocumentMacmRKdS3_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：188 行

```asm
0000000000478960	stp	d9, d8, [sp, #-0x70]!
0000000000478964	stp	x28, x27, [sp, #0x10]
0000000000478968	stp	x26, x25, [sp, #0x20]
000000000047896c	stp	x24, x23, [sp, #0x30]
0000000000478970	stp	x22, x21, [sp, #0x40]
0000000000478974	stp	x20, x19, [sp, #0x50]
0000000000478978	stp	x29, x30, [sp, #0x60]
000000000047897c	add	x29, sp, #0x60
0000000000478980	sub	sp, sp, #0x2e0
0000000000478984	mov	x19, x4
0000000000478988	mov	x20, x3
000000000047898c	mov	x21, x2
0000000000478990	mov	x24, x1
0000000000478994	mov	x22, x0
0000000000478998	ldr	x8, [x0, #0xb8]
000000000047899c	mov	w9, #0x18
00000000004789a0	madd	x8, x2, x9, x8
00000000004789a4	ldrsb	w9, [x8, #0x17]
00000000004789a8	tbnz	w9, #0x1f, 0x4789b8
00000000004789ac	and	x8, x9, #0xff
00000000004789b0	cbnz	x8, 0x4789c0
00000000004789b4	b	0x478be8
00000000004789b8	ldr	x8, [x8, #0x8]
00000000004789bc	cbz	x8, 0x478be8
00000000004789c0	ldr	x8, [x22, #0xd0]
00000000004789c4	add	x8, x8, x21, lsl #3
00000000004789c8	ldr	w1, [x8, #0x4]
00000000004789cc	mov	x0, x24
00000000004789d0	bl	__ZNK12DocumentBase13GetObjectByIDEi
00000000004789d4	cbz	x0, 0x478be8
00000000004789d8	adrp	x1, 539 ; 0x693000
00000000004789dc	add	x1, x1, #0x818
00000000004789e0	adrp	x2, 555 ; 0x6a3000
00000000004789e4	add	x2, x2, #0xc78
00000000004789e8	mov	x3, #0x0
00000000004789ec	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000004789f0	cbz	x0, 0x478be8
00000000004789f4	mov	x23, x0
00000000004789f8	ldr	d8, [x20]
00000000004789fc	ldr	d9, [x19]
0000000000478a00	sub	x8, x29, #0x80
0000000000478a04	add	x8, x8, #0x8
0000000000478a08	stp	xzr, xzr, [x29, #-0x78]
0000000000478a0c	stur	x8, [x29, #-0x80]
0000000000478a10	ldr	x8, [x0]
0000000000478a14	ldr	x8, [x8, #0x350]
0000000000478a18	sub	x1, x29, #0x80
0000000000478a1c	mov	w2, #0x1
0000000000478a20	blr	x8
0000000000478a24	ldr	x1, [x23, #0x70]
0000000000478a28	add	x0, sp, #0x68
0000000000478a2c	sub	x2, x29, #0x80
0000000000478a30	mov	w3, #0x0
0000000000478a34	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
0000000000478a38	mov	w8, #0x1
0000000000478a3c	strb	w8, [sp, #0x48]
0000000000478a40	add	x8, sp, #0x48
0000000000478a44	add	x9, x8, #0x8
0000000000478a48	stp	x9, x19, [sp]
0000000000478a4c	add	x8, x8, #0x10
0000000000478a50	stp	xzr, xzr, [sp, #0x58]
0000000000478a54	str	x8, [sp, #0x50]
0000000000478a58	ldr	x8, [x22, #0xb8]
0000000000478a5c	mov	w9, #0x18
0000000000478a60	madd	x2, x21, x9, x8
0000000000478a64	add	x0, sp, #0x48
0000000000478a68	add	x1, sp, #0x68
0000000000478a6c	bl	__ZN15LabelContracter13ContractLabelERK11CdSelectionRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE
0000000000478a70	ldr	x19, [x24, #0x200]
0000000000478a74	add	x23, x24, #0x208
0000000000478a78	cmp	x19, x23
0000000000478a7c	b.eq	0x478ba8
0000000000478a80	adrp	x24, 539 ; 0x693000
0000000000478a84	add	x24, x24, #0x818
0000000000478a88	adrp	x25, 555 ; 0x6a3000
0000000000478a8c	add	x25, x25, #0xc78
0000000000478a90	adrp	x26, 541 ; 0x695000
0000000000478a94	add	x26, x26, #0xa68
0000000000478a98	ldr	x27, [x19, #0x20]
0000000000478a9c	cbz	x27, 0x478b70
0000000000478aa0	mov	x0, x27
0000000000478aa4	mov	x1, x24
0000000000478aa8	mov	x2, x25
0000000000478aac	mov	x3, #0x0
0000000000478ab0	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000478ab4	mov	x28, x0
0000000000478ab8	mov	x0, x27
0000000000478abc	mov	x1, x24
0000000000478ac0	mov	x2, x26
0000000000478ac4	mov	x3, #0x0
0000000000478ac8	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000478acc	cbz	x28, 0x478ae4
0000000000478ad0	ldr	w8, [x28, #0x2c]
0000000000478ad4	ldr	x9, [x22, #0xd0]
0000000000478ad8	add	x9, x9, x21, lsl #3
0000000000478adc	str	w8, [x9, #0x4]
0000000000478ae0	b	0x478b70
0000000000478ae4	mov	x27, x0
0000000000478ae8	cbz	x0, 0x478b70
0000000000478aec	fcmp	d8, #0.0
0000000000478af0	b.eq	0x478b70
0000000000478af4	fcmp	d9, #0.0
0000000000478af8	b.eq	0x478b70
0000000000478afc	ldr	x8, [x27]
0000000000478b00	ldr	x9, [x8, #0x1f8]
0000000000478b04	add	x8, sp, #0x30
0000000000478b08	mov	x0, x27
0000000000478b0c	blr	x9
0000000000478b10	ldr	x8, [x27]
0000000000478b14	ldr	x9, [x8, #0x1d0]
0000000000478b18	add	x8, sp, #0x10
0000000000478b1c	mov	x0, x27
0000000000478b20	blr	x9
0000000000478b24	ldr	d0, [sp, #0x20]
0000000000478b28	ldr	d1, [sp, #0x10]
0000000000478b2c	fsub	d0, d0, d1
0000000000478b30	ldr	d1, [sp, #0x38]
0000000000478b34	ldr	d2, [x20]
0000000000478b38	fabd	d3, d1, d2
0000000000478b3c	ldr	x8, [sp, #0x8]
0000000000478b40	ldr	d4, [x8]
0000000000478b44	fabd	d1, d1, d4
0000000000478b48	fadd	d4, d0, d4
0000000000478b4c	fsub	d0, d2, d0
0000000000478b50	fcmp	d3, d1
0000000000478b54	fcsel	d0, d4, d0, hi
0000000000478b58	str	d0, [sp, #0x38]
0000000000478b5c	ldr	x8, [x27]
0000000000478b60	ldr	x8, [x8, #0x200]
0000000000478b64	add	x1, sp, #0x30
0000000000478b68	mov	x0, x27
0000000000478b6c	blr	x8
0000000000478b70	ldr	x9, [x19, #0x8]
0000000000478b74	cbz	x9, 0x478b88
0000000000478b78	mov	x8, x9
0000000000478b7c	ldr	x9, [x9]
0000000000478b80	cbnz	x9, 0x478b78
0000000000478b84	b	0x478b9c
0000000000478b88	ldr	x8, [x19, #0x10]
0000000000478b8c	ldr	x9, [x8]
0000000000478b90	cmp	x9, x19
0000000000478b94	mov	x19, x8
0000000000478b98	b.ne	0x478b88
0000000000478b9c	mov	x19, x8
0000000000478ba0	cmp	x8, x23
0000000000478ba4	b.ne	0x478a98
0000000000478ba8	ldr	x1, [sp, #0x58]
0000000000478bac	ldr	x0, [sp]
0000000000478bb0	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000478bb4	adrp	x8, 519 ; 0x67f000
0000000000478bb8	add	x8, x8, #0x120
0000000000478bbc	add	x8, x8, #0x10
0000000000478bc0	str	x8, [sp, #0x68]
0000000000478bc4	add	x8, sp, #0x68
0000000000478bc8	add	x0, x8, #0x238
0000000000478bcc	ldr	x1, [sp, #0x2a8]
0000000000478bd0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000478bd4	add	x0, sp, #0x68
0000000000478bd8	bl	__ZN11CdSelectionD2Ev
0000000000478bdc	ldur	x1, [x29, #-0x78]
0000000000478be0	sub	x0, x29, #0x80
0000000000478be4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000478be8	add	sp, sp, #0x2e0
0000000000478bec	ldp	x29, x30, [sp, #0x60]
0000000000478bf0	ldp	x20, x19, [sp, #0x50]
0000000000478bf4	ldp	x22, x21, [sp, #0x40]
0000000000478bf8	ldp	x24, x23, [sp, #0x30]
0000000000478bfc	ldp	x26, x25, [sp, #0x20]
0000000000478c00	ldp	x28, x27, [sp, #0x10]
0000000000478c04	ldp	d9, d8, [sp], #0x70
0000000000478c08	ret
0000000000478c0c	b	0x478c24
0000000000478c10	b	0x478c14
0000000000478c14	mov	x19, x0
0000000000478c18	b	0x478c3c
0000000000478c1c	b	0x478c24
0000000000478c20	b	0x478c24
0000000000478c24	mov	x19, x0
0000000000478c28	ldr	x1, [sp, #0x58]
0000000000478c2c	ldr	x0, [sp]
0000000000478c30	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000478c34	add	x0, sp, #0x68
0000000000478c38	bl	__ZN14CdSetSelectionD1Ev
0000000000478c3c	ldur	x1, [x29, #-0x78]
0000000000478c40	sub	x0, x29, #0x80
0000000000478c44	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000478c48	mov	x0, x19
0000000000478c4c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CombiChemEnumeratorImplementation::ExtractFragmentInfoFromResult(DocumentMac&)`

- **符号原名**：`__ZN33CombiChemEnumeratorImplementation29ExtractFragmentInfoFromResultER11DocumentMac`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：175 行

```asm
0000000000478c50	sub	sp, sp, #0x110
0000000000478c54	stp	x28, x27, [sp, #0xb0]
0000000000478c58	stp	x26, x25, [sp, #0xc0]
0000000000478c5c	stp	x24, x23, [sp, #0xd0]
0000000000478c60	stp	x22, x21, [sp, #0xe0]
0000000000478c64	stp	x20, x19, [sp, #0xf0]
0000000000478c68	stp	x29, x30, [sp, #0x100]
0000000000478c6c	add	x29, sp, #0x100
0000000000478c70	mov	x20, x1
0000000000478c74	mov	x19, x0
0000000000478c78	add	x0, sp, #0x30
0000000000478c7c	bl	__ZN13CombiChemBaseC1Ev
0000000000478c80	add	x0, sp, #0x30
0000000000478c84	mov	x1, x20
0000000000478c88	bl	__ZN13CombiChemBase18SetGenericReactionER11DocumentMac
0000000000478c8c	ldr	x0, [sp, #0x40]
0000000000478c90	bl	__ZNK14RxnInterpreter9GetArrowsEv
0000000000478c94	stp	xzr, xzr, [sp, #0x20]
0000000000478c98	ldr	x8, [x0, #0x10]
0000000000478c9c	cbz	x8, 0x478cc4
0000000000478ca0	ldr	x8, [x0]
0000000000478ca4	ldr	x0, [x8, #0x20]
0000000000478ca8	ldr	x8, [x0]
0000000000478cac	ldr	x9, [x8, #0x1d0]
0000000000478cb0	mov	x8, sp
0000000000478cb4	blr	x9
0000000000478cb8	ldr	d0, [sp]
0000000000478cbc	ldr	d1, [sp, #0x10]
0000000000478cc0	stp	d1, d0, [sp, #0x20]
0000000000478cc4	add	x21, x19, #0xd0
0000000000478cc8	ldp	x9, x8, [x19, #0x88]
0000000000478ccc	sub	x8, x8, x9
0000000000478cd0	asr	x8, x8, #2
0000000000478cd4	ldp	x10, x9, [x19, #0x118]
0000000000478cd8	sub	x9, x9, x10
0000000000478cdc	asr	x10, x9, #2
0000000000478ce0	cmp	x8, x9, asr #2
0000000000478ce4	csel	x1, x8, x10, hi
0000000000478ce8	mov	x0, x21
0000000000478cec	bl	__ZNSt3__16vectorIN33CombiChemEnumeratorImplementation17FragmentIDMappingENS_9allocatorIS2_EEE6resizeEm
0000000000478cf0	ldp	x9, x8, [x19, #0x88]
0000000000478cf4	subs	x10, x8, x9
0000000000478cf8	b.eq	0x478d5c
0000000000478cfc	mov	x23, #0x0
0000000000478d00	mov	x22, #0x0
0000000000478d04	mov	x8, x9
0000000000478d08	ldr	w8, [x8, x22, lsl #2]
0000000000478d0c	ldr	x9, [x19, #0xd0]
0000000000478d10	add	x9, x9, x23
0000000000478d14	str	w8, [x9]
0000000000478d18	ldr	x8, [x19, #0x118]
0000000000478d1c	ldr	w8, [x8, x22, lsl #2]
0000000000478d20	str	w8, [x9, #0x4]
0000000000478d24	add	x3, sp, #0x28
0000000000478d28	add	x4, sp, #0x20
0000000000478d2c	mov	x0, x19
0000000000478d30	mov	x1, x20
0000000000478d34	mov	x2, x22
0000000000478d38	bl	__ZN33CombiChemEnumeratorImplementation14ContractALabelER11DocumentMacmRKdS3_
0000000000478d3c	add	x22, x22, #0x1
0000000000478d40	ldp	x8, x9, [x19, #0x88]
0000000000478d44	sub	x9, x9, x8
0000000000478d48	asr	x9, x9, #2
0000000000478d4c	add	x23, x23, #0x8
0000000000478d50	cmp	x9, x22
0000000000478d54	b.hi	0x478d08
0000000000478d58	b	0x478d60
0000000000478d5c	asr	x9, x10, #2
0000000000478d60	ldp	x13, x10, [x19, #0x118]
0000000000478d64	sub	x10, x10, x13
0000000000478d68	cmp	x9, x10, asr #2
0000000000478d6c	b.hs	0x478da4
0000000000478d70	asr	x11, x10, #2
0000000000478d74	sub	x10, x9, #0x1
0000000000478d78	ldr	x12, [x21]
0000000000478d7c	sub	x11, x11, x9
0000000000478d80	add	x12, x12, x9, lsl #3
0000000000478d84	add	x12, x12, #0x4
0000000000478d88	add	x9, x13, x9, lsl #2
0000000000478d8c	ldr	w13, [x8, x10, lsl #2]
0000000000478d90	stur	w13, [x12, #-0x4]
0000000000478d94	ldr	w13, [x9], #0x4
0000000000478d98	str	w13, [x12], #0x8
0000000000478d9c	subs	x11, x11, #0x1
0000000000478da0	b.ne	0x478d8c
0000000000478da4	ldr	x0, [x19, #0x18]
0000000000478da8	mov	x8, sp
0000000000478dac	bl	0x574f9c ; symbol stub for: __ZNK21ccChemCombi_Reactions22GetCurrentConstituentsEv
0000000000478db0	ldp	x8, x0, [sp]
0000000000478db4	cmp	x0, x8
0000000000478db8	b.eq	0x478e80
0000000000478dbc	mov	x23, #0x0
0000000000478dc0	add	x24, x19, #0x108
0000000000478dc4	add	x20, x19, #0xf8
0000000000478dc8	add	x21, x19, #0xe8
0000000000478dcc	mov	x25, #-0x5555555555555556
0000000000478dd0	movk	x25, #0xaaab
0000000000478dd4	mov	w26, #0x30
0000000000478dd8	mov	x0, x8
0000000000478ddc	ldr	x10, [x24]
0000000000478de0	cbz	x10, 0x478e6c
0000000000478de4	ldr	w8, [x0, x23, lsl #2]
0000000000478de8	sub	w8, w8, #0x1
0000000000478dec	mov	x9, x24
0000000000478df0	ldrsw	x11, [x10, #0x20]
0000000000478df4	add	x12, x10, #0x8
0000000000478df8	cmp	x23, x11
0000000000478dfc	csel	x11, x12, x10, gt
0000000000478e00	csel	x9, x9, x10, gt
0000000000478e04	ldr	x10, [x11]
0000000000478e08	cbnz	x10, 0x478df0
0000000000478e0c	cmp	x9, x24
0000000000478e10	b.eq	0x478e6c
0000000000478e14	ldrsw	x10, [x9, #0x20]
0000000000478e18	cmp	x23, x10
0000000000478e1c	b.lt	0x478e6c
0000000000478e20	ldp	x9, x10, [x9, #0x28]
0000000000478e24	sub	x10, x10, x9
0000000000478e28	asr	x10, x10, #4
0000000000478e2c	mul	x10, x10, x25
0000000000478e30	cmp	x10, w8, uxtw
0000000000478e34	b.ls	0x478e6c
0000000000478e38	madd	x2, x8, x26, x9
0000000000478e3c	ldp	x22, x8, [x19, #0xf0]
0000000000478e40	cmp	x22, x8
0000000000478e44	b.hs	0x478e60
0000000000478e48	mov	x0, x20
0000000000478e4c	mov	x1, x22
0000000000478e50	bl	__ZNSt3__19allocatorIN33CombiChemEnumeratorImplementation15ConstituentInfoEE9constructB8ue170006IS2_JRS2_EEEvPT_DpOT0_
0000000000478e54	add	x8, x22, #0x30
0000000000478e58	str	x8, [x19, #0xf0]
0000000000478e5c	b	0x478e6c
0000000000478e60	mov	x0, x21
0000000000478e64	mov	x1, x2
0000000000478e68	bl	__ZNSt3__16vectorIN33CombiChemEnumeratorImplementation15ConstituentInfoENS_9allocatorIS2_EEE24__emplace_back_slow_pathIJRS2_EEEvDpOT_
0000000000478e6c	add	x23, x23, #0x1
0000000000478e70	ldp	x0, x8, [sp]
0000000000478e74	sub	x8, x8, x0
0000000000478e78	cmp	x23, x8, asr #2
0000000000478e7c	b.lo	0x478ddc
0000000000478e80	cbz	x0, 0x478e8c
0000000000478e84	str	x0, [sp, #0x8]
0000000000478e88	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000478e8c	add	x0, sp, #0x30
0000000000478e90	bl	__ZN13CombiChemBaseD2Ev
0000000000478e94	ldp	x29, x30, [sp, #0x100]
0000000000478e98	ldp	x20, x19, [sp, #0xf0]
0000000000478e9c	ldp	x22, x21, [sp, #0xe0]
0000000000478ea0	ldp	x24, x23, [sp, #0xd0]
0000000000478ea4	ldp	x26, x25, [sp, #0xc0]
0000000000478ea8	ldp	x28, x27, [sp, #0xb0]
0000000000478eac	add	sp, sp, #0x110
0000000000478eb0	ret
0000000000478eb4	b	0x478ef8
0000000000478eb8	mov	x20, x0
0000000000478ebc	str	x22, [x19, #0xf0]
0000000000478ec0	b	0x478ec8
0000000000478ec4	mov	x20, x0
0000000000478ec8	ldr	x0, [sp]
0000000000478ecc	cbz	x0, 0x478efc
0000000000478ed0	str	x0, [sp, #0x8]
0000000000478ed4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000478ed8	b	0x478efc
0000000000478edc	b	0x478ef8
0000000000478ee0	b	0x478ef8
0000000000478ee4	b	0x478ef8
0000000000478ee8	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
0000000000478eec	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
0000000000478ef0	b	0x478c8c
0000000000478ef4	b	0x478ef8
0000000000478ef8	mov	x20, x0
0000000000478efc	add	x0, sp, #0x30
0000000000478f00	bl	__ZN13CombiChemBaseD2Ev
0000000000478f04	mov	x0, x20
0000000000478f08	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CombiChemEnumeratorImplementation::GetCorrespondences() const`

- **符号原名**：`__ZNK33CombiChemEnumeratorImplementation18GetCorrespondencesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：104 行

```asm
0000000000479940	sub	sp, sp, #0x90
0000000000479944	stp	x26, x25, [sp, #0x40]
0000000000479948	stp	x24, x23, [sp, #0x50]
000000000047994c	stp	x22, x21, [sp, #0x60]
0000000000479950	stp	x20, x19, [sp, #0x70]
0000000000479954	stp	x29, x30, [sp, #0x80]
0000000000479958	add	x29, sp, #0x80
000000000047995c	mov	x20, x0
0000000000479960	mov	x19, x8
0000000000479964	stp	xzr, xzr, [x8]
0000000000479968	str	xzr, [x8, #0x10]
000000000047996c	ldp	x23, x24, [x0, #0xd0]
0000000000479970	cmp	x23, x24
0000000000479974	b.eq	0x4799f8
0000000000479978	add	x8, sp, #0x8
000000000047997c	add	x25, x8, #0x8
0000000000479980	add	x21, x19, #0x10
0000000000479984	movi.2d	v0, #0000000000000000
0000000000479988	stp	q0, q0, [x25, #0x10]
000000000047998c	str	q0, [x25]
0000000000479990	ldr	d0, [x23]
0000000000479994	str	d0, [sp, #0x8]
0000000000479998	ldp	x22, x8, [x19, #0x8]
000000000047999c	cmp	x22, x8
00000000004799a0	b.hs	0x4799c0
00000000004799a4	add	x2, sp, #0x8
00000000004799a8	mov	x0, x21
00000000004799ac	mov	x1, x22
00000000004799b0	bl	__ZNSt3__19allocatorIN33CombiChemEnumeratorImplementation18CorrespondenceInfoEE9constructB8ue170006IS2_JRS2_EEEvPT_DpOT0_
00000000004799b4	add	x8, x22, #0x38
00000000004799b8	str	x8, [x19, #0x8]
00000000004799bc	b	0x4799cc
00000000004799c0	add	x1, sp, #0x8
00000000004799c4	mov	x0, x19
00000000004799c8	bl	__ZNSt3__16vectorIN33CombiChemEnumeratorImplementation18CorrespondenceInfoENS_9allocatorIS2_EEE24__emplace_back_slow_pathIJRS2_EEEvDpOT_
00000000004799cc	ldrsb	w8, [sp, #0x3f]
00000000004799d0	tbz	w8, #0x1f, 0x4799dc
00000000004799d4	ldr	x0, [sp, #0x28]
00000000004799d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004799dc	ldrsb	w8, [sp, #0x27]
00000000004799e0	tbz	w8, #0x1f, 0x4799ec
00000000004799e4	ldr	x0, [sp, #0x10]
00000000004799e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004799ec	add	x23, x23, #0x8
00000000004799f0	cmp	x23, x24
00000000004799f4	b.ne	0x479984
00000000004799f8	ldp	x9, x8, [x20, #0xe8]
00000000004799fc	cmp	x8, x9
0000000000479a00	b.eq	0x479a8c
0000000000479a04	mov	x21, #0x0
0000000000479a08	mov	x22, #-0x5555555555555556
0000000000479a0c	movk	x22, #0xaaab
0000000000479a10	mov	w23, #0x30
0000000000479a14	mov	x0, x20
0000000000479a18	mov	x1, x21
0000000000479a1c	bl	__ZNK13CombiChemBase38GetFragmentIdForGenericReactantOfIndexEm
0000000000479a20	ldp	x8, x9, [x20, #0xd0]
0000000000479a24	subs	x9, x9, x8
0000000000479a28	b.eq	0x479a70
0000000000479a2c	asr	x9, x9, #3
0000000000479a30	cmp	x9, #0x1
0000000000479a34	csinc	x10, x9, xzr, hi
0000000000479a38	mov	x9, #-0x8
0000000000479a3c	ldr	w11, [x8]
0000000000479a40	cmp	w11, w0
0000000000479a44	b.eq	0x479a5c
0000000000479a48	sub	x9, x9, #0x38
0000000000479a4c	add	x8, x8, #0x8
0000000000479a50	subs	x10, x10, #0x1
0000000000479a54	b.ne	0x479a3c
0000000000479a58	b	0x479a70
0000000000479a5c	ldr	x8, [x20, #0xe8]
0000000000479a60	madd	x1, x21, x23, x8
0000000000479a64	ldr	x8, [x19]
0000000000479a68	sub	x0, x8, x9
0000000000479a6c	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000479a70	add	x21, x21, #0x1
0000000000479a74	ldp	x9, x8, [x20, #0xe8]
0000000000479a78	sub	x8, x8, x9
0000000000479a7c	asr	x8, x8, #4
0000000000479a80	mul	x8, x8, x22
0000000000479a84	cmp	x21, x8
0000000000479a88	b.lo	0x479a14
0000000000479a8c	ldp	x29, x30, [sp, #0x80]
0000000000479a90	ldp	x20, x19, [sp, #0x70]
0000000000479a94	ldp	x22, x21, [sp, #0x60]
0000000000479a98	ldp	x24, x23, [sp, #0x50]
0000000000479a9c	ldp	x26, x25, [sp, #0x40]
0000000000479aa0	add	sp, sp, #0x90
0000000000479aa4	ret
0000000000479aa8	b	0x479ac8
0000000000479aac	mov	x20, x0
0000000000479ab0	b	0x479abc
0000000000479ab4	mov	x20, x0
0000000000479ab8	str	x22, [x19, #0x8]
0000000000479abc	add	x0, sp, #0x8
0000000000479ac0	bl	__ZN33CombiChemEnumeratorImplementation18CorrespondenceInfoD1Ev
0000000000479ac4	b	0x479acc
0000000000479ac8	mov	x20, x0
0000000000479acc	str	x19, [sp, #0x8]
0000000000479ad0	add	x0, sp, #0x8
0000000000479ad4	bl	__ZNSt3__16vectorIN33CombiChemEnumeratorImplementation18CorrespondenceInfoENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
0000000000479ad8	mov	x0, x20
0000000000479adc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CombiChemEnumeratorImplementation::ConfigureSettings(DocumentMac const&)`

- **符号原名**：`__ZN33CombiChemEnumeratorImplementation17ConfigureSettingsERK11DocumentMac`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：95 行

```asm
0000000000477b54	sub	sp, sp, #0xa0
0000000000477b58	stp	x20, x19, [sp, #0x80]
0000000000477b5c	stp	x29, x30, [sp, #0x90]
0000000000477b60	add	x29, sp, #0x90
0000000000477b64	mov	x19, x0
0000000000477b68	add	x0, x0, #0x130
0000000000477b6c	bl	__ZN11DocSettings8CopyFromERK11DocumentMac
0000000000477b70	ldrb	w8, [x19, #0x81]
0000000000477b74	cbz	w8, 0x477c80
0000000000477b78	add	x0, sp, #0x28
0000000000477b7c	mov	w1, #0x1
0000000000477b80	bl	__ZN9CDVariantC1Eb
0000000000477b84	add	x19, x19, #0x160
0000000000477b88	mov	w8, #0xc0a
0000000000477b8c	stur	w8, [x29, #-0x18]
0000000000477b90	sub	x8, x29, #0x18
0000000000477b94	str	x8, [sp, #0x10]
0000000000477b98	adrp	x2, 515 ; 0x67a000
0000000000477b9c	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000477ba0	sub	x1, x29, #0x18
0000000000477ba4	add	x3, sp, #0x10
0000000000477ba8	add	x4, sp, #0x8
0000000000477bac	mov	x0, x19
0000000000477bb0	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJOS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000477bb4	add	x0, x0, #0x28
0000000000477bb8	add	x1, sp, #0x28
0000000000477bbc	bl	__ZN9CDVariantaSERKS_
0000000000477bc0	add	x0, sp, #0x28
0000000000477bc4	bl	__ZN9CDVariantD1Ev
0000000000477bc8	add	x0, sp, #0x28
0000000000477bcc	mov	w1, #0x0
0000000000477bd0	bl	__ZN9CDVariantC1Ei
0000000000477bd4	mov	w8, #0xc09
0000000000477bd8	stur	w8, [x29, #-0x18]
0000000000477bdc	sub	x8, x29, #0x18
0000000000477be0	str	x8, [sp, #0x10]
0000000000477be4	adrp	x2, 515 ; 0x67a000
0000000000477be8	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000477bec	sub	x1, x29, #0x18
0000000000477bf0	add	x3, sp, #0x10
0000000000477bf4	add	x4, sp, #0x8
0000000000477bf8	mov	x0, x19
0000000000477bfc	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJOS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000477c00	add	x0, x0, #0x28
0000000000477c04	add	x1, sp, #0x28
0000000000477c08	bl	__ZN9CDVariantaSERKS_
0000000000477c0c	add	x0, sp, #0x28
0000000000477c10	bl	__ZN9CDVariantD1Ev
0000000000477c14	adrp	x1, 445 ; 0x634000
0000000000477c18	add	x1, x1, #0x881 ; literal pool for: "[#]"
0000000000477c1c	add	x0, sp, #0x10
0000000000477c20	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000477c24	add	x0, sp, #0x28
0000000000477c28	add	x1, sp, #0x10
0000000000477c2c	bl	__ZN9CDVariantC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000477c30	mov	w8, #0xc0c
0000000000477c34	str	w8, [sp, #0x8]
0000000000477c38	add	x8, sp, #0x8
0000000000477c3c	stur	x8, [x29, #-0x18]
0000000000477c40	adrp	x2, 515 ; 0x67a000
0000000000477c44	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000477c48	add	x1, sp, #0x8
0000000000477c4c	sub	x3, x29, #0x18
0000000000477c50	sub	x4, x29, #0x20
0000000000477c54	mov	x0, x19
0000000000477c58	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJOS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000477c5c	add	x0, x0, #0x28
0000000000477c60	add	x1, sp, #0x28
0000000000477c64	bl	__ZN9CDVariantaSERKS_
0000000000477c68	add	x0, sp, #0x28
0000000000477c6c	bl	__ZN9CDVariantD1Ev
0000000000477c70	ldrsb	w8, [sp, #0x27]
0000000000477c74	tbz	w8, #0x1f, 0x477c80
0000000000477c78	ldr	x0, [sp, #0x10]
0000000000477c7c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000477c80	ldp	x29, x30, [sp, #0x90]
0000000000477c84	ldp	x20, x19, [sp, #0x80]
0000000000477c88	add	sp, sp, #0xa0
0000000000477c8c	ret
0000000000477c90	mov	x19, x0
0000000000477c94	b	0x477ca4
0000000000477c98	mov	x19, x0
0000000000477c9c	add	x0, sp, #0x28
0000000000477ca0	bl	__ZN9CDVariantD1Ev
0000000000477ca4	ldrsb	w8, [sp, #0x27]
0000000000477ca8	tbz	w8, #0x1f, 0x477cc8
0000000000477cac	ldr	x0, [sp, #0x10]
0000000000477cb0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000477cb4	b	0x477cc8
0000000000477cb8	b	0x477cbc
0000000000477cbc	mov	x19, x0
0000000000477cc0	add	x0, sp, #0x28
0000000000477cc4	bl	__ZN9CDVariantD1Ev
0000000000477cc8	mov	x0, x19
0000000000477ccc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CombiChemEnumeratorImplementation::AddAttachedDataInfoToResult(DocumentMac&)`

- **符号原名**：`__ZN33CombiChemEnumeratorImplementation27AddAttachedDataInfoToResultER11DocumentMac`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：78 行

```asm
0000000000479008	sub	sp, sp, #0x60
000000000047900c	stp	x22, x21, [sp, #0x30]
0000000000479010	stp	x20, x19, [sp, #0x40]
0000000000479014	stp	x29, x30, [sp, #0x50]
0000000000479018	add	x29, sp, #0x50
000000000047901c	mov	x21, x1
0000000000479020	mov	x19, x0
0000000000479024	mov	x0, x1
0000000000479028	bl	__ZN12DocumentBase11GetMainPageEv
000000000047902c	mov	x20, x0
0000000000479030	add	x8, sp, #0x18
0000000000479034	stp	xzr, xzr, [sp, #0x20]
0000000000479038	add	x8, x8, #0x8
000000000047903c	str	x8, [sp, #0x18]
0000000000479040	mov	x0, x21
0000000000479044	bl	__ZNK12DocumentBase10AllObjectsEv
0000000000479048	ldr	x8, [x0]
000000000047904c	ldr	x8, [x8, #0x10]
0000000000479050	blr	x8
0000000000479054	mov	x21, x0
0000000000479058	ldr	x22, [x21], #0x8
000000000047905c	cmp	x22, x21
0000000000479060	b.eq	0x4790c8
0000000000479064	ldr	x0, [x22, #0x20]
0000000000479068	str	x0, [sp, #0x10]
000000000047906c	bl	__ZNK8CDObject20GetAssociationMarkerEv
0000000000479070	cbz	w0, 0x479090
0000000000479074	ldr	x0, [sp, #0x10]
0000000000479078	bl	__ZNK8CDObject20GetAssociationMarkerEv
000000000047907c	str	w0, [sp, #0xc]
0000000000479080	add	x0, sp, #0x18
0000000000479084	add	x1, sp, #0xc
0000000000479088	add	x2, sp, #0x10
000000000047908c	bl	__ZNSt3__16__treeINS_12__value_typeIjP8CDObjectEENS_19__map_value_compareIjS4_NS_4lessIjEELb1EEENS_9allocatorIS4_EEE15__emplace_multiIJjRS3_EEENS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEDpOT_
0000000000479090	ldr	x9, [x22, #0x8]
0000000000479094	cbz	x9, 0x4790a8
0000000000479098	mov	x8, x9
000000000047909c	ldr	x9, [x9]
00000000004790a0	cbnz	x9, 0x479098
00000000004790a4	b	0x4790bc
00000000004790a8	ldr	x8, [x22, #0x10]
00000000004790ac	ldr	x9, [x8]
00000000004790b0	cmp	x9, x22
00000000004790b4	mov	x22, x8
00000000004790b8	b.ne	0x4790a8
00000000004790bc	mov	x22, x8
00000000004790c0	cmp	x8, x21
00000000004790c4	b.ne	0x479064
00000000004790c8	mov	x0, x19
00000000004790cc	bl	__ZNK13CombiChemBase19GetAttachedDataInfoEv
00000000004790d0	ldp	x21, x22, [x0]
00000000004790d4	cmp	x21, x22
00000000004790d8	b.eq	0x4790f8
00000000004790dc	add	x2, sp, #0x18
00000000004790e0	mov	x0, x19
00000000004790e4	mov	x1, x21
00000000004790e8	mov	x3, x20
00000000004790ec	bl	__ZNK13CombiChemBase16CopyAttachedDataERKNS_16AttachedDataInfoERKNSt3__18multimapIjP8CDObjectNS3_4lessIjEENS3_9allocatorINS3_4pairIKjS6_EEEEEER4Page
00000000004790f0	add	x21, x21, #0x38
00000000004790f4	b	0x4790d4
00000000004790f8	ldr	x1, [sp, #0x20]
00000000004790fc	add	x0, sp, #0x18
0000000000479100	bl	__ZNSt3__16__treeINS_12__value_typeIjP8CDObjectEENS_19__map_value_compareIjS4_NS_4lessIjEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000479104	ldp	x29, x30, [sp, #0x50]
0000000000479108	ldp	x20, x19, [sp, #0x40]
000000000047910c	ldp	x22, x21, [sp, #0x30]
0000000000479110	add	sp, sp, #0x60
0000000000479114	ret
0000000000479118	b	0x479128
000000000047911c	b	0x479128
0000000000479120	b	0x479128
0000000000479124	b	0x479128
0000000000479128	mov	x19, x0
000000000047912c	ldr	x1, [sp, #0x20]
0000000000479130	add	x0, sp, #0x18
0000000000479134	bl	__ZNSt3__16__treeINS_12__value_typeIjP8CDObjectEENS_19__map_value_compareIjS4_NS_4lessIjEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000479138	mov	x0, x19
000000000047913c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CombiChemEnumeratorImplementation::CombiChemEnumeratorImplementation()`

- **符号原名**：`__ZN33CombiChemEnumeratorImplementationC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：75 行

```asm
00000000004773c8	sub	sp, sp, #0x50
00000000004773cc	stp	x24, x23, [sp, #0x10]
00000000004773d0	stp	x22, x21, [sp, #0x20]
00000000004773d4	stp	x20, x19, [sp, #0x30]
00000000004773d8	stp	x29, x30, [sp, #0x40]
00000000004773dc	add	x29, sp, #0x40
00000000004773e0	mov	x19, x0
00000000004773e4	bl	__ZN13CombiChemBaseC2Ev
00000000004773e8	adrp	x8, 562 ; 0x6a9000
00000000004773ec	add	x8, x8, #0x3c0
00000000004773f0	str	x8, [x0]
00000000004773f4	mov	w8, #0x100
00000000004773f8	strh	w8, [x0, #0x80]
00000000004773fc	mov	w8, #0x1
0000000000477400	strb	w8, [x0, #0x82]
0000000000477404	movi.2d	v0, #0000000000000000
0000000000477408	mov	x22, x0
000000000047740c	str	q0, [x22, #0x88]!
0000000000477410	mov	x23, x0
0000000000477414	str	q0, [x23, #0xb8]!
0000000000477418	mov	x24, x0
000000000047741c	str	q0, [x24, #0xe8]!
0000000000477420	add	x21, x0, #0x100
0000000000477424	add	x8, x0, #0x108
0000000000477428	stp	xzr, xzr, [x0, #0x108]
000000000047742c	stur	q0, [x0, #0x98]
0000000000477430	stur	q0, [x0, #0xa8]
0000000000477434	stur	q0, [x0, #0xc8]
0000000000477438	stur	q0, [x0, #0xd8]
000000000047743c	stp	xzr, x8, [x0, #0xf8]
0000000000477440	add	x20, x0, #0x118
0000000000477444	str	xzr, [x0, #0x128]
0000000000477448	add	x0, x0, #0x130
000000000047744c	stp	xzr, xzr, [x19, #0x118]
0000000000477450	bl	__ZN11DocSettingsC1Ev
0000000000477454	stp	xzr, xzr, [x19, #0x198]
0000000000477458	str	xzr, [x19, #0x1a8]
000000000047745c	mov	x0, x19
0000000000477460	ldp	x29, x30, [sp, #0x40]
0000000000477464	ldp	x20, x19, [sp, #0x30]
0000000000477468	ldp	x22, x21, [sp, #0x20]
000000000047746c	ldp	x24, x23, [sp, #0x10]
0000000000477470	add	sp, sp, #0x50
0000000000477474	ret
0000000000477478	mov	x8, x20
000000000047747c	mov	x20, x0
0000000000477480	ldr	x0, [x8]
0000000000477484	cbz	x0, 0x477490
0000000000477488	str	x0, [x19, #0x120]
000000000047748c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000477490	ldr	x1, [x19, #0x108]
0000000000477494	mov	x0, x21
0000000000477498	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIN33CombiChemEnumeratorImplementation15ConstituentInfoENS_9allocatorIS4_EEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000047749c	str	x24, [sp, #0x8]
00000000004774a0	add	x0, sp, #0x8
00000000004774a4	bl	__ZNSt3__16vectorIN33CombiChemEnumeratorImplementation15ConstituentInfoENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
00000000004774a8	ldr	x0, [x19, #0xd0]
00000000004774ac	cbz	x0, 0x4774b8
00000000004774b0	str	x0, [x19, #0xd8]
00000000004774b4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004774b8	str	x23, [sp, #0x8]
00000000004774bc	add	x0, sp, #0x8
00000000004774c0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000004774c4	ldr	x0, [x19, #0xa0]
00000000004774c8	cbz	x0, 0x4774d4
00000000004774cc	str	x0, [x19, #0xa8]
00000000004774d0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004774d4	ldr	x0, [x22]
00000000004774d8	cbz	x0, 0x4774e4
00000000004774dc	str	x0, [x19, #0x90]
00000000004774e0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004774e4	mov	x0, x19
00000000004774e8	bl	__ZN13CombiChemBaseD2Ev
00000000004774ec	mov	x0, x20
00000000004774f0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CombiChemEnumeratorImplementation::NextResult(DocumentMac&)`

- **符号原名**：`__ZN33CombiChemEnumeratorImplementation10NextResultER11DocumentMac`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：75 行

```asm
00000000004795c0	sub	sp, sp, #0x160
00000000004795c4	stp	x22, x21, [sp, #0x130]
00000000004795c8	stp	x20, x19, [sp, #0x140]
00000000004795cc	stp	x29, x30, [sp, #0x150]
00000000004795d0	add	x29, sp, #0x150
00000000004795d4	mov	x20, x1
00000000004795d8	mov	x19, x0
00000000004795dc	mov	x0, x1
00000000004795e0	bl	__ZN12DocumentBase14ClearUndoStackEv
00000000004795e4	mov	x0, x20
00000000004795e8	bl	__ZN12DocumentBase5ClearEv
00000000004795ec	mov	x0, x19
00000000004795f0	bl	__ZN33CombiChemEnumeratorImplementation23ClearDataFromLastResultEv
00000000004795f4	mov	x0, x19
00000000004795f8	bl	__ZNK33CombiChemEnumeratorImplementation20GetTotalProductCountEv
00000000004795fc	cbz	x0, 0x4796a0
0000000000479600	add	x0, sp, #0x18
0000000000479604	bl	0x5735d4 ; symbol stub for: __ZN10ccReactionC1Ev
0000000000479608	ldr	x0, [x19, #0x18]
000000000047960c	add	x1, sp, #0x18
0000000000479610	mov	x2, #0x0
0000000000479614	mov	x3, #0x0
0000000000479618	bl	0x574000 ; symbol stub for: __ZN21ccChemCombi_Reactions15NextPermutationER10ccReactionPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEPb
000000000047961c	mov	x21, x0
0000000000479620	cbz	w0, 0x479694
0000000000479624	add	x1, sp, #0x18
0000000000479628	bl	__ZN33CombiChemEnumeratorImplementation15PrepareReactionER10ccReaction
000000000047962c	mov	x0, x19
0000000000479630	mov	x1, x20
0000000000479634	bl	__ZN33CombiChemEnumeratorImplementation26PrepareDestinationDocumentER11DocumentMac
0000000000479638	mov	x8, sp
000000000047963c	add	x1, sp, #0x18
0000000000479640	mov	x0, x19
0000000000479644	bl	__ZN33CombiChemEnumeratorImplementation22ConvertReactionToCDXMLERK10ccReaction
0000000000479648	mov	x1, sp
000000000047964c	mov	x0, x19
0000000000479650	mov	x2, x20
0000000000479654	bl	__ZNK13CombiChemBase12DoDataImportERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEER11DocumentMac
0000000000479658	ldrsb	w8, [sp, #0x17]
000000000047965c	tbz	w8, #0x1f, 0x479668
0000000000479660	ldr	x0, [sp]
0000000000479664	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000479668	mov	x0, x19
000000000047966c	mov	x1, x20
0000000000479670	bl	__ZN33CombiChemEnumeratorImplementation28EnsureProperDocumentSettingsER11DocumentMac
0000000000479674	mov	x0, x19
0000000000479678	mov	x1, x20
000000000047967c	bl	__ZN33CombiChemEnumeratorImplementation29ExtractFragmentInfoFromResultER11DocumentMac
0000000000479680	mov	x0, x19
0000000000479684	mov	x1, x20
0000000000479688	bl	__ZN33CombiChemEnumeratorImplementation27FinalizeDestinationDocumentER11DocumentMac
000000000047968c	mov	w8, #0x1
0000000000479690	strb	w8, [x19, #0x80]
0000000000479694	add	x0, sp, #0x18
0000000000479698	bl	0x5735e0 ; symbol stub for: __ZN10ccReactionD1Ev
000000000047969c	b	0x4796a4
00000000004796a0	mov	w21, #0x0
00000000004796a4	mov	x0, x21
00000000004796a8	ldp	x29, x30, [sp, #0x150]
00000000004796ac	ldp	x20, x19, [sp, #0x140]
00000000004796b0	ldp	x22, x21, [sp, #0x130]
00000000004796b4	add	sp, sp, #0x160
00000000004796b8	ret
00000000004796bc	mov	x19, x0
00000000004796c0	ldrsb	w8, [sp, #0x17]
00000000004796c4	tbz	w8, #0x1f, 0x4796dc
00000000004796c8	ldr	x0, [sp]
00000000004796cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004796d0	b	0x4796dc
00000000004796d4	b	0x4796d8
00000000004796d8	mov	x19, x0
00000000004796dc	add	x0, sp, #0x18
00000000004796e0	bl	0x5735e0 ; symbol stub for: __ZN10ccReactionD1Ev
00000000004796e4	mov	x0, x19
00000000004796e8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CombiChemEnumeratorImplementation::FinalizeDestinationDocument(DocumentMac&)`

- **符号原名**：`__ZN33CombiChemEnumeratorImplementation27FinalizeDestinationDocumentER11DocumentMac`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：73 行

```asm
000000000047981c	sub	sp, sp, #0xe0
0000000000479820	stp	x22, x21, [sp, #0xb0]
0000000000479824	stp	x20, x19, [sp, #0xc0]
0000000000479828	stp	x29, x30, [sp, #0xd0]
000000000047982c	add	x29, sp, #0xd0
0000000000479830	mov	x19, x1
0000000000479834	mov	x20, x0
0000000000479838	bl	__ZNK13CombiChemBase21RemoveUnwantedObjectsER11DocumentMac
000000000047983c	mov	x0, x20
0000000000479840	mov	x1, x19
0000000000479844	bl	__ZN33CombiChemEnumeratorImplementation27AddAttachedDataInfoToResultER11DocumentMac
0000000000479848	mov	x0, x19
000000000047984c	bl	__ZNK12DocumentBase10AllObjectsEv
0000000000479850	ldr	x8, [x0]
0000000000479854	ldr	x8, [x8, #0x10]
0000000000479858	blr	x8
000000000047985c	mov	x1, x0
0000000000479860	mov	x0, x20
0000000000479864	bl	__ZNK13CombiChemBase32ClearAssociationMarkersIfPresentERK11CDObjectSetI8CDObjectE
0000000000479868	ldrb	w8, [x20, #0x82]
000000000047986c	cbz	w8, 0x4798e8
0000000000479870	mov	x0, sp
0000000000479874	bl	__ZN16ReactionNeatenerC1Ev
0000000000479878	mov	x0, x19
000000000047987c	bl	__ZNK12DocumentBase10AllObjectsEv
0000000000479880	mov	x1, x0
0000000000479884	mov	x0, sp
0000000000479888	bl	__ZN16ReactionNeatener6NeatenERK11CdSelection
000000000047988c	mov	x0, x19
0000000000479890	bl	__ZNK12DocumentBase10AllObjectsEv
0000000000479894	mov	x1, x0
0000000000479898	mov	x21, sp
000000000047989c	mov	x0, sp
00000000004798a0	bl	__ZN16ReactionNeatener6NeatenERK11CdSelection
00000000004798a4	add	x0, x21, #0x70
00000000004798a8	ldr	x1, [sp, #0x78]
00000000004798ac	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDTextN2cs15PointTemplate3DIdEEEENS_19__map_value_compareIS3_S7_NS_4lessIS3_EELb1EEENS_9allocatorIS7_EEE7destroyEPNS_11__tree_nodeIS7_PvEE
00000000004798b0	add	x0, x21, #0x58
00000000004798b4	ldr	x1, [sp, #0x60]
00000000004798b8	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDTextP8CDObjectEENS_19__map_value_compareIS3_S6_NS_4lessIS3_EELb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000004798bc	add	x0, x21, #0x40
00000000004798c0	ldr	x1, [sp, #0x48]
00000000004798c4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004798c8	add	x8, x21, #0x28
00000000004798cc	stur	x8, [x29, #-0x28]
00000000004798d0	sub	x0, x29, #0x28
00000000004798d4	bl	__ZNSt3__16vectorIN16ReactionNeatener7RxnPartENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
00000000004798d8	add	x8, x21, #0x10
00000000004798dc	stur	x8, [x29, #-0x28]
00000000004798e0	sub	x0, x29, #0x28
00000000004798e4	bl	__ZNSt3__16vectorI9RxnSchemeNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000004798e8	ldrb	w8, [x20, #0x81]
00000000004798ec	cbz	w8, 0x479908
00000000004798f0	mov	x0, sp
00000000004798f4	mov	x1, x19
00000000004798f8	bl	__ZNK16FragmentLabeller32RemoveFragmentLabelsFromDocumentER11DocumentMac
00000000004798fc	mov	x0, sp
0000000000479900	mov	x1, x19
0000000000479904	bl	__ZNK16FragmentLabeller14LabelFragmentsER11DocumentMac
0000000000479908	adrp	x8, 273 ; 0x58a000
000000000047990c	ldr	d0, [x8, #0xda0]
0000000000479910	mov	x0, x19
0000000000479914	bl	__ZN12DocumentBase28ResizeToFitContentWithBorderEd
0000000000479918	ldp	x29, x30, [sp, #0xd0]
000000000047991c	ldp	x20, x19, [sp, #0xc0]
0000000000479920	ldp	x22, x21, [sp, #0xb0]
0000000000479924	add	sp, sp, #0xe0
0000000000479928	ret
000000000047992c	mov	x19, x0
0000000000479930	mov	x0, sp
0000000000479934	bl	__ZN16ReactionNeatenerD1Ev
0000000000479938	mov	x0, x19
000000000047993c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CombiChemEnumeratorImplementation::~CombiChemEnumeratorImplementation()`

- **符号原名**：`__ZN33CombiChemEnumeratorImplementationD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：55 行

```asm
0000000000479cc0	sub	sp, sp, #0x30
0000000000479cc4	stp	x20, x19, [sp, #0x10]
0000000000479cc8	stp	x29, x30, [sp, #0x20]
0000000000479ccc	add	x29, sp, #0x20
0000000000479cd0	mov	x19, x0
0000000000479cd4	adrp	x8, 560 ; 0x6a9000
0000000000479cd8	add	x8, x8, #0x3c0
0000000000479cdc	str	x8, [x0]
0000000000479ce0	add	x8, x0, #0x198
0000000000479ce4	str	x8, [sp, #0x8]
0000000000479ce8	add	x0, sp, #0x8
0000000000479cec	bl	__ZNSt3__16vectorINS_10shared_ptrI11DocumentMacEENS_9allocatorIS3_EEE16__destroy_vectorclB8ue170006Ev
0000000000479cf0	add	x20, x19, #0x130
0000000000479cf4	add	x8, x19, #0x178
0000000000479cf8	str	x8, [sp, #0x8]
0000000000479cfc	add	x0, sp, #0x8
0000000000479d00	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000479d04	add	x0, x19, #0x160
0000000000479d08	ldr	x1, [x19, #0x168]
0000000000479d0c	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000479d10	mov	x0, x20
0000000000479d14	bl	__ZNSt3__110shared_ptrI10CwPrintMacED2B8ue170006Ev
0000000000479d18	ldr	x0, [x19, #0x118]
0000000000479d1c	cbz	x0, 0x479d28
0000000000479d20	str	x0, [x19, #0x120]
0000000000479d24	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000479d28	add	x0, x19, #0x100
0000000000479d2c	ldr	x1, [x19, #0x108]
0000000000479d30	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIN33CombiChemEnumeratorImplementation15ConstituentInfoENS_9allocatorIS4_EEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
0000000000479d34	add	x8, x19, #0xe8
0000000000479d38	str	x8, [sp, #0x8]
0000000000479d3c	add	x0, sp, #0x8
0000000000479d40	bl	__ZNSt3__16vectorIN33CombiChemEnumeratorImplementation15ConstituentInfoENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
0000000000479d44	ldr	x0, [x19, #0xd0]
0000000000479d48	cbz	x0, 0x479d54
0000000000479d4c	str	x0, [x19, #0xd8]
0000000000479d50	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000479d54	add	x8, x19, #0xb8
0000000000479d58	str	x8, [sp, #0x8]
0000000000479d5c	add	x0, sp, #0x8
0000000000479d60	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000479d64	ldr	x0, [x19, #0xa0]
0000000000479d68	cbz	x0, 0x479d74
0000000000479d6c	str	x0, [x19, #0xa8]
0000000000479d70	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000479d74	ldr	x0, [x19, #0x88]
0000000000479d78	cbz	x0, 0x479d84
0000000000479d7c	str	x0, [x19, #0x90]
0000000000479d80	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000479d84	mov	x0, x19
0000000000479d88	bl	__ZN13CombiChemBaseD2Ev
0000000000479d8c	ldp	x29, x30, [sp, #0x20]
0000000000479d90	ldp	x20, x19, [sp, #0x10]
0000000000479d94	add	sp, sp, #0x30
0000000000479d98	ret
```

### `CombiChemEnumeratorImplementation::CollectAttachedData()`

- **符号原名**：`__ZN33CombiChemEnumeratorImplementation19CollectAttachedDataEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：54 行

```asm
00000000004774f8	sub	sp, sp, #0x80
00000000004774fc	stp	x24, x23, [sp, #0x40]
0000000000477500	stp	x22, x21, [sp, #0x50]
0000000000477504	stp	x20, x19, [sp, #0x60]
0000000000477508	stp	x29, x30, [sp, #0x70]
000000000047750c	add	x29, sp, #0x70
0000000000477510	mov	x19, x0
0000000000477514	add	x20, sp, #0x20
0000000000477518	add	x8, sp, #0x20
000000000047751c	bl	__ZNK13CombiChemBase13GetComponentsEv
0000000000477520	ldp	x8, x9, [sp, #0x20]
0000000000477524	cmp	x9, x8
0000000000477528	b.eq	0x477578
000000000047752c	mov	x21, #0x0
0000000000477530	mov	x22, #0x0
0000000000477534	add	x23, sp, #0x8
0000000000477538	ldr	x1, [x8, x21]
000000000047753c	add	x8, sp, #0x8
0000000000477540	mov	x0, x19
0000000000477544	bl	__ZNK13CombiChemBase31GetAttachedDataInfoFromDocumentERK11DocumentMac
0000000000477548	add	x1, sp, #0x8
000000000047754c	mov	x0, x19
0000000000477550	bl	__ZN13CombiChemBase19AddAttachedDataInfoERKNSt3__16vectorINS_16AttachedDataInfoENS0_9allocatorIS2_EEEE
0000000000477554	str	x23, [sp, #0x38]
0000000000477558	add	x0, sp, #0x38
000000000047755c	bl	__ZNSt3__16vectorIN13CombiChemBase16AttachedDataInfoENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
0000000000477560	add	x22, x22, #0x1
0000000000477564	ldp	x8, x9, [sp, #0x20]
0000000000477568	sub	x9, x9, x8
000000000047756c	add	x21, x21, #0x10
0000000000477570	cmp	x22, x9, asr #4
0000000000477574	b.lo	0x477538
0000000000477578	str	x20, [sp, #0x8]
000000000047757c	add	x0, sp, #0x8
0000000000477580	bl	__ZNSt3__16vectorINS_10shared_ptrI11DocumentMacEENS_9allocatorIS3_EEE16__destroy_vectorclB8ue170006Ev
0000000000477584	ldp	x29, x30, [sp, #0x70]
0000000000477588	ldp	x20, x19, [sp, #0x60]
000000000047758c	ldp	x22, x21, [sp, #0x50]
0000000000477590	ldp	x24, x23, [sp, #0x40]
0000000000477594	add	sp, sp, #0x80
0000000000477598	ret
000000000047759c	mov	x19, x0
00000000004775a0	add	x8, sp, #0x8
00000000004775a4	str	x8, [sp, #0x38]
00000000004775a8	add	x0, sp, #0x38
00000000004775ac	bl	__ZNSt3__16vectorIN13CombiChemBase16AttachedDataInfoENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
00000000004775b0	b	0x4775b8
00000000004775b4	mov	x19, x0
00000000004775b8	add	x8, sp, #0x20
00000000004775bc	str	x8, [sp, #0x8]
00000000004775c0	add	x0, sp, #0x8
00000000004775c4	bl	__ZNSt3__16vectorINS_10shared_ptrI11DocumentMacEENS_9allocatorIS3_EEE16__destroy_vectorclB8ue170006Ev
00000000004775c8	mov	x0, x19
00000000004775cc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CombiChemEnumeratorImplementation::PrepareReaction(ccReaction&)`

- **符号原名**：`__ZN33CombiChemEnumeratorImplementation15PrepareReactionER10ccReaction`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：52 行

```asm
0000000000478f38	sub	sp, sp, #0x60
0000000000478f3c	stp	x24, x23, [sp, #0x20]
0000000000478f40	stp	x22, x21, [sp, #0x30]
0000000000478f44	stp	x20, x19, [sp, #0x40]
0000000000478f48	stp	x29, x30, [sp, #0x50]
0000000000478f4c	add	x29, sp, #0x50
0000000000478f50	mov	x19, x1
0000000000478f54	ldp	x20, x21, [x1, #0xb8]
0000000000478f58	cmp	x20, x21
0000000000478f5c	b.eq	0x478f7c
0000000000478f60	mov	x22, #0x0
0000000000478f64	ldr	x0, [x20], #0x8
0000000000478f68	bl	0x574264 ; symbol stub for: __ZN2cs14HasAtomOverlapERK10ccMolecule
0000000000478f6c	add	x22, x22, w0, uxtw
0000000000478f70	cmp	x20, x21
0000000000478f74	b.ne	0x478f64
0000000000478f78	cbnz	x22, 0x478fe8
0000000000478f7c	ldp	x21, x22, [x19, #0xb8]
0000000000478f80	cmp	x21, x22
0000000000478f84	b.eq	0x478fe8
0000000000478f88	mov	w23, #0x0
0000000000478f8c	ldr	x20, [x21]
0000000000478f90	mov	x0, x19
0000000000478f94	mov	x1, x20
0000000000478f98	bl	0x574aa4 ; symbol stub for: __ZNK10ccReaction10IsReactantEPK10ccMolecule
0000000000478f9c	tbnz	w0, #0x0, 0x478fb0
0000000000478fa0	mov	x0, x19
0000000000478fa4	mov	x1, x20
0000000000478fa8	bl	0x574ab0 ; symbol stub for: __ZNK10ccReaction9IsProductEPK10ccMolecule
0000000000478fac	cbz	w0, 0x478fdc
0000000000478fb0	add	x8, sp, #0x8
0000000000478fb4	mov	x0, x20
0000000000478fb8	bl	0x574a80 ; symbol stub for: __ZNK10ccMolecule9GetCenterEv
0000000000478fbc	scvtf	d0, w23
0000000000478fc0	ldr	d1, [sp, #0x8]
0000000000478fc4	fadd	d0, d1, d0
0000000000478fc8	str	d0, [sp, #0x8]
0000000000478fcc	add	w23, w23, #0xc8
0000000000478fd0	add	x1, sp, #0x8
0000000000478fd4	mov	x0, x20
0000000000478fd8	bl	0x573550 ; symbol stub for: __ZN10ccMolecule9SetCenterERK9ccPoint3D
0000000000478fdc	add	x21, x21, #0x8
0000000000478fe0	cmp	x21, x22
0000000000478fe4	b.ne	0x478f8c
0000000000478fe8	mov	x0, x19
0000000000478fec	bl	0x573598 ; symbol stub for: __ZN10ccReaction10ClearAaMapEv
0000000000478ff0	ldp	x29, x30, [sp, #0x50]
0000000000478ff4	ldp	x20, x19, [sp, #0x40]
0000000000478ff8	ldp	x22, x21, [sp, #0x30]
0000000000478ffc	ldp	x24, x23, [sp, #0x20]
0000000000479000	add	sp, sp, #0x60
0000000000479004	ret
```

### `CombiChemEnumeratorImplementation::InvalidMapping::InvalidMapping(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN33CombiChemEnumeratorImplementation14InvalidMappingC2ERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：52 行

```asm
0000000000479b6c	sub	sp, sp, #0x60
0000000000479b70	stp	x20, x19, [sp, #0x40]
0000000000479b74	stp	x29, x30, [sp, #0x50]
0000000000479b78	add	x29, sp, #0x50
0000000000479b7c	mov	x19, x0
0000000000479b80	adrp	x0, 443 ; 0x634000
0000000000479b84	add	x0, x0, #0xa1b ; literal pool for: "Use of invalid mapping: '"
0000000000479b88	add	x8, sp, #0x8
0000000000479b8c	bl	0x575914 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
0000000000479b90	adrp	x1, 413 ; 0x616000
0000000000479b94	add	x1, x1, #0x3e0 ; literal pool for: "'"
0000000000479b98	add	x0, sp, #0x8
0000000000479b9c	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000479ba0	ldr	q0, [x0]
0000000000479ba4	ldr	x8, [x0, #0x10]
0000000000479ba8	str	x8, [sp, #0x30]
0000000000479bac	str	q0, [sp, #0x20]
0000000000479bb0	stp	xzr, xzr, [x0, #0x8]
0000000000479bb4	str	xzr, [x0]
0000000000479bb8	add	x1, sp, #0x20
0000000000479bbc	mov	x0, x19
0000000000479bc0	bl	0x575410 ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000479bc4	ldrsb	w8, [sp, #0x37]
0000000000479bc8	tbz	w8, #0x1f, 0x479bd4
0000000000479bcc	ldr	x0, [sp, #0x20]
0000000000479bd0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000479bd4	ldrsb	w8, [sp, #0x1f]
0000000000479bd8	tbz	w8, #0x1f, 0x479be4
0000000000479bdc	ldr	x0, [sp, #0x8]
0000000000479be0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000479be4	adrp	x8, 560 ; 0x6a9000
0000000000479be8	add	x8, x8, #0x448
0000000000479bec	add	x8, x8, #0x10
0000000000479bf0	str	x8, [x19]
0000000000479bf4	mov	x0, x19
0000000000479bf8	ldp	x29, x30, [sp, #0x50]
0000000000479bfc	ldp	x20, x19, [sp, #0x40]
0000000000479c00	add	sp, sp, #0x60
0000000000479c04	ret
0000000000479c08	mov	x19, x0
0000000000479c0c	ldrsb	w8, [sp, #0x37]
0000000000479c10	tbz	w8, #0x1f, 0x479c24
0000000000479c14	ldr	x0, [sp, #0x20]
0000000000479c18	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000479c1c	b	0x479c24
0000000000479c20	mov	x19, x0
0000000000479c24	ldrsb	w8, [sp, #0x1f]
0000000000479c28	tbz	w8, #0x1f, 0x479c34
0000000000479c2c	ldr	x0, [sp, #0x8]
0000000000479c30	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000479c34	mov	x0, x19
0000000000479c38	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CombiChemEnumeratorImplementation::SetGenericReaction(DocumentMac&)`

- **符号原名**：`__ZN33CombiChemEnumeratorImplementation18SetGenericReactionER11DocumentMac`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：49 行

```asm
0000000000477cd0	sub	sp, sp, #0x50
0000000000477cd4	stp	x22, x21, [sp, #0x20]
0000000000477cd8	stp	x20, x19, [sp, #0x30]
0000000000477cdc	stp	x29, x30, [sp, #0x40]
0000000000477ce0	add	x29, sp, #0x40
0000000000477ce4	mov	x20, x1
0000000000477ce8	mov	x19, x0
0000000000477cec	bl	__ZN33CombiChemEnumeratorImplementation12ClearAllDataEv
0000000000477cf0	mov	x0, x19
0000000000477cf4	mov	x1, x20
0000000000477cf8	bl	__ZN33CombiChemEnumeratorImplementation17ConfigureSettingsERK11DocumentMac
0000000000477cfc	mov	x0, x20
0000000000477d00	bl	__ZNK12DocumentBase10AllObjectsEv
0000000000477d04	ldr	x8, [x0]
0000000000477d08	ldr	x8, [x8, #0x10]
0000000000477d0c	blr	x8
0000000000477d10	mov	x1, x0
0000000000477d14	mov	x0, x19
0000000000477d18	bl	__ZNK13CombiChemBase32ClearAssociationMarkersIfPresentERK11CDObjectSetI8CDObjectE
0000000000477d1c	mov	x21, sp
0000000000477d20	mov	x8, sp
0000000000477d24	mov	x0, x19
0000000000477d28	mov	x1, x20
0000000000477d2c	bl	__ZNK13CombiChemBase31GetAttachedDataInfoFromDocumentERK11DocumentMac
0000000000477d30	mov	x1, sp
0000000000477d34	mov	x0, x19
0000000000477d38	bl	__ZNK13CombiChemBase16MarkAttachedDataERKNSt3__16vectorINS_16AttachedDataInfoENS0_9allocatorIS2_EEEE
0000000000477d3c	str	x21, [sp, #0x18]
0000000000477d40	add	x0, sp, #0x18
0000000000477d44	bl	__ZNSt3__16vectorIN13CombiChemBase16AttachedDataInfoENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
0000000000477d48	mov	x0, x19
0000000000477d4c	mov	x1, x20
0000000000477d50	bl	__ZN13CombiChemBase18SetGenericReactionER11DocumentMac
0000000000477d54	mov	x0, x19
0000000000477d58	mov	x1, x20
0000000000477d5c	bl	__ZN33CombiChemEnumeratorImplementation25CollectSourceFragmentInfoERK11DocumentMac
0000000000477d60	mov	x0, x19
0000000000477d64	bl	__ZN33CombiChemEnumeratorImplementation19CollectAttachedDataEv
0000000000477d68	ldp	x29, x30, [sp, #0x40]
0000000000477d6c	ldp	x20, x19, [sp, #0x30]
0000000000477d70	ldp	x22, x21, [sp, #0x20]
0000000000477d74	add	sp, sp, #0x50
0000000000477d78	ret
0000000000477d7c	mov	x19, x0
0000000000477d80	str	x21, [sp, #0x18]
0000000000477d84	add	x0, sp, #0x18
0000000000477d88	bl	__ZNSt3__16vectorIN13CombiChemBase16AttachedDataInfoENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
0000000000477d8c	mov	x0, x19
0000000000477d90	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CombiChemEnumeratorImplementation::PrepareDestinationDocument(DocumentMac&)`

- **符号原名**：`__ZN33CombiChemEnumeratorImplementation26PrepareDestinationDocumentER11DocumentMac`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
00000000004796ec	stp	x22, x21, [sp, #-0x30]!
00000000004796f0	stp	x20, x19, [sp, #0x10]
00000000004796f4	stp	x29, x30, [sp, #0x20]
00000000004796f8	add	x29, sp, #0x20
00000000004796fc	mov	x19, x1
0000000000479700	add	x20, x0, #0x130
0000000000479704	mov	x0, x20
0000000000479708	bl	__ZNK11DocSettings21GetLabelStyleFaceMaskEv
000000000047970c	mov	x21, x0
0000000000479710	mov	x0, x20
0000000000479714	bl	__ZNK11DocSettings23GetCaptionStyleFaceMaskEv
0000000000479718	mov	x22, x0
000000000047971c	mov	x0, x20
0000000000479720	mov	w1, #0x60
0000000000479724	bl	__ZN11DocSettings21SetLabelStyleFaceMaskEh
0000000000479728	mov	x0, x20
000000000047972c	mov	w1, #0x60
0000000000479730	bl	__ZN11DocSettings23SetCaptionStyleFaceMaskEh
0000000000479734	adrp	x8, 271 ; 0x588000
0000000000479738	ldr	d0, [x8, #0x518]
000000000047973c	mov	x0, x19
0000000000479740	bl	__ZN12DocumentBase28ResizeToFitContentWithBorderEd
0000000000479744	mov	x0, x19
0000000000479748	bl	__ZNK12DocumentBase10AllObjectsEv
000000000047974c	mov	x1, x0
0000000000479750	mov	x0, x19
0000000000479754	mov	x2, x20
0000000000479758	mov	w3, #0x0
000000000047975c	mov	w4, #0x1
0000000000479760	mov	x5, #0x0
0000000000479764	bl	__ZN12DocumentBase13ApplySettingsERK11CdSelectionR11DocSettingsbbPKNSt3__13mapI7CDColorS7_NS5_4lessIS7_EENS5_9allocatorINS5_4pairIKS7_S7_EEEEEE
0000000000479768	mov	x0, x20
000000000047976c	mov	x1, x21
0000000000479770	bl	__ZN11DocSettings21SetLabelStyleFaceMaskEh
0000000000479774	mov	x0, x20
0000000000479778	mov	x1, x22
000000000047977c	ldp	x29, x30, [sp, #0x20]
0000000000479780	ldp	x20, x19, [sp, #0x10]
0000000000479784	ldp	x22, x21, [sp], #0x30
0000000000479788	b	__ZN11DocSettings23SetCaptionStyleFaceMaskEh
```

### `CombiChemEnumeratorImplementation::EnsureProperDocumentSettings(DocumentMac&)`

- **符号原名**：`__ZN33CombiChemEnumeratorImplementation28EnsureProperDocumentSettingsER11DocumentMac`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
000000000047978c	stp	x22, x21, [sp, #-0x30]!
0000000000479790	stp	x20, x19, [sp, #0x10]
0000000000479794	stp	x29, x30, [sp, #0x20]
0000000000479798	add	x29, sp, #0x20
000000000047979c	mov	x19, x1
00000000004797a0	add	x20, x0, #0x130
00000000004797a4	mov	x0, x20
00000000004797a8	bl	__ZNK11DocSettings21GetLabelStyleFaceMaskEv
00000000004797ac	mov	x21, x0
00000000004797b0	mov	x0, x20
00000000004797b4	bl	__ZNK11DocSettings23GetCaptionStyleFaceMaskEv
00000000004797b8	mov	x22, x0
00000000004797bc	mov	x0, x20
00000000004797c0	mov	w1, #0x60
00000000004797c4	bl	__ZN11DocSettings21SetLabelStyleFaceMaskEh
00000000004797c8	mov	x0, x20
00000000004797cc	mov	w1, #0x60
00000000004797d0	bl	__ZN11DocSettings23SetCaptionStyleFaceMaskEh
00000000004797d4	mov	x0, x19
00000000004797d8	bl	__ZNK12DocumentBase10AllObjectsEv
00000000004797dc	mov	x1, x0
00000000004797e0	mov	x0, x19
00000000004797e4	mov	x2, x20
00000000004797e8	mov	w3, #0x1
00000000004797ec	mov	w4, #0x1
00000000004797f0	mov	x5, #0x0
00000000004797f4	bl	__ZN12DocumentBase13ApplySettingsERK11CdSelectionR11DocSettingsbbPKNSt3__13mapI7CDColorS7_NS5_4lessIS7_EENS5_9allocatorINS5_4pairIKS7_S7_EEEEEE
00000000004797f8	mov	x0, x20
00000000004797fc	mov	x1, x21
0000000000479800	bl	__ZN11DocSettings21SetLabelStyleFaceMaskEh
0000000000479804	mov	x0, x20
0000000000479808	mov	x1, x22
000000000047980c	ldp	x29, x30, [sp, #0x20]
0000000000479810	ldp	x20, x19, [sp, #0x10]
0000000000479814	ldp	x22, x21, [sp], #0x30
0000000000479818	b	__ZN11DocSettings23SetCaptionStyleFaceMaskEh
```

### `CombiChemEnumeratorImplementation::GetTotalProductCount() const`

- **符号原名**：`__ZNK33CombiChemEnumeratorImplementation20GetTotalProductCountEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：30 行

```asm
00000000004788e0	stp	x22, x21, [sp, #-0x30]!
00000000004788e4	stp	x20, x19, [sp, #0x10]
00000000004788e8	stp	x29, x30, [sp, #0x20]
00000000004788ec	add	x29, sp, #0x20
00000000004788f0	mov	x19, x0
00000000004788f4	bl	__ZNK13CombiChemBase18GetGenericReactionEv
00000000004788f8	ldp	x8, x9, [x0, #0x1c0]
00000000004788fc	cmp	x9, x8
0000000000478900	b.eq	0x478930
0000000000478904	mov	x20, x0
0000000000478908	mov	x21, #0x0
000000000047890c	ldr	x0, [x19, #0x18]
0000000000478910	ldr	x1, [x8, x21, lsl #3]
0000000000478914	bl	0x574fa8 ; symbol stub for: __ZNK21ccChemCombi_Reactions27NumSubstituentsForComponentEP10ccMolecule
0000000000478918	cbz	w0, 0x478944
000000000047891c	add	x21, x21, #0x1
0000000000478920	ldp	x8, x9, [x20, #0x1c0]
0000000000478924	sub	x9, x9, x8
0000000000478928	cmp	x21, x9, asr #3
000000000047892c	b.lo	0x47890c
0000000000478930	ldr	x0, [x19, #0x18]
0000000000478934	mov	w1, #-0x1
0000000000478938	bl	0x574f84 ; symbol stub for: __ZNK21ccChemCombi_Reactions15NumPermutationsEi
000000000047893c	sxtw	x0, w0
0000000000478940	b	0x478948
0000000000478944	mov	x0, #0x0
0000000000478948	ldp	x29, x30, [sp, #0x20]
000000000047894c	ldp	x20, x19, [sp, #0x10]
0000000000478950	ldp	x22, x21, [sp], #0x30
0000000000478954	ret
```

### `CombiChemEnumeratorImplementation::ClearAllData()`

- **符号原名**：`__ZN33CombiChemEnumeratorImplementation12ClearAllDataEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
0000000000477a84	stp	x20, x19, [sp, #-0x20]!
0000000000477a88	stp	x29, x30, [sp, #0x10]
0000000000477a8c	add	x29, sp, #0x10
0000000000477a90	mov	x19, x0
0000000000477a94	bl	__ZN33CombiChemEnumeratorImplementation23ClearDataFromLastResultEv
0000000000477a98	ldr	x8, [x19, #0x88]
0000000000477a9c	str	x8, [x19, #0x90]
0000000000477aa0	ldr	x8, [x19, #0xa0]
0000000000477aa4	str	x8, [x19, #0xa8]
0000000000477aa8	add	x0, x19, #0xb8
0000000000477aac	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE7__clearB8ue170006Ev
0000000000477ab0	add	x0, x19, #0x100
0000000000477ab4	add	x20, x19, #0x108
0000000000477ab8	ldr	x1, [x19, #0x108]
0000000000477abc	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIN33CombiChemEnumeratorImplementation15ConstituentInfoENS_9allocatorIS4_EEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
0000000000477ac0	stp	xzr, xzr, [x19, #0x108]
0000000000477ac4	str	x20, [x19, #0x100]
0000000000477ac8	ldp	x20, x0, [x19, #0x198]
0000000000477acc	cmp	x0, x20
0000000000477ad0	b.eq	0x477ae0
0000000000477ad4	sub	x0, x0, #0x10
0000000000477ad8	bl	__ZNSt3__110shared_ptrI11DocumentMacED2B8ue170006Ev
0000000000477adc	b	0x477acc
0000000000477ae0	str	x20, [x19, #0x1a0]
0000000000477ae4	ldp	x29, x30, [sp, #0x10]
0000000000477ae8	ldp	x20, x19, [sp], #0x20
0000000000477aec	ret
```

### `CombiChemEnumeratorImplementation::ClearDataFromLastResult()`

- **符号原名**：`__ZN33CombiChemEnumeratorImplementation23ClearDataFromLastResultEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
0000000000477af0	stp	x22, x21, [sp, #-0x30]!
0000000000477af4	stp	x20, x19, [sp, #0x10]
0000000000477af8	stp	x29, x30, [sp, #0x20]
0000000000477afc	add	x29, sp, #0x20
0000000000477b00	mov	x19, x0
0000000000477b04	strb	wzr, [x0, #0x80]
0000000000477b08	ldr	x8, [x0, #0xd0]
0000000000477b0c	str	x8, [x0, #0xd8]
0000000000477b10	ldp	x22, x20, [x0, #0xe8]
0000000000477b14	cmp	x20, x22
0000000000477b18	b.eq	0x477b38
0000000000477b1c	add	x21, x19, #0xf8
0000000000477b20	sub	x20, x20, #0x30
0000000000477b24	mov	x0, x21
0000000000477b28	mov	x1, x20
0000000000477b2c	bl	__ZNSt3__19allocatorIN33CombiChemEnumeratorImplementation15ConstituentInfoEE7destroyB8ue170006EPS2_
0000000000477b30	cmp	x20, x22
0000000000477b34	b.ne	0x477b20
0000000000477b38	str	x22, [x19, #0xf0]
0000000000477b3c	ldr	x8, [x19, #0x118]
0000000000477b40	str	x8, [x19, #0x120]
0000000000477b44	ldp	x29, x30, [sp, #0x20]
0000000000477b48	ldp	x20, x19, [sp, #0x10]
0000000000477b4c	ldp	x22, x21, [sp], #0x30
0000000000477b50	ret
```

### `CombiChemEnumeratorImplementation::CorrespondenceInfo::~CorrespondenceInfo()`

- **符号原名**：`__ZN33CombiChemEnumeratorImplementation18CorrespondenceInfoD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
0000000000479ae0	stp	x20, x19, [sp, #-0x20]!
0000000000479ae4	stp	x29, x30, [sp, #0x10]
0000000000479ae8	add	x29, sp, #0x10
0000000000479aec	mov	x19, x0
0000000000479af0	ldrsb	w8, [x0, #0x37]
0000000000479af4	tbz	w8, #0x1f, 0x479b00
0000000000479af8	ldr	x0, [x19, #0x20]
0000000000479afc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000479b00	ldrsb	w8, [x19, #0x1f]
0000000000479b04	tbz	w8, #0x1f, 0x479b10
0000000000479b08	ldr	x0, [x19, #0x8]
0000000000479b0c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000479b10	mov	x0, x19
0000000000479b14	ldp	x29, x30, [sp, #0x10]
0000000000479b18	ldp	x20, x19, [sp], #0x20
0000000000479b1c	ret
```

### `CombiChemEnumeratorImplementation::InvalidOrderOfExecution::InvalidOrderOfExecution()`

- **符号原名**：`__ZN33CombiChemEnumeratorImplementation23InvalidOrderOfExecutionC1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
00000000004788ac	stp	x29, x30, [sp, #-0x10]!
00000000004788b0	mov	x29, sp
00000000004788b4	adrp	x1, 444 ; 0x634000
00000000004788b8	add	x1, x1, #0x9dd ; literal pool for: "CombiChemEnumeratorImplementation: Invalid order of execution"
00000000004788bc	bl	0x575404 ; symbol stub for: __ZNSt13runtime_errorC2EPKc
00000000004788c0	adrp	x8, 561 ; 0x6a9000
00000000004788c4	add	x8, x8, #0x420
00000000004788c8	add	x8, x8, #0x10
00000000004788cc	str	x8, [x0]
00000000004788d0	ldp	x29, x30, [sp], #0x10
00000000004788d4	ret
```

### `CombiChemEnumeratorImplementation::~CombiChemEnumeratorImplementation()`

- **符号原名**：`__ZN33CombiChemEnumeratorImplementationD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000479b44	stp	x29, x30, [sp, #-0x10]!
0000000000479b48	mov	x29, sp
0000000000479b4c	bl	__ZN33CombiChemEnumeratorImplementationD2Ev
0000000000479b50	ldp	x29, x30, [sp], #0x10
0000000000479b54	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `CombiChemEnumeratorImplementation::InvalidOrderOfExecution::~InvalidOrderOfExecution()`

- **符号原名**：`__ZN33CombiChemEnumeratorImplementation23InvalidOrderOfExecutionD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000479b58	stp	x29, x30, [sp, #-0x10]!
0000000000479b5c	mov	x29, sp
0000000000479b60	bl	0x575434 ; symbol stub for: __ZNSt13runtime_errorD2Ev
0000000000479b64	ldp	x29, x30, [sp], #0x10
0000000000479b68	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `CombiChemEnumeratorImplementation::InvalidMapping::~InvalidMapping()`

- **符号原名**：`__ZN33CombiChemEnumeratorImplementation14InvalidMappingD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000479c3c	stp	x29, x30, [sp, #-0x10]!
0000000000479c40	mov	x29, sp
0000000000479c44	bl	0x575434 ; symbol stub for: __ZNSt13runtime_errorD2Ev
0000000000479c48	ldp	x29, x30, [sp], #0x10
0000000000479c4c	b	0x5759a4 ; symbol stub for: __ZdlPv
```

