# 类反汇编规范：`DocumentController`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：20

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `DocumentController::DocumentController()` | 72 | Complex |
| `DocumentController::DocumentController()` | 1 | Trivial/Inline |
| `DocumentController::GetSharedController()` | 36 | Complex |
| `DocumentController::~DocumentController()` | 35 | Complex |
| `DocumentController::AddDocument(DocumentMac*)` | 15 | Medium |
| `DocumentController::NotifyDocumentListChanged()` | 2 | Trivial/Inline |
| `DocumentController::RemoveDocument(DocumentMac*)` | 33 | Complex |
| `DocumentController::UpdateActiveDocumentAndNotify()` | 20 | Medium |
| `DocumentController::GetDocuments() const` | 3 | Trivial/Inline |
| `DocumentController::GetModifiedUserDocuments() const` | 71 | Complex |
| `DocumentController::OnIdle()` | 36 | Complex |
| `DocumentController::ConnectDocumentListChangedSignal(boost::signals2::slot<void (), boost::function<void ()>> const&)` | 3 | Trivial/Inline |
| `DocumentController::ConnectUserOpenedDocumentSignal(boost::signals2::slot<void (DocumentBase&), boost::function<void (DocumentBase&)>> const&)` | 3 | Trivial/Inline |
| `DocumentController::ConnectUserSavedDocumentSignal(boost::signals2::slot<void (DocumentBase&), boost::function<void (DocumentBase&)>> const&)` | 3 | Trivial/Inline |
| `DocumentController::ConnectFrontDocumentForInformationPanelsSwitchedSignal(boost::signals2::slot<void (DocumentMac*, DocumentMac*), boost::function<void (DocumentMac*, DocumentMac*)>> const&)` | 3 | Trivial/Inline |
| `DocumentController::ConnectClosingDocumentSignal(boost::signals2::slot<void (DocumentBase&), boost::function<void (DocumentBase&)>> const&)` | 3 | Trivial/Inline |
| `DocumentController::NotifyUserOpenedDocument(DocumentBase&)` | 10 | Medium |
| `DocumentController::NotifyUserSavedDocument(DocumentBase&)` | 10 | Medium |
| `DocumentController::NotifyFrontDocumentForInformationPanelsSwitched()` | 12 | Medium |
| `DocumentController::NotifyClosingDocument(DocumentBase&)` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `DocumentController::DocumentController()`

- **符号原名**：`__ZN18DocumentControllerC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：72 行

```asm
000000000030f86c	sub	sp, sp, #0x70
000000000030f870	stp	x20, x19, [sp, #0x50]
000000000030f874	stp	x29, x30, [sp, #0x60]
000000000030f878	add	x29, sp, #0x60
000000000030f87c	mov	x19, x0
000000000030f880	str	xzr, [x0, #0x10]
000000000030f884	mov	x8, x0
000000000030f888	str	xzr, [x8, #0x8]!
000000000030f88c	str	x8, [x0], #0x18
000000000030f890	sub	x1, x29, #0x18
000000000030f894	sub	x2, x29, #0x20
000000000030f898	bl	__ZN5boost8signals26signalIFvvENS0_19optional_last_valueIvEEiNSt3__14lessIiEENS_8functionIS2_EENS8_IFvRKNS0_10connectionEEEENS0_5mutexEEC2ERKS4_RKS7_
000000000030f89c	add	x0, x19, #0x30
000000000030f8a0	sub	x1, x29, #0x28
000000000030f8a4	add	x2, sp, #0x30
000000000030f8a8	bl	__ZN5boost8signals26signalIFvR12DocumentBaseENS0_19optional_last_valueIvEEiNSt3__14lessIiEENS_8functionIS4_EENSA_IFvRKNS0_10connectionES3_EEENS0_5mutexEEC2ERKS6_RKS9_
000000000030f8ac	add	x0, x19, #0x48
000000000030f8b0	add	x1, sp, #0x28
000000000030f8b4	add	x2, sp, #0x20
000000000030f8b8	bl	__ZN5boost8signals26signalIFvR12DocumentBaseENS0_19optional_last_valueIvEEiNSt3__14lessIiEENS_8functionIS4_EENSA_IFvRKNS0_10connectionES3_EEENS0_5mutexEEC2ERKS6_RKS9_
000000000030f8bc	add	x0, x19, #0x60
000000000030f8c0	add	x1, sp, #0x18
000000000030f8c4	add	x2, sp, #0x10
000000000030f8c8	bl	__ZN5boost8signals26signalIFvR12DocumentBaseENS0_19optional_last_valueIvEEiNSt3__14lessIiEENS_8functionIS4_EENSA_IFvRKNS0_10connectionES3_EEENS0_5mutexEEC2ERKS6_RKS9_
000000000030f8cc	add	x0, x19, #0x78
000000000030f8d0	add	x1, sp, #0x8
000000000030f8d4	mov	x2, sp
000000000030f8d8	bl	__ZN5boost8signals26signalIFvP11DocumentMacS3_ENS0_19optional_last_valueIvEEiNSt3__14lessIiEENS_8functionIS4_EENSA_IFvRKNS0_10connectionES3_S3_EEENS0_5mutexEEC2ERKS6_RKS9_
000000000030f8dc	str	xzr, [x19, #0x90]
000000000030f8e0	mov	x0, x19
000000000030f8e4	ldp	x29, x30, [sp, #0x60]
000000000030f8e8	ldp	x20, x19, [sp, #0x50]
000000000030f8ec	add	sp, sp, #0x70
000000000030f8f0	ret
000000000030f8f4	mov	x20, x0
000000000030f8f8	adrp	x8, 909 ; 0x69c000
000000000030f8fc	add	x8, x8, #0x6e0
000000000030f900	add	x8, x8, #0x10
000000000030f904	str	x8, [x19, #0x60]
000000000030f908	add	x0, x19, #0x70
000000000030f90c	bl	__ZN5boost6detail12shared_countD2Ev
000000000030f910	b	0x30f918
000000000030f914	mov	x20, x0
000000000030f918	adrp	x8, 909 ; 0x69c000
000000000030f91c	add	x8, x8, #0x6e0
000000000030f920	add	x8, x8, #0x10
000000000030f924	str	x8, [x19, #0x48]
000000000030f928	add	x0, x19, #0x58
000000000030f92c	bl	__ZN5boost6detail12shared_countD2Ev
000000000030f930	b	0x30f938
000000000030f934	mov	x20, x0
000000000030f938	adrp	x8, 909 ; 0x69c000
000000000030f93c	add	x8, x8, #0x6e0
000000000030f940	add	x8, x8, #0x10
000000000030f944	str	x8, [x19, #0x30]
000000000030f948	add	x0, x19, #0x40
000000000030f94c	bl	__ZN5boost6detail12shared_countD2Ev
000000000030f950	b	0x30f958
000000000030f954	mov	x20, x0
000000000030f958	adrp	x8, 887 ; 0x686000
000000000030f95c	add	x8, x8, #0x8c8
000000000030f960	add	x8, x8, #0x10
000000000030f964	str	x8, [x19, #0x18]
000000000030f968	add	x0, x19, #0x28
000000000030f96c	bl	__ZN5boost6detail12shared_countD2Ev
000000000030f970	b	0x30f978
000000000030f974	mov	x20, x0
000000000030f978	ldr	x1, [x19, #0x8]
000000000030f97c	mov	x0, x19
000000000030f980	bl	__ZNSt3__16__treeIP11DocumentMacNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000030f984	mov	x0, x20
000000000030f988	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentController::GetModifiedUserDocuments() const`

- **符号原名**：`__ZNK18DocumentController24GetModifiedUserDocumentsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：71 行

```asm
000000000030fc04	sub	sp, sp, #0x50
000000000030fc08	stp	x22, x21, [sp, #0x20]
000000000030fc0c	stp	x20, x19, [sp, #0x30]
000000000030fc10	stp	x29, x30, [sp, #0x40]
000000000030fc14	add	x29, sp, #0x40
000000000030fc18	mov	x1, x0
000000000030fc1c	mov	x19, x8
000000000030fc20	str	xzr, [x8, #0x10]
000000000030fc24	str	xzr, [x8, #0x8]!
000000000030fc28	str	x8, [x19]
000000000030fc2c	add	x20, sp, #0x8
000000000030fc30	add	x0, sp, #0x8
000000000030fc34	bl	__ZNSt3__13setIP11DocumentMacNS_4lessIS2_EENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000030fc38	ldr	x21, [sp, #0x8]
000000000030fc3c	add	x20, x20, #0x8
000000000030fc40	cmp	x21, x20
000000000030fc44	b.eq	0x30fcd4
000000000030fc48	ldr	x8, [x21, #0x20]
000000000030fc4c	str	x8, [sp]
000000000030fc50	ldr	x0, [x8, #0x268]
000000000030fc54	cbz	x0, 0x30fc9c
000000000030fc58	ldr	x8, [x0]
000000000030fc5c	ldr	x8, [x8, #0x40]
000000000030fc60	blr	x8
000000000030fc64	cmp	w0, #0xb
000000000030fc68	b.ne	0x30fc9c
000000000030fc6c	ldr	x0, [sp]
000000000030fc70	ldr	x8, [x0]
000000000030fc74	ldr	x8, [x8, #0x78]
000000000030fc78	blr	x8
000000000030fc7c	cbz	w0, 0x30fc9c
000000000030fc80	ldr	x8, [sp]
000000000030fc84	ldrb	w8, [x8, #0x288]
000000000030fc88	cbz	w8, 0x30fc9c
000000000030fc8c	mov	x1, sp
000000000030fc90	mov	x2, sp
000000000030fc94	mov	x0, x19
000000000030fc98	bl	__ZNSt3__16__treeIP11DocumentMacNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000030fc9c	ldr	x9, [x21, #0x8]
000000000030fca0	cbz	x9, 0x30fcb4
000000000030fca4	mov	x8, x9
000000000030fca8	ldr	x9, [x9]
000000000030fcac	cbnz	x9, 0x30fca4
000000000030fcb0	b	0x30fcc8
000000000030fcb4	ldr	x8, [x21, #0x10]
000000000030fcb8	ldr	x9, [x8]
000000000030fcbc	cmp	x9, x21
000000000030fcc0	mov	x21, x8
000000000030fcc4	b.ne	0x30fcb4
000000000030fcc8	mov	x21, x8
000000000030fccc	cmp	x8, x20
000000000030fcd0	b.ne	0x30fc48
000000000030fcd4	ldr	x1, [sp, #0x10]
000000000030fcd8	add	x0, sp, #0x8
000000000030fcdc	bl	__ZNSt3__16__treeIP11DocumentMacNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000030fce0	ldp	x29, x30, [sp, #0x40]
000000000030fce4	ldp	x20, x19, [sp, #0x30]
000000000030fce8	ldp	x22, x21, [sp, #0x20]
000000000030fcec	add	sp, sp, #0x50
000000000030fcf0	ret
000000000030fcf4	mov	x20, x0
000000000030fcf8	b	0x30fd0c
000000000030fcfc	mov	x20, x0
000000000030fd00	ldr	x1, [sp, #0x10]
000000000030fd04	add	x0, sp, #0x8
000000000030fd08	bl	__ZNSt3__16__treeIP11DocumentMacNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000030fd0c	ldr	x1, [x19, #0x8]
000000000030fd10	mov	x0, x19
000000000030fd14	bl	__ZNSt3__16__treeIP11DocumentMacNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000030fd18	mov	x0, x20
000000000030fd1c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentController::GetSharedController()`

- **符号原名**：`__ZN18DocumentController19GetSharedControllerEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
000000000030f9c4	stp	x20, x19, [sp, #-0x20]!
000000000030f9c8	stp	x29, x30, [sp, #0x10]
000000000030f9cc	add	x29, sp, #0x10
000000000030f9d0	adrp	x8, 961 ; 0x6d0000
000000000030f9d4	add	x8, x8, #0xeb8
000000000030f9d8	ldaprb	w8, [x8]
000000000030f9dc	tbz	w8, #0x0, 0x30f9f4
000000000030f9e0	adrp	x0, 961 ; 0x6d0000
000000000030f9e4	add	x0, x0, #0xe20
000000000030f9e8	ldp	x29, x30, [sp, #0x10]
000000000030f9ec	ldp	x20, x19, [sp], #0x20
000000000030f9f0	ret
000000000030f9f4	adrp	x0, 961 ; 0x6d0000
000000000030f9f8	add	x0, x0, #0xeb8
000000000030f9fc	bl	0x575a34 ; symbol stub for: ___cxa_guard_acquire
000000000030fa00	cbz	w0, 0x30f9e0
000000000030fa04	adrp	x0, 961 ; 0x6d0000
000000000030fa08	add	x0, x0, #0xe20
000000000030fa0c	bl	__ZN18DocumentControllerC2Ev
000000000030fa10	adrp	x0, 0 ; 0x30f000
000000000030fa14	add	x0, x0, #0xa54
000000000030fa18	adrp	x1, 961 ; 0x6d0000
000000000030fa1c	add	x1, x1, #0xe20
000000000030fa20	adrp	x2, -783 ; 0x0
000000000030fa24	add	x2, x2, #0x0
000000000030fa28	bl	0x5759e0 ; symbol stub for: ___cxa_atexit
000000000030fa2c	adrp	x0, 961 ; 0x6d0000
000000000030fa30	add	x0, x0, #0xeb8
000000000030fa34	bl	0x575a40 ; symbol stub for: ___cxa_guard_release
000000000030fa38	b	0x30f9e0
000000000030fa3c	mov	x19, x0
000000000030fa40	adrp	x0, 961 ; 0x6d0000
000000000030fa44	add	x0, x0, #0xeb8
000000000030fa48	bl	0x575a28 ; symbol stub for: ___cxa_guard_abort
000000000030fa4c	mov	x0, x19
000000000030fa50	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentController::OnIdle()`

- **符号原名**：`__ZN18DocumentController6OnIdleEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
000000000030fd20	stp	x22, x21, [sp, #-0x30]!
000000000030fd24	stp	x20, x19, [sp, #0x10]
000000000030fd28	stp	x29, x30, [sp, #0x20]
000000000030fd2c	add	x29, sp, #0x20
000000000030fd30	mov	x19, x0
000000000030fd34	bl	__ZN18DocumentController29UpdateActiveDocumentAndNotifyEv
000000000030fd38	ldr	x21, [x19], #0x8
000000000030fd3c	cmp	x21, x19
000000000030fd40	b.eq	0x30fd98
000000000030fd44	mov	w20, #0x0
000000000030fd48	ldr	x0, [x21, #0x20]
000000000030fd4c	ldr	x8, [x0]
000000000030fd50	ldr	x8, [x8, #0xb8]
000000000030fd54	blr	x8
000000000030fd58	ldr	x9, [x21, #0x8]
000000000030fd5c	cbz	x9, 0x30fd70
000000000030fd60	mov	x8, x9
000000000030fd64	ldr	x9, [x9]
000000000030fd68	cbnz	x9, 0x30fd60
000000000030fd6c	b	0x30fd84
000000000030fd70	ldr	x8, [x21, #0x10]
000000000030fd74	ldr	x9, [x8]
000000000030fd78	cmp	x9, x21
000000000030fd7c	mov	x21, x8
000000000030fd80	b.ne	0x30fd70
000000000030fd84	orr	w20, w20, w0
000000000030fd88	mov	x21, x8
000000000030fd8c	cmp	x8, x19
000000000030fd90	b.ne	0x30fd48
000000000030fd94	b	0x30fd9c
000000000030fd98	mov	w20, #0x0
000000000030fd9c	and	w0, w20, #0x1
000000000030fda0	ldp	x29, x30, [sp, #0x20]
000000000030fda4	ldp	x20, x19, [sp, #0x10]
000000000030fda8	ldp	x22, x21, [sp], #0x30
000000000030fdac	ret
```

### `DocumentController::~DocumentController()`

- **符号原名**：`__ZN18DocumentControllerD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：35 行

```asm
000000000030fa54	stp	x20, x19, [sp, #-0x20]!
000000000030fa58	stp	x29, x30, [sp, #0x10]
000000000030fa5c	add	x29, sp, #0x10
000000000030fa60	mov	x19, x0
000000000030fa64	adrp	x8, 909 ; 0x69c000
000000000030fa68	add	x8, x8, #0x670
000000000030fa6c	add	x8, x8, #0x10
000000000030fa70	str	x8, [x0, #0x78]
000000000030fa74	add	x0, x0, #0x88
000000000030fa78	bl	__ZN5boost6detail12shared_countD2Ev
000000000030fa7c	adrp	x8, 909 ; 0x69c000
000000000030fa80	add	x8, x8, #0x6e0
000000000030fa84	add	x20, x8, #0x10
000000000030fa88	str	x20, [x19, #0x60]
000000000030fa8c	add	x0, x19, #0x70
000000000030fa90	bl	__ZN5boost6detail12shared_countD2Ev
000000000030fa94	str	x20, [x19, #0x48]
000000000030fa98	add	x0, x19, #0x58
000000000030fa9c	bl	__ZN5boost6detail12shared_countD2Ev
000000000030faa0	str	x20, [x19, #0x30]
000000000030faa4	add	x0, x19, #0x40
000000000030faa8	bl	__ZN5boost6detail12shared_countD2Ev
000000000030faac	adrp	x8, 887 ; 0x686000
000000000030fab0	add	x8, x8, #0x8c8
000000000030fab4	add	x8, x8, #0x10
000000000030fab8	str	x8, [x19, #0x18]
000000000030fabc	add	x0, x19, #0x28
000000000030fac0	bl	__ZN5boost6detail12shared_countD2Ev
000000000030fac4	ldr	x1, [x19, #0x8]
000000000030fac8	mov	x0, x19
000000000030facc	bl	__ZNSt3__16__treeIP11DocumentMacNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000030fad0	mov	x0, x19
000000000030fad4	ldp	x29, x30, [sp, #0x10]
000000000030fad8	ldp	x20, x19, [sp], #0x20
000000000030fadc	ret
```

### `DocumentController::RemoveDocument(DocumentMac*)`

- **符号原名**：`__ZN18DocumentController14RemoveDocumentEP11DocumentMac`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：33 行

```asm
000000000030fb24	sub	sp, sp, #0x30
000000000030fb28	stp	x20, x19, [sp, #0x10]
000000000030fb2c	stp	x29, x30, [sp, #0x20]
000000000030fb30	add	x29, sp, #0x20
000000000030fb34	str	x1, [sp, #0x8]
000000000030fb38	mov	x8, x0
000000000030fb3c	ldr	x10, [x8, #0x8]!
000000000030fb40	cbz	x10, 0x30fb98
000000000030fb44	mov	x19, x0
000000000030fb48	mov	x9, x8
000000000030fb4c	ldr	x11, [x10, #0x20]
000000000030fb50	add	x12, x10, #0x8
000000000030fb54	cmp	x11, x1
000000000030fb58	csel	x11, x12, x10, lo
000000000030fb5c	csel	x9, x9, x10, lo
000000000030fb60	ldr	x10, [x11]
000000000030fb64	cbnz	x10, 0x30fb4c
000000000030fb68	cmp	x9, x8
000000000030fb6c	b.eq	0x30fb98
000000000030fb70	ldr	x8, [x9, #0x20]
000000000030fb74	cmp	x8, x1
000000000030fb78	b.hi	0x30fb98
000000000030fb7c	add	x1, sp, #0x8
000000000030fb80	mov	x0, x19
000000000030fb84	bl	__ZNSt3__16__treeIP11DocumentMacNS_4lessIS2_EENS_9allocatorIS2_EEE14__erase_uniqueIS2_EEmRKT_
000000000030fb88	ldr	x0, [x19, #0x20]
000000000030fb8c	bl	__ZN5boost8signals26detail11signal_implIFvvENS0_19optional_last_valueIvEEiNSt3__14lessIiEENS_8functionIS3_EENS9_IFvRKNS0_10connectionEEEENS0_5mutexEEclEv
000000000030fb90	mov	x0, x19
000000000030fb94	bl	__ZN18DocumentController29UpdateActiveDocumentAndNotifyEv
000000000030fb98	ldp	x29, x30, [sp, #0x20]
000000000030fb9c	ldp	x20, x19, [sp, #0x10]
000000000030fba0	add	sp, sp, #0x30
000000000030fba4	ret
```

### `DocumentController::UpdateActiveDocumentAndNotify()`

- **符号原名**：`__ZN18DocumentController29UpdateActiveDocumentAndNotifyEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
000000000030fba8	stp	x22, x21, [sp, #-0x30]!
000000000030fbac	stp	x20, x19, [sp, #0x10]
000000000030fbb0	stp	x29, x30, [sp, #0x20]
000000000030fbb4	add	x29, sp, #0x20
000000000030fbb8	mov	x19, x0
000000000030fbbc	bl	__Z33FrontDocumentForInformationPanelsv
000000000030fbc0	ldr	x21, [x19, #0x90]
000000000030fbc4	cmp	x0, x21
000000000030fbc8	b.eq	0x30fbe8
000000000030fbcc	mov	x20, x0
000000000030fbd0	bl	__Z33FrontDocumentForInformationPanelsv
000000000030fbd4	mov	x2, x0
000000000030fbd8	ldr	x0, [x19, #0x80]
000000000030fbdc	mov	x1, x21
000000000030fbe0	bl	__ZN5boost8signals26detail11signal_implIFvP11DocumentMacS4_ENS0_19optional_last_valueIvEEiNSt3__14lessIiEENS_8functionIS5_EENSB_IFvRKNS0_10connectionES4_S4_EEENS0_5mutexEEclES4_S4_
000000000030fbe4	str	x20, [x19, #0x90]
000000000030fbe8	ldp	x29, x30, [sp, #0x20]
000000000030fbec	ldp	x20, x19, [sp, #0x10]
000000000030fbf0	ldp	x22, x21, [sp], #0x30
000000000030fbf4	ret
```

### `DocumentController::AddDocument(DocumentMac*)`

- **符号原名**：`__ZN18DocumentController11AddDocumentEP11DocumentMac`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
000000000030fae0	sub	sp, sp, #0x30
000000000030fae4	stp	x20, x19, [sp, #0x10]
000000000030fae8	stp	x29, x30, [sp, #0x20]
000000000030faec	add	x29, sp, #0x20
000000000030faf0	mov	x19, x0
000000000030faf4	str	x1, [sp, #0x8]
000000000030faf8	add	x1, sp, #0x8
000000000030fafc	add	x2, sp, #0x8
000000000030fb00	bl	__ZNSt3__16__treeIP11DocumentMacNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000030fb04	ldr	x0, [x19, #0x20]
000000000030fb08	bl	__ZN5boost8signals26detail11signal_implIFvvENS0_19optional_last_valueIvEEiNSt3__14lessIiEENS_8functionIS3_EENS9_IFvRKNS0_10connectionEEEENS0_5mutexEEclEv
000000000030fb0c	ldp	x29, x30, [sp, #0x20]
000000000030fb10	ldp	x20, x19, [sp, #0x10]
000000000030fb14	add	sp, sp, #0x30
000000000030fb18	ret
```

### `DocumentController::NotifyFrontDocumentForInformationPanelsSwitched()`

- **符号原名**：`__ZN18DocumentController47NotifyFrontDocumentForInformationPanelsSwitchedEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
000000000030fe3c	stp	x20, x19, [sp, #-0x20]!
000000000030fe40	stp	x29, x30, [sp, #0x10]
000000000030fe44	add	x29, sp, #0x10
000000000030fe48	mov	x19, x0
000000000030fe4c	ldr	x20, [x0, #0x90]
000000000030fe50	bl	__Z33FrontDocumentForInformationPanelsv
000000000030fe54	mov	x2, x0
000000000030fe58	ldr	x0, [x19, #0x80]
000000000030fe5c	mov	x1, x20
000000000030fe60	ldp	x29, x30, [sp, #0x10]
000000000030fe64	ldp	x20, x19, [sp], #0x20
000000000030fe68	b	__ZN5boost8signals26detail11signal_implIFvP11DocumentMacS4_ENS0_19optional_last_valueIvEEiNSt3__14lessIiEENS_8functionIS5_EENSB_IFvRKNS0_10connectionES4_S4_EEENS0_5mutexEEclES4_S4_
```

### `DocumentController::NotifyUserOpenedDocument(DocumentBase&)`

- **符号原名**：`__ZN18DocumentController24NotifyUserOpenedDocumentER12DocumentBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
000000000030fdec	stp	x20, x19, [sp, #-0x20]!
000000000030fdf0	stp	x29, x30, [sp, #0x10]
000000000030fdf4	add	x29, sp, #0x10
000000000030fdf8	mov	x19, x0
000000000030fdfc	ldr	x0, [x0, #0x38]
000000000030fe00	bl	__ZN5boost8signals26detail11signal_implIFvR12DocumentBaseENS0_19optional_last_valueIvEEiNSt3__14lessIiEENS_8functionIS5_EENSB_IFvRKNS0_10connectionES4_EEENS0_5mutexEEclES4_
000000000030fe04	ldr	x0, [x19, #0x20]
000000000030fe08	ldp	x29, x30, [sp, #0x10]
000000000030fe0c	ldp	x20, x19, [sp], #0x20
000000000030fe10	b	__ZN5boost8signals26detail11signal_implIFvvENS0_19optional_last_valueIvEEiNSt3__14lessIiEENS_8functionIS3_EENS9_IFvRKNS0_10connectionEEEENS0_5mutexEEclEv
```

### `DocumentController::NotifyUserSavedDocument(DocumentBase&)`

- **符号原名**：`__ZN18DocumentController23NotifyUserSavedDocumentER12DocumentBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
000000000030fe14	stp	x20, x19, [sp, #-0x20]!
000000000030fe18	stp	x29, x30, [sp, #0x10]
000000000030fe1c	add	x29, sp, #0x10
000000000030fe20	mov	x19, x0
000000000030fe24	ldr	x0, [x0, #0x50]
000000000030fe28	bl	__ZN5boost8signals26detail11signal_implIFvR12DocumentBaseENS0_19optional_last_valueIvEEiNSt3__14lessIiEENS_8functionIS5_EENSB_IFvRKNS0_10connectionES4_EEENS0_5mutexEEclES4_
000000000030fe2c	ldr	x0, [x19, #0x20]
000000000030fe30	ldp	x29, x30, [sp, #0x10]
000000000030fe34	ldp	x20, x19, [sp], #0x20
000000000030fe38	b	__ZN5boost8signals26detail11signal_implIFvvENS0_19optional_last_valueIvEEiNSt3__14lessIiEENS_8functionIS3_EENS9_IFvRKNS0_10connectionEEEENS0_5mutexEEclEv
```

