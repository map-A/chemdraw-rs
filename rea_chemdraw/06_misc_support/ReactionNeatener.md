# 类反汇编规范：`ReactionNeatener`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：32

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ReactionNeatener::~ReactionNeatener()` | 27 | Medium |
| `ReactionNeatener::RxnPart::RxnPart(CDObjectSet<CDObject> const&, cs::RectTemplate<double> const&)` | 12 | Medium |
| `ReactionNeatener::RxnPart::RxnPart(CDObjectSet<CDObject> const&, cs::RectTemplate<double> const&)` | 12 | Medium |
| `ReactionNeatener::ReactionNeatener()` | 19 | Medium |
| `ReactionNeatener::ReactionNeatener()` | 19 | Medium |
| `ReactionNeatener::WillAddPlusses() const` | 2 | Trivial/Inline |
| `ReactionNeatener::SetAddPlusses(bool)` | 2 | Trivial/Inline |
| `ReactionNeatener::GetMinReagentSeparation() const` | 2 | Trivial/Inline |
| `ReactionNeatener::SetMinReagentSeparation(double)` | 2 | Trivial/Inline |
| `ReactionNeatener::WillTryToReposition() const` | 2 | Trivial/Inline |
| `ReactionNeatener::SetWillTryToReposition(bool)` | 2 | Trivial/Inline |
| `ReactionNeatener::IsNeatenable(CdSelection const&) const` | 219 | Complex |
| `ReactionNeatener::Neaten(CdSelection const&)` | 134 | Complex |
| `ReactionNeatener::StraightenReaction()` | 1195 | Complex |
| `ReactionNeatener::WrapWithBracketRelocation(CdSelection const&)` | 23 | Medium |
| `ReactionNeatener::Neaten(RxnScheme const&)` | 96 | Complex |
| `ReactionNeatener::Wrap()` | 208 | Complex |
| `ReactionNeatener::NeatenByMapping(CdSelection const&)` | 525 | Complex |
| `ReactionNeatener::MayWrapIfLinearized(RxnReactionStep const&, double, double) const` | 79 | Complex |
| `ReactionNeatener::StraightenObjectsOnLeftSideOfArrow(RxnReactionStep const&, double)` | 182 | Complex |
| `ReactionNeatener::StraightenObjectsOnRightSideOfArrow(RxnReactionStep const&, double)` | 194 | Complex |
| `ReactionNeatener::VerticallyAlignToLeftOfPositionWithObject(CDObject&, cs::PointTemplate3D<double> const&, RxnReactionStep const&, double)` | 101 | Complex |
| `ReactionNeatener::CreateNextPlus(CDObject const&, CDObject const&, RxnReactionStep const&)` | 72 | Complex |
| `ReactionNeatener::VerticallAlignToRightOfPositionWithObject(CDObject&, cs::PointTemplate3D<double> const&, RxnReactionStep const&, double)` | 115 | Complex |
| `ReactionNeatener::TestWrapToWidth(double, cs::RectTemplate<double>&, bool, int*)` | 216 | Complex |
| `ReactionNeatener::ScoreFitToBox(cs::RectTemplate<double> const&, cs::RectTemplate<double> const&, int)` | 36 | Complex |
| `ReactionNeatener::WrapToBox(cs::RectTemplate<double> const&)` | 108 | Complex |
| `ReactionNeatener::WrapToWidth(double)` | 54 | Complex |
| `ReactionNeatener::GetLimitRect() const` | 16 | Medium |
| `ReactionNeatener::WillWrapToBox() const` | 2 | Trivial/Inline |
| `ReactionNeatener::GetPage() const` | 91 | Complex |
| `ReactionNeatener::RxnPart* std::__1::__uninitialized_allocator_move_if_noexcept[abi:ue170006]<std::__1::allocator<ReactionNeatener::RxnPart>, ReactionNeatener::RxnPart*, ReactionNeatener::RxnPart*, ReactionNeatener::RxnPart*>(std::__1::allocator<ReactionNeatener::RxnPart>&, ReactionNeatener::RxnPart*, ReactionNeatener::RxnPart*, ReactionNeatener::RxnPart*)` | 44 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ReactionNeatener::StraightenReaction()`

- **符号原名**：`__ZN16ReactionNeatener18StraightenReactionEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：1195 行

```asm
00000000000d8410	stp	d15, d14, [sp, #-0xa0]!
00000000000d8414	stp	d13, d12, [sp, #0x10]
00000000000d8418	stp	d11, d10, [sp, #0x20]
00000000000d841c	stp	d9, d8, [sp, #0x30]
00000000000d8420	stp	x28, x27, [sp, #0x40]
00000000000d8424	stp	x26, x25, [sp, #0x50]
00000000000d8428	stp	x24, x23, [sp, #0x60]
00000000000d842c	stp	x22, x21, [sp, #0x70]
00000000000d8430	stp	x20, x19, [sp, #0x80]
00000000000d8434	stp	x29, x30, [sp, #0x90]
00000000000d8438	add	x29, sp, #0x90
00000000000d843c	sub	sp, sp, #0x190
00000000000d8440	ldp	x26, x8, [x0, #0x10]
00000000000d8444	cmp	x26, x8
00000000000d8448	b.eq	0xd94fc
00000000000d844c	ldp	x8, x9, [x26, #0x8]
00000000000d8450	cmp	x8, x9
00000000000d8454	b.eq	0xd94fc
00000000000d8458	mov	x25, x0
00000000000d845c	add	x8, sp, #0x100
00000000000d8460	add	x8, x8, #0x8
00000000000d8464	stp	xzr, xzr, [sp, #0x108]
00000000000d8468	str	x8, [sp, #0x100]
00000000000d846c	mov	x20, x0
00000000000d8470	ldr	x24, [x20, #0x40]!
00000000000d8474	add	x19, x20, #0x8
00000000000d8478	cmp	x24, x19
00000000000d847c	b.eq	0xd84fc
00000000000d8480	adrp	x21, 1467 ; 0x693000
00000000000d8484	add	x21, x21, #0x818
00000000000d8488	adrp	x22, 1483 ; 0x6a3000
00000000000d848c	add	x22, x22, #0xc78
00000000000d8490	ldr	x23, [x24, #0x20]
00000000000d8494	cbz	x23, 0xd84c4
00000000000d8498	mov	x0, x23
00000000000d849c	mov	x1, x21
00000000000d84a0	mov	x2, x22
00000000000d84a4	mov	x3, #0x0
00000000000d84a8	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000000d84ac	cbz	x0, 0xd84c4
00000000000d84b0	str	x23, [sp, #0x78]
00000000000d84b4	add	x0, sp, #0x100
00000000000d84b8	add	x1, sp, #0x78
00000000000d84bc	add	x2, sp, #0x78
00000000000d84c0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000d84c4	ldr	x9, [x24, #0x8]
00000000000d84c8	cbz	x9, 0xd84dc
00000000000d84cc	mov	x8, x9
00000000000d84d0	ldr	x9, [x9]
00000000000d84d4	cbnz	x9, 0xd84cc
00000000000d84d8	b	0xd84f0
00000000000d84dc	ldr	x8, [x24, #0x10]
00000000000d84e0	ldr	x9, [x8]
00000000000d84e4	cmp	x9, x24
00000000000d84e8	mov	x24, x8
00000000000d84ec	b.ne	0xd84dc
00000000000d84f0	mov	x24, x8
00000000000d84f4	cmp	x8, x19
00000000000d84f8	b.ne	0xd8490
00000000000d84fc	add	x1, sp, #0x100
00000000000d8500	mov	x0, x20
00000000000d8504	bl	0x573688 ; symbol stub for: __ZN11CDObjectSetI8CDObjectE8SubtractERKS1_
00000000000d8508	ldr	x8, [x20]
00000000000d850c	ldr	x8, [x8, #0x20]
00000000000d8510	ldr	x0, [x8, #0x70]
00000000000d8514	mov	w1, #0x805
00000000000d8518	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
00000000000d851c	bl	__ZNK9CDVariant8AsDoubleEv
00000000000d8520	fmov	d8, d0
00000000000d8524	ldr	x8, [x20]
00000000000d8528	ldr	x8, [x8, #0x20]
00000000000d852c	ldr	x0, [x8, #0x70]
00000000000d8530	mov	w1, #0x81d
00000000000d8534	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
00000000000d8538	bl	__ZNK9CDVariant8AsDoubleEv
00000000000d853c	adrp	x8, 1522 ; 0x6ca000
00000000000d8540	add	x8, x8, #0xb18
00000000000d8544	ldr	d1, [x8]
00000000000d8548	fdiv	d0, d0, d1
00000000000d854c	fmov	d1, #15.00000000
00000000000d8550	fmul	d0, d0, d1
00000000000d8554	fadd	d0, d0, d0
00000000000d8558	ldr	d1, [x25, #0x8]
00000000000d855c	fcmp	d8, d0
00000000000d8560	fcsel	d0, d0, d8, mi
00000000000d8564	fcmp	d0, d1
00000000000d8568	fcsel	d0, d1, d0, mi
00000000000d856c	ldp	x20, x8, [x26, #0x8]
00000000000d8570	cmp	x20, x8
00000000000d8574	b.eq	0xd94f0
00000000000d8578	fmov	d1, #2.00000000
00000000000d857c	fadd	d0, d0, d1
00000000000d8580	fmov	d2, #0.50000000
00000000000d8584	str	d0, [sp, #0x60]
00000000000d8588	fmul	d15, d0, d2
00000000000d858c	fmul	d9, d15, d2
00000000000d8590	ldr	x8, [x20, #0xd8]
00000000000d8594	ldr	d0, [x8, #0x1a8]
00000000000d8598	ldr	d1, [x8, #0x1c0]
00000000000d859c	fadd	d0, d0, d1
00000000000d85a0	fmul	d0, d0, d2
00000000000d85a4	str	d0, [sp, #0x48]
00000000000d85a8	add	x8, sp, #0xe8
00000000000d85ac	add	x9, x8, #0x8
00000000000d85b0	add	x8, sp, #0xd0
00000000000d85b4	add	x8, x8, #0x8
00000000000d85b8	stp	x8, x9, [sp, #0x10]
00000000000d85bc	sub	x8, x29, #0xd8
00000000000d85c0	add	x19, x8, #0x8
00000000000d85c4	add	x8, sp, #0x78
00000000000d85c8	add	x8, x8, #0x8
00000000000d85cc	str	x8, [sp, #0x68]
00000000000d85d0	add	x8, sp, #0x118
00000000000d85d4	add	x24, x8, #0x8
00000000000d85d8	add	x8, x25, #0x28
00000000000d85dc	str	x8, [sp, #0x8]
00000000000d85e0	adrp	x22, 1467 ; 0x693000
00000000000d85e4	add	x22, x22, #0x818
00000000000d85e8	movi	d0, #0000000000000000
00000000000d85ec	str	d0, [sp, #0x28]
00000000000d85f0	str	x26, [sp, #0x20]
00000000000d85f4	str	d15, [sp, #0x70]
00000000000d85f8	str	x25, [sp]
00000000000d85fc	ldr	x8, [sp, #0x18]
00000000000d8600	stp	xzr, xzr, [x8]
00000000000d8604	str	x8, [sp, #0xe8]
00000000000d8608	mov	x27, x20
00000000000d860c	ldr	x8, [x27, #0xd8]!
00000000000d8610	str	x8, [sp, #0x78]
00000000000d8614	add	x0, sp, #0xe8
00000000000d8618	add	x1, sp, #0x78
00000000000d861c	add	x2, sp, #0x78
00000000000d8620	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000d8624	ldr	x0, [x27]
00000000000d8628	ldr	d0, [x0, #0x1a8]
00000000000d862c	ldr	d1, [sp, #0x48]
00000000000d8630	fcmp	d0, d1
00000000000d8634	b.ne	0xd8648
00000000000d8638	ldr	d0, [x0, #0x1c0]
00000000000d863c	ldr	d1, [sp, #0x48]
00000000000d8640	fcmp	d0, d1
00000000000d8644	b.eq	0xd8680
00000000000d8648	ldr	d0, [x0, #0x1a0]
00000000000d864c	ldp	d3, d2, [x0, #0x1b0]
00000000000d8650	ldr	d4, [x0, #0x1c8]
00000000000d8654	fadd	d0, d0, d2
00000000000d8658	fmov	d1, #0.50000000
00000000000d865c	fmul	d0, d0, d1
00000000000d8660	stur	d0, [x29, #-0xc0]
00000000000d8664	ldr	d1, [sp, #0x48]
00000000000d8668	stp	d1, d4, [x29, #-0xb8]
00000000000d866c	str	d0, [sp, #0x78]
00000000000d8670	stp	d1, d3, [sp, #0x80]
00000000000d8674	add	x1, sp, #0x78
00000000000d8678	sub	x2, x29, #0xc0
00000000000d867c	bl	__ZN7CDArrow14SetStartAndEndERKN2cs15PointTemplate3DIdEES4_
00000000000d8680	mov	x23, x22
00000000000d8684	ldr	x8, [sp, #0x10]
00000000000d8688	stp	xzr, xzr, [x8]
00000000000d868c	str	x8, [sp, #0xd0]
00000000000d8690	mov	x8, x20
00000000000d8694	ldr	x21, [x8, #0x60]!
00000000000d8698	str	x8, [sp, #0x40]
00000000000d869c	ldr	x22, [x8, #0x8]
00000000000d86a0	cmp	x21, x22
00000000000d86a4	b.eq	0xd86bc
00000000000d86a8	ldr	x0, [x21]
00000000000d86ac	add	x1, sp, #0xd0
00000000000d86b0	bl	__ZN12_GLOBAL__N_125AddObjectAndAllSubObjectsEP8CDObjectR11CDObjectSetIS0_E
00000000000d86b4	add	x21, x21, #0x8
00000000000d86b8	b	0xd86a0
00000000000d86bc	mov	x8, x20
00000000000d86c0	ldr	x21, [x8, #0x78]!
00000000000d86c4	str	x8, [sp, #0x50]
00000000000d86c8	ldr	x22, [x8, #0x8]
00000000000d86cc	cmp	x21, x22
00000000000d86d0	b.eq	0xd86e8
00000000000d86d4	ldr	x0, [x21]
00000000000d86d8	add	x1, sp, #0xd0
00000000000d86dc	bl	__ZN12_GLOBAL__N_125AddObjectAndAllSubObjectsEP8CDObjectR11CDObjectSetIS0_E
00000000000d86e0	add	x21, x21, #0x8
00000000000d86e4	b	0xd86cc
00000000000d86e8	add	x0, sp, #0xe8
00000000000d86ec	add	x1, sp, #0xd0
00000000000d86f0	bl	0x57367c ; symbol stub for: __ZN11CDObjectSetI8CDObjectE5UnionERKS1_
00000000000d86f4	ldr	x0, [sp, #0x40]
00000000000d86f8	fmov	d0, d15
00000000000d86fc	bl	__ZN12_GLOBAL__N_120GetTotalWidthOfItemsERKNSt3__16vectorIP8CDObjectNS0_9allocatorIS3_EEEEd
00000000000d8700	fmov	d11, d0
00000000000d8704	mov	x22, x23
00000000000d8708	ldr	x0, [sp, #0x50]
00000000000d870c	fmov	d0, d15
00000000000d8710	bl	__ZN12_GLOBAL__N_120GetTotalWidthOfItemsERKNSt3__16vectorIP8CDObjectNS0_9allocatorIS3_EEEEd
00000000000d8714	fmov	d8, d0
00000000000d8718	fcmp	d11, d0
00000000000d871c	fcsel	d0, d0, d11, mi
00000000000d8720	fmov	d1, #2.00000000
00000000000d8724	ldr	d2, [sp, #0x60]
00000000000d8728	fmadd	d12, d2, d1, d0
00000000000d872c	fcmp	d11, #0.0
00000000000d8730	str	x27, [sp, #0x38]
00000000000d8734	b.gt	0xd874c
00000000000d8738	fcmp	d8, #0.0
00000000000d873c	b.gt	0xd874c
00000000000d8740	str	wzr, [sp, #0x5c]
00000000000d8744	mov	w27, #0x0
00000000000d8748	b	0xd8780
00000000000d874c	mov	x0, x25
00000000000d8750	mov	x1, x20
00000000000d8754	ldr	d0, [sp, #0x60]
00000000000d8758	fmov	d1, d12
00000000000d875c	bl	__ZNK16ReactionNeatener19MayWrapIfLinearizedERK15RxnReactionStepdd
00000000000d8760	fcmp	d8, #0.0
00000000000d8764	cset	w8, gt
00000000000d8768	fcmp	d11, #0.0
00000000000d876c	cset	w9, gt
00000000000d8770	eor	w10, w0, #0x1
00000000000d8774	and	w9, w10, w9
00000000000d8778	str	w9, [sp, #0x5c]
00000000000d877c	and	w27, w10, w8
00000000000d8780	ldr	x8, [sp, #0xe0]
00000000000d8784	cbz	x8, 0xd88a0
00000000000d8788	stp	xzr, xzr, [sp, #0x78]
00000000000d878c	str	xzr, [sp, #0x88]
00000000000d8790	ldp	x9, x8, [x20, #0x60]
00000000000d8794	sub	x8, x8, x9
00000000000d8798	ldp	x10, x9, [x20, #0x78]
00000000000d879c	sub	x9, x9, x10
00000000000d87a0	asr	x9, x9, #3
00000000000d87a4	add	x1, x9, x8, asr #3
00000000000d87a8	add	x0, sp, #0x78
00000000000d87ac	bl	__ZNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEE7reserveEm
00000000000d87b0	ldr	x1, [sp, #0x80]
00000000000d87b4	ldp	x2, x3, [x20, #0x60]
00000000000d87b8	sub	x8, x3, x2
00000000000d87bc	asr	x4, x8, #3
00000000000d87c0	add	x0, sp, #0x78
00000000000d87c4	bl	__ZNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEE18__insert_with_sizeB8ue170006INS_11__wrap_iterIPKS2_EESA_EENS7_IPS2_EESA_T_T0_l
00000000000d87c8	ldr	x1, [sp, #0x80]
00000000000d87cc	ldp	x2, x3, [x20, #0x78]
00000000000d87d0	sub	x8, x3, x2
00000000000d87d4	asr	x4, x8, #3
00000000000d87d8	add	x0, sp, #0x78
00000000000d87dc	bl	__ZNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEE18__insert_with_sizeB8ue170006INS_11__wrap_iterIPKS2_EESA_EENS7_IPS2_EESA_T_T0_l
00000000000d87e0	ldp	x21, x22, [sp, #0x78]
00000000000d87e4	cmp	x21, x22
00000000000d87e8	b.eq	0xd8860
00000000000d87ec	ldr	x25, [x21]
00000000000d87f0	cbz	x25, 0xd884c
00000000000d87f4	mov	x0, x25
; ... (truncated 945 instructions)
```

### `ReactionNeatener::NeatenByMapping(CdSelection const&)`

- **符号原名**：`__ZN16ReactionNeatener15NeatenByMappingERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：525 行

```asm
00000000000d9cb4	stp	d9, d8, [sp, #-0x70]!
00000000000d9cb8	stp	x28, x27, [sp, #0x10]
00000000000d9cbc	stp	x26, x25, [sp, #0x20]
00000000000d9cc0	stp	x24, x23, [sp, #0x30]
00000000000d9cc4	stp	x22, x21, [sp, #0x40]
00000000000d9cc8	stp	x20, x19, [sp, #0x50]
00000000000d9ccc	stp	x29, x30, [sp, #0x60]
00000000000d9cd0	add	x29, sp, #0x60
00000000000d9cd4	sub	sp, sp, #0x550
00000000000d9cd8	mov	x27, x1
00000000000d9cdc	mov	x19, x0
00000000000d9ce0	bl	__ZNK16ReactionNeatener12IsNeatenableERK11CdSelection
00000000000d9ce4	cbz	w0, 0xda378
00000000000d9ce8	mov	x0, x27
00000000000d9cec	bl	__ZN12_GLOBAL__N_124IsReactionMappingEnabledERK11CdSelection
00000000000d9cf0	mov	x20, x0
00000000000d9cf4	tbnz	w0, #0x0, 0xd9d0c
00000000000d9cf8	mov	x0, x27
00000000000d9cfc	bl	__Z16MapReactionAtomsRK11CdSelection
00000000000d9d00	mov	x0, x27
00000000000d9d04	bl	__ZN12_GLOBAL__N_124IsReactionMappingEnabledERK11CdSelection
00000000000d9d08	cbz	w0, 0xda378
00000000000d9d0c	mov	x0, x27
00000000000d9d10	bl	__ZNK11CdSelection17GetRxnInterpreterEv
00000000000d9d14	bl	__ZNK14RxnInterpreter21GetAllRxnReactionStepEv
00000000000d9d18	mov	x22, x0
00000000000d9d1c	ldr	x8, [x0]
00000000000d9d20	stp	xzr, xzr, [x29, #-0x80]
00000000000d9d24	stur	xzr, [x29, #-0x88]
00000000000d9d28	ldp	x1, x2, [x8]
00000000000d9d2c	sub	x8, x2, x1
00000000000d9d30	asr	x3, x8, #3
00000000000d9d34	sub	x0, x29, #0x88
00000000000d9d38	bl	__ZNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
00000000000d9d3c	ldr	x8, [x22]
00000000000d9d40	stp	xzr, xzr, [x29, #-0xa0]
00000000000d9d44	stur	xzr, [x29, #-0x90]
00000000000d9d48	ldp	x1, x2, [x8, #0x18]
00000000000d9d4c	sub	x8, x2, x1
00000000000d9d50	asr	x3, x8, #3
00000000000d9d54	sub	x0, x29, #0xa0
00000000000d9d58	bl	__ZNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
00000000000d9d5c	str	w20, [sp, #0x2c]
00000000000d9d60	str	x19, [sp, #0x20]
00000000000d9d64	mov	x0, x27
00000000000d9d68	bl	__ZNK11CdSelection19RefreshCachedGroupsEv
00000000000d9d6c	ldr	x20, [x27, #0x98]
00000000000d9d70	adrp	x25, 1446 ; 0x67f000
00000000000d9d74	add	x25, x25, #0x120
00000000000d9d78	cbz	x20, 0xd9e90
00000000000d9d7c	ldr	x23, [x20], #0x8
00000000000d9d80	cmp	x23, x20
00000000000d9d84	b.eq	0xd9e90
00000000000d9d88	add	x8, sp, #0xa8
00000000000d9d8c	add	x21, x8, #0x8
00000000000d9d90	add	x8, sp, #0x2b8
00000000000d9d94	add	x22, x8, #0x238
00000000000d9d98	add	x24, x25, #0x10
00000000000d9d9c	ldr	x0, [x23, #0x20]
00000000000d9da0	stp	xzr, xzr, [x21]
00000000000d9da4	str	x21, [sp, #0xa8]
00000000000d9da8	add	x8, sp, #0x2b8
00000000000d9dac	bl	__ZNK16CDGroupLikeThing48GetObjectsIncludingBracketsAndChemicalPropertiesEv
00000000000d9db0	add	x0, sp, #0xa8
00000000000d9db4	add	x1, sp, #0x2b8
00000000000d9db8	bl	0x57367c ; symbol stub for: __ZN11CDObjectSetI8CDObjectE5UnionERKS1_
00000000000d9dbc	ldr	x1, [sp, #0x2c0]
00000000000d9dc0	add	x0, sp, #0x2b8
00000000000d9dc4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000d9dc8	ldr	x1, [x27, #0x10]
00000000000d9dcc	add	x0, sp, #0x2b8
00000000000d9dd0	add	x2, sp, #0xa8
00000000000d9dd4	mov	w3, #0x0
00000000000d9dd8	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
00000000000d9ddc	add	x0, sp, #0x2b8
00000000000d9de0	bl	__ZNK11CdSelection14FindMedianBondEv
00000000000d9de4	fmov	d8, d0
00000000000d9de8	ldr	x0, [sp, #0x2c8]
00000000000d9dec	mov	w1, #0x805
00000000000d9df0	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
00000000000d9df4	bl	__ZNK9CDVariant8AsDoubleEv
00000000000d9df8	fmov	d9, d0
00000000000d9dfc	add	x8, sp, #0x190
00000000000d9e00	add	x0, sp, #0x2b8
00000000000d9e04	bl	__ZNK11CdSelection23GetObjectsLogicalBoundsEv
00000000000d9e08	ldr	q0, [sp, #0x190]
00000000000d9e0c	ext.16b	v0, v0, v0, #0x8
00000000000d9e10	str	q0, [sp, #0x130]
00000000000d9e14	str	xzr, [sp, #0x140]
00000000000d9e18	fdiv	d0, d9, d8
00000000000d9e1c	add	x0, sp, #0x2b8
00000000000d9e20	add	x2, sp, #0x130
00000000000d9e24	fmov	d1, d0
00000000000d9e28	mov	w3, #0x0
00000000000d9e2c	mov	w1, #0x1
00000000000d9e30	bl	__Z15ResizeStructureRK11CdSelectionddbPN2cs15PointTemplate3DIdEEb
00000000000d9e34	str	x24, [sp, #0x2b8]
00000000000d9e38	ldr	x1, [sp, #0x4f8]
00000000000d9e3c	mov	x0, x22
00000000000d9e40	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000d9e44	add	x0, sp, #0x2b8
00000000000d9e48	bl	__ZN11CdSelectionD2Ev
00000000000d9e4c	ldr	x1, [sp, #0xb0]
00000000000d9e50	add	x0, sp, #0xa8
00000000000d9e54	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000d9e58	ldr	x9, [x23, #0x8]
00000000000d9e5c	cbz	x9, 0xd9e70
00000000000d9e60	mov	x8, x9
00000000000d9e64	ldr	x9, [x9]
00000000000d9e68	cbnz	x9, 0xd9e60
00000000000d9e6c	b	0xd9e84
00000000000d9e70	ldr	x8, [x23, #0x10]
00000000000d9e74	ldr	x9, [x8]
00000000000d9e78	cmp	x9, x23
00000000000d9e7c	mov	x23, x8
00000000000d9e80	b.ne	0xd9e70
00000000000d9e84	mov	x23, x8
00000000000d9e88	cmp	x8, x20
00000000000d9e8c	b.ne	0xd9d9c
00000000000d9e90	ldp	x22, x23, [x29, #-0xa0]
00000000000d9e94	cmp	x22, x23
00000000000d9e98	b.eq	0xda334
00000000000d9e9c	add	x8, sp, #0x2b8
00000000000d9ea0	add	x21, x8, #0x8
00000000000d9ea4	add	x9, sp, #0x288
00000000000d9ea8	add	x20, x9, #0x8
00000000000d9eac	add	x9, sp, #0x90
00000000000d9eb0	add	x9, x9, #0x8
00000000000d9eb4	add	x8, x8, #0x238
00000000000d9eb8	stp	x8, x9, [sp, #0x10]
00000000000d9ebc	adrp	x24, 1482 ; 0x6a3000
00000000000d9ec0	add	x24, x24, #0xc78
00000000000d9ec4	fmov.2d	v0, #0.50000000
00000000000d9ec8	str	q0, [sp, #0x50]
00000000000d9ecc	adrp	x8, 1202 ; 0x58b000
00000000000d9ed0	ldr	d8, [x8, #0x118]
00000000000d9ed4	add	x8, x25, #0x10
00000000000d9ed8	str	x8, [sp, #0x8]
00000000000d9edc	stp	x23, x27, [sp, #0x60]
00000000000d9ee0	ldr	x0, [x22]
00000000000d9ee4	cbz	x0, 0xda328
00000000000d9ee8	adrp	x1, 1466 ; 0x693000
00000000000d9eec	add	x1, x1, #0x818
00000000000d9ef0	mov	x2, x24
00000000000d9ef4	mov	x3, #0x0
00000000000d9ef8	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000000d9efc	cbz	x0, 0xda328
00000000000d9f00	mov	x25, x0
00000000000d9f04	ldr	x0, [x27, #0x10]
00000000000d9f08	add	x8, sp, #0x2a0
00000000000d9f0c	mov	w1, #0x0
00000000000d9f10	bl	__ZNK4Page14AllMappedAtomsEb
00000000000d9f14	add	x8, sp, #0x288
00000000000d9f18	mov	x0, x25
00000000000d9f1c	bl	__ZNK16CDGroupLikeThing8GetAtomsEv
00000000000d9f20	add	x0, sp, #0x288
00000000000d9f24	add	x1, sp, #0x2a0
00000000000d9f28	bl	__ZN5CDSetI6CDAtom16CDInstanceIDLessIS0_EE12IntersectionERKS3_
00000000000d9f2c	ldr	x8, [sp, #0x298]
00000000000d9f30	cbz	x8, 0xda310
00000000000d9f34	stp	xzr, xzr, [x21]
00000000000d9f38	str	x21, [sp, #0x2b8]
00000000000d9f3c	ldr	x19, [sp, #0x288]
00000000000d9f40	cmp	x19, x20
00000000000d9f44	b.eq	0xd9fa0
00000000000d9f48	ldr	x0, [x19, #0x20]
00000000000d9f4c	bl	__ZN12_GLOBAL__N_118GetOtherMappedAtomEPK6CDAtom
00000000000d9f50	cbz	x0, 0xd9f68
00000000000d9f54	str	x0, [sp, #0x190]
00000000000d9f58	add	x0, sp, #0x2b8
00000000000d9f5c	add	x1, sp, #0x190
00000000000d9f60	add	x2, sp, #0x190
00000000000d9f64	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000d9f68	ldr	x9, [x19, #0x8]
00000000000d9f6c	cbz	x9, 0xd9f80
00000000000d9f70	mov	x8, x9
00000000000d9f74	ldr	x9, [x9]
00000000000d9f78	cbnz	x9, 0xd9f70
00000000000d9f7c	b	0xd9f94
00000000000d9f80	ldr	x8, [x19, #0x10]
00000000000d9f84	ldr	x9, [x8]
00000000000d9f88	cmp	x9, x19
00000000000d9f8c	mov	x19, x8
00000000000d9f90	b.ne	0xd9f80
00000000000d9f94	mov	x19, x8
00000000000d9f98	cmp	x8, x20
00000000000d9f9c	b.ne	0xd9f48
00000000000d9fa0	ldp	x19, x28, [x29, #-0x88]
00000000000d9fa4	cmp	x19, x28
00000000000d9fa8	b.eq	0xda300
00000000000d9fac	mov	x26, #0x0
00000000000d9fb0	mov	x23, #0x0
00000000000d9fb4	ldr	x0, [x19]
00000000000d9fb8	cbz	x0, 0xda004
00000000000d9fbc	adrp	x1, 1466 ; 0x693000
00000000000d9fc0	add	x1, x1, #0x818
00000000000d9fc4	mov	x2, x24
00000000000d9fc8	mov	x3, #0x0
00000000000d9fcc	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000000d9fd0	cbz	x0, 0xda004
00000000000d9fd4	mov	x27, x0
00000000000d9fd8	add	x8, sp, #0x190
00000000000d9fdc	bl	__ZNK16CDGroupLikeThing8GetAtomsEv
00000000000d9fe0	add	x0, sp, #0x190
00000000000d9fe4	add	x1, sp, #0x2b8
00000000000d9fe8	bl	__ZN5CDSetI6CDAtom16CDInstanceIDLessIS0_EE12IntersectionERKS3_
00000000000d9fec	ldp	x1, x8, [sp, #0x198]
00000000000d9ff0	cmp	x8, x23
00000000000d9ff4	csel	x23, x8, x23, hi
00000000000d9ff8	csel	x26, x27, x26, hi
00000000000d9ffc	add	x0, sp, #0x190
00000000000da000	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000da004	add	x19, x19, #0x8
00000000000da008	cmp	x19, x28
00000000000da00c	b.ne	0xd9fb4
00000000000da010	ldr	x1, [sp, #0x2c0]
00000000000da014	add	x0, sp, #0x2b8
00000000000da018	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000da01c	ldp	x23, x27, [sp, #0x60]
00000000000da020	cbz	x26, 0xda310
00000000000da024	add	x0, sp, #0x190
00000000000da028	bl	0x5743b4 ; symbol stub for: __ZN2cs7AlignerC1Ev
00000000000da02c	ldr	x19, [sp, #0x288]
00000000000da030	cmp	x19, x20
00000000000da034	b.eq	0xda0f0
00000000000da038	ldr	x27, [x19, #0x20]
00000000000da03c	mov	x0, x27
00000000000da040	bl	__ZN12_GLOBAL__N_118GetOtherMappedAtomEPK6CDAtom
00000000000da044	mov	x28, x0
00000000000da048	add	x8, sp, #0x2b8
00000000000da04c	mov	x0, x26
00000000000da050	bl	__ZNK16CDGroupLikeThing8GetAtomsEv
00000000000da054	cbz	x28, 0xda0ac
00000000000da058	str	x28, [sp, #0xa8]
00000000000da05c	add	x0, sp, #0x2b8
00000000000da060	add	x1, sp, #0xa8
00000000000da064	bl	__ZNKSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000000da068	cmp	x21, x0
00000000000da06c	b.eq	0xda0ac
00000000000da070	ldr	x8, [x28]
00000000000da074	ldr	x9, [x8, #0x1f8]
00000000000da078	add	x8, sp, #0xa8
00000000000da07c	mov	x0, x28
00000000000da080	blr	x9
00000000000da084	ldr	x8, [x27]
00000000000da088	ldr	x9, [x8, #0x1f8]
00000000000da08c	add	x8, sp, #0x130
00000000000da090	mov	x0, x27
00000000000da094	blr	x9
00000000000da098	add	x0, sp, #0x190
; ... (truncated 275 instructions)
```

### `ReactionNeatener::IsNeatenable(CdSelection const&) const`

- **符号原名**：`__ZNK16ReactionNeatener12IsNeatenableERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：219 行

```asm
00000000000d7880	sub	sp, sp, #0xe0
00000000000d7884	stp	x28, x27, [sp, #0x80]
00000000000d7888	stp	x26, x25, [sp, #0x90]
00000000000d788c	stp	x24, x23, [sp, #0xa0]
00000000000d7890	stp	x22, x21, [sp, #0xb0]
00000000000d7894	stp	x20, x19, [sp, #0xc0]
00000000000d7898	stp	x29, x30, [sp, #0xd0]
00000000000d789c	add	x29, sp, #0xd0
00000000000d78a0	mov	x19, x1
00000000000d78a4	ldr	x8, [x1]
00000000000d78a8	ldr	x8, [x8, #0xa0]
00000000000d78ac	mov	x0, x1
00000000000d78b0	blr	x8
00000000000d78b4	cbz	w0, 0xd78c8
00000000000d78b8	ldr	x8, [x19, #0x10]
00000000000d78bc	ldp	x9, x8, [x8, #0x50]
00000000000d78c0	cmp	x9, x8
00000000000d78c4	b.eq	0xd7ae0
00000000000d78c8	mov	x0, x19
00000000000d78cc	bl	__ZNK11CdSelection19RefreshCachedArrowsEv
00000000000d78d0	ldr	x8, [x19, #0x30]
00000000000d78d4	ldr	x20, [x8]
00000000000d78d8	mov	x0, x19
00000000000d78dc	bl	__ZNK11CdSelection19RefreshCachedArrowsEv
00000000000d78e0	ldr	x8, [x19, #0x30]
00000000000d78e4	add	x8, x8, #0x8
00000000000d78e8	cmp	x20, x8
00000000000d78ec	b.eq	0xd7ae0
00000000000d78f0	ldr	x8, [x20, #0x20]
00000000000d78f4	ldr	d0, [x8, #0x160]
00000000000d78f8	fcmp	d0, #0.0
00000000000d78fc	b.eq	0xd793c
00000000000d7900	mov	w8, #0x0
00000000000d7904	ldr	x10, [x20, #0x8]
00000000000d7908	cbz	x10, 0xd791c
00000000000d790c	mov	x9, x10
00000000000d7910	ldr	x10, [x10]
00000000000d7914	cbnz	x10, 0xd790c
00000000000d7918	b	0xd7930
00000000000d791c	ldr	x9, [x20, #0x10]
00000000000d7920	ldr	x10, [x9]
00000000000d7924	cmp	x10, x20
00000000000d7928	mov	x20, x9
00000000000d792c	b.ne	0xd791c
00000000000d7930	mov	x20, x9
00000000000d7934	cbz	w8, 0xd78d8
00000000000d7938	b	0xd796c
00000000000d793c	ldr	d0, [x8, #0x168]
00000000000d7940	fcmp	d0, #0.0
00000000000d7944	b.eq	0xd7900
00000000000d7948	ldr	w9, [x8, #0x150]
00000000000d794c	cmp	w9, #0x1
00000000000d7950	b.ne	0xd7964
00000000000d7954	ldr	w8, [x8, #0x154]
00000000000d7958	cmp	w8, #0x1
00000000000d795c	cset	w8, ne
00000000000d7960	b	0xd7904
00000000000d7964	mov	w8, #0x1
00000000000d7968	b	0xd7904
00000000000d796c	ldr	x8, [x19]
00000000000d7970	ldr	x8, [x8, #0x10]
00000000000d7974	mov	x0, x19
00000000000d7978	blr	x8
00000000000d797c	ldr	x27, [x0]
00000000000d7980	ldr	x8, [x19]
00000000000d7984	ldr	x8, [x8, #0x10]
00000000000d7988	mov	x0, x19
00000000000d798c	blr	x8
00000000000d7990	add	x8, x0, #0x8
00000000000d7994	cmp	x27, x8
00000000000d7998	b.eq	0xd7ae8
00000000000d799c	adrp	x20, 1468 ; 0x693000
00000000000d79a0	add	x20, x20, #0x818
00000000000d79a4	adrp	x21, 1484 ; 0x6a3000
00000000000d79a8	add	x21, x21, #0xc78
00000000000d79ac	adrp	x22, 1450 ; 0x681000
00000000000d79b0	add	x22, x22, #0xf18
00000000000d79b4	adrp	x23, 1473 ; 0x698000
00000000000d79b8	add	x23, x23, #0x4b0
00000000000d79bc	adrp	x24, 1449 ; 0x680000
00000000000d79c0	add	x24, x24, #0xda0
00000000000d79c4	adrp	x25, 1460 ; 0x68b000
00000000000d79c8	add	x25, x25, #0x170
00000000000d79cc	ldr	x26, [x27, #0x20]
00000000000d79d0	ldr	x8, [x26, #0x30]
00000000000d79d4	cbnz	x8, 0xd7a08
00000000000d79d8	mov	x0, x26
00000000000d79dc	mov	x1, x20
00000000000d79e0	mov	x2, x21
00000000000d79e4	mov	x3, #0x0
00000000000d79e8	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000000d79ec	cbnz	x0, 0xd7a08
00000000000d79f0	mov	x0, x26
00000000000d79f4	mov	x1, x20
00000000000d79f8	mov	x2, x22
00000000000d79fc	mov	x3, #0x0
00000000000d7a00	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000000d7a04	cbz	x0, 0xd7a58
00000000000d7a08	ldr	x8, [x27, #0x8]
00000000000d7a0c	cbz	x8, 0xd7a20
00000000000d7a10	mov	x26, x8
00000000000d7a14	ldr	x8, [x8]
00000000000d7a18	cbnz	x8, 0xd7a10
00000000000d7a1c	b	0xd7a34
00000000000d7a20	ldr	x26, [x27, #0x10]
00000000000d7a24	ldr	x8, [x26]
00000000000d7a28	cmp	x8, x27
00000000000d7a2c	mov	x27, x26
00000000000d7a30	b.ne	0xd7a20
00000000000d7a34	ldr	x8, [x19]
00000000000d7a38	ldr	x8, [x8, #0x10]
00000000000d7a3c	mov	x0, x19
00000000000d7a40	blr	x8
00000000000d7a44	add	x8, x0, #0x8
00000000000d7a48	mov	x27, x26
00000000000d7a4c	cmp	x26, x8
00000000000d7a50	b.ne	0xd79cc
00000000000d7a54	b	0xd7ae8
00000000000d7a58	mov	x0, x26
00000000000d7a5c	mov	x1, x20
00000000000d7a60	mov	x2, x23
00000000000d7a64	mov	x3, #0x0
00000000000d7a68	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000000d7a6c	cbz	x0, 0xd7aa4
00000000000d7a70	ldr	d0, [x0, #0x160]
00000000000d7a74	fcmp	d0, #0.0
00000000000d7a78	b.ne	0xd7ae0
00000000000d7a7c	ldr	d0, [x0, #0x168]
00000000000d7a80	fcmp	d0, #0.0
00000000000d7a84	b.eq	0xd7ae0
00000000000d7a88	ldr	w8, [x0, #0x150]
00000000000d7a8c	cmp	w8, #0x1
00000000000d7a90	b.ne	0xd7a08
00000000000d7a94	ldr	w8, [x0, #0x154]
00000000000d7a98	cmp	w8, #0x1
00000000000d7a9c	b.ne	0xd7a08
00000000000d7aa0	b	0xd7ae0
00000000000d7aa4	mov	x0, x26
00000000000d7aa8	mov	x1, x20
00000000000d7aac	mov	x2, x24
00000000000d7ab0	mov	x3, #0x0
00000000000d7ab4	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000000d7ab8	cbz	x0, 0xd7ac8
00000000000d7abc	ldr	w8, [x0, #0xf0]
00000000000d7ac0	cmp	w8, #0x8
00000000000d7ac4	b.eq	0xd7a08
00000000000d7ac8	mov	x0, x26
00000000000d7acc	mov	x1, x20
00000000000d7ad0	mov	x2, x25
00000000000d7ad4	mov	x3, #0x0
00000000000d7ad8	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000000d7adc	cbnz	x0, 0xd7a08
00000000000d7ae0	mov	w19, #0x0
00000000000d7ae4	b	0xd7ba8
00000000000d7ae8	mov	x0, x19
00000000000d7aec	bl	__ZNK11CdSelection17GetRxnInterpreterEv
00000000000d7af0	bl	__ZNK14RxnInterpreter10GetSchemesEv
00000000000d7af4	stp	xzr, xzr, [sp, #0x70]
00000000000d7af8	str	xzr, [sp, #0x68]
00000000000d7afc	ldp	x1, x2, [x0]
00000000000d7b00	sub	x8, x2, x1
00000000000d7b04	asr	x3, x8, #5
00000000000d7b08	add	x21, sp, #0x68
00000000000d7b0c	add	x0, sp, #0x68
00000000000d7b10	bl	__ZNSt3__16vectorI9RxnSchemeNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
00000000000d7b14	ldp	x20, x22, [sp, #0x68]
00000000000d7b18	sub	x8, x22, x20
00000000000d7b1c	cmp	x8, #0x20
00000000000d7b20	b.ne	0xd7b44
00000000000d7b24	cmp	x20, x22
00000000000d7b28	b.eq	0xd7b4c
00000000000d7b2c	mov	x0, x20
00000000000d7b30	bl	__ZNK9RxnScheme7GetTypeEv
00000000000d7b34	cmp	w0, #0x4
00000000000d7b38	b.ne	0xd7b44
00000000000d7b3c	add	x20, x20, #0x20
00000000000d7b40	b	0xd7b24
00000000000d7b44	mov	w19, #0x0
00000000000d7b48	b	0xd7b9c
00000000000d7b4c	add	x22, sp, #0x8
00000000000d7b50	add	x8, sp, #0x8
00000000000d7b54	mov	x0, x19
00000000000d7b58	bl	__ZN12_GLOBAL__N_130FindReactionObjectsInSelectionERK11CdSelection
00000000000d7b5c	add	x20, x22, #0x18
00000000000d7b60	ldr	x8, [sp, #0x30]
00000000000d7b64	ldr	x1, [sp, #0x58]
00000000000d7b68	cmp	x8, #0x0
00000000000d7b6c	cset	w19, eq
00000000000d7b70	add	x0, x22, #0x48
00000000000d7b74	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDTextN2cs15PointTemplate3DIdEEEENS_19__map_value_compareIS3_S7_NS_4lessIS3_EELb1EEENS_9allocatorIS7_EEE7destroyEPNS_11__tree_nodeIS7_PvEE
00000000000d7b78	add	x0, x22, #0x30
00000000000d7b7c	ldr	x1, [sp, #0x40]
00000000000d7b80	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDTextP8CDObjectEENS_19__map_value_compareIS3_S6_NS_4lessIS3_EELb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000000d7b84	ldr	x1, [sp, #0x28]
00000000000d7b88	mov	x0, x20
00000000000d7b8c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000d7b90	ldr	x1, [sp, #0x10]
00000000000d7b94	add	x0, sp, #0x8
00000000000d7b98	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000d7b9c	str	x21, [sp, #0x8]
00000000000d7ba0	add	x0, sp, #0x8
00000000000d7ba4	bl	__ZNSt3__16vectorI9RxnSchemeNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000d7ba8	mov	x0, x19
00000000000d7bac	ldp	x29, x30, [sp, #0xd0]
00000000000d7bb0	ldp	x20, x19, [sp, #0xc0]
00000000000d7bb4	ldp	x22, x21, [sp, #0xb0]
00000000000d7bb8	ldp	x24, x23, [sp, #0xa0]
00000000000d7bbc	ldp	x26, x25, [sp, #0x90]
00000000000d7bc0	ldp	x28, x27, [sp, #0x80]
00000000000d7bc4	add	sp, sp, #0xe0
00000000000d7bc8	ret
00000000000d7bcc	b	0xd7bd0
00000000000d7bd0	mov	x19, x0
00000000000d7bd4	add	x8, sp, #0x68
00000000000d7bd8	str	x8, [sp, #0x8]
00000000000d7bdc	add	x0, sp, #0x8
00000000000d7be0	bl	__ZNSt3__16vectorI9RxnSchemeNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000d7be4	mov	x0, x19
00000000000d7be8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ReactionNeatener::TestWrapToWidth(double, cs::RectTemplate<double>&, bool, int*)`

- **符号原名**：`__ZN16ReactionNeatener15TestWrapToWidthEdRN2cs12RectTemplateIdEEbPi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：216 行

```asm
00000000000db62c	sub	sp, sp, #0x110
00000000000db630	stp	d15, d14, [sp, #0x70]
00000000000db634	stp	d13, d12, [sp, #0x80]
00000000000db638	stp	d11, d10, [sp, #0x90]
00000000000db63c	stp	d9, d8, [sp, #0xa0]
00000000000db640	stp	x28, x27, [sp, #0xb0]
00000000000db644	stp	x26, x25, [sp, #0xc0]
00000000000db648	stp	x24, x23, [sp, #0xd0]
00000000000db64c	stp	x22, x21, [sp, #0xe0]
00000000000db650	stp	x20, x19, [sp, #0xf0]
00000000000db654	stp	x29, x30, [sp, #0x100]
00000000000db658	add	x29, sp, #0x100
00000000000db65c	mov	x19, x3
00000000000db660	mov	x20, x1
00000000000db664	ldp	x24, x26, [x0, #0x28]
00000000000db668	sub	x8, x26, x24
00000000000db66c	asr	x8, x8, #3
00000000000db670	mov	x9, #0x6db7
00000000000db674	movk	x9, #0xb6db, lsl #16
00000000000db678	movk	x9, #0xdb6d, lsl #32
00000000000db67c	movk	x9, #0x6db6, lsl #48
00000000000db680	mul	x8, x8, x9
00000000000db684	cmp	x8, #0x3
00000000000db688	b.lo	0xdb8e4
00000000000db68c	fmov	d8, d0
00000000000db690	ldur	d0, [x26, #-0x8]
00000000000db694	ldr	d1, [x24, #0x20]
00000000000db698	fsub	d0, d0, d1
00000000000db69c	fcmp	d0, d8
00000000000db6a0	b.mi	0xdb924
00000000000db6a4	movi.2d	v0, #0000000000000000
00000000000db6a8	stp	q0, q0, [sp, #0x40]
00000000000db6ac	cmp	x24, x26
00000000000db6b0	b.eq	0xdb910
00000000000db6b4	ldr	d9, [x24, #0x20]
00000000000db6b8	ldur	q0, [x24, #0x18]
00000000000db6bc	ldur	q1, [x24, #0x28]
00000000000db6c0	stp	q0, q1, [sp, #0x40]
00000000000db6c4	ldr	d0, [x24, #0x30]
00000000000db6c8	fsub	d0, d0, d9
00000000000db6cc	fcmp	d0, d8
00000000000db6d0	b.gt	0xdb8dc
00000000000db6d4	mov	x21, x0
00000000000db6d8	mov	x25, #0x0
00000000000db6dc	add	x8, sp, #0x10
00000000000db6e0	add	x27, x8, #0x8
00000000000db6e4	eor	w8, w2, #0x1
00000000000db6e8	str	w8, [sp, #0xc]
00000000000db6ec	mov	w23, #0x1
00000000000db6f0	adrp	x8, 1197 ; 0x588000
00000000000db6f4	ldr	d10, [x8, #0x3a0]
00000000000db6f8	fmov	d11, #0.50000000
00000000000db6fc	mov	x28, #0x3ff0000000000000
00000000000db700	movi	d13, #0000000000000000
00000000000db704	movi	d14, #0000000000000000
00000000000db708	movi	d12, #0000000000000000
00000000000db70c	movi	d15, #0000000000000000
00000000000db710	add	x8, x24, #0x38
00000000000db714	cmp	x8, x26
00000000000db718	b.eq	0xdb778
00000000000db71c	mov	w22, #0x68
00000000000db720	ldr	d0, [x24, x22]
00000000000db724	fsub	d0, d0, d9
00000000000db728	fcmp	d0, d8
00000000000db72c	b.gt	0xdb768
00000000000db730	add	x8, x24, x22
00000000000db734	sub	x1, x8, #0x18
00000000000db738	add	x8, sp, #0x10
00000000000db73c	add	x0, sp, #0x40
00000000000db740	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
00000000000db744	ldp	q0, q1, [sp, #0x10]
00000000000db748	stp	q0, q1, [sp, #0x40]
00000000000db74c	ldr	x8, [x21, #0x30]
00000000000db750	add	x22, x22, #0x38
00000000000db754	add	x9, x24, x22
00000000000db758	sub	x26, x9, #0x30
00000000000db75c	cmp	x26, x8
00000000000db760	b.ne	0xdb720
00000000000db764	b	0xdb778
00000000000db768	sub	x8, x22, #0x30
00000000000db76c	cmp	x8, #0x70
00000000000db770	b.lt	0xdb8dc
00000000000db774	add	x26, x8, x24
00000000000db778	fsub	d0, d13, d12
00000000000db77c	fneg	d1, d0
00000000000db780	fcmp	d0, #0.0
00000000000db784	fcsel	d0, d1, d0, mi
00000000000db788	fcmp	d0, d10
00000000000db78c	b.ls	0xdb87c
00000000000db790	fsub	d0, d14, d15
00000000000db794	fneg	d1, d0
00000000000db798	fcmp	d0, #0.0
00000000000db79c	fcsel	d0, d1, d0, mi
00000000000db7a0	fcmp	d0, d10
00000000000db7a4	b.ls	0xdb87c
00000000000db7a8	ldr	x8, [x21, #0x40]
00000000000db7ac	ldr	x8, [x8, #0x20]
00000000000db7b0	ldr	x0, [x8, #0x70]
00000000000db7b4	mov	w1, #0x805
00000000000db7b8	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
00000000000db7bc	bl	__ZNK9CDVariant8AsDoubleEv
00000000000db7c0	fadd	d0, d0, d0
00000000000db7c4	fadd	d1, d13, d12
00000000000db7c8	fmul	d3, d1, d11
00000000000db7cc	fadd	d4, d14, d0
00000000000db7d0	ldr	d0, [sp, #0x58]
00000000000db7d4	ldp	d2, d1, [sp, #0x40]
00000000000db7d8	fadd	d5, d1, d0
00000000000db7dc	fmul	d5, d5, d11
00000000000db7e0	fsub	d13, d3, d5
00000000000db7e4	fsub	d9, d4, d2
00000000000db7e8	cmp	x24, x26
00000000000db7ec	cset	w8, eq
00000000000db7f0	ldr	w9, [sp, #0xc]
00000000000db7f4	orr	w8, w9, w8
00000000000db7f8	tbnz	w8, #0x0, 0xdb840
00000000000db7fc	movi	d0, #0000000000000000
00000000000db800	fadd	d12, d13, d0
00000000000db804	fadd	d14, d9, d0
00000000000db808	mov	x22, x24
00000000000db80c	stp	xzr, xzr, [x27]
00000000000db810	str	x28, [sp, #0x10]
00000000000db814	str	x28, [sp, #0x28]
00000000000db818	stp	d12, d14, [sp, #0x30]
00000000000db81c	add	x0, sp, #0x10
00000000000db820	mov	x1, x22
00000000000db824	mov	w2, #0x1
00000000000db828	bl	__Z13MoveStructureRKN2cs16MatrixTemplate2DIdEER11CDObjectSetI8CDObjectEb
00000000000db82c	add	x22, x22, #0x38
00000000000db830	cmp	x22, x26
00000000000db834	b.ne	0xdb80c
00000000000db838	ldp	d2, d1, [sp, #0x40]
00000000000db83c	ldr	d0, [sp, #0x58]
00000000000db840	fadd	d12, d13, d1
00000000000db844	fadd	d15, d9, d2
00000000000db848	stp	d15, d12, [sp, #0x40]
00000000000db84c	fadd	d13, d13, d0
00000000000db850	ldr	d0, [sp, #0x50]
00000000000db854	fadd	d14, d9, d0
00000000000db858	stp	d14, d13, [sp, #0x50]
00000000000db85c	add	x8, sp, #0x10
00000000000db860	add	x1, sp, #0x40
00000000000db864	mov	x0, x20
00000000000db868	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
00000000000db86c	ldp	q0, q1, [sp, #0x10]
00000000000db870	stp	q0, q1, [x20]
00000000000db874	add	w23, w23, #0x1
00000000000db878	b	0xdb88c
00000000000db87c	ldp	d15, d12, [sp, #0x40]
00000000000db880	ldp	d14, d13, [sp, #0x50]
00000000000db884	ldp	q0, q1, [sp, #0x40]
00000000000db888	stp	q0, q1, [x20]
00000000000db88c	ldr	x8, [x21, #0x30]
00000000000db890	cmp	x26, x8
00000000000db894	b.eq	0xdb958
00000000000db898	sub	x9, x26, x24
00000000000db89c	asr	x9, x9, #3
00000000000db8a0	mov	x10, #0x6db7
00000000000db8a4	movk	x10, #0xb6db, lsl #16
00000000000db8a8	movk	x10, #0xdb6d, lsl #32
00000000000db8ac	movk	x10, #0x6db6, lsl #48
00000000000db8b0	mul	x25, x9, x10
00000000000db8b4	ldr	d9, [x26, #0x20]
00000000000db8b8	ldur	q0, [x26, #0x18]
00000000000db8bc	ldur	q1, [x26, #0x28]
00000000000db8c0	stp	q0, q1, [sp, #0x40]
00000000000db8c4	ldr	d0, [x26, #0x30]
00000000000db8c8	fsub	d0, d0, d9
00000000000db8cc	fcmp	d0, d8
00000000000db8d0	mov	x24, x26
00000000000db8d4	mov	x26, x8
00000000000db8d8	b.le	0xdb710
00000000000db8dc	mov	w0, #0x1
00000000000db8e0	b	0xdb928
00000000000db8e4	cmp	x24, x26
00000000000db8e8	b.eq	0xdb908
00000000000db8ec	sub	x0, x26, #0x20
00000000000db8f0	add	x1, x24, #0x18
00000000000db8f4	add	x8, sp, #0x10
00000000000db8f8	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
00000000000db8fc	ldp	q0, q1, [sp, #0x10]
00000000000db900	stp	q0, q1, [x20]
00000000000db904	b	0xdb910
00000000000db908	movi.2d	v0, #0000000000000000
00000000000db90c	stp	q0, q0, [x20]
00000000000db910	mov	w23, #0x1
00000000000db914	cbz	x19, 0xdb924
00000000000db918	mov	w0, #0x0
00000000000db91c	str	w23, [x19]
00000000000db920	b	0xdb928
00000000000db924	mov	w0, #0x0
00000000000db928	ldp	x29, x30, [sp, #0x100]
00000000000db92c	ldp	x20, x19, [sp, #0xf0]
00000000000db930	ldp	x22, x21, [sp, #0xe0]
00000000000db934	ldp	x24, x23, [sp, #0xd0]
00000000000db938	ldp	x26, x25, [sp, #0xc0]
00000000000db93c	ldp	x28, x27, [sp, #0xb0]
00000000000db940	ldp	d9, d8, [sp, #0xa0]
00000000000db944	ldp	d11, d10, [sp, #0x90]
00000000000db948	ldp	d13, d12, [sp, #0x80]
00000000000db94c	ldp	d15, d14, [sp, #0x70]
00000000000db950	add	sp, sp, #0x110
00000000000db954	ret
00000000000db958	ldr	d0, [sp, #0x58]
00000000000db95c	ldr	d1, [sp, #0x48]
00000000000db960	fsub	d0, d0, d1
00000000000db964	ldr	d1, [x20, #0x18]
00000000000db968	ldr	d2, [x20, #0x8]
00000000000db96c	fsub	d1, d1, d2
00000000000db970	fmov	d2, #0.50000000
00000000000db974	fmul	d1, d1, d2
00000000000db978	fcmp	d0, d1
00000000000db97c	ccmp	x25, #0x2, #0x0, mi
00000000000db980	b.ls	0xdb914
00000000000db984	mov	w0, #0x2
00000000000db988	b	0xdb928
```

### `ReactionNeatener::Wrap()`

- **符号原名**：`__ZN16ReactionNeatener4WrapEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：208 行

```asm
00000000000d9974	stp	d11, d10, [sp, #-0x80]!
00000000000d9978	stp	d9, d8, [sp, #0x10]
00000000000d997c	stp	x28, x27, [sp, #0x20]
00000000000d9980	stp	x26, x25, [sp, #0x30]
00000000000d9984	stp	x24, x23, [sp, #0x40]
00000000000d9988	stp	x22, x21, [sp, #0x50]
00000000000d998c	stp	x20, x19, [sp, #0x60]
00000000000d9990	stp	x29, x30, [sp, #0x70]
00000000000d9994	add	x29, sp, #0x70
00000000000d9998	sub	sp, sp, #0x550
00000000000d999c	mov	x20, x0
00000000000d99a0	bl	__ZNK16ReactionNeatener7GetPageEv
00000000000d99a4	add	x8, sp, #0x278
00000000000d99a8	bl	__ZNK4Page35GetPageInternRectInContainingCoordsEv
00000000000d99ac	ldr	d9, [sp, #0x280]
00000000000d99b0	ldr	d10, [sp, #0x290]
00000000000d99b4	add	x19, x20, #0x40
00000000000d99b8	sub	x8, x29, #0xa0
00000000000d99bc	mov	x0, x19
00000000000d99c0	mov	w1, #0x0
00000000000d99c4	bl	0x574b28 ; symbol stub for: __ZNK11CDObjectSetI8CDObjectE7GetRectEb
00000000000d99c8	fsub	d8, d10, d9
00000000000d99cc	mov	x0, x20
00000000000d99d0	fmov	d0, d8
00000000000d99d4	bl	__ZN16ReactionNeatener11WrapToWidthEd
00000000000d99d8	sub	x8, x29, #0xc0
00000000000d99dc	mov	x0, x19
00000000000d99e0	mov	w1, #0x0
00000000000d99e4	bl	0x574b28 ; symbol stub for: __ZNK11CDObjectSetI8CDObjectE7GetRectEb
00000000000d99e8	ldr	d1, [x20, #0x90]
00000000000d99ec	ldur	d2, [x29, #-0xa8]
00000000000d99f0	ldur	d0, [x29, #-0xb8]
00000000000d99f4	fsub	d3, d2, d0
00000000000d99f8	fadd	d3, d1, d3
00000000000d99fc	fcmp	d3, d8
00000000000d9a00	b.pl	0xd9a18
00000000000d9a04	ldr	d2, [x20, #0x88]
00000000000d9a08	ldur	d3, [x29, #-0xc0]
00000000000d9a0c	fsub	d0, d1, d0
00000000000d9a10	fsub	d1, d2, d3
00000000000d9a14	b	0xd9a3c
00000000000d9a18	fadd	d1, d9, d10
00000000000d9a1c	fmov	d3, #0.50000000
00000000000d9a20	fmul	d1, d1, d3
00000000000d9a24	fadd	d0, d2, d0
00000000000d9a28	fmul	d0, d0, d3
00000000000d9a2c	ldur	d2, [x29, #-0xc0]
00000000000d9a30	fsub	d0, d1, d0
00000000000d9a34	ldr	d1, [x20, #0x88]
00000000000d9a38	fsub	d1, d1, d2
00000000000d9a3c	mov	x8, #0x3ff0000000000000
00000000000d9a40	stp	x8, xzr, [x29, #-0xf0]
00000000000d9a44	stp	xzr, x8, [x29, #-0xe0]
00000000000d9a48	movi	d2, #0000000000000000
00000000000d9a4c	fadd	d0, d0, d2
00000000000d9a50	fadd	d1, d1, d2
00000000000d9a54	stp	d0, d1, [x29, #-0xd0]
00000000000d9a58	ldr	x8, [x19]
00000000000d9a5c	ldr	x8, [x8, #0x20]
00000000000d9a60	ldr	x1, [x8, #0x70]
00000000000d9a64	add	x0, sp, #0x278
00000000000d9a68	mov	x2, x19
00000000000d9a6c	mov	w3, #0x0
00000000000d9a70	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
00000000000d9a74	add	x0, sp, #0x278
00000000000d9a78	bl	__ZNK11CdSelection11GetDocumentEv
00000000000d9a7c	mov	w1, #0x805
00000000000d9a80	bl	__ZNK12DocumentBase14GetDrawSettingE10CDXDatumID
00000000000d9a84	bl	__ZNK9CDVariant8AsDoubleEv
00000000000d9a88	fmov	d8, d0
00000000000d9a8c	add	x0, sp, #0x278
00000000000d9a90	bl	__ZNK11CdSelection14FindMedianBondEv
00000000000d9a94	fdiv	d0, d8, d0
00000000000d9a98	ldp	q1, q2, [x29, #-0xf0]
00000000000d9a9c	fmul.2d	v1, v1, v0[0]
00000000000d9aa0	fmul.2d	v2, v2, v0[0]
00000000000d9aa4	stp	q1, q2, [x29, #-0xf0]
00000000000d9aa8	ldur	q1, [x29, #-0xd0]
00000000000d9aac	fmul.2d	v0, v1, v0[0]
00000000000d9ab0	stur	q0, [x29, #-0xd0]
00000000000d9ab4	sub	x0, x29, #0xf0
00000000000d9ab8	mov	x1, x19
00000000000d9abc	mov	w2, #0x0
00000000000d9ac0	bl	__Z13MoveStructureRKN2cs16MatrixTemplate2DIdEER11CDObjectSetI8CDObjectEb
00000000000d9ac4	ldr	x26, [x20, #0x58]
00000000000d9ac8	add	x25, x20, #0x60
00000000000d9acc	cmp	x26, x25
00000000000d9ad0	b.eq	0xd9bc8
00000000000d9ad4	add	x21, x20, #0x70
00000000000d9ad8	adrp	x22, 1441 ; 0x67a000
00000000000d9adc	ldr	x22, [x22, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000000d9ae0	mov	x23, x26
00000000000d9ae4	ldr	x0, [x23, #0x20]!
00000000000d9ae8	ldr	x24, [x0, #0x70]
00000000000d9aec	ldr	x8, [x0]
00000000000d9af0	ldr	x9, [x8, #0x1d0]
00000000000d9af4	mov	x8, sp
00000000000d9af8	blr	x9
00000000000d9afc	mov	x1, sp
00000000000d9b00	mov	x0, x24
00000000000d9b04	bl	__ZN4Page12ModifiedRectERKN2cs12RectTemplateIdEE
00000000000d9b08	ldp	x24, x0, [x26, #0x20]
00000000000d9b0c	ldr	x8, [x0]
00000000000d9b10	ldr	x9, [x8, #0x1f8]
00000000000d9b14	add	x8, sp, #0x260
00000000000d9b18	blr	x9
00000000000d9b1c	stur	x23, [x29, #-0x78]
00000000000d9b20	sub	x3, x29, #0x78
00000000000d9b24	sub	x4, x29, #0x80
00000000000d9b28	mov	x0, x21
00000000000d9b2c	mov	x1, x23
00000000000d9b30	mov	x2, x22
00000000000d9b34	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDTextN2cs15PointTemplate3DIdEEEENS_19__map_value_compareIS3_S7_NS_4lessIS3_EELb1EEENS_9allocatorIS7_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS7_PNS_11__tree_nodeIS7_PvEElEEbEERKT_DpOT0_
00000000000d9b38	ldr	d0, [sp, #0x270]
00000000000d9b3c	ldr	d1, [x0, #0x38]
00000000000d9b40	fadd	d0, d0, d1
00000000000d9b44	ldr	q1, [sp, #0x260]
00000000000d9b48	ldur	q2, [x0, #0x28]
00000000000d9b4c	fadd.2d	v1, v1, v2
00000000000d9b50	str	q1, [sp]
00000000000d9b54	str	d0, [sp, #0x10]
00000000000d9b58	ldr	x8, [x24]
00000000000d9b5c	ldr	x8, [x8, #0x200]
00000000000d9b60	mov	x1, sp
00000000000d9b64	mov	x0, x24
00000000000d9b68	blr	x8
00000000000d9b6c	ldr	x0, [x23]
00000000000d9b70	ldr	x23, [x0, #0x70]
00000000000d9b74	ldr	x8, [x0]
00000000000d9b78	ldr	x9, [x8, #0x1d0]
00000000000d9b7c	mov	x8, sp
00000000000d9b80	blr	x9
00000000000d9b84	mov	x1, sp
00000000000d9b88	mov	x0, x23
00000000000d9b8c	bl	__ZN4Page12ModifiedRectERKN2cs12RectTemplateIdEE
00000000000d9b90	ldr	x9, [x26, #0x8]
00000000000d9b94	cbz	x9, 0xd9ba8
00000000000d9b98	mov	x8, x9
00000000000d9b9c	ldr	x9, [x9]
00000000000d9ba0	cbnz	x9, 0xd9b98
00000000000d9ba4	b	0xd9bbc
00000000000d9ba8	ldr	x8, [x26, #0x10]
00000000000d9bac	ldr	x9, [x8]
00000000000d9bb0	cmp	x9, x26
00000000000d9bb4	mov	x26, x8
00000000000d9bb8	b.ne	0xd9ba8
00000000000d9bbc	mov	x26, x8
00000000000d9bc0	cmp	x8, x25
00000000000d9bc4	b.ne	0xd9ae0
00000000000d9bc8	ldrb	w8, [x20, #0x1]
00000000000d9bcc	adrp	x20, 1446 ; 0x67f000
00000000000d9bd0	add	x20, x20, #0x120
00000000000d9bd4	cbz	w8, 0xd9c34
00000000000d9bd8	ldr	x8, [x19]
00000000000d9bdc	ldr	x8, [x8, #0x20]
00000000000d9be0	ldr	x1, [x8, #0x70]
00000000000d9be4	mov	x0, sp
00000000000d9be8	mov	x2, x19
00000000000d9bec	mov	w3, #0x0
00000000000d9bf0	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
00000000000d9bf4	ldr	x8, [x19]
00000000000d9bf8	ldr	x8, [x8, #0x20]
00000000000d9bfc	ldr	x8, [x8, #0x70]
00000000000d9c00	ldr	x0, [x8, #0x8]
00000000000d9c04	mov	x19, sp
00000000000d9c08	mov	x1, sp
00000000000d9c0c	mov	w2, #0x1
00000000000d9c10	mov	w3, #0x0
00000000000d9c14	bl	__ZN12DocumentBase29MaybeRepositionOffpageObjectsERK11CdSelectionbb
00000000000d9c18	add	x8, x20, #0x10
00000000000d9c1c	str	x8, [sp]
00000000000d9c20	add	x0, x19, #0x238
00000000000d9c24	ldr	x1, [sp, #0x240]
00000000000d9c28	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000d9c2c	mov	x0, sp
00000000000d9c30	bl	__ZN11CdSelectionD2Ev
00000000000d9c34	add	x8, x20, #0x10
00000000000d9c38	str	x8, [sp, #0x278]
00000000000d9c3c	add	x8, sp, #0x278
00000000000d9c40	add	x0, x8, #0x238
00000000000d9c44	ldr	x1, [sp, #0x4b8]
00000000000d9c48	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000d9c4c	add	x0, sp, #0x278
00000000000d9c50	bl	__ZN11CdSelectionD2Ev
00000000000d9c54	add	sp, sp, #0x550
00000000000d9c58	ldp	x29, x30, [sp, #0x70]
00000000000d9c5c	ldp	x20, x19, [sp, #0x60]
00000000000d9c60	ldp	x22, x21, [sp, #0x50]
00000000000d9c64	ldp	x24, x23, [sp, #0x40]
00000000000d9c68	ldp	x26, x25, [sp, #0x30]
00000000000d9c6c	ldp	x28, x27, [sp, #0x20]
00000000000d9c70	ldp	d9, d8, [sp, #0x10]
00000000000d9c74	ldp	d11, d10, [sp], #0x80
00000000000d9c78	ret
00000000000d9c7c	mov	x19, x0
00000000000d9c80	mov	x0, sp
00000000000d9c84	bl	__ZN14CdSetSelectionD1Ev
00000000000d9c88	b	0xd9ca4
00000000000d9c8c	b	0xd9ca0
00000000000d9c90	b	0xd9ca0
00000000000d9c94	b	0xd9ca0
00000000000d9c98	b	0xd9ca0
00000000000d9c9c	b	0xd9ca0
00000000000d9ca0	mov	x19, x0
00000000000d9ca4	add	x0, sp, #0x278
00000000000d9ca8	bl	__ZN14CdSetSelectionD1Ev
00000000000d9cac	mov	x0, x19
00000000000d9cb0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ReactionNeatener::StraightenObjectsOnRightSideOfArrow(RxnReactionStep const&, double)`

- **符号原名**：`__ZN16ReactionNeatener35StraightenObjectsOnRightSideOfArrowERK15RxnReactionStepd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：194 行

```asm
00000000000dabec	stp	d9, d8, [sp, #-0x70]!
00000000000dabf0	stp	x28, x27, [sp, #0x10]
00000000000dabf4	stp	x26, x25, [sp, #0x20]
00000000000dabf8	stp	x24, x23, [sp, #0x30]
00000000000dabfc	stp	x22, x21, [sp, #0x40]
00000000000dac00	stp	x20, x19, [sp, #0x50]
00000000000dac04	stp	x29, x30, [sp, #0x60]
00000000000dac08	add	x29, sp, #0x60
00000000000dac0c	sub	sp, sp, #0x2f0
00000000000dac10	str	q0, [sp, #0x10]
00000000000dac14	mov	x19, x1
00000000000dac18	mov	x20, x0
00000000000dac1c	mov	x21, x8
00000000000dac20	ldr	x0, [x1, #0xd8]
00000000000dac24	bl	__ZNK7CDArrow21GetApparentStartPointEv
00000000000dac28	ldp	x25, x8, [x19, #0x18]
00000000000dac2c	cmp	x25, x8
00000000000dac30	b.eq	0xdae90
00000000000dac34	add	x26, x19, #0xc8
00000000000dac38	add	x8, sp, #0x50
00000000000dac3c	add	x27, x8, #0x8
00000000000dac40	add	x22, x20, #0x28
00000000000dac44	movi.2d	v1, #0000000000000000
00000000000dac48	ldr	q0, [sp, #0x10]
00000000000dac4c	mov.d	v1[0], v0[0]
00000000000dac50	str	q1, [sp]
00000000000dac54	movi	d8, #0000000000000000
00000000000dac58	fmov	d9, #0.50000000
00000000000dac5c	ldr	x24, [x25], #0x8
00000000000dac60	add	x8, sp, #0x80
00000000000dac64	mov	x0, x20
00000000000dac68	mov	x1, x24
00000000000dac6c	mov	x2, x21
00000000000dac70	mov	x3, x19
00000000000dac74	ldr	q0, [sp, #0x10]
00000000000dac78	bl	__ZN16ReactionNeatener41VerticallAlignToRightOfPositionWithObjectER8CDObjectRKN2cs15PointTemplate3DIdEERK15RxnReactionStepd
00000000000dac7c	ldr	q0, [sp, #0x80]
00000000000dac80	str	q0, [x21]
00000000000dac84	ldr	d0, [sp, #0x90]
00000000000dac88	str	d0, [x21, #0x10]
00000000000dac8c	ldr	x8, [x19, #0x20]
00000000000dac90	cmp	x25, x8
00000000000dac94	b.eq	0xdae90
00000000000dac98	ldr	x10, [x26]
00000000000dac9c	cbz	x10, 0xdace4
00000000000daca0	mov	x9, x26
00000000000daca4	ldr	x11, [x10, #0x20]
00000000000daca8	add	x12, x10, #0x8
00000000000dacac	cmp	x11, x24
00000000000dacb0	csel	x11, x12, x10, lo
00000000000dacb4	csel	x9, x9, x10, lo
00000000000dacb8	ldr	x10, [x11]
00000000000dacbc	cbnz	x10, 0xdaca4
00000000000dacc0	cmp	x9, x26
00000000000dacc4	b.eq	0xdace4
00000000000dacc8	ldr	x10, [x9, #0x20]
00000000000daccc	cmp	x24, x10
00000000000dacd0	b.lo	0xdace4
00000000000dacd4	ldr	x23, [x9, #0x28]
00000000000dacd8	cbz	x23, 0xdace4
00000000000dacdc	ldr	x24, [x23, #0x30]
00000000000dace0	b	0xdad18
00000000000dace4	ldrb	w9, [x20]
00000000000dace8	cbz	w9, 0xdae88
00000000000dacec	ldr	x8, [x19, #0xd8]
00000000000dacf0	ldr	x28, [x8, #0x30]
00000000000dacf4	ldr	x2, [x25]
00000000000dacf8	mov	x0, x20
00000000000dacfc	mov	x1, x24
00000000000dad00	mov	x3, x19
00000000000dad04	bl	__ZN16ReactionNeatener14CreateNextPlusERK8CDObjectS2_RK15RxnReactionStep
00000000000dad08	mov	x23, x0
00000000000dad0c	ldr	x8, [x0, #0x30]
00000000000dad10	cmp	x8, #0x0
00000000000dad14	csel	x24, x28, x8, eq
00000000000dad18	ldr	x8, [x23]
00000000000dad1c	ldr	x9, [x8, #0x1d0]
00000000000dad20	sub	x8, x29, #0x90
00000000000dad24	mov	x0, x23
00000000000dad28	blr	x9
00000000000dad2c	ldp	d1, d0, [x29, #-0x90]
00000000000dad30	ldur	d2, [x29, #-0x80]
00000000000dad34	fadd	d1, d1, d2
00000000000dad38	fmul	d1, d1, d9
00000000000dad3c	ldr	q2, [x21]
00000000000dad40	ldr	q3, [sp]
00000000000dad44	fadd.2d	v2, v2, v3
00000000000dad48	mov.d	v0[1], v1[0]
00000000000dad4c	fsub.2d	v0, v2, v0
00000000000dad50	str	q0, [sp, #0x30]
00000000000dad54	ext.16b	v0, v0, v0, #0x8
00000000000dad58	str	q0, [sp, #0x40]
00000000000dad5c	fcmeq.2d	v0, v0, #0.0
00000000000dad60	mvn.16b	v0, v0
00000000000dad64	xtn.2s	v0, v0
00000000000dad68	mov.s	w8, v0[1]
00000000000dad6c	tbnz	w8, #0x0, 0xdad88
00000000000dad70	fmov	w8, s0
00000000000dad74	tbnz	w8, #0x0, 0xdad88
00000000000dad78	ldr	d0, [x21, #0x10]
00000000000dad7c	fadd	d0, d0, d8
00000000000dad80	fcmp	d0, #0.0
00000000000dad84	b.eq	0xdadd0
00000000000dad88	add	x0, sp, #0x80
00000000000dad8c	mov	x1, x23
00000000000dad90	bl	__ZN16CdSpecificObjectC1EPK8CDObject
00000000000dad94	stp	xzr, xzr, [x27]
00000000000dad98	mov	x8, #0x3ff0000000000000
00000000000dad9c	str	x8, [sp, #0x50]
00000000000dada0	str	x8, [sp, #0x68]
00000000000dada4	movi.2d	v0, #0000000000000000
00000000000dada8	ldr	q1, [sp, #0x40]
00000000000dadac	fadd.2d	v0, v1, v0
00000000000dadb0	ext.16b	v0, v0, v0, #0x8
00000000000dadb4	str	q0, [sp, #0x70]
00000000000dadb8	add	x0, sp, #0x80
00000000000dadbc	add	x1, sp, #0x50
00000000000dadc0	mov	w2, #0x0
00000000000dadc4	bl	__Z13MoveStructureRK11CdSelectionRKN2cs16MatrixTemplate2DIdEEb
00000000000dadc8	add	x0, sp, #0x80
00000000000dadcc	bl	__ZN11CdSelectionD2Ev
00000000000dadd0	ldr	x8, [x23]
00000000000dadd4	ldr	x8, [x8, #0x48]
00000000000dadd8	mov	x0, x23
00000000000daddc	mov	x1, x24
00000000000dade0	blr	x8
00000000000dade4	ldur	d0, [x29, #-0x78]
00000000000dade8	ldr	q1, [sp, #0x30]
00000000000dadec	fadd	d0, d1, d0
00000000000dadf0	str	d0, [x21]
00000000000dadf4	stp	xzr, xzr, [x27]
00000000000dadf8	str	x27, [sp, #0x50]
00000000000dadfc	str	x23, [sp, #0x80]
00000000000dae00	add	x0, sp, #0x50
00000000000dae04	add	x1, sp, #0x80
00000000000dae08	add	x2, sp, #0x80
00000000000dae0c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000dae10	ldur	q1, [x29, #-0x90]
00000000000dae14	ldur	q0, [x29, #-0x80]
00000000000dae18	stp	q1, q0, [sp, #0x20]
00000000000dae1c	add	x0, sp, #0x80
00000000000dae20	add	x1, sp, #0x50
00000000000dae24	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000000dae28	ldr	q1, [sp, #0x40]
00000000000dae2c	ldr	q0, [sp, #0x20]
00000000000dae30	fadd.2d	v0, v1, v0
00000000000dae34	stur	q0, [sp, #0x98]
00000000000dae38	ldr	q0, [sp, #0x30]
00000000000dae3c	fadd.2d	v0, v1, v0
00000000000dae40	stur	q0, [sp, #0xa8]
00000000000dae44	ldp	x8, x9, [x20, #0x30]
00000000000dae48	cmp	x8, x9
00000000000dae4c	b.hs	0xdae60
00000000000dae50	add	x1, sp, #0x80
00000000000dae54	mov	x0, x22
00000000000dae58	bl	__ZNSt3__16vectorIN16ReactionNeatener7RxnPartENS_9allocatorIS2_EEE22__construct_one_at_endB8ue170006IJS2_EEEvDpOT_
00000000000dae5c	b	0xdae6c
00000000000dae60	add	x1, sp, #0x80
00000000000dae64	mov	x0, x22
00000000000dae68	bl	__ZNSt3__16vectorIN16ReactionNeatener7RxnPartENS_9allocatorIS2_EEE21__push_back_slow_pathIS2_EEvOT_
00000000000dae6c	ldr	x1, [sp, #0x88]
00000000000dae70	add	x0, sp, #0x80
00000000000dae74	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000dae78	ldr	x1, [sp, #0x58]
00000000000dae7c	add	x0, sp, #0x50
00000000000dae80	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000dae84	ldr	x8, [x19, #0x20]
00000000000dae88	cmp	x25, x8
00000000000dae8c	b.ne	0xdac5c
00000000000dae90	add	sp, sp, #0x2f0
00000000000dae94	ldp	x29, x30, [sp, #0x60]
00000000000dae98	ldp	x20, x19, [sp, #0x50]
00000000000dae9c	ldp	x22, x21, [sp, #0x40]
00000000000daea0	ldp	x24, x23, [sp, #0x30]
00000000000daea4	ldp	x26, x25, [sp, #0x20]
00000000000daea8	ldp	x28, x27, [sp, #0x10]
00000000000daeac	ldp	d9, d8, [sp], #0x70
00000000000daeb0	ret
00000000000daeb4	mov	x19, x0
00000000000daeb8	add	x0, sp, #0x80
00000000000daebc	bl	__ZN11CdSelectionD2Ev
00000000000daec0	b	0xdaeec
00000000000daec4	mov	x19, x0
00000000000daec8	ldr	x1, [sp, #0x88]
00000000000daecc	add	x0, sp, #0x80
00000000000daed0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000daed4	b	0xdaee0
00000000000daed8	b	0xdaedc
00000000000daedc	mov	x19, x0
00000000000daee0	ldr	x1, [sp, #0x58]
00000000000daee4	add	x0, sp, #0x50
00000000000daee8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000daeec	mov	x0, x19
00000000000daef0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ReactionNeatener::StraightenObjectsOnLeftSideOfArrow(RxnReactionStep const&, double)`

- **符号原名**：`__ZN16ReactionNeatener34StraightenObjectsOnLeftSideOfArrowERK15RxnReactionStepd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：182 行

```asm
00000000000da914	stp	d15, d14, [sp, #-0xa0]!
00000000000da918	stp	d13, d12, [sp, #0x10]
00000000000da91c	stp	d11, d10, [sp, #0x20]
00000000000da920	stp	d9, d8, [sp, #0x30]
00000000000da924	stp	x28, x27, [sp, #0x40]
00000000000da928	stp	x26, x25, [sp, #0x50]
00000000000da92c	stp	x24, x23, [sp, #0x60]
00000000000da930	stp	x22, x21, [sp, #0x70]
00000000000da934	stp	x20, x19, [sp, #0x80]
00000000000da938	stp	x29, x30, [sp, #0x90]
00000000000da93c	add	x29, sp, #0x90
00000000000da940	sub	sp, sp, #0x2b0
00000000000da944	fmov	d8, d0
00000000000da948	mov	x19, x1
00000000000da94c	mov	x20, x0
00000000000da950	ldr	x0, [x1, #0xd8]
00000000000da954	sub	x8, x29, #0xb0
00000000000da958	bl	__ZNK7CDArrow19GetApparentEndPointEv
00000000000da95c	ldp	x8, x22, [x19]
00000000000da960	cmp	x22, x8
00000000000da964	b.eq	0xdab7c
00000000000da968	add	x24, x19, #0xc8
00000000000da96c	mov	x8, sp
00000000000da970	add	x25, x8, #0x8
00000000000da974	add	x21, x20, #0x28
00000000000da978	movi	d9, #0000000000000000
00000000000da97c	mov	x26, #0x3ff0000000000000
00000000000da980	mov	x27, x22
00000000000da984	ldr	x23, [x27, #-0x8]!
00000000000da988	add	x8, sp, #0x30
00000000000da98c	sub	x2, x29, #0xb0
00000000000da990	mov	x0, x20
00000000000da994	mov	x1, x23
00000000000da998	mov	x3, x19
00000000000da99c	fmov	d0, d8
00000000000da9a0	bl	__ZN16ReactionNeatener41VerticallyAlignToLeftOfPositionWithObjectER8CDObjectRKN2cs15PointTemplate3DIdEERK15RxnReactionStepd
00000000000da9a4	ldr	q0, [sp, #0x30]
00000000000da9a8	stur	q0, [x29, #-0xb0]
00000000000da9ac	ldr	d0, [sp, #0x40]
00000000000da9b0	stur	d0, [x29, #-0xa0]
00000000000da9b4	ldr	x8, [x19]
00000000000da9b8	cmp	x27, x8
00000000000da9bc	b.eq	0xdab7c
00000000000da9c0	ldur	x2, [x22, #-0x10]
00000000000da9c4	ldr	x10, [x24]
00000000000da9c8	cbz	x10, 0xdaa10
00000000000da9cc	mov	x9, x24
00000000000da9d0	ldr	x11, [x10, #0x20]
00000000000da9d4	add	x12, x10, #0x8
00000000000da9d8	cmp	x11, x2
00000000000da9dc	csel	x11, x12, x10, lo
00000000000da9e0	csel	x9, x9, x10, lo
00000000000da9e4	ldr	x10, [x11]
00000000000da9e8	cbnz	x10, 0xda9d0
00000000000da9ec	cmp	x9, x24
00000000000da9f0	b.eq	0xdaa10
00000000000da9f4	ldr	x10, [x9, #0x20]
00000000000da9f8	cmp	x2, x10
00000000000da9fc	b.lo	0xdaa10
00000000000daa00	ldr	x22, [x9, #0x28]
00000000000daa04	cbz	x22, 0xdaa10
00000000000daa08	ldr	x23, [x22, #0x30]
00000000000daa0c	b	0xdaa40
00000000000daa10	ldrb	w9, [x20]
00000000000daa14	cbz	w9, 0xdab70
00000000000daa18	ldr	x8, [x19, #0xd8]
00000000000daa1c	ldr	x28, [x8, #0x30]
00000000000daa20	mov	x0, x20
00000000000daa24	mov	x1, x23
00000000000daa28	mov	x3, x19
00000000000daa2c	bl	__ZN16ReactionNeatener14CreateNextPlusERK8CDObjectS2_RK15RxnReactionStep
00000000000daa30	mov	x22, x0
00000000000daa34	ldr	x8, [x0, #0x30]
00000000000daa38	cmp	x8, #0x0
00000000000daa3c	csel	x23, x28, x8, eq
00000000000daa40	ldr	x8, [x22]
00000000000daa44	ldr	x9, [x8, #0x1d0]
00000000000daa48	sub	x8, x29, #0xd0
00000000000daa4c	mov	x0, x22
00000000000daa50	blr	x9
00000000000daa54	ldp	d0, d1, [x29, #-0xb0]
00000000000daa58	fsub	d0, d0, d8
00000000000daa5c	fadd	d1, d1, d9
00000000000daa60	ldp	d4, d2, [x29, #-0xc0]
00000000000daa64	ldur	d3, [x29, #-0xd0]
00000000000daa68	fadd	d3, d3, d4
00000000000daa6c	fmov	d4, #-0.50000000
00000000000daa70	fmul	d3, d3, d4
00000000000daa74	fsub	d11, d0, d2
00000000000daa78	fadd	d12, d1, d3
00000000000daa7c	fcmp	d11, #0.0
00000000000daa80	b.ne	0xdaa9c
00000000000daa84	fcmp	d12, #0.0
00000000000daa88	b.ne	0xdaa9c
00000000000daa8c	ldur	d0, [x29, #-0xa0]
00000000000daa90	fadd	d0, d0, d9
00000000000daa94	fcmp	d0, #0.0
00000000000daa98	b.eq	0xdaad8
00000000000daa9c	add	x0, sp, #0x30
00000000000daaa0	mov	x1, x22
00000000000daaa4	bl	__ZN16CdSpecificObjectC1EPK8CDObject
00000000000daaa8	stp	xzr, xzr, [x25]
00000000000daaac	str	x26, [sp]
00000000000daab0	str	x26, [sp, #0x18]
00000000000daab4	fadd	d0, d11, d9
00000000000daab8	fadd	d1, d12, d9
00000000000daabc	stp	d0, d1, [sp, #0x20]
00000000000daac0	add	x0, sp, #0x30
00000000000daac4	mov	x1, sp
00000000000daac8	mov	w2, #0x0
00000000000daacc	bl	__Z13MoveStructureRK11CdSelectionRKN2cs16MatrixTemplate2DIdEEb
00000000000daad0	add	x0, sp, #0x30
00000000000daad4	bl	__ZN11CdSelectionD2Ev
00000000000daad8	ldr	x8, [x22]
00000000000daadc	ldr	x8, [x8, #0x48]
00000000000daae0	mov	x0, x22
00000000000daae4	mov	x1, x23
00000000000daae8	blr	x8
00000000000daaec	ldur	d0, [x29, #-0xc8]
00000000000daaf0	fadd	d0, d11, d0
00000000000daaf4	stur	d0, [x29, #-0xb0]
00000000000daaf8	stp	xzr, xzr, [x25]
00000000000daafc	str	x25, [sp]
00000000000dab00	str	x22, [sp, #0x30]
00000000000dab04	mov	x0, sp
00000000000dab08	add	x1, sp, #0x30
00000000000dab0c	add	x2, sp, #0x30
00000000000dab10	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000dab14	ldr	x22, [x21]
00000000000dab18	ldp	d14, d15, [x29, #-0xd0]
00000000000dab1c	ldp	d10, d13, [x29, #-0xc0]
00000000000dab20	add	x0, sp, #0x30
00000000000dab24	mov	x1, sp
00000000000dab28	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000000dab2c	fadd	d0, d12, d10
00000000000dab30	fadd	d1, d12, d14
00000000000dab34	fadd	d2, d11, d15
00000000000dab38	stp	d1, d2, [sp, #0x48]
00000000000dab3c	fadd	d1, d11, d13
00000000000dab40	stp	d0, d1, [sp, #0x58]
00000000000dab44	add	x2, sp, #0x30
00000000000dab48	mov	x0, x21
00000000000dab4c	mov	x1, x22
00000000000dab50	bl	__ZNSt3__16vectorIN16ReactionNeatener7RxnPartENS_9allocatorIS2_EEE6insertENS_11__wrap_iterIPKS2_EEOS2_
00000000000dab54	ldr	x1, [sp, #0x38]
00000000000dab58	add	x0, sp, #0x30
00000000000dab5c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000dab60	ldr	x1, [sp, #0x8]
00000000000dab64	mov	x0, sp
00000000000dab68	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000dab6c	ldr	x8, [x19]
00000000000dab70	mov	x22, x27
00000000000dab74	cmp	x27, x8
00000000000dab78	b.ne	0xda984
00000000000dab7c	add	sp, sp, #0x2b0
00000000000dab80	ldp	x29, x30, [sp, #0x90]
00000000000dab84	ldp	x20, x19, [sp, #0x80]
00000000000dab88	ldp	x22, x21, [sp, #0x70]
00000000000dab8c	ldp	x24, x23, [sp, #0x60]
00000000000dab90	ldp	x26, x25, [sp, #0x50]
00000000000dab94	ldp	x28, x27, [sp, #0x40]
00000000000dab98	ldp	d9, d8, [sp, #0x30]
00000000000dab9c	ldp	d11, d10, [sp, #0x20]
00000000000daba0	ldp	d13, d12, [sp, #0x10]
00000000000daba4	ldp	d15, d14, [sp], #0xa0
00000000000daba8	ret
00000000000dabac	mov	x19, x0
00000000000dabb0	add	x0, sp, #0x30
00000000000dabb4	bl	__ZN11CdSelectionD2Ev
00000000000dabb8	b	0xdabe4
00000000000dabbc	mov	x19, x0
00000000000dabc0	ldr	x1, [sp, #0x38]
00000000000dabc4	add	x0, sp, #0x30
00000000000dabc8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000dabcc	b	0xdabd8
00000000000dabd0	b	0xdabd4
00000000000dabd4	mov	x19, x0
00000000000dabd8	ldr	x1, [sp, #0x8]
00000000000dabdc	mov	x0, sp
00000000000dabe0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000dabe4	mov	x0, x19
00000000000dabe8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ReactionNeatener::Neaten(CdSelection const&)`

- **符号原名**：`__ZN16ReactionNeatener6NeatenERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：134 行

```asm
00000000000d81f8	sub	sp, sp, #0xc0
00000000000d81fc	stp	x24, x23, [sp, #0x80]
00000000000d8200	stp	x22, x21, [sp, #0x90]
00000000000d8204	stp	x20, x19, [sp, #0xa0]
00000000000d8208	stp	x29, x30, [sp, #0xb0]
00000000000d820c	add	x29, sp, #0xb0
00000000000d8210	mov	x20, x1
00000000000d8214	mov	x22, x0
00000000000d8218	bl	__ZNK16ReactionNeatener12IsNeatenableERK11CdSelection
00000000000d821c	mov	x19, x0
00000000000d8220	cbz	w0, 0xd83a8
00000000000d8224	mov	x0, x20
00000000000d8228	bl	__ZNK11CdSelection17GetRxnInterpreterEv
00000000000d822c	bl	__ZNK14RxnInterpreter10GetSchemesEv
00000000000d8230	mov	x8, x0
00000000000d8234	add	x0, x22, #0x10
00000000000d8238	cmp	x0, x8
00000000000d823c	b.eq	0xd8250
00000000000d8240	ldp	x1, x2, [x8]
00000000000d8244	sub	x8, x2, x1
00000000000d8248	asr	x3, x8, #5
00000000000d824c	bl	__ZNSt3__16vectorI9RxnSchemeNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
00000000000d8250	add	x21, sp, #0x20
00000000000d8254	add	x8, sp, #0x20
00000000000d8258	mov	x0, x20
00000000000d825c	bl	__ZN12_GLOBAL__N_130FindReactionObjectsInSelectionERK11CdSelection
00000000000d8260	add	x24, x22, #0x40
00000000000d8264	cmp	x24, x21
00000000000d8268	b.eq	0xd827c
00000000000d826c	ldr	x1, [sp, #0x20]
00000000000d8270	add	x2, x21, #0x8
00000000000d8274	mov	x0, x24
00000000000d8278	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
00000000000d827c	add	x21, x21, #0x30
00000000000d8280	add	x0, x22, #0x58
00000000000d8284	cmp	x0, x21
00000000000d8288	b.eq	0xd829c
00000000000d828c	ldr	x1, [sp, #0x50]
00000000000d8290	add	x8, sp, #0x20
00000000000d8294	add	x2, x8, #0x38
00000000000d8298	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDTextP8CDObjectEENS_19__map_value_compareIS3_S6_NS_4lessIS3_EELb1EEENS_9allocatorIS6_EEE14__assign_multiINS_21__tree_const_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEEEvT_SL_
00000000000d829c	add	x8, sp, #0x20
00000000000d82a0	add	x23, x8, #0x48
00000000000d82a4	add	x0, x22, #0x70
00000000000d82a8	cmp	x0, x23
00000000000d82ac	b.eq	0xd82bc
00000000000d82b0	ldr	x1, [sp, #0x68]
00000000000d82b4	add	x2, x8, #0x50
00000000000d82b8	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDTextN2cs15PointTemplate3DIdEEEENS_19__map_value_compareIS3_S7_NS_4lessIS3_EELb1EEENS_9allocatorIS7_EEE14__assign_multiINS_21__tree_const_iteratorIS7_PNS_11__tree_nodeIS7_PvEElEEEEvT_SM_
00000000000d82bc	mov	x8, sp
00000000000d82c0	mov	x0, x24
00000000000d82c4	mov	w1, #0x0
00000000000d82c8	bl	0x574b28 ; symbol stub for: __ZNK11CDObjectSetI8CDObjectE7GetRectEb
00000000000d82cc	ldp	q0, q1, [sp]
00000000000d82d0	stur	q0, [x22, #0x88]
00000000000d82d4	stur	q1, [x22, #0x98]
00000000000d82d8	ldr	x24, [x20, #0x10]
00000000000d82dc	mov	x8, sp
00000000000d82e0	mov	x0, x20
00000000000d82e4	bl	__ZNK11CdSelection23GetObjectsLogicalBoundsEv
00000000000d82e8	mov	x1, sp
00000000000d82ec	mov	x0, x24
00000000000d82f0	bl	__ZN4Page12ModifiedRectERKN2cs12RectTemplateIdEE
00000000000d82f4	adrp	x24, 1588 ; 0x70c000
00000000000d82f8	add	x24, x24, #0x768
00000000000d82fc	ldrh	w8, [x24]
00000000000d8300	add	w8, w8, #0x1
00000000000d8304	strh	w8, [x24]
00000000000d8308	mov	x0, x22
00000000000d830c	bl	__ZN16ReactionNeatener18StraightenReactionEv
00000000000d8310	mov	x0, x22
00000000000d8314	mov	x1, x20
00000000000d8318	bl	__ZN16ReactionNeatener25WrapWithBracketRelocationERK11CdSelection
00000000000d831c	ldr	x8, [x20]
00000000000d8320	ldr	x8, [x8, #0x10]
00000000000d8324	mov	x0, x20
00000000000d8328	blr	x8
00000000000d832c	mov	x1, x0
00000000000d8330	mov	x0, sp
00000000000d8334	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000000d8338	mov	x0, sp
00000000000d833c	bl	__ZN12_GLOBAL__N_124UpdateChemicalPropertiesERK11CDObjectSetI8CDObjectE
00000000000d8340	ldr	x1, [sp, #0x8]
00000000000d8344	mov	x0, sp
00000000000d8348	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000d834c	ldrh	w8, [x24]
00000000000d8350	sub	w8, w8, #0x1
00000000000d8354	strh	w8, [x24]
00000000000d8358	ldr	x22, [x20, #0x10]
00000000000d835c	mov	x8, sp
00000000000d8360	mov	x0, x20
00000000000d8364	bl	__ZNK11CdSelection23GetObjectsLogicalBoundsEv
00000000000d8368	mov	x1, sp
00000000000d836c	mov	x0, x22
00000000000d8370	bl	__ZN4Page12ModifiedRectERKN2cs12RectTemplateIdEE
00000000000d8374	ldr	x1, [sp, #0x70]
00000000000d8378	mov	x0, x23
00000000000d837c	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDTextN2cs15PointTemplate3DIdEEEENS_19__map_value_compareIS3_S7_NS_4lessIS3_EELb1EEENS_9allocatorIS7_EEE7destroyEPNS_11__tree_nodeIS7_PvEE
00000000000d8380	ldr	x1, [sp, #0x58]
00000000000d8384	mov	x0, x21
00000000000d8388	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDTextP8CDObjectEENS_19__map_value_compareIS3_S6_NS_4lessIS3_EELb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000000d838c	add	x8, sp, #0x20
00000000000d8390	add	x0, x8, #0x18
00000000000d8394	ldr	x1, [sp, #0x40]
00000000000d8398	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000d839c	ldr	x1, [sp, #0x28]
00000000000d83a0	add	x0, sp, #0x20
00000000000d83a4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000d83a8	mov	x0, x19
00000000000d83ac	ldp	x29, x30, [sp, #0xb0]
00000000000d83b0	ldp	x20, x19, [sp, #0xa0]
00000000000d83b4	ldp	x22, x21, [sp, #0x90]
00000000000d83b8	ldp	x24, x23, [sp, #0x80]
00000000000d83bc	add	sp, sp, #0xc0
00000000000d83c0	ret
00000000000d83c4	mov	x19, x0
00000000000d83c8	ldr	x1, [sp, #0x8]
00000000000d83cc	mov	x0, sp
00000000000d83d0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000d83d4	b	0xd83ec
00000000000d83d8	b	0xd83fc
00000000000d83dc	b	0xd83fc
00000000000d83e0	b	0xd83fc
00000000000d83e4	b	0xd83e8
00000000000d83e8	mov	x19, x0
00000000000d83ec	ldrh	w8, [x24]
00000000000d83f0	sub	w8, w8, #0x1
00000000000d83f4	strh	w8, [x24]
00000000000d83f8	b	0xd8400
00000000000d83fc	mov	x19, x0
00000000000d8400	add	x0, sp, #0x20
00000000000d8404	bl	__ZN12_GLOBAL__N_112ReactionInfoD1Ev
00000000000d8408	mov	x0, x19
00000000000d840c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ReactionNeatener::VerticallAlignToRightOfPositionWithObject(CDObject&, cs::PointTemplate3D<double> const&, RxnReactionStep const&, double)`

- **符号原名**：`__ZN16ReactionNeatener41VerticallAlignToRightOfPositionWithObjectER8CDObjectRKN2cs15PointTemplate3DIdEERK15RxnReactionStepd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：115 行

```asm
00000000000db344	sub	sp, sp, #0x100
00000000000db348	stp	d9, d8, [sp, #0xb0]
00000000000db34c	stp	x24, x23, [sp, #0xc0]
00000000000db350	stp	x22, x21, [sp, #0xd0]
00000000000db354	stp	x20, x19, [sp, #0xe0]
00000000000db358	stp	x29, x30, [sp, #0xf0]
00000000000db35c	add	x29, sp, #0xf0
00000000000db360	str	q0, [sp, #0x30]
00000000000db364	mov	x22, x3
00000000000db368	mov	x20, x2
00000000000db36c	mov	x23, x1
00000000000db370	mov	x21, x0
00000000000db374	mov	x19, x8
00000000000db378	ldr	x8, [x1]
00000000000db37c	ldr	x9, [x8, #0x1d0]
00000000000db380	sub	x8, x29, #0x60
00000000000db384	mov	x0, x1
00000000000db388	blr	x9
00000000000db38c	ldr	d8, [x20, #0x10]
00000000000db390	ldp	d1, d0, [x29, #-0x60]
00000000000db394	ldur	d2, [x29, #-0x50]
00000000000db398	fadd	d1, d1, d2
00000000000db39c	fmov	d2, #0.50000000
00000000000db3a0	fmul	d1, d1, d2
00000000000db3a4	ldr	q2, [x20]
00000000000db3a8	movi.2d	v3, #0000000000000000
00000000000db3ac	ldr	q4, [sp, #0x30]
00000000000db3b0	mov.d	v3[0], v4[0]
00000000000db3b4	fadd.2d	v2, v2, v3
00000000000db3b8	mov.d	v0[1], v1[0]
00000000000db3bc	fsub.2d	v0, v2, v0
00000000000db3c0	str	q0, [sp]
00000000000db3c4	ext.16b	v0, v0, v0, #0x8
00000000000db3c8	str	q0, [sp, #0x30]
00000000000db3cc	add	x8, sp, #0x78
00000000000db3d0	mov	x0, x23
00000000000db3d4	mov	x1, x22
00000000000db3d8	bl	__ZN12_GLOBAL__N_143GetGroupedObjectsForStraighteningFromObjectER8CDObjectRK15RxnReactionStep
00000000000db3dc	ldr	q0, [sp, #0x30]
00000000000db3e0	fcmeq.2d	v0, v0, #0.0
00000000000db3e4	mvn.16b	v0, v0
00000000000db3e8	xtn.2s	v0, v0
00000000000db3ec	mov.s	w8, v0[1]
00000000000db3f0	tbnz	w8, #0x0, 0xdb40c
00000000000db3f4	fmov	w8, s0
00000000000db3f8	tbnz	w8, #0x0, 0xdb40c
00000000000db3fc	movi	d0, #0000000000000000
00000000000db400	fadd	d0, d8, d0
00000000000db404	fcmp	d0, #0.0
00000000000db408	b.eq	0xdb43c
00000000000db40c	mov	x8, #0x3ff0000000000000
00000000000db410	stp	x8, xzr, [sp, #0x40]
00000000000db414	stp	xzr, x8, [sp, #0x50]
00000000000db418	ldr	q0, [sp, #0x30]
00000000000db41c	movi.2d	v1, #0000000000000000
00000000000db420	fadd.2d	v0, v0, v1
00000000000db424	ext.16b	v0, v0, v0, #0x8
00000000000db428	str	q0, [sp, #0x60]
00000000000db42c	add	x0, sp, #0x40
00000000000db430	add	x1, sp, #0x78
00000000000db434	mov	w2, #0x0
00000000000db438	bl	__Z13MoveStructureRKN2cs16MatrixTemplate2DIdEER11CDObjectSetI8CDObjectEb
00000000000db43c	ldur	q1, [x29, #-0x60]
00000000000db440	ldur	q0, [x29, #-0x50]
00000000000db444	stp	q1, q0, [sp, #0x10]
00000000000db448	add	x0, sp, #0x40
00000000000db44c	add	x1, sp, #0x78
00000000000db450	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000000db454	add	x0, x21, #0x28
00000000000db458	ldr	q1, [sp, #0x30]
00000000000db45c	ldr	q0, [sp, #0x10]
00000000000db460	fadd.2d	v0, v1, v0
00000000000db464	stur	q0, [sp, #0x58]
00000000000db468	ldr	q0, [sp, #0x20]
00000000000db46c	fadd.2d	v0, v1, v0
00000000000db470	stur	q0, [sp, #0x68]
00000000000db474	ldp	x8, x9, [x21, #0x30]
00000000000db478	cmp	x8, x9
00000000000db47c	b.hs	0xdb48c
00000000000db480	add	x1, sp, #0x40
00000000000db484	bl	__ZNSt3__16vectorIN16ReactionNeatener7RxnPartENS_9allocatorIS2_EEE22__construct_one_at_endB8ue170006IJS2_EEEvDpOT_
00000000000db488	b	0xdb494
00000000000db48c	add	x1, sp, #0x40
00000000000db490	bl	__ZNSt3__16vectorIN16ReactionNeatener7RxnPartENS_9allocatorIS2_EEE21__push_back_slow_pathIS2_EEvOT_
00000000000db494	ldr	x1, [sp, #0x48]
00000000000db498	add	x0, sp, #0x40
00000000000db49c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000db4a0	ldur	q0, [x20, #0x8]
00000000000db4a4	stur	q0, [x19, #0x8]
00000000000db4a8	ldur	d0, [x29, #-0x48]
00000000000db4ac	ldr	q1, [sp]
00000000000db4b0	fadd	d0, d1, d0
00000000000db4b4	str	d0, [x19]
00000000000db4b8	ldr	x1, [sp, #0x80]
00000000000db4bc	add	x0, sp, #0x78
00000000000db4c0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000db4c4	ldp	x29, x30, [sp, #0xf0]
00000000000db4c8	ldp	x20, x19, [sp, #0xe0]
00000000000db4cc	ldp	x22, x21, [sp, #0xd0]
00000000000db4d0	ldp	x24, x23, [sp, #0xc0]
00000000000db4d4	ldp	d9, d8, [sp, #0xb0]
00000000000db4d8	add	sp, sp, #0x100
00000000000db4dc	ret
00000000000db4e0	b	0xdb4f8
00000000000db4e4	mov	x19, x0
00000000000db4e8	ldr	x1, [sp, #0x48]
00000000000db4ec	add	x0, sp, #0x40
00000000000db4f0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000db4f4	b	0xdb4fc
00000000000db4f8	mov	x19, x0
00000000000db4fc	ldr	x1, [sp, #0x80]
00000000000db500	add	x0, sp, #0x78
00000000000db504	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000db508	mov	x0, x19
00000000000db50c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ReactionNeatener::WrapToBox(cs::RectTemplate<double> const&)`

- **符号原名**：`__ZN16ReactionNeatener9WrapToBoxERKN2cs12RectTemplateIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：108 行

```asm
00000000000dba1c	sub	sp, sp, #0x90
00000000000dba20	stp	d11, d10, [sp, #0x40]
00000000000dba24	stp	d9, d8, [sp, #0x50]
00000000000dba28	stp	x22, x21, [sp, #0x60]
00000000000dba2c	stp	x20, x19, [sp, #0x70]
00000000000dba30	stp	x29, x30, [sp, #0x80]
00000000000dba34	add	x29, sp, #0x80
00000000000dba38	ldp	x8, x9, [x0, #0x28]
00000000000dba3c	sub	x10, x9, x8
00000000000dba40	asr	x10, x10, #3
00000000000dba44	mov	x11, #0x6db7
00000000000dba48	movk	x11, #0xb6db, lsl #16
00000000000dba4c	movk	x11, #0xdb6d, lsl #32
00000000000dba50	movk	x11, #0x6db6, lsl #48
00000000000dba54	mul	x10, x10, x11
00000000000dba58	cmp	x10, #0x3
00000000000dba5c	b.lo	0xdbbb0
00000000000dba60	mov	x20, x1
00000000000dba64	mov	x19, x0
00000000000dba68	ldur	d1, [x9, #-0x8]
00000000000dba6c	ldr	d0, [x8, #0x20]
00000000000dba70	fsub	d8, d1, d0
00000000000dba74	fmov	d1, #-1.00000000
00000000000dba78	fadd	d9, d8, d1
00000000000dba7c	fmov	d2, #0.50000000
00000000000dba80	fmul	d2, d8, d2
00000000000dba84	fadd	d2, d0, d2
00000000000dba88	ldur	d3, [x9, #-0x18]
00000000000dba8c	fcmp	d3, d2
00000000000dba90	ccmp	x8, x9, #0x4, gt
00000000000dba94	b.eq	0xdbac0
00000000000dba98	mov	x10, x8
00000000000dba9c	ldr	d3, [x10, #0x20]
00000000000dbaa0	fcmp	d3, d2
00000000000dbaa4	b.le	0xdbab4
00000000000dbaa8	ldr	d3, [x10, #0x30]
00000000000dbaac	fsub	d3, d3, d0
00000000000dbab0	fadd	d9, d3, d1
00000000000dbab4	add	x10, x10, #0x38
00000000000dbab8	cmp	x10, x9
00000000000dbabc	b.ne	0xdba9c
00000000000dbac0	ldr	d1, [x8, #0x18]
00000000000dbac4	stp	d1, d0, [sp]
00000000000dbac8	ldur	q0, [x8, #0x28]
00000000000dbacc	str	q0, [sp, #0x10]
00000000000dbad0	add	x10, x8, #0x38
00000000000dbad4	cmp	x10, x9
00000000000dbad8	b.eq	0xdbb0c
00000000000dbadc	add	x21, x8, #0x50
00000000000dbae0	add	x8, sp, #0x20
00000000000dbae4	mov	x0, sp
00000000000dbae8	mov	x1, x21
00000000000dbaec	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
00000000000dbaf0	ldp	q0, q1, [sp, #0x20]
00000000000dbaf4	stp	q0, q1, [sp]
00000000000dbaf8	ldr	x8, [x19, #0x30]
00000000000dbafc	add	x9, x21, #0x20
00000000000dbb00	add	x21, x21, #0x38
00000000000dbb04	cmp	x9, x8
00000000000dbb08	b.ne	0xdbae0
00000000000dbb0c	mov	w8, #0x1
00000000000dbb10	str	w8, [sp, #0x20]
00000000000dbb14	mov	x1, sp
00000000000dbb18	mov	x2, x20
00000000000dbb1c	mov	w3, #0x1
00000000000dbb20	bl	__ZN16ReactionNeatener13ScoreFitToBoxERKN2cs12RectTemplateIdEES4_i
00000000000dbb24	fmov	d10, d0
00000000000dbb28	fmov	d11, #-1.00000000
00000000000dbb2c	mov	x1, sp
00000000000dbb30	add	x3, sp, #0x20
00000000000dbb34	mov	x0, x19
00000000000dbb38	fmov	d0, d9
00000000000dbb3c	mov	w2, #0x0
00000000000dbb40	bl	__ZN16ReactionNeatener15TestWrapToWidthEdRN2cs12RectTemplateIdEEbPi
00000000000dbb44	mov	x21, x0
00000000000dbb48	cbz	w0, 0xdbb54
00000000000dbb4c	fmov	d1, d8
00000000000dbb50	b	0xdbb74
00000000000dbb54	ldr	w3, [sp, #0x20]
00000000000dbb58	mov	x1, sp
00000000000dbb5c	mov	x2, x20
00000000000dbb60	bl	__ZN16ReactionNeatener13ScoreFitToBoxERKN2cs12RectTemplateIdEES4_i
00000000000dbb64	fcmp	d0, d10
00000000000dbb68	fcsel	d1, d9, d8, mi
00000000000dbb6c	fmov	d10, d0
00000000000dbb70	b.gt	0xdbb98
00000000000dbb74	ldr	d0, [sp, #0x18]
00000000000dbb78	ldr	d2, [sp, #0x8]
00000000000dbb7c	fsub	d0, d0, d2
00000000000dbb80	fcmp	d0, d9
00000000000dbb84	fcsel	d0, d0, d9, mi
00000000000dbb88	fadd	d9, d0, d11
00000000000dbb8c	fmov	d8, d1
00000000000dbb90	cmp	w21, #0x1
00000000000dbb94	b.ne	0xdbb2c
00000000000dbb98	mov	x1, sp
00000000000dbb9c	mov	x0, x19
00000000000dbba0	fmov	d0, d8
00000000000dbba4	mov	w2, #0x1
00000000000dbba8	mov	x3, #0x0
00000000000dbbac	bl	__ZN16ReactionNeatener15TestWrapToWidthEdRN2cs12RectTemplateIdEEbPi
00000000000dbbb0	ldp	x29, x30, [sp, #0x80]
00000000000dbbb4	ldp	x20, x19, [sp, #0x70]
00000000000dbbb8	ldp	x22, x21, [sp, #0x60]
00000000000dbbbc	ldp	d9, d8, [sp, #0x50]
00000000000dbbc0	ldp	d11, d10, [sp, #0x40]
00000000000dbbc4	add	sp, sp, #0x90
00000000000dbbc8	ret
```

### `ReactionNeatener::VerticallyAlignToLeftOfPositionWithObject(CDObject&, cs::PointTemplate3D<double> const&, RxnReactionStep const&, double)`

- **符号原名**：`__ZN16ReactionNeatener41VerticallyAlignToLeftOfPositionWithObjectER8CDObjectRKN2cs15PointTemplate3DIdEERK15RxnReactionStepd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：101 行

```asm
00000000000daef4	sub	sp, sp, #0xe0
00000000000daef8	stp	d13, d12, [sp, #0x70]
00000000000daefc	stp	d11, d10, [sp, #0x80]
00000000000daf00	stp	d9, d8, [sp, #0x90]
00000000000daf04	stp	x24, x23, [sp, #0xa0]
00000000000daf08	stp	x22, x21, [sp, #0xb0]
00000000000daf0c	stp	x20, x19, [sp, #0xc0]
00000000000daf10	stp	x29, x30, [sp, #0xd0]
00000000000daf14	add	x29, sp, #0xd0
00000000000daf18	fmov	d8, d0
00000000000daf1c	mov	x22, x3
00000000000daf20	mov	x20, x2
00000000000daf24	mov	x23, x1
00000000000daf28	mov	x21, x0
00000000000daf2c	mov	x19, x8
00000000000daf30	ldr	x8, [x1]
00000000000daf34	ldr	x9, [x8, #0x1d0]
00000000000daf38	add	x8, sp, #0x50
00000000000daf3c	mov	x0, x1
00000000000daf40	blr	x9
00000000000daf44	ldp	d0, d1, [x20]
00000000000daf48	fsub	d0, d0, d8
00000000000daf4c	movi	d10, #0000000000000000
00000000000daf50	fadd	d1, d1, d10
00000000000daf54	ldr	d11, [x20, #0x10]
00000000000daf58	ldp	d4, d2, [sp, #0x60]
00000000000daf5c	ldr	d3, [sp, #0x50]
00000000000daf60	fadd	d3, d3, d4
00000000000daf64	fmov	d4, #-0.50000000
00000000000daf68	fmul	d3, d3, d4
00000000000daf6c	fsub	d8, d0, d2
00000000000daf70	fadd	d9, d1, d3
00000000000daf74	add	x8, sp, #0x38
00000000000daf78	mov	x0, x23
00000000000daf7c	mov	x1, x22
00000000000daf80	bl	__ZN12_GLOBAL__N_143GetGroupedObjectsForStraighteningFromObjectER8CDObjectRK15RxnReactionStep
00000000000daf84	fcmp	d8, #0.0
00000000000daf88	b.ne	0xdafa0
00000000000daf8c	fcmp	d9, #0.0
00000000000daf90	b.ne	0xdafa0
00000000000daf94	fadd	d0, d11, d10
00000000000daf98	fcmp	d0, #0.0
00000000000daf9c	b.eq	0xdafc8
00000000000dafa0	mov	x8, #0x3ff0000000000000
00000000000dafa4	stp	x8, xzr, [sp]
00000000000dafa8	stp	xzr, x8, [sp, #0x10]
00000000000dafac	fadd	d0, d8, d10
00000000000dafb0	fadd	d1, d9, d10
00000000000dafb4	stp	d0, d1, [sp, #0x20]
00000000000dafb8	mov	x0, sp
00000000000dafbc	add	x1, sp, #0x38
00000000000dafc0	mov	w2, #0x0
00000000000dafc4	bl	__Z13MoveStructureRKN2cs16MatrixTemplate2DIdEER11CDObjectSetI8CDObjectEb
00000000000dafc8	ldr	x22, [x21, #0x28]!
00000000000dafcc	ldp	d11, d12, [sp, #0x50]
00000000000dafd0	ldp	d13, d10, [sp, #0x60]
00000000000dafd4	mov	x0, sp
00000000000dafd8	add	x1, sp, #0x38
00000000000dafdc	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000000dafe0	fadd	d0, d9, d13
00000000000dafe4	fadd	d1, d9, d11
00000000000dafe8	fadd	d2, d8, d12
00000000000dafec	stp	d1, d2, [sp, #0x18]
00000000000daff0	fadd	d1, d8, d10
00000000000daff4	stp	d0, d1, [sp, #0x28]
00000000000daff8	mov	x2, sp
00000000000daffc	mov	x0, x21
00000000000db000	mov	x1, x22
00000000000db004	bl	__ZNSt3__16vectorIN16ReactionNeatener7RxnPartENS_9allocatorIS2_EEE6insertENS_11__wrap_iterIPKS2_EEOS2_
00000000000db008	ldr	x1, [sp, #0x8]
00000000000db00c	mov	x0, sp
00000000000db010	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000db014	ldur	q0, [x20, #0x8]
00000000000db018	stur	q0, [x19, #0x8]
00000000000db01c	ldr	d0, [sp, #0x58]
00000000000db020	fadd	d0, d8, d0
00000000000db024	str	d0, [x19]
00000000000db028	ldr	x1, [sp, #0x40]
00000000000db02c	add	x0, sp, #0x38
00000000000db030	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000db034	ldp	x29, x30, [sp, #0xd0]
00000000000db038	ldp	x20, x19, [sp, #0xc0]
00000000000db03c	ldp	x22, x21, [sp, #0xb0]
00000000000db040	ldp	x24, x23, [sp, #0xa0]
00000000000db044	ldp	d9, d8, [sp, #0x90]
00000000000db048	ldp	d11, d10, [sp, #0x80]
00000000000db04c	ldp	d13, d12, [sp, #0x70]
00000000000db050	add	sp, sp, #0xe0
00000000000db054	ret
00000000000db058	b	0xdb070
00000000000db05c	mov	x19, x0
00000000000db060	ldr	x1, [sp, #0x8]
00000000000db064	mov	x0, sp
00000000000db068	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000db06c	b	0xdb074
00000000000db070	mov	x19, x0
00000000000db074	ldr	x1, [sp, #0x40]
00000000000db078	add	x0, sp, #0x38
00000000000db07c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000db080	mov	x0, x19
00000000000db084	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ReactionNeatener::Neaten(RxnScheme const&)`

- **符号原名**：`__ZN16ReactionNeatener6NeatenERK9RxnScheme`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：96 行

```asm
00000000000d97f4	sub	sp, sp, #0x60
00000000000d97f8	stp	x24, x23, [sp, #0x20]
00000000000d97fc	stp	x22, x21, [sp, #0x30]
00000000000d9800	stp	x20, x19, [sp, #0x40]
00000000000d9804	stp	x29, x30, [sp, #0x50]
00000000000d9808	add	x29, sp, #0x50
00000000000d980c	mov	x19, x1
00000000000d9810	mov	x20, x0
00000000000d9814	mov	x21, x0
00000000000d9818	ldp	x22, x8, [x21, #0x10]!
00000000000d981c	cmp	x8, x22
00000000000d9820	b.eq	0xd9844
00000000000d9824	sub	x23, x8, #0x20
00000000000d9828	sub	x8, x8, #0x18
00000000000d982c	str	x8, [sp]
00000000000d9830	mov	x0, sp
00000000000d9834	bl	__ZNSt3__16vectorI15RxnReactionStepNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000d9838	mov	x8, x23
00000000000d983c	cmp	x23, x22
00000000000d9840	b.ne	0xd9824
00000000000d9844	str	x22, [x20, #0x18]
00000000000d9848	ldr	x8, [x20, #0x20]
00000000000d984c	mov	x0, x21
00000000000d9850	mov	x1, x19
00000000000d9854	cmp	x22, x8
00000000000d9858	b.eq	0xd9864
00000000000d985c	bl	__ZNSt3__16vectorI9RxnSchemeNS_9allocatorIS1_EEE22__construct_one_at_endB8ue170006IJRKS1_EEEvDpOT_
00000000000d9860	b	0xd9868
00000000000d9864	bl	__ZNSt3__16vectorI9RxnSchemeNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
00000000000d9868	ldp	x21, x22, [x20, #0x10]
00000000000d986c	sub	x8, x22, x21
00000000000d9870	cmp	x8, #0x20
00000000000d9874	b.ne	0xd9898
00000000000d9878	cmp	x21, x22
00000000000d987c	b.eq	0xd98a0
00000000000d9880	mov	x0, x21
00000000000d9884	bl	__ZNK9RxnScheme7GetTypeEv
00000000000d9888	cmp	w0, #0x4
00000000000d988c	b.ne	0xd9898
00000000000d9890	add	x21, x21, #0x20
00000000000d9894	b	0xd9878
00000000000d9898	mov	w0, #0x0
00000000000d989c	b	0xd9930
00000000000d98a0	add	x21, x20, #0x40
00000000000d98a4	mov	x0, x19
00000000000d98a8	mov	x1, x21
00000000000d98ac	bl	__ZNK9RxnScheme13GetAllObjectsER11CDObjectSetI8CDObjectE
00000000000d98b0	mov	x8, sp
00000000000d98b4	mov	x0, x21
00000000000d98b8	mov	w1, #0x0
00000000000d98bc	bl	0x574b28 ; symbol stub for: __ZNK11CDObjectSetI8CDObjectE7GetRectEb
00000000000d98c0	ldp	q0, q1, [sp]
00000000000d98c4	stur	q0, [x20, #0x88]
00000000000d98c8	stur	q1, [x20, #0x98]
00000000000d98cc	adrp	x21, 1587 ; 0x70c000
00000000000d98d0	add	x21, x21, #0x768
00000000000d98d4	ldrh	w8, [x21]
00000000000d98d8	add	w8, w8, #0x1
00000000000d98dc	strh	w8, [x21]
00000000000d98e0	mov	x0, x20
00000000000d98e4	bl	__ZN16ReactionNeatener18StraightenReactionEv
00000000000d98e8	mov	x0, x20
00000000000d98ec	bl	__ZN16ReactionNeatener4WrapEv
00000000000d98f0	mov	x8, sp
00000000000d98f4	stp	xzr, xzr, [sp, #0x8]
00000000000d98f8	add	x8, x8, #0x8
00000000000d98fc	str	x8, [sp]
00000000000d9900	mov	x1, sp
00000000000d9904	mov	x0, x19
00000000000d9908	bl	__ZNK9RxnScheme13GetAllObjectsER11CDObjectSetI8CDObjectE
00000000000d990c	mov	x0, sp
00000000000d9910	bl	__ZN12_GLOBAL__N_124UpdateChemicalPropertiesERK11CDObjectSetI8CDObjectE
00000000000d9914	ldr	x1, [sp, #0x8]
00000000000d9918	mov	x0, sp
00000000000d991c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000d9920	ldrh	w8, [x21]
00000000000d9924	sub	w8, w8, #0x1
00000000000d9928	strh	w8, [x21]
00000000000d992c	mov	w0, #0x1
00000000000d9930	ldp	x29, x30, [sp, #0x50]
00000000000d9934	ldp	x20, x19, [sp, #0x40]
00000000000d9938	ldp	x22, x21, [sp, #0x30]
00000000000d993c	ldp	x24, x23, [sp, #0x20]
00000000000d9940	add	sp, sp, #0x60
00000000000d9944	ret
00000000000d9948	mov	x19, x0
00000000000d994c	ldr	x1, [sp, #0x8]
00000000000d9950	mov	x0, sp
00000000000d9954	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000d9958	b	0xd9960
00000000000d995c	mov	x19, x0
00000000000d9960	ldrh	w8, [x21]
00000000000d9964	sub	w8, w8, #0x1
00000000000d9968	strh	w8, [x21]
00000000000d996c	mov	x0, x19
00000000000d9970	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ReactionNeatener::GetPage() const`

- **符号原名**：`__ZNK16ReactionNeatener7GetPageEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：91 行

```asm
00000000000dbcec	sub	sp, sp, #0x60
00000000000dbcf0	stp	x22, x21, [sp, #0x30]
00000000000dbcf4	stp	x20, x19, [sp, #0x40]
00000000000dbcf8	stp	x29, x30, [sp, #0x50]
00000000000dbcfc	add	x29, sp, #0x50
00000000000dbd00	ldr	x8, [x0, #0x50]
00000000000dbd04	cbz	x8, 0xdbd2c
00000000000dbd08	ldr	x8, [x0, #0x40]
00000000000dbd0c	ldr	x8, [x8, #0x20]
00000000000dbd10	cbz	x8, 0xdbd90
00000000000dbd14	ldr	x0, [x8, #0x70]
00000000000dbd18	ldp	x29, x30, [sp, #0x50]
00000000000dbd1c	ldp	x20, x19, [sp, #0x40]
00000000000dbd20	ldp	x22, x21, [sp, #0x30]
00000000000dbd24	add	sp, sp, #0x60
00000000000dbd28	ret
00000000000dbd2c	mov	w0, #0x20
00000000000dbd30	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000000dbd34	mov	x19, x0
00000000000dbd38	adrp	x1, 1340 ; 0x617000
00000000000dbd3c	add	x1, x1, #0xf67 ; literal pool for: "schemeObjs.size() > 0"
00000000000dbd40	add	x0, sp, #0x18
00000000000dbd44	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000dbd48	adrp	x1, 1340 ; 0x617000
00000000000dbd4c	add	x1, x1, #0xf7d ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/ReactionNeatener.cpp"
00000000000dbd50	mov	x0, sp
00000000000dbd54	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000dbd58	mov	w21, #0x1
00000000000dbd5c	add	x1, sp, #0x18
00000000000dbd60	mov	x2, sp
00000000000dbd64	mov	x0, x19
00000000000dbd68	mov	w3, #0x6ea
00000000000dbd6c	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000000dbd70	mov	w21, #0x0
00000000000dbd74	adrp	x1, 1439 ; 0x67a000
00000000000dbd78	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000000dbd7c	adrp	x2, 1438 ; 0x679000
00000000000dbd80	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000000dbd84	mov	x0, x19
00000000000dbd88	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000000dbd8c	b	0xdbdf0
00000000000dbd90	mov	w0, #0x20
00000000000dbd94	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000000dbd98	mov	x19, x0
00000000000dbd9c	adrp	x1, 1340 ; 0x617000
00000000000dbda0	add	x1, x1, #0xff0 ; literal pool for: "*schemeObjs.begin() != NULL"
00000000000dbda4	add	x0, sp, #0x18
00000000000dbda8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000dbdac	adrp	x1, 1340 ; 0x617000
00000000000dbdb0	add	x1, x1, #0xf7d ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/ReactionNeatener.cpp"
00000000000dbdb4	mov	x0, sp
00000000000dbdb8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000dbdbc	mov	w21, #0x1
00000000000dbdc0	add	x1, sp, #0x18
00000000000dbdc4	mov	x2, sp
00000000000dbdc8	mov	x0, x19
00000000000dbdcc	mov	w3, #0x6eb
00000000000dbdd0	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000000dbdd4	mov	w21, #0x0
00000000000dbdd8	adrp	x1, 1439 ; 0x67a000
00000000000dbddc	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000000dbde0	adrp	x2, 1438 ; 0x679000
00000000000dbde4	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000000dbde8	mov	x0, x19
00000000000dbdec	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000000dbdf0	brk	#0x1
00000000000dbdf4	b	0xdbdfc
00000000000dbdf8	b	0xdbe28
00000000000dbdfc	mov	x20, x0
00000000000dbe00	ldrsb	w8, [sp, #0x17]
00000000000dbe04	tbz	w8, #0x1f, 0xdbe10
00000000000dbe08	ldr	x0, [sp]
00000000000dbe0c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000dbe10	ldrsb	w8, [sp, #0x2f]
00000000000dbe14	tbz	w8, #0x1f, 0xdbe20
00000000000dbe18	ldr	x0, [sp, #0x18]
00000000000dbe1c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000dbe20	tbnz	w21, #0x0, 0xdbe48
00000000000dbe24	b	0xdbe50
00000000000dbe28	mov	x20, x0
00000000000dbe2c	ldrsb	w8, [sp, #0x2f]
00000000000dbe30	tbz	w8, #0x1f, 0xdbe48
00000000000dbe34	ldr	x0, [sp, #0x18]
00000000000dbe38	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000dbe3c	b	0xdbe48
00000000000dbe40	b	0xdbe44
00000000000dbe44	mov	x20, x0
00000000000dbe48	mov	x0, x19
00000000000dbe4c	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000000dbe50	mov	x0, x20
00000000000dbe54	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ReactionNeatener::MayWrapIfLinearized(RxnReactionStep const&, double, double) const`

- **符号原名**：`__ZNK16ReactionNeatener19MayWrapIfLinearizedERK15RxnReactionStepdd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：79 行

```asm
00000000000da75c	sub	sp, sp, #0x70
00000000000da760	stp	d11, d10, [sp, #0x20]
00000000000da764	stp	d9, d8, [sp, #0x30]
00000000000da768	stp	x22, x21, [sp, #0x40]
00000000000da76c	stp	x20, x19, [sp, #0x50]
00000000000da770	stp	x29, x30, [sp, #0x60]
00000000000da774	add	x29, sp, #0x60
00000000000da778	fmov	d8, d1
00000000000da77c	fmov	d9, d0
00000000000da780	mov	x20, x1
00000000000da784	mov	x19, x0
00000000000da788	ldp	x21, x22, [x1]
00000000000da78c	movi	d10, #0000000000000000
00000000000da790	cmp	x21, x22
00000000000da794	b.eq	0xda7c0
00000000000da798	ldr	x0, [x21], #0x8
00000000000da79c	ldr	x8, [x0]
00000000000da7a0	ldr	x9, [x8, #0x1d0]
00000000000da7a4	mov	x8, sp
00000000000da7a8	blr	x9
00000000000da7ac	ldr	d0, [sp, #0x18]
00000000000da7b0	ldr	d1, [sp, #0x8]
00000000000da7b4	fsub	d0, d0, d1
00000000000da7b8	fadd	d10, d10, d0
00000000000da7bc	b	0xda790
00000000000da7c0	ldp	x21, x22, [x20, #0x18]
00000000000da7c4	cmp	x21, x22
00000000000da7c8	b.eq	0xda800
00000000000da7cc	ldr	x0, [x21], #0x8
00000000000da7d0	ldr	x8, [x0]
00000000000da7d4	ldr	x9, [x8, #0x1d0]
00000000000da7d8	mov	x8, sp
00000000000da7dc	blr	x9
00000000000da7e0	ldr	d0, [sp, #0x18]
00000000000da7e4	ldr	d1, [sp, #0x8]
00000000000da7e8	fsub	d0, d0, d1
00000000000da7ec	fadd	d10, d10, d0
00000000000da7f0	cmp	x21, x22
00000000000da7f4	b.ne	0xda7cc
00000000000da7f8	ldp	x21, x8, [x20, #0x18]
00000000000da7fc	b	0xda804
00000000000da800	mov	x8, x21
00000000000da804	ldp	x10, x9, [x20]
00000000000da808	sub	x9, x9, x10
00000000000da80c	asr	x10, x9, #3
00000000000da810	ucvtf	d0, x10
00000000000da814	sub	x8, x8, x21
00000000000da818	asr	x10, x8, #3
00000000000da81c	ucvtf	d1, x10
00000000000da820	fmul	d1, d1, d9
00000000000da824	fmadd	d0, d0, d9, d1
00000000000da828	fadd	d0, d10, d0
00000000000da82c	ldrb	w10, [x19]
00000000000da830	cbz	w10, 0xda854
00000000000da834	asr	x9, x9, #2
00000000000da838	sub	x9, x9, #0x2
00000000000da83c	ucvtf	d1, x9
00000000000da840	fmadd	d0, d1, d9, d0
00000000000da844	asr	x8, x8, #2
00000000000da848	sub	x8, x8, #0x2
00000000000da84c	ucvtf	d1, x8
00000000000da850	fmadd	d0, d1, d9, d0
00000000000da854	fadd	d8, d0, d8
00000000000da858	mov	x0, x19
00000000000da85c	bl	__ZNK16ReactionNeatener7GetPageEv
00000000000da860	mov	x8, sp
00000000000da864	bl	__ZNK4Page35GetPageInternRectInContainingCoordsEv
00000000000da868	ldr	d0, [sp, #0x8]
00000000000da86c	ldr	d1, [sp, #0x18]
00000000000da870	fsub	d0, d1, d0
00000000000da874	fcmp	d8, d0
00000000000da878	cset	w0, gt
00000000000da87c	ldp	x29, x30, [sp, #0x60]
00000000000da880	ldp	x20, x19, [sp, #0x50]
00000000000da884	ldp	x22, x21, [sp, #0x40]
00000000000da888	ldp	d9, d8, [sp, #0x30]
00000000000da88c	ldp	d11, d10, [sp, #0x20]
00000000000da890	add	sp, sp, #0x70
00000000000da894	ret
```

### `ReactionNeatener::CreateNextPlus(CDObject const&, CDObject const&, RxnReactionStep const&)`

- **符号原名**：`__ZN16ReactionNeatener14CreateNextPlusERK8CDObjectS2_RK15RxnReactionStep`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：72 行

```asm
00000000000db088	sub	sp, sp, #0x60
00000000000db08c	stp	x24, x23, [sp, #0x20]
00000000000db090	stp	x22, x21, [sp, #0x30]
00000000000db094	stp	x20, x19, [sp, #0x40]
00000000000db098	stp	x29, x30, [sp, #0x50]
00000000000db09c	add	x29, sp, #0x50
00000000000db0a0	mov	x23, x3
00000000000db0a4	mov	x21, x2
00000000000db0a8	mov	x22, x1
00000000000db0ac	mov	x19, x0
00000000000db0b0	ldr	x8, [x19, #0x40]!
00000000000db0b4	ldr	x8, [x8, #0x20]
00000000000db0b8	ldr	x0, [x8, #0x70]
00000000000db0bc	adrp	x8, 1205 ; 0x590000
00000000000db0c0	add	x8, x8, #0xd94
00000000000db0c4	ldr	w2, [x8]
00000000000db0c8	mov	x1, #0x0
00000000000db0cc	bl	__ZN4Page11MakeCDTitleEPK6CDTexti
00000000000db0d0	mov	x20, x0
00000000000db0d4	adrp	x1, 1337 ; 0x614000
00000000000db0d8	add	x1, x1, #0xd51 ; literal pool for: "+"
00000000000db0dc	add	x0, sp, #0x8
00000000000db0e0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000db0e4	ldr	x8, [x20]
00000000000db0e8	ldr	x8, [x8, #0x480]
00000000000db0ec	add	x1, sp, #0x8
00000000000db0f0	mov	x0, x20
00000000000db0f4	mov	w2, #0x0
00000000000db0f8	blr	x8
00000000000db0fc	ldrsb	w8, [sp, #0x1f]
00000000000db100	tbz	w8, #0x1f, 0xdb10c
00000000000db104	ldr	x0, [sp, #0x8]
00000000000db108	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000db10c	mov	w1, #0x1
00000000000db110	strb	w1, [x20, #0x1c4]
00000000000db114	ldr	x8, [x23, #0xd8]
00000000000db118	ldr	x9, [x8, #0x18]
00000000000db11c	cbnz	x9, 0xdb12c
00000000000db120	ldrb	w8, [x8, #0x20]
00000000000db124	cmp	w8, #0x0
00000000000db128	cset	w1, ne
00000000000db12c	ldr	x8, [x20]
00000000000db130	ldr	x8, [x8, #0x10]
00000000000db134	mov	x0, x20
00000000000db138	blr	x8
00000000000db13c	ldr	x1, [x22, #0x30]
00000000000db140	ldr	x8, [x21, #0x30]
00000000000db144	cmp	x1, x8
00000000000db148	b.ne	0xdb15c
00000000000db14c	ldr	x8, [x20]
00000000000db150	ldr	x8, [x8, #0x1a0]
00000000000db154	mov	x0, x20
00000000000db158	blr	x8
00000000000db15c	str	x20, [sp, #0x8]
00000000000db160	add	x1, sp, #0x8
00000000000db164	add	x2, sp, #0x8
00000000000db168	mov	x0, x19
00000000000db16c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000db170	mov	x0, x20
00000000000db174	ldp	x29, x30, [sp, #0x50]
00000000000db178	ldp	x20, x19, [sp, #0x40]
00000000000db17c	ldp	x22, x21, [sp, #0x30]
00000000000db180	ldp	x24, x23, [sp, #0x20]
00000000000db184	add	sp, sp, #0x60
00000000000db188	ret
00000000000db18c	mov	x19, x0
00000000000db190	ldrsb	w8, [sp, #0x1f]
00000000000db194	tbz	w8, #0x1f, 0xdb1a0
00000000000db198	ldr	x0, [sp, #0x8]
00000000000db19c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000db1a0	mov	x0, x19
00000000000db1a4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ReactionNeatener::WrapToWidth(double)`

- **符号原名**：`__ZN16ReactionNeatener11WrapToWidthEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：54 行

```asm
00000000000dbbcc	sub	sp, sp, #0x60
00000000000dbbd0	stp	d11, d10, [sp, #0x20]
00000000000dbbd4	stp	d9, d8, [sp, #0x30]
00000000000dbbd8	stp	x20, x19, [sp, #0x40]
00000000000dbbdc	stp	x29, x30, [sp, #0x50]
00000000000dbbe0	add	x29, sp, #0x50
00000000000dbbe4	ldp	x9, x8, [x0, #0x28]
00000000000dbbe8	sub	x10, x8, x9
00000000000dbbec	asr	x10, x10, #3
00000000000dbbf0	mov	x11, #0x6db7
00000000000dbbf4	movk	x11, #0xb6db, lsl #16
00000000000dbbf8	movk	x11, #0xdb6d, lsl #32
00000000000dbbfc	movk	x11, #0x6db6, lsl #48
00000000000dbc00	mul	x10, x10, x11
00000000000dbc04	cmp	x10, #0x3
00000000000dbc08	b.lo	0xdbc8c
00000000000dbc0c	fmov	d8, d0
00000000000dbc10	ldur	d0, [x8, #-0x8]
00000000000dbc14	ldr	d1, [x9, #0x20]
00000000000dbc18	fsub	d9, d0, d1
00000000000dbc1c	fcmp	d9, d8
00000000000dbc20	b.mi	0xdbc8c
00000000000dbc24	mov	x19, x0
00000000000dbc28	movi.2d	v0, #0000000000000000
00000000000dbc2c	stp	q0, q0, [sp]
00000000000dbc30	fmov	d10, #-1.00000000
00000000000dbc34	mov	x1, sp
00000000000dbc38	mov	x0, x19
00000000000dbc3c	fmov	d0, d8
00000000000dbc40	mov	w2, #0x0
00000000000dbc44	mov	x3, #0x0
00000000000dbc48	bl	__ZN16ReactionNeatener15TestWrapToWidthEdRN2cs12RectTemplateIdEEbPi
00000000000dbc4c	cbz	w0, 0xdbc74
00000000000dbc50	ldr	d0, [sp, #0x18]
00000000000dbc54	ldr	d1, [sp, #0x8]
00000000000dbc58	fsub	d0, d0, d1
00000000000dbc5c	fcmp	d0, d8
00000000000dbc60	fcsel	d0, d0, d8, mi
00000000000dbc64	fadd	d8, d0, d10
00000000000dbc68	cmp	w0, #0x1
00000000000dbc6c	b.ne	0xdbc34
00000000000dbc70	fmov	d8, d9
00000000000dbc74	mov	x1, sp
00000000000dbc78	mov	x0, x19
00000000000dbc7c	fmov	d0, d8
00000000000dbc80	mov	w2, #0x1
00000000000dbc84	mov	x3, #0x0
00000000000dbc88	bl	__ZN16ReactionNeatener15TestWrapToWidthEdRN2cs12RectTemplateIdEEbPi
00000000000dbc8c	ldp	x29, x30, [sp, #0x50]
00000000000dbc90	ldp	x20, x19, [sp, #0x40]
00000000000dbc94	ldp	d9, d8, [sp, #0x30]
00000000000dbc98	ldp	d11, d10, [sp, #0x20]
00000000000dbc9c	add	sp, sp, #0x60
00000000000dbca0	ret
```

### `ReactionNeatener::RxnPart* std::__1::__uninitialized_allocator_move_if_noexcept[abi:ue170006]<std::__1::allocator<ReactionNeatener::RxnPart>, ReactionNeatener::RxnPart*, ReactionNeatener::RxnPart*, ReactionNeatener::RxnPart*>(std::__1::allocator<ReactionNeatener::RxnPart>&, ReactionNeatener::RxnPart*, ReactionNeatener::RxnPart*, ReactionNeatener::RxnPart*)`

- **符号原名**：`__ZNSt3__142__uninitialized_allocator_move_if_noexceptB8ue170006INS_9allocatorIN16ReactionNeatener7RxnPartEEEPS3_S5_S5_EET2_RT_T0_T1_S6_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：44 行

```asm
00000000000de5f4	sub	sp, sp, #0x60
00000000000de5f8	stp	x22, x21, [sp, #0x30]
00000000000de5fc	stp	x20, x19, [sp, #0x40]
00000000000de600	stp	x29, x30, [sp, #0x50]
00000000000de604	add	x29, sp, #0x50
00000000000de608	mov	x19, x3
00000000000de60c	stp	x3, x3, [sp, #0x20]
00000000000de610	add	x8, sp, #0x20
00000000000de614	stp	x0, x8, [sp]
00000000000de618	add	x8, sp, #0x28
00000000000de61c	str	x8, [sp, #0x10]
00000000000de620	strb	wzr, [sp, #0x18]
00000000000de624	cmp	x1, x2
00000000000de628	b.eq	0xde668
00000000000de62c	mov	x20, x2
00000000000de630	mov	x21, x1
00000000000de634	mov	x0, x19
00000000000de638	mov	x1, x21
00000000000de63c	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000000de640	ldur	q0, [x21, #0x18]
00000000000de644	stur	q0, [x19, #0x18]
00000000000de648	ldur	q0, [x21, #0x28]
00000000000de64c	stur	q0, [x19, #0x28]
00000000000de650	ldr	x8, [sp, #0x28]
00000000000de654	add	x19, x8, #0x38
00000000000de658	str	x19, [sp, #0x28]
00000000000de65c	add	x21, x21, #0x38
00000000000de660	cmp	x21, x20
00000000000de664	b.ne	0xde634
00000000000de668	mov	w8, #0x1
00000000000de66c	strb	w8, [sp, #0x18]
00000000000de670	mov	x0, sp
00000000000de674	bl	__ZNSt3__128__exception_guard_exceptionsINS_29_AllocatorDestroyRangeReverseINS_9allocatorIN16ReactionNeatener7RxnPartEEEPS4_EEED2B8ue170006Ev
00000000000de678	mov	x0, x19
00000000000de67c	ldp	x29, x30, [sp, #0x50]
00000000000de680	ldp	x20, x19, [sp, #0x40]
00000000000de684	ldp	x22, x21, [sp, #0x30]
00000000000de688	add	sp, sp, #0x60
00000000000de68c	ret
00000000000de690	mov	x19, x0
00000000000de694	mov	x0, sp
00000000000de698	bl	__ZNSt3__128__exception_guard_exceptionsINS_29_AllocatorDestroyRangeReverseINS_9allocatorIN16ReactionNeatener7RxnPartEEEPS4_EEED2B8ue170006Ev
00000000000de69c	mov	x0, x19
00000000000de6a0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ReactionNeatener::ScoreFitToBox(cs::RectTemplate<double> const&, cs::RectTemplate<double> const&, int)`

- **符号原名**：`__ZN16ReactionNeatener13ScoreFitToBoxERKN2cs12RectTemplateIdEES4_i`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
00000000000db98c	ldp	q1, q0, [x1]
00000000000db990	fsub.2d	v0, v0, v1
00000000000db994	ldp	q2, q1, [x2]
00000000000db998	fsub.2d	v1, v1, v2
00000000000db99c	mov	d2, v0[1]
00000000000db9a0	zip2.2d	v3, v0, v1
00000000000db9a4	zip1.2d	v4, v0, v1
00000000000db9a8	fdiv.2d	v3, v3, v4
00000000000db9ac	dup.2d	v4, v3[1]
00000000000db9b0	mov	d5, v1[1]
00000000000db9b4	fcmgt.2d	v3, v3, v4
00000000000db9b8	xtn.2s	v3, v3
00000000000db9bc	fmov	w8, s3
00000000000db9c0	fmul	d3, d2, d1
00000000000db9c4	fdiv	d3, d3, d0
00000000000db9c8	fsub	d3, d5, d3
00000000000db9cc	fmul	d3, d1, d3
00000000000db9d0	fmul	d0, d0, d5
00000000000db9d4	fdiv	d0, d0, d2
00000000000db9d8	fsub	d0, d1, d0
00000000000db9dc	fmul	d0, d5, d0
00000000000db9e0	tst	w8, #0x1
00000000000db9e4	fcsel	d0, d3, d0, eq
00000000000db9e8	fmul	d1, d5, d1
00000000000db9ec	fdiv	d0, d0, d1
00000000000db9f0	mov	x8, #0x4059000000000000
00000000000db9f4	fmov	d1, x8
00000000000db9f8	fmul	d0, d0, d1
00000000000db9fc	mov	w8, #0xa
00000000000dba00	mov	w9, #-0xa
00000000000dba04	madd	w8, w3, w8, w9
00000000000dba08	scvtf	d1, w8
00000000000dba0c	fadd	d0, d0, d1
00000000000dba10	fcvtzs	w8, d0
00000000000dba14	scvtf	d0, w8
00000000000dba18	ret
```

### `ReactionNeatener::~ReactionNeatener()`

- **符号原名**：`__ZN16ReactionNeatenerD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
00000000000047dc	sub	sp, sp, #0x30
00000000000047e0	stp	x20, x19, [sp, #0x10]
00000000000047e4	stp	x29, x30, [sp, #0x20]
00000000000047e8	add	x29, sp, #0x20
00000000000047ec	mov	x19, x0
00000000000047f0	add	x0, x0, #0x70
00000000000047f4	ldr	x1, [x19, #0x78]
00000000000047f8	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDTextN2cs15PointTemplate3DIdEEEENS_19__map_value_compareIS3_S7_NS_4lessIS3_EELb1EEENS_9allocatorIS7_EEE7destroyEPNS_11__tree_nodeIS7_PvEE
00000000000047fc	add	x0, x19, #0x58
0000000000004800	ldr	x1, [x19, #0x60]
0000000000004804	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDTextP8CDObjectEENS_19__map_value_compareIS3_S6_NS_4lessIS3_EELb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
0000000000004808	add	x0, x19, #0x40
000000000000480c	ldr	x1, [x19, #0x48]
0000000000004810	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000004814	add	x8, x19, #0x28
0000000000004818	str	x8, [sp, #0x8]
000000000000481c	add	x0, sp, #0x8
0000000000004820	bl	__ZNSt3__16vectorIN16ReactionNeatener7RxnPartENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
0000000000004824	add	x8, x19, #0x10
0000000000004828	str	x8, [sp, #0x8]
000000000000482c	add	x0, sp, #0x8
0000000000004830	bl	__ZNSt3__16vectorI9RxnSchemeNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000004834	mov	x0, x19
0000000000004838	ldp	x29, x30, [sp, #0x20]
000000000000483c	ldp	x20, x19, [sp, #0x10]
0000000000004840	add	sp, sp, #0x30
0000000000004844	ret
```

### `ReactionNeatener::WrapWithBracketRelocation(CdSelection const&)`

- **符号原名**：`__ZN16ReactionNeatener25WrapWithBracketRelocationERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
00000000000d96bc	sub	sp, sp, #0x60
00000000000d96c0	stp	x20, x19, [sp, #0x40]
00000000000d96c4	stp	x29, x30, [sp, #0x50]
00000000000d96c8	add	x29, sp, #0x50
00000000000d96cc	mov	x19, x1
00000000000d96d0	bl	__ZN16ReactionNeatener4WrapEv
00000000000d96d4	add	x0, sp, #0x8
00000000000d96d8	mov	x1, x19
00000000000d96dc	bl	__ZN15BracketAnalyzerC1ERK11CdSelection
00000000000d96e0	add	x0, sp, #0x8
00000000000d96e4	mov	x1, #0x0
00000000000d96e8	bl	__Z16RelocateBracketsRK15BracketAnalyzerPNSt3__13mapIP9CDBracketbNS2_4lessIS5_EENS2_9allocatorINS2_4pairIKS5_bEEEEEE
00000000000d96ec	add	x0, sp, #0x8
00000000000d96f0	bl	__ZN15BracketAnalyzerD1Ev
00000000000d96f4	ldp	x29, x30, [sp, #0x50]
00000000000d96f8	ldp	x20, x19, [sp, #0x40]
00000000000d96fc	add	sp, sp, #0x60
00000000000d9700	ret
00000000000d9704	mov	x19, x0
00000000000d9708	add	x0, sp, #0x8
00000000000d970c	bl	__ZN15BracketAnalyzerD1Ev
00000000000d9710	mov	x0, x19
00000000000d9714	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ReactionNeatener::ReactionNeatener()`

- **符号原名**：`__ZN16ReactionNeatenerC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
00000000000d77b8	mov	w8, #0x101
00000000000d77bc	strh	w8, [x0]
00000000000d77c0	mov	x8, x0
00000000000d77c4	str	xzr, [x8, #0x48]!
00000000000d77c8	movi.2d	v0, #0000000000000000
00000000000d77cc	stur	q0, [x0, #0x8]
00000000000d77d0	stur	q0, [x0, #0x18]
00000000000d77d4	stp	xzr, x8, [x0, #0x38]
00000000000d77d8	mov	x8, x0
00000000000d77dc	str	xzr, [x8, #0x60]!
00000000000d77e0	stur	q0, [x0, #0x28]
00000000000d77e4	stp	xzr, x8, [x0, #0x50]
00000000000d77e8	mov	x8, x0
00000000000d77ec	str	xzr, [x8, #0x78]!
00000000000d77f0	str	xzr, [x0, #0x80]
00000000000d77f4	stp	xzr, x8, [x0, #0x68]
00000000000d77f8	stur	q0, [x0, #0x88]
00000000000d77fc	stur	q0, [x0, #0x98]
00000000000d7800	ret
```

### `ReactionNeatener::ReactionNeatener()`

- **符号原名**：`__ZN16ReactionNeatenerC1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
00000000000d7804	mov	w8, #0x101
00000000000d7808	strh	w8, [x0]
00000000000d780c	mov	x8, x0
00000000000d7810	str	xzr, [x8, #0x48]!
00000000000d7814	movi.2d	v0, #0000000000000000
00000000000d7818	stur	q0, [x0, #0x8]
00000000000d781c	stur	q0, [x0, #0x18]
00000000000d7820	stp	xzr, x8, [x0, #0x38]
00000000000d7824	mov	x8, x0
00000000000d7828	str	xzr, [x8, #0x60]!
00000000000d782c	stur	q0, [x0, #0x28]
00000000000d7830	stp	xzr, x8, [x0, #0x50]
00000000000d7834	mov	x8, x0
00000000000d7838	str	xzr, [x8, #0x78]!
00000000000d783c	str	xzr, [x0, #0x80]
00000000000d7840	stp	xzr, x8, [x0, #0x68]
00000000000d7844	stur	q0, [x0, #0x88]
00000000000d7848	stur	q0, [x0, #0x98]
00000000000d784c	ret
```

### `ReactionNeatener::GetLimitRect() const`

- **符号原名**：`__ZNK16ReactionNeatener12GetLimitRectEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000000dbca4	sub	sp, sp, #0x40
00000000000dbca8	stp	x20, x19, [sp, #0x20]
00000000000dbcac	stp	x29, x30, [sp, #0x30]
00000000000dbcb0	add	x29, sp, #0x30
00000000000dbcb4	mov	x19, x8
00000000000dbcb8	movi.2d	v0, #0000000000000000
00000000000dbcbc	stp	q0, q0, [x8]
00000000000dbcc0	bl	__ZNK16ReactionNeatener7GetPageEv
00000000000dbcc4	mov	x8, sp
00000000000dbcc8	bl	__ZNK4Page35GetPageInternRectInContainingCoordsEv
00000000000dbccc	ldp	q0, q1, [sp]
00000000000dbcd0	stp	q0, q1, [x19]
00000000000dbcd4	ldp	x29, x30, [sp, #0x30]
00000000000dbcd8	ldp	x20, x19, [sp, #0x20]
00000000000dbcdc	add	sp, sp, #0x40
00000000000dbce0	ret
```

### `ReactionNeatener::RxnPart::RxnPart(CDObjectSet<CDObject> const&, cs::RectTemplate<double> const&)`

- **符号原名**：`__ZN16ReactionNeatener7RxnPartC2ERK11CDObjectSetI8CDObjectERKN2cs12RectTemplateIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
00000000000d7758	stp	x20, x19, [sp, #-0x20]!
00000000000d775c	stp	x29, x30, [sp, #0x10]
00000000000d7760	add	x29, sp, #0x10
00000000000d7764	mov	x19, x2
00000000000d7768	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000000d776c	ldr	q0, [x19]
00000000000d7770	stur	q0, [x0, #0x18]
00000000000d7774	ldr	q0, [x19, #0x10]
00000000000d7778	stur	q0, [x0, #0x28]
00000000000d777c	ldp	x29, x30, [sp, #0x10]
00000000000d7780	ldp	x20, x19, [sp], #0x20
00000000000d7784	ret
```

### `ReactionNeatener::RxnPart::RxnPart(CDObjectSet<CDObject> const&, cs::RectTemplate<double> const&)`

- **符号原名**：`__ZN16ReactionNeatener7RxnPartC1ERK11CDObjectSetI8CDObjectERKN2cs12RectTemplateIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
00000000000d7788	stp	x20, x19, [sp, #-0x20]!
00000000000d778c	stp	x29, x30, [sp, #0x10]
00000000000d7790	add	x29, sp, #0x10
00000000000d7794	mov	x19, x2
00000000000d7798	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000000d779c	ldr	q0, [x19]
00000000000d77a0	stur	q0, [x0, #0x18]
00000000000d77a4	ldr	q0, [x19, #0x10]
00000000000d77a8	stur	q0, [x0, #0x28]
00000000000d77ac	ldp	x29, x30, [sp, #0x10]
00000000000d77b0	ldp	x20, x19, [sp], #0x20
00000000000d77b4	ret
```

