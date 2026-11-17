# 类反汇编规范：`KekulizationHandler`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：26

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `KekulizationHandler::KekulizationHandler()` | 88 | Complex |
| `KekulizationHandler::KekulizationHandler()` | 1 | Trivial/Inline |
| `KekulizationHandler::GetDocument() const` | 25 | Medium |
| `KekulizationHandler::Reset()` | 77 | Complex |
| `KekulizationHandler::Setup(CdSelection const&)` | 25 | Medium |
| `KekulizationHandler::CreateIntermediateAtomBondTable(CdSelection const&)` | 193 | Complex |
| `KekulizationHandler::CollectKekulizedBonds(CdSelection const&)` | 85 | Complex |
| `KekulizationHandler::CreateCCMol()` | 21 | Medium |
| `KekulizationHandler::GetGroupsFromCirclesAndBonds(std::__1::map<CDObject*, CDObjectSet<CDBond>, std::__1::less<CDObject*>, std::__1::allocator<std::__1::pair<CDObject* const, CDObjectSet<CDBond>>>> const&) const` | 75 | Complex |
| `KekulizationHandler::GetAllObjectsInGroups(CDObjectSet<CDGroupLikeThing> const&) const` | 39 | Complex |
| `KekulizationHandler::LoadKekuleBonds(CdSelection const&)` | 388 | Complex |
| `KekulizationHandler::AutoKekulize(CdSelection const&)` | 99 | Complex |
| `KekulizationHandler::Dekekulize(CdSelection const&)` | 4 | Trivial/Inline |
| `KekulizationHandler::Kekulize(CdSelection const&)` | 4 | Trivial/Inline |
| `KekulizationHandler::Kekulize()` | 202 | Complex |
| `KekulizationHandler::ShouldBondBeSkipped(CDBond const&) const` | 7 | Medium |
| `KekulizationHandler::KekulizeBonds(std::__1::vector<CDBond*, std::__1::allocator<CDBond*>> const&)` | 162 | Complex |
| `KekulizationHandler::SetSingle(CDBond&)` | 17 | Medium |
| `KekulizationHandler::SetModified()` | 6 | Medium |
| `KekulizationHandler::InvalidateBond(CDBond&)` | 42 | Complex |
| `KekulizationHandler::SetDouble(CDBond&)` | 21 | Medium |
| `KekulizationHandler::Dekekulize()` | 66 | Complex |
| `KekulizationHandler::RemoveCircles()` | 79 | Complex |
| `KekulizationHandler::ProcessSelection(CdSelection const&)` | 74 | Complex |
| `KekulizationHandler::ToggleKekulization(CdSelection const&)` | 5 | Medium |
| `KekulizationHandler::~KekulizationHandler()` | 50 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `KekulizationHandler::LoadKekuleBonds(CdSelection const&)`

- **符号原名**：`__ZN19KekulizationHandler15LoadKekuleBondsERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：388 行

```asm
00000000000372a0	stp	x28, x27, [sp, #-0x60]!
00000000000372a4	stp	x26, x25, [sp, #0x10]
00000000000372a8	stp	x24, x23, [sp, #0x20]
00000000000372ac	stp	x22, x21, [sp, #0x30]
00000000000372b0	stp	x20, x19, [sp, #0x40]
00000000000372b4	stp	x29, x30, [sp, #0x50]
00000000000372b8	add	x29, sp, #0x50
00000000000372bc	sub	sp, sp, #0x2e0
00000000000372c0	mov	x20, x0
00000000000372c4	sub	x19, x29, #0xc0
00000000000372c8	sub	x8, x29, #0xc0
00000000000372cc	str	x1, [sp, #0x10]
00000000000372d0	mov	x0, x1
00000000000372d4	bl	__ZN20ObjectCleanupHandler17PerceiveAromaticsERK11CdSelection
00000000000372d8	add	x8, sp, #0x18
00000000000372dc	add	x21, x8, #0x8
00000000000372e0	stp	xzr, xzr, [sp, #0x20]
00000000000372e4	str	x21, [sp, #0x18]
00000000000372e8	ldur	x24, [x29, #-0xc0]
00000000000372ec	add	x23, x19, #0x8
00000000000372f0	cmp	x24, x23
00000000000372f4	b.eq	0x37470
00000000000372f8	str	x20, [sp, #0x8]
00000000000372fc	mov	x22, #0x656d
0000000000037300	movk	x22, #0x746e, lsl #16
0000000000037304	movk	x22, #0x6320, lsl #32
0000000000037308	movk	x22, #0x6e61, lsl #48
000000000003730c	mov	x25, #0x6854
0000000000037310	movk	x25, #0x7369, lsl #16
0000000000037314	movk	x25, #0x6520, lsl #32
0000000000037318	movk	x25, #0x656c, lsl #48
000000000003731c	mov	x26, #0x6f6e
0000000000037320	movk	x26, #0x2074, lsl #16
0000000000037324	movk	x26, #0x6562, lsl #32
0000000000037328	movk	x26, #0x6120, lsl #48
000000000003732c	mov	x27, #0x6f72
0000000000037330	movk	x27, #0x616d, lsl #16
0000000000037334	movk	x27, #0x6974, lsl #32
0000000000037338	movk	x27, #0x2e63, lsl #48
000000000003733c	ldr	x8, [x24, #0x20]
0000000000037340	ldr	x0, [x8, #0x70]
0000000000037344	sub	x8, x29, #0x70
0000000000037348	bl	__ZNK4Page17GetAnalysisErrorsEv
000000000003734c	ldp	x19, x20, [x29, #-0x70]
0000000000037350	cmp	x19, x20
0000000000037354	b.eq	0x37420
0000000000037358	ldrsb	w8, [x19, #0x2f]
000000000003735c	tbnz	w8, #0x1f, 0x37378
0000000000037360	add	x8, x19, #0x18
0000000000037364	ldr	q0, [x8]
0000000000037368	ldr	x8, [x8, #0x10]
000000000003736c	stur	x8, [x29, #-0x80]
0000000000037370	stur	q0, [x29, #-0x90]
0000000000037374	b	0x37384
0000000000037378	ldp	x1, x2, [x19, #0x18]
000000000003737c	sub	x0, x29, #0x90
0000000000037380	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000037384	ldursb	w8, [x29, #-0x79]
0000000000037388	tbnz	w8, #0x1f, 0x373c0
000000000003738c	cmp	w8, #0x20
0000000000037390	b.ne	0x37418
0000000000037394	ldp	x8, x9, [x29, #-0x90]
0000000000037398	eor	x8, x8, x25
000000000003739c	eor	x9, x9, x22
00000000000373a0	ldp	x10, x11, [x29, #-0x80]
00000000000373a4	eor	x10, x10, x26
00000000000373a8	eor	x11, x11, x27
00000000000373ac	orr	x8, x8, x9
00000000000373b0	orr	x9, x10, x11
00000000000373b4	orr	x8, x8, x9
00000000000373b8	cbnz	x8, 0x37418
00000000000373bc	b	0x373f8
00000000000373c0	ldp	x0, x8, [x29, #-0x90]
00000000000373c4	cmp	x8, #0x20
00000000000373c8	b.ne	0x37414
00000000000373cc	ldp	x8, x9, [x0]
00000000000373d0	eor	x8, x8, x25
00000000000373d4	eor	x9, x9, x22
00000000000373d8	ldp	x10, x11, [x0, #0x10]
00000000000373dc	eor	x10, x10, x26
00000000000373e0	eor	x11, x11, x27
00000000000373e4	orr	x8, x8, x9
00000000000373e8	orr	x9, x10, x11
00000000000373ec	orr	x28, x8, x9
00000000000373f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000373f4	cbnz	x28, 0x37418
00000000000373f8	ldr	x8, [x19, #0x8]
00000000000373fc	stur	x8, [x29, #-0x90]
0000000000037400	add	x0, sp, #0x18
0000000000037404	sub	x1, x29, #0x90
0000000000037408	sub	x2, x29, #0x90
000000000003740c	bl	__ZNSt3__16__treeIP8CDObjectNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000037410	b	0x37418
0000000000037414	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000037418	add	x19, x19, #0x30
000000000003741c	b	0x37350
0000000000037420	sub	x8, x29, #0x70
0000000000037424	stur	x8, [x29, #-0x90]
0000000000037428	sub	x0, x29, #0x90
000000000003742c	bl	__ZNSt3__16vectorI13AnalysisErrorNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000037430	ldr	x9, [x24, #0x8]
0000000000037434	cbz	x9, 0x37448
0000000000037438	mov	x8, x9
000000000003743c	ldr	x9, [x9]
0000000000037440	cbnz	x9, 0x37438
0000000000037444	b	0x3745c
0000000000037448	ldr	x8, [x24, #0x10]
000000000003744c	ldr	x9, [x8]
0000000000037450	cmp	x9, x24
0000000000037454	mov	x24, x8
0000000000037458	b.ne	0x37448
000000000003745c	mov	x24, x8
0000000000037460	cmp	x8, x23
0000000000037464	b.ne	0x3733c
0000000000037468	ldur	x24, [x29, #-0xc0]
000000000003746c	ldr	x20, [sp, #0x8]
0000000000037470	sub	x8, x29, #0xa8
0000000000037474	stp	xzr, xzr, [x29, #-0xa0]
0000000000037478	add	x22, x8, #0x8
000000000003747c	stur	x22, [x29, #-0xa8]
0000000000037480	cmp	x24, x23
0000000000037484	b.eq	0x375bc
0000000000037488	ldr	x10, [x24, #0x28]
000000000003748c	add	x8, x24, #0x30
0000000000037490	cmp	x10, x8
0000000000037494	b.eq	0x37574
0000000000037498	ldr	x9, [sp, #0x20]
000000000003749c	cbz	x9, 0x3753c
00000000000374a0	ldr	x11, [x10, #0x20]
00000000000374a4	ldr	x12, [x11, #0xf0]
00000000000374a8	mov	x16, x21
00000000000374ac	mov	x17, x9
00000000000374b0	mov	x13, x17
00000000000374b4	mov	x14, x16
00000000000374b8	ldr	x15, [x17, #0x20]
00000000000374bc	add	x16, x17, #0x8
00000000000374c0	cmp	x15, x12
00000000000374c4	csel	x17, x16, x17, lo
00000000000374c8	csel	x16, x14, x13, lo
00000000000374cc	ldr	x17, [x17]
00000000000374d0	cbnz	x17, 0x374b0
00000000000374d4	cmp	x16, x21
00000000000374d8	b.eq	0x374f0
00000000000374dc	cmp	x15, x12
00000000000374e0	csel	x13, x14, x13, lo
00000000000374e4	ldr	x13, [x13, #0x20]
00000000000374e8	cmp	x12, x13
00000000000374ec	b.hs	0x37584
00000000000374f0	ldr	x11, [x11, #0xf8]
00000000000374f4	mov	x15, x21
00000000000374f8	mov	x16, x9
00000000000374fc	mov	x12, x16
0000000000037500	mov	x13, x15
0000000000037504	ldr	x14, [x16, #0x20]
0000000000037508	add	x15, x16, #0x8
000000000003750c	cmp	x14, x11
0000000000037510	csel	x16, x15, x16, lo
0000000000037514	csel	x15, x13, x12, lo
0000000000037518	ldr	x16, [x16]
000000000003751c	cbnz	x16, 0x374fc
0000000000037520	cmp	x15, x21
0000000000037524	b.eq	0x3753c
0000000000037528	cmp	x14, x11
000000000003752c	csel	x12, x13, x12, lo
0000000000037530	ldr	x12, [x12, #0x20]
0000000000037534	cmp	x11, x12
0000000000037538	b.hs	0x37584
000000000003753c	ldr	x12, [x10, #0x8]
0000000000037540	cbz	x12, 0x37554
0000000000037544	mov	x11, x12
0000000000037548	ldr	x12, [x12]
000000000003754c	cbnz	x12, 0x37544
0000000000037550	b	0x37568
0000000000037554	ldr	x11, [x10, #0x10]
0000000000037558	ldr	x12, [x11]
000000000003755c	cmp	x12, x10
0000000000037560	mov	x10, x11
0000000000037564	b.ne	0x37554
0000000000037568	mov	x10, x11
000000000003756c	cmp	x11, x8
0000000000037570	b.ne	0x3749c
0000000000037574	add	x1, x24, #0x20
0000000000037578	sub	x0, x29, #0xa8
000000000003757c	mov	x2, x1
0000000000037580	bl	__ZNSt3__16__treeINS_12__value_typeIP8CDObject11CDObjectSetI6CDBondEEENS_19__map_value_compareIS3_S7_NS_4lessIS3_EELb1EEENS_9allocatorIS7_EEE25__emplace_unique_key_argsIS3_JRKNS_4pairIKS3_S6_EEEEENSG_INS_15__tree_iteratorIS7_PNS_11__tree_nodeIS7_PvEElEEbEERKT_DpOT0_
0000000000037584	ldr	x9, [x24, #0x8]
0000000000037588	cbz	x9, 0x3759c
000000000003758c	mov	x8, x9
0000000000037590	ldr	x9, [x9]
0000000000037594	cbnz	x9, 0x3758c
0000000000037598	b	0x375b0
000000000003759c	ldr	x8, [x24, #0x10]
00000000000375a0	ldr	x9, [x8]
00000000000375a4	cmp	x9, x24
00000000000375a8	mov	x24, x8
00000000000375ac	b.ne	0x3759c
00000000000375b0	mov	x24, x8
00000000000375b4	cmp	x8, x23
00000000000375b8	b.ne	0x37488
00000000000375bc	ldr	x1, [sp, #0x20]
00000000000375c0	add	x0, sp, #0x18
00000000000375c4	bl	__ZNSt3__16__treeIP8CDObjectNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000375c8	ldur	x1, [x29, #-0xb8]
00000000000375cc	sub	x0, x29, #0xc0
00000000000375d0	bl	__ZNSt3__16__treeINS_12__value_typeIP8CDObject11CDObjectSetI6CDBondEEENS_19__map_value_compareIS3_S7_NS_4lessIS3_EELb1EEENS_9allocatorIS7_EEE7destroyEPNS_11__tree_nodeIS7_PvEE
00000000000375d4	add	x8, sp, #0x18
00000000000375d8	sub	x1, x29, #0xa8
00000000000375dc	bl	__ZNK19KekulizationHandler28GetGroupsFromCirclesAndBondsERKNSt3__13mapIP8CDObject11CDObjectSetI6CDBondENS0_4lessIS3_EENS0_9allocatorINS0_4pairIKS3_S6_EEEEEE
00000000000375e0	sub	x8, x29, #0x70
00000000000375e4	add	x1, sp, #0x18
00000000000375e8	bl	__ZNK19KekulizationHandler21GetAllObjectsInGroupsERK11CDObjectSetI16CDGroupLikeThingE
00000000000375ec	ldr	x1, [sp, #0x20]
00000000000375f0	add	x0, sp, #0x18
00000000000375f4	bl	__ZNSt3__16__treeIP16CDGroupLikeThing16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000375f8	ldr	x8, [sp, #0x10]
00000000000375fc	ldr	x1, [x8, #0x10]
0000000000037600	add	x0, sp, #0x18
0000000000037604	sub	x2, x29, #0x70
0000000000037608	mov	w3, #0x0
000000000003760c	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
0000000000037610	sub	x8, x29, #0x90
0000000000037614	add	x0, sp, #0x18
0000000000037618	bl	__ZN20ObjectCleanupHandler17PerceiveAromaticsERK11CdSelection
000000000003761c	ldur	x24, [x29, #-0xa8]
0000000000037620	cmp	x24, x22
0000000000037624	b.eq	0x37778
0000000000037628	sub	x8, x29, #0x90
000000000003762c	add	x23, x8, #0x8
0000000000037630	add	x19, x20, #0x10
0000000000037634	ldur	x12, [x29, #-0x88]
0000000000037638	cbz	x12, 0x37740
000000000003763c	add	x20, x24, #0x20
0000000000037640	ldr	x8, [x20]
0000000000037644	mov	x21, x23
0000000000037648	mov	x9, x12
000000000003764c	mov	x10, x21
0000000000037650	ldr	x11, [x12, #0x20]
0000000000037654	add	x12, x12, #0x8
0000000000037658	cmp	x11, x8
000000000003765c	csel	x12, x12, x9, lo
0000000000037660	csel	x21, x21, x9, lo
0000000000037664	ldr	x12, [x12]
0000000000037668	cbnz	x12, 0x37648
000000000003766c	cmp	x21, x23
0000000000037670	b.eq	0x37740
0000000000037674	cmp	x11, x8
0000000000037678	csel	x9, x10, x9, lo
000000000003767c	ldr	x9, [x9, #0x20]
0000000000037680	cmp	x8, x9
0000000000037684	b.lo	0x37740
; ... (truncated 138 instructions)
```

### `KekulizationHandler::Kekulize()`

- **符号原名**：`__ZN19KekulizationHandler8KekulizeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：202 行

```asm
0000000000037a5c	sub	sp, sp, #0x160
0000000000037a60	stp	x28, x27, [sp, #0x100]
0000000000037a64	stp	x26, x25, [sp, #0x110]
0000000000037a68	stp	x24, x23, [sp, #0x120]
0000000000037a6c	stp	x22, x21, [sp, #0x130]
0000000000037a70	stp	x20, x19, [sp, #0x140]
0000000000037a74	stp	x29, x30, [sp, #0x150]
0000000000037a78	add	x29, sp, #0x150
0000000000037a7c	ldrb	w8, [x0, #0x1]
0000000000037a80	cbz	w8, 0x37cd0
0000000000037a84	mov	x19, x0
0000000000037a88	add	x20, x0, #0x100
0000000000037a8c	mov	x0, x20
0000000000037a90	bl	0x574a50 ; symbol stub for: __ZNK10ccMolecule18GetAromaticityInfoEv
0000000000037a94	mov	x21, x0
0000000000037a98	bl	0x574ce4 ; symbol stub for: __ZNK17ccAromaticityInfo19FindAromaticSystemsEv
0000000000037a9c	ldr	x1, [x21, #0x30]
0000000000037aa0	add	x0, sp, #0x98
0000000000037aa4	bl	0x5746d8 ; symbol stub for: __ZN5ccSetC1ERKS_
0000000000037aa8	mov	x0, x20
0000000000037aac	mov	w1, #0x1
0000000000037ab0	bl	0x574a14 ; symbol stub for: __ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
0000000000037ab4	mov	x20, x0
0000000000037ab8	add	x1, x0, #0x548
0000000000037abc	add	x0, sp, #0x40
0000000000037ac0	bl	0x5746d8 ; symbol stub for: __ZN5ccSetC1ERKS_
0000000000037ac4	add	x0, sp, #0x40
0000000000037ac8	mov	w1, #-0x1
0000000000037acc	bl	0x575188 ; symbol stub for: __ZNK5ccSet7NextMemEi
0000000000037ad0	mov	x21, x0
0000000000037ad4	add	x22, x19, #0xd0
0000000000037ad8	add	x23, x19, #0x58
0000000000037adc	mov	x8, x19
0000000000037ae0	add	x19, x19, #0x60
0000000000037ae4	add	x9, x8, #0x40
0000000000037ae8	str	x8, [sp]
0000000000037aec	add	x8, x8, #0x48
0000000000037af0	stp	x8, x9, [sp, #0x18]
0000000000037af4	add	x8, sp, #0x28
0000000000037af8	add	x8, x8, #0x10
0000000000037afc	stp	x8, x20, [sp, #0x8]
0000000000037b00	cmn	w21, #0x1
0000000000037b04	b.eq	0x37cc0
0000000000037b08	ldr	x8, [x20, #0x420]
0000000000037b0c	ldr	x20, [x8, w21, sxtw #3]
0000000000037b10	add	x26, x20, #0x58
0000000000037b14	add	x0, sp, #0x98
0000000000037b18	mov	x1, x26
0000000000037b1c	bl	0x575194 ; symbol stub for: __ZNK5ccSet8ContainsERKS_
0000000000037b20	cbz	w0, 0x37ca8
0000000000037b24	stp	xzr, xzr, [sp, #0x28]
0000000000037b28	str	xzr, [sp, #0x38]
0000000000037b2c	mov	x0, x26
0000000000037b30	mov	w1, #-0x1
0000000000037b34	bl	0x575188 ; symbol stub for: __ZNK5ccSet7NextMemEi
0000000000037b38	mov	x27, x0
0000000000037b3c	mov	x25, #0x0
0000000000037b40	cmn	w27, #0x1
0000000000037b44	b.eq	0x37c60
0000000000037b48	mov	x0, x22
0000000000037b4c	mov	x1, x27
0000000000037b50	bl	0x574f3c ; symbol stub for: __ZNK20DerivedAtomBondTable20GraphObjectTwoWayMapIPK6CDBondEixEi
0000000000037b54	mov	x28, x0
0000000000037b58	cbz	x0, 0x37c4c
0000000000037b5c	ldrb	w8, [x28, #0x108]
0000000000037b60	and	w8, w8, #0x44444444
0000000000037b64	ldr	w9, [x28, #0x10c]
0000000000037b68	cmp	w9, #0x2
0000000000037b6c	ccmp	w8, #0x0, #0x4, eq
0000000000037b70	b.ne	0x37c4c
0000000000037b74	stur	x28, [x29, #-0x60]
0000000000037b78	sub	x1, x29, #0x60
0000000000037b7c	mov	x0, x23
0000000000037b80	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
0000000000037b84	cmp	x19, x0
0000000000037b88	b.eq	0x37c4c
0000000000037b8c	stur	x28, [x29, #-0x60]
0000000000037b90	sub	x1, x29, #0x60
0000000000037b94	ldr	x0, [sp, #0x20]
0000000000037b98	bl	__ZNKSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
0000000000037b9c	ldr	x8, [sp, #0x18]
0000000000037ba0	cmp	x8, x0
0000000000037ba4	cinc	x25, x25, eq
0000000000037ba8	ldp	x8, x9, [sp, #0x30]
0000000000037bac	cmp	x8, x9
0000000000037bb0	b.eq	0x37bc0
0000000000037bb4	str	x28, [x8], #0x8
0000000000037bb8	str	x8, [sp, #0x30]
0000000000037bbc	b	0x37c4c
0000000000037bc0	ldr	x9, [sp, #0x28]
0000000000037bc4	sub	x8, x8, x9
0000000000037bc8	asr	x24, x8, #3
0000000000037bcc	add	x9, x24, #0x1
0000000000037bd0	lsr	x10, x9, #61
0000000000037bd4	cbnz	x10, 0x37cf0
0000000000037bd8	asr	x10, x8, #2
0000000000037bdc	cmp	x10, x9
0000000000037be0	csel	x9, x10, x9, hi
0000000000037be4	mov	x10, #0x7ffffffffffffff8
0000000000037be8	cmp	x8, x10
0000000000037bec	mov	x8, #0x1fffffffffffffff
0000000000037bf0	csel	x1, x9, x8, lo
0000000000037bf4	cbz	x1, 0x37c04
0000000000037bf8	ldr	x0, [sp, #0x8]
0000000000037bfc	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP6CDBondEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000037c00	b	0x37c08
0000000000037c04	mov	x0, #0x0
0000000000037c08	add	x9, x0, x24, lsl #3
0000000000037c0c	mov	x10, x9
0000000000037c10	str	x28, [x10], #0x8
0000000000037c14	ldp	x11, x8, [sp, #0x28]
0000000000037c18	cmp	x8, x11
0000000000037c1c	b.eq	0x37c34
0000000000037c20	ldr	x12, [x8, #-0x8]!
0000000000037c24	str	x12, [x9, #-0x8]!
0000000000037c28	cmp	x8, x11
0000000000037c2c	b.ne	0x37c20
0000000000037c30	ldr	x8, [sp, #0x28]
0000000000037c34	add	x11, x0, x1, lsl #3
0000000000037c38	stp	x9, x10, [sp, #0x28]
0000000000037c3c	str	x11, [sp, #0x38]
0000000000037c40	cbz	x8, 0x37c4c
0000000000037c44	mov	x0, x8
0000000000037c48	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000037c4c	mov	x0, x26
0000000000037c50	mov	x1, x27
0000000000037c54	bl	0x575188 ; symbol stub for: __ZNK5ccSet7NextMemEi
0000000000037c58	mov	x27, x0
0000000000037c5c	b	0x37b40
0000000000037c60	ldr	w0, [x20, #0xac]
0000000000037c64	tbz	w0, #0x1f, 0x37c74
0000000000037c68	mov	x0, x26
0000000000037c6c	bl	0x575170 ; symbol stub for: __ZNK5ccSet14CountTotalBitsEv
0000000000037c70	str	w0, [x20, #0xac]
0000000000037c74	sxtw	x8, w0
0000000000037c78	ldp	x0, x9, [sp, #0x28]
0000000000037c7c	sub	x9, x9, x0
0000000000037c80	cmp	x8, x9, asr #3
0000000000037c84	ccmp	x25, #0x0, #0x4, eq
0000000000037c88	b.eq	0x37c9c
0000000000037c8c	add	x1, sp, #0x28
0000000000037c90	ldr	x0, [sp]
0000000000037c94	bl	__ZN19KekulizationHandler13KekulizeBondsERKNSt3__16vectorIP6CDBondNS0_9allocatorIS3_EEEE
0000000000037c98	ldr	x0, [sp, #0x28]
0000000000037c9c	cbz	x0, 0x37ca8
0000000000037ca0	str	x0, [sp, #0x30]
0000000000037ca4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000037ca8	add	x0, sp, #0x40
0000000000037cac	mov	x1, x21
0000000000037cb0	bl	0x575188 ; symbol stub for: __ZNK5ccSet7NextMemEi
0000000000037cb4	mov	x21, x0
0000000000037cb8	ldr	x20, [sp, #0x10]
0000000000037cbc	b	0x37b00
0000000000037cc0	add	x0, sp, #0x40
0000000000037cc4	bl	0x5746f0 ; symbol stub for: __ZN5ccSetD1Ev
0000000000037cc8	add	x0, sp, #0x98
0000000000037ccc	bl	0x5746f0 ; symbol stub for: __ZN5ccSetD1Ev
0000000000037cd0	ldp	x29, x30, [sp, #0x150]
0000000000037cd4	ldp	x20, x19, [sp, #0x140]
0000000000037cd8	ldp	x22, x21, [sp, #0x130]
0000000000037cdc	ldp	x24, x23, [sp, #0x120]
0000000000037ce0	ldp	x26, x25, [sp, #0x110]
0000000000037ce4	ldp	x28, x27, [sp, #0x100]
0000000000037ce8	add	sp, sp, #0x160
0000000000037cec	ret
0000000000037cf0	add	x0, sp, #0x28
0000000000037cf4	bl	__ZNKSt3__16vectorIP6CDBondNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
0000000000037cf8	brk	#0x1
0000000000037cfc	b	0x37d2c
0000000000037d00	b	0x37d04
0000000000037d04	mov	x19, x1
0000000000037d08	mov	x20, x0
0000000000037d0c	b	0x37d60
0000000000037d10	b	0x37d14
0000000000037d14	mov	x19, x1
0000000000037d18	mov	x20, x0
0000000000037d1c	b	0x37d68
0000000000037d20	b	0x37d40
0000000000037d24	b	0x37d40
0000000000037d28	b	0x37d2c
0000000000037d2c	mov	x19, x1
0000000000037d30	mov	x20, x0
0000000000037d34	b	0x37d58
0000000000037d38	b	0x37d40
0000000000037d3c	b	0x37d40
0000000000037d40	mov	x19, x1
0000000000037d44	mov	x20, x0
0000000000037d48	ldr	x0, [sp, #0x28]
0000000000037d4c	cbz	x0, 0x37d58
0000000000037d50	str	x0, [sp, #0x30]
0000000000037d54	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000037d58	add	x0, sp, #0x40
0000000000037d5c	bl	0x5746f0 ; symbol stub for: __ZN5ccSetD1Ev
0000000000037d60	add	x0, sp, #0x98
0000000000037d64	bl	0x5746f0 ; symbol stub for: __ZN5ccSetD1Ev
0000000000037d68	mov	x0, x20
0000000000037d6c	cmp	w19, #0x1
0000000000037d70	b.ne	0x37d80
0000000000037d74	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
0000000000037d78	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
0000000000037d7c	b	0x37cd0
0000000000037d80	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `KekulizationHandler::CreateIntermediateAtomBondTable(CdSelection const&)`

- **符号原名**：`__ZN19KekulizationHandler31CreateIntermediateAtomBondTableERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：193 行

```asm
0000000000036c2c	stp	x26, x25, [sp, #-0x50]!
0000000000036c30	stp	x24, x23, [sp, #0x10]
0000000000036c34	stp	x22, x21, [sp, #0x20]
0000000000036c38	stp	x20, x19, [sp, #0x30]
0000000000036c3c	stp	x29, x30, [sp, #0x40]
0000000000036c40	add	x29, sp, #0x40
0000000000036c44	sub	sp, sp, #0x310
0000000000036c48	mov	x20, x1
0000000000036c4c	mov	x19, x0
0000000000036c50	ldr	x8, [x1]
0000000000036c54	ldr	x8, [x8, #0x10]
0000000000036c58	mov	x0, x1
0000000000036c5c	blr	x8
0000000000036c60	mov	x1, x0
0000000000036c64	add	x22, sp, #0x98
0000000000036c68	add	x0, sp, #0x98
0000000000036c6c	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
0000000000036c70	add	x21, x19, #0x58
0000000000036c74	cmp	x21, x22
0000000000036c78	b.eq	0x36c8c
0000000000036c7c	ldr	x1, [sp, #0x98]
0000000000036c80	add	x2, x22, #0x8
0000000000036c84	mov	x0, x21
0000000000036c88	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
0000000000036c8c	ldr	x1, [sp, #0xa0]
0000000000036c90	add	x0, sp, #0x98
0000000000036c94	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000036c98	sub	x8, x29, #0x60
0000000000036c9c	mov	x0, x21
0000000000036ca0	mov	x1, #0x0
0000000000036ca4	mov	w2, #0x0
0000000000036ca8	bl	__Z22StructureSetContainingRK11CDObjectSetI8CDObjectEPS_I6CDAtomEb
0000000000036cac	ldr	x8, [x20]
0000000000036cb0	ldr	x8, [x8, #0x98]
0000000000036cb4	mov	x0, x20
0000000000036cb8	blr	x8
0000000000036cbc	mov	x1, x0
0000000000036cc0	add	x0, sp, #0x98
0000000000036cc4	sub	x2, x29, #0x60
0000000000036cc8	mov	w3, #0x0
0000000000036ccc	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
0000000000036cd0	add	x20, sp, #0x8
0000000000036cd4	add	x0, sp, #0x8
0000000000036cd8	add	x1, sp, #0x98
0000000000036cdc	mov	w2, #0x8
0000000000036ce0	bl	__ZN20DerivedAtomBondTableC1ERK11CdSelectioni
0000000000036ce4	add	x0, x19, #0x70
0000000000036ce8	bl	__ZNSt3__16vectorI12AtomTabEntryNS_9allocatorIS1_EEE13__vdeallocateEv
0000000000036cec	ldur	q0, [sp, #0x8]
0000000000036cf0	str	q0, [x19, #0x70]
0000000000036cf4	mov	x21, x19
0000000000036cf8	ldr	x0, [x21, #0x88]!
0000000000036cfc	ldr	x8, [sp, #0x18]
0000000000036d00	stur	x8, [x21, #-0x8]
0000000000036d04	stp	xzr, xzr, [sp, #0x8]
0000000000036d08	str	xzr, [sp, #0x18]
0000000000036d0c	add	x20, x20, #0x18
0000000000036d10	cbz	x0, 0x36d24
0000000000036d14	str	x0, [x19, #0x90]
0000000000036d18	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000036d1c	stp	xzr, xzr, [x21]
0000000000036d20	str	xzr, [x21, #0x10]
0000000000036d24	ldur	q0, [sp, #0x20]
0000000000036d28	mov	x22, x19
0000000000036d2c	ldr	x1, [x22, #0xa8]!
0000000000036d30	stur	q0, [x22, #-0x20]
0000000000036d34	ldr	x8, [sp, #0x30]
0000000000036d38	stur	x8, [x22, #-0x10]
0000000000036d3c	stp	xzr, xzr, [x20]
0000000000036d40	str	xzr, [x20, #0x10]
0000000000036d44	sub	x20, x22, #0x8
0000000000036d48	add	x21, sp, #0x8
0000000000036d4c	mov	x0, x20
0000000000036d50	bl	__ZNSt3__16__treeINS_12__value_typeIPK6CDAtomiEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
0000000000036d54	ldp	x9, x8, [sp, #0x38]
0000000000036d58	stp	x9, x8, [x22, #-0x8]
0000000000036d5c	ldr	x9, [sp, #0x48]
0000000000036d60	str	x9, [x22, #0x8]
0000000000036d64	cbz	x9, 0x36d7c
0000000000036d68	add	x9, x21, #0x38
0000000000036d6c	str	x22, [x8, #0x10]
0000000000036d70	str	x9, [sp, #0x38]
0000000000036d74	stp	xzr, xzr, [x9]
0000000000036d78	b	0x36d80
0000000000036d7c	str	x22, [x20]
0000000000036d80	mov	x23, x19
0000000000036d84	ldr	x1, [x23, #0xc0]!
0000000000036d88	sub	x20, x23, #0x8
0000000000036d8c	add	x22, sp, #0x8
0000000000036d90	mov	x0, x20
0000000000036d94	bl	__ZNSt3__16__treeINS_12__value_typeIiPK6CDAtomEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
0000000000036d98	ldp	x9, x8, [sp, #0x50]
0000000000036d9c	stp	x9, x8, [x23, #-0x8]
0000000000036da0	ldr	x9, [sp, #0x60]
0000000000036da4	str	x9, [x23, #0x8]
0000000000036da8	cbz	x9, 0x36dc0
0000000000036dac	add	x9, x22, #0x50
0000000000036db0	str	x23, [x8, #0x10]
0000000000036db4	str	x9, [sp, #0x50]
0000000000036db8	stp	xzr, xzr, [x9]
0000000000036dbc	b	0x36dc4
0000000000036dc0	str	x23, [x20]
0000000000036dc4	add	x20, x21, #0x30
0000000000036dc8	add	x21, x22, #0x48
0000000000036dcc	mov	x24, x19
0000000000036dd0	ldr	x1, [x24, #0xd8]!
0000000000036dd4	sub	x23, x24, #0x8
0000000000036dd8	add	x25, sp, #0x8
0000000000036ddc	add	x22, x25, #0x60
0000000000036de0	mov	x0, x23
0000000000036de4	bl	__ZNSt3__16__treeINS_12__value_typeIPK6CDBondiEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
0000000000036de8	ldp	x9, x8, [sp, #0x68]
0000000000036dec	stp	x9, x8, [x24, #-0x8]
0000000000036df0	ldr	x9, [sp, #0x78]
0000000000036df4	str	x9, [x24, #0x8]
0000000000036df8	cbz	x9, 0x36e10
0000000000036dfc	add	x9, x25, #0x68
0000000000036e00	str	x24, [x8, #0x10]
0000000000036e04	str	x9, [sp, #0x68]
0000000000036e08	stp	xzr, xzr, [x9]
0000000000036e0c	b	0x36e14
0000000000036e10	str	x24, [x23]
0000000000036e14	ldr	x1, [x19, #0xf0]!
0000000000036e18	sub	x24, x19, #0x8
0000000000036e1c	add	x25, sp, #0x8
0000000000036e20	add	x23, x25, #0x78
0000000000036e24	mov	x0, x24
0000000000036e28	bl	__ZNSt3__16__treeINS_12__value_typeIiPK6CDBondEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
0000000000036e2c	ldp	x8, x1, [sp, #0x80]
0000000000036e30	stp	x8, x1, [x19, #-0x8]
0000000000036e34	ldr	x8, [sp, #0x90]
0000000000036e38	str	x8, [x19, #0x8]
0000000000036e3c	cbz	x8, 0x36e58
0000000000036e40	add	x8, x25, #0x80
0000000000036e44	str	x19, [x1, #0x10]
0000000000036e48	str	x8, [sp, #0x80]
0000000000036e4c	stp	xzr, xzr, [x8]
0000000000036e50	mov	x1, #0x0
0000000000036e54	b	0x36e5c
0000000000036e58	str	x19, [x24]
0000000000036e5c	mov	x0, x23
0000000000036e60	bl	__ZNSt3__16__treeINS_12__value_typeIiPK6CDBondEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
0000000000036e64	ldr	x1, [sp, #0x70]
0000000000036e68	mov	x0, x22
0000000000036e6c	bl	__ZNSt3__16__treeINS_12__value_typeIPK6CDBondiEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
0000000000036e70	ldr	x1, [sp, #0x58]
0000000000036e74	mov	x0, x21
0000000000036e78	bl	__ZNSt3__16__treeINS_12__value_typeIiPK6CDAtomEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
0000000000036e7c	ldr	x1, [sp, #0x40]
0000000000036e80	mov	x0, x20
0000000000036e84	bl	__ZNSt3__16__treeINS_12__value_typeIPK6CDAtomiEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
0000000000036e88	ldr	x0, [sp, #0x20]
0000000000036e8c	cbz	x0, 0x36e98
0000000000036e90	str	x0, [sp, #0x28]
0000000000036e94	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000036e98	add	x8, sp, #0x8
0000000000036e9c	stur	x8, [x29, #-0x48]
0000000000036ea0	sub	x0, x29, #0x48
0000000000036ea4	bl	__ZNSt3__16vectorI12AtomTabEntryNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000036ea8	adrp	x8, 1609 ; 0x67f000
0000000000036eac	add	x8, x8, #0x120
0000000000036eb0	add	x8, x8, #0x10
0000000000036eb4	str	x8, [sp, #0x98]
0000000000036eb8	add	x8, sp, #0x98
0000000000036ebc	add	x0, x8, #0x238
0000000000036ec0	ldr	x1, [sp, #0x2d8]
0000000000036ec4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000036ec8	add	x0, sp, #0x98
0000000000036ecc	bl	__ZN11CdSelectionD2Ev
0000000000036ed0	ldur	x1, [x29, #-0x58]
0000000000036ed4	sub	x0, x29, #0x60
0000000000036ed8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000036edc	add	sp, sp, #0x310
0000000000036ee0	ldp	x29, x30, [sp, #0x40]
0000000000036ee4	ldp	x20, x19, [sp, #0x30]
0000000000036ee8	ldp	x22, x21, [sp, #0x20]
0000000000036eec	ldp	x24, x23, [sp, #0x10]
0000000000036ef0	ldp	x26, x25, [sp], #0x50
0000000000036ef4	ret
0000000000036ef8	mov	x19, x0
0000000000036efc	ldr	x1, [sp, #0xa0]
0000000000036f00	add	x0, sp, #0x98
0000000000036f04	b	0x36f24
0000000000036f08	mov	x19, x0
0000000000036f0c	add	x0, sp, #0x98
0000000000036f10	bl	__ZN14CdSetSelectionD1Ev
0000000000036f14	b	0x36f1c
0000000000036f18	mov	x19, x0
0000000000036f1c	ldur	x1, [x29, #-0x58]
0000000000036f20	sub	x0, x29, #0x60
0000000000036f24	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000036f28	mov	x0, x19
0000000000036f2c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `KekulizationHandler::KekulizeBonds(std::__1::vector<CDBond*, std::__1::allocator<CDBond*>> const&)`

- **符号原名**：`__ZN19KekulizationHandler13KekulizeBondsERKNSt3__16vectorIP6CDBondNS0_9allocatorIS3_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：162 行

```asm
0000000000037da0	sub	sp, sp, #0x110
0000000000037da4	stp	x26, x25, [sp, #0xc0]
0000000000037da8	stp	x24, x23, [sp, #0xd0]
0000000000037dac	stp	x22, x21, [sp, #0xe0]
0000000000037db0	stp	x20, x19, [sp, #0xf0]
0000000000037db4	stp	x29, x30, [sp, #0x100]
0000000000037db8	add	x29, sp, #0x100
0000000000037dbc	ldp	x25, x24, [x1]
0000000000037dc0	sub	x8, x24, x25
0000000000037dc4	cmp	x8, #0x18
0000000000037dc8	b.lo	0x37fbc
0000000000037dcc	mov	x19, x0
0000000000037dd0	add	x8, sp, #0x18
0000000000037dd4	add	x23, x8, #0x8
0000000000037dd8	stp	xzr, xzr, [sp, #0x20]
0000000000037ddc	stp	xzr, x23, [sp, #0x10]
0000000000037de0	mov	x8, sp
0000000000037de4	add	x8, x8, #0x8
0000000000037de8	stp	x8, xzr, [sp]
0000000000037dec	cmp	x25, x24
0000000000037df0	b.eq	0x37ee0
0000000000037df4	mov	x20, x1
0000000000037df8	adrp	x21, 1603 ; 0x67a000
0000000000037dfc	ldr	x21, [x21, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000037e00	ldr	x1, [x25]
0000000000037e04	mov	x0, x19
0000000000037e08	bl	__ZN19KekulizationHandler9SetSingleER6CDBond
0000000000037e0c	ldr	x8, [x25]
0000000000037e10	str	x8, [sp, #0x78]
0000000000037e14	mov	x0, sp
0000000000037e18	add	x1, sp, #0x78
0000000000037e1c	add	x2, sp, #0x78
0000000000037e20	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000037e24	ldr	x22, [x25]
0000000000037e28	ldr	x8, [x22]
0000000000037e2c	ldr	x8, [x8, #0x50]
0000000000037e30	mov	x0, x22
0000000000037e34	mov	w1, #0x301
0000000000037e38	blr	x8
0000000000037e3c	mov	x1, x0
0000000000037e40	add	x0, sp, #0x78
0000000000037e44	bl	__ZN9CDVariantC1ERKS_
0000000000037e48	ldr	x0, [x22, #0x70]
0000000000037e4c	cbz	x0, 0x37ec8
0000000000037e50	mov	w1, #0x301
0000000000037e54	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
0000000000037e58	mov	x1, x0
0000000000037e5c	add	x0, sp, #0x30
0000000000037e60	bl	__ZN9CDVariantC1ERKS_
0000000000037e64	add	x0, sp, #0x78
0000000000037e68	add	x1, sp, #0x30
0000000000037e6c	bl	__ZNK9CDVarianteqERKS_
0000000000037e70	mov	x22, x0
0000000000037e74	add	x0, sp, #0x30
0000000000037e78	bl	__ZN9CDVariantD1Ev
0000000000037e7c	add	x0, sp, #0x78
0000000000037e80	bl	__ZN9CDVariantD1Ev
0000000000037e84	tbnz	w22, #0x0, 0x37ed0
0000000000037e88	ldr	x0, [x25]
0000000000037e8c	ldr	x8, [x0]
0000000000037e90	ldr	x8, [x8, #0x50]
0000000000037e94	mov	w1, #0x301
0000000000037e98	blr	x8
0000000000037e9c	mov	x1, x0
0000000000037ea0	str	x1, [sp, #0x78]
0000000000037ea4	add	x0, sp, #0x18
0000000000037ea8	add	x3, sp, #0x78
0000000000037eac	add	x4, sp, #0x30
0000000000037eb0	mov	x2, x21
0000000000037eb4	bl	__ZNSt3__16__treeINS_12__value_typeI9CDVariantmEENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
0000000000037eb8	ldr	x8, [x0, #0x68]
0000000000037ebc	add	x8, x8, #0x1
0000000000037ec0	str	x8, [x0, #0x68]
0000000000037ec4	b	0x37ed0
0000000000037ec8	add	x0, sp, #0x78
0000000000037ecc	bl	__ZN9CDVariantD1Ev
0000000000037ed0	add	x25, x25, #0x8
0000000000037ed4	cmp	x25, x24
0000000000037ed8	b.ne	0x37e00
0000000000037edc	ldr	x24, [x20]
0000000000037ee0	ldr	x8, [x24]
0000000000037ee4	ldr	x0, [x8, #0x70]
0000000000037ee8	adrp	x8, 1369 ; 0x590000
0000000000037eec	add	x8, x8, #0xd94
0000000000037ef0	ldr	w1, [x8]
0000000000037ef4	bl	__ZN4Page13MakeCDEllipseEi
0000000000037ef8	mov	x20, x0
0000000000037efc	ldr	x9, [sp, #0x18]
0000000000037f00	cmp	x9, x23
0000000000037f04	b.eq	0x37f70
0000000000037f08	ldr	x8, [sp, #0x10]
0000000000037f0c	sub	x8, x8, #0x1
0000000000037f10	ldr	x10, [x9, #0x68]
0000000000037f14	cmp	x10, x8
0000000000037f18	b.hs	0x37f58
0000000000037f1c	ldr	x11, [x9, #0x8]
0000000000037f20	cbz	x11, 0x37f34
0000000000037f24	mov	x10, x11
0000000000037f28	ldr	x11, [x11]
0000000000037f2c	cbnz	x11, 0x37f24
0000000000037f30	b	0x37f48
0000000000037f34	ldr	x10, [x9, #0x10]
0000000000037f38	ldr	x11, [x10]
0000000000037f3c	cmp	x11, x9
0000000000037f40	mov	x9, x10
0000000000037f44	b.ne	0x37f34
0000000000037f48	mov	x9, x10
0000000000037f4c	cmp	x10, x23
0000000000037f50	b.ne	0x37f10
0000000000037f54	b	0x37f70
0000000000037f58	add	x2, x9, #0x20
0000000000037f5c	ldr	x8, [x20]
0000000000037f60	ldr	x8, [x8, #0x58]
0000000000037f64	mov	x0, x20
0000000000037f68	mov	w1, #0x301
0000000000037f6c	blr	x8
0000000000037f70	mov	x1, sp
0000000000037f74	mov	x2, sp
0000000000037f78	mov	x0, x20
0000000000037f7c	bl	__Z22RelocateAromaticCircleP9CDGraphicPK11CDObjectSetI6CDBondERS4_
0000000000037f80	ldrb	w8, [x19, #0x3]
0000000000037f84	cbz	w8, 0x37fa4
0000000000037f88	ldr	x8, [x20]
0000000000037f8c	ldr	x8, [x8, #0x10]
0000000000037f90	mov	x0, x20
0000000000037f94	mov	w1, #0x1
0000000000037f98	blr	x8
0000000000037f9c	ldr	x0, [x20, #0x70]
0000000000037fa0	bl	__ZN4Page13ModifiedLassoEv
0000000000037fa4	ldr	x1, [sp, #0x8]
0000000000037fa8	mov	x0, sp
0000000000037fac	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000037fb0	ldr	x1, [sp, #0x20]
0000000000037fb4	add	x0, sp, #0x18
0000000000037fb8	bl	__ZNSt3__16__treeINS_12__value_typeI9CDVariantmEENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000037fbc	ldp	x29, x30, [sp, #0x100]
0000000000037fc0	ldp	x20, x19, [sp, #0xf0]
0000000000037fc4	ldp	x22, x21, [sp, #0xe0]
0000000000037fc8	ldp	x24, x23, [sp, #0xd0]
0000000000037fcc	ldp	x26, x25, [sp, #0xc0]
0000000000037fd0	add	sp, sp, #0x110
0000000000037fd4	ret
0000000000037fd8	b	0x38004
0000000000037fdc	b	0x38004
0000000000037fe0	b	0x38004
0000000000037fe4	mov	x19, x0
0000000000037fe8	add	x0, sp, #0x30
0000000000037fec	bl	__ZN9CDVariantD1Ev
0000000000037ff0	b	0x37ff8
0000000000037ff4	mov	x19, x0
0000000000037ff8	add	x0, sp, #0x78
0000000000037ffc	bl	__ZN9CDVariantD1Ev
0000000000038000	b	0x38008
0000000000038004	mov	x19, x0
0000000000038008	ldr	x1, [sp, #0x8]
000000000003800c	mov	x0, sp
0000000000038010	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000038014	ldr	x1, [sp, #0x20]
0000000000038018	add	x0, sp, #0x18
000000000003801c	bl	__ZNSt3__16__treeINS_12__value_typeI9CDVariantmEENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000038020	mov	x0, x19
0000000000038024	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `KekulizationHandler::AutoKekulize(CdSelection const&)`

- **符号原名**：`__ZN19KekulizationHandler12AutoKekulizeERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：99 行

```asm
00000000000378b0	sub	sp, sp, #0x60
00000000000378b4	stp	x22, x21, [sp, #0x30]
00000000000378b8	stp	x20, x19, [sp, #0x40]
00000000000378bc	stp	x29, x30, [sp, #0x50]
00000000000378c0	add	x29, sp, #0x50
00000000000378c4	mov	x20, x1
00000000000378c8	mov	x19, x0
00000000000378cc	bl	__ZN17LocatableServiceTI17PreferenceManagerE10GetServiceEv
00000000000378d0	mov	x21, x0
00000000000378d4	adrp	x1, 1502 ; 0x615000
00000000000378d8	add	x1, x1, #0xa47 ; literal pool for: "NormalizeKekulizationOnOpening"
00000000000378dc	add	x0, sp, #0x18
00000000000378e0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000378e4	stp	xzr, xzr, [sp]
00000000000378e8	str	xzr, [sp, #0x10]
00000000000378ec	add	x1, sp, #0x18
00000000000378f0	mov	x2, sp
00000000000378f4	mov	x0, x21
00000000000378f8	bl	__ZN17PreferenceManager11ReadBooleanERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000000378fc	mov	x22, x0
0000000000037900	ldrsb	w8, [sp, #0x17]
0000000000037904	tbz	w8, #0x1f, 0x37910
0000000000037908	ldr	x0, [sp]
000000000003790c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000037910	ldrsb	w8, [sp, #0x2f]
0000000000037914	tbnz	w8, #0x1f, 0x37920
0000000000037918	cbnz	w22, 0x3792c
000000000003791c	b	0x379c4
0000000000037920	ldr	x0, [sp, #0x18]
0000000000037924	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000037928	cbz	w22, 0x379c4
000000000003792c	ldrb	w22, [x19, #0x4]
0000000000037930	mov	w8, #0x1
0000000000037934	strb	w8, [x19, #0x4]
0000000000037938	adrp	x1, 1502 ; 0x615000
000000000003793c	add	x1, x1, #0xa66 ; literal pool for: "KekuleStyle"
0000000000037940	add	x0, sp, #0x18
0000000000037944	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000037948	stp	xzr, xzr, [sp]
000000000003794c	str	xzr, [sp, #0x10]
0000000000037950	add	x1, sp, #0x18
0000000000037954	mov	x2, sp
0000000000037958	mov	x0, x21
000000000003795c	bl	__ZN17PreferenceManager11ReadIntegerERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
0000000000037960	mov	x21, x0
0000000000037964	ldrsb	w8, [sp, #0x17]
0000000000037968	tbz	w8, #0x1f, 0x37974
000000000003796c	ldr	x0, [sp]
0000000000037970	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000037974	ldrsb	w8, [sp, #0x2f]
0000000000037978	tbnz	w8, #0x1f, 0x37994
000000000003797c	cbz	w21, 0x379a0
0000000000037980	cmp	w21, #0x1
0000000000037984	b.ne	0x379c0
0000000000037988	mov	w9, #0x0
000000000003798c	mov	w8, #0x1
0000000000037990	b	0x379a8
0000000000037994	ldr	x0, [sp, #0x18]
0000000000037998	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003799c	cbnz	w21, 0x37980
00000000000379a0	mov	w8, #0x0
00000000000379a4	mov	w9, #0x1
00000000000379a8	strb	w9, [x19]
00000000000379ac	strb	w8, [x19, #0x1]
00000000000379b0	strb	wzr, [x19, #0x3]
00000000000379b4	mov	x0, x19
00000000000379b8	mov	x1, x20
00000000000379bc	bl	__ZN19KekulizationHandler16ProcessSelectionERK11CdSelection
00000000000379c0	strb	w22, [x19, #0x4]
00000000000379c4	ldp	x29, x30, [sp, #0x50]
00000000000379c8	ldp	x20, x19, [sp, #0x40]
00000000000379cc	ldp	x22, x21, [sp, #0x30]
00000000000379d0	add	sp, sp, #0x60
00000000000379d4	ret
00000000000379d8	b	0x37a04
00000000000379dc	mov	x20, x0
00000000000379e0	ldrsb	w8, [sp, #0x17]
00000000000379e4	tbz	w8, #0x1f, 0x379f0
00000000000379e8	ldr	x0, [sp]
00000000000379ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000379f0	ldrsb	w8, [sp, #0x2f]
00000000000379f4	tbz	w8, #0x1f, 0x37a08
00000000000379f8	ldr	x0, [sp, #0x18]
00000000000379fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000037a00	b	0x37a08
0000000000037a04	mov	x20, x0
0000000000037a08	strb	w22, [x19, #0x4]
0000000000037a0c	b	0x37a34
0000000000037a10	mov	x20, x0
0000000000037a14	ldrsb	w8, [sp, #0x17]
0000000000037a18	tbz	w8, #0x1f, 0x37a24
0000000000037a1c	ldr	x0, [sp]
0000000000037a20	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000037a24	ldrsb	w8, [sp, #0x2f]
0000000000037a28	tbz	w8, #0x1f, 0x37a34
0000000000037a2c	ldr	x0, [sp, #0x18]
0000000000037a30	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000037a34	mov	x0, x20
0000000000037a38	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `KekulizationHandler::KekulizationHandler()`

- **符号原名**：`__ZN19KekulizationHandlerC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：88 行

```asm
00000000000368cc	stp	x28, x27, [sp, #-0x60]!
00000000000368d0	stp	x26, x25, [sp, #0x10]
00000000000368d4	stp	x24, x23, [sp, #0x20]
00000000000368d8	stp	x22, x21, [sp, #0x30]
00000000000368dc	stp	x20, x19, [sp, #0x40]
00000000000368e0	stp	x29, x30, [sp, #0x50]
00000000000368e4	add	x29, sp, #0x50
00000000000368e8	mov	x20, x0
00000000000368ec	str	xzr, [x0, #0x8]
00000000000368f0	mov	x25, x0
00000000000368f4	str	xzr, [x25, #0x18]!
00000000000368f8	mov	x19, x0
00000000000368fc	str	x25, [x19, #0x10]!
0000000000036900	str	xzr, [x0, #0x20]
0000000000036904	str	wzr, [x0]
0000000000036908	strb	wzr, [x0, #0x4]
000000000003690c	mov	x26, x0
0000000000036910	str	xzr, [x26, #0x30]!
0000000000036914	mov	x21, x0
0000000000036918	str	x26, [x21, #0x28]!
000000000003691c	mov	x27, x0
0000000000036920	str	xzr, [x27, #0x48]!
0000000000036924	mov	x22, x0
0000000000036928	str	x27, [x22, #0x40]!
000000000003692c	str	xzr, [x0, #0x38]
0000000000036930	str	xzr, [x0, #0x50]
0000000000036934	mov	x28, x0
0000000000036938	str	xzr, [x28, #0x60]!
000000000003693c	mov	x23, x0
0000000000036940	str	x28, [x23, #0x58]!
0000000000036944	movi.2d	v0, #0000000000000000
0000000000036948	mov	x24, x0
000000000003694c	str	q0, [x24, #0x70]!
0000000000036950	str	xzr, [x0, #0x68]
0000000000036954	stp	q0, q0, [x0, #0x80]
0000000000036958	mov	x8, x0
000000000003695c	str	xzr, [x8, #0xa8]!
0000000000036960	stur	x8, [x8, #-0x8]
0000000000036964	mov	x9, x8
0000000000036968	str	xzr, [x9, #0x18]!
000000000003696c	stp	xzr, x9, [x8, #0x8]
0000000000036970	mov	x9, x8
0000000000036974	str	xzr, [x9, #0x30]!
0000000000036978	stp	xzr, x9, [x8, #0x20]
000000000003697c	mov	x9, x8
0000000000036980	str	xzr, [x9, #0x48]!
0000000000036984	stp	xzr, x9, [x8, #0x38]
0000000000036988	add	x0, x8, #0x58
000000000003698c	str	xzr, [x8, #0x50]
0000000000036990	bl	0x573574 ; symbol stub for: __ZN10ccMoleculeC1Ev
0000000000036994	add	x8, x20, #0x218
0000000000036998	str	xzr, [x20, #0x258]
000000000003699c	str	xzr, [x20, #0x250]
00000000000369a0	str	xzr, [x20, #0x260]
00000000000369a4	mov	w9, #0x78
00000000000369a8	str	w9, [x20, #0x228]
00000000000369ac	movi.2d	v0, #0000000000000000
00000000000369b0	str	q0, [x8]
00000000000369b4	stp	q0, q0, [x20, #0x230]
00000000000369b8	mov	x8, #-0x1
00000000000369bc	str	x8, [x20, #0x268]
00000000000369c0	str	x8, [x20, #0x270]
00000000000369c4	strb	wzr, [x20, #0x278]
00000000000369c8	mov	x0, x20
00000000000369cc	ldp	x29, x30, [sp, #0x50]
00000000000369d0	ldp	x20, x19, [sp, #0x40]
00000000000369d4	ldp	x22, x21, [sp, #0x30]
00000000000369d8	ldp	x24, x23, [sp, #0x20]
00000000000369dc	ldp	x26, x25, [sp, #0x10]
00000000000369e0	ldp	x28, x27, [sp], #0x60
00000000000369e4	ret
00000000000369e8	mov	x20, x0
00000000000369ec	mov	x0, x24
00000000000369f0	bl	__ZN20DerivedAtomBondTableD1Ev
00000000000369f4	ldr	x1, [x28]
00000000000369f8	mov	x0, x23
00000000000369fc	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000036a00	ldr	x1, [x27]
0000000000036a04	mov	x0, x22
0000000000036a08	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000036a0c	ldr	x1, [x26]
0000000000036a10	mov	x0, x21
0000000000036a14	bl	__ZNSt3__16__treeINS_12__value_typeIiP6CDBondEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000036a18	ldr	x1, [x25]
0000000000036a1c	mov	x0, x19
0000000000036a20	bl	__ZNSt3__16__treeINS_12__value_typeIP8CDObject11CDObjectSetI6CDBondEEENS_19__map_value_compareIS3_S7_NS_4lessIS3_EELb1EEENS_9allocatorIS7_EEE7destroyEPNS_11__tree_nodeIS7_PvEE
0000000000036a24	mov	x0, x20
0000000000036a28	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `KekulizationHandler::CollectKekulizedBonds(CdSelection const&)`

- **符号原名**：`__ZN19KekulizationHandler21CollectKekulizedBondsERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：85 行

```asm
0000000000036f30	sub	sp, sp, #0x80
0000000000036f34	stp	x28, x27, [sp, #0x20]
0000000000036f38	stp	x26, x25, [sp, #0x30]
0000000000036f3c	stp	x24, x23, [sp, #0x40]
0000000000036f40	stp	x22, x21, [sp, #0x50]
0000000000036f44	stp	x20, x19, [sp, #0x60]
0000000000036f48	stp	x29, x30, [sp, #0x70]
0000000000036f4c	add	x29, sp, #0x70
0000000000036f50	mov	x19, x0
0000000000036f54	bl	__ZN19KekulizationHandler15LoadKekuleBondsERK11CdSelection
0000000000036f58	ldr	x26, [x19, #0x10]
0000000000036f5c	add	x8, x19, #0x18
0000000000036f60	str	x8, [sp]
0000000000036f64	cmp	x26, x8
0000000000036f68	b.eq	0x37064
0000000000036f6c	add	x20, x19, #0xd0
0000000000036f70	add	x21, x19, #0x28
0000000000036f74	add	x22, x19, #0x40
0000000000036f78	add	x25, sp, #0xc
0000000000036f7c	adrp	x23, 1604 ; 0x67a000
0000000000036f80	ldr	x23, [x23, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000036f84	ldr	x28, [x26, #0x28]
0000000000036f88	add	x27, x26, #0x30
0000000000036f8c	cmp	x28, x27
0000000000036f90	b.eq	0x37028
0000000000036f94	ldr	x24, [x28, #0x20]
0000000000036f98	mov	x0, x20
0000000000036f9c	mov	x1, x24
0000000000036fa0	bl	0x574f30 ; symbol stub for: __ZNK20DerivedAtomBondTable20GraphObjectTwoWayMapIPK6CDBondEixES3_
0000000000036fa4	str	w0, [sp, #0xc]
0000000000036fa8	ldr	x8, [x19, #0x88]
0000000000036fac	mov	w9, #0x6
0000000000036fb0	smaddl	x8, w0, w9, x8
0000000000036fb4	mov	w9, #0x12
0000000000036fb8	strb	w9, [x8, #0x5]
0000000000036fbc	str	x25, [sp, #0x18]
0000000000036fc0	add	x1, sp, #0xc
0000000000036fc4	add	x3, sp, #0x18
0000000000036fc8	add	x4, sp, #0x10
0000000000036fcc	mov	x0, x21
0000000000036fd0	mov	x2, x23
0000000000036fd4	bl	__ZNSt3__16__treeINS_12__value_typeIiP6CDBondEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000036fd8	str	x24, [x0, #0x28]
0000000000036fdc	str	x24, [sp, #0x18]
0000000000036fe0	add	x1, sp, #0x18
0000000000036fe4	add	x2, sp, #0x18
0000000000036fe8	mov	x0, x22
0000000000036fec	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000036ff0	ldr	x9, [x28, #0x8]
0000000000036ff4	cbz	x9, 0x37008
0000000000036ff8	mov	x8, x9
0000000000036ffc	ldr	x9, [x9]
0000000000037000	cbnz	x9, 0x36ff8
0000000000037004	b	0x3701c
0000000000037008	ldr	x8, [x28, #0x10]
000000000003700c	ldr	x9, [x8]
0000000000037010	cmp	x9, x28
0000000000037014	mov	x28, x8
0000000000037018	b.ne	0x37008
000000000003701c	mov	x28, x8
0000000000037020	cmp	x8, x27
0000000000037024	b.ne	0x36f94
0000000000037028	ldr	x9, [x26, #0x8]
000000000003702c	cbz	x9, 0x37040
0000000000037030	mov	x8, x9
0000000000037034	ldr	x9, [x9]
0000000000037038	cbnz	x9, 0x37030
000000000003703c	b	0x37054
0000000000037040	ldr	x8, [x26, #0x10]
0000000000037044	ldr	x9, [x8]
0000000000037048	cmp	x9, x26
000000000003704c	mov	x26, x8
0000000000037050	b.ne	0x37040
0000000000037054	mov	x26, x8
0000000000037058	ldr	x9, [sp]
000000000003705c	cmp	x8, x9
0000000000037060	b.ne	0x36f84
0000000000037064	ldp	x29, x30, [sp, #0x70]
0000000000037068	ldp	x20, x19, [sp, #0x60]
000000000003706c	ldp	x22, x21, [sp, #0x50]
0000000000037070	ldp	x24, x23, [sp, #0x40]
0000000000037074	ldp	x26, x25, [sp, #0x30]
0000000000037078	ldp	x28, x27, [sp, #0x20]
000000000003707c	add	sp, sp, #0x80
0000000000037080	ret
```

### `KekulizationHandler::RemoveCircles()`

- **符号原名**：`__ZN19KekulizationHandler13RemoveCirclesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：79 行

```asm
0000000000038288	sub	sp, sp, #0x60
000000000003828c	stp	x24, x23, [sp, #0x20]
0000000000038290	stp	x22, x21, [sp, #0x30]
0000000000038294	stp	x20, x19, [sp, #0x40]
0000000000038298	stp	x29, x30, [sp, #0x50]
000000000003829c	add	x29, sp, #0x50
00000000000382a0	ldr	x22, [x0, #0x10]
00000000000382a4	add	x20, x0, #0x18
00000000000382a8	cmp	x22, x20
00000000000382ac	b.eq	0x38390
00000000000382b0	mov	x8, sp
00000000000382b4	add	x19, x8, #0x8
00000000000382b8	add	x21, x8, #0x10
00000000000382bc	ldr	x8, [x22, #0x20]
00000000000382c0	str	x8, [sp]
00000000000382c4	add	x1, x22, #0x28
00000000000382c8	mov	x0, x19
00000000000382cc	bl	__ZNSt3__13setIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000000382d0	ldr	x8, [sp]
00000000000382d4	cbz	x8, 0x382f8
00000000000382d8	ldrb	w9, [x8, #0x38]
00000000000382dc	cbnz	w9, 0x382f8
00000000000382e0	ldr	x0, [x8, #0x70]
00000000000382e4	bl	__ZN4Page13ModifiedLassoEv
00000000000382e8	ldr	x0, [sp]
00000000000382ec	ldr	x8, [x0]
00000000000382f0	ldr	x8, [x8, #0x270]
00000000000382f4	blr	x8
00000000000382f8	ldr	x23, [sp, #0x8]
00000000000382fc	cmp	x23, x21
0000000000038300	b.eq	0x3834c
0000000000038304	ldr	x0, [x23, #0x20]
0000000000038308	ldr	x8, [x0]
000000000003830c	ldr	x8, [x8, #0x348]
0000000000038310	blr	x8
0000000000038314	ldr	x9, [x23, #0x8]
0000000000038318	cbz	x9, 0x3832c
000000000003831c	mov	x8, x9
0000000000038320	ldr	x9, [x9]
0000000000038324	cbnz	x9, 0x3831c
0000000000038328	b	0x38340
000000000003832c	ldr	x8, [x23, #0x10]
0000000000038330	ldr	x9, [x8]
0000000000038334	cmp	x9, x23
0000000000038338	mov	x23, x8
000000000003833c	b.ne	0x3832c
0000000000038340	mov	x23, x8
0000000000038344	cmp	x8, x21
0000000000038348	b.ne	0x38304
000000000003834c	ldr	x1, [sp, #0x10]
0000000000038350	mov	x0, x19
0000000000038354	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000038358	ldr	x9, [x22, #0x8]
000000000003835c	cbz	x9, 0x38370
0000000000038360	mov	x8, x9
0000000000038364	ldr	x9, [x9]
0000000000038368	cbnz	x9, 0x38360
000000000003836c	b	0x38384
0000000000038370	ldr	x8, [x22, #0x10]
0000000000038374	ldr	x9, [x8]
0000000000038378	cmp	x9, x22
000000000003837c	mov	x22, x8
0000000000038380	b.ne	0x38370
0000000000038384	mov	x22, x8
0000000000038388	cmp	x8, x20
000000000003838c	b.ne	0x382bc
0000000000038390	ldp	x29, x30, [sp, #0x50]
0000000000038394	ldp	x20, x19, [sp, #0x40]
0000000000038398	ldp	x22, x21, [sp, #0x30]
000000000003839c	ldp	x24, x23, [sp, #0x20]
00000000000383a0	add	sp, sp, #0x60
00000000000383a4	ret
00000000000383a8	b	0x383ac
00000000000383ac	mov	x20, x0
00000000000383b0	ldr	x1, [sp, #0x10]
00000000000383b4	mov	x0, x19
00000000000383b8	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000383bc	mov	x0, x20
00000000000383c0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `KekulizationHandler::Reset()`

- **符号原名**：`__ZN19KekulizationHandler5ResetEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：77 行

```asm
0000000000036a94	sub	sp, sp, #0x150
0000000000036a98	stp	x28, x27, [sp, #0x120]
0000000000036a9c	stp	x20, x19, [sp, #0x130]
0000000000036aa0	stp	x29, x30, [sp, #0x140]
0000000000036aa4	add	x29, sp, #0x140
0000000000036aa8	mov	x19, x0
0000000000036aac	add	x0, x0, #0x10
0000000000036ab0	mov	x20, x19
0000000000036ab4	ldr	x1, [x20, #0x18]!
0000000000036ab8	bl	__ZNSt3__16__treeINS_12__value_typeIP8CDObject11CDObjectSetI6CDBondEEENS_19__map_value_compareIS3_S7_NS_4lessIS3_EELb1EEENS_9allocatorIS7_EEE7destroyEPNS_11__tree_nodeIS7_PvEE
0000000000036abc	str	x20, [x19, #0x10]
0000000000036ac0	str	xzr, [x19, #0x20]
0000000000036ac4	str	xzr, [x20]
0000000000036ac8	add	x0, x19, #0x40
0000000000036acc	mov	x20, x19
0000000000036ad0	ldr	x1, [x20, #0x48]!
0000000000036ad4	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000036ad8	str	x20, [x19, #0x40]
0000000000036adc	str	xzr, [x19, #0x50]
0000000000036ae0	str	xzr, [x20]
0000000000036ae4	add	x0, x19, #0x28
0000000000036ae8	mov	x20, x19
0000000000036aec	ldr	x1, [x20, #0x30]!
0000000000036af0	bl	__ZNSt3__16__treeINS_12__value_typeIiP6CDBondEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000036af4	str	x20, [x19, #0x28]
0000000000036af8	str	xzr, [x20]
0000000000036afc	mov	x20, x19
0000000000036b00	ldr	x1, [x20, #0x60]!
0000000000036b04	stur	xzr, [x20, #-0x28]
0000000000036b08	sub	x0, x20, #0x8
0000000000036b0c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000036b10	stp	x20, xzr, [x20, #-0x8]
0000000000036b14	str	xzr, [x20, #0x8]
0000000000036b18	add	x0, sp, #0x8
0000000000036b1c	bl	0x573574 ; symbol stub for: __ZN10ccMoleculeC1Ev
0000000000036b20	add	x0, x20, #0xa0
0000000000036b24	add	x1, sp, #0x8
0000000000036b28	bl	0x57358c ; symbol stub for: __ZN10ccMoleculeaSERKS_
0000000000036b2c	add	x0, sp, #0x8
0000000000036b30	bl	0x573580 ; symbol stub for: __ZN10ccMoleculeD1Ev
0000000000036b34	movi.2d	v0, #0000000000000000
0000000000036b38	stur	q0, [sp, #0xc]
0000000000036b3c	stur	q0, [sp, #0x1c]
0000000000036b40	add	x8, x19, #0x218
0000000000036b44	str	q0, [x8]
0000000000036b48	ldur	q0, [sp, #0x8]
0000000000036b4c	ldur	q1, [sp, #0x18]
0000000000036b50	stur	q0, [x8, #0x14]
0000000000036b54	strb	wzr, [x19, #0x2]
0000000000036b58	mov	w9, #0x78
0000000000036b5c	str	w9, [x19, #0x228]
0000000000036b60	stur	q1, [x8, #0x24]
0000000000036b64	ldr	w8, [sp, #0x28]
0000000000036b68	str	w8, [x19, #0x24c]
0000000000036b6c	add	x20, x19, #0x250
0000000000036b70	ldr	x0, [x19, #0x250]
0000000000036b74	cbz	x0, 0x36b88
0000000000036b78	str	x0, [x19, #0x258]
0000000000036b7c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000036b80	stp	xzr, xzr, [x20]
0000000000036b84	str	xzr, [x20, #0x10]
0000000000036b88	stp	xzr, xzr, [x20]
0000000000036b8c	str	xzr, [x20, #0x10]
0000000000036b90	mov	x8, #-0x1
0000000000036b94	str	x8, [x19, #0x268]
0000000000036b98	str	x8, [x19, #0x270]
0000000000036b9c	strb	wzr, [x19, #0x278]
0000000000036ba0	ldp	x29, x30, [sp, #0x140]
0000000000036ba4	ldp	x20, x19, [sp, #0x130]
0000000000036ba8	ldp	x28, x27, [sp, #0x120]
0000000000036bac	add	sp, sp, #0x150
0000000000036bb0	ret
0000000000036bb4	mov	x19, x0
0000000000036bb8	add	x0, sp, #0x8
0000000000036bbc	bl	0x573580 ; symbol stub for: __ZN10ccMoleculeD1Ev
0000000000036bc0	mov	x0, x19
0000000000036bc4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `KekulizationHandler::GetGroupsFromCirclesAndBonds(std::__1::map<CDObject*, CDObjectSet<CDBond>, std::__1::less<CDObject*>, std::__1::allocator<std::__1::pair<CDObject* const, CDObjectSet<CDBond>>>> const&) const`

- **符号原名**：`__ZNK19KekulizationHandler28GetGroupsFromCirclesAndBondsERKNSt3__13mapIP8CDObject11CDObjectSetI6CDBondENS0_4lessIS3_EENS0_9allocatorINS0_4pairIKS3_S6_EEEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：75 行

```asm
00000000000370d8	sub	sp, sp, #0x50
00000000000370dc	stp	x24, x23, [sp, #0x10]
00000000000370e0	stp	x22, x21, [sp, #0x20]
00000000000370e4	stp	x20, x19, [sp, #0x30]
00000000000370e8	stp	x29, x30, [sp, #0x40]
00000000000370ec	add	x29, sp, #0x40
00000000000370f0	mov	x20, x1
00000000000370f4	mov	x19, x8
00000000000370f8	str	xzr, [x8, #0x10]
00000000000370fc	str	xzr, [x8, #0x8]!
0000000000037100	str	x8, [x19]
0000000000037104	ldr	x21, [x20], #0x8
0000000000037108	cmp	x21, x20
000000000003710c	b.eq	0x371d0
0000000000037110	ldr	x8, [x21, #0x20]
0000000000037114	ldr	x8, [x8, #0x30]
0000000000037118	cbz	x8, 0x37130
000000000003711c	str	x8, [sp, #0x8]
0000000000037120	add	x1, sp, #0x8
0000000000037124	add	x2, sp, #0x8
0000000000037128	mov	x0, x19
000000000003712c	bl	__ZNSt3__16__treeIP16CDGroupLikeThing16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000037130	ldr	x23, [x21, #0x28]
0000000000037134	add	x22, x21, #0x30
0000000000037138	cmp	x23, x22
000000000003713c	b.eq	0x37198
0000000000037140	ldr	x8, [x23, #0x20]
0000000000037144	ldr	x8, [x8, #0x30]
0000000000037148	cbz	x8, 0x37160
000000000003714c	str	x8, [sp, #0x8]
0000000000037150	add	x1, sp, #0x8
0000000000037154	add	x2, sp, #0x8
0000000000037158	mov	x0, x19
000000000003715c	bl	__ZNSt3__16__treeIP16CDGroupLikeThing16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000037160	ldr	x9, [x23, #0x8]
0000000000037164	cbz	x9, 0x37178
0000000000037168	mov	x8, x9
000000000003716c	ldr	x9, [x9]
0000000000037170	cbnz	x9, 0x37168
0000000000037174	b	0x3718c
0000000000037178	ldr	x8, [x23, #0x10]
000000000003717c	ldr	x9, [x8]
0000000000037180	cmp	x9, x23
0000000000037184	mov	x23, x8
0000000000037188	b.ne	0x37178
000000000003718c	mov	x23, x8
0000000000037190	cmp	x8, x22
0000000000037194	b.ne	0x37140
0000000000037198	ldr	x9, [x21, #0x8]
000000000003719c	cbz	x9, 0x371b0
00000000000371a0	mov	x8, x9
00000000000371a4	ldr	x9, [x9]
00000000000371a8	cbnz	x9, 0x371a0
00000000000371ac	b	0x371c4
00000000000371b0	ldr	x8, [x21, #0x10]
00000000000371b4	ldr	x9, [x8]
00000000000371b8	cmp	x9, x21
00000000000371bc	mov	x21, x8
00000000000371c0	b.ne	0x371b0
00000000000371c4	mov	x21, x8
00000000000371c8	cmp	x8, x20
00000000000371cc	b.ne	0x37110
00000000000371d0	ldp	x29, x30, [sp, #0x40]
00000000000371d4	ldp	x20, x19, [sp, #0x30]
00000000000371d8	ldp	x22, x21, [sp, #0x20]
00000000000371dc	ldp	x24, x23, [sp, #0x10]
00000000000371e0	add	sp, sp, #0x50
00000000000371e4	ret
00000000000371e8	b	0x371ec
00000000000371ec	mov	x20, x0
00000000000371f0	ldr	x1, [x19, #0x8]
00000000000371f4	mov	x0, x19
00000000000371f8	bl	__ZNSt3__16__treeIP16CDGroupLikeThing16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000371fc	mov	x0, x20
0000000000037200	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `KekulizationHandler::ProcessSelection(CdSelection const&)`

- **符号原名**：`__ZN19KekulizationHandler16ProcessSelectionERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：74 行

```asm
00000000000383c4	sub	sp, sp, #0x60
00000000000383c8	stp	x24, x23, [sp, #0x20]
00000000000383cc	stp	x22, x21, [sp, #0x30]
00000000000383d0	stp	x20, x19, [sp, #0x40]
00000000000383d4	stp	x29, x30, [sp, #0x50]
00000000000383d8	add	x29, sp, #0x50
00000000000383dc	mov	x19, x1
00000000000383e0	mov	x20, x0
00000000000383e4	ldrb	w8, [x0, #0x1]
00000000000383e8	cbnz	w8, 0x383f4
00000000000383ec	ldrb	w8, [x20]
00000000000383f0	cbz	w8, 0x384bc
00000000000383f4	adrp	x21, 1748 ; 0x70c000
00000000000383f8	add	x21, x21, #0x768
00000000000383fc	ldrh	w8, [x21]
0000000000038400	add	w8, w8, #0x1
0000000000038404	strh	w8, [x21]
0000000000038408	mov	x0, x20
000000000003840c	mov	x1, x19
0000000000038410	bl	__ZN19KekulizationHandler5SetupERK11CdSelection
0000000000038414	mov	x0, x20
0000000000038418	bl	__ZN19KekulizationHandler8KekulizeEv
000000000003841c	mov	x0, x20
0000000000038420	bl	__ZN19KekulizationHandler10DekekulizeEv
0000000000038424	ldrb	w8, [x20, #0x2]
0000000000038428	cbz	w8, 0x384b0
000000000003842c	ldrb	w8, [x20, #0x4]
0000000000038430	cbnz	w8, 0x3844c
0000000000038434	mov	x0, x20
0000000000038438	bl	__ZNK19KekulizationHandler11GetDocumentEv
000000000003843c	ldr	x8, [x0]
0000000000038440	ldr	x8, [x8, #0xa8]
0000000000038444	mov	w1, #0x122
0000000000038448	blr	x8
000000000003844c	ldr	x8, [x19]
0000000000038450	ldr	x8, [x8, #0xe0]
0000000000038454	mov	x0, x19
0000000000038458	blr	x8
000000000003845c	ldr	x8, [x19, #0x18]
0000000000038460	ldp	x22, x23, [x8]
0000000000038464	cmp	x22, x23
0000000000038468	b.eq	0x38490
000000000003846c	ldr	x20, [x22]
0000000000038470	add	x0, x20, #0x2b8
0000000000038474	mov	x8, sp
0000000000038478	bl	__ZNK11CdSelection23GetObjectsLogicalBoundsEv
000000000003847c	mov	x1, sp
0000000000038480	mov	x0, x20
0000000000038484	bl	__ZN4Page12ModifiedRectERKN2cs12RectTemplateIdEE
0000000000038488	add	x22, x22, #0x8
000000000003848c	b	0x38464
0000000000038490	ldr	x8, [x19]
0000000000038494	ldr	x8, [x8, #0x40]
0000000000038498	mov	x0, x19
000000000003849c	blr	x8
00000000000384a0	ldr	x8, [x19]
00000000000384a4	ldr	x8, [x8, #0x18]
00000000000384a8	mov	x0, x19
00000000000384ac	blr	x8
00000000000384b0	ldrh	w8, [x21]
00000000000384b4	sub	w8, w8, #0x1
00000000000384b8	strh	w8, [x21]
00000000000384bc	ldp	x29, x30, [sp, #0x50]
00000000000384c0	ldp	x20, x19, [sp, #0x40]
00000000000384c4	ldp	x22, x21, [sp, #0x30]
00000000000384c8	ldp	x24, x23, [sp, #0x20]
00000000000384cc	add	sp, sp, #0x60
00000000000384d0	ret
00000000000384d4	b	0x384dc
00000000000384d8	b	0x384dc
00000000000384dc	ldrh	w8, [x21]
00000000000384e0	sub	w8, w8, #0x1
00000000000384e4	strh	w8, [x21]
00000000000384e8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `KekulizationHandler::Dekekulize()`

- **符号原名**：`__ZN19KekulizationHandler10DekekulizeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：66 行

```asm
0000000000038180	stp	x22, x21, [sp, #-0x30]!
0000000000038184	stp	x20, x19, [sp, #0x10]
0000000000038188	stp	x29, x30, [sp, #0x20]
000000000003818c	add	x29, sp, #0x20
0000000000038190	ldrb	w8, [x0]
0000000000038194	cbz	w8, 0x38278
0000000000038198	mov	x19, x0
000000000003819c	add	x0, x0, #0x100
00000000000381a0	mov	w1, #0xc
00000000000381a4	bl	0x573238 ; symbol stub for: __Z12ccDekekulizeR10ccMoleculej
00000000000381a8	cbz	w0, 0x38278
00000000000381ac	ldp	x8, x9, [x19, #0x1f8]
00000000000381b0	sub	x9, x9, x8
00000000000381b4	lsr	x9, x9, #3
00000000000381b8	cmp	w9, #0x1
00000000000381bc	b.lt	0x38264
00000000000381c0	mov	x20, #0x0
00000000000381c4	add	x21, x19, #0x30
00000000000381c8	ldr	x10, [x21]
00000000000381cc	cbz	x10, 0x3824c
00000000000381d0	mov	x9, x21
00000000000381d4	ldrsw	x11, [x10, #0x20]
00000000000381d8	add	x12, x10, #0x8
00000000000381dc	cmp	x20, x11
00000000000381e0	csel	x11, x12, x10, gt
00000000000381e4	csel	x9, x9, x10, gt
00000000000381e8	ldr	x10, [x11]
00000000000381ec	cbnz	x10, 0x381d4
00000000000381f0	cmp	x9, x21
00000000000381f4	b.eq	0x3824c
00000000000381f8	ldrsw	x10, [x9, #0x20]
00000000000381fc	cmp	x20, x10
0000000000038200	b.lt	0x3824c
0000000000038204	ldr	x1, [x9, #0x28]
0000000000038208	ldrb	w9, [x1, #0x108]
000000000003820c	and	w9, w9, #0x44444444
0000000000038210	ldr	w10, [x1, #0x10c]
0000000000038214	cmp	w10, #0x2
0000000000038218	ccmp	w9, #0x0, #0x4, eq
000000000003821c	b.ne	0x3824c
0000000000038220	ldr	x8, [x8, x20, lsl #3]
0000000000038224	ldr	w8, [x8, #0x1c]
0000000000038228	cmp	w8, #0x2
000000000003822c	b.eq	0x38244
0000000000038230	cmp	w8, #0x1
0000000000038234	b.ne	0x3824c
0000000000038238	mov	x0, x19
000000000003823c	bl	__ZN19KekulizationHandler9SetSingleER6CDBond
0000000000038240	b	0x3824c
0000000000038244	mov	x0, x19
0000000000038248	bl	__ZN19KekulizationHandler9SetDoubleER6CDBond
000000000003824c	add	x20, x20, #0x1
0000000000038250	ldp	x8, x9, [x19, #0x1f8]
0000000000038254	sub	x9, x9, x8
0000000000038258	lsr	x9, x9, #3
000000000003825c	cmp	x20, w9, sxtw
0000000000038260	b.lt	0x381c8
0000000000038264	mov	x0, x19
0000000000038268	ldp	x29, x30, [sp, #0x20]
000000000003826c	ldp	x20, x19, [sp, #0x10]
0000000000038270	ldp	x22, x21, [sp], #0x30
0000000000038274	b	__ZN19KekulizationHandler13RemoveCirclesEv
0000000000038278	ldp	x29, x30, [sp, #0x20]
000000000003827c	ldp	x20, x19, [sp, #0x10]
0000000000038280	ldp	x22, x21, [sp], #0x30
0000000000038284	ret
```

### `KekulizationHandler::~KekulizationHandler()`

- **符号原名**：`__ZN19KekulizationHandlerD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：50 行

```asm
0000000000197f1c	sub	sp, sp, #0x30
0000000000197f20	stp	x20, x19, [sp, #0x10]
0000000000197f24	stp	x29, x30, [sp, #0x20]
0000000000197f28	add	x29, sp, #0x20
0000000000197f2c	mov	x19, x0
0000000000197f30	ldr	x0, [x0, #0x250]
0000000000197f34	cbz	x0, 0x197f40
0000000000197f38	str	x0, [x19, #0x258]
0000000000197f3c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000197f40	add	x0, x19, #0x100
0000000000197f44	bl	0x573580 ; symbol stub for: __ZN10ccMoleculeD1Ev
0000000000197f48	add	x20, x19, #0xd0
0000000000197f4c	add	x0, x19, #0xe8
0000000000197f50	ldr	x1, [x19, #0xf0]
0000000000197f54	bl	__ZNSt3__16__treeINS_12__value_typeIiPK6CDBondEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
0000000000197f58	ldr	x1, [x19, #0xd8]
0000000000197f5c	mov	x0, x20
0000000000197f60	bl	__ZNSt3__16__treeINS_12__value_typeIPK6CDBondiEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
0000000000197f64	add	x20, x19, #0xa0
0000000000197f68	add	x0, x19, #0xb8
0000000000197f6c	ldr	x1, [x19, #0xc0]
0000000000197f70	bl	__ZNSt3__16__treeINS_12__value_typeIiPK6CDAtomEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
0000000000197f74	ldr	x1, [x19, #0xa8]
0000000000197f78	mov	x0, x20
0000000000197f7c	bl	__ZNSt3__16__treeINS_12__value_typeIPK6CDAtomiEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
0000000000197f80	ldr	x0, [x19, #0x88]
0000000000197f84	cbz	x0, 0x197f90
0000000000197f88	str	x0, [x19, #0x90]
0000000000197f8c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000197f90	add	x8, x19, #0x70
0000000000197f94	str	x8, [sp, #0x8]
0000000000197f98	add	x0, sp, #0x8
0000000000197f9c	bl	__ZNSt3__16vectorI12AtomTabEntryNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000197fa0	add	x0, x19, #0x58
0000000000197fa4	ldr	x1, [x19, #0x60]
0000000000197fa8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000197fac	add	x0, x19, #0x40
0000000000197fb0	ldr	x1, [x19, #0x48]
0000000000197fb4	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000197fb8	add	x0, x19, #0x28
0000000000197fbc	ldr	x1, [x19, #0x30]
0000000000197fc0	bl	__ZNSt3__16__treeINS_12__value_typeIiP6CDBondEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000197fc4	add	x0, x19, #0x10
0000000000197fc8	ldr	x1, [x19, #0x18]
0000000000197fcc	bl	__ZNSt3__16__treeINS_12__value_typeIP8CDObject11CDObjectSetI6CDBondEEENS_19__map_value_compareIS3_S7_NS_4lessIS3_EELb1EEENS_9allocatorIS7_EEE7destroyEPNS_11__tree_nodeIS7_PvEE
0000000000197fd0	mov	x0, x19
0000000000197fd4	ldp	x29, x30, [sp, #0x20]
0000000000197fd8	ldp	x20, x19, [sp, #0x10]
0000000000197fdc	add	sp, sp, #0x30
0000000000197fe0	ret
```

### `KekulizationHandler::InvalidateBond(CDBond&)`

- **符号原名**：`__ZN19KekulizationHandler14InvalidateBondER6CDBond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：42 行

```asm
0000000000038084	stp	x20, x19, [sp, #-0x20]!
0000000000038088	stp	x29, x30, [sp, #0x10]
000000000003808c	add	x29, sp, #0x10
0000000000038090	mov	x19, x1
0000000000038094	ldr	x0, [x1, #0xf0]
0000000000038098	ldr	x8, [x0]
000000000003809c	ldr	x8, [x8, #0xb0]
00000000000380a0	blr	x8
00000000000380a4	ldr	x0, [x19, #0xf0]
00000000000380a8	ldr	x8, [x0]
00000000000380ac	ldr	x8, [x8, #0x1c0]
00000000000380b0	blr	x8
00000000000380b4	ldr	x0, [x19, #0xf0]
00000000000380b8	ldr	x8, [x0]
00000000000380bc	ldr	x8, [x8, #0x348]
00000000000380c0	blr	x8
00000000000380c4	ldr	x0, [x19, #0xf8]
00000000000380c8	ldr	x8, [x0]
00000000000380cc	ldr	x8, [x8, #0xb0]
00000000000380d0	blr	x8
00000000000380d4	ldr	x0, [x19, #0xf8]
00000000000380d8	ldr	x8, [x0]
00000000000380dc	ldr	x8, [x8, #0x1c0]
00000000000380e0	blr	x8
00000000000380e4	ldr	x0, [x19, #0xf8]
00000000000380e8	ldr	x8, [x0]
00000000000380ec	ldr	x8, [x8, #0x348]
00000000000380f0	blr	x8
00000000000380f4	ldr	x8, [x19]
00000000000380f8	ldr	x8, [x8, #0x348]
00000000000380fc	mov	x0, x19
0000000000038100	blr	x8
0000000000038104	ldr	x8, [x19]
0000000000038108	ldr	x8, [x8, #0xb0]
000000000003810c	mov	x0, x19
0000000000038110	blr	x8
0000000000038114	ldr	x8, [x19]
0000000000038118	ldr	x1, [x8, #0x1c0]
000000000003811c	mov	x0, x19
0000000000038120	ldp	x29, x30, [sp, #0x10]
0000000000038124	ldp	x20, x19, [sp], #0x20
0000000000038128	br	x1
```

### `KekulizationHandler::GetAllObjectsInGroups(CDObjectSet<CDGroupLikeThing> const&) const`

- **符号原名**：`__ZNK19KekulizationHandler21GetAllObjectsInGroupsERK11CDObjectSetI16CDGroupLikeThingE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：39 行

```asm
0000000000037204	stp	x22, x21, [sp, #-0x30]!
0000000000037208	stp	x20, x19, [sp, #0x10]
000000000003720c	stp	x29, x30, [sp, #0x20]
0000000000037210	add	x29, sp, #0x20
0000000000037214	mov	x20, x1
0000000000037218	mov	x19, x8
000000000003721c	str	xzr, [x8, #0x10]
0000000000037220	str	xzr, [x8, #0x8]!
0000000000037224	str	x8, [x19]
0000000000037228	ldr	x21, [x20], #0x8
000000000003722c	cmp	x21, x20
0000000000037230	b.eq	0x37278
0000000000037234	ldr	x0, [x21, #0x20]
0000000000037238	mov	x1, x19
000000000003723c	bl	__ZNK16CDGroupLikeThing22GetAllContainedObjectsEP11CDObjectSetI8CDObjectE
0000000000037240	ldr	x9, [x21, #0x8]
0000000000037244	cbz	x9, 0x37258
0000000000037248	mov	x8, x9
000000000003724c	ldr	x9, [x9]
0000000000037250	cbnz	x9, 0x37248
0000000000037254	b	0x3726c
0000000000037258	ldr	x8, [x21, #0x10]
000000000003725c	ldr	x9, [x8]
0000000000037260	cmp	x9, x21
0000000000037264	mov	x21, x8
0000000000037268	b.ne	0x37258
000000000003726c	mov	x21, x8
0000000000037270	cmp	x8, x20
0000000000037274	b.ne	0x37234
0000000000037278	ldp	x29, x30, [sp, #0x20]
000000000003727c	ldp	x20, x19, [sp, #0x10]
0000000000037280	ldp	x22, x21, [sp], #0x30
0000000000037284	ret
0000000000037288	mov	x20, x0
000000000003728c	ldr	x1, [x19, #0x8]
0000000000037290	mov	x0, x19
0000000000037294	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000037298	mov	x0, x20
000000000003729c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `KekulizationHandler::GetDocument() const`

- **符号原名**：`__ZNK19KekulizationHandler11GetDocumentEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
0000000000036a30	stp	x20, x19, [sp, #-0x20]!
0000000000036a34	stp	x29, x30, [sp, #0x10]
0000000000036a38	add	x29, sp, #0x10
0000000000036a3c	ldr	x0, [x0, #0x8]
0000000000036a40	cbz	x0, 0x36a50
0000000000036a44	ldp	x29, x30, [sp, #0x10]
0000000000036a48	ldp	x20, x19, [sp], #0x20
0000000000036a4c	ret
0000000000036a50	mov	w0, #0x10
0000000000036a54	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000036a58	mov	x19, x0
0000000000036a5c	adrp	x1, 1503 ; 0x615000
0000000000036a60	add	x1, x1, #0xa35 ; literal pool for: "invalid selection"
0000000000036a64	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000036a68	adrp	x1, 1604 ; 0x67a000
0000000000036a6c	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
0000000000036a70	adrp	x2, 1604 ; 0x67a000
0000000000036a74	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000036a78	mov	x0, x19
0000000000036a7c	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000036a80	mov	x20, x0
0000000000036a84	mov	x0, x19
0000000000036a88	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000036a8c	mov	x0, x20
0000000000036a90	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `KekulizationHandler::Setup(CdSelection const&)`

- **符号原名**：`__ZN19KekulizationHandler5SetupERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
0000000000036bc8	stp	x20, x19, [sp, #-0x20]!
0000000000036bcc	stp	x29, x30, [sp, #0x10]
0000000000036bd0	add	x29, sp, #0x10
0000000000036bd4	mov	x19, x1
0000000000036bd8	mov	x20, x0
0000000000036bdc	ldr	x8, [x1]
0000000000036be0	ldr	x8, [x8, #0x98]
0000000000036be4	mov	x0, x1
0000000000036be8	blr	x8
0000000000036bec	ldr	x8, [x0, #0x8]
0000000000036bf0	str	x8, [x20, #0x8]
0000000000036bf4	mov	x0, x19
0000000000036bf8	bl	__ZNK11CdSelection11GetAnalyzerEv
0000000000036bfc	mov	x0, x20
0000000000036c00	bl	__ZN19KekulizationHandler5ResetEv
0000000000036c04	mov	x0, x20
0000000000036c08	mov	x1, x19
0000000000036c0c	bl	__ZN19KekulizationHandler31CreateIntermediateAtomBondTableERK11CdSelection
0000000000036c10	mov	x0, x20
0000000000036c14	mov	x1, x19
0000000000036c18	bl	__ZN19KekulizationHandler21CollectKekulizedBondsERK11CdSelection
0000000000036c1c	mov	x0, x20
0000000000036c20	ldp	x29, x30, [sp, #0x10]
0000000000036c24	ldp	x20, x19, [sp], #0x20
0000000000036c28	b	__ZN19KekulizationHandler11CreateCCMolEv
```

### `KekulizationHandler::CreateCCMol()`

- **符号原名**：`__ZN19KekulizationHandler11CreateCCMolEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
0000000000037084	sub	sp, sp, #0x40
0000000000037088	stp	x29, x30, [sp, #0x30]
000000000003708c	add	x29, sp, #0x30
0000000000037090	add	x9, x0, #0x70
0000000000037094	add	x1, x0, #0x100
0000000000037098	add	x2, x0, #0x218
000000000003709c	mov	x8, sp
00000000000370a0	mov	x0, x9
00000000000370a4	mov	w3, #0x0
00000000000370a8	bl	__Z9Abt2ccMolRK13AtomBondTableR10ccMoleculeP9SdgStylesb
00000000000370ac	ldr	x0, [sp, #0x18]
00000000000370b0	cbz	x0, 0x370bc
00000000000370b4	str	x0, [sp, #0x20]
00000000000370b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000370bc	ldr	x0, [sp]
00000000000370c0	cbz	x0, 0x370cc
00000000000370c4	str	x0, [sp, #0x8]
00000000000370c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000370cc	ldp	x29, x30, [sp, #0x30]
00000000000370d0	add	sp, sp, #0x40
00000000000370d4	ret
```

### `KekulizationHandler::SetDouble(CDBond&)`

- **符号原名**：`__ZN19KekulizationHandler9SetDoubleER6CDBond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
000000000003812c	stp	x22, x21, [sp, #-0x30]!
0000000000038130	stp	x20, x19, [sp, #0x10]
0000000000038134	stp	x29, x30, [sp, #0x20]
0000000000038138	add	x29, sp, #0x20
000000000003813c	mov	x20, x1
0000000000038140	mov	x19, x0
0000000000038144	mov	w21, #0x1
0000000000038148	mov	x0, x1
000000000003814c	mov	w1, #0x1
0000000000038150	mov	w2, #0x2
0000000000038154	mov	w3, #0x0
0000000000038158	bl	__ZN6CDBond15SetTypeAndOrderEajb
000000000003815c	mov	x1, x20
0000000000038160	bl	__ZN19KekulizationHandler14InvalidateBondER6CDBond
0000000000038164	ldrb	w8, [x19, #0x2]
0000000000038168	cbnz	w8, 0x38170
000000000003816c	strb	w21, [x19, #0x2]
0000000000038170	ldp	x29, x30, [sp, #0x20]
0000000000038174	ldp	x20, x19, [sp, #0x10]
0000000000038178	ldp	x22, x21, [sp], #0x30
000000000003817c	ret
```

### `KekulizationHandler::SetSingle(CDBond&)`

- **符号原名**：`__ZN19KekulizationHandler9SetSingleER6CDBond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
0000000000038028	stp	x20, x19, [sp, #-0x20]!
000000000003802c	stp	x29, x30, [sp, #0x10]
0000000000038030	add	x29, sp, #0x10
0000000000038034	mov	x19, x1
0000000000038038	ldrb	w8, [x0, #0x2]
000000000003803c	cbnz	w8, 0x38048
0000000000038040	mov	w8, #0x1
0000000000038044	strb	w8, [x0, #0x2]
0000000000038048	mov	x0, x19
000000000003804c	mov	w1, #0x1
0000000000038050	mov	w2, #0x1
0000000000038054	mov	w3, #0x0
0000000000038058	bl	__ZN6CDBond15SetTypeAndOrderEajb
000000000003805c	mov	x1, x19
0000000000038060	ldp	x29, x30, [sp, #0x10]
0000000000038064	ldp	x20, x19, [sp], #0x20
0000000000038068	b	__ZN19KekulizationHandler14InvalidateBondER6CDBond
```

### `KekulizationHandler::ShouldBondBeSkipped(CDBond const&) const`

- **符号原名**：`__ZNK19KekulizationHandler19ShouldBondBeSkippedERK6CDBond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
0000000000037d84	ldrb	w8, [x1, #0x108]
0000000000037d88	mov	w9, #0x44
0000000000037d8c	tst	w8, w9
0000000000037d90	ldr	w8, [x1, #0x10c]
0000000000037d94	ccmp	w8, #0x2, #0x0, ne
0000000000037d98	cset	w0, eq
0000000000037d9c	ret
```

### `KekulizationHandler::SetModified()`

- **符号原名**：`__ZN19KekulizationHandler11SetModifiedEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
000000000003806c	ldrb	w8, [x0, #0x2]
0000000000038070	cbz	w8, 0x38078
0000000000038074	ret
0000000000038078	mov	w8, #0x1
000000000003807c	strb	w8, [x0, #0x2]
0000000000038080	ret
```

### `KekulizationHandler::ToggleKekulization(CdSelection const&)`

- **符号原名**：`__ZN19KekulizationHandler18ToggleKekulizationERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000000384ec	mov	w8, #0x101
00000000000384f0	strh	w8, [x0]
00000000000384f4	mov	w8, #0x1
00000000000384f8	strb	w8, [x0, #0x3]
00000000000384fc	b	__ZN19KekulizationHandler16ProcessSelectionERK11CdSelection
```

