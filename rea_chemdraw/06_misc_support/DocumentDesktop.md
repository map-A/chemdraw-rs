# 类反汇编规范：`DocumentDesktop`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：16

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `DocumentDesktop::~DocumentDesktop()` | 24 | Medium |
| `DocumentDesktop::DocumentDesktop(DocViewType)` | 32 | Medium |
| `DocumentDesktop::DocumentDesktop(DocViewType)` | 1 | Trivial/Inline |
| `DocumentDesktop::MyPrValidate(bool)` | 225 | Complex |
| `DocumentDesktop::SetSelectedToolAndSubType(ToolID, short)` | 12 | Medium |
| `DocumentDesktop::NotifySelectionChanged()` | 2 | Trivial/Inline |
| `DocumentDesktop::ConnectSelectionChangedSignal(boost::signals2::slot<void (), boost::function<void ()>> const&)` | 3 | Trivial/Inline |
| `DocumentDesktop::GetAssociatedGUIContext() const` | 31 | Medium |
| `DocumentDesktop::SetCurFile(CwFile const*)` | 27 | Medium |
| `DocumentDesktop::ModifiedRect(cs::RectTemplate<int> const&)` | 21 | Medium |
| `DocumentDesktop::InstallSavedUndo(SavedUndoRecord*)` | 47 | Complex |
| `DocumentDesktop::BeginContextMenu(CDObjectSet<CDObject>&, std::__1::set<std::__1::pair<CDObject*, int>, std::__1::less<std::__1::pair<CDObject*, int>>, std::__1::allocator<std::__1::pair<CDObject*, int>>>&)` | 24 | Medium |
| `DocumentDesktop::HandleCompletedContextMenu()` | 63 | Complex |
| `DocumentDesktop::SIsDocumentAssociatedWithWindow(DocumentBase const*, void*)` | 12 | Medium |
| `DocumentDesktop::~DocumentDesktop()` | 23 | Medium |
| `DocumentDesktop::~DocumentDesktop()` | 24 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `DocumentDesktop::MyPrValidate(bool)`

- **符号原名**：`__ZN15DocumentDesktop12MyPrValidateEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：225 行

```asm
00000000004955b8	sub	sp, sp, #0x100
00000000004955bc	stp	d15, d14, [sp, #0x80]
00000000004955c0	stp	d13, d12, [sp, #0x90]
00000000004955c4	stp	d11, d10, [sp, #0xa0]
00000000004955c8	stp	d9, d8, [sp, #0xb0]
00000000004955cc	stp	x24, x23, [sp, #0xc0]
00000000004955d0	stp	x22, x21, [sp, #0xd0]
00000000004955d4	stp	x20, x19, [sp, #0xe0]
00000000004955d8	stp	x29, x30, [sp, #0xf0]
00000000004955dc	add	x29, sp, #0xf0
00000000004955e0	mov	x22, x1
00000000004955e4	mov	x20, x0
00000000004955e8	mov	x21, x0
00000000004955ec	ldr	x8, [x21, #0x50]!
00000000004955f0	cbnz	x8, 0x495600
00000000004955f4	mov	x0, x20
00000000004955f8	bl	__ZN12DocumentBase27GetPlatformSpecificDocumentEv
00000000004955fc	bl	__Z9DoPgSetUpP11DocumentMac
0000000000495600	bl	__Z17CheckValidPrinterv
0000000000495604	mov	x19, x0
0000000000495608	cbz	w0, 0x495704
000000000049560c	ldr	x1, [x21]
0000000000495610	cbz	x1, 0x495704
0000000000495614	ldr	x8, [x20, #0x58]
0000000000495618	stp	x1, x8, [sp, #0x70]
000000000049561c	cbz	x8, 0x49562c
0000000000495620	add	x8, x8, #0x8
0000000000495624	mov	w9, #0x1
0000000000495628	ldadd	x9, x8, [x8]
000000000049562c	add	x8, sp, #0x50
0000000000495630	add	x0, sp, #0x30
0000000000495634	bl	__ZNSt3__115allocate_sharedB8ue170006I10CwPrintMacNS_9allocatorIS1_EEJRS1_EvEENS_10shared_ptrIT_EERKT0_DpOT1_
0000000000495638	ldp	x8, x9, [sp, #0x50]
000000000049563c	stp	xzr, xzr, [sp, #0x50]
0000000000495640	ldr	x23, [sp, #0x78]
0000000000495644	stp	x8, x9, [sp, #0x70]
0000000000495648	cbz	x23, 0x495674
000000000049564c	add	x8, x23, #0x8
0000000000495650	mov	x9, #-0x1
0000000000495654	ldaddal	x9, x8, [x8]
0000000000495658	cbnz	x8, 0x495674
000000000049565c	ldr	x8, [x23]
0000000000495660	ldr	x8, [x8, #0x10]
0000000000495664	mov	x0, x23
0000000000495668	blr	x8
000000000049566c	mov	x0, x23
0000000000495670	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
0000000000495674	ldr	x23, [sp, #0x58]
0000000000495678	cbz	x23, 0x4956a4
000000000049567c	add	x8, x23, #0x8
0000000000495680	mov	x9, #-0x1
0000000000495684	ldaddal	x9, x8, [x8]
0000000000495688	cbnz	x8, 0x4956a4
000000000049568c	ldr	x8, [x23]
0000000000495690	ldr	x8, [x8, #0x10]
0000000000495694	mov	x0, x23
0000000000495698	blr	x8
000000000049569c	mov	x0, x23
00000000004956a0	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
00000000004956a4	ldr	x0, [x21]
00000000004956a8	bl	__ZN10CwPrintMac11SetDefaultsEv
00000000004956ac	ldr	x0, [x21]
00000000004956b0	ldr	x8, [x0]
00000000004956b4	ldr	x8, [x8, #0x38]
00000000004956b8	blr	x8
00000000004956bc	cbz	w22, 0x4956d4
00000000004956c0	ldr	x8, [x20]
00000000004956c4	ldr	x8, [x8, #0x1d8]
00000000004956c8	mov	x0, x20
00000000004956cc	blr	x8
00000000004956d0	tbz	w0, #0x0, 0x495730
00000000004956d4	ldr	x20, [sp, #0x78]
00000000004956d8	cbz	x20, 0x495704
00000000004956dc	add	x8, x20, #0x8
00000000004956e0	mov	x9, #-0x1
00000000004956e4	ldaddal	x9, x8, [x8]
00000000004956e8	cbnz	x8, 0x495704
00000000004956ec	ldr	x8, [x20]
00000000004956f0	ldr	x8, [x8, #0x10]
00000000004956f4	mov	x0, x20
00000000004956f8	blr	x8
00000000004956fc	mov	x0, x20
0000000000495700	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
0000000000495704	sxth	w0, w19
0000000000495708	ldp	x29, x30, [sp, #0xf0]
000000000049570c	ldp	x20, x19, [sp, #0xe0]
0000000000495710	ldp	x22, x21, [sp, #0xd0]
0000000000495714	ldp	x24, x23, [sp, #0xc0]
0000000000495718	ldp	d9, d8, [sp, #0xb0]
000000000049571c	ldp	d11, d10, [sp, #0xa0]
0000000000495720	ldp	d13, d12, [sp, #0x90]
0000000000495724	ldp	d15, d14, [sp, #0x80]
0000000000495728	add	sp, sp, #0x100
000000000049572c	ret
0000000000495730	ldr	x22, [sp, #0x70]
0000000000495734	ldr	x8, [x22]
0000000000495738	ldr	x9, [x8, #0x10]
000000000049573c	add	x8, sp, #0x50
0000000000495740	mov	x0, x22
0000000000495744	blr	x9
0000000000495748	ldr	x0, [x21]
000000000049574c	ldr	x8, [x0]
0000000000495750	ldr	x9, [x8, #0x10]
0000000000495754	add	x8, sp, #0x30
0000000000495758	blr	x9
000000000049575c	ldr	d10, [sp, #0x68]
0000000000495760	ldr	d11, [sp, #0x58]
0000000000495764	ldr	x8, [x22]
0000000000495768	ldr	x8, [x8, #0x28]
000000000049576c	mov	x0, x22
0000000000495770	blr	x8
0000000000495774	fmov	d8, d0
0000000000495778	ldr	d12, [sp, #0x48]
000000000049577c	ldr	d13, [sp, #0x38]
0000000000495780	ldr	x0, [x21]
0000000000495784	ldr	x8, [x0]
0000000000495788	ldr	x8, [x8, #0x28]
000000000049578c	blr	x8
0000000000495790	fmov	d9, d0
0000000000495794	ldr	d14, [sp, #0x48]
0000000000495798	ldr	d15, [sp, #0x38]
000000000049579c	ldr	x0, [x21]
00000000004957a0	ldr	x8, [x0]
00000000004957a4	ldr	x8, [x8, #0x28]
00000000004957a8	blr	x8
00000000004957ac	fsub	d1, d10, d11
00000000004957b0	fsub	d2, d12, d13
00000000004957b4	fsub	d3, d14, d15
00000000004957b8	fdiv	d1, d1, d8
00000000004957bc	fdiv	d2, d2, d9
00000000004957c0	fabd	d1, d1, d2
00000000004957c4	fdiv	d1, d1, d3
00000000004957c8	fdiv	d0, d1, d0
00000000004957cc	adrp	x8, 243 ; 0x588000
00000000004957d0	ldr	d10, [x8, #0x530]
00000000004957d4	fcmp	d0, d10
00000000004957d8	b.gt	0x49585c
00000000004957dc	ldr	d0, [sp, #0x60]
00000000004957e0	str	d0, [sp, #0x8]
00000000004957e4	ldr	d12, [sp, #0x50]
00000000004957e8	ldr	x8, [x22]
00000000004957ec	ldr	x8, [x8, #0x20]
00000000004957f0	mov	x0, x22
00000000004957f4	blr	x8
00000000004957f8	fmov	d8, d0
00000000004957fc	ldr	d13, [sp, #0x40]
0000000000495800	ldr	d14, [sp, #0x30]
0000000000495804	ldr	x0, [x21]
0000000000495808	ldr	x8, [x0]
000000000049580c	ldr	x8, [x8, #0x20]
0000000000495810	blr	x8
0000000000495814	fmov	d9, d0
0000000000495818	ldr	d15, [sp, #0x40]
000000000049581c	ldr	d11, [sp, #0x30]
0000000000495820	ldr	x0, [x21]
0000000000495824	ldr	x8, [x0]
0000000000495828	ldr	x8, [x8, #0x20]
000000000049582c	blr	x8
0000000000495830	ldr	d1, [sp, #0x8]
0000000000495834	fsub	d1, d1, d12
0000000000495838	fsub	d2, d13, d14
000000000049583c	fsub	d3, d15, d11
0000000000495840	fdiv	d1, d1, d8
0000000000495844	fdiv	d2, d2, d9
0000000000495848	fabd	d1, d1, d2
000000000049584c	fdiv	d1, d1, d3
0000000000495850	fdiv	d0, d1, d0
0000000000495854	fcmp	d0, d10
0000000000495858	b.le	0x4958c0
000000000049585c	mov	x0, x20
0000000000495860	bl	__ZN12DocumentBase11GetMainPageEv
0000000000495864	add	x0, x0, #0x518
0000000000495868	add	x8, sp, #0x20
000000000049586c	bl	__ZNK11CdSelection26GetObjectsCurLogicalBoundsEv
0000000000495870	ldr	d0, [sp, #0x48]
0000000000495874	ldr	w8, [sp, #0x2c]
0000000000495878	scvtf	d1, w8
000000000049587c	fcmp	d0, d1
0000000000495880	b.mi	0x495898
0000000000495884	ldr	d0, [sp, #0x40]
0000000000495888	ldr	w8, [sp, #0x28]
000000000049588c	scvtf	d1, w8
0000000000495890	fcmp	d0, d1
0000000000495894	b.pl	0x4956d4
0000000000495898	bl	__Z27RunModalObjectsOffPageAlertv
000000000049589c	cmp	w0, #0x2
00000000004958a0	b.eq	0x4958e8
00000000004958a4	cmp	w0, #0x3
00000000004958a8	b.ne	0x4956d4
00000000004958ac	mov	x0, x20
00000000004958b0	bl	__ZN12DocumentBase27GetPlatformSpecificDocumentEv
00000000004958b4	bl	__Z9DoPgSetUpP11DocumentMac
00000000004958b8	mov	x19, x0
00000000004958bc	b	0x4956d4
00000000004958c0	add	x1, sp, #0x70
00000000004958c4	mov	x0, x21
00000000004958c8	bl	__ZNSt3__110shared_ptrI10CwPrintMacEaSB8ue170006ERKS2_
00000000004958cc	stp	xzr, xzr, [sp, #0x20]
00000000004958d0	add	x0, sp, #0x70
00000000004958d4	add	x1, sp, #0x20
00000000004958d8	bl	__ZNSt3__110shared_ptrI10CwPrintMacEaSB8ue170006EOS2_
00000000004958dc	add	x0, sp, #0x20
00000000004958e0	bl	__ZNSt3__110shared_ptrI10CwPrintMacED2B8ue170006Ev
00000000004958e4	b	0x4956d4
00000000004958e8	add	x1, sp, #0x70
00000000004958ec	mov	x0, x21
00000000004958f0	bl	__ZNSt3__110shared_ptrI10CwPrintMacEaSB8ue170006ERKS2_
00000000004958f4	stp	xzr, xzr, [sp, #0x10]
00000000004958f8	add	x0, sp, #0x70
00000000004958fc	add	x1, sp, #0x10
0000000000495900	bl	__ZNSt3__110shared_ptrI10CwPrintMacEaSB8ue170006EOS2_
0000000000495904	add	x0, sp, #0x10
0000000000495908	bl	__ZNSt3__110shared_ptrI10CwPrintMacED2B8ue170006Ev
000000000049590c	mov	w19, #0xff80
0000000000495910	b	0x4956d4
0000000000495914	b	0x495928
0000000000495918	b	0x495928
000000000049591c	b	0x495928
0000000000495920	b	0x495928
0000000000495924	b	0x495928
0000000000495928	mov	x19, x0
000000000049592c	add	x0, sp, #0x70
0000000000495930	bl	__ZNSt3__110shared_ptrI10CwPrintMacED2B8ue170006Ev
0000000000495934	mov	x0, x19
0000000000495938	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentDesktop::HandleCompletedContextMenu()`

- **符号原名**：`__ZN15DocumentDesktop26HandleCompletedContextMenuEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：63 行

```asm
0000000000495bd8	sub	sp, sp, #0x30
0000000000495bdc	stp	x20, x19, [sp, #0x10]
0000000000495be0	stp	x29, x30, [sp, #0x20]
0000000000495be4	add	x29, sp, #0x20
0000000000495be8	ldrb	w8, [x0, #0x500]
0000000000495bec	cbz	w8, 0x495cc4
0000000000495bf0	mov	x19, x0
0000000000495bf4	strb	wzr, [x0, #0x500]
0000000000495bf8	ldr	x20, [x0, #0x268]
0000000000495bfc	bl	__Z14GetCurrentToolv
0000000000495c00	cmp	w0, #0x6
0000000000495c04	b.eq	0x495c70
0000000000495c08	mov	x0, x19
0000000000495c0c	bl	__ZNK12DocumentBase6ExistsEv
0000000000495c10	cbz	w0, 0x495c70
0000000000495c14	mov	x0, x19
0000000000495c18	bl	__ZN12DocumentBase14NothingLassoedEv
0000000000495c1c	ldr	x8, [x19, #0x100]
0000000000495c20	cbz	x8, 0x495c48
0000000000495c24	add	x9, x19, #0x4d0
0000000000495c28	add	x0, x8, #0x38
0000000000495c2c	cmp	x0, x9
0000000000495c30	b.eq	0x495c40
0000000000495c34	ldr	x1, [x19, #0x4d0]
0000000000495c38	add	x2, x19, #0x4d8
0000000000495c3c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
0000000000495c40	add	x0, x19, #0x4e8
0000000000495c44	bl	__Z27RestoreLassoedSubselectionsRNSt3__13setINS_4pairIP8CDObjectiEENS_4lessIS4_EENS_9allocatorIS4_EEEE
0000000000495c48	ldr	x8, [x19]
0000000000495c4c	ldr	x9, [x8, #0x70]
0000000000495c50	mov	x8, sp
0000000000495c54	mov	x0, x19
0000000000495c58	blr	x9
0000000000495c5c	ldr	x8, [x20]
0000000000495c60	ldr	x8, [x8, #0xb0]
0000000000495c64	mov	x1, sp
0000000000495c68	mov	x0, x20
0000000000495c6c	blr	x8
0000000000495c70	bl	__Z20ResetContextMenuPagev
0000000000495c74	bl	__Z14App_InvalMenusv
0000000000495c78	ldr	x8, [x19, #0x2e8]
0000000000495c7c	cbz	x8, 0x495c8c
0000000000495c80	mov	x0, x19
0000000000495c84	mov	x1, #0x0
0000000000495c88	bl	__ZN12DocumentBase15UpdateObjectHitEP8CDObject
0000000000495c8c	add	x0, x19, #0x4d0
0000000000495c90	add	x20, x19, #0x4d8
0000000000495c94	ldr	x1, [x19, #0x4d8]
0000000000495c98	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000495c9c	str	x20, [x19, #0x4d0]
0000000000495ca0	str	xzr, [x19, #0x4e0]
0000000000495ca4	str	xzr, [x19, #0x4d8]
0000000000495ca8	add	x0, x19, #0x4e8
0000000000495cac	add	x20, x19, #0x4f0
0000000000495cb0	ldr	x1, [x19, #0x4f0]
0000000000495cb4	bl	__ZNSt3__16__treeINS_4pairIP8CDObjectiEENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000495cb8	str	x20, [x19, #0x4e8]
0000000000495cbc	str	xzr, [x19, #0x4f8]
0000000000495cc0	str	xzr, [x19, #0x4f0]
0000000000495cc4	ldp	x29, x30, [sp, #0x20]
0000000000495cc8	ldp	x20, x19, [sp, #0x10]
0000000000495ccc	add	sp, sp, #0x30
0000000000495cd0	ret
```

### `DocumentDesktop::InstallSavedUndo(SavedUndoRecord*)`

- **符号原名**：`__ZN15DocumentDesktop16InstallSavedUndoEP15SavedUndoRecord`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：47 行

```asm
0000000000495abc	stp	x24, x23, [sp, #-0x40]!
0000000000495ac0	stp	x22, x21, [sp, #0x10]
0000000000495ac4	stp	x20, x19, [sp, #0x20]
0000000000495ac8	stp	x29, x30, [sp, #0x30]
0000000000495acc	add	x29, sp, #0x30
0000000000495ad0	mov	x20, x1
0000000000495ad4	mov	x19, x0
0000000000495ad8	bl	__ZN12DocumentBase16InstallSavedUndoEP15SavedUndoRecord
0000000000495adc	cbz	x20, 0x495b64
0000000000495ae0	mov	w0, #0x1d
0000000000495ae4	bl	__Z18IsFeatureAvailable7Feature
0000000000495ae8	cbz	w0, 0x495b64
0000000000495aec	ldr	w8, [x20, #0x78]
0000000000495af0	tbnz	w8, #0x1f, 0x495b64
0000000000495af4	ldr	w9, [x19, #0x2f8]
0000000000495af8	cmp	w8, w9
0000000000495afc	b.eq	0x495b64
0000000000495b00	ldp	x23, x24, [x20, #0x8]
0000000000495b04	adrp	x21, 510 ; 0x693000
0000000000495b08	add	x21, x21, #0xd78
0000000000495b0c	adrp	x22, 488 ; 0x67d000
0000000000495b10	add	x22, x22, #0xb0
0000000000495b14	cmp	x23, x24
0000000000495b18	b.eq	0x495b40
0000000000495b1c	ldr	x0, [x23]
0000000000495b20	cbz	x0, 0x495b34
0000000000495b24	mov	x1, x21
0000000000495b28	mov	x2, x22
0000000000495b2c	mov	x3, #0x0
0000000000495b30	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000495b34	add	x23, x23, #0x8
0000000000495b38	cbz	x0, 0x495b14
0000000000495b3c	b	0x495b64
0000000000495b40	ldrb	w21, [x19, #0x270]
0000000000495b44	mov	w8, #0x1
0000000000495b48	strb	w8, [x19, #0x270]
0000000000495b4c	mov	x0, x19
0000000000495b50	bl	__ZN12DocumentBase27GetPlatformSpecificDocumentEv
0000000000495b54	ldr	w1, [x20, #0x78]
0000000000495b58	bl	__Z14SelectTemplateP11DocumentMaci
0000000000495b5c	cbnz	w21, 0x495b64
0000000000495b60	strb	wzr, [x19, #0x270]
0000000000495b64	ldp	x29, x30, [sp, #0x30]
0000000000495b68	ldp	x20, x19, [sp, #0x20]
0000000000495b6c	ldp	x22, x21, [sp, #0x10]
0000000000495b70	ldp	x24, x23, [sp], #0x40
0000000000495b74	ret
```

### `DocumentDesktop::DocumentDesktop(DocViewType)`

- **符号原名**：`__ZN15DocumentDesktopC2E11DocViewType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
0000000000495534	sub	sp, sp, #0x30
0000000000495538	stp	x20, x19, [sp, #0x10]
000000000049553c	stp	x29, x30, [sp, #0x20]
0000000000495540	add	x29, sp, #0x20
0000000000495544	mov	x19, x0
0000000000495548	bl	__ZN12DocumentBaseC2E11DocViewType
000000000049554c	adrp	x8, 533 ; 0x6aa000
0000000000495550	add	x8, x8, #0x528
0000000000495554	str	x8, [x0]
0000000000495558	add	x0, x0, #0x4b8
000000000049555c	add	x1, sp, #0x8
0000000000495560	mov	x2, sp
0000000000495564	bl	__ZN5boost8signals26signalIFvvENS0_19optional_last_valueIvEEiNSt3__14lessIiEENS_8functionIS2_EENS8_IFvRKNS0_10connectionEEEENS0_5mutexEEC2ERKS4_RKS7_
0000000000495568	add	x8, x19, #0x4d8
000000000049556c	str	xzr, [x19, #0x4e0]
0000000000495570	str	xzr, [x19, #0x4d8]
0000000000495574	str	x8, [x19, #0x4d0]
0000000000495578	add	x8, x19, #0x4f0
000000000049557c	str	xzr, [x19, #0x4f8]
0000000000495580	str	xzr, [x19, #0x4f0]
0000000000495584	str	x8, [x19, #0x4e8]
0000000000495588	strb	wzr, [x19, #0x500]
000000000049558c	mov	x0, x19
0000000000495590	ldp	x29, x30, [sp, #0x20]
0000000000495594	ldp	x20, x19, [sp, #0x10]
0000000000495598	add	sp, sp, #0x30
000000000049559c	ret
00000000004955a0	mov	x20, x0
00000000004955a4	mov	x0, x19
00000000004955a8	bl	__ZN12DocumentBaseD2Ev
00000000004955ac	mov	x0, x20
00000000004955b0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentDesktop::GetAssociatedGUIContext() const`

- **符号原名**：`__ZNK15DocumentDesktop23GetAssociatedGUIContextEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：31 行

```asm
0000000000495980	sub	sp, sp, #0x40
0000000000495984	stp	x20, x19, [sp, #0x20]
0000000000495988	stp	x29, x30, [sp, #0x30]
000000000049598c	add	x29, sp, #0x30
0000000000495990	mov	x19, x8
0000000000495994	stp	xzr, xzr, [x8]
0000000000495998	bl	__ZN14ToolbarContext7Context11SHasContextEv
000000000049599c	cbz	w0, 0x4959d4
00000000004959a0	mov	x20, sp
00000000004959a4	mov	x8, sp
00000000004959a8	bl	__ZN14ToolbarContext7Context18SGetCurrentContextEv
00000000004959ac	add	x8, sp, #0x10
00000000004959b0	add	x0, x8, #0x8
00000000004959b4	add	x20, x20, #0x8
00000000004959b8	ldp	x8, x9, [sp]
00000000004959bc	stp	xzr, xzr, [sp]
00000000004959c0	stp	xzr, xzr, [sp, #0x10]
00000000004959c4	stp	x8, x9, [x19]
00000000004959c8	bl	__ZN5boost6detail12shared_countD2Ev
00000000004959cc	mov	x0, x20
00000000004959d0	bl	__ZN5boost6detail12shared_countD2Ev
00000000004959d4	ldp	x29, x30, [sp, #0x30]
00000000004959d8	ldp	x20, x19, [sp, #0x20]
00000000004959dc	add	sp, sp, #0x40
00000000004959e0	ret
00000000004959e4	b	0x4959e8
00000000004959e8	mov	x20, x0
00000000004959ec	add	x0, x19, #0x8
00000000004959f0	bl	__ZN5boost6detail12shared_countD2Ev
00000000004959f4	mov	x0, x20
00000000004959f8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentDesktop::SetCurFile(CwFile const*)`

- **符号原名**：`__ZN15DocumentDesktop10SetCurFileEPK6CwFile`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
00000000004959fc	stp	x20, x19, [sp, #-0x20]!
0000000000495a00	stp	x29, x30, [sp, #0x10]
0000000000495a04	add	x29, sp, #0x10
0000000000495a08	mov	x19, x1
0000000000495a0c	mov	x20, x0
0000000000495a10	bl	__ZNK12DocumentBase7GetFileEv
0000000000495a14	cmp	x0, x19
0000000000495a18	b.eq	0x495a54
0000000000495a1c	mov	x0, x20
0000000000495a20	bl	__ZNK12DocumentBase7GetFileEv
0000000000495a24	cbz	x0, 0x495a54
0000000000495a28	mov	x0, x20
0000000000495a2c	bl	__ZNK12DocumentBase7GetFileEv
0000000000495a30	bl	__ZNK13FileInterface6IsOpenEv
0000000000495a34	cbz	w0, 0x495a54
0000000000495a38	mov	x0, x20
0000000000495a3c	bl	__ZNK12DocumentBase7GetFileEv
0000000000495a40	bl	__ZN13FileInterface5CloseEv
0000000000495a44	mov	x1, x0
0000000000495a48	mov	w0, #0x0
0000000000495a4c	mov	x2, #0x0
0000000000495a50	bl	__Z8ErrCheckssPK12DocumentBase
0000000000495a54	mov	x0, x20
0000000000495a58	mov	x1, x19
0000000000495a5c	ldp	x29, x30, [sp, #0x10]
0000000000495a60	ldp	x20, x19, [sp], #0x20
0000000000495a64	b	__ZN12DocumentBase10SetCurFileEPK6CwFile
```

### `DocumentDesktop::~DocumentDesktop()`

- **符号原名**：`__ZN15DocumentDesktopD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
00000000002befe8	stp	x20, x19, [sp, #-0x20]!
00000000002befec	stp	x29, x30, [sp, #0x10]
00000000002beff0	add	x29, sp, #0x10
00000000002beff4	mov	x19, x0
00000000002beff8	adrp	x8, 1004 ; 0x6aa000
00000000002beffc	add	x8, x8, #0x518
00000000002bf000	add	x8, x8, #0x10
00000000002bf004	str	x8, [x0]
00000000002bf008	add	x0, x0, #0x4e8
00000000002bf00c	ldr	x1, [x19, #0x4f0]
00000000002bf010	bl	__ZNSt3__16__treeINS_4pairIP8CDObjectiEENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000002bf014	add	x0, x19, #0x4d0
00000000002bf018	ldr	x1, [x19, #0x4d8]
00000000002bf01c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002bf020	adrp	x8, 967 ; 0x686000
00000000002bf024	add	x8, x8, #0x8c8
00000000002bf028	add	x8, x8, #0x10
00000000002bf02c	str	x8, [x19, #0x4b8]
00000000002bf030	add	x0, x19, #0x4c8
00000000002bf034	bl	__ZN5boost6detail12shared_countD2Ev
00000000002bf038	mov	x0, x19
00000000002bf03c	ldp	x29, x30, [sp, #0x10]
00000000002bf040	ldp	x20, x19, [sp], #0x20
00000000002bf044	b	__ZN12DocumentBaseD2Ev
```

### `DocumentDesktop::BeginContextMenu(CDObjectSet<CDObject>&, std::__1::set<std::__1::pair<CDObject*, int>, std::__1::less<std::__1::pair<CDObject*, int>>, std::__1::allocator<std::__1::pair<CDObject*, int>>>&)`

- **符号原名**：`__ZN15DocumentDesktop16BeginContextMenuER11CDObjectSetI8CDObjectERNSt3__13setINS4_4pairIPS1_iEENS4_4lessIS8_EENS4_9allocatorIS8_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
0000000000495b78	stp	x20, x19, [sp, #-0x20]!
0000000000495b7c	stp	x29, x30, [sp, #0x10]
0000000000495b80	add	x29, sp, #0x10
0000000000495b84	mov	x19, x2
0000000000495b88	mov	x20, x0
0000000000495b8c	mov	w8, #0x1
0000000000495b90	strb	w8, [x0, #0x500]
0000000000495b94	add	x0, x0, #0x4d0
0000000000495b98	cmp	x0, x1
0000000000495b9c	b.eq	0x495bac
0000000000495ba0	mov	x2, x1
0000000000495ba4	ldr	x1, [x2], #0x8
0000000000495ba8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
0000000000495bac	add	x0, x20, #0x4e8
0000000000495bb0	cmp	x0, x19
0000000000495bb4	b.eq	0x495bcc
0000000000495bb8	ldr	x1, [x19], #0x8
0000000000495bbc	mov	x2, x19
0000000000495bc0	ldp	x29, x30, [sp, #0x10]
0000000000495bc4	ldp	x20, x19, [sp], #0x20
0000000000495bc8	b	__ZNSt3__16__treeINS_4pairIP8CDObjectiEENS_4lessIS4_EENS_9allocatorIS4_EEE14__assign_multiINS_21__tree_const_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEEEvT_SH_
0000000000495bcc	ldp	x29, x30, [sp, #0x10]
0000000000495bd0	ldp	x20, x19, [sp], #0x20
0000000000495bd4	ret
```

### `DocumentDesktop::~DocumentDesktop()`

- **符号原名**：`__ZN15DocumentDesktopD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
0000000000495d60	stp	x20, x19, [sp, #-0x20]!
0000000000495d64	stp	x29, x30, [sp, #0x10]
0000000000495d68	add	x29, sp, #0x10
0000000000495d6c	mov	x19, x0
0000000000495d70	adrp	x8, 533 ; 0x6aa000
0000000000495d74	add	x8, x8, #0x528
0000000000495d78	str	x8, [x0]
0000000000495d7c	add	x0, x0, #0x4e8
0000000000495d80	ldr	x1, [x19, #0x4f0]
0000000000495d84	bl	__ZNSt3__16__treeINS_4pairIP8CDObjectiEENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000495d88	add	x0, x19, #0x4d0
0000000000495d8c	ldr	x1, [x19, #0x4d8]
0000000000495d90	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000495d94	adrp	x8, 497 ; 0x686000
0000000000495d98	add	x8, x8, #0x8c8
0000000000495d9c	add	x8, x8, #0x10
0000000000495da0	str	x8, [x19, #0x4b8]
0000000000495da4	add	x0, x19, #0x4c8
0000000000495da8	bl	__ZN5boost6detail12shared_countD2Ev
0000000000495dac	mov	x0, x19
0000000000495db0	bl	__ZN12DocumentBaseD2Ev
0000000000495db4	ldp	x29, x30, [sp, #0x10]
0000000000495db8	ldp	x20, x19, [sp], #0x20
0000000000495dbc	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `DocumentDesktop::~DocumentDesktop()`

- **符号原名**：`__ZN15DocumentDesktopD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
0000000000495d04	stp	x20, x19, [sp, #-0x20]!
0000000000495d08	stp	x29, x30, [sp, #0x10]
0000000000495d0c	add	x29, sp, #0x10
0000000000495d10	mov	x19, x0
0000000000495d14	adrp	x8, 533 ; 0x6aa000
0000000000495d18	add	x8, x8, #0x528
0000000000495d1c	str	x8, [x0]
0000000000495d20	add	x0, x0, #0x4e8
0000000000495d24	ldr	x1, [x19, #0x4f0]
0000000000495d28	bl	__ZNSt3__16__treeINS_4pairIP8CDObjectiEENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000495d2c	add	x0, x19, #0x4d0
0000000000495d30	ldr	x1, [x19, #0x4d8]
0000000000495d34	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000495d38	adrp	x8, 497 ; 0x686000
0000000000495d3c	add	x8, x8, #0x8c8
0000000000495d40	add	x8, x8, #0x10
0000000000495d44	str	x8, [x19, #0x4b8]
0000000000495d48	add	x0, x19, #0x4c8
0000000000495d4c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000495d50	mov	x0, x19
0000000000495d54	ldp	x29, x30, [sp, #0x10]
0000000000495d58	ldp	x20, x19, [sp], #0x20
0000000000495d5c	b	__ZN12DocumentBaseD2Ev
```

### `DocumentDesktop::ModifiedRect(cs::RectTemplate<int> const&)`

- **符号原名**：`__ZN15DocumentDesktop12ModifiedRectERKN2cs12RectTemplateIiEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
0000000000495a68	stp	x20, x19, [sp, #-0x20]!
0000000000495a6c	stp	x29, x30, [sp, #0x10]
0000000000495a70	add	x29, sp, #0x10
0000000000495a74	mov	x19, x0
0000000000495a78	bl	__ZN12DocumentBase12ModifiedRectERKN2cs12RectTemplateIiEE
0000000000495a7c	mov	w0, #0x1d
0000000000495a80	bl	__Z18IsFeatureAvailable7Feature
0000000000495a84	cbz	w0, 0x495ab0
0000000000495a88	ldr	x8, [x19]
0000000000495a8c	ldr	x8, [x8, #0x1d8]
0000000000495a90	mov	x0, x19
0000000000495a94	blr	x8
0000000000495a98	cbz	w0, 0x495ab0
0000000000495a9c	mov	x0, x19
0000000000495aa0	bl	__ZN12DocumentBase11GetMainPageEv
0000000000495aa4	ldp	x29, x30, [sp, #0x10]
0000000000495aa8	ldp	x20, x19, [sp], #0x20
0000000000495aac	b	__Z13InvalTemplateR4Page
0000000000495ab0	ldp	x29, x30, [sp, #0x10]
0000000000495ab4	ldp	x20, x19, [sp], #0x20
0000000000495ab8	ret
```

### `DocumentDesktop::SetSelectedToolAndSubType(ToolID, short)`

- **符号原名**：`__ZN15DocumentDesktop25SetSelectedToolAndSubTypeE6ToolIDs`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
000000000049593c	stp	x20, x19, [sp, #-0x20]!
0000000000495940	stp	x29, x30, [sp, #0x10]
0000000000495944	add	x29, sp, #0x10
0000000000495948	mov	x19, x2
000000000049594c	mov	x20, x1
0000000000495950	bl	__ZN12DocumentBase27GetPlatformSpecificDocumentEv
0000000000495954	mov	x1, x20
0000000000495958	mov	x2, x19
000000000049595c	mov	w3, #0x0
0000000000495960	ldp	x29, x30, [sp, #0x10]
0000000000495964	ldp	x20, x19, [sp], #0x20
0000000000495968	b	__ZN9CdToolBar13SelectNewToolEP11DocumentMac6ToolIDsb
```

### `DocumentDesktop::SIsDocumentAssociatedWithWindow(DocumentBase const*, void*)`

- **符号原名**：`__ZN15DocumentDesktop31SIsDocumentAssociatedWithWindowEPK12DocumentBasePv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
0000000000495cd4	stp	x20, x19, [sp, #-0x20]!
0000000000495cd8	stp	x29, x30, [sp, #0x10]
0000000000495cdc	add	x29, sp, #0x10
0000000000495ce0	mov	x19, x1
0000000000495ce4	cbz	x0, 0x495cec
0000000000495ce8	bl	__ZNK12DocumentBase9GetWindowEv
0000000000495cec	cmp	x0, #0x0
0000000000495cf0	ccmp	x0, x19, #0x0, ne
0000000000495cf4	cset	w0, eq
0000000000495cf8	ldp	x29, x30, [sp, #0x10]
0000000000495cfc	ldp	x20, x19, [sp], #0x20
0000000000495d00	ret
```

