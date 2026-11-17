# 类反汇编规范：`MonomerImportReportDialogPresenter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：9

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MonomerImportReportDialogPresenter::MonomerImportReportDialogPresenter()` | 9 | Medium |
| `MonomerImportReportDialogPresenter::MonomerImportReportDialogPresenter()` | 9 | Medium |
| `MonomerImportReportDialogPresenter::GetDialogClassName() const` | 4 | Trivial/Inline |
| `MonomerImportReportDialogPresenter::GetReportMessage() const` | 9 | Medium |
| `MonomerImportReportDialogPresenter::OpenMonomerEditor() const` | 81 | Complex |
| `MonomerImportReportDialogPresenter::Import(DocumentBase&, MonomerImporter::ImportOption)` | 93 | Complex |
| `MonomerImportReportDialogPresenter::NotifyDocumentSpecificLibraryImported() const` | 36 | Complex |
| `MonomerImportReportDialogPresenter::~MonomerImportReportDialogPresenter()` | 1 | Trivial/Inline |
| `MonomerImportReportDialogPresenter::~MonomerImportReportDialogPresenter()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MonomerImportReportDialogPresenter::Import(DocumentBase&, MonomerImporter::ImportOption)`

- **符号原名**：`__ZN34MonomerImportReportDialogPresenter6ImportER12DocumentBaseN15MonomerImporter12ImportOptionE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：93 行

```asm
00000000003e0894	sub	sp, sp, #0x60
00000000003e0898	stp	x20, x19, [sp, #0x40]
00000000003e089c	stp	x29, x30, [sp, #0x50]
00000000003e08a0	add	x29, sp, #0x50
00000000003e08a4	mov	x20, x1
00000000003e08a8	mov	x19, x0
00000000003e08ac	add	x0, sp, #0x20
00000000003e08b0	mov	x1, x19
00000000003e08b4	bl	__ZN15MonomerImporterC1ER12DocumentBase
00000000003e08b8	str	w20, [sp, #0x28]
00000000003e08bc	add	x0, sp, #0x20
00000000003e08c0	bl	__ZN15MonomerImporter6ImportEv
00000000003e08c4	ldp	x9, x8, [sp, #0x30]
00000000003e08c8	ldr	w10, [x19, #0x328]
00000000003e08cc	neg	x9, x9
00000000003e08d0	cmp	w10, #0x2
00000000003e08d4	ccmp	x8, x9, #0x4, ne
00000000003e08d8	b.eq	0x3e09c4
00000000003e08dc	bl	__ZN17LocatableServiceTI20DialogDisplayServiceE7IsBoundEv
00000000003e08e0	cbz	w0, 0x3e09c4
00000000003e08e4	mov	w0, #0x28
00000000003e08e8	bl	0x5759bc ; symbol stub for: __Znwm
00000000003e08ec	mov	x20, x0
00000000003e08f0	bl	__ZN15DialogPresenterC2Ev
00000000003e08f4	adrp	x8, 708 ; 0x6a4000
00000000003e08f8	add	x8, x8, #0xef0
00000000003e08fc	str	x8, [x20]
00000000003e0900	str	xzr, [x20, #0x20]
00000000003e0904	add	x0, sp, #0x10
00000000003e0908	mov	x1, x20
00000000003e090c	bl	__ZNSt3__110shared_ptrI34MonomerImportReportDialogPresenterEC2B8ue170006IS1_vEEPT_
00000000003e0910	ldr	x0, [sp, #0x10]
00000000003e0914	ldr	x8, [x0]
00000000003e0918	ldr	x8, [x8, #0x10]
00000000003e091c	mov	x1, x19
00000000003e0920	blr	x8
00000000003e0924	ldr	x8, [sp, #0x10]
00000000003e0928	ldr	x9, [sp, #0x38]
00000000003e092c	str	x9, [x8, #0x20]
00000000003e0930	bl	__ZN17LocatableServiceTI20DialogDisplayServiceE10GetServiceEv
00000000003e0934	ldp	x9, x8, [sp, #0x10]
00000000003e0938	stp	x9, x8, [sp]
00000000003e093c	cbz	x8, 0x3e094c
00000000003e0940	add	x8, x8, #0x8
00000000003e0944	mov	w9, #0x1
00000000003e0948	ldadd	x9, x8, [x8]
00000000003e094c	ldr	x8, [x0]
00000000003e0950	ldr	x8, [x8, #0x18]
00000000003e0954	mov	x1, sp
00000000003e0958	blr	x8
00000000003e095c	ldr	x19, [sp, #0x8]
00000000003e0960	cbz	x19, 0x3e098c
00000000003e0964	add	x8, x19, #0x8
00000000003e0968	mov	x9, #-0x1
00000000003e096c	ldaddal	x9, x8, [x8]
00000000003e0970	cbnz	x8, 0x3e098c
00000000003e0974	ldr	x8, [x19]
00000000003e0978	ldr	x8, [x8, #0x10]
00000000003e097c	mov	x0, x19
00000000003e0980	blr	x8
00000000003e0984	mov	x0, x19
00000000003e0988	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
00000000003e098c	ldr	x0, [sp, #0x10]
00000000003e0990	bl	__ZNK34MonomerImportReportDialogPresenter37NotifyDocumentSpecificLibraryImportedEv
00000000003e0994	ldr	x19, [sp, #0x18]
00000000003e0998	cbz	x19, 0x3e09c4
00000000003e099c	add	x8, x19, #0x8
00000000003e09a0	mov	x9, #-0x1
00000000003e09a4	ldaddal	x9, x8, [x8]
00000000003e09a8	cbnz	x8, 0x3e09c4
00000000003e09ac	ldr	x8, [x19]
00000000003e09b0	ldr	x8, [x8, #0x10]
00000000003e09b4	mov	x0, x19
00000000003e09b8	blr	x8
00000000003e09bc	mov	x0, x19
00000000003e09c0	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
00000000003e09c4	ldp	x29, x30, [sp, #0x50]
00000000003e09c8	ldp	x20, x19, [sp, #0x40]
00000000003e09cc	add	sp, sp, #0x60
00000000003e09d0	ret
00000000003e09d4	mov	x19, x0
00000000003e09d8	mov	x0, sp
00000000003e09dc	bl	__ZNSt3__110shared_ptrI15DialogPresenterED2B8ue170006Ev
00000000003e09e0	b	0x3e09f8
00000000003e09e4	mov	x19, x0
00000000003e09e8	mov	x0, x20
00000000003e09ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003e09f0	b	0x3e0a00
00000000003e09f4	mov	x19, x0
00000000003e09f8	add	x0, sp, #0x10
00000000003e09fc	bl	__ZNSt3__110shared_ptrI34MonomerImportReportDialogPresenterED2B8ue170006Ev
00000000003e0a00	mov	x0, x19
00000000003e0a04	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerImportReportDialogPresenter::OpenMonomerEditor() const`

- **符号原名**：`__ZNK34MonomerImportReportDialogPresenter17OpenMonomerEditorEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：81 行

```asm
00000000003e0750	sub	sp, sp, #0x40
00000000003e0754	stp	x20, x19, [sp, #0x20]
00000000003e0758	stp	x29, x30, [sp, #0x30]
00000000003e075c	add	x29, sp, #0x30
00000000003e0760	ldr	x20, [x0, #0x8]
00000000003e0764	cbz	x20, 0x3e0850
00000000003e0768	mov	w0, #0x140
00000000003e076c	bl	0x5759bc ; symbol stub for: __Znwm
00000000003e0770	mov	x19, x0
00000000003e0774	movi.2d	v0, #0000000000000000
00000000003e0778	stp	q0, q0, [x0]
00000000003e077c	stp	q0, q0, [x0, #0x20]
00000000003e0780	stp	q0, q0, [x0, #0x40]
00000000003e0784	stp	q0, q0, [x0, #0x60]
00000000003e0788	stp	q0, q0, [x0, #0x80]
00000000003e078c	stp	q0, q0, [x0, #0xa0]
00000000003e0790	stp	q0, q0, [x0, #0xc0]
00000000003e0794	stp	q0, q0, [x0, #0xe0]
00000000003e0798	stp	q0, q0, [x0, #0x100]
00000000003e079c	stp	q0, q0, [x0, #0x120]
00000000003e07a0	bl	__ZN35MonomerLibraryViewerDialogPresenterC2Ev
00000000003e07a4	add	x0, sp, #0x10
00000000003e07a8	mov	x1, x19
00000000003e07ac	bl	__ZNSt3__110shared_ptrI35MonomerLibraryViewerDialogPresenterEC2B8ue170006IS1_vEEPT_
00000000003e07b0	ldr	x0, [sp, #0x10]
00000000003e07b4	add	x1, x20, #0x330
00000000003e07b8	ldr	x8, [x0]
00000000003e07bc	ldr	x8, [x8, #0x30]
00000000003e07c0	blr	x8
00000000003e07c4	bl	__ZN17LocatableServiceTI20DialogDisplayServiceE10GetServiceEv
00000000003e07c8	ldp	x9, x8, [sp, #0x10]
00000000003e07cc	stp	x9, x8, [sp]
00000000003e07d0	cbz	x8, 0x3e07e0
00000000003e07d4	add	x8, x8, #0x8
00000000003e07d8	mov	w9, #0x1
00000000003e07dc	ldadd	x9, x8, [x8]
00000000003e07e0	ldr	x8, [x0]
00000000003e07e4	ldr	x8, [x8, #0x18]
00000000003e07e8	mov	x1, sp
00000000003e07ec	blr	x8
00000000003e07f0	ldr	x19, [sp, #0x8]
00000000003e07f4	cbz	x19, 0x3e0820
00000000003e07f8	add	x8, x19, #0x8
00000000003e07fc	mov	x9, #-0x1
00000000003e0800	ldaddal	x9, x8, [x8]
00000000003e0804	cbnz	x8, 0x3e0820
00000000003e0808	ldr	x8, [x19]
00000000003e080c	ldr	x8, [x8, #0x10]
00000000003e0810	mov	x0, x19
00000000003e0814	blr	x8
00000000003e0818	mov	x0, x19
00000000003e081c	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
00000000003e0820	ldr	x19, [sp, #0x18]
00000000003e0824	cbz	x19, 0x3e0850
00000000003e0828	add	x8, x19, #0x8
00000000003e082c	mov	x9, #-0x1
00000000003e0830	ldaddal	x9, x8, [x8]
00000000003e0834	cbnz	x8, 0x3e0850
00000000003e0838	ldr	x8, [x19]
00000000003e083c	ldr	x8, [x8, #0x10]
00000000003e0840	mov	x0, x19
00000000003e0844	blr	x8
00000000003e0848	mov	x0, x19
00000000003e084c	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
00000000003e0850	ldp	x29, x30, [sp, #0x30]
00000000003e0854	ldp	x20, x19, [sp, #0x20]
00000000003e0858	add	sp, sp, #0x40
00000000003e085c	ret
00000000003e0860	mov	x20, x0
00000000003e0864	mov	x0, sp
00000000003e0868	bl	__ZNSt3__110shared_ptrI15DialogPresenterED2B8ue170006Ev
00000000003e086c	b	0x3e0884
00000000003e0870	mov	x20, x0
00000000003e0874	mov	x0, x19
00000000003e0878	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003e087c	b	0x3e088c
00000000003e0880	mov	x20, x0
00000000003e0884	add	x0, sp, #0x10
00000000003e0888	bl	__ZNSt3__110shared_ptrI35MonomerLibraryViewerDialogPresenterED2B8ue170006Ev
00000000003e088c	mov	x0, x20
00000000003e0890	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerImportReportDialogPresenter::NotifyDocumentSpecificLibraryImported() const`

- **符号原名**：`__ZNK34MonomerImportReportDialogPresenter37NotifyDocumentSpecificLibraryImportedEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
00000000003e0a08	sub	sp, sp, #0x30
00000000003e0a0c	stp	x20, x19, [sp, #0x10]
00000000003e0a10	stp	x29, x30, [sp, #0x20]
00000000003e0a14	add	x29, sp, #0x20
00000000003e0a18	mov	x19, x0
00000000003e0a1c	ldr	x8, [x0, #0x8]
00000000003e0a20	ldrsb	w9, [x8, #0x347]
00000000003e0a24	tbnz	w9, #0x1f, 0x3e0a34
00000000003e0a28	and	x8, x9, #0xff
00000000003e0a2c	cbnz	x8, 0x3e0a3c
00000000003e0a30	b	0x3e0a70
00000000003e0a34	ldr	x8, [x8, #0x338]
00000000003e0a38	cbz	x8, 0x3e0a70
00000000003e0a3c	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
00000000003e0a40	ldr	x8, [x19, #0x8]
00000000003e0a44	add	x1, x8, #0x330
00000000003e0a48	mov	x19, sp
00000000003e0a4c	mov	x8, sp
00000000003e0a50	bl	0x574d5c ; symbol stub for: __ZNK17cceMonomerManager10GetLibraryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003e0a54	ldr	x8, [sp]
00000000003e0a58	cbz	x8, 0x3e0a68
00000000003e0a5c	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
00000000003e0a60	mov	x1, sp
00000000003e0a64	bl	0x574da4 ; symbol stub for: __ZNK17cceMonomerManager18NotifyLibraryAddedERKN5boost10shared_ptrI17cceMonomerLibraryEE
00000000003e0a68	add	x0, x19, #0x8
00000000003e0a6c	bl	__ZN5boost6detail12shared_countD2Ev
00000000003e0a70	ldp	x29, x30, [sp, #0x20]
00000000003e0a74	ldp	x20, x19, [sp, #0x10]
00000000003e0a78	add	sp, sp, #0x30
00000000003e0a7c	ret
00000000003e0a80	mov	x19, x0
00000000003e0a84	mov	x8, sp
00000000003e0a88	add	x0, x8, #0x8
00000000003e0a8c	bl	__ZN5boost6detail12shared_countD2Ev
00000000003e0a90	mov	x0, x19
00000000003e0a94	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerImportReportDialogPresenter::MonomerImportReportDialogPresenter()`

- **符号原名**：`__ZN34MonomerImportReportDialogPresenterC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
00000000003e06d4	stp	x29, x30, [sp, #-0x10]!
00000000003e06d8	mov	x29, sp
00000000003e06dc	bl	__ZN15DialogPresenterC2Ev
00000000003e06e0	adrp	x8, 708 ; 0x6a4000
00000000003e06e4	add	x8, x8, #0xef0
00000000003e06e8	str	x8, [x0]
00000000003e06ec	str	xzr, [x0, #0x20]
00000000003e06f0	ldp	x29, x30, [sp], #0x10
00000000003e06f4	ret
```

### `MonomerImportReportDialogPresenter::MonomerImportReportDialogPresenter()`

- **符号原名**：`__ZN34MonomerImportReportDialogPresenterC1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
00000000003e06f8	stp	x29, x30, [sp, #-0x10]!
00000000003e06fc	mov	x29, sp
00000000003e0700	bl	__ZN15DialogPresenterC2Ev
00000000003e0704	adrp	x8, 708 ; 0x6a4000
00000000003e0708	add	x8, x8, #0xef0
00000000003e070c	str	x8, [x0]
00000000003e0710	str	xzr, [x0, #0x20]
00000000003e0714	ldp	x29, x30, [sp], #0x10
00000000003e0718	ret
```

### `MonomerImportReportDialogPresenter::GetReportMessage() const`

- **符号原名**：`__ZNK34MonomerImportReportDialogPresenter16GetReportMessageEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
00000000003e072c	ldr	x9, [x0, #0x20]
00000000003e0730	adrp	x10, 594 ; 0x632000
00000000003e0734	add	x10, x10, #0x789 ; literal pool for: "One or more monomers were detected that have the same names but different structures. Their names have been appended with \"#N\" and placed in the temporary document library for resolution."
00000000003e0738	adrp	x11, 594 ; 0x632000
00000000003e073c	add	x11, x11, #0x845 ; literal pool for: "One or more monomers were imported whose names are not recognized. Adding to the temporary document library."
00000000003e0740	cmp	x9, #0x0
00000000003e0744	csel	x1, x11, x10, eq
00000000003e0748	mov	x0, x8
00000000003e074c	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
```

### `MonomerImportReportDialogPresenter::~MonomerImportReportDialogPresenter()`

- **符号原名**：`__ZN34MonomerImportReportDialogPresenterD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000003e0a9c	stp	x29, x30, [sp, #-0x10]!
00000000003e0aa0	mov	x29, sp
00000000003e0aa4	bl	__ZN9PresenterD2Ev
00000000003e0aa8	ldp	x29, x30, [sp], #0x10
00000000003e0aac	b	0x5759a4 ; symbol stub for: __ZdlPv
```

