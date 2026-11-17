# 类反汇编规范：`CombiChemBase`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：54

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CombiChemBase::CombiChemBase()` | 32 | Medium |
| `CombiChemBase::CombiChemBase()` | 1 | Trivial/Inline |
| `CombiChemBase::Clear()` | 51 | Complex |
| `CombiChemBase::ExpandLabelsOfReactantsAndProducts()` | 185 | Complex |
| `CombiChemBase::InitializeWithDocument(DocumentMac const&)` | 25 | Medium |
| `CombiChemBase::SetGenericReaction(DocumentMac&)` | 54 | Complex |
| `CombiChemBase::ValidateReaction()` | 783 | Complex |
| `CombiChemBase::NotEnumerableException::~NotEnumerableException()` | 1 | Trivial/Inline |
| `CombiChemBase::CollectConstituentFragments(CDGroupLikeThing const&)` | 144 | Complex |
| `CombiChemBase::IsAtomAnRGroup(ccAtom const&) const` | 48 | Complex |
| `CombiChemBase::ParseComponentOfGenericReaction(CDGroupLikeThing const&)` | 87 | Complex |
| `CombiChemBase::CopyObjectsIntoNewDocument(CDObjectSet<CDObject> const&) const` | 147 | Complex |
| `CombiChemBase::ParseRGroupsOfFragment(CDGroupLikeThing const&)` | 132 | Complex |
| `CombiChemBase::NotASingleReactionException::~NotASingleReactionException()` | 1 | Trivial/Inline |
| `CombiChemBase::NotASingleStepException::~NotASingleStepException()` | 1 | Trivial/Inline |
| `CombiChemBase::ValidateReaction(ccReaction const&)` | 232 | Complex |
| `CombiChemBase::GetGenericReactantCount() const` | 7 | Medium |
| `CombiChemBase::GetComponentCount() const` | 7 | Medium |
| `CombiChemBase::GetGenericReactantOfIndex(DocumentMac&, unsigned long) const` | 221 | Complex |
| `CombiChemBase::DoDataImport(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, DocumentMac&) const` | 64 | Complex |
| `CombiChemBase::AddAssociationMarkers(CDObjectSet<CDObject> const&) const` | 47 | Complex |
| `CombiChemBase::ExtractAtomsAndBonds(CDObjectSet<CDObject> const&) const` | 67 | Complex |
| `CombiChemBase::ClearAssociationMarkersIfPresent(CDObjectSet<CDObject> const&) const` | 30 | Medium |
| `CombiChemBase::MakeTemporaryDocument(DocumentMac const&) const` | 38 | Complex |
| `CombiChemBase::GetComponentOfIndex(DocumentMac&, unsigned long) const` | 222 | Complex |
| `CombiChemBase::GetGenericReactants() const` | 54 | Complex |
| `CombiChemBase::GetComponents() const` | 54 | Complex |
| `CombiChemBase::RemoveReactionAnnotations(CdSelection const&) const` | 144 | Complex |
| `CombiChemBase::GetGenericReaction() const` | 91 | Complex |
| `CombiChemBase::GetFragmentIdForGenericReactantOfIndex(unsigned long) const` | 70 | Complex |
| `CombiChemBase::GetTotalFragmentCount() const` | 4 | Trivial/Inline |
| `CombiChemBase::GetFragmentIDOfIndex(unsigned long) const` | 64 | Complex |
| `CombiChemBase::RemoveUnwantedObjects(DocumentMac&) const` | 23 | Medium |
| `CombiChemBase::RemoveReactionNumbers(CdSelection const&) const` | 11 | Medium |
| `CombiChemBase::RemoveReactionPlusses(CdSelection const&) const` | 96 | Complex |
| `CombiChemBase::GetAttachedDataInfoFromDocument(DocumentMac const&) const` | 83 | Complex |
| `CombiChemBase::CollectAttachedDataTags(CombiChemBase::AttachedDataInfo&) const` | 277 | Complex |
| `CombiChemBase::RecordWhetherAttachedDataIsFromGuidedStereo(CombiChemBase::AttachedDataInfo&) const` | 39 | Complex |
| `CombiChemBase::CopyObjectTagToObject(CDObjectTag&, CDObject&, Page&) const` | 113 | Complex |
| `CombiChemBase::CopyAttachedData(CombiChemBase::AttachedDataInfo const&, std::__1::multimap<unsigned int, CDObject*, std::__1::less<unsigned int>, std::__1::allocator<std::__1::pair<unsigned int const, CDObject*>>> const&, Page&) const` | 303 | Complex |
| `CombiChemBase::GetAttachedDataInfo() const` | 2 | Trivial/Inline |
| `CombiChemBase::AddAttachedDataInfo(std::__1::vector<CombiChemBase::AttachedDataInfo, std::__1::allocator<CombiChemBase::AttachedDataInfo>> const&)` | 13 | Medium |
| `CombiChemBase::MarkAttachedData(std::__1::vector<CombiChemBase::AttachedDataInfo, std::__1::allocator<CombiChemBase::AttachedDataInfo>> const&) const` | 19 | Medium |
| `CombiChemBase::~CombiChemBase()` | 1 | Trivial/Inline |
| `CombiChemBase::~CombiChemBase()` | 5 | Medium |
| `CombiChemBase::NotEnumerableException::~NotEnumerableException()` | 5 | Medium |
| `CombiChemBase::NotASingleReactionException::~NotASingleReactionException()` | 5 | Medium |
| `CombiChemBase::NotASingleStepException::~NotASingleStepException()` | 5 | Medium |
| `CombiChemBase::~CombiChemBase()` | 38 | Complex |
| `CombiChemBase::AttachedDataInfo* std::__1::__uninitialized_allocator_copy_impl[abi:ue170006]<std::__1::allocator<CombiChemBase::AttachedDataInfo>, CombiChemBase::AttachedDataInfo const*, CombiChemBase::AttachedDataInfo const*, CombiChemBase::AttachedDataInfo*>(std::__1::allocator<CombiChemBase::AttachedDataInfo>&, CombiChemBase::AttachedDataInfo const*, CombiChemBase::AttachedDataInfo const*, CombiChemBase::AttachedDataInfo*)` | 48 | Complex |
| `CombiChemBase::AttachedDataInfo* std::__1::__uninitialized_allocator_move_if_noexcept[abi:ue170006]<std::__1::allocator<CombiChemBase::AttachedDataInfo>, CombiChemBase::AttachedDataInfo*, CombiChemBase::AttachedDataInfo*, CombiChemBase::AttachedDataInfo*>(std::__1::allocator<CombiChemBase::AttachedDataInfo>&, CombiChemBase::AttachedDataInfo*, CombiChemBase::AttachedDataInfo*, CombiChemBase::AttachedDataInfo*)` | 41 | Complex |
| `CombiChemBase::Match& std::__1::vector<CombiChemBase::Match, std::__1::allocator<CombiChemBase::Match>>::emplace_back<CombiChemBase::Match&>(CombiChemBase::Match&)` | 81 | Complex |
| `CombiChemBase::Match::Match(CombiChemBase::Match const&)` | 58 | Complex |
| `CombiChemBase::Match* std::__1::__uninitialized_allocator_copy_impl[abi:ue170006]<std::__1::allocator<CombiChemBase::Match>, CombiChemBase::Match*, CombiChemBase::Match*, CombiChemBase::Match*>(std::__1::allocator<CombiChemBase::Match>&, CombiChemBase::Match*, CombiChemBase::Match*, CombiChemBase::Match*)` | 40 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CombiChemBase::ValidateReaction()`

- **符号原名**：`__ZN13CombiChemBase16ValidateReactionEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：783 行

```asm
00000000004721f8	stp	x28, x27, [sp, #-0x60]!
00000000004721fc	stp	x26, x25, [sp, #0x10]
0000000000472200	stp	x24, x23, [sp, #0x20]
0000000000472204	stp	x22, x21, [sp, #0x30]
0000000000472208	stp	x20, x19, [sp, #0x40]
000000000047220c	stp	x29, x30, [sp, #0x50]
0000000000472210	add	x29, sp, #0x50
0000000000472214	sub	sp, sp, #0x2f0
0000000000472218	mov	x19, x0
000000000047221c	ldr	x0, [x0, #0x10]
0000000000472220	bl	__ZNK14RxnInterpreter11IsAReactionEv
0000000000472224	tbz	w0, #0x0, 0x472b0c
0000000000472228	ldr	x0, [x19, #0x10]
000000000047222c	bl	__ZNK14RxnInterpreter10GetSchemesEv
0000000000472230	ldp	x9, x8, [x0]
0000000000472234	sub	x8, x8, x9
0000000000472238	cmp	x8, #0x20
000000000047223c	b.ne	0x472b68
0000000000472240	ldr	x0, [x19, #0x10]
0000000000472244	bl	__ZNK14RxnInterpreter21IsASingleStepReactionEv
0000000000472248	tbz	w0, #0x0, 0x472bc4
000000000047224c	ldr	x0, [x19, #0x10]
0000000000472250	bl	__ZNK14RxnInterpreter21GetAllRxnReactionStepEv
0000000000472254	str	x0, [sp, #0x8]
0000000000472258	ldr	x25, [x0]
000000000047225c	ldp	x8, x9, [x25]
0000000000472260	cmp	x8, x9
0000000000472264	b.eq	0x4729e8
0000000000472268	ldp	x8, x9, [x25, #0x18]
000000000047226c	cmp	x8, x9
0000000000472270	b.eq	0x4729e8
0000000000472274	stp	xzr, xzr, [x29, #-0x70]
0000000000472278	stur	xzr, [x29, #-0x60]
000000000047227c	stp	xzr, xzr, [x29, #-0x80]
0000000000472280	stur	xzr, [x29, #-0x88]
0000000000472284	ldp	x26, x27, [x25]
0000000000472288	cmp	x26, x27
000000000047228c	b.eq	0x47237c
0000000000472290	sub	x8, x29, #0x70
0000000000472294	add	x21, x8, #0x10
0000000000472298	adrp	x22, 545 ; 0x693000
000000000047229c	add	x22, x22, #0x818
00000000004722a0	adrp	x23, 561 ; 0x6a3000
00000000004722a4	add	x23, x23, #0xc78
00000000004722a8	mov	x20, #0x1fffffffffffffff
00000000004722ac	ldr	x0, [x26]
00000000004722b0	cbz	x0, 0x472370
00000000004722b4	mov	x1, x22
00000000004722b8	mov	x2, x23
00000000004722bc	mov	x3, #0x0
00000000004722c0	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000004722c4	cbz	x0, 0x472370
00000000004722c8	mov	x24, x0
00000000004722cc	ldp	x9, x8, [x29, #-0x68]
00000000004722d0	cmp	x9, x8
00000000004722d4	b.hs	0x4722e4
00000000004722d8	str	x24, [x9], #0x8
00000000004722dc	stur	x9, [x29, #-0x68]
00000000004722e0	b	0x472370
00000000004722e4	ldur	x10, [x29, #-0x70]
00000000004722e8	sub	x9, x9, x10
00000000004722ec	asr	x28, x9, #3
00000000004722f0	add	x9, x28, #0x1
00000000004722f4	lsr	x11, x9, #61
00000000004722f8	cbnz	x11, 0x4729b8
00000000004722fc	sub	x8, x8, x10
0000000000472300	asr	x10, x8, #2
0000000000472304	cmp	x10, x9
0000000000472308	csel	x9, x10, x9, hi
000000000047230c	mov	x10, #0x7ffffffffffffff8
0000000000472310	cmp	x8, x10
0000000000472314	csel	x1, x9, x20, lo
0000000000472318	cbz	x1, 0x472328
000000000047231c	mov	x0, x21
0000000000472320	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP16CDGroupLikeThingEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000472324	b	0x47232c
0000000000472328	mov	x0, #0x0
000000000047232c	add	x9, x0, x28, lsl #3
0000000000472330	mov	x10, x9
0000000000472334	str	x24, [x10], #0x8
0000000000472338	ldp	x11, x8, [x29, #-0x70]
000000000047233c	cmp	x8, x11
0000000000472340	b.eq	0x472358
0000000000472344	ldr	x12, [x8, #-0x8]!
0000000000472348	str	x12, [x9, #-0x8]!
000000000047234c	cmp	x8, x11
0000000000472350	b.ne	0x472344
0000000000472354	ldur	x8, [x29, #-0x70]
0000000000472358	add	x11, x0, x1, lsl #3
000000000047235c	stp	x9, x10, [x29, #-0x70]
0000000000472360	stur	x11, [x29, #-0x60]
0000000000472364	cbz	x8, 0x472370
0000000000472368	mov	x0, x8
000000000047236c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000472370	add	x26, x26, #0x8
0000000000472374	cmp	x26, x27
0000000000472378	b.ne	0x4722ac
000000000047237c	ldp	x26, x27, [x25, #0x60]
0000000000472380	cmp	x26, x27
0000000000472384	b.eq	0x472474
0000000000472388	sub	x8, x29, #0x88
000000000047238c	add	x21, x8, #0x10
0000000000472390	adrp	x22, 545 ; 0x693000
0000000000472394	add	x22, x22, #0x818
0000000000472398	adrp	x23, 561 ; 0x6a3000
000000000047239c	add	x23, x23, #0xc78
00000000004723a0	mov	x20, #0x1fffffffffffffff
00000000004723a4	ldr	x0, [x26]
00000000004723a8	cbz	x0, 0x472468
00000000004723ac	mov	x1, x22
00000000004723b0	mov	x2, x23
00000000004723b4	mov	x3, #0x0
00000000004723b8	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000004723bc	cbz	x0, 0x472468
00000000004723c0	mov	x24, x0
00000000004723c4	ldp	x9, x8, [x29, #-0x80]
00000000004723c8	cmp	x9, x8
00000000004723cc	b.hs	0x4723dc
00000000004723d0	str	x24, [x9], #0x8
00000000004723d4	stur	x9, [x29, #-0x80]
00000000004723d8	b	0x472468
00000000004723dc	ldur	x10, [x29, #-0x88]
00000000004723e0	sub	x9, x9, x10
00000000004723e4	asr	x28, x9, #3
00000000004723e8	add	x9, x28, #0x1
00000000004723ec	lsr	x11, x9, #61
00000000004723f0	cbnz	x11, 0x4729c4
00000000004723f4	sub	x8, x8, x10
00000000004723f8	asr	x10, x8, #2
00000000004723fc	cmp	x10, x9
0000000000472400	csel	x9, x10, x9, hi
0000000000472404	mov	x10, #0x7ffffffffffffff8
0000000000472408	cmp	x8, x10
000000000047240c	csel	x1, x9, x20, lo
0000000000472410	cbz	x1, 0x472420
0000000000472414	mov	x0, x21
0000000000472418	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP16CDGroupLikeThingEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000047241c	b	0x472424
0000000000472420	mov	x0, #0x0
0000000000472424	add	x9, x0, x28, lsl #3
0000000000472428	mov	x10, x9
000000000047242c	str	x24, [x10], #0x8
0000000000472430	ldp	x11, x8, [x29, #-0x88]
0000000000472434	cmp	x8, x11
0000000000472438	b.eq	0x472450
000000000047243c	ldr	x12, [x8, #-0x8]!
0000000000472440	str	x12, [x9, #-0x8]!
0000000000472444	cmp	x8, x11
0000000000472448	b.ne	0x47243c
000000000047244c	ldur	x8, [x29, #-0x88]
0000000000472450	add	x11, x0, x1, lsl #3
0000000000472454	stp	x9, x10, [x29, #-0x88]
0000000000472458	stur	x11, [x29, #-0x78]
000000000047245c	cbz	x8, 0x472468
0000000000472460	mov	x0, x8
0000000000472464	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000472468	add	x26, x26, #0x8
000000000047246c	cmp	x26, x27
0000000000472470	b.ne	0x4723a4
0000000000472474	ldp	x26, x27, [x25, #0x78]
0000000000472478	cmp	x26, x27
000000000047247c	b.eq	0x47256c
0000000000472480	sub	x8, x29, #0x88
0000000000472484	add	x21, x8, #0x10
0000000000472488	adrp	x22, 545 ; 0x693000
000000000047248c	add	x22, x22, #0x818
0000000000472490	adrp	x23, 561 ; 0x6a3000
0000000000472494	add	x23, x23, #0xc78
0000000000472498	mov	x20, #0x1fffffffffffffff
000000000047249c	ldr	x0, [x26]
00000000004724a0	cbz	x0, 0x472560
00000000004724a4	mov	x1, x22
00000000004724a8	mov	x2, x23
00000000004724ac	mov	x3, #0x0
00000000004724b0	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000004724b4	cbz	x0, 0x472560
00000000004724b8	mov	x24, x0
00000000004724bc	ldp	x9, x8, [x29, #-0x80]
00000000004724c0	cmp	x9, x8
00000000004724c4	b.hs	0x4724d4
00000000004724c8	str	x24, [x9], #0x8
00000000004724cc	stur	x9, [x29, #-0x80]
00000000004724d0	b	0x472560
00000000004724d4	ldur	x10, [x29, #-0x88]
00000000004724d8	sub	x9, x9, x10
00000000004724dc	asr	x28, x9, #3
00000000004724e0	add	x9, x28, #0x1
00000000004724e4	lsr	x11, x9, #61
00000000004724e8	cbnz	x11, 0x4729d0
00000000004724ec	sub	x8, x8, x10
00000000004724f0	asr	x10, x8, #2
00000000004724f4	cmp	x10, x9
00000000004724f8	csel	x9, x10, x9, hi
00000000004724fc	mov	x10, #0x7ffffffffffffff8
0000000000472500	cmp	x8, x10
0000000000472504	csel	x1, x9, x20, lo
0000000000472508	cbz	x1, 0x472518
000000000047250c	mov	x0, x21
0000000000472510	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP16CDGroupLikeThingEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000472514	b	0x47251c
0000000000472518	mov	x0, #0x0
000000000047251c	add	x9, x0, x28, lsl #3
0000000000472520	mov	x10, x9
0000000000472524	str	x24, [x10], #0x8
0000000000472528	ldp	x11, x8, [x29, #-0x88]
000000000047252c	cmp	x8, x11
0000000000472530	b.eq	0x472548
0000000000472534	ldr	x12, [x8, #-0x8]!
0000000000472538	str	x12, [x9, #-0x8]!
000000000047253c	cmp	x8, x11
0000000000472540	b.ne	0x472534
0000000000472544	ldur	x8, [x29, #-0x88]
0000000000472548	add	x11, x0, x1, lsl #3
000000000047254c	stp	x9, x10, [x29, #-0x88]
0000000000472550	stur	x11, [x29, #-0x78]
0000000000472554	cbz	x8, 0x472560
0000000000472558	mov	x0, x8
000000000047255c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000472560	add	x26, x26, #0x8
0000000000472564	cmp	x26, x27
0000000000472568	b.ne	0x47249c
000000000047256c	ldp	x26, x25, [x25, #0x18]
0000000000472570	cmp	x26, x25
0000000000472574	b.eq	0x472664
0000000000472578	sub	x8, x29, #0x88
000000000047257c	add	x21, x8, #0x10
0000000000472580	adrp	x22, 545 ; 0x693000
0000000000472584	add	x22, x22, #0x818
0000000000472588	adrp	x23, 561 ; 0x6a3000
000000000047258c	add	x23, x23, #0xc78
0000000000472590	mov	x27, #0x7ffffffffffffff8
0000000000472594	mov	x20, #0x1fffffffffffffff
0000000000472598	ldr	x0, [x26]
000000000047259c	cbz	x0, 0x472658
00000000004725a0	mov	x1, x22
00000000004725a4	mov	x2, x23
00000000004725a8	mov	x3, #0x0
00000000004725ac	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000004725b0	cbz	x0, 0x472658
00000000004725b4	mov	x24, x0
00000000004725b8	ldp	x9, x8, [x29, #-0x80]
00000000004725bc	cmp	x9, x8
00000000004725c0	b.hs	0x4725d0
00000000004725c4	str	x24, [x9], #0x8
00000000004725c8	stur	x9, [x29, #-0x80]
00000000004725cc	b	0x472658
00000000004725d0	ldur	x10, [x29, #-0x88]
00000000004725d4	sub	x9, x9, x10
00000000004725d8	asr	x28, x9, #3
00000000004725dc	add	x9, x28, #0x1
; ... (truncated 533 instructions)
```

### `CombiChemBase::CopyAttachedData(CombiChemBase::AttachedDataInfo const&, std::__1::multimap<unsigned int, CDObject*, std::__1::less<unsigned int>, std::__1::allocator<std::__1::pair<unsigned int const, CDObject*>>> const&, Page&) const`

- **符号原名**：`__ZNK13CombiChemBase16CopyAttachedDataERKNS_16AttachedDataInfoERKNSt3__18multimapIjP8CDObjectNS3_4lessIjEENS3_9allocatorINS3_4pairIKjS6_EEEEEER4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：303 行

```asm
0000000000475854	sub	sp, sp, #0x130
0000000000475858	stp	x28, x27, [sp, #0xd0]
000000000047585c	stp	x26, x25, [sp, #0xe0]
0000000000475860	stp	x24, x23, [sp, #0xf0]
0000000000475864	stp	x22, x21, [sp, #0x100]
0000000000475868	stp	x20, x19, [sp, #0x110]
000000000047586c	stp	x29, x30, [sp, #0x120]
0000000000475870	add	x29, sp, #0x120
0000000000475874	mov	x19, x3
0000000000475878	mov	x20, x2
000000000047587c	mov	x21, x1
0000000000475880	sub	x8, x29, #0x78
0000000000475884	add	x28, x8, #0x8
0000000000475888	stp	xzr, xzr, [x29, #-0x70]
000000000047588c	stur	x28, [x29, #-0x78]
0000000000475890	ldr	x22, [x1, #0x8]
0000000000475894	add	x0, x22, #0x10
0000000000475898	add	x8, sp, #0x90
000000000047589c	bl	0x574b1c ; symbol stub for: __ZNK11CDObjectSetI8CDObjectE18GetAveragePositionEv
00000000004758a0	ldr	x0, [x21, #0x10]
00000000004758a4	ldr	x8, [x0]
00000000004758a8	ldr	x9, [x8, #0x1f8]
00000000004758ac	add	x8, sp, #0x70
00000000004758b0	blr	x9
00000000004758b4	ldr	x27, [x22, #0x10]
00000000004758b8	add	x25, x22, #0x18
00000000004758bc	cmp	x27, x25
00000000004758c0	b.eq	0x4759bc
00000000004758c4	mov	x26, sp
00000000004758c8	adrp	x22, 517 ; 0x67a000
00000000004758cc	ldr	x22, [x22, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004758d0	ldr	x0, [x27, #0x20]
00000000004758d4	bl	__ZNK8CDObject20GetAssociationMarkerEv
00000000004758d8	str	w0, [sp, #0x50]
00000000004758dc	cbz	w0, 0x475984
00000000004758e0	add	x1, sp, #0x50
00000000004758e4	mov	x0, x20
00000000004758e8	bl	__ZNKSt3__16__treeINS_12__value_typeIjP8CDObjectEENS_19__map_value_compareIjS4_NS_4lessIjEELb1EEENS_9allocatorIS4_EEE19__equal_range_multiIjEENS_4pairINS_21__tree_const_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEESJ_EERKT_
00000000004758ec	mov	x24, x0
00000000004758f0	mov	x23, x1
00000000004758f4	cmp	x0, x1
00000000004758f8	b.eq	0x475984
00000000004758fc	ldr	x0, [x24, #0x28]
0000000000475900	bl	__ZNK8CDObject11GetFragmentEv
0000000000475904	cbz	x0, 0x47594c
0000000000475908	ldr	x0, [x24, #0x28]
000000000047590c	bl	__ZNK8CDObject11GetFragmentEv
0000000000475910	ldr	w8, [x0, #0x2c]
0000000000475914	str	w8, [sp]
0000000000475918	str	x26, [sp, #0x18]
000000000047591c	sub	x0, x29, #0x78
0000000000475920	mov	x1, sp
0000000000475924	add	x3, sp, #0x18
0000000000475928	sub	x4, x29, #0x60
000000000047592c	mov	x2, x22
0000000000475930	bl	__ZNSt3__16__treeINS_12__value_typeIi11CDObjectSetI8CDObjectEEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000475934	add	x0, x0, #0x28
0000000000475938	ldr	x8, [x24, #0x28]
000000000047593c	str	x8, [sp, #0x18]
0000000000475940	add	x1, sp, #0x18
0000000000475944	add	x2, sp, #0x18
0000000000475948	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000047594c	ldr	x9, [x24, #0x8]
0000000000475950	cbz	x9, 0x475964
0000000000475954	mov	x8, x9
0000000000475958	ldr	x9, [x9]
000000000047595c	cbnz	x9, 0x475954
0000000000475960	b	0x475978
0000000000475964	ldr	x8, [x24, #0x10]
0000000000475968	ldr	x9, [x8]
000000000047596c	cmp	x9, x24
0000000000475970	mov	x24, x8
0000000000475974	b.ne	0x475964
0000000000475978	mov	x24, x8
000000000047597c	cmp	x8, x23
0000000000475980	b.ne	0x4758fc
0000000000475984	ldr	x9, [x27, #0x8]
0000000000475988	cbz	x9, 0x47599c
000000000047598c	mov	x8, x9
0000000000475990	ldr	x9, [x9]
0000000000475994	cbnz	x9, 0x47598c
0000000000475998	b	0x4759b0
000000000047599c	ldr	x8, [x27, #0x10]
00000000004759a0	ldr	x9, [x8]
00000000004759a4	cmp	x9, x27
00000000004759a8	mov	x27, x8
00000000004759ac	b.ne	0x47599c
00000000004759b0	mov	x27, x8
00000000004759b4	cmp	x8, x25
00000000004759b8	b.ne	0x4758d0
00000000004759bc	ldur	x23, [x29, #-0x78]
00000000004759c0	cmp	x23, x28
00000000004759c4	b.eq	0x475bd4
00000000004759c8	adrp	x8, 283 ; 0x590000
00000000004759cc	add	x8, x8, #0xd94
00000000004759d0	ldr	w22, [x8]
00000000004759d4	adrp	x24, 524 ; 0x681000
00000000004759d8	add	x24, x24, #0x400
00000000004759dc	ldr	w1, [x23, #0x20]
00000000004759e0	mov	x0, x19
00000000004759e4	bl	__ZN4Page13GetObjectByIDEi
00000000004759e8	cbz	x0, 0x475b9c
00000000004759ec	adrp	x1, 542 ; 0x693000
00000000004759f0	add	x1, x1, #0x818
00000000004759f4	mov	x2, x24
00000000004759f8	mov	x3, #0x0
00000000004759fc	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000475a00	cbz	x0, 0x475b9c
0000000000475a04	ldrb	w8, [x21, #0x18]
0000000000475a08	cbz	w8, 0x475a14
0000000000475a0c	mov	w1, #0x1
0000000000475a10	bl	__ZN10CDFragment19SetFromGuidedStereoEb
0000000000475a14	add	x26, x23, #0x28
0000000000475a18	add	x8, sp, #0x50
0000000000475a1c	mov	x0, x26
0000000000475a20	bl	0x574b1c ; symbol stub for: __ZNK11CDObjectSetI8CDObjectE18GetAveragePositionEv
0000000000475a24	ldr	x8, [x21, #0x10]
0000000000475a28	add	x1, x8, #0xf0
0000000000475a2c	add	x2, x8, #0x108
0000000000475a30	add	x0, sp, #0x18
0000000000475a34	bl	__ZN12StyledStringIcEC2ERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERKNS1_6vectorI19CaptionStyleElementNS5_ISB_EEEE
0000000000475a38	ldr	x8, [x21, #0x8]
0000000000475a3c	add	x1, x8, #0xa8
0000000000475a40	add	x2, sp, #0x18
0000000000475a44	mov	x0, x19
0000000000475a48	mov	x3, x22
0000000000475a4c	bl	__ZN4Page22MakeCDChemicalPropertyERKNSt3__13setI23CDXChemicalPropertyTypeNS0_4lessIS2_EENS0_9allocatorIS2_EEEEP12StyledStringIcEi
0000000000475a50	mov	x25, x0
0000000000475a54	ldr	x8, [x21, #0x8]
0000000000475a58	ldrb	w8, [x8, #0xa0]
0000000000475a5c	cbz	w8, 0x475a6c
0000000000475a60	mov	x0, x25
0000000000475a64	bl	__ZN18CDChemicalProperty8ActivateEv
0000000000475a68	b	0x475a74
0000000000475a6c	mov	x0, x25
0000000000475a70	bl	__ZN18CDChemicalProperty10DeactivateEv
0000000000475a74	ldr	x8, [x21, #0x8]
0000000000475a78	add	x1, x8, #0xe8
0000000000475a7c	add	x0, x25, #0xe8
0000000000475a80	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000475a84	ldr	x8, [x21, #0x8]
0000000000475a88	ldr	d0, [x8, #0x98]
0000000000475a8c	ldur	q1, [x8, #0x88]
0000000000475a90	stur	q1, [x25, #0x88]
0000000000475a94	str	d0, [x25, #0x98]
0000000000475a98	add	x27, x25, #0x28
0000000000475a9c	ldr	w1, [x8, #0x30]
0000000000475aa0	mov	x0, x27
0000000000475aa4	bl	__ZN20CDPositionableObject14SetPositioningE15PositioningType
0000000000475aa8	ldr	x8, [x21, #0x8]
0000000000475aac	ldr	q0, [x8, #0x40]
0000000000475ab0	str	q0, [sp]
0000000000475ab4	ldr	d0, [x8, #0x50]
0000000000475ab8	str	d0, [sp, #0x10]
0000000000475abc	mov	x1, sp
0000000000475ac0	mov	x0, x27
0000000000475ac4	bl	__ZN20CDPositionableObject20SetPositioningOffsetERKN2cs15PointTemplate3DIdEE
0000000000475ac8	ldr	x0, [x21, #0x8]
0000000000475acc	bl	__ZNK18CDChemicalProperty23IsChemicallySignificantEv
0000000000475ad0	mov	x1, x0
0000000000475ad4	mov	x0, x25
0000000000475ad8	bl	__ZN18CDChemicalProperty24SetChemicallySignificantEb
0000000000475adc	ldr	x8, [x25]
0000000000475ae0	ldr	x8, [x8, #0x70]
0000000000475ae4	mov	x0, x25
0000000000475ae8	mov	x1, x26
0000000000475aec	blr	x8
0000000000475af0	ldr	x0, [x25, #0xe0]
0000000000475af4	ldr	x8, [x21, #0x10]
0000000000475af8	add	x1, x8, #0xf0
0000000000475afc	ldr	x8, [x0]
0000000000475b00	ldr	x8, [x8, #0x480]
0000000000475b04	mov	w2, #0x0
0000000000475b08	blr	x8
0000000000475b0c	ldr	x26, [x25, #0xe0]
0000000000475b10	ldr	x0, [x21, #0x10]
0000000000475b14	ldr	x8, [x0]
0000000000475b18	ldr	x9, [x8, #0x478]
0000000000475b1c	mov	x8, sp
0000000000475b20	blr	x9
0000000000475b24	mov	x1, sp
0000000000475b28	mov	x0, x26
0000000000475b2c	bl	__ZN6CDText9SetStylesERKNSt3__16vectorI19CaptionStyleElementNS0_9allocatorIS2_EEEE
0000000000475b30	ldr	x0, [sp]
0000000000475b34	cbz	x0, 0x475b40
0000000000475b38	str	x0, [sp, #0x8]
0000000000475b3c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000475b40	ldr	x0, [x25, #0xe0]
0000000000475b44	ldr	x8, [x21, #0x10]
0000000000475b48	ldrb	w1, [x8, #0x3c]
0000000000475b4c	ldr	x8, [x0]
0000000000475b50	ldr	x8, [x8, #0x28]
0000000000475b54	blr	x8
0000000000475b58	ldr	x0, [x25, #0xe0]
0000000000475b5c	ldr	d0, [sp, #0x80]
0000000000475b60	ldr	d1, [sp, #0xa0]
0000000000475b64	fsub	d0, d0, d1
0000000000475b68	ldr	d1, [sp, #0x60]
0000000000475b6c	fadd	d0, d0, d1
0000000000475b70	ldr	q1, [sp, #0x70]
0000000000475b74	ldr	q2, [sp, #0x90]
0000000000475b78	fsub.2d	v1, v1, v2
0000000000475b7c	ldr	q2, [sp, #0x50]
0000000000475b80	fadd.2d	v1, v1, v2
0000000000475b84	str	q1, [sp]
0000000000475b88	str	d0, [sp, #0x10]
0000000000475b8c	mov	x1, sp
0000000000475b90	bl	__ZNK6CDText14SetRawPositionERKN2cs15PointTemplate3DIdEE
0000000000475b94	add	x0, sp, #0x18
0000000000475b98	bl	__ZN12StyledStringIcED2Ev
0000000000475b9c	ldr	x9, [x23, #0x8]
0000000000475ba0	cbz	x9, 0x475bb4
0000000000475ba4	mov	x8, x9
0000000000475ba8	ldr	x9, [x9]
0000000000475bac	cbnz	x9, 0x475ba4
0000000000475bb0	b	0x475bc8
0000000000475bb4	ldr	x8, [x23, #0x10]
0000000000475bb8	ldr	x9, [x8]
0000000000475bbc	cmp	x9, x23
0000000000475bc0	mov	x23, x8
0000000000475bc4	b.ne	0x475bb4
0000000000475bc8	mov	x23, x8
0000000000475bcc	cmp	x8, x28
0000000000475bd0	b.ne	0x4759dc
0000000000475bd4	ldp	x24, x25, [x21, #0x20]
0000000000475bd8	cmp	x24, x25
0000000000475bdc	b.eq	0x475c6c
0000000000475be0	ldr	x21, [x24]
0000000000475be4	ldr	x0, [x21, #0x2a0]
0000000000475be8	cbz	x0, 0x475c64
0000000000475bec	bl	__ZNK8CDObject20GetAssociationMarkerEv
0000000000475bf0	cbz	w0, 0x475c64
0000000000475bf4	ldr	x0, [x21, #0x2a0]
0000000000475bf8	bl	__ZNK8CDObject20GetAssociationMarkerEv
0000000000475bfc	str	w0, [sp, #0x18]
0000000000475c00	add	x1, sp, #0x18
0000000000475c04	mov	x0, x20
0000000000475c08	bl	__ZNKSt3__16__treeINS_12__value_typeIjP8CDObjectEENS_19__map_value_compareIjS4_NS_4lessIjEELb1EEENS_9allocatorIS4_EEE19__equal_range_multiIjEENS_4pairINS_21__tree_const_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEESJ_EERKT_
0000000000475c0c	mov	x23, x0
0000000000475c10	mov	x22, x1
0000000000475c14	cmp	x0, x1
0000000000475c18	b.eq	0x475c64
0000000000475c1c	ldr	x2, [x23, #0x28]
0000000000475c20	mov	x1, x21
0000000000475c24	mov	x3, x19
0000000000475c28	bl	__ZNK13CombiChemBase21CopyObjectTagToObjectER11CDObjectTagR8CDObjectR4Page
0000000000475c2c	ldr	x9, [x23, #0x8]
0000000000475c30	cbz	x9, 0x475c44
0000000000475c34	mov	x8, x9
0000000000475c38	ldr	x9, [x9]
; ... (truncated 53 instructions)
```

### `CombiChemBase::CollectAttachedDataTags(CombiChemBase::AttachedDataInfo&) const`

- **符号原名**：`__ZNK13CombiChemBase23CollectAttachedDataTagsERNS_16AttachedDataInfoE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：277 行

```asm
00000000004751a0	sub	sp, sp, #0x80
00000000004751a4	stp	x28, x27, [sp, #0x20]
00000000004751a8	stp	x26, x25, [sp, #0x30]
00000000004751ac	stp	x24, x23, [sp, #0x40]
00000000004751b0	stp	x22, x21, [sp, #0x50]
00000000004751b4	stp	x20, x19, [sp, #0x60]
00000000004751b8	stp	x29, x30, [sp, #0x70]
00000000004751bc	add	x29, sp, #0x70
00000000004751c0	ldr	x8, [x1, #0x8]
00000000004751c4	ldr	x22, [x8, #0x10]
00000000004751c8	add	x28, x8, #0x18
00000000004751cc	cmp	x22, x28
00000000004751d0	b.eq	0x4755a4
00000000004751d4	mov	x19, x1
00000000004751d8	add	x20, x1, #0x20
00000000004751dc	add	x21, x1, #0x30
00000000004751e0	adrp	x24, 431 ; 0x624000
00000000004751e4	add	x24, x24, #0x692 ; literal pool for: "attachedDataSearchOperator"
00000000004751e8	adrp	x25, 433 ; 0x626000
00000000004751ec	add	x25, x25, #0x178 ; literal pool for: "userstereo"
00000000004751f0	ldr	x26, [x22, #0x20]
00000000004751f4	add	x0, sp, #0x8
00000000004751f8	adrp	x1, 429 ; 0x622000
00000000004751fc	add	x1, x1, #0xc13 ; literal pool for: "attachedData"
0000000000475200	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000475204	add	x1, sp, #0x8
0000000000475208	mov	x0, x26
000000000047520c	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000475210	mov	x27, x0
0000000000475214	ldrsb	w8, [sp, #0x1f]
0000000000475218	tbnz	w8, #0x1f, 0x475224
000000000047521c	cbnz	x27, 0x475230
0000000000475220	b	0x4752d4
0000000000475224	ldr	x0, [sp, #0x8]
0000000000475228	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000047522c	cbz	x27, 0x4752d4
0000000000475230	ldp	x8, x9, [x19, #0x28]
0000000000475234	cmp	x8, x9
0000000000475238	b.eq	0x475248
000000000047523c	str	x27, [x8], #0x8
0000000000475240	str	x8, [x19, #0x28]
0000000000475244	b	0x4752d4
0000000000475248	ldr	x9, [x20]
000000000047524c	sub	x8, x8, x9
0000000000475250	asr	x23, x8, #3
0000000000475254	add	x9, x23, #0x1
0000000000475258	lsr	x10, x9, #61
000000000047525c	cbnz	x10, 0x4755c4
0000000000475260	asr	x10, x8, #2
0000000000475264	cmp	x10, x9
0000000000475268	csel	x9, x10, x9, hi
000000000047526c	mov	x10, #0x7ffffffffffffff8
0000000000475270	cmp	x8, x10
0000000000475274	mov	x8, #0x1fffffffffffffff
0000000000475278	csel	x1, x9, x8, lo
000000000047527c	cbz	x1, 0x47528c
0000000000475280	mov	x0, x21
0000000000475284	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP11CDObjectTagEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000475288	b	0x475290
000000000047528c	mov	x0, #0x0
0000000000475290	add	x9, x0, x23, lsl #3
0000000000475294	mov	x10, x9
0000000000475298	str	x27, [x10], #0x8
000000000047529c	ldp	x11, x8, [x19, #0x20]
00000000004752a0	cmp	x8, x11
00000000004752a4	b.eq	0x4752bc
00000000004752a8	ldr	x12, [x8, #-0x8]!
00000000004752ac	str	x12, [x9, #-0x8]!
00000000004752b0	cmp	x8, x11
00000000004752b4	b.ne	0x4752a8
00000000004752b8	ldr	x8, [x20]
00000000004752bc	add	x11, x0, x1, lsl #3
00000000004752c0	stp	x9, x10, [x19, #0x20]
00000000004752c4	str	x11, [x19, #0x30]
00000000004752c8	cbz	x8, 0x4752d4
00000000004752cc	mov	x0, x8
00000000004752d0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004752d4	add	x0, sp, #0x8
00000000004752d8	adrp	x1, 431 ; 0x624000
00000000004752dc	add	x1, x1, #0x6b5 ; literal pool for: "attachedDataTagPosition"
00000000004752e0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004752e4	add	x1, sp, #0x8
00000000004752e8	mov	x0, x26
00000000004752ec	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004752f0	mov	x27, x0
00000000004752f4	ldrsb	w8, [sp, #0x1f]
00000000004752f8	tbnz	w8, #0x1f, 0x475304
00000000004752fc	cbnz	x27, 0x475310
0000000000475300	b	0x4753b4
0000000000475304	ldr	x0, [sp, #0x8]
0000000000475308	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000047530c	cbz	x27, 0x4753b4
0000000000475310	ldp	x8, x9, [x19, #0x28]
0000000000475314	cmp	x8, x9
0000000000475318	b.eq	0x475328
000000000047531c	str	x27, [x8], #0x8
0000000000475320	str	x8, [x19, #0x28]
0000000000475324	b	0x4753b4
0000000000475328	ldr	x9, [x20]
000000000047532c	sub	x8, x8, x9
0000000000475330	asr	x23, x8, #3
0000000000475334	add	x9, x23, #0x1
0000000000475338	lsr	x10, x9, #61
000000000047533c	cbnz	x10, 0x4755c4
0000000000475340	asr	x10, x8, #2
0000000000475344	cmp	x10, x9
0000000000475348	csel	x9, x10, x9, hi
000000000047534c	mov	x10, #0x7ffffffffffffff8
0000000000475350	cmp	x8, x10
0000000000475354	mov	x8, #0x1fffffffffffffff
0000000000475358	csel	x1, x9, x8, lo
000000000047535c	cbz	x1, 0x47536c
0000000000475360	mov	x0, x21
0000000000475364	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP11CDObjectTagEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000475368	b	0x475370
000000000047536c	mov	x0, #0x0
0000000000475370	add	x9, x0, x23, lsl #3
0000000000475374	mov	x10, x9
0000000000475378	str	x27, [x10], #0x8
000000000047537c	ldp	x11, x8, [x19, #0x20]
0000000000475380	cmp	x8, x11
0000000000475384	b.eq	0x47539c
0000000000475388	ldr	x12, [x8, #-0x8]!
000000000047538c	str	x12, [x9, #-0x8]!
0000000000475390	cmp	x8, x11
0000000000475394	b.ne	0x475388
0000000000475398	ldr	x8, [x20]
000000000047539c	add	x11, x0, x1, lsl #3
00000000004753a0	stp	x9, x10, [x19, #0x20]
00000000004753a4	str	x11, [x19, #0x30]
00000000004753a8	cbz	x8, 0x4753b4
00000000004753ac	mov	x0, x8
00000000004753b0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004753b4	add	x0, sp, #0x8
00000000004753b8	mov	x1, x24
00000000004753bc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004753c0	add	x1, sp, #0x8
00000000004753c4	mov	x0, x26
00000000004753c8	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004753cc	mov	x27, x0
00000000004753d0	ldrsb	w8, [sp, #0x1f]
00000000004753d4	tbnz	w8, #0x1f, 0x4753e0
00000000004753d8	cbnz	x27, 0x4753ec
00000000004753dc	b	0x475490
00000000004753e0	ldr	x0, [sp, #0x8]
00000000004753e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004753e8	cbz	x27, 0x475490
00000000004753ec	ldp	x8, x9, [x19, #0x28]
00000000004753f0	cmp	x8, x9
00000000004753f4	b.eq	0x475404
00000000004753f8	str	x27, [x8], #0x8
00000000004753fc	str	x8, [x19, #0x28]
0000000000475400	b	0x475490
0000000000475404	ldr	x9, [x20]
0000000000475408	sub	x8, x8, x9
000000000047540c	asr	x23, x8, #3
0000000000475410	add	x9, x23, #0x1
0000000000475414	lsr	x10, x9, #61
0000000000475418	cbnz	x10, 0x4755c4
000000000047541c	asr	x10, x8, #2
0000000000475420	cmp	x10, x9
0000000000475424	csel	x9, x10, x9, hi
0000000000475428	mov	x10, #0x7ffffffffffffff8
000000000047542c	cmp	x8, x10
0000000000475430	mov	x8, #0x1fffffffffffffff
0000000000475434	csel	x1, x9, x8, lo
0000000000475438	cbz	x1, 0x475448
000000000047543c	mov	x0, x21
0000000000475440	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP11CDObjectTagEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000475444	b	0x47544c
0000000000475448	mov	x0, #0x0
000000000047544c	add	x9, x0, x23, lsl #3
0000000000475450	mov	x10, x9
0000000000475454	str	x27, [x10], #0x8
0000000000475458	ldp	x11, x8, [x19, #0x20]
000000000047545c	cmp	x8, x11
0000000000475460	b.eq	0x475478
0000000000475464	ldr	x12, [x8, #-0x8]!
0000000000475468	str	x12, [x9, #-0x8]!
000000000047546c	cmp	x8, x11
0000000000475470	b.ne	0x475464
0000000000475474	ldr	x8, [x20]
0000000000475478	add	x11, x0, x1, lsl #3
000000000047547c	stp	x9, x10, [x19, #0x20]
0000000000475480	str	x11, [x19, #0x30]
0000000000475484	cbz	x8, 0x475490
0000000000475488	mov	x0, x8
000000000047548c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000475490	add	x0, sp, #0x8
0000000000475494	mov	x1, x25
0000000000475498	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000047549c	add	x1, sp, #0x8
00000000004754a0	mov	x0, x26
00000000004754a4	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004754a8	mov	x26, x0
00000000004754ac	ldrsb	w8, [sp, #0x1f]
00000000004754b0	tbnz	w8, #0x1f, 0x4754bc
00000000004754b4	cbnz	x26, 0x4754c8
00000000004754b8	b	0x47556c
00000000004754bc	ldr	x0, [sp, #0x8]
00000000004754c0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004754c4	cbz	x26, 0x47556c
00000000004754c8	ldp	x8, x9, [x19, #0x28]
00000000004754cc	cmp	x8, x9
00000000004754d0	b.eq	0x4754e0
00000000004754d4	str	x26, [x8], #0x8
00000000004754d8	str	x8, [x19, #0x28]
00000000004754dc	b	0x47556c
00000000004754e0	ldr	x9, [x20]
00000000004754e4	sub	x8, x8, x9
00000000004754e8	asr	x23, x8, #3
00000000004754ec	add	x9, x23, #0x1
00000000004754f0	lsr	x10, x9, #61
00000000004754f4	cbnz	x10, 0x4755c4
00000000004754f8	asr	x10, x8, #2
00000000004754fc	cmp	x10, x9
0000000000475500	csel	x9, x10, x9, hi
0000000000475504	mov	x10, #0x7ffffffffffffff8
0000000000475508	cmp	x8, x10
000000000047550c	mov	x8, #0x1fffffffffffffff
0000000000475510	csel	x1, x9, x8, lo
0000000000475514	cbz	x1, 0x475524
0000000000475518	mov	x0, x21
000000000047551c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP11CDObjectTagEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000475520	b	0x475528
0000000000475524	mov	x0, #0x0
0000000000475528	add	x9, x0, x23, lsl #3
000000000047552c	mov	x10, x9
0000000000475530	str	x26, [x10], #0x8
0000000000475534	ldp	x11, x8, [x19, #0x20]
0000000000475538	cmp	x8, x11
000000000047553c	b.eq	0x475554
0000000000475540	ldr	x12, [x8, #-0x8]!
0000000000475544	str	x12, [x9, #-0x8]!
0000000000475548	cmp	x8, x11
000000000047554c	b.ne	0x475540
0000000000475550	ldr	x8, [x20]
0000000000475554	add	x11, x0, x1, lsl #3
0000000000475558	stp	x9, x10, [x19, #0x20]
000000000047555c	str	x11, [x19, #0x30]
0000000000475560	cbz	x8, 0x47556c
0000000000475564	mov	x0, x8
0000000000475568	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000047556c	ldr	x9, [x22, #0x8]
0000000000475570	cbz	x9, 0x475584
0000000000475574	mov	x8, x9
0000000000475578	ldr	x9, [x9]
000000000047557c	cbnz	x9, 0x475574
0000000000475580	b	0x475598
0000000000475584	ldr	x8, [x22, #0x10]
; ... (truncated 27 instructions)
```

### `CombiChemBase::ValidateReaction(ccReaction const&)`

- **符号原名**：`__ZN13CombiChemBase16ValidateReactionERK10ccReaction`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：232 行

```asm
000000000047382c	stp	x22, x21, [sp, #-0x30]!
0000000000473830	stp	x20, x19, [sp, #0x10]
0000000000473834	stp	x29, x30, [sp, #0x20]
0000000000473838	add	x29, sp, #0x20
000000000047383c	sub	sp, sp, #0x3a0
0000000000473840	mov	x19, x0
0000000000473844	add	x0, sp, #0x138
0000000000473848	bl	0x573c40 ; symbol stub for: __ZN17ccGenericReactionC1ERK10ccReaction
000000000047384c	add	x0, sp, #0x138
0000000000473850	mov	w1, #0x0
0000000000473854	mov	w2, #0x20
0000000000473858	mov	w3, #0x10
000000000047385c	mov	x4, #0x0
0000000000473860	bl	0x574cf0 ; symbol stub for: __ZNK17ccGenericReaction8ValidateEjPP5ccErrS2_Pb
0000000000473864	ldr	x0, [x19, #0x18]
0000000000473868	cbz	x0, 0x47390c
000000000047386c	mov	w1, #0x1
0000000000473870	bl	0x574024 ; symbol stub for: __ZN21ccChemCombi_Reactions24SetMergeMultipleMappingsEb
0000000000473874	ldr	x0, [x19, #0x18]
0000000000473878	mov	w1, #0x1
000000000047387c	bl	0x57403c ; symbol stub for: __ZN21ccChemCombi_Reactions28SetSuppressBystanderProductsEb
0000000000473880	ldr	x0, [x19, #0x18]
0000000000473884	mov	w1, #0x1
0000000000473888	bl	0x574030 ; symbol stub for: __ZN21ccChemCombi_Reactions26SetReverseEnumerationOrderEb
000000000047388c	ldr	x0, [x19, #0x18]
0000000000473890	mov	w1, #0x0
0000000000473894	bl	0x574018 ; symbol stub for: __ZN21ccChemCombi_Reactions21SetSuppressDuplicatesEb
0000000000473898	stp	xzr, xzr, [sp, #0x38]
000000000047389c	str	xzr, [sp, #0x30]
00000000004738a0	ldr	x0, [x19, #0x18]
00000000004738a4	ldr	x8, [x0]
00000000004738a8	ldr	x8, [x8, #0x10]
00000000004738ac	add	x1, sp, #0x138
00000000004738b0	add	x2, sp, #0x30
00000000004738b4	mov	w3, #0x0
00000000004738b8	blr	x8
00000000004738bc	ldr	x0, [x19, #0x18]
00000000004738c0	mov	w1, #0x0
00000000004738c4	mov	w2, #0x0
00000000004738c8	mov	w3, #0x0
00000000004738cc	mov	x4, #0x0
00000000004738d0	bl	0x573ff4 ; symbol stub for: __ZN21ccChemCombi_Reactions13PrepareToClipEiijP14csTimeout_Base
00000000004738d4	ldr	x0, [x19, #0x18]
00000000004738d8	bl	0x57400c ; symbol stub for: __ZN21ccChemCombi_Reactions18GetGenericReactionEv
00000000004738dc	cbz	x0, 0x473970
00000000004738e0	ldrsb	w8, [sp, #0x47]
00000000004738e4	tbz	w8, #0x1f, 0x4738f0
00000000004738e8	ldr	x0, [sp, #0x30]
00000000004738ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004738f0	add	x0, sp, #0x138
00000000004738f4	bl	0x573c4c ; symbol stub for: __ZN17ccGenericReactionD1Ev
00000000004738f8	add	sp, sp, #0x3a0
00000000004738fc	ldp	x29, x30, [sp, #0x20]
0000000000473900	ldp	x20, x19, [sp, #0x10]
0000000000473904	ldp	x22, x21, [sp], #0x30
0000000000473908	ret
000000000047390c	mov	w0, #0x20
0000000000473910	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000473914	mov	x20, x0
0000000000473918	adrp	x1, 449 ; 0x634000
000000000047391c	add	x1, x1, #0x7cf ; literal pool for: "enumerator"
0000000000473920	add	x0, sp, #0x30
0000000000473924	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000473928	adrp	x1, 449 ; 0x634000
000000000047392c	add	x1, x1, #0x742 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/CombiChemBase.cpp"
0000000000473930	add	x0, sp, #0x18
0000000000473934	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000473938	mov	w21, #0x1
000000000047393c	add	x1, sp, #0x30
0000000000473940	add	x2, sp, #0x18
0000000000473944	mov	x0, x20
0000000000473948	mov	w3, #0x1ad
000000000047394c	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
0000000000473950	mov	w21, #0x0
0000000000473954	adrp	x1, 519 ; 0x67a000
0000000000473958	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
000000000047395c	adrp	x2, 518 ; 0x679000
0000000000473960	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
0000000000473964	mov	x0, x20
0000000000473968	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000047396c	b	0x473b48
0000000000473970	mov	w0, #0x20
0000000000473974	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000473978	mov	x20, x0
000000000047397c	adrp	x1, 449 ; 0x634000
0000000000473980	add	x1, x1, #0x7da ; literal pool for: "combiGenericReaction"
0000000000473984	add	x0, sp, #0x18
0000000000473988	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000047398c	adrp	x1, 449 ; 0x634000
0000000000473990	add	x1, x1, #0x742 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/CombiChemBase.cpp"
0000000000473994	mov	x0, sp
0000000000473998	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000047399c	mov	w21, #0x1
00000000004739a0	add	x1, sp, #0x18
00000000004739a4	mov	x2, sp
00000000004739a8	mov	x0, x20
00000000004739ac	mov	w3, #0x1bb
00000000004739b0	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000004739b4	mov	w21, #0x0
00000000004739b8	adrp	x1, 519 ; 0x67a000
00000000004739bc	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000004739c0	adrp	x2, 518 ; 0x679000
00000000004739c4	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000004739c8	mov	x0, x20
00000000004739cc	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000004739d0	b	0x473b48
00000000004739d4	mov	x19, x0
00000000004739d8	ldrsb	w8, [sp, #0x17]
00000000004739dc	tbz	w8, #0x1f, 0x4739e8
00000000004739e0	ldr	x0, [sp]
00000000004739e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004739e8	ldrsb	w8, [sp, #0x2f]
00000000004739ec	tbz	w8, #0x1f, 0x473a00
00000000004739f0	ldr	x0, [sp, #0x18]
00000000004739f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004739f8	tbnz	w21, #0x0, 0x473a70
00000000004739fc	b	0x473ba4
0000000000473a00	cbnz	w21, 0x473a70
0000000000473a04	b	0x473ba4
0000000000473a08	mov	x19, x0
0000000000473a0c	ldrsb	w8, [sp, #0x2f]
0000000000473a10	tbz	w8, #0x1f, 0x473a70
0000000000473a14	ldr	x0, [sp, #0x18]
0000000000473a18	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000473a1c	b	0x473a70
0000000000473a20	mov	x19, x0
0000000000473a24	ldrsb	w8, [sp, #0x2f]
0000000000473a28	tbz	w8, #0x1f, 0x473a34
0000000000473a2c	ldr	x0, [sp, #0x18]
0000000000473a30	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000473a34	ldrsb	w8, [sp, #0x47]
0000000000473a38	tbz	w8, #0x1f, 0x473a4c
0000000000473a3c	ldr	x0, [sp, #0x30]
0000000000473a40	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000473a44	tbnz	w21, #0x0, 0x473a80
0000000000473a48	b	0x473bbc
0000000000473a4c	cbnz	w21, 0x473a80
0000000000473a50	b	0x473bbc
0000000000473a54	mov	x19, x0
0000000000473a58	ldrsb	w8, [sp, #0x47]
0000000000473a5c	tbz	w8, #0x1f, 0x473a80
0000000000473a60	ldr	x0, [sp, #0x30]
0000000000473a64	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000473a68	b	0x473a80
0000000000473a6c	mov	x19, x0
0000000000473a70	mov	x0, x20
0000000000473a74	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000473a78	b	0x473ba4
0000000000473a7c	mov	x19, x0
0000000000473a80	mov	x0, x20
0000000000473a84	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000473a88	b	0x473bbc
0000000000473a8c	b	0x473ba0
0000000000473a90	mov	x19, x0
0000000000473a94	cmp	w1, #0x1
0000000000473a98	b.ne	0x473bbc
0000000000473a9c	mov	x0, x19
0000000000473aa0	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
0000000000473aa4	mov	x19, x0
0000000000473aa8	add	x0, sp, #0x30
0000000000473aac	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
0000000000473ab0	adrp	x1, 449 ; 0x634000
0000000000473ab4	add	x1, x1, #0x7b2 ; literal pool for: "Reaction is not enumerable: "
0000000000473ab8	add	x0, sp, #0x30
0000000000473abc	mov	w2, #0x1c
0000000000473ac0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000473ac4	mov	x20, x0
0000000000473ac8	ldr	x8, [x19]
0000000000473acc	ldr	x8, [x8, #0x10]
0000000000473ad0	mov	x0, x19
0000000000473ad4	blr	x8
0000000000473ad8	mov	x19, x0
0000000000473adc	bl	0x5762c8 ; symbol stub for: _strlen
0000000000473ae0	mov	x2, x0
0000000000473ae4	mov	x0, x20
0000000000473ae8	mov	x1, x19
0000000000473aec	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000473af0	mov	w0, #0x10
0000000000473af4	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000473af8	mov	x20, x0
0000000000473afc	add	x8, sp, #0x30
0000000000473b00	add	x0, x8, #0x8
0000000000473b04	add	x8, sp, #0x18
0000000000473b08	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
0000000000473b0c	mov	w21, #0x1
0000000000473b10	add	x1, sp, #0x18
0000000000473b14	mov	x0, x20
0000000000473b18	bl	0x575410 ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000473b1c	adrp	x8, 566 ; 0x6a9000
0000000000473b20	add	x8, x8, #0x338
0000000000473b24	add	x8, x8, #0x10
0000000000473b28	str	x8, [x20]
0000000000473b2c	mov	w21, #0x0
0000000000473b30	adrp	x1, 566 ; 0x6a9000
0000000000473b34	add	x1, x1, #0x2c8
0000000000473b38	adrp	x2, -1 ; 0x472000
0000000000473b3c	add	x2, x2, #0xe34
0000000000473b40	mov	x0, x20
0000000000473b44	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000473b48	brk	#0x1
0000000000473b4c	mov	x19, x0
0000000000473b50	ldrsb	w8, [sp, #0x2f]
0000000000473b54	tbz	w8, #0x1f, 0x473b68
0000000000473b58	ldr	x0, [sp, #0x18]
0000000000473b5c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000473b60	tbnz	w21, #0x0, 0x473b74
0000000000473b64	b	0x473b84
0000000000473b68	cbnz	w21, 0x473b74
0000000000473b6c	b	0x473b84
0000000000473b70	mov	x19, x0
0000000000473b74	mov	x0, x20
0000000000473b78	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000473b7c	b	0x473b84
0000000000473b80	mov	x19, x0
0000000000473b84	add	x0, sp, #0x30
0000000000473b88	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
0000000000473b8c	b	0x473b94
0000000000473b90	mov	x19, x0
0000000000473b94	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
0000000000473b98	b	0x473bbc
0000000000473b9c	bl	___clang_call_terminate
0000000000473ba0	mov	x19, x0
0000000000473ba4	ldrsb	w8, [sp, #0x47]
0000000000473ba8	tbz	w8, #0x1f, 0x473bbc
0000000000473bac	ldr	x0, [sp, #0x30]
0000000000473bb0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000473bb4	b	0x473bbc
0000000000473bb8	mov	x19, x0
0000000000473bbc	add	x0, sp, #0x138
0000000000473bc0	bl	0x573c4c ; symbol stub for: __ZN17ccGenericReactionD1Ev
0000000000473bc4	mov	x0, x19
0000000000473bc8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CombiChemBase::GetComponentOfIndex(DocumentMac&, unsigned long) const`

- **符号原名**：`__ZNK13CombiChemBase19GetComponentOfIndexER11DocumentMacm`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：222 行

```asm
0000000000474350	stp	x24, x23, [sp, #-0x40]!
0000000000474354	stp	x22, x21, [sp, #0x10]
0000000000474358	stp	x20, x19, [sp, #0x20]
000000000047435c	stp	x29, x30, [sp, #0x30]
0000000000474360	add	x29, sp, #0x30
0000000000474364	sub	sp, sp, #0x260
0000000000474368	mov	x20, x2
000000000047436c	adrp	x8, 518 ; 0x67a000
0000000000474370	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000474374	ldr	x8, [x8]
0000000000474378	stur	x8, [x29, #-0x38]
000000000047437c	ldp	x9, x8, [x0, #0x38]
0000000000474380	sub	x8, x8, x9
0000000000474384	asr	x8, x8, #3
0000000000474388	mov	x9, #-0x5555555555555556
000000000047438c	movk	x9, #0xaaab
0000000000474390	mul	x8, x8, x9
0000000000474394	cmp	x8, x2
0000000000474398	b.ls	0x474574
000000000047439c	mov	x19, x1
00000000004743a0	ldr	x8, [x0, #0x20]
00000000004743a4	mov	w9, #0x18
00000000004743a8	madd	x20, x20, x9, x8
00000000004743ac	add	x0, sp, #0x130
00000000004743b0	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000004743b4	adrp	x8, 549 ; 0x699000
00000000004743b8	add	x8, x8, #0x3a8
00000000004743bc	add	x8, x8, #0x10
00000000004743c0	str	x8, [sp, #0x128]
00000000004743c4	ldr	x0, [x20, #0x8]
00000000004743c8	bl	__ZNK12DocumentBase10AllObjectsEv
00000000004743cc	mov	x20, x0
00000000004743d0	add	x0, sp, #0x18
00000000004743d4	bl	__ZN12FileExporter13ExportOptionsC1Ev
00000000004743d8	stur	xzr, [x29, #-0x40]
00000000004743dc	sub	x21, x29, #0x58
00000000004743e0	add	x0, sp, #0x128
00000000004743e4	add	x2, sp, #0x130
00000000004743e8	add	x3, sp, #0x18
00000000004743ec	sub	x4, x29, #0x58
00000000004743f0	mov	x1, x20
00000000004743f4	bl	__ZN17CDXMLFileExporter6ExportERK11CdSelectionRNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEERKN12FileExporter13ExportOptionsENS3_8functionIFbRKNS9_18ExportCallbackArgsEEEE
00000000004743f8	ldur	x0, [x29, #-0x40]
00000000004743fc	cmp	x0, x21
0000000000474400	b.eq	0x474410
0000000000474404	cbz	x0, 0x474424
0000000000474408	mov	w8, #0x5
000000000047440c	b	0x474418
0000000000474410	mov	w8, #0x4
0000000000474414	sub	x0, x29, #0x58
0000000000474418	ldr	x9, [x0]
000000000047441c	ldr	x8, [x9, x8, lsl #3]
0000000000474420	blr	x8
0000000000474424	ldrsb	w8, [sp, #0x2f]
0000000000474428	tbz	w8, #0x1f, 0x474434
000000000047442c	ldr	x0, [sp, #0x18]
0000000000474430	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000474434	add	x8, sp, #0x130
0000000000474438	add	x20, x8, #0x8
000000000047443c	mov	x8, sp
0000000000474440	mov	x0, x20
0000000000474444	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
0000000000474448	add	x0, sp, #0x18
000000000047444c	mov	x1, sp
0000000000474450	mov	w2, #0x8
0000000000474454	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
0000000000474458	ldrsb	w8, [sp, #0x17]
000000000047445c	tbz	w8, #0x1f, 0x474468
0000000000474460	ldr	x0, [sp]
0000000000474464	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000474468	add	x8, sp, #0x18
000000000047446c	add	x21, x8, #0x10
0000000000474470	mov	x8, sp
0000000000474474	mov	x0, x21
0000000000474478	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
000000000047447c	mov	x1, sp
0000000000474480	mov	x2, x19
0000000000474484	bl	__ZNK13CombiChemBase12DoDataImportERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEER11DocumentMac
0000000000474488	ldrsb	w8, [sp, #0x17]
000000000047448c	tbz	w8, #0x1f, 0x474498
0000000000474490	ldr	x0, [sp]
0000000000474494	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000474498	adrp	x22, 518 ; 0x67a000
000000000047449c	ldr	x22, [x22, #0x9e8] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000004744a0	ldr	x8, [x22]
00000000004744a4	str	x8, [sp, #0x18]
00000000004744a8	ldr	x9, [x22, #0x18]
00000000004744ac	ldur	x8, [x8, #-0x18]
00000000004744b0	add	x23, sp, #0x18
00000000004744b4	str	x9, [x23, x8]
00000000004744b8	adrp	x8, 518 ; 0x67a000
00000000004744bc	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000004744c0	add	x19, x8, #0x10
00000000004744c4	str	x19, [sp, #0x28]
00000000004744c8	ldrsb	w8, [sp, #0x7f]
00000000004744cc	tbz	w8, #0x1f, 0x4744d8
00000000004744d0	ldr	x0, [sp, #0x68]
00000000004744d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004744d8	mov	x0, x21
00000000004744dc	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000004744e0	add	x1, x22, #0x8
00000000004744e4	add	x0, sp, #0x18
00000000004744e8	bl	0x575608 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
00000000004744ec	add	x0, x23, #0x78
00000000004744f0	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000004744f4	adrp	x21, 518 ; 0x67a000
00000000004744f8	ldr	x21, [x21, #0x9f0] ; literal pool symbol address: __ZTTNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000004744fc	ldr	x8, [x21]
0000000000474500	str	x8, [sp, #0x130]
0000000000474504	ldr	x9, [x21, #0x18]
0000000000474508	ldur	x8, [x8, #-0x18]
000000000047450c	add	x22, sp, #0x130
0000000000474510	str	x9, [x22, x8]
0000000000474514	str	x19, [sp, #0x138]
0000000000474518	ldrsb	w8, [sp, #0x18f]
000000000047451c	tbz	w8, #0x1f, 0x474528
0000000000474520	ldr	x0, [sp, #0x178]
0000000000474524	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000474528	mov	x0, x20
000000000047452c	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
0000000000474530	add	x1, x21, #0x8
0000000000474534	add	x0, sp, #0x130
0000000000474538	bl	0x57568c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
000000000047453c	add	x0, x22, #0x70
0000000000474540	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
0000000000474544	ldur	x8, [x29, #-0x38]
0000000000474548	adrp	x9, 518 ; 0x67a000
000000000047454c	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000474550	ldr	x9, [x9]
0000000000474554	cmp	x9, x8
0000000000474558	b.ne	0x4745e8
000000000047455c	add	sp, sp, #0x260
0000000000474560	ldp	x29, x30, [sp, #0x30]
0000000000474564	ldp	x20, x19, [sp, #0x20]
0000000000474568	ldp	x22, x21, [sp, #0x10]
000000000047456c	ldp	x24, x23, [sp], #0x40
0000000000474570	ret
0000000000474574	add	x0, sp, #0x18
0000000000474578	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
000000000047457c	adrp	x1, 448 ; 0x634000
0000000000474580	add	x1, x1, #0x808 ; literal pool for: "invalid component index: "
0000000000474584	add	x0, sp, #0x18
0000000000474588	mov	w2, #0x19
000000000047458c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000474590	mov	x1, x20
0000000000474594	bl	0x5756e0 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEm
0000000000474598	bl	__ZNSt3__14endlB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_
000000000047459c	mov	w0, #0x10
00000000004745a0	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000004745a4	mov	x20, x0
00000000004745a8	add	x8, sp, #0x18
00000000004745ac	add	x0, x8, #0x8
00000000004745b0	add	x8, sp, #0x130
00000000004745b4	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000004745b8	mov	w21, #0x1
00000000004745bc	add	x1, sp, #0x130
00000000004745c0	mov	x0, x20
00000000004745c4	bl	0x5753f8 ; symbol stub for: __ZNSt13runtime_errorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004745c8	mov	w21, #0x0
00000000004745cc	adrp	x1, 518 ; 0x67a000
00000000004745d0	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
00000000004745d4	adrp	x2, 518 ; 0x67a000
00000000004745d8	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000004745dc	mov	x0, x20
00000000004745e0	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000004745e4	brk	#0x1
00000000004745e8	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000004745ec	mov	x19, x0
00000000004745f0	ldrsb	w8, [sp, #0x147]
00000000004745f4	tbz	w8, #0x1f, 0x474608
00000000004745f8	ldr	x0, [sp, #0x130]
00000000004745fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000474600	tbnz	w21, #0x0, 0x474614
0000000000474604	b	0x474624
0000000000474608	cbnz	w21, 0x474614
000000000047460c	b	0x474624
0000000000474610	mov	x19, x0
0000000000474614	mov	x0, x20
0000000000474618	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
000000000047461c	b	0x474624
0000000000474620	mov	x19, x0
0000000000474624	add	x0, sp, #0x18
0000000000474628	b	0x4746bc
000000000047462c	mov	x19, x0
0000000000474630	ldrsb	w8, [sp, #0x17]
0000000000474634	tbz	w8, #0x1f, 0x474648
0000000000474638	ldr	x0, [sp]
000000000047463c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000474640	b	0x474648
0000000000474644	mov	x19, x0
0000000000474648	add	x0, sp, #0x18
000000000047464c	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
0000000000474650	b	0x4746b8
0000000000474654	mov	x19, x0
0000000000474658	ldrsb	w8, [sp, #0x17]
000000000047465c	tbz	w8, #0x1f, 0x4746b8
0000000000474660	ldr	x0, [sp]
0000000000474664	b	0x4746a8
0000000000474668	b	0x4746b4
000000000047466c	mov	x19, x0
0000000000474670	ldur	x0, [x29, #-0x40]
0000000000474674	cmp	x0, x21
0000000000474678	b.ne	0x474688
000000000047467c	mov	w8, #0x4
0000000000474680	sub	x0, x29, #0x58
0000000000474684	b	0x474690
0000000000474688	cbz	x0, 0x47469c
000000000047468c	mov	w8, #0x5
0000000000474690	ldr	x9, [x0]
0000000000474694	ldr	x8, [x9, x8, lsl #3]
0000000000474698	blr	x8
000000000047469c	ldrsb	w8, [sp, #0x2f]
00000000004746a0	tbz	w8, #0x1f, 0x4746b8
00000000004746a4	ldr	x0, [sp, #0x18]
00000000004746a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004746ac	b	0x4746b8
00000000004746b0	b	0x4746b4
00000000004746b4	mov	x19, x0
00000000004746b8	add	x0, sp, #0x130
00000000004746bc	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000004746c0	mov	x0, x19
00000000004746c4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CombiChemBase::GetGenericReactantOfIndex(DocumentMac&, unsigned long) const`

- **符号原名**：`__ZNK13CombiChemBase25GetGenericReactantOfIndexER11DocumentMacm`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：221 行

```asm
0000000000473c04	stp	x24, x23, [sp, #-0x40]!
0000000000473c08	stp	x22, x21, [sp, #0x10]
0000000000473c0c	stp	x20, x19, [sp, #0x20]
0000000000473c10	stp	x29, x30, [sp, #0x30]
0000000000473c14	add	x29, sp, #0x30
0000000000473c18	sub	sp, sp, #0x260
0000000000473c1c	mov	x20, x2
0000000000473c20	adrp	x8, 519 ; 0x67a000
0000000000473c24	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000473c28	ldr	x8, [x8]
0000000000473c2c	stur	x8, [x29, #-0x38]
0000000000473c30	ldp	x8, x9, [x0, #0x20]
0000000000473c34	sub	x9, x9, x8
0000000000473c38	asr	x9, x9, #3
0000000000473c3c	mov	x10, #-0x5555555555555556
0000000000473c40	movk	x10, #0xaaab
0000000000473c44	mul	x9, x9, x10
0000000000473c48	cmp	x9, x2
0000000000473c4c	b.ls	0x473e24
0000000000473c50	mov	x19, x1
0000000000473c54	mov	w9, #0x18
0000000000473c58	madd	x20, x20, x9, x8
0000000000473c5c	add	x0, sp, #0x130
0000000000473c60	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
0000000000473c64	adrp	x8, 550 ; 0x699000
0000000000473c68	add	x8, x8, #0x3a8
0000000000473c6c	add	x8, x8, #0x10
0000000000473c70	str	x8, [sp, #0x128]
0000000000473c74	ldr	x0, [x20, #0x8]
0000000000473c78	bl	__ZNK12DocumentBase10AllObjectsEv
0000000000473c7c	mov	x20, x0
0000000000473c80	add	x0, sp, #0x18
0000000000473c84	bl	__ZN12FileExporter13ExportOptionsC1Ev
0000000000473c88	stur	xzr, [x29, #-0x40]
0000000000473c8c	sub	x21, x29, #0x58
0000000000473c90	add	x0, sp, #0x128
0000000000473c94	add	x2, sp, #0x130
0000000000473c98	add	x3, sp, #0x18
0000000000473c9c	sub	x4, x29, #0x58
0000000000473ca0	mov	x1, x20
0000000000473ca4	bl	__ZN17CDXMLFileExporter6ExportERK11CdSelectionRNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEERKN12FileExporter13ExportOptionsENS3_8functionIFbRKNS9_18ExportCallbackArgsEEEE
0000000000473ca8	ldur	x0, [x29, #-0x40]
0000000000473cac	cmp	x0, x21
0000000000473cb0	b.eq	0x473cc0
0000000000473cb4	cbz	x0, 0x473cd4
0000000000473cb8	mov	w8, #0x5
0000000000473cbc	b	0x473cc8
0000000000473cc0	mov	w8, #0x4
0000000000473cc4	sub	x0, x29, #0x58
0000000000473cc8	ldr	x9, [x0]
0000000000473ccc	ldr	x8, [x9, x8, lsl #3]
0000000000473cd0	blr	x8
0000000000473cd4	ldrsb	w8, [sp, #0x2f]
0000000000473cd8	tbz	w8, #0x1f, 0x473ce4
0000000000473cdc	ldr	x0, [sp, #0x18]
0000000000473ce0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000473ce4	add	x8, sp, #0x130
0000000000473ce8	add	x20, x8, #0x8
0000000000473cec	mov	x8, sp
0000000000473cf0	mov	x0, x20
0000000000473cf4	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
0000000000473cf8	add	x0, sp, #0x18
0000000000473cfc	mov	x1, sp
0000000000473d00	mov	w2, #0x8
0000000000473d04	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
0000000000473d08	ldrsb	w8, [sp, #0x17]
0000000000473d0c	tbz	w8, #0x1f, 0x473d18
0000000000473d10	ldr	x0, [sp]
0000000000473d14	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000473d18	add	x8, sp, #0x18
0000000000473d1c	add	x21, x8, #0x10
0000000000473d20	mov	x8, sp
0000000000473d24	mov	x0, x21
0000000000473d28	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
0000000000473d2c	mov	x1, sp
0000000000473d30	mov	x2, x19
0000000000473d34	bl	__ZNK13CombiChemBase12DoDataImportERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEER11DocumentMac
0000000000473d38	ldrsb	w8, [sp, #0x17]
0000000000473d3c	tbz	w8, #0x1f, 0x473d48
0000000000473d40	ldr	x0, [sp]
0000000000473d44	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000473d48	adrp	x22, 519 ; 0x67a000
0000000000473d4c	ldr	x22, [x22, #0x9e8] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
0000000000473d50	ldr	x8, [x22]
0000000000473d54	str	x8, [sp, #0x18]
0000000000473d58	ldr	x9, [x22, #0x18]
0000000000473d5c	ldur	x8, [x8, #-0x18]
0000000000473d60	add	x23, sp, #0x18
0000000000473d64	str	x9, [x23, x8]
0000000000473d68	adrp	x8, 519 ; 0x67a000
0000000000473d6c	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
0000000000473d70	add	x19, x8, #0x10
0000000000473d74	str	x19, [sp, #0x28]
0000000000473d78	ldrsb	w8, [sp, #0x7f]
0000000000473d7c	tbz	w8, #0x1f, 0x473d88
0000000000473d80	ldr	x0, [sp, #0x68]
0000000000473d84	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000473d88	mov	x0, x21
0000000000473d8c	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
0000000000473d90	add	x1, x22, #0x8
0000000000473d94	add	x0, sp, #0x18
0000000000473d98	bl	0x575608 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
0000000000473d9c	add	x0, x23, #0x78
0000000000473da0	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
0000000000473da4	adrp	x21, 519 ; 0x67a000
0000000000473da8	ldr	x21, [x21, #0x9f0] ; literal pool symbol address: __ZTTNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
0000000000473dac	ldr	x8, [x21]
0000000000473db0	str	x8, [sp, #0x130]
0000000000473db4	ldr	x9, [x21, #0x18]
0000000000473db8	ldur	x8, [x8, #-0x18]
0000000000473dbc	add	x22, sp, #0x130
0000000000473dc0	str	x9, [x22, x8]
0000000000473dc4	str	x19, [sp, #0x138]
0000000000473dc8	ldrsb	w8, [sp, #0x18f]
0000000000473dcc	tbz	w8, #0x1f, 0x473dd8
0000000000473dd0	ldr	x0, [sp, #0x178]
0000000000473dd4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000473dd8	mov	x0, x20
0000000000473ddc	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
0000000000473de0	add	x1, x21, #0x8
0000000000473de4	add	x0, sp, #0x130
0000000000473de8	bl	0x57568c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
0000000000473dec	add	x0, x22, #0x70
0000000000473df0	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
0000000000473df4	ldur	x8, [x29, #-0x38]
0000000000473df8	adrp	x9, 519 ; 0x67a000
0000000000473dfc	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000473e00	ldr	x9, [x9]
0000000000473e04	cmp	x9, x8
0000000000473e08	b.ne	0x473e98
0000000000473e0c	add	sp, sp, #0x260
0000000000473e10	ldp	x29, x30, [sp, #0x30]
0000000000473e14	ldp	x20, x19, [sp, #0x20]
0000000000473e18	ldp	x22, x21, [sp, #0x10]
0000000000473e1c	ldp	x24, x23, [sp], #0x40
0000000000473e20	ret
0000000000473e24	add	x0, sp, #0x18
0000000000473e28	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
0000000000473e2c	adrp	x1, 449 ; 0x634000
0000000000473e30	add	x1, x1, #0x7ef ; literal pool for: "invalid reactant index: "
0000000000473e34	add	x0, sp, #0x18
0000000000473e38	mov	w2, #0x18
0000000000473e3c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000473e40	mov	x1, x20
0000000000473e44	bl	0x5756e0 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEm
0000000000473e48	bl	__ZNSt3__14endlB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_
0000000000473e4c	mov	w0, #0x10
0000000000473e50	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000473e54	mov	x20, x0
0000000000473e58	add	x8, sp, #0x18
0000000000473e5c	add	x0, x8, #0x8
0000000000473e60	add	x8, sp, #0x130
0000000000473e64	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
0000000000473e68	mov	w21, #0x1
0000000000473e6c	add	x1, sp, #0x130
0000000000473e70	mov	x0, x20
0000000000473e74	bl	0x5753f8 ; symbol stub for: __ZNSt13runtime_errorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000473e78	mov	w21, #0x0
0000000000473e7c	adrp	x1, 519 ; 0x67a000
0000000000473e80	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
0000000000473e84	adrp	x2, 519 ; 0x67a000
0000000000473e88	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000473e8c	mov	x0, x20
0000000000473e90	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000473e94	brk	#0x1
0000000000473e98	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
0000000000473e9c	mov	x19, x0
0000000000473ea0	ldrsb	w8, [sp, #0x147]
0000000000473ea4	tbz	w8, #0x1f, 0x473eb8
0000000000473ea8	ldr	x0, [sp, #0x130]
0000000000473eac	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000473eb0	tbnz	w21, #0x0, 0x473ec4
0000000000473eb4	b	0x473ed4
0000000000473eb8	cbnz	w21, 0x473ec4
0000000000473ebc	b	0x473ed4
0000000000473ec0	mov	x19, x0
0000000000473ec4	mov	x0, x20
0000000000473ec8	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000473ecc	b	0x473ed4
0000000000473ed0	mov	x19, x0
0000000000473ed4	add	x0, sp, #0x18
0000000000473ed8	b	0x473f6c
0000000000473edc	mov	x19, x0
0000000000473ee0	ldrsb	w8, [sp, #0x17]
0000000000473ee4	tbz	w8, #0x1f, 0x473ef8
0000000000473ee8	ldr	x0, [sp]
0000000000473eec	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000473ef0	b	0x473ef8
0000000000473ef4	mov	x19, x0
0000000000473ef8	add	x0, sp, #0x18
0000000000473efc	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
0000000000473f00	b	0x473f68
0000000000473f04	mov	x19, x0
0000000000473f08	ldrsb	w8, [sp, #0x17]
0000000000473f0c	tbz	w8, #0x1f, 0x473f68
0000000000473f10	ldr	x0, [sp]
0000000000473f14	b	0x473f58
0000000000473f18	b	0x473f64
0000000000473f1c	mov	x19, x0
0000000000473f20	ldur	x0, [x29, #-0x40]
0000000000473f24	cmp	x0, x21
0000000000473f28	b.ne	0x473f38
0000000000473f2c	mov	w8, #0x4
0000000000473f30	sub	x0, x29, #0x58
0000000000473f34	b	0x473f40
0000000000473f38	cbz	x0, 0x473f4c
0000000000473f3c	mov	w8, #0x5
0000000000473f40	ldr	x9, [x0]
0000000000473f44	ldr	x8, [x9, x8, lsl #3]
0000000000473f48	blr	x8
0000000000473f4c	ldrsb	w8, [sp, #0x2f]
0000000000473f50	tbz	w8, #0x1f, 0x473f68
0000000000473f54	ldr	x0, [sp, #0x18]
0000000000473f58	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000473f5c	b	0x473f68
0000000000473f60	b	0x473f64
0000000000473f64	mov	x19, x0
0000000000473f68	add	x0, sp, #0x130
0000000000473f6c	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
0000000000473f70	mov	x0, x19
0000000000473f74	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CombiChemBase::ExpandLabelsOfReactantsAndProducts()`

- **符号原名**：`__ZN13CombiChemBase34ExpandLabelsOfReactantsAndProductsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：185 行

```asm
0000000000471dd8	sub	sp, sp, #0x150
0000000000471ddc	stp	x24, x23, [sp, #0x110]
0000000000471de0	stp	x22, x21, [sp, #0x120]
0000000000471de4	stp	x20, x19, [sp, #0x130]
0000000000471de8	stp	x29, x30, [sp, #0x140]
0000000000471dec	add	x29, sp, #0x140
0000000000471df0	mov	x20, x0
0000000000471df4	ldr	x0, [x0, #0x10]
0000000000471df8	bl	__ZNK14RxnInterpreter21GetAllRxnReactionStepEv
0000000000471dfc	ldp	x9, x8, [x0]
0000000000471e00	sub	x8, x8, x9
0000000000471e04	cmp	x8, #0xe0
0000000000471e08	b.ne	0x472068
0000000000471e0c	mov	x19, x0
0000000000471e10	sub	x8, x29, #0x48
0000000000471e14	add	x8, x8, #0x8
0000000000471e18	stp	xzr, xzr, [x29, #-0x40]
0000000000471e1c	stur	x8, [x29, #-0x48]
0000000000471e20	ldr	x0, [x20, #0x8]
0000000000471e24	ldr	x8, [x0]
0000000000471e28	ldr	x8, [x8, #0x10]
0000000000471e2c	blr	x8
0000000000471e30	mov	x20, x0
0000000000471e34	ldr	x21, [x20], #0x8
0000000000471e38	cmp	x21, x20
0000000000471e3c	b.eq	0x471e90
0000000000471e40	ldr	x8, [x21, #0x20]
0000000000471e44	str	x8, [sp, #0x8]
0000000000471e48	sub	x0, x29, #0x48
0000000000471e4c	add	x1, sp, #0x8
0000000000471e50	add	x2, sp, #0x8
0000000000471e54	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000471e58	ldr	x9, [x21, #0x8]
0000000000471e5c	cbz	x9, 0x471e70
0000000000471e60	mov	x8, x9
0000000000471e64	ldr	x9, [x9]
0000000000471e68	cbnz	x9, 0x471e60
0000000000471e6c	b	0x471e84
0000000000471e70	ldr	x8, [x21, #0x10]
0000000000471e74	ldr	x9, [x8]
0000000000471e78	cmp	x9, x21
0000000000471e7c	mov	x21, x8
0000000000471e80	b.ne	0x471e70
0000000000471e84	mov	x21, x8
0000000000471e88	cmp	x8, x20
0000000000471e8c	b.ne	0x471e40
0000000000471e90	ldr	x8, [x19]
0000000000471e94	ldp	x22, x23, [x8, #0x60]
0000000000471e98	cmp	x22, x23
0000000000471e9c	b.eq	0x471f30
0000000000471ea0	ldr	x21, [x22]
0000000000471ea4	ldr	x8, [x21]
0000000000471ea8	ldr	x8, [x8, #0x38]
0000000000471eac	mov	x0, x21
0000000000471eb0	mov	w1, #0x1
0000000000471eb4	blr	x8
0000000000471eb8	mov	x20, x0
0000000000471ebc	sub	x0, x29, #0x48
0000000000471ec0	mov	x1, x21
0000000000471ec4	bl	__ZN5CDSetI8CDObject16CDInstanceIDLessIS0_EE6removeEPS0_
0000000000471ec8	cbz	x20, 0x471f20
0000000000471ecc	ldr	x21, [x20, #0xf0]
0000000000471ed0	add	x20, x20, #0xf8
0000000000471ed4	cmp	x21, x20
0000000000471ed8	b.eq	0x471f20
0000000000471edc	ldr	x1, [x21, #0x20]
0000000000471ee0	sub	x0, x29, #0x48
0000000000471ee4	bl	__ZN5CDSetI8CDObject16CDInstanceIDLessIS0_EE6removeEPS0_
0000000000471ee8	ldr	x9, [x21, #0x8]
0000000000471eec	cbz	x9, 0x471f00
0000000000471ef0	mov	x8, x9
0000000000471ef4	ldr	x9, [x9]
0000000000471ef8	cbnz	x9, 0x471ef0
0000000000471efc	b	0x471f14
0000000000471f00	ldr	x8, [x21, #0x10]
0000000000471f04	ldr	x9, [x8]
0000000000471f08	cmp	x9, x21
0000000000471f0c	mov	x21, x8
0000000000471f10	b.ne	0x471f00
0000000000471f14	mov	x21, x8
0000000000471f18	cmp	x8, x20
0000000000471f1c	b.ne	0x471edc
0000000000471f20	add	x22, x22, #0x8
0000000000471f24	cmp	x22, x23
0000000000471f28	b.ne	0x471ea0
0000000000471f2c	ldr	x8, [x19]
0000000000471f30	ldp	x21, x22, [x8, #0x78]
0000000000471f34	cmp	x21, x22
0000000000471f38	b.eq	0x471fc4
0000000000471f3c	ldr	x20, [x21]
0000000000471f40	ldr	x8, [x20]
0000000000471f44	ldr	x8, [x8, #0x38]
0000000000471f48	mov	x0, x20
0000000000471f4c	mov	w1, #0x1
0000000000471f50	blr	x8
0000000000471f54	mov	x19, x0
0000000000471f58	sub	x0, x29, #0x48
0000000000471f5c	mov	x1, x20
0000000000471f60	bl	__ZN5CDSetI8CDObject16CDInstanceIDLessIS0_EE6removeEPS0_
0000000000471f64	cbz	x19, 0x471fbc
0000000000471f68	ldr	x20, [x19, #0xf0]
0000000000471f6c	add	x19, x19, #0xf8
0000000000471f70	cmp	x20, x19
0000000000471f74	b.eq	0x471fbc
0000000000471f78	ldr	x1, [x20, #0x20]
0000000000471f7c	sub	x0, x29, #0x48
0000000000471f80	bl	__ZN5CDSetI8CDObject16CDInstanceIDLessIS0_EE6removeEPS0_
0000000000471f84	ldr	x9, [x20, #0x8]
0000000000471f88	cbz	x9, 0x471f9c
0000000000471f8c	mov	x8, x9
0000000000471f90	ldr	x9, [x9]
0000000000471f94	cbnz	x9, 0x471f8c
0000000000471f98	b	0x471fb0
0000000000471f9c	ldr	x8, [x20, #0x10]
0000000000471fa0	ldr	x9, [x8]
0000000000471fa4	cmp	x9, x20
0000000000471fa8	mov	x20, x8
0000000000471fac	b.ne	0x471f9c
0000000000471fb0	mov	x20, x8
0000000000471fb4	cmp	x8, x19
0000000000471fb8	b.ne	0x471f78
0000000000471fbc	add	x21, x21, #0x8
0000000000471fc0	b	0x471f34
0000000000471fc4	mov	x8, #0x101
0000000000471fc8	movk	x8, #0x1, lsl #16
0000000000471fcc	movk	x8, #0xa831, lsl #32
0000000000471fd0	movk	x8, #0x1722, lsl #48
0000000000471fd4	str	x8, [sp, #0x8]
0000000000471fd8	strb	wzr, [sp, #0x10]
0000000000471fdc	add	x8, sp, #0x8
0000000000471fe0	add	x9, x8, #0x18
0000000000471fe4	stp	x9, xzr, [sp, #0x18]
0000000000471fe8	add	x9, x8, #0x30
0000000000471fec	stp	xzr, xzr, [sp, #0x38]
0000000000471ff0	stp	xzr, x9, [sp, #0x28]
0000000000471ff4	add	x9, x8, #0x50
0000000000471ff8	stp	xzr, xzr, [sp, #0x58]
0000000000471ffc	stp	xzr, x9, [sp, #0x48]
0000000000472000	add	x9, x8, #0x68
0000000000472004	stp	x9, xzr, [sp, #0x68]
0000000000472008	add	x9, x8, #0x80
000000000047200c	stp	xzr, xzr, [sp, #0x88]
0000000000472010	stp	xzr, x9, [sp, #0x78]
0000000000472014	add	x9, x8, #0x98
0000000000472018	stp	x9, xzr, [sp, #0x98]
000000000047201c	stp	xzr, xzr, [sp, #0xa8]
0000000000472020	add	x9, x8, #0xb8
0000000000472024	stp	x9, xzr, [sp, #0xb8]
0000000000472028	stp	xzr, xzr, [sp, #0xc8]
000000000047202c	add	x8, x8, #0xd8
0000000000472030	stp	xzr, xzr, [sp, #0xe0]
0000000000472034	str	x8, [sp, #0xd8]
0000000000472038	strb	wzr, [sp, #0xf0]
000000000047203c	add	x0, sp, #0x8
0000000000472040	mov	w1, #0x0
0000000000472044	bl	__ZN13LabelExpander26SetCreateResiduePropertiesEb
0000000000472048	add	x0, sp, #0x8
000000000047204c	sub	x1, x29, #0x48
0000000000472050	bl	__ZN13LabelExpander12ExpandLabelsERK11CDObjectSetI8CDObjectE
0000000000472054	add	x0, sp, #0x8
0000000000472058	bl	__ZN13LabelExpanderD2Ev
000000000047205c	ldur	x1, [x29, #-0x40]
0000000000472060	sub	x0, x29, #0x48
0000000000472064	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000472068	ldp	x29, x30, [sp, #0x140]
000000000047206c	ldp	x20, x19, [sp, #0x130]
0000000000472070	ldp	x22, x21, [sp, #0x120]
0000000000472074	ldp	x24, x23, [sp, #0x110]
0000000000472078	add	sp, sp, #0x150
000000000047207c	ret
0000000000472080	b	0x4720a4
0000000000472084	mov	x19, x0
0000000000472088	add	x0, sp, #0x8
000000000047208c	bl	__ZN13LabelExpanderD2Ev
0000000000472090	b	0x4720a8
0000000000472094	b	0x4720a4
0000000000472098	b	0x4720a4
000000000047209c	b	0x4720a4
00000000004720a0	b	0x4720a4
00000000004720a4	mov	x19, x0
00000000004720a8	ldur	x1, [x29, #-0x40]
00000000004720ac	sub	x0, x29, #0x48
00000000004720b0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004720b4	mov	x0, x19
00000000004720b8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CombiChemBase::CopyObjectsIntoNewDocument(CDObjectSet<CDObject> const&) const`

- **符号原名**：`__ZNK13CombiChemBase26CopyObjectsIntoNewDocumentERK11CDObjectSetI8CDObjectE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：147 行

```asm
0000000000473294	stp	x22, x21, [sp, #-0x30]!
0000000000473298	stp	x20, x19, [sp, #0x10]
000000000047329c	stp	x29, x30, [sp, #0x20]
00000000004732a0	add	x29, sp, #0x20
00000000004732a4	sub	sp, sp, #0x3d0
00000000004732a8	mov	x21, x1
00000000004732ac	mov	x19, x8
00000000004732b0	adrp	x8, 519 ; 0x67a000
00000000004732b4	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000004732b8	ldr	x8, [x8]
00000000004732bc	stur	x8, [x29, #-0x28]
00000000004732c0	add	x0, sp, #0x2a0
00000000004732c4	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000004732c8	adrp	x8, 550 ; 0x699000
00000000004732cc	add	x8, x8, #0x3a8
00000000004732d0	add	x8, x8, #0x10
00000000004732d4	str	x8, [sp, #0x298]
00000000004732d8	ldr	x8, [x21]
00000000004732dc	ldr	x8, [x8, #0x20]
00000000004732e0	ldr	x1, [x8, #0x70]
00000000004732e4	ldr	x20, [x1, #0x8]
00000000004732e8	add	x0, sp, #0x40
00000000004732ec	mov	x2, x21
00000000004732f0	mov	w3, #0x0
00000000004732f4	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
00000000004732f8	add	x0, sp, #0x8
00000000004732fc	bl	__ZN12FileExporter13ExportOptionsC1Ev
0000000000473300	stur	xzr, [x29, #-0x30]
0000000000473304	sub	x21, x29, #0x48
0000000000473308	add	x0, sp, #0x298
000000000047330c	add	x1, sp, #0x40
0000000000473310	add	x2, sp, #0x2a0
0000000000473314	add	x3, sp, #0x8
0000000000473318	sub	x4, x29, #0x48
000000000047331c	bl	__ZN17CDXMLFileExporter6ExportERK11CdSelectionRNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEERKN12FileExporter13ExportOptionsENS3_8functionIFbRKNS9_18ExportCallbackArgsEEEE
0000000000473320	ldur	x0, [x29, #-0x30]
0000000000473324	cmp	x0, x21
0000000000473328	b.eq	0x473338
000000000047332c	cbz	x0, 0x47334c
0000000000473330	mov	w8, #0x5
0000000000473334	b	0x473340
0000000000473338	mov	w8, #0x4
000000000047333c	sub	x0, x29, #0x48
0000000000473340	ldr	x9, [x0]
0000000000473344	ldr	x8, [x9, x8, lsl #3]
0000000000473348	blr	x8
000000000047334c	ldrsb	w8, [sp, #0x1f]
0000000000473350	tbz	w8, #0x1f, 0x47335c
0000000000473354	ldr	x0, [sp, #0x8]
0000000000473358	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000047335c	mov	x8, x19
0000000000473360	mov	x1, x20
0000000000473364	bl	__ZNK13CombiChemBase21MakeTemporaryDocumentERK11DocumentMac
0000000000473368	add	x8, sp, #0x2a0
000000000047336c	add	x20, x8, #0x8
0000000000473370	add	x8, sp, #0x8
0000000000473374	mov	x0, x20
0000000000473378	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
000000000047337c	ldr	x2, [x19]
0000000000473380	add	x1, sp, #0x8
0000000000473384	bl	__ZNK13CombiChemBase12DoDataImportERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEER11DocumentMac
0000000000473388	ldrsb	w8, [sp, #0x1f]
000000000047338c	tbz	w8, #0x1f, 0x473398
0000000000473390	ldr	x0, [sp, #0x8]
0000000000473394	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000473398	adrp	x8, 524 ; 0x67f000
000000000047339c	add	x8, x8, #0x120
00000000004733a0	add	x8, x8, #0x10
00000000004733a4	str	x8, [sp, #0x40]
00000000004733a8	add	x8, sp, #0x40
00000000004733ac	add	x0, x8, #0x238
00000000004733b0	ldr	x1, [sp, #0x280]
00000000004733b4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004733b8	add	x0, sp, #0x40
00000000004733bc	bl	__ZN11CdSelectionD2Ev
00000000004733c0	adrp	x19, 519 ; 0x67a000
00000000004733c4	ldr	x19, [x19, #0x9f0] ; literal pool symbol address: __ZTTNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000004733c8	ldr	x8, [x19]
00000000004733cc	str	x8, [sp, #0x2a0]
00000000004733d0	ldr	x9, [x19, #0x18]
00000000004733d4	ldur	x8, [x8, #-0x18]
00000000004733d8	add	x21, sp, #0x2a0
00000000004733dc	str	x9, [x21, x8]
00000000004733e0	adrp	x8, 519 ; 0x67a000
00000000004733e4	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000004733e8	add	x8, x8, #0x10
00000000004733ec	str	x8, [sp, #0x2a8]
00000000004733f0	ldrsb	w8, [sp, #0x2ff]
00000000004733f4	tbz	w8, #0x1f, 0x473400
00000000004733f8	ldr	x0, [sp, #0x2e8]
00000000004733fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000473400	mov	x0, x20
0000000000473404	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
0000000000473408	add	x1, x19, #0x8
000000000047340c	add	x0, sp, #0x2a0
0000000000473410	bl	0x57568c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
0000000000473414	add	x0, x21, #0x70
0000000000473418	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000047341c	ldur	x8, [x29, #-0x28]
0000000000473420	adrp	x9, 519 ; 0x67a000
0000000000473424	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000473428	ldr	x9, [x9]
000000000047342c	cmp	x9, x8
0000000000473430	b.ne	0x473448
0000000000473434	add	sp, sp, #0x3d0
0000000000473438	ldp	x29, x30, [sp, #0x20]
000000000047343c	ldp	x20, x19, [sp, #0x10]
0000000000473440	ldp	x22, x21, [sp], #0x30
0000000000473444	ret
0000000000473448	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
000000000047344c	mov	x20, x0
0000000000473450	ldrsb	w8, [sp, #0x1f]
0000000000473454	tbz	w8, #0x1f, 0x473468
0000000000473458	ldr	x0, [sp, #0x8]
000000000047345c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000473460	b	0x473468
0000000000473464	mov	x20, x0
0000000000473468	mov	x0, x19
000000000047346c	bl	__ZNSt3__110shared_ptrI11DocumentMacED2B8ue170006Ev
0000000000473470	b	0x4734c0
0000000000473474	b	0x4734bc
0000000000473478	mov	x20, x0
000000000047347c	ldur	x0, [x29, #-0x30]
0000000000473480	cmp	x0, x21
0000000000473484	b.ne	0x473494
0000000000473488	mov	w8, #0x4
000000000047348c	sub	x0, x29, #0x48
0000000000473490	b	0x47349c
0000000000473494	cbz	x0, 0x4734a8
0000000000473498	mov	w8, #0x5
000000000047349c	ldr	x9, [x0]
00000000004734a0	ldr	x8, [x9, x8, lsl #3]
00000000004734a4	blr	x8
00000000004734a8	ldrsb	w8, [sp, #0x1f]
00000000004734ac	tbz	w8, #0x1f, 0x4734c0
00000000004734b0	ldr	x0, [sp, #0x8]
00000000004734b4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004734b8	b	0x4734c0
00000000004734bc	mov	x20, x0
00000000004734c0	add	x0, sp, #0x40
00000000004734c4	bl	__ZN14CdSetSelectionD1Ev
00000000004734c8	add	x0, sp, #0x2a0
00000000004734cc	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000004734d0	mov	x0, x20
00000000004734d4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
00000000004734d8	mov	x20, x0
00000000004734dc	b	0x4734c8
```

### `CombiChemBase::CollectConstituentFragments(CDGroupLikeThing const&)`

- **符号原名**：`__ZN13CombiChemBase27CollectConstituentFragmentsERK16CDGroupLikeThing`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：144 行

```asm
0000000000472e38	stp	x28, x27, [sp, #-0x60]!
0000000000472e3c	stp	x26, x25, [sp, #0x10]
0000000000472e40	stp	x24, x23, [sp, #0x20]
0000000000472e44	stp	x22, x21, [sp, #0x30]
0000000000472e48	stp	x20, x19, [sp, #0x40]
0000000000472e4c	stp	x29, x30, [sp, #0x50]
0000000000472e50	add	x29, sp, #0x50
0000000000472e54	mov	x20, x1
0000000000472e58	mov	x19, x8
0000000000472e5c	stp	xzr, xzr, [x8]
0000000000472e60	str	xzr, [x8, #0x10]
0000000000472e64	adrp	x1, 561 ; 0x6a3000
0000000000472e68	add	x1, x1, #0xc78
0000000000472e6c	adrp	x2, 527 ; 0x681000
0000000000472e70	add	x2, x2, #0x400
0000000000472e74	mov	x0, x20
0000000000472e78	mov	x3, #0x0
0000000000472e7c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000472e80	cbz	x0, 0x472eec
0000000000472e84	mov	x21, x0
0000000000472e88	add	x0, x19, #0x10
0000000000472e8c	mov	w1, #0x1
0000000000472e90	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP10CDFragmentEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000472e94	add	x9, x0, x1, lsl #3
0000000000472e98	mov	x10, x0
0000000000472e9c	str	x21, [x10], #0x8
0000000000472ea0	ldp	x11, x8, [x19]
0000000000472ea4	cmp	x8, x11
0000000000472ea8	b.eq	0x472ec0
0000000000472eac	ldr	x12, [x8, #-0x8]!
0000000000472eb0	str	x12, [x0, #-0x8]!
0000000000472eb4	cmp	x8, x11
0000000000472eb8	b.ne	0x472eac
0000000000472ebc	ldr	x8, [x19]
0000000000472ec0	stp	x0, x10, [x19]
0000000000472ec4	str	x9, [x19, #0x10]
0000000000472ec8	cbz	x8, 0x473028
0000000000472ecc	mov	x0, x8
0000000000472ed0	ldp	x29, x30, [sp, #0x50]
0000000000472ed4	ldp	x20, x19, [sp, #0x40]
0000000000472ed8	ldp	x22, x21, [sp, #0x30]
0000000000472edc	ldp	x24, x23, [sp, #0x20]
0000000000472ee0	ldp	x26, x25, [sp, #0x10]
0000000000472ee4	ldp	x28, x27, [sp], #0x60
0000000000472ee8	b	0x5759a4 ; symbol stub for: __ZdlPv
0000000000472eec	ldr	x8, [x20]
0000000000472ef0	ldr	x8, [x8, #0x38]
0000000000472ef4	mov	x0, x20
0000000000472ef8	mov	w1, #0x1
0000000000472efc	blr	x8
0000000000472f00	cbz	x0, 0x473028
0000000000472f04	ldr	x27, [x0, #0xf0]
0000000000472f08	add	x24, x0, #0xf8
0000000000472f0c	cmp	x27, x24
0000000000472f10	b.eq	0x473028
0000000000472f14	add	x20, x19, #0x10
0000000000472f18	adrp	x21, 545 ; 0x693000
0000000000472f1c	add	x21, x21, #0x818
0000000000472f20	adrp	x22, 527 ; 0x681000
0000000000472f24	add	x22, x22, #0x400
0000000000472f28	mov	x25, #0x7ffffffffffffff8
0000000000472f2c	mov	x26, #0x1fffffffffffffff
0000000000472f30	ldr	x0, [x27, #0x20]
0000000000472f34	cbz	x0, 0x472ff0
0000000000472f38	mov	x1, x21
0000000000472f3c	mov	x2, x22
0000000000472f40	mov	x3, #0x0
0000000000472f44	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000472f48	cbz	x0, 0x472ff0
0000000000472f4c	mov	x23, x0
0000000000472f50	ldp	x9, x8, [x19, #0x8]
0000000000472f54	cmp	x9, x8
0000000000472f58	b.hs	0x472f68
0000000000472f5c	str	x23, [x9], #0x8
0000000000472f60	str	x9, [x19, #0x8]
0000000000472f64	b	0x472ff0
0000000000472f68	ldr	x10, [x19]
0000000000472f6c	sub	x9, x9, x10
0000000000472f70	asr	x28, x9, #3
0000000000472f74	add	x9, x28, #0x1
0000000000472f78	lsr	x11, x9, #61
0000000000472f7c	cbnz	x11, 0x473044
0000000000472f80	sub	x8, x8, x10
0000000000472f84	asr	x10, x8, #2
0000000000472f88	cmp	x10, x9
0000000000472f8c	csel	x9, x10, x9, hi
0000000000472f90	cmp	x8, x25
0000000000472f94	csel	x1, x9, x26, lo
0000000000472f98	cbz	x1, 0x472fa8
0000000000472f9c	mov	x0, x20
0000000000472fa0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP10CDFragmentEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000472fa4	b	0x472fac
0000000000472fa8	mov	x0, #0x0
0000000000472fac	add	x9, x0, x28, lsl #3
0000000000472fb0	mov	x10, x9
0000000000472fb4	str	x23, [x10], #0x8
0000000000472fb8	ldp	x11, x8, [x19]
0000000000472fbc	cmp	x8, x11
0000000000472fc0	b.eq	0x472fd8
0000000000472fc4	ldr	x12, [x8, #-0x8]!
0000000000472fc8	str	x12, [x9, #-0x8]!
0000000000472fcc	cmp	x8, x11
0000000000472fd0	b.ne	0x472fc4
0000000000472fd4	ldr	x8, [x19]
0000000000472fd8	add	x11, x0, x1, lsl #3
0000000000472fdc	stp	x9, x10, [x19]
0000000000472fe0	str	x11, [x19, #0x10]
0000000000472fe4	cbz	x8, 0x472ff0
0000000000472fe8	mov	x0, x8
0000000000472fec	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000472ff0	ldr	x9, [x27, #0x8]
0000000000472ff4	cbz	x9, 0x473008
0000000000472ff8	mov	x8, x9
0000000000472ffc	ldr	x9, [x9]
0000000000473000	cbnz	x9, 0x472ff8
0000000000473004	b	0x47301c
0000000000473008	ldr	x8, [x27, #0x10]
000000000047300c	ldr	x9, [x8]
0000000000473010	cmp	x9, x27
0000000000473014	mov	x27, x8
0000000000473018	b.ne	0x473008
000000000047301c	mov	x27, x8
0000000000473020	cmp	x8, x24
0000000000473024	b.ne	0x472f30
0000000000473028	ldp	x29, x30, [sp, #0x50]
000000000047302c	ldp	x20, x19, [sp, #0x40]
0000000000473030	ldp	x22, x21, [sp, #0x30]
0000000000473034	ldp	x24, x23, [sp, #0x20]
0000000000473038	ldp	x26, x25, [sp, #0x10]
000000000047303c	ldp	x28, x27, [sp], #0x60
0000000000473040	ret
0000000000473044	mov	x0, x19
0000000000473048	bl	__ZNKSt3__16vectorIP10CDFragmentNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
000000000047304c	brk	#0x1
0000000000473050	b	0x47305c
0000000000473054	b	0x47305c
0000000000473058	b	0x47305c
000000000047305c	mov	x20, x0
0000000000473060	ldr	x0, [x19]
0000000000473064	cbz	x0, 0x473070
0000000000473068	str	x0, [x19, #0x8]
000000000047306c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000473070	mov	x0, x20
0000000000473074	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CombiChemBase::RemoveReactionAnnotations(CdSelection const&) const`

- **符号原名**：`__ZNK13CombiChemBase25RemoveReactionAnnotationsERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：144 行

```asm
0000000000474878	sub	sp, sp, #0xa0
000000000047487c	stp	x28, x27, [sp, #0x40]
0000000000474880	stp	x26, x25, [sp, #0x50]
0000000000474884	stp	x24, x23, [sp, #0x60]
0000000000474888	stp	x22, x21, [sp, #0x70]
000000000047488c	stp	x20, x19, [sp, #0x80]
0000000000474890	stp	x29, x30, [sp, #0x90]
0000000000474894	add	x29, sp, #0x90
0000000000474898	mov	x0, x1
000000000047489c	ldr	x8, [x1]
00000000004748a0	ldr	x8, [x8, #0x10]
00000000004748a4	blr	x8
00000000004748a8	mov	x19, x0
00000000004748ac	add	x8, sp, #0x18
00000000004748b0	add	x23, x8, #0x8
00000000004748b4	stp	xzr, xzr, [sp, #0x20]
00000000004748b8	str	x23, [sp, #0x18]
00000000004748bc	ldr	x25, [x19], #0x8
00000000004748c0	cmp	x25, x19
00000000004748c4	b.eq	0x474a70
00000000004748c8	adrp	x20, 543 ; 0x693000
00000000004748cc	add	x20, x20, #0x818
00000000004748d0	adrp	x21, 548 ; 0x698000
00000000004748d4	add	x21, x21, #0x948
00000000004748d8	add	x24, sp, #0x10
00000000004748dc	adrp	x22, 518 ; 0x67a000
00000000004748e0	ldr	x22, [x22, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004748e4	ldr	x0, [x25, #0x20]
00000000004748e8	cbz	x0, 0x474994
00000000004748ec	mov	x1, x20
00000000004748f0	mov	x2, x21
00000000004748f4	mov	x3, #0x0
00000000004748f8	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000004748fc	str	x0, [sp, #0x10]
0000000000474900	cbz	x0, 0x474994
0000000000474904	ldr	w8, [x0, #0x114]
0000000000474908	sub	w8, w8, #0x1
000000000047490c	cmp	w8, #0x6
0000000000474910	b.hi	0x474994
0000000000474914	str	wzr, [x0, #0x114]
0000000000474918	ldr	x27, [x0, #0xb0]
000000000047491c	add	x26, x0, #0xb8
0000000000474920	cmp	x27, x26
0000000000474924	b.eq	0x474994
0000000000474928	ldr	x8, [x27, #0x20]
000000000047492c	str	x8, [sp, #0x8]
0000000000474930	str	x24, [sp, #0x38]
0000000000474934	add	x0, sp, #0x18
0000000000474938	add	x1, sp, #0x10
000000000047493c	add	x3, sp, #0x38
0000000000474940	add	x4, sp, #0x30
0000000000474944	mov	x2, x22
0000000000474948	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDBondNS_3setIP11CDObjectTagNS_4lessIS6_EENS_9allocatorIS6_EEEEEENS_19__map_value_compareIS3_SC_NS7_IS3_EELb1EEENS9_ISC_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSM_IJEEEEEENS_4pairINS_15__tree_iteratorISC_PNS_11__tree_nodeISC_PvEElEEbEERKT_DpOT0_
000000000047494c	add	x0, x0, #0x28
0000000000474950	add	x1, sp, #0x8
0000000000474954	add	x2, sp, #0x8
0000000000474958	bl	__ZNSt3__16__treeIP11CDObjectTagNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000047495c	ldr	x9, [x27, #0x8]
0000000000474960	cbz	x9, 0x474974
0000000000474964	mov	x8, x9
0000000000474968	ldr	x9, [x9]
000000000047496c	cbnz	x9, 0x474964
0000000000474970	b	0x474988
0000000000474974	ldr	x8, [x27, #0x10]
0000000000474978	ldr	x9, [x8]
000000000047497c	cmp	x9, x27
0000000000474980	mov	x27, x8
0000000000474984	b.ne	0x474974
0000000000474988	mov	x27, x8
000000000047498c	cmp	x8, x26
0000000000474990	b.ne	0x474928
0000000000474994	ldr	x9, [x25, #0x8]
0000000000474998	cbz	x9, 0x4749ac
000000000047499c	mov	x8, x9
00000000004749a0	ldr	x9, [x9]
00000000004749a4	cbnz	x9, 0x47499c
00000000004749a8	b	0x4749c0
00000000004749ac	ldr	x8, [x25, #0x10]
00000000004749b0	ldr	x9, [x8]
00000000004749b4	cmp	x9, x25
00000000004749b8	mov	x25, x8
00000000004749bc	b.ne	0x4749ac
00000000004749c0	mov	x25, x8
00000000004749c4	cmp	x8, x19
00000000004749c8	b.ne	0x4748e4
00000000004749cc	ldr	x20, [sp, #0x18]
00000000004749d0	cmp	x20, x23
00000000004749d4	b.eq	0x474a70
00000000004749d8	ldr	x22, [x20, #0x28]
00000000004749dc	add	x21, x20, #0x30
00000000004749e0	cmp	x22, x21
00000000004749e4	b.eq	0x474a38
00000000004749e8	ldr	x19, [x20, #0x20]
00000000004749ec	ldr	x1, [x22, #0x20]
00000000004749f0	ldr	x8, [x19]
00000000004749f4	ldr	x8, [x8, #0x160]
00000000004749f8	mov	x0, x19
00000000004749fc	blr	x8
0000000000474a00	ldr	x9, [x22, #0x8]
0000000000474a04	cbz	x9, 0x474a18
0000000000474a08	mov	x8, x9
0000000000474a0c	ldr	x9, [x9]
0000000000474a10	cbnz	x9, 0x474a08
0000000000474a14	b	0x474a2c
0000000000474a18	ldr	x8, [x22, #0x10]
0000000000474a1c	ldr	x9, [x8]
0000000000474a20	cmp	x9, x22
0000000000474a24	mov	x22, x8
0000000000474a28	b.ne	0x474a18
0000000000474a2c	mov	x22, x8
0000000000474a30	cmp	x8, x21
0000000000474a34	b.ne	0x4749ec
0000000000474a38	ldr	x9, [x20, #0x8]
0000000000474a3c	cbz	x9, 0x474a50
0000000000474a40	mov	x8, x9
0000000000474a44	ldr	x9, [x9]
0000000000474a48	cbnz	x9, 0x474a40
0000000000474a4c	b	0x474a64
0000000000474a50	ldr	x8, [x20, #0x10]
0000000000474a54	ldr	x9, [x8]
0000000000474a58	cmp	x9, x20
0000000000474a5c	mov	x20, x8
0000000000474a60	b.ne	0x474a50
0000000000474a64	mov	x20, x8
0000000000474a68	cmp	x8, x23
0000000000474a6c	b.ne	0x4749d8
0000000000474a70	ldr	x1, [sp, #0x20]
0000000000474a74	add	x0, sp, #0x18
0000000000474a78	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDBondNS_3setIP11CDObjectTagNS_4lessIS6_EENS_9allocatorIS6_EEEEEENS_19__map_value_compareIS3_SC_NS7_IS3_EELb1EEENS9_ISC_EEE7destroyEPNS_11__tree_nodeISC_PvEE
0000000000474a7c	ldp	x29, x30, [sp, #0x90]
0000000000474a80	ldp	x20, x19, [sp, #0x80]
0000000000474a84	ldp	x22, x21, [sp, #0x70]
0000000000474a88	ldp	x24, x23, [sp, #0x60]
0000000000474a8c	ldp	x26, x25, [sp, #0x50]
0000000000474a90	ldp	x28, x27, [sp, #0x40]
0000000000474a94	add	sp, sp, #0xa0
0000000000474a98	ret
0000000000474a9c	b	0x474aa0
0000000000474aa0	mov	x19, x0
0000000000474aa4	ldr	x1, [sp, #0x20]
0000000000474aa8	add	x0, sp, #0x18
0000000000474aac	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDBondNS_3setIP11CDObjectTagNS_4lessIS6_EENS_9allocatorIS6_EEEEEENS_19__map_value_compareIS3_SC_NS7_IS3_EELb1EEENS9_ISC_EEE7destroyEPNS_11__tree_nodeISC_PvEE
0000000000474ab0	mov	x0, x19
0000000000474ab4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CombiChemBase::ParseRGroupsOfFragment(CDGroupLikeThing const&)`

- **符号原名**：`__ZN13CombiChemBase22ParseRGroupsOfFragmentERK16CDGroupLikeThing`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：132 行

```asm
0000000000473614	sub	sp, sp, #0xa0
0000000000473618	stp	x24, x23, [sp, #0x60]
000000000047361c	stp	x22, x21, [sp, #0x70]
0000000000473620	stp	x20, x19, [sp, #0x80]
0000000000473624	stp	x29, x30, [sp, #0x90]
0000000000473628	add	x29, sp, #0x90
000000000047362c	mov	x19, x1
0000000000473630	mov	x20, x0
0000000000473634	add	x8, sp, #0x48
0000000000473638	stp	xzr, xzr, [sp, #0x50]
000000000047363c	add	x8, x8, #0x8
0000000000473640	str	x8, [sp, #0x48]
0000000000473644	add	x8, sp, #0x30
0000000000473648	mov	x0, x1
000000000047364c	bl	__ZNK16CDGroupLikeThing48GetObjectsIncludingBracketsAndChemicalPropertiesEv
0000000000473650	add	x0, sp, #0x48
0000000000473654	add	x1, sp, #0x30
0000000000473658	bl	0x57367c ; symbol stub for: __ZN11CDObjectSetI8CDObjectE5UnionERKS1_
000000000047365c	ldr	x1, [sp, #0x38]
0000000000473660	add	x0, sp, #0x30
0000000000473664	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000473668	add	x8, sp, #0x30
000000000047366c	mov	x1, x19
0000000000473670	bl	__ZN13CombiChemBase27CollectConstituentFragmentsERK16CDGroupLikeThing
0000000000473674	ldp	x21, x24, [sp, #0x30]
0000000000473678	cmp	x21, x24
000000000047367c	b.eq	0x473788
0000000000473680	ldr	x0, [x21]
0000000000473684	bl	__ZNK16CDGroupLikeThing13GetCcMoleculeEv
0000000000473688	mov	x22, x0
000000000047368c	mov	w23, #0x0
0000000000473690	ldr	x8, [x22]
0000000000473694	ldr	x8, [x8, #0x130]
0000000000473698	mov	x0, x22
000000000047369c	blr	x8
00000000004736a0	cmp	w23, w0
00000000004736a4	b.ge	0x4736d0
00000000004736a8	ldr	x8, [x22]
00000000004736ac	ldr	x8, [x8, #0x198]
00000000004736b0	mov	x0, x22
00000000004736b4	mov	x1, x23
00000000004736b8	blr	x8
00000000004736bc	mov	x1, x0
00000000004736c0	bl	__ZNK13CombiChemBase14IsAtomAnRGroupERK6ccAtom
00000000004736c4	add	w23, w23, #0x1
00000000004736c8	cbz	w0, 0x473690
00000000004736cc	b	0x4736e0
00000000004736d0	add	x21, x21, #0x8
00000000004736d4	cmp	x21, x24
00000000004736d8	b.ne	0x473680
00000000004736dc	b	0x473784
00000000004736e0	add	x8, sp, #0x20
00000000004736e4	add	x1, sp, #0x48
00000000004736e8	mov	x0, x20
00000000004736ec	bl	__ZNK13CombiChemBase26CopyObjectsIntoNewDocumentERK11CDObjectSetI8CDObjectE
00000000004736f0	add	x0, x20, #0x20
00000000004736f4	ldr	w8, [x19, #0x2c]
00000000004736f8	str	w8, [sp, #0x8]
00000000004736fc	add	x8, sp, #0x8
0000000000473700	add	x20, x8, #0x8
0000000000473704	ldp	x9, x8, [sp, #0x20]
0000000000473708	stp	x9, x8, [sp, #0x10]
000000000047370c	cbz	x8, 0x47371c
0000000000473710	add	x8, x8, #0x8
0000000000473714	mov	w9, #0x1
0000000000473718	ldadd	x9, x8, [x8]
000000000047371c	add	x1, sp, #0x8
0000000000473720	bl	__ZNSt3__16vectorINS_4pairIiNS_10shared_ptrI11DocumentMacEEEENS_9allocatorIS5_EEE12emplace_backIJS5_EEERS5_DpOT_
0000000000473724	ldr	x19, [sp, #0x18]
0000000000473728	cbz	x19, 0x473754
000000000047372c	add	x8, x19, #0x8
0000000000473730	mov	x9, #-0x1
0000000000473734	ldaddal	x9, x8, [x8]
0000000000473738	cbnz	x8, 0x473754
000000000047373c	ldr	x8, [x19]
0000000000473740	ldr	x8, [x8, #0x10]
0000000000473744	mov	x0, x19
0000000000473748	blr	x8
000000000047374c	mov	x0, x19
0000000000473750	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
0000000000473754	ldr	x19, [sp, #0x28]
0000000000473758	cbz	x19, 0x473784
000000000047375c	add	x8, x19, #0x8
0000000000473760	mov	x9, #-0x1
0000000000473764	ldaddal	x9, x8, [x8]
0000000000473768	cbnz	x8, 0x473784
000000000047376c	ldr	x8, [x19]
0000000000473770	ldr	x8, [x8, #0x10]
0000000000473774	mov	x0, x19
0000000000473778	blr	x8
000000000047377c	mov	x0, x19
0000000000473780	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
0000000000473784	ldr	x21, [sp, #0x30]
0000000000473788	cbz	x21, 0x473798
000000000047378c	str	x21, [sp, #0x38]
0000000000473790	mov	x0, x21
0000000000473794	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000473798	ldr	x1, [sp, #0x50]
000000000047379c	add	x0, sp, #0x48
00000000004737a0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004737a4	ldp	x29, x30, [sp, #0x90]
00000000004737a8	ldp	x20, x19, [sp, #0x80]
00000000004737ac	ldp	x22, x21, [sp, #0x70]
00000000004737b0	ldp	x24, x23, [sp, #0x60]
00000000004737b4	add	sp, sp, #0xa0
00000000004737b8	ret
00000000004737bc	mov	x19, x0
00000000004737c0	mov	x0, x20
00000000004737c4	bl	__ZNSt3__110shared_ptrI11DocumentMacED2B8ue170006Ev
00000000004737c8	add	x0, sp, #0x20
00000000004737cc	bl	__ZNSt3__110shared_ptrI11DocumentMacED2B8ue170006Ev
00000000004737d0	b	0x473800
00000000004737d4	b	0x4737fc
00000000004737d8	b	0x4737f0
00000000004737dc	mov	x19, x0
00000000004737e0	ldr	x1, [sp, #0x38]
00000000004737e4	add	x0, sp, #0x30
00000000004737e8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004737ec	b	0x473810
00000000004737f0	mov	x19, x0
00000000004737f4	b	0x473810
00000000004737f8	b	0x4737fc
00000000004737fc	mov	x19, x0
0000000000473800	ldr	x0, [sp, #0x30]
0000000000473804	cbz	x0, 0x473810
0000000000473808	str	x0, [sp, #0x38]
000000000047380c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000473810	ldr	x1, [sp, #0x50]
0000000000473814	add	x0, sp, #0x48
0000000000473818	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000047381c	mov	x0, x19
0000000000473820	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CombiChemBase::CopyObjectTagToObject(CDObjectTag&, CDObject&, Page&) const`

- **符号原名**：`__ZNK13CombiChemBase21CopyObjectTagToObjectER11CDObjectTagR8CDObjectR4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：113 行

```asm
0000000000475690	sub	sp, sp, #0xa0
0000000000475694	stp	x24, x23, [sp, #0x60]
0000000000475698	stp	x22, x21, [sp, #0x70]
000000000047569c	stp	x20, x19, [sp, #0x80]
00000000004756a0	stp	x29, x30, [sp, #0x90]
00000000004756a4	add	x29, sp, #0x90
00000000004756a8	mov	x23, x3
00000000004756ac	mov	x20, x2
00000000004756b0	mov	x22, x1
00000000004756b4	mov	w0, #0x2b0
00000000004756b8	bl	0x5759bc ; symbol stub for: __Znwm
00000000004756bc	mov	x19, x0
00000000004756c0	add	x21, x22, #0x248
00000000004756c4	mov	x1, x23
00000000004756c8	mov	x2, x21
00000000004756cc	bl	__ZN11CDObjectTagC1EP4PageRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
00000000004756d0	ldr	w8, [x22, #0x240]
00000000004756d4	str	w8, [x19, #0x240]
00000000004756d8	add	x1, x22, #0x108
00000000004756dc	mov	x0, x19
00000000004756e0	bl	__ZN6CDText9SetStylesERKNSt3__16vectorI19CaptionStyleElementNS0_9allocatorIS2_EEEE
00000000004756e4	add	x1, x22, #0xf0
00000000004756e8	ldr	x8, [x19]
00000000004756ec	ldr	x8, [x8, #0x480]
00000000004756f0	mov	x0, x19
00000000004756f4	mov	w2, #0x0
00000000004756f8	blr	x8
00000000004756fc	ldr	x8, [x22]
0000000000475700	ldr	x9, [x8, #0x1f8]
0000000000475704	add	x8, sp, #0x20
0000000000475708	mov	x0, x22
000000000047570c	blr	x9
0000000000475710	ldr	x0, [x22, #0x2a0]
0000000000475714	ldr	x8, [x0]
0000000000475718	ldr	x9, [x8, #0x1f8]
000000000047571c	mov	x8, sp
0000000000475720	blr	x9
0000000000475724	ldr	d0, [sp, #0x30]
0000000000475728	ldr	d1, [sp, #0x10]
000000000047572c	fsub	d0, d0, d1
0000000000475730	ldr	q1, [sp, #0x20]
0000000000475734	ldr	q2, [sp]
0000000000475738	fsub.2d	v1, v1, v2
000000000047573c	str	q1, [sp, #0x40]
0000000000475740	str	d0, [sp, #0x50]
0000000000475744	add	x23, x19, #0x210
0000000000475748	mov	x0, x23
000000000047574c	mov	w1, #0x2
0000000000475750	bl	__ZN20CDPositionableObject14SetPositioningE15PositioningType
0000000000475754	add	x1, sp, #0x40
0000000000475758	mov	x0, x23
000000000047575c	bl	__ZN20CDPositionableObject20SetPositioningOffsetERKN2cs15PointTemplate3DIdEE
0000000000475760	ldr	x8, [x22]
0000000000475764	ldr	x9, [x8, #0x1f8]
0000000000475768	add	x8, sp, #0x20
000000000047576c	mov	x0, x22
0000000000475770	blr	x9
0000000000475774	ldr	x8, [x19]
0000000000475778	ldr	x8, [x8, #0x200]
000000000047577c	add	x1, sp, #0x20
0000000000475780	mov	x0, x19
0000000000475784	blr	x8
0000000000475788	ldrb	w8, [x22, #0x260]
000000000047578c	strb	w8, [x19, #0x260]
0000000000475790	ldrb	w8, [x22, #0x2a8]
0000000000475794	strb	w8, [x19, #0x2a8]
0000000000475798	mov	x0, x22
000000000047579c	bl	__ZNK11CDObjectTag14GetDoubleValueEv
00000000004757a0	mov	x0, x19
00000000004757a4	bl	__ZN11CDObjectTag11SetTagValueEd
00000000004757a8	mov	x0, x22
00000000004757ac	bl	__ZNK11CDObjectTag13GetInt32ValueEv
00000000004757b0	mov	x1, x0
00000000004757b4	mov	x0, x19
00000000004757b8	bl	__ZN11CDObjectTag11SetTagValueEi
00000000004757bc	mov	x0, x22
00000000004757c0	bl	__ZNK11CDObjectTag14GetStringValueEv
00000000004757c4	mov	x1, x0
00000000004757c8	mov	x0, x19
00000000004757cc	bl	__ZN11CDObjectTag11SetTagValueERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004757d0	ldrb	w1, [x22, #0x3c]
00000000004757d4	ldr	x8, [x19]
00000000004757d8	ldr	x8, [x8, #0x28]
00000000004757dc	mov	x0, x19
00000000004757e0	blr	x8
00000000004757e4	ldr	x8, [x20]
00000000004757e8	ldr	x8, [x8, #0x150]
00000000004757ec	mov	x0, x20
00000000004757f0	mov	x1, x21
00000000004757f4	mov	x2, x19
00000000004757f8	mov	w3, #0x0
00000000004757fc	blr	x8
0000000000475800	ldp	x29, x30, [sp, #0x90]
0000000000475804	ldp	x20, x19, [sp, #0x80]
0000000000475808	ldp	x22, x21, [sp, #0x70]
000000000047580c	ldp	x24, x23, [sp, #0x60]
0000000000475810	add	sp, sp, #0xa0
0000000000475814	ret
0000000000475818	b	0x475838
000000000047581c	b	0x475838
0000000000475820	mov	x20, x0
0000000000475824	mov	x0, x19
0000000000475828	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000047582c	b	0x47584c
0000000000475830	b	0x475838
0000000000475834	b	0x475838
0000000000475838	mov	x20, x0
000000000047583c	ldr	x8, [x19]
0000000000475840	ldr	x8, [x8, #0x8]
0000000000475844	mov	x0, x19
0000000000475848	blr	x8
000000000047584c	mov	x0, x20
0000000000475850	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CombiChemBase::RemoveReactionPlusses(CdSelection const&) const`

- **符号原名**：`__ZNK13CombiChemBase21RemoveReactionPlussesERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：96 行

```asm
0000000000474ed4	stp	x28, x27, [sp, #-0x40]!
0000000000474ed8	stp	x22, x21, [sp, #0x10]
0000000000474edc	stp	x20, x19, [sp, #0x20]
0000000000474ee0	stp	x29, x30, [sp, #0x30]
0000000000474ee4	add	x29, sp, #0x30
0000000000474ee8	sub	sp, sp, #0x290
0000000000474eec	mov	x19, x1
0000000000474ef0	sub	x8, x29, #0x50
0000000000474ef4	stp	xzr, xzr, [x29, #-0x48]
0000000000474ef8	add	x8, x8, #0x8
0000000000474efc	stur	x8, [x29, #-0x50]
0000000000474f00	mov	x0, x1
0000000000474f04	bl	__ZNK11CdSelection22RefreshCachedTextItemsEv
0000000000474f08	ldr	x21, [x19, #0x78]
0000000000474f0c	ldr	x22, [x21], #0x8
0000000000474f10	cmp	x22, x21
0000000000474f14	b.eq	0x474fa8
0000000000474f18	sub	x8, x29, #0x68
0000000000474f1c	add	x20, x8, #0x8
0000000000474f20	ldr	x8, [x22, #0x20]
0000000000474f24	ldrb	w9, [x8, #0x1c4]
0000000000474f28	cbz	w9, 0x474f70
0000000000474f2c	stp	xzr, xzr, [x20]
0000000000474f30	stur	x20, [x29, #-0x68]
0000000000474f34	str	x8, [sp]
0000000000474f38	sub	x0, x29, #0x68
0000000000474f3c	mov	x1, sp
0000000000474f40	mov	x2, sp
0000000000474f44	bl	__ZNSt3__16__treeIP8CDObjectNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000474f48	ldur	x1, [x29, #-0x68]
0000000000474f4c	ldur	x4, [x29, #-0x50]
0000000000474f50	mov	x8, sp
0000000000474f54	sub	x0, x29, #0x38
0000000000474f58	sub	x3, x29, #0x50
0000000000474f5c	mov	x2, x20
0000000000474f60	bl	__ZNKSt3__111__copy_loopINS_17_ClassicAlgPolicyEEclB8ue170006INS_21__tree_const_iteratorIP8CDObjectPNS_11__tree_nodeIS6_PvEElEESB_NS_15insert_iteratorINS_3setIS6_16CDInstanceIDLessIS5_ENS_9allocatorIS6_EEEEEEEENS_4pairIT_T1_EESL_T0_SM_
0000000000474f64	ldur	x1, [x29, #-0x60]
0000000000474f68	sub	x0, x29, #0x68
0000000000474f6c	bl	__ZNSt3__16__treeIP8CDObjectNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000474f70	ldr	x9, [x22, #0x8]
0000000000474f74	cbz	x9, 0x474f88
0000000000474f78	mov	x8, x9
0000000000474f7c	ldr	x9, [x9]
0000000000474f80	cbnz	x9, 0x474f78
0000000000474f84	b	0x474f9c
0000000000474f88	ldr	x8, [x22, #0x10]
0000000000474f8c	ldr	x9, [x8]
0000000000474f90	cmp	x9, x22
0000000000474f94	mov	x22, x8
0000000000474f98	b.ne	0x474f88
0000000000474f9c	mov	x22, x8
0000000000474fa0	cmp	x8, x21
0000000000474fa4	b.ne	0x474f20
0000000000474fa8	ldr	x1, [x19, #0x10]
0000000000474fac	mov	x0, sp
0000000000474fb0	sub	x2, x29, #0x50
0000000000474fb4	mov	w3, #0x0
0000000000474fb8	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
0000000000474fbc	mov	x19, sp
0000000000474fc0	mov	x0, sp
0000000000474fc4	bl	__ZNK11CdSelection5ClearEv
0000000000474fc8	adrp	x8, 523 ; 0x67f000
0000000000474fcc	add	x8, x8, #0x120
0000000000474fd0	add	x8, x8, #0x10
0000000000474fd4	str	x8, [sp]
0000000000474fd8	add	x0, x19, #0x238
0000000000474fdc	ldr	x1, [sp, #0x240]
0000000000474fe0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000474fe4	mov	x0, sp
0000000000474fe8	bl	__ZN11CdSelectionD2Ev
0000000000474fec	ldur	x1, [x29, #-0x48]
0000000000474ff0	sub	x0, x29, #0x50
0000000000474ff4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000474ff8	add	sp, sp, #0x290
0000000000474ffc	ldp	x29, x30, [sp, #0x30]
0000000000475000	ldp	x20, x19, [sp, #0x20]
0000000000475004	ldp	x22, x21, [sp, #0x10]
0000000000475008	ldp	x28, x27, [sp], #0x40
000000000047500c	ret
0000000000475010	mov	x19, x0
0000000000475014	mov	x0, sp
0000000000475018	bl	__ZN14CdSetSelectionD1Ev
000000000047501c	b	0x475040
0000000000475020	b	0x475024
0000000000475024	mov	x19, x0
0000000000475028	b	0x475040
000000000047502c	b	0x475030
0000000000475030	mov	x19, x0
0000000000475034	ldur	x1, [x29, #-0x60]
0000000000475038	sub	x0, x29, #0x68
000000000047503c	bl	__ZNSt3__16__treeIP8CDObjectNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000475040	ldur	x1, [x29, #-0x48]
0000000000475044	sub	x0, x29, #0x50
0000000000475048	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000047504c	mov	x0, x19
0000000000475050	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CombiChemBase::GetGenericReaction() const`

- **符号原名**：`__ZNK13CombiChemBase18GetGenericReactionEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：91 行

```asm
0000000000474ab8	sub	sp, sp, #0x60
0000000000474abc	stp	x22, x21, [sp, #0x30]
0000000000474ac0	stp	x20, x19, [sp, #0x40]
0000000000474ac4	stp	x29, x30, [sp, #0x50]
0000000000474ac8	add	x29, sp, #0x50
0000000000474acc	mov	x19, x0
0000000000474ad0	ldr	x0, [x0, #0x18]
0000000000474ad4	cbz	x0, 0x474af8
0000000000474ad8	bl	0x57400c ; symbol stub for: __ZN21ccChemCombi_Reactions18GetGenericReactionEv
0000000000474adc	cbz	x0, 0x474b5c
0000000000474ae0	ldr	x0, [x19, #0x18]
0000000000474ae4	ldp	x29, x30, [sp, #0x50]
0000000000474ae8	ldp	x20, x19, [sp, #0x40]
0000000000474aec	ldp	x22, x21, [sp, #0x30]
0000000000474af0	add	sp, sp, #0x60
0000000000474af4	b	0x57400c ; symbol stub for: __ZN21ccChemCombi_Reactions18GetGenericReactionEv
0000000000474af8	mov	w0, #0x20
0000000000474afc	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000474b00	mov	x19, x0
0000000000474b04	adrp	x1, 448 ; 0x634000
0000000000474b08	add	x1, x1, #0x7cf ; literal pool for: "enumerator"
0000000000474b0c	add	x0, sp, #0x18
0000000000474b10	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000474b14	adrp	x1, 448 ; 0x634000
0000000000474b18	add	x1, x1, #0x742 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/CombiChemBase.cpp"
0000000000474b1c	mov	x0, sp
0000000000474b20	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000474b24	mov	w21, #0x1
0000000000474b28	add	x1, sp, #0x18
0000000000474b2c	mov	x2, sp
0000000000474b30	mov	x0, x19
0000000000474b34	mov	w3, #0x2a0
0000000000474b38	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
0000000000474b3c	mov	w21, #0x0
0000000000474b40	adrp	x1, 518 ; 0x67a000
0000000000474b44	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
0000000000474b48	adrp	x2, 517 ; 0x679000
0000000000474b4c	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
0000000000474b50	mov	x0, x19
0000000000474b54	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000474b58	b	0x474bbc
0000000000474b5c	mov	w0, #0x20
0000000000474b60	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000474b64	mov	x19, x0
0000000000474b68	adrp	x1, 448 ; 0x634000
0000000000474b6c	add	x1, x1, #0x822 ; literal pool for: "enumerator->GetGenericReaction()"
0000000000474b70	add	x0, sp, #0x18
0000000000474b74	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000474b78	adrp	x1, 448 ; 0x634000
0000000000474b7c	add	x1, x1, #0x742 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/CombiChemBase.cpp"
0000000000474b80	mov	x0, sp
0000000000474b84	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000474b88	mov	w21, #0x1
0000000000474b8c	add	x1, sp, #0x18
0000000000474b90	mov	x2, sp
0000000000474b94	mov	x0, x19
0000000000474b98	mov	w3, #0x2a1
0000000000474b9c	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
0000000000474ba0	mov	w21, #0x0
0000000000474ba4	adrp	x1, 518 ; 0x67a000
0000000000474ba8	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
0000000000474bac	adrp	x2, 517 ; 0x679000
0000000000474bb0	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
0000000000474bb4	mov	x0, x19
0000000000474bb8	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000474bbc	brk	#0x1
0000000000474bc0	b	0x474bc8
0000000000474bc4	b	0x474bf4
0000000000474bc8	mov	x20, x0
0000000000474bcc	ldrsb	w8, [sp, #0x17]
0000000000474bd0	tbz	w8, #0x1f, 0x474bdc
0000000000474bd4	ldr	x0, [sp]
0000000000474bd8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000474bdc	ldrsb	w8, [sp, #0x2f]
0000000000474be0	tbz	w8, #0x1f, 0x474bec
0000000000474be4	ldr	x0, [sp, #0x18]
0000000000474be8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000474bec	tbnz	w21, #0x0, 0x474c14
0000000000474bf0	b	0x474c1c
0000000000474bf4	mov	x20, x0
0000000000474bf8	ldrsb	w8, [sp, #0x2f]
0000000000474bfc	tbz	w8, #0x1f, 0x474c14
0000000000474c00	ldr	x0, [sp, #0x18]
0000000000474c04	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000474c08	b	0x474c14
0000000000474c0c	b	0x474c10
0000000000474c10	mov	x20, x0
0000000000474c14	mov	x0, x19
0000000000474c18	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000474c1c	mov	x0, x20
0000000000474c20	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CombiChemBase::ParseComponentOfGenericReaction(CDGroupLikeThing const&)`

- **符号原名**：`__ZN13CombiChemBase31ParseComponentOfGenericReactionERK16CDGroupLikeThing`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：87 行

```asm
0000000000473138	sub	sp, sp, #0x70
000000000047313c	stp	x22, x21, [sp, #0x40]
0000000000473140	stp	x20, x19, [sp, #0x50]
0000000000473144	stp	x29, x30, [sp, #0x60]
0000000000473148	add	x29, sp, #0x60
000000000047314c	mov	x19, x1
0000000000473150	mov	x20, x0
0000000000473154	add	x8, sp, #0x28
0000000000473158	stp	xzr, xzr, [sp, #0x30]
000000000047315c	add	x8, x8, #0x8
0000000000473160	str	x8, [sp, #0x28]
0000000000473164	add	x8, sp, #0x10
0000000000473168	mov	x0, x1
000000000047316c	bl	__ZNK16CDGroupLikeThing48GetObjectsIncludingBracketsAndChemicalPropertiesEv
0000000000473170	add	x0, sp, #0x28
0000000000473174	add	x1, sp, #0x10
0000000000473178	bl	0x57367c ; symbol stub for: __ZN11CDObjectSetI8CDObjectE5UnionERKS1_
000000000047317c	ldr	x1, [sp, #0x18]
0000000000473180	add	x21, sp, #0x10
0000000000473184	add	x0, sp, #0x10
0000000000473188	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000047318c	mov	x8, sp
0000000000473190	add	x1, sp, #0x28
0000000000473194	mov	x0, x20
0000000000473198	bl	__ZNK13CombiChemBase26CopyObjectsIntoNewDocumentERK11CDObjectSetI8CDObjectE
000000000047319c	add	x0, x20, #0x38
00000000004731a0	ldr	w8, [x19, #0x2c]
00000000004731a4	str	w8, [sp, #0x10]
00000000004731a8	add	x20, x21, #0x8
00000000004731ac	ldp	x9, x8, [sp]
00000000004731b0	stp	x9, x8, [sp, #0x18]
00000000004731b4	cbz	x8, 0x4731c4
00000000004731b8	add	x8, x8, #0x8
00000000004731bc	mov	w9, #0x1
00000000004731c0	ldadd	x9, x8, [x8]
00000000004731c4	add	x1, sp, #0x10
00000000004731c8	bl	__ZNSt3__16vectorINS_4pairIiNS_10shared_ptrI11DocumentMacEEEENS_9allocatorIS5_EEE12emplace_backIJS5_EEERS5_DpOT_
00000000004731cc	ldr	x19, [sp, #0x20]
00000000004731d0	cbz	x19, 0x4731fc
00000000004731d4	add	x8, x19, #0x8
00000000004731d8	mov	x9, #-0x1
00000000004731dc	ldaddal	x9, x8, [x8]
00000000004731e0	cbnz	x8, 0x4731fc
00000000004731e4	ldr	x8, [x19]
00000000004731e8	ldr	x8, [x8, #0x10]
00000000004731ec	mov	x0, x19
00000000004731f0	blr	x8
00000000004731f4	mov	x0, x19
00000000004731f8	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
00000000004731fc	ldr	x19, [sp, #0x8]
0000000000473200	cbz	x19, 0x47322c
0000000000473204	add	x8, x19, #0x8
0000000000473208	mov	x9, #-0x1
000000000047320c	ldaddal	x9, x8, [x8]
0000000000473210	cbnz	x8, 0x47322c
0000000000473214	ldr	x8, [x19]
0000000000473218	ldr	x8, [x8, #0x10]
000000000047321c	mov	x0, x19
0000000000473220	blr	x8
0000000000473224	mov	x0, x19
0000000000473228	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
000000000047322c	ldr	x1, [sp, #0x30]
0000000000473230	add	x0, sp, #0x28
0000000000473234	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000473238	ldp	x29, x30, [sp, #0x60]
000000000047323c	ldp	x20, x19, [sp, #0x50]
0000000000473240	ldp	x22, x21, [sp, #0x40]
0000000000473244	add	sp, sp, #0x70
0000000000473248	ret
000000000047324c	mov	x19, x0
0000000000473250	mov	x0, x20
0000000000473254	bl	__ZNSt3__110shared_ptrI11DocumentMacED2B8ue170006Ev
0000000000473258	mov	x0, sp
000000000047325c	bl	__ZNSt3__110shared_ptrI11DocumentMacED2B8ue170006Ev
0000000000473260	b	0x473280
0000000000473264	b	0x47327c
0000000000473268	mov	x19, x0
000000000047326c	ldr	x1, [sp, #0x18]
0000000000473270	add	x0, sp, #0x10
0000000000473274	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000473278	b	0x473280
000000000047327c	mov	x19, x0
0000000000473280	ldr	x1, [sp, #0x30]
0000000000473284	add	x0, sp, #0x28
0000000000473288	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000047328c	mov	x0, x19
0000000000473290	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CombiChemBase::GetAttachedDataInfoFromDocument(DocumentMac const&) const`

- **符号原名**：`__ZNK13CombiChemBase31GetAttachedDataInfoFromDocumentERK11DocumentMac`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：83 行

```asm
0000000000475054	sub	sp, sp, #0x80
0000000000475058	stp	x24, x23, [sp, #0x40]
000000000047505c	stp	x22, x21, [sp, #0x50]
0000000000475060	stp	x20, x19, [sp, #0x60]
0000000000475064	stp	x29, x30, [sp, #0x70]
0000000000475068	add	x29, sp, #0x70
000000000047506c	mov	x20, x1
0000000000475070	mov	x19, x8
0000000000475074	stp	xzr, xzr, [x8]
0000000000475078	str	xzr, [x8, #0x10]
000000000047507c	mov	x0, x1
0000000000475080	bl	__ZNK12DocumentBase10AllObjectsEv
0000000000475084	mov	x21, x0
0000000000475088	bl	__ZNK11CdSelection23RefreshCachedPropertiesEv
000000000047508c	ldr	x22, [x21, #0xe8]
0000000000475090	ldr	x24, [x22], #0x8
0000000000475094	cmp	x24, x22
0000000000475098	b.eq	0x475150
000000000047509c	add	x8, sp, #0x8
00000000004750a0	add	x23, x8, #0x20
00000000004750a4	ldr	x21, [x24, #0x20]
00000000004750a8	mov	x0, x21
00000000004750ac	bl	__ZNK18CDChemicalProperty14IsAttachedDataEv
00000000004750b0	cbz	w0, 0x475118
00000000004750b4	ldr	x8, [x21, #0xe0]
00000000004750b8	cbz	x8, 0x475118
00000000004750bc	stp	xzr, xzr, [x23]
00000000004750c0	str	xzr, [x23, #0x10]
00000000004750c4	strb	wzr, [sp, #0x20]
00000000004750c8	stp	x20, x21, [sp, #0x8]
00000000004750cc	str	x8, [sp, #0x18]
00000000004750d0	add	x1, sp, #0x8
00000000004750d4	bl	__ZNK13CombiChemBase23CollectAttachedDataTagsERNS_16AttachedDataInfoE
00000000004750d8	add	x1, sp, #0x8
00000000004750dc	bl	__ZNK13CombiChemBase43RecordWhetherAttachedDataIsFromGuidedStereoERNS_16AttachedDataInfoE
00000000004750e0	ldp	x8, x9, [x19, #0x8]
00000000004750e4	cmp	x8, x9
00000000004750e8	b.eq	0x4750fc
00000000004750ec	add	x1, sp, #0x8
00000000004750f0	mov	x0, x19
00000000004750f4	bl	__ZNSt3__16vectorIN13CombiChemBase16AttachedDataInfoENS_9allocatorIS2_EEE22__construct_one_at_endB8ue170006IJRKS2_EEEvDpOT_
00000000004750f8	b	0x475108
00000000004750fc	add	x1, sp, #0x8
0000000000475100	mov	x0, x19
0000000000475104	bl	__ZNSt3__16vectorIN13CombiChemBase16AttachedDataInfoENS_9allocatorIS2_EEE21__push_back_slow_pathIRKS2_EEvOT_
0000000000475108	ldr	x0, [sp, #0x28]
000000000047510c	cbz	x0, 0x475118
0000000000475110	str	x0, [sp, #0x30]
0000000000475114	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000475118	ldr	x9, [x24, #0x8]
000000000047511c	cbz	x9, 0x475130
0000000000475120	mov	x8, x9
0000000000475124	ldr	x9, [x9]
0000000000475128	cbnz	x9, 0x475120
000000000047512c	b	0x475144
0000000000475130	ldr	x8, [x24, #0x10]
0000000000475134	ldr	x9, [x8]
0000000000475138	cmp	x9, x24
000000000047513c	mov	x24, x8
0000000000475140	b.ne	0x475130
0000000000475144	mov	x24, x8
0000000000475148	cmp	x8, x22
000000000047514c	b.ne	0x4750a4
0000000000475150	ldp	x29, x30, [sp, #0x70]
0000000000475154	ldp	x20, x19, [sp, #0x60]
0000000000475158	ldp	x22, x21, [sp, #0x50]
000000000047515c	ldp	x24, x23, [sp, #0x40]
0000000000475160	add	sp, sp, #0x80
0000000000475164	ret
0000000000475168	b	0x475188
000000000047516c	b	0x475188
0000000000475170	mov	x20, x0
0000000000475174	ldr	x0, [sp, #0x28]
0000000000475178	cbz	x0, 0x47518c
000000000047517c	str	x0, [sp, #0x30]
0000000000475180	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000475184	b	0x47518c
0000000000475188	mov	x20, x0
000000000047518c	str	x19, [sp, #0x8]
0000000000475190	add	x0, sp, #0x8
0000000000475194	bl	__ZNSt3__16vectorIN13CombiChemBase16AttachedDataInfoENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
0000000000475198	mov	x0, x20
000000000047519c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CombiChemBase::Match& std::__1::vector<CombiChemBase::Match, std::__1::allocator<CombiChemBase::Match>>::emplace_back<CombiChemBase::Match&>(CombiChemBase::Match&)`

- **符号原名**：`__ZNSt3__16vectorIN13CombiChemBase5MatchENS_9allocatorIS2_EEE12emplace_backIJRS2_EEES7_DpOT_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：81 行

```asm
000000000047c2b0	sub	sp, sp, #0x60
000000000047c2b4	stp	x22, x21, [sp, #0x30]
000000000047c2b8	stp	x20, x19, [sp, #0x40]
000000000047c2bc	stp	x29, x30, [sp, #0x50]
000000000047c2c0	add	x29, sp, #0x50
000000000047c2c4	mov	x20, x1
000000000047c2c8	mov	x19, x0
000000000047c2cc	ldr	x9, [x0, #0x10]!
000000000047c2d0	ldur	x21, [x0, #-0x8]
000000000047c2d4	cmp	x21, x9
000000000047c2d8	b.hs	0x47c2f4
000000000047c2dc	mov	x0, x21
000000000047c2e0	mov	x1, x20
000000000047c2e4	bl	__ZN13CombiChemBase5MatchC2ERKS0_
000000000047c2e8	add	x8, x21, #0x58
000000000047c2ec	str	x8, [x19, #0x8]
000000000047c2f0	b	0x47c3b4
000000000047c2f4	mov	x8, #0xe8ba
000000000047c2f8	movk	x8, #0x8ba2, lsl #16
000000000047c2fc	movk	x8, #0xba2e, lsl #32
000000000047c300	movk	x8, #0x2e8, lsl #48
000000000047c304	ldr	x10, [x19]
000000000047c308	sub	x11, x21, x10
000000000047c30c	asr	x11, x11, #3
000000000047c310	mov	x12, #0x8ba3
000000000047c314	movk	x12, #0xba2e, lsl #16
000000000047c318	movk	x12, #0xa2e8, lsl #32
000000000047c31c	movk	x12, #0x2e8b, lsl #48
000000000047c320	mul	x21, x11, x12
000000000047c324	add	x11, x21, #0x1
000000000047c328	cmp	x11, x8
000000000047c32c	b.hi	0x47c3cc
000000000047c330	sub	x9, x9, x10
000000000047c334	asr	x9, x9, #3
000000000047c338	mul	x9, x9, x12
000000000047c33c	lsl	x10, x9, #1
000000000047c340	cmp	x10, x11
000000000047c344	csel	x10, x10, x11, hi
000000000047c348	mov	x11, #0x745d
000000000047c34c	movk	x11, #0x45d1, lsl #16
000000000047c350	movk	x11, #0x5d17, lsl #32
000000000047c354	movk	x11, #0x174, lsl #48
000000000047c358	cmp	x9, x11
000000000047c35c	csel	x1, x10, x8, lo
000000000047c360	str	x0, [sp, #0x28]
000000000047c364	cbz	x1, 0x47c374
000000000047c368	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIN13CombiChemBase5MatchEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000047c36c	mov	x8, x0
000000000047c370	b	0x47c378
000000000047c374	mov	x8, #0x0
000000000047c378	mov	w9, #0x58
000000000047c37c	madd	x0, x21, x9, x8
000000000047c380	stp	x8, x0, [sp, #0x8]
000000000047c384	madd	x8, x1, x9, x8
000000000047c388	stp	x0, x8, [sp, #0x18]
000000000047c38c	mov	x1, x20
000000000047c390	bl	__ZN13CombiChemBase5MatchC2ERKS0_
000000000047c394	add	x8, x0, #0x58
000000000047c398	str	x8, [sp, #0x18]
000000000047c39c	add	x1, sp, #0x8
000000000047c3a0	mov	x0, x19
000000000047c3a4	bl	__ZNSt3__16vectorIN13CombiChemBase5MatchENS_9allocatorIS2_EEE26__swap_out_circular_bufferERNS_14__split_bufferIS2_RS4_EE
000000000047c3a8	add	x0, sp, #0x8
000000000047c3ac	bl	__ZNSt3__114__split_bufferIN13CombiChemBase5MatchERNS_9allocatorIS2_EEED2Ev
000000000047c3b0	ldr	x8, [x19, #0x8]
000000000047c3b4	sub	x0, x8, #0x58
000000000047c3b8	ldp	x29, x30, [sp, #0x50]
000000000047c3bc	ldp	x20, x19, [sp, #0x40]
000000000047c3c0	ldp	x22, x21, [sp, #0x30]
000000000047c3c4	add	sp, sp, #0x60
000000000047c3c8	ret
000000000047c3cc	mov	x0, x19
000000000047c3d0	bl	__ZNKSt3__16vectorIN13CombiChemBase5MatchENS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
000000000047c3d4	mov	x20, x0
000000000047c3d8	str	x21, [x19, #0x8]
000000000047c3dc	b	0x47c3ec
000000000047c3e0	mov	x20, x0
000000000047c3e4	add	x0, sp, #0x8
000000000047c3e8	bl	__ZNSt3__114__split_bufferIN13CombiChemBase5MatchERNS_9allocatorIS2_EEED2Ev
000000000047c3ec	mov	x0, x20
000000000047c3f0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CombiChemBase::GetFragmentIdForGenericReactantOfIndex(unsigned long) const`

- **符号原名**：`__ZNK13CombiChemBase38GetFragmentIdForGenericReactantOfIndexEm`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：70 行

```asm
0000000000474c24	sub	sp, sp, #0x60
0000000000474c28	stp	x22, x21, [sp, #0x30]
0000000000474c2c	stp	x20, x19, [sp, #0x40]
0000000000474c30	stp	x29, x30, [sp, #0x50]
0000000000474c34	add	x29, sp, #0x50
0000000000474c38	ldp	x8, x9, [x0, #0x20]
0000000000474c3c	sub	x9, x9, x8
0000000000474c40	asr	x9, x9, #3
0000000000474c44	mov	x10, #-0x5555555555555556
0000000000474c48	movk	x10, #0xaaab
0000000000474c4c	mul	x9, x9, x10
0000000000474c50	cmp	x9, x1
0000000000474c54	b.ls	0x474c78
0000000000474c58	mov	w9, #0x18
0000000000474c5c	mul	x9, x1, x9
0000000000474c60	ldr	w0, [x8, x9]
0000000000474c64	ldp	x29, x30, [sp, #0x50]
0000000000474c68	ldp	x20, x19, [sp, #0x40]
0000000000474c6c	ldp	x22, x21, [sp, #0x30]
0000000000474c70	add	sp, sp, #0x60
0000000000474c74	ret
0000000000474c78	mov	w0, #0x20
0000000000474c7c	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000474c80	mov	x19, x0
0000000000474c84	adrp	x1, 448 ; 0x634000
0000000000474c88	add	x1, x1, #0x843 ; literal pool for: "index < genericReactants.size()"
0000000000474c8c	add	x0, sp, #0x18
0000000000474c90	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000474c94	adrp	x1, 448 ; 0x634000
0000000000474c98	add	x1, x1, #0x742 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/CombiChemBase.cpp"
0000000000474c9c	mov	x0, sp
0000000000474ca0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000474ca4	mov	w21, #0x1
0000000000474ca8	add	x1, sp, #0x18
0000000000474cac	mov	x2, sp
0000000000474cb0	mov	x0, x19
0000000000474cb4	mov	w3, #0x2c2
0000000000474cb8	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
0000000000474cbc	mov	w21, #0x0
0000000000474cc0	adrp	x1, 518 ; 0x67a000
0000000000474cc4	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
0000000000474cc8	adrp	x2, 517 ; 0x679000
0000000000474ccc	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
0000000000474cd0	mov	x0, x19
0000000000474cd4	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000474cd8	brk	#0x1
0000000000474cdc	mov	x20, x0
0000000000474ce0	ldrsb	w8, [sp, #0x17]
0000000000474ce4	tbz	w8, #0x1f, 0x474cf0
0000000000474ce8	ldr	x0, [sp]
0000000000474cec	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000474cf0	ldrsb	w8, [sp, #0x2f]
0000000000474cf4	tbz	w8, #0x1f, 0x474d08
0000000000474cf8	ldr	x0, [sp, #0x18]
0000000000474cfc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000474d00	tbnz	w21, #0x0, 0x474d2c
0000000000474d04	b	0x474d34
0000000000474d08	cbnz	w21, 0x474d2c
0000000000474d0c	b	0x474d34
0000000000474d10	mov	x20, x0
0000000000474d14	ldrsb	w8, [sp, #0x2f]
0000000000474d18	tbz	w8, #0x1f, 0x474d2c
0000000000474d1c	ldr	x0, [sp, #0x18]
0000000000474d20	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000474d24	b	0x474d2c
0000000000474d28	mov	x20, x0
0000000000474d2c	mov	x0, x19
0000000000474d30	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000474d34	mov	x0, x20
0000000000474d38	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CombiChemBase::ExtractAtomsAndBonds(CDObjectSet<CDObject> const&) const`

- **符号原名**：`__ZNK13CombiChemBase20ExtractAtomsAndBondsERK11CDObjectSetI8CDObjectE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：67 行

```asm
0000000000474134	sub	sp, sp, #0x60
0000000000474138	stp	x26, x25, [sp, #0x10]
000000000047413c	stp	x24, x23, [sp, #0x20]
0000000000474140	stp	x22, x21, [sp, #0x30]
0000000000474144	stp	x20, x19, [sp, #0x40]
0000000000474148	stp	x29, x30, [sp, #0x50]
000000000047414c	add	x29, sp, #0x50
0000000000474150	mov	x20, x1
0000000000474154	mov	x19, x8
0000000000474158	str	xzr, [x8, #0x10]
000000000047415c	str	xzr, [x8, #0x8]!
0000000000474160	str	x8, [x19]
0000000000474164	ldr	x25, [x20], #0x8
0000000000474168	cmp	x25, x20
000000000047416c	b.eq	0x47420c
0000000000474170	adrp	x21, 543 ; 0x693000
0000000000474174	add	x21, x21, #0x818
0000000000474178	adrp	x22, 545 ; 0x695000
000000000047417c	add	x22, x22, #0xa68
0000000000474180	adrp	x23, 548 ; 0x698000
0000000000474184	add	x23, x23, #0x948
0000000000474188	ldr	x24, [x25, #0x20]
000000000047418c	cbz	x24, 0x4741d4
0000000000474190	mov	x0, x24
0000000000474194	mov	x1, x21
0000000000474198	mov	x2, x22
000000000047419c	mov	x3, #0x0
00000000004741a0	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000004741a4	cbnz	x0, 0x4741c0
00000000004741a8	mov	x0, x24
00000000004741ac	mov	x1, x21
00000000004741b0	mov	x2, x23
00000000004741b4	mov	x3, #0x0
00000000004741b8	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000004741bc	cbz	x0, 0x4741d4
00000000004741c0	str	x24, [sp, #0x8]
00000000004741c4	add	x1, sp, #0x8
00000000004741c8	add	x2, sp, #0x8
00000000004741cc	mov	x0, x19
00000000004741d0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000004741d4	ldr	x9, [x25, #0x8]
00000000004741d8	cbz	x9, 0x4741ec
00000000004741dc	mov	x8, x9
00000000004741e0	ldr	x9, [x9]
00000000004741e4	cbnz	x9, 0x4741dc
00000000004741e8	b	0x474200
00000000004741ec	ldr	x8, [x25, #0x10]
00000000004741f0	ldr	x9, [x8]
00000000004741f4	cmp	x9, x25
00000000004741f8	mov	x25, x8
00000000004741fc	b.ne	0x4741ec
0000000000474200	mov	x25, x8
0000000000474204	cmp	x8, x20
0000000000474208	b.ne	0x474188
000000000047420c	ldp	x29, x30, [sp, #0x50]
0000000000474210	ldp	x20, x19, [sp, #0x40]
0000000000474214	ldp	x22, x21, [sp, #0x30]
0000000000474218	ldp	x24, x23, [sp, #0x20]
000000000047421c	ldp	x26, x25, [sp, #0x10]
0000000000474220	add	sp, sp, #0x60
0000000000474224	ret
0000000000474228	mov	x20, x0
000000000047422c	ldr	x1, [x19, #0x8]
0000000000474230	mov	x0, x19
0000000000474234	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000474238	mov	x0, x20
000000000047423c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CombiChemBase::DoDataImport(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, DocumentMac&) const`

- **符号原名**：`__ZNK13CombiChemBase12DoDataImportERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEER11DocumentMac`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：64 行

```asm
0000000000473f78	sub	sp, sp, #0x70
0000000000473f7c	stp	x22, x21, [sp, #0x40]
0000000000473f80	stp	x20, x19, [sp, #0x50]
0000000000473f84	stp	x29, x30, [sp, #0x60]
0000000000473f88	add	x29, sp, #0x60
0000000000473f8c	mov	x20, x2
0000000000473f90	mov	x19, x1
0000000000473f94	add	x0, sp, #0x30
0000000000473f98	mov	x1, x2
0000000000473f9c	bl	__ZN12UndoDisablerC1EP12DocumentBase
0000000000473fa0	adrp	x21, 665 ; 0x70c000
0000000000473fa4	add	x21, x21, #0x768
0000000000473fa8	ldrh	w8, [x21]
0000000000473fac	add	w8, w8, #0x1
0000000000473fb0	strh	w8, [x21]
0000000000473fb4	mov	x0, sp
0000000000473fb8	bl	__ZN12DataImporterC1Ev
0000000000473fbc	mov	x0, sp
0000000000473fc0	mov	w1, #0x784d
0000000000473fc4	movk	w1, #0x4364, lsl #16
0000000000473fc8	bl	__ZN12DataImporter18SetSpecifiedFormatE14FinderFileType
0000000000473fcc	mov	x0, sp
0000000000473fd0	mov	w1, #0x2
0000000000473fd4	bl	__ZN12DataImporter18SetPastePreferenceE15PastePreference
0000000000473fd8	mov	x0, sp
0000000000473fdc	mov	w1, #0x0
0000000000473fe0	bl	__ZN12DataImporter22SetFormatDetectionModeENS_19FormatDetectionModeE
0000000000473fe4	mov	x0, sp
0000000000473fe8	mov	w1, #0x0
0000000000473fec	bl	__ZN12DataImporter27SetRepositionOffPageObjectsEb
0000000000473ff0	mov	x0, x20
0000000000473ff4	bl	__ZN12DocumentBase11GetMainPageEv
0000000000473ff8	mov	x2, x0
0000000000473ffc	mov	x0, sp
0000000000474000	mov	x1, x19
0000000000474004	bl	__ZN12DataImporter6ImportERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEER4Page
0000000000474008	ldrsb	w8, [sp, #0x17]
000000000047400c	tbz	w8, #0x1f, 0x474018
0000000000474010	ldr	x0, [sp]
0000000000474014	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000474018	ldrh	w8, [x21]
000000000047401c	sub	w8, w8, #0x1
0000000000474020	strh	w8, [x21]
0000000000474024	add	x0, sp, #0x30
0000000000474028	bl	__ZN12UndoDisablerD1Ev
000000000047402c	ldp	x29, x30, [sp, #0x60]
0000000000474030	ldp	x20, x19, [sp, #0x50]
0000000000474034	ldp	x22, x21, [sp, #0x40]
0000000000474038	add	sp, sp, #0x70
000000000047403c	ret
0000000000474040	mov	x19, x0
0000000000474044	b	0x47405c
0000000000474048	mov	x19, x0
000000000047404c	ldrsb	w8, [sp, #0x17]
0000000000474050	tbz	w8, #0x1f, 0x47405c
0000000000474054	ldr	x0, [sp]
0000000000474058	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000047405c	ldrh	w8, [x21]
0000000000474060	sub	w8, w8, #0x1
0000000000474064	strh	w8, [x21]
0000000000474068	add	x0, sp, #0x30
000000000047406c	bl	__ZN12UndoDisablerD1Ev
0000000000474070	mov	x0, x19
0000000000474074	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CombiChemBase::GetFragmentIDOfIndex(unsigned long) const`

- **符号原名**：`__ZNK13CombiChemBase20GetFragmentIDOfIndexEm`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：64 行

```asm
0000000000474d4c	sub	sp, sp, #0x60
0000000000474d50	stp	x22, x21, [sp, #0x30]
0000000000474d54	stp	x20, x19, [sp, #0x40]
0000000000474d58	stp	x29, x30, [sp, #0x50]
0000000000474d5c	add	x29, sp, #0x50
0000000000474d60	ldp	x8, x9, [x0, #0x50]
0000000000474d64	sub	x9, x9, x8
0000000000474d68	cmp	x1, x9, asr #2
0000000000474d6c	b.hs	0x474d88
0000000000474d70	ldr	w0, [x8, x1, lsl #2]
0000000000474d74	ldp	x29, x30, [sp, #0x50]
0000000000474d78	ldp	x20, x19, [sp, #0x40]
0000000000474d7c	ldp	x22, x21, [sp, #0x30]
0000000000474d80	add	sp, sp, #0x60
0000000000474d84	ret
0000000000474d88	mov	w0, #0x20
0000000000474d8c	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000474d90	mov	x19, x0
0000000000474d94	adrp	x1, 448 ; 0x634000
0000000000474d98	add	x1, x1, #0x863 ; literal pool for: "index < allFragmentIds.size()"
0000000000474d9c	add	x0, sp, #0x18
0000000000474da0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000474da4	adrp	x1, 448 ; 0x634000
0000000000474da8	add	x1, x1, #0x742 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/CombiChemBase.cpp"
0000000000474dac	mov	x0, sp
0000000000474db0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000474db4	mov	w21, #0x1
0000000000474db8	add	x1, sp, #0x18
0000000000474dbc	mov	x2, sp
0000000000474dc0	mov	x0, x19
0000000000474dc4	mov	w3, #0x2d9
0000000000474dc8	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
0000000000474dcc	mov	w21, #0x0
0000000000474dd0	adrp	x1, 518 ; 0x67a000
0000000000474dd4	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
0000000000474dd8	adrp	x2, 517 ; 0x679000
0000000000474ddc	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
0000000000474de0	mov	x0, x19
0000000000474de4	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000474de8	brk	#0x1
0000000000474dec	mov	x20, x0
0000000000474df0	ldrsb	w8, [sp, #0x17]
0000000000474df4	tbz	w8, #0x1f, 0x474e00
0000000000474df8	ldr	x0, [sp]
0000000000474dfc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000474e00	ldrsb	w8, [sp, #0x2f]
0000000000474e04	tbz	w8, #0x1f, 0x474e18
0000000000474e08	ldr	x0, [sp, #0x18]
0000000000474e0c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000474e10	tbnz	w21, #0x0, 0x474e3c
0000000000474e14	b	0x474e44
0000000000474e18	cbnz	w21, 0x474e3c
0000000000474e1c	b	0x474e44
0000000000474e20	mov	x20, x0
0000000000474e24	ldrsb	w8, [sp, #0x2f]
0000000000474e28	tbz	w8, #0x1f, 0x474e3c
0000000000474e2c	ldr	x0, [sp, #0x18]
0000000000474e30	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000474e34	b	0x474e3c
0000000000474e38	mov	x20, x0
0000000000474e3c	mov	x0, x19
0000000000474e40	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000474e44	mov	x0, x20
0000000000474e48	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CombiChemBase::Match::Match(CombiChemBase::Match const&)`

- **符号原名**：`__ZN13CombiChemBase5MatchC2ERKS0_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：58 行

```asm
000000000047cc0c	stp	x22, x21, [sp, #-0x30]!
000000000047cc10	stp	x20, x19, [sp, #0x10]
000000000047cc14	stp	x29, x30, [sp, #0x20]
000000000047cc18	add	x29, sp, #0x20
000000000047cc1c	mov	x21, x1
000000000047cc20	mov	x19, x0
000000000047cc24	ldrsb	w8, [x1, #0x17]
000000000047cc28	tbnz	w8, #0x1f, 0x47cc40
000000000047cc2c	ldr	q0, [x21]
000000000047cc30	ldr	x8, [x21, #0x10]
000000000047cc34	str	x8, [x19, #0x10]
000000000047cc38	str	q0, [x19]
000000000047cc3c	b	0x47cc4c
000000000047cc40	ldp	x1, x2, [x21]
000000000047cc44	mov	x0, x19
000000000047cc48	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000047cc4c	mov	x20, x19
000000000047cc50	ldp	x9, x8, [x21, #0x18]
000000000047cc54	stp	x9, x8, [x20, #0x18]!
000000000047cc58	cbz	x8, 0x47cc68
000000000047cc5c	add	x8, x8, #0x8
000000000047cc60	mov	w9, #0x1
000000000047cc64	ldadd	x9, x8, [x8]
000000000047cc68	mov	x22, x19
000000000047cc6c	str	xzr, [x22, #0x28]!
000000000047cc70	stp	xzr, xzr, [x22, #0x8]
000000000047cc74	ldp	x1, x2, [x21, #0x28]
000000000047cc78	sub	x8, x2, x1
000000000047cc7c	asr	x3, x8, #2
000000000047cc80	mov	x0, x22
000000000047cc84	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
000000000047cc88	mov	x0, x19
000000000047cc8c	str	xzr, [x0, #0x40]!
000000000047cc90	stp	xzr, xzr, [x0, #0x8]
000000000047cc94	ldp	x1, x2, [x21, #0x40]
000000000047cc98	sub	x8, x2, x1
000000000047cc9c	asr	x3, x8, #2
000000000047cca0	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
000000000047cca4	mov	x0, x19
000000000047cca8	ldp	x29, x30, [sp, #0x20]
000000000047ccac	ldp	x20, x19, [sp, #0x10]
000000000047ccb0	ldp	x22, x21, [sp], #0x30
000000000047ccb4	ret
000000000047ccb8	mov	x21, x0
000000000047ccbc	ldr	x0, [x22]
000000000047ccc0	cbz	x0, 0x47ccd4
000000000047ccc4	str	x0, [x19, #0x30]
000000000047ccc8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000047cccc	b	0x47ccd4
000000000047ccd0	mov	x21, x0
000000000047ccd4	mov	x0, x20
000000000047ccd8	bl	__ZNSt3__110shared_ptrI11DocumentMacED2B8ue170006Ev
000000000047ccdc	ldrsb	w8, [x19, #0x17]
000000000047cce0	tbz	w8, #0x1f, 0x47ccec
000000000047cce4	ldr	x0, [x19]
000000000047cce8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000047ccec	mov	x0, x21
000000000047ccf0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CombiChemBase::SetGenericReaction(DocumentMac&)`

- **符号原名**：`__ZN13CombiChemBase18SetGenericReactionER11DocumentMac`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：54 行

```asm
0000000000472120	sub	sp, sp, #0x40
0000000000472124	stp	x22, x21, [sp, #0x10]
0000000000472128	stp	x20, x19, [sp, #0x20]
000000000047212c	stp	x29, x30, [sp, #0x30]
0000000000472130	add	x29, sp, #0x30
0000000000472134	mov	x20, x1
0000000000472138	mov	x19, x0
000000000047213c	bl	__ZN13CombiChemBase5ClearEv
0000000000472140	mov	x0, x19
0000000000472144	mov	x1, x20
0000000000472148	bl	__ZN13CombiChemBase22InitializeWithDocumentERK11DocumentMac
000000000047214c	mov	x0, x19
0000000000472150	bl	__ZN13CombiChemBase16ValidateReactionEv
0000000000472154	ldp	x29, x30, [sp, #0x30]
0000000000472158	ldp	x20, x19, [sp, #0x20]
000000000047215c	ldp	x22, x21, [sp, #0x10]
0000000000472160	add	sp, sp, #0x40
0000000000472164	ret
0000000000472168	mov	x21, x0
000000000047216c	cmp	w1, #0x1
0000000000472170	b.ne	0x4721ec
0000000000472174	mov	x0, x21
0000000000472178	bl	0x575a1c ; symbol stub for: ___cxa_get_exception_ptr
000000000047217c	mov	x1, x0
0000000000472180	mov	x0, sp
0000000000472184	bl	0x57541c ; symbol stub for: __ZNSt13runtime_errorC2ERKS_
0000000000472188	adrp	x8, 567 ; 0x6a9000
000000000047218c	add	x8, x8, #0x338
0000000000472190	add	x8, x8, #0x10
0000000000472194	str	x8, [sp]
0000000000472198	mov	x0, x21
000000000047219c	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
00000000004721a0	mov	x0, x19
00000000004721a4	bl	__ZN13CombiChemBase34ExpandLabelsOfReactantsAndProductsEv
00000000004721a8	mov	x0, x20
00000000004721ac	bl	__ZN12DocumentBase14DoAllIdleTasksEv
00000000004721b0	mov	x0, x19
00000000004721b4	bl	__ZN13CombiChemBase5ClearEv
00000000004721b8	mov	x0, x19
00000000004721bc	mov	x1, x20
00000000004721c0	bl	__ZN13CombiChemBase22InitializeWithDocumentERK11DocumentMac
00000000004721c4	mov	x0, x19
00000000004721c8	bl	__ZN13CombiChemBase16ValidateReactionEv
00000000004721cc	mov	x0, sp
00000000004721d0	bl	0x575434 ; symbol stub for: __ZNSt13runtime_errorD2Ev
00000000004721d4	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
00000000004721d8	b	0x472154
00000000004721dc	mov	x21, x0
00000000004721e0	mov	x0, sp
00000000004721e4	bl	0x575434 ; symbol stub for: __ZNSt13runtime_errorD2Ev
00000000004721e8	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
00000000004721ec	mov	x0, x21
00000000004721f0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
00000000004721f4	bl	___clang_call_terminate
```

### `CombiChemBase::GetGenericReactants() const`

- **符号原名**：`__ZNK13CombiChemBase19GetGenericReactantsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：54 行

```asm
00000000004746c8	sub	sp, sp, #0x50
00000000004746cc	stp	x24, x23, [sp, #0x10]
00000000004746d0	stp	x22, x21, [sp, #0x20]
00000000004746d4	stp	x20, x19, [sp, #0x30]
00000000004746d8	stp	x29, x30, [sp, #0x40]
00000000004746dc	add	x29, sp, #0x40
00000000004746e0	mov	x19, x8
00000000004746e4	stp	xzr, xzr, [x8]
00000000004746e8	str	xzr, [x8, #0x10]
00000000004746ec	ldp	x8, x9, [x0, #0x20]
00000000004746f0	cmp	x9, x8
00000000004746f4	b.eq	0x474770
00000000004746f8	mov	x20, x0
00000000004746fc	mov	x21, #0x0
0000000000474700	mov	x22, #0x0
0000000000474704	mov	w23, #0x1
0000000000474708	mov	x24, #-0x5555555555555556
000000000047470c	movk	x24, #0xaaab
0000000000474710	add	x9, x8, x21
0000000000474714	add	x1, x9, #0x8
0000000000474718	ldp	x8, x10, [x19, #0x8]
000000000047471c	cmp	x8, x10
0000000000474720	b.hs	0x474748
0000000000474724	ldr	x10, [x1]
0000000000474728	ldr	x9, [x9, #0x10]
000000000047472c	stp	x10, x9, [x8]
0000000000474730	cbz	x9, 0x47473c
0000000000474734	add	x9, x9, #0x8
0000000000474738	ldadd	x23, x9, [x9]
000000000047473c	add	x8, x8, #0x10
0000000000474740	str	x8, [x19, #0x8]
0000000000474744	b	0x474750
0000000000474748	mov	x0, x19
000000000047474c	bl	__ZNSt3__16vectorINS_10shared_ptrI11DocumentMacEENS_9allocatorIS3_EEE24__emplace_back_slow_pathIJRKS3_EEEvDpOT_
0000000000474750	add	x22, x22, #0x1
0000000000474754	ldp	x8, x9, [x20, #0x20]
0000000000474758	sub	x9, x9, x8
000000000047475c	asr	x9, x9, #3
0000000000474760	mul	x9, x9, x24
0000000000474764	add	x21, x21, #0x18
0000000000474768	cmp	x22, x9
000000000047476c	b.lo	0x474710
0000000000474770	ldp	x29, x30, [sp, #0x40]
0000000000474774	ldp	x20, x19, [sp, #0x30]
0000000000474778	ldp	x22, x21, [sp, #0x20]
000000000047477c	ldp	x24, x23, [sp, #0x10]
0000000000474780	add	sp, sp, #0x50
0000000000474784	ret
0000000000474788	mov	x20, x0
000000000047478c	str	x19, [sp, #0x8]
0000000000474790	add	x0, sp, #0x8
0000000000474794	bl	__ZNSt3__16vectorINS_10shared_ptrI11DocumentMacEENS_9allocatorIS3_EEE16__destroy_vectorclB8ue170006Ev
0000000000474798	mov	x0, x20
000000000047479c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CombiChemBase::GetComponents() const`

- **符号原名**：`__ZNK13CombiChemBase13GetComponentsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：54 行

```asm
00000000004747a0	sub	sp, sp, #0x50
00000000004747a4	stp	x24, x23, [sp, #0x10]
00000000004747a8	stp	x22, x21, [sp, #0x20]
00000000004747ac	stp	x20, x19, [sp, #0x30]
00000000004747b0	stp	x29, x30, [sp, #0x40]
00000000004747b4	add	x29, sp, #0x40
00000000004747b8	mov	x19, x8
00000000004747bc	stp	xzr, xzr, [x8]
00000000004747c0	str	xzr, [x8, #0x10]
00000000004747c4	ldp	x8, x9, [x0, #0x38]
00000000004747c8	cmp	x9, x8
00000000004747cc	b.eq	0x474848
00000000004747d0	mov	x20, x0
00000000004747d4	mov	x21, #0x0
00000000004747d8	mov	x22, #0x0
00000000004747dc	mov	w23, #0x1
00000000004747e0	mov	x24, #-0x5555555555555556
00000000004747e4	movk	x24, #0xaaab
00000000004747e8	add	x9, x8, x21
00000000004747ec	add	x1, x9, #0x8
00000000004747f0	ldp	x8, x10, [x19, #0x8]
00000000004747f4	cmp	x8, x10
00000000004747f8	b.hs	0x474820
00000000004747fc	ldr	x10, [x1]
0000000000474800	ldr	x9, [x9, #0x10]
0000000000474804	stp	x10, x9, [x8]
0000000000474808	cbz	x9, 0x474814
000000000047480c	add	x9, x9, #0x8
0000000000474810	ldadd	x23, x9, [x9]
0000000000474814	add	x8, x8, #0x10
0000000000474818	str	x8, [x19, #0x8]
000000000047481c	b	0x474828
0000000000474820	mov	x0, x19
0000000000474824	bl	__ZNSt3__16vectorINS_10shared_ptrI11DocumentMacEENS_9allocatorIS3_EEE24__emplace_back_slow_pathIJRKS3_EEEvDpOT_
0000000000474828	add	x22, x22, #0x1
000000000047482c	ldp	x8, x9, [x20, #0x38]
0000000000474830	sub	x9, x9, x8
0000000000474834	asr	x9, x9, #3
0000000000474838	mul	x9, x9, x24
000000000047483c	add	x21, x21, #0x18
0000000000474840	cmp	x22, x9
0000000000474844	b.lo	0x4747e8
0000000000474848	ldp	x29, x30, [sp, #0x40]
000000000047484c	ldp	x20, x19, [sp, #0x30]
0000000000474850	ldp	x22, x21, [sp, #0x20]
0000000000474854	ldp	x24, x23, [sp, #0x10]
0000000000474858	add	sp, sp, #0x50
000000000047485c	ret
0000000000474860	mov	x20, x0
0000000000474864	str	x19, [sp, #0x8]
0000000000474868	add	x0, sp, #0x8
000000000047486c	bl	__ZNSt3__16vectorINS_10shared_ptrI11DocumentMacEENS_9allocatorIS3_EEE16__destroy_vectorclB8ue170006Ev
0000000000474870	mov	x0, x20
0000000000474874	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CombiChemBase::Clear()`

- **符号原名**：`__ZN13CombiChemBase5ClearEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：51 行

```asm
0000000000471d0c	stp	x22, x21, [sp, #-0x30]!
0000000000471d10	stp	x20, x19, [sp, #0x10]
0000000000471d14	stp	x29, x30, [sp, #0x20]
0000000000471d18	add	x29, sp, #0x20
0000000000471d1c	mov	x19, x0
0000000000471d20	str	xzr, [x0, #0x8]
0000000000471d24	add	x0, x0, #0x10
0000000000471d28	mov	x1, #0x0
0000000000471d2c	bl	__ZNSt3__110unique_ptrI14RxnInterpreterNS_14default_deleteIS1_EEE5resetB8ue170006EPS1_
0000000000471d30	mov	w0, #0x10
0000000000471d34	bl	0x5759bc ; symbol stub for: __Znwm
0000000000471d38	mov	x20, x0
0000000000471d3c	bl	0x574054 ; symbol stub for: __ZN21ccChemCombi_ReactionsC1Ev
0000000000471d40	ldr	x0, [x19, #0x18]
0000000000471d44	str	x20, [x19, #0x18]
0000000000471d48	cbz	x0, 0x471d58
0000000000471d4c	ldr	x8, [x0]
0000000000471d50	ldr	x8, [x8, #0x8]
0000000000471d54	blr	x8
0000000000471d58	ldp	x20, x8, [x19, #0x20]
0000000000471d5c	cmp	x8, x20
0000000000471d60	b.eq	0x471d7c
0000000000471d64	sub	x21, x8, #0x18
0000000000471d68	sub	x0, x8, #0x10
0000000000471d6c	bl	__ZNSt3__110shared_ptrI11DocumentMacED2B8ue170006Ev
0000000000471d70	mov	x8, x21
0000000000471d74	cmp	x21, x20
0000000000471d78	b.ne	0x471d64
0000000000471d7c	str	x20, [x19, #0x28]
0000000000471d80	ldp	x20, x8, [x19, #0x38]
0000000000471d84	cmp	x8, x20
0000000000471d88	b.eq	0x471da4
0000000000471d8c	sub	x21, x8, #0x18
0000000000471d90	sub	x0, x8, #0x10
0000000000471d94	bl	__ZNSt3__110shared_ptrI11DocumentMacED2B8ue170006Ev
0000000000471d98	mov	x8, x21
0000000000471d9c	cmp	x21, x20
0000000000471da0	b.ne	0x471d8c
0000000000471da4	str	x20, [x19, #0x40]
0000000000471da8	ldr	x8, [x19, #0x50]
0000000000471dac	str	x8, [x19, #0x58]
0000000000471db0	add	x0, x19, #0x68
0000000000471db4	ldp	x29, x30, [sp, #0x20]
0000000000471db8	ldp	x20, x19, [sp, #0x10]
0000000000471dbc	ldp	x22, x21, [sp], #0x30
0000000000471dc0	b	__ZNSt3__16vectorIN13CombiChemBase16AttachedDataInfoENS_9allocatorIS2_EEE7__clearB8ue170006Ev
0000000000471dc4	mov	x19, x0
0000000000471dc8	mov	x0, x20
0000000000471dcc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000471dd0	mov	x0, x19
0000000000471dd4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CombiChemBase::IsAtomAnRGroup(ccAtom const&) const`

- **符号原名**：`__ZNK13CombiChemBase14IsAtomAnRGroupERK6ccAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：48 行

```asm
0000000000473078	stp	x20, x19, [sp, #-0x20]!
000000000047307c	stp	x29, x30, [sp, #0x10]
0000000000473080	add	x29, sp, #0x10
0000000000473084	mov	x19, x1
0000000000473088	mov	x0, x1
000000000047308c	bl	__ZNK6ccAtom8GetLabelEv
0000000000473090	ldr	w8, [x19, #0x14]
0000000000473094	cmp	w8, #0xe5
0000000000473098	b.ne	0x473128
000000000047309c	ldrsb	w8, [x0, #0x17]
00000000004730a0	tbnz	w8, #0x1f, 0x4730bc
00000000004730a4	and	x8, x8, #0xff
00000000004730a8	cbz	w8, 0x4730d8
00000000004730ac	ldrb	w9, [x0]
00000000004730b0	cmp	w9, #0x52
00000000004730b4	b.ne	0x473128
00000000004730b8	b	0x4730d8
00000000004730bc	ldr	x8, [x0, #0x8]
00000000004730c0	cbz	x8, 0x4730d4
00000000004730c4	ldr	x8, [x0]
00000000004730c8	ldrb	w8, [x8]
00000000004730cc	cmp	w8, #0x52
00000000004730d0	b.ne	0x473128
00000000004730d4	ldp	x0, x8, [x0]
00000000004730d8	cmp	x8, #0x2
00000000004730dc	b.lo	0x473120
00000000004730e0	mov	x9, #0x0
00000000004730e4	add	x10, x0, #0x1
00000000004730e8	sub	x8, x8, #0x1
00000000004730ec	mov	w11, #0x1
00000000004730f0	ldrb	w12, [x10, x9]
00000000004730f4	lsl	x13, x11, x12
00000000004730f8	and	x13, x13, #0x3ff000000000000
00000000004730fc	cmp	x12, #0x3f
0000000000473100	ccmp	x13, #0x0, #0x4, ls
0000000000473104	b.eq	0x473118
0000000000473108	add	x9, x9, #0x1
000000000047310c	cmp	x8, x9
0000000000473110	b.ne	0x4730f0
0000000000473114	b	0x473120
0000000000473118	cmn	x9, #0x2
000000000047311c	b.ne	0x473128
0000000000473120	mov	w0, #0x1
0000000000473124	b	0x47312c
0000000000473128	mov	w0, #0x0
000000000047312c	ldp	x29, x30, [sp, #0x10]
0000000000473130	ldp	x20, x19, [sp], #0x20
0000000000473134	ret
```

### `CombiChemBase::AttachedDataInfo* std::__1::__uninitialized_allocator_copy_impl[abi:ue170006]<std::__1::allocator<CombiChemBase::AttachedDataInfo>, CombiChemBase::AttachedDataInfo const*, CombiChemBase::AttachedDataInfo const*, CombiChemBase::AttachedDataInfo*>(std::__1::allocator<CombiChemBase::AttachedDataInfo>&, CombiChemBase::AttachedDataInfo const*, CombiChemBase::AttachedDataInfo const*, CombiChemBase::AttachedDataInfo*)`

- **符号原名**：`__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorIN13CombiChemBase16AttachedDataInfoEEEPKS3_S6_PS3_EET2_RT_T0_T1_S8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：48 行

```asm
0000000000476f4c	sub	sp, sp, #0x60
0000000000476f50	stp	x22, x21, [sp, #0x30]
0000000000476f54	stp	x20, x19, [sp, #0x40]
0000000000476f58	stp	x29, x30, [sp, #0x50]
0000000000476f5c	add	x29, sp, #0x50
0000000000476f60	mov	x19, x3
0000000000476f64	stp	x3, x3, [sp, #0x20]
0000000000476f68	add	x8, sp, #0x20
0000000000476f6c	stp	x0, x8, [sp]
0000000000476f70	add	x8, sp, #0x28
0000000000476f74	str	x8, [sp, #0x10]
0000000000476f78	strb	wzr, [sp, #0x18]
0000000000476f7c	cmp	x1, x2
0000000000476f80	b.eq	0x476fd0
0000000000476f84	mov	x20, x2
0000000000476f88	mov	x21, x1
0000000000476f8c	ldr	q0, [x21]
0000000000476f90	ldur	q1, [x21, #0x9]
0000000000476f94	stur	q1, [x19, #0x9]
0000000000476f98	str	q0, [x19]
0000000000476f9c	stp	xzr, xzr, [x19, #0x28]
0000000000476fa0	str	xzr, [x19, #0x20]!
0000000000476fa4	ldp	x1, x2, [x21, #0x20]
0000000000476fa8	sub	x8, x2, x1
0000000000476fac	asr	x3, x8, #3
0000000000476fb0	mov	x0, x19
0000000000476fb4	bl	__ZNSt3__16vectorIP11CDObjectTagNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
0000000000476fb8	ldr	x8, [sp, #0x28]
0000000000476fbc	add	x19, x8, #0x38
0000000000476fc0	str	x19, [sp, #0x28]
0000000000476fc4	add	x21, x21, #0x38
0000000000476fc8	cmp	x21, x20
0000000000476fcc	b.ne	0x476f8c
0000000000476fd0	mov	w8, #0x1
0000000000476fd4	strb	w8, [sp, #0x18]
0000000000476fd8	mov	x0, sp
0000000000476fdc	bl	__ZNSt3__128__exception_guard_exceptionsINS_29_AllocatorDestroyRangeReverseINS_9allocatorIN13CombiChemBase16AttachedDataInfoEEEPS4_EEED2B8ue170006Ev
0000000000476fe0	mov	x0, x19
0000000000476fe4	ldp	x29, x30, [sp, #0x50]
0000000000476fe8	ldp	x20, x19, [sp, #0x40]
0000000000476fec	ldp	x22, x21, [sp, #0x30]
0000000000476ff0	add	sp, sp, #0x60
0000000000476ff4	ret
0000000000476ff8	mov	x19, x0
0000000000476ffc	mov	x0, sp
0000000000477000	bl	__ZNSt3__128__exception_guard_exceptionsINS_29_AllocatorDestroyRangeReverseINS_9allocatorIN13CombiChemBase16AttachedDataInfoEEEPS4_EEED2B8ue170006Ev
0000000000477004	mov	x0, x19
0000000000477008	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CombiChemBase::AddAssociationMarkers(CDObjectSet<CDObject> const&) const`

- **符号原名**：`__ZNK13CombiChemBase21AddAssociationMarkersERK11CDObjectSetI8CDObjectE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：47 行

```asm
0000000000474078	sub	sp, sp, #0x50
000000000047407c	stp	x22, x21, [sp, #0x20]
0000000000474080	stp	x20, x19, [sp, #0x30]
0000000000474084	stp	x29, x30, [sp, #0x40]
0000000000474088	add	x29, sp, #0x40
000000000047408c	add	x19, sp, #0x8
0000000000474090	add	x8, sp, #0x8
0000000000474094	bl	__ZNK13CombiChemBase20ExtractAtomsAndBondsERK11CDObjectSetI8CDObjectE
0000000000474098	ldr	x21, [sp, #0x8]
000000000047409c	add	x19, x19, #0x8
00000000004740a0	cmp	x21, x19
00000000004740a4	b.eq	0x4740fc
00000000004740a8	adrp	x20, 606 ; 0x6d2000
00000000004740ac	ldr	x0, [x21, #0x20]
00000000004740b0	ldr	w8, [x20, #0x860]
00000000004740b4	adds	w8, w8, #0x1
00000000004740b8	csinc	w1, w8, wzr, lo
00000000004740bc	str	w1, [x20, #0x860]
00000000004740c0	bl	__ZN8CDObject20SetAssociationMarkerEj
00000000004740c4	ldr	x9, [x21, #0x8]
00000000004740c8	cbz	x9, 0x4740dc
00000000004740cc	mov	x8, x9
00000000004740d0	ldr	x9, [x9]
00000000004740d4	cbnz	x9, 0x4740cc
00000000004740d8	b	0x4740f0
00000000004740dc	ldr	x8, [x21, #0x10]
00000000004740e0	ldr	x9, [x8]
00000000004740e4	cmp	x9, x21
00000000004740e8	mov	x21, x8
00000000004740ec	b.ne	0x4740dc
00000000004740f0	mov	x21, x8
00000000004740f4	cmp	x8, x19
00000000004740f8	b.ne	0x4740ac
00000000004740fc	ldr	x1, [sp, #0x10]
0000000000474100	add	x0, sp, #0x8
0000000000474104	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000474108	ldp	x29, x30, [sp, #0x40]
000000000047410c	ldp	x20, x19, [sp, #0x30]
0000000000474110	ldp	x22, x21, [sp, #0x20]
0000000000474114	add	sp, sp, #0x50
0000000000474118	ret
000000000047411c	mov	x19, x0
0000000000474120	ldr	x1, [sp, #0x10]
0000000000474124	add	x0, sp, #0x8
0000000000474128	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000047412c	mov	x0, x19
0000000000474130	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CombiChemBase::AttachedDataInfo* std::__1::__uninitialized_allocator_move_if_noexcept[abi:ue170006]<std::__1::allocator<CombiChemBase::AttachedDataInfo>, CombiChemBase::AttachedDataInfo*, CombiChemBase::AttachedDataInfo*, CombiChemBase::AttachedDataInfo*>(std::__1::allocator<CombiChemBase::AttachedDataInfo>&, CombiChemBase::AttachedDataInfo*, CombiChemBase::AttachedDataInfo*, CombiChemBase::AttachedDataInfo*)`

- **符号原名**：`__ZNSt3__142__uninitialized_allocator_move_if_noexceptB8ue170006INS_9allocatorIN13CombiChemBase16AttachedDataInfoEEEPS3_S5_S5_EET2_RT_T0_T1_S6_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：41 行

```asm
00000000004772dc	sub	sp, sp, #0x50
00000000004772e0	stp	x20, x19, [sp, #0x30]
00000000004772e4	stp	x29, x30, [sp, #0x40]
00000000004772e8	add	x29, sp, #0x40
00000000004772ec	mov	x19, x3
00000000004772f0	stur	x3, [x29, #-0x18]
00000000004772f4	str	x3, [sp, #0x20]
00000000004772f8	add	x8, sp, #0x20
00000000004772fc	stp	x0, x8, [sp]
0000000000477300	sub	x8, x29, #0x18
0000000000477304	str	x8, [sp, #0x10]
0000000000477308	cmp	x1, x2
000000000047730c	b.eq	0x47735c
0000000000477310	ldr	q0, [x1]
0000000000477314	ldur	q1, [x1, #0x9]
0000000000477318	stur	q1, [x19, #0x9]
000000000047731c	str	q0, [x19]
0000000000477320	stp	xzr, xzr, [x19, #0x28]
0000000000477324	str	xzr, [x19, #0x20]
0000000000477328	ldr	x8, [x1, #0x20]
000000000047732c	str	x8, [x19, #0x20]
0000000000477330	ldr	x8, [x1, #0x28]
0000000000477334	str	x8, [x19, #0x28]
0000000000477338	ldr	x8, [x1, #0x30]
000000000047733c	str	x8, [x19, #0x30]
0000000000477340	stp	xzr, xzr, [x1, #0x20]
0000000000477344	str	xzr, [x1, #0x30]
0000000000477348	add	x19, x19, #0x38
000000000047734c	add	x1, x1, #0x38
0000000000477350	cmp	x1, x2
0000000000477354	b.ne	0x477310
0000000000477358	stur	x19, [x29, #-0x18]
000000000047735c	mov	w8, #0x1
0000000000477360	strb	w8, [sp, #0x18]
0000000000477364	mov	x0, sp
0000000000477368	bl	__ZNSt3__128__exception_guard_exceptionsINS_29_AllocatorDestroyRangeReverseINS_9allocatorIN13CombiChemBase16AttachedDataInfoEEEPS4_EEED2B8ue170006Ev
000000000047736c	mov	x0, x19
0000000000477370	ldp	x29, x30, [sp, #0x40]
0000000000477374	ldp	x20, x19, [sp, #0x30]
0000000000477378	add	sp, sp, #0x50
000000000047737c	ret
```

### `CombiChemBase::Match* std::__1::__uninitialized_allocator_copy_impl[abi:ue170006]<std::__1::allocator<CombiChemBase::Match>, CombiChemBase::Match*, CombiChemBase::Match*, CombiChemBase::Match*>(std::__1::allocator<CombiChemBase::Match>&, CombiChemBase::Match*, CombiChemBase::Match*, CombiChemBase::Match*)`

- **符号原名**：`__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorIN13CombiChemBase5MatchEEEPS3_S5_S5_EET2_RT_T0_T1_S6_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
000000000047d234	sub	sp, sp, #0x60
000000000047d238	stp	x22, x21, [sp, #0x30]
000000000047d23c	stp	x20, x19, [sp, #0x40]
000000000047d240	stp	x29, x30, [sp, #0x50]
000000000047d244	add	x29, sp, #0x50
000000000047d248	mov	x19, x3
000000000047d24c	stp	x3, x3, [sp, #0x20]
000000000047d250	add	x8, sp, #0x20
000000000047d254	stp	x0, x8, [sp]
000000000047d258	add	x8, sp, #0x28
000000000047d25c	str	x8, [sp, #0x10]
000000000047d260	strb	wzr, [sp, #0x18]
000000000047d264	cmp	x1, x2
000000000047d268	b.eq	0x47d298
000000000047d26c	mov	x20, x2
000000000047d270	mov	x21, x1
000000000047d274	mov	x0, x19
000000000047d278	mov	x1, x21
000000000047d27c	bl	__ZN13CombiChemBase5MatchC2ERKS0_
000000000047d280	add	x21, x21, #0x58
000000000047d284	ldr	x8, [sp, #0x28]
000000000047d288	add	x19, x8, #0x58
000000000047d28c	str	x19, [sp, #0x28]
000000000047d290	cmp	x21, x20
000000000047d294	b.ne	0x47d274
000000000047d298	mov	w8, #0x1
000000000047d29c	strb	w8, [sp, #0x18]
000000000047d2a0	mov	x0, sp
000000000047d2a4	bl	__ZNSt3__128__exception_guard_exceptionsINS_29_AllocatorDestroyRangeReverseINS_9allocatorIN13CombiChemBase5MatchEEEPS4_EEED2B8ue170006Ev
000000000047d2a8	mov	x0, x19
000000000047d2ac	ldp	x29, x30, [sp, #0x50]
000000000047d2b0	ldp	x20, x19, [sp, #0x40]
000000000047d2b4	ldp	x22, x21, [sp, #0x30]
000000000047d2b8	add	sp, sp, #0x60
000000000047d2bc	ret
000000000047d2c0	mov	x19, x0
000000000047d2c4	mov	x0, sp
000000000047d2c8	bl	__ZNSt3__128__exception_guard_exceptionsINS_29_AllocatorDestroyRangeReverseINS_9allocatorIN13CombiChemBase5MatchEEEPS4_EEED2B8ue170006Ev
000000000047d2cc	mov	x0, x19
000000000047d2d0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CombiChemBase::RecordWhetherAttachedDataIsFromGuidedStereo(CombiChemBase::AttachedDataInfo&) const`

- **符号原名**：`__ZNK13CombiChemBase43RecordWhetherAttachedDataIsFromGuidedStereoERNS_16AttachedDataInfoE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：39 行

```asm
00000000004755f4	stp	x22, x21, [sp, #-0x30]!
00000000004755f8	stp	x20, x19, [sp, #0x10]
00000000004755fc	stp	x29, x30, [sp, #0x20]
0000000000475600	add	x29, sp, #0x20
0000000000475604	ldr	x8, [x1, #0x8]
0000000000475608	ldr	x22, [x8, #0x10]
000000000047560c	add	x21, x8, #0x18
0000000000475610	cmp	x22, x21
0000000000475614	b.eq	0x475680
0000000000475618	mov	x19, x1
000000000047561c	ldr	x20, [x22, #0x20]
0000000000475620	mov	x0, x20
0000000000475624	bl	__ZNK8CDObject11GetFragmentEv
0000000000475628	cbz	x0, 0x47563c
000000000047562c	mov	x0, x20
0000000000475630	bl	__ZNK8CDObject11GetFragmentEv
0000000000475634	bl	__ZNK10CDFragment18IsFromGuidedStereoEv
0000000000475638	cbnz	w0, 0x475678
000000000047563c	ldr	x9, [x22, #0x8]
0000000000475640	cbz	x9, 0x475654
0000000000475644	mov	x8, x9
0000000000475648	ldr	x9, [x9]
000000000047564c	cbnz	x9, 0x475644
0000000000475650	b	0x475668
0000000000475654	ldr	x8, [x22, #0x10]
0000000000475658	ldr	x9, [x8]
000000000047565c	cmp	x9, x22
0000000000475660	mov	x22, x8
0000000000475664	b.ne	0x475654
0000000000475668	mov	x22, x8
000000000047566c	cmp	x8, x21
0000000000475670	b.ne	0x47561c
0000000000475674	b	0x475680
0000000000475678	mov	w8, #0x1
000000000047567c	strb	w8, [x19, #0x18]
0000000000475680	ldp	x29, x30, [sp, #0x20]
0000000000475684	ldp	x20, x19, [sp, #0x10]
0000000000475688	ldp	x22, x21, [sp], #0x30
000000000047568c	ret
```

### `CombiChemBase::MakeTemporaryDocument(DocumentMac const&) const`

- **符号原名**：`__ZNK13CombiChemBase21MakeTemporaryDocumentERK11DocumentMac`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：38 行

```asm
00000000004742b8	sub	sp, sp, #0x30
00000000004742bc	stp	x20, x19, [sp, #0x10]
00000000004742c0	stp	x29, x30, [sp, #0x20]
00000000004742c4	add	x29, sp, #0x20
00000000004742c8	mov	x20, x1
00000000004742cc	mov	x19, x8
00000000004742d0	bl	__ZN15DocumentFactory16GetSharedFactoryEv
00000000004742d4	ldr	x8, [x0]
00000000004742d8	ldr	x9, [x8, #0x10]
00000000004742dc	add	x8, sp, #0x8
00000000004742e0	mov	x1, x20
00000000004742e4	mov	x2, #0x0
00000000004742e8	blr	x9
00000000004742ec	ldr	x20, [sp, #0x8]
00000000004742f0	str	x20, [x19]
00000000004742f4	cbz	x20, 0x474318
00000000004742f8	mov	w0, #0x20
00000000004742fc	bl	0x5759bc ; symbol stub for: __Znwm
0000000000474300	adrp	x8, 547 ; 0x697000
0000000000474304	add	x8, x8, #0xa68
0000000000474308	add	x8, x8, #0x10
000000000047430c	stp	x8, xzr, [x0]
0000000000474310	stp	xzr, x20, [x0, #0x10]
0000000000474314	b	0x47431c
0000000000474318	mov	x0, #0x0
000000000047431c	str	x0, [x19, #0x8]
0000000000474320	ldp	x29, x30, [sp, #0x20]
0000000000474324	ldp	x20, x19, [sp, #0x10]
0000000000474328	add	sp, sp, #0x30
000000000047432c	ret
0000000000474330	mov	x19, x0
0000000000474334	str	xzr, [sp, #0x8]
0000000000474338	ldr	x8, [x20]
000000000047433c	ldr	x8, [x8, #0x8]
0000000000474340	mov	x0, x20
0000000000474344	blr	x8
0000000000474348	mov	x0, x19
000000000047434c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CombiChemBase::~CombiChemBase()`

- **符号原名**：`__ZN13CombiChemBaseD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：38 行

```asm
0000000000475dec	sub	sp, sp, #0x30
0000000000475df0	stp	x20, x19, [sp, #0x10]
0000000000475df4	stp	x29, x30, [sp, #0x20]
0000000000475df8	add	x29, sp, #0x20
0000000000475dfc	mov	x19, x0
0000000000475e00	adrp	x8, 564 ; 0x6a9000
0000000000475e04	add	x8, x8, #0x2b0
0000000000475e08	str	x8, [x0]
0000000000475e0c	add	x8, x0, #0x68
0000000000475e10	str	x8, [sp, #0x8]
0000000000475e14	add	x0, sp, #0x8
0000000000475e18	bl	__ZNSt3__16vectorIN13CombiChemBase16AttachedDataInfoENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
0000000000475e1c	ldr	x0, [x19, #0x50]
0000000000475e20	cbz	x0, 0x475e2c
0000000000475e24	str	x0, [x19, #0x58]
0000000000475e28	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000475e2c	add	x8, x19, #0x38
0000000000475e30	str	x8, [sp, #0x8]
0000000000475e34	add	x0, sp, #0x8
0000000000475e38	bl	__ZNSt3__16vectorINS_4pairIiNS_10shared_ptrI11DocumentMacEEEENS_9allocatorIS5_EEE16__destroy_vectorclB8ue170006Ev
0000000000475e3c	add	x8, x19, #0x20
0000000000475e40	str	x8, [sp, #0x8]
0000000000475e44	add	x0, sp, #0x8
0000000000475e48	bl	__ZNSt3__16vectorINS_4pairIiNS_10shared_ptrI11DocumentMacEEEENS_9allocatorIS5_EEE16__destroy_vectorclB8ue170006Ev
0000000000475e4c	ldr	x0, [x19, #0x18]
0000000000475e50	str	xzr, [x19, #0x18]
0000000000475e54	cbz	x0, 0x475e64
0000000000475e58	ldr	x8, [x0]
0000000000475e5c	ldr	x8, [x8, #0x8]
0000000000475e60	blr	x8
0000000000475e64	add	x0, x19, #0x10
0000000000475e68	mov	x1, #0x0
0000000000475e6c	bl	__ZNSt3__110unique_ptrI14RxnInterpreterNS_14default_deleteIS1_EEE5resetB8ue170006EPS1_
0000000000475e70	mov	x0, x19
0000000000475e74	ldp	x29, x30, [sp, #0x20]
0000000000475e78	ldp	x20, x19, [sp, #0x10]
0000000000475e7c	add	sp, sp, #0x30
0000000000475e80	ret
```

### `CombiChemBase::CombiChemBase()`

- **符号原名**：`__ZN13CombiChemBaseC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
0000000000471c88	stp	x20, x19, [sp, #-0x20]!
0000000000471c8c	stp	x29, x30, [sp, #0x10]
0000000000471c90	add	x29, sp, #0x10
0000000000471c94	mov	x19, x0
0000000000471c98	stp	xzr, xzr, [x0, #0x8]
0000000000471c9c	adrp	x8, 568 ; 0x6a9000
0000000000471ca0	add	x8, x8, #0x2b0
0000000000471ca4	str	x8, [x0]
0000000000471ca8	mov	w0, #0x10
0000000000471cac	bl	0x5759bc ; symbol stub for: __Znwm
0000000000471cb0	mov	x20, x0
0000000000471cb4	bl	0x574054 ; symbol stub for: __ZN21ccChemCombi_ReactionsC1Ev
0000000000471cb8	str	x20, [x19, #0x18]
0000000000471cbc	movi.2d	v0, #0000000000000000
0000000000471cc0	stp	q0, q0, [x19, #0x20]
0000000000471cc4	stp	q0, q0, [x19, #0x40]
0000000000471cc8	stp	q0, q0, [x19, #0x60]
0000000000471ccc	mov	x0, x19
0000000000471cd0	ldp	x29, x30, [sp, #0x10]
0000000000471cd4	ldp	x20, x19, [sp], #0x20
0000000000471cd8	ret
0000000000471cdc	mov	x8, x20
0000000000471ce0	mov	x20, x0
0000000000471ce4	mov	x0, x8
0000000000471ce8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000471cec	b	0x471cf4
0000000000471cf0	mov	x20, x0
0000000000471cf4	add	x0, x19, #0x10
0000000000471cf8	mov	x1, #0x0
0000000000471cfc	bl	__ZNSt3__110unique_ptrI14RxnInterpreterNS_14default_deleteIS1_EEE5resetB8ue170006EPS1_
0000000000471d00	mov	x0, x20
0000000000471d04	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CombiChemBase::ClearAssociationMarkersIfPresent(CDObjectSet<CDObject> const&) const`

- **符号原名**：`__ZNK13CombiChemBase32ClearAssociationMarkersIfPresentERK11CDObjectSetI8CDObjectE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：30 行

```asm
0000000000474240	stp	x20, x19, [sp, #-0x20]!
0000000000474244	stp	x29, x30, [sp, #0x10]
0000000000474248	add	x29, sp, #0x10
000000000047424c	mov	x19, x1
0000000000474250	ldr	x20, [x19], #0x8
0000000000474254	cmp	x20, x19
0000000000474258	b.eq	0x4742ac
000000000047425c	ldr	x0, [x20, #0x20]
0000000000474260	bl	__ZNK8CDObject20GetAssociationMarkerEv
0000000000474264	cbz	w0, 0x474274
0000000000474268	ldr	x0, [x20, #0x20]
000000000047426c	mov	w1, #0x0
0000000000474270	bl	__ZN8CDObject20SetAssociationMarkerEj
0000000000474274	ldr	x9, [x20, #0x8]
0000000000474278	cbz	x9, 0x47428c
000000000047427c	mov	x8, x9
0000000000474280	ldr	x9, [x9]
0000000000474284	cbnz	x9, 0x47427c
0000000000474288	b	0x4742a0
000000000047428c	ldr	x8, [x20, #0x10]
0000000000474290	ldr	x9, [x8]
0000000000474294	cmp	x9, x20
0000000000474298	mov	x20, x8
000000000047429c	b.ne	0x47428c
00000000004742a0	mov	x20, x8
00000000004742a4	cmp	x8, x19
00000000004742a8	b.ne	0x47425c
00000000004742ac	ldp	x29, x30, [sp, #0x10]
00000000004742b0	ldp	x20, x19, [sp], #0x20
00000000004742b4	ret
```

### `CombiChemBase::InitializeWithDocument(DocumentMac const&)`

- **符号原名**：`__ZN13CombiChemBase22InitializeWithDocumentERK11DocumentMac`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
00000000004720bc	stp	x22, x21, [sp, #-0x30]!
00000000004720c0	stp	x20, x19, [sp, #0x10]
00000000004720c4	stp	x29, x30, [sp, #0x20]
00000000004720c8	add	x29, sp, #0x20
00000000004720cc	mov	x19, x0
00000000004720d0	mov	x0, x1
00000000004720d4	bl	__ZNK12DocumentBase10AllObjectsEv
00000000004720d8	mov	x21, x0
00000000004720dc	str	x0, [x19, #0x8]
00000000004720e0	mov	w0, #0xa8
00000000004720e4	bl	0x5759bc ; symbol stub for: __Znwm
00000000004720e8	mov	x20, x0
00000000004720ec	mov	x1, x21
00000000004720f0	bl	__ZN14RxnInterpreterC1ERK11CdSelection
00000000004720f4	add	x0, x19, #0x10
00000000004720f8	mov	x1, x20
00000000004720fc	ldp	x29, x30, [sp, #0x20]
0000000000472100	ldp	x20, x19, [sp, #0x10]
0000000000472104	ldp	x22, x21, [sp], #0x30
0000000000472108	b	__ZNSt3__110unique_ptrI14RxnInterpreterNS_14default_deleteIS1_EEE5resetB8ue170006EPS1_
000000000047210c	mov	x19, x0
0000000000472110	mov	x0, x20
0000000000472114	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000472118	mov	x0, x19
000000000047211c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CombiChemBase::RemoveUnwantedObjects(DocumentMac&) const`

- **符号原名**：`__ZNK13CombiChemBase21RemoveUnwantedObjectsER11DocumentMac`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
0000000000474e4c	sub	sp, sp, #0x30
0000000000474e50	stp	x20, x19, [sp, #0x10]
0000000000474e54	stp	x29, x30, [sp, #0x20]
0000000000474e58	add	x29, sp, #0x20
0000000000474e5c	mov	x19, x1
0000000000474e60	mov	x0, x1
0000000000474e64	bl	__ZNK12DocumentBase10AllObjectsEv
0000000000474e68	mov	x1, x0
0000000000474e6c	bl	__ZNK13CombiChemBase25RemoveReactionAnnotationsERK11CdSelection
0000000000474e70	mov	x0, x19
0000000000474e74	bl	__ZNK12DocumentBase10AllObjectsEv
0000000000474e78	bl	__ZNK11CdSelection11GetDocumentEv
0000000000474e7c	mov	x1, x0
0000000000474e80	add	x0, sp, #0x8
0000000000474e84	bl	__ZNK16FragmentLabeller32RemoveFragmentLabelsFromDocumentER11DocumentMac
0000000000474e88	mov	x0, x19
0000000000474e8c	bl	__ZNK12DocumentBase10AllObjectsEv
0000000000474e90	mov	x1, x0
0000000000474e94	bl	__ZNK13CombiChemBase21RemoveReactionPlussesERK11CdSelection
0000000000474e98	ldp	x29, x30, [sp, #0x20]
0000000000474e9c	ldp	x20, x19, [sp, #0x10]
0000000000474ea0	add	sp, sp, #0x30
0000000000474ea4	ret
```

### `CombiChemBase::MarkAttachedData(std::__1::vector<CombiChemBase::AttachedDataInfo, std::__1::allocator<CombiChemBase::AttachedDataInfo>> const&) const`

- **符号原名**：`__ZNK13CombiChemBase16MarkAttachedDataERKNSt3__16vectorINS_16AttachedDataInfoENS0_9allocatorIS2_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
0000000000475d4c	stp	x22, x21, [sp, #-0x30]!
0000000000475d50	stp	x20, x19, [sp, #0x10]
0000000000475d54	stp	x29, x30, [sp, #0x20]
0000000000475d58	add	x29, sp, #0x20
0000000000475d5c	ldp	x20, x21, [x1]
0000000000475d60	cmp	x20, x21
0000000000475d64	b.eq	0x475d88
0000000000475d68	mov	x19, x0
0000000000475d6c	ldr	x8, [x20, #0x8]
0000000000475d70	add	x1, x8, #0x10
0000000000475d74	mov	x0, x19
0000000000475d78	bl	__ZNK13CombiChemBase21AddAssociationMarkersERK11CDObjectSetI8CDObjectE
0000000000475d7c	add	x20, x20, #0x38
0000000000475d80	cmp	x20, x21
0000000000475d84	b.ne	0x475d6c
0000000000475d88	ldp	x29, x30, [sp, #0x20]
0000000000475d8c	ldp	x20, x19, [sp, #0x10]
0000000000475d90	ldp	x22, x21, [sp], #0x30
0000000000475d94	ret
```

### `CombiChemBase::AddAttachedDataInfo(std::__1::vector<CombiChemBase::AttachedDataInfo, std::__1::allocator<CombiChemBase::AttachedDataInfo>> const&)`

- **符号原名**：`__ZN13CombiChemBase19AddAttachedDataInfoERKNSt3__16vectorINS_16AttachedDataInfoENS0_9allocatorIS2_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
0000000000475d18	add	x8, x0, #0x68
0000000000475d1c	ldr	x9, [x0, #0x70]
0000000000475d20	ldp	x2, x3, [x1]
0000000000475d24	sub	x10, x3, x2
0000000000475d28	asr	x10, x10, #3
0000000000475d2c	mov	x11, #0x6db7
0000000000475d30	movk	x11, #0xb6db, lsl #16
0000000000475d34	movk	x11, #0xdb6d, lsl #32
0000000000475d38	movk	x11, #0x6db6, lsl #48
0000000000475d3c	mul	x4, x10, x11
0000000000475d40	mov	x0, x8
0000000000475d44	mov	x1, x9
0000000000475d48	b	__ZNSt3__16vectorIN13CombiChemBase16AttachedDataInfoENS_9allocatorIS2_EEE18__insert_with_sizeB8ue170006INS_11__wrap_iterIPKS2_EESA_EENS7_IPS2_EESA_T_T0_l
```

