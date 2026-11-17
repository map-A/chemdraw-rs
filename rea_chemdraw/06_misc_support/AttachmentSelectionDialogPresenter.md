# 类反汇编规范：`AttachmentSelectionDialogPresenter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `AttachmentSelectionDialogPresenter::GetTitleMessage() const` | 4 | Trivial/Inline |
| `AttachmentSelectionDialogPresenter::SelectOrAddAttachmentPoint(CDAtom&)` | 98 | Complex |
| `AttachmentSelectionDialogPresenter::PrepareToShowDialog(CDBond&, AtomAttachmentStatus&)` | 129 | Complex |
| `AttachmentSelectionDialogPresenter::AdjustBondConnectivity(CDBond&, AtomAttachmentStatus&)` | 114 | Complex |
| `AttachmentSelectionDialogPresenter::UndoAtomConnection(AtomAttachmentStatus&)` | 103 | Complex |
| `AttachmentSelectionDialogPresenter::~AttachmentSelectionDialogPresenter()` | 21 | Medium |
| `AttachmentSelectionDialogPresenter::~AttachmentSelectionDialogPresenter()` | 22 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `AttachmentSelectionDialogPresenter::PrepareToShowDialog(CDBond&, AtomAttachmentStatus&)`

- **符号原名**：`__ZN34AttachmentSelectionDialogPresenter19PrepareToShowDialogER6CDBondR20AtomAttachmentStatus`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：129 行

```asm
000000000019437c	sub	sp, sp, #0x70
0000000000194380	stp	x24, x23, [sp, #0x30]
0000000000194384	stp	x22, x21, [sp, #0x40]
0000000000194388	stp	x20, x19, [sp, #0x50]
000000000019438c	stp	x29, x30, [sp, #0x60]
0000000000194390	add	x29, sp, #0x60
0000000000194394	mov	x20, x0
0000000000194398	ldr	x0, [x0, #0x20]
000000000019439c	cbz	x0, 0x194494
00000000001943a0	mov	x19, x2
00000000001943a4	mov	x21, x1
00000000001943a8	add	x8, sp, #0x18
00000000001943ac	bl	__ZNK6CDAtom32GetBondsConnectedToCappingGroupsEv
00000000001943b0	ldp	x0, x8, [sp, #0x18]
00000000001943b4	sub	x9, x8, x0
00000000001943b8	cmp	x9, #0x8
00000000001943bc	b.eq	0x1943dc
00000000001943c0	ldr	x0, [x20, #0x20]
00000000001943c4	bl	__ZNK6CDAtom13IsBlobMonomerEv
00000000001943c8	tbz	w0, #0x0, 0x19447c
00000000001943cc	ldp	x0, x8, [sp, #0x18]
00000000001943d0	mov	x9, x0
00000000001943d4	cmp	x0, x8
00000000001943d8	b.eq	0x194480
00000000001943dc	cmp	x8, x0
00000000001943e0	b.eq	0x1944f8
00000000001943e4	ldr	x22, [x0]
00000000001943e8	cbz	x22, 0x19441c
00000000001943ec	ldr	x23, [x20, #0x20]
00000000001943f0	mov	x0, x22
00000000001943f4	mov	x1, x23
00000000001943f8	bl	__ZNK6CDBond24GetAttachmentPointNumberERK6CDAtom
00000000001943fc	mov	x2, x0
0000000000194400	mov	x0, x21
0000000000194404	mov	x1, x23
0000000000194408	bl	__ZN6CDBond24SetAttachmentPointNumberERK6CDAtomi
000000000019440c	ldr	x1, [x20, #0x20]
0000000000194410	mov	x0, x21
0000000000194414	mov	x2, x22
0000000000194418	bl	__ZN6CDBond20FixConnectionsToAtomEP6CDAtomPS_
000000000019441c	ldr	x8, [x20, #0x20]
0000000000194420	ldp	x9, x10, [x22, #0xf0]
0000000000194424	cmp	x10, x8
0000000000194428	csel	x11, x9, xzr, eq
000000000019442c	cmp	x9, x8
0000000000194430	csel	x0, x10, x11, eq
0000000000194434	ldr	x8, [x0]
0000000000194438	ldr	x8, [x8, #0x270]
000000000019443c	blr	x8
0000000000194440	ldr	x1, [x20, #0x20]
0000000000194444	mov	x0, x19
0000000000194448	bl	__ZN20AtomAttachmentStatus25SetAttachmentProcessedForER6CDAtom
000000000019444c	mov	w19, #0x0
0000000000194450	ldr	x0, [sp, #0x18]
0000000000194454	cbz	x0, 0x194460
0000000000194458	str	x0, [sp, #0x20]
000000000019445c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000194460	mov	x0, x19
0000000000194464	ldp	x29, x30, [sp, #0x60]
0000000000194468	ldp	x20, x19, [sp, #0x50]
000000000019446c	ldp	x22, x21, [sp, #0x40]
0000000000194470	ldp	x24, x23, [sp, #0x30]
0000000000194474	add	sp, sp, #0x70
0000000000194478	ret
000000000019447c	ldp	x0, x9, [sp, #0x18]
0000000000194480	sub	x8, x9, x0
0000000000194484	cmp	x8, #0x8
0000000000194488	cset	w19, hi
000000000019448c	cbnz	x0, 0x194458
0000000000194490	b	0x194460
0000000000194494	mov	w0, #0x20
0000000000194498	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000019449c	mov	x19, x0
00000000001944a0	adrp	x1, 1160 ; 0x61c000
00000000001944a4	add	x1, x1, #0xf9 ; literal pool for: "rootAtom"
00000000001944a8	add	x0, sp, #0x18
00000000001944ac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001944b0	adrp	x1, 1160 ; 0x61c000
00000000001944b4	add	x1, x1, #0x102 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/AttachmentSelectionDialogPresenter.cpp"
00000000001944b8	mov	x0, sp
00000000001944bc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001944c0	mov	w21, #0x1
00000000001944c4	add	x1, sp, #0x18
00000000001944c8	mov	x2, sp
00000000001944cc	mov	x0, x19
00000000001944d0	mov	w3, #0x4a
00000000001944d4	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000001944d8	mov	w21, #0x0
00000000001944dc	adrp	x1, 1254 ; 0x67a000
00000000001944e0	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000001944e4	adrp	x2, 1253 ; 0x679000
00000000001944e8	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000001944ec	mov	x0, x19
00000000001944f0	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000001944f4	b	0x194500
00000000001944f8	add	x0, sp, #0x18
00000000001944fc	bl	__ZNKSt3__16vectorIP6CDBondNS_9allocatorIS2_EEE20__throw_out_of_rangeB8ue170006Ev
0000000000194500	brk	#0x1
0000000000194504	mov	x20, x0
0000000000194508	ldrsb	w8, [sp, #0x17]
000000000019450c	tbz	w8, #0x1f, 0x194518
0000000000194510	ldr	x0, [sp]
0000000000194514	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000194518	ldrsb	w8, [sp, #0x2f]
000000000019451c	tbz	w8, #0x1f, 0x194530
0000000000194520	ldr	x0, [sp, #0x18]
0000000000194524	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000194528	tbnz	w21, #0x0, 0x194558
000000000019452c	b	0x194578
0000000000194530	cbnz	w21, 0x194558
0000000000194534	b	0x194578
0000000000194538	mov	x20, x0
000000000019453c	ldrsb	w8, [sp, #0x2f]
0000000000194540	tbz	w8, #0x1f, 0x194558
0000000000194544	ldr	x0, [sp, #0x18]
0000000000194548	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019454c	b	0x194558
0000000000194550	b	0x194564
0000000000194554	mov	x20, x0
0000000000194558	mov	x0, x19
000000000019455c	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000194560	b	0x194578
0000000000194564	mov	x20, x0
0000000000194568	ldr	x0, [sp, #0x18]
000000000019456c	cbz	x0, 0x194578
0000000000194570	str	x0, [sp, #0x20]
0000000000194574	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000194578	mov	x0, x20
000000000019457c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `AttachmentSelectionDialogPresenter::AdjustBondConnectivity(CDBond&, AtomAttachmentStatus&)`

- **符号原名**：`__ZN34AttachmentSelectionDialogPresenter22AdjustBondConnectivityER6CDBondR20AtomAttachmentStatus`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：114 行

```asm
0000000000194580	sub	sp, sp, #0x70
0000000000194584	stp	x24, x23, [sp, #0x30]
0000000000194588	stp	x22, x21, [sp, #0x40]
000000000019458c	stp	x20, x19, [sp, #0x50]
0000000000194590	stp	x29, x30, [sp, #0x60]
0000000000194594	add	x29, sp, #0x60
0000000000194598	mov	x20, x0
000000000019459c	ldr	x0, [x0, #0x20]
00000000001945a0	cbz	x0, 0x194668
00000000001945a4	mov	x19, x2
00000000001945a8	mov	x21, x1
00000000001945ac	add	x8, sp, #0x18
00000000001945b0	bl	__ZNK6CDAtom32GetBondsConnectedToCappingGroupsEv
00000000001945b4	ldp	x0, x8, [sp, #0x18]
00000000001945b8	sub	x8, x8, x0
00000000001945bc	cmp	x8, #0x10
00000000001945c0	b.lo	0x194644
00000000001945c4	ldr	x1, [x20, #0x70]
00000000001945c8	cbz	x1, 0x194634
00000000001945cc	ldr	x0, [x20, #0x20]
00000000001945d0	mov	w2, #-0x1
00000000001945d4	mov	w3, #-0x1
00000000001945d8	bl	__Z11BondBetweenPK6CDAtomS1_aa
00000000001945dc	mov	x22, x0
00000000001945e0	cbz	x0, 0x194614
00000000001945e4	ldr	x23, [x20, #0x20]
00000000001945e8	mov	x0, x22
00000000001945ec	mov	x1, x23
00000000001945f0	bl	__ZNK6CDBond24GetAttachmentPointNumberERK6CDAtom
00000000001945f4	mov	x2, x0
00000000001945f8	mov	x0, x21
00000000001945fc	mov	x1, x23
0000000000194600	bl	__ZN6CDBond24SetAttachmentPointNumberERK6CDAtomi
0000000000194604	ldr	x1, [x20, #0x20]
0000000000194608	mov	x0, x21
000000000019460c	mov	x2, x22
0000000000194610	bl	__ZN6CDBond20FixConnectionsToAtomEP6CDAtomPS_
0000000000194614	ldr	x0, [x20, #0x70]
0000000000194618	ldr	x8, [x0]
000000000019461c	ldr	x8, [x8, #0x270]
0000000000194620	blr	x8
0000000000194624	ldr	x1, [x20, #0x20]
0000000000194628	mov	x0, x19
000000000019462c	bl	__ZN20AtomAttachmentStatus24SetAttachmentSelectedForER6CDAtom
0000000000194630	b	0x194640
0000000000194634	mov	x0, x20
0000000000194638	mov	x1, x19
000000000019463c	bl	__ZN34AttachmentSelectionDialogPresenter18UndoAtomConnectionER20AtomAttachmentStatus
0000000000194640	ldr	x0, [sp, #0x18]
0000000000194644	cbz	x0, 0x194650
0000000000194648	str	x0, [sp, #0x20]
000000000019464c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000194650	ldp	x29, x30, [sp, #0x60]
0000000000194654	ldp	x20, x19, [sp, #0x50]
0000000000194658	ldp	x22, x21, [sp, #0x40]
000000000019465c	ldp	x24, x23, [sp, #0x30]
0000000000194660	add	sp, sp, #0x70
0000000000194664	ret
0000000000194668	mov	w0, #0x20
000000000019466c	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000194670	mov	x19, x0
0000000000194674	adrp	x1, 1160 ; 0x61c000
0000000000194678	add	x1, x1, #0xf9 ; literal pool for: "rootAtom"
000000000019467c	add	x0, sp, #0x18
0000000000194680	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000194684	adrp	x1, 1160 ; 0x61c000
0000000000194688	add	x1, x1, #0x102 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/AttachmentSelectionDialogPresenter.cpp"
000000000019468c	mov	x0, sp
0000000000194690	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000194694	mov	w21, #0x1
0000000000194698	add	x1, sp, #0x18
000000000019469c	mov	x2, sp
00000000001946a0	mov	x0, x19
00000000001946a4	mov	w3, #0x6d
00000000001946a8	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000001946ac	mov	w21, #0x0
00000000001946b0	adrp	x1, 1254 ; 0x67a000
00000000001946b4	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000001946b8	adrp	x2, 1253 ; 0x679000
00000000001946bc	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000001946c0	mov	x0, x19
00000000001946c4	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000001946c8	brk	#0x1
00000000001946cc	b	0x19472c
00000000001946d0	mov	x20, x0
00000000001946d4	ldrsb	w8, [sp, #0x17]
00000000001946d8	tbz	w8, #0x1f, 0x1946e4
00000000001946dc	ldr	x0, [sp]
00000000001946e0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001946e4	ldrsb	w8, [sp, #0x2f]
00000000001946e8	tbz	w8, #0x1f, 0x1946fc
00000000001946ec	ldr	x0, [sp, #0x18]
00000000001946f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001946f4	tbnz	w21, #0x0, 0x194720
00000000001946f8	b	0x194740
00000000001946fc	cbnz	w21, 0x194720
0000000000194700	b	0x194740
0000000000194704	mov	x20, x0
0000000000194708	ldrsb	w8, [sp, #0x2f]
000000000019470c	tbz	w8, #0x1f, 0x194720
0000000000194710	ldr	x0, [sp, #0x18]
0000000000194714	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000194718	b	0x194720
000000000019471c	mov	x20, x0
0000000000194720	mov	x0, x19
0000000000194724	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000194728	b	0x194740
000000000019472c	mov	x20, x0
0000000000194730	ldr	x0, [sp, #0x18]
0000000000194734	cbz	x0, 0x194740
0000000000194738	str	x0, [sp, #0x20]
000000000019473c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000194740	mov	x0, x20
0000000000194744	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `AttachmentSelectionDialogPresenter::UndoAtomConnection(AtomAttachmentStatus&)`

- **符号原名**：`__ZN34AttachmentSelectionDialogPresenter18UndoAtomConnectionER20AtomAttachmentStatus`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：103 行

```asm
0000000000194828	sub	sp, sp, #0x60
000000000019482c	stp	x22, x21, [sp, #0x30]
0000000000194830	stp	x20, x19, [sp, #0x40]
0000000000194834	stp	x29, x30, [sp, #0x50]
0000000000194838	add	x29, sp, #0x50
000000000019483c	ldr	x8, [x0, #0x20]
0000000000194840	cbz	x8, 0x194898
0000000000194844	mov	x20, x0
0000000000194848	ldr	x9, [x0, #0x28]
000000000019484c	cbz	x9, 0x1948fc
0000000000194850	mov	x19, x1
0000000000194854	ldr	x8, [x8, #0x70]
0000000000194858	ldr	x0, [x8, #0x8]
000000000019485c	bl	__ZN12DocumentBase11PerformUndoEv
0000000000194860	ldr	x8, [x20, #0x20]
0000000000194864	ldr	x8, [x8, #0x70]
0000000000194868	ldr	x0, [x8, #0x8]
000000000019486c	bl	__ZN12DocumentBase12PopRedoStackEv
0000000000194870	ldr	x1, [x20, #0x20]
0000000000194874	mov	x0, x19
0000000000194878	bl	__ZN20AtomAttachmentStatus25SetAttachmentProcessedForER6CDAtom
000000000019487c	ldr	x1, [x20, #0x28]
0000000000194880	mov	x0, x19
0000000000194884	ldp	x29, x30, [sp, #0x50]
0000000000194888	ldp	x20, x19, [sp, #0x40]
000000000019488c	ldp	x22, x21, [sp, #0x30]
0000000000194890	add	sp, sp, #0x60
0000000000194894	b	__ZN20AtomAttachmentStatus25SetAttachmentProcessedForER6CDAtom
0000000000194898	mov	w0, #0x20
000000000019489c	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000001948a0	mov	x19, x0
00000000001948a4	adrp	x1, 1160 ; 0x61c000
00000000001948a8	add	x1, x1, #0xf9 ; literal pool for: "rootAtom"
00000000001948ac	add	x0, sp, #0x18
00000000001948b0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001948b4	adrp	x1, 1160 ; 0x61c000
00000000001948b8	add	x1, x1, #0x102 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/AttachmentSelectionDialogPresenter.cpp"
00000000001948bc	mov	x0, sp
00000000001948c0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001948c4	mov	w21, #0x1
00000000001948c8	add	x1, sp, #0x18
00000000001948cc	mov	x2, sp
00000000001948d0	mov	x0, x19
00000000001948d4	mov	w3, #0x92
00000000001948d8	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000001948dc	mov	w21, #0x0
00000000001948e0	adrp	x1, 1254 ; 0x67a000
00000000001948e4	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000001948e8	adrp	x2, 1253 ; 0x679000
00000000001948ec	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000001948f0	mov	x0, x19
00000000001948f4	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000001948f8	b	0x19495c
00000000001948fc	mov	w0, #0x20
0000000000194900	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000194904	mov	x19, x0
0000000000194908	adrp	x1, 1160 ; 0x61c000
000000000019490c	add	x1, x1, #0x187 ; literal pool for: "targetAtom"
0000000000194910	add	x0, sp, #0x18
0000000000194914	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000194918	adrp	x1, 1160 ; 0x61c000
000000000019491c	add	x1, x1, #0x102 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/AttachmentSelectionDialogPresenter.cpp"
0000000000194920	mov	x0, sp
0000000000194924	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000194928	mov	w21, #0x1
000000000019492c	add	x1, sp, #0x18
0000000000194930	mov	x2, sp
0000000000194934	mov	x0, x19
0000000000194938	mov	w3, #0x93
000000000019493c	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
0000000000194940	mov	w21, #0x0
0000000000194944	adrp	x1, 1254 ; 0x67a000
0000000000194948	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
000000000019494c	adrp	x2, 1253 ; 0x679000
0000000000194950	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
0000000000194954	mov	x0, x19
0000000000194958	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000019495c	brk	#0x1
0000000000194960	b	0x194968
0000000000194964	b	0x194994
0000000000194968	mov	x20, x0
000000000019496c	ldrsb	w8, [sp, #0x17]
0000000000194970	tbz	w8, #0x1f, 0x19497c
0000000000194974	ldr	x0, [sp]
0000000000194978	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019497c	ldrsb	w8, [sp, #0x2f]
0000000000194980	tbz	w8, #0x1f, 0x19498c
0000000000194984	ldr	x0, [sp, #0x18]
0000000000194988	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019498c	tbnz	w21, #0x0, 0x1949b4
0000000000194990	b	0x1949bc
0000000000194994	mov	x20, x0
0000000000194998	ldrsb	w8, [sp, #0x2f]
000000000019499c	tbz	w8, #0x1f, 0x1949b4
00000000001949a0	ldr	x0, [sp, #0x18]
00000000001949a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001949a8	b	0x1949b4
00000000001949ac	b	0x1949b0
00000000001949b0	mov	x20, x0
00000000001949b4	mov	x0, x19
00000000001949b8	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000001949bc	mov	x0, x20
00000000001949c0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `AttachmentSelectionDialogPresenter::SelectOrAddAttachmentPoint(CDAtom&)`

- **符号原名**：`__ZN34AttachmentSelectionDialogPresenter26SelectOrAddAttachmentPointER6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：98 行

```asm
00000000001941f4	sub	sp, sp, #0x60
00000000001941f8	stp	x22, x21, [sp, #0x30]
00000000001941fc	stp	x20, x19, [sp, #0x40]
0000000000194200	stp	x29, x30, [sp, #0x50]
0000000000194204	add	x29, sp, #0x50
0000000000194208	mov	x20, x0
000000000019420c	ldr	x0, [x0, #0x20]
0000000000194210	cbz	x0, 0x1942b8
0000000000194214	mov	x19, x1
0000000000194218	ldr	w8, [x1, #0xf0]
000000000019421c	cmp	w8, #0x10
0000000000194220	b.ne	0x1942a0
0000000000194224	ldr	w8, [x19, #0x138]
0000000000194228	cmp	w8, #0x4
000000000019422c	ccmp	w8, #0x3, #0x4, ls
0000000000194230	b.eq	0x1942a0
0000000000194234	ldrsh	w1, [x19, #0x13c]
0000000000194238	bl	__ZNK6CDAtom47FindConnectedDefaultCappingGroupByAttachmentNumEj
000000000019423c	cbz	x0, 0x1942a4
0000000000194240	str	x0, [x20, #0x70]
0000000000194244	ldr	x21, [x20, #0x68]
0000000000194248	cbz	x21, 0x194270
000000000019424c	adrp	x1, 1018 ; 0x58e000
0000000000194250	add	x1, x1, #0xb20
0000000000194254	add	x0, sp, #0x18
0000000000194258	bl	__ZN7CDColorC1ERK8RGBColor
000000000019425c	ldr	x8, [x21]
0000000000194260	ldr	x8, [x8, #0x318]
0000000000194264	add	x1, sp, #0x18
0000000000194268	mov	x0, x21
000000000019426c	blr	x8
0000000000194270	str	x19, [x20, #0x68]
0000000000194274	adrp	x1, 1018 ; 0x58e000
0000000000194278	add	x1, x1, #0xb26
000000000019427c	add	x0, sp, #0x18
0000000000194280	bl	__ZN7CDColorC1ERK8RGBColor
0000000000194284	ldr	x8, [x19]
0000000000194288	ldr	x8, [x8, #0x318]
000000000019428c	add	x1, sp, #0x18
0000000000194290	mov	x0, x19
0000000000194294	blr	x8
0000000000194298	mov	w0, #0x1
000000000019429c	b	0x1942a4
00000000001942a0	mov	w0, #0x0
00000000001942a4	ldp	x29, x30, [sp, #0x50]
00000000001942a8	ldp	x20, x19, [sp, #0x40]
00000000001942ac	ldp	x22, x21, [sp, #0x30]
00000000001942b0	add	sp, sp, #0x60
00000000001942b4	ret
00000000001942b8	mov	w0, #0x20
00000000001942bc	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000001942c0	mov	x19, x0
00000000001942c4	adrp	x1, 1160 ; 0x61c000
00000000001942c8	add	x1, x1, #0xf9 ; literal pool for: "rootAtom"
00000000001942cc	add	x0, sp, #0x18
00000000001942d0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001942d4	adrp	x1, 1160 ; 0x61c000
00000000001942d8	add	x1, x1, #0x102 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/AttachmentSelectionDialogPresenter.cpp"
00000000001942dc	mov	x0, sp
00000000001942e0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001942e4	mov	w21, #0x1
00000000001942e8	add	x1, sp, #0x18
00000000001942ec	mov	x2, sp
00000000001942f0	mov	x0, x19
00000000001942f4	mov	w3, #0x22
00000000001942f8	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000001942fc	mov	w21, #0x0
0000000000194300	adrp	x1, 1254 ; 0x67a000
0000000000194304	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
0000000000194308	adrp	x2, 1253 ; 0x679000
000000000019430c	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
0000000000194310	mov	x0, x19
0000000000194314	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000194318	brk	#0x1
000000000019431c	mov	x20, x0
0000000000194320	ldrsb	w8, [sp, #0x17]
0000000000194324	tbz	w8, #0x1f, 0x194330
0000000000194328	ldr	x0, [sp]
000000000019432c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000194330	ldrsb	w8, [sp, #0x2f]
0000000000194334	tbz	w8, #0x1f, 0x194348
0000000000194338	ldr	x0, [sp, #0x18]
000000000019433c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000194340	tbnz	w21, #0x0, 0x19436c
0000000000194344	b	0x194374
0000000000194348	cbnz	w21, 0x19436c
000000000019434c	b	0x194374
0000000000194350	mov	x20, x0
0000000000194354	ldrsb	w8, [sp, #0x2f]
0000000000194358	tbz	w8, #0x1f, 0x19436c
000000000019435c	ldr	x0, [sp, #0x18]
0000000000194360	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000194364	b	0x19436c
0000000000194368	mov	x20, x0
000000000019436c	mov	x0, x19
0000000000194370	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000194374	mov	x0, x20
0000000000194378	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `AttachmentSelectionDialogPresenter::~AttachmentSelectionDialogPresenter()`

- **符号原名**：`__ZN34AttachmentSelectionDialogPresenterD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
0000000000194a18	stp	x20, x19, [sp, #-0x20]!
0000000000194a1c	stp	x29, x30, [sp, #0x10]
0000000000194a20	add	x29, sp, #0x10
0000000000194a24	mov	x19, x0
0000000000194a28	add	x0, x0, #0x88
0000000000194a2c	bl	0x573b44 ; symbol stub for: __ZN16FactoryInstancedD2Ev
0000000000194a30	adrp	x8, 1282 ; 0x696000
0000000000194a34	add	x8, x8, #0xf80
0000000000194a38	add	x8, x8, #0x10
0000000000194a3c	str	x8, [x19]
0000000000194a40	add	x0, x19, #0x50
0000000000194a44	ldr	x1, [x19, #0x58]
0000000000194a48	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000194a4c	ldrsb	w8, [x19, #0x47]
0000000000194a50	tbz	w8, #0x1f, 0x194a5c
0000000000194a54	ldr	x0, [x19, #0x30]
0000000000194a58	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000194a5c	mov	x0, x19
0000000000194a60	bl	__ZN9PresenterD2Ev
0000000000194a64	ldp	x29, x30, [sp, #0x10]
0000000000194a68	ldp	x20, x19, [sp], #0x20
0000000000194a6c	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `AttachmentSelectionDialogPresenter::~AttachmentSelectionDialogPresenter()`

- **符号原名**：`__ZN34AttachmentSelectionDialogPresenterD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
00000000001949c4	stp	x20, x19, [sp, #-0x20]!
00000000001949c8	stp	x29, x30, [sp, #0x10]
00000000001949cc	add	x29, sp, #0x10
00000000001949d0	mov	x19, x0
00000000001949d4	add	x0, x0, #0x88
00000000001949d8	bl	0x573b44 ; symbol stub for: __ZN16FactoryInstancedD2Ev
00000000001949dc	adrp	x8, 1282 ; 0x696000
00000000001949e0	add	x8, x8, #0xf80
00000000001949e4	add	x8, x8, #0x10
00000000001949e8	str	x8, [x19]
00000000001949ec	add	x0, x19, #0x50
00000000001949f0	ldr	x1, [x19, #0x58]
00000000001949f4	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000001949f8	ldrsb	w8, [x19, #0x47]
00000000001949fc	tbz	w8, #0x1f, 0x194a08
0000000000194a00	ldr	x0, [x19, #0x30]
0000000000194a04	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000194a08	mov	x0, x19
0000000000194a0c	ldp	x29, x30, [sp, #0x10]
0000000000194a10	ldp	x20, x19, [sp], #0x20
0000000000194a14	b	__ZN9PresenterD2Ev
```

