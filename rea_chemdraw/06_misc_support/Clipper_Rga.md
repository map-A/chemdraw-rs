# 类反汇编规范：`Clipper_Rga`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：30

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `Clipper_Rga::IncorporateRawClipIntoRTable(RawClipGroup const&, unsigned int, ccRGroupTable&, Clipper_Rga::ImplicitSubstituentInfo&)` | 148 | Complex |
| `Clipper_Rga::ImplicitSubstituentInfo::IncrementRGCountForTag(unsigned int, int)` | 30 | Medium |
| `Clipper_Rga::FindOrCreateHydrogenSuperatom(int) const` | 267 | Complex |
| `Clipper_Rga::ConstructRawClip(AbasHitMap const&, RawClipGroup&, unsigned int)` | 1541 | Complex |
| `Clipper_Rga::NotePreexistingR(int, int)` | 52 | Complex |
| `Clipper_Rga::ImplicitSubstituentInfo::SetProcessedFlag(unsigned int, int)` | 29 | Medium |
| `Clipper_Rga::FindOrCreateR(int, int, AbasHitMap const&, bool&)` | 193 | Complex |
| `Clipper_Rga::ImplicitSubstituentInfo::SetNumImplicitH(unsigned int, int, int)` | 29 | Medium |
| `Clipper_Rga::Clipper_Rga(ccRGroupTable&, ccMolecule const&, ccSearchOptions const&, unsigned int, int, ccClipperSummary*)` | 1 | Trivial/Inline |
| `Clipper_Rga::~Clipper_Rga()` | 1 | Trivial/Inline |
| `Clipper_Rga::AddCandidate(ccMoleculeOrReaction const&, unsigned int, AbasHitMap const*)` | 426 | Complex |
| `Clipper_Rga::GetSubstituent(int, unsigned int, int*, bool*) const` | 4 | Trivial/Inline |
| `Clipper_Rga::GetSubstituent(int, unsigned int, unsigned int, int*, bool*) const` | 76 | Complex |
| `Clipper_Rga::ImbueRGroupTableWithHydrogens()` | 73 | Complex |
| `Clipper_Rga::GetTagOfRow(int) const` | 89 | Complex |
| `Clipper_Rga::Clipper_Rga(ccRGroupTable&, ccMolecule const&, ccSearchOptions const&, unsigned int, int, ccClipperSummary*)` | 382 | Complex |
| `Clipper_Rga::AssignUnusedLabel()` | 62 | Complex |
| `Clipper_Rga::Pattern::~Pattern()` | 29 | Medium |
| `Clipper_Rga::ImplicitSubstituentInfo::~ImplicitSubstituentInfo()` | 14 | Medium |
| `Clipper_Rga::~Clipper_Rga()` | 71 | Complex |
| `Clipper_Rga::Finalize()` | 184 | Complex |
| `Clipper_Rga::OrderRGroups(ccMolecule&, bool)` | 303 | Complex |
| `Clipper_Rga::ImplicitSubstituentInfo::Process(std::__1::vector<RGroup, std::__1::allocator<RGroup>>&, ccRGroupTable&)` | 205 | Complex |
| `Clipper_Rga::ConstructTrialPatternAndFingerprint(AbasHitMap const&, unsigned int, Clipper_Rga::Pattern&)` | 33 | Complex |
| `Clipper_Rga::AbasHitCallback_1(AbasHitMapPerComponent const&, void*)` | 4 | Trivial/Inline |
| `Clipper_Rga::AbasHitCallback_2(AbasHitMapPerComponent const&)` | 82 | Complex |
| `Clipper_Rga::CalcPatternsSimilarity(Clipper_Rga::Pattern const&) const` | 74 | Complex |
| `Clipper_Rga::Pattern::CalcFingerprint()` | 68 | Complex |
| `Clipper_Rga::FindUsedRGroup_FromVariable_T(int)` | 31 | Medium |
| `Clipper_Rga::ImplicitSubstituentInfo::IsMissing(unsigned int, int) const` | 50 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `Clipper_Rga::ConstructRawClip(AbasHitMap const&, RawClipGroup&, unsigned int)`

- **符号原名**：`__ZN11Clipper_Rga16ConstructRawClipERK10AbasHitMapR12RawClipGroupj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1541 行

```asm
000000000054c7cc	stp	d11, d10, [sp, #-0x80]!
000000000054c7d0	stp	d9, d8, [sp, #0x10]
000000000054c7d4	stp	x28, x27, [sp, #0x20]
000000000054c7d8	stp	x26, x25, [sp, #0x30]
000000000054c7dc	stp	x24, x23, [sp, #0x40]
000000000054c7e0	stp	x22, x21, [sp, #0x50]
000000000054c7e4	stp	x20, x19, [sp, #0x60]
000000000054c7e8	stp	x29, x30, [sp, #0x70]
000000000054c7ec	add	x29, sp, #0x70
000000000054c7f0	sub	sp, sp, #0x870
000000000054c7f4	str	w3, [sp, #0x80]
000000000054c7f8	mov	x19, x2
000000000054c7fc	mov	x23, x1
000000000054c800	mov	x20, x0
000000000054c804	add	x21, x0, #0x40
000000000054c808	mov	x0, x21
000000000054c80c	bl	__ZNK10ccMolecule14GetValenceInfoEv
000000000054c810	bl	__ZNK5ccVal13HydrogenAtomsEv
000000000054c814	mov	x1, x0
000000000054c818	sub	x0, x29, #0xd8
000000000054c81c	bl	__ZN5ccSetC1ERKS_
000000000054c820	add	x0, sp, #0x690
000000000054c824	bl	__ZN10AbasHitMapC1Ev
000000000054c828	ldp	x9, x8, [x20, #0x120]
000000000054c82c	str	x20, [sp, #0xc0]
000000000054c830	sub	x8, x8, x9
000000000054c834	and	x8, x8, #0x7fffffff8
000000000054c838	cmp	x8, #0x10
000000000054c83c	str	x19, [sp, #0x88]
000000000054c840	str	x21, [sp, #0x68]
000000000054c844	b.ne	0x54c9a4
000000000054c848	ldur	w0, [x29, #-0x84]
000000000054c84c	tbz	w0, #0x1f, 0x54c85c
000000000054c850	sub	x0, x29, #0xd8
000000000054c854	bl	__ZNK5ccSet14CountTotalBitsEv
000000000054c858	stur	w0, [x29, #-0x84]
000000000054c85c	cmp	w0, #0x1
000000000054c860	b.ne	0x54c9a4
000000000054c864	mov	x0, x23
000000000054c868	bl	__ZNK10AbasHitMap18GetInvolvedAtoms_TEv
000000000054c86c	mov	x19, x0
000000000054c870	ldr	w0, [x0, #0x54]
000000000054c874	tbz	w0, #0x1f, 0x54c884
000000000054c878	mov	x0, x19
000000000054c87c	bl	__ZNK5ccSet14CountTotalBitsEv
000000000054c880	str	w0, [x19, #0x54]
000000000054c884	cmp	w0, #0x1
000000000054c888	b.ne	0x54c9a4
000000000054c88c	sub	x0, x29, #0xd8
000000000054c890	mov	w1, #-0x1
000000000054c894	bl	__ZNK5ccSet7NextMemEi
000000000054c898	mov	x19, x0
000000000054c89c	mov	x0, x21
000000000054c8a0	bl	__ZNK10ccMolecule12GetAlphaSetsEv
000000000054c8a4	add	x0, x0, #0x38
000000000054c8a8	mov	x1, x19
000000000054c8ac	bl	__ZNK10ccSetArrayixEi
000000000054c8b0	mov	w1, #-0x1
000000000054c8b4	bl	__ZNK5ccSet7NextMemEi
000000000054c8b8	mov	x22, x0
000000000054c8bc	mov	x0, x21
000000000054c8c0	bl	__ZNK10ccMolecule12GetAlphaSetsEv
000000000054c8c4	add	x0, x0, #0x70
000000000054c8c8	mov	x1, x19
000000000054c8cc	bl	__ZNK10ccSetArrayixEi
000000000054c8d0	mov	w1, #-0x1
000000000054c8d4	bl	__ZNK5ccSet7NextMemEi
000000000054c8d8	mov	x24, x0
000000000054c8dc	ldr	x8, [x23]
000000000054c8e0	ldr	w25, [x8, w22, sxtw #2]
000000000054c8e4	ldr	x20, [sp, #0xc0]
000000000054c8e8	ldr	x0, [x20, #0x158]
000000000054c8ec	mov	w1, #0x0
000000000054c8f0	bl	__ZNK20ccMoleculeOrReaction5CloneEj
000000000054c8f4	mov	x21, x0
000000000054c8f8	str	x0, [x20, #0x158]
000000000054c8fc	ldr	x8, [x0]
000000000054c900	ldr	x8, [x8, #0xc8]
000000000054c904	mov	x1, #0x0
000000000054c908	blr	x8
000000000054c90c	mov	x26, x0
000000000054c910	str	w24, [sp, #0xb8]
000000000054c914	cbz	x0, 0x54d918
000000000054c918	mov	w20, #0x0
000000000054c91c	mov	w28, #0x0
000000000054c920	tbnz	w25, #0x1f, 0x54c93c
000000000054c924	ldr	x8, [x26]
000000000054c928	ldr	x8, [x8, #0x130]
000000000054c92c	mov	x0, x26
000000000054c930	blr	x8
000000000054c934	cmp	w0, w25
000000000054c938	b.gt	0x54d920
000000000054c93c	ldr	x8, [x26]
000000000054c940	ldr	x8, [x8, #0x130]
000000000054c944	mov	x0, x26
000000000054c948	blr	x8
000000000054c94c	mov	x22, x0
000000000054c950	ldr	x8, [x26]
000000000054c954	ldr	x8, [x8, #0x130]
000000000054c958	mov	x0, x26
000000000054c95c	blr	x8
000000000054c960	mov	x24, x0
000000000054c964	ldr	x8, [x26]
000000000054c968	ldr	x8, [x8, #0x138]
000000000054c96c	mov	x0, x26
000000000054c970	blr	x8
000000000054c974	mov	x27, x0
000000000054c978	ldr	x8, [x21]
000000000054c97c	ldr	x8, [x8, #0xc8]
000000000054c980	mov	x0, x21
000000000054c984	mov	x1, x26
000000000054c988	blr	x8
000000000054c98c	mov	x26, x0
000000000054c990	sub	w25, w25, w22
000000000054c994	add	w20, w24, w20
000000000054c998	add	w28, w27, w28
000000000054c99c	cbnz	x0, 0x54c920
000000000054c9a0	b	0x54d920
000000000054c9a4	mov	x21, #0x0
000000000054c9a8	ldr	x20, [sp, #0x68]
000000000054c9ac	mov	x0, x20
000000000054c9b0	mov	w1, #0x20
000000000054c9b4	mov	w2, #0x10
000000000054c9b8	mov	w3, #0x0
000000000054c9bc	mov	x4, #0x0
000000000054c9c0	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000054c9c4	mov	x19, x0
000000000054c9c8	mov	x0, x20
000000000054c9cc	bl	__ZNK10ccMolecule12GetAlphaSetsEv
000000000054c9d0	mov	x25, x0
000000000054c9d4	mov	x0, x23
000000000054c9d8	bl	__ZNK10AbasHitMap18GetInvolvedAtoms_TEv
000000000054c9dc	mov	x1, x0
000000000054c9e0	add	x0, sp, #0x638
000000000054c9e4	bl	__ZN5ccSetC1ERKS_
000000000054c9e8	mov	x0, x23
000000000054c9ec	bl	__ZNK10AbasHitMap18GetInvolvedBonds_TEv
000000000054c9f0	mov	x1, x0
000000000054c9f4	add	x0, sp, #0x5e0
000000000054c9f8	bl	__ZN5ccSetC1ERKS_
000000000054c9fc	ldr	x8, [sp, #0xc0]
000000000054ca00	ldr	w8, [x8, #0x1b0]
000000000054ca04	cmn	w8, #0x1
000000000054ca08	str	x21, [sp, #0x48]
000000000054ca0c	b.eq	0x54cbf4
000000000054ca10	str	xzr, [sp, #0x538]
000000000054ca14	str	xzr, [sp, #0x530]
000000000054ca18	str	xzr, [sp, #0x540]
000000000054ca1c	ldp	x1, x2, [x23, #0x30]
000000000054ca20	sub	x8, x2, x1
000000000054ca24	asr	x3, x8, #2
000000000054ca28	add	x20, sp, #0x530
000000000054ca2c	add	x0, sp, #0x530
000000000054ca30	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
000000000054ca34	add	x20, x20, #0x18
000000000054ca38	add	x1, x23, #0x48
000000000054ca3c	mov	x0, x20
000000000054ca40	bl	__ZNSt3__13mapIiNS_4pairI5ccSetS2_EENS_4lessIiEENS_9allocatorINS1_IKiS3_EEEEEC2B8ue170006ERKSA_
000000000054ca44	ldr	x8, [sp, #0xc0]
000000000054ca48	ldr	x0, [x8, #0x158]
000000000054ca4c	ldr	x8, [x0]
000000000054ca50	ldr	x8, [x8, #0x130]
000000000054ca54	blr	x8
000000000054ca58	mov	x1, x0
000000000054ca5c	add	x0, sp, #0x260
000000000054ca60	bl	__ZN5ccSetC1Ei
000000000054ca64	ldr	x8, [sp, #0xc0]
000000000054ca68	ldr	x0, [x8, #0x158]
000000000054ca6c	ldr	x8, [x0]
000000000054ca70	ldr	x8, [x8, #0x138]
000000000054ca74	blr	x8
000000000054ca78	mov	x1, x0
000000000054ca7c	add	x0, sp, #0x3e0
000000000054ca80	bl	__ZN5ccSetC1Ei
000000000054ca84	ldr	x8, [sp, #0xc0]
000000000054ca88	add	x22, x8, #0x160
000000000054ca8c	mov	x0, x22
000000000054ca90	mov	w1, #-0x1
000000000054ca94	bl	__ZNK5ccSet7NextMemEi
000000000054ca98	mov	x24, x0
000000000054ca9c	add	x25, x25, #0x70
000000000054caa0	mov	w21, #0x38
000000000054caa4	cmn	w24, #0x1
000000000054caa8	b.eq	0x54cbac
000000000054caac	ldr	x8, [x19, #0x38]
000000000054cab0	smull	x9, w24, w21
000000000054cab4	ldr	w8, [x8, x9]
000000000054cab8	cmp	w8, #0x1
000000000054cabc	b.le	0x54cb40
000000000054cac0	ldr	x8, [sp, #0xc0]
000000000054cac4	ldr	x0, [x8, #0x158]
000000000054cac8	ldr	x8, [x0]
000000000054cacc	ldr	x8, [x8, #0x130]
000000000054cad0	blr	x8
000000000054cad4	mov	x1, x0
000000000054cad8	add	x0, sp, #0x118
000000000054cadc	bl	__ZN5ccSetC1Ei
000000000054cae0	ldr	x8, [sp, #0xc0]
000000000054cae4	ldr	x0, [x8, #0x158]
000000000054cae8	ldr	x8, [x0]
000000000054caec	ldr	x8, [x8, #0x138]
000000000054caf0	blr	x8
000000000054caf4	mov	x1, x0
000000000054caf8	add	x0, sp, #0x588
000000000054cafc	bl	__ZN5ccSetC1Ei
000000000054cb00	add	x2, sp, #0x118
000000000054cb04	add	x3, sp, #0x588
000000000054cb08	mov	x0, x23
000000000054cb0c	mov	x1, x24
000000000054cb10	bl	__ZNK10AbasHitMap3Map34GetGroupCorrespondingToGenericAtomEiR5ccSetS2_
000000000054cb14	add	x0, sp, #0x260
000000000054cb18	add	x1, sp, #0x118
000000000054cb1c	bl	__ZN5ccSetpLERKS_
000000000054cb20	add	x0, sp, #0x3e0
000000000054cb24	add	x1, sp, #0x588
000000000054cb28	bl	__ZN5ccSetpLERKS_
000000000054cb2c	add	x0, sp, #0x588
000000000054cb30	bl	__ZN5ccSetD1Ev
000000000054cb34	add	x0, sp, #0x118
000000000054cb38	bl	__ZN5ccSetD1Ev
000000000054cb3c	b	0x54cb98
000000000054cb40	sxtw	x8, w24
000000000054cb44	ldr	x9, [x23]
000000000054cb48	ldr	w26, [x9, x8, lsl #2]
000000000054cb4c	mov	x0, x25
000000000054cb50	mov	x1, x24
000000000054cb54	bl	__ZNK10ccSetArrayixEi
000000000054cb58	mov	w1, #-0x1
000000000054cb5c	bl	__ZNK5ccSet7NextMemEi
000000000054cb60	ldr	x8, [sp, #0x530]
000000000054cb64	ldr	w27, [x8, w0, sxtw #2]
000000000054cb68	add	x0, sp, #0x260
000000000054cb6c	mov	x1, x26
000000000054cb70	mov	w2, #0x1
000000000054cb74	bl	__ZN5ccSet6SetMemEib
000000000054cb78	add	x0, sp, #0x3e0
000000000054cb7c	mov	x1, x27
000000000054cb80	mov	w2, #0x1
000000000054cb84	bl	__ZN5ccSet6SetMemEib
000000000054cb88	ldr	x0, [sp, #0xc0]
000000000054cb8c	mov	x1, x24
000000000054cb90	mov	x2, x26
000000000054cb94	bl	__ZN11Clipper_Rga16NotePreexistingREii
000000000054cb98	mov	x0, x22
000000000054cb9c	mov	x1, x24
000000000054cba0	bl	__ZNK5ccSet7NextMemEi
000000000054cba4	mov	x24, x0
000000000054cba8	b	0x54caa4
000000000054cbac	add	x0, sp, #0x638
000000000054cbb0	add	x1, sp, #0x260
; ... (truncated 1291 instructions)
```

### `Clipper_Rga::AddCandidate(ccMoleculeOrReaction const&, unsigned int, AbasHitMap const*)`

- **符号原名**：`__ZN11Clipper_Rga12AddCandidateERK20ccMoleculeOrReactionjPK10AbasHitMap`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：426 行

```asm
000000000054e894	sub	sp, sp, #0x130
000000000054e898	stp	x28, x27, [sp, #0xd0]
000000000054e89c	stp	x26, x25, [sp, #0xe0]
000000000054e8a0	stp	x24, x23, [sp, #0xf0]
000000000054e8a4	stp	x22, x21, [sp, #0x100]
000000000054e8a8	stp	x20, x19, [sp, #0x110]
000000000054e8ac	stp	x29, x30, [sp, #0x120]
000000000054e8b0	add	x29, sp, #0x120
000000000054e8b4	stur	w2, [x29, #-0x5c]
000000000054e8b8	ldr	x8, [x0, #0x348]
000000000054e8bc	ldr	w9, [x8]
000000000054e8c0	add	w9, w9, #0x1
000000000054e8c4	str	w9, [x8]
000000000054e8c8	ldr	x9, [x0, #0x2d0]
000000000054e8cc	ldr	x10, [x0, #0x2c8]
000000000054e8d0	cmp	x9, x10
000000000054e8d4	b.eq	0x54eae4
000000000054e8d8	mov	x23, x3
000000000054e8dc	mov	x24, x1
000000000054e8e0	mov	x20, x0
000000000054e8e4	ldur	w21, [x29, #-0x5c]
000000000054e8e8	cbnz	w21, 0x54e8f8
000000000054e8ec	ldr	w8, [x8, #0x4]
000000000054e8f0	add	w21, w8, #0x1
000000000054e8f4	stur	w21, [x29, #-0x5c]
000000000054e8f8	ldr	x9, [x20, #0x3c8]
000000000054e8fc	cbz	x9, 0x54e938
000000000054e900	add	x10, x20, #0x3c8
000000000054e904	mov	x8, x10
000000000054e908	ldr	w11, [x9, #0x1c]
000000000054e90c	add	x12, x9, #0x8
000000000054e910	cmp	w11, w21
000000000054e914	csel	x11, x12, x9, lo
000000000054e918	csel	x8, x8, x9, lo
000000000054e91c	ldr	x9, [x11]
000000000054e920	cbnz	x9, 0x54e908
000000000054e924	cmp	x8, x10
000000000054e928	b.eq	0x54e938
000000000054e92c	ldr	w8, [x8, #0x1c]
000000000054e930	cmp	w21, w8
000000000054e934	b.hs	0x54eae4
000000000054e938	add	x22, x20, #0x408
000000000054e93c	ldr	x1, [x20, #0x408]
000000000054e940	ldr	x2, [x20, #0x410]
000000000054e944	mov	x0, x22
000000000054e948	bl	__ZNSt3__16vectorI9ClipClumpNS_9allocatorIS1_EEE5eraseENS_11__wrap_iterIPKS1_EES8_
000000000054e94c	mov	w8, #-0x1
000000000054e950	str	w8, [x20, #0x6e0]
000000000054e954	mov	x0, x24
000000000054e958	mov	w1, #0xe5
000000000054e95c	mov	w2, #0x0
000000000054e960	bl	__ZNK20ccMoleculeOrReaction19ContainsAtomsOfTypeEib
000000000054e964	cbz	w0, 0x54eaec
000000000054e968	mov	x0, x24
000000000054e96c	mov	w1, #0x0
000000000054e970	bl	__ZNK20ccMoleculeOrReaction5CloneEj
000000000054e974	mov	x19, x0
000000000054e978	ldr	x8, [x0]
000000000054e97c	ldr	x8, [x8, #0xc8]
000000000054e980	mov	x1, #0x0
000000000054e984	blr	x8
000000000054e988	mov	x24, x0
000000000054e98c	mov	w27, #0x1
000000000054e990	mov	w28, #0x5f
000000000054e994	cbz	x24, 0x54eaf4
000000000054e998	add	x8, sp, #0x68
000000000054e99c	mov	x0, x24
000000000054e9a0	mov	w1, #0xe5
000000000054e9a4	mov	w2, #0x0
000000000054e9a8	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
000000000054e9ac	add	x0, sp, #0x68
000000000054e9b0	mov	w1, #-0x1
000000000054e9b4	bl	__ZNK5ccSet7NextMemEi
000000000054e9b8	mov	x25, x0
000000000054e9bc	cmn	w25, #0x1
000000000054e9c0	b.eq	0x54eac0
000000000054e9c4	ldr	x8, [x24]
000000000054e9c8	ldr	x8, [x8, #0x190]
000000000054e9cc	mov	x0, x24
000000000054e9d0	mov	x1, x25
000000000054e9d4	blr	x8
000000000054e9d8	bl	__ZNK6ccAtom8GetLabelEv
000000000054e9dc	mov	x26, x0
000000000054e9e0	ldrsb	w8, [x0, #0x17]
000000000054e9e4	tbnz	w8, #0x1f, 0x54ea0c
000000000054e9e8	cbz	w8, 0x54eaac
000000000054e9ec	ldrb	w8, [x26]
000000000054e9f0	cmp	w8, #0x5f
000000000054e9f4	b.eq	0x54eaac
000000000054e9f8	ldr	q0, [x26]
000000000054e9fc	ldr	x8, [x26, #0x10]
000000000054ea00	str	x8, [sp, #0x60]
000000000054ea04	str	q0, [sp, #0x50]
000000000054ea08	b	0x54ea2c
000000000054ea0c	ldr	x2, [x26, #0x8]
000000000054ea10	cbz	x2, 0x54eaac
000000000054ea14	ldr	x1, [x26]
000000000054ea18	ldrb	w8, [x1]
000000000054ea1c	cmp	w8, #0x5f
000000000054ea20	b.eq	0x54eaac
000000000054ea24	add	x0, sp, #0x50
000000000054ea28	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000054ea2c	strb	w27, [sp, #0x2f]
000000000054ea30	strh	w28, [sp, #0x18]
000000000054ea34	ldrb	w8, [x26, #0x17]
000000000054ea38	sxtb	w9, w8
000000000054ea3c	ldp	x10, x11, [x26]
000000000054ea40	cmp	w9, #0x0
000000000054ea44	csel	x1, x10, x26, lt
000000000054ea48	csel	x2, x11, x8, lt
000000000054ea4c	add	x0, sp, #0x18
000000000054ea50	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000054ea54	ldr	q0, [x0]
000000000054ea58	ldr	x8, [x0, #0x10]
000000000054ea5c	str	x8, [sp, #0x40]
000000000054ea60	str	q0, [sp, #0x30]
000000000054ea64	stp	xzr, xzr, [x0, #0x8]
000000000054ea68	str	xzr, [x0]
000000000054ea6c	add	x1, sp, #0x50
000000000054ea70	add	x2, sp, #0x30
000000000054ea74	mov	x0, x24
000000000054ea78	bl	__Z14ccRenameRGroupR10ccMoleculeNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES7_
000000000054ea7c	ldrsb	w8, [sp, #0x47]
000000000054ea80	tbz	w8, #0x1f, 0x54ea8c
000000000054ea84	ldr	x0, [sp, #0x30]
000000000054ea88	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054ea8c	ldrsb	w8, [sp, #0x2f]
000000000054ea90	tbz	w8, #0x1f, 0x54ea9c
000000000054ea94	ldr	x0, [sp, #0x18]
000000000054ea98	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054ea9c	ldrsb	w8, [sp, #0x67]
000000000054eaa0	tbz	w8, #0x1f, 0x54eaac
000000000054eaa4	ldr	x0, [sp, #0x50]
000000000054eaa8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054eaac	add	x0, sp, #0x68
000000000054eab0	mov	x1, x25
000000000054eab4	bl	__ZNK5ccSet7NextMemEi
000000000054eab8	mov	x25, x0
000000000054eabc	b	0x54e9bc
000000000054eac0	add	x0, sp, #0x68
000000000054eac4	bl	__ZN5ccSetD1Ev
000000000054eac8	ldr	x8, [x19]
000000000054eacc	ldr	x8, [x8, #0xc8]
000000000054ead0	mov	x0, x19
000000000054ead4	mov	x1, x24
000000000054ead8	blr	x8
000000000054eadc	mov	x24, x0
000000000054eae0	b	0x54e994
000000000054eae4	mov	w20, #0x0
000000000054eae8	b	0x54ee3c
000000000054eaec	mov	x19, #0x0
000000000054eaf0	b	0x54eaf8
000000000054eaf4	mov	x24, x19
000000000054eaf8	str	x19, [sp, #0x8]
000000000054eafc	str	x24, [x20, #0x158]
000000000054eb00	cbz	x23, 0x54eb14
000000000054eb04	ldrb	w8, [x20, #0x324]
000000000054eb08	cmp	w8, #0x0
000000000054eb0c	cset	w19, ne
000000000054eb10	b	0x54eb18
000000000054eb14	mov	w19, #0x1
000000000054eb18	ldr	w1, [x20, #0x300]
000000000054eb1c	add	x0, sp, #0x68
000000000054eb20	mov	w2, #0x0
000000000054eb24	bl	__ZN9csTimeoutC2Eib
000000000054eb28	cbz	w19, 0x54eb60
000000000054eb2c	ldr	x8, [x20, #0x3b8]
000000000054eb30	cbnz	x8, 0x54eb60
000000000054eb34	mov	w0, #0x20
000000000054eb38	bl	0x889298 ; symbol stub for: __Znwm
000000000054eb3c	mov	x24, x0
000000000054eb40	add	x1, x20, #0x40
000000000054eb44	add	x3, x20, #0x304
000000000054eb48	add	x4, sp, #0x68
000000000054eb4c	mov	w2, #0x1
000000000054eb50	mov	w5, #0x1
000000000054eb54	mov	w6, #0x0
000000000054eb58	bl	__ZN4ABASC1ERK20ccMoleculeOrReactionbRK15ccSearchOptionsP14csTimeout_Basebt
000000000054eb5c	str	x24, [x20, #0x3b8]
000000000054eb60	ldrb	w8, [x20, #0x324]
000000000054eb64	cbz	w8, 0x54ebcc
000000000054eb68	ldr	x0, [x20, #0x3b8]
000000000054eb6c	ldr	x1, [x20, #0x158]
000000000054eb70	adrp	x2, 1110 ; 0x9a4000
000000000054eb74	ldr	x2, [x2, #0x1b8] ; literal pool symbol address: __ZN11Clipper_Rga17AbasHitCallback_1ERK22AbasHitMapPerComponentPv
000000000054eb78	mov	x3, x20
000000000054eb7c	mov	x4, #0x0
000000000054eb80	mov	x5, #0x0
000000000054eb84	mov	w6, #0x1
000000000054eb88	ldr	x19, [sp, #0x8]
000000000054eb8c	bl	__ZN8ABASBase9ssMatchesERK20ccMoleculeOrReactionPFbRK22AbasHitMapPerComponentPvES6_PK5ccSetSB_b
000000000054eb90	ldr	w1, [sp, #0x78]
000000000054eb94	cbz	w1, 0x54ebbc
000000000054eb98	ldr	x8, [sp, #0x68]
000000000054eb9c	ldr	x8, [x8, #0x20]
000000000054eba0	add	x0, sp, #0x68
000000000054eba4	blr	x8
000000000054eba8	cbz	w0, 0x54ebbc
000000000054ebac	ldr	x8, [x20, #0x348]
000000000054ebb0	ldr	w9, [x8, #0x1c]
000000000054ebb4	add	w9, w9, #0x1
000000000054ebb8	str	w9, [x8, #0x1c]
000000000054ebbc	ldr	w8, [x20, #0x6e0]
000000000054ebc0	cmn	w8, #0x1
000000000054ebc4	b.ne	0x54ebe8
000000000054ebc8	b	0x54ee00
000000000054ebcc	ldr	x19, [sp, #0x8]
000000000054ebd0	cbz	x23, 0x54ed84
000000000054ebd4	mov	x0, x20
000000000054ebd8	mov	x1, x23
000000000054ebdc	mov	x2, x21
000000000054ebe0	mov	x3, x22
000000000054ebe4	bl	__ZN11Clipper_Rga35ConstructTrialPatternAndFingerprintERK10AbasHitMapjRNS_7PatternE
000000000054ebe8	ldr	x2, [x20, #0x30]
000000000054ebec	mov	x0, x22
000000000054ebf0	mov	x1, x21
000000000054ebf4	mov	x3, x20
000000000054ebf8	bl	__ZN11Clipper_Rga28IncorporateRawClipIntoRTableERK12RawClipGroupjR13ccRGroupTableRNS_23ImplicitSubstituentInfoE
000000000054ebfc	ldr	x10, [x20, #0x410]
000000000054ec00	ldr	x11, [x20, #0x408]
000000000054ec04	cmp	x10, x11
000000000054ec08	b.eq	0x54ed58
000000000054ec0c	mov	x13, #0x0
000000000054ec10	mov	w25, #0x98
000000000054ec14	mov	w28, #0xc0
000000000054ec18	mov	x19, #0x100000000
000000000054ec1c	mov	w8, #0x180
000000000054ec20	madd	x12, x13, x8, x11
000000000054ec24	ldp	x9, x8, [x12, #0x108]
000000000054ec28	cmp	x8, x9
000000000054ec2c	b.eq	0x54ed38
000000000054ec30	str	x13, [sp, #0x10]
000000000054ec34	mov	x27, #0x0
000000000054ec38	add	x21, x12, #0x128
000000000054ec3c	add	x23, x12, #0x108
000000000054ec40	add	x24, x12, #0x110
000000000054ec44	ldr	x10, [x20, #0x3f8]
000000000054ec48	ldr	x22, [x20, #0x3f0]
000000000054ec4c	subs	x12, x10, x22
000000000054ec50	b.eq	0x54eca0
000000000054ec54	mov	x10, #0x0
000000000054ec58	mul	x11, x27, x25
000000000054ec5c	ldr	w11, [x9, x11]
000000000054ec60	mov	x13, #-0x5555555555555556
000000000054ec64	movk	x13, #0xaaab
000000000054ec68	movk	x13, #0x2aaa, lsl #48
000000000054ec6c	smulh	x12, x12, x13
000000000054ec70	asr	x13, x12, #5
000000000054ec74	add	x12, x13, x12, lsr #63
000000000054ec78	cmp	x12, #0x1
; ... (truncated 176 instructions)
```

### `Clipper_Rga::Clipper_Rga(ccRGroupTable&, ccMolecule const&, ccSearchOptions const&, unsigned int, int, ccClipperSummary*)`

- **符号原名**：`__ZN11Clipper_RgaC2ER13ccRGroupTableRK10ccMoleculeRK15ccSearchOptionsjiP16ccClipperSummary`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：382 行

```asm
000000000054f3ac	sub	sp, sp, #0x1c0
000000000054f3b0	stp	x28, x27, [sp, #0x160]
000000000054f3b4	stp	x26, x25, [sp, #0x170]
000000000054f3b8	stp	x24, x23, [sp, #0x180]
000000000054f3bc	stp	x22, x21, [sp, #0x190]
000000000054f3c0	stp	x20, x19, [sp, #0x1a0]
000000000054f3c4	stp	x29, x30, [sp, #0x1b0]
000000000054f3c8	add	x29, sp, #0x1b0
000000000054f3cc	mov	x22, x6
000000000054f3d0	mov	x25, x5
000000000054f3d4	mov	x23, x4
000000000054f3d8	mov	x24, x3
000000000054f3dc	mov	x26, x2
000000000054f3e0	mov	x19, x0
000000000054f3e4	mov	x8, x0
000000000054f3e8	str	xzr, [x8, #0x8]!
000000000054f3ec	str	x8, [x0]
000000000054f3f0	mov	x8, x0
000000000054f3f4	str	xzr, [x8, #0x20]!
000000000054f3f8	stp	xzr, x8, [x0, #0x10]
000000000054f3fc	stp	xzr, x1, [x0, #0x28]
000000000054f400	str	w4, [x0, #0x38]
000000000054f404	add	x20, x0, #0x40
000000000054f408	mov	x0, x20
000000000054f40c	mov	x1, x2
000000000054f410	bl	__ZN10ccMoleculeC1ERKS_
000000000054f414	str	xzr, [x19, #0x158]
000000000054f418	ldr	x8, [x26]
000000000054f41c	ldr	x8, [x8, #0x130]
000000000054f420	mov	x0, x26
000000000054f424	str	x20, [sp, #0x30]
000000000054f428	blr	x8
000000000054f42c	mov	x1, x0
000000000054f430	add	x0, x19, #0x160
000000000054f434	str	x0, [sp, #0x40]
000000000054f438	bl	__ZN5ccSetC1Ei
000000000054f43c	add	x21, x19, #0x1b8
000000000054f440	movi.2d	v0, #0000000000000000
000000000054f444	stp	q0, q0, [x21, #0x10]
000000000054f448	add	x0, x19, #0x1e8
000000000054f44c	str	q0, [x21]
000000000054f450	str	x0, [sp, #0x48]
000000000054f454	mov	x1, x26
000000000054f458	str	x21, [sp, #0x28]
000000000054f45c	bl	__ZN10ccMoleculeC1ERKS_
000000000054f460	mov	w8, #0xc8
000000000054f464	cmp	w25, #0x0
000000000054f468	csel	w8, w8, w25, eq
000000000054f46c	str	w8, [x19, #0x300]
000000000054f470	add	x0, x19, #0x304
000000000054f474	mov	x1, x24
000000000054f478	bl	__ZN15ccSearchOptionsC2ERKS_
000000000054f47c	mov	w8, #0x1
000000000054f480	bic	w8, w8, w23
000000000054f484	strb	w8, [x19, #0x324]
000000000054f488	strb	wzr, [x19, #0x325]
000000000054f48c	add	x8, x19, #0x328
000000000054f490	movi.2d	v0, #0000000000000000
000000000054f494	stp	q0, q0, [x8]
000000000054f498	cmp	x22, #0x0
000000000054f49c	csel	x8, x8, x22, eq
000000000054f4a0	str	x8, [x19, #0x348]
000000000054f4a4	adrp	x8, 1110 ; 0x9a5000
000000000054f4a8	add	x8, x8, #0xb88
000000000054f4ac	add	x8, x8, #0x10
000000000054f4b0	str	x8, [x19, #0x350]
000000000054f4b4	bl	__Z16csGetRealTime_msv
000000000054f4b8	str	w0, [x19, #0x358]
000000000054f4bc	add	x23, x19, #0x360
000000000054f4c0	mov	x0, x23
000000000054f4c4	mov	w1, #-0x1
000000000054f4c8	bl	__ZN5ccSetC1Ei
000000000054f4cc	str	xzr, [x19, #0x3b8]
000000000054f4d0	add	x24, x19, #0x3c8
000000000054f4d4	str	xzr, [x19, #0x3d0]
000000000054f4d8	str	xzr, [x19, #0x3c8]
000000000054f4dc	str	x24, [x19, #0x3c0]
000000000054f4e0	add	x25, x19, #0x3d8
000000000054f4e4	add	x8, x19, #0x3f0
000000000054f4e8	str	x8, [sp, #0x38]
000000000054f4ec	add	x27, x19, #0x408
000000000054f4f0	movi.2d	v0, #0000000000000000
000000000054f4f4	stp	q0, q0, [x25]
000000000054f4f8	str	q0, [x25, #0x20]
000000000054f4fc	mov	x0, x27
000000000054f500	ldr	x22, [sp, #0x48]
000000000054f504	stp	x24, x23, [sp, #0x18]
000000000054f508	str	x25, [sp, #0x10]
000000000054f50c	bl	__ZN12RawClipGroupC2Ev
000000000054f510	mov	w8, #-0x1
000000000054f514	str	w8, [x19, #0x6e0]
000000000054f518	add	x8, x19, #0x6f0
000000000054f51c	str	xzr, [x19, #0x6f8]
000000000054f520	str	xzr, [x19, #0x6f0]
000000000054f524	stp	x8, x27, [sp]
000000000054f528	str	x8, [x19, #0x6e8]
000000000054f52c	str	wzr, [x19, #0x700]
000000000054f530	strh	wzr, [x19, #0x704]
000000000054f534	mov	x0, x20
000000000054f538	mov	w1, #0x20
000000000054f53c	mov	w2, #0x10
000000000054f540	mov	w3, #0x0
000000000054f544	mov	x4, #0x0
000000000054f548	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000054f54c	mov	x26, x0
000000000054f550	mov	x0, x20
000000000054f554	bl	__ZNK10ccMolecule14GetValenceInfoEv
000000000054f558	ldr	x27, [x19, #0x30]
000000000054f55c	ldr	x8, [x19, #0x348]
000000000054f560	movi.2d	v0, #0000000000000000
000000000054f564	stp	q0, q0, [x8]
000000000054f568	mov	x0, x22
000000000054f56c	bl	__Z19ccSetNonGraphStereoR10ccMolecule
000000000054f570	ldr	x8, [x19, #0x2d0]
000000000054f574	ldr	x9, [x19, #0x2c8]
000000000054f578	sub	x10, x8, x9
000000000054f57c	lsr	x10, x10, #3
000000000054f580	cmp	w10, #0x1
000000000054f584	b.lt	0x54f7a0
000000000054f588	mov	x24, #0x0
000000000054f58c	mov	x28, #0x0
000000000054f590	add	x23, x19, #0x400
000000000054f594	add	x10, sp, #0x50
000000000054f598	add	x21, x10, #0x88
000000000054f59c	ldr	x25, [x9, x28, lsl #3]
000000000054f5a0	ldr	w10, [x25, #0x14]
000000000054f5a4	cmp	w10, #0xe5
000000000054f5a8	b.eq	0x54f5b4
000000000054f5ac	cmp	w10, #0xdc
000000000054f5b0	b.ne	0x54f788
000000000054f5b4	ldr	x8, [x26, #0x38]
000000000054f5b8	ldr	w8, [x8, x24]
000000000054f5bc	cmp	w8, #0x1
000000000054f5c0	b.ne	0x54f80c
000000000054f5c4	ldr	x0, [sp, #0x40]
000000000054f5c8	mov	x1, x28
000000000054f5cc	mov	w2, #0x1
000000000054f5d0	bl	__ZN5ccSet6SetMemEib
000000000054f5d4	ldr	x8, [x26, #0x38]
000000000054f5d8	add	x8, x8, x24
000000000054f5dc	ldr	x8, [x8, #0x28]
000000000054f5e0	ldr	w22, [x8]
000000000054f5e4	mov	x0, x25
000000000054f5e8	bl	__ZNK6ccAtom8GetLabelEv
000000000054f5ec	ldrb	w8, [x0, #0x17]
000000000054f5f0	sxtb	w9, w8
000000000054f5f4	ldr	x10, [x0, #0x8]
000000000054f5f8	cmp	w9, #0x0
000000000054f5fc	csel	x8, x10, x8, lt
000000000054f600	cbnz	x8, 0x54f6b4
000000000054f604	add	x8, sp, #0x50
000000000054f608	mov	x0, x19
000000000054f60c	bl	__ZN11Clipper_Rga17AssignUnusedLabelEv
000000000054f610	mov	x0, x25
000000000054f614	bl	__ZNK6ccAtom8GetLabelEv
000000000054f618	ldrsb	w8, [x0, #0x17]
000000000054f61c	tbnz	w8, #0x1f, 0x54f634
000000000054f620	ldr	q0, [x0]
000000000054f624	ldr	x8, [x0, #0x10]
000000000054f628	stur	x8, [x29, #-0x70]
000000000054f62c	stur	q0, [x29, #-0x80]
000000000054f630	b	0x54f640
000000000054f634	ldp	x1, x2, [x0]
000000000054f638	sub	x0, x29, #0x80
000000000054f63c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000054f640	ldrsb	w8, [sp, #0x67]
000000000054f644	tbnz	w8, #0x1f, 0x54f65c
000000000054f648	ldr	q0, [sp, #0x50]
000000000054f64c	stur	q0, [x29, #-0xa0]
000000000054f650	ldr	x8, [sp, #0x60]
000000000054f654	stur	x8, [x29, #-0x90]
000000000054f658	b	0x54f668
000000000054f65c	ldp	x1, x2, [sp, #0x50]
000000000054f660	sub	x0, x29, #0xa0
000000000054f664	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000054f668	sub	x1, x29, #0x80
000000000054f66c	sub	x2, x29, #0xa0
000000000054f670	mov	x0, x27
000000000054f674	bl	__ZN13ccRGroupTable12RenameRGroupENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES6_
000000000054f678	ldursb	w8, [x29, #-0x89]
000000000054f67c	tbz	w8, #0x1f, 0x54f688
000000000054f680	ldur	x0, [x29, #-0xa0]
000000000054f684	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054f688	ldursb	w8, [x29, #-0x69]
000000000054f68c	tbz	w8, #0x1f, 0x54f698
000000000054f690	ldur	x0, [x29, #-0x80]
000000000054f694	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054f698	add	x1, sp, #0x50
000000000054f69c	mov	x0, x25
000000000054f6a0	bl	__ZN6ccAtom8SetLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000054f6a4	ldrsb	w8, [sp, #0x67]
000000000054f6a8	tbz	w8, #0x1f, 0x54f6b4
000000000054f6ac	ldr	x0, [sp, #0x50]
000000000054f6b0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054f6b4	mov	x0, x25
000000000054f6b8	bl	__ZNK6ccAtom8GetLabelEv
000000000054f6bc	mov	x20, x0
000000000054f6c0	mov	x0, x27
000000000054f6c4	mov	x1, x20
000000000054f6c8	bl	__ZNK13ccRGroupTable15LabelToInternalERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000054f6cc	mov	x1, x0
000000000054f6d0	cmn	w1, #0x1
000000000054f6d4	b.eq	0x54f6e0
000000000054f6d8	mov	x0, x27
000000000054f6dc	bl	__ZN13ccRGroupTable12DeleteRGroupEi
000000000054f6e0	mov	x0, x27
000000000054f6e4	mov	x1, x20
000000000054f6e8	bl	__ZN13ccRGroupTable18FindOrCreateRGroupERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000054f6ec	mov	x20, x0
000000000054f6f0	mov	x0, x25
000000000054f6f4	bl	__ZNK6ccAtom8GetLabelEv
000000000054f6f8	mov	x3, x0
000000000054f6fc	add	x0, sp, #0x50
000000000054f700	mov	x1, x22
000000000054f704	mov	x2, x28
000000000054f708	mov	x4, x20
000000000054f70c	bl	__ZN6RGroupC2EiiRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEi
000000000054f710	ldr	x20, [x19, #0x3f8]
000000000054f714	ldr	x8, [x19, #0x400]
000000000054f718	cmp	x20, x8
000000000054f71c	ldr	x22, [sp, #0x48]
000000000054f720	b.hs	0x54f740
000000000054f724	add	x2, sp, #0x50
000000000054f728	mov	x0, x23
000000000054f72c	mov	x1, x20
000000000054f730	bl	__ZNSt3__19allocatorI6RGroupE9constructB8ue170006IS1_JS1_EEEvPT_DpOT0_
000000000054f734	add	x8, x20, #0xc0
000000000054f738	str	x8, [x19, #0x3f8]
000000000054f73c	b	0x54f74c
000000000054f740	add	x1, sp, #0x50
000000000054f744	ldr	x0, [sp, #0x38]
000000000054f748	bl	__ZNSt3__16vectorI6RGroupNS_9allocatorIS1_EEE21__push_back_slow_pathIS1_EEvOT_
000000000054f74c	ldr	x0, [sp, #0xf0]
000000000054f750	cbz	x0, 0x54f75c
000000000054f754	str	x0, [sp, #0xf8]
000000000054f758	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054f75c	stur	x21, [x29, #-0x60]
000000000054f760	sub	x0, x29, #0x60
000000000054f764	bl	__ZNSt3__16vectorI17FingerprintFamilyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000054f768	ldrsb	w8, [sp, #0xc7]
000000000054f76c	tbz	w8, #0x1f, 0x54f778
000000000054f770	ldr	x0, [sp, #0xb0]
000000000054f774	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054f778	add	x0, sp, #0x50
000000000054f77c	bl	__ZN5ccSetD1Ev
000000000054f780	ldr	x8, [x19, #0x2d0]
000000000054f784	ldr	x9, [x19, #0x2c8]
000000000054f788	add	x28, x28, #0x1
000000000054f78c	sub	x10, x8, x9
000000000054f790	lsr	x10, x10, #3
; ... (truncated 132 instructions)
```

### `Clipper_Rga::OrderRGroups(ccMolecule&, bool)`

- **符号原名**：`__ZN11Clipper_Rga12OrderRGroupsER10ccMoleculeb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：303 行

```asm
000000000054ffa0	sub	sp, sp, #0x190
000000000054ffa4	stp	x28, x27, [sp, #0x130]
000000000054ffa8	stp	x26, x25, [sp, #0x140]
000000000054ffac	stp	x24, x23, [sp, #0x150]
000000000054ffb0	stp	x22, x21, [sp, #0x160]
000000000054ffb4	stp	x20, x19, [sp, #0x170]
000000000054ffb8	stp	x29, x30, [sp, #0x180]
000000000054ffbc	add	x29, sp, #0x180
000000000054ffc0	mov	x19, x1
000000000054ffc4	ldr	x20, [x0, #0x30]
000000000054ffc8	cbz	w2, 0x54ffe8
000000000054ffcc	ldr	x8, [x19]
000000000054ffd0	ldr	x8, [x8, #0x130]
000000000054ffd4	mov	x0, x19
000000000054ffd8	blr	x8
000000000054ffdc	sub	w21, w0, #0x1
000000000054ffe0	mov	w8, #-0x1
000000000054ffe4	b	0x54fff0
000000000054ffe8	mov	w21, #0x0
000000000054ffec	mov	w8, #0x1
000000000054fff0	str	w8, [sp, #0xc]
000000000054fff4	sub	x8, x29, #0x80
000000000054fff8	stp	xzr, xzr, [x29, #-0x78]
000000000054fffc	add	x27, x8, #0x8
0000000000550000	stur	x27, [x29, #-0x80]
0000000000550004	add	x8, sp, #0xa8
0000000000550008	mov	x0, x19
000000000055000c	mov	w1, #0xe5
0000000000550010	mov	w2, #0x0
0000000000550014	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
0000000000550018	add	x0, sp, #0xa8
000000000055001c	mov	w1, #-0x1
0000000000550020	bl	__ZNK5ccSet7NextMemEi
0000000000550024	mov	x22, x0
0000000000550028	mov	w24, #0x7fffffff
000000000055002c	add	x25, sp, #0x48
0000000000550030	cmn	w22, #0x1
0000000000550034	b.eq	0x5500fc
0000000000550038	ldr	x8, [x19]
000000000055003c	ldr	x8, [x8, #0x190]
0000000000550040	mov	x0, x19
0000000000550044	mov	x1, x22
0000000000550048	blr	x8
000000000055004c	bl	__ZNK6ccAtom8GetLabelEv
0000000000550050	ldrb	w8, [x0, #0x17]
0000000000550054	sxtb	w9, w8
0000000000550058	ldr	x10, [x0, #0x8]
000000000055005c	cmp	w9, #0x0
0000000000550060	csel	x8, x10, x8, lt
0000000000550064	cmp	x8, #0x2
0000000000550068	b.lo	0x5500e8
000000000055006c	ldr	x8, [x19]
0000000000550070	ldr	x8, [x8, #0x190]
0000000000550074	mov	x0, x19
0000000000550078	mov	x1, x22
000000000055007c	blr	x8
0000000000550080	bl	__ZNK6ccAtom8GetLabelEv
0000000000550084	mov	x1, x0
0000000000550088	add	x0, sp, #0x48
000000000055008c	add	x4, sp, #0x30
0000000000550090	mov	w2, #0x1
0000000000550094	mov	x3, #-0x1
0000000000550098	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000055009c	ldrsb	w8, [sp, #0x5f]
00000000005500a0	ldr	x9, [sp, #0x48]
00000000005500a4	cmp	w8, #0x0
00000000005500a8	csel	x0, x9, x25, lt
00000000005500ac	bl	__ZN2cs10csStrToIntEPKc
00000000005500b0	mov	x23, x0
00000000005500b4	ldrsb	w8, [sp, #0x5f]
00000000005500b8	tbz	w8, #0x1f, 0x5500c4
00000000005500bc	ldr	x0, [sp, #0x48]
00000000005500c0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005500c4	mov	w8, w23
00000000005500c8	bfi	x8, x22, #32, #32
00000000005500cc	str	x8, [sp, #0x48]
00000000005500d0	sub	x0, x29, #0x80
00000000005500d4	add	x1, sp, #0x48
00000000005500d8	add	x2, sp, #0x48
00000000005500dc	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJNS_4pairIiiEEEEENSB_INS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000005500e0	cmp	w23, w24
00000000005500e4	csel	w24, w23, w24, lt
00000000005500e8	add	x0, sp, #0xa8
00000000005500ec	mov	x1, x22
00000000005500f0	bl	__ZNK5ccSet7NextMemEi
00000000005500f4	mov	x22, x0
00000000005500f8	b	0x550030
00000000005500fc	str	w24, [sp, #0xa4]
0000000000550100	tbnz	w21, #0x1f, 0x550380
0000000000550104	add	x28, sp, #0x30
0000000000550108	add	x26, sp, #0xa4
000000000055010c	adrp	x22, 1108 ; 0x9a4000
0000000000550110	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000550114	ldr	x8, [x19]
0000000000550118	ldr	x8, [x8, #0x130]
000000000055011c	mov	x0, x19
0000000000550120	blr	x8
0000000000550124	cmp	w21, w0
0000000000550128	b.ge	0x550380
000000000055012c	mov	x0, x19
0000000000550130	mov	w1, #0x20
0000000000550134	mov	w2, #0x10
0000000000550138	mov	w3, #0x0
000000000055013c	mov	x4, #0x0
0000000000550140	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
0000000000550144	add	x8, sp, #0x48
0000000000550148	mov	x1, x21
000000000055014c	bl	__ZNK5ccAdj8Alpha_AAEi
0000000000550150	add	x0, sp, #0x48
0000000000550154	mov	w1, #-0x1
0000000000550158	bl	__ZNK5ccSet7NextMemEi
000000000055015c	mov	x23, x0
0000000000550160	cmn	w23, #0x1
0000000000550164	b.eq	0x55036c
0000000000550168	ldr	x8, [x19]
000000000055016c	ldr	x8, [x8, #0x190]
0000000000550170	mov	x0, x19
0000000000550174	mov	x1, x23
0000000000550178	blr	x8
000000000055017c	mov	x24, x0
0000000000550180	ldr	w8, [x0, #0x14]
0000000000550184	cmp	w8, #0xe5
0000000000550188	b.ne	0x550358
000000000055018c	mov	x0, x24
0000000000550190	bl	__ZNK6ccAtom8GetLabelEv
0000000000550194	mov	x1, x0
0000000000550198	add	x0, sp, #0x30
000000000055019c	add	x4, sp, #0x10
00000000005501a0	mov	w2, #0x1
00000000005501a4	mov	x3, #-0x1
00000000005501a8	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000005501ac	ldrb	w9, [sp, #0x47]
00000000005501b0	sxtb	w8, w9
00000000005501b4	ldr	x10, [sp, #0x38]
00000000005501b8	cmp	w8, #0x0
00000000005501bc	csel	x9, x10, x9, lt
00000000005501c0	cbz	x9, 0x550340
00000000005501c4	ldr	x8, [sp, #0x30]
00000000005501c8	csel	x0, x8, x28, lt
00000000005501cc	bl	__ZN2cs10csStrToIntEPKc
00000000005501d0	str	w0, [sp, #0x2c]
00000000005501d4	ldr	w8, [sp, #0xa4]
00000000005501d8	ldur	x12, [x29, #-0x78]
00000000005501dc	cmp	w0, w8
00000000005501e0	ccmp	x12, #0x0, #0x4, ne
00000000005501e4	b.eq	0x55033c
00000000005501e8	mov	x13, x27
00000000005501ec	mov	x9, x12
00000000005501f0	mov	x10, x13
00000000005501f4	ldr	w11, [x12, #0x1c]
00000000005501f8	add	x12, x12, #0x8
00000000005501fc	cmp	w11, w8
0000000000550200	csel	x12, x12, x9, lt
0000000000550204	csel	x13, x13, x9, lt
0000000000550208	ldr	x12, [x12]
000000000055020c	cbnz	x12, 0x5501ec
0000000000550210	cmp	x13, x27
0000000000550214	b.eq	0x55033c
0000000000550218	cmp	w11, w8
000000000055021c	csel	x9, x10, x9, lt
0000000000550220	ldr	w9, [x9, #0x1c]
0000000000550224	cmp	w8, w9
0000000000550228	b.lt	0x55033c
000000000055022c	str	x26, [sp, #0x10]
0000000000550230	sub	x0, x29, #0x80
0000000000550234	add	x1, sp, #0xa4
0000000000550238	add	x3, sp, #0x10
000000000055023c	sub	x4, x29, #0x60
0000000000550240	mov	x2, x22
0000000000550244	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000550248	ldr	w1, [x0, #0x20]
000000000055024c	ldr	x8, [x19]
0000000000550250	ldr	x8, [x8, #0x190]
0000000000550254	mov	x0, x19
0000000000550258	blr	x8
000000000055025c	mov	x25, x0
0000000000550260	mov	x0, x24
0000000000550264	bl	__ZNK6ccAtom8GetLabelEv
0000000000550268	ldrsb	w8, [x0, #0x17]
000000000055026c	tbnz	w8, #0x1f, 0x550284
0000000000550270	ldr	q0, [x0]
0000000000550274	ldr	x8, [x0, #0x10]
0000000000550278	str	x8, [sp, #0x20]
000000000055027c	str	q0, [sp, #0x10]
0000000000550280	b	0x550290
0000000000550284	ldp	x1, x2, [x0]
0000000000550288	add	x0, sp, #0x10
000000000055028c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000550290	mov	x0, x25
0000000000550294	bl	__ZNK6ccAtom8GetLabelEv
0000000000550298	mov	x1, x0
000000000055029c	mov	x0, x24
00000000005502a0	bl	__ZN6ccAtom8SetLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000005502a4	add	x1, sp, #0x10
00000000005502a8	mov	x0, x25
00000000005502ac	bl	__ZN6ccAtom8SetLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000005502b0	ldr	w8, [sp, #0x2c]
00000000005502b4	sub	w1, w8, #0x1
00000000005502b8	ldr	w8, [sp, #0xa4]
00000000005502bc	sub	w2, w8, #0x1
00000000005502c0	mov	x0, x20
00000000005502c4	bl	__ZN13ccRGroupTable11SwapRGroupsEii
00000000005502c8	stur	x26, [x29, #-0x60]
00000000005502cc	sub	x0, x29, #0x80
00000000005502d0	add	x1, sp, #0xa4
00000000005502d4	sub	x3, x29, #0x60
00000000005502d8	sub	x4, x29, #0x68
00000000005502dc	mov	x2, x22
00000000005502e0	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000005502e4	ldr	w24, [x0, #0x20]
00000000005502e8	add	x8, sp, #0x2c
00000000005502ec	stur	x8, [x29, #-0x60]
00000000005502f0	sub	x0, x29, #0x80
00000000005502f4	add	x1, sp, #0x2c
00000000005502f8	sub	x3, x29, #0x60
00000000005502fc	sub	x4, x29, #0x68
0000000000550300	mov	x2, x22
0000000000550304	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000550308	str	w24, [x0, #0x20]
000000000055030c	stur	x26, [x29, #-0x60]
0000000000550310	sub	x0, x29, #0x80
0000000000550314	add	x1, sp, #0xa4
0000000000550318	sub	x3, x29, #0x60
000000000055031c	sub	x4, x29, #0x68
0000000000550320	mov	x2, x22
0000000000550324	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000550328	str	w23, [x0, #0x20]
000000000055032c	ldrsb	w8, [sp, #0x27]
0000000000550330	tbz	w8, #0x1f, 0x55033c
0000000000550334	ldr	x0, [sp, #0x10]
0000000000550338	bl	0x889280 ; symbol stub for: __ZdlPv
000000000055033c	ldrb	w8, [sp, #0x47]
0000000000550340	ldr	w9, [sp, #0xa4]
0000000000550344	add	w9, w9, #0x1
0000000000550348	str	w9, [sp, #0xa4]
000000000055034c	tbz	w8, #0x7, 0x550358
0000000000550350	ldr	x0, [sp, #0x30]
0000000000550354	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000550358	add	x0, sp, #0x48
000000000055035c	mov	x1, x23
0000000000550360	bl	__ZNK5ccSet7NextMemEi
0000000000550364	mov	x23, x0
0000000000550368	b	0x550160
000000000055036c	add	x0, sp, #0x48
0000000000550370	bl	__ZN5ccSetD1Ev
0000000000550374	ldr	w8, [sp, #0xc]
0000000000550378	adds	w21, w21, w8
000000000055037c	b.pl	0x550114
0000000000550380	add	x0, sp, #0xa8
0000000000550384	bl	__ZN5ccSetD1Ev
; ... (truncated 53 instructions)
```

### `Clipper_Rga::FindOrCreateHydrogenSuperatom(int) const`

- **符号原名**：`__ZNK11Clipper_Rga29FindOrCreateHydrogenSuperatomEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：267 行

```asm
000000000054b7b4	sub	sp, sp, #0x120
000000000054b7b8	stp	d9, d8, [sp, #0xb0]
000000000054b7bc	stp	x28, x27, [sp, #0xc0]
000000000054b7c0	stp	x26, x25, [sp, #0xd0]
000000000054b7c4	stp	x24, x23, [sp, #0xe0]
000000000054b7c8	stp	x22, x21, [sp, #0xf0]
000000000054b7cc	stp	x20, x19, [sp, #0x100]
000000000054b7d0	stp	x29, x30, [sp, #0x110]
000000000054b7d4	add	x29, sp, #0x110
000000000054b7d8	mov	x21, x1
000000000054b7dc	mov	x23, x0
000000000054b7e0	ldr	x9, [x0, #0x3f8]
000000000054b7e4	ldr	x8, [x0, #0x3f0]
000000000054b7e8	subs	x10, x9, x8
000000000054b7ec	b.eq	0x54b838
000000000054b7f0	mov	x9, #0x0
000000000054b7f4	mov	x11, #-0x5555555555555556
000000000054b7f8	movk	x11, #0xaaab
000000000054b7fc	movk	x11, #0x2aaa, lsl #48
000000000054b800	smulh	x10, x10, x11
000000000054b804	asr	x11, x10, #5
000000000054b808	add	x10, x11, x10, lsr #63
000000000054b80c	cmp	x10, #0x1
000000000054b810	csinc	x10, x10, xzr, hi
000000000054b814	add	x11, x8, #0x78
000000000054b818	mov	x12, #0x100000000
000000000054b81c	ldr	w13, [x11]
000000000054b820	cmp	w13, w21
000000000054b824	b.eq	0x54b840
000000000054b828	add	x9, x9, x12
000000000054b82c	add	x11, x11, #0xc0
000000000054b830	subs	x10, x10, #0x1
000000000054b834	b.ne	0x54b81c
000000000054b838	mov	x9, #0x0
000000000054b83c	b	0x54b844
000000000054b840	asr	x9, x9, #32
000000000054b844	ldr	x22, [x23, #0x30]
000000000054b848	mov	w10, #0xc0
000000000054b84c	smaddl	x20, w9, w10, x8
000000000054b850	ldr	w0, [x20, #0x54]
000000000054b854	tbz	w0, #0x1f, 0x54b864
000000000054b858	mov	x0, x20
000000000054b85c	bl	__ZNK5ccSet14CountTotalBitsEv
000000000054b860	str	w0, [x20, #0x54]
000000000054b864	sxtw	x26, w21
000000000054b868	cmp	w0, #0x2
000000000054b86c	b.lt	0x54b9d8
000000000054b870	ldp	x27, x8, [x23, #0x1d0]
000000000054b874	sub	x8, x8, x27
000000000054b878	asr	x8, x8, #3
000000000054b87c	mov	x9, #0xfafb
000000000054b880	movk	x9, #0xfafa, lsl #16
000000000054b884	movk	x9, #0xfafa, lsl #32
000000000054b888	movk	x9, #0xfafa, lsl #48
000000000054b88c	mul	x8, x8, x9
000000000054b890	cmp	x8, x26
000000000054b894	b.hi	0x54b8b0
000000000054b898	add	x19, x23, #0x1d0
000000000054b89c	add	w8, w21, #0x1
000000000054b8a0	sxtw	x1, w8
000000000054b8a4	mov	x0, x19
000000000054b8a8	bl	__ZNSt3__16vectorI11ccSuperatomNS_9allocatorIS1_EEE6resizeEm
000000000054b8ac	ldr	x27, [x19]
000000000054b8b0	mov	w8, #0x198
000000000054b8b4	smaddl	x19, w26, w8, x27
000000000054b8b8	mov	x24, x19
000000000054b8bc	ldr	x8, [x24, #0x60]!
000000000054b8c0	ldr	x8, [x8, #0x128]
000000000054b8c4	mov	x0, x24
000000000054b8c8	blr	x8
000000000054b8cc	cbz	w0, 0x54bb84
000000000054b8d0	mov	x8, #0x4069000000000000
000000000054b8d4	fmov	d0, x8
000000000054b8d8	mov	x8, #0x4059000000000000
000000000054b8dc	fmov	d1, x8
000000000054b8e0	movi	d2, #0000000000000000
000000000054b8e4	mov	w0, #0xf3
000000000054b8e8	bl	__ZN10ccMolecule8MakeAtomEiddd
000000000054b8ec	mov	x1, x0
000000000054b8f0	mov	x0, x24
000000000054b8f4	bl	__ZN10ccMolecule9AddAnAtomEP6ccAtom
000000000054b8f8	ldr	x8, [x24]
000000000054b8fc	ldr	x8, [x8, #0x190]
000000000054b900	mov	x0, x24
000000000054b904	mov	w1, #0x0
000000000054b908	blr	x8
000000000054b90c	mov	x25, x0
000000000054b910	mov	x0, x22
000000000054b914	mov	x1, x21
000000000054b918	bl	__ZNK13ccRGroupTable15InternalToLabelEi
000000000054b91c	mov	x1, x0
000000000054b920	mov	x0, x25
000000000054b924	bl	__ZN6ccAtom8SetLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000054b928	add	x8, sp, #0x58
000000000054b92c	mov	w0, #0x0
000000000054b930	bl	__Z9ccMakeSeti
000000000054b934	ldr	x8, [x24]
000000000054b938	ldr	x8, [x8, #0xd8]
000000000054b93c	adrp	x2, 1194 ; 0x9f5000
000000000054b940	add	x2, x2, #0xca0
000000000054b944	add	x1, sp, #0x58
000000000054b948	mov	x0, x24
000000000054b94c	mov	w3, #0x2
000000000054b950	mov	w4, #0x1
000000000054b954	blr	x8
000000000054b958	add	x0, sp, #0x58
000000000054b95c	bl	__ZN5ccSetD1Ev
000000000054b960	ldr	w21, [x20, #0x58]
000000000054b964	mov	w8, #0x198
000000000054b968	smaddl	x8, w26, w8, x27
000000000054b96c	str	w21, [x8, #0x178]
000000000054b970	add	x0, x23, #0x40
000000000054b974	bl	__ZNK10ccMolecule12GetAlphaSetsEv
000000000054b978	add	x0, x0, #0x38
000000000054b97c	mov	x1, x21
000000000054b980	bl	__ZNK10ccSetArrayixEi
000000000054b984	add	x8, sp, #0x58
000000000054b988	mov	x1, x20
000000000054b98c	bl	__ZNK5ccSetanERKS_
000000000054b990	add	x0, sp, #0x58
000000000054b994	mov	w1, #-0x1
000000000054b998	bl	__ZNK5ccSet7NextMemEi
000000000054b99c	mov	x20, x0
000000000054b9a0	movi	d8, #0xffffffff00000000
000000000054b9a4	cmn	w20, #0x1
000000000054b9a8	b.eq	0x54bb7c
000000000054b9ac	str	w20, [sp]
000000000054b9b0	stur	d8, [sp, #0x4]
000000000054b9b4	mov	x1, sp
000000000054b9b8	mov	x0, x19
000000000054b9bc	mov	x2, #0x0
000000000054b9c0	bl	__ZN11ccSuperatom7AddLinkERKNS_4LinkEPK10ccMolecule
000000000054b9c4	add	x0, sp, #0x58
000000000054b9c8	mov	x1, x20
000000000054b9cc	bl	__ZNK5ccSet7NextMemEi
000000000054b9d0	mov	x20, x0
000000000054b9d4	b	0x54b9a4
000000000054b9d8	ldp	x25, x8, [x23, #0x1b8]
000000000054b9dc	sub	x8, x8, x25
000000000054b9e0	asr	x8, x8, #3
000000000054b9e4	mov	x9, #0xfafb
000000000054b9e8	movk	x9, #0xfafa, lsl #16
000000000054b9ec	movk	x9, #0xfafa, lsl #32
000000000054b9f0	movk	x9, #0xfafa, lsl #48
000000000054b9f4	mul	x8, x8, x9
000000000054b9f8	cmp	x8, x26
000000000054b9fc	b.hi	0x54ba18
000000000054ba00	add	x19, x23, #0x1b8
000000000054ba04	add	w8, w21, #0x1
000000000054ba08	sxtw	x1, w8
000000000054ba0c	mov	x0, x19
000000000054ba10	bl	__ZNSt3__16vectorI11ccSuperatomNS_9allocatorIS1_EEE6resizeEm
000000000054ba14	ldr	x25, [x19]
000000000054ba18	mov	w8, #0x198
000000000054ba1c	smaddl	x19, w26, w8, x25
000000000054ba20	mov	x23, x19
000000000054ba24	ldr	x8, [x23, #0x60]!
000000000054ba28	ldr	x8, [x8, #0x128]
000000000054ba2c	mov	x0, x23
000000000054ba30	blr	x8
000000000054ba34	cbz	w0, 0x54bb84
000000000054ba38	mov	x8, #0x4059000000000000
000000000054ba3c	fmov	d8, x8
000000000054ba40	movi	d2, #0000000000000000
000000000054ba44	mov	w0, #0x1
000000000054ba48	fmov	d0, d8
000000000054ba4c	fmov	d1, d8
000000000054ba50	bl	__ZN10ccMolecule8MakeAtomEiddd
000000000054ba54	mov	x1, x0
000000000054ba58	mov	x0, x23
000000000054ba5c	bl	__ZN10ccMolecule9AddAnAtomEP6ccAtom
000000000054ba60	mov	x8, #0x4069000000000000
000000000054ba64	fmov	d0, x8
000000000054ba68	movi	d2, #0000000000000000
000000000054ba6c	mov	w0, #0xf3
000000000054ba70	fmov	d1, d8
000000000054ba74	bl	__ZN10ccMolecule8MakeAtomEiddd
000000000054ba78	mov	x1, x0
000000000054ba7c	mov	x0, x23
000000000054ba80	bl	__ZN10ccMolecule9AddAnAtomEP6ccAtom
000000000054ba84	mov	w0, #0x0
000000000054ba88	mov	w1, #0x1
000000000054ba8c	mov	w2, #0x1
000000000054ba90	bl	__ZN10ccMolecule8MakeBondEiii
000000000054ba94	mov	x1, x0
000000000054ba98	mov	x0, x23
000000000054ba9c	bl	__ZN10ccMolecule8AddABondEP6ccBond
000000000054baa0	ldr	x8, [x23]
000000000054baa4	ldr	x8, [x8, #0x1a0]
000000000054baa8	mov	x0, x23
000000000054baac	mov	w1, #0x0
000000000054bab0	blr	x8
000000000054bab4	mov	w1, #0x8
000000000054bab8	mov	w2, #-0x1
000000000054babc	bl	__ZN6ccBond10SetGStereoE13ccGStereoCodei
000000000054bac0	ldr	x8, [x23]
000000000054bac4	ldr	x8, [x8, #0x190]
000000000054bac8	mov	x0, x23
000000000054bacc	mov	w1, #0x1
000000000054bad0	blr	x8
000000000054bad4	mov	x24, x0
000000000054bad8	mov	x0, x22
000000000054badc	mov	x1, x21
000000000054bae0	bl	__ZNK13ccRGroupTable15InternalToLabelEi
000000000054bae4	mov	x1, x0
000000000054bae8	mov	x0, x24
000000000054baec	bl	__ZN6ccAtom8SetLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000054baf0	add	x8, sp, #0x58
000000000054baf4	mov	w0, #0x0
000000000054baf8	mov	w1, #0x1
000000000054bafc	bl	__Z9ccMakeSetii
000000000054bb00	mov	x8, sp
000000000054bb04	mov	w0, #0x0
000000000054bb08	bl	__Z9ccMakeSeti
000000000054bb0c	ldr	x8, [x23]
000000000054bb10	ldr	x8, [x8, #0xd8]
000000000054bb14	add	x1, sp, #0x58
000000000054bb18	mov	x2, sp
000000000054bb1c	mov	x0, x23
000000000054bb20	mov	w3, #0x2
000000000054bb24	mov	w4, #0x1
000000000054bb28	blr	x8
000000000054bb2c	mov	x0, sp
000000000054bb30	bl	__ZN5ccSetD1Ev
000000000054bb34	add	x0, sp, #0x58
000000000054bb38	bl	__ZN5ccSetD1Ev
000000000054bb3c	ldr	w21, [x20, #0x58]
000000000054bb40	mov	x0, x20
000000000054bb44	mov	w1, #-0x1
000000000054bb48	bl	__ZNK5ccSet7NextMemEi
000000000054bb4c	mov	w8, #0x198
000000000054bb50	smaddl	x8, w26, w8, x25
000000000054bb54	str	w21, [x8, #0x178]
000000000054bb58	str	w0, [sp, #0x58]
000000000054bb5c	adrp	x8, 1040 ; 0x95b000
000000000054bb60	ldr	d0, [x8, #0xc60]
000000000054bb64	stur	d0, [sp, #0x5c]
000000000054bb68	add	x1, sp, #0x58
000000000054bb6c	mov	x0, x19
000000000054bb70	mov	x2, #0x0
000000000054bb74	bl	__ZN11ccSuperatom7AddLinkERKNS_4LinkEPK10ccMolecule
000000000054bb78	b	0x54bb84
000000000054bb7c	add	x0, sp, #0x58
000000000054bb80	bl	__ZN5ccSetD1Ev
000000000054bb84	mov	x0, x19
000000000054bb88	ldp	x29, x30, [sp, #0x110]
000000000054bb8c	ldp	x20, x19, [sp, #0x100]
000000000054bb90	ldp	x22, x21, [sp, #0xf0]
000000000054bb94	ldp	x24, x23, [sp, #0xe0]
000000000054bb98	ldp	x26, x25, [sp, #0xd0]
; ... (truncated 17 instructions)
```

### `Clipper_Rga::ImplicitSubstituentInfo::Process(std::__1::vector<RGroup, std::__1::allocator<RGroup>>&, ccRGroupTable&)`

- **符号原名**：`__ZN11Clipper_Rga23ImplicitSubstituentInfo7ProcessERNSt3__16vectorI6RGroupNS1_9allocatorIS3_EEEER13ccRGroupTable`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：205 行

```asm
000000000055045c	sub	sp, sp, #0xa0
0000000000550460	stp	x28, x27, [sp, #0x40]
0000000000550464	stp	x26, x25, [sp, #0x50]
0000000000550468	stp	x24, x23, [sp, #0x60]
000000000055046c	stp	x22, x21, [sp, #0x70]
0000000000550470	stp	x20, x19, [sp, #0x80]
0000000000550474	stp	x29, x30, [sp, #0x90]
0000000000550478	add	x29, sp, #0x90
000000000055047c	mov	x19, x2
0000000000550480	mov	x20, x1
0000000000550484	str	x0, [sp, #0x8]
0000000000550488	add	x8, sp, #0x18
000000000055048c	add	x8, x8, #0x8
0000000000550490	stp	xzr, xzr, [sp, #0x20]
0000000000550494	str	x8, [sp, #0x18]
0000000000550498	ldp	x8, x9, [x1]
000000000055049c	cmp	x9, x8
00000000005504a0	b.eq	0x550504
00000000005504a4	mov	x21, #0x0
00000000005504a8	mov	w23, #0x80
00000000005504ac	adrp	x22, 1108 ; 0x9a4000
00000000005504b0	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000005504b4	mov	x24, #-0x5555555555555556
00000000005504b8	movk	x24, #0xaaab
00000000005504bc	add	x1, x8, x23
00000000005504c0	str	x1, [sp, #0x38]
00000000005504c4	add	x0, sp, #0x18
00000000005504c8	add	x3, sp, #0x38
00000000005504cc	add	x4, sp, #0x30
00000000005504d0	mov	x2, x22
00000000005504d4	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000005504d8	ldr	w8, [x0, #0x20]
00000000005504dc	add	w8, w8, #0x1
00000000005504e0	str	w8, [x0, #0x20]
00000000005504e4	add	x21, x21, #0x1
00000000005504e8	ldp	x8, x9, [x20]
00000000005504ec	sub	x9, x9, x8
00000000005504f0	asr	x9, x9, #6
00000000005504f4	mul	x9, x9, x24
00000000005504f8	add	x23, x23, #0xc0
00000000005504fc	cmp	x9, x21
0000000000550500	b.hi	0x5504bc
0000000000550504	ldr	x8, [sp, #0x8]
0000000000550508	ldr	x28, [x8, #0x18]
000000000055050c	add	x8, x8, #0x20
0000000000550510	str	x8, [sp, #0x10]
0000000000550514	cmp	x28, x8
0000000000550518	b.eq	0x550730
000000000055051c	ldr	x21, [x28, #0x28]
0000000000550520	add	x27, x28, #0x30
0000000000550524	cmp	x21, x27
0000000000550528	b.eq	0x5506f4
000000000055052c	add	x23, x28, #0x20
0000000000550530	ldrb	w8, [x21, #0x28]
0000000000550534	cbz	w8, 0x55057c
0000000000550538	ldr	w22, [x21, #0x24]
000000000055053c	cmp	w22, #0x1
0000000000550540	b.lt	0x55057c
0000000000550544	add	x24, x21, #0x1c
0000000000550548	str	x24, [sp, #0x38]
000000000055054c	add	x0, sp, #0x18
0000000000550550	add	x3, sp, #0x38
0000000000550554	add	x4, sp, #0x30
0000000000550558	mov	x1, x24
000000000055055c	adrp	x2, 1108 ; 0x9a4000
0000000000550560	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000550564	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000550568	ldr	w8, [x0, #0x20]
000000000055056c	cmp	w22, w8
0000000000550570	b.ge	0x55057c
0000000000550574	ldr	w8, [x21, #0x20]
0000000000550578	cbz	w8, 0x5505b8
000000000055057c	ldr	x9, [x21, #0x8]
0000000000550580	cbz	x9, 0x550594
0000000000550584	mov	x8, x9
0000000000550588	ldr	x9, [x9]
000000000055058c	cbnz	x9, 0x550584
0000000000550590	b	0x5505a8
0000000000550594	ldr	x8, [x21, #0x10]
0000000000550598	ldr	x9, [x8]
000000000055059c	cmp	x9, x21
00000000005505a0	mov	x21, x8
00000000005505a4	b.ne	0x550594
00000000005505a8	mov	x21, x8
00000000005505ac	cmp	x8, x27
00000000005505b0	b.ne	0x550530
00000000005505b4	b	0x5506f4
00000000005505b8	ldp	x9, x8, [x19]
00000000005505bc	cmp	x8, x9
00000000005505c0	b.eq	0x55057c
00000000005505c4	mov	x22, #0x0
00000000005505c8	mov	x25, #0x0
00000000005505cc	mov	w26, #0x80
00000000005505d0	ldr	x10, [x20]
00000000005505d4	ldr	w10, [x10, x26]
00000000005505d8	ldr	w11, [x24]
00000000005505dc	cmp	w10, w11
00000000005505e0	b.ne	0x5505f8
00000000005505e4	add	x0, x9, x22
00000000005505e8	ldr	w1, [x23]
00000000005505ec	bl	__ZN8ccRGroup11ContainsTagEj
00000000005505f0	cbz	w0, 0x550624
00000000005505f4	ldp	x9, x8, [x19]
00000000005505f8	add	x25, x25, #0x1
00000000005505fc	sub	x10, x8, x9
0000000000550600	asr	x10, x10, #4
0000000000550604	mov	x11, #-0x3333333333333334
0000000000550608	movk	x11, #0xcccd
000000000055060c	mul	x10, x10, x11
0000000000550610	add	x26, x26, #0xc0
0000000000550614	add	x22, x22, #0x50
0000000000550618	cmp	x10, x25
000000000055061c	b.hi	0x5505d0
0000000000550620	b	0x55057c
0000000000550624	str	x23, [sp, #0x38]
0000000000550628	add	x3, sp, #0x38
000000000055062c	add	x4, sp, #0x30
0000000000550630	ldr	x0, [sp, #0x8]
0000000000550634	mov	x1, x23
0000000000550638	adrp	x2, 1108 ; 0x9a4000
000000000055063c	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000550640	bl	__ZNSt3__16__treeINS_12__value_typeIjNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIjS6_NS_4lessIjEELb1EEENS3_IS6_EEE25__emplace_unique_key_argsIjJRKNS_21piecewise_construct_tENS_5tupleIJRKjEEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
0000000000550644	mov	x24, x0
0000000000550648	ldr	x10, [x0, #0x30]
000000000055064c	mov	x8, x0
0000000000550650	ldr	x9, [x8, #0x38]!
0000000000550654	cmp	x10, x9
0000000000550658	b.eq	0x550668
000000000055065c	str	w25, [x10], #0x4
0000000000550660	str	x10, [x24, #0x30]
0000000000550664	b	0x55057c
0000000000550668	add	x9, x24, #0x28
000000000055066c	ldr	x0, [x9]
0000000000550670	sub	x11, x10, x0
0000000000550674	asr	x22, x11, #2
0000000000550678	add	x12, x22, #0x1
000000000055067c	lsr	x13, x12, #62
0000000000550680	cbnz	x13, 0x55075c
0000000000550684	asr	x9, x11, #1
0000000000550688	cmp	x9, x12
000000000055068c	csel	x9, x9, x12, hi
0000000000550690	mov	x12, #0x7ffffffffffffffc
0000000000550694	cmp	x11, x12
0000000000550698	mov	x11, #0x3fffffffffffffff
000000000055069c	csel	x1, x9, x11, lo
00000000005506a0	cbz	x1, 0x5506b8
00000000005506a4	mov	x0, x8
00000000005506a8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000005506ac	mov	x8, x0
00000000005506b0	ldp	x0, x10, [x24, #0x28]
00000000005506b4	b	0x5506bc
00000000005506b8	mov	x8, #0x0
00000000005506bc	add	x9, x8, x22, lsl #2
00000000005506c0	mov	x11, x9
00000000005506c4	str	w25, [x11], #0x4
00000000005506c8	cmp	x10, x0
00000000005506cc	b.eq	0x5506dc
00000000005506d0	ldr	w12, [x10, #-0x4]!
00000000005506d4	str	w12, [x9, #-0x4]!
00000000005506d8	b	0x5506c8
00000000005506dc	add	x8, x8, x1, lsl #2
00000000005506e0	stp	x9, x11, [x24, #0x28]
00000000005506e4	str	x8, [x24, #0x38]
00000000005506e8	cbz	x0, 0x55057c
00000000005506ec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005506f0	b	0x55057c
00000000005506f4	ldr	x9, [x28, #0x8]
00000000005506f8	cbz	x9, 0x55070c
00000000005506fc	mov	x8, x9
0000000000550700	ldr	x9, [x9]
0000000000550704	cbnz	x9, 0x5506fc
0000000000550708	b	0x550720
000000000055070c	ldr	x8, [x28, #0x10]
0000000000550710	ldr	x9, [x8]
0000000000550714	cmp	x9, x28
0000000000550718	mov	x28, x8
000000000055071c	b.ne	0x55070c
0000000000550720	mov	x28, x8
0000000000550724	ldr	x9, [sp, #0x10]
0000000000550728	cmp	x8, x9
000000000055072c	b.ne	0x55051c
0000000000550730	ldr	x1, [sp, #0x20]
0000000000550734	add	x0, sp, #0x18
0000000000550738	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000055073c	ldp	x29, x30, [sp, #0x90]
0000000000550740	ldp	x20, x19, [sp, #0x80]
0000000000550744	ldp	x22, x21, [sp, #0x70]
0000000000550748	ldp	x24, x23, [sp, #0x60]
000000000055074c	ldp	x26, x25, [sp, #0x50]
0000000000550750	ldp	x28, x27, [sp, #0x40]
0000000000550754	add	sp, sp, #0xa0
0000000000550758	ret
000000000055075c	mov	x0, x9
0000000000550760	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
0000000000550764	brk	#0x1
0000000000550768	b	0x550778
000000000055076c	b	0x550778
0000000000550770	b	0x550778
0000000000550774	b	0x550778
0000000000550778	mov	x19, x0
000000000055077c	ldr	x1, [sp, #0x20]
0000000000550780	add	x0, sp, #0x18
0000000000550784	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000550788	mov	x0, x19
000000000055078c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Clipper_Rga::FindOrCreateR(int, int, AbasHitMap const&, bool&)`

- **符号原名**：`__ZN11Clipper_Rga13FindOrCreateREiiRK10AbasHitMapRb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：193 行

```asm
000000000054e1e0	sub	sp, sp, #0x140
000000000054e1e4	stp	x26, x25, [sp, #0xf0]
000000000054e1e8	stp	x24, x23, [sp, #0x100]
000000000054e1ec	stp	x22, x21, [sp, #0x110]
000000000054e1f0	stp	x20, x19, [sp, #0x120]
000000000054e1f4	stp	x29, x30, [sp, #0x130]
000000000054e1f8	add	x29, sp, #0x130
000000000054e1fc	mov	x23, x4
000000000054e200	mov	x19, x2
000000000054e204	mov	x21, x1
000000000054e208	mov	x20, x0
000000000054e20c	mov	x1, x2
000000000054e210	bl	__ZN11Clipper_Rga29FindUsedRGroup_FromVariable_TEi
000000000054e214	mov	x22, x0
000000000054e218	cbz	x0, 0x54e23c
000000000054e21c	mov	x0, x22
000000000054e220	ldp	x29, x30, [sp, #0x130]
000000000054e224	ldp	x20, x19, [sp, #0x120]
000000000054e228	ldp	x22, x21, [sp, #0x110]
000000000054e22c	ldp	x24, x23, [sp, #0x100]
000000000054e230	ldp	x26, x25, [sp, #0xf0]
000000000054e234	add	sp, sp, #0x140
000000000054e238	ret
000000000054e23c	stur	wzr, [x29, #-0x54]
000000000054e240	ldr	x22, [x20, #0x3f0]
000000000054e244	ldr	x8, [x20, #0x3f8]
000000000054e248	cmp	x22, x8
000000000054e24c	b.eq	0x54e2b4
000000000054e250	mov	w9, #0x0
000000000054e254	add	x10, x20, #0x6f0
000000000054e258	ldr	w11, [x22, #0x80]
000000000054e25c	cmp	w11, w21
000000000054e260	b.ne	0x54e2a0
000000000054e264	ldr	x12, [x10]
000000000054e268	mov	x11, x10
000000000054e26c	cbz	x12, 0x54e2d0
000000000054e270	ldr	w13, [x12, #0x1c]
000000000054e274	add	x14, x12, #0x8
000000000054e278	cmp	w13, w9
000000000054e27c	csel	x13, x14, x12, lt
000000000054e280	csel	x11, x11, x12, lt
000000000054e284	ldr	x12, [x13]
000000000054e288	cbnz	x12, 0x54e270
000000000054e28c	cmp	x11, x10
000000000054e290	b.eq	0x54e2d0
000000000054e294	ldr	w11, [x11, #0x1c]
000000000054e298	cmp	w9, w11
000000000054e29c	b.lt	0x54e2d0
000000000054e2a0	add	x22, x22, #0xc0
000000000054e2a4	add	w9, w9, #0x1
000000000054e2a8	cmp	x22, x8
000000000054e2ac	b.ne	0x54e258
000000000054e2b0	stur	w9, [x29, #-0x54]
000000000054e2b4	ldrb	w8, [x20, #0x705]
000000000054e2b8	cbz	w8, 0x54e300
000000000054e2bc	ldrb	w8, [x20, #0x704]
000000000054e2c0	strb	w8, [x23]
000000000054e2c4	cbz	w8, 0x54e304
000000000054e2c8	mov	x22, #0x0
000000000054e2cc	b	0x54e21c
000000000054e2d0	stur	w9, [x29, #-0x54]
000000000054e2d4	add	x0, x20, #0x6e8
000000000054e2d8	sub	x8, x29, #0x54
000000000054e2dc	str	x8, [sp]
000000000054e2e0	adrp	x2, 1110 ; 0x9a4000
000000000054e2e4	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000054e2e8	sub	x1, x29, #0x54
000000000054e2ec	mov	x3, sp
000000000054e2f0	sub	x4, x29, #0x70
000000000054e2f4	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000054e2f8	str	w19, [x0, #0x20]
000000000054e2fc	b	0x54e21c
000000000054e300	strb	wzr, [x23]
000000000054e304	ldr	x22, [x20, #0x30]
000000000054e308	sub	x8, x29, #0x70
000000000054e30c	mov	x0, x20
000000000054e310	bl	__ZN11Clipper_Rga17AssignUnusedLabelEv
000000000054e314	sub	x1, x29, #0x70
000000000054e318	mov	x0, x22
000000000054e31c	bl	__ZN13ccRGroupTable18FindOrCreateRGroupERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000054e320	mov	x22, x0
000000000054e324	movi	d0, #0000000000000000
000000000054e328	movi	d1, #0000000000000000
000000000054e32c	movi	d2, #0000000000000000
000000000054e330	mov	w0, #0xe5
000000000054e334	bl	__ZN10ccMolecule8MakeAtomEiddd
000000000054e338	mov	x1, x0
000000000054e33c	add	x24, x20, #0x1e8
000000000054e340	mov	x0, x24
000000000054e344	bl	__ZN10ccMolecule9AddAnAtomEP6ccAtom
000000000054e348	mov	x23, x0
000000000054e34c	mov	x0, x21
000000000054e350	mov	x1, x23
000000000054e354	mov	w2, #0x1
000000000054e358	bl	__ZN10ccMolecule8MakeBondEiii
000000000054e35c	mov	x1, x0
000000000054e360	mov	x0, x24
000000000054e364	bl	__ZN10ccMolecule8AddABondEP6ccBond
000000000054e368	mov	x25, x0
000000000054e36c	ldr	x8, [x20, #0x2c8]
000000000054e370	ldr	x0, [x8, w23, sxtw #3]
000000000054e374	sub	x1, x29, #0x70
000000000054e378	bl	__ZN6ccAtom8SetLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000054e37c	ldr	x8, [x20, #0x2e0]
000000000054e380	ldr	x0, [x8, w25, sxtw #3]
000000000054e384	mov	w1, #0x8
000000000054e388	mov	w2, #-0x1
000000000054e38c	bl	__ZN6ccBond10SetGStereoE13ccGStereoCodei
000000000054e390	mov	x0, x24
000000000054e394	bl	__ZN10ccMolecule8ModifiedEv
000000000054e398	add	x0, x20, #0x360
000000000054e39c	mov	x1, x23
000000000054e3a0	mov	w2, #0x1
000000000054e3a4	bl	__ZN5ccSet6SetMemEib
000000000054e3a8	mov	x0, sp
000000000054e3ac	sub	x3, x29, #0x70
000000000054e3b0	mov	x1, x21
000000000054e3b4	mov	x2, x23
000000000054e3b8	mov	x4, x22
000000000054e3bc	bl	__ZN6RGroupC2EiiRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEi
000000000054e3c0	ldr	x21, [x20, #0x3f8]
000000000054e3c4	ldr	x8, [x20, #0x400]
000000000054e3c8	cmp	x21, x8
000000000054e3cc	b.hs	0x54e3ec
000000000054e3d0	add	x0, x20, #0x400
000000000054e3d4	mov	x2, sp
000000000054e3d8	mov	x1, x21
000000000054e3dc	bl	__ZNSt3__19allocatorI6RGroupE9constructB8ue170006IS1_JS1_EEEvPT_DpOT0_
000000000054e3e0	add	x8, x21, #0xc0
000000000054e3e4	str	x8, [x20, #0x3f8]
000000000054e3e8	b	0x54e3f8
000000000054e3ec	add	x0, x20, #0x3f0
000000000054e3f0	mov	x1, sp
000000000054e3f4	bl	__ZNSt3__16vectorI6RGroupNS_9allocatorIS1_EEE21__push_back_slow_pathIS1_EEvOT_
000000000054e3f8	ldr	x0, [sp, #0xa0]
000000000054e3fc	cbz	x0, 0x54e408
000000000054e400	str	x0, [sp, #0xa8]
000000000054e404	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054e408	mov	x8, sp
000000000054e40c	add	x8, x8, #0x88
000000000054e410	stur	x8, [x29, #-0x50]
000000000054e414	sub	x21, x29, #0x50
000000000054e418	sub	x0, x29, #0x50
000000000054e41c	bl	__ZNSt3__16vectorI17FingerprintFamilyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000054e420	ldrsb	w8, [sp, #0x77]
000000000054e424	tbz	w8, #0x1f, 0x54e430
000000000054e428	ldr	x0, [sp, #0x60]
000000000054e42c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054e430	mov	x0, sp
000000000054e434	bl	__ZN5ccSetD1Ev
000000000054e438	add	x0, x20, #0x6e8
000000000054e43c	ldr	x8, [x20, #0x3f8]
000000000054e440	ldr	x9, [x20, #0x3f0]
000000000054e444	sub	x8, x8, x9
000000000054e448	lsr	x8, x8, #6
000000000054e44c	mov	w9, #0xaaab
000000000054e450	movk	w9, #0xaaaa, lsl #16
000000000054e454	mov	w10, #-0x1
000000000054e458	madd	w8, w8, w9, w10
000000000054e45c	stur	w8, [x29, #-0x50]
000000000054e460	str	x21, [sp]
000000000054e464	adrp	x2, 1110 ; 0x9a4000
000000000054e468	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000054e46c	sub	x1, x29, #0x50
000000000054e470	mov	x3, sp
000000000054e474	sub	x4, x29, #0x48
000000000054e478	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000054e47c	str	w19, [x0, #0x20]
000000000054e480	ldr	x8, [x20, #0x3f8]
000000000054e484	sub	x22, x8, #0xc0
000000000054e488	ldursb	w8, [x29, #-0x59]
000000000054e48c	tbz	w8, #0x1f, 0x54e21c
000000000054e490	ldur	x0, [x29, #-0x70]
000000000054e494	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054e498	b	0x54e21c
000000000054e49c	mov	x19, x0
000000000054e4a0	b	0x54e4ac
000000000054e4a4	mov	x19, x0
000000000054e4a8	str	x21, [x20, #0x3f8]
000000000054e4ac	mov	x0, sp
000000000054e4b0	bl	__ZN6RGroupD1Ev
000000000054e4b4	b	0x54e4cc
000000000054e4b8	b	0x54e4c8
000000000054e4bc	b	0x54e4c8
000000000054e4c0	b	0x54e4c8
000000000054e4c4	b	0x54e4c8
000000000054e4c8	mov	x19, x0
000000000054e4cc	ldursb	w8, [x29, #-0x59]
000000000054e4d0	tbz	w8, #0x1f, 0x54e4dc
000000000054e4d4	ldur	x0, [x29, #-0x70]
000000000054e4d8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054e4dc	mov	x0, x19
000000000054e4e0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Clipper_Rga::Finalize()`

- **符号原名**：`__ZN11Clipper_Rga8FinalizeEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：184 行

```asm
000000000054fcc0	sub	sp, sp, #0x170
000000000054fcc4	stp	x28, x27, [sp, #0x120]
000000000054fcc8	stp	x24, x23, [sp, #0x130]
000000000054fccc	stp	x22, x21, [sp, #0x140]
000000000054fcd0	stp	x20, x19, [sp, #0x150]
000000000054fcd4	stp	x29, x30, [sp, #0x160]
000000000054fcd8	add	x29, sp, #0x160
000000000054fcdc	mov	x19, x0
000000000054fce0	ldr	x21, [x0, #0x30]
000000000054fce4	sub	x0, x29, #0x98
000000000054fce8	mov	w1, #-0x1
000000000054fcec	bl	__ZN5ccSetC1Ei
000000000054fcf0	ldr	x8, [x19, #0x2d0]
000000000054fcf4	ldr	x9, [x19, #0x2c8]
000000000054fcf8	sub	x8, x8, x9
000000000054fcfc	lsr	x1, x8, #3
000000000054fd00	add	x0, sp, #0x70
000000000054fd04	bl	__ZN5ccSetC1Ei
000000000054fd08	ldr	x24, [x19, #0x3f0]
000000000054fd0c	ldr	x8, [x19, #0x3f8]
000000000054fd10	cmp	x24, x8
000000000054fd14	b.eq	0x54fd6c
000000000054fd18	add	x20, x19, #0x160
000000000054fd1c	ldrb	w8, [x24, #0x7c]
000000000054fd20	cbnz	w8, 0x54fd5c
000000000054fd24	ldr	w22, [x24, #0x58]
000000000054fd28	mov	x0, x20
000000000054fd2c	mov	x1, x22
000000000054fd30	bl	__ZNK5ccSet5IsMemEi
000000000054fd34	tbnz	w0, #0x0, 0x54fd5c
000000000054fd38	ldr	w23, [x24, #0x78]
000000000054fd3c	add	x0, sp, #0x70
000000000054fd40	mov	x1, x22
000000000054fd44	mov	w2, #0x1
000000000054fd48	bl	__ZN5ccSet6SetMemEib
000000000054fd4c	sub	x0, x29, #0x98
000000000054fd50	mov	x1, x23
000000000054fd54	mov	w2, #0x1
000000000054fd58	bl	__ZN5ccSet6SetMemEib
000000000054fd5c	add	x24, x24, #0xc0
000000000054fd60	ldr	x8, [x19, #0x3f8]
000000000054fd64	cmp	x24, x8
000000000054fd68	b.ne	0x54fd1c
000000000054fd6c	add	x20, x19, #0x1e8
000000000054fd70	ldr	w8, [sp, #0xc0]
000000000054fd74	cmn	w8, #0x1
000000000054fd78	b.eq	0x54fe04
000000000054fd7c	sub	x2, x29, #0x98
000000000054fd80	mov	x0, x21
000000000054fd84	mov	x1, x20
000000000054fd88	mov	x3, #0x0
000000000054fd8c	bl	__ZN13ccRGroupTable34DeleteRGroupsAndRenameHigherLabelsER10ccMoleculeRK5ccSetPNSt3__13mapINS5_12basic_stringIcNS5_11char_traitsIcEENS5_9allocatorIcEEEESC_NS5_4lessISC_EENSA_INS5_4pairIKSC_SC_EEEEEE
000000000054fd90	add	x21, x19, #0x360
000000000054fd94	add	x1, sp, #0x70
000000000054fd98	mov	x0, x21
000000000054fd9c	bl	__ZN5ccSetmIERKS_
000000000054fda0	stp	xzr, xzr, [sp, #0x58]
000000000054fda4	str	xzr, [sp, #0x68]
000000000054fda8	adrp	x2, 1190 ; 0x9f5000
000000000054fdac	add	x2, x2, #0xca0
000000000054fdb0	add	x1, sp, #0x70
000000000054fdb4	add	x5, sp, #0x58
000000000054fdb8	mov	x0, x20
000000000054fdbc	mov	w3, #0x1
000000000054fdc0	mov	w4, #0x1
000000000054fdc4	mov	x6, #0x0
000000000054fdc8	bl	__ZN10ccMolecule8DeleteABERK5ccSetS2_N20ccMoleculeOrReaction22AdjacentBondsDirectiveENS3_20CompressionDirectiveEPNSt3__16vectorIiNS6_9allocatorIiEEEESB_
000000000054fdcc	mov	x8, sp
000000000054fdd0	add	x1, sp, #0x58
000000000054fdd4	mov	x0, x21
000000000054fdd8	mov	w2, #-0x1
000000000054fddc	bl	__Z15ccApplyMapToSetIiE5ccSetRKS0_RKNSt3__16vectorIT_NS3_9allocatorIS5_EEEEi
000000000054fde0	mov	x1, sp
000000000054fde4	mov	x0, x21
000000000054fde8	bl	__ZN5ccSetaSERKS_
000000000054fdec	mov	x0, sp
000000000054fdf0	bl	__ZN5ccSetD1Ev
000000000054fdf4	ldr	x0, [sp, #0x58]
000000000054fdf8	cbz	x0, 0x54fe04
000000000054fdfc	str	x0, [sp, #0x60]
000000000054fe00	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054fe04	add	x21, x19, #0x360
000000000054fe08	mov	x8, sp
000000000054fe0c	mov	x0, x20
000000000054fe10	mov	x1, x21
000000000054fe14	bl	__ZNK10ccMolecule8Alpha_ABERK5ccSet
000000000054fe18	adrp	x8, 1190 ; 0x9f5000
000000000054fe1c	add	x8, x8, #0xbe8
000000000054fe20	ldr	x8, [x8]
000000000054fe24	cbz	x8, 0x54fe6c
000000000054fe28	str	xzr, [sp, #0x58]
000000000054fe2c	mov	x3, sp
000000000054fe30	add	x4, sp, #0x58
000000000054fe34	mov	x0, x20
000000000054fe38	mov	w1, #0x3
000000000054fe3c	mov	x2, x21
000000000054fe40	mov	x5, #0x0
000000000054fe44	blr	x8
000000000054fe48	mov	x21, x0
000000000054fe4c	cbz	x0, 0x54fe6c
000000000054fe50	mov	x0, x20
000000000054fe54	mov	x1, x21
000000000054fe58	bl	__ZN10ccMolecule4SwapERS_
000000000054fe5c	ldr	x8, [x21]
000000000054fe60	ldr	x8, [x8, #0x8]
000000000054fe64	mov	x0, x21
000000000054fe68	blr	x8
000000000054fe6c	mov	x0, x20
000000000054fe70	bl	__ZNK10ccMolecule9GetStereoEv
000000000054fe74	mov	x1, x20
000000000054fe78	bl	__ZNK8ccStereo30ClearUnnecessaryNonGraphStereoER10ccMolecule
000000000054fe7c	ldr	x21, [x19, #0x30]
000000000054fe80	ldr	w8, [x19, #0x700]
000000000054fe84	mov	x2, x21
000000000054fe88	cbz	w8, 0x54fea4
000000000054fe8c	cmp	w8, #0x1
000000000054fe90	cset	w2, eq
000000000054fe94	mov	x0, x19
000000000054fe98	mov	x1, x20
000000000054fe9c	bl	__ZN11Clipper_Rga12OrderRGroupsER10ccMoleculeb
000000000054fea0	ldr	x2, [x19, #0x30]
000000000054fea4	add	x1, x19, #0x3f0
000000000054fea8	mov	x0, x19
000000000054feac	bl	__ZN11Clipper_Rga23ImplicitSubstituentInfo7ProcessERNSt3__16vectorI6RGroupNS1_9allocatorIS3_EEEER13ccRGroupTable
000000000054feb0	ldp	x9, x8, [x21]
000000000054feb4	sub	x8, x8, x9
000000000054feb8	lsr	x8, x8, #4
000000000054febc	mov	w9, #0xcccd
000000000054fec0	movk	w9, #0xcccc, lsl #16
000000000054fec4	mul	w8, w8, w9
000000000054fec8	ldr	x9, [x19, #0x348]
000000000054fecc	ldr	w10, [x9, #0x8]
000000000054fed0	sub	w10, w8, w10
000000000054fed4	stp	w10, w8, [x9, #0xc]
000000000054fed8	bl	__Z16csGetRealTime_msv
000000000054fedc	ldr	w8, [x19, #0x358]
000000000054fee0	sub	w8, w0, w8
000000000054fee4	ldr	x9, [x19, #0x348]
000000000054fee8	str	w8, [x9, #0x18]
000000000054feec	mov	w8, #0x1
000000000054fef0	strb	w8, [x19, #0x325]
000000000054fef4	mov	x0, sp
000000000054fef8	bl	__ZN5ccSetD1Ev
000000000054fefc	add	x0, sp, #0x70
000000000054ff00	bl	__ZN5ccSetD1Ev
000000000054ff04	sub	x0, x29, #0x98
000000000054ff08	bl	__ZN5ccSetD1Ev
000000000054ff0c	ldp	x29, x30, [sp, #0x160]
000000000054ff10	ldp	x20, x19, [sp, #0x150]
000000000054ff14	ldp	x22, x21, [sp, #0x140]
000000000054ff18	ldp	x24, x23, [sp, #0x130]
000000000054ff1c	ldp	x28, x27, [sp, #0x120]
000000000054ff20	add	sp, sp, #0x170
000000000054ff24	ret
000000000054ff28	b	0x54ff70
000000000054ff2c	b	0x54ff70
000000000054ff30	mov	x19, x0
000000000054ff34	mov	x0, sp
000000000054ff38	bl	__ZN5ccSetD1Ev
000000000054ff3c	b	0x54ff48
000000000054ff40	b	0x54ff44
000000000054ff44	mov	x19, x0
000000000054ff48	ldr	x0, [sp, #0x58]
000000000054ff4c	cbz	x0, 0x54ff88
000000000054ff50	str	x0, [sp, #0x60]
000000000054ff54	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054ff58	b	0x54ff88
000000000054ff5c	b	0x54ff84
000000000054ff60	mov	x19, x0
000000000054ff64	b	0x54ff90
000000000054ff68	b	0x54ff84
000000000054ff6c	b	0x54ff70
000000000054ff70	mov	x19, x0
000000000054ff74	mov	x0, sp
000000000054ff78	bl	__ZN5ccSetD1Ev
000000000054ff7c	b	0x54ff88
000000000054ff80	b	0x54ff84
000000000054ff84	mov	x19, x0
000000000054ff88	add	x0, sp, #0x70
000000000054ff8c	bl	__ZN5ccSetD1Ev
000000000054ff90	sub	x0, x29, #0x98
000000000054ff94	bl	__ZN5ccSetD1Ev
000000000054ff98	mov	x0, x19
000000000054ff9c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Clipper_Rga::IncorporateRawClipIntoRTable(RawClipGroup const&, unsigned int, ccRGroupTable&, Clipper_Rga::ImplicitSubstituentInfo&)`

- **符号原名**：`__ZN11Clipper_Rga28IncorporateRawClipIntoRTableERK12RawClipGroupjR13ccRGroupTableRNS_23ImplicitSubstituentInfoE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：148 行

```asm
000000000054b4ec	stp	x28, x27, [sp, #-0x60]!
000000000054b4f0	stp	x26, x25, [sp, #0x10]
000000000054b4f4	stp	x24, x23, [sp, #0x20]
000000000054b4f8	stp	x22, x21, [sp, #0x30]
000000000054b4fc	stp	x20, x19, [sp, #0x40]
000000000054b500	stp	x29, x30, [sp, #0x50]
000000000054b504	add	x29, sp, #0x50
000000000054b508	sub	sp, sp, #0x270
000000000054b50c	stp	x2, x3, [sp, #0x10]
000000000054b510	ldp	x9, x8, [x0]
000000000054b514	str	x0, [sp]
000000000054b518	cmp	x8, x9
000000000054b51c	b.eq	0x54b6e0
000000000054b520	mov	x21, x1
000000000054b524	mov	x13, #0x0
000000000054b528	add	x10, sp, #0xd0
000000000054b52c	add	x23, x10, #0x60
000000000054b530	mov	w14, #0x180
000000000054b534	mov	x15, #-0x5555555555555556
000000000054b538	movk	x15, #0xaaab
000000000054b53c	madd	x10, x13, x14, x9
000000000054b540	ldr	x11, [x10, #0x120]
000000000054b544	cbz	x11, 0x54b6c8
000000000054b548	madd	x11, x13, x14, x9
000000000054b54c	ldp	x20, x12, [x11, #0x108]
000000000054b550	cmp	x12, x20
000000000054b554	b.eq	0x54b6c8
000000000054b558	str	x13, [sp, #0x8]
000000000054b55c	mov	x26, #0x0
000000000054b560	mov	x25, #0x0
000000000054b564	add	x22, x10, #0x120
000000000054b568	add	x28, x11, #0x108
000000000054b56c	add	x19, x11, #0x110
000000000054b570	ldr	x1, [x22]
000000000054b574	add	x27, x20, x26
000000000054b578	ldr	w2, [x27, #0x8]
000000000054b57c	add	x0, sp, #0xd0
000000000054b580	mov	w3, #0x0
000000000054b584	bl	__ZN11ccSuperatomC1ERK10ccMoleculei17TransferOwnership
000000000054b588	ldr	w0, [x27, #0x38]
000000000054b58c	cmn	w0, #0x1
000000000054b590	b.eq	0x54b678
000000000054b594	ldr	w8, [x27, #0x34]
000000000054b598	cmn	w8, #0x1
000000000054b59c	b.eq	0x54b678
000000000054b5a0	add	x8, sp, #0x78
000000000054b5a4	bl	__Z9ccMakeSeti
000000000054b5a8	ldr	w0, [x27, #0x34]
000000000054b5ac	add	x8, sp, #0x20
000000000054b5b0	bl	__Z9ccMakeSeti
000000000054b5b4	ldr	x8, [sp, #0x130]
000000000054b5b8	ldr	x8, [x8, #0xd8]
000000000054b5bc	add	x1, sp, #0x78
000000000054b5c0	add	x2, sp, #0x20
000000000054b5c4	mov	x0, x23
000000000054b5c8	mov	w3, #0x2
000000000054b5cc	mov	w4, #0x1
000000000054b5d0	blr	x8
000000000054b5d4	add	x0, sp, #0x20
000000000054b5d8	bl	__ZN5ccSetD1Ev
000000000054b5dc	add	x0, sp, #0x78
000000000054b5e0	bl	__ZN5ccSetD1Ev
000000000054b5e4	ldr	w1, [x27, #0x34]
000000000054b5e8	ldr	x8, [sp, #0x130]
000000000054b5ec	ldr	x8, [x8, #0x1a0]
000000000054b5f0	mov	x0, x23
000000000054b5f4	blr	x8
000000000054b5f8	ldr	w8, [x0, #0x20]
000000000054b5fc	cbnz	w8, 0x54b60c
000000000054b600	mov	w1, #0x8
000000000054b604	mov	w2, #-0x1
000000000054b608	bl	__ZN6ccBond10SetGStereoE13ccGStereoCodei
000000000054b60c	add	x24, x20, x26
000000000054b610	ldr	w8, [x24, #0x4]
000000000054b614	str	w8, [sp, #0x78]
000000000054b618	ldr	d0, [x27, #0x38]
000000000054b61c	stur	d0, [sp, #0x7c]
000000000054b620	add	x0, sp, #0xd0
000000000054b624	add	x1, sp, #0x78
000000000054b628	mov	x2, #0x0
000000000054b62c	bl	__ZN11ccSuperatom7AddLinkERKNS_4LinkEPK10ccMolecule
000000000054b630	ldr	x8, [sp, #0x130]
000000000054b634	ldr	x8, [x8, #0x78]
000000000054b638	mov	x0, x23
000000000054b63c	mov	w1, #0x1
000000000054b640	blr	x8
000000000054b644	ldr	w2, [x24, #0x4]
000000000054b648	ldr	x0, [sp, #0x18]
000000000054b64c	mov	x1, x21
000000000054b650	bl	__ZN11Clipper_Rga23ImplicitSubstituentInfo22IncrementRGCountForTagEji
000000000054b654	ldrsw	x8, [x20, x26]
000000000054b658	ldr	x9, [sp, #0x10]
000000000054b65c	ldr	x9, [x9]
000000000054b660	mov	w10, #0x50
000000000054b664	smaddl	x0, w8, w10, x9
000000000054b668	add	x1, sp, #0xd0
000000000054b66c	mov	x2, x21
000000000054b670	mov	w3, #0x1
000000000054b674	bl	__ZN8ccRGroup8AddValueERK11ccSuperatomj17TransferOwnership
000000000054b678	add	x0, sp, #0xd0
000000000054b67c	bl	__ZN11ccSuperatomD2Ev
000000000054b680	add	x25, x25, #0x1
000000000054b684	ldr	x8, [x19]
000000000054b688	ldr	x20, [x28]
000000000054b68c	sub	x8, x8, x20
000000000054b690	asr	x8, x8, #3
000000000054b694	mov	x9, #0xca1b
000000000054b698	movk	x9, #0x286b, lsl #16
000000000054b69c	movk	x9, #0xa1af, lsl #32
000000000054b6a0	movk	x9, #0x86bc, lsl #48
000000000054b6a4	mul	x8, x8, x9
000000000054b6a8	add	x26, x26, #0x98
000000000054b6ac	cmp	x8, x25
000000000054b6b0	b.hi	0x54b570
000000000054b6b4	ldp	x9, x13, [sp]
000000000054b6b8	ldp	x9, x8, [x9]
000000000054b6bc	mov	w14, #0x180
000000000054b6c0	mov	x15, #-0x5555555555555556
000000000054b6c4	movk	x15, #0xaaab
000000000054b6c8	add	x13, x13, #0x1
000000000054b6cc	sub	x10, x8, x9
000000000054b6d0	asr	x10, x10, #7
000000000054b6d4	mul	x10, x10, x15
000000000054b6d8	cmp	x10, x13
000000000054b6dc	b.hi	0x54b53c
000000000054b6e0	add	sp, sp, #0x270
000000000054b6e4	ldp	x29, x30, [sp, #0x50]
000000000054b6e8	ldp	x20, x19, [sp, #0x40]
000000000054b6ec	ldp	x22, x21, [sp, #0x30]
000000000054b6f0	ldp	x24, x23, [sp, #0x20]
000000000054b6f4	ldp	x26, x25, [sp, #0x10]
000000000054b6f8	ldp	x28, x27, [sp], #0x60
000000000054b6fc	ret
000000000054b700	b	0x54b728
000000000054b704	mov	x19, x0
000000000054b708	add	x0, sp, #0x20
000000000054b70c	bl	__ZN5ccSetD1Ev
000000000054b710	b	0x54b718
000000000054b714	mov	x19, x0
000000000054b718	add	x0, sp, #0x78
000000000054b71c	bl	__ZN5ccSetD1Ev
000000000054b720	b	0x54b72c
000000000054b724	b	0x54b728
000000000054b728	mov	x19, x0
000000000054b72c	add	x0, sp, #0xd0
000000000054b730	bl	__ZN11ccSuperatomD2Ev
000000000054b734	mov	x0, x19
000000000054b738	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Clipper_Rga::GetTagOfRow(int) const`

- **符号原名**：`__ZNK11Clipper_Rga11GetTagOfRowEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：89 行

```asm
000000000054f218	stp	x28, x27, [sp, #-0x60]!
000000000054f21c	stp	x26, x25, [sp, #0x10]
000000000054f220	stp	x24, x23, [sp, #0x20]
000000000054f224	stp	x22, x21, [sp, #0x30]
000000000054f228	stp	x20, x19, [sp, #0x40]
000000000054f22c	stp	x29, x30, [sp, #0x50]
000000000054f230	add	x29, sp, #0x50
000000000054f234	mov	x19, x1
000000000054f238	ldr	x8, [x0, #0x3d8]
000000000054f23c	ldr	x9, [x0, #0x3e0]
000000000054f240	cmp	x8, x9
000000000054f244	b.ne	0x54f350
000000000054f248	mov	x20, x0
000000000054f24c	ldr	x26, [x0, #0x3c0]
000000000054f250	add	x23, x0, #0x3c8
000000000054f254	cmp	x26, x23
000000000054f258	b.eq	0x54f350
000000000054f25c	add	x21, x20, #0x3d8
000000000054f260	add	x22, x20, #0x3e8
000000000054f264	mov	x24, #0x7ffffffffffffffc
000000000054f268	mov	x25, #0x3fffffffffffffff
000000000054f26c	ldr	x9, [x20, #0x3e0]
000000000054f270	ldr	x8, [x20, #0x3e8]
000000000054f274	cmp	x9, x8
000000000054f278	b.eq	0x54f28c
000000000054f27c	ldr	w8, [x26, #0x1c]
000000000054f280	str	w8, [x9], #0x4
000000000054f284	str	x9, [x20, #0x3e0]
000000000054f288	b	0x54f314
000000000054f28c	ldr	x0, [x21]
000000000054f290	sub	x8, x9, x0
000000000054f294	asr	x27, x8, #2
000000000054f298	add	x10, x27, #0x1
000000000054f29c	lsr	x11, x10, #62
000000000054f2a0	cbnz	x11, 0x54f374
000000000054f2a4	asr	x11, x8, #1
000000000054f2a8	cmp	x11, x10
000000000054f2ac	csel	x10, x11, x10, hi
000000000054f2b0	cmp	x8, x24
000000000054f2b4	csel	x1, x10, x25, lo
000000000054f2b8	cbz	x1, 0x54f2d4
000000000054f2bc	mov	x0, x22
000000000054f2c0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIjEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000054f2c4	mov	x8, x0
000000000054f2c8	ldr	x9, [x20, #0x3e0]
000000000054f2cc	ldr	x0, [x20, #0x3d8]
000000000054f2d0	b	0x54f2d8
000000000054f2d4	mov	x8, #0x0
000000000054f2d8	add	x10, x8, x27, lsl #2
000000000054f2dc	ldr	w12, [x26, #0x1c]
000000000054f2e0	mov	x11, x10
000000000054f2e4	str	w12, [x11], #0x4
000000000054f2e8	cmp	x9, x0
000000000054f2ec	b.eq	0x54f2fc
000000000054f2f0	ldr	w12, [x9, #-0x4]!
000000000054f2f4	str	w12, [x10, #-0x4]!
000000000054f2f8	b	0x54f2e8
000000000054f2fc	str	x10, [x20, #0x3d8]
000000000054f300	add	x8, x8, x1, lsl #2
000000000054f304	str	x11, [x20, #0x3e0]
000000000054f308	str	x8, [x20, #0x3e8]
000000000054f30c	cbz	x0, 0x54f314
000000000054f310	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054f314	ldr	x9, [x26, #0x8]
000000000054f318	cbz	x9, 0x54f32c
000000000054f31c	mov	x8, x9
000000000054f320	ldr	x9, [x9]
000000000054f324	cbnz	x9, 0x54f31c
000000000054f328	b	0x54f340
000000000054f32c	ldr	x8, [x26, #0x10]
000000000054f330	ldr	x9, [x8]
000000000054f334	cmp	x9, x26
000000000054f338	mov	x26, x8
000000000054f33c	b.ne	0x54f32c
000000000054f340	mov	x26, x8
000000000054f344	cmp	x8, x23
000000000054f348	b.ne	0x54f26c
000000000054f34c	ldr	x8, [x21]
000000000054f350	sub	w9, w19, #0x1
000000000054f354	ldr	w0, [x8, w9, sxtw #2]
000000000054f358	ldp	x29, x30, [sp, #0x50]
000000000054f35c	ldp	x20, x19, [sp, #0x40]
000000000054f360	ldp	x22, x21, [sp, #0x30]
000000000054f364	ldp	x24, x23, [sp, #0x20]
000000000054f368	ldp	x26, x25, [sp, #0x10]
000000000054f36c	ldp	x28, x27, [sp], #0x60
000000000054f370	ret
000000000054f374	mov	x0, x21
000000000054f378	bl	__ZNKSt3__16vectorIjNS_9allocatorIjEEE20__throw_length_errorB8ue170006Ev
```

### `Clipper_Rga::AbasHitCallback_2(AbasHitMapPerComponent const&)`

- **符号原名**：`__ZN11Clipper_Rga17AbasHitCallback_2ERK22AbasHitMapPerComponent`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：82 行

```asm
0000000000550890	stp	x28, x27, [sp, #-0x30]!
0000000000550894	stp	x20, x19, [sp, #0x10]
0000000000550898	stp	x29, x30, [sp, #0x20]
000000000055089c	add	x29, sp, #0x20
00000000005508a0	sub	sp, sp, #0x2f0
00000000005508a4	ldp	x20, x8, [x1]
00000000005508a8	cmp	x20, x8
00000000005508ac	b.eq	0x550918
00000000005508b0	mov	x19, x0
00000000005508b4	add	x0, sp, #0x8
00000000005508b8	bl	__ZN12RawClipGroupC2Ev
00000000005508bc	mov	w8, #-0x1
00000000005508c0	str	w8, [sp, #0x2e0]
00000000005508c4	add	x3, sp, #0x8
00000000005508c8	mov	x0, x19
00000000005508cc	mov	x1, x20
00000000005508d0	mov	w2, #0x0
00000000005508d4	bl	__ZN11Clipper_Rga35ConstructTrialPatternAndFingerprintERK10AbasHitMapjRNS_7PatternE
00000000005508d8	add	x1, sp, #0x8
00000000005508dc	mov	x0, x19
00000000005508e0	bl	__ZNK11Clipper_Rga22CalcPatternsSimilarityERKNS_7PatternE
00000000005508e4	str	w0, [sp, #0x2e0]
00000000005508e8	ldr	w8, [x19, #0x6e0]
00000000005508ec	cmn	w8, #0x1
00000000005508f0	b.eq	0x550920
00000000005508f4	cmp	w0, w8
00000000005508f8	b.gt	0x550920
00000000005508fc	ldr	x8, [x19, #0x158]
0000000000550900	ldr	x0, [x8, #0x48]
0000000000550904	cbz	x0, 0x550944
0000000000550908	mov	w1, #0x0
000000000055090c	bl	__ZN14csTimeout_Base9KeepGoingEb
0000000000550910	mov	x19, x0
0000000000550914	b	0x550958
0000000000550918	mov	w19, #0x0
000000000055091c	b	0x5509a8
0000000000550920	add	x0, x19, #0x408
0000000000550924	add	x1, sp, #0x8
0000000000550928	bl	__ZN12RawClipGroupaSERKS_
000000000055092c	ldr	w8, [sp, #0x2e0]
0000000000550930	str	w8, [x19, #0x6e0]
0000000000550934	ldr	x8, [x19, #0x348]
0000000000550938	ldr	w8, [x8, #0x4]
000000000055093c	cmp	w8, #0x0
0000000000550940	b.le	0x55094c
0000000000550944	mov	w19, #0x1
0000000000550948	b	0x550958
000000000055094c	ldr	w8, [x19, #0x1b0]
0000000000550950	cmn	w8, #0x1
0000000000550954	cset	w19, ne
0000000000550958	add	x20, sp, #0x8
000000000055095c	add	x0, x20, #0x280
0000000000550960	bl	__ZN5ccSetD1Ev
0000000000550964	add	x0, x20, #0x228
0000000000550968	bl	__ZN5ccSetD1Ev
000000000055096c	add	x0, x20, #0x1d0
0000000000550970	bl	__ZN5ccSetD1Ev
0000000000550974	add	x0, x20, #0x178
0000000000550978	bl	__ZN5ccSetD1Ev
000000000055097c	add	x0, x20, #0x120
0000000000550980	bl	__ZN5ccSetD1Ev
0000000000550984	add	x0, x20, #0xc8
0000000000550988	bl	__ZN5ccSetD1Ev
000000000055098c	add	x0, x20, #0x70
0000000000550990	bl	__ZN5ccSetD1Ev
0000000000550994	add	x0, x20, #0x18
0000000000550998	bl	__ZN5ccSetD1Ev
000000000055099c	stur	x20, [x29, #-0x28]
00000000005509a0	sub	x0, x29, #0x28
00000000005509a4	bl	__ZNSt3__16vectorI9ClipClumpNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000005509a8	mov	x0, x19
00000000005509ac	add	sp, sp, #0x2f0
00000000005509b0	ldp	x29, x30, [sp, #0x20]
00000000005509b4	ldp	x20, x19, [sp, #0x10]
00000000005509b8	ldp	x28, x27, [sp], #0x30
00000000005509bc	ret
00000000005509c0	b	0x5509c4
00000000005509c4	mov	x19, x0
00000000005509c8	add	x0, sp, #0x8
00000000005509cc	bl	__ZN11Clipper_Rga7PatternD1Ev
00000000005509d0	mov	x0, x19
00000000005509d4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Clipper_Rga::GetSubstituent(int, unsigned int, unsigned int, int*, bool*) const`

- **符号原名**：`__ZNK11Clipper_Rga14GetSubstituentEijjPiPb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：76 行

```asm
000000000054efb4	sub	sp, sp, #0x60
000000000054efb8	stp	x26, x25, [sp, #0x10]
000000000054efbc	stp	x24, x23, [sp, #0x20]
000000000054efc0	stp	x22, x21, [sp, #0x30]
000000000054efc4	stp	x20, x19, [sp, #0x40]
000000000054efc8	stp	x29, x30, [sp, #0x50]
000000000054efcc	add	x29, sp, #0x50
000000000054efd0	mov	x22, x5
000000000054efd4	mov	x19, x4
000000000054efd8	mov	x20, x1
000000000054efdc	mov	x21, x0
000000000054efe0	stp	w3, w2, [sp, #0x8]
000000000054efe4	ldr	x8, [x0, #0x30]
000000000054efe8	ldr	x24, [x8]
000000000054efec	mov	w8, #0x50
000000000054eff0	smaddl	x0, w1, w8, x24
000000000054eff4	add	x1, sp, #0xc
000000000054eff8	add	x2, sp, #0x8
000000000054effc	bl	__ZNK8ccRGroup18GetSubstitNumOfTagERKjS1_
000000000054f000	mov	x23, x0
000000000054f004	cmn	w0, #0x1
000000000054f008	cset	w25, eq
000000000054f00c	b.ne	0x54f034
000000000054f010	ldr	w1, [sp, #0xc]
000000000054f014	mov	x0, x21
000000000054f018	mov	x2, x20
000000000054f01c	bl	__ZNK11Clipper_Rga23ImplicitSubstituentInfo9IsMissingEji
000000000054f020	cbz	w0, 0x54f034
000000000054f024	mov	x20, #0x0
000000000054f028	cbz	x22, 0x54f0c4
000000000054f02c	strb	wzr, [x22]
000000000054f030	b	0x54f0c4
000000000054f034	cbz	x22, 0x54f03c
000000000054f038	strb	w25, [x22]
000000000054f03c	cmn	w23, #0x1
000000000054f040	b.eq	0x54f0a8
000000000054f044	sxtw	x8, w20
000000000054f048	mov	w9, #0x50
000000000054f04c	smaddl	x8, w8, w9, x24
000000000054f050	ldr	x8, [x8, #0x8]
000000000054f054	mov	w9, #0x198
000000000054f058	smaddl	x8, w23, w9, x8
000000000054f05c	ldr	x21, [x8, #0x180]
000000000054f060	add	x20, x8, #0x60
000000000054f064	mov	x0, x20
000000000054f068	mov	w1, #0x20
000000000054f06c	mov	w2, #0x10
000000000054f070	mov	w3, #0x0
000000000054f074	mov	x4, #0x0
000000000054f078	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000054f07c	ldp	w2, w1, [x21, #0x4]
000000000054f080	bl	__ZNK5ccAdj8FindBondEii
000000000054f084	cbz	x19, 0x54f0c4
000000000054f088	mov	x1, x0
000000000054f08c	ldr	x8, [x20]
000000000054f090	ldr	x8, [x8, #0x1a8]
000000000054f094	mov	x0, x20
000000000054f098	blr	x8
000000000054f09c	ldr	w8, [x0, #0x1c]
000000000054f0a0	str	w8, [x19]
000000000054f0a4	b	0x54f0c4
000000000054f0a8	cbz	x19, 0x54f0b4
000000000054f0ac	mov	w8, #0x1
000000000054f0b0	str	w8, [x19]
000000000054f0b4	mov	x0, x21
000000000054f0b8	mov	x1, x20
000000000054f0bc	bl	__ZNK11Clipper_Rga29FindOrCreateHydrogenSuperatomEi
000000000054f0c0	add	x20, x0, #0x60
000000000054f0c4	mov	x0, x20
000000000054f0c8	ldp	x29, x30, [sp, #0x50]
000000000054f0cc	ldp	x20, x19, [sp, #0x40]
000000000054f0d0	ldp	x22, x21, [sp, #0x30]
000000000054f0d4	ldp	x24, x23, [sp, #0x20]
000000000054f0d8	ldp	x26, x25, [sp, #0x10]
000000000054f0dc	add	sp, sp, #0x60
000000000054f0e0	ret
```

### `Clipper_Rga::CalcPatternsSimilarity(Clipper_Rga::Pattern const&) const`

- **符号原名**：`__ZNK11Clipper_Rga22CalcPatternsSimilarityERKNS_7PatternE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：74 行

```asm
00000000005509d8	sub	sp, sp, #0x80
00000000005509dc	stp	d9, d8, [sp, #0x10]
00000000005509e0	stp	x28, x27, [sp, #0x20]
00000000005509e4	stp	x26, x25, [sp, #0x30]
00000000005509e8	stp	x24, x23, [sp, #0x40]
00000000005509ec	stp	x22, x21, [sp, #0x50]
00000000005509f0	stp	x20, x19, [sp, #0x60]
00000000005509f4	stp	x29, x30, [sp, #0x70]
00000000005509f8	add	x29, sp, #0x70
00000000005509fc	ldp	x24, x8, [x1]
0000000000550a00	str	x1, [sp, #0x8]
0000000000550a04	cmp	x24, x8
0000000000550a08	b.eq	0x550ad4
0000000000550a0c	mov	x20, x0
0000000000550a10	mov	w21, #0x0
0000000000550a14	add	x22, x0, #0x160
0000000000550a18	mov	w25, #0x4
0000000000550a1c	mov	w26, #0xc0
0000000000550a20	fmov	d8, #-0.50000000
0000000000550a24	fmov	d9, #0.50000000
0000000000550a28	ldp	x27, x9, [x24, #0x108]
0000000000550a2c	cmp	x27, x9
0000000000550a30	b.eq	0x550ac4
0000000000550a34	add	x23, x24, #0x128
0000000000550a38	ldrsw	x8, [x27]
0000000000550a3c	ldr	x9, [x20, #0x3f0]
0000000000550a40	ldr	w10, [x27, #0x30]
0000000000550a44	cmp	w10, #0x4
0000000000550a48	csel	w10, w10, w25, lt
0000000000550a4c	sub	w10, w10, #0x1
0000000000550a50	smaddl	x28, w8, w26, x9
0000000000550a54	sxtw	x8, w10
0000000000550a58	ldr	x9, [x28, #0x88]
0000000000550a5c	add	x0, x9, x8, lsl #5
0000000000550a60	mov	x1, x23
0000000000550a64	bl	__ZNK17FingerprintFamily16CalcSimilarity_2ERK5ccSet
0000000000550a68	fcmp	d0, #0.0
0000000000550a6c	fcsel	d1, d9, d8, gt
0000000000550a70	fadd	d0, d0, d1
0000000000550a74	fcvtzs	w19, d0
0000000000550a78	add	x0, x28, #0xa0
0000000000550a7c	mov	x1, x23
0000000000550a80	bl	__ZNK17FingerprintFamily16CalcSimilarity_2ERK5ccSet
0000000000550a84	fcmp	d0, #0.0
0000000000550a88	fcsel	d1, d9, d8, gt
0000000000550a8c	fadd	d0, d0, d1
0000000000550a90	fcvtzs	w28, d0
0000000000550a94	ldr	w1, [x27, #0x8]
0000000000550a98	mov	x0, x22
0000000000550a9c	bl	__ZNK5ccSet5IsMemEi
0000000000550aa0	add	w8, w21, w0
0000000000550aa4	add	w8, w8, w28
0000000000550aa8	add	w21, w8, w19, lsl #1
0000000000550aac	ldr	x8, [x24, #0x110]
0000000000550ab0	add	x27, x27, #0x98
0000000000550ab4	cmp	x27, x8
0000000000550ab8	b.ne	0x550a38
0000000000550abc	ldr	x8, [sp, #0x8]
0000000000550ac0	ldr	x8, [x8, #0x8]
0000000000550ac4	add	x24, x24, #0x180
0000000000550ac8	cmp	x24, x8
0000000000550acc	b.ne	0x550a28
0000000000550ad0	b	0x550ad8
0000000000550ad4	mov	w21, #0x0
0000000000550ad8	mov	x0, x21
0000000000550adc	ldp	x29, x30, [sp, #0x70]
0000000000550ae0	ldp	x20, x19, [sp, #0x60]
0000000000550ae4	ldp	x22, x21, [sp, #0x50]
0000000000550ae8	ldp	x24, x23, [sp, #0x40]
0000000000550aec	ldp	x26, x25, [sp, #0x30]
0000000000550af0	ldp	x28, x27, [sp, #0x20]
0000000000550af4	ldp	d9, d8, [sp, #0x10]
0000000000550af8	add	sp, sp, #0x80
0000000000550afc	ret
```

### `Clipper_Rga::ImbueRGroupTableWithHydrogens()`

- **符号原名**：`__ZN11Clipper_Rga29ImbueRGroupTableWithHydrogensEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：73 行

```asm
000000000054f0ec	sub	sp, sp, #0x70
000000000054f0f0	stp	x28, x27, [sp, #0x10]
000000000054f0f4	stp	x26, x25, [sp, #0x20]
000000000054f0f8	stp	x24, x23, [sp, #0x30]
000000000054f0fc	stp	x22, x21, [sp, #0x40]
000000000054f100	stp	x20, x19, [sp, #0x50]
000000000054f104	stp	x29, x30, [sp, #0x60]
000000000054f108	add	x29, sp, #0x60
000000000054f10c	ldr	x26, [x0, #0x3c0]
000000000054f110	add	x23, x0, #0x3c8
000000000054f114	cmp	x26, x23
000000000054f118	b.eq	0x54f1f0
000000000054f11c	mov	x19, x0
000000000054f120	ldr	x24, [x0, #0x30]
000000000054f124	ldp	x22, x8, [x24]
000000000054f128	mov	w25, #0xcccd
000000000054f12c	movk	w25, #0xcccc, lsl #16
000000000054f130	sub	x9, x8, x22
000000000054f134	lsr	x9, x9, #4
000000000054f138	mul	w9, w9, w25
000000000054f13c	cmp	w9, #0x1
000000000054f140	b.lt	0x54f1b8
000000000054f144	mov	x27, #0x0
000000000054f148	mov	x20, #0x0
000000000054f14c	ldr	w21, [x26, #0x1c]
000000000054f150	add	x4, sp, #0x8
000000000054f154	add	x5, sp, #0xf
000000000054f158	mov	x0, x19
000000000054f15c	mov	x1, x20
000000000054f160	mov	x2, x21
000000000054f164	mov	w3, #0x0
000000000054f168	bl	__ZNK11Clipper_Rga14GetSubstituentEijjPiPb
000000000054f16c	ldrb	w8, [sp, #0xf]
000000000054f170	cbz	w8, 0x54f198
000000000054f174	add	x22, x22, x27
000000000054f178	mov	x0, x19
000000000054f17c	mov	x1, x20
000000000054f180	bl	__ZNK11Clipper_Rga29FindOrCreateHydrogenSuperatomEi
000000000054f184	mov	x1, x0
000000000054f188	mov	x0, x22
000000000054f18c	mov	x2, x21
000000000054f190	mov	w3, #0x0
000000000054f194	bl	__ZN8ccRGroup8AddValueERK11ccSuperatomj17TransferOwnership
000000000054f198	add	x20, x20, #0x1
000000000054f19c	ldp	x22, x8, [x24]
000000000054f1a0	sub	x9, x8, x22
000000000054f1a4	lsr	x9, x9, #4
000000000054f1a8	mul	w9, w9, w25
000000000054f1ac	add	x27, x27, #0x50
000000000054f1b0	cmp	x20, w9, sxtw
000000000054f1b4	b.lt	0x54f150
000000000054f1b8	ldr	x10, [x26, #0x8]
000000000054f1bc	cbz	x10, 0x54f1d0
000000000054f1c0	mov	x9, x10
000000000054f1c4	ldr	x10, [x10]
000000000054f1c8	cbnz	x10, 0x54f1c0
000000000054f1cc	b	0x54f1e4
000000000054f1d0	ldr	x9, [x26, #0x10]
000000000054f1d4	ldr	x10, [x9]
000000000054f1d8	cmp	x10, x26
000000000054f1dc	mov	x26, x9
000000000054f1e0	b.ne	0x54f1d0
000000000054f1e4	mov	x26, x9
000000000054f1e8	cmp	x9, x23
000000000054f1ec	b.ne	0x54f130
000000000054f1f0	ldp	x29, x30, [sp, #0x60]
000000000054f1f4	ldp	x20, x19, [sp, #0x50]
000000000054f1f8	ldp	x22, x21, [sp, #0x40]
000000000054f1fc	ldp	x24, x23, [sp, #0x30]
000000000054f200	ldp	x26, x25, [sp, #0x20]
000000000054f204	ldp	x28, x27, [sp, #0x10]
000000000054f208	add	sp, sp, #0x70
000000000054f20c	ret
```

### `Clipper_Rga::~Clipper_Rga()`

- **符号原名**：`__ZN11Clipper_RgaD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：71 行

```asm
000000000054fba4	sub	sp, sp, #0x30
000000000054fba8	stp	x20, x19, [sp, #0x10]
000000000054fbac	stp	x29, x30, [sp, #0x20]
000000000054fbb0	add	x29, sp, #0x20
000000000054fbb4	mov	x19, x0
000000000054fbb8	ldr	x0, [x0, #0x3b8]
000000000054fbbc	cbz	x0, 0x54fbcc
000000000054fbc0	ldr	x8, [x0]
000000000054fbc4	ldr	x8, [x8, #0x8]
000000000054fbc8	blr	x8
000000000054fbcc	add	x0, x19, #0x6e8
000000000054fbd0	ldr	x1, [x19, #0x6f0]
000000000054fbd4	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000054fbd8	add	x20, x19, #0x408
000000000054fbdc	add	x0, x19, #0x688
000000000054fbe0	bl	__ZN5ccSetD1Ev
000000000054fbe4	add	x0, x19, #0x630
000000000054fbe8	bl	__ZN5ccSetD1Ev
000000000054fbec	add	x0, x19, #0x5d8
000000000054fbf0	bl	__ZN5ccSetD1Ev
000000000054fbf4	add	x0, x19, #0x580
000000000054fbf8	bl	__ZN5ccSetD1Ev
000000000054fbfc	add	x0, x19, #0x528
000000000054fc00	bl	__ZN5ccSetD1Ev
000000000054fc04	add	x0, x19, #0x4d0
000000000054fc08	bl	__ZN5ccSetD1Ev
000000000054fc0c	add	x0, x19, #0x478
000000000054fc10	bl	__ZN5ccSetD1Ev
000000000054fc14	add	x0, x19, #0x420
000000000054fc18	bl	__ZN5ccSetD1Ev
000000000054fc1c	str	x20, [sp, #0x8]
000000000054fc20	add	x0, sp, #0x8
000000000054fc24	bl	__ZNSt3__16vectorI9ClipClumpNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000054fc28	add	x8, x19, #0x3f0
000000000054fc2c	str	x8, [sp, #0x8]
000000000054fc30	add	x0, sp, #0x8
000000000054fc34	bl	__ZNSt3__16vectorI6RGroupNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000054fc38	ldr	x0, [x19, #0x3d8]
000000000054fc3c	cbz	x0, 0x54fc48
000000000054fc40	str	x0, [x19, #0x3e0]
000000000054fc44	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054fc48	add	x0, x19, #0x3c0
000000000054fc4c	ldr	x1, [x19, #0x3c8]
000000000054fc50	bl	__ZNSt3__16__treeIjNS_4lessIjEENS_9allocatorIjEEE7destroyEPNS_11__tree_nodeIjPvEE
000000000054fc54	add	x0, x19, #0x360
000000000054fc58	bl	__ZN5ccSetD1Ev
000000000054fc5c	add	x0, x19, #0x1e8
000000000054fc60	bl	__ZN10ccMoleculeD1Ev
000000000054fc64	add	x8, x19, #0x1d0
000000000054fc68	str	x8, [sp, #0x8]
000000000054fc6c	add	x0, sp, #0x8
000000000054fc70	bl	__ZNSt3__16vectorI11ccSuperatomNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000054fc74	add	x8, x19, #0x1b8
000000000054fc78	str	x8, [sp, #0x8]
000000000054fc7c	add	x0, sp, #0x8
000000000054fc80	bl	__ZNSt3__16vectorI11ccSuperatomNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000054fc84	add	x0, x19, #0x160
000000000054fc88	bl	__ZN5ccSetD1Ev
000000000054fc8c	add	x0, x19, #0x40
000000000054fc90	bl	__ZN10ccMoleculeD1Ev
000000000054fc94	add	x0, x19, #0x18
000000000054fc98	ldr	x1, [x19, #0x20]
000000000054fc9c	bl	__ZNSt3__16__treeINS_12__value_typeIjNS_3mapIiN11Clipper_Rga23ImplicitSubstituentInfo11PerAtomInfoENS_4lessIiEENS_9allocatorINS_4pairIKiS5_EEEEEEEENS_19__map_value_compareIjSE_NS6_IjEELb1EEENS8_ISE_EEE7destroyEPNS_11__tree_nodeISE_PvEE
000000000054fca0	ldr	x1, [x19, #0x8]
000000000054fca4	mov	x0, x19
000000000054fca8	bl	__ZNSt3__16__treeINS_12__value_typeIjNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIjS6_NS_4lessIjEELb1EEENS3_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
000000000054fcac	mov	x0, x19
000000000054fcb0	ldp	x29, x30, [sp, #0x20]
000000000054fcb4	ldp	x20, x19, [sp, #0x10]
000000000054fcb8	add	sp, sp, #0x30
000000000054fcbc	ret
```

### `Clipper_Rga::Pattern::CalcFingerprint()`

- **符号原名**：`__ZN11Clipper_Rga7Pattern15CalcFingerprintEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：68 行

```asm
0000000000550b00	sub	sp, sp, #0xc0
0000000000550b04	stp	x22, x21, [sp, #0x90]
0000000000550b08	stp	x20, x19, [sp, #0xa0]
0000000000550b0c	stp	x29, x30, [sp, #0xb0]
0000000000550b10	add	x29, sp, #0xb0
0000000000550b14	ldp	x8, x9, [x0]
0000000000550b18	cmp	x8, x9
0000000000550b1c	b.eq	0x550bd8
0000000000550b20	mov	x19, x0
0000000000550b24	add	x20, x8, #0x128
0000000000550b28	adrp	x22, 1175 ; 0x9e7000
0000000000550b2c	add	x22, x22, #0xe86
0000000000550b30	ldur	x8, [x20, #-0x8]
0000000000550b34	cbz	x8, 0x550bbc
0000000000550b38	sub	x0, x29, #0x40
0000000000550b3c	mov	w1, #0x1
0000000000550b40	bl	__ZN15ccSearchOptionsC2Eb
0000000000550b44	ldur	w8, [x29, #-0x40]
0000000000550b48	orr	w8, w8, #0x2
0000000000550b4c	stur	w8, [x29, #-0x40]
0000000000550b50	ldrh	w2, [x22]
0000000000550b54	ldur	x21, [x20, #-0x8]
0000000000550b58	mov	x0, sp
0000000000550b5c	mov	w1, #0x4
0000000000550b60	mov	w3, #0x5a7
0000000000550b64	mov	w4, #-0x1
0000000000550b68	mov	w5, #0x0
0000000000550b6c	bl	__ZN16ScreenParametersC1E11mstFileTypetiij
0000000000550b70	add	x0, sp, #0x50
0000000000550b74	mov	x3, sp
0000000000550b78	sub	x4, x29, #0x40
0000000000550b7c	mov	x1, x21
0000000000550b80	mov	w2, #0x0
0000000000550b84	mov	w5, #0x0
0000000000550b88	mov	x6, #0x0
0000000000550b8c	mov	x7, #0x0
0000000000550b90	bl	__ZN8ccScreenC1ERK20ccMoleculeOrReactionNS_9QueryFlagERK16ScreenParametersRK15ccSearchOptionsNS_11ScreenFlagsEP10ScreenStatP9csTimeout
0000000000550b94	mov	x0, sp
0000000000550b98	bl	__ZN16ScreenParametersD1Ev
0000000000550b9c	add	x0, sp, #0x50
0000000000550ba0	bl	__ZNK8ccScreen9GetBitsetEv
0000000000550ba4	mov	x1, x0
0000000000550ba8	mov	x0, x20
0000000000550bac	bl	__ZN5ccSetaSERKS_
0000000000550bb0	add	x0, sp, #0x50
0000000000550bb4	bl	__ZN8ccScreenD1Ev
0000000000550bb8	b	0x550bc4
0000000000550bbc	mov	x0, x20
0000000000550bc0	bl	__ZN5ccSet5clearEv
0000000000550bc4	ldr	x8, [x19, #0x8]
0000000000550bc8	add	x9, x20, #0x58
0000000000550bcc	add	x20, x20, #0x180
0000000000550bd0	cmp	x9, x8
0000000000550bd4	b.ne	0x550b30
0000000000550bd8	ldp	x29, x30, [sp, #0xb0]
0000000000550bdc	ldp	x20, x19, [sp, #0xa0]
0000000000550be0	ldp	x22, x21, [sp, #0x90]
0000000000550be4	add	sp, sp, #0xc0
0000000000550be8	ret
0000000000550bec	mov	x19, x0
0000000000550bf0	mov	x0, sp
0000000000550bf4	bl	__ZN16ScreenParametersD1Ev
0000000000550bf8	b	0x550c08
0000000000550bfc	mov	x19, x0
0000000000550c00	add	x0, sp, #0x50
0000000000550c04	bl	__ZN8ccScreenD1Ev
0000000000550c08	mov	x0, x19
0000000000550c0c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Clipper_Rga::AssignUnusedLabel()`

- **符号原名**：`__ZN11Clipper_Rga17AssignUnusedLabelEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：62 行

```asm
000000000054f9a4	sub	sp, sp, #0x60
000000000054f9a8	stp	x22, x21, [sp, #0x30]
000000000054f9ac	stp	x20, x19, [sp, #0x40]
000000000054f9b0	stp	x29, x30, [sp, #0x50]
000000000054f9b4	add	x29, sp, #0x50
000000000054f9b8	mov	x19, x8
000000000054f9bc	ldr	x20, [x0, #0x30]
000000000054f9c0	stp	xzr, xzr, [x8, #0x8]
000000000054f9c4	str	xzr, [x8]
000000000054f9c8	mov	w21, #0x1
000000000054f9cc	adrp	x22, 966 ; 0x915000
000000000054f9d0	add	x22, x22, #0x3cf ; literal pool for: "R"
000000000054f9d4	mov	x0, sp
000000000054f9d8	mov	x1, x22
000000000054f9dc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000054f9e0	add	x8, sp, #0x18
000000000054f9e4	mov	x0, sp
000000000054f9e8	mov	x1, x21
000000000054f9ec	bl	__ZN8ccRGroup15SynthesizeLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEi
000000000054f9f0	ldrsb	w8, [x19, #0x17]
000000000054f9f4	tbz	w8, #0x1f, 0x54fa00
000000000054f9f8	ldr	x0, [x19]
000000000054f9fc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054fa00	ldur	q0, [sp, #0x18]
000000000054fa04	str	q0, [x19]
000000000054fa08	ldr	x8, [sp, #0x28]
000000000054fa0c	str	x8, [x19, #0x10]
000000000054fa10	strb	wzr, [sp, #0x2f]
000000000054fa14	strb	wzr, [sp, #0x18]
000000000054fa18	ldrsb	w8, [sp, #0x17]
000000000054fa1c	tbz	w8, #0x1f, 0x54fa28
000000000054fa20	ldr	x0, [sp]
000000000054fa24	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054fa28	mov	x0, x20
000000000054fa2c	mov	x1, x19
000000000054fa30	bl	__ZNK13ccRGroupTable15LabelToInternalERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000054fa34	add	w21, w21, #0x1
000000000054fa38	cmn	w0, #0x1
000000000054fa3c	b.ne	0x54f9d4
000000000054fa40	mov	x0, x20
000000000054fa44	mov	x1, x19
000000000054fa48	bl	__ZN13ccRGroupTable18FindOrCreateRGroupERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000054fa4c	ldp	x29, x30, [sp, #0x50]
000000000054fa50	ldp	x20, x19, [sp, #0x40]
000000000054fa54	ldp	x22, x21, [sp, #0x30]
000000000054fa58	add	sp, sp, #0x60
000000000054fa5c	ret
000000000054fa60	b	0x54fa80
000000000054fa64	b	0x54fa80
000000000054fa68	mov	x20, x0
000000000054fa6c	ldrsb	w8, [sp, #0x17]
000000000054fa70	tbz	w8, #0x1f, 0x54fa84
000000000054fa74	ldr	x0, [sp]
000000000054fa78	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054fa7c	b	0x54fa84
000000000054fa80	mov	x20, x0
000000000054fa84	ldrsb	w8, [x19, #0x17]
000000000054fa88	tbz	w8, #0x1f, 0x54fa94
000000000054fa8c	ldr	x0, [x19]
000000000054fa90	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054fa94	mov	x0, x20
000000000054fa98	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Clipper_Rga::NotePreexistingR(int, int)`

- **符号原名**：`__ZN11Clipper_Rga16NotePreexistingREii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：52 行

```asm
000000000054dfe0	sub	sp, sp, #0x50
000000000054dfe4	stp	x22, x21, [sp, #0x20]
000000000054dfe8	stp	x20, x19, [sp, #0x30]
000000000054dfec	stp	x29, x30, [sp, #0x40]
000000000054dff0	add	x29, sp, #0x40
000000000054dff4	mov	x19, x2
000000000054dff8	mov	x20, x0
000000000054dffc	ldr	x21, [x0, #0x30]
000000000054e000	ldr	x8, [x0, #0x2c8]
000000000054e004	ldr	x0, [x8, w1, sxtw #3]
000000000054e008	bl	__ZNK6ccAtom8GetLabelEv
000000000054e00c	mov	x1, x0
000000000054e010	mov	x0, x21
000000000054e014	bl	__ZNK13ccRGroupTable15LabelToInternalERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000054e018	ldr	x8, [x20, #0x3f8]
000000000054e01c	ldr	x10, [x20, #0x3f0]
000000000054e020	subs	x9, x8, x10
000000000054e024	b.eq	0x54e06c
000000000054e028	mov	x8, #0x0
000000000054e02c	mov	x11, #-0x5555555555555556
000000000054e030	movk	x11, #0xaaab
000000000054e034	movk	x11, #0x2aaa, lsl #48
000000000054e038	smulh	x9, x9, x11
000000000054e03c	asr	x11, x9, #5
000000000054e040	add	x9, x11, x9, lsr #63
000000000054e044	cmp	x9, #0x1
000000000054e048	csinc	x9, x9, xzr, hi
000000000054e04c	add	x10, x10, #0x78
000000000054e050	ldr	w11, [x10]
000000000054e054	cmp	w11, w0
000000000054e058	b.eq	0x54e070
000000000054e05c	add	x8, x8, #0x1
000000000054e060	add	x10, x10, #0xc0
000000000054e064	cmp	x9, x8
000000000054e068	b.ne	0x54e050
000000000054e06c	mov	w8, #0x0
000000000054e070	str	w8, [sp, #0xc]
000000000054e074	add	x0, x20, #0x6e8
000000000054e078	add	x8, sp, #0xc
000000000054e07c	str	x8, [sp, #0x18]
000000000054e080	adrp	x2, 1110 ; 0x9a4000
000000000054e084	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000054e088	add	x1, sp, #0xc
000000000054e08c	add	x3, sp, #0x18
000000000054e090	add	x4, sp, #0x10
000000000054e094	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000054e098	str	w19, [x0, #0x20]
000000000054e09c	ldp	x29, x30, [sp, #0x40]
000000000054e0a0	ldp	x20, x19, [sp, #0x30]
000000000054e0a4	ldp	x22, x21, [sp, #0x20]
000000000054e0a8	add	sp, sp, #0x50
000000000054e0ac	ret
```

### `Clipper_Rga::ImplicitSubstituentInfo::IsMissing(unsigned int, int) const`

- **符号原名**：`__ZNK11Clipper_Rga23ImplicitSubstituentInfo9IsMissingEji`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：50 行

```asm
0000000000550c8c	sub	sp, sp, #0x40
0000000000550c90	stp	x20, x19, [sp, #0x20]
0000000000550c94	stp	x29, x30, [sp, #0x30]
0000000000550c98	add	x29, sp, #0x30
0000000000550c9c	ldr	x9, [x0, #0x8]!
0000000000550ca0	cbz	x9, 0x550cdc
0000000000550ca4	mov	x19, x2
0000000000550ca8	mov	x8, x0
0000000000550cac	ldr	w10, [x9, #0x20]
0000000000550cb0	add	x11, x9, #0x8
0000000000550cb4	cmp	w10, w1
0000000000550cb8	csel	x10, x11, x9, lo
0000000000550cbc	csel	x8, x8, x9, lo
0000000000550cc0	ldr	x9, [x10]
0000000000550cc4	cbnz	x9, 0x550cac
0000000000550cc8	cmp	x8, x0
0000000000550ccc	b.eq	0x550cdc
0000000000550cd0	ldr	w9, [x8, #0x20]
0000000000550cd4	cmp	w9, w1
0000000000550cd8	b.ls	0x550cf4
0000000000550cdc	mov	w19, #0x0
0000000000550ce0	mov	x0, x19
0000000000550ce4	ldp	x29, x30, [sp, #0x30]
0000000000550ce8	ldp	x20, x19, [sp, #0x20]
0000000000550cec	add	sp, sp, #0x40
0000000000550cf0	ret
0000000000550cf4	stp	xzr, xzr, [sp, #0x8]
0000000000550cf8	str	xzr, [sp, #0x18]
0000000000550cfc	ldp	x1, x2, [x8, #0x28]
0000000000550d00	sub	x8, x2, x1
0000000000550d04	asr	x3, x8, #2
0000000000550d08	add	x0, sp, #0x8
0000000000550d0c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
0000000000550d10	ldp	x0, x8, [sp, #0x8]
0000000000550d14	mov	x9, x0
0000000000550d18	cmp	x0, x8
0000000000550d1c	b.eq	0x550d3c
0000000000550d20	ldr	w10, [x9]
0000000000550d24	cmp	w10, w19
0000000000550d28	b.eq	0x550d3c
0000000000550d2c	add	x9, x9, #0x4
0000000000550d30	cmp	x9, x8
0000000000550d34	b.ne	0x550d20
0000000000550d38	mov	x9, x8
0000000000550d3c	cmp	x9, x8
0000000000550d40	cset	w19, ne
0000000000550d44	cbz	x0, 0x550ce0
0000000000550d48	str	x0, [sp, #0x10]
0000000000550d4c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000550d50	b	0x550ce0
```

### `Clipper_Rga::ConstructTrialPatternAndFingerprint(AbasHitMap const&, unsigned int, Clipper_Rga::Pattern&)`

- **符号原名**：`__ZN11Clipper_Rga35ConstructTrialPatternAndFingerprintERK10AbasHitMapjRNS_7PatternE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：33 行

```asm
00000000005507fc	stp	x24, x23, [sp, #-0x40]!
0000000000550800	stp	x22, x21, [sp, #0x10]
0000000000550804	stp	x20, x19, [sp, #0x20]
0000000000550808	stp	x29, x30, [sp, #0x30]
000000000055080c	add	x29, sp, #0x30
0000000000550810	mov	x19, x3
0000000000550814	mov	x20, x2
0000000000550818	mov	x21, x1
000000000055081c	mov	x22, x0
0000000000550820	add	x0, x0, #0x6e8
0000000000550824	add	x23, x22, #0x6f0
0000000000550828	ldr	x1, [x22, #0x6f0]
000000000055082c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000550830	str	x23, [x22, #0x6e8]
0000000000550834	str	xzr, [x22, #0x6f8]
0000000000550838	str	xzr, [x22, #0x6f0]
000000000055083c	mov	x0, x22
0000000000550840	mov	x1, x21
0000000000550844	mov	x2, x19
0000000000550848	mov	x3, x20
000000000055084c	bl	__ZN11Clipper_Rga16ConstructRawClipERK10AbasHitMapR12RawClipGroupj
0000000000550850	cbz	w0, 0x55086c
0000000000550854	mov	x0, x19
0000000000550858	ldp	x29, x30, [sp, #0x30]
000000000055085c	ldp	x20, x19, [sp, #0x20]
0000000000550860	ldp	x22, x21, [sp, #0x10]
0000000000550864	ldp	x24, x23, [sp], #0x40
0000000000550868	b	__ZN11Clipper_Rga7Pattern15CalcFingerprintEv
000000000055086c	ldp	x29, x30, [sp, #0x30]
0000000000550870	ldp	x20, x19, [sp, #0x20]
0000000000550874	ldp	x22, x21, [sp, #0x10]
0000000000550878	ldp	x24, x23, [sp], #0x40
000000000055087c	ret
```

### `Clipper_Rga::FindUsedRGroup_FromVariable_T(int)`

- **符号原名**：`__ZN11Clipper_Rga29FindUsedRGroup_FromVariable_TEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：31 行

```asm
0000000000550c10	ldr	x9, [x0, #0x6e8]
0000000000550c14	add	x8, x0, #0x6f0
0000000000550c18	cmp	x9, x8
0000000000550c1c	b.eq	0x550c68
0000000000550c20	ldr	w10, [x9, #0x20]
0000000000550c24	cmp	w10, w1
0000000000550c28	b.eq	0x550c68
0000000000550c2c	ldr	x11, [x9, #0x8]
0000000000550c30	cbz	x11, 0x550c44
0000000000550c34	mov	x10, x11
0000000000550c38	ldr	x11, [x11]
0000000000550c3c	cbnz	x11, 0x550c34
0000000000550c40	b	0x550c58
0000000000550c44	ldr	x10, [x9, #0x10]
0000000000550c48	ldr	x11, [x10]
0000000000550c4c	cmp	x11, x9
0000000000550c50	mov	x9, x10
0000000000550c54	b.ne	0x550c44
0000000000550c58	mov	x9, x10
0000000000550c5c	cmp	x10, x8
0000000000550c60	b.ne	0x550c20
0000000000550c64	b	0x550c84
0000000000550c68	cmp	x9, x8
0000000000550c6c	b.eq	0x550c84
0000000000550c70	ldrsw	x8, [x9, #0x1c]
0000000000550c74	ldr	x9, [x0, #0x3f0]
0000000000550c78	mov	w10, #0xc0
0000000000550c7c	smaddl	x0, w8, w10, x9
0000000000550c80	ret
0000000000550c84	mov	x0, #0x0
0000000000550c88	ret
```

### `Clipper_Rga::ImplicitSubstituentInfo::IncrementRGCountForTag(unsigned int, int)`

- **符号原名**：`__ZN11Clipper_Rga23ImplicitSubstituentInfo22IncrementRGCountForTagEji`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
000000000054b73c	sub	sp, sp, #0x40
000000000054b740	stp	x20, x19, [sp, #0x20]
000000000054b744	stp	x29, x30, [sp, #0x30]
000000000054b748	add	x29, sp, #0x30
000000000054b74c	stp	w2, w1, [sp, #0x8]
000000000054b750	add	x0, x0, #0x18
000000000054b754	add	x8, sp, #0xc
000000000054b758	str	x8, [sp, #0x18]
000000000054b75c	adrp	x19, 1113 ; 0x9a4000
000000000054b760	ldr	x19, [x19, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000054b764	add	x1, sp, #0xc
000000000054b768	add	x3, sp, #0x18
000000000054b76c	add	x4, sp, #0x10
000000000054b770	mov	x2, x19
000000000054b774	bl	__ZNSt3__16__treeINS_12__value_typeIjNS_3mapIiN11Clipper_Rga23ImplicitSubstituentInfo11PerAtomInfoENS_4lessIiEENS_9allocatorINS_4pairIKiS5_EEEEEEEENS_19__map_value_compareIjSE_NS6_IjEELb1EEENS8_ISE_EEE25__emplace_unique_key_argsIjJRKNS_21piecewise_construct_tENS_5tupleIJRKjEEENSO_IJEEEEEENS9_INS_15__tree_iteratorISE_PNS_11__tree_nodeISE_PvEElEEbEERKT_DpOT0_
000000000054b778	add	x0, x0, #0x28
000000000054b77c	add	x8, sp, #0x8
000000000054b780	str	x8, [sp, #0x18]
000000000054b784	add	x1, sp, #0x8
000000000054b788	add	x3, sp, #0x18
000000000054b78c	add	x4, sp, #0x10
000000000054b790	mov	x2, x19
000000000054b794	bl	__ZNSt3__16__treeINS_12__value_typeIiN11Clipper_Rga23ImplicitSubstituentInfo11PerAtomInfoEEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000054b798	ldr	w8, [x0, #0x24]
000000000054b79c	add	w8, w8, #0x1
000000000054b7a0	str	w8, [x0, #0x24]
000000000054b7a4	ldp	x29, x30, [sp, #0x30]
000000000054b7a8	ldp	x20, x19, [sp, #0x20]
000000000054b7ac	add	sp, sp, #0x40
000000000054b7b0	ret
```

### `Clipper_Rga::ImplicitSubstituentInfo::SetProcessedFlag(unsigned int, int)`

- **符号原名**：`__ZN11Clipper_Rga23ImplicitSubstituentInfo16SetProcessedFlagEji`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
000000000054e0b0	sub	sp, sp, #0x40
000000000054e0b4	stp	x20, x19, [sp, #0x20]
000000000054e0b8	stp	x29, x30, [sp, #0x30]
000000000054e0bc	add	x29, sp, #0x30
000000000054e0c0	stp	w2, w1, [sp, #0x8]
000000000054e0c4	add	x0, x0, #0x18
000000000054e0c8	add	x8, sp, #0xc
000000000054e0cc	str	x8, [sp, #0x18]
000000000054e0d0	adrp	x19, 1110 ; 0x9a4000
000000000054e0d4	ldr	x19, [x19, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000054e0d8	add	x1, sp, #0xc
000000000054e0dc	add	x3, sp, #0x18
000000000054e0e0	add	x4, sp, #0x10
000000000054e0e4	mov	x2, x19
000000000054e0e8	bl	__ZNSt3__16__treeINS_12__value_typeIjNS_3mapIiN11Clipper_Rga23ImplicitSubstituentInfo11PerAtomInfoENS_4lessIiEENS_9allocatorINS_4pairIKiS5_EEEEEEEENS_19__map_value_compareIjSE_NS6_IjEELb1EEENS8_ISE_EEE25__emplace_unique_key_argsIjJRKNS_21piecewise_construct_tENS_5tupleIJRKjEEENSO_IJEEEEEENS9_INS_15__tree_iteratorISE_PNS_11__tree_nodeISE_PvEElEEbEERKT_DpOT0_
000000000054e0ec	add	x0, x0, #0x28
000000000054e0f0	add	x8, sp, #0x8
000000000054e0f4	str	x8, [sp, #0x18]
000000000054e0f8	add	x1, sp, #0x8
000000000054e0fc	add	x3, sp, #0x18
000000000054e100	add	x4, sp, #0x10
000000000054e104	mov	x2, x19
000000000054e108	bl	__ZNSt3__16__treeINS_12__value_typeIiN11Clipper_Rga23ImplicitSubstituentInfo11PerAtomInfoEEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000054e10c	mov	w8, #0x1
000000000054e110	strb	w8, [x0, #0x28]
000000000054e114	ldp	x29, x30, [sp, #0x30]
000000000054e118	ldp	x20, x19, [sp, #0x20]
000000000054e11c	add	sp, sp, #0x40
000000000054e120	ret
```

### `Clipper_Rga::ImplicitSubstituentInfo::SetNumImplicitH(unsigned int, int, int)`

- **符号原名**：`__ZN11Clipper_Rga23ImplicitSubstituentInfo15SetNumImplicitHEjii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
000000000054e6b4	sub	sp, sp, #0x40
000000000054e6b8	stp	x20, x19, [sp, #0x20]
000000000054e6bc	stp	x29, x30, [sp, #0x30]
000000000054e6c0	add	x29, sp, #0x30
000000000054e6c4	mov	x19, x3
000000000054e6c8	stp	w2, w1, [sp, #0x8]
000000000054e6cc	add	x0, x0, #0x18
000000000054e6d0	add	x8, sp, #0xc
000000000054e6d4	str	x8, [sp, #0x18]
000000000054e6d8	adrp	x20, 1110 ; 0x9a4000
000000000054e6dc	ldr	x20, [x20, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000054e6e0	add	x1, sp, #0xc
000000000054e6e4	add	x3, sp, #0x18
000000000054e6e8	add	x4, sp, #0x10
000000000054e6ec	mov	x2, x20
000000000054e6f0	bl	__ZNSt3__16__treeINS_12__value_typeIjNS_3mapIiN11Clipper_Rga23ImplicitSubstituentInfo11PerAtomInfoENS_4lessIiEENS_9allocatorINS_4pairIKiS5_EEEEEEEENS_19__map_value_compareIjSE_NS6_IjEELb1EEENS8_ISE_EEE25__emplace_unique_key_argsIjJRKNS_21piecewise_construct_tENS_5tupleIJRKjEEENSO_IJEEEEEENS9_INS_15__tree_iteratorISE_PNS_11__tree_nodeISE_PvEElEEbEERKT_DpOT0_
000000000054e6f4	add	x0, x0, #0x28
000000000054e6f8	add	x8, sp, #0x8
000000000054e6fc	str	x8, [sp, #0x18]
000000000054e700	add	x1, sp, #0x8
000000000054e704	add	x3, sp, #0x18
000000000054e708	add	x4, sp, #0x10
000000000054e70c	mov	x2, x20
000000000054e710	bl	__ZNSt3__16__treeINS_12__value_typeIiN11Clipper_Rga23ImplicitSubstituentInfo11PerAtomInfoEEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000054e714	str	w19, [x0, #0x20]
000000000054e718	ldp	x29, x30, [sp, #0x30]
000000000054e71c	ldp	x20, x19, [sp, #0x20]
000000000054e720	add	sp, sp, #0x40
000000000054e724	ret
```

### `Clipper_Rga::Pattern::~Pattern()`

- **符号原名**：`__ZN11Clipper_Rga7PatternD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
000000000054faf8	sub	sp, sp, #0x30
000000000054fafc	stp	x20, x19, [sp, #0x10]
000000000054fb00	stp	x29, x30, [sp, #0x20]
000000000054fb04	add	x29, sp, #0x20
000000000054fb08	mov	x19, x0
000000000054fb0c	add	x0, x0, #0x280
000000000054fb10	bl	__ZN5ccSetD1Ev
000000000054fb14	add	x0, x19, #0x228
000000000054fb18	bl	__ZN5ccSetD1Ev
000000000054fb1c	add	x0, x19, #0x1d0
000000000054fb20	bl	__ZN5ccSetD1Ev
000000000054fb24	add	x0, x19, #0x178
000000000054fb28	bl	__ZN5ccSetD1Ev
000000000054fb2c	add	x0, x19, #0x120
000000000054fb30	bl	__ZN5ccSetD1Ev
000000000054fb34	add	x0, x19, #0xc8
000000000054fb38	bl	__ZN5ccSetD1Ev
000000000054fb3c	add	x0, x19, #0x70
000000000054fb40	bl	__ZN5ccSetD1Ev
000000000054fb44	add	x0, x19, #0x18
000000000054fb48	bl	__ZN5ccSetD1Ev
000000000054fb4c	str	x19, [sp, #0x8]
000000000054fb50	add	x0, sp, #0x8
000000000054fb54	bl	__ZNSt3__16vectorI9ClipClumpNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000054fb58	mov	x0, x19
000000000054fb5c	ldp	x29, x30, [sp, #0x20]
000000000054fb60	ldp	x20, x19, [sp, #0x10]
000000000054fb64	add	sp, sp, #0x30
000000000054fb68	ret
```

### `Clipper_Rga::ImplicitSubstituentInfo::~ImplicitSubstituentInfo()`

- **符号原名**：`__ZN11Clipper_Rga23ImplicitSubstituentInfoD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
000000000054fb6c	stp	x20, x19, [sp, #-0x20]!
000000000054fb70	stp	x29, x30, [sp, #0x10]
000000000054fb74	add	x29, sp, #0x10
000000000054fb78	mov	x19, x0
000000000054fb7c	add	x0, x0, #0x18
000000000054fb80	ldr	x1, [x19, #0x20]
000000000054fb84	bl	__ZNSt3__16__treeINS_12__value_typeIjNS_3mapIiN11Clipper_Rga23ImplicitSubstituentInfo11PerAtomInfoENS_4lessIiEENS_9allocatorINS_4pairIKiS5_EEEEEEEENS_19__map_value_compareIjSE_NS6_IjEELb1EEENS8_ISE_EEE7destroyEPNS_11__tree_nodeISE_PvEE
000000000054fb88	ldr	x1, [x19, #0x8]
000000000054fb8c	mov	x0, x19
000000000054fb90	bl	__ZNSt3__16__treeINS_12__value_typeIjNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIjS6_NS_4lessIjEELb1EEENS3_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
000000000054fb94	mov	x0, x19
000000000054fb98	ldp	x29, x30, [sp, #0x10]
000000000054fb9c	ldp	x20, x19, [sp], #0x20
000000000054fba0	ret
```

