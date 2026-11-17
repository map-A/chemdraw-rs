# 类反汇编规范：`FileImporter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：16

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `FileImporter::~FileImporter()` | 1 | Trivial/Inline |
| `FileImporter::~FileImporter()` | 1 | Trivial/Inline |
| `FileImporter::~FileImporter()` | 1 | Trivial/Inline |
| `FileImporter::ImportOptions::ImportOptions()` | 6 | Medium |
| `FileImporter::ImportOptions::ImportOptions()` | 6 | Medium |
| `FileImporter::ImportOptions::WillSelectImportedObjects() const` | 2 | Trivial/Inline |
| `FileImporter::ImportOptions::SetSelectImportedObjects(bool)` | 2 | Trivial/Inline |
| `FileImporter::ImportOptions::GetPastePreference() const` | 2 | Trivial/Inline |
| `FileImporter::ImportOptions::SetPastePreference(PastePreference)` | 2 | Trivial/Inline |
| `FileImporter::ImportOptions::GetTopMargin() const` | 2 | Trivial/Inline |
| `FileImporter::ImportOptions::SetTopMargin(double)` | 2 | Trivial/Inline |
| `FileImporter::ImportOptions::GetLeftMargin() const` | 2 | Trivial/Inline |
| `FileImporter::ImportOptions::SetLeftMargin(double)` | 2 | Trivial/Inline |
| `FileImporter::ImportRecord(FileReaderWriter::FileReaderWriterRecord const&, Page&, FileImporter::ImportOptions const&)` | 181 | Complex |
| `FileImporter::ImportRecords(std::__1::vector<FileReaderWriter::FileReaderWriterRecord, std::__1::allocator<FileReaderWriter::FileReaderWriterRecord>> const&, Page&, FileImporter::ImportOptions const&, std::__1::function<bool (FileImporter::ImportCallbackArgs const&)>)` | 190 | Complex |
| `FileImporter::ImportOptions::GetEnhancedStereoChemistryPreference()` | 24 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `FileImporter::ImportRecords(std::__1::vector<FileReaderWriter::FileReaderWriterRecord, std::__1::allocator<FileReaderWriter::FileReaderWriterRecord>> const&, Page&, FileImporter::ImportOptions const&, std::__1::function<bool (FileImporter::ImportCallbackArgs const&)>)`

- **符号原名**：`__ZN12FileImporter13ImportRecordsERKNSt3__16vectorIN16FileReaderWriter22FileReaderWriterRecordENS0_9allocatorIS3_EEEER4PageRKNS_13ImportOptionsENS0_8functionIFbRKNS_18ImportCallbackArgsEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：190 行

```asm
00000000001d97d4	stp	x28, x27, [sp, #-0x60]!
00000000001d97d8	stp	x26, x25, [sp, #0x10]
00000000001d97dc	stp	x24, x23, [sp, #0x20]
00000000001d97e0	stp	x22, x21, [sp, #0x30]
00000000001d97e4	stp	x20, x19, [sp, #0x40]
00000000001d97e8	stp	x29, x30, [sp, #0x50]
00000000001d97ec	add	x29, sp, #0x50
00000000001d97f0	sub	sp, sp, #0x2b0
00000000001d97f4	stp	x0, x3, [sp, #0x10]
00000000001d97f8	ldp	x8, x9, [x1]
00000000001d97fc	cmp	x8, x9
00000000001d9800	b.eq	0x1d9a28
00000000001d9804	mov	x20, x4
00000000001d9808	mov	x19, x2
00000000001d980c	mov	x22, x1
00000000001d9810	add	x0, x2, #0x518
00000000001d9814	ldr	x8, [x2, #0x518]
00000000001d9818	ldr	x8, [x8, #0xf8]
00000000001d981c	str	x0, [sp, #0x8]
00000000001d9820	blr	x8
00000000001d9824	ldr	x1, [x19, #0x570]
00000000001d9828	sub	x0, x29, #0x70
00000000001d982c	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000001d9830	ldp	x8, x28, [x22]
00000000001d9834	cmp	x8, x28
00000000001d9838	b.eq	0x1d9978
00000000001d983c	add	x9, sp, #0x20
00000000001d9840	add	x25, x9, #0x10
00000000001d9844	add	x26, x8, #0x10
00000000001d9848	mov	w24, #0x64
00000000001d984c	mov	x21, x26
00000000001d9850	ldr	x8, [x21, #-0x10]!
00000000001d9854	str	x8, [sp, #0x20]
00000000001d9858	ldr	x8, [x21, #0x8]
00000000001d985c	str	x8, [sp, #0x28]
00000000001d9860	cbz	x8, 0x1d9870
00000000001d9864	add	x8, x8, #0x8
00000000001d9868	mov	w9, #0x1
00000000001d986c	ldadd	x9, x8, [x8]
00000000001d9870	mov	x0, x25
00000000001d9874	mov	x1, x26
00000000001d9878	bl	__ZNSt3__13mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES6_NS_4lessIS6_EENS4_INS_4pairIKS6_S6_EEEEEC2B8ue170006ERKSD_
00000000001d987c	ldp	x23, x27, [sp, #0x20]
00000000001d9880	cbz	x27, 0x1d989c
00000000001d9884	add	x8, x27, #0x8
00000000001d9888	mov	w9, #0x1
00000000001d988c	ldadd	x9, x9, [x8]
00000000001d9890	mov	x9, #-0x1
00000000001d9894	ldaddal	x9, x8, [x8]
00000000001d9898	cbz	x8, 0x1d9958
00000000001d989c	cbz	x23, 0x1d98b0
00000000001d98a0	add	x1, sp, #0x20
00000000001d98a4	ldp	x0, x3, [sp, #0x10]
00000000001d98a8	mov	x2, x19
00000000001d98ac	bl	__ZN12FileImporter12ImportRecordERKN16FileReaderWriter22FileReaderWriterRecordER4PageRKNS_13ImportOptionsE
00000000001d98b0	ldr	x0, [x20, #0x18]
00000000001d98b4	cbz	x0, 0x1d98f0
00000000001d98b8	mov	w8, w24
00000000001d98bc	ldp	x10, x9, [x22]
00000000001d98c0	sub	x9, x9, x10
00000000001d98c4	asr	x9, x9, #3
00000000001d98c8	mov	x10, #-0x3333333333333334
00000000001d98cc	movk	x10, #0xcccd
00000000001d98d0	mul	x9, x9, x10
00000000001d98d4	udiv	x8, x8, x9
00000000001d98d8	stur	w8, [x29, #-0x88]
00000000001d98dc	ldr	x8, [x0]
00000000001d98e0	ldr	x8, [x8, #0x30]
00000000001d98e4	sub	x1, x29, #0x88
00000000001d98e8	blr	x8
00000000001d98ec	tbz	w0, #0x0, 0x1d98f8
00000000001d98f0	mov	w23, #0x0
00000000001d98f4	b	0x1d98fc
00000000001d98f8	mov	w23, #0x1
00000000001d98fc	ldr	x1, [sp, #0x38]
00000000001d9900	mov	x0, x25
00000000001d9904	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000001d9908	ldr	x27, [sp, #0x28]
00000000001d990c	cbz	x27, 0x1d9938
00000000001d9910	add	x8, x27, #0x8
00000000001d9914	mov	x9, #-0x1
00000000001d9918	ldaddal	x9, x8, [x8]
00000000001d991c	cbnz	x8, 0x1d9938
00000000001d9920	ldr	x8, [x27]
00000000001d9924	ldr	x8, [x8, #0x10]
00000000001d9928	mov	x0, x27
00000000001d992c	blr	x8
00000000001d9930	mov	x0, x27
00000000001d9934	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
00000000001d9938	add	x8, x21, #0x28
00000000001d993c	cmp	x8, x28
00000000001d9940	cset	w8, eq
00000000001d9944	orr	w8, w23, w8
00000000001d9948	add	w24, w24, #0x64
00000000001d994c	add	x26, x26, #0x28
00000000001d9950	tbz	w8, #0x0, 0x1d984c
00000000001d9954	b	0x1d9978
00000000001d9958	ldr	x8, [x27]
00000000001d995c	ldr	x8, [x8, #0x10]
00000000001d9960	mov	x0, x27
00000000001d9964	blr	x8
00000000001d9968	mov	x0, x27
00000000001d996c	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
00000000001d9970	cbnz	x23, 0x1d98a0
00000000001d9974	b	0x1d98b0
00000000001d9978	ldr	x0, [sp, #0x8]
00000000001d997c	ldr	x8, [x0]
00000000001d9980	ldr	x8, [x8, #0xf8]
00000000001d9984	blr	x8
00000000001d9988	ldr	x1, [x19, #0x570]
00000000001d998c	sub	x0, x29, #0x88
00000000001d9990	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000001d9994	sub	x0, x29, #0x88
00000000001d9998	sub	x1, x29, #0x70
00000000001d999c	bl	0x573688 ; symbol stub for: __ZN11CDObjectSetI8CDObjectE8SubtractERKS1_
00000000001d99a0	add	x0, sp, #0x20
00000000001d99a4	sub	x2, x29, #0x88
00000000001d99a8	mov	x1, x19
00000000001d99ac	mov	w3, #0x0
00000000001d99b0	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
00000000001d99b4	ldr	x0, [x19, #0x8]
00000000001d99b8	add	x19, sp, #0x20
00000000001d99bc	add	x1, sp, #0x20
00000000001d99c0	mov	w2, #0x1
00000000001d99c4	mov	w3, #0x0
00000000001d99c8	bl	__ZN12DocumentBase29MaybeRepositionOffpageObjectsERK11CdSelectionbb
00000000001d99cc	adrp	x8, 1190 ; 0x67f000
00000000001d99d0	add	x8, x8, #0x120
00000000001d99d4	add	x8, x8, #0x10
00000000001d99d8	str	x8, [sp, #0x20]
00000000001d99dc	add	x0, x19, #0x238
00000000001d99e0	ldr	x1, [sp, #0x260]
00000000001d99e4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001d99e8	add	x0, sp, #0x20
00000000001d99ec	bl	__ZN11CdSelectionD2Ev
00000000001d99f0	ldur	x1, [x29, #-0x80]
00000000001d99f4	sub	x0, x29, #0x88
00000000001d99f8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001d99fc	ldur	x1, [x29, #-0x68]
00000000001d9a00	sub	x0, x29, #0x70
00000000001d9a04	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001d9a08	add	sp, sp, #0x2b0
00000000001d9a0c	ldp	x29, x30, [sp, #0x50]
00000000001d9a10	ldp	x20, x19, [sp, #0x40]
00000000001d9a14	ldp	x22, x21, [sp, #0x30]
00000000001d9a18	ldp	x24, x23, [sp, #0x20]
00000000001d9a1c	ldp	x26, x25, [sp, #0x10]
00000000001d9a20	ldp	x28, x27, [sp], #0x60
00000000001d9a24	ret
00000000001d9a28	mov	w0, #0x10
00000000001d9a2c	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000001d9a30	mov	x20, x0
00000000001d9a34	adrp	x1, 1097 ; 0x622000
00000000001d9a38	add	x1, x1, #0x6e9 ; literal pool for: "The file is empty or does not have any valid records"
00000000001d9a3c	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000001d9a40	adrp	x1, 1185 ; 0x67a000
00000000001d9a44	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
00000000001d9a48	adrp	x2, 1185 ; 0x67a000
00000000001d9a4c	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000001d9a50	mov	x0, x20
00000000001d9a54	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000001d9a58	mov	x19, x0
00000000001d9a5c	mov	x0, x20
00000000001d9a60	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000001d9a64	b	0x1d9ac4
00000000001d9a68	mov	x19, x0
00000000001d9a6c	add	x0, sp, #0x20
00000000001d9a70	bl	__ZN14CdSetSelectionD1Ev
00000000001d9a74	b	0x1d9a80
00000000001d9a78	b	0x1d9a7c
00000000001d9a7c	mov	x19, x0
00000000001d9a80	ldur	x1, [x29, #-0x80]
00000000001d9a84	sub	x0, x29, #0x88
00000000001d9a88	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001d9a8c	b	0x1d9ab8
00000000001d9a90	mov	x19, x0
00000000001d9a94	b	0x1d9ab8
00000000001d9a98	b	0x1d9a9c
00000000001d9a9c	mov	x19, x0
00000000001d9aa0	add	x0, sp, #0x20
00000000001d9aa4	bl	__ZN16FileReaderWriter22FileReaderWriterRecordD1Ev
00000000001d9aa8	b	0x1d9ab8
00000000001d9aac	mov	x19, x0
00000000001d9ab0	add	x0, sp, #0x20
00000000001d9ab4	bl	__ZNSt3__110shared_ptrI9CDXObjectED2B8ue170006Ev
00000000001d9ab8	ldur	x1, [x29, #-0x68]
00000000001d9abc	sub	x0, x29, #0x70
00000000001d9ac0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001d9ac4	mov	x0, x19
00000000001d9ac8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FileImporter::ImportRecord(FileReaderWriter::FileReaderWriterRecord const&, Page&, FileImporter::ImportOptions const&)`

- **符号原名**：`__ZN12FileImporter12ImportRecordERKN16FileReaderWriter22FileReaderWriterRecordER4PageRKNS_13ImportOptionsE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：181 行

```asm
00000000001d9500	stp	x24, x23, [sp, #-0x40]!
00000000001d9504	stp	x22, x21, [sp, #0x10]
00000000001d9508	stp	x20, x19, [sp, #0x20]
00000000001d950c	stp	x29, x30, [sp, #0x30]
00000000001d9510	add	x29, sp, #0x30
00000000001d9514	sub	sp, sp, #0x2e0
00000000001d9518	mov	x22, x3
00000000001d951c	mov	x20, x2
00000000001d9520	mov	x19, x1
00000000001d9524	mov	x23, x0
00000000001d9528	add	x21, x2, #0x518
00000000001d952c	ldr	x8, [x2, #0x518]
00000000001d9530	ldr	x8, [x8, #0xf8]
00000000001d9534	mov	x0, x21
00000000001d9538	blr	x8
00000000001d953c	ldr	x1, [x20, #0x570]
00000000001d9540	sub	x0, x29, #0x48
00000000001d9544	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000001d9548	sub	x0, x29, #0x88
00000000001d954c	mov	x1, x20
00000000001d9550	bl	__ZN17CDXDocumentMergerC1ER4Page
00000000001d9554	sub	x0, x29, #0x88
00000000001d9558	mov	w1, #0x1
00000000001d955c	bl	__ZN17CDXDocumentMerger12SetAlignmentENS_9AlignmentE
00000000001d9560	ldr	w1, [x22, #0x14]
00000000001d9564	sub	x0, x29, #0x88
00000000001d9568	bl	__ZN17CDXDocumentMerger18SetPastePreferenceE15PastePreference
00000000001d956c	ldrb	w1, [x22, #0x10]
00000000001d9570	sub	x0, x29, #0x88
00000000001d9574	bl	__ZN17CDXDocumentMerger22SetSelectMergedObjectsEb
00000000001d9578	ldr	x8, [x23]
00000000001d957c	ldr	x9, [x8, #0x10]
00000000001d9580	mov	x8, sp
00000000001d9584	mov	x0, x23
00000000001d9588	blr	x9
00000000001d958c	ldr	x8, [sp]
00000000001d9590	ldrsb	w9, [x8, #0x17]
00000000001d9594	tbnz	w9, #0x1f, 0x1d95ac
00000000001d9598	ldr	q0, [x8]
00000000001d959c	ldr	x8, [x8, #0x10]
00000000001d95a0	stur	x8, [x29, #-0x90]
00000000001d95a4	stur	q0, [x29, #-0xa0]
00000000001d95a8	b	0x1d95b8
00000000001d95ac	ldp	x1, x2, [x8]
00000000001d95b0	sub	x0, x29, #0xa0
00000000001d95b4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001d95b8	sub	x0, x29, #0x88
00000000001d95bc	sub	x1, x29, #0xa0
00000000001d95c0	bl	__ZN17CDXDocumentMerger17SetSourceMimeTypeENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001d95c4	ldursb	w8, [x29, #-0x89]
00000000001d95c8	tbz	w8, #0x1f, 0x1d95d4
00000000001d95cc	ldur	x0, [x29, #-0xa0]
00000000001d95d0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001d95d4	mov	x8, sp
00000000001d95d8	stur	x8, [x29, #-0xb8]
00000000001d95dc	sub	x0, x29, #0xb8
00000000001d95e0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000001d95e4	ldr	d0, [x22]
00000000001d95e8	sub	x0, x29, #0x88
00000000001d95ec	bl	__ZN17CDXDocumentMerger12SetTopMarginEd
00000000001d95f0	ldr	d0, [x22, #0x8]
00000000001d95f4	sub	x0, x29, #0x88
00000000001d95f8	bl	__ZN17CDXDocumentMerger13SetLeftMarginEd
00000000001d95fc	ldp	x0, x22, [x19]
00000000001d9600	cbz	x22, 0x1d9610
00000000001d9604	add	x8, x22, #0x8
00000000001d9608	mov	w9, #0x1
00000000001d960c	ldadd	x9, x8, [x8]
00000000001d9610	cbz	x0, 0x1d9638
00000000001d9614	adrp	x1, 1185 ; 0x67a000
00000000001d9618	ldr	x1, [x1, #0x8e8] ; literal pool symbol address: __ZTI9CDXObject
00000000001d961c	adrp	x2, 1185 ; 0x67a000
00000000001d9620	ldr	x2, [x2, #0x748] ; literal pool symbol address: __ZTI11CDXDocument
00000000001d9624	mov	x3, #0x0
00000000001d9628	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000001d962c	mov	x23, x0
00000000001d9630	cbnz	x22, 0x1d9640
00000000001d9634	b	0x1d9668
00000000001d9638	mov	x23, #0x0
00000000001d963c	cbz	x22, 0x1d9668
00000000001d9640	add	x8, x22, #0x8
00000000001d9644	mov	x9, #-0x1
00000000001d9648	ldaddal	x9, x8, [x8]
00000000001d964c	cbnz	x8, 0x1d9668
00000000001d9650	ldr	x8, [x22]
00000000001d9654	ldr	x8, [x8, #0x10]
00000000001d9658	mov	x0, x22
00000000001d965c	blr	x8
00000000001d9660	mov	x0, x22
00000000001d9664	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
00000000001d9668	sub	x0, x29, #0x88
00000000001d966c	mov	x1, x23
00000000001d9670	bl	__ZNK17CDXDocumentMerger5MergeERK11CDXDocument
00000000001d9674	ldr	x8, [x21]
00000000001d9678	ldr	x8, [x8, #0xf8]
00000000001d967c	mov	x0, x21
00000000001d9680	blr	x8
00000000001d9684	ldr	x1, [x20, #0x570]
00000000001d9688	sub	x0, x29, #0xb8
00000000001d968c	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000001d9690	sub	x0, x29, #0xb8
00000000001d9694	sub	x1, x29, #0x48
00000000001d9698	bl	0x573688 ; symbol stub for: __ZN11CDObjectSetI8CDObjectE8SubtractERKS1_
00000000001d969c	mov	x0, sp
00000000001d96a0	sub	x2, x29, #0xb8
00000000001d96a4	mov	x1, x20
00000000001d96a8	mov	w3, #0x0
00000000001d96ac	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
00000000001d96b0	mov	x0, sp
00000000001d96b4	bl	__ZNK11CdSelection22RefreshCachedFragmentsEv
00000000001d96b8	ldr	x8, [sp, #0xa0]
00000000001d96bc	ldr	x9, [x8, #0x10]
00000000001d96c0	cbz	x9, 0x1d96d4
00000000001d96c4	ldr	x8, [x8]
00000000001d96c8	ldr	x0, [x8, #0x20]
00000000001d96cc	add	x1, x19, #0x10
00000000001d96d0	bl	__ZN8CDObject14SetAnnotationsERKNSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES7_NS0_4lessIS7_EENS5_INS0_4pairIKS7_S7_EEEEEE
00000000001d96d4	adrp	x8, 1190 ; 0x67f000
00000000001d96d8	add	x8, x8, #0x120
00000000001d96dc	add	x8, x8, #0x10
00000000001d96e0	str	x8, [sp]
00000000001d96e4	mov	x8, sp
00000000001d96e8	add	x0, x8, #0x238
00000000001d96ec	ldr	x1, [sp, #0x240]
00000000001d96f0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001d96f4	mov	x0, sp
00000000001d96f8	bl	__ZN11CdSelectionD2Ev
00000000001d96fc	ldur	x1, [x29, #-0xb0]
00000000001d9700	sub	x0, x29, #0xb8
00000000001d9704	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001d9708	ldursb	w8, [x29, #-0x49]
00000000001d970c	tbz	w8, #0x1f, 0x1d9718
00000000001d9710	ldur	x0, [x29, #-0x60]
00000000001d9714	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001d9718	ldur	x1, [x29, #-0x40]
00000000001d971c	sub	x0, x29, #0x48
00000000001d9720	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001d9724	add	sp, sp, #0x2e0
00000000001d9728	ldp	x29, x30, [sp, #0x30]
00000000001d972c	ldp	x20, x19, [sp, #0x20]
00000000001d9730	ldp	x22, x21, [sp, #0x10]
00000000001d9734	ldp	x24, x23, [sp], #0x40
00000000001d9738	ret
00000000001d973c	mov	x19, x0
00000000001d9740	b	0x1d9788
00000000001d9744	b	0x1d9748
00000000001d9748	mov	x19, x0
00000000001d974c	mov	x0, sp
00000000001d9750	bl	__ZN14CdSetSelectionD1Ev
00000000001d9754	b	0x1d9760
00000000001d9758	b	0x1d975c
00000000001d975c	mov	x19, x0
00000000001d9760	ldur	x1, [x29, #-0xb0]
00000000001d9764	sub	x0, x29, #0xb8
00000000001d9768	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001d976c	b	0x1d97b0
00000000001d9770	b	0x1d97ac
00000000001d9774	mov	x19, x0
00000000001d9778	ldursb	w8, [x29, #-0x89]
00000000001d977c	tbz	w8, #0x1f, 0x1d9788
00000000001d9780	ldur	x0, [x29, #-0xa0]
00000000001d9784	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001d9788	mov	x8, sp
00000000001d978c	stur	x8, [x29, #-0xb8]
00000000001d9790	sub	x0, x29, #0xb8
00000000001d9794	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000001d9798	b	0x1d97b0
00000000001d979c	b	0x1d97ac
00000000001d97a0	mov	x19, x0
00000000001d97a4	b	0x1d97c0
00000000001d97a8	b	0x1d97ac
00000000001d97ac	mov	x19, x0
00000000001d97b0	ldursb	w8, [x29, #-0x49]
00000000001d97b4	tbz	w8, #0x1f, 0x1d97c0
00000000001d97b8	ldur	x0, [x29, #-0x60]
00000000001d97bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001d97c0	ldur	x1, [x29, #-0x40]
00000000001d97c4	sub	x0, x29, #0x48
00000000001d97c8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001d97cc	mov	x0, x19
00000000001d97d0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FileImporter::ImportOptions::GetEnhancedStereoChemistryPreference()`

- **符号原名**：`__ZN12FileImporter13ImportOptions36GetEnhancedStereoChemistryPreferenceEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
00000000001d9acc	stp	x20, x19, [sp, #-0x20]!
00000000001d9ad0	stp	x29, x30, [sp, #0x10]
00000000001d9ad4	add	x29, sp, #0x10
00000000001d9ad8	adrp	x0, 1091 ; 0x61c000
00000000001d9adc	add	x0, x0, #0x1b5 ; literal pool for: "IgnoreMDLChiralFlag"
00000000001d9ae0	bl	__Z11GetPrefBoolPKc
00000000001d9ae4	tbz	w0, #0x0, 0x1d9af0
00000000001d9ae8	mov	w0, #0x4
00000000001d9aec	b	0x1d9b20
00000000001d9af0	adrp	x0, 1091 ; 0x61c000
00000000001d9af4	add	x0, x0, #0x1f3 ; literal pool for: "showStereoflagsWhenOpeningMDLFormatFiles"
00000000001d9af8	bl	__Z11GetPrefBoolPKc
00000000001d9afc	mov	x19, x0
00000000001d9b00	adrp	x0, 1091 ; 0x61c000
00000000001d9b04	add	x0, x0, #0x1c9 ; literal pool for: "suppressSettingDefAbsESCForMDLFormatFiles"
00000000001d9b08	bl	__Z11GetPrefBoolPKc
00000000001d9b0c	cmp	w0, #0x0
00000000001d9b10	mov	w8, #0x2
00000000001d9b14	cinc	w8, w8, ne
00000000001d9b18	cmp	w19, #0x0
00000000001d9b1c	csel	w0, w0, w8, eq
00000000001d9b20	ldp	x29, x30, [sp, #0x10]
00000000001d9b24	ldp	x20, x19, [sp], #0x20
00000000001d9b28	ret
```

### `FileImporter::ImportOptions::ImportOptions()`

- **符号原名**：`__ZN12FileImporter13ImportOptionsC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
00000000001d9490	adrp	x8, 951 ; 0x590000
00000000001d9494	ldr	q0, [x8, #0x270]
00000000001d9498	str	q0, [x0]
00000000001d949c	strb	wzr, [x0, #0x10]
00000000001d94a0	str	wzr, [x0, #0x14]
00000000001d94a4	ret
```

### `FileImporter::ImportOptions::ImportOptions()`

- **符号原名**：`__ZN12FileImporter13ImportOptionsC1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
00000000001d94a8	adrp	x8, 951 ; 0x590000
00000000001d94ac	ldr	q0, [x8, #0x270]
00000000001d94b0	str	q0, [x0]
00000000001d94b4	strb	wzr, [x0, #0x10]
00000000001d94b8	str	wzr, [x0, #0x14]
00000000001d94bc	ret
```

